import Link from 'next/link';
import { relatedFor } from '@/lib/nav';
import { PAGES, type PageKey } from '@/lib/seo';

/**
 * Contextual "Δείτε επίσης" block at the end of every landing page.
 *
 * The header and footer carry the site-wide graph; this block exists to
 * put the *most relevant* siblings inside the main content, where a link is
 * weighted more than in boilerplate. Groupings live in lib/nav.ts.
 */
function LinkCard({ pageKey }: { pageKey: PageKey }) {
  return (
    <li>
      <Link
        href={PAGES[pageKey].path}
        className="block rounded-xl border border-[#01FFFF]/15 bg-[#071218]/60 p-4 hover:border-[#01FFFF]/40 transition-colors h-full"
      >
        <span className="block text-[#01FFFF] font-semibold">
          {PAGES[pageKey].navLabel}
        </span>
        <span className="block text-sm text-white/50 mt-1">
          {PAGES[pageKey].blurb}
        </span>
      </Link>
    </li>
  );
}

export default function RelatedLinks({ current }: { current: PageKey }) {
  const { siblings, bridges, bridgeHeading } = relatedFor(current);

  return (
    <nav
      aria-labelledby="related-heading"
      className="mt-16 pt-8 border-t border-[#01FFFF]/10"
    >
      <h2 id="related-heading" className="text-lg font-bold text-white mb-4">
        Δείτε επίσης
      </h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {siblings.map((key) => (
          <LinkCard key={key} pageKey={key} />
        ))}
      </ul>

      <h2 className="text-lg font-bold text-white mt-8 mb-4">{bridgeHeading}</h2>
      <ul className="grid gap-3 sm:grid-cols-2">
        {bridges.map((key) => (
          <LinkCard key={key} pageKey={key} />
        ))}
      </ul>
    </nav>
  );
}
