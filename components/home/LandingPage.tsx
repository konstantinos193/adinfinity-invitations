import HomeDashboard from './HomeDashboard';
import HomeExplore from './HomeExplore';
import HomeFAQ from './HomeFAQ';
import HomeGuest from './HomeGuest';
import HomeHero from './HomeHero';
import HomeProcess from './HomeProcess';
import HomeQuote from './HomeQuote';
import HomeTypes from './HomeTypes';

/* ────────────────────────────────────────────────────────────────
   Homepage body. Server components only; the one client leaf is the
   quote form. Entrances are CSS keyframes (globals.css), so every word
   and every link is in the initial HTML exactly as a crawler reads it.

   Order follows the visitor's questions, and ends in the form itself
   rather than a link to /request:
   what is it → what the guest sees → what the couple sees → which type →
   how and how much → FAQ → quote form → other events and guides.
   ──────────────────────────────────────────────────────────────── */

export default function LandingPage() {
  return (
    <>
      <HomeHero />
      <HomeGuest />
      <HomeDashboard />
      <HomeTypes />
      <HomeProcess />
      <HomeFAQ />
      <HomeQuote />
      <HomeExplore />
    </>
  );
}
