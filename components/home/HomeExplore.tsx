import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { EVENT_PAGES } from '@/lib/nav';
import { PAGES, type PageKey } from '@/lib/seo';
import { h2, section, wrap } from './ui';

const GUIDES: PageKey[] = ['psifiakes', 'ilektroniko', 'empeiria', 'blogKeimeno', 'blogPote', 'blogApostoli', 'arta', 'blog'];

function LinkList({ keys }: { keys: PageKey[] }) {
  return (
    <ul className="divide-y divide-white/[0.07] border-y border-white/[0.07]">
      {keys.map((key) => (
        <li key={key}>
          <Link
            href={PAGES[key].path}
            className="group flex items-start justify-between gap-4 py-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01FFFF]"
          >
            <span>
              <span className="block font-medium text-white transition-colors group-hover:text-[#01FFFF]">
                {PAGES[key].navLabel}
              </span>
              <span className="mt-0.5 block text-sm text-white/50">{PAGES[key].blurb}</span>
            </span>
            <ArrowUpRight
              aria-hidden="true"
              size={18}
              className="mt-1 shrink-0 text-white/30 transition-colors group-hover:text-[#01FFFF]"
            />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function HomeExplore() {
  return (
    <section className={`${section} border-t border-white/[0.06]`} aria-label="Εκδηλώσεις και οδηγοί">
      <div className={`${wrap} grid gap-16 lg:grid-cols-2`}>
        <div className="anim-view">
          <h2 className={h2}>
            Όχι μόνο για <span className="text-[#01FFFF]">γάμο</span>
          </h2>
          <p className="mt-4 mb-8 text-white/60">
            Ίδιο link, ίδιο RSVP, με τα πεδία που χρειάζεται κάθε εκδήλωση.
          </p>
          <LinkList keys={EVENT_PAGES} />
        </div>
        <div className="anim-view">
          <h2 className={h2}>
            Πριν <span className="text-[#01FFFF]">αποφασίσετε</span>
          </h2>
          <p className="mt-4 mb-8 text-white/60">
            Τι περιλαμβάνει, πώς συγκρίνεται με το χάρτινο, τι να γράψετε και πότε να το στείλετε.
          </p>
          <LinkList keys={GUIDES} />
        </div>
      </div>
    </section>
  );
}
