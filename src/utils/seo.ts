import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

export interface PageSEOProps {
  title: string;
  description: string;
  path: string;
  image?: string;
  type?: 'website' | 'article';
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(selector);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attrName, attrValue);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

export function usePageSEO({
  title,
  description,
  path,
  image = '/images/hero-living-curtains.jpg',
  type = 'website',
}: PageSEOProps) {
  useEffect(() => {
    document.title = title;

    upsertMeta('meta[name="description"]', 'name', 'description', description);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', title);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', description);
    upsertMeta('meta[property="og:type"]', 'property', 'og:type', type);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', image);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', title);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', description);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', image);

    // Canonical URL: hanya dipasang jika canonicalBaseUrl telah diisi domain resmi
    const existingCanonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (siteConfig.canonicalBaseUrl) {
      const base = siteConfig.canonicalBaseUrl.replace(/\/$/, '');
      const cleanPath = path.startsWith('/') ? path : `/${path}`;
      const href = `${base}${cleanPath}`;
      if (existingCanonical) {
        existingCanonical.setAttribute('href', href);
      } else {
        const link = document.createElement('link');
        link.setAttribute('rel', 'canonical');
        link.setAttribute('href', href);
        document.head.appendChild(link);
      }
    } else if (existingCanonical) {
      existingCanonical.remove();
    }

    // Structured Data JSON-LD LocalBusiness hanya memakai data terverifikasi
    const scriptId = 'kayla-gordyn-jsonld';
    let scriptEl = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!scriptEl) {
      scriptEl = document.createElement('script');
      scriptEl.id = scriptId;
      scriptEl.type = 'application/ld+json';
      document.head.appendChild(scriptEl);
    }

    const structuredData: Record<string, unknown> = {
      '@context': 'https://schema.org',
      '@type': 'HomeGoodsStore',
      name: siteConfig.brandName,
      alternateName: [siteConfig.businessName, siteConfig.alternateName],
      description: siteConfig.shortDescription,
      telephone: siteConfig.contact.whatsappInternational,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Pertigaan Jl. Citran, Mentak, Donorojo, Kecamatan Mertoyudan',
        addressLocality: 'Kabupaten Magelang',
        addressRegion: 'Jawa Tengah',
        postalCode: '56172',
        addressCountry: 'ID',
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: [
            'Monday',
            'Tuesday',
            'Wednesday',
            'Thursday',
            'Friday',
            'Saturday',
            'Sunday',
          ],
          opens: '09:00',
          closes: '17:00',
        },
      ],
      areaServed: siteConfig.serviceAreas.map((area) => ({
        '@type': 'Place',
        name: area,
      })),
      hasMap: siteConfig.contact.googleMapsQueryUrl,
    };

    if (siteConfig.canonicalBaseUrl) {
      structuredData.url = siteConfig.canonicalBaseUrl;
    }

    scriptEl.textContent = JSON.stringify(structuredData);
  }, [title, description, path, image, type]);
}
