// @ts-nocheck
// Ganesh Chaturthi episode scenes (Madhubani, landscape 960x540). Original artwork.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, fish, bird, tree, prog, ease, lerp, clamp, cloud, fire, moon, temple, chip, pop, xdefs, rnd, blink, sway,
  KRISH, MUNI, QUEEN, MAN, WOMAN,
  frame, bgPlain, bgNight, bgForest, bgWater, diya, couch, lying, book,
} from './mb3';
import { baby, VISH, KING3, DASH, PARSH } from './mb2';
import { TOTAL } from './data';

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
const heart = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,10 C-30,-14 -22,-34 0,-20 C22,-34 30,-14 0,10Z" fill="${MC.red}" ${S(3)}/></g>`;
const flash = (lt: number, t0: number, dur = 0.9) => { const p = (lt - t0) / dur; return p > 0 && p < 1 ? `<rect width="${W}" height="${H}" fill="#fffbe6" opacity="${(1 - p).toFixed(2)}"/>` : ''; };
const rings = (x: number, y: number, lt: number, t0: number, col = MC.cream, n = 3, mx = 160) => { let g = ''; if (lt < t0) return g; for (let i = 0; i < n; i++) { const r = ((lt - t0) * 110 + i * 45) % mx; g += `<circle cx="${x}" cy="${y}" r="${30 + r}" fill="none" stroke="${col}" stroke-width="4" opacity="${(1 - r / mx).toFixed(2)}"/>`; } return g; };

// ---- cast ----
const GAN = { skin: '#e9b04c', dhoti: MC.red, uttariya: MC.green };
const CLAY = { skin: '#b57d4e', dhoti: '#9a6a3f', uttariya: '#9a6a3f', hc: '#a9744a' };
const BOY = { skin: '#d9b78a', dhoti: MC.white, uttariya: MC.saffron };
const PARV = { female: true, skin: '#e8b88a' };
const SHIVA = { skin: '#9fb4cc', bun: true, bunColor: INK, dhoti: '#d9a441', uttariya: MC.white };
const GANA = { skin: '#7fa07a', dhoti: MC.maroon, uttariya: MC.yellow };
const GANA2 = { skin: '#c78a6a', dhoti: MC.blue, uttariya: MC.saffron };
const NANDI = { skin: '#efe9dc', dhoti: MC.red, uttariya: MC.blue };
const SHANI = { skin: '#3a4d7a', beard: true, crown: 'king', dhoti: INK, uttariya: MC.maroon };
const TILAK = { skin: '#d9915a', dhoti: MC.white, uttariya: MC.white };
const KING2 = { skin: '#e2a46e', crown: 'king', dhoti: MC.green, uttariya: MC.saffron };
const ELDER = { ...MUNI, skin: '#d9915a' };

const TRI = `<g transform="translate(9,-185)"><line x1="0" y1="-230" x2="0" y2="150" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><line x1="0" y1="-230" x2="0" y2="150" stroke="#d9a441" stroke-width="7" stroke-linecap="round"/><path d="M-26,-270 L-26,-226 Q0,-200 26,-226 L26,-270 M0,-290 L0,-214" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M-26,-270 L-26,-226 Q0,-200 26,-226 L26,-270 M0,-290 L0,-214" fill="none" stroke="#e8c45a" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/></g>`;

const over = (x: number, y: number, s: number, flip: boolean, tilt: number, inner: string) =>
  `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><g transform="translate(0,-414) rotate(${tilt})">${inner}</g></g>`;

const eHead = (broken = false, col = '#aab0b8') =>
  `<path d="M-76,-96 C-120,-60 -108,14 -60,16 C-44,-20 -36,-70 -34,-98Z" fill="${col}" ${S(4)}/>` +
  `<path d="M-60,-70 C-84,-40 -78,-4 -58,2" fill="none" stroke="${MC.pink}" stroke-width="5"/>` +
  `<ellipse cx="2" cy="-56" rx="66" ry="70" fill="${col}" ${S(4)}/>` +
  `<path d="M-30,-104 L40,-104 L32,-132 L-22,-132Z" fill="${MC.yellow}" ${S(4)}/><path d="M-22,-132 L32,-132 L5,-182Z" fill="${MC.red}" ${S(4)}/><circle cx="5" cy="-186" r="8" fill="${MC.yellow}" ${S(3)}/>` +
  `<ellipse cx="36" cy="-68" rx="12" ry="8" fill="#fff" ${S(3)}/><circle cx="39" cy="-68" r="5" fill="${INK}"/><path d="M14,-86 Q36,-100 58,-86" fill="none" ${S(4)}/>` +
  `<path d="M26,-108 L30,-90" stroke="${MC.red}" stroke-width="5" stroke-linecap="round"/>` +
  `<path d="M52,-36 C84,-18 90,36 74,72 C70,92 96,102 106,84" fill="none" stroke="${INK}" stroke-width="32" stroke-linecap="round"/><path d="M52,-36 C84,-18 90,36 74,72 C70,92 96,102 106,84" fill="none" stroke="${col}" stroke-width="24" stroke-linecap="round"/>` +
  `<path d="M40,-18 C56,-8 76,-12 90,-32" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M40,-18 C56,-8 76,-12 90,-32" fill="none" stroke="#fffaf0" stroke-width="8" stroke-linecap="round"/>` +
  (broken ? `<path d="M26,-14 L-4,6" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M26,-14 L-4,6" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/>` : `<path d="M26,-14 C20,10 4,26 -14,24" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M26,-14 C20,10 4,26 -14,24" fill="none" stroke="#fffaf0" stroke-width="6" stroke-linecap="round"/>`);

const gan = (x: number, y: number, s: number, flip = false, pose: any = {}, o: any = {}) => {
  const oo = { ...GAN, ...o }; const k = flip ? -1 : 1; const p = { armF: 8, armB: -6, eyeOpen: 1, ...pose };
  return `<g transform="translate(${x},${y}) scale(${k * s * 1.12},${s})">${figure({ ...oo, pose: p })}<g transform="translate(0,-414) rotate(${p.headTilt || 0})">${eHead(oo.broken, oo.hc)}</g></g>`;
};
const shiva = (x: number, y: number, s: number, flip = false, pose: any = {}, trident = false) =>
  fig(SHIVA, x, y, s, flip, { eyeOpen: 1, ...pose }, trident ? { handItem: TRI } : {}) +
  over(x, y, s, flip, pose.headTilt || 0, `<path d="M-28,-150 a22,22 0 1,0 18,32 a15,15 0 1,1 -18,-32Z" fill="#fff6d8" ${S(2)}/><ellipse cx="42" cy="-92" rx="3.5" ry="7" fill="${MC.red}"/>`);
const tilak = (x: number, y: number, s: number, flip = false, pose: any = {}) =>
  fig(TILAK, x, y, s, flip, pose) + over(x, y, s, flip, pose.headTilt || 0, `<path d="M-42,-92 C-34,-158 44,-168 64,-100 L58,-84 C32,-112 -10,-108 -42,-82Z" fill="${MC.red}" ${S(3)}/><circle cx="12" cy="-150" r="10" fill="${MC.saffron}" ${S(3)}/>`);

const eleph = (x: number, y: number, s = 1, flip = false, t = 0) =>
  `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><ellipse cx="0" cy="-90" rx="120" ry="76" fill="#aab0b8" ${S(5)}/>` + [-80, -30, 40, 90].map((lx) => `<rect x="${lx - 15}" y="-40" width="32" height="44" rx="8" fill="#aab0b8" ${S(4)}/>`).join('') +
  `<ellipse cx="116" cy="-122" rx="52" ry="50" fill="#aab0b8" ${S(5)}/><path d="M80,-130 C54,-120 56,-80 84,-76" fill="#aab0b8" ${S(4)}/><path d="M150,-110 C176,-96 178,-52 160,-30 C154,-16 176,-12 182,-26" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="M150,-110 C176,-96 178,-52 160,-30 C154,-16 176,-12 182,-26" fill="none" stroke="#aab0b8" stroke-width="18" stroke-linecap="round"/><circle cx="134" cy="-132" r="5" fill="${INK}"/><path d="M144,-98 C160,-92 168,-100 172,-112" fill="none" stroke="#fffaf0" stroke-width="7" stroke-linecap="round"/><path d="M-120,-110 q-20,30 -10,60" fill="none" ${S(6)}/></g>`;
const mouse = (x: number, y: number, s = 1, t = 0, flip = false, rot = 0) =>
  `<g transform="translate(${x},${y}) rotate(${rot}) scale(${flip ? -s : s},${s})"><path d="M-66,-30 C-110,-30 -120,-70 -150,-60" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><ellipse cx="0" cy="-42" rx="72" ry="40" fill="#8a8f96" ${S(5)}/><ellipse cx="62" cy="-48" rx="34" ry="26" fill="#8a8f96" ${S(5)}/><circle cx="46" cy="-76" r="14" fill="${MC.pink}" ${S(3)}/><circle cx="92" cy="-48" r="6" fill="${INK}"/><circle cx="72" cy="-56" r="4" fill="${INK}"/>` +
  [-40, 36].map((lx, i) => `<rect x="${lx - 8 + 6 * Math.sin(t * 8 + i * 3)}" y="-10" width="16" height="12" rx="5" fill="#8a8f96" ${S(3)}/>`).join('') + `</g>`;
const modak = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-30 C20,-24 28,-4 22,10 Q0,18 -22,10 C-28,-4 -20,-24 0,-30Z" fill="#f5deb0" ${S(3)}/><path d="M-12,-4 L-8,8 M0,-14 L0,10 M12,-4 L8,8" stroke="${INK}" stroke-width="2" fill="none"/><circle cx="0" cy="-32" r="4" fill="${MC.saffron}"/></g>`;
const plate = (x: number, y: number, s = 1, n = 3) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="12" rx="62" ry="16" fill="${MC.yellow}" ${S(4)}/>` + Array.from({ length: n }, (_, i) => modak((i - (n - 1) / 2) * 34, 4 - (i % 2) * 10, 0.9)).join('') + `</g>`;
const qmark = (x: number, y: number) => `<g transform="translate(${x},${y})"><circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 36, MC.red, 'Hind')}</g>`;
const ex = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="40" fill="none" stroke="${MC.red}" stroke-width="8"/><line x1="-28" y1="-28" x2="28" y2="28" stroke="${MC.red}" stroke-width="8"/></g>`;

// ---- backgrounds ----
const bgKail = (lt = 0) => {
  let g = `<rect width="${W}" height="${H}" fill="#cfe3f3"/>` + sunFace(840, 100, 34);
  [[130, 250, 150], [330, 190, 190], [560, 230, 160], [760, 200, 200]].forEach(([x, y, w]) => { g += `<path d="M${x - w},${FL - 30} L${x},${y} L${x + w},${FL - 30}Z" fill="#9db8d6" ${S(4)}/><path d="M${x - w * 0.3},${y + w * 0.45} L${x},${y} L${x + w * 0.3},${y + w * 0.45} L${x + w * 0.1},${y + w * 0.38} L${x - w * 0.05},${y + w * 0.5}Z" fill="#fff" ${S(3)}/>`; });
  g += cloud(240 + 10 * Math.sin(lt * 0.5), 90, 0.6) + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#e9eff5"/><rect x="0" y="${FL - 34}" width="${W}" height="6" fill="${INK}"/>`;
  return g;
};
const house = (x: number, base: number, s = 1, lit = 0) =>
  `<g transform="translate(${x},${base}) scale(${s})"><rect x="-170" y="-300" width="340" height="300" fill="${MC.cream}" ${S(5)}/><path d="M-196,-300 L0,-400 L196,-300Z" fill="${MC.red}" ${S(5)}/><rect x="-170" y="-60" width="340" height="60" fill="url(#tri)"/><path d="M-62,-60 L-62,-190 Q0,-270 62,-190 L62,-60Z" fill="${MC.maroon}" ${S(5)}/>${lit ? `<path d="M-52,-60 L-52,-186 Q0,-256 52,-186 L52,-60Z" fill="#ffd77a" opacity="${lit}"/>` : ''}<circle cx="-120" cy="-190" r="22" fill="${MC.yellow}" ${S(3)}/><circle cx="120" cy="-190" r="22" fill="${MC.yellow}" ${S(3)}/></g>`;
const mandapA = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-20" width="260" height="30" fill="${MC.maroon}" ${S(4)}/><rect x="-110" y="-60" width="220" height="40" fill="${MC.red}" ${S(4)}/></g>`;

// ================= SCENES =================
const doorScene = (lt: number, mode: 'arrive' | 'stop') => {
  let g = bgKail(lt) + house(650, FL + 10, 1.05);
  const sx = mode === 'arrive' ? lerp(-120, 330, ease(prog(lt, 4.8, 7.8))) : 330;
  const moving = mode === 'arrive' && lt > 4.8 && lt < 7.8;
  g += at(lt, 0.2, 650, FL + 36, '') + (lt > 0.1 ? `<g transform="translate(0,0) scale(1)">${fig(BOY, 650, FL + 36, 0.34 * pop(lt, 0.1), true, { armF: -85, armB: -85, eyeOpen: blink(lt) })}</g>` : '');
  g += shiva(sx, FL + 36, 0.6, false, { armF: mode === 'stop' && lt > 5 ? -30 : 8, armB: -6, legSwing: walk(lt, moving), headTilt: mode === 'stop' && lt > 5 ? -8 : 0, eyeOpen: blink(lt) }, true);
  if (mode === 'arrive' && lt > 7.4) g += glow(sx, 200, 120 * prog(lt, 7.4, 8.4), 0.55) + at(lt, 8.0, sx, 70, chip(0, 0, 'महादेव', MC.blue, 26));
  return g;
};
const K1 = mk((lt) => doorScene(lt, 'arrive'));
const K2 = mk((lt) => {
  let g = doorScene(lt, 'stop');
  g += at(lt, 1.4, 650, 90, chip(0, 0, 'माँ की आज्ञा', MC.red, 28)) + at(lt, 1.4, 650, 130, '');
  if (lt > 5.3) g += at(lt, 5.3, 330, 90, qmark(0, 0)) + at(lt, 6.0, 650, 330, ex(0, 0, 1.1));
  return g;
});
const K3 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 300, 200, 0.6);
  g += gan(480, FL + 60, 0.5, false, { armF: -20 + sway(lt, 6), armB: -6, eyeOpen: blink(lt) });
  g += plate(250, FL + 40, 1.0, 3) + plate(710, FL + 40, 1.0, 3);
  g += at(lt, 3.0, 480, 90, T(0, 0, 'गणेश चतुर्थी', 60, MC.red)) + petals(lt, 11, 18);
  return g;
});
const K4 = mk((lt) => {
  let g = bgKail(lt);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'कैलास पर्वत', MC.blue, 26));
  g += seated(PARV, 350, FL - 20, 0.5, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }, {}, MC.red);
  g += seated(SHIVA, 600, FL - 20, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }, {}, '#d9a441');
  g += over(600, FL - 20 + 150 * 0.5, 0.5, true, 0, `<path d="M-28,-150 a22,22 0 1,0 18,32 a15,15 0 1,1 -18,-32Z" fill="#fff6d8" ${S(2)}/>`);
  [GANA, GANA2, NANDI].forEach((o, i) => { const x = lerp(1100 + i * 90, 760 + i * 80, ease(prog(lt, 6.4 + i * 0.3, 9 + i * 0.3))); g += fig(o, x, FL + 40, 0.34, true, { armF: 8, armB: -6, legSwing: walk(lt, lt < 9 + i * 0.3, i) }); });
  return g;
});
const K5a = mk((lt) => {
  let g = bgKail(lt) + glow(480, 300, 200, 0.3);
  g += seated(PARV, 360, FL - 20, 0.56, false, { armF: lt > 0.2 ? -45 + sway(lt, 14, 7) : 8, armB: -30 + sway(lt, 10, 7), headTilt: 10, eyeOpen: blink(lt) }, {}, MC.red);
  if (lt > 3.2) g += fade(prog(lt, 3.2, 4.0), cloud(660, 150, 1.5, '#ffffff') + fig({ ...BOY, skin: '#e9d9a8' }, 660, 230, 0.2, false, { armF: 8, armB: -6 }) + `<circle cx="470" cy="260" r="8" fill="#fff" ${S(2)}/><circle cx="520" cy="215" r="12" fill="#fff" ${S(2)}/>`);
  return g;
});
const K5b = mk((lt) => {
  let g = bgKail(lt) + `<line x1="520" y1="40" x2="520" y2="${FL + 60}" stroke="${INK}" stroke-width="3" stroke-dasharray="10 10"/>`;
  g += shiva(160, FL + 40, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, false);
  [GANA, GANA2, NANDI].forEach((o, i) => { g += fig(o, 290 + i * 70, FL + 50, 0.32, false, { armF: lt > 0.5 ? -20 : 8, armB: -6, eyeOpen: blink(lt + i) }); });
  g += at(lt, 1.0, 270, 90, chip(0, 0, 'शिव जी के गण', MC.blue, 22));
  g += seated(PARV, 740, FL - 10, 0.5, false, { armF: 8, armB: -6, headTilt: 12, eyeOpen: blink(lt) }, {}, MC.red);
  g += at(lt, 3.0, 740, 110, chip(0, 0, 'अकेली', MC.maroon, 22));
  if (lt > 6.4) g += glow(740, 190, 80 * prog(lt, 6.4, 7.4), 1) + at(lt, 6.6, 740, 150, `<path d="M0,-30 C20,-14 20,6 0,12 C-20,6 -20,-14 0,-30Z" fill="${MC.yellow}" ${S(3)}/><rect x="-10" y="12" width="20" height="14" fill="${MC.cream}" ${S(3)}/>`) + rings(740, 150, lt, 6.8, MC.yellow, 2, 100);
  return g;
});
const K6a = mk((lt) => {
  let g = bgKail(lt) + at(lt, 0.2, 480, 60, chip(0, 0, 'शिव पुराण', MC.red, 26));
  g += seated(PARV, 300, FL - 20, 0.56, false, { armF: -40 + sway(lt, 18, 6), armB: -30, headTilt: 8, eyeOpen: blink(lt) }, {}, MC.red);
  g += `<g transform="translate(470,${FL + 10})"><path d="M-40,0 Q0,40 40,0Z" fill="#c98a4a" ${S(4)}/><ellipse cx="0" cy="0" rx="40" ry="10" fill="#e8c97a" ${S(4)}/></g>`;
  g += `<g transform="translate(600,${FL - 20})"><path d="M-26,0 L-34,-70 Q0,-100 34,-70 L26,0Z" fill="${MC.blue}" ${S(4)}/></g>`;
  const k = ease(prog(lt, 2.5, 7.4));
  if (lt > 2.5) g += `<g opacity="${prog(lt, 2.5, 3.2)}">${fig({ ...BOY, skin: '#cdb08a' }, 760, FL + 40, 0.1 + 0.26 * k, true, { armF: 8, armB: -6, eyeOpen: 0.1 })}</g>` + glow(760, FL - 60, 40 + 60 * k, 0.5 * k);
  return g;
});
const K6b = mk((lt) => {
  let g = bgKail(lt) + glow(480, 250, 160 + 60 * prog(lt, 0, 2), 0.7);
  const k = prog(lt, 0.6, 1.8);
  g += seated(PARV, 330, FL - 20, 0.56, false, { armF: lt > 3.2 ? -80 : 8, armB: -6, headTilt: lt > 3.2 ? 18 : 6, eyeOpen: blink(lt) }, {}, MC.red);
  g += fig({ ...BOY, skin: lerp(0, 1, k) > 0.5 ? '#e0a06a' : '#cdb08a' }, 560, FL + 40, 0.38, true, { armF: 8, armB: -6, eyeOpen: k > 0.6 ? blink(lt) : 0.1 });
  g += rings(560, 260, lt, 0.6, MC.yellow, 3, 150) + petals(lt, 13, 14);
  if (lt > 3.4) g += at(lt, 3.4, 470, 170, heart(0, 0, 1.4)) + at(lt, 3.9, 440, 130, heart(0, 0, 0.9));
  return g;
});
const K7 = mk((lt) => {
  let g = bgKail(lt) + house(720, FL + 10, 0.95);
  g += fig(BOY, 560, FL + 40, 0.34, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  const px = lerp(400, 200, ease(prog(lt, 2.4, 6.2)));
  g += fig(PARV, px, FL + 40, 0.46, lt > 2.4, { armF: lt < 2.4 ? -75 : 8, armB: -6, legSwing: walk(lt, lt > 2.4 && lt < 6.2), eyeOpen: blink(lt) });
  g += at(lt, 0.6, 560, 190, `<path d="M-50,0 L50,0 M30,-20 L52,0 L30,20" fill="none" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`);
  g += at(lt, 3.6, 650, 60, chip(0, 0, 'पहरा देना', MC.green, 24));
  return g;
});
const K8 = mk((lt) => {
  let g = bgKail(lt) + house(480, FL + 10, 1.1);
  g += fig(BOY, 480, FL + 40, 0.36, false, { armF: -85, armB: -85, eyeOpen: blink(lt) });
  g += glow(480, 300, 90 + 6 * Math.sin(lt * 3), 0.35) + at(lt, 1.8, 480, 70, chip(0, 0, 'सिर्फ़ माँ की आज्ञा', MC.red, 24));
  const vis = [MAN, WOMAN, KING2];
  vis.forEach((o, i) => { const t0 = 4.4 + i * 0.8; if (lt > t0) { const x = lerp(-100, 250 - i * 50, ease(prog(lt, t0, t0 + 1.0))); g += fig(o, x, FL + 50, 0.34, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < t0 + 1.0, i) }); } });
  return g;
});
const K9 = mk((lt) => {
  let g = bgKail(lt) + house(700, FL + 10, 1.0);
  const sx = lerp(-100, 330, ease(prog(lt, 0, 2.6)));
  g += fig(BOY, 700, FL + 36, 0.34, true, { armF: lt > 2.8 ? -85 : 8, armB: lt > 2.8 ? -85 : -6, eyeOpen: blink(lt) });
  g += shiva(sx, FL + 36, 0.6, false, { armF: lt > 7 ? -40 : 8, armB: -6, legSwing: walk(lt, lt < 2.6), headTilt: lt > 6 ? -8 : 0, eyeOpen: blink(lt) }, true);
  g += at(lt, 4.4, 640, 70, chip(0, 0, 'माँ की आज्ञा', MC.red, 26));
  if (lt > 6.8) g += at(lt, 6.8, 330, 70, qmark(0, 0)) + at(lt, 8.5, 560, 330, ex(0, 0, 1));
  return g;
});
const K10 = mk((lt) => {
  let g = bgKail(lt) + house(760, FL + 10, 0.9);
  g += fig(BOY, 640, FL + 40, 0.36, true, { armF: -85, armB: -85, eyeOpen: blink(lt) }) + glow(640, 300, 110, 0.35);
  [GANA, GANA2, NANDI, GANA, GANA2].forEach((o, i) => {
    const t0 = 0.3 + i * 0.25; const k = ease(prog(lt, t0, t0 + 1.6)); const back = ease(prog(lt, 4.2, 5.6));
    const x = lerp(-60 - i * 40, 480 - (i % 2) * 40, k) - back * (170 + i * 20);
    g += fig(o, x, FL + 40 + (i % 2) * 14, 0.32, false, { armF: lt > t0 + 1.6 ? -80 + sway(lt, 14, 12, i) : 8, armB: -20, legSwing: walk(lt, lt < t0 + 1.6, i), headTilt: back * -12 });
  });
  if (lt > 2.2 && lt < 4.6) for (let i = 0; i < 5; i++) { const a = lt * 9 + i * 1.3; g += `<path d="M${520 + 20 * Math.cos(a)},${290 + 20 * Math.sin(a)} l14,-16 l-4,16 l14,8Z" fill="${MC.yellow}" ${S(2)}/>`; }
  g += shiva(120, FL + 40, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, true);
  g += at(lt, 4.6, 640, 90, chip(0, 0, 'अडिग', MC.green, 28));
  return g;
});
const K11 = mk((lt) => {
  let g = bgKail(lt) + `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${0.15 + 0.2 * prog(lt, 0, 2)}"/>`;
  const up = ease(prog(lt, 0.4, 2.4));
  g += shiva(250, FL + 40, 0.62, false, { armF: lerp(8, -110, up), armB: -6, headTilt: -8, eyeOpen: blink(lt) }, true);
  if (lt < 3.3) g += fig(BOY, 700, FL + 40, 0.36, true, { armF: -85, armB: -85, eyeOpen: 1 });
  else g += lying(BOY, 600, FL + 20, 0.36);
  if (lt > 2.3 && lt < 3.4) g += `<path d="M300,200 L690,${FL - 10}" stroke="${MC.yellow}" stroke-width="${10 * (1 - Math.abs(lt - 2.85) * 2)}" stroke-linecap="round"/>`;
  g += flash(lt, 3.2, 1.0);
  if (lt > 3.6) g += at(lt, 3.8, 480, 80, glow(0, 0, 1, 0)) + `<g opacity="${prog(lt, 3.6, 4.6) * 0.8}"><rect width="${W}" height="${H}" fill="${INK}" opacity=".25"/></g>`;
  return g;
});
const K12 = mk((lt) => {
  const shake = lt > 4.9 ? 3 * Math.sin(lt * 50) : 0;
  let g = `<g transform="translate(${shake},0)">` + bgKail(lt) + `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${0.15 + 0.35 * prog(lt, 4.5, 6.5)}"/>`;
  g += lying(BOY, 760, FL + 20, 0.36);
  const px = lerp(-80, 330, ease(prog(lt, 0, 1.8)));
  g += glow(px, 220, 60 + 260 * prog(lt, 4.6, 6.8), 0.4 * prog(lt, 4.6, 5.4));
  g += fig(PARV, px, FL + 40, 0.5, false, { armF: lt > 2.2 ? -100 : 8, armB: lt > 2.2 ? -100 : -6, legSwing: walk(lt, lt < 1.8), headTilt: lt > 2 ? 12 : 0, eyeOpen: blink(lt) });
  g += rings(px, 260, lt, 5.2, MC.red, 4, 300);
  g += at(lt, 5.7, 480, 70, chip(0, 0, 'महाशक्ति', MC.red, 30));
  return g + `</g>`;
}, 0.04);
const K13 = mk((lt) => {
  let g = bgKail(lt) + `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${0.4 * (1 - prog(lt, 4, 6))}"/>`;
  g += lying(BOY, 780, FL + 20, 0.34);
  g += glow(300, 250, 150 * (1 - 0.5 * prog(lt, 4, 6)), 0.4);
  g += fig(PARV, 300, FL + 40, 0.5, false, { armF: lt > 5 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  const devs: [any, number][] = [[KING2, 560], [VISH, 640], [KING3, 720], [DASH, 480]];
  devs.forEach(([o, x], i) => { const j = ease(prog(lt, 1.0 + i * 0.3, 3.2 + i * 0.3)); const shiver = lt < 1.2 ? 4 * Math.sin(lt * 40) : 0; g += fig(o, x + shiver + (1 - j) * 200, FL + 70 - (i % 2) * 14, 0.3, true, { armF: -100 * j, armB: -100 * j, headTilt: 10 * j, eyeOpen: 1 }); });
  g += at(lt, 0.2, 640, 90, chip(0, 0, 'देवता', MC.yellow, 26)) + (lt > 5 ? at(lt, 5.0, 300, 90, heart(0, 0, 1.4)) : '');
  return g;
});
const K14 = mk((lt) => {
  let g = bgKail(lt);
  g += shiva(250, FL + 40, 0.56, false, { armF: lt > 1 ? -60 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) }, false);
  const go = ease(prog(lt, 7.4, 9.4));
  [GANA, GANA2, NANDI].forEach((o, i) => { g += fig(o, 520 + i * 80 + go * 560, FL + 50, 0.34, false, { armF: 8, armB: -6, legSwing: walk(lt, go > 0 && go < 1, i), eyeOpen: blink(lt + i) }); });
  if (lt > 2.2) g += at(lt, 2.2, 600, 130, `<g><circle r="56" fill="${MC.cream}" ${S(4)}/><path d="M0,-46 L12,0 L0,-10 L-12,0Z" fill="${MC.red}" ${S(3)}/><path d="M0,46 L12,0 L0,10 L-12,0Z" fill="${MC.blue}" ${S(3)}/></g>`) + at(lt, 2.6, 740, 130, chip(0, 0, 'उत्तर', MC.red, 28));
  return g;
});
const K15a = mk((lt) => {
  let g = bgForest(lt);
  g += `<g transform="translate(0,${Math.sin(lt * 2) * 2})">${eleph(690, FL + 30, 1.0, true, lt)}</g>`;
  [NANDI, GANA, GANA2].forEach((o, i) => { const x = lerp(-60 - i * 70, 240 - i * 70 + 100, ease(prog(lt, 0, 2.4))); g += fig(o, x, FL + 50, 0.34, false, { armF: lt > 2.4 ? -50 : 8, armB: -6, legSwing: walk(lt, lt < 2.4, i) }); });
  g += at(lt, 2.6, 690, 150, chip(0, 0, 'शांत हाथी', MC.green, 24));
  return g;
});
const K15b = mk((lt) => {
  let g = bgPlain('#fff0c4', '#e8d28a') + glow(480, 250, 220 + 40 * prog(lt, 0, 3), 0.8);
  const hy = lerp(80, 250, ease(prog(lt, 0.3, 1.8)));
  if (lt < 1.9) g += `<g transform="translate(480,${FL + 20}) rotate(-90) scale(0.36)">${figure({ ...BOY, pose: { armF: 8, armB: -6, eyeOpen: 0.1 } })}</g><g transform="translate(450,${hy}) scale(0.5)">${eHead()}</g>`;
  else { const k = ease(prog(lt, 1.9, 3.2)); g += gan(480, FL + 60, 0.55 * (0.7 + 0.3 * k), false, { armF: -30 + 20 * k, armB: -6, eyeOpen: blink(lt) }); }
  g += flash(lt, 1.8, 1.0) + rings(480, 250, lt, 2.0, MC.yellow, 3, 200) + petals(lt, 5, 20);
  return g;
});
const K16a = mk((lt) => {
  let g = bgKail(lt) + glow(480, 250, 220, 0.35);
  g += shiva(200, FL + 40, 0.56, false, { armF: lt > 0.6 ? -50 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(PARV, 760, FL + 40, 0.48, true, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  g += gan(480, FL + 60, 0.5, false, { armF: lt > 4.8 ? -90 : 8, armB: lt > 4.8 ? -90 : -6, eyeOpen: blink(lt) });
  [GANA, GANA2, NANDI].forEach((o, i) => { if (lt > 2.9) g += fade(prog(lt, 2.9 + i * 0.3, 3.5 + i * 0.3), fig(o, 330 + i * 0 + (i - 1) * 180 + 150, FL + 70, 0.28, i === 2, { armF: -100, armB: -100, headTilt: 12 })); });
  g += at(lt, 7.0, 480, 70, chip(0, 0, 'गणपति', MC.red, 36));
  return g;
});
const K16b = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(830, 110, 44 + 3 * Math.sin(lt));
  g += gan(480, FL + 60, 0.5, false, { armF: -30 + sway(lt, 5), armB: -6, eyeOpen: blink(lt) });
  const ppl = [MAN, WOMAN, { ...MAN, uttariya: MC.red }, { ...WOMAN, skin: '#eab88a' }];
  ppl.forEach((o, i) => { const x = i < 2 ? 130 + i * 110 : 700 + (i - 2) * 110; const j = prog(lt, 0.4 + i * 0.3, 1.2 + i * 0.3); g += fade(j, fig(o, x, FL + 60, 0.32, i >= 2, { armF: -100, armB: -100, headTilt: 10, eyeOpen: 1 })); });
  g += petals(lt, 9, 24);
  if (lt > 4.8) g += at(lt, 5.4, 480, 70, chip(0, 0, 'श्री गणेश करो', MC.red, 32)) + rings(480, 250, lt, 5.2, MC.yellow, 2, 140);
  return g;
});
const K17a = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 230, 0.6);
  const s = 0.62, gy = FL + 70;
  g += gan(480, gy, s, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  const hx = 480, hy = gy - 414 * s;
  const ring = (x: number, y: number, r: number, t0: number) => lt > t0 ? `<circle cx="${x}" cy="${y}" r="${r + 5 * Math.sin(lt * 6)}" fill="none" stroke="${MC.red}" stroke-width="5" stroke-dasharray="10 8"/>` : '';
  g += ring(hx - 70, hy - 20, 62, 0.3) + at(lt, 0.4, 250, 120, chip(0, 0, 'बड़े कान', MC.red, 26));
  g += ring(hx + 36, hy - 50, 26, 2.1) + at(lt, 2.2, 740, 120, chip(0, 0, 'छोटी आँखें', MC.blue, 26));
  g += ring(hx, gy - 280 * s, 90, 3.3) + at(lt, 3.4, 750, 330, chip(0, 0, 'बड़ा पेट', MC.green, 26));
  return g;
});
const K17b = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 230, 0.5);
  const s = 0.62, gy = FL + 70, hy = gy - 414 * s;
  g += gan(480, gy, s, false, { armF: 8, armB: -6, headTilt: 3 * Math.sin(lt * 2), eyeOpen: blink(lt) });
  for (let i = 0; i < 3; i++) { const r = ((lt * 60 + i * 28) % 84); g += `<path d="M${420 - r},${hy - 20 - r * 0.6} Q${400 - r},${hy - 20} ${420 - r},${hy - 20 + r * 0.6}" fill="none" stroke="${MC.red}" stroke-width="5" stroke-linecap="round" opacity="${(1 - r / 84).toFixed(2)}"/>`; }
  if (lt > 1.6) g += `<g transform="translate(${480 + 40},${hy - 4})">` + [0, 1, 2, 3].map((i) => `<path d="M0,-${14 + 4 * Math.sin(lt * 5 + i)} L0,${14 + 4 * Math.sin(lt * 5 + i)} M-14,0 L14,0" stroke="${MC.yellow}" stroke-width="3" transform="rotate(${i * 45})"/>`).join('') + `</g>`;
  g += at(lt, 0.6, 250, 100, chip(0, 0, 'ध्यान से सुनना', MC.red, 24)) + at(lt, 2.4, 730, 100, chip(0, 0, 'गहरी नज़र', MC.blue, 24));
  g += at(lt, 4.4, 730, 220, chip(0, 0, 'लोगों की समझ', MC.maroon, 22));
  return g;
});
const K18 = mk((lt) => {
  let g = bgPlain('#e8f0f8', '#c9a25e') + glow(480, 150, 100, 0.5);
  g += gan(480, FL + 30, 0.34, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.8, 480, 120, qmark(0, 0));
  if (lt > 1.4) for (let i = 0; i < 3; i++) { const k = prog(lt, 1.4 + i * 0.4, 2.4 + i * 0.4); g += `<path d="M480,300 Q${480 + (i - 1) * 90},230 ${480 + (i - 1) * 300},${190 + (i === 1 ? 20 : 0)}" fill="none" stroke="${[MC.red, MC.blue, MC.green][i]}" stroke-width="10" stroke-linecap="round" stroke-dasharray="${400 * k} 800" opacity=".7"/>`; }
  g += at(lt, 4.9, 180, 250, book(0, 0, 0.5, 0.5)) + at(lt, 5.0, 180, 340, chip(0, 0, 'शिव पुराण', MC.red, 24));
  if (lt > 7.3) [MAN, WOMAN, MAN, WOMAN].forEach((o, i) => { g += fade(prog(lt, 7.3 + i * 0.25, 7.8 + i * 0.25), fig({ ...o, uttariya: [MC.red, MC.blue][i % 2] }, 60 + i * 70, FL + 60, 0.22, false, { armF: 8, armB: -6 })); });
  return g;
});
const K19a = mk((lt) => {
  let g = bgPlain('#f7e2b0') + at(lt, 0.2, 480, 60, chip(0, 0, 'ब्रह्मवैवर्त पुराण', MC.blue, 26));
  g += seated(PARV, 420, FL - 10, 0.56, false, { armF: lt < 5.2 ? -100 : -60, armB: lt < 5.2 ? -100 : -40, headTilt: 8, eyeOpen: lt < 5.2 ? 0.1 : blink(lt) }, {}, MC.red);
  g += diya(240, FL + 30, 1.0, lt) + diya(600, FL + 30, 1.0, lt + 1);
  if (lt > 1.4 && lt < 5.2) g += at(lt, 1.4, 240, 150, chip(0, 0, 'व्रत', MC.green, 26));
  if (lt > 5.4) g += glow(450, FL - 80, 80 * prog(lt, 5.4, 6.4), 0.9) + at(lt, 5.5, 450, FL - 90, baby(0, 0, 0.9)) + at(lt, 6.2, 450, 110, heart(0, 0, 1.3));
  return g;
});
const K19b = mk((lt) => {
  let g = bgNight(lt, 'nightg') + cloud(780, 280, 1.5, '#8a8fb5');
  g += fig(SHANI, 780, 262, 0.3, true, { armF: 8, armB: -6, eyeOpen: 1, headTilt: 12 }) + at(lt, 0.3, 780, 50, chip(0, 0, 'शनिदेव', MC.blue, 24));
  g += seated(PARV, 300, FL - 10, 0.52, false, { armF: -60, armB: -40, eyeOpen: blink(lt) }, {}, MC.red);
  g += `<g opacity="${prog(lt, 0.6, 1.2)}"><path d="M740,260 L340,${FL - 100}" stroke="${MC.red}" stroke-width="6" stroke-dasharray="14 12" stroke-dashoffset="${-lt * 40}" stroke-linecap="round" opacity=".7"/></g>`;
  if (lt < 3.9) g += baby(300 + 150, FL - 90, 0.9);
  else g += glow(450, FL - 120, 90, 0.9) + gan(450, FL - 40, 0.22, false, { armF: 8, armB: -6 }) + flash(lt, 3.9, 0.8);
  return g;
});
const K20 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f1c97a');
  const cols = [MC.red, MC.blue, MC.green];
  const merge = ease(prog(lt, 7.4, 9));
  for (let i = 0; i < 3; i++) { const t0 = i * 0.5 + (i === 2 ? 0 : 0); if (lt > t0) g += `<g transform="translate(${lerp(240 + i * 240, 480, merge)},${lerp(220 + 20 * Math.sin(lt * 2 + i), 230, merge)}) scale(${pop(lt, t0) * (1 + 0.2 * merge)})">${book(0, 0, 0.5, 0.4)}<rect x="-42" y="30" width="84" height="8" fill="${cols[i]}" ${S(2)}/></g>`; }
  if (lt > 8.8) {
    g += glow(480, 150, 100 * prog(lt, 8.8, 10), 0.8);
    g += shiva(250, FL + 60, 0.4, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(PARV, 710, FL + 60, 0.36, true, { armF: 8, armB: -6 }) + gan(480, FL + 60, 0.34, false, { armF: -60, armB: -6, eyeOpen: blink(lt) });
    g += fade(prog(lt, 8.8, 9.6), '') + at(lt, 9.6, 480, 360, heart(0, 0, 1.3));
  }
  if (lt > 11.6) { for (let i = 0; i < 3; i++) { const rx = 140 + i * 40 + ((lt - 11.6) * 160); g += `<ellipse cx="${rx}" cy="${FL + 30 + (i % 2) * 6}" rx="${28 - i * 4}" ry="${20 - i * 3}" fill="#8a8f96" ${S(3)}/>`; } g += at(lt, 11.8, 800, 70, chip(0, 0, 'विघ्नहर्ता', MC.red, 28)); }
  if (lt > 9.8) g += at(lt, 9.8, 480, 70, chip(0, 0, 'माता-पिता के लाड़ले', MC.red, 24));
  return g;
});
const K21a = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 220, 0.6);
  g += gan(480, FL + 70, 0.62, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { broken: true });
  g += glow(480 - 0, FL + 70 - 414 * 0.62 + 12, 36 * Math.abs(Math.sin(lt * 3)) + 8, 0.6);
  g += at(lt, 4.6, 760, 180, chip(0, 0, 'एकदंत', MC.red, 40));
  g += at(lt, 0.4, 200, 120, chip(0, 0, 'एक दाँत टूटा', MC.maroon, 24));
  return g;
});
const K21b = mk((lt) => {
  let g = bgPlain('#f7e2b0') + `<line x1="480" y1="40" x2="480" y2="${FL + 60}" stroke="${INK}" stroke-width="3" stroke-dasharray="10 10"/>`;
  g += fig(PARSH, 120, FL + 50, 0.4, false, { armF: lt > 0.8 ? -100 + sway(lt, 10, 8) : 8, armB: -6 }, { handItem: `<g transform="translate(9,-185)"><line x1="0" y1="-120" x2="0" y2="100" stroke="${INK}" stroke-width="10"/><line x1="0" y1="-120" x2="0" y2="100" stroke="${MC.maroon}" stroke-width="6"/><path d="M0,-120 C50,-140 60,-70 6,-60 C22,-84 20,-104 0,-110Z" fill="#cfd6dc" ${S(3)}/></g>` });
  g += gan(340, FL + 60, 0.4, true, { armF: 8, armB: -6, eyeOpen: 1 }, { broken: false });
  g += at(lt, 0.3, 230, 80, chip(0, 0, 'परशुराम', MC.red, 24));
  if (lt > 2.0) {
    g += seated(ELDER, 620, FL - 10, 0.4, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron);
    g += `<g opacity="${prog(lt, 2.0, 2.6)}">${gan(790, FL - 10 + 0, 0.36, true, { armF: -50 + 15 * Math.sin(lt * 8), armB: -6, eyeOpen: 1 }, { broken: true })}</g>`;
    g += at(lt, 2.2, 700, 190, `<rect x="-50" y="-60" width="100" height="60" rx="8" fill="${MC.cream}" ${S(3)}/>` + [0, 1, 2].map((i) => `<line x1="-36" y1="${-44 + i * 16}" x2="${-36 + 70 * prog(lt, 2.4 + i * 0.4, 3.2 + i * 0.4)}" y2="${-44 + i * 16}" stroke="${MC.red}" stroke-width="3"/>`).join('')) + at(lt, 2.4, 700, 80, chip(0, 0, 'महाभारत', MC.blue, 24));
  }
  return g;
});
const K22 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += diya(480, FL + 40, 1.4, lt) + glow(480, FL - 20, 200, 0.35);
  g += seated(ELDER, 480, FL - 60, 0.5, false, { armF: -60 + sway(lt, 12, 5), armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron);
  [[250, MAN, 1], [330, WOMAN, 1], [690, MAN, -1], [770, WOMAN, -1]].forEach(([x, o, f], i) => { g += seated({ ...o, uttariya: [MC.red, MC.yellow][i % 2] }, x, FL + 10, 0.26, f < 0, { armF: 8, armB: -6, eyeOpen: blink(lt + i) }, {}, MC.red); });
  g += `<g transform="translate(130,330)"><rect x="-60" y="-10" width="120" height="14" fill="${MC.maroon}" ${S(3)}/>${gan(0, -10, 0.22, false, { armF: 8, armB: -6 })}</g>`;
  g += at(lt, 4.8, 480, 80, chip(0, 0, 'लोक कथा', MC.saffron, 36));
  return g;
});
const K23 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>` + moon(800, 110, 60, 0.05);
  const slip = ease(prog(lt, 7.4, 8.6));
  const x = lerp(-120, 520, ease(prog(lt, 0.4, 7.3)));
  const gy = FL + 50;
  if (lt < 7.4) {
    g += gan(x, gy - 34 + 3 * Math.sin(lt * 12), 0.34, false, { armF: -20, armB: -20, eyeOpen: blink(lt) });
    g += mouse(x, gy, 1.0, lt, false);
  } else {
    g += mouse(x + 20 * slip, gy, 1.0, lt, false, 20 * slip);
    g += `<g transform="rotate(${-70 * slip} ${x + 100 * slip} ${gy})">${gan(x + 100 * slip, gy - 34 + 30 * slip, 0.34, false, { armF: -80, armB: -80, eyeOpen: 0.3 })}</g>`;
    for (let i = 0; i < 5; i++) { const k = prog(lt, 7.6, 9.2); g += `<g opacity="${1 - 0.3 * k}">${modak(x + 100 + i * 40 * k, gy - 90 + 40 * k * k * 3 - 120 * k * (1 - k) * 2, 0.7)}</g>`; }
  }
  g += at(lt, 3.0, 500, 70, chip(0, 0, 'मूषक पर सवार', MC.green, 24));
  return g;
});
const K24a = mk((lt) => {
  const ang = lt > 5.6;
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  const dim = ease(prog(lt, 6.4, 9.0));
  const mx = 780 + (lt < 5.4 ? 4 * Math.sin(lt * 25) : 0);
  g += glow(mx, 130, 140 * (1 - 0.7 * dim), 0.5 * (1 - dim));
  g += `<g transform="translate(${mx},130)"><circle r="70" fill="${dim > 0 ? '#fff6d8' : '#fff6d8'}" opacity="${1 - 0.75 * dim}" ${S(4)}/>` +
    (lt < 4 ? `<path d="M-34,-12 Q-22,-26 -10,-12 M10,-12 Q22,-26 34,-12" fill="none" ${S(4)}/><path d="M-26,14 Q0,60 26,14Z" fill="${MC.maroon}" ${S(4)}/>` : `<circle cx="-22" cy="-10" r="5" fill="${INK}"/><circle cx="22" cy="-10" r="5" fill="${INK}"/><path d="M-20,24 Q0,12 20,24" fill="none" ${S(4)}/>`) + `</g>`;
  g += mouse(210, FL + 40, 0.8, lt, false) + gan(380, FL + 60, 0.5, false, { armF: ang ? -125 : 30, armB: -6, headTilt: ang ? -10 : 10, eyeOpen: 1 }, {});
  if (ang) g += `<rect width="${W}" height="${H}" fill="${MC.red}" opacity="${0.12 * prog(lt, 5.6, 6.4)}"/><path d="M430,200 L${mx - 60},150" stroke="${MC.red}" stroke-width="8" stroke-dasharray="12 10" stroke-dashoffset="${-lt * 60}" stroke-linecap="round"/>`;
  g += at(lt, 0.4, 780, 250, chip(0, 0, 'चंद्रमा हँस पड़ा', MC.blue, 22)) + (lt > 3.6 ? at(lt, 3.6, 380, 90, chip(0, 0, 'बुरा लगा', MC.red, 24)) : '');
  return g;
});
const K24b = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  const back = ease(prog(lt, 3.4, 5.6));
  g += glow(700, 190, 60 + 70 * back, 0.2 + 0.4 * back);
  g += `<g transform="translate(700,${190 + 4 * Math.sin(lt * 20) * (1 - back)})"><circle r="56" fill="#fff6d8" opacity="${0.3 + 0.5 * back}" ${S(4)}/><path d="M-30,-10 L-12,-4 M30,-10 L12,-4" stroke="${INK}" stroke-width="4"/><path d="M-18,26 Q0,10 18,26" fill="none" ${S(4)}/><path d="M-44,60 L-20,30 M44,60 L20,30" stroke="#fff6d8" stroke-width="12" stroke-linecap="round"/></g>`;
  g += gan(300, FL + 60, 0.55, false, { armF: lt > 3.0 ? -100 : 8, armB: -6, eyeOpen: 1 });
  g += at(lt, 0.6, 700, 70, chip(0, 0, 'माफ़ी', MC.blue, 28)) + at(lt, 3.6, 300, 80, chip(0, 0, 'श्राप हल्का', MC.green, 26));
  return g;
});
const K25a = mk((lt) => {
  let g = bgNight(lt, 'nightg');
  const ph = lt < 3.7 ? 0.05 : 0.05 + 0.2 * prog(lt, 3.7, 6);
  g += glow(480, 190, 150, 0.35) + moon(480, 190, 100, ph);
  g += `<g transform="translate(${lerp(300, 700, prog(lt, 0, 3.8))},${200})" opacity="${1 - 0.7 * prog(lt, 3.8, 4.6)}">${cloud(0, 0, 1.2, '#8a8fb5')}</g>`;
  g += `<path d="M0,${FL} L${W},${FL} L${W},${H} L0,${H}Z" fill="#3d2216"/>`;
  g += at(lt, 3.8, 480, 360, chip(0, 0, 'भाद्रपद शुक्ल चतुर्थी', MC.yellow, 30));
  g += lt > 6 ? at(lt, 6.0, 480, 190, ex(0, 0, 1.9)) : '';
  return g;
});
const K25b = mk((lt) => {
  let g = bgPlain('#3a2a4a', '#6b3a1a');
  g += `<rect x="560" y="60" width="300" height="300" fill="#1b2848" ${S(8)}/><line x1="710" y1="60" x2="710" y2="360" ${S(5)}/><line x1="560" y1="210" x2="860" y2="210" ${S(5)}/>` + moon(640, 140, 36, 0.15) + `<rect x="560" y="60" width="300" height="300" fill="none" ${S(8)}/>`;
  g += seated(ELDER, 260, FL - 10, 0.5, false, { armF: -50 + sway(lt, 12, 6), armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron);
  [[130, WOMAN], [400, MAN]].forEach(([x, o], i) => { g += fig(o, x, FL + 60, 0.26, i === 0 ? false : true, { armF: -125, armB: -125, headTilt: 10, eyeOpen: 0.1 }); });
  g += fig({ ...MAN, skin: '#e0a06a' }, 520, FL + 60, 0.22, true, { armF: -125, armB: -125, eyeOpen: 0.1 });
  g += at(lt, 1.0, 710, 410, ex(0, 0, 0.8));
  g += at(lt, 6.4, 480, 70, chip(0, 0, 'सिर्फ़ मान्यता', MC.red, 30));
  return g;
});
const K26a = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>` + glow(700, 120, 120, 0.4) + moon(700, 120, 60, 0.2);
  g += fig(KRISH, 330, FL + 40, 0.52, false, { armF: lt > 4 ? -110 : 8, armB: -6, headTilt: -14, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 330, 70, chip(0, 0, 'श्रीकृष्ण', MC.blue, 28));
  g += at(lt, 5.0, 560, 330, `${glow(0, 0, 60 + 8 * Math.sin(lt * 4), 0.9)}<path d="M0,-30 L26,-10 L16,26 L-16,26 L-26,-10Z" fill="${MC.red}" ${S(4)}/><path d="M0,-30 L0,26 M-26,-10 L26,-10" stroke="${INK}" stroke-width="2"/>`) + at(lt, 5.3, 560, 410, chip(0, 0, 'स्यमंतक मणि', MC.yellow, 24));
  return g;
});
const K26b = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const bow = ease(prog(lt, 4.4, 5.6));
  g += fig(KRISH, 700, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  [MAN, WOMAN, KING2].forEach((o, i) => { g += fig(o, 150 + i * 120, FL + 50, 0.36, false, { armF: lerp(-85 + sway(lt, 8, 8, i), -100, bow), armB: -6, headTilt: 14 * bow, eyeOpen: blink(lt + i) }); });
  if (lt < 4.4) g += at(lt, 1.2, 330, 110, chip(0, 0, 'झूठा आरोप', MC.red, 28));
  else g += glow(520, 300, 80, 0.9) + at(lt, 4.6, 480, 110, chip(0, 0, 'सच सामने आया', MC.green, 28)) + at(lt, 4.8, 520, 330, `<path d="M0,-30 L26,-10 L16,26 L-16,26 L-26,-10Z" fill="${MC.red}" ${S(4)}/>`);
  return g;
});
const K27 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f1c97a');
  g += `<g transform="translate(560,250)"><rect x="-230" y="-190" width="460" height="400" rx="16" fill="${MC.cream}" ${S(5)}/><rect x="-230" y="-190" width="460" height="64" rx="16" fill="${MC.red}" ${S(5)}/>`;
  for (let r = 0; r < 5; r++) for (let c = 0; c < 7; c++) { const n = r * 7 + c + 1; const hi = n === 11; g += `<rect x="${-210 + c * 60}" y="${-110 + r * 60}" width="52" height="52" rx="8" fill="${hi && lt > 4.6 ? MC.saffron : '#fff8ec'}" ${S(2)}/>`; }
  g += T(0, -146, 'भाद्रपद', 40, MC.cream) + `</g>`;
  if (lt > 4.6) g += `<circle cx="556" cy="226" r="${40 + 4 * Math.sin(lt * 6)}" fill="none" stroke="${MC.red}" stroke-width="6"/>`;
  g += moon(150, 240, 70, 0.25 + 0.05 * Math.sin(lt)) + at(lt, 2.0, 150, 360, chip(0, 0, 'शुक्ल चतुर्थी', MC.blue, 22));
  g += at(lt, 5.0, 150, 120, chip(0, 0, '४ सितंबर २०२७', MC.red, 22)) + at(lt, 9.2, 150, 440, chip(0, 0, 'पंचांग देखें', MC.green, 22));
  return g;
});
const K28 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#d9a25e') + house(150, FL + 20, 0.6, 0.5);
  const x = lerp(-80, 480, ease(prog(lt, 0.2, 3.4)));
  g += mandapA(560, FL + 20, 1.0) + `<g transform="translate(${x},0)">${gan(0, FL - 20 + 40, 0.46, false, { armF: 8, armB: -6 }, CLAY)}</g>`;
  g += fig(MAN, x - 90, FL + 50, 0.34, false, { armF: -50, armB: -50, legSwing: walk(lt, lt < 3.4), eyeOpen: blink(lt) }) + fig(WOMAN, x + 90, FL + 50, 0.34, false, { armF: -50, armB: -50, legSwing: walk(lt, lt < 3.4, 1) });
  if (lt > 3.3) {
    const fl = at(lt, 3.5, 200, 445, [0, 1, 2, 3].map((i) => `<circle cx="${(i - 1.5) * 26}" cy="${(i % 2) * 8}" r="14" fill="${MC.red}" ${S(3)}/><circle cx="${(i - 1.5) * 26}" cy="${(i % 2) * 8}" r="5" fill="${MC.yellow}"/>`).join(''));
    const du = at(lt, 5.0, 320, 445, [-20, -10, 0, 10, 20].map((x2, i) => `<path d="M${x2},20 Q${x2 + i * 2 - 4},-20 ${x2 + (i - 2) * 6},-44" fill="none" stroke="${MC.green}" stroke-width="5" stroke-linecap="round"/>`).join(''));
    g += fl + du + at(lt, 7.3, 800, 445, plate(0, 0, 1.0, 3));
    g += at(lt, 3.7, 200, 500, chip(0, 0, 'लाल फूल', MC.red, 20)) + at(lt, 5.2, 320, 500, chip(0, 0, 'दूर्वा', MC.green, 20)) + at(lt, 7.5, 800, 500, chip(0, 0, 'मोदक', MC.saffron, 20));
  }
  return g;
});
const crowd = (lt: number, n: number, y: number, s: number, seed = 4) => { let g = ''; const r = rnd(seed); for (let i = 0; i < n; i++) { const o = [MAN, WOMAN, { ...MAN, uttariya: MC.red }, { ...WOMAN, skin: '#eab88a' }][i % 4]; g += fig(o, 30 + (i * 900) / n + r() * 20, y + (i % 2) * 14, s, i % 2 === 0, { armF: 8 + 90 * Math.max(0, Math.sin(lt * 3 + i)) * 0.0, armB: -6, eyeOpen: blink(lt + i) }); } return g; };
const K29 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + at(lt, 0.3, 480, 60, chip(0, 0, 'महाराष्ट्र', MC.saffron, 28));
  if (lt > 2.8) {
    g += `<rect x="360" y="${FL - 36}" width="240" height="24" fill="${MC.maroon}" ${S(4)}/>` + tilak(480, FL - 36, 0.42, false, { armF: -80 + sway(lt, 14, 6), armB: -6, eyeOpen: blink(lt) });
    g += at(lt, 3.1, 480, 120, chip(0, 0, 'लोकमान्य तिलक', MC.blue, 24)) + at(lt, 4.4, 770, 120, chip(0, 0, 'पुणे · १८९३', MC.red, 22));
    const n = Math.min(12, Math.floor((lt - 3) * 2.5)); for (let i = 0; i < n; i++) { const o = [MAN, WOMAN, { ...MAN, uttariya: MC.red }, { ...WOMAN, skin: '#eab88a' }][i % 4]; g += fig(o, 60 + i * 76, FL + 60 + (i % 2) * 18, 0.28, i > 5 ? true : false, { armF: lt > 9 ? -100 : 8, armB: lt > 9 ? -100 : -6, eyeOpen: blink(lt + i) }); }
  } else g += gan(480, FL + 50, 0.5, false, { armF: -30, armB: -6 }) + petals(lt, 3, 20);
  return g;
});
const pandal = (lt: number) => {
  let g = `<rect width="${W}" height="${H}" fill="#2a1840"/>` + bgNight(lt, 'nightg').slice(0, 0);
  g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += `<path d="M120,${FL + 10} L120,200 L480,90 L840,200 L840,${FL + 10}Z" fill="${MC.red}" ${S(6)}/>`;
  for (let i = 0; i < 9; i++) g += `<path d="M${120 + i * 80},${200 - i * 0 + (i < 4.5 ? -i * 24 : (i - 9) * 24) + 110} L${120 + i * 80},${FL + 10}" stroke="${MC.yellow}" stroke-width="6" opacity=".7"/>`;
  g += `<rect x="190" y="230" width="580" height="${FL - 220}" fill="#f7e2b0" ${S(5)}/><path d="M190,230 Q480,300 770,230" fill="none" stroke="${MC.yellow}" stroke-width="10"/>`;
  for (let i = 0; i < 14; i++) g += `<circle cx="${130 + i * 52}" cy="${210 + 14 * Math.sin(i * 0.9 + lt * 2)}" r="9" fill="${i % 2 ? MC.saffron : MC.yellow}" ${S(2)}/>`;
  g += glow(480, 330, 170, 0.5) + gan(480, FL - 10, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  return g;
};
const K30 = mk((lt) => {
  let g = pandal(lt) + crowd(lt, 14, FL + 70, 0.26, 7);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'मुंबई · पुणे', MC.saffron, 30)) + petals(lt, 21, 14);
  return g;
});
const K31 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f1c97a');
  [[170, 'तमिलनाडु', MC.red, 0.3], [480, 'कर्नाटक', MC.green, 2.2], [790, 'गोवा', MC.blue, 5.2]].forEach(([x, lab, col, t0]) => {
    if (lt > t0) g += `<g opacity="${prog(lt, t0, t0 + 0.4)}"><rect x="${x - 142}" y="90" width="284" height="340" rx="22" fill="${MC.cream}" ${S(4)}/></g>` + at(lt, t0 + 0.1, x, 70, chip(0, 0, lab, col, 24));
  });
  if (lt > 1.6) g += at(lt, 1.6, 170, 360, `<ellipse cx="0" cy="10" rx="80" ry="20" fill="${MC.yellow}" ${S(3)}/>` + [-40, -14, 14, 40].map((x, i) => `<g transform="translate(${x},${-4 - (i % 2) * 8})"><path d="M0,-20 C14,-18 20,4 12,10 Q0,14 -12,10 C-20,4 -14,-18 0,-20Z" fill="#fff8ec" ${S(3)}/></g>`).join('')) + gan(170, 300, 0.2, false, { armF: 8, armB: -6 });
  if (lt > 3.0) g += fig(PARV, 420, 410, 0.26, false, { armF: 8, armB: -6 }) + gan(540, 410, 0.26, true, { armF: -40, armB: -6 });
  if (lt > 5.6) g += tree(740, 400, 0.45) + gan(830, 410, 0.26, true, { armF: -40, armB: -6 });
  g += at(lt, 2.0, 170, 440, chip(0, 0, 'कोझुकट्टै', MC.red, 18)) + at(lt, 6.0, 790, 460, chip(0, 0, 'चवथ', MC.blue, 22));
  return g;
});
const K32 = mk((lt) => {
  let g = '';
  if (lt < 3.6) {
    g += bgNight(lt, 'nightg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
    for (let i = 0; i < 10; i++) if (lt > 0.2 + i * 0.3) g += at(lt, 0.2 + i * 0.3, 70 + i * 90, FL - 10, diya(0, 0, 0.8, lt + i));
    g += at(lt, 1.8, 480, 150, chip(0, 0, 'दस दिन', MC.yellow, 40));
  } else {
    g += bgWater(lt);
    const k = ease(prog(lt, 3.6, 7.2));
    g += `<rect x="0" y="${FL - 90}" width="${W}" height="${H}" fill="#2f6fb5"/>`;
    [MAN, WOMAN, MAN].forEach((o, i) => { g += fig({ ...o, uttariya: [MC.red, MC.yellow, MC.green][i] }, lerp(120, 480, k) - i * 60, FL - 90 + 20, 0.3, false, { armF: -60, armB: -60, legSwing: walk(lt, k < 1, i) }); });
    g += `<g transform="translate(${lerp(120, 480, k) - 70},${FL - 150 + 40 * prog(lt, 6.2, 7.6)})"><rect x="-50" y="0" width="220" height="12" fill="${MC.maroon}" ${S(3)}/>${gan(60, 0, 0.26, false, { armF: 8, armB: -6 }, CLAY)}</g>`;
    g += at(lt, 3.8, 700, 80, chip(0, 0, 'अनंत चतुर्दशी', MC.red, 26));
    for (let i = 0; i < 5; i++) g += `<path d="M${(i * 200 + lt * 20) % 1000 - 40},${FL - 60 + (i % 2) * 20} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`;
  }
  return g;
});
const K33 = mk((lt) => {
  let g = bgWater(lt) + `<rect x="0" y="250" width="${W}" height="${H}" fill="#3a8ad0"/>`;
  const dis = prog(lt, 0.4, 3.6);
  g += `<g opacity="${1 - 0.9 * dis}" transform="translate(480,${300 + 70 * dis})">${gan(0, 0, 0.5 - 0.15 * dis, false, { armF: 8, armB: -6 }, CLAY)}</g>`;
  g += `<ellipse cx="480" cy="${380 + 40 * dis}" rx="${60 + 160 * dis}" ry="${12 + 20 * dis}" fill="#b57d4e" opacity="${0.5 * (1 - dis)}"/>`;
  [[200, 420], [760, 400], [330, 470]].forEach(([x, y], i) => { g += fish(x + 30 * Math.sin(lt + i), y, 0.8, 0, [MC.saffron, MC.yellow, MC.pink][i]); });
  g += at(lt, 1.2, 480, 90, chip(0, 0, 'मिट्टी की मूर्ति', MC.red, 28)) + at(lt, 2.8, 480, 150, chip(0, 0, 'साफ़ पानी', MC.blue, 26));
  return g;
});
const K34 = mk((lt) => {
  let g = bgPlain('#ffe9c0', '#f1c97a') + glow(480, 230, 230, 0.5);
  const bw = ease(prog(lt, 5.2, 6.6));
  g += gan(330, FL + 50, 0.55, false, { armF: lt < 5 ? -100 : -100, armB: -100, headTilt: 22 * bw, eyeOpen: blink(lt) });
  g += at(lt, 1.0, 330, 70, chip(0, 0, 'विनम्रता', MC.green, 28));
  if (lt > 4.8) g += fade(prog(lt, 4.8, 5.6), fig(PARV, 650, FL + 50, 0.5, true, { armF: -60, armB: -6, eyeOpen: blink(lt) })) + at(lt, 6.2, 520, 170, heart(0, 0, 1.4)) + at(lt, 5.6, 650, 70, chip(0, 0, 'माँ का मान', MC.red, 26));
  return g;
});
const stars7 = (lt: number, t0: number) => {
  const P = [[160, 330], [270, 290], [380, 270], [490, 230], [530, 140], [680, 120], [740, 220]]; let g = '';
  P.forEach(([x, y], i) => { const t = t0 + i * 0.75; if (lt > t) g += `<path d="M${P[i - 1] ? P[i - 1][0] : x},${P[i - 1] ? P[i - 1][1] : y} L${x},${y}" stroke="#fff6d8" stroke-width="2" opacity=".5"/>` + `<g transform="translate(${x},${y}) scale(${pop(lt, t)})">${glow(0, 0, 26, 0.8)}<path d="M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4Z" fill="#fff6d8" ${S(1.5)}/></g>`; });
  return g;
};
const K35 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL + 30}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += at(lt, 0.5, 480, 60, chip(0, 0, 'सप्त ऋषि', MC.yellow, 30)) + stars7(lt, 3.8);
  return g;
});
const SAGES = [MUNI, { ...MUNI, skin: '#c97b4a', uttariya: MC.red }, { ...MUNI, skin: '#e9b48a', dhoti: MC.saffron, uttariya: MC.white }, { ...MUNI, uttariya: MC.green }, { ...MUNI, skin: '#eab88a', uttariya: MC.blue }, { ...MUNI, skin: '#c98a5a', uttariya: MC.yellow }, { ...MUNI, skin: '#d9915a', dhoti: MC.saffron, uttariya: MC.maroon }];
const K36 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  SAGES.forEach((o, i) => { const t0 = 0.8 + i * 0.35; g += fade(prog(lt, t0, t0 + 0.5), seated(o, 90 + i * 130, FL - 10, 0.3, false, { armF: -60, armB: -50, eyeOpen: 0.1 }, {}, MC.saffron) + glow(90 + i * 130, FL - 150, 40, 0.5)); });
  g += at(lt, 5.4, 480, 120, chip(0, 0, 'ऋषि पंचमी', MC.yellow, 40)) + at(lt, 6.8, 480, 190, chip(0, 0, 'अगला वीडियो', MC.saffron, 24));
  return g;
});
const K37 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.5) + house(150, FL + 20, 0.55, 0.5);
  g += mandapA(560, FL + 20, 0.9) + gan(560, FL - 10, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, CLAY);
  g += fig(MAN, 380, FL + 50, 0.38, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 740, FL + 50, 0.38, true, { armF: 8, armB: -6 }) + fig({ ...MAN, skin: '#e9b48a' }, 800, FL + 60, 0.22, true, { armF: 8, armB: -6 });
  g += at(lt, 0.5, 480, 70, chip(0, 0, 'कमेंट में बताइए', MC.red, 28)) + at(lt, 1.5, 400, 150, qmark(0, 0));
  return g;
});
const K38 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(830, 110, 50 + 3 * Math.sin(lt * 2)) + glow(480, 300, 230, 0.5);
  g += gan(480, FL + 60, 0.5, false, { armF: -30 + sway(lt, 6, 4), armB: -6, eyeOpen: blink(lt) });
  g += plate(220, FL + 50, 1.0, 3) + plate(740, FL + 50, 1.0, 3) + petals(lt, 17, 36);
  g += at(lt, 0.4, 480, 480 - 410, '') + at(lt, 0.5, 480, 70, T(0, 0, 'गणपति बप्पा मोरया', 54, MC.red));
  return g;
});

const ST: [number, any][] = [
  [0, K1], [10.37, K2], [20.75, K3], [26.52, K4], [38.61, K5a], [46.10, K5b], [57.32, K6a], [65.50, K6b], [72.91, K7], [79.30, K8],
  [86.21, K9], [99.14, K10], [106.14, K11], [112.94, K12], [122.25, K13], [131.92, K14], [141.68, K15a], [146.45, K15b], [150.69, K16a], [158.38, K16b],
  [167.10, K17a], [174.25, K17b], [182.65, K18], [192.80, K19a], [201.69, K19b], [208.78, K20], [223.08, K21a], [234.46, K21b], [239.46, K22], [247.70, K23],
  [258.88, K24a], [269.11, K24b], [275.52, K25a], [284.89, K25b], [294.94, K26a], [303.63, K26b], [311.83, K27], [324.71, K28], [335.78, K29], [347.59, K30],
  [354.34, K31], [362.37, K32], [369.94, K33], [374.67, K34], [383.55, K35], [393.76, K36], [402.94, K37], [407.50, K38],
];
export const SCENES = ST.map(([s, C], i) => ({ s, e: i + 1 < ST.length ? ST[i + 1][0] : TOTAL, C }));
