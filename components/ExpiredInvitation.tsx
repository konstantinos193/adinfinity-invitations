import Link from 'next/link';
import { PAGES } from '@/lib/seo';

/**
 * Shown when a customer invitation's status is EXPIRED.
 *
 * A wedding page has a natural lifetime. Rather than leaving thousands of
 * expired invitations online as near-identical thin pages (or bouncing
 * guests to the homepage with no explanation), the link shows a neutral
 * notice and one product pointer. The route stays noindex.
 */
export default function ExpiredInvitation() {
  return (
    <main className="min-h-screen bg-[#fdfaf6] flex flex-col items-center justify-center px-4 text-center">
      <p className="tracking-[0.3em] uppercase text-[#b8960c] text-sm font-medium mb-4">
        Πρόσκληση
      </p>
      <h1 className="font-serif text-4xl md:text-5xl text-[#2c1810] italic mb-4">
        Αυτό το προσκλητήριο δεν είναι πλέον διαθέσιμο
      </h1>
      <div className="w-24 h-px bg-[#b8960c]/40 mx-auto mb-6" />
      <p className="text-[#5c3320]/70 max-w-md leading-relaxed mb-10">
        Η εκδήλωση έχει περάσει και η σελίδα της έχει απενεργοποιηθεί. Αν
        χρειάζεστε κάτι από αυτήν, επικοινωνήστε με τους διοργανωτές.
      </p>
      <p className="text-[#5c3320]/60 text-sm mb-4">Θέλετε κι εσείς ψηφιακό προσκλητήριο;</p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/"
          className="inline-block bg-[#2c1810] text-white text-sm px-8 py-3 rounded-full hover:bg-[#5c3320] transition-colors"
        >
          Δείτε την υπηρεσία
        </Link>
        <Link
          href={PAGES.paradeigmata.path}
          className="inline-block border border-[#2c1810]/30 text-[#2c1810] text-sm px-8 py-3 rounded-full hover:border-[#2c1810] transition-colors"
        >
          Παραδείγματα
        </Link>
      </div>
    </main>
  );
}