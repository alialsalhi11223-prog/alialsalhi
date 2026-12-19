import ar from '../content/site.ar.json';
import en from '../content/site.en.json';
import type { Lang } from '../i18n/ui';

export const siteContent = { ar, en } as const;

export type SiteContent = typeof ar;

export function getContent(lang: Lang): SiteContent {
  return siteContent[lang] as SiteContent;
}

export function getPublishedProjects(lang: Lang) {
  return getContent(lang).projects.items.filter((p) => p.published);
}

export function getAllProjectSlugs() {
  return ar.projects.items.map((p) => p.slug);
}
