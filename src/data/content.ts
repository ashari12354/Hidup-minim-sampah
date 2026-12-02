export type ProductCategory = 'Semua' | 'Dapur' | 'Perawatan Diri' | 'Perjalanan';

export interface ProductVariant {
  id: string;
  label: string;
  priceDelta: number;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'Semua'>;
  price: number;
  image?: string;
  mosaicImages?: string[];
  tag?: string;
  shortDesc: string;
  description: string;
  origin: string;
  material: string;
  endOfLife: string;
  plasticSavedKgPerYear: number;
  variants: ProductVariant[];
}

export interface FiveRPillar {
  id: string;
  number: string;
  title: string;
  english: string;
  summary: string;
  dailyAction: string;
  commonMistake: string;
  annualImpact: string;
  swaps: { from: string; to: string }[];
}

export interface EducationArticle {
  id: string;
  category: string;
  readTime: string;
  date: string;
  title: string;
  excerpt: string;
  author: string;
  authorRole: string;
  paragraphs: string[];
  takeaways: string[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  outcome: string;
}

export const HERO_IMAGE = '/src/assets/images/hero_zero_waste_kitchen_1796192481303.jpg';

export const PRODUCT_IMAGES = {
  bambooBrush: '/src/assets/images/product_bamboo_toothbrush_1796192482630.jpg',
  forestTumbler: '/src/assets/images/product_forest_tumbler_1796192483789.jpg',
  beeswaxWraps: '/src/assets/images/product_beeswax_wraps_1796192492282.jpg',
  solidShampoo: '/src/assets/images/product_solid_shampoo_1796192486245.jpg',
  meshBag: '/src/assets/images/product_mesh_market_bag_1796192486777.jpg',
};

export const IMPACT_METRICS = [
  {
    value: '18,4 Ton',
    label: 'Plastik sekali pakai dicegah sejak Januari 2024',
  },
  {
    value: '12.640',
    label: 'Rumah tangga aktif menjalani rutinitas minim sampah',
  },
  {
    value: '42 Perajin',
    label: 'Koperasi lokal mitra di Jawa Barat, Yogyakarta & Bali',
  },
  {
    value: '100%',
    label: 'Pengiriman bebas plastik dengan kertas daur ulang & lakban kertas',
  },
];

export const FIVE_R_PILLARS: FiveRPillar[] = [
  {
    id: 'refuse',
    number: '01',
    title: 'Tolak',
    english: 'Refuse',
    summary:
      'Langkah paling efektif dimulai sebelum barang masuk ke rumah. Menolak plastik sekali pakai memutus permintaan langsung dari hulu.',
    dailyAction:
      'Sampaikan "tanpa kantong, tanpa sedotan, dan tanpa alat makan plastik" sebelum kasir atau pengantar makanan mengemas pesanan Anda.',
    commonMistake:
      'Menerima kantong kresek atau suvenir promosi gratis dengan alasan "nanti dipakai lagi" hingga menumpuk di laci dapur.',
    annualImpact: 'Hingga 310 kantong plastik & 180 alat makan sekali pakai dicegah per orang setiap tahun.',
    swaps: [
      { from: 'Sendok & garpu plastik pesan-antar', to: 'Pilih opsi "tanpa alat makan" di aplikasi & gunakan alat makan sendiri' },
      { from: 'Struk kertas termal berlapis BPA', to: 'Minta struk digital melalui email atau aplikasi perbankan' },
    ],
  },
  {
    id: 'reduce',
    number: '02',
    title: 'Kurangi',
    english: 'Reduce',
    summary:
      'Membeli sesuai kebutuhan nyata menurunkan timbulan sampah kemasan sekaligus menghemat pengeluaran bulanan rumah tangga.',
    dailyAction:
      'Buat rencana menu makan mingguan sebelum ke pasar agar tidak ada bahan segar yang membusuk dan terbuang menjadi gas metana di TPA.',
    commonMistake:
      'Membeli produk berlabel ramah lingkungan secara impulsif saat barang lama di rumah masih berfungsi dengan baik.',
    annualImpact: 'Menekan sisa makanan rumah tangga hingga 42% (setara ±65 kg sampah organik per keluarga/tahun).',
    swaps: [
      { from: 'Produk saset harian sekali pakai', to: 'Beli kemasan curah (bulk) atau sabun padat tahan 2–3 bulan' },
      { from: 'Belanja bahan dapur tanpa daftar', to: 'Audit isi kulkas tiap Minggu sore sebelum belanja mingguan' },
    ],
  },
  {
    id: 'reuse',
    number: '03',
    title: 'Guna Ulang',
    english: 'Reuse',
    summary:
      'Mengganti benda sekali pakai dengan peralatan tahan lama yang bisa dicuci, diisi ulang, dan dipakai bertahun-tahun.',
    dailyAction:
      'Simpan tas lipat katun, botol minum baja, dan wadah makan kaca di tas harian atau bagasi kendaraan agar selalu siap sedia.',
    commonMistake:
      'Memiliki banyak botol minum atau tas belanja kain tetapi lupa membawanya saat bepergian.',
    annualImpact: 'Satu botol minum baja menggantikan rata-rata 156 botol PET sekali pakai setiap tahun.',
    swaps: [
      { from: 'Plastik wrap pembungkus makanan', to: 'Kain lilin lebah organik atau wadah kaca bertutup rapat' },
      { from: 'Botol air mineral & gelas kopi sekali pakai', to: 'Termos baja tahan karat 650 ml isi ulang' },
    ],
  },
  {
    id: 'recycle',
    number: '04',
    title: 'Daur Ulang',
    english: 'Recycle',
    summary:
      'Daur ulang adalah jaring pengaman setelah tiga langkah pertama. Pemilahan bersih di rumah menentukan apakah material benar-benar terolah.',
    dailyAction:
      'Bilas, keringkan, dan pilah kemasan kertas, kaca, logam, serta plastik berkode HDPE/PET sebelum disetorkan ke bank sampah terdekat.',
    commonMistake:
      'Mencampur kemasan plastik berminyak dengan sampah basah sehingga seluruh tumpukan terkontaminasi dan ditolak pengepul.',
    annualImpact: 'Meningkatkan tingkat keterolahan material rumah tangga dari 11% menjadi di atas 68%.',
    swaps: [
      { from: 'Satu tempat sampah campur di dapur', to: 'Dua wadah terpisah: organik basah & anorganik bersih kering' },
      { from: 'Membuang kardus paket utuh', to: 'Lipat rata & setorkan ke bank sampah RT setiap dua pekan' },
    ],
  },
  {
    id: 'rot',
    number: '05',
    title: 'Kompos',
    english: 'Rot',
    summary:
      'Lebih dari 50% sampah rumah tangga Indonesia adalah sisa organik. Mengompos mengembalikan nutrisi ke tanah alih-alih menumpuk di TPA.',
    dailyAction:
      'Gunakan ember tumpuk, takakura, atau lubang biopori di halaman untuk mengolah kulit buah, ampas kopi, dan potongan sayur.',
    commonMistake:
      'Menutup tumpukan kompos tanpa bahan cokelat (daun kering/kardus sobek) sehingga terlalu basah dan menimbulkan bau.',
    annualImpact: 'Mengalihkan hingga 140 kg sampah organik per rumah tangga tiap tahun menjadi humus subur.',
    swaps: [
      { from: 'Sisa kulit sayur & buah dibungkus kantong plastik', to: 'Wadah kompos takakura atau ember komposter dapur tertutup' },
      { from: 'Ampas kopi & daun teh dibuang ke tempat sampah', to: 'Keringkan sebagai campuran media tanam pot di teras' },
    ],
  },
];

export const EDUCATION_ARTICLES: EducationArticle[] = [
  {
    id: 'anatomi-sampah-dapur',
    category: 'Riset Rumah Tangga',
    readTime: '5 menit baca',
    date: '14 November 2026',
    title: 'Mengapa 60% Transisi Minim Sampah Dimulai dari Rak Dapur',
    excerpt:
      'Audit sampah keluarga perkotaan menunjukkan kemasan bumbu, plastik sayur, dan sisa makanan menyumbang porsi terbesar timbulan harian.',
    author: 'Nadia Kusuma',
    authorRole: 'Peneliti Keberlanjutan Pangan, Bandung',
    paragraphs: [
      'Banyak orang mengira gaya hidup minim sampah berarti harus membeli seluruh set wadah estetik dalam satu hari. Kenyataannya, langkah pertama justru paling sederhana: melakukan audit tempat sampah dapur selama tujuh hari berturut-turut.',
      'Dari pendampingan kami terhadap 420 keluarga di Jabodetabek, Bandung, dan Surabaya sepanjang 2025–2026, hampir 60% sampah harian berasal dari tiga titik yang sama: plastik pembungkus bahan segar pasar, botol saus atau minyak sekali pakai, dan sisa bahan makanan yang terlanjur layu di kulkas.',
      'Dengan memindahkan belanja sayur dan biji-bijian ke kantong kain curah, mengganti plastik wrap dengan pembungkus lilin lebah, serta menyusun rak kulkas berdasarkan metode masuk-pertama keluar-pertama, rata-rata rumah tangga mampu memangkas volume sampah mingguan hingga separuhnya dalam 30 hari pertama.',
    ],
    takeaways: [
      'Mulai dari mengaudit 3 jenis sampah yang paling sering muncul di dapur Anda minggu ini.',
      'Habiskan stok kemasan lama terlebih dahulu sebelum beralih ke versi isi ulang atau padat.',
      'Simpan potongan sayur dan kulit buah di kotak tertutup dalam freezer bila jadwal mengompos hanya akhir pekan.',
    ],
  },
  {
    id: 'mitos-plastik-biodegradable',
    category: 'Literasi Material',
    readTime: '6 menit baca',
    date: '28 Oktober 2026',
    title: 'Memahami Perbedaan Kompos Rumahan, Biodegradable, dan Oxo-Degradable',
    excerpt:
      'Tidak semua kemasan bertuliskan "ramah lingkungan" dapat terurai di tanah biasa. Kenali istilah material agar tidak terjebak klaim hijau.',
    author: 'Bagas Prakoso',
    authorRole: 'Insinyur Material & Kemasan Sirkular',
    paragraphs: [
      'Di rak ritel modern, label "biodegradable" kerap dicetak besar di atas kantong atau gelas sekali pakai. Padahal tanpa keterangan standar uji yang jelas, istilah tersebut bisa menyesatkan konsumen yang berniat baik.',
      'Plastik oxo-degradable, misalnya, hanya pecah menjadi serpihan mikroplastik lebih cepat saat terpapar sinar matahari tanpa benar-benar kembali ke siklus biologis tanah. Sementara plastik berbasis pati (PLA) umumnya memerlukan fasilitas kompos industri bersuhu di atas 58°C—fasilitas yang masih sangat terbatas di Indonesia.',
      'Pilihan paling aman untuk konsumsi harian tetap material alami tanpa lapisan sintetis seperti bambu utuh, katun organik tanpa pemutih, lilin lebah, baja tahan karat daur ulang, dan kaca yang memiliki masa pakai panjang serta akhir siklus yang jelas.',
    ],
    takeaways: [
      'Hindari kemasan "oxo-degradable" karena tetap menyisakan mikroplastik di lingkungan.',
      'Prioritaskan barang guna ulang dibanding kemasan sekali pakai berlabel "bio".',
      'Periksa sertifikasi kompos rumahan (home compostable) bila membeli kemasan sekali pakai untuk acara.',
    ],
  },
  {
    id: 'ekonomi-sabun-padat',
    category: 'Ekonomi Sirkular',
    readTime: '4 menit baca',
    date: '9 Oktober 2026',
    title: 'Hitungan Nyata: Beralih ke Sampo & Sabun Padat Selama Satu Tahun',
    excerpt:
      'Selain memangkas 8 hingga 12 botol plastik kamar mandi per orang tiap tahun, formula konsentrat tanpa air ternyata lebih hemat biaya.',
    author: 'Raras Wijaya',
    authorRole: 'Formulator Perawatan Alami, Yogyakarta',
    paragraphs: [
      'Sekitar 70% hingga 80% isi sampo cair kemasan botol sebenarnya adalah air. Artinya, setiap kali kita membeli botol sampo cair, sebagian besar energi distribusi dan plastik kemasan dipakai hanya untuk mengangkut air yang sudah tersedia di kamar mandi kita.',
      'Satu batang sampo padat seberat 85 gram dengan metode cold-pressed minyak kelapa murni rata-rata setara dengan dua hingga tiga botol sampo cair ukuran 250 ml. Jika diletakkan di tatakan kayu jati berongga agar cepat kering setelah dipakai, satu batang dapat bertahan 60 hingga 75 kali keramas.',
      'Dalam perhitungan satu tahun untuk keluarga beranggotakan empat orang, peralihan sederhana di kamar mandi ini mencegah sedikitnya 32 botol plastik HDPE sekaligus mengurangi paparan surfaktan sulfat keras ke saluran air rumah tangga.',
    ],
    takeaways: [
      'Selalu gunakan tatakan sabun berongga agar batang sabun kering sempurna dan 2x lebih awet.',
      'Potong sabun padat menjadi dua bagian bila kamar mandi lembap, simpan setengahnya di wadah kering.',
      'Satu keluarga dapat mencegah 30+ botol plastik kamar mandi per tahun hanya dari sabun dan sampo padat.',
    ],
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'set-sikat-bambu',
    name: 'Set Sikat Gigi & Wadah Bambu Betung',
    category: 'Perawatan Diri',
    price: 85000,
    image: PRODUCT_IMAGES.bambooBrush,
    tag: 'Terlaris',
    shortDesc: 'Dua sikat gigi gagang bambu organik & tabung perjalanan dari perajin Tasikmalaya.',
    description:
      'Dibuat dari bambu betung panen lestari asal Tasikmalaya tanpa pelapis pernis kimia. Bulu sikat berbahan nilon lembut bebas BPA dengan pilihan arang aktif, dilengkapi tabung bambu berlubang ventilasi untuk perjalanan.',
    origin: 'Tasikmalaya, Jawa Barat',
    material: '100% bambu betung alami, bulu lembut charcoal & natural',
    endOfLife: 'Cabut bulu sikat sebelum mengompos gagang bambu (terurai alami dalam 4–6 bulan).',
    plasticSavedKgPerYear: 0.4,
    variants: [
      { id: 'set-2', label: 'Set 2 Sikat + Tabung', priceDelta: 0 },
      { id: 'set-4', label: 'Paket Keluarga (4 Sikat + Tabung)', priceDelta: 45000 },
    ],
  },
  {
    id: 'termos-baja-hutan',
    name: 'Termos Baja Daur Ulang 650 ml',
    category: 'Perjalanan',
    price: 245000,
    image: PRODUCT_IMAGES.forestTumbler,
    tag: 'Garansi 5 Tahun',
    shortDesc: 'Insulasi vakum dinding ganda 24 jam dingin / 12 jam hangat dengan tutup bambu.',
    description:
      'Botol minum harian berbahan 90% baja tahan karat 304 daur ulang dengan lapisan powder-coat matte hijau hutan tahan gores. Ringan dibawa ke kantor, kampus, maupun perjalanan jauh tanpa rasa logam.',
    origin: 'Bandung, Jawa Barat',
    material: '90% recycled stainless steel 304, tutup bambu & segel silikon food-grade',
    endOfLife: '100% dapat didaur ulang kembali melalui program tukar-tambah baja Niskala.',
    plasticSavedKgPerYear: 3.8,
    variants: [
      { id: '650ml', label: 'Ukuran 650 ml', priceDelta: 0 },
      { id: '900ml', label: 'Ukuran 900 ml', priceDelta: 55000 },
    ],
  },
  {
    id: 'pembungkus-lilin-lebah',
    name: 'Pembungkus Makanan Lilin Lebah (Set 3)',
    category: 'Dapur',
    price: 118000,
    image: PRODUCT_IMAGES.beeswaxWraps,
    shortDesc: 'Pengganti plastik wrap dari katun organik, lilin lebah hutan Sumbawa, & getah damar.',
    description:
      'Tiga ukuran serbaguna (S, M, L) untuk menutup mangkuk, membungkus buah potong, roti, dan sayuran agar tetap segar lebih lama. Cukup rekatkan dengan hangat telapak tangan dan bilas air dingin setelah dipakai.',
    origin: 'Ubud, Bali',
    material: 'Katun organik cetak botani, lilin lebah murni, minyak kelapa, resin damar',
    endOfLife: 'Dapat dipakai hingga 12 bulan, lalu potong kecil dan masukkan ke komposter.',
    plasticSavedKgPerYear: 1.6,
    variants: [
      { id: 'set-3', label: 'Set 3 Ukuran (S, M, L)', priceDelta: 0 },
      { id: 'set-5', label: 'Set Lengkap 5 Lembar', priceDelta: 62000 },
    ],
  },
  {
    id: 'sabun-sampo-kelapa',
    name: 'Duo Sampo Pandan & Sabun Kelapa Padat',
    category: 'Perawatan Diri',
    price: 96000,
    image: PRODUCT_IMAGES.solidShampoo,
    shortDesc: 'Formula cold-pressed bebas sulfat & botol plastik, termasuk tatakan kayu jati.',
    description:
      'Diproses dingin dalam batch kecil di Yogyakarta menggunakan minyak kelapa murni dan ekstrak daun pandan segar. Satu paket setara dengan empat botol plastik perawatan mandi dan aman bagi kulit sensitif.',
    origin: 'Sleman, Yogyakarta',
    material: 'Minyak kelapa murni, ekstrak pandan, shea butter, tatakan kayu jati sisa produksi',
    endOfLife: 'Zero waste total — kemasan kertas daur ulang dapat dikompos atau didaur ulang.',
    plasticSavedKgPerYear: 1.4,
    variants: [
      { id: 'tanpa-tatakan', label: 'Duo Batang (Refill)', priceDelta: -20000 },
      { id: 'dengan-tatakan', label: 'Duo Batang + Tatakan Jati', priceDelta: 0 },
    ],
  },
  {
    id: 'tas-jaring-katun',
    name: 'Tas Pasar Jaring & 3 Kantong Curah Linen',
    category: 'Dapur',
    price: 110000,
    image: PRODUCT_IMAGES.meshBag,
    shortDesc: 'Katun organik tanpa pemutih untuk belanja sayur pasar, buah, dan biji-bijian curah.',
    description:
      'Dirajut kuat menahan beban hingga 8 kg namun mudah dilipat sekepalan tangan. Dilengkapi tiga kantong serut linen (ukuran S, M, L) dengan label berat tara agar memudahkan penimbangan di toko curah.',
    origin: 'Pekalongan, Jawa Tengah',
    material: '100% katun organik unbleached & kain linen alami dengan pengunci kayu',
    endOfLife: 'Serat alami 100% dapat terurai di kompos rumah setelah masa pakai bertahun-tahun.',
    plasticSavedKgPerYear: 2.9,
    variants: [
      { id: 'set-standar', label: '1 Tas Jaring + 3 Kantong Curah', priceDelta: 0 },
      { id: 'set-keluarga', label: '2 Tas Jaring + 5 Kantong Curah', priceDelta: 75000 },
    ],
  },
  {
    id: 'paket-starter-30-hari',
    name: 'Paket Starter Minim Sampah 30 Hari',
    category: 'Perjalanan',
    price: 425000,
    mosaicImages: [
      PRODUCT_IMAGES.forestTumbler,
      PRODUCT_IMAGES.meshBag,
      PRODUCT_IMAGES.beeswaxWraps,
      PRODUCT_IMAGES.bambooBrush,
    ],
    tag: 'Hemat Rp 133.000',
    shortDesc: 'Bundel transisi lengkap: Termos 650 ml, Tas Pasar, Lilin Lebah, & Sikat Bambu.',
    description:
      'Dirancang untuk rumah tangga yang ingin langsung memulai tantangan 30 hari minim sampah. Termasuk buku saku panduan 5R cetak tinta kedelai serta keempat perlengkapan inti untuk dapur, belanja, dan perjalanan.',
    origin: 'Kurasi Kolektif Niskala Bumi',
    material: 'Baja daur ulang, katun organik, lilin lebah, bambu betung, kotak kardus kraft',
    endOfLife: 'Dikirim dalam kotak karton tanpa selotip plastik; seluruh komponen dapat guna ulang atau kompos.',
    plasticSavedKgPerYear: 8.7,
    variants: [
      { id: 'personal', label: 'Paket Personal (4 Produk + Buku Saku)', priceDelta: 0 },
      { id: 'pasangan', label: 'Paket Berdua (2 Termos + Lengkap)', priceDelta: 215000 },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Saraswati Pramesti',
    role: 'Arsitek Interior',
    city: 'Bandung',
    quote:
      'Sebelumnya rumah kami menghasilkan hampir 6 kantong sampah setiap minggu. Setelah memakai panduan audit dapur dan beralih ke kantong curah serta sabun padat, sekarang hanya tersisa satu kantong kecil residu tiap dua minggu.',
    outcome: 'Volume sampah residu turun 78% dalam 3 bulan',
  },
  {
    id: 't2',
    name: 'Dimas Pradipta',
    role: 'Pengelola Kedai Kopi Sirkular',
    city: 'Yogyakarta',
    quote:
      'Kami memakai termos dan sistem edukasi 5R Niskala Bumi untuk menginisiasi program bawa tumbler di kedai kami. Pengunjung jauh lebih antusias saat melihat hitungan nyata plastik yang mereka hemat.',
    outcome: '1.900+ gelas sekali pakai dihindari dalam 6 bulan',
  },
  {
    id: 't3',
    name: 'Lestari Handayani',
    role: 'Ibu Rumah Tangga & Penggerak Bank Sampah',
    city: 'Tangerang Selatan',
    quote:
      'Pembungkus lilin lebah dan tas jaringnya tahan dicuci berkali-kali. Anak-anak ikut belajar memilah kompos karena panduannya mudah dipraktikkan tanpa terasa merepotkan.',
    outcome: 'Hemat Rp 185.000/bulan dari belanja tanpa kemasan sekali pakai',
  },
];

export const HABIT_PLEDGES = [
  { id: 'tumbler', label: 'Bawa botol minum & wadah makan saat keluar rumah' },
  { id: 'tas-kain', label: 'Tolak kantong plastik di pasar dan minimarket' },
  { id: 'kompos', label: 'Pilah sampah organik dapur untuk kompos mingguan' },
  { id: 'sabun-padat', label: 'Beralih ke perawatan mandi padat atau isi ulang' },
];

export function formatIDR(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}
