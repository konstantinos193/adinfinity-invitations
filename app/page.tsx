import JsonLd from '@/components/JsonLd';
import LandingPage from '@/components/home/LandingPage';
import SiteFooter from '@/components/site/SiteFooter';
import SiteHeader from '@/components/site/SiteHeader';
import { graph, pageMetadata, serviceNode, webPageNode } from '@/lib/seo';

/**
 * Homepage — the category page for "ψηφιακά προσκλητήρια γάμου".
 *
 * Entirely server-rendered: no framer-motion, no client bundle beyond
 * Next's own. Deep explanations live on the product, feature and guide
 * pages; this page's job is to be clear, show the product, and link to
 * everything.
 */
export const metadata = pageMetadata('home');

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#07141C] text-white overflow-x-hidden">
      {/* Organization and WebSite nodes come from the root layout. */}
      <JsonLd data={graph(webPageNode('home', false), serviceNode)} />
      <SiteHeader />
      <LandingPage />
      <SiteFooter />
    </div>
  );
}
