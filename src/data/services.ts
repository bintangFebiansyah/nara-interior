import type { SiteLanguage } from '@/data/navigation';

export interface ServiceItem {
  id: string;
  number: string;
  audience: Record<SiteLanguage, string>;
  title: Record<SiteLanguage, string>;
  summary: Record<SiteLanguage, string>;
  idealFor: Record<SiteLanguage, string>;
  problemSolved: Record<SiteLanguage, string>;
  scopeIncludes: Record<SiteLanguage, string[]>;
  expectedOutput: Record<SiteLanguage, string>;
}

export const services: ServiceItem[] = [
  {
    id: 'residential',
    number: '01',
    audience: {
      id: 'Hunian',
      en: 'Residential',
    },
    title: {
      id: 'Residential Interior Design',
      en: 'Residential Interior Design',
    },
    summary: {
      id: 'Perencanaan interior rumah dan apartemen yang memadukan alur ruang nyaman, pencahayaan alami, dan material hangat untuk keseharian penghuni.',
      en: 'Thoughtful home and apartment interiors balancing natural light, tactile materials, and comfortable flow for everyday living.',
    },
    idealFor: {
      id: 'Pemilik rumah tapak atau unit apartemen yang ingin menata ruang tinggal baru maupun menyelaraskan suasana seluruh rumah.',
      en: 'Homeowners and apartment residents shaping a newly handed-over residence or bringing visual harmony across existing rooms.',
    },
    problemSolved: {
      id: 'Mengatasi tata letak yang terasa sempit, pencahayaan yang kurang merata, serta penyimpanan rumah tangga yang belum tertata.',
      en: 'Resolves awkward room flow, uneven lighting, and scattered everyday storage so the home feels calmer and easier to maintain.',
    },
    scopeIncludes: {
      id: [
        'Penggalian kebutuhan ruang dan kebiasaan penghuni',
        'Penataan ulang zonasi furnitur dan sirkulasi',
        'Arahan palet warna, material, dan pencahayaan',
        'Visualisasi konsep dan gambar kerja interior',
      ],
      en: [
        'Lifestyle discovery and household spatial brief',
        'Furniture layout planning and circulation flow',
        'Color, material, textile, and lighting direction',
        'Concept visualization and interior technical drawings',
      ],
    },
    expectedOutput: {
      id: 'Panduan desain menyeluruh yang siap menjadi acuan pengerjaan interior hunian Anda.',
      en: 'A cohesive interior design package ready to guide residential fit-out and furnishing decisions.',
    },
  },
  {
    id: 'commercial',
    number: '02',
    audience: {
      id: 'Komersial',
      en: 'Commercial',
    },
    title: {
      id: 'Commercial / Office Interior Design',
      en: 'Commercial / Office Interior Design',
    },
    summary: {
      id: 'Penataan ruang kerja, studio, dan area komersial yang mendukung fokus, kolaborasi tim, serta kesan ruang yang tenang bagi tamu dan klien.',
      en: 'Workspaces, studios, and boutique commercial environments structured for daily focus, collaboration, and a welcoming visitor impression.',
    },
    idealFor: {
      id: 'Pemilik usaha, studio kreatif, dan pengelola kantor yang ingin menghadirkan lingkungan kerja fungsional sekaligus representatif.',
      en: 'Business owners, creative studios, and workplace managers building a functional, composed space for teams and visiting guests.',
    },
    problemSolved: {
      id: 'Menyeimbangkan kebutuhan ruang fokus, ruang rapat, kenyamanan akustik, dan area penerimaan tamu dalam satu alur ruang kerja.',
      en: 'Balances quiet focus zones, meeting areas, acoustic comfort, and welcoming reception spaces within a unified floor plan.',
    },
    scopeIncludes: {
      id: [
        'Pemetaan alur kerja tim dan kebutuhan area tamu',
        'Perencanaan workstation, ruang rapat, dan area tunggu',
        'Pemilihan material tahan pakai dengan nuansa hangat',
        'Koordinasi titik pencahayaan dan tata letak MEP dasar',
      ],
      en: [
        'Team workflow mapping and guest journey zoning',
        'Workstation, meeting room, and reception planning',
        'Durable yet warm surface and upholstery specification',
        'Lighting coordination and baseline spatial service layout',
      ],
    },
    expectedOutput: {
      id: 'Rancangan ruang komersial yang mendukung produktivitas tim dan mencerminkan karakter bisnis Anda.',
      en: 'A structured workplace concept that supports daily team operations and expresses a calm brand presence.',
    },
  },
  {
    id: 'design-build',
    number: '03',
    audience: {
      id: 'Terpadu',
      en: 'End-to-End',
    },
    title: {
      id: 'Interior Design & Build',
      en: 'Interior Design & Build',
    },
    summary: {
      id: 'Pendampingan menyeluruh dari konsep desain, gambar kerja, pemilihan material, hingga koordinasi pengerjaan dan pemasangan di lokasi.',
      en: 'Coordinated execution from initial concept, technical drawings, and material selection through on-site construction and installation.',
    },
    idealFor: {
      id: 'Klien hunian maupun komersial yang menginginkan satu alur koordinasi dari perancangan konsep hingga ruang siap ditempati.',
      en: 'Residential and commercial clients who prefer one coordinated team guiding both design intent and on-site execution.',
    },
    problemSolved: {
      id: 'Mengurangi kesenjangan antara gambar desain dan hasil akhir di lapangan akibat koordinasi vendor yang terpisah.',
      en: 'Reduces mismatches between design drawings and finished site work caused by fragmented handoffs.',
    },
    scopeIncludes: {
      id: [
        'Survey ruang dan pengukuran kondisi eksisting',
        'Pengembangan konsep hingga gambar kerja konstruksi',
        'Kurasi material serta pengawasan pengerjaan lapangan',
        'Pemasangan elemen interior dan peninjauan serah terima',
      ],
      en: [
        'Site measurement and existing condition review',
        'Concept development through construction-ready drawings',
        'Material sourcing and coordinated on-site execution',
        'Interior installation and final walkthrough handover',
      ],
    },
    expectedOutput: {
      id: 'Ruang jadi yang dikerjakan sesuai kesepakatan rancangan, detail material, dan fungsi yang direncanakan.',
      en: 'A completed interior executed in alignment with the approved concept, material palette, and functional plan.',
    },
  },
  {
    id: 'renovation',
    number: '04',
    audience: {
      id: 'Pembaruan Ruang',
      en: 'Space Renewal',
    },
    title: {
      id: 'Renovation',
      en: 'Renovation',
    },
    summary: {
      id: 'Pembaruan tata letak, pencahayaan, dan permukaan ruang eksisting agar kembali terasa relevan, rapi, dan lebih nyaman digunakan.',
      en: 'Targeted spatial reconfiguration, lighting updates, and surface refreshes to bring clarity and lasting comfort to existing interiors.',
    },
    idealFor: {
      id: 'Pemilik bangunan atau penyewa ruang komersial yang ingin memperbarui interior lama tanpa membangun ulang dari nol.',
      en: 'Property owners or commercial tenants refreshing dated interiors or adapting existing layouts for new needs.',
    },
    problemSolved: {
      id: 'Memperbaiki ruangan yang terasa gelap, terpecah sekatnya, atau memiliki finishing yang sudah usang dan sulit dirawat.',
      en: 'Addresses enclosed layouts, dated finishes, and inefficient storage in existing homes or workplaces.',
    },
    scopeIncludes: {
      id: [
        'Evaluasi kondisi ruang eksisting dan potensi pembukaan ruang',
        'Penyesuaian partisi ringan, plafon, lantai, dan dinding',
        'Pembaruan sistem pencahayaan agar lebih hangat dan merata',
        'Integrasi penyimpanan dan perbaikan detail finishing',
      ],
      en: [
        'Existing layout evaluation and reconfiguration options',
        'Light partition, ceiling, wall, and flooring updates',
        'Layered ambient and task lighting improvements',
        'Surface renewal and cleaner built-in storage integration',
      ],
    },
    expectedOutput: {
      id: 'Ruang eksisting yang lebih terang, lega, dan selaras dengan kebutuhan aktivitas saat ini.',
      en: 'An existing interior renewed to feel brighter, better organized, and suited to present-day routines.',
    },
  },
  {
    id: 'custom-furniture',
    number: '05',
    audience: {
      id: 'Furnitur Presisi',
      en: 'Bespoke Joinery',
    },
    title: {
      id: 'Custom Furniture',
      en: 'Custom Furniture',
    },
    summary: {
      id: 'Pembuatan furnitur terpasang maupun lepas seperti kitchen set, lemari penyimpanan, dan meja kerja yang disesuaikan dengan proporsi ruang.',
      en: 'Made-to-measure cabinetry, kitchen systems, storage walls, and worktables proportioned cleanly to your room architecture.',
    },
    idealFor: {
      id: 'Hunian atau kantor dengan ukuran sudut ruang khusus yang membutuhkan furnitur pas ukuran dan menyatu dengan estetika interior.',
      en: 'Homes or offices needing made-to-fit cabinetry, kitchens, or desks tailored to specific dimensions and storage habits.',
    },
    problemSolved: {
      id: 'Menghindari ruang terbuang akibat furnitur siap pakai yang ukurannya tidak presisi atau kapasitas penyimpanannya kurang optimal.',
      en: 'Eliminates wasted corners and visual clutter caused by off-the-shelf pieces that do not fit room proportions.',
    },
    scopeIncludes: {
      id: [
        'Pengukuran detail area kabinet atau furnitur',
        'Perancangan kompartemen sesuai barang dan alur penggunaan',
        'Pemilihan veneer kayu, HPL matte, batu, serta hardware',
        'Fabrikasi workshop dan pemasangan presisi di lokasi',
      ],
      en: [
        'Accurate on-site joinery measurement',
        'Internal compartment planning around daily use',
        'Timber, matte laminate, stone, and hardware selection',
        'Workshop fabrication and clean on-site fitting',
      ],
    },
    expectedOutput: {
      id: 'Furnitur kustom yang proporsional, rapi, dan menyatu dengan keseluruhan karakter ruangan.',
      en: 'Bespoke furniture and built-in joinery crafted to fit your room dimensions and material language.',
    },
  },
];
