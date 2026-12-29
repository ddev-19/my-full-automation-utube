// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, bird, tree, prog, ease, lerp, clamp, cloud, lotus, moon, temple, chip, pop, xdefs, rnd, blink, sway,
  MAN, WOMAN, QUEEN, MUNI, VAIKH,
  frame, bgForest, bgNight, bgPlain, bgWater, diya, bubble,
} from './mb3';

const mk = (s: number, fn: (a: number, d: number) => string, push = 0.035) => ({ dur }: { t0: number; dur: number }) => {
  const f = useCurrentFrame();
  const lt = f / 30, d = dur / 30;
  return (
    <Stage dur={dur} push={push}>
      <g dangerouslySetInnerHTML={{ __html: defs() + xdefs() + fn(lt + s, d) + frame() }} />
    </Stage>
  );
};
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (a: number, t: number, x: number, y: number, inner: string) => (a > t ? `<g transform="translate(${x},${y}) scale(${pop(a, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (a: number, on: boolean, k = 0) => (on ? 12 * Math.sin(a * 7 + k) : 0);
const between = (a: number, x: number, y: number) => a >= x && a < y;
const petals = (a: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((a * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(a * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((a * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const tears = (a: number, x: number, y: number, k = 0) => [0, 1, 2].map((i) => { const p = ((a * 0.9 + i / 3 + k) % 1); return `<path d="M${x + i * 6},${y + p * 60} c4,6 6,10 0,14 c-6,-4 -4,-8 0,-14Z" fill="#8cc4ee" ${S(1.5)} opacity="${(1 - p).toFixed(2)}"/>`; }).join('');

// ---- cast ----
const SAHU = { ...WOMAN, skin: '#d9915a' };
const NAN = { ...WOMAN, skin: '#eab88a', uttariya: MC.blue };
const ELD = { ...WOMAN, skin: '#c98a5a', bun: true, bunColor: '#f4f1ea' };
const PARV = { ...QUEEN, skin: '#e8b88c', crown: 'king' };
const GRAND = { ...MAN, skin: '#c98a5a', bun: true, bunColor: '#f4f1ea', beard: false };
const SONS = [0, 1, 2, 3, 4, 5, 6].map((i) => ({ ...MAN, skin: ['#d9915a', '#e0a06a', '#c98a5a', '#eab88a', '#d9915a', '#e6b07c', '#c98a5a'][i], uttariya: [MC.green, MC.red, MC.blue, MC.yellow, MC.saffron, MC.pink, MC.green][i], dhoti: [MC.white, MC.yellow, MC.white, MC.red, MC.white, MC.green, MC.yellow][i] }));
const DHAN = { skin: '#9fc3d6', crown: 'king', dhoti: MC.white, uttariya: MC.green };
const SON = SONS[1]; const DAUGH = { ...WOMAN, skin: '#eab88a' };

// ---- props ----
const sahi = (x: number, y: number, s = 1, flip = false, t = 0, o: any = {}) => {
  const n = 13; let sp = '';
  for (let i = 0; i < n; i++) { const an = (-172 + i * 14) * Math.PI / 180; const w = o.angry ? 3 * Math.sin(t * 40 + i) : 0; const x1 = 52 * Math.cos(an), y1 = -40 + 36 * Math.sin(an), x2 = (92 + w) * Math.cos(an), y2 = -40 + (74 + w) * Math.sin(an); sp += `<path d="M${(x1 - 7 * Math.sin(an)).toFixed(1)},${(y1 + 7 * Math.cos(an)).toFixed(1)} L${x2.toFixed(1)},${y2.toFixed(1)} L${(x1 + 7 * Math.sin(an)).toFixed(1)},${(y1 - 7 * Math.cos(an)).toFixed(1)}Z" fill="#4a3020" ${S(2)}/>`; }
  const eye = o.sleep ? `<path d="M64,-38 q6,5 12,0" fill="none" ${S(2.5)}/>` : `<circle cx="70" cy="-38" r="4" fill="${INK}"/>`;
  const brow = o.angry ? `<path d="M60,-48 L80,-40" ${S(3)}/>` : '';
  const mouth = o.smile ? `<path d="M80,-18 q8,8 16,-2" fill="none" ${S(2.5)}/>` : '';
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${sp}<ellipse cx="0" cy="-40" rx="62" ry="38" fill="#8a5a3a" ${S(4)}/>` +
    [-34, 30].map((lx) => `<rect x="${lx - 9}" y="-14" width="18" height="${14}" rx="5" fill="#6b4023" ${S(3)}/>`).join('') +
    `<ellipse cx="66" cy="-30" rx="28" ry="21" fill="#c79a66" ${S(4)}/><circle cx="92" cy="-28" r="5" fill="${INK}"/><path d="M52,-50 q4,-14 14,-8" fill="#c79a66" ${S(3)}/>${eye}${brow}${mouth}` +
    `<path d="M-20,-30 q20,12 40,0" fill="none" stroke="#6b4023" stroke-width="3"/></g>`;
};
const khurpi = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><line x1="0" y1="-10" x2="0" y2="-120" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/><path d="M-18,-6 L18,-6 L8,34 L-8,34Z" fill="#cfd6dc" ${S(3)}/></g>`;
const spark = (x: number, y: number, r: number, o = 1) => `<g transform="translate(${x},${y})" opacity="${o}"><path d="M0,${-r} L${r * 0.25},${-r * 0.25} L${r},0 L${r * 0.25},${r * 0.25} L0,${r} L${-r * 0.25},${r * 0.25} L${-r},0 L${-r * 0.25},${-r * 0.25}Z" fill="${MC.yellow}" ${S(2.5)}/></g>`;
const house = (x: number, base: number, s = 1, roof = MC.red, door = true) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-130" y="-170" width="260" height="170" fill="#f2d49a" ${S(5)}/><rect x="-130" y="-170" width="260" height="22" fill="url(#tri)"/><path d="M-160,-170 L0,-280 L160,-170Z" fill="${roof}" ${S(5)}/>${door ? `<path d="M-30,0 L-30,-80 Q0,-116 30,-80 L30,0Z" fill="#7a3a22" ${S(4)}/>` : ''}<circle cx="-85" cy="-100" r="20" fill="#fff6d8" ${S(3)}/><circle cx="85" cy="-100" r="20" fill="#fff6d8" ${S(3)}/></g>`;
const mound = (x: number, y: number, s = 1) => `<path d="M${x - 120 * s},${y} Q${x},${y - 90 * s} ${x + 120 * s},${y}Z" fill="#8a5a3a" ${S(4)}/>`;
const garuda = (x: number, y: number, s = 1, t = 0, flip = false) => { const w = 22 * Math.sin(t * 8); return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><g transform="rotate(${-w} -6 -24)"><path d="M-6,-24 C-40,-120 -140,-120 -190,-70 C-130,-70 -110,-40 -70,-6Z" fill="${MC.blue}" ${S(4)}/><path d="M-40,-60 C-80,-90 -120,-86 -150,-72" fill="none" stroke="${MC.yellow}" stroke-width="5"/></g><path d="M-44,-6 L-100,10 L-90,-14 L-104,-24 L-50,-30Z" fill="${MC.saffron}" ${S(3)}/><ellipse cx="0" cy="-10" rx="52" ry="36" fill="${MC.red}" ${S(4)}/><ellipse cx="14" cy="-2" rx="32" ry="22" fill="${MC.yellow}" ${S(3)}/><path d="M-6,22 l-6,22 M12,24 l6,22" ${S(5)}/><circle cx="58" cy="-44" r="23" fill="#fff6d8" ${S(4)}/><path d="M76,-52 C108,-50 112,-26 90,-20 C96,-32 88,-38 76,-36Z" fill="${MC.yellow}" ${S(3)}/><circle cx="62" cy="-50" r="4" fill="${INK}"/><path d="M40,-64 L46,-86 L56,-70 L66,-88 L72,-66Z" fill="${MC.saffron}" ${S(3)}/></g>`; };
const lock = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-22,-8 L-22,-30 Q0,-62 22,-30 L22,-8" fill="none" stroke="${INK}" stroke-width="9"/><rect x="-32" y="-10" width="64" height="48" rx="8" fill="${MC.red}" ${S(4)}/><circle cy="14" r="7" fill="${MC.yellow}" ${S(2)}/></g>`;
const karva = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 C-60,-50 -40,-90 -20,-100 L20,-100 C40,-90 60,-50 40,0Z" fill="#c8642a" ${S(4)}/><path d="M-30,-60 q30,16 60,0" fill="none" stroke="${MC.yellow}" stroke-width="6"/><path d="M-12,-100 L-14,-116 L14,-116 L12,-100Z" fill="#c8642a" ${S(3)}/><path d="M36,-52 q28,-6 38,-30" fill="none" stroke="#c8642a" stroke-width="10" stroke-linecap="round"/></g>`;
const star = (x: number, y: number, r: number, o = 1) => spark(x, y, r, o);
// the wall painting of Ahoi Mata (original Madhubani-style): sahi mother + cubs + stars + moon. p = drawing progress 0..1
const wallpaint = (x: number, y: number, s = 1, p = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-190" y="-170" width="380" height="340" rx="14" fill="#f4e6c4" ${S(5)}/><rect x="-176" y="-156" width="352" height="312" rx="8" fill="none" stroke="${MC.red}" stroke-width="3" stroke-dasharray="3 8"/>` +
  fade(prog(p, 0, 0.3), `<g transform="translate(0,-90)">${moon(0, 0, 26, 0.35)}</g>` + [-120, -70, 70, 120].map((sx, i) => spark(sx, -100 + (i % 2) * 22, 11)).join('')) +
  fade(prog(p, 0.25, 0.65), `<g transform="translate(-30,60) scale(1.1)">${sahi(0, 30, 1, false, 0, { smile: true })}</g>`) +
  [0, 1, 2, 3, 4, 5, 6].map((i) => fade(prog(p, 0.6 + i * 0.05, 0.7 + i * 0.05), `<g transform="translate(${-120 + i * 36},${108 + (i % 2) * 14}) scale(.8)">${sahi(0, 0, 0.22, false, 0, { sleep: false })}</g>`)).join('') + `</g>`;
const drop = (a: number, t0: number, x: number, y: number, col = '#8cc4ee') => (a > t0 ? `<path d="M${x},${y + ((a - t0) * 80) % 90} c8,12 10,20 0,26 c-10,-6 -8,-14 0,-26Z" fill="${col}" ${S(2)}/>` : '');
const sonRow = (n: number, x0: number, dx: number, y: number, sc: number, a: number, vis: (i: number) => number, walkOn = false) => SONS.slice(0, n).map((o, i) => { const v = vis(i); return v > 0 ? fade(v, fig(o, x0 + i * dx, y, sc, false, { armF: 8, armB: -6, legSwing: walkOn ? walk(a, true, i) : 0, eyeOpen: blink(a + i) })) : ''; }).join('');
const warmBg = (c = '#f7e2b0', f = MC.saffron) => bgPlain(c, f);
const dusk = (o: number) => `<rect width="${W}" height="${H}" fill="#2a1840" opacity="${clamp(o).toFixed(2)}"/>`;

// 1 seven sons leave
const A1 = mk(0, (a) => {
  let g = warmBg() + house(800, FL + 10, 0.8) + glow(180, 250, 140, 0.4);
  g += fig(SAHU, 190, FL + 40, 0.5, false, { armF: lerp(8, -60, prog(a, 2, 3)) + sway(a, 4, 3), armB: -6, headTilt: 10, eyeOpen: blink(a) });
  g += SONS.map((o, i) => fade(1 - prog(a, 4.2 + i * 0.2, 5.6 + i * 0.2), fig(o, 300 + i * 48 + lerp(0, 700, ease(prog(a, 1.8 + i * 0.12, 6.3))), FL + 40, 0.24, false, { armF: 8, armB: -6, legSwing: walk(a, a > 1.8 + i * 0.12 && a < 6.3, i) }))).join('');
  g += at(a, 0.3, 480, 90, chip(0, 0, 'एक साल', MC.red, 34));
  return g;
});
// 2 digging
const A2 = mk(6.83, (a) => {
  let g = bgForest(a) + mound(560, FL - 10, 1.2);
  const sw = Math.sin(a * 6);
  g += fig(SAHU, 330, FL + 30, 0.5, false, { armF: -50 + 25 * sw, armB: -30 + 20 * sw, headTilt: 12, eyeOpen: blink(a) });
  g += khurpi(430 + 6 * sw, FL + 10 + 10 * sw, 0.9, -20 + 20 * sw);
  g += `<g transform="translate(180,${FL + 30})"><path d="M-50,0 C-60,-40 -40,-60 0,-60 C40,-60 60,-40 50,0Z" fill="#b3541e" ${S(4)}/><ellipse cy="-58" rx="38" ry="10" fill="#8a5a3a" ${S(3)}/></g>`;
  for (let i = 0; i < 6; i++) { const p = ((a * 1.6 + i / 6) % 1); g += `<circle cx="${440 + 40 * p * (i % 2 ? 1 : -0.5) + i * 8}" cy="${FL - 10 - 70 * Math.sin(p * Math.PI)}" r="${5 - 2 * p}" fill="#8a5a3a" ${S(1.5)}/>`; }
  g += at(a, 9.0, 760, 120, chip(0, 0, 'मिट्टी', '#8a5a3a', 30));
  return g;
});
// 3 questions
const A3 = mk(12.86, (a) => {
  let g = warmBg('#f4dcae');
  g += fig(SAHU, 300, FL + 40, 0.5, false, { armF: lerp(8, -100, prog(a, 16, 17)), armB: lerp(-6, -100, prog(a, 16, 17)), headTilt: 14 * Math.sin(a), eyeOpen: blink(a) });
  g += at(a, 13.0, 380, 150, T(0, 0, '?', 120, MC.red)) + at(a, 14.0, 520, 120, T(0, 0, '?', 80, MC.maroon));
  if (a > 16.0) {
    const k = prog(a, 16.0, 18.5);
    g += `<path d="M560,${FL + 30} Q700,${FL - 60} 860,${FL - 120}" fill="none" stroke="#fff0c4" stroke-width="40" stroke-linecap="round" opacity="${k * 0.8}" stroke-dasharray="1000" stroke-dashoffset="${(1 - k) * 1000}"/>`;
    g += glow(860, FL - 150, 90 * k + 10, k) + diya(860, FL - 110, 1.1, a);
    g += at(a, 17.2, 640, 150, T(0, 0, '?', 90, MC.green));
  }
  return g;
});
// 4 title: Ahoi wall painting
const A4 = mk(19.26, (a) => {
  let g = bgNight(a, 'nightg') + glow(480, 240, 300, 0.45);
  g += at(a, 19.4, 480, 230, wallpaint(0, 0, 1.0, prog(a, 19.4, 22.5)));
  g += at(a, 22.4, 480, 470, chip(0, 0, 'अहोई अष्टमी', MC.red, 36));
  return g;
});
// 5 calendar timeline
const A5 = mk(25.27, (a) => {
  let g = bgPlain('#f7e2b0', '#f7e2b0');
  const gp = ease(prog(a, 25.4, 34));
  g += `<line x1="100" y1="330" x2="${100 + 770 * gp}" y2="330" stroke="${MC.maroon}" stroke-width="8" stroke-linecap="round"/>`;
  g += at(a, 25.4, 480, 80, chip(0, 0, 'कार्तिक · कृष्ण पक्ष', MC.saffron, 28));
  g += at(a, 29.2, 120, 240, karva(0, 90, 1.0)) + at(a, 29.2, 120, 400, chip(0, 0, 'करवा चौथ', MC.red, 22));
  g += at(a, 26.96, 360, 210, moon(0, 0, 62, 0.5)) + at(a, 28.9, 360, 400, chip(0, 0, 'अष्टमी', MC.blue, 24));
  g += at(a, 31.72, 840, 240, diya(0, 40, 1.6, a)) + at(a, 31.72, 840, 400, chip(0, 0, 'दिवाली', MC.saffron, 22));
  g += at(a, 30.2, 240, 290, chip(0, 0, '+४', MC.green, 22)) + at(a, 32.6, 600, 290, chip(0, 0, '+८', MC.green, 22));
  [120, 360, 840].forEach((x) => { g += `<circle cx="${x}" cy="330" r="12" fill="${MC.yellow}" ${S(3)}/>`; });
  return g;
});
// 6 date page
const A6 = mk(34.75, (a) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="30" y="30" width="900" height="460" fill="url(#dotsW)" opacity=".15"/>`;
  g += glow(480, 270, 300, 0.4);
  g += at(a, 34.8, 480, 270, `<rect x="-180" y="-190" width="360" height="380" rx="22" fill="${MC.cream}" ${S(5)}/><rect x="-180" y="-190" width="360" height="90" rx="22" fill="${MC.red}" ${S(5)}/>${T(0, -122, 'अक्टूबर', 48, MC.cream, 'Hind')}${T(0, 60, '२२', 170, MC.maroon)}<circle cx="-110" cy="-196" r="12" fill="${INK}"/><circle cx="110" cy="-196" r="12" fill="${INK}"/>`);
  g += at(a, 38.16, 480, 470, chip(0, 0, 'शुक्रवार', MC.saffron, 32));
  return g;
});
// 7 fasting day -> star-time
const A7 = mk(40.2, (a) => {
  const sx = lerp(100, 860, prog(a, 40.5, 47)), sy = 360 - 250 * Math.sin(Math.PI * prog(a, 40.5, 47));
  let g = bgPlain('#cfe6f5', '#c9a25e') + sunFace(sx, sy, 38) + cloud(300, 120, 0.7) + cloud(700, 90, 0.6);
  g += house(820, FL + 10, 0.6);
  g += dusk(prog(a, 45.6, 48));
  if (a > 46.5) { const r = rnd(9); for (let i = 0; i < 18; i++) { const x = 40 + r() * 880, y = 30 + r() * 220; g += at(a, 46.6 + i * 0.12, x, y, spark(0, 0, 8 + (i % 3) * 3)); } }
  g += fig(SAHU, 360, FL + 40, 0.52, false, { armF: lerp(-100, -100, 1), armB: -100, headTilt: a > 46.5 ? -14 : 6, eyeOpen: blink(a) });
  g += at(a, 43.88, 620, FL + 20, `<ellipse rx="70" ry="14" fill="${MC.cream}" ${S(4)}/><ellipse rx="52" ry="8" fill="#fff"/>`);
  return g;
});
// 8 'Ahoi' = protection from misfortune
const A8 = mk(49.72, (a) => {
  let g = warmBg('#f1d9a8');
  g += at(a, 49.8, 480, 70, T(0, 0, 'अहोई', 60, MC.red));
  const k = prog(a, 53.9, 56);
  const cx = lerp(-140, 150, ease(prog(a, 50.6, 53.8))) - 80 * k;
  g += `<g opacity="${1 - k}">` + cloud(cx, 190, 1.4, '#6b6b7a') + `<path d="M${cx - 30},${215} l-8,34 M${cx},${222} l-6,40 M${cx + 30},${215} l-4,32" stroke="#6b6b7a" stroke-width="5"/></g>`;
  g += fig(SAHU, 520, FL + 40, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(a) }) + fig(SON, 640, FL + 40, 0.26, true, { armF: 8, armB: -6, eyeOpen: blink(a + 1) });
  if (a > 53.5) { const o = prog(a, 53.5, 54.8); g += `<ellipse cx="590" cy="${FL - 80}" rx="${200 * o + 1}" ry="${230 * o + 1}" fill="none" stroke="${MC.yellow}" stroke-width="10" opacity="${0.9 * o}"/>` + glow(590, FL - 80, 220 * o, 0.4); }
  return g;
});
// 9 grandmother tells the folk tale
const A9 = mk(57.29, (a) => {
  let g = bgNight(a, 'nightg') + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#7a4a2a"/>`;
  g += glow(480, 320, 300, 0.35) + diya(480, FL + 40, 1.4, a);
  g += seated(GRAND, 250, FL - 10, 0.5, false, { armF: -50 + sway(a, 14, 3), armB: -10, eyeOpen: blink(a) }, {}, MC.saffron);
  g += seated(ELD, 160, FL + 30, 0.34, false, { armF: 8, armB: -6, eyeOpen: blink(a + 1) }, {}, MC.red);
  [[700, SON], [780, DAUGH], [860, SONS[3]]].forEach(([x, o], i) => { g += seated(o, x, FL + 10, 0.3, true, { armF: 8, armB: -6, headTilt: 8 * Math.sin(a * 1.5 + i), eyeOpen: blink(a + i) }, {}, [MC.saffron, MC.red, MC.green][i]); });
  g += at(a, 60.88, 480, 80, chip(0, 0, 'लोक कथा', MC.red, 34));
  return g;
});
// 10 the moneylender's wife and seven sons
const A10 = mk(69.34, (a) => {
  let g = warmBg() + house(760, FL + 10, 0.85);
  g += fig(SAHU, 220, FL + 40, 0.52, false, { armF: lerp(8, -40, prog(a, 70, 71)), armB: -6, eyeOpen: blink(a) });
  SONS.forEach((o, i) => { if (a > 73.8 + i * 0.12) g += `<g transform="translate(${340 + i * 52},${FL + 40}) scale(${pop(a, 73.8 + i * 0.12)})">${fig(o, 0, 0, 0.26, false, { armF: 8, armB: -6, eyeOpen: blink(a + i) })}</g>`; });
  g += at(a, 69.5, 220, 90, chip(0, 0, 'साहूकार की पत्नी', MC.red, 24));
  g += at(a, 74.0, 520, 150, chip(0, 0, '७ बेटे', MC.green, 28));
  return g;
});
// 11 diwali near, cleaning, then to the mine
const A11 = mk(75.92, (a) => {
  let g = '';
  if (a < 81.96) {
    g = warmBg() + `<rect x="300" y="120" width="420" height="${FL - 120}" fill="#e8d2a0" ${S(5)}/>`;
    const k = prog(a, 77.8, 81); g += `<rect x="300" y="120" width="${420 * k}" height="${FL - 120}" fill="#a97a4a" opacity=".55"/>`;
    for (let i = 0; i < 6; i++) g += diya(120 + i * 144, FL + 60, 0.9, a + i);
    g += fig(SAHU, 220, FL + 20, 0.5, false, { armF: -70 + 25 * Math.sin(a * 5), armB: -30, eyeOpen: blink(a) });
    g += at(a, 76.0, 760, 100, chip(0, 0, 'दिवाली आने वाली', MC.saffron, 26));
    g += at(a, 78.4, 640, 90, `<g>` + karva(0, 0, 0.0001) + `<path d="M-40,0 C-50,-30 -30,-50 0,-50 C30,-50 50,-30 40,0Z" fill="#b3541e" ${S(4)}/><ellipse cy="-48" rx="30" ry="8" fill="#8a5a3a" ${S(3)}/></g>`);
  } else {
    g = bgForest(a) + mound(640, FL - 10, 1.1);
    const x = lerp(-60, 400, ease(prog(a, 82, 84.6)));
    const dig = a > 84.4;
    const sw = dig ? Math.sin(a * 6) : 0;
    g += fig(SAHU, x, FL + 30, 0.5, false, { armF: dig ? -50 + 25 * sw : 8, armB: dig ? -30 + 20 * sw : -6, headTilt: dig ? 12 : 0, legSwing: walk(a, a < 84.6), eyeOpen: blink(a) });
    if (dig) g += khurpi(x + 100 + 6 * sw, FL + 10 + 10 * sw, 0.9, -20 + 20 * sw);
    g += at(a, 82.2, 700, 120, chip(0, 0, 'खदान', '#8a5a3a', 28));
  }
  return g;
});
// 12 under the soil: the sahi burrow
const burrowBg = (a: number) => {
  let g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/><rect x="0" y="300" width="${W}" height="${H}" fill="#9a6a3a"/><path d="M0,300 Q480,284 960,300" fill="none" stroke="#5a8a3a" stroke-width="16"/>`;
  g += `<ellipse cx="500" cy="410" rx="170" ry="70" fill="#4a2c18" ${S(5)}/><path d="M500,340 L500,300" stroke="#4a2c18" stroke-width="40"/>`;
  return g;
};
const A12 = mk(86.98, (a) => {
  let g = burrowBg(a);
  g += fig(SAHU, 240, 306, 0.4, false, { armF: -50 + 20 * Math.sin(a * 5), armB: -30, headTilt: 12, eyeOpen: blink(a) });
  g += sahi(500, 450, 0.5, false, a, { sleep: true });
  g += at(a, 90.84, 500, 250, chip(0, 0, 'स्याहू = साही', '#8a5a3a', 26));
  const k = prog(a, 91.5, 93.1);
  g += khurpi(500, lerp(130, 300, k * k), 1.0, 0);
  return g;
});
// 13 strike, baby lost, shock
const A13 = mk(93.14, (a) => {
  let g = burrowBg(a);
  const hit = a > 93.3;
  const flash = prog(a, 93.3, 93.6) * (1 - prog(a, 93.7, 94.6));
  g += khurpi(500, hit ? 330 : 300, 1.0, 0);
  g += fade(1 - prog(a, 98.3, 100.2), `<g transform="rotate(${a > 94.6 ? 75 : 0} 500 440)">${sahi(500, 450, 0.5, false, a, { sleep: a > 94.6 })}</g>`);
  g += spark(500, 400, 60 * flash, flash);
  if (a > 98.3) g += `<g transform="translate(500,${430 - 60 * prog(a, 98.3, 101)})" opacity="${1 - prog(a, 100, 101.5)}">${glow(0, 0, 40, 0.8)}${spark(0, 0, 14)}</g>`;
  const sh = a > 100.3;
  g += fig(SAHU, 240, 306, 0.4, false, { armF: sh ? -110 : -50, armB: sh ? -110 : -30, headTilt: sh ? -10 : 12, eyeOpen: sh ? 1 : blink(a) });
  if (sh) g += at(a, 100.4, 330, 150, T(0, 0, '!', 90, MC.red));
  return g;
});
// 14 sahi mother returns
const A14 = mk(106.84, (a) => {
  let g = bgForest(a) + `<rect width="${W}" height="${H}" fill="#2a1840" opacity=".25"/>`;
  g += mound(300, FL - 10, 0.9);
  g += `<g transform="rotate(75 470 ${FL + 20})">${sahi(470, FL + 30, 0.55, false, 0, { sleep: true })}</g>`;
  const x = lerp(1100, 640, ease(prog(a, 107.0, 109.2)));
  g += sahi(x, FL + 40, 1.0, true, a, {});
  g += tears(a, x - 100, FL - 60) + (a > 110 ? tears(a, x - 112, FL - 60, 0.3) : '');
  return g;
});
// 15 curse: kokh bound
const A15 = mk(112.77, (a) => {
  const pulse = 0.12 + 0.08 * Math.sin(a * 6);
  let g = bgForest(a) + `<rect width="${W}" height="${H}" fill="${MC.red}" opacity="${a > 114.5 ? pulse : 0}"/>`;
  g += sahi(740, FL + 40, 1.2, true, a, { angry: a > 113 });
  g += fig(SAHU, 240, FL + 40, 0.5, false, { armF: 30, armB: 20, headTilt: 22, eyeOpen: 0.3 });
  g += at(a, 114.9, 240, 130, lock(0, 0, 1.4));
  return g;
});
// 16 the sons are lost one by one
const A16 = mk(120.18, (a) => {
  const gone = (i: number) => [123.1, 126.05, 127.22, 130.1, 130.7, 131.3, 131.9][i];
  let g = warmBg('#e8d9bf', '#9a7a5a') + house(790, FL + 10, 0.8, '#6b6b7a');
  g += fig(SAHU, 190, FL + 40, 0.5, false, { armF: 8, armB: -6, headTilt: 12 + (a > 128 ? 10 : 0), eyeOpen: a > 128 ? 0.3 : blink(a) });
  SONS.forEach((o, i) => { const v = 1 - prog(a, gone(i), gone(i) + 0.9); if (v > 0) g += fade(v, `<g transform="translate(0,${-30 * (1 - v)})">${fig(o, 330 + i * 56, FL + 40, 0.26, false, { armF: 8, armB: -6, headTilt: a > gone(i) - 1.2 ? 14 : 0, eyeOpen: blink(a + i) })}</g>` + (a > gone(i) ? spark(330 + i * 56, FL - 100 - 40 * prog(a, gone(i), gone(i) + 0.9), 8, v) : '')); });
  g += dusk(0.15 + 0.35 * prog(a, 123, 132));
  g += at(a, 130.4, 480, 80, chip(0, 0, '१ साल', MC.maroon, 30));
  return g;
});
// 17 weeping, going to the elders
const A17 = mk(133.23, (a) => {
  let g = warmBg('#efe0c0', '#b98a5a') + tree(80, FL - 10, 0.5);
  const x = lerp(260, 470, ease(prog(a, 138.5, 140.4)));
  g += fig(SAHU, x, FL + 40, 0.52, false, { armF: lerp(-100, 8, prog(a, 138.2, 138.8)), armB: -100, headTilt: a < 138.4 ? 24 : 8, legSwing: walk(a, a > 138.5 && a < 140.4), eyeOpen: a < 138.4 ? 0.2 : blink(a) });
  if (a < 138.6) g += tears(a, x + 30, FL - 200);
  g += seated(ELD, 700, FL + 20, 0.4, true, { armF: -40 + sway(a, 10, 3), armB: -6, eyeOpen: blink(a) }, {}, MC.saffron) + seated({ ...ELD, uttariya: MC.green }, 820, FL + 30, 0.36, true, { armF: 8, armB: -6, eyeOpen: blink(a + 1) }, {}, MC.red) + seated({ ...ELD, skin: '#b97a4a' }, 590, FL + 40, 0.34, true, { armF: 8, armB: -6, eyeOpen: blink(a + 2) }, {}, MC.green);
  g += at(a, 136.7, 700, 90, chip(0, 0, 'बुज़ुर्ग औरतें', MC.green, 26));
  return g;
});
// 18 advice: a way opens
const A18 = mk(141.07, (a) => {
  let g = warmBg('#f4dcae');
  if (a > 146.7) { const k = prog(a, 146.7, 149.5); g += `<path d="M440,${FL + 70} Q700,${FL + 20} 860,${FL - 130}" fill="none" stroke="#fff0c4" stroke-width="44" stroke-linecap="round" opacity=".9" stroke-dasharray="900" stroke-dashoffset="${(1 - k) * 900}"/>` + glow(860, FL - 150, 90 * k, k) + at(a, 148.6, 860, FL - 190, diya(0, 0, 1.2, a)); }
  g += fig(ELD, 560, FL + 40, 0.5, true, { armF: -50 + sway(a, 12, 3), armB: -6, eyeOpen: blink(a) });
  g += fig(SAHU, 330, FL + 70, 0.44, false, { armF: lerp(8, -100, prog(a, 143, 144)), armB: lerp(-6, -100, prog(a, 143, 144)), headTilt: 18, eyeOpen: 0.3 });
  g += tears(a, 360, FL - 140);
  g += at(a, 146.7, 700, 110, chip(0, 0, 'माफ़ी का रास्ता', MC.green, 28));
  return g;
});
// 19 paint the wall + puja
const A19 = mk(150.87, (a) => {
  let g = warmBg('#efe0c0', '#c9a25e');
  g += at(a, 151.0, 560, 230, wallpaint(0, 0, 1.0, prog(a, 151.4, 155.2)));
  g += fig(SAHU, 260, FL + 40, 0.52, false, { armF: -60 + 20 * Math.sin(a * 4), armB: -20, headTilt: 6, eyeOpen: blink(a) });
  g += at(a, 151.5, 820, 120, moon(0, 0, 46, 0.5));
  g += at(a, 151.6, 820, 190, chip(0, 0, 'अष्टमी', MC.blue, 22));
  if (a > 156.2) g += at(a, 156.3, 790, FL + 10, `<ellipse rx="80" ry="16" fill="${MC.cream}" ${S(4)}/>${diya(-30, -4, 0.8, a)}${diya(30, -4, 0.8, a + 1)}`);
  return g;
});
// 20 Parvati
const A20 = mk(159.87, (a) => {
  let g = bgNight(a, 'nightg') + glow(480, 240, 320, 0.55 + 0.1 * Math.sin(a * 3)) + cloud(180, 330, 1.2) + cloud(790, 350, 1.3);
  g += lotus(480, FL + 90, 1.4);
  g += fade(prog(a, 160.0, 161), fig(PARV, 480, FL + 40, 0.58, false, { armF: -40 + sway(a, 5, 2), armB: -6, eyeOpen: blink(a) }));
  g += at(a, 162.34, 480, 60, chip(0, 0, 'देवी पार्वती', MC.red, 30));
  return g;
});
// 21 she does as told: fasting day
const A21 = mk(165.09, (a) => {
  const k = prog(a, 165.2, 170);
  const sx = lerp(100, 860, k), sy = 330 - 220 * Math.sin(Math.PI * k);
  let g = bgPlain('#cfe6f5', '#c9a25e') + sunFace(sx, sy, 34) + dusk(prog(a, 169.2, 171.5) * 0.5);
  g += at(a, 165.4, 700, 240, wallpaint(0, 0, 0.75, 1));
  const kneel = a > 169.96;
  g += fig(SAHU, kneel ? 380 : 300, FL + 40 + (kneel ? 40 : 0), 0.5, false, { armF: kneel ? -100 : -60, armB: kneel ? -100 : -20, headTilt: kneel ? 24 : 6, eyeOpen: kneel ? 0.2 : blink(a) });
  if (kneel) g += tears(a, 410, FL - 130);
  g += at(a, 167.2, 480, FL + 70, `<ellipse rx="70" ry="14" fill="${MC.cream}" ${S(4)}/>`);
  return g;
});
// 22 blessing: lap is full again
const A22 = mk(172.59, (a) => {
  let g = bgNight(a, 'nightg') + glow(250, 230, 240, 0.5);
  g += cloud(250, 340, 1.0) + fade(prog(a, 172.7, 173.7), fig(PARV, 250, 330, 0.3, false, { armF: -50, armB: -6, eyeOpen: blink(a) }));
  g += `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#7a4a2a"/>`;
  g += sahi(820, FL + 30, 0.9, true, a, { smile: a > 176.6, sleep: false });
  g += fig(SAHU, 480, FL + 40, 0.5, false, { armF: a > 179 ? -60 : -100, armB: a > 179 ? -40 : -100, headTilt: a > 179 ? -4 : 14, eyeOpen: blink(a) });
  SONS.forEach((o, i) => { if (a > 179.1 + i * 0.2) g += `<g transform="translate(${330 + i * 56 + (i > 3 ? 100 : 0)},${FL + 60}) scale(${pop(a, 179.1 + i * 0.2)})">${fig(o, 0, 0, 0.24, false, { armF: 8, armB: -6, eyeOpen: blink(a + i) })}</g>`; });
  if (a > 179.1) g += petals(a, 5, 24);
  return g;
});
// 23 every year: women gather
const A23 = mk(182.24, (a) => {
  let g = warmBg('#f4dcae', '#c9a25e');
  g += wallpaint(480, 230, 0.8, 1) + moon(120, 90, 36, 0.5) + moon(840, 90, 36, 0.5);
  g += fig(SAHU, 230, FL + 40, 0.46, false, { armF: -100, armB: -100, eyeOpen: blink(a) });
  [[700, ELD, 184.6], [790, NAN, 185.1], [880, { ...WOMAN, skin: '#e0a06a', uttariya: MC.green }, 185.6]].forEach(([x, o, t], i) => { if (a > t) g += `<g transform="translate(${x},${FL + 40}) scale(${pop(a, t)})">${fig(o, 0, 0, 0.4, true, { armF: -100, armB: -100, eyeOpen: blink(a + i) })}</g>`; });
  g += at(a, 184.3, 480, 70, chip(0, 0, 'हर साल', MC.red, 32));
  return g;
});
// 24 nanad arrives at maika
const A24 = mk(188.38, (a) => {
  let g = warmBg() + house(740, FL + 10, 0.9);
  const x = lerp(-60, 400, ease(prog(a, 188.8, 192.4)));
  g += fig(NAN, x, FL + 40, 0.5, false, { armF: 8, armB: -6, legSwing: walk(a, a < 192.4), eyeOpen: blink(a) });
  g += `<g transform="translate(${x + 60},${FL - 60})"><path d="M-22,0 L-22,-36 Q0,-60 22,-36 L22,0Z" fill="${MC.red}" ${S(3)}/></g>`;
  g += fig(SAHU, 560, FL + 40, 0.5, true, { armF: a > 192.1 ? -70 + sway(a, 8, 4) : 8, armB: -6, eyeOpen: blink(a + 1) });
  g += at(a, 192.2, x, 90, chip(0, 0, 'ननद', MC.blue, 28)) + at(a, 192.8, 560, 90, chip(0, 0, 'भाभी', MC.red, 28));
  return g;
});
// 25 nanad & bhabhi dig
const A25 = mk(196.9, (a) => {
  let g = bgForest(a) + mound(640, FL - 10, 1.1);
  const sw = a > 199.9 ? Math.sin(a * 6) : 0;
  const x = lerp(-80, 330, ease(prog(a, 197, 199.3)));
  g += fig(SAHU, x - 120, FL + 40, 0.46, false, { armF: 8, armB: -6, legSwing: walk(a, a < 199.3), eyeOpen: blink(a) });
  g += fig(NAN, x, FL + 30, 0.5, false, { armF: a > 199.9 ? -50 + 25 * sw : 8, armB: a > 199.9 ? -30 + 20 * sw : -6, headTilt: a > 199.9 ? 12 : 0, legSwing: walk(a, a < 199.3, 1), eyeOpen: blink(a + 1) });
  if (a > 199.9) g += khurpi(x + 100 + 6 * sw, FL + 10 + 10 * sw, 0.9, -20 + 20 * sw);
  if (a > 202) g += at(a, 202.1, 560, FL - 20, `<g transform="rotate(70)">${sahi(0, 0, 0.35, false, 0, { sleep: true })}</g>`);
  return g;
});
// 26 curse falls; nanad takes bhabhi's place
const A26 = mk(203.46, (a) => {
  const pulse = a > 203.5 ? 0.1 + 0.06 * Math.sin(a * 6) : 0;
  let g = bgForest(a) + `<rect width="${W}" height="${H}" fill="${MC.red}" opacity="${a < 209 ? pulse : 0}"/>`;
  g += sahi(830, FL + 40, 1.0, true, a, { angry: a < 209 });
  const front = ease(prog(a, 205.9, 207.5));
  g += fig(SAHU, 330, FL + 40, 0.46, false, { armF: 8, armB: -6, headTilt: 10, eyeOpen: blink(a) });
  g += fig(NAN, lerp(230, 480, front), FL + 40, 0.5, false, { armF: lerp(8, -90, front), armB: lerp(-6, -90, front), eyeOpen: blink(a + 1) });
  if (a < 209.3) g += at(a, 204.0, a < 205.9 ? 330 : 480, FL - 220, lock(0, 0, 1.2));
  else g += at(a, 209.4, 480, 110, chip(0, 0, 'या', MC.maroon, 30));
  if (a > 209.4) g += at(a, 209.8, 330, FL - 220, `<path d="M-30,0 L-6,26 L36,-26" fill="none" stroke="${MC.green}" stroke-width="12" stroke-linecap="round"/>`);
  return g;
});
// 27 every home tells it differently; sahi shows the way
const A27 = mk(212.6, (a) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  [[200, MC.red], [480, MC.green], [760, MC.blue]].forEach(([x, c], i) => { g += at(a, 212.8 + i * 0.5, x, 220, house(0, 0, 0.42, c)); });
  g += sahi(740, FL + 40, 0.9, true, a, { smile: a > 216 });
  g += fig(SAHU, 330, FL + 40, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(a) }) + fig(NAN, 230, FL + 40, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(a + 1) });
  if (a > 215.5) { const k = prog(a, 215.5, 218.5); g += `<path d="M400,${FL + 40} Q500,${FL - 20} 600,${FL + 20}" fill="none" stroke="#fff0c4" stroke-width="30" stroke-linecap="round" opacity=".9" stroke-dasharray="400" stroke-dashoffset="${(1 - k) * 400}"/>` + glow(580, FL, 70 * k, k * 0.7); }
  return g;
});
// 28 Garuda
const A28 = mk(219.82, (a) => {
  let g = bgPlain('#cfe6f5', '#c9a25e') + cloud(200, 110, 0.9) + cloud(760, 140, 0.7);
  const bx = lerp(1000, 640, ease(prog(a, 220, 222.2))), by = 190 + 14 * Math.sin(a * 3);
  g += glow(bx, by, 150, 0.55) + garuda(bx, by, 0.9, a, true);
  g += fig(ELD, 320, FL + 40, 0.5, false, { armF: a > 222.8 ? -100 : 8, armB: a > 222.8 ? -100 : -6, headTilt: -10, eyeOpen: blink(a) });
  g += at(a, 220.0, bx, 80, chip(0, 0, 'गरुड़', MC.blue, 32));
  return g;
});
// 29 same heart in every version
const A29 = mk(225.04, (a) => {
  let g = warmBg('#f7e2b0', '#f7e2b0');
  const k = prog(a, 225.3, 228.8);
  const top = (x: number, inner: string, i: number) => `<g transform="translate(${lerp(x, 480, k * 0.0)},${90})">${inner}</g>`;
  g += `<g transform="translate(220,90)">${sahi(0, 20, 0.35, false, a)}</g><g transform="translate(480,90)">${garuda(0, 20, 0.28, a)}</g><g transform="translate(740,30)">${fig(NAN, 0, 100, 0.17)}</g>`;
  g += glow(480, 270, 140 * k, 0.5 * k);
  g += at(a, 229.4, 190, 270, `<g transform="rotate(-40)">${khurpi(0, 0, 0.8)}</g>${T(60, 30, '?', 80, MC.red)}`) + at(a, 229.4, 190, 400, chip(0, 0, 'अनजानी भूल', MC.maroon, 22));
  g += at(a, 231.0, 480, 270, `<path d="M0,-50 C26,-16 28,10 0,30 C-28,10 -26,-16 0,-50Z" fill="#8cc4ee" ${S(4)}/>`) + at(a, 231.0, 480, 400, chip(0, 0, 'सच्चा पछतावा', MC.blue, 22));
  g += at(a, 232.6, 780, 270, `${fig(SAHU, -30, 120, 0.36, false, { armF: -50, armB: -40 })}${fig(SON, 40, 120, 0.2, true)}`) + at(a, 232.6, 780, 400, chip(0, 0, 'माँ की ममता', MC.red, 22));
  return g;
});
// 30 morning resolve
const A30 = mk(234.84, (a) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(740, lerp(300, 140, ease(prog(a, 234.9, 238))), 52 + 3 * Math.sin(a * 2));
  g += glow(740, 150, 200, 0.4);
  g += fig(SAHU, 400, FL + 40, 0.52, false, { armF: -100, armB: -100, headTilt: -6, eyeOpen: blink(a) });
  g += `<g transform="translate(580,${FL - 10})"><path d="M-30,0 C-44,-30 -30,-50 0,-50 C30,-50 44,-30 30,0Z" fill="#c8642a" ${S(4)}/><ellipse cy="-50" rx="28" ry="7" fill="#8cc4ee" ${S(3)}/></g>`;
  if (a > 237.6) g += at(a, 237.7, 480, 480, chip(0, 0, 'संकल्प', MC.red, 30));
  return g;
});
// 31 painting the wall; printed poster
const A31 = mk(240.86, (a) => {
  let g = warmBg('#efe0c0', '#c9a25e');
  g += at(a, 240.9, 330, 230, wallpaint(0, 0, 0.9, prog(a, 241, 246.8)));
  g += fig(SAHU, 140, FL + 40, 0.46, false, { armF: -60 + 20 * Math.sin(a * 4), armB: -20, headTilt: 6, eyeOpen: blink(a) });
  if (a > 247.4) { g += at(a, 247.5, 760, 230, `<g transform="rotate(${3 * Math.sin(a * 2)})"><rect x="-130" y="-170" width="260" height="340" rx="6" fill="#fff" ${S(5)}/><g transform="scale(.62)">${wallpaint(0, 0, 1, 1)}</g></g>`); g += at(a, 248.4, 760, 440, chip(0, 0, 'छपा चित्र', MC.green, 26)); }
  return g;
});
// 32 evening puja, arghya to stars
const A32 = mk(250.75, (a) => {
  const nightK = prog(a, 252.5, 254.5);
  let g = bgPlain('#cfe6f5', '#7a4a2a') + dusk(nightK);
  if (nightK > 0.5) { const r = rnd(4); for (let i = 0; i < 16; i++) g += spark(40 + r() * 880, 30 + r() * 200, 6 + (i % 3) * 3, 0.8); }
  g += glow(480, 400, 260, 0.3 * nightK);
  g += seated(SAHU, 230, FL - 10, 0.46, false, { armF: -50 + sway(a, 8, 3), armB: -10, eyeOpen: blink(a) }, {}, MC.saffron);
  g += `<g transform="translate(400,${FL + 40})"><ellipse rx="60" ry="12" fill="${MC.cream}" ${S(4)}/>${diya(-20, -6, 0.7, a)}${diya(20, -6, 0.7, a + 1)}</g>`;
  const pour = (a > 254.22 && a < 256.0) || (a > 260.2 && a < 262.4);
  g += karva(700, FL + 10, 1.0);
  if (pour) g += `<path d="M770,${FL - 110} Q840,${FL - 220} 880,${FL - 330}" fill="none" stroke="#8cc4ee" stroke-width="8" stroke-dasharray="14 10" stroke-dashoffset="${-a * 80}" stroke-linecap="round"/>` + spark(890, FL - 345, 14);
  g += at(a, 250.9, 480, 70, chip(0, 0, 'शाम की पूजा', MC.red, 26));
  return g;
});
// 33 syau mala
const A33 = mk(262.91, (a) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="30" y="30" width="900" height="460" fill="url(#dotsW)" opacity=".15"/>` + glow(480, 280, 300, 0.35);
  g += at(a, 267.9, 480, 80, chip(0, 0, 'स्याऊ माला', MC.saffron, 34));
  g += `<path d="M180,150 Q480,520 780,150" fill="none" stroke="#cfd6dc" stroke-width="6"/>`;
  const n = 9;
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n, x = lerp(180, 780, t), y = (1 - t) * (1 - t) * 150 + 2 * (1 - t) * t * 520 + t * t * 150; const tt = 265.3 + i * 0.35; if (a > tt) g += `<g transform="translate(${x},${y}) scale(${pop(a, tt)})"><circle r="19" fill="#e6ecf0" ${S(3)}/><circle cx="-6" cy="-6" r="5" fill="#fff"/></g>`; }
  const dy = lerp(150, 335, ease(prog(a, 273.2, 274.8)));
  g += a > 273.2 ? `<g transform="translate(480,${dy})"><circle r="19" fill="#fff" ${S(3)}/>${glow(0, 0, 40, 0.5)}</g>` : '';
  g += at(a, 272.4, 480, 440, chip(0, 0, 'हर साल +१ मोती', MC.cream, 26));
  return g;
});
// 34 sons & daughters
const A34 = mk(275.76, (a) => {
  let g = warmBg('#ffd59a', MC.saffron) + glow(480, 230, 260, 0.5);
  g += fig(SAHU, 480, FL + 40, 0.54, false, { armF: -40, armB: -30, eyeOpen: blink(a) });
  g += at(a, 276.0, 330, FL + 40, fig(SON, 0, 0, 0.3, false, { armF: 8, armB: -6, eyeOpen: blink(a + 1) }));
  g += at(a, 279.5, 640, FL + 40, fig(DAUGH, 0, 0, 0.3, true, { armF: 8, armB: -6, eyeOpen: blink(a + 2) }));
  g += at(a, 276.4, 330, 150, chip(0, 0, 'बेटे', MC.green, 26));
  g += at(a, 279.6, 640, 150, chip(0, 0, 'बेटियाँ', MC.pink, 26));
  if (a > 280) g += petals(a, 11, 18);
  return g;
});
// 35 Radha Kund
const A35 = mk(284.24, (a) => {
  let g = bgNight(a, 'nightg') + moon(780, 100, 44, 0.2);
  g += temple(220, 300, 0.45);
  g += `<path d="M120,300 L840,300 L900,${H} L60,${H}Z" fill="#b98a5a" ${S(4)}/>`;
  const dive = ease(prog(a, 292.6, 295.6));
  const px = lerp(1000, 560, ease(prog(a, 288.5, 291.8)));
  g += fig(MAN, px, FL - 20 + 80 * dive, 0.4, true, { armF: -100, armB: -100, legSwing: walk(a, a < 291.8), eyeOpen: blink(a) }) + fig(WOMAN, px + 90, FL - 20 + 80 * dive, 0.4, true, { armF: -100, armB: -100, legSwing: walk(a, a < 291.8, 1), eyeOpen: blink(a + 1) });
  g += `<rect x="330" y="${FL + 10}" width="640" height="${H}" fill="#2f6fb5" opacity=".88"/>`;
  for (let i = 0; i < 6; i++) g += `<path d="M${330 + ((i * 130 + a * 22) % 640)},${FL + 30 + i * 14} q20,-8 40,0 t40,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`;
  for (let i = 0; i < 8; i++) g += diya(60 + i * 70, FL + 70 + 10 * Math.sin(a + i), 0.5, a + i);
  g += at(a, 284.5, 480, 60, chip(0, 0, 'राधा कुंड', MC.blue, 32));
  return g;
});
// 36 faith
const A36 = mk(297.39, (a) => {
  let g = bgNight(a, 'nightg') + glow(480, 300, 280, 0.4);
  g += diya(480, FL + 30, 1.8, a);
  g += fig(MAN, 300, FL + 40, 0.5, false, { armF: -100, armB: -100, headTilt: 6, eyeOpen: 0.15 }) + fig(WOMAN, 660, FL + 40, 0.5, true, { armF: -100, armB: -100, headTilt: 6, eyeOpen: 0.15 });
  g += at(a, 297.5, 480, 80, chip(0, 0, 'आस्था', MC.saffron, 36));
  return g;
});
// 37 scales: small life = human
const A37 = mk(302.88, (a) => {
  let g = warmBg('#f7e2b0', '#f7e2b0');
  const rot = 9 * Math.sin(a * 2.2) * (1 - prog(a, 304.5, 308.9));
  g += `<rect x="470" y="170" width="20" height="${FL - 150}" fill="${MC.maroon}" ${S(4)}/><rect x="410" y="${FL + 10}" width="140" height="22" rx="8" fill="${MC.maroon}" ${S(4)}/>`;
  const pan = (sx: number, inner: string) => `<g><line x1="${sx}" y1="0" x2="${sx - 70}" y2="90" ${S(3)}/><line x1="${sx}" y1="0" x2="${sx + 70}" y2="90" ${S(3)}/><path d="M${sx - 90},90 L${sx + 90},90 Q${sx},140 ${sx - 90},90Z" fill="${MC.saffron}" ${S(4)}/>${inner}</g>`;
  g += `<g transform="translate(480,170) rotate(${rot})"><rect x="-290" y="-8" width="580" height="16" rx="8" fill="${MC.yellow}" ${S(4)}/>` +
    `<g transform="rotate(${-rot} -250 0) translate(0,0)">${pan(-250, `<g transform="translate(-250,90)">${sahi(0, 0, 0.5, false, a, { smile: true })}</g>`)}</g>` +
    `<g transform="rotate(${-rot} 250 0)">${pan(250, `<g transform="translate(250,90)">${fig(SAHU, 0, 0, 0.24, false, { armF: 8, armB: -6 })}</g>`)}</g></g>`;
  g += glow(480, 170, 50, 0.6) + spark(480, 170, 16);
  g += at(a, 308.9, 480, 90, chip(0, 0, 'बराबर', MC.green, 32));
  return g;
});
// 38 forgiveness = courage
const A38 = mk(311.26, (a) => {
  let g = warmBg('#f4dcae') + glow(480, 230, 280, 0.45);
  const bow = a > 312 && a < 314.4 ? Math.sin(Math.PI * prog(a, 312, 314.4)) : 0;
  g += sahi(740, FL + 40, 0.8, true, a, { smile: true });
  g += fig(SAHU, 400, FL + 40, 0.52, false, { armF: lerp(-20, -100, bow), armB: lerp(-10, -100, bow), headTilt: 26 * bow, eyeOpen: blink(a) });
  g += at(a, 313.5, 480, 90, chip(0, 0, 'हिम्मत', MC.red, 36));
  [[150, ELD], [60, { ...WOMAN, uttariya: MC.green }], [250, NAN]].forEach(([x, o], i) => { if (a > 316 + i * 0.5) g += `<g transform="translate(${x},${FL + 40}) scale(${pop(a, 316 + i * 0.5)})">${fig(o, 0, 0, 0.36, false, { armF: -100, armB: -100, eyeOpen: blink(a + i) })}</g>`; });
  if (a > 317.5) g += petals(a, 21, 14);
  return g;
});
// 39 next story: Dhanvantari and the amrit kalash from the sea
const kalash = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 C-60,-40 -40,-80 -20,-90 L20,-90 C40,-80 60,-40 40,0Z" fill="${MC.yellow}" ${S(4)}/><path d="M-30,-50 q30,14 60,0" fill="none" stroke="${MC.red}" stroke-width="5"/><ellipse cy="-92" rx="24" ry="8" fill="#fff6d8" ${S(3)}/><path d="M0,-96 C-20,-130 0,-140 0,-150 C14,-140 20,-120 0,-96Z" fill="${MC.green}" ${S(3)}/></g>`;
const A39 = mk(319.98, (a) => {
  let g = bgWater(a);
  const up = ease(prog(a, 324, 330.5));
  g += glow(480, 260, 260 * up + 40, 0.5);
  g += fig(DHAN, 480, lerp(FL + 190, FL + 80, up), 0.5, false, { armF: -150, armB: -10, eyeOpen: blink(a) });
  g += kalash(528, lerp(FL - 80, FL - 150, up) + 10, 0.9);
  for (let i = 0; i < 6; i++) g += `<path d="M${-40 + ((i * 190 + a * 30) % 1040)},${FL + 100 + (i % 3) * 20} q40,-16 80,0 t80,0" fill="none" stroke="#bcd9f0" stroke-width="5"/>`;
  g += at(a, 320.2, 480, 70, chip(0, 0, 'अगली कहानी', MC.red, 32));
  return g;
});
// 40 dhanteras: gold and silver
const A40 = mk(330.85, (a) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="30" y="30" width="900" height="460" fill="url(#dotsW)" opacity=".15"/>` + glow(480, 260, 300, 0.5);
  g += kalash(480, 330, 1.6);
  const r = rnd(8);
  for (let i = 0; i < 22; i++) { const x = 60 + r() * 840, sp = 80 + r() * 80, p0 = r() * 400; const y = ((a - 331) * sp + p0) % 440 + 20; if (a > 331 + i * 0.1) g += `<ellipse cx="${x}" cy="${y}" rx="18" ry="${18 * Math.abs(Math.cos(a * 3 + i))}" fill="${i % 2 ? MC.yellow : '#dfe6ea'}" ${S(3)}/>`; }
  g += at(a, 334.9, 480, 450, chip(0, 0, 'धनतेरस', MC.saffron, 40));
  return g;
});
// 41 question to viewers
const A41 = mk(337.74, (a) => {
  let g = warmBg('#f4dcae');
  g += fig(SAHU, 200, FL + 40, 0.52, false, { armF: -50 + sway(a, 10, 3), armB: -6, eyeOpen: blink(a) });
  g += at(a, 338.0, 330, 130, T(0, 0, '?', 120, MC.red)) + at(a, 339.5, 440, 110, T(0, 0, '?', 80, MC.maroon));
  g += at(a, 344.3, 520, FL + 20, `<g>${sahi(0, 0, 0.55, false, a, { smile: true })}</g>`) + at(a, 345.4, 690, FL + 40, fig(NAN, 0, 0, 0.42)) + at(a, 346.4, 860, 250, `<g transform="translate(0,0)">${glow(0, 0, 80, 0.4)}${garuda(0, 20, 0.45, a, true)}</g>`);
  g += at(a, 344.4, 520, 250, chip(0, 0, 'साही', '#8a5a3a', 24)) + at(a, 345.5, 690, 150, chip(0, 0, 'ननद', MC.blue, 24)) + at(a, 346.5, 860, 150, chip(0, 0, 'गरुड़', MC.green, 24));
  return g;
});
// 42 comment & goodbye
const A42 = mk(348.06, (a) => {
  let g = bgNight(a, 'nightg') + glow(480, 250, 320, 0.5);
  if (a < 350.5) {
    g += at(a, 348.2, 480, 230, `<path d="M-180,-90 L180,-90 Q210,-90 210,-60 L210,60 Q210,90 180,90 L-60,90 L-120,150 L-110,90 L-180,90 Q-210,90 -210,60 L-210,-60 Q-210,-90 -180,-90Z" fill="${MC.cream}" ${S(5)}/>${[-60, 0, 60].map((x, i) => `<circle cx="${x}" cy="0" r="${14 + 4 * Math.sin(a * 6 + i)}" fill="${MC.red}"/>`).join('')}`);
  } else {
    g += at(a, 350.2, 480, 230, wallpaint(0, 0, 0.8, 1));
    g += fig(SAHU, 130, FL + 40, 0.5, false, { armF: -100, armB: -100, eyeOpen: blink(a) }) + fig(SON, 740, FL + 40, 0.3, true, { armF: -100, armB: -100 }) + fig(DAUGH, 820, FL + 40, 0.3, true, { armF: -100, armB: -100 });
    g += at(a, 352.1, 480, 480, T(0, 0, 'जय अहोई माता', 56, MC.yellow)) + petals(a, 17, 26);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 6.83, A1], [6.83, 12.86, A2], [12.86, 19.26, A3], [19.26, 25.27, A4], [25.27, 34.75, A5], [34.75, 40.2, A6], [40.2, 49.72, A7], [49.72, 57.29, A8],
  [57.29, 69.34, A9], [69.34, 75.92, A10], [75.92, 86.98, A11], [86.98, 93.14, A12], [93.14, 106.84, A13], [106.84, 112.77, A14], [112.77, 120.18, A15],
  [120.18, 133.23, A16], [133.23, 141.07, A17], [141.07, 150.87, A18], [150.87, 159.87, A19], [159.87, 165.09, A20], [165.09, 172.59, A21], [172.59, 182.24, A22],
  [182.24, 188.38, A23], [188.38, 196.9, A24], [196.9, 203.46, A25], [203.46, 212.6, A26], [212.6, 219.82, A27], [219.82, 225.04, A28], [225.04, 234.84, A29],
  [234.84, 240.86, A30], [240.86, 250.75, A31], [250.75, 262.91, A32], [262.91, 275.76, A33], [275.76, 284.24, A34], [284.24, 297.39, A35], [297.39, 302.88, A36],
  [302.88, 311.26, A37], [311.26, 319.98, A38], [319.98, 330.85, A39], [330.85, 337.74, A40], [337.74, 348.06, A41], [348.06, 358.2, A42],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
