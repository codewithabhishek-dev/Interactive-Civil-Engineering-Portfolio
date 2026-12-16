const DURATION_SECONDS = 12;
const GLYPH_HEIGHT = 140;
/** Horizontal lean: the top of the letter shifts right by this fraction of its height. */
const LEAN = 0.14;
const KAPPA = 0.5523;

type Point = [number, number];

const pt = ([x, y]: Point) =>
  `${(x + (GLYPH_HEIGHT - y) * LEAN).toFixed(2)} ${y}`;
const M = (p: Point) => `M${pt(p)}`;
const L = (p: Point) => `L${pt(p)}`;
const C = (a: Point, b: Point, e: Point) => `C${pt(a)} ${pt(b)} ${pt(e)}`;

/** Half-ellipse bowl (right side) from (x, top) to (x, bottom) as two cubic curves. */
function bowl(x: number, top: number, bottom: number): string {
  const r = (bottom - top) / 2;
  const mid = top + r;
  const k = r * KAPPA;
  return (
    C([x + k, top], [x + r, mid - k], [x + r, mid]) +
    C([x + r, mid + k], [x + k, bottom], [x, bottom])
  );
}

/** The R in a fixed 100 x 140 box: leaning right, with a gently curved stem and leg. */
const OUTER =
  M([0, 0]) +
  L([62, 0]) +
  bowl(62, 0, 80) +
  C([78, 96], [92, 118], [104, 140]) +
  L([80, 140]) +
  C([68, 122], [54, 100], [40, 80]) +
  L([22, 80]) +
  C([19, 100], [25, 120], [22, 140]) +
  L([0, 140]) +
  C([-3, 110], [3, 50], [0, 0]) +
  "Z";
const COUNTER =
  M([22, 22]) + L([62, 22]) + bowl(62, 22, 58) + L([22, 58]) + "Z";

/**
 * The portfolio monogram drawn as a line, with a small light circling its outer
 * edge. Pure SVG in a fixed viewBox, so it is in the server HTML and scales
 * with CSS: nothing is measured or drawn after hydration, so it never pops in.
 * Decorative only: hidden from assistive tech, ignores pointer events, and the
 * moving parts are hidden when reduced motion is preferred.
 */
export function HeroSpark({ initial }: { initial: string }) {
  // Only the "R" monogram is drawn; any other initial leaves just the grid.
  if (initial.toUpperCase() !== "R") return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <svg
        viewBox="-15 -27 154 194"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 size-full -translate-x-[6%] translate-y-6 overflow-visible"
      >
        <path
          d={OUTER}
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.45"
          strokeWidth="1.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <path
          d={COUNTER}
          fill="none"
          stroke="var(--accent)"
          strokeOpacity="0.3"
          strokeWidth="1.5"
          strokeLinejoin="round"
          vectorEffect="non-scaling-stroke"
        />
        <g className="motion-reduce:hidden">
          <path
            d={OUTER}
            pathLength={1}
            fill="none"
            stroke="var(--spark)"
            strokeWidth="0.55"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="0.12 0.88"
            className="spark-trail drop-shadow-[0_0_6px_var(--spark)]"
            style={{ ["--spark-duration" as string]: `${DURATION_SECONDS}s` }}
          />
          <circle
            r="1.3"
            fill="var(--spark)"
            className="drop-shadow-[0_0_6px_var(--spark)]"
          >
            <animateMotion
              dur={`${DURATION_SECONDS}s`}
              repeatCount="indefinite"
              path={OUTER}
            />
          </circle>
        </g>
      </svg>
    </div>
  );
}
