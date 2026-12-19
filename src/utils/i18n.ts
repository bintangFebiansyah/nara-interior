import type { SiteLanguage } from '@/data/navigation';
import { projects } from '@/data/projects';

const STATIC_BASE_PATHS = new Set<string>([
  '/',
  '/about/',
  '/services/',
  '/projects/',
  '/process/',
  '/contact/',
]);

const PROJECT_SLUGS = new Set<string>(projects.map((project) => project.slug));

function normalizePathname(pathname: string): string {
  const withoutHtml = pathname.replace(/\/index\.html$/i, '/').replace(/\.html$/i, '');
  const trimmed = withoutHtml.replace(/\/+$/, '');
  return trimmed === '' ? '/' : `${trimmed}/`;
}

export function getLanguageFromPath(pathname: string): SiteLanguage {
  return pathname === '/en' || pathname.startsWith('/en/') ? 'en' : 'id';
}

export function getEquivalentLanguagePath(pathname: string, target: SiteLanguage): string {
  const normalized = normalizePathname(pathname);
  const isEnglish = normalized === '/en/' || normalized.startsWith('/en/');
  const basePath = isEnglish ? normalizePathname(normalized.replace(/^\/en(?=\/|$)/, '') || '/') : normalized;

  let resolvedBase = '/';

  if (STATIC_BASE_PATHS.has(basePath)) {
    resolvedBase = basePath;
  } else if (basePath.startsWith('/projects/')) {
    const slug = basePath.slice('/projects/'.length).replace(/\/$/, '');
    resolvedBase = PROJECT_SLUGS.has(slug) ? `/projects/${slug}/` : '/projects/';
  }

  if (target === 'en') {
    return resolvedBase === '/' ? '/en/' : `/en${resolvedBase}`;
  }

  return resolvedBase;
}
