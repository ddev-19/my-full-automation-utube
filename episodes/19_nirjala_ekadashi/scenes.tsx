// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, chip, pop, xdefs, rnd, blink, sway,
  KRISH, BHIMA, YUDH, ARJ, NAK, SAH, MUNI, QUEEN, MAN, WOMAN,
  conch, scroll, frame, bgForest, bgNight, bgPlain, bgCourt, diya, couch, lying, badge, book,
} from './mb3';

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
const E = ease;
const X = (a: number, b: number, lt: number, t0: number, t1: number) => lerp(a, b, E(prog(lt, t0, t1)));

const VYAS = { ...MUNI, dhoti: MC.white, uttariya: MC.yellow };
const KUNTI = { ...QUEEN, skin: '#eab88a' };
const DRAU = { ...WOMAN, skin: '#c98a5a' };
const YAMA = { skin: '#2b3a4a', crown: 'king', dhoti: '#1b1410', uttariya: MC.maroon, beard: true };
const SAVITRI = { ...WOMAN, skin: '#e2a46e' };
const VISHNU = { ...KRISH, feather: false, uttariya: MC.red };
const NK = { armF: 8, armB: -6 };

// ---- props ----
const pot = (x: number, y: number, s = 1, col = '#b3541e') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-22,-70 L22,-70 L18,-52 Q48,-40 46,-10 Q40,12 0,12 Q-40,12 -46,-10 Q-48,-40 -18,-52Z" fill="${col}" ${S(3)}/><rect x="-24" y="-78" width="48" height="10" rx="4" fill="${MC.maroon}" ${S(2)}/><path d="M-30,-30 Q0,-16 30,-30" fill="none" stroke="${MC.cream}" stroke-width="3" stroke-dasharray="3 5"/></g>`;
const drop = (x: number, y: number, s = 1, col = MC.blue) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-34 C22,-8 26,8 0,22 C-26,8 -22,-8 0,-34Z" fill="${col}" ${S(3)}/><path d="M-8,0 Q-8,8 0,10" fill="none" stroke="#fff" stroke-width="3"/></g>`;
const noSign = (x: number, y: number, r = 50, col = MC.red) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="none" stroke="${col}" stroke-width="9"/><line x1="${-r * 0.7}" y1="${r * 0.7}" x2="${r * 0.7}" y2="${-r * 0.7}" stroke="${col}" stroke-width="9"/></g>`;
const plate = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="70" ry="20" fill="${MC.cream}" ${S(3)}/>` + [[-30, -16], [0, -26], [30, -16], [-10, -10], [14, -12]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${14 - i}" fill="${[MC.yellow, MC.saffron, MC.red, MC.leaf, MC.pink][i]}" ${S(2)}/>`).join('') + `</g>`;
const fan = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="0" y1="10" x2="0" y2="60" ${S(7)}/><path d="M-50,-10 Q0,-70 50,-10 Q0,20 -50,-10Z" fill="${MC.pink}" ${S(3)}/><path d="M0,10 L-30,-18 M0,10 L0,-30 M0,10 L30,-18" ${S(2)}/></g>`;
const umbrella = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,0 Q0,-80 60,0 Q30,-12 0,0 Q-30,-12 -60,0Z" fill="${MC.red}" ${S(3)}/><line x1="0" y1="0" x2="0" y2="64" ${S(5)}/><path d="M0,64 q0,12 -12,12" fill="none" ${S(4)}/></g>`;
const sandal = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="30" ry="12" fill="#8a5a2b" ${S(3)}/><path d="M-14,-4 Q0,-26 14,-4" fill="none" stroke="${MC.red}" stroke-width="5"/></g>`;
const glass = (x: number, y: number, s = 1, col = MC.pink) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-18,-44 L18,-44 L13,0 L-13,0Z" fill="${MC.cream}" ${S(3)}/><path d="M-16,-30 L16,-30 L13,0 L-13,0Z" fill="${col}"/></g>`;
const tulsi = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 L-24,-40 L24,-40 L30,0Z" fill="#b3541e" ${S(3)}/>` + [-20, 0, 20].map((a) => `<ellipse cx="${a}" cy="-62" rx="12" ry="22" fill="${MC.green}" ${S(2)} transform="rotate(${a} ${a} -50)"/>`).join('') + `</g>`;
const vishnuSym = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">${glow(0, 0, 90, 0.7)}<circle r="46" fill="${MC.cream}" ${S(4)}/><g transform="translate(0,6)">${conch(0, 0, 0.9)}</g>${lotus(0, 70, 0.4)}</g>`;
const hut = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L0,-150 L120,-210 L240,-150 L240,0Z" fill="#a0603a" ${S(4)}/><path d="M-22,-140 L120,-230 L262,-140Z" fill="#6b3a1a" ${S(4)}/><rect x="90" y="-90" width="60" height="90" fill="#2b170a"/></g>`;
const sunHot = (x: number, y: number, r: number, t: number) => { let g = glow(x, y, r * 2.4, 0.7); for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6 + t * 0.3; g += `<line x1="${x + Math.cos(a) * (r + 8)}" y1="${y + Math.sin(a) * (r + 8)}" x2="${x + Math.cos(a) * (r + 26 + 5 * Math.sin(t * 6 + i))}" y2="${y + Math.sin(a) * (r + 26 + 5 * Math.sin(t * 6 + i))}" stroke="${MC.red}" stroke-width="5" stroke-linecap="round"/>`; } return g + sunFace(x, y, r); };
const sweat = (x: number, y: number, lt: number) => [0, 1, 2].map((i) => { const k = ((lt * 0.8 + i / 3) % 1); return `<g opacity="${1 - k}">${drop(x + i * 22 - 22, y + k * 50, 0.4)}</g>`; }).join('');
const stars = (lt: number, seed = 5) => { const r = rnd(seed); let g = ''; for (let i = 0; i < 40; i++) { const x = r() * W, y = 20 + r() * 250; g += `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1 + r() * 1.5).toFixed(1)}" fill="#fff" opacity="${(0.3 + 0.5 * Math.abs(Math.sin(lt * 2 + i))).toFixed(2)}"/>`; } return g; };
const hotBg = () => `<rect width="${W}" height="${H}" fill="#ffd59a"/><rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#e0b070"/>`;

// 1 night, Bhima tossing
const A1 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#3d2216"/>` + moon(800, 110, 40, 0.3);
  const toss = Math.sin(lt * 2.2);
  g += couch(380, FL - 10, 0.95) + lying(BHIMA, 280 + 8 * toss, FL - 70 - 4 * Math.abs(toss), 0.38);
  [YUDH, ARJ, NAK].forEach((p, i) => { g += lying(p, 660 + i * 80, FL - 20, 0.24); });
  if (lt > 1.5) g += at(lt, 1.5, 420, 200, `<g opacity=".9">${drop(0, 0, 0.0001)}</g>`);
  g += at(lt, 7.0, 280, 200, `<circle r="34" fill="${MC.cream}" ${S(3)}/>${plate(0, 8, 0.4)}`);
  g += at(lt, 3.4, 720, 130, chip(0, 0, 'भाई व्रत में', MC.green, 22));
  return g;
});
// 2 goes to the sage
const A2 = mk((lt) => {
  let g = bgForest(lt) + hut(600, FL - 40, 1.0);
  g += seated(VYAS, 790, FL - 40, 0.44, true, { armF: lt > 7 ? -60 + sway(lt, 8, 3) : 30, armB: 20, eyeOpen: blink(lt) }, {}, MC.saffron);
  const bx = X(-60, 470, lt, 0, 4.2);
  g += fig(BHIMA, bx, FL + 40, 0.46, false, { armF: lt > 4.4 ? -100 : 8, armB: lt > 4.4 ? -100 : -6, legSwing: walk(lt, lt < 4.2), eyeOpen: blink(lt) });
  g += at(lt, 5.0, 460, 110, chip(0, 0, 'मुझसे नहीं होता', MC.red, 22));
  return g;
});
// 3 title
const A3 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + sunFace(860, 90, 46);
  g += fig(BHIMA, 150, FL + 30, 0.5, false, { armF: lt > 1 ? -60 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += pot(720, FL + 10, 1.6) + glow(720, FL - 100, 100 * prog(lt, 3, 4.5), 0.7 * prog(lt, 3, 4.5));
  g += at(lt, 3.0, 560, 180, T(0, 0, 'निर्जला एकादशी', 58, MC.red));
  return g;
});
// 4 moon waxing and waning
const A4 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#2a1840"/>`;
  const ph = [0.0, 0.15, 0.3, 0.42, 0.5];
  for (let i = 0; i < 5; i++) { const t0 = 2 + i * 0.5; g += at(lt, t0, 120 + i * 90, 250 - 40 * Math.sin(i * Math.PI / 4), moon(0, 0, 30, ph[i] * 0.9 + 0.02)); }
  for (let i = 0; i < 5; i++) { const t0 = 5 + i * 0.5; g += at(lt, t0, 560 + i * 90, 250 - 40 * Math.sin(i * Math.PI / 4), moon(0, 0, 30, 0.5 - ph[i] * 0.9)); }
  g += at(lt, 1.0, 270, 120, chip(0, 0, 'बढ़ता पक्ष', MC.green, 22)) + at(lt, 4.4, 750, 120, chip(0, 0, 'घटता पक्ष', MC.blue, 22));
  g += at(lt, 0.2, 480, FL + 60, chip(0, 0, 'हर महीने दो बार', MC.yellow, 24));
  return g;
});
// 5 eleventh tithi, Vishnu
const A5 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e');
  g += at(lt, 0.2, 260, 230, badge(0, 0, '११', 'तिथि', MC.blue, 1.0)) + moon(260, 100, 0.01);
  g += at(lt, 3.4, 700, 220, vishnuSym(0, 0, 1.3));
  g += fig(VISHNU, 700, FL + 40, 0.0001, false, NK);
  g += at(lt, 4.0, 700, 380, chip(0, 0, 'भगवान विष्णु', MC.blue, 24));
  g += at(lt, 1.6, 260, 400, chip(0, 0, 'एकादशी', MC.saffron, 26));
  return g;
});
// 6 people fast; 24 / 26
const A6 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const ppl = [MAN, WOMAN, { ...MAN, beard: true }, { ...WOMAN, skin: '#eab88a' }];
  ppl.forEach((p, i) => { g += seated(p, 120 + i * 120, FL - 20, 0.3, false, { armF: -100, armB: -100, eyeOpen: lt % 4 > 1 ? 0.1 : 1 }, {}, MC.saffron); });
  g += at(lt, 1.0, 610, 150, vishnuSym(0, 0, 0.7));
  g += at(lt, 3.2, 700, 290, badge(0, 0, '२४', 'साल में', MC.red, 0.75)) + at(lt, 6.0, 860, 290, badge(0, 0, '२६', 'अधिक मास', MC.maroon, 0.75));
  return g;
});
// 7 Bhima intro, Vayu
const A7 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e');
  for (let i = 0; i < 4; i++) g += cloud(((lt * 40 + i * 260) % 1100) - 80, 90 + (i % 2) * 70, 0.7);
  g += at(lt, 0.2, 480, 60, chip(0, 0, 'पांडव भीम', MC.red, 26));
  g += fig(YUDH, 130, FL + 30, 0.34, false, NK) + fig(BHIMA, 330, FL + 30, 0.5, false, { armF: lt > 2 ? -50 + sway(lt, 10, 4) : 8, armB: lt > 2 ? -50 : -6, eyeOpen: blink(lt) }) + fig(ARJ, 530, FL + 30, 0.34, false, NK);
  if (lt > 4.5) { for (let i = 0; i < 4; i++) g += `<path d="M${640 + (lt * 140 + i * 60) % 300},${160 + i * 40} q30,-18 60,0 t60,0" fill="none" stroke="${MC.blue}" stroke-width="5" opacity=".7"/>`; g += at(lt, 4.6, 780, 300, chip(0, 0, 'वायुदेव के पुत्र', MC.blue, 22)); }
  g += at(lt, 7.0, 330, 130, plate(0, 0, 0.7));
  return g;
});
// 8 Vrikodara - fire in belly
const A8 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += fig(BHIMA, 400, FL + 40, 0.58, false, { armF: -20, armB: -20, eyeOpen: blink(lt) });
  g += at(lt, 1.8, 400, FL - 120, fire(0, 30, 0.38, lt));
  g += at(lt, 0.3, 700, 150, chip(0, 0, 'वृकोदर', MC.red, 32));
  g += at(lt, 3.8, 700, 250, `<path d="M-40,-10 L40,-10" stroke="${INK}" stroke-width="3"/>` + T(0, 14, 'पेट में अग्नि', 28, MC.maroon, 'Hind'));
  return g;
});
// 9 eating
const A9 = mk((lt) => {
  let g = bgCourt(lt);
  g += seated(BHIMA, 400, FL - 20, 0.5, false, { armF: -40 + 25 * Math.sin(lt * 4), armB: -30, eyeOpen: blink(lt) }, {}, MC.red);
  g += plate(560, FL + 20, 1.5) + plate(700, FL + 40, 1.2) + pot(250, FL + 60, 1.0);
  g += at(lt, 3.4, 480, 120, chip(0, 0, 'तेज़ भूख', MC.red, 26));
  return g;
});
// 10 family fasting
const A10 = mk((lt) => {
  let g = bgCourt(lt);
  const L: [any, number, number][] = [[KUNTI, 170, 0.34], [DRAU, 320, 0.32], [YUDH, 470, 0.32], [ARJ, 600, 0.3], [NAK, 720, 0.28], [SAH, 830, 0.28]];
  L.forEach(([o, x, s], i) => { g += fade(prog(lt, 0.3 + i * 0.6, 0.8 + i * 0.6), seated(o, x, FL - 20, s, false, { armF: -100, armB: -100, eyeOpen: blink(lt + i) }, {}, MC.saffron)); });
  g += at(lt, 0.6, 170, 120, chip(0, 0, 'माता कुंती', MC.maroon, 20)) + at(lt, 1.6, 320, 160, chip(0, 0, 'द्रौपदी', MC.red, 20));
  g += diya(480, FL + 60, 0.8, lt) + diya(660, FL + 60, 0.8, lt + 1);
  return g;
});
// 11 Bhima alone, sad
const A11 = mk((lt) => {
  let g = bgCourt(lt);
  [KUNTI, DRAU, YUDH].forEach((o, i) => { g += seated(o, 700 + i * 110, FL - 20, 0.28, true, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.saffron); });
  g += fig(BHIMA, 250, FL + 40, 0.56, false, { armF: lt > 3 ? 30 : 8, armB: -6, headTilt: 15, eyeOpen: blink(lt) });
  g += at(lt, 1.0, 250, FL - 150, fire(0, 30, 0.3, lt));
  g += at(lt, 4.0, 480, 80, chip(0, 0, 'अकेले छूटे', MC.blue, 24));
  return g;
});
// 12 walk to Vyasa
const A12 = mk((lt) => {
  let g = bgForest(lt) + hut(640, FL - 40, 1.0);
  g += X(0, 1, lt, 0, 1) * 0 + fig(BHIMA, X(-60, 420, lt, 0, 5.2), FL + 40, 0.46, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 5.2), eyeOpen: blink(lt) });
  if (lt > 5.2) g += fade(prog(lt, 5.2, 5.8), seated(VYAS, 790, FL - 40, 0.44, true, { armF: 30, armB: 20, eyeOpen: blink(lt) }, {}, MC.saffron)) + at(lt, 6.0, 640, 70, chip(0, 0, 'महर्षि वेदव्यास', MC.saffron, 24));
  return g;
});
// 13 Bhima asks, Vyasa smiles
const A13 = mk((lt) => {
  let g = bgForest(lt) + hut(600, FL - 40, 1.0);
  g += seated(VYAS, 760, FL - 40, 0.46, true, { armF: lt > 7.5 ? -60 + sway(lt, 6, 3) : 30, armB: 20, headTilt: lt > 8 ? -6 : 0, eyeOpen: blink(lt) }, {}, MC.saffron) + glow(760, 200, 70 * prog(lt, 7.6, 9), 0.5 * prog(lt, 7.6, 9));
  g += fig(BHIMA, 400, FL + 40, 0.48, false, { armF: -100, armB: -100, headTilt: 10, eyeOpen: blink(lt) });
  g += at(lt, 2.0, 240, 150, `<circle r="28" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '२४', 28, MC.red)}${noSign(0, 0, 36, MC.red)}`);
  g += at(lt, 5.4, 560, 120, `<circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 34, MC.blue, 'Hind')}`);
  return g;
});
// 14 advice: Jyeshtha Shukla ekadashi, nirjala
const A14 = mk((lt) => {
  let g = bgForest(lt);
  g += seated(VYAS, 250, FL - 40, 0.5, false, { armF: lt > 0.6 ? -70 + sway(lt, 8, 3) : 30, armB: 20, eyeOpen: blink(lt) }, {}, MC.saffron);
  g += fig(BHIMA, 470, FL + 40, 0.42, true, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  g += at(lt, 2.4, 690, 50, chip(0, 0, 'ज्येष्ठ · शुक्ल पक्ष', MC.red, 24));
  g += at(lt, 4.8, 640, 300, `${pot(0, 40, 1.4)}${noSign(0, -30, 64, MC.red)}`) + at(lt, 6.4, 820, 320, `${plate(0, 20, 0.9)}${noSign(0, 0, 50, MC.red)}`);
  g += at(lt, 7.2, 730, 440, chip(0, 0, 'निर्जला', MC.blue, 26));
  return g;
});
// 15 24 = 1
const A15 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 220, 0.5);
  g += seated(VYAS, 200, FL - 40, 0.48, false, { armF: -60 + sway(lt, 6, 3), armB: 20, eyeOpen: blink(lt) }, {}, MC.saffron);
  for (let i = 0; i < 12; i++) g += at(lt, 1.2 + i * 0.09, 400 + (i % 6) * 38, 130 + Math.floor(i / 6) * 40, moon(0, 0, 14, 0.5));
  g += at(lt, 3.4, 640, 190, T(0, 0, '=', 60, MC.red));
  g += at(lt, 4.4, 780, 200, badge(0, 0, '१', 'व्रत', MC.red, 0.8)) + at(lt, 5.0, 630, 330, chip(0, 0, 'सब एकादशी के बराबर', MC.saffron, 22));
  g += fig(BHIMA, 480, FL + 40, 0.4, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  return g;
});
// 16 Bhima thinks; water in heat
const A16 = mk((lt) => {
  let g = hotBg() + sunHot(800, 100, 40, lt);
  g += fig(BHIMA, 330, FL + 40, 0.56, false, { armF: lt > 1 ? 40 : 8, armB: -6, headTilt: 12, eyeOpen: blink(lt) });
  g += at(lt, 1.0, 330, 110, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 36, MC.blue, 'Hind')}`);
  g += at(lt, 3.4, 640, FL - 30, pot(0, 0, 1.6)) + at(lt, 4.6, 640, 200, `<g opacity=".95">${noSign(0, 0, 40)}</g>`);
  g += sweat(330, 150, lt);
  g += at(lt, 5.4, 480, 60, chip(0, 0, 'जेठ की गर्मी', MC.red, 24));
  return g;
});
// 17 resolve
const A17 = mk((lt) => {
  let g = hotBg() + sunHot(800, 100, 40, lt);
  g += glow(480, FL - 120, 150 * prog(lt, 1.8, 3.2), 0.6 * prog(lt, 1.8, 3.2));
  g += fig(BHIMA, 480, FL + 40, 0.62, false, { armF: lt > 1.8 ? -100 : 8, armB: lt > 1.8 ? -100 : -6, eyeOpen: lt > 1.8 ? 0.1 : blink(lt) });
  g += at(lt, 3.8, 780, 260, chip(0, 0, 'दृढ़ निश्चय', MC.green, 26));
  return g;
});
// 18 names
const A18 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 200, 0.5);
  g += fig(BHIMA, 480, FL + 40, 0.56, false, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.6, 230, 190, chip(0, 0, 'भीमसेनी एकादशी', MC.red, 28)) + at(lt, 3.4, 730, 190, chip(0, 0, 'पांडव एकादशी', MC.green, 28));
  g += [YUDH, ARJ].map((p, i) => fade(prog(lt, 3.4, 4), fig(p, 700 + i * 90, FL + 40, 0.3, true, NK))).join('');
  return g;
});
// 19 sun climbs
const A19 = mk((lt, d) => {
  let g = `<rect width="${W}" height="${H}" fill="#ffd59a"/><rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#e0b070"/>`;
  const sy = lerp(340, 90, E(prog(lt, 0, d - 0.5)));
  g += sunHot(480, sy, 44, lt);
  g += fig(BHIMA, 330, FL + 40, 0.56, false, { armF: lt > 4 ? 30 : 8, armB: -6, headTilt: lt > 4 ? 14 : 0, eyeOpen: blink(lt) });
  if (lt > 3.4) g += sweat(330, 160, lt) + at(lt, 4.4, 330, 110, `<path d="M-20,0 q10,-14 20,0 t20,0" fill="none" stroke="${MC.red}" stroke-width="4"/>`);
  g += at(lt, 5.8, 700, 330, chip(0, 0, 'सूखा गला', MC.red, 24));
  return g;
});
// 20 memories of food and water, resists
const A20 = mk((lt) => {
  let g = hotBg();
  g += fig(BHIMA, 330, FL + 40, 0.56, false, { armF: lt > 7 ? -100 : 30, armB: lt > 7 ? -100 : -6, headTilt: 10, eyeOpen: lt > 7 ? 0.1 : blink(lt) });
  g += at(lt, 0.6, 600, 150, `<ellipse rx="80" ry="55" fill="${MC.cream}" ${S(3)}/><circle cx="-50" cy="70" r="9" fill="${MC.cream}" ${S(2)}/>${plate(0, 6, 0.8)}`);
  g += at(lt, 2.8, 800, 230, `<ellipse rx="70" ry="55" fill="${MC.cream}" ${S(3)}/><circle cx="-50" cy="70" r="9" fill="${MC.cream}" ${S(2)}/>${pot(0, 30, 0.9)}`);
  g += at(lt, 5.2, 560, 330, vishnuSym(0, 0, 0.8) + chip(0, 80, 'वेदव्यास की बात', MC.saffron, 20));
  g += glow(330, 220, 130 * prog(lt, 7, 8.5), 0.6 * prog(lt, 7, 8.5));
  return g;
});
// 21 evening, tired, content
const A21 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/><rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#7a3a22"/>`;
  g += sunFace(780, 230 + 60 * prog(lt, 0, 6), 50);
  g += fig(BHIMA, 400, FL + 40, 0.58, false, { armF: -100, armB: -100, headTilt: 6, eyeOpen: prog(lt, 3, 4) > 0.5 ? 0.2 : 1 });
  g += at(lt, 3.0, 200, 160, chip(0, 0, 'थकान, पर संतोष', MC.green, 24));
  g += glow(400, 250, 140 * prog(lt, 3, 5), 0.4);
  return g;
});
// 22 parana next day
const A22 = mk((lt) => {
  let g = bgPlain('#fff0c4');
  g += sunFace(160, 100, 40);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'अगला दिन · पारण', MC.green, 26));
  g += fig(BHIMA, 330, FL + 40, 0.52, false, { armF: lt > 2 ? -40 + 20 * Math.sin(lt * 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 1.0, 600, FL + 20, plate(0, 0, 1.3)) + at(lt, 1.6, 760, FL + 30, pot(0, 0, 1.2));
  g += at(lt, 2.0, 600, 330, vishnuSym(0, 0, 0.5)) ;
  return g;
});
// 23 strongest vs smallest challenge
const A23 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const s = 0.55;
  g += fig(BHIMA, 280, FL + 50, s, false, { armF: -50 + sway(lt, 6, 3), armB: -40, eyeOpen: blink(lt) });
  g += at(lt, 1.6, 700, FL - 20, `${pot(0, 0, 0.8)}`) + at(lt, 4.0, 700, 200, `<g transform="scale(${1 + 0.1 * Math.sin(lt * 3)})">${badge(0, 0, '५', 'पांडव', MC.red, 0.7)}</g>`);
  g += at(lt, 5.6, 520, 150, chip(0, 0, 'सबसे बलवान', MC.red, 24));
  g += at(lt, 8.6, 700, 330, chip(0, 0, 'सबसे छोटी चुनौती', MC.blue, 22));
  return g;
});
// 24 the Bhima inside us, Vyasa guides
const A24 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.5);
  g += fig(BHIMA, 250, FL + 40, 0.5, false, { armF: lt > 2 ? 30 : 8, armB: -6, headTilt: 10, eyeOpen: blink(lt) });
  const mx = X(1050, 640, lt, 3.0, 6.0);
  g += fig(VYAS, mx, FL + 40, 0.5, true, { armF: lt > 6 ? -70 : 8, armB: -6, legSwing: walk(lt, lt < 6), eyeOpen: blink(lt) });
  g += at(lt, 6.6, 440, 150, `<path d="M-40,0 L40,0 M24,-14 L40,0 L24,14" fill="none" stroke="${MC.green}" stroke-width="8" stroke-linecap="round"/>`);
  g += at(lt, 0.6, 250, 110, chip(0, 0, 'हम सबमें एक भीम', MC.red, 22));
  return g;
});
// 25 two scrolls
const A25 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'कथा के दो रूप', MC.red, 26));
  g += at(lt, 3.0, 260, 130, `<g transform="translate(-0,0)">${book(0, 100, 1.2, 0.3)}</g>`) + at(lt, 3.2, 260, 340, chip(0, 0, 'पद्म पुराण', MC.saffron, 26));
  g += at(lt, 6.0, 700, 130, `${book(0, 100, 1.2, 0.3)}`) + at(lt, 6.2, 700, 340, chip(0, 0, 'ब्रह्मवैवर्त पुराण', MC.blue, 24));
  g += at(lt, 1.4, 480, 220, `<circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 34, MC.blue, 'Hind')}`);
  return g;
});
// 26 Vyasa vs Krishna, same heart
const A26 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += fig(VYAS, 200, FL + 40, 0.5, false, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }) + at(lt, 0.6, 200, 110, chip(0, 0, 'वेदव्यास', MC.saffron, 22));
  g += fig(KRISH, 760, FL + 40, 0.5, true, { armF: lt > 5 ? -70 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) }) + fade(prog(lt, 4.4, 5.2), chip(760, 110, 'श्रीकृष्ण', MC.blue, 22));
  g += fig(BHIMA, 480, FL + 50, 0.4, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  const h = prog(lt, 9, 10.5);
  g += `<g transform="translate(480,100) scale(${1 + 0.1 * Math.sin(lt * 4)})" opacity="${h}">${glow(0, 0, 80, 0.8)}<path d="M0,26 C-50,-6 -40,-44 -16,-38 C-6,-36 0,-26 0,-26 C0,-26 6,-36 16,-38 C40,-44 50,-6 0,26Z" fill="${MC.red}" ${S(4)}/></g>`;
  return g;
});
// 27 hot Jeth, dry fields
const A27 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#ffd59a"/>` + sunHot(780, 120, 44, lt);
  g += `<rect x="0" y="${FL - 80}" width="${W}" height="${H}" fill="#d9a560"/>`;
  for (let i = 0; i < 8; i++) { const x = 60 + i * 120; g += `<path d="M${x},${FL - 70} l30,40 l-20,30 l36,50 M${x + 60},${FL - 40} l-20,40 l20,30" fill="none" stroke="#7a4a22" stroke-width="3"/>`; }
  g += at(lt, 3.2, 200, FL - 30, `<ellipse rx="60" ry="22" fill="#3d2216" ${S(4)}/><ellipse rx="44" ry="12" fill="#8a6a4a"/>`) + at(lt, 3.5, 200, FL - 100, chip(0, 0, 'सूखा कुआँ', MC.maroon, 20));
  g += fig(MAN, X(1050, 700, lt, 6.0, 9.5), FL + 40, 0.44, true, { armF: 8, armB: -6, legSwing: walk(lt, lt < 9.5), eyeOpen: blink(lt) });
  g += at(lt, 10.4, 720, 200, drop(0, 0, 1.4)) + glow(720, 200, 60 * prog(lt, 10.4, 11.4), 0.6 * prog(lt, 10.4, 11.4));
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'ज्येष्ठ · जेठ', MC.red, 26));
  return g;
});
// 28 water's value
const A28 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + glow(480, 230, 240, 0.5);
  g += at(lt, 0.4, 480, 250, `${pot(0, 0, 2.4)}`);
  for (let i = 0; i < 5; i++) { const k = ((lt * 0.6 + i / 5) % 1); g += `<g opacity="${Math.sin(Math.PI * k)}">${drop(300 + i * 90, 150 + 60 * k, 0.8)}</g>`; }
  g += at(lt, 2.6, 480, 440, chip(0, 0, 'पानी का मोल', MC.blue, 28));
  g += at(lt, 5.0, 150, 120, chip(0, 0, 'मेरा अंदाज़ा', MC.maroon, 20));
  return g;
});
// 29 the day's rituals
const A29 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#dawn)"/><rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#e7c98a"/>`;
  g += sunFace(160, 340 - 100 * prog(lt, 0, 2.6), 46);
  g += fig(MAN, 330, FL + 40, 0.46, false, { armF: lt > 3.2 ? -40 + sway(lt, 10, 4) : 8, armB: lt > 3.2 ? -30 : -6, eyeOpen: blink(lt) });
  if (lt > 3.2) for (let i = 0; i < 6; i++) { const k = ((lt * 1.4 + i / 6) % 1); g += `<g opacity="${1 - k}">${drop(300 + i * 12 - 30, 210 + k * 170, 0.3)}</g>`; }
  g += at(lt, 4.8, 700, FL + 20, `${tulsi(0, 0, 1.3)}`) + at(lt, 5.2, 700, 200, vishnuSym(0, 0, 0.9));
  g += at(lt, 7.4, 400, 70, chip(0, 0, 'बिना अन्न-जल', MC.red, 24));
  return g;
});
// 30 parana on dwadashi
const A30 = mk((lt) => {
  let g = bgPlain('#fff0c4') + sunFace(800, 100, 40);
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'द्वादशी', MC.blue, 28)) + at(lt, 3.8, 600, 140, chip(0, 0, 'पारण', MC.green, 28));
  g += fig(MAN, 300, FL + 40, 0.52, false, { armF: lt > 3 ? -50 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 3.2, 480, FL + 20, glass(0, 0, 2.0, MC.blue)) + at(lt, 3.6, 640, FL + 20, plate(0, 0, 1.0));
  return g;
});
// 31 health caution
const A31 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e');
  const P: [any, number, number, string, number][] = [[{ ...MAN }, 0.2, 130, 'बच्चे', 1.0], [{ ...MAN, beard: true, bun: true, bunColor: '#f4f1ea' }, 0.34, 300, 'बुज़ुर्ग', 3.0], [{ ...WOMAN, skin: '#eab88a' }, 0.34, 480, 'बीमार', 4.6], [{ ...QUEEN }, 0.34, 660, 'गर्भवती', 6.0]];
  P.forEach(([o, s, x, lab, t0]) => { g += fade(prog(lt, t0, t0 + 0.5), fig(o, x, FL + 40, s, false, { armF: 8, armB: -6, eyeOpen: blink(lt + x) })) + at(lt, t0 + 0.2, x, 150, chip(0, 0, lab, MC.blue, 20)); });
  g += at(lt, 8.0, 850, FL - 80, `<rect x="-26" y="-60" width="52" height="120" rx="8" fill="${MC.cream}" ${S(4)}/><rect x="-8" y="-40" width="16" height="80" fill="${MC.red}"/><rect x="-28" y="-18" width="56" height="16" fill="${MC.red}"/>`) + at(lt, 9.0, 850, 120, chip(0, 0, 'सेहत पहले', MC.green, 20));
  g += at(lt, 10.4, 480, 60, chip(0, 0, 'बड़ों/डॉक्टर की सलाह', MC.maroon, 20));
  return g;
});
// 32 daan items
const A32 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + at(lt, 0.2, 480, 60, chip(0, 0, 'दान', MC.red, 34));
  const it: [string, number, number][] = [['pot', 150, 3.0], ['fan', 330, 4.2], ['umb', 510, 5.0], ['san', 690, 6.2], ['glass', 840, 7.4]];
  it.forEach(([k, x, t0]) => {
    const inner = k === 'pot' ? pot(0, 40, 1.8) : k === 'fan' ? fan(0, 0, 1.8) : k === 'umb' ? umbrella(0, 0, 1.8) : k === 'san' ? sandal(0, 40, 2.2) : glass(0, 40, 2.2);
    g += at(lt, t0, x, 230, inner);
  });
  g += fig(MAN, 480, FL + 50, 0.42, false, { armF: lt > 8.6 ? -50 : 8, armB: lt > 8.6 ? -40 : -6, eyeOpen: blink(lt) });
  return g;
});
// 33 chhabeel stall
const A33 = mk((lt) => {
  let g = bgPlain('#fff0c4', '#d9a560');
  g += `<path d="M120,${FL - 20} L120,230 L840,230 L840,${FL - 20}" fill="none" stroke="#7a3310" stroke-width="12"/><path d="M90,240 L480,150 L870,240Z" fill="${MC.red}" ${S(5)}/>`;
  for (let i = 0; i < 10; i++) g += `<circle cx="${130 + i * 76}" cy="${236}" r="10" fill="${i % 2 ? MC.yellow : MC.saffron}" ${S(2)}/>`;
  g += `<rect x="260" y="${FL - 90}" width="440" height="80" fill="${MC.maroon}" ${S(4)}/>` + pot(360, FL - 90, 1.2, '#b3541e') + pot(480, FL - 90, 1.2, '#b3541e') + pot(600, FL - 90, 1.2, '#b3541e');
  g += fig(MAN, 190, FL + 40, 0.46, false, { armF: lt > 2 ? -50 + 15 * Math.sin(lt * 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(WOMAN, 770, FL + 40, 0.44, true, { armF: -40, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 3.2, 480, 118, chip(0, 0, 'छबील', MC.red, 34)) + at(lt, 7.0, 480, 48, chip(0, 0, 'पंजाब · दिल्ली', MC.green, 20));
  g += at(lt, 9.6, 480, FL - 130, glass(0, 0, 1.4, MC.pink)) ;
  return g;
});
// 34 offering sharbat to thirsty traveller
const A34 = mk((lt) => {
  let g = hotBg() + sunHot(820, 90, 34, lt);
  g += fig(MAN, 200, FL + 40, 0.5, false, { armF: lt > 1.5 ? -50 : 8, armB: -6, eyeOpen: blink(lt) }) + glass(300, FL - 110 + 0 * lt, 1.6, MC.pink);
  g += fig({ ...MAN, uttariya: MC.red }, X(1000, 480, lt, 0, 2.2), FL + 40, 0.46, true, { armF: lt > 2.4 ? -40 : 8, armB: -6, legSwing: walk(lt, lt < 2.2), headTilt: lt < 2.2 ? 10 : 0, eyeOpen: blink(lt) });
  g += at(lt, 3.0, 480, 150, drop(0, 0, 1.6)) + at(lt, 5.4, 480, 80, chip(0, 0, 'खुद नहीं पिया, पर प्यास बुझाई', MC.green, 20));
  g += glow(400, 320, 90 * prog(lt, 3.4, 4.6), 0.4 * prog(lt, 3.4, 4.6));
  return g;
});
// 35 nirjala meaning
const A35 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + glow(480, 230, 240, 0.4);
  g += at(lt, 0.8, 480, 230, drop(0, 0, 4.4)) + at(lt, 2.4, 480, 230, noSign(0, 0, 130, MC.red));
  g += at(lt, 4.4, 480, 440, T(0, 0, 'निर्जला = बिना जल', 46, MC.red));
  g += at(lt, 8.0, 120, 120, chip(0, 0, 'सबसे कठिन', MC.maroon, 22));
  return g;
});
// 36 date
const A36 = mk((lt) => {
  let g = bgPlain('#fff0c4');
  g += at(lt, 0.4, 480, 240, `<rect x="-170" y="-150" width="340" height="320" rx="20" fill="${MC.cream}" ${S(5)}/><rect x="-170" y="-150" width="340" height="80" rx="20" fill="${MC.red}" ${S(5)}/>${T(0, -92, 'जून २०२७', 40, MC.cream)}${T(0, 40, '१४', 120, MC.maroon)}${T(0, 120, 'सोमवार', 40, INK, 'Hind')}`);
  g += at(lt, 4.0, 200, 340, vishnuSym(0, 0, 0.8)) + at(lt, 8.2, 760, 150, chip(0, 0, 'अपना पंचांग देखें', MC.green, 22)) + at(lt, 8.5, 760, 230, book(0, 0, 0.6, 0.3));
  return g;
});
// 37 blessing: each one's path
const A37 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 240, 0.5);
  g += fig(BHIMA, 330, FL + 40, 0.52, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + fig(VYAS, 630, FL + 40, 0.5, true, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 4.0, 480, 100, chip(0, 0, 'हर किसी का अपना रास्ता', MC.red, 22));
  for (let i = 0; i < 3; i++) g += at(lt, 8.0 + i * 0.3, 380 + i * 100, 150, `<path d="M0,12 L10,-12 L20,12" fill="none" stroke="${MC.green}" stroke-width="6" stroke-linecap="round"/>`);
  return g;
});
// 38 teaser: Savitri behind Yama
const A38 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#stormg)"/>` + stars(lt, 9) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'अगली कहानी', MC.yellow, 26));
  const yx = X(-80, 700, lt, 0, 7.4), sx = yx - 150;
  g += fig(YAMA, yx, FL + 40, 0.5, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 7.4), eyeOpen: blink(lt) });
  g += fig(SAVITRI, sx, FL + 40, 0.46, false, { armF: lt > 5 ? -60 : 8, armB: -6, legSwing: walk(lt, lt < 7.4, 1), eyeOpen: blink(lt + 1) });
  g += at(lt, 3.2, 420, 130, chip(0, 0, 'यमराज', MC.maroon, 22));
  return g;
}, 0.03);
// 39 request that cannot be refused
const A39 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#stormg)"/>` + stars(lt, 4) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  g += fig(YAMA, 650, FL + 40, 0.52, true, { armF: lt > 3 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(SAVITRI, 330, FL + 40, 0.48, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  g += glow(330, 230, 110 * prog(lt, 0.5, 2), 0.6 * prog(lt, 0.5, 2));
  g += at(lt, 3.0, 500, 160, `<path d="M-30,0 C-30,-40 30,-40 30,0 C30,30 0,40 0,40 C0,40 -30,30 -30,0Z" fill="${MC.red}" ${S(4)}/>`);
  g += at(lt, 5.4, 500, 260, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${noSign(0, 0, 40, MC.red)}`);
  return g;
}, 0.03);
// 40 Savitri-Satyavan, Vat Purnima
const A40 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += `<path d="M440,${FL} C450,330 430,240 470,180 L500,180 C520,240 510,330 530,${FL}Z" fill="${MC.maroon}" ${S(4)}/>`;
  for (let i = 0; i < 9; i++) g += `<ellipse cx="${200 + i * 70}" cy="${120 + (i % 3) * 30}" rx="90" ry="55" fill="${i % 2 ? MC.leaf : MC.green}" ${S(3)}/>`;
  for (let i = 0; i < 8; i++) g += `<path d="M${230 + i * 70},170 Q${236 + i * 70 + 6 * Math.sin(lt + i)},250 ${230 + i * 70},${300 + (i % 3) * 30}" fill="none" stroke="${MC.maroon}" stroke-width="4"/>`;
  g += fig(SAVITRI, 360, FL + 40, 0.42, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + fig({ ...MAN, uttariya: MC.yellow }, 620, FL + 40, 0.42, true, NK);
  g += at(lt, 0.8, 480, 48, chip(0, 0, 'सावित्री और सत्यवान', MC.red, 30)) + at(lt, 3.0, 480, 485, chip(0, 0, 'वट पूर्णिमा', MC.saffron, 26));
  return g;
});
// 41 comment question
const A41 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.5);
  g += seated(MAN, 250, FL - 20, 0.38, false, { armF: -50, armB: -40, eyeOpen: blink(lt) }, {}, MC.saffron) + seated(WOMAN, 420, FL - 20, 0.36, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }, {}, MC.saffron);
  g += at(lt, 0.6, 700, 230, `${pot(0, 40, 1.8)}`) + at(lt, 3.8, 850, 270, glass(0, 30, 2.2, MC.pink));
  g += at(lt, 1.2, 480, 90, chip(0, 0, 'आपके घर में कैसे?', MC.red, 28));
  g += at(lt, 4.6, 850, 130, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 36, MC.blue, 'Hind')}`);
  return g;
});
// 42 Jai Shri Hari
const A42 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + glow(480, 220, 260, 0.7);
  g += fig(VISHNU, 480, FL + 40, 0.58, false, { armF: -60 + sway(lt, 5, 3), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 480, 80, T(0, 0, 'जय श्री हरि', 56, MC.red));
  g += conch(200, 330, 1.2) + conch(760, 330, 1.2);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 11.86, A1], [11.86, 21.46, A2], [21.46, 29.0, A3], [29.0, 38.02, A4], [38.02, 45.5, A5], [45.5, 54.85, A6], [54.85, 64.54, A7],
  [64.54, 70.45, A8], [70.45, 77.62, A9], [77.62, 85.4, A10], [85.4, 92.92, A11], [92.92, 101.85, A12], [101.85, 113.97, A13],
  [113.97, 125.16, A14], [125.16, 136.81, A15], [136.81, 145.08, A16], [145.08, 153.86, A17], [153.86, 160.85, A18], [160.85, 168.72, A19],
  [168.72, 179.73, A20], [179.73, 185.23, A21], [185.23, 189.82, A22], [189.82, 202.51, A23], [202.51, 212.08, A24], [212.08, 222.96, A25], [222.96, 236.48, A26],
  [236.48, 250.59, A27], [250.59, 263.40, A28], [263.40, 275.26, A29], [275.26, 283.0, A30], [283.0, 296.39, A31], [296.39, 310.79, A32],
  [310.79, 324.51, A33], [324.51, 331.08, A34], [331.08, 345.30, A35], [345.30, 359.11, A36], [359.11, 373.33, A37], [373.33, 381.07, A38], [381.07, 389.68, A39],
  [389.68, 396.12, A40], [396.12, 403.89, A41], [403.89, 406.9, A42],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
