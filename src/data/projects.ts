import type { SiteLanguage } from '@/data/navigation';

export type ProjectCategory = 'residential' | 'commercial';

export interface ProjectImage {
  src: string;
  width: number;
  height: number;
  caption: Record<SiteLanguage, string>;
  alt: Record<SiteLanguage, string>;
}

export interface ConceptProject {
  slug: string;
  category: ProjectCategory;
  featured: boolean;
  statusLabel: Record<SiteLanguage, string>;
  title: Record<SiteLanguage, string>;
  projectType: Record<SiteLanguage, string>;
  roomType: Record<SiteLanguage, string>;
  roomTypes: Record<SiteLanguage, string[]>;
  style: string;
  locationLabel: Record<SiteLanguage, string>;
  summary: Record<SiteLanguage, string>;
  conceptOverview: Record<SiteLanguage, string>;
  designApproach: Record<SiteLanguage, string[]>;
  materials: string[];
  image: {
    src: string;
    width: number;
    height: number;
    alt: Record<SiteLanguage, string>;
  };
  gallery: ProjectImage[];
}

// All project entries are conceptual interior studies for portfolio demonstration.
// Visuals in public/images/projects/ are local AI concept visualizations and SVG architectural concepts.
export const projects: ConceptProject[] = [
  {
    slug: 'quiet-japandi-residence',
    category: 'residential',
    featured: true,
    statusLabel: {
      id: 'Concept Project',
      en: 'Concept Project',
    },
    title: {
      id: 'Quiet Japandi Residence',
      en: 'Quiet Japandi Residence',
    },
    projectType: {
      id: 'Hunian Utama — Ruang Keluarga & Makan',
      en: 'Private Residence — Living & Dining',
    },
    roomType: {
      id: 'Ruang Keluarga & Ruang Makan Terbuka',
      en: 'Open-Plan Living & Dining',
    },
    roomTypes: {
      id: ['Ruang Keluarga', 'Ruang Makan', 'Area Baca & Dapur Terbuka'],
      en: ['Living Area', 'Dining Zone', 'Open Pantry & Reading Corner'],
    },
    style: 'Warm Japandi',
    locationLabel: {
      id: 'Studi Konsep Hunian',
      en: 'Residential Concept Study',
    },
    summary: {
      id: 'Konsep ruang keluarga dan ruang makan bernuansa tenang yang mengandalkan tirai linen, dinding limewash hangat, dan kayu walnut alami.',
      en: 'A serene open-plan living and dining study built around filtered daylight, warm limewash walls, and natural walnut joinery.',
    },
    conceptOverview: {
      id: 'Studi ini mengeksplorasi bagaimana area keluarga dan ruang makan dapat menyatu tanpa terasa penuh. Pencahayaan alami disaring lewat tirai linen tipis agar bayangan ruang terasa lembut sepanjang hari, sementara langit-langit berkantong lampu hangat memberi transisi nyaman saat malam tiba.',
      en: 'This study explores how a living room and dining zone can share one calm footprint without visual clutter. Sheer linen drapery softens daytime glare, while recessed ceiling coves provide warm ambient lighting after dusk.',
    },
    designApproach: {
      id: [
        'Penataan furnitur berprofil rendah agar garis pandang ke jendela tetap terbuka luas.',
        'Perpaduan kursi rotan anyam dan meja makan kayu solid untuk menjaga kesan ringan sekaligus hangat.',
        'Konsol penyimpanan tertutup di sepanjang dinding agar perlengkapan harian tetap rapi.',
      ],
      en: [
        'Low-profile seating maintains clear sightlines toward natural window openings.',
        'Woven rattan chairs lighten the visual weight around a solid walnut dining table.',
        'Closed credenza storage along the perimeter wall keeps everyday household items out of sight.',
      ],
    },
    materials: ['Natural Walnut', 'Limewash Sand', 'Sheer Linen', 'Honed Travertine'],
    image: {
      src: '/images/projects/concept-senja-living.jpg',
      width: 1152,
      height: 864,
      alt: {
        id: 'Visualisasi konseptual Quiet Japandi Residence menampilkan meja makan kayu walnut, kursi rotan, tirai linen, dan sofa bertekstur lembut.',
        en: 'Concept visualization of Quiet Japandi Residence featuring a walnut dining table, woven rattan chairs, sheer linen curtains, and soft lounge seating.',
      },
    },
    gallery: [
      {
        src: '/images/projects/concept-senja-living.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Perspektif utama ruang makan dan area duduk terbuka',
          en: 'Primary perspective of the open dining and lounge zone',
        },
        alt: {
          id: 'Visualisasi konseptual ruang makan dan ruang keluarga bergaya Warm Japandi dengan pencahayaan alami.',
          en: 'Concept visualization of the open warm Japandi dining and living room in morning daylight.',
        },
      },
      {
        src: '/images/hero-japandi-concept.jpg',
        width: 1344,
        height: 756,
        caption: {
          id: 'Studi sudut ruang duduk dengan rak kayu oak terintegrasi',
          en: 'Lounge corner study with built-in natural oak shelving',
        },
        alt: {
          id: 'Visualisasi konseptual sudut ruang duduk dengan rak kayu oak terpasang, sofa oatmeal, dan meja travertine-walnut.',
          en: 'Concept visualization of the lounge seating area with built-in oak shelving, oatmeal sofa, and travertine-walnut table.',
        },
      },
    ],
  },
  {
    slug: 'warm-family-living',
    category: 'residential',
    featured: false,
    statusLabel: {
      id: 'Concept Project',
      en: 'Concept Project',
    },
    title: {
      id: 'Warm Family Living',
      en: 'Warm Family Living',
    },
    projectType: {
      id: 'Hunian Keluarga — Lounge & Dapur Terhubung',
      en: 'Family Residence — Lounge & Connected Kitchen',
    },
    roomType: {
      id: 'Ruang Keluarga & Dapur Kustom',
      en: 'Family Lounge & Bespoke Kitchen',
    },
    roomTypes: {
      id: ['Ruang Duduk Keluarga', 'Dapur Island', 'Area Sarapan'],
      en: ['Family Lounge', 'Island Kitchen', 'Breakfast Bar'],
    },
    style: 'Warm Contemporary',
    locationLabel: {
      id: 'Studi Konsep Hunian',
      en: 'Residential Concept Study',
    },
    summary: {
      id: 'Ruang berkumpul keluarga yang mengutamakan kenyamanan duduk, sirkulasi lapang, dan keterhubungan visual dengan area dapur serta taman.',
      en: 'A welcoming family living and kitchen concept prioritizing generous seating comfort, clear circulation, and courtyard daylight.',
    },
    conceptOverview: {
      id: 'Dirancang untuk aktivitas bersama sepanjang hari, konsep Warm Family Living memadukan sofa sectional berlapis linen lembut dengan rak pajang berkapasitas besar serta dapur island beraksen kayu beralur agar penghuni tetap terhubung saat memasak maupun bersantai.',
      en: 'Shaped around everyday family routines, Warm Family Living pairs an inviting linen sectional and full-height oak display joinery with a fluted walnut island kitchen so cooking and relaxing remain naturally connected.',
    },
    designApproach: {
      id: [
        'Sirkulasi lapang di antara sofa, meja kopi batu travertine, dan konsol media tanpa sudut sempit.',
        'Kombinasi kabinet matte ivory dan island kayu walnut beralur untuk menyeimbangkan kebersihan visual dengan tekstur hangat.',
        'Pencahayaan tidak langsung pada plafon dan backsplash untuk suasana sore yang menenangkan.',
      ],
      en: [
        'Generous walkway clearances around the sectional and travertine table keep movement effortless.',
        'Matte ivory pantry cabinetry offsets a curved fluted walnut island for warmth without visual heaviness.',
        'Layered indirect cove and under-cabinet lighting shift smoothly from bright daytime utility to calm evening warmth.',
      ],
    },
    materials: ['Oatmeal Linen', 'Fluted Walnut', 'White Oak', 'Cream Travertine'],
    image: {
      src: '/images/projects/concept-warm-family-living.jpg',
      width: 1152,
      height: 864,
      alt: {
        id: 'Visualisasi konseptual Warm Family Living menampilkan sofa L linen lembut, rak buku kayu oak, konsol walnut, dan karpet tenun hangat.',
        en: 'Concept visualization of Warm Family Living featuring an oatmeal linen L-shaped sofa, built-in oak bookcase, walnut console, and woven rug.',
      },
    },
    gallery: [
      {
        src: '/images/projects/concept-warm-family-living.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Area duduk keluarga dengan pencahayaan cove hangat',
          en: 'Family seating zone with indirect ceiling cove lighting',
        },
        alt: {
          id: 'Visualisasi konseptual ruang keluarga nyaman dengan sofa sectional linen dan rak oak.',
          en: 'Concept visualization of a comfortable family lounge with linen sectional and oak shelving.',
        },
      },
      {
        src: '/images/projects/concept-teduh-kitchen.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Koneksi area dapur island dan meja sarapan menghadap taman',
          en: 'Connected kitchen island and breakfast bar facing courtyard daylight',
        },
        alt: {
          id: 'Visualisasi konseptual dapur kustom dengan island kayu walnut beralur, permukaan travertine, dan pintu kaca taman.',
          en: 'Concept visualization of a bespoke kitchen with fluted walnut island, honed travertine surfaces, and courtyard doors.',
        },
      },
    ],
  },
  {
    slug: 'urban-compact-home',
    category: 'residential',
    featured: true,
    statusLabel: {
      id: 'Concept Project',
      en: 'Concept Project',
    },
    title: {
      id: 'Urban Compact Home',
      en: 'Urban Compact Home',
    },
    projectType: {
      id: 'Hunian Kompak — Penyimpanan & Area Makan Terpadu',
      en: 'Compact Residence — Integrated Storage & Dining',
    },
    roomType: {
      id: 'Apartemen / Hunian Kompak Multifungsi',
      en: 'Compact Apartment Living & Dining Nook',
    },
    roomTypes: {
      id: ['Dinding Penyimpanan Terpadu', 'Sudut Makan Bangku Terpasang', 'Area Dapur Ringkas'],
      en: ['Full-Height Storage Wall', 'Built-In Banquette Dining', 'Compact Pantry'],
    },
    style: 'Japandi Minimalist',
    locationLabel: {
      id: 'Studi Konsep Hunian',
      en: 'Residential Concept Study',
    },
    summary: {
      id: 'Solusi interior untuk ruang hunian terbatas yang memaksimalkan lemari tanam setinggi plafon dan sudut makan terintegrasi agar sirkulasi tetap lega.',
      en: 'A space-conscious apartment study pairing full-height oak storage joinery with a built-in walnut banquette to keep compact footprints uncluttered.',
    },
    conceptOverview: {
      id: 'Pada luas hunian yang terbatas, kunci kenyamanan terletak pada pengurangan furnitur lepas yang memakan ruang gerak. Konsep Urban Compact Home menyatukan kebutuhan lemari penyimpanan hingga plafon dengan bangku makan sudut yang rapi di dekat jendela.',
      en: 'In compact urban floor plans, breathing room depends on eliminating bulky freestanding pieces. Urban Compact Home consolidates household storage into a flush floor-to-ceiling oak wall beside a tailored window dining banquette.',
    },
    designApproach: {
      id: [
        'Kabinet flush tanpa handle menonjol hingga plafon untuk memaksimalkan kapasitas simpan tanpa kesan penuh.',
        'Rak pajang terbuka berlampu LED hangat memecah bidang kayu besar agar tetap ringan.',
        'Bangku makan sudut terpasang menghemat ruang tarik kursi dan memanfaatkan cahaya jendela.',
      ],
      en: [
        'Handle-less full-height oak cabinetry maximizes vertical storage while reading like a calm architectural wall.',
        'Illuminated open display niches break up the tall joinery massing with subtle warmth.',
        'A built-in corner walnut banquette saves chair-clearance depth while framing natural window light.',
      ],
    },
    materials: ['Natural Oak Veneer', 'Smoked Walnut', 'Ivory Limewash', 'Woven Linen'],
    image: {
      src: '/images/projects/concept-urban-compact-home.jpg',
      width: 1152,
      height: 864,
      alt: {
        id: 'Visualisasi konseptual Urban Compact Home dengan lemari oak setinggi plafon, rak pajang berlampu hangat, dan sudut meja makan bangku walnut.',
        en: 'Concept visualization of Urban Compact Home showing floor-to-ceiling oak storage cabinets, warm lit shelves, and an integrated walnut dining nook.',
      },
    },
    gallery: [
      {
        src: '/images/projects/concept-urban-compact-home.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Integrasi lemari penyimpanan penuh dan sudut makan hemat ruang',
          en: 'Integrated storage wall and space-saving window dining nook',
        },
        alt: {
          id: 'Visualisasi konseptual ruang hunian kompak dengan penyimpanan oak dan sudut makan walnut.',
          en: 'Concept visualization of a compact apartment interior with oak joinery and walnut dining bench.',
        },
      },
      {
        src: '/images/projects/concept-teduh-kitchen.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Alternatif penataan pantry ringkas bernuansa ivory dan walnut',
          en: 'Complementary compact pantry study in matte ivory and fluted walnut',
        },
        alt: {
          id: 'Visualisasi konseptual dapur ringkas bernuansa ivory dan kayu walnut.',
          en: 'Concept visualization of a compact pantry in matte ivory and walnut.',
        },
      },
    ],
  },
  {
    slug: 'collaborative-office-suite',
    category: 'commercial',
    featured: true,
    statusLabel: {
      id: 'Concept Project',
      en: 'Concept Project',
    },
    title: {
      id: 'Collaborative Office Suite',
      en: 'Collaborative Office Suite',
    },
    projectType: {
      id: 'Ruang Kerja Komersial — Ruang Rapat & Lounge',
      en: 'Commercial Interior — Meeting & Studio Lounge',
    },
    roomType: {
      id: 'Ruang Rapat & Lounge Kolaboratif',
      en: 'Studio Meeting & Lounge Area',
    },
    roomTypes: {
      id: ['Ruang Rapat Utama', 'Sudut Lounge Diskusi Santai', 'Kabinet Arsip Studio'],
      en: ['Main Meeting Table', 'Informal Lounge Corner', 'Studio Storage Wall'],
    },
    style: 'Warm Contemporary',
    locationLabel: {
      id: 'Studi Konsep Komersial',
      en: 'Commercial Concept Study',
    },
    summary: {
      id: 'Ruang kerja butik yang menyeimbangkan area diskusi formal dan sudut duduk santai melalui panel akustik kayu serta palet sage lembut.',
      en: 'A boutique workplace concept balancing formal discussion and relaxed seating with ribbed timber acoustics and muted sage plaster.',
    },
    conceptOverview: {
      id: 'Collaborative Office Suite dirancang untuk studio atau kantor yang menginginkan suasana diskusi yang fokus namun tidak kaku. Dinding panel kisi kayu membantu meredam gema percakapan, sementara bukaan jendela tinggi menjaga kesegaran ruang sepanjang jam kerja.',
      en: 'Collaborative Office Suite is framed for studios and offices seeking focused yet approachable team gatherings. Vertical timber slats temper room acoustics, while tall framed windows bring abundant daylight across the workspace.',
    },
    designApproach: {
      id: [
        'Panel kisi kayu vertikal dipadukan plaster sage untuk menghadirkan kehangatan akustik tanpa kesan kantor korporat yang dingin.',
        'Meja rapat kayu walnut panjang dengan tiga lampu gantung merata untuk kejernihan visual di atas permukaan kerja.',
        'Sudut lounge berlapis kain lembut di belakang ruang memberi opsi diskusi informal.',
      ],
      en: [
        'Vertical ribbed oak paneling flanked by muted sage walls adds acoustic texture and calm character.',
        'A generous walnut meeting table anchored beneath three warm pendants creates a clear collaborative centerpiece.',
        'An adjacent upholstered lounge corner supports informal one-on-one conversations.',
      ],
    },
    materials: ['Ribbed Oak', 'Sage Mineral Plaster', 'Walnut Table', 'Cream Bouclé'],
    image: {
      src: '/images/projects/concept-karsa-workspace.jpg',
      width: 1152,
      height: 864,
      alt: {
        id: 'Visualisasi konseptual Collaborative Office Suite dengan meja rapat walnut panjang, kursi bouclé, panel kisi kayu, dan dinding sage lembut.',
        en: 'Concept visualization of Collaborative Office Suite featuring a long walnut conference table, bouclé chairs, ribbed wood wall, and sage plaster accents.',
      },
    },
    gallery: [
      {
        src: '/images/projects/concept-karsa-workspace.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Ruang rapat utama dengan panel akustik kayu dan sudut lounge di latar belakang',
          en: 'Primary meeting suite with acoustic timber wall and adjacent lounge zone',
        },
        alt: {
          id: 'Visualisasi konseptual ruang rapat dan lounge kantor bergaya Warm Contemporary.',
          en: 'Concept visualization of the warm contemporary meeting room and lounge.',
        },
      },
      {
        src: '/images/projects/concept-contemporary-workplace.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Koneksi menuju zona workstation fokus dengan pembatas felt akustik',
          en: 'Connection to the focus workstation zone with felt acoustic dividers',
        },
        alt: {
          id: 'Visualisasi konseptual area kerja bersama dengan meja oak dan penyekat felt hijau sage.',
          en: 'Concept visualization of the adjacent workstation area with oak desks and sage felt dividers.',
        },
      },
    ],
  },
  {
    slug: 'contemporary-workplace',
    category: 'commercial',
    featured: false,
    statusLabel: {
      id: 'Concept Project',
      en: 'Concept Project',
    },
    title: {
      id: 'Contemporary Workplace',
      en: 'Contemporary Workplace',
    },
    projectType: {
      id: 'Ruang Kerja Komersial — Zona Fokus Harian',
      en: 'Commercial Interior — Daily Focus Workstations',
    },
    roomType: {
      id: 'Area Workstation Terbuka & Penyimpanan Arsip',
      en: 'Open Workstation Zone & Built-In Storage',
    },
    roomTypes: {
      id: ['Meja Kerja Tim', 'Penyekat Akustik Meja', 'Lemari Arsip & Referensi'],
      en: ['Shared Oak Desks', 'Acoustic Desk Dividers', 'Reference & File Cabinetry'],
    },
    style: 'Warm Contemporary',
    locationLabel: {
      id: 'Studi Konsep Komersial',
      en: 'Commercial Concept Study',
    },
    summary: {
      id: 'Interior kantor yang tertata dan tenang, memadukan meja kayu oak bersekat felt akustik sage dengan lemari arsip terintegrasi.',
      en: 'A composed everyday workplace combining shared oak desks, muted sage acoustic dividers, and flush perimeter storage.',
    },
    conceptOverview: {
      id: 'Contemporary Workplace menyoroti bagaimana ruang kerja terbuka tetap terasa rapi dan mendukung konsentrasi. Sekat meja berlapis felt berwarna sage dan oatmeal memberi batas visual yang halus, sementara kabinet tinggi di dinding samping menjaga dokumen kerja tetap teratur.',
      en: 'Contemporary Workplace shows how an open office can remain calm and conducive to daily focus. Soft felt dividers in sage and oatmeal establish gentle personal boundaries, while built-in timber cabinetry keeps supplies neatly stowed.',
    },
    designApproach: {
      id: [
        'Jalur kabel terintegrasi di tengah meja menjaga permukaan kerja tetap bersih dari kabel berserakan.',
        'Lampu gantung linear memberikan pencahayaan merata tanpa silau ke seluruh meja kerja.',
        'Kombinasi penyimpanan tertutup dan rak terbuka memudahkan akses buku referensi studio.',
      ],
      en: [
        'Recessed desktop cable trays keep shared work surfaces visually calm and organized.',
        'Linear architectural pendants deliver even, glare-free illumination across workbenches.',
        'Mixed closed cabinets and open shelving keep studio binders and reference objects accessible yet tidy.',
      ],
    },
    materials: ['White Oak', 'Sage Acoustic Felt', 'Warm Limewash', 'Powder-Coated Steel'],
    image: {
      src: '/images/projects/concept-contemporary-workplace.jpg',
      width: 1152,
      height: 864,
      alt: {
        id: 'Visualisasi konseptual Contemporary Workplace dengan meja kerja kayu oak, pembatas felt sage, lampu linear, dan kabinet kayu tinggi.',
        en: 'Concept visualization of Contemporary Workplace featuring shared oak desks, sage felt dividers, linear pendant lights, and built-in timber storage.',
      },
    },
    gallery: [
      {
        src: '/images/projects/concept-contemporary-workplace.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Zona workstation harian dengan pencahayaan alami dan sekat felt akustik',
          en: 'Daily workstation zone with daylighting and acoustic felt partitions',
        },
        alt: {
          id: 'Visualisasi konseptual area meja kerja kantor bergaya Warm Contemporary.',
          en: 'Concept visualization of the warm contemporary office workstation area.',
        },
      },
      {
        src: '/images/projects/concept-karsa-workspace.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Zona rapat tim yang terhubung langsung dengan area kerja',
          en: 'Adjacent team meeting suite connected to the main work zone',
        },
        alt: {
          id: 'Visualisasi konseptual ruang rapat kantor dengan meja walnut dan panel kisi kayu.',
          en: 'Concept visualization of the adjacent meeting room with walnut table and ribbed wood wall.',
        },
      },
    ],
  },
  {
    slug: 'welcoming-office-reception',
    category: 'commercial',
    featured: false,
    statusLabel: {
      id: 'Concept Visualization',
      en: 'Concept Visualization',
    },
    title: {
      id: 'Welcoming Office Reception',
      en: 'Welcoming Office Reception',
    },
    projectType: {
      id: 'Ruang Kerja Komersial — Area Penerimaan & Tunggu',
      en: 'Commercial Interior — Reception & Waiting Lounge',
    },
    roomType: {
      id: 'Lobi Penerimaan Tamu & Ruang Tunggu',
      en: 'Front Reception Desk & Guest Waiting Area',
    },
    roomTypes: {
      id: ['Meja Resepsionis Kustom', 'Bangku Tunggu Tamu', 'Dinding Latar Bertekstur'],
      en: ['Bespoke Reception Counter', 'Guest Waiting Bench', 'Textured Backdrop Wall'],
    },
    style: 'Warm Contemporary / Japandi',
    locationLabel: {
      id: 'Studi Konsep Komersial (Ilustrasi Arsitektural)',
      en: 'Commercial Concept Study (Architectural Illustration)',
    },
    summary: {
      id: 'Area penerimaan dan ruang tunggu kantor yang memadukan meja resepsionis walnut beralur, permukaan travertine, dan nuansa hangat yang profesional.',
      en: 'A composed commercial reception and waiting zone pairing a fluted walnut desk, honed travertine top, and warm architectural lighting.',
    },
    conceptOverview: {
      id: 'Kesan pertama sebuah ruang komersial dibentuk sejak tamu melangkah masuk ke lobi. Studi ilustrasi arsitektural ini menekankan keterbacaan alur resepsionis, pencahayaan dinding yang lembut, serta dudukan tunggu yang nyaman tanpa dekorasi berlebihan.',
      en: 'A commercial interior sets its tone the moment guests step inside. This architectural concept illustration focuses on clear reception wayfinding, gentle wall-wash illumination, and calm visitor seating without visual excess.',
    },
    designApproach: {
      id: [
        'Meja resepsionis berbahan walnut beralur dengan top table batu travertine memberi titik fokus yang hangat namun berwibawa.',
        'Panel kisi samping berlapis warna sage lembut menciptakan latar tenang dan memisahkan area tamu dari jalur operasional.',
        'Pencahayaan wall-wash lembut mempertegas tekstur dinding tanpa silau.',
      ],
      en: [
        'A fluted walnut reception desk topped with honed travertine creates a grounded, welcoming focal point.',
        'Soft sage vertical slats softly screen back-of-house circulation from the guest lobby.',
        'Gentle overhead wall-wash lighting highlights mineral wall textures without harsh glare.',
      ],
    },
    materials: ['Fluted Walnut', 'Honed Travertine', 'Sage Wood Slats', 'Sand Bouclé'],
    image: {
      src: '/images/projects/concept-office-reception.svg',
      width: 1152,
      height: 864,
      alt: {
        id: 'Ilustrasi konsep arsitektural Welcoming Office Reception dengan meja resepsionis walnut beralur, bangku tunggu, dan aksen dinding sage.',
        en: 'Architectural concept illustration of Welcoming Office Reception featuring a fluted walnut counter, guest waiting bench, and muted sage slat accents.',
      },
    },
    gallery: [
      {
        src: '/images/projects/concept-office-reception.svg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Ilustrasi konsep elevasi area resepsionis dan bangku tunggu tamu',
          en: 'Architectural concept illustration of the reception counter and waiting bench',
        },
        alt: {
          id: 'Ilustrasi konsep area resepsionis kantor dengan meja walnut beralur dan bangku tunggu tamu.',
          en: 'Concept illustration of the office reception area with fluted walnut counter and waiting bench.',
        },
      },
      {
        src: '/images/projects/concept-karsa-workspace.jpg',
        width: 1152,
        height: 864,
        caption: {
          id: 'Transisi dari area penerimaan menuju ruang pertemuan klien',
          en: 'Material continuity extending from reception into the client meeting room',
        },
        alt: {
          id: 'Visualisasi konseptual ruang pertemuan klien dengan material kayu dan aksen dinding sage.',
          en: 'Concept visualization of the client meeting room sharing timber and sage wall tones.',
        },
      },
    ],
  },
];

export const featuredProjects = projects.filter((project) => project.featured);

export const residentialProjects = projects.filter((project) => project.category === 'residential');

export const commercialProjects = projects.filter((project) => project.category === 'commercial');
