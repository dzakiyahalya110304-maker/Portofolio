import { AccentColorKey, PortfolioData } from '../types/portfolio';

export const ACCENT_PALETTES: Record<
  AccentColorKey,
  {
    name: string;
    hex: string;
    hoverHex: string;
    textOnAccent: string;
    softBgClass: string;
    textClass: string;
    borderClass: string;
    ringClass: string;
  }
> = {
  ochre: {
    name: 'Emas & Navy',
    hex: '#B45309',
    hoverHex: '#92400E',
    textOnAccent: '#FFFFFF',
    softBgClass: 'bg-amber-700/10 dark:bg-amber-500/15',
    textClass: 'text-amber-700 dark:text-amber-400',
    borderClass: 'border-amber-700 dark:border-amber-400',
    ringClass: 'focus-visible:ring-amber-700',
  },
  cobalt: {
    name: 'Kobalt',
    hex: '#1E3A8A',
    hoverHex: '#172554',
    textOnAccent: '#FFFFFF',
    softBgClass: 'bg-blue-900/10 dark:bg-blue-500/15',
    textClass: 'text-blue-800 dark:text-blue-400',
    borderClass: 'border-blue-800 dark:border-blue-400',
    ringClass: 'focus-visible:ring-blue-800',
  },
  cinnabar: {
    name: 'Sinabar',
    hex: '#BE123C',
    hoverHex: '#9F1239',
    textOnAccent: '#FFFFFF',
    softBgClass: 'bg-rose-700/10 dark:bg-rose-500/15',
    textClass: 'text-rose-700 dark:text-rose-400',
    borderClass: 'border-rose-700 dark:border-rose-400',
    ringClass: 'focus-visible:ring-rose-700',
  },
  emerald: {
    name: 'Zamrud',
    hex: '#047857',
    hoverHex: '#065F46',
    textOnAccent: '#FFFFFF',
    softBgClass: 'bg-emerald-700/10 dark:bg-emerald-500/15',
    textClass: 'text-emerald-700 dark:text-emerald-400',
    borderClass: 'border-emerald-700 dark:border-emerald-400',
    ringClass: 'focus-visible:ring-emerald-700',
  },
};

export const PRESET_PORTFOLIO_IMAGES = [
  {
    label: 'Kueri BigQuery SQL (Bawaan)',
    url: '/assets/dzakiyah/bigquery-proof.webp',
  },
  {
    label: 'Regresi Data Panel Stata 17 (Bawaan)',
    url: '/assets/dzakiyah/stata-proof.webp',
  },
  {
    label: 'Google Sites Katalog UMKM (Bawaan)',
    url: '/assets/dzakiyah/googlesites-proof.webp',
  },
];

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    brandName: 'Dzakiyah.',
    fullName: 'Dzakiyah Alya Huwaida',
    role: 'Data Analyst · Pembangunan Ekonomi Kewilayahan (UGM)',
    tagline: 'Terus Belajar, Berkembang, dan Memberi Dampak.',
    location: 'Pati, Jawa Tengah, Indonesia',
    relocationNote: 'Bersedia ditempatkan di seluruh wilayah Indonesia.',
    heroKicker: 'PORTOFOLIO',
    headline: 'DZAKIYAH ALYA HUWAIDA',
    bio: 'Saya Dzakiyah Alya Huwaida, lulusan program Sarjana Terapan Pembangunan Ekonomi Kewilayahan Universitas Gadjah Mada dengan IPK 3,58/4,00. Saya memiliki pengalaman magang perencanaan di tiga instansi perencanaan pembangunan daerah serta telah mengikuti pelatihan analisis data bersertifikat.',
    aboutHeading: 'Menghubungkan Analisis Kuantitatif dengan Pembangunan Wilayah',
    aboutParagraphs: [
      'Saya merupakan lulusan Sarjana Terapan (D4) bidang Pembangunan Ekonomi Kewilayahan dari Universitas Gadjah Mada dengan IPK 3,58 / 4,00. Latar belakang akademik dan pengalaman lapangan membekali saya dalam mengumpulkan, membersihkan, memetakan, serta menganalisis data. Hasil analisis saya sajikan melalui laporan yang terstruktur dan visualisasi yang mudah dipahami.',
      'Selama menjalani magang di Badan Perencanaan Pembangunan Daerah Provinsi Jawa Tengah (BAPPEDA), Badan Perencanaan Pembangunan Daerah Kota Yogyakarta (BAPPEDA), dan Badan Perencanaan Pembangunan, Riset, dan Inovasi Daerah Kabupaten Pati (BAPPERIDA), saya terlibat dalam pengolahan data PDRB dan indikator makroekonomi, pemetaan wilayah untuk penanggulangan kemiskinan, pengelompokan usulan Musrenbang/Pokir, pelaksanaan survei lapangan, serta diskusi bersama pemangku kepentingan.',
      'Selain menggunakan perangkat seperti BigQuery, Stata, Google Sites, EViews, SPSS, Power BI, Looker Studio, Excel, dan ArcGIS, saya memiliki rasa ingin tahu yang tinggi, teliti, serta mampu berkomunikasi dan bekerja sama dalam tim. Saya juga terbuka untuk bekerja di berbagai wilayah Indonesia.',
    ],
    heroImage: '',
    heroImageCaption: 'Dzakiyah Alya Huwaida · Data Analyst & Ekonomi Kewilayahan',
    heroImageFit: 'cover',
    ctaLabel: 'Jelajahi Portofolio Proyek',
    socials: {
      email: 'dzakiyahalya110304@gmail.com',
      phone: '+62 881-0829-51169',
      linkedin: 'https://www.linkedin.com/in/dzakiyah-alya-huwaida/',
      website: '',
      github: '',
      instagram: '',
    },
  },
  stats: [
    {
      id: 'stat-1',
      value: '3,58 / 4,00',
      label: 'IPK · UGM (D4)',
      context: 'Pembangunan Ekonomi Kewilayahan',
    },
    {
      id: 'stat-2',
      value: '3 Instansi',
      label: 'Pengalaman Magang',
      context: 'Perencanaan pembangunan daerah',
    },
    {
      id: 'stat-3',
      value: 'TÜV',
      label: 'Sertifikasi Data (2026)',
      context: 'Fundamental Data Analytics',
    },
    {
      id: 'stat-4',
      value: 'Seluruh Indonesia',
      label: 'Kesiapan Penempatan',
      context: 'Bersedia ditempatkan & relokasi',
    },
  ],
  education: [
    {
      id: 'edu-1',
      institution: 'Universitas Gadjah Mada',
      degree: 'Sarjana Terapan Pembangunan Ekonomi Kewilayahan',
      period: '2022 – 2026',
      scoreLabel: 'IPK: 3,58 / 4,00',
    },
    {
      id: 'edu-2',
      institution: 'SMA Negeri 2 Pati',
      degree: 'Ilmu Pengetahuan Sosial',
      period: '2019 – 2022',
      scoreLabel: 'Nilai Akhir: 90,06',
    },
  ],
  experiences: [
    {
      id: 'exp-1',
      kind: 'Magang',
      period: 'Sep – Des 2025',
      role: 'Peserta Magang Perencanaan dan Pembangunan Ekonomi Daerah',
      organization: 'BAPPEDA Provinsi Jawa Tengah',
      location: 'Semarang',
      bullets: [
        'Menyusun dan memperbarui Matriks Percepatan Pertumbuhan Ekonomi sebagai acuan Organisasi Perangkat Daerah (OPD) Provinsi Jawa Tengah dalam percepatan pertumbuhan ekonomi.',
        'Mengompilasi data investasi daerah, pertumbuhan ekonomi, dan indikator pembangunan untuk mendukung proses perencanaan.',
        'Mendukung kajian pariwisata berkelanjutan melalui pengumpulan data, analisis potensi, dan dokumentasi kegiatan.',
        'Menyiapkan bahan diskusi serta mendokumentasikan rapat koordinasi dan diskusi kelompok terarah (FGD).',
      ],
      tags: ['PDRB & Ekonomi Makro', 'Diskusi Kelompok & Kebijakan'],
      photoUrl: '',
      photoCaption: '',
    },
    {
      id: 'exp-2',
      kind: 'Magang',
      period: 'Feb – Mei 2025',
      role: 'Peserta Magang Perencanaan dan Pembangunan Ekonomi Daerah',
      organization: 'BAPPEDA Kota Yogyakarta',
      location: 'Yogyakarta',
      bullets: [
        'Mendukung penyusunan Rencana Penanggulangan Kemiskinan Daerah (RPKD) melalui pengumpulan, pemutakhiran, pengolahan, dan pemetaan data sosial ekonomi serta prioritas wilayah.',
        'Memetakan usulan Musrenbang dan Pokok-Pokok Pikiran (Pokir) berdasarkan jenis usulan dan sumber pendanaan sebagai bahan perencanaan program.',
        'Melakukan wawancara untuk inisiatif Layanan Lansia Terintegrasi dan survei Kampung Tematik Suryatmajan yang mencakup UMKM, demografi, lingkungan, serta aspek sosial budaya.',
      ],
      tags: ['Pemetaan Kemiskinan', 'Musrenbang & Pokir', 'Survei Lapangan'],
      photoUrl: '',
      photoCaption: '',
    },
    {
      id: 'exp-3',
      kind: 'Magang',
      period: 'Jan 2025',
      role: 'Peserta Magang Perencanaan dan Pembangunan Ekonomi Daerah',
      organization: 'BAPPERIDA Kabupaten Pati',
      location: 'Pati',
      bullets: [
        'Mengolah dan memasukkan data perencanaan daerah menggunakan Microsoft Excel serta menyiapkan informasi pendukung untuk analisis.',
        'Menata dan mengarsipkan dokumen secara sistematis serta berkoordinasi dengan tim terkait pengembangan sektor pertanian di Kabupaten Pati.',
      ],
      tags: ['Microsoft Excel', 'Data Pertanian', 'Pengelolaan Dokumen'],
      photoUrl: '',
      photoCaption: '',
    },
    {
      id: 'exp-4',
      kind: 'Proyek Penelitian',
      period: 'Apr – Mei 2025',
      role: 'Kampung Tematik: “Satu Desa, Satu Potensi Unggulan”',
      organization: 'UGM & BAPPEDA Kota Yogyakarta',
      location: 'Yogyakarta',
      bullets: [
        'Berkontribusi dalam penyusunan laporan penelitian kampung tematik bersama UGM dan BAPPEDA Kota Yogyakarta.',
        'Mengidentifikasi dan mengelompokkan potensi serta tantangan lokal dari aspek ekonomi, sosial budaya, infrastruktur, dan lingkungan.',
        'Mengidentifikasi aset utama masyarakat sebagai dasar perancangan program, penguatan identitas lokal, dan penyusunan rekomendasi pemberdayaan masyarakat.',
      ],
      tags: ['Publikasi Penelitian', 'Identitas Wilayah'],
      photoUrl: '',
      photoCaption: '',
    },
    {
      id: 'exp-5',
      kind: 'Proyek Lapangan',
      period: 'Jun 2024',
      role: 'Analisis Isu Sosial — Kunjungan Lapangan',
      organization: 'Desa Panggungharjo',
      location: 'Bantul',
      bullets: [
        'Menganalisis kondisi dan tantangan pembangunan sosial di bidang pendidikan, kesehatan, budaya, serta isu sosial lainnya untuk mengidentifikasi kebutuhan masyarakat.',
        'Menyusun rekomendasi program pemberdayaan masyarakat berdasarkan hasil analisis isu sosial.',
      ],
      tags: ['Analisis Sosial', 'Pemberdayaan Masyarakat'],
      photoUrl: '',
      photoCaption: '',
    },
    {
      id: 'exp-6',
      kind: 'Organisasi',
      period: 'Okt – Nov 2023',
      role: 'Anggota Divisi Keamanan E-Sports',
      organization: 'PORSENIGAMA 2023 · Universitas Gadjah Mada',
      location: 'Yogyakarta',
      bullets: [
        'Menjaga keamanan, ketertiban, dan kondusivitas selama pelaksanaan pertandingan E-Sports.',
        'Memantau akses peserta dan panitia serta berkoordinasi dengan divisi lain agar kegiatan berjalan lancar.',
      ],
      tags: ['Kerja Sama Tim', 'Operasional Acara'],
      photoUrl: '',
      photoCaption: '',
    },
  ],
  projects: [
    {
      id: 'proof-bigquery',
      badge: '01 · BigQuery',
      title: 'Penggunaan Kueri SQL BigQuery dan Pengolahan Data',
      category: 'SQL & BigQuery',
      year: '2025',
      summary:
        'Menggunakan SQL di Google BigQuery untuk mengelompokkan penjualan berdasarkan nama produk dan menghitung jumlah keseluruhan dengan fungsi SUM() serta klausa GROUP BY.',
      description:
        'Kueri mengelompokkan catatan penjualan berdasarkan nama produk dan menggunakan fungsi SUM(quantity) untuk menghitung total unit terjual per produk. Hasil mencakup 32 jenis pizza dan diurutkan dari total kuantitas tertinggi ke terendah.',
      bullets: [
        'Menggunakan SUM(A.quantity) untuk menjumlahkan kuantitas penjualan tiap nama pizza.',
        'Menggunakan GROUP BY A.pizza_name untuk menghasilkan satu total agregasi per jenis pizza.',
        'The Classic Deluxe Pizza menempati peringkat pertama dengan 2.453 unit, diikuti Barbecue Chicken (2.432) dan Hawaiian (2.422).',
      ],
      tools: ['BigQuery', 'SQL', 'Persiapan Data'],
      imageUrl: '/assets/dzakiyah/bigquery-proof.webp',
      imageFit: 'contain',
      fallbackKind: 'bigquery',
      fileHint: 'Tangkapan layar hasil eksekusi kueri Google BigQuery yang disertakan dalam portofolio.',
      liveUrl: '',
      featured: false,
    },
    {
      id: 'proof-stata',
      badge: '02 · Stata 17',
      title: 'Analisis Regresi Data Panel Menggunakan Stata 17',
      category: 'Ekonometrika',
      year: '2025',
      summary:
        'Menganalisis data panel dengan membandingkan model PLS, Efek Tetap, dan Efek Acak, dilanjutkan pengujian asumsi klasik serta estimasi robust dan GLS.',
      description:
        'Membandingkan model Kuadrat Terkecil Gabungan (PLS), Efek Tetap (FE), dan Efek Acak (RE) pada analisis data panel. Berdasarkan Uji Chow (nilai probabilitas 0,00) dan Uji Hausman (nilai probabilitas 0,02), model Efek Tetap dipilih sebagai model yang paling sesuai.',
      bullets: [
        'Membandingkan model PLS, Efek Tetap, dan Efek Acak; Uji Chow dan Uji Hausman menunjukkan model Efek Tetap paling sesuai.',
        'Melakukan pengujian asumsi klasik meliputi uji normalitas, multikolinearitas, heteroskedastisitas, dan autokorelasi.',
        'Melanjutkan estimasi dengan metode robust dan GLS untuk menangani permasalahan pada model.',
      ],
      tools: ['Stata 17', 'Ekonometrika', 'Regresi Data Panel'],
      imageUrl: '/assets/dzakiyah/stata-proof.webp',
      imageFit: 'contain',
      fallbackKind: 'stata',
      fileHint: 'Tangkapan layar hasil pengolahan data dan pemilihan model regresi panel menggunakan Stata 17.',
      liveUrl: '',
      featured: false,
    },
    {
      id: 'proof-googlesites',
      badge: '03 · Google Sites',
      title: 'Google Sites – Katalog UMKM Dusun Padukan',
      category: 'Visualisasi & Web',
      year: '2025',
      summary:
        'Membuat situs web menggunakan Google Sites sebagai katalog daring UMKM di Dusun Padukan untuk memperkenalkan produk usaha masyarakat setempat.',
      description:
        'Mengembangkan situs web Google Sites untuk memperkenalkan Katalog UMKM Dusun Padukan. Halaman beranda memuat pesan penyambutan, identitas direktori, serta navigasi langsung menuju daftar UMKM setempat.',
      bullets: [
        'Merancang halaman beranda untuk memperkenalkan Katalog UMKM Dusun Padukan.',
        'Menyediakan navigasi terstruktur menuju halaman Katalog UMKM.',
        'Menyajikan informasi secara visual guna membantu pengunjung mengenal dan mendukung pelaku UMKM lokal.',
      ],
      tools: ['Google Sites', 'Penyajian Cerita Data'],
      imageUrl: '/assets/dzakiyah/googlesites-proof.webp',
      imageFit: 'cover',
      fallbackKind: 'googlesites',
      fileHint: 'Tangkapan layar situs web Katalog UMKM Dusun Padukan pada Google Sites.',
      liveUrl: '',
      featured: false,
    },
    {
      id: 'proof-eviews',
      badge: '04 · EViews 13',
      title: 'Estimasi Runtun Waktu Indikator Makroekonomi dan PDRB Menggunakan EViews 13',
      category: 'Ekonometrika',
      year: '2025',
      summary:
        'Melakukan estimasi ekonometrika runtun waktu dan pemodelan indikator makroekonomi menggunakan EViews 13 untuk menganalisis hubungan investasi, inflasi, dan pertumbuhan ekonomi daerah.',
      description:
        'Menganalisis variabel makroekonomi runtun waktu—meliputi pertumbuhan PDRB, investasi, dan inflasi—menggunakan EViews 13 untuk mendukung evaluasi serta proyeksi ekonomi wilayah.',
      bullets: [
        'Melakukan uji stasioneritas, pemilihan panjang lag optimal, dan estimasi persamaan metode kuadrat terkecil.',
        'Mengevaluasi Adjusted R-squared, statistik Durbin-Watson, dan diagnostik residual.',
        'Menyusun ringkasan temuan empiris menjadi catatan analisis pertumbuhan ekonomi daerah.',
      ],
      tools: ['EViews 13', 'Runtun Waktu', 'Makroekonomi'],
      imageUrl: '',
      imageFit: 'contain',
      fallbackKind: 'eviews',
      fileHint: 'Belum ada tangkapan layar EViews yang diunggah. Masuk ke Mode Edit untuk menambahkan foto hasil EViews.',
      liveUrl: '',
      featured: false,
    },
    {
      id: 'proof-arcgis',
      badge: '05 · ArcGIS',
      title: 'Peta Curah Hujan Malang Tahun 2025 Menggunakan ArcGIS',
      category: 'Pemetaan Spasial',
      year: '2025',
      summary:
        'Menyusun peta tematik curah hujan Malang tahun 2025 berskala 1:89.401 menggunakan ArcGIS untuk memetakan sebaran intensitas curah hujan per desa/kelurahan ke dalam empat kelas.',
      description:
        'Mengolah data spasial dan atribut batas administrasi desa/kelurahan untuk menghasilkan Peta Curah Hujan Malang Tahun 2025 pada skala 1:89.401 menggunakan ArcGIS. Peta mengklasifikasikan curah hujan menjadi Sangat Rendah, Rendah, Tinggi, dan Sangat Tinggi guna memudahkan identifikasi variasi kondisi iklim antarwilayah.',
      bullets: [
        'Mengklasifikasikan tingkat curah hujan ke dalam empat kelas (Sangat Rendah, Rendah, Tinggi, dan Sangat Tinggi) berdasarkan batas desa/kelurahan.',
        'Melengkapi tata letak kartografi pada skala 1:89.401 dengan grid koordinat geografis, skala batang, arah mata angin, legenda, dan peta sisipan.',
        'Menunjukkan sebaran intensitas curah hujan yang lebih tinggi di bagian barat serta timur laut dan cenderung rendah di wilayah selatan.',
      ],
      tools: ['ArcGIS', 'Pemetaan Tematik', 'Analisis Spasial'],
      imageUrl: '/assets/aistudio/PETA_CURAH_HUJAN_MALANG_2025_e741d716.jpg',
      imageFit: 'contain',
      fallbackKind: 'generic',
      fileHint: 'Peta Curah Hujan Malang Tahun 2025 hasil olahan ArcGIS pada skala 1:89.401.',
      liveUrl: '',
      featured: false,
    },
    {
      id: 'proof-spss',
      badge: '06 · SPSS',
      title: 'Analisis Regresi Linear Berganda Harga Saham Menggunakan SPSS',
      category: 'Statistik & SPSS',
      year: '2025',
      summary:
        'Menguji pengaruh ROA (X1), ROE (X2), dan PER (X3) terhadap Harga Saham (Y) menggunakan SPSS, dengan hasil ROA dan PER berpengaruh positif signifikan serta model bebas multikolinearitas.',
      description:
        'Melakukan analisis regresi linear berganda menggunakan SPSS untuk mengevaluasi pengaruh rasio keuangan ROA (X1), ROE (X2), dan PER (X3) terhadap Harga Saham (Y). Persamaan regresi yang terbentuk adalah Y = -7026,584 + 2812,565 X1 + 77,417 X2 + 391,547 X3, dengan pengujian signifikansi parsial (uji t) dan uji asumsi multikolinearitas (Tolerance & VIF).',
      bullets: [
        'ROA (X1) berpengaruh positif dan signifikan terhadap Harga Saham (t = 3,054; Sig. = 0,005 < 0,05) serta menjadi prediktor terkuat (Beta = 0,614).',
        'PER (X3) berpengaruh positif dan signifikan terhadap Harga Saham (t = 4,137; Sig. = 0,000 < 0,05), sedangkan ROE (X2) tidak signifikan secara parsial (Sig. = 0,531 > 0,05).',
        'Uji multikolinearitas menunjukkan seluruh variabel memiliki Tolerance > 0,10 (0,191; 0,195; 0,949) dan VIF < 10 (5,246; 5,141; 1,053), menandakan model bebas multikolinearitas.',
      ],
      tools: ['IBM SPSS', 'Regresi Linear Berganda', 'Uji Multikolinearitas'],
      imageUrl: '/assets/aistudio/image_405f0985.png',
      imageFit: 'contain',
      fallbackKind: 'generic',
      fileHint: 'Tabel output Coefficients regresi linear berganda pada IBM SPSS (variabel dependen: Harga Saham).',
      liveUrl: '',
      featured: false,
    },
  ],
  gallery: [],
  skillGroups: [
    {
      id: 'sg-1',
      title: 'Analisis Data, Statistik & Ekonometrika',
      items: [
        'SQL (BigQuery)',
        'Stata 17',
        'IBM SPSS Statistics 20',
        'EViews 13',
        'Pembersihan Data',
        'Analisis Data',
        'Analisis Regresi',
        'Penelitian Kuantitatif & Kualitatif',
        'Pengantar Fundamental Analisis Data',
        'Persiapan Data',
        'Penerapan Analisis Data',
        'Komunikasi Data & Pengantar Analisis Lanjutan',
      ],
    },
    {
      id: 'sg-2',
      title: 'Visualisasi Data, Kecerdasan Bisnis & Spasial',
      items: [
        'Microsoft Power BI',
        'Google Looker Studio',
        'Google Sites',
        'ArcGIS',
        'Microsoft Excel & Spreadsheet',
        'Microsoft Office & Google Docs',
      ],
    },
    {
      id: 'sg-3',
      title: 'Kompetensi Profesional & Interpersonal',
      items: [
        'Perencanaan Pembangunan Daerah',
        'Survei & Wawancara Lapangan',
        'Visualisasi Informasi',
        'Komunikasi Pemangku Kepentingan',
        'Koordinasi Tim',
        'Pemecahan Masalah',
        'Ketelitian',
        'Disiplin & Manajemen Waktu',
        'Kemauan untuk Belajar',
      ],
    },
  ],
  skillHighlight: {
    badge: '',
    title: '',
    description: '',
  },
  certifications: [
    {
      id: 'cert-1',
      title: 'Fundamental Data Analytics',
      year: '2026',
      issuer: 'TÜV Rheinland Indonesia',
      description:
        'Persiapan data, penerapan analisis data, komunikasi data, dan konsep dasar analitis.',
    },
    {
      id: 'cert-2',
      title: 'Microsoft Excel Work Competency',
      year: '2023',
      issuer: 'LKP EMC Informatika',
      description:
        'SUM, AVERAGE, IF, COUNT, MAX, MIN, VLOOKUP/XLOOKUP, SUMIFS, COUNTIFS, Sort & Filter, Pivot Table.',
    },
    {
      id: 'cert-3',
      title: 'Basic Accounting Competency',
      year: '2023',
      issuer: 'LKP EMC Informatika',
      description:
        'Debit dan kredit, jurnal umum, buku besar, neraca saldo, laporan laba rugi, neraca, dan pencatatan transaksi.',
    },
  ],
  theme: {
    mode: 'light',
    accent: 'ochre',
  },
};
