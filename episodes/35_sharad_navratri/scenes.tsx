// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, chip, pop, xdefs, rnd, blink, sway,
  KRISH, ARJ, MUNI, QUEEN, MAN, WOMAN, VAIKH,
  conch, book, frame, bgBattle, army, bgForest, bgNight, bgPlain, bgWater, diya, couch, lying, bowShape,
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
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${clamp(o)}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (lt: number, t: number, x: number, y: number, inner: string) => (lt > t ? `<g transform="translate(${x},${y}) scale(${pop(lt, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const leaves = (lt: number, seed = 9, n = 24) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 40 + r() * 40, ph = r() * 10; const y = ((lt * sp + r() * 500) % 440) + 20; const x = x0 + 30 * Math.sin(lt + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="9" ry="5" fill="${i % 2 ? '#d9822b' : '#b8541e'}" ${S(1.2)} transform="rotate(${((lt * 90 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const dawnBg = () => `<rect width="${W}" height="${H}" fill="url(#dawn)"/><rect x="0" y="${FL}" width="${W}" height="${H}" fill="${MC.saffron}"/>`;
const heaven = (lt = 0) => `<rect width="${W}" height="${H}" fill="#cfe6ff"/>${cloud(150 + 10 * Math.sin(lt), 110, 1)}${cloud(780 - 10 * Math.sin(lt), 90, 1.2)}${cloud(480, 60, 0.8)}<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#fff6e0"/><rect x="0" y="${FL - 14}" width="${W}" height="6" fill="${INK}"/>`;

// ---------- cast ----------
const ASUR = { skin: '#7a3a8a', crown: 'king', beard: true, dhoti: '#3a1a3a', uttariya: MC.red };
const BRAHMA = { skin: '#e8a060', bun: true, bunColor: '#f4f1ea', beard: true, dhoti: MC.white, uttariya: MC.red };
const VISHNU = { skin: '#2c5e9e', crown: 'ram', dhoti: MC.yellow, uttariya: MC.green };
const SHIVA = { skin: '#cfe0f0', bun: true, bunColor: INK, dhoti: '#c98a5a', uttariya: MC.white };
const INDRA = { skin: '#e0a06a', crown: 'king', dhoti: MC.blue, uttariya: MC.yellow };
const VARUN = { skin: '#5aa0c0', crown: 'king', dhoti: MC.green, uttariya: MC.white };
const AGNI = { skin: '#e07a3a', crown: 'king', dhoti: MC.red, uttariya: MC.yellow };
const DEVA4 = { skin: '#f0c28e', crown: 'king', dhoti: MC.saffron, uttariya: MC.green };
const DEVAS = [INDRA, VARUN, AGNI, DEVA4];
const DEVI = { female: true, skin: '#e8b070', crown: 'king', dhoti: MC.red, uttariya: MC.yellow };
const RAMX = { skin: '#4a86c5', crown: 'ram', dhoti: MC.yellow, uttariya: MC.red };
const RAVAN = { skin: '#3d4a6a', crown: 'king', beard: true, dhoti: '#5a2a6a', uttariya: MC.maroon };

// ---------- weapons (axis points up from the hand) ----------
const W_TRI = `<line x1="0" y1="20" x2="0" y2="-100" ${S(9)}/><line x1="0" y1="20" x2="0" y2="-100" stroke="#cfd6dc" stroke-width="5"/><path d="M-24,-70 Q-24,-100 -16,-110 M24,-70 Q24,-100 16,-110 M-24,-70 Q0,-56 24,-70" fill="none" ${S(9)}/><path d="M-24,-70 Q-24,-100 -16,-110 M24,-70 Q24,-100 16,-110 M-24,-70 Q0,-56 24,-70 M0,-100 L0,-122" fill="none" stroke="#cfd6dc" stroke-width="5"/>`;
const W_CHK = `<g transform="translate(0,-34)"><circle r="34" fill="${MC.yellow}" ${S(4)}/>${[...Array(12)].map((_, i) => `<path d="M-5,-34 L0,-50 L5,-34Z" fill="${MC.saffron}" ${S(2)} transform="rotate(${i * 30})"/>`).join('')}<circle r="10" fill="${MC.red}" ${S(2)}/></g>`;
const W_SHK = conch(0, -24, 0.9);
const W_SHA = `<line x1="0" y1="20" x2="0" y2="-90" ${S(8)}/><line x1="0" y1="20" x2="0" y2="-90" stroke="${MC.maroon}" stroke-width="4"/><path d="M0,-130 C16,-112 14,-98 0,-88 C-14,-98 -16,-112 0,-130Z" fill="${MC.red}" ${S(3)}/>`;
const W_VAJ = `<line x1="0" y1="10" x2="0" y2="-80" ${S(10)}/><line x1="0" y1="10" x2="0" y2="-80" stroke="${MC.yellow}" stroke-width="6"/>${[-1, 1].map((k) => `<path d="M${k * 4},-80 C${k * 26},-90 ${k * 26},-112 ${k * 4},-124" fill="none" ${S(9)}/><path d="M${k * 4},-80 C${k * 26},-90 ${k * 26},-112 ${k * 4},-124" fill="none" stroke="${MC.yellow}" stroke-width="4"/>`).join('')}`;
const W_SWD = `<rect x="-20" y="-6" width="40" height="10" fill="${MC.maroon}" ${S(3)}/><path d="M-9,-6 L-6,-112 L0,-126 L6,-112 L9,-6Z" fill="#dde3e8" ${S(3)}/>`;
const W_GDA = `<line x1="0" y1="20" x2="0" y2="-70" ${S(8)}/><circle cy="-92" r="26" fill="${MC.yellow}" ${S(4)}/>`;
const W_LOT = `<g transform="translate(0,-4)">${[-35, 0, 35].map((a) => `<path d="M0,0 C-12,-20 -10,-48 0,-60 C10,-48 12,-20 0,0Z" fill="${MC.pink}" ${S(3)} transform="rotate(${a})"/>`).join('')}</g>`;
const W_BOW = `<g transform="translate(0,-50) rotate(0)"><path d="M0,-60 Q40,0 0,60" fill="none" ${S(8)}/><line x1="0" y1="-60" x2="0" y2="60" ${S(2)}/></g>`;
const WEAP = [W_TRI, W_CHK, W_SHK, W_SHA, W_VAJ, W_SWD, W_GDA, W_LOT, W_BOW, W_TRI];
const handPos = (x: number, y: number, s: number, i: number, n = 8, L = 170) => { const a = ((-172 + i * (164 / (n - 1))) * Math.PI) / 180; return [x + s * Math.cos(a) * L, y + s * (-390 + Math.sin(a) * L)]; };

// goddess with many arms. vis = number of arms shown, wvis = number of weapons held
const devi = (x: number, y: number, s: number, lt: number, n = 8, vis = 8, wvis = 8, eye = 1, o = DEVI) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  for (let i = 0; i < n; i++) {
    if (i >= vis) break;
    const a0 = -172 + i * (164 / (n - 1)); const a = ((a0 + 4 * Math.sin(lt * 3 + i)) * Math.PI) / 180; const L = 170;
    const hx = Math.cos(a) * L, hy = -390 + Math.sin(a) * L;
    g += `<line x1="0" y1="-390" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><line x1="0" y1="-390" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${o.skin}" stroke-width="20" stroke-linecap="round"/><circle cx="${hx.toFixed(1)}" cy="${hy.toFixed(1)}" r="15" fill="${o.skin}" ${S(3)}/>`;
    if (i < wvis) g += `<g transform="translate(${hx.toFixed(1)},${hy.toFixed(1)}) rotate(${(a0 + 90 + 4 * Math.sin(lt * 3 + i)).toFixed(1)}) scale(1.35)">${WEAP[i % WEAP.length]}</g>`;
  }
  g += fig(o, 0, 0, 1, false, { armF: 8, armB: -6, eyeOpen: eye });
  return g + '</g>';
};

// ---------- animals ----------
const legs4 = (xs: number[], top: number, h: number, col: string, lt: number, sp = 8) => xs.map((lx, i) => `<rect x="${lx - 9}" y="${top}" width="18" height="${h + 6 * Math.sin(lt * sp + i * 1.6)}" fill="${col}" ${S(3)}/>`).join('');
const buffalo = (x: number, y: number, s: number, lt = 0, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${legs4([-60, -30, 30, 60], -50, 50, '#2a1c2e', lt)}<ellipse cy="-90" rx="95" ry="52" fill="#3a2a3a" ${S(4)}/><path d="M-90,-100 C-125,-90 -125,-50 -108,-34" fill="none" ${S(7)}/><ellipse cx="100" cy="-96" rx="42" ry="32" fill="#4a3446" ${S(4)}/><path d="M80,-122 C50,-170 100,-190 112,-160 M118,-122 C146,-176 108,-196 100,-166" fill="none" stroke="#e8e0cc" stroke-width="9" stroke-linecap="round"/><circle cx="118" cy="-104" r="6" fill="#ff5a3a"/><circle cx="118" cy="-104" r="2.5" fill="${INK}"/></g>`;
const lion = (x: number, y: number, s: number, lt = 0, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${legs4([-55, -28, 30, 58], -50, 50, '#e8a23a', lt, 7)}<ellipse cy="-90" rx="90" ry="46" fill="#f0b24a" ${S(4)}/><path d="M-86,-96 C-130,-110 -130,-60 -106,-40 C-120,-60 -116,-84 -86,-84" fill="none" ${S(6)}/><circle cx="-112" cy="-40" r="12" fill="#b8661e" ${S(3)}/><g transform="translate(86,-110)">${[...Array(12)].map((_, i) => `<ellipse cx="0" cy="-52" rx="16" ry="24" fill="#b8661e" ${S(3)} transform="rotate(${i * 30})"/>`).join('')}<circle r="38" fill="#f6c25a" ${S(4)}/><circle cx="14" cy="-6" r="5" fill="${INK}"/><circle cx="-8" cy="-8" r="5" fill="${INK}"/><path d="M0,6 L8,12 L0,16 L-8,12Z" fill="${MC.red}" ${S(2)}/><path d="M-14,22 Q0,32 14,22" fill="none" ${S(3)}/></g></g>`;
const elephant = (x: number, y: number, s: number, lt = 0, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${legs4([-70, -35, 35, 70], -70, 70, '#7d8392', lt, 5)}<ellipse cy="-120" rx="108" ry="68" fill="#8a909e" ${S(4)}/><path d="M-70,-150 L70,-150 L56,-96 L-56,-96Z" fill="${MC.red}" ${S(3)}/><path d="M-70,-150 L70,-150" stroke="${MC.yellow}" stroke-width="8"/><circle cx="120" cy="-150" r="48" fill="#8a909e" ${S(4)}/><ellipse cx="96" cy="-146" rx="26" ry="36" fill="#9aa0ae" ${S(3)}/><path d="M146,-140 C176,-120 170,-60 150,-30 C146,-20 160,-20 164,-40" fill="none" stroke="${INK}" stroke-width="22" stroke-linecap="round"/><path d="M146,-140 C176,-120 170,-60 150,-30 C146,-20 160,-20 164,-40" fill="none" stroke="#8a909e" stroke-width="14" stroke-linecap="round"/><path d="M140,-122 Q172,-110 176,-90" fill="none" stroke="#fff8ec" stroke-width="8" stroke-linecap="round"/><circle cx="132" cy="-160" r="5" fill="${INK}"/></g>`;
const mountains = () => [[120, 330, 300], [380, 280, 340], [650, 300, 360], [880, 340, 280]].map(([x, h, w], i) => `<path d="M${x - w / 2},${FL - 30} L${x},${FL - 30 - h * 0.7} L${x + w / 2},${FL - 30}Z" fill="${i % 2 ? '#8aa0c0' : '#7890b0'}" ${S(4)}/><path d="M${x - w * 0.12},${FL - 30 - h * 0.56} L${x},${FL - 30 - h * 0.7} L${x + w * 0.12},${FL - 30 - h * 0.56} L${x},${FL - 30 - h * 0.5}Z" fill="#fff" ${S(2)}/>`).join('');
const bgHim = () => `<rect width="${W}" height="${H}" fill="url(#dawn)"/>${mountains()}<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#e7c98a"/>`;
const throne = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-250" width="180" height="250" rx="40" fill="${MC.maroon}" ${S(5)}/><rect x="-70" y="-230" width="140" height="80" rx="30" fill="${MC.yellow}" ${S(3)}/></g>${couch(x, y + 10 * s, 0.5 * s)}`;
const puff = (x: number, y: number, k: number) => k > 0 && k < 1 ? `<g opacity="${(1 - k).toFixed(2)}">${cloud(x, y, 0.5 + k)}</g>` : '';
const beam = (x1: number, y1: number, x2: number, y2: number, k: number, col: string) => { const x = lerp(x1, x2, k), y = lerp(y1, y2, k); return `<line x1="${x1}" y1="${y1}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="${col}" stroke-width="14" stroke-linecap="round" opacity=".85"/><line x1="${x1}" y1="${y1}" x2="${x.toFixed(1)}" y2="${y.toFixed(1)}" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>`; };
const rays = (x: number, y: number, r: number, lt: number, col = MC.yellow, n = 14) => [...Array(n)].map((_, i) => `<path d="M-8,-${r * 0.5} L0,-${r} L8,-${r * 0.5}Z" fill="${col}" opacity=".55" transform="translate(${x},${y}) rotate(${(i * 360) / n + lt * 12})"/>`).join('');
const smallDevi = (x: number, y: number, s: number, col: string, lt: number, hi = 0) => (hi ? glow(x, y - 190 * s, 120 * s * hi, hi) : '') + fig({ ...DEVI, dhoti: col, uttariya: MC.cream }, x, y, s, false, { armF: 8, armB: -6, eyeOpen: blink(lt + x) });
const calendar = (x: number, y: number, s: number, hiCells: number[], lt: number) => { let g = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-120" width="260" height="240" rx="14" fill="${MC.cream}" ${S(4)}/><rect x="-130" y="-120" width="260" height="46" rx="14" fill="${MC.red}" ${S(4)}/>`; for (let i = 0; i < 28; i++) { const cx = -100 + (i % 7) * 33, cy = -50 + Math.floor(i / 7) * 42; const h = hiCells.includes(i); g += `<circle cx="${cx}" cy="${cy}" r="${h ? 15 + 2 * Math.sin(lt * 6) : 9}" fill="${h ? MC.saffron : '#d9c9a0'}" ${h ? S(3) : ''}/>`; } return g + '</g>'; };
const ninemoons = (lt: number, t0: number, gap = 0.3) => [...Array(9)].map((_, i) => at(lt, t0 + i * gap, 130 + i * 87, 150 - 60 * Math.sin((i / 8) * Math.PI), moon(0, 0, 24, 0.3))).join('');
const dolls = (x: number, y: number, s: number, col: string) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-18,0 L-12,-50 L12,-50 L18,0Z" fill="${col}" ${S(3)}/><circle cy="-66" r="16" fill="#e8b070" ${S(3)}/><path d="M-16,-72 Q0,-96 16,-72Z" fill="${MC.yellow}" ${S(2)}/></g>`;
const thali = (x: number, y: number, lt: number) => `<g transform="translate(${x},${y})"><ellipse rx="40" ry="10" fill="${MC.yellow}" ${S(3)}/>${diya(0, -4, 0.6, lt)}</g>`;
const pic = (x: number, y: number, s: number, lt: number) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-150" width="180" height="230" rx="10" fill="${MC.maroon}" ${S(5)}/><rect x="-76" y="-136" width="152" height="202" fill="#f7d69a" ${S(3)}/>${glow(0, -40, 90, 0.6)}${fig(DEVI, 0, 50, 0.34, false, { armF: 8, armB: -6 })}</g>`;
const effigy = (x: number, y: number, s: number, lt: number, burn: number) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-8" y="-420" width="16" height="420" fill="#8a5a2b" ${S(4)}/><path d="M-70,-300 L70,-300 L110,-420 L-110,-420Z" fill="${MC.red}" ${S(5)}/><path d="M-60,-300 L-70,0 M60,-300 L70,0" stroke="#8a5a2b" stroke-width="14"/><rect x="-60" y="-300" width="120" height="200" fill="${MC.yellow}" ${S(4)}/>`;
  for (let i = 0; i < 9; i++) { const a = (-70 + i * 17.5) * Math.PI / 180; g += `<circle cx="${(Math.sin(a) * 95).toFixed(0)}" cy="${(-470 - Math.cos(a) * 40 + (i % 2) * 28).toFixed(0)}" r="26" fill="#3d4a6a" ${S(4)}/><circle cx="${(Math.sin(a) * 95 - 8).toFixed(0)}" cy="${(-474 - Math.cos(a) * 40 + (i % 2) * 28).toFixed(0)}" r="4" fill="#fff"/>`; }
  g += `<circle cy="-480" r="34" fill="#3d4a6a" ${S(4)}/><path d="M-28,-500 L-14,-540 L0,-512 L14,-540 L28,-500Z" fill="${MC.yellow}" ${S(3)}/>`;
  if (burn > 0) g += fire(0, -20, 1.0 + 0.5 * burn, lt) + (burn > 0.5 ? fire(-60, -200, 0.6, lt + 1) + fire(60, -240, 0.6, lt + 2) : '') + (burn > 0.8 ? fire(0, -400, 0.7, lt + 3) : '');
  return g + '</g>';
};

// ===================== scenes =====================
// A 0–11.4  gods defeated, shape-shifting asura on Indra's throne
const A = mk((lt) => {
  let g = bgBattle(lt, 'storm') + throne(790, FL + 10, 1.05);
  g += seated(ASUR, 790, FL - 70, 0.42, true, { armF: -60 + sway(lt, 6, 3), armB: 8, eyeOpen: blink(lt) }, {}, MC.maroon);
  g += glow(790, 150, 90, 0.5 + 0.2 * Math.sin(lt * 3));
  [INDRA, VARUN, AGNI, DEVA4].forEach((o, i) => { const k = ease(prog(lt, 0.2 + i * 0.3, 1.2 + i * 0.3)); g += `<g transform="rotate(${-20 * k} ${200 + i * 130} ${FL + 10})">${lying(o, 200 + i * 130, FL + 10 + (i % 2) * 20, 0.32)}</g>`; });
  g += at(lt, 7.3, 190, 150, buffalo(0, 60, 0.4, lt)) + at(lt, 8.7, 400, 150, lion(0, 60, 0.4, lt)) + at(lt, 10.0, 600, 150, elephant(0, 60, 0.32, lt));
  return g;
});
// B 11.4–17.6  light from the gods' bodies, goddess is born
const B = mk((lt) => {
  let g = bgNight(lt);
  const src = [[140, 330, MC.pink], [300, 380, '#8ec5ff'], [660, 380, MC.saffron], [820, 330, '#9be58a']];
  const o = [BRAHMA, VISHNU, SHIVA, INDRA];
  src.forEach(([x, y, c], i) => { g += fig(o[i], x, y + 90, 0.3, i > 1, { armF: 8, armB: -6, eyeOpen: blink(lt + i) }); g += beam(x, y - 10, 480, 210, ease(prog(lt, 0.3 + i * 0.3, 2.6)), c); });
  const k = ease(prog(lt, 1.8, 3.2));
  g += glow(480, 210, 30 + 170 * k, k);
  if (lt > 3.0) g += fade(prog(lt, 3.0, 3.8), devi(480, FL + 30, 0.5 * (0.9 + 0.1 * prog(lt, 3, 4)), lt, 8, 8, 8));
  return g;
});
// C 17.6–24.2  title
const C = mk((lt) => {
  let g = dawnBg() + sunFace(480, 200, 70 + 3 * Math.sin(lt * 2)) + rays(480, 200, 130, lt);
  g += devi(480, FL + 55, 0.44, lt, 8, 8, 8, blink(lt));
  for (let i = 0; i < 4; i++) g += diya(70 + i * 70, FL + 40, 0.8, lt + i) + diya(890 - i * 70, FL + 40, 0.8, lt + i + 2);
  g += at(lt, 2.2, 480, 70, T(0, 0, 'शारदीय नवरात्रि', 58, MC.red));
  return g;
});
// D 24.2–36.3  Mahishasur grows powerful; heaven falls
const D = mk((lt) => {
  let g = '';
  if (lt < 9.8) {
    g = bgBattle(lt, 'storm') + army(-1, lt, FL - 40, 7, '#3a5a8a');
    const dx = lerp(0, -280, ease(prog(lt, 6.8, 9.5)));
    g = bgBattle(lt, 'storm') + `<g transform="translate(${dx},0)">${army(-1, lt, FL - 40, 7, '#3a5a8a')}</g>` + army(1, lt, FL - 40, 8, '#2b120a');
    g += fig(ASUR, lerp(1100, 560, ease(prog(lt, 0, 2.8))), FL + 50, 0.62, true, { armF: -80 + sway(lt, 8, 3), armB: -40, legSwing: walk(lt, lt < 2.8), eyeOpen: blink(lt) });
    g += at(lt, 3.3, 560, 90, chip(0, 0, 'महिषासुर', '#5a2a6a', 28));
  } else {
    g = heaven(lt) + throne(480, FL + 10, 1.2) + seated(ASUR, 480, FL - 80, 0.5, false, { armF: -70 + sway(lt, 6, 3), armB: 8, eyeOpen: blink(lt) }, {}, MC.maroon);
    g += fade(prog(lt, 9.8, 10.4), '') + at(lt, 10.0, 480, 70, T(0, 0, 'स्वर्ग पर राज', 36, '#5a2a6a'));
  }
  return g;
});
// E 36.3–46.3  gods wander on earth; wind, water, fire
const E = mk((lt) => {
  let g = bgForest(lt);
  DEVAS.forEach((o, i) => { const x = lerp(-60 - i * 90, 560 - i * 100, ease(prog(lt, 0, 9))); g += fig(o, x, FL + 50, 0.36, false, { armF: 8, armB: -6, headTilt: 14, legSwing: walk(lt, lt < 9, i), eyeOpen: blink(lt + i) }); });
  g += at(lt, 3.5, 250, 120, cloud(0, 0, 0.9, '#dfe9f5') + `<path d="M-70,30 q30,-20 60,0 t60,0" fill="none" stroke="#7aa8d8" stroke-width="5"/>`);
  g += at(lt, 4.7, 480, 120, `<path d="M0,-30 C20,0 26,20 0,30 C-26,20 -20,0 0,-30Z" fill="${MC.blue}" ${S(3)}/>` + fish(50, 10, 0.4, 0, MC.blue));
  g += at(lt, 5.9, 710, 130, fire(0, 30, 0.45, lt));
  return g;
});
// F 46.3–55.4  no army; go to the trinity
const F = mk((lt) => {
  let g = bgForest(lt);
  g += fade(1 - prog(lt, 2.2, 3.0), army(-1, lt, FL - 40, 4, '#7a6a5a') + at(lt, 0.4, 150, 300, `<path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="${MC.red}" stroke-width="12" stroke-linecap="round"/>`));
  const x = lerp(80, 330, ease(prog(lt, 3.6, 8.5)));
  DEVAS.slice(0, 3).forEach((o, i) => { g += fig(o, x - i * 70, FL + 50, 0.36, false, { armF: lt > 8.6 ? -100 : 8, armB: lt > 8.6 ? -100 : -6, legSwing: walk(lt, lt > 3.6 && lt < 8.5, i), eyeOpen: blink(lt + i) }); });
  if (lt > 3.9) [BRAHMA, VISHNU, SHIVA].forEach((o, i) => { g += fade(prog(lt, 3.9 + i * 0.4, 4.6 + i * 0.4), seated(o, 640 + i * 120, FL - 20, 0.36, true, { armF: -40, armB: 8, eyeOpen: blink(lt + i) }, {}, MC.red)); });
  return g;
});
// G 55.4–63.0  anger of Vishnu and Shiva
const G = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const an = prog(lt, 1.0, 3.0);
  g += `<g opacity="${an}">${[0, 1].map((i) => glow(i ? 780 : 480, 190, 90 + 10 * Math.sin(lt * 10), 0.5).replace('url(#glowY)', 'url(#fireg)')).join('')}</g>`;
  g += seated(BRAHMA, 270, FL - 20, 0.42, false, { armF: -40, armB: 8, eyeOpen: blink(lt) }, {}, MC.red);
  g += seated(VISHNU, 480, FL - 20, 0.46, false, { armF: -40 - 20 * an, armB: 8, eyeOpen: 0.5 }, {}, MC.red);
  g += seated(SHIVA, 700, FL - 20, 0.46, false, { armF: -40 - 20 * an, armB: 8, eyeOpen: 0.5 }, {}, MC.red);
  g += at(lt, 4.7, 480, 150, `<g>${rays(0, 0, 70, lt, MC.red, 12)}<circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 36, MC.red, 'Hind')}</g>`);
  DEVAS.slice(0, 2).forEach((o, i) => { g += fig(o, 90 + i * 70, FL + 55, 0.32, false, { armF: -100, armB: -100 }); });
  return g;
});
// H 63.0–74.3  tejas merges, goddess appears
const H_ = mk((lt) => {
  let g = bgNight(lt);
  const gods = [BRAHMA, VISHNU, SHIVA, INDRA, VARUN, AGNI];
  const cols = [MC.pink, '#8ec5ff', '#fff', MC.yellow, '#8ee0e0', MC.saffron];
  gods.forEach((o, i) => { const x = 110 + i * 148; g += fig(o, x, FL + 50, 0.3, false, { armF: -100, armB: -100, eyeOpen: 1 }); g += beam(x, FL - 70, 480, 190, ease(prog(lt, 0.3 + (i % 3) * 0.7, 4.8)), cols[i]); });
  const k = ease(prog(lt, 3.2, 6.0));
  g += glow(480, 190, 20 + 230 * k, k) + rays(480, 190, 260 * k, lt, '#fff', 16);
  if (lt > 8.4) g += fade(prog(lt, 8.4, 9.4), devi(480, lerp(FL + 90, FL + 30, ease(prog(lt, 8.4, 10))), 0.52, lt, 8, 8, 8));
  return g;
});
// I 74.3–80.5  Durga, all powers in one
const I = mk((lt) => {
  let g = bgNight(lt, 'stormg') + glow(480, 230, 260, 0.8) + rays(480, 230, 240, lt, MC.yellow, 18);
  g += devi(480, FL + 40, 0.5, lt, 8, 8, 8, blink(lt));
  const cols = [MC.pink, '#8ec5ff', '#fff', MC.yellow, '#8ee0e0', MC.saffron];
  cols.forEach((c, i) => { const a = lt * 1.2 + (i * Math.PI) / 3; g += `<circle cx="${480 + 260 * Math.cos(a)}" cy="${230 + 90 * Math.sin(a)}" r="14" fill="${c}" ${S(3)}/>`; });
  g += at(lt, 0.2, 480, 60, chip(0, 0, 'दुर्गा', MC.red, 32));
  return g;
});
// J 80.5–92.4  Devi Mahatmya book
const J = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(560, 200, 220, 0.6);
  g += book(560, 200, 1.5, 0.8 + 0.2 * Math.sin(lt * 2));
  g += seated(MUNI, 190, FL - 20, 0.42, false, { armF: -60 + sway(lt, 4, 3), armB: 20, eyeOpen: blink(lt) }, {}, MC.saffron);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'देवी माहात्म्य', MC.red, 28));
  for (let i = 0; i < 7; i++) g += at(lt, 9.0 + i * 0.2, 330 + i * 52, FL + 20, `<circle r="18" fill="${MC.red}" ${S(3)}/><text y="8" text-anchor="middle" font-family="NSB" font-weight="800" font-size="22" fill="#fff">१००</text>`.replace('१००', '१'));
  return g;
});
// K 92.4–104.5  weapons given
const K = mk((lt) => {
  let g = dawnBg() + glow(480, 220, 230, 0.5);
  const tms = [3.7, 5.85, 7.5, 9.2, 10.9], from = [[90, 110], [870, 110], [100, 300], [860, 300], [480, 40]];
  let wv = 0;
  tms.forEach((t, i) => { if (lt > t + 0.8) wv = i + 1; });
  g += devi(480, FL + 50, 0.62, lt, 8, 8, wv);
  tms.forEach((t, i) => {
    if (lt > t && lt < t + 0.8) { const k = ease(prog(lt, t, t + 0.8)); const [hx, hy] = handPos(480, FL + 50, 0.62, i); g += `<g transform="translate(${lerp(from[i][0], hx, k)},${lerp(from[i][1], hy, k)}) rotate(${lerp(40, ((-172 + i * (164 / 7)) + 90), k)}) scale(${lerp(2, 0.84, k)})">${WEAP[i]}</g>`; }
  });
  return g;
});
// L 104.5–112.2  lion from the Himalaya
const L = mk((lt) => {
  let g = bgHim();
  const lx = lerp(1150, 480, ease(prog(lt, 0.2, 3.3)));
  g += lion(lx, FL + 50, 0.85, lt, true);
  const m = ease(prog(lt, 3.5, 5.2));
  g += devi(480, lerp(FL - 260, FL - 70, m), 0.4, lt, 8, 8, 8);
  if (lt > 3.4) g += glow(480, FL - 130, 150 * m, 0.4 * m);
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'हिमालय', MC.blue, 26));
  return g;
});
// M 112.2–119.3  many arms
const M = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.6) + rays(480, 230, 230, lt, MC.saffron, 16);
  const v = clamp((lt - 0.5) / 4.0) * 10;
  g += devi(480, FL + 50, 0.55, lt, 10, Math.floor(v), Math.floor(v), blink(lt));
  return g;
});
// N 119.3–125.5  roar
const N = mk((lt) => {
  let g = bgPlain('#e8c9a0') + `<rect width="${W}" height="${H}" fill="url(#stormg)" opacity="${0.5 * prog(lt, 0.5, 2)}"/>`;
  g = `<g transform="translate(${2.5 * Math.sin(lt * 50)},${2.5 * Math.cos(lt * 47)})">${g}` + mountains();
  for (let i = 0; i < 4; i++) { const r = ((lt * 220 + i * 90) % 360); g += `<circle cx="300" cy="260" r="${40 + r}" fill="none" stroke="${MC.red}" stroke-width="6" opacity="${(1 - r / 360).toFixed(2)}"/>`; }
  g += lion(700, FL + 50, 0.75, lt, true) + devi(300, FL + 50, 0.6, lt, 8, 8, 8, 1) + `</g>`;
  return g;
});
// O 125.5–132.0  Mahishasur rushes in with an army
const O = mk((lt) => {
  let g = bgBattle(lt, 'storm') + lion(70, FL + 50, 0.42, lt, false) + devi(220, FL + 50, 0.5, lt, 8, 8, 8);
  const x = lerp(1250, 700, ease(prog(lt, 0.3, 4.2)));
  g += `<g transform="translate(${x - 700},0)">${army(1, lt, FL - 40, 10, '#2b120a')}</g>`;
  g += fig(ASUR, x, FL + 50, 0.62, true, { armF: -80 + sway(lt, 8, 3), armB: -40, legSwing: walk(lt, lt < 4.2), eyeOpen: blink(lt) });
  if (lt > 4.5) g += at(lt, 4.5, 480, 200, `<g stroke="${INK}" stroke-width="10" stroke-linecap="round"><line x1="-50" y1="-50" x2="50" y2="50" stroke="${MC.yellow}"/><line x1="50" y1="-50" x2="-50" y2="50" stroke="${MC.yellow}"/></g>` + rays(0, 0, 70, lt, MC.red, 10));
  return g;
});
// P 132.0–140.0  army from her breath, generals fall
const P = mk((lt) => {
  let g = bgBattle(lt, 'storm') + devi(190, FL + 50, 0.55, lt, 8, 8, 8);
  g += puff(300, 330, prog(lt, 0.3, 1.6));
  for (let i = 0; i < 8; i++) { const t0 = 0.8 + i * 0.35; if (lt > t0) { const x = 330 + (i % 4) * 60 + 20 * ease(prog(lt, t0, t0 + 1.5)), y = FL + 30 + Math.floor(i / 4) * 40; g += fade(prog(lt, t0, t0 + 0.4), fig({ skin: '#e8b070', crown: 'none', dhoti: MC.saffron, uttariya: MC.red }, x, y, 0.26, false, { armF: -100 + sway(lt, 10, 6 + i), armB: -6 })); } }
  [0, 1, 2].forEach((i) => { const t0 = 3.7 + i * 1.0; const k = ease(prog(lt, t0, t0 + 0.7)); const x = 650 + i * 110; g += `<g transform="rotate(${-88 * k} ${x} ${FL + 40})">${fig(ASUR, x, FL + 40, 0.34, true, { armF: -60, armB: 8 })}</g>`; });
  return g;
});
// Q 140.0–149.0  Mahishasur shape-shifts
const Q = mk((lt) => {
  let g = bgBattle(lt, 'storm') + devi(190, FL + 50, 0.55, lt, 8, 8, 8) + lion(70, FL + 50, 0.4, lt);
  const k = Math.floor((lt - 4.5) / 1.1);
  const px = 700, py = FL + 50;
  if (lt < 4.5) g += fig(ASUR, lerp(1100, px, ease(prog(lt, 2.0, 4.2))), py, 0.6, true, { armF: -80, armB: -40, legSwing: walk(lt, lt < 4.2), eyeOpen: 1 });
  else {
    const j = Math.min(3, k), local = (lt - 4.5) - j * 1.1;
    g += [buffalo(px, py, 0.7, lt, true), lion(px, py, 0.75, lt, true), fig(ASUR, px, py, 0.6, true, { armF: -80, armB: -40 }), elephant(px, py, 0.55, lt, true)][j];
    g += puff(px, py - 100, prog(local, 0, 0.6)) + puff(px, py - 100, 1);
  }
  return g;
});
// R 149.0–158.9  she recognises him; trishul ends it
const R = mk((lt) => {
  let g = bgBattle(lt, 'storm') + lion(70, FL + 50, 0.4, lt);
  const dead = prog(lt, 6.4, 7.4);
  g += devi(200, FL + 50, 0.58, lt, 8, 8, 7, lt < 3 ? 1 : 1);
  if (lt > 5.9) { const k = ease(prog(lt, 5.9, 6.4)); g += `<g transform="translate(${lerp(260, 640, k)},${lerp(230, FL - 50, k)}) rotate(75) scale(1.3)">${W_TRI}</g>`; }
  g += fade(1 - dead, buffalo(700, FL + 50, 0.75 - 0.1 * dead, lt, true));
  if (lt > 6.3) g += glow(700, FL - 60, 60 + 140 * prog(lt, 6.3, 7.8), 1 - prog(lt, 7.2, 8.6)) + rays(700, FL - 60, 150 * prog(lt, 6.3, 7.5), lt, '#fff', 12);
  if (lt < 4.5) g += at(lt, 1.0, 440, 160, `<g><ellipse rx="40" ry="22" fill="${MC.cream}" ${S(3)}/><circle r="12" fill="${INK}"/></g>`);
  return g;
});
// S 158.9–163.3  gods return to heaven
const S_ = mk((lt) => {
  let g = heaven(lt) + glow(480, 200, 200, 0.5) + devi(480, FL + 50, 0.5, lt, 8, 8, 8);
  DEVAS.forEach((o, i) => { const x = lerp(i < 2 ? -80 : 1040, i < 2 ? 130 + i * 90 : 790 + (i - 2) * 90, ease(prog(lt, 0, 2.2))); g += fig(o, x, FL + 55, 0.34, i > 1, { armF: lt > 2.3 ? -100 : 8, armB: lt > 2.3 ? -100 : -6, legSwing: walk(lt, lt < 2.2, i) }); });
  g += petals(lt, 5, 24);
  return g;
});
// T 163.3–170.7  two versions: Devi Mahatmya
const T_ = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(200, 220, 150, 0.5) + book(200, 200, 1.0, 0.5);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'कथा के दो रूप', MC.red, 28));
  [[640, 150, MC.pink], [800, 150, '#8ec5ff'], [640, 300, MC.yellow], [800, 300, MC.saffron]].forEach(([x, y, c], i) => { const k = ease(prog(lt, 2.8 + i * 0.2, 5.5)); g += `<circle cx="${lerp(x, 720, k)}" cy="${lerp(y, 225, k)}" r="${22 - 6 * k}" fill="${c}" ${S(3)}/>`; });
  if (lt > 5.6) g += glow(720, 225, 80, 0.8) + fig(DEVI, 720, FL + 50, 0.45, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  return g;
});
// U 170.7–182.2  boon: no man can kill; so a woman's shakti
const U = mk((lt) => {
  let g = bgForest(lt);
  g += seated(ASUR, 190, FL - 20, 0.42, false, { armF: -80, armB: -80, eyeOpen: 0.08 }, {}, MC.maroon);
  g += seated(BRAHMA, 760, FL - 20, 0.42, true, { armF: lt > 2.5 ? -70 : 8, armB: 8, eyeOpen: blink(lt) }, {}, MC.red);
  if (lt > 2.4) g += glow(470, 260, 70 * pop(lt, 2.4), 0.8) + at(lt, 2.4, 470, 260, `<circle r="24" fill="${MC.yellow}" ${S(3)}/>`);
  if (lt < 7.3) { g += fig(MAN, 480, FL + 45, 0.4, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }); g += at(lt, 3.8, 480, 190, `<path d="M-45,-45 L45,45 M45,-45 L-45,45" stroke="${MC.red}" stroke-width="14" stroke-linecap="round"/>`); }
  else g += glow(480, 230, 150 * prog(lt, 7.3, 8.2), 1) + fade(prog(lt, 7.5, 8.2), devi(480, FL + 50, 0.52, lt, 8, 8, 8));
  return g;
});
// V 182.2–188.9  nine nights, tenth day
const V = mk((lt) => {
  const k = ease(prog(lt, 5.7, 6.7));
  let g = bgNight(lt) + `<rect width="${W}" height="${H}" fill="url(#dawn)" opacity="${k}"/>`;
  g += `<g opacity="${1 - k}">${ninemoons(lt, 0.3, 0.25)}</g>`;
  g += `<rect x="0" y="${FL + 20}" width="${W}" height="${H}" fill="${MC.saffron}"/>`;
  if (k > 0) g += sunFace(480, 380 - 160 * k, 70) + rays(480, 380 - 160 * k, 140, lt, MC.yellow, 14);
  g += at(lt, 2.0, 480, 270, chip(0, 0, 'नौ रातें', MC.blue, 28));
  return g;
});
// W 188.9–196.5  days count not in the text; later tradition
const W_ = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(220, 200, 170, 0.5) + book(220, 200, 1.1, 0.5);
  for (let i = 0; i < 9; i++) g += at(lt, 0.3 + i * 0.1, 330 + (i % 5) * 60, 110 + Math.floor(i / 5) * 60, moon(0, 0, 18, 0.3));
  g += at(lt, 1.4, 480, 150, `<path d="M-200,-70 L200,70 M200,-70 L-200,70" stroke="${MC.red}" stroke-width="12" stroke-linecap="round" opacity=".85"/>`).replace('scale', 'scale');
  if (lt > 4.2) { const ppl = [MAN, WOMAN, { ...MAN, beard: true }, { ...WOMAN, skin: '#eab88a' }]; ppl.forEach((p, i) => { g += fade(prog(lt, 4.2 + i * 0.4, 4.8 + i * 0.4), fig(p, 280 + i * 130, FL + 50, 0.34, false, { armF: -60, armB: 8, eyeOpen: blink(lt + i) })) + diya(280 + i * 130 + 46, FL + 40, 0.5, lt + i); }); g += at(lt, 4.4, 480, 80, chip(0, 0, 'बाद की परंपरा', MC.green, 24)); }
  return g;
});
// X 196.5–202.5  nine forms
const nineRow = (lt: number, t0: number, gap: number, hi: (i: number) => number, sc = 0.38) => {
  const cols = [MC.white, MC.cream, MC.yellow, MC.saffron, MC.green, MC.red, '#3a2a4a', MC.white, MC.pink];
  let g = '';
  for (let i = 0; i < 9; i++) if (lt > t0 + i * gap) g += fade(prog(lt, t0 + i * gap, t0 + i * gap + 0.3), smallDevi(70 + i * 102, FL + 70, sc * (1 + 0.15 * hi(i)), cols[i], lt, hi(i)));
  return g;
};
const X = mk((lt) => {
  let g = bgPlain('#f7e2b0') + `<rect x="30" y="${FL - 20}" width="900" height="8" fill="url(#tri)"/>`;
  g += nineRow(lt, 0.7, 0.35, () => 0);
  g += at(lt, 4.1, 480, 120, T(0, 0, 'नवदुर्गा', 62, MC.red)) + glow(480, 250, 160, 0.3);
  return g;
});
// Y 202.5–215.6  nine names lit one by one
const Y = mk((lt) => {
  const tm = [0.3, 1.2, 2.2, 3.2, 4.4, 5.3, 6.2, 7.4, 8.4];
  const cur = (i: number) => { const a = tm[i]; const b = i < 8 ? tm[i + 1] : 99; return lt > a && lt < b ? 1 : 0; };
  let g = bgPlain('#f7e2b0') + `<rect x="30" y="${FL - 20}" width="900" height="8" fill="url(#tri)"/>`;
  g += nineRow(lt, 0, 0, (i) => cur(i));
  const sym = [
    () => `<path d="M-40,40 L0,-30 L40,40Z" fill="#8aa0c0" ${S(3)}/>`, () => `<circle r="26" fill="none" stroke="${MC.red}" stroke-width="8" stroke-dasharray="4 8"/>`, () => moon(0, 0, 26, 0.3),
    () => `<circle r="28" fill="${MC.saffron}" ${S(3)}/>`, () => `<circle r="22" fill="${MC.yellow}" ${S(3)}/><circle cx="14" cy="-18" r="10" fill="${MC.skin}" ${S(2)}/>`, () => `<g transform="rotate(35)">${W_SWD.replace(/<rect.*?\/>/, '')}</g>`,
    () => `<path d="M0,-30 C26,0 30,26 0,36 C-30,26 -26,0 0,-30Z" fill="#3a2a4a" ${S(3)}/>`, () => cloud(0, 0, 0.35), () => lotus(0, 24, 0.4),
  ];
  for (let i = 0; i < 9; i++) if (cur(i)) g += `<g transform="translate(${70 + i * 102},${FL - 140})">${sym[i]()}</g>`;
  return g;
});
// Z 215.6–225.0  day 1 / 2 / 9
const Z = mk((lt) => {
  let g = '';
  if (lt < 3.9) { g = bgHim() + devi(480, FL + 50, 0.42, lt, 4, 4, 2); g += at(lt, 0.4, 480, 60, chip(0, 0, 'दिन १ · शैलपुत्री', MC.green, 26)); }
  else if (lt < 7.6) { g = bgForest(lt) + glow(480, 240, 150 + 10 * Math.sin(lt * 3), 0.5) + seated(DEVI, 480, FL - 40, 0.5, false, { armF: -90, armB: -90, eyeOpen: 0.08 }, {}, MC.saffron); g += `<circle cx="590" cy="${FL - 70}" r="26" fill="none" stroke="${MC.red}" stroke-width="8" stroke-dasharray="4 8"/>`; g += at(lt, 4.0, 480, 60, chip(0, 0, 'दिन २ · तपस्या', MC.red, 26)); }
  else { g = bgPlain('#fdecc4') + glow(480, 220, 230, 0.7) + rays(480, 220, 220, lt, MC.yellow, 16) + lotus(480, FL + 30, 1.6) + devi(480, FL - 10, 0.5, lt, 4, 4, 4, blink(lt)); g += at(lt, 7.8, 480, 60, chip(0, 0, 'दिन ९ · सिद्धि', MC.saffron, 26)); }
  return g;
});
// AA 225.0–235.0  Devi Kavach and Chandi path
const AA = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  if (lt < 6.0) { g += glow(480, 200, 200, 0.6) + book(480, 200, 1.4, 0.8); for (let i = 0; i < 9; i++) g += at(lt, 0.5 + i * 0.45, 180 + i * 75, FL - 10, diya(0, 0, 0.7, lt + i)); g += at(lt, 0.3, 480, 60, chip(0, 0, 'देवी कवच', MC.red, 28)); }
  else { g += pic(220, 270, 1.3, lt) + seated(MAN, 650, FL - 20, 0.45, false, { armF: -60 + sway(lt, 4, 3), armB: -50, headTilt: 10, eyeOpen: blink(lt) }, {}, MC.saffron) + book(740, FL - 140, 0.4, 0.4) + diya(450, FL + 30, 1, lt) + diya(540, FL + 30, 1, lt + 1); g += at(lt, 6.2, 480, 60, chip(0, 0, 'चंडी पाठ', MC.red, 28)); }
  return g;
});
// AB 235.0–242.5  nine nights; autumn
const AB = mk((lt) => {
  if (lt < 3.7) return bgNight(lt) + ninemoons(lt, 0.4, 0.3) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  return bgForest(lt) + leaves(lt, 9, 26) + at(lt, 3.8, 480, 60, chip(0, 0, 'शरद ऋतु', '#b8541e', 28));
});
// AC 242.5–257.3  four times a year, aarti, path
const AC = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  if (lt < 6.8) {
    const lit = (i: number) => (lt > 2.9 && (i === 0 || i === 2) ? 1 : 0);
    ['वसंत', 'चैत्र', 'आषाढ़', 'शारदीय'].forEach((_, i) => { g += at(lt, 0.3 + i * 0.35, 190 + i * 195, 280, diya(0, 0, 1.8, lt + i) + (lit(i) ? glow(0, -60, 100, 0.8) : '')); });
    g += at(lt, 0.2, 480, 70, T(0, 0, '४', 60, MC.red));
  } else if (lt < 11.3) {
    g += pic(740, 270, 1.4, lt) + fig(WOMAN, 330, FL + 45, 0.5, false, { armF: -80 + 20 * Math.sin(lt * 3), armB: -80, eyeOpen: blink(lt) }) + thali(430 + 18 * Math.sin(lt * 3), 255 + 12 * Math.cos(lt * 3), lt) + petals(lt, 4, 14);
  } else {
    g += glow(480, 200, 160, 0.4) + seated(MAN, 400, FL - 20, 0.5, false, { armF: -60 + sway(lt, 4, 3), armB: -50, headTilt: 8, eyeOpen: blink(lt) }, {}, MC.saffron) + book(520, FL - 150, 0.5, 0.5) + diya(250, FL + 30, 1, lt) + diya(650, FL + 30, 1, lt + 1);
  }
  return g;
});
// AD 257.3–270.3  this year's dates
const AD = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + moon(150, 120, 40, 0.5);
  if (lt < 9.0) g += calendar(480, 250, 1.6, [10], lt);
  else g += calendar(280, 250, 1.1, [10], lt) + calendar(680, 250, 1.1, [11], lt);
  g += at(lt, 3.8, 480, 56, chip(0, 0, '३० सितंबर / १ अक्टूबर', MC.red, 24));
  return g;
});
// AE 270.3–279.7  Mysuru
const AE = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#3a1f24"/>` + palace(480, FL - 10, 1.05);
  for (let i = 0; i < 28; i++) g += `<circle cx="${190 + i * 20}" cy="${FL - 10 - 220 * 1.05 + (i % 2) * 6}" r="4" fill="${MC.yellow}" opacity="${(0.5 + 0.5 * Math.sin(lt * 4 + i)).toFixed(2)}"/>`;
  g += glow(480, 190, 260 * prog(lt, 4.4, 6.5) + 120, 0.45);
  if (lt > 4.4) g += elephant(lerp(-200, 1100, prog(lt, 4.4, 14)), FL + 80, 0.5, lt) + elephant(lerp(-420, 880, prog(lt, 4.4, 14)), FL + 80, 0.45, lt);
  g += at(lt, 0.3, 480, 56, chip(0, 0, 'मैसूर', MC.yellow, 28));
  return g;
});
// AF 279.7–285.2  Chamundi hill
const AF = mk((lt) => {
  let g = dawnBg() + `<path d="M120,${FL + 10} Q480,70 840,${FL + 10}Z" fill="#9a8a5a" ${S(5)}/>` + temple(480, 262, 0.38) + glow(480, 190, 80 + 10 * Math.sin(lt * 3), 0.6);
  g += fig(DEVI, 330, FL + 55, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + lion(640, FL + 45, 0.5, lt, true);
  g += at(lt, 0.3, 480, 56, chip(0, 0, 'चामुंडी पहाड़ी', MC.red, 26));
  return g;
});
// AG 285.2–293.0  garba
const AG = mk((lt) => {
  let g = bgNight(lt, 'stormg') + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#5a2a3a"/>`;
  const cols = [MC.red, MC.yellow, MC.green, MC.pink, MC.blue, MC.saffron];
  const items: [number, number, number, number][] = [];
  for (let i = 0; i < 6; i++) { const a = lt * 0.8 + (i * 2 * Math.PI) / 6; items.push([480 + 330 * Math.cos(a), FL + 25 + 55 * Math.sin(a), Math.sin(a), Math.cos(a)]); }
  items.sort((p, q) => p[2] - q[2]);
  g += `<g>${diya(480, FL + 20, 1.6, lt)}</g>`;
  items.forEach(([x, y, d, c], i) => { g += fig({ ...(i % 2 ? WOMAN : MAN), skin: '#d9915a', uttariya: cols[i % 6], dhoti: i % 2 ? cols[(i + 2) % 6] : MC.white }, x, y, 0.3 + 0.04 * d, c > 0, { armF: -90 + 20 * Math.sin(lt * 6 + i), armB: -70 + 20 * Math.cos(lt * 6 + i), legSwing: 8 * Math.sin(lt * 8 + i) }); });
  g += at(lt, 0.4, 480, 56, chip(0, 0, 'गुजरात', MC.yellow, 28));
  return g;
});
// AH 293.0–302.5  Mahalaya
const AH = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#dawn)"/><rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#2f6fb5"/>` + sunFace(850, 300, 50);
  for (let i = 0; i < 5; i++) g += `<path d="M${40 + i * 190},${FL + 20 + (i % 2) * 40} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`;
  [MAN, WOMAN, { ...MAN, beard: true }].forEach((p, i) => { g += fig(p, 150 + i * 110, FL + 55, 0.38, false, { armF: -100, armB: -100, headTilt: -10, eyeOpen: blink(lt + i) }); });
  const k = ease(prog(lt, 3.8, 8.5));
  g += glow(640, lerp(60, 230, k), 120, k) + fade(k, fig(DEVI, 640, lerp(130, 400, k), 0.4, false, { armF: 8, armB: -6 })) + (k > 0 ? lion(780, lerp(160, 430, k), 0.35, lt, true) : '');
  g += at(lt, 0.4, 480, 56, chip(0, 0, 'महालया', MC.red, 28));
  return g;
});
// AI 302.5–312.2  Durga Puja pandal, family, farewell
const AI = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += `<path d="M120,${FL} L120,200 L480,90 L840,200 L840,${FL}Z" fill="${MC.red}" ${S(5)}/><path d="M140,${FL} L140,215 L480,115 L820,215 L820,${FL}Z" fill="${MC.yellow}" ${S(3)}/>`;
  for (let i = 0; i < 12; i++) g += `<circle cx="${160 + i * 58}" cy="${200 - Math.abs(i - 5.5) * 12 + 30}" r="9" fill="${i % 2 ? MC.saffron : MC.pink}" ${S(2)}/>`;
  const slide = ease(prog(lt, 6.9, 9.2));
  g += `<g transform="translate(${160 * slide},0)">` + lion(480, FL + 40, 0.55, lt, true) + devi(480, FL - 40, 0.36, lt, 8, 8, 8);
  const kids = [{ skin: '#e8b070', crown: 'king', dhoti: MC.green, uttariya: MC.red }, { skin: '#f0c28e', crown: 'king', dhoti: MC.red, uttariya: MC.yellow }, { ...DEVI, dhoti: MC.pink }, { ...DEVI, dhoti: MC.white }];
  kids.forEach((o, i) => { g += fig(o, 280 + i * 130 + (i > 1 ? 160 : 0) - 130 * (i > 1 ? 0 : 0), FL + 60, 0.22, false, { armF: 8, armB: -6 }); });
  g += `</g>`;
  if (lt > 6.9) { g += petals(lt, 11, 24); g += fig(WOMAN, 80, FL + 55, 0.34, false, { armF: -100 + 20 * Math.sin(lt * 6), armB: -6 }) + fig(MAN, 150, FL + 55, 0.34, false, { armF: -100 + 20 * Math.sin(lt * 6 + 1), armB: -6 }); }
  g += at(lt, 0.3, 480, 56, chip(0, 0, 'दुर्गा पूजा', MC.red, 28));
  return g;
});
// AJ 312.2–318.9  Golu
const AJ = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  for (let r = 0; r < 4; r++) { const y = 150 + r * 62; g += `<rect x="${140 + r * 30}" y="${y}" width="${680 - r * 60}" height="30" fill="${MC.red}" ${S(4)}/><rect x="${140 + r * 30}" y="${y}" width="${680 - r * 60}" height="10" fill="url(#tri)"/>`; const n = 8 - r * 1; for (let i = 0; i < n; i++) { const x = 170 + r * 30 + i * ((620 - r * 60) / (n - 1)); const t0 = 0.4 + r * 0.9 + i * 0.1; if (lt > t0) g += `<g transform="translate(${x},${y}) scale(${pop(lt, t0)})">${dolls(0, 0, 0.7, [MC.green, MC.saffron, MC.blue, MC.pink][(i + r) % 4])}</g>`; } }
  g += at(lt, 0.3, 480, 56, chip(0, 0, 'गोलू', MC.red, 30)) + diya(110, FL + 40, 1, lt) + diya(850, FL + 40, 1, lt + 1);
  return g;
});
// AK 318.9–328.5  fasting and kanya pujan
const AK = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  if (lt < 3.4) {
    g += seated(MAN, 330, FL - 20, 0.5, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + `<ellipse cx="640" cy="${FL + 20}" rx="90" ry="22" fill="${MC.yellow}" ${S(4)}/>` + [0, 1, 2, 3].map((i) => `<circle cx="${590 + i * 34}" cy="${FL + 6}" r="${14 - i}" fill="${[MC.red, MC.saffron, MC.green, MC.pink][i]}" ${S(3)}/>`).join('') + diya(790, FL + 30, 1.1, lt);
    g += at(lt, 0.4, 480, 80, `${T(0, 0, '९ दिन', 48, MC.red)}`);
  } else {
    g += glow(480, 220, 190, 0.35) + fig(WOMAN, 130, FL + 55, 0.46, false, { armF: lt > 4 ? -80 : 8, armB: -50, headTilt: 14, eyeOpen: blink(lt) }) + thali(260, FL - 20, lt);
    for (let i = 0; i < 5; i++) { const t0 = 3.6 + i * 0.4; if (lt > t0) g += fade(prog(lt, t0, t0 + 0.4), seated({ ...WOMAN, skin: ['#d9915a', '#eab88a', '#c98a5a', '#e0a06a', '#f0c28e'][i], dhoti: [MC.red, MC.yellow, MC.pink, MC.green, MC.saffron][i] }, 400 + i * 110, FL + 10, 0.24, false, { armF: -50, armB: -50, eyeOpen: 1 }, {}, MC.saffron) + (lt > 5 ? `<g transform="translate(${400 + i * 110},${FL - 80}) scale(.5)">${lotus(0, 0, 0.3)}</g>` : '')); }
    if (lt > 7.7) g += at(lt, 7.7, 480, 70, chip(0, 0, 'कन्या पूजन', MC.red, 28));
  }
  return g;
});
// AL 328.5–343.0  clay from many places
const AL = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  const cols = ['#a0603a', '#7a4a2a', '#c98a5a', '#8a6a3a'];
  g += `<g transform="translate(480,${FL + 20})"><path d="M-120,0 C-120,-70 -60,-130 0,-130 C60,-130 120,-70 120,0Z" fill="#a0603a" ${S(5)}/>${prog(lt, 9, 12) > 0 ? fade(prog(lt, 9, 12), `<g transform="translate(0,-120) scale(.5)">${fig(DEVI, 0, 0, 1, false, { armF: 8, armB: -6 })}</g>`) : ''}</g>`;
  [0, 1, 2, 3].forEach((i) => { const t0 = 4.5 + i * 1.0; const k = ease(prog(lt, t0, t0 + 1.4)); if (lt > t0 - 0.2) { const px = lerp(110 + i * 230, 480, k), py = lerp(160 + (i % 2) * 40, FL - 80, k); g += `<g transform="translate(${px},${py}) rotate(${k * 30})"><path d="M-30,-20 Q-40,30 -20,40 L20,40 Q40,30 30,-20Z" fill="${MC.maroon}" ${S(4)}/><ellipse cy="-20" rx="30" ry="9" fill="${cols[i]}" ${S(3)}/></g>`; } });
  g += seated(MAN, 130, FL + 10, 0.4, false, { armF: -40, armB: 20, eyeOpen: blink(lt) }, {}, MC.saffron);
  if (lt > 11.1) g += `<g transform="translate(790,${FL - 30}) scale(.8)"><path d="M-70,0 L-70,-80 L0,-130 L70,-80 L70,0Z" fill="#c98a5a" ${S(4)}/><rect x="-18" y="-50" width="36" height="50" fill="#2b170a"/></g>` + glow(790, FL - 90, 70, 0.5);
  g += at(lt, 0.3, 480, 56, chip(0, 0, 'बंगाल की मिट्टी', '#8a5a2b', 26));
  return g;
});
// AM 343.0–348.6  no one big or small
const AM = mk((lt) => {
  let g = bgPlain('#fdecc4') + glow(480, 230, 230, 0.6) + rays(480, 230, 210, lt, MC.yellow, 14);
  g += devi(480, FL - 10, 0.4, lt, 8, 8, 8, blink(lt));
  const ppl = [{ ...MAN, uttariya: MC.red }, WOMAN, { ...MAN, beard: true, skin: '#c98a5a' }, { ...WOMAN, skin: '#eab88a' }, { ...MAN, skin: '#a8683a', dhoti: MC.saffron }].slice(0, 4);
  ppl.forEach((p, i) => { const x = [110, 240, 710, 840, 980][i]; g += fade(prog(lt, 0.4 + i * 0.35, 1 + i * 0.35), fig(p, x, FL + 70, 0.32, false, { armF: -100, armB: -100, headTilt: 12 + 4 * Math.sin(lt * 2 + i), eyeOpen: blink(lt + i) })); });
  return g;
});
// AN 348.6–357.5  Vijayadashami
const AN = mk((lt) => {
  let g = dawnBg() + sunFace(480, 180, 70 + 3 * Math.sin(lt * 2)) + rays(480, 180, 140, lt, MC.yellow, 16);
  g += lion(480, FL + 55, 0.7, lt, true) + devi(480, FL - 55, 0.34, lt, 8, 8, 8);
  g += `<line x1="140" y1="${FL + 60}" x2="140" y2="150" ${S(6)}/><path d="M140,150 Q${200 + 10 * Math.sin(lt * 4)},170 230,190 Q190,210 140,220Z" fill="${MC.saffron}" ${S(3)}/>`;
  if (lt > 5.3) { const x = lerp(780, 920, prog(lt, 5.3, 8.8)); g += fig(MAN, x, FL + 55, 0.36, false, { armF: -30, armB: 10, legSwing: walk(lt, lt < 8.8), eyeOpen: 1 }); }
  g += at(lt, 0.3, 480, 56, chip(0, 0, 'विजयादशमी', MC.red, 30));
  return g;
});
// AO 357.5–362.9  first letter
const AO = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 180, 0.4);
  g += seated(MUNI, 250, FL - 20, 0.5, false, { armF: -40 + sway(lt, 6, 3), armB: 8, eyeOpen: blink(lt) }, {}, MC.saffron);
  g += seated({ ...MAN, skin: '#e8b070' }, 640, FL - 20, 0.3, true, { armF: -70 + sway(lt, 8, 5), armB: -40, headTilt: 12, eyeOpen: blink(lt + 1) }, {}, MC.saffron);
  g += `<g transform="translate(470,${FL - 60}) rotate(-8)"><rect x="-70" y="-50" width="140" height="100" rx="8" fill="#2b2b2b" ${S(4)}/>${at(lt, 1.8, 0, 22, T(0, 0, 'अ', 80, '#fff', 'NSB'))}</g>`;
  return g;
});
// AP 362.9–370.5  many lights join, darkness loses
const AP = mk((lt) => {
  const k = ease(prog(lt, 0.3, 4.2)), d = prog(lt, 4.6, 7.0);
  let g = bgNight(lt) + `<rect width="${W}" height="${H}" fill="url(#dawn)" opacity="${d}"/>`;
  for (let i = 0; i < 3; i++) g += `<g opacity="${(1 - d).toFixed(2)}">${cloud(160 + i * 320 + lt * 6, 110 + 30 * (i % 2), 1.3, '#2a2346')}</g>`;
  const r = rnd(7);
  for (let i = 0; i < 9; i++) { const x0 = 80 + r() * 800, y0 = 300 + r() * 120; g += diya(lerp(x0, 480, k), lerp(y0, 250, k), 0.8 + 0.5 * k, lt + i); }
  g += glow(480, 230, 40 + 260 * k, k) + rays(480, 230, 300 * k, lt, '#fff', 16);
  g += `<rect x="0" y="${FL + 20}" width="${W}" height="${H}" fill="${MC.saffron}" opacity=".9"/>`;
  return g;
});
// AQ 370.5–380.2  teaser: tenth day, Ram vs Ravan
const AQ = mk((lt) => {
  let g = bgBattle(lt) + sunFace(480, 150, 60) + rays(480, 150, 120, lt, MC.yellow, 14);
  if (lt < 5.3) { g += lion(480, FL + 50, 0.6, lt, true) + devi(480, FL - 40, 0.28, lt, 8, 8, 8); }
  else {
    g += fade(prog(lt, 5.3, 6.0), fig(RAMX, 200, FL + 55, 0.55, false, { armF: -30, armB: 10, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185) rotate(-90)"><g transform="translate(0,-108)">${bowShape(330, 110)}</g></g>` }));
    if (lt > 7.0) { const k = fade(prog(lt, 7.0, 7.7), fig(RAVAN, 720, FL + 55, 0.55, true, { armF: -50, armB: -30, eyeOpen: 1 })); g += k; for (let i = 0; i < 9; i++) { const a = (-65 + i * 16) * Math.PI / 180; g += `<circle cx="${(720 + Math.sin(a) * 90).toFixed(0)}" cy="${(FL - 250 - Math.cos(a) * 36 + (i % 2) * 24).toFixed(0)}" r="20" fill="#3d4a6a" ${S(3)} opacity="${prog(lt, 7.0, 7.7)}"/>`; } }
    g += at(lt, 5.4, 480, 56, chip(0, 0, 'दशहरा', MC.red, 30));
  }
  return g;
});
// AR 380.2–388.9  burning effigy; the question
const AR = mk((lt) => {
  let g = bgNight(lt, 'stormg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  g += effigy(480, FL + 30, 0.62, lt, clamp(prog(lt, 0.3, 3.5)));
  g += glow(480, 250, 220 * prog(lt, 0.3, 3.0), 0.35);
  g += at(lt, 2.4, 790, 160, `<circle r="60" fill="${MC.cream}" ${S(4)}/>${T(0, 28, '?', 90, MC.red, 'Hind')}`);
  g += `<g opacity=".9">${fig(RAMX, 160, FL + 60, 0.38, false, { armF: -30, armB: 10 })}</g>`;
  return g;
});
// AS 388.9–397.3  comment question; Jai Mata Di
const AS = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  if (lt < 5.4) {
    g += pic(260, 260, 1.4, lt) + seated(WOMAN, 560, FL - 20, 0.42, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + seated({ ...MAN, skin: '#e8b070' }, 720, FL - 20, 0.3, true, { armF: -80, armB: -60 }, {}, MC.saffron) + diya(430, FL + 30, 1.1, lt) + diya(850, FL + 30, 1.1, lt + 1);
    g += at(lt, 0.4, 600, 100, `<g><circle r="46" fill="${MC.cream}" ${S(4)}/>${T(0, 30, '?', 68, MC.red, 'Hind')}</g>`);
  } else {
    g += rays(480, 230, 220, lt, MC.saffron, 16) + lion(480, FL + 60, 0.7, lt, true) + devi(480, FL - 45, 0.34, lt, 8, 8, 8) + at(lt, 5.5, 480, 70, T(0, 0, 'जय माता दी', 56, MC.red)) + petals(lt, 7, 30);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 11.4, A], [11.4, 17.6, B], [17.6, 24.2, C], [24.2, 36.3, D], [36.3, 46.3, E], [46.3, 55.4, F], [55.4, 63.0, G], [63.0, 74.3, H_], [74.3, 80.5, I],
  [80.5, 92.4, J], [92.4, 104.5, K], [104.5, 112.2, L], [112.2, 119.3, M], [119.3, 125.5, N], [125.5, 132.0, O], [132.0, 140.0, P], [140.0, 149.0, Q],
  [149.0, 158.9, R], [158.9, 163.3, S_], [163.3, 170.7, T_], [170.7, 182.2, U], [182.2, 188.9, V], [188.9, 196.5, W_], [196.5, 202.5, X], [202.5, 215.6, Y],
  [215.6, 225.0, Z], [225.0, 235.0, AA], [235.0, 242.5, AB], [242.5, 257.3, AC], [257.3, 270.3, AD], [270.3, 279.7, AE], [279.7, 285.2, AF], [285.2, 293.0, AG],
  [293.0, 302.5, AH], [302.5, 312.2, AI], [312.2, 318.9, AJ], [318.9, 328.5, AK], [328.5, 343.0, AL], [343.0, 348.6, AM], [348.6, 357.5, AN], [357.5, 362.9, AO],
  [362.9, 370.5, AP], [370.5, 380.2, AQ], [380.2, 388.9, AR], [388.9, 397.3, AS],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
