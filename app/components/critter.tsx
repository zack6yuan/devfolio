import type { ReactNode } from "react";

// Small decorative characters with dot eyes. Purely visual (aria-hidden).
// Effects (effects.tsx) moves [data-gaze] toward the pointer and adds .up
// when a peeking critter scrolls into view; blinking is plain CSS.

type Shape = "blob" | "dot";

const BODIES: Record<Shape, { w: number; h: number; body: ReactNode; eyeY: number }> = {
  blob: {
    w: 64,
    h: 56,
    body: <path d="M4 56 C4 20 16 4 32 4 C48 4 60 20 60 56 Z" />,
    eyeY: 24,
  },
  // Round, stands in for the period of "Let's talk."
  dot: {
    w: 56,
    h: 56,
    body: <circle cx="28" cy="28" r="27" />,
    eyeY: 25,
  },
};

export default function Critter({ shape, className = "" }: { shape: Shape; className?: string }) {
  const { w, h, body, eyeY } = BODIES[shape];
  const gap = 9;
  return (
    <svg
      className={`critter critter-${shape} ${className}`}
      viewBox={`0 0 ${w} ${h}`}
      width={w}
      height={h}
      aria-hidden="true"
      focusable="false"
      data-critter=""
    >
      <g className="critter-body">{body}</g>
      <g data-gaze="">
        <g className="critter-eyes">
          <circle cx={w / 2 - gap} cy={eyeY} r="4" />
          <circle cx={w / 2 + gap} cy={eyeY} r="4" />
        </g>
      </g>
    </svg>
  );
}
