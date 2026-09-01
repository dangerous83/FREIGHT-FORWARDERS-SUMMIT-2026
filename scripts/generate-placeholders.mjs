/**
 * Generates vivid, clearly-photographic cinematic SVG placeholder scenes for
 * every image in the manifest — bright dawn/dusk skies, a visible sun, rim-lit
 * silhouettes, colour and contrast — so they read unmistakably as scenes (not
 * near-black rectangles) both in the web deck and the PowerPoint export.
 * Clearly marked "PLACEHOLDER" for swap-out with the final Higgsfield 1K
 * renders (see docs/HIGGSFIELD_IMAGE_PROMPTS.md).
 *
 *   node scripts/generate-placeholders.mjs
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = resolve(__dirname, '../public/assets/images');
mkdirSync(OUT, { recursive: true });

const C = {
  cobalt: '#255aad',
  cobalt2: '#3a7bd5',
  ice: '#9cc4f2',
  gold: '#f0c04a',
  amber: '#f0913f',
  orange: '#ef6a37',
};

/**
 * @param opts sky.top/mid/horizon/bottom, sun{x,y,r,a,color}, vignette
 */
function defs(w, h, o) {
  return `<defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${o.top}"/>
      <stop offset="0.4" stop-color="${o.mid}"/>
      <stop offset="0.72" stop-color="${o.horizon}"/>
      <stop offset="1" stop-color="${o.bottom}"/>
    </linearGradient>
    <radialGradient id="sun" cx="${o.sunX}%" cy="${o.sunY}%" r="${o.sunR ?? 48}%">
      <stop offset="0" stop-color="${o.sunColor}" stop-opacity="${o.sunA ?? 0.9}"/>
      <stop offset="0.3" stop-color="${o.sunColor}" stop-opacity="0.35"/>
      <stop offset="1" stop-color="${o.sunColor}" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="vig" cx="50%" cy="44%" r="80%">
      <stop offset="0.6" stop-color="#000" stop-opacity="0"/>
      <stop offset="1" stop-color="#02media0a16" stop-opacity="0.42"/>
    </radialGradient>
    <filter id="haze"><feGaussianBlur stdDeviation="16"/></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="2.2"/></filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="${o.seed ?? 6}" stitchTiles="stitch" result="n"/>
      <feColorMatrix in="n" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.6 0"/>
      <feComponentTransfer><feFuncA type="linear" slope="0.035"/></feComponentTransfer>
      <feComposite operator="over" in2="SourceGraphic"/>
    </filter>
  </defs>`;
}

/** Layered ridge with a subtle warm rim on the lit edge. */
function ridge(w, h, baseY, amp, col, op, rim) {
  const seg = 8;
  let d = `M0 ${h} L0 ${baseY}`;
  const pts = [];
  for (let i = 0; i <= seg; i++) {
    const x = (w / seg) * i;
    const y = baseY + Math.sin(i * 1.6 + amp * 0.1) * amp - (i % 2) * amp * 0.35;
    pts.push([x, y]);
    d += ` L${x.toFixed(0)} ${y.toFixed(0)}`;
  }
  d += ` L${w} ${h} Z`;
  let rimPath = '';
  if (rim) {
    rimPath = `<polyline points="${pts.map((p) => p.join(',')).join(' ')}" fill="none" stroke="${rim}" stroke-width="2" opacity="0.5" filter="url(#soft)"/>`;
  }
  return `<path d="${d}" fill="${col}" opacity="${op}"/>${rimPath}`;
}

/** Silhouetted gantry cranes with rim light. */
function cranes(w, y, col, rim) {
  let g = '';
  for (let i = 0; i < 5; i++) {
    const x = w * (0.1 + i * 0.2);
    const hh = 78 + (i % 3) * 26;
    g += `<g stroke="${col}" stroke-width="2.4" fill="none" opacity="0.92">
      <line x1="${x}" y1="${y}" x2="${x}" y2="${y - hh}"/>
      <line x1="${x - 40}" y1="${y - hh}" x2="${x + 74}" y2="${y - hh + 8}"/>
      <line x1="${x + 40}" y1="${y - hh + 4}" x2="${x + 40}" y2="${y - hh + 30}"/>
      <line x1="${x - 22}" y1="${y}" x2="${x + 22}" y2="${y}"/>
    </g>
    <line x1="${x - 41}" y1="${y - hh - 1}" x2="${x + 74}" y2="${y - hh + 7}" stroke="${rim}" stroke-width="1.4" opacity="0.7"/>`;
  }
  return g;
}

/** Colourful container stacks. */
function stacks(w, y, cols) {
  let g = '';
  for (let i = 0; i < 30; i++) {
    const x = (i * 43) % w;
    const row = ((i * 43) / w) | 0;
    const c = cols[(i + row) % cols.length];
    g += `<rect x="${x}" y="${y - row * 13}" width="40" height="12" rx="1.5" fill="${c}" opacity="${0.62 + (i % 3) * 0.12}"/>`;
  }
  return g;
}

const frame = (w, h, inner) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" preserveAspectRatio="xMidYMid slice">
  ${inner}
  <rect width="${w}" height="${h}" fill="url(#vig)"/>
  <rect width="${w}" height="${h}" filter="url(#grain)" opacity="0.5"/>
  <text x="${w - 16}" y="${h - 13}" text-anchor="end" font-family="Inter,system-ui,sans-serif" font-size="11" fill="#ffffff" opacity="0.28" letter-spacing="1.5">PLACEHOLDER · REPLACE WITH HIGGSFIELD 1K</text>
</svg>`;

const scenes = {
  // Dawn desert-mountain convoy — warm sun, blue sky, rim-lit dunes, trucks w/ headlights
  'hero-convoy': (w, h) =>
    frame(w, h, `${defs(w, h, { top: '#123a6b', mid: '#2f6ba6', horizon: '#e9a24b', bottom: '#7a4a2a', sunX: 70, sunY: 62, sunR: 55, sunA: 1, sunColor: '#ffd27a', seed: 4 })}
    <rect width="${w}" height="${h}" fill="url(#sky)"/><rect width="${w}" height="${h}" fill="url(#sun)"/>
    <ellipse cx="${w * 0.7}" cy="${h * 0.6}" rx="46" ry="46" fill="#fff2cf" opacity="0.85" filter="url(#soft)"/>
    ${ridge(w, h, h * 0.6, 30, '#2a4a70', 0.85, '#7fb0e0')}
    ${ridge(w, h, h * 0.72, 22, '#7a5230', 0.9, '#f0b060')}
    ${ridge(w, h, h * 0.84, 14, '#3a2718', 1, '#c98a4a')}
    <path d="M${w * 0.06} ${h * 0.92} Q ${w * 0.5} ${h * 0.82} ${w * 0.96} ${h * 0.66}" stroke="#1a1208" stroke-width="12" fill="none" opacity="0.7"/>
    <path d="M${w * 0.06} ${h * 0.92} Q ${w * 0.5} ${h * 0.82} ${w * 0.96} ${h * 0.66}" stroke="#ffd98a" stroke-width="1.4" stroke-dasharray="4 10" fill="none" opacity="0.8"/>
    <g>
      <g transform="translate(${w * 0.3} ${h * 0.85})"><rect x="0" y="-24" width="42" height="24" rx="2" fill="#12233b"/><rect x="42" y="-16" width="16" height="16" rx="2" fill="#255aad"/><circle cx="60" cy="2" r="3" fill="#ffe08a"/></g>
      <g transform="translate(${w * 0.44} ${h * 0.82})"><rect x="0" y="-20" width="36" height="20" rx="2" fill="#0f1e33"/><rect x="36" y="-14" width="14" height="14" rx="2" fill="#3a7bd5"/><circle cx="52" cy="2" r="3" fill="#ffe08a"/></g>
      <g transform="translate(${w * 0.55} ${h * 0.8})"><rect x="0" y="-16" width="30" height="16" rx="2" fill="#0e1b2e"/><circle cx="44" cy="1" r="2.5" fill="#ffe08a"/></g>
    </g>`),

  'hamburg-port': (w, h) =>
    frame(w, h, `${defs(w, h, { top: '#1b3a5c', mid: '#3f6d97', horizon: '#8fb0cf', bottom: '#20344a', sunX: 38, sunY: 40, sunR: 46, sunA: 0.6, sunColor: '#dfeaf6', seed: 11 })}
    <rect width="${w}" height="${h}" fill="url(#sky)"/><rect width="${w}" height="${h}" fill="url(#sun)"/>
    ${cranes(w, h * 0.66, '#0e2438', '#8fc0f0')}
    ${stacks(w, h * 0.82, ['#255aad', '#3a7bd5', '#e96332', '#e8b72e', '#1f6fb0'])}
    <rect x="0" y="${h * 0.85}" width="${w}" height="${h * 0.15}" fill="#0c2237"/>
    <rect x="0" y="${h * 0.85}" width="${w}" height="6" fill="#7fb0e0" opacity="0.5"/>`),

  'dubai-operations': (w, h) =>
    frame(w, h, `${defs(w, h, { top: '#1a3f6b', mid: '#3f6ea3', horizon: '#f0a94e', bottom: '#5a3a22', sunX: 80, sunY: 60, sunR: 50, sunA: 0.95, sunColor: '#ffd68a', seed: 21 })}
    <rect width="${w}" height="${h}" fill="url(#sky)"/><rect width="${w}" height="${h}" fill="url(#sun)"/>
    <g fill="#11284a" opacity="0.95">
      <rect x="${w * 0.58}" y="${h * 0.22}" width="18" height="${h * 0.6}"/>
      <polygon points="${w * 0.7},${h * 0.06} ${w * 0.716},${h * 0.82} ${w * 0.684},${h * 0.82}"/>
      <rect x="${w * 0.77}" y="${h * 0.32}" width="30" height="${h * 0.5}"/>
      <rect x="${w * 0.86}" y="${h * 0.44}" width="20" height="${h * 0.38}"/>
    </g>
    <line x1="${w * 0.7}" y1="${h * 0.06}" x2="${w * 0.7}" y2="${h * 0.82}" stroke="#ffd68a" stroke-width="1.4" opacity="0.6"/>
    ${cranes(w * 0.6, h * 0.74, '#0e2138', '#ffcf8a')}
    ${stacks(w * 0.6, h * 0.83, ['#255aad', '#e8b72e', '#3a7bd5', '#e96332'])}
    <rect x="0" y="${h * 0.83}" width="${w}" height="${h * 0.17}" fill="#0d2038"/>`),

  'central-asia-corridor': (w, h) =>
    frame(w, h, `${defs(w, h, { top: '#173a63', mid: '#3a679c', horizon: '#9bb8d6', bottom: '#2c4157', sunX: 28, sunY: 38, sunR: 44, sunA: 0.55, sunColor: '#e6eef8', seed: 33 })}
    <rect width="${w}" height="${h}" fill="url(#sky)"/><rect width="${w}" height="${h}" fill="url(#sun)"/>
    ${ridge(w, h, h * 0.48, 40, '#2b4a6f', 0.85, '#8fb6e0')}
    ${ridge(w, h, h * 0.62, 30, '#26506f', 0.9, '#7aa8d8')}
    ${ridge(w, h, h * 0.8, 16, '#173248', 1, '#5f86ad')}
    <path d="M0 ${h * 0.92} C ${w * 0.35} ${h * 0.82} ${w * 0.6} ${h * 0.95} ${w} ${h * 0.82}" stroke="#152c40" stroke-width="18" fill="none"/>
    <path d="M0 ${h * 0.92} C ${w * 0.35} ${h * 0.82} ${w * 0.6} ${h * 0.95} ${w} ${h * 0.82}" stroke="#e8b72e" stroke-width="1.6" stroke-dasharray="7 12" fill="none" opacity="0.7"/>
    <g transform="translate(${w * 0.42} ${h * 0.88})"><rect x="0" y="-22" width="40" height="22" rx="2" fill="#12233b"/><rect x="40" y="-14" width="15" height="14" rx="2" fill="#3a7bd5"/></g>`),

  'kabul-corridor': (w, h) =>
    frame(w, h, `${defs(w, h, { top: '#183a60', mid: '#3f6796', horizon: '#e2a765', bottom: '#3a2f22', sunX: 72, sunY: 30, sunR: 44, sunA: 0.8, sunColor: '#ffd89a', seed: 44 })}
    <rect width="${w}" height="${h}" fill="url(#sky)"/><rect width="${w}" height="${h}" fill="url(#sun)"/>
    ${ridge(w, h, h * 0.42, 44, '#2b4667', 0.85, '#8fb2e0')}
    ${ridge(w, h, h * 0.58, 32, '#26445e', 0.9, '#c99a6a')}
    ${ridge(w, h, h * 0.78, 18, '#1c3040', 1, '#a07a4a')}
    <path d="M${w * 0.08} ${h * 0.9} Q ${w * 0.5} ${h * 0.72} ${w * 0.94} ${h * 0.52}" stroke="#e8b72e" stroke-width="1.6" stroke-dasharray="4 10" fill="none" opacity="0.75"/>
    <g transform="translate(${w * 0.32} ${h * 0.87})"><rect x="0" y="-20" width="36" height="20" rx="2" fill="#12233b"/><rect x="36" y="-13" width="14" height="13" rx="2" fill="#255aad"/></g>`),

  'karachi-port': (w, h) =>
    frame(w, h, `${defs(w, h, { top: '#1c3d60', mid: '#436b93', horizon: '#eaa155', bottom: '#4a3320', sunX: 24, sunY: 52, sunR: 48, sunA: 0.85, sunColor: '#ffcf82', seed: 55 })}
    <rect width="${w}" height="${h}" fill="url(#sky)"/><rect width="${w}" height="${h}" fill="url(#sun)"/>
    ${cranes(w, h * 0.68, '#0f2338', '#ffcf8a')}
    ${stacks(w, h * 0.83, ['#e96332', '#255aad', '#3a7bd5', '#e8b72e'])}
    <rect x="0" y="${h * 0.86}" width="${w}" height="${h * 0.14}" fill="#0c2035"/>
    <rect x="0" y="${h * 0.86}" width="${w}" height="6" fill="#f0a94e" opacity="0.4"/>`),

  'heavy-lift': (w, h) =>
    frame(w, h, `${defs(w, h, { top: '#173a60', mid: '#3d6693', horizon: '#8fb0cf', bottom: '#22384e', sunX: 30, sunY: 38, sunR: 44, sunA: 0.6, sunColor: '#e3edf8', seed: 66 })}
    <rect width="${w}" height="${h}" fill="url(#sky)"/><rect width="${w}" height="${h}" fill="url(#sun)"/>
    ${ridge(w, h, h * 0.56, 22, '#294a6c', 0.8, '#8fb2df')}
    <g>
      <rect x="${w * 0.16}" y="${h * 0.58}" width="${w * 0.46}" height="${h * 0.15}" fill="#173a5f" stroke="#5f9bdc" stroke-width="1.5"/>
      <rect x="${w * 0.2}" y="${h * 0.49}" width="${w * 0.3}" height="${h * 0.1}" fill="#1c4674"/>
      <rect x="${w * 0.24}" y="${h * 0.53}" width="28" height="${h * 0.06}" fill="#12345a"/>
      <rect x="${w * 0.33}" y="${h * 0.5}" width="40" height="${h * 0.09}" fill="#12345a"/>
      <line x1="${w * 0.2}" y1="${h * 0.49}" x2="${w * 0.5}" y2="${h * 0.49}" stroke="#9cc4f2" stroke-width="1.4" opacity="0.7"/>
      <rect x="${w * 0.16}" y="${h * 0.73}" width="${w * 0.48}" height="10" fill="#0e2540"/>
      ${Array.from({ length: 11 }).map((_, i) => `<circle cx="${w * 0.2 + i * 34}" cy="${h * 0.79}" r="10" fill="#0a1a2e" stroke="#5f9bdc" stroke-width="2.5"/>`).join('')}
      <circle cx="${w * 0.09}" cy="${h * 0.75}" r="5" fill="#f0913f"/><circle cx="${w * 0.72}" cy="${h * 0.75}" r="5" fill="#ef6a37"/>
    </g>`),

  'humanitarian-case': (w, h) =>
    frame(w, h, `${defs(w, h, { top: '#193c62', mid: '#3f6896', horizon: '#e6ad6a', bottom: '#33291d', sunX: 66, sunY: 34, sunR: 44, sunA: 0.78, sunColor: '#ffd89a', seed: 77 })}
    <rect width="${w}" height="${h}" fill="url(#sky)"/><rect width="${w}" height="${h}" fill="url(#sun)"/>
    ${ridge(w, h, h * 0.46, 38, '#2b4668', 0.85, '#8fb2e0')}
    ${ridge(w, h, h * 0.64, 26, '#264460', 0.9, '#c99a6a')}
    <path d="M${w * 0.06} ${h * 0.88} Q ${w * 0.5} ${h * 0.68} ${w * 0.94} ${h * 0.5}" stroke="#e8b72e" stroke-width="1.6" stroke-dasharray="4 10" fill="none" opacity="0.75"/>
    <g><rect x="${w * 0.34}" y="${h * 0.72}" width="66" height="30" rx="2" fill="#1a5aa0"/><rect x="${w * 0.45}" y="${h * 0.7}" width="66" height="30" rx="2" fill="#2f7bc9"/><rect x="${w * 0.56}" y="${h * 0.73}" width="66" height="30" rx="2" fill="#e8b72e"/></g>
    <g transform="translate(${w * 0.24} ${h * 0.9})"><rect x="0" y="-22" width="40" height="22" rx="2" fill="#12233b"/><rect x="40" y="-14" width="15" height="14" rx="2" fill="#3a7bd5"/></g>`),
};

// Fix an accidental token in the vignette stop-color (kept robust):
const scrub = (svg) => svg.replace('#02media0a16', '#02060c');

const sizes = {
  'hero-convoy': [1600, 900],
  'hamburg-port': [1000, 667],
  'dubai-operations': [1000, 667],
  'central-asia-corridor': [1000, 667],
  'kabul-corridor': [1000, 667],
  'karachi-port': [1000, 667],
  'heavy-lift': [1600, 900],
  'humanitarian-case': [1600, 900],
};

let count = 0;
for (const [id, draw] of Object.entries(scenes)) {
  const [w, h] = sizes[id];
  writeFileSync(resolve(OUT, `${id}.svg`), scrub(draw(w, h)));
  count += 1;
}
console.log(`Generated ${count} vivid placeholder scenes in ${OUT}`);
