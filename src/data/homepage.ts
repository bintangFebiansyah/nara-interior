import type { SiteLanguage } from '@/data/navigation';

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export interface ProcessStage {
  step: string;
  title: string;
  description: string;
}

export interface HomepageCopy {
  meta: {
    title: string;
    description: string;
  };
  hero: {
    eyebrow: string;
    headlineLine1: string;
    headlineLine2: string;
    subheadline: string;
    primaryCta: string;
    primaryHref: string;
    secondaryCta: string;
    secondaryHref: string;
    scopeLine: string;
    conceptCaption: string;
    imageAlt: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    body: string;
    highlights: Array<{ label: string; detail: string }>;
    ctaLabel: string;
    ctaHref: string;
  };
  services: {
    eyebrow: string;
    heading: string;
    intro: string;
    ctaLabel: string;
    ctaHref: string;
  };
  projects: {
    eyebrow: string;
    heading: string;
    intro: string;
    disclosure: string;
    categoryLabels: {
      residential: string;
      commercial: string;
    };
    viewAllLabel: string;
    viewAllHref: string;
    cardCtaLabel: string;
  };
  whyNara: {
    eyebrow: string;
    heading: string;
    intro: string;
    principles: PrincipleItem[];
  };
  process: {
    eyebrow: string;
    heading: string;
    intro: string;
    ctaLabel: string;
    ctaHref: string;
    stages: ProcessStage[];
  };
  consultationCta: {
    eyebrow: string;
    heading: string;
    body: string;
    primaryLabel: string;
    primaryHref: string;
    secondaryLabel: string;
    secondaryHref: string;
    note: string;
  };
}

export const homepageContent: Record<SiteLanguage, HomepageCopy> = {
  id: {
    meta: {
      title: 'Interior Design & Build',
      description:
        'NARA Living & Space merancang ruang yang selaras dengan kebutuhan, karakter, dan aktivitas Anda—untuk hunian maupun ruang komersial.',
    },
    hero: {
      eyebrow: 'INTERIOR DESIGN & BUILD',
      headlineLine1: 'Merancang Ruang.',
      headlineLine2: 'Mewujudkan Kenyamanan.',
      subheadline:
        'Kami merancang ruang yang selaras dengan kebutuhan, karakter, dan aktivitas Anda—menghadirkan keseimbangan antara estetika, kenyamanan, dan fungsi.',
      primaryCta: 'Konsultasikan Proyek',
      primaryHref: '/contact/',
      secondaryCta: 'Lihat Portofolio',
      secondaryHref: '/projects/',
      scopeLine: 'RESIDENTIAL  /  COMMERCIAL',
      conceptCaption: 'Concept Visualization — Warm Contemporary / Japandi',
      imageAlt:
        'Visualisasi konseptual ruang keluarga bergaya Warm Contemporary dan Japandi dengan dinding kapur hangat, tirai linen, rak kayu oak, sofa oatmeal, dan meja travertine-walnut.',
    },
    about: {
      eyebrow: 'TENTANG NARA',
      heading: 'Pendekatan desain yang tenang, hangat, dan berpijak pada keseharian.',
      lead: 'Setiap ruang bekerja dengan baik ketika proporsi, cahaya, dan alur gerak dirancang mengikuti cara orang hidup dan berkarya di dalamnya.',
      body: 'NARA Living & Space memadukan kesederhanaan Warm Contemporary dan kehangatan Japandi untuk menghadirkan interior hunian maupun komersial yang terasa rapi, nyaman ditempati, dan jelas arah pengerjaannya sejak tahap awal.',
      highlights: [
        {
          label: 'Hunian & Komersial',
          detail: 'Ruang tinggal yang menenangkan hingga ruang kerja yang mendukung fokus dan keramahan.',
        },
        {
          label: 'Materialitas Jujur',
          detail: 'Palet kayu alami, tekstur mineral, kain linen, dan pencahayaan hangat yang tak lekang tren.',
        },
      ],
      ctaLabel: 'Pelajari Filosofi NARA',
      ctaHref: '/about/',
    },
    services: {
      eyebrow: 'LAYANAN UTAMA',
      heading: 'Solusi interior terstruktur dari perencanaan konsep hingga pemasangan.',
      intro:
        'Baik untuk hunian pribadi maupun ruang usaha, setiap lingkup layanan dirancang agar keputusan desain, material, dan pengerjaan tetap terarah.',
      ctaLabel: 'Lihat Semua Layanan',
      ctaHref: '/services/',
    },
    projects: {
      eyebrow: 'PROYEK KONSEPTUAL PILIHAN',
      heading: 'Eksplorasi ruang hunian dan komersial dalam studi konsep NARA.',
      intro:
        'Tiga studi visual ini memperlihatkan bagaimana NARA menerjemahkan kebutuhan ruang menjadi komposisi material, pencahayaan, dan tata letak yang selaras.',
      disclosure: 'Seluruh studi di bawah ini adalah Concept Project untuk demonstrasi portofolio.',
      categoryLabels: {
        residential: 'Residential',
        commercial: 'Commercial',
      },
      viewAllLabel: 'Jelajahi Portofolio Konsep',
      viewAllHref: '/projects/',
      cardCtaLabel: 'Lihat di Daftar Portofolio',
    },
    whyNara: {
      eyebrow: 'MENGAPA NARA',
      heading: 'Empat prinsip kerja yang menjaga setiap ruang tetap relevan dan nyaman.',
      intro:
        'Alih-alih mengejar dekorasi sesaat, pendekatan NARA berfokus pada kejelasan fungsi, kehalusan detail, dan alur koordinasi yang tertib.',
      principles: [
        {
          number: '01',
          title: 'Thoughtful Planning',
          description:
            'Setiap proyek diawali dengan memahami kebiasaan penghuni atau tim kerja, zonasi aktivitas, serta kebutuhan penyimpanan sebelum menentukan tampilan visual.',
        },
        {
          number: '02',
          title: 'Functional Spaces',
          description:
            'Sirkulasi, ergonomi, dan pencahayaan ditata agar ruangan terasa lega dan mudah digunakan dalam rutinitas sehari-hari.',
        },
        {
          number: '03',
          title: 'Attention to Detail',
          description:
            'Pertemuan antar material, proporsi furnitur kustom, dan sentuhan akhir dipilih dengan cermat agar ruang terasa utuh dan tenang.',
        },
        {
          number: '04',
          title: 'Coordinated Design-to-Build',
          description:
            'Konsep visual, gambar teknis, dan tahap pemasangan saling terhubung dalam satu alur komunikasi sehingga arah pengerjaan tetap konsisten.',
        },
      ],
    },
    process: {
      eyebrow: 'PROSES KERJA',
      heading: 'Tahapan yang jelas dari diskusi awal hingga serah terima ruang.',
      intro:
        'Alur bertahap membantu pemilik rumah dan pengelola bisnis memantau keputusan desain, material, dan kesiapan pengerjaan dengan lebih tenang.',
      ctaLabel: 'Lihat Detail Alur Kerja',
      ctaHref: '/process/',
      stages: [
        {
          step: '01',
          title: 'Consultation & Discovery',
          description: 'Menggali kebutuhan ruang, gaya hidup atau alur kerja tim, preferensi visual, serta gambaran anggaran.',
        },
        {
          step: '02',
          title: 'Concept & Space Planning',
          description: 'Menyusun penataan layout, arah moodboard, serta komposisi palet warna dan material utama.',
        },
        {
          step: '03',
          title: 'Design Development',
          description: 'Mengembangkan visualisasi ruang, gambar teknis, serta spesifikasi furnitur dan pencahayaan secara rinci.',
        },
        {
          step: '04',
          title: 'Build & Installation',
          description: 'Koordinasi pekerjaan interior, fabrikasi custom furniture, serta pemasangan terukur di lokasi proyek.',
        },
        {
          step: '05',
          title: 'Final Review & Handover',
          description: 'Peninjauan bersama hasil akhir pengerjaan, perapihan detail, dan serah terima ruang siap pakai.',
        },
      ],
    },
    consultationCta: {
      eyebrow: 'MULAI DISKUSI',
      heading: 'Merencanakan interior rumah atau ruang kerja Anda?',
      body: 'Ceritakan kebutuhan ruang, gaya yang Anda sukai, atau rencana renovasi Anda. Kami menyiapkan halaman konsultasi khusus untuk menyusun brief awal Anda dengan rapi.',
      primaryLabel: 'Konsultasikan Proyek',
      primaryHref: '/contact/',
      secondaryLabel: 'Lihat Portofolio',
      secondaryHref: '/projects/',
      note: 'Formulir konsultasi dan tautan langsung WhatsApp tersedia melalui halaman Kontak.',
    },
  },
  en: {
    meta: {
      title: 'Interior Design & Build',
      description:
        'NARA Living & Space designs residential and commercial interiors around your needs, character, and everyday routines.',
    },
    hero: {
      eyebrow: 'INTERIOR DESIGN & BUILD',
      headlineLine1: 'Designed with Purpose.',
      headlineLine2: 'Crafted with Care.',
      subheadline:
        'We design spaces around your needs, character, and everyday routines—bringing together aesthetics, comfort, and functionality.',
      primaryCta: 'Discuss Your Project',
      primaryHref: '/en/contact/',
      secondaryCta: 'Explore Projects',
      secondaryHref: '/en/projects/',
      scopeLine: 'RESIDENTIAL  /  COMMERCIAL',
      conceptCaption: 'Concept Visualization — Warm Contemporary / Japandi',
      imageAlt:
        'Concept visualization of a warm contemporary and Japandi living room with limewash plaster walls, sheer linen drapery, built-in oak shelving, oatmeal sofa, and travertine-walnut coffee table.',
    },
    about: {
      eyebrow: 'ABOUT NARA',
      heading: 'A calm, grounded design approach shaped around how you live and work.',
      lead: 'A room feels effortless when proportion, daylight, and daily movement are planned around real routines rather than fleeting decoration.',
      body: 'NARA Living & Space blends Warm Contemporary restraint with Japandi warmth—crafting residential and commercial interiors that feel composed, tactile, and clearly guided from concept through execution.',
      highlights: [
        {
          label: 'Residential & Commercial',
          detail: 'Restful homes and focused workspaces tailored to the people who inhabit them every day.',
        },
        {
          label: 'Tactile Materiality',
          detail: 'Honest timber grains, mineral surfaces, woven textiles, and gentle architectural lighting.',
        },
      ],
      ctaLabel: 'Explore Our Philosophy',
      ctaHref: '/en/about/',
    },
    services: {
      eyebrow: 'CORE SERVICES',
      heading: 'Structured interior solutions from spatial planning to final installation.',
      intro:
        'Whether shaping a private residence or an everyday workspace, each service is structured to keep design, material choices, and execution aligned.',
      ctaLabel: 'Explore All Services',
      ctaHref: '/en/services/',
    },
    projects: {
      eyebrow: 'FEATURED CONCEPT PROJECTS',
      heading: 'Residential and commercial studies within NARA’s spatial language.',
      intro:
        'Three conceptual studies illustrating how NARA translates spatial briefs into balanced layouts, warm materials, and quiet architectural light.',
      disclosure: 'All works shown below are Concept Projects created for portfolio demonstration.',
      categoryLabels: {
        residential: 'Residential',
        commercial: 'Commercial',
      },
      viewAllLabel: 'View Concept Portfolio',
      viewAllHref: '/en/projects/',
      cardCtaLabel: 'View in Portfolio',
    },
    whyNara: {
      eyebrow: 'WHY NARA',
      heading: 'Four working principles that keep every space calm, practical, and cohesive.',
      intro:
        'Rather than chasing short-lived ornament, our approach centers on spatial clarity, tactile craft, and coordinated execution.',
      principles: [
        {
          number: '01',
          title: 'Thoughtful Planning',
          description:
            'Every brief begins by mapping daily habits, workflow zones, and storage needs before any surface finish or furniture piece is chosen.',
        },
        {
          number: '02',
          title: 'Functional Spaces',
          description:
            'Circulation, ergonomics, and natural-to-ambient lighting are calibrated so rooms feel open, intuitive, and comfortable over time.',
        },
        {
          number: '03',
          title: 'Attention to Detail',
          description:
            'Material junctions, bespoke joinery proportions, and hardware details are refined carefully so the whole interior reads as one calm composition.',
        },
        {
          number: '04',
          title: 'Coordinated Design-to-Build',
          description:
            'Design intent, technical documentation, and site installation remain connected under one coherent workflow from concept to handover.',
        },
      ],
    },
    process: {
      eyebrow: 'OUR PROCESS',
      heading: 'Clear milestones from first conversation to finished handover.',
      intro:
        'A transparent five-stage workflow keeps homeowners and business teams informed at every decision point.',
      ctaLabel: 'Explore Our Process',
      ctaHref: '/en/process/',
      stages: [
        {
          step: '01',
          title: 'Consultation & Discovery',
          description: 'Understanding spatial goals, daily routines or team workflows, aesthetic direction, and project parameters.',
        },
        {
          step: '02',
          title: 'Concept & Space Planning',
          description: 'Developing floor layout options, directional moodboards, and an initial palette of materials and finishes.',
        },
        {
          step: '03',
          title: 'Design Development',
          description: 'Refining spatial visualizations, technical drawings, lighting layouts, and custom joinery specifications.',
        },
        {
          step: '04',
          title: 'Build & Installation',
          description: 'Coordinating interior works, custom furniture fabrication, and careful on-site fitting and finishing.',
        },
        {
          step: '05',
          title: 'Final Review & Handover',
          description: 'Conducting a thorough walkthrough, resolving fine finishing details, and handing over a space ready for everyday use.',
        },
      ],
    },
    consultationCta: {
      eyebrow: 'START A CONVERSATION',
      heading: 'Planning a residential or commercial interior project?',
      body: 'Share your space goals, preferred mood, or upcoming renovation scope. Our Contact page provides a structured starting point for your consultation.',
      primaryLabel: 'Discuss Your Project',
      primaryHref: '/en/contact/',
      secondaryLabel: 'Explore Projects',
      secondaryHref: '/en/projects/',
      note: 'The consultation brief and direct WhatsApp pathway are hosted on the Contact page.',
    },
  },
};
