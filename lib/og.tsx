import { ImageResponse } from 'next/og';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_CONTENT_TYPE = 'image/png';

/**
 * Shared 1200×630 OG card renderer.
 *
 * DejaVu Sans (bundled in public/fonts) has full Greek glyph coverage, which
 * the default OG font lacks. These routes are statically prerendered at build
 * time, so reading the font from disk here bakes it into the output PNG.
 *
 * Pass `screenshot` (a file under public/images) to render the card with the
 * actual product beside the headline — a shared wedding link should show the
 * invitation, not a logo on a gradient.
 *
 * Satori renders via flexbox only — no CSS grid.
 */
export async function renderOgImage(
  headline: string,
  sub: string,
  screenshot?: string,
) {
  const font = await readFile(
    join(process.cwd(), 'public/fonts/DejaVuSans-Bold.ttf'),
  );
  const shot = screenshot
    ? `data:image/png;base64,${(
        await readFile(join(process.cwd(), 'public', screenshot))
      ).toString('base64')}`
    : null;

  const text = (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: shot ? 'flex-start' : 'center',
        justifyContent: 'center',
        textAlign: shot ? 'left' : 'center',
        flex: 1,
      }}
    >
      <div
        style={{
          display: 'flex',
          fontSize: 30,
          letterSpacing: 10,
          color: '#b8960c',
          textTransform: 'uppercase',
        }}
      >
        adinfinity
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: shot ? 60 : headline.length > 26 ? 62 : 78,
          marginTop: 28,
          lineHeight: 1.12,
          maxWidth: shot ? 640 : 1000,
        }}
      >
        {headline}
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: 30,
          marginTop: 30,
          color: '#cdd6dc',
          maxWidth: shot ? 620 : 920,
          lineHeight: 1.3,
        }}
      >
        {sub}
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: 26,
          marginTop: 52,
          color: '#b8960c',
        }}
      >
        invitations.adinfinity.gr
      </div>
    </div>
  );

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          padding: shot ? '60px 70px' : '80px',
          background:
            'linear-gradient(135deg, #07141C 0%, #071a24 55%, #061218 100%)',
          color: '#fdfaf6',
          fontFamily: 'DejaVu',
        }}
      >
        {text}
        {shot && (
          <div
            style={{
              display: 'flex',
              width: 300,
              height: 510,
              marginLeft: 50,
              borderRadius: 36,
              border: '6px solid #1a2a33',
              overflow: 'hidden',
              boxShadow: '0 30px 60px rgba(0,0,0,0.5)',
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={shot} width={300} height={510} alt="" style={{ objectFit: 'cover' }} />
          </div>
        )}
      </div>
    ),
    {
      ...OG_SIZE,
      fonts: [{ name: 'DejaVu', data: font, weight: 700, style: 'normal' }],
    },
  );
}
