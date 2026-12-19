import type { PageKey } from '@/lib/seo';

/* ────────────────────────────────────────────────────────────────
   Site navigation taxonomy.

   One place that says which pages belong together, consumed by the
   header, the footer, the homepage hub sections and the per-page
   "Δείτε επίσης" block. Anchor text and blurbs live on the PAGES
   registry (navLabel / blurb) so a page's link copy is defined once.

   The grouping follows the content hierarchy the site is built around:
   PRODUCTS → FEATURES → EXAMPLES → LEARN → company. Nothing about the
   parent agency's other services belongs here — this site's topical
   identity is "digital wedding invitations", full stop.

   Why this matters: until Sept 2026 the homepage linked to exactly two
   internal URLs and no page had a header or footer. GSC showed 15 of 19
   pages "not indexed" — Google had discovered them via the sitemap but
   had no link-graph reason to spend crawl budget on them.
   ──────────────────────────────────────────────────────────────── */

/** The three products, flagship first. */
export const PRODUCT_PAGES: PageKey[] = ['miniWebsite', 'videoProsklitirio', 'videoOnly'];

/** Feature pages under /xaraktiristika, by commercial weight. */
export const FEATURE_PAGES: PageKey[] = ['rsvp', 'xartes', 'dashboard', 'iban', 'countdown'];

/** Explainers and comparison pages (not the blog). */
export const LEARN_PAGES: PageKey[] = ['psifiakes', 'ilektroniko', 'posLeitourgei', 'empeiria', 'times', 'faq'];

/** Guides under /blog. */
export const BLOG_PAGES: PageKey[] = ['blogKeimeno', 'blogIstoria', 'blogPote', 'blogApostoli', 'blogVaptisiKeimeno', 'blogListaKalesmenon'];

/** Non-wedding event cluster (baptism etc.) — real product scope, kept out
 *  of the header so the primary nav stays wedding-focused. */
export const EVENT_PAGES: PageKey[] = [
  'vaptisi',
  'gamosVaptisi',
  'vaptisiArta',
  'genethlia',
  'epeteios',
  'ekdiloseis',
];

/** Local pages. Two, not fifty — the service is national. */
export const LOCAL_PAGES: PageKey[] = ['arta', 'vaptisiArta'];

/** Company / legal. */
export const COMPANY_PAGES: PageKey[] = ['epikoinonia', 'request', 'aporrito', 'oroi'];

/** Header bar: Προσκλητήρια · Παραδείγματα · Χαρακτηριστικά · Τιμές ·
 *  Πώς λειτουργεί · FAQ. Short labels; the keyword anchors live in the
 *  footer and in-content blocks where there's room. */
export const HEADER_LINKS: { key: PageKey; label: string }[] = [
  { key: 'miniWebsite', label: 'Προσκλητήρια' },
  { key: 'paradeigmata', label: 'Παραδείγματα' },
  { key: 'xaraktiristika', label: 'Χαρακτηριστικά' },
  { key: 'times', label: 'Τιμές' },
  { key: 'posLeitourgei', label: 'Πώς λειτουργεί' },
  { key: 'faq', label: 'FAQ' },
];

/** Footer columns, in render order. */
export const FOOTER_COLUMNS: { heading: string; keys: PageKey[] }[] = [
  { heading: 'Προσκλητήρια', keys: [...PRODUCT_PAGES, 'paradeigmata', 'times'] },
  { heading: 'Χαρακτηριστικά', keys: FEATURE_PAGES },
  { heading: 'Μάθετε', keys: ['psifiakes', 'ilektroniko', 'posLeitourgei', 'empeiria', 'faq', 'blog'] },
  { heading: 'Βάπτιση & εκδηλώσεις', keys: EVENT_PAGES },
];

/**
 * Sibling pages a "Δείτε επίσης" block should list.
 *
 * A product page links to the other products, the feature pages and
 * pricing/examples; a feature page links to its sibling features and the
 * flagship product; a guide links to the other guides and the flagship;
 * event pages link to each other and bridge into the wedding products.
 */
export function relatedFor(current: PageKey): { siblings: PageKey[]; bridges: PageKey[]; bridgeHeading: string } {
  const not = (list: PageKey[]) => list.filter((k) => k !== current);

  if (PRODUCT_PAGES.includes(current)) {
    return {
      siblings: not([...PRODUCT_PAGES, 'paradeigmata', 'times', 'posLeitourgei']),
      bridges: ['rsvp', 'xartes', 'dashboard', 'iban'],
      bridgeHeading: 'Χαρακτηριστικά',
    };
  }
  if (FEATURE_PAGES.includes(current) || current === 'xaraktiristika') {
    return {
      siblings: not([...FEATURE_PAGES, 'empeiria']),
      bridges: ['miniWebsite', 'paradeigmata', 'times'],
      bridgeHeading: 'Δείτε το σε λειτουργία',
    };
  }
  if (BLOG_PAGES.includes(current) || current === 'blog') {
    return {
      siblings: not(BLOG_PAGES),
      bridges: ['miniWebsite', 'rsvp', 'times', 'paradeigmata'],
      bridgeHeading: 'Δείτε το προσκλητήριο',
    };
  }
  if (EVENT_PAGES.includes(current)) {
    return {
      siblings: not(EVENT_PAGES),
      bridges: ['psifiakes', 'rsvp', 'times'],
      bridgeHeading: 'Για γάμο',
    };
  }
  // Learn / examples / local / company pages.
  return {
    siblings: not([...LEARN_PAGES, 'paradeigmata', 'arta']),
    bridges: ['miniWebsite', 'vaptisi', 'gamosVaptisi'],
    bridgeHeading: 'Προσκλητήρια',
  };
}
