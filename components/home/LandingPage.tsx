import Link from 'next/link';
import {
  MapPin, Heart, Clock, Mail, Copy, Video, Users,
  Globe, Clapperboard, Play, ArrowRight, ShieldCheck, Timer, RefreshCw, MapPinned,
} from 'lucide-react';
import Screenshot from '@/components/site/Screenshot';
import { EVENT_PAGES } from '@/lib/nav';
import { CONTACT_EMAIL, PAGES, type PageKey } from '@/lib/seo';

/* ────────────────────────────────────────────────────────────────
   Homepage body. A server component: no framer-motion, no client JS.
   Entrances are CSS keyframes (globals.css), so every word and every
   link is in the initial HTML exactly as a crawler reads it.

   Section order follows the audit's homepage skeleton:
   hero → live preview → features → products → examples → events →
   how it works → pricing → trust → FAQ → guides → final CTA.
   ──────────────────────────────────────────────────────────────── */

const features: { icon: typeof Heart; title: string; desc: string; href: string }[] = [
  { icon: Heart,  title: 'RSVP Online',          desc: 'Οι καλεσμένοι απαντούν από το κινητό τους χωρίς εγγραφή — ενήλικες, παιδιά, διατροφικές ανάγκες.', href: PAGES.rsvp.path },
  { icon: MapPin, title: 'Χάρτες Google',         desc: 'Εκκλησία και δεξίωση με πλοήγηση ένα tap μακριά.', href: PAGES.xartes.path },
  { icon: Clock,  title: 'Αντίστροφη μέτρηση',   desc: 'Live countdown μέχρι την ημέρα, σε κάθε επίσκεψη.', href: PAGES.countdown.path },
  { icon: Video,  title: 'Video',                 desc: 'Ενσωματωμένο βίντεο από YouTube ή Vimeo — ή ως πρώτη οθόνη.', href: PAGES.videoProsklitirio.path },
  { icon: Copy,   title: 'IBAN & λίστα γάμου',    desc: 'Ο λογαριασμός αντιγράφεται με ένα tap, χωρίς λάθη.', href: PAGES.iban.path },
  { icon: Users,  title: 'Dashboard καλεσμένων', desc: 'Ποιοι έρχονται, πόσοι, τι τρώνε — και εξαγωγή σε Excel.', href: PAGES.dashboard.path },
];

const products: { icon: typeof Globe; pageKey: PageKey; name: string; who: string; highlights: string[]; accent: string }[] = [
  {
    icon: Globe,
    pageKey: 'miniWebsite',
    name: 'Mini Website',
    who: 'Για ζευγάρια που θέλουν όλες τις πληροφορίες του γάμου σε ένα μέρος.',
    highlights: ['Countdown', 'Ιστορία & φωτογραφίες', 'Χάρτες', 'RSVP & IBAN'],
    accent: '#01FFFF',
  },
  {
    icon: Clapperboard,
    pageKey: 'videoProsklitirio',
    name: 'Video Προσκλητήριο',
    who: 'Για ζευγάρια με δυνατό βίντεο που θέλουν και τα πρακτικά: RSVP, χάρτες, IBAN.',
    highlights: ['Video ως πρώτη οθόνη', 'Quick action bar', 'Κάρτες εκδηλώσεων', 'RSVP'],
    accent: '#01A9FF',
  },
  {
    icon: Play,
    pageKey: 'videoOnly',
    name: 'Video Only',
    who: 'Για ζευγάρια που θέλουν μια κομψή, minimal αναγγελία — μόνο το βίντεο.',
    highlights: ['Full-screen video', 'Ονόματα & ημερομηνία', 'Χωρίς φόρμες', 'Minimal'],
    accent: '#a78bfa',
  },
];

const steps = [
  { n: '01', title: 'Επιλέγετε τύπο',            desc: 'Mini Website, Video Προσκλητήριο ή Video Only — ή το συζητάμε μαζί.' },
  { n: '02', title: 'Στέλνετε τα στοιχεία',      desc: 'Ονόματα, ημερομηνία, εκκλησία, δεξίωση, φωτογραφίες ή βίντεο.' },
  { n: '03', title: 'Το ελέγχετε',               desc: 'Σας στέλνουμε ιδιωτικό link για έλεγχο και διορθώνουμε ό,τι χρειάζεται.' },
  { n: '04', title: 'Παίρνετε το link',          desc: 'Σε λιγότερο από 24 ώρες από τη στιγμή που έχουμε όλο το υλικό.' },
  { n: '05', title: 'Βλέπετε τις απαντήσεις',    desc: 'Κάθε RSVP εμφανίζεται στο dashboard σας σε πραγματικό χρόνο.' },
];

const trust = [
  { icon: Timer,      title: 'Έτοιμο σε 24 ώρες',       desc: 'Από τη στιγμή που έχουμε όλο το υλικό. Αν κάτι λείπει, σας το λέμε αμέσως.' },
  { icon: RefreshCw,  title: 'Αλλαγές χωρίς χρέωση',    desc: 'Ώρα, τοποθεσία, τηλέφωνο, όνομα — διορθώνονται όποτε χρειαστεί, πριν και μετά την αποστολή.' },
  { icon: MapPinned,  title: 'Φτιάχνεται από ανθρώπους', desc: 'Σχεδιάζεται κατά παραγγελία από την ομάδα της adinfinity στην Άρτα, όχι από πρότυπο.' },
  { icon: ShieldCheck, title: 'Ιδιωτικό αν το θέλετε',  desc: 'Προαιρετική προστασία με PIN. Οι προσκλήσεις πελατών δεν εμφανίζονται ποτέ σε αναζητήσεις.' },
];

const faq = [
  {
    q: 'Χρειάζεται εφαρμογή για να ανοίξουν οι καλεσμένοι το προσκλητήριο;',
    a: 'Όχι. Είναι ένα link που ανοίγει σε οποιονδήποτε browser, σε iPhone, Android ή υπολογιστή. Το στέλνετε σε Viber, WhatsApp, Messenger, SMS ή email.',
  },
  {
    q: 'Πόσο κοστίζει;',
    a: 'Εξαρτάται από τον τύπο και από το πόσο υλικό είναι έτοιμο. Δεν υπάρχει χρέωση ανά καλεσμένο — 50 ή 500 άτομα, ίδια τιμή. Σας δίνουμε συγκεκριμένη προσφορά αφού δούμε τι χρειάζεστε.',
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
    a: 'Ναι — βάπτιση, γάμος και βάπτιση μαζί, γενέθλια, επέτειος και εταιρικές εκδηλώσεις, με τα αντίστοιχα πεδία.',
  },
];

function HubCard({ pageKey }: { pageKey: PageKey }) {
  return (
    <li>
      <Link
        href={PAGES[pageKey].path}
        className="block h-full rounded-2xl border border-cyan-900/30 bg-[#071218]/80 p-6 hover:border-[#01FFFF] transition-colors"
      >
        <span className="block text-white font-semibold text-base mb-1.5">
          {PAGES[pageKey].navLabel}
        </span>
        <span className="block text-white/45 text-sm leading-relaxed">
          {PAGES[pageKey].blurb}
        </span>
      </Link>
    </li>
  );
}

function SectionHeading({ kicker, title, sub, id }: { kicker: string; title: React.ReactNode; sub?: string; id?: string }) {
  return (
    <div className="text-center mb-12 anim-view">
      <p className="text-[#01FFFF] text-xs tracking-widest uppercase font-medium mb-3">{kicker}</p>
      <h2 id={id} className="text-3xl md:text-4xl font-bold text-white">{title}</h2>
      {sub && <p className="text-white/40 mt-3 text-base max-w-xl mx-auto">{sub}</p>}
    </div>
  );
}

export default function LandingPage() {
  return (
    <>
      {/* Background */}
      <div className="fixed inset-0 bg-linear-to-b from-[#07141C] via-[#071a24] to-[#061218] opacity-80 pointer-events-none" />
      <div
        className="fixed inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: 'linear-gradient(to right,#01FFFF 1px,transparent 1px),linear-gradient(to bottom,#01FFFF 1px,transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div className="fixed -top-20 right-0 w-100 h-100 bg-[#01FFFF]/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="fixed top-1/2 -left-40 w-100 h-100 bg-[#01A9FF]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative z-10 flex items-center overflow-hidden">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center pt-16 pb-20 lg:py-24">
          <div>
            <p className="anim-rise">
              <span className="px-4 py-1.5 rounded-full bg-[#0A1A24] border border-[#01FFFF]/20 text-sm text-[#01FFFF] font-medium tracking-widest uppercase">
                Ένα link για όλους τους καλεσμένους
              </span>
            </p>

            <h1 className="anim-rise-1 text-4xl md:text-5xl lg:text-6xl font-bold mt-6 mb-5 leading-tight">
              Ψηφιακά Προσκλητήρια <span className="text-[#01FFFF]">Γάμου</span>
            </h1>

            <p className="anim-rise-2 text-white/60 text-lg leading-relaxed mb-8 max-w-lg">
              Το online προσκλητήριο που συγκεντρώνει RSVP, χάρτες, αντίστροφη
              μέτρηση, video και όλες τις πληροφορίες του γάμου σας — σε ένα
              link που ανοίγει στο κινητό, χωρίς εφαρμογή.
            </p>

            <div className="anim-rise-3 flex flex-col sm:flex-row gap-4">
              <Link
                href={PAGES.paradeigmata.path}
                className="bg-[#01FFFF] hover:bg-[#01FFFF]/90 text-[#07141C] font-bold py-3.5 px-8 rounded-full text-base text-center transition-colors"
              >
                Δείτε τα παραδείγματα →
              </Link>
              <Link
                href={PAGES.request.path}
                className="border-2 border-[#01FFFF] text-[#01FFFF] font-bold py-3.5 px-8 rounded-full text-base text-center hover:bg-[#01FFFF]/10 transition-colors"
              >
                Ζητήστε προσφορά
              </Link>
            </div>
            <p className="anim-rise-3 mt-4 text-sm text-white/40">
              Δείτε πώς το βλέπει ο καλεσμένος σας:{' '}
              <Link href={PAGES.ioanna.path} className="text-[#01FFFF]/80 hover:text-[#01FFFF] underline underline-offset-4">
                άνοιγμα ζωντανού demo
              </Link>
            </p>
          </div>

          {/* Real product preview: two live screenshots, not decoration. */}
          <div className="anim-slide-right relative flex justify-center gap-4 sm:gap-6">
            <div className="absolute inset-0 bg-[#01FFFF]/5 rounded-full blur-[80px]" />
            <div className="relative z-10 flex gap-4 sm:gap-6 items-start">
              <Screenshot shot="hero" priority className="w-[46%] sm:w-auto" />
              <Screenshot shot="rsvp" priority className="w-[46%] sm:w-auto mt-10" />
            </div>
          </div>
        </div>
      </section>

      {/* ── FEATURES ─────────────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4" aria-labelledby="features-heading">
        <div className="container mx-auto">
          <SectionHeading
            id="features-heading"
            kicker="Τι περιλαμβάνει"
            title={<>Όλα σε <span className="text-[#01FFFF]">ένα link</span></>}
            sub="Όχι μια φωτογραφία της χάρτινης πρόσκλησης σε μήνυμα — μια σελίδα που δουλεύει για τους καλεσμένους."
          />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {features.map(({ icon: Icon, title, desc, href }) => (
              <li key={title} className="anim-view">
                <Link
                  href={href}
                  className="block h-full bg-[#071218]/80 rounded-2xl border border-cyan-900/30 hover:border-[#01FFFF] transition-colors p-6"
                >
                  <div className="bg-linear-to-br from-[#0A1A24] to-[#0D2436] p-3.5 rounded-xl w-14 h-14 flex items-center justify-center mb-4">
                    <Icon size={20} className="text-[#01FFFF]" />
                  </div>
                  <h3 className="text-white font-semibold text-base mb-1.5">{title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-center mt-8">
            <Link href={PAGES.xaraktiristika.path} className="text-[#01FFFF]/80 hover:text-[#01FFFF] text-sm underline underline-offset-4">
              Όλα τα χαρακτηριστικά αναλυτικά →
            </Link>
          </p>
        </div>
      </section>

      {/* ── PRODUCTS ─────────────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4 border-t border-[#01FFFF]/8" aria-labelledby="products-heading">
        <div className="container mx-auto">
          <SectionHeading
            id="products-heading"
            kicker="3 τύποι προσκλητηρίου"
            title={<>Διαλέξτε τον <span className="text-[#01FFFF]">τύπο σας</span></>}
            sub="Ίδιο link, ίδια ταχύτητα — διαφορετική έμφαση: πληροφορίες, βίντεο ή minimal."
          />
          <ul className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {products.map(({ icon: Icon, pageKey, name, who, highlights, accent }) => (
              <li key={pageKey} className="anim-view">
                <Link
                  href={PAGES[pageKey].path}
                  className="flex flex-col h-full bg-[#071218]/80 rounded-2xl border border-cyan-900/30 hover:border-[#01FFFF]/60 transition-colors p-7 group"
                >
                  <div className="bg-linear-to-br from-[#0A1A24] to-[#0D2436] p-3.5 rounded-xl w-14 h-14 flex items-center justify-center mb-5">
                    <Icon size={22} style={{ color: accent }} />
                  </div>
                  <h3 className="text-white font-bold text-xl mb-2">{name}</h3>
                  <p className="text-white/50 text-sm leading-relaxed mb-5 flex-1">{who}</p>
                  <ul className="space-y-1.5">
                    {highlights.map((h) => (
                      <li key={h} className="flex items-center gap-2 text-xs text-white/60">
                        <span className="w-1 h-1 rounded-full bg-[#01FFFF]/60 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                  <span className="mt-5 text-sm text-[#01FFFF]/80 group-hover:text-[#01FFFF]">
                    Δείτε το {name} →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="text-center mt-8 text-sm text-white/45">
            Δεν ξέρετε ποιο ταιριάζει;{' '}
            <Link href={`${PAGES.times.path}#sygkrisi`} className="text-[#01FFFF]/80 hover:text-[#01FFFF] underline underline-offset-4">
              Δείτε τη σύγκριση των τριών τύπων
            </Link>
          </p>
        </div>
      </section>

      {/* ── EXAMPLES ─────────────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4 border-t border-[#01FFFF]/8" aria-labelledby="examples-heading">
        <div className="container mx-auto">
          <SectionHeading
            id="examples-heading"
            kicker="Πραγματικά παραδείγματα"
            title={<>Δείτε το <span className="text-[#01FFFF]">σε λειτουργία</span></>}
            sub="Στιγμιότυπα από το ζωντανό demo. Ανοίξτε το από το κινητό σας και συμπληρώστε τη φόρμα RSVP όπως ένας καλεσμένος."
          />
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 anim-view">
            <Screenshot shot="hero" />
            <Screenshot shot="maps" />
            <Screenshot shot="rsvp" />
            <Screenshot shot="iban" />
          </div>
          <div className="text-center mt-10 flex flex-wrap gap-4 justify-center">
            <Link
              href={PAGES.ioanna.path}
              className="inline-block bg-[#01FFFF] hover:bg-[#01FFFF]/90 text-[#07141C] font-bold py-3.5 px-8 rounded-full transition-colors"
            >
              Άνοιγμα ζωντανού demo →
            </Link>
            <Link
              href={PAGES.paradeigmata.path}
              className="inline-block border-2 border-[#01FFFF]/50 text-[#01FFFF] font-bold py-3.5 px-8 rounded-full hover:border-[#01FFFF] transition-colors"
            >
              Όλα τα παραδείγματα
            </Link>
          </div>
        </div>
      </section>

      {/* ── EVENT TYPES ──────────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4 border-t border-[#01FFFF]/8" aria-labelledby="events-heading">
        <div className="container mx-auto">
          <SectionHeading
            id="events-heading"
            kicker="Όχι μόνο για γάμο"
            title={<>Προσκλητήριο για <span className="text-[#01FFFF]">κάθε εκδήλωση</span></>}
            sub="Βάπτιση, γάμος και βάπτιση μαζί, γενέθλια, επέτειος ή εταιρική εκδήλωση — ίδιο link, ίδιο RSVP, διαφορετικά πεδία."
          />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 anim-view">
            {EVENT_PAGES.map((key) => (
              <HubCard key={key} pageKey={key} />
            ))}
          </ul>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4 border-t border-[#01FFFF]/8" aria-labelledby="how-heading">
        <div className="container mx-auto max-w-6xl">
          <SectionHeading
            id="how-heading"
            kicker="Πώς λειτουργεί"
            title={<>Απλά, γρήγορα, <span className="text-[#01FFFF]">όμορφα</span></>}
          />
          <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-2 relative anim-view">
            {steps.map(({ n, title, desc }, i) => (
              <li key={n} className="relative flex flex-col items-center text-center px-3">
                <div className="w-16 h-16 rounded-full border-2 border-[#01FFFF]/30 bg-[#071218] flex items-center justify-center mb-4 relative z-10">
                  <span className="text-[#01FFFF]/60 font-mono font-bold text-lg">{n}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:flex absolute top-8 -right-2 z-20 text-[#01FFFF]/25 items-center">
                    <ArrowRight size={16} />
                  </div>
                )}
                <h3 className="text-white font-semibold text-base mb-2">{title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
              </li>
            ))}
          </ol>
          <p className="text-center mt-10">
            <Link href={PAGES.posLeitourgei.path} className="text-[#01FFFF]/80 hover:text-[#01FFFF] text-sm underline underline-offset-4">
              Η διαδικασία αναλυτικά, και τι χρειάζεται να μας στείλετε →
            </Link>
          </p>
        </div>
      </section>

      {/* ── PRICING SUMMARY ──────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4 border-t border-[#01FFFF]/8" aria-labelledby="pricing-heading">
        <div className="container mx-auto max-w-4xl">
          <SectionHeading
            id="pricing-heading"
            kicker="Πόσο κοστίζει"
            title={<>Τιμή με προσφορά, <span className="text-[#01FFFF]">χωρίς χρέωση ανά καλεσμένο</span></>}
          />
          <div className="anim-view bg-[#071218]/80 rounded-2xl border border-cyan-900/30 p-8 md:p-10 grid gap-8 md:grid-cols-[1fr_auto] md:items-center">
            <div className="text-white/60 leading-relaxed space-y-3">
              <p>
                Δεν υπάρχει τιμοκατάλογος: η τιμή εξαρτάται από τον τύπο
                προσκλητηρίου και από το πόσο υλικό είναι ήδη έτοιμο —
                φωτογραφίες, κείμενα, βίντεο. Μας λέτε τι χρειάζεστε και σας
                απαντάμε με συγκεκριμένη πρόταση και τιμή.
              </p>
              <p>
                Ό,τι και να διαλέξετε, το κόστος είναι το ίδιο για 50 ή 500
                καλεσμένους, οι συνηθισμένες αλλαγές δεν χρεώνονται, και η
                προσφορά είναι δωρεάν και χωρίς δέσμευση.
              </p>
            </div>
            <div className="flex flex-col gap-3 md:min-w-[220px]">
              <Link
                href={PAGES.request.path}
                className="text-center bg-[#01FFFF] hover:bg-[#01FFFF]/90 text-[#07141C] font-bold py-3 px-6 rounded-full transition-colors"
              >
                Ζητήστε προσφορά
              </Link>
              <Link
                href={PAGES.times.path}
                className="text-center border-2 border-[#01FFFF]/50 text-[#01FFFF] font-bold py-3 px-6 rounded-full hover:border-[#01FFFF] transition-colors"
              >
                Τι επηρεάζει την τιμή
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── TRUST ────────────────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4 border-t border-[#01FFFF]/8" aria-labelledby="trust-heading">
        <div className="container mx-auto">
          <SectionHeading
            id="trust-heading"
            kicker="Γιατί adinfinity"
            title={<>Τι μπορείτε να <span className="text-[#01FFFF]">περιμένετε</span></>}
          />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 anim-view">
            {trust.map(({ icon: Icon, title, desc }) => (
              <li key={title} className="bg-[#071218]/80 rounded-2xl border border-cyan-900/30 p-6">
                <Icon size={22} className="text-[#01FFFF] mb-4" />
                <h3 className="text-white font-semibold text-base mb-1.5">{title}</h3>
                <p className="text-white/45 text-sm leading-relaxed">{desc}</p>
              </li>
            ))}
          </ul>
          <p className="text-center mt-8 text-sm text-white/45">
            Υποστήριξη:{' '}
            <a href={`mailto:${CONTACT_EMAIL}`} className="text-[#01FFFF]/80 hover:text-[#01FFFF]">
              {CONTACT_EMAIL}
            </a>
            <span className="mx-2 text-white/20">·</span>
            <Link href={PAGES.aporrito.path} className="text-[#01FFFF]/80 hover:text-[#01FFFF]">
              Πολιτική απορρήτου
            </Link>
          </p>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4 border-t border-[#01FFFF]/8" aria-labelledby="faq-heading">
        <div className="container mx-auto max-w-3xl">
          <SectionHeading id="faq-heading" kicker="Συχνές ερωτήσεις" title="Πριν ρωτήσετε" />
          <div className="space-y-3 anim-view">
            {faq.map(({ q, a }) => (
              <details key={q} className="group rounded-xl border border-[#01FFFF]/15 bg-[#071218]/60 p-5">
                <summary className="cursor-pointer font-semibold text-[#01FFFF] marker:content-['']">{q}</summary>
                <p className="mt-3 text-white/70 leading-relaxed">{a}</p>
              </details>
            ))}
          </div>
          <p className="text-center mt-8">
            <Link href={PAGES.faq.path} className="text-[#01FFFF]/80 hover:text-[#01FFFF] text-sm underline underline-offset-4">
              Όλες οι συχνές ερωτήσεις →
            </Link>
          </p>
        </div>
      </section>

      {/* ── GUIDES ───────────────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4 border-t border-[#01FFFF]/8" aria-labelledby="guides-heading">
        <div className="container mx-auto">
          <SectionHeading
            id="guides-heading"
            kicker="Πριν αποφασίσετε"
            title={<>Οδηγοί και <span className="text-[#01FFFF]">απαντήσεις</span></>}
            sub="Τι περιλαμβάνει, πώς συγκρίνεται με το χάρτινο, τι να γράψετε και πότε να το στείλετε."
          />
          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 anim-view">
            {(['psifiakes', 'ilektroniko', 'empeiria', 'blogKeimeno', 'blogPote', 'blogApostoli', 'arta', 'blog'] as PageKey[]).map((key) => (
              <HubCard key={key} pageKey={key} />
            ))}
          </ul>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────── */}
      <section className="relative z-10 py-20 px-4">
        <div className="container mx-auto">
          <div className="anim-view relative rounded-3xl overflow-hidden">
            <div className="absolute inset-0 bg-linear-to-br from-[#0A2530] via-[#071218] to-[#071218]" />
            <div className="absolute inset-0 bg-linear-to-r from-[#01FFFF]/8 via-transparent to-[#01A9FF]/6" />
            <div
              className="absolute inset-0 opacity-[0.04]"
              style={{
                backgroundImage: 'linear-gradient(to right,#01FFFF 1px,transparent 1px),linear-gradient(to bottom,#01FFFF 1px,transparent 1px)',
                backgroundSize: '30px 30px',
              }}
            />
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center px-8 md:px-16 py-14 md:py-16">
              <div>
                <p className="text-[#01FFFF] text-xs tracking-widest uppercase font-medium mb-4">Έτοιμοι;</p>
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Φτιάξτε το δικό σας<br />
                  <span className="text-[#01FFFF]">ψηφιακό προσκλητήριο</span>
                </h2>
                <p className="text-white/45 text-base leading-relaxed">
                  Στείλτε μας τα βασικά — ονόματα, ημερομηνία, τύπο — και σας
                  απαντάμε με πρόταση και τιμή. Από τη στιγμή που θα έχουμε όλο
                  το υλικό, το link είναι έτοιμο σε λιγότερο από 24 ώρες.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row gap-4 lg:justify-end">
                <Link
                  href={PAGES.request.path}
                  className="inline-flex items-center justify-center gap-2 bg-[#01FFFF] hover:bg-[#01FFFF]/90 text-[#07141C] font-bold px-8 py-4 rounded-full text-base transition-colors"
                >
                  <Mail size={17} /> Ζητήστε προσφορά
                </Link>
                <Link
                  href={PAGES.ioanna.path}
                  className="inline-flex items-center justify-center gap-2 border-2 border-[#01FFFF]/40 text-[#01FFFF] font-bold px-8 py-4 rounded-full text-base hover:border-[#01FFFF] hover:bg-[#01FFFF]/8 transition-all"
                >
                  Δείτε το demo →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
