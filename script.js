const state = {
  lang: localStorage.getItem('cahyadies_lang') || 'id',
  theme: localStorage.getItem('cahyadies_theme') || 'dark',
  filter: 'all',
  workView: 'cards',
  postFilter: 'all',
  slide: 0,
  mobileOpen: false
};

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
  localStorage.setItem('cahyadies_theme', state.theme);
}

const DATA = {
  ecosystem: [
    {
      tone: 'teal',
      kicker: {
        id: '01 / KEILMUAN IT & RISET TERAPAN',
        en: '01 / IT SCIENCE & APPLIED RESEARCH'
      },
      name: 'MentayaSandbox',
      domain: 'mentayasandbox.vercel.app',
      location: { id: 'Surabaya & Sampit', en: 'Surabaya & Sampit' },
      tags: ['Computer Vision', 'Web Architecture', 'Open Notes'],
      desc: {
        id: 'Wadah ekspresi, kolaborasi terbuka, dan dokumentasi keilmuan teknologi informasi berkelanjutan: mencakup eksperimen computer vision, arsitektur web hemat sumber daya, serta catatan teknis.',
        en: 'A space for expression, open collaboration, and sustainable IT research documentation covering computer vision experiments, low-overhead web architecture, and technical notes.'
      },
      href: 'https://mentayasandbox.vercel.app/',
      cta: { id: 'Buka MentayaSandbox', en: 'Open MentayaSandbox' }
    },
    {
      tone: 'apricot',
      kicker: {
        id: '02 / KATALOG OLAHAN DAPUR IBU',
        en: "02 / MOTHER'S CULINARY CATALOG"
      },
      name: 'dalam.dapur',
      domain: 'dalamdapur.vercel.app',
      location: { id: 'Sampit, Kalimantan Tengah', en: 'Sampit, Central Kalimantan' },
      tags: ['Homemade Menu', 'Frozen Pack', 'WhatsApp Order'],
      desc: {
        id: 'Katalog digital yang menghimpun seluruh hasil olahan masakan Ibu di Sampit: mulai dari makanan berat seperti nasi bakar dan mie ayam, aneka roti lembut, kue basah, kue kering, hingga frozen food.',
        en: 'Digital catalog gathering Mother’s homemade culinary creations in Sampit: grilled rice, chicken noodles, soft bakery items, traditional cakes, dry pastries, and frozen food.'
      },
      href: 'https://dalamdapur.vercel.app/',
      cta: { id: 'Buka dalam.dapur', en: 'Open dalam.dapur' }
    },
    {
      tone: 'leaf',
      kicker: {
        id: '03 / KEBUN HIDROPONIK BAPAK',
        en: "03 / FATHER'S HYDROPONIC GARDEN"
      },
      name: 'Omah Ijo',
      domain: 'omahijo.vercel.app',
      location: { id: 'Sampit, Kalimantan Tengah', en: 'Sampit, Central Kalimantan' },
      tags: ['HST Tracker', 'Fresh Greens', 'Market Supply'],
      desc: {
        id: 'Katalog hasil perkebunan hidroponik punya Bapak yang dikelola keluarga: memantau sayur yang sedang ready siap petik, berapa lama masa tunggu hingga siap jual, serta layanan permintaan pasar.',
        en: 'Catalog for Father’s family-run hydroponic garden: tracking ready-to-harvest greens, countdown days until ready to sell, and custom market supply requests.'
      },
      href: 'https://omahijo.vercel.app/',
      cta: { id: 'Buka Omah Ijo', en: 'Open Omah Ijo' }
    }
  ],
  works: [
    {
      id: 'naraicoder',
      cat: 'design',
      catLabel: { id: 'Desain & Identitas', en: 'Design & Identity' },
      client: { id: 'NaraiCoder Kalimantan Tengah', en: 'NaraiCoder Central Kalimantan' },
      year: '2026',
      specCode: 'SPEC-ID / 01',
      deliverables: ['Telawang Grid', 'Responsive Logo', 'Brand Guideline'],
      thumb: 'assets/works/naraicoder-preview.png',
      title: {
        id: 'Redesign Logo & Sistem Identitas Visual NaraiCoder (PARDI)',
        en: 'NaraiCoder Logo Redesign & Visual Identity System (PARDI)'
      },
      summary: {
        id: 'Peremajaan identitas visual komunitas teknologi Kalimantan Tengah yang memadukan struktur perisai Dayak Telawang dengan notasi biner dan arsitektur logo responsif.',
        en: 'Visual identity refresh for Central Kalimantan’s tech community combining Dayak Telawang shield geometry with binary notation and responsive logo architecture.'
      },
      detail: {
        id: [
          'Proyek redesign identitas NaraiCoder berangkat dari kebutuhan menyatukan akar budaya lokal Kalimantan Tengah dengan presisi rekayasa perangkat lunak modern.',
          'Bentuk dasar menggunakan geometri perisai Telawang bersudut heksagonal yang dikombinasikan dengan simbol kurung kode serta logika biner 1 dan 0.',
          'Sistem logo dirancang dalam tiga skala responsif agar tetap tajam mulai dari spanduk kegiatan hingga ikon antarmuka web.'
        ],
        en: [
          'The NaraiCoder identity redesign bridges Central Kalimantan cultural roots with modern software engineering precision.',
          'Its foundational geometry draws from the hexagonal Dayak Telawang shield combined with code brackets and binary 1/0 notation.',
          'The logo system scales across three responsive tiers for crisp legibility from event banners down to 16px web icons.'
        ]
      },
      gallery: [
        {
          src: 'assets/works/naraicoder-preview.png',
          cap: {
            id: 'Konsep geometri Telawang dan struktur huruf utama NaraiCoder',
            en: 'Telawang shield geometry concept and primary NaraiCoder wordmark'
          }
        },
        {
          src: 'assets/works/naraicoder-mockup-objects.jpg',
          cap: {
            id: 'Penerapan identitas visual pada berbagai media komunitas',
            en: 'Visual identity application across community media'
          }
        },
        {
          src: 'assets/works/naraicoder-logo.svg',
          cap: {
            id: 'Eksplorasi simbol dan proporsi grid modular',
            en: 'Symbol exploration and modular grid proportions'
          }
        },
        {
          src: 'assets/works/naraicoder-responsive-system.jpg',
          cap: {
            id: 'Sistem arsitektur logo responsif lintas ukuran layar',
            en: 'Responsive logo architecture across screen sizes'
          }
        }
      ]
    },
    {
      id: 'cv-bottle-volume',
      cat: 'ai',
      catLabel: { id: 'Model AI & Riset', en: 'AI Models & Research' },
      client: { id: 'MentayaSandbox R&D', en: 'MentayaSandbox R&D' },
      year: '2026',
      specCode: 'CV-MOD / 02',
      deliverables: ['OpenCV Contour', 'Perspective Calibration', 'Python Pipeline'],
      thumb: 'assets/works/cv-bottle-volume.svg',
      title: {
        id: 'Estimasi Volume Objek Mengapung dengan Computer Vision',
        en: 'Floating Object Volume Estimation via Computer Vision'
      },
      summary: {
        id: 'Eksperimen visi komputer terapan untuk mengestimasi rasio volume botol dan objek mengapung dari citra kamera tunggal menggunakan deteksi kontur dan kalibrasi perspektif.',
        en: 'Applied computer vision experiment estimating submerged and floating object volume ratios from single-camera frames using contour detection and perspective calibration.'
      },
      detail: {
        id: [
          'Riset ini menguji bagaimana kamera standar dapat memperkirakan volume cairan dan proporsi benda yang terendam di permukaan air tanpa sensor kedalaman khusus.',
          'Pipeline pengolahan citra melakukan segmentasi batas air, ekstraksi siluet objek, lalu menghitung integral penampang silinder berdasarkan faktor kalibrasi kamera.'
        ],
        en: [
          'This study explores how a standard camera can estimate liquid volume and submerged object ratios on water surfaces without depth sensors.',
          'The image pipeline segments the waterline, extracts silhouettes, and computes cylindrical cross-section integrals calibrated against camera distance.'
        ]
      },
      gallery: []
    },
    {
      id: 'dalamdapur-web',
      cat: 'web',
      catLabel: { id: 'Sistem Web', en: 'Web Systems' },
      client: { id: 'dalam.dapur (Keluarga Ibu)', en: "dalam.dapur (Mother's Kitchen)" },
      year: '2026',
      specCode: 'WEB-CAT / 03',
      deliverables: ['6 Culinary Categories', 'Live Order Drawer', 'WhatsApp Checkout'],
      thumb: 'dalamdapur/images/samosa.jpg',
      title: {
        id: 'Katalog Digital & Nota Pesanan Interaktif dalam.dapur',
        en: 'dalam.dapur Digital Catalog & Interactive Order Slip'
      },
      summary: {
        id: 'Perancangan katalog web bergaya toko bahan pangan segar untuk menghimpun masakan berat, roti, kue basah, kue kering, minuman, dan frozen food olahan Ibu.',
        en: 'Fresh-market inspired web catalog organizing Mother’s heavy meals, bakery items, wet cakes, dry pastries, drinks, and frozen food.'
      },
      detail: {
        id: [
          'Katalog dalam.dapur dirancang agar pelanggan dapat melihat ketersediaan menu harian, memilih jumlah porsi atau toples, dan langsung mengirim rekap nota pesanan ke WhatsApp Ibu.',
          'Tata letak mengadopsi struktur grocery store yang bersih sehingga foto sajian dapur tampil jelas.'
        ],
        en: [
          'The dalam.dapur catalog lets customers browse daily availability, adjust portion quantities, and send structured order slips directly to Mother’s WhatsApp.',
          'Its bright grocery-store layout highlights homemade food photography clearly and appetizingly.'
        ]
      },
      gallery: [
        {
          src: 'dalamdapur/images/samosa.jpg',
          cap: {
            id: 'Samosa rempah buatan Ibu dalam varian siap santap maupun frozen pack',
            en: "Mother's spiced samosas available ready-to-eat or as frozen packs"
          }
        },
        {
          src: 'dalamdapur/images/roti manis.jpg',
          cap: {
            id: 'Roti manis panggang segar dari dapur Ibu',
            en: "Freshly baked sweet bread from Mother's kitchen"
          }
        }
      ]
    },
    {
      id: 'omahijo-board',
      cat: 'web',
      catLabel: { id: 'Sistem Web', en: 'Web Systems' },
      client: { id: 'Omah Ijo (Kebun Bapak)', en: "Omah Ijo (Father's Garden)" },
      year: '2026',
      specCode: 'AGR-SYS / 04',
      deliverables: ['HST Progress Tracker', 'Harvest Booking', 'Farmino UI'],
      thumb: 'assets/works/omahijo-board.svg',
      title: {
        id: 'Katalog Kebun Hidroponik & Estimasi Masa Tunggu Omah Ijo',
        en: 'Omah Ijo Hydroponic Garden Catalog & Harvest Countdown'
      },
      summary: {
        id: 'Aplikasi katalog kebun hidroponik Bapak yang menampilkan indikator Hari Setelah Tanam (HST), status sayur siap jual, serta pemesanan pasokan pasar.',
        en: 'Catalog web app for Father’s hydroponic garden displaying Days After Planting (HST) progress, ready-to-sell greens, and market supply booking.'
      },
      detail: {
        id: [
          'Omah Ijo memecahkan masalah komunikasi stok panen antara kebun rumahan Bapak dengan pelanggan rumah tangga maupun warung makan di Sampit.',
          'Setiap komoditas menampilkan usia tanam aktual dan estimasi hari tunggu hingga siap dipetik.'
        ],
        en: [
          'Omah Ijo solves harvest stock communication between Father’s home hydroponic tables and household or culinary buyers in Sampit.',
          'Each crop displays its exact planting age and estimated countdown days until ready to harvest.'
        ]
      },
      gallery: []
    },
    {
      id: 'shuttle-gerigi-its',
      cat: 'design',
      catLabel: { id: 'Desain & Identitas', en: 'Design & Identity' },
      client: { id: 'GERIGI ITS Surabaya', en: 'GERIGI ITS Surabaya' },
      year: '2025',
      specCode: 'WAY-ID / 05',
      deliverables: ['Route Signage', 'Vehicle ID', 'Event Wayfinding'],
      thumb: 'assets/works/shuttle-gerigi-its.svg',
      title: {
        id: 'Identitas Visual & Sistem Wayfinding Shuttle GERIGI ITS',
        en: 'Shuttle GERIGI ITS Visual Identity & Wayfinding System'
      },
      summary: {
        id: 'Perancangan penanda rute, kode warna koridor transportasi, dan identitas armada shuttle mahasiswa baru di lingkungan kampus ITS Surabaya.',
        en: 'Route signage, corridor color coding, and shuttle fleet identification designed for new-student orientation across the ITS Surabaya campus.'
      },
      detail: {
        id: [
          'Membantu ribuan mahasiswa baru mengenali titik henti dan jalur armada shuttle kampus secara cepat melalui kontras tipografi tinggi dan kode ikonografi rute.'
        ],
        en: [
          'Helped thousands of incoming students identify campus shuttle stops and fleet routes quickly through high-contrast typography and route iconography.'
        ]
      },
      gallery: []
    },
    {
      id: 'dalamdapur-packaging',
      cat: 'design',
      catLabel: { id: 'Desain & Identitas', en: 'Design & Identity' },
      client: { id: 'dalam.dapur', en: 'dalam.dapur' },
      year: '2025',
      specCode: 'PKG-SYS / 06',
      deliverables: ['Jar Seal Labels', 'Frozen Pack Guide', 'Typography'],
      thumb: 'dalamdapur/images/rotisisir.jpg',
      title: {
        id: 'Sistem Label Kemasan & Segel Toples dalam.dapur',
        en: 'dalam.dapur Packaging Labels & Jar Seal System'
      },
      summary: {
        id: 'Desain label modular untuk kemasan frozen food, segel toples kue kering, dan kartu panduan pemanasan kembali agar produk dapur Ibu tampil rapi dan informatif.',
        en: 'Modular label design for frozen food packs, pastry jar seals, and reheating instruction cards for Mother’s kitchen products.'
      },
      detail: {
        id: [
          'Setiap label memuat informasi tanggal produksi, komposisi bahan utama, batas penyimpanan freezer, serta instruksi memanggang ulang.'
        ],
        en: [
          'Each label clearly lists production date, core ingredients, freezer shelf life, and reheating instructions.'
        ]
      },
      gallery: [
        {
          src: 'dalamdapur/images/rotisisir.jpg',
          cap: {
            id: 'Tampilan produk olahan dapur Ibu yang siap dikemas untuk pelanggan',
            en: "Mother's kitchen products ready to be packaged for customers"
          }
        }
      ]
    }
  ],
  posts: [
    {
      id: 'arsitektur-ekosistem-keluarga',
      topic: 'web',
      status: { id: 'ARSITEKTUR WEB', en: 'WEB ARCHITECTURE' },
      tone: 'rust',
      date: { id: '14 Nov 2026', en: 'Nov 14, 2026' },
      readTime: { id: '4 mnt baca', en: '4 min read' },
      title: {
        id: 'Merancang Ekosistem Web Keluarga Tanpa Ketergantungan Berlebih',
        en: 'Designing a Family Web Ecosystem with Zero Heavy Dependencies'
      },
      excerpt: {
        id: 'Mengapa cahyadies, MentayaSandbox, dalam.dapur, dan Omah Ijo dibangun menggunakan HTML, CSS, dan JavaScript murni agar ringan dirawat bertahun-tahun.',
        en: 'Why cahyadies, MentayaSandbox, dalam.dapur, and Omah Ijo are built with vanilla HTML, CSS, and JavaScript for long-term maintainability.'
      },
      body: {
        id: [
          'Ketika membangun sistem informasi untuk usaha keluarga seperti katalog masakan Ibu (dalam.dapur) dan kebun hidroponik Bapak (Omah Ijo), kecepatan buka halaman di perangkat seluler dan kemudahan pembaruan data jauh lebih penting daripada kerumitan kerangka kerja modern.',
          'Dengan memisahkan setiap unit ke dalam struktur mandiri yang dihubungkan oleh cahyadies sebagai rumah induk, setiap website dapat memiliki karakter tata letak sesuai fungsinya masing-masing tanpa saling membebani.',
          'Pendekatan ini memastikan pemeliharaan jangka panjang cukup dilakukan dari berkas statis yang jernih, tanpa ketergantungan build pipeline yang cepat usang.'
        ],
        en: [
          'When building information systems for family initiatives like Mother’s kitchen catalog and Father’s hydroponic garden, mobile speed and effortless maintenance matter far more than framework complexity.',
          'By separating each unit into self-contained directories linked from cahyadies as the parent hub, each site adopts a layout tailored to its exact domain without coupling.',
          'This approach keeps long-term maintenance straightforward directly inside clean static assets, free from brittle build chains.'
        ]
      }
    },
    {
      id: 'filosofi-telawang-naraicoder',
      topic: 'design',
      status: { id: 'DESAIN IDENTITAS', en: 'IDENTITY DESIGN' },
      tone: 'forest',
      date: { id: '02 Nov 2026', en: 'Nov 2, 2026' },
      readTime: { id: '5 mnt baca', en: '5 min read' },
      title: {
        id: 'Menyatukan Geometri Perisai Telawang dan Logika Biner NaraiCoder',
        en: 'Uniting Dayak Telawang Shield Geometry and Binary Logic in NaraiCoder'
      },
      excerpt: {
        id: 'Catatan proses peremajaan identitas visual komunitas programmer Kalimantan Tengah agar tetap berakar pada budaya lokal.',
        en: 'Process notes on refreshing Central Kalimantan’s developer community identity while staying rooted in local heritage.'
      },
      body: {
        id: [
          'Identitas visual komunitas teknologi daerah sering terjebak pada simbol generik. Pada NaraiCoder, kami mengambil siluet perisai Telawang khas Dayak sebagai pelindung sekaligus wadah kolaborasi.',
          'Proporsi garis diatur mengikuti grid geometris sehingga bentuk perisai sekaligus membentuk kurung siku kode pemrograman dan angka biner 1-0.',
          'Tiga varian ukuran responsif kemudian disiapkan agar lambang tetap mudah dikenali baik pada favicon 16px maupun spanduk utama acara komunitas.'
        ],
        en: [
          'Regional tech community identities often fall into generic tropes. For NaraiCoder, we drew from the traditional Dayak Telawang shield as a symbol of protection and shared growth.',
          'Line proportions follow a strict geometric grid so the shield simultaneously forms code brackets and binary 1-0 notation.',
          'Three responsive lockups were then structured so the mark stays legible from 16px favicons up to stage backdrops.'
        ]
      }
    },
    {
      id: 'visi-komputer-kebun-hidroponik',
      topic: 'ai',
      status: { id: 'AI & RISET TERAPAN', en: 'APPLIED AI RESEARCH' },
      tone: 'forest',
      date: { id: '19 Okt 2026', en: 'Oct 19, 2026' },
      readTime: { id: '6 mnt baca', en: '6 min read' },
      title: {
        id: 'Computer Vision Sederhana untuk Pemantauan Usia Panen Hidroponik',
        en: 'Lightweight Computer Vision for Hydroponic Harvest Monitoring'
      },
      excerpt: {
        id: 'Eksperimen menghubungkan disiplin ilmu IT di MentayaSandbox dengan kebutuhan praktis meja tanam hidroponik Bapak di Omah Ijo.',
        en: 'Connecting applied IT research in MentayaSandbox with practical harvest tracking on Father’s hydroponic tables at Omah Ijo.'
      },
      body: {
        id: [
          'Di Omah Ijo, pembeli sering menanyakan kapan batch selada atau pakcoy berikutnya siap dipetik. Selain mencatat Hari Setelah Tanam secara manual, kami menguji segmentasi area tajuk daun dari kamera ponsel untuk memprediksi kesiapan panen.',
          'Dengan memetakan luasan piksel hijau terhadap jarak tanam pipa NFT, sistem memberi perkiraan berapa hari lagi meja tanam memasuki jendela siap jual.',
          'Pendekatan ini membuktikan bahwa eksperimen AI dapat langsung memberi manfaat nyata di halaman rumah sendiri.'
        ],
        en: [
          'At Omah Ijo, buyers frequently ask when the next batch of lettuce or bok choy will be ready. Alongside manual HST logs, we tested leaf-canopy segmentation from phone photos to estimate harvest readiness.',
          'By mapping green canopy area against fixed NFT pipe spacing, the workflow estimates how many days remain until harvest window.',
          'This shows applied AI can deliver real value right in a family backyard.'
        ]
      }
    }
  ]
};

function t(val) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[state.lang] || val.id || '';
}

function getRoute() {
  const raw = location.hash.slice(1) || '/';
  const parts = raw.split('/').filter(Boolean);
  if (!parts.length) return { page: 'home', id: null };
  const rawPage = parts[0];
  const page = rawPage === 'blog' ? 'catatan' : rawPage;
  const id = parts[1] || null;
  if (['ekosistem', 'karya', 'catatan', 'kontak'].includes(page)) {
    return { page, id };
  }
  return { page: 'home', id: null };
}

function getFilteredWorks() {
  if (state.filter === 'all') return DATA.works;
  return DATA.works.filter((w) => w.cat === state.filter);
}

function getFilteredPosts() {
  if (state.postFilter === 'all') return DATA.posts;
  return DATA.posts.filter((p) => p.topic === state.postFilter);
}

function brandMarkSvg() {
  return `
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <polygon points="12 3 19 8 19 16 12 21 5 16 5 8"/>
      <path d="M10 9.5 L8 12 L10 14.5"/>
      <path d="M14 9.5 L16 12 L14 14.5"/>
    </svg>
  `;
}

function heroIllustrationSvg() {
  return `
    <svg viewBox="0 0 430 340" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g stroke="var(--ink)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <rect x="28" y="88" width="178" height="142" rx="14" fill="var(--surface-white)"/>
        <line x1="28" y1="116" x2="206" y2="116"/>
        <circle cx="44" cy="102" r="2.6" fill="var(--accent-rust)"/>
        <circle cx="55" cy="102" r="2.6" fill="var(--surface-ochre)"/>
        <rect x="46" y="134" width="70" height="44" rx="6" fill="var(--surface-teal)"/>
        <path d="M58 164 L72 146 L86 158 L98 142" stroke="var(--ink)"/>
        <line x1="128" y1="140" x2="188" y2="140"/>
        <line x1="128" y1="154" x2="176" y2="154"/>
        <line x1="128" y1="168" x2="184" y2="168"/>
        <rect x="46" y="192" width="142" height="22" rx="11" fill="var(--surface-stone)"/>

        <path d="M206 130 L272 78" stroke-dasharray="5 5"/>
        <path d="M206 164 L276 168" stroke-dasharray="5 5"/>
        <path d="M206 202 L272 256" stroke-dasharray="5 5"/>

        <rect x="272" y="34" width="130" height="78" rx="14" fill="var(--surface-teal)"/>
        <path d="M298 64 L286 74 L298 84"/>
        <path d="M324 64 L336 74 L324 84"/>
        <circle cx="370" cy="73" r="14" fill="var(--surface-white)"/>
        <circle cx="370" cy="73" r="5" fill="var(--accent-rust)"/>

        <rect x="276" y="132" width="126" height="78" rx="14" fill="var(--surface-apricot)"/>
        <path d="M304 182 C304 158 374 158 374 182 Z" fill="var(--surface-white)"/>
        <line x1="296" y1="182" x2="382" y2="182"/>
        <circle cx="339" cy="153" r="4" fill="var(--accent-rust)"/>
        <path d="M324 146 C322 140 328 136 326 132"/>
        <path d="M352 146 C350 140 356 136 354 132"/>

        <rect x="272" y="230" width="130" height="78" rx="14" fill="var(--surface-leaf)"/>
        <path d="M336 286 C336 254 366 246 376 260 C384 274 358 292 336 286 Z" fill="var(--surface-white)"/>
        <path d="M336 286 C336 262 308 256 300 268 C294 280 318 292 336 286 Z" fill="var(--surface-ochre)"/>
        <line x1="336" y1="258" x2="336" y2="294"/>
      </g>
    </svg>
  `;
}

function journalSceneSvg() {
  return `
    <svg viewBox="0 0 260 190" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <g stroke="var(--ink)" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        <rect x="40" y="34" width="136" height="122" rx="12" fill="var(--surface-white)"/>
        <line x1="108" y1="34" x2="108" y2="156"/>
        <line x1="56" y1="60" x2="94" y2="60"/>
        <line x1="56" y1="76" x2="94" y2="76"/>
        <line x1="56" y1="92" x2="88" y2="92"/>
        <line x1="122" y1="60" x2="160" y2="60"/>
        <line x1="122" y1="76" x2="154" y2="76"/>
        <rect x="122" y="96" width="38" height="34" rx="6" fill="var(--surface-ochre)"/>
        <rect x="192" y="98" width="34" height="44" rx="8" fill="var(--surface-apricot)"/>
        <path d="M226 108 C238 108 238 128 226 128"/>
        <path d="M202 88 C200 80 206 76 204 70"/>
        <path d="M214 88 C212 80 218 76 216 70"/>
        <line x1="34" y1="164" x2="232" y2="164"/>
      </g>
    </svg>
  `;
}

function renderOchreCarouselContent() {
  const list = getFilteredWorks();
  const safeIndex = list.length ? ((state.slide % list.length) + list.length) % list.length : 0;
  state.slide = safeIndex;
  const w = list[safeIndex];
  const counterText = `${String(safeIndex + 1).padStart(2, '0')}/${String(list.length).padStart(2, '0')}`;

  return `
    <div class="ochre-stage" id="ochreStage">
      <div class="ochre-media">
        <img src="${w.thumb}" alt="${t(w.title)}" />
      </div>
      <div class="ochre-copy">
        <div class="ochre-meta">
          <span class="tag-pill-white">${t(w.catLabel)}</span>
          <span class="tag-pill-white">${w.specCode}</span>
          <span class="tag-pill-white">${w.year}</span>
        </div>
        <h3>${t(w.title)}</h3>
        <p>${t(w.summary)}</p>
        <div class="deliverables-row">
          ${w.deliverables.map((d) => `<span class="deliverable-chip">${d}</span>`).join('')}
        </div>
        <div class="ochre-foot">
          <a class="btn-pill btn-white" href="#/karya/${w.id}">
            ${state.lang === 'id' ? 'Buka Studi Kasus' : 'Open Case Study'}
          </a>
          <div class="carousel-controls">
            <button type="button" class="circle-btn" id="workPrev" aria-label="${
              state.lang === 'id' ? 'Karya sebelumnya' : 'Previous work'
            }">‹</button>
            <span class="slide-counter">${counterText}</span>
            <button type="button" class="circle-btn" id="workNext" aria-label="${
              state.lang === 'id' ? 'Karya berikutnya' : 'Next work'
            }">›</button>
          </div>
        </div>
      </div>
    </div>
    <div class="carousel-dots">
      ${list
        .map(
          (item, idx) => `
        <button
          type="button"
          class="dot-btn ${idx === safeIndex ? 'active' : ''}"
          data-slide-idx="${idx}"
          aria-label="${t(item.title)}"
        ></button>
      `
        )
        .join('')}
    </div>
  `;
}

function renderContactSection() {
  const isId = state.lang === 'id';
  return `
    <section class="contact-section" id="kontak-blok">
      <div class="contact-grid">
        <div class="contact-info">
          <h2>${isId ? 'Terhubung & Berkolaborasi' : 'Connect & Collaborate'}</h2>
          <p>${
            isId
              ? 'Terbuka untuk proyek pengembangan website, desain identitas, kolaborasi MentayaSandbox, atau pertanyaan seputar produk keluarga.'
              : 'Open for website engineering, identity design, MentayaSandbox research collaboration, or family catalog inquiries.'
          }</p>
          <div class="contact-items">
            <div class="contact-row">
              <span>${isId ? 'Email Utama' : 'Primary Email'}</span>
              <a href="mailto:ekosugengcahyadi@gmail.com">ekosugengcahyadi@gmail.com</a>
            </div>
            <div class="contact-row">
              <span>GitHub</span>
              <a href="https://github.com/cahyadies" target="_blank" rel="noopener noreferrer">github.com/cahyadies</a>
            </div>
            <div class="contact-row">
              <span>${isId ? 'Basis Domisili' : 'Base Location'}</span>
              <strong>Surabaya</strong>
            </div>
          </div>
        </div>

        <form class="contact-form" id="contactForm">
          <div class="form-field">
            <label for="cName">${isId ? 'Nama Lengkap' : 'Full Name'}</label>
            <input id="cName" type="text" required placeholder="${isId ? 'Masukkan nama Anda' : 'Enter your name'}" />
          </div>
          <div class="form-field">
            <label for="cTopic">${isId ? 'Topik Keperluan' : 'Inquiry Topic'}</label>
            <select id="cTopic">
              <option value="cahyadies">${isId ? 'Desain & Web (cahyadies)' : 'Design & Web (cahyadies)'}</option>
              <option value="MentayaSandbox">${isId ? 'Kolaborasi Riset (MentayaSandbox)' : 'Research (MentayaSandbox)'}</option>
              <option value="dalam.dapur">${isId ? 'Kuliner Ibu (dalam.dapur)' : "Mother's Kitchen (dalam.dapur)"}</option>
              <option value="Omah Ijo">${isId ? 'Hidroponik Bapak (Omah Ijo)' : "Father's Garden (Omah Ijo)"}</option>
            </select>
          </div>
          <div class="form-field">
            <label for="cMsg">${isId ? 'Pesan' : 'Message'}</label>
            <textarea id="cMsg" required placeholder="${
              isId ? 'Tuliskan ringkasan kebutuhan atau diskusi Anda...' : 'Write a brief summary of your inquiry...'
            }"></textarea>
          </div>
          <div>
            <button type="submit" class="btn-pill btn-dark">
              ${isId ? 'Kirim Pesan via Email' : 'Send Message via Email'}
            </button>
          </div>
        </form>
      </div>
    </section>
  `;
}

function renderHomeView() {
  const isId = state.lang === 'id';
  const filters = isId
    ? [
        { key: 'all', label: 'Semua (6)' },
        { key: 'design', label: 'Desain' },
        { key: 'web', label: 'Sistem Web' },
        { key: 'ai', label: 'Model AI' }
      ]
    : [
        { key: 'all', label: 'All (6)' },
        { key: 'design', label: 'Design' },
        { key: 'web', label: 'Web Systems' },
        { key: 'ai', label: 'AI Models' }
      ];

  return `
    <section class="hero-section">
      <div>
        <div class="eyebrow-pill">
          <span class="eyebrow-tag">SURABAYA</span>
          <span class="eyebrow-label">${
            isId ? 'ARSIP KARYA, AI & CATATAN PIKIRAN' : 'WORKS ARCHIVE, AI & NOTES'
          }</span>
        </div>
        <h1 class="hero-title">${
          isId
            ? 'Arsip dari hal-hal yang saya buat, eksplorasi, dan pelajari.'
            : "An archive of things I've made, explored, and learned."
        }</h1>
        <p class="hero-lead">${
          isId
            ? 'Catatan dan arsip karya seputar desain, website, eksperimen AI, dan proyek mandiri berbasis di Surabaya.'
            : 'Notes and work archive covering design, websites, applied AI, and independent projects based in Surabaya.'
        }</p>
      </div>
      <div class="hero-art">
        ${heroIllustrationSvg()}
      </div>
    </section>

    <section class="eco-grid">
      ${DATA.ecosystem
        .map(
          (unit) => `
        <article class="eco-card ${unit.tone}">
          <div>
            <div class="card-rule-head">
              <span class="square-glyph" aria-hidden="true"></span>
              <span class="eco-kicker">${t(unit.kicker)}</span>
            </div>
            <h3>${unit.name}</h3>
            <p>${t(unit.desc)}</p>
          </div>
          <div class="eco-card-foot">
            <a class="btn-pill btn-white" href="${unit.href}">${t(unit.cta)}</a>
          </div>
        </article>
      `
        )
        .join('')}
    </section>

    <section class="navy-spotlight">
      <div class="navy-head">
        <div>
          <h2>${isId ? 'Karya & Eksperimen Pilihan' : 'Selected Works & Experiments'}</h2>
          <a class="head-sub-link" href="#/karya">${
            isId ? 'Buka halaman arsip lengkap' : 'Open full works archive'
          }</a>
        </div>
        <div class="filter-pills" role="tablist">
          ${filters
            .map(
              (f) => `
            <button
              type="button"
              class="filter-pill ${state.filter === f.key ? 'active' : ''}"
              data-filter="${f.key}"
            >${f.label}</button>
          `
            )
            .join('')}
        </div>
      </div>
      <div id="workStageHost">${renderOchreCarouselContent()}</div>
    </section>

    <section class="journal-split">
      <div class="notes-panel">
        <div class="panel-top-row">
          <h2 class="notes-panel-title">${isId ? 'Catatan & Tulisan Terbaru' : 'Recent Notes & Essays'}</h2>
          <a class="panel-all-link" href="#/catatan">${isId ? 'Semua Catatan' : 'All Notes'}</a>
        </div>
        ${DATA.posts
          .map(
            (post) => `
          <a class="note-card" href="#/catatan/${post.id}">
            <span class="note-pill">${t(post.status)}</span>
            <h3 class="note-title">${t(post.title)}</h3>
            <p class="note-excerpt">${t(post.excerpt)}</p>
            <div class="note-foot">
              <span class="note-action ${post.tone}">
                ${isId ? 'Baca Catatan' : 'Read Note'}
              </span>
              <span class="note-date">${t(post.date)} · ${t(post.readTime)}</span>
            </div>
          </a>
        `
          )
          .join('')}
      </div>

      <div class="journal-side">
        <div class="leaf-art-box">
          <div class="leaf-art-inner">${journalSceneSvg()}</div>
        </div>
        <div class="apricot-note-box">
          <div>
            <div class="card-rule-head">
              <span class="square-glyph" aria-hidden="true"></span>
              <span class="eco-kicker">${isId ? 'KOLABORASI TERBUKA' : 'OPEN COLLABORATION'}</span>
            </div>
            <h3>${
              isId
                ? 'Diskusi Web, Identitas Visual & Riset Terapan'
                : 'Web Systems, Visual Identity & Applied Research'
            }</h3>
            <p>${
              isId
                ? 'Berbasis di Surabaya dengan keterhubungan aktif ke Sampit, Kalimantan Tengah.'
                : 'Based in Surabaya with active project roots in Sampit, Central Kalimantan.'
            }</p>
          </div>
          <div>
            <a class="btn-pill btn-white" href="#/kontak">${isId ? 'Mulai Diskusi' : 'Start a Conversation'}</a>
          </div>
        </div>
      </div>
    </section>

    ${renderContactSection()}
  `;
}

function renderEkosistemPage() {
  const isId = state.lang === 'id';
  return `
    <section class="page-banner">
      <div class="eyebrow-pill">
        <span class="eyebrow-tag">ECOSYSTEM</span>
        <span class="eyebrow-label">${isId ? '3 UNIT WEBSITE AKTIF' : '3 ACTIVE WEB UNITS'}</span>
      </div>
      <h1>${isId ? 'Ekosistem cahyadies' : 'The cahyadies Ecosystem'}</h1>
      <p>${
        isId
          ? 'Tiga situs web mandiri yang berjalan di bawah rumah induk cahyadies untuk riset IT, kuliner dapur Ibu, dan kebun hidroponik Bapak.'
          : 'Three dedicated websites connected under cahyadies covering IT research, Mother’s culinary catalog, and Father’s hydroponic garden.'
      }</p>
    </section>

    <section class="eco-page-list">
      ${DATA.ecosystem
        .map(
          (unit) => `
        <article class="eco-page-card ${unit.tone}">
          <div class="eco-page-main">
            <span class="eco-kicker">${t(unit.kicker)}</span>
            <h2>${unit.name}</h2>
            <p>${t(unit.desc)}</p>
            <div class="deliverables-row">
              ${unit.tags.map((tag) => `<span class="deliverable-chip">${tag}</span>`).join('')}
            </div>
          </div>

          <div class="eco-page-meta">
            <div class="eco-meta-box">
              <span>${isId ? 'Alamat Situs' : 'Live Domain'}</span>
              <strong>${unit.domain}</strong>
            </div>
            <div class="eco-meta-box">
              <span>${isId ? 'Basis Operasional' : 'Base'}</span>
              <strong>${t(unit.location)}</strong>
            </div>
            <a class="btn-pill btn-white" href="${unit.href}">${t(unit.cta)}</a>
          </div>
        </article>
      `
        )
        .join('')}
    </section>
  `;
}

function renderWorksPage() {
  const isId = state.lang === 'id';
  const filters = isId
    ? [
        { key: 'all', label: 'Semua (6)' },
        { key: 'design', label: 'Desain' },
        { key: 'web', label: 'Sistem Web' },
        { key: 'ai', label: 'Model AI' }
      ]
    : [
        { key: 'all', label: 'All (6)' },
        { key: 'design', label: 'Design' },
        { key: 'web', label: 'Web Systems' },
        { key: 'ai', label: 'AI Models' }
      ];

  const list = getFilteredWorks();
  const years = [...new Set(list.map((w) => w.year))];

  const cardsHtml = `
    <div class="works-card-grid">
      ${list
        .map(
          (w) => `
        <a class="work-card" href="#/karya/${w.id}">
          <div class="work-card-media">
            <img src="${w.thumb}" alt="${t(w.title)}" loading="lazy" />
          </div>
          <div class="work-card-body">
            <div class="work-card-badges">
              <span class="tag-pill-stone">${t(w.catLabel)}</span>
              <span class="tag-pill-stone">${w.year}</span>
              <span class="tag-pill-stone">${w.specCode}</span>
            </div>
            <h3>${t(w.title)}</h3>
            <p>${t(w.summary)}</p>
            <div class="work-card-foot">
              <span>${t(w.client)}</span>
              <span class="work-card-link">${isId ? 'Buka Studi Kasus' : 'Open Case Study'}</span>
            </div>
          </div>
        </a>
      `
        )
        .join('')}
    </div>
  `;

  const timelineHtml = `
    <div class="timeline-wrapper">
      ${years
        .map((yr) => {
          const yearItems = list.filter((w) => w.year === yr);
          return `
          <div class="timeline-group">
            <div class="timeline-year-badge">${yr}</div>
            <div class="timeline-list">
              ${yearItems
                .map(
                  (w) => `
                <a class="timeline-item" href="#/karya/${w.id}">
                  <span class="timeline-dot" aria-hidden="true"></span>
                  <div class="timeline-thumb">
                    <img src="${w.thumb}" alt="${t(w.title)}" loading="lazy" />
                  </div>
                  <div class="timeline-content">
                    <div class="work-card-badges">
                      <span class="tag-pill-stone">${t(w.catLabel)}</span>
                      <span class="tag-pill-stone">${w.specCode}</span>
                    </div>
                    <h3>${t(w.title)}</h3>
                    <p>${t(w.summary)}</p>
                    <div class="work-card-foot">
                      <span>${t(w.client)}</span>
                      <span class="work-card-link">${isId ? 'Lihat Rincian' : 'View Details'}</span>
                    </div>
                  </div>
                </a>
              `
                )
                .join('')}
            </div>
          </div>
        `;
        })
        .join('')}
    </div>
  `;

  return `
    <section class="page-banner">
      <div class="eyebrow-pill">
        <span class="eyebrow-tag">ARCHIVE</span>
        <span class="eyebrow-label">${isId ? 'PORTOFOLIO & EKSPERIMEN' : 'PORTFOLIO & EXPERIMENTS'}</span>
      </div>
      <h1>${isId ? 'Arsip Karya & Proyek' : 'Works & Project Archive'}</h1>
      <p>${
        isId
          ? 'Seluruh proyek desain identitas, sistem web keluarga, dan eksperimen AI yang tersimpan dalam urutan kronologis.'
          : 'Complete collection of identity systems, family web catalogs, and AI experiments organized chronologically.'
      }</p>
    </section>

    <div class="works-toolbar">
      <div class="filter-pills" role="tablist">
        ${filters
          .map(
            (f) => `
          <button
            type="button"
            class="filter-pill toolbar-filter ${state.filter === f.key ? 'active' : ''}"
            data-filter="${f.key}"
          >${f.label}</button>
        `
          )
          .join('')}
      </div>

      <div class="view-toggle" role="group" aria-label="${isId ? 'Mode tampilan' : 'View mode'}">
        <button
          type="button"
          class="view-btn ${state.workView === 'cards' ? 'active' : ''}"
          data-work-view="cards"
        >${isId ? 'Kartu' : 'Cards'}</button>
        <button
          type="button"
          class="view-btn ${state.workView === 'timeline' ? 'active' : ''}"
          data-work-view="timeline"
        >Timeline</button>
      </div>
    </div>

    ${state.workView === 'timeline' ? timelineHtml : cardsHtml}
  `;
}

function renderWorkDetailPage(id) {
  const isId = state.lang === 'id';
  const w = DATA.works.find((item) => item.id === id);
  if (!w) return renderWorksPage();
  const paragraphs = t(w.detail) || [];
  const related = DATA.works.filter((item) => item.id !== w.id).slice(0, 2);

  return `
    <article class="case-detail">
      <a class="back-pill" href="#/karya">${isId ? 'Kembali ke Daftar Karya' : 'Back to Works'}</a>

      <header class="case-head">
        <div class="work-card-badges">
          <span class="tag-pill-stone">${t(w.catLabel)}</span>
          <span class="tag-pill-stone">${w.specCode}</span>
          <span class="tag-pill-stone">${w.year}</span>
        </div>
        <h1>${t(w.title)}</h1>
        <p class="case-summary">${t(w.summary)}</p>
      </header>

      <div class="case-hero-img">
        <img src="${w.thumb}" alt="${t(w.title)}" />
      </div>

      <div class="modal-meta">
        <div class="modal-meta-box">
          <span>${isId ? 'Unit / Mitra' : 'Client / Unit'}</span>
          <strong>${t(w.client)}</strong>
        </div>
        <div class="modal-meta-box">
          <span>${isId ? 'Tahun' : 'Year'}</span>
          <strong>${w.year}</strong>
        </div>
        <div class="modal-meta-box">
          <span>${isId ? 'Keluaran' : 'Deliverables'}</span>
          <strong>${w.deliverables.join(', ')}</strong>
        </div>
      </div>

      <div class="case-prose">
        ${paragraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      ${
        w.gallery && w.gallery.length
          ? `<div class="modal-gallery">
              ${w.gallery
                .map(
                  (g) => `<figure>
                    <img src="${g.src}" alt="${t(g.cap)}" />
                    <figcaption>${t(g.cap)}</figcaption>
                  </figure>`
                )
                .join('')}
            </div>`
          : ''
      }

      <div class="related-strip">
        <h3>${isId ? 'Karya Lainnya' : 'More Works'}</h3>
        <div class="related-grid">
          ${related
            .map(
              (r) => `
            <a class="note-card" href="#/karya/${r.id}">
              <span class="tag-pill-stone">${t(r.catLabel)} · ${r.year}</span>
              <h4 class="note-title">${t(r.title)}</h4>
            </a>
          `
            )
            .join('')}
        </div>
      </div>
    </article>
  `;
}

function renderCatatanPage() {
  const isId = state.lang === 'id';
  const topics = isId
    ? [
        { key: 'all', label: 'Semua Tulisan' },
        { key: 'web', label: 'Arsitektur Web' },
        { key: 'design', label: 'Desain Identitas' },
        { key: 'ai', label: 'AI & Riset Terapan' }
      ]
    : [
        { key: 'all', label: 'All Essays' },
        { key: 'web', label: 'Web Architecture' },
        { key: 'design', label: 'Identity Design' },
        { key: 'ai', label: 'Applied AI' }
      ];

  const list = getFilteredPosts();

  return `
    <div class="medium-feed">
      <header class="medium-feed-head">
        <span class="tag-pill-stone">${isId ? 'CATATAN PIKIRAN' : 'JOURNAL & ESSAYS'}</span>
        <h1>${isId ? 'Catatan & Esai' : 'Notes & Writing'}</h1>
        <p>${
          isId
            ? 'Tulisan panjang seputar rekayasa web ringan, identitas visual lokal Kalimantan Tengah, dan eksperimen AI sehari-hari.'
            : 'Long-form notes on lightweight web architecture, regional visual identity, and practical AI experiments.'
        }</p>
        <div class="medium-topics" role="tablist">
          ${topics
            .map(
              (tp) => `
            <button
              type="button"
              class="topic-chip ${state.postFilter === tp.key ? 'active' : ''}"
              data-post-filter="${tp.key}"
            >${tp.label}</button>
          `
            )
            .join('')}
        </div>
      </header>

      <div class="medium-stream">
        ${list
          .map(
            (post) => `
          <article class="medium-story">
            <a class="medium-story-link" href="#/catatan/${post.id}">
              <div class="medium-byline">
                <span class="medium-avatar" aria-hidden="true">A</span>
                <span>Adies · ${isId ? 'di cahyadies' : 'in cahyadies'}</span>
                <span>·</span>
                <span>${t(post.date)}</span>
              </div>
              <h2>${t(post.title)}</h2>
              <p>${t(post.excerpt)}</p>
              <div class="medium-story-foot">
                <span class="note-pill">${t(post.status)}</span>
                <span class="medium-readtime">${t(post.readTime)}</span>
              </div>
            </a>
          </article>
        `
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderPostDetailPage(id) {
  const isId = state.lang === 'id';
  const post = DATA.posts.find((p) => p.id === id);
  if (!post) return renderCatatanPage();
  const paragraphs = t(post.body) || [];
  const otherPosts = DATA.posts.filter((p) => p.id !== post.id);

  return `
    <article class="medium-article">
      <a class="back-pill" href="#/catatan">${isId ? 'Semua Catatan' : 'All Notes'}</a>

      <header class="medium-article-head">
        <span class="note-pill">${t(post.status)}</span>
        <h1>${t(post.title)}</h1>
        <p class="medium-subtitle">${t(post.excerpt)}</p>
        <div class="medium-author-bar">
          <span class="medium-avatar large" aria-hidden="true">A</span>
          <div>
            <strong>Adies · cahyadies.</strong>
            <span>${t(post.date)} · ${t(post.readTime)}</span>
          </div>
        </div>
      </header>

      <div class="medium-prose">
        ${paragraphs.map((p) => `<p>${p}</p>`).join('')}
      </div>

      <section class="related-strip">
        <h3>${isId ? 'Tulisan Lainnya di Catatan' : 'More from Notes'}</h3>
        <div class="medium-stream">
          ${otherPosts
            .map(
              (op) => `
            <article class="medium-story">
              <a class="medium-story-link" href="#/catatan/${op.id}">
                <div class="medium-byline">
                  <span>${t(op.date)}</span>
                  <span>·</span>
                  <span>${t(op.readTime)}</span>
                </div>
                <h2>${t(op.title)}</h2>
              </a>
            </article>
          `
            )
            .join('')}
        </div>
      </section>
    </article>
  `;
}

function renderKontakPage() {
  const isId = state.lang === 'id';
  return `
    <section class="page-banner">
      <div class="eyebrow-pill">
        <span class="eyebrow-tag">CONTACT</span>
        <span class="eyebrow-label">${isId ? 'SURABAYA & SAMPIT' : 'SURABAYA & SAMPIT'}</span>
      </div>
      <h1>${isId ? 'Kontak & Kolaborasi' : 'Contact & Collaboration'}</h1>
      <p>${
        isId
          ? 'Hubungi langsung melalui email atau formulir untuk diskusi proyek web, desain identitas, riset MentayaSandbox, maupun pemesanan unit keluarga.'
          : 'Reach out directly for web projects, visual identity work, MentayaSandbox research collaboration, or family catalog inquiries.'
      }</p>
    </section>

    ${renderContactSection()}
  `;
}

function renderPage(options = {}) {
  const keepScroll = Boolean(options && options.keepScroll);
  const savedY = window.scrollY;
  const route = getRoute();
  const isId = state.lang === 'id';
  const navLabels = isId
    ? { eco: 'Ekosistem', works: 'Karya', notes: 'Catatan', contact: 'Kontak' }
    : { eco: 'Ecosystem', works: 'Works', notes: 'Notes', contact: 'Contact' };

  const themeIconSvg =
    state.theme === 'dark'
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2"></path><path d="M12 20v2"></path><path d="m4.93 4.93 1.41 1.41"></path><path d="m17.66 17.66 1.41 1.41"></path><path d="M2 12h2"></path><path d="M20 12h2"></path><path d="m6.34 17.66-1.41 1.41"></path><path d="m19.07 4.93-1.41 1.41"></path></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path></svg>`;

  let mainHtml = '';
  if (route.page === 'ekosistem') {
    mainHtml = renderEkosistemPage();
  } else if (route.page === 'karya') {
    mainHtml = route.id ? renderWorkDetailPage(route.id) : renderWorksPage();
  } else if (route.page === 'catatan') {
    mainHtml = route.id ? renderPostDetailPage(route.id) : renderCatatanPage();
  } else if (route.page === 'kontak') {
    mainHtml = renderKontakPage();
  } else {
    mainHtml = renderHomeView();
  }

  const app = document.getElementById('app');
  if (!app) return;

  app.innerHTML = `
    <div class="page-shell">
      <div class="topbar-wrap">
        <header class="topbar">
          <a class="brand" href="#/">
            <span class="brand-mark">${brandMarkSvg()}</span>
            <span>cahyadies.</span>
          </a>

          <nav class="nav-center" aria-label="Navigasi Utama">
            <a class="nav-link ${route.page === 'ekosistem' ? 'active' : ''}" href="#/ekosistem">${navLabels.eco}</a>
            <a class="nav-link ${route.page === 'karya' ? 'active' : ''}" href="#/karya">${navLabels.works}</a>
            <a class="nav-link ${route.page === 'catatan' ? 'active' : ''}" href="#/catatan">${navLabels.notes}</a>
          </nav>

          <div class="nav-right">
            <button type="button" class="lang-pill" id="langBtn" aria-label="Toggle language">
              ${isId ? 'EN' : 'ID'}
            </button>
            <button type="button" class="theme-pill" id="themeBtn" aria-label="${
              state.theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
            }">
              ${themeIconSvg}
            </button>
            <a class="nav-cta-text ${route.page === 'kontak' ? 'active' : ''}" href="#/kontak">${navLabels.contact}</a>
            <button type="button" class="menu-toggle" id="menuBtn" aria-label="Menu" aria-expanded="${state.mobileOpen}">
              ☰
            </button>
          </div>
        </header>

        <div class="mobile-drawer" id="mobileDrawer" ${state.mobileOpen ? '' : 'hidden'}>
          <a class="nav-link ${route.page === 'ekosistem' ? 'active' : ''}" href="#/ekosistem">${navLabels.eco}</a>
          <a class="nav-link ${route.page === 'karya' ? 'active' : ''}" href="#/karya">${navLabels.works}</a>
          <a class="nav-link ${route.page === 'catatan' ? 'active' : ''}" href="#/catatan">${navLabels.notes}</a>
          <a class="nav-link ${route.page === 'kontak' ? 'active' : ''}" href="#/kontak">${navLabels.contact}</a>
        </div>
      </div>

      ${mainHtml}

      <footer class="site-footer">
        <span>Copyright 2026 cahyadies. - Surabaya.</span>
        <div class="footer-links">
          <a href="#/ekosistem">${navLabels.eco}</a>
          <a href="#/karya">${navLabels.works}</a>
          <a href="#/catatan">${navLabels.notes}</a>
          <a href="https://mentayasandbox.vercel.app/">MentayaSandbox</a>
          <a href="https://dalamdapur.vercel.app/">dalam.dapur</a>
          <a href="https://omahijo.vercel.app/">Omah Ijo</a>
        </div>
      </footer>
    </div>
  `;

  bindPageEvents(route);
  if (keepScroll) {
    window.scrollTo({ top: savedY, behavior: 'auto' });
  } else if (options.scrollTop) {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function bindCarouselEvents() {
  document.getElementById('workPrev')?.addEventListener('click', () => {
    state.slide -= 1;
    updateCarouselOnly();
  });

  document.getElementById('workNext')?.addEventListener('click', () => {
    state.slide += 1;
    updateCarouselOnly();
  });

  document.querySelectorAll('[data-slide-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.slide = Number(btn.getAttribute('data-slide-idx') || 0);
      updateCarouselOnly();
    });
  });

  const stage = document.getElementById('ochreStage');
  if (stage) {
    let startX = 0;
    let pointerDown = false;
    stage.addEventListener('pointerdown', (e) => {
      pointerDown = true;
      startX = e.clientX;
    });
    stage.addEventListener('pointerup', (e) => {
      if (!pointerDown) return;
      pointerDown = false;
      const dx = e.clientX - startX;
      if (dx <= -45) {
        state.slide += 1;
        updateCarouselOnly();
      } else if (dx >= 45) {
        state.slide -= 1;
        updateCarouselOnly();
      }
    });
  }
}

function updateCarouselOnly() {
  const host = document.getElementById('workStageHost');
  if (!host) return;
  host.innerHTML = renderOchreCarouselContent();
  bindCarouselEvents();
}

function bindPageEvents(route) {
  document.getElementById('langBtn')?.addEventListener('click', () => {
    state.lang = state.lang === 'id' ? 'en' : 'id';
    document.documentElement.lang = state.lang;
    localStorage.setItem('cahyadies_lang', state.lang);
    renderPage({ keepScroll: true });
  });

  document.getElementById('themeBtn')?.addEventListener('click', () => {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme();
    renderPage({ keepScroll: true });
  });

  document.getElementById('menuBtn')?.addEventListener('click', () => {
    state.mobileOpen = !state.mobileOpen;
    const drawer = document.getElementById('mobileDrawer');
    if (drawer) drawer.hidden = !state.mobileOpen;
  });

  document.querySelectorAll('#mobileDrawer a').forEach((link) => {
    link.addEventListener('click', () => {
      state.mobileOpen = false;
      const drawer = document.getElementById('mobileDrawer');
      if (drawer) drawer.hidden = true;
    });
  });

  document.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.filter = btn.getAttribute('data-filter') || 'all';
      state.slide = 0;
      if (route.page === 'karya') {
        renderPage({ keepScroll: true });
      } else {
        document.querySelectorAll('[data-filter]').forEach((b) => {
          b.classList.toggle('active', b === btn);
        });
        updateCarouselOnly();
      }
    });
  });

  document.querySelectorAll('[data-work-view]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.workView = btn.getAttribute('data-work-view') || 'cards';
      renderPage({ keepScroll: true });
    });
  });

  document.querySelectorAll('[data-post-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.postFilter = btn.getAttribute('data-post-filter') || 'all';
      renderPage({ keepScroll: true });
    });
  });

  document.getElementById('contactForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('cName')?.value || '';
    const topic = document.getElementById('cTopic')?.value || '';
    const msg = document.getElementById('cMsg')?.value || '';
    const subject = encodeURIComponent(`[cahyadies] ${topic} - ${name}`);
    const body = encodeURIComponent(`Halo Adies,\n\nNama: ${name}\nTopik: ${topic}\n\n${msg}`);
    window.location.href = `mailto:ekosugengcahyadi@gmail.com?subject=${subject}&body=${body}`;
  });

  bindCarouselEvents();
}

window.addEventListener('hashchange', () => {
  state.mobileOpen = false;
  renderPage({ scrollTop: true });
});

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.lang = state.lang;
  applyTheme();
  renderPage({ scrollTop: false });
});
