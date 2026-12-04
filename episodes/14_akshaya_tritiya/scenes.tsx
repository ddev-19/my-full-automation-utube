// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, bowShape, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, parrots, chip, pop, xdefs, rnd, blink, sway, axe,
  KRISH, ARJ, YUDH, BHIMA, NAK, SAH, BHISHMA, DRONA, SANJAY, MUNI, QUEEN, MAN, WOMAN,
  book, frame, bgCourt, bgForest, bgNight, bgPlain, bgWater, diya, bubble,
} from './mb3';

import { PARSH, JANAK, KING2, VISH } from './mb2';

type Fn = (lt: number, d: number) => string;
const mk = (fn: Fn, push = 0.035) => ({ dur }: { t0: number; dur: number }) => {
  const f = useCurrentFrame();
  const lt = f / 30, d = dur / 30;
  return (
    <Stage dur={dur} push={push}>
      <g dangerouslySetInnerHTML={{ __html: defs() + xdefs() + fn(lt, d) + frame() }} />
    </Stage>
  );
};
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (lt: number, t: number, x: number, y: number, inner: string) => (lt > t ? `<g transform="translate(${x},${y}) scale(${pop(lt, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const petals = (lt: number, seed = 3, n = 36) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };

// ---- cast for this episode ----
const SHIVA = { skin: '#cfe0f0', bun: true, bunColor: INK, beard: false, dhoti: '#a0603a', uttariya: MC.white };
const KARNA = { skin: '#e9b48a', crown: 'king', dhoti: MC.saffron, uttariya: MC.yellow };
const SUDAMA = { skin: '#d9915a', beard: true, dhoti: '#e8dcc0', uttariya: '#c9b48a' };
const SUDAMA_W = { female: true, skin: '#d9915a' };
const DURV = { ...MUNI, skin: '#b8703a', dhoti: MC.red, uttariya: MC.maroon };
const SAGE = { ...MUNI, skin: '#c98a5a', dhoti: MC.white, uttariya: MC.white };
const SANDI = { ...MUNI, skin: '#e0a06a' };
const KID_K = { ...KRISH };
const RUKM = { female: true, skin: '#eab88a' };
const KING_S = { ...KING2, skin: '#e9b48a', dhoti: MC.red, uttariya: MC.white };
const FARMER = { ...MAN, uttariya: MC.saffron };

// ---- props ----
const hut = (x: number, base: number, s = 1) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-130" y="-170" width="260" height="170" fill="#a0603a" ${S(4)}/><path d="M-160,-160 L0,-280 L160,-160Z" fill="#6b3a1a" ${S(4)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => `<path d="M${-120 + i * 26},-150 l12,18 l12,-18" fill="none" stroke="${MC.cream}" stroke-width="3"/>`).join('') + `<path d="M-40,0 L-40,-110 Q0,-140 40,-110 L40,0Z" fill="#2b170a" ${S(3)}/></g>`;
const pot = (x: number, y: number, s = 1, glo = 0, full = 0, t = 0) => `<g transform="translate(${x},${y}) scale(${s})">${glo ? `<circle cy="-50" r="130" fill="url(#glowY)" opacity="${glo}"/>` : ''}` +
  (full ? [-30, -10, 14, 32, -2].map((px, i) => `<circle cx="${px}" cy="${-84 - 10 * full - (i % 2) * 8}" r="${12}" fill="${i % 2 ? MC.yellow : MC.cream}" ${S(2)}/>`).join('') : '') +
  `<path d="M-60,-84 C-86,-40 -66,0 -30,0 L30,0 C66,0 86,-40 60,-84Z" fill="#c9772e" ${S(4)}/><ellipse cx="0" cy="-84" rx="62" ry="12" fill="#e29a4c" ${S(4)}/><path d="M-62,-52 Q0,-34 62,-52" fill="none" stroke="${MC.yellow}" stroke-width="4"/></g>`;
const fanItem = `<g transform="translate(9,-185)"><line x1="0" y1="0" x2="0" y2="-60" ${S(5)}/><circle cy="-84" r="30" fill="${MC.pink}" ${S(4)}/><circle cy="-84" r="14" fill="${MC.yellow}" ${S(2)}/></g>`;
const bundle = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,0 C-52,-40 -30,-60 0,-60 C30,-60 52,-40 40,0Z" fill="#e8dcc0" ${S(4)}/><path d="M-12,-60 Q0,-80 12,-60" fill="none" ${S(4)}/><path d="M-30,-20 Q0,-6 30,-20" fill="none" stroke="${MC.red}" stroke-width="3"/></g>`;
const bundleItem = `<g transform="translate(9,-150)">${bundle(0, 0, 0.8)}</g>`;
const cane = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">` + [-18, 0, 18].map((dx, i) => `<line x1="${dx}" y1="0" x2="${dx + i * 4 - 4}" y2="-130" stroke="#5d9a3a" stroke-width="9" stroke-linecap="round"/><line x1="${dx}" y1="0" x2="${dx + i * 4 - 4}" y2="-130" stroke="${INK}" stroke-width="1.5"/>`).join('') + `</g>`;
const cup = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26,-40 L-20,0 L20,0 L26,-40Z" fill="#e9c15a" ${S(4)}/><ellipse cy="-40" rx="26" ry="7" fill="#f3e29a" ${S(3)}/></g>`;
const mountain = (x: number, base: number, s = 1, snow = true) => `<g transform="translate(${x},${base}) scale(${s})"><path d="M-220,0 L-20,-260 L60,-170 L140,-290 L240,0Z" fill="#8a6a5a" ${S(5)}/>${snow ? `<path d="M-20,-260 L-50,-216 L-10,-224 L20,-206 L60,-170Z M140,-290 L112,-246 L146,-252 L170,-232 L190,-190Z" fill="#fff" ${S(3)}/>` : ''}</g>`;
const star = (x: number, y: number, r: number, col = MC.yellow) => `<path d="M${x},${y - r} L${x + r * 0.3},${y - r * 0.3} L${x + r},${y} L${x + r * 0.3},${y + r * 0.3} L${x},${y + r} L${x - r * 0.3},${y + r * 0.3} L${x - r},${y} L${x - r * 0.3},${y - r * 0.3}Z" fill="${col}" ${S(2)}/>`;
const crowd = (x0: number, y: number, n: number, s: number, flip: boolean, lt: number, k = 0) => Array.from({ length: n }, (_, i) => fig(i % 2 ? SAGE : { ...SAGE, dhoti: MC.saffron }, x0 + (flip ? -1 : 1) * i * 48 * s * 2.2, y + (i % 2) * 14, s, flip, { armF: 8, armB: -6, legSwing: walk(lt, true, i + k) })).join('');
const wave = (lt: number, y: number) => `<path d="M0,${y} ` + Array.from({ length: 12 }, (_, i) => `q40,-12 80,0 t80,0`.slice(0, 0)).join('') + `" />` + `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="#2f6fb5" opacity=".78"/>` + Array.from({ length: 7 }, (_, i) => `<path d="M${-40 + ((i * 160 + lt * 24) % 1100)},${y + 8 + (i % 3) * 14} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`).join('');
const sky = (lt: number, col = 'dawn') => `<rect width="${W}" height="${H}" fill="url(#${col})"/>`;
const hands = { armF: -100, armB: -100 };

const hutBg = (lt: number, dusk = 0) => bgPlain('#f8e7bf', '#c9a25e') + sunFace(800, 100, 38) + tree(90, FL - 10, 0.6) + tree(900, FL - 10, 0.55) + hut(300, FL - 10, 1.1) + (dusk ? `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${dusk}"/>` : '');

// 1 hut, empty pots (0 - 14.8)
const A1 = mk((lt) => {
  let g = hutBg(lt) + at(lt, 2.4, 300, 120, chip(0, 0, 'जंगल की झोपड़ी', MC.green, 24));
  g += fig(WOMAN, 600, FL + 40, 0.44, false, { armF: lt > 9.5 ? -50 : 8, armB: -6, eyeOpen: blink(lt), headTilt: lt > 11 ? 10 : 0 });
  g += pot(760, FL + 30, 0.7, 0, 0);
  if (lt > 11.8) g += at(lt, 11.8, 760, 250, `<path d="M-20,-20 L20,20 M20,-20 L-20,20" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/>`);
  if (lt > 9.6) g += `<g opacity="${prog(lt, 9.6, 10.4) * 0.9}">` + [0, 1, 2].map((i) => `<ellipse cx="${470 + i * 26}" cy="${FL + 36}" rx="16" ry="6" fill="${MC.cream}" ${S(2)}/>`).join('') + `</g>`;
  return g;
});
// 2 Durvasa arrives with 10000 disciples (14.8 - 27.97)
const A2 = mk((lt) => {
  let g = bgForest(lt) + hut(190, FL - 10, 0.9);
  g += fig(WOMAN, 330, FL + 40, 0.42, false, { armF: lt > 3.5 ? -100 : 8, armB: lt > 3.5 ? -100 : -6, eyeOpen: blink(lt) });
  const x = lerp(1100, 640, ease(prog(lt, 1.0, 4.5)));
  g += fig(DURV, x, FL + 40, 0.46, true, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4.5), eyeOpen: blink(lt + 1) });
  g += crowd(x + 120, FL + 36, 5, 0.3, true, lt);
  g += at(lt, 6.4, 640, 130, chip(0, 0, 'ऋषि दुर्वासा', MC.maroon, 26));
  g += at(lt, 8.0, 800, 190, chip(0, 0, '१०,००० शिष्य', MC.saffron, 24));
  if (lt > 10) for (let i = 0; i < 4; i++) g += at(lt, 10.1 + i * 0.25, 480 + i * 60, 90 + (i % 2) * 20, `<path d="M-12,-12 C-12,-30 12,-30 12,-12 C12,4 0,10 0,22 C0,10 -12,4 -12,-12Z" fill="${MC.red}" ${S(2)}/>`);
  return g;
});
// 3 not a grain left; Durvasa's anger (27.97 - 36.16)
const A3 = mk((lt) => {
  let g = hutBg(lt) + pot(300, FL + 30, 0.8, 0, 0);
  g += fig(WOMAN, 430, FL + 40, 0.46, false, { armF: 30, armB: -6, headTilt: 14, eyeOpen: 0.5 });
  g += fig(DURV, 760, FL + 40, 0.46, true, { armF: lt > 4.5 ? -90 + sway(lt, 14, 7) : 8, armB: -6, headTilt: lt > 4.5 ? -8 : 0, eyeOpen: blink(lt) });
  if (lt > 4.4) g += fade(prog(lt, 4.4, 5.4) * 0.55, `<circle cx="760" cy="${FL - 150}" r="${120 + 8 * Math.sin(lt * 9)}" fill="url(#fireg)"/>`);
  g += at(lt, 0.5, 300, 110, chip(0, 0, 'एक दाना भी नहीं', MC.red, 22));
  return g;
});
// 4 whom did she remember; the pot (36.16 - 47.07)
const A4 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 280, 0.5 + 0.1 * Math.sin(lt * 2));
  g += fig(WOMAN, 330, FL + 40, 0.52, false, { armF: -100, armB: -100, headTilt: -6, eyeOpen: blink(lt) });
  g += at(lt, 1.2, 640, 160, `<text text-anchor="middle" font-family="NSB" font-weight="800" font-size="130" fill="${MC.red}" stroke="${INK}" stroke-width="3">?</text>`);
  if (lt > 3.2) g += pot(640, 330, 0.9 * pop(lt, 3.2), 0.6, 0);
  g += at(lt, 7, 480, 80, chip(0, 0, 'अक्षय तृतीया', MC.red, 30));
  return g;
}, 0.05);
// 5 akshay: never decreases (47.07 - 56.89)
const A5 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#e7c98a') + glow(480, 250, 300, 0.7);
  const full = prog(lt, 3, 6);
  g += pot(480, FL - 20, 1.5, 0.7, full, lt);
  for (let i = 0; i < 14; i++) { const ph = (lt * 0.7 + i / 14) % 1; if (lt > 3) g += `<circle cx="${480 + (i - 7) * 38 * ph}" cy="${230 - 150 * ph + 60 * ph * ph}" r="9" fill="${i % 2 ? MC.yellow : MC.cream}" ${S(2)} opacity="${1 - ph}"/>`; }
  g += at(lt, 3.2, 480, 70, chip(0, 0, 'जो कभी घटे नहीं', MC.red, 30));
  return g;
});
// 6 tritiya: moon, third day (56.89 - 66.8)
const A6 = mk((lt) => {
  let g = bgNight(lt) + moon(480, 190, 80, 0.2 + 0.0 * lt);
  g += `<g opacity="${prog(lt, 1, 2)}">` + [0, 1, 2].map((i) => star(380 + i * 100, 330, 18 + 4 * Math.sin(lt * 4 + i), i === 2 ? MC.saffron : MC.yellow)).join('') + `</g>`;
  g += at(lt, 3.2, 480, 90, chip(0, 0, 'चाँद का तीसरा दिन', MC.cream, 26));
  g += at(lt, 6.2, 480, 400, chip(0, 0, 'वैशाख · शुक्ल पक्ष', MC.saffron, 28));
  return g;
});
// 7 date: calendar (66.8 - 84.38)
const cal = (x: number, y: number, s: number, big: string, small: string) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-120" width="260" height="250" rx="16" fill="${MC.cream}" ${S(5)}/><rect x="-130" y="-120" width="260" height="62" rx="16" fill="${MC.red}" ${S(5)}/><circle cx="-70" cy="-120" r="9" fill="${MC.yellow}" ${S(3)}/><circle cx="70" cy="-120" r="9" fill="${MC.yellow}" ${S(3)}/>${T(0, -76, small, 30, MC.cream, 'Hind')}${T(0, 52, big, 110, MC.maroon)}</g>`;
const A7 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#e7c98a') + glow(480, 230, 260, 0.4);
  g += `<g transform="translate(${lerp(480, 330, ease(prog(lt, 3, 5)))},0)">` + cal(0, 240, 1.15 + 0.03 * Math.sin(lt * 2), '९', 'मई २०२७') + `</g>`;
  g += at(lt, 3.8, 700, 150, chip(0, 0, 'रविवार', MC.blue, 26));
  g += at(lt, 8.5, 690, 270, chip(0, 0, 'आखा तीज', MC.green, 28));
  g += at(lt, 11, 690, 360, `<g>${moon(-40, 0, 28, 0.15)}${star(40, 0, 20)}</g>`);
  return g;
});
// 8 good deeds; Treta Yuga starts (84.38 - 100.96)
const A8 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e') + sunFace(480, 140 + lerp(80, 0, ease(prog(lt, 6, 11))), 56);
  g += fig(MAN, 250, FL + 40, 0.46, false, { armF: -50, armB: -6, eyeOpen: blink(lt) });
  g += diya(400, FL + 20, 1, lt) + at(lt, 2, 560, FL - 20, `<g>${lotus(0, 0, 0.5)}</g>`);
  g += at(lt, 3.6, 250, 130, chip(0, 0, 'अच्छा काम', MC.green, 26));
  if (lt > 6) for (let i = 0; i < 4; i++) g += at(lt, 6.4 + i * 0.3, 640 + i * 65, FL - 12 - (i % 2) * 6, `<path d="M0,0 Q-8,-30 0,-50 Q8,-30 0,0Z" fill="${MC.leaf}" ${S(3)}/><path d="M0,-20 Q-26,-30 -30,-52 M0,-20 Q26,-30 30,-52" fill="none" stroke="${MC.leaf}" stroke-width="6" stroke-linecap="round"/>`);
  g += at(lt, 7.2, 760, 110, chip(0, 0, 'त्रेता युग', MC.red, 28));
  g += at(lt, 12, 480, 300, chip(0, 0, 'नई शुरुआत', MC.saffron, 28));
  return g;
});
// 9 Parashurama intro (100.96 - 112.45)
const A9 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(PARSH, 400, FL + 40, 0.56, false, { armF: -30 + sway(lt, 4, 2), armB: -6, eyeOpen: blink(lt) }, { handItem: axe });
  g += at(lt, 0.4, 400, 70, chip(0, 0, 'परशुराम', MC.red, 30));
  g += lt < 6.6 ? at(lt, 3.3, 660, 160, `<g>${glow(0, 0, 90, 0.8)}<path d="M-40,40 C-60,0 -30,-50 0,-50 C30,-50 60,0 40,40Z" fill="${MC.blue}" ${S(4)}/>${T(0, 20, 'विष्णु', 26, MC.cream, 'Hind')}</g>`) + at(lt, 4.8, 660, 270, chip(0, 0, '६ठा अवतार', MC.saffron, 24)) : '';
  g += fade(prog(lt, 7.1, 8), fig(MUNI, 700, FL + 40, 0.42, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 810, FL + 40, 0.42, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }));
  if (lt > 7.4) g += at(lt, 7.4, 750, 150, chip(0, 0, 'जमदग्नि · रेणुका', MC.green, 22));
  return g;
});
// 10 birthday & axe (112.45 - 128.34)
const A10 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#e7c98a') + glow(480, 230, 260, 0.5);
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'परशुराम जयंती', MC.red, 30));
  g += fig(PARSH, 330, FL + 40, 0.56, false, { armF: -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }, { handItem: axe });
  if (lt > 8.5) g += `<g transform="translate(700,260) rotate(${-20 + 8 * Math.sin(lt * 3)}) scale(${0.9 + 0.2 * pop(lt, 8.5)})">${glow(0, 0, 120, 0.7)}<g transform="translate(0,170)">${axe}</g></g>` + at(lt, 9.4, 700, 450, chip(0, 0, 'परशु', MC.maroon, 28));
  if (lt > 11.4) g += at(lt, 11.4, 520, 330, chip(0, 0, 'परशु + राम', MC.green, 24));
  return g;
});
// 11 learned from Shiva (128.34 - 133.61)
const A11 = mk((lt) => {
  let g = bgPlain('#dfe8f4', '#c9a25e') + mountain(700, FL + 10, 1.5) + mountain(220, FL + 20, 1.0);
  g += fig(SHIVA, 640, FL - 110, 0.5, true, { armF: -40 + sway(lt, 4), armB: -6, eyeOpen: blink(lt) }) + at(lt, 0.4, 400, 90, chip(0, 0, 'भगवान शिव', MC.blue, 26));
  g += fig(PARSH, lerp(180, 440, ease(prog(lt, 0, 2.5))), FL + 40, 0.44, false, { armF: lt > 3 ? -100 : -20, armB: lt > 3 ? -100 : -6, legSwing: walk(lt, lt < 2.5), eyeOpen: blink(lt) }, { handItem: lt > 3 ? '' : axe });
  return g;
});
// 12 disciples (133.61 - 140.94)
const A12 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(PARSH, 480, FL + 40, 0.5, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }, { handItem: axe });
  const ds: [any, number, string, number][] = [[BHISHMA, 200, 'भीष्म', 3.3], [DRONA, 740, 'द्रोण', 4.4], [KARNA, 860, 'कर्ण', 5.5]];
  ds.forEach(([o, x, n, t0]) => { g += fade(prog(lt, t0 - 0.4, t0), fig(o, x, FL + 40, 0.4, x > 480, { armF: -100, armB: -100, eyeOpen: blink(lt + x) })) + at(lt, t0, x, 160, chip(0, 0, n, MC.red, 22)); });
  g += at(lt, 0.4, 480, 90, chip(0, 0, 'महाभारत के अनुसार', MC.blue, 22));
  return g;
});
// 13 chiranjeevi (140.94 - 148.94)
const A13 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 300, 280, 0.35);
  g += fig(PARSH, 480, FL + 40, 0.52, false, { armF: -30, armB: -6, eyeOpen: blink(lt) }, { handItem: axe });
  for (let i = 0; i < 7; i++) { const a = Math.PI * (0.15 + 0.7 * i / 6), cx = 480 - Math.cos(a) * 300, cy = 330 - Math.sin(a) * 200; if (lt > 1 + i * 0.35) g += `<g transform="translate(${cx},${cy}) scale(${pop(lt, 1 + i * 0.35)})">${glow(0, 0, 38, 0.8)}${star(0, 0, 14 + (i === 3 ? 6 : 0), i === 3 ? MC.saffron : MC.yellow)}</g>`; }
  g += at(lt, 0.5, 480, 70, chip(0, 0, 'चिरंजीवी', MC.yellow, 30));
  g += at(lt, 4.8, 480, 130, chip(0, 0, '७ में से एक', MC.cream, 24));
  return g;
});
// 14 back to forest: exile (148.94 - 158.84)
const A14 = mk((lt) => {
  let g = bgForest(lt);
  [YUDH, BHIMA, ARJ, NAK, SAH].forEach((p, i) => { const x = lerp(-80 - i * 70, 560 - i * 70, ease(prog(lt, 0.5, 5.6))); g += fig(p, x, FL + 50, 0.36, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 5.6, i) }); });
  g += fig(WOMAN, lerp(-80 - 5 * 70, 560 - 5 * 70, ease(prog(lt, 0.5, 5.6))), FL + 50, 0.36, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 5.6, 5) });
  g += at(lt, 3.4, 700, 140, chip(0, 0, '१२ साल वनवास', MC.green, 26));
  return g;
});
// 15 Yudhishthira prays to the Sun; copper pot (158.84 - 167.43)
const A15 = mk((lt) => {
  let g = bgPlain('#fbe3b0', '#c9a25e') + glow(480, 130, 130 + 12 * Math.sin(lt * 3), 0.9) + sunFace(480, 130, 50);
  g += fig(SAGE, 260, FL + 40, 0.42, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }) + at(lt, 0.3, 260, 200, chip(0, 0, 'ऋषि धौम्य', MC.blue, 22));
  g += fig(YUDH, 480, FL + 40, 0.5, false, { armF: -100, armB: -100, headTilt: -8, eyeOpen: blink(lt) });
  if (lt > 3.5) for (let i = 0; i < 7; i++) g += `<line x1="480" y1="180" x2="${480 + (i - 3) * 90}" y2="${FL - 40}" stroke="${MC.yellow}" stroke-width="3" opacity="${0.35 * prog(lt, 3.5, 4.2)}"/>`;
  g += at(lt, 4.8, 730, 110, chip(0, 0, 'सूर्य देव', MC.saffron, 28));
  g += at(lt, 5.8, 720, FL + 40, pot(0, 0, 0.9, 0.6, 0));
  return g;
});
// 16 akshaya patra rule (167.43 - 180.74)
const A16 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(300, 240, 240, 0.5);
  const full = lt < 9 ? prog(lt, 1, 3) : 0;
  g += pot(300, FL - 40, 1.4, full ? 0.6 : 0, full, lt);
  g += at(lt, 0.4, 300, 70, chip(0, 0, 'अक्षय पात्र', MC.red, 30));
  g += fig(WOMAN, 700, FL + 40, 0.5, false, { armF: lt > 5.2 && lt < 8.5 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 5.2 && lt < 9) g += at(lt, 5.4, 700, FL - 200, `<circle r="22" fill="${MC.cream}" ${S(3)}/><path d="M-14,0 q14,16 28,0" fill="none" ${S(3)}/>`);
  if (lt > 9) g += fade(prog(lt, 9, 9.7), `<g transform="translate(300,${FL - 250})">${T(0, 0, 'खाली', 44, MC.maroon)}</g>`);
  return g;
});
// 17 Krishna arrives (180.74 - 190.68)
const A17 = mk((lt) => {
  let g = hutBg(lt) + pot(160, FL + 30, 0.6, 0, 0);
  g += fig(WOMAN, 470, FL + 40, 0.46, false, { armF: lt > 2 ? -100 : 8, armB: lt > 2 ? -100 : -6, eyeOpen: blink(lt) });
  const x = lerp(1100, 700, ease(prog(lt, 2.5, 4.4)));
  g += fig(KRISH, x, FL + 40, 0.5, true, { armF: lt > 5.2 ? -50 : 8, armB: -6, legSwing: walk(lt, lt < 4.4), eyeOpen: blink(lt + 1) });
  if (lt > 1.5 && lt < 2.6) g += glow(470, 200, 90, 0.7) + at(lt, 1.5, 470, 120, `<path d="M0,-30 C20,-30 20,0 0,10 C-20,0 -20,-30 0,-30Z" fill="${MC.blue}" ${S(3)}/>`);
  if (lt > 5.0 && lt < 7.6) g += at(lt, 5.0, 720, 150, bubble(0, 0, 'बहन, भूख लगी है', 280, 26));
  return g;
});
// 18 Krishna sees the leaf on rim and eats (190.68 - 202.29)
const A18 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 240, 300, 0.5);
  g += fig(KRISH, 280, FL + 40, 0.56, false, { armF: lt > 6 ? -80 : -40, armB: -6, eyeOpen: blink(lt) });
  g += fig(WOMAN, 700, FL + 40, 0.5, true, { armF: -50, armB: -6, headTilt: 8, eyeOpen: blink(lt + 1) });
  g += pot(490, 330, 1.2, 0, 0);
  const leaf = `<path d="M0,0 Q10,-14 24,-6 Q10,6 0,0Z" fill="${MC.leaf}" ${S(2)}/>`;
  if (lt < 6.5) g += `<g transform="translate(${478},${240})">${leaf}</g>` + (lt > 1 && lt < 6 ? `<circle cx="488" cy="238" r="${18 + 6 * Math.sin(lt * 6)}" fill="none" stroke="${MC.yellow}" stroke-width="3"/>` : '');
  else g += `<g transform="translate(${lerp(488, 300, ease(prog(lt, 6.5, 7.6)))},${lerp(238, 220, ease(prog(lt, 6.5, 7.6)))}) scale(${1 - 0.8 * prog(lt, 7.4, 8)})">${leaf}</g>`;
  if (lt > 8.4) g += fade(prog(lt, 8.4, 9.2), glow(480, 200, 300, 0.7)) + at(lt, 8.6, 480, 80, chip(0, 0, 'हरि तृप्त हों', MC.red, 28));
  return g;
});
// 19 Durvasa & disciples in river feel full (202.29 - 211.98)
const A19 = mk((lt) => {
  let g = bgWater(lt);
  const out = ease(prog(lt, 5.5, 9.4));
  const xs = [260, 400, 540, 680];
  xs.forEach((x, i) => { g += fig(i === 0 ? DURV : { ...SAGE, dhoti: i % 2 ? MC.saffron : MC.white }, x + out * (i % 2 ? 560 : 560), FL - 20, 0.4, false, { armF: lt > 3 ? 30 : -30, armB: lt > 3 ? 30 : -6, headTilt: lt > 3 ? 10 : 0, legSwing: walk(lt, lt > 6 && lt < 9.4, i), eyeOpen: lt > 3 ? 0.35 : blink(lt + i) }); });
  g += wave(lt, 330);
  g += at(lt, 3.2, 480, 90, chip(0, 0, 'पेट भर गया!', MC.red, 30));
  return g;
});
// 20 moral (211.98 - 218.75)
const A20 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#e7c98a') + glow(480, 260, 120 + 170 * ease(prog(lt, 1.5, 6)), 0.9);
  g += `<g transform="translate(480,260) scale(${0.5 + 2.6 * ease(prog(lt, 1.5, 6))})"><path d="M0,0 Q10,-14 24,-6 Q10,6 0,0Z" fill="${MC.leaf}" ${S(1.5)}/></g>`;
  g += `<g transform="translate(480,${FL - 20})">${pot(0, 0, 0.8, 0.5, 0.5, lt)}</g>`;
  g += at(lt, 3.2, 480, 90, chip(0, 0, 'छोटी चीज़, बड़ा फल', MC.red, 30));
  return g;
});
// 21 Sudama and Krishna: childhood friends (218.75 - 233.89)
const A21 = mk((lt) => {
  let g = lt < 7.8 ? bgForest(lt) : bgPlain('#f8e7bf', '#c9a25e') + tree(100, FL - 10, 0.6) + tree(860, FL - 10, 0.6);
  if (lt < 7.8) {
    g += fig(SUDAMA, lerp(-60, 330, ease(prog(lt, 0, 3.4))), FL + 40, 0.46, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 3.4), eyeOpen: blink(lt) });
    g += at(lt, 3.8, 330, 120, chip(0, 0, 'सुदामा', MC.green, 28));
    g += at(lt, 5.0, 330, 180, chip(0, 0, 'गरीब ब्राह्मण', MC.saffron, 20));
  } else {
    g += fig(SUDAMA, 330, FL + 40, 0.46, false, { armF: -50, armB: -6, eyeOpen: blink(lt) });
    g += fig(KRISH, 520, FL + 40, 0.5, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 1) });
    g += fade(prog(lt, 7.8, 8.4), `<g>${glow(425, 250, 100, 0.6)}${T(425, 260, '♥', 60, MC.red, 'Hind')}</g>`);
    g += at(lt, 8.4, 425, 90, chip(0, 0, 'बचपन के दोस्त', MC.red, 28));
  }
  return g;
});
// 22 Sandipani ashram (229.2 - 233.89) merged into 21? keep separate scene
const A22 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + tree(110, FL - 10, 0.7) + tree(850, FL - 10, 0.7) + `<path d="M330,${FL - 10} L330,250 L480,170 L630,250 L630,${FL - 10}Z" fill="#a0603a" ${S(4)}/><path d="M300,260 L480,150 L660,260Z" fill="#6b3a1a" ${S(4)}/>`;
  g += fig(SANDI, 480, FL + 40, 0.5, false, { armF: -40 + sway(lt, 6), armB: -6, eyeOpen: blink(lt) });
  g += seatKid(lt);
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'गुरु सांदीपनि का आश्रम', MC.blue, 24));
  return g;
});
const seatKid = (lt: number) => fig(SUDAMA, 220, FL + 50, 0.36, false, { armF: 30, armB: -6, eyeOpen: blink(lt) }) + fig(KRISH, 130, FL + 50, 0.38, false, { armF: 30, armB: -6, eyeOpen: blink(lt + 1) }) + `<g>${book(300, FL - 20, 0.22, 0)}</g>`;
// 23a poor home (233.89 - 238.58)
const B1 = mk((lt) => {
  let g = bgPlain('#e9d9b4', '#b08a52') + hut(480, FL - 10, 1.4) ;
  g += fig(SUDAMA, 250, FL + 40, 0.46, false, { armF: 30, armB: -6, headTilt: 12, eyeOpen: 0.6 });
  g += fig({ ...KRISH, skin: '#e9b48a', crown: undefined, feather: false, dhoti: '#e8dcc0', uttariya: '#c9b48a' }, 740, FL + 60, 0.28, true, { armF: 30, armB: -6, headTilt: 14, eyeOpen: 0.5 });
  g += fig({ ...SUDAMA, beard: false }, 820, FL + 60, 0.26, true, { armF: 30, armB: -6, headTilt: 14, eyeOpen: 0.5 });
  g += pot(650, FL + 30, 0.5, 0, 0);
  g += at(lt, 1.6, 480, 90, chip(0, 0, 'घर में कुछ खाने को नहीं', MC.red, 24));
  return g;
});
// 23b wife: go meet your friend (238.58 - 249.48)
const B2 = mk((lt) => {
  let g = bgPlain('#e9d9b4', '#b08a52') + hut(200, FL - 10, 1.0);
  g += fig(SUDAMA_W, 560, FL + 40, 0.46, false, { armF: lt < 5 ? -50 + sway(lt, 8, 4) : -70, armB: -6, eyeOpen: blink(lt) });
  g += fig(SUDAMA, 740, FL + 40, 0.46, true, { armF: lt > 5.6 ? -30 : 8, armB: -6, headTilt: lt > 5.6 ? 16 : 0, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.6, 400, 130, chip(0, 0, 'द्वारका के राजा', MC.blue, 26));
  if (lt > 6.4) g += at(lt, 6.4, 740, 160, `<g><text text-anchor="middle" font-family="NSB" font-weight="800" font-size="70" fill="${MC.red}" stroke="${INK}" stroke-width="2">✗</text></g>`);
  if (lt > 8.2) g += at(lt, 8.2, 740, 90, chip(0, 0, 'खाली हाथ कैसे?', MC.saffron, 24));
  return g;
});
// 24 poha bundle (249.48 - 256.98)
const B3 = mk((lt) => {
  let g = bgPlain('#e9d9b4', '#b08a52') + hut(180, FL - 10, 0.9);
  g += fig(SUDAMA_W, 480, FL + 40, 0.46, false, { armF: -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.8, 610, FL - 20, `<g>${bundle(0, 0, 1.1)}</g>`);
  g += at(lt, 1.2, 480, 90, chip(0, 0, '४ मुट्ठी पोहा', MC.saffron, 28));
  g += fig(SUDAMA, 780, FL + 40, 0.46, true, { armF: lt > 4 ? -50 : 8, armB: -6, eyeOpen: blink(lt + 1) }, { handItem: lt > 5.5 ? bundleItem : '' });
  if (lt > 4.5) g += `<g opacity="${prog(lt, 4.5, 5.5)}"><path d="M560,${FL - 60} Q690,${FL - 120} 760,${FL - 140}" fill="none" stroke="${MC.red}" stroke-width="4" stroke-dasharray="6 8"/></g>`;
  return g;
});
// 25 Dwarka: hug (256.98 - 261.52)
const B4 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + palace(790, FL - 20, 0.5) + at(lt, 0.2, 790, 60, chip(0, 0, 'द्वारका', MC.blue, 26));
  g += fig(SUDAMA, lerp(160, 430, ease(prog(lt, 0, 1.8))), FL + 50, 0.44, false, { armF: lt > 1.8 ? -40 : 8, armB: lt > 1.8 ? -40 : -6, legSwing: walk(lt, lt < 1.8), eyeOpen: blink(lt) });
  g += fig(KRISH, lerp(900, 520, ease(prog(lt, 0.2, 2.0))), FL + 50, 0.48, true, { armF: lt > 2 ? -40 : -70, armB: lt > 2 ? -40 : -70, legSwing: walk(lt, lt < 2, 1), eyeOpen: blink(lt) });
  if (lt > 2.2) g += glow(475, 250, 70 + 16 * Math.sin(lt * 4), 0.6) + `<g transform="translate(475,262) scale(${pop(lt, 2.2)})">${T(0, 0, '♥', 54, MC.red, 'Hind')}</g>`;
  return g;
});
// 26 wash feet, Rukmini fans (261.52 - 266.63)
const B5 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + palace(700, FL - 20, 0.55);
  g += seated(SUDAMA, 420, FL - 30, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, {}, MC.red);
  g += fig(KRISH, 280, FL + 50, 0.4, false, { armF: -30 + sway(lt, 6, 4), armB: -6, headTilt: 18, eyeOpen: blink(lt) });
  g += `<ellipse cx="380" cy="${FL + 54}" rx="70" ry="16" fill="#9cc3ea" ${S(3)}/>`;
  g += at(lt, 2.4, 620, FL + 40, `<g>${fig(RUKM, 0, 0, 0.44, true, { armF: -70 + 12 * Math.sin(lt * 7), armB: -6, eyeOpen: blink(lt) }, { handItem: fanItem })}</g>`);
  g += at(lt, 2.6, 620, 150, chip(0, 0, 'रुक्मिणी', MC.pink, 24));
  return g;
});
// 27 Krishna eats poha (266.63 - 277.15)
const B6 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + glow(480, 250, 260, 0.35);
  g += fig(SUDAMA, 700, FL + 40, 0.46, true, { armF: 8, armB: -6, headTilt: lt > 4.6 ? 14 : 0, eyeOpen: blink(lt) });
  g += fig(KRISH, 300, FL + 40, 0.52, false, { armF: lt < 4 ? -50 : lt < 7 ? -90 : -60, armB: -6, eyeOpen: blink(lt + 1) });
  g += bundle(500, FL - 10, 1.0);
  if (lt > 1.2 && lt < 4) g += at(lt, 1.2, 300, 110, chip(0, 0, 'भाभी ने क्या भेजा?', MC.red, 24));
  if (lt > 5) for (let i = 0; i < 6; i++) { const p = prog(lt, 5 + i * 0.1, 6.4 + i * 0.1); g += `<circle cx="${lerp(500, 330, p)}" cy="${lerp(FL - 50, 230, p) - 60 * Math.sin(Math.PI * p)}" r="6" fill="${MC.cream}" ${S(2)}/>`; }
  if (lt > 6.8) g += at(lt, 6.8, 480, 80, chip(0, 0, 'पहली मुट्ठी ✓', MC.green, 24));
  return g;
});
// 28 Rukmini stops the second handful (277.15 - 284.03)
const B7 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e');
  g += fig(KRISH, 330, FL + 40, 0.54, false, { armF: -60, armB: -6, eyeOpen: blink(lt) });
  g += bundle(520, FL - 10, 0.9);
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'दूसरी मुट्ठी', MC.saffron, 26));
  g += fig(RUKM, lerp(900, 560, ease(prog(lt, 2.2, 3.6))), FL + 40, 0.5, true, { armF: lt > 3.6 ? -70 : 8, armB: -6, legSwing: walk(lt, lt < 3.6), eyeOpen: blink(lt) });
  if (lt > 3.9) g += at(lt, 3.9, 440, 250, `<g>${glow(0, 0, 60, 0.7)}<path d="M-34,0 L34,0" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/></g>`);
  g += at(lt, 4.8, 330, 160, `<path d="M-30,-20 L30,20 M30,-20 L-30,20" stroke="${MC.red}" stroke-width="0"/>`);
  g += at(lt, 5.0, 700, 140, chip(0, 0, 'सुदामा ने कुछ नहीं माँगा', MC.green, 22));
  return g;
});
// 29 Sudama returns walking (284.03 - 291.43)
const B8 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(SUDAMA, lerp(-60, 560, ease(prog(lt, 0, 6.8))), FL + 40, 0.46, false, { armF: 30, armB: -6, headTilt: 10, legSwing: walk(lt, lt < 6.8), eyeOpen: blink(lt) });
  g += at(lt, 2.2, 600, 120, bubble(0, 0, 'मैंने कुछ माँगा ही नहीं…', 340, 24));
  return g;
});
// 30 palace instead of hut (291.43 - 300.8)
const B9 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + tree(80, FL - 10, 0.6) + tree(900, FL - 10, 0.6);
  const sw = prog(lt, 2.8, 4.2);
  if (sw < 1) g += fade(1 - sw, hut(520, FL - 10, 1.2));
  if (sw > 0) g += fade(sw, glow(520, 260, 340, 0.8) + palace(520, FL - 10, 0.8));
  g += fig(SUDAMA, 220, FL + 40, 0.46, false, { armF: lt > 3.5 ? -100 : 8, armB: lt > 3.5 ? -100 : -6, eyeOpen: blink(lt) });
  if (lt > 6) g += petals(lt, 5, 20) + at(lt, 6.4, 220, 140, chip(0, 0, 'सादगी, भक्ति', MC.green, 24));
  return g;
});
// 31 book: two texts, calendar with ? (300.8 - 312.92)
const B10 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#e7c98a') + glow(480, 230, 260, 0.4);
  g += book(480, 250, 1.6, 0.5);
  g += T(390, 255, 'भागवत', 28, MC.maroon) + T(570, 255, 'महाभारत', 26, MC.maroon);
  g += at(lt, 0.4, 480, 90, chip(0, 0, 'कथा के दो रूप', MC.blue, 28));
  if (lt > 5.5) g += at(lt, 5.5, 480, FL - 10, `<g><rect x="-120" y="-50" width="240" height="90" rx="14" fill="${MC.cream}" ${S(4)}/>${T(0, 10, 'अक्षय तृतीया', 34, MC.red)}</g>`) + at(lt, 7.2, 650, FL - 50, `<text text-anchor="middle" font-family="NSB" font-weight="800" font-size="90" fill="${MC.red}" stroke="${INK}" stroke-width="3">?</text>`);
  return g;
});
// 32 folk tradition (312.92 - 319.5)
const B11 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e') + glow(480, 240, 280, 0.4);
  g += fig(WOMAN, 300, FL + 40, 0.46, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 480, FL + 40, 0.46, false, { armF: -50, armB: -6, eyeOpen: blink(lt + 1) }) + fig(SANJAY, 660, FL + 40, 0.46, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 2) });
  g += at(lt, 0.4, 480, 90, chip(0, 0, 'लोक परंपरा', MC.green, 32));
  g += petals(lt, 11, 14) + at(lt, 3.5, 480, 160, `<g>${T(-120, 0, '❤', 40, MC.red, 'Hind')}${T(0, 0, '❤', 40, MC.red, 'Hind')}${T(120, 0, '❤', 40, MC.red, 'Hind')}</g>`);
  return g;
});
// 33 map of South India: Kuchela (319.5 - 326.48)
const B12 = mk((lt) => {
  let g = bgPlain('#e6eed0', '#d8e3b8');
  g += `<path d="M330,70 L640,70 L690,150 L620,230 L560,330 L500,430 L450,470 L400,380 L350,300 L300,200Z" fill="${MC.leaf}" ${S(5)}/>`;
  g += `<path d="M560,330 L640,360 L690,330" fill="none" stroke="#2f6fb5" stroke-width="0"/>`;
  g += at(lt, 0.6, 480, 60, chip(0, 0, 'दक्षिण भारत', MC.blue, 26));
  g += `<g transform="translate(470,300)">${lt > 1.6 ? `<circle r="${12 + 8 * Math.sin(lt * 6)}" fill="${MC.red}" ${S(3)}/>` : ''}</g>`;
  g += at(lt, 2.4, 760, 300, chip(0, 0, 'कुचेल', MC.red, 36));
  g += fig(SUDAMA, 160, FL + 40, 0.46, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }) + at(lt, 0.8, 160, 160, chip(0, 0, 'सुदामा', MC.green, 24));
  return g;
});
// 34 market (326.48 - 339.59)
const B13 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e') + `<rect x="0" y="120" width="${W}" height="60" fill="${MC.red}" ${S(4)}/>` + Array.from({ length: 10 }, (_, i) => `<path d="M${40 + i * 96},180 l20,34 l20,-34" fill="${i % 2 ? MC.yellow : MC.saffron}" ${S(3)}/>`).join('');
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'पूरे भारत में', MC.red, 28));
  g += `<g transform="translate(160,${FL + 10})">` + at(lt, 2.8, 0, 0, `<g>${glow(0, -30, 70, 0.7)}<circle cx="-22" cy="-20" r="20" fill="${MC.yellow}" ${S(3)}/><circle cx="22" cy="-20" r="20" fill="#d6dde3" ${S(3)}/><circle cx="0" cy="-48" r="20" fill="${MC.yellow}" ${S(3)}/></g>`) + `</g>`;
  g += fig(WOMAN, 300, FL + 40, 0.42, false, { armF: -50, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 5.6, 520, FL + 20, pot(0, 0, 0.6, 0, 0)) + at(lt, 6.2, 630, FL - 10, `<g transform="translate(0,-30)">${fanItem.replace('translate(9,-185)', 'translate(0,0)')}</g>`) + at(lt, 6.8, 740, FL + 10, `<ellipse rx="40" ry="20" fill="#e2c28c" ${S(3)}/><ellipse cy="-8" rx="30" ry="14" fill="#c9a25e" ${S(2)}/>`);
  g += fig(MAN, 860, FL + 40, 0.42, true, { armF: lt > 7.5 ? -60 : 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 8.0, 630, 270, chip(0, 0, 'घड़ा · पंखा · सत्तू दान', MC.blue, 22));
  return g;
});
// 35 Uttarakhand shrines (339.59 - 346.59)
const B14 = mk((lt) => {
  let g = bgPlain('#dfe8f4', '#c9a25e') + mountain(200, FL + 10, 1.3) + mountain(780, FL + 10, 1.5) + temple(480, FL + 10, 0.75);
  const open = ease(prog(lt, 1.6, 3));
  g += `<g opacity="${1 - open}"><rect x="450" y="${FL - 150}" width="60" height="150" fill="${MC.maroon}" ${S(3)}/></g>`;
  g += glow(480, FL - 100, 100 * open, 0.9 * open);
  g += at(lt, 3.6, 480, 60, chip(0, 0, 'चारधाम यात्रा', MC.red, 30));
  g += at(lt, 4.6, 210, 120, chip(0, 0, 'गंगोत्री', MC.blue, 22)) + at(lt, 5.2, 760, 120, chip(0, 0, 'यमुनोत्री', MC.blue, 22));
  return g;
});
// 36 Puri chariot + farmer (346.59 - 358.75)
const B15 = mk((lt) => {
  if (lt < 7.6) {
    let g = bgPlain('#fbe9c0', '#c9a25e') + at(lt, 0.3, 480, 60, chip(0, 0, 'पुरी · जगन्नाथ जी', MC.red, 28));
    g += chariot(560, FL + 10, 1.1, lt);
    g += fig(MAN, 250, FL + 40, 0.44, false, { armF: -40 + 22 * Math.sin(lt * 6), armB: -6, eyeOpen: blink(lt) }, { handItem: axe });
    g += at(lt, 3.8, 250, 150, chip(0, 0, 'रथ बनना शुरू', MC.saffron, 24));
    for (let i = 0; i < 6; i++) { const p = (lt * 1.2 + i / 6) % 1; g += `<circle cx="${300 + 20 * i}" cy="${FL - 60 - 40 * p}" r="3" fill="#a0603a" opacity="${1 - p}"/>`; }
    return g;
  }
  let g = bgPlain('#f8e7bf', '#9a6a3a');
  for (let i = 0; i < 6; i++) g += `<path d="M0,${FL - 20 + i * 24} Q480,${FL - 50 + i * 24} 960,${FL - 20 + i * 24}" fill="none" stroke="#6b4423" stroke-width="6"/>`;
  g += sunFace(780, 110, 44) + fig(FARMER, 400, FL - 20, 0.46, false, { armF: 40 * Math.sin(lt * 4) - 20, armB: -6, eyeOpen: blink(lt) });
  for (let i = 0; i < 8; i++) g += at(lt, 8.2 + i * 0.25, 500 + i * 46, FL + 30 + (i % 2) * 20, `<path d="M0,0 Q-6,-26 0,-40 Q6,-26 0,0Z" fill="${MC.leaf}" ${S(2)}/>`);
  g += at(lt, 8, 480, 70, chip(0, 0, 'नई बुआई', MC.green, 28));
  return g;
}, 0.03);
// 37 Rishabhdev fasting (358.75 - 366.76)
const B16 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + tree(100, FL - 10, 0.6) + tree(860, FL - 10, 0.6);
  const JAIN = { skin: '#e9b48a', bun: false, dhoti: MC.white, uttariya: MC.white };
  g += glow(480, 250, 220, 0.4);
  g += seated(JAIN, 480, FL - 20, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.25 }, {}, MC.cream);
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'ऋषभदेव · तीर्थंकर', MC.blue, 26));
  g += at(lt, 3.6, 730, 150, `<g>${moon(0, 0, 36, 0.3)}${T(0, 80, '१ साल उपवास', 24, MC.maroon, 'Hind')}</g>`);
  return g;
});
// 38 sugarcane juice from King Shreyans (366.76 - 376.64)
const B17 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e') + palace(800, FL - 10, 0.5);
  const JAIN = { skin: '#e9b48a', dhoti: MC.white, uttariya: MC.white };
  g += cane(110, FL + 10, 1.1) + cane(170, FL + 20, 1.0);
  g += fig(KING_S, 360, FL + 40, 0.5, false, { armF: lt > 2 ? -70 : 8, armB: -6, eyeOpen: blink(lt) }, { handItem: lt > 1 && lt < 5 ? '' : '' });
  g += fig(JAIN, 560, FL + 40, 0.5, true, { armF: -60, armB: -60, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.8, 360, 120, chip(0, 0, 'राजा श्रेयांस', MC.red, 22));
  g += at(lt, 2.4, 460, FL - 120, cup(0, 0, 1.4)) + (lt > 2.4 ? glow(460, FL - 150, 60 + 10 * Math.sin(lt * 4), 0.6) : '');
  if (lt > 6.2) g += at(lt, 6.2, 480, 70, chip(0, 0, 'वर्षीतप का पारणा', MC.green, 28)) + petals(lt, 9, 16);
  return g;
});
// 39 meaning (376.64 - 385.02)
const B18 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#e7c98a') + glow(480, 240, 150 + 120 * ease(prog(lt, 3, 7)), 0.8);
  g += fig(WOMAN, 260, FL + 40, 0.46, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 700, FL + 40, 0.46, true, { armF: lt > 2 ? -60 : 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += pot(480, FL - 10, 1.0, 0.6, 0.3 + 0.7 * ease(prog(lt, 3, 7)), lt);
  const n = 2 + Math.floor(4 * ease(prog(lt, 3, 7)));
  for (let i = 0; i < n; i++) g += `<circle cx="${380 + i * 40}" cy="${FL - 190 - 10 * (i % 2)}" r="12" fill="${i % 2 ? MC.yellow : MC.cream}" ${S(2)}/>`;
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'अक्षय का असली मतलब?', MC.red, 28));
  g += at(lt, 4.4, 480, 130, chip(0, 0, 'बाँटने से बढ़ता है', MC.green, 28));
  return g;
});
// 40 teaser: King Janaka ploughing (385.02 - 394.21)
const ploughG = (x: number, y: number, s: number) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-170,-70 L60,-26" ${S(14)}/><path d="M-170,-70 L60,-26" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/><path d="M60,-26 L116,44 L66,44Z" fill="#cfd6dc" ${S(4)}/></g>`;
const oxG = (x: number, y: number, s: number, t: number) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-80" rx="90" ry="50" fill="${MC.cream}" ${S(4)}/>` + [-60, -30, 30, 60].map((lx, i) => `<rect x="${lx - 9}" y="-40" width="18" height="${60 + 6 * Math.sin(t * 8 + i * 1.6)}" fill="${MC.cream}" ${S(3)}/>`).join('') + `<ellipse cx="96" cy="-110" rx="36" ry="28" fill="${MC.cream}" ${S(4)}/><path d="M82,-134 C70,-160 90,-170 96,-150 M110,-134 C122,-160 102,-170 98,-150" fill="none" ${S(5)}/><circle cx="108" cy="-114" r="5" fill="${INK}"/></g>`;
const fieldBg = (lt: number) => `<rect width="${W}" height="${H}" fill="url(#dawn)"/>` + sunFace(700, 230, 58) + `<path d="M0,330 Q140,300 270,320 T960,310 L960,360 L0,360Z" fill="${MC.leaf}" ${S(3)}/><rect x="0" y="${FL - 60}" width="${W}" height="${H}" fill="#9a6a3a"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M0,${FL - 30 + i * 28} Q480,${FL - 60 + i * 28} 960,${FL - 30 + i * 28}" fill="none" stroke="#6b4423" stroke-width="6"/>`).join('') + bird(200, 180, 0.5, Math.sin(lt * 6)) + bird(280, 150, 0.4, Math.cos(lt * 6));
const B19 = mk((lt) => {
  const x = lerp(-250, 380, ease(prog(lt, 0, 7)));
  let g = fieldBg(lt) + at(lt, 0.4, 480, 70, chip(0, 0, 'राजा जनक', MC.red, 28));
  g += oxG(x + 330, FL - 20, 0.55, lt) + oxG(x + 250, FL - 40, 0.5, lt + 1) + ploughG(x + 160, FL - 10, 0.9);
  g += fig(JANAK, x + 70, FL + 20, 0.42, false, { armF: -30, armB: -30, legSwing: walk(lt, lt < 7), eyeOpen: blink(lt) });
  return g;
});
// 41 plough hits something shining (394.21 - 401.91)
const B20 = mk((lt) => {
  const k = prog(lt, 2.2, 4.2);
  let g = fieldBg(lt) + oxG(560, FL - 20, 0.55, 0) + oxG(480, FL - 40, 0.5, 0.5) + ploughG(380, FL - 10, 0.9);
  g += fig(JANAK, 300, FL + 20, 0.42, false, { armF: -30, armB: -30, headTilt: lt > 3 ? 10 : 0, eyeOpen: blink(lt) });
  if (lt > 2.2) g += `<g>${glow(450, FL + 24, 40 + 150 * k, 0.9)}${star(450, FL + 20, 16 + 14 * Math.sin(lt * 8))}</g>`;
  g += at(lt, 4.8, 480, 70, chip(0, 0, 'सीता नवमी', MC.red, 34));
  return g;
});
// 42 outro (401.91 - 410.5)
const B21 = mk((lt, d) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  if (lt < 5.3) {
    g += seated(MAN, 300, FL - 20, 0.36, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + pot(420, FL - 20, 0.45, 0.4, 0.5, lt);
    g += at(lt, 0.3, 640, 170, bubble(0, 0, 'आपके घर में क्या होता है?', 400, 26));
  } else {
    g += fig(KRISH, 480, FL + 40, 0.56, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + at(lt, 5.4, 250, 200, T(0, 0, 'जय श्री कृष्ण', 52, MC.red)) + petals(lt, 7, 30);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 14.8, A1], [14.8, 27.97, A2], [27.97, 36.16, A3], [36.16, 47.07, A4], [47.07, 56.89, A5], [56.89, 66.8, A6], [66.8, 84.38, A7], [84.38, 100.96, A8],
  [100.96, 112.45, A9], [112.45, 128.34, A10], [128.34, 133.61, A11], [133.61, 140.94, A12], [140.94, 148.94, A13], [148.94, 158.84, A14], [158.84, 167.43, A15],
  [167.43, 180.74, A16], [180.74, 190.68, A17], [190.68, 202.29, A18], [202.29, 211.98, A19], [211.98, 218.75, A20], [218.75, 229.2, A21], [229.2, 233.89, A22],
  [233.89, 238.58, B1], [238.58, 249.48, B2], [249.48, 256.98, B3], [256.98, 261.52, B4], [261.52, 266.63, B5], [266.63, 277.15, B6], [277.15, 284.03, B7],
  [284.03, 291.43, B8], [291.43, 300.8, B9], [300.8, 312.92, B10], [312.92, 319.5, B11], [319.5, 326.48, B12], [326.48, 339.59, B13], [339.59, 346.59, B14],
  [346.59, 358.75, B15], [358.75, 366.76, B16], [366.76, 376.64, B17], [376.64, 385.02, B18], [385.02, 394.21, B19], [394.21, 401.91, B20], [401.91, 410.5, B21],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
