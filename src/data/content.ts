import type {
  ArrivalTime,
  BookingStep,
  HighlightItem,
  LocationType,
  RegionArticle,
  ServiceItem,
  TrustPillar,
} from '../types';

export const BUSINESS = {
  name: 'Yuzhu massage',
  headerName: 'Yuzhu massage',
  domain: 'www.yuzhumassage.my.id',
  canonicalUrl: 'https://www.yuzhumassage.my.id/',
  whatsappDisplay: '081401610376',
  whatsappInternational: '6281401610376',
  hoursLabel: 'Buka Setiap Hari · 24 Jam',
  coverageLabel: 'Seluruh Wilayah DKI Jakarta',
  heroImageUrl: './src/assets/images/hero_yuzhu_spa_1798314418137.jpg',
  heroImageAlt: 'Interior ruang terapi botani tenang Yuzhu massage dengan pencahayaan alami dan perlengkapan linen bersih',
  heroTitle: 'Relaksasi tenang langsung ke ruang pribadi Anda',
  heroSubtitle:
    'Layanan pijat panggilan profesional ke rumah, apartemen, dan hotel di seluruh Jakarta. Terapis siap datang kapan saja dengan pemesanan langsung melalui WhatsApp resmi.',
  footerSummary:
    'Layanan pijat panggilan 24 jam di seluruh wilayah DKI Jakarta. Mengutamakan kenyamanan, privasi, dan ketenangan sesi di rumah, apartemen, maupun hotel Anda.',
} as const;

export const LOCATION_TYPES: LocationType[] = ['Rumah', 'Apartemen', 'Hotel'];

export const ARRIVAL_TIMES: ArrivalTime[] = [
  'Secepatnya',
  'Malam Ini',
  'Besok',
  'Jadwal Khusus',
];

export const HERO_HIGHLIGHTS: HighlightItem[] = [
  {
    id: '24-jam',
    title: 'Buka Setiap Hari · 24 Jam',
    description: 'Melayani permintaan pagi, sore, hingga larut malam tanpa libur di seluruh Jakarta.',
  },
  {
    id: 'terapis',
    title: 'Terapis Berpengalaman',
    description: 'Setiap sesi ditangani dengan teknik pijat yang terukur, sopan, dan ramah.',
  },
  {
    id: 'privasi',
    title: 'Privasi & Kebersihan Terjaga',
    description: 'Perlengkapan minyak aromaterapi dan linen bersih disiapkan rapi untuk setiap kunjungan.',
  },
  {
    id: 'wa-langsung',
    title: 'Pesan Langsung via WhatsApp',
    description: 'Konfirmasi ketersediaan terapis dan jadwal kedatangan langsung bersama admin resmi.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'body-massage',
    order: '01',
    name: 'Body Massage',
    tagline: 'Relaksasi menyeluruh dengan pijatan ritmis dan minyak aromaterapi',
    shortDescription:
      'Pijatan seluruh tubuh untuk melemaskan otot yang kaku setelah aktivitas harian, dipadukan minyak botani yang menenangkan.',
    fullDescription:
      'Body Massage dirancang untuk menghadirkan ketenangan menyeluruh dari kaki hingga bahu. Tekanan pijatan dapat disesuaikan sejak awal sesi agar membantu tubuh terasa lebih ringan, rileks, dan nyaman sebelum beristirahat.',
    imageUrl: './src/assets/images/service_body_massage_1798314417408.jpg',
    imageAlt: 'Persiapan minyak pijat aromaterapi dan handuk hangat untuk sesi Body Massage Yuzhu massage',
    benefits: [
      'Membantu mengurangi rasa pegal dan ketegangan pada punggung, leher, serta bahu.',
      'Mendukung kualitas istirahat dan tidur malam yang lebih nyenyak.',
      'Memberikan sensasi hangat dan tenang melalui aroma minyak botani alami.',
      'Intensitas tekanan fleksibel, mulai dari lembut hingga sedang dan mantap.',
    ],
    sessionFlow: [
      'Konsultasi singkat area pegal dan pilihan tekanan pijat yang diinginkan.',
      'Pemanasan otot punggung, bahu, dan kaki dengan usapan perlahan.',
      'Pijatan menyeluruh menggunakan minyak aromaterapi hangat secara merata.',
      'Penutupan lembut di area kepala, leher, dan peregangan ringan agar tubuh terasa segar.',
    ],
    suitableFor: [
      'Pekerja kantor yang sering duduk lama atau menatap layar.',
      'Tamu hotel yang baru menempuh perjalanan jauh.',
      'Anda yang ingin menjaga kebugaran dan ketenangan tubuh di akhir hari.',
    ],
  },
  {
    id: 'body-massage-scrub',
    order: '02',
    name: 'Body Massage Scrub',
    tagline: 'Perpaduan pijat relaksasi dan lulur herbal untuk kesegaran kulit',
    shortDescription:
      'Sesi lengkap yang menggabungkan pijat seluruh tubuh dengan perawatan lulur botani halus agar kulit terasa bersih dan lembut.',
    fullDescription:
      'Body Massage Scrub memadukan teknik relaksasi tubuh dengan rangkaian eksfoliasi lulur herbal bertekstur lembut. Setelah ketegangan otot mereda, butiran alami lulur membantu mengangkat sel kulit mati sehingga kulit terasa lebih segar dan halus.',
    imageUrl: './src/assets/images/service_body_scrub_1798314418899.jpg',
    imageAlt: 'Mangkuk lulur botani tradisional, bunga melati, pandan, dan handuk untuk layanan Body Massage Scrub',
    benefits: [
      'Menyegarkan permukaan kulit agar terasa lebih halus, bersih, dan bercahaya.',
      'Menggabungkan dua kebutuhan sekaligus: relaksasi otot dan perawatan kulit tubuh.',
      'Aroma rempah botani yang lembut membantu menenangkan pikiran.',
      'Cocok dinikmati di rumah maupun apartemen tanpa perlu keluar ruangan.',
    ],
    sessionFlow: [
      'Sesi Body Massage awal untuk melonggarkan otot di seluruh tubuh.',
      'Pengaplikasian lulur botani secara merata dengan gerakan melingkar lembut.',
      'Jeda singkat agar bahan herbal menempel optimal di permukaan kulit.',
      'Pembersihan lulur dan penyegaran akhir sehingga kulit terasa nyaman dan lembut.',
    ],
    suitableFor: [
      'Anda yang menginginkan pengalaman perawatan tubuh lengkap di rumah.',
      'Kulit yang terasa kusam atau lelah akibat aktivitas luar ruangan dan polusi kota.',
      'Persiapan istirahat akhir pekan agar tubuh terasa lebih segar menyeluruh.',
    ],
  },
  {
    id: 'massage-vitality',
    order: '03',
    name: 'Massage Vitality',
    tagline: 'Terapi pemulihan energi dan fokus pada titik ketegangan tubuh',
    shortDescription:
      'Pijatan bertenaga terukur yang menyasar titik lelah pada punggung, pinggang, dan tungkai untuk membantu mengembalikan vitalitas tubuh.',
    fullDescription:
      'Massage Vitality dirancang bagi tubuh yang memerlukan fokus pemulihan lebih mendalam. Melalui teknik tekanan ritmis, penekanan titik akupresur, dan minyak beraroma segar, sesi ini membantu meredakan rasa letih sehingga tubuh terasa lebih bugar kembali.',
    imageUrl: './src/assets/images/service_massage_vitality_1798314417161.jpg',
    imageAlt: 'Batu hangat basalt, minyak serai dan kayu putih, serta mangkuk kuningan untuk layanan Massage Vitality',
    benefits: [
      'Membantu memulihkan rasa bugar setelah jadwal kerja padat atau aktivitas fisik berat.',
      'Menyasar titik pegal utama di area pinggang, punggung bawah, betis, dan pundak.',
      'Aroma botani segar seperti serai dan kayu putih mendukung perasaan lebih bertenaga.',
      'Ritme pijatan tetap nyaman dan dapat disesuaikan mengikuti kondisi tubuh Anda.',
    ],
    sessionFlow: [
      'Pengecekan area tubuh yang terasa paling kaku atau memerlukan perhatian ekstra.',
      'Pijatan pemulihan dengan fokus penekanan terukur pada titik ketegangan.',
      'Kombinasi usapan minyak hangat dan teknik relaksasi otot secara bertahap.',
      'Pendinginan ringan pada bahu dan tungkai agar tubuh terasa ringan dan siap beraktivitas.',
    ],
    suitableFor: [
      'Anda dengan mobilitas tinggi dan rutinitas harian yang padat.',
      'Otot tubuh yang terasa berat setelah olahraga atau berdiri terlalu lama.',
      'Pengguna yang menginginkan sesi pemulihan tubuh dengan nuansa segar dan bertenaga.',
    ],
  },
  {
    id: 'massage-body-to-body',
    order: '04',
    name: 'Massage Body to Body',
    tagline: 'Pengalaman relaksasi privat bernuansa hangat dan penuh ketenangan',
    shortDescription:
      'Layanan pijat privat yang mengutamakan kenyamanan, ketenangan suasana, dan perhatian menyeluruh dari awal hingga akhir sesi.',
    fullDescription:
      'Massage Body to Body dihadirkan untuk tamu yang menginginkan suasana istirahat paling privat dan menenangkan di lokasi pilihan. Setiap detail sesi dijaga dengan etika profesional, kerapian perlengkapan, serta komunikasi langsung melalui admin WhatsApp resmi sebelum jadwal dimulai.',
    imageUrl: './src/assets/images/service_body_to_body_1798314419896.jpg',
    imageAlt: 'Kamar perawatan privat dengan tempat tidur linen lembut, diffuser aromaterapi, dan pencahayaan hangat',
    benefits: [
      'Memberikan rasa tenang dan kenyamanan maksimal di ruang privat Anda sendiri.',
      'Alur sesi berjalan perlahan, tidak terburu-buru, dan menjaga privasi penuh.',
      'Aroma minyak hangat dan suasana ruangan membantu melepas penat lebih mendalam.',
      'Pengaturan jadwal dan detail kebutuhan dapat dikonsultasikan langsung via WhatsApp.',
    ],
    sessionFlow: [
      'Konfirmasi singkat preferensi suasana, pencahayaan, dan kenyamanan sebelum mulai.',
      'Penerapan minyak aromaterapi hangat secara merata dan lembut.',
      'Rangkaian relaksasi tubuh menyeluruh dengan ritme pelan dan konsisten.',
      'Sesi istirahat singkat di akhir agar tubuh terasa benar-benar rileks.',
    ],
    suitableFor: [
      'Tamu apartemen dan hotel yang mengutamakan layanan privat yang tenang.',
      'Anda yang ingin melepas stres mendalam tanpa meninggalkan kamar.',
      'Pengguna yang memilih pengalaman relaksasi eksklusif dengan pemesanan langsung.',
    ],
  },
];

export const REGIONS: RegionArticle[] = [
  {
    id: 'jakarta-pusat',
    name: 'Jakarta Pusat',
    shortLabel: 'Pusat',
    headline: 'Akses cepat untuk hunian, apartemen bisnis, dan hotel di jantung ibu kota.',
    summary:
      'Menjangkau kawasan Menteng, Sudirman, Thamrin, Kemayoran, Tanah Abang, dan sekitarnya selama 24 jam penuh.',
    areasCovered: [
      'Menteng',
      'Sudirman',
      'Thamrin',
      'Kemayoran',
      'Tanah Abang',
      'Cikini',
      'Kramat',
      'Senen',
      'Salemba',
      'Bendungan Hilir',
    ],
    readTime: '3 menit baca',
    articleTitle: 'Layanan Pijat Panggilan 24 Jam di Jakarta Pusat',
    articleParagraphs: [
      'Aktivitas perkantoran, pertemuan bisnis, hingga mobilitas padat di sepanjang koridor Sudirman, Thamrin, dan Menteng sering kali menyisakan rasa lelah pada bahu, leher, dan punggung bawah. Melalui layanan panggilan ke lokasi, Anda dapat menikmati waktu istirahat tanpa harus menembus kemacetan lagi.',
      'Yuzhu massage melayani kunjungan langsung ke rumah tinggal, unit apartemen, maupun kamar hotel di seluruh area Jakarta Pusat termasuk Kemayoran, Tanah Abang, Cikini, Salemba, dan Bendungan Hilir. Terapis hadir dengan perlengkapan rapi sehingga suasana kamar tetap bersih dan tenang.',
      'Anda cukup memilih layanan yang paling sesuai—seperti Body Massage untuk relaksasi menyeluruh atau Massage Vitality untuk memulihkan rasa bugar—lalu menghubungi WhatsApp resmi kami guna memastikan ketersediaan jadwal terdekat.',
    ],
    serviceHighlights: [
      'Respons cepat untuk area hotel koridor Thamrin dan Sudirman.',
      'Tersedia untuk jadwal mendadak, malam hari, maupun pemesanan terencana.',
      'Informasi lengkap layanan dikonfirmasi langsung via WhatsApp resmi.',
    ],
  },
  {
    id: 'jakarta-selatan',
    name: 'Jakarta Selatan',
    shortLabel: 'Selatan',
    headline: 'Pendamping relaksasi privat untuk hunian dan kawasan dinamis Jakarta Selatan.',
    summary:
      'Melayani area Kemang, Senopati, Pondok Indah, Kuningan, Tebet, dan sekitarnya setiap hari tanpa libur.',
    areasCovered: [
      'Kemang',
      'Senopati',
      'Pondok Indah',
      'Kuningan',
      'Tebet',
      'Cilandak',
      'Blok M',
      'Kebon Baru',
      'Pejaten',
      'Kebayoran Baru',
    ],
    readTime: '3 menit baca',
    articleTitle: 'Pijat Panggilan Privat di Wilayah Jakarta Selatan',
    articleParagraphs: [
      'Jakarta Selatan dikenal dengan perpaduan kawasan hunian rindang di Pondok Indah dan Cilandak serta pusat aktivitas dinamis di Senopati, Kuningan, Kemang, dan Tebet. Setelah rutinitas seharian atau pertemuan hingga larut malam, menikmati sesi pijat di ruang pribadi menjadi cara efektif untuk mengembalikan ketenangan tubuh.',
      'Tim terapis Yuzhu massage siap datang langsung ke rumah, residence, apartemen, maupun hotel di seluruh wilayah Jakarta Selatan. Setiap kunjungan mengedepankan etika layanan yang sopan, kebersihan perlengkapan, serta komunikasi yang ringkas dan jelas.',
      'Baik Anda menginginkan relaksasi lembut dengan Body Massage, perawatan kulit menyeluruh lewat Body Massage Scrub, maupun suasana tenang dengan Massage Body to Body, admin WhatsApp resmi kami siap membantu mengatur waktu kedatangan Anda.',
    ],
    serviceHighlights: [
      'Jangkauan luas mulai dari Kebayoran Baru hingga kawasan Cilandak dan Pejaten.',
      'Cocok untuk pengguna hunian pribadi maupun tamu hotel di Kuningan dan Kemang.',
      'Beroperasi 24 jam penuh termasuk akhir pekan dan hari libur.',
    ],
  },
  {
    id: 'jakarta-timur',
    name: 'Jakarta Timur',
    shortLabel: 'Timur',
    headline: 'Kenyamanan sesi pijat di rumah untuk seluruh kawasan Jakarta Timur.',
    summary:
      'Mencakup Rawamangun, Duren Sawit, Jatinegara, Pulogadung, Cibubur, dan sekitarnya kapan saja Anda butuhkan.',
    areasCovered: [
      'Rawamangun',
      'Duren Sawit',
      'Jatinegara',
      'Pulogadung',
      'Cibubur',
      'Cakung',
      'Klender',
      'Kalimalang',
      'Matraman',
      'Cipayung',
    ],
    readTime: '3 menit baca',
    articleTitle: 'Pesan Pijat Panggilan 24 Jam Area Jakarta Timur',
    articleParagraphs: [
      'Bagi warga Jakarta Timur yang menjalani aktivitas harian dari pagi hingga malam di kawasan Rawamangun, Pulogadung, Kalimalang, hingga Cibubur, perjalanan menuju tempat spa di luar rumah sering kali terasa merepotkan. Layanan panggilan langsung menjadi solusi yang lebih hemat waktu dan nyaman.',
      'Yuzhu massage hadir menjangkau seluruh area pemukiman dan apartemen di Jakarta Timur, termasuk Duren Sawit, Jatinegara, Klender, Matraman, Cakung, dan Cipayung. Anda bisa beristirahat di lingkungan rumah sendiri segera setelah sesi selesai.',
      'Seluruh pemesanan dilakukan langsung ke WhatsApp resmi 081401610376. Cukup sampaikan pilihan layanan, patokan lokasi, dan waktu yang Anda inginkan untuk konfirmasi cepat bersama admin kami.',
    ],
    serviceHighlights: [
      'Praktis untuk keluarga dan penghuni perumahan di seluruh Jakarta Timur.',
      'Layanan fleksibel untuk sore hari sepulang kerja maupun malam hari.',
      'Peralatan aromaterapi bersih disiapkan langsung oleh terapis.',
    ],
  },
  {
    id: 'jakarta-utara',
    name: 'Jakarta Utara',
    shortLabel: 'Utara',
    headline: 'Layanan 24 jam menjangkau kawasan pesisir, hunian, dan apartemen Jakarta Utara.',
    summary:
      'Hadir untuk wilayah Kelapa Gading, PIK, Pluit, Sunter, Ancol, dan sekitarnya dengan reservasi praktis.',
    areasCovered: [
      'Kelapa Gading',
      'PIK',
      'Pluit',
      'Sunter',
      'Ancol',
      'Pademangan',
      'Penjaringan',
      'Koja',
      'Tanjung Priok',
      'Cilincing',
    ],
    readTime: '3 menit baca',
    articleTitle: 'Pijat Panggilan Terpercaya di Jakarta Utara',
    articleParagraphs: [
      'Kawasan Jakarta Utara seperti Kelapa Gading, Sunter, Pluit, Pantai Indah Kapuk (PIK), hingga Ancol dipenuhi hunian modern, apartemen tepi laut, serta hotel yang ramai dikunjungi setiap hari. Di tengah udara pesisir dan rutinitas yang cepat, sesi pijat menenangkan membantu menjaga kenyamanan tubuh.',
      'Yuzhu massage menyediakan layanan pijat panggilan 24 jam untuk rumah, apartemen, dan hotel di seluruh wilayah Jakarta Utara termasuk Pademangan, Penjaringan, Koja, dan Tanjung Priok.',
      'Setiap tamu dapat berkonsultasi singkat melalui WhatsApp resmi mengenai jenis layanan yang dibutuhkan—mulai dari Body Massage, Body Massage Scrub, Massage Vitality, hingga Massage Body to Body—sebelum terapis dijadwalkan berangkat ke lokasi Anda.',
    ],
    serviceHighlights: [
      'Menjangkau kompleks residensial PIK, Kelapa Gading, Pluit, dan Sunter.',
      'Sangat membantu bagi tamu yang menginap di hotel sekitar Ancol dan Bandara.',
      'Komunikasi pemesanan langsung dan privat melalui WhatsApp resmi.',
    ],
  },
  {
    id: 'jakarta-barat',
    name: 'Jakarta Barat',
    shortLabel: 'Barat',
    headline: 'Relaksasi nyaman tanpa macet untuk penghuni rumah dan apartemen Jakarta Barat.',
    summary:
      'Meliputi Puri Indah, Kebon Jeruk, Tanjung Duren, Grogol, Slipi, dan sekitarnya selama 24 jam.',
    areasCovered: [
      'Puri Indah',
      'Kebon Jeruk',
      'Tanjung Duren',
      'Grogol',
      'Slipi',
      'Kembangan',
      'Tomang',
      'Palmerah',
      'Cengkareng',
      'Kalideres',
    ],
    readTime: '3 menit baca',
    articleTitle: 'Layanan Pijat Panggilan Wilayah Jakarta Barat',
    articleParagraphs: [
      'Dari kawasan hunian Puri Indah dan Kembangan hingga pusat aktivitas padat di Kebon Jeruk, Tanjung Duren, Grogol, dan Slipi, kebutuhan akan istirahat berkualitas di Jakarta Barat terus meningkat. Tidak perlu lagi mengantre atau menghabiskan tenaga di jalan.',
      'Yuzhu massage menjangkau seluruh area Jakarta Barat termasuk Tomang, Palmerah, Cengkareng, dan Kalideres dengan layanan 24 jam setiap hari. Terapis datang langsung ke pintu rumah, apartemen, atau hotel Anda sesuai jadwal yang telah disepakati.',
      'Cukup tekan tombol WhatsApp di halaman ini untuk memilih layanan, menentukan jenis lokasi, dan mengirim format pemesanan otomatis ke admin resmi kami.',
    ],
    serviceHighlights: [
      'Melayani apartemen dan hunian sepanjang koridor Grogol, Tomang, dan Slipi.',
      'Tersedia untuk jadwal secepatnya maupun reservasi untuk esok hari.',
      'Kerahasiaan lokasi dan kenyamanan tamu selalu menjadi prioritas utama.',
    ],
  },
];

export const BOOKING_STEPS: BookingStep[] = [
  {
    number: '01',
    title: 'Pilih Layanan & Wilayah',
    description:
      'Tentukan jenis perawatan yang paling sesuai dan area Jakarta tempat Anda berada saat ini.',
  },
  {
    number: '02',
    title: 'Lengkapi Format Pesan',
    description:
      'Pilih jenis lokasi (Rumah, Apartemen, atau Hotel) serta waktu kedatangan melalui formulir pemesanan praktis.',
  },
  {
    number: '03',
    title: 'Konfirmasi via WhatsApp',
    description:
      'Kirim pesan otomatis ke WhatsApp resmi 081401610376 untuk memastikan ketersediaan terapis dan jadwal kunjungan.',
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    title: 'Komunikasi Langsung',
    description:
      'Seluruh konfirmasi jadwal, detail layanan, dan kebutuhan khusus dijawab langsung oleh admin WhatsApp resmi.',
  },
  {
    title: 'Siap Kapan Saja',
    description:
      'Operasional 24 jam setiap hari memudahkan Anda memesan sesi di waktu istirahat pagi, siang, maupun larut malam.',
  },
  {
    title: 'Rapi & Higienis',
    description:
      'Terapis hadir dengan minyak aromaterapi serta perlengkapan bersih demi kenyamanan ruang pribadi Anda.',
  },
  {
    title: 'Privasi Terjaga',
    description:
      'Alamat dan informasi pemesanan hanya digunakan untuk koordinasi kedatangan terapis ke lokasi tujuan.',
  },
];
