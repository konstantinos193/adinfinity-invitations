import Image from 'next/image';
import Link from 'next/link';
import { SHOTS, SHOT_HEIGHT, SHOT_WIDTH, type ShotKey } from '@/components/site/Screenshot';
import { PAGES, type PageKey } from '@/lib/seo';
import { h2, lead, section, textLink, wrap } from './ui';

const STEPS: { shot: ShotKey; title: string; desc: string }[] = [
  {
    shot: 'hero',
    title: 'Ανοίγει το link',
    desc: 'Από Viber, WhatsApp ή SMS, σε οποιοδήποτε κινητό. Ονόματα, ημερομηνία και αντίστροφη μέτρηση στην πρώτη οθόνη.',
  },
  {
    shot: 'maps',
    title: 'Βλέπει πού και πότε',
    desc: 'Τελετή και δεξίωση με ώρα, διεύθυνση και πλοήγηση Google Maps με ένα tap.',
  },
  {
    shot: 'rsvp',
    title: 'Απαντά σε ένα λεπτό',
    desc: 'Αν έρχεται, πόσοι ενήλικες και παιδιά, διατροφικές ανάγκες. Χωρίς εγγραφή.',
  },
  {
    shot: 'iban',
    title: 'Αντιγράφει τον IBAN',
    desc: 'Ο λογαριασμός περνά στο πρόχειρο με ένα tap, χωρίς λάθη στην πληκτρολόγηση.',
  },
];

const FEATURE_LINKS: { key: PageKey; label: string }[] = [
  { key: 'rsvp', label: 'RSVP online' },
  { key: 'xartes', label: 'Χάρτες Google' },
  { key: 'countdown', label: 'Αντίστροφη μέτρηση' },
  { key: 'videoProsklitirio', label: 'Video' },
  { key: 'iban', label: 'IBAN και λίστα γάμου' },
  { key: 'dashboard', label: 'Dashboard καλεσμένων' },
];

export default function HomeGuest() {
  return (
    <section className={`${section} border-t border-white/[0.06]`} aria-labelledby="guest-title">
      <div className={wrap}>
        <div className="anim-view grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 id="guest-title" className={h2}>
            Τι βλέπει ο καλεσμένος σας, <span className="text-[#01FFFF]">σε τέσσερα βήματα</span>
          </h2>
          <p className={lead}>
            Όχι μια φωτογραφία της χάρτινης πρόσκλησης σε μήνυμα. Μια σελίδα
            που απαντά σε όσα θα σας ρωτούσαν στο τηλέφωνο, και μαζεύει τις
            απαντήσεις για εσάς.
          </p>
        </div>

        {/* Four columns on desktop; a swipeable row on phones. */}
        <ol className="anim-view -mx-5 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-4 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
          {STEPS.map((step, i) => {
            const s = SHOTS[step.shot];
            return (
              <li key={step.shot} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-auto">
                <div className="overflow-hidden rounded-xl border border-white/10 bg-[#050e14] p-1.5">
                  <Image
                    src={s.src}
                    alt={s.alt}
                    width={SHOT_WIDTH}
                    height={SHOT_HEIGHT}
                    sizes="(max-width: 640px) 72vw, (max-width: 1024px) 44vw, 270px"
                    className="h-auto w-full rounded-lg"
                  />
                </div>
                <p className="mt-5 flex items-baseline gap-3">
                  <span className="font-semibold tabular-nums text-[#01FFFF]">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-lg font-semibold text-white">{step.title}</span>
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-white/60">{step.desc}</p>
              </li>
            );
          })}
        </ol>

        <div className="anim-view mt-12 flex flex-col gap-5 border-t border-white/10 pt-8 lg:flex-row lg:items-center lg:justify-between">
          <p className="text-white/70">
            Δοκιμάστε το όπως ένας καλεσμένος:{' '}
            <Link href={PAGES.ioanna.path} className={textLink}>
              ανοίξτε το demo στο κινητό σας
            </Link>{' '}
            και συμπληρώστε το RSVP.
          </p>
          <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Χαρακτηριστικά">
            {FEATURE_LINKS.map((f) => (
              <li key={f.key}>
                <Link href={PAGES[f.key].path} className="rounded-sm text-white/55 transition-colors hover:text-[#01FFFF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01FFFF]">
                  {f.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={PAGES.xaraktiristika.path} className={textLink}>
                Όλα τα χαρακτηριστικά
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
