// Langit di gambar Beranda mengikuti jam perangkat: matahari pukul 06.00 sampai 18.00, bulan setelahnya.
// Untuk melihat jam lain, tambahkan ?jam=19:30 di alamat website. Untuk cuaca lain: ?cuaca=hujan (cerah, berawan, mendung, kabut, hujan, lebat, petir).
const SVGNS = 'http://www.w3.org/2000/svg', gambarPabrik = document.querySelector('.gambar');
const jamCoba = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec(new URLSearchParams(location.search).get('jam') || '');
const waktuKini = () => { const d = new Date(); if (jamCoba) d.setHours(+jamCoba[1], +jamCoba[2], 0, 0); return d; };
const zona = () => { const m = -new Date().getTimezoneOffset(); return { 420: 'WIB', 480: 'WITA', 540: 'WIT' }[m] || 'GMT' + (m < 0 ? '-' : '+') + Math.floor(Math.abs(m) / 60) + (m % 60 ? '.' + String(Math.abs(m) % 60).padStart(2, '0') : ''); };
const batasi = (x, a, b) => Math.min(b, Math.max(a, x)), campur = (a, b, t) => a + (b - a) * t;
const campurWarna = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(campur(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t)).toString(16).padStart(2, '0')).join('');
// menit, warna atas langit, warna bawah langit, kadar malam (0 sampai 1)
const LANGIT = [[0, '#071c2a', '#0f3a42', 1], [280, '#071c2a', '#0f3a42', 1], [335, '#24405a', '#d98f66', .7], [372, '#f3c78d', '#ffdca6', .2], [440, '#fbf0ae', '#fbf0ae', 0], [975, '#fbf0ae', '#fbf0ae', 0], [1035, '#f9d08a', '#f8b878', .08], [1078, '#8a4d63', '#f0915b', .42], [1120, '#152f45', '#5a4a66', .85], [1165, '#071c2a', '#0f3a42', 1], [1440, '#071c2a', '#0f3a42', 1]];
const sv = (tag, atr, induk) => { const e = document.createElementNS(SVGNS, tag); for (const k in atr) e.setAttribute(k, atr[k]); induk?.append(e); return e; };
/** Batas sebuah path, dihitung dari datanya karena getBBox bernilai nol selama gambar tersembunyi. */
function kotakPath(e) {
  let x = 0, y = 0; const X = [], Y = []; for (const [, c, isi] of e.getAttribute('d').matchAll(/([a-z])([^a-z]*)/gi)) {
    const n = (isi.match(/-?\d*\.?\d+/g) || []).map(Number), rel = c === c.toLowerCase(), C = c.toUpperCase();
    if (C === 'H') x = rel ? x + n[0] : n[0]; else if (C === 'V') y = rel ? y + n[0] : n[0]; else for (let i = 0; i + 1 < n.length; i += 2) { x = n[i]; y = n[i + 1]; X.push(x); Y.push(y); } X.push(x); Y.push(y);
  }
  const a = Math.min(...X), b = Math.min(...Y); return { x: a, y: b, width: Math.max(...X) - a, height: Math.max(...Y) - b };
}
const benda = []; let sf = null, gMatahari, gBulan, gBintang;
{ // susunan tambahan di dalam gambar
  const g = gambarPabrik, awal = g.firstElementChild, defs = sv('defs', {}); g.prepend(defs);
  for (const [id, w] of [['gm', '#ffd94a'], ['gb', '#dbe9ff']]) { const r = sv('radialGradient', { id }, defs); sv('stop', { offset: '.35', 'stop-color': w, 'stop-opacity': '.5' }, r); sv('stop', { offset: '1', 'stop-color': w, 'stop-opacity': '0' }, r); }
  gBintang = sv('g', { class: 'bintang' }); let n = 7; const acakan = () => (n = n * 16807 % 2147483647) / 2147483647;
  for (let i = 0; i < 110; i++) sv('circle', { cx: Math.round(campur(-900, 1450, acakan())), cy: Math.round(campur(4, 250, acakan() ** 1.4)), r: (.8 + acakan() * 1.5).toFixed(1), style: `--d:${(acakan() * 5).toFixed(1)}s`, ...(i % 3 ? {} : { class: 'kedip' }) }, gBintang);
  gMatahari = sv('g', { class: 'benda' }); sv('circle', { r: 115, fill: 'url(#gm)' }, gMatahari); sv('circle', { r: 50, class: 'sun' }, gMatahari);
  gBulan = sv('g', { class: 'benda' }); sv('circle', { r: 100, fill: 'url(#gb)' }, gBulan); sv('circle', { r: 40, class: 'bulan' }, gBulan); for (const [cx, cy, r] of [[-13, -9, 9], [11, 11, 7], [13, -15, 4.5], [-8, 17, 5]]) sv('circle', { cx, cy, r, class: 'kawah' }, gBulan);
  awal.replaceWith(gBintang, gMatahari, gBulan);
  // Tiap alat: badan, bayangan di sisi kiri dan kanan yang lebarnya mengikuti arah cahaya, dan garis kilap.
  [...g.querySelectorAll('.a1,.b1')].forEach((b, i) => {
    const lama = b.nextElementSibling, k = kotakPath(b), kelas = b.classList.contains('a1') ? 'a2' : 'b2', c = sv('clipPath', { id: 'kl' + i }, defs); sv('path', { d: b.getAttribute('d') }, c);
    const w = sv('g', { 'clip-path': `url(#kl${i})` }), sisi = [0, 1].map(() => sv('rect', { y: k.y, height: k.height, class: kelas }, w)); lama.replaceWith(w);
    let h = w.nextElementSibling; if (h?.classList.contains('rd')) { sisi.push(...[0, 1].map(() => sv('rect', { y: k.y, height: k.height, class: 'byr' }))); const cr = sv('clipPath', { id: 'klr' }, defs); sv('path', { d: h.getAttribute('d') }, cr); const wr = sv('g', { 'clip-path': 'url(#klr)' }); wr.append(sisi[2], sisi[3]); h.after(wr); h = null; }
    const mx = b.closest('g[transform]') ? 770 + .72 * (k.x + k.width / 2 - 760) : k.x + k.width / 2; if (!h?.classList.contains('hi')) h = null;
    benda.push({ k, mx, sisi, kilap: h && { e: h, x: kotakPath(h).x + kotakPath(h).width / 2 } });
  });
  const p = g.querySelector('.sf2'), cs = sv('clipPath', { id: 'kls' }, defs); sv('path', { d: g.querySelector('.sf1').getAttribute('d') }, cs); const ws = sv('g', { 'clip-path': 'url(#kls)' });
  sf = [sv('path', { class: 'sf2', d: 'M650 280Q640 330 626 366H520V280Z' }, ws), sv('path', { class: 'sf2', d: 'M650 280Q662 330 676 366H770V280Z' }, ws)]; p.replaceWith(ws);
  // lampu kawasan, menyala saat gelap
  const l = sv('g', { class: 'lampu' }); for (const [x, y] of [[700, 306], [760, 306], [820, 306], [880, 306], [949, 146], [1031, 116], [1168, 122], [1260, 190], [1401, 274]]) { sv('circle', { cx: x, cy: y, r: 11, class: 'pijar' }, l); sv('circle', { cx: x, cy: y, r: 3.2 }, l); }
  sv('rect', { x: 799, y: 257, width: 9, height: 8 }, l); sv('circle', { cx: 1317, cy: 60, r: 4, class: 'suar' }, l); g.append(l);
}
// ---- yang bergerak: awan, asap cerobong, burung di siang hari, serta kilau dan bintang jatuh di malam hari
let gBurung, gJatuh;
{
  const g = gambarPabrik, bukit = g.querySelector('.h1'), awan = sv('g', { class: 'awan' }), jeda = (l, d, m) => `--l:${l}s;--d:-${d}s${m ? ';' + m : ''}`;
  const BENTUK = ['M0 0q-6-24 20-27q9-25 37-15q25-14 42 7q24 1 24 22q0 13-14 13H8Q1 0 0 0Z', 'M0 0q-3-18 17-20q14-20 36-9q17-6 27 8q19 0 19 14q0 7-9 7H6Q1 0 0 0Z'];
  // [bentuk, tinggi, ukuran, lama melintas, posisi awal dalam detik, kejelasan]
  for (const [b, y, k, l, d, o] of [[0, 78, 1.15, 150, 96, .95], [1, 132, .8, 215, 128, .7], [1, 46, 1.05, 180, 60, .85], [0, 156, .62, 250, 70, .6], [0, 30, .8, 200, 176, .75], [1, 104, 1.25, 165, 18, .85]]) { const a = sv('g', { class: 'lewat', style: jeda(l, d) }, awan); sv('path', { d: BENTUK[b], transform: `translate(0 ${y}) scale(${k})`, opacity: o }, a); }
  const burung = (x, y, k, i, w) => { const a = sv('g', { transform: `translate(${x} ${y}) scale(${k * 1.25})` }, w), n = sv('g', { class: 'naik', style: `--d:-${(i * .7).toFixed(1)}s` }, a); for (const m of [1, -1]) { const s = sv('g', { transform: `scale(${m} 1)` }, n); sv('path', { class: 'sayap', d: 'M0 0Q7-11 19-8Q10-5 0 2.500Z', style: `--d:-${(i * .23).toFixed(2)}s` }, s); } };
  gBurung = sv('g', { class: 'burung' });
  for (const [kelas, l, d, y, isi] of [['kanan', 46, 12, 92, [[0, 0, 1], [-34, 13, .85], [-38, -14, .8], [-70, 25, .75], [-76, -26, .7]]], ['kiri', 64, 30, 58, [[0, 0, .8], [32, 10, .7], [60, -4, .62]]]]) { const a = sv('g', { class: 'terbang ' + kelas, style: jeda(l, d) }, gBurung), w = sv('g', { transform: `translate(0 ${y})` }, a); isi.forEach(([x, y, k], i) => burung(x, y, k, i, w)); }
  gJatuh = sv('g', { class: 'jatuhan' }); const lg = sv('linearGradient', { id: 'ge' }, g.querySelector('defs')); sv('stop', { offset: 0, 'stop-color': '#fff', 'stop-opacity': 0 }, lg); sv('stop', { offset: 1, 'stop-color': '#fff' }, lg);
  for (const [x, y, l, d] of [[560, 40, 17, 4], [1080, 24, 29, 13]]) { const a = sv('g', { transform: `translate(${x} ${y}) rotate(24)` }, gJatuh); sv('path', { class: 'jatuh', d: 'M0 0L92-1.600A1.600 1.600 0 0 1 92 1.600Z', fill: 'url(#ge)', style: jeda(l, d) }, a); }
  // beberapa bintang besar berkilau dengan empat ujung
  for (const [x, y, k, d] of [[610, 64, 1, 0], [812, 28, .7, 1.4], [985, 92, .8, 2.6], [1205, 40, 1, 3.5], [1392, 78, .75, .8], [420, 34, .8, 2.1], [150, 88, 1, 3], [-120, 40, .8, .5]]) { const a = sv('g', { transform: `translate(${x} ${y}) scale(${k})` }, gBintang); sv('path', { class: 'kilau', d: 'M0-9Q1-1 9 0Q1 1 0 9Q-1 1-9 0Q-1-1 0-9Z', style: `--d:-${d}s` }, a); }
  gBintang.after(gJatuh); bukit.before(awan, gBurung);
  // asap keluar dari ujung cerobong, menggantikan awan kecil yang diam
  const asap = sv('g', { class: 'asap' }), u = g.querySelector('.uap'); for (let i = 0; i < 7; i++) { const a = sv('g', { transform: 'translate(1317 60)' }, asap); sv('circle', { r: 11, class: 'kepul', style: `--d:-${(i * 1.4).toFixed(1)}s` }, a); } u.replaceWith(asap);
  // berhenti bergerak saat gambarnya tidak terlihat, supaya hemat baterai
  new IntersectionObserver(l => g.classList.toggle('diam', !l.at(-1).isIntersecting)).observe(g);
}
// ---- cuaca di lokasi pabrik, dari prakiraan BMKG per 3 jam. Kalau datanya tidak ada, langit tampil seperti biasa.
// m: seberapa mendung, h: derasnya hujan, p: petir, k: kabut
const CUACA = { cerah: { m: 0, h: 0, sedikit: true }, biasa: { m: 0, h: 0 }, berawan: { m: .3, h: 0 }, mendung: { m: .62, h: 0 }, kabut: { m: .35, h: 0, k: true }, hujan: { m: .55, h: .45 }, sedang: { m: .68, h: .7 }, lebat: { m: .85, h: 1 }, petir: { m: .9, h: .85, p: true }, kilat: { m: .75, h: 0, p: true } };
const KODE_BMKG = { 0: 'cerah', 1: 'cerah', 2: 'biasa', 3: 'berawan', 4: 'mendung', 10: 'kabut', 45: 'kabut', 17: 'kilat', 60: 'hujan', 61: 'hujan', 63: 'sedang', 65: 'lebat', 95: 'petir', 96: 'petir', 99: 'petir' };
const cuacaCoba = CUACA[new URLSearchParams(location.search).get('cuaca')] && new URLSearchParams(location.search).get('cuaca');
let cuacaData = null, cuacaKini = CUACA[cuacaCoba] || CUACA.biasa, cuacaWaktu = 0, gMendung, gKilat;
{
  const g = gambarPabrik, asal = g.querySelector('.awan'); gMendung = asal.cloneNode(true); gMendung.setAttribute('class', 'awan tebal'); // lapisan awan kedua, muncul saat mendung
  gMendung.querySelectorAll('.lewat').forEach((a, i) => { a.style.setProperty('--d', `-${[40, 12, 118, 190, 84, 104][i]}s`); a.style.setProperty('--l', `${[170, 190, 150, 230, 160, 185][i]}s`); a.firstChild.setAttribute('transform', `translate(0 ${[40, 96, 24, 70, 112, 58][i]}) scale(${[2, 1.7, 2.2, 1.5, 1.4, 2][i]})`); a.firstChild.setAttribute('opacity', .8); });
  asal.before(gMendung); gKilat = sv('g', { class: 'kilat' }); sv('path', { d: 'M1128 22L1096 84L1112 86L1084 138L1100 141L1070 226L1124 128L1107 125L1132 78L1115 75L1140 22Z' }, gKilat); asal.before(gKilat);
  const h = document.querySelector('.hero'), w = document.createElement('div'); w.id = 'cuacal'; w.setAttribute('aria-hidden', 'true'); for (const k of ['kabut', 'hujan jauh', 'hujan dekat', 'silau']) { const d = document.createElement('div'); d.className = k; w.append(d); } h.append(w);
  new IntersectionObserver(l => w.classList.toggle('diam', !l.at(-1).isIntersecting)).observe(h);
}
// Tempat cuacanya: Kawasi, atau desa terdekat dari perangkat kalau pemakainya mengizinkan. Posisi persisnya tidak dikirim ke mana pun, hanya kode desanya.
const KAWASI = { kode: '82.04.06.2021', lat: -1.537, lon: 127.464 }, simpanLokal = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} }, bacaLokal = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch { return null; } };
let tempat = bacaLokal('aph-tempat'); // { kode: [desa terdekat, ...], lat, lon } atau null = Kawasi
const jarakKm = (a, b) => Math.hypot(a.lat - b.lat, (a.lon - b.lon) * Math.cos(a.lat * Math.PI / 180)) * 111;
/** Tiga desa terdekat dari daftar titik (lokasi.txt), dari kecamatan yang berbeda. Di luar Indonesia hasilnya kosong. */
async function desaTerdekat(p) {
  if (jarakKm(p, KAWASI) < 15) return [KAWASI.kode];
  const r = await fetch('lokasi.txt?v=1'); if (!r.ok) throw new Error('lokasi'); const calon = [];
  for (const b of (await r.text()).split('\n')) {
    const [k, isi] = b.split('|'); if (!isi) continue; let d = Infinity, kode = '';
    for (const t of isi.split(';')) { const [n, y, x] = t.split(','), j = jarakKm(p, { lat: y / 1000, lon: x / 1000 }); if (j < d) { d = j; kode = n; } }
    if (d < 60) calon.push([d, k.replace(/(\d\d)(?=\d)/g, '$1.') + '.' + kode]);
  }
  return calon.sort((a, b) => a[0] - b[0]).slice(0, 3).map(x => x[1]);
}
const posisi = () => new Promise((ok, gagal) => navigator.geolocation.getCurrentPosition(p => ok({ lat: p.coords.latitude, lon: p.coords.longitude }), gagal, { enableHighAccuracy: false, maximumAge: 6e5, timeout: 15000 }));
let cekTempat = 0;
/** Memeriksa posisi lagi, paling sering tiap 10 menit. Kalau pindah lebih dari 3 km, desanya dicari ulang. */
async function perbaruiTempat(paksa) {
  if (!tempat && !paksa || Date.now() - cekTempat < 6e5 && !paksa) return; cekTempat = Date.now();
  const p = await posisi(); if (tempat && tempat.lat != null && jarakKm(p, tempat) < 3) return;
  const kode = await desaTerdekat(p); if (!kode.length) throw new Error('luar'); if (!tempat && !paksa) return; tempat = { ...p, kode }; simpanLokal('aph-tempat', tempat);
}
async function gantiTempat() {
  const k = document.getElementById('cuacab'); if (k.disabled) return;
  if (tempat) { tempat = null; simpanLokal('aph-tempat'); return muatCuaca(); }
  if (!navigator.geolocation) return kabari('Browser ini tidak bisa membaca lokasi.');
  k.disabled = true; k.textContent = 'Mencari lokasi…';
  try { await perbaruiTempat(true); } catch (e) { kabari(e.code === 1 ? 'Izin lokasi belum diberikan. Izinkan lokasi untuk website ini di pengaturan browser, lalu coba lagi.' : e.message === 'luar' ? 'Lokasi ini di luar jangkauan data BMKG.' : 'Lokasi belum bisa dibaca. Nyalakan GPS, lalu coba lagi.'); }
  k.disabled = false; muatCuaca();
}
const namaTempat = r => { const kota = String(r.kota || '').replace(/^(Kabupaten|Kab\.?|Kota)\s+/i, '').replace(/^Adm\.?\s+/i, ''); return r.kode === KAWASI.kode || !r.kec ? r.desa : r.kec === kota || !kota ? r.kec : r.kec + ', ' + kota; };
/** Mengambil prakiraan paling banyak sekali per jam untuk satu tempat, lalu memilih yang paling dekat dengan jam sekarang. */
let muatKe = 0;
async function muatCuaca() {
  if (cuacaCoba) return; if (document.readyState !== 'complete' && typeof kontras === 'undefined') return void addEventListener('DOMContentLoaded', muatCuaca, { once: true }); // tunggu semua skrip siap
  const no = ++muatKe;
  tampilCuaca(); try { await perbaruiTempat(); } catch {} if (no !== muatKe) return;
  const daftar = tempat?.kode || [KAWASI.kode], kini = Date.now(), kunci = daftar.join(); cuacaData ||= bacaLokal('aph-cuaca'); if (cuacaData?.kunci !== kunci) { cuacaData = null; cuacaWaktu = 0; } else cuacaWaktu = Math.max(cuacaWaktu, cuacaData.t);
  if (kini - cuacaWaktu > 36e5) {
    cuacaWaktu = kini - 30e5; // gagal: dicoba lagi 10 menit kemudian
    for (const kode of daftar) try { const r = await api('cuaca', { kode }); if (no !== muatKe) return; if (!r.daftar.length) continue; cuacaData = { ...r, kunci, t: kini }; cuacaWaktu = kini; simpanLokal('aph-cuaca', cuacaData); break; } catch { if (no !== muatKe) return; break; }
  }
  tampilCuaca();
}
function tampilCuaca() {
  const kini = Date.now(), kunci = (tempat?.kode || [KAWASI.kode]).join(); cuacaData ||= bacaLokal('aph-cuaca'); const d = cuacaData?.kunci === kunci ? cuacaData : null;
  const x = d?.daftar.reduce((a, b) => !a || Math.abs(b.u - kini) < Math.abs(a.u - kini) ? b : a, null), pas = x && Math.abs(x.u - kini) < 3 * 36e5, baru = pas ? CUACA[KODE_BMKG[x.k]] || CUACA.biasa : CUACA.biasa, k = document.getElementById('cuacab');
  document.getElementById('cuacat').textContent = pas ? `${namaTempat(d)}: ${x.n}${Number.isFinite(x.s) ? ', ' + x.s + '°C' : ''} (prakiraan BMKG)` : '';
  k.hidden = false; if (!k.disabled) k.textContent = tempat ? 'Kembali ke cuaca Kawasi' : 'Pakai lokasi saya'; if (baru !== cuacaKini) { cuacaKini = baru; gambarLangit(); }
}
document.getElementById('cuacab').onclick = gantiTempat;
/** Lintasan dari kiri ke kanan. Garis terbitnya mengikuti tinggi bukit di belakang pabrik. */
const lintasan = f => [campur(680, 1400, f), campur(345, 262, f) - Math.sin(Math.PI * batasi(f, 0, 1)) * 245 + (f < 0 || f > 1 ? 60 : 0)];
let langitSiap = false, langitAtas = '#0b6b5e';
/** Di Beranda HP, warna baris jam dan sinyal menyambung dengan langit karena tidak ada bilah judul. */
function warnaAtas() { document.querySelector('meta[name=theme-color]').content = matchMedia('(max-width:820px)').matches && document.getElementById('kerangka')?.classList.contains('rumah') ? langitAtas : '#0b6b5e'; }
function gambarLangit() {
  const d = waktuKini(), m = d.getHours() * 60 + d.getMinutes() + d.getSeconds() / 60, i = LANGIT.findIndex(x => x[0] > m), a = LANGIT[i - 1], b = LANGIT[i], t = (m - a[0]) / (b[0] - a[0]);
  const malam0 = campur(a[3], b[3], t), c = cuacaKini, redup = (w, terang, gelap) => campurWarna(w, campurWarna(terang, gelap, batasi(malam0 * 1.15, 0, 1)), batasi(c.m * 1.45, 0, .97));
  const atas = redup(campurWarna(a[1], b[1], t), campurWarna('#a5b7be', '#7c919b', c.m), '#0c161c'), bawah = redup(campurWarna(a[2], b[2], t), '#cfd9da', '#22333a'), malam = Math.max(malam0, c.m * .3), siang = m >= 360 && m < 1080, fm = (m - 360) / 720, fb = ((m - 1080 + 1440) % 1440) / 720;
  const pm = lintasan(siang ? fm : 1.02), pb = lintasan(siang ? -.02 : fb), [x] = siang ? pm : pb, tulis = campurWarna(atas, bawah, .3), warna = kontras(tulis) === '#fff' ? '#ffffff' : '#00382f';
  for (const e of document.querySelectorAll('.hero,.sisi')) { e.style.background = `linear-gradient(${atas},${bawah})`; e.style.setProperty('--judul', warna); e.classList.toggle('langitgelap', warna === '#ffffff'); }
  langitAtas = atas; warnaAtas();
  gambarPabrik.style.setProperty('--m', (malam * 100).toFixed(1) + '%'); gambarPabrik.style.setProperty('--awan', campurWarna(bawah, '#fffef8', campur(.86, .2, malam) * (1 - c.m * .7))); gMendung.style.setProperty('--awan', campurWarna(atas, bawah, .45)); gMendung.style.opacity = batasi(c.m * 1.7, 0, 1); gMendung.style.display = c.m ? '' : 'none'; gambarPabrik.querySelector('.awan:not(.tebal)').style.opacity = c.sedikit ? .55 : 1;
  const w = document.getElementById('cuacal'); w.style.setProperty('--h', c.h); w.dataset.c = (c.h ? 'hujan ' : '') + (c.k ? 'kabut ' : '') + (c.p ? 'petir' : ''); w.classList.toggle('malam', malam0 > .6); gKilat.style.display = c.p ? '' : 'none'; gBintang.style.opacity = batasi((malam0 - .55) / .45, 0, 1) * batasi(1 - c.m * 1.9, 0, 1); gJatuh.style.display = malam0 > .9 && c.m < .2 ? '' : 'none'; gBurung.style.opacity = batasi((.5 - malam0) / .2, 0, 1); gBurung.style.display = malam0 < .5 && !c.h && !c.p ? '' : 'none'; gambarPabrik.querySelector('.lampu').style.opacity = batasi(Math.max((malam0 - .3) / .4, (c.m - .6) * 4), 0, 1);
  const taruh = (g, p, tampak) => { g.style.transform = `translate(${p[0].toFixed(1)}px,${p[1].toFixed(1)}px)`; g.style.opacity = tampak ? batasi(1.1 - c.m * 2, 0, 1) : 0; };
  if (!langitSiap) { taruh(gMatahari, lintasan(0), siang); taruh(gBulan, lintasan(0), !siang); gambarPabrik.getBoundingClientRect(); langitSiap = true; } // meluncur dari ufuk saat pertama dibuka
  taruh(gMatahari, pm, siang); taruh(gBulan, pb, !siang);
  for (const o of benda) {
    const arah = batasi((x - o.mx) / 260, -1, 1), w = o.k.width, kiri = w * (.06 + .42 * Math.max(0, arah)), kanan = w * (.06 + .42 * Math.max(0, -arah));
    o.sisi.forEach((r, j) => { const ki = j % 2 === 0, s = ki ? kiri : kanan; r.style.transform = `translateX(${(ki ? o.k.x - w + s : o.k.x + w - s).toFixed(1)}px)`; r.setAttribute('width', w); });
    if (o.kilap) o.kilap.e.style.transform = `translateX(${(o.k.x + w * (.5 + .34 * arah) - o.kilap.x).toFixed(1)}px)`;
  }
  const as = batasi((x - 691) / 260, -1, 1); sf[0].style.opacity = batasi(as * 2, 0, 1); sf[1].style.opacity = batasi(1 - as * 2, .0, 1);
}
