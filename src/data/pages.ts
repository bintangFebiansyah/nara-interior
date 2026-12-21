import type { SiteLanguage } from '@/data/navigation';

export interface AboutPageContent {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    imageAlt: string;
  };
  intro: {
    eyebrow: string;
    heading: string;
    paragraphs: string[];
  };
  philosophy: {
    eyebrow: string;
    heading: string;
    pillars: Array<{ number: string; title: string; description: string }>;
  };
  approach: {
    eyebrow: string;
    heading: string;
    body: string;
    stages: string[];
  };
  scope: {
    eyebrow: string;
    heading: string;
    cards: Array<{ tag: string; title: string; description: string; focuses: string[] }>;
  };
  cta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export interface ServicesPageContent {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  labels: {
    idealFor: string;
    problemSolved: string;
    scopeIncludes: string;
    expectedOutput: string;
    ctaButton: string;
    ctaHref: string;
  };
  note: string;
  cta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export interface ProcessPageContent {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  stages: Array<{
    step: string;
    title: string;
    summary: string;
    clientRole: string;
    deliverables: string[];
  }>;
  transparencyNote: {
    eyebrow: string;
    heading: string;
    body: string;
  };
  cta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
  };
}

export interface ProjectsPageContent {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    disclosure: string;
  };
  filters: {
    label: string;
    all: string;
    residential: string;
    commercial: string;
    helperText: string;
    emptyTitle: string;
    emptyBody: string;
    resetLabel: string;
    showingAllText: string;
    showingResidentialText: string;
    showingCommercialText: string;
  };
  labels: {
    residential: string;
    commercial: string;
    materials: string;
    viewDetail: string;
    backToProjects: string;
    spaceType: string;
    designStyle: string;
    roomScope: string;
    conceptOverview: string;
    designApproach: string;
    galleryHeading: string;
    similarCtaTitle: string;
    similarCtaBody: string;
    similarCtaButton: string;
    contactHref: string;
    projectsHref: string;
    conceptFootnote: string;
  };
}

export interface ContactPageContent {
  meta: { title: string; description: string };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  prepare: {
    eyebrow: string;
    heading: string;
    intro: string;
    items: Array<{ number: string; title: string; detail: string }>;
  };
  channels: {
    eyebrow: string;
    heading: string;
    intro: string;
    whatsappTitle: string;
    whatsappDescription: string;
    whatsappButtonLabel: string;
    whatsappUnconfiguredNote: string;
    whatsappNewTabNote: string;
    formTitle: string;
    formIntro: string;
  };
  configCard: {
    eyebrow: string;
    heading: string;
    demoNote: string;
    labels: {
      whatsapp: string;
      email: string;
      studio: string;
      hours: string;
      social: string;
    };
    tags: {
      whatsappInactive: string;
      emailDemo: string;
      locationDemo: string;
      hoursDemo: string;
      socialInactive: string;
    };
    configuredWhatsappPrefix: string;
  };
  links: {
    projectsLabel: string;
    projectsHref: string;
    processLabel: string;
    processHref: string;
  };
}

export const aboutPageContent: Record<SiteLanguage, AboutPageContent> = {
  id: {
    meta: {
      title: 'Tentang NARA',
      description:
        'Kenali filosofi desain Warm Contemporary & Japandi, prinsip kerja, dan pendekatan design & build NARA Living & Space.',
    },
    hero: {
      eyebrow: 'TENTANG NARA',
      title: 'Merancang ruang yang tenang, fungsional, dan selaras dengan keseharian.',
      subtitle:
        'NARA Living & Space adalah konsep studio interior untuk hunian dan ruang komersial yang memadukan kehangatan material alami dengan perencanaan ruang yang tertib.',
      imageAlt:
        'Visualisasi konseptual ruang keluarga bergaya Warm Contemporary / Japandi dengan pencahayaan alami, tirai linen, dan furnitur kayu.',
    },
    intro: {
      eyebrow: 'FILOSOFI KAMI',
      heading: 'Keseimbangan antara estetika yang hangat dan kegunaan nyata.',
      paragraphs: [
        'Kami memandang interior bukan sekadar tampilan permukaan. Sebuah ruang terasa nyaman ketika tata letak, kualitas cahaya, penyimpanan, dan tekstur material bekerja bersama mengikuti ritme aktivitas orang di dalamnya.',
        'Dengan arah visual Warm Contemporary dan Japandi, NARA mengutamakan garis desain yang bersih, palet warna netral yang hangat, serta detail pengerjaan yang tidak terasa berlebihan—baik untuk rumah tinggal maupun tempat kerja.',
      ],
    },
    philosophy: {
      eyebrow: 'PRINSIP DESAIN',
      heading: 'Tiga pijakan dalam setiap rancangan konsep.',
      pillars: [
        {
          number: '01',
          title: 'Thoughtful',
          description:
            'Setiap keputusan layout dan penyimpanan berangkat dari pemahaman tentang kebiasaan penghuni atau alur kerja tim, bukan sekadar mengikuti tren sesaat.',
        },
        {
          number: '02',
          title: 'Functional',
          description:
            'Sirkulasi yang lega, pencahayaan berlapis, dan ergonomi furnitur diperhatikan agar ruang tetap nyaman dipakai setiap hari.',
        },
        {
          number: '03',
          title: 'Context-Aware',
          description:
            'Desain menyesuaikan proporsi bangunan, bukaan cahaya alami, serta karakter aktivitas antara ruang privat hunian dan ruang usaha.',
        },
      ],
    },
    approach: {
      eyebrow: 'PENDEKATAN DESIGN & BUILD',
      heading: 'Satu alur terhubung dari diskusi awal hingga serah terima ruang.',
      body: 'Agar arah desain tidak terputus di tengah pengerjaan, NARA merancang pendekatan kerja yang menghubungkan tahap penemuan kebutuhan, pengembangan desain, koordinasi material, hingga pemasangan di lokasi.',
      stages: [
        'Consultation & Discovery',
        'Concept & Space Planning',
        'Design Development & Approval',
        'Build & Installation',
        'Final Review & Handover',
      ],
    },
    scope: {
      eyebrow: 'CAKUPAN RUANG',
      heading: 'Mendampingi kebutuhan Residential maupun Commercial.',
      cards: [
        {
          tag: 'Residential',
          title: 'Hunian Pribadi & Apartemen',
          description:
            'Ruang keluarga, ruang makan, dapur kustom, kamar tidur, dan pembaruan tata letak rumah agar terasa hangat, lega, dan terorganisir.',
          focuses: ['Kenyamanan harian keluarga', 'Penyimpanan terintegrasi', 'Material hangat & mudah dirawat'],
        },
        {
          tag: 'Commercial',
          title: 'Kantor, Studio & Area Penerimaan',
          description:
            'Area kerja kolaboratif, workstation, ruang rapat, dan lobi penerima tamu yang tenang, profesional, dan mendukung aktivitas bisnis.',
          focuses: ['Keseimbangan fokus & kolaborasi', 'Kenyamanan akustik & cahaya', 'Kesan tamu yang ramah & rapi'],
        },
      ],
    },
    cta: {
      eyebrow: 'DISKUSIKAN RUANG ANDA',
      heading: 'Ingin melihat bagaimana pendekatan NARA diterjemahkan ke dalam ruang?',
      body: 'Tinjau studi konsep kami atau siapkan detail proyek Anda untuk konsultasi awal.',
      primaryLabel: 'Konsultasikan Proyek',
      primaryHref: '/contact/',
      secondaryLabel: 'Lihat Portofolio Konsep',
      secondaryHref: '/projects/',
    },
  },
  en: {
    meta: {
      title: 'About NARA',
      description:
        'Discover NARA Living & Space’s Warm Contemporary & Japandi philosophy, guiding principles, and coordinated design-to-build approach.',
    },
    hero: {
      eyebrow: 'ABOUT NARA',
      title: 'Designing calm, functional spaces shaped around everyday life.',
      subtitle:
        'NARA Living & Space is a conceptual residential and commercial interior brand built around tactile natural materials and clear spatial planning.',
      imageAlt:
        'Concept visualization of a warm contemporary Japandi living space with natural light, linen drapery, and timber shelving.',
    },
    intro: {
      eyebrow: 'OUR PHILOSOPHY',
      heading: 'Balancing quiet warmth with practical everyday clarity.',
      paragraphs: [
        'We see interior architecture as more than surface styling. A room succeeds when layout, daylight, storage, and material warmth work together around how people actually live and work.',
        'Guided by Warm Contemporary and Japandi sensibilities, NARA favors clean spatial lines, warm earthy palettes, and understated craftsmanship—equally suited to private homes and focused workplaces.',
      ],
    },
    philosophy: {
      eyebrow: 'DESIGN PRINCIPLES',
      heading: 'Three foundations behind every conceptual brief.',
      pillars: [
        {
          number: '01',
          title: 'Thoughtful',
          description:
            'Every layout and joinery decision starts from daily habits, storage needs, and human comfort rather than short-lived visual noise.',
        },
        {
          number: '02',
          title: 'Functional',
          description:
            'Clear circulation, layered lighting, and considered ergonomics ensure rooms feel intuitive and supportive from morning to evening.',
        },
        {
          number: '03',
          title: 'Context-Aware',
          description:
            'Concepts respond thoughtfully to existing room proportions, natural window light, and the distinct demands of residential versus commercial use.',
        },
      ],
    },
    approach: {
      eyebrow: 'DESIGN & BUILD APPROACH',
      heading: 'A connected workflow from initial discovery through handover.',
      body: 'To keep spatial intent consistent during execution, NARA frames a unified journey linking early brief discovery, concept planning, detailed development, site fitting, and final handover.',
      stages: [
        'Consultation & Discovery',
        'Concept & Space Planning',
        'Design Development & Approval',
        'Build & Installation',
        'Final Review & Handover',
      ],
    },
    scope: {
      eyebrow: 'PROJECT SCOPE',
      heading: 'Serving both Residential and Commercial environments.',
      cards: [
        {
          tag: 'Residential',
          title: 'Private Homes & Apartments',
          description:
            'Living rooms, dining areas, custom kitchens, bedrooms, and spatial refreshes designed for calm flow, warm textures, and practical storage.',
          focuses: ['Daily household comfort', 'Integrated built-in storage', 'Warm, enduring finishes'],
        },
        {
          tag: 'Commercial',
          title: 'Offices, Studios & Reception Lounges',
          description:
            'Collaborative rooms, focus workstations, and welcoming guest reception areas shaped for clarity, acoustic calm, and composed hospitality.',
          focuses: ['Focus and collaboration balance', 'Daylight & acoustic consideration', 'Warm, professional guest impression'],
        },
      ],
    },
    cta: {
      eyebrow: 'START A CONVERSATION',
      heading: 'Curious how NARA’s approach applies to your home or workplace?',
      body: 'Browse our conceptual portfolio or prepare your initial spatial brief on the Contact page.',
      primaryLabel: 'Discuss Your Project',
      primaryHref: '/en/contact/',
      secondaryLabel: 'Explore Concept Projects',
      secondaryHref: '/en/projects/',
    },
  },
};

export const servicesPageContent: Record<SiteLanguage, ServicesPageContent> = {
  id: {
    meta: {
      title: 'Layanan Interior',
      description:
        'Lima layanan interior NARA untuk hunian dan ruang komersial: Residential, Commercial/Office, Design & Build, Renovation, dan Custom Furniture.',
    },
    hero: {
      eyebrow: 'LAYANAN NARA',
      title: 'Layanan interior yang terarah untuk kebutuhan hunian dan ruang kerja.',
      subtitle:
        'Setiap layanan disusun agar Anda memahami siapa yang tepat menggunakannya, kebutuhan apa yang diselesaikan, serta cakupan pengerjaannya secara realistis.',
    },
    labels: {
      idealFor: 'Cocok Untuk',
      problemSolved: 'Kebutuhan yang Ditangani',
      scopeIncludes: 'Cakupan Pekerjaan',
      expectedOutput: 'Hasil yang Diharapkan',
      ctaButton: 'Konsultasikan Layanan Ini',
      ctaHref: '/contact/',
    },
    note:
      'Catatan transparansi: Lingkup akhir, estimasi biaya, dan jadwal kerja selalu disusun berdasarkan kondisi ruang serta kebutuhan proyek masing-masing pada tahap konsultasi.',
    cta: {
      eyebrow: 'MULAI KONSULTASI',
      heading: 'Belum yakin layanan mana yang paling sesuai dengan ruang Anda?',
      body: 'Ceritakan kondisi ruang dan target penggunaan Anda melalui halaman Kontak agar kami dapat membantu memetakan langkah awal yang tepat.',
      primaryLabel: 'Konsultasikan Proyek',
      primaryHref: '/contact/',
      secondaryLabel: 'Pelajari Proses Kerja',
      secondaryHref: '/process/',
    },
  },
  en: {
    meta: {
      title: 'Interior Services',
      description:
        'Explore NARA’s five core services: Residential Interior Design, Commercial/Office Interior Design, Design & Build, Renovation, and Custom Furniture.',
    },
    hero: {
      eyebrow: 'NARA SERVICES',
      title: 'Structured interior services for residential living and commercial workplaces.',
      subtitle:
        'Each service area outlines who it serves, the spatial challenges it addresses, and realistic deliverables—without opaque jargon or binding claims.',
    },
    labels: {
      idealFor: 'Best Suited For',
      problemSolved: 'Needs Addressed',
      scopeIncludes: 'Scope of Work',
      expectedOutput: 'Expected Outcome',
      ctaButton: 'Discuss This Service',
      ctaHref: '/en/contact/',
    },
    note:
      'Transparency note: Final project scope, material specifications, and schedule are tailored to each site’s condition and client brief during consultation.',
    cta: {
      eyebrow: 'START YOUR BRIEF',
      heading: 'Unsure which service combination fits your space best?',
      body: 'Share your room type and goals via our Contact page so the right scope can be outlined from the start.',
      primaryLabel: 'Discuss Your Project',
      primaryHref: '/en/contact/',
      secondaryLabel: 'Explore Our Process',
      secondaryHref: '/en/process/',
    },
  },
};

export const processPageContent: Record<SiteLanguage, ProcessPageContent> = {
  id: {
    meta: {
      title: 'Proses Kerja',
      description:
        'Tahapan kolaborasi interior NARA dari Consultation & Discovery hingga Final Review & Handover secara jelas dan terstruktur.',
    },
    hero: {
      eyebrow: 'CARA KERJA',
      title: 'Alur kerja bertahap yang menjaga keputusan desain tetap jernih.',
      subtitle:
        'Dari percakapan pertama hingga ruang siap digunakan, setiap tahapan dirancang agar pemilik rumah dan pengelola bisnis selalu memahami langkah yang sedang berjalan.',
    },
    stages: [
      {
        step: '01',
        title: 'Consultation & Discovery',
        summary:
          'Diskusi awal untuk memahami fungsi ruang yang dibutuhkan, kebiasaan aktivitas sehari-hari, preferensi gaya Warm Contemporary / Japandi, serta parameter anggaran Anda.',
        clientRole: 'Berbagi gambaran kebutuhan, foto/denah awal jika ada, dan prioritas kenyamanan ruang.',
        deliverables: [
          'Pemetaan kebutuhan ruang & fungsi utama',
          'Keselarasan arah layanan (Design atau Design & Build)',
          'Penentuan langkah survei atau pengumpulan data ruang',
        ],
      },
      {
        step: '02',
        title: 'Concept & Space Planning',
        summary:
          'Penerjemahan brief menjadi tata letak ruang (layout), sirkulasi gerak, zonasi aktivitas, serta moodboard palet warna dan material.',
        clientRole: 'Meninjau alternatif tata letak dan memberi masukan terhadap alur ruang serta nuansa material.',
        deliverables: [
          'Rencana tata letak dan zonasi furnitur',
          'Moodboard arah desain & komposisi warna',
          'Kurasi awal material kayu, batu, kain, dan finishing',
        ],
      },
      {
        step: '03',
        title: 'Design Development & Approval',
        summary:
          'Pengembangan visualisasi 3D konseptual, detail ukuran custom furniture, penentuan titik lampu, dan gambar teknis yang disepakati sebelum pengerjaan.',
        clientRole: 'Memeriksa kesesuaian detail desain, spesifikasi material, dan menyetujui dokumen acuan kerja.',
        deliverables: [
          'Visualisasi ruang dan elevasi utama',
          'Gambar teknis detail & ukuran kabinet kustom',
          'Daftar spesifikasi finishing dan perlengkapan utama',
        ],
      },
      {
        step: '04',
        title: 'Build & Installation',
        summary:
          'Pelaksanaan pekerjaan interior di lokasi serta fabrikasi custom furniture secara terkoordinasi, menjaga kerapihan detail pertemuan material.',
        clientRole: 'Menerima pembaruan progres secara berkala pada titik-titik pengecekan yang disepakati.',
        deliverables: [
          'Koordinasi pekerjaan sipil ringan, finishing, dan pencahayaan',
          'Fabrikasi workshop untuk furnitur kustom',
          'Pemasangan di lokasi dengan pengecekan proporsi dan fungsi',
        ],
      },
      {
        step: '05',
        title: 'Final Review & Handover',
        summary:
          'Peninjauan bersama di lokasi untuk memeriksa fungsi pintu/laci, pencahayaan, kebersihan permukaan, serta penyelesaian sentuhan akhir sebelum serah terima.',
        clientRole: 'Melakukan walkthrough akhir bersama sebelum ruang resmi siap ditempati atau dioperasikan.',
        deliverables: [
          'Daftar periksa akhir kondisi dan fungsi elemen interior',
          'Perapihan detail finishing hasil peninjauan',
          'Serah terima ruang siap digunakan',
        ],
      },
    ],
    transparencyNote: {
      eyebrow: 'KEJELASAN PROSES',
      heading: 'Tanpa janji durasi atau klaim yang menyamaratakan semua proyek.',
      body: 'Kebutuhan renovasi apartemen kompak tentu berbeda dengan penataan ruang kantor komersial. Oleh karena itu, rincian jadwal dan cakupan selalu disusun khusus sesuai skala ruang yang dibahas saat konsultasi.',
    },
    cta: {
      eyebrow: 'LANGKAH PERTAMA',
      heading: 'Siap memulai diskusi awal untuk proyek interior Anda?',
      body: 'Kunjungi halaman Kontak untuk melihat hal-hal yang perlu disiapkan sebelum berkonsultasi.',
      primaryLabel: 'Konsultasikan Proyek',
      primaryHref: '/contact/',
      secondaryLabel: 'Lihat Layanan NARA',
      secondaryHref: '/services/',
    },
  },
  en: {
    meta: {
      title: 'Our Process',
      description:
        'Follow NARA’s five-stage interior workflow from Consultation & Discovery through Final Review & Handover.',
    },
    hero: {
      eyebrow: 'HOW WE WORK',
      title: 'A transparent five-stage workflow from initial brief to finished space.',
      subtitle:
        'Each stage keeps design intent, material selections, and site coordination straightforward for both homeowners and commercial teams.',
    },
    stages: [
      {
        step: '01',
        title: 'Consultation & Discovery',
        summary:
          'An introductory conversation to map daily routines or team workflows, functional priorities, Warm Contemporary / Japandi aesthetic preferences, and comfort parameters.',
        clientRole: 'Share spatial goals, any existing floor plans or photos, and practical must-haves.',
        deliverables: [
          'Clear summary of room goals and functional requirements',
          'Recommended service scope (Design or Design & Build)',
          'Next steps for site measurement or brief confirmation',
        ],
      },
      {
        step: '02',
        title: 'Concept & Space Planning',
        summary:
          'Translating your brief into spatial zoning, circulation flow, furniture placement, and directional material and color moodboards.',
        clientRole: 'Review layout options and share feedback on room flow and tactile material direction.',
        deliverables: [
          'Proposed floor layout and functional zoning',
          'Directional aesthetic moodboard',
          'Initial material palette of timber, stone, textiles, and finishes',
        ],
      },
      {
        step: '03',
        title: 'Design Development & Approval',
        summary:
          'Refining spatial visualizations, bespoke joinery dimensions, lighting plans, and technical drawings for sign-off prior to execution.',
        clientRole: 'Review detailed drawings and material specifications and confirm final approval.',
        deliverables: [
          'Developed interior views and key room elevations',
          'Technical working drawings and custom cabinetry details',
          'Coordinated specification schedule for finishes and fixtures',
        ],
      },
      {
        step: '04',
        title: 'Build & Installation',
        summary:
          'Coordinated interior site works alongside workshop fabrication of bespoke joinery, keeping surface transitions and proportions clean.',
        clientRole: 'Stay updated at agreed progress checkpoints without managing separate trades alone.',
        deliverables: [
          'Coordination of interior surfaces, partitions, and lighting',
          'Workshop fabrication of made-to-measure furniture',
          'On-site installation and alignment checks',
        ],
      },
      {
        step: '05',
        title: 'Final Review & Handover',
        summary:
          'A joint walkthrough to inspect cabinetry movement, lighting balance, and surface finishes before handing the space over for daily use.',
        clientRole: 'Walk through the completed interior to confirm readiness before moving in or opening.',
        deliverables: [
          'Joint quality walkthrough and functionality check',
          'Fine touch-ups and final surface preparation',
          'Clean handover ready for everyday living or working',
        ],
      },
    ],
    transparencyNote: {
      eyebrow: 'HONEST TIMELINES',
      heading: 'Every scope is planned around the real scale of your space.',
      body: 'Because a compact residential kitchen requires very different coordination than a multi-zone workplace, specific schedules and milestones are scoped individually after reviewing your site brief rather than relying on generic promises.',
    },
    cta: {
      eyebrow: 'FIRST STEP',
      heading: 'Ready to outline your interior project?',
      body: 'Visit our Contact page to see what to prepare before starting a consultation.',
      primaryLabel: 'Discuss Your Project',
      primaryHref: '/en/contact/',
      secondaryLabel: 'Explore Services',
      secondaryHref: '/en/services/',
    },
  },
};

export const projectsPageContent: Record<SiteLanguage, ProjectsPageContent> = {
  id: {
    meta: {
      title: 'Portofolio Proyek',
      description:
        'Kumpulan enam studi konsep interior Residential dan Commercial oleh NARA Living & Space — masing-masing disertai palet material dan pendekatan desain.',
    },
    hero: {
      eyebrow: 'PORTOFOLIO KONSEPTUAL',
      title: 'Enam studi konsep ruang hunian dan komersial.',
      subtitle:
        'Setiap entri memperlihatkan bagaimana NARA menata sirkulasi, pencahayaan, penyimpanan, serta palet material hangat untuk karakter ruang yang berbeda.',
      disclosure:
        'Catatan integritas: Seluruh karya di halaman ini adalah Concept Project / Concept Visualization untuk demonstrasi portofolio, bukan dokumentasi proyek klien nyata.',
    },
    filters: {
      label: 'Filter kategori portofolio',
      all: 'Semua',
      residential: 'Residential',
      commercial: 'Commercial',
      helperText: 'Pilih kategori untuk memfokuskan studi konsep hunian atau ruang komersial.',
      emptyTitle: 'Belum ada studi konsep pada kategori ini.',
      emptyBody: 'Gunakan tombol reset di bawah untuk menampilkan kembali seluruh studi konsep NARA.',
      resetLabel: 'Tampilkan Semua Proyek',
      showingAllText: 'Menampilkan seluruh studi konsep Residential dan Commercial.',
      showingResidentialText: 'Menampilkan studi konsep kategori Residential.',
      showingCommercialText: 'Menampilkan studi konsep kategori Commercial.',
    },
    labels: {
      residential: 'Residential',
      commercial: 'Commercial',
      materials: 'Palet Material',
      viewDetail: 'Buka Studi Konsep',
      backToProjects: 'Kembali ke Daftar Portofolio',
      spaceType: 'Tipe Ruang',
      designStyle: 'Arah Gaya',
      roomScope: 'Lingkup Area',
      conceptOverview: 'Gambaran Konsep',
      designApproach: 'Pendekatan & Keputusan Desain',
      galleryHeading: 'Visualisasi Konsep Ruang',
      similarCtaTitle: 'Tertarik merancang ruang dengan pendekatan serupa?',
      similarCtaBody:
        'Gunakan studi konsep ini sebagai referensi awal untuk mendiskusikan kebutuhan ruang hunian atau komersial Anda bersama NARA.',
      similarCtaButton: 'Konsultasikan Proyek Serupa',
      contactHref: '/contact/',
      projectsHref: '/projects/',
      conceptFootnote: 'Visualisasi ini merupakan Concept Project konseptual untuk demonstrasi desain dan bukan foto proyek klien nyata.',
    },
  },
  en: {
    meta: {
      title: 'Project Portfolio',
      description:
        'Six conceptual Residential and Commercial interior studies by NARA Living & Space, complete with material palettes and spatial design notes.',
    },
    hero: {
      eyebrow: 'CONCEPT PORTFOLIO',
      title: 'Six residential and commercial spatial concept studies.',
      subtitle:
        'Each study illustrates how NARA balances circulation, daylight, storage integration, and warm material restraint across distinct environments.',
      disclosure:
        'Content integrity note: Every entry on this page is a Concept Project / Concept Visualization created for portfolio demonstration, not completed real-world client work.',
    },
    filters: {
      label: 'Filter portfolio categories',
      all: 'All',
      residential: 'Residential',
      commercial: 'Commercial',
      helperText: 'Filter by category to focus on residential or commercial interior concepts.',
      emptyTitle: 'No concept studies found in this category.',
      emptyBody: 'Use the reset action below to show all NARA concept studies again.',
      resetLabel: 'Show All Projects',
      showingAllText: 'Showing all Residential and Commercial concept studies.',
      showingResidentialText: 'Showing Residential category concept studies.',
      showingCommercialText: 'Showing Commercial category concept studies.',
    },
    labels: {
      residential: 'Residential',
      commercial: 'Commercial',
      materials: 'Material Palette',
      viewDetail: 'Open Concept Study',
      backToProjects: 'Back to All Projects',
      spaceType: 'Space Type',
      designStyle: 'Design Direction',
      roomScope: 'Rooms Covered',
      conceptOverview: 'Concept Overview',
      designApproach: 'Key Design Decisions',
      galleryHeading: 'Concept Visualizations',
      similarCtaTitle: 'Planning a space with a similar atmosphere?',
      similarCtaBody:
        'Use this concept study as a reference starting point when discussing your residential or commercial brief with NARA.',
      similarCtaButton: 'Discuss a Similar Project',
      contactHref: '/en/contact/',
      projectsHref: '/en/projects/',
      conceptFootnote: 'This page presents a conceptual visualization for portfolio demonstration rather than real client documentation.',
    },
  },
};

export const contactPageContent: Record<SiteLanguage, ContactPageContent> = {
  id: {
    meta: {
      title: 'Kontak & Konsultasi',
      description:
        'Persiapkan brief proyek interior Anda dan lihat status konfigurasi kanal konsultasi NARA Living & Space.',
    },
    hero: {
      eyebrow: 'KONTAK & KONSULTASI',
      title: 'Mulai percakapan mengenai ruang yang ingin Anda wujudkan.',
      subtitle:
        'Halaman ini merangkum hal-hal sederhana yang perlu disiapkan sebelum berkonsultasi serta status konfigurasi kanal komunikasi NARA.',
    },
    prepare: {
      eyebrow: 'PERSIAPAN AWAL',
      heading: 'Empat hal yang membantu diskusi pertama berjalan lebih efektif.',
      intro:
        'Anda tidak perlu menyiapkan gambar teknis lengkap terlebih dahulu. Cukup siapkan gambaran dasar berikut agar arah kebutuhan ruang mudah dipetakan:',
      items: [
        {
          number: '01',
          title: 'Jenis Proyek & Lokasi Umum',
          detail: 'Apakah ruang berupa hunian (rumah/apartemen) atau komersial (kantor/studio), serta kota atau area lokasinya.',
        },
        {
          number: '02',
          title: 'Ruangan yang Ingin Ditangani',
          detail: 'Sebutkan area prioritas—misalnya ruang keluarga, dapur, area kerja tim, ruang rapat, atau keseluruhan lantai.',
        },
        {
          number: '03',
          title: 'Kebutuhan Layanan & Gaya Referensi',
          detail: 'Apakah Anda membutuhkan desain saja, design & build, renovasi, atau custom furniture dengan nuansa yang diinginkan.',
        },
        {
          number: '04',
          title: 'Gambaran Waktu & Kenyamanan Anggaran',
          detail: 'Perkiraan target waktu penggunaan ruang dan kisaran anggaran yang nyaman menjadi acuan penentuan scope yang realistis.',
        },
      ],
    },
    channels: {
      eyebrow: 'JALUR KONSULTASI',
      heading: 'Kirim brief konsultasi atau mulai chat langsung via WhatsApp.',
      intro:
        'Website MVP ini bersifat statis dan tidak menyimpan data formulir di server atau database. Seluruh detail Anda disusun menjadi pesan WhatsApp untuk Anda tinjau dan kirim sendiri.',
      whatsappTitle: 'Chat Langsung WhatsApp',
      whatsappDescription:
        'Sudah tahu gambaran singkat ruang Anda? Buka WhatsApp langsung dengan pesan pembuka siap pakai.',
      whatsappButtonLabel: 'Buka WhatsApp NARA',
      whatsappUnconfiguredNote:
        'Kanal WhatsApp langsung belum diaktifkan pada demo ini karena nomor resmi NARA belum dikonfigurasi.',
      whatsappNewTabNote: 'Membuka aplikasi atau web WhatsApp di tab baru.',
      formTitle: 'Formulir Brief Konsultasi Terstruktur',
      formIntro:
        'Isi detail di bawah ini untuk menyusun ringkasan proyek yang rapi sebelum dikirim melalui WhatsApp.',
    },
    configCard: {
      eyebrow: 'INFORMASI KONTAK DEMO',
      heading: 'Transparansi demo portofolio konseptual',
      demoNote:
        'NARA Living & Space merupakan brand konseptual. Seluruh rincian di bawah ini adalah data simulasi nonaktif untuk demonstrasi tampilan—gunakan formulir konsultasi lokal untuk menyusun brief.',
      labels: {
        whatsapp: 'Nomor WhatsApp',
        email: 'Email Studio',
        studio: 'Alamat Studio',
        hours: 'Jam Operasional',
        social: 'Media Sosial',
      },
      tags: {
        whatsappInactive: 'Data demo · tidak aktif',
        emailDemo: 'Data demo',
        locationDemo: 'Lokasi demo',
        hoursDemo: 'Jadwal demo',
        socialInactive: 'Akun demo · tidak aktif',
      },
      configuredWhatsappPrefix: 'Aktif untuk konsultasi WhatsApp:',
    },
    links: {
      projectsLabel: 'Lihat 6 Concept Projects',
      projectsHref: '/projects/',
      processLabel: 'Pelajari Tahapan Kerja',
      processHref: '/process/',
    },
  },
  en: {
    meta: {
      title: 'Contact & Consultation',
      description:
        'Prepare your interior brief and review NARA Living & Space’s consultation pathway and configuration status.',
    },
    hero: {
      eyebrow: 'CONTACT & CONSULTATION',
      title: 'Start a conversation about the space you want to shape.',
      subtitle:
        'This page outlines what helps in an initial interior consultation alongside the current configuration status of NARA’s communication channels.',
    },
    prepare: {
      eyebrow: 'WHAT TO PREPARE',
      heading: 'Four simple details that make an introductory conversation productive.',
      intro:
        'You do not need finished architectural drawings before reaching out. Having these four points in mind is more than enough to begin:',
      items: [
        {
          number: '01',
          title: 'Project Type & General Area',
          detail: 'Whether the space is residential (house/apartment) or commercial (office/studio), plus the city or district.',
        },
        {
          number: '02',
          title: 'Priority Rooms or Zones',
          detail: 'Which rooms need attention—such as living & dining, kitchen, workstations, meeting space, or a reception area.',
        },
        {
          number: '03',
          title: 'Preferred Service & Visual Mood',
          detail: 'Whether you are exploring interior design only, design & build, renovation, or bespoke custom joinery.',
        },
        {
          number: '04',
          title: 'Target Timing & Comfort Budget',
          detail: 'An approximate move-in or opening window and a comfortable budget range help shape a realistic scope.',
        },
      ],
    },
    channels: {
      eyebrow: 'CONSULTATION PATHWAYS',
      heading: 'Send a structured brief or start a direct WhatsApp conversation.',
      intro:
        'This static MVP website does not store form submissions in a server or database. Your entries are formatted into a WhatsApp message for you to review and send directly.',
      whatsappTitle: 'Direct WhatsApp Chat',
      whatsappDescription:
        'Already have a brief summary in mind? Open WhatsApp directly with a ready-to-send greeting.',
      whatsappButtonLabel: 'Chat via WhatsApp',
      whatsappUnconfiguredNote:
        'Direct WhatsApp chat is not yet enabled on this demo because NARA’s official WhatsApp number is not configured.',
      whatsappNewTabNote: 'Opens WhatsApp app or web in a new tab.',
      formTitle: 'Structured Consultation Brief Form',
      formIntro:
        'Complete the fields below to format a clear interior brief ready to send via WhatsApp.',
    },
    configCard: {
      eyebrow: 'DEMO CONTACT INFORMATION',
      heading: 'Conceptual portfolio transparency',
      demoNote:
        'NARA Living & Space is a conceptual brand. The details below are inactive simulation data for showcase purposes—use the local consultation form to format your project brief.',
      labels: {
        whatsapp: 'WhatsApp Number',
        email: 'Studio Email',
        studio: 'Studio Address',
        hours: 'Operating Hours',
        social: 'Social Media',
      },
      tags: {
        whatsappInactive: 'Demo data · inactive',
        emailDemo: 'Demo data',
        locationDemo: 'Demo location',
        hoursDemo: 'Demo schedule',
        socialInactive: 'Demo account · inactive',
      },
      configuredWhatsappPrefix: 'Active for WhatsApp consultation:',
    },
    links: {
      projectsLabel: 'Browse 6 Concept Projects',
      projectsHref: '/en/projects/',
      processLabel: 'Review Our Process',
      processHref: '/en/process/',
    },
  },
};
