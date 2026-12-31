// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, bowShape, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, scroll, moon, temple, chariot, horse, chip, pop, xdefs, rnd, blink, sway,
  KRISH, MUNI, QUEEN, MAN, WOMAN, gandiva, frame, bgCourt, bgForest, bgNight, bgPlain, bgWater, diya, bubble, army,
} from './mb3';
import { RAM, SITA, LAX, VISH, KING2, KING3 } from './mb2';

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
const P0 = { armF: 8, armB: -6 };
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };

// ---- cast ----
const NARAK = { skin: '#5a3a7a', crown: 'king', beard: true, dhoti: '#3a1a3a', uttariya: INK };
const BHUMI = { female: true, skin: '#6fae6a' };
const SATYA = { female: true, skin: '#eab88a' };
const ADITI = { female: true, skin: '#e8b080' };
const INDRA = { skin: '#e6b07c', crown: 'king', dhoti: MC.blue, uttariya: MC.yellow };
const YAMA = { skin: '#3a5a4a', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: INK };
const KALI = { female: true, skin: '#2a3a8a' };
const BOY = { skin: '#8a5a9a', dhoti: '#3a1a3a', uttariya: MC.red };
const LAKSH = { female: true, skin: '#f0c28e' };

// ---- props ----
const chakra = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><circle r="46" fill="${MC.yellow}" ${S(4)}/><circle r="28" fill="none" ${S(3)}/>` + Array.from({ length: 12 }, (_, i) => `<path d="M0,-46 L7,-62 L-7,-62Z" fill="${MC.saffron}" ${S(2)} transform="rotate(${i * 30})"/>`).join('') + `<circle r="9" fill="${MC.red}" ${S(2)}/></g>`;
const gada = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><line x1="0" y1="50" x2="0" y2="-30" ${S(12)}/><line x1="0" y1="50" x2="0" y2="-30" stroke="${MC.yellow}" stroke-width="7"/><circle cy="-52" r="28" fill="${MC.yellow}" ${S(4)}/><circle cy="-52" r="10" fill="${MC.red}" ${S(2)}/></g>`;
const arrow = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><line x1="-60" y1="0" x2="50" y2="0" ${S(5)}/><path d="M50,-9 L72,0 L50,9Z" fill="${INK}"/><path d="M-60,0 l-14,-10 M-60,0 l-14,10 M-48,0 l-14,-10 M-48,0 l-14,10" stroke="${MC.red}" stroke-width="4"/></g>`;
const garuda = (x: number, y: number, s: number, t: number, flip = false) => {
  const fl = 22 * Math.sin(t * 6);
  const wing = (k: number) => `<g transform="rotate(${k * fl} 0 -20)"><path d="M0,-20 C40,-120 130,-150 190,-110 C150,-100 120,-70 110,-40 C100,-70 60,-50 0,-20Z" fill="${MC.saffron}" ${S(4)}/><path d="M60,-60 Q110,-100 160,-104 M50,-44 Q100,-72 130,-70" fill="none" ${S(2)}/></g>`;
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><g transform="scale(-1,1)">${wing(1)}</g>${wing(1)}<ellipse cx="0" cy="0" rx="86" ry="38" fill="${MC.red}" ${S(5)}/><path d="M-84,0 C-130,10 -150,40 -170,30 C-150,10 -140,-10 -84,-10Z" fill="${MC.yellow}" ${S(4)}/><path d="M70,-14 C100,-60 130,-50 126,-22 L160,-14 L126,-2 C110,16 80,10 70,-14Z" fill="${MC.yellow}" ${S(4)}/><circle cx="116" cy="-34" r="5" fill="${INK}"/></g>`;
};
const fortress = (lt: number, ring = true) => {
  let g = `<path d="M0,300 L140,200 L300,290 L470,170 L650,280 L800,190 L960,290 L960,${FL} L0,${FL}Z" fill="#6a4a5a" ${S(4)}/>`;
  g += `<rect x="360" y="230" width="240" height="${FL - 230}" fill="#8a4a3a" ${S(5)}/>`;
  for (let i = 0; i < 6; i++) g += `<rect x="${362 + i * 40}" y="214" width="26" height="22" fill="#8a4a3a" ${S(3)}/>`;
  g += `<path d="M450,${FL} L450,300 Q480,262 510,300 L510,${FL}Z" fill="${INK}"/><path d="M360,230 L480,150 L600,230Z" fill="${MC.maroon}" ${S(4)}/>`;
  if (ring) {
    g += fire(210, FL + 4, 0.55, lt) + fire(270, FL + 6, 0.45, lt + 1) + fire(750, FL + 4, 0.55, lt + 2);
    g += `<path d="M640,${FL + 20} q25,-16 50,0 t50,0 t50,0 t50,0 t50,0" fill="none" stroke="${MC.blue}" stroke-width="8"/><path d="M640,${FL + 38} q25,-16 50,0 t50,0 t50,0 t50,0 t50,0" fill="none" stroke="#9cc3ea" stroke-width="6"/>`;
    for (let i = 0; i < 5; i++) g += `<path d="M${40 + i * 30},${FL + 30} l12,-46 l12,46Z" fill="#cfd6dc" ${S(3)}/>`;
  }
  return g;
};
const mura = (x: number, y: number, s: number, lt: number) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-50" y="-150" width="100" height="150" rx="30" fill="#8a2a2a" ${S(5)}/><rect x="-42" y="-100" width="84" height="22" fill="url(#tri)"/>`;
  for (let i = 0; i < 5; i++) { const a = -80 + i * 40; const hx = 90 * Math.sin(a * Math.PI / 180), hy = -190 - 60 * Math.cos(a * Math.PI / 180) + 20 + 3 * Math.sin(lt * 5 + i);
    g += `<line x1="0" y1="-140" x2="${hx}" y2="${hy}" ${S(10)}/><circle cx="${hx}" cy="${hy}" r="30" fill="#b03a3a" ${S(4)}/><path d="M${hx - 22},${hy - 22} l-8,-24 l18,12 M${hx + 22},${hy - 22} l8,-24 l-18,12" fill="${MC.cream}" ${S(3)}/><circle cx="${hx - 10}" cy="${hy - 4}" r="4" fill="${MC.yellow}"/><circle cx="${hx + 10}" cy="${hy - 4}" r="4" fill="${MC.yellow}"/><path d="M${hx - 12},${hy + 12} l6,10 l6,-10 l6,10 l6,-10" fill="none" stroke="${MC.cream}" stroke-width="4"/>`; }
  g += `<path d="M-50,-110 L-100,-60 M50,-110 L100,-60" ${S(10)}/><rect x="-40" y="0" width="30" height="50" fill="#8a2a2a" ${S(4)}/><rect x="10" y="0" width="30" height="50" fill="#8a2a2a" ${S(4)}/></g>`;
  return g;
};
const bars = (x0: number, x1: number, y0: number, y1: number) => { let g = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="#2b170a" opacity=".55"/>`; for (let x = x0; x <= x1; x += 26) g += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" stroke="#5a5a62" stroke-width="7"/>`; return g + `<rect x="${x0 - 6}" y="${y0 - 8}" width="${x1 - x0 + 12}" height="14" fill="#5a5a62" ${S(3)}/><rect x="${x0 - 6}" y="${y1 - 6}" width="${x1 - x0 + 12}" height="14" fill="#5a5a62" ${S(3)}/>`; };
const boar = (x: number, y: number, s: number, lt: number) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="-70" rx="90" ry="48" fill="${MC.ramblue || '#3a6fb0'}" ${S(5)}/>` + [-50, -20, 30, 58].map((lx, i) => `<rect x="${lx - 9}" y="-40" width="18" height="${44 + 4 * Math.sin(lt * 5 + i)}" fill="#3a6fb0" ${S(3)}/>`).join('') + `<path d="M70,-96 C110,-110 140,-90 150,-66 L176,-60 L150,-46 C120,-34 86,-44 70,-60Z" fill="#3a6fb0" ${S(4)}/><path d="M150,-52 Q176,-70 168,-92" fill="none" stroke="${MC.cream}" stroke-width="9" stroke-linecap="round"/><circle cx="116" cy="-86" r="5" fill="${INK}"/><path d="M96,-110 l14,-26 l14,26Z" fill="#3a6fb0" ${S(3)}/></g>`;
const earth = (x: number, y: number, r: number) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="${MC.leaf || '#6fae6a'}" ${S(5)}/><path d="M${-r * 0.5},${-r * 0.3} q${r * 0.3},${-r * 0.3} ${r * 0.5},0 t${r * 0.4},${r * 0.2} M${-r * 0.4},${r * 0.3} q${r * 0.4},${r * 0.2} ${r * 0.8},0" fill="none" stroke="${MC.blue}" stroke-width="7"/></g>`;
const earrings = (x: number, y: number, s = 1, lt = 0) => `<g transform="translate(${x},${y}) scale(${s})">${glow(0, 0, 90 + 6 * Math.sin(lt * 5), 0.8)}` + [-34, 34].map((dx) => `<circle cx="${dx}" cy="0" r="22" fill="${MC.yellow}" ${S(4)}/><circle cx="${dx}" cy="0" r="9" fill="${MC.red}" ${S(2)}/><path d="M${dx},-22 v-14" ${S(4)}/>`).join('') + `</g>`;
const bucket = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,-60 L-30,0 L30,0 L40,-60Z" fill="#b3541e" ${S(4)}/><ellipse cy="-60" rx="40" ry="10" fill="${MC.blue}" ${S(3)}/><path d="M-40,-60 Q0,-120 40,-60" fill="none" ${S(3)}/></g>`;
const sweets = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="70" ry="14" cy="6" fill="${MC.maroon}" ${S(4)}/>` + [-40, -14, 14, 40].map((dx, i) => `<circle cx="${dx}" cy="-12" r="16" fill="${i % 2 ? MC.saffron : MC.yellow}" ${S(3)}/>`).join('') + `</g>`;
const effigy = (x: number, y: number, s: number, lt: number, burn: number) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-40" y="-190" width="80" height="190" rx="14" fill="#7a3a8a" ${S(5)}/><circle cy="-240" r="46" fill="#5a3a7a" ${S(5)}/><path d="M-34,-270 l-12,-42 l30,22 M34,-270 l12,-42 l-30,22" fill="${MC.cream}" ${S(4)}/><circle cx="-16" cy="-244" r="6" fill="${MC.yellow}"/><circle cx="16" cy="-244" r="6" fill="${MC.yellow}"/><path d="M-20,-220 h40" ${S(4)}/><path d="M-40,-150 L-90,-100 M40,-150 L90,-100" ${S(10)}/>${burn > 0 ? fire(0, 0, 1.3 * burn, lt) + fire(-50, 0, 0.8 * burn, lt + 1) + fire(50, 0, 0.8 * burn, lt + 2) : ''}</g>`;
const stars = (lt: number) => bgNight(lt);
const door = (x: number, y: number, open: number) => `<g transform="translate(${x},${y})"><rect x="-70" y="-190" width="140" height="190" fill="${MC.yellow}" opacity="${open * 0.9}"/><rect x="-70" y="-190" width="140" height="190" fill="none" ${S(5)}/><path d="M-70,0 L${-70 + 70 * (1 - open) * 0.0 - 70 * open * 0.9},0" stroke="none"/><rect x="${-70 - 62 * open}" y="-190" width="${70 * (1 - open * 0.5)}" height="190" fill="#7a3310" ${S(4)} transform="skewY(${-6 * open})"/><rect x="${70 - 70 * (1 - open * 0.5) + 62 * open}" y="-190" width="${70 * (1 - open * 0.5)}" height="190" fill="#7a3310" ${S(4)} transform="skewY(${6 * open})"/></g>`;
const dayChip = (x: number, y: number, n: string, on: boolean, lt: number) => `<g transform="translate(${x},${y})">${on ? glow(0, -20, 90, 0.9) : ''}${diya(0, 30, on ? 1.5 : 1, lt)}<circle cy="86" r="22" fill="${on ? MC.red : MC.cream}" ${S(3)}/>${T(0, 96, n, 28, on ? MC.cream : INK, 'Hind')}</g>`;

// ---------------- scenes ----------------
// S1 Garuda flying at night with Krishna & Satyabhama
const S1 = mk((lt) => {
  let g = bgNight(lt) + moon(820, 100, 40, 0.4);
  const x = lerp(1100, 470, ease(prog(lt, 0, 4.4))), y = 230 + 8 * Math.sin(lt * 3);
  g += cloud(200, 330, 0.9, '#5a4a7a') + cloud(760, 360, 1.1, '#5a4a7a');
  g += garuda(x, y, 1.1, lt, true);
  g += fig(KRISH, x - 10, y - 20, 0.26, false, { ...P0, armF: -20 }) + fig(SATYA, x - 70, y - 20, 0.24, false, P0);
  g += `<path d="M0,${FL + 40} L120,370 L260,${FL + 10} L400,360 L560,${FL + 20} L720,350 L960,${FL + 10} L960,${H} L0,${H}Z" fill="#2a1a2e"/>`;
  return g;
});
// S2 fortress & demon king laughing
const S2 = mk((lt) => {
  let g = bgNight(lt) + fortress(lt, lt > 4.5);
  g += fig(NARAK, 480, 236, 0.3, false, { armF: -100 + sway(lt, 14, 7), armB: -100 + sway(lt, 14, 7, ), headTilt: 8 * Math.sin(lt * 7), eyeOpen: blink(lt) });
  if (lt > 5.2) g += at(lt, 5.2, 740, 120, T(0, 0, 'हा! हा! हा!', 44, MC.yellow));
  return g;
}, 0.05);
// S3 prisoners & title
const S3 = mk((lt) => {
  let g = bgPlain('#3a2a4a', '#2b170a') + bars(80, 880, 90, FL + 20);
  for (let i = 0; i < 9; i++) g += fig(i % 2 ? QUEEN : WOMAN, 130 + i * 90, FL + 40, 0.26, false, { armF: 8, armB: -6, headTilt: 6 * Math.sin(lt + i), eyeOpen: blink(lt + i * 0.3) }, i % 3 === 0 ? { skin: '#eab88a' } : {});
  g += bars(80, 880, 90, FL + 20).replace(/opacity="\.55"/, 'opacity="0"');
  g += at(lt, 0.4, 480, 60, chip(0, 0, '१६,००० से ज़्यादा बंदिनियाँ', MC.maroon, 24));
  if (lt > 8.0) g += fade(prog(lt, 8, 8.6), `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".6"/>`) + at(lt, 8.3, 480, 280, T(0, 0, 'नरक चतुर्दशी', 78, MC.yellow)) + glow(480, 270, 220, 0.4 * prog(lt, 8, 9));
  return g;
});
// S4 five days of Diwali — second day
const S4 = mk((lt) => {
  let g = bgNight(lt);
  const ds = [['१', 'धनतेरस'], ['२', 'नरक चतुर्दशी'], ['३', 'दिवाली'], ['४', 'गोवर्धन'], ['५', 'भाई दूज']];
  ds.forEach(([n, nm], i) => { const on = i === 1 && lt > 4.2; g += at(lt, 0.6 + i * 0.25, 120 + i * 180, 190, dayChip(0, 0, n, on, lt)); });
  g += at(lt, 4.2, 300, 360, chip(0, 0, 'दूसरा दिन', MC.red, 28)) + at(lt, 5.5, 480, 430, chip(0, 0, 'छोटी दिवाली', MC.saffron, 30));
  if (lt > 9.0) g += at(lt, 9.0, 480, 480, chip(0, 0, 'कार्तिक · कृष्ण पक्ष · चतुर्दशी', MC.blue, 22));
  return g;
});
// S5 calendar
const S5 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + sunFace(130, 120, 42);
  g += `<g transform="translate(300,70)"><rect width="360" height="330" rx="18" fill="${MC.cream}" ${S(5)}/><rect width="360" height="80" rx="18" fill="${MC.red}" ${S(5)}/>${T(180, 56, 'अक्टूबर २०२७', 38, MC.cream, 'Hind')}${T(180, 220, '२८', 130, MC.maroon)}${T(180, 290, 'गुरुवार', 40, INK, 'Hind')}</g>`;
  g += at(lt, 3.4, 300, 440, chip(0, 0, 'नरक चतुर्दशी', MC.red, 26)) + at(lt, 6.2, 700, 440, chip(0, 0, 'दिवाली · २९ अक्टूबर', MC.saffron, 26));
  g += at(lt, 8.5, 780, 200, `<circle r="60" fill="${MC.cream}" ${S(4)}/>${T(0, 18, '?', 70, MC.red)}`) + at(lt, 8.7, 780, 300, chip(0, 0, 'तिथि थोड़ी अलग', MC.blue, 20));
  return g;
});
// S6 where does the 'narak' name come from
const S6 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 260, 0.5);
  g += at(lt, 0.4, 250, 260, T(0, 0, 'नरक ?', 110, MC.maroon));
  g += fig(KRISH, 700, FL + 40, 0.5, true, { armF: lt > 3.4 ? -70 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 3.0, 330, 380, bubble(0, 0, 'कहानी शुरू से…', 270, 28));
  return g;
});
// S7 Bhumi devi and Vishnu
const S7 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + sunFace(480, 110, 40);
  g += glow(250, 250, 170, 0.5) + fig(BHUMI, 250, FL + 40, 0.5, false, { armF: lt > 2 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  g += earth(250, 108, 32 + 2 * Math.sin(lt * 2));
  g += at(lt, 0.6, 250, 50, chip(0, 0, 'भूमि देवी', MC.green, 22));
  const vx = lerp(1050, 680, ease(prog(lt, 7.4, 9.5)));
  g += fig({ ...VISH, skin: '#2c5e9e', dhoti: MC.yellow, uttariya: MC.red }, vx, FL + 40, 0.5, true, { armF: -50, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 8.8, 690, 60, chip(0, 0, 'विष्णु', MC.blue, 22));
  if (lt > 3.4 && lt < 7.4) { g += at(lt, 3.4, 500, 250, `<circle r="68" fill="${MC.cream}" ${S(4)}/>` + fig({ ...BOY, skin: '#6a4a8a' }, 0, 90, 0.25, false, P0)); g += at(lt, 3.6, 500, 150, chip(0, 0, 'बेटा', MC.red, 22)); }
  return g;
});
// S8 boar lifts earth, Pragjyotishpur
const S8 = mk((lt) => {
  let g = bgWater(lt);
  const up = ease(prog(lt, 0.5, 5));
  g += earth(500, lerp(430, 150, up), 70);
  g += boar(480, lerp(470, 330, up), 1.0, lt);
  if (lt > 5) g += glow(500, 150, 160, 0.5);
  g += at(lt, 5.4, 330, 70, chip(0, 0, 'भौमासुर = भूमि का पुत्र', MC.green, 22));
  return g;
});
const S8b = mk((lt) => {
  let g = bgForest(lt);
  g += `<path d="M0,${FL - 40} L130,260 L270,${FL - 40}Z M650,${FL - 40} L800,230 L960,${FL - 40}Z" fill="#6a4a5a" ${S(4)}/>` + palace(480, FL - 30, 0.8).replace(/<g transform="translate\(([^)]*)\) scale\(([^)]*)\)"/, '<g transform="translate($1) scale($2)"');
  g += at(lt, 0.4, 250, 60, chip(0, 0, 'प्राग्ज्योतिषपुर · आज का असम', MC.red, 24));
  g += fig({ ...NARAK, skin: '#8a5a9a' }, 150, FL + 50, 0.36, false, { armF: lt > 3 ? -60 : 8, armB: -6, eyeOpen: blink(lt) }) + at(lt, 1.8, 150, 150, chip(0, 0, 'राजा', MC.maroon, 22));
  return g;
});
// S9 boy grows into dark king
const S9 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  const k = ease(prog(lt, 1.0, 3.2)), sc = lerp(0.26, 0.5, k);
  const col = (a: string, b: string) => b;
  g += fig(lt < 2.6 ? BOY : NARAK, 300, FL + 40, sc, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 300, 60, chip(0, 0, 'बचपन में बुरा नहीं', MC.green, 22));
  if (lt > 3.4) { g += fade(prog(lt, 3.4, 4.6), `<rect width="${W}" height="${H}" fill="#2a1a2e" opacity=".5"/>`); }
  const ux = lerp(1100, 700, ease(prog(lt, 3.4, 5.2)));
  g += fig({ skin: '#7a3a3a', crown: 'king', beard: true, dhoti: INK, uttariya: MC.maroon }, ux, FL + 40, 0.48, true, { armF: -40, armB: -6, legSwing: walk(lt, lt < 5.2) });
  g += at(lt, 4.4, 700, 90, chip(0, 0, 'असुरों की संगत', MC.maroon, 22));
  if (lt > 6.5) g += at(lt, 6.5, 300, 180, glow(0, 0, 60, 0.7) + `<path d="M-6,-40 L-30,0 L-4,0 L-14,40 L28,-6 L2,-6 L12,-40Z" fill="${MC.yellow}" ${S(3)}/>`) + at(lt, 7.0, 300, 110, chip(0, 0, 'वरदान का घमंड', MC.red, 22));
  return g;
});
// S10 boon: only by mother
const S10 = mk((lt) => {
  let g = bgPlain('#e8d6f0', '#c9a25e') + glow(480, 200, 240, 0.4);
  g += fig(NARAK, 230, FL + 40, 0.5, false, { armF: lt > 5 ? -100 + sway(lt, 12, 6) : 8, armB: lt > 5 ? -100 : -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'मृत्यु सिर्फ़ माँ के हाथों', MC.red, 26));
  g += at(lt, 1.6, 700, 250, fig(BHUMI, 0, 170, 0.4, true, P0) + earth(0, -60, 28));
  if (lt > 4.5) g += at(lt, 4.5, 330, 135, bubble(0, 0, 'कौन माँ मारेगी?', 280, 26, INK));
  if (lt > 8.0) g += at(lt, 8.0, 560, 130, `<circle r="52" fill="${MC.cream}" stroke="${MC.red}" stroke-width="7"/><path d="M-26,-26 L26,26 M26,-26 L-26,26" stroke="${MC.red}" stroke-width="7"/>`) + at(lt, 8.4, 480, 480, T(0, 0, 'घमंड बढ़ता गया…', 40, MC.maroon));
  return g;
});
// S11 earrings, maidens, Aditi
const S11 = mk((lt) => {
  let g = bgPlain('#2a1a3a', '#2b170a');
  const gx = lerp(420, 620, ease(prog(lt, 0.5, 2.4)));
  g += fig(ADITI, 170, FL + 40, 0.46, false, { armF: lt > 0.6 ? -90 : 8, armB: -6, headTilt: -8, eyeOpen: 0.5 });
  g += at(lt, 0.3, 170, 100, chip(0, 0, 'माता अदिति', MC.saffron, 22));
  g += fig(NARAK, 400, FL + 40, 0.5, true, { armF: lt < 2.5 ? -90 : 8, armB: -6, eyeOpen: blink(lt) });
  g += lt < 2.6 ? earrings(lerp(200, 330, ease(prog(lt, 1.2, 2.6))), 250, 0.8, lt) : earrings(lerp(330, 480, ease(prog(lt, 2.6, 3.4))), 250 - 20 * Math.sin(Math.PI * prog(lt, 2.6, 3.4)), 0.8, lt);
  if (lt > 4.0) { g += at(lt, 4.0, 760, 140, `<g transform="scale(.7)"><path d="M-70,0 Q0,-90 70,0Z" fill="${MC.cream}" ${S(4)}/><line x1="0" y1="-60" x2="0" y2="-110" ${S(5)}/></g>`) + at(lt, 4.3, 760, 60, chip(0, 0, 'इंद्र का छत्र', MC.blue, 20)); }
  if (lt > 6.3) { g += fade(prog(lt, 6.3, 7), bars(600, 900, 190, FL + 20)); for (let i = 0; i < 4; i++) g += fade(prog(lt, 6.4 + i * 0.2, 7), fig(i % 2 ? QUEEN : WOMAN, 650 + i * 70, FL + 40, 0.22, false, { armF: 8, armB: -6, headTilt: 6 })); }
  if (lt > 10.8) g += at(lt, 10.8, 480, 500, chip(0, 0, '१६,१००  (कहीं १६,०००)', MC.maroon, 24));
  return g;
});
// S12 Indra at Dwarka
const S12 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e') + palace(800, FL - 20, 0.45) + at(lt, 0.2, 800, 60, chip(0, 0, 'द्वारका', MC.blue, 22));
  const ix = lerp(-60, 230, ease(prog(lt, 0, 3.0)));
  g += fig(INDRA, ix, FL + 40, 0.46, false, { armF: lt > 3.2 ? -110 : 8, armB: lt > 3.2 ? -110 : -6, legSwing: walk(lt, lt < 3.0), eyeOpen: blink(lt) });
  g += at(lt, 0.8, 200, 90, chip(0, 0, 'इंद्र', MC.blue, 22));
  g += fig(KRISH, 520, FL + 40, 0.5, true, { armF: lt > 5.0 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 5.0) g += at(lt, 5.0, 480, 90, bubble(0, 0, 'मैं चलूँगा', 220, 28));
  if (lt > 7.8) g += fig(SATYA, 660, FL + 40, 0.46, true, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + at(lt, 7.9, 760, 190, bubble(0, 0, 'मैं भी!', 170, 28, MC.maroon));
  return g;
});
// S13 flying to the fort
const S13 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(160, 110, 46) + cloud(300, 120, 1, '#fff') + cloud(700, 170, 0.9, '#fff');
  const x = lerp(-150, 330, ease(prog(lt, 0, 4.4)));
  g += `<g transform="translate(0,0)">${fortress(lt, lt > 5.2).replace(/<rect x="360"/, '<rect x="360"')}</g>`;
  g += garuda(x, 170 + 8 * Math.sin(lt * 3), 0.8, lt) + fig(KRISH, x + 10, 150, 0.2, false, P0) + fig(SATYA, x - 40, 150, 0.19, false, P0);
  if (lt > 5.2) g += at(lt, 5.4, 480, 480, chip(0, 0, 'पहाड़ · आग · पानी · फंदे', MC.red, 24));
  return g;
}, 0.04);
// S14 gada, arrows, chakra break defenses
const S14 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + `<rect y="${FL - 40}" width="${W}" height="${H}" fill="#5a2a1a"/>`;
  g += fig(KRISH, 150, FL + 50, 0.52, false, { armF: lt < 1.9 ? -60 : -20, armB: -6, eyeOpen: blink(lt) });
  const stage = lt < 1.9 ? 0 : lt < 4.0 ? 1 : 2;
  if (lt < 2.0) { g += `<path d="M520,${FL - 40} L640,230 L760,${FL - 40}Z" fill="#6a4a5a" ${S(4)}/>`; const k = ease(prog(lt, 0.4, 1.6)); g += gada(lerp(260, 560, k), lerp(330, 300, k), 1.2, 60 + k * 120); if (lt > 1.6) g += `<path d="M520,${FL - 40} L580,300 L560,${FL - 40}Z" fill="${MC.cream}" opacity="${1 - prog(lt, 1.6, 2.0)}"/>` + `<circle cx="600" cy="${FL - 60}" r="${20 + 140 * prog(lt, 1.6, 2.0)}" fill="none" stroke="${MC.cream}" stroke-width="5" opacity="${1 - prog(lt, 1.6, 2.0)}"/>`; }
  else if (lt < 4.1) { g += fire(620, FL, 1.0 * (1 - 0.9 * prog(lt, 3.0, 4.0)), lt); g += arrow(lerp(220, 560, ease(prog(lt, 2.3, 3.2))), 330, 1, 0); g += at(lt, 3.4, 640, 200, `<path d="M0,0 q-20,-30 0,-60 q20,30 0,60" fill="${MC.blue}" ${S(3)}/>`); }
  else { for (let i = 0; i < 4; i++) g += `<path d="M${520 + i * 70},${FL + 30} l14,-60 l14,60Z" fill="#cfd6dc" ${S(3)} opacity="${1 - 0.8 * prog(lt, 5.2 + i * 0.1, 6.0)}"/>`; g += chakra(lerp(240, 700, ease(prog(lt, 4.3, 5.5))), 340, 0.8, lt * 400); if (lt > 5.6) g += at(lt, 5.6, 700, 250, `<path d="M-20,0 l40,0" stroke="${MC.cream}" stroke-width="5"/>`); }
  g += at(lt, 0.2, 480, 60, chip(0, 0, stage === 0 ? 'गदा → पहाड़' : stage === 1 ? 'तीर → आग' : 'चक्र → फंदे', MC.red, 28));
  return g;
});
// S15 Mura
const S15 = mk((lt) => {
  let g = bgNight(lt) + `<rect y="${FL - 40}" width="${W}" height="${H}" fill="#3a1a24"/>` + palace(90, FL - 30, 0.5);
  const mx = lerp(1100, 660, ease(prog(lt, 0.2, 2.2)));
  const dead = lt > 7.6;
  if (!dead) g += mura(mx, FL + 30, 0.9, lt); else g += fade(1 - prog(lt, 7.6, 8.8), mura(mx, FL + 30 + 40 * prog(lt, 7.6, 8.8), 0.9, lt));
  g += at(lt, 1.0, 660, 70, chip(0, 0, 'पाँच सिरों वाला मुर', MC.maroon, 24));
  g += fig(KRISH, 300, FL + 50, 0.5, false, { armF: lt > 5.3 ? -90 : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 7.0) { const k = ease(prog(lt, 7.0, 8.2)); g += chakra(lerp(260, 640, k), 330 - 30 * Math.sin(Math.PI * k), 0.8, lt * 500); }
  if (lt > 10.4) g += at(lt, 10.4, 480, 150, T(0, 0, 'मुरारी', 90, MC.yellow)) + glow(480, 120, 170, 0.5);
  return g;
});
// S16 army defeated, Narakasura comes out
const S16 = mk((lt) => {
  let g = bgPlain('#f4c28a', '#5a2a1a') + `<rect y="${FL - 40}" width="${W}" height="${H}" fill="#5a2a1a"/>`;
  g += `<g transform="translate(0,${110 * ease(prog(lt, 1, 3.5))})" opacity="${1 - prog(lt, 1, 3.5)}">${army(1, lt, FL - 40, 7, '#2b120a')}</g>`;
  g += fig(KRISH, 220, FL + 50, 0.5, false, { armF: -30, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'सेना और सेनापति हारे', MC.red, 24));
  const nx = lerp(1080, 620, ease(prog(lt, 4.6, 6.0)));
  g += fig(NARAK, nx, FL + 50, 0.58, true, { armF: -60 + sway(lt, 10, 6), armB: -6, legSwing: walk(lt, lt < 6, 2), eyeOpen: blink(lt) });
  if (lt > 7.0) { g += at(lt, 7.0, 420, 250, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/>`) + glow(420, 250, 70, 0.7); g += at(lt, 7.0, 420, 150, chip(0, 0, 'भयंकर युद्ध', MC.maroon, 28)); }
  return g;
});
// S17 Krishna faints, Satyabhama draws bow
const S17 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#stormg)"/><rect y="${FL - 40}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  const fall = ease(prog(lt, 0.5, 2.2));
  g += `<g transform="translate(250,${FL + 20}) rotate(${-80 * fall}) translate(-250,${-(FL + 20)})">${fig(KRISH, 250, FL + 20, 0.5, false, { armF: 8, armB: -6, eyeOpen: lerp(1, 0.1, fall) })}</g>`;
  if (lt > 1.4) g += at(lt, 1.4, 250, 140, `<g>${[0, 1, 2].map((i) => `<path d="M${-30 + i * 30},${-10 + 6 * Math.sin(lt * 6 + i)} l8,-14 l8,14 l-8,6Z" fill="${MC.yellow}" ${S(2)}/>`).join('')}</g>`);
  g += fig(NARAK, 740, FL + 40, 0.56, true, { armF: -70 + sway(lt, 8, 5), armB: -6, eyeOpen: blink(lt) });
  const bowUp = ease(prog(lt, 5.0, 6.4));
  g += fig(SATYA, 430, FL + 40, 0.48, false, { armF: lerp(8, -85, bowUp), armB: lerp(-6, -85, bowUp), eyeOpen: blink(lt) }, bowUp > 0.3 ? { handItem: gandiva } : {});
  if (lt > 7.0) { const k = ease(prog(lt, 7.0, 8.4)); g += arrow(lerp(500, 700, k), 250 + 20 * k, 0.9, 5) + glow(lerp(500, 700, k), 250, 40, 0.7); }
  if (lt > 8.4) g += at(lt, 8.5, 740, 150, `<circle r="80" fill="url(#glowY)"/>` + T(0, 14, '✦', 60, MC.cream));
  g += at(lt, 4.4, 430, 90, chip(0, 0, 'सत्यभामा', MC.red, 24));
  return g;
}, 0.04);
// S18 why? Bhumi's amsha, boon fulfilled
const S18 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 230, 250, 0.5);
  g += at(lt, 0.2, 700, 110, T(0, 0, 'क्यों ?', 80, MC.maroon));
  g += fig(SATYA, 330, FL + 40, 0.5, false, { armF: lt > 2 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 1.5) { const k = prog(lt, 1.5, 3.2); g += glow(330, 250, 130 * k, 0.6) + earth(330, 108, 30 * k); }
  g += at(lt, 3.6, 330, 48, chip(0, 0, 'भूमि देवी का अंश (मान्यता)', MC.green, 20));
  g += at(lt, 5.6, 700, 300, `<circle r="110" fill="${MC.cream}" ${S(5)}/><path d="M-50,0 L-14,40 L52,-36" fill="none" stroke="${MC.green}" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>`) + at(lt, 6.0, 700, 450, chip(0, 0, 'वरदान सच हुआ', MC.red, 26));
  return g;
});
// S19 Narakasura repents, prays, lamps
const S19 = mk((lt) => {
  let g = bgNight(lt) + `<rect y="${FL - 40}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  g += fig(NARAK, 300, FL + 50, 0.52, false, { armF: lt > 2 ? -110 : 8, armB: lt > 2 ? -110 : -6, headTilt: 16, eyeOpen: 0.3 });
  g += fig(KRISH, 600, FL + 50, 0.52, true, { armF: -50, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 3.8, 300, 90, bubble(0, 0, 'ख़ुशी का दिन बने', 290, 26, INK));
  for (let i = 0; i < 7; i++) if (lt > 6.5 + i * 0.25) g += at(lt, 6.5 + i * 0.25, 60 + i * 140, FL + 85, diya(0, 0, 0.8, lt + i));
  g += at(lt, 10.5, 480, 500, chip(0, 0, 'घर-घर दीप', MC.saffron, 26));
  return g;
}, 0.04);
// S20 version 1: Bhagavata - chakra
const S20 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + scroll(480, 40, 440, 380, 'भागवत पुराण', []);
  g += chakra(480, 230, 1.0, lt * 40);
  g += fig(KRISH, 220, FL + 50, 0.46, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }) + fig(SATYA, 740, FL + 50, 0.42, true, P0);
  g += at(lt, 2.2, 480, 360, chip(0, 0, 'चक्र से सिर काटा', MC.red, 24)) + at(lt, 8.0, 740, 160, chip(0, 0, 'तीर का ज़िक्र नहीं', MC.blue, 20));
  return g;
});
// S21 version 2: Satyabhama - arrow
const S21 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + scroll(480, 40, 440, 380, 'अन्य पुराण · लोक कथा', []);
  g += arrow(480, 230, 1.3, -10) + glow(480, 230, 80, 0.4);
  g += fig(SATYA, 860, FL + 50, 0.46, true, { armF: -85, armB: -85 }, { handItem: gandiva }) + fig(KRISH, 100, FL + 50, 0.42, false, { armF: 8, armB: -6, headTilt: 12 });
  g += at(lt, 2.2, 480, 365, chip(0, 0, 'सत्यभामा ने मारा', MC.red, 24)) + at(lt, 6.2, 480, 470, chip(0, 0, 'माँ के हाथों वरदान से जुड़ा', MC.green, 22));
  return g;
});
// S22 South vs North Diwali
const S22 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#f7e2b0"/><rect x="480" y="12" width="480" height="${H - 24}" fill="#e9f0f8"/><line x1="480" y1="12" x2="480" y2="${H - 12}" ${S(5)}/><rect y="${FL}" width="${W}" height="${H}" fill="${MC.saffron}"/>`;
  g += at(lt, 0.4, 240, 50, chip(0, 0, 'दक्षिण भारत', MC.green, 24)) + at(lt, 5.2, 720, 50, chip(0, 0, 'उत्तर भारत', MC.blue, 24));
  g += fig(KRISH, 130, FL + 40, 0.42, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }) + fig(NARAK, 340, FL + 40, 0.36, true, { armF: 8, armB: -6, headTilt: 20, eyeOpen: 0.3 });
  if (lt > 2.2) for (let i = 0; i < 3; i++) g += at(lt, 2.2 + i * 0.25, 160 + i * 70, 120, diya(0, 0, 0.9, lt + i));
  g += at(lt, 3.0, 240, 170, chip(0, 0, 'नरकासुर की हार = दीपावली', MC.maroon, 18));
  g += fig(RAM, 620, FL + 40, 0.4, false, P0) + fig(SITA, 700, FL + 40, 0.38, false, P0) + fig(LAX, 790, FL + 40, 0.38, false, P0);
  g += at(lt, 8.0, 720, 170, chip(0, 0, 'राम का अयोध्या लौटना', MC.red, 18));
  return g;
});
// S23 light wins
const S23 = mk((lt) => {
  const k = ease(prog(lt, 0.6, 4.5));
  let g = bgNight(lt) + `<rect width="${W}" height="${H}" fill="#14102e" opacity="${0.55 * (1 - k)}"/>`;
  g += glow(480, 270, 120 + 340 * k, 0.9 * k + 0.2);
  g += diya(480, 330, 2.4 + 0.4 * k, lt);
  g += `<g transform="translate(480,200)" opacity="${1 - k}"><ellipse rx="200" ry="${60 * (1 - k)}" cy="80" fill="#14102e"/></g>`;
  g += at(lt, 3.4, 480, 470, T(0, 0, 'अँधेरा कितना भी बड़ा, हारता है', 38, MC.yellow));
  return g;
});
// S24 doors open, women come out
const S24 = mk((lt) => {
  let g = bgPlain('#3a2a4a', '#8a5a3a') + palace(480, FL - 20, 0.8);
  const o = ease(prog(lt, 0.4, 2.4));
  g += door(480, FL + 10, o).replace('<g ', '<g ') + glow(480, 300, 120 * o, 0.5);
  g += fig(KRISH, 140, FL + 40, 0.46, false, { armF: -50, armB: -6, eyeOpen: blink(lt) });
  const n = 6;
  for (let i = 0; i < n; i++) { const t0 = 2.4 + i * 0.3; const x = lerp(480, 640 + i * 55, ease(prog(lt, t0, t0 + 2.2))); if (lt > t0) g += fig(i % 2 ? QUEEN : WOMAN, x, FL + 60, 0.3, false, { armF: 8, armB: -6, headTilt: lt > 7.5 ? 14 : 0, legSwing: walk(lt, lt < t0 + 2.2, i), eyeOpen: blink(lt + i) }); }
  g += at(lt, 3.6, 480, 70, chip(0, 0, '१६,००० से ज़्यादा बाहर आईं', MC.green, 24));
  if (lt > 7.4) g += at(lt, 7.4, 760, 150, bubble(0, 0, 'कौन अपनाएगा?', 250, 26, INK));
  return g;
});
// S25 Krishna honours them; procession to Dwarka
const S25 = mk((lt) => {
  let g = bgPlain('#fbe3b0', '#c9a25e') + palace(820, FL - 20, 0.5) + at(lt, 0.2, 820, 50, chip(0, 0, 'द्वारका', MC.blue, 22));
  if (lt < 7) g += fig(KRISH, 230, FL + 40, 0.52, false, { armF: lt < 4.4 ? -60 : 8, armB: -6, eyeOpen: blink(lt) }) + (lt < 6.8 ? at(lt, 0.8, 230, 80, chip(0, 0, 'सम्मान · स्वीकार', MC.red, 24)) : '');
  if (lt < 7) { for (let i = 0; i < 5; i++) g += fig(i % 2 ? QUEEN : WOMAN, 420 + i * 60, FL + 55, 0.3, true, { armF: -80, armB: -80, eyeOpen: blink(lt + i) }); }
  else { const px = lerp(-100, 520, ease(prog(lt, 7, 11.5))); g += earrings(px + 130, 200, 0.7, lt); for (let i = 0; i < 5; i++) g += fig(i % 2 ? QUEEN : WOMAN, px + i * 50, FL + 55, 0.3, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 11.5, i) }); g += fig(KRISH, px + 270, FL + 40, 0.46, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 11.5) }); g += at(lt, 7.6, 480, 60, chip(0, 0, 'अदिति के कुंडल लौटे', MC.saffron, 22)); }
  if (lt > 2.4 && lt < 7) g += glow(480, 250, 170, 0.35);
  return g;
});
// S26 abhyanga snan before dawn
const S26 = mk((lt) => {
  const k = prog(lt, 0, 20);
  let g = `<rect width="${W}" height="${H}" fill="url(#nightg)"/>` + bgNight(lt).replace(/<rect[^>]*\/>/, '') + `<rect y="${FL - 20}" width="${W}" height="${H}" fill="#5a3a2a"/>`;
  g += `<rect width="${W}" height="${H}" fill="url(#warg)" opacity="${clamp((lt - 8) / 8) * 0.8}"/>` + (lt > 8 ? sunFace(160, lerp(420, 300, prog(lt, 8, 20)), 34) : '');
  g += `<path d="M0,${FL - 20} L0,300 L${W},300 L${W},${FL - 20}Z" fill="#a0603a" opacity="0"/>`;
  g += fig(MAN, 420, FL + 40, 0.48, false, { armF: lt > 4.5 && lt < 9 ? -95 + sway(lt, 12, 6) : 8, armB: lt > 4.5 && lt < 9 ? -60 : -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'सूरज से पहले', MC.blue, 24));
  g += at(lt, 2.6, 640, FL + 20, `<g transform="translate(0,0)">${sweets(0, 0, 0)}<ellipse rx="34" ry="46" cy="-40" fill="${MC.yellow}" ${S(4)} opacity=".9"/><rect x="-6" y="-100" width="12" height="20" fill="${MC.maroon}"/></g>`) + at(lt, 2.8, 640, 330, chip(0, 0, 'तेल · उबटन', MC.saffron, 22));
  if (lt > 9.4) { g += bucket(250, FL + 40, 1.2); for (let i = 0; i < 12; i++) { const y = 150 + ((lt * 160 + i * 40) % 220); g += `<circle cx="${400 + (i % 4) * 28}" cy="${y}" r="5" fill="${MC.blue}" opacity=".8"/>`; } g += at(lt, 9.6, 250, 200, chip(0, 0, 'अभ्यंग स्नान', MC.green, 28)); }
  if (lt > 14.5) g += at(lt, 14.5, 700, 200, `<circle r="70" fill="${MC.cream}" ${S(4)}/><path d="M-40,30 Q-20,-50 40,-20 Q10,-6 40,30Z" fill="${MC.green}" ${S(3)}/>`) + at(lt, 14.8, 700, 300, chip(0, 0, 'नरक के भय से मुक्ति', MC.maroon, 20));
  return g;
});
// S27 South India — oil bath, new clothes, sweets
const S27 = mk((lt) => {
  let g = bgPlain('#fde6b8', '#c9a25e') + temple(800, FL - 20, 0.7) + at(lt, 0.2, 480, 55, chip(0, 0, 'दक्षिण भारत · तमिलनाडु', MC.green, 24));
  g += fig(WOMAN, 200, FL + 40, 0.46, false, { armF: -40 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }, { dhoti: MC.red, uttariya: MC.yellow });
  g += fig(MAN, 330, FL + 40, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 0.4) }, { dhoti: MC.saffron, uttariya: MC.red });
  g += at(lt, 3.0, 280, 150, chip(0, 0, 'नए कपड़े', MC.red, 22)) + at(lt, 3.2, 640, 430, sweets(0, 0, 1.2)) + at(lt, 5.5, 640, 340, chip(0, 0, 'मिठाइयाँ', MC.saffron, 22));
  for (let i = 0; i < 5; i++) g += diya(60 + i * 40, FL + 62, 0.5, lt + i);
  return g;
}, 0.03);
// S28 Goa effigy
const S28 = mk((lt) => {
  let g = bgNight(lt) + `<rect y="${FL - 20}" width="${W}" height="${H}" fill="#3a1f24"/>`;
  g += at(lt, 0.2, 480, 55, chip(0, 0, 'गोवा', MC.red, 26));
  const sc = 0.9 + 0.1 * pop(lt, 0.8);
  const burn = prog(lt, 4.2, 7.5);
  g += effigy(480, FL + 30, sc, lt, burn);
  if (lt > 4.2) g += glow(480, 250, 260 * burn, 0.5);
  for (let i = 0; i < 6; i++) g += fig(i % 2 ? MAN : WOMAN, 120 + i * 40 + (i > 2 ? 520 : 0), FL + 55, 0.26, false, { armF: lt > 4.5 ? -100 + sway(lt, 10, 5 + i) : 8, armB: -6, eyeOpen: blink(lt + i) });
  g += at(lt, 1.8, 480, 105, chip(0, 0, 'भोर से पहले', MC.blue, 22));
  return g;
}, 0.04);
// S29 Bengal Kali + Gujarat Kali Chaudas
const S29 = mk((lt) => {
  let g = bgPlain('#2a1a3a', '#2b170a') + glow(300, 240, 200, 0.4);
  g += fig(KALI, 300, FL + 40, 0.56, false, { armF: -60 + sway(lt, 6, 2), armB: -50, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 300, 60, chip(0, 0, 'बंगाल · माँ काली', MC.red, 24));
  for (let i = 0; i < 4; i++) g += `<g transform="translate(${180 + i * 80},${FL + 50})">${[-24, 0, 24].map((a) => `<path d="M0,0 C-8,-12 -6,-30 0,-38 C6,-30 8,-12 0,0Z" fill="${MC.red}" ${S(2)} transform="rotate(${a})"/>`).join('')}</g>`;
  if (lt > 3.4) g += at(lt, 3.4, 720, 200, `<g>${diya(0, 40, 1.8, lt)}</g>`) + at(lt, 3.6, 720, 80, chip(0, 0, 'गुजरात · काली चौदस', MC.saffron, 24));
  return g;
});
// S30 yama deepak at the threshold
const S30 = mk((lt) => {
  let g = bgNight(lt) + `<rect y="${FL - 20}" width="${W}" height="${H}" fill="#3a2a2a"/>` + `<rect x="60" y="150" width="420" height="${FL - 170}" fill="#a0603a" ${S(4)}/><path d="M40,160 L270,50 L500,160Z" fill="#6b3a1a" ${S(4)}/><rect x="220" y="260" width="110" height="${FL - 280}" fill="#2b170a" ${S(3)}/>`;
  g += glow(275, 330, 110, 0.35);
  const dx = 560;
  g += at(lt, 1.0, dx, FL + 20, diya(0, 0, 1.9, lt));
  g += at(lt, 0.4, 480, 50, chip(0, 0, 'शाम · घर के बाहर', MC.blue, 22));
  if (lt > 2.4 && lt < 10.5) g += fade(prog(lt, 2.4, 3.6) * 0.9, fig(YAMA, 800, FL + 50, 0.42, true, { armF: 8, armB: -6, eyeOpen: blink(lt) })) + at(lt, 2.8, 800, 190, chip(0, 0, 'यम के नाम दीया', MC.maroon, 22));
  if (lt > 5.2 && lt < 10.5) g += at(lt, 5.2, 480, 500, chip(0, 0, 'यमदीप — धनतेरस वाली परंपरा', MC.green, 22));
  if (lt > 10.5) { g += fade(prog(lt, 10.5, 11.5), `<rect width="${W}" height="${H}" fill="#14102e" opacity=".5"/>`); for (let i = 0; i < 5; i++) g += at(lt, 11 + i * 0.3, 140 + i * 170, 140, diya(0, 0, 1.2, lt + i)); g += at(lt, 14, 480, 300, chip(0, 0, '१६,००० स्त्रियों की आज़ादी का दीया', MC.yellow, 26)); }
  return g;
}, 0.03);
// S31 next story: Diwali — Ayodhya lamps, Ram-Sita-Lakshman, Lakshmi emerges
const S31 = mk((lt) => {
  let g = bgNight(lt) + `<rect y="${FL - 20}" width="${W}" height="${H}" fill="#3a2a2a"/>` + palace(220, FL - 10, 0.55);
  for (let i = 0; i < 12; i++) g += diya(40 + i * 80, FL + 40 + (i % 2) * 12, 0.5, lt + i);
  g += fade(prog(lt, 0.4, 1.2), fig(RAM, 440, FL + 40, 0.42, false, P0) + fig(SITA, 520, FL + 40, 0.4, false, P0) + fig(LAX, 380, FL + 40, 0.4, false, P0));
  if (lt > 9.5) { g += fade(prog(lt, 9.5, 10.3), `<rect x="560" y="300" width="400" height="240" fill="#2f6fb5"/><path d="M580,340 q30,-10 60,0 t60,0 t60,0 t60,0 t60,0 M600,400 q30,-10 60,0 t60,0 t60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`); const k = ease(prog(lt, 10.8, 13.8)); g += glow(780, 270, 130 * k, 0.8) + lotus(780, lerp(380, 300, k), 1.5, k) + fig(LAKSH, 780, lerp(480, 400, k), 0.3, false, { armF: -60, armB: -6 }, { dhoti: MC.pink, uttariya: MC.yellow }); }
  g += at(lt, 14.4, 480, 80, T(0, 0, 'अगली कहानी: दीपावली', 54, MC.yellow));
  return g;
});
// S32 comment question
const S32 = mk((lt) => {
  let g = bgPlain('#fde6b8') + glow(480, 230, 260, 0.5);
  g += seated(MAN, 300, FL - 20, 0.38, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron);
  g += seated(WOMAN, 440, FL - 20, 0.36, false, { armF: -60, armB: -40, eyeOpen: blink(lt + 0.5) }, {}, MC.red);
  for (let i = 0; i < 4; i++) g += diya(150 + i * 110, FL + 70, 0.8, lt + i);
  g += at(lt, 0.3, 700, 170, bubble(0, 0, 'आपके घर में छोटी दिवाली?', 400, 26));
  g += at(lt, 3.0, 700, 320, chip(0, 0, 'कमेंट में लिखिए', MC.red, 28));
  return g;
});
// S33 Jai Shri Krishna
const S33 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(190, 150, 56 + 3 * Math.sin(lt)) + sunFace(770, 150, 56 + 3 * Math.sin(lt)) + petals(lt, 7, 30);
  g += fig(KRISH, 480, FL + 40, 0.56, false, { armF: -60, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 480, 110, T(0, 0, 'जय श्री कृष्ण', 56, MC.red));
  for (let i = 0; i < 5; i++) g += diya(120 + i * 180, FL + 70, 0.8, lt + i);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 10.7, S1], [10.7, 25.5, S2], [25.5, 40.7, S3], [40.7, 58.8, S4], [58.8, 71.2, S5], [71.2, 77.7, S6], [77.7, 93.9, S7], [93.9, 104.5, S8], [104.5, 111.2, S8b],
  [111.2, 122.0, S9], [122.0, 136.4, S10], [136.4, 154.6, S11], [154.6, 168.9, S12], [168.9, 182.3, S13], [182.3, 189.6, S14], [189.6, 204.5, S15],
  [204.5, 214.5, S16], [214.5, 228.8, S17], [228.8, 239.0, S18], [239.0, 254.0, S19], [254.0, 267.4, S20], [267.4, 279.0, S21], [279.0, 293.3, S22],
  [293.3, 299.4, S23], [299.4, 313.0, S24], [313.0, 325.3, S25], [325.3, 345.6, S26], [345.6, 356.8, S27], [356.8, 365.3, S28], [365.3, 372.5, S29],
  [372.5, 390.8, S30], [390.8, 409.0, S31], [409.0, 413.4, S32], [413.4, 416.7, S33],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
