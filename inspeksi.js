// Emergency Equipment Inspection Monitoring: mapping utuh, mapping per area, daftar, dan detail tiap alat.
Object.assign(IKON, { inspeksi: 'M9 8h6a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2zM12 8V5M8 4h7a4 4 0 0 1 4 4M10 13h4', iekiri: 'M15 5l-7 7 7 7' });
const HI = $('h-inspeksi'), DI = $('dinspeksi'), KONDISI_I = ['Baik', 'Tidak lengkap', 'Rusak', 'Hilang'];
let alatku = null, jenisI = 'APAR', cadanganI = {}, areaI = '', qI = 0, tI = 0, isianI = new Map(), fotoI = {}, mintaI = 0, kirimI = false;
const bersihInspeksi = () => { alatku = null; jenisI = 'APAR'; cadanganI = {}; areaI = ''; qI = tI = 0; isianI = new Map(); fotoI = {}; mintaI++; HI.textContent = ''; DI.textContent = ''; if (DI.open) DI.close(); };
const bolehIsi = () => aksesFitur(FITUR.find(f => f.id === 'inspeksi')) === 'isi', AREA_NOMOR = Object.fromEntries(Object.entries(TITIK_ALAT).map(([j, v]) => [j, Object.fromEntries(Object.entries(v).flatMap(([a, t]) => Object.keys(t).map(n => [n, a])))]));
// Kategori atau nomor yang belum ada di TITIK_ALAT tampil di daftar saja, dengan area dari sheet.
const titikI = () => TITIK_ALAT[jenisI] || {};
const areaAlat = x => AREA_NOMOR[jenisI]?.[x.n] || Object.keys(AREA_ALAT).find(a => AREA_ALAT[a].nama.toLowerCase() === x.area.trim().toLowerCase()) || '', waktuI = s => { const [t, j] = s.split(' '); return t ? `${tglP(t)}${j ? ' ' + j.slice(0, 5).replace(':', '.') + ' WIT' : ''}` : ''; };
function olahI(r) { const h = { ...r, daftar: r.daftar.map(([n, kode, area, lokasi, detail]) => ({ n, kode, area, lokasi, detail })), catatan: r.catatan.map(([n, t, q, kondisi, ket, nama, waktu]) => ({ n, t, q, kondisi, ket, nama, waktu })) }; h.kategori ||= [jenisI]; cadanganI[jenisI] = h; return h; }
/** Catatan terakhir satu alat di satu kuartal, termasuk yang dibatalkan. */
const akhirI = (n, t = tI, q = qI) => alatku.catatan.findLast(c => c.n === n && c.t === t && c.q === q), hasilI = (n, t, q) => { const c = akhirI(n, t, q); return c && c.kondisi !== 'Dibatalkan' ? c : null; };
const keI = (t, q) => t * 4 + q, nantiI = (t = tI, q = qI) => keI(t, q) > keI(...alatku.kini), statusI = (n, t = tI, q = qI) => { const c = hasilI(n, t, q); return c ? c.kondisi === 'Baik' ? 'aman' : 'masalah' : nantiI(t, q) ? 'nanti' : 'belum'; }, tulisI = (n, t, q) => hasilI(n, t, q)?.kondisi || (nantiI(t, q) ? 'Belum waktunya' : 'Belum diinspeksi');

async function bukaInspeksi() {
  const n = ++mintaI, aku = saya.username, masih = () => n === mintaI && saya.username === aku; if (!alatku) { const u = INGAT.baca('alat-' + jenisI); if (u) { alatku = olahI(u); if (!tI) [tI, qI] = alatku.kini; } } if (alatku) gambarI(); else isiP(HI, X('div', { k: 'evmuat', role: 'status' }, X('i'), X('p', null, jenisI === 'APAR' ? 'Memuat data inspeksi…' : `Memuat data ${jenisI}…`)));
  try { const r = await api('alatDaftar', { jenis: jenisI.toLowerCase() }); if (!masih()) return; INGAT.tulis('alat-' + jenisI, r); alatku = olahI(r); if (!tI) [tI, qI] = alatku.kini; gambarI(); }
  catch (e) { if (!masih()) return; if (e.kode === 'SESI') return layarMasuk(e.message); if (alatku) return kabari(e.message); isiP(HI, X('div', { k: 'hampa evgagal' }, el('h3', 'Belum bisa dibuka'), el('p', e.message), X('div', { k: 'baris' }, Tb('Coba lagi', bukaInspeksi, 'utama'), jenisI !== 'APAR' && Tb('Kembali ke APAR', () => gantiJenis('APAR'))))); }
}
async function gantiJenis(j) {
  if (j === jenisI || kirimI) return; if (isianI.size && !await yakin('Pindah ke ' + j + '?', `${isianI.size} isian ${jenisI} yang belum disubmit akan dikosongkan.`, 'Ya, pindah')) return;
  isianI = new Map(); jenisI = j; alatku = cadanganI[j] || null; await bukaInspeksi(); HI.querySelector('.iejenis [aria-pressed=true]')?.focus({ preventScroll: true });
}
// Selama halaman terbuka dan tidak sedang diisi, isian orang lain ikut terlihat.
setInterval(() => { if (alatku && !HI.hidden && document.visibilityState === 'visible' && !document.querySelector('dialog[open]') && !isianI.size && !kirimI && saya !== TAMU) bukaInspeksi(); }, 180000);

// ---- foto mapping: hanya dikirim server setelah login, tidak pernah disimpan di perangkat
async function muatFoto(nama) {
  const v = alatku.foto[nama]; if (!v) return ''; if (fotoI[nama]?.v === v) return fotoI[nama].url;
  const aku = saya.username, r = await api('alatFoto', { nama }); if (saya.username !== aku) return ''; fotoI[nama] = { v: r.v, url: 'data:image/jpeg;base64,' + r.isi }; return fotoI[nama].url;
}
function pasangFoto() {
  const p = X('input', { type: 'file', accept: 'image/jpeg', multiple: true, hidden: true }), ket = X('p', { k: 'info', role: 'status' }), b = Tb('Pilih foto mapping', () => p.click(), 'utama');
  p.onchange = async () => {
    const f = [...p.files].map(f => [f, FOTO_NAMA.find(n => f.name.toLowerCase().replace(/ ?\(\d+\)/, '') === n + '.jpg')]); p.value = ''; if (!f.length) return;
    const salah = f.filter(([f, n]) => !n || f.size > 4e6); if (salah.length) { ket.textContent = 'Bukan foto dari paket: ' + salah.map(([f]) => f.name).join(', ') + '. Yang dipakai: ' + FOTO_NAMA.map(n => n + '.jpg').join(', ') + '.'; return; }
    b.disabled = true; let i = 0;
    try { for (const [file, nama] of f) { ket.textContent = `Mengunggah ${nama}.jpg, ${++i} dari ${f.length}…`; const u = new Uint8Array(await file.arrayBuffer()); let s = ''; for (let k = 0; k < u.length; k += 32768) s += String.fromCharCode(...u.subarray(k, k + 32768)); await api('alatFotoSimpan', { nama, isi: btoa(s) }); } kabari('Foto mapping tersimpan.'); await bukaInspeksi(); }
    catch (e) { if (e.kode === 'SESI') return layarMasuk(e.message); ket.textContent = 'Gagal diunggah. ' + e.message; b.disabled = false; }
  };
  const k = kurangFoto(); return X('div', { k: 'hampa' }, el('h3', k.length === FOTO_NAMA.length ? 'Foto mapping belum dipasang' : 'Ada foto mapping baru'), el('p', adm() ? `Pilih foto di folder "3-foto-mapping" dari paket. Yang belum ada: ${k.map(n => n + '.jpg').join(', ')}.` : 'Admin perlu memasang fotonya. Daftar di bawah tetap bisa dipakai.'), adm() && b, adm() && p, ket);
}
const FOTO_NAMA = ['utuh', ...Object.entries(AREA_ALAT).map(([a, x]) => x.foto || a)], kurangFoto = () => FOTO_NAMA.filter(n => !alatku.foto[n]);
async function gambarPeta(w) {
  const area = areaI, jenis = jenisI, titik = titikI(), jumlah = Object.fromEntries(Object.keys(AREA_ALAT).map(a => [a, { aman: 0, masalah: 0, belum: 0, nanti: 0 }])), nama = area ? AREA_ALAT[area].foto || area : 'utuh', st = Object.fromEntries(alatku.daftar.map(x => [x.n, statusI(x.n)])); for (const x of alatku.daftar) if (areaAlat(x)) jumlah[areaAlat(x)][st[x.n]]++; if (kurangFoto().length) return w.replaceChildren(pasangFoto());
  const pasang = foto => {
    if (!w.isConnected || areaI !== area || jenisI !== jenis) return; const x = w.firstElementChild?.scrollLeft || 0; w.innerHTML = area ? `<div class="iegeser">${svgArea(area, foto, st, titik, jenis)}</div>` : petaUtuh(foto, st, titik, jumlah, jenis); if (area) w.firstElementChild.scrollLeft = x;
    for (const e of w.querySelectorAll('.warea')) e.onclick = () => keArea(e.dataset.a);
    for (const e of w.querySelectorAll('.al')) { if (!alatku.daftar.some(x => x.n === +e.dataset.n)) { e.remove(); continue; } e.onclick = () => rinciI(+e.dataset.n); e.onkeydown = v => { if (v.key === 'Enter' || v.key === ' ') { v.preventDefault(); rinciI(+e.dataset.n); } }; }
  };
  if (fotoI[nama]?.v === alatku.foto[nama]) return pasang(fotoI[nama].url);
  w.replaceChildren(X('div', { k: 'iemuat ' + nama, role: 'status' }, 'Memuat foto mapping…')); try { const f = await muatFoto(nama); if (f) pasang(f); } catch (e) { if (e.kode === 'SESI') return layarMasuk(e.message); if (w.isConnected) w.replaceChildren(X('div', { k: 'hampa' }, el('p', e.message), Tb('Coba lagi', () => gambarPeta(w)))); }
}
const keArea = a => { areaI = a; gambarI(); $('ruang').scrollTop = 0; HI.querySelector(a ? '.iekembali' : '.warea')?.focus({ preventScroll: true }); };

// ---- halaman
const pilihKondisi = (v, fn) => { const s = X('select', { 'aria-label': 'Kondisi', onchange: e => fn(e.target.value) }, new Option('Pilih kondisi', ''), ...KONDISI_I.map(k => new Option(k, k))); s.value = v || ''; return s; };
/** Dropdown kuartal dan tahun. isi: hanya kuartal yang boleh diisi yang bisa dipilih. */
function pilihKuartal(t, q, fn, isi) {
  const awal = keI(...alatku.mulai), kini = keI(...alatku.kini), th = []; for (let y = alatku.mulai[0]; y <= Math.max(alatku.kini[0] + (isi ? 0 : 1), t); y++) th.push(y);
  const mati = (t, q) => keI(t, q) < awal || (isi && keI(t, q) > kini), sq = X('select', { onchange: () => fn(+st.value, +sq.value) }, ...[1, 2, 3, 4].map(k => { const o = new Option('Q' + k, k); o.disabled = mati(t, k); return o; })), st = X('select', { onchange: () => { const y = +st.value; let k = +sq.value; if (y > alatku.kini[0]) k = 1; if (mati(y, k)) k = [4, 3, 2, 1].find(k => !mati(y, k)) || k; fn(y, k); } }, ...th.map(y => new Option(y, y)));
  sq.value = q; st.value = t; return [X('label', null, 'Kuartal', sq), X('label', null, 'Tahun', st)];
}
function gambarI() {
  const y = $('ruang').scrollTop, isi = bolehIsi() && !nantiI(), nm = areaI ? AREA_ALAT[areaI].nama : 'Semua area', l = alatku.daftar.filter(x => !areaI || areaAlat(x) === areaI), peta = X('div', { k: 'iepeta' }), jml = k => l.filter(x => statusI(x.n) === k).length, tanpa = l.filter(x => !(titikI()[areaAlat(x)] || {})[x.n]).length;
  const kurang = bolehIsi() ? [...(alatku.kurang || []), ...alatku.daftar.filter(x => !areaAlat(x)).map(x => `${jenisI} ${x.n}: area ${x.area ? `"${x.area}" tidak ada di mapping` : 'belum diisi'}`)] : [];
  for (const n of isianI.keys()) if (!isi || hasilI(n) || !alatku.daftar.some(x => x.n === n)) isianI.delete(n);
  const ganti = async (t, q) => { if (isianI.size && !await yakin('Pindah kuartal?', `${isianI.size} isian yang belum disubmit akan dikosongkan.`, 'Ya, pindah')) return gambarI(); isianI = new Map(); tI = t; qI = q; gambarI(); };
  const kir = Tb('', () => kirimSemua(), 'utama iekirim'), ket = X('p', { k: 'salah', role: 'alert', id: 'iegalat' }), hitung = () => { const luar = areaI ? [...isianI.keys()].filter(n => !l.some(x => x.n === n)).length : 0; kir.textContent = isianI.size ? `Submit (${isianI.size} dipilih${luar ? `, ${luar} di area lain` : ''})` : 'Submit'; kir.disabled = !isianI.size || kirimI; };
  isiP(HI, X('div', { k: 'evdas ie' }, el('h2', 'Emergency Equipment Inspection Monitoring'), X('div', { k: 'iesub' }, areaI && Tb('Semua area', () => keArea(''), 'iekembali', 'iekiri'), X('p', null, `${nm}, Q${qI} ${tI}. ` + (areaI ? `Klik ${tanpa < l.length ? 'gambar ' + jenisI : 'baris di daftar'} untuk membuka detailnya.` : 'Klik salah satu area untuk membuka mapping dan daftarnya.'))), peta,
    X('div', { k: 'ieleg' }, ...[['aman', 'Sudah, kondisi baik'], ['masalah', 'Perlu perhatian'], ['belum', 'Belum diinspeksi'], ['nanti', 'Belum waktunya']].filter(([k]) => k !== (nantiI() ? 'belum' : 'nanti')).map(([k, t]) => X('span', null, X('i', { k }), t, X('b', null, String(jml(k)))))),
    X('div', { k: 'iejenis', role: 'group', 'aria-label': 'Jenis alat' }, ...alatku.kategori.map(t => X('button', { type: 'button', 'aria-pressed': t === jenisI, onclick: () => gantiJenis(t) }, t))),
    !!kurang.length && X('details', { k: 'iekurang' }, X('summary', null, `${kurang.length} data di sheet perlu dilengkapi`), X('ul', null, ...kurang.map(t => X('li', null, t)))),
    X('div', { k: 'iesaring' }, el('h3', `${jenisI} ${nm} (${l.length})`), ...pilihKuartal(tI, qI, ganti), isi && kir), !!tanpa && X('p', { k: 'info' }, `${tanpa === l.length ? '' : tanpa + ' '}${jenisI} ${tanpa === l.length ? '' : 'di sini '}belum punya titik di mapping, jadi tampil di daftar saja.`), nantiI() && X('p', { k: 'info' }, `Q${qI} ${tI} belum berjalan, jadi belum bisa diisi.`), ket,
    X('div', { k: 'iedaftar' }, ...l.map(x => barisI(x, isi, hitung)), !l.length && X('p', { k: 'info' }, alatku.daftar.length ? `Belum ada ${jenisI} di area ini.` : `Belum ada data ${jenisI}.${adm() ? ' Tambahkan di sheet Daftar Alat dengan kategori ini.' : ''}`))));
  hitung(); gambarPeta(peta); $('ruang').scrollTop = y;
}
function barisI(x, isi, hitung) {
  const c = hasilI(x.n), w = X('div', { k: 'iebaris ' + statusI(x.n), 'data-n': x.n }), nama = X('button', { type: 'button', k: 'ienama', onclick: () => rinciI(x.n), 'aria-label': `Buka detail ${jenisI} ${x.n}, ${x.lokasi}` }, X('span', { k: 'ieno' }, String(x.n)), X('span', null, X('b', null, x.lokasi || 'Lokasi belum diisi'), X('small', null, x.detail || x.kode)));
  w.onclick = e => { if (!e.target.closest('button,input,select,label')) rinciI(x.n); };
  if (c || !isi) { const t = X('input', { type: 'checkbox', disabled: true, checked: !!c, 'aria-label': 'Sudah diinspeksi' }); tambahP(w, t, nama, X('b', { k: 'iekon' }, tulisI(x.n)), X('span', { k: 'ieket' }, c ? [c.ket, [c.nama, waktuI(c.waktu).split(' ').slice(0, 3).join(' ')].filter(Boolean).join(', ')].filter(Boolean).join('. ') : '')); return w; }
  const cek = X('input', { type: 'checkbox', 'aria-label': `${jenisI} ${x.n} sudah diinspeksi` }), ket = X('input', { type: 'text', maxLength: 300, placeholder: 'Keterangan', 'aria-label': `Keterangan ${jenisI} ${x.n}`, oninput: () => { isianI.get(x.n).ket = ket.value; w.classList.remove('kurang'); } });
  const pas = () => { const d = isianI.get(x.n); cek.checked = !!d; kon.value = d?.kondisi || ''; ket.hidden = !d?.kondisi || d.kondisi === 'Baik'; ket.value = d?.ket || ''; w.classList.toggle('dipilih', !!d); w.classList.remove('kurang'); hitung(); };
  const kon = pilihKondisi('', v => { if (v) isianI.set(x.n, { ket: '', ...isianI.get(x.n), kondisi: v }); else isianI.delete(x.n); pas(); if (v && v !== 'Baik') ket.focus(); }); cek.onchange = () => { cek.checked ? isianI.set(x.n, { kondisi: '', ket: '' }) : isianI.delete(x.n); pas(); };
  tambahP(w, cek, nama, kon, X('span', { k: 'ieket' }, ket)); pas(); return w;
}
async function simpanI(t, q, isi) { const aku = saya.username, r = await api('alatSimpan', { jenis: jenisI.toLowerCase(), tahun: t, kuartal: q, isi }); if (saya.username !== aku) return null; alatku = olahI(r); return r; }
async function kirimSemua() {
  if (kirimI) return; const g = $('iegalat'), kurang = [...isianI].filter(([, d]) => !d.kondisi || (d.kondisi !== 'Baik' && !d.ket.trim())).map(([n]) => n); g.textContent = '';
  if (kurang.length) { for (const n of kurang) HI.querySelector(`[data-n="${n}"].iebaris`)?.classList.add('kurang'); g.textContent = `Lengkapi dulu nomor ${kurang.join(', ')}: pilih kondisinya, dan isi keterangan kalau kondisinya bukan Baik.`; HI.querySelector('.iebaris.kurang')?.scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
  kirimI = true; const b = HI.querySelector('.iekirim'), daftar = HI.querySelector('.iedaftar'); b.disabled = true; b.textContent = 'Menyimpan…'; daftar.inert = true;
  try { const r = await simpanI(tI, qI, [...isianI].map(([n, d]) => ({ n, kondisi: d.kondisi, ket: d.ket, dari: akhirI(n)?.waktu || '' }))); kirimI = false; if (!r) return; isianI = new Map(); gambarI(); kabari(r.bentrok.length ? `${r.tersimpan} tersimpan. Nomor ${r.bentrok.join(', ')} tidak disimpan karena baru saja diisi orang lain.` : `${r.tersimpan} inspeksi tersimpan.`); }
  catch (e) { kirimI = false; daftar.inert = false; if (e.kode === 'SESI') return layarMasuk(e.message); gambarI(); $('iegalat').textContent = 'Gagal disimpan. ' + e.message; }
}

// ---- detail satu alat, sama dari peta maupun dari daftar
function rinciI(n, edit) {
  const x = alatku.daftar.find(x => x.n === n); if (!x) return; const c = hasilI(n), a = areaAlat(x), b = (t, v) => X('div', null, X('dt', null, t), X('dd', null, v)), r = alatku.catatan.filter(c => c.n === n).reverse();
  isiP(DI, X('div', { k: 'pkep' }, X('span', { k: 'iest ' + statusI(n) }, tulisI(n)), X('div', { k: 'ieaksi' }, bolehIsi() && !edit && Tb('Edit', () => rinciI(n, nantiI() ? alatku.kini : [tI, qI]), 'utama'), tombolIkon('silang', 'Tutup', () => DI.close()))), el('h2', `${jenisI} ${n}`), X('p', { k: 'iekode' }, x.kode),
    edit && formI(x, ...edit), X('dl', null, b('Area', a ? AREA_ALAT[a].nama : x.area || 'Belum diisi'), b('Lokasi', x.lokasi || 'Belum diisi'), b('Detail lokasi', x.detail || 'Belum diisi'), b(`Kondisi Q${qI} ${tI}`, tulisI(n)), c?.ket && b('Keterangan', c.ket), c && b(c.nama ? 'Diinspeksi oleh' : 'Waktu inspeksi', [c.nama, waktuI(c.waktu)].filter(Boolean).join(', '))),
    X('h3', null, 'Riwayat inspeksi'), r.length ? X('ul', { k: 'ieriw' }, ...r.map(c => X('li', null, X('b', null, `Q${c.q} ${c.t}`), X('span', null, c.kondisi), X('small', null, [c.ket, c.nama, waktuI(c.waktu)].filter(Boolean).join(', '))))) : X('p', { k: 'info' }, 'Belum ada catatan inspeksi.'));
  if (!DI.open) DI.showModal(); if (!edit) DI.scrollTop = 0;
}
function formI(x, t, q) {
  const c = hasilI(x.n, t, q), d = { kondisi: c?.kondisi || '', ket: c?.ket || '' }, g = X('p', { k: 'salah', role: 'alert' }), cek = X('input', { type: 'checkbox', checked: !!c }), ket = X('input', { type: 'text', maxLength: 300, value: d.ket }), lk = X('label', null, 'Keterangan', ket), pas = () => { lk.hidden = !d.kondisi || d.kondisi === 'Baik'; }, kon = pilihKondisi(d.kondisi, v => { d.kondisi = v; if (v) cek.checked = true; pas(); });
  const kirim = Tb('Submit', async () => {
    g.textContent = ''; if (!cek.checked && !c) { g.textContent = 'Centang "Sudah diinspeksi" dulu.'; return; } if (cek.checked && !d.kondisi) { g.textContent = 'Pilih kondisinya dulu.'; return; } if (cek.checked && d.kondisi !== 'Baik' && !ket.value.trim()) { g.textContent = 'Isi keterangannya dulu.'; ket.focus(); return; }
    if (!cek.checked && !await yakin('Batalkan inspeksi ini?', `${jenisI} ${x.n} di Q${q} ${t} akan kembali menjadi belum diinspeksi. Riwayatnya tetap tersimpan.`, 'Ya, batalkan')) return;
    kirimI = true; f.inert = true; kirim.textContent = 'Menyimpan…';
    try { const r = await simpanI(t, q, [{ n: x.n, kondisi: cek.checked ? d.kondisi : '', ket: ket.value, dari: akhirI(x.n, t, q)?.waktu || '' }]); kirimI = false; if (!r) return; if (t !== tI || q !== qI) { if (!isianI.size) { tI = t; qI = q; } } gambarI(); if (r.bentrok.length) { rinciI(x.n, [t, q]); DI.querySelector('.ieform .salah').textContent = 'Baru saja diisi orang lain. Isian terbarunya sudah ditampilkan, periksa lagi.'; } else { rinciI(x.n); kabari('Inspeksi tersimpan.'); } }
    catch (e) { kirimI = false; if (e.kode === 'SESI') { DI.close(); return layarMasuk(e.message); } f.inert = false; kirim.textContent = 'Submit'; g.textContent = 'Gagal disimpan. ' + e.message; }
  }, 'utama'), f = X('section', { k: 'ieform', 'aria-label': 'Isi inspeksi' }, el('h3', 'Isi inspeksi'), X('div', { k: 'iedua' }, ...pilihKuartal(t, q, (t, q) => rinciI(x.n, [t, q]), true)), X('label', { k: 'iecek' }, cek, 'Sudah diinspeksi'), X('label', null, 'Kondisi', kon), lk, g, X('div', { k: 'baris' }, kirim, Tb('Batal', () => rinciI(x.n)))); pas(); return f;
}
