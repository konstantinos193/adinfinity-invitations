import Link from 'next/link';
import { Menu } from 'lucide-react';
import Logo from '@/components/Logo';
import { HEADER_LINKS } from '@/lib/nav';
import { PAGES } from '@/lib/seo';

/**
 * Site-wide header for every marketing page.
 *
 * Server component with zero client JS: the mobile menu is a `<details>`
 * element, so the links are in the initial HTML for crawlers and work
 * before hydration. Header labels are short (lib/nav.ts); the full keyword
 * anchors live in the footer and the per-page related-links block.
 */
export default function SiteHeader() {
  return (
    <header className="relative z-30 border-b border-[#01FFFF]/10 bg-[#07141C]/90 backdrop-blur-md">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between gap-3">
        <Link href="/" aria-label="adinfinity, αρχική σελίδα" className="shrink-0 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#01FFFF]">
          <Logo className="block h-7 w-auto sm:h-8" />
        </Link>

        <nav
          aria-label="Κύριο μενού"
          className="hidden md:flex items-center gap-6 text-sm text-white/70"
        >
          {HEADER_LINKS.map(({ key, label }) => (
            <Link
              key={key}
              href={PAGES[key].path}
              title={PAGES[key].navLabel}
              className="rounded-sm hover:text-[#01FFFF] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#01FFFF]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <Link
            href={PAGES.request.path}
            className="bg-[#01FFFF] hover:bg-[#01FFFF]/90 text-[#07141C] text-sm font-semibold px-4 sm:px-5 py-2.5 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01FFFF]"
          >
            <span className="sm:hidden">Προσφορά</span>
            <span className="hidden sm:inline">{PAGES.request.navLabel}</span>
          </Link>

          <details className="relative md:hidden">
            <summary
              className="list-none cursor-pointer select-none flex items-center justify-center h-10 w-10 rounded-lg border border-[#01FFFF]/25 text-white/80 hover:border-[#01FFFF]/60 [&::-webkit-details-marker]:hidden"
              aria-label="Μενού"
            >
              <Menu size={18} aria-hidden="true" />
              <span className="sr-only">Μενού</span>
            </summary>
            <nav
              aria-label="Μενού κινητού"
              className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-xl border border-[#01FFFF]/20 bg-[#071218] p-2 shadow-2xl shadow-black/60"
            >
              <ul className="flex flex-col">
                {HEADER_LINKS.map(({ key }) => (
                  <li key={key}>
                    <Link
                      href={PAGES[key].path}
                      className="block rounded-lg px-3 py-2.5 text-sm text-white/80 hover:bg-[#01FFFF]/10 hover:text-[#01FFFF]"
                    >
                      {PAGES[key].navLabel}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
