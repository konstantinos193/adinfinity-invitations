import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import RelatedLinks from '@/components/RelatedLinks';
import {
  ComparisonTable,
  Cta,
  H2,
  Hero,
  PageShell,
  Prose,
} from '@/components/landing/Sections';
import { FEATURE_PAGES } from '@/lib/nav';
import {
  PAGES,
  breadcrumbNodeFor,
  graph,
  pageMetadata,
  serviceNode,
  webPageNode,
} from '@/lib/seo';

export const metadata = pageMetadata('xaraktiristika');

/** One paragraph per feature — the detail lives on each feature page. */
const FEATURES: { key: (typeof FEATURE_PAGES)[number]; what: string }[] = [
  {
    key: 'rsvp',
    what: 'Οι καλεσμένοι δηλώνουν παρουσία, αριθμό ενηλίκων και παιδιών, διατροφικές συνήθειες, αλλεργίες και ένα μήνυμα — από το κινητό, χωρίς εγγραφή. Η φόρμα κλείνει μόνη της στην προθεσμία που ορίζετε.',
  },
  {
    key: 'xartes',
    what: 'Εκκλησία και δεξίωση ως ξεχωριστές κάρτες με ώρα, διεύθυνση και κουμπί πλοήγησης που ανοίγει Google Maps. Λιγότερα «πού ακριβώς είναι;» την ημέρα του γάμου.',
  },
  {
    key: 'dashboard',
    what: 'Κάθε απάντηση εμφανίζεται τη στιγμή που στέλνεται, με σύνολα. Εξάγετε τη λίστα σε Excel για τον κατάλογο τραπεζιών και τον χώρο δεξίωσης.',
  },
  {
    key: 'iban',
    what: 'Η λίστα γάμου μπαίνει διακριτικά, με τον λογαριασμό να αντιγράφεται με ένα tap — χωρίς λάθη στην πληκτρολόγηση 27 χαρακτήρων από φωτογραφία.',
  },
  {
    key: 'countdown',
    what: 'Live αντίστροφη μέτρηση στην πρώτη οθόνη, που ενημερώνεται σε κάθε επίσκεψη. Μικρό πράγμα, αλλά είναι αυτό που κάνει τους καλεσμένους να ξανανοίγουν τη σελίδα.',
  },
];

export default function XaraktiristikaPage() {
  return (
    <PageShell pageKey="xaraktiristika">
      <JsonLd
        data={graph(
          webPageNode('xaraktiristika'),
          breadcrumbNodeFor('xaraktiristika'),
          serviceNode,
        )}
      />

      <Hero
        title="Χαρακτηριστικά ψηφιακού προσκλητηρίου γάμου"
        lead={
          <>
            <p>
              Η διαφορά ανάμεσα σε μια φωτογραφία πρόσκλησης σταλμένη σε μήνυμα
              και σε ένα ψηφιακό προσκλητήριο είναι ό,τι <em>κάνει</em> η
              σελίδα: μαζεύει απαντήσεις, οδηγεί στον χώρο, αντιγράφει τον
              IBAN, μετράει τις μέρες.
            </p>
            <p>
              Παρακάτω, κάθε χαρακτηριστικό σε μία παράγραφο και σε ποιον τύπο
              προσκλητηρίου περιλαμβάνεται. Οι λεπτομέρειες, στις επιμέρους
              σελίδες.
            </p>
          </>
        }
      />

      <ul className="space-y-4 mb-10">
        {FEATURES.map(({ key, what }) => (
          <li
            key={key}
            className="bg-[#071218]/80 border border-[#01FFFF]/20 rounded-xl p-6"
          >
            <h2 className="text-lg font-bold mb-2">
              <Link href={PAGES[key].path} className="text-[#01FFFF] hover:underline underline-offset-4">
                {PAGES[key].navLabel}
              </Link>
            </h2>
            <p className="text-white/70 leading-relaxed">{what}</p>
            <Link
              href={PAGES[key].path}
              className="inline-block mt-3 text-sm text-[#01FFFF]/80 hover:text-[#01FFFF]"
            >
              Αναλυτικά →
            </Link>
          </li>
        ))}
      </ul>

      <H2>Και τα υπόλοιπα</H2>
      <Prose>
        <p>
          <strong className="text-[#01FFFF]">Video</strong> από YouTube ή Vimeo,
          μέσα στη σελίδα ή ως πρώτη οθόνη — αναλυτικά στο{' '}
          <Link href={PAGES.videoProsklitirio.path} className="text-[#01FFFF] underline underline-offset-4">
            Video Προσκλητήριο
          </Link>
          . <strong className="text-[#01FFFF]">Ιστορία και γκαλερί</strong>{' '}
          φωτογραφιών. <strong className="text-[#01FFFF]">Επαφές με ρόλους</strong>{' '}
          (κουμπάροι, γονείς, νονοί) με κλήση σε ένα tap.{' '}
          <strong className="text-[#01FFFF]">Μουσική</strong> προαιρετικά.{' '}
          <strong className="text-[#01FFFF]">Προστασία με PIN</strong>, ώστε η
          σελίδα να ανοίγει μόνο με κωδικό και το preview στο μήνυμα να μην
          αποκαλύπτει ονόματα. Και μια{' '}
          <strong className="text-[#01FFFF]">floating bar</strong> στο κινητό
          που οδηγεί σε χάρτες, IBAN και RSVP από οπουδήποτε στη σελίδα.
        </p>
      </Prose>

      <H2 id="ana-typo">Τι περιλαμβάνει κάθε τύπος</H2>
      <div className="overflow-x-auto mb-8 rounded-xl border border-[#01FFFF]/15">
        <table className="w-full text-left border-collapse min-w-[38rem]">
          <thead>
            <tr className="bg-[#071218]/80">
              <th className="p-4 font-semibold text-white/60"> </th>
              <th className="p-4 font-semibold text-[#01FFFF]">
                <Link href={PAGES.miniWebsite.path}>Mini Website</Link>
              </th>
              <th className="p-4 font-semibold text-[#01FFFF]">
                <Link href={PAGES.videoProsklitirio.path}>Video Προσκλητήριο</Link>
              </th>
              <th className="p-4 font-semibold text-[#01FFFF]">
                <Link href={PAGES.videoOnly.path}>Video Only</Link>
              </th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Countdown', '✓', '✓', '✗'],
              ['Ιστορία ζευγαριού', '✓', '✗', '✗'],
              ['Γκαλερί φωτογραφιών', '✓', '✗', '✗'],
              ['Video', '✓ (μέσα στη σελίδα)', '✓ (πρώτη οθόνη)', '✓ (full-screen)'],
              ['RSVP', '✓', '✓', '✗'],
              ['Χάρτες Google', '✓', '✓', '✗'],
              ['Επαφές', '✓', '✗', '✗'],
              ['IBAN & λίστα γάμου', '✓', '✓', '✗'],
              ['Dashboard καλεσμένων', '✓', '✓', '✗'],
              ['Προστασία με PIN', '✓', '✓', '✓'],
              ['Παράδοση', 'Link', 'Link', 'Link'],
            ].map(([label, a, b, c]) => (
              <tr key={label} className="border-t border-[#01FFFF]/10">
                <th scope="row" className="p-4 font-medium text-white/80">{label}</th>
                <td className="p-4 text-white/70">{a}</td>
                <td className="p-4 text-white/70">{b}</td>
                <td className="p-4 text-white/50">{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2>Ψηφιακή κάρτα ή διαδραστικό προσκλητήριο;</H2>
      <Prose>
        <p>
          Πολλά «ψηφιακά προσκλητήρια» είναι μια εικόνα JPG που στέλνεται σε
          μήνυμα. Είναι γρήγορο και οικολογικό, αλλά δεν κάνει τίποτα από τα
          παραπάνω:
        </p>
      </Prose>
      <ComparisonTable
        colA="Διαδραστικό προσκλητήριο"
        colB="Εικόνα σε μήνυμα"
        rows={[
          { label: 'Τι είναι', a: 'Ζωντανή σελίδα με δική της διεύθυνση', b: 'Στατική εικόνα' },
          { label: 'Απαντήσεις', a: 'Φόρμα RSVP και dashboard', b: 'Τηλέφωνα και μηνύματα που μετράτε εσείς' },
          { label: 'Χάρτης', a: 'Ενσωματωμένος, με πλοήγηση', b: 'Ξεχωριστό μήνυμα με διεύθυνση' },
          { label: 'Αλλαγή ώρας', a: 'Μία διόρθωση, τη βλέπουν όλοι', b: 'Νέα εικόνα σε όλους' },
          { label: 'Countdown', a: 'Ναι', b: 'Όχι' },
          { label: 'Πληροφορίες', a: 'Ιστορία, επαφές, IBAN, πρόγραμμα', b: 'Όσες χωρούν σε μια εικόνα' },
        ]}
      />

      <Cta
        href={PAGES.ioanna.path}
        label="Δείτε τα όλα σε λειτουργία →"
        secondary={{ href: PAGES.times.path, label: 'Τιμές' }}
      />

      <RelatedLinks current="xaraktiristika" />
    </PageShell>
  );
}
