export type SiteLanguage = 'id' | 'en';

export interface NavigationItem {
  label: string;
  path: string;
}

export const navigation: Record<SiteLanguage, NavigationItem[]> = {
  id: [
    { label: 'Beranda', path: '/' },
    { label: 'Tentang', path: '/about/' },
    { label: 'Layanan', path: '/services/' },
    { label: 'Proyek', path: '/projects/' },
    { label: 'Proses', path: '/process/' },
    { label: 'Kontak', path: '/contact/' },
  ],
  en: [
    { label: 'Home', path: '/en/' },
    { label: 'About', path: '/en/about/' },
    { label: 'Services', path: '/en/services/' },
    { label: 'Projects', path: '/en/projects/' },
    { label: 'Process', path: '/en/process/' },
    { label: 'Contact', path: '/en/contact/' },
  ],
};
