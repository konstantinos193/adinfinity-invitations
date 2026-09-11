import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import RelatedLinks from '@/components/RelatedLinks';
import Screenshot from '@/components/site/Screenshot';
import {
  Callout,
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
  abs,
  breadcrumbNodeFor,
  faqNode,
  graph,
  pageMetadata,
  serviceNode,
  webPageNode,
} from '@/lib/seo';

export const metadata = pageMetadata('paradeigmata');

/**
 * The example catalogue.
 *
 * One entry today, because one real, fully built public sample exists. The
 * shape is what a catalogue entry needs (name, style, type, features shown,
 * live URL) so more can be added as real designs are published — without
 * ever inventing a design that a visitor can't actually open.
 */
const EXAMPLES = [
  {
    name: 'Κλασικό Κομψό',
    couple: 'Ιωάννα & Αλέξανδρος',
    style: 'Κλασικό / κομψό — serif τυπογραφία, ζεστό καφέ-χρυσό φόντο',
    type: 'Mini Website',
    typeKey: 'miniWebsite' as const,
    features: ['Countdown', 'Ιστορία ζευγαριού', 'Εκκλησία & δεξίωση με χάρτες', 'Επαφές', 'IBAN με αντιγραφή', 'Φόρμα RSVP', 'Floating bar'],
    suits: 'Ζευγάρια που θέλουν όλες τις πληροφορίες σε μία σελίδα, με κλασική αισθητική και χωρίς φωτογραφίες στην πρώτη οθόνη.',
    href: PAGES.ioanna.path,
  },
];

const FAQ = [
  {
    q: 'Είναι πραγματικός γάμος το δείγμα;',
    a: 'Όχι. Η Ιωάννα και ο Αλέξανδρος είναι φανταστικό ζευγάρι, τα τηλέφωνα και ο IBAN είναι εμφανώς ψεύτικα (μηδενικά) και η ημερομηνία μετακινείται ώστε το countdown και η φόρμα RSVP να λειτουργούν πάντα. Οι απαντήσεις που στέλνετε στο demo δεν πηγαίνουν σε κανέναν πραγματικό πελάτη.',
  },
  {
    q: 'Μπορώ να συμπληρώσω τη φόρμα RSVP στο demo;',
    a: 'Ναι, και αυτό είναι το πιο χρήσιμο πράγμα που μπορείτε να δοκιμάσετε. Συμπληρώστε την όπως θα την έβλεπε ένας καλεσμένος — ονοματεπώνυμο, αριθμό ατόμων, παιδιά, διατροφικές συνήθειες — για να δείτε πόσο γρήγορα ολοκληρώνεται από κινητό.',
  },
  {
    q: 'Το δικό μου προσκλητήριο θα μοιάζει με το δείγμα;',
    a: 'Η δομή είναι ίδια, η εμφάνιση όχι. Χρώματα, γραμματοσειρές, φωτογραφίες, φόντο και ενότητες προσαρμόζονται σε κάθε παραγγελία. Το δείγμα δείχνει τι μπορεί να περιέχει ένα mini website, όχι ένα πρότυπο που αντιγράφεται.',
  },
  {
    q: 'Γιατί υπάρχει μόνο ένα παράδειγμα;',
    a: 'Επειδή δείχνουμε μόνο ό,τι μπορείτε πραγματικά να ανοίξετε. Οι προσκλήσεις πελατών είναι ιδιωτικές και δεν δημοσιεύονται ως παραδείγματα. Νέα δημόσια δείγματα προστίθενται εδώ όταν είναι έτοιμα — αν θέλετε να δείτε συγκεκριμένο στυλ ή τύπο, ζητήστε το και σας στέλνουμε link.',
  },
  {
    q: 'Υπάρχει demo για video προσκλητήριο ή για βάπτιση;',
    a: 'Οι ενότητες που διαφέρουν — video ως πρώτη οθόνη, quick action bar, πεδία για γονείς και νονούς — περιγράφονται στις αντίστοιχες σελίδες. Ζητήστε ένα ιδιωτικό link από τη φόρμα επικοινωνίας.',
  },
];

export default function ParadeigmataPage() {
  return (
    <PageShell pageKey="paradeigmata">
      <JsonLd
        data={graph(
          webPageNode('paradeigmata'),
          breadcrumbNodeFor('paradeigmata'),
          serviceNode,
          {
            '@type': 'ItemList',
            '@id': `${abs(PAGES.paradeigmata.path)}/#examples`,
            name: 'Παραδείγματα ψηφιακών προσκλητηρίων γάμου',
            itemListElement: EXAMPLES.map((ex, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: `${ex.name} — ${ex.couple}`,
              url: abs(ex.href),
            })),
          },
          faqNode(PAGES.paradeigmata.path, FAQ),
        )}
      />

      <Hero
        title="Παραδείγματα Ψηφιακών Προσκλητηρίων Γάμου"
        lead={
          <>
            <p>
              Ο πιο γρήγορος τρόπος να καταλάβετε τι είναι ένα ψηφιακό
              προσκλητήριο είναι να ανοίξετε ένα. Παρακάτω βλέπετε τι
              περιλαμβάνει κάθε δημόσιο δείγμα, σε ποιον ταιριάζει και
              στιγμιότυπα από το κινητό — και μετά το ανοίγετε ζωντανά.
            </p>
            <p>
              Δείχνουμε μόνο δείγματα που μπορείτε πραγματικά να ανοίξετε. Οι
              προσκλήσεις πελατών είναι ιδιωτικές και δεν δημοσιεύονται.
            </p>
          </>
        }
      />

      {EXAMPLES.map((ex) => (
        <article
          key={ex.name}
          className="bg-[#071218]/80 border border-[#01FFFF]/20 rounded-2xl p-6 md:p-8 mb-10"
        >
          <p className="text-[#01FFFF] text-xs tracking-widest uppercase font-medium mb-2">
            Ζωντανό demo
          </p>
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-1">
            {ex.name} <span className="text-white/40 font-normal">— {ex.couple}</span>
          </h2>
          <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-2 text-sm mt-4 mb-6">
            <div>
              <dt className="text-white/40">Στυλ</dt>
              <dd className="text-white/80">{ex.style}</dd>
            </div>
            <div>
              <dt className="text-white/40">Τύπος</dt>
              <dd className="text-white/80">
                <Link href={PAGES[ex.typeKey].path} className="text-[#01FFFF] underline underline-offset-4">
                  {ex.type}
                </Link>
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-white/40">Χαρακτηριστικά που φαίνονται</dt>
              <dd className="text-white/80">{ex.features.join(' · ')}</dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-white/40">Σε ποιους ταιριάζει</dt>
              <dd className="text-white/80">{ex.suits}</dd>
            </div>
          </dl>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <Screenshot shot="hero" />
            <Screenshot shot="story" />
            <Screenshot shot="maps" />
            <Screenshot shot="rsvp" />
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href={ex.href}
              className="inline-block bg-[#01FFFF] hover:bg-[#01FFFF]/90 text-[#07141C] font-bold py-3.5 px-8 rounded-full transition-colors"
            >
              Άνοιγμα ζωντανού demo →
            </Link>
            <Link
              href={PAGES.request.path}
              className="inline-block border-2 border-[#01FFFF]/50 text-[#01FFFF] font-bold py-3.5 px-8 rounded-full hover:border-[#01FFFF] transition-colors"
            >
              Φτιάξτε κάτι παρόμοιο
            </Link>
          </div>
        </article>
      ))}

      <H2>Τι να προσέξετε, ενότητα προς ενότητα</H2>
      <FeatureList
        items={[
          {
            term: 'Πρώτη οθόνη με ονόματα και ημερομηνία',
            desc: 'Δείτε πώς η γραμματοσειρά και το χρώμα δίνουν το ύφος — αυτά αλλάζουν σε κάθε παραγγελία.',
          },
          {
            term: 'Αντίστροφη μέτρηση',
            desc: 'Ενημερώνεται μόνη της σε κάθε επίσκεψη. Ανοίξτε το demo δύο φορές με διαφορά λίγων λεπτών για να το δείτε.',
          },
          {
            term: 'Ιστορία ζευγαριού',
            desc: 'Το κείμενο που κάνει τη σελίδα προσωπική. Στο δικό σας μπαίνει το δικό σας κείμενο, με φωτογραφίες αν θέλετε.',
          },
          {
            term: 'Εκδηλώσεις με χάρτες',
            desc: 'Τελετή και δεξίωση ως ξεχωριστές κάρτες, με ώρα, διεύθυνση και κουμπί πλοήγησης. Πατήστε το από κινητό — ανοίγει Google Maps.',
          },
          {
            term: 'Επαφές με ρόλους',
            desc: 'Κουμπάρος και κουμπάρα με κλήση σε ένα tap. Τα νούμερα στο demo είναι μηδενικά.',
          },
          {
            term: 'Λίστα γάμου με IBAN',
            desc: 'Πατήστε «Αντιγραφή» και επικολλήστε κάπου: αυτό αντικαθιστά την πληκτρολόγηση 27 χαρακτήρων από φωτογραφία.',
          },
          {
            term: 'Φόρμα RSVP',
            desc: 'Το κομμάτι που αξίζει να δοκιμάσετε ολόκληρο. Απαντήστε ως καλεσμένος για να δείτε τα πεδία και πόσο γρήγορα ολοκληρώνεται.',
          },
          {
            term: 'Floating bar',
            desc: 'Η μπάρα στο κάτω μέρος της οθόνης στο κινητό. Οδηγεί σε χάρτες, IBAN και RSVP από οπουδήποτε στη σελίδα.',
          },
        ]}
      />

      <H2>Οι τρεις τύποι προσκλητηρίου</H2>
      <Prose>
        <p>
          Το δείγμα είναι Mini Website — ο πληρέστερος από τους τρεις τύπους.
          Οι άλλοι δύο κρατούν λιγότερα και βάζουν το βίντεο στο επίκεντρο:
        </p>
      </Prose>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        {(['miniWebsite', 'videoProsklitirio', 'videoOnly'] as const).map((key) => (
          <Link
            key={key}
            href={PAGES[key].path}
            className="block bg-[#071218]/80 border border-[#01FFFF]/20 rounded-xl p-6 hover:border-[#01FFFF]/50 transition-colors"
          >
            <h3 className="text-lg font-bold mb-2 text-[#01FFFF]">
              {PAGES[key].ogHeadline}
            </h3>
            <p className="text-white/70 text-sm">{PAGES[key].blurb}</p>
          </Link>
        ))}
      </div>

      <Callout title="Δοκιμάστε το όπως θα το δουν οι καλεσμένοι σας">
        <p>
          Στείλτε το link του demo στον εαυτό σας σε Viber ή WhatsApp και
          ανοίξτε το από εκεί. Θα δείτε το preview του μηνύματος — τίτλο,
          περιγραφή, εικόνα — και μετά τη σελίδα όπως φορτώνει σε κινητό, που
          είναι η συσκευή από την οποία θα την ανοίξουν σχεδόν όλοι.
        </p>
      </Callout>

      <H2>Και για βάπτιση ή άλλη εκδήλωση;</H2>
      <Prose>
        <p>
          Η ίδια δομή προσαρμόζεται σε{' '}
          <Link href={PAGES.vaptisi.path} className="text-[#01FFFF] underline underline-offset-4">
            βάπτιση
          </Link>
          ,{' '}
          <Link href={PAGES.gamosVaptisi.path} className="text-[#01FFFF] underline underline-offset-4">
            γάμο και βάπτιση μαζί
          </Link>
          ,{' '}
          <Link href={PAGES.genethlia.path} className="text-[#01FFFF] underline underline-offset-4">
            γενέθλια
          </Link>{' '}
          και{' '}
          <Link href={PAGES.ekdiloseis.path} className="text-[#01FFFF] underline underline-offset-4">
            εκδηλώσεις
          </Link>
          . Αλλάζουν τα πεδία — όνομα παιδιού και νονών αντί για ζευγάρι,
          πρόγραμμα με ώρες αντί για τελετή και δεξίωση — αλλά το RSVP, οι
          χάρτες και το ένα link παραμένουν ίδια.
        </p>
      </Prose>

      <Cta
        href={PAGES.request.path}
        label="Φτιάξτε το δικό σας →"
        secondary={{ href: PAGES.times.path, label: 'Δείτε τι επηρεάζει την τιμή' }}
      />

      <Faq items={FAQ} />

      <RelatedLinks current="paradeigmata" />
    </PageShell>
  );
}
