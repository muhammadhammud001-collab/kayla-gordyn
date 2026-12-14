export interface ReviewTheme {
  id: string;
  title: string;
  summary: string;
  tag: string;
}

export interface AdvantageItem {
  id: string;
  title: string;
  description: string;
  iconName: 'layers' | 'scissors' | 'message' | 'ruler' | 'wrench' | 'heart';
}

// Ringkasan tema apresiasi pelanggan berdasarkan laporan riset ulasan Google Maps
// (Tanpa nama pelanggan fiktif atau kutipan rekayasa)
export const customerReviewThemes: ReviewTheme[] = [
  {
    id: 'thick-fabric',
    tag: 'Kualitas Material',
    title: 'Bahan Gorden Tebal & Nyaman',
    summary:
      'Pelanggan mengapresiasi pilihan kain gorden yang terasa mantap, tebal, dan membantu menghalau cahaya matahari dengan baik.',
  },
  {
    id: 'neat-stitching',
    tag: 'Kerapian Pengerjaan',
    title: 'Jahitan & Lipatan Rapi',
    summary:
      'Perhatian pada hasil jahitan serta jatuhnya gelombang gorden menjadi salah satu kesan positif yang sering disebutkan pelanggan.',
  },
  {
    id: 'friendly-price',
    tag: 'Nilai & Kejujuran',
    title: 'Harga Bersahabat',
    summary:
      'Berdasarkan rangkuman ulasan pelanggan, pilihan produk dinilai memiliki harga yang bersahabat dan sepadan dengan kualitas bahan.',
  },
  {
    id: 'warm-service',
    tag: 'Pengalaman Konsultasi',
    title: 'Pelayanan Ramah & Toko Bersih',
    summary:
      'Suasana toko yang bersih dan pendekatan pelayanan yang ramah membuat pelanggan lebih leluasa memilih bahan sesuai keinginan.',
  },
  {
    id: 'tailored-fit',
    tag: 'Kesesuaian Pesanan',
    title: 'Produk Sesuai Keinginan & Fleksibel',
    summary:
      'Pesanan disesuaikan dengan kebutuhan ruangan pelanggan serta didukung fleksibilitas opsi layanan pemasangan.',
  },
];

export const whyChooseUsItems: AdvantageItem[] = [
  {
    id: 'diverse-materials',
    title: 'Pilihan Bahan Beragam',
    description:
      'Tersedia ragam tekstur, warna, dan tingkat ketebalan mulai dari vitrase ringan, semi blackout, hingga blackout penuh.',
    iconName: 'layers',
  },
  {
    id: 'neat-finishing',
    title: 'Jahitan Rapi',
    description:
      'Setiap lipatan, pemasangan smokring, hingga kelim bawah dikerjakan dengan cermat agar gorden jatuh proporsional.',
    iconName: 'scissors',
  },
  {
    id: 'product-consultation',
    title: 'Konsultasi Produk',
    description:
      'Diskusikan fungsi ruangan dan nuansa warna dinding agar pilihan gorden, blinds, atau wallpaper terasa tepat.',
    iconName: 'message',
  },
  {
    id: 'measurement-service',
    title: 'Layanan Pengukuran',
    description:
      'Dukungan diskusi ukuran maupun kunjungan survei pengukuran jendela sesuai kesepakatan agar hasil akhir presisi.',
    iconName: 'ruler',
  },
  {
    id: 'installation-option',
    title: 'Opsi Pemasangan',
    description:
      'Tersedia layanan perakitan rel serta pemasangan gorden dan blinds sehingga Anda tidak perlu repot memasang sendiri.',
    iconName: 'wrench',
  },
  {
    id: 'friendly-approach',
    title: 'Pelayanan Ramah',
    description:
      'Pendekatan yang hangat, terbuka, dan dekat dengan kebutuhan hunian keluarga maupun ruang usaha lokal di Magelang.',
    iconName: 'heart',
  },
];
