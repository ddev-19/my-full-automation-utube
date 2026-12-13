// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, scroll, moon, temple, chariot, chip, pop, xdefs, rnd, blink, sway,
  KRISH, MUNI, QUEEN, MAN, WOMAN,
  book, frame, bgCourt, bgForest, bgNight, bgPlain, bgWater, diya, badge, couch,
} from './mb3';

// ---------- helpers ----------
type Fn = (lt: number) => string;
const mk = (fn: Fn, push = 0.035) => ({ dur }: { t0: number; dur: number }) => {
  const f = useCurrentFrame();
  const lt = f / 30;
  return (
    <Stage dur={dur} push={push}>
      <g dangerouslySetInnerHTML={{ __html: defs() + xdefs() + fn(lt) + frame() }} />
    </Stage>
  );
};
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (lt: number, t: number, x: number, y: number, inner: string) => (lt > t ? `<g transform="translate(${x},${y}) scale(${pop(lt, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const bob = (lt: number, on: boolean, k = 0) => (on ? -4 * Math.abs(Math.sin(lt * 6 + k)) : 0);
const petals = (lt: number, seed = 3, n = 30, cols = [MC.saffron, MC.pink]) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${cols[i % cols.length]}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const rain = (lt: number, seed = 9, n = 60) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x = r() * W, sp = 380 + r() * 200; const y = ((lt * sp + r() * 600) % 520); g += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 6).toFixed(0)}" y2="${(y + 22).toFixed(0)}" stroke="#7fb2e6" stroke-width="3" stroke-linecap="round"/>`; } return g; };

// ---------- cast ----------
const PARV = { ...WOMAN, skin: '#e3a874' };
const FRIEND = { female: true, skin: '#f0c28e' };
const MENA = QUEEN;
const HIMA = { skin: '#e2a46e', crown: 'king', beard: true, dhoti: MC.blue, uttariya: MC.yellow };
const DAKSH = { skin: '#e2a46e', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: MC.saffron };
const SATI = { female: true, skin: '#eab88a' };
const NARAD = MUNI;
const SHIV = { skin: '#8fb4e0', bun: true, bunColor: INK, dhoti: '#c98a5a', uttariya: MC.saffron, beard: false };
const VISHN = { ...KRISH, feather: false, uttariya: MC.red };
const BRAHM = { skin: '#d9a070', bun: true, dhoti: MC.saffron, uttariya: MC.green };
const ASTIKA = { skin: '#e6b07c', bun: true, dhoti: MC.white, uttariya: MC.saffron };
const WA = { female: true, skin: '#d9915a' }, WB = { female: true, skin: '#eab88a' }, WC = { female: true, skin: '#c98a5a' }, WD = { female: true, skin: '#f0c28e' };

const crescent = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="16" fill="#fff6d8" ${S(2.5)}/><circle cx="8" cy="-3" r="14" fill="#3a2a5a" opacity="0"/></g>`;
const shivFig = (x: number, y: number, s: number, flip = false, pose = {}, extra = {}) =>
  fig(SHIV, x, y, s, flip, pose, extra) + `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><path d="M-22,-560 a22,22 0 1,0 20,-30 a17,17 0 1,1 -20,30Z" fill="#fff6d8" ${S(4)}/></g>`;
const trident = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="0" y1="0" x2="0" y2="-150" ${S(7)}/><line x1="0" y1="0" x2="0" y2="-150" stroke="${MC.yellow}" stroke-width="3"/><path d="M-30,-190 Q-30,-150 0,-150 Q30,-150 30,-190 M0,-210 L0,-150" fill="none" ${S(6)}/><path d="M-30,-190 Q-30,-150 0,-150 Q30,-150 30,-190 M0,-210 L0,-150" fill="none" stroke="${MC.yellow}" stroke-width="3"/><path d="M-36,-192 l6,-26 l8,24Z M-4,-208 l4,-30 l4,30Z M22,-194 l8,-24 l6,26Z" fill="${MC.yellow}" ${S(2.5)}/></g>`;
const linga = (x: number, y: number, s = 1, sand = false) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="70" ry="16" fill="${sand ? '#e7c98a' : '#9aa0a8'}" ${S(4)}/><path d="M-36,0 L-36,-60 Q0,-110 36,-60 L36,0Z" fill="${sand ? '#e9cf94' : '#b7bcc4'}" ${S(4)}/><path d="M-30,-40 Q0,-30 30,-40 M-26,-26 Q0,-16 26,-26" fill="none" stroke="${MC.white}" stroke-width="4"/></g>`;
const leaf = (x: number, y: number, s = 1, rot = 0, col = MC.green) => `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M0,0 C20,-20 20,-50 0,-70 C-20,-50 -20,-20 0,0Z" fill="${col}" ${S(3)}/><line x1="0" y1="0" x2="0" y2="-60" ${S(2)}/></g>`;
const heart = (x: number, y: number, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,30 C-60,-10 -40,-50 0,-20 C40,-50 60,-10 0,30Z" fill="${col}" ${S(4)}/></g>`;
const check = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="30" fill="${MC.cream}" ${S(3)}/><path d="M-14,0 L-4,12 L16,-12" fill="none" stroke="${MC.green}" stroke-width="8" stroke-linecap="round"/></g>`;
const cross = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="30" fill="${MC.cream}" ${S(3)}/><path d="M-14,-14 L14,14 M14,-14 L-14,14" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/></g>`;
const qmark = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 14, '?', 40, MC.red, 'Hind')}</g>`;
const bubbleDots = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="60" ry="38" fill="${MC.cream}" ${S(3)}/><circle cx="-24" cy="0" r="6" fill="${INK}"/><circle cx="0" cy="0" r="6" fill="${INK}"/><circle cx="24" cy="0" r="6" fill="${INK}"/></g>`;
const bgDusk = (t = 0) => `<rect width="${W}" height="${H}" fill="url(#warg)"/><circle cx="780" cy="${240 + 4 * Math.sin(t * 0.4)}" r="60" fill="#fff0c4" opacity=".9"/><path d="M0,330 Q240,290 480,320 T960,310 L960,${H} L0,${H}Z" fill="#7a3a22"/><rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#5a2a1a"/>` + tree(60, FL - 10, 0.55) + tree(900, FL - 10, 0.55) + tree(840, FL - 30, 0.4);
const cave = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-200,0 L-200,-120 Q-190,-260 0,-290 Q190,-260 200,-120 L200,0Z" fill="#6b4a3a" ${S(5)}/><path d="M-120,0 L-120,-100 Q-110,-190 0,-210 Q110,-190 120,-100 L120,0Z" fill="#2b170a" ${S(4)}/></g>`;
const mountain = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-300,0 L-40,-300 L40,-300 L300,0Z" fill="#8a6a5a" ${S(5)}/><path d="M-52,-262 L-40,-300 L40,-300 L56,-258 L20,-240 L0,-262 L-24,-238Z" fill="${MC.white}" ${S(3)}/></g>`;
const snake = (x: number, y: number, s = 1, t = 0, col = MC.green, hoods = 1) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  g += `<path d="M-200,0 C-160,${-40 + 10 * Math.sin(t * 3)} -120,40 -80,0 C-40,-40 0,40 40,0" fill="none" stroke="${INK}" stroke-width="34" stroke-linecap="round"/><path d="M-200,0 C-160,${-40 + 10 * Math.sin(t * 3)} -120,40 -80,0 C-40,-40 0,40 40,0" fill="none" stroke="${col}" stroke-width="24" stroke-linecap="round"/>`;
  for (let i = 0; i < hoods; i++) { const a = hoods === 1 ? 0 : -30 + (60 * i) / (hoods - 1); g += `<g transform="translate(60,0) rotate(${a - 90 + 90})"><g transform="rotate(${-a * 0.0})"><path d="M0,0 C-10,-70 90,-70 80,0 C70,20 10,20 0,0Z" fill="${col}" ${S(4)} transform="translate(0,-40) rotate(${a * 0.6})"/></g></g>`; }
  g += `<circle cx="84" cy="-62" r="5" fill="${MC.yellow}"/><path d="M96,-52 l22,2 l-22,6" fill="${MC.red}" ${S(2)}/>`;
  return g + `</g>`;
};
const greenSkirt = (x: number, y: number, s: number, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><path d="M-46,-250 L46,-250 L96,-6 L-96,-6Z" fill="#2f9a4a" opacity=".62"/><path d="M-96,-6 L96,-6 L92,-30 L-92,-30Z" fill="#7ad06a" opacity=".45"/></g>`;
const greenW = (o: any, x: number, y: number, s: number, flip: boolean, pose: any) => fig(o, x, y, s, flip, pose) + greenSkirt(x, y, s, flip);
const bangles = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">` + [0, 1, 2, 3, 4].map((i) => `<circle cx="${i * 14}" cy="${i % 2 ? 8 : 0}" r="26" fill="none" stroke="${i % 2 ? '#2f9a4a' : MC.red}" stroke-width="7"/>`).join('') + `</g>`;
const handHenna = (x: number, y: number, s = 1, p = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,80 L-60,-10 Q-60,-30 -48,-30 L-48,-90 Q-48,-100 -38,-100 Q-28,-100 -28,-90 L-28,-110 Q-28,-124 -18,-124 Q-8,-124 -8,-110 L-8,-116 Q-8,-130 2,-130 Q12,-130 12,-116 L12,-100 Q12,-110 24,-108 Q34,-106 32,-92 L32,-20 Q70,-30 70,0 L40,80Z" fill="#e3a874" ${S(4)}/>` +
  `<g opacity="${p}"><circle cx="-4" cy="10" r="14" fill="none" stroke="#7a2a10" stroke-width="4"/><circle cx="-4" cy="10" r="4" fill="#7a2a10"/>` + [-38, -18, 2, 22].map((xx, i) => `<path d="M${xx},-20 q-6,-20 0,-40" fill="none" stroke="#7a2a10" stroke-width="4"/><circle cx="${xx}" cy="-66" r="4" fill="#7a2a10"/>`).join('') + `<path d="M-40,50 q20,-14 40,0 t40,0" fill="none" stroke="#7a2a10" stroke-width="4"/></g></g>`;
const ghewar = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="110" ry="46" fill="#e7b04a" ${S(5)}/>` + Array.from({ length: 12 }, (_, i) => `<circle cx="${(Math.cos(i * 0.52) * 70).toFixed(0)}" cy="${(Math.sin(i * 0.52) * 24).toFixed(0)}" r="9" fill="#c98a2a" ${S(2)}/>`).join('') + Array.from({ length: 6 }, (_, i) => `<circle cx="${(Math.cos(i * 1.05) * 30).toFixed(0)}" cy="${(Math.sin(i * 1.05) * 10).toFixed(0)}" r="8" fill="#c98a2a" ${S(2)}/>`).join('') + `<circle r="8" fill="${MC.pink}" ${S(2)}/><path d="M-90,-20 Q0,-50 90,-20" fill="none" stroke="${MC.cream}" stroke-width="5" opacity=".7"/></g>`;
const sun = (x: number, y: number, r = 30, rot = 0) => `<g transform="translate(${x},${y}) rotate(${rot})">` + Array.from({ length: 10 }, (_, i) => `<path d="M0,-${r + 6} L8,-${r + 24} L-8,-${r + 24}Z" fill="${MC.saffron}" ${S(2)} transform="rotate(${i * 36})"/>`).join('') + `<circle r="${r}" fill="${MC.yellow}" ${S(3)}/></g>`;
const snowflake = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})">` + [0, 60, 120].map((a) => `<line x1="0" y1="-34" x2="0" y2="34" stroke="#9cc3ea" stroke-width="7" stroke-linecap="round" transform="rotate(${a})"/>`).join('') + `<circle r="6" fill="#fff" ${S(2)}/></g>`;
const swingTree = (lt: number) => `<path d="M60,${FL} C70,330 50,230 90,160 L130,160 C150,230 130,330 150,${FL}Z" fill="${MC.maroon}" ${S(4)}/><path d="M110,190 C300,150 520,150 700,190" fill="none" stroke="${MC.maroon}" stroke-width="22" stroke-linecap="round"/>` + Array.from({ length: 9 }, (_, i) => `<ellipse cx="${120 + i * 80}" cy="${150 + (i % 3) * 20}" rx="76" ry="46" fill="${i % 2 ? MC.leaf : MC.green}" ${S(3)}/>`).join('');
const swing = (lt: number, px: number, o: any, ph = 0) => { const a = 18 * Math.sin(lt * 2.2 + ph); return `<g transform="rotate(${a} ${px} 190)"><line x1="${px - 40}" y1="190" x2="${px - 40}" y2="${FL - 20}" stroke="${MC.red}" stroke-width="5"/><line x1="${px + 40}" y1="190" x2="${px + 40}" y2="${FL - 20}" stroke="${MC.red}" stroke-width="5"/>${greenW(o, px, FL - 30, 0.36, false, { armF: -20, armB: -20 })}<rect x="${px - 54}" y="${FL - 32}" width="108" height="14" rx="6" fill="${MC.yellow}" ${S(3)}/></g>`; };
const note = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="12" ry="9" fill="${MC.red}" ${S(2.5)}/><path d="M11,0 L11,-44 Q26,-36 28,-24" fill="none" ${S(4)}/></g>`;

type Sc = [number, number, any];
const sc = (s: number, e: number, fn: (lt: number, q: (a: number) => number) => string, push = 0.035): Sc => [s, e, mk((lt) => fn(lt, (a) => a - s), push)];

const LIST: Sc[] = [
  // 0 princess leaves palace
  sc(0, 12.24, (lt, q) => {
    let g = bgDusk(lt) + palace(150, FL - 10, 0.5);
    const x = lerp(240, 640, ease(prog(lt, 0.4, 8)));
    const go = lt < 8;
    g += fig(PARV, x, FL + 40 + bob(lt, go), 0.42, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
    g += fig(FRIEND, x - 70, FL + 44 + bob(lt, go, 1), 0.38, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
    g += at(lt, q(8.62), 840, FL - 90, cave(0, 0, 0.42));
    g += at(lt, q(10.0), 840, 200, glow(0, 0, 70, 0.9) + `<path d="M0,-10 C20,-40 20,-70 0,-90 C-20,-70 -20,-40 0,-10Z" fill="${MC.saffron}" ${S(3)}/>`);
    return g;
  }),
  // 1 father fixes Vishnu; Parvati says Shiva
  sc(12.24, 24.88, (lt, q) => {
    let g = bgCourt(lt);
    g += fig(HIMA, 170, FL + 40, 0.44, false, { armF: lt > q(14) ? -70 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
    g += at(lt, q(13.6), 400, 190, glow(0, 0, 90, 0.7) + fig(VISHN, 0, 100, 0.26, false, { armF: 8, armB: -6 }));
    g += at(lt, q(14.4), 400, 340, chip(0, 0, 'विष्णु', MC.blue, 22));
    g += fig(PARV, 640, FL + 40, 0.44, true, { armF: lt > q(16.85) ? -100 : 8, armB: lt > q(16.85) ? -100 : -6, headTilt: lt > q(16.85) ? -6 : 8, eyeOpen: blink(lt + 1) });
    if (lt > q(14.6) && lt < q(16.7)) g += at(lt, q(15), 400, 190, cross(0, 0, 0.001 + 1));
    g += at(lt, q(18.0), 810, 220, glow(0, 0, 100, 0.8) + trident(0, 90, 0.9));
    g += at(lt, q(19.9), 810, 340, chip(0, 0, 'सिर्फ़ शिव', MC.saffron, 24));
    g += at(lt, q(23.0), 640, 150, chip(0, 0, 'पार्वती', MC.red, 26));
    return g;
  }),
  // 2 title
  sc(24.88, 31.12, (lt, q) => {
    let g = bgPlain('#d6ecb8', '#7fbf6a') + tree(80, FL - 10, 0.7) + tree(880, FL - 10, 0.7) + sunFace(480, 110, 44);
    g += seated(PARV, 300, FL - 40, 0.42, false, { armF: -70, armB: -60, headTilt: 4, eyeOpen: lt > 1 ? 0.1 : 1 }, {}, MC.saffron) + glow(300, 250, 110, 0.5);
    g += linga(470, FL - 20, 0.9, true);
    g += rain(lt, 4, 30).replace(/#7fb2e6/g, '#9fd6ff');
    g += at(lt, q(29.12), 640, 300, T(0, 0, 'हरियाली तीज', 74, '#1d6b34'));
    return g + petals(lt, 11, 20, ['#2f9a4a', MC.pink]);
  }),
  // 3 Himavan, Mena, Parvati; Sati glow
  sc(31.12, 40.02, (lt, q) => {
    let g = bgPlain('#f8e7bf', '#c9a25e') + mountain(480, FL - 40, 1.2) + palace(480, FL - 10, 0.55);
    g += fig(HIMA, 300, FL + 44, 0.42, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
    g += fig(MENA, 380, FL + 48, 0.4, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
    g += fig(PARV, 590, FL + 48, 0.3, true, { armF: 8, armB: -6 });
    g += at(lt, q(31.6), 300, 130, chip(0, 0, 'हिमवान', MC.blue, 22));
    if (lt > q(34.6)) g += fade(prog(lt, q(34.6), q(35.6)) * 0.55, glow(780, 270, 130, 0.9) + fig(SATI, 780, 380, 0.4, false, { armF: 8, armB: -6 }));
    g += at(lt, q(35.8), 780, 130, chip(0, 0, 'सती', MC.red, 22));
    g += at(lt, q(38.45), 880, 400, shivFig(0, 0, 0.0001) + `<g transform="translate(0,0)">${shivFig(0, 0, 0.3, true, { armF: 8, armB: -6 })}</g>`);
    return g;
  }),
  // 4 Shiva meditates
  sc(40.02, 45.99, (lt, q) => {
    let g = bgNight(lt) + mountain(480, FL + 20, 1.6);
    g += glow(480, 290, 120 + 6 * Math.sin(lt * 2), 0.6);
    g += seated(SHIV, 480, FL - 80, 0.5, false, { armF: 30, armB: 20, eyeOpen: 0.1 }, {}, '#8a6a4a');
    g += `<g transform="translate(480,${FL - 80 - 0.5 * 150 + 0.5 * 150})"></g>`;
    g += `<g transform="translate(480,${FL - 80 + 75}) scale(.5)"><path d="M-22,-560 a22,22 0 1,0 20,-30 a17,17 0 1,1 -20,30Z" fill="#fff6d8" ${S(4)}/></g>`;
    g += at(lt, q(43.78), 700, 160, `<circle r="50" fill="none" stroke="${MC.cream}" stroke-width="4" stroke-dasharray="4 10"/>`);
    return g;
  }),
  // 5 Sati at Daksha's yajna
  sc(45.99, 56.27, (lt, q) => {
    let g = bgPlain('#f4d58c', '#c9a25e') + fire(480, FL + 40, 1.1, lt);
    g += seated(DAKSH, 190, FL - 30, 0.42, false, { armF: lt > q(46.5) ? -50 : 8, armB: -6, eyeOpen: blink(lt) }, {}, MC.maroon);
    const up = ease(prog(lt, q(50.27), q(52.5)));
    g += fade(1 - up * 0.7, fig(SATI, 790, FL + 44 - 150 * up, 0.42, true, { armF: lt > q(48) ? -60 : 8, armB: -6, headTilt: lt > q(47.5) ? 14 : 0 }));
    if (lt > q(50.27)) g += glow(790, lerp(300, 120, up), 90, 0.9 * (1 - up * 0.3));
    g += at(lt, q(52.3), 480, 90, chip(0, 0, 'शिव पुराण', MC.maroon, 24));
    return g;
  }),
  // 6 Sati reborn as Parvati
  sc(56.27, 66.43, (lt, q) => {
    let g = bgPlain('#f8e7bf', '#c9a25e') + mountain(740, FL - 40, 0.9);
    const b = lt < q(59.3);
    g += glow(300, 420, 120, b ? 0.7 : 0.2);
    if (b) g += `<g transform="translate(300,${FL})" opacity="${1 - prog(lt, q(58.7), q(59.3))}"><g transform="scale(${0.8 + 0.4 * ease(prog(lt, q(56.4), q(57.4)))})">${`<ellipse cy="0" rx="46" ry="30" fill="${MC.yellow}" ${S(4)}/><circle cx="34" cy="-18" r="22" fill="${PARV.skin}" ${S(3)}/>`}</g></g>`;
    else g += fade(prog(lt, q(59.3), q(60)), fig(PARV, 300, FL + 44, 0.42, false, { armF: -100, armB: -100, headTilt: 4, eyeOpen: blink(lt) }));
    g += seated(SHIV, 740, FL - 80, 0.3, true, { armF: 30, armB: 20, eyeOpen: 0.1 }, {}, '#8a6a4a') + glow(740, 380, 70, 0.5);
    if (lt > q(59.3)) g += at(lt, q(60.5), 520, 300, `<path d="M-90,0 Q0,-30 90,0" fill="none" stroke="${MC.red}" stroke-width="5" stroke-dasharray="3 9" stroke-linecap="round"/>` + heart(0, -40, 0.6));
    g += at(lt, q(64.83), 740, 200, qmark(0, 0, 1));
    return g;
  }),
  // 7 Mena worries
  sc(66.43, 79.81, (lt, q) => {
    let g = bgCourt(lt);
    g += fig(MENA, 200, FL + 44, 0.45, false, { armF: lt > q(69.64) ? -70 + sway(lt, 10, 4) : 8, armB: -6, headTilt: 6, eyeOpen: blink(lt) });
    g += fig(PARV, 700, FL + 44, 0.45, true, { armF: lt > q(76.39) ? -30 : 8, armB: lt > q(76.39) ? -30 : -6, headTilt: lt > q(76.39) ? -10 * Math.sin((lt - q(76.39)) * 7) : 0, eyeOpen: blink(lt + 1) });
    g += at(lt, q(66.9), 200, 180, bubbleDots(0, 0, 0.8));
    g += at(lt, q(70.0), 450, 190, `<g>${chip(0, 0, 'श्मशान', '#5a2a6a', 24)}</g>`);
    g += at(lt, q(73.6), 450, 300, `<g transform="translate(-60,0) scale(.5)">${palace(0, 0, 0.5)}</g>` + cross(-60, -20, 0.8)) + at(lt, q(74.4), 450, 300, `<g transform="translate(60,0)">${garland(0, 0, 24, 30)}</g>` + cross(70, 0, 0.8));
    g += at(lt, q(77.4), 700, 150, glow(0, 0, 70, 0.7) + trident(0, 60, 0.6));
    return g;
  }),
  // 8 Narada proposes Vishnu
  sc(79.81, 92.86, (lt, q) => {
    let g = bgCourt(lt);
    const nx = lerp(-60, 330, ease(prog(lt, q(79.9), q(83))));
    g += fig(NARAD, nx, FL + 44, 0.45, false, { armF: lt > q(85.52) ? -75 + sway(lt, 6, 3) : 8, armB: -6, legSwing: walk(lt, lt < q(83)), eyeOpen: blink(lt) });
    g += at(lt, q(83.3), 330, 160, chip(0, 0, 'नारद मुनि', MC.green, 22));
    g += fig(HIMA, 700, FL + 44, 0.45, true, { armF: lt > q(90.9) ? -100 : 8, armB: lt > q(90.9) ? -100 : -6, eyeOpen: blink(lt + 1) });
    g += at(lt, q(85.6), 520, 250, glow(0, 0, 100, 0.7) + fig(VISHN, 0, 100, 0.3, false, { armF: 8, armB: -6 }));
    g += at(lt, q(86.6), 520, 380, chip(0, 0, 'विष्णु', MC.blue, 22));
    g += at(lt, q(90.9), 700, 150, check(0, 0, 1.3));
    return g;
  }),
  // 9 Parvati heartbroken (folk tale)
  sc(92.86, 102.41, (lt, q) => {
    let g = bgNight(lt, 'stormg') + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#3d2216"/>` + `<rect x="620" y="150" width="200" height="260" rx="100" fill="#2a1840" ${S(5)}/>` + moon(720, 250, 40, 0.3);
    g += fig(PARV, 360, FL + 40, 0.5, false, { armF: 30, armB: -6, headTilt: 20, eyeOpen: lt > q(94.89) ? 0.3 : 1 });
    if (lt > q(94.89)) { const k = prog(lt, q(94.89), q(96.2)); g += `<g transform="translate(360,${220 + 40 * k}) rotate(${10 * k})">${heart(0, 0, 0.9)}<path d="M-6,-14 L6,0 L-6,12 L6,26" fill="none" ${S(3)}/></g>`; }
    g += at(lt, q(98.87), 480, 90, chip(0, 0, 'लोक कथा', MC.saffron, 26));
    return g;
  }),
  // 10 friend leads into forest
  sc(102.41, 114.32, (lt, q) => {
    let g = bgForest(lt);
    const go = lt > q(108.64) && lt < q(113.4);
    const x = lerp(220, 860, ease(prog(lt, q(108.64), q(113.6))));
    g += fig(PARV, x, FL + 44 + bob(lt, go), 0.43, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
    g += fig(FRIEND, x + 80 * (go ? 1 : 1), FL + 48 + bob(lt, go, 1), 0.4, true, { armF: lt > q(104.97) ? -60 + sway(lt, 8, 4) : 8, armB: -6, eyeOpen: blink(lt + 1) });
    g += at(lt, q(103.0), 340, 180, bubbleDots(0, 0, 0.7));
    if (lt > q(111.4)) g += tree(660, FL + 20, 0.9) + tree(790, FL + 10, 0.6);
    return g;
  }),
  // 11 Hartalika
  sc(114.32, 121.36, (lt, q) => {
    let g = bgForest(lt);
    g += fig(FRIEND, 380, FL + 44, 0.45, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + fig(PARV, 520, FL + 44, 0.45, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
    g += `<path d="M420,${FL - 120} Q450,${FL - 100} 480,${FL - 120}" fill="none" stroke="${MC.red}" stroke-width="4" stroke-dasharray="2 8" stroke-linecap="round"/>`;
    g += at(lt, q(114.6), 480, 90, T(0, 0, 'हरतालिका', 62, MC.red));
    g += at(lt, q(118.0), 250, 170, chip(0, 0, 'हर = ले जाना', MC.green, 24));
    g += at(lt, q(119.2), 710, 170, chip(0, 0, 'आलिका = सहेली', MC.saffron, 24));
    return g;
  }),
  // 12 sand shivalinga
  sc(121.36, 127.57, (lt, q) => {
    let g = bgPlain('#3a2a24', '#6b4a3a') + cave(480, FL + 10, 1.2);
    g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#6b4a3a"/>`;
    const k = prog(lt, q(122.3), q(124.8));
    g += `<g transform="translate(480,${FL + 20}) scale(${0.4 + 0.6 * ease(k)})" opacity="${k > 0 ? 1 : 0}">${linga(0, 0, 1.4, true)}</g>`;
    if (k > 0 && k < 1) for (let i = 0; i < 8; i++) g += `<circle cx="${480 + (i - 4) * 12}" cy="${FL - 90 + ((lt * 200 + i * 40) % 90)}" r="3" fill="#e9cf94"/>`;
    g += fig(PARV, 270, FL + 44, 0.45, false, { armF: lt > q(122) ? -40 + sway(lt, 10, 5) : 8, armB: -6, headTilt: 8, eyeOpen: blink(lt) });
    g += lt > q(124.82) ? glow(480, FL - 100, 130 * ease(prog(lt, q(124.82), q(126))), 0.8) : '';
    return g;
  }),
  // 13 seasons
  sc(127.57, 134.11, (lt, q) => {
    let g = bgPlain('#3a2a24', '#6b4a3a') + cave(480, FL + 10, 1.0);
    g += linga(650, FL + 30, 0.9, true);
    g += seated(PARV, 400, FL - 20, 0.42, false, { armF: -70, armB: -60, eyeOpen: 0.15 }, {}, MC.saffron);
    g += at(lt, q(127.7), 180, 110, sun(0, 0, 30, lt * 40)) + at(lt, q(128.5), 480, 100, cloud(0, 0, 0.9) + `<g transform="translate(0,20)">${rain(lt, 2, 0).replace('','')}</g>`) + at(lt, q(129.3), 780, 110, snowflake(0, 0, 1.4, lt * 30));
    if (lt > q(128.5) && lt < q(130)) g += `<g clip-path="none">` + Array.from({ length: 6 }, (_, i) => `<line x1="${430 + i * 22}" y1="${160 + ((lt * 300 + i * 30) % 80)}" x2="${424 + i * 22}" y2="${182 + ((lt * 300 + i * 30) % 80)}" stroke="#7fb2e6" stroke-width="4"/>`).join('') + `</g>`;
    g += at(lt, q(130.7), 230, 360, `<circle r="20" fill="${MC.red}" ${S(3)}/><circle cx="26" cy="6" r="18" fill="${MC.yellow}" ${S(3)}/>`);
    g += at(lt, q(132.0), 230, 450, leaf(0, 0, 0.8, 30, '#b8862a'));
    return g;
  }),
  // 14 leaves given up; Aparna
  sc(134.11, 143.69, (lt, q) => {
    let g = bgForest(lt);
    g += seated(PARV, 480, FL - 20, 0.46, false, { armF: -70, armB: -60, eyeOpen: 0.15 }, {}, MC.saffron) + glow(480, 330, 100, 0.4);
    const r = rnd(8);
    for (let i = 0; i < 8; i++) { const sp = 40 + r() * 30, y = ((lt * sp + i * 60) % 420) + 20, x = 120 + i * 100 + 15 * Math.sin(lt * 2 + i); g += leaf(x, y, 0.5, 40 * Math.sin(lt * 2 + i), '#b8862a'); }
    if (lt > q(134.5)) g += at(lt, q(134.6), 230, FL - 20, leaf(0, 0, 1.2, -20, MC.green)) + at(lt, q(135.6), 230, FL - 20, cross(0, -80, 0.8));
    g += at(lt, q(137.86), 480, 90, chip(0, 0, 'अपर्णा', MC.green, 34));
    g += at(lt, q(140.82), 740, 330, leaf(0, 0, 1.6, 10, MC.green) + cross(20, -30, 1));
    return g;
  }),
  // 15 years pass; river rises
  sc(143.69, 155.82, (lt, q) => {
    const night = Math.sin(lt * 1.4) > 0;
    let g = `<rect width="${W}" height="${H}" fill="${night ? '#2a2346' : '#f7d79a'}"/>` + (night ? moon(780, 120, 40, 0.3) : sun(780, 120, 36, lt * 30));
    g += `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#c9a25e"/>`;
    g += linga(560, FL + 20, 0.9, true) + seated(PARV, 400, FL - 20, 0.46, false, { armF: -70, armB: -60, eyeOpen: 0.15 }, {}, MC.saffron);
    const rise = ease(prog(lt, q(147.76), q(151.65)));
    if (lt > q(147.0)) { const wy = lerp(H, FL - 90, rise); g += `<path d="M0,${wy} ` + Array.from({ length: 10 }, (_, i) => `q48,${-14 * Math.sin(lt * 3 + i)} 96,0`).join(' ') + ` L${W},${H} L0,${H}Z" fill="#2f6fb5" opacity=".75" ${S(3)}/>`; }
    g += rain(lt, 6, lt > q(147.5) ? 30 : 0);
    g += at(lt, q(145.0), 480, 70, T(0, 0, '...', 50, MC.maroon));
    g += at(lt, q(152.4), 480, 120, glow(0, 0, 90, 0.7));
    return g;
  }),
  // 16 greenery
  sc(155.82, 164.35, (lt, q) => {
    let g = bgForest(lt);
    const k = ease(prog(lt, q(155.9), q(158.5)));
    for (let i = 0; i < 9; i++) g += `<ellipse cx="${60 + i * 110}" cy="${250 - 30 * (i % 3)}" rx="${70 * k}" ry="${40 * k}" fill="${i % 2 ? '#3da552' : MC.green}" ${S(3)}/>`;
    g += seated(PARV, 480, FL - 20, 0.46, false, { armF: -70, armB: -60, eyeOpen: lt > q(158.6) ? 1 : 0.15, headTilt: 0 }, {}, MC.saffron) + glow(480, 330, 120, 0.4);
    for (let i = 0; i < 6; i++) g += at(lt, q(157.6 + i * 0.35), 100 + i * 150, FL + 10 + (i % 2) * 40, lotus(0, 0, 0.3, 1));
    g += `<g opacity="${prog(lt, q(158.5), q(160))}"><path d="M400,${FL - 140} q8,8 16,0 M544,${FL - 140} q8,8 16,0" fill="none" stroke="${INK}" stroke-width="0"/></g>`;
    g += at(lt, q(161.4), 480, 80, chip(0, 0, 'हरियाली', '#1d6b34', 34));
    return g + petals(lt, 21, 20, ['#2f9a4a', '#7ad06a']);
  }),
  // 17 Shiva appears
  sc(164.35, 175.2, (lt, q) => {
    let g = bgForest(lt) + glow(700, 300, 40 + 150 * ease(prog(lt, q(164.4), q(166.8))), 0.9);
    g += seated(PARV, 260, FL - 20, 0.44, false, { armF: -70, armB: -60, headTilt: lt > q(169.94) ? 25 : 0, eyeOpen: lt > q(166) ? 1 : 0.15 }, {}, MC.saffron);
    const sx = lerp(980, 700, ease(prog(lt, q(165.6), q(168.4))));
    g += fade(prog(lt, q(164.6), q(166)), shivFig(sx, FL + 44, 0.5, true, { armF: lt > q(166.96) ? -60 + sway(lt, 6, 3) : 8, armB: -6, legSwing: walk(lt, lt < q(168.4)), eyeOpen: 1 }));
    g += at(lt, q(169.3), 560, 160, qmark(0, 0, 1.1));
    g += petals(lt, 5, 18);
    return g;
  }),
  // 18 "just you"
  sc(175.2, 180.05, (lt, q) => {
    let g = bgForest(lt) + glow(480, 280, 220, 0.5);
    g += fig(PARV, 330, FL + 44, 0.5, false, { armF: -100, armB: -100, headTilt: 18, eyeOpen: blink(lt) });
    g += shivFig(650, FL + 44, 0.5, true, { armF: lt > q(177.41) ? -80 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt + 1) });
    g += at(lt, q(175.6), 330, 120, heart(0, 0, 1.2));
    g += at(lt, q(177.5), 650, 120, check(0, 0, 1.2));
    return g + petals(lt, 14, 20);
  }),
  // 19 Sawan shukla tritiya, union
  sc(180.05, 189.31, (lt, q) => {
    let g = bgNight(lt) + moon(480, 150, 40, 0.12);
    g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
    g += fig(PARV, 380, FL + 44, 0.5, false, { armF: lt > q(185) ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
    g += shivFig(580, FL + 44, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }, { garland: lt > q(186) });
    g += glow(480, 300, 180 + 6 * Math.sin(lt * 2), 0.35);
    g += at(lt, q(181.65), 480, 58, chip(0, 0, 'सावन · तृतीया', MC.saffron, 28));
    g += at(lt, q(186.2), 480, 300, heart(0, 0, 1));
    return g + petals(lt, 17, 16);
  }),
  // 20 Himavan arrives in forest
  sc(189.31, 201.5, (lt, q) => {
    let g = bgForest(lt);
    const hx = lerp(-60, 330, ease(prog(lt, q(189.4), q(192.6))));
    g += fig(HIMA, hx, FL + 44, 0.45, false, { armF: lt > q(193) ? -60 : 8, armB: -6, legSwing: walk(lt, lt < q(192.6)), eyeOpen: blink(lt) });
    g += seated(PARV, 700, FL - 20, 0.44, true, { armF: -70, armB: -60, eyeOpen: blink(lt + 1) }, {}, MC.saffron) + glow(700, 330, 120, 0.5);
    g += at(lt, q(194.2), 520, 220, `<path d="M-40,40 L-40,-20 Q0,-50 40,-20 L40,40Z" fill="${MC.yellow}" ${S(3)} opacity="0"/>` + glow(0, 0, 60, 0.6) + `<path d="M-30,0 Q0,-30 30,0 Q0,30 -30,0Z" fill="${MC.cream}" ${S(3)}/><circle r="9" fill="${INK}"/>`);
    g += at(lt, q(199.0), 330, 150, qmark(0, 0, 1.1));
    return g;
  }),
  // 21 Parvati tells; wedding
  sc(201.5, 207.85, (lt, q) => {
    let g = bgForest(lt) + glow(480, 280, 200, 0.4);
    g += fig(PARV, 620, FL + 44, 0.46, true, { armF: -60 + sway(lt, 8, 4), armB: -6, eyeOpen: blink(lt) });
    g += fig(HIMA, 340, FL + 44, 0.46, false, { armF: lt > q(203.87) ? -80 : 8, armB: -6, eyeOpen: blink(lt + 1) });
    if (lt > q(203.87)) g += at(lt, q(204.2), 480, 170, glow(0, 0, 110, 0.7) + garland(0, 0, 54, 50)) + at(lt, q(205), 480, 300, shivFig(0, 0, 0.0001)) + at(lt, q(205), 800, FL + 44, shivFig(0, 0, 0.42, true, { armF: 8, armB: -6 }));
    return g + (lt > q(205) ? petals(lt, 3, 22) : '');
  }),
  // 22 two versions
  sc(207.85, 220.53, (lt, q) => {
    let g = bgPlain('#f7e2b0');
    g += at(lt, q(208.2), 270, 40, scroll(0, 0, 270, 120, 'शिव पुराण', [], MC.maroon));
    g += at(lt, q(209.2), 690, 40, scroll(0, 0, 270, 120, 'व्रत कथा', [], MC.green));
    if (lt > q(215.45)) {
      const nx = lerp(-60, 250, ease(prog(lt, q(215.45), q(216.8))));
      g += fig(NARAD, nx, FL + 40, 0.42, false, { armF: lt > q(217) ? -70 + sway(lt, 6, 3) : 8, armB: -6, legSwing: walk(lt, lt < q(216.8)), eyeOpen: blink(lt) });
      g += fig(PARV, 450, FL + 40, 0.42, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
      g += at(lt, q(217.6), 380, 280, cave(0, 0, 0.3) + `<g transform="translate(0,0)">${linga(0, 0, 0.001)}</g>`);
    }
    g += fade(prog(lt, q(212.0), q(213)) * (lt < q(215.4) ? 1 : 0), `<g transform="translate(270,300)">${fig(SHIV, 0, 0, 0.0001)}</g>`);
    if (lt > q(211.68) && lt < q(215.4)) g += at(lt, q(211.7), 270, 330, fig(PARV, 0, 120, 0.3, false, { armF: -70, armB: -60 }) + `<g transform="translate(80,40)">${cave(0, 0, 0.22)}</g>`);
    return g;
  }),
  // 23 brahmachari tests
  sc(220.53, 228.58, (lt, q) => {
    let g = bgForest(lt);
    const stick = `<g transform="translate(9,-160)"><line x1="0" y1="-130" x2="0" y2="150" ${S(8)}/><line x1="0" y1="-130" x2="0" y2="150" stroke="${MC.maroon}" stroke-width="5"/></g>`;
    g += fig(BRAHM, 250, FL + 44, 0.45, false, { armF: lt > q(223.86) ? -60 + sway(lt, 14, 6) : 8, armB: -6, eyeOpen: blink(lt) }, { handItem: stick });
    g += seated(PARV, 700, FL - 20, 0.44, true, { armF: -70, armB: -60, eyeOpen: blink(lt + 1) }, {}, MC.saffron) + glow(700, 330, 100, 0.4);
    g += at(lt, q(221.5), 250, 150, chip(0, 0, 'ब्रह्मचारी', MC.saffron, 24));
    g += at(lt, q(224.4), 480, 200, trident(0, 60, 0.6) + cross(40, -60, 0.8));
    return g;
  }),
  // 24 firm; Shiva reveals
  sc(228.58, 238.13, (lt, q) => {
    let g = bgForest(lt);
    const rev = ease(prog(lt, q(234.21), q(235.6)));
    g += fig(PARV, 700, FL + 44, 0.48, true, { armF: lt > q(228.8) && lt < q(234) ? -40 : 8, armB: lt > q(228.8) && lt < q(234) ? -40 : -6, headTilt: lt < q(234) ? -8 * Math.sin((lt - q(231.1)) * 6) * (lt > q(231.1) ? 1 : 0) : 0, eyeOpen: blink(lt) });
    g += fade(1 - rev, fig(BRAHM, 300, FL + 44, 0.48, false, { armF: 8, armB: -6 }));
    g += glow(300, 300, 40 + 170 * rev, 0.9 * (lt > q(234.21) ? 1 : 0));
    g += fade(rev, shivFig(300, FL + 44, 0.5, false, { armF: -60, armB: -6 }));
    g += at(lt, q(232.0), 520, 160, check(0, 0, 0.001 + 0)) + at(lt, q(231.3), 520, 200, `<g>${chip(0, 0, 'अटल', MC.red, 28)}</g>`);
    return g + (rev > 0.5 ? petals(lt, 13, 14) : '');
  }),
  // 25 compare scrolls
  sc(238.13, 248.09, (lt, q) => {
    let g = bgPlain('#f7e2b0');
    g += scroll(270, 70, 300, 200, 'शिव पुराण', [], MC.maroon) + scroll(690, 70, 300, 200, 'व्रत कथा', [], MC.green);
    g += at(lt, q(238.6), 690, 340, fig(VISHN, -110, 90, 0.2, false, { armF: 8, armB: -6 }) + fig(FRIEND, 0, 90, 0.2, false, { armF: 8, armB: -6 }) + `<g transform="translate(110,60) scale(.8)">${tree(0, 0, 0.3)}</g>`);
    g += at(lt, q(241.6), 270, 340, fig(VISHN, -60, 90, 0.2, false, { armF: 8, armB: -6 }) + fig(FRIEND, 60, 90, 0.2, false, { armF: 8, armB: -6 }) + cross(0, -40, 1.4));
    g += at(lt, q(244.5), 690, 440, check(0, 0, 1));
    return g;
  }),
  // 26 resolve
  sc(248.09, 253.4, (lt, q) => {
    let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 150, 54 + 3 * Math.sin(lt));
    g += seated(PARV, 480, FL - 20, 0.5, false, { armF: -70, armB: -60, eyeOpen: 1 }, {}, MC.saffron) + glow(480, 330, 150, 0.5);
    g += at(lt, q(248.4), 230, 330, scroll(0, 0, 0.001, 0.001, '', []) + `<g transform="scale(.5)">${scroll(0, 0, 220, 120, '', [], MC.maroon)}</g>`) + at(lt, q(248.4), 730, 330, `<g transform="scale(.5)">${scroll(0, 0, 220, 120, '', [], MC.green)}</g>`);
    g += at(lt, q(250.1), 480, 80, chip(0, 0, 'अटल निश्चय', MC.red, 30));
    return g;
  }),
  // 27 many births
  sc(253.4, 265.42, (lt, q) => {
    let g = bgNight(lt) + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#3d2216"/>`;
    for (let i = 0; i < 9; i++) g += at(lt, q(253.8 + i * 0.5), 80 + i * 100, FL + 20, fig(i % 2 ? PARV : { ...PARV, skin: '#eab88a' }, 0, 20, 0.22, false, { armF: -70, armB: -60 }));
    g += at(lt, q(256.6), 480, 190, shivFig(0, 0, 0.001) + glow(0, 0, 100, 0.5) + shivFig(0, 90, 0.26, false, { armF: 30, armB: 20, eyeOpen: 0.1 }));
    g += at(lt, q(260.32), 280, 290, badge(0, 0, '१०८', '', MC.red, 0.8));
    g += at(lt, q(262.2), 680, 290, badge(0, 0, '१०७', '', MC.green, 0.8));
    return g;
  }),
  // 28 counts differ
  sc(265.42, 271.87, (lt, q) => {
    let g = bgPlain('#f7e2b0');
    g += `<g transform="rotate(${6 * Math.sin(lt * 2)} 480 120)"><line x1="480" y1="60" x2="480" y2="440" ${S(6)}/><line x1="220" y1="130" x2="740" y2="130" ${S(7)}/></g>`;
    g += `<g transform="translate(0,${4 * Math.sin(lt * 2)})">${badge(270, 230, '१०८', '', MC.red, 0.8)}${badge(690, 230, '१०७', '', MC.green, 0.8)}</g>`;
    g += at(lt, q(267.0), 480, 330, T(0, 0, '≠', 70, MC.maroon, 'Hind'));
    g += fade(prog(lt, q(269.8), q(271.4)), cloud(480, 100, 1.6, '#cfd8e6'));
    return g;
  }),
  // 29 Sawan rain, green earth
  sc(271.87, 280.87, (lt, q) => {
    const k = ease(prog(lt, q(274.5), q(278)));
    let g = `<rect width="${W}" height="${H}" fill="url(#stormg)"/>` + [[150, 120, 1.6], [480, 90, 1.9], [800, 130, 1.6]].map(([x, y, s]) => cloud(x + 12 * Math.sin(lt + x), y, s, '#6a6a8a')).join('');
    g += `<rect x="0" y="${FL - 120}" width="${W}" height="${H}" fill="${k > 0.5 ? '#3da552' : '#b09060'}"/><rect x="0" y="${FL - 120}" width="${W}" height="${H}" fill="${MC.green}" opacity="${k * 0.8}"/>`;
    g += rain(lt, 3, 80);
    g += tree(150, FL - 80, 0.5 + 0.1 * k) + tree(820, FL - 80, 0.5 + 0.1 * k);
    for (let i = 0; i < 12; i++) g += `<path d="M${40 + i * 80},${FL + 30 + (i % 3) * 30} q4,${-30 * k} 10,${-46 * k} q-2,${20 * k} 6,${46 * k}" fill="${MC.leaf}" ${S(2)} opacity="${k}"/>`;
    g += at(lt, q(272.0), 480, 300, chip(0, 0, 'सावन', MC.blue, 34));
    g += at(lt, q(277.44), 480, 380, T(0, 0, 'हरियाली', 70, '#e8ffd0'));
    return g;
  }),
  // 30 date
  sc(280.87, 291.32, (lt, q) => {
    let g = bgPlain('#e9f0c8', '#7fbf6a') + tree(90, FL - 10, 0.7) + tree(870, FL - 10, 0.7);
    g += at(lt, q(281), 480, 90, `<rect x="-150" y="0" width="300" height="320" rx="20" fill="${MC.cream}" ${S(5)}/><rect x="-150" y="0" width="300" height="70" rx="20" fill="${MC.red}" ${S(5)}/>${T(0, 50, 'अगस्त २०२७', 38, MC.cream, 'Hind')}${T(0, 220, '४', 170, MC.maroon)}${T(0, 292, 'बुधवार', 40, INK, 'Hind')}` + `<circle cx="-70" cy="0" r="9" fill="${INK}"/><circle cx="70" cy="0" r="9" fill="${INK}"/>`);
    g += at(lt, q(285.33), 780, 220, `<g>${temple(0, 120, 0.35)}</g>` + chip(0, 160, 'अपना पंचांग', MC.saffron, 22));
    g += at(lt, q(286.3), 190, 250, sun(0, 0, 24, lt * 30) + `<g transform="translate(90,6)">${moon(0, 0, 24, 0.3)}</g>`);
    return g;
  }),
  // 31 women green, mehndi
  sc(291.32, 300.88, (lt, q) => {
    let g = bgPlain('#e9f0c8', '#7fbf6a') + tree(80, FL - 10, 0.7) + tree(890, FL - 10, 0.7);
    const os = [WA, WB, WC, WD];
    os.forEach((o, i) => { g += fade(prog(lt, q(291.4 + i * 0.5), q(291.9 + i * 0.5)), greenW(o, 290 + i * 130, FL + 44, 0.42, i > 1, { armF: lt > q(297.0) ? -70 + sway(lt, 8, 4 + i) : 8, armB: -6, eyeOpen: blink(lt + i) })); });
    g += at(lt, q(295.62), 840, 200, bangles(-35, 0, 1));
    g += at(lt, q(298.64), 140, 150, handHenna(0, 0, 0.7, prog(lt, q(298.9), q(300.5))));
    g += at(lt, q(298.9), 480, 90, chip(0, 0, 'मेंहदी', '#7a2a10', 28));
    return g + petals(lt, 23, 12, ['#2f9a4a', '#7ad06a']);
  }),
  // 32 swings
  sc(300.88, 311.1, (lt, q) => {
    let g = `<rect width="${W}" height="${H}" fill="#d6ecb8"/><rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#7fbf6a"/>` + swingTree(lt);
    g += swing(lt, 300, WA) + swing(lt, 520, WB, 1.5);
    g += greenW(WC, 700, FL + 40, 0.38, true, { armF: -40 + sway(lt, 10, 2.2), armB: -6 }) + greenW(WD, 800, FL + 44, 0.38, true, { armF: -60, armB: -6 });
    if (lt > q(303.64)) for (let i = 0; i < 3; i++) g += `<g opacity="${0.5 + 0.5 * Math.sin(lt * 3 + i)}">` + note(660 + i * 70, 300 - 20 * ((lt * 1.5 + i) % 2) - 20 * i, 0.9) + `</g>`;
    g += at(lt, q(307.5), 480, 60, chip(0, 0, 'झूला तीज', '#1d6b34', 30));
    return g + petals(lt, 7, 14, ['#2f9a4a', '#7ad06a']);
  }),
  // 33 puja
  sc(311.1, 316.2, (lt, q) => {
    let g = bgPlain('#f7e2b0') + glow(480, 260, 220, 0.4);
    g += linga(480, FL, 1.3, false) + at(lt, q(311.4), 330, 300, fig(PARV, 0, 140, 0.26, false, { armF: 8, armB: -6 }) + glow(0, 0, 60, 0.4));
    g += greenW(WA, 700, FL + 44, 0.42, true, { armF: -70, armB: -60, eyeOpen: blink(lt) });
    g += diya(380, FL + 60, 1.1, lt) + diya(590, FL + 60, 1.1, lt + 1);
    g += at(lt, q(314.4), 820, 300, `<ellipse rx="60" ry="16" fill="${MC.yellow}" ${S(4)}/><circle cx="-20" cy="-20" r="16" fill="${MC.red}" ${S(3)}/><circle cx="14" cy="-24" r="14" fill="${MC.saffron}" ${S(3)}/>`);
    return g + petals(lt, 30, 12);
  }),
  // 34 teej sawari
  sc(316.2, 326.75, (lt, q) => {
    let g = bgPlain('#f8e7bf', '#c9a25e') + palace(780, FL - 20, 0.6);
    const x = lerp(-250, 560, ease(prog(lt, q(316.4), q(325))));
    g += chariot(x, FL + 20, 0.8, lt) + fig(PARV, x - 10, FL - 90, 0.3, false, { armF: 8, armB: -6 }) + glow(x - 10, FL - 200, 70, 0.4);
    const go = lt < q(325);
    for (let i = 0; i < 4; i++) g += greenW([WA, WB, WC, WD][i], x - 110 - i * 60, FL + 56 + (i % 2) * 6 + bob(lt, go, i), 0.3, false, { armF: 8, armB: -6 });
    for (let i = 0; i < 6; i++) g += `<path d="M${40 + i * 160},60 l30,50 l-60,0Z" fill="${i % 2 ? MC.saffron : MC.green}" ${S(3)} opacity=".85"/>`;
    g += at(lt, q(323.38), 500, 150, chip(0, 0, 'जयपुर', MC.red, 30));
    return g + petals(lt, 40, 14);
  }),
  // 35 monsoon season, friends meet
  sc(326.75, 338.03, (lt, q) => {
    let g = `<rect width="${W}" height="${H}" fill="#cfe4f0"/>` + cloud(200, 100, 1.5, '#fff') + cloud(700, 80, 1.7, '#fff') + `<rect x="0" y="${FL - 80}" width="${W}" height="${H}" fill="#7fbf6a"/>`;
    g += lt < q(331.2) ? rain(lt, 12, 40) : '';
    for (let i = 0; i < 7; i++) g += `<path d="M${40 + i * 140},${FL + 40} q4,-30 10,-46 q-2,20 6,46" fill="${MC.leaf}" ${S(2)}/>`;
    g += at(lt, q(329.3), 480, 220, sun(0, 0, 40, lt * 30) + `<g transform="translate(40,-10)">${cloud(0, 0, 0.9, '#fff')}</g>`);
    const k = ease(prog(lt, q(333.4), q(337.4)));
    const os = [WA, WB, WC, WD];
    os.forEach((o, i) => { const left = i < 2; const sx = left ? -60 - i * 70 : 1020 + (i - 2) * 70, ex = left ? 400 + i * 60 : 560 + (i - 2) * 60; const x = lerp(sx, ex, k); g += greenW(o, x, FL + 44 + bob(lt, k > 0 && k < 1, i), 0.4, !left, { armF: k > 0.95 ? -70 : 8, armB: -6, eyeOpen: blink(lt + i) }); });
    return g;
  }),
  // 36 sakhis + sindhara
  sc(338.03, 350.34, (lt, q) => {
    let g = bgPlain('#f7e2b0') + tree(70, FL - 10, 0.6) + tree(890, FL - 10, 0.6);
    g += greenW(WA, 200, FL + 44, 0.4, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }) + greenW(WB, 290, FL + 48, 0.4, true, { armF: -70, armB: -60, eyeOpen: blink(lt + 1) });
    g += at(lt, q(338.5), 245, 150, heart(0, 0, 0.9, MC.pink));
    g += fig(MENA, 620, FL + 44, 0.44, true, { armF: lt > q(343.74) ? -55 : 8, armB: -6, eyeOpen: blink(lt) });
    g += fig(PARV, 830, FL + 44, 0.42, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
    const k = ease(prog(lt, q(343.8), q(345.6)));
    g += `<g transform="translate(${lerp(560, 740, k)},${FL - 10})" opacity="${lt > q(343.74) ? 1 : 0}"><ellipse rx="70" ry="22" fill="#b3541e" ${S(4)}/>` +
      at(lt, q(346.8), 0, -26, `<rect x="-46" y="-26" width="40" height="30" fill="${MC.red}" ${S(3)}/>`) + at(lt, q(347.4), 0, -26, `<g transform="translate(10,0)"><circle cx="0" cy="-10" r="14" fill="none" stroke="#2f9a4a" stroke-width="6"/><circle cx="20" cy="-10" r="14" fill="none" stroke="${MC.red}" stroke-width="6"/></g>`) + at(lt, q(348.0), 0, -30, `<path d="M-8,0 L8,0 L0,-30Z" fill="#7a2a10" ${S(3)} transform="translate(30,0)"/>`) + at(lt, q(348.8), 0, -30, `<circle cx="-14" cy="-6" r="12" fill="${MC.yellow}" ${S(3)}/>`) + `</g>`;
    g += at(lt, q(344.0), 480, 90, chip(0, 0, 'सिंधारा', MC.red, 32));
    return g;
  }),
  // 37 ghewar + lesson
  sc(350.34, 361.66, (lt, q) => {
    let g = bgPlain('#f7e2b0');
    if (lt < q(353.18)) {
      g += at(lt, q(350.5), 480, 320, ghewar(0, 0, 1.6)) + at(lt, q(351.0), 480, 110, chip(0, 0, 'घेवर', '#b3541e', 34));
    } else {
      g += sunFace(480, 110, 44) + glow(480, 360, 220, 0.5);
      g += seated(PARV, 480, FL - 20, 0.5, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron);
      g += diya(250, FL + 50, 1.3, lt) + diya(710, FL + 50, 1.3, lt + 1);
      g += at(lt, q(357.9), 480, 90, heart(0, 0, 1.2, MC.pink));
      g += petals(lt, 51, 12);
    }
    return g;
  }),
  // 38 next story: Krishna on Kaliya
  sc(361.66, 373.38, (lt, q) => {
    let g = bgWater(lt);
    g += at(lt, q(361.9), 480, 70, chip(0, 0, 'अगली कहानी', MC.yellow, 28));
    g += snake(500, 350 + 6 * Math.sin(lt * 2), 1.4, lt, '#3a7a4a', 5);
    const dance = lt > q(368.35);
    g += at(lt, q(364.19), 590, 150, fig(KRISH, 0, 100 + (dance ? -6 * Math.abs(Math.sin(lt * 6)) : 0), 0.2, false, { armF: dance ? -80 + 20 * Math.sin(lt * 6) : 8, armB: dance ? -60 : -6, legSwing: dance ? 15 * Math.sin(lt * 6) : 0 }));
    g += `<rect x="0" y="470" width="${W}" height="${H}" fill="#2f6fb5" opacity=".7"/>`;
    return g;
  }),
  // 39 Astika saves snakes
  sc(373.38, 382.9, (lt, q) => {
    let g = bgPlain('#3a2a24', '#6b4a3a') + fire(480, FL + 40, 1.3, lt);
    const saved = lt > q(375.4);
    for (let i = 0; i < 5; i++) { const a = prog(lt, q(373.5 + i * 0.5), q(375.3 + i * 0.5)); const x = 140 + i * 40 + 60 * a, y = lerp(60, 330, a * a); const up = saved ? ease(prog(lt, q(375.6), q(378))) : 0; g += snake(x + i * 20 + (saved ? 400 * up : 0), saved ? lerp(y, 120 + i * 40, up) : y, 0.25, lt + i, i % 2 ? MC.green : '#3a7a4a'); }
    g += fig(ASTIKA, 780, FL + 44, 0.4, true, { armF: lt > q(375) ? -90 + sway(lt, 5, 3) : 8, armB: -6, eyeOpen: blink(lt) });
    if (saved) g += glow(780, 260, 100, 0.6);
    const ov = prog(lt, q(379.2), q(380.2));
    g += fade(ov, `<rect width="${W}" height="${H}" fill="${MC.maroon}"/>`) + (ov > 0 ? at(lt, q(379.6), 480, 270, T(0, 0, 'नाग पंचमी', 80, MC.yellow)) : '');
    return g;
  }),
  // 40 comment question + Har Har Mahadev
  sc(382.9, 392.5, (lt, q) => {
    let g = bgPlain('#d6ecb8', '#7fbf6a') + tree(80, FL - 10, 0.7);
    if (lt < q(389.28)) {
      g += `<path d="M110,190 C250,170 400,170 520,190" fill="none" stroke="${MC.maroon}" stroke-width="18" stroke-linecap="round"/>` + swing(lt, 300, WA).replace(/190/g, '190');
      g += at(lt, q(383.4), 700, 200, bubbleDots(0, 0, 1.4) + heart(0, -80, 0.6, MC.pink));
      g += at(lt, q(387.4), 700, 400, `<rect x="-90" y="-36" width="180" height="70" rx="22" fill="${MC.cream}" ${S(4)}/>${T(0, 12, '💬', 40, INK, 'Hind')}`);
      g += at(lt, q(386.0), 700, 310, qmark(0, 0, 1.3));
    } else {
      g = bgPlain('#2a1840', '#3d2216') + glow(480, 280, 240, 0.6) + shivFig(480, FL + 40, 0.58, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + trident(760, FL + 40, 1.2) + at(lt, q(389.5), 480, 80, T(0, 0, 'हर हर महादेव', 62, MC.yellow)) + petals(lt, 61, 26);
    }
    return g;
  }),
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
