import { websiteConfig } from '../config/website';
import type { FaqItem, ToolConfig } from '../types/config';

export function buildTitle(title?: string) {
  if (!title) return websiteConfig.metadata.defaultTitle;
  if (title === websiteConfig.metadata.defaultTitle) return title;
  return websiteConfig.metadata.titleTemplate.replace('%s', title);
}

export function absoluteUrl(pathOrUrl: string) {
  if (pathOrUrl.startsWith('http://') || pathOrUrl.startsWith('https://')) {
    return pathOrUrl;
  }

  const base = websiteConfig.site.url.replace(/\/$/, '');
  const path = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${base}${path}`;
}

export function jsonLdScript(data: unknown) {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}

export function createWebsiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: websiteConfig.site.name,
    url: absoluteUrl('/'),
    inLanguage: websiteConfig.site.language,
    description: websiteConfig.site.description,
  };
}

export function createToolJsonLd(tool: ToolConfig) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.title,
    url: absoluteUrl(`/${tool.slug}/`),
    applicationCategory: 'UtilitiesApplication',
    operatingSystem: 'Any',
    inLanguage: websiteConfig.site.language,
    description: tool.description,
    isAccessibleForFree: true,
    publisher: {
      '@type': 'Organization',
      name: websiteConfig.site.name,
      url: absoluteUrl('/'),
    },
  };
}

export function createFaqJsonLd(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  };
}

export function createBreadcrumbJsonLd(items: Array<{ name: string; href: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.href),
    })),
  };
}

export function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}
