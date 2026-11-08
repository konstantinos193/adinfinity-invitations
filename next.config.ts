import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'standalone',
  async redirects() {
    return [
      // Protocol + www normalisation is handled by proxy.ts at the edge.
      //
      // URL consolidation after the Sept 2026 information-architecture
      // change. Both old URLs were in the sitemap and may be indexed, so
      // they are permanent redirects rather than 404s.
      {
        source: '/demo',
        destination: '/paradeigmata',
        permanent: true,
      },
      {
        // The public sample lives under the examples hub so its URL says
        // "marketing sample", not "customer invitation". This rule is
        // matched before the /[slug] dynamic route.
        source: '/ioanna-alexandros',
        destination: '/paradeigmata/ioanna-alexandros',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
