import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import RelatedLinks from '@/components/RelatedLinks';
import { Cta, H2, Hero, PageShell, Prose } from '@/components/landing/Sections';
import {
  BRAND_URL,
  CONTACT_EMAIL,
  CONTACT_URL,
  PAGES,
  breadcrumbNodeFor,
  graph,
  localBusinessNode,
  pageMetadata,
  webPageNode,
} from '@/lib/seo';

export const metadata = pageMetadata('epikoinonia');

export default function EpikoinoniaPage() {
  return (
    <PageShell pageKey="epikoinonia">
      <JsonLd
        data={graph(
          webPageNode('epikoinonia'),
          breadcrumbNodeFor('epikoinonia'),
          localBusinessNode,
        )}
      />

      <Hero
        title="Επικοινωνία"
        lead={
          <p>
            Για προσφορά, απορίες πριν παραγγείλετε, ή υποστήριξη σε
            προσκλητήριο που ήδη έχετε. Απαντάμε στο email εντός εργάσιμης
            ημέρας.
          </p>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 mb-10">
        <div className="bg-[#071218]/80 border border-[#01FFFF]/20 rounded-xl p-6">
          <h2 className="text-lg font-bold text-[#01FFFF] mb-2">Θέλετε προσκλητήριο;</h2>
          <p className="text-white/70 mb-4">
            Η φόρμα προσφοράς είναι ο γρηγορότερος τρόπος: μας δίνει τα
            βασικά και σας απαντάμε με πρόταση και τιμή.
          </p>
          <Link
            href={PAGES.request.path}
            className="inline-block bg-[#01FFFF] hover:bg-[#01FFFF]/90 text-[#07141C] font-bold py-3 px-6 rounded-full transition-colors"
          >
            Ζητήστε προσφορά →
          </Link>
        </div>
        <div className="bg-[#071218]/80 border border-[#01FFFF]/20 rounded-xl p-6">
          <h2 className="text-lg font-bold text-[#01FFFF] mb-2">Email</h2>
          <p className="text-white/70 mb-4">
            Για ερωτήσεις, αλλαγές σε υπάρχον προσκλητήριο ή οτιδήποτε άλλο.
          </p>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-block border-2 border-[#01FFFF]/50 text-[#01FFFF] font-bold py-3 px-6 rounded-full hover:border-[#01FFFF] transition-colors"
          >
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>

      <H2>Γραφείο</H2>
      <Prose>
        <address className="not-italic">
          adinfinity Advertising Agency
          <br />
          Βασ. Πύρρου 30, Άρτα 471 32
        </address>
        <p>
          Τα προσκλητήρια σχεδιάζονται στην Άρτα και παραδίδονται online σε
          όλη την Ελλάδα — δεν χρειάζεται επίσκεψη. Αν είστε από την περιοχή
          και προτιμάτε να τα πούμε από κοντά, γράψτε μας για ραντεβού.
        </p>
        <p>
          Για τις υπόλοιπες υπηρεσίες της adinfinity (εκτυπώσεις, ιστοσελίδες,
          γραφιστική) η επικοινωνία γίνεται από το{' '}
          <a href={CONTACT_URL} className="text-[#01FFFF] underline underline-offset-4">
            adinfinity.gr
          </a>
          .
        </p>
      </Prose>

      <H2>Πριν γράψετε</H2>
      <Prose>
        <p>
          Οι πιο συχνές ερωτήσεις — χρόνος παράδοσης, αλλαγές, τι χρειάζεται
          να στείλετε, RSVP — έχουν απαντήσεις στις{' '}
          <Link href={PAGES.faq.path} className="text-[#01FFFF] underline underline-offset-4">
            συχνές ερωτήσεις
          </Link>{' '}
          και στη σελίδα{' '}
          <Link href={PAGES.posLeitourgei.path} className="text-[#01FFFF] underline underline-offset-4">
            πώς λειτουργεί
          </Link>
          . Για τα δεδομένα που συλλέγουμε, δείτε την{' '}
          <Link href={PAGES.aporrito.path} className="text-[#01FFFF] underline underline-offset-4">
            πολιτική απορρήτου
          </Link>
          .
        </p>
      </Prose>

      <Cta href={PAGES.request.path} label="Ζητήστε προσφορά →" secondary={{ href: BRAND_URL, label: 'adinfinity.gr' }} />

      <RelatedLinks current="epikoinonia" />
    </PageShell>
  );
}
