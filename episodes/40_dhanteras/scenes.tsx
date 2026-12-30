// @ts-nocheck
// Episode 40 — Dhanteras (धनतेरस). Times below are absolute seconds in the voice track.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs, arm } from './mb';
import { ox } from './mb2';
import {
  W, H, FL, INK, MC, S, fig, seated, garland, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, lotus, moon, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  MUNI, QUEEN, MAN, WOMAN, KRISH, DURY, KAUR,
  book, frame, bgNight, bgPlain, diya, bubble, couch, lying, badge, horse,
} from './mb3';

type Fn = (lt: number, d: number) => string;
// lt inside every scene is the ABSOLUTE time (seconds) so cues can use timeline.txt directly.
const mk = (start: number, fn: Fn, push = 0.035) => ({ dur }: { t0: number; dur: number }) => {
  const f = useCurrentFrame();
  const lt = start + f / 30, d = dur / 30;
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
const up = (lt: number, t0: number, x: number, y: number, inner: string, dist = 70) => { if (lt < t0) return ''; const e = ease(prog(lt, t0, t0 + 0.7)); return `<g transform="translate(${x},${y + (1 - e) * dist})" opacity="${e.toFixed(3)}">${inner}</g>`; };

// ---- cast (new looks use existing figure options) ----
const DHANV = { skin: '#7a5a3e', crown: 'king', dhoti: MC.white, uttariya: MC.green };
const VISHNU = { skin: '#3b7fc4', crown: 'ram', dhoti: MC.yellow, uttariya: MC.red };
const SHIVA = { skin: '#dfe8f2', bun: true, bunColor: INK, dhoti: MC.saffron, uttariya: MC.white };
const DEVA = { skin: '#f0c28e', crown: 'king', dhoti: MC.blue, uttariya: MC.yellow };
const DEVA2 = { skin: '#e6b07c', crown: 'king', dhoti: MC.green, uttariya: MC.white };
const ASURA = { skin: '#a8503a', crown: 'king', beard: true, dhoti: '#5a2a6a', uttariya: MC.maroon };
const ASURA2 = { skin: '#8a3a3a', crown: 'king', dhoti: MC.maroon, uttariya: INK };
const LAKSH = { female: true, skin: '#f3c38d' };
const MOHINI = { female: true, skin: '#f0b27a' };
const PRINCE = { skin: '#e8b886', crown: 'king', dhoti: MC.red, uttariya: MC.yellow };
const BRIDE = { female: true, skin: '#e8b886' };
const KUBERA = { skin: '#e2a46e', crown: 'king', beard: true, dhoti: MC.green, uttariya: MC.yellow };

// ---- props ----
const kalashShape = (s = 1) => `<g transform="scale(${s})"><path d="M-30,-60 Q-52,-20 -30,18 Q0,34 30,18 Q52,-20 30,-60Z" fill="${MC.yellow}" ${S(4)}/><path d="M-40,-20 Q0,0 40,-20" fill="none" stroke="${MC.red}" stroke-width="5"/><path d="M-36,-34 Q0,-18 36,-34" fill="none" ${S(2)} stroke-dasharray="3 5"/><rect x="-22" y="-72" width="44" height="14" rx="5" fill="${MC.saffron}" ${S(3)}/><path d="M-30,-84 Q-34,-110 0,-96 Q34,-110 30,-84Z" fill="${MC.green}" ${S(3)}/><circle cy="-100" r="14" fill="${MC.cream}" ${S(3)}/></g>`;
const kalash = (x: number, y: number, s: number, lt: number, gl = 1) => `<g transform="translate(${x},${y})">${gl ? glow(0, -40 * s, (80 + 6 * Math.sin(lt * 4)) * s * gl, 0.85) : ''}${kalashShape(s)}</g>`;
const handK = (armF: number, s = 0.55) => `<g transform="translate(9,-185) rotate(${-armF})"><g transform="translate(0,-34)">${kalashShape(s)}</g></g>`;
const herb = (x: number, y: number, s = 1, lt = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${3 * Math.sin(lt * 2 + x)})"><path d="M0,0 Q4,-50 0,-100" fill="none" ${S(4)}/>` + [20, 45, 70, 95].map((h, i) => `<path d="M0,${-h} q${i % 2 ? 36 : -36},-6 ${i % 2 ? 40 : -40},-34 q${i % 2 ? -34 : 34},4 ${i % 2 ? -40 : -40 * -1},34Z" fill="${MC.leaf}" ${S(2.5)}/>`).join('') + `</g>`;
const heart = (x: number, y: number, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,40 C-70,-4 -48,-58 0,-24 C48,-58 70,-4 0,40Z" fill="${col}" ${S(4)}/></g>`;
const waves = (lt: number, y = 330, col = '#2f6fb5', line = '#9cc3ea', op = 1) => { let g = `<g opacity="${op}"><rect x="0" y="${y}" width="${W}" height="${H - y}" fill="${col}"/>`; for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = -60 + j * 280 + ((lt * 22 * (i % 2 ? 1 : -1)) % 280); g += `<path d="M${x},${y + 24 + i * 24} q35,-14 70,0 t70,0 t70,0 t70,0" fill="none" stroke="${line}" stroke-width="3"/>`; } return g + `</g>`; };
const coinPile = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-10" rx="80" ry="26" fill="${MC.yellow}" ${S(4)}/>` + [[-40, -38], [10, -46], [50, -34], [-10, -62], [28, -64], [-60, -20], [60, -16]].map(([cx, cy]) => `<ellipse cx="${cx}" cy="${cy}" rx="22" ry="9" fill="${MC.yellow}" ${S(3)}/><ellipse cx="${cx}" cy="${cy}" rx="11" ry="4" fill="none" ${S(1.5)}/>`).join('') + `</g>`;
const pot = (x: number, y: number, s = 1, col = '#d9a441') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,-80 Q-64,-30 -36,0 L36,0 Q64,-30 40,-80Z" fill="${col}" ${S(4)}/><rect x="-46" y="-92" width="92" height="16" rx="6" fill="${col}" ${S(4)}/><path d="M-40,-50 Q0,-36 40,-50" fill="none" ${S(2)}/></g>`;
const thali = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="90" ry="24" fill="#d9a441" ${S(4)}/><ellipse cx="0" cy="-4" rx="70" ry="16" fill="#f0c968" ${S(2)}/></g>`;
const bar = (x: number, y: number, col: string, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,0 L-40,-36 L40,-36 L60,0Z" fill="${col}" ${S(4)}/><path d="M-30,-24 L-10,-24" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/></g>`;
const elephant = (x: number, y: number, s = 1, col = '#f2f4f6') => `<g transform="translate(${x},${y}) scale(${s})">` + [-50, -20, 40, 68].map((lx) => `<rect x="${lx - 14}" y="-70" width="28" height="70" rx="8" fill="${col}" ${S(4)}/>`).join('') + `<ellipse cx="0" cy="-110" rx="92" ry="58" fill="${col}" ${S(4)}/><path d="M-40,-150 Q0,-170 40,-150 L36,-120 Q0,-108 -36,-120Z" fill="${MC.red}" ${S(3)}/><path d="M-40,-150 Q0,-170 40,-150" fill="none" stroke="${MC.yellow}" stroke-width="5"/><ellipse cx="96" cy="-146" rx="44" ry="40" fill="${col}" ${S(4)}/><path d="M122,-130 Q170,-110 152,-56 Q146,-34 132,-40" fill="none" ${S(22)}/><path d="M122,-130 Q170,-110 152,-56 Q146,-34 132,-40" fill="none" stroke="${col}" stroke-width="15" stroke-linecap="round"/><path d="M116,-118 Q146,-100 150,-84" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" ${S(1)}/><ellipse cx="72" cy="-140" rx="20" ry="30" fill="${col}" ${S(3)}/><circle cx="108" cy="-156" r="5" fill="${INK}"/></g>`;
const gem = (x: number, y: number, s = 1, lt = 0) => `<g transform="translate(${x},${y}) scale(${s})">${glow(0, -30, 70 + 5 * Math.sin(lt * 5), 0.8)}<path d="M-34,-40 L-18,-70 L18,-70 L34,-40 L0,0Z" fill="${MC.pink}" ${S(4)}/><path d="M-34,-40 L34,-40 M-18,-70 L0,-40 L18,-70 M0,-40 L0,0" fill="none" ${S(2)}/></g>`;
const parijat = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y})">${tree(0, 0, s)}` + [[-40, -150], [30, -190], [-10, -120], [50, -140], [-60, -190]].map(([a, b]) => `<circle cx="${a * s * 1.8}" cy="${b * s * 1.9}" r="${7 * s * 1.8}" fill="${MC.pink}" ${S(2)}/>`).join('') + `</g>`;
const star = (x: number, y: number, r: number, col = MC.yellow) => `<path d="M${x},${y - r} L${x + r * 0.3},${y - r * 0.3} L${x + r},${y} L${x + r * 0.3},${y + r * 0.3} L${x},${y + r} L${x - r * 0.3},${y + r * 0.3} L${x - r},${y} L${x - r * 0.3},${y - r * 0.3}Z" fill="${col}" ${S(2)}/>`;
const diyaU = (x: number, y: number, s: number, lt: number, lit: boolean) => (lit ? diya(x, y, s, lt) : `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26,-12 Q0,18 26,-12Z" fill="#b3541e" ${S(3)}/></g>`);
const note = (x: number, y: number, lt: number, k = 0) => `<text x="${x + 10 * Math.sin(lt * 2 + k)}" y="${y - ((lt * 30 + k * 40) % 80)}" font-size="34" font-family="Hind" fill="${MC.red}" opacity="${(1 - ((lt * 30 + k * 40) % 80) / 80).toFixed(2)}">♪</text>`;
// four-armed Dhanvantari
const extraArm = (sk: string, ang: number, shx: number, item: string) => `<g transform="rotate(${ang} ${shx} -398)">${arm(sk, [shx, -398], 0, {}, true)}<g transform="translate(${shx + 3},-186) rotate(${-ang})">${item}</g></g>`;
const dhanv = (x: number, y: number, s: number, lt: number, four = false, items: string[] = []) => {
  let g = '';
  if (four) g += `<g transform="translate(${x},${y}) scale(${s})">${extraArm(DHANV.skin, 112, -14, items[0] || '')}${extraArm(DHANV.skin, -150, 20, items[1] || '')}</g>`;
  g += fig(DHANV, x, y, s, false, { armF: -75, armB: -6, eyeOpen: blink(lt) }, { handItem: handK(-75), garland: true });
  return g;
};
const conchS = `<g transform="scale(.8)"><path d="M-40,0 C-40,-30 0,-40 40,-20 C60,-10 50,10 30,12 C0,16 -30,20 -40,0Z" fill="#fff8ec" ${S(3)}/><path d="M-20,-6 Q0,-20 24,-10 M-10,4 Q8,-6 30,0" fill="none" ${S(2)}/></g>`;
const chakraS = `<g><circle r="30" fill="${MC.yellow}" ${S(4)}/><circle r="12" fill="none" ${S(3)}/>${[0, 45, 90, 135].map((a) => `<line x1="-30" y1="0" x2="30" y2="0" ${S(3)} transform="rotate(${a})"/>`).join('')}</g>`;
const cobra = (x: number, y: number, s: number, lt: number, coil = false) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="70" ry="18" fill="#3a3a52" ${S(4)}/><ellipse cx="0" cy="-26" rx="52" ry="16" fill="#3a3a52" ${S(4)}/><path d="M0,-30 C60,-60 -30,-100 20,-150" fill="none" ${S(36)}/><path d="M0,-30 C60,-60 -30,-100 20,-150" fill="none" stroke="#3a3a52" stroke-width="28" stroke-linecap="round"/><path d="M20,-150 C-20,-170 -20,-220 20,-236 C60,-220 60,-170 20,-150Z" fill="#3a3a52" ${S(4)}/><path d="M0,-186 Q20,-176 40,-186" fill="none" stroke="${MC.yellow}" stroke-width="5"/><circle cx="10" cy="-206" r="5" fill="#fff6c8"/><circle cx="30" cy="-206" r="5" fill="#fff6c8"/><circle cx="10" cy="-206" r="2" fill="${MC.red}"/><circle cx="30" cy="-206" r="2" fill="${MC.red}"/></g>`;
const mandara = (cx: number, base: number, s: number, lt: number, spin = 1) => {
  let g = `<g transform="translate(${cx},${base}) scale(${s})"><path d="M-130,0 L-45,-250 Q0,-300 45,-250 L130,0Z" fill="#a0603a" ${S(5)}/>`;
  for (let i = 0; i < 6; i++) { const h = ((i * 42 + lt * 26 * spin) % 250) + 6; const w = 130 - 85 * (h / 250) - 4; g += `<path d="M${-w},${-h} Q0,${-h + 18} ${w},${-h}" fill="none" stroke="${MC.maroon}" stroke-width="5" opacity=".8"/>`; }
  return g + `<path d="M-30,-262 L0,-300 L30,-262Z" fill="${MC.green}" ${S(3)}/></g>`;
};
const vasuki = (x1: number, x2: number, y: number, lt: number, amp = 10) => { let pts = ''; for (let x = x1; x <= x2; x += 20) pts += `${x === x1 ? 'M' : 'L'}${x},${(y + amp * Math.sin(x / 38 + lt * 3)).toFixed(1)} `; const hy = y + amp * Math.sin(x2 / 38 + lt * 3); return `<path d="${pts}" fill="none" ${S(24)}/><path d="${pts}" fill="none" stroke="#3f8f4f" stroke-width="16" stroke-linecap="round"/><path d="${pts}" fill="none" stroke="${MC.yellow}" stroke-width="5" stroke-dasharray="3 14"/><g transform="translate(${x2},${hy})"><ellipse cx="14" cy="0" rx="30" ry="22" fill="#3f8f4f" ${S(4)}/><circle cx="22" cy="-6" r="4" fill="#fff6c8"/><path d="M42,4 l16,6 l-16,0" fill="${MC.red}"/></g>`; };
const seaGlow = (lt: number) => `<ellipse cx="480" cy="410" rx="${120 + 10 * Math.sin(lt * 3)}" ry="24" fill="none" stroke="#fff6c8" stroke-width="3" opacity=".7"/>`;
const shelf = (x: number, y: number, w: number, label: string, col: string) => `<g transform="translate(${x},${y})"><rect x="${-w / 2}" y="-26" width="${w}" height="44" rx="22" fill="${col}" ${S(3)}/><text y="6" text-anchor="middle" font-family="Hind" font-weight="700" font-size="22" fill="#fff">${label}</text></g>`;
const house = (x: number, base: number, s = 1, lit = 1) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-130" y="-190" width="260" height="190" fill="#e8b27a" ${S(5)}/><path d="M-150,-190 L0,-290 L150,-190Z" fill="${MC.red}" ${S(5)}/><rect x="-36" y="-130" width="72" height="130" rx="30" fill="#2b170a" ${S(4)}/><rect x="-36" y="-130" width="72" height="130" rx="30" fill="url(#glowY)" opacity="${0.5 * lit}"/><rect x="-110" y="-150" width="46" height="50" fill="#2b170a" stroke="${MC.yellow}" stroke-width="4"/><rect x="64" y="-150" width="46" height="50" fill="#2b170a" stroke="${MC.yellow}" stroke-width="4"/></g>`;
const frameImg = (x: number, y: number, s: number, lt: number) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-120" width="180" height="230" rx="14" fill="${MC.maroon}" ${S(5)}/><rect x="-76" y="-106" width="152" height="202" rx="8" fill="#f7e2b0"/>${glow(0, -10, 90, 0.7)}${fig(DHANV, 0, 80, 0.3, false, { armF: -75, armB: -6 }, { handItem: handK(-75, 0.5) })}</g>`;
const scrollS = (x: number, y: number, w: number, h: number, title: string, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="${-w / 2}" y="0" width="${w}" height="${h}" fill="${MC.cream}" ${S(4)}/><rect x="${-w / 2 - 14}" y="-14" width="${w + 28}" height="28" rx="14" fill="${MC.maroon}" ${S(3)}/><rect x="${-w / 2 - 14}" y="${h - 14}" width="${w + 28}" height="28" rx="14" fill="${MC.maroon}" ${S(3)}/><text x="0" y="52" text-anchor="middle" font-family="NSB" font-weight="800" font-size="30" fill="${MC.red}">${title}</text></g>`;
const mini = (kind: string, x: number, y: number, lt: number) => kind === 'cow' ? ox(x, y, 0.45, lt) : kind === 'horse' ? horse(x - 30, y, 0.5, lt) : kind === 'ele' ? elephant(x - 40, y, 0.5) : kind === 'gem' ? gem(x, y, 0.8, lt) : kind === 'tree' ? parijat(x, y, 0.4) : kind === 'lotus' ? lotus(x, y, 0.5) : kind === 'kal' ? kalash(x, y, 0.8, lt) : '';

// ============ scenes ============
// 1 hook: sea at night, figure rises with golden pot
const A1 = mk(0, (lt) => {
  let g = bgNight(lt) + moon(780, 110, 46, 0.25);
  g += waves(lt, 330, '#1f3f7a', '#6f9ad0');
  const r = ease(prog(lt, 6.1, 11));
  const by = lerp(FL + 280, FL + 20, r);
  if (lt > 6) g += glow(480, by - 250, 220 * r, 0.7 * r);
  if (lt > 6) g += fig(DHANV, 480, by, 0.55, false, { armF: lerp(0, -75, prog(lt, 12.5, 13.8)), armB: -6, eyeOpen: blink(lt) }, { handItem: handK(-75, 0.6), garland: lt > 9.67 });
  g += waves(lt + 3, 400, '#1f3f7a', '#6f9ad0', 0.9);
  g += `<g opacity="${(0.5 + 0.3 * Math.sin(lt)).toFixed(2)}">${seaGlow(lt)}</g>`;
  return g;
});
// 2 devas and asuras hold their breath; the pot glows
const A2 = mk(15.74, (lt) => {
  let g = bgNight(lt) + waves(lt, 360, '#1f3f7a', '#6f9ad0');
  [0, 1, 2].forEach((i) => { g += fig(i % 2 ? DEVA2 : DEVA, 80 + i * 90, FL + 40, 0.38, false, { armF: 8, armB: -6, eyeOpen: blink(lt + i) }); g += fig(i % 2 ? ASURA2 : ASURA, 880 - i * 90, FL + 40, 0.38, true, { armF: 8, armB: -6, eyeOpen: blink(lt + i + 0.5) }); });
  g += glow(480, 240, 200 * prog(lt, 19.4, 20.4) + 60, 0.7) + kalash(480, 300 + 6 * Math.sin(lt * 2), 1.7, lt);
  g += at(lt, 21.0, 480, 420, chip(0, 0, 'अमृत', MC.yellow, 30));
  g += waves(lt, 440, '#1f3f7a', '#6f9ad0', 0.85);
  return g;
});
// 3 Dhanvantari + Dhanteras title
const A3 = mk(23.06, (lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 120, 52 + 3 * Math.sin(lt));
  g += glow(300, 260, 220, 0.6) + dhanv(300, FL + 50, 0.62, lt);
  g += at(lt, 23.2, 300, 70, chip(0, 0, 'धन्वंतरि', MC.green, 30));
  for (let i = 0; i < 3; i++) g += diya(640 + i * 90, 450, 0.8, lt + i);
  g += at(lt, 28.45, 700, 250, T(0, 0, 'धनतेरस', 74, MC.red));
  return g;
});
// 4 first day of five; trayodashi
const A4 = mk(31.59, (lt) => {
  let g = bgNight(lt) + moon(130, 110, 50, lerp(0.05, 0.3, ease(prog(lt, 36.2, 39))));
  g += at(lt, 31.7, 480, 80, chip(0, 0, 'दिवाली के ५ दिन', MC.saffron, 30));
  for (let i = 0; i < 5; i++) g += diyaU(200 + i * 140, 190, 1.2, lt + i, i === 0 ? lt > 32.5 : false);
  g += at(lt, 33.0, 200, 250, chip(0, 0, 'पहला दिन', MC.red, 22));
  g += at(lt, 36.2, 520, 300, chip(0, 0, 'कार्तिक · कृष्ण पक्ष', MC.blue, 24));
  g += at(lt, 40.42, 220, 330, badge(0, 0, '१३', 'तेरहवीं', MC.maroon, 0.7));
  g += at(lt, 43.0, 560, 400, chip(0, 0, 'धन', MC.yellow, 34)) + at(lt, 43.9, 680, 400, T(0, 10, '+', 40, MC.cream)) + at(lt, 44.3, 800, 400, chip(0, 0, 'तेरस', MC.green, 34));
  return g;
});
// 5 date + shopping
const A5 = mk(46.54, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += at(lt, 46.6, 230, 230, badge(0, 0, '२७', 'अक्टूबर', MC.red, 1.2)) + at(lt, 48.4, 230, 80, chip(0, 0, '२०२७', MC.maroon, 28)) + at(lt, 50.4, 230, 440, chip(0, 0, 'बुधवार', MC.blue, 24));
  g += up(lt, 52.56, 520, 400, coinPile(0, 0, 0.9)) + at(lt, 52.7, 520, 250, chip(0, 0, 'सोना', MC.yellow, 24));
  g += up(lt, 53.96, 660, 400, bar(0, 0, '#cfd6dc', 1.1)) + at(lt, 54.1, 660, 250, chip(0, 0, 'चाँदी', MC.blue, 24));
  g += up(lt, 55.0, 810, 400, pot(0, 0, 1.1)) + at(lt, 55.1, 810, 250, chip(0, 0, 'बर्तन', MC.saffron, 24));
  g += glow(660, 330, 200, 0.3);
  return g;
});
// 6 the root is health, not wealth
const A6 = mk(57.24, (lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 230, 240, 0.5);
  g += kalash(480, 330, 1.9, lt);
  g += up(lt, 57.5, 200, 330, coinPile(0, 0, 1.2));
  if (lt > 59.0) g += at(lt, 59.0, 200, 270, `<path d="M-60,-60 L60,60 M60,-60 L-60,60" stroke="${MC.red}" stroke-width="14" stroke-linecap="round"/>`);
  g += at(lt, 59.79, 770, 250, heart(0, 0, 2.2)) + at(lt, 60.4, 770, 400, chip(0, 0, 'सेहत', MC.red, 34));
  g += at(lt, 57.5, 480, 76, chip(0, 0, 'असली कहानी', MC.green, 26));
  return g;
});
// 7 five days
const A7 = mk(63.19, (lt) => {
  let g = bgNight(lt);
  g += at(lt, 63.3, 480, 70, badge(0, 0, '५', 'दिन', MC.saffron, 0.5));
  const names = ['धनतेरस', 'नरक चतुर्दशी', 'दिवाली', 'गोवर्धन पूजा', 'भाई दूज'], tt = [65.66, 67.28, 71.17, 73.85, 75.91];
  names.forEach((n, i) => { const x = 110 + i * 185; g += diyaU(x, 330, 1.35, lt + i, lt > tt[i]); g += at(lt, tt[i], x, 410, chip(0, 0, n, [MC.yellow, MC.red, MC.saffron, MC.green, MC.pink][i], i === 1 || i === 3 ? 19 : 22)); });
  g += up(lt, 67.5, 295, 190, `<g>${cloud(0, 0, 0.5, '#5a4a7a')}</g>`, 30);
  g += up(lt, 71.4, 480, 200, lotus(0, 0, 0.7), 30);
  g += up(lt, 74.0, 665, 215, `<path d="M-60,0 L-20,-60 Q0,-80 20,-60 L60,0Z" fill="#a0603a" ${S(3)}/>`, 30);
  g += up(lt, 76.0, 850, 215, fig(MAN, -20, 40, 0.16, false, { armF: 8, armB: -6 }) + fig(WOMAN, 24, 40, 0.16, true, { armF: 8, armB: -6 }), 30);
  return g;
});
// 8 Durvasa's curse
const A8 = mk(81.65, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += at(lt, 81.8, 480, 66, chip(0, 0, 'समुद्र मंथन', MC.blue, 30));
  const cu = prog(lt, 85.8, 87);
  g += fig({ ...MUNI, skin: '#b5683a', dhoti: MC.saffron, uttariya: MC.red }, 150, FL + 40, 0.5, false, { armF: lt > 85.8 ? -100 : 8, armB: lt > 85.8 ? -100 : -6, eyeOpen: blink(lt) });
  g += at(lt, 85.9, 150, 120, chip(0, 0, 'ऋषि दुर्वासा', MC.red, 22));
  if (cu > 0) g += `<g opacity="${(1 - prog(lt, 88.6, 89.4)).toFixed(2)}"><path d="M240,230 L300,260 L270,270 L350,320 L318,326 L400,380" fill="none" stroke="${MC.yellow}" stroke-width="9" stroke-linecap="round" transform="translate(${(cu - 1) * 60},0)"/></g>`;
  const dr = cu > 0.8 ? 1 : 0;
  [0, 1, 2].forEach((i) => { g += fig(i % 2 ? DEVA2 : DEVA, 440 + i * 90, FL + 40 + dr * 14, 0.38, false, { armF: dr ? 40 : 8, armB: -6, headTilt: dr ? 20 : 0, eyeOpen: dr ? 0.4 : blink(lt + i) }); });
  g += at(lt, 87.5, 530, 140, chip(0, 0, 'देवता कमज़ोर', MC.blue, 22));
  [0, 1].forEach((i) => { g += fade(prog(lt, 90.2 + i * 0.3, 90.8 + i * 0.3), fig(i ? ASURA2 : ASURA, 800 + i * 110, FL + 30, 0.5, true, { armF: -100, armB: -100, eyeOpen: blink(lt) })); });
  g += at(lt, 90.9, 850, 80, chip(0, 0, 'असुर ताक़तवर', MC.maroon, 22));
  return g;
});
// 9 Vishnu advises: churn the milk-sea
const A9 = mk(92.63, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += `<rect x="0" y="330" width="360" height="${H}" fill="#e6f4f8" ${S(4)}/>`;
  for (let i = 0; i < 4; i++) g += `<path d="M${10 + ((lt * 18 + i * 90) % 100)},${370 + i * 30} q30,-12 60,0 t60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`;
  g += at(lt, 95.13, 180, 440, chip(0, 0, 'क्षीरसागर', MC.blue, 24));
  g += glow(520, 240, 180, 0.5) + fig(VISHNU, 520, FL + 40, 0.52, false, { armF: lt > 95.1 ? -100 : -50, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 92.8, 520, 70, chip(0, 0, 'भगवान विष्णु', MC.blue, 24));
  [0, 1, 2].forEach((i) => { g += fig(i % 2 ? DEVA2 : DEVA, 700 + i * 90, FL + 40, 0.38, true, { armF: 8, armB: -6, eyeOpen: blink(lt + i) }); });
  g += up(lt, 97.0, 180, 290, kalash(0, 0, 1.0, lt), 30);
  return g;
});
// 10 Mandara + Vasuki + Kurma
const A10 = mk(99.75, (lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(840, 100, 40);
  const sink = lt > 105.4 ? 1 : 0;
  const mb = lt < 105.4 ? 380 : lt < 107.15 ? lerp(380, 440, prog(lt, 105.4, 107)) : lerp(440, 372, ease(prog(lt, 107.3, 109.2)));
  g += `<rect x="0" y="380" width="${W}" height="${H}" fill="#2f6fb5"/>`;
  if (lt > 107.15) { const k = ease(prog(lt, 107.15, 108.3)); g += `<g transform="translate(480,${520 - 40 * k}) scale(${0.4 + 0.7 * k})" opacity="${k}">${glow(0, -40, 160, 0.6)}<path d="M-150,0 Q-140,-120 0,-130 Q140,-120 150,0Z" fill="#6a9a4a" ${S(5)}/>${[-80, -30, 30, 80].map((x) => `<path d="M${x - 20},-20 q20,-40 40,0" fill="none" ${S(3)}/>`).join('')}<ellipse cx="170" cy="-20" rx="36" ry="26" fill="#6a9a4a" ${S(4)}/><circle cx="180" cy="-26" r="5" fill="${INK}"/><rect x="-110" y="-10" width="40" height="30" rx="10" fill="#6a9a4a" ${S(4)}/><rect x="70" y="-10" width="40" height="30" rx="10" fill="#6a9a4a" ${S(4)}/></g>`; }
  g += at(lt, 99.9, 480, 66, chip(0, 0, 'मंदराचल पर्वत', MC.maroon, 26));
  g += `<g transform="translate(0,${(mb - 380)})">${mandara(480, 400, 1, lt, 0.7)}</g>`;
  if (lt > 102.4) { const wr = ease(prog(lt, 102.4, 104)); g += `<g opacity="${wr}"><path d="M420,${300 + (mb - 380)} Q480,${268 + (mb - 380)} 540,${300 + (mb - 380)}" fill="none" ${S(18)}/><path d="M420,${300 + (mb - 380)} Q480,${268 + (mb - 380)} 540,${300 + (mb - 380)}" fill="none" stroke="#3f8f4f" stroke-width="12" stroke-linecap="round"/><path d="M432,${240 + (mb - 380)} Q480,${214 + (mb - 380)} 530,${240 + (mb - 380)}" fill="none" stroke="#3f8f4f" stroke-width="12" stroke-linecap="round"/></g>`; g += at(lt, 102.6, 740, 160, chip(0, 0, 'वासुकि नाग', MC.green, 24)); }
  g += waves(lt, 420, '#2f6fb5', '#9cc3ea', 0.7);
  g += at(lt, 108.5, 760, 470, chip(0, 0, 'कच्छप — विष्णु', MC.green, 22));
  return g;
}, 0.04);

const churn = (lt: number, tired = 0, vortexT = 999, hopeT = 999) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(840, 90, 36);
  g += `<rect x="0" y="390" width="${W}" height="${H}" fill="#2f6fb5"/>`;
  const p = Math.sin(lt * 2.6);
  g += mandara(480, 410, 1, lt, 1.2 + p);
  if (lt > vortexT) { for (let k = 0; k < 3; k++) g += `<ellipse cx="480" cy="${415 + k * 8}" rx="${150 + k * 40}" ry="${26 + k * 8}" fill="none" stroke="#e6f4f8" stroke-width="4" stroke-dasharray="14 12" stroke-dashoffset="${(-lt * 60 * (k + 1)) % 100}" opacity="${0.8 - k * 0.2}"/>`; }
  g += vasuki(250, 700, 350 + p * 6, lt, 8);
  for (let i = 0; i < 4; i++) {
    const dx = 10 * p, tilt = tired ? 16 : 0;
    g += fig(i % 2 ? DEVA2 : DEVA, 60 + i * 62 + dx, FL + 50, 0.36, false, { armF: -70, armB: -60, headTilt: tilt, eyeOpen: tired ? 0.5 : blink(lt + i) });
    g += fig(i % 2 ? ASURA2 : ASURA, 900 - i * 62 - dx, FL + 50, 0.36, true, { armF: -70, armB: -60, headTilt: tilt, eyeOpen: tired ? 0.5 : blink(lt + i + 0.4) });
  }
  g += waves(lt, 470, '#2f6fb5', '#9cc3ea', 0.8);
  if (tired) for (let i = 0; i < 6; i++) g += `<path d="M${90 + i * 40 + (i > 2 ? 520 : 0)},${250 + ((lt * 60 + i * 20) % 40)} q6,10 0,16 q-6,-6 0,-16Z" fill="#9cc3ea" ${S(1.5)}/>`;
  return g;
};
// 11a churning begins
const A11 = mk(111.54, (lt) => {
  let g = churn(lt);
  g += at(lt, 111.7, 170, 90, chip(0, 0, 'देवता', MC.blue, 26)) + at(lt, 112.6, 790, 90, chip(0, 0, 'असुर', MC.maroon, 26));
  g += at(lt, 114.82, 480, 70, T(0, 0, 'मंथन!', 60, MC.red));
  return g;
});
// 11b whirlpools, tired, still pulling
const A11b = mk(120.79, (lt) => {
  let g = churn(lt, lt > 124.04 ? 1 : 0, 120.8);
  g += at(lt, 121.0, 480, 80, chip(0, 0, 'भँवर', MC.blue, 28));
  if (lt > 128.43) g += at(lt, 128.43, 480, 150, `<g>${glow(0, 0, 90, 0.7)}${kalashShape(1.0)}</g>`);
  if (lt > 126.28) g += at(lt, 126.5, 480, 70, chip(0, 0, 'हार नहीं मानी', MC.maroon, 30));
  return g;
});
// 12 poison and Shiva
const A12 = mk(132.19, (lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#stormg)"/>` + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#2a1a2e"/>`;
  g += waves(lt, 360, '#27406f', '#5c7ab0', 0.9);
  g += at(lt, 132.4, 480, 66, chip(0, 0, 'रत्न', MC.yellow, 28));
  const pg = ease(prog(lt, 135.06, 138)) * (1 - 0.75 * prog(lt, 142, 143.6));
  if (pg > 0) for (let i = 0; i < 6; i++) g += `<ellipse cx="${250 + i * 40 + 10 * Math.sin(lt * 2 + i)}" cy="${300 - i * 10}" rx="${(60 + 40 * (i % 3)) * pg}" ry="${(40 + 20 * (i % 2)) * pg}" fill="#2f4a2a" opacity=".75" ${S(2)}/>`;
  if (lt > 135.06) g += at(lt, 135.2, 300, 180, chip(0, 0, 'हलाहल विष', '#2f4a2a', 24));
  const sh = lt > 137.8 && lt < 141 ? 4 * Math.sin(lt * 40) : 0;
  [0, 1].forEach((i) => { g += fig(i ? ASURA : DEVA, 70 + i * 90 + sh, FL + 40, 0.4, false, { armF: lt > 137.8 ? -120 : 8, armB: lt > 137.8 ? -120 : -6, headTilt: lt > 137.8 ? -10 : 0 }); });
  if (lt > 140.26) {
    const s = 0.56, x = 720, y = FL + 50, a = fade(prog(lt, 140.26, 141), '');
    g += fade(prog(lt, 140.26, 141), glow(x, y - 300, 200, 0.5) + fig(SHIVA, x, y, s, false, { armF: lerp(-60, -100, prog(lt, 141, 142)), armB: -6, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185) rotate(100)"><g transform="translate(0,-8)"><path d="M-28,0 Q0,40 28,0Z" fill="${lt < 142.4 ? '#2f4a2a' : '#cfd6dc'}" ${S(3)}/></g></g>` }));
    g += fade(prog(lt, 140.26, 141), `<path d="M${x - 8},${y - 560 * s} q22,-30 26,10 q-14,-14 -26,-10Z" fill="#fff6d8" ${S(2)}/>`);
    if (lt > 142.86) g += `<ellipse cx="${x}" cy="${y - 395 * s}" rx="${24 * s * 1.6}" ry="${11 * s * 1.6}" fill="#2f6fb5" ${S(2)}/>` + glow(x, y - 395 * s, 50, 0.6);
  }
  g += at(lt, 143.6, 720, 90, chip(0, 0, 'नीलकंठ', MC.blue, 28));
  return g;
});
// 13 treasures
const A13 = mk(145.24, (lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(480, 80, 34) + `<rect x="0" y="380" width="${W}" height="${H}" fill="#2f6fb5"/>`;
  const items: [number, string, number, string, string][] = [[145.24, 'cow', 110, 'कामधेनु', MC.maroon], [147.29, 'horse', 340, 'उच्चैःश्रवा', MC.blue], [149.65, 'ele', 540, 'ऐरावत', MC.green], [151.16, 'gem', 710, 'कौस्तुभ', MC.pink], [152.52, 'tree', 860, 'पारिजात', MC.green]];
  items.forEach(([t0, k, x, n, c]) => { g += up(lt, t0, 0, 0, `<g transform="translate(0,0)">${k === 'cow' ? ox(x, 380, 0.7, lt) : k === 'horse' ? horse(x - 60, 390, 0.85, lt) : k === 'ele' ? elephant(x - 70, 390, 0.82) : k === 'gem' ? gem(x, 380, 1.5, lt) : parijat(x, 395, 0.6)}</g>`, 90); });
  g += waves(lt, 395, '#2f6fb5', '#9cc3ea', 0.55);
  items.forEach(([t0, k, x, n, c]) => { g += at(lt, t0 + 0.2, x, 450, chip(0, 0, n, c, 22)); });
  return g;
});
// 14 Lakshmi rises and chooses Vishnu
const A14 = mk(154.83, (lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#dawn)"/>` + `<rect x="0" y="380" width="${W}" height="${H}" fill="#2f6fb5"/>`;
  const r = ease(prog(lt, 154.83, 157)), lx = lt < 157.8 ? 400 : lerp(400, 560, ease(prog(lt, 157.8, 159.5)));
  g += glow(400, 250, 200 * r, 0.7);
  g += lotus(400, lerp(560, 440, r), 1.9, 1) + fig(LAKSH, 400 + (lx - 400), lerp(560, 430, r), 0.52, false, { armF: lt > 157.8 ? -80 : 8, armB: -6, eyeOpen: blink(lt) }, { handItem: lt > 157.4 ? `<g transform="translate(9,-185) rotate(80)">${garland(0, 0, 36, 50)}</g>` : lotusInHand });
  g += up(lt, 157.6, 760, FL + 40, glow(0, -240, 150, 0.6) + fig(VISHNU, 0, 0, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }), 0);
  g += waves(lt, 440, '#2f6fb5', '#9cc3ea', 0.6);
  g += at(lt, 155.0, 400, 80, chip(0, 0, 'लक्ष्मी जी', MC.pink, 26));
  if (lt > 160.28) { g += at(lt, 160.3, 120, 120, `<g>${ox(0, 0, 0.3, lt)}</g>`) + at(lt, 160.6, 200, 120, `${elephant(-40, 0, 0.25)}`) + at(lt, 160.9, 300, 120, gem(0, 0, 0.6, lt)); }
  if (lt > 162.15) g += at(lt, 162.2, 880, 100, `<g>${kalashShape(1.1)}</g>`) + at(lt, 162.6, 880, 200, T(0, 0, '?', 70, MC.red));
  return g;
});
// 15 Dhanvantari appears
const A15 = mk(164.53, (lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(480, 100, 40) + `<rect x="0" y="380" width="${W}" height="${H}" fill="#2f6fb5"/>`;
  const r = ease(prog(lt, 164.53, 168));
  const by = lerp(FL + 280, FL + 40, r);
  g += glow(480, by - 260, 250 * r, 0.8);
  g += dhanv(480, by, 0.6, lt, true, [chakraS, conchS]);
  g += waves(lt, 440, '#2f6fb5', '#9cc3ea', 0.75);
  g += at(lt, 164.6, 480, 56, chip(0, 0, 'धन्वंतरि', MC.green, 32));
  g += at(lt, 169.08, 190, 120, chip(0, 0, 'विष्णु जी के अंश', MC.blue, 24)) + up(lt, 169.3, 190, 380, fig(VISHNU, 0, 0, 0.3, false, { armF: 8, armB: -6 }) + glow(0, -80, 80, 0.5), 20);
  g += at(lt, 173.09, 770, 250, `${glow(0, -20, 110, 0.8)}${kalashShape(1.6)}`) + at(lt, 173.4, 770, 330, chip(0, 0, 'अमृत', MC.yellow, 26));
  return g;
});
// 16 Ayurveda
const A16 = mk(176.44, (lt) => {
  let g = bgPlain('#e9f0c8', MC.leaf) + sunFace(850, 80, 36);
  g += glow(260, 250, 200, 0.6) + dhanv(260, FL + 50, 0.62, lt);
  const bx = lerp(430, 700, ease(prog(lt, 177.5, 179.6))), by = lerp(230, 290, ease(prog(lt, 177.5, 179.6)));
  g += at(lt, 176.5, bx, by, book(0, 0, 0.7, 0.7));
  g += fade(prog(lt, 178.6, 179.4), fig(MAN, 800, FL + 50, 0.34, true, { armF: -70, armB: -60 }) + fig(WOMAN, 880, FL + 50, 0.32, true, { armF: -70, armB: -60 }));
  g += herb(430, FL + 40, 0.9, lt) + herb(480, FL + 50, 0.7, lt + 1);
  g += at(lt, 181.18, 560, 100, chip(0, 0, 'आयुर्वेद', MC.green, 30)) + at(lt, 183.88, 260, 90, chip(0, 0, 'वैद्यराज', MC.maroon, 30));
  return g;
});
// 17 scales: wealth vs health
const A17 = mk(186.39, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  const ang = lt < 193.2 ? -8 + 2 * Math.sin(lt * 2) : lerp(-8, 11, ease(prog(lt, 193.2, 195)));
  const ex = 250 * Math.cos(ang * Math.PI / 180), ey = 250 * Math.sin(ang * Math.PI / 180);
  g += `<rect x="470" y="140" width="20" height="${FL - 100}" fill="${MC.maroon}" ${S(4)}/><rect x="400" y="${FL + 30}" width="160" height="26" rx="10" fill="${MC.maroon}" ${S(4)}/>`;
  g += `<g transform="translate(480,150) rotate(${ang})"><rect x="-250" y="-10" width="500" height="20" rx="10" fill="${MC.yellow}" ${S(4)}/></g><circle cx="480" cy="150" r="16" fill="${MC.red}" ${S(3)}/>`;
  const lx = 480 - ex, ly = 150 - ey, rx = 480 + ex, ry = 150 + ey;
  for (const [x, y] of [[lx, ly], [rx, ry]]) g += `<path d="M${x},${y} L${x - 80},${y + 140} M${x},${y} L${x + 80},${y + 140}" fill="none" ${S(3)}/><path d="M${x - 100},${y + 140} L${x + 100},${y + 140} Q${x},${y + 200} ${x - 100},${y + 140}Z" fill="${MC.saffron}" ${S(4)}/>`;
  g += `<g transform="translate(${lx},${ly + 140})">${at(lt, 187.2, 0, 0, coinPile(-40, 0, 0.6))}${at(lt, 188.7, 0, 0, gem(10, 0, 0.9, lt))}${at(lt, 189.3, 0, 0, elephant(20, 0, 0.3))}</g>`;
  g += `<g transform="translate(${rx},${ry + 140})">${at(lt, 192.0, 0, 0, `${glow(0, -30, 60, 0.7)}${kalashShape(0.9)}<g transform="translate(-50,0)">${herb(0, 0, 0.5, lt)}</g>`)}${at(lt, 193.5, 50, -20, heart(0, 0, 0.6))}</g>`;
  g += at(lt, 187.4, 200, 90, chip(0, 0, 'धन', MC.yellow, 30)) + at(lt, 194.5, 760, 90, chip(0, 0, 'सेहत · जीवन', MC.red, 28)) + at(lt, 195.41, 480, 56, chip(0, 0, 'निरोगी काया', MC.green, 26));
  return g;
});
// 18 puja
const A18 = mk(199.35, (lt) => {
  let g = bgPlain('#f2c96d', '#c9a25e') + `<rect x="0" y="0" width="${W}" height="40" fill="${MC.red}" opacity=".0"/>`;
  g += frameImg(480, 215, 1.15, lt);
  g += `<path d="M370,100 Q480,150 590,100" fill="none" stroke="${MC.pink}" stroke-width="10" stroke-dasharray="2 14" stroke-linecap="round"/>`;
  g += fig(MAN, 250, FL + 45, 0.46, false, { armF: lt > 201 ? -100 : 8, armB: lt > 201 ? -100 : -6, eyeOpen: blink(lt) }) + fig(WOMAN, 700, FL + 45, 0.44, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 0.5) });
  [0, 1, 2].forEach((i) => { g += at(lt, 204.1 + i * 0.5, 400 + i * 80, FL + 40, diya(0, 0, 0.8, lt + i)); });
  g += at(lt, 199.6, 480, 40 + 0, chip(0, 0, 'पहले धन्वंतरि', MC.green, 26));
  g += at(lt, 207.58, 190, 120, chip(0, 0, 'मूर्ति या चित्र', MC.red, 22));
  return g;
});
// 19 four-armed form
const A19 = mk(210.21, (lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 110, 56 + 2 * Math.sin(lt * 2));
  g += glow(480, 250, 240, 0.6) + dhanv(480, FL + 55, 0.64, lt, true, [chakraS, conchS]);
  g += at(lt, 210.4, 700, 60, chip(0, 0, 'चार भुजाएँ', MC.maroon, 28));
  g += at(lt, 213.5, 230, 200, kalash(0, 0, 1.2, lt)) + at(lt, 214.0, 230, 270, chip(0, 0, 'कलश', MC.yellow, 24));
  g += at(lt, 214.7, 740, 300, herb(0, 0, 1.2, lt)) + at(lt, 215.0, 740, 340, chip(0, 0, 'औषधि', MC.green, 24));
  g += at(lt, 216.59, 480, 320, heart(0, 0, 0.7)) ;
  g += at(lt, 217.6, 740, 430, chip(0, 0, 'दवा + भलाई', MC.red, 24));
  g += `<g opacity="${prog(lt, 219.99, 221)}">${petals(lt, 40, 20)}</g>`;
  return g;
});
// 20a asuras snatch the pot
const A20 = mk(223.72, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  const ax = lerp(1000, 540, ease(prog(lt, 223.7, 225.2)));
  const grabbed = lt > 224.9;
  g += kalash(grabbed ? ax - 80 : 480, grabbed ? 300 : 340, 1.5, lt);
  g += fig(ASURA, ax, FL + 40, 0.55, true, { armF: -85, armB: -6, eyeOpen: blink(lt) });
  [0, 1, 2].forEach((i) => { g += fig(i % 2 ? DEVA2 : DEVA, 60 + i * 85, FL + 45, 0.4, false, { armF: lt > 226.2 ? -130 : 8, armB: lt > 226.2 ? -130 : -6, headTilt: lt > 226.2 ? -10 : 0 }); });
  g += at(lt, 226.4, 150, 130, T(0, 0, '!', 70, MC.red)) + at(lt, 226.7, 250, 150, T(0, 0, '!', 56, MC.red));
  g += at(lt, 224.9, 700, 90, chip(0, 0, 'असुरों ने छीना', MC.maroon, 24));
  return g;
});
// 20b Mohini
const A20b = mk(228.64, (lt) => {
  let g = bgPlain('#fbe3ea', '#c9a25e');
  g += glow(480, 250, 220 * prog(lt, 228.64, 229.8), 0.7);
  g += fig(MOHINI, 480, FL + 45, 0.55, false, { armF: lt > 233.19 ? -80 : 8, armB: -6, eyeOpen: blink(lt) }, { handItem: lt > 233.19 ? handK(-80, 0.5) : '' });
  g += at(lt, 228.9, 480, 66, chip(0, 0, 'विष्णु का मोहिनी रूप', MC.pink, 24));
  for (let i = 0; i < 6; i++) if (lt > 229.5) g += `<g opacity="${0.4 + 0.4 * Math.sin(lt * 4 + i)}">${star(380 + i * 40, 150 + 18 * Math.sin(lt * 3 + i), 8, MC.pink)}</g>`;
  [0, 1, 2].forEach((i) => { g += fig(i % 2 ? ASURA2 : ASURA, 880 - i * 85, FL + 45, 0.4, true, { armF: 8, armB: -6, eyeOpen: 1 }); if (lt > 231.14) g += at(lt, 231.14 + i * 0.2, 880 - i * 85, 200, heart(0, 0, 0.45, MC.pink)); });
  [0, 1, 2].forEach((i) => { g += fig(i % 2 ? DEVA2 : DEVA, 60 + i * 85, FL + 45, 0.4, false, { armF: lt > 234.4 ? -110 : 8, armB: lt > 234.4 ? -110 : -6, eyeOpen: blink(lt + i) }); });
  if (lt > 233.19) g += at(lt, 234.4, 150, 160, `${glow(0, 0, 70, 0.7)}${kalashShape(0.6)}`);
  return g;
});
// 20c story grows
const A20c = mk(237.0, (lt) => {
  let g = bgNight(lt);
  const w = lerp(80, 780, ease(prog(lt, 237, 239.4))) * (1 - 0.88 * ease(prog(lt, 240, 241.2)));
  const cx = lerp(480, 130, ease(prog(lt, 240, 241.2)));
  g += `<g transform="translate(${cx},120)"><rect x="${-w / 2}" y="0" width="${w}" height="200" fill="${MC.cream}" ${S(4)}/><rect x="${-w / 2 - 12}" y="-12" width="24" height="224" rx="12" fill="${MC.maroon}" ${S(3)}/><rect x="${w / 2 - 12}" y="-12" width="24" height="224" rx="12" fill="${MC.maroon}" ${S(3)}/>${w > 500 ? `<g opacity="${prog(lt, 238.2, 239.4)}">${[-300, -180, -60, 60, 180, 300].map((x, i) => (['<path d="M-30,60 L0,-10 L30,60Z" fill="#a0603a" stroke="#1b1410" stroke-width="3"/>', lotus(0, 50, 0.5), kalashShape(0.6), '<circle r="26" fill="#3b7fc4" stroke="#1b1410" stroke-width="3"/>', '<path d="M-30,40 Q0,-10 30,40" fill="none" stroke="#3f8f4f" stroke-width="14"/>', '<circle r="30" fill="#f2b705" stroke="#1b1410" stroke-width="3"/>'].map((s) => `<g transform="translate(${x},100)">${s}</g>`)[i])).join('')}</g>` : ''}</g>`;
  g += at(lt, 237.4, 330, 70, chip(0, 0, 'कथा बहुत बड़ी', MC.yellow, 24));
  if (lt > 240) g += `<g transform="translate(0,0)">${glow(640, 260, 220 * prog(lt, 240, 241), 0.6)}${dhanv(640, FL + 50, 0.62, lt)}</g>` + at(lt, 240.6, 700, 50, chip(0, 0, 'आज: धन्वंतरि', MC.green, 28));
  return g;
});
// 21 the story has many versions
const A21 = mk(243.38, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += at(lt, 243.5, 480, 90, T(0, 0, '!', 80, MC.red));
  g += at(lt, 246.48, 480, 150, chip(0, 0, 'कथा के कई रूप', MC.maroon, 34));
  g += at(lt, 244.6, 270, 200, scrollS(0, 0, 330, 220, 'भागवत पुराण')) + at(lt, 245.4, 690, 200, scrollS(0, 0, 330, 220, 'वाल्मीकि रामायण'));
  g += `<g opacity="${prog(lt, 247, 248)}">${T(480, 360, '≠', 90, MC.red)}</g>`;
  return g;
});
// 22 Bhagavata order
const A22 = mk(249.34, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + at(lt, 249.4, 480, 66, chip(0, 0, 'भागवत पुराण', MC.maroon, 30));
  g += `<path d="M60,420 L900,420" stroke="${INK}" stroke-width="6"/><path d="M880,404 L906,420 L880,436" fill="none" stroke="${INK}" stroke-width="6"/>`;
  const sl: [number, string, number][] = [[249.8, 'gem', 130], [250.8, 'ele', 290], [251.7, 'horse', 450], [252.4, 'tree', 600]];
  sl.forEach(([t0, k, x]) => { g += at(lt, t0, 0, 0, mini(k, x, 380, lt)); });
  g += at(lt, 252.86, 800, 0, `${glow(0, 230, 130, 0.8)}${fig(DHANV, 0, 400, 0.44, false, { armF: -75, armB: -6 }, { handItem: handK(-75, 0.5) })}`);
  g += at(lt, 253.8, 640, 190, chip(0, 0, 'सबसे अंत में', MC.green, 24));
  return g;
});
// 23 Valmiki order
const A23 = mk(258.4, (lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + at(lt, 258.5, 480, 66, chip(0, 0, 'वाल्मीकि रामायण · बालकांड', MC.blue, 26));
  g += `<path d="M60,420 L900,420" stroke="${INK}" stroke-width="6"/><path d="M880,404 L906,420 L880,436" fill="none" stroke="${INK}" stroke-width="6"/>`;
  g += at(lt, 263.31, 150, 0, `${glow(0, 230, 110, 0.8)}${fig(DHANV, 0, 400, 0.44, false, { armF: -75, armB: -6 }, { handItem: handK(-75, 0.5) })}`) + at(lt, 263.6, 150, 150, chip(0, 0, 'पहले धन्वंतरि', MC.green, 22));
  g += at(lt, 265.71, 340, 0, fig(WOMAN, -26, 400, 0.3, false, { armF: 8, armB: -6 }) + fig({ ...WOMAN, skin: '#f0c28e' }, 30, 400, 0.3, false, { armF: 8, armB: -6 })) + at(lt, 265.9, 340, 190, chip(0, 0, 'अप्सराएँ', MC.pink, 22));
  g += at(lt, 266.6, 560, 380, `${pot(0, 0, 0.8, '#7a1f1f')}`) + at(lt, 266.8, 560, 260, chip(0, 0, 'वारुणी', MC.maroon, 22));
  g += at(lt, 267.91, 790, 380, kalash(0, 0, 1.2, lt)) + at(lt, 268.2, 790, 260, chip(0, 0, 'फिर अमृत', MC.yellow, 22));
  return g;
});
// 24 order varies, but the core is the same
const A24 = mk(270.6, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  if (lt < 273.8) {
    const x = 480 + 260 * Math.sin(lt * 1.6);
    g += `<path d="M120,420 L840,420" stroke="${INK}" stroke-width="5" stroke-dasharray="10 12"/>` + `<g transform="translate(${x},0)">${lotus(0, 370, 0.9)}${fig(LAKSH, 0, 395, 0.3, false, { armF: 8, armB: -6 })}</g>` + at(lt, 270.8, 480, 90, chip(0, 0, 'लक्ष्मी जी का क्रम', MC.pink, 26));
  } else {
    g += `<rect x="0" y="380" width="${W}" height="${H}" fill="#2f6fb5"/>` + glow(480, 250, 230, 0.6) + dhanv(480, FL + 40, 0.62, lt) + waves(lt, 440, '#2f6fb5', '#9cc3ea', 0.7);
    g += at(lt, 273.9, 480, 60, chip(0, 0, 'सब में एक: समुद्र से ही', MC.blue, 24));
    g += at(lt, 278.27, 190, 200, heart(0, 0, 1.0)) + at(lt, 278.6, 190, 290, chip(0, 0, 'जीवन', MC.red, 26));
    g += at(lt, 279.4, 780, 200, herb(0, 40, 1.3, lt)) + at(lt, 279.7, 780, 290, chip(0, 0, 'आरोग्य', MC.green, 26));
  }
  return g;
});
// 25 folk tale intro
const A25 = mk(282.07, (lt) => {
  let g = bgNight(lt) + moon(130, 90, 40, 0.3);
  g += at(lt, 284.68, 480, 60, chip(0, 0, 'लोक कथा', MC.yellow, 36));
  g += palace(780, FL - 6, 0.55) + at(lt, 287.0, 780, 90, chip(0, 0, 'राजा हिम', MC.red, 24));
  g += fig(PRINCE, 330, FL + 45, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(BRIDE, 450, FL + 45, 0.48, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 0.5) });
  if (lt > 287.8) g += at(lt, 287.8, 230, 180, `<g><rect x="-60" y="-60" width="120" height="120" fill="${MC.cream}" ${S(4)}/><path d="M-60,-60 L60,60 M60,-60 L-60,60 M0,-60 L60,0 L0,60 L-60,0Z" fill="none" ${S(2)}/><text y="8" text-anchor="middle" font-family="Hind" font-weight="700" font-size="22" fill="${INK}">कुंडली</text></g>`);
  if (lt > 291.28) g += at(lt, 291.4, 560, 190, badge(0, 0, '४', 'दिन', MC.maroon, 0.55)) + at(lt, 293.0, 640, 300, `<g transform="scale(.4)">${cobra(0, 0, 1, lt)}</g>`);
  return g;
});
// 26a bride keeps him awake
const A26 = mk(295.54, (lt) => {
  let g = bgNight(lt) + moon(820, 100, 44, 0.4) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += couch(400, FL - 10, 1.0);
  g += fig(PRINCE, 330, FL - 50, 0.42, false, { armF: 8, armB: -6, headTilt: lt > 297.9 ? 12 * Math.sin(lt * 3) : 0, eyeOpen: lt > 297.9 ? 0.5 : 1 });
  g += fig(BRIDE, 560, FL + 45, 0.48, true, { armF: lt > 297.89 ? -90 + 14 * Math.sin(lt * 5) : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 297.89) g += at(lt, 297.9, 440, 200, `<g><text x="0" y="0" font-size="40" font-family="Hind" font-weight="800" fill="${MC.cream}">Zzz</text><path d="M-30,-34 L50,10 M50,-34 L-30,10" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/></g>`);
  return g;
});
// 26b door of coins and lamps, songs
const A26b = mk(300.73, (lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += `<g><rect x="300" y="120" width="260" height="${FL - 120}" fill="#a0603a" ${S(5)}/><path d="M340,${FL} L340,230 Q430,140 520,230 L520,${FL}Z" fill="#2b170a" ${S(4)}/>${glow(430, 330, 120 + 20 * prog(lt, 305, 308), 0.5 * prog(lt, 302, 306))}</g>`;
  g += up(lt, 300.73, 430, FL + 20, coinPile(0, 0, 1.3), 40);
  g += at(lt, 301.8, 330, FL - 40, `<path d="M-30,0 Q0,40 30,0" fill="none" stroke="${MC.pink}" stroke-width="8"/><circle r="8" cx="0" cy="38" fill="${MC.yellow}" ${S(2)}/>`);
  for (let i = 0; i < 7; i++) g += at(lt, 305.01 + i * 0.25, 100 + i * 55 + (i > 3 ? 0 : 0), FL + 40, diya(0, 0, 0.7, lt + i));
  g += fig(BRIDE, 700, FL + 45, 0.5, true, { armF: -70 + 8 * Math.sin(lt * 4), armB: -6, eyeOpen: blink(lt) });
  g += fig(PRINCE, 830, FL + 45, 0.44, true, { armF: 8, armB: -6, eyeOpen: 1 });
  if (lt > 307.09) g += note(640, 250, lt, 0) + note(690, 220, lt, 1) + note(750, 240, lt, 2);
  return g;
});
// 27 Yama as serpent is dazzled
const A27 = mk(311.02, (lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  const dawn = prog(lt, 321, 323);
  if (dawn > 0) g += fade(dawn, `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(760, 380 - 150 * dawn, 54) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`);
  g += `<rect x="560" y="120" width="260" height="${FL - 120}" fill="#a0603a" ${S(5)}/><path d="M600,${FL} L600,230 Q690,140 780,230 L780,${FL}Z" fill="#2b170a" ${S(4)}/>${glow(690, 330, 150, 0.8)}`;
  g += coinPile(570, FL + 20, 1.1);
  for (let i = 0; i < 4; i++) g += diya(620 + i * 60, FL + 45, 0.6, lt + i);
  const sx = lt < 315.9 ? lerp(60, 330, ease(prog(lt, 311.5, 315.5))) : lt < 318.4 ? 330 : lt < 322 ? lerp(330, 560, ease(prog(lt, 318.4, 319.6))) : lerp(560, -100, ease(prog(lt, 321.6, 323)));
  const sy = lt > 319.6 && lt < 321.6 ? FL - 40 : FL + 20;
  g += `<g transform="translate(${sx},${sy})">${cobra(0, 0, 0.8, lt)}</g>`;
  g += at(lt, 311.2, 150, 100, chip(0, 0, 'यमराज (साँप रूप)', MC.maroon, 24));
  if (lt > 313.46 && lt < 318) for (let i = 0; i < 4; i++) g += star(sx + 20 + 40 * Math.cos(lt * 5 + i * 1.6), sy - 190 + 30 * Math.sin(lt * 5 + i * 1.6), 10);
  if (lt > 315.93 && lt < 318.4) g += at(lt, 316, 430, 200, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="12" stroke-linecap="round"/>`);
  if (lt > 318.41 && lt < 322) g += note(560, 290, lt, 0) + note(600, 270, lt, 1);
  return g;
});
// 28 yamdeep
const A28 = mk(323.06, (lt) => {
  let g = bgNight(lt) + moon(130, 90, 40, 0.3) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += house(640, FL + 10, 1.25, 1);
  g += at(lt, 328.0, 800, 120, `<g><circle r="56" fill="${MC.cream}" ${S(4)}/><path d="M0,-40 L10,0 L0,40 L-10,0Z" fill="${MC.red}" ${S(2)}/><path d="M0,40 L10,0 L-10,0Z" fill="${MC.blue}" ${S(2)}/><g transform="translate(0,84)"><path d="M0,-6 L0,16" ${S(3)}/></g></g>`) + at(lt, 328.3, 800, 215, chip(0, 0, 'दक्षिण', MC.red, 24));
  g += fig(WOMAN, 300, FL + 45, 0.5, false, { armF: lt > 331 ? -45 : -85, armB: -6, eyeOpen: blink(lt) }, { handItem: lt < 331.5 ? `<g transform="translate(0,-8)">${diya(0, 0, 0.5, lt)}</g>` : '' });
  if (lt > 331.5) g += at(lt, 331.5, 440, FL + 40, `${glow(0, -40, 80, 0.9)}${diya(0, 0, 1.0, lt)}`);
  g += at(lt, 333.6, 440, 220, chip(0, 0, 'यमदीप', MC.yellow, 34));
  g += at(lt, 323.4, 300, 90, chip(0, 0, 'शाम · घर के बाहर', MC.saffron, 22));
  return g;
});
// 29 buying auspicious things
const A29 = mk(335.23, (lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += up(lt, 335.3, 130, FL, pot(0, 0, 1.3), 40) + up(lt, 336.2, 280, FL, thali(0, 0, 1.0), 40) + up(lt, 337.55, 430, FL, coinPile(0, 0, 0.9), 40) + up(lt, 338.7, 560, FL, bar(0, 0, '#cfd6dc', 1.2), 40);
  g += at(lt, 337.6, 300, 150, chip(0, 0, 'शुभ', MC.green, 36));
  g += glow(300, 330, 240, 0.25);
  g += fade(prog(lt, 340.47, 341.2), glow(700, 260, 130, 0.5) + fig(LAKSH, 650, FL + 40, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { handItem: lotusInHand }) + fig(KUBERA, 830, FL + 40, 0.44, true, { armF: -60, armB: -6, eyeOpen: blink(lt + 0.5) }, {}));
  g += at(lt, 340.9, 650, 90, chip(0, 0, 'लक्ष्मी', MC.pink, 24)) + at(lt, 341.4, 830, 90, chip(0, 0, 'कुबेर', MC.green, 24));
  return g;
});
// 30 Maharashtra prasad
const A30 = mk(343.57, (lt) => {
  let g = bgPlain('#f2c96d', '#c9a25e');
  g += frameImg(210, 200, 1.0, lt) + at(lt, 343.7, 480, 60, chip(0, 0, 'महाराष्ट्र', MC.saffron, 30));
  g += thali(640, FL + 20, 1.5);
  const r = rnd(8);
  if (lt > 346.67) { for (let i = 0; i < 22; i++) g += `<circle cx="${(640 + (r() - 0.5) * 120).toFixed(0)}" cy="${(FL + 6 + (r() - 0.5) * 20).toFixed(0)}" r="4" fill="#8aa84a" ${S(1)}/>`; for (let i = 0; i < 4; i++) g += `<rect x="${660 + i * 16 - 20}" y="${FL - 14 - (i % 2) * 8}" width="26" height="22" fill="#8a4a1a" ${S(2)}/>`; }
  g += at(lt, 346.9, 590, 350, chip(0, 0, 'सूखा धनिया', MC.green, 22)) + at(lt, 347.5, 770, 350, chip(0, 0, 'गुड़', '#8a4a1a', 22));
  g += fig(WOMAN, 440, FL + 45, 0.42, true, { armF: -90, armB: -6, eyeOpen: blink(lt) });
  return g;
});
// 31 traders
const A31 = mk(349.75, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += at(lt, 349.85, 480, 60, chip(0, 0, 'गुजरात · राजस्थान', MC.red, 26));
  g += `<g><path d="M120,130 L840,130 L800,200 L160,200Z" fill="${MC.red}" ${S(5)}/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${160 + i * 120},200 L${160 + (i + 1) * 120 - 120 + 120},200 L${160 + i * 120 + 60},170Z" fill="${i % 2 ? MC.yellow : MC.cream}" ${S(2)}/>`).join('') + `<rect x="150" y="200" width="16" height="${FL - 200}" fill="${MC.maroon}" ${S(3)}/><rect x="794" y="200" width="16" height="${FL - 200}" fill="${MC.maroon}" ${S(3)}/><rect x="150" y="${FL - 70}" width="660" height="80" fill="#a0603a" ${S(5)}/></g>`;
  g += fig({ ...MAN, beard: true, dhoti: MC.white, uttariya: MC.saffron }, 480, FL - 50, 0.46, false, { armF: lt > 353.3 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 353.3, 700, FL - 130, `<g transform="rotate(-8)">${book(0, 0, 0.5, 0.5).replace(new RegExp(MC.cream, 'g'), MC.red)}</g>`) + at(lt, 353.6, 700, 250, chip(0, 0, 'नया खाता', MC.red, 24));
  g += at(lt, 354.6, 300, FL - 100, `<g>${pot(0, 0, 0.5)}</g>`);
  g += at(lt, 350.4, 330, 260, `<g><path d="M-50,0 L50,0 M0,0 L0,-60 M-50,0 L-70,30 L-30,30Z M50,0 L30,30 L70,30Z" fill="${MC.saffron}" ${S(3)}/></g>`);
  return g;
});
// 32 Ayurveda Day
const A32 = mk(356.17, (lt) => {
  let g = bgPlain('#e9f0c8', MC.leaf) + sunFace(850, 80, 36);
  g += glow(300, 250, 200, 0.6) + dhanv(300, FL + 50, 0.6, lt);
  for (let i = 0; i < 4; i++) g += herb(480 + i * 70, FL + 40 + (i % 2) * 8, 0.8 + 0.1 * (i % 2), lt + i);
  g += at(lt, 358.24, 720, 150, badge(0, 0, 'आयुष', 'आयुर्वेद दिवस', MC.green, 0.95));
  g += at(lt, 361.0, 720, 60, chip(0, 0, 'भारत', MC.saffron, 24));
  return g;
});
// 33 broom, then Diwali glow
const A33 = mk(362.88, (lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += house(700, FL + 10, 1.2, 1);
  const sw = 18 * Math.sin(lt * 5);
  g += fig(WOMAN, 330, FL + 45, 0.5, false, { armF: -60, armB: -50, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(20,-20) rotate(${-sw + 20})"><line x1="0" y1="-120" x2="0" y2="60" stroke="#7a3310" stroke-width="8" stroke-linecap="round"/><path d="M-30,60 L30,60 L16,110 L-16,110Z" fill="#d9a441" ${S(3)}/></g>` });
  for (let i = 0; i < 6; i++) g += `<circle cx="${420 + ((lt * 40 + i * 30) % 120)}" cy="${FL + 30 - ((lt * 20 + i * 7) % 30)}" r="3" fill="#cfa86a" opacity=".7"/>`;
  g += at(lt, 364.81, 330, 100, chip(0, 0, 'सफ़ाई', MC.blue, 28)) + at(lt, 366.2, 500, 58, chip(0, 0, 'लक्ष्मी का स्वागत', MC.pink, 24));
  g += up(lt, 366.6, 700, 140, lotus(0, 0, 0.6), 10);
  if (lt > 369.55) for (let i = 0; i < 9; i++) g += at(lt, 369.6 + i * 0.2, 60 + i * 105, 120 + 25 * Math.sin(i), diya(0, 0, 0.75, lt + i));
  if (lt > 369.55) g += glow(480, 240, 400 * prog(lt, 369.6, 372), 0.2);
  return g;
});
// 34 Narakasura's fort, Krishna & Satyabhama
const A34 = mk(373.33, (lt) => {
  let g = bgNight(lt, 'stormg') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#2a1a2e"/>`;
  g += at(lt, 373.5, 150, 80, T(0, 0, '?', 60, MC.yellow));
  g += `<g><rect x="560" y="180" width="340" height="${FL - 180}" fill="#5a3a3a" ${S(5)}/>` + [0, 1, 2, 3].map((i) => `<rect x="${566 + i * 88}" y="150" width="60" height="40" fill="#5a3a3a" ${S(4)}/>`).join('') + `<path d="M640,${FL} L640,300 Q730,230 820,300 L820,${FL}Z" fill="#1b1410" ${S(4)}/>` + [0, 1, 2, 3, 4, 5].map((i) => `<line x1="${660 + i * 28}" y1="290" x2="${660 + i * 28}" y2="${FL}" stroke="#8a8a8a" stroke-width="4"/>`).join('') + `</g>`;
  if (lt > 374.32) for (let i = 0; i < 6; i++) g += `<g opacity="${prog(lt, 374.3 + i * 0.15, 374.8 + i * 0.15)}">${fig({ ...WOMAN, skin: i % 2 ? '#e8b886' : '#d9915a' }, 668 + i * 28, FL - 8, 0.17, false, { armF: 8, armB: -6 })}</g>`;
  g += at(lt, 374.6, 730, 100, chip(0, 0, '१६,००० कन्याएँ', MC.pink, 22));
  const gx = lerp(-200, 300, ease(prog(lt, 377.0, 380.4)));
  g += `<g transform="translate(${gx},${230 + 6 * Math.sin(lt * 3)})"><g transform="scale(3.4)">${bird(0, 0, 0.5, Math.sin(lt * 7))}</g>${fig(KRISH, -20, 70, 0.3, false, { armF: -40, armB: -30 })}${fig(WOMAN, 70, 70, 0.28, true, { armF: -60, armB: -6 })}</g>`;
  g += at(lt, 379.46, gx + 70, 150, chip(0, 0, 'सत्यभामा', MC.red, 22)) + at(lt, 377.7, gx - 40, 110, chip(0, 0, 'कृष्ण', MC.blue, 22));
  if (lt > 381.79) g += at(lt, 381.8, 500, 330, T(0, 0, '?', 90, MC.yellow));
  return g;
});
// 35 title card for next story
const A35 = mk(385.15, (lt) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="30" y="30" width="900" height="460" fill="url(#dotsY)" opacity=".18"/>`;
  g += at(lt, 385.3, 480, 130, chip(0, 0, 'अगली कहानी', MC.yellow, 30));
  g += at(lt, 387.13, 480, 270, T(0, 0, 'नरक चतुर्दशी', 78, MC.yellow));
  for (let i = 0; i < 5; i++) g += diya(200 + i * 140, 440, 0.9, lt + i);
  return g;
});
// 36 the question
const A36 = mk(388.84, (lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(480, 240, 260, 0.5);
  g += at(lt, 388.95, 480, 60, chip(0, 0, 'आपका जवाब?', MC.red, 30));
  g += fig(MAN, 190, FL + 45, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 300, FL + 45, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 0.4) }) + fig({ ...MAN, crown: undefined }, 395, FL + 45, 0.26, false, { armF: 8, armB: -6 });
  g += at(lt, 390.35, 560, 240, `<g>${pot(-80, 0, 0.8)}${coinPile(20, 0, 0.6)}${bar(100, 0, '#cfd6dc', 0.8)}</g>`) + at(lt, 391.0, 560, 140, T(0, 0, '?', 70, MC.red));
  g += at(lt, 393.93, 770, 200, frameImg(0, 0, 0.7, lt)) + at(lt, 394.4, 770, 330, T(0, 0, '?', 60, MC.red));
  if (lt > 396.6) g += at(lt, 396.6, 480, 440, `<g><rect x="-150" y="-34" width="300" height="62" rx="22" fill="${MC.cream}" ${S(3)}/><text y="10" text-anchor="middle" font-family="Hind" font-weight="700" font-size="30" fill="${MC.blue}">💬 कमेंट</text></g>`);
  return g;
});
// 37 farewell
const A37 = mk(398.61, (lt) => {
  let g = bgNight(lt) + glow(480, 160, 300, 0.5);
  g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>` + dhanv(480, 430, 0.5, lt);
  for (let i = 0; i < 9; i++) g += diya(70 + i * 105, FL + 40, 0.8, lt + i);
  g += at(lt, 399.0, 480, 60, T(0, 0, 'जय श्री हरि', 56, MC.yellow));
  g += petals(lt, 11, 24);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 15.74, A1], [15.74, 23.06, A2], [23.06, 31.59, A3], [31.59, 46.54, A4], [46.54, 57.24, A5], [57.24, 63.19, A6], [63.19, 81.65, A7],
  [81.65, 92.63, A8], [92.63, 99.75, A9], [99.75, 111.54, A10], [111.54, 120.79, A11], [120.79, 132.19, A11b], [132.19, 145.24, A12],
  [145.24, 154.83, A13], [154.83, 164.53, A14], [164.53, 176.44, A15], [176.44, 186.39, A16], [186.39, 199.35, A17], [199.35, 210.21, A18],
  [210.21, 223.72, A19], [223.72, 228.64, A20], [228.64, 237.0, A20b], [237.0, 243.38, A20c], [243.38, 249.34, A21], [249.34, 258.4, A22],
  [258.4, 270.6, A23], [270.6, 282.07, A24], [282.07, 295.54, A25], [295.54, 300.73, A26], [300.73, 311.02, A26b], [311.02, 323.06, A27],
  [323.06, 335.23, A28], [335.23, 343.57, A29], [343.57, 349.75, A30], [349.75, 356.17, A31], [356.17, 362.88, A32], [362.88, 373.33, A33],
  [373.33, 385.15, A34], [385.15, 388.84, A35], [388.84, 398.61, A36], [398.61, 404.7, A37],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
