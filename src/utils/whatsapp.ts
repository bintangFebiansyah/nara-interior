import type { SiteLanguage } from '@/data/navigation';

export interface ConsultationFormData {
  name: string;
  visitorWhatsapp: string;
  projectType: 'Residential' | 'Commercial';
  service: string;
  roomType?: string;
  location: string;
  budget?: string;
  description: string;
}

export interface DirectWhatsappContext {
  projectTitle?: string;
  conceptLabel?: string;
}

const INTERNATIONAL_DIGITS_REGEX = /^[1-9]\d{8,14}$/;

/**
 * Validates NARA's configured business WhatsApp number.
 * Must be international digits only (e.g. 628...), without '+', spaces, or punctuation.
 */
export function normalizeBusinessWhatsappNumber(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!INTERNATIONAL_DIGITS_REGEX.test(trimmed)) {
    return null;
  }
  return trimmed;
}

/**
 * Normalizes a visitor's WhatsApp phone input while tolerating common formatting
 * such as spaces, hyphens, parentheses, and leading '+'.
 * Local Indonesian numbers starting with '0' are normalized to '62'.
 */
export function normalizeVisitorWhatsappNumber(raw: string): string | null {
  const stripped = raw.trim().replace(/[\s().-]+/g, '');
  if (!stripped) return null;

  const withoutPlus = stripped.startsWith('+') ? stripped.slice(1) : stripped;
  if (!/^\d+$/.test(withoutPlus)) {
    return null;
  }

  const normalized = withoutPlus.startsWith('0') ? `62${withoutPlus.slice(1)}` : withoutPlus;
  if (!INTERNATIONAL_DIGITS_REGEX.test(normalized)) {
    return null;
  }

  return normalized;
}

export function buildDirectWhatsappGreeting(lang: SiteLanguage, context?: DirectWhatsappContext): string {
  if (context?.projectTitle) {
    const label = context.conceptLabel ?? 'Concept Project';
    if (lang === 'id') {
      return `Halo NARA Living & Space, saya ingin berkonsultasi mengenai proyek interior dengan referensi ${label} "${context.projectTitle}". Mohon informasi langkah konsultasi selanjutnya.`;
    }
    return `Hello NARA Living & Space, I would like to discuss an interior project inspired by the ${label} "${context.projectTitle}". Please let me know the next steps for a consultation.`;
  }

  if (lang === 'id') {
    return 'Halo NARA Living & Space, saya ingin berkonsultasi mengenai kebutuhan desain atau pengerjaan interior ruang saya. Mohon informasi langkah konsultasi selanjutnya.';
  }

  return 'Hello NARA Living & Space, I would like to discuss an interior design or build project for my space. Please share the next steps for an initial consultation.';
}

export function buildConsultationWhatsappMessage(data: ConsultationFormData, lang: SiteLanguage): string {
  const normalizedPhone = normalizeVisitorWhatsappNumber(data.visitorWhatsapp) ?? data.visitorWhatsapp.trim();
  const room = data.roomType?.trim();
  const budget = data.budget?.trim();

  if (lang === 'id') {
    const lines = [
      'Halo NARA Living & Space, saya ingin berkonsultasi mengenai proyek interior.',
      '',
      `Nama: ${data.name.trim()}`,
      `Nomor WhatsApp: ${normalizedPhone}`,
      `Jenis proyek: ${data.projectType}`,
      `Layanan: ${data.service.trim()}`,
      room ? `Jenis ruang: ${room}` : null,
      `Lokasi proyek: ${data.location.trim()}`,
      budget ? `Estimasi anggaran: ${budget}` : null,
      `Kebutuhan: ${data.description.trim()}`,
      '',
      'Mohon informasi mengenai langkah konsultasi selanjutnya. Terima kasih.',
    ].filter((line): line is string => line !== null);

    return lines.join('\n');
  }

  const lines = [
    'Hello NARA Living & Space, I would like to discuss an interior project.',
    '',
    `Name: ${data.name.trim()}`,
    `WhatsApp Number: ${normalizedPhone}`,
    `Project Type: ${data.projectType}`,
    `Service: ${data.service.trim()}`,
    room ? `Room Type: ${room}` : null,
    `Project Location: ${data.location.trim()}`,
    budget ? `Estimated Budget: ${budget}` : null,
    `Project Brief: ${data.description.trim()}`,
    '',
    'Please let me know the next steps for a consultation. Thank you.',
  ].filter((line): line is string => line !== null);

  return lines.join('\n');
}

export function buildWhatsappUrl(businessNumber: string | null | undefined, message: string): string | null {
  const validNumber = normalizeBusinessWhatsappNumber(businessNumber);
  if (!validNumber) return null;

  const trimmedMessage = message.trim();
  if (!trimmedMessage) return `https://wa.me/${validNumber}`;

  return `https://wa.me/${validNumber}?text=${encodeURIComponent(trimmedMessage)}`;
}
