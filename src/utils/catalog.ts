export type ProgramCategory = 'Semua' | 'Harian' | 'Mingguan' | 'Bulanan' | 'Event' | 'Tahunan' | 'Lainnya';

export interface ProgramItem {
  id: string;
  title: string;
  category: Exclude<ProgramCategory, 'Semua'>;
  schedule: string;
  summary: string;
  mentorCount: number;
  imageWebp: string;
  imageFallback: string;
  featured?: boolean;
}

export interface UpdateItem {
  id: string;
  title: string;
  summary: string;
  detail: string;
  category: 'Rilis' | 'Kegiatan' | 'Pengumuman' | 'Prestasi';
  dateLabel: string;
  createdAt: string;
  imageWebp: string;
  imageFallback: string;
}

export interface MemberProfile {
  id: string;
  name: string;
  role: string;
  division: string;
  year: string;
  type: 'anggota' | 'pengurus';
  initials: string;
  accentHex: string;
}

export interface StoreProduct {
  id: string;
  name: string;
  category: 'T-Shirt' | 'Edisi Khusus' | 'Aksesori';
  price: number;
  originalPrice?: number;
  badge?: string;
  rating: number;
  soldLabel: string;
  imageWebp: string;
  imageFallback: string;
  sizes: string[];
}

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export const INITIAL_UPDATES: UpdateItem[] = [
  {
    id: 'upd-2026-12-17',
    title:
      "Dalam rangka dzikir haul As-Syekh Muhammad Zaini Bin Abdul Ghani dan pelantikan kepengurusan untuk jam'iyah Al-Qudwah.",
    summary:
      "Peringatan dzikir haul As-Syekh Muhammad Zaini Bin Abdul Ghani yang dirangkai dengan pelantikan resmi kepengurusan jam'iyah Al-Qudwah periode 2026 sebagai wujud khidmat dan penguatan amanah organisasi.",
    detail:
      "Jam'iyah Al-Qudwah (Ahlul Qurra' Darullughah Wadda'wah) menyelenggarakan majelis dzikir haul As-Syekh Muhammad Zaini Bin Abdul Ghani sekaligus pelantikan jajaran kepengurusan masa bakti 2026. Momentum ini menjadi doa bersama serta ikrar komitmen pengurus baru dalam mengembangkan pembinaan qari', tajwid bersanad, ilmu qira'at dan nagham, serta khidmat Qur'ani bagi santri dan masyarakat.",
    category: 'Kegiatan',
    dateLabel: '17 Des 2026',
    createdAt: '2026-12-17T08:00:00.000Z',
    imageWebp: '',
    imageFallback: '',
  },
  {
    id: 'upd-2026-01',
    title: 'Website Resmi Al-Qudwah Generasi Baru Telah Rilis',
    summary:
      'Transformasi digital portal AL-QUDWAH dengan navigasi instan, dukungan mode gelap, cache offline PWA, dan sistem notifikasi real-time.',
    detail:
      'Sebagai bagian dari ikhtiar dakwah dan pendidikan Ahlul Qurra Darullughah Waddawah, portal resmi Al-Qudwah kini hadir dengan performa aset yang dioptimalkan, keamanan data anggota yang ketat, serta kanal informasi langsung untuk santri, wali, dan masyarakat.',
    category: 'Rilis',
    dateLabel: '10 Des 2026',
    createdAt: '2026-12-10T08:00:00.000Z',
    imageWebp: '/optimized/update_milestone_1796168653659.webp',
    imageFallback: '/src/assets/images/update_milestone_1796168653659.jpg',
  },
  {
    id: 'upd-2026-02',
    title: 'Wisuda & Imtihan Tilawah serta Tahsin Bersanad',
    summary:
      'Sebanyak 42 anggota menyelesaikan ujian talaqqi tilawah, tahsin, dan tajwid bersanad di Aula Utama Dalwa, Bangil.',
    detail:
      'Kegiatan Imtihan Tilawah dipimpin langsung oleh dewan pembina Ahlul Qurra dengan penilaian makhraj, tajwid bersanad, serta penerapan nagham dan qiraat di hadapan asatidz dan wali santri.',
    category: 'Prestasi',
    dateLabel: '24 Nov 2026',
    createdAt: '2026-11-24T09:30:00.000Z',
    imageWebp: '/optimized/program_tahfidz_1796168652016.webp',
    imageFallback: '/src/assets/images/program_tahfidz_1796168652016.jpg',
  },
  {
    id: 'upd-2026-03',
    title: 'Pembukaan Pelatihan Qiraat Sab’ah Periode Semester Genap',
    summary:
      'Kurikulum pembinaan lanjutan bagi santri tingkat menengah untuk mendalami riwayat qiraat mutawatirah.',
    detail:
      'Program ini dilaksanakan setiap pekan bersama pembina bersanad untuk menjaga kemurnian bacaan Al-Qur’an di lingkungan pesantren.',
    category: 'Kegiatan',
    dateLabel: '08 Nov 2026',
    createdAt: '2026-11-08T13:00:00.000Z',
    imageWebp: '/optimized/program_kajian_1796168651638.webp',
    imageFallback: '/src/assets/images/program_kajian_1796168651638.jpg',
  },
  {
    id: 'upd-2026-04',
    title: 'Musyawarah Kerja Pengurus Al-Qudwah Masa Bakti 2026',
    summary:
      'Penetapan agenda pembinaan tahunan, publikasi karya ilmiah santri, dan penguatan jaringan alumni.',
    detail:
      'Musyawarah kerja merumuskan empat pilar program: Tilawah & Tahsin Bersanad, Kajian Qiraat & Nagham, Sosial Kemasyarakatan, serta Media & Publikasi Dakwah.',
    category: 'Pengumuman',
    dateLabel: '18 Okt 2026',
    createdAt: '2026-10-18T10:00:00.000Z',
    imageWebp: '/optimized/hero_alqudwah_santri_1796168651198.webp',
    imageFallback: '/src/assets/images/hero_alqudwah_santri_1796168651198.jpg',
  },
];

export const PROGRAMS_DATA: ProgramItem[] = [
  {
    id: 'prog-harian',
    title: 'Halaqah Tilawah & Tahsin Harian',
    category: 'Harian',
    schedule: 'Setiap Hari · Ba’da Subuh & Ashar',
    summary:
      'Latihan talaqqi tilawah dan tahsin Al-Qur’an terstruktur bersama 12 pembina bersanad untuk menjaga ketepatan makhraj dan kefasihan tajwid.',
    mentorCount: 12,
    imageWebp: '/optimized/program_tahfidz_1796168652016.webp',
    imageFallback: '/src/assets/images/program_tahfidz_1796168652016.jpg',
    featured: true,
  },
  {
    id: 'prog-mingguan',
    title: 'Kajian Tajwid, Nagham & Qiraat Mingguan',
    category: 'Mingguan',
    schedule: 'Setiap Kamis Malam · 20:00 WIB',
    summary:
      'Pendalaman kaidah tajwid Matan Jazariyah, seni baca Al-Qur’an (nagham), serta pengenalan qiraat mutawatirah.',
    mentorCount: 4,
    imageWebp: '/optimized/program_kajian_1796168651638.webp',
    imageFallback: '/src/assets/images/program_kajian_1796168651638.jpg',
  },
  {
    id: 'prog-bulanan',
    title: 'Majelis Tilawah Kubro & Evaluasi Sanad Bulanan',
    category: 'Bulanan',
    schedule: 'Ahad Akhir Bulan · 08:00 WIB',
    summary:
      'Majelis tilawah Al-Qur’an mujawwad berjamaah dilanjutkan evaluasi kefasihan tajwid bersanad dan penguatan adab Qur’ani.',
    mentorCount: 8,
    imageWebp: '/optimized/update_milestone_1796168653659.webp',
    imageFallback: '/src/assets/images/update_milestone_1796168653659.jpg',
  },
  {
    id: 'prog-event',
    title: 'Festival Musabaqah & Seminar Nasional',
    category: 'Event',
    schedule: 'Insidental · Semesteran',
    summary:
      'Ajang musabaqah tilawatil Qur’an, seni nagham dan qiraat, serta seminar keislaman terbuka bagi pelajar dan masyarakat umum.',
    mentorCount: 12,
    imageWebp: '/optimized/hero_alqudwah_santri_1796168651198.webp',
    imageFallback: '/src/assets/images/hero_alqudwah_santri_1796168651198.jpg',
    featured: true,
  },
  {
    id: 'prog-tahunan',
    title: 'Haflah Sanad & Daurah Qiraat Ramadhan',
    category: 'Tahunan',
    schedule: 'Bulan Ramadhan & Akhir Tahun Ajaran',
    summary:
      'Daurah intensif pendalaman tajwid bersanad dan qiraat selama Ramadhan serta penganugerahan syahadah sanad.',
    mentorCount: 12,
    imageWebp: '/optimized/program_tahfidz_1796168652016.webp',
    imageFallback: '/src/assets/images/program_tahfidz_1796168652016.jpg',
  },
  {
    id: 'prog-lainnya',
    title: 'Pengabdian Masyarakat & Bina TPQ',
    category: 'Lainnya',
    schedule: 'Berkala · Wilayah Pasuruan & Sekitar',
    summary:
      'Pendampingan metode pengajaran Al-Qur’an bagi TPQ mitra serta bakti sosial pendidikan di masyarakat sekitar Raci.',
    mentorCount: 6,
    imageWebp: '/optimized/program_kajian_1796168651638.webp',
    imageFallback: '/src/assets/images/program_kajian_1796168651638.jpg',
  },
];

export const MEMBER_YEARS = ['2020', '2021', '2022', '2023', '2024', '2025', '2026', '2027', '2028'];

const CURATED_MEMBERS: Record<string, Record<'anggota' | 'pengurus', Omit<MemberProfile, 'year' | 'type'>[]>> = {
  '2020': {
    anggota: [
      { id: '20-a1', name: 'Andika Pratama', role: 'Anggota Aktif', division: 'Divisi Keagamaan', initials: 'AP', accentHex: '#9a3412' },
      { id: '20-a2', name: 'Najib Al-Faruq', role: 'Anggota Aktif', division: 'Divisi Humas', initials: 'NF', accentHex: '#3c2a2a' },
      { id: '20-a3', name: 'Fikri Maulana', role: 'Anggota Senior', division: 'Divisi Seni & Tilawah', initials: 'FM', accentHex: '#78350f' },
      { id: '20-a4', name: 'Rizal Hakim', role: 'Anggota Senior', division: 'Divisi Pendidikan', initials: 'RH', accentHex: '#14532d' },
    ],
    pengurus: [
      { id: '20-p1', name: 'Ust. Abdullah', role: 'Ketua Umum 2020', division: 'Penanggung Jawab Organisasi', initials: 'UA', accentHex: '#3c2a2a' },
      { id: '20-p2', name: 'Hasan Basri', role: 'Sekretaris 2020', division: 'Administrasi & Arsip', initials: 'HB', accentHex: '#9a3412' },
      { id: '20-p3', name: 'Ahmad Dahlan', role: 'Bendahara 2020', division: 'Keuangan & Operasional', initials: 'AD', accentHex: '#78350f' },
      { id: '20-p4', name: 'Zaenal Abidin', role: 'Koordinator 2020', division: 'Pengawas Kegiatan', initials: 'ZA', accentHex: '#1e3a8a' },
    ],
  },
  '2021': {
    anggota: [
      { id: '21-a1', name: 'Jamaluddin', role: 'Anggota Utama', division: 'Divisi Logistik', initials: 'JM', accentHex: '#78350f' },
      { id: '21-a2', name: 'Syaifullah', role: 'Anggota Utama', division: 'Divisi Media & IT', initials: 'SY', accentHex: '#1e3a8a' },
      { id: '21-a3', name: 'Hamzah Rasyid', role: 'Anggota Aktif', division: 'Divisi Dokumentasi', initials: 'HR', accentHex: '#3c2a2a' },
      { id: '21-a4', name: 'Bilal Assegaf', role: 'Anggota Aktif', division: 'Divisi Kebersihan & Sarpras', initials: 'BA', accentHex: '#14532d' },
    ],
    pengurus: [
      { id: '21-p1', name: 'Ust. Mahmud', role: 'Ketua Umum 2021', division: 'Penanggung Jawab Periode', initials: 'UM', accentHex: '#3c2a2a' },
      { id: '21-p2', name: 'Fathurrahman', role: 'Wakil Ketua 2021', division: 'Pendamping Manajemen', initials: 'FR', accentHex: '#9a3412' },
      { id: '21-p3', name: 'Lukman Hakim', role: 'Sekretaris 2021', division: 'Kepala Sekretariat', initials: 'LH', accentHex: '#78350f' },
      { id: '21-p4', name: 'Mustofa Kamal', role: 'Bendahara 2021', division: 'Pengelola Anggaran', initials: 'MK', accentHex: '#14532d' },
    ],
  },
  '2026': {
    anggota: [
      { id: '26-a1', name: 'Muhammad Farhan', role: 'Anggota Berprestasi', division: 'Divisi Tilawah Bersanad', initials: 'MF', accentHex: '#3c2a2a' },
      { id: '26-a2', name: 'Zaki Al-Mubarok', role: 'Anggota Aktif', division: 'Divisi Qiraat & Nagham', initials: 'ZM', accentHex: '#9a3412' },
      { id: '26-a3', name: 'Imam Syafi’i', role: 'Anggota Aktif', division: 'Divisi Kajian Kitab', initials: 'IS', accentHex: '#78350f' },
      { id: '26-a4', name: 'Naufal Ridho', role: 'Anggota Aktif', division: 'Divisi Publikasi Digital', initials: 'NR', accentHex: '#14532d' },
    ],
    pengurus: [
      // Pembina
      { id: '26-p-pem-1', name: 'Alwi Syirozi', role: 'Pembina', division: 'Pembina', initials: 'AS', accentHex: '#3c2a2a' },
      { id: '26-p-pem-2', name: 'Muhammad Syarofal Zein', role: 'Pembina', division: 'Pembina', initials: 'MS', accentHex: '#78350f' },
      { id: '26-p-pem-3', name: 'Rifqi Ramdhani', role: 'Pembina', division: 'Pembina', initials: 'RR', accentHex: '#9a3412' },

      // BPH (Badan Pengurus Harian)
      { id: '26-p-bph-1', name: 'Muhammad Kamil Al-Batawi', role: 'Ketua Umum', division: 'BPH (Badan Pengurus Harian)', initials: 'MK', accentHex: '#3c2a2a' },
      { id: '26-p-bph-2', name: 'Syarif Hafidz', role: 'Wakil 1 Ketua Umum', division: 'BPH (Badan Pengurus Harian)', initials: 'SH', accentHex: '#9a3412' },
      { id: '26-p-bph-3', name: 'Maulana Ishak', role: 'Wakil 2 Ketua Umum', division: 'BPH (Badan Pengurus Harian)', initials: 'MI', accentHex: '#78350f' },
      { id: '26-p-bph-4', name: 'Moh. Maulana Ali Akbar', role: 'Sekum 1', division: 'BPH (Badan Pengurus Harian)', initials: 'MA', accentHex: '#14532d' },
      { id: '26-p-bph-5', name: 'Briliawan Aqsho', role: 'Sekum 2', division: 'BPH (Badan Pengurus Harian)', initials: 'BA', accentHex: '#1e3a8a' },
      { id: '26-p-bph-6', name: 'Ahmad Hibatullah Rahman', role: 'Bendahara', division: 'BPH (Badan Pengurus Harian)', initials: 'AH', accentHex: '#3c2a2a' },
      { id: '26-p-bph-7', name: 'Azmi Fauzan', role: 'Bendahara 2', division: 'BPH (Badan Pengurus Harian)', initials: 'AF', accentHex: '#9a3412' },

      // PSDM
      { id: '26-p-psdm-1', name: 'M. Fiqran Mumtaz Al Jailani', role: 'Ketua', division: 'PSDM', initials: 'MF', accentHex: '#3c2a2a' },
      { id: '26-p-psdm-2', name: 'Wildy Rizmiansyah', role: 'Wakil', division: 'PSDM', initials: 'WR', accentHex: '#78350f' },
      { id: '26-p-psdm-3', name: 'Ahmad Didat Bushthami', role: 'Member', division: 'PSDM', initials: 'AD', accentHex: '#14532d' },

      // Divisi Event Creative
      { id: '26-p-ec-1', name: 'Ahmad Marhusaini', role: 'Ketua', division: 'Divisi Event Creative', initials: 'AM', accentHex: '#3c2a2a' },
      { id: '26-p-ec-2', name: 'Fathan Mubin', role: 'Wakil', division: 'Divisi Event Creative', initials: 'FM', accentHex: '#9a3412' },
      { id: '26-p-ec-3', name: 'Naufal Rahil Al-Aflah', role: 'Member', division: 'Divisi Event Creative', initials: 'NR', accentHex: '#1e3a8a' },

      // Divisi Humas
      { id: '26-p-hum-1', name: 'Muhammad Nawal Reza', role: 'Ketua Divisi', division: 'Divisi Humas', initials: 'MN', accentHex: '#3c2a2a' },
      { id: '26-p-hum-2', name: 'Fikri Wicaksana', role: 'Wakil', division: 'Divisi Humas', initials: 'FW', accentHex: '#78350f' },
      { id: '26-p-hum-3', name: 'Ahmad Fauzi Nurroyhan', role: 'Member', division: 'Divisi Humas', initials: 'AF', accentHex: '#9a3412' },
      { id: '26-p-hum-4', name: 'Muhammad Arridho', role: 'Member', division: 'Divisi Humas', initials: 'MA', accentHex: '#14532d' },

      // Divisi Kewirausahaan
      { id: '26-p-kwu-1', name: 'Abdurrahman Nur Choliq', role: 'Ketua', division: 'Divisi Kewirausahaan', initials: 'AN', accentHex: '#3c2a2a' },
      { id: '26-p-kwu-2', name: 'Ahmad Kafi Arrizki Al-Banjari', role: 'Member', division: 'Divisi Kewirausahaan', initials: 'AK', accentHex: '#78350f' },
      { id: '26-p-kwu-3', name: 'Fahmi Ibadurrahman', role: 'Member', division: 'Divisi Kewirausahaan', initials: 'FI', accentHex: '#9a3412' },

      // Divisi Multimedia
      { id: '26-p-mul-1', name: 'Gilang Saputra', role: 'Ketua', division: 'Divisi Multimedia', initials: 'GS', accentHex: '#3c2a2a' },
      { id: '26-p-mul-2', name: 'Muhammad Nur Hervan', role: 'Wakil', division: 'Divisi Multimedia', initials: 'MN', accentHex: '#1e3a8a' },
      { id: '26-p-mul-3', name: 'Habeeb Akhy Omardy', role: 'Member', division: 'Divisi Multimedia', initials: 'HA', accentHex: '#9a3412' },

      // Divisi Peralatan
      { id: '26-p-per-1', name: 'Satam Adiyawan', role: 'Ketua Divisi', division: 'Divisi Peralatan', initials: 'SA', accentHex: '#3c2a2a' },
      { id: '26-p-per-2', name: 'M. Yazied Mumtaz', role: 'Wakil', division: 'Divisi Peralatan', initials: 'MY', accentHex: '#78350f' },
      { id: '26-p-per-3', name: 'Aflah Najib', role: 'Member', division: 'Divisi Peralatan', initials: 'AN', accentHex: '#14532d' },

      // Divisi Pertamuan
      { id: '26-p-tam-1', name: 'Abhi Nurhidayah', role: 'Ketua', division: 'Divisi Pertamuan', initials: 'AN', accentHex: '#3c2a2a' },
      { id: '26-p-tam-2', name: 'Hafis Yazid', role: 'Member', division: 'Divisi Pertamuan', initials: 'HY', accentHex: '#9a3412' },
      { id: '26-p-tam-3', name: 'Muhammad Faridz Fahreza', role: 'Member', division: 'Divisi Pertamuan', initials: 'MF', accentHex: '#78350f' },
      { id: '26-p-tam-4', name: 'Muhammad Iqbal', role: 'Member', division: 'Divisi Pertamuan', initials: 'MI', accentHex: '#1e3a8a' },

      // Divisi Tilawah
      { id: '26-p-til-1', name: "Muhammad Rofi'ul Akbar", role: 'Ketua', division: 'Divisi Tilawah', initials: 'MR', accentHex: '#3c2a2a' },
      { id: '26-p-til-2', name: 'Mukhtaruddin', role: 'BPH', division: 'Divisi Tilawah', initials: 'MK', accentHex: '#9a3412' },
      { id: '26-p-til-3', name: 'Maulana Syarif Agil', role: 'Wakil 1', division: 'Divisi Tilawah', initials: 'MS', accentHex: '#78350f' },
      { id: '26-p-til-4', name: 'Muhammad Farhan Ardine', role: 'Wakil 2', division: 'Divisi Tilawah', initials: 'MF', accentHex: '#14532d' },
      { id: '26-p-til-5', name: 'A. Muwaffaq Muhtahajjid', role: 'Member', division: 'Divisi Tilawah', initials: 'AM', accentHex: '#1e3a8a' },
      { id: '26-p-til-6', name: 'Andi M. Oscar', role: 'Member', division: 'Divisi Tilawah', initials: 'AO', accentHex: '#3c2a2a' },
      { id: '26-p-til-7', name: 'Deden Toyifur Abdillah', role: 'Member', division: 'Divisi Tilawah', initials: 'DT', accentHex: '#9a3412' },
      { id: '26-p-til-8', name: 'Irvan', role: 'Member', division: 'Divisi Tilawah', initials: 'IR', accentHex: '#78350f' },
      { id: '26-p-til-9', name: 'Muhammad Azka Saputra', role: 'Member', division: 'Divisi Tilawah', initials: 'MA', accentHex: '#14532d' },
      { id: '26-p-til-10', name: 'Muhammad Faiz', role: 'Member', division: 'Divisi Tilawah', initials: 'MF', accentHex: '#1e3a8a' },
      { id: '26-p-til-11', name: 'Sirojuddin Abdjul', role: 'Member', division: 'Divisi Tilawah', initials: 'SA', accentHex: '#3c2a2a' },
      { id: '26-p-til-12', name: 'Syahru Ramadhan', role: 'Member', division: 'Divisi Tilawah', initials: 'SR', accentHex: '#9a3412' },
    ],
  },
};

export const STORE_PRODUCTS: StoreProduct[] = [
  {
    id: 'prod-01',
    name: 'Kaos Eksklusif Al-Qudwah Official Edition (Cream)',
    category: 'Edisi Khusus',
    price: 95000,
    originalPrice: 120000,
    badge: 'Hemat 20%',
    rating: 4.9,
    soldLabel: '150+ terjual',
    imageWebp: '/optimized/merch_tshirt_cream_1796168651993.webp',
    imageFallback: '/src/assets/images/merch_tshirt_cream_1796168651993.jpg',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 'prod-02',
    name: 'T-Shirt Casual Espresso Katun Combed 24s',
    category: 'T-Shirt',
    price: 100000,
    badge: 'Terlaris',
    rating: 4.8,
    soldLabel: '320+ terjual',
    imageWebp: '/optimized/merch_tshirt_espresso_1796168652513.webp',
    imageFallback: '/src/assets/images/merch_tshirt_espresso_1796168652513.jpg',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod-03',
    name: 'Kaos Harian Sand Cotton Minimalis Al-Qudwah',
    category: 'T-Shirt',
    price: 85000,
    rating: 4.7,
    soldLabel: '90+ terjual',
    imageWebp: '/optimized/merch_tshirt_cream_1796168651993.webp',
    imageFallback: '/src/assets/images/merch_tshirt_cream_1796168651993.jpg',
    sizes: ['M', 'L', 'XL'],
  },
  {
    id: 'prod-04',
    name: "T-Shirt Special Edition Ahlul Qurra' Heritage",
    category: 'Edisi Khusus',
    price: 110000,
    originalPrice: 125000,
    badge: 'Hemat 12%',
    rating: 5.0,
    soldLabel: '210+ terjual',
    imageWebp: '/optimized/merch_tshirt_espresso_1796168652513.webp',
    imageFallback: '/src/assets/images/merch_tshirt_espresso_1796168652513.jpg',
    sizes: ['M', 'L', 'XL', 'XXL'],
  },
];

export function filterProgramsByCategory(
  programs: ProgramItem[],
  category: ProgramCategory
): ProgramItem[] {
  if (category === 'Semua') return programs;
  return programs.filter((item) => item.category === category);
}

export function getMembersForYearAndRole(
  year: string,
  role: 'anggota' | 'pengurus'
): MemberProfile[] {
  const curated = CURATED_MEMBERS[year]?.[role];
  if (curated) {
    return curated.map((entry) => ({
      ...entry,
      year,
      type: role,
    }));
  }

  const label = role === 'anggota' ? 'Anggota' : 'Pengurus';
  const divisions =
    role === 'anggota'
      ? ['Divisi Tajwid', 'Divisi Tilawah', 'Divisi Qiraat & Nagham', 'Divisi Pengabdian']
      : ['Dewan Ketua', 'Sekretariat', 'Bendahara', 'Koordinator Halaqah'];
  const accents = ['#3c2a2a', '#9a3412', '#78350f', '#14532d'];

  return divisions.map((division, idx) => ({
    id: `${year}-${role}-${idx + 1}`,
    name: `${label} Periode ${year} #${idx + 1}`,
    role: role === 'anggota' ? 'Anggota Aktif' : 'Pengurus Harian',
    division: `${division} · Angkatan ${year}`,
    year,
    type: role,
    initials: `${label[0]}${idx + 1}`,
    accentHex: accents[idx % accents.length],
  }));
}

export function addToCartItems(
  items: CartItem[],
  productId: string,
  size: string
): CartItem[] {
  const existing = items.find((item) => item.productId === productId && item.size === size);
  if (existing) {
    return items.map((item) =>
      item.productId === productId && item.size === size
        ? { ...item, quantity: Math.min(20, item.quantity + 1) }
        : item
    );
  }
  return [...items, { productId, size, quantity: 1 }];
}

export function updateCartQuantity(
  items: CartItem[],
  productId: string,
  size: string,
  delta: number
): CartItem[] {
  return items
    .map((item) =>
      item.productId === productId && item.size === size
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function calculateCartSummary(
  items: CartItem[],
  products: StoreProduct[]
): { totalItems: number; totalPrice: number } {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let totalItems = 0;
  let totalPrice = 0;
  for (const item of items) {
    const prod = productMap.get(item.productId);
    if (!prod) continue;
    totalItems += item.quantity;
    totalPrice += prod.price * item.quantity;
  }
  return { totalItems, totalPrice };
}

export function formatRupiah(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`;
}

export const OFFICIAL_DONATION_ACCOUNT = {
  bank: 'BRI',
  accountNumber: '351101053968536',
  accountName: 'Royhan',
  whatsappConfirm: '6282228037315',
  whatsappDisplay: '+62 822-2803-7315',
  currentCampaign:
    "Acara Hauliah KH. Zaini bin Abdul Ghani dan Pelantikan Kepengurusan Jam'iyyah Al-Qudwah",
} as const;

export interface CertificateRecord {
  code: string;
  recipientName: string;
  title: string;
  category: string;
  issuedAt: string;
}

export const CERTIFICATES_REGISTRY: CertificateRecord[] = [];

export type CertificateVerificationResult =
  | { status: 'verified'; normalizedCode: string; record: CertificateRecord }
  | { status: 'pending_registry'; normalizedCode: string }
  | { status: 'not_found'; normalizedCode: string };

export function verifyCertificateCode(
  rawCode: string,
  registry: CertificateRecord[] = CERTIFICATES_REGISTRY
): CertificateVerificationResult {
  const normalizedCode = rawCode.trim().toUpperCase().replace(/\s+/g, '');
  if (registry.length === 0) {
    return { status: 'pending_registry', normalizedCode };
  }
  const match = registry.find(
    (item) => item.code.trim().toUpperCase().replace(/\s+/g, '') === normalizedCode
  );
  if (match) {
    return { status: 'verified', normalizedCode, record: match };
  }
  return { status: 'not_found', normalizedCode };
}

export interface UpdateDetailPoint {
  tag: string;
  heading: string;
  description: string;
}

export interface UpdateDetailContent {
  badgeLabel: string;
  subtitle: string;
  overviewParagraphs: string[];
  stats: Array<{ value: string; label: string }>;
  timelineTitle: string;
  timelinePoints: UpdateDetailPoint[];
  leftColumnTitle: string;
  leftColumnBody: string;
  rightColumnTitle: string;
  rightColumnBody: string;
}

export function parseUpdateDetailId(cleanRoutePath: string): string | null {
  if (!cleanRoutePath.startsWith('/update/')) return null;
  const rest = cleanRoutePath.slice('/update/'.length).replace(/\/+$/, '');
  if (!rest || rest.includes('/')) return null;
  try {
    return decodeURIComponent(rest);
  } catch {
    return rest;
  }
}

export function getUpdateDetailContent(update: UpdateItem): UpdateDetailContent {
  if (update.id === 'upd-2026-12-17') {
    return {
      badgeLabel: `${update.dateLabel} · ${update.category}`,
      subtitle:
        "Majelis Dzikir Haul As-Syekh Muhammad Zaini Bin Abdul Ghani & Pelantikan Kepengurusan Jam'iyah Al-Qudwah",
      overviewParagraphs: [
        "Jam'iyah Al-Qudwah (Ahlul Qurra' Darullughah Wadda'wah) menyelenggarakan majelis dzikir haul As-Syekh Muhammad Zaini Bin Abdul Ghani sekaligus pelantikan jajaran kepengurusan baru masa bakti 2026.",
        "Kegiatan ini menjadi momentum spiritual untuk meneladani akhlak para ulama sekaligus meneguhkan ikrar khidmat para pengurus dalam mengembangkan pembinaan qari' Al-Qur'an yang fasih tajwid bersanad, mendalami ilmu qira'at serta nagham, dan menghidupkan adab Qur'ani.",
      ],
      stats: [
        { value: '17 Des 2026', label: 'Tanggal Kegiatan' },
        { value: '45 Pengurus', label: 'Dilantik Masa Bakti 2026' },
        { value: '10 Divisi', label: 'Pembina hingga Tilawah' },
      ],
      timelineTitle: 'Rangkaian Agenda',
      timelinePoints: [
        {
          tag: 'Pembukaan · Majelis Dzikir & Haul',
          heading: 'Dzikir, Tahlil, dan Doa Haul Bersama',
          description:
            'Pembacaan ayat suci Al-Qur’an, dzikir bersama, dan doa haul untuk As-Syekh Muhammad Zaini Bin Abdul Ghani sebagai bentuk tawassul dan penghormatan kepada ulama.',
        },
        {
          tag: 'Inti Acara · Pelantikan Resmi',
          heading: 'Pengukuhan Kepengurusan Jam’iyah Al-Qudwah 2026',
          description:
            'Pembacaan ikrar amanah dan penyerahan mandat tugas kepada BPH serta seluruh koordinator divisi di bawah bimbingan Dewan Pembina.',
        },
        {
          tag: 'Penutup · Khidmat & Silaturahmi',
          heading: 'Arahan Pembina dan Doa Penutup',
          description:
            'Pengarahan visi pembinaan qari’, tajwid bersanad, qira’at, dan nagham selama satu periode ke depan disertai ramah tamah santri dan tamu undangan.',
        },
      ],
      leftColumnTitle: 'Makna & Tujuan Kegiatan',
      leftColumnBody:
        'Memperkuat ikatan ruhani dengan para masayikh sekaligus menata barisan khidmat organisasi agar program pembinaan Al-Qur’an berjalan lebih tertib, istiqamah, dan memberi manfaat luas.',
      rightColumnTitle: 'Informasi & Dokumentasi',
      rightColumnBody:
        'Dokumentasi foto dan arsip resmi kegiatan akan segera ditambahkan pada halaman ini setelah rangkaian acara selesai. Informasi donasi kegiatan tersedia pada halaman Donasi atau melalui WhatsApp resmi Al-Qudwah.',
    };
  }

  return {
    badgeLabel: `${update.dateLabel} · ${update.category}`,
    subtitle: update.summary,
    overviewParagraphs: [
      update.detail,
      'Program dan pembaruan ini merupakan bagian dari ikhtiar berkelanjutan Jam’iyah Al-Qudwah (Ahlul Qurra’ Darullughah Wadda’wah) dalam memajukan pembinaan qari’, tajwid bersanad, serta ilmu qira’at dan nagham.',
    ],
    stats: [
      { value: update.dateLabel, label: 'Tanggal Rilis' },
      { value: update.category, label: 'Kategori Update' },
      { value: 'Al-Qudwah', label: 'Ahlul Qurra’ Dalwa' },
    ],
    timelineTitle: 'Poin Utama Pembaruan',
    timelinePoints: [
      {
        tag: `Sorotan · ${update.category}`,
        heading: update.title,
        description: update.summary,
      },
      {
        tag: 'Penjelasan Resmi',
        heading: 'Uraian Pelaksanaan & Manfaat',
        description: update.detail,
      },
      {
        tag: 'Tindak Lanjut · Al-Qudwah',
        heading: 'Keterbukaan Informasi Santri & Alumni',
        description:
          'Setiap perkembangan terbaru disiarkan melalui kanal Update resmi dan notifikasi portal agar mudah diakses oleh santri, wali santri, alumni, dan masyarakat.',
      },
    ],
    leftColumnTitle: 'Fokus Pembinaan Al-Qudwah',
    leftColumnBody:
      'Mencetak generasi qari’ Al-Qur’an yang fasih tajwid bersanad, mendalami ilmu qira’at serta nagham, dan menghidupkan akhlak Qur’ani dalam khidmat kepada umat.',
    rightColumnTitle: 'Akses Kanal Resmi',
    rightColumnBody:
      'Ikuti informasi lanjutan melalui menu Program, Anggota, Verifikasi Keaslian dokumen, maupun Hubungi Kami di halaman Tentang Kami.',
  };
}

export interface MemberProfileDetails {
  categoryLabel: string;
  periodLabel: string;
  focusArea: string;
  description: string;
}

const DIVISION_DESCRIPTIONS: Array<[RegExp, string]> = [
  [/^Pembina/i, 'Memberikan arahan keilmuan, pembinaan akhlak Qur’ani, serta pengawasan jalannya program organisasi Al-Qudwah.'],
  [/^BPH/i, 'Mengkoordinasikan kepemimpinan harian, administrasi kesekretariatan, tata kelola keuangan, dan kebijakan strategis Al-Qudwah.'],
  [/PSDM/i, 'Membina kaderisasi, kedisiplinan, serta peningkatan kapasitas sumber daya anggota dan pengurus Al-Qudwah.'],
  [/Event Creative/i, 'Merancang konsep acara syiar Qur’ani, majelis haul, musabaqah, serta kegiatan kreatif Jam’iyah Al-Qudwah.'],
  [/Humas/i, 'Menjalin komunikasi resmi dengan santri, alumni, wali santri, dan mitra dakwah Al-Qudwah.'],
  [/Kewirausahaan/i, 'Mengelola kemandirian ekonomi organisasi termasuk pengembangan unit usaha dan merchandise resmi Al-Qudwah Store.'],
  [/Multimedia/i, 'Mendokumentasikan kegiatan pembinaan, produksi desain dakwah visual, dan publikasi kanal media resmi Al-Qudwah.'],
  [/Peralatan/i, 'Menyiapkan sarana prasarana, tata suara tilawah, dan perlengkapan teknis seluruh majelis serta kegiatan Al-Qudwah.'],
  [/Pertamuan/i, 'Mengatur penyambutan masayikh, asatidz, wali santri, dan tamu kehormatan dalam berbagai agenda resmi Al-Qudwah.'],
  [/Tilawah/i, 'Menggerakkan pembinaan qari’, halaqah tilawah bersanad, pendalaman tajwid, qira’at, dan seni nagham Al-Qur’an.'],
  [/Qiraat|Nagham/i, 'Mendalami variasi qira’at mutawatirah serta penguasaan lagu dan irama tilawah Al-Qur’an yang mujawwad.'],
  [/Tajwid/i, 'Menjaga ketepatan makhraj, shifatul huruf, dan kefasihan hukum bacaan Al-Qur’an bersanad.'],
  [/Kajian Kitab/i, 'Mengkaji literatur ilmu Al-Qur’an, kaidah tajwid Matan Jazariyah, dan adab ahlul Qur’an.'],
  [/Publikasi/i, 'Menyebarkan informasi program, jadwal kajian, dan dokumentasi dakwah Al-Qudwah kepada masyarakat.'],
];

export function getMemberProfileDetails(member: MemberProfile): MemberProfileDetails {
  const categoryLabel = member.type === 'pengurus' ? 'Pengurus Resmi' : 'Anggota Aktif';
  const periodLabel = `Periode ${member.year}`;
  const matched = DIVISION_DESCRIPTIONS.find(([pattern]) => pattern.test(member.division));
  const description =
    matched?.[1] ??
    `Berperan aktif dalam khidmat pembinaan qari’, tajwid bersanad, qira’at, dan nagham di bawah naungan Jam’iyah Al-Qudwah pada ${periodLabel}.`;

  return {
    categoryLabel,
    periodLabel,
    focusArea: member.division,
    description,
  };
}




