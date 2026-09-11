import Image from 'next/image';
import Link from 'next/link';
import { COMPANY_PAGES, FOOTER_COLUMNS } from '@/lib/nav';
import { BRAND_URL, CONTACT_EMAIL, PAGES, type PageKey } from '@/lib/seo';

function FooterColumn({ heading, keys }: { heading: string; keys: PageKey[] }) {
  return (
    <div>
      <h2 className="text-xs font-semibold uppercase tracking-widest text-[#01FFFF]/80 mb-3">
        {heading}
      </h2>
      <ul className="space-y-2">
        {keys.map((key) => (
          <li key={key}>
            <Link
              href={PAGES[key].path}
              className="text-sm text-white/55 hover:text-[#01FFFF] transition-colors"
            >
              {PAGES[key].navLabel}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Site-wide footer.
 *
 * Carries this product's own link graph (products, features, guides,
 * event types) and a one-line "made by adinfinity" attribution. Nothing
 * about the parent agency's other services — a footer full of
 * "γραφίστας Άρτα / εκτυπώσεις Άρτα" would pollute the topical identity
 * of a site that should read as a wedding-invitation product.
 *
 * The postal address matches the Organization JSON-LD so Google can tie
 * the subdomain to the established business entity.
 */
export default function SiteFooter() {
  return (
    <footer className="relative z-10 border-t border-[#01FFFF]/10 bg-[#061218] text-white">
      <div className="container mx-auto px-4 py-14">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.2fr_1fr_1fr_1fr_1fr]">
          <div className="md:col-span-2 lg:col-span-1">
            <Image
              src="/logo.png"
              alt="adinfinity"
              width={110}
              height={36}
              className="object-contain h-8 w-auto opacity-80 mb-4"
            />
            <p className="text-sm text-white/55 leading-relaxed max-w-xs">
              Ψηφιακά προσκλητήρια γάμου, βάπτισης και εκδηλώσεων με RSVP
              online. Ένα link για όλους τους καλεσμένους.
            </p>
            <address className="not-italic mt-4 text-sm text-white/45 leading-relaxed">
              Βασ. Πύρρου 30, Άρτα 471 32
              <br />
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-[#01FFFF]">
                {CONTACT_EMAIL}
              </a>
            </address>
            <ul className="mt-4 flex flex-wrap gap-x-3 gap-y-1 text-sm">
              {COMPANY_PAGES.map((key) => (
                <li key={key}>
                  <Link
                    href={PAGES[key].path}
                    className="text-white/55 hover:text-[#01FFFF] transition-colors"
                  >
                    {PAGES[key].navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <FooterColumn key={col.heading} heading={col.heading} keys={col.keys} />
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row gap-2 sm:items-center sm:justify-between text-xs text-white/30">
          <p>© {new Date().getFullYear()} adinfinity Invitations. Όλα τα δικαιώματα διατηρούνται.</p>
          <p>
            Δημιουργήθηκε από{' '}
            <a href={BRAND_URL} className="text-white/50 hover:text-[#01FFFF]">
              adinfinity
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
