// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, horse, chip, pop, xdefs, rnd, blink, sway,
  KRISH, YUDH, BHIMA, ARJ, NAK, SAH, MUNI, QUEEN, MAN, WOMAN,
  book, frame, bgCourt, bgForest, bgNight, bgPlain, bgWater, diya, bubble, badge, verse,
} from './mb3';

type Fn = (lt: number, a: number, d: number) => string;
const SC: [number, number, any][] = [];
const sc = (s: number, e: number, fn: Fn, push = 0.035) => {
  const C = ({ dur }: { t0: number; dur: number }) => {
    const f = useCurrentFrame();
    const lt = f / 30, d = dur / 30;
    return (
      <Stage dur={dur} push={push}>
        <g dangerouslySetInnerHTML={{ __html: defs() + xdefs() + fn(lt, lt + s, d) + frame() }} />
      </Stage>
    );
  };
  SC.push([s, e, C]);
};
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
// pop-in at absolute time t
const at = (a: number, t: number, x: number, y: number, inner: string) => (a > t ? `<g transform="translate(${x},${y}) scale(${pop(a, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const gulal = (lt: number, seed = 9, n = 40) => { const r = rnd(seed); let g = ''; const cols = [MC.red, MC.pink, MC.saffron, MC.yellow]; for (let i = 0; i < n; i++) { const x = 20 + r() * 920, ph = r() * 6, sp = 40 + r() * 60; const y = ((lt * sp + r() * 400) % 400) + 30; g += `<circle cx="${(x + 14 * Math.sin(lt * 2 + ph)).toFixed(1)}" cy="${y.toFixed(1)}" r="${(3 + r() * 4).toFixed(1)}" fill="${cols[i % 4]}" opacity=".75"/>`; } return g; };

// ---------- new props ----------
const GSK = '#e8923a';
const ganesha = (x: number, y: number, s = 1, t = 0, wave = 0, modak = true) => {
  const w = wave ? -20 * Math.sin(t * 6) : 0;
  return `<g transform="translate(${x},${y}) scale(${s})">` +
    `<ellipse cx="0" cy="-10" rx="100" ry="24" fill="${MC.red}" ${S(4)}/><rect x="-92" y="-14" width="184" height="14" fill="url(#tri)"/>` +
    `<ellipse cx="0" cy="-60" rx="74" ry="56" fill="${GSK}" ${S(4)}/><path d="M-70,-40 Q0,-10 70,-40 L70,-24 Q0,0 -70,-24Z" fill="${MC.yellow}" ${S(3)}/>` +
    `<path d="M-50,-90 Q0,-70 50,-90" fill="none" stroke="${MC.white}" stroke-width="7"/>` +
    `<ellipse cx="-70" cy="-62" rx="14" ry="26" fill="${GSK}" ${S(3)} transform="rotate(20 -70 -62)"/>` +
    `<g transform="rotate(${w} 70 -80)"><ellipse cx="82" cy="-90" rx="14" ry="26" fill="${GSK}" ${S(3)} transform="rotate(-30 82 -90)"/><path d="M84,-112 q10,-12 18,-6" fill="none" ${S(3)}/></g>` +
    (modak ? `<g transform="translate(-86,-46)"><path d="M0,-18 C14,-6 14,10 0,14 C-14,10 -14,-6 0,-18Z" fill="${MC.cream}" ${S(3)}/></g>` : '') +
    `<ellipse cx="-58" cy="-150" rx="38" ry="48" fill="${MC.pink}" ${S(4)} transform="rotate(14 -58 -150)"/><ellipse cx="58" cy="-150" rx="38" ry="48" fill="${MC.pink}" ${S(4)} transform="rotate(-14 58 -150)"/>` +
    `<ellipse cx="0" cy="-160" rx="46" ry="52" fill="${GSK}" ${S(4)}/>` +
    `<path d="M-36,-196 L-26,-244 L-10,-216 L0,-256 L10,-216 L26,-244 L36,-196Z" fill="${MC.yellow}" ${S(4)}/><circle cx="0" cy="-232" r="6" fill="${MC.red}"/>` +
    `<circle cx="-16" cy="-172" r="5" fill="${INK}"/><circle cx="16" cy="-172" r="5" fill="${INK}"/><path d="M-6,-188 L6,-188" stroke="${MC.red}" stroke-width="5"/>` +
    `<path d="M0,-166 C-4,-130 18,-110 32,-96 C40,-90 52,-96 44,-104 C34,-110 22,-124 18,-150" fill="${GSK}" ${S(4)}/>` +
    `<path d="M-16,-146 q-6,18 -2,28 q10,-6 12,-20Z" fill="${MC.white}" ${S(3)}/>` +
    `</g>`;
};
const thread = (x: number, y: number, s = 1, knots = 14, col = MC.red) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><path d="M-130,0 Q0,24 130,0" fill="none" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M-130,0 Q0,24 130,0" fill="none" stroke="${col}" stroke-width="7" stroke-linecap="round" stroke-dasharray="14 5"/>`;
  for (let i = 0; i < knots; i++) { const t = (i + 0.5) / knots; const px = -130 + 260 * t, py = 24 * 2 * t * (1 - t); g += `<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="7" fill="${MC.yellow}" ${S(2.5)}/>`; }
  return g + `</g>`;
};
const hut = (x: number, base: number, s = 1) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-90" y="-120" width="180" height="120" fill="#a0603a" ${S(4)}/><path d="M-120,-116 L0,-210 L120,-116Z" fill="#6b3a1a" ${S(4)}/><rect x="-24" y="-80" width="48" height="80" fill="#2b170a" ${S(3)}/></g>`;
const house = (x: number, base: number, s = 1, ruin = 0) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-120" y="-150" width="240" height="150" fill="${ruin > 0.5 ? '#8a6a4a' : MC.yellow}" ${S(5)}/><path d="M-150,-146 L0,-250 L150,-146Z" fill="${ruin > 0.5 ? '#6b4a3a' : MC.red}" ${S(5)}/><rect x="-30" y="-100" width="60" height="100" fill="#2b170a" ${S(3)}/>` +
  (ruin > 0.3 ? `<path d="M40,-150 L70,-110 L50,-90 L80,-50" fill="none" ${S(4)}/><path d="M-150,-146 L-100,-190" stroke="${MC.cream}" stroke-width="12"/>` : '') + `</g>`;
const dhol = (x: number, y: number, s = 1, t = 0, hit = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="${46 + 3 * Math.sin(t * 16 + hit)}" ry="30" fill="${MC.maroon}" ${S(4)}/><rect x="-46" y="-30" width="92" height="60" fill="${MC.red}" ${S(0)}/><ellipse cx="-46" cy="0" rx="10" ry="30" fill="${MC.cream}" ${S(3)}/><ellipse cx="46" cy="0" rx="10" ry="30" fill="${MC.cream}" ${S(3)}/>` + [-30, -10, 10, 30].map((px) => `<path d="M${px},-30 L${px + 10},30" stroke="${MC.yellow}" stroke-width="3"/>`).join('') + `</g>`;
const shesha = (x: number, y: number, s = 1, t = 0, hx = 0) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  for (let i = 0; i < 3; i++) g += `<ellipse cx="0" cy="${-i * 30}" rx="${190 - i * 20}" ry="26" fill="${i % 2 ? '#dfe9f5' : MC.cream}" ${S(4)}/><path d="M${-150 + i * 20},${-i * 30} q40,12 80,0 t80,0 t80,0" fill="none" ${S(2)}/>`;
  for (const k of [-2, 2, -1, 1, 0]) {
    const cx = hx + k * 36, ty = -250 + Math.abs(k) * 22, wv = 2 * Math.sin(t * 2 + k);
    g += `<path d="M${cx - 26},-70 C${cx - 46},-130 ${cx - 28},${ty + 40} ${cx + wv},${ty} C${cx + 28 + wv},${ty + 40} ${cx + 46},-130 ${cx + 26},-70Z" fill="${k === 0 ? '#f2f7fd' : MC.cream}" ${S(3)}/><path d="M${cx},-80 L${cx},${ty + 30}" stroke="${MC.blue}" stroke-width="3" stroke-dasharray="3 7"/><circle cx="${cx - 8}" cy="${ty + 36}" r="3.5" fill="${INK}"/><circle cx="${cx + 8}" cy="${ty + 36}" r="3.5" fill="${INK}"/>`;
  }
  return g + `</g>`;
};
const idol = (x: number, y: number, s = 1, t = 0) => ganesha(x, y, s, t, 0, false);
const cart = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-40" width="300" height="34" rx="6" fill="${MC.maroon}" ${S(4)}/>` + [-100, 100].map((cx) => `<g transform="translate(${cx},0) rotate(${rot})"><circle r="40" fill="#4a2218" stroke="${MC.yellow}" stroke-width="5"/>` + [0, 1, 2, 3].map((a) => `<line x1="0" y1="0" x2="${(36 * Math.cos(a * Math.PI / 2)).toFixed(0)}" y2="${(36 * Math.sin(a * Math.PI / 2)).toFixed(0)}" stroke="${MC.yellow}" stroke-width="4"/>`).join('') + `</g>`).join('') + `</g>`;
const calendar = (x: number, y: number, s = 1, big = '', label = '') => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-90" width="160" height="180" rx="12" fill="${MC.cream}" ${S(4)}/><rect x="-80" y="-90" width="160" height="44" rx="12" fill="${MC.red}" ${S(4)}/><circle cx="-40" cy="-90" r="7" fill="${INK}"/><circle cx="40" cy="-90" r="7" fill="${INK}"/>${T(0, 40, big, 72, MC.maroon)}${label ? T(0, -58, label, 26, MC.cream, 'Hind') : ''}</g>`;
const pandal = (x: number, base: number, s = 1) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-150" y="-12" width="300" height="12" fill="${MC.maroon}" ${S(3)}/>` + [-140, 140].map((px) => `<rect x="${px - 8}" y="-250" width="16" height="240" fill="#7a3310" ${S(3)}/>`).join('') + `<path d="M-170,-250 L0,-340 L170,-250Z" fill="${MC.red}" ${S(4)}/><path d="M-170,-250 Q-85,-220 0,-250 T170,-250" fill="none" stroke="${MC.yellow}" stroke-width="8"/>` + Array.from({ length: 9 }, (_, i) => `<circle cx="${-130 + i * 32.5}" cy="${-236 + 10 * Math.sin(i)}" r="8" fill="${i % 2 ? MC.saffron : MC.yellow}" ${S(2)}/>`).join('') + `</g>`;
const elephant = (x: number, y: number, s = 1, t = 0, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><ellipse cx="0" cy="-120" rx="110" ry="70" fill="#9aa3ad" ${S(4)}/>` + [-70, -30, 40, 80].map((lx, i) => `<rect x="${lx - 16}" y="-80" width="32" height="${80 + 5 * Math.sin(t * 6 + i)}" fill="#9aa3ad" ${S(3)}/>`).join('') + `<ellipse cx="120" cy="-150" rx="52" ry="48" fill="#9aa3ad" ${S(4)}/><ellipse cx="88" cy="-150" rx="26" ry="42" fill="#b5bdc6" ${S(3)}/><path d="M156,-130 C176,-90 168,-50 150,-30" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M156,-130 C176,-90 168,-50 150,-30" fill="none" stroke="#9aa3ad" stroke-width="16" stroke-linecap="round"/><circle cx="136" cy="-164" r="5" fill="${INK}"/><path d="M-100,-160 q10,10 0,40" fill="none" ${S(3)}/></g>`;
const cow = (x: number, y: number, s = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-80" rx="80" ry="42" fill="${MC.cream}" ${S(4)}/><ellipse cx="-20" cy="-86" rx="22" ry="16" fill="#b97a4a"/>` + [-50, -20, 30, 55].map((lx, i) => `<rect x="${lx - 7}" y="-48" width="14" height="${50 + 4 * Math.sin(t * 6 + i)}" fill="${MC.cream}" ${S(3)}/>`).join('') + `<ellipse cx="86" cy="-100" rx="30" ry="24" fill="${MC.cream}" ${S(4)}/><path d="M78,-120 q-10,-24 -22,-20 M96,-122 q6,-26 20,-22" fill="none" ${S(4)}/><circle cx="96" cy="-104" r="4" fill="${INK}"/><path d="M-78,-90 q-20,10 -12,50" fill="none" ${S(4)}/></g>`;
const pond = (x: number, y: number, s = 1, t = 0, col = MC.blue) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="160" ry="48" fill="${col}" ${S(4)}/><path d="M-90,-6 q20,-8 40,0 t40,0 M20,10 q20,-8 40,0 t40,0" fill="none" stroke="#cfe6fa" stroke-width="3"/>${fish(-30 + 20 * Math.sin(t * 2), 4, 0.3, 0, MC.saffron)}</g>`;
const thought = (x: number, y: number, inner: string, r = 90) => `<g transform="translate(${x},${y})"><circle cx="-${r * 0.8}" cy="${r * 0.95}" r="8" fill="${MC.cream}" ${S(2)}/><circle cx="-${r * 0.6}" cy="${r * 0.72}" r="12" fill="${MC.cream}" ${S(2)}/><ellipse rx="${r * 1.3}" ry="${r * 0.9}" fill="${MC.cream}" ${S(4)}/>${inner}</g>`;
const flame = (x: number, y: number, s = 1, t = 0) => fire(x, y, s, t);
const qmark = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="34" fill="${MC.cream}" ${S(3)}/>${T(0, 16, '?', 48, MC.red, 'Hind')}</g>`;
const infinity = (x: number, y: number, s = 1, col = MC.yellow) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C30,-50 90,-50 90,0 C90,50 30,50 0,0 C-30,-50 -90,-50 -90,0 C-90,50 -30,50 0,0Z" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M0,0 C30,-50 90,-50 90,0 C90,50 30,50 0,0 C-30,-50 -90,-50 -90,0 C-90,50 -30,50 0,0Z" fill="none" stroke="${col}" stroke-width="12" stroke-linecap="round"/></g>`;
const VISHNU = { skin: '#2c5e9e', crown: 'ram', dhoti: MC.yellow, uttariya: MC.red, feather: false };
const SUMANT = { ...MUNI, beard: true, dhoti: MC.white, uttariya: MC.yellow };
const SUSHILA = { ...WOMAN };
const KAUND = { skin: '#d9915a', bun: true, dhoti: MC.saffron, uttariya: MC.white };
const OLD = { ...MUNI, skin: '#e9b48a', bunColor: '#f4f1ea', dhoti: MC.white, uttariya: MC.white };
const VYASA = { ...MUNI, skin: '#c97b4a', uttariya: MC.red };
const KARNA = { skin: '#e0a06a', crown: 'king', dhoti: MC.red, uttariya: MC.yellow };
const SHADE = { ...MAN, skin: '#b9b2c8', dhoti: '#d7d3e6', uttariya: '#d7d3e6' };
const sack = '#c9a25e';
const hold = (lt: number, a: number, b: number) => (lt > a && lt < b);

// ===== 0: the angry man and the thread =====
sc(0, 8.45, (lt, a) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  g += hut(130, FL - 40, 0.9);
  const tw = ease(prog(lt, 4.2, 5.8));
  g += fig(WOMAN, 330, FL + 30, 0.42, false, { armF: lt < 4.4 ? 30 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig({ ...KAUND }, 470, FL + 30, 0.44, false, { armF: lerp(10, -70, ease(prog(lt, 3.4, 4.6))), armB: -6, headTilt: -8, eyeOpen: blink(lt + 1) });
  g += flame(740, FL + 20, 1.1, lt);
  if (lt < 8) { const x = lerp(360, 730, tw), y = lerp(330, 260, tw) - 90 * Math.sin(Math.PI * tw); g += `<g transform="translate(${x},${y}) rotate(${lerp(0, 700, tw)})">${thread(0, 0, 0.25, 14)}</g>`; }
  if (a > 7.13) { const k = ease(prog(a, 7.13, 8.2)); g += glow(740, 300, 160 * k, 0.9 * k) + fade(k * 0.7, shesha(740, 330, 0.5, lt)); }
  return g;
});
// ===== 1: the house falls apart =====
sc(8.45, 19.22, (lt, a) => {
  const ru = prog(a, 11.17, 14);
  let g = bgPlain('#f3d9a6', '#c9a25e') + `<g transform="translate(${Math.sin(lt * 40) * (hold(a, 11.17, 12.2) ? 3 : 0)},0)">${house(300, FL, 1.1, ru > 0.5 ? 1 : ru)}</g>`;
  g += fig(KAUND, 640, FL + 30, 0.44, true, { armF: -20, armB: -6, headTilt: lt > 3 ? 14 : 0, eyeOpen: blink(lt) });
  if (a > 10.0 && a < 11.0) g += at(a, 10.0, 640, 150, `<circle r="36" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 44, MC.red, 'Hind')}`);
  const items: [string, number, number][] = [['धन', 14.96, 760], ['अनाज', 15.9, 850], ['चैन', 16.9, 900]];
  items.forEach(([w, t0, x]) => { if (a > t0) { const k = prog(a, t0, t0 + 1.4); g += fade(1 - prog(a, t0 + 1.0, t0 + 1.7), `<g transform="translate(${x},${200 - 90 * k})">${chip(0, 0, w, MC.red, 24)}</g>`); } });
  return g;
});
// ===== 2: realisation: whom he insulted =====
sc(19.22, 24.86, (lt, a) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += seated(KAUND, 330, FL - 40, 0.46, false, { armF: 8, armB: -6, headTilt: 18, eyeOpen: 0.3 }, {}, MC.maroon);
  const k = ease(prog(lt, 1.2, 3.2));
  g += glow(660, 230, 190 * k, 0.8 * k) + fade(k, shesha(660, 330, 0.8, lt));
  g += fade(k, `<g transform="translate(660,150)">${infinity(0, 0, 0.5)}</g>`);
  g += at(a, 20.3, 660, 80, qmark(0, 0, 1));
  return g;
});
// ===== 3: title =====
sc(24.86, 32.5, (lt, a) => {
  let g = bgPlain('#f7e2b0') + sunFace(880, 70, 40);
  g += ganesha(300, FL + 20, 1.3, lt, 1);
  g += `<g transform="translate(720,${FL - 30})">${fig(MAN, 0, 40, 0.42, true, { armF: -100, armB: -100, eyeOpen: blink(lt) })}</g>` + fig(WOMAN, 840, FL + 30, 0.42, true, { armF: -100, armB: -100 });
  g += at(a, 25.5, 640, 195, T(0, 0, 'अनंत चतुर्दशी', 56, MC.red));
  g += at(a, 28.2, 640, 105, chip(0, 0, 'गणपति की विदाई', MC.saffron, 26));
  g += petals(lt, 5, 18);
  return g;
});
// ===== 4: Ganesh Chaturthi in Bhadrapad =====
sc(32.5, 45.46, (lt, a) => {
  let g = bgPlain('#f7e2b0');
  const rot = lt < 2.6 ? 0 : 1;
  g += calendar(220, 230, 1.2, a < 35.83 ? '१४' : '४', a < 35.83 ? 'भाद्रपद' : 'शुक्ल');
  if (a > 35.83) g += at(a, 36.2, 220, 410, chip(0, 0, 'गणेश चतुर्थी', MC.red, 24));
  if (a > 40.53) {
    g += pandal(700, FL + 10, 1.0) + diya(560, FL + 20, 0.8, lt) + diya(840, FL + 20, 0.8, lt + 2);
    const k = ease(prog(a, 41, 43.5));
    g += glow(700, 290, 130 * k, 0.6 * k) + `<g transform="translate(0,${(1 - k) * -120})" opacity="${k}">${ganesha(700, FL - 20, 0.85, lt)}</g>`;
    g += fig(MAN, 560, FL + 40, 0.3, false, { armF: -40, armB: -20, legSwing: walk(lt, k < 1) });
  }
  return g;
});
// ===== 5: guest, ten days of puja =====
sc(45.46, 56.56, (lt, a) => {
  let g = bgPlain('#fbe9c2'); 
  g += glow(480, 270, 200, 0.5) + ganesha(480, FL - 10, 1.1, lt, a > 47.9);
  g += fig(WOMAN, 220, FL + 40, 0.42, false, { armF: -90, armB: -80, eyeOpen: blink(lt) }) + fig(MAN, 130, FL + 40, 0.38, false, { armF: -100, armB: -100 });
  g += fig({ ...MAN, skin: '#eab88a' }, 790, FL + 70, 0.26, true, { armF: -100, armB: -100 }) + fig(QUEEN, 860, FL + 40, 0.4, true, { armF: -70, armB: -60 });
  g += at(a, 47.9, 480, 60, chip(0, 0, 'प्यारे मेहमान', MC.red, 26));
  if (a > 50.96) {
    g += fade(prog(a, 50.96, 51.5), `<g>${[0, 1, 2].map((i) => `<g transform="translate(${340 + i * 140},${FL - 70})"><ellipse rx="30" ry="18" fill="${MC.cream}" ${S(3)}/><path d="M-12,-8 Q0,-26 12,-8" fill="none" ${S(2)}/></g>`).join('')}</g>`);
    g += at(a, 51.5, 790, 170, chip(0, 0, '१० दिन', MC.saffron, 28)) + petals(lt, 11, 20);
    g += at(a, 52.6, 860, 90, `<g>${diya(0, 0, 0.8, lt)}</g>`);
  }
  return g;
});
// ===== 6: eleventh day: farewell =====
sc(56.56, 68.1, (lt, a) => {
  let g = bgPlain('#fbe9c2');
  const cal = (n: number, x: number) => at(a, 56.7 + n * 0.12, x, 70, `<g transform="scale(.5)">${calendar(0, 0, 1, String(['१', '२', '३', '४', '५', '६', '७', '८', '९', '१०'][n] ?? ''))}</g>`);
  for (let i = 0; i < 10; i++) g += cal(i, 70 + i * 82);
  g += at(a, 58.0, 700, 158, chip(0, 0, 'ग्यारहवें दिन से पहले', MC.maroon, 22));
  const wave = a > 61.53;
  g += ganesha(380, FL + 5, 1.1, lt, wave) + glow(380, 330, 160, 0.45);
  g += fig(WOMAN, 640, FL + 40, 0.42, true, { armF: -90, armB: -80, eyeOpen: blink(lt) }) + fig(MAN, 750, FL + 40, 0.42, true, { armF: -100, armB: -100 });
  if (a > 61.53) g += at(a, 61.53, 150, 230, chip(0, 0, 'विदाई', MC.red, 28));
  if (a > 64.38) g += at(a, 64.38, 700, 214, chip(0, 0, 'अनंत चतुर्दशी', MC.saffron, 26)) + petals(lt, 4, 14);
  return g;
});
// ===== 7: 1.5 / 5 / 7 day immersions =====
sc(68.1, 79.2, (lt, a) => {
  let g = bgWater(lt);
  g += at(a, 68.3, 480, 90, `<g transform="scale(1)">${calendar(0, 0, 0.55, '')}<text y="22" text-anchor="middle" font-family="NSB" font-weight="800" font-size="40" fill="${MC.maroon}">१४</text></g>`);
  [['१॥', 72.68, 200], ['५', 75.5, 480], ['७', 76.7, 760]].forEach(([n, t0, x]: any, i) => { g += at(a, t0, x, 215, badge(0, 0, n, 'दिन', [MC.red, MC.green, MC.blue][i], 0.6)); });
  g += ganesha(210, FL + 10, 0.5, lt, 0) + ganesha(480, FL + 10, 0.5, lt, 0) + ganesha(760, FL + 10, 0.5, lt, 0);
  return g;
});
// ===== 8: the biggest immersion =====
sc(79.2, 86.9, (lt, a) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  const k = ease(prog(lt, 0.5, 4));
  g += `<g transform="translate(${lerp(1100, 560, k)},0)">${cart(0, FL + 10, 1.0, lt * 80)}${ganesha(0, FL - 40, 1.3, lt)}</g>`;
  for (let i = 0; i < 12; i++) g += fig(i % 2 ? MAN : WOMAN, 40 + i * 70 + 30 * Math.sin(lt + i) * 0, FL + 70 + (i % 3) * 14, 0.2 + (i % 3) * 0.02, false, { armF: -100, armB: -100, legSwing: 0 });
  g += at(a, 79.9, 480, 80, chip(0, 0, 'सबसे बड़ा विसर्जन', MC.red, 30));
  if (a > 82.94) g += fade(prog(a, 82.94, 83.6), `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".75"/>`) + at(a, 83.2, 480, 250, chip(0, 0, 'एक अलग कथा', MC.yellow, 40));
  return g;
});
// ===== 9: not Ganesha, Vishnu =====
sc(86.9, 91.25, (lt, a) => {
  let g = bgPlain('#e9f0f8', '#c9a25e');
  const sw = ease(prog(a, 88.4, 89.8));
  g += `<g opacity="${1 - sw}" transform="translate(${-300 * sw},0)">${ganesha(300, FL + 10, 1.1, lt)}</g>`;
  g += `<g opacity="${sw}" transform="translate(${300 * (1 - sw)},0)">${glow(660, 280, 180, 0.7)}${fig(VISHNU, 660, FL + 40, 0.58, false, { armF: -70, armB: -20, eyeOpen: blink(lt) })}</g>`;
  g += at(a, 87.0, 300, 120, `<g><circle r="40" fill="${MC.cream}" ${S(3)}/><path d="M-22,-22 L22,22 M22,-22 L-22,22" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/></g>`);
  g += at(a, 88.7, 660, 90, chip(0, 0, 'भगवान विष्णु', MC.blue, 28));
  return g;
});
// ===== 10: Pandavas in the forest =====
sc(91.25, 99.66, (lt, a) => {
  let g = bgForest(lt) + `<rect width="${W}" height="${H}" fill="#3a1f4a" opacity=".12"/>`;
  g += flame(480, FL + 40, 0.9, lt);
  [[YUDH, 300], [BHIMA, 210], [ARJ, 650], [NAK, 740], [SAH, 120]].forEach(([p, x]: any, i) => { g += fig(p, x, FL + 40 + (i % 2) * 14, 0.36, x > 480, { armF: 8, armB: -6, headTilt: 12, eyeOpen: blink(lt + i) }); });
  g += at(a, 92.9, 480, 80, chip(0, 0, 'वनवास', MC.green, 28));
  if (a > 96.08) g += at(a, 96.2, 200, 170, `<g>${palace(0, 80, 0.2)}<path d="M-40,-60 L40,40 M40,-60 L-40,40" stroke="${MC.red}" stroke-width="7"/></g>`);
  if (a > 97.77) g += at(a, 97.9, 780, 160, `<g><path d="M0,-30 C26,-30 34,10 0,30 C-34,10 -26,-30 0,-30Z" fill="#7aa7d8" ${S(3)}/></g>`);
  return g;
});
// ===== 11: Yudhishthira asks Krishna =====
sc(99.66, 107.78, (lt, a) => {
  let g = bgForest(lt) + glow(300, 250, 200, 0.4);
  const kx = lerp(-40, 300, ease(prog(lt, 0, 2)));
  g += fig(KRISH, kx, FL + 40, 0.5, false, { armF: lt > 2.3 ? -50 : 8, armB: -6, legSwing: walk(lt, lt < 2), eyeOpen: blink(lt) });
  g += fig(YUDH, 640, FL + 40, 0.5, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 0.4) });
  g += at(a, 100.8, 640, 130, chip(0, 0, 'युधिष्ठिर', MC.green, 22));
  g += at(a, 102.3, 640, 190, bubble(0, 0, 'संकट कैसे कटे?', 270, 26));
  return g;
});
// ===== 12: Krishna: do Anant Chaturdashi vrat =====
sc(107.78, 114.97, (lt, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 260, 0.5);
  g += fig(KRISH, 250, FL + 40, 0.52, false, { armF: -70 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt) }) + fig(YUDH, 740, FL + 40, 0.46, true, { armF: -100, armB: -100 });
  g += at(a, 108.3, 480, 190, infinity(0, 0, 0.9));
  g += at(a, 110.2, 480, 90, chip(0, 0, 'अनंत = अंत नहीं', MC.blue, 26));
  g += at(a, 112.8, 480, 290, chip(0, 0, 'विष्णु का रूप', MC.red, 24));
  return g;
});
// ===== 13: Krishna narrates; Bhavishya Purana =====
sc(114.97, 122.29, (lt, a) => {
  let g = bgPlain('#fbe9c2') + `<rect x="0" y="70" width="${W}" height="30" fill="url(#tri)"/>`;
  g += fig(KRISH, 220, FL + 40, 0.52, false, { armF: -60 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt) }) + fig(YUDH, 460, FL + 40, 0.44, true, { armF: -100, armB: -100 });
  g += at(a, 117.7, 700, 250, `<g>${book(0, 0, 1.3, 0.7)}</g>`);
  g += at(a, 118.2, 700, 380, chip(0, 0, 'भविष्य पुराण', MC.maroon, 26));
  const k = prog(a, 120.39, 121.5);
  if (k > 0) g += fade(k, `<rect width="${W}" height="${H}" fill="#f7e2b0" opacity=".5"/>`) + at(a, 120.4, 480, 120, chip(0, 0, 'बहुत पहले की बात', MC.red, 28));
  return g;
});
// ===== 14: Sumant, Sushila, Kaundinya =====
sc(122.29, 130.55, (lt, a) => {
  let g = bgPlain('#f7e2b0') + hut(780, FL, 1.0);
  g += fig(SUMANT, 640, FL + 40, 0.46, true, { armF: -50, armB: -6, eyeOpen: blink(lt) }) + at(a, 123.0, 730, 70, chip(0, 0, 'ब्राह्मण सुमंत', MC.saffron, 22));
  g += fig(SUSHILA, 480, FL + 40, 0.42, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }) + at(a, 125.0, 440, 170, chip(0, 0, 'सुशीला', MC.red, 22));
  if (a > 127.07) {
    const k = ease(prog(a, 127.1, 129.0));
    g += fig(KAUND, lerp(-60, 260, k), FL + 40, 0.46, false, { armF: 8, armB: -6, legSwing: walk(lt, k < 1), eyeOpen: blink(lt) });
    if (a > 129.2) g += at(a, 129.2, 360, 220, `<g><circle r="26" fill="${MC.pink}" ${S(3)}/><path d="M0,10 C-22,-6 -14,-22 0,-10 C14,-22 22,-6 0,10Z" fill="${MC.red}"/></g>`);
    g += at(a, 128.0, 180, 130, chip(0, 0, 'ऋषि कौंडिन्य', MC.green, 22));
  }
  return g;
});
// ===== 15: returning home; women by the river =====
sc(130.55, 137.37, (lt, a) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  const x = lerp(-60, 330, ease(prog(lt, 0, 4)));
  g += fig(KAUND, x, FL + 40, 0.42, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4), eyeOpen: blink(lt) }) + fig(SUSHILA, x - 100, FL + 40, 0.4, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4, 2) });
  if (a > 132.96) [0, 1, 2].forEach((i) => { g += fade(prog(a, 133 + i * 0.3, 133.5 + i * 0.3), fig(i % 2 ? WOMAN : QUEEN, 620 + i * 90, FL + 40, 0.36, true, { armF: -80, armB: -70, eyeOpen: blink(lt + i) })); });
  g += at(a, 134.3, 700, 150, chip(0, 0, 'नदी किनारे पूजा', MC.blue, 24));
  g += `<g transform="translate(0,0)">${diya(660, FL + 70, 0.5, lt)}</g>`;
  return g;
});
// ===== 16: Ananta puja, 14-knot thread, Sushila asks =====
sc(137.37, 145.74, (lt, a) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  g += `<g opacity=".95">${shesha(700, FL + 10, 0.5, lt)}</g>` + glow(700, 300, 120, 0.4);
  g += fig(WOMAN, 540, FL + 40, 0.38, true, { armF: -90, armB: -80, eyeOpen: blink(lt) }) + fig(QUEEN, 860, FL + 40, 0.38, true, { armF: -90, armB: -80, eyeOpen: blink(lt + 1) });
  g += at(a, 137.5, 700, 70, chip(0, 0, 'अनंत भगवान', MC.blue, 24));
  g += at(a, 140.0, 700, 150, thread(0, 0, 1.1, 14));
  g += at(a, 141.5, 700, 200, chip(0, 0, '१४ गाँठें', MC.red, 24));
  const sx = lerp(100, 350, ease(prog(a, 143.4, 145.0)));
  g += fig(SUSHILA, sx, FL + 40, 0.42, false, { armF: lt > 7 ? -80 : 8, armB: -6, legSwing: walk(lt, a < 145, 1), eyeOpen: blink(lt) });
  if (a > 143.4 && a < 145.4) g += at(a, 143.5, 330, 150, qmark(0, 0, 1));
  return g;
});
// ===== 17: Sushila ties the thread; 14 lokas =====
sc(145.74, 152.92, (lt, a) => {
  let g = bgPlain('#f7e2b0') + glow(300, 260, 200, 0.4);
  g += fig(SUSHILA, 300, FL + 40, 0.56, false, { armF: -35, armB: -6, eyeOpen: blink(lt) });
  const k = ease(prog(a, 146.0, 147.4));
  g += at(a, 146.3, 420, 290, thread(0, 0, 0.5, 14));
  if (a > 148.29) {
    g += at(a, 148.4, 700, 230, `<g>${glow(0, 0, 110, 0.5)}<circle r="64" fill="#2f6fb5" ${S(4)}/><path d="M-60,-10 Q0,20 60,-10 M-52,-34 Q0,-6 52,-34 M-34,-56 Q0,-34 34,-56" fill="none" stroke="#9cc3ea" stroke-width="3"/></g>`);
    for (let i = 0; i < 14; i++) { const ang = i * 2 * Math.PI / 14 + lt, r = 100; g += fade(prog(a, 148.6 + i * 0.12, 149 + i * 0.12), `<circle cx="${(700 + r * Math.cos(ang)).toFixed(1)}" cy="${(230 + r * Math.sin(ang) * 0.9).toFixed(1)}" r="8" fill="${MC.yellow}" ${S(2)}/>`); }
    g += at(a, 150.4, 700, 380, chip(0, 0, '१४ लोक', MC.blue, 26));
  }
  return g;
});
// ===== 18: Kaundinya sees the thread =====
sc(152.92, 160.1, (lt, a) => {
  let g = bgPlain('#f7e2b0') + hut(780, FL, 0.9);
  g += fig(KAUND, 250, FL + 40, 0.5, false, { armF: lt > 0.6 ? -60 : 8, armB: -6, headTilt: lt > 4 ? -8 : 0, eyeOpen: blink(lt) });
  g += fig(SUSHILA, 520, FL + 40, 0.46, true, { armF: -80 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt + 1) });
  g += at(a, 153.3, 250, 90, bubble(0, 0, 'यह क्या है?', 240, 28, INK));
  g += at(a, 156.7, 520, 130, `<g>${thread(0, 0, 0.5, 14)}</g>`);
  if (a > 158.0) g += at(a, 158.0, 250, 150, `<g><path d="M-40,-14 L-10,-4 M40,-14 L10,-4" stroke="${INK}" stroke-width="7" stroke-linecap="round"/><path d="M-30,24 Q0,10 30,24" fill="none" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`);
  return g;
});
// ===== 19: he breaks the thread and burns it =====
sc(160.1, 167.8, (lt, a) => {
  let g = bgPlain('#f3d9a6');
  g += flame(740, FL + 30, 1.1, lt);
  g += fig(SUSHILA, 120, FL + 40, 0.42, false, { armF: -60, armB: -50, headTilt: 10, eyeOpen: 0.3 });
  const tw = ease(prog(a, 164.6, 166.4));
  g += fig(KAUND, 430, FL + 40, 0.5, false, { armF: lerp(-60, -20, tw), armB: -6, headTilt: -10, eyeOpen: blink(lt) });
  g += at(a, 160.4, 430, 90, bubble(0, 0, 'मेरी मेहनत से मिला', 330, 26, INK));
  if (a < 166.9) { const x = lerp(520, 730, tw), y = lerp(300, 330, tw) - 120 * Math.sin(Math.PI * tw); g += `<g transform="translate(${x},${y}) rotate(${tw * 600})">${thread(0, 0, 0.25, 14)}</g>`; }
  if (a > 166.4) g += glow(740, 320, 150 * prog(a, 166.4, 167.2), 0.8);
  return g;
});
// ===== 20: poverty: empty granary, dry fields =====
sc(167.8, 176.25, (lt, a) => {
  const dry = prog(a, 170.0, 173.4);
  let g = bgPlain(dry > 0.5 ? '#e7c98a' : '#f7e2b0', '#b98a4a') + house(250, FL, 1.0, 1);
  g += `<g transform="translate(560,${FL - 10})"><rect x="-70" y="-150" width="140" height="150" rx="14" fill="#a0603a" ${S(4)}/><path d="M-90,-150 L0,-210 L90,-150Z" fill="#6b3a1a" ${S(4)}/><rect x="-40" y="-100" width="80" height="60" fill="#2b170a" ${S(3)}/></g>`;
  g += at(a, 171.5, 560, 160, chip(0, 0, 'खाली भंडार', MC.red, 22));
  for (let i = 0; i < 6; i++) g += `<path d="M${620 + i * 54},${FL + 30} q${4 + i},-40 ${-4},-66" fill="none" stroke="#a07a3a" stroke-width="4"/>`;
  g += `<path d="M0,${FL + 80} q240,-30 480,0 t480,0" fill="none" stroke="#6b4423" stroke-width="5"/>`;
  g += fig(KAUND, 130, FL + 60, 0.38, false, { armF: 20, armB: -6, headTilt: 12, eyeOpen: blink(lt) });
  g += at(a, 173.47, 800, 150, chip(0, 0, 'सूखे खेत', MC.saffron, 22));
  return g;
});
// ===== 21: he understands; sets off to find Ananta =====
sc(176.25, 181.88, (lt, a) => {
  let g = bgForest(lt);
  const x = lerp(260, 780, ease(prog(lt, 1.2, 5.2)));
  g += fig(KAUND, x, FL + 40, 0.46, false, { armF: lt < 1.2 ? -90 : 8, armB: lt < 1.2 ? -90 : -6, legSwing: walk(lt, lt > 1.2), headTilt: lt < 1.2 ? 14 : 0, eyeOpen: blink(lt) });
  g += at(a, 176.6, 480, 90, thought(0, 0, infinity(0, 0, 0.4), 70));
  g += at(a, 178.7, 480, 100, chip(0, 0, 'अनंत की खोज', MC.blue, 26));
  return g;
});
// ===== 22: asks banyan, cow, pond, elephant =====
sc(181.88, 190.05, (lt, a) => {
  let g = bgForest(lt);
  const items: [number, string][] = [[181.88, 'tree'], [184.76, 'cow'], [185.9, 'pond'], [187.0, 'ele']];
  const kx = lerp(150, 520, ease(prog(lt, 0, 7)));
  const stage = a < 184.76 ? 0 : a < 185.9 ? 1 : a < 187.0 ? 2 : 3;
  g += tree(780, FL + 10, 0.9);
  g += fig(KAUND, kx, FL + 40, 0.42, false, { armF: -60 + sway(lt, 8, 4), armB: -6, legSwing: walk(lt, lt < 6.8), eyeOpen: blink(lt) });
  if (a > 182.4) g += at(a, 182.4, 660, 200, chip(0, 0, 'बरगद', MC.green, 24));
  if (a > 184.76) g += at(a, 184.76, 650, FL + 60, `<g>${cow(0, 0, 0.45, lt)}</g>`);
  if (a > 185.9) g += at(a, 185.9, 130, FL + 90, `<g>${pond(0, 0, 0.55, lt)}</g>`);
  if (a > 187.0) g += at(a, 187.0, 840, FL + 60, `<g>${elephant(0, 0, 0.4, lt, true)}</g>`);
  if (a > 188.15) g += at(a, 188.15, 480, 90, bubble(0, 0, 'क्या अनंत को देखा?', 340, 28));
  return g;
});
// ===== 23: they say no; he collapses =====
sc(190.05, 197.33, (lt, a) => {
  let g = bgForest(lt) + `<rect width="${W}" height="${H}" fill="#2a1840" opacity=".15"/>`;
  [[780, 'ele'], [640, 'cow']].forEach(([x, k]: any, i) => { g += at(a, 190.6 + i * 0.3, x, 150, `<g><circle r="32" fill="${MC.cream}" ${S(3)}/><path d="M-18,-18 L18,18 M18,-18 L-18,18" stroke="${MC.red}" stroke-width="7" stroke-linecap="round"/></g>`); });
  g += at(a, 191.0, 480, 90, chip(0, 0, '"नहीं।"', MC.red, 34));
  const fall = ease(prog(a, 193.0, 194.6));
  g += `<g transform="translate(${330 + 60 * fall},${FL + 40}) rotate(${80 * fall}) scale(0.42)">${figure({ ...KAUND, pose: { armF: 20 * (1 - fall), armB: -6, eyeOpen: 0.2 } })}</g>`;
  return g;
});
// ===== 24: old brahmin comes, reveals as Vishnu =====
sc(197.33, 207.92, (lt, a) => {
  let g = bgForest(lt);
  const rev = ease(prog(a, 201.52, 203.2));
  const ox = lerp(1000, 640, ease(prog(lt, 0, 2.2)));
  const kx = a < 199.4 ? 330 : lerp(330, 400, ease(prog(a, 199.4, 201)));
  g += fig(KAUND, kx - 60 * 0, FL + 40, 0.42, false, { armF: a < 199.4 ? 30 : 8, armB: -6, headTilt: a < 199.4 ? 20 : 0, legSwing: walk(lt, a > 199.4 && a < 205), eyeOpen: blink(lt) });
  g += `<g opacity="${1 - rev}">${fig(OLD, ox + 40 * 0, FL + 40, 0.44, true, { armF: -50, armB: -6, legSwing: walk(lt, lt < 2.2, 1), eyeOpen: blink(lt + 0.3) })}</g>`;
  g += glow(ox, 270, 220 * rev, rev) + `<g opacity="${rev}">${fig(VISHNU, ox, FL + 40, 0.5, true, { armF: -60, armB: -20, eyeOpen: 1 })}</g>`;
  if (a > 202.8) g += at(a, 202.8, ox, 90, chip(0, 0, 'स्वयं भगवान विष्णु', MC.blue, 26));
  return g;
});
// ===== 25: divine realm; darshan; tears; apology =====
sc(207.92, 214.43, (lt, a) => {
  let g = bgNight(lt, 'nightg') + `<rect width="${W}" height="${H}" fill="url(#dotsY)" opacity=".06"/>`;
  g += cloud(160, 380, 1.3, '#e8dff5') + cloud(800, 400, 1.2, '#e8dff5') + cloud(480, 470, 1.6, '#f3ecfb');
  const k = ease(prog(a, 209.0, 210.4));
  g += shesha(660, FL + 20, 0.9, lt) + glow(660, 220, 220 * k, 0.8 * k);
  g += `<g opacity="${k}">${fig(VISHNU, 660, FL - 40, 0.4, false, { armF: -70, armB: -20, eyeOpen: 1 })}</g>`;
  g += fig(KAUND, 250, FL + 30, 0.46, false, { armF: a > 213 ? -100 : 8, armB: a > 213 ? -100 : -6, headTilt: a > 213 ? 22 : 0, eyeOpen: a > 210.6 ? 0.2 : 1 });
  if (a > 210.61) for (let i = 0; i < 4; i++) { const y = ((lt - 2.7 + i * 0.4) * 80) % 90; g += `<ellipse cx="${262 + i % 2 * 10}" cy="${190 + y}" rx="5" ry="8" fill="#9cc3ea" ${S(1.5)} opacity="${1 - y / 90}"/>`; }
  g += at(a, 208.4, 480, 70, chip(0, 0, 'दिव्य लोक', MC.yellow, 26));
  return g;
});
// ===== 26: fourteen years of vrat =====
sc(214.43, 222.46, (lt, a) => {
  let g = bgPlain('#f7e2b0') + glow(740, 240, 200, 0.5);
  g += fig(VISHNU, 740, FL + 40, 0.5, true, { armF: -70 + sway(lt, 6, 3), armB: -20, eyeOpen: blink(lt) });
  g += fig(KAUND, 250, FL + 40, 0.46, false, { armF: -100, armB: -100, headTilt: 10, eyeOpen: blink(lt + 0.5) });
  const n = Math.min(14, Math.floor(prog(a, 214.8, 220.5) * 14));
  g += at(a, 214.6, 480, 50, badge(0, 0, '१४', 'साल का व्रत', MC.red, 0.55));
  for (let i = 0; i < 14; i++) if (i < n) g += `<circle cx="${160 + i * 46}" cy="165" r="12" fill="${MC.yellow}" ${S(2.5)}/>`;
  if (a > 217.8) g += at(a, 217.8, 480, 280, thread(0, 0, 1, 14));
  if (a > 219.8) g += petals(lt, 21, 20) + at(a, 219.9, 480, 360, chip(0, 0, 'कष्ट कटे', MC.green, 28));
  return g;
});
// ===== 27: two versions; who is Anant? =====
sc(222.46, 234.78, (lt, a) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += `<line x1="480" y1="40" x2="480" y2="${H - 40}" stroke="${INK}" stroke-width="5" stroke-dasharray="14 10"/>`;
  g += at(a, 222.7, 480, 55, chip(0, 0, 'कथा के दो रूप', MC.maroon, 28));
  g += at(a, 225.5, 480, 125, badge(0, 0, '१', 'पहला सवाल', MC.red, 0.5));
  g += at(a, 227.06, 480, 290, qmark(0, 0, 1.5));
  if (a > 229.09) { g += glow(240, 280, 150, 0.6) + fig(VISHNU, 240, FL + 40, 0.5, false, { armF: -70, armB: -20, eyeOpen: blink(lt) }) + at(a, 229.4, 240, 160, chip(0, 0, 'विष्णु का रूप', MC.blue, 24)); }
  if (a > 232.84) g += at(a, 232.9, 720, 250, infinity(0, 0, 1.3));
  if (a > 233.0) g += at(a, 233.0, 720, 350, chip(0, 0, 'जिसका अंत नहीं', MC.saffron, 24));
  return g;
});
// ===== 28: Shesha =====
sc(234.78, 246.96, (lt, a) => {
  let g = bgWater(lt);
  g += `<g transform="translate(0,${6 * Math.sin(lt * 1.5)})">${shesha(480, 420, 1.3, lt, -110)}</g>`;
  const v = prog(a, 237.6, 238.6);
  g += fade(v, `<g transform="translate(0,${6 * Math.sin(lt * 1.5)})"><g transform="translate(660,330) rotate(-90) scale(.4)">${figure({ ...VISHNU, pose: { armF: 8, armB: -6, eyeOpen: 0.3 } })}</g></g>`.replace('rotate(-82) scale(.34)', 'rotate(-90) scale(.3)'));
  g += at(a, 234.9, 200, 80, chip(0, 0, 'अनंत = शेषनाग', MC.green, 26));
  g += at(a, 240.7, 220, 200, `<g>${fig(VISHNU, 0, 90, 0.2, false, { armF: -70, armB: -20 })}</g>`) + at(a, 241.0, 220, 150, chip(0, 0, 'कहीं विष्णु', MC.blue, 20));
  g += at(a, 243.3, 800, 150, chip(0, 0, 'कहीं शेषनाग भी', MC.green, 20));
  return g;
});
// ===== 29: why Ganesha's visarjan this day? =====
sc(246.96, 253.56, (lt, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 280, 240, 0.5);
  g += ganesha(480, FL + 20, 1.3, lt, 1);
  g += at(a, 247.4, 480, 80, chip(0, 0, 'दूसरा सवाल', MC.red, 28)) + at(a, 248.2, 740, 200, qmark(0, 0, 1.6)) + at(a, 248.4, 230, 200, qmark(0, 0, 1.2));
  g += at(a, 249.2, 480, 492, chip(0, 0, 'इसी दिन विसर्जन क्यों?', MC.maroon, 24));
  if (a > 251.67) g += at(a, 251.7, 170, 380, chip(0, 0, 'लोक कथा', MC.green, 26));
  return g;
});
// ===== 30: Vyasa dictates, Ganesha writes =====
sc(253.56, 263.86, (lt, a) => {
  let g = bgForest(lt) + `<rect width="${W}" height="${H}" fill="#ffd59a" opacity=".12"/>`;
  g += seated(VYASA, 250, FL - 40, 0.46, false, { armF: -60 + sway(lt, 10, 4), armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron);
  g += at(a, 254.0, 250, 110, chip(0, 0, 'महर्षि वेदव्यास', MC.saffron, 22));
  g += ganesha(700, FL + 5, 1.1, lt) + `<g transform="translate(610,${FL - 70}) rotate(${10 * Math.sin(lt * 9)})"><rect x="-40" y="0" width="80" height="12" fill="${MC.cream}" ${S(3)}/><path d="M0,-8 l30,-30" stroke="${INK}" stroke-width="5"/></g>`;
  g += at(a, 255.0, 480, 150, book(0, 0, 0.7, 0.4)) + at(a, 255.8, 480, 230, chip(0, 0, 'महाभारत', MC.maroon, 26));
  const dn = Math.floor(prog(a, 253.8, 257.7) * 10);
  for (let i = 0; i < 10; i++) if (i < dn) g += `<circle cx="${250 + i * 30}" cy="${385}" r="10" fill="${MC.yellow}" ${S(2.5)}/>`;
  if (a > 260.39) { const h = prog(a, 260.4, 263); g += glow(700, 250, 110 * h, 0.6 * h) + `<rect width="${W}" height="${H}" fill="${MC.red}" opacity="${0.15 * h}"/>` + at(a, 260.8, 880, 130, chip(0, 0, 'ताप', MC.red, 26)); }
  return g;
});
// ===== 31: Ganesha enters the water, cools =====
sc(263.86, 273.91, (lt, a) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#c9a25e" opacity="0"/>`;
  const k = ease(prog(a, 264.4, 268.5));
  g += fade(1 - k, `<rect x="300" y="390" width="360" height="16" rx="6" fill="#7a3310" ${S(3)}/>`);
  g += `<g transform="translate(0,${lerp(0, 120, k)})">${ganesha(480, 392, 0.95, lt)}</g>`;
  g += `<rect x="0" y="405" width="${W}" height="${H}" fill="#2f6fb5" opacity=".85"/>`;
  for (let i = 0; i < 6; i++) g += `<path d="M${-40 + ((i * 190 + lt * 25) % 1040)},${420 + (i % 3) * 30} q30,-10 60,0 t60,0" fill="none" stroke="#cfe6fa" stroke-width="3"/>`;
  g += fade(1 - k, glow(480, 250, 160, 0.6)) + fade(k, `<g>${[0, 1, 2].map((i) => `<circle cx="${400 + i * 80}" cy="${330 - ((lt * 40 + i * 30) % 90)}" r="${8 + i * 2}" fill="#cfe6fa" ${S(2)} opacity=".8"/>`).join('')}</g>`);
  g += at(a, 268.01, 150, 90, badge(0, 0, '१०', 'वाँ दिन', MC.blue, 0.55));
  g += at(a, 270.9, 800, 150, chip(0, 0, 'कुछ लोगों की मान्यता', MC.green, 22));
  return g;
});
// ===== 32: history: public festival, 1893 Pune =====
sc(273.91, 287.98, (lt, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + pandal(480, FL + 10, 0.9);
  g += glow(480, 330, 100, 0.4) + ganesha(480, FL - 10, 0.6, lt);
  g += at(a, 274.2, 150, 80, chip(0, 0, 'इतिहास', MC.maroon, 28));
  const j = ease(prog(a, 282.8, 286.8));
  const px = [90, 180, 270, 700, 790, 880, 140, 830];
  px.forEach((x, i) => { const tx = lerp(x < 480 ? -60 - i * 20 : 1020 + i * 20, x, ease(prog(a, 278.6 + (i % 4) * 0.5, 282 + (i % 4) * 0.5))); g += fig(i % 2 ? MAN : WOMAN, tx, FL + 50 + (i % 3) * 16, 0.28, x > 480, { armF: 8, armB: -6, legSwing: walk(lt, a < 282.5, i) }); });
  g += at(a, 282.0, 480, 65, chip(0, 0, 'सार्वजनिक उत्सव', MC.red, 28));
  if (a > 283.0) g += at(a, 283.0, 820, 110, badge(0, 0, '१८९३', 'पुणे', MC.maroon, 0.45));
  return g;
});
// ===== 33: procession with dhol-tasha =====
sc(287.98, 298.13, (lt, a) => {
  let g = bgPlain('#fbe9c2', '#c9a25e') + `<rect x="0" y="40" width="${W}" height="60" fill="url(#tri)" opacity=".6"/>`;
  g += at(a, 288.4, 160, 130, chip(0, 0, 'मुंबई', MC.red, 26)) + at(a, 290.5, 350, 130, chip(0, 0, 'पुणे', MC.blue, 26));
  for (let i = 0; i < 4; i++) { const x = 150 + i * 190; g += fig(i % 2 ? MAN : { ...MAN, uttariya: MC.red }, x, FL + 40 + (i % 2) * 14, 0.4, false, { armF: -40 + 25 * Math.sin(lt * 12 + i), armB: -30 - 25 * Math.sin(lt * 12 + i), eyeOpen: blink(lt + i) }) + dhol(x + 50, FL - 100 + (i % 2) * 14, 0.5, lt, i); }
  g += `<g opacity=".8">${[0, 1, 2].map((i) => `<circle cx="${480 + (i - 1) * 100}" cy="200" r="${24 + ((lt * 60 + i * 20) % 50)}" fill="none" stroke="${MC.saffron}" stroke-width="3" opacity="${1 - ((lt * 60 + i * 20) % 50) / 50}"/>`).join('')}</g>`;
  g += at(a, 292.85, 620, 130, chip(0, 0, 'ढोल-ताशे', MC.maroon, 28));
  if (a > 296.26) g += at(a, 296.3, 480, 495, chip(0, 0, 'घंटों जुलूस', MC.saffron, 24));
  return g;
});
// ===== 34: night to morning; gulal; idol to sea =====
sc(298.13, 307.54, (lt, a) => {
  const mo = prog(a, 298.5, 300.28);
  let g = `<rect width="${W}" height="${H}" fill="url(#nightg)"/>` + fade(mo, `<rect width="${W}" height="${H}" fill="url(#warg)"/>`) + sunFace(lerp(100, 160, mo), lerp(380, 110, mo), 44);
  g += `<rect x="0" y="330" width="${W}" height="${H}" fill="#2f6fb5"/>`;
  g += `<g opacity="${1 - mo}">${moon(800, 100, 40, 0.3)}</g>`;
  if (a > 300.83) g += gulal(lt, 8, 50);
  const x = lerp(1100, 470, ease(prog(lt, 1.8, 7)));
  g += `<g transform="translate(${x},0)">${cart(0, FL + 10, 1, lt * 60)}${ganesha(0, FL - 40, 0.9, lt)}</g>`;
  [0, 1, 2, 3, 4].forEach((i) => { g += fig(i % 2 ? WOMAN : MAN, x - 220 + i * 80 - 0 * i, FL + 76, 0.2, false, { armF: -100, armB: -100, legSwing: walk(lt, lt < 7, i) }); });
  g += at(a, 302.06, 790, 80, chip(0, 0, 'हज़ारों लोग', MC.red, 26));
  g += at(a, 304.6, 790, 140, chip(0, 0, 'समंदर या नदी तक', MC.blue, 22));
  return g;
});
// ===== 35: slogan =====
sc(307.54, 315.6, (lt, a) => {
  let g = bgPlain('#ffd59a', MC.saffron) + glow(480, 300, 260, 0.6) + gulal(lt, 4, 30);
  g += ganesha(480, FL + 20, 1.0, lt, 1);
  g += fig(MAN, 150, FL + 40, 0.42, false, { armF: -150 + 20 * Math.sin(lt * 8), armB: -100, eyeOpen: blink(lt) }) + fig(WOMAN, 810, FL + 40, 0.42, true, { armF: -150 + 20 * Math.sin(lt * 8 + 1), armB: -100 });
  g += at(a, 307.7, 480, 80, T(0, 0, 'गणपति बप्पा मोरया', 50, MC.red));
  g += at(a, 311.2, 480, 492, chip(0, 0, 'पुढच्या वर्षी लवकर या', MC.maroon, 26));
  g += at(a, 313.6, 480, 140, chip(0, 0, 'अगले साल जल्दी आना', MC.blue, 24));
  return g;
});
// ===== 36: wet eyes and a smile =====
sc(315.6, 321.62, (lt, a) => {
  let g = bgPlain('#fbe9c2') + glow(480, 250, 280, 0.5);
  g += fig(WOMAN, 330, FL + 60, 0.62, false, { armF: -90, armB: -90, headTilt: -6, eyeOpen: blink(lt) });
  g += fig(MAN, 640, FL + 60, 0.62, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  for (let i = 0; i < 3; i++) { const y = ((lt - 0.8 + i * 0.5) * 60) % 70; if (lt > 0.8) g += `<ellipse cx="${348 + i * 3}" cy="${160 + y}" rx="5" ry="8" fill="#9cc3ea" ${S(1.5)} opacity="${1 - y / 70}"/>`; }
  g += at(a, 317.0, 480, 80, `<g>${lotus(0, 40, 0.6)}</g>`) + at(a, 318.17, 480, 440, `<g><path d="M-44,0 Q0,34 44,0" fill="none" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/></g>`);
  g += petals(lt, 13, 16);
  return g;
});
// ===== 37: Anant sutra 14 knots =====
sc(321.62, 326.68, (lt, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 260, 260, 0.5);
  g += at(a, 321.8, 480, 250, thread(0, 0, 2.2, 14));
  g += at(a, 323.4, 480, 400, chip(0, 0, 'अनंत सूत्र', MC.red, 36));
  g += at(a, 324.8, 190, 120, chip(0, 0, 'उत्तर व मध्य भारत', MC.green, 22));
  g += diya(120, FL + 20, 0.8, lt) + diya(840, FL + 20, 0.8, lt + 1);
  return g;
});
// ===== 38: men right arm, women left arm =====
sc(326.68, 335.31, (lt, a) => {
  let g = bgPlain('#f7e2b0');
  g += fig(MAN, 250, FL + 40, 0.56, false, { armF: lerp(8, -40, ease(prog(a, 327.2, 328.4))), armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 700, FL + 40, 0.56, true, { armF: 8, armB: lerp(-6, -40, ease(prog(a, 330.2, 331.2))), eyeOpen: blink(lt + 1) });
  g += at(a, 327.0, 250, 90, chip(0, 0, 'पुरुष — दाहिनी बाँह', MC.blue, 22)) + at(a, 330.0, 700, 90, chip(0, 0, 'स्त्रियाँ — बाईं बाँह', MC.red, 22));
  g += at(a, 328.5, 330, 270, `<g>${thread(0, 0, 0.35, 14)}</g>`) + at(a, 331.6, 620, 270, `<g>${thread(0, 0, 0.35, 14)}</g>`);
  g += at(a, 331.87, 480, 200, chip(0, 0, '१४ गाँठें', MC.saffron, 24));
  return g;
});
// ===== 39: the katha is heard =====
sc(335.31, 343.52, (lt, a) => {
  let g = bgPlain('#fbe9c2') + diya(480, FL + 30, 1.0, lt);
  const ppl = [MAN, WOMAN, { ...MAN, uttariya: MC.red }, QUEEN];
  ppl.forEach((p, i) => { g += seated(p, 140 + i * 90 + (i > 1 ? 560 - 180 : 0), FL - 20, 0.3, i > 1, { armF: -100, armB: -100, headTilt: 6, eyeOpen: blink(lt + i) }, {}, MC.saffron); });
  g += seated(SUMANT, 480, FL - 40, 0.36, false, { armF: -60 + sway(lt, 8, 3), armB: -6 }, {}, MC.red);
  g += at(a, 335.6, 480, 90, chip(0, 0, 'अनंत की कथा', MC.maroon, 28));
  if (a > 338.42) g += at(a, 338.5, 480, 210, thought(0, 0, `<g transform="translate(0,20)">${fig(KAUND, 0, 40, 0.18, false, { armF: -100, armB: -100 })}</g>${at(a, 340, -60, -50, badge(0, 0, '१४', 'साल', MC.red, 0.3))}`, 80));
  return g;
});
// ===== 40: clay idol dissolves in water; clean river =====
sc(343.52, 353.72, (lt, a) => {
  let g = bgWater(lt);
  if (a < 346.5) g += at(a, 343.7, 480, 90, chip(0, 0, 'आज बहुत लोग अपना रहे हैं', MC.green, 24));
  const d = prog(a, 348.71, 352);
  g += `<g opacity="${1 - 0.9 * d}" transform="translate(0,${40 * d})">${ganesha(480, 410, 0.9 * (1 - 0.3 * d), lt, 0, false)}</g>`;
  g += `<rect x="0" y="330" width="${W}" height="${H}" fill="#2f6fb5" opacity=".6"/>`;
  g += at(a, 346.78, 480, 90, chip(0, 0, 'मिट्टी की मूर्ति', MC.maroon, 34));
  if (a > 348.71) for (let i = 0; i < 10; i++) g += `<circle cx="${440 + i * 12 + 25 * Math.sin(lt * 2 + i)}" cy="${390 + i * 7 + 10 * d * i}" r="${5 + (i % 3) * 2}" fill="#b97a4a" opacity="${0.8 * (1 - d * 0.5)}"/>`;
  if (a > 351.25) g += at(a, 351.3, 150, 380, `<g>${fish(0, 0, 0.5, 0, MC.saffron)}</g>`) + at(a, 351.5, 810, 400, `<g>${fish(0, 0, 0.5, 180, MC.blue)}</g>`) + at(a, 351.6, 200, 160, chip(0, 0, 'साफ़ नदी-तालाब', MC.blue, 24));
  return g;
});
// ===== 41: bucket immersion at home; soil to plants =====
sc(353.72, 364.41, (lt, a) => {
  let g = bgPlain('#fbe9c2', '#c9a25e') + `<rect x="0" y="40" width="${W}" height="30" fill="url(#tri)" opacity=".6"/>`;
  const d = prog(a, 354.5, 358);
  g += `<g transform="translate(300,${FL - 20})"><g opacity="${1 - d * 0.9}"><g transform="translate(0,${d * 60})">${ganesha(0, -40, 0.55, lt, 0, false)}</g></g><path d="M-70,-90 L-60,0 L60,0 L70,-90Z" fill="#8aa2b8" ${S(4)}/><ellipse cx="0" cy="-90" rx="70" ry="14" fill="#2f6fb5" ${S(3)}/></g>`;
  g += fig(WOMAN, 130, FL + 40, 0.4, false, { armF: -50, armB: -40, eyeOpen: blink(lt) });
  g += at(a, 353.9, 300, 110, chip(0, 0, 'घर की बाल्टी', MC.blue, 26));
  if (a > 356.98) {
    const k = ease(prog(a, 357.0, 360));
    g += at(a, 357.0, 680, 130, chip(0, 0, 'मिट्टी पौधों में', MC.green, 26));
    for (let i = 0; i < 3; i++) g += `<g transform="translate(${600 + i * 110},${FL + 20})"><path d="M-34,-50 L-26,0 L26,0 L34,-50Z" fill="#b3541e" ${S(3)}/><path d="M0,-50 Q-4,${-90 - 40 * k} ${-4},${-100 - 40 * k}" fill="none" stroke="${MC.green}" stroke-width="5"/><ellipse cx="-16" cy="${-90 - 40 * k}" rx="${14 * k + 2}" ry="${8 * k + 1}" fill="${MC.leaf}" ${S(2)}/><ellipse cx="16" cy="${-100 - 40 * k}" rx="${14 * k + 2}" ry="${8 * k + 1}" fill="${MC.leaf}" ${S(2)}/></g>`;
    g += `<g transform="translate(${lerp(420, 640, k)},${FL - 70 - 50 * Math.sin(Math.PI * k)})"><circle r="10" fill="#b97a4a" ${S(2)}/></g>`;
  }
  return g;
});
// ===== 42: farewell, with a promise =====
sc(364.41, 374.3, (lt, a) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 140, 56 + 3 * Math.sin(lt * 2));
  g += ganesha(300, FL + 20, 1.3, lt, 1);
  g += at(a, 365.2, 700, 250, `<g>${calendar(0, 0, 1, '१', 'अगले साल')}</g>`);
  g += at(a, 367.5, 700, 410, chip(0, 0, 'हर विदाई में वादा', MC.red, 28));
  if (a > 370.28) g += petals(lt, 6, 24) + at(a, 372.4, 480, 80, chip(0, 0, 'फिर आएँगे बप्पा', MC.maroon, 28));
  return g;
});
// ===== 43: next: Karna, gold plate =====
sc(374.3, 385.99, (lt, a) => {
  let g = bgNight(lt, 'nightg') + cloud(160, 380, 1.2, '#e8dff5') + cloud(820, 400, 1.3, '#e8dff5');
  g += at(a, 374.6, 480, 70, chip(0, 0, 'विदा हुए अपनों की कहानी', MC.yellow, 26));
  [150, 250].forEach((x, i) => { g += fade(prog(a, 375.2 + i * 0.4, 376 + i * 0.4) * 0.6, fig(SHADE, x, FL + 40, 0.36, false, { armF: 8, armB: -6 })); });
  g += at(a, 378.0, 480, FL - 20, `<g><ellipse cx="0" cy="0" rx="130" ry="30" fill="${MC.yellow}" ${S(5)}/><ellipse cx="0" cy="-8" rx="100" ry="18" fill="#ffe27a"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-70 + i * 28},-8 l8,-22 l8,22Z" fill="${MC.yellow}" ${S(2)}/>`).join('') + `</g>`);
  g += seated(KARNA, 480, FL - 100, 0.4, false, { armF: 8, armB: -6, headTilt: 10, eyeOpen: blink(lt) }, {}, MC.red);
  g += fade(prog(a, 380.94, 381.6), glow(480, FL - 40, 80, 0.8));
  g += [0, 1, 2].map((i) => fade(prog(a, 382.3 + i * 0.3, 382.8 + i * 0.3), fig(SHADE, 740 + i * 70, FL + 40, 0.3, true, { armF: 8, armB: -6 }))).join('');
  return g;
});
// ===== 44: Karna returns to earth; Pitru Paksha =====
sc(385.99, 395.9, (lt, a) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  const k = ease(prog(a, 386.0, 389));
  g += fig(KARNA, lerp(180, 360, k), FL + 40, 0.5, false, { armF: a > 389 ? -40 : 8, armB: -6, legSwing: walk(lt, k < 1), eyeOpen: blink(lt) });
  [560, 660, 760, 860].forEach((x, i) => { g += fade(prog(a, 390.4 + i * 0.3, 391 + i * 0.3) * 0.7, fig(SHADE, x, FL + 40, 0.34, true, { armF: 8, armB: -6 })); });
  g += at(a, 391.6, 710, FL - 30, `<g><ellipse rx="70" ry="16" fill="${MC.cream}" ${S(3)}/>` + [0, 1, 2].map((i) => `<circle cx="${-30 + i * 30}" cy="-12" r="14" fill="${MC.white}" ${S(2)}/>`).join('') + `</g>`);
  if (a > 390.36) g += at(a, 390.5, 480, 90, chip(0, 0, 'पितृ पक्ष', MC.maroon, 40)) + at(a, 394.07, 480, 170, chip(0, 0, 'अगले वीडियो में', MC.red, 26));
  return g;
});
// ===== 45: comment question + greeting =====
sc(395.9, 405.4, (lt, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  if (a < 401.48) {
    g += seated(MAN, 260, FL - 20, 0.4, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + ganesha(700, FL + 10, 0.8, lt, 0);
    g += at(a, 396.3, 480, 120, bubble(0, 0, 'आपके घर विदाई कैसे होती है?', 520, 28));
    g += at(a, 399.7, 480, 240, chip(0, 0, 'कमेंट में लिखिए', MC.green, 28));
  } else {
    g += ganesha(480, FL + 20, 1.4, lt, 1) + at(a, 401.6, 480, 70, T(0, 0, 'गणपति बप्पा मोरया', 54, MC.red)) + petals(lt, 7, 30);
  }
  return g;
});

export const SCENES = SC.map(([s, e, C]) => ({ s, e, C }));
