// Tab kategori di bagian atas. Boleh ditambah, diganti namanya, atau diurutkan ulang.
const KATEGORI = [
  { id: 'alat', nama: 'Tools', ket: 'Alat bantu harian yang bisa dipakai semua orang.' },
  { id: 'management', nama: 'Management', ket: 'Karyawan, cuti, jadwal shift, dan absensi.' },
  { id: 'safety', nama: 'Safety', ket: 'APD, inspeksi, dan laporan kondisi tidak aman.' },
  { id: 'operasional', nama: 'Operation', ket: 'PPE, ATK, bahan kimia, laporan shift, dan perawatan alat.' },
  { id: 'dokumen', nama: 'Document', ket: 'SOP, formulir, MSDS, dan pengumuman.' },
];

// Area di sakelar atas. Menu buatan admin memilih areanya di Atur menu; fitur di bawah ini tampil di semua area.
const UNIT = [{ id: 'hpal', nama: 'HPAL' }, { id: 'onc', nama: 'ONC' }];

// Pilihan PIC di form Agenda. Tambah atau hapus nama di sini.
const PIC_AGENDA = ['Muh. Edar', 'Almendo G. Lasera', 'Adam Wildan', 'Nicky'];

// Tambah fitur baru = tambah satu baris di sini. Tab atas, menu samping, dan beranda mengikuti otomatis.
// id: huruf kecil tanpa spasi (jangan 'beranda' atau 'akun'), kategori: id dari daftar di atas, url: folder halaman
// unit: 'hpal' atau 'onc' (opsional, hanya tampil di area itu). Untuk Employee Evaluation diganti lewat tombol Atur menu di halamannya.
// Semua fitur di sini otomatis muncul di Setting, Tanpa login, dan tertutup sampai dinyalakan.
// umum: (opsional) penjelasan apa yang terlihat kalau dibuka tanpa login; admin diminta memastikan dulu sebelum menyalakannya
// ikon: qr, stok, cuti, gudang, dokumen, hitung, link      khusus: 'admin' (opsional, hanya tampil untuk admin)
const FITUR = [
  { id: 'qr', nama: 'QR Code Generator', ket: 'Buat QR untuk link, WiFi, kontak, atau label barang, satuan maupun massal.', kategori: 'alat', ikon: 'qr', url: 'alat/qr/' },
  { id: 'agenda', nama: 'Agenda', ket: 'Kalender kegiatan. HPAL dan ONC punya agenda sendiri.', kategori: 'alat', ikon: 'agenda', halaman: true },
  { id: 'evaluasi', nama: 'Employee Evaluation', ket: 'Buat dan kerjakan soal ujian, lalu lihat hasilnya.', kategori: 'operasional', ikon: 'evaluasi', halaman: true, unit: 'hpal', tiga: ['Tidak bisa melihat', 'Hanya mengerjakan', 'Bisa membuat soal'] },
  { id: 'inspeksi', nama: 'Emergency Equipment Inspection Monitoring', ket: 'Hasil inspeksi APAR, fire cabinet, P3K, dan alat lain per kuartal di mapping Acid Plant.', kategori: 'safety', ikon: 'inspeksi', halaman: true, unit: 'hpal', umum: 'Hasil inspeksi dan foto mapping pabrik terlihat, nama pengisinya tidak', tiga: ['Tidak bisa melihat', 'Hanya melihat', 'Bisa mengisi inspeksi'], bawaan: 'lihat' },
  { id: 'permit', nama: 'Maintenance Monitoring', ket: 'Permit pekerjaan di Permit Station 3 Acid Plant.', kategori: 'safety', ikon: 'permit', halaman: true, unit: 'hpal', umum: 'Isi permit dari register PS 3 terlihat, nama orangnya tidak' },
];
