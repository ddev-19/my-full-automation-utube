// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import { RAM, SITA, LAX, DASH } from './mb2';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, bowShape, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, chest, temple, chariot, horse, parrots, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  KRISH, ARJ, YUDH, BHISHMA, MUNI, QUEEN, MAN, WOMAN,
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

const KARNA = { skin: '#e0a06a', crown: 'king', dhoti: MC.yellow, uttariya: MC.maroon };
const INDRA = { skin: '#7fb0e0', crown: 'king', dhoti: MC.red, uttariya: MC.yellow };
const ELDER = { skin: '#d9a070', bun: true, bunColor: '#f4f1ea', beard: true, dhoti: MC.white, uttariya: MC.cream };
const ELDERW = { female: true, skin: '#d9a070' };
const ADH = { ...MAN, beard: true, uttariya: MC.blue };
const KUNTI = { female: true, skin: '#eab88a' };
const A = { armF: 8, armB: -6 };
const plate = (x: number, y: number, s: number, kind: 'gold' | 'food', lt = 0) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="12" rx="120" ry="34" fill="${MC.cream}" ${S(4)}/><ellipse cx="0" cy="6" rx="96" ry="24" fill="#f4e4c0" ${S(2)}/>`;
  if (kind === 'gold') {
    for (let i = 0; i < 9; i++) g += `<circle cx="${-64 + i * 16}" cy="${-4 - (i % 3) * 8}" r="${13 + (i % 2) * 3}" fill="${MC.yellow}" ${S(2.5)}/>`;
    g += `<path d="M-30,-30 l12,-14 l12,14 l-12,14Z" fill="${MC.red}" ${S(2)}/><path d="M20,-28 l10,-12 l10,12 l-10,12Z" fill="${MC.blue}" ${S(2)}/>`;
    for (let i = 0; i < 3; i++) { const a = lt * 3 + i * 2; g += `<path d="M${-60 + i * 60},${-60 - 6 * Math.sin(a)} l4,-12 l4,12 l12,4 l-12,4 l-4,12 l-4,-12 l-12,-4Z" fill="#fff6c8" opacity="${0.5 + 0.5 * Math.sin(a)}"/>`; }
  } else {
    g += `<ellipse cx="-30" cy="-6" rx="46" ry="20" fill="#fff8ec" ${S(3)}/><circle cx="50" cy="-8" r="22" fill="#e8b868" ${S(3)}/><circle cx="20" cy="-22" r="16" fill="#e8b868" ${S(3)}/><circle cx="-44" cy="-22" r="12" fill="${MC.green}" ${S(2)}/>`;
    g += `<path d="M-10,-50 q-8,-14 0,-26 M20,-52 q-8,-14 0,-26" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>`;
  }
  return g + `</g>`;
};
const hall = (lt: number) => bgPlain('#f9e3a8', '#c9922e') + `<rect x="0" y="12" width="${W}" height="70" fill="${MC.yellow}" ${S(3)}/>` + [0, 1, 2, 3, 4].map((i) => `<path d="M${90 + i * 190},${FL} L${90 + i * 190},110 Q${150 + i * 190},60 ${210 + i * 190},110 L${210 + i * 190},${FL}Z" fill="#f6d977" ${S(3)}/>`).join('') + glow(480, 240, 300, 0.35) + cloud(100 + 20 * Math.sin(lt), 440, 0.6) + cloud(860 - 20 * Math.sin(lt), 460, 0.6);
const drop = (lt: number, x: number, y: number, n = 6) => { let g = `<path d="M${x},${y} q10,40 -4,90" fill="none" stroke="#7ec3f0" stroke-width="6" stroke-linecap="round"/>`; for (let i = 0; i < n; i++) { const k = ((lt * 1.4 + i / n) % 1); g += `<circle cx="${x - 4 * k}" cy="${y + 90 * k}" r="4" fill="#9cd6ff"/>`; } return g; };
const sesame = (x: number, y: number) => [0, 1, 2, 3, 4].map((i) => `<ellipse cx="${x + i * 9 - 18}" cy="${y + (i % 2) * 6}" rx="4" ry="2.5" fill="${INK}"/>`).join('');
const anc = (o: any, x: number, y: number, s: number, lt: number, i = 0, o2 = 0.65) => glow(x, y - 230 * s, 110 * s * 2, 0.7 * o2) + `<g opacity="${o2}">${fig({ ...o, skin: '#f5ead0' }, x, y + 6 * Math.sin(lt * 2 + i), s, false, { ...A, eyeOpen: 0.15 })}</g>`;
const home = (x: number, base: number, s = 1) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-90" y="-120" width="180" height="120" fill="#e7b374" ${S(4)}/><path d="M-110,-120 L0,-200 L110,-120Z" fill="${MC.red}" ${S(4)}/><rect x="-22" y="-70" width="44" height="70" fill="#5a2a1a" ${S(3)}/><rect x="40" y="-90" width="34" height="34" fill="${MC.yellow}" ${S(3)}/></g>`;
const cow = (x: number, y: number, s: number, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-60" rx="70" ry="38" fill="#fff8ec" ${S(4)}/>` + [-44, -16, 20, 46].map((l, i) => `<rect x="${l - 6}" y="-34" width="12" height="${42 + 3 * Math.sin(t * 6 + i)}" fill="#fff8ec" ${S(3)}/>`).join('') + `<ellipse cx="-86" cy="-76" rx="26" ry="22" fill="#fff8ec" ${S(4)}/><path d="M-100,-96 l-8,-18 M-76,-96 l4,-20" stroke="${INK}" stroke-width="5"/><circle cx="-92" cy="-80" r="3" fill="${INK}"/><ellipse cx="-30" cy="-70" rx="16" ry="12" fill="#c98a5a"/></g>`;
const dog = (x: number, y: number, s: number, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-40" rx="46" ry="24" fill="#d9a060" ${S(4)}/>` + [-30, 28].map((l, i) => `<rect x="${l - 6}" y="-24" width="12" height="${28 + 2 * Math.sin(t * 6 + i)}" fill="#d9a060" ${S(3)}/>`).join('') + `<circle cx="-54" cy="-56" r="19" fill="#d9a060" ${S(4)}/><path d="M-64,-72 l-4,-16 l14,8Z" fill="#a8703a" ${S(3)}/><path d="M44,-50 q20,-18 14,-38" fill="none" stroke="#d9a060" stroke-width="9"/></g>`;
const crow = (x: number, y: number, s: number, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-24" rx="40" ry="22" fill="${INK}"/><circle cx="-38" cy="-40" r="16" fill="${INK}"/><path d="M-52,-42 l-22,6 l22,6Z" fill="#6b5a40"/><path d="M36,-22 l36,${8 + 4 * Math.sin(t * 8)} l-30,-18Z" fill="${INK}"/><circle cx="-42" cy="-44" r="3" fill="#fff"/><path d="M-6,-6 l0,22 M8,-6 l0,22" stroke="${INK}" stroke-width="4"/></g>`;
const pinda = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">${[-26, 0, 26].map((o, i) => `<circle cx="${o}" cy="${-14 - (i === 1 ? 14 : 0)}" r="${i === 1 ? 20 : 17}" fill="#f4e4c0" ${S(3)}/>`).join('')}<path d="M-50,6 Q0,18 50,6" stroke="${INK}" stroke-width="3" fill="none"/></g>`;
const cal = (x: number, y: number, s: number, day: string, col = MC.red, hi = false) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="-70" width="120" height="140" rx="12" fill="${MC.cream}" ${S(4)}/><rect x="-60" y="-70" width="120" height="38" rx="12" fill="${col}" ${S(4)}/>${T(0, 40, day, 56, hi ? MC.red : INK)}</g>`;
const wheel = (x: number, y: number, r: number, rot: number, hiIdx: number, col: string) => { let g = `<g transform="translate(${x},${y}) rotate(${rot})">`; for (let i = 0; i < 16; i++) { const a0 = (i * 22.5 - 11.25) * Math.PI / 180, a1 = (i * 22.5 + 11.25) * Math.PI / 180; g += `<path d="M0,0 L${(r * Math.cos(a0)).toFixed(1)},${(r * Math.sin(a0)).toFixed(1)} A${r},${r} 0 0,1 ${(r * Math.cos(a1)).toFixed(1)},${(r * Math.sin(a1)).toFixed(1)}Z" fill="${i === hiIdx ? col : i % 2 ? MC.cream : '#f2d99c'}" ${S(2)}/>`; } return g + `</g><circle cx="${x}" cy="${y}" r="16" fill="${MC.maroon}" ${S(3)}/><path d="M${x},${y - r - 4} l-12,-22 l24,0Z" fill="${MC.red}" ${S(2)}/>`; };
const lamp = (lt: number) => diya(480, FL + 20, 1.2, lt);
const gate = (x: number) => `<g transform="translate(${x},${FL})"><rect x="-120" y="-220" width="30" height="220" fill="#a0603a" ${S(4)}/><rect x="90" y="-220" width="30" height="220" fill="#a0603a" ${S(4)}/><path d="M-140,-220 Q0,-300 140,-220Z" fill="${MC.red}" ${S(4)}/></g>`;
const sky = (c1 = '#f7d9a6') => `<rect width="${W}" height="${H}" fill="${c1}"/>`;

// 1 heavenly palace, hungry Karna before gold plate
const S1 = mk((lt) => {
  let g = hall(lt);
  g += seated(KARNA, 330, FL - 30, 0.5, false, { armF: lt > 4 ? -30 : 20, armB: 10, headTilt: 12, eyeOpen: blink(lt) }, {}, MC.red);
  g += plate(560, FL + 20, 1.2, 'gold', lt);
  g += at(lt, 0.5, 480, 70, chip(0, 0, 'स्वर्ग', MC.blue, 28));
  g += at(lt, 3.6, 330, 120, bubble(0, 0, 'भूख…', 160, 30, MC.maroon));
  return g;
});
// 2 plate of gold, "I need grain"
const S2 = mk((lt) => {
  let g = hall(lt) + glow(480, 330, 200 + 15 * Math.sin(lt * 3), 0.6);
  g += plate(600, FL + 10, 1.5, 'gold', lt);
  g += seated(KARNA, 250, FL - 30, 0.55, false, { armF: lt > 6 ? -70 + sway(lt, 10, 6) : 20, armB: 10, headTilt: lt > 6 ? -8 : 10, eyeOpen: blink(lt) }, {}, MC.red);
  g += at(lt, 0.4, 600, 150, chip(0, 0, 'सोना', MC.yellow, 30));
  if (lt > 6.2) g += at(lt, 6.2, 280, 100, bubble(0, 0, 'मुझे अन्न चाहिए', 300, 28, INK));
  return g;
});
// 3 Karna the donor + title
const S3 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 110, 50);
  const t = lt > 6.5;
  g += fig(KARNA, t ? 250 : 480, FL + 30, 0.55, false, { ...A, eyeOpen: blink(lt) });
  g += at(lt, 2.3, t ? 250 : 480, 100, chip(0, 0, 'दानवीर कर्ण', MC.maroon, 28));
  if (t) g += moon(740, 190, 56, 0.5) + at(lt, 6.8, 700, 330, T(0, 0, 'पितृ पक्ष', 66, MC.red)) + diya(840, FL + 10, 0.9, lt);
  return g;
});
// 4 generations of ancestors
const S4 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 220, 360, 0.35);
  const row: [any, number, number, number][] = [[ELDER, 130, 0.36, 0.8], [ELDERW, 250, 0.38, 0.8], [{ ...MAN, beard: true }, 400, 0.44, 0.9], [WOMAN, 520, 0.45, 0.9], [MAN, 690, 0.5, 1], [KUNTI, 790, 0.5, 1]];
  row.forEach(([o, x, s, op], i) => { const t0 = 0.4 + i * 0.5; if (i < 2) g += fade(prog(lt, t0, t0 + 0.4), anc(o, x, FL + 30, s, lt, i, 0.55)); else g += fade(prog(lt, t0, t0 + 0.4), fig(o, x, FL + 30, s, false, { ...A, eyeOpen: blink(lt + i) })); });
  g += at(lt, 1.4, 190, 120, chip(0, 0, 'दादा-दादी', MC.saffron, 22)) + at(lt, 2.8, 460, 100, chip(0, 0, 'माता-पिता', MC.green, 22)) + at(lt, 4.6, 700, 100, chip(0, 0, 'हम', MC.blue, 24));
  g += at(lt, 0.2, 480, 40, chip(0, 0, 'पितृ = पूर्वज', MC.red, 24));
  return g;
});
// 5 pakhwara: moon waxing to new moon, 15 days
const S5 = mk((lt) => {
  let g = bgNight(lt);
  const p = ease(prog(lt, 1.2, 9));
  g += moon(480, 190, 80, lerp(0.5, 0.98, p));
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'पक्ष = पखवाड़ा', MC.saffron, 26));
  for (let i = 0; i < 15; i++) g += fade(prog(lt, 1.4 + i * 0.3, 1.8 + i * 0.3), `<circle cx="${190 + i * 40}" cy="340" r="13" fill="${i < 14 ? MC.yellow : INK}" stroke="${MC.cream}" stroke-width="3"/>`);
  g += at(lt, 5.4, 480, 410, chip(0, 0, 'लगभग १५ दिन', MC.green, 26));
  g += at(lt, 8.6, 200, 190, chip(0, 0, 'पूर्णिमा', MC.cream, 20, ) ) + at(lt, 9.6, 760, 190, chip(0, 0, 'अमावस्या', MC.maroon, 20));
  return g;
});
// 6 tarpan at the river ghat
const S6 = mk((lt) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#e7c98a"/><rect x="0" y="${FL - 24}" width="${W}" height="6" fill="${INK}"/>`;
  g += sunFace(780, 110, 44);
  g += fig(MAN, 330, FL + 50, 0.5, false, { armF: -100, armB: -100, headTilt: -8, eyeOpen: blink(lt) });
  g += drop(lt, 360, FL - 200, 6) + at(lt, 0.8, 300, FL - 40, `<ellipse rx="44" ry="14" fill="#c98a5a" ${S(3)}/>${sesame(0, -2)}`);
  g += fig(WOMAN, 540, FL + 50, 0.46, false, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.4, 330, 110, chip(0, 0, 'जल', MC.blue, 26)) + at(lt, 1.0, 480, 80, chip(0, 0, 'तिल', MC.maroon, 26));
  g += at(lt, 1.8, 740, 330, chip(0, 0, 'तर्पण', MC.red, 30));
  return g;
});
// 7 shraddha: offering with devotion
const S7 = mk((lt) => {
  let g = bgPlain('#fbe9c0') + glow(480, 230, 300, 0.4);
  g += fig(WOMAN, 300, FL + 40, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.15 }) + fig(MAN, 660, FL + 40, 0.5, true, { armF: -100, armB: -100, eyeOpen: 0.15 });
  g += plate(480, FL + 30, 1, 'food', lt) + diya(400, FL + 30, 0.8, lt) + diya(560, FL + 30, 0.8, lt + 1);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'श्राद्ध', MC.red, 34));
  if (lt > 3) g += at(lt, 3.2, 480, 160, `<g transform="scale(${1 + 0.05 * Math.sin(lt * 4)})"><path d="M0,30 C-60,-20 -30,-60 0,-26 C30,-60 60,-20 0,30Z" fill="${MC.red}" ${S(4)}/></g>`) + at(lt, 3.6, 480, 230, chip(0, 0, 'श्रद्धा', MC.saffron, 28));
  return g;
});
// 8 dates
const S8 = mk((lt) => {
  let g = bgNight(lt) + at(lt, 0.2, 480, 60, chip(0, 0, 'इस साल', MC.blue, 26));
  g += at(lt, 2.0, 250, 250, cal(0, 0, 1.4, '१६', MC.saffron)) + at(lt, 2.4, 250, 390, chip(0, 0, 'शुरुआत · सितंबर', MC.saffron, 20));
  g += at(lt, 4.8, 710, 250, cal(0, 0, 1.4, '२९', MC.maroon)) + at(lt, 5.2, 710, 390, chip(0, 0, 'सर्वपितृ अमावस्या', MC.maroon, 20));
  g += `<path d="M360,250 L600,250" stroke="${MC.cream}" stroke-width="6" stroke-dasharray="14 12" opacity="${prog(lt, 4.8, 5.6)}"/>`;
  g += moon(480, 150, 34, 0.98);
  return g;
});
// 9 ancestors come near home
const S9 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>` + home(700, FL + 10, 1.4) + diya(560, FL + 30, 0.8, lt);
  const k = ease(prog(lt, 0.6, 5));
  [ELDER, ELDERW, MUNI].forEach((o, i) => { g += fade(prog(lt, 0.4 + i * 0.5, 1 + i * 0.5), anc(o, lerp(120, 230 + i * 100, k), lerp(200, FL + 20, k), 0.34, lt, i, 0.7)); });
  g += at(lt, 3, 280, 90, chip(0, 0, 'माना जाता है', MC.yellow, 26)) + at(lt, 6.5, 480, 140, chip(0, 0, 'जल और अन्न की आशा', MC.saffron, 22));
  return g;
});
// 10 Garuda Purana, faith
const S10 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 260, 0.5) + book(480, 250, 1.4, 0.6 + 0.2 * Math.sin(lt * 2));
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'गरुड़ पुराण', MC.maroon, 30));
  g += at(lt, 5.2, 480, 400, chip(0, 0, 'आस्था की बात', MC.green, 30));
  return g;
});
// 11 each family their own way
const S11 = mk((lt) => {
  let g = bgPlain('#fbe9c0') + glow(480, 230, 280, 0.4);
  const fams = [[MAN, WOMAN, 190], [{ ...MAN, beard: true, uttariya: MC.red }, { ...WOMAN, skin: '#eab88a' }, 480], [{ ...MAN, uttariya: MC.blue }, WOMAN, 770]];
  fams.forEach(([m, w, x], i) => { g += fade(prog(lt, i * 0.5, i * 0.5 + 0.5), fig(m, x - 50, FL + 40, 0.42, false, { armF: -90, armB: -90, eyeOpen: 0.15 }) + fig(w, x + 50, FL + 40, 0.4, true, { armF: -90, armB: -90, eyeOpen: 0.15 }) + diya(x, FL + 40, 0.5, lt + i)); });
  if (lt > 4.5) g += at(lt, 4.6, 480, 110, `<g transform="scale(${1 + 0.05 * Math.sin(lt * 4)})"><path d="M0,30 C-60,-20 -30,-60 0,-26 C30,-60 60,-20 0,30Z" fill="${MC.red}" ${S(4)}/></g>`) + at(lt, 5.2, 480, 160, chip(0, 0, 'सच्ची याद', MC.red, 28));
  return g;
});
// 12 Karna donates gold
const S12 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(KARNA, 220, FL + 40, 0.55, false, { armF: -60 + sway(lt, 14, 5), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 220, 90, chip(0, 0, 'कर्ण · महाभारत', MC.maroon, 24));
  const crowd = [MAN, WOMAN, { ...MAN, beard: true }, { ...WOMAN, skin: '#eab88a' }, MAN];
  crowd.forEach((o, i) => { g += fade(prog(lt, 1 + i * 0.4, 1.5 + i * 0.4), fig(o, 520 + i * 100, FL + 40 + (i % 2) * 20, 0.34, true, { armF: -70 + sway(lt, 8, 3, ), armB: -6, eyeOpen: blink(lt + i) })); });
  for (let i = 0; i < 8; i++) { const k = ((lt * 0.7 + i / 8) % 1); g += `<circle cx="${lerp(300, 560 + (i % 5) * 90, k)}" cy="${300 - 80 * Math.sin(Math.PI * k) + 30 * k}" r="10" fill="${MC.yellow}" ${S(2)}/>`; }
  g += at(lt, 7, 620, 130, chip(0, 0, 'कोई खाली हाथ नहीं', MC.green, 22));
  return g;
});
// 13 death -> heaven
const S13 = mk((lt) => {
  let g = bgBattle(lt) + army(-1, lt, FL - 40, 4) + army(1, lt, FL - 40, 4);
  const up = ease(prog(lt, 1.8, 4.4));
  if (lt < 1.8) g += fig(KARNA, 480, FL + 60, 0.55, false, { armF: 30, armB: 10, headTilt: 18, eyeOpen: 0.2 });
  else { g += glow(480, lerp(300, 100, up), 140, 0.9) + fade(1 - up * 0.3, fig(KARNA, 480, lerp(FL + 60, 260, up), 0.55 * lerp(1, 0.7, up), false, { armF: -100, armB: -100, eyeOpen: 0.2 })); g += cloud(480, lerp(540, 330, up), 1.2); }
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'युद्ध में मृत्यु', MC.red, 24));
  if (lt > 3.4) g += at(lt, 3.4, 480, 130, chip(0, 0, 'स्वर्ग', MC.blue, 28));
  return g;
});
// 14 not in original text -> folk tale
const S14 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 260, 0.4);
  g += at(lt, 0.4, 260, 270, `<g>${book(0, 0, 1.2, 0.2)}</g>`) + at(lt, 0.6, 260, 90, chip(0, 0, 'महाभारत मूल पाठ', MC.maroon, 22));
  g += at(lt, 2.0, 260, 370, `<path d="M-40,-30 L40,30 M40,-30 L-40,30" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`);
  g += at(lt, 4.0, 640, 270, `<rect x="-130" y="-60" width="260" height="130" rx="30" fill="${MC.cream}" ${S(4)}/><rect x="-142" y="-70" width="24" height="150" rx="12" fill="${MC.red}" ${S(3)}/><rect x="118" y="-70" width="24" height="150" rx="12" fill="${MC.red}" ${S(3)}/>${[0, 1, 2].map((i) => `<line x1="-90" y1="${-24 + i * 30}" x2="90" y2="${-24 + i * 30}" stroke="${MC.maroon}" stroke-width="4"/>`).join('')}`);
  g += at(lt, 4.3, 640, 90, chip(0, 0, 'लोक कथा', MC.saffron, 30));
  g += fig(ELDER, 860, FL + 40, 0.36, true, { armF: -60 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt) });
  return g;
});
// 15 Karna gets gold & jewels, surprised
const S15 = mk((lt) => {
  let g = hall(lt);
  g += seated(KARNA, 300, FL - 30, 0.52, false, { armF: lt > 6.4 ? -80 : 20, armB: 10, headTilt: lt > 6.4 ? -10 : 5, eyeOpen: 1 }, {}, MC.red);
  g += plate(580, FL + 20, 1.3, 'gold', lt) + at(lt, 0.8, 580, 270, chip(0, 0, 'सोना + गहने', MC.yellow, 26));
  if (lt > 6.4) g += at(lt, 6.4, 300, 100, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 40, MC.red, 'Hind')}`);
  return g;
});
// 16 Indra explains
const S16 = mk((lt) => {
  let g = hall(lt);
  g += fig(KARNA, 220, FL + 40, 0.5, false, { armF: lt < 5 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(INDRA, 700, FL + 40, 0.52, true, { armF: -70 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.3, 700, 90, chip(0, 0, 'इंद्र', MC.blue, 26));
  if (lt > 1.5 && lt < 5.5) g += at(lt, 1.5, 250, 110, bubble(0, 0, 'सोना क्यों?', 220, 28));
  return g;
});
const S16b = mk((lt) => {
  let g = hall(lt);
  g += fig(KARNA, 220, FL + 40, 0.5, false, { ...A, eyeOpen: blink(lt) });
  g += fig(INDRA, 700, FL + 40, 0.52, true, { armF: -70 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt + 1) });
  for (let i = 0; i < 6; i++) g += at(lt, 0.6 + i * 0.35, 330 + i * 50, 250 - (i % 2) * 40, `<circle r="14" fill="${MC.yellow}" ${S(3)}/>`);
  g += at(lt, 0.6, 480, 130, chip(0, 0, 'सोना · चाँदी · हीरे का दान', MC.yellow, 24));
  if (lt > 3.9) g += at(lt, 3.9, 480, 270, plate(0, 0, 0.8, 'food', lt)) + at(lt, 4.3, 480, 255, `<path d="M-34,-34 L34,34 M34,-34 L-34,34" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`) + at(lt, 4.6, 480, 360, chip(0, 0, 'पूर्वजों के नाम भोजन नहीं', MC.maroon, 24));
  return g;
});
// 17 what you give is on your plate
const S17 = mk((lt) => {
  let g = hall(lt) + glow(480, 330, 220, 0.6);
  g += plate(480, FL + 10, 1.8, 'gold', lt);
  g += fig(INDRA, 780, FL + 40, 0.48, true, { armF: -60, armB: -6, eyeOpen: blink(lt) });
  g += fig(KARNA, 180, FL + 40, 0.48, false, { armF: lt > 5.4 ? -80 : 8, armB: -6, headTilt: 8, eyeOpen: blink(lt) });
  g += at(lt, 1.0, 480, 180, chip(0, 0, 'जो दिया वही मिला', MC.red, 28));
  if (lt > 5.2) g += at(lt, 5.2, 180, 100, bubble(0, 0, 'मैं कैसे जानता?', 280, 26));
  return g;
});
// 18 Karna's upbringing: Adhirath, Radha, Kunti
const S18 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + tree(80, FL - 10, 0.5) + tree(890, FL - 10, 0.5);
  g += fig(ADH, 240, FL + 40, 0.46, false, { ...A, eyeOpen: blink(lt) }) + fig(WOMAN, 360, FL + 40, 0.44, false, { ...A, eyeOpen: blink(lt + 1) }) + fig({ ...KARNA, crown: 'none' }, 300, FL + 80, 0.22, false, { ...A });
  g += at(lt, 0.4, 240, 110, chip(0, 0, 'अधिरथ', MC.blue, 22)) + at(lt, 0.9, 380, 160, chip(0, 0, 'राधा', MC.red, 22));
  if (lt > 4.7) g += fade(prog(lt, 4.7, 5.5), glow(740, 240, 140, 0.6) + fig(KUNTI, 740, FL + 40, 0.5, true, { ...A, eyeOpen: blink(lt) })) + at(lt, 5.2, 740, 100, chip(0, 0, 'असली माँ कुंती', MC.maroon, 22));
  if (lt > 7) g += at(lt, 7, 560, 260, chip(0, 0, 'बहुत देर से', MC.saffron, 22));
  return g;
});
// 19 Indra gives a chance: return to earth for 16 days
const S19 = mk((lt) => {
  let g = bgPlain('#cfe3f5', '#e8f2fb') + cloud(200, 120, 1.2) + cloud(760, 160, 1.4) + cloud(480, 440, 1.6);
  g += fig(INDRA, 700, FL + 20, 0.5, true, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  const k = ease(prog(lt, 2.2, 6));
  g += fig(KARNA, 300, lerp(FL + 10, FL + 90, k), 0.5 * lerp(1, 0.8, k), false, { ...A, eyeOpen: blink(lt) });
  g += at(lt, 0.8, 700, 100, chip(0, 0, 'एक मौका', MC.blue, 28));
  if (lt > 3) g += at(lt, 3, 300, 100, badge(0, 0, '१६', 'दिन', MC.red, 0.8));
  return g;
});
// 20 Karna feeds hungry on earth
const S20 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(KARNA, 260, FL + 40, 0.52, false, { armF: -50 + sway(lt, 10, 4), armB: -30, eyeOpen: blink(lt) });
  g += plate(340, FL + 90, 0.5, 'food', lt);
  [[{ ...MAN, beard: true }, 560], [WOMAN, 680], [{ ...MAN, uttariya: MC.red }, 800]].forEach(([o, x], i) => { g += fade(prog(lt, 1 + i * 0.8, 1.6 + i * 0.8), fig(o, x as number, FL + 50, 0.34, true, { armF: -50, armB: -30, eyeOpen: blink(lt + i) })); });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'धरती पर', MC.green, 28)) + at(lt, 2.6, 680, 120, chip(0, 0, 'भूखों को भोजन', MC.saffron, 22));
  if (lt > 3.8) g += `<g>${drop(lt, 300, FL - 190, 5)}</g>` + at(lt, 3.8, 300, 100, chip(0, 0, 'जल अर्पण', MC.blue, 22));
  if (lt > 6.4) g += at(lt, 6.4, 700, 300, chip(0, 0, 'अन्न दान', MC.maroon, 22));
  return g;
});
// 21 Karna returns, finally gets food
const S21 = mk((lt) => {
  let g = hall(lt);
  g += seated(KARNA, 300, FL - 30, 0.52, false, { armF: lt > 4 ? -60 : 20, armB: 10, eyeOpen: blink(lt) }, {}, MC.red);
  g += plate(580, FL + 20, 1.3, lt < 2.3 ? 'gold' : 'food', lt) + glow(580, 380, 120 * prog(lt, 2, 3), 0.8);
  g += at(lt, 0.2, 480, 70, chip(0, 0, '१६ दिन बाद · स्वर्ग', MC.blue, 24));
  if (lt > 3.0) g += at(lt, 3.0, 480, 150, chip(0, 0, 'अब अन्न मिला', MC.green, 28));
  return g;
});
// 22 16 days became pitru paksha
const S22 = mk((lt) => {
  let g = bgNight(lt) + at(lt, 0.3, 480, 70, chip(0, 0, 'माना जाता है', MC.yellow, 26));
  for (let i = 0; i < 16; i++) { const x = 130 + (i % 8) * 100, y = 190 + Math.floor(i / 8) * 100; g += fade(prog(lt, 0.3 + i * 0.07, 0.6 + i * 0.07), `<circle cx="${x}" cy="${y}" r="34" fill="${MC.cream}" ${S(3)}/>${T(x, y + 12, String(i + 1), 32, MC.maroon, 'Hind')}`); }
  g += at(lt, 2.2, 480, 430, chip(0, 0, '१६ दिन = पितृ पक्ष', MC.saffron, 32));
  return g;
});
// 23 two forms: 16 vs 15
const S23 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + at(lt, 0.2, 480, 60, chip(0, 0, 'कथा के दो रूप', MC.red, 32));
  g += at(lt, 2.4, 260, 270, badge(0, 0, '१६', 'लोक कथा', MC.saffron, 1.3)) + at(lt, 6.0, 700, 270, badge(0, 0, '१५', 'आज की गिनती', MC.blue, 1.3));
  g += at(lt, 4.2, 480, 280, T(0, 0, 'बनाम', 28, INK));
  return g;
});
// 24 two panchang starts
const S24 = mk((lt) => {
  let g = bgNight(lt) + at(lt, 0.2, 480, 60, chip(0, 0, 'पंचांग', MC.saffron, 30));
  g += wheel(250, 270, 130, lerp(0, -60, ease(prog(lt, 0.4, 3))), 0, MC.saffron) + at(lt, 0.8, 250, 440, chip(0, 0, 'पूर्णिमा से', MC.yellow, 24));
  g += wheel(710, 270, 130, lerp(0, -60, ease(prog(lt, 2.4, 5))), 1, MC.green) + at(lt, 3.0, 710, 440, chip(0, 0, 'प्रतिपदा से', MC.green, 24));
  if (lt > 4.6) g += at(lt, 4.6, 480, 130, chip(0, 0, 'एक दिन का फ़र्क', MC.red, 26));
  return g;
});
// 25 Bhishma teaches Yudhishthira
const S25 = mk((lt) => {
  let g = bgForest(lt) + glow(300, 250, 200, 0.4);
  g += fig(BHISHMA, 280, FL + 50, 0.52, false, { armF: -70 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt) }) + fig(YUDH, 640, FL + 50, 0.48, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.4, 280, 90, chip(0, 0, 'भीष्म पितामह', MC.saffron, 24)) + at(lt, 1.2, 640, 110, chip(0, 0, 'युधिष्ठिर', MC.green, 24));
  g += at(lt, 4.5, 480, 190, chip(0, 0, 'अनुशासन पर्व', MC.maroon, 24));
  g += at(lt, 7, 480, 260, plate(0, 0, 0.5, 'food', lt));
  return g;
});
// 26 old tradition
const S26 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + temple(480, FL, 0.8);
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'परंपरा पुरानी है', MC.maroon, 30));
  g += fig(ELDER, 200, FL + 40, 0.44, false, { armF: -70 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt) }) + fig(KARNA, 790, FL + 40, 0.44, true, { ...A, eyeOpen: blink(lt) });
  if (lt > 3.4) g += at(lt, 3.4, 790, 120, chip(0, 0, 'कर्ण की कथा', MC.saffron, 22));
  return g;
});
// 27 Gaya: Rama Sita Lakshman learn of Dasharatha's death
const S27 = mk((lt) => {
  let g = bgForest(lt);
  const x = (i: number) => lerp(-100 - i * 90, 280 + i * 130, ease(prog(lt, 3, 8)));
  g += fig(RAM, x(2), FL + 50, 0.44, false, { ...A, legSwing: walk(lt, lt < 8, 0) }) + fig(SITA, x(1), FL + 50, 0.42, false, { ...A, legSwing: walk(lt, lt < 8, 1) }) + fig(LAX, x(0) - 40, FL + 50, 0.42, false, { ...A, legSwing: walk(lt, lt < 8, 2) });
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'वनवास', MC.green, 26));
  if (lt < 3) g += at(lt, 0.8, 700, 280, fade(0.75, fig({ ...DASH }, 0, 0, 0.36, true, { ...A, eyeOpen: 0.15 })) + glow(0, -150, 90, 0.5)) + at(lt, 1.2, 700, 110, chip(0, 0, 'राजा दशरथ', MC.blue, 22));
  if (lt > 7.7) g += at(lt, 7.7, 700, 110, chip(0, 0, 'गया', MC.red, 30));
  return g;
});
// 28 Sita makes sand pinda by Phalgu
const S28 = mk((lt) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#e7d3a0"/><rect x="0" y="${FL - 34}" width="${W}" height="6" fill="${INK}"/>`;
  g += at(lt, 0.2, 480, 60, chip(0, 0, 'फल्गु नदी', MC.blue, 26));
  const ram = lt < 3 ? lerp(300, -100, ease(prog(lt, 0.6, 3))) : -100;
  g += fig(RAM, ram, FL + 50, 0.44, true, { ...A, legSwing: walk(lt, lt < 3, 0) });
  g += fig(SITA, 560, FL + 50, 0.48, false, { armF: lt > 4.6 ? -30 : 8, armB: lt > 4.6 ? -30 : -6, headTilt: lt > 4.6 ? 10 : 0, eyeOpen: blink(lt) });
  g += at(lt, 7.4, 720, FL + 40, pinda(0, 0, 1.2)) + at(lt, 2.0, 320, 110, bubble(0, 0, 'समय निकल रहा है', 300, 24)) + at(lt, 7.6, 760, 300, chip(0, 0, 'रेत का पिंड', MC.saffron, 24));
  if (lt > 9) g += glow(720, FL - 40, 80, 0.7);
  return g;
});
// 29 Puranic tradition, not Valmiki; Gaya special
const S29 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(300, 250, 220, 0.4) + book(300, 260, 1.4, 0.4);
  g += at(lt, 0.3, 300, 100, chip(0, 0, 'पुराणों की परंपरा', MC.maroon, 24));
  g += at(lt, 2.4, 300, 420, chip(0, 0, 'वाल्मीकि रामायण में नहीं', MC.red, 20));
  g += at(lt, 5.8, 700, 200, temple(0, 120, 0.6)) + at(lt, 6.0, 700, 100, chip(0, 0, 'गया, बिहार', MC.blue, 26)) + at(lt, 7.6, 700, 360, pinda(0, 0, 1.3));
  return g;
});
// 30 tarpan facing south
const S30 = mk((lt) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#e7c98a"/>`;
  g += fig(MAN, 400, FL + 50, 0.55, true, { armF: -100, armB: -100, headTilt: -8, eyeOpen: blink(lt) });
  g += drop(lt, 455, FL - 230, 6) + at(lt, 0.8, 440, FL - 60, `<ellipse rx="44" ry="14" fill="#c98a5a" ${S(3)}/>${sesame(0, -2)}`);
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'सुबह स्नान', MC.blue, 24));
  g += at(lt, 3.5, 780, 200, `<circle r="50" fill="${MC.cream}" ${S(3)}/><path d="M0,-30 L0,30 M0,30 l-14,-16 M0,30 l14,-16" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/>`) + at(lt, 3.7, 780, 290, chip(0, 0, 'दक्षिण दिशा', MC.red, 24));
  g += at(lt, 6.4, 220, 160, chip(0, 0, 'तिल + जल', MC.maroon, 24));
  return g;
});
// 31 food made; portions for cow, dog, crow
const S31 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + home(140, FL + 10, 1.1);
  g += at(lt, 0.2, 480, 60, chip(0, 0, 'पूर्वज की पसंद का खाना', MC.saffron, 24));
  g += plate(380, FL + 30, 1.2, 'food', lt);
  g += at(lt, 3.2, 560, FL + 30, cow(0, 0, 0.6, lt)) + at(lt, 4.4, 700, FL + 30, dog(0, 0, 0.7, lt)) + at(lt, 6.0, 820, FL - 30, crow(0, 0, 0.8, lt));
  g += at(lt, 3.4, 560, 190, chip(0, 0, 'गाय', MC.green, 20)) + at(lt, 4.6, 700, 250, chip(0, 0, 'कुत्ता', MC.maroon, 20)) + at(lt, 6.2, 820, 190, chip(0, 0, 'कौआ', INK, 20));
  return g;
});
// 32 crow carries food to ancestors; feeding needy
const S32 = mk((lt) => {
  let g = bgPlain('#fbe9c0') + glow(800, 120, 160, 0.7);
  const k = ease(prog(lt, 0.4, 4.4));
  g += at(lt, 0.2, 200, FL + 30, plate(0, 0, 0.8, 'food', lt));
  g += crow(lerp(200, 700, k), lerp(FL - 40, 160, k), 0.9, lt);
  g += fade(prog(lt, 4.2, 5.4), anc(ELDER, 800, 300, 0.36, lt, 0, 0.7) + anc(ELDERW, 900, 300, 0.34, lt, 1, 0.7));
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'कौए के ज़रिए', MC.maroon, 26));
  if (lt > 5.6) g += fig({ ...MAN, beard: true }, 220, FL + 50, 0.4, false, { armF: -50, armB: -30, eyeOpen: blink(lt) }) + at(lt, 5.8, 220, 100, chip(0, 0, 'ज़रूरतमंदों को भोजन', MC.green, 22)) + plate(330, FL + 90, 0.5, 'food', lt) + fig({ ...MAN, uttariya: MC.red }, 460, FL + 50, 0.36, true, { ...A });
  return g;
});
// 33 tithi shraddha
const S33 = mk((lt) => {
  let g = bgNight(lt) + at(lt, 0.2, 480, 60, chip(0, 0, 'हर तिथि का अपना श्राद्ध', MC.saffron, 28));
  const days = ['१', '५', '९', '१३'];
  days.forEach((d, i) => { g += at(lt, 1.0 + i * 0.4, 150 + i * 220, 240, cal(0, 0, 0.9, d, MC.red)); });
  g += fade(prog(lt, 5.3, 6), anc(ELDER, 480, FL + 50, 0.34, lt, 0, 0.7)) + at(lt, 5.4, 480, 130, chip(0, 0, 'जिस तिथि पर निधन', MC.yellow, 22));
  return g;
});
// 34 Matri Navami, Sarvapitri Amavasya
const S34 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(300, 240, 200, 0.4);
  g += at(lt, 0.2, 300, 80, chip(0, 0, 'मातृ नवमी', MC.red, 28)) + at(lt, 0.3, 300, 250, cal(0, 0, 1.2, '९', MC.red));
  g += fig(WOMAN, 300, FL + 60, 0.3, false, { ...A, eyeOpen: blink(lt) }, { skin: '#d9a070' });
  g += fade(prog(lt, 1.5, 2.5), anc(QUEEN, 150, FL + 50, 0.34, lt, 1, 0.7));
  g += at(lt, 7.9, 700, 80, chip(0, 0, 'सर्वपितृ अमावस्या', MC.maroon, 26)) + moon(700, 250, 70, 0.98) + at(lt, 8.8, 700, 400, chip(0, 0, 'तिथि याद न हो तो', MC.green, 22));
  return g;
});
// 35 other places: Brahmakapal, Pushkar
const S35 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 0.2, 480, 50, chip(0, 0, 'गया के अलावा', MC.red, 26));
  g += at(lt, 0.8, 250, 330, temple(0, 0, 0.7)) + at(lt, 1.2, 250, 130, chip(0, 0, 'ब्रह्मकपाल · बद्रीनाथ', MC.blue, 22));
  g += `<path d="M560,${FL - 60} q120,-90 240,0 L800,${FL} L560,${FL}Z" fill="#a0b8a0" ${S(3)}/>`;
  g += at(lt, 5.2, 700, 330, `<ellipse rx="150" ry="36" fill="#2f6fb5" ${S(4)}/><path d="M-80,0 q20,-8 40,0 t40,0 t40,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`) + at(lt, 5.4, 700, 130, chip(0, 0, 'पुष्कर', MC.green, 26));
  g += pinda(480, FL + 40, 0.8);
  return g;
});
// 36 Mahalaya at Ganga
const S36 = mk((lt) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#e7c98a"/>` + sunFace(480, 150, 50);
  g += fig(MAN, 250, FL + 50, 0.46, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + fig(WOMAN, 380, FL + 50, 0.44, false, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) }) + drop(lt, 280, FL - 170, 5);
  g += at(lt, 0.3, 480, 50, chip(0, 0, 'बंगाल · महालया', MC.red, 26)) + at(lt, 2.4, 250, 120, chip(0, 0, 'गंगा किनारे तर्पण', MC.blue, 22));
  if (lt > 7.4) g += fade(prog(lt, 7.4, 8.2), glow(740, 250, 150, 0.8) + `<g transform="translate(740,${FL - 20})">${lotus(0, 0, 1.4)}</g>` + fig(WOMAN, 740, FL + 20, 0.36, false, { armF: -100, armB: -100 }, { skin: '#5aa05a', female: true })) + at(lt, 7.8, 740, 100, chip(0, 0, 'देवी दुर्गा', MC.red, 26));
  return g;
});
// 37 quiet period: no new clothes, no celebrations
const S37 = mk((lt) => {
  let g = bgPlain('#e8dcc4', '#b89a6a') + home(480, FL + 10, 1.5);
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'शांत समय', MC.blue, 28));
  g += at(lt, 1.8, 180, 250, `<rect x="-60" y="-50" width="120" height="100" rx="8" fill="${MC.red}" ${S(4)}/><path d="M-60,-50 l60,40 l60,-40" fill="none" ${S(3)}/>`) + at(lt, 2.6, 180, 250, `<path d="M-70,-60 L70,60 M70,-60 L-70,60" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`) + at(lt, 2.0, 180, 360, chip(0, 0, 'नए कपड़े नहीं', MC.maroon, 20));
  g += at(lt, 4.4, 790, 250, `<path d="M-50,40 L-50,-10 L0,-50 L50,-10 L50,40Z" fill="${MC.pink}" ${S(4)}/>`) + at(lt, 5.0, 790, 250, `<path d="M-70,-60 L70,60 M70,-60 L-70,60" stroke="${INK}" stroke-width="12" stroke-linecap="round"/>`) + at(lt, 4.6, 790, 360, chip(0, 0, 'शुभ काम टले', MC.maroon, 20));
  return g;
});
// 38 remembering and simple food
const S38 = mk((lt) => {
  let g = bgPlain('#f7ecd0', '#d9b878') + glow(480, 250, 260, 0.35);
  g += lamp(lt) + fig(MAN, 300, FL + 40, 0.46, false, { armF: -90, armB: -90, eyeOpen: 0.2 }) + fig(WOMAN, 660, FL + 40, 0.44, true, { armF: -90, armB: -90, eyeOpen: 0.2 });
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'याद और शांति', MC.blue, 28)) + at(lt, 4.4, 480, 150, chip(0, 0, 'उत्सव नहीं', MC.maroon, 24));
  return g;
});
// 39 quietly feed a poor person
const S39 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + tree(880, FL - 10, 0.55);
  const x = lerp(60, 400, ease(prog(lt, 0.2, 3)));
  g += fig(MAN, x, FL + 50, 0.46, false, { armF: lt > 3 ? -40 : 8, armB: -6, legSwing: walk(lt, lt < 3), eyeOpen: blink(lt) }) + plate(x + 70, FL + 100, 0.45, 'food', lt);
  g += fig({ ...MAN, skin: '#b97a4a', dhoti: '#cfc4a4', uttariya: '#a89870' }, 620, FL + 60, 0.4, true, { armF: -50, armB: -30, headTilt: 8, eyeOpen: blink(lt + 1) });
  g += at(lt, 3.2, 500, 100, `<path d="M-30,0 L30,0" stroke="${INK}" stroke-width="6"/><circle r="24" fill="${MC.cream}" ${S(3)}/><path d="M-12,4 q12,10 24,0" fill="none" ${S(3)}/>`);
  g += at(lt, 0.3, 200, 240, plate(0, 0, 0.7, 'food', lt)) + at(lt, 0.4, 200, 150, chip(0, 0, 'सादा खाना', MC.green, 22)) + at(lt, 3.4, 480, 80, chip(0, 0, 'चुपचाप · बिना बताए', MC.green, 26));
  if (lt > 6.8) g += fade(prog(lt, 6.8, 7.6), `<path d="M0,30 C-60,-20 -30,-60 0,-26 C30,-60 60,-20 0,30Z" transform="translate(620,160)" fill="${MC.red}" ${S(4)}/>`);
  return g;
});
// 40 lesson: gold turns to food
const S40 = mk((lt) => {
  let g = hall(lt) + glow(480, 330, 220, 0.5);
  const k = ease(prog(lt, 2.5, 5));
  g += plate(480, FL + 10, 1.8, k > 0.5 ? 'food' : 'gold', lt);
  g += fig(KARNA, 200, FL + 40, 0.5, false, { armF: lt > 7 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 480, 80, chip(0, 0, 'जो देते हैं वही लौटता है', MC.red, 28));
  if (lt > 5.5) g += fade(prog(lt, 5.5, 6.5), fig(MAN, 780, FL + 40, 0.42, true, { ...A, eyeOpen: blink(lt) }) + fig(WOMAN, 880, FL + 40, 0.4, true, { ...A }));
  return g;
});
// 41 remember those who made us; feed the hungry
const S41 = mk((lt) => {
  let g = bgPlain('#fbe9c0') + glow(480, 220, 320, 0.45);
  g += fade(prog(lt, 0, 0.8), anc(ELDER, 150, FL + 30, 0.38, lt, 0, 0.6) + anc(ELDERW, 260, FL + 30, 0.38, lt, 1, 0.6));
  g += fig(MAN, 480, FL + 40, 0.48, false, { ...A, eyeOpen: blink(lt) }) + at(lt, 1.0, 480, 70, chip(0, 0, 'हम आज यहाँ हैं', MC.blue, 26));
  g += at(lt, 4.0, 760, 330, plate(0, 0, 0.9, 'food', lt)) + fig({ ...MAN, skin: '#b97a4a' }, 860, FL + 50, 0.34, true, { armF: -50, armB: -30 });
  g += at(lt, 4.4, 760, 150, chip(0, 0, 'भूखे को भोजन', MC.green, 26));
  return g;
});
// 42 next story: Vishwakarma
const S42 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += palace(250, FL, 0.7) + at(lt, 0.4, 250, 90, chip(0, 0, 'द्वारका', MC.blue, 24));
  g += at(lt, 3.2, 730, 330, `<g>${palace(0, 90, 0.7)}</g>`) + at(lt, 3.4, 730, 90, chip(0, 0, 'सोने की लंका', MC.yellow, 24));
  g += fig({ ...MUNI, beard: true, bun: false, crown: 'ram', skin: '#e0a06a', uttariya: MC.blue }, 480, FL + 50, 0.52, false, { armF: -60 + sway(lt, 8, 4), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 6, 480, 150, `<g transform="rotate(${20 * Math.sin(lt * 5)})"><rect x="-8" y="-40" width="16" height="70" fill="#8a5a2b" ${S(3)}/><rect x="-34" y="-58" width="68" height="26" rx="6" fill="#cfd6dc" ${S(3)}/></g>`);
  g += at(lt, 0.2, 480, 40, chip(0, 0, 'अगली कहानी', MC.red, 22));
  return g;
});
// 43 who was he? title card
const S43 = mk((lt) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="30" y="30" width="900" height="460" fill="url(#dotsY)" opacity=".18"/>`;
  g += fig({ ...MUNI, beard: true, bun: false, crown: 'ram', skin: '#e0a06a', uttariya: MC.blue }, 260, FL + 40, 0.5, false, { armF: -60 + sway(lt, 8, 4), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 640, 190, T(0, 0, 'कौन थे वे?', 56, MC.yellow)) + at(lt, 2.4, 640, 300, T(0, 0, 'विश्वकर्मा पूजा', 52, MC.cream));
  g += at(lt, 0.6, 640, 120, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 40, MC.red, 'Hind')}`);
  return g;
});
// 44 comment + Har Har Mahadev
const S44 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  if (lt < 4.4) {
    g += seated(MAN, 300, FL - 20, 0.36, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + lamp(lt);
    g += at(lt, 0.3, 640, 170, bubble(0, 0, 'आपके घर की परंपरा?', 340, 28));
  } else {
    g += fig(ELDER, 300, FL + 40, 0.4, false, { armF: -100, armB: -100, eyeOpen: 0.15 }) + fig(MAN, 520, FL + 40, 0.44, false, { armF: -100, armB: -100, eyeOpen: 0.15 }) + fig(WOMAN, 660, FL + 40, 0.42, false, { armF: -100, armB: -100, eyeOpen: 0.15 });
    g += at(lt, 6.8, 480, 80, T(0, 0, 'हर हर महादेव', 56, MC.red)) + petals(lt, 7, 30) + moon(840, 170, 40, 0.98);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 9.06, S1], [9.06, 19.46, S2], [19.46, 30.24, S3], [30.24, 38.68, S4], [38.68, 49.29, S5], [49.29, 55.59, S6], [55.59, 60.98, S7], [60.98, 70.64, S8], [70.64, 84.29, S9],
  [84.29, 94.75, S10], [94.75, 102.66, S11], [102.66, 114.14, S12], [114.14, 118.8, S13], [118.8, 126.27, S14], [126.27, 134.28, S15], [134.28, 141.9, S16], [141.9, 150.04, S16b],
  [150.04, 159.26, S17], [159.26, 168.95, S18], [168.95, 175.51, S19], [175.51, 183.9, S20], [183.9, 188.75, S21], [188.75, 193.64, S22], [193.64, 205.05, S23], [205.05, 213.94, S24],
  [213.94, 225.46, S25], [225.46, 232.14, S26], [232.14, 242.44, S27], [242.44, 254.14, S28], [254.14, 265.48, S29], [265.48, 277.09, S30], [277.09, 284.95, S31], [284.95, 294.28, S32],
  [294.28, 302.21, S33], [302.21, 313.3, S34], [313.3, 320.38, S35], [320.38, 331.82, S36], [331.82, 340.72, S37], [340.72, 347.01, S38], [347.01, 356.92, S39], [356.92, 366.91, S40],
  [366.91, 373.26, S41], [373.26, 381.57, S42], [381.57, 388.2, S43], [388.2, 398.2, S44],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
