export interface SiteConfig {
  brandName: string;
  businessName: string;
  alternateName: string;
  tagline: string;
  shortDescription: string;
  industry: string;
  category: string;
  canonicalBaseUrl: string; // Kosongkan jika domain final belum ditentukan; isi mis. "https://kaylagordyn.com" saat produksi
  contact: {
    phoneDisplay: string;
    whatsappNumber: string; // Format internasional tanpa tanda + untuk wa.me
    whatsappInternational: string;
    addressFull: string;
    addressShort: string;
    district: string;
    regency: string;
    province: string;
    postalCode: string;
    openingHours: string;
    openingHoursShort: string;
    onlineConsultationNote: string;
    googleMapsQueryUrl: string;
  };
  reputation: {
    googleRating: string;
    reviewCount: number;
    sourceNote: string;
  };
  serviceAreas: string[];
  serviceAreaNote: string;
  surveyDisclaimer: string;
  previewDisclaimer: string;
  socialLinks: {
    label: string;
    url: string;
  }[];
}

const mapsAddressQuery = encodeURIComponent(
  'Pertigaan Jl. Citran, Donorojo, Mertoyudan, Kabupaten Magelang, Jawa Tengah 56172, Indonesia'
);

export const siteConfig: SiteConfig = {
  brandName: 'Kayla Gordyn',
  businessName: 'Gordyn Magelang',
  alternateName: 'Kayla Gordyn Magelang',
  tagline: 'Bingkai Cahaya, Hadirkan Nyaman di Setiap Ruang.',
  shortDescription:
    'Penyedia solusi gorden custom, vitrase, blinds, wallpaper, wallfoam, dan dekorasi jendela untuk hunian maupun ruang usaha di Mertoyudan, Magelang, dan sekitarnya.',
  industry: 'Curtains, Blinds, Window Coverings, Wallpaper & Interior Decoration',
  category: 'Toko Gorden dan Dekorasi Interior',
  canonicalBaseUrl: '',
  contact: {
    phoneDisplay: '0858-6781-2815',
    whatsappNumber: '6285867812815',
    whatsappInternational: '+6285867812815',
    addressFull:
      'Pertigaan Jl. Citran, Mentak, Donorojo, Kecamatan Mertoyudan, Kabupaten Magelang, Jawa Tengah 56172',
    addressShort: 'Pertigaan Jl. Citran, Donorojo, Mertoyudan, Magelang',
    district: 'Mertoyudan',
    regency: 'Kabupaten Magelang',
    province: 'Jawa Tengah',
    postalCode: '56172',
    openingHours: 'Senin–Minggu, pukul 09.00–17.00 WIB',
    openingHoursShort: 'Setiap hari, 09.00–17.00 WIB',
    onlineConsultationNote:
      'Pesan konsultasi via WhatsApp dapat dikirim kapan saja (24 jam) dan akan ditanggapi sesuai antrean layanan.',
    googleMapsQueryUrl: `https://www.google.com/maps/search/?api=1&query=${mapsAddressQuery}`,
  },
  reputation: {
    googleRating: '5.0',
    reviewCount: 159,
    sourceNote: 'Berdasarkan rangkuman ulasan pelanggan di Google Maps',
  },
  serviceAreas: [
    'Mertoyudan',
    'Kota Magelang',
    'Kabupaten Magelang',
    'Mungkid',
    'Borobudur',
    'Tempuran',
    'Kalinegoro',
    'Deyangan',
    'Sawitan',
    'Wilayah sekitar Magelang',
  ],
  serviceAreaNote:
    'Ketersediaan jadwal kunjungan survei pengukuran serta ketentuan layanan pemasangan disesuaikan dengan lokasi dan kebutuhan pesanan. Silakan konfirmasi wilayah Anda melalui WhatsApp.',
  surveyDisclaimer:
    '*Ketersediaan serta cakupan wilayah layanan survei pengukuran dan pemasangan dikonfirmasi terlebih dahulu bersama tim Kayla Gordyn.',
  previewDisclaimer:
    'Konsep website preview — konten, informasi, dan materi visual perlu dikonfirmasi oleh pemilik bisnis sebelum publikasi resmi.',
  // Biarkan kosong selama belum ada akun media sosial resmi yang terverifikasi
  socialLinks: [],
};
