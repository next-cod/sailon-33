import { useId } from "react";

export type Feature = "tone" | "business" | "context" | "reminder";
type Paint = { paper: string; green: string; ink: string; edge: string };

// Each drawing shares the same light source and palette. Motion is applied
// to the individual SVG groups, leaving the silhouette and text sharp.
function Conversation({ green, ink, edge }: Paint) {
  const reply = "M67 88H165Q205 88 205 128V157Q205 197 165 197H99L65 216Q58 220 59 211L62 196Q29 192 29 157V128Q29 88 67 88Z";
  const typing = "M148 30H253Q291 30 291 68V98Q291 130 264 135L267 153Q268 160 261 156L228 136H148Q110 136 110 98V68Q110 30 148 30Z";
  return (
    <>
      <g transform="rotate(6 200 86)">
        <path d={typing} fill="#0c382c" transform="translate(0 5)" />
        <path d={typing} fill={ink} stroke="#ffffff55" strokeWidth="1.5" />
        <path d="M124 62Q127 40 151 40H227" stroke="white" opacity=".14" strokeWidth="3" />
        {[183, 210, 237].map((x) =>
          <circle className="scene-dot" key={x} cx={x} cy="68" r="7" fill="#e1ffda" />
        )}
      </g>
      <g className="scene-float">
        <g transform="rotate(-6 116 144)">
          <path d={reply} transform="translate(0 6)" fill="#4aab48" />
          <path d={reply} fill={green} stroke={edge} strokeWidth="2" />
          <path d="M39 130Q39 98 68 98H101" stroke="white" strokeWidth="4" opacity=".37" />
          <g stroke="#104637" strokeWidth="7.5">
            <path d="M72 138C76 126 90 126 94 138M140 138C144 126 158 126 162 138" />
            <path d="M95 155C106 169 128 169 139 155" />
          </g>
        </g>
      </g>
    </>
  );
}

function Business({ paper, green, ink }: Paint) {
  // Common baseline and equal steps. The trend has its own clear lane above the bars.
  const trend = "M72 112 112 83Q117 79 123 81L154 91Q160 93 165 89L188 71Q193 67 199 67H214Q220 67 224 63L242 45";
  const tip = "M222 45H242V65";
  return (
    <>
      <rect x="34" y="31" width="252" height="186" rx="33" fill="#8abcab" />
      <rect x="34" y="28" width="252" height="185" rx="33" fill="#c6e4d7" />
      <rect x="34" y="24" width="252" height="184" rx="33" fill={paper} stroke="white" strokeWidth="3"/>
      <path d="M61 84H259M61 118H259M61 152H259" stroke="#d8e9df" strokeWidth="2" strokeDasharray="3 7" />
      <path d="M61 184H259" stroke="#c7e1d5" strokeWidth="2" />
      {[42, 63, 54, 80, 104].map((height, index) => {
        const x = 65 + index * 40;
        const y = 182 - height;
        const accent = index === 4;
        return (
          <g className="scene-bar" key={x}>
            <rect x={x} y={y + 3} width="30" height={height} rx="9" fill={accent ? "#4ca545" : "#0a4232"} />
            <rect x={x} y={y} width="30" height={height} rx="9" fill={accent ? green : ink} />
            <path d={`M${x + 5} ${y + 11}q0-6 6-6h8`} stroke="white" opacity=".18" strokeWidth="2.5" />
          </g>
        );
      })}
      <g stroke="#51b841" strokeWidth="6.5">
        <path d={trend + tip} opacity=".35" />
        <path className="scene-trend" pathLength="1" d={trend} />
        <path className="scene-tip" d={tip} />
      </g>
    </>
  );
}

function Context({ ink, paper, green, edge }: Paint) {
  const checks = ["M174 163 189 178 221 146", "M210 169 219 178 251 146"];
  return (
    <>
      <g transform="rotate(7 159 110)">
        <rect x="83" y="21" width="166" height="179" rx="25" fill="#66af94"/>
        <rect x="83" y="17" width="166" height="178" rx="25" fill="#94d5b6" stroke={edge} strokeWidth="2"/>
      </g>
      <g transform="rotate(-5 140 119)">
        <rect x="53" y="39" width="177" height="172" rx="25" fill="#abd4c3" />
        <rect x="53" y="34" width="177" height="172" rx="25" fill={paper} stroke="white" strokeWidth="3"/>
        <circle cx="92" cy="76" r="19" fill={green}/>
        <circle cx="92" cy="71" r="5" fill="#1e654b"/>
        <path d="M82 86Q83 78 92 78T102 86" fill="#1e654b"/>
        <path d="M127 69H202" stroke="#256953" strokeWidth="9" />
        <g stroke="#c2ded2" strokeWidth="7">
          <path d="M127 84H175M77 116H201M77 134H143M77 152H125M77 170H106"/>
        </g>
      </g>
      <g className="scene-float">
        <g transform="rotate(5 208 162)">
          <path d="M164 121H260Q287 121 287 148V177Q287 202 264 204L266 216Q267 223 260 219L234 204H164Q137 204 137 177V148Q137 121 164 121Z" fill={ink} stroke={edge} strokeWidth="2" />
          <g stroke="#c7ffa2" strokeWidth="7.5">
            <path d={checks.join(" ")} opacity=".34" />
            {checks.map(d => <path key={d} className="scene-check" d={d} pathLength="1" />)}
          </g>
        </g>
      </g>
    </>
  );
}

function Reminder({ paper, green, ink, edge }: Paint) {
  return (
    <>
      <circle cx="141" cy="121" r="96" fill="#91c5ac" />
      <circle cx="141" cy="116" r="96" fill={paper} stroke="white" strokeWidth="3"/>
      <circle cx="141" cy="116" r="82" stroke="#cde4d8" strokeWidth="3" />
      {Array.from({ length: 12 }, (_, i) => (
        <path key={i} d={i % 3 === 0 ? "M141 45v10" : "M141 45v5"}
          stroke={i % 3 === 0 ? "#32745d" : "#80ad9c"} strokeWidth={i % 3 === 0 ? 5 : 4}
          transform={`rotate(${i * 30} 141 116)`} />
      ))}
      <path d="M141 116 108 93" stroke="#103d30" strokeWidth="11"/>
      <path className="scene-minute" d="M141 116 175 74" stroke="#267a5d" strokeWidth="8.5"/>
      <circle cx="141" cy="116" r="8" fill={green} stroke="#1b5b43" strokeWidth="2"/>
      <circle cx="229" cy="172" r="49" fill="#4ba24d"/>
      <circle cx="229" cy="168" r="49" fill={green} stroke={edge} strokeWidth="3" />
      <g className="scene-bell">
        <path d="M229 147v-5M223 189q6 8 12 0" stroke="#104631" strokeWidth="5"/>
        <path d="M209 181Q205 181 208 176Q213 170 213 161A16 16 0 0 1 245 161Q245 170 250 176Q253 181 249 181Z" fill={ink}/>
        <path d="M218 162Q218 156 224 153" stroke="#ffffff66" strokeWidth="3"/>
        <path d="M202 162Q202 153 208 147M256 162Q256 153 250 147" stroke="#1a6645" strokeWidth="3.5"/>
      </g>
    </>
  );
}

const scenes = { tone: Conversation, business: Business, context: Context, reminder: Reminder };

export function FeatureArt({ name }: { name: Feature }) {
  const id = useId();
  const Scene = scenes[name];
  const paint = (key: string) => `url(#${id}-${key})`;
  return (
    <svg aria-hidden="true" className={`feature-art art-${name}`} viewBox="0 0 320 240" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <defs>
        <linearGradient id={`${id}-paper`} x2=".45" y2="1">
          <stop stopColor="#fff"/><stop offset="1" stopColor="#f1faf6"/>
        </linearGradient>
        <linearGradient id={`${id}-green`} x1=".2" x2=".72" y2="1">
          <stop stopColor="#c5ffa1"/><stop offset=".52" stopColor="#94e96d"/><stop offset="1" stopColor="#6acf52"/>
        </linearGradient>
        <linearGradient id={`${id}-ink`} x2=".6" y2="1">
          <stop stopColor="#399177"/><stop offset=".55" stopColor="#1c6551"/><stop offset="1" stopColor="#0d4436"/>
        </linearGradient>
        <linearGradient id={`${id}-edge`} x2=".24" y2="1">
          <stop stopColor="white" stopOpacity=".84"/><stop offset="1" stopColor="white" stopOpacity=".17"/>
        </linearGradient>
      </defs>
      <Scene ink={paint("ink")} paper={paint("paper")} green={paint("green")} edge={paint("edge")} />
    </svg>
  );
}
