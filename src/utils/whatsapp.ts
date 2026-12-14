import { siteConfig } from '../data/siteConfig';

export const WHATSAPP_TEMPLATES = {
  general:
    'Halo Kayla Gordyn, saya tertarik untuk mengetahui produk dan layanan yang tersedia. Boleh minta informasi lebih lanjut?',
  hero:
    'Halo Kayla Gordyn, saya melihat website Kayla Gordyn Magelang dan ingin berkonsultasi mengenai kebutuhan gorden serta dekorasi jendela untuk ruangan saya.',
  survey:
    'Halo Kayla Gordyn, saya ingin menanyakan layanan survei pengukuran gorden untuk lokasi saya.',
  pricing:
    'Halo Kayla Gordyn, saya ingin berkonsultasi mengenai pilihan bahan, ukuran, dan estimasi harga produk.',
  customCurtains:
    'Halo Kayla Gordyn, saya tertarik dengan layanan Gordyn Custom. Saya ingin berkonsultasi mengenai pilihan bahan, warna, dan ukuran.',
  vitrase:
    'Halo Kayla Gordyn, saya tertarik dengan koleksi Vitrase dan kombinasi tirai siang. Boleh minta rekomendasi bahan yang sesuai?',
  blinds:
    'Halo Kayla Gordyn, saya ingin berkonsultasi mengenai Window Blinds (Roller / Vertical / Horizontal Blind) untuk ruangan saya.',
  wallpaper:
    'Halo Kayla Gordyn, saya tertarik dengan pilihan Wallpaper & Wallfoam dekoratif. Boleh minta informasi motif dan ketersediaannya?',
  accessories:
    'Halo Kayla Gordyn, saya ingin menanyakan produk rel gorden, rolet, dan aksesori pendukung pemasangan.',
  installation:
    'Halo Kayla Gordyn, saya ingin menanyakan layanan survei pengukuran, pemasangan, atau perbaikan gorden.',
} as const;

export function buildWhatsAppUrl(message: string = WHATSAPP_TEMPLATES.general): string {
  const cleanNumber = siteConfig.contact.whatsappNumber.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  return `https://wa.me/${cleanNumber}?text=${encodedMessage}`;
}

export interface ConsultationFormPayload {
  name: string;
  customerPhone?: string;
  location: string;
  productNeed: string;
  message: string;
}

export function buildConsultationMessage(payload: ConsultationFormPayload): string {
  const lines = [
    'Halo Kayla Gordyn, saya ingin berkonsultasi.',
    '',
    `Nama: ${payload.name.trim()}`,
  ];

  if (payload.customerPhone && payload.customerPhone.trim()) {
    lines.push(`No. WhatsApp: ${payload.customerPhone.trim()}`);
  }

  lines.push(`Lokasi: ${payload.location.trim()}`);
  lines.push(`Kebutuhan: ${payload.productNeed.trim()}`);
  lines.push(`Pesan: ${payload.message.trim()}`);
  lines.push('');
  lines.push('Mohon informasi lebih lanjut. Terima kasih.');

  return lines.join('\n');
}
