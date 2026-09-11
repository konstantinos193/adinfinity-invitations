import Link from 'next/link';
import type { Crumb } from '@/lib/seo';

/**
 * Visible breadcrumb trail. Renders the exact array that also feeds
 * `breadcrumbNode`, so the BreadcrumbList structured data always describes
 * markup the user can see — Google requires that for the rich result.
 */
export default function Breadcrumbs({ trail }: { trail: Crumb[] }) {
  if (trail.length < 2) return null;

  return (
    <nav aria-label="Breadcrumb" className="mb-6 text-sm text-white/45">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {trail.map((crumb, i) => {
          const last = i === trail.length - 1;
          return (
            <li key={crumb.path} className="flex items-center gap-x-2">
              {last ? (
                <span aria-current="page" className="text-white/70">
                  {crumb.name}
                </span>
              ) : (
                <>
                  <Link
                    href={crumb.path}
                    className="hover:text-[#01FFFF] transition-colors"
                  >
                    {crumb.name}
                  </Link>
                  <span aria-hidden="true" className="text-white/25">
                    /
                  </span>
                </>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
