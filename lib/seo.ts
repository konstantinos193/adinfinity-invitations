import type { Metadata, MetadataRoute } from 'next';

/* ────────────────────────────────────────────────────────────────
   Single source of truth for SEO.

   Everything that has to agree across the app — canonical URLs,
   sitemap entries, OG image copy, JSON-LD graph — is derived from
   the PAGES registry below. Add a public page here and it lands in
   the sitemap, gets a canonical, and gets an OG image automatically.
   ──────────────────────────────────────────────────────────────── */

export const SITE_URL = 'https://invitations.adinfinity.gr';
export const BRAND_URL = 'https://adinfinity.gr';
export const CONTACT_URL = 'https://adinfinity.gr/contact#contact-form';

export const ORG_ID = `${BRAND_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;
export const SERVICE_ID = `${SITE_URL}/#service`;

/**
 * PRICING POLICY: no figures on the site, ever. Prices are given only by
 * quote, through the request form or email. The pricing page explains what
 * moves the price and how a quote is produced; it never shows a number.
 * (Owner's decision, Sept 2026 — do not add "Από €X" anchors.)
 */

export const LOCALE = 'el_GR';
export const LANG = 'el-GR';
/** Brand of THIS site. Kept product-shaped ("Invitations"), not agency-shaped,
 *  so the subdomain reads as a standalone wedding-tech product rather than a
 *  page of an advertising agency. Also the `%s | …` title suffix. */
export const SITE_NAME = 'adinfinity Invitations';
export const CONTACT_EMAIL = 'info@adinfinity.gr';

export interface SeoPage {
  /** Route path, always leading-slash, no trailing slash. */
  path: string;
  /** Fed through the root title template (`%s | adinfinity`) — no brand suffix here.
   *  Keep under ~55 chars: Greek glyphs are wide and Google cuts the SERP
   *  title at ~600px, so anything longer loses the brand suffix or worse. */
  title: string;
  description: string;
  keywords: string[];
  /** Breadcrumb name — used for BOTH the visible trail and the BreadcrumbList
   *  node, so the two can't disagree (a structured-data violation). */
  crumb: string;
  /** Short anchor text for header/footer/related-links. Written as the
   *  keyword a searcher would type, not a marketing slogan — anchor text is
   *  a ranking signal for the *target* page. */
  navLabel: string;
  /** One-line teaser under the anchor in link cards. */
  blurb: string;
  /** Hub page this page sits under (Home → parent → page). Omit for
   *  top-level pages. A literal union rather than PageKey to avoid a
   *  self-referential type through `satisfies`. */
  parent?: 'xaraktiristika' | 'blog' | 'paradeigmata';
  /** Headline burned into the generated OG image. */
  ogHeadline: string;
  ogSub: string;
  priority: number;
  changeFrequency: NonNullable<MetadataRoute.Sitemap[number]['changeFrequency']>;
  /** Bumped by hand when the page's content actually changes — a build-time
   *  `new Date()` would tell Google every page changed on every deploy. */
  lastModified: string;
  /** Keeps the page out of the index and the sitemap. Used for pages still
   *  carrying placeholder content that must not reach search results. */
  noindex?: boolean;
}

export const PAGES = {
  home: {
    path: '/',
    // Targets the plural "προσκλητήρια" head term; the "προσκλήσεις" variant
    // is owned by /psifiakes-proskliseis-gamou so the two don't compete.
    // "με RSVP" is in the title because every query GSC has ever shown this
    // property for contains "rsvp" — it's the one demand signal we have.
    // Concise on purpose: the `| adinfinity Invitations` suffix is appended.
    title: 'Ψηφιακά Προσκλητήρια Γάμου με RSVP',
    description:
      'Δημιουργήστε ψηφιακό προσκλητήριο γάμου με RSVP, countdown, Google Maps, video και όλες τις πληροφορίες του γάμου σας. Ένα link για όλους τους καλεσμένους.',
    keywords: [
      'ψηφιακά προσκλητήρια γάμου',
      'ψηφιακό προσκλητήριο με rsvp',
      'online προσκλητήριο γάμου',
      'ηλεκτρονικό προσκλητήριο γάμου',
      'προσκλητήριο γάμου με RSVP',
      'ψηφιακή πρόσκληση γάμου',
      'wedding website Ελλάδα',
      'mini site γάμου',
      'ψηφιακό προσκλητήριο βάπτισης',
      'adinfinity',
    ],
    crumb: 'Αρχική',
    navLabel: 'Αρχική',
    blurb: 'Επιστροφή στην αρχική',
    ogHeadline: 'Ψηφιακά Προσκλητήρια Γάμου',
    ogSub: 'Mini site με RSVP online, countdown, χάρτες & video',
    priority: 1,
    changeFrequency: 'weekly',
    lastModified: '2026-12-19',
  },
  psifiakes: {
    path: '/psifiakes-proskliseis-gamou',
    // Retitled away from "Τιμές": the page carries no prices (pricing is by
    // quote only), and promising a figure the page never shows is the kind
    // of title/content mismatch Google rewrites in the SERP.
    //
    // Intent split: adinfinity.gr/invitations sells the service. This page
    // explains how the product works, so the two stop competing.
    title: 'Ψηφιακές Προσκλήσεις Γάμου: Πώς Λειτουργούν',
    description:
      'Πώς λειτουργούν οι ψηφιακές προσκλήσεις γάμου: RSVP online χωρίς εγγραφή, live countdown, χάρτες Google, video, IBAN με ένα tap. Τι περιλαμβάνουν, βήμα βήμα, και ποιον τύπο να διαλέξετε.',
    keywords: [
      'ψηφιακές προσκλήσεις γάμου',
      'ψηφιακή πρόσκληση γάμου',
      'ψηφιακό προσκλητήριο',
      'πώς λειτουργεί ψηφιακή πρόσκληση',
      'τι περιλαμβάνει ψηφιακό προσκλητήριο',
      'οικολογικές προσκλήσεις γάμου',
      'πρόσκληση γάμου online',
    ],
    crumb: 'Ψηφιακή Πρόσκληση Γάμου: Πώς Λειτουργεί',
    navLabel: 'Ψηφιακή πρόσκληση γάμου',
    blurb: 'Τι περιλαμβάνει, βήμα βήμα',
    ogHeadline: 'Πώς Λειτουργεί η Ψηφιακή Πρόσκληση',
    ogSub: 'RSVP, countdown, χάρτες, video & IBAN με ένα tap',
    priority: 0.9,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  ilektroniko: {
    path: '/ilektroniko-prosklitirio-gamou',
    // WARNING — this slug used to be byte-identical to adinfinity.gr's own
    // /ilektroniko-prosklitirio-gamou (since removed from that sitemap). Both
    // sides must stay differentiated: the agency page sells, this one is the
    // comparison guide (paper vs electronic). Do not retitle this back to a
    // bare service title.
    //
    // Plural "Ηλεκτρονικά Προσκλητήρια" leads because that's how the query
    // is actually typed ("προσκλητηρια ηλεκτρονικα γαμου", pos. 73 in GSC).
    title: 'Ηλεκτρονικά Προσκλητήρια Γάμου vs Χάρτινα: Σύγκριση',
    description:
      'Ηλεκτρονικά ή χάρτινα προσκλητήρια γάμου; Ειλικρινής σύγκριση σε κόστος (χωρίς χρέωση ανά καλεσμένο), χρόνο παράδοσης, αλλαγές τελευταίας στιγμής και RSVP — και πού κερδίζει ακόμα το χαρτί.',
    keywords: [
      'ηλεκτρονικά προσκλητήρια γάμου',
      'ηλεκτρονικό προσκλητήριο γάμου',
      'ηλεκτρονικές προσκλήσεις γάμου',
      'ηλεκτρονικό vs χάρτινο προσκλητήριο',
      'σύγκριση προσκλητηρίων γάμου',
      'digital προσκλητήριο γάμου',
    ],
    crumb: 'Ηλεκτρονικό vs Χάρτινο Προσκλητήριο',
    navLabel: 'Ηλεκτρονικό vs χάρτινο προσκλητήριο',
    blurb: 'Σύγκριση σε κόστος, χρόνο και αλλαγές',
    ogHeadline: 'Ηλεκτρονικό ή Χάρτινο Προσκλητήριο;',
    ogSub: 'Αναλυτική σύγκριση σε κόστος, χρόνο και αλλαγές',
    priority: 0.9,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  rsvp: {
    path: '/prosklitirio-gamou-rsvp',
    // The RSVP *feature* page. Queries it earns: "rsvp γάμου", "rsvp
    // ελληνικα", "τι σημαίνει rsvp", "πώς λειτουργεί rsvp". The commercial
    // "ψηφιακό προσκλητήριο γάμου με RSVP" head term is owned by the Mini
    // Website product page so the two don't cannibalise each other.
    title: 'RSVP στο Ψηφιακό Προσκλητήριο Γάμου - Τι Σημαίνει',
    description:
      'Τι σημαίνει RSVP, πώς γράφεται στα ελληνικά και πώς λειτουργεί σε ψηφιακό προσκλητήριο γάμου: παρουσία, ενήλικες, παιδιά, διατροφικές προτιμήσεις, αλλεργίες και μήνυμα — όλα σε ένα dashboard.',
    keywords: [
      'rsvp γάμου',
      'rsvp ελληνικά',
      'τι σημαίνει RSVP',
      'πώς λειτουργεί rsvp γάμου',
      'προσκλητήριο γάμου RSVP',
      'RSVP online γάμος',
      'φόρμα RSVP γάμου',
      'επιβεβαίωση συμμετοχής γάμου',
      'λίστα καλεσμένων γάμου',
    ],
    crumb: 'RSVP',
    navLabel: 'RSVP στο προσκλητήριο',
    blurb: 'Τι σημαίνει RSVP και πώς απαντούν οι καλεσμένοι',
    parent: 'xaraktiristika',
    ogHeadline: 'RSVP Online σε Προσκλητήριο Γάμου',
    ogSub: 'Απαντήσεις καλεσμένων σε πραγματικό χρόνο',
    priority: 0.9,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  arta: {
    path: '/prosklitiria-gamou-arta',
    title: 'Προσκλητήρια Γάμου Άρτα - Ψηφιακά με RSVP σε 24h',
    description:
      'Ψηφιακά προσκλητήρια γάμου στην Άρτα και την Ήπειρο. Σχεδιάζουμε το mini-site του γάμου σας με RSVP, χάρτες και video — από το γραφείο μας στη Βασ. Πύρρου 30.',
    keywords: [
      'προσκλητήρια γάμου Άρτα',
      'προσκλήσεις γάμου Άρτα',
      'ψηφιακά προσκλητήρια Άρτα',
      'προσκλητήρια γάμου Ήπειρος',
      'γάμος Άρτα',
    ],
    crumb: 'Προσκλητήρια Γάμου Άρτα',
    navLabel: 'Προσκλητήρια γάμου Άρτα',
    blurb: 'Για ζευγάρια στην Άρτα και την Ήπειρο',
    ogHeadline: 'Προσκλητήρια Γάμου στην Άρτα',
    ogSub: 'Ψηφιακά προσκλητήρια για Άρτα & Ήπειρο',
    priority: 0.8,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  /* ── Product-variant pages ────────────────────────────────────
     One page per InvitationType (see lib/types.ts). The homepage listed all
     three variants but none had its own URL, so none could rank for the
     distinct intent behind "video προσκλητήριο" vs "wedding website".
     ─────────────────────────────────────────────────────────────── */
  miniWebsite: {
    path: '/mini-website-prosklitirio',
    // Flagship product. Owns the commercial head term "ψηφιακό προσκλητήριο
    // γάμου με RSVP"; the RSVP feature page owns the explainer intent.
    title: 'Ψηφιακό Προσκλητήριο Γάμου με RSVP - Mini Website',
    description:
      'Δείτε πώς λειτουργεί το Mini Website προσκλητήριο γάμου με RSVP, Google Maps, countdown, video, ιστορία ζευγαριού και IBAN — όλες οι πληροφορίες της μεγάλης ημέρας σε ένα link.',
    keywords: [
      'ψηφιακό προσκλητήριο γάμου με rsvp',
      'ηλεκτρονικό προσκλητήριο γάμου',
      'mini website γάμου',
      'wedding website Ελλάδα',
      'προσκλητήριο γάμου με χάρτη',
      'ιστοσελίδα γάμου',
    ],
    crumb: 'Mini Website',
    navLabel: 'Mini Website προσκλητήριο',
    blurb: 'Το πλήρες site του γάμου σε ένα link',
    ogHeadline: 'Mini Website Προσκλητήριο',
    ogSub: 'Το πλήρες site του γάμου σας σε ένα link',
    priority: 0.85,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  videoProsklitirio: {
    path: '/video-prosklitirio-gamou',
    title: 'Video Προσκλητήριο Γάμου - Ψηφιακή Πρόσκληση με RSVP',
    description:
      'Video προσκλητήριο γάμου με το βίντεό σας ως hero, γρήγορα κουμπιά για RSVP, εκκλησία, δεξίωση και IBAN, φόρμα απάντησης και χάρτες. Υποστηρίζει YouTube και Vimeo.',
    keywords: [
      'video προσκλητήριο γάμου',
      'ψηφιακό προσκλητήριο με video',
      'βίντεο πρόσκληση γάμου',
      'προσκλητήριο γάμου με βίντεο',
      'video wedding invitation',
    ],
    crumb: 'Video Προσκλητήριο',
    navLabel: 'Video προσκλητήριο γάμου',
    blurb: 'Το βίντεό σας ως πρόσκληση, με RSVP',
    ogHeadline: 'Video Προσκλητήριο Γάμου',
    ogSub: 'Το βίντεό σας ως πρόσκληση, με RSVP από κάτω',
    priority: 0.85,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  videoOnly: {
    path: '/video-only-prosklitirio',
    title: 'Minimal Video Προσκλητήριο Γάμου - Video Only',
    description:
      'Minimal video προσκλητήριο: ονόματα, ημερομηνία και full-screen βίντεο, χωρίς RSVP και χάρτες. Δείτε πού διαφέρει από το Video Προσκλητήριο και για ποια ζευγάρια ταιριάζει.',
    keywords: [
      'video only προσκλητήριο',
      'minimal προσκλητήριο γάμου',
      'full screen video πρόσκληση',
      'απλό ψηφιακό προσκλητήριο',
    ],
    crumb: 'Video Only',
    navLabel: 'Video Only προσκλητήριο',
    blurb: 'Minimal: ονόματα, ημερομηνία, video',
    ogHeadline: 'Video Only Προσκλητήριο',
    ogSub: 'Ονόματα, ημερομηνία και ένα full-screen video',
    priority: 0.7,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  faq: {
    path: '/syxnes-erotiseis',
    title: 'FAQ: Ψηφιακά Προσκλητήρια Γάμου',
    description:
      'Απαντήσεις στις συχνές ερωτήσεις για ψηφιακά προσκλητήρια γάμου: χρόνος παράδοσης, αλλαγές μετά την αποστολή, RSVP, Viber και WhatsApp, iPhone και Android, video, χάρτες, IBAN.',
    keywords: [
      'ψηφιακό προσκλητήριο ερωτήσεις',
      'πώς λειτουργεί ψηφιακό προσκλητήριο',
      'ψηφιακό προσκλητήριο απορίες',
      'ηλεκτρονικό προσκλητήριο συχνές ερωτήσεις',
    ],
    crumb: 'Συχνές Ερωτήσεις',
    navLabel: 'Συχνές ερωτήσεις',
    blurb: 'Χρόνος, αλλαγές, RSVP και τι γίνεται μετά',
    ogHeadline: 'Συχνές Ερωτήσεις',
    ogSub: 'Ό,τι ρωτούν πιο συχνά για τα ψηφιακά προσκλητήρια',
    priority: 0.8,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  times: {
    path: '/times-psifiakou-prosklitiriou',
    // Explains how pricing is decided and how to get a quote. Never quotes a
    // number — pricing is by contact only (see PRICING POLICY above).
    //
    // The only page that has ever earned a click (pos. 14).
    title: 'Τιμές Ψηφιακού Προσκλητηρίου Γάμου',
    description:
      'Τι επηρεάζει την τιμή ενός ψηφιακού προσκλητηρίου γάμου, τι περιλαμβάνει κάθε τύπος (Mini Website, Video Προσκλητήριο, Video Only) και πώς παίρνετε προσφορά. Χωρίς χρέωση ανά καλεσμένο.',
    keywords: [
      'ψηφιακό προσκλητήριο γάμου τιμή',
      'ψηφιακό προσκλητήριο κόστος',
      'πόσο κοστίζει ψηφιακό προσκλητήριο',
      'τιμές ηλεκτρονικού προσκλητηρίου',
      'online προσκλητήριο γάμου τιμές',
    ],
    crumb: 'Τιμές Ψηφιακού Προσκλητηρίου',
    navLabel: 'Τιμές ψηφιακού προσκλητηρίου',
    blurb: 'Πώς διαμορφώνεται η προσφορά',
    ogHeadline: 'Τιμές Ψηφιακού Προσκλητηρίου',
    ogSub: 'Τι επηρεάζει το κόστος και πώς δίνουμε προσφορά',
    priority: 0.85,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  /* ── Non-wedding event cluster ────────────────────────────────
     The product has supported BAPTISM / WEDDING_BAPTISM / BIRTHDAY /
     ANNIVERSARY / EVENT since June 2026 (see lib/types.ts EventCategory) but
     none of it had a landing page, so none of it could rank.

     These slugs are also the only ones on this property with zero overlap
     against adinfinity.gr's sitemap — nothing to cannibalise, which makes them
     the cleanest ranking opportunity the site has.
     ─────────────────────────────────────────────────────────────── */
  vaptisi: {
    path: '/prosklitirio-vaptisis',
    title: 'Ψηφιακό Προσκλητήριο Βάπτισης - Όνομα, Χάρτες, RSVP',
    description:
      'Ψηφιακό προσκλητήριο βάπτισης σε ένα link: όνομα και ημερομηνία, χάρτης για εκκλησία και δεξίωση, RSVP χωρίς εγγραφή, αριθμός ενηλίκων/παιδιών, φωτογραφίες και video.',
    keywords: [
      'ψηφιακό προσκλητήριο βάπτισης',
      'προσκλητήριο βάπτισης',
      'ηλεκτρονικό προσκλητήριο βάπτισης',
      'προσκλητήρια βάπτισης online',
      'πρόσκληση βάπτισης με RSVP',
      'ψηφιακές προσκλήσεις βάπτισης',
    ],
    // Already at pos. 13 for its query — the second-best page on the site.
    crumb: 'Ψηφιακό Προσκλητήριο Βάπτισης',
    navLabel: 'Προσκλητήριο βάπτισης',
    blurb: 'RSVP με παιδιά και ενήλικες ξεχωριστά',
    ogHeadline: 'Ψηφιακό Προσκλητήριο Βάπτισης',
    ogSub: 'RSVP online, χάρτες, φωτογραφίες & video',
    priority: 0.9,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  vaptisiArta: {
    path: '/prosklitiria-vaptisis-arta',
    title: 'Προσκλητήρια Βάπτισης Άρτα - Ψηφιακά & Γρήγορα',
    description:
      'Ψηφιακά προσκλητήρια βάπτισης στην Άρτα και Ήπειρο. Σχεδιάζουμε το προσκλητήριό σας σε 24 ώρες με RSVP online, χάρτες και φωτογραφίες. Επαφή: Βας. Πύρρου 30, Άρτα.',
    keywords: [
      'προσκλητήρια βάπτισης Άρτα',
      'προσκλήσεις βάπτισης Άρτα',
      'ψηφιακά προσκλητήρια βάπτισης Άρτα',
      'βάπτιση Άρτα',
      'προσκλητήρια βάπτισης Ήπειρος',
    ],
    crumb: 'Προσκλητήρια Βάπτισης Άρτα',
    navLabel: 'Προσκλητήρια βάπτισης Άρτα',
    blurb: 'Βάπτιση στην Άρτα και την Ήπειρο',
    ogHeadline: 'Προσκλητήρια Βάπτισης στην Άρτα',
    ogSub: 'Ψηφιακά προσκλητήρια για Άρτα & Ήπειρο',
    priority: 0.8,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  gamosVaptisi: {
    path: '/prosklitirio-gamou-vaptisis',
    // WEDDING_BAPTISM is a distinctly Greek combined ceremony with its own
    // search demand and no competing page on either domain.
    title: 'Προσκλητήριο Γάμου & Βάπτισης Μαζί - Ένα Link',
    description:
      'Προσκλητήριο για γάμο και βάπτιση μαζί: δύο τελετές, ένα link, μία RSVP φόρμα. Ξεχωριστές ώρες και χάρτες ανά εκδήλωση, μία λίστα καλεσμένων για όλα.',
    keywords: [
      'προσκλητήριο γάμου και βάπτισης',
      'γάμος και βάπτιση μαζί',
      'κοινό προσκλητήριο γάμου βάπτισης',
      'ψηφιακό προσκλητήριο γάμου βάπτισης',
      'διπλή τελετή προσκλητήριο',
    ],
    crumb: 'Προσκλητήριο Γάμου & Βάπτισης',
    navLabel: 'Γάμος & βάπτιση μαζί',
    blurb: 'Δύο τελετές, ένα link, ένα RSVP',
    ogHeadline: 'Γάμος & Βάπτιση Μαζί',
    ogSub: 'Δύο τελετές, ένα link, ένα RSVP',
    priority: 0.85,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  genethlia: {
    path: '/prosklitirio-genethlion',
    title: 'Ψηφιακό Προσκλητήριο Γενεθλίων με RSVP Online',
    description:
      'Ψηφιακό προσκλητήριο γενεθλίων με RSVP: ένα link, δείτε ποιοι θα έρθουν σε πραγματικό χρόνο. Αλλάξτε ώρα, τοποθεσία ή λεπτομέρειες χωρίς ξανά-αποστολή.',
    keywords: [
      'ψηφιακό προσκλητήριο γενεθλίων',
      'πρόσκληση γενεθλίων online',
      'ηλεκτρονική πρόσκληση γενεθλίων',
      'προσκλητήριο πάρτι',
      'πρόσκληση πάρτι με RSVP',
    ],
    crumb: 'Ψηφιακό Προσκλητήριο Γενεθλίων',
    navLabel: 'Προσκλητήριο γενεθλίων',
    blurb: 'Πάρτι και γενέθλια με RSVP',
    ogHeadline: 'Ψηφιακό Προσκλητήριο Γενεθλίων',
    ogSub: 'Ένα link, RSVP σε πραγματικό χρόνο',
    priority: 0.75,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  epeteios: {
    path: '/prosklitirio-epeteiou',
    title: 'Προσκλητήριο Επετείου Γάμου - Ιστορία & Φωτογραφίες',
    description:
      'Προσκλητήριο επετείου γάμου: η ιστορία του ζευγαριού, γκαλερί φωτογραφιών από τα χρόνια μαζί, χάρτης δεξίωσης και RSVP online. Για αργυρούς και χρυσούς γάμους.',
    keywords: [
      'προσκλητήριο επετείου γάμου',
      'πρόσκληση επετείου',
      'ψηφιακό προσκλητήριο επετείου',
      'αργυροί γάμοι πρόσκληση',
      'χρυσοί γάμοι πρόσκληση',
    ],
    crumb: 'Ψηφιακό Προσκλητήριο Επετείου',
    navLabel: 'Προσκλητήριο επετείου',
    blurb: 'Επέτειος γάμου με γκαλερί και RSVP',
    ogHeadline: 'Προσκλητήριο Επετείου Γάμου',
    ogSub: 'Η ιστορία σας, σε ένα link με RSVP',
    priority: 0.7,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  ekdiloseis: {
    path: '/psifiakes-proskliseis-ekdilosewn',
    title: 'Ψηφιακές Προσκλήσεις Εκδηλώσεων - Πρόγραμμα & RSVP',
    description:
      'Ψηφιακές προσκλήσεις για εκδηλώσεις, εγκαίνια και corporate events: πρόγραμμα με ώρες, χάρτες venue, RSVP με λίστα συμμετεχόντων και εξαγωγή σε Excel.',
    keywords: [
      'ψηφιακές προσκλήσεις εκδηλώσεων',
      'εταιρική πρόσκληση online',
      'πρόσκληση εκδήλωσης με RSVP',
      'ηλεκτρονική πρόσκληση εγκαινίων',
      'προσκλήσεις events',
    ],
    crumb: 'Ψηφιακές Προσκλήσεις Εκδηλώσεων',
    navLabel: 'Προσκλήσεις εκδηλώσεων',
    blurb: 'Εκδηλώσεις, εγκαίνια και εταιρικά events',
    ogHeadline: 'Προσκλήσεις Εκδηλώσεων',
    ogSub: 'Πρόγραμμα, χάρτες & RSVP με εξαγωγή λίστας',
    priority: 0.7,
    changeFrequency: 'monthly',
    lastModified: '2026-09-11',
  },
  /* ── Examples hub ─────────────────────────────────────────────
     /demo used to be a 300-word doorway to the live sample. It is now the
     examples hub the audit asked for, at a URL that can grow into
     /paradeigmata/<design> pages once real designs exist. /demo 308s here.
     ─────────────────────────────────────────────────────────────── */
  paradeigmata: {
    path: '/paradeigmata',
    title: 'Παραδείγματα Ψηφιακών Προσκλητηρίων Γάμου',
    description:
      'Δείτε πραγματικά παραδείγματα ψηφιακών προσκλητηρίων γάμου με RSVP, χάρτες, countdown, video και IBAN. Ανοίξτε το ζωντανό demo και δοκιμάστε τη φόρμα RSVP όπως ένας καλεσμένος.',
    keywords: [
      'παραδείγματα ψηφιακών προσκλητηρίων γάμου',
      'παραδείγματα ηλεκτρονικού προσκλητηρίου γάμου',
      'demo προσκλητήριο γάμου',
      'δείγμα ψηφιακής πρόσκλησης',
    ],
    crumb: 'Παραδείγματα',
    navLabel: 'Παραδείγματα προσκλητηρίων',
    blurb: 'Ζωντανό demo και τι να προσέξετε',
    ogHeadline: 'Παραδείγματα Προσκλητηρίων',
    ogSub: 'Δείτε ζωντανά πώς είναι μια ψηφιακή πρόσκληση',
    priority: 0.9,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  ioanna: {
    // Lives under the examples hub so the URL itself says "marketing
    // sample", not "customer invitation". /ioanna-alexandros 308s here.
    path: '/paradeigmata/ioanna-alexandros',
    title: 'Ιωάννα & Αλέξανδρος - Ζωντανό Demo Προσκλητηρίου',
    description:
      'Ζωντανό demo ψηφιακού προσκλητηρίου γάμου (φανταστικό ζευγάρι): countdown, ιστορία, εκδηλώσεις με χάρτες, επαφές, IBAN και φόρμα RSVP που μπορείτε να δοκιμάσετε.',
    keywords: ['demo ψηφιακής πρόσκλησης γάμου', 'δείγμα προσκλητηρίου γάμου'],
    crumb: 'Ιωάννα & Αλέξανδρος',
    navLabel: 'Ζωντανό demo: Ιωάννα & Αλέξανδρος',
    blurb: 'Πλήρες mini website σε λειτουργία',
    parent: 'paradeigmata',
    ogHeadline: 'Ιωάννα & Αλέξανδρος',
    ogSub: 'Ζωντανό demo ψηφιακού προσκλητηρίου γάμου',
    priority: 0.7,
    changeFrequency: 'yearly',
    lastModified: '2026-09-12',
  },
  /* ── How it works / guest experience ──────────────────────── */
  posLeitourgei: {
    path: '/pos-leitourgei',
    title: 'Πώς Λειτουργεί το Ψηφιακό Προσκλητήριο - 7 Βήματα',
    description:
      'Από την επιλογή τύπου μέχρι τις απαντήσεις RSVP: τα 7 βήματα για να αποκτήσετε ψηφιακό προσκλητήριο γάμου, τι χρειάζεται να στείλετε και πότε παραλαμβάνετε το link.',
    keywords: [
      'πώς λειτουργεί ψηφιακό προσκλητήριο',
      'πώς φτιάχνεται ηλεκτρονικό προσκλητήριο γάμου',
      'διαδικασία ψηφιακού προσκλητηρίου',
      'τι χρειάζεται για ψηφιακό προσκλητήριο',
    ],
    crumb: 'Πώς λειτουργεί',
    navLabel: 'Πώς λειτουργεί',
    blurb: 'Από την παραγγελία μέχρι τις απαντήσεις, σε 7 βήματα',
    ogHeadline: 'Πώς Λειτουργεί',
    ogSub: 'Από την παραγγελία μέχρι τις απαντήσεις RSVP',
    priority: 0.85,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  empeiria: {
    path: '/empeiria-kalesmenou',
    title: 'Η Εμπειρία του Καλεσμένου - Από το Link στο RSVP',
    description:
      'Τι βλέπει ο καλεσμένος όταν ανοίγει ένα ψηφιακό προσκλητήριο γάμου στο κινητό: ονόματα, ημερομηνία, χάρτης, video, IBAN και RSVP σε λίγα δευτερόλεπτα, χωρίς εφαρμογή ή εγγραφή.',
    keywords: [
      'πώς βλέπει ο καλεσμένος ψηφιακό προσκλητήριο',
      'ψηφιακό προσκλητήριο κινητό',
      'ψηφιακό προσκλητήριο χωρίς εφαρμογή',
      'εμπειρία καλεσμένου γάμος',
    ],
    crumb: 'Η εμπειρία του καλεσμένου',
    navLabel: 'Η εμπειρία του καλεσμένου',
    blurb: 'Τι βλέπει ο καλεσμένος, βήμα βήμα',
    ogHeadline: 'Η Εμπειρία του Καλεσμένου',
    ogSub: 'Από το μήνυμα με το link μέχρι το «Ναι, θα είμαι εκεί»',
    priority: 0.75,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  /* ── Feature pages ────────────────────────────────────────────
     One page per feature that has real search intent. Countdown is kept
     short — it exists as a supporting semantic page, not a money page.
     Video has no separate feature page: the Video Προσκλητήριο product page
     already owns "προσκλητήριο γάμου με βίντεο".
     ─────────────────────────────────────────────────────────────── */
  xaraktiristika: {
    path: '/xaraktiristika',
    title: 'Χαρακτηριστικά Ψηφιακού Προσκλητηρίου Γάμου',
    description:
      'Όλα τα χαρακτηριστικά του ψηφιακού προσκλητηρίου γάμου: RSVP online, Google Maps, countdown, video, IBAN και λίστα δώρων, dashboard καλεσμένων, PIN. Τι κάνει το καθένα και σε ποιον τύπο περιλαμβάνεται.',
    keywords: [
      'χαρακτηριστικά ψηφιακού προσκλητηρίου',
      'τι περιλαμβάνει ηλεκτρονικό προσκλητήριο γάμου',
      'λειτουργίες ψηφιακής πρόσκλησης',
    ],
    crumb: 'Χαρακτηριστικά',
    navLabel: 'Χαρακτηριστικά',
    blurb: 'RSVP, χάρτες, countdown, IBAN, dashboard',
    ogHeadline: 'Χαρακτηριστικά',
    ogSub: 'Ό,τι περιλαμβάνει ένα ψηφιακό προσκλητήριο',
    priority: 0.8,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  xartes: {
    path: '/xaraktiristika/google-maps',
    title: 'Προσκλητήριο Γάμου με Google Maps & Χάρτη',
    description:
      'Ψηφιακό προσκλητήριο γάμου με χάρτη Google για εκκλησία και δεξίωση: ένα tap ανοίγει πλοήγηση στο κινητό του καλεσμένου. Λιγότερα μηνύματα «πού ακριβώς είναι;» την ημέρα του γάμου.',
    keywords: [
      'προσκλητήριο γάμου με χάρτη',
      'προσκλητήριο γάμου με Google Maps',
      'ηλεκτρονικό προσκλητήριο με χάρτη',
      'wedding invitation with maps',
    ],
    crumb: 'Google Maps',
    navLabel: 'Χάρτες Google Maps',
    blurb: 'Πλοήγηση σε εκκλησία και δεξίωση με ένα tap',
    parent: 'xaraktiristika',
    ogHeadline: 'Χάρτες Google Maps',
    ogSub: 'Εκκλησία και δεξίωση, με πλοήγηση ένα tap μακριά',
    priority: 0.75,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  countdown: {
    path: '/xaraktiristika/antistrofi-metrisi',
    title: 'Προσκλητήριο Γάμου με Countdown - Αντίστροφη Μέτρηση',
    description:
      'Αντίστροφη μέτρηση μέχρι την ημέρα του γάμου μέσα στο ψηφιακό προσκλητήριο: ενημερώνεται σε κάθε επίσκεψη, χωρίς εφαρμογή, και θυμίζει στους καλεσμένους την ημερομηνία.',
    keywords: [
      'προσκλητήριο γάμου με countdown',
      'αντίστροφη μέτρηση γάμου',
      'wedding website με countdown',
    ],
    crumb: 'Countdown',
    navLabel: 'Αντίστροφη μέτρηση',
    blurb: 'Live countdown μέχρι τη μεγάλη μέρα',
    parent: 'xaraktiristika',
    ogHeadline: 'Αντίστροφη Μέτρηση',
    ogSub: 'Live countdown μέσα στο προσκλητήριο',
    priority: 0.6,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  iban: {
    path: '/xaraktiristika/iban-lista-gamou',
    title: 'Προσκλητήριο Γάμου με IBAN & Λίστα Γάμου',
    description:
      'Λίστα γάμου μέσα στο ψηφιακό προσκλητήριο: ο τραπεζικός λογαριασμός αντιγράφεται με ένα tap, χωρίς λάθη στην πληκτρολόγηση 27 χαρακτήρων και χωρίς αμήχανες συζητήσεις για δώρα.',
    keywords: [
      'προσκλητήριο γάμου με IBAN',
      'προσκλητήριο γάμου με λίστα γάμου',
      'λίστα γάμου online',
      'IBAN σε πρόσκληση γάμου',
    ],
    crumb: 'IBAN & λίστα γάμου',
    navLabel: 'IBAN & λίστα γάμου',
    blurb: 'Αντιγραφή IBAN με ένα tap',
    parent: 'xaraktiristika',
    ogHeadline: 'IBAN & Λίστα Γάμου',
    ogSub: 'Ο λογαριασμός αντιγράφεται με ένα tap',
    priority: 0.65,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  dashboard: {
    path: '/xaraktiristika/dashboard-kalesmenon',
    title: 'Dashboard Καλεσμένων & Απαντήσεις RSVP',
    description:
      'Το dashboard καλεσμένων του ψηφιακού προσκλητηρίου: ποιοι έρχονται, πόσοι ενήλικες και παιδιά, διατροφικές προτιμήσεις, αλλεργίες και μηνύματα — με εξαγωγή σε Excel για τον κατάλογο τραπεζιών.',
    keywords: [
      'dashboard καλεσμένων γάμου',
      'λίστα καλεσμένων γάμου online',
      'διαχείριση καλεσμένων γάμου',
      'απαντήσεις rsvp excel',
    ],
    crumb: 'Dashboard καλεσμένων',
    navLabel: 'Dashboard καλεσμένων',
    blurb: 'Απαντήσεις, σύνολα και εξαγωγή σε Excel',
    parent: 'xaraktiristika',
    ogHeadline: 'Dashboard Καλεσμένων',
    ogSub: 'Ποιοι έρχονται, πόσοι, τι τρώνε — σε μία οθόνη',
    priority: 0.75,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  /* ── Guides (blog) ────────────────────────────────────────────
     Small editorial library, strictly inside "planning, writing and sending
     a digital wedding invitation". Category education, cost and digital-vs-
     printed already live on their landing pages and are NOT duplicated here.
     ─────────────────────────────────────────────────────────────── */
  blog: {
    path: '/blog',
    title: 'Οδηγοί για Ψηφιακά Προσκλητήρια Γάμου',
    description:
      'Πρακτικοί οδηγοί για ζευγάρια: τι κείμενο να γράψετε στο προσκλητήριο, πώς να γράψετε την ιστορία σας, πότε να το στείλετε και πώς να το μοιραστείτε σε Viber και WhatsApp.',
    keywords: [
      'οδηγός προσκλητήριο γάμου',
      'κείμενο προσκλητηρίου γάμου',
      'πότε στέλνουμε προσκλητήριο γάμου',
    ],
    crumb: 'Οδηγοί',
    navLabel: 'Οδηγοί',
    blurb: 'Κείμενο, ιστορία, χρόνος αποστολής, Viber & WhatsApp',
    ogHeadline: 'Οδηγοί',
    ogSub: 'Πρακτικές απαντήσεις για το προσκλητήριό σας',
    priority: 0.7,
    changeFrequency: 'weekly',
    lastModified: '2026-09-12',
  },
  blogKeimeno: {
    path: '/blog/keimeno-prosklitiriou-gamou',
    title: 'Κείμενο Προσκλητηρίου Γάμου - Παραδείγματα & Οδηγός',
    description:
      'Τι γράφει ένα προσκλητήριο γάμου: ονόματα, γονείς, ημερομηνία, εκκλησία, δεξίωση, RSVP. Έτοιμα παραδείγματα κειμένων — επίσημο, μοντέρνο, με ή χωρίς γονείς — και τι αλλάζει στο ψηφιακό.',
    keywords: [
      'κείμενο προσκλητηρίου γάμου',
      'τι να γράψω στο προσκλητήριο γάμου',
      'παραδείγματα κειμένων προσκλητηρίου γάμου',
      'λόγια προσκλητηρίου γάμου',
    ],
    crumb: 'Κείμενο προσκλητηρίου γάμου',
    navLabel: 'Κείμενο προσκλητηρίου γάμου',
    blurb: 'Έτοιμα παραδείγματα και τι να προσέξετε',
    parent: 'blog',
    ogHeadline: 'Κείμενο Προσκλητηρίου Γάμου',
    ogSub: 'Παραδείγματα και οδηγός διατύπωσης',
    priority: 0.7,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  blogIstoria: {
    path: '/blog/istoria-zevgariou',
    title: 'Η Ιστορία του Ζευγαριού - Τι να Γράψετε στο Προσκλητήριο',
    description:
      'Πώς να γράψετε την ιστορία σας για το ψηφιακό προσκλητήριο γάμου: δομή σε τρεις παραγράφους, μήκος, ύφος, τρία παραδείγματα και τι να αποφύγετε.',
    keywords: [
      'ιστορία ζευγαριού προσκλητήριο',
      'τι να γράψω στην ιστορία μας',
      'our story γάμος κείμενο',
      'ιστορία ζευγαριού wedding website',
    ],
    crumb: 'Η ιστορία του ζευγαριού',
    navLabel: 'Η ιστορία του ζευγαριού',
    blurb: 'Δομή, μήκος και τρία παραδείγματα',
    parent: 'blog',
    ogHeadline: 'Η Ιστορία του Ζευγαριού',
    ogSub: 'Τι να γράψετε, πόσο και πώς',
    priority: 0.65,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  blogPote: {
    path: '/blog/pote-stelnoume-prosklitirio-gamou',
    title: 'Πότε Στέλνουμε το Προσκλητήριο Γάμου - Χρονοδιάγραμμα',
    description:
      'Πότε στέλνεται το προσκλητήριο γάμου: save the date, κύρια αποστολή 6–8 εβδομάδες πριν, προθεσμία RSVP, υπενθυμίσεις και τι αλλάζει με το ψηφιακό προσκλητήριο και τους καλεσμένους από το εξωτερικό.',
    keywords: [
      'πότε στέλνουμε προσκλητήριο γάμου',
      'πότε στέλνονται τα προσκλητήρια γάμου',
      'πόσο πριν τον γάμο στέλνουμε προσκλητήρια',
      'προθεσμία rsvp γάμου',
    ],
    crumb: 'Πότε στέλνουμε το προσκλητήριο',
    navLabel: 'Πότε στέλνουμε το προσκλητήριο',
    blurb: 'Χρονοδιάγραμμα από το save the date μέχρι το RSVP',
    parent: 'blog',
    ogHeadline: 'Πότε Στέλνουμε το Προσκλητήριο',
    ogSub: 'Χρονοδιάγραμμα αποστολής και προθεσμία RSVP',
    priority: 0.65,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  blogApostoli: {
    path: '/blog/apostoli-prosklitiriou-viber-whatsapp',
    title: 'Πώς Στέλνω Ηλεκτρονικό Προσκλητήριο σε Viber & WhatsApp',
    description:
      'Οδηγός αποστολής ψηφιακού προσκλητηρίου γάμου: Viber, WhatsApp, Messenger, SMS και email. Τι να γράψετε στο μήνυμα, προσωπικό ή ομαδικό, πώς φαίνεται το preview και πώς κάνετε υπενθύμιση.',
    keywords: [
      'πώς στέλνω ηλεκτρονικό προσκλητήριο',
      'προσκλητήριο γάμου viber',
      'προσκλητήριο γάμου whatsapp',
      'αποστολή ψηφιακού προσκλητηρίου',
    ],
    crumb: 'Αποστολή σε Viber & WhatsApp',
    navLabel: 'Αποστολή σε Viber & WhatsApp',
    blurb: 'Τι να γράψετε στο μήνυμα και πώς να θυμίσετε',
    parent: 'blog',
    ogHeadline: 'Αποστολή σε Viber & WhatsApp',
    ogSub: 'Πώς φτάνει το προσκλητήριο στους καλεσμένους',
    priority: 0.65,
    changeFrequency: 'monthly',
    lastModified: '2026-09-12',
  },
  blogVaptisiKeimeno: {
    path: '/blog/keimeno-prosklitiriou-vaptisis',
    title: 'Κείμενο Προσκλητηρίου Βάπτισης - Παραδείγματα & Οδηγός',
    description:
      'Τι γράφει ένα προσκλητήριο βάπτισης: όνομα μωρού ή όχι, γονείς, νονοί, εκκλησία, δεξίωση, κουμπάρος ή νονά. Έτοιμα παραδείγματα κειμένων και τι αλλάζει στο ψηφιακό προσκλητήριο βάπτισης.',
    keywords: [
      'κείμενο προσκλητηρίου βάπτισης',
      'τι να γράψω στο προσκλητήριο βάπτισης',
      'παραδείγματα προσκλητηρίων βάπτισης',
      'λόγια προσκλητηρίου βάπτισης',
      'προσκλητήριο βάπτισης κείμενο',
    ],
    crumb: 'Κείμενο προσκλητηρίου βάπτισης',
    navLabel: 'Κείμενο προσκλητηρίου βάπτισης',
    blurb: 'Έτοιμα παραδείγματα για αγόρι και κορίτσι',
    parent: 'blog',
    ogHeadline: 'Κείμενο Προσκλητηρίου Βάπτισης',
    ogSub: 'Παραδείγματα και οδηγός διατύπωσης',
    priority: 0.65,
    changeFrequency: 'monthly',
    lastModified: '2026-12-19',
  },
  blogListaKalesmenon: {
    path: '/blog/lista-kalesmenon-gamou',
    title: 'Λίστα Καλεσμένων Γάμου: Πώς τη Φτιάχνετε & την Οργανώνετε',
    description:
      'Πώς φτιάχνετε τη λίστα καλεσμένων του γάμου: κατηγορίες, άτομα ανά σπίτι, παιδιά, συνοδοί, διατροφικές ανάγκες. Πώς το RSVP γεμίζει τη λίστα μόνο του και τι δίνετε στη δεξίωση.',
    keywords: [
      'λίστα καλεσμένων γάμου',
      'πώς φτιάχνω λίστα καλεσμένων',
      'οργάνωση καλεσμένων γάμου',
      'excel καλεσμένων γάμου',
      'rsvp λίστα καλεσμένων',
    ],
    crumb: 'Λίστα καλεσμένων',
    navLabel: 'Λίστα καλεσμένων',
    blurb: 'Κατηγορίες, αριθμοί και τι δίνετε στη δεξίωση',
    parent: 'blog',
    ogHeadline: 'Η Λίστα Καλεσμένων',
    ogSub: 'Από το χαρτί στο dashboard που γεμίζει μόνο του',
    priority: 0.65,
    changeFrequency: 'monthly',
    lastModified: '2026-12-19',
  },
  /* ── Company / legal ──────────────────────────────────────── */
  epikoinonia: {
    path: '/epikoinonia',
    title: 'Επικοινωνία',
    description:
      'Επικοινωνήστε με την adinfinity Invitations για ψηφιακό προσκλητήριο γάμου, βάπτισης ή εκδήλωσης: φόρμα προσφοράς, email και διεύθυνση γραφείου στην Άρτα.',
    keywords: ['επικοινωνία adinfinity invitations'],
    crumb: 'Επικοινωνία',
    navLabel: 'Επικοινωνία',
    blurb: 'Email, φόρμα και διεύθυνση',
    ogHeadline: 'Επικοινωνία',
    ogSub: 'Φόρμα προσφοράς, email και γραφείο στην Άρτα',
    priority: 0.5,
    changeFrequency: 'yearly',
    lastModified: '2026-09-12',
  },
  aporrito: {
    path: '/aporrito',
    title: 'Πολιτική Απορρήτου',
    description:
      'Ποια δεδομένα συλλέγει ένα ψηφιακό προσκλητήριο της adinfinity Invitations — στοιχεία ζευγαριού, εκδηλώσεων, απαντήσεις RSVP καλεσμένων — πώς χρησιμοποιούνται και πώς ζητάτε διαγραφή.',
    keywords: ['πολιτική απορρήτου ψηφιακό προσκλητήριο'],
    crumb: 'Πολιτική απορρήτου',
    navLabel: 'Πολιτική απορρήτου',
    blurb: 'Τι δεδομένα συλλέγονται και γιατί',
    ogHeadline: 'Πολιτική Απορρήτου',
    ogSub: 'Τι δεδομένα συλλέγονται και πώς χρησιμοποιούνται',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2026-09-12',
  },
  oroi: {
    path: '/oroi-xrisis',
    title: 'Όροι Χρήσης',
    description:
      'Όροι χρήσης της υπηρεσίας ψηφιακών προσκλητηρίων adinfinity Invitations: παραγγελία, παράδοση, αλλαγές, περιεχόμενο που παρέχει ο πελάτης, διάρκεια φιλοξενίας.',
    keywords: ['όροι χρήσης ψηφιακό προσκλητήριο'],
    crumb: 'Όροι χρήσης',
    navLabel: 'Όροι χρήσης',
    blurb: 'Παραγγελία, παράδοση, αλλαγές, φιλοξενία',
    ogHeadline: 'Όροι Χρήσης',
    ogSub: 'Παραγγελία, παράδοση, αλλαγές και φιλοξενία',
    priority: 0.3,
    changeFrequency: 'yearly',
    lastModified: '2026-09-12',
  },
  request: {
    path: '/request',
    title: 'Παραγγελία Ψηφιακού Προσκλητηρίου - Ζητήστε Προσφορά',
    description:
      'Ζητήστε το ψηφιακό προσκλητήριό σας σε 24 ώρες. Συμπληρώστε ονόματα, ημερομηνία και τύπο πρόσκλησης — απαντάμε άμεσα με προσφορά και τιμή. Δωρεάν συμβουλή.',
    keywords: [
      'παραγγελία ψηφιακού προσκλητηρίου',
      'ζητήστε προσκλητήριο γάμου',
      'τιμή ψηφιακού προσκλητηρίου',
    ],
    crumb: 'Ζητήστε το προσκλητήριό σας',
    navLabel: 'Ζητήστε προσφορά',
    blurb: 'Στείλτε τα στοιχεία σας',
    ogHeadline: 'Ζητήστε το Προσκλητήριό σας',
    ogSub: 'Στείλτε τα στοιχεία σας και σας απαντάμε με πρόταση',
    // A lead form, not a landing page — it should never outrank the guides
    // in a crawler's queue. Google ignores priority anyway; this is for Bing.
    priority: 0.5,
    changeFrequency: 'yearly',
    lastModified: '2026-12-19',
  },
  karaiskakia: {
    path: '/karaiskakia-2026',
    title: 'Καραϊσκάκεια 2026 — 200 Χρόνια από τον Γεώργιο Καραϊσκάκη',
    description:
      'Καραϊσκάκεια 2026: εκδηλώσεις μνήμης για τα 200 χρόνια από τον θάνατο του Γεωργίου Καραϊσκάκη — πρόγραμμα, τοποθεσίες και δήλωση συμμετοχής.',
    keywords: [
      'Καραϊσκάκεια 2026',
      'Γεώργιος Καραϊσκάκης',
      'εκδηλώσεις Άρτα 2026',
      'Δήμος Γεωργίου Καραϊσκάκη',
    ],
    crumb: 'Καραϊσκάκεια 2026',
    navLabel: 'Καραϊσκάκεια 2026',
    blurb: '',
    ogHeadline: 'Καραϊσκάκεια 2026',
    ogSub: '200 χρόνια από τον Γεώργιο Καραϊσκάκη',
    priority: 0.7,
    changeFrequency: 'monthly',
    lastModified: '2026-08-17',
    // Held back from search on purpose. The page currently renders placeholder
    // event/contact data — including a dummy phone number and an invented
    // `@karaiskaki.gov.gr` address — for a real municipality. Publishing that
    // as indexable content (or as Event structured data) would put fabricated
    // contact details for a public body into Google.
    // Flip to `false`/remove once real programme and contact data are in.
    noindex: true,
  },
} as const satisfies Record<string, SeoPage>;

export type PageKey = keyof typeof PAGES;

/** Absolute URL for a route path. Root collapses to the bare origin. */
export function abs(path: string): string {
  return path === '/' ? SITE_URL : `${SITE_URL}${path}`;
}

/**
 * Builds a complete, self-consistent Metadata object for a registry page.
 *
 * Every page MUST get its own `alternates.canonical`: the root layout declares
 * `canonical: '/'`, and Next inherits it into any segment that doesn't override
 * it — which silently canonicalises that page to the homepage.
 */
export function pageMetadata(key: PageKey): Metadata {
  const p: SeoPage = PAGES[key];
  const url = abs(p.path);

  return {
    title: p.title,
    description: p.description,
    keywords: [...p.keywords],
    alternates: {
      canonical: p.path,
      languages: { [LANG]: p.path, 'x-default': p.path },
    },
    openGraph: {
      type: 'website',
      locale: LOCALE,
      siteName: SITE_NAME,
      url,
      title: p.title,
      description: p.description,
    },
    twitter: {
      card: 'summary_large_image',
      title: p.title,
      description: p.description,
    },
    robots: p.noindex
      ? { index: false, follow: true }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            'max-image-preview': 'large',
            'max-snippet': -1,
            'max-video-preview': -1,
          },
        },
  };
}

/* ── JSON-LD nodes ─────────────────────────────────────────────── */

/** The business entity. Kept identical to adinfinity.gr so Google ties the
 *  subdomain to the established brand rather than treating it as a stranger. */
export const organizationNode = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'adinfinity Advertising Agency',
  alternateName: 'adinfinity',
  url: BRAND_URL,
  logo: {
    '@type': 'ImageObject',
    url: `${BRAND_URL}/logo.png`,
    caption: 'adinfinity',
  },
  image: `${BRAND_URL}/logo.png`,
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Vas. Pirrou 30',
    addressLocality: 'Arta',
    addressRegion: 'Ήπειρος',
    postalCode: '471 32',
    addressCountry: 'GR',
  },
  areaServed: { '@type': 'Country', name: 'Greece' },
  sameAs: [
    'https://www.facebook.com/1.adinfinity',
    'https://www.instagram.com/adinfinityads/',
    'https://www.linkedin.com/in/adinfinity-ads-bb0a398a/?originalSubdomain=gr',
  ],
} as const;

export const websiteNode = {
  '@type': 'WebSite',
  '@id': WEBSITE_ID,
  url: SITE_URL,
  name: SITE_NAME,
  description: PAGES.home.description,
  inLanguage: LANG,
  publisher: { '@id': ORG_ID },
} as const;

export const serviceNode = {
  '@type': 'Service',
  '@id': SERVICE_ID,
  name: 'Ψηφιακές Προσκλήσεις Γάμου & Βάπτισης',
  serviceType: 'Digital wedding & baptism invitations',
  description: PAGES.home.description,
  url: SITE_URL,
  areaServed: { '@type': 'Country', name: 'Greece' },
  provider: { '@id': ORG_ID },
  audience: { '@type': 'Audience', audienceType: 'Ζευγάρια που παντρεύονται' },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Τύποι ψηφιακών προσκλητηρίων',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Mini Website Προσκλητήριο',
          description:
            'Πλήρες mini-site: hero, ιστορία ζευγαριού, video, εκδηλώσεις με χάρτες, επαφές, IBAN και RSVP.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Video Προσκλητήριο',
          description:
            'Βίντεο ως hero, quick action bar (RSVP / Εκκλησία / Δεξίωση / IBAN) και φόρμα RSVP.',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Video Only Προσκλητήριο',
          description:
            'Minimal σχεδίαση: ονόματα, ημερομηνία και ένα full-screen video.',
        },
      },
    ],
  },
} as const;

/**
 * Category-scoped Service node.
 *
 * `serviceNode` above describes the wedding offering. Emitting it on a baptism
 * or birthday page would tell Google those pages are about weddings — the exact
 * signal confusion that keeps a page out of the index for its own topic. Each
 * non-wedding landing page emits its own Service instead.
 */
export function serviceNodeFor(opts: {
  id: string;
  name: string;
  description: string;
  path: string;
  serviceType: string;
  audienceType: string;
}) {
  return {
    '@type': 'Service',
    '@id': `${SITE_URL}/#${opts.id}`,
    name: opts.name,
    serviceType: opts.serviceType,
    description: opts.description,
    url: abs(opts.path),
    areaServed: { '@type': 'Country', name: 'Greece' },
    provider: { '@id': ORG_ID },
    audience: { '@type': 'Audience', audienceType: opts.audienceType },
  };
}

/**
 * HowTo — the ordered "πώς λειτουργεί" steps every landing page shows.
 *
 * Google dropped HowTo *rich results* in 2023, so this earns no SERP decoration.
 * It's emitted because it still feeds entity understanding and is one of the
 * formats AI answer engines parse well when summarising a process.
 */
export function howToNode(
  path: string,
  name: string,
  steps: { name: string; text: string }[],
) {
  return {
    '@type': 'HowTo',
    '@id': `${abs(path)}/#howto`,
    name,
    inLanguage: LANG,
    step: steps.map((s, i) => ({
      '@type': 'HowToStep',
      position: i + 1,
      name: s.name,
      text: s.text,
    })),
  };
}

/** Local-SEO node for the Arta page. Deliberately carries no geo coordinates,
 *  phone or opening hours — those aren't known here, and inventing them would
 *  put false data in front of Google. Add them when confirmed. */
export const localBusinessNode = {
  '@type': 'LocalBusiness',
  '@id': `${BRAND_URL}/#localbusiness`,
  name: 'adinfinity Advertising Agency',
  url: BRAND_URL,
  image: `${BRAND_URL}/logo.png`,
  parentOrganization: { '@id': ORG_ID },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Vas. Pirrou 30',
    addressLocality: 'Arta',
    addressRegion: 'Ήπειρος',
    postalCode: '471 32',
    addressCountry: 'GR',
  },
  areaServed: [
    { '@type': 'City', name: 'Άρτα' },
    { '@type': 'AdministrativeArea', name: 'Ήπειρος' },
  ],
} as const;

export interface Crumb {
  name: string;
  path: string;
}

/**
 * The visible breadcrumb trail for a registry page:
 * Αρχική → [hub →] page.
 *
 * Derived from the registry (`parent`) rather than hand-written per page.
 * The same array feeds the on-page `<Breadcrumbs>` and the BreadcrumbList
 * node, which keeps the markup and the structured data byte-identical — a
 * mismatch is a policy violation.
 */
export function breadcrumbFor(key: PageKey): Crumb[] {
  const trail: Crumb[] = [{ name: PAGES.home.crumb, path: '/' }];
  if (key === 'home') return trail;
  const page: SeoPage = PAGES[key];
  if (page.parent) {
    trail.push({ name: PAGES[page.parent].crumb, path: PAGES[page.parent].path });
  }
  trail.push({ name: page.crumb, path: page.path });
  return trail;
}

/** BreadcrumbList — the one structured-data type here that still reliably
 *  changes how the result is drawn in Google. */
export function breadcrumbNode(trail: Crumb[]) {
  return {
    '@type': 'BreadcrumbList',
    '@id': `${abs(trail[trail.length - 1].path)}/#breadcrumb`,
    itemListElement: trail.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: abs(item.path),
    })),
  };
}

/** Shorthand for the common case: a registry page's own trail. */
export function breadcrumbNodeFor(key: PageKey) {
  return breadcrumbNode(breadcrumbFor(key));
}

/**
 * @param hasBreadcrumb pass false when the page emits no BreadcrumbList — a
 * `breadcrumb` reference to an @id that isn't in the graph is a dangling node.
 */
export function webPageNode(key: PageKey, hasBreadcrumb = true) {
  const p = PAGES[key];
  return {
    '@type': 'WebPage',
    '@id': `${abs(p.path)}/#webpage`,
    url: abs(p.path),
    name: p.title,
    description: p.description,
    inLanguage: LANG,
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    ...(hasBreadcrumb && { breadcrumb: { '@id': `${abs(p.path)}/#breadcrumb` } }),
    primaryImageOfPage: {
      '@type': 'ImageObject',
      url: `${abs(p.path)}/opengraph-image`,
    },
  };
}

/** FAQPage. Note: since Google's Aug-2023 change this rarely renders as a rich
 *  result for commercial sites — it's kept because it is still parsed for
 *  entity understanding and by AI answer engines. */
export function faqNode(path: string, qa: { q: string; a: string }[]) {
  return {
    '@type': 'FAQPage',
    '@id': `${abs(path)}/#faq`,
    mainEntity: qa.map(({ q, a }) => ({
      '@type': 'Question',
      name: q,
      acceptedAnswer: { '@type': 'Answer', text: a },
    })),
  };
}

/**
 * Article node for a guide. `datePublished` is the registry's first
 * `lastModified`; the author is the Organization — these are written by the
 * studio, not by a named journalist, and inventing a persona would be worse
 * than an honest corporate byline.
 */
export function articleNode(key: PageKey, opts: { published: string; wordCount?: number }) {
  const p = PAGES[key];
  return {
    '@type': 'Article',
    '@id': `${abs(p.path)}/#article`,
    headline: p.title,
    description: p.description,
    inLanguage: LANG,
    url: abs(p.path),
    mainEntityOfPage: { '@id': `${abs(p.path)}/#webpage` },
    image: `${abs(p.path)}/opengraph-image`,
    datePublished: opts.published,
    dateModified: p.lastModified,
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    ...(opts.wordCount && { wordCount: opts.wordCount }),
  };
}

/** Wraps nodes into a single @graph document. One script tag per page. */
export function graph(...nodes: object[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}