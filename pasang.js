// Pasang website sebagai aplikasi. Tombolnya hanya ada di HP, dan hilang kalau website sudah dibuka sebagai aplikasi.
(() => {
  const layar = matchMedia('(max-width:820px),(max-height:500px) and (max-width:1000px)'), hp = layar.matches && matchMedia('(pointer:coarse)').matches, minta = new URLSearchParams(location.search).has('pasang');
  let ajakan = null;
  if (minta) history.replaceState(null, '', location.pathname + location.hash);
  if (TERPASANG || !(hp || (minta && layar.matches))) return;
  IKON.pasang = 'M12 3v12M7 10l5 5 5-5M5 21h14'; const u = navigator.userAgent, dalam = /WhatsApp|FBAN|FBAV|Instagram|Line\/|; wv\)/.test(u);
  const kartu = el('div', '', 'pasang'), b = el('button', 'Install', 'tb utama'), t = el('div'), logo = el('img'); logo.src = 'ikon/ikon-192.png'; logo.alt = ''; b.type = 'button';
  t.append(el('b', 'Aplikasi Acid Plant'), el('span', 'Pasang di HP supaya bisa dibuka langsung dari layar utama')); kartu.append(logo, t, b); $('pintas').before(kartu);
  const m = el('button', '', 'pasangm'); m.type = 'button'; m.append(ik('pasang'), el('span', 'Install aplikasi')); $('btema').before(m);
  const d = el('dialog'); d.id = 'dpasang'; d.setAttribute('aria-label', 'Install aplikasi'); document.body.append(d);
  const lepas = () => { kartu.remove(); m.remove(); if (d.open) d.close(); };
  function petunjuk() {
    const l = dalam ? ['Tekan titik tiga atau tombol bagikan di pojok layar.', IOS ? 'Pilih Buka di Safari.' : 'Pilih Buka di Chrome atau Buka di browser.', 'Setelah terbuka, tekan Install lagi.']
      : IOS ? ['Buka website ini di Safari.', 'Tekan tombol Bagikan (kotak dengan panah ke atas).', 'Pilih Tambah ke Layar Utama, lalu tekan Tambah.']
      : ['Tekan titik tiga di kanan atas Chrome.', 'Pilih Tambahkan ke layar utama atau Instal aplikasi.', 'Tekan Instal.'];
    const o = el('ol'), k = el('div', '', 'baris'), s = el('button', 'Salin alamat', 'tb utama'), x = el('button', 'Tutup', 'tb'); l.forEach(y => o.append(el('li', y))); s.type = x.type = 'button';
    s.onclick = async () => { try { await navigator.clipboard.writeText(location.origin + location.pathname + '?pasang'); s.textContent = 'Tersalin'; } catch { s.textContent = location.host; } }; x.onclick = () => d.close();
    k.append(s, x); d.replaceChildren(el('h2', 'Install aplikasi'), ...(dalam ? [el('p', 'Browser di dalam aplikasi chat tidak bisa memasang aplikasi.')] : []), o, k); if (!d.open) d.showModal();
  }
  async function pasang() {
    if (!ajakan) return petunjuk();
    const a = ajakan; ajakan = null; try { await a.prompt(); if ((await a.userChoice).outcome === 'accepted') lepas(); } catch { petunjuk(); }
  }
  b.onclick = m.onclick = pasang;
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); ajakan = e; });
  addEventListener('appinstalled', lepas);
  if (minta) petunjuk();
})();
