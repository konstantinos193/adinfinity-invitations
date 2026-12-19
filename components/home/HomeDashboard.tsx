import Link from 'next/link';
import { Check, Download } from 'lucide-react';
import { PAGES } from '@/lib/seo';
import { card, h2, lead, section, textLink, wrap } from './ui';

const POINTS = [
  'Ποιος έρχεται και ποιος όχι, με ενήλικες και παιδιά χωριστά',
  'Διατροφικές ανάγκες και αλλεργίες, έτοιμες για το catering',
  'Τα μηνύματα που σας αφήνουν οι καλεσμένοι',
  'Εξαγωγή σε Excel για τη λίστα και τα τραπέζια',
];

const STATS = [
  { label: 'Έρχονται', value: 86, accent: true },
  { label: 'Δεν έρχονται', value: 9 },
  { label: 'Παιδιά', value: 14 },
  { label: 'Ειδική διατροφή', value: 7 },
];

const REPLIES: { name: string; yes: boolean; who: string; note?: string }[] = [
  { name: 'Μαρία και Νίκος', yes: true, who: '2 ενήλικες, 1 παιδί', note: 'Χορτοφαγικό μενού' },
  { name: 'Γιώργος Παπαδόπουλος', yes: true, who: '1 ενήλικας', note: 'Αλλεργία σε ξηρούς καρπούς' },
  { name: 'Ελένη Σταύρου', yes: false, who: 'Δεν έρχεται', note: 'Θα λείπουμε, να ζήσετε!' },
  { name: 'Οικογένεια Αθανασίου', yes: true, who: '2 ενήλικες, 2 παιδιά' },
];

/** The couple's side. The panel is a drawing of the real dashboard
 *  with sample data, so it is labelled as such. */
export default function HomeDashboard() {
  return (
    <section className={section} aria-labelledby="dash-title">
      <div className={`${wrap} grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16`}>
        <div className="anim-view">
          <h2 id="dash-title" className={h2}>
            Εσείς βλέπετε ποιος έρχεται, <span className="text-[#01FFFF]">τη στιγμή που απαντά</span>
          </h2>
          <p className={`${lead} mt-5`}>
            Τέλος τα τηλέφωνα και τα χαρτάκια. Κάθε απάντηση μπαίνει σε ένα
            δικό σας dashboard, και ο αριθμός για το κέντρο είναι πάντα
            ενημερωμένος.
          </p>
          <ul className="mt-8 space-y-3.5">
            {POINTS.map((p) => (
              <li key={p} className="flex gap-3 text-white/80">
                <Check aria-hidden="true" size={20} strokeWidth={2.4} className="mt-0.5 shrink-0 text-[#01FFFF]" />
                <span>{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-8 text-sm text-white/55">
            Περισσότερα για το{' '}
            <Link href={PAGES.dashboard.path} className={textLink}>dashboard καλεσμένων</Link>{' '}
            και το{' '}
            <Link href={PAGES.rsvp.path} className={textLink}>RSVP στο προσκλητήριο</Link>.
          </p>
        </div>

        <figure className="anim-view">
          <div className={`${card} overflow-hidden shadow-[0_40px_90px_-30px_rgba(0,0,0,0.9)]`}>
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div>
                <p className="font-semibold text-white">Ιωάννα και Αλέξανδρος</p>
                <p className="text-sm tabular-nums text-white/50">Γάμος 12/6/2027</p>
              </div>
              <span className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3 py-1.5 text-sm text-white/75">
                <Download aria-hidden="true" size={15} /> Excel
              </span>
            </div>

            <dl className="grid grid-cols-2 gap-px bg-white/10 sm:grid-cols-4">
              {STATS.map((s) => (
                <div key={s.label} className="bg-[#0a1b25] px-5 py-4">
                  <dt className="text-xs text-white/50">{s.label}</dt>
                  <dd className={`mt-1 text-3xl font-bold tabular-nums ${s.accent ? 'text-[#01FFFF]' : 'text-white'}`}>{s.value}</dd>
                </div>
              ))}
            </dl>

            <div className="border-t border-white/10 px-5 py-4">
              <div className="flex justify-between text-sm text-white/60">
                <span>Απάντησαν</span>
                <span className="tabular-nums">95 από 120</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[79%] rounded-full bg-[#01FFFF]" />
              </div>
            </div>

            <ul className="divide-y divide-white/[0.07] border-t border-white/10">
              {REPLIES.map((r) => (
                <li key={r.name} className="flex items-start justify-between gap-4 px-5 py-3.5">
                  <div className="min-w-0">
                    <p className="truncate text-[15px] font-medium text-white">{r.name}</p>
                    {r.note ? <p className="truncate text-sm text-white/45">{r.note}</p> : null}
                  </div>
                  <span
                    className={`shrink-0 rounded-md px-2 py-1 text-xs font-medium ${
                      r.yes ? 'bg-[#01FFFF]/12 text-[#01FFFF]' : 'bg-white/[0.06] text-white/55'
                    }`}
                  >
                    {r.who}
                  </span>
                </li>
              ))}
            </ul>
          </div>
          <figcaption className="mt-3 text-center text-sm text-white/45">
            Το dashboard με δοκιμαστικά στοιχεία.
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
