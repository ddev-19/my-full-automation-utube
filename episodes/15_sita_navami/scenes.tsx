// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, bowShape, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, scroll, moon, temple, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  KRISH, MUNI, QUEEN, MAN, WOMAN,
  book, frame, bgCourt, bgForest, bgNight, bgPlain, diya, couch,
} from './mb3';
import { baby, plough, ox, mandap, JANAK, SITA, RAM, KING2, KING3, VISH } from './mb2';

// every scene fn gets `a` = absolute time (seconds in the whole video) and `lt` = local time
const mk = (start: number, fn: (a: number, lt: number) => string, push = 0.035) => ({ dur }: { t0: number; dur: number }) => {
  const f = useCurrentFrame();
  const lt = f / 30;
  return (
    <Stage dur={dur} push={push}>
      <g dangerouslySetInnerHTML={{ __html: defs() + xdefs() + fn(lt + start, lt) + frame() }} />
    </Stage>
  );
};
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="NSB" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (a: number, t: number, x: number, y: number, inner: string) => (a > t ? `<g transform="translate(${x},${y}) scale(${pop(a, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (a: number, on: boolean, k = 0) => (on ? 12 * Math.sin(a * 7 + k) : 0);
const petals = (a: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((a * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(a * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((a * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const heart = (x: number, y: number, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,30 C-50,-6 -30,-46 0,-20 C30,-46 50,-6 0,30Z" fill="${col}" ${S(4)}/></g>`;
const SITA_C = { ...SITA, skin: '#f0b27a' };
const URM = { female: true, skin: '#eab88a' };
const SUN = { female: true, skin: '#e6a974' };
const REDK = { ...KING3, dhoti: '#5a2a6a', uttariya: MC.maroon }; // Hiranyakashipu
const PRAH = { skin: '#e0a06a', dhoti: MC.yellow, uttariya: MC.green };
const SAGE2 = { ...MUNI, skin: '#cfa070', dhoti: MC.saffron, uttariya: MC.white };
const dawnField = (a: number) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#dawn)"/>` + sunFace(760, 190, 50 + Math.sin(a) * 2);
  g += `<path d="M0,300 Q240,270 480,290 T960,285 L960,${H} L0,${H}Z" fill="${MC.leaf}" ${S(3)}/><rect x="0" y="${FL - 60}" width="${W}" height="${H}" fill="#9a6a3a"/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M0,${FL - 30 + i * 28} Q480,${FL - 50 + i * 28} 960,${FL - 30 + i * 28}" fill="none" stroke="#6b4423" stroke-width="6"/>`;
  g += bird(130, 120, 0.5, Math.sin(a * 6)) + bird(220, 90, 0.4, Math.cos(a * 6));
  return g;
};
const furrow = (x1: number, x2: number, y = FL + 15) => `<path d="M${x1},${y} Q${(x1 + x2) / 2},${y + 10} ${x2},${y}" fill="none" stroke="#4a2c14" stroke-width="12" stroke-linecap="round"/>`;

// 1 plough moves then jolts to a stop
const A1 = mk(0, (a) => {
  const stop = 3.6;
  const x = a < stop ? lerp(120, 420, ease(prog(a, 0, stop))) : 420 + 6 * Math.sin((a - stop) * 40) * Math.max(0, 1 - (a - stop) * 2.5);
  let g = dawnField(a) + furrow(0, x);
  g += ox(x + 150, FL + 40, 0.7, a < stop ? a : 0) + plough(x + 20, FL + 40, 0.8);
  g += fig(MAN, x - 80, FL + 40, 0.4, false, { armF: -30, armB: -30, legSwing: walk(a, a < stop), eyeOpen: blink(a) });
  if (a > stop) g += at(a, stop + 0.2, x + 20, 190, `<path d="M-20,-30 L0,-60 L20,-30 M0,-60 L0,-10" fill="none" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`) + at(a, 4.4, x + 80, 240, glow(0, 0, 60, 0.8));
  return g;
});
// 2-3 Janak bends and clears the soil; no treasure
const A2 = mk(7.0, (a) => {
  let g = dawnField(a) + furrow(120, 700);
  const bend = ease(prog(a, 7.2, 8.2));
  g += fig(JANAK, 360, FL + 40, 0.5, false, { armF: lerp(8, -75, bend), armB: lerp(-6, -60, bend), headTilt: 18 * bend, eyeOpen: blink(a) });
  g += `<ellipse cx="520" cy="${FL + 20}" rx="${40 + 20 * prog(a, 8, 10)}" ry="14" fill="#5a3418" ${S(3)}/>`;
  if (a > 8.4 && a < 11.2) for (let i = 0; i < 6; i++) { const p = ((a * 1.4 + i * 0.2) % 1); g += `<circle cx="${480 + i * 14 + 30 * p}" cy="${FL - 10 - 70 * Math.sin(p * 3)}" r="6" fill="#5a3418"/>`; }
  if (a > 11.4) g += fade(prog(a, 11.4, 11.9), chest(660, FL - 6, 0.45)) + at(a, 11.9, 660, 250, `<path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="${MC.red}" stroke-width="14" stroke-linecap="round"/>`);
  return g;
});
function chest(cx, y, s = 1) {
  return `<g transform="translate(${cx},${y}) scale(${s})"><rect x="-120" y="-90" width="240" height="90" rx="8" fill="${MC.maroon}" ${S(5)}/><rect x="-110" y="-80" width="220" height="22" fill="url(#tri)"/><rect x="-14" y="-50" width="28" height="30" fill="${MC.yellow}" ${S(4)}/>${[-60, 0, 60].map((x) => `<circle cx="${x}" cy="-104" r="16" fill="${MC.yellow}" ${S(3)}/>`).join('')}</g>`;
}
// 4 baby in the furrow
const A4 = mk(13.4, (a) => {
  let g = dawnField(a) + furrow(100, 860);
  g += glow(480, FL - 20, 70 + 80 * prog(a, 14, 17), 0.3 + 0.5 * prog(a, 14, 17));
  g += `<g transform="translate(0,${6 * Math.sin(a * 2)})">${baby(480, FL + 8, 1.5)}</g>`;
  g += fig(JANAK, 250, FL + 40, 0.5, false, { armF: -70, armB: -60, headTilt: 16, eyeOpen: blink(a) });
  if (a > 16.2) g += at(a, 16.3, 480, 230, lotus(0, 0, 0.55, 1));
  return g;
});
// 5 she became Sita; Sita Navami
const A5 = mk(19.4, (a) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 150, 54 + 3 * Math.sin(a)) + glow(480, 300, 230, 0.4);
  g += fig(JANAK, 300, FL + 40, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(a) });
  g += fade(prog(a, 20.0, 21.4), fig(SITA_C, 600, FL + 40, 0.5, true, { armF: -40, armB: -6, eyeOpen: blink(a + 0.5) }));
  g += at(a, 25.9, 480, 320, T(0, 0, 'सीता नवमी', 64, MC.red)) + (a > 25.9 ? petals(a, 4, 22) : '');
  return g;
});
// 6 rewind: long ago
const A6 = mk(27.9, (a) => {
  const k = prog(a, 27.9, 34);
  let g = bgPlain('#e9dcb4', '#c9a25e') + `<g transform="translate(480,200) rotate(${-k * 300})">${sunFace(0, 0, 70)}</g>`;
  g += `<g opacity="${0.25 + 0.5 * k}">${temple(250, FL, 0.55)}${palace(740, FL, 0.5)}</g>`;
  for (let i = 0; i < 3; i++) g += cloud(180 + i * 300 + 30 * Math.sin(a + i), 90 + i * 40, 0.8, '#fff6e0');
  return g;
});
// 7 Mithila + Janak "Videha"
const A7 = mk(35.8, (a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(700, FL - 10, 0.7);
  g += at(a, 35.9, 480, 70, chip(0, 0, 'मिथिला', MC.red, 34));
  g += fade(prog(a, 36.3, 37.0), fig(JANAK, 300, FL + 40, 0.52, false, { armF: lerp(8, -60, prog(a, 37, 38)), armB: -6, eyeOpen: blink(a) }));
  if (a > 39.8) { const k = ease(prog(a, 39.8, 42)); g += `<g transform="translate(300,230)">${glow(0, 0, 90 * k, k)}<circle r="${40 * k}" fill="none" stroke="${MC.green}" stroke-width="5" stroke-dasharray="6 8"/></g>` + at(a, 40.5, 480, 120, chip(0, 0, 'विदेह', MC.saffron, 26)); }
  return g;
});
// 8 Janakpur
const A8 = mk(45.5, (a) => {
  let g = bgPlain('#fbe9c4', '#c9a25e') + sunFace(130, 100, 38) + temple(480, FL - 8, 0.8);
  g += at(a, 48.7, 480, 90, chip(0, 0, 'जनकपुर, नेपाल', MC.green, 26));
  g += fig(JANAK, 190, FL + 40, 0.46, false, { armF: -60 + sway(a, 6, 3), armB: -6, eyeOpen: blink(a) });
  return g;
});
// 9-10 scholarly Janak; sages; yajna and plough
const A9 = mk(52.1, (a) => {
  let g = bgForest(a);
  g += fig(JANAK, 420, FL + 40, 0.5, false, { armF: -50 + sway(a, 6, 3), armB: -6, eyeOpen: blink(a) });
  g += fig(MUNI, 720, FL + 40, 0.46, true, { armF: 8, armB: -6, eyeOpen: blink(a + 1) }) + fig(SAGE2, 830, FL + 50, 0.4, true, { armF: 8, armB: -6, eyeOpen: blink(a + 2) });
  g += book(220, 250, 0.5, 0.5);
  if (a > 56.9) g += at(a, 57, 590, 330, fire(0, 0, 0.5, a)) + (a > 60 ? at(a, 60.2, 220, 330, plough(0, 0, 0.6)) : '');
  return g;
});
// 11-12 Valmiki Ramayana; Janak tells Vishwamitra and Ram
const A11 = mk(65.4, (a) => {
  let g = bgForest(a) + book(480, 130, 0.7, 0.5 + 0.2 * Math.sin(a * 2));
  g += fig(JANAK, 200, FL + 40, 0.5, false, { armF: -60 + sway(a, 8, 3), armB: -6, eyeOpen: blink(a) });
  g += fade(prog(a, 70.8, 71.5), fig(VISH, 620, FL + 40, 0.46, true, { armF: 8, armB: -6, eyeOpen: blink(a) })) + fade(prog(a, 71.2, 71.9), fig(RAM, 760, FL + 40, 0.46, true, { armF: 8, armB: -6, eyeOpen: blink(a + 1) }));
  if (a > 74.5) g += at(a, 74.6, 200, 250, plough(0, 0, 0.55)) + at(a, 77.3, 330, 360, baby(0, 0, 0.7)) + (a > 77.3 ? glow(330, 340, 70, 0.6) : '');
  return g;
});
// 13 furrow line = Sita
const A13 = mk(80.8, (a) => {
  let g = dawnField(a);
  const k = ease(prog(a, 81, 85));
  g += `<path d="M60,${FL + 10} Q480,${FL + 28} ${60 + 840 * k},${FL + 6}" fill="none" stroke="#3a2010" stroke-width="14" stroke-linecap="round"/>` + plough(60 + 840 * k - 10, FL + 40, 0.7);
  if (a > 85.5) g += at(a, 85.6, 480, 200, T(0, 0, 'सीता', 90, MC.red)) + glow(480, 190, 150, 0.4);
  if (a > 88.4) g += fade(prog(a, 88.4, 88.9), `<g/>`);
  return g;
});
// 14 Janak takes her home
const A14 = mk(88.4, (a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(780, FL - 10, 0.6);
  const x = lerp(150, 600, ease(prog(a, 89.4, 93.0)));
  g += fig(JANAK, x, FL + 40, 0.52, false, { armF: -60, armB: -70, legSwing: walk(a, a > 89.4 && a < 93), eyeOpen: blink(a) });
  g += `<g transform="translate(${x + 26},${FL - 150})">${baby(0, 0, 0.5)}</g>`;
  g += heart(x + 20, FL - 290 - 6 * Math.sin(a * 3), 0.6);
  return g;
});
// 15 Sunayana
const A15 = mk(93.3, (a) => {
  let g = bgCourt(a);
  g += fig(SUN, 420, FL + 40, 0.52, false, { armF: -70 + sway(a, 5, 2), armB: -60, headTilt: 8, eyeOpen: blink(a) }) + `<g transform="translate(450,${FL - 160})">${baby(0, 0, 0.55)}</g>`;
  g += fig(JANAK, 640, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(a + 1) });
  g += at(a, 94.0, 420, 100, chip(0, 0, 'रानी सुनयना', MC.red, 24));
  return g;
});
// 16 Urmila and Sita play
const A16 = mk(98.4, (a) => {
  let g = bgPlain('#e9f0c8', MC.leaf) + tree(90, FL - 20, 0.7) + tree(870, FL - 20, 0.7);
  const j = (k) => 12 * Math.abs(Math.sin(a * 3 + k));
  g += fig(SITA_C, 380, FL + 50 - j(0), 0.3, false, { armF: -90 + sway(a, 20, 5), armB: -80, eyeOpen: blink(a) });
  g += fig(URM, 560, FL + 50 - j(2), 0.27, true, { armF: -90 + sway(a, 20, 5, 1), armB: -80, eyeOpen: blink(a + 1) });
  g += `<circle cx="470" cy="${FL - 120 - 60 * Math.abs(Math.sin(a * 2.2))}" r="18" fill="${MC.red}" ${S(3)}/>`;
  g += at(a, 98.6, 330, 130, chip(0, 0, 'सीता', MC.red, 22)) + at(a, 101.4, 640, 130, chip(0, 0, 'उर्मिला', MC.blue, 22));
  return g;
});
// 17 palace changes: Janak leaves court to watch the child
const A17 = mk(106.4, (a) => {
  let g = bgCourt(a) + glow(480, 200, 240, 0.25 + 0.2 * Math.sin(a * 2));
  const go = ease(prog(a, 111.8, 114.5));
  g += seated(JANAK, 200, FL - 30, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(a) }, {}, MC.maroon);
  if (a > 111.4) g += fig(JANAK, lerp(200, 700, go), FL + 40, 0.46, false, { armF: 8, armB: -6, legSwing: walk(a, go < 1), eyeOpen: blink(a) });
  g += fig(SITA_C, 800, FL + 50, 0.3, true, { armF: -70 + sway(a, 15, 5), armB: -6, eyeOpen: blink(a + 1) });
  if (a > 107) g += at(a, 107.2, 480, 100, heart(0, 0, 0.9));
  return g;
});
// 18-19 loving father, calm Sita
const A18 = mk(116.4, (a) => {
  let g = bgPlain('#ffe3b0', MC.saffron) + glow(480, 300, 260, 0.5);
  g += fig(JANAK, 340, FL + 40, 0.52, false, { armF: -30, armB: -6, headTilt: 6, eyeOpen: blink(a) });
  g += fig(SITA_C, 600, FL + 55, 0.33, true, { armF: 10, armB: -6, eyeOpen: blink(a + 1) });
  g += at(a, 118.5, 470, 150, heart(0, 0, 1.0)) + at(a, 117.0, 150, 150, book(0, 0, 0.35));
  return g;
});
const A19 = mk(121.7, (a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 260, 220, 0.5);
  g += fig(SITA_C, 480, FL + 45, 0.46, false, { armF: lerp(10, -90, prog(a, 121.8, 123.4)), armB: lerp(-6, -90, prog(a, 121.8, 123.4)), headTilt: 0, eyeOpen: blink(a) });
  g += at(a, 122.8, 760, 190, lotus(0, 0, 0.5)) + at(a, 124.6, 200, 190, `<g>${glow(0, 0, 70, 0.7)}<path d="M-40,40 L0,-50 L40,40Z" fill="${MC.saffron}" ${S(4)}/></g>`);
  return g;
});
// 20 Janaki
const A20 = mk(127.4, (a) => {
  let g = bgPlain('#f7e2b0') + palace(840, FL - 10, 0.5);
  [MAN, WOMAN, { ...MAN, beard: true }].forEach((p, i) => { g += fig(p, 110 + i * 100, FL + 50, 0.34, false, { armF: i % 2 ? -90 + sway(a, 15, 4, i) : 8, armB: -6, eyeOpen: blink(a + i) }); });
  g += fig(SITA_C, 520, FL + 45, 0.42, false, { armF: 8, armB: -6, eyeOpen: blink(a) }) + fig(JANAK, 680, FL + 40, 0.5, true, { armF: -50, armB: -6, eyeOpen: blink(a + 1) });
  g += at(a, 130.5, 520, 110, chip(0, 0, 'जानकी', MC.red, 34));
  g += at(a, 131.3, 600, 180, heart(0, 0, 0.7));
  return g;
});
// 22 Shiva's bow, strong kings fail
const bowStand = (x, y, s, broken = 0, bend = 0) => `<g transform="translate(${x},${y})"><rect x="-150" y="-10" width="300" height="26" rx="8" fill="${MC.maroon}" ${S(4)}/><g transform="translate(0,-30) scale(${s})">${bowShape(330, 110, bend, broken)}</g></g>`;
const A22 = mk(133.2, (a) => {
  let g = bgCourt(a) + glow(480, 330, 190, 0.35);
  g += bowStand(480, FL - 10, 0.9);
  if (a > 133.6) g += at(a, 133.7, 480, 110, chip(0, 0, 'शिव का धनुष', MC.blue, 26));
  const st = a > 139.5;
  g += fig(KING2, 260, FL + 40, 0.46, false, { armF: st ? -50 + sway(a, 12, 8) : 8, armB: st ? -60 : -6, headTilt: st ? 10 : 0, eyeOpen: blink(a) });
  g += fig(KING3, 700, FL + 40, 0.46, true, { armF: st ? -50 + sway(a, 12, 8, 1) : 8, armB: st ? -60 : -6, headTilt: st ? 10 : 0, eyeOpen: blink(a + 1) });
  if (st) for (let i = 0; i < 3; i++) g += at(a, 140.4 + i * 0.5, 330 + i * 150, 190 - (i % 2) * 20, `<path d="M-14,-10 Q0,-26 14,-10 M-14,6 Q0,-10 14,6" fill="none" stroke="${MC.red}" stroke-width="4"/>`);
  return g;
});
// 23 child Sita nudges the bow; Janak astonished
const A23 = mk(144.4, (a) => {
  let g = bgCourt(a);
  const push = ease(prog(a, 146.5, 149.8));
  g += `<g transform="translate(${lerp(560, 440, push)},0)">${bowStand(0, FL - 10, 0.7)}</g>`;
  g += fig(SITA_C, 680, FL + 55, 0.3, true, { armF: lerp(10, -75, push), armB: -60, eyeOpen: blink(a) });
  g += fig(JANAK, 190, FL + 40, 0.5, false, { armF: a > 151.9 ? -100 : 8, armB: a > 151.9 ? -100 : -6, headTilt: a > 151.9 ? -8 : 0, eyeOpen: 1 });
  if (a > 151.9) g += at(a, 152.0, 190, 130, `<g><text x="0" y="0" text-anchor="middle" font-family="NSB" font-weight="800" font-size="70" fill="${MC.red}">!</text></g>`) + at(a, 152.0, 270, 150, `<g/>`);
  return g;
});
// 24-25 condition, kings return empty-handed
const A24 = mk(153.9, (a) => {
  let g = bgCourt(a);
  g += seated(JANAK, 220, FL - 30, 0.46, false, { armF: -50, armB: -6, eyeOpen: blink(a) }, {}, MC.maroon);
  g += glow(220, 150, 80 * prog(a, 154.2, 155.5), 0.8) + at(a, 155.0, 220, 100, heart(0, 0, 0.7));
  g += bowStand(640, FL - 10, 0.6);
  g += at(a, 158.0, 640, 200, chip(0, 0, 'जो धनुष चढ़ाए', MC.red, 24));
  if (a > 160.3) { const k = prog(a, 160.3, 165.2); [KING2, KING3, REDK].forEach((o, i) => { g += fig(o, lerp(520 - i * 20, -140, ease(k) ) + 0, FL + 40, 0.42, true, { armF: 14, armB: 12, legSwing: walk(a, k < 1, i), headTilt: 14, eyeOpen: blink(a + i) }); }); }
  return g;
});
// 26 Ram breaks the bow
const A26 = mk(165.9, (a) => {
  let g = bgCourt(a);
  const lift = ease(prog(a, 166.2, 167.2)), br = ease(prog(a, 168.0, 169.0));
  g += fig(RAM, 330, FL + 40, 0.52, false, { armF: lerp(8, -110, lift), armB: lerp(-6, -100, lift), eyeOpen: blink(a) });
  g += `<g transform="translate(330,${lerp(FL - 20, 150, lift)})"><g transform="scale(0.7)">${bowShape(330, 110, br > 0 ? 0 : lift * 0.3, br)}</g></g>`;
  g += fade(prog(a, 165.9, 166.6), fig(SITA_C, 760, FL + 40, 0.46, true, { armF: a > 168.8 ? -70 : 8, armB: -6, eyeOpen: blink(a + 1) }));
  if (a > 168.0) { const k = prog(a, 168, 169.4); g += `<circle cx="330" cy="150" r="${30 + 160 * k}" fill="none" stroke="${MC.yellow}" stroke-width="${12 * (1 - k)}" opacity="${1 - k}"/>`; }
  return g;
});
// 27 wedding: Vivah Panchami
const A27 = mk(171.4, (a) => {
  let g = bgPlain('#f7e2b0') + petals(a, 9, 24);
  g += mandap(480, FL + 60, 1.5, a);
  g += at(a, 171.8, 480, 70, chip(0, 0, 'विवाह पंचमी', MC.red, 30));
  return g;
}, 0.02);
// 28-29 Janak's love
const A28 = mk(177.8, (a) => {
  let g = bgPlain('#ffe3b0', MC.saffron) + glow(480, 280, 250, 0.4);
  g += fig(JANAK, 380, FL + 40, 0.52, false, { armF: -40, armB: -6, eyeOpen: blink(a) }) + fig(SITA_C, 560, FL + 55, 0.34, true, { armF: -70, armB: -6, eyeOpen: blink(a + 1) });
  if (a > 180.2) { g += `<g transform="translate(${lerp(380, 800, ease(prog(a, 180.2, 183.2)))},${100 + 40 * Math.sin(a * 2)})">${baby(0, 0, 0.45)}</g>`; g += at(a, 182.3, 800, 190, `<path d="M-26,-26 L26,26 M26,-26 L-26,26" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`); }
  if (a > 183.4) g += at(a, 183.5, 200, 200, scroll(0, 0, 90, 70, '', [])) + at(a, 185.0, 480, 130, palace(0, 80, 0.3)) + at(a, 186.7, 780, 170, heart(0, 0, 1));
  return g;
});
// 30 daughter of all Mithila
const A30 = mk(188.5, (a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(480, FL - 30, 0.55) + glow(480, 300, 230, 0.4);
  g += fig(SITA_C, 480, FL + 50, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(a) });
  [MAN, WOMAN, { ...MAN, beard: true }, { ...WOMAN, skin: '#eab88a' }].forEach((p, i) => { const x = i < 2 ? 170 + i * 110 : 650 + (i - 2) * 110; g += fig(p, x, FL + 50, 0.34, i >= 2, { armF: -90 + sway(a, 12, 4, i), armB: -6, eyeOpen: blink(a + i) }); });
  g += at(a, 192.7, 480, 85, chip(0, 0, 'मिथिला की लाड़ली', MC.red, 28));
  return g;
});
// 31 wedding songs
const A31 = mk(194.99, (a) => {
  let g = bgPlain('#fbe9c4', '#c9a25e') + petals(a, 5, 16);
  [WOMAN, { ...WOMAN, skin: '#eab88a' }, { ...WOMAN, skin: '#e6a974' }].forEach((p, i) => { g += seated(p, 230 + i * 250, FL - 20, 0.36, false, { armF: -70 + sway(a, 10, 4, i), armB: -60, headTilt: 6 * Math.sin(a * 2 + i), eyeOpen: blink(a + i) }, {}, MC.red); });
  for (let i = 0; i < 4; i++) { const p = ((a * 0.5 + i * 0.25) % 1); g += `<text x="${260 + i * 140}" y="${240 - 90 * p}" font-size="44" font-family="NSB" fill="${MC.red}" opacity="${1 - p}">♪</text>`; }
  g += at(a, 197.9, 480, 110, garland(0, 0, 70, 40));
  return g;
});
// 32 two forms of story
const A32 = mk(200.9, (a) => {
  let g = bgPlain('#f7e2b0');
  g += `<path d="M480,${FL} L480,330 M480,330 L260,210 M480,330 L700,210" fill="none" stroke="#7a3310" stroke-width="16" stroke-linecap="round"/>`;
  g += at(a, 201.8, 260, 190, book(0, 0, 0.55, 0.5)) + at(a, 202.8, 700, 190, book(0, 0, 0.55, 0.5));
  g += fig(MAN, 480, FL + 40, 0.42, false, { armF: -60, armB: -6, headTilt: 8 * Math.sin(a), eyeOpen: blink(a) });
  g += at(a, 204.0, 480, 80, chip(0, 0, 'कथा के दो रूप', MC.red, 28));
  return g;
});
// 33 Valmiki version
const A33 = mk(208.3, (a) => {
  let g = dawnField(a) + furrow(100, 860) + glow(480, FL - 10, 80, 0.5) + baby(480, FL + 8, 1.4);
  g += fig(JANAK, 270, FL + 40, 0.5, false, { armF: -70, armB: -60, headTilt: 14, eyeOpen: blink(a) });
  g += at(a, 208.6, 480, 80, chip(0, 0, 'वाल्मीकि रामायण', MC.green, 26));
  if (a > 214.0) g += at(a, 214.2, 700, 250, heart(0, 0, 1));
  return g;
});
// 34-35 ayonija; Mahabharata
const A34 = mk(215.6, (a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 280, 240, 0.5);
  const k = ease(prog(a, 216, 218));
  g += `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#9a6a3a"/>`;
  g += `<g transform="translate(0,${(1 - k) * 90})">${fig(SITA_C, 480, FL + 40, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(a) })}</g>`;
  g += `<rect x="0" y="${FL + 30}" width="${W}" height="${H}" fill="#9a6a3a"/>`;
  g += at(a, 217.6, 480, 80, chip(0, 0, 'अयोनिजा', MC.red, 32));
  if (a > 220.9) g += fade(prog(a, 220.9, 221.5), `<rect width="${W}" height="${H}" fill="#f7e2b0"/>`) + book(480, 230, 1.0, 0.5) + fig(JANAK, 260, FL + 40, 0.46, false, { armF: -50, armB: -6, eyeOpen: blink(a) }) + fig(SITA_C, 700, FL + 50, 0.36, true, { armF: 8, armB: -6, eyeOpen: blink(a) }) + at(a, 221.8, 480, 80, chip(0, 0, 'महाभारत', MC.maroon, 28));
  return g;
});
// 36 Adbhuta Ramayana
const A36 = mk(226.7, (a) => {
  let g = bgPlain('#e8dcf2', '#b9a3c9') + book(480, 150, 0.8, 0.4);
  g += at(a, 227.0, 480, 60, chip(0, 0, 'अद्भुत रामायण', '#5a2a6a', 28));
  g += fig(REDK, 260, FL + 40, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(a) }) + fig({ ...QUEEN, skin: '#d9a07a' }, 400, FL + 45, 0.42, false, { armF: 8, armB: -6, eyeOpen: blink(a + 1) });
  if (a > 236) g += at(a, 236.3, 700, 380, `<g><rect x="-60" y="-40" width="120" height="70" rx="30" fill="#b3541e" ${S(4)}/><rect x="-30" y="-56" width="60" height="22" fill="#b3541e" ${S(4)}/></g>`) + at(a, 237.0, 700, 320, glow(0, 0, 50, 0.7));
  return g;
});
// 37 not all traditions accept
const A37 = mk(237.4, (a) => {
  let g = dawnField(a) + furrow(100, 860);
  g += `<g transform="translate(560,${FL - 10})"><rect x="-60" y="-70" width="120" height="70" rx="30" fill="#b3541e" ${S(4)}/><rect x="-30" y="-86" width="60" height="22" fill="#b3541e" ${S(4)}/></g>`;
  g += fig(JANAK, 330, FL + 40, 0.5, false, { armF: -70, armB: -50, headTilt: 12, eyeOpen: blink(a) });
  const tilt = ease(prog(a, 241.9, 243.5));
  g += at(a, 241.9, 560, 150, `<g transform="rotate(${(1 - tilt) * 0 + 8 * Math.sin(a * 2)})"><line x1="0" y1="-60" x2="0" y2="60" ${S(5)}/><line x1="-80" y1="-50" x2="80" y2="-50" ${S(5)}/><circle cx="-80" cy="-30" r="22" fill="${MC.yellow}" ${S(3)}/><circle cx="80" cy="-30" r="22" fill="${MC.saffron}" ${S(3)}/></g>`);
  return g;
});
// 38 Sita is Mithila's daughter, common to all
const A38 = mk(246.6, (a) => {
  let g = bgPlain('#fbe9c4', '#c9a25e') + palace(480, FL - 30, 0.6) + glow(480, 290, 250, 0.5);
  g += fig(SITA_C, 480, FL + 50, 0.5, false, { armF: lerp(8, -90, prog(a, 251.9, 253)), armB: lerp(-6, -90, prog(a, 251.9, 253)), eyeOpen: blink(a) });
  g += at(a, 249.6, 220, 200, heart(0, 0, 0.8)) + at(a, 249.9, 740, 200, heart(0, 0, 0.8));
  return g;
});
// 39 Vaishakha shukla navami
const A39 = mk(254.5, (a) => {
  let g = bgNight(a) + moon(480, 190, 80, 0.9);
  for (let i = 0; i < 5; i++) g += `<circle cx="${220 + i * 130}" cy="360" r="${i === 3 ? 30 : 18}" fill="${i < 4 ? '#fff6d8' : '#2a2346'}" stroke="#fff6d8" stroke-width="3" opacity="${i < 4 ? 1 : 0.4}"/>`;
  g += at(a, 256.9, 480, 315, chip(0, 0, 'वैशाख शुक्ल नवमी', MC.saffron, 26));
  g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#14102e"/>`;
  return g;
});
// 40-41 Janaki Jayanti, date 14 May 2027
const A40 = mk(261.2, (a) => {
  let g = bgNight(a, 'nightg') + moon(300, 180, 70, 0.1);
  g += at(a, 265.5, 300, 330, chip(0, 0, 'जानकी जयंती', MC.yellow, 28));
  g += at(a, 266.8, 300, 400, chip(0, 0, 'फाल्गुन कृष्ण अष्टमी', MC.cream, 20));
  if (a > 269) g += fade(prog(a, 269, 269.6), `<rect width="${W}" height="${H}" fill="#f7e2b0"/>`) + (a > 269.2 ? `<g transform="translate(700,230)"><rect x="-130" y="-120" width="260" height="260" rx="22" fill="${MC.cream}" ${S(5)}/><rect x="-130" y="-120" width="260" height="60" rx="22" fill="${MC.red}" ${S(5)}/><text y="-76" text-anchor="middle" font-family="Hind" font-weight="700" font-size="30" fill="#fff">मई २०२७</text><text y="70" text-anchor="middle" font-family="NSB" font-weight="800" font-size="110" fill="${MC.red}">१४</text></g>` : '');
  return g;
});
// 41 date (continue)
const A41 = mk(269.0, (a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 280, 0.5);
  const x = 480 + 4 * Math.sin(a * 2);
  g += `<g transform="translate(${x},250)"><rect x="-150" y="-140" width="300" height="290" rx="24" fill="${MC.cream}" ${S(5)}/><rect x="-150" y="-140" width="300" height="70" rx="24" fill="${MC.red}" ${S(5)}/><text y="-90" text-anchor="middle" font-family="Hind" font-weight="700" font-size="36" fill="#fff">मई २०२७</text><text y="80" text-anchor="middle" font-family="NSB" font-weight="800" font-size="130" fill="${MC.red}">१४</text></g>`;
  g += at(a, 269.8, 760, 160, lotus(0, 0, 0.6)) + at(a, 270.2, 200, 160, lotus(0, 0, 0.6));
  return g;
});
// 42 Punaura Dham
const A42 = mk(274.9, (a) => {
  let g = bgPlain('#fbe9c4', '#c9a25e') + sunFace(840, 100, 36) + temple(480, FL - 8, 0.85);
  g += at(a, 279.0, 480, 70, chip(0, 0, 'पुनौरा धाम, सीतामढ़ी', MC.red, 26));
  if (a > 283.2) g += glow(480, 330, 100 * prog(a, 283.2, 285), 0.7) + at(a, 283.4, 480, 330, lotus(0, 0, 0.5));
  [MAN, WOMAN].forEach((p, i) => { g += fig(p, 150 + i * 90, FL + 50, 0.36, false, { armF: a > 280 ? -90 : 8, armB: -6, eyeOpen: blink(a + i) }); });
  return g;
});
// 43-44 devotees come, puja and bhajan
const A43 = mk(286.9, (a) => {
  let g = bgPlain('#fbe9c4', '#c9a25e') + temple(740, FL - 8, 0.6);
  g += at(a, 287.9, 300, 80, chip(0, 0, 'सीतामढ़ी', MC.green, 26));
  const ppl = [MAN, WOMAN, { ...MAN, beard: true }, { ...WOMAN, skin: '#eab88a' }];
  ppl.forEach((p, i) => { const x = lerp(-100 - i * 90, 120 + i * 100, ease(prog(a, 291.8 + i * 0.4, 294.3 + i * 0.4))); g += fig(p, x, FL + 50, 0.36, false, { armF: 8, armB: -6, legSwing: walk(a, a > 291.8 + i * 0.4 && a < 294.3 + i * 0.4, i), eyeOpen: blink(a + i) }); });
  if (a > 294.3) for (let i = 0; i < 5; i++) g += diya(120 + i * 110, FL + 70, 0.7, a + i);
  return g;
});
// 45 Janaki Mandir
const A45 = mk(296.9, (a) => {
  let g = bgPlain('#fbe9c4', '#c9a25e') + temple(480, FL - 8, 0.95);
  g += at(a, 297.4, 480, 60, chip(0, 0, 'जानकी मंदिर', MC.red, 28));
  g += heart(480, 360, 0.8 + 0.05 * Math.sin(a * 3), MC.red);
  g += fig(WOMAN, 180, FL + 50, 0.38, false, { armF: -100, armB: -100, eyeOpen: blink(a) }) + fig(MAN, 790, FL + 50, 0.38, true, { armF: -100, armB: -100, eyeOpen: blink(a + 1) });
  return g;
});
// 46 women fast and worship Sita-Ram
const A46 = mk(306.5, (a) => {
  let g = bgPlain('#f7e2b0') + glow(560, 290, 200, 0.4);
  g += fig(WOMAN, 230, FL + 45, 0.46, false, { armF: -70, armB: -60, headTilt: 6, eyeOpen: blink(a) });
  g += diya(330, FL + 20, 1.1, a);
  g += fig(RAM, 600, FL - 10, 0.34, false, { armF: 8, armB: -6, eyeOpen: blink(a) }) + fig(SITA_C, 700, FL - 10, 0.32, true, { armF: 8, armB: -6, eyeOpen: blink(a + 1) });
  g += `<rect x="520" y="${FL - 14}" width="240" height="30" fill="${MC.red}" ${S(4)}/>`;
  g += at(a, 307.0, 700, 130, garland(0, 0, 80, 40));
  return g;
});
// 47 virtues: patience, sacrifice, courage; family peace
const A47 = mk(313.0, (a) => {
  let g = bgPlain('#ffe3b0', MC.saffron) + glow(480, 260, 260, 0.5);
  g += fig(SITA_C, 480, FL + 50, 0.5, false, { armF: lerp(8, -90, prog(a, 313.2, 314.6)), armB: lerp(-6, -90, prog(a, 313.2, 314.6)), eyeOpen: blink(a) });
  g += at(a, 313.4, 220, 220, lotus(0, 0, 0.6)) + at(a, 315.4, 740, 200, `<g><circle r="48" fill="${MC.cream}" ${S(4)}/><path d="M-22,10 Q0,-30 22,10Z" fill="${MC.yellow}" ${S(3)}/><rect x="-18" y="10" width="36" height="12" fill="${MC.red}" ${S(3)}/></g>`) + at(a, 316.4, 480, 130, `<g><path d="M-40,20 L0,-40 L40,20Z" fill="${MC.saffron}" ${S(4)}/></g>`);
  if (a > 317.9) g += fade(prog(a, 317.9, 318.6), `<rect width="${W}" height="${H}" fill="#f8e7bf"/>`) + palace(250, FL - 20, 0.45) + fig(MAN, 520, FL + 45, 0.38, false, { armF: -40, armB: -6 }) + fig(WOMAN, 620, FL + 45, 0.38, false, { armF: -40, armB: -6 }) + fig(WOMAN, 720, FL + 60, 0.26, true, { armF: 8, armB: -6 }) + heart(620, 150 + 5 * Math.sin(a * 3), 0.9);
  return g;
});
// 48 furrow -> land -> crops
const A48 = mk(322.5, (a) => {
  let g = dawnField(a) + furrow(0, 960);
  const p = ease(prog(a, 326, 331));
  for (let i = 0; i < 14; i++) { const x = 40 + i * 66, h = 70 * p * (0.7 + 0.3 * Math.sin(i)); g += `<path d="M${x},${FL + 10} Q${x + 8},${FL + 10 - h * 0.6} ${x},${FL + 10 - h}" fill="none" stroke="${MC.green}" stroke-width="7" stroke-linecap="round"/><ellipse cx="${x}" cy="${FL + 10 - h}" rx="6" ry="14" fill="${MC.yellow}" ${S(2)}/>`; }
  g += at(a, 325.7, 480, 110, T(0, 0, 'सीता = हल की रेखा', 40, MC.red));
  g += fig(MAN, 150, FL + 80, 0.38, false, { armF: -40, armB: -30, eyeOpen: blink(a) });
  return g;
});
// 49 daughter of earth mother
const A49 = mk(333.6, (a) => {
  let g = bgPlain('#e9f0c8', MC.leaf) + `<ellipse cx="480" cy="${FL + 50}" rx="420" ry="90" fill="#9a6a3a" ${S(4)}/>`;
  g += glow(480, 300, 230, 0.5) + fig(SITA_C, 480, FL + 30, 0.5, false, { armF: lerp(8, -100, prog(a, 335, 337)), armB: lerp(-6, -100, prog(a, 335, 337)), eyeOpen: blink(a) });
  g += at(a, 335.5, 200, 200, lotus(0, 0, 0.5)) + at(a, 336.0, 760, 200, lotus(0, 0, 0.5)) + heart(480, 110 + 4 * Math.sin(a * 3), 0.8);
  return g;
});
// 50 teaser: angry father and pillar
const pillar = (x, base, crack = 0) => `<g transform="translate(${x},${base})"><rect x="-44" y="-300" width="88" height="300" fill="#e2b66a" ${S(5)}/><rect x="-60" y="-330" width="120" height="34" fill="${MC.yellow}" ${S(4)}/><rect x="-60" y="-14" width="120" height="24" fill="${MC.yellow}" ${S(4)}/>${crack ? `<path d="M0,-296 L-12,-220 L14,-170 L-10,-100 L8,-20" fill="none" stroke="${INK}" stroke-width="${3 + 7 * crack}"/>` : ''}</g>`;
const A50 = mk(339.0, (a) => {
  let g = bgCourt(a) + pillar(740, FL + 10);
  g += fig(REDK, 250, FL + 40, 0.52, false, { armF: lerp(8, -100, prog(a, 342.5, 343.4)), armB: -6, eyeOpen: blink(a) });
  g += fig(PRAH, 520, FL + 55, 0.32, true, { armF: -90, armB: -90, eyeOpen: blink(a + 1) });
  g += at(a, 339.4, 480, 90, chip(0, 0, 'अगली कहानी', MC.red, 28));
  if (a > 346.0) g += at(a, 346.1, 740, 70, `<text text-anchor="middle" font-family="NSB" font-weight="800" font-size="80" fill="${MC.red}">?</text>`);
  return g;
});
// 51 pillar splits
const A51 = mk(349.4, (a) => {
  const k = prog(a, 352.4, 355);
  let g = bgCourt(a) + glow(740, 280, 180 * k, k) + pillar(740, FL + 10, k);
  g += fig(REDK, 320, FL + 40, 0.52, false, { armF: lerp(8, -130, prog(a, 349.8, 351.8)) + (a > 352 ? 40 : 0), armB: -6, eyeOpen: blink(a) });
  if (a > 352.4) for (let i = 0; i < 8; i++) { const p = prog(a, 352.4, 356); g += `<rect x="${740 + (i - 4) * 18 + (i - 4) * 40 * p}" y="${FL - 200 + 120 * p * (i % 3)}" width="16" height="16" fill="#e2b66a" ${S(2)} transform="rotate(${p * 200 * (i - 4)} ${740 + (i - 4) * 18} ${FL - 200})"/>`; }
  if (a > 355.6) g += fade(prog(a, 355.6, 357), `<g transform="translate(740,${FL - 140})">${glow(0, 0, 150, 0.6)}<circle r="58" fill="${MC.yellow}" ${S(5)}/><g>${[...Array(12)].map((_, i) => `<ellipse cx="0" cy="-78" rx="14" ry="30" fill="${MC.saffron}" ${S(3)} transform="rotate(${i * 30})"/>`).join('')}</g><circle r="44" fill="#f0b27a" ${S(4)}/><circle cx="-16" cy="-8" r="5" fill="${INK}"/><circle cx="16" cy="-8" r="5" fill="${INK}"/><path d="M-20,16 Q0,34 20,16" fill="none" ${S(4)}/></g>`);
  return g;
});
// 52 three: Hiranyakashipu, Prahlad, Vishnu
const A52 = mk(358.4, (a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 280, 260, 0.35);
  g += fade(prog(a, 358.5, 359.1), fig(REDK, 220, FL + 40, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(a) })) + at(a, 358.9, 220, 110, chip(0, 0, 'हिरण्यकशिपु', '#5a2a6a', 22));
  g += fade(prog(a, 361.4, 362), fig(PRAH, 480, FL + 55, 0.34, false, { armF: -90, armB: -90, eyeOpen: blink(a) })) + at(a, 361.6, 480, 150, chip(0, 0, 'प्रह्लाद', MC.green, 22));
  g += fade(prog(a, 363.4, 364.2), fig(KRISH, 740, FL + 40, 0.5, true, { armF: -60, armB: -6, eyeOpen: blink(a) })) + at(a, 363.6, 740, 110, chip(0, 0, 'विष्णु', MC.blue, 22));
  if (a > 364.3) g += fade(prog(a, 364.2, 364.9), `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".92"/>`) + at(a, 364.6, 480, 200, chip(0, 0, 'अगला वीडियो', MC.yellow, 26)) + at(a, 365.0, 480, 300, T(0, 0, 'नरसिंह जयंती', 64, MC.yellow));
  return g;
});
// 54 question
const A54 = mk(367.6, (a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.5);
  g += seated(MAN, 280, FL - 20, 0.38, false, { armF: -70, armB: -60, eyeOpen: blink(a) }, {}, MC.saffron) + seated(WOMAN, 480, FL - 20, 0.38, false, { armF: -70, armB: -60, eyeOpen: blink(a + 1) }, {}, MC.red) + seated({ ...SUN }, 680, FL - 20, 0.38, true, { armF: -70, armB: -60, eyeOpen: blink(a + 2) }, {}, MC.saffron);
  g += at(a, 368.7, 480, 150, `<text text-anchor="middle" font-family="NSB" font-weight="800" font-size="110" fill="${MC.red}">?</text>`);
  g += at(a, 372.5, 480, 330, `<g>${lotus(0, 0, 0.5)}</g>`) + at(a, 374.8, 840, 120, chip(0, 0, 'कमेंट', MC.green, 24));
  return g;
});
// 55 Jai Siya Ram
const A55 = mk(374.7, (a) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 200, 50 + 3 * Math.sin(a)) + glow(480, 300, 260, 0.4);
  g += fig(RAM, 340, FL + 40, 0.52, false, { armF: -60, armB: -6, eyeOpen: blink(a) }) + fig(SITA_C, 620, FL + 40, 0.5, true, { armF: -60, armB: -6, eyeOpen: blink(a + 1) });
  g += at(a, 376.4, 480, 80, T(0, 0, 'जय सिया राम', 58, MC.red)) + petals(a, 7, 30);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 7.0, A1], [7.0, 13.4, A2], [13.4, 19.4, A4], [19.4, 27.9, A5], [27.9, 35.8, A6], [35.8, 45.5, A7], [45.5, 52.1, A8], [52.1, 65.4, A9],
  [65.4, 80.8, A11], [80.8, 88.4, A13], [88.4, 93.3, A14], [93.3, 98.4, A15], [98.4, 106.4, A16], [106.4, 116.4, A17], [116.4, 121.7, A18],
  [121.7, 127.4, A19], [127.4, 133.2, A20], [133.2, 144.4, A22], [144.4, 153.9, A23], [153.9, 165.9, A24], [165.9, 171.4, A26], [171.4, 177.8, A27],
  [177.8, 188.5, A28], [188.5, 195.0, A30], [195.0, 200.9, A31], [200.9, 208.3, A32], [208.3, 215.6, A33], [215.6, 226.7, A34], [226.7, 237.4, A36],
  [237.4, 246.6, A37], [246.6, 254.5, A38], [254.5, 261.2, A39], [261.2, 269.0, A40], [269.0, 274.9, A41], [274.9, 286.9, A42], [286.9, 296.9, A43],
  [296.9, 306.5, A45], [306.5, 313.0, A46], [313.0, 322.5, A47], [322.5, 333.6, A48], [333.6, 339.0, A49], [339.0, 349.4, A50], [349.4, 358.4, A51],
  [358.4, 367.6, A52], [367.6, 374.7, A54], [374.7, 379.5, A55],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
