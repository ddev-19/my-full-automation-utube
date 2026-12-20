// @ts-nocheck
// Radha Ashtami episode scenes. Original Madhubani-style artwork; no on-screen sentences.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, bird, tree, prog, ease, lerp, clamp, cloud, palace, lotus, moon, temple, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  KRISH, ARJ, MUNI, QUEEN, MAN, WOMAN,
  book, frame, bgPlain, diya, bubble, scroll, fish,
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
const petals = (lt: number, seed = 3, n = 30) => {
  const r = rnd(seed); let g = '';
  for (let i = 0; i < n; i++) {
    const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph);
    g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="4" fill="${i % 2 ? MC.pink : MC.yellow}" stroke="${INK}" stroke-width="1.5" transform="rotate(${(lt * 90 + i * 40) % 360} ${x.toFixed(1)} ${y.toFixed(1)})"/>`;
  }
  return g;
};
const notes = (lt: number, x: number, y: number, seed = 2, n = 5) => {
  let g = ''; for (let i = 0; i < n; i++) { const p = ((lt * 0.5 + i / n) % 1); g += `<text x="${x + 30 * Math.sin(p * 6 + i)}" y="${y - p * 140}" font-size="30" fill="${MC.red}" opacity="${(1 - p).toFixed(2)}" font-family="NSB">${i % 2 ? '♪' : '♫'}</text>`; }
  return g;
};
const rays = (x: number, y: number, r: number, lt: number, n = 14) => { let g = ''; for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + lt * 0.3; g += `<line x1="${x + Math.cos(a) * r}" y1="${y + Math.sin(a) * r}" x2="${x + Math.cos(a) * (r + 40)}" y2="${y + Math.sin(a) * (r + 40)}" stroke="${MC.yellow}" stroke-width="5" stroke-linecap="round"/>`; } return g; };

// ---- cast ----
const RADHA = { female: true, skin: '#f0c8a0' };
const VRISH = { skin: '#d9915a', crown: 'king', beard: true, dhoti: MC.white, uttariya: MC.blue };
const KIRTI = { female: true, skin: '#e3a572' };
const BRAHMA = { skin: '#e0a06a', bun: true, bunColor: '#f4f1ea', beard: true, dhoti: MC.red, uttariya: MC.yellow };
const NANDA = { skin: '#c98a5a', beard: true, dhoti: MC.white, uttariya: MC.yellow };
const YASH = { female: true, skin: '#d9915a' };
const NARAD = { skin: MC.skinD, bun: true, beard: true, dhoti: MC.white, uttariya: MC.saffron };
const MAHA = { skin: '#c98a5a', crown: 'king', beard: true, dhoti: MC.green, uttariya: MC.saffron };
const VAMANA = { skin: '#d9915a', bun: true, dhoti: MC.saffron, uttariya: MC.white };
const veena = `<g transform="translate(9,-185) rotate(-28)"><line x1="-70" y1="0" x2="80" y2="0" stroke="${INK}" stroke-width="9"/><line x1="-70" y1="0" x2="80" y2="0" stroke="${MC.maroon}" stroke-width="5"/><circle cx="-76" cy="4" r="20" fill="${MC.saffron}" stroke="${INK}" stroke-width="4"/><circle cx="82" cy="4" r="16" fill="${MC.saffron}" stroke="${INK}" stroke-width="4"/></g>`;
const umbrellaItem = `<g transform="translate(9,-185)"><line x1="0" y1="-30" x2="0" y2="150" stroke="${INK}" stroke-width="6"/><path d="M-80,-30 Q0,-120 80,-30Z" fill="${MC.red}" stroke="${INK}" stroke-width="4"/></g>`;
const potItem = `<g transform="translate(9,-185) rotate(60)"><path d="M-26,-20 Q-30,40 0,44 Q30,40 26,-20Z" fill="${MC.cream}" stroke="${INK}" stroke-width="4"/><rect x="-30" y="-28" width="60" height="12" fill="${MC.maroon}" stroke="${INK}" stroke-width="3"/></g>`;

// ---- props ----
const babyF = (x: number, y: number, s: number, skin: string, open: number, dress = MC.yellow, flip = false, krish = false) =>
  `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><ellipse cx="0" cy="0" rx="46" ry="28" fill="${dress}" stroke="${INK}" stroke-width="4"/><path d="M-40,-4 Q0,22 40,-4" fill="none" stroke="${MC.red}" stroke-width="5"/>` +
  `<circle cx="34" cy="-20" r="24" fill="${skin}" stroke="${INK}" stroke-width="4"/>` +
  (open > 0.5 ? `<ellipse cx="42" cy="-24" rx="6" ry="7" fill="#fff" stroke="${INK}" stroke-width="2"/><circle cx="44" cy="-24" r="3" fill="${INK}"/>` : `<path d="M36,-24 Q42,-18 48,-24" fill="none" stroke="${INK}" stroke-width="3"/>`) +
  `<path d="M42,-10 Q46,-6 50,-11" fill="none" stroke="${MC.red}" stroke-width="3"/><circle cx="26" cy="-10" r="4" fill="${MC.pink}"/>` +
  (krish ? `<g transform="translate(30,-44) rotate(20)"><path d="M0,0 C8,-12 8,-28 0,-36 C-8,-28 -8,-12 0,0Z" fill="${MC.green}" stroke="${INK}" stroke-width="2"/><circle cy="-24" r="4" fill="${MC.blue}"/></g>` : `<path d="M30,-44 q6,-12 12,0" fill="none" stroke="${INK}" stroke-width="3"/>`) + `</g>`;
const cradle = (x: number, y: number, s: number, open: number, t: number) =>
  `<g transform="translate(${x},${y}) scale(${s}) rotate(${4 * Math.sin(t * 2)} 0 60)"><path d="M-130,40 Q0,100 130,40" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M-130,40 Q0,100 130,40" fill="none" stroke="${MC.maroon}" stroke-width="8" stroke-linecap="round"/>` +
  `<path d="M-110,-20 L110,-20 L90,50 Q0,70 -90,50Z" fill="${MC.red}" stroke="${INK}" stroke-width="5"/><path d="M-100,-10 L100,-10 L94,8 L-94,8Z" fill="url(#tri)"/>` +
  `<rect x="-112" y="-60" width="10" height="46" fill="${MC.maroon}" stroke="${INK}" stroke-width="3"/><rect x="102" y="-60" width="10" height="46" fill="${MC.maroon}" stroke="${INK}" stroke-width="3"/>` +
  babyF(-6, -22, 1.2, RADHA.skin, open, MC.cream) + `<path d="M-60,-28 Q0,-6 90,-28 L88,-4 Q0,18 -58,-4Z" fill="${MC.yellow}" stroke="${INK}" stroke-width="4"/></g>`;
const cow = (x: number, y: number, s: number, t: number, flip = false) =>
  `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><ellipse cx="0" cy="-70" rx="70" ry="38" fill="${MC.cream}" stroke="${INK}" stroke-width="4"/><path d="M-30,-86 q14,-14 26,0 q-4,16 -20,14z" fill="${MC.saffron}"/>` +
  [-44, -20, 26, 50].map((lx, i) => `<rect x="${lx - 7}" y="-40" width="14" height="${40 + 4 * Math.sin(t * 7 + i * 1.7)}" fill="${MC.cream}" stroke="${INK}" stroke-width="3"/>`).join('') +
  `<path d="M60,-84 L92,-98 L102,-70 L70,-56Z" fill="${MC.cream}" stroke="${INK}" stroke-width="4"/><circle cx="90" cy="-84" r="3.5" fill="${INK}"/><path d="M72,-98 q-8,-14 -2,-22 M88,-102 q4,-16 12,-18" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-68,-80 q-24,10 -20,40" fill="none" stroke="${INK}" stroke-width="4"/></g>`;
const hill = (cx: number, base: number, w: number, h: number, col = '#a9b86a') => `<path d="M${cx - w},${base} Q${cx - w * 0.3},${base - h} ${cx},${base - h} Q${cx + w * 0.3},${base - h} ${cx + w},${base}Z" fill="${col}" stroke="${INK}" stroke-width="4"/>`;
const hut = (x: number, y: number, s: number) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-50" y="-70" width="100" height="70" fill="#d9915a" stroke="${INK}" stroke-width="4"/><path d="M-66,-70 L0,-120 L66,-70Z" fill="${MC.red}" stroke="${INK}" stroke-width="4"/><rect x="-14" y="-44" width="28" height="44" fill="#4a2218" stroke="${INK}" stroke-width="3"/></g>`;
const bgDawn = (lt: number, ground = '#c9a25e') => `<rect width="${W}" height="${H}" fill="url(#dawn)"/>` + sunFace(780, 130, 44 + Math.sin(lt) * 2) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="${ground}"/><rect x="0" y="${FL - 44}" width="${W}" height="6" fill="${INK}"/>`;
const bgLake = (lt: number) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#dawn)"/>` + sunFace(160, 120, 40) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="${MC.leaf}"/><ellipse cx="560" cy="${FL - 10}" rx="360" ry="90" fill="${MC.blue}" stroke="${INK}" stroke-width="5"/>`;
  for (let i = 0; i < 4; i++) g += `<path d="M${330 + i * 110 + 10 * Math.sin(lt + i)},${FL - 10 + (i % 2) * 22} q20,-8 40,0 t40,0" fill="none" stroke="#bcd7f2" stroke-width="3"/>`;
  g += tree(60, FL - 30, 0.6) + tree(900, FL - 30, 0.55);
  return g;
};
const heart = (x: number, y: number, s: number, col = MC.pink) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,60 C-90,0 -70,-70 0,-30 C70,-70 90,0 0,60Z" fill="${col}" stroke="${INK}" stroke-width="5"/></g>`;
const cross = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/></g>`;
const pin = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,0 C-30,-40 -30,-80 0,-80 C30,-80 30,-40 0,0Z" fill="${MC.red}" stroke="${INK}" stroke-width="4"/><circle cy="-56" r="9" fill="${MC.cream}"/></g>`;
const fan = (x: number, y: number, s: number, t: number) => { let g = `<g transform="translate(${x},${y}) scale(${s})">`; for (let i = -4; i <= 4; i++) g += `<g transform="rotate(${i * 16 + 4 * Math.sin(t * 3 + i)})"><line x1="0" y1="0" x2="0" y2="-150" stroke="${INK}" stroke-width="4"/><ellipse cx="0" cy="-170" rx="20" ry="34" fill="${MC.green}" stroke="${INK}" stroke-width="3"/><ellipse cx="0" cy="-174" rx="10" ry="16" fill="${MC.blue}" stroke="${INK}" stroke-width="2"/><circle cx="0" cy="-174" r="5" fill="${MC.yellow}"/></g>`; return g + `</g>`; };
const peacock = (x: number, y: number, s: number, t: number) => `<g transform="translate(${x},${y}) scale(${s})">${fan(0, -60, 0.9, t)}<ellipse cx="0" cy="-50" rx="40" ry="28" fill="${MC.blue}" stroke="${INK}" stroke-width="4"/><path d="M30,-60 Q44,-96 56,-92" fill="none" stroke="${MC.blue}" stroke-width="12" stroke-linecap="round"/><circle cx="58" cy="-94" r="10" fill="${MC.blue}" stroke="${INK}" stroke-width="3"/><path d="M66,-94 l12,4 l-12,2z" fill="${MC.yellow}"/><line x1="-8" y1="-24" x2="-8" y2="0" stroke="${INK}" stroke-width="4"/><line x1="12" y1="-24" x2="12" y2="0" stroke="${INK}" stroke-width="4"/></g>`;
const murti = (x: number, y: number, s: number, dress = MC.yellow) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-30" width="260" height="30" fill="${MC.maroon}" stroke="${INK}" stroke-width="4"/>${glow(0, -200, 160, 0.5)}<g transform="translate(-60,0) scale(.5)">${figure({ ...RADHA, pose: { armF: 8, armB: -6 } })}</g><g transform="translate(60,0) scale(.5)">${figure({ ...KRISH, dhoti: dress, pose: { armF: 8, armB: -6 } })}</g></g>`;
const mandapFrame = (x: number, y: number, s: number) => lotus(x, y, s);
const stand = { armF: 8, armB: -6 };

// ---- scenes ----
// A 0–11.68 : Barsana dawn, closed-eyed baby, worried parents
const A = mk((lt) => {
  let g = bgDawn(lt) + hill(210, FL - 40, 230, 160) + hut(130, FL - 90, 0.8) + hut(820, FL - 40, 0.9) + tree(60, FL - 20, 0.5);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'बरसाना', MC.red, 26));
  g += cradle(480, FL - 20, 0.9, 0, lt);
  const w = lt > 9.4;
  g += fig(VRISH, 300, FL + 40, 0.44, false, { armF: w ? -110 + sway(lt, 10, 6) : -30, armB: w ? -90 : -6, headTilt: w ? 12 : 0, eyeOpen: blink(lt) });
  g += fig(KIRTI, 660, FL + 40, 0.44, true, { armF: w ? -110 + sway(lt, 10, 6) : -30, armB: w ? -90 : -6, headTilt: w ? -12 : 0, eyeOpen: blink(lt + 0.5) });
  if (lt > 3.4) g += notes(lt - 3.4, 480, 250) + petals(lt, 5, 22);
  if (lt > 5.6) g += at(lt, 5.6, 480, 250, T(0, 0, 'आँखें बंद', 30, MC.maroon, 'Hind'));
  if (lt > 9.4) g += at(lt, 9.5, 300, 160, T(0, 0, '?!', 56, MC.red)) + at(lt, 9.7, 660, 160, T(0, 0, '?!', 56, MC.red));
  return g;
});
// B 11.68–22.74 : close up cradle; folk tale; Radha Ashtami
const B = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 280, 300, 0.5 + 0.1 * Math.sin(lt * 2)) + cradle(480, 330, 1.7, 0, lt);
  g += at(lt, 0.5, 480, 56, chip(0, 0, 'लोक कथा', MC.saffron, 30));
  if (lt > 4.0) g += at(lt, 4.0, 480, 130, T(0, 0, 'राधा', 52, MC.red)) + lotus(150, 470, 0.9, ease(prog(lt, 4, 6))) + lotus(810, 470, 0.9, ease(prog(lt, 4.3, 6.3)));
  if (lt > 9.3) g += fade(prog(lt, 9.3, 9.8), `<rect x="180" y="40" width="600" height="110" rx="30" fill="${MC.cream}" stroke="${MC.red}" stroke-width="6"/>`) + at(lt, 9.4, 480, 120, T(0, 0, 'राधा अष्टमी', 62, MC.red));
  return g;
});
// C 22.74–31.78 : Ashtami of bright half, two weeks after Janmashtami
const C = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#nightg)"/>`;
  const r = rnd(8); for (let i = 0; i < 40; i++) g += `<circle cx="${(r() * W).toFixed(0)}" cy="${(20 + r() * 330).toFixed(0)}" r="${(1 + r() * 1.5).toFixed(1)}" fill="#fff" opacity="${(0.4 + 0.4 * Math.abs(Math.sin(lt * 2 + i))).toFixed(2)}"/>`;
  g += `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'भाद्रपद · शुक्ल पक्ष', MC.yellow, 24));
  g += at(lt, 0.7, 700, 170, moon(0, 0, 70, 0.28));
  g += at(lt, 0.9, 700, 290, chip(0, 0, 'राधा अष्टमी', MC.red, 26)) + fig(RADHA, 860, FL + 50, 0.34, true, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  if (lt > 5.3) {
    g += at(lt, 5.3, 260, 170, moon(0, 0, 70, 0.1)) + at(lt, 5.4, 260, 290, chip(0, 0, 'कृष्ण जन्माष्टमी', MC.blue, 24)) + fig(KRISH, 100, FL + 50, 0.34, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
    for (let i = 0; i < 14; i++) { const a = Math.PI * (1 - i / 13); g += at(lt, 5.6 + i * 0.17, 480 + 120 * Math.cos(a), 170, `<circle r="7" fill="${MC.yellow}" stroke="${INK}" stroke-width="2"/>`); }
    g += at(lt, 8.2, 480, 230, T(0, 0, '१४ दिन', 38, MC.yellow));
  }
  return g;
});
// D 31.78–42.70 : 8 Sept 2027, Wednesday, +-1 day
const D = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += `<g transform="translate(480,60)"><rect x="-190" y="0" width="380" height="380" rx="26" fill="${MC.cream}" stroke="${INK}" stroke-width="6"/><path d="M-190,26 Q-190,0 -164,0 L164,0 Q190,0 190,26 L190,90 L-190,90Z" fill="${MC.red}" stroke="${INK}" stroke-width="6"/>` +
    `<circle cx="-110" cy="0" r="12" fill="${MC.yellow}" stroke="${INK}" stroke-width="4"/><circle cx="110" cy="0" r="12" fill="${MC.yellow}" stroke="${INK}" stroke-width="4"/>` +
    (lt > 0.3 ? T(0, 66, 'सितंबर २०२७', 44, MC.cream) : '') + `</g>`;
  g += at(lt, 2.3, 480, 330, T(0, 0, '8', 190, MC.maroon, 'Hind'));
  g += at(lt, 4.4, 480, 505, chip(0, 0, 'बुधवार', MC.green, 30));
  if (lt > 6.4) g += at(lt, 6.4, 150, 260, `<path d="M60,0 L-40,0 M-10,-34 L-50,0 L-10,34" fill="none" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`) + at(lt, 6.6, 810, 260, `<path d="M-60,0 L40,0 M10,-34 L50,0 L10,34" fill="none" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`) + at(lt, 6.9, 150, 320, chip(0, 0, '−१ दिन', MC.blue, 22)) + at(lt, 7.1, 810, 320, chip(0, 0, '+१ दिन', MC.blue, 22));
  return g;
});
// E1 42.70–51.10 : Radhe-Krishna, Radhe-Shyam, Sita-Ram: Radha's name first
const E1 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(700, 260, 260, 0.5);
  g += at(lt, 0.3, 300, 100, T(0, 0, '?', 70, MC.red));
  g += at(lt, 1.7, 270, 170, chip(0, 0, 'राधे–कृष्ण', MC.red, 30)) + at(lt, 3.0, 270, 260, chip(0, 0, 'राधे–श्याम', MC.blue, 30)) + at(lt, 4.0, 270, 350, chip(0, 0, 'सीता–राम', MC.green, 30));
  const k = prog(lt, 5.6, 6.6);
  g += `<circle cx="610" cy="250" r="${120 * k + 1}" fill="url(#glowY)" opacity="${k}"/>`;
  g += fig(RADHA, 620, FL + 50, 0.5 + 0.04 * ease(k), false, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + fig(KRISH, 820, FL + 50, 0.5, true, { armF: -30 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt + 0.5) });
  g += at(lt, 5.8, 620, 120, chip(0, 0, 'पहले राधा', MC.red, 28));
  return g;
});
// E2 51.10–60.16 : "Radhe Radhe" greeting, who is Radha?
const E2 = mk((lt) => {
  let g = bgDawn(lt, MC.leaf) + hut(130, FL - 40, 0.9) + hut(850, FL - 40, 0.9) + tree(480, FL - 10, 0.55);
  const m = ease(prog(lt, 0.4, 3.4));
  const fo = lt > 3.2;
  g += fig(MAN, lerp(200, 350, m), FL + 50, 0.46, false, { armF: fo ? -100 : 8, armB: fo ? -100 : -6, legSwing: walk(lt, lt < 3.4), eyeOpen: blink(lt) });
  g += fig(WOMAN, lerp(760, 610, m), FL + 50, 0.46, true, { armF: fo ? -100 : 8, armB: fo ? -100 : -6, legSwing: 0, eyeOpen: blink(lt + 0.6) });
  g += at(lt, 3.5, 480, 90, chip(0, 0, 'राधे राधे', MC.red, 40));
  if (lt > 5.4) g += glow(480, 300, 150, 0.7 * prog(lt, 5.4, 6.2)) + at(lt, 5.5, 480, 340, T(0, 0, '?', 130, MC.maroon));
  return g;
});
// F1 60.16–68.94 : meaning of the name; devotion offered
const F1 = mk((lt) => {
  let g = bgPlain('#fbeed0') + glow(480, 330, 220, 0.6 + 0.1 * Math.sin(lt * 2));
  g += lotus(480, FL - 20, 1.7, ease(prog(lt, 0.2, 2.2)));
  g += fig(WOMAN, 210, FL + 50, 0.46, false, { armF: lt > 4.3 ? -100 : -30, armB: lt > 4.3 ? -100 : -6, eyeOpen: blink(lt) }, lt > 4.3 ? { handItem: lotusInHand } : {});
  g += fig(MAN, 750, FL + 50, 0.46, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 0.4) });
  g += at(lt, 0.4, 480, 80, T(0, 0, 'राधा', 64, MC.red));
  g += at(lt, 4.3, 480, 150, chip(0, 0, 'आराधना', MC.maroon, 34));
  if (lt > 5) g += petals(lt, 11, 14);
  return g;
});
// F2 68.94–76.53 : wholehearted; devotees' belief, not dictionary
const F2 = mk((lt) => {
  let g = bgPlain('#fbeed0');
  const hb = 1 + 0.05 * Math.sin(lt * 5);
  g += glow(480, 250, 260, 0.6) + heart(480, 220, 2.6 * hb) + lotus(480, 250, 0.9, 1);
  g += fig(WOMAN, 200, FL + 50, 0.46, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + fig(MAN, 760, FL + 50, 0.46, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 0.3) });
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'पूरे मन से', MC.red, 30));
  g += at(lt, 3.4, 480, 480, chip(0, 0, 'भक्तों की मान्यता', MC.green, 28));
  if (lt > 5.1) g += at(lt, 5.1, 820, 160, book(0, 0, 0.45, 0)) + at(lt, 5.5, 820, 170, cross(0, 0, 1.3));
  return g;
});
// G1 76.53–85.11 : highest form of bhakti; queen and friend
const G1 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + `<rect x="0" y="0" width="${W}" height="${FL}" fill="url(#dawn)"/>` + sunFace(480, 110, 50);
  const up = ease(prog(lt, 0.3, 3.6));
  g += `<path d="M300,${FL + 70} L480,${FL - 250 + (1 - up) * 0 + 60} L660,${FL + 70}Z" fill="#e7c98a" stroke="${INK}" stroke-width="5"/>`;
  g += glow(480, FL - 260, 170 * up + 1, 0.8) + lotus(480, FL - 160 - 20, 1.1, up) + fig(RADHA, 480, lerp(FL + 70, FL - 150, up), 0.42, false, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 170, 120, chip(0, 0, 'भक्ति', MC.red, 34)) + at(lt, 3.6, 170, 190, T(0, 0, '↑', 70, MC.red));
  g += at(lt, 6.0, 190, 380, chip(0, 0, 'रानी', MC.maroon, 34)) + at(lt, 7.2, 770, 380, chip(0, 0, 'सखी', MC.green, 34));
  if (lt > 6.0) g += fig(WOMAN, 780, FL + 60, 0.34, true, { armF: -50 + sway(lt, 8, 4), armB: -6 });
  return g;
});
// G2 85.11–91.56 : Ladli ji
const G2 = mk((lt) => {
  let g = bgDawn(lt, MC.leaf) + tree(80, FL - 10, 0.6) + tree(880, FL - 10, 0.6);
  g += glow(480, 330, 190, 0.6) + fig(RADHA, 480, FL + 50, 0.55, false, { armF: -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  [250, 330, 630, 710].forEach((x, i) => { g += fig(i % 2 ? KIRTI : WOMAN, x + 0, FL + 60, 0.32, x > 480, { armF: -60 + sway(lt, 10, 4 + i), armB: -6, eyeOpen: blink(lt + i) }); });
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'लाड़ली जी', MC.red, 38));
  if (lt > 3.9) g += heart(150, 200 - 20 * Math.sin(lt * 3), 0.5) + heart(810, 220 + 20 * Math.sin(lt * 3), 0.5) + at(lt, 3.9, 480, 150, chip(0, 0, 'सबकी दुलारी', MC.maroon, 28)) + petals(lt, 3, 16);
  return g;
});
// H 91.56–102.40 : Barsana hill village
const H_ = mk((lt) => {
  let g = bgDawn(lt, MC.leaf) + hill(480, FL - 40, 520, 380, '#c9d27a');
  g += temple(480, FL - 400, 0.28);
  for (const [x, y, s] of [[200, FL - 70, 0.8], [330, FL - 40, 0.9], [640, FL - 40, 0.9], [770, FL - 70, 0.8]]) g += hut(x, y, s);
  g += tree(60, FL - 10, 0.5) + tree(910, FL - 10, 0.5) + bird(300, 130, 0.4, Math.sin(lt * 5)) + bird(620, 100, 0.35, Math.cos(lt * 5));
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'बरसाना', MC.red, 40));
  if (lt > 4.0) g += at(lt, 4.0, 160, 160, chip(0, 0, 'मथुरा ज़िला', MC.blue, 22));
  [[200, FL - 190], [330, FL - 160], [640, FL - 160], [770, FL - 190]].forEach(([x, y], i) => { g += at(lt, 7.2 + i * 0.35, x, y, T(0, 0, 'राधे', 34, MC.red, 'Hind')); });
  return g;
});
// I 102.40–115.29 : Vrishabhanu with cows, Kirtida
const I = mk((lt) => {
  let g = bgDawn(lt, MC.leaf) + hut(850, FL - 40, 1) + tree(60, FL - 10, 0.55);
  g += fig(VRISH, 520, FL + 50, 0.5, false, { armF: -40 + sway(lt, 6, 2), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 520, 90, chip(0, 0, 'वृषभानु', MC.blue, 32));
  if (lt > 3.9) { g += at(lt, 4.0, 320, 150, chip(0, 0, 'गोपालक', MC.green, 26)); [0, 1, 2].forEach((i) => { const x = lerp(-120 - i * 150, 120 + i * 120, ease(prog(lt, 3.9, 7.5))); g += cow(x, FL + 40 + i * 14, 0.6, lt, false); }); }
  if (lt > 8.4) { const x = lerp(1050, 700, ease(prog(lt, 8.4, 10.4))); g += fig(KIRTI, x, FL + 50, 0.48, true, { armF: -40, armB: -6, legSwing: walk(lt, lt < 10.4), eyeOpen: blink(lt + 0.5) }); g += at(lt, 8.6, 740, 190, chip(0, 0, 'कीर्ति · कीर्तिदा', MC.red, 28)); }
  return g;
});
// J 115.29–125.53 : first version; Puranas; no child
const J = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 190, 200, 0.5) + book(480, 180, 1.0, 0.4);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'पहला रूप', MC.red, 28));
  g += at(lt, 2.3, 220, 170, chip(0, 0, 'पद्म पुराण', MC.maroon, 24)) + at(lt, 3.5, 760, 170, chip(0, 0, 'ब्रह्मवैवर्त पुराण', MC.maroon, 24));
  if (lt > 6.4) {
    g += fig(VRISH, 330, FL + 50, 0.46, false, { armF: 30, armB: -6, headTilt: 12, eyeOpen: 0.6 }) + fig(KIRTI, 630, FL + 50, 0.46, true, { armF: 30, armB: -6, headTilt: -12, eyeOpen: 0.6 });
    g += `<g opacity="${prog(lt, 6.4, 7.2)}"><g transform="translate(480,${FL + 10})"><path d="M-70,40 Q0,80 70,40" fill="none" stroke="${INK}" stroke-width="8"/><path d="M-56,-4 L56,-4 L46,44 Q0,56 -46,44Z" fill="none" stroke="${MC.red}" stroke-width="5" stroke-dasharray="8 8"/></g></g>`;
    g += at(lt, 7.0, 480, 330, chip(0, 0, 'संतान नहीं', MC.red, 28));
  }
  return g;
});
// K1 125.53–136.84 : Brahma tells Vrishabhanu; girl of light, Lakshmi's part
const K1 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#nightg)"/>`; const r = rnd(9); for (let i = 0; i < 50; i++) g += `<circle cx="${(r() * W).toFixed(0)}" cy="${(20 + r() * 380).toFixed(0)}" r="${(1 + r() * 1.5).toFixed(1)}" fill="#fff" opacity="${(0.4 + 0.4 * Math.abs(Math.sin(lt * 2 + i))).toFixed(2)}"/>`;
  g += `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += seated(VRISH, 230, FL - 20, 0.42, false, { armF: -30, armB: -6, headTilt: 8, eyeOpen: 0.3 }, {}, MC.saffron);
  g += at(lt, 1.8, 640, 330, glow(0, 0, 200, 0.8) + fig(BRAHMA, 0, 130, 0.5, true, { armF: -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }));
  g += at(lt, 2.0, 640, 90, chip(0, 0, 'ब्रह्मा', MC.yellow, 28));
  if (lt > 3.8) { const y = lerp(40, 330, ease(prog(lt, 3.8, 6.6))); g += glow(390, y, 80, 0.9) + `<g transform="translate(390,${y})"><path d="M0,-40 C16,-40 22,-20 0,0 C-22,-20 -16,-40 0,-40Z" fill="${MC.cream}" stroke="${MC.yellow}" stroke-width="4"/></g>` + lotus(390, y + 40, 0.5, 1); }
  if (lt > 7.0) g += at(lt, 7.0, 480, 480, chip(0, 0, 'लक्ष्मी का अंश', MC.yellow, 30)) + rays(390, 340, 70, lt, 12);
  return g;
});
// K2 136.84–141.07 : the day arrives, sunrise
const K2 = mk((lt) => {
  const k = ease(prog(lt, 0, 3.4));
  let g = `<rect width="${W}" height="${H}" fill="url(#dawn)"/>` + sunFace(780, lerp(FL + 20, 150, k), 60) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/><rect x="0" y="${FL - 44}" width="${W}" height="6" fill="${INK}"/>`;
  g += hut(200, FL - 40, 1.1) + hut(760, FL - 40, 1.1);
  g += at(lt, 0.4, 340, 90, chip(0, 0, 'भाद्रपद शुक्ल अष्टमी', MC.red, 30));
  g += fig(VRISH, 420, FL + 60, 0.4, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + fig(KIRTI, 540, FL + 60, 0.4, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 0.4) });
  return g + petals(lt, 7, 14);
});
// L 141.07–153.15 : second version; lake bath; sees something
const L = mk((lt) => {
  let g = bgLake(lt) + lotus(620, FL - 10, 0.9, 1) + lotus(500, FL + 10, 0.6, 1) + lotus(740, FL + 6, 0.7, 1);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'दूसरा रूप', MC.red, 30));
  const x = lerp(-60, 240, ease(prog(lt, 3.6, 7)));
  if (lt > 3.6) g += fig(VRISH, x, FL + 60, 0.46, false, { armF: lt > 10.6 ? -70 : 8, armB: -6, legSwing: walk(lt, lt < 7), eyeOpen: blink(lt) }) + at(lt, 5.0, 420, 190, chip(0, 0, 'सरोवर', MC.blue, 26));
  if (lt > 10.6) g += at(lt, 10.6, 240, 190, T(0, 0, '!', 80, MC.red));
  return g;
});
// M 153.15–163.75 : a girl on a lotus, soft light
const M = mk((lt) => {
  const gl = 0.45 + 0.4 * prog(lt, 6.1, 8) + 0.08 * Math.sin(lt * 3);
  let g = bgLake(lt) + glow(620, 300, 120 + 160 * prog(lt, 5.5, 8), gl) + lotus(620, FL - 20, 1.7, 1);
  g += babyF(620, FL - 112, 1.2, RADHA.skin, 1, MC.cream, true);
  g += fig(VRISH, 240, FL + 60, 0.46, false, { armF: -70, armB: -6, eyeOpen: blink(lt) });
  if (lt > 1.4) g += at(lt, 1.4, 620, 120, T(0, 0, '☺', 60, MC.red, 'Hind'));
  if (lt > 6.1) g += rays(620, 300, 130 + 10 * Math.sin(lt * 3), lt, 16);
  return g;
});
// N 163.75–173.74 : he lifts her, takes her home; named Radha
const N = mk((lt) => {
  let g = bgLake(lt);
  const k = ease(prog(lt, 0.6, 5.2));
  g += `<g transform="translate(0,0)">` + (lt < 0.8 ? lotus(620, FL - 20, 1.3, 1) : '') + `</g>`;
  const x = lerp(520, 780, k);
  g += fig(VRISH, x, FL + 60, 0.5, true, { armF: -60, armB: -6, legSwing: walk(lt, k < 1 && lt > 0.8), eyeOpen: blink(lt) });
  g += babyF(x - 78, FL - 120, 0.55, RADHA.skin, 1, MC.cream, true);
  if (lt > 5.3) g += hut(150, FL - 40, 1.2) + fig(KIRTI, 360, FL + 60, 0.48, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }) + at(lt, 5.3, 480, 110, chip(0, 0, 'राधा', MC.red, 56)) + petals(lt, 8, 18);
  return g;
});
// O1 173.74–183.88 : which version is right? both are kept
const O1 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += `<path d="M480,${FL + 30} L480,360 M480,360 L250,230 M480,360 L710,230" fill="none" stroke="#a0603a" stroke-width="16" stroke-linecap="round"/>`;
  g += lotus(250, 230, 0.9, 1) + cradle(710, 250, 0.6, 0, lt);
  g += at(lt, 0.4, 480, 120, T(0, 0, '?', 120, MC.red));
  if (lt > 4.6) g += fade(prog(lt, 4.6, 5.4), `<rect x="110" y="70" width="740" height="320" rx="40" fill="none" stroke="${MC.yellow}" stroke-width="8" stroke-dasharray="3 12" stroke-linecap="round"/>`) + glow(480, 230, 180, 0.35) + at(lt, 5.2, 480, 450, chip(0, 0, 'दोनों रूप', MC.red, 34));
  return g;
});
// O2 183.88–190.88 : in the lap vs on the lotus
const O2 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += `<rect x="0" y="0" width="480" height="${H}" fill="#f9e9c4"/><rect x="480" y="0" width="480" height="${H}" fill="#e6f0c8"/><line x1="480" y1="0" x2="480" y2="${H}" stroke="${INK}" stroke-width="6"/>`;
  g += seated(KIRTI, 240, FL - 10, 0.5, false, { armF: -20, armB: -6, eyeOpen: blink(lt) }, {}, MC.red) + babyF(330, FL - 40, 0.8, RADHA.skin, 0, MC.cream, true);
  g += at(lt, 0.4, 240, 100, chip(0, 0, 'माँ की गोद', MC.red, 28));
  if (lt > 3.3) g += `<rect x="480" y="${FL - 50}" width="480" height="${H}" fill="${MC.blue}"/>` + lotus(720, FL - 30, 1.5, ease(prog(lt, 3.3, 4.6))) + babyF(720, FL - 120, 0.9, RADHA.skin, 1, MC.cream, true) + at(lt, 3.5, 720, 100, chip(0, 0, 'कमल', MC.pink, 28)) + glow(720, FL - 160, 100, 0.5);
  return g;
});
// P 190.88–201.02 : mother's name differs; birthplace differs
const P = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 300, 200, 0.4);
  g += fig(KIRTI, 480, FL + 50, 0.5, false, { armF: -30, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'माता का नाम', MC.red, 28));
  g += at(lt, 1.5, 230, 230, scroll(0, 0, 220, 100, 'कीर्ति', [], MC.maroon)) + at(lt, 2.6, 730, 230, scroll(0, 0, 220, 100, '?', [], MC.maroon));
  if (lt > 5.6) g += fade(prog(lt, 5.6, 6.2), `<rect width="${W}" height="${H}" fill="#f7e2b0" opacity=".85"/>`) + at(lt, 5.8, 300, 360, pin(0, 0, 2)) + at(lt, 6.4, 660, 360, pin(0, 0, 2)) + at(lt, 7.2, 480, 140, chip(0, 0, 'जन्म की जगह?', MC.red, 36));
  return g;
});
// Q 201.02–209.51 : Barsana and Raval on a map of Braj
const Q = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#e8d6a2"/><rect x="40" y="40" width="880" height="460" rx="24" fill="${MC.cream}" stroke="${INK}" stroke-width="6"/>`;
  g += `<path d="M80,420 C240,330 340,470 500,340 C640,230 760,330 880,200" fill="none" stroke="${MC.blue}" stroke-width="36" stroke-linecap="round" opacity=".85"/><path d="M80,420 C240,330 340,470 500,340 C640,230 760,330 880,200" fill="none" stroke="#bcd7f2" stroke-width="6" stroke-dasharray="3 18" stroke-linecap="round"/>`;
  g += hill(250, 250, 130, 90, '#c9d27a');
  g += at(lt, 0.3, 250, 235, pin(0, 0, 1.4)) + at(lt, 0.4, 250, 300, chip(0, 0, 'बरसाना', MC.red, 26));
  g += at(lt, 1.3, 650, 330, pin(0, 0, 1.4)) + at(lt, 1.5, 650, 395, chip(0, 0, 'रावल', MC.blue, 26));
  g += at(lt, 2.2, 800, 440, chip(0, 0, 'गोकुल', MC.green, 20)) + at(lt, 3.0, 480, 110, chip(0, 0, 'ब्रज', MC.maroon, 34));
  return g;
});
// R 209.51–218.30 : traditions of devotion, not history dates
const R = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(300, 280, 200, 0.5) + book(300, 280, 1.2, 0.3) + lotus(300, 190, 0.6, 1);
  g += at(lt, 0.3, 300, 100, chip(0, 0, 'भक्ति की परंपराएँ', MC.maroon, 28));
  g += `<g transform="translate(680,280)"><rect x="-130" y="-120" width="260" height="240" rx="18" fill="${MC.cream}" stroke="${INK}" stroke-width="5"/><rect x="-130" y="-120" width="260" height="56" fill="${MC.red}" stroke="${INK}" stroke-width="5"/>${[0,1,2,3].map((i)=>`<line x1="-110" y1="${-40+i*40}" x2="110" y2="${-40+i*40}" stroke="${INK}" stroke-width="2"/>`).join('')}${[-60,0,60].map((x)=>`<line x1="${x}" y1="-64" x2="${x}" y2="110" stroke="${INK}" stroke-width="2"/>`).join('')}</g>`;
  if (lt > 5.1) g += at(lt, 5.1, 680, 280, cross(0, 0, 3)) + at(lt, 5.4, 680, 450, chip(0, 0, 'इतिहास की तारीख़ें', MC.red, 26));
  return g;
});
// S1 218.30–227.31 : Bhagavatam does not name Radha directly
const S1 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 260, 260, 0.5);
  g += at(lt, 0.2, 200, 200, T(0, 0, '!', 80, MC.red));
  g += at(lt, 3.7, 480, 250, book(0, 0, 1.6, 0.4)) + at(lt, 3.7, 480, 100, chip(0, 0, 'श्रीमद्भागवत', MC.maroon, 34));
  if (lt > 5.0) g += at(lt, 5.0, 480, 420, chip(0, 0, 'राधा', MC.pink, 36)) + fade(prog(lt, 5.4, 6.2), `<g transform="translate(480,420)"><line x1="-90" y1="0" x2="90" y2="0" stroke="${MC.red}" stroke-width="8"/></g>`) + at(lt, 6.2, 480, 490, chip(0, 0, 'सीधे नाम नहीं', MC.red, 24));
  return g;
});
// S2 227.31–240.87 : ras scene; one gopi taken apart; devotees see Radha
const S2 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#nightg)"/>`; const r = rnd(2); for (let i = 0; i < 60; i++) g += `<circle cx="${(r() * W).toFixed(0)}" cy="${(20 + r() * 330).toFixed(0)}" r="${(1 + r() * 1.5).toFixed(1)}" fill="#fff" opacity="${(0.4 + 0.4 * Math.abs(Math.sin(lt * 2 + i))).toFixed(2)}"/>`;
  g += moon(130, 100, 50, 0.9) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#3d2216"/>`;
  g += at(lt, 0.3, 200, 70, chip(0, 0, 'रास', MC.yellow, 34));
  const mv = ease(prog(lt, 3.7, 6.2));
  [200, 300, 660, 760].forEach((x, i) => { g += fig(i % 2 ? QUEEN : WOMAN, x, FL + 55, 0.38, x > 480, { armF: -60 + 25 * Math.sin(lt * 3 + i), armB: -60 - 25 * Math.sin(lt * 3 + i), eyeOpen: blink(lt + i) }); });
  g += fig(WOMAN, 130, FL + 70, 0.3, false, { armF: -60 + 25 * Math.sin(lt * 3), armB: -60 }) + fig(QUEEN, 910, FL + 70, 0.3, true, { armF: -60, armB: -60 + 25 * Math.sin(lt * 3) });
  const kx = lerp(440, 590, mv), gx = lerp(520, 710, mv);
  g += fig(KRISH, kx, FL + 40, 0.46, false, { armF: -50 + sway(lt, 8, 4), armB: -6, eyeOpen: blink(lt) });
  g += fig(RADHA, gx, FL + 40, 0.44, true, { armF: -70, armB: -6, eyeOpen: blink(lt + 0.3) });
  if (lt > 7.7) g += glow(gx, 300, 140 * prog(lt, 7.7, 8.7), 0.8) + at(lt, 8.0, 700, 60, chip(0, 0, 'एक ख़ास गोपी', MC.yellow, 28));
  if (lt > 10.5) g += at(lt, 10.5, 480, 480, chip(0, 0, 'टीकाकारों का संकेत', MC.pink, 26));
  return g;
});
// T 240.87–253.78 : Puranas; Jayadeva's Gita Govinda
const T_ = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(280, 280, 220, 0.45);
  g += book(220, FL - 50, 0.9, 0) + book(300, FL - 130, 0.9, 0) + book(250, FL - 210, 0.9, 0.5);
  g += at(lt, 0.3, 270, 70, chip(0, 0, 'पुराण', MC.maroon, 34));
  if (lt > 5.2) {
    g += fig(NARAD, 690, FL + 50, 0.5, true, { armF: -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }, { skin: '#e6b07c', handItem: veena });
    g += at(lt, 5.4, 690, 90, chip(0, 0, 'जयदेव', MC.red, 30)) + at(lt, 7.5, 690, 150, chip(0, 0, 'गीत-गोविंद', MC.green, 28)) + notes(lt, 690, 300);
  }
  return g;
});
// U 253.78–259.23 : back to the girl who kept eyes shut
const U = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 290, 260, 0.45) + cradle(480, 340, 1.5, 0, lt);
  g += at(lt, 0.4, 480, 80, T(0, 0, '↩', 60, MC.red));
  g += at(lt, 3.0, 480, 80, chip(0, 0, 'लोक कथा', MC.saffron, 34));
  return g;
});
// V 259.23–269.47 : Nanda and Yashoda bring baby Krishna
const V = mk((lt) => {
  let g = bgDawn(lt, '#c9a25e') + hut(870, FL - 40, 1.3);
  g += cradle(700, FL - 10, 0.8, 0, lt);
  g += fig(VRISH, 810, FL + 50, 0.42, true, { armF: -40, armB: -6, eyeOpen: blink(lt) }) + fig(KIRTI, 590, FL + 50, 0.42, false, { armF: -40, armB: -6, eyeOpen: blink(lt + 0.4) });
  const k = ease(prog(lt, 0.2, 6.2));
  const nx = lerp(-80, 360, k), yx = lerp(-210, 180, k);
  g += fig(NANDA, nx, FL + 50, 0.46, false, { armF: 8, armB: -6, legSwing: walk(lt, k < 1), eyeOpen: blink(lt) });
  g += fig(YASH, yx, FL + 50, 0.44, false, { armF: -50, armB: -6, legSwing: 0, eyeOpen: blink(lt + 0.7) });
  g += babyF(yx + 76, FL - 110, 0.55, '#2c5e9e', 1, MC.yellow, false, true);
  g += at(lt, 0.5, 280, 100, chip(0, 0, 'नंद बाबा', MC.blue, 26)) + at(lt, 1.6, 120, 170, chip(0, 0, 'यशोदा', MC.pink, 26));
  return g;
});
// W 269.47–277.48 : baby Krishna crawls to the cradle; she opens her eyes
const W_ = mk((lt) => {
  const open = lt > 4.73 ? 1 : 0;
  let g = bgPlain('#f7e2b0') + glow(640, 300, 200 + 100 * prog(lt, 4.7, 6), 0.4 + 0.5 * prog(lt, 4.7, 5.6)) + cradle(660, FL - 10, 1.0, open, lt);
  const k = ease(prog(lt, 0.4, 4.3));
  const x = lerp(120, 530, k);
  g += `<g transform="translate(${x},${FL + 10 - 8 * Math.abs(Math.sin(lt * 6 * (k < 1 ? 1 : 0)))})">${babyF(0, 0, 0.85, '#2c5e9e', 1, MC.yellow, false, true)}</g>`;
  g += at(lt, 0.3, 300, 100, T(0, 0, '→', 80, MC.maroon));
  if (lt > 4.73) g += rays(660, 270, 130, lt, 16) + at(lt, 4.8, 660, 90, chip(0, 0, 'आँखें खुलीं', MC.red, 32));
  return g;
});
// X 277.48–289.24 : the first sight was Krishna
const X = mk((lt) => {
  let g = bgPlain('#fbeed0') + glow(480, 300, 300, 0.5 + 0.1 * Math.sin(lt * 2));
  g += babyF(320, 410, 2.2, RADHA.skin, 1, MC.cream, false);
  g += babyF(680, 410, 2.2, '#2c5e9e', 1, MC.yellow, true, true);
  if (lt > 1.2) g += heart(480, 250 - 10 * Math.sin(lt * 3), 0.9 * (1 + 0.05 * Math.sin(lt * 6)));
  if (lt > 4.84) g += at(lt, 4.84, 760, 130, `<ellipse cx="0" cy="0" rx="120" ry="70" fill="${MC.cream}" stroke="${INK}" stroke-width="4"/>${fig(KRISH, 0, 60, 0.22, false, { armF: 8, armB: -6 })}<circle cx="-100" cy="90" r="12" fill="${MC.cream}" stroke="${INK}" stroke-width="3"/><circle cx="-130" cy="118" r="7" fill="${MC.cream}" stroke="${INK}" stroke-width="3"/>`);
  if (lt > 9.7) g += at(lt, 9.7, 480, 480, chip(0, 0, 'कृष्ण', MC.blue, 44));
  return g + (lt > 9.7 ? petals(lt, 4, 14) : '');
});
// Y 289.24–301.20 : Narada bows to the pair; belief, no proof
const Y = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(650, 360, 200, 0.5);
  g += `<ellipse cx="660" cy="${FL + 20}" rx="150" ry="30" fill="${MC.red}" stroke="${INK}" stroke-width="5"/>`;
  g += babyF(610, FL - 10, 1.0, RADHA.skin, 1, MC.cream, false) + babyF(720, FL - 10, 1.0, '#2c5e9e', 1, MC.yellow, true, true);
  const b = ease(prog(lt, 4.8, 6.0));
  g += fig(NARAD, 300, FL + 50, 0.5, false, { armF: lerp(-50, -105, b), armB: lerp(-6, -105, b), headTilt: 24 * b, eyeOpen: blink(lt) }, { handItem: lt > 4.8 ? '' : veena });
  g += at(lt, 0.3, 300, 100, chip(0, 0, 'नारद मुनि', MC.maroon, 30));
  if (lt > 4.8) g += at(lt, 5.0, 480, 160, chip(0, 0, 'प्रणाम', MC.red, 40)) + petals(lt, 6, 12);
  if (lt > 7.4) g += at(lt, 7.4, 720, 120, chip(0, 0, 'भक्तों की मान्यता', MC.green, 26));
  if (lt > 9.7) g += at(lt, 9.7, 820, 400, book(0, 0, 0.5, 0)) + at(lt, 10.0, 820, 410, cross(0, 0, 1.4));
  return g;
});
// Z 301.20–314.21 : Ladli Ji temple on the hill, steps
const Z = mk((lt) => {
  let g = bgDawn(lt, MC.leaf) + hill(480, FL + 20, 520, 480, '#c9d27a');
  g += temple(480, 270, 0.45);
  g += `<path d="M440,${FL + 20} L520,${FL + 20} L496,260 L464,260Z" fill="${MC.cream}" stroke="${INK}" stroke-width="4"/>`;
  for (let i = 0; i < 9; i++) g += `<line x1="${446 + i * 1.5}" y1="${FL + 4 - i * 48}" x2="${514 - i * 1.5}" y2="${FL + 4 - i * 48}" stroke="${INK}" stroke-width="3"/>`;
  g += at(lt, 0.3, 190, 90, chip(0, 0, 'बरसाना', MC.red, 30));
  if (lt > 6.6) g += at(lt, 6.6, 740, 70, chip(0, 0, 'श्री लाड़ली जी मंदिर', MC.maroon, 26));
  const n = lt > 3.5 ? 5 : 0;
  for (let i = 0; i < n; i++) { const p = ((lt - 3.5) * 0.06 + i * 0.19) % 1; g += fig([MAN, WOMAN, KIRTI, VRISH, MAN][i], lerp(472, 488, p) + (i % 2 ? 14 : -14), lerp(FL + 20, 300, p), 0.14 + 0.2 * (1 - p), false, { armF: -40, armB: -6, legSwing: 12 * Math.sin(lt * 7 + i) }); }
  if (lt > 10.2) g += at(lt, 10.2, 190, 300, chip(0, 0, 'सैकड़ों सीढ़ियाँ', MC.blue, 24));
  return g + petals(lt, 5, 10);
}, 0.05);
// AA 314.21–327.88 : abhishek with milk, flowers, songs; Vrindavan; the world
const AA = mk((lt) => {
  let g = bgPlain('#fbeed0', '#d9b46a') + `<rect x="0" y="0" width="${W}" height="${FL}" fill="#f7e2b0"/>`;
  g += murti(480, FL + 30, 1.3);
  const pour = prog(lt, 0.4, 2.0);
  g += fig(MAN, 190, FL + 50, 0.5, false, { armF: -85, armB: -6, eyeOpen: blink(lt) }, { handItem: potItem });
  if (lt > 0.6) for (let i = 0; i < 9; i++) { const p = ((lt * 1.4 + i / 9) % 1); g += `<ellipse cx="${300 + 130 * p + 8 * Math.sin(i)}" cy="${240 + 190 * p * p}" rx="6" ry="9" fill="#fff" stroke="${INK}" stroke-width="2" opacity="${pour}"/>`; }
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'अभिषेक · दूध-दही', MC.maroon, 28));
  if (lt > 3.1) g += petals(lt, 12, 26) + at(lt, 3.3, 230, 210, chip(0, 0, 'फूल', MC.pink, 26)) + notes(lt, 800, 300) + at(lt, 4.4, 800, 150, chip(0, 0, 'बधाई गीत', MC.red, 24));
  if (lt > 7.1) g += fade(prog(lt, 7.1, 7.7), `<rect width="${W}" height="${H}" fill="#f7e2b0"/>`) + at(lt, 7.3, 250, 330, temple(0, 0, 0.55)) + at(lt, 7.5, 250, 80, chip(0, 0, 'वृंदावन', MC.green, 30)) + at(lt, 7.8, 700, 330, temple(0, 0, 0.45));
  if (lt > 11.2) g += at(lt, 11.2, 480, 200, `<circle r="90" fill="${MC.blue}" stroke="${INK}" stroke-width="5"/><path d="M-60,-30 Q-20,-70 20,-50 Q50,-20 20,0 Q-20,10 -40,40Z" fill="${MC.leaf}" stroke="${INK}" stroke-width="3"/><path d="M30,20 Q60,10 70,40 Q50,70 30,50Z" fill="${MC.leaf}" stroke="${INK}" stroke-width="3"/>`) + at(lt, 11.4, 480, 340, chip(0, 0, 'दुनिया भर के भक्त', MC.blue, 26));
  return g;
});
// AB1 327.88–339.43 : fasting; home puja; bath, new clothes, bhajan, prasad
const AB1 = mk((lt) => {
  let g = bgPlain('#fbeed0', '#d9b46a');
  g += `<rect x="0" y="0" width="${W}" height="${FL}" fill="#f9e9c4"/>`;
  const dress = lt > 5.65 ? MC.red : MC.yellow;
  g += murti(620, FL + 20, 0.85, dress);
  g += at(lt, 0.3, 480, 66, chip(0, 0, 'व्रत', MC.green, 34));
  g += fig(WOMAN, 230, FL + 50, 0.5, false, { armF: lt > 2.4 && lt < 5.6 ? -85 : -30, armB: -6, eyeOpen: blink(lt) }, lt > 2.4 && lt < 5.6 ? { handItem: potItem } : {});
  if (lt > 2.4 && lt < 5.6) g += at(lt, 2.5, 330, 120, chip(0, 0, 'स्नान', MC.blue, 24));
  if (lt > 5.65) g += at(lt, 5.7, 330, 120, chip(0, 0, 'नए कपड़े', MC.red, 24));
  if (lt > 8.3) g += notes(lt, 760, 300) + fig(MAN, 880, FL + 50, 0.46, true, { armF: -50 + sway(lt, 10, 5), armB: -6, eyeOpen: blink(lt) }) + diya(780, FL + 20, 0.9, lt);
  if (lt > 9.4) g += at(lt, 9.4, 480, 480, `<ellipse rx="70" ry="20" fill="${MC.cream}" stroke="${INK}" stroke-width="4"/><circle cx="-26" cy="-14" r="14" fill="${MC.saffron}" stroke="${INK}" stroke-width="3"/><circle cx="14" cy="-18" r="14" fill="${MC.yellow}" stroke="${INK}" stroke-width="3"/><circle cx="40" cy="-8" r="12" fill="${MC.saffron}" stroke="${INK}" stroke-width="3"/>`) + at(lt, 9.5, 480, 400, chip(0, 0, 'प्रसाद', MC.maroon, 26));
  return g;
});
// AB2 339.43–345.60 : crowds at Barsana
const AB2 = mk((lt) => {
  let g = bgDawn(lt, MC.leaf) + hill(480, FL - 40, 520, 300, '#c9d27a') + temple(480, FL - 250, 0.3);
  const cs = [MAN, WOMAN, KIRTI, VRISH, NANDA, YASH, MAN, WOMAN, KIRTI];
  cs.forEach((o, i) => { const x = lerp(-80 - i * 30, 90 + i * 98, ease(prog(lt, 0.2 + i * 0.1, 2.8 + i * 0.1))); g += fig(o, x, FL + 40 + (i % 3) * 18, 0.34, i > 4, { armF: lt > 2.64 ? -120 + 15 * Math.sin(lt * 6 + i) : 8, armB: -6, legSwing: walk(lt, lt < 2.9, i), eyeOpen: blink(lt + i) }); });
  g += at(lt, 0.3, 480, 66, chip(0, 0, 'दूर-दूर से भक्त', MC.blue, 28)) + at(lt, 2.64, 480, 150, chip(0, 0, 'राधे-राधे', MC.red, 46));
  return g + petals(lt, 3, 16);
});
// AC1 345.60–352.57 : peacock dance custom
const AC1 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 300, 240, 0.4);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'एक ख़ास रिवाज़', MC.red, 28));
  const sp = Math.sin(lt * 4);
  g += fan(480, FL - 20, 1.6, lt) + fig(MAN, 480 + 10 * sp, FL + 50, 0.52, false, { armF: -100 + 20 * Math.sin(lt * 5), armB: -100 - 20 * Math.sin(lt * 5), legSwing: 14 * Math.sin(lt * 6), eyeOpen: blink(lt) }, { dhoti: MC.blue, uttariya: MC.green });
  if (lt > 1.9) g += at(lt, 1.9, 170, 260, chip(0, 0, 'मोर-नृत्य', MC.blue, 34));
  return g;
});
// AC2 352.57–359.66 : artists with feathers; peacock, friend of Radha-Krishna
const AC2 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + `<rect x="0" y="0" width="${W}" height="${FL}" fill="url(#dawn)"/>`;
  g += glow(480, 330, 200, 0.4) + fig(RADHA, 400, FL + 40, 0.42, false, stand) + fig(KRISH, 570, FL + 40, 0.42, true, stand) + peacock(480, FL + 40, 0.5, lt);
  [130, 250].forEach((x, i) => { g += fan(x, FL - 10, 0.8, lt + i) + fig(MAN, x + 8 * Math.sin(lt * 4 + i), FL + 50, 0.4, false, { armF: -100 + 20 * Math.sin(lt * 5 + i), armB: -100, legSwing: 12 * Math.sin(lt * 6 + i) }, { dhoti: MC.blue }); });
  [740, 850].forEach((x, i) => { g += fan(x, FL - 10, 0.8, lt + i + 2) + fig(MAN, x + 8 * Math.sin(lt * 4 + i + 1), FL + 50, 0.4, true, { armF: -100 + 20 * Math.sin(lt * 5 + i), armB: -100, legSwing: 12 * Math.sin(lt * 6 + i) }, { dhoti: MC.green }); });
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'ब्रज के कलाकार', MC.maroon, 26)) + at(lt, 2.9, 480, 140, chip(0, 0, 'राधा-कृष्ण का साथी मोर', MC.blue, 24));
  return g;
});
// AD 359.66–364.21 : midnight bath at Radha Kund
const AD = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#nightg)"/>`; const r = rnd(6); for (let i = 0; i < 50; i++) g += `<circle cx="${(r() * W).toFixed(0)}" cy="${(20 + r() * 300).toFixed(0)}" r="${(1 + r() * 1.5).toFixed(1)}" fill="#fff" opacity="${(0.4 + 0.4 * Math.abs(Math.sin(lt * 2 + i))).toFixed(2)}"/>`;
  g += moon(780, 100, 50, 0.9) + `<rect x="0" y="${FL - 80}" width="${W}" height="${H}" fill="#3d2216"/><ellipse cx="520" cy="${FL}" rx="360" ry="70" fill="${MC.blue}" stroke="${INK}" stroke-width="5"/>`;
  [0, 1, 2, 3, 4].forEach((i) => { g += diya(260 + i * 110 + 6 * Math.sin(lt * 2 + i), FL + 8 + (i % 2) * 14, 0.6, lt + i); });
  g += fig(MAN, 120, FL + 50, 0.42, false, { armF: lt > 2 ? -90 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'राधा कुंड', MC.yellow, 32)) + at(lt, 1.5, 480, 140, chip(0, 0, 'आधी रात', MC.pink, 26));
  return g;
});
// AE 364.21–375.41 : lesson - feeling over greatness; whoever loves most is named first
const AE = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 240, 0.4);
  const tilt = 14 * ease(prog(lt, 1.8, 3.6));
  g += at(lt, 0.3, 480, 66, chip(0, 0, 'एक छोटी-सी सीख', MC.maroon, 28));
  if (lt < 7.0) {
    g += `<line x1="480" y1="300" x2="480" y2="${FL - 20}" stroke="${INK}" stroke-width="10"/><g transform="translate(480,200) rotate(${tilt})"><line x1="-230" y1="0" x2="230" y2="0" stroke="${INK}" stroke-width="10"/>`;
    g += `<g transform="translate(-230,0) rotate(${-tilt})"><path d="M0,0 L-70,110 L70,110Z" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-80,110 Q0,150 80,110Z" fill="${MC.saffron}" stroke="${INK}" stroke-width="4"/><circle cx="0" cy="84" r="24" fill="${MC.yellow}" stroke="${INK}" stroke-width="4"/><path d="M-20,70 L-12,52 L0,66 L12,52 L20,70Z" fill="${MC.yellow}" stroke="${INK}" stroke-width="3"/></g>`;
    g += `<g transform="translate(230,0) rotate(${-tilt})"><path d="M0,0 L-70,110 L70,110Z" fill="none" stroke="${INK}" stroke-width="4"/><path d="M-80,110 Q0,150 80,110Z" fill="${MC.saffron}" stroke="${INK}" stroke-width="4"/>${heart(0, 70, 0.65)}</g></g>`;
    g += at(lt, 1.8, 250, 460, chip(0, 0, 'बड़ाई', MC.saffron, 26)) + at(lt, 2.6, 710, 460, chip(0, 0, 'भाव', MC.pink, 30));
  } else {
    g += fig(RADHA, 340, FL + 50, 0.55, false, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }) + fig(KRISH, 620, FL + 50, 0.55, true, { armF: -40, armB: -6, eyeOpen: blink(lt + 0.4) });
    g += at(lt, 7.1, 340, 125, chip(0, 0, '१', MC.red, 44)) + at(lt, 7.6, 620, 125, chip(0, 0, '२', MC.blue, 44)) + heart(480, 260 - 6 * Math.sin(lt * 4), 0.7) + petals(lt, 9, 14);
  }
  return g;
});
// AF1 375.41–381.41 : a king who returns to his people each year (teaser)
const AF1 = mk((lt) => {
  let g = bgDawn(lt, MC.leaf) + palace(160, FL - 40, 0.55) + tree(900, FL - 10, 0.5);
  const k = ease(prog(lt, 0.3, 2.4));
  g += fig(MAHA, lerp(160, 480, k), FL + 50, 0.52, false, { armF: -60 + sway(lt, 8, 3), armB: -6, legSwing: walk(lt, k < 1), eyeOpen: blink(lt) });
  [650, 730, 810, 890].forEach((x, i) => { g += fig([MAN, WOMAN, KIRTI, MAN][i], x, FL + 55, 0.34, true, { armF: -120 + 20 * Math.sin(lt * 5 + i), armB: -6, eyeOpen: blink(lt + i) }); });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'अगली कहानी', MC.red, 28));
  if (lt > 2.5) g += at(lt, 2.5, 480, 140, chip(0, 0, 'हर साल प्रजा से मिलने', MC.maroon, 26));
  return g + (lt > 2.5 ? petals(lt, 5, 12) : '');
});
// AF2 381.41–391.02 : Vamana asks three steps; steps cover sky and earth
const AF2 = mk((lt) => {
  const g0 = prog(lt, 4.9, 8.2);
  let g = bgDawn(lt, '#c9a25e');
  g += fig(MAHA, 700, FL + 50, 0.5, true, { armF: -60, armB: -6, eyeOpen: blink(lt) });
  const sc = lerp(0.26, 0.85, ease(g0));
  g += fig(VAMANA, 330, FL + 50, sc, false, { armF: lerp(-20, -80, g0), armB: -6, legSwing: lerp(0, 36, g0), eyeOpen: blink(lt) }, { handItem: umbrellaItem });
  g += at(lt, 0.3, 200, 66, chip(0, 0, 'वामन', MC.saffron, 30)) + at(lt, 2.0, 700, 66, chip(0, 0, 'तीन क़दम ज़मीन', MC.red, 28));
  if (lt > 5.3) { g += at(lt, 5.3, 130, FL + 20, `<ellipse rx="44" ry="14" fill="${MC.maroon}" opacity=".6"/><text y="6" text-anchor="middle" font-size="22" fill="${MC.cream}" font-family="NSB">१</text>`) + at(lt, 6.5, 150, 200, cloud(0, 0, 0.7) + `<text y="10" text-anchor="middle" font-size="26" font-family="NSB" fill="${MC.maroon}">२</text>`) + at(lt, 7.6, 820, 200, glow(0, 0, 80, 0.8) + `<text y="10" text-anchor="middle" font-size="30" font-family="NSB" fill="${MC.maroon}">३</text>`); }
  return g;
});
// AF3 391.02–399.21 : Mahabali gets the boon; Onam flower carpet
const AF3 = mk((lt) => {
  let g = bgDawn(lt, MC.leaf);
  const b = ease(prog(lt, 0.4, 1.4));
  g += fig(MAHA, 260, FL + 50, 0.52, false, { armF: lerp(8, -105, b), armB: lerp(-6, -105, b), headTilt: 18 * b, eyeOpen: blink(lt) });
  g += glow(700, 330, 160, 0.5) + fig(VAMANA, 760, FL + 50, 0.52, true, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.5, 480, 50, chip(0, 0, 'वरदान', MC.yellow, 30));
  if (lt > 3.3) {
    let p = `<g>`; const cols = [MC.red, MC.yellow, MC.saffron, MC.pink, MC.white];
    for (let ring = 4; ring >= 1; ring--) for (let i = 0; i < ring * 6; i++) { const a = (i / (ring * 6)) * Math.PI * 2; p += `<circle cx="${(Math.cos(a) * ring * 24).toFixed(1)}" cy="${(Math.sin(a) * ring * 11).toFixed(1)}" r="9" fill="${cols[(ring + i) % 5]}" stroke="${INK}" stroke-width="2"/>`; }
    p += `<circle r="12" fill="${MC.yellow}" stroke="${INK}" stroke-width="3"/></g>`;
    g += at(lt, 3.3, 480, FL + 40, p) + at(lt, 3.6, 480, 170, T(0, 0, 'ओणम', 90, MC.red)) + at(lt, 6.0, 480, 240, chip(0, 0, 'वामन और महाबली', MC.maroon, 26));
  }
  return g;
});
// AG 399.21–409.7 : next video, comment prompt, then Radhe Radhe
const AG = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 280, 0.5);
  if (lt < 7.58) {
    g += at(lt, 0.2, 480, 70, chip(0, 0, 'अगले वीडियो में · ओणम', MC.red, 28));
    g += seated(MAN, 300, FL - 20, 0.38, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + fig(WOMAN, 680, FL + 40, 0.42, true, { armF: -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt + 0.4) });
    g += at(lt, 1.9, 480, 200, bubble(0, 0, 'आपके यहाँ कैसे?', 360, 32));
    g += at(lt, 5.8, 480, 480, chip(0, 0, 'कमेंट करें', MC.green, 30));
  } else {
    g += fig(RADHA, 380, FL + 40, 0.56, false, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }) + fig(KRISH, 590, FL + 40, 0.56, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 0.4) });
    g += at(lt, 7.7, 480, 90, T(0, 0, 'राधे राधे', 66, MC.red)) + petals(lt, 7, 26);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 11.68, A], [11.68, 22.74, B], [22.74, 31.78, C], [31.78, 42.7, D], [42.7, 51.1, E1], [51.1, 60.16, E2],
  [60.16, 68.94, F1], [68.94, 76.53, F2], [76.53, 85.11, G1], [85.11, 91.56, G2], [91.56, 102.4, H_], [102.4, 115.29, I],
  [115.29, 125.53, J], [125.53, 136.84, K1], [136.84, 141.07, K2], [141.07, 153.15, L], [153.15, 163.75, M], [163.75, 173.74, N],
  [173.74, 183.88, O1], [183.88, 190.88, O2], [190.88, 201.02, P], [201.02, 209.51, Q], [209.51, 218.3, R], [218.3, 227.31, S1],
  [227.31, 240.87, S2], [240.87, 253.78, T_], [253.78, 259.23, U], [259.23, 269.47, V], [269.47, 277.48, W_], [277.48, 289.24, X],
  [289.24, 301.2, Y], [301.2, 314.21, Z], [314.21, 327.88, AA], [327.88, 339.43, AB1], [339.43, 345.6, AB2], [345.6, 352.57, AC1],
  [352.57, 359.66, AC2], [359.66, 364.21, AD], [364.21, 375.41, AE], [375.41, 381.41, AF1], [381.41, 391.02, AF2], [391.02, 399.21, AF3],
  [399.21, 409.7, AG],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
