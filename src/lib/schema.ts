import { SITE, EDITORIAL } from '../data/site';

export const abs = (path: string) => new URL(path, SITE.url).toString();

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  const all = [{ name: 'Home', href: '/' }, ...items];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: all.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.href),
    })),
  };
}

export const authorSchema = {
  '@type': 'Organization',
  name: EDITORIAL.team,
  url: abs(`/${EDITORIAL.slug}/`),
  parentOrganization: { '@id': abs('/#organization') },
};

export const orgSchema = {
  '@type': 'Organization',
  '@id': abs('/#organization'),
  name: SITE.name,
  url: SITE.url,
  logo: abs('/logo.png'),
  email: SITE.email,
};

export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  published: Date;
  updated: Date;
  section?: string;
  image?: string | string[];
  wordCount?: number;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: abs(opts.path),
    datePublished: opts.published.toISOString(),
    dateModified: opts.updated.toISOString(),
    author: authorSchema,
    publisher: orgSchema,
    image: opts.image ?? abs('/og-default.png'),
    ...(opts.section ? { articleSection: opts.section } : {}),
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
    inLanguage: 'en-US',
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
