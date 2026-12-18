import type { SiteLanguage } from '@/data/navigation';

export function getLanguageFromPath(pathname: string): SiteLanguage {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'id';
}

export function getEquivalentLanguagePath(pathname: string, target: SiteLanguage): string {
  const cleanPath = pathname.replace(/\/$/, '') || '/';
  const isEnglish = cleanPath === '/en' || cleanPath.startsWith('/en/');
  const basePath = isEnglish ? cleanPath.replace(/^\/en(?=\/|$)/, '') || '/' : cleanPath;
  const normalizedBase = basePath.startsWith('/') ? basePath : `/${basePath}`;

  if (target === 'en') {
    return normalizedBase === '/' ? '/en/' : `/en${normalizedBase}/`;
  }

  return normalizedBase === '/' ? '/' : `${normalizedBase}/`;
}
