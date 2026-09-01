// Rasterize SVG art + build background PNGs for the PowerPoint deck.
const sharp = require('sharp');
const fs = require('node:fs');
const path = require('node:path');
const IMG = 'public/assets/images';
const OUT = 'pptx-build/assets';
fs.mkdirSync(OUT, { recursive: true });

const dark = '#04101f';

// A left-to-right dark scrim overlay (for hero / heavy slides where text sits left).
const leftScrim = (w, h) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
    <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#04101f" stop-opacity="0.9"/>
      <stop offset="0.42" stop-color="#04101f" stop-opacity="0.42"/>
      <stop offset="0.7" stop-color="#04101f" stop-opacity="0.05"/>
      <stop offset="1" stop-color="#04101f" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="b" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.55" stop-color="#04101f" stop-opacity="0"/>
      <stop offset="1" stop-color="#04101f" stop-opacity="0.6"/>
    </linearGradient></defs>
    <rect width="${w}" height="${h}" fill="url(#g)"/>
    <rect width="${w}" height="${h}" fill="url(#b)"/>
  </svg>`);

// Flat cinematic background: navy radial glow + faint mesh grid + vignette (TechGrid motif).
function flatBg(w, h, accent = '#3a7bd5') {
  let grid = '';
  for (let x = 0; x <= w; x += 46) grid += `<line x1="${x}" y1="0" x2="${x}" y2="${h}"/>`;
  for (let y = 0; y <= h; y += 46) grid += `<line x1="0" y1="${y}" x2="${w}" y2="${y}"/>`;
  return Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">
      <defs>
        <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0a2444"/><stop offset="0.6" stop-color="#071b33"/><stop offset="1" stop-color="#04101f"/>
        </linearGradient>
        <radialGradient id="glow" cx="18%" cy="8%" r="90%">
          <stop offset="0" stop-color="${accent}" stop-opacity="0.20"/><stop offset="0.5" stop-color="${accent}" stop-opacity="0"/>
        </radialGradient>
        <radialGradient id="vig" cx="50%" cy="46%" r="75%">
          <stop offset="0.55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.55"/>
        </radialGradient>
        <radialGradient id="mask" cx="50%" cy="42%" r="72%"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
        <mask id="m"><rect width="${w}" height="${h}" fill="url(#mask)"/></mask>
      </defs>
      <rect width="${w}" height="${h}" fill="url(#bg)"/>
      <rect width="${w}" height="${h}" fill="url(#glow)"/>
      <g stroke="${accent}" stroke-width="0.7" opacity="0.10" mask="url(#m)">${grid}</g>
      <rect width="${w}" height="${h}" fill="url(#vig)"/>
    </svg>`);
}

async function rasterize(svgPath, out, w, h, fit = 'cover') {
  await sharp(svgPath).resize(w, h, { fit }).png().toFile(path.join(OUT, out));
}

(async () => {
  // Flat backgrounds (three accents)
  for (const [name, accent] of [['bg-cobalt', '#3a7bd5'], ['bg-gold', '#e8b72e'], ['bg-orange', '#e96332']]) {
    await sharp(flatBg(1920, 1080, accent)).png().toFile(path.join(OUT, `${name}.png`));
  }

  // Hero (opening) = hero-convoy + left scrim
  await sharp(path.join(IMG, 'hero-convoy.svg'))
    .resize(1920, 1080, { fit: 'cover' })
    .composite([{ input: leftScrim(1920, 1080) }])
    .png().toFile(path.join(OUT, 'hero-opening.png'));

  // Heavy-lift background + left scrim
  await sharp(path.join(IMG, 'heavy-lift.svg'))
    .resize(1920, 1080, { fit: 'cover' })
    .composite([{ input: leftScrim(1920, 1080) }])
    .png().toFile(path.join(OUT, 'heavy-bg.png'));

  // Plain rasters (for cards / media)
  await rasterize(path.join(IMG, 'humanitarian-case.svg'), 'humanitarian.png', 1200, 675);
  await rasterize(path.join(IMG, 'heavy-lift.svg'), 'heavy-lift.png', 1200, 675);
  for (const n of ['hamburg-port', 'dubai-operations', 'central-asia-corridor', 'kabul-corridor', 'karachi-port']) {
    await rasterize(path.join(IMG, `${n}.svg`), `${n}.png`, 640, 800); // 3:4 crop for cards
    await rasterize(path.join(IMG, `${n}.svg`), `${n}-wide.png`, 900, 600);
  }

  // Logo icon on a dark disc for the intro/cover accent
  console.log('assets ready:', fs.readdirSync(OUT).join(', '));
})();
