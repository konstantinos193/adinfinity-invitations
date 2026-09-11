import { OG_CONTENT_TYPE, OG_SIZE, renderOgImage } from '@/lib/og';
import { PAGES } from '@/lib/seo';

export const alt = 'adinfinity Invitations — Ψηφιακά Προσκλητήρια Γάμου με RSVP';
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;

// The share card shows the actual invitation (live demo, mobile) next to the
// headline — wedding links get forwarded a lot, and a screenshot of the
// product converts better than a logo on a gradient.
export default function Image() {
  return renderOgImage(
    PAGES.home.ogHeadline,
    PAGES.home.ogSub,
    'images/psifiako-prosklitirio-gamou-kiniti-hero.png',
  );
}
