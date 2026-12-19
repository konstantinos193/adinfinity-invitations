import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Check } from 'lucide-react';
import { SHOTS, SHOT_HEIGHT, SHOT_WIDTH } from '@/components/site/Screenshot';
import { PAGES } from '@/lib/seo';
import { QUOTE_HREF, btnGhost, btnPrimary, wrap } from './ui';

const FACTS = [
  { big: '24 ώρες', small: 'και είναι έτοιμο, μόλις έχουμε το υλικό' },
  { big: '50 ή 500', small: 'καλεσμένοι, η τιμή μένει ίδια' },
  { big: '1 link', small: 'σε Viber, WhatsApp, SMS ή email' },
];

/** A phone frame around one of the real demo captures. */
function Phone({ shot, priority, className }: { shot: 'hero' | 'rsvp'; priority?: boolean; className: string }) {
  const s = SHOTS[shot];
  return (
    <div className={`rounded-[2rem] border border-white/15 bg-[#050e14] p-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)] ${className}`}>
      <Image
        src={s.src}
        alt={s.alt}
        width={SHOT_WIDTH}
        height={SHOT_HEIGHT}
        sizes="(max-width: 1024px) 60vw, 290px"
        priority={priority}
        className="h-auto w-full rounded-[1.55rem]"
      />
    </div>
  );
}

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="hero-title">
      {/* One soft glow behind the phones, nothing fixed to the viewport. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-10 h-[520px] w-[520px] rounded-full bg-[#01FFFF]/[0.07] blur-[120px]"
      />

      <div className={`${wrap} relative grid items-center gap-14 pb-20 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-10 lg:pb-28 lg:pt-20`}>
        <div>
          <p className="anim-rise flex items-center gap-2.5 text-sm text-white/60">
            <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#01FFFF]" />
            Για γάμο, βάπτιση και κάθε εκδήλωση, σε όλη την Ελλάδα
          </p>

          <h1
            id="hero-title"
            className="anim-rise-1 mt-5 text-[clamp(2.4rem,5.6vw,4.25rem)] font-bold leading-[1.04] tracking-[-0.03em] text-white"
          >
            Ψηφιακά προσκλητήρια γάμου <span className="text-[#01FFFF]">με RSVP</span>
          </h1>

          <p className="anim-rise-2 mt-6 max-w-[34rem] text-lg leading-relaxed text-white/70 md:text-xl">
            Ένα link που στέλνετε σε Viber ή WhatsApp. Οι καλεσμένοι βλέπουν
            πού και πότε, απαντούν αν έρχονται και αντιγράφουν τον IBAN.
            Εσείς βλέπετε τη λίστα να γεμίζει.
          </p>

          <div className="anim-rise-3 mt-9 flex flex-col gap-3 sm:flex-row">
            <Link href={QUOTE_HREF} className={btnPrimary}>
              Ζητήστε προσφορά
              <ArrowRight aria-hidden="true" size={18} strokeWidth={2.4} />
            </Link>
            <Link href={PAGES.ioanna.path} className={btnGhost}>
              Ανοίξτε το ζωντανό demo
            </Link>
          </div>
          <p className="anim-rise-3 mt-4 text-sm text-white/50">
            Δωρεάν προσφορά, χωρίς δέσμευση. Χωρίς χρέωση ανά καλεσμένο.
          </p>

          <dl className="anim-rise-3 mt-12 grid grid-cols-3 gap-4 border-t border-white/10 pt-7 sm:gap-8">
            {FACTS.map((f) => (
              <div key={f.big}>
                <dt className="text-xl font-bold tabular-nums tracking-[-0.01em] text-white sm:text-2xl">{f.big}</dt>
                <dd className="mt-1 text-[13px] leading-snug text-white/55 sm:text-sm">{f.small}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Product preview: two real captures of the demo, plus two small
            sample cards showing what the couple gets back. */}
        <div className="anim-slide-right relative mx-auto w-full max-w-[460px] lg:max-w-none">
          <div className="relative mx-auto flex h-[520px] w-full max-w-[460px] justify-center sm:h-[600px]">
            <Phone shot="rsvp" className="absolute right-0 top-14 hidden w-[230px] rotate-[4deg] opacity-80 sm:block" />
            <Phone shot="hero" priority className="absolute left-1/2 top-0 w-[250px] -translate-x-1/2 sm:left-6 sm:w-[285px] sm:translate-x-0" />

            <div
              aria-hidden="true"
              className="absolute bottom-6 left-0 w-[250px] rounded-xl border border-white/10 bg-[#0d2230]/95 p-4 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur sm:bottom-14 sm:left-[-8px]"
            >
              <p className="flex items-center gap-2 text-xs font-medium text-[#01FFFF]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#01FFFF] text-[#07141C]">
                  <Check size={12} strokeWidth={3} />
                </span>
                Νέα απάντηση RSVP
              </p>
              <p className="mt-2 text-sm font-semibold text-white">Μαρία και Νίκος</p>
              <p className="text-sm text-white/60">Έρχονται, 2 ενήλικες και 1 παιδί</p>
            </div>

            <div
              aria-hidden="true"
              className="absolute right-0 top-0 rounded-xl border border-white/10 bg-[#0d2230]/95 px-4 py-3 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur sm:right-2"
            >
              <p className="text-xs text-white/55">Έρχονται</p>
              <p className="text-2xl font-bold tabular-nums text-white">
                86 <span className="text-sm font-medium text-white/45">από 120</span>
              </p>
            </div>
          </div>
          <p className="mt-4 text-center text-sm text-white/45">
            Στιγμιότυπα από το demo, έτσι όπως το βλέπει ο καλεσμένος στο κινητό.
          </p>
        </div>
      </div>
    </section>
  );
}
