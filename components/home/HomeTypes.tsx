import Link from 'next/link';
import { Check, Minus } from 'lucide-react';
import { PAGES, type PageKey } from '@/lib/seo';
import { h2, lead, section, textLink, wrap } from './ui';

/* 'short' carries a soft hyphen so the long Greek word can break inside the
   narrow phone column; on wider screens it never needs to. */
const TYPES: { key: PageKey; name: string; short: string; who: string }[] = [
  { key: 'miniWebsite', name: 'Mini Website', short: 'Mini Website', who: 'Όλες οι πληροφορίες του γάμου σε ένα μέρος' },
  { key: 'videoProsklitirio', name: 'Video Προσκλητήριο', short: 'Video Προσκλη\u00ADτήριο', who: 'Δυνατό βίντεο μαζί με τα πρακτικά' },
  { key: 'videoOnly', name: 'Video Only', short: 'Video Only', who: 'Κομψή, minimal αναγγελία' },
];

type Cell = boolean | string;

/* Same facts as the comparison table on /times-psifiakou-prosklitiriou. */
const ROWS: { label: string; cells: [Cell, Cell, Cell] }[] = [
  { label: 'RSVP και dashboard', cells: [true, true, false] },
  { label: 'Χάρτες Google', cells: [true, true, false] },
  { label: 'IBAN και λίστα γάμου', cells: [true, true, false] },
  { label: 'Αντίστροφη μέτρηση', cells: [true, true, false] },
  { label: 'Ιστορία και γκαλερί', cells: [true, false, false] },
  { label: 'Video', cells: ['Μέσα στη σελίδα', 'Πρώτη οθόνη', 'Full-screen, μόνο αυτό'] },
];

function Value({ v }: { v: Cell }) {
  if (v === true) {
    return (
      <>
        <Check aria-hidden="true" size={20} strokeWidth={2.6} className="text-[#01FFFF]" />
        <span className="sr-only">Ναι</span>
      </>
    );
  }
  if (v === false) {
    return (
      <>
        <Minus aria-hidden="true" size={20} className="text-white/25" />
        <span className="sr-only">Όχι</span>
      </>
    );
  }
  return <span className="text-[13px] leading-snug text-white/75 md:text-sm">{v}</span>;
}

export default function HomeTypes() {
  return (
    <section className={`${section} border-t border-white/[0.06]`} aria-labelledby="types-title">
      <div className={wrap}>
        <div className="anim-view grid gap-6 lg:grid-cols-2 lg:items-end">
          <h2 id="types-title" className={h2}>
            Τρεις τύποι. <span className="text-[#01FFFF]">Διαλέξτε, ή το βρίσκουμε μαζί.</span>
          </h2>
          <p className={lead}>
            Αν οι καλεσμένοι χρειάζονται πληροφορίες, Mini Website. Αν έχετε
            ήδη ένα βίντεο που σας εκφράζει, Video Προσκλητήριο. Αν θέλετε μόνο
            μια όμορφη αναγγελία, Video Only.
          </p>
        </div>

        <div className="anim-view mt-12 overflow-hidden rounded-xl border border-white/10">
          <table className="w-full table-fixed border-collapse text-left">
            <caption className="sr-only">Σύγκριση των τριών τύπων ψηφιακού προσκλητηρίου</caption>
            <thead>
              <tr className="bg-[#0a1b25]">
                <td className="w-[31%] p-3 md:w-[28%] md:p-5" />
                {TYPES.map((t) => (
                  <th key={t.key} scope="col" className="px-2 py-4 align-top font-normal md:p-5">
                    <Link href={PAGES[t.key].path} className="group rounded-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01FFFF]">
                      <span className="block text-[13px] font-semibold leading-tight text-white transition-colors md:text-lg group-hover:text-[#01FFFF]">
                        {t.short}
                      </span>
                      <span className="mt-1 hidden text-sm text-white/55 md:block">{t.who}</span>
                    </Link>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ROWS.map((row) => (
                <tr key={row.label} className="border-t border-white/[0.07]">
                  <th scope="row" className="px-3 py-3.5 text-[13px] font-medium leading-snug text-white/80 md:px-5 md:py-4 md:text-[15px]">{row.label}</th>
                  {row.cells.map((c, i) => (
                    <td key={TYPES[i].key} className="px-2 py-3.5 md:px-5 md:py-4">
                      <Value v={c} />
                    </td>
                  ))}
                </tr>
              ))}
              <tr className="border-t border-white/[0.07]">
                <td className="p-3 md:p-5" />
                {TYPES.map((t) => (
                  <td key={t.key} className="px-2 py-4 md:p-5">
                    <Link href={PAGES[t.key].path} className={`${textLink} text-[13px] md:text-sm`}>
                      <span className="md:hidden">Δείτε το</span>
                      <span className="hidden md:inline">Δείτε το {t.name}</span>
                    </Link>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
