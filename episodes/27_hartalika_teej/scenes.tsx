// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, bowShape, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, chest, cloud, fire, lotus, scroll, moon, temple, chariot, horse, parrots, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  KRISH, ARJ, YUDH, BHIMA, NAK, SAH, DURY, KAUR, BHISHMA, DRONA, DHRIT, SANJAY, VAIKH, MUNI, QUEEN, MAN, WOMAN,
  gandiva, conch, book, verse, frame, bgCourt, bgBattle, army, bgForest, bgNight, bgPlain, bgWater, diya, bubble, couch, lying, dice, badge,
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
const petals = (lt: number, seed = 3, n = 36) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
// ---------- Hartalika Teej cast & props ----------
const PARV = { female: true, skin: '#f0c28e' };
const F1 = { female: true, skin: '#d9915a' };
const F2 = { female: true, skin: '#c98a5a' };
const F3 = { female: true, skin: '#e0a06a' };
const HIMA = { skin: '#e2a46e', crown: 'king', beard: true, dhoti: MC.blue, uttariya: MC.yellow };
const NARAD = { ...MUNI, skin: '#e6b07c', dhoti: MC.yellow, uttariya: MC.red };
const SHIV = { skin: '#a9c8e8', bun: true, dhoti: '#b9783a', uttariya: MC.white };
const VISHNU = { skin: MC.ramblue, crown: 'ram', dhoti: MC.yellow, uttariya: MC.red };
const SATI = { female: true, skin: '#eab88a' };
const F = (o: any, x: number, y: number, s: number, flip: boolean, lt: number, k = 0, pose: any = {}, extra: any = {}) =>
  fig(o, x, y, s, flip, { armF: 8, armB: -6, eyeOpen: blink(lt + k), ...pose }, extra);
const mountain = (x: number, base: number, s: number, col = '#b8c7d9') => `<g transform="translate(${x},${base}) scale(${s})"><path d="M-190,0 L0,-270 L190,0Z" fill="${col}" ${S(4)}/><path d="M-66,-96 L0,-270 L66,-96 L32,-116 L0,-84 L-32,-116Z" fill="#fff" ${S(3)}/></g>`;
const lingam = (x: number, y: number, s = 1, gl = 0) => `<g transform="translate(${x},${y}) scale(${s})">${gl ? `<circle cy="-50" r="120" fill="url(#glowY)" opacity="${gl}"/>` : ''}<ellipse rx="62" ry="16" fill="#cdb078" ${S(3)}/><path d="M-34,0 L-34,-48 Q0,-104 34,-48 L34,0Z" fill="#e7d5a8" ${S(3)}/><path d="M-27,-44 Q0,-58 27,-44 M-30,-32 Q0,-46 30,-32 M-32,-20 Q0,-34 32,-20" fill="none" stroke="${INK}" stroke-width="3"/></g>`;
const trident = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="0" y1="0" x2="0" y2="-170" stroke="${MC.maroon}" stroke-width="7" stroke-linecap="round"/><path d="M-26,-170 L-26,-210 M26,-170 L26,-210 M0,-170 L0,-226 M-26,-170 Q0,-146 26,-170" fill="none" stroke="#8a95a3" stroke-width="7" stroke-linecap="round"/></g>`;
const veena = `<g transform="translate(9,-150) rotate(-24)"><line x1="0" y1="-120" x2="0" y2="110" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/><ellipse cx="0" cy="96" rx="26" ry="30" fill="${MC.saffron}" ${S(3)}/><circle cx="0" cy="-118" r="14" fill="${MC.saffron}" ${S(3)}/></g>`;
const heart = (x: number, y: number, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,22 C-46,-14 -26,-50 0,-26 C26,-50 46,-14 0,22Z" fill="${col}" ${S(3)}/></g>`;
const calendar = (x: number, y: number, s: number, num: string, sub = '') => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-100" width="160" height="${sub ? 230 : 200}" rx="14" fill="${MC.cream}" ${S(5)}/><rect x="-80" y="-100" width="160" height="46" rx="14" fill="${MC.red}" ${S(5)}/><circle cx="-40" cy="-100" r="7" fill="${INK}"/><circle cx="40" cy="-100" r="7" fill="${INK}"/><text y="40" text-anchor="middle" font-family="NSB" font-weight="800" font-size="92" fill="${MC.maroon}">${num}</text>${sub ? `<text y="100" text-anchor="middle" font-family="Hind" font-weight="700" font-size="22" fill="${INK}">${sub}</text>` : ''}</g>`;
const rain = (lt: number, n = 46) => { let g = ''; for (let i = 0; i < n; i++) { const x = (i * 53) % 960, y = (lt * 420 + i * 97) % 480; g += `<line x1="${x}" y1="${y}" x2="${x - 8}" y2="${y + 24}" stroke="#4a7fb5" stroke-width="3" stroke-linecap="round" opacity=".7"/>`; } return g; };
const note = (lt: number, x: number, y: number, k = 0) => { const p = (lt * 0.6 + k) % 1; return `<text x="${x + 14 * Math.sin(lt * 3 + k * 7)}" y="${y - 90 * p}" font-family="NSB" font-size="40" fill="${MC.red}" opacity="${(1 - p).toFixed(2)}">♪</text>`; };
const pot = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-50 Q-60,-10 -34,24 L34,24 Q60,-10 30,-50Z" fill="#c9783a" ${S(4)}/><rect x="-24" y="-66" width="48" height="18" rx="6" fill="#c9783a" ${S(4)}/><path d="M-40,-14 Q0,0 40,-14" fill="none" stroke="${MC.cream}" stroke-width="4"/></g>`;
const cross = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-34,-34 L34,34 M34,-34 L-34,34" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/></g>`;
const thali = (x: number, y: number, s = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="70" ry="20" fill="#e2b84a" ${S(4)}/><ellipse rx="52" ry="12" fill="#f4d98a" ${S(2)}/>${diya(0, 0, 0.8, t)}</g>`;
const bunting = (col = MC.red) => { let g = `<path d="M0,40 Q480,90 960,40" fill="none" ${S(3)}/>`; for (let i = 0; i < 12; i++) { const x = 40 + i * 80, y = 40 + 50 * Math.sin((x / 960) * Math.PI) * 0.9; g += `<path d="M${x - 20},${y} L${x + 20},${y} L${x},${y + 42}Z" fill="${i % 2 ? col : MC.yellow}" ${S(2)}/>`; } return g; };
const door = (x: number, base: number, s = 1) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-70" y="-260" width="20" height="260" fill="#8a5a2b" ${S(4)}/><rect x="50" y="-260" width="20" height="260" fill="#8a5a2b" ${S(4)}/><path d="M-80,-260 L80,-260 L80,-290 L-80,-290Z" fill="${MC.red}" ${S(4)}/><rect x="-50" y="-260" width="100" height="260" fill="#3a1f12"/></g>`;
const bel = (x: number, y: number, r: number) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M0,0 C-10,-14 -6,-30 0,-34 C6,-30 10,-14 0,0Z M0,0 C-22,-6 -30,-18 -26,-24 C-16,-24 -6,-14 0,0Z M0,0 C22,-6 30,-18 26,-24 C16,-24 6,-14 0,0Z" fill="${MC.green}" ${S(2)}/></g>`;
const shivaFig = (x: number, y: number, s: number, flip: boolean, lt: number, pose: any = {}, k = 0) =>
  F(SHIV, x, y, s, flip, lt, k, pose) + moon(x - (flip ? -8 : 8) * s * 2.2, y - 575 * s, 12 * s * 2.2 + 3, 0.28) + trident(x + (flip ? -1 : 1) * 110 * s, y, s * 1.4);

// A1 midnight escape
const A1 = mk((lt) => {
  let g = bgNight(lt) + moon(820, 90, 38, 0.5) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#2a1c3a"/>` + palace(130, FL - 20, 0.7);
  g += ``;
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'आधी रात · हिमालय का महल', MC.maroon, 24));
  const k = ease(prog(lt, 4.6, 11.8));
  [[PARV, 0], [F1, -75], [F2, -140], [F3, -205]].forEach(([o, off]: any, i) => {
    const x = lerp(250, 850, k) + off * 1.5; const o2 = prog(lt, 4.4 + i * 0.5, 5.0 + i * 0.5);
    if (o2 > 0) g += fade(o2, F(o, x, FL + 45, 0.4, false, lt, i, { legSwing: walk(lt, k < 1, i) }) + glow(x + 28, FL - 80, 26, 0.7));
  });
  return g;
});
// A2 father decided / heart chose Shiva
const A2 = mk((lt) => {
  let g = bgCourt(lt);
  g += F(HIMA, 200, FL + 40, 0.46, false, lt, 0, { armF: lt > 0.5 ? -60 + sway(lt, 8, 3) : 8 });
  g += F(PARV, 700, FL + 40, 0.46, true, lt, 1, { headTilt: lt > 3 ? 8 : 0 });
  g += at(lt, 0.4, 200, 110, `${garland(0, 0, 54, 44)}`) + at(lt, 1.0, 340, 140, chip(0, 0, 'विवाह तय', MC.red, 24));
  if (lt > 3.6) g += glow(780, 230, 110 * prog(lt, 3.6, 4.6), 0.9) + at(lt, 3.6, 780, 270, trident(0, 0, 0.7)) + at(lt, 4.0, 700, 150, heart(0, 0, 1));
  if (lt > 7.0) g += fade(prog(lt, 7, 7.6) * 0.35, `<rect width="${W}" height="${H}" fill="${MC.maroon}"/>`) + at(lt, 7.0, 480, 300, chip(0, 0, 'आज की रात', MC.maroon, 28));
  if (lt > 8.8) g += at(lt, 8.8, 480, 240, `<g>${sunFace(0, 0, 30)}</g>`) + at(lt, 9.2, 480, 370, chip(0, 0, 'कल सब बदल जाता', MC.red, 22));
  return g;
});
// A3 Parvati, Teej: moon, lamps, title
const A3 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#3d6b3a"/>`;
  g += glow(480, 250, 220, 0.6) + F(PARV, 480, FL + 40, 0.58, false, lt, 0, { armF: -90, armB: -90 });
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'राजकुमारी पार्वती', MC.maroon, 26));
  if (lt > 3) g += at(lt, 3.0, 160, 140, moon(0, 0, 48, 0.2));
  if (lt > 3.4) for (let i = 0; i < 5; i++) g += at(lt, 3.4 + i * 0.25, i < 3 ? 120 + i * 120 : 600 + (i - 3) * 120, FL + 70, diya(0, 0, 1, lt + i));
  if (lt > 6.3) g += at(lt, 6.3, 620, 150, T(0, 0, 'हरतालिका तीज', 66, MC.yellow));
  return g;
});
// A4 what happened? why leave home?
const A4 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#2a1c3a"/>` + palace(190, FL - 20, 0.6) + tree(760, FL - 10, 0.7) + tree(900, FL - 30, 0.5) + tree(640, FL - 30, 0.45);
  g += at(lt, 0.2, 480, 190, T(0, 0, '?', 190, MC.yellow));
  const k = ease(prog(lt, 3.1, 6.6));
  g += F(PARV, lerp(260, 620, k), FL + 50, 0.42, false, lt, 0, { legSwing: walk(lt, k < 1 && k > 0) });
  g += `<path d="M300,${FL + 90} Q440,${FL + 110} 600,${FL + 90}" stroke="${MC.yellow}" stroke-width="5" stroke-dasharray="3 12" fill="none" stroke-linecap="round"/>`;
  return g;
});
// A5 three Teejs in the rains
const A5 = mk((lt) => {
  let g = bgPlain('#bcd8e8', '#6fae5a') + cloud(120, 90, 1.4, '#e8eef5') + cloud(520, 70, 1.6, '#dfe8f0') + cloud(860, 100, 1.3, '#e8eef5');
  g += rain(lt) + tree(90, FL + 10, 0.6);
  const sy = 330 + 26 * Math.sin(lt * 2.4);
  g += `<rect x="520" y="140" width="250" height="14" rx="6" fill="#8a5a2b" ${S(3)}/><line x1="560" y1="150" x2="${600 + 0}" y2="${sy - 40}" ${S(3)}/><line x1="730" y1="150" x2="690" y2="${sy - 40}" ${S(3)}/>`;
  g += seated(WOMAN, 645, sy - 30, 0.3, false, { armF: -40, armB: -30, eyeOpen: blink(lt) }, {}, MC.red);
  const hl = prog(lt, 8.5, 9.3), o = 1 - 0.7 * hl;
  g += at(lt, 0.5, 480, 480, chip(0, 0, 'बारिश का मौसम', MC.blue, 22));
  if (lt > 5.2) g += `<g opacity="${o}">` + at(lt, 5.2, 160, 80, chip(0, 0, 'हरियाली तीज', MC.green, 22)) + `</g>`;
  if (lt > 6.1) g += `<g opacity="${o}">` + at(lt, 6.1, 480, 80, chip(0, 0, 'कजरी तीज', MC.blue, 22)) + `</g>`;
  if (lt > 6.9) g += `<g transform="translate(790,80) scale(${1 + 0.3 * hl})">${glow(0, 0, 90 * hl, 0.9)}</g>` + at(lt, 6.9, 790, 80, `<g transform="scale(${1 + 0.3 * hl})">${chip(0, 0, 'हरतालिका तीज', MC.red, 22)}</g>`);
  return g;
});
// A6 crescent moon, third day, then the day before Ganesh Chaturthi
const A6 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#3d6b3a"/>`;
  g += moon(480, 120, 62 + 2 * Math.sin(lt * 2), 0.22) + glow(480, 120, 120, 0.25);
  g += at(lt, 0.4, 250, 300, calendar(0, 0, 1.0, '३')) + at(lt, 1.2, 250, 420, chip(0, 0, 'शुक्ल पक्ष की तृतीया', MC.maroon, 20));
  if (lt > 5.5) g += at(lt, 5.5, 700, 300, calendar(0, 0, 1.0, '४')) + at(lt, 6.3, 700, 420, chip(0, 0, 'गणेश चतुर्थी', MC.saffron, 22)) + `<path d="M350,300 L600,300" stroke="${MC.yellow}" stroke-width="8" stroke-linecap="round" stroke-dasharray="2 14"/>`;
  g += diya(70, FL + 70, 1, lt) + diya(890, FL + 70, 1, lt + 1);
  return g;
});
// A7 this year's date
const A7 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'शुक्रवार', MC.red, 28));
  g += at(lt, 1.85, 480, 210, `<g transform="scale(1.1)">${calendar(0, 0, 1, '३', 'सितंबर २०२७')}</g>`);
  if (lt > 4.7) [200, 480, 760].forEach((x, i) => { g += at(lt, 4.7 + i * 0.3, x, FL + 70, temple(0, 0, 0.3)) + sunFace(x + (i - 1) * 30, 340 - 16 * i + 12 * Math.sin(lt * 2 + i), 14); });
  return g;
});
// A8 women celebrate across regions
const A8 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 60 + 260 * prog(lt, 6, 9), 0.5 * prog(lt, 6, 7));
  const L: [any, number, string, number][] = [[F1, 200, 'उत्तर भारत', 2.9], [PARV, 480, 'महाराष्ट्र', 4.1], [F2, 760, 'नेपाल', 5.2]];
  L.forEach(([o, x, t, t0], i) => {
    g += F(o, x, FL + 40, 0.46, false, lt, i, { armF: -60 + sway(lt, 5, 2 + i), armB: -20 }, { handItem: `<g transform="translate(9,-185)">${diya(0, 0, 1.6, lt + i)}</g>` });
    g += at(lt, t0, x, 110, chip(0, 0, t, MC.red, 24));
  });
  g += at(lt, 0.4, 480, 40, chip(0, 0, 'ज़्यादातर औरतें मनाती हैं', MC.maroon, 22)).replace('translate(480,40)', 'translate(480,48)');
  return g;
});
// A9 the name
const A9 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  if (lt < 10.3) {
    const k = ease(prog(lt, 4.0, 8.0));
    g += F(F1, lerp(150, 400, k), FL + 40, 0.44, false, lt, 0, { armF: -30, legSwing: walk(lt, k > 0 && k < 1) }) + F(PARV, lerp(60, 310, k), FL + 40, 0.44, false, lt, 1, { legSwing: walk(lt, k > 0 && k < 1, 1) });
    if (lt > 3.9) g += at(lt, 3.9, 260, 100, T(0, 0, 'हरत', 76, MC.red)) + at(lt, 4.4, 260, 150, chip(0, 0, 'हर ले जाना', MC.red, 22));
    if (lt > 7.9) { [F1, F2, F3].forEach((o, i) => { g += F(o, 660 + i * 100, FL + 40, 0.42, true, lt, i); }); g += at(lt, 7.9, 740, 100, T(0, 0, 'आलिका', 76, MC.green)) + at(lt, 8.4, 740, 150, chip(0, 0, 'सहेली', MC.green, 22)); }
    g += at(lt, 0.6, 480, 50, chip(0, 0, 'नाम का मतलब', MC.maroon, 24));
  } else {
    const o = prog(lt, 10.45, 11.2);
    g += fade(o, `<rect width="${W}" height="${H}" fill="${MC.maroon}"/>`) + glow(480, 280, 240 * o, 0.7) + lotus(480, 360, 2.0 * o, o);
    g += at(lt, 11.0, 480, 80, T(0, 0, 'सहेलियों द्वारा हर ले जाई गई', 40, MC.yellow));
  }
  return g;
});
// A10 not theft but friendship
const A10 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += chest(180, FL + 10, 0.5) + fade(prog(lt, 4.1, 4.5), cross(180, FL - 70, 1.8));
  g += at(lt, 4.1, 180, 120, chip(0, 0, 'चोरी नहीं', MC.red, 24));
  [[PARV, 400], [F1, 520], [F2, 640], [F3, 760]].forEach(([o, x]: any, i) => { g += F(o, x, FL + 40, 0.46, false, lt, i, { armF: -26, armB: -26 + sway(lt, 4, 2) }); });
  if (lt > 5.7) g += at(lt, 5.7, 600, 110, chip(0, 0, 'दोस्ती', MC.green, 30)) + heart(600, 190 + 6 * Math.sin(lt * 3), 1.2) + petals(lt, 4, 20);
  if (lt < 4) g += at(lt, 0.4, 600, 110, chip(0, 0, 'क्या हुआ था?', MC.maroon, 24));
  return g;
});
// A11 Parvati, daughter of Himalaya; heart set on Shiva
const A11 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#7fb069') + mountain(160, FL - 10, 1.0) + mountain(480, FL - 10, 1.3) + mountain(800, FL - 10, 1.0);
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'पर्वतराज हिमालय', MC.blue, 26));
  g += F(HIMA, 380, FL + 50, 0.46, false, lt, 0) + F(PARV, 560, FL + 50, 0.4, true, lt, 1, { armF: lt > 5.7 ? -100 : 8, armB: lt > 5.7 ? -100 : -6 });
  if (lt > 2.5) g += at(lt, 2.5, 470, 150, heart(0, 0, 0.8, MC.pink));
  if (lt > 5.7) g += glow(760, 250, 110 * prog(lt, 5.7, 6.6), 0.9) + at(lt, 5.7, 760, 300, trident(0, 0, 0.7));
  if (lt > 9.4) g += at(lt, 9.4, 760, 330, garland(0, 0, 70, 50)) + at(lt, 9.8, 760, 100, chip(0, 0, 'विवाह सिर्फ़ शिव से', MC.red, 22));
  return g;
});
// A12 Shiva at Kailash; Sati
const A12 = mk((lt) => {
  let g = bgPlain('#dfeaf5', '#c6d4e4') + mountain(480, FL + 10, 1.5, '#cfdbe8') + mountain(150, FL, 0.8) + mountain(820, FL, 0.8);
  g += glow(480, 250, 150, 0.45) + seated(SHIV, 480, FL - 70, 0.5, false, { armF: -20, armB: -20, eyeOpen: 0.08 }, {}, '#e7c98a') + moon(488, FL - 70 + 75 - 575 * 0.5, 14, 0.28) + trident(600, FL + 10, 1);
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'कैलाश — शिव की तपस्या', MC.blue, 24));
  if (lt > 3.4) { const o = prog(lt, 3.4, 4.2); g += `<g opacity="${(0.55 * o).toFixed(2)}">${F(SATI, 180, FL + 50, 0.44, false, lt, 0)}</g>` + glow(180, 250, 100, 0.4 * o) + at(lt, 3.6, 180, 90, chip(0, 0, 'पिछले जन्म की सती', MC.pink, 22)); }
  if (lt > 6.9) g += fade(prog(lt, 6.9, 7.5), `<path d="M200,230 Q340,330 440,230" fill="none" stroke="${MC.pink}" stroke-width="7" stroke-dasharray="3 12" stroke-linecap="round"/>`);
  if (lt > 8.8) g += fade(prog(lt, 8.8, 9.6), F(PARV, 790, FL + 50, 0.44, true, lt, 1, { armF: -100, armB: -100 })) + at(lt, 9.0, 790, 90, chip(0, 0, 'फिर पार्वती', MC.pink, 22));
  return g;
});
// A13 Parvati's tapasya through seasons
const A13 = mk((lt) => {
  let g = bgForest(lt);
  g += `<path d="M120,${FL} L120,260 L220,200 L320,260 L320,${FL}Z" fill="#a0603a" ${S(4)}/><path d="M100,270 L220,180 L340,270Z" fill="#6b3a1a" ${S(4)}/><rect x="190" y="310" width="60" height="${FL - 310}" fill="#2b170a"/>`;
  const o = prog(lt, 0.35, 1.2);
  g += fade(o, seated(PARV, 520, FL - 50, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.08 }, {}, MC.green));
  if (lt > 2.9 && lt < 4.6) g += rain(lt) + at(lt, 3.0, 800, 80, chip(0, 0, 'बारिश', MC.blue, 24));
  if (lt > 4.6 && lt < 6.2) { g += `<rect width="${W}" height="${H}" fill="#9cc3ea" opacity=".35"/>`; for (let i = 0; i < 30; i++) g += `<circle cx="${(i * 71) % 960}" cy="${(lt * 60 + i * 83) % 480}" r="4" fill="#fff"/>`; g += at(lt, 4.7, 800, 80, chip(0, 0, 'ठंड', MC.blue, 24)); }
  if (lt > 6.2) g += glow(800, 110, 90 + 20 * Math.sin(lt * 3), 0.9) + sunFace(800, 110, 40) + at(lt, 6.3, 800, 200, chip(0, 0, 'धूप', MC.saffron, 24));
  if (lt > 7.5) g += at(lt, 7.5, 160, 120, book(0, 0, 0.6, 0.5)) + at(lt, 7.7, 160, 200, chip(0, 0, 'शिव पुराण', MC.red, 20));
  return g;
});
// A14 Narada comes with Vishnu's proposal
const A14 = mk((lt) => {
  let g = bgCourt(lt);
  const k = ease(prog(lt, 0.4, 3.6));
  g += F(NARAD, lerp(-60, 330, k), FL + 40, 0.46, false, lt, 0, { legSwing: walk(lt, k < 1 && k > 0), armF: 8 }, { handItem: veena });
  g += F(HIMA, 700, FL + 40, 0.46, true, lt, 1);
  g += at(lt, 2.3, 200, 150, chip(0, 0, 'ऋषि नारद', MC.saffron, 24));
  if (lt > 5.7) g += cloud(520, 130, 1.6, '#eaf2fa') + at(lt, 5.8, 520, 190, F(VISHNU, 0, 0, 0.22, false, lt)) + at(lt, 6.4, 520, 250, chip(0, 0, 'विष्णु का प्रस्ताव', MC.blue, 22)) + at(lt, 5.8, 600, 130, conch(0, 0, 0.5));
  return g;
});
// A15 Himalaya happy; Parvati behind pillar
const A15 = mk((lt) => {
  let g = bgCourt(lt) + glow(480, 250, 90 + 120 * prog(lt, 0.3, 2), 0.35);
  g += F(NARAD, 200, FL + 40, 0.46, false, lt, 0, { armF: -30 }, { handItem: veena });
  g += F(HIMA, 560, FL + 40, 0.46, true, lt, 1, { armF: lt > 6.9 ? -70 + sway(lt, 8, 3) : -40, headTilt: lt > 6.9 ? 10 * Math.sin(lt * 5) : 0 });
  if (lt > 2 && lt < 6.8) g += cloud(400, 130, 1.1, '#eaf2fa') + F(VISHNU, 400, 180, 0.16, false, lt);
  if (lt > 0.35) g += at(lt, 0.4, 230, 90, chip(0, 0, 'हिमालय खुश', MC.green, 24));
  if (lt > 3.2) g += fade(prog(lt, 3.2, 3.8), F(PARV, 842, FL + 40, 0.46, true, lt, 2, { headTilt: 14 }));
  g += `<rect x="792" y="90" width="42" height="${FL - 70}" fill="${MC.yellow}" ${S(4)}/><rect x="782" y="${FL - 30}" width="62" height="20" fill="${MC.maroon}" ${S(3)}/><rect x="782" y="78" width="62" height="20" fill="${MC.maroon}" ${S(3)}/>`;
  if (lt > 6.9) g += at(lt, 6.9, 600, 150, `<g><circle r="38" fill="${MC.green}" ${S(4)}/><path d="M-18,0 L-6,14 L20,-14" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/></g>`) + at(lt, 7.3, 600, 215, chip(0, 0, 'हाँ', MC.green, 26));
  return g;
});
// A16 Parvati upset, tells friends
const A16 = mk((lt) => {
  let g = bgForest(lt);
  g += F(PARV, 420, FL + 50, 0.48, false, lt, 0, { headTilt: 18, armF: 12 }) + F(F1, 560, FL + 50, 0.46, true, lt, 1, { armF: -30 });
  if (lt > 0.4) { const d = (lt * 0.9) % 1; g += `<path d="M446,${300 + 80 * d} c8,12 8,20 0,24 c-8,-4 -8,-12 0,-24Z" fill="${MC.blue}" ${S(2)} opacity="${(1 - d).toFixed(2)}"/>`; }
  g += at(lt, 0.4, 420, 90, chip(0, 0, 'पार्वती दुखी', MC.maroon, 24));
  if (lt > 3.7) g += fade(prog(lt, 3.7, 4.3), F(F2, 700, FL + 50, 0.44, true, lt, 2, { armF: -20 }) + F(F3, 800, FL + 55, 0.42, true, lt, 3));
  if (lt > 3.9) g += at(lt, 3.9, 700, 170, chip(0, 0, 'सहेलियों को बताया', MC.red, 22));
  return g;
});
// A17 "I've given my life to Shiva" ; friends: we are with you
const A17 = mk((lt) => {
  let g = bgForest(lt) + glow(300, 250, 130, 0.5);
  g += F(PARV, 300, FL + 50, 0.52, false, lt, 0, { armF: lt < 2.4 ? -60 + sway(lt, 6, 3) : 8, armB: -6 });
  if (lt > 0.5) g += at(lt, 0.5, 300, 90, heart(0, 0, 1.2, MC.pink)) + at(lt, 0.7, 440, 100, trident(0, 0, 0.5));
  [[F1, 600], [F2, 710], [F3, 820]].forEach(([o, x]: any, i) => { g += F(o, x, FL + 50, 0.46, true, lt, i, { armF: lt > 6.5 ? -120 : 8 }); });
  if (lt > 2.7) g += at(lt, 2.7, 700, 110, chip(0, 0, 'किसी और से नहीं', MC.red, 22)) + cross(700, 160, 0.7);
  if (lt > 6.5) g += at(lt, 6.5, 700, 110, chip(0, 0, 'हम तुम्हारे साथ हैं', MC.green, 24)) + petals(lt, 9, 16);
  return g;
});
// A18 into the forest
const A18 = mk((lt) => {
  let g = bgForest(lt) + tree(380, FL - 40, 0.55) + tree(580, FL - 40, 0.5);
  const k = ease(prog(lt, 0.4, 5.4));
  [[PARV, 0], [F1, -80], [F2, -150], [F3, -220]].forEach(([o, off]: any, i) => { g += F(o, lerp(300, 840, k) + off * 1.5, FL + 55, 0.4, false, lt, i, { legSwing: walk(lt, k < 1, i) }); });
  g += tree(840, FL + 5, 0.8) + tree(40, FL + 5, 0.7);
  g += fade(prog(lt, 3.5, 6) * 0.45, `<rect width="${W}" height="${H}" fill="#1a2a1a"/>`);
  g += at(lt, 0.5, 480, 70, chip(0, 0, 'घना जंगल', MC.green, 26)) + (lt > 4.3 ? at(lt, 4.3, 480, 130, chip(0, 0, 'जहाँ कोई ढूँढ़ न सके', MC.cream, 22)) : '');
  return g;
});
// A19 father's word vs daughter's heart; friends in the middle
const A19 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const a = (lt < 1.8 ? 0 : lt < 3.7 ? -10 * ease(prog(lt, 1.8, 2.6)) : lt < 7.7 ? lerp(-10, 10, ease(prog(lt, 3.7, 4.6))) : lerp(10, 0, ease(prog(lt, 7.7, 8.6)))) * Math.PI / 180;
  const px = (s: number) => 480 + s * 190 * Math.cos(a), py = (s: number) => 100 + s * 190 * Math.sin(a);
  g += `<line x1="480" y1="100" x2="480" y2="${FL}" stroke="#8a5a2b" stroke-width="10"/><line x1="${px(-1)}" y1="${py(-1)}" x2="${px(1)}" y2="${py(1)}" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/>`;
  [-1, 1].forEach((s) => { const x = px(s), y = py(s); g += `<path d="M${x - 70},${y + 150} L${x},${y} L${x + 70},${y + 150}" fill="none" stroke="#8a5a2b" stroke-width="3"/><path d="M${x - 90},${y + 150} Q${x},${y + 200} ${x + 90},${y + 150}Z" fill="${MC.yellow}" ${S(4)}/>`; });
  g += F(HIMA, px(-1), py(-1) + 150, 0.26, false, lt, 0, {}) + F(PARV, px(1), py(1) + 150, 0.26, true, lt, 1);
  g += at(lt, 0.3, 480, 480, T(0, 0, '?', 80, MC.maroon));
  if (lt > 1.8) g += at(lt, 1.8, 170, 440, chip(0, 0, 'पिता का वचन', MC.maroon, 24));
  if (lt > 3.7) g += at(lt, 3.7, 790, 440, chip(0, 0, 'बेटी का मन', MC.pink, 24));
  if (lt > 5.9) [F1, F2, F3].forEach((o, i) => { g += at(lt, 5.9 + i * 0.2, 400 + i * 80, FL + 50, F(o, 0, 0, 0.36, false, lt, i, { armF: -40 })); });
  if (lt > 7.7) g += at(lt, 7.7, 480, 500, chip(0, 0, 'दोस्ती', MC.green, 28));
  return g;
});
// A20 cave, sand lingam
const A20 = mk((lt) => {
  let g = bgNight(lt) + `<path d="M120,${FL + 10} L120,200 Q200,60 480,50 Q760,60 840,200 L840,${FL + 10}Z" fill="#4a3a3a" ${S(5)}/><path d="M220,${FL + 10} L220,240 Q260,140 480,130 Q700,140 740,240 L740,${FL + 10}Z" fill="#1d1418"/>`;
  g += `<rect x="0" y="${FL + 10}" width="${W}" height="${H}" fill="#6a5a46"/><path d="M0,${FL + 70} Q240,${FL + 50} 480,${FL + 70} T960,${FL + 70} L960,${H} L0,${H}Z" fill="#2f6fb5"/>`;
  g += at(lt, 0.4, 480, 40, chip(0, 0, 'जंगल की गुफ़ा', MC.maroon, 24));
  g += glow(480, FL - 60, 140, 0.35);
  g += `<ellipse cx="480" cy="${FL + 5}" rx="${20 + 44 * prog(lt, 1.5, 3.7)}" ry="14" fill="#cdb078" ${S(3)}/>`;
  if (lt > 3.7) g += at(lt, 3.7, 480, FL + 4, lingam(0, 0, 1.0, 0.5));
  g += F(PARV, 330, FL + 40, 0.44, false, lt, 0, { armF: lt < 3.7 ? -50 + 12 * Math.sin(lt * 6) : -90, armB: lt < 3.7 ? -40 + 12 * Math.sin(lt * 6 + 1) : -90 });
  if (lt > 6.6) for (let i = 0; i < 6; i++) { const t0 = 6.6 + i * 0.5, p = prog(lt, t0, t0 + 1); if (p > 0 && p < 1) g += `<g transform="translate(${lerp(360 + i * 12, 480, p)},${lerp(FL - 130, FL - 70, p)})">${i % 2 ? bel(0, 0, 20) : `<ellipse rx="9" ry="6" fill="${MC.pink}" ${S(2)}/>`}</g>`; }
  if (lt > 6.6) g += at(lt, 6.6, 760, 110, chip(0, 0, 'फूल · पत्ते · जल', MC.green, 22));
  if (lt > 8.6) for (let i = 0; i < 5; i++) { const d = ((lt - 8.6) * 1.4 + i * 0.2) % 1; g += `<circle cx="${480 + (i - 2) * 6}" cy="${FL - 120 + 80 * d}" r="4" fill="#7fb5e8" opacity="${1 - d}"/>`; }
  g += lying(F1, 760, FL + 30, 0.3) + lying(F2, 830, FL + 40, 0.3);
  return g;
});
// A21 fasting day
const A21 = mk((lt) => {
  let g = bgForest(lt) + glow(820, 100, 100, 0.5) + sunFace(820, 100 + 0, 40);
  g += at(lt, 0.3, 480, 55, chip(0, 0, 'भाद्रपद शुक्ल तृतीया', MC.red, 26));
  g += lingam(560, FL + 30, 1.0, 0.4) + seated(PARV, 360, FL - 50, 0.48, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.green);
  if (lt > 3.1) g += at(lt, 3.1, 190, 220, `<g>${pot(0, 0, 1.3)}${cross(0, -10, 1.4)}</g>`) + at(lt, 3.3, 190, 320, chip(0, 0, 'पानी भी नहीं', MC.blue, 22));
  return g;
});
// A22 night vigil
const A22 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#2a1c3a"/>` + moon(lerp(150, 820, prog(lt, 0, 8.6)), 90, 34, 0.35);
  g += lingam(480, FL + 30, 0.9, 0.5) + diya(380, FL + 60, 1, lt) + diya(580, FL + 60, 1, lt + 2);
  g += seated(PARV, 300, FL - 50, 0.44, false, { armF: -100, armB: -100, eyeOpen: 0.9 }, {}, MC.green) + seated(F1, 660, FL - 50, 0.4, true, { armF: -60 + sway(lt, 8, 4), armB: -20 }, {}, MC.red) + seated(F2, 790, FL - 50, 0.4, true, { armF: -60 + sway(lt, 8, 4, 1), armB: -20 }, {}, MC.red);
  if (lt > 0.4) g += note(lt, 700, 300) + note(lt, 760, 300, 0.4) + note(lt, 820, 300, 0.7);
  g += at(lt, 0.3, 480, 55, chip(0, 0, 'रात भर जागरण', MC.maroon, 26));
  if (lt > 3.4) g += at(lt, 3.4, 480, 130, chip(0, 0, 'आज भी वही रीत', MC.yellow, 22));
  return g;
});
// A23 hunger, sleep, resolve
const A23 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#2a1c3a"/>` + lingam(620, FL + 30, 1.0, 0.5);
  const up = ease(prog(lt, 2.2, 3.2));
  g += glow(380, 280, 60 + 150 * up, 0.5 * up);
  g += seated(PARV, 380, FL - 50, 0.52, false, { armF: -100, armB: -100, eyeOpen: up > 0.5 ? 1 : 0.2, headTilt: 20 * (1 - up) }, {}, MC.green);
  if (lt < 2.2) g += `<text x="470" y="${200 - 8 * Math.sin(lt * 3)}" font-family="NSB" font-weight="800" font-size="54" fill="${MC.cream}">Zzz</text>` + at(lt, 0.4, 260, 240, `<ellipse rx="30" ry="22" fill="${MC.cream}" ${S(3)}/>`);
  if (lt > 2.3) g += at(lt, 2.4, 380, 80, chip(0, 0, 'अटल संकल्प', MC.yellow, 28));
  if (lt > 5.2) g += at(lt, 5.2, 620, 150, chip(0, 0, 'परीक्षा', MC.red, 26));
  return g;
});
// A24 Shiva appears
const A24 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#2a1c3a"/>`;
  const gl = ease(prog(lt, 0.3, 3.4));
  g += glow(640, 250, 40 + 250 * gl, 0.8 * gl) + lingam(480, FL + 30, 0.8, 0.5);
  g += F(PARV, 270, FL + 45, 0.5, false, lt, 0, { armF: -100, armB: -100 });
  if (lt > 3.4) g += fade(prog(lt, 3.4, 4.2), shivaFig(700, FL + 45, 0.52, true, lt, { armF: -80 }));
  if (lt > 6.2) g += at(lt, 6.2, 700, 70, chip(0, 0, 'मैं तुम्हें स्वीकार करता हूँ', MC.yellow, 22));
  if (lt > 9.3) g += petals(lt, 11, 30);
  return g;
});
// A25 version one: long tapasya
const A25 = mk((lt) => {
  let g = bgForest(lt);
  g += at(lt, 0.4, 480, 55, chip(0, 0, 'पहला रूप', MC.maroon, 28));
  g += seated(PARV, 340, FL - 50, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.08 }, {}, MC.green);
  const a = lt * 120 * Math.PI / 180;
  g += `<g transform="translate(340,150)">${sunFace(60 * Math.cos(a), 30 * Math.sin(a) - 0, 20)}${moon(-60 * Math.cos(a), -30 * Math.sin(a), 16, 0.3)}</g>`;
  if (lt > 1.2) g += at(lt, 1.2, 340, 60 + 0, '') ;
  if (lt > 4.8) g += glow(720, 250, 130 * prog(lt, 4.8, 5.6), 0.8) + fade(prog(lt, 4.8, 5.6), shivaFig(720, FL + 45, 0.5, true, lt, { armF: -80 }));
  if (lt > 7.8) g += at(lt, 7.8, 720, 110, book(0, 0, 0.4, 0.4)) + at(lt, 8.0, 720, 170, chip(0, 0, 'शिव पुराण परंपरा', MC.red, 20));
  return g;
});
// A26 version two: friends, Vishnu proposal (vrat katha)
const A26 = mk((lt) => {
  let g = bgForest(lt) + at(lt, 0.4, 480, 55, chip(0, 0, 'दूसरा रूप', MC.maroon, 28));
  const k = ease(prog(lt, 0.3, 6));
  [[PARV, 0], [F1, -75], [F2, -150]].forEach(([o, off]: any, i) => { g += F(o, lerp(120, 700, k) + off, FL + 50, 0.42, false, lt, i, { legSwing: walk(lt, k < 1, i) }); });
  if (lt > 3.95) g += cloud(780, 130, 1.5, '#eaf2fa') + at(lt, 4.0, 780, 190, F(VISHNU, 0, 0, 0.2, true, lt)) + at(lt, 4.2, 780, 245, chip(0, 0, 'विष्णु का प्रस्ताव', MC.blue, 20));
  if (lt > 8.0) g += at(lt, 8.0, 480, 120, chip(0, 0, 'आज की व्रत कथा', MC.red, 26));
  return g;
});
// A27 scholars disagree; folk tradition
const A27 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + at(lt, 0.3, 480, 150, book(0, 0, 0.9, 0.4)) + at(lt, 0.5, 480, 110, T(0, 0, '?', 110, MC.red));
  const S3 = [{ ...MUNI }, { ...MUNI, skin: '#e6b07c', dhoti: MC.yellow }, { ...MUNI, skin: '#cfe0f0', dhoti: MC.white, uttariya: MC.blue }];
  if (lt > 2.6) S3.forEach((o, i) => { g += fade(prog(lt, 2.6 + i * 0.25, 3.1 + i * 0.25), F(o, 220 + i * 260, FL + 45, 0.44, i > 0 && i < 2 ? true : false, lt, i, { headTilt: 10 * Math.sin(lt * 2.5 + i), armF: -30 })) + at(lt, 3 + i * 0.3, 220 + i * 260, 170, T(0, 0, '?', 60, MC.red)); });
  if (lt > 4.7) g += fade(prog(lt, 4.7, 5.3) * 0.9, `<rect width="${W}" height="${H}" fill="${MC.maroon}"/>`) + at(lt, 5.0, 480, 220, chip(0, 0, 'लोक परंपरा की व्रत कथा', MC.yellow, 30)) + at(lt, 5.4, 480, 320, diya(0, 0, 1.6, lt));
  return g;
});
// A28 both agree: Parvati's resolve
const A28 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 220, 0.6);
  g += at(lt, 0.1, 190, 200, book(0, 0, 0.7, 0.3)) + at(lt, 0.3, 770, 200, scroll(0, 0, 150, 110, '', []));
  g += `<path d="M260,220 Q380,230 440,300" fill="none" stroke="${MC.yellow}" stroke-width="8" stroke-dasharray="3 14" stroke-linecap="round"/><path d="M700,220 Q580,230 520,300" fill="none" stroke="${MC.yellow}" stroke-width="8" stroke-dasharray="3 14" stroke-linecap="round"/>`;
  g += F(PARV, 480, FL + 45, 0.56, false, lt, 0, { armF: -100, armB: -100 });
  if (lt > 2.4) g += at(lt, 2.4, 480, 80, chip(0, 0, 'पार्वती का अटल संकल्प', MC.red, 28));
  return g;
});
// A29 different endings
const A29 = mk((lt) => {
  let g = bgForest(lt) + `<line x1="480" y1="30" x2="480" y2="${FL + 60}" stroke="${INK}" stroke-width="4" stroke-dasharray="6 10"/>`;
  g += `<path d="M480,${H - 20} L480,380 Q480,330 360,300 M480,380 Q480,330 600,300" fill="none" stroke="${MC.yellow}" stroke-width="0"/>`;
  if (lt > 2.6) g += `<g>${shivaFig(300, FL + 45, 0.5, false, lt, { armF: -40 })}${F(PARV, 190, FL + 45, 0.46, false, lt, 1, { armF: -30 })}</g>` + at(lt, 3.0, 245, 130, garland(0, 0, 60, 40));
  if (lt > 0.3 && lt < 2.6) g += at(lt, 0.3, 240, 200, chip(0, 0, 'दो अंत', MC.maroon, 30)) + at(lt, 0.3, 720, 200, chip(0, 0, 'दो अंत', MC.maroon, 30));
  if (lt > 6.7) { const k = ease(prog(lt, 6.7, 9)); g += F(HIMA, lerp(1000, 640, k), FL + 45, 0.46, true, lt, 0, { legSwing: walk(lt, k < 1), armF: -60 }) + diya(lerp(1000, 640, k) - 70, FL - 130, 1, lt); }
  if (lt > 8.9) g += F(PARV, 810, FL + 45, 0.42, true, lt, 1, { armF: -100, armB: -100 }) + shivaFig(900, FL + 45, 0.42, true, lt, {}) + petals(lt, 13, 30) + at(lt, 9.0, 780, 150, chip(0, 0, 'धूमधाम से विवाह', MC.red, 22));
  if (lt > 2.6) g += at(lt, 2.8, 245, 70, chip(0, 0, 'जंगल में ही', MC.green, 22));
  if (lt > 6.7) g += at(lt, 6.8, 740, 60, chip(0, 0, 'हिमालय की खोज', MC.blue, 22));
  return g;
});
// A30 vrat today, nirjala
const A30 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + at(lt, 0.3, 480, 55, chip(0, 0, 'आज का व्रत', MC.red, 28));
  [[F1, 220], [PARV, 400], [F2, 580]].forEach(([o, x]: any, i) => { g += F(o, x, FL + 45, 0.48, false, lt, i, { armF: -100, armB: -100 }); });
  if (lt > 3.2) g += at(lt, 3.2, 790, 330, `<g>${pot(0, 0, 1.6)}${cross(0, -10, 1.8)}</g>`) + at(lt, 3.4, 790, 160, chip(0, 0, 'निर्जला', MC.blue, 28));
  return g;
});
// A31 married / unmarried
const A31 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + `<line x1="480" y1="60" x2="480" y2="${FL + 60}" stroke="${INK}" stroke-width="3" stroke-dasharray="6 10"/>`;
  g += F(F1, 250, FL + 45, 0.5, false, lt, 0, { armF: -100, armB: -100 }) + F(F3, 710, FL + 45, 0.5, false, lt, 1, { armF: -100, armB: -100 });
  g += at(lt, 0.3, 250, 80, chip(0, 0, 'विवाहित', MC.red, 26)) + at(lt, 0.8, 250, 170, heart(0, 0, 1.4)) + at(lt, 1.3, 250, 475, chip(0, 0, 'पति की लंबी उम्र', MC.red, 20));
  if (lt > 3.3) g += at(lt, 3.3, 710, 80, chip(0, 0, 'अविवाहित', MC.green, 26)) + at(lt, 3.8, 710, 170, heart(0, 0, 1.4, MC.pink)) + at(lt, 4.3, 710, 475, chip(0, 0, 'मनचाहा जीवनसाथी', MC.green, 20));
  return g;
});
// A32 evening puja, sand idols, offerings
const A32 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#dawn)"/>` + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#c9a25e"/>` + sunFace(480, lerp(130, 235, prog(lt, 0, 6)), 46);
  g += at(lt, 0.3, 480, 55, chip(0, 0, 'प्रदोष काल की पूजा', MC.maroon, 26));
  g += `<ellipse cx="480" cy="${FL + 50}" rx="150" ry="26" fill="${MC.red}" ${S(4)}/>`;
  g += seated(F1, 200, FL - 40, 0.44, false, { armF: -60, armB: -40, eyeOpen: blink(lt) }, {}, MC.green) + seated(F2, 760, FL - 40, 0.44, true, { armF: -60, armB: -40, eyeOpen: blink(lt + 1) }, {}, MC.green);
  const sand = { skin: '#e2c98a', dhoti: '#cdb078', uttariya: '#cdb078', bun: true };
  if (lt > 3.6) g += at(lt, 3.6, 440, FL + 45, F(sand, 0, 0, 0.2, false, lt)) + at(lt, 4.0, 520, FL + 45, F({ female: true, skin: '#e2c98a' }, 0, 0, 0.2, true, lt));
  if (lt > 8.1) for (let i = 0; i < 8; i++) { const t0 = 8.1 + i * 0.4, p = prog(lt, t0, t0 + 0.9); if (p > 0 && p < 1) g += `<g transform="translate(${lerp(i % 2 ? 220 : 740, 480, p)},${lerp(FL - 160, FL + 20, p) - 60 * Math.sin(Math.PI * p)})">${i % 3 === 0 ? bel(0, 0, 10) : i % 3 === 1 ? `<circle r="11" fill="${MC.red}" ${S(2)}/>` : `<ellipse rx="9" ry="6" fill="${MC.pink}" ${S(2)}/>`}</g>`; }
  if (lt > 8.1) g += at(lt, 8.1, 480, 120, chip(0, 0, 'बेलपत्र · फूल · फल', MC.green, 22));
  return g;
});
// A33 shringar, mehndi, bhajan
const A33 = mk((lt) => {
  const hand = (x: number, y: number, s: number) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-26" y="40" width="52" height="90" fill="#e0a06a" ${S(4)}/>${[-52, -26, 0, 26, 50].map((dx, i) => `<rect x="${dx - 11}" y="${-70 - (i === 2 ? 14 : i === 0 || i === 4 ? -14 : 0)}" width="22" height="${80 + (i === 2 ? 14 : i === 0 || i === 4 ? -14 : 0)}" rx="11" fill="#e0a06a" ${S(3)}/>`).join('')}<rect x="-58" y="0" width="116" height="60" rx="20" fill="#e0a06a" ${S(3)}/>${[-52, -26, 0, 26, 50].map((dx, i) => `<circle cx="${dx}" cy="${-46}" r="4" fill="#8a3a1a"/>`).join('')}<path d="M-40,22 q20,-20 40,0 t40,0 M-30,44 q15,-14 30,0 t30,0" fill="none" stroke="#8a3a1a" stroke-width="4"/><circle cx="0" cy="22" r="9" fill="none" stroke="#8a3a1a" stroke-width="3"/><path d="M-60,70 L60,70" stroke="${MC.yellow}" stroke-width="10"/><path d="M-60,86 L60,86" stroke="${MC.red}" stroke-width="10"/></g>`;
  let g = bgPlain('#f7e2b0');
  if (lt < 3.95) { g += at(lt, 0.3, 270, 260, hand(0, 0, 1.6)) + at(lt, 0.4, 480, 55, chip(0, 0, 'सोलह श्रृंगार · मेंहदी', MC.red, 26)); g += F(WOMAN, 700, FL + 45, 0.58, true, lt, 0, { armF: -30 }) + at(lt, 1.2, 700, 100, garland(0, 0, 40, 30)); }
  else { g = bgNight(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#2a1c3a"/>` + moon(800, 90, 34, 0.4) + diya(480, FL + 60, 1.2, lt); [[F1, 260], [PARV, 400], [F2, 580], [F3, 700]].forEach(([o, x]: any, i) => { g += seated(o, x, FL - 50, 0.4, i > 1, { armF: -60 + sway(lt, 8, 4, i), armB: -20 }, {}, MC.red); }); g += note(lt, 300, 280) + note(lt, 480, 260, 0.35) + note(lt, 660, 280, 0.7) + at(lt, 4.1, 480, 60, chip(0, 0, 'रात भर भजन', MC.yellow, 26)); }
  return g;
});
// A34 UP / Bihar / Maharashtra
const A34 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += F(F1, 150, FL + 45, 0.46, false, lt, 0, { armF: -100, armB: -100 }) + F(F2, 300, FL + 45, 0.46, false, lt, 1, { armF: -100, armB: -100 });
  g += at(lt, 0.4, 150, 100, chip(0, 0, 'उत्तर प्रदेश', MC.red, 22)) + at(lt, 3.0, 300, 170, chip(0, 0, 'बिहार', MC.green, 22)) + at(lt, 0.8, 225, 40, T(0, 0, '', 1));
  if (lt > 5.35) g += at(lt, 5.35, 700, 100, chip(0, 0, 'महाराष्ट्र', MC.saffron, 24)) + F(F3, 800, FL + 45, 0.46, true, lt, 2, { armF: -100, armB: -100 }) + at(lt, 5.5, 620, FL - 20, `<g>${F(PARV, 0, 0, 0.3, false, lt, 3)}${glow(0, -140, 60, 0.6)}</g>`) + petals(lt, 6, 12);
  return g;
});
// A35 elders tell the story
const A35 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + diya(480, FL + 60, 1.2, lt) + glow(480, FL - 20, 160, 0.3);
  g += seated(F1, 480, FL - 70, 0.52, false, { armF: -60 + sway(lt, 12, 3), armB: -30, eyeOpen: blink(lt) }, {}, MC.saffron);
  [[F2, 200, false], [F3, 330, false], [PARV, 650, true], [WOMAN, 780, true]].forEach(([o, x, fl]: any, i) => { g += seated(o, x, FL - 20, 0.36, fl, { armF: 8, armB: -6, eyeOpen: blink(lt + i) }, {}, MC.red); });
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'बड़ी औरतें सुनाती हैं कथा', MC.maroon, 24));
  return g;
});
// A36 Nepal
const A36 = mk((lt) => {
  let g = bgPlain('#fbd9a8', '#c9783a') + bunting(MC.red);
  g += at(lt, 0.3, 480, 150, chip(0, 0, 'नेपाल की तीज', MC.red, 28));
  const walkk = ease(prog(lt, 6.3, 9));
  [[F1, 200], [F2, 320], [F3, 440], [PARV, 560]].forEach(([o, x]: any, i) => {
    const bob = lt < 6.3 ? 10 * Math.abs(Math.sin(lt * 5 + i)) : 0;
    g += F(o, x + 160 * walkk, FL + 45 - bob, 0.46, false, lt, i, { armF: -70 + 40 * Math.sin(lt * 5 + i), armB: -70 - 40 * Math.sin(lt * 5 + i), legSwing: walk(lt, lt > 6.3 && walkk < 1, i) }, { dhoti: MC.red });
  });
  g += temple(820, FL + 40, 0.5) + (lt > 6.3 ? at(lt, 6.4, 820, 120, chip(0, 0, 'शिव मंदिर', MC.blue, 22)) : '') + petals(lt, 2, 14);
  return g;
});
// A37 friends pray together, echo of Parvati's friends
const A37 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + lingam(480, FL + 30, 0.8, 0.3);
  [[F1, 250], [F2, 360], [F3, 600], [WOMAN, 710]].forEach(([o, x]: any, i) => { g += F(o, x, FL + 45, 0.44, i > 1, lt, i, { armF: -100, armB: -100 }); });
  g += at(lt, 0.1, 480, 60, chip(0, 0, 'एक और प्यारी बात', MC.maroon, 24));
  if (lt > 1.4) g += at(lt, 1.4, 480, 140, chip(0, 0, 'सहेलियों के साथ पूजा', MC.red, 26)) + petals(lt, 5, 14);
  if (lt > 5.1) { const o = prog(lt, 5.1, 6); g += glow(480, 260, 280, 0.25 * o) + `<g opacity="${(0.4 * o).toFixed(2)}">${F(PARV, 340, FL + 20, 0.3, false, lt, 1)}${F(F1, 420, FL + 20, 0.3, false, lt, 2)}${F(F2, 540, FL + 20, 0.3, true, lt, 3)}${F(F3, 620, FL + 20, 0.3, true, lt, 4)}</g>` + at(lt, 5.3, 480, 200, chip(0, 0, 'जैसे पार्वती की सहेलियाँ', MC.pink, 22)); }
  return g;
});
// A38 not just fasting and make-up
const A38 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const o1 = 1 - prog(lt, 3.6, 4.2);
  if (o1 > 0) g += `<g opacity="${o1.toFixed(2)}">${thali(250, 300, 1.4, lt)}${[0, 1, 2].map((i) => `<circle cx="${620 + i * 12}" cy="${290}" r="${34 - i * 2}" fill="none" stroke="${MC.yellow}" stroke-width="7"/>`).join('')}${at(lt, 0.5, 480, 120, chip(0, 0, 'सिर्फ़ व्रत और श्रृंगार नहीं', MC.maroon, 28))}</g>`;
  if (lt > 4.1) g += glow(480, 260, 200 * prog(lt, 4.1, 5), 0.6) + `<path d="M300,${FL + 45} Q480,${FL - 20} 660,${FL + 45}Z" fill="#9a7a4a" ${S(4)}/>` + F(PARV, 480, FL - 5, 0.5, false, lt, 0, { armF: -100, armB: -100 }) + at(lt, 4.2, 480, 60, chip(0, 0, 'अपने मन पर अटल', MC.red, 28)) + at(lt, 4.6, 700, 180, heart(0, 0, 1.2));
  if (lt > 8.8) g += fade(prog(lt, 8.8, 9.5), F(F1, 230, FL + 45, 0.44, false, lt, 1, { armF: -40 }) + F(F2, 740, FL + 45, 0.44, true, lt, 2, { armF: -40 }) + F(F3, 130, FL + 45, 0.4, false, lt, 3)) + at(lt, 9.0, 480, 130, chip(0, 0, 'सहेलियों का भरोसा', MC.green, 24));
  return g;
});
// A39 lesson: desire + patience + friend
const A39 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 230, 0.6);
  g += lotus(480, FL - 10, 1.6, 0.6 + 0.4 * Math.sin(lt * 2) ** 2);
  g += at(lt, 0.3, 480, 170, heart(0, 0, 1.5, MC.pink)) + at(lt, 0.4, 480, 60, chip(0, 0, 'सच्ची चाह', MC.red, 28));
  g += F(PARV, 300, FL + 45, 0.46, false, lt, 0, { armF: -30 }) + F(F1, 660, FL + 45, 0.46, true, lt, 1, { armF: -30 });
  if (lt > 5.1) g += at(lt, 5.1, 300, 200, chip(0, 0, 'धैर्य', MC.blue, 28));
  if (lt > 6.4) g += at(lt, 6.4, 660, 200, chip(0, 0, 'सहेली का साथ', MC.green, 24)) + `<path d="M370,${FL - 80} Q480,${FL - 40} 590,${FL - 80}" fill="none" stroke="${MC.yellow}" stroke-width="8" stroke-linecap="round" stroke-dasharray="3 12"/>`;
  return g;
});
// A40 teaser: Parvati makes a boy
const A40 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#d8b878') + `<rect x="0" y="${FL + 50}" width="${W}" height="${H}" fill="#2f6fb5"/>` + door(800, FL + 20, 0.9);
  g += at(lt, 0.3, 480, 55, chip(0, 0, 'अगली कहानी', MC.red, 28));
  const arm = lt > 3.6 && lt < 6 ? -50 + 20 * Math.sin(lt * 8) : -30;
  g += F(PARV, 250, FL + 30, 0.5, false, lt, 0, { armF: arm, armB: -30, headTilt: 8 });
  g += at(lt, 3.6, 110, FL + 10, `<g><ellipse rx="40" ry="14" fill="#e2b84a" ${S(3)}/><ellipse rx="30" ry="8" fill="${MC.yellow}"/></g>`) + (lt > 3.6 ? at(lt, 3.9, 110, 340, chip(0, 0, 'हल्दी का उबटन', MC.yellow, 18)) : '');
  const boy = { ...MAN, skin: '#e8c24a', dhoti: MC.red, uttariya: MC.red };
  if (lt > 5.0) { const k = ease(prog(lt, 7.85, 9.6)); g += at(lt, 5.0, 400, FL + 30, '') + F(boy, lerp(430, 700, k), FL + 30, 0.32, false, lt, 0, { armF: lt > 9.6 ? -100 : 8, legSwing: walk(lt, k > 0 && k < 1) }); }
  return g;
});
// A41 Shiva arrives, the boy stops him; end card
const A41 = mk((lt) => {
  const boy = { ...MAN, skin: '#e8c24a', dhoti: MC.red, uttariya: MC.red };
  let g = bgPlain('#f7e2b0', '#d8b878') + door(780, FL + 20, 1.0);
  const k = ease(prog(lt, 0.3, 1.8));
  g += shivaFig(lerp(-60, 320, k), FL + 40, 0.5, false, lt, { legSwing: walk(lt, k < 1 && k > 0), armF: lt > 2 ? -50 : 8 });
  g += F(boy, 610, FL + 40, 0.32, true, lt, 0, { armF: lt > 1.5 ? -100 : 8, armB: lt > 1.5 ? -100 : -6 }) + `<line x1="565" y1="${FL + 40}" x2="565" y2="${FL - 110}" stroke="#8a5a2b" stroke-width="6" stroke-linecap="round"/>`;
  if (lt > 1.8) g += at(lt, 1.8, 480, 120, T(0, 0, '!', 110, MC.red));
  if (lt > 5.0) g += fade(prog(lt, 5.0, 5.6), `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".92"/>`) + at(lt, 5.2, 480, 190, chip(0, 0, 'अगला वीडियो', MC.yellow, 28)) + at(lt, 5.6, 480, 290, T(0, 0, 'गणेश चतुर्थी', 64, MC.yellow)) + (lt > 5.9 ? petals(lt, 8, 14) : '');
  return g;
});
// A42 comment question + Har Har Mahadev
const A42 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  if (lt < 6.5) {
    g += seated(F1, 280, FL - 20, 0.4, false, { armF: -70, armB: -50, eyeOpen: blink(lt) }, {}, MC.saffron) + diya(400, FL + 40, 1.2, lt);
    g += at(lt, 0.4, 640, 170, bubble(0, 0, 'आपके घर की कथा?', 340, 28));
    if (lt > 4.8) g += at(lt, 4.8, 700, 330, `<g><rect x="-80" y="-50" width="160" height="100" rx="26" fill="${MC.cream}" ${S(4)}/><path d="M-30,50 L-50,86 L10,50Z" fill="${MC.cream}" ${S(4)}/><circle cx="-36" cy="0" r="9" fill="${INK}"/><circle cx="0" cy="0" r="9" fill="${INK}"/><circle cx="36" cy="0" r="9" fill="${INK}"/></g>`);
  } else {
    g += shivaFig(480, FL + 40, 0.58, false, lt, { armF: -60 }) + at(lt, 6.6, 480, 70, T(0, 0, 'हर हर महादेव', 54, MC.red)) + petals(lt, 7, 30);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 12.5, A1], [12.5, 25.2, A2], [25.2, 33.6, A3], [33.6, 40.3, A4], [40.3, 51.05, A5], [51.05, 59.8, A6], [59.8, 67.6, A7], [67.6, 77.4, A8],
  [77.4, 91.2, A9], [91.2, 98.7, A10], [98.7, 111.9, A11], [111.9, 123.15, A12], [123.15, 133.5, A13], [133.5, 142.6, A14], [142.6, 152.3, A15],
  [152.3, 158.7, A16], [158.7, 167.2, A17], [167.2, 173.3, A18], [173.3, 183.2, A19], [183.2, 195.6, A20], [195.6, 202.1, A21], [202.1, 210.7, A22],
  [210.7, 219.9, A23], [219.9, 232.4, A24], [232.4, 243.7, A25], [243.7, 253.5, A26], [253.5, 262.4, A27], [262.4, 267.3, A28], [267.3, 280.8, A29],
  [280.8, 288.1, A30], [288.1, 296.4, A31], [296.4, 307.5, A32], [307.5, 313.95, A33], [313.95, 322.95, A34], [322.95, 328.2, A35], [328.2, 336.9, A36],
  [336.9, 344.9, A37], [344.9, 356.6, A38], [356.6, 365.35, A39], [365.35, 375.95, A40], [375.95, 385.15, A41], [385.15, 394.9, A42],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
