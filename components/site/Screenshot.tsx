import Image from 'next/image';

/**
 * First-party product screenshot with a functional caption.
 *
 * The files in /public/images are real captures of the live demo at an
 * iPhone viewport (390×664 CSS px). `next/image` serves them as AVIF/WebP
 * with explicit dimensions, so they add no layout shift. Alt text describes
 * what the screenshot shows, never a keyword list.
 */
export const SHOTS = {
  hero: {
    src: '/images/psifiako-prosklitirio-gamou-kiniti-hero.png',
    alt: 'Πρώτη οθόνη ψηφιακού προσκλητηρίου γάμου σε κινητό: ονόματα ζευγαριού, ημερομηνία και αντίστροφη μέτρηση',
    caption: 'Ονόματα, ημερομηνία και countdown στην πρώτη οθόνη — τα κουμπιά RSVP και IBAN ακολουθούν τον καλεσμένο.',
  },
  rsvp: {
    src: '/images/prosklitirio-gamou-forma-rsvp-kinito.png',
    alt: 'Φόρμα RSVP ψηφιακού προσκλητηρίου γάμου σε κινητό με τα πεδία «Θα παραστείτε», ονοματεπώνυμο και αριθμό ενηλίκων',
    caption: 'Οι καλεσμένοι απαντούν από το κινητό τους χωρίς εφαρμογή ή εγγραφή.',
  },
  maps: {
    src: '/images/prosklitirio-gamou-xartes-ekklisia-dexiosi.png',
    alt: 'Ενότητα εκδηλώσεων ψηφιακού προσκλητηρίου με κάρτα γαμήλιας τελετής, ώρα και διεύθυνση εκκλησίας',
    caption: 'Τελετή και δεξίωση ως ξεχωριστές κάρτες με ώρα, διεύθυνση και πλοήγηση Google Maps.',
  },
  iban: {
    src: '/images/prosklitirio-gamou-iban-lista-doron.png',
    alt: 'Ενότητα λίστας γάμου ψηφιακού προσκλητηρίου με IBAN και κουμπί αντιγραφής',
    caption: 'Ο IBAN αντιγράφεται με ένα tap — χωρίς λάθη στην πληκτρολόγηση.',
  },
  story: {
    src: '/images/prosklitirio-gamou-istoria-zevgariou.png',
    alt: 'Ενότητα «Πώς γνωριστήκαμε» με την ιστορία του ζευγαριού σε ψηφιακό προσκλητήριο',
    caption: 'Η ιστορία του ζευγαριού — το κείμενο που κάνει τη σελίδα δική σας.',
  },
} as const;

export type ShotKey = keyof typeof SHOTS;

export const SHOT_WIDTH = 390;
export const SHOT_HEIGHT = 664;

export default function Screenshot({
  shot,
  priority = false,
  className = '',
}: {
  shot: ShotKey;
  priority?: boolean;
  className?: string;
}) {
  const s = SHOTS[shot];
  return (
    <figure className={`flex flex-col items-center ${className}`}>
      <div className="w-full max-w-[260px] rounded-[1.6rem] border border-white/10 bg-[#071218] p-2 shadow-2xl shadow-black/50">
        <Image
          src={s.src}
          alt={s.alt}
          width={SHOT_WIDTH}
          height={SHOT_HEIGHT}
          sizes="(max-width: 640px) 70vw, 260px"
          priority={priority}
          className="w-full h-auto rounded-[1.2rem]"
        />
      </div>
      <figcaption className="mt-3 text-center text-sm text-white/50 max-w-[260px] leading-relaxed">
        {s.caption}
      </figcaption>
    </figure>
  );
}
