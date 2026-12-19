import Link from 'next/link';
import { ArrowUpRight, Check } from 'lucide-react';
import JsonLd from '@/components/JsonLd';
import RequestForm from '@/components/RequestForm';
import Breadcrumbs from '@/components/site/Breadcrumbs';
import SiteFooter from '@/components/site/SiteFooter';
import SiteHeader from '@/components/site/SiteHeader';
import { card, h2, textLink, wrap } from '@/components/home/ui';
import {
  CONTACT_EMAIL,
  PAGES,
  breadcrumbFor,
  breadcrumbNodeFor,
  graph,
  pageMetadata,
  serviceNode,
  webPageNode,
} from '@/lib/seo';

export const metadata = pageMetadata('request');

const PROMISES = [
  'Δωρεάν προσφορά, χωρίς δέσμευση',
  'Έτοιμο σε λιγότερο από 24 ώρες από το υλικό',
  'Οι συνηθισμένες αλλαγές δεν χρεώνονται',
];

const STEPS = [
  'Στέλνετε τα στοιχεία σας από τη φόρμα.',
  'Σας απαντάμε με πρόταση, χρονοδιάγραμμα και τιμή.',
  'Φτιάχνουμε το προσκλητήριο και το ελέγχετε πριν δημοσιευτεί.',
];

const NEEDS = [
  { term: 'Ονόματα', desc: 'Του ζευγαριού, ή του παιδιού, των γονέων και των νονών σε βάπτιση.' },
  { term: 'Ημερομηνία και ώρα', desc: 'Της τελετής. Αν η δεξίωση δεν έχει κλείσει, μπαίνει μετά.' },
  { term: 'Εκκλησία ή χώρος τελετής', desc: 'Όνομα και διεύθυνση. Τον χάρτη τον βρίσκουμε εμείς.' },
  { term: 'Χώρος δεξίωσης', desc: 'Όνομα, διεύθυνση και ώρα.' },
  {
    term: 'Προαιρετικά',
    desc: 'Ιστορία, φωτογραφίες, βίντεο από YouTube ή Vimeo, τηλέφωνα κουμπάρων, IBAN, προθεσμία RSVP, χρώματα ή αναφορές ύφους.',
  },
];

const TYPES = ['miniWebsite', 'videoProsklitirio', 'videoOnly'] as const;

/**
 * The lead form as the page's first screen, with the reassurance next to it
 * instead of above it: on desktop the form sits right of the copy, on mobile
 * it comes straight after the heading so nobody scrolls past a wall of text
 * to reach it. The supporting copy (what we need, delivery, types) follows.
 */
export default function RequestPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#07141C] text-white">
      <SiteHeader />
      <JsonLd data={graph(webPageNode('request'), breadcrumbNodeFor('request'), serviceNode)} />

      <main className="flex-1">
        <section className="pb-20 pt-10 md:pb-28" aria-labelledby="request-title">
          <div
            className={`${wrap} grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:grid-rows-[auto_1fr] lg:gap-x-16 lg:gap-y-12`}
          >
            <div className="anim-rise">
              <Breadcrumbs trail={breadcrumbFor('request')} />
              <h1
                id="request-title"
                className="text-[clamp(2.1rem,4vw,2.9rem)] font-bold leading-[1.06] tracking-[-0.025em] text-balance"
              >
                Ζητήστε το ψηφιακό <span className="text-[#01FFFF]">προσκλητήριό σας</span>
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/65">
                Συμπληρώστε τα βασικά και σας απαντάμε με πρόταση και τιμή. Δεν
                χρειάζεται να έχετε αποφασίσει τα πάντα, τα υπόλοιπα τα βρίσκουμε
                μαζί.
              </p>
              <ul className="mt-7 space-y-2.5">
                {PROMISES.map((p) => (
                  <li key={p} className="flex items-start gap-3 text-white/80">
                    <Check aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-[#01FFFF]" />
                    <span>{p}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div
              className={`anim-rise anim-rise-1 ${card} p-6 sm:p-8 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:self-start`}
            >
              <RequestForm />
            </div>

            <div className="anim-rise anim-rise-2 lg:col-start-1 lg:row-start-2">
              <h2 className="text-sm font-semibold text-white/80">Τι γίνεται μετά</h2>
              <ol className="mt-4 space-y-3">
                {STEPS.map((step, i) => (
                  <li key={step} className="flex gap-3 text-white/70">
                    <span className="w-5 shrink-0 font-semibold tabular-nums text-[#01FFFF]">{i + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ol>
              <p className="mt-8 text-sm text-white/55">
                Προτιμάτε email;{' '}
                <a href={`mailto:${CONTACT_EMAIL}`} className={textLink}>
                  {CONTACT_EMAIL}
                </a>
              </p>
              <p className="mt-3 text-sm text-white/55">
                Θέλετε πρώτα να το δείτε;{' '}
                <Link href={PAGES.ioanna.path} className={textLink}>
                  Ανοίξτε το ζωντανό demo
                </Link>
              </p>
            </div>
          </div>
        </section>

        <section
          className="border-t border-white/[0.06] bg-[#061219] py-20 md:py-28"
          aria-labelledby="needs-title"
        >
          <div className={`${wrap} grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}>
            <div className="anim-view">
              <h2 id="needs-title" className={h2}>
                Τι θα χρειαστούμε
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-white/65">
                Για την πρώτη εκδοχή αρκούν τα τέσσερα πρώτα. Τα υπόλοιπα μπαίνουν
                όποτε τα έχετε: επειδή όλοι ανοίγουν το ίδιο link, ό,τι προστεθεί
                αργότερα το βλέπουν αμέσως.
              </p>
              <p className="mt-6 text-white/60">
                Η πλήρης λίστα και τι γίνεται σε κάθε βήμα:{' '}
                <Link href={PAGES.posLeitourgei.path} className={textLink}>
                  πώς λειτουργεί
                </Link>
                .
              </p>
            </div>
            <dl className="anim-view divide-y divide-white/10 border-y border-white/10">
              {NEEDS.map((n, i) => (
                <div key={n.term} className="grid gap-1 py-5 sm:grid-cols-[2.5rem_12rem_1fr] sm:gap-4">
                  <span aria-hidden="true" className="hidden font-semibold tabular-nums text-white/30 sm:block">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <dt className="font-semibold text-white">{n.term}</dt>
                  <dd className="text-white/65">{n.desc}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="py-20 md:py-28" aria-labelledby="types-title">
          <div className={`${wrap} grid gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16`}>
            <div className="anim-view">
              <h2 className={h2}>Πότε θα το παραλάβετε</h2>
              <p className="mt-5 text-lg leading-relaxed text-white/65">
                Σας στέλνουμε πρώτα ένα ιδιωτικό link ελέγχου. Μόλις εγκρίνετε, το
                τελικό link είναι έτοιμο, σε λιγότερο από 24 ώρες από τη στιγμή που
                έχουμε όλο το υλικό.
              </p>
              <p className="mt-4 leading-relaxed text-white/60">
                Αν κάτι λείπει, σας το λέμε αμέσως. Οι συνηθισμένες αλλαγές μετά
                την αποστολή δεν χρεώνονται.
              </p>
            </div>

            <div className="anim-view">
              <h2 id="types-title" className={h2}>
                Τι περιλαμβάνει κάθε τύπος
              </h2>
              <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
                {TYPES.map((key) => (
                  <li key={key}>
                    <Link
                      href={PAGES[key].path}
                      className="group flex items-center justify-between gap-6 rounded-sm py-5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01FFFF]"
                    >
                      <span>
                        <span className="block text-lg font-semibold text-white transition-colors group-hover:text-[#01FFFF]">
                          {PAGES[key].ogHeadline}
                        </span>
                        <span className="mt-1 block text-white/60">{PAGES[key].blurb}</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-white/40 transition-colors group-hover:text-[#01FFFF]"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-white/60">
                Σύγκριση των τριών και τι επηρεάζει την τιμή:{' '}
                <Link href={`${PAGES.times.path}#sygkrisi`} className={textLink}>
                  τιμές ψηφιακού προσκλητηρίου
                </Link>
                . Απορίες πριν παραγγείλετε:{' '}
                <Link href={PAGES.faq.path} className={textLink}>
                  συχνές ερωτήσεις
                </Link>
                .
              </p>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </div>
  );
}
