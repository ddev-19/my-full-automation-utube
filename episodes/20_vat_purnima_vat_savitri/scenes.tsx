// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, chip, pop, xdefs, rnd, blink, sway,
  KRISH, MUNI, QUEEN, MAN, WOMAN, YUDH, BHIMA, ARJ,
  book, frame, bgCourt, bgForest, bgNight, bgPlain, bgBattle, diya, bubble, couch, lying, badge, verse,
} from './mb3';
import { axe, baby, RAM, SITA, KING2, KING3 } from './mb2';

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
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };

// ---- cast ----
const SAV = { ...WOMAN, skin: '#e3a068' };
const SATY = { skin: '#e0a06a', dhoti: MC.saffron, uttariya: MC.green };
const DYU = { skin: '#e2a46e', crown: 'king', beard: true, dhoti: MC.white, uttariya: MC.red };
const ASHV = { ...KING3 };
const NARAD = { ...MUNI, skin: '#cfa070', dhoti: MC.yellow, uttariya: MC.white };
const YAMA = { skin: '#22273a', crown: 'king', dhoti: MC.maroon, uttariya: MC.black };
const MARK = { ...MUNI };
const WA = { ...WOMAN, skin: '#e3a068' }, WB = { ...WOMAN, skin: '#d9915a' }, WC = { ...WOMAN, skin: '#eab88a' }, WD = { ...WOMAN, skin: '#c98a5a' };
const F = (o: any, x: number, y: number, s: number, flip: boolean, lt: number, pose: any = {}, extra: any = {}) =>
  fig(o, x, y, s, flip, { armF: 8, armB: -6, eyeOpen: blink(lt + x / 90), ...pose }, extra);

// ---- props ----
const bgDusk = (lt: number) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/><circle cx="480" cy="330" r="60" fill="#fff0c4" opacity=".8"/>`;
  g += `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#4a2a1a"/>`;
  g += tree(60, FL - 20, 0.7) + tree(240, FL - 50, 0.45) + tree(720, FL - 50, 0.45) + tree(900, FL - 20, 0.7);
  return g + `<rect width="${W}" height="${H}" fill="#2a1030" opacity=".18"/>`;
};
const banyan = (x: number, b: number, s: number, lt: number, thread = 0) => {
  let g = `<g transform="translate(${x},${b}) scale(${s})">`;
  for (let i = 0; i < 9; i++) { const rx = -300 + i * 75; g += `<path d="M${rx},-300 Q${rx + 8 * Math.sin(lt * 1.5 + i)},-150 ${rx},${-8 - (i % 3) * 4}" fill="none" stroke="${MC.maroon}" stroke-width="7" stroke-linecap="round"/>`; }
  g += `<path d="M-64,0 C-52,-120 -74,-220 -44,-320 L44,-320 C74,-220 52,-120 64,0Z" fill="${MC.maroon}" ${S(5)}/><path d="M-20,-10 C-14,-120 -22,-200 -6,-300 M24,-10 C18,-120 26,-200 12,-300" fill="none" stroke="#a0603a" stroke-width="4"/>`;
  for (let i = 0; i < 9; i++) { const cx = -250 + i * 62, cy = -350 - ((i % 3) * 34) + (i > 3 && i < 6 ? -30 : 0); g += `<ellipse cx="${cx}" cy="${cy}" rx="98" ry="62" fill="${i % 2 ? MC.leaf : MC.green}" ${S(4)}/>`; }
  for (let i = 0; i < 7; i++) g += `<circle cx="${-210 + i * 70}" cy="${-330 - (i % 2) * 40}" r="7" fill="${MC.red}" ${S(2)}/>`;
  for (let i = 0; i < thread; i++) { const y = -24 - i * 20; g += `<path d="M-60,${y} Q0,${y + 24} 60,${y}" fill="none" stroke="${INK}" stroke-width="9"/><path d="M-60,${y} Q0,${y + 24} 60,${y}" fill="none" stroke="${MC.white}" stroke-width="5"/>`; }
  return g + `</g>`;
};
const hut = (x: number, b: number, s = 1) => `<g transform="translate(${x},${b}) scale(${s})"><path d="M-120,0 L-120,-130 L0,-190 L120,-130 L120,0Z" fill="#a0603a" ${S(4)}/><path d="M-150,-120 L0,-230 L150,-120Z" fill="#6b3a1a" ${S(4)}/><rect x="-30" y="-90" width="60" height="90" fill="#2b170a"/></g>`;
const soul = (x: number, y: number, lt: number, s = 1) => `<g transform="translate(${x},${y + 4 * Math.sin(lt * 4)}) scale(${s})">${glow(0, 0, 54, 0.95)}${fig({ ...MAN, skin: '#fff0c4' }, 0, 22, 0.085, false, { armF: 8, armB: -6 })}</g>`;
const lota = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26,0 C-34,-30 -20,-50 -10,-56 L10,-56 C20,-50 34,-30 26,0Z" fill="${MC.yellow}" ${S(3)}/><rect x="-14" y="-66" width="28" height="12" fill="${MC.yellow}" ${S(3)}/></g>`;
const thali = (x: number, y: number, s = 1, lt = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="50" ry="14" fill="${MC.yellow}" ${S(3)}/>` + [-28, -10, 8, 26].map((dx, i) => `<circle cx="${dx}" cy="${-10 - (i % 2) * 5}" r="8" fill="${[MC.saffron, MC.red, MC.pink, MC.saffron][i]}" ${S(2)}/>`).join('') + `<circle cx="0" cy="-24" r="6" fill="${MC.yellow}"/><path d="M0,-44 C6,-36 5,-30 0,-27 C-5,-30 -6,-36 0,-44Z" fill="${MC.saffron}"/></g>`;
const eyeIcon = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,0 Q0,-60 70,0 Q0,50 -70,0Z" fill="${MC.white}" ${S(5)}/><circle r="26" fill="${MC.blue}" ${S(4)}/><circle r="11" fill="${INK}"/><path d="M-80,-6 L-100,-20 M80,-6 L100,-20" ${S(4)}/></g>`;
const crownIcon = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,40 L-60,-10 L-30,20 L0,-40 L30,20 L60,-10 L60,40Z" fill="${MC.yellow}" ${S(5)}/><rect x="-60" y="30" width="120" height="20" fill="${MC.red}" ${S(4)}/>` + [-30, 0, 30].map((dx) => `<circle cx="${dx}" cy="40" r="6" fill="${MC.white}" ${S(2)}/>`).join('') + `</g>`;
const kids = (x: number, y: number, lt: number, t0: number, n = 40, cols = 10) => { let g = ''; for (let i = 0; i < n; i++) { const cx = x + (i % cols) * 34 - cols * 17, cy = y + Math.floor(i / cols) * 54; g += at(lt, t0 + i * 0.05, cx, cy, fig(MAN, 0, 28, 0.09, false, { armF: -100, armB: -100 }, { uttariya: [MC.red, MC.green, MC.blue, MC.saffron][i % 4] })); } return g; };
const foot = (x: number, y: number) => `<g transform="translate(${x},${y})"><ellipse rx="11" ry="17" fill="${MC.saffron}" ${S(3)}/>` + [-8, -3, 2, 7].map((dx) => `<circle cx="${dx}" cy="-21" r="3" fill="${MC.saffron}" ${S(1.5)}/>`).join('') + `</g>`;
const hands = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,10 L0,-40 L30,10Z" fill="${MC.yellow}" ${S(3)}/><ellipse cx="0" cy="14" rx="36" ry="10" fill="${MC.saffron}" ${S(3)}/></g>`;
const pairWomen = (cx: number, lt: number, R = 200, s = 0.3, speed = 0.55, n = 4) => {
  const L = [WA, WB, WC, WD]; const arr = [];
  for (let i = 0; i < n; i++) { const a = lt * speed + i * 2 * Math.PI / n; arr.push([Math.sin(a), cx + R * Math.cos(a), i, a]); }
  arr.sort((p, q) => p[0] - q[0]);
  return arr.map(([sn, x, i]) => F(L[i % 4], x, FL + 36 + 26 * sn, s + 0.03 * sn, sn > 0, lt, { armF: -40, armB: -30, legSwing: walk(lt, true, i) })).join('');
};
const stoneRoad = (lt: number, off = 0) => { let g = `<path d="M0,${FL + 30} L${W},${FL + 30}" stroke="#2b170a" stroke-width="3"/>`; for (let i = 0; i < 12; i++) { const x = ((i * 90 - off) % 1000 + 1000) % 1000 - 20; g += `<path d="M${x},${FL + 70} l12,-14 l16,14Z" fill="#8a6a55" ${S(2)}/>`; if (i % 3 === 0) g += `<path d="M${x + 40},${FL + 78} l0,-22 m-8,10 l8,-10 l8,10" stroke="${MC.green}" stroke-width="3" fill="none"/>`; } return g; };
const earth = (col = '#c9a25e') => `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="${col}"/>`;

// ---------------- scenes ----------------
// 1 Yama stops, looks back (0–11.65)
const A1 = mk((lt) => {
  let g = bgDusk(lt);
  const yx = lerp(380, 600, ease(prog(lt, 0, 1.1)));
  const turn = lt > 1.6;
  g += F(YAMA, yx, FL + 40, 0.62, turn, lt, { armF: turn ? -60 : 8, legSwing: walk(lt, lt < 1.1) });
  g += soul(turn ? yx - 40 : yx + 70, FL - 150, lt, 0.9);
  const sx = lerp(-80, 280, ease(prog(lt, 4.6, 11.4)));
  g += F(SAV, sx, FL + 50, 0.36, false, lt, { legSwing: 0 });
  return g;
});
// 2 "go back" (11.65–17.52)
const A2 = mk((lt) => {
  let g = bgDusk(lt);
  g += F(YAMA, 650, FL + 40, 0.62, true, lt, { armF: -80 + sway(lt, 10, 6) });
  g += soul(580, FL - 120, lt, 0.9);
  g += F(SAV, 280, FL + 50, 0.38, false, lt, { armF: lt > 3 ? 12 : 8 });
  g += at(lt, 2.4, 470, 110, `<circle r="34" fill="${MC.cream}" ${S(4)}/><path d="M-16,-16 L16,16 M16,-16 L-16,16" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/>`);
  return g;
});
// 3 Savitri: "I'll go where he goes" (17.52–26.21)
const A3 = mk((lt) => {
  let g = bgDusk(lt);
  const adv = ease(prog(lt, 3.0, 7.0));
  g += F(YAMA, 700, FL + 40, 0.62, true, lt, { armF: 8 });
  g += soul(630, FL - 120, lt, 0.9);
  g += F(SAV, lerp(250, 390, adv), FL + 50, 0.38, false, lt, { armF: lt > 1 ? -100 : 8, armB: lt > 1 ? -100 : -6, legSwing: walk(lt, adv > 0 && adv < 1) });
  g += at(lt, 6.6, 390, 130, chip(0, 0, 'सावित्री', MC.red, 28));
  return g;
});
// 4 Vat Purnima: women circle the banyan (26.21–36.55)
const A4 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e') + sunFace(840, 100, 36);
  g += banyan(480, FL + 20, 0.7, lt, Math.floor(prog(lt, 3, 7) * 8));
  g += pairWomen(480, lt, 250, 0.3);
  g += at(lt, 6.4, 480, 52, chip(0, 0, 'वट पूर्णिमा', MC.red, 30));
  return g;
});
// 5 Mahabharata, Vana Parva (36.55–42.93)
const A5 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += book(300, 220, 1.5, 0.5 + 0.15 * Math.sin(lt * 2));
  g += bgForestMini(lt, 700);
  g += at(lt, 3.1, 300, 390, chip(0, 0, 'महाभारत · वनपर्व', MC.blue, 28));
  return g;
});
function bgForestMini(lt: number, x: number) { return tree(x, FL + 10, 0.8) + tree(x + 170, FL - 10, 0.6) + tree(x - 150, FL - 20, 0.5) + bird(x + 20, 130, 0.45, Math.sin(lt * 5)); }
// 6 Pandavas in forest, Markandeya tells Yudhishthira (42.93–55.26)
const A6 = mk((lt) => {
  let g = bgForest(lt);
  g += seated(MARK, 640, FL - 40, 0.42, true, { armF: -70 + sway(lt, 10, 5), armB: -6 }, {}, MC.saffron);
  g += seated(YUDH, 400, FL - 40, 0.4, false, { armF: 8, armB: -6, headTilt: 8, eyeOpen: blink(lt) }, {}, MC.green);
  g += seated(BHIMA, 250, FL - 30, 0.34, false, { headTilt: 18, eyeOpen: 0.4 }, {}, MC.red) + seated(ARJ, 120, FL - 30, 0.34, false, { headTilt: 18, eyeOpen: 0.4 }, {}, MC.blue);
  g += at(lt, 4.3, 640, 100, chip(0, 0, 'मार्कंडेय ऋषि', MC.saffron, 24)) + at(lt, 5.0, 400, 160, chip(0, 0, 'युधिष्ठिर', MC.green, 22));
  if (lt > 6.6) g += glow(820, 250, 60 + 6 * Math.sin(lt * 3), 0.9) + fade(prog(lt, 6.6, 7.4), F(SAV, 820, FL + 30, 0.3, true, lt, { armF: -100, armB: -100 }));
  return g;
});
// 7 King Ashvapati alone (55.26–60.88)
const A7 = mk((lt) => {
  let g = bgCourt(lt);
  g += seated(ASHV, 480, FL - 40, 0.5, false, { armF: -40, armB: -6, headTilt: 14, eyeOpen: lt % 4 < 3 ? 0.3 : 1 }, {}, MC.red);
  g += at(lt, 0.2, 480, 108, chip(0, 0, 'राजा अश्वपति', MC.red, 26));
  g += at(lt, 2.7, 700, 250, `<circle r="40" fill="${MC.cream}" ${S(4)}/>${T(0, 14, '?', 46, MC.red, 'Hind')}`);
  g += `<g transform="translate(250,${FL - 20})">` + `<rect x="-70" y="-26" width="140" height="22" fill="${MC.pink}" ${S(3)}/><rect x="-70" y="-4" width="12" height="24" fill="${MC.maroon}"/><rect x="58" y="-4" width="12" height="24" fill="${MC.maroon}"/></g>`;
  return g;
});
// 8 Prayer by the fire, Savitri born (60.88–71.09)
const A8 = mk((lt) => {
  let g = bgCourt(lt) + fire(480, FL - 10, 1, lt);
  g += seated(ASHV, 250, FL - 30, 0.42, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.red) + seated(QUEEN, 710, FL - 30, 0.4, true, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.red);
  const b = prog(lt, 4.1, 5.2);
  if (b > 0) g += glow(480, 190, 150 * b, 0.9 * b) + `<g transform="translate(480,${230 - 30 * Math.sin(Math.PI * b)}) scale(${0.9 * b})">${baby(0, 0, 1)}</g>`;
  g += at(lt, 8.4, 480, 80, `<g>${chip(0, 0, 'सावित्री', MC.red, 30)}</g>`);
  return g;
});
// 9 Savitri grown, radiant; princes retreat (71.09–79.39)
const A9 = mk((lt) => {
  let g = bgCourt(lt);
  g += glow(480, 260, 190, 0.7) + F(SAV, 480, FL + 40, 0.5, false, lt, { armF: 8 });
  [KING2, KING3, ARJ].forEach((p, i) => { const x = lerp(120 + i * 70, -80 - i * 40, ease(prog(lt, 3.8 + i * 0.4, 7.4))); g += F(p, x, FL + 50, 0.3, false, lt, { headTilt: -10, legSwing: 0 }); });
  [KING2, KING3].forEach((p, i) => { const x = lerp(840 - i * 70, 1040 + i * 40, ease(prog(lt, 4.2 + i * 0.4, 7.6))); g += F(p, x, FL + 50, 0.3, true, lt); });
  g += at(lt, 4.0, 480, 110, `<circle r="40" fill="${MC.cream}" ${S(4)}/><path d="M-10,-4 L-10,-20 M10,-4 L10,-20" ${S(4)}/><path d="M-18,10 Q0,-4 18,10" fill="none" ${S(4)}/>`);
  return g;
});
// 10 Father: choose your own husband; chariot (79.39–89.47)
const A10 = mk((lt) => {
  let g = bgCourt(lt);
  g += seated(ASHV, 250, FL - 40, 0.44, false, { armF: lt > 4 ? -60 + sway(lt, 8, 4) : 8, eyeOpen: blink(lt) }, {}, MC.red);
  g += F(SAV, 480, FL + 40, 0.46, true, lt, { armF: lt > 7 ? -100 : 8, armB: lt > 7 ? -100 : -6 });
  g += at(lt, 1.0, 700, 150, `<path d="M0,-50 C60,-50 60,30 0,30 C-60,30 -60,-50 0,-50Z" fill="${MC.pink}" ${S(4)}/><path d="M-30,-10 L-10,10 L30,-24" fill="none" stroke="${MC.green}" stroke-width="10" stroke-linecap="round"/>`);
  return g;
});
// 11 Savitri's chariot; meets Satyavan (89.47–99.43)
const A11 = mk((lt) => {
  let g = bgForest(lt);
  const x = lerp(-330, 420, ease(prog(lt, 0, 6)));
  const rolling = lt < 6;
  g += horse(x + 250, FL + 20, 0.62, rolling ? lt : 0) + chariot(x, FL + 20, 0.78, lt) + F(SAV, x + 20, FL - 110, 0.36, false, lt, { armF: -30 });
  const sv = fade(prog(lt, 4.8, 5.6), F(SATY, 800, FL + 40, 0.42, true, lt, { armF: 8 }, { handItem: axe }));
  g += sv;
  g += at(lt, 6.5, 800, 130, chip(0, 0, 'सत्यवान', MC.green, 28));
  if (lt > 8.2) g += at(lt, 8.2, 800, 200, chip(0, 0, 'राजकुमार', MC.saffron, 22));
  return g;
});
// 12 Blind king in hermitage (99.43–106.79)
const A12 = mk((lt) => {
  let g = bgForest(lt) + hut(230, FL - 10, 1);
  g += seated(DYU, 640, FL - 40, 0.44, true, { armF: 8, eyeOpen: 0.06 }, {}, MC.saffron);
  g += at(lt, 1.0, 640, 100, chip(0, 0, 'राजा द्युमत्सेन', MC.red, 22));
  if (lt > 1.7) g += at(lt, 1.8, 820, 330, `<g><path d="M-40,0 L-40,-60 L-20,-80 L0,-60 L20,-80 L40,-60 L40,0Z" fill="${MC.yellow}" ${S(4)}/><path d="M-50,-90 L50,10 M50,-90 L-50,10" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/></g>`);
  g += F(SATY, lerp(-60, 430, ease(prog(lt, 3.8, 6.8))), FL + 40, 0.36, false, lt, { legSwing: walk(lt, lt < 6.8) }, { handItem: axe });
  return g;
});
// 13 Savitri tells father; Narada in court (106.79–114.18)
const A13 = mk((lt) => {
  let g = bgCourt(lt);
  g += seated(ASHV, 190, FL - 40, 0.42, false, { eyeOpen: blink(lt) }, {}, MC.red) + seated(NARAD, 790, FL - 40, 0.42, true, { eyeOpen: blink(lt + 1) }, {}, MC.saffron);
  g += F(SAV, 480, FL + 40, 0.44, false, lt, { armF: lt > 1.5 ? -50 + sway(lt, 8, 5) : 8 });
  g += at(lt, 3.8, 790, 100, chip(0, 0, 'नारद मुनि', MC.blue, 24));
  g += at(lt, 1.8, 480, 120, `<path d="M0,-50 C60,-50 60,30 0,30 C-60,30 -60,-50 0,-50Z" fill="${MC.pink}" ${S(4)}/><path d="M-30,-10 L-10,10 L30,-24" fill="none" stroke="${MC.green}" stroke-width="10" stroke-linecap="round"/>`);
  return g;
});
// 14 Narada warns: one year left (114.18–123.91)
const A14 = mk((lt) => {
  let g = bgCourt(lt);
  g += F(NARAD, 220, FL + 40, 0.48, false, lt, { armF: lt > 0.3 ? -70 + sway(lt, 6, 4) : 8 }) + seated(ASHV, 780, FL - 40, 0.42, true, { headTilt: lt > 6.6 ? 14 : 0, eyeOpen: lt > 6.6 ? 0.4 : 1 }, {}, MC.red);
  g += at(lt, 3.2, 480, 150, badge(0, 0, '१', 'साल', MC.red, 0.8));
  if (lt > 3.2) { const k = prog(lt, 3.4, 8); g += `<g transform="translate(480,330)"><circle r="40" fill="${MC.cream}" ${S(4)}/><path d="M0,0 L0,-26" ${S(4)}/><path d="M0,0 L${(20 * Math.cos(k * 12)).toFixed(1)},${(20 * Math.sin(k * 12)).toFixed(1)}" ${S(4)}/></g>`; }
  if (lt > 6.6) g += `<g opacity="${prog(lt, 6.6, 7.4)}">${[0, 1, 2].map((i) => `<path d="M${700 + i * 30},${190 - i * 6} l-8,-18 l16,0Z" fill="${MC.red}" ${S(2)}/>`).join('')}</g>` + at(lt, 6.6, 780, 130, `<circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 34, MC.red, 'Hind')}`);
  return g;
});
// 15 Savitri firm; wedding (123.91–131.69)
const A15 = mk((lt) => {
  let g = bgCourt(lt);
  g += F(SAV, 330, FL + 40, 0.48, false, lt, { armF: lt > 0.3 && lt < 3.5 ? -20 : 8 }) + F(ASHV, 720, FL + 40, 0.42, true, lt, { headTilt: 10 });
  if (lt > 3.6) {
    g += fade(prog(lt, 3.6, 4.4), `<rect width="${W}" height="${H}" fill="${MC.cream}" opacity=".0"/>` + `<g>${fire(480, FL - 6, 0.85, lt)}</g>` + F(SATY, 640, FL + 40, 0.44, true, lt, { armF: -100, armB: -100 }) + F(SAV, 330, FL + 40, 0.48, false, lt, { armF: -100, armB: -100 }));
    g += petals(lt, 11, 24);
  }
  return g;
});
// 16 jewels off, serves the in-laws (131.69–140.13)
const A16 = mk((lt) => {
  let g = bgForest(lt) + hut(190, FL - 10, 0.9);
  const sx = lt < 3.2 ? 330 : lerp(330, 520, ease(prog(lt, 3.8, 5.5)));
  g += F(SAV, sx, FL + 40, 0.46, false, lt, { armF: lt > 3.8 ? -45 : 8 });
  for (let i = 0; i < 5; i++) { const k = prog(lt, 0.6 + i * 0.4, 1.6 + i * 0.4); if (k > 0 && k < 1) g += `<circle cx="${sx + 10 + 130 * k * (i % 2 ? 1 : -1)}" cy="${FL - 140 - 60 * Math.sin(Math.PI * k) + 220 * k * k}" r="${10 + (i % 2) * 4}" fill="${MC.yellow}" ${S(3)} opacity="${1 - k * 0.5}"/>`; }
  g += seated(DYU, 760, FL - 40, 0.42, true, { eyeOpen: 0.06 }, {}, MC.saffron);
  if (lt > 5.2) g += lota(sx + 80, FL - 40, 1.0) + at(lt, 5.4, 640, 330, `<path d="M0,0 q-14,-14 0,-26 q14,12 0,26Z" fill="${MC.blue}" ${S(2)}/>`);
  g += at(lt, 6.0, 760, 110, chip(0, 0, 'सेवा', MC.green, 26));
  return g;
});
// 17 three-day fast (140.13–147.07)
const A17 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216');
  for (let i = 0; i < 3; i++) g += at(lt, 1.0 + i * 1.2, 250 + i * 230, 120, badge(0, 0, ['१', '२', '३'][i], 'दिन', MC.saffron, 0.5));
  g += at(lt, 3.9, 480, 70, chip(0, 0, 'तीन दिन का व्रत', MC.yellow, 26));
  g += seated(SAV, 480, FL - 20, 0.44, false, { armF: -100, armB: -100, eyeOpen: 0.08 }, {}, MC.red);
  for (let i = 0; i < 3; i++) g += diya(300 + i * 180, FL + 50, 0.8, lt + i);
  return g;
});
// 18 into the forest, Satyavan chops, headache (147.07–157.51)
const A18 = mk((lt) => {
  let g = bgForest(lt);
  const x = lerp(-60, 400, ease(prog(lt, 0, 3.8)));
  const chop = lt > 4.0 && lt < 8.4;
  const ill = lt > 8.4;
  g += F(SATY, x + 40, FL + 40, 0.44, false, lt, { legSwing: walk(lt, lt < 3.8), armF: chop ? -80 + 40 * Math.sin(lt * 9) : ill ? -120 : 8, headTilt: ill ? 16 : 0, eyeOpen: ill ? 0.3 : blink(lt) }, { handItem: ill ? undefined : axe });
  g += F(SAV, x - 90, FL + 50, 0.4, false, lt, { legSwing: walk(lt, lt < 3.8, 2) });
  g += tree(640, FL + 10, 0.9);
  if (chop) g += `<path d="M${470 + 10 * Math.sin(lt * 9)},${FL - 90} l14,-12 m-4,24 l18,-4" stroke="${MC.yellow}" stroke-width="4" fill="none"/>`;
  if (ill) g += at(lt, 8.5, x + 90, 120, `<path d="M-20,0 L-6,-26 L8,0 L22,-26" fill="none" stroke="${MC.red}" stroke-width="7" stroke-linecap="round"/>`);
  return g;
});
// 19 lap + Yama arrives (157.51–165.11)
const A19 = mk((lt) => {
  let g = bgForest(lt) + `<rect x="0" y="0" width="${W}" height="${H}" fill="#2a1030" opacity="${0.12 + 0.2 * prog(lt, 3, 5)}"/>`;
  g += tree(780, FL + 10, 0.9);
  g += seated(SAV, 380, FL - 30, 0.42, false, { armF: 30, armB: 10, headTilt: 10 }, {}, '#8a5a2b');
  g += lying(SATY, 570, FL - 56, 0.38);
  if (lt > 3.0) { const k = ease(prog(lt, 3.0, 4.6)); g += fade(k, F(YAMA, lerp(1000, 820, k), FL + 30, 0.66, true, lt, { armF: -60 })); g += glow(820, FL - 150, 100 * k, 0.4 * k); }
  return g;
}, 0.045);
// 20 soul leaves; Yama heads south (165.11–171.55)
const A20 = mk((lt) => {
  let g = bgForest(lt);
  g += seated(SAV, 220, FL - 30, 0.4, false, { armF: 30, armB: 10 }, {}, '#8a5a2b') + lying(SATY, 400, FL - 56, 0.36);
  const up = ease(prog(lt, 0.6, 2.4));
  const yx = lerp(660, 860, ease(prog(lt, 3.6, 6.4)));
  g += F(YAMA, yx, FL + 36, 0.6, false, lt, { armF: -70, legSwing: walk(lt, lt > 3.6) });
  g += soul(lerp(300, lt < 3.6 ? 520 : yx + 70, up) , lerp(FL - 120, lt < 3.6 ? 150 : FL - 150, up), lt, 1.1);
  return g;
});
// 21 Savitri follows over thorns (171.55–183.79)
const A21 = mk((lt) => {
  let g = bgDusk(lt) + stoneRoad(lt, lt * 40);
  g += F(YAMA, 620, FL + 36, 0.6, lt > 5.5 && lt < 9, lt, { armF: lt > 5.5 && lt < 9 ? -70 : 8, legSwing: walk(lt, lt < 5.5 || lt > 9) });
  g += soul(lt > 5.5 && lt < 9 ? 560 : 690, FL - 150, lt, 0.9);
  g += F(SAV, lerp(-60, 340, ease(prog(lt, 0, 5.5))), FL + 52, 0.38, false, lt, { legSwing: walk(lt, lt < 5.5 || lt > 9, 1), armF: lt > 9.2 ? -100 : 8, armB: lt > 9.2 ? -100 : -6 });
  g += at(lt, 3.0, 220, 380, `<path d="M0,0 l-10,-30 m10,30 l0,-34 m0,34 l10,-30" stroke="${MC.red}" stroke-width="5" stroke-linecap="round" fill="none"/>`);
  return g;
});
// 22 seven steps friendship (183.79–192.01)
const A22 = mk((lt) => {
  let g = bgDusk(lt) + earth('#4a2a1a');
  for (let i = 0; i < 7; i++) g += at(lt, 0.6 + i * 0.5, 280 + i * 46, FL + 70 - (i % 2) * 10, foot(0, 0));
  g += F(SAV, 190, FL + 40, 0.4, false, lt, { armF: -100, armB: -100 }) + F(YAMA, 760, FL + 36, 0.6, true, lt, { armF: lt > 5.4 ? -40 : 8, headTilt: lt > 5.4 ? -6 : 0 });
  g += at(lt, 4.2, 480, 120, chip(0, 0, 'सात कदम = मित्रता', MC.saffron, 28));
  if (lt > 5.8) g += at(lt, 5.8, 760, 90, `<circle r="30" fill="${MC.cream}" ${S(3)}/><path d="M-14,4 Q0,20 14,4" fill="none" stroke="${MC.red}" stroke-width="5" stroke-linecap="round"/><circle cx="-8" cy="-8" r="3" fill="${INK}"/><circle cx="8" cy="-8" r="3" fill="${INK}"/>`);
  return g;
});
// boon scene base
const boon = (lt: number, icon: string, t0: number, extra = '') => {
  let g = bgDusk(lt) + earth('#4a2a1a');
  g += F(SAV, 250, FL + 40, 0.4, false, lt, { armF: lt > t0 - 0.5 ? -90 : 8, armB: lt > t0 - 0.5 ? -90 : -6 });
  g += F(YAMA, 720, FL + 36, 0.6, true, lt, { armF: lt > t0 ? -100 + sway(lt, 6, 4) : 8 });
  return g + icon + extra;
};
// 23 boon intro + first boon eyes (192.01–200.74)
const A23 = mk((lt) => boon(lt, at(lt, 0.5, 480, 140, `<path d="M-90,0 L90,0" stroke="${MC.red}" stroke-width="6"/><circle cx="-90" cy="0" r="8" fill="${MC.red}"/>`) + (lt > 4.0 ? `<g opacity="${prog(lt, 4.0, 4.6)}">${glow(480, 200, 130, 0.9)}${eyeIcon(480, 200, 1.0)}</g>` : '') + at(lt, 4.6, 480, 340, chip(0, 0, 'पहला वर', MC.saffron, 26)), 4.0));
// 24 second boon kingdom (200.74–209.97)
const A24 = mk((lt) => boon(lt, (lt > 2.6 ? `<g opacity="${prog(lt, 2.6, 3.2)}">${glow(480, 200, 130, 0.9)}${crownIcon(480, 210, 1.2)}</g>` : '') + at(lt, 3.0, 480, 340, chip(0, 0, 'दूसरा वर', MC.saffron, 26)) + (lt > 5.4 ? fade(prog(lt, 5.4, 6.2), `<g transform="translate(480,350)">${palace(0, 80, 0.2)}</g>`) : ''), 2.4));
// 25 third boon 100 sons for father (209.97–215.19)
const A25 = mk((lt) => boon(lt, kids(480, 120, lt, 1.4, 30, 10) + at(lt, 1.0, 480, 345, chip(0, 0, 'तीसरा वर', MC.saffron, 26)) + F(ASHV, 480, FL - 100, 0.0001, false, lt), 1.0));
// 26 gifts for others (215.19–223.92)
const A26 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const items = [eyeIcon(0, 0, 0.8), crownIcon(0, 0, 1.0), `<g>${kids(0, -20, lt, 99, 6, 3)}</g>`];
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'तीनों वर — दूसरों के लिए', MC.green, 30));
  [eyeIcon(0, 0, 0.8), crownIcon(0, 0, 1.1), `<g transform="translate(-20,-10)">${[0, 1, 2, 3, 4].map((i) => fig(MAN, i * 22, 40, 0.1, false, { armF: -100, armB: -100 })).join('')}</g>`].forEach((ic, i) => { g += at(lt, 1.6 + i * 0.5, 220 + i * 260, 200, glow(0, 0, 80, 0.5) + ic); });
  const sx = lerp(100, 700, ease(prog(lt, 3.4, 8.6)));
  g += F(SAV, sx, FL + 40, 0.42, false, lt, { legSwing: walk(lt, lt > 3.4 && lt < 8.6) });
  g += at(lt, 4.5, 480, 330, `<path d="M-50,10 L50,10 M30,-10 L50,10 L30,30" stroke="${MC.red}" stroke-width="8" fill="none" stroke-linecap="round"/>`);
  return g;
});
// 27 fourth boon: anything except Satyavan (223.92–231.64)
const A27 = mk((lt) => boon(lt, (lt > 0.6 ? `<g opacity="${prog(lt, 0.6, 1.4)}">${glow(480, 200, 140, 0.8)}<path d="M-50,-30 C-50,-90 0,-80 0,-40 C0,-80 50,-90 50,-30 C50,10 0,40 0,60 C0,40 -50,10 -50,-30Z" transform="translate(480,190) scale(1.2)" fill="${MC.pink}" ${S(4)}/></g>` : '') + (lt > 4.4 ? at(lt, 4.4, 480, 200, `<circle r="58" fill="none" stroke="${MC.red}" stroke-width="10"/><path d="M-40,-40 L40,40" stroke="${MC.red}" stroke-width="10"/>`) + at(lt, 4.4, 480, 330, chip(0, 0, 'सत्यवान का जीवन नहीं', MC.red, 24)) : ''), 0.6));
// 28 hundred sons from Satyavan; tathastu (231.64–238.03)
const A28 = mk((lt) => boon(lt, `<g transform="translate(480,90) scale(1.5) translate(-480,-110)">${kids(480, 110, lt, 0.8, 30, 10)}</g>` + at(lt, 3.0, 480, 330, chip(0, 0, 'सौ पुत्र', MC.saffron, 28)) + (lt > 5.2 ? at(lt, 5.2, 480, 260, `<circle r="36" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 38, MC.red, 'Hind')}`) : ''), 0.6));
// 29 Yama stops, smiles, restores life (238.03–247.08)
const A29 = mk((lt) => {
  let g = bgDusk(lt) + earth('#4a2a1a');
  g += F(SAV, 250, FL + 40, 0.4, false, lt, { armF: -100, armB: -100 }) + F(YAMA, 720, FL + 36, 0.6, true, lt, { armF: lt > 3.5 ? -80 : 8, headTilt: lt > 3.5 ? -6 : 0 });
  g += at(lt, 1.6, 480, 110, `<circle r="36" fill="${MC.cream}" ${S(3)}/>${T(0, 14, '?', 44, MC.red, 'Hind')}`);
  if (lt > 4.4) { const k = ease(prog(lt, 4.4, 8)); g += soul(lerp(700, 420, k), lerp(FL - 150, FL - 160, k), lt, 1.1); g += glow(250, FL - 150, 90 * prog(lt, 7.0, 8.4), 0.7); }
  if (lt > 3.6) g += at(lt, 3.6, 530, 190, `<circle r="30" fill="${MC.cream}" ${S(3)}/><path d="M-14,4 Q0,20 14,4" fill="none" stroke="${MC.red}" stroke-width="5" stroke-linecap="round"/><circle cx="-8" cy="-8" r="3" fill="${INK}"/><circle cx="8" cy="-8" r="3" fill="${INK}"/>`);
  return g;
});
// 30 Satyavan wakes; sight and kingdom return (247.08–258.11)
const A30 = mk((lt) => {
  let g = bgForest(lt);
  if (lt < 4.2) {
    const up = ease(prog(lt, 0.4, 3.6));
    g += tree(780, FL + 10, 0.9) + seated(SAV, 330, FL - 30, 0.42, false, { armF: 30, armB: 10 }, {}, '#8a5a2b');
    g += `<g transform="translate(480,${FL - 56}) rotate(${-90 + 90 * up})  scale(0.38)">${fig(SATY, 0, 0, 1, false, { armF: 8, armB: -6, eyeOpen: up > 0.4 ? 1 : 0.1 }).replace(/^<g transform="[^"]*"/, '<g')}</g>`;
    g += glow(480, FL - 160, 90 * up, 0.5);
  } else {
    g += hut(200, FL - 10, 0.95) + seated(DYU, 480, FL - 40, 0.44, false, { eyeOpen: prog(lt, 5.2, 6.0) > 0.5 ? 1 : 0.06 }, {}, MC.saffron);
    g += F(SATY, 620, FL + 40, 0.42, true, lt) + F(SAV, 720, FL + 44, 0.4, true, lt);
    if (lt > 5.2) g += at(lt, 5.2, 480, 110, eyeIcon(0, 0, 0.6)) + glow(480, 200, 70 * prog(lt, 5.2, 6), 0.8);
    if (lt > 7.4) g += fade(prog(lt, 7.4, 8.4), `<g transform="translate(880,250)">${palace(0, 100, 0.22)}</g>`) + at(lt, 7.6, 800, 110, crownIcon(0, 0, 0.7));
  }
  return g;
});
// 31 the banyan is not in the Mahabharata (258.11–268.14)
const A31 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += `<g transform="translate(300,50)"><rect x="-240" y="0" width="480" height="360" rx="14" fill="${MC.cream}" ${S(5)}/><rect x="-262" y="-14" width="524" height="28" rx="14" fill="${MC.maroon}" ${S(3)}/><rect x="-262" y="346" width="524" height="28" rx="14" fill="${MC.maroon}" ${S(3)}/></g>`;
  g += at(lt, 0.3, 300, 112, chip(0, 0, 'महाभारत', MC.blue, 28));
  g += tree(220, 360, 0.4) + seated(SAV, 380, 350, 0.22, true, { armF: 30, armB: 10 }, {}, '#8a5a2b') + lying(SATY, 430, 334, 0.2);
  g += at(lt, 3.3, 760, 300, `<g>${banyan(0, 120, 0.4, lt)}<circle cx="0" cy="-60" r="110" fill="none" stroke="${MC.red}" stroke-width="12"/><path d="M-78,-138 L78,18" stroke="${MC.red}" stroke-width="12"/></g>`);
  g += at(lt, 4.6, 300, 450, chip(0, 0, 'एक जंगल का पेड़', MC.green, 26));
  return g;
});
// 32 later tradition: banyan (268.14–277.63)
const A32 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += `<rect x="478" y="12" width="4" height="${H}" fill="${INK}"/>`;
  g += `<g transform="translate(240,50)"><rect x="-190" y="0" width="380" height="300" rx="12" fill="${MC.cream}" ${S(4)}/>${tree(0, 290, 0.5)}</g>`;
  g += at(lt, 0.4, 240, 390, chip(0, 0, 'महाभारत', MC.blue, 24));
  g += `<g opacity="${prog(lt, 1.6, 2.4)}">` + banyan(720, FL + 30, 0.55, lt) + seated(SAV, 600, FL - 10, 0.3, true, { armF: 30, armB: 10 }, {}, '#8a5a2b') + lying(SATY, 670, FL - 30, 0.28) + `</g>`;
  g += at(lt, 2.4, 720, 70, chip(0, 0, 'लोक कथा', MC.red, 28));
  if (lt > 5.4) g += glow(630, FL - 110, 50 * prog(lt, 5.4, 6.4), 0.8);
  return g;
});
// 33 banyan becomes part of the vrat (277.63–284.24)
const A33 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e') + sunFace(130, 100, 34);
  g += banyan(480, FL + 20, 0.7, lt, Math.floor(prog(lt, 2.5, 5) * 7));
  g += at(lt, 0.4, 480, 52, chip(0, 0, 'बरगद = वट', MC.green, 30));
  g += F(WA, 270, FL + 44, 0.34, false, lt, { armF: -40 }) + F(WB, 700, FL + 44, 0.34, true, lt, { armF: -40 });
  return g;
});
// 34 Maharashtra/Gujarat Purnima (284.24–290.58)
const A34 = mk((lt) => {
  let g = bgNight(lt);
  g += `<g>${glow(480, 170, 150 + 6 * Math.sin(lt * 2), 0.5)}<circle cx="480" cy="170" r="90" fill="#fff6d8" ${S(4)}/></g>`;
  g += at(lt, 0.5, 480, 330, chip(0, 0, 'महाराष्ट्र · गुजरात', MC.saffron, 30)) + at(lt, 2.0, 480, 400, chip(0, 0, 'ज्येष्ठ पूर्णिमा', MC.yellow, 28));
  g += at(lt, 4.8, 790, 130, chip(0, 0, 'वट पूर्णिमा', MC.red, 26));
  return g;
});
// 35 North India Amavasya, same story (290.58–298.41)
const A35 = mk((lt) => {
  let g = bgNight(lt);
  g += `<circle cx="300" cy="170" r="80" fill="#14102e" stroke="${MC.cream}" stroke-width="5"/>`;
  g += at(lt, 0.5, 300, 330, chip(0, 0, 'उत्तर भारत', MC.saffron, 30)) + at(lt, 1.8, 300, 400, chip(0, 0, 'अमावस्या', MC.yellow, 28)) + at(lt, 3.0, 300, 80, chip(0, 0, 'वट सावित्री', MC.red, 26));
  g += fade(prog(lt, 4.0, 4.8), `<circle cx="660" cy="170" r="80" fill="#fff6d8" ${S(4)}/>`);
  if (lt > 4.8) g += at(lt, 5.0, 480, 270, `<path d="M-30,0 L30,0 M-30,16 L30,16" stroke="${MC.yellow}" stroke-width="9" stroke-linecap="round"/>`) + at(lt, 5.4, 480, 340, chip(0, 0, 'कहानी एक', MC.green, 30));
  g += at(lt, 4.2, 660, 300, chip(0, 0, 'पूर्णिमा', MC.yellow, 24));
  return g;
});
// 36 this year's dates (298.41–307.63)
const A36 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const cal = (x: number, day: string, title: string, col: string, t0: number) => at(lt, t0, x, 220, `<rect x="-170" y="-120" width="340" height="260" rx="18" fill="${MC.cream}" ${S(5)}/><rect x="-170" y="-120" width="340" height="68" rx="18" fill="${col}" ${S(5)}/><text y="-72" text-anchor="middle" font-family="NSB" font-weight="800" font-size="34" fill="#fff">${title}</text><text y="70" text-anchor="middle" font-family="NSB" font-weight="800" font-size="92" fill="${INK}">${day}</text><text y="118" text-anchor="middle" font-family="Hind" font-weight="700" font-size="30" fill="${col}">जून</text>`);
  g += cal(260, '१८', 'वट पूर्णिमा', MC.red, 0.6) + cal(700, '४', 'वट सावित्री', MC.blue, 4.0);
  g += at(lt, 1.6, 260, 400, chip(0, 0, 'शुक्रवार', MC.green, 26)) + at(lt, 4.8, 700, 400, chip(0, 0, 'शुक्रवार', MC.green, 26));
  g += banyan(480, 540, 0.0001, lt);
  return g;
});
// 37 check your city panchang (307.63–315.12)
const A37 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += book(300, 230, 1.5, 0.35);
  g += at(lt, 0.8, 300, 120, chip(0, 0, 'पंचांग', MC.red, 32));
  const cities = [palace(0, 60, 0.18), temple(0, 60, 0.16), `<g>${tree(0, 60, 0.26)}</g>`];
  cities.forEach((c, i) => { g += at(lt, 3.0 + i * 0.6, 660 + (i % 2) * 140, 140 + i * 130, `<circle r="64" fill="${MC.cream}" ${S(4)}/><g transform="translate(0,12)">${c}</g>`); });
  g += at(lt, 5.4, 720, 440, chip(0, 0, 'अपना शहर देखें', MC.green, 26));
  return g;
});
// 38 morning: women walk to banyan, pour water (315.12–322.18)
const A38 = mk((lt) => {
  let g = bgPlain('#ffe3b0', '#c9a25e') + sunFace(130, 120, 40 + 2 * Math.sin(lt));
  g += banyan(640, FL + 20, 0.78, lt);
  const x = lerp(-60, 420, ease(prog(lt, 0, 3.4)));
  g += F(WA, x, FL + 44, 0.38, false, lt, { armF: lt > 3.6 ? -50 : 8, legSwing: walk(lt, lt < 3.4) });
  if (lt > 3.6) { g += lota(x + 70, FL - 100 + 8 * Math.sin(lt * 3), 1.0); for (let i = 0; i < 5; i++) { const k = ((lt - 3.6) * 1.2 + i * 0.2) % 1; g += `<path d="M${x + 90 + 40 * k},${FL - 130 + 140 * k * k} q-4,-10 0,-18 q4,8 0,18Z" fill="${MC.blue}" opacity="${1 - k * 0.5}"/>`; } }
  g += F(WB, 120, FL + 50, 0.3, false, lt, { armF: -45 });
  return g;
});
// 39 turmeric/roli and thread (322.18–327.90)
const A39 = mk((lt) => {
  let g = bgPlain('#ffe3b0', '#c9a25e');
  g += banyan(480, FL + 20, 0.8, lt, Math.floor(prog(lt, 2.4, 5.4) * 8));
  g += at(lt, 0.4, 300, FL + 40, thali(0, 0, 1.2, lt));
  g += F(WA, 200, FL + 44, 0.34, false, lt, { armF: lt > 1 ? -50 + sway(lt, 6, 5) : 8 }) + F(WC, 760, FL + 44, 0.34, true, lt, { armF: lt > 2.4 ? -60 + sway(lt, 10, 6) : 8 });
  g += at(lt, 1.2, 480, 190, `<circle r="9" fill="${MC.red}" ${S(2)}/>`);
  return g;
});
// 40 circling seven times (327.90–335.36)
const A40 = mk((lt) => {
  let g = bgPlain('#ffe3b0', '#c9a25e') + sunFace(840, 100, 34);
  g += banyan(480, FL + 20, 0.7, lt, 8) + pairWomen(480, lt, 270, 0.3, 0.7);
  g += at(lt, 0.6, 480, 52, chip(0, 0, 'सात परिक्रमा', MC.red, 30));
  return g;
});
// 41 fasting and listening to the katha (335.36–341.19)
const A41 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const L = [WA, WB, WC, WD];
  for (let i = 0; i < 4; i++) g += seated(L[i], 170 + i * 150, FL - 20, 0.3, false, { armF: -90, armB: -90, headTilt: 8 + 3 * Math.sin(lt * 2 + i), eyeOpen: blink(lt + i) }, {}, MC.saffron);
  g += seated(MARK, 790, FL - 30, 0.38, true, { armF: -60 + sway(lt, 10, 4) }, {}, MC.red) + book(700, FL - 130, 0.28, 0.2);
  g += at(lt, 0.4, 330, 110, chip(0, 0, 'उपवास', MC.green, 28)) + at(lt, 2.4, 760, 110, chip(0, 0, 'कथा श्रवण', MC.saffron, 26));
  return g;
});
// 42 sindoor, sweets, blessings (341.19–349.32)
const A42 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e');
  g += F(WA, 200, FL + 44, 0.42, false, lt, { armF: lt > 0.3 ? -70 : 8 }) + F(WB, 340, FL + 44, 0.42, true, lt, { eyeOpen: 1 });
  g += at(lt, 1.0, 270, 150, `<circle r="14" fill="${MC.red}" ${S(3)}/><circle r="26" fill="none" stroke="${MC.red}" stroke-width="3" stroke-dasharray="3 6"/>`);
  g += at(lt, 3.6, 570, FL + 20, thali(0, 0, 1.4, lt)) + at(lt, 4.0, 570, 250, chip(0, 0, 'फल · मिठाई', MC.saffron, 22));
  g += F(WC, 690, FL + 44, 0.36, false, lt, { headTilt: lt > 5.6 ? 22 : 0, armF: lt > 5.6 ? -100 : 8, armB: lt > 5.6 ? -100 : -6 }) + seated(MUNI, 840, FL - 30, 0.36, true, { armF: lt > 5.9 ? -70 + sway(lt, 6, 4) : 8 }, {}, MC.red);
  g += at(lt, 6.0, 770, 130, hands(0, 0, 0.9));
  return g;
});
// 43 seasonal fruits mango jackfruit (349.32–354.05)
const A43 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e');
  g += banyan(250, FL + 20, 0.5, lt);
  const mango = (x: number, y: number, s: number) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-40 C50,-40 60,30 10,46 C-40,50 -50,-30 0,-40Z" fill="${MC.yellow}" ${S(4)}/><path d="M0,-40 q6,-16 20,-18" fill="none" stroke="${MC.leaf}" stroke-width="7" stroke-linecap="round"/></g>`;
  const jack = (x: number, y: number, s: number) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="56" ry="40" fill="${MC.leaf}" ${S(4)}/>` + [-30, -10, 10, 30].map((dx) => `<path d="M${dx},-26 l6,10 l-12,0Z M${dx - 8},0 l6,10 l-12,0Z" fill="${MC.green}" ${S(2)}/>`).join('') + `</g>`;
  g += at(lt, 0.4, 560, FL + 30, thali(0, 0, 1.8, lt));
  g += at(lt, 0.8, 520, 290, mango(0, 0, 1.0)) + at(lt, 1.3, 640, 300, jack(0, 0, 0.9)) + at(lt, 1.8, 580, 250, mango(0, 0, 0.8));
  g += at(lt, 2.4, 580, 130, chip(0, 0, 'आम · कटहल', MC.saffron, 28));
  return g;
});
// 44 branch puja where no banyan (354.05–361.87)
const A44 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += `<g transform="translate(0,0)"><rect x="40" y="40" width="360" height="400" rx="14" fill="#e9f0f8" ${S(4)}/><rect x="40" y="${FL - 30}" width="360" height="30" fill="#c9a25e"/><path d="M130,${FL - 30} L130,200 Q220,120 310,200 L310,${FL - 30}Z" fill="#2b170a" ${S(4)}/></g>`;
  g += at(lt, 0.4, 220, 80, chip(0, 0, 'घर पर', MC.blue, 24));
  g += `<g transform="translate(560,0)">${tree(0, 0, 0.0001)}</g>`;
  const k = ease(prog(lt, 1.6, 3.6));
  g += at(lt, 3.6, 760, FL - 20, `<g><path d="M0,0 l0,-90 M0,-60 q-40,-30 -60,-70 M0,-70 q40,-30 60,-70 M0,-90 q-10,-40 0,-80" stroke="${MC.maroon}" stroke-width="9" fill="none" stroke-linecap="round"/>` + [[-60, -130], [60, -140], [0, -175], [-30, -100], [30, -105]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="38" ry="22" fill="${i % 2 ? MC.leaf : MC.green}" ${S(3)}/>`).join('') + `<path d="M-40,0 L40,0 L30,40 L-30,40Z" fill="${MC.red}" ${S(3)}/></g>`);
  g += F(WA, lerp(-60, 460, k), FL + 44, 0.4, false, lt, { armF: lt > 3.4 ? -45 : -30, legSwing: walk(lt, lt < 3.6) });
  g += at(lt, 4.6, 760, 80, chip(0, 0, 'बरगद की टहनी', MC.green, 24));
  if (lt > 5.4) g += at(lt, 5.4, 620, FL - 70, diya(0, 0, 0.9, lt));
  return g;
});
// 45 banyan: long life, long companionship (361.87–368.27)
const A45 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e') + sunFace(840, 90, 32);
  g += banyan(480, FL + 20, 0.72, lt, 6);
  g += at(lt, 0.4, 480, 50, chip(0, 0, 'लंबी उम्र का पेड़', MC.green, 28));
  g += at(lt, 3.8, 190, 180, `<path d="M-40,0 C-40,-40 -80,-30 -80,0 C-80,30 -40,50 0,70 C40,50 80,30 80,0 C80,-30 40,-40 40,0Z" transform="scale(.6)" fill="${MC.pink}" ${S(4)}/>`) + at(lt, 4.2, 190, 270, chip(0, 0, 'लंबा साथ', MC.red, 24));
  g += F(MAN, 780, FL + 44, 0.34, true, lt) + F(WA, 860, FL + 44, 0.34, true, lt);
  return g;
});
// 46 moral: courage + wisdom (368.27–378.68)
const A46 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 150, 54 + 3 * Math.sin(lt));
  g += F(SAV, 480, FL + 44, 0.52, false, lt, { armF: lt > 1 ? -80 + sway(lt, 4, 3) : 8 }) + glow(480, FL - 120, 140, 0.35);
  g += at(lt, 1.0, 190, 280, `<g><path d="M-50,-60 L50,-60 L50,10 C50,50 0,80 0,80 C0,80 -50,50 -50,10Z" fill="${MC.red}" ${S(5)}/><circle cx="0" cy="-6" r="24" fill="${MC.yellow}" ${S(3)}/></g>`) + at(lt, 1.4, 190, 400, chip(0, 0, 'हिम्मत', MC.red, 28));
  g += at(lt, 4.0, 770, 280, `<g><circle r="56" fill="${MC.cream}" ${S(5)}/><path d="M0,-34 C22,-34 30,-12 14,2 C8,8 8,16 8,22 L-8,22 C-8,12 -4,4 6,-4 C14,-12 10,-20 0,-20 C-8,-20 -12,-14 -12,-8 L-28,-8 C-28,-24 -16,-34 0,-34Z" transform="translate(0,-6) scale(.9)" fill="${MC.yellow}" ${S(3)}/><rect x="-10" y="26" width="20" height="10" fill="${MC.yellow}" ${S(3)}/></g>`) + at(lt, 4.4, 770, 400, chip(0, 0, 'समझदारी', MC.blue, 28));
  return g;
});
// 47 next: Jagannath chariot approaching (378.68–388.78)
const A47 = mk((lt) => {
  let g = bgPlain('#f7d29c', '#d9a05b') + sunFace(480, 100, 40);
  const k = ease(prog(lt, 0, 6));
  const crowd = (n: number, y: number, s: number, col: string) => { let c = ''; const r = rnd(11); for (let i = 0; i < n; i++) { const x = 20 + (i * 960 / n) + 8 * Math.sin(lt * 3 + i); c += `<g transform="translate(${x},${y})"><circle r="${12 * s}" cy="${-30 * s}" fill="${col}" stroke="${INK}" stroke-width="2"/><rect x="${-10 * s}" y="${-20 * s}" width="${20 * s}" height="${40 * s}" fill="${[MC.red, MC.saffron, MC.green, MC.blue][i % 4]}" stroke="${INK}" stroke-width="2"/></g>`; } return c; };
  const sc = lerp(0.5, 0.82, k);
  g += `<g transform="translate(480,${FL + 20}) scale(${sc}) translate(-480,${-(FL + 20)})">`;
  g += `<g transform="translate(480,${FL + 10})"><rect x="-170" y="-110" width="340" height="110" fill="${MC.red}" ${S(6)}/><rect x="-170" y="-110" width="340" height="24" fill="url(#tri)"/>` + [-100, 100].map((x) => `<g transform="translate(${x},0) rotate(${lt * 30})"><circle r="52" fill="${MC.maroon}" ${S(5)}/><circle r="10" fill="${MC.yellow}"/>${[0, 45, 90, 135].map((a) => `<line x1="-50" y1="0" x2="50" y2="0" stroke="${MC.yellow}" stroke-width="4" transform="rotate(${a})"/>`).join('')}</g>`).join('') + `<path d="M-150,-110 L-110,-250 L110,-250 L150,-110Z" fill="${MC.yellow}" ${S(6)}/><path d="M-90,-250 L0,-360 L90,-250Z" fill="${MC.saffron}" ${S(6)}/><circle cx="0" cy="-190" r="40" fill="${MC.blue}" ${S(5)}/><circle cx="-14" cy="-196" r="10" fill="#fff" ${S(3)}/><circle cx="14" cy="-196" r="10" fill="#fff" ${S(3)}/><circle cx="-14" cy="-196" r="4" fill="${INK}"/><circle cx="14" cy="-196" r="4" fill="${INK}"/></g></g>`;
  g += crowd(22, FL + 70, 1.0, '#d9915a');
  g += at(lt, 4.0, 480, 56, chip(0, 0, 'अगली कहानी', MC.red, 28));
  return g;
});
// 48 why incomplete? title card (388.78–395.06)
const A48 = mk((lt) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="30" y="30" width="900" height="460" fill="url(#dotsY)" opacity=".18"/>`;
  g += glow(480, 220, 260, 0.35);
  g += at(lt, 0.2, 480, 150, `<g><circle r="70" fill="${MC.blue}" ${S(6)}/><circle cx="-24" cy="-8" r="20" fill="#fff" ${S(4)}/><circle cx="24" cy="-8" r="20" fill="#fff" ${S(4)}/><circle cx="-24" cy="-8" r="8" fill="${INK}"/><circle cx="24" cy="-8" r="8" fill="${INK}"/><path d="M-40,-80 Q0,-130 40,-80" fill="none" stroke="${MC.red}" stroke-width="8"/><path d="M-26,34 Q0,48 26,34" fill="none" stroke="${MC.red}" stroke-width="7"/></g>`);
  g += at(lt, 1.0, 480, 290, chip(0, 0, 'आख़िर क्यों?', MC.yellow, 44));
  g += at(lt, 2.6, 480, 400, T(0, 0, 'जगन्नाथ रथ यात्रा', 62, MC.yellow));
  return g;
});
// 49 comment + Jai Siya Ram (395.06–403.2)
const A49 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  if (lt < 5.0) {
    g += seated(WA, 250, FL - 20, 0.36, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + seated(MAN, 400, FL - 20, 0.3, false, { eyeOpen: blink(lt + 1) }, {}, MC.saffron) + seated(WB, 540, FL - 20, 0.26, false, {}, {}, MC.saffron);
    g += at(lt, 0.4, 700, 170, `<g><rect x="-110" y="-60" width="220" height="110" rx="26" fill="${MC.cream}" ${S(4)}/><path d="M-30,50 L-50,86 L10,50Z" fill="${MC.cream}" ${S(4)}/>${[-50, 0, 50].map((x, i) => `<circle cx="${x}" cy="${-5 + 4 * Math.sin(lt * 5 + i)}" r="10" fill="${MC.red}"/>`).join('')}</g>`);
    g += at(lt, 1.8, 700, 330, chip(0, 0, 'कमेंट करें', MC.green, 28));
  } else {
    g += F(RAM, 380, FL + 40, 0.54, false, lt, { armF: -60 }) + F(SITA, 580, FL + 40, 0.5, true, lt, { armF: -60 });
    g += at(lt, 5.3, 480, 70, T(0, 0, 'जय सिया राम', 52, MC.red)) + petals(lt, 7, 30);
  }
  return g;
});

const CUTS: [number, any][] = [
  [0, A1], [11.65, A2], [17.52, A3], [26.21, A4], [36.55, A5], [42.93, A6], [55.26, A7], [60.88, A8], [71.09, A9], [79.39, A10], [89.47, A11],
  [99.43, A12], [106.79, A13], [114.18, A14], [123.91, A15], [131.69, A16], [140.13, A17], [147.07, A18], [157.51, A19], [165.11, A20], [171.55, A21],
  [183.79, A22], [192.01, A23], [200.74, A24], [209.97, A25], [215.19, A26], [223.92, A27], [231.64, A28], [238.03, A29], [247.08, A30], [258.11, A31],
  [268.14, A32], [277.63, A33], [284.24, A34], [290.58, A35], [298.41, A36], [307.63, A37], [315.12, A38], [322.18, A39], [327.9, A40], [335.36, A41],
  [341.19, A42], [349.32, A43], [354.05, A44], [361.87, A45], [368.27, A46], [378.68, A47], [388.78, A48], [395.06, A49],
];
const END = 403.2;
const LIST: [number, number, any][] = CUTS.map(([s, C], i) => [s, i + 1 < CUTS.length ? CUTS[i + 1][0] : END, C]);
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
