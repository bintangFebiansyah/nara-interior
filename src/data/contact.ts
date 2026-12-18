import type { SiteLanguage } from '@/data/navigation';

export interface ContactConfig {
  whatsappNumber: string | null;
  email: string | null;
  studioAddress: string | null;
  operatingHours: Record<SiteLanguage, string | null>;
  socialHandles: Array<{ label: string; handle: string | null }>;
}

const rawWhatsapp = (import.meta.env.PUBLIC_NARA_WHATSAPP_NUMBER ?? '').trim();

export const contactConfig: ContactConfig = {
  whatsappNumber: rawWhatsapp.length > 0 ? rawWhatsapp : null,
  email: null,
  studioAddress: null,
  operatingHours: {
    id: null,
    en: null,
  },
  socialHandles: [
    { label: 'Instagram', handle: null },
    { label: 'LinkedIn', handle: null },
  ],
};

export function isWhatsappConfigured(): boolean {
  return Boolean(contactConfig.whatsappNumber);
}
