import Link from 'next/link';
import type { Metadata } from 'next';
import SiteFooter from '@/components/site/SiteFooter';
import SiteHeader from '@/components/site/SiteHeader';
import { PAGES } from '@/lib/seo';

// Soft-404s are a common cause of index bloat: without this the 404 body would
// be served under the root layout's indexable robots directives.
export const metadata: Metadata = {
  title: 'Η σελίδα δεν βρέθηκε',
  robots: { index: false, follow: false },
};

/**
 * Useful 404. Most hits here are mistyped or expired invitation links, so
 * the copy speaks to a guest first and offers the product second. It is
 * deliberately NOT a redirect to the homepage — that would hide broken
 * links from everyone, including us.
 */
export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#07141C] text-white flex flex-col">
      <SiteHeader />
      <main className="container mx-auto px-4 py-24 max-w-2xl flex-1">
        <p className="text-[#01FFFF] text-xs tracking-widest uppercase font-medium mb-3">404</p>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Το προσκλητήριο που ψάχνετε δεν είναι διαθέσιμο
        </h1>
        <p className="text-white/60 leading-relaxed mb-8">
          Ο σύνδεσμος μπορεί να έχει γραφτεί λάθος, να έχει αλλάξει ή η
          πρόσκληση να έχει λήξει. Αν σας τον έστειλε το ζευγάρι, ζητήστε τον
          ξανά — συνήθως λείπει ένας χαρακτήρας.
        </p>
        <div className="flex flex-wrap gap-4">
          <Link
            href={PAGES.paradeigmata.path}
            className="inline-block bg-[#01FFFF] hover:bg-[#01FFFF]/90 text-[#07141C] font-bold py-3.5 px-8 rounded-full transition-colors"
          >
            Δείτε τα παραδείγματα
          </Link>
          <Link
            href={PAGES.request.path}
            className="inline-block border-2 border-[#01FFFF]/50 text-[#01FFFF] font-bold py-3.5 px-8 rounded-full hover:border-[#01FFFF] transition-colors"
          >
            Φτιάξτε το δικό σας
          </Link>
        </div>
        <p className="mt-10 text-sm text-white/40">
          Θέλετε κι εσείς ψηφιακό προσκλητήριο; Δείτε{' '}
          <Link href={PAGES.psifiakes.path} className="text-[#01FFFF]/80 hover:text-[#01FFFF] underline underline-offset-4">
            πώς λειτουργεί
          </Link>{' '}
          ή{' '}
          <Link href="/" className="text-[#01FFFF]/80 hover:text-[#01FFFF] underline underline-offset-4">
            επιστρέψτε στην αρχική
          </Link>
          .
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
