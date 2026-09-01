/* Build the ILS Freight Forwarders Summit 2026 deck as a static 16:9 PPTX
   that mirrors the web presentation's design. */
const pptxgen = require('pptxgenjs');
const A = 'pptx-build/assets';

const C = {
  deep: '04101F', navy: '071B33', navy2: '0B2748',
  cobalt: '255AAD', cobalt2: '3A7BD5', gold: 'E8B72E', orange: 'E96332',
  white: 'FFFFFF', off: 'F6F8FB', sec: 'AEC0D6', muted: '7E92AA',
  card: '0E2745', cardLine: '244164', warn: 'F0A488',
};
const F = 'Arial';

const p = new pptxgen();
p.defineLayout({ name: 'ILS', width: 13.333, height: 7.5 });
p.layout = 'ILS';
p.author = 'ILS — International Logistic Services';
p.title = 'Freight Forwarders Summit 2026';

const W = 13.333, H = 7.5;
const t = (o) => ({ isTextBox: true, margin: 0, fontFace: F, ...o });

function kicker(s, text, x, y, color = C.cobalt2, w = 9) {
  s.addText(text.toUpperCase(), t({ x, y, w, h: 0.3, fontSize: 11, bold: true, color, charSpacing: 3, align: 'left' }));
}
function telemetry(s, label, color = C.cobalt2) {
  // subtle HUD-style corner brackets + label echoing the web TechGrid
  const b = 0.28, o = 0.42;
  const seg = (x, y, w, h) => s.addShape('line', { x, y, w, h, line: { color, width: 1.25, transparency: 45 } });
  seg(o, o, b, 0); seg(o, o, 0, b);                       // TL
  seg(W - o - b, o, b, 0); seg(W - o, o, 0, b);           // TR
  seg(o, H - o, b, 0); seg(o, H - o - b, 0, b);           // BL
  seg(W - o - b, H - o, b, 0); seg(W - o, H - o - b, 0, b); // BR
  s.addShape('ellipse', { x: 1.05, y: o - 0.03, w: 0.07, h: 0.07, fill: { color }, line: { type: 'none' } });
  s.addText(label.toUpperCase(), t({ x: 1.2, y: o - 0.12, w: 5, h: 0.24, fontSize: 8, bold: true, color, charSpacing: 2, transparency: 20 }));
}
function bg(s, path) { s.background = { path }; }

/* ------------------------------------------------------------------ 01 */
let s = p.addSlide();
bg(s, `${A}/hero-opening.png`);
kicker(s, 'Freight Forwarders Summit · 2026', 0.75, 0.85, C.cobalt2);
s.addText('WE DON’T\nDO EASY.', t({ x: 0.72, y: 1.55, w: 8.4, h: 2.9, fontSize: 74, bold: true, color: C.white, charSpacing: -1, lineSpacing: 66, align: 'left', shadow: { type: 'outer', color: '000000', blur: 12, offset: 6, angle: 90, opacity: 0.5 } }));
s.addText([
  { text: 'International Logistic Services\n', options: { bold: true, color: C.white } },
  { text: 'Dubai, since 2002', options: { color: C.sec } },
], t({ x: 0.75, y: 4.55, w: 7, h: 0.9, fontSize: 17, lineSpacing: 24 }));
s.addShape('roundRect', { x: 0.75, y: 5.65, w: 3.0, h: 0.62, rectRadius: 0.31, fill: { color: C.cobalt }, line: { type: 'none' }, shadow: { type: 'outer', color: '0A2A55', blur: 10, offset: 5, angle: 90, opacity: 0.7 } });
s.addText('Begin the Journey  →', t({ x: 0.75, y: 5.65, w: 3.0, h: 0.62, fontSize: 15, bold: true, color: C.white, align: 'center', valign: 'middle' }));
s.addImage({ path: 'public/logo/ils-logo-white.png', x: 11.35, y: 6.55, w: 1.35, h: 0.5, sizing: { type: 'contain', w: 1.35, h: 0.5 } });

/* ------------------------------------------------------------------ 02 */
s = p.addSlide();
bg(s, `${A}/bg-cobalt.png`);
telemetry(s, 'ILS · Industry Baseline');
kicker(s, 'Slide one of every pitch deck ever made', 0.75, 0.7);
s.addText('Every forwarder’s slide one', t({ x: 0.72, y: 1.05, w: 11, h: 0.9, fontSize: 40, bold: true, color: C.white, charSpacing: -0.5 }));
const svc = [
  ['Ocean Freight', 'FCL · LCL · Reefer', ['“Global coverage”', '“Competitive rates”', '“End-to-end visibility”']],
  ['Air Freight', 'Time-critical cargo', ['“Speed you can trust”', '“Priority handling”', '“Anywhere, overnight”']],
  ['Road Transport', 'Cross-border trucking', ['“Seamless door-to-door”', '“Reliable fleet”', '“Full track & trace”']],
];
const cw = 3.75, gap = 0.42, x0 = 0.75, cy = 2.55, ch = 3.0;
svc.forEach(([title, sub, cl], i) => {
  const x = x0 + i * (cw + gap);
  s.addShape('roundRect', { x, y: cy, w: cw, h: ch, rectRadius: 0.1, fill: { color: C.card }, line: { color: C.cardLine, width: 1 } });
  s.addShape('roundRect', { x: x + 0.35, y: cy + 0.35, w: 0.7, h: 0.7, rectRadius: 0.12, fill: { color: '17365F' }, line: { type: 'none' } });
  s.addText(['🚢', '✈️', '🚚'][i], t({ x: x + 0.35, y: cy + 0.35, w: 0.7, h: 0.7, fontSize: 20, color: C.cobalt2, align: 'center', valign: 'middle' }));
  s.addText(title, t({ x: x + 0.35, y: cy + 1.2, w: cw - 0.7, h: 0.4, fontSize: 20, bold: true, color: C.white }));
  s.addText(sub, t({ x: x + 0.35, y: cy + 1.62, w: cw - 0.7, h: 0.3, fontSize: 12, color: C.sec }));
  s.addText(cl.map((c, j) => ({ text: c, options: { color: C.muted, italic: true, breakLine: j < cl.length - 1 } })),
    t({ x: x + 0.35, y: cy + 2.05, w: cw - 0.7, h: 0.85, fontSize: 11.5, lineSpacing: 16 }));
});
s.addText('Sound familiar? That’s because it’s everyone’s slide.', t({ x: 0.75, y: 5.9, w: 11.8, h: 0.6, fontSize: 22, bold: true, color: C.white, align: 'center' }));

/* ------------------------------------------------------------------ 03 */
s = p.addSlide();
bg(s, `${A}/bg-cobalt.png`);
telemetry(s, 'ILS · Reach Is Table Stakes');
s.addText([
  { text: '200', options: { color: C.white } },
  { text: '+', options: { color: C.gold } },
], t({ x: 0.7, y: 1.9, w: 6.6, h: 3.0, fontSize: 200, bold: true, charSpacing: -4, align: 'left', valign: 'middle' }));
s.addText('Countries and territories in our network.', t({ x: 0.95, y: 4.9, w: 5.5, h: 0.8, fontSize: 18, color: C.sec }));
s.addText('So does the company sitting next to you.', t({ x: 7.7, y: 2.5, w: 5.0, h: 0.9, fontSize: 22, color: C.sec }));
s.addText([
  { text: 'Reach isn’t rare anymore. ', options: { color: C.white } },
  { text: 'What’s rare is where we actually go.', options: { color: C.gold } },
], t({ x: 7.7, y: 3.5, w: 5.0, h: 2.0, fontSize: 30, bold: true, lineSpacing: 34 }));

/* ------------------------------------------------------------------ 04  Corridor map */
s = p.addSlide();
bg(s, `${A}/bg-orange.png`);
telemetry(s, 'ILS · Corridor Telemetry', C.orange);
kicker(s, 'The route map', 0.75, 0.7, C.orange);
s.addText('The Corridor Nobody Else Wants', t({ x: 0.72, y: 1.05, w: 9.5, h: 0.9, fontSize: 38, bold: true, color: C.white, charSpacing: -0.5 }));
s.addText('Hamburg → Dubai → Central Asia → Kabul → Karachi', t({ x: 9.2, y: 1.2, w: 3.5, h: 0.6, fontSize: 11, color: C.sec, align: 'right' }));
// projection
const LON0 = 0, LON1 = 83, LAT0 = 19, LAT1 = 58, mX = 1.1, mY = 2.35, mW = 11.0, mH = 3.35;
const proj = (lat, lng) => ({ x: mX + ((lng - LON0) / (LON1 - LON0)) * mW, y: mY + ((LAT1 - lat) / (LAT1 - LAT0)) * mH });
const nodes = [
  ['Hamburg', 53.5511, 9.9937, 'above'],
  ['Dubai', 25.2048, 55.2708, 'below'],
  ['Central Asia', 41.2995, 69.2401, 'above'],
  ['Kabul', 34.5553, 69.2075, 'right'],
  ['Karachi', 24.8607, 67.0011, 'below'],
].map(([name, lat, lng, pos]) => ({ name, pos, ...proj(lat, lng) }));
// faint graticule
for (let gx = 0; gx <= 8; gx++) { const x = mX + (gx / 8) * mW; s.addShape('line', { x, y: mY, w: 0, h: mH, line: { color: '2B4C78', width: 0.5, transparency: 55 } }); }
for (let gy = 0; gy <= 3; gy++) { const y = mY + (gy / 3) * mH; s.addShape('line', { x: mX, y, w: mW, h: 0, line: { color: '2B4C78', width: 0.5, transparency: 55 } }); }
// corridor segments (cobalt -> orange)
const seg = [[0, 1, C.cobalt2], [1, 2, C.cobalt2], [2, 3, C.orange], [3, 4, C.orange]];
seg.forEach(([a, b, col]) => {
  const n1 = nodes[a], n2 = nodes[b];
  s.addShape('line', { x: n1.x, y: n1.y, w: n2.x - n1.x, h: n2.y - n1.y, line: { color: col, width: 2.5 } });
});
nodes.forEach((n) => {
  s.addShape('ellipse', { x: n.x - 0.18, y: n.y - 0.18, w: 0.36, h: 0.36, fill: { color: C.cobalt2 }, line: { color: '0A1E38', width: 1.5, transparency: 65 } });
  s.addShape('ellipse', { x: n.x - 0.09, y: n.y - 0.09, w: 0.18, h: 0.18, fill: { color: 'BCD6FB' }, line: { type: 'none' } });
  const lx = n.pos === 'right' ? n.x + 0.28 : n.x - 1.1;
  const ly = n.pos === 'below' ? n.y + 0.18 : n.pos === 'above' ? n.y - 0.5 : n.y - 0.15;
  const al = n.pos === 'right' ? 'left' : 'center';
  s.addText(n.name, t({ x: lx, y: ly, w: 2.2, h: 0.34, fontSize: 15, bold: true, color: C.white, align: al }));
});
s.addText('This is the map most competitors only view from a safe distance.', t({ x: 0.75, y: 6.55, w: 11.8, h: 0.5, fontSize: 18, bold: true, color: C.white, align: 'center' }));

/* ------------------------------------------------------------------ 05  Boots */
s = p.addSlide();
bg(s, `${A}/bg-cobalt.png`);
telemetry(s, 'ILS · Presence, Not Proximity');
s.addText('Boots on the ground.\nNot an agent list.', t({ x: 0.72, y: 0.65, w: 11, h: 1.4, fontSize: 34, bold: true, color: C.white, charSpacing: -0.5, lineSpacing: 38 }));
const locs = [
  ['hamburg-port', 'Hamburg', 'Germany · European gateway', 'ILS office'],
  ['dubai-operations', 'Dubai', 'UAE · Headquarters', 'ILS office'],
  ['central-asia-corridor', 'Central Asia', 'Regional hub · Overland', 'Regional hub'],
  ['kabul-corridor', 'Kabul', 'Afghanistan · Landlocked', 'Field ops'],
  ['karachi-port', 'Karachi', 'Pakistan · Seaport', 'ILS office'],
];
const lw = 2.28, lg = 0.19, lx0 = 0.75, ly0 = 2.35, imgH = 2.55, lch = 3.55;
locs.forEach(([img, name, meta, tag], i) => {
  const x = lx0 + i * (lw + lg);
  s.addShape('roundRect', { x, y: ly0, w: lw, h: lch, rectRadius: 0.08, fill: { color: C.card }, line: { color: C.cardLine, width: 1 } });
  s.addImage({ path: `${A}/${img}.png`, x: x + 0.06, y: ly0 + 0.06, w: lw - 0.12, h: imgH, sizing: { type: 'cover', w: lw - 0.12, h: imgH } });
  s.addText(tag.toUpperCase(), t({ x: x + 0.18, y: ly0 + imgH - 0.34, w: lw - 0.3, h: 0.24, fontSize: 8, bold: true, color: C.cobalt2, charSpacing: 1 }));
  s.addText(name, t({ x: x + 0.18, y: ly0 + imgH + 0.16, w: lw - 0.36, h: 0.34, fontSize: 16, bold: true, color: C.white }));
  s.addText(meta, t({ x: x + 0.18, y: ly0 + imgH + 0.52, w: lw - 0.36, h: 0.4, fontSize: 10, color: C.muted }));
});
s.addText('Our people. Our desks. Not a partner we call only when it gets hard.', t({ x: 0.75, y: 6.35, w: 11.8, h: 0.5, fontSize: 18, bold: true, color: C.white, align: 'center' }));

/* ------------------------------------------------------------------ 06  Receipts */
s = p.addSlide();
bg(s, `${A}/bg-gold.png`);
telemetry(s, 'ILS · Verified Record', C.gold);
kicker(s, 'The receipts', 0.75, 0.7, C.gold);
s.addText('Twenty years of finding a way through', t({ x: 0.72, y: 1.05, w: 11, h: 0.9, fontSize: 36, bold: true, color: C.white, charSpacing: -0.5 }));
const rec = [
  ['2002', C.cobalt2, 'Established in Dubai', 'Two decades of finding a way through.'],
  ['20+ yrs', C.cobalt2, 'Regional logistics experience', 'Hands-on operators, two decades of expertise.'],
  ['3 yrs', C.gold, 'Humanitarian cargo into Kabul', 'Every container, every milestone.'],
  ['Heavy Lift', C.orange, 'Refinery modules & project cargo', 'Permits, escorts, zero drama.'],
];
const rw = 2.85, rgp = 0.32, rx0 = 0.75, ry0 = 2.75, rch = 3.0;
rec.forEach(([val, col, label, desc], i) => {
  const x = rx0 + i * (rw + rgp);
  s.addShape('roundRect', { x, y: ry0, w: rw, h: rch, rectRadius: 0.1, fill: { color: C.card }, line: { color: C.cardLine, width: 1 } });
  s.addText(val, t({ x: x + 0.3, y: ry0 + 0.35, w: rw - 0.6, h: 1.0, fontSize: val.length > 5 ? 34 : 44, bold: true, color: col, charSpacing: -1, valign: 'middle' }));
  s.addText(label, t({ x: x + 0.3, y: ry0 + 1.55, w: rw - 0.6, h: 0.7, fontSize: 14, bold: true, color: C.white, lineSpacing: 17 }));
  s.addText(desc, t({ x: x + 0.3, y: ry0 + 2.25, w: rw - 0.6, h: 0.6, fontSize: 11, color: C.sec, lineSpacing: 14 }));
});

/* ------------------------------------------------------------------ 07  Case study */
s = p.addSlide();
bg(s, `${A}/bg-gold.png`);
telemetry(s, 'ILS · Relief Corridor', C.gold);
kicker(s, 'Case · Relief cargo into a landlocked corridor', 0.75, 0.7, C.gold);
s.addText('Moving what matters, where others won’t', t({ x: 0.72, y: 1.05, w: 7.6, h: 0.9, fontSize: 27, bold: true, color: C.white, charSpacing: -0.5 }));
const stages = [
  ['1', 'The Challenge', 'A destination most forwarders decline — landlocked, conflict-sensitive, multi-border.'],
  ['2', 'The Route', 'Corridor, not a single lane — sea, road and rail legs planned in advance.'],
  ['3', 'The Complexity', 'Multi-border customs, remote last-mile terrain, constant cross-time-zone coordination.'],
  ['4', 'The ILS Response', 'Our own desks and regional network route around disruption and hold permits in place.'],
  ['5', 'The Result', 'Relief cargo delivered where most competitors won’t go — repeatedly, over three years.'],
];
let sy = 2.35;
stages.forEach(([n, k, body]) => {
  s.addShape('ellipse', { x: 0.75, y: sy, w: 0.42, h: 0.42, fill: { color: n === '1' ? C.gold : C.cobalt }, line: { type: 'none' } });
  s.addText(n, t({ x: 0.75, y: sy, w: 0.42, h: 0.42, fontSize: 14, bold: true, color: n === '1' ? '3A2A00' : C.white, align: 'center', valign: 'middle' }));
  s.addText([
    { text: k + '   ', options: { bold: true, color: C.gold } },
    { text: body, options: { color: C.sec } },
  ], t({ x: 1.35, y: sy - 0.02, w: 6.5, h: 0.72, fontSize: 12.5, lineSpacing: 15, valign: 'middle' }));
  sy += 0.82;
});
// aside: image + testimonial
s.addImage({ path: `${A}/humanitarian.png`, x: 8.35, y: 1.35, w: 4.25, h: 2.15, sizing: { type: 'cover', w: 4.25, h: 2.15 } });
s.addShape('roundRect', { x: 8.35, y: 3.7, w: 4.25, h: 2.9, rectRadius: 0.08, fill: { color: C.card }, line: { color: 'A5522F', width: 1 } });
s.addText('⚠  UNVERIFIED · PLACEHOLDER — PENDING CLIENT APPROVAL', t({ x: 8.6, y: 3.9, w: 3.8, h: 0.3, fontSize: 8.5, bold: true, color: C.warn, charSpacing: 0.5 }));
s.addText('“We needed a partner who could handle Afghanistan and Central Asia without flinching. ILS has been moving our humanitarian shipments for three years — every container, every milestone.”',
  t({ x: 8.6, y: 4.25, w: 3.78, h: 1.7, fontSize: 12.5, italic: true, color: C.white, lineSpacing: 16 }));
s.addText([
  { text: 'Sarah Aldridge\n', options: { bold: true, color: C.white } },
  { text: 'Logistics Lead, Crescent Aid Foundation', options: { color: C.muted } },
], t({ x: 8.6, y: 6.0, w: 3.78, h: 0.5, fontSize: 10, lineSpacing: 13 }));

/* ------------------------------------------------------------------ 08  Heavy lift */
s = p.addSlide();
bg(s, `${A}/heavy-bg.png`);
kicker(s, 'Project & heavy cargo', 0.75, 0.7, C.orange);
s.addText('Complex cargo needs a plan, not just a truck', t({ x: 0.72, y: 1.05, w: 7.2, h: 1.3, fontSize: 30, bold: true, color: C.white, charSpacing: -0.5, lineSpacing: 34 }));
s.addText('Refinery modules, oversized units and project cargo aren’t moved — they’re engineered from survey to final delivery.',
  t({ x: 0.75, y: 2.35, w: 6.6, h: 0.8, fontSize: 14, color: C.sec, lineSpacing: 18 }));
const steps = [
  ['Route Survey', 'Physical survey — clearances, bridges, load-bearing points.'],
  ['Engineering Review', 'Load calcs, trailer configuration and structural checks.'],
  ['Permits', 'Oversize / overweight and cross-border authorisations.'],
  ['Escort Coordination', 'Police and pilot-vehicle escorts across each jurisdiction.'],
  ['Lifting Plan', 'Crane selection, rigging and lift sequencing, signed off.'],
  ['Final Delivery', 'Placement and hand-over — the plan executed, not improvised.'],
];
let hy = 3.35;
steps.forEach(([label, desc], i) => {
  s.addShape('roundRect', { x: 0.75, y: hy, w: 0.5, h: 0.5, rectRadius: 0.08, fill: { color: i === 0 ? C.orange : '15304F' }, line: { color: i === 0 ? C.orange : C.cardLine, width: 1 } });
  s.addText(String(i + 1).padStart(2, '0'), t({ x: 0.75, y: hy, w: 0.5, h: 0.5, fontSize: 12, bold: true, color: i === 0 ? '3A1500' : C.sec, align: 'center', valign: 'middle' }));
  s.addText([
    { text: label + '   ', options: { bold: true, color: C.white } },
    { text: desc, options: { color: C.sec } },
  ], t({ x: 1.42, y: hy, w: 6.0, h: 0.5, fontSize: 12.5, valign: 'middle', lineSpacing: 14 }));
  hy += 0.6;
});

/* ------------------------------------------------------------------ 09  Contrarian */
s = p.addSlide();
bg(s, `${A}/bg-orange.png`);
telemetry(s, 'ILS · The Statement', C.orange);
kicker(s, 'The statement', 0.75, 1.35, C.orange);
s.addText('ANYONE CAN GET A CONTAINER TO ROTTERDAM.', t({ x: 0.72, y: 1.75, w: 11.8, h: 1.3, fontSize: 40, bold: true, color: C.sec, charSpacing: -0.5, lineSpacing: 42 }));
s.addShape('line', { x: 0.75, y: 3.25, w: 4.6, h: 0, line: { color: C.orange, width: 2.5 } });
s.addText('WE GET IT TO KABUL.', t({ x: 0.72, y: 3.55, w: 11.9, h: 1.6, fontSize: 66, bold: true, color: C.white, charSpacing: -1 }));
s.addText('When your GPS says “route not found,” that’s when our phone rings.', t({ x: 0.75, y: 5.55, w: 10.5, h: 0.6, fontSize: 18, color: C.sec }));

/* ------------------------------------------------------------------ 10  Why ILS */
s = p.addSlide();
bg(s, `${A}/bg-cobalt.png`);
telemetry(s, 'ILS · Differential Analysis');
kicker(s, 'The genuine difference', 0.75, 0.7);
s.addText('Why ILS', t({ x: 0.72, y: 1.05, w: 6, h: 0.8, fontSize: 38, bold: true, color: C.white, charSpacing: -0.5 }));
s.addText('Not a longer service list. A different definition of what “possible” means.', t({ x: 0.75, y: 1.85, w: 11, h: 0.4, fontSize: 15, color: C.sec }));
const diffs = [
  ['Difficult trade corridors', 'We specialise where others stop.', 'The easy, high-volume lanes'],
  ['Regional knowledge', 'Two decades on the ground across the Gulf & C./S. Asia.', 'A global name, local strangers'],
  ['Teams on the ground', 'Our own people and desks.', 'An agent list'],
  ['Cross-border problem solving', 'Multi-border customs handled as one movement.', 'Handoffs and finger-pointing'],
  ['Heavy & project cargo', 'Refinery modules, permits, escorts, lifting plans.', 'Standard boxes only'],
  ['Humanitarian logistics', 'Relief cargo into destinations most networks decline.', 'Route not found'],
];
const colW = [4.9, 4.0, 3.0], hx = 0.75; let wy = 2.5;
s.addText('ILS', t({ x: hx + colW[0], y: 2.2, w: colW[1], h: 0.3, fontSize: 11, bold: true, color: C.cobalt2, charSpacing: 1 }));
s.addText('THE USUAL PITCH', t({ x: hx + colW[0] + colW[1], y: 2.2, w: colW[2], h: 0.3, fontSize: 11, bold: true, color: C.muted, charSpacing: 1 }));
diffs.forEach(([label, ils, gen], i) => {
  const y = wy + i * 0.72;
  if (i % 2 === 0) s.addShape('roundRect', { x: hx - 0.15, y: y - 0.08, w: 12.3, h: 0.66, rectRadius: 0.04, fill: { color: '0C2445' }, line: { type: 'none' } });
  s.addText(label, t({ x: hx, y, w: colW[0] - 0.2, h: 0.5, fontSize: 14, bold: true, color: C.white, valign: 'middle' }));
  s.addText([{ text: '✓  ', options: { color: C.cobalt2, bold: true } }, { text: ils, options: { color: C.sec } }],
    t({ x: hx + colW[0], y, w: colW[1] - 0.2, h: 0.5, fontSize: 11.5, valign: 'middle', lineSpacing: 13 }));
  s.addText([{ text: '✕  ', options: { color: C.muted, bold: true } }, { text: gen, options: { color: C.muted } }],
    t({ x: hx + colW[0] + colW[1], y, w: colW[2], h: 0.5, fontSize: 11.5, valign: 'middle', lineSpacing: 13 }));
});

/* ------------------------------------------------------------------ 11  Contact */
s = p.addSlide();
bg(s, `${A}/bg-gold.png`);
telemetry(s, 'ILS · Let’s Talk', C.gold);
kicker(s, 'Let’s talk', 0.75, 1.1, C.gold);
s.addText('LET’S MOVE\nWHAT MATTERS.', t({ x: 0.72, y: 1.5, w: 6.6, h: 2.2, fontSize: 52, bold: true, color: C.white, charSpacing: -1, lineSpacing: 52 }));
s.addText('ILS — Moving Cargo. Driving Trade. Since 2002.', t({ x: 0.75, y: 3.85, w: 6.2, h: 0.5, fontSize: 16, color: C.sec }));
s.addShape('roundRect', { x: 0.75, y: 4.65, w: 3.1, h: 0.6, rectRadius: 0.3, fill: { color: C.cobalt }, line: { type: 'none' } });
s.addText('Start a Conversation', t({ x: 0.75, y: 4.65, w: 3.1, h: 0.6, fontSize: 14, bold: true, color: C.white, align: 'center', valign: 'middle', hyperlink: { url: 'mailto:info@ilsmtc.com' } }));
const contacts = [
  ['WEBSITE', 'www.ilsmtc.com', 'https://www.ilsmtc.com'],
  ['EMAIL', 'info@ilsmtc.com', 'mailto:info@ilsmtc.com'],
  ['OFFICE', '+971 4 434 3800', 'tel:+97144343800'],
  ['MOBILE', '+971 50 466 5474', 'tel:+971504665474'],
];
const ccw = 2.85, ccg = 0.25, ccx = 7.35, ccy = 1.5, cch = 1.05;
contacts.forEach(([lab, val, url], i) => {
  const x = ccx + (i % 2) * (ccw + ccg);
  const y = ccy + Math.floor(i / 2) * (cch + ccg);
  s.addShape('roundRect', { x, y, w: ccw, h: cch, rectRadius: 0.08, fill: { color: C.card }, line: { color: C.cardLine, width: 1 } });
  s.addText(lab, t({ x: x + 0.25, y: y + 0.18, w: ccw - 0.5, h: 0.25, fontSize: 9, bold: true, color: C.muted, charSpacing: 1.5 }));
  s.addText(val, t({ x: x + 0.25, y: y + 0.46, w: ccw - 0.5, h: 0.4, fontSize: 15, bold: true, color: C.white, hyperlink: { url } }));
});
s.addShape('roundRect', { x: ccx, y: ccy + 2 * (cch + ccg), w: ccw * 2 + ccg, h: 1.35, rectRadius: 0.08, fill: { color: '0B2140' }, line: { color: C.cardLine, width: 1 } });
s.addText([
  { text: 'Business Central Tower\n', options: { bold: true, color: C.white } },
  { text: 'Office No. 2802 B\nMedia City, Dubai, UAE\n', options: { color: C.sec } },
  { text: 'P.O. Box 502344', options: { color: C.muted } },
], t({ x: ccx + 0.28, y: ccy + 2 * (cch + ccg) + 0.18, w: ccw * 2 + ccg - 0.5, h: 1.0, fontSize: 12.5, lineSpacing: 16 }));
s.addImage({ path: 'public/logo/ils-logo-white.png', x: 0.75, y: 6.55, w: 1.5, h: 0.5, sizing: { type: 'contain', w: 1.5, h: 0.5 } });
s.addText('ILS — International Logistic Services · Moving Cargo. Driving Trade. Since 2002.', t({ x: 2.4, y: 6.63, w: 8, h: 0.35, fontSize: 10, color: C.muted, valign: 'middle' }));

p.writeFile({ fileName: 'ILS-Freight-Forwarders-Summit-2026.pptx' }).then((f) => console.log('WROTE', f));
