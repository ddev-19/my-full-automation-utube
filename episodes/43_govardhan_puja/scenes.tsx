// @ts-nocheck
// Govardhan Puja — episode scenes. Times inside each scene are local (lt = seconds since scene start).
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import { plough } from './mb2';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, fish, bird, tree, prog, ease, lerp, clamp, cloud, fire, moon, temple, horse, chip, pop, xdefs, rnd, blink, sway, lotus,
  KRISH, MUNI, WOMAN, MAN, book, frame, bgPlain, bgNight, bgForest, diya, lying,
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
const P = prog;

// ---- cast (Madhubani figure options only) ----
const NANDA = { skin: '#d9915a', beard: true, dhoti: MC.white, uttariya: MC.saffron };
const INDRA = { skin: '#e6b07c', crown: 'king', dhoti: MC.blue, uttariya: MC.maroon };
const BALI = { skin: '#c98a5a', crown: 'king', beard: true, dhoti: MC.blue, uttariya: MC.yellow };
const YAMRAJ = { skin: '#4a4a66', crown: 'king', dhoti: MC.maroon, uttariya: INK };
const GWALA = [MAN, { ...MAN, skin: '#c98a5a', uttariya: MC.red }, { ...MAN, skin: '#e2a46e', uttariya: MC.yellow }, { ...MAN, skin: '#eab88a', uttariya: MC.blue }];
const VIL = [MAN, WOMAN, { ...MAN, skin: '#c98a5a', beard: true, uttariya: MC.red }, { ...WOMAN, skin: '#eab88a' }, { ...MAN, skin: '#f0c28e', uttariya: MC.yellow }, { ...WOMAN, skin: '#c98a5a' }];
const vajra = `<g transform="translate(9,-185)"><path d="M-8,0 L8,40 L-6,40 L10,90" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round"/><path d="M-8,0 L8,40 L-6,40 L10,90" fill="none" stroke="${MC.yellow}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const flute = `<g transform="translate(9,-185) rotate(90)"><rect x="-5" y="-50" width="10" height="110" rx="5" fill="${MC.yellow}" ${S(3)}/><circle cy="-20" r="2.5" fill="${INK}"/><circle cy="0" r="2.5" fill="${INK}"/><circle cy="20" r="2.5" fill="${INK}"/></g>`;
const lathi = `<g transform="translate(9,-185)"><line x1="0" y1="-40" x2="0" y2="340" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><line x1="0" y1="-40" x2="0" y2="340" stroke="${MC.maroon}" stroke-width="7" stroke-linecap="round"/></g>`;
const danda = `<g transform="translate(9,-185)"><line x1="0" y1="-20" x2="0" y2="160" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><circle cy="170" r="24" fill="${MC.maroon}" ${S(4)}/></g>`;
const thaliItem = `<g transform="translate(26,-200)"><ellipse rx="44" ry="10" fill="${MC.yellow}" ${S(4)}/><path d="M-10,-4 L0,-36 L10,-4Z" fill="${MC.red}" ${S(2)}/><circle cy="-40" r="14" fill="url(#fireg)"/></g>`;

// ---- props ----
const cow = (x: number, y: number, s = 1, t = 0, flip = false, o: any = {}) => {
  const c = o.col || '#fff8ec', dy = o.sit ? 26 : 0;
  const hd = o.graze ? 26 * (0.5 + 0.5 * Math.sin(t * 1.5 + x)) : 4 * Math.sin(t * 2 + x);
  let g = `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">`;
  if (!o.sit) g += [-40, -22, 24, 42].map((lx) => `<rect x="${lx - 7}" y="-50" width="14" height="50" fill="${c}" ${S(3)}/><rect x="${lx - 8}" y="-9" width="16" height="9" fill="${INK}"/>`).join('');
  g += `<path d="M-58,${-62 + dy} C-104,${-70 + dy} -106,${-22 + dy} -94,${-4 + dy}" fill="none" ${S(5)}/><circle cx="-94" cy="${-2 + dy}" r="8" fill="${INK}"/>`;
  g += `<ellipse cx="0" cy="${-62 + dy}" rx="62" ry="34" fill="${c}" ${S(4)}/>`;
  g += `<ellipse cx="-20" cy="${-70 + dy}" rx="14" ry="10" fill="${o.spot || '#b3541e'}"/><ellipse cx="22" cy="${-52 + dy}" rx="12" ry="9" fill="${o.spot || '#b3541e'}"/>`;
  if (o.paint) g += `<path d="M-40,${-80 + dy} Q0,${-100 + dy} 40,${-80 + dy}" fill="none" stroke="${MC.red}" stroke-width="8"/><path d="M-30,${-50 + dy} Q0,${-36 + dy} 30,${-50 + dy}" fill="none" stroke="${MC.blue}" stroke-width="7"/>`;
  g += `<g transform="translate(52,${-78 + dy}) rotate(${hd})"><path d="M2,-14 Q-8,-42 10,-46" fill="none" ${S(5)}/><ellipse cx="-4" cy="-4" rx="13" ry="7" fill="${c}" ${S(3)} transform="rotate(-30)"/><ellipse cx="22" cy="6" rx="28" ry="20" fill="${c}" ${S(4)}/><ellipse cx="46" cy="14" rx="13" ry="10" fill="${MC.pink}" ${S(3)}/><circle cx="28" cy="0" r="4.5" fill="${INK}"/></g>`;
  g += `<circle cx="56" cy="${-48 + dy}" r="8" fill="${MC.yellow}" ${S(3)}/>`;
  if (o.garland) g += `<path d="M34,${-62 + dy} Q56,${-30 + dy} 66,${-64 + dy}" fill="none" stroke="${MC.pink}" stroke-width="9" stroke-dasharray="2 8" stroke-linecap="round"/>`;
  return g + `</g>`;
};
const hill = (cx: number, base: number, w: number, h: number, lt = 0, col = '#5aa64f', trees = true) => {
  const x0 = cx - w / 2, x1 = cx + w / 2;
  let g = `<path d="M${x0},${base} C${x0 + w * 0.12},${base - h * 0.9} ${cx - w * 0.22},${base - h} ${cx},${base - h} C${cx + w * 0.22},${base - h} ${x1 - w * 0.12},${base - h * 0.9} ${x1},${base} Q${cx},${base - 18} ${x0},${base}Z" fill="${col}" ${S(5)}/>`;
  g += `<path d="M${x0 + w * 0.1},${base - h * 0.3} Q${cx},${base - h * 0.5} ${x1 - w * 0.1},${base - h * 0.3}" fill="none" stroke="${MC.maroon}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  g += `<path d="M${x0 + w * 0.2},${base - h * 0.58} Q${cx},${base - h * 0.78} ${x1 - w * 0.2},${base - h * 0.58}" fill="none" stroke="${MC.maroon}" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"/>`;
  if (trees) [[0.22, 0.34], [0.38, 0.6], [0.66, 0.6], [0.8, 0.34]].forEach(([k, hh], i) => { g += tree(x0 + w * k, base - h * hh * 0.85, 0.15 * Math.min(1.3, w / 260)); });
  g += `<path d="M${cx + w * 0.02},${base - h * 0.9} Q${cx - w * 0.02},${base - h * 0.55} ${cx + w * 0.08},${base - h * 0.3} T${cx + w * 0.06},${base - 12}" fill="none" stroke="#9cc3ea" stroke-width="6" stroke-linecap="round" stroke-dasharray="14 6" stroke-dashoffset="${-lt * 20}"/>`;
  return g;
};
const rain = (lt: number, n = 70, seed = 4, col = '#b8d6f2') => {
  const r = rnd(seed); let g = '';
  for (let i = 0; i < n; i++) { const x0 = r() * 1100 - 100, sp = 520 + r() * 260, ph = r() * 600; const y = ((lt * sp + ph) % 560) - 20; const x = x0 - y * 0.22; g += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 7).toFixed(0)}" y2="${(y + 26).toFixed(0)}" stroke="${col}" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`; }
  return g;
};
const bolt = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L-40,90 L-6,84 L-46,190 L40,70 L4,76 L34,0Z" fill="#fff6a8" ${S(4)}/></g>`;
const flash = (lt: number, ts: number[]) => { let o = 0; ts.forEach((t) => { const k = lt - t; if (k > 0 && k < 0.35) o = Math.max(o, 1 - k / 0.35); }); return o ? `<rect width="${W}" height="${H}" fill="#fffbe0" opacity="${(o * 0.55).toFixed(2)}"/>` : ''; };
const stormBg = (lt: number) => `<rect width="${W}" height="${H}" fill="url(#stormg)"/>` + [[120, 70, 1.5], [420, 50, 1.8], [760, 80, 1.6], [960, 40, 1.4]].map(([x, y, s], i) => cloud(((x + lt * 14 * (i % 2 ? 1 : -1) + 1200) % 1200) - 120, y, s, '#3a3058')).join('');
const ground = (col = '#c9a25e') => `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="${col}"/>`;
const pot = (x: number, y: number, s = 1, col = MC.white) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-28,0 C-44,-22 -38,-46 -16,-54 L16,-54 C38,-46 44,-22 28,0Z" fill="${MC.saffron}" ${S(4)}/><ellipse cy="-54" rx="17" ry="6" fill="${col}" ${S(3)}/><path d="M-34,-20 Q0,-8 34,-20" fill="none" stroke="${MC.red}" stroke-width="5"/><circle cx="-14" cy="-36" r="3" fill="${INK}"/><circle cx="14" cy="-36" r="3" fill="${INK}"/></g>`;
const hut = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-110" width="160" height="110" fill="#d9a56a" ${S(4)}/><path d="M-104,-108 L0,-190 L104,-108Z" fill="#8a5a2a" ${S(4)}/><path d="M-30,0 L-30,-70 Q0,-96 30,-70 L30,0Z" fill="#6b3a1a" ${S(3)}/><path d="M-70,-90 h30 M40,-90 h30" stroke="${MC.red}" stroke-width="5"/></g>`;
const heart = (x: number, y: number, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,30 C-60,-6 -44,-54 0,-28 C44,-54 60,-6 0,30Z" fill="${col}" ${S(4)}/></g>`;
const umbrella = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,0 Q0,-90 70,0 Q35,-14 0,0 Q-35,-14 -70,0Z" fill="${MC.red}" ${S(4)}/><line x1="0" y1="0" x2="0" y2="80" ${S(5)}/><path d="M0,80 q0,14 -14,14" fill="none" ${S(5)}/></g>`;
const wheat = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 L0,-90" ${S(5)}/>` + [0, 1, 2, 3, 4].map((i) => `<ellipse cx="${i % 2 ? 12 : -12}" cy="${-40 - i * 13}" rx="7" ry="13" fill="${MC.yellow}" ${S(3)} transform="rotate(${i % 2 ? 28 : -28} ${i % 2 ? 12 : -12} ${-40 - i * 13})"/>`).join('') + `</g>`;
const drop = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-50 C30,-10 34,10 0,24 C-34,10 -30,-10 0,-50Z" fill="#7fb6ea" ${S(4)}/></g>`;
const mound = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-140,0 C-120,-60 -60,-100 0,-100 C60,-100 120,-60 140,0 Q0,20 -140,0Z" fill="#8a5a3a" ${S(5)}/><path d="M-80,-30 Q0,-60 80,-30" fill="none" stroke="#5a3a22" stroke-width="5" stroke-dasharray="3 8" stroke-linecap="round"/></g>`;
const mini = (x: number, y: number, s = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="36" fill="${MC.blue}" opacity=".55"/><circle cx="0" cy="0" r="10" fill="#3b7fc4" ${S(2)}/></g>`;
const annakut = (x: number, y: number, s: number, lt: number, t0: number) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`; const cols = [MC.yellow, MC.red, MC.saffron, MC.white, MC.pink, MC.green];
  let k = 0; for (let r = 0; r < 6; r++) for (let i = 0; i < 6 - r; i++) { const show = lt > t0 + k * 0.07; k++; if (!show) continue; g += `<circle cx="${(i - (5 - r) / 2) * 36}" cy="${-r * 30 - 16}" r="17" fill="${cols[(i + r) % 6]}" ${S(3)}/>`; }
  return g + `</g>`;
};
const notes = (lt: number, x: number, y: number) => [0, 1, 2, 3].map((i) => { const p = ((lt * 0.6 + i * 0.25) % 1); return `<g transform="translate(${x + p * 120 + 14 * Math.sin(lt * 3 + i)},${y - p * 120})" opacity="${(1 - p).toFixed(2)}"><circle r="8" fill="${INK}"/><path d="M7,0 L7,-30 L20,-22" fill="none" stroke="${INK}" stroke-width="4"/></g>`; }).join('');
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${(lt * 90 + i * 40) % 360} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const river = (lt: number, y = 300, hgt = 90, col = '#4a86c8') => `<rect x="0" y="${y}" width="${W}" height="${hgt}" fill="${col}"/>` + [0, 1, 2].map((r) => Array.from({ length: 9 }, (_, i) => `<path d="M${((i * 130 + lt * 24 * (r + 1)) % 1100) - 80},${y + 20 + r * 28} q22,-10 44,0 t44,0" fill="none" stroke="#bfdcf4" stroke-width="3"/>`).join('')).join('');
const sweep = (lt: number, a: number, b: number) => ease(P(lt, a, b));

// Krishna + lifted hill (finger up). hy = hill lift offset (0 = held; positive = lowered toward ground)
const lifted = (lt: number, o: any = {}) => {
  const x = o.x ?? 480, hy = o.hy ?? 0, w = o.w ?? 360, h = o.h ?? 165;
  return fig(KRISH, x, 460, 0.4, false, { armF: o.arm ?? -172, armB: o.armB ?? -6, eyeOpen: blink(lt) }) + hill(x + 4, 207 + hy, w, h, lt);
};
const shelter = (x0 = 130, x1 = 830, y0 = 222) => `<path d="M${x0},${y0} L${x1},${y0} L${x1 + 30},${H} L${x0 - 30},${H}Z" fill="#f6e7c1" opacity=".5"/>`;
const crowd = (lt: number, xs: number[], y = 470, s = 0.3, off = 0) => xs.map((x, i) => fig(VIL[(i + off) % VIL.length], x, y + (i % 2) * 14, s, i % 2 === 0 ? false : true, { armF: 8, armB: -6, headTilt: 6 * Math.sin(lt * 1.2 + i), eyeOpen: blink(lt + i) })).join('');

// ================= SCENES =================
// 1 — seven days, seven nights (0–4.44)
const G1 = mk((lt) => {
  let g = stormBg(lt) + ground('#6b4a32');
  g += at(lt, 0.2, 250, 200, sunFace(0, 0, 54)) + at(lt, 0.3, 250, 300, chip(0, 0, '७ दिन', MC.saffron, 30));
  g += at(lt, 2.4, 710, 200, moon(0, 0, 54, 0.3)) + at(lt, 2.5, 710, 300, chip(0, 0, '७ रात', MC.blue, 30));
  return g + rain(lt, 70, 2) + flash(lt, [1.6]);
});
// 2 — rain like an ocean (4.44–9.56)
const G2 = mk((lt) => {
  let g = stormBg(lt) + rain(lt, 140, 5) + flash(lt, [1.0, 3.6]);
  if (lt > 0.8) g += bolt(300, 90, 1.2) .replace('<g', `<g opacity="${lt % 2.6 < 0.3 ? 1 : 0}"`);
  const wy = lerp(520, 360, ease(P(lt, 0, 4.8)));
  for (let r = 0; r < 3; r++) g += `<path d="M0,${wy + r * 24} ${Array.from({ length: 10 }, (_, i) => `Q${i * 100 + 50},${wy + r * 24 - 26 + 12 * Math.sin(lt * 3 + i + r)} ${(i + 1) * 100},${wy + r * 24}`).join(' ')} L${W},${H} L0,${H}Z" fill="${['#4a86c8', '#3b72b0', '#2f5f98'][r]}" ${S(3)}/>`;
  g += fish(200 + 40 * Math.sin(lt), 250 + 20 * Math.sin(lt * 2), 0.8, -10) + fish(760 - 40 * Math.sin(lt), 200, 0.6, 190, MC.saffron);
  return g;
});
// 3 — villagers under the hill, a small boy's finger (9.56–20.6)
const G3 = mk((lt) => {
  const down = ease(P(lt, 3.6, 5.6));
  let g = stormBg(lt) + ground('#6b4a32') + rain(lt, 90, 7);
  if (lt > 3.4) g += shelter(140, 820) + hill(484, 207 - 200 * (1 - down), 360, 165, lt);
  g += lt > 3.4 ? fig(KRISH, 480, 460, 0.4, false, { armF: lerp(8, -172, down), armB: -6, eyeOpen: blink(lt) }) : '';
  const xs = [170, 240, 320, 400, 570, 650, 730, 800];
  g += crowd(lt, xs, 465, 0.3);
  g += cow(225, 500, 0.5, lt) + cow(690, 500, 0.5, lt, true, { col: '#f0dcc0' });
  if (lt > 7.6) g += glow(484, 218, 40 + 10 * Math.sin(lt * 6), P(lt, 7.6, 8.4)) ;
  return g + flash(lt, [2.5]);
});
// 4 — title (20.6–27.27)
const G4 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 100, 46);
  g += fig(KRISH, 280, FL + 40, 0.45, false, { armF: -172, armB: -6, eyeOpen: blink(lt) }) + hill(284, FL + 40 - 0.45 * 632 + 4, 240, 100, lt);
  g += at(lt, 2.4, 690, 290, T(0, 0, 'गोवर्धन पूजा', 54, MC.red));
  for (let i = 0; i < 4; i++) g += at(lt, 3.0 + i * 0.2, 590 + i * 70, 400, `<g transform="scale(1.1)">${diya(0, 0, 0.9, lt + i)}</g>`);
  return g;
});
// 5 — Braj (27.27–40.93)
const G5 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/>` + sunFace(840, 90, 38) + river(lt, 300, 70) + ground('#c9a25e') + tree(60, 330, 0.5) + tree(900, 330, 0.5);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'ब्रज', MC.green, 28));
  [0, 1, 2].forEach((i) => { const x = lerp(-60 - i * 70, 200 + i * 140, ease(P(lt, 3.8 + i * 0.3, 7.5))); if (lt > 3.6) g += fig(GWALA[i], x, FL + 35, 0.4, false, { armF: i === 1 ? -90 : 8, armB: -6, legSwing: walk(lt, lt < 7.5, i), eyeOpen: blink(lt + i) }, i === 1 ? { handItem: flute } : {}); });
  [0, 1, 2, 3].forEach((i) => { g += cow(100 + i * 230, FL + 70 + (i % 2) * 20, 0.6, lt, i % 2 === 1, { graze: true }); });
  if (lt > 8.0) g += glow(480, 420, 200 + 20 * Math.sin(lt * 3), 0.35 * P(lt, 8, 9));
  [[10.1, 210, MC.white], [10.7, 480, MC.white], [11.3, 750, MC.yellow]].forEach(([t0, x, c]) => { g += at(lt, t0, x, 200, pot(0, 0, 1.2, c)); });
  return g;
});
// 6 — Govardhan, green hill (40.93–49.47)
const G6 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/>` + sunFace(140, 90, 36) + ground('#c9a25e');
  g += at(lt, 0.4, 480, 50, chip(0, 0, 'गोवर्धन', MC.green, 28));
  g += hill(480, FL - 30, 640, 270, lt) + bird(760 + 30 * Math.sin(lt), 150, 0.5, Math.sin(lt * 5));
  [0, 1, 2].forEach((i) => { if (lt > 3.8 + i * 0.4) g += cow(230 + i * 200, FL + 20 + (i % 2) * 30, 0.6, lt, i % 2 === 1, { graze: true }); });
  if (lt > 5.7) g += `<g opacity="${P(lt, 5.7, 6.5)}">${[0, 1, 2].map((i) => `<path d="M${600 + i * 20},${FL - 20} q-20,30 ${-10 + i * 6},60" fill="none" stroke="#9cc3ea" stroke-width="8" stroke-linecap="round" stroke-dasharray="14 8" stroke-dashoffset="${-lt * 30}"/>`).join('')}</g>`;
  return g;
});
// 7 — baby Krishna at Nanda's house (49.47–55.83)
const G7 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + hut(740, FL + 10, 1.5) + sunFace(150, 100, 38);
  g += fig(NANDA, 420, FL + 45, 0.5, false, { armF: lt > 3 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(KRISH, 540, FL + 45, 0.34, true, { armF: -20 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt + 0.4) });
  g += (lt < 3.8 ? at(lt, 0.4, 540, 150, chip(0, 0, 'बालक कृष्ण', MC.blue, 24)) : at(lt, 3.8, 440, 150, chip(0, 0, 'नंद बाबा', MC.red, 24)));
  return g;
});
// 8 — worship of Indra (55.83–64.84)
const G8 = mk((lt) => {
  const wet = P(lt, 5.4, 6.5);
  let g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/>` + ground('#c9a25e');
  g += `<rect x="380" y="${FL - 20}" width="200" height="50" fill="#b08a5a" ${S(4)}/>`;
  g += at(lt, 2.4, 480, FL - 100, cloud(0, 0, 1.0, '#ffffff') + `<g transform="translate(0,34)">${fig(INDRA, 0, 0, 0.18, false, { armF: -100, armB: -6 }, { handItem: vajra })}</g>`);
  g += diya(420, FL - 20, 0.8, lt) + diya(540, FL - 20, 0.8, lt + 1);
  [[170, 0], [270, 1], [700, 2], [800, 3]].forEach(([x, i], k) => { g += fig(VIL[i], x, FL + 45, 0.4, k > 1, { armF: lt > 1 ? -100 : 8, armB: lt > 1 ? -100 : -6, headTilt: lt > 1 ? 10 : 0, eyeOpen: blink(lt + k) }); });
  if (lt > 4.2) g += at(lt, 4.2, 480, 90, sunFace(0, 0, 36));
  if (lt > 5.4) { g += `<g opacity="${wet}">${rain(lt, 40, 9).replace(/#b8d6f2/g, '#7fb6ea')}</g>`; for (let i = 0; i < 10; i++) g += `<path d="M${60 + i * 95},${FL + 100} q-6,-${20 * wet} 0,-${34 * wet}" stroke="${MC.green}" stroke-width="6" fill="none" stroke-linecap="round"/>`; }
  return g;
});
// 9 — Indra, proud (64.84–73.39)
const G9 = mk((lt) => {
  const big = 1 + 0.04 * Math.sin(lt * 3);
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + cloud(150, 400, 2.2) + cloud(800, 430, 2.4) + cloud(480, 470, 3.2);
  g += glow(480, 270, 230, 0.7);
  g += `<g transform="translate(480,470) scale(${big}) translate(-480,-470)">${fig(INDRA, 480, 470, 0.52, false, { armF: lt > 2.6 ? -172 : -60, armB: -6, headTilt: lt > 2.6 ? -8 : 0, eyeOpen: blink(lt) }, { handItem: vajra })}</g>`;
  g += at(lt, 0.3, 480, 50, chip(0, 0, lt < 5.6 ? 'इंद्र' : 'घमंड', lt < 5.6 ? MC.blue : MC.red, 28));
  if (lt > 5.6) for (let i = 0; i < 3; i++) g += `<circle cx="${250 + i * 230}" cy="${140 + (i % 2) * 40}" r="${8 + 4 * Math.sin(lt * 6 + i)}" fill="${MC.yellow}" ${S(2)}/>`;
  return g;
});
// 10 — Krishna moves to Vrindavan (73.39–83.65)
const G10 = mk((lt) => {
  let g = bgForest(lt);
  g += at(lt, 0.3, 480, 55, chip(0, 0, lt < 3.2 ? 'गोकुल' : 'वृंदावन', lt < 3.2 ? MC.red : MC.green, 28));
  if (lt > 6.2) g += `<g transform="translate(760,${FL - 30}) scale(${pop(lt, 6.2)})">${hill(0, 0, 340, 200, lt)}</g>`;
  const x0 = lerp(-120, 520, ease(P(lt, 0, 8.5)));
  g += fig(KRISH, x0, FL + 40, 0.4, false, { armF: 8, armB: -6, legSwing: walk(lt, true), eyeOpen: blink(lt) });
  g += fig(NANDA, x0 - 90, FL + 42, 0.44, false, { armF: 8, armB: -6, legSwing: walk(lt, true, 1) });
  g += cow(x0 - 190, FL + 70, 0.55, lt) + cow(x0 - 290, FL + 80, 0.55, lt);
  return g;
});
// 11 — flute; gopas prepare Indra puja (83.65–93.99)
const G11 = mk((lt) => {
  let g = bgForest(lt) + `<g transform="translate(720,${FL - 40})">${hill(0, 0, 300, 170, lt)}</g>`;
  if (lt < 5.2) {
    g += fig(KRISH, 400, FL + 40, 0.44, false, { armF: -100, armB: -90, eyeOpen: blink(lt) }, { handItem: flute }) + notes(lt, 440, 250);
    [0, 1, 2].forEach((i) => { g += cow(120 + i * 110, FL + 70 + (i % 2) * 20, 0.55, lt, false); g += cow(600 + i * 50, FL + 80, 0.45, lt, true); });
  } else {
    g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/>` + ground('#c9a25e') + at(lt, 5.4, 480, 250, cloud(0, 0, 1.2, '#dfe9f5') + `<g transform="translate(0,46)">${diya(0, 0, 0.7, lt)}</g>`);
    [[150, 0], [260, 1], [700, 2], [810, 3]].forEach(([x, i], k) => { const wx = lerp(x < 480 ? -60 : 1020, x, ease(P(lt, 5.2, 6.4))); g += fig(GWALA[i], wx, FL + 45, 0.4, x > 480, { armF: -60, armB: -6, legSwing: walk(lt, lt < 6.4, k), eyeOpen: blink(lt + k) }, { handItem: thaliItem }); });
    g += pot(400, FL + 80, 1) + pot(560, FL + 80, 1, MC.yellow);
  }
  return g;
});
// 12 — Krishna asks Nanda (93.99–103.32)
const G12 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + sunFace(480, 80, 34);
  g += fig(KRISH, 250, FL + 45, 0.42, false, { armF: lt < 2.8 ? -60 + sway(lt, 6, 4) : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(NANDA, 700, FL + 45, 0.5, true, { armF: lt > 3.2 ? -70 + sway(lt, 8, 3) : 8, armB: -6, eyeOpen: blink(lt + 0.6) });
  g += at(lt, 0.4, 250, 180, `<circle r="34" fill="${MC.cream}" ${S(3)}/>${T(0, 16, '?', 48, MC.red, 'Hind')}`);
  g += at(lt, 4.4, 620, 150, cloud(0, 0, 0.9, '#dfe9f5')) + at(lt, 5.4, 720, 180, drop(0, 0, 0.8)) + at(lt, 6.6, 820, 190, wheat(0, 0, 1));
  return g;
});
// 13 — no ploughing, we graze cows (103.32–110.3)
const G13 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(NANDA, 720, FL + 45, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(KRISH, 280, FL + 45, 0.42, false, { armF: lt > 3.6 ? -70 + sway(lt, 8, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 3.8, 460, 140, plough(0, 0, 0.9)) + at(lt, 4.6, 460, 170, `<path d="M-60,-60 L60,60 M60,-60 L-60,60" stroke="${MC.red}" stroke-width="12" stroke-linecap="round"/>`);
  g += at(lt, 5.6, 620, 300, cow(0, 0, 0.7, lt, true));
  return g;
});
// 14 — the forest is our home; thank the hill and cows (110.3–121.54)
const G14 = mk((lt) => {
  let g = bgForest(lt) + tree(420, FL - 30, 0.55) + tree(540, FL - 20, 0.5);
  g += fig(KRISH, 220, FL + 45, 0.44, false, { armF: lt > 3 ? -90 : -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  g += fig(NANDA, 760, FL + 45, 0.5, true, { armF: 8, armB: -6, headTilt: lt > 7 ? 10 : 0, eyeOpen: lt > 8 ? 0.3 : blink(lt) });
  g += at(lt, 1.6, 400, FL + 75, cow(0, 0, 0.6, lt, false, { garland: true })) + at(lt, 3.1, 610, 240, hill(0, 0, 220, 130, lt) + glow(0, -60, 90, 0.5));
  if (lt > 3.6) g += heart(610, 100 + 6 * Math.sin(lt * 3), 0.9 * pop(lt, 3.6), MC.pink);
  return g;
});
// 15 — Nanda agrees; elders decide (121.54–129.7)
const G15 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + sunFace(480, 90, 34);
  g += fig(NANDA, 330, FL + 45, 0.5, false, { armF: lt > 1.4 ? -20 : 8, armB: -6, headTilt: 6 * Math.sin(lt * 2) + 6, eyeOpen: blink(lt) }) + fig(KRISH, 440, FL + 45, 0.38, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 0.5) });
  if (lt > 4.8) [0, 1, 2].forEach((i) => { const x = lerp(1020, 650 + i * 100, ease(P(lt, 4.6 + i * 0.3, 6))); g += fig({ ...GWALA[i], beard: i !== 1 }, x, FL + 45, 0.42, true, { armF: i === 1 ? -80 + sway(lt, 6, 4) : 8, armB: -6, legSwing: walk(lt, lt < 6, i), headTilt: lt > 6.2 ? 8 * Math.sin(lt * 3 + i) : 0 }); });
  if (lt > 6.4) g += at(lt, 6.4, 660, 150, `<circle r="30" fill="${MC.cream}" ${S(3)}/><path d="M-14,0 L-4,12 L16,-12" fill="none" stroke="${MC.green}" stroke-width="8" stroke-linecap="round"/>`);
  return g;
});
// 16 — offerings before Govardhan, parikrama (129.7–141.32)
const G16 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/>` + sunFace(120, 90, 34) + ground('#c9a25e') + hill(480, FL - 30, 520, 240, lt);
  g += annakut(480, FL + 90, 0.85, lt, 1.6);
  g += at(lt, 0.4, 250, FL + 60, pot(0, 0, 1, MC.white)) + at(lt, 0.9, 710, FL + 60, pot(0, 0, 1, MC.yellow));
  if (lt > 7.8) g += cow(150, FL + 80, 0.6, lt, false, { paint: true, garland: true }) + cow(810, FL + 85, 0.55, lt, true, { paint: true, garland: true });
  if (lt > 9.4) [0, 1, 2, 3].forEach((i) => { const x = ((lt - 9.4) * 70 + i * 200) % 1000 - 40; g += fig(VIL[i], x, FL + 45, 0.32, false, { armF: -100, armB: -100, legSwing: walk(lt, true, i) }); });
  return g;
});
// 17 — giant form "I am the mountain" (141.32–148.5)
const G17 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 240, 300, 0.7);
  const k = ease(P(lt, 0.6, 2.4));
  g += fig(KRISH, 480, FL + 30, lerp(0.22, 0.54, k), false, { armF: lerp(8, -60, k), armB: lerp(-6, -50, k), eyeOpen: blink(lt) });
  g += hill(480, FL + 45, 360, 130, lt);
  g += at(lt, 3.0, 480, FL + 70, `<g transform="scale(1.3)">${pot(-40, 0, 0.8, MC.white)}${pot(40, 0, 0.8, MC.yellow)}</g>`);
  for (let i = 0; i < 8; i++) g += `<circle cx="${100 + i * 110}" cy="${110 + 30 * Math.sin(lt * 2 + i)}" r="6" fill="${MC.yellow}" ${S(2)}/>`;
  return g;
});
// 18 — Indra furious (148.5–158.22)
const G18 = mk((lt) => {
  let g = stormBg(lt) + glow(300, 250, 230, 0.35) + `<circle cx="300" cy="260" r="${160 + 8 * Math.sin(lt * 8)}" fill="url(#fireg)" opacity=".7"/>`;
  g += cloud(300, 470, 3.2, '#3a3058');
  g += fig(INDRA, 300, 470, 0.55, false, { armF: lt > 2.6 ? -172 + 8 * Math.sin(lt * 8) : -90, armB: -90, headTilt: -8, eyeOpen: 1 }, { handItem: vajra });
  for (let i = 0; i < 5; i++) if (lt > 6.2 + i * 0.3) g += cloud(lerp(400, 1150, ease(P(lt, 6.2 + i * 0.3, 9.7))), 120 + i * 55, 1.4 * P(lt, 6.2 + i * 0.3, 6.9), '#231c3c');
  return g + rain(lt > 6.2 ? lt : 0, lt > 6.4 ? 60 : 0, 8) + flash(lt, [3.5, 7.8]);
});
// 19 — storm over Braj, flooded fields (158.22–166.16)
const G19 = mk((lt) => {
  let g = stormBg(lt) + ground('#6b4a32') + hut(200, FL, 1.0) + hut(760, FL + 6, 1.1) + tree(480, FL - 10, 0.5);
  g += rain(lt, 150, 6) + flash(lt, [0.6, 2.4]);
  if (lt > 0.4) g += bolt(470, 70, 1.3).replace('<g', `<g opacity="${(lt % 2 < 0.3) ? 1 : 0}"`);
  const wy = lerp(H, 400, ease(P(lt, 3.0, 5.8)));
  g += `<path d="M0,${wy} ${Array.from({ length: 10 }, (_, i) => `Q${i * 100 + 50},${wy - 14 + 8 * Math.sin(lt * 4 + i)} ${(i + 1) * 100},${wy}`).join(' ')} L${W},${H} L0,${H}Z" fill="#3b72b0" opacity=".9" ${S(3)}/>`;
  const shk = lt > 5.6 ? 3 * Math.sin(lt * 40) : 0;
  g += `<g transform="translate(${shk},0)">${cow(360, FL + 30, 0.55, lt, false)}${cow(600, FL + 50, 0.55, lt, true)}</g>`;
  return g;
});
// 20 — villagers run to Krishna (166.16–173.68)
const G20 = mk((lt) => {
  let g = stormBg(lt) + ground('#6b4a32') + `<g transform="translate(730,${FL - 10})">${hill(0, 0, 340, 200, lt)}</g>` + rain(lt, 80, 3);
  [0, 1, 2, 3, 4].forEach((i) => { const x = lerp(-80 - i * 80, 120 + i * 70, ease(P(lt, 0, 3.0))); g += fig(VIL[i], x, FL + 45 + (i % 2) * 10, 0.36, false, { armF: lt < 3 ? -40 : 8, armB: -6, legSwing: walk(lt, lt < 3, i) }); });
  g += fig(KRISH, 560, FL + 40, 0.42, false, { armF: lt > 5.6 ? -100 : 8, armB: -6, headTilt: lt > 3 ? -6 : 0, eyeOpen: blink(lt) });
  if (lt > 3.0) g += glow(560, 250, 90, 0.45 * P(lt, 3, 3.6));
  return g + flash(lt, [1.2]);
});
// 21 — lifting the hill, little finger (173.68–185.8)
const G21 = mk((lt) => {
  const k = ease(P(lt, 0.3, 3.4));
  const hy = lerp(FL - 40 - 207, 0, k);
  let g = stormBg(lt) + ground('#6b4a32') + rain(lt, 90, 3);
  if (lt > 2.4) g += shelter(140, 820);
  g += lifted(lt, { hy, arm: lerp(8, -172, k) });
  g += crowd(lt, lt > 2.4 ? [170, 250, 330, 620, 700, 790] : [], 465, 0.3);
  if (lt > 2.4) g += cow(410, 505, 0.45, lt) + cow(560, 505, 0.45, lt, true);
  g += at(lt, 4.65, 850, 130, umbrella(0, 0, 0.8));
  if (lt > 7.4) { g += glow(486, 212, 40 + 8 * Math.sin(lt * 6), 0.9) + at(lt, 7.4, 790, 280, chip(0, 0, 'छोटी उँगली', MC.red, 24)); }
  return g + flash(lt, [0.2]);
});
// 22 — everyone under the hill (185.8–197.8)
const G22 = mk((lt) => {
  const mv = ease(P(lt, 8.8, 10.4));
  let g = stormBg(lt) + ground('#6b4a32') + rain(lt, 90, 3) + shelter(130, 830) + lifted(lt);
  const base = [150, 230, 310, 390, 570, 650, 730, 810];
  base.forEach((x, i) => { const sx = x + (x < 480 ? -1 : 1) * 12 * mv; const ent = ease(P(lt, 0.2 + i * 0.35, 2.6 + i * 0.35)); const xx = lerp(x < 480 ? -60 : 1020, sx, ent); g += fig(VIL[i % 6], xx, 470 + (i % 2) * 14, 0.3 + (i % 3 === 0 ? -0.05 : 0), x > 480, { armF: 8, armB: -6, legSwing: walk(lt, ent < 1, i), eyeOpen: blink(lt + i) }); });
  g += cow(270, 512, 0.45, lt, false, { sit: lt > 3.8 }) + cow(690, 512, 0.45, lt, true, { sit: lt > 4.2 });
  if (lt > 8.8) g += fig({ ...MAN, skin: '#e9b48a' }, lerp(1000, 520, mv), 470, 0.22, true, { armF: 8, armB: -6 });
  if (lt > 6.2) g += petals(lt, 4, 10).replace(/fill="#[0-9a-f]+"/g, 'fill="#fff8ec"');
  return g;
});
// 23 — seven days and nights pass (197.8–207.56)
const G23 = mk((lt) => {
  const cyc = lt / 1.3, night = 0.5 + 0.5 * Math.sin(cyc * Math.PI * 2 - Math.PI / 2);
  const dayN = Math.min(7, 1 + Math.floor(cyc));
  const dig = ['०', '१', '२', '३', '४', '५', '६', '७'];
  let g = `<rect width="${W}" height="${H}" fill="url(#stormg)"/>` + ground('#6b4a32') + rain(lt, 60, 3);
  g += `<rect width="${W}" height="${H}" fill="#14102e" opacity="${(night * 0.55).toFixed(2)}"/>`;
  g += shelter(150, 810, 222) + fig(KRISH, 480, 460, 0.4, false, { armF: -172, armB: -6, eyeOpen: blink(lt) }) + hill(484, 207, 320, 120, lt);
  g += crowd(lt, [190, 260, 340, 620, 700, 780], 470, 0.3) + cow(420, 508, 0.42, lt, false, { sit: true }) + cow(550, 508, 0.42, lt, true, { sit: true });
  g += night < 0.5 ? sunFace(80, 100, 36) : moon(80, 100, 36, 0.3);
  g += chip(80, 170, (night < 0.5 ? 'दिन ' : 'रात ') + dig[dayN], night < 0.5 ? MC.saffron : MC.blue, 24);
  return g;
});
// 24 — "don't be afraid"; rivers outside, dry inside (207.56–219.11)
const G24 = mk((lt) => {
  let g = stormBg(lt) + ground('#6b4a32') + rain(lt, 90, 3);
  if (lt > 4.87) {
    const a = P(lt, 4.87, 5.6);
    g += `<g opacity="${a}">` + [[0, 120], [840, 120]].map(([x, w]) => `<rect x="${x}" y="${FL - 20}" width="${w}" height="120" fill="#3b72b0"/>` + [0, 1, 2].map((r) => `<path d="M${x},${FL + r * 30} q20,-10 40,0 t40,0 t40,0" fill="none" stroke="#bfdcf4" stroke-width="3" stroke-dashoffset="${-lt * 30}"/>`).join('')).join('') + `</g>`;
  }
  g += shelter(150, 810, 222) + lifted(lt);
  if (lt < 4.87) {
    g += [[230, 0.3], [320, 0.28], [640, 0.3], [730, 0.28]].map(([x, s], i) => fig(VIL[i + 2], x, 478, s, x > 480, { armF: 8, armB: -6, headTilt: -16, eyeOpen: blink(lt + i) })).join('');
    g += glow(480, 330, 110, 0.35 + 0.15 * Math.sin(lt * 3));
    if (lt > 2.0) g += heart(560, 290 - 8 * Math.sin(lt * 3), 0.6 * pop(lt, 2.0), MC.pink);
  } else {
    g += `<rect x="150" y="${FL + 20}" width="660" height="80" fill="#e8c684" opacity=".6"/>`;
    g += crowd(lt, [200, 280, 360, 600, 680, 760], 470, 0.3) + cow(430, 508, 0.42, lt, false, { sit: true }) + cow(540, 508, 0.42, lt, true, { sit: true });
  }
  return g;
});
// 25 — Indra understands, clouds clear; the hill returns (219.11–230.67)
const G25 = mk((lt) => {
  const clear = ease(P(lt, 3.8, 6.4));
  if (lt < 6.43) {
    let g = `<rect width="${W}" height="${H}" fill="url(#stormg)"/><rect width="${W}" height="${H}" fill="url(#warg)" opacity="${clear}"/>`;
    if (lt > 5.2) g += sunFace(780, 110, 50 * P(lt, 5.2, 6));
    [[120, 90, 1.6], [420, 70, 1.8], [800, 150, 1.5]].forEach(([x, y, s], i) => { g += cloud(x + (i % 2 ? 1 : -1) * 260 * clear, y, s, clear > 0.5 ? '#f4e8dd' : '#3a3058'); });
    g += cloud(300, 470, 3.0, clear > 0.5 ? '#f4e8dd' : '#3a3058');
    g += fig(INDRA, 300, 470, 0.55, false, { armF: lt > 1.4 ? -100 : -172, armB: lt > 1.4 ? -100 : -90, headTilt: lt > 1.4 ? 14 : -6, eyeOpen: blink(lt) });
    g += at(lt, 1.0, 460, 200, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 38, MC.red, 'Hind')}`);
    g += (1 - clear) > 0.05 ? `<g opacity="${1 - clear}">${rain(lt, 60, 7)}</g>` : '';
    return g;
  }
  const l2 = lt - 6.43;
  const out = ease(P(l2, 0, 2.2)), dn = ease(P(l2, 2.2, 3.6));
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(840, 90, 48) + ground('#c9a25e');
  g += fig(KRISH, 480, 460, 0.4, false, { armF: lerp(-172, 8, dn), armB: -6, eyeOpen: blink(lt) });
  g += hill(484, lerp(207, FL - 40, dn), 360, 165, lt);
  [0, 1, 2, 3, 4, 5].forEach((i) => { const x0 = 170 + i * 120; const x = x0 + (i < 3 ? -1 : 1) * 600 * out * 0.9; g += fig(VIL[i], x, 470 + (i % 2) * 14, 0.3, i >= 3, { armF: 8, armB: -6, legSwing: walk(lt, out < 1 && out > 0, i) }); });
  return g;
});
// 26 — Indra apologises, Surabhi, Govinda (230.67–240.76)
const G26 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(120, 90, 44) + ground('#c9a25e');
  g += glow(480, 260, 200, 0.4);
  g += fig(KRISH, 520, FL + 40, 0.5, true, { armF: lt > 3.4 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(INDRA, lerp(-60, 250, ease(P(lt, 0, 2.6))), FL + 40, 0.5, false, { armF: lt > 2.4 ? -100 : 8, armB: lt > 2.4 ? -100 : -6, headTilt: lt > 2.4 ? 24 : 0, legSwing: walk(lt, lt < 2.6) });
  if (lt > 3.1) {
    g += `<g opacity="${P(lt, 3.1, 3.8)}">${cloud(760, 190, 1.6)}${glow(760, 120, 100, 0.6)}${cow(740, 170, 0.8, lt, true, { garland: true })}</g>`;
    for (let i = 0; i < 14; i++) { const p = ((lt * 0.9 + i * 0.13) % 1); g += `<circle cx="${lerp(720, 540, p) + 6 * Math.sin(i)}" cy="${lerp(170, 240, p)}" r="5" fill="#fffaf0" ${S(1.5)} opacity="${(1 - p).toFixed(2)}"/>`; }
  }
  g += at(lt, 5.76, 480, 110, T(0, 0, 'गोविंद', 64, MC.red));
  return g;
});
// 27 — three Puranas (240.76–249.78)
const G27 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 80, 36);
  const cols = [MC.red, MC.green, MC.blue];
  [[220, 1.5], [480, 2.3], [740, 3.0]].forEach(([x, t0], i) => {
    g += at(lt, t0, x, 340, book(0, 0, 0.9, 0.5) + `<rect x="-14" y="44" width="28" height="66" fill="${cols[i]}" ${S(3)}/>`);
    if (lt > 5.0 + i * 0.4) { const k = lt > 6.8 ? 1 + 0.35 * (i === 1 ? 1 : -0.3) : 1; g += at(lt, 5.0 + i * 0.4, x, 190, hill(0, 0, (i === 1 ? 110 : 90) * k, 60 * k, lt, ['#5aa64f', '#3f8f4f', '#7ab85a'][i], false)); }
  });
  return g;
});
// 28 — Krishna alone vs. cowherds with sticks (249.78–260.12)
const G28 = mk((lt) => {
  let g = `<rect width="480" height="${H}" fill="#f7e2b0"/><rect x="480" width="480" height="${H}" fill="#f2d4a0"/><rect y="${FL}" width="${W}" height="${H}" fill="${MC.saffron}"/><line x1="480" y1="0" x2="480" y2="${H}" stroke="${INK}" stroke-width="6" stroke-dasharray="4 12"/>`;
  g += at(lt, 0.3, 240, 200, fig(KRISH, 0, 260, 0.4, false, { armF: -172, armB: -6, eyeOpen: blink(lt) }) + hill(4, 260 - 0.4 * 632 + 4, 300, 130, lt));
  if (lt > 4.4) {
    const a = P(lt, 4.4, 5.0);
    g += `<g opacity="${a}">` + hill(720, 205, 340, 130, lt);
    [0, 1, 2, 3].forEach((i) => { g += fig(GWALA[i], 590 + i * 85, 470, 0.3, false, { armF: -172, armB: -6, headTilt: 4 * Math.sin(lt * 5 + i), eyeOpen: blink(lt + i) }, { handItem: lathi }); });
    g += `</g>`;
  }
  return g;
});
// 29 — lathi puja, both forms loved (260.12–267.24)
const G29 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + sunFace(110, 90, 34) + mound(480, FL + 30, 1.0);
  [0, 1, 2, 3].forEach((i) => { const left = i < 2; g += fig(GWALA[i], left ? 190 + i * 100 : 620 + (i - 2) * 100, FL + 45, 0.4, !left, { armF: -140 + 6 * Math.sin(lt * 4 + i), armB: -6, eyeOpen: blink(lt + i) }, { handItem: lathi }); });
  g += diya(420, FL + 40, 0.8, lt) + diya(540, FL + 40, 0.8, lt + 1);
  if (lt > 4.7) g += heart(480, 130, 1.2 * pop(lt, 4.7), MC.pink) + at(lt, 5.0, 300, 150, heart(0, 0, 0.6, MC.red)) + at(lt, 5.2, 660, 150, heart(0, 0, 0.6, MC.red));
  return g;
});
// 30 — Kartik shukla pratipada; date (267.24–280.53)
const G30 = mk((lt) => {
  if (lt < 8.07) {
    let g = bgNight(lt) + ground('#3d2216');
    g += moon(480, 190, 80, 0.15 + 0.25 * (1 - P(lt, 0, 5)));
    g += at(lt, 0.3, 480, 340, chip(0, 0, 'कार्तिक शुक्ल प्रतिपदा', MC.saffron, 24));
    if (lt > 5.9) for (let i = 0; i < 7; i++) g += at(lt, 5.9 + i * 0.15, 150 + i * 110, FL + 50, diya(0, 0, 1.0, lt + i));
    return g;
  }
  const l2 = lt - 8.07;
  let g = bgPlain('#f7e2b0') + sunFace(200, 120, 40);
  g += at(l2, 0.1, 480, 250, `<rect x="-170" y="-140" width="340" height="300" rx="20" fill="${MC.cream}" ${S(5)}/><rect x="-170" y="-140" width="340" height="80" rx="20" fill="${MC.red}" ${S(5)}/>${T(0, -84, 'अक्टूबर', 40, MC.cream, 'Hind')}${T(0, 66, '३०', 130, MC.maroon)}${T(0, 130, '२०२७', 40, INK, 'Hind')}`);
  g += diya(140, FL + 40, 1, lt) + diya(820, FL + 40, 1, lt + 1);
  return g;
});
// 31 — cow-dung Govardhan at home (280.53–294.74)
const G31 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#d8b878') + hut(150, FL - 10, 1.2) + `<rect x="330" y="${FL + 10}" width="560" height="6" fill="#b08a5a" opacity=".6"/>`;
  const grow = ease(P(lt, 0.3, 5.0));
  g += mound(560, FL + 80, 0.4 + 0.75 * grow);
  g += seated(WOMAN, 330, FL + 20, 0.36, false, { armF: -60 + 15 * Math.sin(lt * 4), armB: -30, headTilt: 8, eyeOpen: blink(lt) }, {}, MC.saffron);
  if (lt > 6.1) {
    [0, 1, 2].forEach((i) => { g += at(lt, 6.3 + i * 0.4, 500 + i * 60, FL - 40 - (i % 2) * 20, fig(GWALA[i], 0, 0, 0.14, false, { armF: 8, armB: -6 })); });
    g += at(lt, 7.4, 650, FL - 40, cow(0, 0, 0.3, lt, false));
    [0, 1, 2, 3].forEach((i) => { g += at(lt, 8.6 + i * 0.25, 490 + i * 50, FL - 70 - (i % 2) * 14, `<circle r="9" fill="${[MC.pink, MC.yellow, MC.red, MC.pink][i]}" ${S(2)}/>`); });
    for (let i = 0; i < 5; i++) g += at(lt, 10.0 + i * 0.3, 430 + i * 90, FL + 100, diya(0, 0, 0.7, lt + i));
  }
  if (lt > 11.1) [0, 1, 2].forEach((i) => { const a = lt * 0.9 + i * 2.1; g += fig(VIL[i], 560 + 330 * Math.cos(a), FL + 80 + 30 * Math.sin(a) * 0.7, 0.3, Math.sin(a) > 0, { armF: -100, armB: -100, legSwing: walk(lt, true, i) }); });
  return g;
});
// 32 — annakut at the temple (294.74–306.65)
const G32 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/>` + sunFace(840, 90, 36) + ground('#c9a25e') + temple(480, FL - 40, 0.8);
  g += at(lt, 0.3, 160, 60, chip(0, 0, 'अन्नकूट', MC.saffron, 28));
  g += annakut(480, FL + 100, 1.0, lt, 2.6) + glow(480, 360, 160, 0.3 * P(lt, 3, 5));
  if (lt > 9.0) [0, 1, 2].forEach((i) => { const x = lerp(1020, 160 + i * 90, ease(P(lt, 8.6 + i * 0.3, 10.4))); g += fig(VIL[i], x, FL + 60, 0.32, false, { armF: -90, armB: -6, legSwing: walk(lt, lt < 10.4, i) }); });
  g += lt > 7.0 ? `<g opacity="${P(lt, 7, 8)}">${[0, 1, 2].map((i) => `<g transform="translate(${820 + i * 50},${FL + 60 - i * 6})"><ellipse rx="30" ry="8" fill="${MC.yellow}" ${S(3)}/><circle cy="-8" r="10" fill="${MC.saffron}" ${S(2)}/></g>`).join('')}</g>` : '';
  return g;
});
// 33 — 56 bhog; pilgrims come to the temples (306.65–319.06)
const G33 = mk((lt) => {
  if (lt < 4.7) {
    let g = bgPlain('#f7e2b0', '#c9a25e');
    g += `<rect x="150" y="90" width="660" height="330" rx="24" fill="#b08a5a" ${S(5)}/>`;
    const cols = [MC.yellow, MC.red, MC.saffron, MC.white, MC.pink, MC.green, MC.blue];
    for (let i = 0; i < 56; i++) { const c = i % 14, r = Math.floor(i / 14); g += at(lt, 0.2 + i * 0.06, 205 + c * 42, 140 + r * 75, `<circle r="17" fill="${cols[(i * 3) % 7]}" ${S(3)}/>`); }
    g += at(lt, 0.3, 480, 465, chip(0, 0, '५६ भोग', MC.red, 30));
    return g;
  }
  const l2 = lt - 4.7;
  let g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/>` + sunFace(120, 90, 34) + ground('#c9a25e') + temple(700, FL - 50, 0.7);
  g += `<path d="M-20,${H} Q300,${FL + 20} 620,${FL - 40}" fill="none" stroke="#e7c98a" stroke-width="60" stroke-linecap="round"/>`;
  [0, 1, 2, 3, 4].forEach((i) => { const p = ((l2 * 0.09 + i * 0.2) % 1); const x = lerp(-20, 600, p), y = lerp(H - 40, FL - 20, Math.pow(p, 0.9)); g += fig(VIL[i], x, y, lerp(0.34, 0.2, p), false, { armF: 8, armB: -6, legSwing: walk(lt, true, i), eyeOpen: blink(lt + i) }); });
  return g;
});
// 34 — decorated cows, gratitude to nature (319.06–330.11)
const G34 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + sunFace(840, 90, 36);
  if (lt < 5.1) {
    const paint = P(lt, 1.0, 3.6);
    g += cow(400, FL + 70, 0.95, lt, false, { paint: paint > 0.3, garland: paint > 0.7 });
    g += fig(WOMAN, 680, FL + 50, 0.42, true, { armF: -90 + 10 * Math.sin(lt * 5), armB: -6, eyeOpen: blink(lt) });
    if (lt < 1.2) for (let i = 0; i < 8; i++) g += `<circle cx="${340 + i * 20}" cy="${260 + 30 * ((lt * 2 + i * 0.3) % 1)}" r="5" fill="#9cc3ea"/>`;
    g += lt > 3.6 ? at(lt, 3.6, 330, 330, `<circle r="6" fill="${MC.yellow}"/>`) : '';
  } else {
    g += glow(480, 300, 260, 0.35) + tree(200, FL, 0.5) + tree(760, FL, 0.5) + hill(480, FL - 30, 260, 120, lt);
    g += cow(480, FL + 70, 0.8, lt, false, { garland: true, paint: true });
    if (lt > 8.4) g += fig(MAN, 300, FL + 55, 0.42, false, { armF: -100, armB: -100, headTilt: 10, eyeOpen: blink(lt) }) + at(lt, 8.4, 480, 70, chip(0, 0, 'आभार', MC.green, 30)) + heart(480, 190, 0.9 * pop(lt, 8.6), MC.pink);
  }
  return g;
});
// 35 — Govardhan parikrama (330.11–339.67)
const G35 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/>` + sunFace(120, 90, 36) + hill(560, FL - 90, 700, 220, lt) + ground('#c9a25e');
  g += `<path d="M-20,${FL + 80} Q480,${FL + 30} 980,${FL + 80}" fill="none" stroke="#e7c98a" stroke-width="70" stroke-linecap="round"/>`;
  g += at(lt, 3.2, 480, 60, chip(0, 0, '२१ किमी', MC.red, 30));
  [0, 1, 2, 3, 4].forEach((i) => { const x = ((lt * 60 + i * 200) % 1100) - 80; if (lt > 6.4 && i === 4) return; g += fig(VIL[i], x, FL + 70 + 10 * Math.sin(x / 150), 0.3, false, { armF: 8, armB: -6, legSwing: walk(lt, true, i), eyeOpen: blink(lt + i) }); });
  if (lt > 6.4) g += lying({ ...MAN, uttariya: MC.red }, 540 + 60 * P(lt, 6.4, 9.6), FL + 70, 0.3);
  return g;
});
// 36 — Gujarat new year; Bali Pratipada (339.67–348.92)
const G36 = mk((lt) => {
  if (lt < 3.0) {
    let g = bgNight(lt) + ground('#3d2216');
    for (let i = 0; i < 5; i++) { const t0 = 0.3 + i * 0.5, x = 150 + i * 165; if (lt > t0) { const k = P(lt, t0, t0 + 1.2); g += `<g transform="translate(${x},${200 - 20 * k})" opacity="${1 - k * 0.6}">` + Array.from({ length: 10 }, (_, j) => `<line x1="0" y1="0" x2="${Math.cos(j * 0.628) * 60 * k}" y2="${Math.sin(j * 0.628) * 60 * k}" stroke="${[MC.yellow, MC.pink, MC.saffron][i % 3]}" stroke-width="5" stroke-linecap="round"/>`).join('') + `</g>`; } }
    for (let i = 0; i < 6; i++) g += diya(120 + i * 145, FL + 40, 0.9, lt + i);
    g += at(lt, 0.3, 480, 330, chip(0, 0, 'नया साल', MC.yellow, 32));
    return g;
  }
  const l2 = lt - 3.0;
  let g = bgPlain('#f7e2b0') + glow(480, 240, 260, 0.5);
  g += fig({ ...BALI, crown: 'king' }, 480, FL + 40, 0.56, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  g += at(l2, 0.3, 480, 70, chip(0, 0, 'बलि प्रतिपदा', MC.saffron, 30));
  for (let i = 0; i < 5; i++) g += diya(200 + i * 140, FL + 70, 0.7, lt + i);
  return g;
});
// 37 — one day, many stories (348.92–355.49)
const G37 = mk((lt) => {
  let g = bgPlain('#f8e7bf');
  g += `<path d="M90,110 Q480,230 870,110" fill="none" stroke="${MC.green}" stroke-width="8" stroke-dasharray="3 14" stroke-linecap="round"/>`;
  const items = [
    (l: number) => fig(KRISH, 0, 90, 0.2, false, { armF: -172, armB: -6 }) + hill(4, 90 - 126, 90, 40, l, '#5aa64f', false),
    (l: number) => diya(0, 40, 1.6, l),
    (l: number) => cow(0, 70, 0.8, l, false, { garland: true }),
    (l: number) => fig(BALI, 0, 100, 0.22, false, { armF: -100, armB: -100 }),
  ];
  items.forEach((f, i) => { const x = 170 + i * 205, y = 300; g += at(lt, 0.6 + i * 0.9, x, y, `<circle r="92" fill="${MC.cream}" stroke="${[MC.red, MC.saffron, MC.green, MC.blue][i]}" stroke-width="7"/><g>${f(lt)}</g>`); });
  return g;
});
// 38 — folk tale: Pulastya's curse; storytelling (355.49–369.30)
const G38 = mk((lt) => {
  if (lt < 8.31) {
    let g = bgForest(lt) + at(lt, 0.3, 480, 55, chip(0, 0, 'लोक कथा', MC.red, 30));
    const sh = lt > 5.0 ? 1 - 0.08 * P(lt, 5.0, 8.3) : 1;
    g += `<g transform="translate(700,${FL - 30}) scale(${sh},${sh}) "><path d="M-180,0 C-150,-180 -60,-200 0,-200 C60,-200 150,-180 180,0Z" fill="none" stroke="${MC.maroon}" stroke-width="3" stroke-dasharray="6 8" opacity=".6"/></g>`;
    g += `<g transform="translate(700,${FL - 30}) scale(${sh})">${hill(0, 0, 360, 200, lt)}</g>`;
    g += fig(MUNI, 230, FL + 40, 0.5, false, { armF: lt > 2.0 ? -120 + 6 * Math.sin(lt * 6) : 8, armB: -6, eyeOpen: blink(lt) });
    if (lt > 2.0) g += glow(330, 260, 80, 0.5 * P(lt, 2, 2.6));
    if (lt > 5.0) for (let i = 0; i < 6; i++) { const p = ((lt - 5 + i * 0.4) % 1.6) / 1.6; g += `<circle cx="${560 + i * 50}" cy="${FL - 120 + p * 100}" r="5" fill="#8a5a3a" opacity="${1 - p}" ${S(1.5)}/>`; }
    return g;
  }
  let g = bgPlain('#f7e2b0') + glow(480, 240, 240, 0.4);
  g += seated(WOMAN, 260, FL - 10, 0.4, false, { armF: -70 + 10 * Math.sin(lt * 3), armB: -30, eyeOpen: blink(lt) }, {}, MC.saffron);
  [0, 1, 2].forEach((i) => { g += seated({ ...MAN, skin: ['#e9b48a', '#d9915a', '#eab88a'][i] }, 520 + i * 110, FL - 10, 0.26, true, { armF: 8, armB: -6, headTilt: 6 * Math.sin(lt * 2 + i), eyeOpen: blink(lt + i) }, {}, MC.red); });
  g += at(lt, 0.4, 390, 150, hill(0, 0, 160, 90, lt));
  g += heart(500, 120, 0.7 * pop(lt, 2.0), MC.pink);
  return g;
});
// 39 — gratitude for what sustains us (369.30–380.30)
const G39 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 240, 300, 0.4);
  g += fig(MAN, 150, FL + 45, 0.5, false, { armF: -100, armB: -100, headTilt: lt > 4.6 ? 16 : 4, eyeOpen: blink(lt) });
  g += at(lt, 1.0, 330, 140, wheat(0, 0, 0.9)) + at(lt, 2.0, 480, 130, drop(0, 0, 1.0)) + at(lt, 3.0, 630, 160, pot(0, 0, 1.1));
  g += at(lt, 7.0, 390, 400, hill(0, 0, 200, 110, lt)) + at(lt, 8.2, 560, 440, tree(0, 0, 0.4)) + at(lt, 9.3, 740, 470, cow(0, 0, 0.7, lt, true, { garland: true }));
  if (lt > 4.6) g += heart(250, 200, 0.8 * pop(lt, 4.6), MC.pink);
  return g;
});
// 40 — next story: Yamuna, a sister (380.30–387.74)
const G40 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#f8e7bf"/>` + sunFace(840, 90, 36) + river(lt, 270, 110) + ground('#c9a25e');
  g += at(lt, 0.3, 480, 55, chip(0, 0, 'अगली कहानी', MC.red, 28));
  g += at(lt, 2.0, 480, 330, glow(0, 0, 150, 0.5));
  g += fig(WOMAN, 400, FL + 50, 0.48, false, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }, { handItem: thaliItem });
  g += at(lt, 3.2, 640, 330, lotus(0, 0, 1.0, 1));
  return g;
});
// 41 — Yamraj as brother, a boon; Bhai Dooj next (387.74–397.10)
const G41 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + hut(720, FL + 15, 1.5);
  g += fig(WOMAN, 620, FL + 50, 0.46, true, { armF: -60, armB: -6, eyeOpen: blink(lt) }, { handItem: thaliItem });
  const x = lerp(-60, 330, ease(P(lt, 0.3, 3.2)));
  g += fig(YAMRAJ, x, FL + 45, 0.5, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 3.2), eyeOpen: blink(lt) }, { handItem: danda });
  if (lt > 5.0) g += glow(480, 300, 120 * P(lt, 5, 5.8), 0.8) + at(lt, 5.2, 480, 300, `<rect x="-30" y="-24" width="60" height="48" fill="${MC.red}" ${S(3)}/><path d="M-30,-24 L0,-50 L30,-24" fill="${MC.yellow}" ${S(3)}/>`);
  if (lt > 6.0) g += at(lt, 6.0, 480, 90, chip(0, 0, 'भाई दूज', MC.red, 36)) + diya(420, FL + 90, 0.9, lt) + diya(540, FL + 90, 0.9, lt + 1);
  return g;
});
// 42 — your comment (397.10–401.80)
const G42 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#d8b878') + mound(480, FL + 30, 0.9) + glow(480, 200, 240, 0.4);
  g += seated(MAN, 260, FL - 10, 0.34, false, { armF: -70, armB: -30, eyeOpen: blink(lt) }, {}, MC.saffron) + seated(WOMAN, 700, FL - 10, 0.34, true, { armF: -70, armB: -30, eyeOpen: blink(lt + 1) }, {}, MC.saffron);
  g += diya(400, FL + 40, 0.8, lt) + diya(560, FL + 40, 0.8, lt + 1);
  g += at(lt, 2.2, 480, 130, `<rect x="-90" y="-50" width="180" height="90" rx="30" fill="${MC.cream}" ${S(4)}/><path d="M-30,40 L-50,74 L10,40Z" fill="${MC.cream}" ${S(4)}/>` + [-40, 0, 40].map((x) => `<circle cx="${x}" cy="-6" r="10" fill="${MC.red}"/>`).join(''));
  return g;
});
// 43 — Jai Shri Krishna (401.80–405.0)
const G43 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 240, 300, 0.6) + sunFace(820, 120, 44);
  g += fig(KRISH, 480, FL + 45, 0.55, false, { armF: -100, armB: -90, eyeOpen: blink(lt) }, { handItem: flute }) + notes(lt, 520, 240);
  g += at(lt, 0.3, 480, 70, T(0, 0, 'जय श्री कृष्ण', 52, MC.red)) + petals(lt, 7, 30);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 4.44, G1], [4.44, 9.56, G2], [9.56, 20.6, G3], [20.6, 27.27, G4], [27.27, 40.93, G5], [40.93, 49.47, G6], [49.47, 55.83, G7], [55.83, 64.84, G8], [64.84, 73.39, G9],
  [73.39, 83.65, G10], [83.65, 93.99, G11], [93.99, 103.32, G12], [103.32, 110.3, G13], [110.3, 121.54, G14], [121.54, 129.7, G15], [129.7, 141.32, G16], [141.32, 148.5, G17],
  [148.5, 158.22, G18], [158.22, 166.16, G19], [166.16, 173.68, G20], [173.68, 185.8, G21], [185.8, 197.8, G22], [197.8, 207.56, G23], [207.56, 219.11, G24], [219.11, 230.67, G25],
  [230.67, 240.76, G26], [240.76, 249.78, G27], [249.78, 260.12, G28], [260.12, 267.24, G29], [267.24, 280.53, G30], [280.53, 294.74, G31], [294.74, 306.65, G32],
  [306.65, 319.06, G33], [319.06, 330.11, G34], [330.11, 339.67, G35], [339.67, 348.92, G36], [348.92, 355.49, G37], [355.49, 369.3, G38], [369.3, 380.3, G39],
  [380.3, 387.74, G40], [387.74, 397.1, G41], [397.1, 401.8, G42], [401.8, 405.0, G43],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
