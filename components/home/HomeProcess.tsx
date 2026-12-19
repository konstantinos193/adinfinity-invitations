import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { PAGES } from '@/lib/seo';
import { QUOTE_HREF, btnPrimary, card, h2, section, textLink, wrap } from './ui';

const STEPS = [
  { title: 'Μας στέλνετε τα βασικά', desc: 'Ονόματα, ημερομηνία, εκκλησία και δεξίωση. Φωτογραφίες ή βίντεο αν έχετε.' },
  { title: 'Σας στέλνουμε προσφορά', desc: 'Συγκεκριμένη πρόταση και τιμή, δωρεάν και χωρίς δέσμευση.' },
  { title: 'Το ελέγχετε', desc: 'Ιδιωτικό link ελέγχου. Διορθώνουμε ό,τι χρειάζεται πριν το στείλετε.' },
  { title: 'Το στέλνετε σε όλους', desc: 'Σε λιγότερο από 24 ώρες από τη στιγμή που έχουμε όλο το υλικό.' },
];

const PROMISES = [
  'Ίδια τιμή για 50 ή 500 καλεσμένους',
  'Οι συνηθισμένες αλλαγές δεν χρεώνονται, ούτε μετά την αποστολή',
  'Προαιρετική προστασία με PIN, εκτός μηχανών αναζήτησης',
  'Σχεδιάζεται από την ομάδα μας στην Άρτα, όχι από πρότυπο',
];

export default function HomeProcess() {
  return (
    <section className={`${section} border-t border-white/[0.06]`} aria-labelledby="process-title">
      <div className={`${wrap} grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16`}>
        <div className="anim-view">
          <h2 id="process-title" className={h2}>
            Από το πρώτο μήνυμα <span className="text-[#01FFFF]">στο link σε 24 ώρες</span>
          </h2>
          <ol className="mt-10 space-y-0">
            {STEPS.map((s, i) => (
              <li key={s.title} className="relative grid grid-cols-[2.5rem_1fr] gap-4 pb-8 last:pb-0">
                {i < STEPS.length - 1 ? (
                  <span aria-hidden="true" className="absolute bottom-0 left-[1.2rem] top-11 w-px bg-white/10" />
                ) : null}
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#01FFFF]/40 text-sm font-semibold tabular-nums text-[#01FFFF]">
                  {i + 1}
                </span>
                <div className="pt-1.5">
                  <h3 className="text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-1.5 leading-relaxed text-white/60">{s.desc}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-sm text-white/55">
            Τι ακριβώς θα χρειαστούμε:{' '}
            <Link href={PAGES.posLeitourgei.path} className={textLink}>πώς λειτουργεί</Link>.
          </p>
        </div>

        <div className={`anim-view ${card} self-start p-7 md:p-9`}>
          <h3 className="text-2xl font-bold tracking-[-0.01em] text-white">Πόσο κοστίζει</h3>
          <p className="mt-4 leading-relaxed text-white/70">
            Δεν υπάρχει τιμοκατάλογος. Η τιμή εξαρτάται από τον τύπο και από
            το πόσο υλικό είναι ήδη έτοιμο. Μας λέτε τι χρειάζεστε και σας
            απαντάμε με συγκεκριμένη τιμή.
          </p>
          <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
            {PROMISES.map((p) => (
              <li key={p} className="flex gap-3 text-[15px] text-white/80">
                <Check aria-hidden="true" size={18} strokeWidth={2.6} className="mt-0.5 shrink-0 text-[#01FFFF]" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link href={QUOTE_HREF} className={btnPrimary}>
              Ζητήστε προσφορά
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2.4} />
            </Link>
            <Link href={PAGES.times.path} className={`${textLink} text-sm`}>
              Τι επηρεάζει την τιμή
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
