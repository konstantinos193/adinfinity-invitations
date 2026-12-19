/**
 * adinfinity logo, drawn in code (no traced image).
 *
 * Coordinate system: 400 x 101 user units, y grows downwards.
 *  - x-height of the wordmark: y 22 to 68 (baseline 68)
 *  - the monogram rings sit on the same centre line (y 61)
 *
 * Every shape is built from the constants below, so the mark can be
 * retuned (ring size, stem width, gaps) without redrawing anything.
 */

const CYAN = '#01FFFF'

/* ---------- monogram "ad" ---------- */

const R = 36.5 // outer radius of both rings
const CY = 61 // centre line of both rings
const A = 38.5 // centre x of the "a" ring
const D = 89.5 // centre x of the "d" ring
const HOLE = 10 // radius of the counter (hole) in each ring
const SLIT = 4 // width of the cut that separates each ring from its stem
const SLIT_OFFSET = 6 // distance from ring centre to the cut
const STEM_TOP = 1 // top of the "d" ascender
const STEM_BOTTOM = 100 // bottom of the "a" descender

const f = (n: number) => Number(n.toFixed(2))

/** y offset on a circle of radius r at horizontal distance dx from its centre */
const rise = (r: number, dx: number) => Math.sqrt(r * r - dx * dx)

function monogramPath(): string {
  const slitA = A + SLIT_OFFSET // left edge of the "a" cut
  const stemA = slitA + SLIT // left edge of the "a" descender
  const slitD = D + SLIT_OFFSET
  const stemD = slitD + SLIT
  const right = D + R // right edge of the "d" ascender, tangent to the ring
  const stemARight = A + R

  const valleyX = (A + D) / 2 // where the two rings meet on top
  const valleyY = CY - rise(R, valleyX - A)
  const bottomJoinY = CY + rise(R, stemARight - D) // "d" ring meets the "a" stem
  const holeCutA = CY + rise(HOLE, slitA - A) // "a" counter meets its cut
  const ringCutA = CY + rise(R, slitA - A) // "a" ring meets its cut
  const ringCutD = CY - rise(R, slitD - D)
  const holeCutD = CY - rise(HOLE, slitD - D)

  return [
    `M${f(stemD)},${STEM_TOP}`,
    `H${f(right)}`,
    `V${CY}`,
    `A${R},${R} 0 0 1 ${f(stemARight)},${f(bottomJoinY)}`,
    `V${STEM_BOTTOM}`,
    `H${f(stemA)}`,
    `V${CY}`,
    `A${HOLE},${HOLE} 0 1 0 ${f(slitA)},${f(holeCutA)}`,
    `V${f(ringCutA)}`,
    `A${R},${R} 0 1 1 ${f(valleyX)},${f(valleyY)}`,
    `A${R},${R} 0 0 1 ${f(slitD)},${f(ringCutD)}`,
    `V${f(holeCutD)}`,
    `A${HOLE},${HOLE} 0 1 0 ${f(stemD)},${CY}`,
    'Z',
  ].join(' ')
}

const MONOGRAM = monogramPath()

/* ---------- wordmark "infinity" ---------- */

const X_TOP = 22 // top of the x-height
const BASE = 68 // baseline
const STEM = 18 // stem width of the wordmark
const DOT_R = 8.5 // radius of the i dots
const DOT_Y = 9.5

/** "n": a thick arch whose counter is a narrow slot. left = outer left edge. */
function nPath(left: number): string {
  const r = 21
  const cx = left + r
  const slot = 3 // half width of the slot
  return [
    `M${left},${BASE}`,
    `V${X_TOP + r - 1}`,
    `A${r},${r} 0 0 1 ${left + 2 * r},${X_TOP + r - 1}`,
    `V${BASE}`,
    `H${cx + slot}`,
    `V${X_TOP + 19}`,
    `A${slot},${slot} 0 0 0 ${cx - slot},${X_TOP + 19}`,
    `V${BASE}`,
    'Z',
  ].join(' ')
}

function I({ x, fill }: { x: number; fill: string }) {
  return (
    <g fill={fill}>
      <circle cx={x + STEM / 2} cy={DOT_Y} r={DOT_R} />
      <rect x={x} y={X_TOP} width={STEM} height={BASE - X_TOP} />
    </g>
  )
}

const LETTER_F =
  'M209,68 V28 A26,24 0 0 1 235,4 V22 H232 A5,5 0 0 0 227,27 V32 H235 V50 H227 V68 Z'

const LETTER_T = 'M328,4 H346 V22 H354 V41 H346 A8,8 0 0 0 354,49 V69 A26,26 0 0 1 328,43 Z'

/** "y": an upside down "n" plus a descender that hooks to the left. */
const LETTER_Y_BOWL = 'M357,22 H375 V48 A3,3 0 0 0 381,48 V22 H399 V47 A21,21 0 0 1 357,47 Z'
const LETTER_Y_TAIL = 'M381,47 H399 V72 A35,18 0 0 1 364,90 V74 H372 A9,9 0 0 0 381,65 Z'

type LogoProps = {
  /** "full" = monogram and wordmark, "mark" = monogram only */
  variant?: 'full' | 'mark'
  /** Show "ads limit is unknown" under the wordmark. Only readable from ~60px height. */
  tagline?: boolean
  /**
   * Colour of the wordmark. Set as an inline style on the <svg> because
   * globals.css has an unlayered `svg { color: unset }` that beats Tailwind's
   * text-* utilities.
   */
  color?: string
  accent?: string
  className?: string
  title?: string
}

export default function Logo({
  variant = 'full',
  tagline = false,
  color = '#ffffff',
  accent = CYAN,
  className,
  title = 'adinfinity',
}: LogoProps) {
  const width = variant === 'mark' ? 127 : 400
  return (
    <svg
      viewBox={`0 0 ${width} 101`}
      className={className}
      style={{ color }}
      role="img"
      aria-label={title}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d={MONOGRAM} fill={accent} />
      {variant === 'full' ? (
        <>
          <g fill="currentColor">
            <I x={138.5} fill="currentColor" />
            <path d={nPath(162)} />
            <path d={LETTER_F} />
            <path d={nPath(260.5)} />
            <I x={307} fill="currentColor" />
            <path d={LETTER_T} />
            <path d={LETTER_Y_BOWL} />
            <path d={LETTER_Y_TAIL} />
          </g>
          <I x={237.5} fill={accent} />
          {tagline ? (
            <text
              x={138}
              y={86.5}
              textLength={220}
              lengthAdjust="spacing"
              fill="currentColor"
              fontSize={16}
              fontWeight={400}
            >
              ads limit is unknown
            </text>
          ) : null}
        </>
      ) : null}
    </svg>
  )
}
