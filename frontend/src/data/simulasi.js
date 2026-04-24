export const LAYANAN = [
  { id: 'ektp',      label: 'e-KTP',               icon: '🪪' , chip: 'e-KTP' },
  { id: 'kk',        label: 'Kartu Keluarga',       icon: '👨‍👩‍👧‍👦', chip: 'KK' },
  { id: 'bpjs',      label: 'BPJS Kesehatan',       icon: '🏥' , chip: 'BPJS Kesehatan' },
  { id: 'bpjstk',    label: 'BPJS Ketenagakerjaan', icon: '💼' , chip: 'BPJS TK' },
  { id: 'nib',       label: 'NIB / Izin Usaha',     icon: '🏢' , chip: 'Izin Usaha' },
  { id: 'sim',       label: 'SIM',                  icon: '🚗' , chip: 'SIM' },
  { id: 'npwp',      label: 'NPWP / Pajak',         icon: '📋' , chip: 'NPWP' },
  { id: 'spt',       label: 'Lapor Pajak (SPT)',     icon: '🧾' , chip: 'SPT' },
  { id: 'skck',      label: 'SKCK',                 icon: '📜' , chip: 'SKCK' },
]

export const HINTS = {
  ektp:     ['KTP hilang harus bagaimana?', 'Berapa lama KTP jadi?', 'KTP rusak bisa diganti?'],
  kk:       ['Cara mengubah data di KK?', 'KK hilang bagaimana?', 'Tambah anggota keluarga di KK?'],
  bpjs:     ['Iuran BPJS mandiri kelas 3?', 'Cara pindah faskes BPJS?', 'BPJS nonaktif gimana aktifkan?'],
  bpjstk:   ['Cara klaim JHT saat resign?', 'Cara cek saldo BPJS TK?', 'Apa itu JKK dan JKM?'],
  nib:      ['NIB untuk warung kecil bisa?', 'Syarat buat izin usaha online?', 'NIB berlaku berapa lama?'],
  sim:      ['Syarat perpanjang SIM A?', 'SIM bisa diperpanjang online?', 'Biaya perpanjang SIM C?'],
  npwp:     ['Cara buat NPWP online?', 'NPWP wajib untuk karyawan?', 'Lupa NPWP bagaimana?'],
  spt:      ['Cara lapor SPT tahunan online?', 'Deadline lapor SPT kapan?', 'SPT nihil itu apa?'],
  skck:     ['Syarat buat SKCK?', 'SKCK berlaku berapa lama?', 'SKCK bisa dibuat online?'],
  passport: ['Syarat buat passport baru?', 'Berapa biaya buat passport?', 'Passport bisa diperpanjang online?'],
}

export const JAWABAN = {
  // ── e-KTP ──────────────────────────────────────────────────────────────────
  'Apa saja syarat membuat e-KTP baru?': {
    intro: 'Untuk membuat <b>e-KTP baru</b>, ini yang perlu kamu siapkan:',
    steps: [
      'Surat pengantar dari RT/RW — bisa minta langsung ke kantor RT',
      'Kartu Keluarga (KK) asli milik kamu',
      'Datang ke kantor Kependudukan atau Kecamatan sesuai alamat di KK',
      'Ambil nomor antrean dan isi formulir yang disediakan petugas',
      'Lakukan foto, sidik jari, dan tanda tangan di tempat',
      'Tunggu sekitar 14 hari kerja — KTP siap diambil',
    ],
    info:   'Tidak ada biaya apapun. Pembuatan e-KTP sepenuhnya gratis.',
    sumber: 'Peraturan Mendagri No. 9 Tahun 2016 tentang Percepatan KTP-el',
    saran:  ['KTP hilang harus bagaimana?', 'e-KTP untuk apa saja?', 'KTP bisa dibuat di luar kota?'],
  },
  'KTP hilang harus bagaimana?': {
    intro: 'Tenang, KTP yang hilang bisa diurus dengan mudah. Ini langkahnya:',
    steps: [
      'Buat Surat Kehilangan di kantor Polisi terdekat — gratis, hanya perlu KK',
      'Datang ke kantor Kependudukan dengan membawa Surat Kehilangan dan KK',
      'Isi formulir permohonan cetak ulang e-KTP',
      'Lakukan perekaman ulang jika data lama tidak ditemukan',
      'KTP baru siap dalam sekitar 14 hari kerja',
    ],
    info:   'Cetak ulang KTP karena hilang tidak dikenakan biaya apapun.',
    sumber: 'UU No. 24 Tahun 2013 tentang Administrasi Kependudukan',
    saran:  ['Selama menunggu KTP baru, pakai dokumen apa?', 'Syarat buat e-KTP baru?'],
  },

  // ── KARTU KELUARGA ─────────────────────────────────────────────────────────
  'Cara mengubah data di KK?': {
    intro: 'Untuk mengubah data di <b>Kartu Keluarga</b>, ini langkah-langkahnya:',
    steps: [
      'Siapkan dokumen pendukung sesuai jenis perubahan — misal akta nikah untuk perubahan status, akta lahir untuk tambah anggota',
      'Datang ke kantor Dinas Kependudukan dan Pencatatan Sipil (Disdukcapil) setempat',
      'Ambil formulir F1.16 untuk permohonan perubahan KK',
      'Serahkan formulir beserta dokumen pendukung ke petugas',
      'KK baru dengan data yang sudah diperbarui selesai dalam 1–14 hari kerja',
    ],
    info:   'Perubahan KK tidak dikenakan biaya apapun. Semua proses gratis.',
    sumber: 'Permendagri No. 108 Tahun 2019 tentang Peraturan Pelaksanaan Adminduk',
    saran:  ['KK hilang bagaimana?', 'Tambah anggota keluarga di KK?', 'Pindah alamat KK bagaimana?'],
  },
  'KK hilang bagaimana?': {
    intro: 'KK yang hilang bisa diurus penggantiannya dengan mudah:',
    steps: [
      'Buat Surat Keterangan Kehilangan dari kantor Polisi terdekat',
      'Siapkan KTP kepala keluarga asli',
      'Datang ke kantor Disdukcapil atau bisa melalui kelurahan setempat',
      'Isi formulir permohonan penggantian KK',
      'KK pengganti selesai dalam 1–7 hari kerja',
    ],
    info:   'Penggantian KK karena hilang sepenuhnya gratis.',
    sumber: 'UU No. 24 Tahun 2013 tentang Administrasi Kependudukan',
    saran:  ['Cara mengubah data di KK?', 'Tambah anggota keluarga di KK?'],
  },
  'Tambah anggota keluarga di KK?': {
    intro: 'Untuk <b>menambah anggota keluarga</b> di KK, siapkan dokumen berikut:',
    steps: [
      'Surat Keterangan Lahir dari bidan atau rumah sakit (untuk bayi baru lahir)',
      'Akta Kelahiran anak (jika sudah ada)',
      'KK asli yang akan diperbarui',
      'KTP kedua orang tua',
      'Datang ke Disdukcapil dan isi formulir permohonan',
      'KK baru dengan nama anggota baru selesai dalam 1–14 hari kerja',
    ],
    info:   'Penambahan anggota keluarga di KK tidak dipungut biaya.',
    sumber: 'Permendagri No. 108 Tahun 2019 tentang Peraturan Pelaksanaan Adminduk',
    saran:  ['Cara mengubah data di KK?', 'KK hilang bagaimana?'],
  },

  // ── BPJS KESEHATAN ─────────────────────────────────────────────────────────
  'Bagaimana cara mengecek status BPJS?': {
    intro: 'Ada <b>4 cara mudah</b> cek status kepesertaan BPJS kamu:',
    steps: [
      'Aplikasi Mobile JKN — unduh di Play Store atau App Store, masuk dengan Nomor KTP',
      'Website resmi — buka bpjs-kesehatan.go.id, pilih Cek Status Peserta',
      'WhatsApp BPJS — kirim pesan ke 0811-8750-400, ketik nomor KTP kamu',
      'Telepon BPJS di 165 — gratis, tersedia 24 jam',
    ],
    info:   'Jika tidak aktif karena tunggakan, bisa aktifkan kembali dengan melunasi iuran tertunggak.',
    sumber: 'Peraturan BPJS Kesehatan No. 2 Tahun 2020',
    saran:  ['Berapa iuran BPJS mandiri?', 'Cara bayar tunggakan BPJS?', 'Pindah kelas BPJS bisa?'],
  },
  'Iuran BPJS mandiri kelas 3?': {
    intro: 'Iuran <b>BPJS Mandiri Kelas 3</b> per bulan per orang:',
    steps: [
      'Iuran normal: Rp 42.000 per orang per bulan',
      'Subsidi pemerintah: Rp 7.000 per orang per bulan',
      'Yang dibayar peserta: Rp 35.000 per orang per bulan',
      'Dibayar paling lambat tanggal 10 setiap bulannya',
    ],
    info:   'Terlambat bayar dapat menonaktifkan kepesertaan. Bisa bayar melalui bank, Indomaret, Alfamart, atau aplikasi.',
    sumber: 'Perpres No. 64 Tahun 2020 tentang Jaminan Kesehatan',
    saran:  ['Cara bayar iuran BPJS?', 'Apa beda kelas 1 2 3?', 'Bisa ganti kelas BPJS?'],
  },

  // ── BPJS KETENAGAKERJAAN ───────────────────────────────────────────────────
  'Cara klaim JHT saat resign?': {
    intro: 'Untuk mencairkan <b>Jaminan Hari Tua (JHT)</b> setelah resign, ikuti langkah ini:',
    steps: [
      'Pastikan sudah tidak aktif bekerja minimal 1 bulan sejak tanggal resign',
      'Siapkan dokumen: KTP, Kartu BPJS Ketenagakerjaan, buku tabungan, dan paklaring (surat keterangan kerja)',
      'Daftar antrean online melalui aplikasi JMO (Jamsostek Mobile) atau sso.bpjsketenagakerjaan.go.id',
      'Datang ke kantor BPJS Ketenagakerjaan sesuai jadwal antrean',
      'Isi formulir klaim dan serahkan dokumen ke petugas',
      'Dana JHT cair ke rekening dalam 5–7 hari kerja',
    ],
    info:   'Klaim JHT bisa dilakukan 100% jika sudah tidak bekerja. Pastikan data rekening aktif dan sesuai nama di BPJS.',
    sumber: 'Permenaker No. 4 Tahun 2022 tentang Tata Cara dan Persyaratan Pembayaran Manfaat JHT',
    saran:  ['Cara cek saldo BPJS TK?', 'Apa itu JKK dan JKM?', 'BPJS TK bisa dicairkan sebagian?'],
  },
  'Cara cek saldo BPJS TK?': {
    intro: 'Ada beberapa cara mudah untuk <b>cek saldo BPJS Ketenagakerjaan</b> kamu:',
    steps: [
      'Aplikasi JMO (Jamsostek Mobile) — unduh di Play Store atau App Store',
      'Website sso.bpjsketenagakerjaan.go.id — masuk dengan akun yang sudah terdaftar',
      'WhatsApp BPJS TK — kirim pesan ke 081-28007797',
      'Telepon ke 175 — layanan gratis 24 jam',
      'Datang langsung ke kantor BPJS Ketenagakerjaan terdekat dengan membawa KTP dan kartu peserta',
    ],
    info:   'Saldo JHT terdiri dari iuran kamu dan iuran perusahaan, ditambah hasil pengembangan setiap tahunnya.',
    sumber: 'UU No. 40 Tahun 2004 tentang Sistem Jaminan Sosial Nasional',
    saran:  ['Cara klaim JHT saat resign?', 'Apa itu JKK dan JKM?'],
  },
  'Apa itu JKK dan JKM?': {
    intro: 'BPJS Ketenagakerjaan memiliki <b>4 program perlindungan</b> untuk pekerja:',
    steps: [
      'JHT (Jaminan Hari Tua) — tabungan yang bisa dicairkan saat berhenti kerja atau pensiun',
      'JKK (Jaminan Kecelakaan Kerja) — perlindungan biaya pengobatan jika kecelakaan saat bekerja',
      'JKM (Jaminan Kematian) — santunan untuk ahli waris jika peserta meninggal dunia, senilai Rp 42 juta',
      'JP (Jaminan Pensiun) — manfaat bulanan saat memasuki usia pensiun (57 tahun)',
    ],
    info:   'JKK dan JKM sepenuhnya ditanggung perusahaan. Karyawan tidak perlu membayar iuran untuk dua program ini.',
    sumber: 'UU No. 40 Tahun 2004 tentang Sistem Jaminan Sosial Nasional',
    saran:  ['Cara klaim JHT saat resign?', 'Cara cek saldo BPJS TK?'],
  },

  // ── NIB ────────────────────────────────────────────────────────────────────
  'Bagaimana cara daftar izin usaha NIB?': {
    intro: 'Daftar <b>izin usaha (NIB)</b> secara online — gratis dan cepat:',
    steps: [
      'Buka situs oss.go.id di browser kamu',
      'Daftar atau masuk menggunakan Nomor KTP',
      'Pilih menu Perizinan Berusaha lalu Permohonan Baru',
      'Isi data usaha: nama, jenis usaha, dan alamat',
      'Kirim permohonan — izin usaha terbit otomatis dalam hitungan menit',
      'Unduh dokumen izin usaha dalam format PDF',
    ],
    info:   'Untuk usaha kecil seperti warung, izin terbit otomatis tanpa perlu modal minimum. Berlaku seumur hidup usaha.',
    sumber: 'PP No. 5 Tahun 2021 tentang Penyelenggaraan Perizinan Berusaha',
    saran:  ['Apa manfaat punya izin usaha?', 'NIB bisa untuk pinjaman modal?', 'Cara cek NIB yang sudah dibuat?'],
  },

  // ── SIM ────────────────────────────────────────────────────────────────────
  'Syarat perpanjang SIM A?': {
    intro: 'Untuk <b>perpanjang SIM A</b>, siapkan dokumen ini sebelum ke Satpas:',
    steps: [
      'SIM A lama yang akan diperpanjang — asli dan fotokopi',
      'KTP asli sesuai alamat di SIM — fotokopi 1 lembar',
      'Surat keterangan sehat dari dokter — bisa dari Puskesmas',
      'Datang ke Satpas atau layanan SIM Keliling',
      'Bayar biaya perpanjangan Rp 80.000',
      'SIM baru selesai di hari yang sama',
    ],
    info:   'Perpanjangan bisa dilakukan 90 hari sebelum kedaluwarsa. Tidak perlu ikut ujian lagi.',
    sumber: 'Perpol No. 5 Tahun 2021 tentang Penerbitan dan Penandaan SIM',
    saran:  ['SIM bisa diperpanjang online?', 'SIM mati lebih dari setahun bagaimana?', 'Biaya perpanjang SIM C?'],
  },

  // ── NPWP ───────────────────────────────────────────────────────────────────
  'Cara buat NPWP online?': {
    intro: 'Daftar <b>NPWP</b> sekarang bisa 100% online tanpa ke kantor pajak:',
    steps: [
      'Buka ereg.pajak.go.id atau aplikasi Coretax DJP',
      'Klik Daftar dan isi data diri sesuai KTP',
      'Unggah foto KTP dan dokumen pendukung',
      'Verifikasi melalui email yang dikirim sistem pajak',
      'NPWP digital terbit dalam 1–3 hari kerja',
      'Kartu NPWP fisik dikirim ke alamat rumah kamu',
    ],
    info:   'Karyawan dengan penghasilan di bawah Rp 54 juta per tahun tidak wajib memiliki NPWP.',
    sumber: 'UU No. 28 Tahun 2007 tentang Ketentuan Umum Perpajakan',
    saran:  ['Apa kegunaan NPWP?', 'NPWP hilang bagaimana?', 'Cara lapor SPT tahunan?'],
  },

  // ── SPT PAJAK ──────────────────────────────────────────────────────────────
  'Cara lapor SPT tahunan online?': {
    intro: 'Lapor <b>SPT Tahunan</b> bisa dilakukan secara online melalui e-Filing:',
    steps: [
      'Buka djp.go.id atau aplikasi Coretax DJP, masuk dengan NPWP dan password',
      'Pilih menu Lapor lalu e-Filing',
      'Pilih tahun pajak yang akan dilaporkan',
      'Isi formulir SPT — untuk karyawan biasanya gunakan formulir 1770 S atau 1770 SS',
      'Masukkan data penghasilan dari bukti potong (formulir 1721-A1) yang diberikan kantor',
      'Kirim SPT dan simpan Bukti Penerimaan Elektronik (BPE) sebagai tanda terima',
    ],
    info:   'Batas waktu lapor SPT Tahunan adalah 31 Maret setiap tahunnya untuk wajib pajak orang pribadi. Terlambat lapor dikenakan denda Rp 100.000.',
    sumber: 'UU No. 28 Tahun 2007 tentang Ketentuan Umum Perpajakan',
    saran:  ['SPT nihil itu apa?', 'Cara dapat bukti potong dari kantor?', 'Kena denda pajak bagaimana?'],
  },
  'Deadline lapor SPT kapan?': {
    intro: 'Berikut <b>batas waktu pelaporan SPT</b> yang perlu kamu catat:',
    steps: [
      'SPT Tahunan Orang Pribadi — paling lambat 31 Maret setiap tahunnya',
      'SPT Tahunan Badan/Perusahaan — paling lambat 30 April setiap tahunnya',
      'SPT Masa (bulanan) — paling lambat tanggal 20 bulan berikutnya',
    ],
    info:   'Terlambat lapor SPT Tahunan orang pribadi dikenakan denda Rp 100.000. Lapor tepat waktu meski hasilnya nihil (tidak ada pajak terutang).',
    sumber: 'UU No. 28 Tahun 2007 tentang Ketentuan Umum Perpajakan',
    saran:  ['Cara lapor SPT tahunan online?', 'SPT nihil itu apa?'],
  },
  'SPT nihil itu apa?': {
    intro: '<b>SPT Nihil</b> adalah kondisi di mana pajak yang sudah dibayar sama dengan pajak yang terutang:',
    steps: [
      'Artinya tidak ada kekurangan bayar pajak dan tidak ada kelebihan bayar pajak',
      'Karyawan yang pajaknya sudah dipotong langsung oleh kantor (PPh 21) biasanya SPT-nya nihil',
      'Tetap wajib dilaporkan meski nilainya nihil — jangan diabaikan',
      'Lapor SPT nihil tidak dipungut biaya apapun',
    ],
    info:   'Meskipun SPT kamu nihil, kamu tetap wajib melaporkannya sebelum 31 Maret. Tidak lapor tetap kena denda Rp 100.000.',
    sumber: 'UU No. 28 Tahun 2007 tentang Ketentuan Umum Perpajakan',
    saran:  ['Cara lapor SPT tahunan online?', 'Deadline lapor SPT kapan?'],
  },

  // ── SKCK ───────────────────────────────────────────────────────────────────
  'Syarat buat SKCK?': {
    intro: 'Untuk membuat <b>SKCK (Surat Keterangan Catatan Kepolisian)</b>, siapkan:',
    steps: [
      'Surat pengantar dari RT/RW dan kelurahan setempat',
      'KTP asli dan fotokopi',
      'Kartu Keluarga (KK) fotokopi',
      'Pas foto 4x6 berlatar merah sebanyak 4 lembar',
      'Datang ke Polsek atau Polres sesuai domisili KTP',
      'Isi formulir permohonan dan bayar biaya PNBP Rp 30.000',
      'SKCK selesai di hari yang sama atau 1–2 hari kerja',
    ],
    info:   'SKCK berlaku selama 6 bulan sejak tanggal diterbitkan. Bisa diperpanjang jika belum kedaluwarsa.',
    sumber: 'Perkap No. 18 Tahun 2014 tentang Tata Cara Penerbitan SKCK',
    saran:  ['SKCK berlaku berapa lama?', 'SKCK bisa dibuat online?', 'SKCK untuk apa saja?'],
  },
  'SKCK berlaku berapa lama?': {
    intro: 'Masa berlaku dan perpanjangan <b>SKCK</b>:',
    steps: [
      'SKCK berlaku selama 6 bulan sejak tanggal diterbitkan',
      'Jika SKCK belum kedaluwarsa, bisa diperpanjang di Polsek atau Polres',
      'Perpanjangan hanya memerlukan SKCK lama, KTP, dan pas foto baru',
      'Biaya perpanjangan sama dengan pembuatan baru: Rp 30.000',
      'Jika sudah kedaluwarsa harus membuat SKCK baru dari awal',
    ],
    info:   'Pastikan kamu tahu tanggal kedaluwarsa SKCK sebelum melamar kerja atau mengurus visa agar tidak perlu bolak-balik.',
    sumber: 'Perkap No. 18 Tahun 2014 tentang Tata Cara Penerbitan SKCK',
    saran:  ['Syarat buat SKCK?', 'SKCK bisa dibuat online?'],
  },
  'SKCK bisa dibuat online?': {
    intro: 'Ya, <b>SKCK bisa diajukan secara online</b> melalui portal resmi Polri:',
    steps: [
      'Buka skck.polri.go.id di browser kamu',
      'Daftar akun menggunakan NIK KTP',
      'Isi formulir permohonan SKCK secara online',
      'Unggah dokumen yang diminta: foto, KTP, dan KK',
      'Pilih Polres tujuan pengambilan SKCK',
      'Bayar biaya Rp 30.000 melalui bank atau transfer',
      'Datang ke Polres yang dipilih untuk pengambilan dan verifikasi sidik jari',
    ],
    info:   'Pendaftaran online hanya mempercepat proses administrasi. Kamu tetap harus datang ke Polres untuk pengambilan dan perekaman sidik jari.',
    sumber: 'Perkap No. 18 Tahun 2014 tentang Tata Cara Penerbitan SKCK',
    saran:  ['Syarat buat SKCK?', 'SKCK berlaku berapa lama?'],
  },

  // ── PASSPORT ───────────────────────────────────────────────────────────────
  'Syarat buat passport baru?': {
    intro: 'Untuk membuat <b>Passport baru</b>, siapkan dokumen berikut:',
    steps: [
      'KTP asli dan fotokopi',
      'Kartu Keluarga (KK) fotokopi',
      'Akta Kelahiran atau Ijazah sebagai dokumen pendukung identitas',
      'Daftar antrean online melalui aplikasi M-Paspor atau antrian.imigrasi.go.id',
      'Datang ke kantor Imigrasi sesuai jadwal antrean yang dipilih',
      'Lakukan foto, wawancara singkat, dan perekaman sidik jari',
      'Bayar biaya passport: Rp 350.000 (biasa 48 hal) atau Rp 650.000 (elektronik 48 hal)',
      'Passport selesai dalam 3–4 hari kerja dan bisa diambil atau dikirim ke rumah',
    ],
    info:   'Passport berlaku 10 tahun untuk WNI berusia 17 tahun ke atas. Daftarkan antrean jauh-jauh hari karena kuota terbatas.',
    sumber: 'Permenkumham No. 8 Tahun 2014 tentang Paspor Biasa dan Surat Perjalanan Laksana Paspor',
    saran:  ['Berapa biaya buat passport?', 'Passport bisa diperpanjang online?', 'Passport hilang bagaimana?'],
  },
  'Berapa biaya buat passport?': {
    intro: 'Berikut <b>biaya resmi pembuatan Passport</b> terbaru:',
    steps: [
      'Passport biasa 48 halaman: Rp 350.000',
      'Passport elektronik (e-Passport) 48 halaman: Rp 650.000',
      'Layanan percepatan (selesai di hari yang sama): tambah Rp 1.000.000',
      'Biaya pengiriman ke rumah (opsional): sesuai tarif pos yang berlaku',
    ],
    info:   'Pembayaran dilakukan melalui bank atau transfer setelah mendapat kode billing dari sistem imigrasi. Tidak ada pembayaran tunai di kantor imigrasi.',
    sumber: 'PP No. 28 Tahun 2019 tentang Jenis dan Tarif PNBP Kemenkumham',
    saran:  ['Syarat buat passport baru?', 'Passport bisa diperpanjang online?'],
  },
  'Passport bisa diperpanjang online?': {
    intro: 'Proses perpanjangan <b>Passport</b> bisa dimulai secara online:',
    steps: [
      'Unduh aplikasi M-Paspor di Play Store atau App Store',
      'Daftar dan isi formulir permohonan perpanjangan passport',
      'Pilih kantor imigrasi dan jadwal antrean yang tersedia',
      'Unggah dokumen: passport lama, KTP, dan KK',
      'Datang ke kantor imigrasi sesuai jadwal untuk foto dan verifikasi',
      'Bayar biaya sesuai jenis passport yang dipilih',
      'Passport baru selesai dalam 3–4 hari kerja',
    ],
    info:   'Perpanjangan passport bisa dilakukan kapan saja — tidak perlu menunggu hampir kedaluwarsa. Beberapa negara mensyaratkan passport masih berlaku minimal 6 bulan.',
    sumber: 'Permenkumham No. 8 Tahun 2014 tentang Paspor Biasa',
    saran:  ['Syarat buat passport baru?', 'Berapa biaya buat passport?'],
  },
}

export const FALLBACK_SARAN = [
  'Apa saja syarat membuat e-KTP baru?',
  'Cara klaim JHT saat resign?',
  'Syarat buat SKCK?',
  'Cara lapor SPT tahunan online?',
]