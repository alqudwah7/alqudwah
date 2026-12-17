import 'dotenv/config';
import express, { Request, Response, NextFunction } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import * as webpush from 'web-push';
import { GoogleGenAI } from '@google/genai';
import {
  SlidingWindowRateLimiter,
  hashPasscode,
  hashSubscriptionId,
  isSameHostOrigin,
  isValidEmail,
  sanitizePlainText,
  signSessionToken,
  validatePushSubscriptionPayload,
  verifyPasscode,
  verifySessionToken,
  type ValidatedPushSubscription,
} from './src/server/security.js';
import {
  INITIAL_UPDATES,
  OFFICIAL_DONATION_ACCOUNT,
  PROGRAMS_DATA,
  STORE_PRODUCTS,
  type UpdateItem,
} from './src/utils/catalog.js';

const PORT = 3000;
const isProd = process.env.NODE_ENV === 'production';

// Ephemeral in-memory fallback secrets when env vars aren't provided
const SESSION_SECRET = process.env.SESSION_SECRET?.trim() || crypto.randomBytes(32).toString('hex');

const vapidKeys =
  process.env.VAPID_PUBLIC_KEY?.trim() && process.env.VAPID_PRIVATE_KEY?.trim()
    ? {
        publicKey: process.env.VAPID_PUBLIC_KEY.trim(),
        privateKey: process.env.VAPID_PRIVATE_KEY.trim(),
      }
    : webpush.generateVAPIDKeys();

const vapidSubject = process.env.VAPID_SUBJECT?.trim() || 'mailto:alqudwah7@gmail.com';
webpush.setVapidDetails(vapidSubject, vapidKeys.publicKey, vapidKeys.privateKey);

// In-memory state (privacy-safe: no raw PII exposed on public routes)
const updatesStore: UpdateItem[] = [...INITIAL_UPDATES];
const pushSubscriptions = new Map<string, ValidatedPushSubscription>();
const sseClients = new Set<Response>();
const donationRecords: Array<{ receiptId: string; category: string; amount: number; createdAt: string }> = [];
const contactTickets: Array<{ ticketId: string; subject: string; createdAt: string }> = [];

// First-run admin claim hash when ALQUDWAH_ADMIN_PASSCODE is unset
let claimedAdminPasscodeHash: string | null = null;

function getAdminStatus(): { configured: boolean; source: 'env' | 'claimed' | 'unclaimed' } {
  if (process.env.ALQUDWAH_ADMIN_PASSCODE?.trim()) {
    return { configured: true, source: 'env' };
  }
  if (claimedAdminPasscodeHash) {
    return { configured: true, source: 'claimed' };
  }
  return { configured: false, source: 'unclaimed' };
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.socket.remoteAddress || 'unknown';
}

const mutationLimiter = new SlidingWindowRateLimiter(20, 60_000);
const authLimiter = new SlidingWindowRateLimiter(6, 60_000);
const aiLimiter = new SlidingWindowRateLimiter(15, 60_000);

function applyRateLimit(limiter: SlidingWindowRateLimiter) {
  return (req: Request, res: Response, next: NextFunction) => {
    const ip = getClientIp(req);
    const result = limiter.consume(`${req.path}:${ip}`);
    if (!result.allowed) {
      res.setHeader('Retry-After', String(result.retryAfterSec));
      res.status(429).json({
        error: 'Terlalu banyak permintaan. Silakan coba beberapa saat lagi.',
      });
      return;
    }
    next();
  };
}

function requireSameOriginMutation(req: Request, res: Response, next: NextFunction) {
  if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
    const host = (req.headers['x-forwarded-host'] as string | undefined) || req.headers.host;
    if (!isSameHostOrigin(req.headers.origin, host)) {
      res.status(403).json({ error: 'Origin permintaan tidak diizinkan.' });
      return;
    }
  }
  next();
}

function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Autentikasi admin diperlukan.' });
    return;
  }
  const token = authHeader.slice('Bearer '.length).trim();
  const verified = verifySessionToken(token, SESSION_SECRET);
  if (!verified) {
    res.status(401).json({ error: 'Sesi admin tidak valid atau sudah berakhir.' });
    return;
  }
  next();
}

function broadcastSseEvent(eventName: string, data: unknown) {
  const payload = `event: ${eventName}\ndata: ${JSON.stringify(data)}\n\n`;
  for (const client of sseClients) {
    try {
      client.write(payload);
    } catch {
      sseClients.delete(client);
    }
  }
}

async function sendWebPushToAll(payload: { title: string; body: string; url: string; tag: string }) {
  const serialized = JSON.stringify(payload);
  const entries = Array.from(pushSubscriptions.entries());
  await Promise.allSettled(
    entries.map(async ([id, sub]) => {
      try {
        await webpush.sendNotification(sub, serialized, { TTL: 3600 });
      } catch (err: unknown) {
        const statusCode = (err as { statusCode?: number })?.statusCode;
        if (statusCode === 404 || statusCode === 410) {
          pushSubscriptions.delete(id);
        }
      }
    })
  );
}

async function startServer() {
  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Strict security headers for public organization portal
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), interest-cohort=()');
    res.setHeader('Cross-Origin-Opener-Policy', 'same-origin-allow-popups');
    next();
  });

  app.use(express.json({ limit: '64kb' }));
  app.use('/api', requireSameOriginMutation);

  // Static optimized assets with aggressive immutable caching
  app.use(
    '/optimized',
    express.static(path.resolve(process.cwd(), 'public/optimized'), {
      maxAge: '30d',
      immutable: true,
    })
  );

  // Public content endpoint with ETag + Stale-While-Revalidate cache headers
  app.get('/api/content', (_req, res) => {
    const payload = {
      updates: updatesStore,
      programs: PROGRAMS_DATA,
      products: STORE_PRODUCTS,
      stats: {
        anggota: 123,
        pembina: 12,
        jenjangPembina: 4,
      },
      pushSubscribersCount: pushSubscriptions.size,
      liveClientsCount: sseClients.size,
    };
    const etag = `"${crypto.createHash('sha1').update(JSON.stringify(payload)).digest('hex')}"`;
    res.setHeader('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
    res.setHeader('ETag', etag);
    if (_req.headers['if-none-match'] === etag) {
      res.status(304).end();
      return;
    }
    res.json(payload);
  });

  app.get('/api/updates', (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=30, stale-while-revalidate=120');
    res.json({ updates: updatesStore });
  });

  // Web Push public VAPID key (never exposes private key or subscriber endpoints)
  app.get('/api/push/vapid-public-key', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      publicKey: vapidKeys.publicKey,
      subscribersCount: pushSubscriptions.size,
      liveClientsCount: sseClients.size,
    });
  });

  app.post('/api/push/subscribe', applyRateLimit(mutationLimiter), (req, res) => {
    const validated = validatePushSubscriptionPayload(req.body);
    if (!validated) {
      res.status(400).json({ error: 'Payload langganan notifikasi push tidak valid.' });
      return;
    }
    const id = hashSubscriptionId(validated.endpoint);
    pushSubscriptions.set(id, validated);
    res.status(201).json({
      subscribed: true,
      subscriptionId: id,
      subscribersCount: pushSubscriptions.size,
    });
  });

  app.post('/api/push/unsubscribe', applyRateLimit(mutationLimiter), (req, res) => {
    const endpoint = typeof req.body?.endpoint === 'string' ? req.body.endpoint : '';
    if (!endpoint) {
      res.status(400).json({ error: 'Endpoint wajib disertakan.' });
      return;
    }
    const id = hashSubscriptionId(endpoint);
    pushSubscriptions.delete(id);
    res.json({
      subscribed: false,
      subscribersCount: pushSubscriptions.size,
    });
  });

  // Server-Sent Events (SSE) real-time notification stream
  app.get('/api/events/stream', (req, res) => {
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache, no-transform');
    res.setHeader('Connection', 'keep-alive');
    res.flushHeaders?.();

    sseClients.add(res);
    res.write(
      `event: connected\ndata: ${JSON.stringify({
        liveClientsCount: sseClients.size,
        latestUpdateId: updatesStore[0]?.id ?? null,
      })}\n\n`
    );

    const heartbeat = setInterval(() => {
      try {
        res.write(`: heartbeat ${Date.now()}\n\n`);
      } catch {
        clearInterval(heartbeat);
        sseClients.delete(res);
      }
    }, 25_000);

    req.on('close', () => {
      clearInterval(heartbeat);
      sseClients.delete(res);
    });
  });

  // Admin auth status, first-run claim setup, and login
  app.get('/api/admin/status', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json(getAdminStatus());
  });

  app.post('/api/admin/setup', applyRateLimit(authLimiter), (req, res) => {
    const status = getAdminStatus();
    if (status.configured) {
      res.status(409).json({
        error: 'Passcode admin sudah dikonfigurasi. Silakan masuk menggunakan passcode yang berlaku.',
      });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 8 || passcode.length > 72) {
      res.status(400).json({
        error: 'Passcode admin harus terdiri dari 8 hingga 72 karakter.',
      });
      return;
    }
    claimedAdminPasscodeHash = hashPasscode(passcode);
    const now = Date.now();
    const token = signSessionToken({ role: 'admin', iat: now, exp: now + 4 * 60 * 60 * 1000 }, SESSION_SECRET);
    res.status(201).json({ token, expiresInSec: 4 * 60 * 60, source: 'claimed' });
  });

  app.post('/api/admin/login', applyRateLimit(authLimiter), (req, res) => {
    const status = getAdminStatus();
    if (!status.configured) {
      res.status(409).json({ error: 'Passcode admin belum diatur. Lakukan pengaturan awal terlebih dahulu.' });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!passcode) {
      res.status(400).json({ error: 'Passcode wajib diisi.' });
      return;
    }

    let valid = false;
    const envPasscode = process.env.ALQUDWAH_ADMIN_PASSCODE?.trim();
    if (envPasscode) {
      const a = Buffer.from(passcode, 'utf8');
      const b = Buffer.from(envPasscode, 'utf8');
      valid = a.length === b.length && crypto.timingSafeEqual(a, b);
    } else if (claimedAdminPasscodeHash) {
      valid = verifyPasscode(passcode, claimedAdminPasscodeHash);
    }

    if (!valid) {
      res.status(401).json({ error: 'Passcode admin tidak sesuai.' });
      return;
    }

    const now = Date.now();
    const token = signSessionToken({ role: 'admin', iat: now, exp: now + 4 * 60 * 60 * 1000 }, SESSION_SECRET);
    res.json({ token, expiresInSec: 4 * 60 * 60, source: status.source });
  });

  // Publish official content update + broadcast real-time SSE & Web Push
  app.post('/api/updates', applyRateLimit(mutationLimiter), requireAdminAuth, async (req, res) => {
    const title = sanitizePlainText(req.body?.title, 120);
    const summary = sanitizePlainText(req.body?.summary, 280);
    const detail = sanitizePlainText(req.body?.detail, 1200) || summary;
    const rawCat = req.body?.category;
    const category: UpdateItem['category'] =
      rawCat === 'Rilis' || rawCat === 'Kegiatan' || rawCat === 'Pengumuman' || rawCat === 'Prestasi'
        ? rawCat
        : 'Pengumuman';

    if (title.length < 4 || summary.length < 10) {
      res.status(400).json({ error: 'Judul minimal 4 karakter dan ringkasan minimal 10 karakter.' });
      return;
    }

    const now = new Date();
    const dateLabel = now.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    const newUpdate: UpdateItem = {
      id: `upd-${crypto.randomUUID().slice(0, 8)}`,
      title,
      summary,
      detail,
      category,
      dateLabel,
      createdAt: now.toISOString(),
      imageWebp: '/optimized/update_milestone_1796168653659.webp',
      imageFallback: '/src/assets/images/update_milestone_1796168653659.jpg',
    };

    updatesStore.unshift(newUpdate);

    // Real-time SSE broadcast to all connected clients
    broadcastSseEvent('content-update', {
      update: newUpdate,
      notification: {
        id: newUpdate.id,
        title: `${newUpdate.category}: ${newUpdate.title}`,
        body: newUpdate.summary,
        url: '/update',
        createdAt: newUpdate.createdAt,
      },
    });

    // Real Web Push delivery to subscribed devices
    await sendWebPushToAll({
      title: `AL-QUDWAH · ${newUpdate.category}`,
      body: `${newUpdate.title} — ${newUpdate.summary}`,
      url: '/update',
      tag: newUpdate.id,
    });

    res.status(201).json({
      update: newUpdate,
      deliveredLiveClients: sseClients.size,
      deliveredPushSubscribers: pushSubscriptions.size,
    });
  });

  // Public validated donation intent pledge (collects zero payment card/bank credentials)
  app.post('/api/donations', applyRateLimit(mutationLimiter), (req, res) => {
    const donorName = sanitizePlainText(req.body?.donorName, 80);
    const email = sanitizePlainText(req.body?.email, 160);
    const category = sanitizePlainText(req.body?.category ?? req.body?.program, 60);
    const amount = Number(req.body?.amount);

    if (donorName.length < 2) {
      res.status(400).json({ error: 'Nama donatur wajib diisi (minimal 2 karakter).' });
      return;
    }
    if (email && !isValidEmail(email)) {
      res.status(400).json({ error: 'Format alamat email tidak valid.' });
      return;
    }
    if (!Number.isFinite(amount) || amount < 10_000 || amount > 1_000_000_000) {
      res.status(400).json({ error: 'Nominal donasi harus antara Rp 10.000 hingga Rp 1.000.000.000.' });
      return;
    }

    const receiptId = `ALQ-DON-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const timestamp = new Date().toISOString();
    donationRecords.push({
      receiptId,
      category: category || 'Pendidikan Qurani',
      amount: Math.round(amount),
      createdAt: timestamp,
    });

    res.status(201).json({
      receiptId,
      referenceId: receiptId,
      timestamp,
      category: category || OFFICIAL_DONATION_ACCOUNT.currentCampaign,
      amount: Math.round(amount),
      bankAccount: OFFICIAL_DONATION_ACCOUNT,
      message: `Niat donasi Anda untuk ${category || OFFICIAL_DONATION_ACCOUNT.currentCampaign} telah tercatat. Silakan transfer manual ke Bank ${OFFICIAL_DONATION_ACCOUNT.bank} ${OFFICIAL_DONATION_ACCOUNT.accountNumber} a.n. ${OFFICIAL_DONATION_ACCOUNT.accountName}. Bukti kegiatan akan dicantumkan di website atau WA ${OFFICIAL_DONATION_ACCOUNT.whatsappDisplay}.`,
    });
  });

  // Public contact message submission (validated & sanitized)
  app.post('/api/contact', applyRateLimit(mutationLimiter), (req, res) => {
    const name = sanitizePlainText(req.body?.name, 80);
    const email = sanitizePlainText(req.body?.email, 160);
    const subject = sanitizePlainText(req.body?.subject, 120);
    const message = sanitizePlainText(req.body?.message, 1000);

    if (name.length < 2 || !isValidEmail(email) || message.length < 10) {
      res.status(400).json({
        error: 'Pastikan nama, email yang valid, dan pesan (minimal 10 karakter) telah diisi.',
      });
      return;
    }

    const ticketId = `ALQ-MSG-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    contactTickets.push({
      ticketId,
      subject: subject || 'Pertanyaan Umum',
      createdAt: new Date().toISOString(),
    });

    res.status(201).json({
      ticketId,
      message: 'Pesan Anda telah diterima dengan aman oleh sekretariat AL-QUDWAH.',
    });
  });

  // Server-side Gemini AI Assistant (keeps GEMINI_API_KEY strictly on the server)
  app.post('/api/assistant', applyRateLimit(aiLimiter), async (req, res) => {
    const apiKey = process.env.GEMINI_API_KEY?.trim();
    if (!apiKey) {
      res.status(503).json({
        error: 'Asisten Al-Qudwah belum aktif karena GEMINI_API_KEY belum dikonfigurasi pada server.',
      });
      return;
    }

    const userMessage = sanitizePlainText(req.body?.message, 600);
    if (userMessage.length < 2) {
      res.status(400).json({ error: 'Pertanyaan tidak boleh kosong.' });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });
      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: userMessage,
        config: {
          systemInstruction:
            `Anda adalah Asisten Virtual resmi website AL-QUDWAH (Ahlul Qurra' Darullughah Wadda'wah), organisasi di Jl. Raya Raci No. 51, Bangil, Pasuruan yang berfokus mencetak generasi qari' Al-Qur'an yang fasih tajwid bersanad, mendalami ilmu qira'at serta nagham, dan menghidupkan akhlak Qur'ani dalam khidmat kepada umat (bukan program tahfidz/penghafal Al-Qur'an). Donasi saat ini diperuntukkan bagi ${OFFICIAL_DONATION_ACCOUNT.currentCampaign} melalui rekening resmi Bank ${OFFICIAL_DONATION_ACCOUNT.bank} nomor ${OFFICIAL_DONATION_ACCOUNT.accountNumber} atas nama ${OFFICIAL_DONATION_ACCOUNT.accountName}. Semua hasil kerja dan bukti kegiatan dicantumkan di website atau melalui WhatsApp ${OFFICIAL_DONATION_ACCOUNT.whatsappDisplay}. Jawab pertanyaan pengunjung dalam bahasa Indonesia yang ramah, santun, ringkas (maksimal 3 kalimat), dan informatif mengenai program pendidikan, anggota, donasi, atau kegiatan Al-Qudwah. Jangan pernah mengarang data pribadi anggota atau nomor rekening selain informasi resmi di atas.`,
        },
      });
      res.json({ reply: response.text?.trim() || 'Maaf, saya belum dapat merumuskan jawaban saat ini.' });
    } catch {
      res.status(502).json({
        error: 'Asisten server sedang mengalami kendala koneksi. Silakan coba beberapa saat lagi.',
      });
    }
  });

  const httpServer = http.createServer(app);

  // Vite middleware in development OR built dist in production
  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: {
        middlewareMode: true,
        hmr: process.env.DISABLE_HMR === 'true' ? false : { server: httpServer },
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        maxAge: '7d',
        setHeaders(res, filePath) {
          if (filePath.endsWith('.html') || filePath.endsWith('sw.js')) {
            res.setHeader('Cache-Control', 'no-cache');
          } else if (filePath.includes('/assets/')) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          }
        },
      })
    );
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distDir, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.setHeader('Cache-Control', 'no-cache');
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build output not found.');
      }
    });
  }

  httpServer.listen(PORT, '0.0.0.0', () => {
    console.log(`AL-QUDWAH Official server running on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
