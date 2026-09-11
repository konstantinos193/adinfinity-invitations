import Link from 'next/link';
import { H2 } from '@/components/landing/Sections';
import { PAGES } from '@/lib/seo';

/**
 * The purchase questions every product page must answer without making the
 * visitor email us first: how fast, how much, can I customise it, what
 * happens after I order, how do guests get it. Same facts on all three
 * product pages, with the product-specific bits passed in.
 */
export default function ProductFacts({
  product,
  customise,
  delivery,
}: {
  /** Product name as used in copy, e.g. "Mini Website". */
  product: string;
  /** What is customisable for this product. */
  customise: string;
  /** How the guests receive it — usually "ένα link", stated plainly. */
  delivery: string;
}) {
  const rows: { q: string; a: React.ReactNode }[] = [
    {
      q: 'Πόσο γρήγορα το παραλαμβάνω;',
      a: (
        <>
          Σε λιγότερο από 24 ώρες από τη στιγμή που έχουμε όλο το υλικό.
          Πρώτα σας στέλνουμε ιδιωτικό link για έλεγχο — το τελικό link
          δίνεται μετά την έγκρισή σας.{' '}
          <Link href={PAGES.posLeitourgei.path} className="text-[#01FFFF] underline underline-offset-4">
            Η διαδικασία αναλυτικά
          </Link>
          .
        </>
      ),
    },
    {
      q: 'Πόσο κοστίζει;',
      a: (
        <>
          Η τιμή δίνεται με προσφορά, αφού δούμε τι χρειάζεστε — δεν
          υπάρχει τιμοκατάλογος και δεν υπάρχει χρέωση ανά καλεσμένο.{' '}
          <Link href={PAGES.times.path} className="text-[#01FFFF] underline underline-offset-4">
            Τι επηρεάζει την τιμή
          </Link>{' '}
          ·{' '}
          <Link href={PAGES.request.path} className="text-[#01FFFF] underline underline-offset-4">
            ζητήστε προσφορά
          </Link>
          .
        </>
      ),
    },
    {
      q: 'Μπορώ να το προσαρμόσω;',
      a: customise,
    },
    {
      q: 'Τι γίνεται μετά την παραγγελία;',
      a: (
        <>
          Σας λέμε ακριβώς τι υλικό χρειαζόμαστε, στήνουμε το {product},
          σας το δείχνουμε σε ιδιωτικό link, διορθώνουμε ό,τι ζητήσετε, και
          σας δίνουμε το τελικό link. Οι συνηθισμένες αλλαγές μετά την
          αποστολή δεν χρεώνονται.
        </>
      ),
    },
    {
      q: 'Πώς το στέλνω στους καλεσμένους;',
      a: (
        <>
          {delivery}{' '}
          <Link href={PAGES.blogApostoli.path} className="text-[#01FFFF] underline underline-offset-4">
            Οδηγός αποστολής σε Viber και WhatsApp
          </Link>
          .
        </>
      ),
    },
  ];

  return (
    <>
      <H2 id="prin-paraggeilete">Πριν παραγγείλετε</H2>
      <dl className="mb-8 divide-y divide-[#01FFFF]/10 rounded-xl border border-[#01FFFF]/15 bg-[#071218]/60">
        {rows.map(({ q, a }) => (
          <div key={q} className="p-5 grid gap-1 sm:grid-cols-[14rem_1fr] sm:gap-6">
            <dt className="font-semibold text-[#01FFFF]">{q}</dt>
            <dd className="text-white/70 leading-relaxed">{a}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}
