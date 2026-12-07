// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import { baby } from './mb2';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, bowShape, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, scroll, moon, temple, chariot, horse, parrots, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  KRISH, MUNI, QUEEN, MAN, WOMAN,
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

// ---- cast for this episode ----
const SURYA = { skin: '#e8902a', crown: 'king', beard: true, dhoti: MC.red, uttariya: MC.yellow };
const SHANI = { skin: '#2f3a6e', crown: 'king', dhoti: '#3b2a5a', uttariya: MC.blue };
const CHHAYA = { female: true, skin: '#a87a5a' };
const SANJNA = { female: true, skin: '#f0b27a' };
const SHIVA = { skin: '#cfe0f0', bun: true, beard: true, dhoti: '#c9a25e', uttariya: MC.saffron };
const HANU = { skin: '#e8902a', crown: 'king', dhoti: MC.red, uttariya: MC.saffron };
const WIFE = { female: true, skin: '#eab88a' };
const SHANIK = { ...SHANI, crown: 'none', uttariya: MC.yellow }; // young devotee
const P = { armF: 8, armB: -6 };

const mkA = (start: number, fn: Fn, push = 0.035) => mk((lt, d) => fn(lt + start, d), push);
const fa = (a: number, t0: number, t1: number, inner: string) => fade(prog(a, t0, t1), inner);
const eyes = (x: number, y: number, s = 1, open = 1) => `<g transform="translate(${x},${y}) scale(${s})">` + [-40, 40].map((dx) => `<path d="M${dx - 34},0 Q${dx},${-26 * open} ${dx + 34},0 Q${dx},${26 * open} ${dx - 34},0Z" fill="#fff8ec" ${S(4)}/><circle cx="${dx}" cy="0" r="${11 * open}" fill="${INK}"/>`).join('') + `</g>`;
const crescent = (x: number, y: number, r = 14) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="#fff6d8" ${S(2)}/><circle cx="${r * 0.5}" cy="${-r * 0.2}" r="${r * 0.85}" fill="#cfe0f0"/></g>`;
const saturn = (x: number, y: number, r: number, t = 0) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="#6a5acd" ${S(4)}/><path d="M${-r * 0.7},${-r * 0.3} Q0,${-r * 0.5} ${r * 0.7},${-r * 0.3}" fill="none" stroke="#3b2a7a" stroke-width="5"/><ellipse rx="${r * 1.7}" ry="${r * 0.4}" fill="none" stroke="${MC.yellow}" stroke-width="${r * 0.18}" transform="rotate(-18)"/><ellipse rx="${r * 1.7}" ry="${r * 0.4}" fill="none" ${S(2)} transform="rotate(-18)"/></g>`;
const sunDim = (x: number, y: number, r: number, dim: number) => sunFace(x, y, r) + `<circle cx="${x}" cy="${y}" r="${r * 1.05}" fill="#1b1330" opacity="${(0.7 * dim).toFixed(2)}"/>`;
const gada = `<g transform="translate(9,-150) rotate(-12)"><line x1="0" y1="40" x2="0" y2="-110" stroke="${MC.maroon}" stroke-width="12" stroke-linecap="round"/><circle cy="-130" r="34" fill="${MC.yellow}" ${S(4)}/><circle cy="-130" r="14" fill="none" ${S(3)}/></g>`;
const tail = (x: number, y: number, s: number, t: number) => `<path d="M${x},${y} C${x - 80 * s},${y + 10 * s} ${x - 110 * s},${y - 120 * s} ${x - 70 * s + 10 * Math.sin(t * 3)},${y - 190 * s}" fill="none" stroke="${MC.saffron}" stroke-width="${12 * s}" stroke-linecap="round"/>`;
const hut = (x: number, s = 1) => `<g transform="translate(${x},${FL - 10}) scale(${s})"><path d="M-90,0 L-90,-110 L0,-170 L90,-110 L90,0Z" fill="#a0603a" ${S(4)}/><path d="M-110,-100 L0,-190 L110,-100Z" fill="#6b3a1a" ${S(4)}/><rect x="-24" y="-70" width="48" height="70" fill="#2b170a"/></g>`;
const shivling = (x: number, y: number, s = 1, glo = 0) => `<g transform="translate(${x},${y}) scale(${s})">${glo ? glow(0, -50, 90 * glo, glo) : ''}<ellipse cy="0" rx="62" ry="16" fill="#8a8a92" ${S(4)}/><path d="M-30,0 L-30,-70 Q0,-100 30,-70 L30,0Z" fill="#3a3a44" ${S(4)}/><path d="M-26,-50 L26,-50 M-26,-36 L26,-36 M-26,-22 L26,-22" stroke="#f6e7c1" stroke-width="4"/></g>`;
const scales = (x: number, y: number, s: number, tilt: number) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-8,120 L8,120 L4,-90 L-4,-90Z" fill="${MC.maroon}" ${S(4)}/><path d="M-60,120 L60,120 L40,100 L-40,100Z" fill="${MC.maroon}" ${S(4)}/><g transform="rotate(${tilt} 0 -90)"><line x1="-130" y1="-90" x2="130" y2="-90" stroke="${MC.maroon}" stroke-width="10" stroke-linecap="round"/>` + [-130, 130].map((dx) => `<g transform="translate(${dx},-90) rotate(${-tilt})"><path d="M0,0 L-34,70 M0,0 L34,70" stroke="${INK}" stroke-width="3"/><path d="M-44,70 L44,70 Q40,100 0,100 Q-40,100 -44,70Z" fill="${MC.yellow}" ${S(4)}/></g>`).join('') + `</g></g>`;
const mirror = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="70" ry="90" fill="#cfe9f5" ${S(5)}/><ellipse rx="56" ry="76" fill="none" stroke="${MC.yellow}" stroke-width="5"/><rect x="-8" y="88" width="16" height="50" fill="${MC.maroon}" ${S(3)}/></g>`;
const heart = (x: number, y: number, s = 1, c = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,30 C-50,-6 -40,-44 -16,-40 C-6,-38 0,-30 0,-24 C0,-30 6,-38 16,-40 C40,-44 50,-6 0,30Z" fill="${c}" ${S(3)}/></g>`;
const rays = (x: number, y: number, r: number, t: number, n = 14, col = MC.yellow) => Array.from({ length: n }, (_, i) => { const a = (i / n) * Math.PI * 2 + t * 0.3; return `<path d="M${x + Math.cos(a) * r},${y + Math.sin(a) * r} L${x + Math.cos(a + 0.09) * (r + 36)},${y + Math.sin(a + 0.09) * (r + 36)} L${x + Math.cos(a - 0.09) * (r + 36)},${y + Math.sin(a - 0.09) * (r + 36)}Z" fill="${col}" ${S(2)}/>`; }).join('');
const skyPlain = (c1 = '#2a1840') => `<rect width="${W}" height="${H}" fill="${c1}"/>`;
const cave = () => `<rect width="${W}" height="${H}" fill="#f8e7bf"/><rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#c9a25e"/>`;
const ground = (c = '#c9a25e') => `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="${c}"/>`;
const wave = (t: number, y0: number, col = '#9cc3ea') => Array.from({ length: 6 }, (_, i) => `<path d="M${-40 + ((i * 190 + t * 40) % 1100)},${y0 + (i % 3) * 22} q30,-14 60,0 t60,0" fill="none" stroke="${col}" stroke-width="4"/>`).join('');

// 1 (0–11.78) dark sky, sun dims, eyes open
const A1 = mkA(0, (lt) => {
  let g = bgNight(lt);
  const dim = ease(prog(lt, 0.6, 3.4));
  g += sunDim(480, 190, 80, dim) + glow(480, 190, 200 * (1 - 0.6 * dim), 0.6 * (1 - dim) + 0.15);
  g += fa(lt, 3.6, 4.4, eyes(480, 360, 1.3, 0.3 + 0.7 * ease(prog(lt, 3.8, 5.2))));
  if (lt > 6.2) { g += at(lt, 6.2, 720, 150, T(0, 0, '?', 80, MC.yellow, 'Hind')); }
  if (lt > 9.2) g += at(lt, 9.3, 200, 330, T(0, 0, '?', 60, MC.cream, 'Hind')) + at(lt, 9.6, 760, 330, T(0, 0, '?', 60, MC.cream, 'Hind'));
  return g;
}, 0.05);
// 2 (11.78–19.55) title
const A2 = mkA(11.78, (lt) => {
  let g = bgNight(lt, 'nightg') + saturn(190, 140, 40, lt);
  g += glow(480, 270, 240, 0.4) + fig(SHANI, 480, FL + 50, 0.52, false, { armF: lt > 14 ? -50 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 14.6, 480, 80, T(0, 0, 'शनि जयंती', 64, MC.yellow));
  g += at(lt, 17.9, 480, 130, chip(0, 0, 'जन्मदिन', MC.saffron, 24));
  return g;
});
// 3 (19.55–26.8) who: Surya father, Chhaya mother
const A3 = mkA(19.55, (lt) => {
  let g = bgNight(lt, 'nightg');
  g += fa(lt, 22.6, 23.4, fig(SURYA, 200, FL + 40, 0.5, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }) + glow(200, 220, 120, 0.4));
  g += fa(lt, 24.5, 25.3, fig(CHHAYA, 760, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }));
  g += fig(SHANI, 480, FL + 55, 0.36, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 0.5) });
  g += at(lt, 20.0, 480, 90, chip(0, 0, 'शनिदेव', MC.blue, 28)) + at(lt, 23.0, 200, 110, chip(0, 0, 'सूर्यदेव', MC.saffron, 22)) + at(lt, 24.7, 760, 110, chip(0, 0, 'छाया', MC.green, 22));
  g += at(lt, 22.9, 340, 280, `<path d="M-30,0 L30,0 M16,-12 L30,0 L16,12" stroke="${MC.yellow}" stroke-width="6" fill="none"/>`) + at(lt, 24.7, 620, 280, `<path d="M30,0 L-30,0 M-16,-12 L-30,0 L-16,12" stroke="${MC.yellow}" stroke-width="6" fill="none"/>`);
  return g;
});
// 4 (26.8–40.57) karmaphal: record book, planet, Saturday
const A4 = mkA(26.8, (lt) => {
  let g = bgNight(lt, 'nightg');
  g += fig(SHANI, 220, FL + 50, 0.55, false, { armF: lt > 27 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 27.6, 220, 80, chip(0, 0, 'कर्मफल दाता', MC.yellow, 26));
  g += at(lt, 29.8, 540, 200, book(0, 0, 0.9, 0.5));
  g += at(lt, 31.0, 540, 330, `<path d="M-60,0 L-20,30 L60,-30" stroke="${MC.green}" stroke-width="12" fill="none" stroke-linecap="round"/>`);
  g += at(lt, 33.3, 780, 140, saturn(0, 0, 50, lt)) + at(lt, 35.9, 780, 140, `<circle r="90" fill="none" stroke="${MC.yellow}" stroke-width="4" stroke-dasharray="6 10"/>`);
  g += at(lt, 37.6, 780, 300, chip(0, 0, 'शनिवार', MC.saffron, 30));
  return g;
});
// 5 (40.57–47.93) puran scroll
const A5 = mkA(40.57, (lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 260, 0.5);
  g += at(lt, 41.0, 480, 230, scroll(0, 0, 460, 220, 'पुराण', ['', '', ''], MC.red).replace('translate(', 'translate('));
  g += at(lt, 44.6, 220, 380, `<circle r="40" fill="${MC.cream}" ${S(3)}/><path d="M-18,0 L-4,14 L20,-14" stroke="${MC.green}" stroke-width="7" fill="none"/>`);
  g += at(lt, 45.2, 740, 380, `<circle r="40" fill="${MC.cream}" ${S(3)}/><path d="M-18,0 L-4,14 L20,-14" stroke="${MC.blue}" stroke-width="7" fill="none"/>`);
  g += at(lt, 46.0, 480, 400, chip(0, 0, 'कई रूप', MC.red, 24));
  return g;
});
// 6 (47.93–58.1) Surya weds Sanjna; light too intense
const A6 = mkA(47.93, (lt) => {
  let g = bgCourt(lt);
  g += fig(SURYA, 330, FL + 40, 0.52, false, { armF: -30, armB: -6, eyeOpen: blink(lt) }) + glow(330, 230, 110 + 10 * Math.sin(lt * 3), 0.7);
  g += fig(SANJNA, 620, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 49.0, 620, 150, chip(0, 0, 'संज्ञा', MC.pink, 22));
  g += at(lt, 51.0, 760, 90, chip(0, 0, 'विश्वकर्मा की पुत्री', MC.blue, 18));
  if (lt > 53.2) { const k = prog(lt, 53.2, 57); g += rays(330, 230, 70 + 40 * k, lt, 16, MC.yellow); g += fig(SANJNA, 620, FL + 40, 0.5, true, { armF: -100 + 0 * k, armB: -100, headTilt: 15, eyeOpen: 0.15 }).replace('', ''); g += `<path d="M560,120 q-10,-14 0,-26 M690,120 q10,-14 0,-26" stroke="${MC.red}" stroke-width="5" fill="none" opacity="${k}"/>`; }
  g += at(lt, 48.1, 200, 160, chip(0, 0, 'सूर्य', MC.saffron, 22));
  return g;
});
// 7 (58.1–63.1) shadow makes Chhaya
const A7 = mkA(58.1, (lt) => {
  let g = bgForest(lt);
  g += fig(SANJNA, 330, FL + 40, 0.5, false, { armF: lt > 58.3 ? -40 : 8, armB: -6, eyeOpen: blink(lt) });
  const k = ease(prog(lt, 58.4, 60.6));
  g += `<ellipse cx="${lerp(380, 600, k)}" cy="${FL + 20}" rx="${lerp(30, 150, k)}" ry="14" fill="#2b170a" opacity=".4"/>`;
  g += fade(prog(lt, 59.8, 61.2), fig(CHHAYA, 620, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }, { skin: '#8d6a55' }));
  g += at(lt, 61.8, 620, 100, chip(0, 0, 'छाया', MC.green, 28));
  return g;
});
// 8 (63.1–73.25) Sanjna instructs and leaves
const A8 = mkA(63.1, (lt) => {
  let g = bgPlain('#f7e2b0');
  g += palace(780, FL - 10, 0.5);
  const sx = lt < 70.5 ? 300 : lerp(300, -100, ease(prog(lt, 70.5, 73.2)));
  g += fig(SANJNA, sx, FL + 40, 0.5, lt >= 70.5, { armF: lt > 63.3 && lt < 70 ? -70 + sway(lt, 10, 6) : 8, armB: -6, legSwing: walk(lt, lt >= 70.5), eyeOpen: blink(lt) });
  g += fig(CHHAYA, 520, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }, { skin: '#8d6a55' });
  g += at(lt, 65.9, 430, 110, `<circle r="34" fill="${MC.cream}" ${S(3)}/><path d="M-12,-8 L-12,-20 M12,-8 L12,-20" stroke="${INK}" stroke-width="3"/><path d="M-18,8 Q0,22 18,8" stroke="${INK}" stroke-width="4" fill="none"/><rect x="-10" y="-6" width="20" height="26" fill="${MC.red}" ${S(2)} opacity=".0"/>`) + at(lt, 68.2, 430, 110, `<circle r="34" fill="${MC.cream}" ${S(3)}/><path d="M-18,6 L18,6" stroke="${MC.red}" stroke-width="7"/>`).replace(/^/, '');
  g += at(lt, 70.6, 160, 110, chip(0, 0, 'पिता के घर', MC.blue, 22));
  return g;
});
// 9 (73.25–83.56) Chhaya lives with Surya; children
const A9 = mkA(73.25, (lt) => {
  let g = bgCourt(lt);
  g += fig(SURYA, 300, FL + 40, 0.52, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(CHHAYA, 440, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }, { skin: '#8d6a55' });
  const kids: [any, number, string, number][] = [[{ ...MAN, skin: '#e8b080', uttariya: MC.green }, 79.7, 'सावर्णि मनु', 590], [{ ...QUEEN, skin: '#e8b080' }, 80.7, 'तपती', 700], [SHANI, 81.5, 'शनि', 810]];
  kids.forEach(([o, t0, nm, x], i) => { g += fa(lt, t0, t0 + 0.4, fig(o, x, FL + 50, 0.32, true, { armF: 8, armB: -6, eyeOpen: blink(lt + i) })) + at(lt, t0 + 0.1, x, 150, chip(0, 0, nm, [MC.green, MC.pink, MC.blue][i], 20)); });
  if (lt > 76.6) g += at(lt, 76.7, 370, 90, `<g>${[0, 1, 2].map((i) => `<path d="M${-60 + i * 60},0 C${-70 + i * 60},-12 ${-50 + i * 60},-22 ${-60 + i * 60},-30" stroke="${MC.red}" stroke-width="4" fill="none"/>`).join('')}</g>`) + heart(370, 80, 0.8);
  return g;
});
// 10 (83.56–92.91) Chhaya devoted to Shiva, forgets food
const A10 = mkA(83.56, (lt) => {
  let g = bgForest(lt);
  g += shivling(700, FL + 10, 1.2, 0.5 + 0.3 * Math.sin(lt * 3)) + at(lt, 84.5, 700, 130, crescent(0, 0, 22));
  g += seated(CHHAYA, 380, FL - 40, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, { skin: '#8d6a55' }, MC.saffron);
  g += at(lt, 86.6, 380, 90, chip(0, 0, 'शिव भक्ति', MC.blue, 24));
  if (lt > 89.8) g += at(lt, 90.0, 160, 330, `<ellipse rx="52" ry="14" cy="30" fill="${MC.cream}" ${S(3)}/><path d="M-30,24 Q-20,-6 0,-6 Q20,-6 30,24" fill="${MC.saffron}" ${S(3)}/>`) + at(lt, 90.9, 160, 330, `<path d="M-60,-40 L60,40 M60,-40 L-60,40" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/>`);
  return g;
});
// 11 (92.91–100.22) hot sun penance, dark colour
const A11 = mkA(92.91, (lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#ffd59a"/>` + ground('#e0b070');
  g += sunFace(480, 90, 54 + 3 * Math.sin(lt * 3)) + rays(480, 90, 66, lt, 18, MC.saffron);
  g += seated(CHHAYA, 480, FL - 40, 0.55, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, { skin: lerp(0, 1, prog(lt, 95.6, 99)) > 0.5 ? '#6b4a3c' : '#8d6a55' }, MC.saffron);
  for (let i = 0; i < 6; i++) g += `<path d="M${280 + i * 80},${FL - 40} q10,-20 0,-40 q-10,-20 0,-40" stroke="${MC.red}" stroke-width="3" fill="none" opacity=".5"/>`;
  g += at(lt, 95.8, 480, 300, chip(0, 0, 'साँवला रंग', MC.maroon, 24)).replace('', '');
  return g;
});
// 12 (100.22–108.65) Shani born; Surya doubts
const A12 = mkA(100.22, (lt) => {
  let g = bgCourt(lt);
  g += fig(CHHAYA, 300, FL + 40, 0.5, false, { armF: -20, armB: -20, eyeOpen: blink(lt) }, { skin: '#8d6a55' });
  g += fa(lt, 100.4, 101.2, baby(400, FL - 60, 0.9, 0.3).replace('', '') + `<g transform="translate(400,${FL - 70}) scale(.7)"><circle cx="0" cy="-40" r="26" fill="#2f3a6e" ${S(3)}/></g>`) + glow(400, FL - 80, 90, 0.5 * prog(lt, 100.3, 101.5));
  g += fa(lt, 102.7, 103.4, fig(SURYA, 700, FL + 40, 0.52, true, { armF: lt > 106.3 ? -90 : 8, armB: -6, headTilt: lt > 106.3 ? -10 : 0, eyeOpen: blink(lt) }));
  if (lt > 106.4) g += at(lt, 106.4, 720, 120, T(0, 0, '?', 80, MC.red, 'Hind'));
  return g;
});
// 13 (108.65–117.13) Surya's words; baby listens
const A13 = mkA(108.65, (lt) => {
  let g = bgCourt(lt);
  g += fig(SURYA, 700, FL + 40, 0.55, true, { armF: -80 + sway(lt, 10, 6), armB: -6, eyeOpen: blink(lt) });
  g += fig(CHHAYA, 300, FL + 40, 0.5, false, { armF: 8, armB: -6, headTilt: lt > 112 ? 14 : 0, eyeOpen: lt > 112 ? 0.4 : 1 }, { skin: '#8d6a55' });
  g += `<g transform="translate(430,${FL - 10}) scale(.8)"><ellipse rx="46" ry="30" fill="${MC.yellow}" ${S(4)}/><circle cx="34" cy="-18" r="24" fill="#2f3a6e" ${S(3)}/></g>`;
  g += at(lt, 109.0, 640, 150, bubble(0, 0, 'यह मेरा पुत्र नहीं', 300, 26, MC.red)); 
  if (lt > 111.9) g += at(lt, 112.0, 450, 100, bubble(0, 0, 'रंग इतना काला क्यों?', 330, 24, MC.maroon));
  if (lt > 114.6) g += at(lt, 114.6, 430, 270, `<path d="M0,0 C4,16 4,26 0,34" stroke="#5aa6e0" stroke-width="8" fill="none" stroke-linecap="round"/>`) + heart(300, 150, 0.6, MC.maroon);
  return g;
});
// 14 (117.13–130.31) baby opens eyes; Surya dims; horses halt
const A14 = mkA(117.13, (lt) => {
  let g = bgBattle(lt);
  const dim = ease(prog(lt, 122.4, 126));
  if (lt < 122.2) {
    g = bgCourt(lt) + fig(SURYA, 700, FL + 40, 0.55, true, { armF: 8, armB: -6, eyeOpen: blink(lt) });
    g += `<g transform="translate(330,${FL - 20}) scale(1)"><ellipse rx="46" ry="30" fill="${MC.yellow}" ${S(4)}/><circle cx="34" cy="-18" r="24" fill="#2f3a6e" ${S(3)}/></g>`;
    g += fa(lt, 119.0, 121.5, eyes(366, FL - 40, 0.28, ease(prog(lt, 119.2, 121))));
    if (lt > 121.2) g += `<path d="M390,${FL - 50} L640,${FL - 150}" stroke="${MC.yellow}" stroke-width="${6 * prog(lt, 121.2, 122)}" opacity=".7"/>`;
  } else {
    g = bgNight(lt) + sunDim(480, 130, 70, dim) + `<g opacity="${1 - 0.5 * dim}">${horse(230, FL + 10, 0.7, lt < 129 ? lt : 129)}${chariot(520, FL + 10, 0.9, lt)}${horse(780, FL + 10, 0.7, lt < 126 ? lt : 126, true)}</g>`;
    g += fig(SURYA, 520, FL - 80, 0.4, false, { armF: lt > 127 ? -100 : 8, armB: lt > 127 ? -100 : -6, eyeOpen: 1 });
    g += at(lt, 126.0, 480, 60, `<path d="M-40,0 L40,0" stroke="${MC.red}" stroke-width="8"/><path d="M-30,-20 L30,20 M30,-20 L-30,20" stroke="${MC.red}" stroke-width="0"/>`);
  }
  return g;
});
// 15 (130.31–139.1) Surya scared, goes to Shiva
const A15 = mkA(130.31, (lt) => {
  let g = bgForest(lt) + shivling(740, FL + 10, 1.0, 0.5);
  const x = lerp(-60, 480, ease(prog(lt, 132.3, 134.4)));
  g += fa(lt, 134.5, 135.3, fig(SHIVA, 760, FL + 40, 0.6, true, { armF: lt > 136 ? -70 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) }) + crescent(760, FL + 40 - 0.6 * 475, 18));
  g += fig(SURYA, lt < 132.3 ? 300 : x, FL + 40, 0.52, false, { armF: lt < 132 ? -100 : 8, armB: lt < 132 ? -100 : -6, legSwing: walk(lt, lt > 132.3 && lt < 134.4), headTilt: lt < 132.3 ? 12 : 0, eyeOpen: 1 });
  if (lt < 132.2) g += at(lt, 130.5, 300, 100, T(0, 0, '!', 70, MC.red, 'Hind'));
  g += at(lt, 133.0, 480, 80, chip(0, 0, 'शिवजी की शरण', MC.blue, 26));
  return g;
});
// 16 (139.1–146.33) Surya apologizes; glow returns
const A16 = mkA(139.1, (lt) => {
  let g = bgForest(lt);
  const k = ease(prog(lt, 142.0, 144.5));
  g += glow(300, 220, 80 + 160 * k, 0.2 + 0.6 * k) + rays(300, 220, 80, lt, 14, MC.yellow).replace(/^/, k > 0.1 ? '' : '<g opacity="0"/>');
  g += fig(SURYA, 300, FL + 40, 0.52, false, { armF: lt > 140 ? -100 : 8, armB: lt > 140 ? -100 : -6, headTilt: lt > 140 && lt < 142 ? 20 : 0, eyeOpen: 1 });
  g += fig(SHIVA, 680, FL + 40, 0.58, true, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + crescent(680, FL + 40 - 0.58 * 475, 18);
  g += at(lt, 139.4, 480, 80, chip(0, 0, 'क्षमा', MC.green, 30));
  return g;
}, 0.04);
// 17 (146.33–153.87) a son's sorrow, not anger
const A17 = mkA(146.33, (lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.5);
  g += fig(CHHAYA, 330, FL + 40, 0.55, false, { armF: -20, armB: -20, eyeOpen: blink(lt) }, { skin: '#8d6a55' });
  g += fig(SHANIK, 560, FL + 55, 0.34, true, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 146.8, 560, 150, eyes(0, 0, 0.5, 1));
  g += at(lt, 150.8, 440, 130, heart(0, 0, 1.3, MC.red)) + at(lt, 151.6, 440, 230, chip(0, 0, 'एक बेटे का दुख', MC.maroon, 24));
  if (lt < 150.6) g += at(lt, 148.7, 750, 150, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/>`) + at(lt, 148.8, 750, 220, chip(0, 0, 'क्रोध नहीं', MC.red, 22));
  return g;
});
// 18 (153.87–166.74) two versions; Krishna devotee child; marriage
const A18 = mkA(153.87, (lt) => {
  let g = bgPlain('#f7e2b0');
  g += at(lt, 154.2, 480, 60, chip(0, 0, 'कथा के दो रूप', MC.red, 30));
  g += `<line x1="480" y1="100" x2="480" y2="${H - 30}" stroke="${INK}" stroke-width="4" stroke-dasharray="8 10"/>`;
  g += at(lt, 159.2, 220, 130, chip(0, 0, 'ब्रह्मवैवर्त पुराण', MC.maroon, 22));
  g += fa(lt, 160.2, 161, fig(KRISH, 700, FL + 20, 0.5, true, { armF: -50, armB: -6, eyeOpen: blink(lt) }) + glow(700, 250, 100, 0.4));
  g += fa(lt, 160.2, 161, fig(SHANIK, 300, FL + 55, 0.36, false, { armF: -100, armB: -100, eyeOpen: 0.1 }));
  if (lt > 164.7) { g += fade(prog(lt, 164.7, 165.4), fig(SHANI, 190, FL + 20, 0.5, false, P)) + fa(lt, 164.9, 165.5, fig(WIFE, 330, FL + 20, 0.48, true, P)); g += at(lt, 165.4, 260, 150, heart(0, 0, 0.9, MC.pink)); }
  return g;
});
// 19 (166.74–174.11) wife comes; Shani in meditation
const A19 = mkA(166.74, (lt) => {
  let g = bgForest(lt);
  g += seated(SHANI, 600, FL - 40, 0.55, false, { armF: -100, armB: -100, eyeOpen: 0.08 }, {}, MC.maroon) + glow(600, 200, 100, 0.3);
  const x = lerp(-50, 330, ease(prog(lt, 166.9, 169.6)));
  g += fig(WIFE, x, FL + 40, 0.5, false, { armF: lt > 169.6 ? -60 : 8, armB: -6, legSwing: walk(lt, lt < 169.6), eyeOpen: blink(lt) });
  g += at(lt, 170.9, 600, 80, eyes(0, 0, 0.3, 0.1)) + at(lt, 172.2, 480, 280, `<path d="M-40,-30 L40,30 M40,-30 L-40,30" stroke="${MC.red}" stroke-width="8" stroke-linecap="round" opacity=".0"/>`);
  if (lt > 172.8) g += at(lt, 172.9, 330, 130, `<path d="M-50,0 L50,0" stroke="${MC.red}" stroke-width="0"/>`) + at(lt, 172.9, 330, 150, eyes(0, 0, 0.4, 1)) + at(lt, 173.2, 330, 150, `<path d="M-60,-40 L60,40" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/>`);
  return g;
});
// 20 (174.11–186.56) angry wife; the curse
const A20 = mkA(174.11, (lt) => {
  let g = bgForest(lt);
  g += fig(SHANI, 650, FL + 40, 0.55, true, { armF: 8, armB: -6, headTilt: lt > 181.3 ? 16 : 0, eyeOpen: blink(lt) });
  g += fig(WIFE, 320, FL + 40, 0.52, false, { armF: lt > 175.8 ? -110 + sway(lt, 8, 8) : 8, armB: -6, eyeOpen: 1 });
  if (lt > 174.6 && lt < 175.7) g += at(lt, 174.6, 320, 110, `<path d="M-30,-10 q10,-24 20,0 M10,-10 q10,-24 20,0" stroke="${MC.red}" stroke-width="6" fill="none"/>`);
  if (lt > 176.2) { const k = prog(lt, 176.2, 179.2); g += `<circle cx="${lerp(380, 600, k)}" cy="${lerp(200, 230, k)}" r="${14 + 10 * k}" fill="#3a1a4a" opacity=".85"/>` + eyes(650, 190, 0.42, 1); g += at(lt, 178.0, 480, 100, chip(0, 0, 'शाप', MC.maroon, 34)); }
  if (lt > 180.6) g += at(lt, 180.6, 800, 300, `<path d="M-16,-30 L16,30 M16,-30 L-16,30" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/>`);
  if (lt > 183.2) g += fade(prog(lt, 183.2, 184), `<g transform="translate(320,150)"><path d="M0,0 C10,12 8,30 0,36" stroke="#5aa6e0" stroke-width="7" fill="none"/></g>`) + at(lt, 184.2, 480, 90, chip(0, 0, 'शाप वापस नहीं', MC.red, 22));
  return g;
});
// 21 (186.56–200.26) Ganesha birth, Shani looks down, Parvati asks
const A21 = mkA(186.56, (lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e');
  g += at(lt, 186.8, 480, 70, chip(0, 0, 'कैलाश', MC.blue, 24));
  g += fig({ ...QUEEN, dhoti: MC.red }, 240, FL + 30, 0.54, false, { armF: lt > 194.3 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  g += baby(420, FL - 60, 1.0, 0) + glow(420, FL - 90, 80, 0.35);
  g += fig(SHANI, 700, FL + 40, 0.55, true, { armF: 8, armB: -6, headTilt: lt < 194.4 ? 26 : 0, eyeOpen: lt < 194.4 ? 0.25 : 1 });
  if (lt > 194.5) g += at(lt, 194.6, 560, FL - 150, eyes(0, 0, 0.35, 1)) + `<path d="M590,${FL - 150} L440,${FL - 90}" stroke="${MC.yellow}" stroke-width="5" opacity=".7"/>`;
  return g;
});
// 22 (200.26–210.55) recap two panels
const A22 = mkA(200.26, (lt) => {
  let g = bgPlain('#f7e2b0') + `<line x1="480" y1="40" x2="480" y2="${H - 30}" stroke="${INK}" stroke-width="4" stroke-dasharray="8 10"/>`;
  g += fig(CHHAYA, 240, FL + 40, 0.5, false, { armF: -20, armB: -20, eyeOpen: blink(lt) }, { skin: '#8d6a55' }) + fig(SHANIK, 360, FL + 55, 0.32, true, P);
  g += at(lt, 201.0, 300, 110, eyes(0, 0, 0.5, 1)) + at(lt, 202.0, 300, 200, heart(0, 0, 1.1, MC.red)) + at(lt, 202.4, 300, 270, chip(0, 0, 'बेटे का दुख', MC.red, 22));
  g += fig(WIFE, 620, FL + 40, 0.5, false, { armF: -110, armB: 8, eyeOpen: 1 }) + fig(SHANI, 790, FL + 40, 0.5, true, P);
  g += at(lt, 204.2, 700, 110, eyes(0, 0, 0.5, 1)) + at(lt, 205.0, 700, 220, `<circle r="28" fill="#3a1a4a" opacity=".85"/>`) + at(lt, 205.2, 700, 290, chip(0, 0, 'पत्नी का शाप', MC.maroon, 22));
  g += at(lt, 208.0, 480, 60, `<g>${garland(0, 0, 60, 30)}</g>`).replace(/^.*$/s, '');
  g += at(lt, 207.8, 480, 380, `<g transform="scale(1)"><path d="M-30,-20 C-20,-40 20,-40 30,-20 M-30,20 C-20,40 20,40 30,20" stroke="${MC.green}" stroke-width="8" fill="none"/></g>`).replace(/^.*$/s, '') + at(lt, 208.0, 480, 480, chip(0, 0, 'दोनों का सम्मान', MC.green, 26));
  return g;
});
// 23 (210.55–220.82) Hanuman & Shani friendship (folk tale)
const A23 = mkA(210.55, (lt) => {
  let g = bgForest(lt);
  g += at(lt, 210.8, 480, 70, chip(0, 0, 'लोक कथा', MC.saffron, 28));
  g += tail(460, FL - 20, 0.8, lt) + fig(HANU, 340, FL + 40, 0.56, false, { armF: lt > 213.8 ? -70 : 8, armB: -6, eyeOpen: blink(lt) }, { handItem: gada });
  g += fig(SHANI, 620, FL + 40, 0.56, true, { armF: lt > 214.2 ? -70 : 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 215.0, 480, 220, heart(0, 0, 1.4, MC.pink));
  g += at(lt, 218.4, 840, 130, `<g>${temple(0, 140, 0.35)}</g>`) + at(lt, 219.0, 120, 130, `<circle r="40" fill="${MC.cream}" ${S(3)}/>`.replace('', '') ).replace(/^.*$/s, '');
  return g;
});
// 24 (220.82–226.16) fearful people say Hanuman's name
const A24 = mkA(220.82, (lt) => {
  let g = bgPlain('#f7e2b0') + glow(700, 250, 200, 0.5);
  g += fig(HANU, 700, FL + 40, 0.58, true, { armF: -60, armB: -6, eyeOpen: blink(lt) }, { handItem: gada }) + tail(740, FL - 20, 0.8, lt);
  g += fig(MAN, 260, FL + 40, 0.46, false, { armF: -100, armB: -100, headTilt: 8, eyeOpen: blink(lt) });
  g += at(lt, 222.2, 300, 120, bubble(0, 0, 'जय हनुमान', 220, 30)) + at(lt, 224.4, 480, 70, chip(0, 0, 'मान्यता', MC.saffron, 26));
  return g;
});
// 25 (226.16–235.44) Sade Sati fear; astrology belief
const A25 = mkA(226.16, (lt) => {
  let g = bgNight(lt, 'nightg');
  g += saturn(480, 150, 55, lt);
  for (let i = 0; i < 3; i++) g += fa(lt, 227.4 + i * 0.7, 228 + i * 0.7, `<g transform="translate(${360 + i * 120},${300})"><circle r="38" fill="${MC.cream}" ${S(3)}/><text y="14" text-anchor="middle" font-family="NSB" font-weight="800" font-size="40" fill="${MC.maroon}">${['७','॥','॥'][i] === '७' ? '१' : '॥'}</text></g>`).replace(/<text.*?<\/text>/s, `<text y="14" text-anchor="middle" font-family="NSB" font-weight="800" font-size="40" fill="${MC.maroon}">${['१', '२', '३'][i]}</text>`);
  g += at(lt, 227.0, 480, 400, chip(0, 0, 'साढ़ेसाती', MC.yellow, 28));
  g += at(lt, 230.4, 200, 150, chip(0, 0, 'ज्योतिष की मान्यता', MC.saffron, 20));
  g += fig(MAN, 800, FL + 40, 0.4, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 150, FL + 40, 0.38, false, { armF: -20, armB: -6, eyeOpen: blink(lt + 1) }, { skin: '#d9915a' });
  g += at(lt, 232.6, 800, 150, `<g><text text-anchor="middle" font-family="Hind" font-weight="700" font-size="46" fill="${MC.cream}">अलग</text></g>`.replace(/<g>.*<\/g>/s, chip(0, 0, 'अनुभव अलग', MC.blue, 20)));
  return g;
});
// 26 (235.44–249.31) patience; slow planet
const A26 = mkA(235.44, (lt) => {
  let g = bgPlain('#f7e2b0') + `<path d="M0,${FL} Q480,${FL - 60} 960,${FL}" fill="none" stroke="${INK}" stroke-width="4"/>`;
  g += at(lt, 235.8, 480, 70, chip(0, 0, 'धैर्य और मेहनत', MC.green, 30));
  g += fig(MAN, 200, FL + 20, 0.42, false, { armF: -40 + 20 * Math.sin(lt * 4), armB: -30 + 20 * Math.sin(lt * 4), eyeOpen: blink(lt), headTilt: 8 }) + fa(lt, 237.4, 238, `<g transform="translate(300,${FL - 40}) rotate(-8)"><path d="M-70,-20 L50,0" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M50,0 L90,50 L58,50Z" fill="#cfd6dc" ${S(3)}/></g>`);
  const px = lerp(120, 740, prog(lt, 240.4, 249));
  g += saturn(px, 200, 36, lt) + at(lt, 240.8, px, 280, chip(0, 0, 'धीमी चाल', MC.blue, 22)).replace('translate(', 'translate(');
  if (lt > 243.8) g += fig({ ...MAN, beard: true, bun: true, bunColor: '#f4f1ea', dhoti: MC.white }, lerp(-60, 560, ease(prog(lt, 243.8, 249))), FL + 30, 0.38, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 249, 2) }).replace('', '');
  if (lt > 246.5) g += at(lt, 246.6, 480, 130, T(0, 0, 'सब्र', 52, MC.maroon));
  return g;
});
// 27 (249.31–262.82) justice; scales
const A27 = mkA(249.31, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(480, 230, 240, 0.5);
  const tilt = lt < 260.3 ? 10 * Math.sin(lt * 1.4) : lerp(10, -14, ease(prog(lt, 260.3, 262)));
  g += scales(480, 270, 1.15, tilt);
  g += fig(SHANI, 130, FL + 40, 0.5, false, { armF: lt > 252.8 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 252.9, 200, 90, chip(0, 0, 'न्याय के देवता', MC.blue, 24));
  if (lt > 249.5 && lt < 252.6) g += at(lt, 249.6, 800, 130, T(0, 0, '?', 90, MC.red, 'Hind')) + at(lt, 249.9, 800, 300, `<path d="M-60,0 L60,0 M-30,-40 L30,40 M30,-40 L-30,40" stroke="${MC.red}" stroke-width="0"/>`);
  if (lt > 260.4) g += at(lt, 260.6, 800, 150, chip(0, 0, 'अच्छा कर्म', MC.green, 22)) + at(lt, 261.0, 800, 220, chip(0, 0, 'अच्छा फल', MC.yellow, 22));
  return g;
});
// 28 (262.82–267.89) don't fear: mend your karma
const A28 = mkA(262.82, (lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.5);
  g += fig(MAN, 300, FL + 40, 0.5, false, { armF: lt > 264.4 ? -100 : 8, armB: lt > 264.4 ? -100 : -6, eyeOpen: blink(lt) }) + fig(SHANI, 650, FL + 40, 0.55, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt < 264.4) g += at(lt, 263.1, 300, 90, `<path d="M-40,-30 L40,30 M40,-30 L-40,30" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`) + at(lt, 263.4, 300, 150, chip(0, 0, 'डर नहीं', MC.red, 24));
  else g += at(lt, 264.8, 300, 90, `<g>${lotus(0, 0, 0.5)}</g>`) + at(lt, 265.4, 300, 150, chip(0, 0, 'कर्म सुधारो', MC.green, 26));
  return g;
});
// 29 (267.89–278.84) the date
const A29 = mkA(267.89, (lt) => {
  let g = bgNight(lt);
  g += moon(250, 190, 90, 0.02) + `<circle cx="250" cy="190" r="92" fill="#120a24" opacity=".9"/>`;
  g += at(lt, 268.6, 250, 340, chip(0, 0, 'ज्येष्ठ अमावस्या', MC.yellow, 26));
  g += at(lt, 274.4, 690, 190, `<g><rect x="-150" y="-110" width="300" height="230" rx="18" fill="${MC.cream}" ${S(4)}/><rect x="-150" y="-110" width="300" height="60" rx="18" fill="${MC.red}" ${S(4)}/><text y="-66" text-anchor="middle" font-family="NSB" font-weight="800" font-size="30" fill="${MC.cream}">जून २०२७</text><text y="50" text-anchor="middle" font-family="NSB" font-weight="800" font-size="110" fill="${MC.maroon}">४</text></g>`);
  g += at(lt, 277.1, 690, 350, chip(0, 0, 'शुक्रवार', MC.saffron, 28));
  return g;
});
// 30 (278.84–291.41) panchang; Vat Savitri
const A30 = mkA(278.84, (lt) => {
  let g = bgPlain('#f7e2b0');
  g += at(lt, 279.2, 250, 200, `<g><rect x="-110" y="-110" width="220" height="230" rx="14" fill="${MC.cream}" ${S(4)}/>${Array.from({ length: 12 }, (_, i) => `<rect x="${-96 + (i % 4) * 50}" y="${-90 + Math.floor(i / 4) * 60}" width="40" height="46" rx="6" fill="${i === 5 ? MC.saffron : '#f2d99c'}" ${S(2)}/>`).join('')}</g>`);
  g += at(lt, 280.0, 250, 360, chip(0, 0, 'पंचांग', MC.blue, 28));
  g += fa(lt, 281.5, 282.5, `<g transform="translate(250,200)"><circle r="130" fill="none" stroke="${MC.red}" stroke-width="6" stroke-dasharray="10 10" opacity="${0.5 + 0.5 * Math.sin(lt * 3)}"/></g>`);
  g += at(lt, 283.9, 250, 440, chip(0, 0, 'अपने शहर का', MC.green, 22));
  g += tree(760, FL + 20, 0.9);
  g += at(lt, 287.6, 600, 150, chip(0, 0, 'वट सावित्री व्रत', MC.red, 24));
  g += fa(lt, 288.4, 289.2, fig(WOMAN, 560, FL + 40, 0.42, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }));
  return g;
});
// 31 (291.41–302.95) temple rituals
const A31 = mkA(291.41, (lt) => {
  let g = bgPlain('#f7e2b0') + temple(480, FL - 20, 0.8);
  g += fa(lt, 292.0, 293, fig(MAN, 140, FL + 40, 0.4, false, { armF: lt > 293 ? -100 : 8, armB: lt > 293 ? -100 : -6, legSwing: walk(lt, lt < 293), eyeOpen: blink(lt) }));
  const items: [number, number, string][] = [[294.3, 180, `<path d="M-30,-10 Q0,40 30,-10Z" fill="#d9a300" ${S(3)}/><path d="M-6,-10 q6,-22 0,-34" stroke="#d9a300" stroke-width="5" fill="none"/>`], [296.2, 330, `<circle r="34" fill="#1b1b1b" ${S(3)}/>${Array.from({ length: 8 }, (_, i) => `<circle cx="${-14 + (i % 4) * 9}" cy="${-6 + Math.floor(i / 4) * 12}" r="3" fill="#f6e7c1"/>`).join('')}`], [297.3, 480, `<rect x="-40" y="-40" width="80" height="70" fill="#1b1b1b" ${S(3)}/>`], [298.6, 630, '']];
  g += at(lt, items[0][0], 150, 300, items[0][2]) + at(lt, items[1][0], 780, 280, items[1][2]) + at(lt, items[2][0], 780, 380, items[2][2]);
  g += at(lt, 298.6, 150, 380, diya(0, 0, 1, lt));
  g += at(lt, 294.2, 150, 240, chip(0, 0, 'सरसों का तेल', MC.saffron, 20)) + at(lt, 296.2, 780, 210, chip(0, 0, 'तिल', MC.maroon, 20)) + at(lt, 297.4, 780, 440, chip(0, 0, 'काला कपड़ा', MC.blue, 20));
  return g;
});
// 32 (302.95–314.48) Shani Shingnapur village
const A32 = mkA(302.95, (lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 303.3, 480, 70, chip(0, 0, 'शनि शिंगणापुर', MC.blue, 30));
  g += at(lt, 306.0, 480, 130, chip(0, 0, 'अहमदनगर, महाराष्ट्र', MC.saffron, 20));
  for (let i = 0; i < 4; i++) g += fa(lt, 307 + i * 0.3, 307.6 + i * 0.3, `<g transform="translate(${130 + i * 230},${FL - 10})"><rect x="-70" y="-100" width="140" height="100" fill="#f2c96d" ${S(4)}/><path d="M-84,-100 L0,-160 L84,-100Z" fill="${MC.red}" ${S(4)}/></g>`).replace('', '');
  g += `<g transform="translate(480,${FL - 20})">${glow(0, -60, 100, 0.5)}<path d="M-50,0 L-40,-120 L40,-120 L50,0Z" fill="#1b1b24" ${S(4)}/></g>`.replace('', '') ;
  g += fig(MAN, 120, FL + 55, 0.3, false, P) + fig(WOMAN, 840, FL + 55, 0.3, true, P);
  return g;
});
// 33 (314.48–320.12) stone slab in the open sky, no roof
const A33 = mkA(314.48, (lt) => {
  let g = bgPlain('#cfe6f7', '#c9a25e') + cloud(200, 100, 1, '#fff') + cloud(740, 130, 0.8, '#fff') + sunFace(480, 80, 40);
  g += glow(480, 300, 160, 0.4) + `<path d="M410,${FL} L430,230 L470,215 L520,225 L552,${FL}Z" fill="#1b1b24" ${S(5)}/>`;
  g += at(lt, 315.2, 480, 330, `<path d="M-6,0 L6,0" stroke="#000"/>`).replace(/^.*$/s, '');
  g += at(lt, 315.5, 480, 120 + 0, `<path d="M-30,-8 q30,-30 60,0" stroke="${MC.yellow}" stroke-width="0"/>`).replace(/^.*$/s, '');
  g += at(lt, 316.0, 250, 330, chip(0, 0, 'काली शिला', MC.maroon, 24));
  if (lt > 317.4) g += at(lt, 317.5, 720, 300, `<path d="M-90,60 L0,-20 L90,60 M-90,60 L90,60" stroke="${INK}" stroke-width="6" fill="none"/>`) + at(lt, 318.0, 720, 300, `<path d="M-60,-60 L60,60 M60,-60 L-60,60" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/>`) + at(lt, 318.4, 720, 410, chip(0, 0, 'छत नहीं', MC.red, 24));
  return g;
});
// 34 (320.12–328.54) no doors; deity guards
const A34 = mkA(320.12, (lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  for (let i = 0; i < 3; i++) g += `<g transform="translate(${170 + i * 270},${FL - 10})"><rect x="-80" y="-130" width="160" height="130" fill="#f2c96d" ${S(4)}/><path d="M-96,-130 L0,-195 L96,-130Z" fill="${MC.red}" ${S(4)}/><rect x="-26" y="-80" width="52" height="80" fill="#2b170a"/></g>`;
  g += at(lt, 321.4, 480, 80, chip(0, 0, 'बिना दरवाज़े', MC.blue, 28));
  g += fa(lt, 324.8, 326, fig(SHANI, 480, FL + 70, 0.55, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }).replace('', '') + glow(480, 250, 180, 0.4)).replace(/opacity="([\d.]+)"/, 'opacity="$1"');
  return g;
});
// 35 (328.54–340.07) Kokilavan
const A35 = mkA(328.54, (lt) => {
  let g = bgForest(lt);
  g += at(lt, 328.9, 480, 60, chip(0, 0, 'कोकिलावन · मथुरा', MC.green, 26));
  g += fa(lt, 333.2, 334.4, glow(480, 260, 220, 0.5) + fig(KRISH, 280, FL + 40, 0.58, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }));
  g += fa(lt, 333.6, 334.6, fig(SHANI, 650, FL + 40, 0.55, true, { armF: -100, armB: -100, eyeOpen: 1 }));
  g += bird(130, 200, 0.5, Math.sin(lt * 6)) + bird(840, 170, 0.45, Math.sin(lt * 6 + 2));
  if (lt > 336.5) for (let i = 0; i < 8; i++) g += fig(i % 2 ? MAN : WOMAN, 70 + i * 120, FL + 100, 0.2, i > 3, { armF: -90, armB: -90 });
  g += at(lt, 335.5, 480, 480, chip(0, 0, 'दर्शन', MC.saffron, 24));
  return g;
});
// 36 (340.07–352.8) memory: mother's penance, son's sorrow, mirror
const A36 = mkA(340.07, (lt) => {
  let g = bgNight(lt, 'nightg') + glow(480, 250, 280, 0.4);
  g += fa(lt, 340.5, 341.5, fig(WOMAN, 480, FL + 40, 0.4, false, P));
  g += fa(lt, 345.9, 346.7, seated(CHHAYA, 200, FL - 40, 0.46, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, { skin: '#6b4a3c' }, MC.saffron)) + at(lt, 346.2, 200, 110, chip(0, 0, 'माँ की तपस्या', MC.green, 22));
  g += fa(lt, 347.4, 348.2, fig(SHANIK, 480, FL + 55, 0.38, false, P)) + at(lt, 347.6, 480, 150, heart(0, 0, 1.0, MC.red)) + at(lt, 348.0, 480, 220, chip(0, 0, 'बेटे का दुख', MC.red, 22));
  g += fa(lt, 349.0, 350, mirror(780, 230, 1.0) + fig(SHANI, 780, FL + 55, 0.0001, false, P)) + at(lt, 350.8, 780, 410, chip(0, 0, 'कर्मों का आईना', MC.yellow, 22));
  g += fa(lt, 349.6, 350.6, `<g transform="translate(780,230)">${fig({ ...SHANI }, 0, 55, 0.2, false, P).replace('', '')}</g>`);
  return g;
});
// 37 (352.8–361.89) Ganga in the sky, king's tapasya
const A37 = mkA(352.8, (lt) => {
  let g = bgNight(lt, 'nightg');
  g += `<path d="M-20,150 C200,80 300,230 480,160 S800,90 980,160" fill="none" stroke="#9cc3ea" stroke-width="46" stroke-linecap="round"/><path d="M-20,150 C200,80 300,230 480,160 S800,90 980,160" fill="none" stroke="#e8f4ff" stroke-width="8" stroke-dasharray="14 22" stroke-dashoffset="${-lt * 30}"/>`;
  g += at(lt, 353.4, 480, 60, chip(0, 0, 'आसमान की नदी', MC.blue, 26));
  g += ground('#3d2216') + fa(lt, 356.8, 357.8, seated({ skin: '#e2a46e', crown: 'king', beard: true, dhoti: MC.saffron, uttariya: MC.yellow }, 480, FL - 20, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.saffron)) + at(lt, 358.0, 480, 330, chip(0, 0, 'सालों की तपस्या', MC.green, 24));
  if (lt > 359.4) g += `<path d="M480,${150} C470,220 490,260 480,${FL - 190}" stroke="#9cc3ea" stroke-width="${22 * prog(lt, 359.4, 361)}" fill="none" stroke-linecap="round" opacity=".9"/>`;
  return g;
});
// 38 (361.89–372.07) next: Ganga's force, Shiva appears; title
const A38 = mkA(361.89, (lt) => {
  let g = bgNight(lt, 'nightg');
  const f = prog(lt, 361.9, 366);
  g += `<path d="M300,0 C300,200 330,${220 + 80 * f} 330,${FL - 20}" stroke="#9cc3ea" stroke-width="${50 + 20 * Math.sin(lt * 8)}" fill="none" opacity=".9"/>`;
  if (lt < 366) g += at(lt, 362.2, 700, 120, `<g><rect x="-120" y="-34" width="240" height="64" rx="20" fill="${MC.cream}" ${S(3)}/><path d="M-70,0 l30,0 M-30,-10 l30,10 l-30,10" stroke="${MC.red}" stroke-width="5" fill="none"/></g>`).replace(/^.*$/s, '') + `<path d="M340,${FL - 20} q60,-50 120,0 q60,50 120,0" stroke="#9cc3ea" stroke-width="10" fill="none" opacity="${f}"/>`;
  g += ground('#3d2216');
  if (lt > 365.9) g += fa(lt, 366, 367, glow(480, 260, 200, 0.6) + fig(SHIVA, 600, FL + 40, 0.55, true, { armF: -70, armB: -6, eyeOpen: blink(lt) }) + crescent(600, FL + 40 - 0.55 * 475, 18));
  if (lt > 368.6) g = g + at(lt, 368.7, 600, 90, T(0, 0, 'गंगा दशहरा', 60, MC.yellow)) + at(lt, 369.6, 600, 140, chip(0, 0, 'अगला वीडियो', MC.saffron, 26));
  return g;
});
// 39 (372.07–376.93) comment question
const A39 = mkA(372.07, (lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  g += seated(WOMAN, 260, FL - 20, 0.4, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + fig(SHANIK, 700, FL + 55, 0.42, true, { armF: -50, armB: -6, eyeOpen: blink(lt) }, { crown: 'king' });
  g += at(lt, 372.4, 480, 130, bubble(0, 0, 'कौन सी कहानी सुनी है?', 400, 28));
  g += at(lt, 375.4, 480, 480, chip(0, 0, 'कमेंट में लिखिए', MC.red, 28));
  return g;
});
// 40 (376.93–end) Jai Shanidev; Har Har Mahadev
const A40 = mkA(376.93, (lt) => {
  let g = bgNight(lt, 'nightg') + glow(480, 250, 300, 0.5);
  g += fig(SHANI, 300, FL + 50, 0.5, false, { armF: -60, armB: -6, eyeOpen: blink(lt) });
  if (lt < 377.9) g += at(lt, 377.0, 300, 70, T(0, 0, 'जय शनिदेव', 52, MC.yellow));
  g += fa(lt, 377.9, 378.6, fig(SHIVA, 680, FL + 50, 0.5, true, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + crescent(680, FL + 50 - 0.5 * 475, 16));
  if (lt >= 377.9) g += at(lt, 378.0, 680, 70, T(0, 0, 'हर हर महादेव', 52, MC.yellow)) + petals(lt, 11, 24);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 11.78, A1], [11.78, 19.55, A2], [19.55, 26.8, A3], [26.8, 40.57, A4], [40.57, 47.93, A5], [47.93, 58.1, A6], [58.1, 63.1, A7],
  [63.1, 73.25, A8], [73.25, 83.56, A9], [83.56, 92.91, A10], [92.91, 100.22, A11], [100.22, 108.65, A12], [108.65, 117.13, A13],
  [117.13, 130.31, A14], [130.31, 139.1, A15], [139.1, 146.33, A16], [146.33, 153.87, A17], [153.87, 166.74, A18], [166.74, 174.11, A19],
  [174.11, 186.56, A20], [186.56, 200.26, A21], [200.26, 210.55, A22], [210.55, 220.82, A23], [220.82, 226.16, A24], [226.16, 235.44, A25],
  [235.44, 249.31, A26], [249.31, 262.82, A27], [262.82, 267.89, A28], [267.89, 278.84, A29], [278.84, 291.41, A30], [291.41, 302.95, A31],
  [302.95, 314.48, A32], [314.48, 320.12, A33], [320.12, 328.54, A34], [328.54, 340.07, A35], [340.07, 352.8, A36], [352.8, 361.89, A37],
  [361.89, 372.07, A38], [372.07, 376.93, A39], [376.93, 381.1, A40],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
