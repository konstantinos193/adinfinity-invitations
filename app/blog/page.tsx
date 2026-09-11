import Link from 'next/link';
import JsonLd from '@/components/JsonLd';
import RelatedLinks from '@/components/RelatedLinks';
import { Cta, H2, Hero, PageShell, Prose } from '@/components/landing/Sections';
import { BLOG_PAGES } from '@/lib/nav';
import {
  PAGES,
  abs,
  breadcrumbNodeFor,
  graph,
  pageMetadata,
  webPageNode,
} from '@/lib/seo';

export const metadata = pageMetadata('blog');

/**
 * The guides hub. Deliberately small: everything here is about planning,
 * writing and sending a digital wedding invitation. Category education,
 * cost, and digital-vs-printed live on their own landing pages and are
 * linked from here rather than duplicated.
 */
export default function BlogIndexPage() {
  return (
    <PageShell pageKey="blog">
      <JsonLd
        data={graph(
          webPageNode('blog'),
          breadcrumbNodeFor('blog'),
          {
            '@type': 'ItemList',
            '@id': `${abs(PAGES.blog.path)}/#guides`,
            itemListElement: BLOG_PAGES.map((key, i) => ({
              '@type': 'ListItem',
              position: i + 1,
              name: PAGES[key].title,
              url: abs(PAGES[key].path),
            })),
          },
        )}
      />

      <Hero
        title="Οδηγοί για ψηφιακά προσκλητήρια γάμου"
        lead={
          <p>
            Πρακτικές απαντήσεις στα ερωτήματα που έχει ένα ζευγάρι λίγο πριν
            στείλει το προσκλητήριο: τι να γράψει, πώς να γράψει την ιστορία
            του, πότε να το στείλει και πώς. Γραμμένα με βάση αυτό που
            βλέπουμε να δουλεύει στα προσκλητήρια που φτιάχνουμε.
          </p>
        }
      />

      <ul className="space-y-4 mb-12">
        {BLOG_PAGES.map((key) => (
          <li key={key}>
            <Link
              href={PAGES[key].path}
              className="block bg-[#071218]/80 border border-[#01FFFF]/20 rounded-xl p-6 hover:border-[#01FFFF]/50 transition-colors"
            >
              <h2 className="text-xl font-bold text-[#01FFFF] mb-2">{PAGES[key].title}</h2>
              <p className="text-white/70 leading-relaxed">{PAGES[key].description}</p>
              <span className="inline-block mt-3 text-sm text-white/50">
                Ενημερώθηκε {new Date(PAGES[key].lastModified).toLocaleDateString('el-GR', { day: 'numeric', month: 'long', year: 'numeric' })}
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <H2>Τα βασικά, σε δικές τους σελίδες</H2>
      <Prose>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <Link href={PAGES.psifiakes.path} className="text-[#01FFFF] underline underline-offset-4">
              Τι είναι η ψηφιακή πρόσκληση γάμου και πώς λειτουργεί
            </Link>
          </li>
          <li>
            <Link href={PAGES.ilektroniko.path} className="text-[#01FFFF] underline underline-offset-4">
              Ηλεκτρονικό ή χάρτινο προσκλητήριο; Ειλικρινής σύγκριση
            </Link>
          </li>
          <li>
            <Link href={PAGES.times.path} className="text-[#01FFFF] underline underline-offset-4">
              Πόσο κοστίζει ένα ψηφιακό προσκλητήριο
            </Link>
          </li>
          <li>
            <Link href={PAGES.rsvp.path} className="text-[#01FFFF] underline underline-offset-4">
              Τι σημαίνει RSVP και πώς λειτουργεί
            </Link>
          </li>
        </ul>
      </Prose>

      <Cta
        href={PAGES.paradeigmata.path}
        label="Δείτε τα παραδείγματα →"
        secondary={{ href: PAGES.request.path, label: 'Ζητήστε προσφορά' }}
      />

      <RelatedLinks current="blog" />
    </PageShell>
  );
}
