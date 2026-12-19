import Link from 'next/link';
import { Plus } from 'lucide-react';
import { PAGES } from '@/lib/seo';
import { h2, section, textLink, wrap } from './ui';

const FAQ = [
  {
    q: 'Χρειάζεται εφαρμογή για να ανοίξουν οι καλεσμένοι το προσκλητήριο;',
    a: 'Όχι. Είναι ένα link που ανοίγει σε οποιονδήποτε browser, σε iPhone, Android ή υπολογιστή. Το στέλνετε σε Viber, WhatsApp, Messenger, SMS ή email.',
  },
  {
    q: 'Πόσο κοστίζει;',
    a: 'Εξαρτάται από τον τύπο και από το πόσο υλικό είναι έτοιμο. Δεν υπάρχει χρέωση ανά καλεσμένο: 50 ή 500 άτομα, ίδια τιμή. Σας δίνουμε συγκεκριμένη προσφορά αφού δούμε τι χρειάζεστε.',
  },
  {
    q: 'Μπορώ να αλλάξω κάτι αφού το έχω στείλει;',
    a: 'Ναι, και όλοι βλέπουν την αλλαγή αμέσως, γιατί ανοίγουν το ίδιο link. Οι συνηθισμένες αλλαγές δεν χρεώνονται.',
  },
  {
    q: 'Πού βλέπω ποιοι θα έρθουν;',
    a: 'Σε ένα dashboard: παρουσία, αριθμός ενηλίκων και παιδιών, διατροφικές συνήθειες, αλλεργίες και μηνύματα. Η λίστα εξάγεται σε Excel για τον κατάλογο τραπεζιών.',
  },
  {
    q: 'Λειτουργεί και για βάπτιση ή άλλη εκδήλωση;',
    a: 'Ναι. Βάπτιση, γάμος και βάπτιση μαζί, γενέθλια, επέτειος και εταιρικές εκδηλώσεις, με τα αντίστοιχα πεδία.',
  },
  {
    q: 'Φτιάχνετε προσκλητήρια μόνο για την Άρτα;',
    a: 'Όχι, για όλη την Ελλάδα και για καλεσμένους στο εξωτερικό. Όλα γίνονται online: μας στέλνετε το υλικό, σας στέλνουμε το link.',
  },
];

export default function HomeFAQ() {
  return (
    <section className={`${section} border-t border-white/[0.06]`} aria-labelledby="faq-title">
      <div className={`${wrap} grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16`}>
        <div className="anim-view">
          <h2 id="faq-title" className={h2}>Συχνές ερωτήσεις</h2>
          <p className="mt-4 text-white/60">
            Δεν βρίσκετε την απάντηση;{' '}
            <Link href={PAGES.faq.path} className={textLink}>Όλες οι ερωτήσεις</Link>, ή γράψτε
            μας στη φόρμα παρακάτω.
          </p>
        </div>
        <div className="anim-view divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {FAQ.map(({ q, a }) => (
            <details key={q} className="group">
              <summary className="flex cursor-pointer list-none items-start justify-between gap-6 py-5 text-left text-[17px] font-semibold text-white transition-colors hover:text-[#01FFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01FFFF] [&::-webkit-details-marker]:hidden">
                {q}
                <Plus
                  aria-hidden="true"
                  size={20}
                  className="mt-1 shrink-0 text-[#01FFFF] transition-transform group-open:rotate-45"
                />
              </summary>
              <p className="-mt-1 pb-6 pr-10 leading-relaxed text-white/65">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
