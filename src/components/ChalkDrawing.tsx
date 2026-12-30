import { useId } from "react";

/** Makes clean lines look drawn with chalk. */
export const Chalk = ({ id }: { id: string }) => (
  <filter id={id} x="-5%" y="-5%" width="110%" height="110%">
    <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" result="wobble" />
    <feDisplacementMap in="SourceGraphic" in2="wobble" scale="4" result="line" />
    <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" seed="8" />
    <feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -3 0 0 0 2.5" result="grain" />
    <feComposite in="line" in2="grain" operator="in" />
  </filter>
);

/** The colours of the triangle in the logo, brighter so they show on a dark page. */
const LogoInk = ({ id, x2, y2 }: { id: string; x2: number; y2: number }) => (
  <linearGradient id={id} gradientUnits="userSpaceOnUse" x1="0" y1="0" x2={x2} y2={y2}>
    <stop offset="0.15" stopColor="#ff4d78" /><stop offset="0.55" stopColor="#e05bea" /><stop offset="0.9" stopColor="#8f83ff" />
  </linearGradient>
);
const ACCENT = "url(#logo-ink)";
const ORBIT_ACCENT = "url(#logo-ink-orbit)";
const at = (x: number, y: number) => `${x} ${y}`;

const network = () => {
  const layers = [[60, 120, 180], [35, 92, 148, 205], [85, 155]].map((ys, i) => ys.map((y) => [60 + i * 120, y]));
  const edges = [0, 1].flatMap((i) => layers[i].flatMap(([x, y]) => layers[i + 1].map(([a, b]) => `M${at(x + 14, y)}L${at(a - 14, b)}`)));
  return (
    <>
      <path d={edges.join("")} strokeWidth="1.2" opacity="0.65" />
      {layers.flat().map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="13" />)}
      <circle cx="300" cy="85" r="13" stroke={ACCENT} fill={ACCENT} fillOpacity="0.35" />
    </>
  );
};

const arm = () => (
  <>
    <path d="M30 215H190M50 215V190H100V215M75 190L145 85L250 105" strokeWidth="3" />
    <path d="M250 105L290 82M250 105L292 124M290 82L308 90M292 124L308 114" />
    <circle cx="75" cy="188" r="10" /><circle cx="145" cy="85" r="10" /><circle cx="250" cy="105" r="8" />
    <path d="M115 190A40 40 0 0 0 97 157M182 92A38 38 0 0 0 166 53" stroke={ACCENT} />
    <path d="M145 75L178 25" strokeDasharray="6 7" strokeWidth="1.5" />
    <path d="M325 102C345 150 320 190 260 205" stroke={ACCENT} strokeDasharray="6 7" />
  </>
);

const dish = () => (
  <>
    <path d="M20 215H340M95 215L120 160M145 215L120 160" />
    <path d="M70 120A62 62 0 0 0 160 165Z" strokeWidth="3" />
    <path d="M115 143L140 105" /><circle cx="143" cy="101" r="5" />
    <path d="M160 85A35 35 0 0 1 176 104M176 66A62 62 0 0 1 200 98M194 48A90 90 0 0 1 225 90" stroke={ACCENT} />
    <path d="M272 40L292 60L272 80L252 60ZM262 50L240 28L222 46L244 68M282 70L304 92L322 74L300 52" />
  </>
);

const consensus = () => {
  const nodes = Array.from({ length: 6 }, (_, i) => [180 + 92 * Math.cos((i * Math.PI) / 3), 120 + 92 * Math.sin((i * Math.PI) / 3)]);
  const edges = nodes.flatMap(([x, y], i) => nodes.slice(i + 1).map(([a, b]) => {
    const length = Math.hypot(a - x, b - y);
    const [dx, dy] = [((a - x) / length) * 19, ((b - y) / length) * 19];
    return `M${at(x + dx, y + dy)}L${at(a - dx, b - dy)}`;
  }));
  return (
    <>
      <path d={edges.join("")} strokeWidth="1.2" opacity="0.65" />
      {nodes.map(([x, y], i) => (
        <g key={i} stroke={i === 5 ? ACCENT : undefined}>
          <circle cx={x} cy={y} r="17" fill={i === 5 ? ACCENT : "none"} fillOpacity="0.3" />
          <path d={i === 2 ? `M${at(x - 6, y - 6)}l12 12m0 -12l-12 12` : `M${at(x - 7, y)}l5 6l9 -11`} />
        </g>
      ))}
    </>
  );
};

/** Rings of privilege: a call goes from the outside to the kernel in the middle. */
const rings = () => (
  <>
    <circle cx="165" cy="122" r="100" /><circle cx="165" cy="122" r="68" />
    <circle cx="165" cy="122" r="34" stroke={ACCENT} fill={ACCENT} fillOpacity="0.3" strokeWidth="3" />
    <path d="M330 28L206 99M224 80L204 100L232 98" />
    <path d="M65 122H97M233 122H265M165 22V54M165 190V222" strokeWidth="1.2" opacity="0.65" />
  </>
);

const blocks = () => (
  <>
    {[28, 146].map((x) => <path key={x} d={`M${x} 82h68v76h-68zM${x + 14} 102h40M${x + 14} 120h28M${x + 14} 138h34`} />)}
    <path d="M264 82h68v76h-68zM278 102h40M278 120h28M278 138h34" stroke={ACCENT} />
    <path d="M104 120h34M112 112l-10 8l10 8M222 120h34M230 112l-10 8l10 8" strokeWidth="3" />
    <path d="M62 82C80 38 150 38 172 78M180 82C200 38 272 38 292 78" strokeDasharray="6 7" strokeWidth="1.5" />
  </>
);

/** Air over a wing: the flow bends down, and the lift points up. */
const wing = () => (
  <>
    <path d="M62 138C84 92 180 90 312 152C220 158 100 170 62 138Z" strokeWidth="3" />
    <path d="M18 108C70 108 100 68 170 68S280 112 346 126M18 76C80 76 110 40 172 40S290 78 346 90M18 164C90 186 210 178 346 176M18 196C100 210 220 204 346 202" strokeWidth="1.4" opacity="0.75" />
    <path d="M150 124V22M138 38L150 20L162 38" stroke={ACCENT} strokeWidth="3" />
  </>
);

/** The Bloch sphere: the state of one qubit is an arrow to its surface. */
const qubit = () => (
  <>
    <circle cx="180" cy="120" r="94" />
    <path d="M86 120A94 27 0 0 0 274 120" /><path d="M86 120A94 27 0 0 1 274 120" strokeDasharray="6 7" strokeWidth="1.4" />
    <path d="M180 14V226M180 120L114 172M180 120H290" strokeWidth="1.4" opacity="0.7" />
    <path d="M180 120L240 56M221 60L242 54L237 75" stroke={ACCENT} strokeWidth="3.4" />
    <path d="M180 82A38 38 0 0 1 206 92" stroke={ACCENT} />
  </>
);

const lock = () => (
  <>
    <path d="M118 108H242V206H118ZM140 108V78A40 40 0 0 1 220 78V108" strokeWidth="3" />
    <circle cx="180" cy="148" r="11" stroke={ACCENT} fill={ACCENT} fillOpacity="0.35" /><path d="M180 160V184" stroke={ACCENT} strokeWidth="3" />
    <path d="M20 130H84M20 160H84M20 190H84M340 130H276M340 160H276M340 190H276" strokeDasharray="6 7" strokeWidth="1.5" />
    <path d="M94 122V198M266 122V198" />
  </>
);

/** Points and the line that fits them. */
const fit = () => {
  const line = (x: number) => 196 - (x - 50) * 0.52;
  const points = [[75, 14], [100, -24], [126, 18], [150, -14], [176, 26], [200, -20], [226, 12], [250, -26], [276, 20], [302, -12]];
  return (
    <>
      <path d="M40 20V215H340M34 32L40 18L46 32M328 209L342 215L328 221" />
      <path d={points.map(([x, gap]) => `M${at(x, line(x))}v${gap}`).join("")} strokeWidth="1.2" opacity="0.65" />
      {points.map(([x, gap]) => <circle key={x} cx={x} cy={line(x) + gap} r="5" fill="#dddce6" />)}
      <path d={`M50 ${line(50)}L328 ${line(328)}`} stroke={ACCENT} strokeWidth="3" />
    </>
  );
};

const servers = () => (
  <>
    <path d="M132 92A27 27 0 0 1 134 40A38 38 0 0 1 206 32A30 30 0 0 1 234 92Z" strokeWidth="3" />
    <path d="M165 92L85 146M183 92V146M201 92L281 146" strokeDasharray="6 7" strokeWidth="1.5" />
    {[48, 146, 244].map((x, i) => (
      <g key={x} stroke={i === 1 ? ACCENT : undefined}>
        <path d={`M${x} 148h74v70h-74zM${x} 171h74M${x} 195h74M${x + 12} 160h24M${x + 12} 183h24M${x + 12} 207h24`} />
        <path d={`M${x + 60} 160v.1M${x + 60} 183v.1M${x + 60} 207v.1`} strokeWidth="6" />
      </g>
    ))}
  </>
);

/** A filter reads a patch of the picture and writes one value. */
const pixels = () => (
  <>
    <path d={Array.from({ length: 7 }, (_, i) => `M${30 + i * 28} 36v168M30 ${36 + i * 28}h168`).join("")} strokeWidth="1.4" opacity="0.8" />
    <path d="M86 64h84v84h-84z" stroke={ACCENT} fill={ACCENT} fillOpacity="0.22" strokeWidth="3" />
    <path d="M250 78h84v84h-84zM278 78v84M306 78v84M250 106h84M250 134h84" />
    <path d="M278 106h28v28h-28z" stroke={ACCENT} fill={ACCENT} fillOpacity="0.4" />
    <path d="M170 64L278 106M170 148L278 134" stroke={ACCENT} strokeDasharray="6 7" strokeWidth="1.5" />
  </>
);

const chip = () => (
  <>
    <path d="M100 62H216V178H100ZM122 84H194V156H122Z" strokeWidth="3" />
    <path d={Array.from({ length: 5 }, (_, i) => `M${116 + i * 21} 62v-24M${116 + i * 21} 178v24M100 ${78 + i * 21}h-24M216 ${78 + i * 21}h24`).join("")} />
    <circle cx="134" cy="96" r="4" />
    <path d="M240 120H262V92H284V120H306V92H328V120H346" stroke={ACCENT} strokeWidth="3" />
    <path d="M18 120C26 96 36 96 44 120S62 144 70 120" stroke={ACCENT} />
  </>
);

/** Attention: how strongly one word looks at the others. */
const attention = () => (
  <>
    <path d="M25 190h42M85 190h30M133 190h56M207 190h34M259 190h26M303 190h34" strokeWidth="9" />
    <path d="M161 172C150 130 112 130 101 172M161 172C190 128 212 134 223 172M161 172C200 80 255 80 271 172M161 172C210 30 310 40 320 172" strokeWidth="1.5" opacity="0.75" />
    <path d="M161 172C140 70 60 70 46 172" stroke={ACCENT} strokeWidth="4" />
    <path d="M133 210h56" stroke={ACCENT} />
  </>
);

/** Adding two points on the curve y² = x³ − 2x + 2. */
const curve = () => {
  const place = (x: number, y: number) => at(168 + x * 60, 120 - y * 34);
  const xs = Array.from({ length: 41 }, (_, i) => -1.7693 + (3.95 * (i / 40) ** 2));
  const height = (x: number) => Math.sqrt(Math.max(0, x ** 3 - 2 * x + 2));
  const points = [[-1.5, 1.275], [0, 1.414], [1.509, 1.555]];
  return (
    <>
      <path d="M20 120H345M168 14V226" strokeWidth="1.2" opacity="0.6" />
      <path d={`M${[...xs].reverse().map((x) => place(x, height(x))).join("L")}L${xs.map((x) => place(x, -height(x))).join("L")}`} strokeWidth="3" />
      <path d={`M${place(-2.2, 1.21)}L${place(2.6, 1.656)}M${place(1.509, 1.555)}L${place(1.509, -1.555)}`} strokeDasharray="6 7" stroke={ACCENT} strokeWidth="1.8" />
      {points.map(([x, y]) => { const [cx, cy] = place(x, y).split(" "); return <circle key={x} cx={cx} cy={cy} r="5" fill="#dddce6" />; })}
      <circle cx={168 + 1.509 * 60} cy={120 + 1.555 * 34} r="7" stroke={ACCENT} fill={ACCENT} />
    </>
  );
};

/** Noise becomes a shape, step by step. */
const denoise = () => {
  const dots = Array.from({ length: 26 }, (_, i) => {
    const turn = (i / 26) * Math.PI * 2;
    return { x: 38 * Math.cos(turn), y: 38 * Math.sin(turn), dx: ((i * 47) % 83) - 41, dy: ((i * 61) % 89) - 44 };
  });
  return (
    <>
      {[[62, 1], [180, 0.35], [298, 0]].map(([cx, noise]) => (
        <g key={cx} stroke={noise ? undefined : ACCENT} strokeWidth="6">
          <path d={dots.map(({ x, y, dx, dy }) => `M${at(cx + x * (1 - noise) + dx * noise, 120 + y * (1 - noise) + dy * noise)}v.1`).join("")} />
        </g>
      ))}
      <path d="M112 120h18M123 112l9 8l-9 8M230 120h18M241 112l9 8l-9 8" />
    </>
  );
};

const drop = () => (
  <>
    <path d="M180 28C180 28 126 104 126 148A54 54 0 0 0 234 148C234 104 180 28 180 28Z" stroke="#ff8b80" fill="#ff8b80" fillOpacity="0.16" strokeWidth="3.4" />
    <path d="M150 150A31 31 0 0 0 176 180" stroke="#ff8b80" />
    <path d="M92 66C66 66 84 116 58 122C84 128 66 178 92 178M268 66C294 66 276 116 302 122C276 128 294 178 268 178" strokeWidth="3.4" />
  </>
);

const drawings = { network, arm, dish, consensus, rings, blocks, wing, qubit, lock, fit, servers, pixels, chip, attention, curve, denoise, drop };
export type DrawingName = keyof typeof drawings;

export const ChalkDrawing = ({ name, className }: { name: DrawingName; className?: string }) => {
  const id = useId();
  return (
    <svg viewBox="0 0 360 240" aria-hidden className={className}>
      <Chalk id={id} />
      <LogoInk id="logo-ink" x2={360} y2={240} />
      <g filter={`url(#${id})`} fill="none" stroke="#dddce6" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">{drawings[name]()}</g>
    </svg>
  );
};

/** A Hohmann transfer: two short burns move a spacecraft from a low orbit to a high one. */
const TRANSFER = "M510 300A195 183.8 0 0 0 120 300";

export const OrbitDrawing = ({ className }: { className?: string }) => {
  const id = useId();
  return (
    <svg viewBox="90 10 580 640" role="img" aria-label="Chalk drawing of a spacecraft moving from a low orbit to a higher one with two burns" className={className}>
      <Chalk id={id} />
      <LogoInk id="logo-ink-orbit" x2={620} y2={420} />
      <g filter={`url(#${id})`} fill="none" stroke="#dddce6" strokeWidth="2.6" strokeLinecap="round" className="chalk-draw">
        <circle pathLength="1" cx="380" cy="300" r="46" strokeWidth="3.4" />
        <path pathLength="1" d="M346 318L398 258M352 334L418 272M368 344L425 292" strokeWidth="1.5" opacity="0.7" />
        <circle pathLength="1" cx="380" cy="300" r="130" />
        <circle pathLength="1" cx="380" cy="300" r="260" />
        <path pathLength="1" className="later" d={TRANSFER} stroke={ORBIT_ACCENT} strokeWidth="4" />
        <path pathLength="1" className="later" d="M510 292V226M500 242L510 224L520 242M120 308V374M110 358L120 376L130 358" stroke={ORBIT_ACCENT} strokeWidth="3" />
      </g>
      <g className="chalk-label" fill="#dddce6" fontFamily="'Instrument Serif', serif" fontStyle="italic" fontSize="30">
        <text x="528" y="250" fill={ORBIT_ACCENT}>Δv₁</text>
        <text x="138" y="368" fill={ORBIT_ACCENT}>Δv₂</text>
        <text x="486" y="420">r₁</text>
        <text x="545" y="528">r₂</text>
        <text x="380" y="628" textAnchor="middle" fontSize="32">Δv₁ = √(μ/r₁) · ( √(2r₂ / (r₁ + r₂)) − 1 )</text>
      </g>
      <circle className="chalk-craft" r="9" fill="#fff" style={{ offsetPath: `path("${TRANSFER}")`, offsetDistance: "100%" }} />
    </svg>
  );
};
