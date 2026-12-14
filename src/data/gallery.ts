export type GalleryCategory =
  | 'All Inspiration'
  | 'Curtains'
  | 'Blackout'
  | 'Vitrase'
  | 'Window Blinds'
  | 'Wallpaper'
  | 'Interior Styling';

export const GALLERY_CATEGORIES: GalleryCategory[] = [
  'All Inspiration',
  'Curtains',
  'Blackout',
  'Vitrase',
  'Window Blinds',
  'Wallpaper',
  'Interior Styling',
];

export interface GalleryItem {
  id: string;
  title: string;
  roomContext: string;
  categories: Exclude<GalleryCategory, 'All Inspiration'>[];
  description: string;
  materialNote: string;
  image: string;
  alt: string;
  aspect: 'portrait' | 'landscape' | 'wide';
  isIllustrative: boolean; // Set ke false apabila telah diganti dengan foto dokumentasi proyek asli Kayla Gordyn
}

export const ILLUSTRATIVE_PHOTO_LABEL = 'Visual Inspiration — Illustrative Photography';

export const galleryItems: GalleryItem[] = [
  {
    id: 'living-double-layer',
    title: 'Harmoni Double Layer Ruang Tamu',
    roomContext: 'Ruang Tamu Modern Hangat',
    categories: ['Curtains', 'Vitrase', 'Interior Styling'],
    description:
      'Paduan gordyn warna beige natural di sisi luar dengan vitrase putih lembut di bagian dalam untuk fleksibilitas cahaya sepanjang hari.',
    materialNote: 'Linen-Look Drapery + Sheer Vitrase',
    image: '/images/hero-living-curtains.jpg',
    alt: 'Inspirasi ruang tamu modern dengan kombinasi gordyn krem hangat dan tirai vitrase putih terang',
    aspect: 'wide',
    isIllustrative: true,
  },
  {
    id: 'master-bedroom-blackout',
    title: 'Ketenangan Kamar Tidur Blackout',
    roomContext: 'Kamar Tidur Utama Minimalis',
    categories: ['Blackout', 'Curtains'],
    description:
      'Gordyn blackout bernuansa sand-taupe dengan lipatan vertikal penuh dari langit-langit ke lantai untuk meredam terik matahari pagi.',
    materialNote: 'Full Blackout Drapery + Inner Sheer',
    image: '/images/beige-blackout-bedroom.jpg',
    alt: 'Inspirasi kamar tidur minimalis dengan gordyn blackout tebal warna beige taupe yang menjuntai penuh',
    aspect: 'portrait',
    isIllustrative: true,
  },
  {
    id: 'morning-sheer-vitrase',
    title: 'Cahaya Pagi Melalui Vitrase Halus',
    roomContext: 'Sudut Baca & Bukaan Taman',
    categories: ['Vitrase', 'Interior Styling'],
    description:
      'Tirai vitrase tipis yang membiarkan siluet cahaya alami masuk secara lembut tanpa menghilangkan rasa teduh di dalam rumah.',
    materialNote: 'Soft Translucent Vitrase',
    image: '/images/white-vitrase-sheer.jpg',
    alt: 'Inspirasi tirai vitrase putih tipis di dekat jendela kayu menghadap taman rumah',
    aspect: 'portrait',
    isIllustrative: true,
  },
  {
    id: 'sage-linen-drapery',
    title: 'Aksen Deep Sage pada Ruang Keluarga',
    roomContext: 'Sudut Ruang Keluarga Tropis',
    categories: ['Curtains', 'Interior Styling'],
    description:
      'Sentuhan warna hijau sage lembut pada kain gordyn bertekstur linen menghadirkan kesegaran alami yang serasi dengan furnitur kayu.',
    materialNote: 'Semi Blackout Linen-Look + Vitrase',
    image: '/images/sage-curtains-living.jpg',
    alt: 'Inspirasi gordyn hijau sage bertekstur linen dipadukan dengan vitrase krem dan elemen kayu',
    aspect: 'portrait',
    isIllustrative: true,
  },
  {
    id: 'studio-roller-blinds',
    title: 'Roller Blind Ruang Kerja & Studio',
    roomContext: 'Ruang Rapat & Kantor Modern',
    categories: ['Window Blinds'],
    description:
      'Penutup jendela roller blind berwarna oatmeal yang menyaring silau layar komputer sekaligus menjaga tampilan kantor tetap rapi.',
    materialNote: 'Sunscreen & Dimout Roller Blind',
    image: '/images/office-roller-blinds.jpg',
    alt: 'Inspirasi ruang kerja modern dengan roller blind warna natural pada deretan jendela kaca lebar',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'dining-botanical-wallpaper',
    title: 'Dinding Aksen Wallpaper & Gordyn Senada',
    roomContext: 'Ruang Makan & Sudut Duduk',
    categories: ['Wallpaper', 'Curtains', 'Interior Styling'],
    description:
      'Keselarasan antara wallpaper bermotif botani lembut bernuansa krem dengan gordyn polos berwarna hangat di sisi jendela.',
    materialNote: 'Textured Matte Wallpaper + Custom Curtain',
    image: '/images/wallpaper-interior-warm.jpg',
    alt: 'Inspirasi ruang makan dengan wallpaper motif lembut warna krem dan gorden jendela senada',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'commercial-vertical-blinds',
    title: 'Vertical Blind Area Resepsionis & Komersial',
    roomContext: 'Ruang Tunggu & Area Usaha',
    categories: ['Window Blinds'],
    description:
      'Bilah vertikal yang mudah diatur sudut bukaannya untuk jendela kaca tinggi pada ruang usaha, klinik, maupun kantor pelayanan.',
    materialNote: 'Tailored Vertical Blind',
    image: '/images/commercial-vertical-blinds.jpg',
    alt: 'Inspirasi ruang tunggu komersial modern menggunakan vertical blind tinggi yang rapi',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'architectural-wallfoam-living',
    title: 'Tekstur Dinding Wallfoam Modern',
    roomContext: 'Ruang Keluarga & Kamar Tidur',
    categories: ['Wallpaper', 'Interior Styling'],
    description:
      'Penerapan panel wallfoam bertekstur garis lembut dalam palet warna ivory untuk memberikan dimensi rapi pada dinding utama.',
    materialNote: '3D Decorative Wallfoam + Sheer Curtain',
    image: '/images/wallfoam-panel-styling.jpg',
    alt: 'Inspirasi dinding aksen ruang keluarga dengan panel wallfoam modern warna gading hangat',
    aspect: 'wide',
    isIllustrative: true,
  },
  {
    id: 'study-horizontal-blinds',
    title: 'Horizontal Blind Sudut Kerja Rumah',
    roomContext: 'Ruang Belajar & Home Office',
    categories: ['Window Blinds', 'Interior Styling'],
    description:
      'Horizontal blind bernuansa kayu hangat yang menghadirkan garis bayangan sore yang tenang dan fokus pada area meja kerja.',
    materialNote: 'Warm Wood-Tone Horizontal Blind',
    image: '/images/horizontal-venetian-blinds.jpg',
    alt: 'Inspirasi meja kerja di rumah dengan horizontal blind bernuansa kayu natural',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'smokring-hardware-detail',
    title: 'Detail Rolet, Smokring & Tali Tassel',
    roomContext: 'Detail Komponen & Pemasangan',
    categories: ['Curtains', 'Interior Styling'],
    description:
      'Perpaduan batang rolet bernuansa warm bronze, gelombang smokring yang teratur, serta tali tassel untuk tampilan akhir yang bersih.',
    materialNote: 'Rolet Rod, Smokring Ring & Tassel',
    image: '/images/curtain-rails-accessories.jpg',
    alt: 'Inspirasi detail pemasangan batang rolet, ring smokring, dan tali pengikat gorden tassel',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'tactile-fabric-pleats',
    title: 'Karakter Tenunan & Kerapian Lipatan Kain',
    roomContext: 'Detail Material Blackout & Semi Blackout',
    categories: ['Blackout', 'Curtains'],
    description:
      'Tekstur kain tebal dengan jatuhnya gelombang lipatan vertikal dan kelim jahitan bawah yang rapi untuk kesan interior berkelas.',
    materialNote: 'Heavy Woven Semi-Blackout & Blackout',
    image: '/images/drapery-stitching-closeup.jpg',
    alt: 'Close-up tekstur tenunan kain gordyn tebal berwarna beige dan jahitan kelim yang rapi',
    aspect: 'landscape',
    isIllustrative: true,
  },
  {
    id: 'curated-earth-swatches',
    title: 'Palet Sampel Kain Bernuansa Hangat',
    roomContext: 'Eksplorasi Warna & Ketebalan Bahan',
    categories: ['Curtains', 'Blackout', 'Vitrase'],
    description:
      'Ragam pilihan warna bumi—mulai dari warm ivory, beige, sage, taupe, hingga terracotta lembut—untuk dicocokkan dengan ruang Anda.',
    materialNote: 'Blackout, Linen-Look & Sheer Samples',
    image: '/images/fabric-texture-swatches.jpg',
    alt: 'Kumpulan sampel kain gordyn warna krem, hijau sage, taupe, terracotta, dan vitrase putih',
    aspect: 'landscape',
    isIllustrative: true,
  },
];
