import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import RelatedLinks from '@/components/RelatedLinks';
import Screenshot from '@/components/site/Screenshot';
import {
  Cta,
  Faq,
  FeatureList,
  H2,
  Hero,
  PageShell,
  Prose,
} from '@/components/landing/Sections';
import {
  PAGES,
  breadcrumbNodeFor,
  faqNode,
  graph,
  pageMetadata,
  serviceNode,
  webPageNode,
} from '@/lib/seo';

export const metadata = pageMetadata('countdown');

const FAQ = [
  {
    q: 'Τι δείχνει η αντίστροφη μέτρηση μετά τον γάμο;',
    a: 'Σταματά στο μηδέν. Η σελίδα παραμένει προσβάσιμη με τις υπόλοιπες πληροφορίες και φωτογραφίες για όσο διάστημα έχει συμφωνηθεί.',
  },
  {
    q: 'Μετράει μέχρι την τελετή ή μέχρι τη δεξίωση;',
    a: 'Μέχρι την ημερομηνία και ώρα της κύριας εκδήλωσης — συνήθως την τελετή. Την ορίζετε εσείς.',
  },
  {
    q: 'Χρειάζεται ο καλεσμένος να ανανεώσει τη σελίδα;',
    a: 'Όχι. Η μέτρηση τρέχει ζωντανά όσο η σελίδα είναι ανοιχτή, και σε κάθε νέο άνοιγμα ξεκινά από τη σωστή τιμή.',
  },
  {
    q: 'Μπορώ να την αφαιρέσω;',
    a: 'Ναι, αν προτιμάτε πιο λιτή πρώτη οθόνη. Στο Video Only δεν υπάρχει εξ ορισμού.',
  },
];

export default function CountdownPage() {
  return (
    <PageShell pageKey="countdown">
      <JsonLd
        data={graph(
          webPageNode('countdown'),
          breadcrumbNodeFor('countdown'),
          serviceNode,
          faqNode(PAGES.countdown.path, FAQ),
        )}
      />

      <Hero
        title="Προσκλητήριο γάμου με αντίστροφη μέτρηση"
        lead={
          <>
            <p>
              Ημέρες, ώρες, λεπτά μέχρι τη μεγάλη μέρα — στην πρώτη οθόνη του
              προσκλητηρίου, κάτω από τα ονόματα και την ημερομηνία. Είναι το
              μικρότερο χαρακτηριστικό της σελίδας και αυτό που κάνει τους
              καλεσμένους να την ξανανοίγουν.
            </p>
          </>
        }
      />

      <div className="grid grid-cols-2 gap-4 max-w-md mb-10">
        <Screenshot shot="hero" />
        <Screenshot shot="story" />
      </div>

      <H2>Πώς λειτουργεί</H2>
      <FeatureList
        items={[
          {
            term: 'Ζωντανή μέτρηση',
            desc: 'Υπολογίζεται από την ημερομηνία και ώρα της τελετής, τρέχει όσο η σελίδα είναι ανοιχτή και ξεκινά σωστά σε κάθε νέα επίσκεψη.',
          },
          {
            term: 'Χωρίς εφαρμογή ή ειδοποιήσεις',
            desc: 'Δεν στέλνει τίποτα στον καλεσμένο. Απλώς είναι εκεί όταν ανοίξει το link — για τον χάρτη, για το RSVP, ή από περιέργεια.',
          },
          {
            term: 'Στο ύφος της πρόσκλησης',
            desc: 'Χρώματα και γραμματοσειρά ακολουθούν τη σελίδα. Δεν είναι widget· είναι μέρος της πρώτης οθόνης.',
          },
          {
            term: 'Αλλάζει μαζί με την ημερομηνία',
            desc: 'Αν η ημερομηνία μετακινηθεί, η μέτρηση ενημερώνεται μόνη της — και τη βλέπουν όλοι από το ίδιο link.',
          },
        ]}
      />

      <H2>Γιατί υπάρχει</H2>
      <Prose>
        <p>
          Το χάρτινο προσκλητήριο διαβάζεται μία φορά και μπαίνει στο ψυγείο.
          Το ψηφιακό ανοίγεται ξανά — για να δει κανείς την ώρα, να ανοίξει
          τον χάρτη, να δείξει σε κάποιον τη φωτογραφία. Η αντίστροφη μέτρηση
          δίνει στη σελίδα έναν λόγο να είναι ζωντανή σε κάθε επίσκεψη, αντί
          για την ίδια στατική εικόνα. Είναι επίσης ο ευγενικός τρόπος να
          θυμίζει την ημερομηνία χωρίς να τη στέλνετε ξανά σε μήνυμα.
        </p>
      </Prose>

      <H2>Περιλαμβάνεται σε</H2>
      <Prose>
        <p>
          <Link href={PAGES.miniWebsite.path} className="text-[#01FFFF] underline underline-offset-4">
            Mini Website
          </Link>{' '}
          και{' '}
          <Link href={PAGES.videoProsklitirio.path} className="text-[#01FFFF] underline underline-offset-4">
            Video Προσκλητήριο
          </Link>
          . Το Video Only δείχνει ονόματα, ημερομηνία και βίντεο — χωρίς
          μέτρηση.
        </p>
      </Prose>

      <Cta
        href={PAGES.ioanna.path}
        label="Δείτε τη μέτρηση στο demo →"
        secondary={{ href: PAGES.xaraktiristika.path, label: 'Όλα τα χαρακτηριστικά' }}
      />

      <Faq items={FAQ} />

      <RelatedLinks current="countdown" />
    </PageShell>
  );
}
