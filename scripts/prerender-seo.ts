import fs from 'node:fs';
import path from 'node:path';
import {
  HOME_SEO,
  SEO_PAGES,
  SITE_URL,
  SeoPageData,
  VERIFIED_BUSINESS,
  buildHomeJsonLd,
  buildPageJsonLd,
} from '../src/data/seoPages';

const DIST_DIR = path.resolve(process.cwd(), 'dist');
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeJsonForScript(data: Record<string, unknown>): string {
  return JSON.stringify(data, null, 2).replace(/</g, '\\u003c');
}

function replaceMetaByName(html: string, name: string, content: string): string {
  const escaped = escapeHtml(content);
  const pattern = new RegExp(
    `<meta\\b[^>]*\\bname=["']${name}["'][^>]*>`,
    'i'
  );
  const replacement = `<meta name="${name}" content="${escaped}" />`;
  if (!pattern.test(html)) {
    return html.replace('</head>', `    ${replacement}\n  </head>`);
  }
  return html.replace(pattern, replacement);
}

function replaceMetaByProperty(html: string, property: string, content: string): string {
  const escaped = escapeHtml(content);
  const pattern = new RegExp(
    `<meta\\b[^>]*\\bproperty=["']${property}["'][^>]*>`,
    'i'
  );
  const replacement = `<meta property="${property}" content="${escaped}" />`;
  if (!pattern.test(html)) {
    return html.replace('</head>', `    ${replacement}\n  </head>`);
  }
  return html.replace(pattern, replacement);
}

function replaceCanonical(html: string, canonicalUrl: string): string {
  const escaped = escapeHtml(canonicalUrl);
  const pattern = /<link\b[^>]*\brel=["']canonical["'][^>]*>/gi;
  const replacement = `<link rel="canonical" href="${escaped}" />`;
  if (!pattern.test(html)) {
    return html.replace('</head>', `    ${replacement}\n  </head>`);
  }
  let replacedOnce = false;
  return html.replace(pattern, () => {
    if (replacedOnce) return '';
    replacedOnce = true;
    return replacement;
  });
}

function replaceJsonLd(html: string, schemaObj: Record<string, unknown>): string {
  const pattern = /<script\b[^>]*\bid=["']route-jsonld["'][^>]*>[\s\S]*?<\/script>/i;
  const replacement = `<script id="route-jsonld" type="application/ld+json">\n${escapeJsonForScript(
    schemaObj
  )}\n    </script>`;
  if (!pattern.test(html)) {
    return html.replace('</head>', `    ${replacement}\n  </head>`);
  }
  return html.replace(pattern, replacement);
}

function injectLcpPreload(html: string, heroImagePath: string): string {
  // Remove any previously injected LCP preload link so re-runs stay idempotent
  const cleaned = html.replace(
    /\s*<link\b[^>]*\bdata-lcp-preload=["']true["'][^>]*>/gi,
    ''
  );
  const match = heroImagePath.match(/\/([^/]+)\.(?:jpe?g|png|webp)$/i);
  if (!match) return cleaned;
  const base = match[1];
  const publicImagesDir = path.resolve(process.cwd(), 'public', 'images');
  const widths = [480, 800, 1200].filter((w) =>
    fs.existsSync(path.join(publicImagesDir, `${base}-${w}w.webp`))
  );
  if (widths.length === 0) return cleaned;
  const srcSet = widths.map((w) => `/images/${base}-${w}w.webp ${w}w`).join(', ');
  const preloadTag = `<link data-lcp-preload="true" rel="preload" as="image" type="image/webp" imagesrcset="${srcSet}" imagesizes="(max-width: 1023px) 100vw, 50vw" fetchpriority="high" />`;
  return cleaned.replace('</head>', `    ${preloadTag}\n  </head>`);
}

function renderHomeFallback(): string {
  const linksHtml = SEO_PAGES.map(
    (entry) =>
      `<li><a href="${escapeHtml(entry.path)}">${escapeHtml(entry.h1)}</a></li>`
  ).join('');
  const blr = VERIFIED_BUSINESS.centres.bengaluru;
  const klb = VERIFIED_BUSINESS.centres.kalaburagi;

  return `<main>
    <section>
      <h1>Modular Kitchens, Wardrobes &amp; Home Interiors in Bengaluru and Kalaburagi</h1>
      <p>The Millimeter designs and manufactures custom modular kitchens, wardrobes and fitted home interiors for apartments, independent houses and villas. Our team combines space planning with factory-made cabinetry, CNC panel processing and coordinated installation.</p>
      <p>Choose from modular kitchen layouts, sliding and hinged wardrobes, walk-in storage, TV units, crockery cabinets and bathroom vanities. Material options include IS 710 BWP plywood, HDHMR and SS304 for suitable applications, with a choice of shutter finishes and soft-close hardware.</p>
    </section>
    <nav aria-label="Services by city">
      <h2>Explore our services</h2>
      <ul>${linksHtml}</ul>
    </nav>
    <section>
      <h2>Visit The Millimeter experience centres</h2>
      <h3>Bengaluru — HSR Layout</h3>
      <p>${escapeHtml(blr.fullAddress)}</p>
      <p><a href="${escapeHtml(blr.mapsUrl)}">Get directions to our Bengaluru studio</a></p>
      <h3>Kalaburagi (Gulbarga) — Ring Road</h3>
      <p>${escapeHtml(klb.fullAddress)}</p>
      <p><a href="${escapeHtml(klb.mapsUrl)}">Get directions to our Kalaburagi studio</a></p>
      <p>Both experience centres are open ${escapeHtml(VERIFIED_BUSINESS.hoursDisplay)}. Call <a href="tel:${escapeHtml(VERIFIED_BUSINESS.phoneE164)}">${escapeHtml(VERIFIED_BUSINESS.phoneDisplay)}</a> or email <a href="mailto:${escapeHtml(VERIFIED_BUSINESS.email)}">${escapeHtml(VERIFIED_BUSINESS.email)}</a> to arrange a consultation.</p>
    </section>
  </main>`;
}

function renderFallbackBody(page: SeoPageData): string {
  const centre = VERIFIED_BUSINESS.centres[page.city];
  const linksHtml = SEO_PAGES.map(
    (entry) =>
      `<li><a href="${escapeHtml(entry.path)}">${escapeHtml(entry.h1)}</a></li>`
  ).join('');
  const highlightsHtml = page.highlights
    .map(
      (item) =>
        `<li><strong>${escapeHtml(item.title)}:</strong> ${escapeHtml(item.detail)}</li>`
    )
    .join('');
  const specsHtml = page.specifications
    .map(
      (item) =>
        `<tr><th>${escapeHtml(item.label)}</th><td>${escapeHtml(item.value)}</td></tr>`
    )
    .join('');
  const faqHtml = page.faq
    .map(
      (entry) =>
        `<section><h3>${escapeHtml(entry.question)}</h3><p>${escapeHtml(entry.answer)}</p></section>`
    )
    .join('');
  const contextHtml = page.localContextParagraphs
    .map((p) => `<p>${escapeHtml(p)}</p>`)
    .join('');

  return `<main>
        <nav aria-label="Breadcrumb">
          <a href="/">Home</a> / <span>${escapeHtml(page.h1)}</span>
        </nav>
        <h1>${escapeHtml(page.h1)}</h1>
        <p>${escapeHtml(page.heroLead)}</p>
        <section>
          <h2>${escapeHtml(page.localContextHeading)}</h2>
          ${contextHtml}
        </section>
        <section>
          <h2>${escapeHtml(page.highlightsHeading)}</h2>
          <ul>${highlightsHtml}</ul>
        </section>
        <section>
          <h2>${escapeHtml(page.specsHeading)}</h2>
          <table><tbody>${specsHtml}</tbody></table>
        </section>
        <section>
          <h2>Verified Experience Centre</h2>
          <p>${escapeHtml(centre.name)}</p>
          <p>${escapeHtml(centre.fullAddress)}</p>
          <p>Hours: ${escapeHtml(centre.hoursDisplay)}</p>
          <p>Phone: <a href="tel:${escapeHtml(VERIFIED_BUSINESS.phoneE164)}">${escapeHtml(
            VERIFIED_BUSINESS.phoneDisplay
          )}</a> | Email: <a href="mailto:${escapeHtml(VERIFIED_BUSINESS.email)}">${escapeHtml(
            VERIFIED_BUSINESS.email
          )}</a></p>
          <p><a href="${escapeHtml(centre.mapsUrl)}">Open on Google Maps</a></p>
        </section>
        <section>
          <h2>Frequently Asked Questions</h2>
          ${faqHtml}
        </section>
        <nav aria-label="Services by city">
          <ul>
            <li><a href="/">The Millimeter Home</a></li>
            ${linksHtml}
          </ul>
        </nav>
      </main>`;
}

function replaceRootContent(html: string, innerHtml: string): string {
  const startMarker = '<div id="root">';
  const startIdx = html.indexOf(startMarker);
  const bodyCloseIdx = html.indexOf('</body>', startIdx);
  if (startIdx === -1 || bodyCloseIdx === -1) {
    throw new Error('Could not locate #root container or </body> in dist/index.html');
  }
  const closeIdx = html.lastIndexOf('</div>', bodyCloseIdx);
  if (closeIdx === -1 || closeIdx <= startIdx) {
    throw new Error('Could not locate closing </div> for #root in dist/index.html');
  }
  return (
    html.slice(0, startIdx + startMarker.length) +
    `\n      ${innerHtml}\n    ` +
    html.slice(closeIdx)
  );
}

function verifyHtml(html: string, label: string, expectedCanonical: string): void {
  const titleCount = (html.match(/<title\b[^>]*>[\s\S]*?<\/title>/gi) || []).length;
  const descCount = (html.match(/<meta\b[^>]*\bname=["']description["'][^>]*>/gi) || []).length;
  const canonicalMatches = html.match(/<link\b[^>]*\brel=["']canonical["'][^>]*>/gi) || [];
  const jsonLdMatches = [
    ...html.matchAll(/<script\b[^>]*\bid=["']route-jsonld["'][^>]*>([\s\S]*?)<\/script>/gi),
  ];

  if (titleCount !== 1) throw new Error(`${label}: expected 1 <title>, found ${titleCount}`);
  if (descCount !== 1) throw new Error(`${label}: expected 1 meta description, found ${descCount}`);
  if (canonicalMatches.length !== 1) {
    throw new Error(`${label}: expected 1 canonical link, found ${canonicalMatches.length}`);
  }
  if (!canonicalMatches[0].includes(`href="${expectedCanonical}"`)) {
    throw new Error(`${label}: canonical mismatch (${canonicalMatches[0]})`);
  }
  if (jsonLdMatches.length !== 1) {
    throw new Error(`${label}: expected 1 route-jsonld script, found ${jsonLdMatches.length}`);
  }
  JSON.parse(jsonLdMatches[0][1].trim());
}

function main(): void {
  if (!fs.existsSync(INDEX_HTML_PATH)) {
    throw new Error('dist/index.html not found. Run vite build before prerender-seo.ts.');
  }

  const baseHtml = fs.readFileSync(INDEX_HTML_PATH, 'utf8');

  // Verify homepage dist/index.html stays canonical, synced with HOME_SEO, and single-schema
  let homeHtml = baseHtml.replace(
    /<title\b[^>]*>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(HOME_SEO.title)}</title>`
  );
  homeHtml = replaceMetaByName(homeHtml, 'description', HOME_SEO.metaDescription);
  homeHtml = replaceMetaByName(homeHtml, 'robots', HOME_SEO.robots);
  homeHtml = replaceCanonical(homeHtml, HOME_SEO.canonical);

  homeHtml = replaceMetaByProperty(homeHtml, 'og:type', 'website');
  homeHtml = replaceMetaByProperty(homeHtml, 'og:site_name', 'The Millimeter');
  homeHtml = replaceMetaByProperty(homeHtml, 'og:locale', 'en_IN');
  homeHtml = replaceMetaByProperty(homeHtml, 'og:url', HOME_SEO.canonical);
  homeHtml = replaceMetaByProperty(homeHtml, 'og:title', HOME_SEO.title);
  homeHtml = replaceMetaByProperty(homeHtml, 'og:description', HOME_SEO.metaDescription);
  homeHtml = replaceMetaByProperty(homeHtml, 'og:image', HOME_SEO.ogImage);
  homeHtml = replaceMetaByProperty(homeHtml, 'og:image:alt', HOME_SEO.ogImageAlt);

  homeHtml = replaceMetaByName(homeHtml, 'twitter:card', 'summary_large_image');
  homeHtml = replaceMetaByName(homeHtml, 'twitter:title', HOME_SEO.title);
  homeHtml = replaceMetaByName(homeHtml, 'twitter:description', HOME_SEO.metaDescription);
  homeHtml = replaceMetaByName(homeHtml, 'twitter:image', HOME_SEO.ogImage);
  homeHtml = replaceMetaByName(homeHtml, 'twitter:image:alt', HOME_SEO.ogImageAlt);

  homeHtml = replaceJsonLd(homeHtml, buildHomeJsonLd());
  homeHtml = injectLcpPreload(
    homeHtml,
    '/src/assets/images/hero_modular_kitchen_1797566557472.jpg'
  );
  homeHtml = replaceRootContent(homeHtml, renderHomeFallback());
  verifyHtml(homeHtml, 'dist/index.html', HOME_SEO.canonical);
  fs.writeFileSync(INDEX_HTML_PATH, homeHtml, 'utf8');

  // Generate static entry point dist/<slug>/index.html for each SEO landing page
  for (const page of SEO_PAGES) {
    const absoluteHeroImage = page.heroImage.startsWith('http')
      ? page.heroImage
      : `${SITE_URL}${page.heroImage}`;

    let html = baseHtml.replace(
      /<title\b[^>]*>[\s\S]*?<\/title>/i,
      `<title>${escapeHtml(page.title)}</title>`
    );
    html = replaceMetaByName(html, 'description', page.metaDescription);
    html = replaceMetaByName(html, 'robots', HOME_SEO.robots);
    html = replaceCanonical(html, page.canonical);

    html = replaceMetaByProperty(html, 'og:type', 'website');
    html = replaceMetaByProperty(html, 'og:site_name', 'The Millimeter');
    html = replaceMetaByProperty(html, 'og:locale', 'en_IN');
    html = replaceMetaByProperty(html, 'og:url', page.canonical);
    html = replaceMetaByProperty(html, 'og:title', page.title);
    html = replaceMetaByProperty(html, 'og:description', page.metaDescription);
    html = replaceMetaByProperty(html, 'og:image', absoluteHeroImage);
    html = replaceMetaByProperty(html, 'og:image:alt', page.heroImageAlt);

    html = replaceMetaByName(html, 'twitter:card', 'summary_large_image');
    html = replaceMetaByName(html, 'twitter:title', page.title);
    html = replaceMetaByName(html, 'twitter:description', page.metaDescription);
    html = replaceMetaByName(html, 'twitter:image', absoluteHeroImage);
    html = replaceMetaByName(html, 'twitter:image:alt', page.heroImageAlt);

    html = replaceJsonLd(html, buildPageJsonLd(page));
    html = injectLcpPreload(html, page.heroImage);
    html = replaceRootContent(html, renderFallbackBody(page));

    verifyHtml(html, `dist/${page.slug}/index.html`, page.canonical);

    const outDir = path.join(DIST_DIR, page.slug);
    fs.mkdirSync(outDir, { recursive: true });
    fs.writeFileSync(path.join(outDir, 'index.html'), html, 'utf8');
  }

  console.log(
    `Prerendered ${SEO_PAGES.length} SEO landing pages + verified dist/index.html`
  );
}

main();
