// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, sunFace, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, chip, pop, xdefs, rnd, blink, sway,
  KRISH, ARJ, YUDH, BHIMA, NAK, SAH, DURY, KAUR, DHRIT, MUNI, QUEEN, MAN, WOMAN,
  book, verse, frame, bgCourt, bgBattle, army, bgForest, bgNight, bgPlain, bgWater, diya, bubble, badge,
} from './mb3';
import { baby, PARSH } from './mb2';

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
const stand = (o: any, x: number, y = FL + 40, s = 0.44, flip = false, pose: any = {}, extra: any = {}) => fig(o, x, y, s, flip, { armF: 8, armB: -6, ...pose }, extra);
const bow = (o: any, x: number, lt: number, t0: number, t1: number, s = 0.42, flip = false, y = FL + 40) => fig(o, x, y, s, flip, { armF: -100, armB: -100, headTilt: 26 * Math.sin(Math.PI * prog(lt, t0, t1)), eyeOpen: blink(lt) });

// ---- cast ----
const VYAS = MUNI;
const YOUNGV = { ...MUNI, beard: false, bun: false };
const SATY = { ...WOMAN, skin: '#c98a5a' };
const BRAHMA = { ...MUNI, skin: '#e8b070', uttariya: MC.red, bunColor: '#f4f1ea' };
const GANE = { skin: '#e8a46a', crown: 'king', dhoti: MC.red, uttariya: MC.yellow };
const SHIVA = { skin: '#cfe0f0', bun: true, dhoti: '#8a5a2b', uttariya: '#5a3a2a' };
const PARV = { ...WOMAN, skin: '#e0a06a' };
const BUDDHA = { skin: '#e9b48a', dhoti: '#d9822b', uttariya: '#d9822b' };
const MONK = { ...MUNI, beard: false, bun: false, uttariya: MC.white };
const SAGES = [MUNI, { ...MUNI, uttariya: MC.red }, { ...MUNI, uttariya: MC.green, dhoti: MC.yellow }, { ...MUNI, uttariya: MC.blue }, { ...MUNI, uttariya: MC.maroon, dhoti: MC.cream }];
const DISC = [{ ...MAN, uttariya: MC.red }, { ...MAN, uttariya: MC.yellow, skin: '#e0a06a' }, { ...MAN, uttariya: MC.blue, skin: '#c98a5a' }, { ...MAN, uttariya: MC.saffron, skin: '#eab88a' }];
const VC = [MC.red, MC.yellow, MC.blue, MC.green];
const PAND = [YUDH, BHIMA, ARJ, NAK, SAH];

const ganesh = (x: number, y: number, s: number, flip = false, pose: any = {}) => {
  const head = `<g transform="rotate(${pose.headTilt || 0} 0 -414)"><ellipse cx="-4" cy="-470" rx="30" ry="46" fill="#e8a46a" ${S(3)}/><ellipse cx="40" cy="-478" rx="38" ry="46" fill="#e8a46a" ${S(4)}/><path d="M64,-470 C96,-440 80,-380 100,-360 C110,-350 124,-358 120,-372 C112,-366 104,-372 106,-390 C110,-420 92,-460 74,-480Z" fill="#e8a46a" ${S(4)}/><path d="M60,-446 L84,-420 L72,-416Z" fill="${MC.white}" ${S(2)}/><circle cx="52" cy="-492" r="5" fill="${INK}"/></g>`;
  return fig(GANE, x, y, s, flip, { armF: 8, armB: -6, ...pose }) + `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${head}</g>`;
};
const gseat = (x: number, y: number, s: number, pose: any = {}, flip = false) => ganesh(x, y + 150 * s, s, flip, pose) + `<rect x="${x - 90 * s}" y="${y - 20 * s}" width="${180 * s}" height="${150 * s}" rx="${14 * s}" fill="${MC.red}" ${S(4)}/><rect x="${x - 90 * s}" y="${y - 20 * s}" width="${180 * s}" height="${26 * s}" fill="url(#tri)"/>`;
const vol = (x: number, y: number, s: number, col: string, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><rect x="-44" y="-56" width="88" height="112" rx="8" fill="${col}" ${S(5)}/><rect x="-34" y="-46" width="68" height="92" rx="4" fill="none" stroke="${MC.cream}" stroke-width="3" stroke-dasharray="3 6"/><circle r="14" fill="${MC.cream}" ${S(3)}/></g>`;
const boat = (x: number, y: number, s: number, t: number) => `<g transform="translate(${x},${y + 4 * Math.sin(t * 2)}) rotate(${2 * Math.sin(t * 1.6)}) scale(${s})"><path d="M-150,-34 Q0,70 150,-34Z" fill="#8a5a2b" ${S(5)}/><path d="M-120,-20 Q0,30 120,-20" fill="none" stroke="${MC.yellow}" stroke-width="5"/></g>`;
const rain = (lt: number, n = 40, seed = 9) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x = r() * W, sp = 380 + r() * 200, y = ((lt * sp + r() * 600) % 560) - 20; g += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 8).toFixed(0)}" y2="${(y + 22).toFixed(0)}" stroke="#8fb8e0" stroke-width="3" stroke-linecap="round"/>`; } return g; };
const rays = (x: number, y: number, n: number, r0: number, r1: number, t: number) => { let g = ''; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + t * 0.2; g += `<line x1="${x + r0 * Math.cos(a)}" y1="${y + r0 * Math.sin(a)}" x2="${x + r1 * Math.cos(a)}" y2="${y + r1 * Math.sin(a)}" stroke="${MC.yellow}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`; } return g; };
const wheel = (x: number, y: number, r: number, rot: number) => { let g = `<g transform="translate(${x},${y}) rotate(${rot})"><circle r="${r}" fill="${MC.yellow}" ${S(5)}/><circle r="${r * 0.82}" fill="none" ${S(3)}/><circle r="${r * 0.2}" fill="${MC.red}" ${S(3)}/>`; for (let i = 0; i < 8; i++) g += `<line x1="0" y1="0" x2="0" y2="${-r * 0.82}" ${S(5)} transform="rotate(${i * 45})"/><circle cy="${-r * 0.92}" r="${r * 0.07}" fill="${MC.red}" transform="rotate(${i * 45 + 22.5})"/>`; return g + `</g>`; };
const note = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="9" fill="${INK}" transform="rotate(-20)"/><line x1="10" y1="-2" x2="10" y2="-44" ${S(4)}/><path d="M10,-44 q18,8 14,28" fill="none" ${S(4)}/></g>`;
const flower = (x: number, y: number, s = 1, col = MC.pink) => `<g transform="translate(${x},${y}) scale(${s})">` + [0, 72, 144, 216, 288].map((a) => `<ellipse cx="0" cy="-12" rx="8" ry="13" fill="${col}" ${S(2)} transform="rotate(${a})"/>`).join('') + `<circle r="7" fill="${MC.yellow}" ${S(2)}/></g>`;
const thought = (x: number, y: number, w: number, h: number) => `<g transform="translate(${x},${y})"><ellipse rx="${w}" ry="${h}" fill="${MC.cream}" ${S(3)}/><circle cx="${-w * 0.7}" cy="${h + 18}" r="10" fill="${MC.cream}" ${S(3)}/><circle cx="${-w * 0.85}" cy="${h + 40}" r="6" fill="${MC.cream}" ${S(3)}/></g>`;
const qmark = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 14, '?', 42, MC.red, 'Hind')}</g>`;
const fullMoon = (x: number, y: number, r: number) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="#fff6d8" ${S(4)}/><circle cx="${-r * 0.3}" cy="${-r * 0.2}" r="${r * 0.16}" fill="#efdcae"/><circle cx="${r * 0.35}" cy="${r * 0.3}" r="${r * 0.22}" fill="#efdcae"/><circle cx="${r * 0.2}" cy="${-r * 0.45}" r="${r * 0.1}" fill="#efdcae"/></g>`;
const hill = (x: number, base: number, w: number, h: number) => `<g><path d="M${x - w},${base} C${x - w * 0.6},${base - h * 0.9} ${x - w * 0.2},${base - h} ${x},${base - h} C${x + w * 0.3},${base - h} ${x + w * 0.6},${base - h * 0.8} ${x + w},${base}Z" fill="#9a6a3a" ${S(5)}/><path d="M${x - w * 0.5},${base - 20} Q${x},${base - h * 0.6} ${x + w * 0.5},${base - 20}" fill="none" stroke="#6b4423" stroke-width="4"/>${tree(x - w * 0.3, base - h * 0.55, 0.3)}${tree(x + w * 0.35, base - h * 0.45, 0.28)}</g>`;
const hut = (x: number, base: number, s = 1) => `<g transform="translate(${x},${base}) scale(${s})"><path d="M-80,0 L-80,-90 L80,-90 L80,0Z" fill="#a0603a" ${S(4)}/><path d="M-110,-84 L0,-170 L110,-84Z" fill="#6b3a1a" ${S(4)}/><rect x="-22" y="-62" width="44" height="62" fill="#2b170a"/></g>`;

// 1 four vedas fly out of the sage's hands
const A1 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.6) + sunFace(480, 90, 40);
  g += stand(VYAS, 480, FL + 50, 0.52, false, { armF: lt > 0.6 ? -100 : 8, armB: lt > 0.6 ? -100 : -6, eyeOpen: blink(lt) });
  VC.forEach((c, i) => { const k = ease(prog(lt, 0.9 + i * 0.2, 2.4 + i * 0.2)); const x = lerp(480, 150 + i * 220, k), y = lerp(250, 200 - (i % 2) * 20, k) + (k < 1 ? -60 * Math.sin(Math.PI * k) : 3 * Math.sin(lt * 2 + i)); if (k > 0) g += vol(x, y, 0.8 * k + 0.2, c, 8 * Math.sin(lt * 2 + i)); });
  return g;
});
// 2 the great book: "what is not here is nowhere"
const A2 = mk((lt) => {
  let g = bgPlain('#f4d98f', '#c9a25e') + rays(480, 230, 18, 160, 250, lt);
  g += book(480, 230, 1.7 + 0.04 * Math.sin(lt * 2), 0.7 + 0.2 * Math.sin(lt * 3));
  g += stand(VYAS, 190, FL + 50, 0.5, false, { armF: -60 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt) });
  for (let i = 0; i < 8; i++) { const a = lt * 0.8 + i * 0.8; g += `<circle cx="${480 + 250 * Math.cos(a)}" cy="${230 + 130 * Math.sin(a)}" r="5" fill="${MC.yellow}" ${S(1.5)}/>`; }
  g += at(lt, 5.3, 190, 100, chip(0, 0, 'वेदव्यास', MC.red, 26));
  return g;
});
// 3 full moon, guru purnima
const A3 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL + 20}" width="${W}" height="${H}" fill="#2b1a3a"/>` + glow(690, 190, 190, 0.6) + moon(690, 190, 96 + 3 * Math.sin(lt * 2), 0.5);
  g += stand(VYAS, 260, FL + 60, 0.52, false, { armF: lt > 2 ? -70 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 3.9, 480, 80, chip(0, 0, 'गुरु पूर्णिमा', MC.yellow, 34));
  return g;
});
// 4 monsoon clouds, then the full moon
const A4 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#2b1a3a"/>` + hut(200, FL + 20, 0.8) + tree(820, FL + 10, 0.6);
  const open = ease(prog(lt, 5.8, 7.6));
  g += glow(560, 170, 170, 0.5 * open) + fullMoon(560, 170, 90);
  g += cloud(lerp(560, 280, open) + 20 * Math.sin(lt * 0.6), 150, 1.8, '#9fb2c8') + cloud(lerp(600, 880, open), 190, 1.6, '#aab9cc') + cloud(lerp(430, 80, open), 100, 1.4, '#8fa2bb');
  if (lt < 6) g += `<g opacity="${1 - prog(lt, 4.8, 6)}">${rain(lt, 36)}</g>`;
  return g;
});
// 5 the date
const A5 = mk((lt) => {
  let g = bgNight(lt) + glow(700, 200, 200, 0.6) + fullMoon(700, 200, 100) + cloud(820, 110, 1.1, '#aab9cc');
  g += at(lt, 2.0, 290, 230, `<rect x="-130" y="-130" width="260" height="300" rx="30" fill="${MC.cream}" ${S(4)}/>` + badge(0, 0, '१८', 'जुलाई', MC.red, 1.2));
  g += at(lt, 5.0, 480, 80, `<g>${T(0, 0, '२०२७', 44, MC.yellow)}</g>`);
  return g;
});
// 6 thank everyone who taught us
const A6 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 240, 0.5);
  g += bow(DISC[0], 150, lt, 0.8, 2.6, 0.4);
  if (lt > 2) g += petals(lt - 2, 5, 22);
  g += fade(prog(lt, 4.3, 5), stand(MAN, 440, FL + 40, 0.42, false, { armF: -50, eyeOpen: blink(lt) })) + fade(prog(lt, 4.5, 5.2), stand(WOMAN, 540, FL + 40, 0.4, false, { armF: -50, eyeOpen: blink(lt + 1) }));
  g += fade(prog(lt, 5.7, 6.4), stand(MUNI, 790, FL + 40, 0.46, true, { armF: -60 + sway(lt, 6, 3), eyeOpen: blink(lt) }));
  g += at(lt, 0.4, 150, 120, flower(0, 0, 1.3));
  return g;
});
// 7 Parashar then Satyavati's boat
const A7 = mk((lt) => {
  let g = '';
  if (lt < 6.2) {
    g += bgForest(lt);
    const x = lerp(-80, 420, ease(prog(lt, 0.6, 3.4)));
    g += stand(PARSH, x, FL + 40, 0.46, false, { armF: lt > 3.6 ? -60 : 8, legSwing: walk(lt, lt < 3.4), eyeOpen: blink(lt) });
    g += at(lt, 2.9, 480, 100, chip(0, 0, 'ऋषि पराशर', MC.red, 26));
  } else {
    const t = lt - 6.2;
    g += bgWater(lt) + sunFace(800, 110, 40);
    const bx = lerp(1000, 520, ease(prog(t, 0, 2.6)));
    g += stand(SATY, bx, 372, 0.4, false, { armF: -30 + sway(lt, 14, 3), eyeOpen: blink(lt) }) + boat(bx, 380, 1, lt);
    g += `<line x1="${bx + 28}" y1="340" x2="${bx + 90}" y2="420" stroke="#6b4423" stroke-width="7" stroke-linecap="round"/>`;
    g += at(lt, 7.0, 480, 80, chip(0, 0, 'सत्यवती', MC.green, 28));
  }
  return g;
});
// 8 river island, baby
const A8 = mk((lt) => {
  let g = bgWater(lt) + sunFace(160, 100, 42);
  g += `<ellipse cx="500" cy="390" rx="260" ry="62" fill="#e7c98a" ${S(5)}/>` + tree(660, 370, 0.5) + tree(350, 375, 0.4);
  g += glow(500, 330, 90 + 8 * Math.sin(lt * 3), 0.6 * prog(lt, 3.6, 5)) + at(lt, 3.6, 500, 340, baby(0, 0, 1.3));
  g += at(lt, 7.3, 500, 80, chip(0, 0, 'कृष्ण द्वैपायन', MC.blue, 28));
  return g;
});
// 9 boy Vyasa speaks to mother
const A9 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + hut(820, FL + 10, 0.9) + tree(80, FL + 10, 0.5);
  g += stand(SATY, 640, FL + 40, 0.42, true, { armF: lt > 6.8 ? -60 + sway(lt, 8, 3) : 8, eyeOpen: blink(lt) });
  g += bow(YOUNGV, 330, lt, 2.2, 4.4, 0.3);
  if (lt > 6) g += glow(640, 220, 110 * prog(lt, 6.4, 7.5), 0.7);
  if (lt > 7) g += petals(lt - 7, 8, 14);
  return g;
});
// 10 walks into the forest and grows into the maharshi
const A10 = mk((lt) => {
  let g = bgForest(lt);
  const x = lerp(120, 560, ease(prog(lt, 0.3, 3.2)));
  const grown = ease(prog(lt, 2.8, 3.8));
  g += fade(1 - grown, stand(YOUNGV, x, FL + 40, 0.3, false, { legSwing: walk(lt, lt < 3.2), eyeOpen: blink(lt) }));
  g += glow(x, 250, 120 * Math.sin(Math.PI * clamp((lt - 2.8) / 2.4)), 0.8);
  g += fade(grown, stand(VYAS, x, FL + 40, 0.5, false, { armF: lt > 4 ? -70 + sway(lt, 6, 3) : 8, eyeOpen: blink(lt) }));
  g += at(lt, 3.9, 560, 80, chip(0, 0, 'महर्षि व्यास', MC.saffron, 28));
  return g;
});
// 11 one huge Veda; people can't remember it all
const A11 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += book(430, 240, 2.1 + 0.03 * Math.sin(lt * 2), 0.5) + stand(VYAS, 120, FL + 50, 0.48, false, { armF: -50 + sway(lt, 6, 2), eyeOpen: blink(lt) });
  if (lt > 6.3) {
    const k = prog(lt, 6.3, 7.2);
    g += fade(k, `<rect x="0" y="12" width="${W}" height="${H - 24}" fill="#f7e2b0" opacity=".85"/>`);
    g += sunFace(lerp(100, 860, clamp((lt - 6.5) / 7)), 110 - 40 * Math.sin(Math.PI * clamp((lt - 6.5) / 7)), 38);
    [0, 1, 2].forEach((i) => { g += fade(k, stand(DISC[i], 330 + i * 150, FL + 40, 0.38, i % 2 === 1, { armF: -120 + sway(lt, 10, 4, i), armB: -6, headTilt: 12, eyeOpen: blink(lt + i) })); g += at(lt, 7.6 + i * 1.3, 345 + i * 150, 140, qmark(0, 0, 0.8)); });
  }
  return g;
});
// 12 the book splits into four
const A12 = mk((lt) => {
  let g = bgPlain('#f4d98f', '#c9a25e') + glow(480, 220, 230, 0.5);
  g += stand(VYAS, 480, FL + 50, 0.5, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  if (lt < 1.0) g += book(480, 180, 1.2, 0.6);
  VC.forEach((c, i) => { const k = ease(prog(lt, 0.9 + i * 0.12, 2.3 + i * 0.12)); if (k > 0) { const x = lerp(480, 130 + i * 233, k), y = lerp(180, 160 + (i % 2) * 40, k) - 40 * Math.sin(Math.PI * k); g += glow(x, y, 70, 0.4 * k) + vol(x, y, 0.95, c, 6 * Math.sin(lt * 2 + i)); } });
  g += at(lt, 3.3, 480, 70, chip(0, 0, 'चार वेद', MC.red, 32));
  return g;
});
// 13 four disciples receive the four Vedas
const A13 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 200, 0.4);
  g += stand(VYAS, 480, FL + 50, 0.5, false, { armF: -70 + sway(lt, 6, 3), eyeOpen: blink(lt) });
  const xs = [100, 250, 700, 850], tt = [4.7, 6.2, 8.2, 9.8];
  DISC.forEach((o, i) => {
    g += fade(prog(lt, 0.8 + i * 0.4, 1.4 + i * 0.4), bow(o, xs[i], lt, tt[i] - 0.4, tt[i] + 0.8, 0.38, i > 1));
    const k = ease(prog(lt, tt[i], tt[i] + 1.2));
    if (k > 0) g += vol(lerp(480, xs[i], k), lerp(200, 150, k) - 50 * Math.sin(Math.PI * k), 0.7, VC[i], 5 * Math.sin(lt * 3 + i));
  });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'चार शिष्य', MC.green, 28));
  return g;
});
// 14 "Vyasa" = one who divides
const A14 = mk((lt) => {
  let g = bgPlain('#f4d98f', '#c9a25e') + sunFace(480, 100, 44) + glow(480, 260, 230, 0.6);
  g += stand(VYAS, 480, FL + 50, 0.54, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  VC.forEach((c, i) => { const a = lt * 0.7 + i * Math.PI / 2; g += vol(480 + 250 * Math.cos(a), 250 + 85 * Math.sin(a), 0.6, c, 10 * Math.cos(a)); });
  g += lt < 4.5 ? at(lt, 0.4, 480, 440, chip(0, 0, 'वेदव्यास', MC.red, 28)) : at(lt, 4.6, 480, 440, chip(0, 0, 'व्यास = बाँटने वाला', MC.red, 28));
  return g;
});
// 15 Mahabharata: Vyasa dictates, then steps into the story
const A15 = mk((lt) => {
  let g = bgBattle(lt) + army(-1, lt, FL - 40, 4) + army(1, lt, FL - 40, 4);
  g += horse(790, FL + 10, 0.55, lt) + chariot(640, FL + 10, 0.7, lt) + fig(KRISH, 690, FL - 70, 0.3, false, { armF: -50, armB: -40 }) + fig(ARJ, 596, FL - 70, 0.3, false, { armF: 8, armB: -6 });
  const k = ease(prog(lt, 6.4, 8.6));
  g += book(250, 120, 0.9, 0.5 * prog(lt, 3.2, 4.2)) ;
  g += stand(VYAS, lerp(150, 400, k), FL + 50, 0.5, false, { armF: lt > 3.2 ? -60 + sway(lt, 8, 4) : 8, legSwing: walk(lt, k > 0 && k < 1), eyeOpen: blink(lt) });
  g += at(lt, 0.5, 480, 70, chip(0, 0, 'महाभारत', MC.red, 34));
  return g;
});
// 16 grandfather of Pandavas and Kauravas; father of Dhritarashtra, Pandu, Vidura
const A16 = mk((lt) => {
  let g = bgCourt(lt);
  if (lt < 3.3) {
    PAND.forEach((p, i) => { g += stand(p, 60 + i * 62, FL + 60, 0.3, false, { eyeOpen: blink(lt + i) }); });
    for (let i = 0; i < 6; i++) g += stand(i === 0 ? DURY : KAUR, 900 - i * 56, FL + 60, 0.28, true);
    g += stand(VYAS, 480, FL + 50, 0.5, false, { armF: -60 + sway(lt, 8, 3), armB: -60, eyeOpen: blink(lt) });
    g += at(lt, 0.3, 480, 120, chip(0, 0, 'दोनों के दादा', MC.saffron, 28));
  } else {
    const kx = ease(prog(lt, 3.4, 4.6));
    g += stand(SATY, lerp(-60, 170, kx), FL + 40, 0.44, false, { armF: lt > 4.7 ? -60 : 8, legSwing: walk(lt, kx < 1), eyeOpen: blink(lt) });
    g += stand(VYAS, 330, FL + 40, 0.48, true, { armF: -70 + sway(lt, 6, 3), eyeOpen: blink(lt) });
    [[DHRIT, 5.7], [{ ...YUDH, beard: false, dhoti: MC.green }, 8.9], [{ ...MAN, uttariya: MC.maroon }, 9.8]].forEach(([o, t0], i) => { g += at(lt, t0, 560 + i * 130, FL + 40, `<g transform="scale(1)">${fig(o, 0, 0, 0.36, true, { armF: 8, armB: -6, eyeOpen: 1 })}</g>`) + at(lt, t0 + 0.2, 560 + i * 130, 200, `<path d="M0,0 l-12,-18 l24,0Z" fill="${MC.red}" ${S(2)}/>`); });
  }
  return g;
});
// 17 Vyasa stands in his own story
const A17 = mk((lt) => {
  let g = bgBattle(lt) + army(-1, lt, FL - 40, 6) + army(1, lt, FL - 40, 6) + glow(480, 250, 180, 0.6);
  g += stand(VYAS, 480, FL + 50, 0.54, false, { armF: lt > 1 ? -70 + sway(lt, 6, 3) : 8, eyeOpen: blink(lt) });
  return g;
});
// 18 poem ready in his mind, who will write it?
const A18 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += seated(VYAS, 400, FL - 40, 0.5, false, { armF: -30, armB: 20, eyeOpen: lt > 2 ? 0.15 : 1 }, {}, MC.saffron);
  const k = ease(prog(lt, 3.0, 4.2));
  g += `<g transform="translate(640,170) scale(${k})"><ellipse rx="190" ry="110" fill="${MC.cream}" ${S(4)}/>` + [-50, -20, 10, 40].map((y, i) => `<line x1="-130" y1="${y}" x2="${130 - i * 14}" y2="${y}" stroke="${MC.red}" stroke-width="4" stroke-dasharray="${8 + i * 2} 6"/>`).join('') + `</g>`;
  g += at(lt, 8.5, 860, 140, qmark(0, 0, 1.4));
  return g;
});
// 19 Brahma on a lotus
const A19 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(480, 90, 44) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#e7c98a"/>`;
  g += glow(660, 250, 170, 0.6) + lotus(660, FL - 10, 1.6, 1);
  g += seated(BRAHMA, 660, FL - 130, 0.46, true, { armF: lt > 2.4 ? -70 + sway(lt, 6, 3) : 8, eyeOpen: blink(lt) }, {}, MC.pink);
  const x = lerp(-60, 300, ease(prog(lt, 0, 2.2)));
  g += bow(VYAS, x, lt, 2.6, 4.4, 0.46);
  g += at(lt, 0.5, 660, 60, chip(0, 0, 'ब्रह्मा जी', MC.yellow, 28));
  return g;
});
// 20 Ganesha agrees, with a condition
const A20 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(280, 230, 170, 0.5);
  g += gseat(270, FL - 40, 0.5, { armF: lt < 6.3 ? -20 + 6 * Math.sin(lt * 6) : 8, eyeOpen: blink(lt) });
  g += seated(VYAS, 700, FL - 40, 0.48, true, { armF: lt > 4 ? -70 + sway(lt, 6, 3) : 8, eyeOpen: blink(lt + 1) }, {}, MC.saffron);
  g += at(lt, 3.9, 480, 90, chip(0, 0, 'शर्त', MC.red, 32));
  if (lt > 6.3) g += at(lt, 6.3, 700, 150, `<circle r="34" fill="${MC.cream}" ${S(4)}/><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/>`) + `<g transform="translate(${400 + (lt - 6.3) * 10},${FL - 40 + clamp((lt - 6.3) * 40, 0, 40)}) rotate(${30 + (lt - 6.3) * 40})"><line x1="-30" y1="0" x2="30" y2="0" stroke="#6b4423" stroke-width="7" stroke-linecap="round"/></g>`;
  return g;
});
// 21 Vyasa's counter-condition
const A21 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(280, 230, 150, 0.4);
  g += gseat(270, FL - 40, 0.5, { armF: -20, headTilt: lt > 2.4 ? 8 + 4 * Math.sin(lt * 3) : 0, eyeOpen: blink(lt) });
  g += seated(VYAS, 700, FL - 40, 0.48, true, { armF: -110 + sway(lt, 8, 4), eyeOpen: blink(lt + 1) }, {}, MC.saffron);
  if (lt > 2.4) g += at(lt, 2.4, 270, 110, `<circle r="${44 + 4 * Math.sin(lt * 4)}" fill="url(#glowY)"/><path d="M0,-26 C-18,-16 -14,6 0,10 C14,6 18,-16 0,-26Z" fill="${MC.yellow}" ${S(3)}/><rect x="-8" y="10" width="16" height="12" fill="${MC.cream}" ${S(3)}/>`);
  g += at(lt, 3.0, 480, 80, chip(0, 0, 'समझकर लिखना', MC.green, 28));
  return g;
});
// 22 writing, reciting, resting
const A22 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  const pause = lt > 2.7;
  g += gseat(270, FL - 40, 0.5, { armF: pause ? -50 : -20 + 12 * Math.sin(lt * 9), headTilt: pause ? 10 : 0, eyeOpen: blink(lt) });
  const rest = lt > 5.4;
  g += seated(VYAS, 700, FL - 40, 0.48, true, { armF: rest ? 20 : -100 + sway(lt, 10, 5), armB: rest ? 20 : -6, headTilt: rest ? 10 : 0, eyeOpen: rest ? 0.1 : blink(lt) }, {}, MC.saffron);
  if (!rest) for (let i = 0; i < 3; i++) { const r = ((lt * 60 + i * 30) % 90); g += `<path d="M${610 - r},${FL - 200} q-14,14 0,28" fill="none" stroke="${MC.red}" stroke-width="4" opacity="${1 - r / 90}" transform="translate(0,${-i * 0})"/>`; }
  if (lt > 2.7 && lt < 5.4) g += at(lt, 2.7, 270, 120, `<circle r="40" fill="url(#glowY)"/><path d="M0,-24 C-16,-14 -12,6 0,10 C12,6 16,-14 0,-24Z" fill="${MC.yellow}" ${S(3)}/>`);
  if (lt > 5.4) g += at(lt, 5.4, 700, 130, `<g>${T(0, 0, 'z z', 36, MC.blue, 'Hind')}</g>`);
  return g;
});
// 23 Mahabharata complete; only some versions have this tale
const A23 = mk((lt) => {
  let g = bgPlain('#f4d98f', '#c9a25e');
  if (lt < 4.4) {
    g += rays(480, 230, 16, 150, 230, lt) + book(480, 230, 1.6, 0.6) + gseat(190, FL - 40, 0.42, { armF: -40, eyeOpen: blink(lt) }) + seated(VYAS, 770, FL - 40, 0.4, true, { armF: -40, eyeOpen: blink(lt) }, {}, MC.saffron);
  } else {
    for (let i = 0; i < 5; i++) {
      const x = 120 + i * 180, mark = i < 2;
      g += fade(prog(lt, 4.6 + i * 0.2, 5.2 + i * 0.2), (mark ? glow(x, 240, 80 + 6 * Math.sin(lt * 3 + i), 0.7) : '') + `<g transform="translate(${x},240) scale(${mark ? 1.2 : 1})">${book(0, 0, 0.8, 0)}</g>`);
      if (mark && lt > 5.4) g += at(lt, 5.4 + i * 0.3, x, 340, `<circle r="26" fill="#e8a46a" ${S(3)}/><path d="M10,6 C26,22 20,40 30,46" fill="none" stroke="#e8a46a" stroke-width="10" stroke-linecap="round"/><circle cx="6" cy="-6" r="3" fill="${INK}"/>`);
      if (!mark && lt > 8.1) g += fade(prog(lt, 8.1 + (i - 2) * 0.2, 8.6 + (i - 2) * 0.2), `<g transform="translate(${x},340)"><circle r="24" fill="none" stroke="${MC.red}" stroke-width="5" stroke-dasharray="6 6"/></g>`);
    }
    g += at(lt, 5.2, 480, 80, chip(0, 0, 'कुछ संस्करणों में', MC.red, 30));
  }
  return g;
});
// 24 first form: one Vyasa
const A24 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 240, 220, 0.5);
  g += stand(VYAS, 480, FL + 50, 0.54, false, { armF: -60 + sway(lt, 6, 3), eyeOpen: blink(lt) });
  g += at(lt, 2.2, 480, 70, chip(0, 0, 'पहला रूप', MC.blue, 32));
  g += at(lt, 7.5, 200, 230, `<g>${vol(0, 0, 1, MC.red)}${vol(30, 20, 1, MC.blue)}</g>`) + at(lt, 8.8, 760, 230, book(0, 0, 0.9, 0.5)) + at(lt, 10.0, 760, 370, `<g>${lotus(0, 40, 0.7, 1)}</g>`);
  return g;
});
// 25 second form: a title passed from sage to sage
const A25 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + at(lt, 0.4, 480, 70, chip(0, 0, 'दूसरा रूप', MC.green, 32));
  SAGES.forEach((o, i) => { g += stand(o, 130 + i * 175, FL + 40, 0.36, i > 2, { armF: 8, eyeOpen: blink(lt + i) }); });
  const idx = clamp(Math.floor((lt - 5.9) / 0.7), -1, 4);
  if (lt > 5.9) { const hx = 130 + idx * 175; g += `<g transform="translate(${hx},${FL - 150})">${glow(0, 0, 70, 0.9)}<path d="M-26,0 L-14,-22 L0,-6 L14,-22 L26,0Z" fill="${MC.yellow}" ${S(3)}/></g>`; }
  return g;
});
// 26 the 28 Vyasas
const A26 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f7e2b0');
  for (let i = 0; i < 28; i++) { const c = i % 7, r = Math.floor(i / 7); const t0 = 0.2 + i * 0.12; const last = i === 27; g += fade(prog(lt, t0, t0 + 0.3), fig(SAGES[i % 5], 80 + c * 80, 150 + r * 110, 0.17, false, { armF: 8, armB: -6 }) ); if (last && lt > 5.6) g += glow(80 + c * 80, 100 + r * 110, 40 + 6 * Math.sin(lt * 4), 0.9); }
  g += at(lt, 4.1, 780, 190, badge(0, 0, '२८', 'व्यास', MC.red, 1.2));
  if (lt > 5.6) g += at(lt, 5.6, 780, 380, stand(VYAS, 0, 70, 0.4, false, { armF: -60 + sway(lt, 6, 3) }));
  return g;
});
// 27 either way: knowledge guarded and shared
const A27 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 190, 120 + 60 * prog(lt, 7, 8.5), 0.6) + book(480, 190, 1.0, 0.6);
  g += stand(VYAS, 130, FL + 50, 0.46, false, { armF: -60 + sway(lt, 6, 3) });
  [0, 1, 2].forEach((i) => { g += stand(SAGES[i + 1], 770 + i * 70, FL + 50, 0.3, true); });
  [[130, MC.blue, 1.0], [790, MC.green, 1.6]].forEach(([x, c, t0]: any) => { for (let k = 0; k < 5; k++) { const tt = clamp(((lt - t0 - k * 0.5) % 2.5) / 2); if (lt > t0) g += `<circle cx="${lerp(x, 480, tt)}" cy="${lerp(300, 210, tt) - 60 * Math.sin(Math.PI * tt)}" r="8" fill="${c}" ${S(2)} opacity="${Math.sin(Math.PI * tt)}"/>`; } });
  g += at(lt, 7.4, 480, 80, chip(0, 0, 'ज्ञान बाँटना', MC.red, 32));
  return g;
});
// 28 eighteen Puranas + Bhagavata
const A28 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + stand(VYAS, 140, FL + 50, 0.46, false, { armF: -60 + sway(lt, 6, 3) });
  for (let i = 0; i < 18; i++) { const x = 290 + (i % 9) * 66, y = 200 + Math.floor(i / 9) * 100; g += fade(prog(lt, 0.3 + i * 0.12, 0.6 + i * 0.12), vol(x, y, 0.5, [MC.red, MC.yellow, MC.blue, MC.green][i % 4])); }
  if (lt > 4.9) g += glow(560, 380, 70, 0.8) + at(lt, 4.9, 560, 380, vol(0, 0, 0.8, MC.saffron)) + at(lt, 5.1, 560, 460, chip(0, 0, 'भागवत पुराण', MC.red, 26));
  return g;
});
// 29 knowledge spreads to the world
const A29 = mk((lt) => {
  let g = bgPlain('#f4d98f', '#c9a25e') + rays(480, 330, 24, 100, 400, lt);
  g += `<g transform="translate(480,120)"><circle r="64" fill="${MC.blue}" ${S(5)}/><path d="M-30,-26 q20,-14 36,6 q-6,24 -22,20 q-18,0 -14,-26Z M12,10 q22,-6 30,14 q-14,22 -30,-14Z" fill="${MC.green}" ${S(3)}/></g>`;
  g += glow(480, 330, 110, 0.7) + stand(VYAS, 480, FL + 50, 0.52, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  const ppl = [MAN, WOMAN, DISC[1], { ...WOMAN, skin: '#eab88a' }, DISC[2], DISC[0]];
  ppl.forEach((o, i) => { const x = [90, 200, 310, 650, 760, 870][i]; g += fade(prog(lt, 3.8 + i * 0.4, 4.4 + i * 0.4), stand(o, x, FL + 50, 0.28, x > 480, { armF: -90 })); });
  return g;
});
// 30 the old saying
const A30 = mk((lt) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="40" y="40" width="880" height="440" rx="20" fill="url(#dotsY)" opacity=".2"/>`;
  g += glow(480, 250, 230, 0.4) + stand(VYAS, 480, FL + 50, 0.46, false, { armF: -100, armB: -100 });
  g += at(lt, 1.3, 480, 140, verse(0, 0, 'व्यासोच्छिष्टं जगत्सर्वम्', '', 700));
  return g;
});
// 31 guru puja
const A31 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(650, 220, 190, 0.4);
  g += seated(MUNI, 680, FL - 20, 0.5, true, { armF: -50 + sway(lt, 6, 3), eyeOpen: blink(lt) }, {}, MC.red);
  const x = lerp(-60, 400, ease(prog(lt, 0.4, 3.4)));
  const tch = prog(lt, 4, 5) * (1 - prog(lt, 8.5, 9.2));
  g += fig(DISC[0], x + 60 * tch, FL + 40 + 30 * tch, 0.4, false, { armF: lerp(8, -100, tch), armB: lerp(-6, -100, tch), headTilt: 35 * tch, legSwing: walk(lt, lt < 3.4), eyeOpen: blink(lt) });
  g += at(lt, 6.0, 560, FL + 20, `<ellipse rx="50" ry="14" fill="${MC.cream}" ${S(3)}/>` + flower(-20, -14, 0.8) + flower(10, -18, 0.8, MC.yellow) + `<circle cx="28" cy="-14" r="11" fill="${MC.red}" ${S(2)}/>`);
  if (lt > 9) g += at(lt, 9.0, 480, 80, chip(0, 0, 'गुरु पूजा', MC.red, 30));
  return g;
});
// 32 ashrams and Shirdi
const A32 = mk((lt) => {
  let g = bgNight(lt, 'warg') + temple(480, 345, 0.5);
  for (let i = 0; i < 9; i++) g += diya(110 + i * 92, FL + 10 + (i % 2) * 30, 0.6, lt + i);
  [MAN, WOMAN, DISC[1], DISC[3], MAN, WOMAN].forEach((o, i) => { const x = [180, 270, 370, 600, 700, 790][i]; g += fade(prog(lt, 0.6 + i * 0.3, 1.2 + i * 0.3), stand(o, x, FL + 70, 0.3, x > 480, { armF: -100, armB: -100 })); });
  g += at(lt, 4.5, 480, 70, chip(0, 0, 'शिरडी', MC.yellow, 32));
  return g;
});
// 33 Govardhan parikrama
const A33 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + hill(480, FL - 20, 330, 250);
  const ppl = [MAN, WOMAN, DISC[1], DISC[3], DISC[0]];
  const items = ppl.map((o, i) => { const a = lt * 0.5 + i * 1.25; return { o, a, x: 480 + 380 * Math.cos(a), y: FL + 40 + 28 * Math.sin(a) }; }).sort((p, q) => p.y - q.y);
  items.forEach(({ o, a, x, y }, i) => { g += stand(o, x, y, 0.28 + 0.04 * Math.sin(a), Math.sin(a) > 0 ? false : true, { armF: -100, armB: -100, legSwing: 8 * Math.sin(lt * 7 + i) }); });
  g += lt < 4.9 ? at(lt, 0.4, 480, 80, chip(0, 0, 'गिरिराज परिक्रमा', MC.green, 28)) : at(lt, 4.9, 480, 80, chip(0, 0, 'मुड़िया पूनो', MC.saffron, 30));
  return g;
});
// 34 bathing in the river
const A34 = mk((lt) => {
  let g = bgWater(lt) + sunFace(800, 100, 40);
  [MAN, WOMAN, DISC[1], DISC[3]].forEach((o, i) => { const x = 160 + i * 190; g += stand(o, x, 370 + 4 * Math.sin(lt * 2 + i), 0.36, i % 2 === 1, { armF: -100, armB: -100, headTilt: 14 * Math.max(0, Math.sin(lt * 1.5 + i)) }) + `<rect x="${x - 70}" y="${340 + 4 * Math.sin(lt * 2 + i)}" width="140" height="130" fill="#2f6fb5" opacity=".92"/>`; g += `<path d="M${x - 70},${346 + 4 * Math.sin(lt * 2 + i)} q17,-8 35,0 t35,0 t35,0 t35,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`; g += diya(x + 60, 430 + 6 * Math.sin(lt * 2 + i), 0.4, lt + i); });
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'गंगा · यमुना', MC.blue, 28));
  return g;
});
// 35 not only Hindu tradition: many people, then Buddha at Sarnath
const A35 = mk((lt) => {
  let g = '';
  if (lt < 5.2) {
    g += bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#2b1a3a"/>` + glow(480, 150, 170, 0.5) + fullMoon(480, 150, 80);
    [MAN, WOMAN, MONK, DISC[1], { ...MAN, beard: true, uttariya: MC.white }, DISC[3]].forEach((o, i) => { g += fade(prog(lt, 0.3 + i * 0.4, 0.8 + i * 0.4), seated(o, 140 + i * 135, FL - 10, 0.3, i > 2, { armF: -100, armB: -100, eyeOpen: blink(lt + i) }, {}, MC.saffron)); });
  } else {
    g += bgForest(lt) + glow(480, 250, 170, 0.6);
    g += seated(BUDDHA, 480, FL - 40, 0.5, false, { armF: lt > 7 ? -60 + sway(lt, 6, 3) : 8, eyeOpen: 0.4 }, {}, MC.yellow);
    g += `<circle cx="470" cy="${FL - 40 - 0.5 * 410}" r="70" fill="none" stroke="${MC.yellow}" stroke-width="8" opacity=".8"/>`;
    [0, 1, 2, 3, 4].forEach((i) => { const x = [200, 290, 670, 760, 850][i]; g += fade(prog(lt, 5.8 + i * 0.3, 6.4 + i * 0.3), seated({ ...MONK, uttariya: '#d9822b', dhoti: '#d9822b' }, x, FL + 10, 0.26, x > 480, { armF: -100, armB: -100 }, {}, MC.cream)); });
    g += at(lt, 9.1, 480, 70, chip(0, 0, 'सारनाथ', MC.saffron, 30));
  }
  return g;
});
// 36 dharma chakra
const A36 = mk((lt) => {
  let g = bgPlain('#f4d98f', '#c9a25e') + rays(480, 220, 20, 140, 230, lt);
  g += glow(480, 220, 150, 0.7) + wheel(480, 220, 110, lt * 40) + lotus(480, FL, 1.4, 1);
  g += at(lt, 0.3, 480, 90, chip(0, 0, 'धम्म चक्र दिवस', MC.red, 30));
  return g;
});
// 37 Jain monks, chaturmas
const A37 = mk((lt) => {
  let g = bgPlain('#cfd8e0', '#8fa38b') + cloud(200 + 20 * Math.sin(lt), 90, 1.8, '#9fb2c8') + cloud(620 + 20 * Math.sin(lt * 0.8), 70, 1.6, '#aab9cc') + cloud(860, 110, 1.3, '#8fa2bb') + `<g opacity="${0.8}">${rain(lt, 34, 12)}</g>`;
  g += hut(480, FL + 30, 1.4);
  [MONK, { ...MONK, uttariya: MC.cream }, MONK].forEach((o, i) => { const x = 340 + i * 140; g += fade(prog(lt, 1.6 + i * 0.4, 2.2 + i * 0.4), seated(o, x, FL + 20, 0.3, false, { armF: -100, armB: -100, eyeOpen: 0.2 }, {}, MC.cream)); });
  g += at(lt, 2.0, 480, 50, chip(0, 0, 'चातुर्मास', MC.green, 30));
  for (let i = 0; i < 4; i++) g += at(lt, 6.2 + i * 1.0, 130 + i * 90, 250, `<g>${moon(0, 0, 30, 0.2 + i * 0.1)}</g>`);
  return g;
});
// 38 many paths, one full moon
const A38 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 120, 140, 0.6) + fullMoon(480, 120, 70);
  [[160, MC.green, 0.2], [480, MC.blue, 0.8], [800, MC.red, 1.4]].forEach(([x, c, t0]: any, i) => {
    const o = prog(lt, t0, t0 + 0.5);
    g += fade(o, `<path d="M${x},${H} Q${(x + 480) / 2},330 480,190" fill="none" stroke="${c}" stroke-width="16" stroke-linecap="round" opacity=".55"/>`);
    const tt = clamp((lt - t0) / 4.2); const px = (1 - tt) * (1 - tt) * x + 2 * (1 - tt) * tt * ((x + 480) / 2) + tt * tt * 480, py = (1 - tt) * (1 - tt) * 520 + 2 * (1 - tt) * tt * 330 + tt * tt * 200;
    if (o > 0) g += fig([MAN, MONK, DISC[1]][i], px, py, 0.18 + 0.06 * (1 - tt), x > 480, { armF: 8, armB: -6, legSwing: walk(lt, tt < 1, i) });
  });
  return g;
});
// 39 guru = remover of darkness
const A39 = mk((lt) => {
  const lamp = ease(prog(lt, 8.2, 10));
  let g = bgPlain('#3a2a4a', '#2b1a3a') + glow(480, 280, 60 + 330 * lamp, 0.3 + 0.7 * lamp);
  g += stand(DISC[0], 700, FL + 40, 0.42, true, { armF: -50, eyeOpen: blink(lt) });
  g += stand(VYAS, 330, FL + 40, 0.46, false, { armF: -70, armB: -20, eyeOpen: blink(lt) }) + diya(412, FL - 130, 1.0, lt);
  g += `<rect x="12" y="12" width="${W - 24}" height="${H - 24}" fill="#0b0618" opacity="${(0.55 * (1 - lamp)).toFixed(2)}"/>`;
  g += lt < 6.7 ? at(lt, 4.4, 480, 70, chip(0, 0, 'गु = अंधेरा', MC.yellow, 32)) : at(lt, 6.9, 480, 70, chip(0, 0, 'रु = हटाने वाला', MC.yellow, 32));
  return g;
});
// 40 the full moon like a lamp
const A40 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#2b1a3a"/>`;
  const m = ease(prog(lt, 1.8, 3.2));
  g += glow(660, 180, 190 * m, 0.7 * m) + fade(m, fullMoon(660, 180, 100));
  g += cloud(lerp(660, 900, ease(prog(lt, 3.4, 6))), 190, 1.8, '#9fb2c8') + cloud(lerp(560, 330, ease(prog(lt, 3.4, 6))), 150, 1.4, '#aab9cc');
  if (lt > 6.0) g += fade(prog(lt, 6.0, 7.0), `<g transform="translate(660,180) scale(1.9)"><path d="M0,-50 C9,-36 8,-22 0,-16 C-8,-22 -9,-36 0,-50Z" fill="${MC.yellow}" ${S(2)}/><path d="M-26,-12 Q0,18 26,-12Z" fill="#b3541e" ${S(3)}/></g>`);
  g += seated(VYAS, 220, FL - 10, 0.5, false, { armF: -30, armB: 20, eyeOpen: 0.15 }, {}, MC.saffron) + diya(300, FL - 150, 0.9, lt);
  return g;
});
// 41 flowers and songs for the teacher
const A41 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(700, 230, 170, 0.4);
  g += seated(MUNI, 700, FL - 20, 0.5, true, { armF: -50 + sway(lt, 6, 3), eyeOpen: blink(lt) }, {}, MC.red);
  [DISC[0], DISC[3], DISC[1]].forEach((o, i) => { const x = lerp(-60, 150 + i * 120, ease(prog(lt, 0.3 + i * 0.5, 2.6 + i * 0.5))); g += stand(o, x, FL + 50, 0.34, false, { armF: lt > 3 ? -50 : 8, legSwing: walk(lt, lt < 2.6 + i * 0.5, i), eyeOpen: blink(lt + i) }); });
  for (let i = 0; i < 3; i++) { const k = ease(prog(lt, 3.5 + i * 0.5, 5 + i * 0.5)); if (k > 0 && k < 1) g += flower(lerp(250 + i * 120, 620, k), lerp(FL - 100, FL - 150, k) - 50 * Math.sin(Math.PI * k), 1.1, [MC.pink, MC.yellow, MC.red][i]); }
  if (lt > 6) for (let i = 0; i < 4; i++) { const tt = ((lt - 6 + i * 0.7) % 2.8) / 2.8; g += `<g opacity="${Math.sin(Math.PI * tt)}">${note(300 + i * 80 + 20 * Math.sin(lt + i), 300 - 170 * tt, 1.1)}</g>`; }
  return g;
});
// 42 a phone call; then who will you thank?
const A42 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  if (lt < 7.9) {
    g += stand(DISC[0], 180, FL + 40, 0.44, false, { armF: -150, armB: -6, eyeOpen: blink(lt) });
    g += `<rect x="212" y="${FL - 262}" width="14" height="30" rx="4" fill="${INK}"/>`;
    g += stand(MUNI, 780, FL + 40, 0.44, true, { armF: -120, eyeOpen: blink(lt + 1) }, {});
    g += `<path d="M240,${FL - 250} Q480,${FL - 420} 740,${FL - 250}" fill="none" stroke="${MC.blue}" stroke-width="5" stroke-dasharray="4 12"/>`;
    for (let i = 0; i < 3; i++) { const tt = ((lt * 0.5 + i / 3) % 1); g += `<circle cx="${lerp(240, 740, tt)}" cy="${(1 - tt) * (1 - tt) * (FL - 250) + 2 * (1 - tt) * tt * (FL - 420) + tt * tt * (FL - 250)}" r="9" fill="${MC.red}" ${S(2)}/>`; }
    g += at(lt, 3.6, 780, 150, `<path d="M0,20 C-40,-10 -26,-40 0,-22 C26,-40 40,-10 0,20Z" fill="${MC.red}" ${S(3)}/>`);
  } else {
    g += stand(DISC[0], 300, FL + 40, 0.46, false, { armF: -130, headTilt: -8, eyeOpen: blink(lt) });
    g += thought(520, 150, 220, 90);
    [[MAN, 8.8, 420], [WOMAN, 9.7, 520], [MUNI, 10.6, 620]].forEach(([o, t0, x]: any) => { g += at(lt, t0, x, 190, fig(o, 0, 70, 0.17, false, { armF: 8, armB: -6 })); });
  }
  return g;
});
// 43 Parvati's tapasya: seasons pass, rain
const A43 = mk((lt) => {
  let g = bgForest(lt).replace(sunFace(820, 110, 40), '');
  const day = (lt * 0.5) % 1;
  g += glow(480, 200, 190, 0.35);
  g += seated(PARV, 480, FL - 20, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.green);
  g += lt < 8 ? sunFace(lerp(60, 900, day), 120 - 70 * Math.sin(Math.PI * day), 34) : '';
  if (lt > 5) g += at(lt, 5, 800, 120, moon(0, 0, 26, 0.3));
  if (lt > 8) g += cloud(260, 80, 1.8, '#9fb2c8') + cloud(700, 70, 1.6, '#aab9cc') + rain(lt, 40, 21);
  return g;
});
// 44 meets Shiva in the greenery; next video card
const A44 = mk((lt) => {
  let g = bgForest(lt) + `<rect x="12" y="12" width="${W - 24}" height="${H - 24}" fill="${MC.green}" opacity=".22"/>` + petals(lt, 11, 24);
  g += `<g opacity=".9">${tree(80, FL + 10, 0.7)}${tree(880, FL + 10, 0.7)}</g>`;
  const px = lerp(80, 340, ease(prog(lt, 0, 3.4)));
  g += stand(PARV, px, FL + 40, 0.46, false, { armF: lt > 3.5 ? -100 : 8, armB: lt > 3.5 ? -100 : -6, legSwing: walk(lt, lt < 3.4), eyeOpen: blink(lt) });
  g += fade(prog(lt, 2.6, 3.4), glow(640, 220, 130, 0.7) + stand(SHIVA, 640, FL + 40, 0.5, true, { armF: -60 + sway(lt, 6, 3), eyeOpen: blink(lt) }) + moon(660, FL - 270, 18, 0.25));
  if (lt > 5.2) g += fade(prog(lt, 5.2, 5.8), `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".92"/>`) + at(lt, 5.4, 480, 190, chip(0, 0, 'अगला वीडियो', MC.yellow, 26)) + at(lt, 5.8, 480, 290, T(0, 0, 'हरियाली तीज', 66, MC.yellow));
  return g;
});
// 45 comment question + Har Har Mahadev
const A45 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  if (lt < 4.8) {
    g += seated(DISC[0], 330, FL - 20, 0.4, false, { armF: -120, headTilt: -6, eyeOpen: blink(lt) }, {}, MC.saffron);
    g += at(lt, 0.3, 640, 150, bubble(0, 0, '…', 220, 40));
    g += at(lt, 1.6, 640, 280, `<g>${[-1, 0, 1].map((k) => `<circle cx="${k * 40}" cy="0" r="9" fill="${MC.red}"/>`).join('')}</g>`);
    g += at(lt, 1.0, 780, 320, flower(0, 0, 1.4));
  } else {
    g += stand(SHIVA, 480, FL + 40, 0.56, false, { armF: -60 + sway(lt, 6, 3), eyeOpen: blink(lt) }) + moon(500, FL - 305, 20, 0.25) + at(lt, 5.1, 480, 95, T(0, 0, 'हर हर महादेव', 54, MC.red)) + petals(lt, 7, 30);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 4.0, A1], [4.0, 12.9, A2], [12.9, 18.0, A3], [18.0, 26.0, A4], [26.0, 33.0, A5], [33.0, 40.7, A6], [40.7, 51.4, A7], [51.4, 61.4, A8],
  [61.4, 71.0, A9], [71.0, 79.6, A10], [79.6, 93.4, A11], [93.4, 100.4, A12], [100.4, 112.3, A13], [112.3, 120.9, A14], [120.9, 129.7, A15],
  [129.7, 140.7, A16], [140.7, 144.7, A17], [144.7, 154.6, A18], [154.6, 160.2, A19], [160.2, 170.0, A20], [170.0, 176.2, A21], [176.2, 184.0, A22],
  [184.0, 195.4, A23], [195.4, 207.0, A24], [207.0, 216.8, A25], [216.8, 224.8, A26], [224.8, 236.0, A27], [236.0, 242.5, A28], [242.5, 252.0, A29],
  [252.0, 261.0, A30], [261.0, 271.8, A31], [271.8, 281.5, A32], [281.5, 288.8, A33], [288.8, 297.0, A34], [297.0, 309.8, A35], [309.8, 314.4, A36],
  [314.4, 326.4, A37], [326.4, 331.0, A38], [331.0, 341.4, A39], [341.4, 350.0, A40], [350.0, 359.3, A41], [359.3, 371.4, A42], [371.4, 384.0, A43],
  [384.0, 392.8, A44], [392.8, 401.0, A45],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
