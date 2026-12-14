import { WHATSAPP_TEMPLATES } from '../utils/whatsapp';

export interface HomeFeaturedCategory {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  shortDescription: string;
  image: string;
  imageAlt: string;
  serviceAnchor: string;
  layoutSpan: 'wide' | 'tall' | 'standard';
}

export interface ServiceDetailSection {
  id: string;
  number: string;
  categoryLabel: string;
  title: string;
  description: string;
  benefits: string[];
  variationsLabel: string;
  variations: string[];
  image: string;
  imageAlt: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  whatsappMessage: string;
  ctaLabel: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  indonesianTitle: string;
  description: string;
}

export interface ServiceFAQItem {
  id: string;
  question: string;
  answer: string;
}

export const homeFeaturedCategories: HomeFeaturedCategory[] = [
  {
    id: 'custom-curtains',
    number: '01',
    title: 'Custom Curtains',
    subtitle: 'Gordyn Custom & Siap Pakai',
    shortDescription:
      'Pilihan gordyn blackout, semi blackout, linen look, hingga model smokring dan klasik yang disesuaikan dengan ukuran jendela Anda.',
    image: '/images/beige-blackout-bedroom.jpg',
    imageAlt: 'Gordyn custom warna beige hangat yang menjuntai rapi di kamar tidur minimalis',
    serviceAnchor: '/services#custom-curtains',
    layoutSpan: 'wide',
  },
  {
    id: 'vitrase',
    number: '02',
    title: 'Vitrase',
    subtitle: 'Tirai Tipis Penyaring Cahaya',
    shortDescription:
      'Tirai ringan transparan yang melembutkan sinar matahari siang sekaligus menjaga tampilan ruangan tetap terang dan anggun.',
    image: '/images/white-vitrase-sheer.jpg',
    imageAlt: 'Tirai vitrase putih lembut menyaring cahaya matahari pagi di dekat jendela tinggi',
    serviceAnchor: '/services#vitrase',
    layoutSpan: 'tall',
  },
  {
    id: 'window-blinds',
    number: '03',
    title: 'Window Blinds',
    subtitle: 'Roller, Vertical & Horizontal',
    shortDescription:
      'Penutup jendela praktis berdesain ringkas untuk ruang kerja, kantor, area komersial, maupun hunian modern.',
    image: '/images/office-roller-blinds.jpg',
    imageAlt: 'Roller blind warna krem natural terpasang rapi pada jendela ruang kerja modern',
    serviceAnchor: '/services#window-blinds',
    layoutSpan: 'standard',
  },
  {
    id: 'wallpaper',
    number: '04',
    title: 'Wallpaper',
    subtitle: 'Aksen Tekstur & Motif Dinding',
    shortDescription:
      'Pelapis dinding dekoratif dalam beragam pilihan motif lembut dan tekstur hangat untuk memperkaya suasana ruang.',
    image: '/images/wallpaper-interior-warm.jpg',
    imageAlt: 'Ruang makan hangat dengan dinding berpelapis wallpaper motif natural lembut dan gorden selaras',
    serviceAnchor: '/services#wallpaper-wallfoam',
    layoutSpan: 'standard',
  },
  {
    id: 'wallfoam',
    number: '05',
    title: 'Wallfoam',
    subtitle: 'Panel Dekoratif Berdimensi',
    shortDescription:
      'Solusi pelapis dinding bertekstur tiga dimensi yang praktis untuk menghadirkan aksen visual rapi pada ruang keluarga atau kamar.',
    image: '/images/wallfoam-panel-styling.jpg',
    imageAlt: 'Interior ruang keluarga modern dengan aksen panel dinding wallfoam warna gading hangat',
    serviceAnchor: '/services#wallpaper-wallfoam',
    layoutSpan: 'standard',
  },
  {
    id: 'accessories-installation',
    number: '06',
    title: 'Accessories & Installation',
    subtitle: 'Rel, Rolet, Survei & Pemasangan',
    shortDescription:
      'Kelengkapan rolet, rel gorden, tassel, hingga layanan pengukuran, instalasi, serta perbaikan komponen gorden.',
    image: '/images/curtain-rails-accessories.jpg',
    imageAlt: 'Detail pemasangan rolet gorden, ring smokring rapi, dan tali tassel di samping jendela',
    serviceAnchor: '/services#installation-repair',
    layoutSpan: 'wide',
  },
];

export const serviceCatalogSections: ServiceDetailSection[] = [
  {
    id: 'custom-curtains',
    number: '01',
    categoryLabel: 'KATEGORI A • GORDYN UTAMA',
    title: 'Custom Curtains & Gordyn',
    description:
      'Gordyn custom dan siap pakai untuk berbagai ukuran serta karakter jendela maupun pintu kaca. Mulai dari ruang tamu yang membutuhkan kesan hangat dan representatif hingga kamar tidur yang memerlukan ketenangan istirahat.',
    benefits: [
      'Membantu mengatur intensitas cahaya matahari yang masuk ke dalam ruangan.',
      'Menambah privasi penghuni baik di siang maupun malam hari.',
      'Menciptakan suasana ruangan yang lebih teduh, rapi, dan proporsional.',
      'Memperindah estetika interior hunian pribadi maupun ruang usaha.',
    ],
    variationsLabel: 'Pilihan Variasi & Model',
    variations: [
      'Blackout Curtains',
      'Semi Blackout Curtains',
      'Linen Look Curtains',
      'Minimalist Curtains',
      'Classic Curtains',
      'Double Layer Curtains',
      'Gordyn Smokring',
      'Vitrase Combination',
    ],
    image: '/images/sage-curtains-living.jpg',
    imageAlt: 'Gordyn custom linen warna hijau sage dipadukan dengan vitrase di sudut ruang tamu hangat',
    secondaryImage: '/images/drapery-stitching-closeup.jpg',
    secondaryImageAlt: 'Detail tekstur tenunan kain gordyn tebal dan lipatan jahitan rapi',
    whatsappMessage: WHATSAPP_TEMPLATES.customCurtains,
    ctaLabel: 'Hubungi Kami untuk Konsultasi Harga',
  },
  {
    id: 'vitrase',
    number: '02',
    categoryLabel: 'KATEGORI B • SHEER & DAYLIGHT',
    title: 'Vitrase',
    description:
      'Tirai berbahan ringan dan semi-transparan yang dirancang untuk menyaring terik matahari tanpa membuat ruangan terasa gelap. Sangat ideal dipasang sendiri pada ruang santai atau dikombinasikan sebagai lapisan dalam bersama gordyn utama.',
    benefits: [
      'Menyebarkan cahaya alami secara lembut ke seluruh ruangan.',
      'Menjaga pandangan dari luar tetap tersamar pada siang hari.',
      'Memberikan dimensi berlapis (layering) yang anggun saat dipadukan dengan gordyn tebal.',
      'Menghadirkan kesan ruangan yang lebih lapang, ringan, dan bersih.',
    ],
    variationsLabel: 'Gaya Penerapan',
    variations: [
      'Vitrase Putih Klasik',
      'Vitrase Cream & Natural Sheer',
      'Vitrase Tekstur Linen Tipis',
      'Kombinasi Double Track bersama Gordyn Blackout',
      'Model Lipat Plisket Halus',
    ],
    image: '/images/white-vitrase-sheer.jpg',
    imageAlt: 'Tirai vitrase putih elegan yang meneruskan cahaya alami lembut ke dalam ruangan',
    whatsappMessage: WHATSAPP_TEMPLATES.vitrase,
    ctaLabel: 'Hubungi Kami untuk Konsultasi Harga',
  },
  {
    id: 'window-blinds',
    number: '03',
    categoryLabel: 'KATEGORI C • MODERN WINDOW COVERINGS',
    title: 'Window Blinds',
    description:
      'Solusi penutup jendela modern yang praktis dan hemat ruang untuk rumah minimalis, ruang kerja pribadi, kantor, klinik, maupun area komersial di Magelang dan sekitarnya.',
    benefits: [
      'Tampilan ringkas dan bersih untuk jendela bergaya modern.',
      'Pengaturan bukaan cahaya yang presisi sesuai aktivitas kerja atau istirahat.',
      'Perawatan harian yang praktis dan tidak memakan banyak ruang di sekitar jendela.',
      'Cocok untuk jendela kaca lebar maupun jendela sudut ruang kerja.',
    ],
    variationsLabel: 'Pilihan Jenis Blinds',
    variations: ['Vertical Blind', 'Horizontal Blind', 'Roller Blind'],
    image: '/images/office-roller-blinds.jpg',
    imageAlt: 'Roller blind modern terpasang rapi di ruang rapat dan kerja minimalis',
    secondaryImage: '/images/horizontal-venetian-blinds.jpg',
    secondaryImageAlt: 'Horizontal blind bernuansa kayu hangat pada jendela meja kerja rumah',
    whatsappMessage: WHATSAPP_TEMPLATES.blinds,
    ctaLabel: 'Hubungi Kami untuk Konsultasi Harga',
  },
  {
    id: 'wallpaper-wallfoam',
    number: '04',
    categoryLabel: 'KATEGORI D • DEKORASI DINDING',
    title: 'Wallpaper & Wallfoam',
    description:
      'Pelapis dinding dekoratif untuk menghadirkan tekstur, aksen warna, dan karakter visual baru pada interior tanpa renovasi besar. Dapat diselaraskan dengan warna gorden agar keseluruhan ruang terasa menyatu.',
    benefits: [
      'Menghidupkan bidang dinding polos dengan tekstur dan motif yang berkarakter.',
      'Membantu menyelaraskan palet warna dinding dengan gordyn dan furnitur.',
      'Tersedia pilihan motif lembut minimalis hingga panel bertekstur tiga dimensi.',
      'Cocok untuk dinding aksen ruang tamu, ruang makan, maupun kamar tidur.',
    ],
    variationsLabel: 'Pilihan Produk Dinding',
    variations: [
      'Wallpaper Motif Minimalis & Tekstur Kain',
      'Wallpaper Aksen Botanical & Klasik Lembut',
      'Wallfoam Panel 3D Dekoratif',
      'Kombinasi Warna Selaras Gordyn Interior',
    ],
    image: '/images/wallpaper-interior-warm.jpg',
    imageAlt: 'Interior ruang makan dengan wallpaper motif halus bernuansa krem hangat',
    secondaryImage: '/images/wallfoam-panel-styling.jpg',
    secondaryImageAlt: 'Penataan dinding aksen menggunakan panel wallfoam modern berwarna ivory',
    whatsappMessage: WHATSAPP_TEMPLATES.wallpaper,
    ctaLabel: 'Hubungi Kami untuk Konsultasi Harga',
  },
  {
    id: 'rails-accessories',
    number: '05',
    categoryLabel: 'KATEGORI E • KOMPONEN PENDUKUNG',
    title: 'Curtain Rails & Accessories',
    description:
      'Kelengkapan batang rolet, rel plafon maupun dinding, serta aksesori gorden agar tirai dapat dibuka-tutup dengan lancar, tergantung kokoh, dan tampil rapi hingga ke detail terkecil.',
    benefits: [
      'Menopang beban kain gordyn tebal maupun kombinasi dua lapis dengan stabil.',
      'Memastikan pergeseran tirai terasa mulus dan mudah dioperasikan.',
      'Menyempurnakan estetika bagian atas jendela dan lipatan kain.',
      'Tersedia komponen pengganti apabila aksesoris lama di rumah perlu diperbarui.',
    ],
    variationsLabel: 'Kelengkapan Komponen',
    variations: [
      'Rolet Gorden',
      'Rel Gorden (Single & Double Track)',
      'Cincin & Pengait Gorden',
      'Tali Tassel & Hook Dinding',
      'Aksesori Pendukung Pemasangan',
    ],
    image: '/images/curtain-rails-accessories.jpg',
    imageAlt: 'Batang rolet gorden, rel plafon, ring smokring, dan tali tassel dekoratif',
    whatsappMessage: WHATSAPP_TEMPLATES.accessories,
    ctaLabel: 'Hubungi Kami untuk Konsultasi Harga',
  },
  {
    id: 'installation-repair',
    number: '06',
    categoryLabel: 'KATEGORI F • LAYANAN PENDAMPINGAN',
    title: 'Installation & Repair Services',
    description:
      'Pendampingan menyeluruh mulai dari diskusi awal pemilihan bahan, survei pengukuran jendela di lokasi sesuai kesepakatan, perakitan rel, hingga pemasangan akhir maupun perbaikan komponen gorden.',
    benefits: [
      'Ukuran gordyn dan blinds lebih presisi mengikuti proporsi jendela sebenarnya.',
      'Memudahkan pelanggan yang tidak memiliki waktu atau peralatan pasang sendiri.',
      'Hasil jatuhnya lipatan kain dan posisi rel terlihat lurus serta rapi.',
      'Dapat berkonsultasi untuk perbaikan rel, pengait, atau penyesuaian gorden yang sudah ada.',
    ],
    variationsLabel: 'Cakupan Layanan',
    variations: [
      'Konsultasi Kebutuhan & Pemilihan Bahan',
      'Survei Pengukuran Jendela*',
      'Pemasangan Gorden*',
      'Instalasi Window Blinds',
      'Perakitan & Penyesuaian Rel',
      'Perbaikan Gorden dan Komponen Terkait',
    ],
    image: '/images/fabric-texture-swatches.jpg',
    imageAlt: 'Sampel kain gordyn beragam warna bumi dan tekstur untuk sesi konsultasi pelanggan',
    whatsappMessage: WHATSAPP_TEMPLATES.installation,
    ctaLabel: 'Hubungi Kami untuk Konsultasi Harga',
  },
];

export const serviceProcessSteps: ProcessStep[] = [
  {
    number: '01',
    title: 'Consultation',
    indonesianTitle: 'Konsultasi Kebutuhan',
    description:
      'Hubungi Kayla Gordyn melalui WhatsApp atau kunjungi toko di Mertoyudan untuk menceritakan fungsi ruangan, referensi gaya, serta pilihan bahan yang diinginkan.',
  },
  {
    number: '02',
    title: 'Measurement',
    indonesianTitle: 'Diskusi Ukuran & Survei',
    description:
      'Ukuran jendela atau pintu didiskusikan bersama, dan kunjungan survei pengukuran dapat dijadwalkan sesuai kesepakatan serta lokasi layanan.',
  },
  {
    number: '03',
    title: 'Custom Preparation',
    indonesianTitle: 'Persiapan Produk Custom',
    description:
      'Gordyn, vitrase, atau blinds dipersiapkan dengan perhatian pada ketepatan ukuran, kerapian jahitan, serta keselarasan bahan dan warna yang telah disepakati.',
  },
  {
    number: '04',
    title: 'Installation',
    indonesianTitle: 'Penyerahan & Pemasangan',
    description:
      'Produk yang telah siap diserahkan kepada pelanggan atau dipasang langsung di lokasi sesuai opsi layanan yang telah disepakati bersama.',
  },
];

export const serviceFAQs: ServiceFAQItem[] = [
  {
    id: 'faq-custom-size',
    question: 'Apakah bisa memesan gordyn sesuai ukuran jendela?',
    answer:
      'Ya, Kayla Gordyn melayani pemesanan gordyn custom yang disesuaikan dengan lebar maupun tinggi jendela dan pintu di rumah atau ruang usaha Anda, selain pilihan produk siap pakai yang tersedia di toko.',
  },
  {
    id: 'faq-material-consult',
    question: 'Apakah bisa konsultasi pilihan bahan dan warna terlebih dahulu?',
    answer:
      'Tentu. Anda dapat berdiskusi mengenai tingkat ketebalan bahan (seperti blackout, semi blackout, atau vitrase) serta pilihan warna yang selaras dengan cat dinding dan suasana interior sebelum memutuskan pemesanan.',
  },
  {
    id: 'faq-installation',
    question: 'Apakah tersedia layanan pengukuran dan pemasangan?',
    answer:
      'Tersedia layanan survei pengukuran, perakitan rel, serta opsi pemasangan gorden dan blinds. Untuk syarat, jadwal kunjungan, maupun cakupan layanan gratis ukur atau pasang, silakan konfirmasi langsung melalui WhatsApp sesuai lokasi dan kebutuhan pesanan Anda.',
  },
  {
    id: 'faq-whatsapp',
    question: 'Apakah bisa menghubungi dan berkonsultasi melalui WhatsApp?',
    answer:
      'Ya, Anda dapat menghubungi Kayla Gordyn melalui WhatsApp di nomor 0858-6781-2815 untuk bertanya seputar produk, mengirim perkiraan ukuran jendela, atau menjadwalkan kunjungan ke toko.',
  },
  {
    id: 'faq-service-area',
    question: 'Apakah melayani wilayah di luar Kecamatan Mertoyudan?',
    answer:
      'Selain Mertoyudan, Kayla Gordyn melayani pelanggan dari Kota Magelang, Kabupaten Magelang, Mungkid, Borobudur, Tempuran, Kalinegoro, Deyangan, Sawitan, dan wilayah sekitarnya. Silakan konfirmasi alamat Anda melalui WhatsApp untuk penyesuaian layanan kunjungan dan pemasangan.',
  },
];
