/**
 * Structured data (schema.org JSON-LD) that helps Google show the
 * business name, phone, address and logo in search results.
 */
import { site } from './site';
import wireDrum from '../assets/gallery/tm-copper-wire-enamelled-wire-drum.webp';
import wireSpools from '../assets/gallery/tm-copper-wire-enamelled-wire-spools.webp';
import varnishBottles from '../assets/gallery/tm-copper-wire-insulating-varnish-bottles.webp';
import ceoPhoto from '../assets/team/hafiz-usman-ceo-tm-copper-wire.webp';

const abs = (path: string) => new URL(path, site.url).href;

export const businessId = `${site.url}/#business`;
export const websiteId = `${site.url}/#website`;

export function businessSchema() {
  const sameAs = [site.maps.shareUrl, ...Object.values(site.social).filter(Boolean)];
  return {
    '@type': 'LocalBusiness',
    '@id': businessId,
    name: site.name,
    slogan: site.tagline,
    description: site.description,
    url: abs('/'),
    logo: abs('/icons/icon-512.png'),
    image: abs('/og-image.jpg'),
    telephone: site.phone.href.replace('tel:', ''),
    email: site.email,
    address: {
      '@type': 'PostalAddress',
      streetAddress: `${site.address.line1}, ${site.address.line2}`,
      addressLocality: site.address.city,
      addressRegion: site.address.region,
      postalCode: site.address.postalCode,
      addressCountry: site.address.countryCode,
    },
    hasMap: site.maps.shareUrl,
    areaServed: { '@type': 'Country', name: 'Pakistan' },
    ...(site.founded ? { foundingDate: site.founded } : {}),
    employee: {
      '@type': 'Person',
      name: site.ceo.name,
      jobTitle: site.ceo.title,
      image: abs(ceoPhoto.src),
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: site.phone.href.replace('tel:', ''),
      email: site.email,
      areaServed: 'PK',
      availableLanguage: ['English', 'Urdu'],
    },
    makesOffer: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Super enamelled copper winding wire',
          brand: { '@type': 'Brand', name: site.name },
          url: abs('/products/enamelled-copper-wire/'),
          image: [abs(wireDrum.src), abs(wireSpools.src)],
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Product',
          name: 'Insulating varnish, Class B, H and C',
          brand: { '@type': 'Brand', name: site.name },
          url: abs('/products/insulating-varnish/'),
          image: abs(varnishBottles.src),
        },
      },
    ],
    sameAs,
  };
}

export function websiteSchema() {
  return {
    '@type': 'WebSite',
    '@id': websiteId,
    url: abs('/'),
    name: site.name,
    publisher: { '@id': businessId },
    inLanguage: 'en-PK',
  };
}

export function breadcrumbSchema(items: { name: string; href: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.href),
    })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}
