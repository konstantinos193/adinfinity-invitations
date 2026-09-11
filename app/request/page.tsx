import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import RequestForm from '@/components/RequestForm';
import { FeatureList, H2, PageShell, Prose } from '@/components/landing/Sections';
import {
  CONTACT_EMAIL,
  PAGES,
  breadcrumbNodeFor,
  graph,
  pageMetadata,
  serviceNode,
  webPageNode,
} from '@/lib/seo';

export const metadata = pageMetadata('request');

const STEPS = [
  'Στέλνετε τα στοιχεία σας από τη φόρμα.',
  'Σας απαντάμε με πρόταση, χρονοδιάγραμμα και τιμή.',
  'Φτιάχνουμε το προσκλητήριο και το ελέγχετε πριν δημοσιευτεί.',
];

/**
 * The lead form, surrounded by the commercial copy that makes it a
 * conversion endpoint rather than an isolated page: how it works, what we
 * will need, when you get the link, what each type includes.
 */
export default function RequestPage() {
  return (
    <PageShell pageKey="request">
      <JsonLd
        data={graph(
          webPageNode('request'),
          breadcrumbNodeFor('request'),
          serviceNode,
        )}
      />

      <h1 className="text-4xl md:text-5xl font-bold mb-6 text-[#01FFFF]">
        Ζητήστε το ψηφιακό προσκλητήριό σας
      </h1>

      <p className="text-lg text-white/70 mb-8 leading-relaxed">
        Συμπληρώστε τα βασικά και σας απαντάμε με πρόταση και τιμή — δωρεάν
        και χωρίς δέσμευση. Δεν χρειάζεται να έχετε αποφασίσει τα πάντα· τα
        υπόλοιπα τα βρίσκουμε μαζί.
      </p>

      <ol className="mb-10 space-y-3 text-white/70">
        {STEPS.map((step, i) => (
          <li key={step} className="flex gap-3">
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#01FFFF]/10 text-xs font-bold text-[#01FFFF]">
              {i + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <RequestForm />

      <p className="mt-6 text-sm text-white/45">
        Προτιμάτε email; Γράψτε μας στο{' '}
        <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#01FFFF]/80 hover:text-[#01FFFF] underline underline-offset-4">
          {CONTACT_EMAIL}
        </a>
        .
      </p>

      <H2>Τι θα χρειαστούμε</H2>
      <Prose>
        <p>
          Για την πρώτη εκδοχή αρκούν τα τέσσερα πρώτα. Τα υπόλοιπα μπαίνουν
          όποτε τα έχετε — επειδή όλοι ανοίγουν το ίδιο link, ό,τι προστεθεί
          αργότερα το βλέπουν αμέσως.
        </p>
      </Prose>
      <FeatureList
        items={[
          { term: 'Ονόματα', desc: 'Του ζευγαριού — ή του παιδιού, γονέων και νονών σε βάπτιση.' },
          { term: 'Ημερομηνία και ώρα', desc: 'Της τελετής. Αν η δεξίωση δεν έχει κλείσει, μπαίνει μετά.' },
          { term: 'Εκκλησία ή χώρος τελετής', desc: 'Όνομα και διεύθυνση — τον χάρτη τον βρίσκουμε εμείς.' },
          { term: 'Χώρος δεξίωσης', desc: 'Όνομα, διεύθυνση και ώρα.' },
          { term: 'Προαιρετικά', desc: 'Ιστορία, φωτογραφίες, βίντεο (YouTube/Vimeo), τηλέφωνα κουμπάρων, IBAN, προθεσμία RSVP, χρώματα ή αναφορές ύφους.' },
        ]}
      />
      <Prose>
        <p>
          Η πλήρης λίστα και τι γίνεται σε κάθε βήμα:{' '}
          <Link href={PAGES.posLeitourgei.path} className="text-[#01FFFF] underline underline-offset-4">
            πώς λειτουργεί
          </Link>
          .
        </p>
      </Prose>

      <H2>Πότε θα το παραλάβετε</H2>
      <Prose>
        <p>
          Σας στέλνουμε πρώτα ένα ιδιωτικό link ελέγχου. Μόλις εγκρίνετε, το
          τελικό link είναι έτοιμο — σε λιγότερο από 24 ώρες από τη στιγμή που
          έχουμε όλο το υλικό. Αν κάτι λείπει, σας το λέμε αμέσως. Οι
          συνηθισμένες αλλαγές μετά την αποστολή δεν χρεώνονται.
        </p>
      </Prose>

      <H2>Τι περιλαμβάνει κάθε τύπος</H2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {(['miniWebsite', 'videoProsklitirio', 'videoOnly'] as const).map((key) => (
          <Link
            key={key}
            href={PAGES[key].path}
            className="block bg-[#071218]/80 border border-[#01FFFF]/20 rounded-xl p-6 hover:border-[#01FFFF]/50 transition-colors"
          >
            <h3 className="text-lg font-bold mb-2 text-[#01FFFF]">{PAGES[key].ogHeadline}</h3>
            <p className="text-white/70 text-sm">{PAGES[key].blurb}</p>
          </Link>
        ))}
      </div>
      <Prose>
        <p>
          Σύγκριση των τριών και τι επηρεάζει την τιμή:{' '}
          <Link href={`${PAGES.times.path}#sygkrisi`} className="text-[#01FFFF] underline underline-offset-4">
            τιμές ψηφιακού προσκλητηρίου
          </Link>
          . Απορίες πριν παραγγείλετε:{' '}
          <Link href={PAGES.faq.path} className="text-[#01FFFF] underline underline-offset-4">
            συχνές ερωτήσεις
          </Link>
          .
        </p>
      </Prose>
    </PageShell>
  );
}
