import type { SiteLanguage } from '@/data/navigation';

export type ProjectCategory = 'residential' | 'commercial';

export interface ConceptProject {
  slug: string;
  category: ProjectCategory;
  featured: boolean;
  statusLabel: Record<SiteLanguage, string>;
  title: Record<SiteLanguage, string>;
  roomType: Record<SiteLanguage, string>;
  style: string;
  locationLabel: Record<SiteLanguage, string>;
  summary: Record<SiteLanguage, string>;
  materials: string[];
  image: {
    src: string;
    width: number;
    height: number;
    alt: Record<SiteLanguage, string>;
  };
}

// Original AI-generated Warm Contemporary / Japandi concept visualizations stored locally in public/images/projects/.
export const projects: ConceptProject[] = [
  {
    slug: 'senja-residence-concept',
    category: 'residential',
    featured: true,
    statusLabel: {
      id: 'Concept Project',
      en: 'Concept Project',
    },
    title: {
      id: 'Rumah Senja — Ruang Keluarga & Makan',
      en: 'Senja Residence — Living & Dining',
    },
    roomType: {
      id: 'Ruang Keluarga & Ruang Makan Terbuka',
      en: 'Open-Plan Living & Dining',
    },
    style: 'Warm Japandi',
    locationLabel: {
      id: 'Studi Konsep Hunian',
      en: 'Residential Concept Study',
    },
    summary: {
      id: 'Konsep ruang keluarga dan meja makan yang mengalir terbuka, memanfaatkan tirai linen tipis, dinding bertekstur hangat, dan furnitur kayu walnut untuk suasana tenang sepanjang hari.',
      en: 'An open living and dining concept shaped around sheer daylight filtering, warm limewash plaster, and natural walnut joinery for calm daily gatherings.',
    },
    materials: ['Natural Walnut', 'Limewash Sand', 'Linen Drapery', 'Honed Travertine'],
    image: {
      src: '/images/projects/concept-senja-living.jpg',
      width: 1152,
      height: 864,
      alt: {
        id: 'Visualisasi konseptual ruang makan dan ruang keluarga bergaya Warm Japandi dengan meja kayu walnut, kursi rotan, tirai linen, dan pencahayaan hangat.',
        en: 'Concept visualization of a warm Japandi dining and living room featuring a walnut dining table, woven rattan chairs, linen curtains, and soft cove lighting.',
      },
    },
  },
  {
    slug: 'karsa-workspace-concept',
    category: 'commercial',
    featured: true,
    statusLabel: {
      id: 'Concept Project',
      en: 'Concept Project',
    },
    title: {
      id: 'Studio Karsa — Ruang Kerja & Rapat',
      en: 'Karsa Studio — Workspace & Meeting Room',
    },
    roomType: {
      id: 'Ruang Rapat & Lounge Studio',
      en: 'Studio Meeting & Lounge Area',
    },
    style: 'Warm Contemporary',
    locationLabel: {
      id: 'Studi Konsep Komersial',
      en: 'Commercial Concept Study',
    },
    summary: {
      id: 'Rancangan ruang kerja butik yang menyeimbangkan akustik panel kisi kayu, aksen dinding sage lembut, dan pencahayaan alami agar diskusi tim terasa fokus sekaligus akrab.',
      en: 'A boutique workspace concept combining vertical timber acoustic paneling, muted sage plaster accents, and generous daylight for focused yet welcoming collaboration.',
    },
    materials: ['Ribbed Oak', 'Sage Mineral Plaster', 'Walnut Table', 'Bouclé Upholstery'],
    image: {
      src: '/images/projects/concept-karsa-workspace.jpg',
      width: 1152,
      height: 864,
      alt: {
        id: 'Visualisasi konseptual ruang kerja dan rapat komersial dengan meja walnut panjang, panel kisi kayu, aksen dinding sage lembut, dan jendela tinggi.',
        en: 'Concept visualization of a boutique commercial workspace with a long walnut conference table, ribbed timber wall panels, muted sage walls, and tall daylight windows.',
      },
    },
  },
  {
    slug: 'teduh-courtyard-kitchen-concept',
    category: 'residential',
    featured: true,
    statusLabel: {
      id: 'Concept Project',
      en: 'Concept Project',
    },
    title: {
      id: 'Dapur Teduh — Dapur & Area Sarapan',
      en: 'Teduh Courtyard — Kitchen & Pantry',
    },
    roomType: {
      id: 'Dapur Kustom & Area Sarapan',
      en: 'Bespoke Kitchen & Breakfast Bar',
    },
    style: 'Japandi Minimalist',
    locationLabel: {
      id: 'Studi Konsep Hunian',
      en: 'Residential Concept Study',
    },
    summary: {
      id: 'Eksplorasi kabinet dapur matte ivory dan island walnut beralur yang terhubung langsung dengan bukaan taman, memaksimalkan penyimpanan tersembunyi tanpa kesan penuh.',
      en: 'A tailored kitchen concept pairing matte ivory cabinetry with a curved fluted walnut island and courtyard daylight, keeping storage discreet and circulation effortless.',
    },
    materials: ['Fluted Walnut', 'Matte Ivory Laminate', 'Cream Travertine', 'Brushed Brass'],
    image: {
      src: '/images/projects/concept-teduh-kitchen.jpg',
      width: 1152,
      height: 864,
      alt: {
        id: 'Visualisasi konseptual dapur Japandi dengan kabinet ivory matte, island kayu walnut beralur, permukaan travertine, dan pintu kaca menghadap taman.',
        en: 'Concept visualization of a Japandi kitchen with matte ivory cabinetry, curved fluted walnut island, honed travertine surfaces, and sunlit courtyard doors.',
      },
    },
  },
];

export const featuredProjects = projects.filter((project) => project.featured);
