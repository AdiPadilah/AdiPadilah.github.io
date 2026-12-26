(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.PORTFOLIO_DATA = factory();
  }
})(typeof self !== 'undefined' ? self : this, function () {
  var SITE_URL = 'https://adipadilah.github.io';

  var profile = {
    name: 'Adi Padilah A',
    role: 'Game Developer (Unity) & Web Developer (Laravel)',
    school: 'SMKN 1 Padaherang',
    major: 'Pengembangan Perangkat Lunak dan Gim (PPLG)',
    period: '2024 – 2027',
    grade: '88,23 / 100 (Rata-rata Rapor Smt 1–5)',
    location: 'Padaherang, Kab. Pangandaran, Jawa Barat, Indonesia',
    email: 'ppadilah608@gmail.com',
    github: 'https://github.com/AdiPadilah',
    linkedin: 'https://www.linkedin.com/in/adi-padilah-a-543767458',
    siteUrl: SITE_URL
  };

  var projects = [
    {
      id: 'peminjaman-alat-ukk',
      title: 'Aplikasi Peminjaman Alat Laboratorium (Proyek UKK RPL)',
      category: 'web',
      categoryLabel: 'Web App',
      year: '2026',
      image: 'assets/projects/peminjaman-alat-ukk.jpg',
      summary:
        'Sistem manajemen sirkulasi peminjaman dan pengembalian alat laboratorium/bengkel dengan 3 level hak akses (Admin, Petugas, Peminjam), upload foto/kamera bukti kondisi, verifikasi denda, log aktivitas, serta cetak laporan PDF.',
      tags: ['Laravel 12', 'PHP 8.2', 'MySQL', 'Bootstrap 5', 'DomPDF'],
      links: [
        { label: 'Kode GitHub', url: 'https://github.com/AdiPadilah/peminjaman-alat-adi', primary: true }
      ]
    },
    {
      id: 'game-bath',
      title: 'Born After the End (BATH) — Game RPG Petualangan',
      category: 'game',
      categoryLabel: 'Game Unity',
      year: '2026',
      image: 'assets/projects/game-bath.jpg',
      summary:
        'Game RPG petualangan berbasis Unity dengan fitur sistem hero, skill, pertarungan, dan gameplay interaktif. Bertanggung jawab pada pengembangan mekanik permainan, UI, serta logika pemrograman.',
      tags: ['Unity', 'C#', 'Game Mechanics', 'UI Design'],
      links: [
        { label: 'Kode GitHub', url: 'https://github.com/AdiPadilah/Project-Game-BATH', primary: true }
      ]
    },
    {
      id: 'web-kasir-madu-jaya',
      title: 'Web Kasir Toko (Madu Jaya)',
      category: 'web',
      categoryLabel: 'Web App',
      year: '2026',
      image: 'assets/projects/web-kasir-madu-jaya.jpg',
      summary:
        'Aplikasi kasir berbasis web menggunakan Laravel 10 dan MySQL dengan fitur transaksi dan perhitungan otomatis, manajemen produk, stok, pelanggan, kategori, serta laporan penjualan.',
      tags: ['Laravel 10', 'PHP', 'MySQL', 'HTML/CSS'],
      links: [
        { label: 'Kode GitHub', url: 'https://github.com/AdiPadilah/KasirToko', primary: true }
      ]
    },
    {
      id: 'invnadi-inventaris',
      title: 'Invnadi — Sistem Informasi Inventaris Barang',
      category: 'web',
      categoryLabel: 'Web App',
      year: '2026',
      image: 'assets/projects/invnadi-inventaris.jpg',
      summary:
        'Aplikasi inventaris berbasis Laravel dan MySQL dengan dashboard statistik, CRUD barang/kategori/lokasi, pemindaian QR Code detail barang via ponsel tanpa login, Stock Opname, cetak laporan, dan activity log.',
      tags: ['Laravel', 'MySQL', 'QR Code', 'Stock Opname'],
      links: [
        { label: 'Kode GitHub', url: 'https://github.com/AdiPadilah/inventaris', primary: true }
      ]
    },
    {
      id: 'pingpong-game',
      title: 'Pingpong Game — Arcade Unity WebGL',
      category: 'game',
      categoryLabel: 'Game Unity',
      year: '2026',
      image: 'assets/projects/pingpong-game.jpg',
      summary:
        'Game arcade klasik Ping Pong berbasis Unity WebGL dengan tema visual neon modern dan gameplay refleks cepat yang dapat dimainkan langsung melalui browser.',
      tags: ['Unity WebGL', 'C#', 'Arcade 2D'],
      links: [
        { label: 'Mainkan Live', url: 'https://dylaa969.github.io/pingponggame/', primary: true },
        { label: 'Kode GitHub', url: 'https://github.com/AdiPadilah/pingponggame', primary: false }
      ]
    },
    {
      id: 'game-pilah-sampah',
      title: 'Game Pilah Sampah — Edukasi Unity WebGL',
      category: 'game',
      categoryLabel: 'Game Unity',
      year: '2026',
      image: 'assets/projects/game-pilah-sampah.jpg',
      summary:
        'Game edukasi berbasis Unity WebGL untuk melatih kesadaran lingkungan lewat simulasi interaktif menyortir sampah organik dan non-organik langsung di browser.',
      tags: ['Unity WebGL', 'C#', 'Game Edukasi'],
      links: [
        { label: 'Kode GitHub', url: 'https://github.com/AdiPadilah/gamepilahsampah', primary: true }
      ]
    },
    {
      id: 'biodata-siswa',
      title: 'Aplikasi Biodata Siswa (SMKN 1 Padaherang)',
      category: 'uiux',
      categoryLabel: 'Mobile & Data',
      year: '2026',
      image: 'assets/projects/biodata-siswa.jpg',
      summary:
        'Aplikasi manajemen data siswa berbasis mobile dengan fitur CRUD lengkap, pencarian cepat, serta sistem ekspor dan impor data untuk efisiensi administrasi sekolah.',
      tags: ['Mobile UI', 'CRUD', 'Ekspor & Impor Data'],
      links: [
        { label: 'Kode GitHub', url: 'https://github.com/AdiPadilah/Biodata-Sederhana', primary: true }
      ]
    },
    {
      id: 'website-sekolah',
      title: 'Website Sekolah SMKN 1 Padaherang',
      category: 'web',
      categoryLabel: 'Web App',
      year: '2026',
      image: 'assets/projects/website-smkn1-padaherang.jpg',
      summary:
        'Platform informasi sekolah berbasis web yang menyajikan profil sekolah, daftar kompetensi keahlian/jurusan, galeri kegiatan, dan berita terkini bagi publik.',
      tags: ['PHP', 'Laravel', 'HTML', 'CSS', 'JavaScript'],
      links: [
        { label: 'Kode GitHub', url: 'https://github.com/AdiPadilah/WebsiteSekolah', primary: true }
      ]
    },
    {
      id: 'litera-uiux',
      title: 'Prototipe UI/UX Aplikasi Litera',
      category: 'uiux',
      categoryLabel: 'UI/UX Figma',
      year: '2026',
      image: 'assets/projects/litera-figma.jpg',
      summary:
        'Proyek mandiri perancangan wireframe, user flow, dan prototipe interaktif untuk aplikasi baca komik digital "Litera" di Figma dengan fokus pada antarmuka yang intuitif.',
      tags: ['Figma', 'UI/UX Design', 'Wireframing', 'Prototyping'],
      links: [
        {
          label: 'Buka Figma',
          url: 'https://www.figma.com/design/3Lle5dg2zPWZIkQkSWTleo/Untitled?node-id=0-1&p=f&t=hpqPT2BWesyTpZeV-0',
          primary: true
        }
      ]
    },
    {
      id: 'game-animals',
      title: 'Game Animals — Game Edukasi Unity WebGL',
      category: 'game',
      categoryLabel: 'Game Unity',
      year: '2025',
      image: 'assets/projects/game-animals.jpg',
      summary:
        'Game edukasi interaktif bertema pengenalan hewan yang dibangun dengan Unity dan diekspor ke WebGL agar berjalan ringan di browser.',
      tags: ['Unity', 'Unity WebGL', 'C#'],
      links: [
        { label: 'Kode GitHub', url: 'https://github.com/AdiPadilah/Game-Animals', primary: true }
      ]
    }
  ];

  var certificates = [
    {
      slug: 'fospan-2026',
      title: 'Peraih Medali Emas — Bidang Pendidikan Pancasila (Predikat A+)',
      shortTitle: 'Medali Emas FOSPAN 2026 (Predikat A+)',
      issuer: 'Braindicator Indonesia',
      category: 'award',
      categoryLabel: 'Penghargaan Nasional',
      isGold: true,
      issueDate: '5 April 2026',
      expiryDate: 'Tidak kedaluwarsa',
      credentialId: '2486038/P/BI/FOSPAN/IV/2026',
      image: 'assets/cert/piagam-fospan-2026.jpg',
      officialUrl: 'https://cbt.pusatprestasi.id/#piaghappyVXRDeCtHaHZSbFJFREpLSy9Da0Vldz09',
      description:
        'Meraih Medali Emas dengan predikat A+ pada kompetisi tingkat nasional FOSPAN (Festival Olimpiade Sains dan Prestasi Akademik Nasional) 2026 jenjang SMA/MA/SMK di Jawa Tengah. Terdaftar Kemenkumham No. AHU-0047631-AH.01.14. Tahun 2020.',
      details: []
    },
    {
      slug: 'junior-software-engineer',
      title: 'Sertifikat Industri — Uji Kompetensi Junior Software Engineer (Kompeten)',
      shortTitle: 'Sertifikat Industri: Junior Software Engineer',
      issuer: 'Dicoding Indonesia',
      category: 'industry',
      categoryLabel: 'Sertifikat Industri',
      isGold: false,
      issueDate: '20 Oktober 2026',
      expiryDate: '20 Oktober 2029 (Berlaku 3 Tahun)',
      credentialId: 'DCD-SMK/2026/X/107',
      image: 'assets/cert/dicoding-junior-software-engineer.jpg',
      officialUrl: '',
      description:
        'Lulus Uji Kompetensi pada Kompetensi Keahlian Junior Software Engineer pada judul penugasan "Mengenal, Memahami, dan Menelaah Dasar-Dasar Pemrograman Berstandar Industri" dengan predikat Kompeten (nomor NISN disamarkan pada gambar publik untuk menjaga privasi).',
      details: [
        'J.620100.001.01 — Menganalisis Tools (SKKNI Bidang Programmer)',
        'J.620100.026.01 — Menggunakan Source Code Versioning (SKKNI Bidang Programmer)',
        'J.620100.011.01 — Melakukan Instalasi Software Tools Pemrograman',
        'J.620100.023.02 — Membuat Dokumen Kode Program'
      ]
    },
    {
      slug: 'paham-ai',
      title: 'Program Paham AI · Literasi Kecerdasan Artifisial untuk Pelajar (Nilai 95)',
      shortTitle: 'Program Paham AI · Literasi AI (Nilai: 95)',
      issuer: 'Senopati Academy · Polri · Kemendikdasmen',
      category: 'ai',
      categoryLabel: 'AI & Literasi Digital',
      isGold: false,
      issueDate: '13 Agustus 2026',
      expiryDate: 'Tidak kedaluwarsa',
      credentialId: 'SENPAH-F38IV9',
      image: 'assets/cert/senopati-paham-ai.jpg',
      officialUrl: 'https://senopatiacademy.id/verify/SENPAH-F38IV9',
      description:
        'Sertifikat Kompetensi Program Paham AI yang diselenggarakan oleh Senopati Academy bersama Kepolisian Negara Republik Indonesia (Kadiv TIK Polri) dan Kemendikdasmen (Dirjen Pendidikan Menengah & Khusus), dengan nilai akhir 95.',
      details: [
        'Dasar kerja AI, machine learning & deep learning',
        'Menyusun prompt efektif dengan kerangka K-I-F-C',
        'Etika dan tanggung jawab penggunaan AI (BIJAK)',
        'Verifikasi informasi & deteksi hoaks/deepfake (5C)',
        'Pemanfaatan AI untuk belajar secara produktif'
      ]
    },
    {
      slug: 'dicoding-generative-ai',
      title: 'Belajar Penggunaan Generative AI',
      shortTitle: 'Belajar Penggunaan Generative AI',
      issuer: 'Dicoding Indonesia',
      category: 'ai',
      categoryLabel: 'AI & Literasi Digital',
      isGold: false,
      issueDate: '31 Mei 2026',
      expiryDate: '31 Mei 2029',
      credentialId: '1OP8RE03LZQK',
      image: 'assets/cert/dicoding-generative-ai.jpg',
      officialUrl: 'https://www.dicoding.com/certificates/1OP8RE03LZQK',
      description:
        'Sertifikat kompetensi kelulusan kelas Belajar Penggunaan Generative AI di Dicoding Academy, membahas pemanfaatan AI generatif secara efektif dan bertanggung jawab.',
      details: []
    },
    {
      slug: 'dicoding-dasar-pemrograman-web',
      title: 'Belajar Dasar Pemrograman Web',
      shortTitle: 'Belajar Dasar Pemrograman Web',
      issuer: 'Dicoding Indonesia',
      category: 'programming',
      categoryLabel: 'Pemrograman & Engineering',
      isGold: false,
      issueDate: '03 Mei 2026',
      expiryDate: '03 Mei 2029',
      credentialId: '1OP8RE0KLZQK',
      image: 'assets/cert/dicoding-dasar-pemrograman-web.jpg',
      officialUrl: 'https://www.dicoding.com/certificates/1OP8RE0KLZQK',
      description:
        'Sertifikat kompetensi kelulusan kelas Belajar Dasar Pemrograman Web di Dicoding Academy (HTML semantik, CSS layouting & Flexbox, serta responsivitas web).',
      details: []
    },
    {
      slug: 'dicoding-prinsip-solid',
      title: 'Belajar Prinsip Pemrograman SOLID',
      shortTitle: 'Belajar Prinsip Pemrograman SOLID',
      issuer: 'Dicoding Indonesia',
      category: 'programming',
      categoryLabel: 'Pemrograman & Engineering',
      isGold: false,
      issueDate: '02 April 2026',
      expiryDate: '02 April 2029',
      credentialId: '53XE1GN8KZRN',
      image: 'assets/cert/dicoding-prinsip-solid.jpg',
      officialUrl: 'https://www.dicoding.com/certificates/53XE1GN8KZRN',
      description:
        'Sertifikat kompetensi kelulusan kelas Belajar Prinsip Pemrograman SOLID di Dicoding Academy (prinsip OOP, Single Responsibility, Open-Closed, Liskov, Interface Segregation, Dependency Inversion).',
      details: []
    },
    {
      slug: 'dicoding-pemrograman-java',
      title: 'Memulai Pemrograman Dengan Java',
      shortTitle: 'Memulai Pemrograman Dengan Java',
      issuer: 'Dicoding Indonesia',
      category: 'programming',
      categoryLabel: 'Pemrograman & Engineering',
      isGold: false,
      issueDate: '31 Maret 2026',
      expiryDate: '31 Maret 2029',
      credentialId: '98XW0JG99XM3',
      image: 'assets/cert/dicoding-pemrograman-java.jpg',
      officialUrl: 'https://www.dicoding.com/certificates/98XW0JG99XM3',
      description:
        'Sertifikat kompetensi kelulusan kelas Memulai Pemrograman Dengan Java di Dicoding Academy.',
      details: []
    },
    {
      slug: 'dicoding-manajemen-proyek',
      title: 'Belajar Dasar Manajemen Proyek',
      shortTitle: 'Belajar Dasar Manajemen Proyek',
      issuer: 'Dicoding Indonesia',
      category: 'programming',
      categoryLabel: 'Pemrograman & Engineering',
      isGold: false,
      issueDate: '30 Maret 2026',
      expiryDate: '30 Maret 2029',
      credentialId: '2VX30EJQJXYQ',
      image: 'assets/cert/dicoding-manajemen-proyek.jpg',
      officialUrl: 'https://www.dicoding.com/certificates/2VX30EJQJXYQ',
      description:
        'Sertifikat kompetensi kelulusan kelas Belajar Dasar Manajemen Proyek di Dicoding Academy.',
      details: []
    },
    {
      slug: 'dicoding-pemrograman-c',
      title: 'Memulai Pemrograman Dengan C',
      shortTitle: 'Memulai Pemrograman Dengan C',
      issuer: 'Dicoding Indonesia',
      category: 'programming',
      categoryLabel: 'Pemrograman & Engineering',
      isGold: false,
      issueDate: '30 Maret 2026',
      expiryDate: '30 Maret 2029',
      credentialId: 'KEXLQLO2WPG2',
      image: 'assets/cert/dicoding-pemrograman-c.jpg',
      officialUrl: 'https://www.dicoding.com/certificates/KEXLQLO2WPG2',
      description:
        'Sertifikat kompetensi kelulusan kelas Memulai Pemrograman Dengan C di Dicoding Academy.',
      details: []
    },
    {
      slug: 'dicoding-pemrograman-haskell',
      title: 'Memulai Pemrograman dengan Haskell',
      shortTitle: 'Memulai Pemrograman dengan Haskell',
      issuer: 'Dicoding Indonesia',
      category: 'programming',
      categoryLabel: 'Pemrograman & Engineering',
      isGold: false,
      issueDate: '30 Maret 2026',
      expiryDate: '30 Maret 2029',
      credentialId: '1RXYW050QZVM',
      image: 'assets/cert/dicoding-pemrograman-haskell.jpg',
      officialUrl: 'https://www.dicoding.com/certificates/1RXYW050QZVM',
      description:
        'Sertifikat kompetensi kelulusan kelas Memulai Pemrograman dengan Haskell (pemrograman fungsional) di Dicoding Academy.',
      details: []
    }
  ];

  return {
    profile: profile,
    projects: projects,
    certificates: certificates
  };
});
