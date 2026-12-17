// Rounded line work shared by the conversation examples and the process steps.
const glyphs = {
  smile: <>
    <path d="M16 8V6a3 3 0 0 1 3-3h1.5"/><circle cx="25.5" cy="3" r="1.5" fill="currentColor" stroke="none"/>
    <rect x="3" y="8" width="26" height="21" rx="9"/>
    <path d="M8.5 16q2-3 4 0m7 0q2-3 4 0M11 21q5 5.2 10 0"/>
  </>,
  chart: <>
    <rect x="3" y="16" width="5.5" height="9" rx="2.75"/>
    <rect x="13.25" y="10" width="5.5" height="15" rx="2.75"/>
    <rect x="23.5" y="3" width="5.5" height="22" rx="2.75"/>
    <path d="M3 29h26"/>
  </>,
  transcript: <>
    <rect x="7.5" y="3" width="21" height="25.5" rx="5"/>
    <path d="M7.5 12H7a4 4 0 0 0-4 4v7.5a5 5 0 0 0 5 5h5m0-19h10m-5.5 6.25H23M17.5 22H21M13 15.75h.1M13 22h.1"/>
  </>,
  reminder: <>
    <path d="M24.5 11.5A10.8 10.8 0 0 0 14 3C7.6 3 3 7.6 3 13.5c0 3 1 5.3 2.8 7.2L4 27l6.5-3.4q2 .6 4.2.4M9 10.5h8M9 15h3"/>
    <circle cx="22" cy="22" r="7.5"/><path d="M22 18v4l2.5 1.5"/>
  </>,
  book: <><path d="M16 9C13 6 8 5 4 6a2 2 0 0 0-1.5 2v15a1.6 1.6 0 0 0 2 1.6c4.2-.8 8.4.2 11.5 2.4 3.1-2.2 7.3-3.2 11.5-2.4a1.6 1.6 0 0 0 2-1.6V8A2 2 0 0 0 28 6c-4-1-9 0-12 3Zm0 0v18"/><path d="M7 11h.5q2 0 4 1m-4.5 4q2 0 4.5 1M21 6v10l2.4-2 2.1 2V6" /></>,
  context: <><path d="M15.5 22H12l-6.5 4.5 1.4-6.1A8 8 0 0 1 3 13.5v-1A8.5 8.5 0 0 1 11.5 4h7a8.6 8.6 0 0 1 8.6 8.6"/><path d="M9 10.5h11.5M9 15h5"/><circle cx="22" cy="21" r="6.3"/><path d="m27 26 3 3"/></>,
  reply: <>
    <path d="M11 4.5h10a8 8 0 0 1 8 8v4a8 8 0 0 1-8 8h-8l-7 4v-5.75A8 8 0 0 1 3 16.5v-4a8 8 0 0 1 8-8Z" />
    <path d="M10 12h12m-12 5h8" />
  </>,
  flag: <><path d="M7 29V6.5c8-6.5 13 4 21-1v13c-8 5-13-5.5-21 1M3 29h9"/><path d="m14 11 2.7 2.7L21 10"/></>,
  human: <><circle cx="13" cy="10" r="6.5"/><path d="M18 19.8q-2.4-1-5-1C6.5 18.8 3 22 3 27v1h12M19 25l3 3 7-8"/></>,
  instruction: <><rect x="6" y="5" width="21" height="24" rx="5"/><rect x="11.5" y="2.5" width="10" height="5" fill="white" rx="2.5"/><path d="M11 14h11m-11 5h11m-11 5h6"/></>,
  knowledge: <><rect x="3" y="6" width="6" height="21" rx="2"/><rect x="9" y="3" width="6" height="24" rx="2"/><path d="M3 21h6m0-12h6"/><g transform="rotate(-16 24 26)"><rect x="22" y="6" width="6" height="21" rx="2"/><path d="M22 21h6"/></g></>,
  action: <><path d="M27.5 14V8C27.5 6 26 4.5 24 4.5H8A3.5 3.5 0 0 0 4.5 8v16A3.5 3.5 0 0 0 8 27.5h6"/><path d="m13 13 16 6-7 3-3 7Z"/></>,
  history: <><path d="M4 13a12 12 0 1 1 2 10M3 6v8h8M16 9v8l5 3"/></>,
  rules: <><path d="M16 2.5Q21 6 28 7v7q0 10.5-12 15.5Q4 24.5 4 14V7q7-1 12-4.5Z"/><path d="m10.5 15.5 4 4 7.5-8"/></>,
  route: <><circle cx="7" cy="8" r="4"/><circle cx="25" cy="24" r="4"/><path d="M13 8h11a4 4 0 0 1 0 8H8a4 4 0 0 0 0 8h10"/></>,
  voice: <><path d="M4 13v6M10 8v16M16 4v24M22 9v14M28 13v6"/></>,
  assistant: <><rect x="3" y="8" width="26" height="20" rx="8"/><path d="M16 8V3h5M10.5 15v2m11-2v2m-9 4.5q3.5 3 7 0"/></>,
  office: <><path d="M3 28h26M6 28V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v21M11 10h1m4 0h1m-6 5h1m4 0h1m5-2h3q3 0 3 3v12M11 28v-7h6v7"/></>,
  plug: <><path d="M11 3v6m10-6v6M6 9h20v4a10 10 0 0 1-20 0ZM16 23v6m-4-15h8"/></>,
};

export type ProductGlyph = keyof typeof glyphs;

export function ProductIcon({ name, size = 28, className = "" }: { name: ProductGlyph; size?: number; className?: string }) {
  return (
    <svg aria-hidden="true" className={`product-icon ${className}`} width={size} height={size} viewBox="0 0 32 32"
      fill="none" stroke="currentColor" strokeWidth="2.35" strokeLinecap="round" strokeLinejoin="round">
      {glyphs[name]}
    </svg>
  );
}
