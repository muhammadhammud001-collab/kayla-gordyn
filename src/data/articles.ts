export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bulletPoints?: string[];
}

export interface BlogArticle {
  slug: string;
  category: string;
  readingTime: string;
  title: string;
  excerpt: string;
  heroImage: string;
  heroImageAlt: string;
  leadParagraph: string;
  sections: ArticleSection[];
  keyTakeaway: string;
  relatedWhatsAppTopic: string;
}

export const blogArticles: BlogArticle[] = [
  {
    slug: 'tips-memilih-gordyn-untuk-rumah-minimalis',
    category: 'Panduan Hunian',
    readingTime: 'Panduan 5 Menit',
    title: 'Tips Memilih Gordyn untuk Rumah Minimalis',
    excerpt:
      'Panduan praktis mengenali fungsi ruang, memilih tekstur kain, menyesuaikan warna, hingga menentukan ukuran gordyn agar hunian minimalis terasa lebih lapang dan hangat.',
    heroImage: '/images/hero-living-curtains.jpg',
    heroImageAlt: 'Ruang tamu minimalis hangat dengan gordyn menjuntai rapi dari plafon ke lantai',
    leadParagraph:
      'Pada hunian bergaya minimalis, setiap elemen visual memegang peran besar dalam membentuk suasana ruang. Gordyn bukan hanya penutup kaca jendela, melainkan bidang tekstil vertikal yang memengaruhi kesan tinggi plafon, kelembutan cahaya alami, hingga kenyamanan privasi keluarga sehari-hari.',
    sections: [
      {
        heading: '1. Mengenali Kebutuhan Setiap Ruangan',
        paragraphs: [
          'Langkah pertama sebelum memilih motif atau warna adalah memahami aktivitas utama di dalam ruangan tersebut. Ruang tamu yang menghadap teras biasanya membutuhkan pencahayaan siang yang tetap terang namun tidak menyilaukan, sekaligus menjaga privasi dari arah jalan.',
          'Sebaliknya, kamar tidur utama atau kamar anak umumnya memerlukan kendali cahaya yang lebih teduh agar waktu istirahat tidak terganggu sinar matahari pagi yang terlalu tajam.',
        ],
      },
      {
        heading: '2. Menentukan Jenis dan Ketebalan Kain',
        paragraphs: [
          'Rumah minimalis sangat terbantu oleh kain yang memiliki jatuhan (drape) natural dan tidak terlalu kaku. Hindari motif yang terlalu padat apabila ruangan berukuran kompak, dan utamakan karakter tenunan yang halus.',
        ],
        bulletPoints: [
          'Kain linen-look atau semi blackout memberikan tekstur hangat sekaligus menyaring cahaya dengan seimbang untuk ruang keluarga.',
          'Kain blackout cocok untuk kamar tidur atau jendela yang menghadap langsung ke arah matahari barat.',
          'Tambahan lapisan vitrase putih atau krem lembut membantu ruangan tetap terang di siang hari saat gordyn utama dibuka.',
        ],
      },
      {
        heading: '3. Menyesuaikan Warna dengan Interior',
        paragraphs: [
          'Untuk menjaga kesan bersih khas rumah minimalis, pilih warna gordyn yang berada satu keluarga nada (tone) dengan dinding atau lantai kayu. Warna netral hangat seperti warm ivory, krem, beige, atau taupe mudah menyatu dengan berbagai warna sofa.',
          'Jika ingin menghadirkan sedikit aksen tanpa membuat ruangan terasa sempit, warna bumi yang tenang seperti hijau sage lembut atau terracotta muda dapat menjadi pilihan menarik.',
        ],
      },
      {
        heading: '4. Memilih Model Pemasangan yang Rapi',
        paragraphs: [
          'Model gordyn smokring maupun lipat plisket minimalis sama-sama populer untuk rumah modern. Model smokring menghadirkan gelombang kain yang teratur dan mudah digeser pada batang rolet, sedangkan pemasangan rel di dekat plafon menciptakan garis vertikal yang bersih.',
        ],
      },
      {
        heading: '5. Memperhatikan Proporsi dan Ukuran Jendela',
        paragraphs: [
          'Kesalahan yang cukup sering terjadi adalah memesan gordyn yang lebarnya persis sama dengan lebar kusen kaca. Agar gelombang kain tetap terbentuk indah saat ditutup, lebar bentangan kain perlu diberi kelonggaran lipatan, serta dilebihkan di sisi kiri dan kanan kusen supaya cahaya tidak bocor dari tepi jendela.',
          'Memasang rel lebih tinggi mendekati plafon dengan panjang kain menjuntai hampir menyentuh lantai juga efektif membuat ruangan minimalis terasa lebih tinggi dan proporsional.',
        ],
      },
    ],
    keyTakeaway:
      'Gordyn minimalis terbaik memadukan fungsi pencahayaan yang sesuai kebutuhan ruang, warna netral yang menenangkan, serta ukuran panjang dan lebar yang dihitung secara proporsional.',
    relatedWhatsAppTopic:
      'Halo Kayla Gordyn, saya baru membaca artikel Tips Memilih Gordyn untuk Rumah Minimalis dan ingin berkonsultasi mengenai pilihan gordyn untuk rumah saya.',
  },
  {
    slug: 'blackout-semi-blackout-atau-vitrase-apa-bedanya',
    category: 'Edukasi Material',
    readingTime: 'Panduan 4 Menit',
    title: 'Blackout, Semi Blackout, atau Vitrase: Apa Bedanya?',
    excerpt:
      'Kenali perbedaan karakter kain blackout, semi blackout, dan vitrase dari sisi daya saring cahaya, tingkat privasi, serta cara mengombinasikannya sesuai fungsi ruangan.',
    heroImage: '/images/beige-blackout-bedroom.jpg',
    heroImageAlt: 'Perpaduan gordyn tebal blackout dan lapisan vitrase tipis pada jendela kamar tidur',
    leadParagraph:
      'Saat memilih gorden untuk rumah atau ruang usaha, istilah blackout, semi blackout, dan vitrase hampir selalu muncul. Ketiganya memiliki fungsi yang saling melengkapi, sehingga memahami perbedaannya akan membantu Anda mendapatkan kenyamanan pencahayaan yang paling pas.',
    sections: [
      {
        heading: 'Karakter Masing-Masing Material',
        paragraphs: [
          'Gordyn blackout menggunakan konstruksi tenunan rapat dengan ketebalan tinggi yang dirancang untuk menahan sebagian besar cahaya matahari maupun sorot lampu dari luar. Kainnya cenderung terasa mantap dan jatuh dengan gelombang yang tegas.',
          'Semi blackout berada di tengah: kainnya tetap memiliki ketebalan yang baik untuk menjaga privasi penuh, namun masih membiarkan sedikit pendar cahaya lembut menembus serat kain sehingga ruangan tidak gelap gulita di siang hari.',
          'Sementara itu, vitrase (sheer curtain) adalah tirai tipis berbahan ringan dan semi-transparan yang berfungsi menyebarkan sinar matahari tajam menjadi cahaya baur yang nyaman di mata.',
        ],
      },
      {
        heading: 'Perbandingan Tingkat Cahaya dan Privasi',
        paragraphs: [
          'Setiap material merespons cahaya siang dan lampu malam dengan cara berbeda. Memilih ketebalan yang tepat akan menghindarkan ruangan dari rasa pengap maupun silau berlebih.',
        ],
        bulletPoints: [
          'Blackout: Reduksi cahaya paling optimal dan privasi tinggi siang maupun malam; membantu menjaga keteduhan kamar dari panas terik.',
          'Semi Blackout: Privasi tetap terjaga baik, dengan nuansa ruang yang masih terasa hidup oleh pendaran cahaya alami halus.',
          'Vitrase: Menyamarkan pandangan dari luar pada siang hari ketika cahaya luar lebih terang, namun perlu didampingi gordyn utama saat lampu dalam ruangan dinyalakan pada malam hari.',
        ],
      },
      {
        heading: 'Kombinasi Penggunaan Double Layer',
        paragraphs: [
          'Banyak hunian memilih sistem dua lapis (double layer)—memasang vitrase pada rel bagian dalam dekat kaca, dan gordyn blackout atau semi blackout pada rel bagian luar. Pada pagi hingga sore hari, gordyn utama dapat dibuka ke samping sehingga vitrase menyaring cahaya alami dengan anggun. Saat malam tiba atau ketika membutuhkan waktu istirahat, gordyn utama tinggal ditutup penuh.',
        ],
      },
      {
        heading: 'Menentukan Pilihan Berdasarkan Fungsi Ruangan',
        paragraphs: [
          'Untuk kamar tidur utama, ruang menonton keluarga, atau jendela lantai atas yang terkena terik matahari langsung, bahan blackout menjadi pilihan yang sangat fungsional. Untuk ruang tamu, ruang makan, atau ruang keluarga yang ingin tetap terasa hangat dan ramah, semi blackout maupun kombinasi bersama vitrase sering kali memberikan keseimbangan terbaik.',
        ],
      },
    ],
    keyTakeaway:
      'Gunakan blackout untuk keteduhan dan istirahat maksimal, semi blackout untuk ketenangan dengan pendar cahaya lembut, serta vitrase sebagai penyaring cahaya siang yang membuat ruang tampak ringan.',
    relatedWhatsAppTopic:
      'Halo Kayla Gordyn, saya ingin berkonsultasi memilih bahan antara Blackout, Semi Blackout, dan Vitrase untuk ruangan saya.',
  },
  {
    slug: 'cara-memilih-warna-gorden-agar-selaras-dengan-interior',
    category: 'Inspirasi Interior',
    readingTime: 'Panduan 5 Menit',
    title: 'Cara Memilih Warna Gorden agar Selaras dengan Interior',
    excerpt:
      'Pelajari cara memadukan palet warna netral, warna cat dinding, kontras halus, serta tekstur kain agar gorden menyatu harmonis dengan karakter furnitur ruangan Anda.',
    heroImage: '/images/fabric-texture-swatches.jpg',
    heroImageAlt: 'Sampel warna kain gorden bernuansa netral hangat, beige, hijau sage, taupe, dan terracotta',
    leadParagraph:
      'Karena bidang gorden sering kali menempati porsi visual yang luas pada dinding, warna kain yang dipilih langsung memengaruhi suasana emosional sebuah ruangan. Pemilihan warna yang tepat membuat perabot, lantai, dan dinding terasa saling terhubung secara alami.',
    sections: [
      {
        heading: 'Kekuatan Palet Warna Netral Hangat',
        paragraphs: [
          'Warna netral seperti ivory, krem gading, sand beige, oatmeal, dan warm taupe merupakan fondasi yang tak lekang oleh waktu. Palet ini tidak cepat membosankan dan fleksibel apabila suatu saat Anda mengganti sarung bantal sofa, karpet, atau dekorasi meja.',
          'Dibandingkan putih kebiruan yang kadang terasa dingin, nuansa netral hangat memantulkan cahaya matahari tropis menjadi lebih ramah dan menenangkan.',
        ],
      },
      {
        heading: 'Menyelaraskan dengan Warna Dinding',
        paragraphs: [
          'Salah satu rumus paling aman adalah memilih warna gorden yang satu hingga dua tingkat lebih gelap atau lebih hangat daripada warna cat dinding. Pendekatan tone-on-tone ini memberikan kedalaman dimensi tanpa memotong bidang dinding secara drastis, sehingga ruangan tetap terasa lega.',
        ],
      },
      {
        heading: 'Mengatur Kontras dan Harmoni dengan Furnitur',
        paragraphs: [
          'Apabila dinding dan lantai rumah Anda sudah didominasi warna terang yang seragam, gorden dapat berperan sebagai penyeimbang melalui kontras lembut. Anda bisa mengambil petunjuk warna dari elemen kayu jati, anyaman rotan, atau tanaman hias di sudut ruangan.',
        ],
        bulletPoints: [
          'Dinding putih hangat atau krem cocok dipadukan dengan gorden warm beige, taupe, atau deep sage.',
          'Ruangan dengan banyak furnitur kayu cokelat tua terasa lebih ringan jika dipasangkan dengan gorden soft cream atau oatmeal.',
          'Sentuhan warna muted terracotta atau olive gelap dapat memberi karakter hangat pada ruang makan maupun ruang baca.',
        ],
      },
      {
        heading: 'Peran Material dan Tekstur Kain',
        paragraphs: [
          'Warna yang sama dapat terlihat berbeda tergantung permukaan kainnya. Kain dengan serat tenun bertekstur linen memantulkan cahaya secara lembut (matte), sehingga warna-warna bumi terlihat lebih kaya dan natural dibandingkan kain yang terlalu mengilap.',
        ],
      },
      {
        heading: 'Melihat Sampel Kain dalam Pencahayaan Asli',
        paragraphs: [
          'Warna kain gorden dapat tampak sedikit berubah antara pencahayaan lampu kuning hangat di malam hari dan sinar matahari alami di siang hari. Berkonsultasi sambil membandingkan beberapa contoh warna bahan akan sangat membantu Anda menemukan rona yang paling menyatu dengan karakter rumah.',
        ],
      },
    ],
    keyTakeaway:
      'Keselarasan warna gorden lahir dari keseimbangan antara rona dinding, karakter material kayu atau furnitur, serta tekstur kain di bawah pencahayaan alami ruangan.',
    relatedWhatsAppTopic:
      'Halo Kayla Gordyn, saya ingin berkonsultasi mengenai pilihan warna dan tekstur kain gorden agar serasi dengan interior ruangan saya.',
  },
];
