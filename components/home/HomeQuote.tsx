import RequestForm from '@/components/RequestForm';
import { CONTACT_EMAIL } from '@/lib/seo';
import { QUOTE_ID, card, h2, textLink, wrap } from './ui';

const NEXT = [
  'Σας απαντάμε με πρόταση και συγκεκριμένη τιμή.',
  'Αν συμφωνήσουμε, μας στέλνετε το υλικό όποτε το έχετε.',
  'Παίρνετε ιδιωτικό link ελέγχου και μετά το τελικό.',
];

/** The quote form on the homepage itself: one less page between a
 *  visitor who is convinced and the request. /request stays for links
 *  from the header and the other pages. */
export default function HomeQuote() {
  return (
    <section
      id={QUOTE_ID}
      className="relative scroll-mt-6 border-t border-white/[0.06] bg-[#061219] py-20 md:py-28"
      aria-labelledby="quote-title"
    >
      <div className={`${wrap} grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}>
        <div className="anim-view">
          <h2 id="quote-title" className={h2}>
            Ζητήστε προσφορά για <span className="text-[#01FFFF]">το προσκλητήριό σας</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-white/65">
            Συμπληρώστε τα βασικά. Δεν χρειάζεται να έχετε αποφασίσει τα
            πάντα, τα υπόλοιπα τα βρίσκουμε μαζί.
          </p>
          <h3 className="mt-10 text-sm font-semibold text-white/80">Τι γίνεται μετά</h3>
          <ol className="mt-4 space-y-3">
            {NEXT.map((n, i) => (
              <li key={n} className="flex gap-3 text-white/70">
                <span className="w-5 shrink-0 font-semibold tabular-nums text-[#01FFFF]">{i + 1}.</span>
                <span>{n}</span>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-white/55">
            Προτιμάτε email;{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className={textLink}>{CONTACT_EMAIL}</a>
          </p>
        </div>
        <div className={`anim-view ${card} p-6 sm:p-8`}>
          <RequestForm />
        </div>
      </div>
    </section>
  );
}
