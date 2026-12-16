// @ts-nocheck
// Episode 26 — कृष्ण जन्माष्टमी
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs, arm } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, chip, pop, xdefs, rnd, blink, sway,
  KRISH, MUNI, QUEEN, MAN, WOMAN, DHRIT,
  conch, frame, bgNight, bgPlain, bgForest, diya, bubble, couch, lying, badge,
} from './mb3';
import { ox, KING2, KING3 } from './mb2';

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
const dev = (n: number) => String(n).replace(/\d/g, (d) => '०१२३४५६७८९'[+d]);

// ---------- cast ----------
const VASU = { skin: '#e0a06a', dhoti: MC.white, uttariya: MC.blue, beard: false };
const DEVA = { female: true, skin: '#f0c28e' };
const KANSA = { skin: '#8a5a3a', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: INK };
const UGRA = { ...KING3, uttariya: MC.red };
const GUARD = { skin: '#a8683c', dhoti: '#5a2a6a', uttariya: INK };
const VISHNU = { skin: '#2c5e9e', crown: 'ram', dhoti: MC.yellow, uttariya: MC.red, feather: false };
const YOGA = { female: true, skin: '#f3c38d', crown: 'ram' };
const YAMUNA = { female: true, skin: '#3a8fc5' };
const NAND = { skin: '#e0a06a', beard: true, dhoti: MC.white, uttariya: MC.saffron };
const YASHO = { female: true, skin: '#eab88a' };
const PARV = { female: true, skin: '#f0c28e' };
const HIMA = { ...KING2, beard: true };
const BOYK = { ...KRISH };

// ---------- props ----------
const sword = `<g transform="translate(9,-185) rotate(-20)"><path d="M-7,0 L-7,-190 L0,-214 L7,-190 L7,0Z" fill="#dfe6ec" ${S(3)}/><rect x="-26" y="-4" width="52" height="12" fill="${MC.yellow}" ${S(3)}/></g>`;
const spear = `<g transform="translate(9,-185)"><line x1="0" y1="-300" x2="0" y2="140" ${S(9)}/><line x1="0" y1="-300" x2="0" y2="140" stroke="#8a5a2b" stroke-width="5"/><path d="M-11,-300 L0,-336 L11,-300Z" fill="#cfd6dc" ${S(3)}/></g>`;
const rain = (lt: number, n = 50, y0 = 12, y1 = 470) => { const r = rnd(9); let g = ''; for (let i = 0; i < n; i++) { const x = r() * W, sp = 380 + r() * 200; const y = y0 + ((lt * sp + r() * 600) % (y1 - y0)); g += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 8).toFixed(0)}" y2="${(y + 22).toFixed(0)}" stroke="#bcd3f0" stroke-width="2.4" opacity=".75"/>`; } return g; };
const bolt = (x: number, o = 1) => `<g opacity="${o}"><path d="M${x},20 L${x - 26},150 L${x + 4},150 L${x - 30},300 L${x + 40},120 L${x + 8},120 L${x + 30},20Z" fill="#fff6b0" ${S(3)}/></g>`;
const bars = (x: number, y: number, w: number, h: number) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#14102e" ${S(5)}/>` + Array.from({ length: 5 }, (_, i) => `<line x1="${x + (i + 1) * w / 6}" y1="${y}" x2="${x + (i + 1) * w / 6}" y2="${y + h}" stroke="#7b7b86" stroke-width="7"/>`).join('');
const cellBg = (lt: number, wet = true) => {
  let g = `<rect width="${W}" height="${H}" fill="#2a1a2e"/>`;
  for (let r = 0; r < 7; r++) for (let c = 0; c < 10; c++) g += `<rect x="${c * 100 + (r % 2) * 50 - 40}" y="${r * 60 + 10}" width="100" height="60" fill="none" stroke="#4a3550" stroke-width="3"/>`;
  g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/><rect x="0" y="${FL - 4}" width="${W}" height="6" fill="${INK}"/>`;
  g += bars(780, 70, 120, 150) + (wet ? `<clipPath id="wc"><rect x="780" y="70" width="120" height="150"/></clipPath><g clip-path="url(#wc)">${rain(lt, 90, 60, 230)}</g>` + bars(780, 70, 120, 150).replace('fill="#14102e"', 'fill="none"') : '');
  return g;
};
const door = (x: number, y: number, open = 0, lock = true) => `<g transform="translate(${x},${y})"><rect x="0" y="0" width="150" height="${FL - y}" fill="#14102e" ${S(5)}/><g transform="translate(0,0) scale(${1 - 0.85 * open},1)"><rect x="0" y="0" width="150" height="${FL - y}" fill="#6b3a1a" ${S(5)}/>${Array.from({ length: 4 }, (_, i) => `<rect x="10" y="${20 + i * 55}" width="130" height="14" fill="url(#tri)"/>`).join('')}${lock && open < 0.05 ? `<circle cx="120" cy="150" r="16" fill="${MC.yellow}" ${S(3)}/>` : ''}</g></g>`;
const chainsOn = (x: number, y: number, n = 5) => Array.from({ length: n }, (_, i) => `<ellipse cx="${x + i * 14}" cy="${y + (i % 2) * 4}" rx="9" ry="5" fill="none" stroke="#9aa0a8" stroke-width="4"/>`).join('');
const babyC = (x: number, y: number, s = 1, skin = '#2c5e9e', cloth = MC.yellow) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="46" ry="26" fill="${cloth}" ${S(4)}/><path d="M-36,-2 Q0,22 36,-2" fill="none" stroke="${MC.red}" stroke-width="5"/><circle cx="30" cy="-18" r="21" fill="${skin}" ${S(3)}/><path d="M38,-20 Q46,-24 50,-18" fill="none" ${S(2)}/><circle cx="43" cy="-26" r="3" fill="${INK}"/><circle cx="34" cy="-39" r="5" fill="${MC.red}"/></g>`;
const basket = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-62,0 Q-56,34 -30,38 L30,38 Q56,34 62,0Z" fill="#b3792f" ${S(4)}/><ellipse cx="0" cy="0" rx="62" ry="14" fill="#d79c4a" ${S(4)}/>${[-36, -12, 12, 36].map((a) => `<path d="M${a},8 L${a * 0.8},36" ${S(2)}/>`).join('')}</g>`;
const waves = (lt: number, y0: number, y1: number, col = '#2f6fb5', amp = 8, x0 = 0, x1 = W) => {
  let g = `<rect x="${x0}" y="${y0 + 14}" width="${x1 - x0}" height="${y1 - y0}" fill="${col}"/>`;
  for (let r = 0; r < Math.ceil((y1 - y0) / 34); r++) { let d = `M${x0},${y0 + r * 34 + 16}`; for (let x = x0; x < x1; x += 40) d += ` q10,${-amp * Math.sin(lt * 3 + x * 0.05 + r)} 20,0 t20,0`; g += `<path d="${d}" fill="none" stroke="#9cc3ea" stroke-width="3.5"/>`; }
  return g;
};
const shesha = (x: number, y: number, s: number, lt: number) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  g += `<path d="M0,0 C-60,40 -30,100 -90,120" fill="none" ${S(34)}/><path d="M0,0 C-60,40 -30,100 -90,120" fill="none" stroke="#e8eef6" stroke-width="26" stroke-linecap="round"/>`;
  for (const a of [-52, -26, 26, 52]) g += `<g transform="rotate(${a + 3 * Math.sin(lt * 3 + a)})"><path d="M-30,0 C-46,-50 -28,-96 0,-104 C28,-96 46,-50 30,0Z" fill="#cfe0f0" ${S(3)}/></g>`;
  g += `<path d="M-62,0 C-92,-70 -50,-140 0,-150 C50,-140 92,-70 62,0Z" fill="#e8eef6" ${S(4)}/><path d="M-36,-20 Q0,-100 36,-20" fill="none" stroke="${MC.red}" stroke-width="5" stroke-dasharray="4 9"/>`;
  g += `<circle cx="-14" cy="-60" r="7" fill="${MC.red}"/><circle cx="14" cy="-60" r="7" fill="${MC.red}"/><path d="M0,-30 l0,22 m0,0 l-6,8 m6,-8 l6,8" stroke="${MC.red}" stroke-width="3" fill="none"/>`;
  return g + `</g>`;
};
const chakraI = `<g><circle r="24" fill="${MC.yellow}" ${S(3)}/>${Array.from({ length: 8 }, (_, i) => `<line x1="0" y1="0" x2="${22 * Math.cos(i * Math.PI / 4)}" y2="${22 * Math.sin(i * Math.PI / 4)}" ${S(2)}/>`).join('')}<circle r="6" fill="${MC.red}"/></g>`;
const vishnu = (x: number, y: number, s: number, lt: number) => {
  const sh = [-6, -400];
  const ex = (a: number, item: string) => `<g transform="rotate(${a} ${sh[0]} ${sh[1]})">${arm(VISHNU.skin, sh, 0, VISHNU, true)}<g transform="translate(-4,-185)">${item}</g></g>`;
  return `<g transform="translate(${x},${y}) scale(${s})">${ex(-72 + 4 * Math.sin(lt * 2), `<g transform="scale(1.5)">${conch(0, 0, 0.7)}</g>`)}${ex(72 - 4 * Math.sin(lt * 2), `<g transform="scale(1.6)">${chakraI}</g>`)}${figure({ ...VISHNU, pose: { armF: -40, armB: 28, eyeOpen: 1 } })}<g transform="translate(60,-230)">${lotus(0, 0, 0.5)}</g></g>`;
};
const halo = (x: number, y: number, r: number, lt: number) => glow(x, y, r + 8 * Math.sin(lt * 3), 0.9) + `<circle cx="${x}" cy="${y}" r="${r * 0.55}" fill="none" stroke="${MC.yellow}" stroke-width="5" stroke-dasharray="6 10"/>`;
const heart = (x: number, y: number, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,22 C-40,-6 -30,-40 -8,-34 C-2,-32 0,-26 0,-22 C0,-26 2,-32 8,-34 C30,-40 40,-6 0,22Z" fill="${col}" ${S(3)}/></g>`;
const house = (x: number, base: number, s = 1, lit = true) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-90" y="-130" width="180" height="130" fill="#a0603a" ${S(4)}/><path d="M-110,-130 L0,-210 L110,-130Z" fill="#6b3a1a" ${S(4)}/><rect x="-26" y="-80" width="52" height="80" fill="#2b170a" ${S(3)}/><rect x="40" y="-108" width="34" height="34" fill="${lit ? MC.yellow : '#2b170a'}" ${S(3)}/></g>`;
const clock = (x: number, y: number, r: number, k: number) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="${MC.cream}" ${S(5)}/>${Array.from({ length: 12 }, (_, i) => `<line x1="${(r * 0.8) * Math.sin(i * Math.PI / 6)}" y1="${-(r * 0.8) * Math.cos(i * Math.PI / 6)}" x2="${(r * 0.92) * Math.sin(i * Math.PI / 6)}" y2="${-(r * 0.92) * Math.cos(i * Math.PI / 6)}" ${S(3)}/>`).join('')}<g transform="rotate(${lerp(-110, 0, k)})"><line x1="0" y1="0" x2="0" y2="${-r * 0.55}" ${S(7)}/></g><g transform="rotate(${lerp(-720, 0, k)})"><line x1="0" y1="0" x2="0" y2="${-r * 0.78}" ${S(4)}/></g><circle r="6" fill="${MC.red}"/></g>`;
const star = (x: number, y: number, r: number, c = '#fff6b0') => `<path d="M${x},${y - r} L${x + r * 0.3},${y - r * 0.3} L${x + r},${y} L${x + r * 0.3},${y + r * 0.3} L${x},${y + r} L${x - r * 0.3},${y + r * 0.3} L${x - r},${y} L${x - r * 0.3},${y - r * 0.3}Z" fill="${c}" ${S(2)}/>`;
const cradle = (x: number, y: number, lt: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="-130" y1="0" x2="-60" y2="-210" ${S(10)}/><line x1="130" y1="0" x2="60" y2="-210" ${S(10)}/><line x1="-70" y1="-206" x2="70" y2="-206" ${S(10)}/><g transform="translate(0,-206) rotate(${14 * Math.sin(lt * 2.4)})"><line x1="-50" y1="0" x2="-60" y2="150" ${S(3)}/><line x1="50" y1="0" x2="60" y2="150" ${S(3)}/><g transform="translate(0,160)"><path d="M-80,-10 Q0,50 80,-10Z" fill="${MC.red}" ${S(4)}/>${babyC(0, -12, 0.8)}</g></g></g>`;
const mkPage = (x: number, y: number, w: number, h: number, title: string, col = MC.red) => `<g transform="translate(${x},${y})"><rect width="${w}" height="${h}" fill="${MC.cream}" ${S(4)}/><rect width="${w}" height="46" fill="${col}" ${S(4)}/>${T(w / 2, 34, title, 28, MC.cream, 'Hind')}</g>`;
const calGrid = (x: number, y: number, w: number, h: number, month: string, hi: number[], lt: number, t0 = 0, start = 0, days = 31) => {
  let g = mkPage(x, y, w, h, month);
  const cw = w / 7, rh = (h - 60) / 5;
  for (let d = 1; d <= days; d++) { const i = d - 1 + start, cx = x + (i % 7) * cw + cw / 2, cy = y + 60 + Math.floor(i / 7) * rh + rh / 2; if (hi.includes(d)) continue; g += T(cx, cy + 8, dev(d), Math.min(24, rh * 0.45), INK, 'Hind'); }
  hi.forEach((d, k) => { const i = d - 1 + start, cx = x + (i % 7) * cw + cw / 2, cy = y + 60 + Math.floor(i / 7) * rh + rh / 2; g += `<g transform="translate(${x + 0},${y})"></g>` + at(lt, t0 + k * 0.6, cx, cy, `<circle r="${Math.min(cw, rh) * 0.52}" fill="${MC.yellow}" ${S(3)}/>${T(0, 9, dev(d), Math.min(26, rh * 0.5), MC.maroon, 'Hind')}`); });
  return g;
};
const pot = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,-30 Q-56,30 -30,48 L30,48 Q56,30 40,-30Z" fill="#c4622d" ${S(4)}/><path d="M-40,-30 L40,-30" ${S(5)}/><path d="M-44,-4 L44,-4" stroke="${MC.yellow}" stroke-width="6"/><path d="M-36,-30 Q0,-52 36,-30" fill="${MC.cream}" ${S(3)}/></g>`;
const dancer = (o: any, x: number, y: number, s: number, lt: number, k: number, flip = false) => fig(o, x, y - 8 * Math.abs(Math.sin(lt * 5 + k)), s, flip, { armF: -140 + 30 * Math.sin(lt * 6 + k), armB: -120 - 30 * Math.sin(lt * 6 + k), legSwing: 14 * Math.sin(lt * 6 + k), eyeOpen: blink(lt + k) });

// ================= scenes =================
// 1. night, rain, prison
const A1 = mk((lt) => {
  let g = bgNight(lt, 'stormg');
  g += `<rect x="0" y="${FL - 60}" width="${W}" height="${H}" fill="#14102e"/>`;
  g += `<rect x="250" y="190" width="460" height="${FL - 250}" fill="#3a3040" ${S(5)}/>` + `<path d="M230,190 L480,100 L730,190Z" fill="#241a2e" ${S(5)}/>`;
  for (let i = 0; i < 7; i++) g += `<rect x="${262 + i * 66}" y="190" width="40" height="${FL - 250}" fill="none" stroke="#4a3f55" stroke-width="3"/>`;
  g += bars(430, 250, 100, 120) + glow(480, 310, 80 + 6 * Math.sin(lt * 3), 0.5 * prog(lt, 0.4, 1.4));
  g += cloud(160, 90 + 4 * Math.sin(lt), 1.1, '#463a66') + cloud(780, 70, 1.3, '#463a66');
  const fl = lt > 4.3 && lt < 4.7 ? 1 : lt > 4.9 && lt < 5.05 ? 0.8 : 0;
  g += rain(lt, 90) + (fl ? bolt(130, 1) + `<rect width="${W}" height="${H}" fill="#fff" opacity=".25"/>` : '');
  g += at(lt, 3.4, 480, 80, chip(0, 0, 'मूसलाधार बारिश', MC.blue, 26));
  return g;
}, 0.05);
// 2. cell: parents in chains, child born, guards asleep, locks open
const A2 = mk((lt) => {
  let g = cellBg(lt) + door(120, 120, ease(prog(lt, 10.6, 11.4)));
  g += seated(VASU, 520, FL - 40, 0.42, false, { armF: -20, armB: -6, eyeOpen: blink(lt) }, {}, '#5a4a4a');
  g += seated(DEVA, 690, FL - 40, 0.42, true, { armF: -20, armB: -6, eyeOpen: blink(lt + 1) }, {}, '#5a4a4a');
  g += chainsOn(540, FL - 24, 8) + chainsOn(640, FL - 24, 7);
  if (lt > 4.7) { const k = prog(lt, 4.7, 5.6); g += glow(605, FL - 90, 140 * k + 20, 0.9 * k) + babyC(605, FL - 40, 0.45 * pop(lt, 4.9), '#2c5e9e'); }
  if (lt > 7.6) g += fade(prog(lt, 7.6, 8.1), fig(GUARD, 280, FL + 30, 0.36, false, { armF: 8, armB: -6, headTilt: 26, eyeOpen: 0.1 }, { handItem: spear })) + `<g transform="translate(340,${FL - 150})">${['Z', 'z'].map((c, i) => `<text x="${i * 22}" y="${-i * 24 - 10 * Math.sin(lt * 2 + i)}" font-family="NSB" font-size="${30 - i * 8}" font-weight="800" fill="${MC.cream}">${c}</text>`).join('')}</g>`;
  if (lt > 9.9 && lt < 11.5) g += `<g transform="translate(240,${lerp(270, FL - 20, ease(prog(lt, 10.0, 11.0)))}) rotate(${prog(lt, 10, 11) * 160})"><circle r="16" fill="${MC.yellow}" ${S(3)}/><path d="M-8,-16 Q-8,-34 8,-30" fill="none" ${S(4)}/></g>`;
  return g;
});
// 3. title + Mathura
const A3 = mk((lt) => {
  if (lt < 4.98) {
    let g = bgNight(lt) + moon(780, 110, 54, 0.12);
    g += `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#2a1840"/>`;
    for (let i = 0; i < 9; i++) g += diya(70 + i * 105, FL + 40 + (i % 2) * 20, 0.9, lt + i);
    g += glow(480, 300, 190 + 10 * Math.sin(lt * 2), 0.8) + babyC(480, 330, 0.9 * pop(lt, 0.4), '#2c5e9e');
    g += at(lt, 1.4, 480, 130, T(0, 0, 'जन्माष्टमी', 72, MC.yellow));
    return g;
  }
  const t = lt - 4.98;
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(480, FL - 10, 0.75);
  g += at(t, 0.3, 480, 60, chip(0, 0, 'मथुरा', MC.red, 28));
  g += seated(UGRA, 200, FL - 20, 0.4, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, {}, MC.red) + at(t, 1.8, 200, 130, chip(0, 0, 'राजा उग्रसेन', MC.saffron, 22));
  g += fig(KANSA, lerp(1000, 760, ease(prog(t, 1.9, 3.4))), FL + 40, 0.46, true, { armF: 8, armB: -6, legSwing: walk(lt, t < 3.4), eyeOpen: blink(lt) }) + at(t, 3.2, 760, 110, chip(0, 0, 'कंस', MC.maroon, 28));
  return g;
});
// 4. Kansa and Devaki, affection
const A4 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(150, FL - 10, 0.5) + sunFace(820, 100, 40);
  g += fig(KANSA, 360, FL + 40, 0.5, false, { armF: lt > 3 ? -40 : 8, armB: -6, eyeOpen: blink(lt) }) + fig(DEVA, 620, FL + 40, 0.5, true, { armF: -10, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 2.8, 620, 100, chip(0, 0, 'देवकी', MC.pink, 28));
  g += at(lt, 3.8, 490, 190 - 10 * Math.sin(lt * 3), heart(0, 0, 1.2)) + (lt > 5 ? '' : '');
  return g;
});
// 5. wedding procession
const A5 = mk((lt) => {
  let g = bgPlain('#fbe9c2', '#c9a25e');
  for (let i = 0; i < 12; i++) g += `<path d="M${i * 90},60 q45,36 90,0" fill="none" stroke="${MC.red}" stroke-width="4"/><circle cx="${i * 90 + 45}" cy="${86}" r="8" fill="${i % 2 ? MC.saffron : MC.yellow}" ${S(2)}/>`;
  const x = lerp(-320, 520, ease(prog(lt, 0.2, 5.6)));
  g += horse(x + 320, FL + 20, 0.8, lt) + chariot(x + 70, FL + 20, 1.05, lt);
  g += fig(DEVA, x + 40, FL - 125, 0.36, false, { armF: 8, armB: -6, eyeOpen: 1 }) + fig({ ...VASU, garland: true }, x + 120, FL - 125, 0.36, false, { armF: 8, armB: -6, eyeOpen: 1 });
  g += fig(KANSA, x + 230, FL - 105, 0.36, false, { armF: lt > 2.7 ? -50 : -20, armB: -30 + 6 * Math.sin(lt * 6), eyeOpen: 1 });
  g += at(lt, 1.0, 480, 54, chip(0, 0, 'विदाई', MC.pink, 28));
  return g;
});
// 6. Akashvani
const A6 = mk((lt) => {
  const ang = lt > 8.4;
  let g = `<rect width="${W}" height="${H}" fill="url(#${ang ? 'stormg' : 'warg'})"/>` + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="${ang ? '#3a1f24' : '#c9a25e'}"/>`;
  g += cloud(480, 90, 1.7, ang ? '#463a66' : '#fff');
  if (lt > 1.2) { const k = prog(lt, 1.2, 2.2); for (let i = -3; i <= 3; i++) g += `<path d="M480,120 L${480 + i * 110},${FL - 20} L${480 + i * 110 + 60},${FL - 20}Z" fill="${MC.yellow}" opacity="${0.22 * k * (0.7 + 0.3 * Math.sin(lt * 4 + i))}"/>`; g += at(lt, 1.3, 800, 150, chip(0, 0, 'आकाशवाणी', MC.saffron, 30)); }
  g += horse(790, FL + 20, 0.7, 0) + chariot(480, FL + 20, 0.9, lt);
  g += fig(DEVA, 450, FL - 100, 0.32, false, { armF: 8, armB: -6, eyeOpen: 1 }) + fig(VASU, 530, FL - 100, 0.32, false, { armF: 8, armB: -6 }) + fig(KANSA, 330, FL - 100, 0.32, false, { armF: -20, armB: -30, headTilt: lt > 1.4 ? -16 : 0, eyeOpen: 1 });
  if (lt > 4.9 && lt < 8.4) g += at(lt, 4.9, 150, 230, badge(0, 0, '८', 'आठवाँ', MC.maroon, 0.62));
  if (lt < 8.4) g += at(lt, 0.1, 330, 160, heart(0, 0, 1.0));
  else g += `<g transform="translate(330,180) scale(${pop(lt, 8.5)})"><path d="M-30,-10 L-12,-34 L-4,-12 L10,-38 L16,-10 L38,-24 L24,6 L40,26 L10,18 L0,42 L-12,18 L-36,28 L-22,4Z" fill="${MC.red}" ${S(3)}/></g>` + `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${0.28 * prog(lt, 8.4, 9.2)}"/>`;
  return g;
});
// 7. sword drawn, vow
const A7 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(820, FL - 10, 0.5);
  const sh = lt > 0.4 ? ease(prog(lt, 0.4, 1.0)) : 0;
  g += fig(KANSA, 560, FL + 40, 0.52, true, { armF: lerp(8, -70, sh), armB: -6, eyeOpen: blink(lt) }, sh > 0.3 ? { handItem: sword } : {});
  g += fig(DEVA, 150, FL + 40, 0.46, false, { armF: -70, armB: -50 + 6 * Math.sin(lt * 8), headTilt: 14, eyeOpen: 0.5 });
  const vx = lerp(60, 330, ease(prog(lt, 1.2, 2.6)));
  g += fig(VASU, vx, FL + 40, 0.5, false, { armF: lt > 2.0 ? -100 : 8, armB: lt > 2.0 ? -100 : -6, legSwing: walk(lt, lt < 2.6), eyeOpen: blink(lt) });
  g += at(lt, 3.0, 330, 110, chip(0, 0, 'वादा', MC.green, 30));
  if (lt > 5.4) g += fade(prog(lt, 5.4, 6.2), `<rect width="${W}" height="${H}" fill="#14102e" opacity=".5"/>`);
  return g;
});
// 8. prison; six diyas go out
const A8 = mk((lt) => {
  let g = cellBg(lt) + door(120, 120, 0);
  g += seated(VASU, 520, FL - 40, 0.42, false, { armF: -30, armB: -6, headTilt: 10, eyeOpen: blink(lt) }, {}, '#5a4a4a') + seated(DEVA, 690, FL - 40, 0.42, true, { armF: -30, armB: -6, headTilt: 10, eyeOpen: blink(lt + 1) }, {}, '#5a4a4a');
  g += chainsOn(540, FL - 24, 8) + chainsOn(640, FL - 24, 7);
  g += `<rect x="260" y="100" width="260" height="10" fill="#7a3310" ${S(3)}/>`;
  for (let i = 0; i < 6; i++) { const off = lt > 4.8 + i * 0.5; g += `<g transform="translate(${290 + i * 44},108)"><path d="M-16,0 Q0,14 16,0Z" fill="#b3541e" ${S(2)}/>${off ? '' : `<path d="M0,-4 C6,-14 5,-22 0,-28 C-5,-22 -6,-14 0,-4Z" fill="${MC.yellow}" ${S(2)}/>`}</g>`; if (!off) g += glow(290 + i * 44, 90, 22, 0.6); }
  g += at(lt, 1.6, 400, 50, chip(0, 0, 'भागवत पुराण', MC.blue, 24));
  return g;
});
// 9. Yogamaya moves the seventh child
const A9 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#2a1840"/>`;
  g += `<g transform="translate(150,${FL})"><rect x="-90" y="-170" width="180" height="170" fill="#3a3040" ${S(4)}/>${bars(-40, -130, 80, 70).replace(/x="/g, 'x="')}</g>`;
  g += house(790, FL, 1.0);
  const k = ease(prog(lt, 0.4, 3.4)), px = lerp(190, 780, k), py = 260 - 150 * Math.sin(Math.PI * k);
  g += `<path d="M190,260 Q485,-40 780,260" fill="none" stroke="${MC.yellow}" stroke-width="3" stroke-dasharray="6 10" opacity=".7"/>` + glow(px, py, 70, 0.9);
  g += fig(YOGA, px - 20, py + 118, 0.3, false, { armF: -50, armB: -40, eyeOpen: 1 }) + babyC(px + 30, py + 80, 0.42, '#f3f0e8', MC.white);
  if (lt > 3.8) g += fade(prog(lt, 3.8, 4.4), fig(WOMAN, 880, FL + 6, 0.3, true, { armF: -60, armB: -6 }) + babyC(840, FL - 40, 0.4, '#f3f0e8', MC.white)) + at(lt, 4.2, 800, 110, chip(0, 0, 'रोहिणी जी · बलराम', MC.green, 22));
  g += at(lt, 0.6, 330, 60, chip(0, 0, 'योगमाया', MC.pink, 22));
  return g;
});
// 10. waiting for the eighth
const A10 = mk((lt) => {
  let g = cellBg(lt) + door(120, 120, 0);
  g += seated(VASU, 520, FL - 40, 0.44, false, { armF: -100, armB: -100, headTilt: 8, eyeOpen: 0.2 }, {}, '#5a4a4a') + seated(DEVA, 700, FL - 40, 0.44, true, { armF: -100, armB: -100, headTilt: 8, eyeOpen: 0.2 }, {}, '#5a4a4a');
  g += at(lt, 0.4, 610, 130, badge(0, 0, '८', 'आठवाँ', MC.maroon, 0.7));
  if (lt > 3.2) { const k = prog(lt, 3.2, 4.2); g += `<g opacity="${k}"><circle cx="440" cy="200" r="12" fill="${MC.cream}" ${S(2)}/><circle cx="410" cy="240" r="8" fill="${MC.cream}" ${S(2)}/>` + babyC(400, 150, 0.4, '#2c5e9e') + `</g>`; }
  if (lt > 5.4) g += at(lt, 5.4, 330, 300, `<path d="M-14,-26 C-30,-26 -34,-8 -14,6 Q0,-4 10,-18 C6,-30 0,-28 -4,-26Z" fill="${MC.blue}" ${S(2)}/>`);
  return g;
});
// 11. guards outside
const A11 = mk((lt) => {
  let g = bgNight(lt, 'stormg') + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#241a2e"/>`;
  g += `<rect x="300" y="120" width="360" height="${FL - 150}" fill="#3a3040" ${S(5)}/>` + door(405, 220, 0);
  for (let i = 0; i < 3; i++) g += fig(GUARD, 150 + i * 330 + (i === 1 ? 0 : 0), FL + 40 + (i === 1 ? 20 : 0), 0.46, i === 2, { armF: 8 + 3 * Math.sin(lt * 2 + i), armB: -6, eyeOpen: blink(lt + i) }, { handItem: spear });
  g += diya(90, FL + 10, 1.3, lt) + diya(870, FL + 10, 1.3, lt + 2) + rain(lt, 60);
  return g;
});
// 12. date: Bhadrapada, Krishna paksha Ashtami, Rohini, midnight
const A12 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL + 30}" width="${W}" height="${H}" fill="#2a1840"/>`;
  g += moon(230, 220, 90, lerp(0.1, 0.42, prog(lt, 1, 4)));
  g += at(lt, 0.3, 230, 90, chip(0, 0, 'भाद्रपद', MC.saffron, 28)) + at(lt, 1.6, 230, 365, chip(0, 0, 'कृष्ण पक्ष · अष्टमी', MC.yellow, 24));
  if (lt > 5.9) { const pts = [[470, 190], [540, 150], [610, 190], [580, 250], [500, 250]]; pts.forEach(([x, y], i) => { g += fade(prog(lt, 5.9 + i * 0.2, 6.3 + i * 0.2), star(x, y, 14 + 3 * Math.sin(lt * 4 + i))); }); g += `<path d="M470,190 L540,150 L610,190 L580,250 L500,250Z" fill="none" stroke="#fff6b0" stroke-width="2" stroke-dasharray="4 6" opacity="${prog(lt, 7, 7.6)}"/>`; g += at(lt, 6.2, 540, 320, chip(0, 0, 'रोहिणी नक्षत्र', MC.blue, 24)); }
  if (lt > 7.7) g += at(lt, 7.7, 800, 210, clock(0, 0, 90, ease(prog(lt, 7.8, 9.8)))) + at(lt, 8.2, 800, 350, chip(0, 0, 'आधी रात', MC.red, 26));
  return g;
});
// 13. light fills the cell
const A13 = mk((lt) => {
  let g = cellBg(lt, false) + door(120, 120, 0);
  g += seated(VASU, 520, FL - 40, 0.42, false, { armF: lt > 2 ? -60 : -20, armB: -6, eyeOpen: lt > 1 ? 0.2 : 1 }, {}, '#5a4a4a') + seated(DEVA, 700, FL - 40, 0.42, true, { armF: lt > 2 ? -60 : -20, armB: -6, eyeOpen: lt > 1 ? 0.2 : 1 }, {}, '#5a4a4a');
  const k = ease(prog(lt, 0, 3.4));
  g += `<circle cx="610" cy="300" r="${40 + 620 * k}" fill="url(#glowY)" opacity="${0.95 * k}"/>`;
  g += fade(prog(lt, 4.6, 6.2), `<g opacity=".95">${vishnu(610, FL + 20, 0.5, lt)}</g>`);
  g += `<rect width="${W}" height="${H}" fill="#fffbe0" opacity="${0.35 * Math.max(0, 1 - Math.abs(lt - 3.2) / 1.2)}"/>`;
  return g;
}, 0.04);
// 14. Vishnu four-armed; parents fold hands
const A14 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216') + halo(480, 230, 230, lt);
  g += vishnu(480, FL + 30, 0.6, lt);
  g += seated(VASU, 170, FL - 20, 0.4, false, { armF: lt > 4.4 ? -100 : -20, armB: lt > 4.4 ? -100 : -6, eyeOpen: 1 }, {}, '#5a4a4a') + seated(DEVA, 790, FL - 20, 0.4, true, { armF: lt > 4.4 ? -100 : -20, armB: lt > 4.4 ? -100 : -6, eyeOpen: 1 }, {}, '#5a4a4a');
  g += at(lt, 0.5, 480, 50, chip(0, 0, 'चार भुजाएँ', MC.blue, 26));
  if (lt > 4.4) g += petals(lt, 11, 22);
  return g;
}, 0.03);
// 15. instruction: go to Gokul; becomes baby
const A15 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216');
  const vo = 1 - prog(lt, 6.9, 7.6);
  g += glow(300, 240, 200, 0.8 * vo) + fade(vo, vishnu(300, FL + 30, 0.55, lt));
  g += seated(VASU, 700, FL - 20, 0.4, true, { armF: -100, armB: -100, eyeOpen: 1 }, {}, '#5a4a4a') + seated(DEVA, 840, FL - 20, 0.4, true, { armF: -100, armB: -100, eyeOpen: 1 }, {}, '#5a4a4a');
  if (lt > 2.4 && lt < 7) g += at(lt, 2.4, 560, 120, `<rect x="-90" y="-40" width="180" height="120" rx="20" fill="${MC.cream}" ${S(3)}/>` + house(0, 70, 0.4) + `<path d="M-130,10 l-34,0" stroke="${MC.red}" stroke-width="5"/>`) + at(lt, 3.2, 560, 40, chip(0, 0, 'गोकुल', MC.green, 26));
  if (lt > 7.4) g += glow(520, FL - 30, 120 * pop(lt, 7.4), 0.8) + babyC(520, FL - 20, 0.8 * pop(lt, 7.5), '#2c5e9e');
  return g;
});
// 16. basket, chains fall, doors open
const A16 = mk((lt) => {
  let g = cellBg(lt) + door(120, 120, ease(prog(lt, 5.4, 6.4)));
  g += fig(VASU, 520, FL + 40, 0.5, false, { armF: lt < 2.6 ? lerp(8, -60, prog(lt, 0.4, 1.2)) : -60, armB: -6, eyeOpen: blink(lt) });
  g += basket(610, FL - 20, 0.7) + babyC(lerp(610, 610, 1), lerp(FL - 120 - 20 * Math.sin(Math.PI * prog(lt, 0.6, 2.4)), FL - 38, prog(lt, 0.6, 2.4)) - (lt < 0.6 ? 0 : 0), 0.4 * 1);
  if (lt < 2.8) g += chainsOn(440, FL - 10, 7);
  else for (let i = 0; i < 7; i++) { const y = FL - 10 + Math.min(40, 220 * (lt - 2.8) * (lt - 2.8) * (0.5 + i * 0.1)); g += `<ellipse cx="${440 + i * 14 + (i - 3) * (lt - 2.8) * 18}" cy="${Math.min(FL + 30, y)}" rx="9" ry="5" fill="none" stroke="#9aa0a8" stroke-width="4" opacity="${1 - prog(lt, 4.4, 5.4)}"/>`; }
  if (lt > 7.2) g += fade(prog(lt, 7.2, 7.8), fig(GUARD, 260, FL + 40, 0.4, false, { armF: 8, armB: -6, headTilt: 28, eyeOpen: 0.1 }, { handItem: spear }) + fig(GUARD, 60, FL + 40, 0.4, false, { armF: 8, armB: -6, headTilt: 28, eyeOpen: 0.1 }, { handItem: spear })) + at(lt, 7.5, 160, FL - 220, `<text font-family="NSB" font-size="34" font-weight="800" fill="${MC.cream}">Z z</text>`);
  return g;
});
// 17. river in flood
const A17 = mk((lt) => {
  let g = bgNight(lt, 'stormg') + cloud(170, 90, 1.3, '#463a66') + cloud(700, 70, 1.5, '#463a66');
  g += `<rect x="0" y="${FL - 50}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  g += waves(lt * 1.8, 250, 380, '#2f6fb5', 20, 0, W);
  g += fig({ ...VASU }, 150, FL + 20, 0.42, false, { armF: -165, armB: -165, legSwing: 0, eyeOpen: 1 });
  g += basket(150 + 6, FL + 20 - 0.42 * 560, 0.5) + babyC(156, FL + 20 - 0.42 * 560 - 14, 0.28);
  g += rain(lt, 90) + at(lt, 0.5, 600, 180, chip(0, 0, 'यमुना उफान पर', MC.blue, 26));
  if (lt > 4.2 && lt < 4.65) g += bolt(760, 1) + `<rect width="${W}" height="${H}" fill="#fff" opacity=".3"/>`;
  return g;
}, 0.05);
// 18. crossing; river parts; Shesha
const A18 = mk((lt) => {
  const x = lerp(120, 700, ease(prog(lt, 0.4, 12.2)));
  const part = ease(prog(lt, 3.6, 5.2));
  let g = bgNight(lt, 'stormg') + `<rect x="0" y="${FL - 50}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  g += waves(lt * 1.6, 250, 470, '#2f6fb5', 16);
  const gw = 120 * part;
  g += `<path d="M${x - gw},262 L${x + gw},262 L${x + gw * 0.8},${H} L${x - gw * 0.8},${H}Z" fill="#c9a25e" opacity="${part}"/>`;
  g += `<path d="M${x - gw - 40},250 Q${x - gw - 10},200 ${x - gw},262 L${x - gw * 0.8},${H} L${x - gw - 60},${H}Z" fill="#2f6fb5" opacity="${part}" stroke="${INK}" stroke-width="3"/><path d="M${x + gw + 40},250 Q${x + gw + 10},200 ${x + gw},262 L${x + gw * 0.8},${H} L${x + gw + 60},${H}Z" fill="#2f6fb5" opacity="${part}" stroke="${INK}" stroke-width="3"/>`;
  g += fig(VASU, x, FL + 40, 0.42, false, { armF: -165, armB: -165, legSwing: walk(lt, lt < 12.2), eyeOpen: 1 });
  g += basket(x + 6, FL + 40 - 0.42 * 560, 0.5) + babyC(x + 8, FL + 40 - 0.42 * 560 - 14, 0.28);
  if (lt > 8.4) g += glow(x + 6, FL - 230, 80, 0.5 * prog(lt, 8.4, 9.2)) + `<g transform="translate(${x + 4},${FL + 40 - 0.42 * 560 - 24}) scale(${ease(prog(lt, 8.5, 9.6))})">${shesha(0, 0, 0.95, lt)}</g>`;
  g += rain(lt, 60);
  g += at(lt, 4.8, 480, 90, chip(0, 0, 'रास्ता देती यमुना', MC.blue, 26)) + (lt > 8.8 ? at(lt, 9, 160, 90, chip(0, 0, 'शेषनाग', MC.green, 26)) : '');
  return g;
}, 0.04);
// 19. folk tale: Yamuna touches the feet
const A19 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL - 50}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  g += glow(300, 250, 200, 0.4);
  g += fig(YAMUNA, 250, 400, 0.46, false, { armF: lt > 2 ? -100 : -20, armB: lt > 2 ? -100 : -6, headTilt: 8, eyeOpen: blink(lt) }, { handItem: '' });
  const sm = lt > 7 ? 0.35 : 1;
  g += waves(lt * 1.2 * sm, 360, 470, '#2f6fb5', 18 * sm);
  const vx = 620;
  g += fig(VASU, vx, FL + 50, 0.46, false, { armF: -165, armB: -165, eyeOpen: 1 });
  const by = FL + 50 - 0.46 * 560;
  g += basket(vx + 8, by, 0.55) + babyC(vx + 10, by - 14, 0.3);
  const foot = ease(prog(lt, 4.6, 7));
  g += `<g transform="translate(${vx + 40},${by + 30})"><path d="M0,0 L${40 * foot},${70 * foot}" stroke="#2c5e9e" stroke-width="12" stroke-linecap="round"/></g>`;
  if (lt > 7) { const r = (lt - 7) * 60; g += `<ellipse cx="${vx + 80}" cy="${by + 100}" rx="${r}" ry="${r * 0.3}" fill="none" stroke="#fff" stroke-width="3" opacity="${1 - r / 160}"/>` + glow(vx + 80, by + 100, 50, 0.7); }
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'लोक कथा', MC.pink, 30)) + at(lt, 1.3, 250, 150, chip(0, 0, 'यमुना जी', MC.blue, 22));
  return g;
});
// 20. Gokul sleeping; Nand Baba's house
const A20 = mk((lt) => {
  let g = bgNight(lt) + moon(130, 100, 44, 0.3) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#2a1840"/>`;
  g += house(200, FL, 0.9, false) + house(450, FL, 0.8, false) + house(760, FL, 1.1, true);
  for (let i = 0; i < 3; i++) g += `<text x="${230 + i * 250 + 12 * Math.sin(lt)}" y="${230 - i * 20 - 6 * Math.sin(lt * 2 + i)}" font-family="NSB" font-size="${32 - i * 4}" font-weight="800" fill="${MC.cream}">Z z</text>`;
  g += at(lt, 0.4, 330, 60, chip(0, 0, 'गोकुल', MC.green, 28));
  g += fig(VASU, lerp(-50, 610, ease(prog(lt, 1.2, 4.8))), FL + 70, 0.4, false, { armF: -165, armB: -165, legSwing: walk(lt, lt < 4.8), eyeOpen: 1 });
  if (lt > 3.2) g += at(lt, 3.4, 760, 70, chip(0, 0, 'नंद बाबा का घर', MC.saffron, 24));
  return g;
});
// 21. exchange of children
const A21 = mk((lt) => {
  let g = bgPlain('#3a2a40', '#3d2216') + `<rect x="620" y="130" width="140" height="110" fill="#14102e" ${S(4)}/><circle cx="690" cy="185" r="26" fill="#fff6d8" opacity=".6"/>`;
  g += couch(400, FL - 10, 0.9) + lying(YASHO, 250, FL - 70, 0.36);
  g += glow(480, FL - 60, 90, 0.35) + babyC(446, FL - 36, 0.34, '#f0b27a', MC.pink);
  const give = prog(lt, 4.5, 5.2), take = prog(lt, 7.7, 8.5);
  const vx = lerp(900, 620, ease(prog(lt, 0.2, 2.8)));
  g += fig(VASU, vx, FL + 40, 0.46, true, { armF: lt > 4.5 && lt < 7.6 ? -60 : -50, armB: -6, legSwing: walk(lt, lt < 2.8), eyeOpen: 1 });
  if (lt < 4.5) g += babyC(vx - 30, FL - 100, 0.3, '#2c5e9e');
  else if (lt < 5.4) g += babyC(lerp(vx - 30, 500, give), lerp(FL - 100, FL - 36, give), 0.34, '#2c5e9e');
  else g += babyC(500, FL - 38, 0.34, '#2c5e9e');
  if (lt > 5.4) g += at(lt, 5.4, 500, FL - 110, heart(0, 0, 0.7, MC.pink));
  if (lt > 7.7) g = g.replace(babyC(446, FL - 36, 0.34, '#f0b27a', MC.pink), '') + babyC(lerp(446, vx - 30, take), lerp(FL - 36, FL - 100, take), 0.3, '#f0b27a', MC.pink);
  g += at(lt, 0.4, 250, 130, chip(0, 0, 'यशोदा जी', MC.red, 22));
  return g;
});
// 22. back in cell; the girl cries
const A22 = mk((lt) => {
  let g = cellBg(lt) + door(120, 120, 1 - ease(prog(lt, 0.4, 1.4)));
  g += seated(VASU, 520, FL - 40, 0.42, false, { armF: -30, armB: -6, eyeOpen: 1 }, {}, '#5a4a4a') + seated(DEVA, 690, FL - 40, 0.42, true, { armF: -50, armB: -40, eyeOpen: 1 }, {}, '#5a4a4a');
  g += babyC(610, FL - 100, 0.4, '#f0b27a', MC.pink);
  if (lt > 2.6) g += `<g opacity="${prog(lt, 2.6, 3.2)}">${chainsOn(540, FL - 24, 8)}${chainsOn(640, FL - 24, 7)}</g>`;
  if (lt > 5) for (let i = 0; i < 3; i++) { const r = ((lt - 5) * 70 + i * 30) % 100; g += `<path d="M${650 + r * 0.5},${FL - 160 - r * 0.2} q20,-20 0,-40" fill="none" stroke="${MC.cream}" stroke-width="4" opacity="${1 - r / 100}"/>`; }
  return g;
});
// 23. guards wake; Kansa comes; Devaki pleads
const A23 = mk((lt) => {
  let g = cellBg(lt) + door(120, 120, 0);
  g += fig(DEVA, 300, FL + 40, 0.5, false, { armF: lt > 6.2 ? -100 : 8, armB: lt > 6.2 ? -100 : -6, headTilt: lt > 6.2 ? 12 : 0, eyeOpen: blink(lt) }) + babyC(380, FL + 5, 0.3, '#f0b27a', MC.pink);
  g += fig(GUARD, 560, FL + 40, 0.44, true, { armF: lt > 1.6 ? -60 : 8, armB: -6, headTilt: lt > 1 ? 0 : 24, eyeOpen: lt > 1 ? 1 : 0.1 }, { handItem: spear });
  if (lt > 2.6) g += at(lt, 2.6, 560, FL - 280, `<circle r="28" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 38, MC.red, 'Hind')}`);
  const k = prog(lt, 4.6, 6.0);
  g += fig(KANSA, lerp(1100, 700, ease(k)), FL + 40, 0.5, true, { armF: lt > 11.2 ? -40 + 20 * Math.sin(lt * 8) : -10, armB: -6, legSwing: walk(lt, k < 1, 0) * 1.6, headTilt: lt > 11.2 ? -10 : 0, eyeOpen: blink(lt) });
  return g;
});
// 24. Kansa lifts the girl; she rises
const A24 = mk((lt) => {
  let g = cellBg(lt) + door(120, 120, 0);
  g += fig(DEVA, 220, FL + 40, 0.46, false, { armF: -100, armB: -100, headTilt: 12, eyeOpen: 0.5 });
  const up = ease(prog(lt, 1.6, 2.4));
  g += fig(KANSA, 600, FL + 40, 0.52, true, { armF: lerp(-20, -165, up), armB: -6, eyeOpen: blink(lt) });
  const rise = ease(prog(lt, 2.4, 6.2));
  if (lt < 2.4) g += babyC(600 - 20, lerp(FL - 130, FL - 360, up), 0.35, '#f0b27a', MC.pink);
  else { const y = lerp(FL - 360, 130, rise); g += glow(560, y + 10, 130 * rise + 30, 0.9) + fig(YOGA, 560, y + 130, lerp(0.16, 0.42, rise), false, { armF: -50, armB: -40, eyeOpen: 1 }); }
  g += at(lt, 6.0, 480, 50, chip(0, 0, 'योगमाया देवी', MC.pink, 26));
  return g;
});
// 25. Yogamaya speaks and vanishes
const A25 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 220, 280, 0.5);
  const v = 1 - prog(lt, 4.9, 6.5);
  g += fade(v, fig(YOGA, 480, 400 + 6 * Math.sin(lt * 2), 0.6, false, { armF: lt > 1 ? 50 : -40, armB: -40, eyeOpen: 1 }) + halo(480, 190, 120, lt));
  g += `<rect x="0" y="${FL + 20}" width="${W}" height="${H}" fill="#2a1840"/>` + fig(KANSA, 160, FL + 50, 0.34, false, { armF: 8, armB: -6, headTilt: -14, eyeOpen: 1 });
  if (lt > 3.0) g += at(lt, 3.0, 790, 160, `<rect x="-80" y="-50" width="160" height="110" rx="18" fill="${MC.cream}" ${S(3)}/>` + house(0, 50, 0.35) + `<text x="0" y="-60" text-anchor="middle" font-family="NSB" font-weight="800" font-size="24" fill="${MC.red}">कहीं और</text>`);
  if (lt > 4.9) for (let i = 0; i < 10; i++) { const a = i * 0.63 + lt, r = 40 + (lt - 4.9) * 70; g += star(480 + r * Math.cos(a) * 1.5, 220 + r * Math.sin(a) * 0.8, 8, MC.yellow).replace('S', ''); }
  return g;
});
// 26. two versions: Bhagavata
const A26 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f7e2b0') + at(lt, 0.2, 480, 56, chip(0, 0, 'कथा के दो रूप', MC.blue, 30));
  g += `<g transform="translate(180,100)"><rect width="600" height="330" rx="24" fill="${MC.cream}" ${S(5)}/><rect x="14" y="14" width="572" height="302" rx="16" fill="none" stroke="${MC.red}" stroke-width="3" stroke-dasharray="4 8"/></g>`;
  g += at(lt, 0.8, 480, 150, T(0, 0, 'भागवत पुराण', 40, MC.maroon));
  g += at(lt, 3.3, 330, 340, `<g>${halo(0, -60, 60, lt)}${vishnu(0, 80, 0.3, lt)}</g>`);
  g += at(lt, 5.2, 560, 330, babyC(0, 0, 0.7) + `<path d="M70,0 l60,0 m-14,-12 l14,12 l-14,12" fill="none" stroke="${MC.red}" stroke-width="5"/>`) + at(lt, 5.8, 700, 340, house(0, 40, 0.5));
  g += at(lt, 8.2, 480, 460, chip(0, 0, 'तुरंत गोकुल ले जाओ', MC.green, 24));
  return g;
});
// 27. Vishnu Purana: thigh-deep, Shesha
const A27 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f7e2b0');
  g += `<g transform="translate(50,90)"><rect width="380" height="340" rx="20" fill="${MC.cream}" ${S(4)}/></g>` + at(lt, 0.1, 240, 140, T(0, 0, 'भागवत', 34, MC.maroon)) + at(lt, 0.2, 240, 300, babyC(0, 0, 0.7) + vishnu(0, 90, 0.2, lt).replace('', ''));
  g += `<g transform="translate(530,90)"><rect width="380" height="340" rx="20" fill="${MC.cream}" ${S(4)}/></g>` + at(lt, 0.8, 720, 140, T(0, 0, 'विष्णु पुराण', 34, MC.maroon));
  g += `<g clip-path="inset(0)">` + fig(VASU, 700, 400, 0.3, false, { armF: -165, armB: -165, eyeOpen: 1 }) + `</g>`;
  g += `<rect x="548" y="${lerp(420, 300, ease(prog(lt, 0.8, 2.6)))}" width="344" height="${130}" fill="#2f6fb5" opacity=".85"/><path d="M548,${lerp(420, 300, ease(prog(lt, 0.8, 2.6)))} l344,0" stroke="#fff" stroke-width="3"/>`;
  g += at(lt, 2.7, 480, 250, chip(0, 0, 'जाँघों तक', MC.blue, 26)) + (lt > 5.6 ? at(lt, 5.8, 810, 220, shesha(0, 0, 0.35, lt)) + at(lt, 6.4, 810, 330, chip(0, 0, 'शेषनाग', MC.green, 20)) : '');
  return g;
});
// 28. different details, same story
const A28 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f7e2b0') + at(lt, 0.2, 480, 56, chip(0, 0, 'छोटी बातें बदलती हैं', MC.saffron, 26));
  const wob = lt < 4.2 ? 6 * Math.sin(lt * 5) : 0;
  g += `<g transform="translate(240,230) rotate(${wob})">${mkPage(-130, -100, 260, 200, 'भागवत', MC.blue)}<g transform="translate(-50,70)">${babyC(0, 0, 0.7)}</g><g transform="translate(60,50)">${house(0, 30, 0.45)}</g></g><g transform="translate(720,230) rotate(${-wob})">${mkPage(-130, -100, 260, 200, 'विष्णु', MC.green)}<g transform="translate(-50,70)">${babyC(0, 0, 0.7)}</g><g transform="translate(60,50)">${house(0, 30, 0.45)}</g></g>`;
  const ic = [(x: number, y: number) => moon(x, y, 36, 0.2), (x: number, y: number) => `<g transform="translate(${x},${y})"><path d="M-40,-8 q20,-14 40,0 t40,0 M-40,14 q20,-14 40,0 t40,0" fill="none" stroke="${MC.blue}" stroke-width="7"/></g>`, (x: number, y: number) => house(x, y + 46, 0.4), (x: number, y: number) => bars(x - 36, y - 36, 72, 76)];
  const lb = ['अँधेरी रात', 'यमुना', 'गोकुल', 'कोठरी'];
  ic.forEach((f, i) => { const t0 = 4.4 + i * 1.1; g += at(lt, t0, 150 + i * 220, 400, `<circle r="64" fill="${MC.cream}" ${S(4)}/>` + f(0, 0) + `<g transform="translate(0,90)">${chip(0, 0, lb[i], MC.red, 20)}</g>`); if (lt > 9.0) g += at(lt, 9.0 + i * 0.25, 150 + i * 220 + 46, 340, `<circle r="16" fill="${MC.green}" ${S(2)}/><path d="M-8,0 l6,7 l11,-14" fill="none" stroke="#fff" stroke-width="4"/>`); });
  return g;
});
// 29. two calendars
const A29 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f7e2b0');
  const card = (x: number, month: string, title: string, light: boolean, t0: number, tm: number) => at(lt, t0, x, 0, `<g transform="translate(-150,70)">${mkPage(0, 0, 300, 290, month, light ? MC.saffron : MC.blue)}</g>`) + at(lt, t0, x, 0, `<g transform="translate(0,210)"><circle r="46" fill="${MC.yellow}" ${S(3)}/>${T(0, 12, 'अष्टमी'.replace('अष्टमी', dev(8)), 36, MC.maroon, 'Hind')}</g>`) + at(lt, tm, x, 100, '') + at(lt, t0 + 0.5, x, 440, chip(0, 0, title, light ? MC.saffron : MC.blue, 24));
  g += at(lt, 0.4, 480, 54, chip(0, 0, 'तिथि के दो मत', MC.red, 26));
  g += at(lt, 2.3, 250, 410, '') + card(250, 'भाद्रपद', 'उत्तर भारत · पूर्णिमांत', true, 2.4, 3.6) + card(710, 'श्रावण', 'दक्षिण · पश्चिम · अमांत', false, 7.6, 9.4);
  g += at(lt, 3.6, 330, 150, `<circle r="22" fill="${MC.cream}" ${S(3)}/>`) + at(lt, 9.2, 790, 150, `<circle r="22" fill="#2a2346" stroke="${MC.cream}" stroke-width="3"/>`);
  return g;
});
// 30. same day, month name changes
const A30 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f7e2b0');
  const day = (x: number, m: string, c: string) => `<g transform="translate(${x},250)">${mkPage(-130, -130, 260, 240, m, c)}<g transform="translate(0,10)"><circle r="52" fill="${MC.yellow}" ${S(4)}/>${T(0, 14, dev(8), 44, MC.maroon, 'Hind')}</g></g>`;
  g += day(220, 'भाद्रपद', MC.saffron) + day(740, 'श्रावण', MC.blue);
  g += at(lt, 1.8, 480, 250, `<rect x="-44" y="-10" width="88" height="12" fill="${MC.red}" ${S(3)}/><rect x="-44" y="20" width="88" height="12" fill="${MC.red}" ${S(3)}/>`) + at(lt, 0.4, 480, 80, chip(0, 0, 'एक ही दिन', MC.green, 30));
  g += at(lt, 3.4, 480, 440, chip(0, 0, 'बस महीने का नाम अलग', MC.red, 24));
  return g;
});
// 31. 25 August 2027 (Wednesday)
const A31 = mk((lt) => {
  let g = bgPlain('#fbe9c2', '#fbe9c2') + calGrid(70, 70, 640, 400, 'अगस्त २०२७', [25], lt, 3.1, 0);
  g += at(lt, 0.4, 830, 150, chip(0, 0, 'बुधवार', MC.red, 28)) + at(lt, 3.4, 830, 270, sunFace(0, 0, 36));
  return g;
});
// 32. maybe 24 too; check local panchang
const A32 = mk((lt) => {
  let g = bgPlain('#fbe9c2', '#fbe9c2') + calGrid(70, 70, 640, 400, 'अगस्त २०२७', [24, 25], lt, 0.3, 0);
  const cw = 640 / 7, rh = 68;
  g += at(lt, 2.1, 70 + 2.5 * cw + 70, 70 + 60 + 3 * rh + rh / 2 + 26, `<rect x="${-cw - 10}" y="-9" width="${cw * 2 + 20}" height="18" rx="9" fill="${MC.saffron}" opacity=".9" ${S(2)}/>`);
  g += at(lt, 2.2, 820, 130, chip(0, 0, 'अष्टमी तिथि', MC.saffron, 24));
  g += at(lt, 5.4, 820, 320, `<rect x="-60" y="-70" width="120" height="140" rx="12" fill="${MC.red}" ${S(4)}/><rect x="-50" y="-60" width="100" height="120" fill="${MC.cream}"/><circle r="26" cx="0" cy="-10" fill="${MC.yellow}" ${S(3)}/>`) + at(lt, 5.8, 820, 430, chip(0, 0, 'पंचांग', MC.green, 26));
  return g;
});
// 33. Gokul morning
const A33 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#dawn)"/>` + sunFace(480, lerp(420, 150, ease(prog(lt, 0, 2.6))), 52);
  g += `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#9a6a3a"/>` + tree(70, FL, 0.6) + tree(900, FL, 0.6) + house(700, FL + 10, 1.0, true) + house(220, FL, 0.8, true);
  g += bird(400, 130, 0.4, Math.sin(lt * 5));
  g += fig(NAND, 560, FL + 50, 0.46, false, { armF: lt > 3.3 ? -140 : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 3.3) g += babyC(650, 240, 0.4, '#2c5e9e');
  for (let i = 0; i < 3; i++) if (lt > 5.4 + i * 0.5) g += fade(prog(lt, 5.4 + i * 0.5, 5.9 + i * 0.5), fig(i % 2 ? MAN : WOMAN, 150 + i * 90, FL + 60, 0.3, false, { armF: -120, armB: 8, eyeOpen: 1 })) + at(lt, 5.5 + i * 0.5, 150 + i * 90, FL - 190, `<circle r="18" fill="${MC.cream}" ${S(2)}/>${T(0, 8, '!', 24, MC.red, 'Hind')}`);
  return g;
});
// 34. celebration
const A34 = mk((lt) => {
  let g = bgPlain('#fbe9c2', '#c9a25e');
  for (let i = 0; i < 12; i++) g += `<path d="M${i * 90},60 q45,36 90,0" fill="none" stroke="${MC.red}" stroke-width="4"/>`;
  g += dancer(MAN, 180, FL + 60, 0.38, lt, 0) + dancer(WOMAN, 320, FL + 60, 0.38, lt, 1.5) + dancer({ ...MAN, uttariya: MC.red }, 460, FL + 60, 0.38, lt, 3);
  if (lt > 1.9) g += at(lt, 1.9, 100, 250, `<ellipse cx="0" cy="20" rx="70" ry="14" fill="${MC.cream}" ${S(3)}/>` + [-34, 0, 34].map((x) => `<circle cx="${x}" cy="0" r="16" fill="${MC.saffron}" ${S(2)}/>`).join(''));
  if (lt > 3.5) g += at(lt, 3.5, 760, FL + 20, ox(0, 0, 1, lt).replace(/<rect x="-20" y="-140"[^>]*\/>/, '') + `<path d="M-60,-130 q60,-50 120,0" fill="none" stroke="${MC.red}" stroke-width="10"/>` + [-40, 0, 40].map((x) => `<circle cx="${x}" cy="-124" r="9" fill="${MC.yellow}" ${S(2)}/>`).join(''));
  if (lt > 5.7) g += at(lt, 5.7, 480, 200, `<g transform="translate(0,${-6 * Math.sin(lt * 3)})"><circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 14, '?', 42, MC.red, 'Hind')}</g>`);
  g += `<g opacity="${lt > 2 ? 1 : 0}">${petals(lt, 5, 18)}</g>`;
  return g;
});
// 35. only parents know — midnight remembered
const A35 = mk((lt) => {
  let g = cellBg(lt, false) + door(120, 120, 0);
  g += seated(VASU, 520, FL - 40, 0.44, false, { armF: -100, armB: -100, headTilt: -6, eyeOpen: blink(lt) }, {}, '#5a4a4a') + seated(DEVA, 700, FL - 40, 0.44, true, { armF: -100, armB: -100, headTilt: -6, eyeOpen: blink(lt + 1) }, {}, '#5a4a4a');
  g += glow(610, 200, 120 + 8 * Math.sin(lt * 3), 0.5 * prog(lt, 1.5, 3)) + at(lt, 3.8, 610, 150, heart(0, 0, 1.2, MC.saffron));
  if (lt > 5.0) g += fade(prog(lt, 5, 5.6), `<rect x="0" y="0" width="${W}" height="${H}" fill="#14102e" opacity=".55"/>`) + at(lt, 5.1, 300, 230, clock(0, 0, 92, ease(prog(lt, 5.2, 7.4)))) + at(lt, 5.8, 300, 370, chip(0, 0, 'आधी रात', MC.red, 28)) + at(lt, 6.0, 140, 90, moon(0, 0, 46, 0.3));
  return g;
});
// 36. Mathura / Vrindavan temples
const A36 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#nightg)"/>` + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#2a1840"/>`;
  g += temple(480, FL, 0.95);
  for (let i = 0; i < 14; i++) g += `<circle cx="${60 + i * 64}" cy="${40 + 20 * Math.sin(i)}" r="8" fill="${[MC.saffron, MC.yellow, MC.pink][i % 3]}" ${S(2)}/>`;
  g += at(lt, 3.9, 160, 120, chip(0, 0, 'मथुरा', MC.red, 28)) + at(lt, 4.4, 800, 120, chip(0, 0, 'वृंदावन', MC.green, 28));
  if (lt > 1.5) for (let i = 0; i < 3; i++) g += at(lt, 1.5 + i * 0.7, 120 + i * 60, FL - 70 + i * 5, `<rect x="-26" y="-40" width="52" height="80" rx="26" fill="${MC.cream}" ${S(3)}/>` + fig(KRISH, 0, 36, 0.12, false, {}).replace('', ''));
  if (lt > 7.4) { const sw = 0.4 * Math.sin(lt * 4); g += at(lt, 7.4, 750, FL - 30, `<g transform="rotate(${sw * 30})"><circle r="46" fill="#cfd6dc" ${S(4)}/>${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(${34 * Math.cos(i * 1.256)},${34 * Math.sin(i * 1.256)})">${diya(0, 8, 0.5, lt + i)}</g>`).join('')}</g>`); g += fig(MAN, 690, FL + 50, 0.34, false, { armF: -80, armB: -60, eyeOpen: 1 }) + glow(750, FL - 30, 120, 0.4); }
  return g;
});
// 37. fast, then cradle
const A37 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += seated(WOMAN, 180, FL - 20, 0.38, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }, {}, MC.saffron) + at(lt, 0.4, 180, 110, chip(0, 0, 'व्रत', MC.green, 28));
  g += `<g transform="translate(300,${FL - 15})"><ellipse rx="52" ry="13" fill="${MC.cream}" ${S(3)}/></g>`;
  g += cradle(640, FL + 20, lt > 2.6 ? lt : 0, 1.0);
  if (lt > 2.6) g += fig(MAN, 440, FL + 50, 0.38, false, { armF: -70 + 20 * Math.sin(lt * 2.4), armB: -40, eyeOpen: 1 });
  g += at(lt, 4.0, 640, 70, chip(0, 0, 'बालकृष्ण का झूला', MC.blue, 26));
  return g;
});
// 38. dahi handi
const A38 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + `<line x1="140" y1="44" x2="820" y2="44" ${S(6)}/>`;
  const dy = lt > 10.2 ? Math.min(60, (lt - 10.2) * 120) : 0;
  if (lt < 10.4) g += `<line x1="480" y1="44" x2="480" y2="${100 + 0}" ${S(4)}/>` + pot(480, 130 + 3 * Math.sin(lt * 2), 1.0);
  else g += `<g transform="translate(480,${130 + dy * 2}) rotate(${(lt - 10.4) * 60})">${pot(0, 0, 1.0)}</g>` + `<g opacity="${clamp(1.2 - (lt - 10.4))}">` + Array.from({ length: 10 }, (_, i) => `<circle cx="${480 + (i - 5) * 18 * (lt - 10.4)}" cy="${150 + i * 6 + (lt - 10.4) * 60}" r="8" fill="${MC.cream}" ${S(2)}/>`).join('') + `</g>`;
  const rows = [[4, 480, 0.3, 5.3], [3, 398, 0.3, 6.4], [2, 316, 0.3, 7.4], [1, 234, 0.3, 8.4]];
  rows.forEach(([n, y, s, t0], r) => { for (let i = 0; i < n; i++) { const x = 480 + (i - (n - 1) / 2) * 62; const o = [MAN, { ...MAN, uttariya: MC.red }, WOMAN, { ...MAN, uttariya: MC.yellow }][(i + r) % 4]; const enter = prog(lt, t0 + i * 0.15 - 0.4, t0 + i * 0.15 + 0.3); if (enter > 0) g += fig({ ...o, female: false }, lerp(x + (i % 2 ? 300 : -300), x, ease(enter)), y, s, false, { armF: r === 3 ? -165 : -100, armB: r === 3 ? -165 : -100, eyeOpen: 1 }); } });
  g += at(lt, 0.3, 200, 130, chip(0, 0, 'महाराष्ट्र · गुजरात', MC.red, 22)) + at(lt, 3.4, 820, 130, chip(0, 0, 'दही हांडी', MC.saffron, 28));
  return g;
});
// 39. butter-thief child and kids as Radha-Krishna
const A39 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  if (lt < 3.4) {
    g += `<line x1="340" y1="44" x2="340" y2="140" ${S(4)}/>` + pot(340, 180, 0.9);
    g += fig({ ...KRISH, feather: true }, 330, FL + 50, 0.26, false, { armF: -165, armB: -165 + 6 * Math.sin(lt * 4), eyeOpen: blink(lt) });
    g += fig(MAN, 560, FL + 50, 0.22, true, { armF: -120, armB: -100, eyeOpen: 1 }) + fig(MAN, 650, FL + 50, 0.22, true, { armF: -100, armB: -60, eyeOpen: 1 });
    g += at(lt, 0.8, 340, 280, `<circle r="22" fill="${MC.cream}" ${S(2)}/><circle cx="-6" cy="-4" r="6" fill="${MC.yellow}"/>`);
  } else {
    const t = lt - 3.4;
    for (let i = 0; i < 3; i++) { const x = lerp(-80 - i * 20, 180 + i * 240, ease(prog(t, 0, 2.4))); const radha = i === 1; g += fig(radha ? { ...WOMAN, skin: '#f0c28e' } : { ...KRISH, feather: true }, x, FL + 50, 0.3, false, { armF: 8, armB: -6, legSwing: walk(lt, t < 2.4, i), eyeOpen: blink(lt + i) }); }
    g += at(t, 2.6, 480, 120, chip(0, 0, 'राधा और कृष्ण', MC.pink, 28)) + petals(lt, 8, 16);
  }
  return g;
});
// 40. Krishna grows up
const A40 = mk((lt) => {
  let g = bgForest(lt);
  const st = lt < 2.2 ? 0 : lt < 4.4 ? 1 : 2;
  g += fig(NAND, 120, FL + 60, 0.42, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(YASHO, 230, FL + 60, 0.4, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  const sc = [0.16, 0.26, 0.4][st];
  if (st === 0) g += babyC(480, FL - 10, 0.8);
  else g += fig({ ...KRISH, feather: true }, 480, FL + 60, sc, false, { armF: st === 2 ? -40 + sway(lt, 10, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.2, 170, 90, chip(0, 0, 'नंद · यशोदा', MC.green, 22));
  if (lt > 6.0) { g += fade(1 - prog(lt, 7.4, 8.4), fig(KANSA, 780, FL + 60, 0.4, true, { armF: 8, armB: -6, eyeOpen: 1 })); g += glow(780, 260, 120 * prog(lt, 6.4, 7.6), 0.6); }
  return g;
});
// 41. that one night; the child loved in crores of homes
const A41 = mk((lt) => {
  if (lt < 4.3) {
    let g = cellBg(lt) + door(120, 120, 0);
    g += glow(560, FL - 80, 160 + 10 * Math.sin(lt * 3), 0.9) + babyC(560, FL - 40, 0.55, '#2c5e9e');
    g += seated(VASU, 400, FL - 40, 0.4, false, { armF: -100, armB: -100, eyeOpen: 1 }, {}, '#5a4a4a') + seated(DEVA, 740, FL - 40, 0.4, true, { armF: -100, armB: -100, eyeOpen: 1 }, {}, '#5a4a4a');
    return g;
  }
  let g = bgNight(lt) + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#2a1840"/>`;
  g += at(lt, 4.6, 480, 120, `<g transform="translate(0,${-4 * Math.sin(lt * 2)})"><circle r="32" fill="${MC.cream}" ${S(3)}/>${T(0, 14, '?', 42, MC.red, 'Hind')}</g>`);
  for (let i = 0; i < 5; i++) { const t0 = 8.4 + i * 0.45; g += house(100 + i * 190, FL + 10, 0.55, true) + at(lt, t0, 100 + i * 190 + 36, FL - 70, `<circle r="40" fill="url(#glowY)"/>` + babyC(0, 0, 0.35)); }
  g += at(lt, 8.6, 480, 80, heart(0, 0, 1.6, MC.saffron));
  return g;
});
// 42. teaser: Parvati hidden by friends
const A42 = mk((lt) => {
  let g = bgForest(lt);
  g += `<path d="M700,${FL - 40} Q700,200 820,190 Q930,200 930,${FL - 40}Z" fill="#6b4a3a" ${S(5)}/>`;
  const k = ease(prog(lt, 0.4, 5.6));
  const px = lerp(150, 790, k);
  g += fig(WOMAN, px - 80, FL + 50, 0.4, false, { armF: -50, armB: -6, legSwing: walk(lt, lt < 5.6), eyeOpen: blink(lt) }, { skin: '#eab88a' });
  g += fig(PARVV(), px, FL + 50, 0.42, false, { armF: -50, armB: -50, legSwing: walk(lt, lt < 5.6, 2), eyeOpen: blink(lt + 1) });
  g += fig({ ...WOMAN, skin: '#f0c28e' }, px + 80, FL + 50, 0.4, false, { armF: -50, armB: -6, legSwing: walk(lt, lt < 5.6, 4), eyeOpen: blink(lt + 2) });
  if (lt > 5.4) g += `<path d="M730,${FL - 40} L730,300 Q820,230 910,300 L910,${FL - 40}Z" fill="#1b1410" ${S(4)} opacity="${prog(lt, 5.4, 6.2)}"/>`;
  if (lt > 5.9) g += fade(prog(lt, 5.9, 6.6), fig(HIMA, 160, FL + 50, 0.4, false, { armF: 8, armB: -6, eyeOpen: 1 })) + at(lt, 6.8, 160, 130, chip(0, 0, 'पिता', MC.maroon, 22)) + fade(prog(lt, 6.8, 7.4), fig(KRISH, 330, FL + 50, 0.36, false, { armF: 8, armB: -6, eyeOpen: 1 })) + at(lt, 7.2, 330, 130, chip(0, 0, 'विष्णु जी', MC.blue, 22));
  if (lt > 8.4) g += at(lt, 8.4, 245, 280, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/>`);
  g += at(lt, 0.5, 480, 60, chip(0, 0, 'जंगल में सखियाँ', MC.green, 26));
  return g;
});
function PARVV() { return PARV; }
// 43. Parvati chose Shiva; title card
const A43 = mk((lt) => {
  let g = bgForest(lt) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  g += `<g transform="translate(560,${FL + 20})"><path d="M-60,0 Q-60,-90 0,-96 Q60,-90 60,0Z" fill="#cfd6dc" ${S(4)}/><path d="M-50,-50 L50,-50" stroke="${MC.red}" stroke-width="8"/><path d="M-50,-30 q50,16 100,0" fill="none" stroke="#b9bec4" stroke-width="3"/></g>`;
  g += seated(PARV, 300, FL - 20, 0.42, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.leaf);
  g += at(lt, 2.0, 430, 190, heart(0, 0, 1.4, MC.pink)) + glow(560, FL - 120, 100 * prog(lt, 1.5, 3), 0.7);
  if (lt > 4.4) g += fade(prog(lt, 4.4, 5.2), `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".92"/>`) + at(lt, 5.0, 480, 270, T(0, 0, 'हरतालिका तीज', 76, MC.yellow)) + at(lt, 6.0, 480, 190, chip(0, 0, 'अगली कहानी', MC.yellow, 28)) + at(lt, 6.8, 480, 350, chip(0, 0, 'अगले वीडियो में', MC.cream, 26));
  return g;
});
// 44. comment question + Jai Shri Krishna
const A44 = mk((lt) => {
  if (lt < 8.86) {
    let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.5);
    g += fig(MAN, 140, FL + 50, 0.4, false, { armF: lt < 3.4 ? -50 : 8, armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 260, FL + 50, 0.4, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
    g += at(lt, 0.4, 330, 110, bubble(0, 0, 'आपके घर में?', 280, 28));
    g += at(lt, 3.6, 480, 250, `<rect x="-52" y="-70" width="104" height="140" rx="52" fill="${MC.cream}" ${S(4)}/>` + fig(KRISH, 0, 60, 0.18, false, {}) + `<g transform="translate(0,100)">${chip(0, 0, 'झाँकी', MC.red, 22)}</g>`);
    g += at(lt, 4.5, 650, 250, cradle(0, 100, lt, 0.5) + `<g transform="translate(0,130)">${chip(0, 0, 'झूला', MC.blue, 22)}</g>`);
    g += at(lt, 5.5, 820, 240, pot(0, 0, 1.1) + `<g transform="translate(0,100)">${chip(0, 0, 'दही हांडी', MC.saffron, 22)}</g>`);
    g += at(lt, 6.7, 480, 440, `<rect x="-130" y="-30" width="260" height="56" rx="28" fill="${MC.red}" ${S(4)}/>` + T(0, 10, 'कमेंट करें', 30, MC.cream, 'Hind'));
    return g;
  }
  const t = lt - 8.86;
  let g = bgPlain('#f7e2b0') + glow(480, 230, 280, 0.7);
  g += fig(KRISH, 480, FL + 40, 0.58, false, { armF: -60 + sway(lt, 5, 3), armB: -6, eyeOpen: blink(lt) }) + at(t, 0.3, 480, 70, T(0, 0, 'जय श्री कृष्ण', 56, MC.red)) + petals(lt, 7, 30);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 6.19, A1], [6.19, 18.74, A2], [18.74, 29.65, A3], [29.65, 34.67, A4], [34.67, 40.65, A5], [40.65, 51.31, A6], [51.31, 58.85, A7], [58.85, 67.7, A8],
  [67.7, 74.89, A9], [74.89, 83.72, A10], [83.72, 89.67, A11], [89.67, 99.99, A12], [99.99, 108.26, A13], [108.26, 114.47, A14], [114.47, 125.25, A15], [125.25, 135.94, A16],
  [135.94, 142.12, A17], [142.12, 155.19, A18], [155.19, 167.39, A19], [167.39, 173.37, A20], [173.37, 184.66, A21], [184.66, 191.67, A22], [191.67, 204.53, A23], [204.53, 212.6, A24],
  [212.6, 220.14, A25], [220.14, 231.0, A26], [231.0, 240.37, A27], [240.37, 252.01, A28], [252.01, 265.37, A29], [265.37, 270.73, A30], [270.73, 277.46, A31], [277.46, 285.57, A32],
  [285.57, 294.01, A33], [294.01, 302.92, A34], [302.92, 313.51, A35], [313.51, 324.83, A36], [324.83, 331.26, A37], [331.26, 342.38, A38], [342.38, 350.13, A39], [350.13, 358.88, A40],
  [358.88, 370.69, A41], [370.69, 380.54, A42], [380.54, 389.71, A43], [389.71, 401.8, A44],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
