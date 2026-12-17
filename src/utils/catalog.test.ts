import test from 'node:test';
import assert from 'node:assert/strict';
import {
  INITIAL_UPDATES,
  PROGRAMS_DATA,
  STORE_PRODUCTS,
  OFFICIAL_DONATION_ACCOUNT,
  filterProgramsByCategory,
  getMembersForYearAndRole,
  addToCartItems,
  updateCartQuantity,
  calculateCartSummary,
  formatRupiah,
  verifyCertificateCode,
  parseUpdateDetailId,
  getUpdateDetailContent,
  getMemberProfileDetails,
} from './catalog';

test('filterProgramsByCategory returns all or filtered subset cleanly', () => {
  assert.equal(filterProgramsByCategory(PROGRAMS_DATA, 'Semua').length, PROGRAMS_DATA.length);
  const weekly = filterProgramsByCategory(PROGRAMS_DATA, 'Mingguan');
  assert.equal(weekly.length, 1);
  assert.equal(weekly[0].category, 'Mingguan');
});

test('getMembersForYearAndRole returns curated or deterministic fallback profiles', () => {
  const curated = getMembersForYearAndRole('2021', 'pengurus');
  assert.equal(curated.length, 4);
  assert.equal(curated[0].name, 'Ust. Mahmud');
  assert.equal(curated[0].type, 'pengurus');

  const generated = getMembersForYearAndRole('2024', 'anggota');
  assert.equal(generated.length, 4);
  assert.equal(generated[0].year, '2024');

  const pengurus2026 = getMembersForYearAndRole('2026', 'pengurus');
  assert.equal(pengurus2026.length, 45);
  const divisions = Array.from(new Set(pengurus2026.map((m) => m.division)));
  assert.deepEqual(divisions, [
    'Pembina',
    'BPH (Badan Pengurus Harian)',
    'PSDM',
    'Divisi Event Creative',
    'Divisi Humas',
    'Divisi Kewirausahaan',
    'Divisi Multimedia',
    'Divisi Peralatan',
    'Divisi Pertamuan',
    'Divisi Tilawah',
  ]);
  assert.equal(pengurus2026[0].name, 'Alwi Syirozi');
  assert.equal(pengurus2026[pengurus2026.length - 1].name, 'Syahru Ramadhan');
});

test('cart helpers add, update quantity, remove on zero, and compute totals accurately', () => {
  let cart = addToCartItems([], 'prod-01', 'L');
  cart = addToCartItems(cart, 'prod-01', 'L');
  cart = addToCartItems(cart, 'prod-02', 'M');

  const summary1 = calculateCartSummary(cart, STORE_PRODUCTS);
  assert.equal(summary1.totalItems, 3);
  assert.equal(summary1.totalPrice, 95000 * 2 + 100000);

  cart = updateCartQuantity(cart, 'prod-02', 'M', -1);
  const summary2 = calculateCartSummary(cart, STORE_PRODUCTS);
  assert.equal(summary2.totalItems, 2);
  assert.equal(summary2.totalPrice, 190000);
});

test('formatRupiah formats Indonesian currency cleanly', () => {
  assert.equal(formatRupiah(95000), 'Rp 95.000');
});

test('OFFICIAL_DONATION_ACCOUNT holds official BRI donation account details', () => {
  assert.equal(OFFICIAL_DONATION_ACCOUNT.bank, 'BRI');
  assert.equal(OFFICIAL_DONATION_ACCOUNT.accountNumber, '351101053968536');
  assert.equal(OFFICIAL_DONATION_ACCOUNT.accountName, 'Royhan');
  assert.equal(OFFICIAL_DONATION_ACCOUNT.whatsappConfirm, '6282228037315');
  assert.equal(OFFICIAL_DONATION_ACCOUNT.whatsappDisplay, '+62 822-2803-7315');
  assert.match(OFFICIAL_DONATION_ACCOUNT.currentCampaign, /Hauliah KH\. Zaini bin Abdul Ghani/i);
});

test('catalog focuses on qari, tilawah, qiraat, and nagham without tahfidz/penghafal terms', () => {
  const forbidden = /\b(tahfidz|penghafal|hafalan|hifdzil|hifzh|30 juz|khataman)\b/i;
  for (const prog of PROGRAMS_DATA) {
    assert.equal(forbidden.test(`${prog.title} ${prog.summary}`), false, prog.id);
  }
  const anggota2026 = getMembersForYearAndRole('2026', 'anggota');
  const anggota2024 = getMembersForYearAndRole('2024', 'anggota');
  for (const member of [...anggota2026, ...anggota2024]) {
    assert.equal(forbidden.test(`${member.role} ${member.division}`), false, member.id);
  }
  assert.match(OFFICIAL_DONATION_ACCOUNT.currentCampaign, /Al-Qudwah/);
  for (const prod of STORE_PRODUCTS) {
    assert.equal(/\bAlqudwah\b/i.test(prod.name), false, prod.id);
  }
  for (const upd of INITIAL_UPDATES) {
    assert.equal(forbidden.test(`${upd.title} ${upd.summary} ${upd.detail}`), false, upd.id);
    assert.equal(/\bAlqudwah\b/i.test(`${upd.title} ${upd.summary} ${upd.detail}`), false, upd.id);
  }
  assert.equal(INITIAL_UPDATES[0].dateLabel, '17 Des 2026');
  assert.equal(
    INITIAL_UPDATES[0].title,
    "Dalam rangka dzikir haul As-Syekh Muhammad Zaini Bin Abdul Ghani dan pelantikan kepengurusan untuk jam'iyah Al-Qudwah."
  );
  assert.equal(INITIAL_UPDATES[0].imageWebp, '');
  assert.equal(INITIAL_UPDATES[0].imageFallback, '');
});

test('verifyCertificateCode handles empty registry, normalized match, and unknown code', () => {
  const emptyRes = verifyCertificateCode('aq-2026-001', []);
  assert.equal(emptyRes.status, 'pending_registry');
  assert.equal(emptyRes.normalizedCode, 'AQ-2026-001');

  const sampleRegistry = [
    {
      code: 'AQ-2026-001',
      recipientName: 'Muhammad Kamil Al-Batawi',
      title: 'Syahadah Pelantikan Pengurus',
      category: 'Sertifikat',
      issuedAt: 'Desember 2026',
    },
  ];
  const okRes = verifyCertificateCode(' aq-2026-001 ', sampleRegistry);
  assert.equal(okRes.status, 'verified');
  if (okRes.status === 'verified') {
    assert.equal(okRes.record.recipientName, 'Muhammad Kamil Al-Batawi');
  }

  const missingRes = verifyCertificateCode('AQ-UNKNOWN', sampleRegistry);
  assert.equal(missingRes.status, 'not_found');
});

test('parseUpdateDetailId and getUpdateDetailContent handle update detail routes cleanly', () => {
  assert.equal(parseUpdateDetailId('/update'), null);
  assert.equal(parseUpdateDetailId('/update/upd-2026-12-17'), 'upd-2026-12-17');
  assert.equal(parseUpdateDetailId('/update/upd-2026-01/'), 'upd-2026-01');
  assert.equal(parseUpdateDetailId('/update/a/b'), null);

  const haulDetail = getUpdateDetailContent(INITIAL_UPDATES[0]);
  assert.match(haulDetail.subtitle, /Haul As-Syekh Muhammad Zaini Bin Abdul Ghani/i);
  assert.equal(haulDetail.timelinePoints.length, 3);
  assert.equal(haulDetail.stats.length, 3);

  const releaseDetail = getUpdateDetailContent(INITIAL_UPDATES[1]);
  assert.equal(releaseDetail.timelinePoints.length, 3);
});

test('getMemberProfileDetails returns role category, period, and tailored division descriptions', () => {
  const pengurus = getMembersForYearAndRole('2026', 'pengurus');
  const kamil = pengurus.find((m) => m.name === 'Muhammad Kamil Al-Batawi');
  assert.ok(kamil);
  const kamilDetails = getMemberProfileDetails(kamil);
  assert.equal(kamilDetails.categoryLabel, 'Pengurus Resmi');
  assert.equal(kamilDetails.periodLabel, 'Periode 2026');
  assert.match(kamilDetails.description, /Al-Qudwah/);

  const anggota = getMembersForYearAndRole('2026', 'anggota');
  const anggotaDetails = getMemberProfileDetails(anggota[0]);
  assert.equal(anggotaDetails.categoryLabel, 'Anggota Aktif');
  assert.equal(anggotaDetails.periodLabel, 'Periode 2026');
});




