import type { SiteLanguage } from '@/data/navigation';

export interface ServiceItem {
  id: string;
  number: string;
  audience: Record<SiteLanguage, string>;
  title: Record<SiteLanguage, string>;
  summary: Record<SiteLanguage, string>;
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
  },
];
