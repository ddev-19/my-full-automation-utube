// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, garland, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, parrots, chip, pop, xdefs, rnd, blink, sway,
  KRISH, ARJ, MUNI, QUEEN, MAN, WOMAN, book, frame, bgNight, bgPlain, bgWater, diya, bubble, bgForest,
} from './mb3';
import { RAM, SITA, LAX, KING3, JANAK } from './mb2';
import { baby } from './mb2';

type Fn = (lt: number, d: number, A: number) => string;
const mk = (fn: Fn, push = 0.035) => ({ t0, dur }: { t0: number; dur: number }) => {
  const f = useCurrentFrame();
  const lt = f / 30, d = dur / 30;
  return (
    <Stage dur={dur} push={push}>
      <g dangerouslySetInnerHTML={{ __html: defs() + xdefs() + fn(lt, d, t0 + lt) + frame() }} />
    </Stage>
  );
};
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (A: number, t: number, x: number, y: number, inner: string, s = 1) => (A > t ? `<g transform="translate(${x},${y}) scale(${pop(A, t) * s})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const card = (inner: string, w = 200, h = 170, bg = MC.cream) => `<rect x="${-w / 2}" y="${-h / 2}" width="${w}" height="${h}" rx="14" fill="${bg}" ${S(4)}/><rect x="${-w / 2 + 8}" y="${-h / 2 + 8}" width="${w - 16}" height="${h - 16}" rx="10" fill="none" stroke="${MC.red}" stroke-width="2" stroke-dasharray="3 7"/>${inner}`;
const E = (lt: number, o = 1) => ({ armF: 8, armB: -6, eyeOpen: blink(lt + o) });

// ---- cast ----
const BRAHMA = { skin: '#e9a56d', crown: 'king', beard: true, dhoti: MC.saffron, uttariya: MC.white };
const SOMA = { skin: '#5a2a6a', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: INK };
const VIKRAM = { ...KING3, dhoti: MC.red, uttariya: MC.yellow };
const DURGA = { female: true, skin: '#e0a06a', crown: 'king' };
const PARV = { female: true, skin: '#eab88a', crown: 'king' };
const SHIVA = { skin: '#cfe0f0', bun: true, beard: true, dhoti: MC.white, uttariya: MC.blue };
const POTTER = { ...MAN, skin: '#c98a5a', dhoti: '#b5651d', uttariya: MC.red };
const BOY = { ...MAN, skin: '#d9915a', dhoti: MC.yellow, uttariya: MC.red };
const CLAY = { skin: '#b5651d', dhoti: '#b5651d', uttariya: '#a05a1a' };
const SHAK = { skin: '#8a5a8a', crown: 'king', dhoti: '#5a2a6a', uttariya: INK };
const PANDIT = { ...MUNI, dhoti: MC.white, uttariya: MC.saffron };
const GRANNY = { female: true, skin: '#d9915a' };
const FARMER = { ...MAN, beard: true, dhoti: MC.white, uttariya: MC.yellow };

// ---- props ----
const gudi = (x: number, y: number, s: number, A: number, ph = { pole: [84.1, 85.4], cloth: [86.0, 86.8], neem: [88.2, 88.8], mango: [89.4, 90.0], flower: [90.6, 91.3], sugar: [91.8, 92.5], kalash: [94.5, 95.3] }) => {
  const p = (k: string) => prog(A, ph[k][0], ph[k][1]);
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  const h = 232 * ease(p('pole'));
  if (h > 1) g += `<line x1="0" y1="0" x2="0" y2="${-h}" stroke="#8a6a2b" stroke-width="10" stroke-linecap="round"/><line x1="0" y1="0" x2="0" y2="${-h}" stroke="${INK}" stroke-width="2" stroke-dasharray="2 38"/>`;
  const c = ease(p('cloth'));
  if (c > 0.02) { const w = 120 * c, sw = Math.sin(A * 4) * 8 * c; g += `<path d="M0,-216 C${w * .3},${-232 + sw} ${w * .6},${-200 - sw} ${w},${-214 + sw} L${w},${-168 + sw} C${w * .6},${-154 - sw} ${w * .3},${-186 + sw} 0,-170Z" fill="${MC.saffron}" ${S(3)}/><path d="M0,-216 C${w * .3},${-232 + sw} ${w * .6},${-200 - sw} ${w},${-214 + sw}" fill="none" stroke="${MC.yellow}" stroke-width="5"/>`; }
  const n = p('neem'); if (n > 0.02) { g += `<g transform="translate(-6,-150) scale(${ease(n)})">` + [-50, -25, 0, 25, 50].map((a) => `<ellipse cx="${-26 * Math.cos((a * Math.PI) / 180)}" cy="${26 * Math.sin((a * Math.PI) / 180)}" rx="22" ry="8" fill="${MC.green}" ${S(2)} transform="rotate(${a} ${-26 * Math.cos((a * Math.PI) / 180)} ${26 * Math.sin((a * Math.PI) / 180)})"/>`).join('') + `</g>`; }
  const m = p('mango'); if (m > 0.02) { g += `<g transform="translate(6,-150) scale(${ease(m)})">` + [-40, -15, 15, 40].map((a) => `<ellipse cx="${28 * Math.cos((a * Math.PI) / 180)}" cy="${28 * Math.sin((a * Math.PI) / 180)}" rx="24" ry="8" fill="${MC.leaf}" ${S(2)} transform="rotate(${a} ${28 * Math.cos((a * Math.PI) / 180)} ${28 * Math.sin((a * Math.PI) / 180)})"/>`).join('') + `<circle cx="22" cy="30" r="9" fill="${MC.yellow}" ${S(2)}/></g>`; }
  const f = p('flower'); if (f > 0.02) { const k = Math.ceil(9 * f); for (let i = 0; i < k; i++) { const u = i / 8; g += `<circle cx="${(44 * Math.sin(u * Math.PI)).toFixed(1)}" cy="${(-132 + 62 * u).toFixed(1)}" r="7" fill="${i % 2 ? MC.pink : MC.yellow}" ${S(1.5)}/>`; } }
  const sg = p('sugar'); if (sg > 0.02) { const k = Math.ceil(9 * sg); for (let i = 0; i < k; i++) { const u = i / 8; g += `<circle cx="${(-40 * Math.sin(u * Math.PI)).toFixed(1)}" cy="${(-62 + 56 * u).toFixed(1)}" r="8" fill="#fffaf0" ${S(1.5)}/>`; } }
  const k = ease(p('kalash')); if (k > 0.02) g += glow(0, -250, 70 * k, 0.5 * k) + `<g transform="translate(0,${-262 - (1 - k) * 90}) scale(1,-1)" opacity="${k}"><path d="M-24,0 Q-38,-26 -14,-42 L14,-42 Q38,-26 24,0Z" fill="#cfd6dd" ${S(3)}/><path d="M-26,-14 Q0,-6 26,-14" fill="none" ${S(2)}/></g>`;
  return g + `</g>`;
};
const house = (x: number, w = 300) => `<rect x="${x}" y="230" width="${w}" height="${FL + 10 - 230}" fill="${MC.yellow}" ${S(5)}/><path d="M${x - 20},230 L${x + w / 2},150 L${x + w + 20},230Z" fill="${MC.red}" ${S(5)}/><path d="M${x + w / 2 - 40},${FL + 10} L${x + w / 2 - 40},300 Q${x + w / 2},250 ${x + w / 2 + 40},300 L${x + w / 2 + 40},${FL + 10}Z" fill="${MC.maroon}" ${S(4)}/><rect x="${x + 24}" y="${260}" width="${60}" height="${60}" fill="${MC.cream}" ${S(3)}/><rect x="${x + w - 84}" y="260" width="60" height="60" fill="${MC.cream}" ${S(3)}/>`;
const bowl = (x: number, y: number, s: number, A: number) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90,-10 Q-90,60 0,66 Q90,60 90,-10Z" fill="${MC.saffron}" ${S(4)}/><ellipse cx="0" cy="-10" rx="90" ry="22" fill="#a9b552" ${S(3)}/>` + [[-40, -14], [-10, -6], [30, -12], [52, -8], [8, -18]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="5" fill="${['#fff', MC.red, '#7a4a22', MC.yellow, '#fff'][i]}" ${S(1.5)}/>`).join('') + `</g>`;
const P: Record<string, () => string> = {
  neem: () => `<path d="M-30,20 Q0,0 30,20" fill="none" stroke="${MC.green}" stroke-width="6"/>` + [[-16, -4], [0, -16], [16, -4], [-6, 8], [10, 10]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="9" fill="#fff" ${S(2)}/><circle cx="${a}" cy="${b}" r="3" fill="${MC.yellow}"/>`).join('') + `<ellipse cx="-34" cy="24" rx="16" ry="6" fill="${MC.green}" ${S(2)}/>`,
  jaggery: () => `<rect x="-34" y="-8" width="40" height="34" rx="8" fill="#b5651d" ${S(3)}/><rect x="-4" y="-26" width="38" height="34" rx="8" fill="#c97a2a" ${S(3)}/><rect x="6" y="10" width="30" height="24" rx="7" fill="#a85a18" ${S(3)}/>`,
  mango: () => `<path d="M0,-34 C32,-10 28,30 0,36 C-28,30 -32,-10 0,-34Z" fill="${MC.green}" ${S(3)}/><path d="M0,-34 q16,-14 28,-6 q-10,14 -28,6Z" fill="${MC.leaf}" ${S(2)}/>`,
  tamarind: () => `<path d="M-40,12 Q-20,-28 8,-8 Q30,2 40,-22" fill="none" stroke="#7a4a22" stroke-width="20" stroke-linecap="round"/><path d="M-40,12 Q-20,-28 8,-8 Q30,2 40,-22" fill="none" stroke="#a8693a" stroke-width="10" stroke-linecap="round"/>`,
  salt: () => `<path d="M-40,30 L-14,-20 L10,-6 L24,-26 L44,30Z" fill="#fffaf0" ${S(3)}/><path d="M-20,20 l8,-14 M8,22 l8,-20" ${S(2)}/>`,
  chilli: () => `<path d="M-34,-22 Q10,-34 22,8 Q26,28 42,32 Q8,44 4,10 Q-2,-12 -34,-22Z" fill="${MC.red}" ${S(3)}/><path d="M-34,-22 l-8,-8" stroke="${MC.green}" stroke-width="6"/>`,
};
const calendar = (day: string, sub = '', s = 1) => `<g transform="scale(${s})"><rect x="-90" y="-100" width="180" height="200" rx="14" fill="${MC.cream}" ${S(4)}/><rect x="-90" y="-100" width="180" height="50" rx="14" fill="${MC.red}" ${S(4)}/><circle cx="-50" cy="-100" r="7" fill="${INK}"/><circle cx="50" cy="-100" r="7" fill="${INK}"/>${T(0, 50, day, 100, MC.maroon)}${sub ? T(0, 86, sub, 30, INK, 'Hind') : ''}</g>`;
const trident = () => `<line x1="0" y1="60" x2="0" y2="-40" ${S(8)}/><path d="M-30,-20 Q-30,-56 0,-66 Q30,-56 30,-20 M0,-66 L0,-80" fill="none" ${S(6)}/>`;
const kalash = () => `<path d="M-40,40 Q-56,0 -26,-20 L26,-20 Q56,0 40,40Z" fill="${MC.saffron}" ${S(3)}/><rect x="-22" y="-34" width="44" height="16" fill="${MC.red}" ${S(2)}/>` + [-24, -8, 8, 24].map((x) => `<path d="M${x},-34 Q${x - 10},-60 ${x},-70 Q${x + 10},-60 ${x},-34Z" fill="${MC.green}" ${S(2)}/>`).join('') + `<ellipse cx="0" cy="-66" rx="18" ry="16" fill="#b5651d" ${S(2)}/>`;
const palm = (x: number, y: number, s: number, A: number) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-8,0 Q-14,-120 0,-220 L10,-220 Q0,-120 12,0Z" fill="#8a5a2b" ${S(4)}/>` + [-70, -35, 0, 35, 70].map((a) => `<path d="M5,-220 Q${60 * Math.sin(a / 57)},${-290 + Math.abs(a) * 0.6 + 4 * Math.sin(A * 2 + a)} ${110 * Math.sin(a / 57)},${-220 + Math.abs(a) * 1.2}" fill="none" stroke="${MC.green}" stroke-width="16" stroke-linecap="round"/>`).join('') + `</g>`;
const flagPole = (x: number, y: number, s: number, A: number, col = MC.saffron) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="0" y1="0" x2="0" y2="-90" ${S(4)}/><path d="M0,-90 Q${22 + 3 * Math.sin(A * 5)},-84 36,-78 Q${18 + 3 * Math.sin(A * 5)},-68 0,-62Z" fill="${col}" ${S(2)}/></g>`;
const dawnSky = () => `<rect width="960" height="540" fill="url(#warg)"/>`;
const floor = (c = '#c9a25e') => `<rect x="0" y="${FL + 10}" width="960" height="130" fill="${c}"/><rect x="0" y="${FL + 6}" width="960" height="5" fill="${INK}"/>`;
const arrow = (x1: number, y1: number, x2: number, y2: number, col = MC.red, o = 1) => `<g opacity="${o}"><path d="M${x1},${y1} L${x2},${y2}" stroke="${col}" stroke-width="6" stroke-linecap="round"/><circle cx="${x2}" cy="${y2}" r="9" fill="${col}"/></g>`;

// ---------------- scenes ----------------
// 1 void
const N1 = mk((lt, d, A) => {
  let g = `<rect width="960" height="540" fill="#0b0816"/>` + glow(480, 270, 90 + 12 * Math.sin(lt * 1.3), 0.12 + 0.05 * Math.sin(lt * 1.3));
  if (A > 7.4) for (let i = 0; i < 3; i++) { const r = ((A - 7.4) * 90 + i * 70) % 210; g += `<circle cx="480" cy="270" r="${r}" fill="none" stroke="#cfc3a0" stroke-width="2" opacity="${(0.4 * (1 - r / 210)).toFixed(2)}"/>`; }
  if (A > 9.2) g += glow(480, 270, 60 * prog(A, 9.2, 9.7), 0.6);
  return g;
}, 0.05);
// 2 Brahma opens his eyes
const N2 = mk((lt, d, A) => {
  let g = bgNight(lt);
  const k = ease(prog(A, 10.4, 13));
  g += glow(480, 250, 80 + 260 * k, 0.8 * k);
  g += fade(prog(A, 10.4, 11.2), lotus(480, 408, 0.9) + seated(BRAHMA, 480, 318, 0.5, false, { armF: 8, armB: -6, eyeOpen: A < 12 ? 0.1 : lerp(0.1, 1, prog(A, 12, 13)) }, {}, MC.pink));
  if (A > 15.4) { g += at(A, 15.6, 220, 190, `<circle r="46" fill="#2f6fb5" ${S(4)}/><path d="M-30,-14 q16,-14 30,0 q-6,18 -22,18z M8,8 q18,-6 24,12 q-16,10 -26,-4z" fill="${MC.green}" ${S(2)}/>`); g += at(A, 16.2, 740, 190, sunFace(0, 0, 40)); g += at(A, 16.8, 480, 70, moon(0, 0, 26, 0.3)); g += petals(lt, 5, 14); }
  return g;
});
// 3 the first day, new year
const N3 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 80, 36);
  g += at(A, 18.2, 260, 230, moon(0, 0, 54, 0.12)) + at(A, 21.1, 260, 330, chip(0, 0, 'पहली तिथि', MC.red, 26));
  g += at(A, 22.0, 650, 230, calendar('१', 'चैत्र', 1));
  if (A > 24.4) { g += fig(WOMAN, 500, FL + 50, 0.34, false, { armF: -150 + sway(lt, 10, 5), armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 880, FL + 50, 0.34, true, { armF: -150 + sway(lt, 10, 5), armB: -6, eyeOpen: blink(lt + 1) }); g += petals(lt, 4, 26); }
  return g;
});
// 4 one day, three names
const N4 = mk((lt, d, A) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  const cs: [number, number, string, () => string, string][] = [[220, 28.9, 'गुड़ी पड़वा', () => gudi(0, 105, 0.66, 999), MC.red], [480, 30.5, 'उगादि', () => bowl(0, -4, 0.8, A), MC.green], [740, 32.9, 'नवरात्रि', () => `<g transform="scale(1.5) translate(0,10)">${kalash()}</g>`, MC.saffron]];
  cs.forEach(([x, t0, name, ic, col]) => { g += at(A, t0, x, 270, card(ic(), 210, 230)) + at(A, t0 + 0.4, x, 410, chip(0, 0, name, col, 24)); });
  if (A > 36.7) { const k = prog(A, 36.7, 37.6); g += glow(480, 100, 150 * k, 0.6) + sunFace(480, 100, 40 * pop(A, 36.7)); [220, 480, 740].forEach((x) => { g += `<path d="M${x},150 Q${(x + 480) / 2},110 480,140" fill="none" stroke="${MC.red}" stroke-width="4" stroke-dasharray="6 8" opacity="${k}"/>`; }); }
  return g;
});
// 5 the date
const N5 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 60, 26);
  g += at(A, 40.6, A > 44.3 ? 300 : 480, 230, calendar('७', 'अप्रैल २०२७', 1.2));
  g += at(A, 43.3, A > 44.3 ? 300 : 480, 410, chip(0, 0, 'बुधवार', MC.red, 28));
  if (A > 44.4) g += at(A, 44.6, 660, 230, `<g opacity=".8">${calendar('८', 'अप्रैल', 1.0)}</g>`) + at(A, 45.4, 660, 90, T(0, 0, '?', 70, MC.red, 'Hind'));
  if (A > 47.5) g += at(A, 47.6, 480, 460, book(0, 0, 0.5, 0.3)) + at(A, 48.4, 560, 440, `<path d="M0,0 l10,12 l22,-26" fill="none" stroke="${MC.green}" stroke-width="9" stroke-linecap="round"/>`);
  return g;
});
// 6 Brahma creates
const N6 = mk((lt, d, A) => {
  let g = bgNight(lt, 'warg');
  g += glow(480, 250, 220, 0.5) + lotus(480, 418, 0.9) + seated(BRAHMA, 480, 330, 0.5, false, { armF: -70 + sway(lt, 8, 2), armB: 10, eyeOpen: blink(lt) }, {}, MC.pink);
  g += at(A, 53.7, 230, 160, `<circle r="52" fill="#2f6fb5" ${S(4)}/><path d="M-30,-14 q16,-14 30,0 q-6,18 -22,18z M8,8 q18,-6 24,12 q-16,10 -26,-4z" fill="${MC.green}" ${S(2)}/>`);
  g += at(A, 58.0, 760, 150, card(`${book(0, 0, 0.5, 0)}`, 190, 150)) + at(A, 58.4, 760, 260, chip(0, 0, 'हेमाद्रि', MC.red, 24));
  g += at(A, 61.2, 740, 380, calendar('१', '', 0.55)) + at(A, 61.6, 220, 330, moon(0, 0, 36, 0.12));
  return g;
});
// 7 a belief that joins crores
const N7 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + glow(480, 140, 150, 0.5) + at(A, 64.6, 480, 140, calendar('१', '', 0.62));
  g += at(A, 68.4, 480, 290, chip(0, 0, 'मान्यता', MC.saffron, 28));
  const ppl = [MAN, WOMAN, FARMER, GRANNY, BOY, { ...WOMAN, skin: '#f0c28e' }, { ...MAN, skin: '#c98a5a' }];
  ppl.forEach((p, i) => { const t0 = 71.9 + i * 0.3, x = 110 + i * 123; g += fade(prog(A, t0, t0 + 0.4), fig(p, x, FL + 50, 0.3, i > 3, { armF: -120 + sway(lt, 8, 4 + i), armB: -6, eyeOpen: blink(lt + i) })); if (A > t0) g += `<path d="M480,190 Q${(x + 480) / 2},${300} ${x},${FL - 120}" fill="none" stroke="${MC.yellow}" stroke-width="3" stroke-dasharray="5 7" opacity="${prog(A, t0, t0 + 0.6)}"/>`; });
  return g;
});
// 8-10 the gudi
const gudiScene = (x0: number, s: number, withHouse: boolean) => (lt: number, d: number, A: number) => {
  let g = bgPlain('#f7e2b0');
  if (withHouse) g += house(150, 330);
  g += gudi(x0, FL + 10, s, A);
  return g;
};
const N8 = mk((lt, d, A) => {
  let g = gudiScene(600, 1.15, true)(lt, d, A);
  g += at(A, 76.9, 330, 90, chip(0, 0, 'महाराष्ट्र', MC.red, 28));
  if (A > 79.2) { const up = A > 84.1 && A < 86; g += fade(prog(A, 79.2, 79.7), fig(WOMAN, 740, FL + 50, 0.36, true, { armF: up ? -160 : 8, armB: -6, eyeOpen: blink(lt) })) + fade(prog(A, 79.5, 80), fig(MAN, 820, FL + 50, 0.36, true, { armF: up ? -150 : 8, armB: -6, eyeOpen: blink(lt + 1) })); }
  return g;
});
const N9 = mk((lt, d, A) => { let g = gudiScene(480, 1.5, false)(lt, d, A); if (A > 91.8) g += petals(lt, 9, 12); return g; });
const N10 = mk((lt, d, A) => {
  let g = bgPlain('#ffd59a', MC.saffron) + glow(480, 190, 200, 0.5) + gudi(480, FL + 30, 1.5, A);
  g += fig(MAN, 250, FL + 50, 0.38, false, { armF: -150 + sway(lt, 10, 5), armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 720, FL + 50, 0.38, true, { armF: -150 + sway(lt, 10, 5), armB: -6, eyeOpen: blink(lt + 1) });
  g += at(A, 99.1, 480, 80, chip(0, 0, 'विजय की निशानी', MC.red, 28));
  if (A > 99.5) g += petals(lt, 8, 20);
  return g;
});
// 11 whose victory?
const N11 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + at(A, 102.3, 480, 200, `<g>${gudi(0, 110, 0.7, 999)}</g>`);
  g += at(A, 102.4, 730, 120, chip(0, 0, 'किसकी विजय?', MC.red, 30));
  g += at(A, 103.7, 200, 330, card(A > 106.2 ? `<g transform="translate(0,70)">${fig(POTTER, 0, 0, 0.3, false, E(lt))}</g>` : T(0, 24, '?', 90, MC.red, 'Hind'), 210, 230));
  g += at(A, 103.9, 760, 330, card(T(0, 24, '?', 90, MC.red, 'Hind'), 210, 230));
  if (A > 106.3) g += at(A, 106.4, 200, 470, chip(0, 0, 'शालिवाहन', MC.green, 26));
  return g;
});
// 12 clay soldiers
const N12 = mk((lt, d, A) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + at(A, 111.2, 480, 70, chip(0, 0, 'लोक कथा', MC.green, 28));
  g += fig(BOY, 150, FL + 50, 0.4, false, { armF: A > 116 ? -120 : 20 + sway(lt, 12, 6), armB: -6, eyeOpen: blink(lt) });
  const alive = A > 116.0;
  const march = Math.max(0, A - 116.7) * 55;
  for (let i = 0; i < 5; i++) { const t0 = 112.6 + i * 0.5; if (A > t0) { const x = 330 + i * 70 + march; g += fade(prog(A, t0, t0 + 0.4), fig(CLAY, x, FL + 50, 0.3, false, alive ? { armF: -60, armB: 40, legSwing: walk(lt, march > 0 && x < 900, i), eyeOpen: 1 } : { armF: 8, armB: -6, eyeOpen: 0.1 })); } }
  if (alive) g += glow(460 + march, 300, 150 * pop(A, 116, 0.5), 0.5 * (1 - prog(A, 116.8, 118)));
  if (A > 117.2) for (let i = 0; i < 3; i++) { const x = 900 + Math.max(0, A - 118.4) * 130 + i * 50; g += fig(SHAK, x, FL + 50, 0.3, true, { armF: -60, armB: 30, legSwing: walk(lt, true, i), eyeOpen: 1 }); }
  return g;
});
// 13 Shaka era
const N13 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 70, 30);
  g += at(A, 121.0, 330, 270, card(T(0, -4, 'शक संवत', 44, MC.maroon) + T(0, 70, 'सन ७८', 56, MC.red), 330, 230));
  g += fig(CLAY, 700, FL + 50, 0.4, false, { armF: -150 + sway(lt, 8, 5), armB: -6 }) + fig(CLAY, 800, FL + 50, 0.36, true, { armF: -60, armB: 20 });
  return g;
});
// 14 Rama returns
const N14 = mk((lt, d, A) => {
  let g = dawnSky() + sunFace(480, 110, 50) + floor('#c9a25e') + palace(790, FL + 10, 0.55);
  g += at(A, 126.4, 200, 70, chip(0, 0, 'अयोध्या', MC.red, 28));
  const x = lerp(-60, 430, ease(prog(A, 126.3, 133)));
  const w = A < 133;
  g += fig(RAM, x, FL + 50, 0.42, false, { armF: 8, armB: -6, legSwing: walk(lt, w, 0), eyeOpen: blink(lt) }, { garland: true }) + fig(SITA, x - 85, FL + 50, 0.4, false, { armF: 8, armB: -6, legSwing: walk(lt, w, 1) }) + fig(LAX, x - 170, FL + 50, 0.4, false, { armF: 8, armB: -6, legSwing: walk(lt, w, 2) });
  [[133.8, 560], [134.5, 640], [135.2, 590, 1], [135.9, 520]].forEach(([t0, fx], i) => { g += at(A, t0, fx, FL + 8, flagPole(0, 0, 0.9, A + i, i % 2 ? MC.red : MC.saffron)); });
  [[133.6, 90], [134.3, 170], [135.0, 250]].forEach(([t0, fx], i) => { g += at(A, t0, fx, FL + 8, flagPole(0, 0, 0.7, A + i)); });
  if (A > 134) g += petals(lt, 12, 14);
  return g;
});
// 15 both live in faith
const N15 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0');
  const tilt = A > 139.6 ? 0 : 3 * Math.sin(lt * 2);
  g += `<g transform="translate(480,130) rotate(${tilt})"><path d="M-250,0 L250,0" stroke="${MC.maroon}" stroke-width="10" stroke-linecap="round"/><path d="M-250,0 L-290,90 L-210,90Z M250,0 L210,90 L290,90Z" fill="${MC.cream}" ${S(3)}/><circle r="14" fill="${MC.yellow}" ${S(3)}/></g><path d="M480,130 L480,400" stroke="${MC.maroon}" stroke-width="10"/>`;
  g += at(A, 137.3, 240, 270, card(`<g transform="translate(0,70)">${fig(POTTER, 0, 0, 0.3, false, E(lt))}</g>`, 200, 210)) + at(A, 137.9, 720, 270, card(`<g transform="translate(0,70)">${fig(RAM, 0, 0, 0.3, false, E(lt, 2))}</g>`, 200, 210));
  if (A > 139.7) g += glow(240, 270, 130, 0.4) + glow(720, 270, 130, 0.4);
  g += at(A, 140.0, 480, 450, chip(0, 0, 'दोनों बराबर', MC.green, 28));
  return g;
});
// 16 the south: Ugadi
const N16 = mk((lt, d, A) => {
  let g = dawnSky() + sunFace(480, 110, 52) + floor('#d9b56e') + palm(110, FL + 20, 0.9, lt) + palm(850, FL + 20, 0.8, lt + 1) + palm(250, FL + 30, 0.6, lt + 2);
  g += at(A, 143.3, 480, 60, chip(0, 0, 'दक्षिण', MC.red, 26));
  g += at(A, 145.5, 480, 290, `<rect x="-200" y="-44" width="400" height="86" rx="22" fill="${MC.cream}" ${S(5)}/>` + T(0, 20, 'उगादि', 64, MC.maroon));
  g += at(A, 147.6, 270, 380, chip(0, 0, 'आंध्र', MC.green, 22)) + at(A, 148.0, 480, 380, chip(0, 0, 'तेलंगाना', MC.green, 22)) + at(A, 148.4, 700, 380, chip(0, 0, 'कर्नाटक', MC.green, 22));
  if (A > 150.4) g += at(A, 150.5, 480, 450, chip(0, 0, 'युग + आदि', MC.red, 28));
  return g;
});
// 17 Matsya: demon hides Vedas
const sea = (A: number, lvl = 300) => { let g = `<rect x="0" y="${lvl}" width="960" height="300" fill="#2f6fb5" opacity=".82"/>`; for (let i = 0; i < 8; i++) g += `<path d="M${-40 + ((i * 140 + A * 20) % 1040)},${lvl + 20 + i * 24} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`; return g; };
const N17 = mk((lt, d, A) => {
  let g = dawnSky() + sunFace(200, 110, 40) + `<rect x="0" y="300" width="960" height="240" fill="#2f6fb5"/>`;
  g += at(A, 155.2, 480, 70, chip(0, 0, 'मत्स्य अवतार', MC.blue, 28));
  const bx = lerp(520, 730, ease(prog(A, 159.4, 162))), by = lerp(330, 470, ease(prog(A, 161.3, 164.3)));
  if (A > 159.3) g += fade(prog(A, 159.3, 159.8), fig(SOMA, 640, 420, 0.4, true, { armF: -40, armB: 10, legSwing: walk(lt, A < 162, 0), eyeOpen: 1 }));
  if (A > 159.3) g += book(bx - 20, by, 0.38, 0.5);
  g += sea(A, 300);
  g += at(A, 159.5, 640, 150, chip(0, 0, 'सोमकासुर', '#5a2a6a', 26));
  if (A > 161.6) g += fade(prog(A, 161.6, 162.4), `<text x="480" y="500" text-anchor="middle" font-family="NSB" font-weight="800" font-size="1" fill="none"/>`) + at(A, 162.5, 330, 400, `<g>${book(0, 0, 0.3, 0)}<path d="M-40,40 q40,20 80,0" fill="none" stroke="#fff" stroke-width="3"/></g>`, 0.01);
  return g;
});
// 18 Vishnu becomes a fish
const N18 = mk((lt, d, A) => {
  let g = dawnSky() + `<rect x="0" y="300" width="960" height="240" fill="#2f6fb5"/>`;
  const f = ease(prog(A, 166.0, 166.8));
  const fx = lerp(220, 640, ease(prog(A, 167.4, 170.2)));
  if (A < 166.4) g += fig(KRISH, 220, 420, 0.42, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + glow(220, 300, 70 * prog(A, 165.8, 166.4), 0.6);
  else g += glow(fx, 330, 120, 0.5) + `<g transform="translate(${fx},${360 + 8 * Math.sin(lt * 3)}) scale(${0.4 + 1.6 * f})">${fish(0, 0, 1, 0, MC.blue)}</g>`;
  if (A > 167.4) g += book(fx, 280, 0.4, 0.5);
  g += sea(A, 340);
  g += seated(BRAHMA, 800, 270, 0.4, true, { armF: A > 170 ? -60 : 8, armB: -6, eyeOpen: blink(lt) }, {}, MC.pink);
  g += at(A, 165.6, 220, 90, chip(0, 0, 'विष्णु जी', MC.blue, 26));
  return g;
});
// 19 Vedas returned, a fresh beginning
const N19 = mk((lt, d, A) => {
  let g = dawnSky() + floor('#e7c98a');
  const k = ease(prog(A, 171.2, 176));
  g += glow(480, 250, 120 + 200 * k, 0.6) + glow(780, 150, 90, 0.3) + sunFace(780, lerp(260, 120, k), 50);
  g += lotus(480, 418, 0.8) + seated(BRAHMA, 480, 330, 0.5, false, { armF: -60 + sway(lt, 6, 2), armB: 10, eyeOpen: blink(lt) }, {}, MC.pink) + book(660, 330, 0.5, 0.6);
  g += at(A, 172.0, 480, 50, chip(0, 0, 'नया आरंभ', MC.green, 28));
  if (A > 175) g += at(A, 175.1, 220, 470, chip(0, 0, 'दक्षिण की कथा', MC.red, 22)) + petals(lt, 6, 18);
  return g;
});
// 20 pachadi
const N20 = mk((lt, d, A) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 250, 220, 0.4);
  g += at(A, 179.4, 480, 270, bowl(0, 0, 1.9, A)) + at(A, 180.6, 480, 90, chip(0, 0, 'उगादि पचड़ी', MC.green, 30));
  if (A > 183.8) for (let i = 0; i < 6; i++) { const t0 = 183.9 + i * 0.35; g += at(A, t0, 150 + i * 132, 460, `<circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '·', 36, MC.red)}`, 0.8); }
  return g;
});
// 21 six tastes
const N21 = mk((lt, d, A) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + `<g transform="translate(480,250)">${bowl(0, 0, 1.0, A)}</g>`;
  const it: [string, number, number, number, string][] = [['neem', 186.3, 260, 150, MC.green], ['jaggery', 187.8, 480, 100, '#b5651d'], ['mango', 189.4, 700, 150, MC.leaf], ['tamarind', 191.4, 250, 340, '#7a4a22'], ['salt', 193.2, 710, 340, MC.cream], ['chilli', 194.2, 480, 400, MC.red]];
  it.forEach(([k, t0, x, y, c]) => { g += at(A, t0, x, y, `<circle r="64" fill="${MC.cream}" ${S(4)}/><circle r="56" fill="none" stroke="${c}" stroke-width="2.5" stroke-dasharray="3 6"/><g transform="scale(1.1)">${P[k]()}</g>`); });
  return g;
});
// 22 not everything is sweet
const N22 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + at(A, 196.2, 480, 150, calendar('१', 'नया साल', 0.8));
  g += at(A, 196.6, 480, 400, bowl(0, 0, 0.9, A));
  g += at(A, 197.6, 250, 330, `<circle r="60" fill="${MC.cream}" ${S(4)}/><g transform="scale(1.1)">${P.jaggery()}</g>`) + at(A, 199.6, 710, 330, `<circle r="60" fill="${MC.cream}" ${S(4)}/><g transform="scale(1.1)">${P.neem()}</g>`);
  return g;
});
// 23 emotions
const N23 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0');
  const em: [number, number, string][] = [[202.3, 160, `${sunFace(0, 0, 38)}`], [203.4, 360, `${cloud(0, -10, 0.5, '#b9c7dd')}${[-20, 0, 20].map((x) => `<path d="M${x},20 l-4,18" stroke="${MC.blue}" stroke-width="4" stroke-linecap="round"/>`).join('')}`], [204.7, 560, `${fire(0, 30, 0.7, A)}`], [205.6, 760, `<path d="M0,-44 L10,-14 L40,-22 L20,2 L44,22 L12,20 L6,48 L-8,22 L-40,30 L-22,6 L-44,-16 L-10,-14Z" fill="${MC.yellow}" ${S(3)}/>${T(0, 12, '!', 38, MC.red, 'Hind')}`]];
  em.forEach(([t0, x, ic]) => { g += at(A, t0, x, 150, `<circle r="66" fill="${MC.cream}" ${S(4)}/>${ic}`); });
  g += seated(MAN, 480, FL - 50, 0.4, false, { armF: A > 206.7 ? -60 : 8, armB: -6, eyeOpen: blink(lt), headTilt: A > 206.7 ? 0 : 6 }, {}, MC.saffron);
  if (A > 206.7) { g += glow(480, 300, 200, 0.4); [160, 360, 560, 760].forEach((x) => { g += `<path d="M${x},220 Q${(x + 480) / 2},300 480,300" fill="none" stroke="${MC.yellow}" stroke-width="4" stroke-dasharray="6 8" opacity="${prog(A, 206.7, 207.5)}"/>`; }); g += at(A, 207.4, 730, 400, chip(0, 0, 'सब अपनाओ', MC.green, 26)); }
  return g;
});
// 24 neem & jaggery
const N24 = mk((lt, d, A) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(A, 210.7, 250, 250, `<circle r="100" fill="${MC.cream}" ${S(4)}/><g transform="scale(2)">${P.neem()}</g>`) + at(A, 211.3, 710, 250, `<circle r="100" fill="${MC.cream}" ${S(4)}/><g transform="scale(2)">${P.jaggery()}</g>`) + at(A, 211.8, 480, 250, T(0, 20, '+', 80, MC.red, 'Hind'));
  g += at(A, 211.9, 480, 440, chip(0, 0, 'बेवु-बेल्ला', MC.green, 28));
  if (A > 214.9) g += at(A, 215.0, 480, 440, `<g></g>`) + at(A, 215.1, 480, 90, chip(0, 0, 'महाराष्ट्र में भी', MC.red, 26)) + petals(lt, 5, 8);
  return g;
});
// 25 spring
const mangoTree = (x: number, y: number, s: number, A: number, leaf: number, bloom: number) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,0 C-10,-80 -20,-140 -6,-200 L14,-200 C10,-140 24,-80 18,0Z" fill="${MC.maroon}" ${S(4)}/>` + [[-80, -230, 70], [0, -270, 80], [80, -230, 70], [-30, -210, 70], [40, -200, 60]].map(([a, b, r], i) => `<ellipse cx="${a}" cy="${b}" rx="${r}" ry="${r * 0.7}" fill="${leaf > 0.5 ? (i % 2 ? MC.leaf : MC.green) : '#8a9a5a'}" ${S(3)}/>`).join('') + (bloom > 0 ? [[-90, -240], [-30, -290], [30, -280], [90, -240], [0, -230], [-60, -200], [60, -200]].map(([a, b], i) => `<circle cx="${a}" cy="${b}" r="${6 * bloom}" fill="${i % 2 ? MC.yellow : '#fff'}" ${S(1.5)}/>`).join('') : '') + `</g>`;
const N25 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0', '#b9cf7a') + sunFace(790, 90, 40);
  const cx = lerp(300, -220, ease(prog(A, 222.0, 224.0)));
  g += `<g opacity="${1 - prog(A, 223, 224)}">${cloud(cx, 110, 1.0, '#b9c7dd')}${[-30, 0, 30].map((x) => `<path d="M${cx + x},150 l-4,22 M${cx + x + 12},160 l-3,18" stroke="${MC.blue}" stroke-width="4"/>`).join('')}</g>`;
  g += at(A, 219.2, 480, 60, chip(0, 0, 'वसंत', MC.green, 28));
  g += mangoTree(480, FL + 20, 1.1, A, prog(A, 224.1, 225.5), pop(A, 225.8) > 0.01 ? Math.min(1, pop(A, 225.8)) : 0);
  if (A > 226.3) g += bird(720, 200 + 10 * Math.sin(lt * 3), 0.6, Math.sin(lt * 9)) + bird(240, 240, 0.5, Math.sin(lt * 8));
  return g;
});
// 26 rabi crop, nature's new year
const N26 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0', '#d8b64a') + sunFace(820, 100, 44);
  for (let r = 0; r < 3; r++) for (let i = 0; i < 28; i++) { const x = 20 + i * 35 + r * 12, y = FL + 10 + r * 34; g += `<path d="M${x},${y} q${3 * Math.sin(lt * 2 + i)},-40 ${6 * Math.sin(lt * 2 + i)},-70" stroke="#c99a1e" stroke-width="4" fill="none"/><ellipse cx="${x + 6 * Math.sin(lt * 2 + i)}" cy="${y - 74}" rx="5" ry="12" fill="${MC.yellow}" ${S(1.5)}/>`; }
  g += at(A, 228.0, 480, 60, chip(0, 0, 'रबी की फ़सल', MC.saffron, 26));
  g += fig(FARMER, 300, FL + 50, 0.4, false, { armF: A > 230 ? -60 + sway(lt, 14, 4) : 8, armB: -6, eyeOpen: blink(lt) });
  if (A > 234.5) g += at(A, 234.6, 700, 170, chip(0, 0, 'प्रकृति का नया साल', MC.green, 26)) + glow(700, 250, 150 * prog(A, 234.6, 235.5), 0.4) + petals(lt, 3, 14);
  return g;
});
// 27 morning in Maharashtra
const N27 = mk((lt, d, A) => {
  const k = ease(prog(A, 237.5, 241));
  let g = dawnSky() + glow(480, lerp(420, 140, k), 220, 0.7) + sunFace(480, lerp(420, 140, k), 54) + floor('#e7c98a');
  g += gudi(790, FL + 10, 1.1, 999) + fig(MAN, 690, FL + 50, 0.4, true, { armF: A > 241.8 ? -150 : 8, armB: -6, eyeOpen: blink(lt) });
  const rg = ease(prog(A, 242.0, 246));
  g += `<g transform="translate(300,${FL + 60}) scale(1,0.45)">` + [90, 66, 44, 22].map((r, i) => `<circle r="${r * rg}" fill="${[MC.pink, MC.yellow, MC.red, '#fff'][i]}" ${S(2)}/>`).join('') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<ellipse cx="${100 * rg * Math.cos(i * 0.785)}" cy="${100 * rg * Math.sin(i * 0.785)}" rx="${12 * rg}" ry="${12 * rg}" fill="${MC.saffron}" ${S(1.5)}/>`).join('') + `</g>`;
  g += fig(WOMAN, 180, FL + 20, 0.38, false, { armF: 40, armB: 30, headTilt: 14, eyeOpen: blink(lt) });
  g += at(A, 244.2, 470, 440, `<circle r="40" fill="#e8b84a" ${S(3)}/><circle cx="-12" cy="-8" r="3"/><circle cx="12" cy="6" r="3"/><circle cx="4" cy="-16" r="3"/>`, 1) + at(A, 245.6, 560, 450, `<path d="M-40,0 Q0,40 40,0Z" fill="${MC.pink}" ${S(3)}/><ellipse cy="0" rx="40" ry="10" fill="#ffe0a8" ${S(2)}/>`);
  return g;
});
// 28 oil bath, new clothes, toran
const N28 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0');
  const nc = A > 250.4;
  g += fig(nc ? { ...MAN, dhoti: MC.red, uttariya: MC.yellow } : MAN, 250, FL + 50, 0.42, false, { armF: A < 250.2 ? -130 : 8, armB: -6, eyeOpen: blink(lt) });
  if (A < 250.2 && A > 248) g += `<g transform="translate(250,${FL - 150})"><path d="M-30,0 Q-40,30 -20,50 L20,50 Q40,30 30,0Z" fill="${MC.saffron}" ${S(3)}/>` + [-12, 0, 12].map((x, i) => `<path d="M${x},50 l0,${60 + 20 * ((lt * 3 + i) % 1)}" stroke="#d6a82a" stroke-width="4" opacity=".8"/>`).join('') + `</g>`;
  if (A > 250.2 && A < 251.4) g += glow(250, 330, 120 * (1 - prog(A, 250.2, 251.4)) + 20, 0.7);
  g += at(A, 250.6, 480, 130, `<g><rect x="-34" y="-30" width="68" height="60" rx="8" fill="${MC.red}" ${S(3)}/><rect x="-34" y="-30" width="68" height="14" fill="${MC.yellow}"/></g>`);
  // door with toran
  g += `<path d="M600,${FL + 10} L600,200 Q700,100 800,200 L800,${FL + 10}Z" fill="${MC.maroon}" ${S(5)}/><path d="M590,${FL + 10} L590,196 Q700,80 810,196 L810,${FL + 10}" fill="none" stroke="${MC.red}" stroke-width="6"/>`;
  const tk = prog(A, 252.4, 254.4);
  for (let i = 0; i < Math.ceil(9 * tk); i++) { const x = 612 + i * 22, y = 190 + 26 * Math.sin((i / 8) * Math.PI); g += `<path d="M${x},${y} q-8,26 0,46 q8,-20 0,-46Z" fill="${MC.leaf}" ${S(2)}/>`; }
  return g;
});
// 29 panchang shravan
const N29 = mk((lt, d, A) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + at(A, 256.2, 480, 60, chip(0, 0, 'पंचांग श्रवण', MC.red, 28));
  g += seated(PANDIT, 250, FL - 40, 0.42, false, { armF: -50 + sway(lt, 8, 3), armB: 10, eyeOpen: blink(lt), headTilt: 4 }, {}, MC.saffron) + book(350, FL - 90, 0.42, 0.4);
  [[560, MAN], [660, WOMAN], [760, GRANNY], [850, BOY]].forEach(([x, o], i) => { g += seated(o, x, FL - 20, 0.3, true, { armF: 8, armB: -6, eyeOpen: blink(lt + i), headTilt: 6 * Math.sin(lt + i) }, {}, MC.yellow); });
  g += at(A, 262.0, 330, 170, `<circle r="40" fill="${MC.cream}" ${S(3)}/>${diya(0, 22, 0.8, lt)}`) + at(A, 263.2, 480, 150, `<circle r="40" fill="${MC.cream}" ${S(3)}/><g transform="scale(.6)">${cloud(0, 0, 0.7, '#b9c7dd')}</g>`) + at(A, 264.4, 630, 170, `<circle r="40" fill="${MC.cream}" ${S(3)}/>${sunFace(0, 0, 22)}`);
  return g;
});
// 30 Vikramaditya
const N30 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + palace(740, FL + 10, 0.7) + glow(380, 230, 180, 0.4);
  g += at(A, 266.5, 480, 60, chip(0, 0, 'उत्तर भारत', MC.green, 26));
  g += fig(VIKRAM, 400, FL + 50, 0.5, false, { armF: A > 270.8 ? -60 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(A, 269.6, 220, 240, card(T(0, 0, 'विक्रम', 44, MC.maroon) + T(0, 54, 'संवत', 44, MC.red), 210, 170));
  return g;
});
// 31 57 BCE → 2084
const N31 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 70, 28);
  g += fig(VIKRAM, 150, FL + 50, 0.42, false, { armF: -70 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  g += at(A, 274.9, 400, 260, card(T(0, 14, 'ई.पू. ५७', 52, MC.maroon), 250, 150));
  if (A > 277.4) g += arrow(540, 260, 640, 260, MC.red, prog(A, 277.4, 278)) + at(A, 277.6, 780, 260, card(T(0, 24, '२०८४', 78, MC.red), 270, 170), 1);
  return g;
});
// 32 Rajasthan, Gujarat, North
const N32 = mk((lt, d, A) => {
  const night = prog(A, 285.9, 287);
  let g = bgPlain('#f7e2b0') + `<rect width="960" height="540" fill="#2a1840" opacity="${(0.85 * night).toFixed(2)}"/>`;
  g += palace(220, FL + 10, 0.65) + temple(700, FL + 10, 0.6);
  g += at(A, 281.0, 220, 60, chip(0, 0, 'राजस्थान', MC.red, 26)) + at(A, 281.8, 700, 60, chip(0, 0, 'गुजरात', MC.green, 26));
  if (A > 287) for (let i = 0; i < 7; i++) g += at(A, 287.2 + i * 0.25, 560 + i * 50, FL + 40, diya(0, 0, 0.55, lt + i));
  if (A > 289.6) g += at(A, 289.7, 480, 120, T(0, 0, '≠', 90, MC.yellow, 'Hind'));
  return g;
});
function calendarMini() { return calendar('२०८४', '', 0.5); }
// 33 Chaitra Navratri
const N33 = mk((lt, d, A) => {
  let g = bgPlain('#ffd59a', MC.saffron) + at(A, 292.9, 480, 60, chip(0, 0, 'चैत्र नवरात्रि', MC.red, 28));
  g += fade(prog(A, 297.5, 298.3), glow(300, 250, 190, 0.6) + fig(DURGA, 300, FL + 50, 0.5, false, { armF: -60 + sway(lt, 6, 3), armB: -20, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185)">${trident()}</g>` }));
  g += at(A, 300.0, 600, 350, `<g transform="scale(1.6)">${kalash()}</g>`);
  if (A > 302.3) { const k = prog(A, 302.4, 304); g += `<rect x="720" y="${FL - 20}" width="150" height="40" rx="8" fill="#8a5a2b" ${S(4)}/>`; for (let i = 0; i < 9; i++) g += `<path d="M${735 + i * 15},${FL - 20} l0,${-50 * k * (0.7 + 0.3 * ((i * 7) % 3) / 2)}" stroke="${MC.green}" stroke-width="5" stroke-linecap="round"/>`; }
  return g;
});
// 34 nine forms, Ram Navami
const N34 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0');
  const cols = [MC.red, MC.pink, MC.saffron, MC.yellow, MC.green, MC.blue, MC.maroon, '#5a2a6a', MC.leaf];
  for (let i = 0; i < 9; i++) { const t0 = 304.5 + i * 0.4; g += at(A, t0, 100 + i * 95, A > 308.2 ? 80 : 170, `<circle r="40" fill="${MC.cream}" stroke="${cols[i]}" stroke-width="6"/><g transform="scale(.7)">${lotus(0, 14, 0.5)}</g>`, A > 308.2 ? 0.75 : 1); }
  if (A < 308) g += at(A, 304.8, 480, 380, chip(0, 0, 'देवी के नौ रूप', MC.red, 30));
  if (A > 308.2) g += glow(480, 330, 190, 0.6) + at(A, 308.3, 480, 330, baby(0, 0, 1.5)) + at(A, 308.6, 480, 450, chip(0, 0, 'रामनवमी', MC.red, 28)) + petals(lt, 6, 12);
  return g;
});
// 35 Shakti → Rama
const N35 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0');
  g += at(A, 314.5, 250, 270, card(`<g transform="translate(0,70)">${fig(DURGA, 0, 0, 0.32, false, E(lt), { handItem: `<g transform="translate(9,-185)">${trident()}</g>` })}</g>`, 240, 260));
  g += at(A, 314.9, 250, 440, chip(0, 0, 'शक्ति', MC.red, 26));
  if (A > 317.4) g += arrow(390, 270, 560, 270, MC.red, prog(A, 317.4, 318.2));
  g += at(A, 318.0, 710, 270, card(`<g transform="translate(0,70)">${fig(RAM, 0, 0, 0.32, false, E(lt, 2), { garland: true })}</g>`, 240, 260));
  g += at(A, 318.4, 710, 440, chip(0, 0, 'राम जन्म', MC.green, 26));
  return g;
});
// 36 Cheti Chand / Jhulelal
const N36 = mk((lt, d, A) => {
  let g = bgWater(lt) + sunFace(480, 110, 44);
  g += at(A, 320.8, 480, 60, chip(0, 0, 'चेटी चंड', MC.blue, 28));
  if (A > 324.2) { g += glow(480, 320, 160 * prog(A, 324.2, 325), 0.6) + `<g transform="translate(480,${380 + 6 * Math.sin(lt * 2)}) scale(1.5)">${fish(0, 0, 1, 0, MC.saffron)}</g>` + fade(prog(A, 324.2, 324.8), fig(MUNI, 480, 380, 0.34, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }, { dhoti: MC.white, uttariya: MC.blue })); g += at(A, 324.6, 480, 470, chip(0, 0, 'झूलेलाल', MC.red, 26)); }
  for (let i = 0; i < 6; i++) g += at(A, 321.5 + i * 0.4, 120 + i * 150, 440 + 6 * Math.sin(lt * 2 + i), diya(0, 0, 0.5, lt + i));
  return g;
});
// 37 recap
const N37 = mk((lt, d, A) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="24" y="24" width="912" height="492" fill="url(#dotsY)" opacity=".18"/>`;
  g += at(A, 329.0, 480, 120, `<circle r="76" fill="${MC.cream}" ${S(4)}/>${sunFace(0, -4, 36)}`);
  const ic: [number, string][] = [[333.3, lotus(0, 24, 0.5)], [335.0, `<g transform="scale(.8)">${fish(0, 0, 1, 0, MC.blue)}</g>`], [336.1, `<g transform="translate(0,34)">${fig(CLAY, 0, 0, 0.14, false, { armF: -100, armB: -6 })}</g>`], [337.9, flagPole(-8, 36, 0.9, A)], [339.3, book(0, 0, 0.32, 0)], [340.8, `<g transform="scale(.6)">${trident()}</g>`]];
  ic.forEach(([t0, s], i) => { g += at(A, t0, 140 + i * 136, 330, `<circle r="58" fill="${MC.cream}" ${S(4)}/><circle r="50" fill="none" stroke="${MC.red}" stroke-width="2" stroke-dasharray="3 6"/>${s}`); });
  if (A > 330.4 && A < 333.2) for (let i = 0; i < 6; i++) g += `<circle cx="${140 + i * 136}" cy="330" r="58" fill="none" stroke="${MC.yellow}" stroke-width="3" stroke-dasharray="4 8" opacity="${0.6 * prog(A, 330.4 + i * 0.1, 331)}"/>`;
  return g;
});
// 38 many paths, one meaning
const N38 = mk((lt, d, A) => {
  let g = dawnSky() + floor('#e7c98a');
  const k = prog(A, 342.4, 344);
  const cols = [MC.red, MC.green, MC.blue, MC.saffron, '#5a2a6a', MC.pink];
  [60, 200, 340, 620, 760, 900].forEach((x, i) => { g += `<path d="M${x},${FL + 100} C${x},${FL - 20} ${480 + (x - 480) * 0.3},${FL - 40} 480,${230}" fill="none" stroke="${cols[i]}" stroke-width="12" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - clamp(k * 1.1 - i * 0.03)).toFixed(3)}"/>`; });
  if (A > 343.85) g += glow(480, 180, 200 * pop(A, 343.85, 0.6), 0.7) + sunFace(480, 180, 56 * Math.min(1, pop(A, 343.85)));
  g += at(A, 345.6, 480, 70, chip(0, 0, 'नई शुरुआत', MC.red, 32));
  return g;
});
// 39 leave the old, move on
const N39 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + sunFace(800, 90, 40);
  const x = lerp(250, 700, ease(prog(A, 346.9, 353)));
  const w = A < 353;
  g += fade(1 - prog(A, 347, 349), `<g transform="translate(160,${FL + 30})"><rect x="-40" y="-50" width="80" height="60" rx="8" fill="#a07a4a" ${S(3)}/><path d="M-30,-50 l60,50" stroke="${INK}" stroke-width="2"/></g>`);
  g += fig(MAN, x, FL + 50, 0.42, A > 349, { armF: 8, armB: -6, legSwing: walk(lt, w, 0), eyeOpen: blink(lt) });
  g += at(A, 349.0, 330, FL + 10, gudi(0, 0, 0.6, 999)) + at(A, 349.9, 520, FL + 20, bowl(0, 0, 0.45, A));
  g += at(A, 352.0, 480, 80, chip(0, 0, 'आगे बढ़ो', MC.green, 30));
  return g;
});
// 40 teaser: the daughter returns
const N40 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 70, 30) + house(560, 300);
  g += at(A, 354.0, 200, 60, chip(0, 0, 'अगली कहानी', MC.red, 26));
  const x = lerp(-40, 400, ease(prog(A, 355.4, 359)));
  g += fig(PARV, x, FL + 50, 0.42, false, { armF: 8, armB: -6, legSwing: walk(lt, A < 359, 0), eyeOpen: blink(lt) });
  g += fig(JANAK, 680, FL + 50, 0.38, true, { armF: A > 358 ? -70 : 8, armB: -6, eyeOpen: blink(lt) }) + fig(QUEEN, 780, FL + 50, 0.38, true, { armF: A > 358 ? -70 : 8, armB: -6, eyeOpen: blink(lt + 1) });
  if (A > 359.7) [0, 1, 2].forEach((i) => { g += fig({ ...WOMAN, skin: ['#d9915a', '#eab88a', '#f0c28e'][i] }, 60 + i * 75, FL + 60, 0.32, i % 2, { armF: -140 + 30 * Math.sin(lt * 6 + i), armB: -140 - 30 * Math.sin(lt * 6 + i), eyeOpen: 1 }); });
  if (A > 361.7) g += petals(lt, 4, 12);
  return g;
});
// 41 Parvati sent back to Shiva
const N41 = mk((lt, d, A) => {
  let g = dawnSky() + floor('#e7c98a') + glow(480, 250, 200, 0.4);
  g += at(A, 365.6, 300, 80, chip(0, 0, 'पार्वती', MC.red, 28));
  const x = lerp(300, 520, ease(prog(A, 367.6, 370.2)));
  g += fig(PARV, x, FL + 50, 0.45, false, { armF: 8, armB: -6, legSwing: walk(lt, A > 367.6 && A < 370.2, 0), eyeOpen: blink(lt) });
  if (A > 367.3) g += fade(prog(A, 367.3, 368), fig(SHIVA, 760, FL + 50, 0.45, true, { armF: -50, armB: -6, eyeOpen: blink(lt) })) + at(A, 367.6, 760, 80, chip(0, 0, 'शिव जी', MC.blue, 28)) + glow(760, 250, 120, 0.4);
  if (A < 367.3) g += fig(JANAK, 180, FL + 50, 0.38, false, { armF: -70, armB: -6, eyeOpen: blink(lt) });
  return g;
});
// 42 next video title
const N42 = mk((lt, d, A) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="24" y="24" width="912" height="492" fill="url(#dotsY)" opacity=".2"/>` + glow(480, 270, 240, 0.5);
  g += at(A, 370.7, 480, 170, chip(0, 0, 'अगला वीडियो', MC.yellow, 28)) + at(A, 371.4, 480, 300, T(0, 0, 'गणगौर', 96, MC.yellow));
  g += fig(PARV, 200, FL + 70, 0.38, false, E(lt)) + fig(SHIVA, 760, FL + 70, 0.38, true, E(lt, 2));
  return g;
});
// 43 comment question
const N43 = mk((lt, d, A) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.5);
  g += seated(MAN, 220, FL - 40, 0.4, false, { armF: A > 376.9 ? -70 : 8, armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron);
  g += at(A, 376.9, 560, 110, bubble(0, 0, 'आपके घर में?', 320, 30));
  g += at(A, 379.8, 400, 330, card(`<g transform="translate(0,90)">${gudi(0, 0, 0.7, 999)}</g>`, 170, 190)) + at(A, 380.8, 600, 330, card(bowl(0, 0, 0.6, A), 170, 190)) + at(A, 381.7, 800, 330, card(`<g transform="scale(1.1)">${kalash()}</g>`, 170, 190));
  return g;
});
// 44 greeting
const N44 = mk((lt, d, A) => {
  let g = bgPlain('#ffd59a', MC.saffron) + glow(480, 220, 280, 0.6) + sunFace(700, 130, 48);
  g += gudi(190, FL + 40, 1.1, 999) + fig(DURGA, 480, FL + 20, 0.44, false, { armF: -60 + sway(lt, 6, 3), armB: -20, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185)">${trident()}</g>` }) + at(A, 383.6, 770, FL + 20, `<g transform="scale(1.5)">${kalash()}</g>`);
  g += at(A, 383.8, 480, 60, chip(0, 0, 'नव वर्ष', MC.red, 30));
  if (A > 386.3) g += at(A, 386.4, 480, 510, T(0, 0, 'जय माता दी', 52, MC.red));
  g += petals(lt, 11, 24);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 9.7, N1], [9.7, 18.0, N2], [18.0, 28.7, N3], [28.7, 40.5, N4], [40.5, 51.1, N5], [51.1, 64.5, N6], [64.5, 76.7, N7], [76.7, 87.95, N8], [87.95, 94.4, N9], [94.4, 102.2, N10],
  [102.2, 111.1, N11], [111.1, 120.85, N12], [120.85, 126.3, N13], [126.3, 137.1, N14], [137.1, 143.0, N15], [143.0, 155.1, N16], [155.1, 165.3, N17], [165.3, 171.0, N18], [171.0, 179.3, N19], [179.3, 186.1, N20],
  [186.1, 196.0, N21], [196.0, 202.1, N22], [202.1, 210.6, N23], [210.6, 219.1, N24], [219.1, 227.9, N25], [227.9, 237.5, N26], [237.5, 247.7, N27], [247.7, 256.1, N28], [256.1, 266.4, N29], [266.4, 274.8, N30],
  [274.8, 280.9, N31], [280.9, 292.7, N32], [292.7, 304.3, N33], [304.3, 314.4, N34], [314.4, 320.7, N35], [320.7, 328.8, N36], [328.8, 342.3, N37], [342.3, 346.8, N38], [346.8, 353.8, N39], [353.8, 364.2, N40],
  [364.2, 370.4, N41], [370.4, 374.5, N42], [374.5, 383.5, N43], [383.5, 389.6, N44],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
