/**
 * Structured data (schema.org JSON-LD) built from the single source of truth
 * in site.ts. Every value here mirrors content already visible on the site
 * (brand name and logo in the header/footer, contact details and social links
 * in the footer), so the markup matches visible content per Google's guidance.
 *
 * - Organization + WebSite are injected site-wide by BaseLayout.
 * - Service is injected by BaseLayout on each of the eight solution pages
 *   (and on the two AI product pages, which pass `serviceName`),
 *   keyed off the canonical `solutions` list, with the page's own name and
 *   description. No geographic or capability claims are added.
 */
import { site, canonicalUrl } from './site';
import type { Job } from './careers';

/** Stable @id anchors so entities can reference each other across pages. */
export const ORG_ID = `${site.canonical}/#organization`;
export const WEBSITE_ID = `${site.canonical}/#website`;

const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: site.name,
  alternateName: site.shortName,
  url: `${site.canonical}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${site.canonical}/brand/tls-mark.png`,
  },
  description: site.positioning,
  slogan: site.tagline,
  email: site.email,
  telephone: site.phone,
  sameAs: [site.social.linkedin, site.social.facebook, site.social.youtube],
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'sales',
    email: site.email,
    telephone: site.phone,
    url: canonicalUrl('/contact/'),
  },
};

const website = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: `${site.canonical}/`,
  name: site.name,
  inLanguage: 'en-US',
  publisher: { '@id': ORG_ID },
};

/** Site-wide graph: the brand entity and the website, injected on every page. */
export const siteSchema = {
  '@context': 'https://schema.org',
  '@graph': [organization, website],
};

/** A Service node for a solution page, provided by the Organization entity. */
export function serviceSchema(name: string, description: string, path: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    serviceType: name,
    description,
    url: canonicalUrl(path),
    provider: { '@id': ORG_ID },
  };
}

/** One step in a breadcrumb trail (site path, not a full URL). */
export interface Crumb {
  name: string;
  path: string;
}

/**
 * BreadcrumbList for a page (brief T2.4). The trail mirrors the page's
 * visible breadcrumb where it has one, always starting from Home.
 */
export function breadcrumbSchema(trail: Crumb[]) {
  const items = [{ name: 'Home', path: '/' }, ...trail];
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: canonicalUrl(c.path),
    })),
  };
}

/**
 * JobPosting for an open role's page (/careers/<ref>/), built from the JD as
 * it shows on the page (src/data/careers.ts). The hiring organization is TLS,
 * which posts the role; the JDs keep the client unnamed. A role no longer
 * open gets no JobPosting.
 */
export function jobPostingSchema(j: Job, path: string) {
  const esc = (t: string) => t.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const facts = j.facts.filter((f) => f.label !== 'Location' && f.label !== 'Engagement');
  const description = [
    ...j.about.map((p) => `<p>${esc(p)}</p>`),
    facts.length ? `<ul>${facts.map((f) => `<li>${esc(f.label)}: ${esc(f.value)}</li>`).join('')}</ul>` : '',
    ...j.sections.map((s) => `<p><strong>${esc(s.heading)}</strong></p><ul>${s.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`),
  ].join('');
  return {
    '@context': 'https://schema.org',
    '@type': 'JobPosting',
    title: j.title,
    description,
    identifier: { '@type': 'PropertyValue', name: site.name, value: j.ref },
    datePosted: j.posted,
    employmentType: j.employmentType,
    hiringOrganization: { '@type': 'Organization', '@id': ORG_ID, name: site.name, sameAs: `${site.canonical}/`, logo: `${site.canonical}/brand/tls-mark.png` },
    url: canonicalUrl(path),
    directApply: false,
    ...(j.skills.length ? { skills: j.skills.join(', ') } : {}),
    ...(j.place
      ? {
          jobLocation: {
            '@type': 'Place',
            address: {
              '@type': 'PostalAddress',
              ...(j.place.locality ? { addressLocality: j.place.locality } : {}),
              addressRegion: j.place.region,
              addressCountry: j.place.country,
            },
          },
        }
      : {}),
    ...(j.remoteCountry ? { jobLocationType: 'TELECOMMUTE', applicantLocationRequirements: { '@type': 'Country', name: j.remoteCountry } } : {}),
  };
}
