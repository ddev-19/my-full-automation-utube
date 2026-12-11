// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, scroll, moon, temple, horse, chip, pop, xdefs, rnd, blink, sway, axe,
  KRISH, MUNI, QUEEN, MAN, WOMAN, book, couch, lying, frame, bgForest, bgNight, bgPlain, bgWater, diya, bubble, badge,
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

// ---- cast ----
const KING = { skin: '#e2a46e', crown: 'king', beard: true, dhoti: MC.white, uttariya: MC.red };
const GAJA = { skin: '#d9915a', crown: 'king', dhoti: MC.white, uttariya: MC.yellow };
const CARP = { skin: '#d9a070', bun: true, bunColor: '#f4f1ea', beard: true, dhoti: MC.saffron, uttariya: MC.white };
const SHAB = { skin: '#a8683c', dhoti: MC.green, uttariya: MC.saffron, feather: false };
const PRIEST = { skin: '#d9915a', bun: true, dhoti: MC.white, uttariya: MC.saffron };
const MINIS = { skin: '#c98a5a', dhoti: MC.blue, uttariya: MC.white };

// ---- props ----
const idol = (x: number, y: number, s: number, kind: 'J' | 'B' | 'S' = 'J', lt = 0) => {
  const face = kind === 'J' ? '#1d1a24' : kind === 'B' ? '#f4f1ea' : '#f2c230';
  const body = kind === 'J' ? MC.red : kind === 'B' ? MC.blue : MC.green;
  const eyeC = kind === 'J' ? '#fff8ec' : '#fff8ec';
  const bl = 1 - 0.0 * lt;
  return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-34,0 L-26,-120 L26,-120 L34,0Z" fill="${body}" ${S(4)}/><rect x="-34" y="-30" width="68" height="14" fill="url(#tri)"/>` +
    `<circle cy="-168" r="58" fill="${face}" ${S(5)}/><path d="M-58,-200 Q0,-250 58,-200 L58,-212 Q0,-262 -58,-212Z" fill="${MC.yellow}" ${S(3)}/>` +
    [-24, 24].map((ex) => `<circle cx="${ex}" cy="-172" r="22" fill="${eyeC}" ${S(3)}/><circle cx="${ex}" cy="-172" r="10" fill="${INK}"/>`).join('') +
    `<path d="M-14,-132 Q0,-122 14,-132" fill="none" stroke="${kind === 'J' ? MC.red : INK}" stroke-width="4"/></g>`;
};
const wheel = (x: number, y: number, r: number, rot: number) => `<g transform="translate(${x},${y}) rotate(${rot})"><circle r="${r}" fill="${MC.maroon}" ${S(4)}/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="0" y1="0" x2="${(r * 0.9 * Math.cos(i * Math.PI / 4)).toFixed(1)}" y2="${(r * 0.9 * Math.sin(i * Math.PI / 4)).toFixed(1)}" stroke="${MC.yellow}" stroke-width="3"/>`).join('') + `<circle r="${r * 0.2}" fill="${MC.yellow}" ${S(2)}/></g>`;
const rath = (x: number, y: number, s: number, lt: number, col: string, kind: 'J' | 'B' | 'S', rot = 0, flag = true) => {
  const c2 = col === MC.red ? MC.yellow : MC.red;
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  g += `<rect x="-150" y="-110" width="300" height="60" rx="6" fill="${MC.maroon}" ${S(4)}/><rect x="-150" y="-110" width="300" height="16" fill="url(#tri)"/>`;
  g += `<rect x="-100" y="-290" width="200" height="180" fill="${col}" ${S(5)}/>`;
  for (let i = 0; i < 5; i++) g += `<rect x="${-100 + i * 40}" y="-290" width="20" height="180" fill="${c2}" opacity=".55"/>`;
  g += `<rect x="-62" y="-250" width="124" height="140" rx="10" fill="#2b170a" opacity=".35"/>`;
  g += `<path d="M-125,-290 L125,-290 L100,-340 L-100,-340Z" fill="${c2}" ${S(5)}/><path d="M-100,-340 L100,-340 L70,-390 L-70,-390Z" fill="${col}" ${S(5)}/><path d="M-70,-390 L70,-390 L0,-440Z" fill="${c2}" ${S(5)}/>`;
  g += `<line x1="0" y1="-440" x2="0" y2="-480" ${S(4)}/>` + (flag ? `<path d="M0,-480 Q${34 + Math.sin(lt * 4) * 8},-470 54,-462 Q${30 + Math.sin(lt * 4) * 8},-452 0,-446Z" fill="${MC.saffron}" ${S(3)}/>` : '');
  g += idol(0, -112, 0.5, kind, lt);
  g += wheel(-95, -46, 46, rot) + wheel(95, -46, 46, rot);
  return g + `</g>`;
};
const door = (x: number, y: number, s: number, open: number) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-250" width="180" height="250" rx="6" fill="#2b170a" ${S(5)}/>`;
  if (open > 0.5) g += glow(0, -120, 120, 0.7);
  g += `<path d="M-90,-250 L${-90 + 90 * (1 - open * 0.9)},-240 L${-90 + 90 * (1 - open * 0.9)},-10 L-90,0Z" fill="${MC.saffron}" ${S(4)}/>`;
  g += `<path d="M90,-250 L${90 - 90 * (1 - open * 0.9)},-240 L${90 - 90 * (1 - open * 0.9)},-10 L90,0Z" fill="${MC.saffron}" ${S(4)}/>`;
  g += `<path d="M-100,-250 Q0,-310 100,-250" fill="none" stroke="${MC.red}" stroke-width="10"/>`;
  return g + `</g>`;
};
const sea = (lt: number, y0 = 250) => { let g = `<rect y="${y0}" width="${W}" height="${H}" fill="#2f6fb5"/>`; for (let i = 0; i < 8; i++) g += `<path d="M${-40 + ((i * 140 + lt * 20) % 1040)},${y0 + 30 + i * 28} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`; return g; };
const crowd = (lt: number, y: number, n: number, x0: number, x1: number, s = 0.16, seed = 4, flip = false) => {
  const r = rnd(seed); let g = '';
  const cols = [MC.red, MC.green, MC.blue, MC.yellow, MC.saffron, MC.pink];
  for (let i = 0; i < n; i++) { const x = lerp(x0, x1, i / Math.max(1, n - 1)) + (r() - 0.5) * 14; const yy = y + (r() - 0.5) * 36; g += fig(i % 3 === 2 ? WOMAN : MAN, x, yy, s * (0.9 + r() * 0.2), flip, { armF: -100 + 12 * Math.sin(lt * 6 + i), armB: -100 + 10 * Math.sin(lt * 6 + i * 2), eyeOpen: 1 }, { uttariya: cols[i % 6] }); }
  return g;
};
const rope = (x1: number, y1: number, x2: number, y2: number) => `<path d="M${x1},${y1} Q${(x1 + x2) / 2},${(y1 + y2) / 2 + 22} ${x2},${y2}" fill="none" stroke="#6b4423" stroke-width="7" stroke-linecap="round"/>`;
const street = () => `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + `<rect y="${FL - 20}" width="${W}" height="${H}" fill="#e7c98a"/><rect y="${FL - 24}" width="${W}" height="6" fill="${INK}"/>`;
const templeBg = (x: number, s: number) => temple(x, FL - 20, s);
const tick = (x: number, y: number) => `<g transform="translate(${x},${y})"><circle r="26" fill="${MC.green}" ${S(3)}/><path d="M-12,0 L-3,10 L13,-10" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/></g>`;

// 1 crowd on a road
const A1 = mk((lt) => {
  let g = street() + sunFace(480, 110, 50) + cloud(200, 120, 0.6) + cloud(760, 150, 0.7);
  g += crowd(lt, FL + 10, 14, 80, 880, 0.2, 5) + crowd(lt, FL + 70, 12, 120, 860, 0.24, 8);
  g += at(lt, 1.6, 480, 80, chip(0, 0, 'लाखों भक्त', MC.red, 28));
  return g;
});
// 2 three chariots, pulling
const A2 = mk((lt) => {
  const x = lt * 14; let g = street();
  g += rath(210 + x, FL + 30, 0.78, lt, MC.red, 'B', lt * 40) + rath(480 + x, FL + 30, 0.78, lt, MC.green, 'J', lt * 40) + rath(750 + x, FL + 30, 0.78, lt, MC.blue, 'S', lt * 40);
  g += rope(900 + x, FL + 5, 960, FL + 70) + crowd(lt, FL + 85, 6, 700, 920, 0.2, 9, true) + crowd(lt, FL + 85, 6, 20, 120, 0.2, 10);
  g += at(lt, 0.6, 480, 80, chip(0, 0, 'तीन विशाल रथ', MC.red, 28));
  return g;
}, 0.05);
// 3 gods themselves, not kings
const A3 = mk((lt) => {
  let g = street() + glow(480, 240, 260, 0.5);
  g += rath(480, FL + 40, 1.1, lt, MC.red, 'J', lt * 20);
  g += crowd(lt, FL + 85, 7, 40, 300, 0.22, 3) + crowd(lt, FL + 85, 7, 660, 920, 0.22, 6);
  g += at(lt, 6.0, 480, 70, chip(0, 0, 'स्वयं भगवान', MC.saffron, 30));
  g += at(lt, 8.5, 800, 170, `<g transform="scale(.9)">${temple(0, 120, 0.3)}</g><path d="M-10,100 L90,100" stroke="${MC.red}" stroke-width="5" stroke-dasharray="6 6" opacity="${prog(lt, 8.5, 9.5)}"/>`);
  return g;
});
// 4 Jagannath; the word juggernaut
const A4 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 300, 200, 0.5);
  g += idol(480, FL + 50, 1.3, 'J', lt);
  g += at(lt, 0.4, 480, 75, T(0, 0, 'जगन्नाथ', 52, MC.red)) ;
  g += at(lt, 3.2, 150, 200, chip(0, 0, 'रथ यात्रा', MC.saffron, 26));
  g += at(lt, 5.2, 800, 200, chip(0, 0, 'Juggernaut', MC.blue, 26));
  return g;
});
// 5 odd idols: big round eyes, no hands/feet
const A5 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += idol(480, FL + 60, 1.1, 'J', lt) + idol(260, FL + 60, 0.95, 'B', lt) + idol(700, FL + 60, 0.85, 'S', lt);
  g += `<g opacity="${prog(lt, 3.8, 4.4)}"><ellipse cx="480" cy="210" rx="70" ry="30" fill="none" stroke="${MC.red}" stroke-width="5" stroke-dasharray="8 6"/></g>`;
  if (lt > 3.9) g += at(lt, 3.9, 480, 130, chip(0, 0, 'हाथ-पैर नहीं', MC.red, 26));
  if (lt > 6.4) g += at(lt, 6.4, 860, 170, T(0, 0, '?', 96, MC.red));
  return g;
});
// 6 Puri by the sea with temple
const A6 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + cloud(560, 90, 0.6);
  g += `<rect y="300" width="${W}" height="${H}" fill="#f0d9a0"/>` + sea(lt, 300).replace(`y="300"`, `y="300" height="70"`);
  g += temple(640, 335, 0.62);
  g += at(lt, 0.6, 300, 80, chip(0, 0, 'ओडिशा · पुरी', MC.red, 28));
  g += at(lt, 3.8, 150, 400, idol(0, 0, 0.5, 'B')) + at(lt, 4.5, 260, 400, idol(0, 0, 0.55, 'J')) + at(lt, 5.2, 360, 400, idol(0, 0, 0.42, 'S'));
  g += at(lt, 7.6, 480, 470, `<g>` + `</g>`);
  g += at(lt, 8.3, 150, 470, chip(0, 0, 'बड़े भाई', MC.blue, 18)) + at(lt, 10.0, 360, 470, chip(0, 0, 'छोटी बहन', MC.green, 18));
  return g;
});
// 7 Jagannath = lord of the world; Vishnu; Krishna
const A7 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + glow(300, 250, 230, 0.5);
  g += idol(300, FL + 50, 1.2, 'J', lt);
  g += at(lt, 0.8, 300, 70, chip(0, 0, 'जगत के नाथ', MC.red, 28));
  const e = prog(lt, 4.0, 5.0);
  g += at(lt, 4.4, 640, 90, chip(0, 0, 'विष्णु', MC.blue, 28));
  g += fade(prog(lt, 7.0, 7.8), fig(KRISH, 700, FL + 45, 0.55, false, { armF: -60, armB: -6, eyeOpen: blink(lt) })) + at(lt, 7.4, 700, 140, chip(0, 0, 'कृष्ण', MC.blue, 26));
  return g;
});
// 8 the story of the idols (scroll)
const A8 = mk((lt) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="40" y="40" width="880" height="440" rx="20" fill="url(#dotsY)" opacity=".2"/>`;
  g += book(480, 230, 1.5, 0.7 + 0.2 * Math.sin(lt * 2));
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'मूर्तियों की कथा', MC.saffron, 30));
  g += at(lt, 4.8, 480, 400, chip(0, 0, 'कई रूप', MC.yellow, 26));
  return g;
});
// 9 King Indradyumna hears of Nilamadhava in the forest
const A9 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(KING, 200, FL + 50, 0.5, false, { armF: lt > 5 ? -70 + sway(lt, 8, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.8, 200, 90, chip(0, 0, 'राजा इंद्रद्युम्न', MC.red, 22));
  g += at(lt, 3.8, 600, 240, `<g>${glow(0, 20, 90, 0.7 + 0.2 * Math.sin(lt * 3))}${idol(0, 80, 0.4, 'J')}</g>`);
  g += at(lt, 4.4, 600, 100, chip(0, 0, 'नीलमाधव', MC.blue, 24));
  [0, 1, 2].forEach((i) => { if (lt > 8.5 + i * 0.3) g += fade(prog(lt, 8.5 + i * 0.3, 9 + i * 0.3), fig(SHAB, 720 + i * 70, FL + 55, 0.34, true, { armF: -100, armB: -100, eyeOpen: 1 })); });
  g += at(lt, 9.2, 790, 170, chip(0, 0, 'शबर जनजाति', MC.green, 18));
  return g;
});
// 10 minister sent; idol vanishes
const A10 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(KING, 160, FL + 50, 0.48, false, { armF: -60, armB: -6, eyeOpen: blink(lt) });
  const mx = lerp(260, 900, ease(prog(lt, 0.8, 3.4)));
  g += fig(MINIS, mx, FL + 55, 0.4, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 3.4 && lt > 0.8), eyeOpen: blink(lt) });
  if (lt > 3.4) { const v = 1 - prog(lt, 3.8, 5.0); g += `<g opacity="${v.toFixed(2)}">${glow(560, 300, 80, 0.7)}${idol(560, 380, 0.5, 'J')}</g>`; }
  if (lt > 5.0) g += at(lt, 5.0, 560, 280, T(0, 0, '?', 90, MC.red));
  return g;
});
// 11 dream; log floats in the sea
const A11 = mk((lt) => {
  let g = bgNight(lt) + sea(lt, 330);
  g += `<rect y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>` + couch(380, FL - 10, 0.9) + lying(KING, 260, FL - 70, 0.36);
  const b = ease(prog(lt, 1.0, 2.2));
  g += `<g transform="translate(720,140) scale(${b}) scale(.85)"><circle r="12" cx="-60" cy="60" fill="${MC.cream}" ${S(2)}/><circle r="20" cx="-30" cy="30" fill="${MC.cream}" ${S(2)}/><ellipse rx="190" ry="105" fill="${MC.cream}" ${S(4)}/><ellipse rx="172" ry="90" fill="#16315a"/>${glow(0, 0, 70, 0.4)}<g transform="translate(${-120 + 120 * prog(lt, 3, 7.0)},20)"><rect x="-70" y="-8" width="140" height="26" rx="12" fill="#a0603a" ${S(3)}/><ellipse cx="70" cy="5" rx="9" ry="13" fill="#d9a070" ${S(2)}/></g></g>`;
  const lx = lerp(1050, 620, ease(prog(lt, 3.4, 7.8)));
  g += `<g transform="translate(${lx},${400 + 4 * Math.sin(lt * 3)})">${glow(0, 0, 100, 0.55)}<rect x="-110" y="-16" width="220" height="38" rx="18" fill="#a0603a" ${S(4)}/><ellipse cx="110" cy="3" rx="12" ry="19" fill="#d9a070" ${S(3)}/><path d="M-60,-10 L-50,10 M0,-10 L10,10 M50,-10 L60,10" stroke="#6b3a1a" stroke-width="3"/></g>`;
  return g;
});
// 12 log on shore, craftsmen fail
const A12 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/><rect y="${FL - 30}" width="${W}" height="${H}" fill="#f0d9a0"/>` + sea(lt, 250).replace(`height="${H}"`, 'height="120"');
  g += `<g transform="translate(480,${FL + 40})"><rect x="-190" y="-30" width="380" height="50" rx="22" fill="#a0603a" ${S(5)}/><ellipse cx="190" cy="-5" rx="16" ry="25" fill="#d9a070" ${S(3)}/>${glow(0, -10, 150, 0.4)}</g>`;
  g += at(lt, 0.2, 480, 190, chip(0, 0, 'दिव्य लकड़ी', MC.saffron, 26));
  [[180, 1.8, 0], [790, 3.2, 1]].forEach(([x, t0, k]) => { g += fade(prog(lt, t0, t0 + 0.4), fig({ ...MAN, dhoti: MC.green }, x, FL + 70, 0.4, k === 1, { armF: -80 + 40 * Math.sin(lt * 8 + k), armB: -6, eyeOpen: blink(lt + k) }, { handItem: axe })); });
  if (lt > 2.4) g += at(lt, 2.8, 480, 90, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="12" stroke-linecap="round"/>`);
  return g;
});
// 13 old carpenter = Vishwakarma
const A13 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(780, FL - 20, 0.45);
  const x = lerp(-60, 420, ease(prog(lt, 0.2, 3.4)));
  g += fig(CARP, x, FL + 50, 0.5, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 3.4), eyeOpen: blink(lt) }, { handItem: axe });
  g += at(lt, 2.6, 130, 150, chip(0, 0, 'बूढ़ा बढ़ई', MC.saffron, 26));
  if (lt > 4.6) g += glow(x, 250, 120 * prog(lt, 4.6, 5.6), 0.8) + at(lt, 5.2, 560, 120, chip(0, 0, 'विश्वकर्मा', MC.blue, 28));
  return g;
});
// 14 closed room condition
const A14 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += door(620, FL + 20, 1.2, 0);
  g += fig(CARP, 360, FL + 55, 0.5, false, { armF: lt > 2 ? -80 + sway(lt, 10, 5) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 1.8, 330, 120, bubble(0, 0, 'बंद कमरे में', 250, 28));
  g += fig(KING, 120, FL + 55, 0.42, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 5.6) { g += at(lt, 5.6, 620, 110, `<g><circle r="40" fill="${MC.cream}" ${S(4)}/><path d="M-14,-6 L-14,-18 Q0,-34 14,-18 L14,-6" fill="none" stroke="${INK}" stroke-width="5"/><rect x="-20" y="-8" width="40" height="30" rx="5" fill="${MC.yellow}" ${S(3)}/></g>`); }
  if (lt > 8.6) g += fade(prog(lt, 8.6, 9.3), `<rect x="${620 - 108}" y="${FL - 300}" width="216" height="310" fill="${MC.maroon}" opacity=".0"/>`) + at(lt, 8.6, 620, FL - 330, chip(0, 0, 'दरवाज़ा नहीं खुलेगा', MC.red, 20));
  return g;
});
// 15 tool sounds then silence
const A15 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + door(480, FL + 20, 1.4, 0);
  const sound = lt < 2.2;
  if (sound) for (let i = 0; i < 6; i++) { const a = lt * 8 + i; g += `<path d="M${300 + i * 70},${200 + 30 * Math.sin(a)} l16,-12 l-4,22 l18,-4" fill="none" stroke="${MC.saffron}" stroke-width="5" stroke-linecap="round" opacity=".9"/>`; }
  else g += at(lt, 2.4, 480, 80, chip(0, 0, 'आवाज़ बंद', MC.red, 28)) + `<g opacity="${prog(lt, 2.4, 3)}" transform="translate(800,170)"><circle r="40" fill="${MC.cream}" ${S(4)}/><path d="M-20,-8 L-8,-8 L8,-22 L8,22 L-8,8 L-20,8Z" fill="${INK}"/><path d="M16,-18 L36,18 M36,-18 L16,18" stroke="${MC.red}" stroke-width="5"/></g>`;
  g += `<g opacity="${1 - prog(lt, 0, 0.1)}"></g>`;
  g += at(lt, 0.4, 480, 330, `<g transform="translate(0,-100)">${lt < 2.2 ? '' : ''}</g>`);
  g += at(lt, 0.2, 130, 120, `<g>${[1, 2, 3].map((i) => `<circle cx="${i * 10}" cy="${-i * 8}" r="${4 + i}" fill="${MC.saffron}" opacity="${sound ? 0.8 : 0}"/>`).join('')}</g>`);
  return g;
});
// 16 king worried
const A16 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + door(700, FL + 20, 1.0, 0);
  g += fig(KING, 330, FL + 55, 0.52, false, { armF: lt > 1.4 ? 40 : 8, armB: -6, headTilt: 14, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 330, 100, T(0, 0, '!', 70, MC.red));
  g += at(lt, 1.9, 330, 110, bubble(0, 0, 'कहीं भूखा-प्यासा?', 330, 26, INK));
  g += at(lt, 3.2, 520, 200, `<g><circle r="26" fill="${MC.cream}" ${S(3)}/><path d="M-20,-8 Q0,-26 20,-8" fill="none" stroke="${INK}" stroke-width="3"/><path d="M-14,10 Q0,0 14,10" fill="none" stroke="${INK}" stroke-width="3"/></g>`);
  return g;
});
// 17 the queen says: open the door
const A17 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + door(760, FL + 20, 0.95, 0);
  g += fig({ ...QUEEN }, 230, FL + 55, 0.5, false, { armF: -75 + sway(lt, 8, 5), armB: -6, eyeOpen: blink(lt) }) + at(lt, 0.4, 230, 100, chip(0, 0, 'रानी', MC.red, 22));
  g += fig(KING, 470, FL + 55, 0.52, true, { armF: 8, armB: -6, headTilt: lt > 4.3 ? -10 : 0, eyeOpen: blink(lt) });
  g += at(lt, 1.8, 340, 150, bubble(0, 0, 'खोलकर देखिए', 270, 26, INK));
  if (lt > 5.0) g += at(lt, 5.0, 470, 100, chip(0, 0, 'सब्र टूटा', MC.red, 26));
  return g;
});
// 18 door opens: empty room
const A18 = mk((lt) => {
  const o = ease(prog(lt, 0.6, 1.8));
  let g = bgPlain('#f8e7bf', '#c9a25e') + door(560, FL + 20, 1.3, o);
  if (o > 0.6) g += at(lt, 2.2, 560, FL - 150, `<g>${[0, 1, 2, 3].map((i) => `<circle cx="${-60 + i * 40}" cy="${i % 2 * 12}" r="3" fill="${MC.saffron}"/>`).join('')}</g>`);
  g += fig(KING, 200, FL + 55, 0.52, false, { armF: -70, armB: -50, headTilt: -8, eyeOpen: 1 }) + fig(QUEEN, 100, FL + 60, 0.46, false, { armF: 8, armB: -6, eyeOpen: 1 });
  if (lt > 3.4) g += at(lt, 3.4, 800, 150, chip(0, 0, 'बढ़ई नहीं', MC.red, 28)) + at(lt, 3.8, 800, 230, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`);
  return g;
});
// 19 three idols, unfinished
const A19 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 260, 300, 0.45);
  g += fade(prog(lt, 0.3, 0.8), at(lt, 0.3, 480, FL + 55, idol(0, 0, 1.15, 'J', lt)));
  g += at(lt, 2.0, 270, FL + 55, idol(0, 0, 0.95, 'B', lt)) + at(lt, 2.9, 700, FL + 55, idol(0, 0, 0.85, 'S', lt));
  g += at(lt, 3.6, 480, 70, chip(0, 0, 'तीन मूर्तियाँ', MC.saffron, 28));
  g += at(lt, 5.4, 480, 480, T(0, 0, 'अधूरी', 40, MC.red));
  return g;
}, 0.04);
// 20 no hands, king remorse
const A20 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += idol(620, FL + 55, 1.2, 'J', lt);
  g += at(lt, 0.3, 790, 250, `<g><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="7" stroke-linecap="round"/></g>`);
  g += at(lt, 0.4, 620, 110, chip(0, 0, 'हाथ-पैर नहीं', MC.red, 26));
  const k = ease(prog(lt, 2.8, 4.2));
  g += fig(KING, 240, FL + 55 + 20 * k, 0.5, false, { armF: lerp(8, 40, k), armB: -6, headTilt: 24 * k, eyeOpen: lt > 3 ? 0.3 : 1 });
  g += at(lt, 3.2, 240, 100, chip(0, 0, 'पछतावा', MC.maroon, 26));
  return g;
});
// 21 divine voice from the sky
const A21 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#2a1840"/>` + `<rect y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  const v = ease(prog(lt, 0.8, 2.4));
  g += glow(480, 60, 260 * v, 0.8 * v);
  g += cloud(330, 90, 0.8) + cloud(640, 100, 0.8);
  for (let i = 0; i < 3; i++) { const r = ((lt * 80 + i * 40) % 120); g += `<circle cx="480" cy="110" r="${40 + r}" fill="none" stroke="${MC.cream}" stroke-width="3" opacity="${(1 - r / 120) * v}"/>`; }
  g += idol(620, FL + 55, 1.0, 'J', lt) + fig(KING, 280, FL + 55, 0.5, false, { armF: -100, armB: -100, headTilt: -10, eyeOpen: 1 });
  g += at(lt, 4.8, 480, 200, bubble(0, 0, 'चिंता मत करो', 260, 28));
  g += at(lt, 7.4, 480, 290, bubble(0, 0, 'मैं इसी रूप में', 300, 26, MC.maroon).replace('<path d="M-20,28 L-34,52 L6,28Z"', '<path d="M0,0"'));
  return g;
});
// 22 Brahma + installed
const A22 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + temple(300, FL - 10, 0.9);
  g += at(lt, 0.4, 700, 90, chip(0, 0, 'ब्रह्मा जी का वचन', MC.saffron, 24));
  g += fig({ ...MUNI, skin: '#e9b48a' }, 740, FL + 50, 0.46, true, { armF: -70 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  if (lt > 4.4) { const s = pop(lt, 4.4); g += glow(300, FL - 70, 130 * s, 0.7); g += `<g transform="translate(220,${FL - 10})">${idol(0, 0, 0.42 * s, 'B')}</g><g transform="translate(300,${FL - 10})">${idol(0, 0, 0.5 * s, 'J')}</g><g transform="translate(375,${FL - 10})">${idol(0, 0, 0.38 * s, 'S')}</g>`; }
  g += at(lt, 5.4, 480, 480, chip(0, 0, 'स्थापित', MC.green, 26));
  return g;
});
// 23 two forms: king story
const A23 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 0.2, 480, 60, chip(0, 0, 'कथा के दो रूप', MC.red, 30));
  g += `<line x1="480" y1="100" x2="480" y2="500" stroke="${MC.maroon}" stroke-width="4" stroke-dasharray="8 8"/>`;
  g += at(lt, 0.8, 240, 110, chip(0, 0, 'पहला रूप', MC.blue, 22));
  g += temple(250, FL + 20, 0.55) + fig(KING, 110, FL + 60, 0.45, false, { armF: lt > 2.4 ? -90 + sway(lt, 6, 4) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 3.0, 250, 480, chip(0, 0, 'राजा ने बनवाया मंदिर', MC.maroon, 20));
  return g;
});
// 24 second: Shabara Nilamadhava; Daitapati
const A24 = mk((lt) => {
  let g = bgForest(lt);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'दूसरी परंपरा', MC.green, 26));
  g += `<g transform="translate(480,${FL - 20})">${glow(0, -90, 110, 0.6)}${idol(0, 0, 0.7, 'J', lt)}</g>`;
  g += at(lt, 1.8, 480, 150, chip(0, 0, 'नीलमाधव', MC.blue, 24));
  [0, 1, 2].forEach((i) => { g += fade(prog(lt, 1.2 + i * 0.3, 1.7 + i * 0.3), fig(SHAB, 220 + i * 70, FL + 50 + (i % 2) * 14, 0.38, false, { armF: -100, armB: -100, eyeOpen: blink(lt + i) })); });
  g += at(lt, 3.8, 230, 150, chip(0, 0, 'शबर', MC.saffron, 22));
  if (lt > 6.6) [0, 1, 2].forEach((i) => { g += fade(prog(lt, 6.6 + i * 0.3, 7.1 + i * 0.3), fig(PRIEST, 740 + i * 70, FL + 50 + (i % 2) * 14, 0.4, true, { armF: -60 + sway(lt, 8, 3 + i), armB: -6, eyeOpen: 1 })); });
  if (lt > 7.0) g += at(lt, 7.0, 800, 150, chip(0, 0, 'दइतापति सेवक', MC.red, 22));
  if (lt > 11) g += at(lt, 11.0, 480, 260, `<path d="M-60,0 L60,0 M40,-14 L60,0 L40,14 M-40,-14 L-60,0 L-40,14" fill="none" stroke="${MC.red}" stroke-width="5"/>`);
  return g;
});
// 25 both told together; 14 vs 21 days
const A25 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += at(lt, 0.3, 480, 90, chip(0, 0, 'दोनों बातें साथ-साथ', MC.green, 28));
  g += fig(KING, 240, FL + 55, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(SHAB, 720, FL + 55, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 0.5) });
  g += `<path d="M330,330 Q480,270 630,330" fill="none" stroke="${MC.red}" stroke-width="6" stroke-dasharray="10 8"/>`;
  g += at(lt, 3.4, 330, 200, badge(0, 0, '१४', 'दिन', MC.blue, 0.6)) + at(lt, 5.2, 640, 200, badge(0, 0, '२१', 'दिन', MC.red, 0.6));
  return g;
});
// 26 why rath yatra: maasi's house, Gundicha 3km
const A26 = mk((lt) => {
  let g = street() + temple(120, FL - 20, 0.6) + `<g transform="translate(840,0)">${temple(0, FL - 20, 0.5)}</g>`;
  g += at(lt, 0.4, 140, 90, chip(0, 0, 'जगन्नाथ मंदिर', MC.red, 20));
  g += at(lt, 2.8, 820, 90, chip(0, 0, 'गुंडिचा मंदिर', MC.saffron, 22));
  g += at(lt, 3.2, 820, 150, chip(0, 0, 'मौसी का घर', MC.green, 20));
  const x = lerp(150, 760, ease(prog(lt, 5.0, 9.8)));
  g += rath(x, FL + 15, 0.42, lt, MC.green, 'J', lt * 50);
  g += `<path d="M150,${FL + 40} L800,${FL + 40}" stroke="${MC.red}" stroke-width="4" stroke-dasharray="10 8"/>`;
  g += at(lt, 7.6, 480, FL + 85, chip(0, 0, '≈ ३ किमी', MC.maroon, 22));
  return g;
});
// 27 folk tale: Subhadra wants to see the city
const A27 = mk((lt) => {
  let g = street() + palace(780, FL - 20, 0.55) + palace(120, FL - 20, 0.45);
  g += at(lt, 0.3, 150, 70, chip(0, 0, 'लोक कथा', MC.green, 26));
  g += fig({ ...WOMAN, dhoti: MC.green, uttariya: MC.yellow, skin: '#f2c230' }, 440, FL + 55, 0.52, false, { armF: -70 + sway(lt, 10, 3), armB: -6, eyeOpen: blink(lt) }, { crown: 'king' });
  g += at(lt, 1.6, 440, 110, chip(0, 0, 'सुभद्रा', MC.green, 24));
  g += at(lt, 2.8, 640, 150, `<g><circle r="40" fill="${MC.cream}" ${S(4)}/><circle r="12" fill="${INK}"/><path d="M-40,0 Q0,-34 40,0 Q0,34 -40,0Z" fill="none" ${S(4)}/></g>`);
  return g;
});
// 28 date
const A28 = mk((lt) => {
  let g = bgNight(lt);
  g += `<g transform="translate(300,${230 + 0})"><rect x="-170" y="-130" width="340" height="270" rx="18" fill="${MC.cream}" ${S(5)}/><rect x="-170" y="-130" width="340" height="70" rx="18" fill="${MC.red}" ${S(5)}/>${T(0, -80, 'आषाढ़', 44, '#fff')}</g>`;
  g += at(lt, 1.2, 300, 270, T(0, 0, 'शुक्ल द्वितीया', 38, MC.maroon));
  g += moon(700, 190, 80, 0.2) + at(lt, 1.8, 700, 330, chip(0, 0, 'द्वितीया', MC.yellow, 24));
  g += at(lt, 3.8, 480, 450, chip(0, 0, '५ जुलाई २०२७ · सोमवार', MC.saffron, 30));
  return g;
});
// 29 snana: bath with pots
const A29 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + at(lt, 0.3, 480, 70, chip(0, 0, 'स्नान पूर्णिमा', MC.blue, 28));
  g += idol(480, FL + 55, 1.2, 'J', lt);
  const p = (x: number, k: number) => { const tt = (lt * 0.9 + k) % 2; return `<g transform="translate(${x},${150 + 6 * Math.sin(lt * 3 + k)}) rotate(${-40 * Math.min(1, tt)})"><path d="M-26,0 Q-34,40 0,46 Q34,40 26,0Z" fill="${MC.saffron}" ${S(4)}/><rect x="-14" y="-12" width="28" height="14" fill="${MC.yellow}" ${S(3)}/></g><path d="M${x - 10},${170} q-6,40 4,80" fill="none" stroke="#6fb3e8" stroke-width="5" stroke-linecap="round" opacity="${lt > 1 ? 0.9 : 0}"/>`; };
  g += p(370, 0) + p(590, 0.7);
  g += fig(PRIEST, 200, FL + 55, 0.46, false, { armF: -70, armB: -6, eyeOpen: blink(lt) }) + fig(PRIEST, 760, FL + 55, 0.46, true, { armF: -70, armB: -6, eyeOpen: blink(lt + 1) });
  return g;
});
// 30 falls ill; 15 days, no darshan
const A30 = mk((lt) => {
  let g = bgPlain('#f0e6d0', '#c9a25e');
  g += door(480, FL + 20, 1.2, 0);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'माना जाता है: बीमार', MC.red, 26));
  g += at(lt, 2.0, 170, 220, `<g><circle r="46" fill="${MC.cream}" ${S(4)}/><path d="M0,-30 L0,0 L18,14" fill="none" stroke="${INK}" stroke-width="5" stroke-linecap="round"/></g>`);
  g += at(lt, 3.6, 800, 220, badge(0, 0, '१५', 'दिन', MC.red, 0.7));
  g += crowd(lt, FL + 85, 5, 120, 340, 0.2, 12) + crowd(lt, FL + 85, 5, 640, 880, 0.2, 15, true);
  return g;
});
// 31 new eyes; doors open
const A31 = mk((lt) => {
  const o = ease(prog(lt, 3.0, 4.2));
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 260, 260 * o, 0.6 * o);
  g += door(480, FL + 20, 1.3, o);
  g += `<g opacity="${o}">${idol(480, FL + 15, 0.85, 'J', lt)}</g>`;
  g += fade(prog(lt, 0.2, 0.8), at(lt, 0.2, 480, 90, chip(0, 0, 'नए नेत्र', MC.saffron, 28)));
  g += at(lt, 0.8, 200, 240, `<g><circle r="30" fill="#fff8ec" ${S(4)}/><circle r="14" fill="${INK}"/></g><g transform="translate(70,0)"><circle r="30" fill="#fff8ec" ${S(4)}/><circle r="14" fill="${INK}"/></g>`);
  if (lt > 3.6) g += at(lt, 3.6, 480, 480, chip(0, 0, 'दर्शन खुले', MC.green, 26)) + crowd(lt, FL + 85, 5, 60, 280, 0.2, 13) + crowd(lt, FL + 85, 5, 680, 900, 0.2, 14, true);
  return g;
});
// 32 chariots, new every year; Nandighosh 16
const A32 = mk((lt) => {
  let g = street();
  g += rath(480, FL + 40, 1.05, lt, MC.red, 'J', 0);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'हर साल नए रथ', MC.green, 26));
  g += at(lt, 1.5, 150, 160, chip(0, 0, 'नंदीघोष', MC.red, 26)) + at(lt, 2.2, 150, 230, badge(0, 0, '१६', 'पहिये', MC.red, 0.6));
  g += fade(prog(lt, 0.2, 1.0), `<g transform="translate(830,${FL + 20})"><rect x="-70" y="-30" width="140" height="30" fill="#a0603a" ${S(3)}/><rect x="-60" y="-56" width="120" height="26" fill="#c68a50" ${S(3)}/></g>`);
  return g;
});
// 33 other two chariots 14 and 12; tall wood
const A33 = mk((lt) => {
  let g = street();
  g += rath(250, FL + 40, 0.9, lt, MC.green, 'B', 0) + rath(700, FL + 40, 0.82, lt, MC.blue, 'S', 0);
  g += at(lt, 0.3, 250, 60, chip(0, 0, 'तालध्वज', MC.green, 24)) + at(lt, 0.9, 250, 125, badge(0, 0, '१४', 'पहिये', MC.green, 0.5));
  g += at(lt, 4.0, 700, 60, chip(0, 0, 'दर्पदलन', MC.blue, 24)) + at(lt, 4.6, 700, 125, badge(0, 0, '१२', 'पहिये', MC.blue, 0.5));
  if (lt > 8.2) g += at(lt, 8.2, 480, 300, `<g><path d="M0,-70 L0,70 M-16,-52 L0,-70 L16,-52 M-16,52 L0,70 L16,52" stroke="${MC.red}" stroke-width="7" fill="none" stroke-linecap="round"/></g>`) + at(lt, 8.4, 480, 400, chip(0, 0, 'बहुत ऊँचे', MC.red, 22));
  return g;
});
// 34 Chhera Pahanra intro
const A34 = mk((lt) => {
  let g = street() + sunFace(480, 100, 44);
  g += rath(480, FL + 40, 0.95, lt, MC.red, 'J', 0);
  g += at(lt, 0.8, 200, 90, chip(0, 0, 'छेरा पहँरा', MC.saffron, 32));
  g += crowd(lt, FL + 85, 5, 60, 280, 0.2, 21) + crowd(lt, FL + 85, 5, 680, 900, 0.2, 22, true);
  return g;
});
// 35 Gajapati king sweeps with golden broom
const A35 = mk((lt) => {
  const broom = (x: number, y: number, rot: number) => `<g transform="translate(${x},${y}) rotate(${rot})"><line x1="0" y1="-90" x2="0" y2="0" stroke="${MC.yellow}" stroke-width="9" stroke-linecap="round"/><path d="M-26,0 L26,0 L40,60 L-40,60Z" fill="${MC.yellow}" ${S(3)}/>${[-20, -8, 4, 16].map((x2) => `<line x1="${x2}" y1="6" x2="${x2 * 1.4}" y2="56" stroke="${MC.saffron}" stroke-width="3"/>`).join('')}</g>`;
  let g = street() + glow(480, 250, 220, 0.4);
  g += `<g transform="translate(480,${FL + 20})"><rect x="-300" y="-30" width="600" height="40" rx="6" fill="${MC.maroon}" ${S(4)}/><rect x="-300" y="-30" width="600" height="12" fill="url(#tri)"/></g>`;
  g += `<g transform="translate(480,${FL - 60})"><rect x="-90" y="-210" width="180" height="180" fill="${MC.red}" ${S(5)}/>${idol(0, -32, 0.5, 'J', lt)}</g>`;
  const sw = Math.sin(lt * 4);
  g += fig(GAJA, 420 + 12 * sw, FL + 10, 0.5, false, { armF: -50, armB: -30, eyeOpen: blink(lt) });
  g += broom(470 + 40 * sw, FL - 20, 25 * sw + 10);
  g += at(lt, 1.0, 230, 110, chip(0, 0, 'गजपति राजा', MC.red, 24)) + at(lt, 4.0, 720, 130, chip(0, 0, 'सोने की झाड़ू', MC.saffron, 26));
  g += at(lt, 7.6, 480, 480, chip(0, 0, 'सब बराबर', MC.green, 30));
  return g;
});
// 36 devotees pull ropes
const A36 = mk((lt) => {
  const x = 380 + lt * 10; let g = street() + petals(lt, 11, 24);
  g += rath(x, FL + 40, 0.9, lt, MC.red, 'J', lt * 40);
  g += rope(x + 130, FL, 960, FL + 60);
  g += crowd(lt, FL + 85, 9, 640, 930, 0.22, 31, true) + crowd(lt, FL + 125, 6, 700, 920, 0.26, 32, true);
  g += at(lt, 0.8, 200, 100, chip(0, 0, 'रस्सा खींचना · पुण्य', MC.saffron, 24));
  return g;
}, 0.045);
// 37 nine days in Gundicha and return
const A37 = mk((lt) => {
  let g = street() + temple(780, FL - 20, 0.6);
  g += at(lt, 0.3, 780, 90, chip(0, 0, 'गुंडिचा मंदिर', MC.saffron, 22));
  g += at(lt, 0.6, 300, 120, badge(0, 0, '९', 'दिन', MC.red, 0.7));
  const back = ease(prog(lt, 3.2, 6.6));
  g += rath(lerp(640, 150, back), FL + 40, 0.5, lt, MC.red, 'J', lt * 30);
  g += at(lt, 4.2, 480, 90, chip(0, 0, 'बहुड़ा यात्रा', MC.green, 28));
  g += `<path d="M600,${FL + 80} L180,${FL + 80} M200,${FL + 66} L180,${FL + 80} L200,${FL + 94}" fill="none" stroke="${MC.red}" stroke-width="5"/>`;
  return g;
});
// 38 Ahmedabad
const A38 = mk((lt) => {
  let g = street() + temple(220, FL - 20, 0.65) + cloud(700, 100, 0.7);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'अहमदाबाद', MC.red, 32));
  const x = lerp(260, 760, ease(prog(lt, 1.0, 8)));
  g += rath(x, FL + 40, 0.6, lt, MC.red, 'J', lt * 30);
  g += crowd(lt, FL + 100, 8, 60, 900, 0.2, 41);
  return g;
});
// 39 Bengal Mahesh + ISKCON world
const A39 = mk((lt) => {
  let g = street();
  if (lt < 5.4) {
    g += at(lt, 0.3, 480, 70, chip(0, 0, 'पश्चिम बंगाल · महेश', MC.green, 28));
    g += rath(480, FL + 40, 0.85, lt, MC.green, 'J', lt * 20) + crowd(lt, FL + 100, 8, 60, 900, 0.2, 51);
    g += at(lt, 2.8, 800, 140, chip(0, 0, 'बहुत पुरानी', MC.maroon, 22));
  } else {
    g = bgPlain('#e9f0f8', '#c9a25e');
    const gx = 480, gy = 230;
    g += `<g transform="translate(${gx},${gy})"><circle r="150" fill="#2f6fb5" ${S(5)}/><path d="M-60,-100 Q-30,-70 -70,-30 Q-110,0 -90,60 M30,-130 Q70,-90 50,-40 Q90,0 110,-20 M-40,60 Q10,90 60,70" fill="${MC.green}" ${S(3)}/><ellipse rx="150" ry="40" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/></g>`;
    g += at(lt, 5.8, 480, 70, chip(0, 0, 'दुनिया के कई शहर', MC.blue, 28));
    for (let i = 0; i < 5; i++) { const a = [-1.9, -1.0, 0.1, 1.0, 2.0][i]; g += at(lt, 6.2 + i * 0.3, gx + 200 * Math.sin(a) * 1.3, gy - 60 + 130 * Math.cos(a) * -0.4 + 40, rath(0, 0, 0.18, lt, [MC.red, MC.green, MC.blue][i % 3], 'J', 0)); }
    g += at(lt, 8.4, 480, 470, chip(0, 0, 'इस्कॉन के भक्त', MC.saffron, 26));
  }
  return g;
});
// 40 Nabakalebara: new wooden idols (adhika Ashadha)
const A40 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'नबकलेबर', MC.red, 34));
  g += at(lt, 1.2, 160, 160, badge(0, 0, '१२–१९', 'साल में एक बार', MC.maroon, 0.7));
  const k = ease(prog(lt, 7.2, 9.4));
  g += `<g opacity="${1 - k}">${idol(500, FL + 55, 0.9, 'J', lt)}</g>`;
  g += `<g opacity="${k}">${glow(740, 270, 140, 0.6)}${idol(740, FL + 55, 0.9, 'J', lt)}</g>`;
  g += fade(prog(lt, 7.0, 7.6), `<path d="M580,300 L660,300 M640,284 L660,300 L640,316" fill="none" stroke="${MC.red}" stroke-width="6"/>`);
  g += at(lt, 4.6, 700, 70, chip(0, 0, 'अधिक आषाढ़', MC.saffron, 24));
  g += fade(prog(lt, 3.0, 3.6), `<g transform="translate(330,${FL + 40})"><rect x="-70" y="-20" width="140" height="26" rx="12" fill="#a0603a" ${S(3)}/></g>`);
  return g;
});
// 41 what does unfinished mean
const A41 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += idol(480, FL + 55, 1.2, 'J', lt);
  g += at(lt, 0.2, 140, 200, T(0, 0, '?', 100, MC.red));
  if (lt > 2.4) g += at(lt, 2.4, 780, 200, `<g><path d="M-26,-26 L26,26 M26,-26 L-26,26" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/></g>`) + at(lt, 2.6, 780, 260, chip(0, 0, 'हाथ-पैर', MC.red, 22));
  if (lt > 5.6) g += at(lt, 5.8, 480, 80, `<g transform="scale(1.6)"><path d="M0,30 C-50,-6 -30,-40 0,-14 C30,-40 50,-6 0,30Z" fill="${MC.red}" ${S(3)}/></g>`) + at(lt, 6.2, 480, 460, chip(0, 0, 'सच्चा मन', MC.saffron, 30));
  return g;
});
// 42 God walks to devotee
const A42 = mk((lt) => {
  let g = street() + glow(480, 250, 240, 0.4);
  const x = lerp(120, 380, ease(prog(lt, 0.6, 4.2)));
  g += rath(x, FL + 40, 0.7, lt, MC.red, 'J', lt * 30);
  g += fig(MAN, 640, FL + 55, 0.5, true, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + fig(WOMAN, 760, FL + 55, 0.5, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) });
  if (lt > 3.8) g += at(lt, 3.8, 480, 90, chip(0, 0, 'कोई दूरी नहीं', MC.green, 30)) + petals(lt, 9, 26);
  return g;
});
// 43 teaser: Vyasa
const A43 = mk((lt) => {
  let g = bgPlain('#f8e7bf') + sea(lt, 380).replace(`height="${H}"`, 'height="120"') + `<ellipse cx="300" cy="380" rx="230" ry="40" fill="#c9a25e" ${S(4)}/>` + tree(120, 380, 0.4);
  g += fig({ ...MUNI, skin: '#5a3a28' }, 300, 400, 0.5, false, { armF: lt > 5 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += glow(300, 200, 140, 0.4);
  const nb = ease(prog(lt, 3.0, 4.2));
  g += `<g opacity="${nb}">${[0, 1, 2, 3].map((i) => `<g transform="translate(${580 + (i % 2) * 130},${150 + Math.floor(i / 2) * 110 + 10 * Math.sin(lt * 2 + i)}) scale(${0.7 + 0.1 * nb})">${book(0, 0, 0.45, 0.2)}</g>`).join('')}</g>`;
  g += at(lt, 3.0, 640, 70, chip(0, 0, 'एक वेद · चार भाग', MC.red, 24));
  g += at(lt, 8.0, 780, 400, chip(0, 0, 'महाभारत', MC.maroon, 28));
  if (lt > 13.2) g += fade(prog(lt, 13.2, 13.8), `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".92"/>`) + at(lt, 13.4, 480, 190, chip(0, 0, 'अगला वीडियो', MC.yellow, 26)) + at(lt, 13.8, 480, 290, T(0, 0, 'गुरु पूर्णिमा', 64, MC.yellow));
  return g;
});
// 44 comment question
const A44 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.5);
  g += rath(740, FL + 40, 0.55, lt, MC.red, 'J', 0);
  g += fig(WOMAN, 200, FL + 55, 0.5, false, { armF: -70 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 330, FL + 55, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.3, 300, 120, bubble(0, 0, 'आपके यहाँ रथ यात्रा?', 340, 26));
  if (lt > 4.6) g += at(lt, 4.6, 700, 120, chip(0, 0, 'जगन्नाथ जी की कहानी?', MC.red, 24));
  if (lt > 8.0) g += at(lt, 8.0, 480, 70, chip(0, 0, 'कमेंट में लिखिए', MC.green, 28));
  return g;
});
// 45 Jai Jagannath
const A45 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + glow(480, 300, 240, 0.5);
  g += idol(480, FL + 60, 1.1, 'J', lt) + idol(280, FL + 60, 0.9, 'B', lt) + idol(690, FL + 60, 0.8, 'S', lt);
  g += at(lt, 0.4, 480, 60, T(0, 0, 'जय जगन्नाथ', 56, MC.red)) + petals(lt, 7, 30);
  return g;
});

// scene boundaries on line starts (see work/timeline.txt)
const LIST: [number, number, any][] = [
  [0, 5.03, A1], [5.03, 12.85, A2], [12.85, 25.03, A3], [25.03, 33.45, A4], [33.45, 41.71, A5], [41.71, 55.99, A6], [55.99, 66.57, A7], [66.57, 77.19, A8],
  [77.19, 91.75, A9], [91.75, 99.26, A10], [99.26, 108.35, A11], [108.35, 112.86, A12], [112.86, 119.65, A13], [119.65, 129.64, A14], [129.64, 134.92, A15],
  [134.92, 139.45, A16], [139.45, 146.23, A17], [146.23, 150.83, A18], [150.83, 158.15, A19], [158.15, 163.93, A20], [163.93, 172.91, A21], [172.91, 181.87, A22],
  [181.87, 190.35, A23], [190.35, 206.3, A24], [206.3, 215.89, A25], [215.89, 228.8, A26], [228.8, 234.45, A27], [234.45, 242.89, A28], [242.89, 250.32, A29],
  [250.32, 257.29, A30], [257.29, 262.94, A31], [262.94, 269.3, A32], [269.3, 279.56, A33], [279.56, 284.24, A34], [284.24, 296.29, A35], [296.29, 302.13, A36],
  [302.13, 309.34, A37], [309.34, 318.43, A38], [318.43, 328.9, A39], [328.9, 343.44, A40], [343.44, 351.96, A41], [351.96, 357.69, A42], [357.69, 375.5, A43],
  [375.5, 386.31, A44], [386.31, 389.4, A45],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
