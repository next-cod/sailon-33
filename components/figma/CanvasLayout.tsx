import type { ReactNode, RefObject } from "react";

// One origin per section on the 1700px artboard. Artwork, tab panels, hit
// targets and navigation all use the same local coordinates at every zoom.
export const sectionTop = {
  journey: 2468,
  character: 3320,
  control: 4100,
  demo: 5560,
  benefits: 6468,
  channels: 7246,
  pricing: 7958,
  custom: 8811,
  team: 9195,
  faq: 9985,
  final: 10648,
};

type Block = keyof typeof sectionTop;

export const footerTop = sectionTop.final + 311;
export const canvasHeight = footerTop + 535;

export function CanvasGroup({ name, children }: { name: Block; children: ReactNode }) {
  return (
    <div className="absolute inset-x-0" data-block={name} style={{ top: sectionTop[name] }}>
      {children}
    </div>
  );
}

// Paint each diagonal once, over the adjacent solid colour. Two separate
// triangles leave fractional-pixel gaps when the canvas is scaled.
const down = "polygon(0 0, 100% 80px, 100% 100%, 0 100%)";
const slopedBottom = "polygon(0 0, 100% 0, 100% 100%, 0 calc(100% - 80px))";
export const designWidth = 1700;

// Only the fixed artwork scales. All scroll-driven sections live in the
// normal document flow between these ranges, outside transformed ancestors.
const ranges = {
  intro: [32, 1138],
  setup: [sectionTop.journey - 54, 4860],
  examples: [sectionTop.demo - 108, sectionTop.pricing - 55],
  pricing: [sectionTop.pricing - 55, canvasHeight],
} as const;

const bands = [
  ["features", 980, ranges.intro[1], "#fff"],
  ["trial", 741, ranges.intro[1], "#26775e", "polygon(0 0, 100% 140px, 100% 100%, 0 calc(100% - 144px))"],
  ["journey", ranges.setup[0], sectionTop.character - 37, "#f9fffa", slopedBottom],
  ["control", sectionTop.control - 56, ranges.setup[1], "#fff"],
  ["demo", ranges.examples[0], sectionTop.benefits - 53, "#edf2ee", down],
  ["benefits", sectionTop.benefits - 54, sectionTop.channels - 37, "#fff", slopedBottom],
  ["pricing", ranges.pricing[0], sectionTop.custom, "#edf2ee"],
  ["custom", sectionTop.custom - 108, sectionTop.team - 26, "#0a241d",
    "polygon(0 0, 100% 80px, 100% 100%, 0 calc(100% - 80px))"],
] as const;

type SliceProps = {
  name: keyof typeof ranges;
  scale: number;
  children: ReactNode;
  canvasRef?: RefObject<HTMLDivElement | null>;
};

export function CanvasSlice({ name, scale, children, canvasRef }: SliceProps) {
  const [start, end] = ranges[name];
  return (
    <div className="relative overflow-clip" data-slice={name} style={{ height: (end - start) * scale }}>
      <div
        ref={canvasRef}
        className="figma-page-canvas"
        style={{
          width: designWidth, height: end, top: -start * scale,
          marginLeft: -(designWidth * scale) / 2, transform: `scale(${scale})`,
        }}
      >
        {bands.map(([key, top, bottom, backgroundColor, clipPath]) => top >= start && top < end && (
          <div key={key} data-band={key} className="pointer-events-none absolute" aria-hidden="true"
            style={{ top, height: bottom - top, backgroundColor, clipPath }} />
        ))}
        {children}
      </div>
    </div>
  );
}
