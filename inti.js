// Sambungan ke Apps Script dan pengolahan password.
const SESI = {
  baca() { try { return JSON.parse(sessionStorage.getItem('aph-sesi')); } catch { return null; } },
  tulis(s) { try { s ? sessionStorage.setItem('aph-sesi', JSON.stringify(s)) : sessionStorage.removeItem('aph-sesi'); } catch {} },
};
// Data terakhir disimpan selama tab ini terbuka, supaya halaman langsung tampil sambil menunggu yang terbaru. Dihapus saat keluar atau ganti akun.
const INGAT = {
  baca(k) { try { const x = JSON.parse(sessionStorage.getItem('aph-data-' + k)); return x && x.u === SESI.baca()?.akun?.username ? x.d : null; } catch { return null; } },
  tulis(k, d) { const u = SESI.baca()?.akun?.username; if (!u) return; try { sessionStorage.setItem('aph-data-' + k, JSON.stringify({ u, d })); } catch { try { sessionStorage.removeItem('aph-data-' + k); } catch {} } },
  kosong() { try { Object.keys(sessionStorage).filter(k => k.startsWith('aph-data-')).forEach(k => sessionStorage.removeItem(k)); } catch {} },
};
// Aksi yang hanya membaca: aman dicoba lagi sendiri kalau sambungan putus atau Google sedang gagal menjawab.
const AKSI_BACA = /^(awal|status|saya|cuaca|agendaDaftar|akunDaftar|tamuDaftar|isiDaftar|dokumenDaftar|evalDaftar|evalHasil|evalHasilku|evalUtama|alatDaftar|alatFoto|permitDaftar|postDaftar|postBuka|sampulAmbil)$/;
class Galat extends Error { constructor(pesan, kode) { super(pesan); this.kode = kode; } }
const rapiId = s => s.trim().toLowerCase();

// Password diubah menjadi kunci di browser (PBKDF2). Password asli tidak pernah dikirim atau disimpan.
// Teks 'acid-plant-hpal|' di bawah hanya bumbu internal. Jangan diubah: semua password akan berhenti berlaku.
async function kunci(id, sandi) {
  if (!globalThis.crypto?.subtle) throw new Galat('Buka web ini lewat alamat https:// agar login bisa berjalan.');
  const e = new TextEncoder(), k = await crypto.subtle.importKey('raw', e.encode(sandi), 'PBKDF2', false, ['deriveBits']);
  const b = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: e.encode('acid-plant-hpal|' + rapiId(id)), iterations: 310000 }, k, 256);
  return [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
}

// Semua fitur memanggil data lewat fungsi ini: await api('namaAksi', { ... })
async function api(aksi, data = {}) {
  const isi = { ...data, aksi, token: SESI.baca()?.token };
  if (!API_URL) throw new Galat('URL Apps Script belum diisi di pengaturan.js.');
  let j;
  // Tanpa header tambahan, karena Apps Script tidak menerima permintaan preflight.
  for (let ke = 1, maks = AKSI_BACA.test(aksi) ? 3 : 1; ; ke++) try {
    const batal = new AbortController(), t = maks > 1 && setTimeout(() => batal.abort(), 45000);
    try { j = await (await fetch(API_URL, { method: 'POST', body: JSON.stringify(isi), signal: batal.signal })).json(); break; } finally { clearTimeout(t); }
  } catch { if (ke < maks && navigator.onLine !== false) { await new Promise(r => setTimeout(r, ke * 1200)); continue; } throw new Galat('Tidak bisa menghubungi spreadsheet. Periksa internet, lalu coba lagi.', 'JARINGAN'); }
  if (!j.ok && j.pesan === 'Aksi tidak dikenal.') throw new Galat('Kode.gs di Apps Script masih versi lama. Admin perlu memasang versi baru.', 'VERSI');
  if (!j.ok) throw new Galat(j.pesan || 'Terjadi kesalahan.', j.kode);
  return j.data;
}
