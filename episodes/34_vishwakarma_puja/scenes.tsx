// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, garland, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, chip, pop, xdefs, rnd, blink, sway, chest,
  KRISH, MUNI, QUEEN, MAN, WOMAN, DHRIT,
  frame, bgPlain, bgWater, bgForest, bgNight, diya, bubble, conch, book, badge,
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
const fade = (o: number, inner: string) => (o <= 0 ? '' : `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`);
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const P = prog;
const F = (o: any, x: number, s: number, lt: number, pose: any = {}, flip = false, extra: any = {}, y = FL + 40) => fig(o, x, y, s, flip, { armF: 8, armB: -6, eyeOpen: blink(lt + x / 100), ...pose }, extra);

// ---- cast ----
const KING2 = { skin: '#e2a46e', crown: 'king', dhoti: MC.green, uttariya: MC.saffron };
const KING3 = { skin: '#c98a5a', crown: 'king', beard: true, dhoti: MC.blue, uttariya: MC.yellow };
const VK = { skin: '#d9915a', bun: true, beard: true, dhoti: MC.yellow, uttariya: MC.red };
const SURYA = { skin: '#e8742a', crown: 'ram', dhoti: MC.red, uttariya: MC.yellow };
const SANJ = { female: true, skin: '#eab88a' };
const VSH = { skin: MC.ramblue, crown: 'ram', dhoti: MC.yellow, uttariya: MC.green };
const SHIVA = { skin: '#cfe0f0', bun: true, dhoti: '#c9a25e', uttariya: MC.white };
const KARTIK = { skin: '#f0b27a', crown: 'king', dhoti: MC.red, uttariya: MC.green };
const INDRA = { ...KING3, dhoti: MC.white, uttariya: MC.blue };
const RAVAN = { skin: '#8a5a3a', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: INK };
const RAKSH = { skin: '#4a7a4a', dhoti: INK, uttariya: MC.red };
const KUBER = { ...KING2, skin: '#f0c28e', dhoti: MC.yellow, uttariya: MC.green };
const PARV = { female: true, skin: '#f0b27a' };
const OLD = { skin: '#d9915a', bun: true, bunColor: '#f4f1ea', beard: true, dhoti: MC.saffron, uttariya: MC.white };
const PRAB = { skin: '#e6b07c', crown: 'king', beard: true, dhoti: MC.blue, uttariya: MC.yellow };
const DEMON = { skin: '#7a2a4a', crown: 'king', beard: true, dhoti: INK, uttariya: MC.red };
const DEVI = { female: true, skin: '#f0b27a' };

// ---- hand items ----
const hamI = `<g transform="translate(9,-185)"><line x1="0" y1="-70" x2="0" y2="30" ${S(10)}/><line x1="0" y1="-70" x2="0" y2="30" stroke="#8a5a2b" stroke-width="6"/><rect x="-30" y="-96" width="60" height="32" rx="4" fill="#cfd6dc" ${S(4)}/></g>`;
const sawI = `<g transform="translate(9,-185)"><rect x="-8" y="-20" width="16" height="40" rx="5" fill="#8a5a2b" ${S(3)}/><path d="M0,-20 L110,-60 L110,-20Z" fill="#cfd6dc" ${S(3)}/></g>`;
const broomI = `<g transform="translate(9,-185)"><line x1="0" y1="-120" x2="0" y2="40" ${S(8)}/><path d="M-30,40 L30,40 L40,100 L-40,100Z" fill="${MC.yellow}" ${S(3)}/></g>`;
const plateI = `<g transform="translate(9,-185)"><ellipse cx="20" cy="0" rx="46" ry="10" fill="${MC.cream}" ${S(3)}/>${[-12, 14, 40].map((x) => `<circle cx="${x + 6}" cy="-10" r="11" fill="${MC.saffron}" ${S(2)}/>`).join('')}</g>`;
const tridI = `<g transform="translate(9,-185)">${'<g></g>'}<line x1="0" y1="-170" x2="0" y2="80" ${S(8)}/><line x1="0" y1="-170" x2="0" y2="80" stroke="${MC.yellow}" stroke-width="4"/><path d="M-30,-150 Q-30,-190 0,-190 Q30,-190 30,-150 M0,-190 L0,-220" fill="none" ${S(6)}/></g>`;

// ---- props ----
const sunDisc = (x: number, y: number, r: number, rot = 0, a = 1) => `<g transform="translate(${x},${y})" opacity="${a}">${glow(0, 0, r * 1.9, 0.8)}<g transform="rotate(${rot})">${Array.from({ length: 16 }, (_, i) => `<path d="M-9,${-r} L0,${-r * 1.3} L9,${-r}Z" fill="${MC.saffron}" ${S(2.5)} transform="rotate(${i * 22.5})"/>`).join('')}</g><circle r="${r}" fill="${MC.yellow}" ${S(5)}/><circle r="${r * 0.72}" fill="none" ${S(3)} stroke-dasharray="3 9"/><circle r="${r * 0.38}" fill="${MC.saffron}" ${S(3)}/></g>`;
const sparks = (lt: number, x: number, y: number, seed = 1, n = 14, sp = 90) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const a = -Math.PI * (0.05 + 0.9 * r()), v = sp * (0.6 + r()), ph = r(), k = (lt * 1.6 + ph) % 1; g += `<circle cx="${(x + Math.cos(a) * v * k * 1.3).toFixed(1)}" cy="${(y + Math.sin(a) * v * k + 120 * k * k).toFixed(1)}" r="${(3.5 * (1 - k) + 1).toFixed(1)}" fill="${i % 2 ? MC.yellow : MC.saffron}" opacity="${(1 - k).toFixed(2)}"/>`; } return g; };
const lathe = (x: number, y: number, s: number, lt: number, r = 100, on = true, a = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-270" y="-34" width="540" height="34" rx="6" fill="${MC.maroon}" ${S(4)}/><rect x="-240" y="-62" width="480" height="28" fill="#7a3310" ${S(3)}/><rect x="-260" y="-250" width="52" height="190" fill="${MC.blue}" ${S(4)}/><rect x="208" y="-250" width="52" height="190" fill="${MC.blue}" ${S(4)}/><line x1="-208" y1="-150" x2="208" y2="-150" ${S(6)}/>${sunDisc(0, -150, r, on ? lt * 240 : 0, a)}<path d="M${r + 14},-150 L${r + 80},-168 L${r + 80},-132Z" fill="${MC.red}" ${S(3)}/>${on ? sparks(lt, r + 12, -150, 4, 12, 70) : ''}</g>`;
const hammerP = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><line x1="0" y1="-50" x2="0" y2="50" ${S(10)}/><line x1="0" y1="-50" x2="0" y2="50" stroke="#8a5a2b" stroke-width="6"/><rect x="-32" y="-72" width="64" height="30" rx="4" fill="#cfd6dc" ${S(4)}/></g>`;
const sawP = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><rect x="-60" y="-14" width="30" height="34" rx="8" fill="#8a5a2b" ${S(3)}/><path d="M-30,-10 L90,-10 L90,22 Z" fill="#cfd6dc" ${S(3)}/>${Array.from({ length: 8 }, (_, i) => `<path d="M${-22 + i * 14},${12 + i * 1.4} l6,8 l6,-8" fill="none" ${S(2)}/>`).join('')}</g>`;
const compassP = (x: number, y: number, s = 1, rot = 0, open = 24) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><path d="M0,-50 L${-open},50 M0,-50 L${open},50" fill="none" ${S(10)}/><path d="M0,-50 L${-open},50 M0,-50 L${open},50" fill="none" stroke="${MC.yellow}" stroke-width="5"/><circle cy="-50" r="9" fill="${MC.red}" ${S(3)}/></g>`;
const squareP = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><path d="M-40,-50 L-40,50 L50,50 L50,32 L-22,32 L-22,-50Z" fill="${MC.yellow}" ${S(4)}/></g>`;
const anvilP = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90,-60 L90,-60 L60,-30 L30,-30 L40,0 L-40,0 L-30,-30 L-60,-30Z" fill="#59606a" ${S(4)}/><rect x="-60" y="0" width="120" height="20" fill="#3a4048" ${S(3)}/></g>`;
const chakraP = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><circle r="46" fill="${MC.yellow}" ${S(4)}/>${Array.from({ length: 12 }, (_, i) => `<path d="M-7,-46 L0,-72 L7,-46Z" fill="${MC.saffron}" ${S(2.5)} transform="rotate(${i * 30})"/>`).join('')}<circle r="29" fill="none" ${S(3)}/><circle r="9" fill="${MC.red}" ${S(2)}/></g>`;
const tridP = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><line x1="0" y1="-60" x2="0" y2="110" ${S(10)}/><line x1="0" y1="-60" x2="0" y2="110" stroke="${MC.yellow}" stroke-width="5"/><path d="M-36,-40 Q-36,-80 -36,-100 L-24,-84 M36,-40 Q36,-80 36,-100 L24,-84 M-36,-40 Q0,-10 36,-40" fill="none" ${S(8)}/><path d="M0,-60 L0,-120 L-10,-100 M0,-120 L10,-100" fill="none" ${S(8)}/><circle cy="-60" r="7" fill="${MC.red}" ${S(2)}/></g>`;
const spearP = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><line x1="0" y1="-30" x2="0" y2="120" ${S(10)}/><line x1="0" y1="-30" x2="0" y2="120" stroke="#8a5a2b" stroke-width="5"/><path d="M0,-120 C26,-80 22,-50 0,-30 C-22,-50 -26,-80 0,-120Z" fill="#cfd6dc" ${S(4)}/><path d="M0,-110 L0,-40" ${S(2)}/><path d="M-10,-30 L10,-30 L8,-10 L-8,-10Z" fill="${MC.red}" ${S(3)}/></g>`;
const vajraP = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><rect x="-12" y="-40" width="24" height="80" rx="8" fill="#cfd6dc" ${S(4)}/>${[-1, 1].map((d) => `<path d="M${-30},${d * 40} C-30,${d * 80} 30,${d * 80} 30,${d * 40}M${-14},${d * 40} C-14,${d * 100} 14,${d * 100} 14,${d * 40}" fill="none" ${S(5)}/>`).join('')}<circle r="14" fill="${MC.yellow}" ${S(3)}/></g>`;
const kite = (x: number, y: number, s = 1, col = MC.red, rot = 0, lt = 0) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M0,-50 L34,0 L0,60 L-34,0Z" fill="${col}" ${S(3)}/><path d="M0,-50 L0,60 M-34,0 L34,0" ${S(2)}/><path d="M-34,0 L0,60 L34,0Z" fill="${MC.yellow}" opacity=".8"/><path d="M0,60 q-14,20 0,36 t0,36 t0,36" fill="none" stroke="${MC.maroon}" stroke-width="4" transform="translate(${6 * Math.sin(lt * 5)},0)"/></g>`;
const handP = (x: number, y: number, s = 1, rot = 0, col = '#d9915a') => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><ellipse cy="14" rx="44" ry="50" fill="${col}" ${S(4)}/>${[-32, -12, 10, 30].map((fx, i) => `<rect x="${fx - 8}" y="${-80 + Math.abs(i - 1.5) * 12}" width="16" height="${74 - Math.abs(i - 1.5) * 12}" rx="8" fill="${col}" ${S(3.5)}/>`).join('')}<rect x="-62" y="-22" width="20" height="52" rx="10" fill="${col}" ${S(3.5)} transform="rotate(-30 -52 -10)"/><path d="M-30,48 L30,48" stroke="${MC.yellow}" stroke-width="8"/></g>`;
const eyeP = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-22,0 Q0,-24 22,0 Q0,18 -22,0Z" fill="${MC.white}" ${S(3)}/><circle r="7" fill="${INK}"/></g>`;
const footP = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><path d="M-12,-18 L12,-18 L22,14 Q26,26 0,26 Q-26,26 -22,14Z" fill="#d9915a" ${S(3)}/>${[-14, -5, 5, 14].map((a) => `<circle cx="${a}" cy="24" r="4" fill="#d9915a" ${S(2)}/>`).join('')}</g>`;
const idol = (x: number, y: number, s = 1, col = INK, done = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-26" y="-120" width="52" height="${120 * done}" transform="translate(0,${120 - 120 * done}) " fill="${col}" ${S(4)}/><rect x="-46" y="-196" width="92" height="82" rx="30" fill="${col}" ${S(4)}/><circle cx="-18" cy="-160" r="15" fill="#fff" ${S(3)}/><circle cx="18" cy="-160" r="15" fill="#fff" ${S(3)}/><circle cx="-18" cy="-160" r="6" fill="${INK}"/><circle cx="18" cy="-160" r="6" fill="${INK}"/><path d="M-16,-132 Q0,-122 16,-132" fill="none" stroke="${MC.red}" stroke-width="5"/>${done > 0.9 ? '' : `<rect x="-26" y="-120" width="52" height="18" fill="${MC.saffron}" ${S(3)}/>`}</g>`;
const hut = (x: number, y: number, s = 1, door = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-200" width="260" height="200" fill="#a0603a" ${S(5)}/><path d="M-160,-190 L0,-310 L160,-190Z" fill="#6b3a1a" ${S(5)}/><rect x="-44" y="-130" width="88" height="130" fill="#2b170a" ${S(3)}/><rect x="${-44 + 88 * (1 - door)}" y="-130" width="${88 * door}" height="130" fill="${MC.maroon}" ${S(3)}/>${door > 0.9 ? `<rect x="-44" y="-70" width="88" height="10" fill="${MC.yellow}" ${S(3)}/>` : ''}</g>`;
const arrowDown = (x: number, y: number, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-16,-40 L16,-40 L16,0 L34,0 L0,40 L-34,0 L-16,0Z" fill="${col}" ${S(4)}/></g>`;
const cross = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/></g>`;
const qmark = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="28" fill="${MC.cream}" ${S(3)}/>${T(0, 14, '?', 40, MC.red, 'Hind')}</g>`;
const gear = (x: number, y: number, r: number, rot: number, col = '#59606a') => `<g transform="translate(${x},${y}) rotate(${rot})">${Array.from({ length: 10 }, (_, i) => `<rect x="${-r * 0.16}" y="${-r * 1.18}" width="${r * 0.32}" height="${r * 0.36}" fill="${col}" ${S(3)} transform="rotate(${i * 36})"/>`).join('')}<circle r="${r}" fill="${col}" ${S(4)}/><circle r="${r * 0.4}" fill="${MC.cream}" ${S(3)}/></g>`;
const marigold = (x: number, y: number, n = 6, w = 16) => Array.from({ length: n }, (_, i) => `<circle cx="${x + i * w}" cy="${y + 5 * Math.sin(i * 1.4)}" r="9" fill="${i % 2 ? MC.saffron : MC.yellow}" ${S(2)}/>`).join('');
const sea = (lt: number, top = 250, x0 = 0) => `<rect x="${x0}" y="${top}" width="${W - x0}" height="${H}" fill="#2f6fb5"/>` + Array.from({ length: 8 }, (_, i) => `<path d="M${-40 + ((i * 140 + lt * 20) % 1040)},${top + 30 + i * 28} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`).join('');
const skyBg = (grad = 'dawn') => `<rect width="${W}" height="${H}" fill="url(#${grad})"/>`;
const goldPal = (x: number, y: number, s: number) => `<g>${palace(x, y, s)}</g>`;
const house = (x: number, y: number, s = 1, col = MC.yellow, roof = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="-110" width="140" height="110" fill="${col}" ${S(4)}/><path d="M-90,-105 L0,-180 L90,-105Z" fill="${roof}" ${S(4)}/><rect x="-18" y="-60" width="36" height="60" fill="#2b170a" ${S(3)}/></g>`;
const angle = (cx: number, cy: number, r: number, a: number) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];

// V1 hook: sun on a lathe (0-8.12)
const V1 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e');
  const r = lt < 5.0 ? 105 : lerp(105, 82, ease(P(lt, 5.0, 7.0)));
  g += lathe(560, FL + 20, 0.95, lt > 1.3 ? lt : 0, r, lt > 1.3);
  g += F(VK, 190, 0.5, lt, { armF: lt > 1.3 ? -45 + 12 * Math.sin(lt * 6) : 8 }, false, { handItem: hamI });
  g += at(lt, 0.3, 190, 90, qmark(0, 0, 1.2));
  if (lt > 5.0) g += glow(520, 300, 80, 0.5 * Math.sin(P(lt, 5, 8) * Math.PI));
  return g;
});
// V2 strange? the craftsman is Vishwakarma (8.12-16.93)
const V2 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e') + sunDisc(480, 140, 56, lt * 40);
  g += F(MAN, 260, 0.46, lt, { headTilt: lt < 4 ? 10 + 8 * Math.sin(lt * 3) : 0, armF: lt < 4 ? -70 : 8 }, false);
  if (lt < 4.2) g += at(lt, 0.2, 330, 150, qmark(0, 0, 1.3)) + at(lt, 1.8, 200, 120, qmark(0, 0, 1));
  const k = ease(P(lt, 4.3, 5.2));
  if (k > 0) g += glow(700, 250, 170 * k, k) + fade(k, F(VK, 700, 0.55, lt, { armF: -40 + sway(lt, 8, 4) }, true, { handItem: hamI }));
  g += at(lt, 5.5, 700, 70, chip(0, 0, 'भगवान विश्वकर्मा', MC.saffron, 28));
  return g;
});
// V3a divine engineer (16.93-23.34)
const V3a = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(480, 250, 230, 0.5);
  g += F(VK, 480, 0.6, lt, { armF: -40 + sway(lt, 6, 3) }, false, { handItem: hamI });
  g += at(lt, 0.5, 220, 170, compassP(0, 0, 1.3, sway(lt, 8, 3))) + at(lt, 1.3, 740, 180, squareP(0, 0, 1.3, sway(lt, 6, 3)));
  g += at(lt, 3.0, 220, 350, `<rect x="-90" y="-60" width="180" height="120" fill="#bfe3f2" ${S(4)}/><path d="M-70,30 L-70,-20 L-30,-20 L-30,-40 L10,-40 L10,0 L40,0 L40,30" fill="none" stroke="${MC.blue}" stroke-width="5"/><path d="M-70,-40 L70,-40 M-70,-10 L70,-10" stroke="${MC.blue}" stroke-width="2" opacity=".6"/>`);
  g += at(lt, 4.0, 740, 350, palace(0, 40, 0.28));
  return g;
});
// V3b called for palace, city, chariot, weapon (23.34-31.57)
const V3b = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += F(VK, 480, 0.55, lt, { armF: -30 + sway(lt, 6, 3) }, false, { handItem: sawI });
  g += at(lt, 0.4, 170, 190, palace(0, 40, 0.3)) + at(lt, 1.6, 320, 110, house(0, 40, 0.9)) + at(lt, 2.4, 650, 210, chariot(0, 40, 0.3, lt)) + at(lt, 3.4, 810, 190, chakraP(0, 0, 0.9, lt * 60));
  if (lt > 5.2) { const k = P(lt, 5.2, 5.9); g += fade(k, F(INDRA, 870, 0.4, lt, { armF: -100 + sway(lt, 12, 8) }, true)) + at(lt, 5.4, 760, 330, bubble(0, 0, '!', 70, 40)); }
  return g;
});
// V4 Kanya Sankranti, tools worshipped (31.57-42.68)
const V4 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#c9a25e') + at(lt, 0.3, 480, 70, chip(0, 0, 'कन्या संक्रांति', MC.saffron, 28)) + sunFace(850, 110, 40);
  const ppl = [MAN, { ...MAN, uttariya: MC.red }, { ...WOMAN }, { ...MAN, dhoti: MC.yellow }];
  ppl.forEach((p, i) => { const t0 = 3.0 + i * 0.4; if (lt > t0) g += fade(P(lt, t0, t0 + 0.4), F(p, 150 + i * 220, 0.36, lt, lt > 4.6 ? { armF: -100, armB: -100 } : {}, i > 1)); });
  if (lt > 4.6) { g += at(lt, 4.6, 480, FL + 55, `<rect x="-250" y="-10" width="500" height="30" rx="8" fill="${MC.red}" ${S(4)}/>`) + at(lt, 5.0, 330, FL + 20, hammerP(0, 0, 0.7, 70)) + at(lt, 5.6, 480, FL + 30, sawP(0, 0, 0.7, 0)) + at(lt, 6.2, 630, FL + 20, compassP(0, 0, 0.7, 90)) + at(lt, 6.8, 400, FL + 10, diya(0, 0, 0.9, lt)) + at(lt, 7.0, 560, FL + 10, diya(0, 0, 0.9, lt + 1)); g += petals(lt, 9, 18); }
  return g;
});
// V5 date (42.68-47.67)
const V5 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#c9a25e') + glow(480, 240, 260, 0.5);
  g += at(lt, 0.3, 480, 250, `<rect x="-130" y="-150" width="260" height="300" rx="18" fill="${MC.cream}" ${S(5)}/><rect x="-130" y="-150" width="260" height="70" rx="18" fill="${MC.red}" ${S(5)}/><circle cx="-70" cy="-150" r="10" fill="${INK}"/><circle cx="70" cy="-150" r="10" fill="${INK}"/>${T(0, 50, '१७', 110, MC.maroon)}${T(0, 112, 'सितंबर', 34, INK, 'Hind')}${T(0, -100, '२०२७', 34, '#fff', 'Hind')}`);
  g += at(lt, 1.8, 760, 150, sunFace(0, 0, 44)) + at(lt, 2.2, 200, 390, hammerP(0, 0, 1, -20)) + at(lt, 2.5, 760, 390, sawP(0, 0, 1, 10));
  return g;
});
// V6 who is Vishwakarma: 8 vasus, Prabhasa (47.67-59.43)
const V6 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(480, 120, 260, 0.35);
  const cols = [MC.red, MC.blue, MC.green, MC.saffron, MC.pink, MC.yellow, '#5a2a6a', MC.leaf];
  cols.forEach((c, i) => { const t0 = 2.8 + i * 0.4; if (lt > t0) { const hi = i === 6 && lt > 6.4; g += fade(P(lt, t0, t0 + 0.3), (hi ? glow(150 + i * 95, 160, 70, 1) : '') + fig({ ...PRAB, crown: 'king', dhoti: c, uttariya: MC.yellow, skin: ['#e6b07c', '#d9915a', '#f0c28e', '#c98a5a'][i % 4] }, 150 + i * 95, 270, hi ? 0.2 : 0.17, false, { armF: 8, armB: -6 })); } });
  if (lt > 2.8) g += at(lt, 3.0, 480, 45, chip(0, 0, 'आठ वसु', MC.blue, 24));
  g += F(VK, 330, 0.55, lt, { armF: lt > 8 ? -60 : 8 }, false, { handItem: lt > 8 ? hamI : '' });
  if (lt > 6.4) g += fade(P(lt, 6.4, 7), F(PRAB, 650, 0.5, lt, { armF: -30 }, true)) + at(lt, 6.8, 650, 100, chip(0, 0, 'प्रभास', MC.green, 22));
  if (lt > 8.2) g += at(lt, 8.2, 800, 150, book(0, 0, 0.5, 0.4)) + at(lt, 9.0, 880, 260, book(0, 0, 0.4, 0.3));
  return g;
});
// V7 tools always in hands (59.43-66.23)
const V7 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(480, 250, 250, 0.5);
  g += F(VK, 480, 0.62, lt, { armF: -60 + sway(lt, 8, 4) }, false, { handItem: hamI });
  const items = [(x, y, r) => compassP(x, y, 1, r), (x, y, r) => squareP(x, y, 1, r), (x, y, r) => sawP(x, y, 0.9, r), (x, y, r) => hammerP(x, y, 1, r)];
  items.forEach((f, i) => { const a = lt * 0.8 + i * Math.PI / 2; const [x, y] = angle(480, 270, 230, a); g += fade(P(lt, 0.2 + i * 0.3, 0.8 + i * 0.3), f(x * 1, y * 0.7 + 60, Math.sin(lt * 2 + i) * 15)); });
  return g;
}, 0.05);
// V8 sun story begins (66.23-71.40)
const V8 = mk((lt) => {
  let g = skyBg('dawn') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  const k = ease(P(lt, 0, 2.5));
  g += sunDisc(480, lerp(460, 190, k), 90, lt * 30) + sunFace(480, lerp(460, 190, k), 58);
  g += at(lt, 3.4, 130, 340, book(0, 0, 0.7, 0.5)) + at(lt, 3.9, 800, 340, book(0, 0, 0.6, 0.4));
  return g;
}, 0.05);
// V9 Sanjna married to Surya (71.40-76.41)
const V9 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#c9a25e') + glow(480, 180, 200, 0.5);
  g += F(VK, 190, 0.46, lt, { armF: lt > 2 ? -60 : 8 }, false);
  g += F(SANJ, 420, 0.46, lt, { armF: 8 }, false, { garland: lt > 2.5 });
  g += F(SURYA, 600, 0.5, lt, { armF: 8 }, true, { garland: lt > 3 });
  g += fire(480, FL + 50, 0.4, lt);
  g += at(lt, 0.6, 420, 60, chip(0, 0, 'संज्ञा', MC.pink, 22)) + at(lt, 1.6, 600, 60, chip(0, 0, 'सूर्य देव', MC.saffron, 22));
  g += petals(lt, 12, 14);
  return g;
});
// V10 too much heat; Sanjna leaves (76.41-85.73)
const V10 = mk((lt) => {
  const heat = ease(P(lt, 0.5, 4));
  let g = bgPlain('#fbe0b0', '#c9a25e') + `<rect width="${W}" height="${H}" fill="${MC.verm}" opacity="${0.28 * heat}"/>`;
  g += glow(700, 230, 120 + 190 * heat, 0.9) + F(SURYA, 700, 0.55, lt, { armF: 8 }, true);
  for (let i = 0; i < 8; i++) g += `<path d="M${560 + i * 24},${FL - 20} q10,-30 0,-60 t0,-60" fill="none" stroke="${MC.red}" stroke-width="3" opacity="${0.5 * heat}" transform="translate(${6 * Math.sin(lt * 6 + i)},0)"/>`;
  const leave = ease(P(lt, 6.0, 9.2));
  const sx = lerp(480, 170, leave);
  g += house(90, FL + 30, 0.9, MC.cream, MC.maroon);
  g += F(SANJ, sx, 0.46, lt, { armF: lt < 6 ? -110 : 8, headTilt: lt < 6 ? -10 : 16, legSwing: 0 }, lt > 6);
  g += at(lt, 6.8, 120, 120, cloud(0, 0, 0.6, '#b9c6dd'));
  return g;
});
// V11 Vishwakarma offers to reduce the radiance (85.73-94.57)
const V11 = mk((lt) => {
  let g = bgPlain('#fbe0b0', '#c9a25e');
  const sz = lt < 6.2 ? 230 : lerp(230, 140, ease(P(lt, 6.4, 8)));
  g += glow(700, 230, sz, 0.9) + F(SURYA, 700, 0.55, lt, { armF: 8 }, true);
  g += F(VK, 270, 0.55, lt, { armF: lt > 0.4 ? -50 + sway(lt, 8, 4) : 8, headTilt: 4 * Math.sin(lt * 2) }, false);
  g += at(lt, 2.4, 480, 110, sunDisc(0, 0, 40, lt * 40)) + at(lt, 2.9, 480, 190, arrowDown(0, 0, 0.8, MC.blue));
  if (lt > 5.1) g += at(lt, 5.1, 480, 330, `<path d="M-60,0 L-20,40 L70,-40" fill="none" stroke="${MC.green}" stroke-width="14" stroke-linecap="round"/>`) + at(lt, 6.4, 480, 110, arrowDown(0, 0, 0.8, MC.green));
  return g;
});
// V12 Surya agrees; lathe; one-eighth (94.57-107.07)
const V12 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e');
  if (lt < 2.2) g += F(SURYA, 880, 0.5, lt, { headTilt: 10 * Math.sin(lt * 5) }, true) + glow(880, 230, 130, 0.7);
  else g += fade(P(lt, 2.0, 2.6), glow(600, 260, 200, 0.5));
  const mount = ease(P(lt, 2.2, 4.0));
  const cut = ease(P(lt, 7.2, 8.4));
  g += F(VK, 160, 0.5, lt, { armF: lt > 4.6 ? -50 + 10 * Math.sin(lt * 7) : 8 }, false, { handItem: hamI });
  g += lathe(560, FL + 20, 0.95, lt > 4.0 ? lt : 0, 100, lt > 4.0, Math.max(0.3, mount));
  if (lt > 7.2) {
    g += `<g transform="translate(${560},${FL + 20 - 150 * 0.95})"><path d="M0,0 L${96 * Math.cos(-1.2)},${96 * Math.sin(-1.2)} A96,96 0 0,1 ${96 * Math.cos(-0.4)},${96 * Math.sin(-0.4)}Z" fill="#fbe9c0" opacity="${cut}"/></g>`;
    g += `<g transform="translate(${lerp(560, 780, cut)},${lerp(FL + 20 - 150 * 0.95, 130, cut)}) rotate(${cut * 80})">${glow(0, 0, 70, 0.9)}<path d="M0,0 L50,-100 A110,110 0 0,1 100,-50Z" fill="${MC.yellow}" ${S(4)}/></g>`;
    g += at(lt, 8.0, 780, 300, chip(0, 0, '१/८ भाग', MC.red, 28));
  }
  return g;
});
// V13 the fallen radiance not wasted (107.07-113.35)
const V13 = mk((lt) => {
  let g = bgPlain('#fbe9c0', '#c9a25e') + lathe(300, FL - 80, 0.6, lt, 70, true);
  for (let i = 0; i < 14; i++) { const k = ((lt - 1.7) * 0.5 + i * 0.07) % 1; if (lt > 1.7) g += `<g transform="translate(${340 + 70 * Math.sin(i * 2.3) + k * 200},${220 + k * 190}) rotate(${k * 360})"><path d="M0,-12 L10,0 L0,12 L-10,0Z" fill="${MC.yellow}" ${S(2)}/></g>`; }
  g += anvilP(640, FL + 20, 1.1);
  if (lt > 4.0) g += glow(640, FL - 60, 80 + 20 * Math.sin(lt * 5), 0.9) + at(lt, 4.0, 680, FL - 70, `<path d="M-70,0 Q0,70 70,0Z" fill="#b3541e" ${S(4)}/><path d="M-40,-4 Q0,-30 40,-4Z" fill="${MC.yellow}"/>`);
  g += F(VK, 830, 0.5, lt, { armF: lt > 4 ? -60 : 8 }, true, { handItem: hamI });
  return g;
});
// V14 chakra, trishul, spear (113.35-124.14)
const V14 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216') + bgNight(lt).replace(/<rect[^>]*nightg[^>]*\/>/, '');
  const cols = [[180, VSH, 2.2, 0.0], [480, SHIVA, 5.1, 0.0], [780, KARTIK, 7.4, 0.0]];
  cols.forEach(([x, o, t0], i) => {
    g += fade(P(lt, t0 - 0.4, t0 + 0.2), glow(x, 240, 150, 0.8) + F(o, x, 0.46, lt, { armF: -70 }, false));
  });
  g += at(lt, 2.2, 330, 130, chakraP(0, 0, 0.7, lt * 150)) + at(lt, 5.1, 545, 170, tridP(0, 0, 0.85, 0)) + at(lt, 7.4, 845, 170, spearP(0, 0, 0.85, 0));
  g += at(lt, 0.3, 480, 70, sunDisc(0, 0, 36, lt * 40));
  return g;
});
// V15 pushpak + weapons shine (124.14-132.95)
const V15 = mk((lt) => {
  let g = skyBg('dawn') + `<rect x="0" y="${FL + 40}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  if (lt < 3.6) {
    const x = lerp(-150, 1100, ease(P(lt, 0.2, 3.4)));
    g += cloud(200, 120, 1) + cloud(760, 90, 0.8) + `<g transform="translate(${x},${220 + 8 * Math.sin(lt * 4)})">${glow(0, 0, 140, 0.5)}<path d="M-120,40 Q-120,-60 0,-70 Q120,-60 120,40Z" fill="${MC.yellow}" ${S(5)}/><path d="M-120,0 Q-220,-40 -250,-100 M120,0 Q220,-40 250,-100" fill="none" ${S(6)}/><path d="M-200,-20 L-120,0 M200,-20 L120,0" fill="none" ${S(5)}/><circle cx="-50" cy="-10" r="14" fill="${MC.red}" ${S(3)}/><circle cx="0" cy="-10" r="14" fill="${MC.blue}" ${S(3)}/><circle cx="50" cy="-10" r="14" fill="${MC.green}" ${S(3)}/><line x1="0" y1="-70" x2="0" y2="-120" ${S(4)}/><path d="M0,-120 L40,-106 L0,-92Z" fill="${MC.saffron}" ${S(3)}/></g>`;
  } else {
    g = skyBg('warg') + `<rect x="0" y="${FL + 40}" width="${W}" height="${H}" fill="#5a2a1a"/>` + sunDisc(480, 110, 60, lt * 50);
    const k = P(lt, 3.7, 5);
    for (let i = 0; i < 4; i++) g += `<path d="M${480 + (i - 1.5) * 20},170 L${150 + i * 220},300" stroke="${MC.yellow}" stroke-width="${10 * k}" opacity="${0.5 * k}" stroke-linecap="round"/>`;
    g += at(lt, 3.9, 180, 330, chakraP(0, 0, 1, lt * 90)) + at(lt, 4.5, 400, 330, tridP(0, 0, 1)) + at(lt, 5.1, 580, 330, spearP(0, 0, 1)) + at(lt, 5.7, 790, 330, vajraP(0, 0, 1.1, 25));
    for (let i = 0; i < 4; i++) g += glow(180 + i * 210, 330, 70 + 14 * Math.sin(lt * 4 + i), 0.5 * k);
  }
  return g;
});
// V16 craft pride, go to cities (132.95-139.39)
const V16 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(300, 250, 230, 0.5);
  const go = ease(P(lt, 2.9, 5.5));
  g += F(VK, lerp(300, 520, go), 0.6, lt, { armF: lt < 2.9 ? -50 + sway(lt, 8, 5) : 8, legSwing: walk(lt, lt > 2.9 && lt < 5.5) }, false, { handItem: hamI });
  if (lt > 2.9) g += at(lt, 3.0, 760, 330, palace(0, 0, 0.36)) + at(lt, 3.5, 880, 340, house(0, 0, 0.8)) + at(lt, 3.9, 620, 130, `<path d="M-60,0 L50,0 M20,-26 L56,0 L20,26" fill="none" stroke="${MC.red}" stroke-width="12" stroke-linecap="round"/>`);
  return g;
});
// V17 Dwarka intro, Mathura attacked (139.39-148.70)
const V17 = mk((lt) => {
  let g = '';
  if (lt < 3.2) { g += skyBg('dawn') + sea(lt, 300) + at(lt, 0.3, 300, 100, chip(0, 0, 'द्वारका', MC.blue, 32)) + fade(0.5 + 0.2 * Math.sin(lt * 3), palace(700, 300, 0.5)); }
  else {
    g += bgPlain('#f7e2b0', '#c9a25e') + palace(300, FL - 10, 0.75) + at(lt, 3.4, 300, 80, chip(0, 0, 'मथुरा', MC.red, 28));
    for (let i = 0; i < 9; i++) { const k = ((lt - 5.8) * 0.9 + i * 0.13) % 1; if (lt > 5.6) g += `<g transform="translate(${960 - k * 700},${150 + (i % 5) * 50 + 30 * k})"><path d="M0,0 L60,0 M0,0 L14,-8 M0,0 L14,8" ${S(4)}/><path d="M60,-6 L74,0 L60,6Z" fill="${MC.maroon}"/></g>`; }
    if (lt > 5.6) g += F(RAKSH, 820, 0.4, lt, { armF: -90 }, true) + F({ ...RAKSH, skin: '#6a8a4a' }, 900, 0.36, lt, { armF: -90 }, true);
  }
  return g;
});
// V18 Krishna & Yadavas to the sea, ask for land (148.70-157.98)
const V18 = mk((lt) => {
  let g = skyBg('dawn') + sea(lt, 250) + `<path d="M0,${FL - 20} Q480,${FL - 50} 960,${FL - 20} L960,${H} L0,${H}Z" fill="#e7c98a" ${S(3)}/>`;
  const x = ease(P(lt, 0, 4.4));
  for (let i = 0; i < 4; i++) g += F(i % 2 ? { ...MAN, uttariya: MC.red } : { ...MAN, dhoti: MC.yellow }, lerp(-200 - i * 60, 220 - i * 60, x), 0.34, lt, { legSwing: walk(lt, lt < 4.4, i) }, false, {}, FL + 50);
  g += F(KRISH, lerp(-120, 400, x), 0.46, lt, { armF: lt > 5.6 ? -90 + sway(lt, 6, 3) : 8, legSwing: walk(lt, lt < 4.4) }, false, {}, FL + 40);
  if (lt > 5.8) g += conch(560, 300, 1.4) + glow(700, 330, 90 * P(lt, 5.8, 6.6), 0.6) + at(lt, 6.2, 700, 190, `<path d="M-60,40 Q-30,0 0,40 T60,40" fill="none" stroke="#fff" stroke-width="8"/>`);
  return g;
});
// V19 sea steps back, Vishwakarma arrives (157.98-165.41)
const V19 = mk((lt) => {
  const back = ease(P(lt, 0.2, 2.2));
  let g = skyBg('dawn') + `<rect x="0" y="${300}" width="${W}" height="${H}" fill="#e7c98a"/>` + sea(lt, 250, lerp(300, 790, back)).replace(/<rect([^>]*)y="250"/, '<rect$1y="250"');
  g += F(KRISH, 150, 0.46, lt, { armF: -70 + sway(lt, 5, 3) }, false, {}, FL + 40);
  if (lt > 2.2) { const k = ease(P(lt, 2.2, 3.4)); g += glow(480, lerp(80, 250, k), 120, 1) + F(VK, 480, 0.5, lt, { armF: -30 }, false, { handItem: hamI }, lerp(130, FL + 40, k)); }
  if (lt > 4.0) { const k = P(lt, 4.0, 6.5); g += `<path d="M300,${FL + 60} L${300 + 360 * k},${FL + 60} M300,${FL + 60} L300,${FL + 60 - 120 * k}" stroke="${MC.red}" stroke-width="5" stroke-dasharray="10 8"/>` + at(lt, 4.4, 700, FL - 40, compassP(0, 0, 0.9, 20)); }
  return g;
});
// V20 city rises (165.41-175.18)
const V20 = mk((lt) => {
  let g = skyBg('dawn') + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#e7c98a"/>`;
  g += at(lt, 3.4, 480, FL - 70, `<g>${Array.from({ length: 12 }, (_, i) => `<rect x="${-440 + i * 74}" y="-40" width="60" height="70" fill="${MC.cream}" ${S(3)}/><path d="M${-440 + i * 74},-40 l10,-18 l10,18 l10,-18 l10,18 l10,-18 l10,18" fill="${MC.cream}" ${S(3)}/>`).join('')}</g>`);
  g += at(lt, 1.2, 230, FL - 20, palace(0, 0, 0.55)) + at(lt, 1.9, 720, FL - 20, palace(0, 0, 0.7)) + at(lt, 2.6, 480, FL - 20, palace(0, 0, 0.4));
  g += at(lt, 3.1, 880, FL - 10, tree(0, 0, 0.5)) + at(lt, 3.3, 380, FL, tree(0, 0, 0.35)) + at(lt, 3.4, 590, FL, tree(0, 0, 0.35));
  const road = ease(P(lt, 0.2, 1.4));
  g += `<path d="M${480 - 40 * road},${FL - 30} L${480 - 260 * road},${H} L${480 + 260 * road},${H} L${480 + 40 * road},${FL - 30}Z" fill="#b8884a" ${S(4)}/>`;
  if (lt > 5.8) g += glow(480, 250, 280 * P(lt, 5.8, 7), 0.5) + at(lt, 5.9, 480, 60, chip(0, 0, 'द्वारका', MC.blue, 34));
  g += F(VK, 130, 0.38, lt, { armF: -50 + sway(lt, 8, 5) }, false, { handItem: hamI }, FL + 50);
  return g;
});
// V21 golden Lanka (175.18-183.69)
const V21 = mk((lt) => {
  let g = skyBg('dawn') + sea(lt, 330) + `<ellipse cx="520" cy="350" rx="330" ry="40" fill="#e7c98a" ${S(4)}/>`;
  g += glow(520, 200, 240, 0.7) + palace(430, 340, 0.55) + palace(620, 340, 0.45) + palace(760, 345, 0.3);
  for (let i = 0; i < 10; i++) g += `<path d="M${330 + i * 50},${120 + (i % 3) * 40} l4,10 l10,4 l-10,4 l-4,10 l-4,-10 l-10,-4 l10,-4Z" fill="${MC.yellow}" opacity="${0.4 + 0.5 * Math.abs(Math.sin(lt * 3 + i))}"/>`;
  g += at(lt, 0.3, 480, 55, chip(0, 0, 'सोने की लंका', MC.saffron, 30));
  if (lt > 3.0) g += fade(P(lt, 3, 3.6), F(VK, 120, 0.46, lt, { armF: -40 + sway(lt, 6, 4) }, false, { handItem: hamI }, FL + 50)) + at(lt, 4.0, 220, 250, book(0, 0, 0.5, 0.4));
  return g;
});
// V22 Lanka's owners (183.69-192.73)
const V22 = mk((lt) => {
  let g = skyBg('dawn') + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#e7c98a"/>` + palace(760, FL, 0.62);
  const who = lt < 2.3 ? 0 : lt < 4.2 ? 1 : 2;
  if (who === 0) g += F(RAKSH, 450, 0.46, lt, { armF: -80 + sway(lt, 10, 6) }, true) + F({ ...RAKSH, skin: '#6a8a4a' }, 330, 0.4, lt, { armF: -80 }, false);
  if (who === 1) g += fade(P(lt, 2.3, 2.8), F(KUBER, 450, 0.46, lt, { armF: -30 }, true) + chest(260, FL + 40, 0.3));
  if (who === 2) { const k = ease(P(lt, 4.2, 5.6)); g += F(KUBER, lerp(450, 230, k), 0.46, lt, { armF: 8, headTilt: 12 * k }, true) + F(RAVAN, lerp(1000, 520, k), 0.52, lt, { armF: -80 + sway(lt, 8, 6) }, true); }
  if (lt < 2.3) g += at(lt, 0.3, 450, 80, chip(0, 0, 'राक्षस', '#4a7a4a', 24));
  return g;
});
// V23 folk: Lanka for Shiva-Parvati (192.73-198.94)
const V23 = mk((lt) => {
  let g = skyBg('nightg') + bgNight(lt).replace(/<rect[^>]*nightg[^>]*\/>/, '') + `<path d="M0,${H} L260,230 L480,${H}Z M300,${H} L620,150 L960,${H}Z" fill="#dbe8f5" ${S(4)}/><rect x="0" y="${FL + 10}" width="${W}" height="${H}" fill="#cfe0f0"/>`;
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'लोक कथा', MC.red, 28));
  g += F(SHIVA, 250, 0.48, lt, { armF: -50 }, false, { handItem: '' }) + F(PARV, 400, 0.46, lt, {}, true);
  if (lt > 2.5) g += glow(700, 300, 160 * P(lt, 2.5, 3.2), 0.6) + at(lt, 2.6, 700, FL + 5, palace(0, 0, 0.6)) + F(VK, 880, 0.4, lt, { armF: -40 + sway(lt, 8, 4) }, true, { handItem: hamI });
  return g;
});
// V24 folk: Ravana asks dakshina (198.94-208.28)
const V24 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + palace(780, FL, 0.62) + glow(780, 250, 160, 0.4);
  g += fire(380, FL + 50, 0.5, lt);
  g += F(RAVAN, 250, 0.52, lt, { armF: lt < 3 ? -100 : -60 + sway(lt, 8, 5), headTilt: lt < 3 ? 14 : 0 }, false);
  g += F(SHIVA, 530, 0.48, lt, { armF: -30 }, true);
  if (lt > 3.0) g += at(lt, 3.2, 600, 120, `<path d="M-50,0 L40,0 M12,-24 L48,0 L12,24" fill="none" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`);
  g += at(lt, 5.8, 480, 70, chip(0, 0, 'लोक कथा', MC.red, 30)) + at(lt, 6.8, 480, 150, book(0, 0, 0.45, 0.4)) + (lt > 7.2 ? at(lt, 7.2, 480, 150, cross(0, 0, 1.5)) : '');
  return g;
});
// V25 Odisha, Jagannath temple (208.28-213.94)
const V25 = mk((lt) => {
  let g = skyBg('dawn') + sea(lt, 360) + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#e7c98a"/>` + temple(480, FL, 0.8) + chakraP(480, 70, 0.45, lt * 40);
  g += lt < 3.4 ? at(lt, 0.3, 160, 70, chip(0, 0, 'ओडिशा · पुरी', MC.blue, 26)) : at(lt, 3.6, 160, 70, chip(0, 0, 'लोक कथा', MC.red, 28));
  g += bird(200, 150, 0.5, Math.sin(lt * 5)) + bird(780, 130, 0.4, Math.cos(lt * 5));
  return g;
});
// V26 Indradyumna finds the log; idols (213.94-222.69)
const V26 = mk((lt) => {
  let g = skyBg('dawn') + sea(lt, 280) + `<path d="M0,${FL - 20} Q300,${FL - 50} 520,${FL + 10} L520,${H} L0,${H}Z" fill="#e7c98a" ${S(3)}/>`;
  const lx = lerp(900, 520, ease(P(lt, 0.4, 4.4)));
  g += glow(lx, 330, 90, 0.7) + `<g transform="translate(${lx},${330 + 6 * Math.sin(lt * 3)}) rotate(${-6 + 4 * Math.sin(lt * 2)})"><rect x="-120" y="-24" width="240" height="48" rx="22" fill="#8a5a2b" ${S(4)}/><circle cx="-118" cy="0" r="18" fill="#c99a5a" ${S(3)}/><path d="M-80,-10 Q0,-20 80,-10" fill="none" ${S(2)}/></g>`;
  g += F(KING2, 270, 0.5, lt, { armF: lt > 2 ? -100 : 8, headTilt: -6 }, false, {}, FL + 50);
  if (lt > 5.0) g += at(lt, 5.0, 700, 120, `<ellipse rx="190" ry="95" fill="${MC.cream}" ${S(4)}/>` + idol(-110, 60, 0.5, INK) + idol(0, 60, 0.5, MC.white) + idol(110, 60, 0.4, MC.yellow));
  return g;
});
// V27 carpenter's condition: door closed (222.69-230.36)
const V27 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += hut(600, FL + 20, 1.05, ease(P(lt, 3.0, 3.8)));
  const ox = lerp(-100, 320, ease(P(lt, 0, 1.6)));
  g += F(OLD, ox, 0.5, lt, { armF: lt > 1.9 && lt < 5 ? -80 : 8, legSwing: walk(lt, lt < 1.6) }, false, { handItem: sawI });
  g += F(KING2, 880, 0.42, lt, { armF: lt > 5 ? -40 : 8, headTilt: lt > 5 ? 8 : 0 }, true);
  if (lt > 5.1) g += at(lt, 5.1, 600, 55, `<g>${eyeP(0, 0, 1.4)}${cross(0, 0, 1.4)}</g>`);
  return g;
});
// V28 carpenter was Vishwakarma; days pass; saw falls silent (230.36-238.43)
const V28 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216') + bgNight(lt).replace(/<rect[^>]*nightg[^>]*\/>/, '');
  g += hut(480, FL + 30, 1.0, 1);
  if (lt < 4.0) { const k = ease(P(lt, 0.3, 1.6)); g += fade(k, glow(480, 150, 200, 0.8) + F(VK, 480, 0.5, lt, { armF: -40 }, false, { handItem: hamI }, 290)) + at(lt, 1.8, 480, 40, chip(0, 0, 'विश्वकर्मा', MC.saffron, 28)); }
  else {
    for (let i = 0; i < 5; i++) { const t0 = 4.1 + i * 0.5; g += at(lt, t0, 120 + i * 90, 100, i % 2 ? moon(0, 0, 26, 0.3) : sunFace(0, 0, 26)); }
    const snd = lt < 5.8 ? 1 : Math.max(0, 1 - (lt - 5.8) * 2);
    for (let i = 0; i < 3; i++) g += `<path d="M${640 + i * 26},${FL - 150} q18,20 0,40" fill="none" stroke="${MC.yellow}" stroke-width="5" opacity="${snd * (0.9 - 0.25 * i) * (0.6 + 0.4 * Math.sin(lt * 14 - i))}"/>`;
    if (lt > 6.2) g += at(lt, 6.2, 800, 200, cross(0, 0, 1.5)) + at(lt, 6.2, 800, 200, sawP(0, 0, 0.9, 20));
  }
  return g;
});
// V29 queen worries; door opened; idols unfinished (238.43-247.54)
const V29 = mk((lt) => {
  let g = '';
  if (lt < 3.8) {
    g += bgPlain('#f7e2b0', '#c9a25e') + hut(620, FL + 20, 1.05, 1 - ease(P(lt, 2.0, 2.8)));
    g += F(QUEEN, 230, 0.46, lt, { armF: -90 + sway(lt, 8, 10), headTilt: 12 }, false) + at(lt, 0.6, 230, 90, bubble(0, 0, '!!', 90, 36));
    g += F(KING2, 380 + 60 * ease(P(lt, 1.2, 2.4)), 0.46, lt, { armF: lt > 1.4 ? -70 : 8 }, false);
  } else {
    g += bgPlain('#3a2a20', '#6b4423') + `<path d="M0,${FL} L${W},${FL}" ${S(3)}/>`;
    g += idol(300, FL + 40, 1.0, INK, 0.7) + idol(480, FL + 40, 0.9, MC.white, 0.6) + idol(630, FL + 40, 0.75, MC.yellow, 0.5);
    g += fade(P(lt, 3.8, 4.4), `<g transform="translate(790,${FL + 30})">${glow(0, -80, 90 * (1 - P(lt, 4.4, 6)), 0.8)}${sawP(0, 0, 0.8, -10)}</g>`);
    if (lt > 4.4) g += Array.from({ length: 10 }, (_, i) => `<circle cx="${780 + 20 * Math.sin(i * 1.7)}" cy="${FL + 30 - 70 * ((lt * 0.5 + i * 0.1) % 1)}" r="3" fill="${MC.yellow}" opacity="${0.8 - ((lt * 0.5 + i * 0.1) % 1) * 0.8}"/>`).join('');
  }
  return g;
});
// V30 Puri today (247.54-251.94)
const V30 = mk((lt) => {
  let g = skyBg('dawn') + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#e7c98a"/>` + temple(480, FL - 10, 0.85) + chakraP(480, 55, 0.4, lt * 40);
  g += at(lt, 0.4, 340, FL + 55, idol(0, 0, 0.85, INK)) + at(lt, 0.8, 480, FL + 55, idol(0, 0, 0.75, MC.white)) + at(lt, 1.2, 600, FL + 55, idol(0, 0, 0.6, MC.yellow));
  g += diya(220, FL + 60, 0.9, lt) + diya(740, FL + 60, 0.9, lt + 1);
  return g;
});
// V31 Dadhichi bones -> vajra forged (251.94-261.88)
const V31 = mk((lt) => {
  let g = '';
  if (lt < 6.5) {
    g += bgForest(lt) + seated(MUNI, 300, FL - 40, 0.46, false, { armF: 30, armB: 20, eyeOpen: 0.1 }, {}, MC.saffron) + glow(300, 230, 110, 0.8);
    g += fade(P(lt, 1.8, 2.4), F(INDRA, 700, 0.44, lt, { armF: -100, armB: -100, headTilt: 12 }, true));
    for (let i = 0; i < 6; i++) { const t0 = 4.0 + i * 0.25; if (lt > t0) { const k = ease(P(lt, t0, t0 + 1.8)); g += `<g transform="translate(${lerp(300, 560, k) + 14 * i},${lerp(200, 150, k) - i * 12 + 6 * Math.sin(lt * 4 + i)}) rotate(${-30 + i * 22})">${glow(0, 0, 40, 0.5)}<rect x="-34" y="-7" width="68" height="14" rx="7" fill="${MC.white}" ${S(3)}/><circle cx="-34" cy="0" r="10" fill="${MC.white}" ${S(3)}/><circle cx="34" cy="0" r="10" fill="${MC.white}" ${S(3)}/></g>`; } }
  } else {
    g += bgPlain('#3a2a20', '#6b4423') + glow(520, 300, 230, 0.7) + anvilP(520, FL + 10, 1.2) + vajraP(520, FL - 70, 1.0, 90);
    g += F(VK, 280, 0.52, lt, { armF: -50 + 40 * Math.sin(lt * 8) }, false, { handItem: hamI }) + sparks(lt, 520, FL - 60, 6, 16, 110);
  }
  return g;
});
// V32 Indra with vajra (261.88-267.94)
const V32 = mk((lt) => {
  let g = skyBg('stormg') + cloud(200, 110, 1.3, '#6a5a8a') + cloud(740, 90, 1.1, '#6a5a8a');
  g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  const fl = Math.sin(lt * 9) > 0.7;
  if (fl) g += `<path d="M560,0 L520,120 L570,130 L520,250" fill="none" stroke="${MC.yellow}" stroke-width="10"/>`;
  g += F(INDRA, 360, 0.55, lt, { armF: -120 + sway(lt, 4, 5) }, false, { handItem: vajraP(0, -40, 0.8, 0).replace('translate(0,-40)', 'translate(0,-40)') });
  g += glow(380, 120, 90, 0.5);
  g += F(VK, 700, 0.42, lt, { armF: -50 + 20 * Math.sin(lt * 5) }, true, { handItem: hamI }) + anvilP(790, FL + 40, 0.5);
  return g;
});
// V33 two forms: Rigveda vs Puranas (267.94-274.99)
const V33 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + `<rect x="0" y="0" width="${W / 2}" height="${H}" fill="#2a1840"/>`;
  g += bgNight(lt).replace(/<rect[^>]*nightg[^>]*\/>/, '').replace(/<circle/g, '<circle').replace(/cx="(\d+(\.\d+)?)"/g, (m, a) => `cx="${Math.min(+a, 470)}"`);
  g += `<rect x="${W / 2 - 4}" y="0" width="8" height="${H}" fill="url(#tri)" ${S(2)}/>`;
  g += at(lt, 0.3, 480, 50, chip(0, 0, 'कथा के दो रूप', MC.maroon, 26));
  g += at(lt, 2.8, 240, 280, book(0, 0, 1, 0.8)) + at(lt, 3.2, 240, 440, chip(0, 0, 'वेद', MC.yellow, 28));
  g += at(lt, 1.2, 720, 330, `<g>${F(VK, 0, 0.5, lt, { armF: -40 }, false, { handItem: hamI }, 120)}</g>`) + at(lt, 1.6, 720, 450, chip(0, 0, 'पुराण', MC.red, 28));
  return g;
});
// V34 creator of the universe (274.99-282.72)
const V34 = mk((lt) => {
  let g = bgNight(lt, 'nightg');
  const k = ease(P(lt, 0, 2.5));
  g += glow(480, 250, 300 * k + 50, 0.7);
  for (let i = 0; i < 3; i++) g += `<circle cx="480" cy="250" r="${(120 + i * 70) * k}" fill="none" stroke="${MC.yellow}" stroke-width="3" stroke-dasharray="4 10" opacity=".6"/>`;
  g += F(VK, 480, 0.58, lt, { armF: -90 + sway(lt, 6, 3), armB: -90 }, false, {}, FL + 50);
  const orbs = [sunFace, (x, y) => moon(x, y, 22, 0.35), (x, y) => `<circle cx="${x}" cy="${y}" r="24" fill="${MC.blue}" ${S(3)}/><path d="M${x - 14},${y - 4} q10,-12 16,2 q-2,12 -12,8Z" fill="${MC.green}"/>`, (x, y) => lotus(x, y + 20, 0.4)];
  orbs.forEach((f, i) => { const a = lt * 0.5 + i * Math.PI / 2, x = 480 + 260 * Math.cos(a), y = 220 + 90 * Math.sin(a); if (lt > 1 + i * 0.6) g += fade(P(lt, 1 + i * 0.6, 1.6 + i * 0.6), f === sunFace ? sunFace(x, y, 26) : f(x, y)); });
  return g;
}, 0.05);
// V35 eyes, faces, arms, feet everywhere (282.72-293.08)
const V35 = mk((lt) => {
  let g = bgNight(lt, 'nightg');
  const grow = ease(P(lt, 0, 3)), s = lerp(0.35, 0.6, grow);
  g += glow(480, 250, 300 * grow + 40, 0.7);
  for (let i = 0; i < 12; i++) {
    const ang = -180 + i * 30 + lt * 6; const a = ang * Math.PI / 180;
    const x = 480 + Math.cos(a) * 230 * grow, y = 250 + Math.sin(a) * 175 * grow;
    const sym = i % 3 === 0 ? eyeP(0, 0, 1.2) : i % 3 === 1 ? handP(0, 0, 0.35, 0) : footP(0, 0, 0.9, 0);
    if (lt > 0.3 + i * 0.18) g += `<line x1="480" y1="250" x2="${x}" y2="${y}" stroke="${MC.yellow}" stroke-width="3" opacity=".5"/><g transform="translate(${x},${y})">${sym}</g>`;
  }
  g += F(VK, 480, s, lt, { armF: -90, armB: -90 }, false, {}, 250 + 210 * s);
  if (lt > 5.7) { const k = P(lt, 5.7, 7.5); for (let i = 0; i < 24; i++) { const a = i * 0.9, r = 120 + 320 * k * ((i % 5) / 5 + 0.3); g += `<circle cx="${480 + r * Math.cos(a) * 1.5}" cy="${250 + r * Math.sin(a) * 0.7}" r="${2 + (i % 3)}" fill="#fff" opacity="${0.8 * k}"/>`; } }
  return g;
}, 0.05);
// V36 Prabhasa's son (293.08-299.45)
const V36 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += F(PRAB, 220, 0.55, lt, { armF: -40 + sway(lt, 6, 3) }, false) + at(lt, 0.4, 220, 70, chip(0, 0, 'वसु प्रभास', MC.blue, 24));
  g += F(VK, 600, 0.5, lt, { armF: lt > 3.5 ? -45 + sway(lt, 6, 5) : 8 }, true, { handItem: lt > 3.5 ? hamI : '' });
  g += at(lt, 1.6, 410, 250, `<path d="M-70,0 L60,0 M30,-26 L66,0 L30,26" fill="none" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`);
  if (lt > 3.5) g += at(lt, 3.5, 780, 160, compassP(0, 0, 1)) + at(lt, 3.9, 840, 330, squareP(0, 0, 1)) + at(lt, 4.3, 440, 130, sawP(0, 0, 0.8)) + glow(600, 240, 150, 0.4);
  return g;
});
// V37 artisan communities worship (299.45-309.61)
const V37 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#c9a25e');
  g += `<g transform="translate(480,180)"><rect x="-90" y="-110" width="180" height="210" rx="14" fill="${MC.maroon}" ${S(5)}/><rect x="-76" y="-96" width="152" height="182" rx="8" fill="${MC.cream}" ${S(3)}/>${glow(0, -10, 80, 0.5)}${F(VK, 0, 0.22, lt, {}, false, {}, 76)}</g>` + marigold(380, 105, 7, 20);
  const kit = [hamI, sawI, '', ''], cl = [MAN, { ...MAN, uttariya: MC.red }, WOMAN, { ...MAN, dhoti: MC.yellow }];
  cl.forEach((p, i) => { g += F(p, 170 + i * 200, 0.36, lt, { armF: -100, armB: -100, headTilt: 6 * Math.sin(lt * 2 + i) }, i > 1, {}, FL + 60); });
  g += diya(300, FL + 70, 0.8, lt) + diya(660, FL + 70, 0.8, lt + 1);
  if (lt > 4.9) g += at(lt, 4.9, 170, 120, chip(0, 0, 'रचयिता', MC.blue, 24)) + at(lt, 7.9, 790, 120, chip(0, 0, 'शिल्पकार', MC.saffron, 24));
  return g;
});
// V38 both forms together; now (309.61-315.70)
const V38 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(480, 220, 260, 0.6);
  g += `<circle cx="480" cy="230" r="${190 + 6 * Math.sin(lt * 2)}" fill="none" stroke="${MC.yellow}" stroke-width="6" stroke-dasharray="4 12"/>`;
  g += F(VK, 480, 0.6, lt, { armF: -50 + sway(lt, 6, 3) }, false, { handItem: hamI });
  g += at(lt, 0.4, 250, 130, sunFace(0, 0, 30)) + at(lt, 0.8, 710, 140, moon(0, 0, 26, 0.3)) + at(lt, 1.4, 190, 340, compassP(0, 0, 1)) + at(lt, 1.8, 770, 340, sawP(0, 0, 1));
  if (lt > 3.6) g += at(lt, 3.6, 860, FL - 40, `<rect x="-50" y="-160" width="100" height="160" fill="#8a8f98" ${S(4)}/><rect x="-30" y="-230" width="26" height="80" fill="#8a8f98" ${S(4)}/>`) + gear(840, 150, 30, lt * 80);
  return g;
});
// V39 states in the east (315.70-325.47)
const V39 = mk((lt) => {
  let g = skyBg('dawn') + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#c9a25e"/>` + sunFace(860, 90, 40);
  const st: [string, number, number, number, string][] = [['पश्चिम बंगाल', 1.8, 150, 260, MC.red], ['ओडिशा', 3.3, 330, 330, MC.blue], ['झारखंड', 4.6, 500, 250, MC.green], ['बिहार', 5.6, 660, 330, MC.saffron], ['असम', 6.8, 810, 250, '#5a2a6a']];
  st.forEach(([n, t0, x, y, c]) => { g += at(lt, t0, x, y, `<line x1="0" y1="0" x2="0" y2="${FL - y - 40}" ${S(5)}/><path d="M0,0 L70,16 L0,34Z" fill="${c}" ${S(3)}/>${chip(0, -36, n, c, 22)}`) + at(lt, t0 + 0.1, x, FL - 30, diya(0, 0, 0.7, lt + x)); });
  return g;
});
// V40 factories cleaned (325.47-332.69)
const V40 = mk((lt) => {
  let g = bgPlain('#e9e2d2', '#8a8f98');
  g += `<rect x="60" y="150" width="840" height="${FL - 160}" fill="#c9bfa8" ${S(4)}/>` + [0, 1, 2].map((i) => `<rect x="${120 + i * 70}" y="60" width="44" height="100" fill="#8a8f98" ${S(4)}/><circle cx="${142 + i * 70}" cy="${40 - 10 * Math.sin(lt * 2 + i)}" r="${26 + i * 4}" fill="#fff" opacity=".7"/>`).join('');
  g += gear(600, 250, 52, lt * 60) + gear(690, 305, 38, -lt * 80) + gear(300, 270, 44, lt * 50, MC.blue);
  if (lt > 4.7) { g += [0, 1].map((i) => F(i ? WOMAN : MAN, 420 + i * 230 - 60 * Math.sin(lt * 3 + i), 0.4, lt, { armF: -35 + 15 * Math.sin(lt * 6 + i) }, false, { handItem: broomI })).join(''); g += Array.from({ length: 6 }, (_, i) => `<circle cx="${380 + i * 70 + 10 * Math.sin(lt * 5 + i)}" cy="${FL + 30 - 14 * Math.abs(Math.sin(lt * 4 + i))}" r="8" fill="#e2d9c5" opacity=".7"/>`).join(''); }
  return g;
});
// V41a machines garlanded (332.69-337.28)
const V41a = mk((lt) => {
  let g = bgPlain('#e9e2d2', '#8a8f98') + glow(480, 250, 280, 0.35);
  g += at(lt, 0.2, 230, FL - 30, `<rect x="-110" y="-110" width="220" height="110" fill="${MC.blue}" ${S(5)}/>${gear(0, -150, 42, lt * 20)}<rect x="-60" y="-80" width="120" height="50" fill="${MC.cream}" ${S(3)}/>`);
  g += at(lt, 0.9, 230, FL - 90, `<path d="M-120,0 Q0,50 120,0" fill="none" stroke="${MC.saffron}" stroke-width="14"/><path d="M-120,0 Q0,50 120,0" fill="none" ${S(2)} stroke-dasharray="3 12"/>`);
  g += at(lt, 1.6, 700, FL - 30, `<rect x="-130" y="-120" width="190" height="90" fill="${MC.red}" ${S(5)}/><rect x="60" y="-100" width="80" height="70" fill="${MC.yellow}" ${S(5)}/>${[-80, 80].map((x) => `<circle cx="${x}" cy="-20" r="30" fill="#2b2b2b" ${S(4)}/>`).join('')}`);
  g += at(lt, 2.2, 700, FL - 80, `<path d="M-130,-110 Q-40,-70 60,-110" fill="none" stroke="${MC.saffron}" stroke-width="12"/>`);
  g += at(lt, 2.8, 120, FL - 40, hammerP(0, 0, 0.9, 70)) + at(lt, 3.1, 470, FL - 20, `<path d="M-30,-40 L30,-40 L30,10 L-30,10Z" fill="${MC.yellow}" ${S(4)}/><path d="M-30,-40 L30,-40" ${S(6)}/>`);
  for (const [x, y, t0] of [[230, 200, 1.4], [700, 250, 2.6], [120, FL - 100, 3.2]]) g += at(lt, t0, x, y, `<circle r="9" fill="${MC.red}" ${S(2)}/>`);
  g += petals(lt, 21, 14);
  return g;
});
// V41b puja + prasad (337.28-342.71)
const V41b = mk((lt) => {
  let g = bgPlain('#fff0cf', '#c9a25e') + glow(480, 220, 240, 0.5);
  g += `<g transform="translate(480,200)"><rect x="-80" y="-110" width="160" height="190" rx="12" fill="${MC.maroon}" ${S(5)}/><rect x="-66" y="-96" width="132" height="162" rx="6" fill="${MC.cream}" ${S(3)}/>${F(VK, 0, 0.2, lt, {}, false, {}, 60)}</g>` + marigold(404, 100, 9, 18) + diya(380, 330, 0.9, lt) + diya(580, 330, 0.9, lt + 1);
  g += F(MAN, 220, 0.42, lt, { armF: -100, armB: -100, headTilt: 8 }, false, {}, FL + 50) + F(WOMAN, 730, 0.42, lt, { armF: -100, armB: -100 }, true, {}, FL + 50);
  if (lt > 2.8) g += at(lt, 2.8, 480, FL + 30, `<ellipse rx="70" ry="14" fill="${MC.cream}" ${S(3)}/>${[-34, -8, 18, 40].map((x, i) => `<circle cx="${x}" cy="${-14 - (i % 2) * 6}" r="14" fill="${MC.saffron}" ${S(2)}/>`).join('')}`);
  if (lt > 4.0) g += F(MAN, 880, 0.34, lt, { armF: -50 }, true, { handItem: plateI }, FL + 60);
  return g;
});
// V42 machines rest (342.71-348.12)
const V42 = mk((lt) => {
  let g = bgPlain('#e9e2d2', '#8a8f98');
  const rot = lt < 1.6 ? lt * 60 : 1.6 * 60 + 20 * ease(P(lt, 1.6, 2.6));
  g += gear(250, 250, 70, rot) + gear(370, 330, 46, -rot * 1.3) + gear(650, 260, 60, rot, MC.blue);
  g += at(lt, 0.6, 800, 120, `<circle r="40" fill="${MC.red}" ${S(4)}/><path d="M0,-24 L0,0 M-16,-16 A22,22 0 1,0 16,-16" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/>`);
  if (lt > 2.8) { g += hammerP(520, FL - 20, 1, 80) + sawP(620, FL - 10, 1, 0) + compassP(740, FL - 20, 0.9, 80); for (let i = 0; i < 3; i++) g += at(lt, 3.0 + i * 0.5, 540 + i * 70, 300 - i * 30, T(0, 0, 'Z', 40 - i * 6, MC.blue, 'Hind')); }
  return g;
});
// V43 kites fill the sky (348.12-359.83)
const V43 = mk((lt) => {
  let g = skyBg('dawn');
  g += cloud(180, 100, 0.9) + cloud(770, 80, 0.8);
  const cols = [MC.red, MC.blue, MC.green, MC.pink, MC.saffron, '#5a2a6a', MC.yellow, MC.red, MC.blue, MC.green, MC.pink, MC.saffron];
  const r = rnd(14);
  cols.forEach((c, i) => { const x = 70 + (i * 79) % 840 + 10 * Math.sin(lt * 1.5 + i), y = 110 + (r() * 190) + 14 * Math.sin(lt * 2 + i * 1.3), t0 = 2.4 + i * 0.4; g += fade(P(lt, t0, t0 + 0.4), kite(x, y, 0.8 + 0.2 * (i % 3), c, 14 * Math.sin(lt * 1.7 + i), lt)); });
  g += `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#8a5a3a"/>` + [0, 1, 2, 3].map((i) => `<rect x="${i * 260 - 20}" y="${FL - 70}" width="220" height="70" fill="${MC.cream}" ${S(4)}/>`).join('');
  if (lt > 7.6) g += [MAN, WOMAN, { ...MAN, uttariya: MC.red }].map((p, i) => F(p, 160 + i * 320, 0.4, lt, { armF: -120 + sway(lt, 10, 4 + i) }, i === 1, {}, FL - 10)).join('');
  if (lt > 8.2) g += at(lt, 8.2, 480, 60, chip(0, 0, 'पतंग', MC.red, 30));
  return g;
});
// V44 'wo kata' + tools day & fun (359.83-370.24)
const V44 = mk((lt) => {
  let g = skyBg('dawn') + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#8a5a3a"/>`;
  if (lt < 3.4) {
    const cut = P(lt, 0.8, 1.6);
    g += kite(300, 170 + 10 * Math.sin(lt * 3), 1, MC.red, 8, lt) + kite(lerp(640, 760, cut), lerp(210, 460, cut * cut), 1, MC.blue, lerp(0, 400, cut), lt);
    g += F(MAN, 180, 0.4, lt, { armF: -110 }, false, {}, FL - 10) + F(WOMAN, 820, 0.4, lt, { armF: -110 + sway(lt, 10, 6) }, true, {}, FL - 10);
    g += at(lt, 0.3, 250, 330, bubble(0, 0, 'वो काटा!', 220, 32));
  } else {
    g += glow(480, 250, 260, 0.4) + kite(480, 85 + 8 * Math.sin(lt * 2), 1.0, MC.red, 0, lt);
    [MAN, { ...MAN, uttariya: MC.red }, WOMAN].forEach((p, i) => { g += F(p, 250 + i * 230, 0.42, lt, { armF: -90 + (lt > 6.3 ? sway(lt, 14, 5 + i) : 0) }, i === 2, {}, FL - 10); });
    if (lt > 6.3) g += at(lt, 6.3, 150, 330, hammerP(0, 0, 0.9, 20)) + at(lt, 6.5, 810, 330, sawP(0, 0, 0.9, 0));
  }
  return g;
});
// V45 everything built by hands (370.24-379.98)
const V45 = mk((lt) => {
  let g = skyBg('dawn') + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#9a8a70"/>`;
  g += at(lt, 0.3, 480, FL - 30, `<path d="M-480,10 L480,10" stroke="#59606a" stroke-width="40"/><path d="M-480,10 L480,10" stroke="#fff" stroke-width="3" stroke-dasharray="26 22"/>`);
  g += at(lt, 1.5, 300, FL - 50, `<path d="M-200,0 Q0,-160 200,0" fill="none" stroke="#59606a" stroke-width="26"/><path d="M-200,0 L200,0" stroke="#59606a" stroke-width="12"/>${[-120, -60, 0, 60, 120].map((x) => `<line x1="${x}" y1="0" x2="${x}" y2="${-120 * (1 - (x / 200) ** 2)}" stroke="#59606a" stroke-width="5"/>`).join('')}`);
  g += at(lt, 2.8, 710, FL - 40, `<rect x="-60" y="-260" width="120" height="260" fill="#c9bfa8" ${S(5)}/>${Array.from({ length: 12 }, (_, i) => `<rect x="${-40 + (i % 3) * 30}" y="${-240 + Math.floor(i / 3) * 56}" width="20" height="30" fill="#bfe3f2" ${S(2)}/>`).join('')}`) + at(lt, 3.5, 850, FL - 40, temple(0, 0, 0.3));
  if (lt > 4.6) { const dim = P(lt, 7.3, 8.3); g += fade(P(lt, 4.6, 5.2), glow(480, 210, 120, 0.8) + handP(480, 220, 1.2, 0)); if (dim > 0) g += `<rect width="${W}" height="${H}" fill="#2a1840" opacity="${0.35 * dim}"/>` + fade(dim, handP(480, 220, 1.2, 0)); }
  return g;
});
// V46 remember those hands (379.98-383.94)
const V46 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#c9a25e') + glow(480, 230, 280, 0.6);
  [0, 1, 2].forEach((i) => { g += at(lt, 0.3 + i * 0.5, 250 + i * 230, 230, `<g>${glow(0, 0, 90, 0.5)}${handP(0, 0, 1.15, (i - 1) * 8, ['#d9915a', '#f0b27a', '#c98a5a'][i])}${marigold(-40, 70, 6, 16)}</g>`); });
  g += diya(380, FL + 40, 0.9, lt) + diya(580, FL + 40, 0.9, lt + 1) + petals(lt, 5, 16);
  return g;
});
// V47 the lesson (383.94-397.24)
const V47 = mk((lt) => {
  let g = '';
  if (lt < 4.1) {
    g += bgPlain('#f7e2b0', '#c9a25e') + `<g transform="translate(480,280) rotate(${2 * Math.sin(lt * 1.5)})"><path d="M-260,-120 L260,-120" ${S(8)}/><line x1="0" y1="-120" x2="0" y2="130" ${S(10)}/><path d="M-50,130 L50,130 L30,100 L-30,100Z" fill="${MC.maroon}" ${S(4)}/>` +
      `<path d="M-300,-110 L-220,-110 L-240,-40 L-280,-40Z" fill="${MC.cream}" ${S(4)}/><g transform="translate(-260,-60)"><rect x="-26" y="-34" width="52" height="26" fill="${MC.red}" ${S(3)}/><path d="M-26,-34 l26,-12 l26,12" fill="none" ${S(3)}/></g><path d="M220,-110 L300,-110 L280,-40 L240,-40Z" fill="${MC.cream}" ${S(4)}/><g transform="translate(260,-60)">${palace(0, 20, 0.12)}</g></g>`;
    g += at(lt, 2.1, 480, 70, chip(0, 0, 'कोई काम छोटा नहीं', MC.green, 26));
  } else if (lt < 9.0) {
    g += bgPlain('#fff0cf', '#c9a25e') + glow(480, 240, 230, 0.5);
    g += F(MAN, 360, 0.5, lt, { armF: -55 + 14 * Math.sin(lt * 4), headTilt: 8 }, false, { handItem: hamI }) + fade(P(lt, 4.4, 5.4) * 0.8, F(VK, 620, 0.5, lt, { armF: -20 }, true, {}) + glow(620, 160, 80, 0.5));
    } else {
    g += bgPlain('#fff0cf', '#c9a25e') + glow(480, 280, 250, 0.5);
    g += at(lt, 9.2, 300, FL, hammerP(0, 0, 1.3, 70)) + at(lt, 9.6, 480, FL + 10, sawP(0, 0, 1.2, 0)) + at(lt, 10.0, 660, FL, compassP(0, 0, 1.2, 80)) + marigold(260, FL - 120, 14, 32) + diya(240, FL + 20, 1, lt) + diya(720, FL + 20, 1, lt + 1);
    g += F(MAN, 480, 0.5, lt, { armF: -100, armB: -100, headTilt: 10 }, false, {}, FL - 40);
  }
  return g;
});
// V48 nine nights, demon with boon, gods lose (397.24-409.15)
const V48 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += moon(120, 90, 36, 0.4);
  for (let i = 0; i < 9; i++) { const t0 = 0.1 + i * 0.22; if (lt > t0) g += fade(P(lt, t0, t0 + 0.3), diya(120 + i * 90, 160, 0.9, lt + i)); }
  if (lt > 3.3) { const k = ease(P(lt, 3.3, 4.6)); g += glow(700, 300, 160 * k, 0.5) + F(DEMON, 700, 0.3 + 0.27 * k, lt, { armF: -80 + sway(lt, 8, 5) }, true, {}, FL + 70); }
  if (lt > 5.2 && lt < 8.0) g += at(lt, 5.2, 300, 300, `<circle r="70" fill="${MC.cream}" ${S(4)}/>${fig(MAN, 0, 56, 0.2, false, {})}${cross(0, 0, 2.2)}`);
  if (lt > 8.1) { const f = P(lt, 8.1, 10.5); [[VSH, 120], [SHIVA, 250], [INDRA, 380]].forEach(([o, x], i) => { g += F(o, x - 70 * f * (1 + 0.1 * i), 0.38, lt, { armF: 40, headTilt: 18 * f }, false, {}, FL + 70); }); }
  return g;
});
// V49 goddess from radiance; next episode (409.15-420.42)
const V49 = mk((lt) => {
  let g = bgNight(lt, 'nightg');
  const bm = P(lt, 0, 2.8);
  [[VSH, 200], [SHIVA, 480], [INDRA, 760]].forEach(([o, x], i) => { g += F(o, x, 0.34, lt, { armF: -80 }, false, {}, FL + 50) + `<path d="M${x},${FL - 120} L480,230" stroke="${MC.yellow}" stroke-width="${12 * Math.sin(Math.PI * Math.min(1, bm * 1.1)) + 3}" opacity="${0.5 * (lt < 3 ? bm : 1 - P(lt, 3, 4))}" stroke-linecap="round"/>`; });
  if (lt < 7.2) {
    const k = ease(P(lt, 2.4, 4));
    g += glow(480, 240, 260 * k + 30, 0.9) + fade(k, F(DEVI, 480, 0.55, lt, { armF: -40, armB: -50 }, false, { handItem: tridI }, FL + 20));
    g += at(lt, 3.6, 480, 80, T(0, 0, '॥ नौ दिन · नौ रूप ॥', 32, MC.yellow));
    for (let i = 0; i < 9; i++) { const t0 = 4.0 + i * 0.3; if (lt > t0) { const [x, y] = angle(480, 300, 300, Math.PI + (i / 8) * Math.PI); g += fade(P(lt, t0, t0 + 0.3), diya(x, y + 20, 0.8, lt + i)); } }
  } else {
    g += fade(P(lt, 7.2, 7.8), `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".92"/>`) + at(lt, 7.5, 480, 190, chip(0, 0, 'अगला वीडियो', MC.yellow, 26)) + at(lt, 7.9, 480, 290, T(0, 0, 'शारदीय नवरात्रि', 60, MC.yellow));
  }
  return g;
});
// V50 comment question (420.42-426.43)
const V50 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(480, 230, 260, 0.5);
  g += at(lt, 0.3, 200, 265, house(0, 0, 1.0, MC.cream, MC.maroon)) + at(lt, 1.2, 480, 265, `<rect x="-90" y="-120" width="180" height="120" fill="${MC.yellow}" ${S(4)}/><path d="M-100,-120 L100,-120 L80,-160 L-80,-160Z" fill="${MC.red}" ${S(4)}/><rect x="-26" y="-70" width="52" height="70" fill="#2b170a" ${S(3)}/>`) + at(lt, 2.4, 760, 265, `<rect x="-60" y="-220" width="120" height="220" fill="#c9bfa8" ${S(4)}/>${Array.from({ length: 12 }, (_, i) => `<rect x="${-40 + (i % 3) * 30}" y="${-200 + Math.floor(i / 3) * 48}" width="20" height="28" fill="#bfe3f2" ${S(2)}/>`).join('')}`);
  g += F(MAN, 200, 0.34, lt, { armF: -60 }, false, {}, FL + 60) + F(WOMAN, 480, 0.34, lt, { armF: -60 }, false, {}, FL + 60) + F({ ...MAN, uttariya: MC.red }, 760, 0.34, lt, { armF: -60 }, true, {}, FL + 60);
  if (lt > 3.6) g += at(lt, 3.6, 480, 45, `<rect x="-180" y="-34" width="360" height="62" rx="22" fill="${MC.cream}" ${S(3)}/>${[-30, 0, 30].map((x, i) => `<circle cx="${x}" cy="0" r="${6 + 3 * Math.max(0, Math.sin(lt * 7 - i))}" fill="${MC.red}"/>`).join('')}`);
  return g;
});
// V51 greeting (426.43-430.9)
const V51 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(150, 140, 54 + 3 * Math.sin(lt)) + sunFace(810, 140, 54 + 3 * Math.sin(lt)) + petals(lt, 7, 30);
  g += F(VK, 480, 0.55, lt, { armF: -100, armB: -100 }, false, {}, FL + 40);
  g += at(lt, 0.5, 480, 70, T(0, 0, 'जय विश्वकर्मा', 52, MC.red)) + at(lt, 2.3, 480, 135, chip(0, 0, 'जय माता दी', MC.red, 30));
  return g;
});

const LIST: [number, number, any][] = [
  [0, 8.12, V1], [8.12, 16.93, V2], [16.93, 23.34, V3a], [23.34, 31.57, V3b], [31.57, 42.68, V4], [42.68, 47.67, V5], [47.67, 59.43, V6], [59.43, 66.23, V7],
  [66.23, 71.40, V8], [71.40, 76.41, V9], [76.41, 85.73, V10], [85.73, 94.57, V11], [94.57, 107.07, V12], [107.07, 113.35, V13], [113.35, 124.14, V14],
  [124.14, 132.95, V15], [132.95, 139.39, V16], [139.39, 148.70, V17], [148.70, 157.98, V18], [157.98, 165.41, V19], [165.41, 175.18, V20], [175.18, 183.69, V21],
  [183.69, 192.73, V22], [192.73, 198.94, V23], [198.94, 208.28, V24], [208.28, 213.94, V25], [213.94, 222.69, V26], [222.69, 230.36, V27], [230.36, 238.43, V28],
  [238.43, 247.54, V29], [247.54, 251.94, V30], [251.94, 261.88, V31], [261.88, 267.94, V32], [267.94, 274.99, V33], [274.99, 282.72, V34], [282.72, 293.08, V35],
  [293.08, 299.45, V36], [299.45, 309.61, V37], [309.61, 315.70, V38], [315.70, 325.47, V39], [325.47, 332.69, V40], [332.69, 337.28, V41a], [337.28, 342.71, V41b],
  [342.71, 348.12, V42], [348.12, 359.83, V43], [359.83, 370.24, V44], [370.24, 379.98, V45], [379.98, 383.94, V46], [383.94, 397.24, V47], [397.24, 409.15, V48],
  [409.15, 420.42, V49], [420.42, 426.43, V50], [426.43, 430.9, V51],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
