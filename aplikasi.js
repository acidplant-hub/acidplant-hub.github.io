const $ = id => document.getElementById(id);
const IKON = {
  minus: 'M5 12h14', ciut: 'M9 3v6H3M15 3v6h6M9 21v-6H3M15 21v-6h6', salin: 'M9 8h11v13H9zM16 8V3H5v13h4', qr: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM6 6h1v1H6zM17 6h1v1h-1zM6 17h1v1H6zM14 14h3v3h-3zM18 18h3v3h-3z',
  surya: 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2', candra: 'M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z', lonceng: 'M6 16v-6a6 6 0 0 1 12 0v6l2 2H4zM10 21h4', agenda: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M7 14h6M11 17.500h6', stok: 'M4 13a8 8 0 0 1 16 0zM2 13h20v3H2zM10 5v5M14 5v5', cuti: 'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4M8 15l3 3 5-5',
  gudang: 'M3 21V9l9-6 9 6v12zM7 21v-9h10v9M7 16h10', dokumen: 'M5 3h9l5 5v13H5zM14 3v5h5M8 13h8M8 17h8',
  hitung: 'M5 3h14v18H5zM8 6h8v4H8zM8 14h1M12 14h1M16 14h0M8 18h1M12 18h1M16 18h0', link: 'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',
  tabel: 'M3 4h18v16H3zM3 9h18M3 14.500h18M9 9v11', plus: 'M12 5v14M5 12h14', pensil: 'M4 20h4L19 9l-4-4L4 16zM13 7l4 4', sampah: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13M10 11v5M14 11v5', unduh: 'M12 4v11M7 11l5 5 5-5M5 20h14',
  folder: 'M3 6h6l2 3h10v11H3z', atur: 'M4 7h9M19 7h1M4 17h1M11 17h9M13 4h6v6h-6zM5 14h6v6H5z',
  sistem: 'M3 4h18v12H3zM9 20h6M12 16v4M7 12v-2M11 12V8M15 12v-3', penuh: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5', ulang: 'M20 11a8 8 0 1 0-2.500 6.500M20 5v6h-6', kiri: 'M15 5l-7 7 7 7', kanan: 'M9 5l7 7-7 7', jeda: 'M8 5v14M16 5v14', putar: 'M7 4l13 8-13 8z',
  rumah: 'M4 21V10l8-7 8 7v11h-6v-6h-4v6z', orang: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0z',
  gembok: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4', keluar: 'M10 4H4v16h6M15 8l4 4-4 4M19 12H9', lipat: 'M14 6l-6 6 6 6M20 6v12', menu: 'M4 7h16M4 12h16M4 17h16',
  panah: 'M5 9l7 7 7-7', 'k-alat': 'M14.500 6.500a4.500 4.500 0 0 1 6-1.500l-3 3 1.500 1.500 3-3a4.500 4.500 0 0 1-6.500 5.500L8 19.500a2 2 0 0 1-3.500-3.500l8-7.500a4.500 4.500 0 0 1 2-2z', 'k-management': 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7zM2 20a7 7 0 0 1 14 0zM16 4.500a3.500 3.500 0 0 1 0 6.500M18.500 14a7 7 0 0 1 3.500 6h-3',
  'k-safety': 'M12 3l8 3v6c0 5-3.500 8-8 9-4.500-1-8-4-8-9V6zM8.500 12l2.500 2.500 4.500-5', 'k-operasional': 'M3 21V10l6 4v-4l6 4V4h5v17zM7 17h2M13 17h2', 'k-dokumen': 'M3 6h6l2 3h10v11H3z',
};
const ik = n => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), p = document.createElementNS(s.namespaceURI, 'path'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('class', 'ik'); s.setAttribute('aria-hidden', 'true'); p.setAttribute('d', IKON[n] || IKON.link); s.append(p); return s; };
const el = (tag, teks = '', kelas = '') => { const e = document.createElement(tag); e.textContent = teks; if (kelas) e.className = kelas; return e; };
const isiTombol = (id, ikon, teks) => { $(id).replaceChildren(ik(ikon), el('span', teks)); $(id).title = teks; };
isiTombol('smasuk', 'orang', 'Masuk'); isiTombol('bset', 'atur', 'Setting'); isiTombol('bkeluar', 'keluar', 'Keluar'); isiTombol('lipat', 'lipat', 'Kecilkan menu'); $('buka').append(ik('menu'));

const WIT = { timeZone: 'Asia/Jayapura' };
// Pengunjung tanpa login: hanya bisa melihat.
const TAMU = { peran: 'tamu', nama: '', username: '', posting: false, akses: {} };
let saya = TAMU, setup = false, bingkai = {}, akun = [], sunting = null;
const adm = () => saya?.peran === 'admin';
// Fitur bawaan dari fitur.js, ditambah menu yang dibuat admin lewat website.
let menuku = [], dimuat = false; // dimuat: daftar menu dari server sudah diterima
// Akses fitur bawaan (Agenda, QR) untuk akun ini. Menu buatan admin sudah disaring di server. Aturannya sama dengan aturAkses_ di Kode.gs.
const TINGKAT = ['tidak', 'lihat', 'isi'];
function aturAkses(akses, kunci, area) { if (akses[kunci]) return akses[kunci]; const b = (area ? [area] : UNIT.map(u => u.id)).map(u => akses['baru-' + u]).filter(Boolean).map(x => TINGKAT.indexOf(x)); return b.length ? TINGKAT[Math.min(...b)] : ''; }
const kunciFitur = (f, area) => f.id === 'agenda' ? 'agenda-' + area : 'f-' + f.id;
/** Fitur dengan bawaan: hak penuhnya harus dipilih langsung untuk akun itu. Sama dengan aksesAlat_ di Kode.gs. */
const batasBawaan = (f, akses, kunci, area) => { const v = aturAkses(akses, kunci, area); return f.bawaan && !akses[kunci] && v !== 'tidak' ? f.bawaan : v; };
const aksesFitur = (f, area) => adm() ? 'isi' : saya === TAMU ? (TAMU.akses[kunciFitur(f, area)] === 'lihat' ? 'lihat' : 'tidak') : batasBawaan(f, saya.akses || {}, kunciFitur(f, area), f.id === 'agenda' ? area : '') || 'isi';
const boleh = () => [...FITUR.filter(f => (!f.khusus || f.khusus === saya.peran) && UNIT.some(u => aksesFitur(f, u.id) !== 'tidak')), ...menuku.map(m => ({ ...m, menu: m, ikon: { tabel: 'tabel', sistem: 'sistem' }[m.tipe] || 'dokumen' }))];

// Area yang sedang dipilih. Ini hanya mengatur tampilan; hak akses tetap diatur per menu dan per akun.
let unit = UNIT[0].id; try { const u = localStorage.getItem('aph-unit'); if (UNIT.some(x => x.id === u)) unit = u; } catch {}
const cocokDi = (f, area) => f.menu ? !f.menu.unit || f.menu.unit === area : (!f.unit || f.unit === area) && aksesFitur(f, area) !== 'tidak', cocok = f => cocokDi(f, unit), tampil = () => boleh().filter(cocok);
const kelompok = () => KATEGORI.map(g => [g, tampil().filter(f => f.kategori === g.id)]).filter(x => x[1].length);
const kartu = f => { const c = el('a', '', 'kartu'), i = el('i'), t = el('div'); c.href = '#' + f.id; i.append(ik(f.ikon)); t.append(el('h3', f.nama), el('p', f.ket)); c.append(i, t); return c; };

// ---- login
function lepasSesi() {
  saya = TAMU; SESI.tulis(null); INGAT.kosong();
  for (const f of Object.values(bingkai)) f.remove(); bingkai = {}; akun = []; $('takun').textContent = '';
  document.querySelectorAll('dialog[open]').forEach(d => d.close());
  menuku = []; dimuat = false; bersihKonten(); bersihAgenda(); bersihEvaluasi(); bersihPermit(); bersihInspeksi();
}
function layarTamu() { lepasSesi(); if (/^#(akun|setting|agenda|evaluasi|permit|inspeksi|m[0-9a-f]{12})/.test(location.hash) || location.hash === '#tulis') history.replaceState(null, '', '#beranda'); layarUtama(TAMU); muatAwal(); }
function layarMasuk(pesan = '') {
  if (saya !== TAMU || pesan) lepasSesi();
  $('gambar1').append(document.querySelector('.gambar')); $('kerangka').hidden = true; $('masuk').hidden = false;
  $('emasuk').textContent = pesan; $('msandi').value = ''; $('mid').focus();
  api('status').then(s => modeSetup(s.setup), e => { $('emasuk').textContent = e.message; });
}
function modeSetup(v) {
  setup = v; $('lkode').hidden = $('lnama').hidden = !v; $('kode').required = $('mnama').required = v; $('bantu').hidden = v;
  $('jmasuk').textContent = v ? 'Buat akun admin' : 'Masuk'; $('bmasuk').textContent = v ? 'Buat akun admin' : 'Masuk';
  $('msandi').autocomplete = v ? 'new-password' : 'current-password';
}
// Mengunci tombol selama proses berjalan, dan menampilkan pesan salah di tempatnya.
async function proses(form, galat, fn) {
  const b = form.querySelector('.utama'), t = b.textContent; b.disabled = true; b.textContent = 'Memproses…'; $(galat).textContent = '';
  try { await fn(); } catch (e) { if (e.kode === 'SESI') layarMasuk(e.message); else $(galat).textContent = e.message; }
  finally { b.disabled = false; if (b.textContent === 'Memproses…') b.textContent = t; }
}
const cekSandi = s => { if (s.length < 8) throw new Galat('Password minimal 8 karakter.'); };
const cekId = s => { if (!/^[a-z0-9][a-z0-9._-]{2,29}$/.test(s)) throw new Galat('ID harus 3 sampai 30 karakter: huruf, angka, titik, garis bawah, atau strip.'); };
$('fmasuk').onsubmit = e => {
  e.preventDefault();
  proses(e.target, 'emasuk', async () => {
    const username = rapiId($('mid').value), sandi = $('msandi').value; let r;
    if (setup) { cekId(username); cekSandi(sandi); r = await api('setupAdmin', { kode: $('kode').value.trim(), nama: $('mnama').value.trim(), username, kunci: await kunci(username, sandi) }); }
    else r = await api('masuk', { username, kunci: await kunci(username, sandi) });
    SESI.tulis(r); $('msandi').value = $('kode').value = ''; $('bmasuk').textContent = 'Masuk'; modeSetup(false); layarUtama(r.akun); muatAwal();
  });
};
$('bkeluar').onclick = () => { api('keluar').catch(() => {}); layarTamu(); };
$('kemasuk').onclick = $('smasuk').onclick = () => layarMasuk();
$('tamu').onclick = layarTamu;

// ---- kerangka dan menu samping
async function muatAwal() {
  try {
    const sebagai = saya.username, r = await api('awal'); if (saya.username !== sebagai) return;
    const buka = laci; dimuat = true;
    if (r.akun) { SESI.tulis({ ...SESI.baca(), akun: r.akun, menu: r.menu }); INGAT.tulis('post', r.post); }
    else try { localStorage.setItem('aph-umum', JSON.stringify({ menu: r.menu, post: r.post, tamu: r.tamu })); } catch {}
    terimaPost(r.post);
    const dulu = aturAreaEval(r.areaEval) ? '' : JSON.stringify([saya, menuku]); if (!r.akun) TAMU.akses = r.tamu || {};
    if (dulu !== JSON.stringify([r.akun || TAMU, r.menu])) { menuku = r.menu; if ($('masuk').hidden) layarUtama(r.akun || TAMU); } else if (!r.akun && $('masuk').hidden && /^#(agenda|evaluasi|permit|inspeksi|m[0-9a-f]{12})/.test(location.hash)) rute();
    const g = KATEGORI.find(g => g.id === buka); if (g && $('masuk').hidden) bukaLaci(g, [...$('tab').children].find(b => b.dataset.id === g.id));
  } catch (e) { if (e.kode === 'SESI') layarMasuk(e.message); else { $('kabar').textContent = ''; $('epost').textContent = e.message; } }
}
let pemilikBingkai = '';
function layarUtama(a) {
  // Sistem yang sudah terbuka memakai izin akun sebelumnya. Begitu akunnya berganti (misalnya baru login), semuanya dibuka ulang.
  if (a.username !== pemilikBingkai) { pemilikBingkai = a.username; for (const f of Object.values(bingkai)) f.remove(); bingkai = {}; }
  saya = a; jam(); const tamu = a === TAMU; $('bset').hidden = $('bkeluar').hidden = tamu; $('smasuk').hidden = $('kemasuk').hidden = !tamu; $('masuk').hidden = true; $('kerangka').hidden = false; $('gambar2').append(document.querySelector('.gambar'));
  gambarMenu(); gambarTab(); gambarPost();
  rute();
}
/** Area yang semua menunya tertutup untuk akun ini tidak ditawarkan di sakelar. */
function rapikanUnit() {
  const siap = saya !== TAMU && !adm() && (dimuat || menuku.length), ada = siap ? UNIT.filter(u => boleh().some(f => cocokDi(f, u.id))) : UNIT;
  $('unit').hidden = siap && ada.length < 2; if (ada.length && !ada.some(u => u.id === unit)) pilihUnit(ada[0].id);
}
function gambarMenu() {
  rapikanUnit();
  const m = $('menu'); m.textContent = '';
  const tambah = (ke, id, ikon, nama) => { const x = el('a'); x.href = '#' + id; x.title = nama; x.append(ik(ikon), el('span', nama)); ke.append(x); };
  tambah(m, 'beranda', 'rumah', 'Beranda');
  for (const [g, daftar] of kelompok()) {
    const b = el('button'), isi = el('div'), dalam = el('div'); b.type = 'button'; b.className = 'gm'; b.dataset.grup = g.id; b.title = g.nama; isi.className = 'gisi'; isi.id = 'gisi-' + g.id;
    b.setAttribute('aria-controls', isi.id); b.append(ik('k-' + g.id), el('span', g.nama), ik('panah')); isi.append(dalam); daftar.forEach(f => tambah(dalam, f.id, f.ikon, f.nama)); m.append(b, isi);
    // Saat menu dikecilkan, ikon kategori melebarkan menu lalu membukanya.
    b.onclick = () => { const sempit = $('samping').offsetWidth < 120; if (sempit) kecil(false); grupBuka = !sempit && grupBuka === g.id ? '' : g.id; aturGrup(); };
  }
  aturGrup(); gambarBawah();
}
/** Khusus HP: bilah navigasi di bawah dan pintasan ikon di Beranda. Di PC keduanya disembunyikan lewat gaya.css. */
function gambarBawah() {
  const roster = boleh().find(f => f.menu?.tipe === 'sistem' && /roster/i.test(f.nama)), isi = [['beranda', 'rumah', 'Beranda'], boleh().some(f => f.id === 'agenda') && ['agenda', FITUR.find(f => f.id === 'agenda').ikon, 'Agenda'], ['', 'menu', 'Menu'], roster && [roster.id, 'k-management', 'Roster'], saya === TAMU ? ['', 'orang', 'Masuk'] : ['setting', 'atur', 'Setting']].filter(Boolean);
  $('bawah').replaceChildren(...isi.map(([id, i, nama]) => { const x = el(id ? 'a' : 'button'); if (id) x.href = '#' + id; else { x.type = 'button'; x.onclick = nama === 'Masuk' ? () => layarMasuk() : () => $('kerangka').classList.contains('terbuka') ? $('tirai').click() : $('buka').click(); } x.append(ik(i), el('span', nama)); return x; }));
  const d = tampil(), k = d.slice(0, d.length > 8 ? 7 : 8).map(f => { const x = el('a'); x.href = '#' + f.id; x.append(ik(f.ikon), el('span', f.nama)); return x; });
  if (d.length > 8) { const x = el('button'); x.type = 'button'; x.onclick = () => $('buka').click(); x.append(ik('menu'), el('span', 'Semua menu')); k.push(x); } $('pintas').replaceChildren(...k);
}
/** Menu samping: hanya satu kategori yang terbuka. */
let grupBuka = '';
function aturGrup() { for (const b of $('menu').querySelectorAll('.gm')) { const y = b.dataset.grup === grupBuka; b.setAttribute('aria-expanded', y); b.nextSibling.classList.toggle('buka', y); } }
for (const w of [$('unit'), $('unit2'), $('untamu')]) w.append(...UNIT.map(u => { const b = el('button', u.nama); b.type = 'button'; b.dataset.id = u.id; b.onclick = () => gantiUnit(u.id); return b; }));
function pilihUnit(u) {
  unit = u; try { localStorage.setItem('aph-unit', u); } catch {}
  $('unit').style.setProperty('--ke', UNIT.findIndex(x => x.id === u)); for (const b of document.querySelectorAll('#unit button,#unit2 button,#untamu button')) b.setAttribute('aria-pressed', b.dataset.id === u);
  saringTamu(); window.gambarPost?.(); // postingan di Beranda mengikuti area; konten.js dimuat belakangan
}
pilihUnit(unit);
function gantiUnit(u) {
  if (u === unit) return; const buka = laci; pilihUnit(u); gambarMenu(); gambarTab();
  const h = location.hash.slice(1).split('/')[0] || 'beranda', f = boleh().find(f => f.id === h);
  // Dari lembar menu HP: halaman tetap, hanya daftar menunya yang berganti.
  if (f && !cocok(f) && $('kerangka').classList.contains('terbuka')) return tandaiMenu(h, f);
  if (f && !cocok(f)) { location.hash = 'beranda'; return; }
  tandaiMenu(h, f); if (h === 'agenda') gambarAgenda(); if (location.hash === '#evaluasi' && daftarE) gambarDaftar(); const g = KATEGORI.find(g => g.id === buka); if (g) bukaLaci(g, [...$('tab').children].find(b => b.dataset.id === g.id));
}
function tandaiMenu(h, f) {
  for (const a of $('menu').querySelectorAll('a')) a.hash === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (f?.id !== tandaiMenu.akhir) { tandaiMenu.akhir = f?.id; grupBuka = f?.kategori || ''; aturGrup(); }
  for (const b of $('menu').querySelectorAll('.gm')) b.classList.toggle('kini', b.dataset.grup === f?.kategori);
  for (const a of $('bawah').querySelectorAll('a')) a.hash === '#' + h ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  h === 'setting' ? $('bset').setAttribute('aria-current', 'page') : $('bset').removeAttribute('aria-current');
  for (const b of $('tab').children) b.classList.toggle('kini', b.dataset.id === f?.kategori);
}
function rute() {
  if (!$('masuk').hidden) return;
  let [h, folder] = location.hash.slice(1).split('/'); h ||= 'beranda'; if (h === 'akun') { h = 'setting'; folder = 'akun'; } const f = boleh().find(f => f.id === h); if (h === 'agenda' && saya === TAMU && !f && dimuat) return layarMasuk('Masuk dulu untuk membuka agenda.');
  if (h === 'permit' && saya === TAMU && !f && dimuat) return layarMasuk('Masuk dulu untuk membuka Maintenance Monitoring.');
  if (h === 'inspeksi' && saya === TAMU && !f && dimuat) return layarMasuk('Masuk dulu untuk membuka Emergency Equipment Inspection Monitoring.');
  if (h === 'evaluasi' && saya === TAMU && !f && dimuat) return layarMasuk('Masuk dulu untuk membuka ujian.');
  if (saya === TAMU && !f && dimuat && /^m[0-9a-f]{12}$/.test(h)) return layarMasuk('Halaman ini perlu login. Silakan masuk.'); // misalnya dari QR code
  const post = /^post-/.test(h), tulis = h === 'tulis' && saya.posting;
  if (!f && !post && !tulis && !(h === 'setting' && saya !== TAMU)) h = 'beranda';
  $('kerangka').classList.remove('terbuka'); tutupLaci();
  // Link langsung ke menu area lain: sakelarnya ikut pindah.
  if (f && !cocok(f)) { pilihUnit(f.menu ? f.menu.unit : UNIT.find(u => cocokDi(f, u.id)).id); gambarMenu(); gambarTab(); }
  tandaiMenu(h, f);
  $('merek2').textContent = f ? f.nama : h === 'setting' ? 'Setting' : h === 'agenda' ? 'Agenda' : post ? 'Postingan' : tulis ? 'Tulis postingan' : 'Acid Plant Official';
  document.title = (f ? f.nama : h === 'setting' ? 'Setting' : 'Beranda') + ' | Acid Plant Official';
  // Di beranda, tab berada di laut bawah gambar. Di halaman alat, tab pindah ke bar atas.
  const rumah = h === 'beranda'; $('kerangka').classList.toggle('rumah', rumah); warnaAtas();
  if (rumah) { document.querySelector('.hero').append($('unit')); $('laut').append($('tab'), $('kemasuk'), $('laci')); } else { $('bar').append($('unit'), $('tab'), $('kemasuk')); $('kerangka').append($('laci')); }
  const sistem = f?.menu?.tipe === 'sistem'; $('kerangka').classList.toggle('alat', !!f && !f.halaman && (!f.menu || sistem)); $('kerangka').classList.toggle('agenda', h === 'agenda');
  $('h-beranda').hidden = !rumah; $('h-setting').hidden = h !== 'setting'; $('h-agenda').hidden = h !== 'agenda'; $('h-evaluasi').hidden = h !== 'evaluasi'; $('h-permit').hidden = h !== 'permit'; $('h-inspeksi').hidden = h !== 'inspeksi'; if (h !== 'evaluasi') $('kerangka').classList.remove('ujian'); $('h-baca').hidden = !post; $('h-tulis').hidden = !tulis; $('h-menu').hidden = !f?.menu || sistem;
  // Alat tetap terbuka di belakang layar, jadi isiannya tidak hilang saat pindah menu.
  if (f && !f.menu && !f.halaman && !bingkai[h]) { const i = bingkai[h] = el('iframe'); i.src = f.url; i.title = f.nama; $('ruang').append(i); }
  if (sistem && !bingkai[h]) bukaSistem(f.menu);
  if (sistem && folder === 'kelola') bukaKelola(h);
  for (const id in bingkai) bingkai[id].hidden = id !== h;
  $('ruang').scrollTop = 0;
  if (h === 'setting') bukaSetting(folder); else if (h === 'agenda') bukaAgenda(folder); else if (h === 'evaluasi') bukaEvaluasi(); else if (h === 'permit') bukaPermit(); else if (h === 'inspeksi') bukaInspeksi(); else if (post) bukaPost(h.slice(5)); else if (tulis) siapTulis(); else if (f?.menu && !sistem) bukaMenu(f.menu, folder);
}
addEventListener('hashchange', rute);

// ---- tab kategori di atas dan panel yang meluncur turun
let laci = null;
function gambarTab() {
  laci = null; $('laci').classList.remove('buka'); $('panel').style.height = '0px';
  $('tab').replaceChildren(...KATEGORI.map(g => {
    const b = el('button', g.nama); b.dataset.id = g.id; b.setAttribute('aria-expanded', 'false'); b.setAttribute('aria-controls', 'panel');
    b.onclick = () => laci === g.id ? tutupLaci() : bukaLaci(g, b); return b;
  }));
}
function bukaLaci(g, b) {
  laci = g.id;
  for (const x of $('tab').children) x.setAttribute('aria-expanded', x === b);
  const t = el('div', '', 'judulp'), k = el('div', '', 'kisi'), daftar = tampil().filter(f => f.kategori === g.id), area = UNIT.find(x => x.id === unit).nama;
  t.append(el('h2', g.nama), el('p', g.ket));
  k.append(...daftar.map(kartu));
  if (adm()) { const b = el('button', '', 'kartu baru'), i = el('i'); i.append(ik('plus')); b.append(i, el('h3', 'Tambah menu')); b.onclick = () => aturMenu(null, g.id); k.append(b); }
  else if (!daftar.length) k.append(el('p', !dimuat ? 'Memuat menu…' : saya === TAMU ? 'Belum ada menu ' + area + ' yang dibuka untuk umum di sini. Masuk untuk melihat selengkapnya.' : 'Belum ada menu ' + area + ' di kategori ini.', 'kosong'));
  [...k.children].forEach((x, i) => x.style.setProperty('--i', i));
  const isi = el('div', '', 'isip'); isi.append(t, k); $('ipanel').replaceChildren(isi);
  $('laci').classList.add('buka'); $('panel').style.height = isi.offsetHeight + 'px';
  $('tab').scrollTo({ left: b.offsetLeft - 60, behavior: 'smooth' });
}
function tutupLaci() {
  laci = null; $('laci').classList.remove('buka'); $('panel').style.height = '0px';
  for (const x of $('tab').children) x.setAttribute('aria-expanded', 'false');
}
new ResizeObserver(() => { const x = $('ipanel').firstChild; if (laci && x) $('panel').style.height = x.offsetHeight + 'px'; }).observe($('ipanel'));
$('lapis').onclick = tutupLaci;
document.addEventListener('click', e => { if (laci && !e.target.closest('#tab, #laci, #unit, dialog')) tutupLaci(); });
$('panel').onclick = e => { if (e.target.closest('a')) tutupLaci(); };
const kecil = v => { $('kerangka').classList.toggle('kecil', v); isiTombol('lipat', 'lipat', v ? 'Lebarkan menu' : 'Kecilkan menu'); };
try { kecil(localStorage.getItem('aph-menu') === '1'); } catch {}
$('lipat').onclick = () => { const v = !$('kerangka').classList.contains('kecil'); kecil(v); try { localStorage.setItem('aph-menu', v ? '1' : '0'); } catch {} };
$('buka').onclick = () => { tutupLaci(); $('kerangka').classList.add('terbuka'); $('menu').querySelector('a').focus(); };
$('tirai').onclick = () => $('kerangka').classList.remove('terbuka');
// HP: lembar menu bisa ditutup dengan menggesernya ke bawah.
{ const s = $('samping'); let y0 = null, d = 0; s.addEventListener('touchstart', e => { y0 = s.scrollTop <= 0 && $('kerangka').classList.contains('terbuka') ? e.touches[0].clientY : null; d = 0; }, { passive: true });
  s.addEventListener('touchmove', e => { if (y0 === null) return; d = e.touches[0].clientY - y0; if (d > 0) { s.style.transition = 'none'; s.style.transform = `translateY(${d}px)`; } }, { passive: true });
  const lepas = () => { s.style.transition = s.style.transform = ''; if (y0 !== null && d > 90) $('tirai').click(); y0 = null; }; s.addEventListener('touchend', lepas); s.addEventListener('touchcancel', lepas); }
addEventListener('keydown', e => { if (e.key !== 'Escape') return; $('kerangka').classList.remove('terbuka'); if (laci) { const b = $('tab').querySelector('[aria-expanded=true]'); tutupLaci(); b?.focus(); } });
function jam() {
  // Jam, sapaan, dan langit mengikuti perangkat yang membuka. Agenda dan data kantor tetap WIT.
  const n = waktuKini(), j = n.getHours();
  $('jam').textContent = new Intl.DateTimeFormat('id-ID', { weekday: 'long', day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(n) + ' ' + zona();
  $('sapa').textContent = `Selamat ${j < 4 ? 'malam' : j < 11 ? 'pagi' : j < 15 ? 'siang' : j < 18 ? 'sore' : 'malam'}, ${saya.nama || 'selamat datang di website kami'}`; gambarLangit();
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) { jam(); muatCuaca(); } });
const tandaTema = () => isiTombol('btema', TEMA.gelap() ? 'surya' : 'candra', TEMA.gelap() ? 'Mode terang' : 'Mode gelap');
tandaTema(); addEventListener('tema', tandaTema); $('btema').onclick = () => TEMA.ganti();
setInterval(jam, 10000); muatCuaca(); setInterval(() => { if (!document.hidden) muatCuaca(); }, 300000);

// ---- setting: kelola akun (admin) dan ganti password dalam satu halaman
function bukaSetting(bagian) {
  const ke = !adm() || bagian === 'sandi' ? 'sandi' : bagian === 'tamu' ? 'tamu' : 'akun', akun = ke === 'akun'; $('setpilih').hidden = !adm();
  for (const b of $('setpilih').children) b.setAttribute('aria-pressed', b.dataset.set === ke);
  $('h-akun').hidden = !akun; $('fsandi').hidden = ke !== 'sandi'; $('ftamu').hidden = ke !== 'tamu'; if (ke === 'tamu') muatTamu(); $('fsandi').reset(); $('esandi').textContent = ''; if (akun) muatAkun();
}
for (const b of $('setpilih').children) b.onclick = () => { location.hash = 'setting/' + b.dataset.set; };

// ---- akses tanpa login: admin memilih menu yang bisa dilihat pengunjung
let aturTamu = null;
async function muatTamu() {
  $('etamu').textContent = ''; $('itamu').replaceChildren(el('p', 'Memuat…', 'info')); $('btamu').disabled = true;
  try { aturTamu = await api('tamuDaftar'); gambarTamu(); $('btamu').disabled = false; } catch (e) { $('itamu').textContent = ''; gagalApi(e, 'etamu'); }
}
function gambarTamu() {
  const w = $('itamu'), info = new Map(aturTamu.menu.map(m => [m.id, m])), nmUnit = u => UNIT.find(x => x.id === u)?.nama || 'HPAL dan ONC'; w.textContent = '';
  const semua = [...UNIT.map(u => ({ kategori: 'beranda', id: 'post-' + u.id, unit: u.id, nama: 'Postingan ' + u.nama, ket: 'Semua postingan di Beranda area ini, termasuk yang tampil di HPAL dan ONC', buka: aturTamu.fitur['post-' + u.id] !== 'tidak' })), ...FITUR.filter(f => !f.khusus).flatMap(f => f.id === 'agenda' ? UNIT.map(u => ({ kategori: f.kategori, id: 'agenda-' + u.id, unit: u.id, nama: f.nama + ' ' + u.nama, ket: 'Semua kegiatan dan PIC di area ini', buka: aturTamu.fitur['agenda-' + u.id] === 'lihat' })) : [{ kategori: f.kategori, id: 'f-' + f.id, unit: f.unit, nama: f.nama, ket: f.id === 'evaluasi' ? (f.unit ? f.unit.toUpperCase() : 'HPAL dan ONC') + '. Terbuka otomatis selama ada ujian untuk siapa saja' : nmUnit(f.unit) + (f.umum ? '. ' + f.umum : ''), data: !!f.umum, buka: aturTamu.fitur['f-' + f.id] === 'lihat' }]),
    ...menuku.filter(m => info.has(m.id)).map(m => { const i = info.get(m.id); return { kategori: m.kategori, id: m.id, unit: m.unit, nama: m.nama, tipe: m.tipe, khusus: i.khusus, buka: i.buka, ket: nmUnit(m.unit) + '. ' + (i.khusus ? 'Khusus admin, jadi tidak bisa dibuka tanpa login' : m.tipe === 'dokumen' ? (i.publik ? i.publik + ' dokumen berakses "Semua orang" yang terlihat' : 'Belum ada dokumen berakses "Semua orang", jadi belum terlihat') : m.tipe === 'tabel' ? 'Seluruh isi tabel terlihat' : /pengajuan/i.test(m.nama) ? 'Formulir bisa diisi dan dikirim tanpa login' : 'Seluruh isi sistem terlihat, tanpa bisa mengisi') }; })];
  for (const g of [{ id: 'beranda', nama: 'Beranda' }, ...KATEGORI]) {
    const d = semua.filter(x => x.kategori === g.id); if (!d.length) continue; w.append(el('h4', g.nama));
    for (const x of d) { const l = el('label', '', 'saklar'), t = el('span', x.nama), i = el('input'); t.append(el('small', x.ket)); i.type = 'checkbox'; i.setAttribute('role', 'switch'); i.checked = x.buka; i.disabled = !!x.khusus; i.dataset.kunci = x.id; i.dataset.nama = x.nama; i.dataset.awal = x.buka ? '1' : ''; if (x.data || x.tipe === 'sistem' || x.tipe === 'tabel') i.dataset.data = x.tipe || 'fitur'; l.dataset.unit = x.unit || ''; l.append(t, i); w.append(l); }
  }
  saringTamu();
}
/** Hanya menu milik area yang sedang dipilih. Menu yang tampil di HPAL dan ONC muncul di keduanya, dengan satu pengaturan yang sama. */
function saringTamu() {
  let judul = null; for (const x of $('itamu').children) { if (x.tagName === 'H4') { judul = x; x.hidden = true; } else if (x.classList.contains('saklar')) { x.hidden = !!x.dataset.unit && x.dataset.unit !== unit; if (!x.hidden) judul.hidden = false; } }
}
$('ttutup').onclick = () => { for (const i of $('itamu').querySelectorAll('.saklar:not([hidden]) input:not(:disabled)')) i.checked = false; };
$('ftamu').onsubmit = async e => {
  e.preventDefault(); const ubah = [...$('itamu').querySelectorAll('input')].filter(i => i.checked !== !!i.dataset.awal), data = ubah.filter(i => i.checked && i.dataset.data).map(i => i.dataset.nama);
  if (!ubah.length) return kabari('Tidak ada yang diubah.');
  if (data.length && !await yakin('Buka tanpa login?', data.join(', ') + ' akan bisa dilihat siapa pun di internet yang membuka website ini, termasuk data di dalamnya.' + (ubah.some(i => i.checked && i.dataset.data === 'sistem') ? ' Link sistem yang sudah pernah dibuka pengunjung bisa tetap mereka simpan walaupun menunya ditutup lagi.' : ''), 'Ya, buka')) return;
  proses(e.target, 'etamu', async () => { aturTamu = await api('tamuSimpan', { atur: Object.fromEntries(ubah.map(i => [i.dataset.kunci, i.checked ? 'lihat' : 'tidak'])) }); gambarTamu(); kabari('Akses tanpa login disimpan.'); });
};

// ---- kelola akun
async function muatAkun() {
  if (!akun.length) $('takun').innerHTML = '<tr><td>Memuat…</td></tr>';
  try { akun = await api('akunDaftar'); $('eakun').textContent = ''; gambarAkun(); }
  catch (e) { if (e.kode === 'SESI') layarMasuk(e.message); else { $('eakun').textContent = e.message; $('takun').textContent = ''; } }
}
function gambarAkun() {
  const q = $('cakun').value.trim().toLowerCase(), t = $('takun'); t.textContent = '';
  const daftar = akun.filter(a => (a.nama + ' ' + a.username).toLowerCase().includes(q));
  if (!daftar.length) t.append(el('tr')), t.lastChild.append(el('td', 'Tidak ada akun yang cocok.'));
  for (const a of daftar) {
    const r = el('tr'), n = el('td'), b = el('button', 'Ubah', 'tb'), x = el('td'), w = a.login ? new Date(a.login) : null;
    n.append(el('b', a.nama), el('small', a.username)); b.onclick = () => bukaAkun(a); b.setAttribute('aria-label', 'Ubah ' + a.nama); if (!a.utama || a.username === saya.username) x.append(b);
    r.append(n, el('td', a.utama ? 'Admin utama' : a.peran === 'admin' ? 'Admin' : 'Pengguna' + (k => k ? ', ' + KATEGORI_P[k] : '')(Object.keys(KATEGORI_P).find(k => a.akses?.['f-mm-' + k] === 'isi'))), el('td', a.aktif ? 'Aktif' : 'Nonaktif', a.aktif ? '' : 'mati'), el('td', w && !isNaN(w) ? new Intl.DateTimeFormat('id-ID', { ...WIT, dateStyle: 'medium', timeStyle: 'short' }).format(w) : 'Belum pernah'), x); t.append(r);
  }
}
$('cakun').oninput = gambarAkun;
const acak = () => { const h = 'abcdefghjkmnpqrstuvwxyz23456789', out = []; while (out.length < 12) for (const v of crypto.getRandomValues(new Uint8Array(24))) if (v < 248 && out.length < 12) out.push(h[v % 31]); return out.join('').replace(/(.{4})(?=.)/g, '$1-'); };
function bukaAkun(a) {
  sunting = a; $('jakun').textContent = a ? 'Ubah akun' : 'Buat akun'; $('anama').value = a?.nama || ''; $('aid').value = a?.username || ''; $('aid').readOnly = !!a;
  $('asandi').value = a ? '' : acak(); $('asandi').required = !a; $('lsandi').textContent = a ? 'Password baru, kosongkan jika tidak diganti' : 'Password, minimal 8 karakter';
  $('aemail').value = a?.email || ''; $('aperan').value = a?.peran || 'pengguna'; $('aaktif').checked = a ? a.aktif : true; $('aposting').checked = !!a?.posting; areaAkun = unit; pilihAkses = { ...a?.akses }; $('aperan').disabled = $('aaktif').disabled = $('aposting').disabled = !!a?.utama; aksesAkun(); $('ahapus').hidden = !a || a.username === saya.username; $('esimpan').textContent = ''; $('dakun').showModal();
}
// Akses per akun: tiap menu di tiap area bisa Tidak bisa melihat, Viewer, atau Editor. Menu baru otomatis muncul di sini.
let pilihAkses = {}, areaAkun = UNIT[0].id; const NAMA_TINGKAT = { tidak: 'Tidak bisa melihat', lihat: 'Viewer', isi: 'Editor' };
/** Semua yang bisa diatur di satu area. bawaan: akses kalau tidak diatur. */
function daftarAkses(area) {
  const f = FITUR.filter(f => !f.khusus && (!f.unit || f.unit === area)).map(f => ({ kategori: f.kategori, nama: f.nama, kunci: kunciFitur(f, area), area: f.id === 'agenda' ? area : '', alat: f.id !== 'agenda' && !f.tiga, tiga: f.tiga, bawaan: f.bawaan || 'isi', batas: f.bawaan }));
  return [...f, ...menuku.filter(m => !m.unit || m.unit === area).map(m => ({ kategori: m.kategori, nama: m.nama, kunci: m.id, area: m.unit, khusus: m.lihat === 'admin', tanpaKunci: m.tipe === 'sistem' && !m.adaKunci, bawaan: m.lihat === 'admin' ? 'tidak' : m.tipe === 'sistem' || m.tambah === 'admin' ? 'lihat' : 'isi' }))];
}
const bawaanAkses = x => x.khusus ? 'tidak' : batasBawaan({ bawaan: x.batas }, { ...pilihAkses, [x.kunci]: '' }, x.kunci, x.area) || x.bawaan;
function aksesAkun() {
  const w = $('iasistem'), semua = daftarAkses(areaAkun), nm = UNIT.find(u => u.id === areaAkun).nama; w.textContent = '';
  if ($('aperan').value === 'admin') { w.append(el('p', sunting?.utama ? 'Akun utama tidak dibatasi pengaturan apa pun. Semua data bisa dilihat, diubah, dan dihapus.' : 'Admin bisa melihat semua menu. Dokumen dan postingan milik orang lain hanya bisa diubah atau dihapus oleh pemiliknya dan akun utama.', 'info')); return; }
  const kata = (x, v) => x.tiga ? x.tiga[TINGKAT.indexOf(v)] : x.alat ? (v === 'tidak' ? 'Tidak bisa melihat' : 'Bisa memakai') : NAMA_TINGKAT[v];
  const s = el('div', '', 'areaak'); s.setAttribute('role', 'group'); s.setAttribute('aria-label', 'Area yang diatur');
  for (const u of UNIT) { const b = el('button', u.nama); b.type = 'button'; b.setAttribute('aria-pressed', u.id === areaAkun); b.onclick = () => { areaAkun = u.id; aksesAkun(); [...$('iasistem').querySelectorAll('.areaak button')].find(x => x.textContent === u.nama)?.focus(); }; s.append(b); }
  const cepat = el('div', '', 'cepat'); cepat.append(el('span', 'Atur semua di ' + nm));
  for (const v of TINGKAT) { const b = el('button', NAMA_TINGKAT[v], 'tb'); b.type = 'button'; b.onclick = () => { for (const x of semua) pilihAkses[x.kunci] = v === 'isi' && x.tanpaKunci ? 'lihat' : v; pilihAkses['baru-' + areaAkun] = v; aksesAkun(); }; cepat.append(b); }
  w.append(s, cepat);
  const baris = (nama, ket, kunci, pilihan) => { const l = el('label'), n = el('span', nama), p = el('select'); if (ket) n.append(el('small', ket)); pilihan.forEach(([v, t, mati]) => { const o = new Option(t, v); o.disabled = !!mati; p.add(o); }); p.value = pilihAkses[kunci] || ''; p.dataset.kunci = kunci; p.onchange = () => { if (p.value) pilihAkses[kunci] = p.value; else delete pilihAkses[kunci]; const t = w.scrollTop; aksesAkun(); w.scrollTop = t; $('iasistem').querySelector(`[data-kunci="${kunci}"]`)?.focus({ preventScroll: true }); }; l.append(n, p); w.append(l); };
  for (const g of KATEGORI) {
    const d = semua.filter(x => x.kategori === g.id); if (!d.length) continue; w.append(el('h4', g.nama));
    for (const x of d) baris(x.nama, !x.area ? 'HPAL dan ONC, satu pengaturan' : '', x.kunci, [['', 'Bawaan: ' + kata(x, bawaanAkses(x))], ['tidak', 'Tidak bisa melihat'], ...(x.tiga ? [['lihat', x.tiga[1]], ['isi', x.tiga[2]]] : x.alat ? [['lihat', 'Bisa memakai']] : [['lihat', 'Viewer'], ['isi', x.tanpaKunci ? 'Editor (kunci input menu belum diisi)' : 'Editor', x.tanpaKunci]])]);
    // Kategori akun di Maintenance Monitoring: satu akun satu kategori. Sengaja tidak ikut tombol "Atur semua", jadi harus dipilih langsung.
    if (d.some(x => x.kunci === 'f-permit')) {
      const K = Object.keys(KATEGORI_P), lama = Object.keys(TIM_L).filter(t => pilihAkses['f-loto-' + t] === 'isi'); baris('Kategori akun', 'Di Maintenance Monitoring', 'mm', [['', 'Hanya melihat']]);
      const p = w.querySelector('[data-kunci=mm]'), grup = (nama, k) => { const g = el('optgroup'); g.label = nama; for (const t of k) g.append(new Option(KATEGORI_P[t], t)); p.append(g); }; grup('Terlibat', TERLIBAT); p.append(new Option('Monitoring', 'monitoring'), new Option('Register Permit', 'register'));
      p.value = K.find(t => pilihAkses['f-mm-' + t] === 'isi') || (lama.length === 1 ? lama[0] : ''); p.onchange = () => { for (const t of K) { delete pilihAkses['f-mm-' + t]; delete pilihAkses['f-loto-' + t]; } if (p.value) { pilihAkses['f-mm-' + p.value] = 'isi'; if (aturAkses(pilihAkses, 'f-permit', '') === 'tidak') { pilihAkses['f-permit'] = 'lihat'; const t = w.scrollTop; aksesAkun(); w.scrollTop = t; } } };
    }
    if (d.some(x => x.alat && pilihAkses[x.kunci] === 'isi')) for (const x of d) if (x.alat && pilihAkses[x.kunci] === 'isi') { const p = w.querySelector(`[data-kunci="${x.kunci}"]`); if (p) p.value = 'lihat'; }
  }
  w.append(el('h4', 'Menu baru')); baris('Menu yang dibuat nanti di ' + nm, 'Berlaku juga untuk menu di atas yang masih "Bawaan"', 'baru-' + areaAkun, [['', 'Bawaan: ikuti pengaturan menunya'], ...TINGKAT.map(v => [v, NAMA_TINGKAT[v]])]);
}
$('aperan').onchange = aksesAkun;
$('bbaru').onclick = () => bukaAkun(null); $('acak').onclick = () => { $('asandi').value = acak(); };
document.querySelectorAll('[data-tutup]').forEach(b => { b.onclick = () => b.closest('dialog').close(); });
$('fakun').onsubmit = e => {
  e.preventDefault();
  proses(e.target, 'esimpan', async () => {
    const username = rapiId($('aid').value), sandi = $('asandi').value; cekId(username); if (!sunting || sandi) cekSandi(sandi);
    await api('akunSimpan', { baru: !sunting, username, nama: $('anama').value.trim(), email: $('aemail').value.trim(), peran: $('aperan').value, aktif: $('aaktif').checked, posting: $('aposting').checked, input: !!sunting?.input, akses: pilihAkses, kunci: sandi ? await kunci(username, sandi) : '' });
    $('dakun').close(); $('asandi').value = '';
    if (sandi && username === saya.username) return layarMasuk('Password diganti. Silakan masuk lagi.');
    if (sandi) { $('serah').textContent = `Acid Plant Official\n${location.origin + location.pathname}\nID: ${username}\nPassword: ${sandi}`; $('salin').textContent = 'Salin'; $('dserah').showModal(); }
    await muatAkun();
  });
};
$('ahapus').onclick = async () => {
  const a = sunting;
  if (!await yakin('Hapus akun ' + a.nama + '?', 'Akun ini langsung tidak bisa login lagi. Dokumen dan postingan yang pernah diunggahnya tetap ada.')) return;
  proses($('fakun'), 'esimpan', async () => { await api('akunHapus', { username: a.username }); $('dakun').close(); kabari('Akun ' + a.nama + ' dihapus.'); await muatAkun(); });
};
$('dserah').onclose = () => { $('serah').textContent = ''; };
$('salin').onclick = async () => { try { await navigator.clipboard.writeText($('serah').textContent); $('salin').textContent = 'Tersalin'; } catch { getSelection().selectAllChildren($('serah')); } };

// ---- ganti password sendiri
$('fsandi').onsubmit = e => {
  e.preventDefault();
  proses(e.target, 'esandi', async () => {
    if ($('sbaru').value !== $('sulang').value) throw new Galat('Ulangan password baru tidak sama.'); cekSandi($('sbaru').value);
    const r = await api('gantiPassword', { lama: await kunci(saya.username, $('slama').value), baru: await kunci(saya.username, $('sbaru').value) });
    SESI.tulis({ ...SESI.baca(), token: r.token }); $('fsandi').reset(); kabari('Password diganti.');
  });
};

// ---- mulai, dipanggil setelah konten.js termuat
function mulai() {
  const s0 = SESI.baca();
  if (s0?.token && s0.akun) {
    menuku = s0.menu || []; { const u = INGAT.baca('post'); if (u) { saya = s0.akun; terimaPost(u); } } layarUtama(s0.akun); muatAwal();
  } else {
    try { const u = JSON.parse(localStorage.getItem('aph-umum')); if (u) { menuku = u.menu; TAMU.akses = u.tamu || {}; terimaPost(u.post); } } catch {}
    layarUtama(TAMU); muatAwal();
  }
  jam();
}
