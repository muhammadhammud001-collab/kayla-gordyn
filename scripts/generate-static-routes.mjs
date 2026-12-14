import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const distDir = path.resolve(__dirname, '../dist');
const templatePath = path.join(distDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found. Run vite build first.');
  process.exit(1);
}

const baseHtml = fs.readFileSync(templatePath, 'utf-8');

const routes = [
  {
    route: 'portfolio',
    title: 'Portfolio & Inspirasi Dekorasi Jendela | Kayla Gordyn Magelang',
    description:
      'Jelajahi galeri inspirasi gordyn minimalis, blackout, vitrase, roller blind, dan dekorasi dinding untuk hunian serta ruang kerja di Magelang.',
    image: '/images/hero-living-curtains.jpg',
  },
  {
    route: 'services',
    title: 'Katalog Produk & Layanan Gordyn, Blinds, Wallpaper | Kayla Gordyn Magelang',
    description:
      'Layanan gordyn custom, vitrase, roller & vertical blind, wallpaper, wallfoam, rel gorden, hingga survei ukur dan pemasangan di Mertoyudan, Magelang.',
    image: '/images/sage-curtains-living.jpg',
  },
  {
    route: 'about',
    title: 'Tentang Kayla Gordyn Magelang | Solusi Gordyn & Dekorasi Jendela',
    description:
      'Kenali Kayla Gordyn (Gordyn Magelang) di Mertoyudan, penyedia gordyn custom, vitrase, blinds, wallpaper, dan wallfoam yang mengutamakan kerapian serta kenyamanan.',
    image: '/images/drapery-stitching-closeup.jpg',
  },
  {
    route: 'blog',
    title: 'Interior Notes & Panduan Memilih Gorden | Kayla Gordyn Magelang',
    description:
      'Baca tips memilih gordyn rumah minimalis, perbedaan bahan blackout, semi blackout, dan vitrase, serta cara menyelaraskan warna gorden dengan interior.',
    image: '/images/fabric-texture-swatches.jpg',
  },
  {
    route: 'blog/tips-memilih-gordyn-untuk-rumah-minimalis',
    title: 'Tips Memilih Gordyn untuk Rumah Minimalis | Kayla Gordyn Magelang',
    description:
      'Panduan praktis mengenali fungsi ruang, memilih tekstur kain, menyesuaikan warna, hingga menentukan ukuran gordyn agar hunian minimalis terasa lebih lapang dan hangat.',
    image: '/images/hero-living-curtains.jpg',
  },
  {
    route: 'blog/blackout-semi-blackout-atau-vitrase-apa-bedanya',
    title: 'Blackout, Semi Blackout, atau Vitrase: Apa Bedanya? | Kayla Gordyn Magelang',
    description:
      'Kenali perbedaan karakter kain blackout, semi blackout, dan vitrase dari sisi daya saring cahaya, tingkat privasi, serta cara mengombinasikannya sesuai fungsi ruangan.',
    image: '/images/beige-blackout-bedroom.jpg',
  },
  {
    route: 'blog/cara-memilih-warna-gorden-agar-selaras-dengan-interior',
    title: 'Cara Memilih Warna Gorden agar Selaras dengan Interior | Kayla Gordyn Magelang',
    description:
      'Pelajari cara memadukan palet warna netral, warna cat dinding, kontras halus, serta tekstur kain agar gorden menyatu harmonis dengan karakter furnitur ruangan Anda.',
    image: '/images/fabric-texture-swatches.jpg',
  },
  {
    route: 'contact',
    title: 'Hubungi & Lokasi Toko Kayla Gordyn Mertoyudan, Magelang',
    description:
      'Konsultasikan kebutuhan gordyn custom, vitrase, blinds, dan wallpaper di Kayla Gordyn, Pertigaan Jl. Citran, Donorojo, Mertoyudan, Kabupaten Magelang.',
    image: '/images/fabric-texture-swatches.jpg',
  },
];

function escapeHtml(str) {
  return str
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

for (const item of routes) {
  const safeTitle = escapeHtml(item.title);
  const safeDesc = escapeHtml(item.description);

  let html = baseHtml
    .replace(/<title>[\s\S]*?<\/title>/, `<title>${safeTitle}</title>`)
    .replace(
      /<meta\s+name="description"\s+content="[^"]*"\s*\/>/,
      `<meta name="description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:title"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+property="og:description"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+property="og:image"\s+content="[^"]*"\s*\/>/,
      `<meta property="og:image" content="${item.image}" />`
    )
    .replace(
      /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:title" content="${safeTitle}" />`
    )
    .replace(
      /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:description" content="${safeDesc}" />`
    )
    .replace(
      /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/>/,
      `<meta name="twitter:image" content="${item.image}" />`
    );

  const targetDir = path.join(distDir, item.route);
  fs.mkdirSync(targetDir, { recursive: true });
  fs.writeFileSync(path.join(targetDir, 'index.html'), html, 'utf-8');
}

// Buat juga 404.html fallback untuk static hosts
fs.writeFileSync(path.join(distDir, '404.html'), baseHtml, 'utf-8');
console.log(`Static route entry points generated for ${routes.length} routes.`);
