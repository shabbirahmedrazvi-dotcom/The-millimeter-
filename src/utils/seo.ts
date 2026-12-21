import {
  HOME_SEO,
  SITE_URL,
  SeoPageData,
  buildHomeJsonLd,
  buildPageJsonLd,
} from '../data/seoPages';

function upsertMeta(
  attr: 'name' | 'property',
  key: string,
  content: string
): void {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  const existing = document.head.querySelectorAll<HTMLLinkElement>('link[rel="canonical"]');
  if (existing.length === 0) {
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = href;
    document.head.appendChild(link);
    return;
  }
  existing[0].href = href;
  for (let i = 1; i < existing.length; i++) {
    existing[i].remove();
  }
}

function replaceJsonLd(schemaObj: Record<string, unknown>): void {
  const id = 'route-jsonld';
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(schemaObj);
}

export function applyRouteSeo(page: SeoPageData | null): void {
  const title = page ? page.title : HOME_SEO.title;
  const description = page ? page.metaDescription : HOME_SEO.metaDescription;
  const canonical = page ? page.canonical : HOME_SEO.canonical;
  const ogImage = page
    ? page.heroImage.startsWith('http')
      ? page.heroImage
      : `${SITE_URL}${page.heroImage}`
    : HOME_SEO.ogImage;
  const ogImageAlt = page ? page.heroImageAlt : HOME_SEO.ogImageAlt;

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', HOME_SEO.robots);
  upsertCanonical(canonical);

  upsertMeta('property', 'og:type', 'website');
  upsertMeta('property', 'og:site_name', 'The Millimeter');
  upsertMeta('property', 'og:locale', 'en_IN');
  upsertMeta('property', 'og:url', canonical);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:image', ogImage);
  upsertMeta('property', 'og:image:alt', ogImageAlt);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', ogImage);
  upsertMeta('name', 'twitter:image:alt', ogImageAlt);

  replaceJsonLd(page ? buildPageJsonLd(page) : buildHomeJsonLd());
}
