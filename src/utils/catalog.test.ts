import test from 'node:test';
import assert from 'node:assert/strict';
import {
  PROGRAMS_DATA,
  STORE_PRODUCTS,
  OFFICIAL_DONATION_ACCOUNT,
  filterProgramsByCategory,
  getMembersForYearAndRole,
  addToCartItems,
  updateCartQuantity,
  calculateCartSummary,
  formatRupiah,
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
});


