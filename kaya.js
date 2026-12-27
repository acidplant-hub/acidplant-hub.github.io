// Tulisan berformat di postingan: ukuran, tebal, miring, warna, posisi, dan penomoran seperti di Word.
// Isinya disimpan sebagai data per baris, bukan HTML: { a posisi, l daftar, d tingkat, n nomor awal, s: [[tulisan, 'bius', ukuran, warna]] }.
const UKURAN = [12, 14, 16, 18, 20, 24, 28, 32, 40, 48], WARNA_TEKS = [['', 'Warna biasa', '#111112'], ['merah', 'Merah', '#b32c18'], ['oranye', 'Oranye', '#a85400'], ['hijau', 'Hijau', '#0b6b4e'], ['biru', 'Biru', '#1f5fa8'], ['ungu', 'Ungu', '#7b3fb5'], ['abu', 'Abu', '#5b6b66']];
const POSISI = { c: 'center', r: 'right', j: 'justify' }, polosKaya = r => r.map(x => x.s.map(s => s[0]).join('')).join('\n');
/** Tulisan tanpa pengaturan apa pun disimpan seperti dulu, sebagai teks biasa. */
const adaGaya = r => r.some(x => x.a || x.l || x.s.some(s => s[1] || s[2] || s[3])), dariPolos = v => String(v || '').split('\n').map(t => ({ s: t ? [[t]] : [] }));

// ---- data menjadi tampilan
function potonganKaya([t, g = '', u = 0, w = ''], isi) {
  let e = document.createDocumentFragment(); e.append(...(isi ? isi(t) : [t]));
  const bungkus = tag => { const x = el(tag); x.append(e); e = x; return x; };
  if (u || w) { const f = bungkus('font'); if (u) f.style.fontSize = u + 'px'; if (w) f.className = 'wr-' + w; }
  for (const [k, tag] of [['s', 's'], ['u', 'u'], ['i', 'i'], ['b', 'b']]) if (g.includes(k)) bungkus(tag);
  return e;
}
/** isi: cara menampilkan tulisan, misalnya mengubah alamat web menjadi link. */
function susunKaya(baris, isi) {
  const out = document.createDocumentFragment(), tumpuk = [];
  for (const b of baris) {
    const e = el(b.l ? 'li' : 'div'); e.append(...b.s.map(s => potonganKaya(s, isi))); if (!e.textContent) e.replaceChildren(el('br')); if (b.a) e.style.textAlign = POSISI[b.a];
    if (!b.l) { tumpuk.length = 0; out.append(e); continue; }
    const d = Math.min(b.d || 0, tumpuk.length), tag = b.l === 'n' ? 'ol' : 'ul'; tumpuk.length = Math.min(tumpuk.length, d + 1);
    let k = tumpuk[d]; if (!k || k.localName !== tag || b.n) { k = el(tag); if (b.n) k.start = b.n; (d ? tumpuk[d - 1].lastElementChild : out).append(k); tumpuk[d] = k; }
    k.append(e);
  }
  return out;
}

// ---- tampilan (atau tempelan dari Word) menjadi data
const BLOK_KAYA = /^(div|p|li|h[1-6]|blockquote|pre|tr|table|tbody|section|article|header|footer|ul|ol)$/, dekatUkuran = n => UKURAN.reduce((a, b) => Math.abs(b - n) < Math.abs(a - n) ? b : a);
function bacaKaya(akar, tempel) {
  const out = []; let kini = null, mulai = 0;
  const tutup = () => { if (kini) { out.push(kini); kini = null; } };
  const buka = g => { if (kini) return kini; kini = { s: [] }; if (g.a) kini.a = g.a; if (g.l) { kini.l = g.l; if (g.d) kini.d = g.d; if (mulai > 1) kini.n = mulai; mulai = 0; } return kini; };
  const tulis = (t, g) => {
    if (!t) return; const x = buka(g), f = [...'bius'].filter(k => g[k]).join(''), u = g.z || 0, w = g.w || '', z = x.s.at(-1);
    if (z && (z[1] || '') === f && (z[2] || 0) === u && (z[3] || '') === w) z[0] += t; else x.s.push(w ? [t, f, u, w] : u ? [t, f, u] : f ? [t, f] : [t]);
  };
  const jalan = (n, g) => {
    if (n.nodeType === 3) {
      let t = n.data.replace(/\u200b/g, '').replace(/\u00a0/g, ' '); if (tempel) { t = t.replace(/\s+/g, ' '); if (!kini?.s.length) t = t.trimStart(); }
      t.split('\n').forEach((x, i) => { if (i) { buka(g); tutup(); } tulis(x, g); }); return;
    }
    if (n.nodeType !== 1) return; const tag = n.localName, c = n.style || {}; if (/^(style|script|head|title|meta|link|img|svg|o:p)$/.test(tag)) return;
    if (tag === 'br') { buka(g); return tutup(); }
    g = { ...g };
    if (tag === 'b' || tag === 'strong') g.b = 1; if (tag === 'i' || tag === 'em') g.i = 1; if (tag === 'u' || tag === 'ins') g.u = 1; if (/^(s|strike|del)$/.test(tag)) g.s = 1;
    if (c.fontWeight) g.b = c.fontWeight === 'bold' || +c.fontWeight >= 600; if (c.fontStyle) g.i = c.fontStyle === 'italic'; const h = (c.textDecorationLine || c.textDecoration || ''); if (/underline/.test(h)) g.u = 1; if (/line-through/.test(h)) g.s = 1;
    if (!tempel) { if (/^[\d.]+px$/.test(c.fontSize)) g.z = dekatUkuran(parseFloat(c.fontSize)); const w = /(?:^|\s)wr-(\w*)/.exec(n.className); if (w) g.w = w[1] === 'biasa' ? '' : w[1]; }
    const p = c.textAlign || n.getAttribute('align'); if (p) g.a = { center: 'c', right: 'r', end: 'r', justify: 'j' }[p] || '';
    if (!BLOK_KAYA.test(tag)) { for (const x of n.childNodes) jalan(x, g); return; }
    tutup(); const awal = out.length;
    if (tag === 'ol' || tag === 'ul') { g.d = g.l ? Math.min((g.d || 0) + 1, 4) : 0; g.l = tag === 'ol' ? 'n' : 'b'; mulai = tag === 'ol' ? n.start || 0 : 0; }
    for (const x of n.childNodes) if (!(tempel || tag === 'ol' || tag === 'ul') || x.nodeType !== 3 || x.data.trim() || kini) jalan(x, g);
    if (out.length === awal && !kini && /^(div|p|li)$/.test(tag) && !tempel) buka(g); tutup(); mulai = 0;
  };
  for (const x of akar.childNodes) jalan(x, {}); tutup(); return out.length ? out : [{ s: [] }];
}

// ---- bilah pengaturan, satu untuk semua bagian tulisan
const GAMBAR_ALAT = {
  kiri: 'M4 6h16M4 10h10M4 14h16M4 18h10', tengah: 'M4 6h16M7 10h10M4 14h16M7 18h10', kanan: 'M4 6h16M10 10h10M4 14h16M10 18h10', rata: 'M4 6h16M4 10h16M4 14h16M4 18h16',
  titik: 'M10 6h10M10 12h10M10 18h10M4.500 6h.01M4.500 12h.01M4.500 18h.01', nomor: 'M11 6h9M11 12h9M11 18h9M4 4.500l1.500-1V8M3.500 15h3L3.500 19.500h3', keluar: 'M4 5h16M12 10h8M12 14h8M4 19h16M8 9l-3 3 3 3', masuk: 'M4 5h16M12 10h8M12 14h8M4 19h16M5 9l3 3-3 3', undo: 'M9 6L4 11l5 5M4 11h10a5 5 0 0 1 0 10h-3', redo: 'M15 6l5 5-5 5M20 11H10a5 5 0 0 0 0 10h3', bersih: 'M7 5h12M13 5l-2 8M9 19l1-3M4 4l16 16'
};
const ALAT = { bilah: null, kini: null, jangkau: null };
const perintah = (p, v = null) => document.execCommand(p, false, v);
/** Kembali ke tulisan yang tadi dipilih, karena memilih ukuran atau warna memindahkan fokus. */
function keTulisan() { const e = ALAT.kini; if (!e?.isConnected) return false; const s = getSelection(); if (!e.contains(s.anchorNode) || document.activeElement !== e) { e.focus({ preventScroll: true }); if (ALAT.jangkau && e.contains(ALAT.jangkau.startContainer)) { s.removeAllRanges(); s.addRange(ALAT.jangkau); } } return true; }
let ukuranBaru = 0;
/** Browser menandai ukuran dan warna dengan <font>. Tandanya diganti milik kita, tanpa memindahkan kursor. */
function rapikanFont(e) {
  for (const f of e.querySelectorAll('font[size]')) { f.removeAttribute('size'); f.style.fontSize = (ukuranBaru || 18) + 'px'; f.querySelectorAll('[style*=font-size]').forEach(x => { x.style.fontSize = ''; }); }
  for (const f of e.querySelectorAll('font[color]')) { const w = WARNA_TEKS.find(x => x[2] === f.getAttribute('color').toLowerCase()); f.removeAttribute('color'); f.className = 'wr-' + (w?.[0] || 'biasa'); f.querySelectorAll('[class^=wr-]').forEach(x => { x.className = ''; }); }
}
function jalankan(p, v) { if (!keTulisan()) return kabari('Ketuk dulu tulisan yang ingin diatur.'); perintah('styleWithCSS', false); perintah(p, v); rapikanFont(ALAT.kini); ALAT.kini.dispatchEvent(new Event('input')); tandaiAlat(); }
function aturUkuran(n) { ukuranBaru = n; jalankan('fontSize', '7'); }
/** Menghapus tebal, miring, garis, ukuran, dan warna pada tulisan yang dipilih. */
function bersihkanGaya() { jalankan('removeFormat'); const s = getSelection(); if (s.isCollapsed) return; const e = ALAT.kini, r = s.getRangeAt(0); for (const f of e.querySelectorAll('font')) if (r.intersectsNode(f)) { f.style.fontSize = ''; f.className = ''; } e.dispatchEvent(new Event('input')); tandaiAlat(); }
/** Batalkan dan Ulangi memakai catatan sendiri, karena catatan browser tidak mengenal ukuran dan warna. */
const letakKursor = e => { const s = getSelection(); if (!s.rangeCount || !e.contains(s.focusNode)) return 0; const r = document.createRange(); r.selectNodeContents(e); r.setEnd(s.focusNode, s.focusOffset); return r.toString().length; };
function catat(e, r, ketik) { const h = e.riwayat, kini = Date.now(), t = JSON.stringify(r); if (h.isi[h.i].t === t) return; h.isi.length = h.i + 1; const x = { t, k: letakKursor(e) }; if (ketik && kini - h.jam < 700 && h.i) h.isi[h.i] = x; else { h.isi.push(x); if (h.isi.length > 100) h.isi.shift(); h.i = h.isi.length - 1; } h.jam = ketik ? kini : 0; }
function mundur(n) {
  const e = ALAT.kini, h = e?.riwayat; if (!e?.isConnected || !h.isi[h.i + n]) return; h.i += n; h.jam = 0; const x = h.isi[h.i]; e.replaceChildren(susunKaya(JSON.parse(x.t))); e.focus({ preventScroll: true });
  let k = x.k, t = null; const w = document.createTreeWalker(e, 4); while (w.nextNode()) { t = w.currentNode; if (k <= t.data.length) break; k -= t.data.length; } if (t) getSelection().collapse(t, Math.min(k, t.data.length)); e.simpan(); tandaiAlat();
}
const olKini = () => { const n = getSelection().anchorNode; let o = (n?.nodeType === 1 ? n : n?.parentElement)?.closest('ol'); while (o?.parentElement?.closest('ol,ul')) o = o.parentElement.closest('ol,ul'); return o?.localName === 'ol' && ALAT.kini?.contains(o) ? o : null; };
const nomorSebelum = o => { const semua = [...$('tblok').querySelectorAll('ol')].filter(x => !x.parentElement.closest('ol,ul')), l = semua[semua.indexOf(o) - 1]; return l ? l.start + [...l.children].filter(x => x.localName === 'li').length : 0; };
function buatBilah() {
  const w = el('div', '', 'bilah'), t = {}; w.dataset.diam = ''; w.setAttribute('role', 'toolbar'); w.setAttribute('aria-label', 'Pengaturan tulisan');
  const k = (id, nama, isi, fn) => { const b = el('button'); b.type = 'button'; b.title = nama; b.setAttribute('aria-label', nama); if (isi.nodeType) b.append(isi); else { const s = ik('link'); s.firstChild.setAttribute('d', GAMBAR_ALAT[isi]); b.append(s); } b.onmousedown = e => e.preventDefault(); b.onclick = fn; t[id] = b; return b; };
  const z = el('select'); z.setAttribute('aria-label', 'Ukuran tulisan'); z.title = 'Ukuran tulisan'; UKURAN.forEach(n => z.add(new Option(n, n))); z.onchange = () => aturUkuran(+z.value); t.z = z;
  const c = el('select'); c.setAttribute('aria-label', 'Warna tulisan'); c.title = 'Warna tulisan'; WARNA_TEKS.forEach(([v, n]) => c.add(new Option(n, v))); c.onchange = () => jalankan('foreColor', WARNA_TEKS.find(x => x[0] === c.value)[2]); t.c = c;
  const cw = el('label', '', 'warnat'); cw.append(el('b', 'A'), c); t.cw = cw;
  w.append(z, k('bold', 'Tebal', el('b', 'B'), () => jalankan('bold')), k('italic', 'Miring', el('i', 'I'), () => jalankan('italic')), k('underline', 'Garis bawah', el('u', 'U'), () => jalankan('underline')), k('strikeThrough', 'Coret', el('s', 'S'), () => jalankan('strikeThrough')), cw, k('undo', 'Batalkan', 'undo', () => mundur(-1)), k('redo', 'Ulangi', 'redo', () => mundur(1)),
    k('justifyLeft', 'Rata kiri', 'kiri', () => jalankan('justifyLeft')), k('justifyCenter', 'Tengah', 'tengah', () => jalankan('justifyCenter')), k('justifyRight', 'Rata kanan', 'kanan', () => jalankan('justifyRight')), k('justifyFull', 'Rata kiri kanan', 'rata', () => jalankan('justifyFull')),
    k('insertOrderedList', 'Penomoran', 'nomor', () => jalankan('insertOrderedList')), k('insertUnorderedList', 'Daftar titik', 'titik', () => jalankan('insertUnorderedList')), k('indent', 'Turunkan tingkat', 'masuk', () => jalankan('indent')), k('outdent', 'Naikkan tingkat', 'keluar', () => jalankan('outdent')), k('bersih', 'Hapus pengaturan tulisan', 'bersih', bersihkanGaya));
  const n = el('button', '', 'lanjut'); n.type = 'button'; n.hidden = true; n.onmousedown = e => e.preventDefault(); n.onclick = () => { const o = olKini(); if (!o) return; o.start = o.start > 1 ? 1 : nomorSebelum(o); ALAT.kini.dispatchEvent(new Event('input')); tandaiAlat(); }; t.lanjut = n; w.append(n);
  w.t = t; return w;
}
function tandaiAlat() {
  const w = ALAT.bilah, e = ALAT.kini; if (!w?.isConnected) return; const t = w.t, s = getSelection(), aktif = !!e?.isConnected && e.contains(s.anchorNode); w.classList.toggle('mati', !e?.isConnected);
  if (!aktif) return; const judul = e.dataset.t === 'h', n = s.anchorNode.nodeType === 1 ? s.anchorNode : s.anchorNode.parentElement;
  for (const k of ['bold', 'italic', 'underline', 'strikeThrough', 'justifyCenter', 'justifyRight', 'justifyFull', 'insertOrderedList', 'insertUnorderedList']) { let v = false; try { v = document.queryCommandState(k); } catch {} t[k].setAttribute('aria-pressed', v && !(judul && k === 'bold')); }
  t.justifyLeft.setAttribute('aria-pressed', !['justifyCenter', 'justifyRight', 'justifyFull'].some(k => t[k].getAttribute('aria-pressed') === 'true'));
  const daftar = !!n.closest('ol,ul') && !judul; for (const k of ['insertOrderedList', 'insertUnorderedList']) t[k].disabled = judul; t.bold.disabled = judul; t.indent.disabled = t.outdent.disabled = !daftar;
  t.z.value = dekatUkuran(parseFloat(getComputedStyle(n).fontSize)); const f = n.closest('[class^=wr-]'), c = f && e.contains(f) ? f.className.slice(3) : ''; t.c.value = WARNA_TEKS.some(x => x[0] === c) ? c : ''; t.cw.firstChild.className = 'wr-' + (t.c.value || 'biasa');
  const o = olKini(), m = o ? nomorSebelum(o) : 0; t.lanjut.hidden = !o || (o.start <= 1 && m < 2); if (o) t.lanjut.textContent = o.start > 1 ? 'Mulai lagi dari nomor 1' : 'Lanjutkan jadi nomor ' + m;
}
document.addEventListener('selectionchange', () => { const e = ALAT.kini, s = getSelection(); if (e?.isConnected && s.rangeCount && e.contains(s.anchorNode)) { ALAT.jangkau = s.getRangeAt(0).cloneRange(); tandaiAlat(); } });

/** Kotak tulisan untuk satu bagian postingan. */
function kotakKaya(b, petunjuk) {
  const e = el('div', '', 'kaya'), judul = b.t === 'h'; e.contentEditable = 'true'; e.dataset.t = b.t; e.dataset.ket = petunjuk; e.setAttribute('role', 'textbox'); e.setAttribute('aria-multiline', String(!judul)); e.setAttribute('aria-label', petunjuk);
  e.append(susunKaya(b.r || dariPolos(b.v)));
  e.riwayat = { isi: [{ t: JSON.stringify(bacaKaya(e)), k: 0 }], i: 0, jam: 0 };
  const kosong = () => e.classList.toggle('kosong', !e.textContent && !e.querySelector('li') && e.childNodes.length < 2); kosong();
  e.onfocus = () => { ALAT.kini = e; perintah('defaultParagraphSeparator', 'div'); tandaiAlat(); };
  e.simpan = () => { const r = bacaKaya(e); b.v = polosKaya(r); if (adaGaya(r)) b.r = r; else delete b.r; kosong(); return r; };
  e.onbeforeinput = x => { if (/^history/.test(x.inputType)) { x.preventDefault(); mundur(x.inputType === 'historyUndo' ? -1 : 1); } };
  e.oninput = x => { rapikanFont(e); if (!e.firstChild) { e.append(susunKaya([{ s: [] }])); getSelection().collapse(e.firstChild, 0); } catat(e, e.simpan(), /^(insertText|insertComposition|delete)/.test(x.inputType || '')); };
  e.onkeydown = x => { if ((x.ctrlKey || x.metaKey) && /^[zy]$/i.test(x.key)) { x.preventDefault(); return mundur(x.shiftKey || /y/i.test(x.key) ? 1 : -1); } if (judul && x.key === 'Enter') return x.preventDefault(); if (x.key === 'Tab' && !judul && getSelection().anchorNode?.parentElement?.closest('li')) { x.preventDefault(); jalankan(x.shiftKey ? 'outdent' : 'indent'); } };
  e.onpaste = x => {
    x.preventDefault(); const h = x.clipboardData.getData('text/html'), t = x.clipboardData.getData('text/plain'); let r = h ? bacaKaya(new DOMParser().parseFromString(h, 'text/html').body, true) : dariPolos(t.replace(/\r/g, ''));
    if (h && !polosKaya(r).trim()) r = dariPolos(t.replace(/\r/g, '')); if (judul) r = [{ s: r.flatMap((l, i) => i ? [[' '], ...l.s] : l.s) }]; while (r.length > 1 && !r.at(-1).s.length) r.pop();
    const w = el('div'); if (r.length === 1 && !r[0].l) w.append(...r[0].s.map(s => potonganKaya(s))); else w.append(susunKaya(r)); perintah('insertHTML', w.innerHTML);
  };
  e.ondrop = x => x.preventDefault(); return e;
}
