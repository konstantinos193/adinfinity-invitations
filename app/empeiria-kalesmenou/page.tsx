import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import RelatedLinks from '@/components/RelatedLinks';
import Screenshot from '@/components/site/Screenshot';
import {
  Callout,
  Cta,
  Faq,
  H2,
  Hero,
  PageShell,
  Prose,
  StepCards,
} from '@/components/landing/Sections';
import {
  PAGES,
  breadcrumbNodeFor,
  faqNode,
  graph,
  howToNode,
  pageMetadata,
  serviceNode,
  webPageNode,
} from '@/lib/seo';

export const metadata = pageMetadata('empeiria');

const JOURNEY = [
  {
    name: 'Λαμβάνει το link',
    text: 'Σε Viber, WhatsApp, Messenger, SMS ή email — ένα μήνυμα με ένα link και αυτόματο preview: τα ονόματά σας, μια γραμμή περιγραφής και εικόνα. Δεν χρειάζεται να κατεβάσει τίποτα.',
  },
  {
    name: 'Ανοίγει την πρόσκληση',
    text: 'Ένα tap, και η σελίδα φορτώνει στον browser του κινητού. Βλέπει πρώτα τα ονόματά σας, την ημερομηνία και την αντίστροφη μέτρηση. Αν έχετε PIN, του ζητείται πρώτα ο κωδικός.',
  },
  {
    name: 'Διαβάζει τις λεπτομέρειες',
    text: 'Κατεβαίνοντας βλέπει την ιστορία σας, τις φωτογραφίες και τις εκδηλώσεις: τελετή και δεξίωση, με ώρα και διεύθυνση η καθεμία.',
  },
  {
    name: 'Ανοίγει τον χάρτη',
    text: 'Πατά «Πλοήγηση» στην κάρτα της εκκλησίας ή της δεξίωσης και ανοίγει Google Maps με τη διαδρομή. Την ημέρα του γάμου το ξανακάνει από το αυτοκίνητο.',
  },
  {
    name: 'Βλέπει το βίντεο',
    text: 'Αν έχετε βάλει βίντεο, παίζει μέσα στη σελίδα. Στο video προσκλητήριο είναι το πρώτο πράγμα που βλέπει.',
  },
  {
    name: 'Απαντά στο RSVP',
    text: 'Πατά «RSVP» στη μπάρα που τον ακολουθεί, δηλώνει αν θα έρθει, το όνομά του, πόσοι ενήλικες και παιδιά, διατροφικές συνήθειες και ένα μήνυμα. Δεκαπέντε δευτερόλεπτα, χωρίς λογαριασμό.',
  },
  {
    name: 'Επιβεβαιώνει',
    text: 'Βλέπει «Σας περιμένουμε!». Η απάντησή του έχει ήδη μπει στη λίστα σας. Αν αλλάξει κάτι αργότερα — ώρα, χώρος — ανοίγει το ίδιο link και βλέπει τη νέα εκδοχή.',
  },
];

const FAQ = [
  {
    q: 'Οι μεγαλύτεροι σε ηλικία καλεσμένοι θα τα καταφέρουν;',
    a: 'Η σελίδα ανοίγει με ένα tap πάνω στο link του μηνύματος — δεν υπάρχει εγκατάσταση, εγγραφή ή κωδικός (εκτός αν εσείς βάλετε PIN). Είναι λιγότερα βήματα από το να απαντήσει κανείς σε SMS. Πολλά ζευγάρια τυπώνουν λίγα χάρτινα για τους παππούδες και στέλνουν το link σε όλους τους υπόλοιπους.',
  },
  {
    q: 'Λειτουργεί σε iPhone και Android;',
    a: 'Ναι. Είναι ιστοσελίδα, όχι εφαρμογή: ανοίγει σε Safari, Chrome, Samsung Internet ή όποιον browser έχει το κινητό, και σε tablet ή υπολογιστή.',
  },
  {
    q: 'Χρειάζεται να κατεβάσουν κάτι οι καλεσμένοι;',
    a: 'Όχι. Ούτε εφαρμογή, ούτε αρχείο. Το link ανοίγει απευθείας.',
  },
  {
    q: 'Τι βλέπει ο καλεσμένος στο preview του μηνύματος;',
    a: 'Τίτλο (συνήθως τα ονόματά σας), μια σύντομη περιγραφή και μια εικόνα. Αν η πρόσκληση προστατεύεται με PIN, το preview δείχνει μόνο «Ιδιωτική πρόσκληση» — δεν αποκαλύπτει ονόματα ή φωτογραφία.',
  },
  {
    q: 'Μπορεί ο καλεσμένος να αλλάξει την απάντησή του;',
    a: 'Μπορεί να στείλει νέα απάντηση από το ίδιο link. Και οι δύο εμφανίζονται στο dashboard σας με ημερομηνία, ώστε να κρατήσετε την τελευταία.',
  },
];

export default function EmpeiriaKalesmenouPage() {
  return (
    <PageShell pageKey="empeiria">
      <JsonLd
        data={graph(
          webPageNode('empeiria'),
          breadcrumbNodeFor('empeiria'),
          serviceNode,
          howToNode(PAGES.empeiria.path, 'Τι κάνει ο καλεσμένος από το link μέχρι το RSVP', JOURNEY),
          faqNode(PAGES.empeiria.path, FAQ),
        )}
      />

      <Hero
        title="Η εμπειρία του καλεσμένου"
        lead={
          <>
            <p>
              Οι λίστες χαρακτηριστικών λένε τι <em>έχει</em> ένα προσκλητήριο.
              Αυτή η σελίδα δείχνει τι <em>κάνει</em> ο καλεσμένος σας με αυτό:
              από τη στιγμή που φτάνει το μήνυμα μέχρι το «Ναι, θα είμαι εκεί».
            </p>
            <p>
              Σχεδόν όλοι θα το ανοίξουν από κινητό, συχνά μέσα σε ένα λεπτό
              από τη λήψη — γι’ αυτό κάθε βήμα είναι φτιαγμένο για μια οθόνη
              και έναν αντίχειρα.
            </p>
          </>
        }
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        <Screenshot shot="hero" />
        <Screenshot shot="maps" />
        <Screenshot shot="iban" />
        <Screenshot shot="rsvp" />
      </div>

      <H2>Βήμα βήμα</H2>
      <StepCards steps={JOURNEY} />

      <H2>Τι δεν χρειάζεται να κάνει</H2>
      <Prose>
        <ul className="list-disc pl-5 space-y-2">
          <li>Να κατεβάσει εφαρμογή ή να δημιουργήσει λογαριασμό.</li>
          <li>Να πληκτρολογήσει διεύθυνση σε χάρτη — είναι ήδη εκεί.</li>
          <li>Να σας τηλεφωνήσει για να πει αν έρχεται.</li>
          <li>Να αντιγράψει IBAN από φωτογραφία, χαρακτήρα χαρακτήρα.</li>
          <li>Να ψάξει το μήνυμα με τις αλλαγές — το ίδιο link έχει πάντα τη σωστή εκδοχή.</li>
        </ul>
      </Prose>

      <Callout title="Δείτε το με τα μάτια του καλεσμένου">
        <p>
          Ανοίξτε το{' '}
          <Link href={PAGES.ioanna.path} className="text-[#01FFFF] underline underline-offset-4">
            ζωντανό demo
          </Link>{' '}
          από το κινητό σας και κάντε ακριβώς αυτά τα επτά βήματα. Η φόρμα
          RSVP δέχεται απαντήσεις — συμπληρώστε την για να δείτε τι φτάνει στο
          ζευγάρι.
        </p>
      </Callout>

      <H2>Και από τη δική σας πλευρά</H2>
      <Prose>
        <p>
          Ό,τι κάνει ο καλεσμένος στο βήμα 6 εμφανίζεται αμέσως στο{' '}
          <Link href={PAGES.dashboard.path} className="text-[#01FFFF] underline underline-offset-4">
            dashboard καλεσμένων
          </Link>
          : ποιοι έρχονται, πόσοι, με παιδιά ή χωρίς, τι τρώνε, τι σας
          έγραψαν. Δεν κρατάτε λίστα σε χαρτί ούτε μεταφέρετε απαντήσεις από
          μηνύματα σε υπολογιστικό φύλλο.
        </p>
      </Prose>

      <Cta
        href={PAGES.ioanna.path}
        label="Ανοίξτε το demo →"
        secondary={{ href: PAGES.request.path, label: 'Ζητήστε το δικό σας' }}
      />

      <Faq items={FAQ} />

      <RelatedLinks current="empeiria" />
    </PageShell>
  );
}
