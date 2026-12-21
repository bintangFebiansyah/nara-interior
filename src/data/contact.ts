import type { SiteLanguage } from '@/data/navigation';
import { normalizeBusinessWhatsappNumber } from '@/utils/whatsapp';

export interface DemoContactDetails {
  whatsappDisplay: string;
  email: string;
  studioAddress: string;
  operatingHours: Record<SiteLanguage, string[]>;
  instagramHandle: string;
}

export interface ContactConfig {
  whatsappNumber: string | null;
  demoDetails: DemoContactDetails;
}

const rawWhatsapp = import.meta.env.PUBLIC_NARA_WHATSAPP_NUMBER;

// Centralized contact configuration.
// Demo values below are fictional/non-active showcase placeholders and must never be rendered as active tel/mailto/wa.me links.
export const contactConfig: ContactConfig = {
  whatsappNumber: normalizeBusinessWhatsappNumber(rawWhatsapp),
  demoDetails: {
    whatsappDisplay: '+62 000-0000-0000',
    email: 'hello@nara-demo.example',
    studioAddress: 'Medan, Sumatera Utara, Indonesia',
    operatingHours: {
      id: ['Senin–Jumat, 09.00–17.00 WIB', 'Sabtu, 09.00–14.00 WIB'],
      en: ['Monday–Friday, 09:00–17:00 WIB', 'Saturday, 09:00–14:00 WIB'],
    },
    instagramHandle: '@nara.living.demo',
  },
};

export function isWhatsappConfigured(): boolean {
  return Boolean(contactConfig.whatsappNumber);
}
