// @ts-nocheck
// Episode 13 — Hanuman Jayanti. Scenes use ABSOLUTE seconds `u` for key actions and local `lt` for loops.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import { baby, RAM, SITA, JANAK, VISH, PARSH, KING2, KING3, LAX } from './mb2';
import {
  W, H, FL, INK, MC, S, fig, seated, bowShape, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chip, pop, xdefs, rnd, blink, sway,
  KRISH, MUNI, QUEEN, MAN, WOMAN,
  book, frame, bgForest, bgNight, bgPlain, bgWater, diya, bubble,
} from './mb3';

const mk = (fn: any, start: number, push = 0.035) => ({ dur }: { t0: number; dur: number }) => {
  const f = useCurrentFrame();
  const lt = f / 30, d = dur / 30;
  return (
    <Stage dur={dur} push={push}>
      <g dangerouslySetInnerHTML={{ __html: defs() + xdefs() + fn(start + lt, lt, d) + frame() }} />
    </Stage>
  );
};
const sc = (s: number, e: number, fn: any, push = 0.035): [number, number, any] => [s, e, mk(fn, s, push)];
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (u: number, t: number, x: number, y: number, inner: string) => (u > t ? `<g transform="translate(${x},${y}) scale(${pop(u, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => (o <= 0 ? '' : `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`);
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const rot = (x: number, y: number, a: number, inner: string) => `<g transform="translate(${x},${y}) rotate(${a})">${inner}</g>`;
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };

// ---- cast (look stays identical all episode) ----
const HC = { skin: '#8fa6bf', dhoti: MC.red, uttariya: MC.yellow };           // Hanuman (vanara, blue-grey)
const HR = { ...HC, skin: '#e0502b' };                                         // sindoor-red Hanuman
const KES = { skin: '#c99a62', crown: 'king', dhoti: MC.saffron, uttariya: MC.green };
const ANJ = { female: true, skin: '#d9a070' };
const APS = { female: true, skin: '#f0c28e' };
const VAYU = { skin: '#9ec8d8', crown: 'king', dhoti: MC.white, uttariya: MC.blue };
const BRAHMA = { skin: '#e8a050', bun: true, beard: true, dhoti: MC.red, uttariya: MC.yellow };
const INDRA = { skin: '#e8b46a', crown: 'king', dhoti: MC.blue, uttariya: MC.yellow };
const RAHU = { skin: '#4a3a6a', crown: 'king', dhoti: '#2a1840', uttariya: MC.maroon };
const JAMB = { skin: '#8a5a3a', bun: true, bunColor: '#6b4423', beard: true, dhoti: MC.maroon, uttariya: MC.green };
const VAN1 = { skin: '#c9a070', dhoti: MC.green, uttariya: MC.saffron };
const VAN2 = { skin: '#b88a5a', dhoti: MC.blue, uttariya: MC.yellow };
const VAN3 = { skin: '#d4ad7c', dhoti: MC.maroon, uttariya: MC.green };
const P3 = { ...MAN, skin: '#f0c28e', uttariya: MC.red }, P4 = { ...WOMAN, skin: '#eab88a' }, P5 = { ...MAN, beard: true };
const GADA = `<g transform="translate(9,-185)"><line x1="0" y1="-110" x2="0" y2="50" ${S(10)}/><line x1="0" y1="-110" x2="0" y2="50" stroke="${MC.maroon}" stroke-width="6"/><circle cx="0" cy="-130" r="40" fill="${MC.yellow}" ${S(5)}/><circle cx="0" cy="-130" r="16" fill="${MC.red}" ${S(3)}/></g>`;
const VAJRA_IN = `<g transform="translate(9,-185)"><path d="M-14,-30 L0,-60 L14,-30 L6,-30 L6,20 L-6,20 L-6,-30Z" fill="${MC.yellow}" ${S(4)}/></g>`;

const tail = (c: string) => `<path d="M-40,-290 C-150,-270 -190,-390 -120,-480 C-95,-510 -62,-490 -84,-455" fill="none" stroke="${INK}" stroke-width="28" stroke-linecap="round"/><path d="M-40,-290 C-150,-270 -190,-390 -120,-480 C-95,-510 -62,-490 -84,-455" fill="none" stroke="${c}" stroke-width="17" stroke-linecap="round"/>`;
const hf = (o: any, x: number, y: number, s: number, flip = false, pose: any = {}, extra: any = {}) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${tail(extra.skin || o.skin)}</g>` + fig(o, x, y, s, flip, pose, extra);

const mountains = (col = '#7a3a22', y = 330) => `<path d="M0,${y} L150,${y - 110} L300,${y - 10} L470,${y - 130} L650,${y} L810,${y - 100} L960,${y - 10} L960,${H} L0,${H}Z" fill="${col}" ${S(4)}/>`;
const bgDawn = (u: number, sx = 700, sy = 170, r = 66, ground = '#8a4a2a') => `<rect width="${W}" height="${H}" fill="url(#warg)"/>${glow(sx, sy, r * 2.4, 0.7)}${sunFace(sx, sy, r)}${mountains()}<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="${ground}"/><rect x="0" y="${FL - 14}" width="${W}" height="6" fill="${INK}"/>`;
const wind = (u: number, x: number, y: number, w = 300, o = 1) => { let g = ''; for (let i = 0; i < 3; i++) g += `<path d="M${x},${y + i * 34} q${w * 0.25},-26 ${w * 0.5},0 t${w * 0.5},0 q40,-30 0,-56" stroke-dasharray="44 22" stroke-dashoffset="${-((u * 150 + i * 30) % 66).toFixed(1)}" fill="none" stroke="${MC.blue}" stroke-width="7" stroke-linecap="round" opacity="${(o * 0.7).toFixed(2)}"/>`; return g; };
const fruit = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="34" ry="30" fill="${MC.red}" ${S(4)}/><path d="M0,-30 Q12,-52 28,-46 Q14,-36 0,-30Z" fill="${MC.leaf}" ${S(3)}/><path d="M-14,-6 Q-6,-16 4,-14" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/></g>`;
const rock = (x: number, y: number, s = 1, col = '#8a8f96') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,0 C-80,-50 -30,-90 10,-84 C60,-80 84,-30 70,0Z" fill="${col}" ${S(4)}/><path d="M-30,-40 L-10,-52 M20,-30 L40,-46" stroke="${INK}" stroke-width="3" fill="none"/></g>`;
const ele = (x: number, y: number, s: number, t: number, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">` +
  [-70, -35, 45, 80].map((lx, i) => `<rect x="${lx - 14}" y="-80" width="28" height="${80 + 8 * Math.sin(t * 6 + i)}" rx="8" fill="#e6e1d6" ${S(4)}/>`).join('') +
  `<ellipse cx="0" cy="-120" rx="125" ry="70" fill="#f4f1ea" ${S(5)}/><path d="M-60,-150 L60,-150 L60,-130 L-60,-130Z" fill="${MC.red}" ${S(3)}/><path d="M-60,-130 L60,-130" stroke="${MC.yellow}" stroke-width="8"/>` +
  `<path d="M150,-170 C220,-150 230,-80 190,-20" fill="none" stroke="${INK}" stroke-width="42" stroke-linecap="round"/><path d="M150,-170 C220,-150 230,-80 190,-20" fill="none" stroke="#f4f1ea" stroke-width="32" stroke-linecap="round"/>` +
  `<circle cx="140" cy="-170" r="58" fill="#f4f1ea" ${S(5)}/><ellipse cx="98" cy="-160" rx="34" ry="52" fill="${MC.pink}" ${S(4)}/><path d="M168,-130 C190,-130 200,-110 192,-100" fill="none" stroke="#fff" stroke-width="10"/><path d="M168,-130 C190,-130 200,-110 192,-100" fill="none" ${S(3)}/><circle cx="160" cy="-184" r="6" fill="${INK}"/><path d="M96,-224 L150,-232 L190,-214 L150,-200Z" fill="${MC.yellow}" ${S(3)}/></g>`;
const vajra = (x: number, y: number, s = 1, a = 0) => `<g transform="translate(${x},${y}) rotate(${a}) scale(${s})">${glow(0, 0, 80, 0.7)}<path d="M-70,0 L-40,-22 L-20,-8 L-20,8 L-40,22Z M70,0 L40,-22 L20,-8 L20,8 L40,22Z" fill="${MC.yellow}" ${S(4)}/><rect x="-22" y="-10" width="44" height="20" fill="${MC.saffron}" ${S(4)}/><path d="M-100,-18 L-80,0 L-96,6 L-70,26" fill="none" stroke="#fff" stroke-width="6"/></g>`;
const potG = (x: number, y: number, s = 1, o = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${s})">${glow(0, -70, 150, o)}<path d="M-56,-96 C-100,-60 -90,4 -46,12 L46,12 C90,4 100,-60 56,-96Z" fill="${MC.yellow}" ${S(5)}/><path d="M-70,-52 Q0,-30 70,-52" fill="none" ${S(3)}/><rect x="-40" y="-122" width="80" height="28" rx="10" fill="${MC.saffron}" ${S(4)}/>` +
  [0, 1, 2, 3, 4].map((i) => `<circle cx="${-36 + i * 18}" cy="${-136 - 10 * Math.abs(Math.sin(t * 3 + i))}" r="9" fill="${MC.cream}" ${S(2)}/>`).join('') + `</g>`;
const hut = (x: number) => `<path d="M${x},${FL - 20} L${x},230 L${x + 120},170 L${x + 240},230 L${x + 240},${FL - 20}Z" fill="#a0603a" ${S(4)}/><path d="M${x - 20},240 L${x + 120},150 L${x + 260},240Z" fill="#6b3a1a" ${S(4)}/><rect x="${x + 80}" y="290" width="80" height="${FL - 310}" fill="#2b170a"/>`;
const moonI = (x: number, y: number, r: number, kind: string) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="${kind === 'new' ? '#2a2346' : '#fff6d8'}" ${S(4)}/>${kind === 'wan' ? `<path d="M0,${-r} A${r},${r} 0 0,0 0,${r}Z" fill="#2a2346"/><circle r="${r}" fill="none" ${S(4)}/>` : ''}${kind === 'full' ? glow(0, 0, r * 1.8, 0.5) + `<circle r="${r}" fill="#fff6d8" ${S(4)}/><circle cx="-14" cy="-10" r="8" fill="#e8dcb0"/><circle cx="16" cy="12" r="10" fill="#e8dcb0"/>` : ''}</g>`;
const lockI = (x: number, y: number, s = 1, o = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="${o}"><path d="M-22,-10 L-22,-34 A22,22 0 0,1 22,-34 L22,-10" fill="none" stroke="${INK}" stroke-width="9"/><rect x="-34" y="-10" width="68" height="54" rx="10" fill="${MC.yellow}" ${S(5)}/><circle cy="14" r="7" fill="${INK}"/></g>`;
const qmark = (x: number, y: number) => `<g transform="translate(${x},${y})"><circle r="28" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 36, MC.red, 'Hind')}</g>`;
const ring = (x: number, y: number, r: number, o = 1, col = MC.yellow) => `<circle cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${col}" stroke-width="8" stroke-dasharray="14 10" opacity="${o}"/>`;
const crowd = (cx: number, base: number, n: number, lt: number, s = 0.17, seed = 5) => { const r = rnd(seed); const L = [MAN, WOMAN, P3, P4, P5]; let g = ''; for (let i = 0; i < n; i++) g += fig(L[i % 5], cx - n * 9 + i * 18 + 4 * Math.sin(lt * 2 + i), base + (i % 3) * 8, s, false, { armF: -100, armB: -100, eyeOpen: blink(lt + i) }); return g; };

// ---------------- scenes ----------------
// A 0–12.7 sun in the sky, hungry child, "red fruit"
const A = sc(0, 12.7, (u, lt) => {
  const k = ease(prog(u, 0, 3));
  let g = bgDawn(u, 690, lerp(330, 160, k), 66);
  g += hf(HC, 280, FL + 10, 0.42, false, { armF: u > 7.4 && u < 10 ? 28 + 10 * Math.sin(lt * 8) : 8, armB: -6, headTilt: -10 * prog(u, 2.9, 4), eyeOpen: blink(lt) });
  if (u > 7.43 && u < 10.3) g += at(u, 7.5, 330, 215, `<path d="M-30,10 q15,-20 30,0 q15,-20 30,0" fill="none" stroke="${MC.red}" stroke-width="5"/>`);
  if (u > 10.39) { g += at(u, 10.39, 470, 150, `<circle cx="-70" cy="90" r="9" fill="${MC.cream}" ${S(2)}/><circle cx="-40" cy="64" r="14" fill="${MC.cream}" ${S(3)}/><ellipse rx="86" ry="56" fill="${MC.cream}" ${S(4)}/>${fruit(0, 6, 1.2)}`); g += fade(prog(u, 11.6, 12.2), `<path d="M520,170 Q600,140 640,160" fill="none" stroke="${MC.red}" stroke-width="5" stroke-dasharray="8 8"/>`); }
  return g;
});
// B 12.7–23.6 leap towards the sun, devas alarmed
const B = sc(12.7, 23.6, (u, lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>${glow(760, 120, 170, 0.8)}${sunFace(760, 120, 70)}`;
  for (let i = 0; i < 4; i++) g += cloud(((i * 300 - lt * 90) % 1200 + 1200) % 1200 - 120, 420 + (i % 2) * 40, 0.8, '#fff6e2');
  const k = ease(prog(u, 14.97, 19.67)), jump = ease(prog(u, 13.0, 14.97));
  const x = lerp(120, 560, k), y = lerp(FL, 210, k) - 90 * Math.sin(Math.PI * jump) * (1 - k);
  if (u < 14.97) g += mountains('#a0603a', 400) + hf(HC, 120, FL + 10, 0.4, false, { armF: lerp(8, -110, jump), armB: lerp(-6, -110, jump), eyeOpen: 1 });
  else {
    for (let i = 0; i < 5; i++) g += `<line x1="${x - 40 - i * 36}" y1="${y + 30 + i * 18}" x2="${x - 130 - i * 36}" y2="${y + 80 + i * 22}" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity="${0.8 - i * 0.12}"/>`;
    g += rot(x, y + 40, -32, hf(HC, 0, 0, 0.3, false, { armF: -85, armB: -75, legSwing: 14 * Math.sin(lt * 9), eyeOpen: 1 }));
  }
  if (u > 19.86) [[640, 360, KING2], [760, 380, KING3], [880, 350, VISH]].forEach(([cx, cy, o]: any, i) => { g += fade(prog(u, 19.9 + i * 0.3, 20.4 + i * 0.3), cloud(cx, cy + 20, 0.6, '#fff') + fig(o, cx, cy, 0.2, true, { armF: -140, armB: -140, headTilt: 14 * Math.sin(lt * 10 + i), eyeOpen: 1 })); });
  g += at(u, 20.4, 560, 300, `<circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 34, MC.red, 'Hind')}`);
  return g;
}, 0.05);
// C 23.6–36.6 future: sea leap, Lanka, Ram's devotee
const C = sc(23.6, 36.6, (u, lt) => {
  let g = '';
  if (u < 28.5) {
    g += bgWater(u) + `<ellipse cx="800" cy="330" rx="170" ry="26" fill="#e7c98a" ${S(4)}/>` + palace(800, 325, 0.5);
    const k = prog(u, 24.55, 28.2), x = lerp(60, 740, k), y = 330 - 190 * Math.sin(Math.PI * k);
    g += rot(x, y, lerp(-40, 40, k), hf(HC, 0, 0, 0.3, false, { armF: -90, armB: -80, legSwing: 10, eyeOpen: 1 }));
    if (u > 26.2) { g += fire(740, 330, 0.5, u) + fire(840, 318, 0.4, u + 1) + fire(800, 250, 0.45, u + 2); }
  } else {
    g += bgPlain('#f7e2b0') + glow(480, 240, 230, 0.6);
    g += fade(prog(u, 28.6, 29.4), fig(RAM, 620, FL + 30, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }));
    g += fade(prog(u, 29.2, 30), hf(HC, 330, FL + 30, 0.46, false, { armF: -100, armB: -100, headTilt: 16, eyeOpen: blink(lt + 0.4) }));
    if (u > 32.5) { for (let i = 0; i < 5; i++) g += diya(120 + i * 180, FL + 70, 0.9, lt + i); g += at(u, 32.6, 480, 80, T(0, 0, 'हनुमान जयंती', 54, MC.red)); }
  }
  return g;
});
// D 36.6–46.8 Kesari, Anjana, Jambavan tells
const D = sc(36.6, 46.8, (u, lt) => {
  let g = bgForest(lt) + hut(560);
  g += hf(KES, 220, FL + 50, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + hf(ANJ, 400, FL + 50, 0.44, true, { armF: -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt + 1) });
  g += at(u, 37.4, 220, 90, chip(0, 0, 'केसरी', MC.green, 24));
  if (u > 42.95) g += fade(prog(u, 42.95, 43.6), seated(JAMB, 850, FL - 30, 0.4, true, { armF: -50 + sway(lt, 10, 6), armB: -6, eyeOpen: blink(lt) }, {}, MC.maroon)) + at(u, 43.4, 850, 110, chip(0, 0, 'जाम्बवान', MC.maroon, 22));
  return g;
});
// E 46.8–54.3 Anjana the apsara, curse
const E = sc(46.8, 54.3, (u, lt) => {
  let g = bgNight(lt);
  const cur = u > 51.2;
  const sky = !cur ? ease(prog(u, 47.4, 48.6)) : 1;
  const y = cur ? lerp(250, FL + 30, ease(prog(u, 51.2, 53))) : lerp(FL + 30, 250, ease(prog(u, 47.4, 48.6)));
  if (!cur) { g += glow(480, y - 120, 140, 0.6 * sky) + lotus(280, 330, 0.6, 1); g += fig(APS, 480, y, 0.5, false, { armF: -40 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185) scale(.8)">${[-30, 0, 30].map((a) => `<path d="M0,0 C-10,-16 -8,-40 0,-50 C8,-40 10,-16 0,0Z" fill="${MC.pink}" ${S(2)} transform="rotate(${a})"/>`).join('')}</g>` }); for (let i = 0; i < 8; i++) g += `<circle cx="${480 + 120 * Math.cos(lt * 1.5 + i)}" cy="${y - 200 + 60 * Math.sin(lt * 2 + i * 1.7)}" r="5" fill="${MC.yellow}"/>`; }
  else g += hf(ANJ, 480, y, 0.5, false, { armF: 8, armB: -6, headTilt: 12 * prog(u, 52, 53), eyeOpen: blink(lt) });
  if (u > 50.58 && u < 51.8) g += `<path d="M560,20 L500,170 L545,170 L470,330" fill="none" stroke="${MC.yellow}" stroke-width="12" stroke-linejoin="round"/>` + fade(1 - prog(u, 51.2, 51.8), `<rect width="${W}" height="${H}" fill="#fff" opacity=".6"/>`);
  g += at(u, 50.6, 760, 120, chip(0, 0, 'श्राप', MC.red, 30));
  return g;
});
// F 54.3–65.4 Vayu gives the baby
const F = sc(54.3, 65.4, (u, lt) => {
  let g = bgForest(lt) + hut(560);
  g += hf(ANJ, 330, FL + 50, 0.5, false, { armF: lerp(8, -50, prog(u, 57, 58.9)), armB: lerp(-6, -30, prog(u, 57, 58.9)), eyeOpen: blink(lt) });
  g += cloud(720, 150, 1.1, '#fff') + fig(VAYU, 720, 135, 0.32, true, { armF: -70 + sway(lt, 8, 4), armB: -6, eyeOpen: blink(lt) });
  g += wind(u, 480, 150, 260, 1 - prog(u, 59, 60));
  const k = ease(prog(u, 55.3, 58.9));
  g += baby(lerp(690, 410, k), lerp(190, FL - 110, k) + 12 * Math.sin(lt * 3), 0.55);
  g += at(u, 59.45, 560, 70, chip(0, 0, 'पवनपुत्र', MC.blue, 30));
  return g;
});
// G 65.4–74.4 Anjana's tapasya, mountains of Kishkindha
const G = sc(65.4, 74.4, (u, lt) => {
  let g = bgForest(lt);
  if (u > 71.5) g += fade(prog(u, 71.5, 72.2), mountains('#7a3a22', 300).replace(`${H}`, `${FL - 40}`) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/>`) + at(u, 72.0, 480, 80, chip(0, 0, 'किष्किंधा', MC.green, 28));
  g += glow(380, FL - 100, 150, 0.35 + 0.35 * Math.sin(lt * 3) ** 2) + [150, 270, 490, 610].map((x, i) => diya(x, FL + 40, 0.8, lt + i)).join('');
  g += seated(ANJ, 380, FL - 20, 0.46, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.saffron);
  if (u > 69.13) g += at(u, 69.2, 380, FL - 170, glow(0, 0, 70, 0.9)) + baby(380, FL - 150, 0.45 * pop(u, 69.2));
  if (u > 71.5) g += fade(prog(u, 71.5, 72.2), hf(KES, 700, FL + 40, 0.44, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }));
  return g;
});
// H 74.4–84.0 mischief and strength
const H1 = sc(74.4, 84.0, (u, lt) => {
  let g = bgForest(lt);
  const lift = ease(prog(u, 79.8, 81.2));
  g += hf(KES, 130, FL + 50, 0.42, false, { armF: lerp(8, -150, prog(u, 80.4, 81)), armB: lerp(-6, -150, prog(u, 80.4, 81)), headTilt: 8, eyeOpen: 1 }) + hf(ANJ, 260, FL + 50, 0.4, false, { armF: lerp(8, -140, prog(u, 80.4, 81)), armB: -6, eyeOpen: 1 });
  const jump = u < 79.8 ? Math.abs(Math.sin(lt * 4)) * 40 : 0;
  g += hf(HC, 560, FL + 50 - jump, 0.4, true, { armF: u < 79.8 ? -60 + 40 * Math.sin(lt * 8) : -170, armB: u < 79.8 ? -30 : -170, eyeOpen: 1 });
  if (u > 79.8) g += rock(560 - 6, FL + 50 - 0.4 * 560 - 70 * lift + 20, 1.2) + glow(560, FL - 60, 120 * lift, 0.5);
  else g += rock(800, FL + 40, 1.3);
  for (let i = 0; i < 3; i++) { const t0 = 76.4 + i * 0.7; if (u > t0 && u < t0 + 1.8) g += `<g transform="translate(${720 + i * 40},${lerp(180, FL, prog(u, t0, t0 + 1.4))})"><ellipse rx="14" ry="12" fill="${MC.saffron}" ${S(3)}/></g>`; }
  if (u > 80.8) g += at(u, 80.9, 195, 100, `<circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 34, MC.red, 'Hind')}`);
  return g;
});
// I 84.0–97.5 sunrise, he reaches, leaps
const I = sc(84.0, 97.5, (u, lt) => {
  const rise = ease(prog(u, 86.8, 91));
  let g = bgDawn(u, 230, lerp(420, 190, rise), 70);
  g += `<rect width="${W}" height="${H}" fill="#2a1840" opacity="${(0.55 * (1 - prog(u, 84, 88))).toFixed(2)}"/>`;
  g += rock(700, FL + 40, 1.8, '#9a6a4a');
  const jump = ease(prog(u, 93.9, 95.8));
  g += rot(lerp(700, 380, jump), lerp(FL - 60, 150, jump), -30 * jump, hf(HC, 0, 0, 0.5, true, { armF: u < 90 ? 8 : -110 + (u > 93.9 ? -20 : 0), armB: u < 91.5 ? -6 : -100, eyeOpen: 1 }));
  if (u > 91.26 && u < 93.9) g += glow(230, lerp(420, 190, rise), 40 * Math.sin(Math.PI * prog(u, 91.26, 93.9)) + 10, 0.4);
  if (u > 92.57 && u < 94) g += at(u, 92.57, 470, 180, fruit(0, 0, 1.2));
  return g;
}, 0.05);
// K 97.5–104.4 eclipse and Rahu
const K = sc(97.5, 104.4, (u, lt) => {
  const e = ease(prog(u, 98.2, 102));
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + `<rect width="${W}" height="${H}" fill="#1a1030" opacity="${(0.5 * e).toFixed(2)}"/>`;
  g += glow(480, 190, 190, 0.7 * (1 - 0.5 * e)) + sunFace(480, 190, 70) + `<circle cx="${lerp(300, 480, e)}" cy="190" r="72" fill="#1a1030" opacity="${e > 0 ? 0.92 : 0}"/>`;
  g += cloud(180, 410, 1, '#fff6e2') + cloud(790, 420, 1.1, '#fff6e2');
  g += fade(prog(u, 100.3, 101), cloud(760, 340, 0.9, '#6a5a8a') + fig(RAHU, 760, 325, 0.32, true, { armF: -50 + sway(lt, 8, 5), armB: -6, eyeOpen: 1 }));
  g += at(u, 98.3, 200, 90, chip(0, 0, 'ग्रहण', MC.maroon, 28));
  return g;
});
// L 104.4–117.0 Rahu sees the child, runs to Indra
const L = sc(104.4, 117.0, (u, lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + glow(500, 120, 150, 0.6) + sunFace(500, 120, 52) + cloud(150, 440, 1.1, '#fff6e2') + cloud(500, 460, 1.0, '#fff6e2');
  const rx = u < 112.2 ? 500 + 6 * Math.sin(lt * 3) : lerp(500, 770, ease(prog(u, 112.2, 115.4)));
  const cx = lerp(-60, 260, ease(prog(u, 106.8, 110.5)));
  g += rot(cx, 330 + 8 * Math.sin(lt * 3), -25, hf(HC, 0, 0, 0.26, false, { armF: -90, armB: -80, legSwing: 10 * Math.sin(lt * 8), eyeOpen: 1 }));
  g += cloud(rx, 340, 0.9, '#6a5a8a') + fig(RAHU, rx, 325, 0.3, u > 112.2 ? false : true, { armF: u > 112.2 ? -40 : -120, armB: u > 112.2 ? -30 : -100, legSwing: walk(lt, u > 112.2), eyeOpen: 1 });
  if (u > 106.77 && u < 112.2) g += at(u, 108, rx, 190, `<circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 34, MC.red, 'Hind')}`);
  if (u > 113.86) g += fade(prog(u, 113.86, 114.6), cloud(860, 380, 1.2, '#fff') + seated(INDRA, 860, 270, 0.3, true, { armF: -40, armB: -6, eyeOpen: 1 }, {}, MC.blue)) + at(u, 114.4, 860, 130, chip(0, 0, 'इंद्र', MC.blue, 28));
  return g;
});
// M 117.0–124.5 Indra on Airavata hurls the vajra
const M = sc(117.0, 124.5, (u, lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + cloud(200, 440, 1.2, '#fff6e2') + cloud(700, 460, 1.2, '#fff6e2');
  const ex = lerp(1180, 640, ease(prog(u, 117.7, 120.8)));
  g += ele(ex, 420, 0.62, lt, true) + seated(INDRA, ex - 10, 420 - 125 * 0.62 - 56, 0.3, true, { armF: u > 121.13 ? -160 : -50, armB: -6, eyeOpen: 1 }, {}, MC.blue);
  g += at(u, 118.5, 600, 120, chip(0, 0, 'ऐरावत', MC.blue, 26));
  g += rot(150, 300 + 8 * Math.sin(lt * 3), -20, hf(HC, 0, 0, 0.26, false, { armF: -90, armB: -80, legSwing: 6 * Math.sin(lt * 8), eyeOpen: 1 }));
  if (u > 121.13) { const k = ease(prog(u, 121.13, 123.4)); g += vajra(lerp(ex - 90, 190, k), lerp(270, 300, k), 0.8, -90); if (u > 123.3) g += `<rect width="${W}" height="${H}" fill="#fff" opacity="${(0.6 * (1 - prog(u, 123.3, 124.4))).toFixed(2)}"/>`; }
  return g;
});
// N 124.5–133.4 hit on the chin, falls on the mountain
const N = sc(124.5, 133.4, (u, lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + cloud(700, 130, 1.1, '#fff6e2') + mountains('#7a3a22', 400) + `<rect x="0" y="${FL + 20}" width="${W}" height="${H}" fill="#8a4a2a"/>`;
  const k = ease(prog(u, 126.4, 132.6));
  const x = lerp(330, 560, k), y = lerp(230, FL - 10, k);
  g += rot(x, y, lerp(-20, 95, ease(prog(u, 126.4, 129))), hf(HC, 0, 0, 0.3, false, { armF: lerp(-90, 30, prog(u, 126.4, 128)), armB: -30, eyeOpen: u > 126.4 ? 0.1 : 1 }));
  if (u > 124.78 && u < 126.9) g += vajra(lerp(110, 360, prog(u, 124.78, 126.3)), 240, 0.8, -90) + `<circle cx="360" cy="250" r="${20 + 90 * prog(u, 126.2, 126.9)}" fill="none" stroke="#fff" stroke-width="8" opacity="${1 - prog(u, 126.2, 126.9)}"/>`;
  if (u > 132.4) for (let i = 0; i < 6; i++) g += `<circle cx="${560 + (i - 3) * 40 * prog(u, 132.4, 133.2)}" cy="${FL - 10 - 20 * Math.sin(i + 1) * prog(u, 132.4, 133.2)}" r="${10 + i}" fill="#d9c7a0" opacity=".7"/>`;
  return g;
});
// O 133.4–143.4 "hanu" = chin, name Hanuman
const O = sc(133.4, 143.4, (u, lt) => {
  let g = bgPlain('#f7e2b0') + glow(380, 300, 260, 0.5);
  const s = 0.78, x0 = 380, y0 = FL + 220;
  g += hf(HC, x0, y0, s, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  const pulse = 1 + 0.12 * Math.sin(lt * 6);
  if (u > 134) g += `<g transform="translate(${x0 + 28 * s},${y0 - 410 * s}) scale(${pulse})">${fade(prog(u, 134, 134.6), `<circle r="34" fill="none" stroke="${MC.red}" stroke-width="7" stroke-dasharray="10 8"/>`)}</g>`;
  if (u < 140.4) g += at(u, 135, 740, 250, chip(0, 0, 'हनु = ठुड्डी', MC.red, 34));
  else g += at(u, 140.7, 740, 260, T(0, 0, 'हनुमान', 84, MC.red));
  return g;
});
// P 143.4–152.76 Vayu carries the child to the cave, wind stops
const P = sc(143.4, 152.76, (u, lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${(0.25 * prog(u, 143.4, 146)).toFixed(2)}"/>` + mountains('#7a3a22', 380) + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#8a4a2a"/>`;
  g += `<path d="M90,${FL - 30} C90,260 330,260 330,${FL - 30}Z" fill="#2b170a" ${S(5)}/>`;
  g += wind(u, 420, 140, 360, 1 - prog(u, 150.86, 151.8));
  const vx = lerp(820, 300, ease(prog(u, 148.25, 151.8)));
  g += fade(1 - prog(u, 151.8, 152.6), fig(VAYU, vx, FL + 20, 0.46, true, { armF: -30, armB: -30, legSwing: walk(lt, u > 148.25 && u < 151.8), headTilt: -8, eyeOpen: 1 }) + rot(vx - 36, FL - 120, -90, hf(HC, 0, 0, 0.2, false, { armF: 30, armB: 30, eyeOpen: 0.1 })));
  if (u > 150.86) g += at(u, 150.9, 640, 120, `<g><path d="M-70,0 q20,-30 40,0 t40,0 t40,0" fill="none" stroke="${MC.blue}" stroke-width="8" stroke-linecap="round"/><path d="M-60,-50 L60,50 M60,-50 L-60,50" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/></g>`);
  g += `<rect width="${W}" height="${H}" fill="${INK}" opacity="${(0.5 * prog(u, 152, 152.76)).toFixed(2)}"/>`;
  return g;
});
// Q 152.76–163.6 no wind: everything wilts
const Q = sc(152.76, 163.6, (u, lt) => {
  const w = ease(prog(u, 153, 158));
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/><rect width="${W}" height="${H}" fill="#5a4a3a" opacity="${(0.35 * w).toFixed(2)}"/>` + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#b8955a"/>`;
  [[110, 0.7], [380, 0.5], [820, 0.7], [640, 0.45]].forEach(([x, s]: any, i) => { g += `<g transform="rotate(${(w * (i % 2 ? -14 : 14)).toFixed(1)} ${x} ${FL})" opacity="${(1 - 0.35 * w).toFixed(2)}">${tree(x, FL - 5 + (s < 0.6 ? 0 : 20), s)}</g>`; });
  const ppl = [MAN, WOMAN, P3, P4];
  ppl.forEach((o, i) => { const x = 230 + i * 150, c = ease(prog(u, 157.88 + i * 0.5, 160 + i * 0.5)); g += rot(x + c * 40, FL + 50 + c * 10 - c * 40, c * 85, fig(o, 0, 0, 0.36, false, { armF: lerp(-150, 20, c), armB: lerp(-140, 10, c), headTilt: 18, eyeOpen: lerp(0.3, 0.08, c) })); });
  g += at(u, 153.2, 480, 110, `<g><path d="M-70,0 q20,-30 40,0 t40,0 t40,0" fill="none" stroke="${MC.blue}" stroke-width="8" stroke-linecap="round"/><path d="M-60,-50 L60,50 M60,-50 L-60,50" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/></g>`);
  return g;
});
// R 163.6–172.5 cave: Brahma and devas heal the child
const R = sc(163.6, 172.5, (u, lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#2a1840"/><path d="M0,${FL - 40} L0,0 L${W},0 L${W},${FL - 40}Z" fill="#3a2418"/><rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#5a3a22"/>`;
  const up = ease(prog(u, 170.94, 172.2));
  g += glow(300, FL - 60, 60 + 180 * prog(u, 166.44, 168.4), 0.8 * prog(u, 166.44, 167.4) * (1 - 0.4 * up));
  g += rot(lerp(260, 300, up), FL + 20 - 40 * up, lerp(-90, 0, up), hf(HC, 0, 0, 0.34, false, { armF: lerp(10, -60, up), armB: -6, eyeOpen: up > 0.3 ? 1 : 0.1 }));
  g += fig(VAYU, 130, FL + 50, 0.42, false, { armF: 8, armB: -6, headTilt: 14, eyeOpen: blink(lt) });
  const dx = lerp(1100, 0, ease(prog(u, 163.8, 166.3)));
  g += fig(BRAHMA, 560 + dx * 0.6, FL + 50, 0.46, true, { armF: u > 166.44 ? -70 : 8, armB: -6, legSwing: walk(lt, u < 166.3), eyeOpen: blink(lt) }) + fig(KING2, 700 + dx * 0.8, FL + 50, 0.42, true, { armF: u > 166.44 ? -60 : 8, armB: -6, legSwing: walk(lt, u < 166.3, 1) }) + fig(KING3, 820 + dx, FL + 50, 0.42, true, { armF: 8, armB: -6, legSwing: walk(lt, u < 166.3, 2) });
  g += at(u, 164.3, 560, 90, chip(0, 0, 'ब्रह्मा जी', MC.saffron, 26));
  return g;
});
// S 172.5–179.3 wind returns
const S1 = sc(172.5, 179.3, (u, lt) => {
  const back = ease(prog(u, 175.84, 177.2));
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  [[110, 0.7], [380, 0.5], [820, 0.7], [640, 0.45]].forEach(([x, s]: any, i) => { g += `<g transform="rotate(${((1 - back) * 12 + back * 5 * Math.sin(lt * 3 + i)).toFixed(1)} ${x} ${FL})">${tree(x, FL - 5 + (s < 0.6 ? 0 : 20), s)}</g>`; });
  g += wind(u, 60, 140, 560, back) + wind(u + 2, 300, 270, 520, back);
  g += cloud(720, 120, 1, '#fff') + fig(VAYU, 720, 105, 0.3, true, { armF: -100, armB: -100, eyeOpen: 1 });
  g += hf(HC, 480, FL + 40, 0.42, false, { armF: -20, armB: -10, eyeOpen: blink(lt) });
  if (u > 175.84) g += petals(lt, 11, 24);
  return g;
});
// T1 179.3–191.4 Brahma's boon: no weapon can beat him
const T1 = sc(179.3, 191.4, (u, lt) => {
  let g = bgPlain('#f7e2b0') + glow(600, 280, 240, 0.5);
  g += fig(BRAHMA, 160, FL + 40, 0.5, false, { armF: -70 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  const b = ease(prog(u, 183.4, 186));
  g += hf(HC, 640, FL + 40, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }) + glow(640, 280, 160 * b, 0.8 * b) + (b > 0 ? `<circle cx="640" cy="290" r="${150 * b}" fill="none" stroke="${MC.yellow}" stroke-width="10" opacity="${b}"/>` : '');
  [[187.8, 130], [189.0, 230], [190.0, 330]].forEach(([t0, y]: any, i) => { if (u > t0) { const k = prog(u, t0, t0 + 0.7), kb = prog(u, t0 + 0.7, t0 + 1.4); const x = lerp(900, 770, k) + 130 * kb; g += `<g transform="translate(${x},${y - 40 * Math.sin(Math.PI * kb)}) rotate(${kb > 0 ? 25 : 0})"><line x1="-50" y1="0" x2="50" y2="0" ${S(5)}/><path d="M50,0 l-18,-12 l0,24Z" fill="${INK}"/><path d="M-50,0 l-14,-10 M-50,0 l-14,10" stroke="${MC.red}" stroke-width="5"/></g>`; if (kb > 0 && kb < 0.4) g += glow(770, y, 60, 0.9); } });
  return g;
});
// T2 191.4–196.5 Indra's vajra now harmless
const T2 = sc(191.4, 196.5, (u, lt) => {
  let g = bgPlain('#f7e2b0') + glow(650, 280, 200, 0.5);
  g += fig(INDRA, 150, FL + 40, 0.46, false, { armF: u > 192 ? -150 : -40, armB: -6, eyeOpen: blink(lt) });
  g += hf(HC, 650, FL + 40, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  const k = prog(u, 192.2, 193.4), kb = prog(u, 193.4, 194.4);
  const x = lerp(240, 600, k) - 330 * kb;
  if (u > 192.2) g += vajra(x, 290 + 50 * Math.sin(Math.PI * kb) * 0 + 90 * kb, 0.8, 0);
  if (u > 193.4 && u < 194.4) g += glow(600, 290, 70, 1 - kb);
  g += `<circle cx="650" cy="290" r="150" fill="none" stroke="${MC.yellow}" stroke-width="8" stroke-dasharray="12 10" opacity=".8"/>`;
  return g;
});
// U 196.5–203.5 Surya's tej and lessons
const U = sc(196.5, 203.5, (u, lt) => {
  let g = bgPlain('#ffd59a', '#c9a25e') + glow(480, 90, 220, 0.8) + sunFace(480, 90, 62 + 3 * Math.sin(lt * 2));
  const b = ease(prog(u, 197.4, 199.4));
  g += `<path d="M450,150 L${lerp(450, 330, b)},${lerp(150, 300, b)} L${lerp(510, 380, b)},${lerp(150, 300, b)}Z" fill="${MC.yellow}" opacity="${(0.55 * b).toFixed(2)}"/>`;
  g += glow(350, 300, 100 * b, 0.9 * b);
  g += hf(HC, 350, FL + 50, 0.46, false, { armF: lerp(8, -80, b), armB: -6, eyeOpen: blink(lt) });
  if (u > 200.83) g += fade(prog(u, 200.83, 201.5), `<g transform="translate(0,0)">${seated(MUNI, 700, FL - 20, 0.44, true, { armF: -50 + sway(lt, 8, 4), armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron)}${book(620, FL - 80, 0.4, 0.5)}</g>`);
  return g;
});
// V 203.5–214.3 mischief, sages' curse
const V = sc(203.5, 214.3, (u, lt) => {
  let g = bgForest(lt) + hut(60);
  const ring2 = u < 212.1 ? 1 : 1 - 0.8 * ease(prog(u, 212.1, 213.4));
  g += glow(640, FL - 50, 110, 0.6 * ring2);
  g += hf(HC, 640, FL + 50, 0.42, true, { armF: u < 208 ? -100 + 40 * Math.sin(lt * 7) : 8, armB: u < 208 ? -60 : -6, headTilt: u > 212 ? 20 : 0, eyeOpen: blink(lt) });
  if (u < 208) { const k = (lt * 0.8) % 1; g += `<g transform="translate(${lerp(640, 330, k)},${lerp(FL - 150, FL - 80, k) - 90 * Math.sin(Math.PI * k)}) rotate(${k * 300})"><path d="M-18,-26 C-34,-8 -30,20 -12,24 L12,24 C30,20 34,-8 18,-26Z" fill="${MC.yellow}" ${S(3)}/></g>`; }
  g += seated(MUNI, 260, FL - 20, 0.44, false, { armF: u > 209 ? -150 : 8, armB: -6, headTilt: u > 209 ? -8 : 0, eyeOpen: 1 }, {}, MC.saffron);
  if (u > 209.4 && u < 212.3) g += `<path d="M330,${FL - 200} L${lerp(340, 600, prog(u, 209.4, 211.8))},${lerp(FL - 200, FL - 150, prog(u, 209.4, 211.8))}" stroke="${MC.red}" stroke-width="10" stroke-dasharray="14 10" stroke-linecap="round"/>`;
  if (u > 209.4) g += at(u, 209.4, 260, 100, `<circle r="28" fill="${MC.cream}" ${S(3)}/><path d="M-12,-8 L12,8 M12,-8 L-12,8" stroke="${MC.red}" stroke-width="7" stroke-linecap="round"/>`);
  return g;
});
// W1 214.3–219.9 strength locked away
const W1 = sc(214.3, 219.9, (u, lt) => {
  let g = bgPlain('#d9c7a0', '#9a7a52') + glow(480, 300, 170, 0.15 + 0.1 * Math.sin(lt * 3));
  g += seated(HC, 480, FL - 10, 0.5, false, { armF: 25, armB: 10, headTilt: 18, eyeOpen: 0.4 }, {}, MC.maroon) + `<g transform="translate(480,${FL - 110}) scale(${0.5 * 1})"><path d="M-30,0 Q0,40 30,0" fill="none"/></g>`;
  g += `<g transform="translate(0,0)">${tail(HC.skin).length ? '' : ''}</g>`;
  g += lockI(480, 170 + 5 * Math.sin(lt * 3), 1.4);
  g += fade(prog(u, 216.4, 217.2), `<circle cx="480" cy="${FL - 160}" r="${70 + 8 * Math.sin(lt * 5)}" fill="none" stroke="${MC.yellow}" stroke-width="6" stroke-dasharray="8 12" opacity=".7"/>`);
  return g;
});
// W2 219.9–226.2 vanaras at the shore
const W2 = sc(219.9, 226.2, (u, lt) => {
  let g = bgWater(u) + `<path d="M0,${FL - 70} Q480,${FL - 110} 960,${FL - 70} L960,${H} L0,${H}Z" fill="#e7c98a" ${S(4)}/>`;
  const sh = (k: number) => (u > 223.3 ? 14 * Math.sin(lt * 5 + k) : 0);
  [[VAN1, 140], [VAN2, 270], [VAN3, 400]].forEach(([o, x]: any, i) => { g += hf(o, x, FL + 40, 0.42, false, { armF: 8, armB: -6, headTilt: sh(i), eyeOpen: blink(lt + i) }); });
  g += hf(HC, 560, FL + 70, 0.4, false, { armF: 8, armB: -6, headTilt: 20, eyeOpen: 0.5 });
  g += hf({ ...VAN1, dhoti: MC.red }, 700, FL + 40, 0.42, false, { armF: 8, armB: -6, headTilt: sh(7), eyeOpen: blink(lt + 3) });
  if (u > 222.8) g += at(u, 222.8, 760, 150, `<path d="M-60,40 q20,-30 40,0 t40,0 t40,0" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/><text x="0" y="-8" text-anchor="middle" font-family="NSB" font-weight="800" font-size="40" fill="${MC.red}">१००</text>`);
  return g;
});
// X 226.2–233.5 Jambavan reminds, Hanuman grows
const X = sc(226.2, 233.5, (u, lt) => {
  const gr = ease(prog(u, 229.9, 231.6));
  let g = bgWater(u) + `<path d="M0,${FL - 20} Q480,${FL - 60} 960,${FL - 20} L960,${H} L0,${H}Z" fill="#e7c98a" ${S(4)}/>`;
  g += fig(JAMB, 200, FL + 50, 0.44, false, { armF: u < 229.9 ? -60 : -110, armB: -6, eyeOpen: blink(lt) });
  g += at(u, 226.7, 200, 90, chip(0, 0, 'जाम्बवान', MC.maroon, 24));
  const s = lerp(0.42, 0.78, gr), leap = ease(prog(u, 231.8, 233.4));
  g += glow(560, FL - 100 * s - 100 * leap, 120 + 200 * gr, 0.7 * gr);
  g += hf(HC, 560 + 80 * leap, FL + 50 - 260 * leap, s, false, { armF: lerp(8, -100, gr), armB: lerp(-6, -90, gr), headTilt: u < 229.9 ? 16 * (1 - prog(u, 227.6, 229.9)) : 0, eyeOpen: 1 }, {});
  if (u > 227.2 && u < 229.8) g += `<path d="M280,${FL - 130} q40,-20 80,0" fill="none" stroke="${MC.red}" stroke-width="5" stroke-dasharray="5 7"/>`;
  return g;
}, 0.05);
// Y 233.5–243.5 calendar wheel, Chaitra purnima
const Y = sc(233.5, 243.5, (u, lt) => {
  let g = bgNight(lt);
  const r0 = lerp(0, -30, ease(prog(u, 234.5, 238)));
  g += `<g transform="translate(300,245) rotate(${r0})">`;
  for (let i = 0; i < 12; i++) { const a = i * 30 - 90; g += `<path d="M0,0 L${(160 * Math.cos((a - 15) * Math.PI / 180)).toFixed(1)},${(160 * Math.sin((a - 15) * Math.PI / 180)).toFixed(1)} A160,160 0 0,1 ${(160 * Math.cos((a + 15) * Math.PI / 180)).toFixed(1)},${(160 * Math.sin((a + 15) * Math.PI / 180)).toFixed(1)}Z" fill="${i === 0 ? MC.saffron : i % 2 ? MC.cream : '#f2d99c'}" ${S(2)}/>`; }
  g += `</g><path d="M300,60 l-14,-26 l28,0Z" fill="${MC.red}" ${S(2)}/><circle cx="300" cy="245" r="22" fill="${MC.maroon}" ${S(3)}/>`;
  g += at(u, 236, 700, 250, moonI(0, 0, 90, 'full'));
  g += at(u, 239, 700, 400, chip(0, 0, 'चैत्र पूर्णिमा', MC.saffron, 30));
  if (u > 235.63) g += fade(prog(u, 235.6, 236.4), glow(300, 150, 60, 0.6));
  return g;
});
// Z cards for south-Indian dates
const ZC = (u: number, lt: number) => {
  let g = bgPlain('#f7e2b0', '#f2d99c');
  const cards: [number, string, number][] = [[150, 'wan', 244.62], [370, 'new', 248.46], [590, 'full', 251.18], [810, 'wan', 255.59]];
  cards.forEach(([x, kind, t0], i) => {
    g += `<rect x="${x - 90}" y="150" width="180" height="230" rx="22" fill="${MC.cream}" stroke="${MC.maroon}" stroke-width="5" stroke-dasharray="${u > t0 ? 0 : 12} 10"/>`;
    g += at(u, t0, x, 265, moonI(0, 0, 58, kind) + (i === 3 ? `<g transform="translate(0,100)">${diya(0, 20, 0.7, lt)}</g>` : ''));
  });
  g += at(u, 243.7, 480, 80, chip(0, 0, 'दक्षिण भारत', MC.green, 30));
  return g;
};
const Z1 = sc(243.5, 248.3, (u, lt) => ZC(u, lt));
const Z2 = sc(248.3, 259.3, (u, lt) => ZC(u, lt));
// AA 259.3–270 three forms of Hanuman
const AA = sc(259.3, 270.0, (u, lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 300, 0.4);
  g += fade(prog(u, 262, 262.6), hf(HC, 200, FL + 50, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { handItem: GADA }));
  g += fade(prog(u, 264.43, 265.0), fig({ ...HC, bun: true, dhoti: MC.white, uttariya: MC.saffron }, 480, FL + 50, 0.46, false, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) }));
  g += fade(prog(u, 266.0, 266.6), fig({ ...HC, bun: true, bunColor: '#6b4423', dhoti: MC.maroon, uttariya: MC.green }, 760, FL + 50, 0.46, false, { armF: -40, armB: -6, eyeOpen: blink(lt + 2) }) + book(850, FL - 150, 0.3, 0.4));
  g += at(u, 262, 200, 90, `<path d="M-40,20 L0,-30 L40,20Z" fill="${MC.green}" ${S(3)}/>`).replace('<path', '<path opacity="0"');
  g += at(u, 267.9, 480, 90, chip(0, 0, 'तीनों रूप', MC.red, 28));
  return g;
});
// AB 270–278 devotees everywhere
const AB = sc(270.0, 278.0, (u, lt) => {
  let g = bgPlain('#ffd59a', '#c9a25e') + glow(480, 240, 300, 0.6);
  const L = [MAN, WOMAN, P3, P4, P5];
  L.forEach((o, i) => { const x = 110 + i * 185; g += fig(o, x, FL + 40, 0.38, false, { armF: -100, armB: -100, headTilt: 8, eyeOpen: blink(lt + i) }); g += at(u, 270.6 + i * 0.5, x, 140 + (i % 2) * 40, `<circle r="30" fill="${MC.cream}" ${S(3)}/>` + `<g transform="scale(.9)">${[MC.yellow, MC.red, MC.blue, MC.green, MC.saffron][i] ? `<path d="M0,-18 C10,-6 10,6 0,12 C-10,6 -10,-6 0,-18Z" fill="${[MC.yellow, MC.red, MC.blue, MC.green, MC.saffron][i]}" ${S(2)}/>` : ''}</g>`); });
  if (u > 272.96) g += `<path d="M110,150 Q480,40 850,150" fill="none" stroke="${MC.red}" stroke-width="6" stroke-dasharray="12 10" opacity="${prog(u, 272.96, 274)}"/>` + at(u, 274, 480, 90, T(0, 0, '❤', 50, MC.red, 'Hind'));
  return g;
});
// AC 278–291.8 the date this year; Tuesday
const AC = sc(278.0, 291.8, (u, lt) => {
  let g = bgPlain('#f7e2b0', '#f2d99c') + glow(480, 250, 280, 0.4);
  g += at(u, 280.4, 480, 250, `<rect x="-160" y="-180" width="320" height="340" rx="24" fill="${MC.cream}" ${S(6)}/><rect x="-160" y="-180" width="320" height="86" rx="24" fill="${MC.red}" ${S(6)}/><circle cx="-90" cy="-188" r="12" fill="${INK}"/><circle cx="90" cy="-188" r="12" fill="${INK}"/>${T(0, -112, 'अप्रैल २०२७', 40, '#fff', 'NSB')}${T(0, 50, '२०', 150, MC.maroon)}`);
  g += at(u, 285.6, 480, 250, `<circle r="104" fill="none" stroke="${MC.saffron}" stroke-width="10"/>`);
  g += at(u, 288.3, 790, 300, `${glow(0, 0, 130, 0.6)}<g transform="rotate(-25)"><line x1="0" y1="-150" x2="0" y2="110" ${S(18)}/><line x1="0" y1="-150" x2="0" y2="110" stroke="${MC.maroon}" stroke-width="12"/><circle cx="0" cy="-170" r="62" fill="${MC.yellow}" ${S(6)}/><circle cx="0" cy="-170" r="26" fill="${MC.red}" ${S(4)}/></g>`);
  g += at(u, 289.5, 170, 320, `<path d="M-50,40 L0,-60 L50,40Z" fill="${MC.red}" ${S(4)}/><rect x="-20" y="40" width="40" height="40" fill="${MC.yellow}" ${S(3)}/>`);
  return g;
});
// AD 291.8–301 morning at the temple
const AD = sc(291.8, 301.0, (u, lt) => {
  let g = bgDawn(u, 160, 150, 50, '#c9a25e') + temple(620, FL - 10, 0.8);
  for (let i = 0; i < 4; i++) { const o = [MAN, WOMAN, P3, P4][i]; const x = lerp(-60 - i * 90, 380 + i * 18, ease(prog(u, 292.5 + i * 0.2, 296 + i * 0.2))); g += fig(o, x, FL + 40 + i * 6, 0.34, false, { armF: 8, armB: -6, legSwing: walk(lt, u < 296.2, i), eyeOpen: blink(lt + i) }); }
  g += at(u, 294.97, 150, 330, book(0, 0, 1.1, 0.9));
  if (u > 297.44) g += at(u, 297.5, 150, 200, `<path d="M-30,20 q15,-18 30,0 q15,18 30,0" fill="none" stroke="${MC.red}" stroke-width="6"/>`);
  g += `<g opacity=".8">${[0, 1, 2].map((i) => diya(560 + i * 70, FL + 50, 0.5, lt + i)).join('')}</g>`;
  return g;
});
// AE 301–308.8 sundarkand, bhajan, prasad
const AE = sc(301.0, 308.8, (u, lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(300, 250, 220, 0.4);
  [MAN, WOMAN, P3, P5].forEach((o, i) => { g += seated(o, 110 + i * 120, FL - 20, 0.3, false, { armF: -60 + 20 * Math.sin(lt * 5 + i), armB: -40, headTilt: 8 * Math.sin(lt * 2 + i), eyeOpen: blink(lt + i) }, {}, MC.saffron); });
  g += `<g transform="translate(300,${FL - 130})">` + [0, 1, 2].map((i) => `<path d="M${-30 + i * 30},${-20 - 26 * ((lt * 0.8 + i * 0.3) % 1)} q10,-14 0,-26" fill="none" stroke="${MC.blue}" stroke-width="5" opacity="${1 - ((lt * 0.8 + i * 0.3) % 1)}"/>`).join('') + `</g>`;
  g += at(u, 305.02, 740, 300, `<ellipse rx="150" ry="36" cy="70" fill="${MC.yellow}" ${S(5)}/><ellipse rx="130" ry="26" cy="60" fill="${MC.cream}" ${S(3)}/>` + [[-60, 20], [0, 0], [60, 20], [-30, -30], [30, -30], [0, -70]].map(([x, y]: any) => `<circle cx="${x}" cy="${y + 20}" r="30" fill="${MC.saffron}" ${S(4)}/>`).join('') + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${-110 + i * 30}" cy="${68 + 8 * (i % 2)}" r="6" fill="${MC.yellow}" ${S(2)}/>`).join(''));
  return g;
});
// AF 308.8–316.2 Hanumangarhi and Sankat Mochan crowds
const AF = sc(308.8, 316.2, (u, lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + temple(240, FL - 20, 0.6) + temple(720, FL - 20, 0.6);
  g += crowd(240, FL + 40, 12, lt) + crowd(720, FL + 40, 14, lt, 0.17, 9);
  g += at(u, 309.0, 480, 70, chip(0, 0, 'अयोध्या · वाराणसी', MC.red, 28));
  g += fade(prog(u, 312, 313), [0, 1, 2].map((i) => diya(100 + i * 140, FL + 90, 0.5, lt + i)).join('') + [0, 1, 2].map((i) => diya(620 + i * 130, FL + 90, 0.5, lt + i + 1)).join(''));
  return g;
});
// AG 316.2–324.9 procession and bhandara
const AG = sc(316.2, 324.9, (u, lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += `<path d="M0,${FL - 120} Q240,${FL - 170} 480,${FL - 120} T960,${FL - 120}" fill="none" stroke="${MC.red}" stroke-width="5"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${40 + i * 170},${FL - 140 + (i % 2 ? 6 : 0)} l18,40 l18,-40Z" fill="${[MC.saffron, MC.red, MC.yellow, MC.green][i % 4]}" ${S(2)}/>`).join('');
  [0, 1, 2].forEach((i) => { const x = lerp(-120 - i * 130, 330 - i * 100 + 0, ease(prog(u, 316.6, 322))); g += hf(HC, x, FL + 70 - i * 6, 0.3, false, { armF: 8, armB: -6, legSwing: walk(lt, u < 322, i), eyeOpen: blink(lt + i) }, { handItem: GADA }); });
  g += fade(prog(u, 319, 319.8), hf(HC, 330 + 0, FL + 70, 0.001, false, {}) );
  [MAN, WOMAN].forEach((o, i) => { g += fig(o, lerp(-260, 100 + i * 60, ease(prog(u, 317.5, 322))), FL + 40, 0.32, false, { armF: -100, armB: -100, legSwing: walk(lt, u < 322, i + 3), eyeOpen: 1 }); });
  if (u > 322.09) g += fade(prog(u, 322.09, 322.8), fire(740, FL + 40, 0.7, lt) + `<path d="M650,${FL - 50} C650,${FL + 40} 690,${FL + 70} 740,${FL + 70} C790,${FL + 70} 830,${FL + 40} 830,${FL - 50}Z" fill="#6b4423" ${S(5)}/><ellipse cx="740" cy="${FL - 50}" rx="90" ry="20" fill="${MC.yellow}" ${S(4)}/>` + [0, 1, 2].map((i) => `<path d="M${700 + i * 40},${FL - 80} q10,-20 0,-40" fill="none" stroke="#fff" stroke-width="6" opacity="${0.8 - 0.8 * ((lt * 0.7 + i * 0.3) % 1)}" transform="translate(0,${-30 * ((lt * 0.7 + i * 0.3) % 1)})"/>`).join('') + at(u, 323.4, 740, 200, `<line x1="-40" y1="60" x2="40" y2="-40" ${S(8)}/><ellipse cx="46" cy="-48" rx="22" ry="14" fill="#cfd6dc" ${S(3)}/>`));
  return g;
});
// AH 324.9–331.9 everyone eats in one line
const AH = sc(324.9, 331.9, (u, lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += `<rect x="40" y="${FL - 60}" width="880" height="26" rx="10" fill="${MC.red}" ${S(4)}/><rect x="40" y="${FL - 60}" width="880" height="8" fill="url(#tri)"/>`;
  const L = [KING2, MAN, WOMAN, { ...MAN, uttariya: MC.red }, P4, { ...KING3, crown: undefined }, P5];
  L.forEach((o, i) => { const x = 110 + i * 123; g += fade(prog(u, 325.3 + i * 0.25, 326 + i * 0.25), seated(o, x, FL - 20, 0.3, false, { armF: -30 + 20 * Math.sin(lt * 4 + i), armB: -20, eyeOpen: blink(lt + i) }, {}, i % 2 ? MC.saffron : MC.maroon) + `<ellipse cx="${x + 36}" cy="${FL + 120}" rx="32" ry="12" fill="${MC.leaf}" ${S(3)}/>`); });
  g += at(u, 326.93, 480, 150, `<path d="M-120,0 L-30,0 M30,0 L120,0" stroke="${MC.green}" stroke-width="10" stroke-linecap="round"/><circle r="26" fill="${MC.cream}" ${S(3)}/><path d="M-10,-6 L10,-6 M-10,6 L10,6" stroke="${MC.red}" stroke-width="6"/>`);
  return g;
});
// AI 331.9–341.7 sindoor and jasmine oil on the idol; folk tale
const AI = sc(331.9, 341.7, (u, lt) => {
  let g = bgPlain('#ffd59a', '#c9a25e') + glow(480, 250, 280, 0.5);
  g += `<rect x="360" y="${FL - 30}" width="240" height="60" rx="10" fill="${MC.cream}" ${S(5)}/><rect x="360" y="${FL - 30}" width="240" height="14" fill="url(#tri)"/>`;
  const red = ease(prog(u, 333.6, 338.4));
  g += fig(HC, 480, FL - 30, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { handItem: GADA });
  g += `<g opacity="${red.toFixed(2)}">${fig(HR, 480, FL - 30, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { handItem: GADA })}</g>`;
  g += fig(MAN, 130, FL + 40, 0.42, false, { armF: u > 333.6 ? -70 + sway(lt, 6, 4) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(u, 333.5, 220, 280, `<path d="M-40,-20 C-40,30 40,30 40,-20Z" fill="${MC.maroon}" ${S(4)}/><ellipse cy="-20" rx="40" ry="10" fill="${MC.red}" ${S(3)}/>`);
  if (u > 333.6 && u < 338.6) for (let i = 0; i < 6; i++) { const k = ((lt * 1.2 + i * 0.17) % 1); g += `<circle cx="${lerp(240, 470, k)}" cy="${lerp(270, 260, k) - 70 * Math.sin(Math.PI * k)}" r="6" fill="${MC.red}" opacity="${1 - k * 0.3}"/>`; }
  g += at(u, 335.5, 800, 360, `<path d="M-24,40 L-24,-10 L-10,-30 L10,-30 L24,-10 L24,40Z" fill="#f2d99c" ${S(4)}/><rect x="-14" y="-52" width="28" height="22" fill="${MC.maroon}" ${S(3)}/><path d="M-60,-60 q16,-20 0,-40 M60,-60 q-16,-20 0,-40" stroke="#fff" stroke-width="5" fill="none"/>`);
  g += at(u, 339.3, 800, 100, chip(0, 0, 'लोक कथा', MC.maroon, 34));
  return g;
});
// AJ 341.7–349.6 Sita applies sindoor, Hanuman watches
const AJ = sc(341.7, 349.6, (u, lt) => {
  let g = bgPlain('#f7e2b0', '#e7c98a') + glow(300, 250, 200, 0.5);
  g += fig(SITA, 300, FL + 40, 0.52, false, { armF: u > 343 ? -120 + sway(lt, 4, 4) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(u, 342.8, 420, 150, `<circle r="24" fill="${MC.red}" ${S(3)}/>${glow(0, 0, 50, 0.6)}`);
  g += hf(HC, lerp(1100, 760, ease(prog(u, 343.0, 346.5))), FL + 40, 0.46, true, { armF: 8, armB: -6, legSwing: walk(lt, u < 346.5), headTilt: u > 346.5 ? 10 : 0, eyeOpen: blink(lt + 1) });
  g += fade(prog(u, 346.5, 347.2), `<g transform="translate(760,110)">${qmark(0, 0)}</g>`);
  return g;
});
// AK 349.6–362.6 why sindoor? lives longer; Hanuman thinks
const AK = sc(349.6, 362.6, (u, lt) => {
  let g = bgPlain('#f7e2b0', '#e7c98a');
  g += fig(SITA, 230, FL + 40, 0.5, false, { armF: u > 353.64 ? -50 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += hf(HC, 740, FL + 40, 0.46, true, { armF: u > 358.3 ? -120 : 8, armB: -6, headTilt: u > 358.3 ? 12 : 0, eyeOpen: blink(lt + 1) });
  g += at(u, 350.41, 740, 110, qmark(0, 0));
  if (u > 353.7) g += fade(prog(u, 353.7, 354.4), `<g transform="translate(300,130)"><ellipse rx="110" ry="74" fill="${MC.cream}" ${S(4)}/>${glow(0, 0, 70, 0.7)}${fig(RAM, 0, 62, 0.2, false, { armF: 8, armB: -6, eyeOpen: 1 })}<path d="M70,-40 q14,-14 28,0 q14,14 28,0 q-14,-14 -28,0 q-14,14 -28,0" fill="none" stroke="${MC.red}" stroke-width="5" transform="translate(-20,-10) scale(.7)"/></g>`);
  if (u > 358.33) g += `<g transform="translate(560,150)"><circle cx="90" cy="130" r="9" fill="${MC.cream}" ${S(2)}/><circle cx="60" cy="150" r="13" fill="${MC.cream}" ${S(3)}/><ellipse rx="100" ry="70" fill="${MC.cream}" ${S(4)}/><g opacity="${(1 - prog(u, 361.0, 361.5)).toFixed(2)}">${at(u, 358.4, 0, 8, `<path d="M-26,10 C-20,-16 20,-16 26,10Z" fill="${MC.red}" ${S(3)}/>`)}</g>${fade(prog(u, 361.0, 361.6), fig(HR, 0, 56, 0.2, false, { armF: 8, armB: -6, eyeOpen: 1 }))}</g>`;
  return g;
});
// AL 362.6–374.6 paints himself red; Ram smiles
const AL = sc(362.6, 374.6, (u, lt) => {
  let g = bgPlain('#f7e2b0', '#e7c98a') + glow(480, 250, 280, 0.4);
  const red = ease(prog(u, 363, 366));
  g += hf(HC, 330, FL + 50, 0.5, false, { armF: lerp(8, -140, Math.min(1, prog(u, 363, 364))) + sway(lt, 12, 7) * (u < 366 ? 1 : 0), armB: -6, eyeOpen: blink(lt) });
  g += `<g opacity="${red.toFixed(2)}">${hf(HR, 330, FL + 50, 0.5, false, { armF: lerp(8, -140, Math.min(1, prog(u, 363, 364))) + sway(lt, 12, 7) * (u < 366 ? 1 : 0), armB: -6, eyeOpen: blink(lt) })}</g>`;
  if (u < 366.5) g += at(u, 362.9, 330, 130, `<path d="M-30,0 C-30,40 30,40 30,0Z" fill="${MC.red}" ${S(4)}/>`);
  if (u > 363 && u < 366.2) for (let i = 0; i < 10; i++) { const k = (lt * 1.5 + i * 0.1) % 1; g += `<circle cx="${330 + 70 * Math.cos(i * 2.1) * k}" cy="${FL - 120 + 120 * Math.sin(i * 1.7) * k}" r="6" fill="${MC.red}" opacity="${1 - k}"/>`; }
  g += fade(prog(u, 366.57, 367.3), fig(RAM, 700, FL + 50, 0.5, true, { armF: -30, armB: -6, headTilt: -6, eyeOpen: blink(lt + 2) }) + glow(700, 260, 120, 0.5));
  if (u > 368) g += at(u, 368, 700, 130, `<g>${[-1, 0, 1].map((i) => `<path d="M${i * 30 - 12},0 q12,16 24,0" fill="none" stroke="${MC.red}" stroke-width="6" stroke-linecap="round"/>`).join('')}</g>`);
  if (u > 370.26) [0, 1, 2].forEach((i) => { g += at(u, 370.4 + i * 0.4, 520 + i * 140, 90, `<rect x="-30" y="-24" width="60" height="60" rx="8" fill="${MC.cream}" ${S(3)}/>` + fig(HR, 0, 40, 0.1, false, { armF: 8, armB: -6, eyeOpen: 1 })); });
  return g;
});
// AM 374.6–387.5 chiranjeevi; listens to Ram katha
const AM = sc(374.6, 387.5, (u, lt) => {
  let g = bgNight(lt) + glow(480, 300, 280, 0.35 + 0.1 * Math.sin(lt * 2));
  g += seated(HC, 480, FL - 10, 0.5, false, { armF: -100, armB: -100, headTilt: -4, eyeOpen: u > 383 ? 0.1 : blink(lt) }, {}, MC.red) + `<g transform="translate(0,0)">${''}</g>`;
  g += at(u, 376.4, 760, 150, `<path d="M0,0 C-40,-60 -90,-40 -90,0 C-90,40 -40,60 0,0 C40,-60 90,-40 90,0 C90,40 40,60 0,0Z" fill="none" stroke="${MC.yellow}" stroke-width="14" stroke-linejoin="round"/>`);
  g += at(u, 376.5, 760, 250, chip(0, 0, 'चिरंजीवी', MC.yellow, 28));
  if (u > 380.3) g += fade(prog(u, 380.3, 381.2), `<g transform="translate(220,170)"><ellipse rx="110" ry="80" fill="${MC.cream}" ${S(4)}/>${fig(RAM, -40, 70, 0.2, false, { armF: 8, armB: -6, eyeOpen: 1 })}${fig(SITA, 40, 70, 0.18, false, { armF: 8, armB: -6, eyeOpen: 1 })}</g>`);
  if (u > 383.88) g += petals(lt, 8, 22);
  return g;
});
// AN 387.5–398.7 lesson: remember your strength
const AN = sc(387.5, 398.7, (u, lt) => {
  let g = bgPlain('#f7e2b0', '#e7c98a');
  const b = ease(prog(u, 395.2, 397.2));
  g += glow(480, 270, 90 + 170 * b, 0.15 + 0.6 * b);
  g += hf(HC, 480, FL + 50, lerp(0.42, 0.56, b), false, { armF: lerp(8, -100, b), armB: lerp(-6, -90, b), headTilt: lerp(14, 0, b), eyeOpen: lerp(0.5, 1, b) });
  g += at(u, 390.85, 170, 270, `${glow(0, 0, 90, 0.5)}<g transform="rotate(-25)"><line x1="0" y1="-90" x2="0" y2="70" ${S(12)}/><line x1="0" y1="-90" x2="0" y2="70" stroke="${MC.maroon}" stroke-width="8"/><circle cx="0" cy="-104" r="40" fill="${MC.yellow}" ${S(5)}/><circle cx="0" cy="-104" r="16" fill="${MC.red}" ${S(3)}/></g>`);
  g += `<g opacity=".8">${at(u, 392, 330, 150, `<circle cx="20" cy="30" r="8" fill="${MC.cream}" ${S(2)}/><ellipse rx="40" ry="26" fill="${MC.cream}" ${S(3)}/><path d="M-12,2 L0,-12 L12,2" fill="none" stroke="${MC.red}" stroke-width="5"/>`)}</g>`;
  g += fig(JAMB, lerp(1100, 780, ease(prog(u, 394.0, 395.3))), FL + 50, 0.46, true, { armF: u > 395 ? -60 : 8, armB: -6, legSwing: walk(lt, u < 395.3), eyeOpen: blink(lt) });
  return g;
});
// AO 398.7–409.5 next story: a never-ending day
const AO = sc(398.7, 409.5, (u, lt) => {
  let g = bgPlain('#fff0c4', '#e7c98a') + glow(300, 250, 280, 0.6 + 0.2 * Math.sin(lt * 3));
  g += potG(300, FL + 20, 1.3, 1, lt);
  g += `<g transform="translate(300,${FL - 220})">${[0, 1, 2, 3, 4, 5].map((i) => { const k = (lt * 0.5 + i / 6) % 1; return `<circle cx="${-90 + i * 36}" cy="${-80 * k}" r="8" fill="${MC.cream}" ${S(2)} opacity="${1 - k}"/>`; }).join('')}</g>`;
  if (u > 406.02) g += fade(prog(u, 406.02, 406.8), fig(PARSH, 720, FL + 50, 0.5, true, { armF: -20, armB: -6, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185)"><line x1="0" y1="-150" x2="0" y2="120" ${S(10)}/><line x1="0" y1="-150" x2="0" y2="120" stroke="${MC.maroon}" stroke-width="6"/><path d="M0,-150 C60,-170 70,-90 6,-80 C26,-104 24,-128 0,-130Z" fill="#cfd6dc" ${S(4)}/></g>` }));
  return g;
});
// AP 409.5–420.3 Draupadi's pot, Sudama to Dwarka
const AP = sc(409.5, 420.3, (u, lt) => {
  let g = u < 414.5 ? bgPlain('#fff0c4', '#e7c98a') : bgPlain('#e9f0f8', '#c9a25e');
  if (u < 414.5) {
    g += fig(QUEEN, 250, FL + 50, 0.5, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }) + potG(560, FL + 40, 1.0, 0.9, lt);
    g += glow(560, FL - 70, 160, 0.4);
  } else {
    g += palace(760, FL - 10, 0.55);
    const x = lerp(-60, 520, ease(prog(u, 414.96, 419.6)));
    g += fig({ ...MAN, skin: '#c98a5a', uttariya: MC.yellow }, x, FL + 40, 0.42, false, { armF: 8, armB: -6, legSwing: walk(lt, u < 419.6), headTilt: 6, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(14,-170)"><path d="M-20,0 C-26,-30 26,-30 20,0 L16,34 L-16,34Z" fill="${MC.cream}" ${S(3)}/><circle cx="0" cy="-8" r="5" fill="${MC.yellow}"/></g>` });
    g += fade(prog(u, 418.9, 419.6), fig(KRISH, 700, FL + 40, 0.46, true, { armF: -60, armB: -6, eyeOpen: 1 }));
  }
  return g;
});
// AQ 420.3–430 end card for next video + comment prompt
const AQ = sc(420.3, 430.0, (u, lt) => {
  if (u < 425.1) {
    let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="30" y="30" width="900" height="460" fill="url(#dotsW)" opacity=".18"/>` + glow(480, 250, 300, 0.7);
    g += potG(480, FL - 40, 0.9, 1, lt) + at(u, 420.6, 480, 110, T(0, 0, 'अक्षय तृतीया', 74, MC.yellow));
    return g;
  }
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  g += seated(MAN, 280, FL - 20, 0.38, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + book(350, FL - 140, 0.36, 0.5);
  g += at(u, 425.4, 600, 170, `<g><ellipse rx="130" ry="80" fill="${MC.cream}" ${S(4)}/>${fig(HC, 0, 62, 0.2, false, { armF: 8, armB: -6, eyeOpen: 1 })}${T(70, -18, '?', 50, MC.red, 'Hind')}</g>`);
  return g;
});
// AS 430–435.3 greeting
const AS = sc(430.0, 435.3, (u, lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + glow(480, 230, 280, 0.8);
  g += hf(HC, 480, FL + 50, 0.56, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + petals(lt, 17, 30);
  g += u < 432.0 ? at(u, 430.25, 480, 90, T(0, 0, 'जय बजरंगबली', 62, MC.red)) : at(u, 432.05, 480, 90, T(0, 0, 'जय श्री राम', 62, MC.red));
  return g;
}, 0.02);

const LIST: [number, number, any][] = [A, B, C, D, E, F, G, H1, I, K, L, M, N, O, P, Q, R, S1, T1, T2, U, V, W1, W2, X, Y, Z1, Z2, AA, AB, AC, AD, AE, AF, AG, AH, AI, AJ, AK, AL, AM, AN, AO, AP, AQ, AS];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
