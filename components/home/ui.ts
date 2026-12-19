/* Shared class strings for the homepage sections.

   Same visual language as the adinfinity.gr homepage: #07141C ground,
   one cyan accent with dark text on it, Inter, 8px buttons, 12px cards,
   visible focus rings. Kept as plain strings so every section stays a
   server component with no styling runtime. */

export const wrap = 'mx-auto w-full max-w-[1200px] px-5 sm:px-8';

export const section = 'relative py-20 md:py-28';

export const h2 =
  'text-[clamp(1.75rem,3.4vw,2.6rem)] font-bold leading-[1.12] tracking-[-0.02em] text-white text-balance';

export const lead = 'text-lg leading-relaxed text-white/65';

const focus =
  'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01FFFF]';

export const btnPrimary = `inline-flex items-center justify-center gap-2 rounded-lg bg-[#01FFFF] px-6 py-3.5 text-base font-semibold text-[#07141C] transition-colors hover:bg-[#7ffcfc] ${focus}`;

export const btnGhost = `inline-flex items-center justify-center gap-2 rounded-lg border border-white/20 px-6 py-3.5 text-base font-semibold text-white transition-colors hover:border-[#01FFFF] hover:text-[#01FFFF] ${focus}`;

export const textLink = `text-[#01FFFF] underline decoration-[#01FFFF]/40 underline-offset-4 transition-colors hover:decoration-[#01FFFF] ${focus} rounded-sm`;

export const card = 'rounded-xl border border-white/10 bg-[#0a1b25]';

/** Anchor of the on-page quote form. */
export const QUOTE_ID = 'prosfora';
export const QUOTE_HREF = `#${QUOTE_ID}`;
