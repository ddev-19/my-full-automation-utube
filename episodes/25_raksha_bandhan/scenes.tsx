// @ts-nocheck
// Episode 25 — रक्षा बंधन
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, lotus, moon, temple, horse, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  KRISH, MUNI, QUEEN, MAN, WOMAN, DASH, VAIKH,
  book, frame, bgCourt, bgBattle, army, bgForest, bgNight, bgPlain, bgWater, diya, couch,
} from './mb3';
import { baby } from './mb2';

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
const T = (x: number, y: number, txt: string, size = 34, col = INK) => `<text x="${x}" y="${y}" text-anchor="middle" font-family="NSB" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (lt: number, t: number, x: number, y: number, inner: string, s = 1) => (lt > t ? `<g transform="translate(${x},${y}) scale(${pop(lt, t) * s})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const hearts = (lt: number, x: number, y: number, n = 5) => { let g = ''; for (let i = 0; i < n; i++) { const k = ((lt * 0.6 + i / n) % 1); g += `<path transform="translate(${x + 30 * Math.sin(i * 2 + lt)},${y - 120 * k}) scale(${0.5 + 0.4 * (1 - k)})" d="M0,10 C-22,-6 -14,-24 0,-12 C14,-24 22,-6 0,10Z" fill="${MC.red}" ${S(2)} opacity="${(1 - k).toFixed(2)}"/>`; } return g; };
// the rakhi: a flower disc with two threads
const rakhi = (x: number, y: number, s = 1, rot = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${rot})"><path d="M-6,10 C-40,60 -60,70 -80,110 M6,10 C40,60 60,70 80,110" fill="none" stroke="${MC.red}" stroke-width="7" stroke-linecap="round"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="0" cy="-22" rx="11" ry="20" fill="${i % 2 ? MC.yellow : MC.saffron}" ${S(3)} transform="rotate(${i * 60})"/>`).join('') + `<circle r="11" fill="${MC.red}" ${S(3)}/><circle r="4" fill="${MC.yellow}"/></g>`;
const wristBand = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="22" ry="9" fill="none" stroke="${MC.red}" stroke-width="7"/><circle cy="-8" r="8" fill="${MC.yellow}" ${S(2)}/></g>`;
const thali = (x: number, y: number, s = 1, lt = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="130" ry="34" fill="#d9a441" ${S(4)}/><ellipse rx="108" ry="24" fill="#f3c968" ${S(3)}/>` +
  `<g transform="translate(-60,-8)">${rakhi(0, -6, 0.45)}</g><g transform="translate(5,-10)"><circle r="16" fill="${MC.red}" ${S(3)}/><circle r="6" fill="${MC.yellow}"/></g>` +
  `<g transform="translate(60,-6)"><rect x="-16" y="-14" width="14" height="14" fill="${MC.cream}" ${S(2)}/><rect x="2" y="-14" width="14" height="14" fill="${MC.pink}" ${S(2)}/><rect x="-7" y="-28" width="14" height="14" fill="${MC.yellow}" ${S(2)}/></g>` + diya(-100, -2, 0.5, lt) + `</g>`;
const calendar = (x: number, y: number, num: string, sub: string, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-120" width="220" height="240" rx="16" fill="${MC.cream}" ${S(5)}/><rect x="-110" y="-120" width="220" height="64" rx="16" fill="${MC.red}" ${S(5)}/><circle cx="-60" cy="-122" r="9" fill="${INK}"/><circle cx="60" cy="-122" r="9" fill="${INK}"/>${T(0, -74, sub, 30, MC.cream)}${T(0, 52, num, 110, MC.maroon)}</g>`;
const bars = (x0: number, x1: number, y0: number, y1: number, n = 6) => { let g = `<rect x="${x0}" y="${y0}" width="${x1 - x0}" height="${y1 - y0}" fill="none" ${S(6)}/>`; for (let i = 1; i < n; i++) { const x = x0 + (x1 - x0) * i / n; g += `<line x1="${x}" y1="${y0}" x2="${x}" y2="${y1}" ${S(6)}/>`; } return g; };
const question = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="40" fill="${MC.cream}" ${S(4)}/>${T(0, 22, '?', 64, MC.red)}</g>`;
const coconut = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="16" fill="#7a4a22" ${S(3)}/><circle cx="-5" cy="-4" r="2.5" fill="${INK}"/><circle cx="5" cy="-4" r="2.5" fill="${INK}"/><circle cy="4" r="2.5" fill="${INK}"/></g>`;
const chakra = (x: number, y: number, s: number, t: number) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${t * 400})"><circle r="40" fill="none" stroke="${MC.yellow}" stroke-width="10"/><circle r="40" fill="none" ${S(2)}/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M0,-40 L8,-58 L-8,-58Z" fill="${MC.saffron}" ${S(2)} transform="rotate(${i * 45})"/>`).join('') + `<circle r="9" fill="${MC.red}" ${S(2)}/></g>`;
const throne = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-140" width="220" height="200" rx="40" fill="${MC.maroon}" ${S(5)}/><rect x="-96" y="-126" width="192" height="172" rx="32" fill="${MC.red}" ${S(3)}/><rect x="-130" y="30" width="260" height="40" fill="${MC.yellow}" ${S(5)}/></g>`;
const boat = (x: number, y: number, s = 1, t = 0) => `<g transform="translate(${x},${y + 4 * Math.sin(t * 2)}) scale(${s}) rotate(${3 * Math.sin(t * 2)})"><path d="M-110,0 L110,0 L80,40 L-80,40Z" fill="${MC.maroon}" ${S(5)}/><line x1="0" y1="0" x2="0" y2="-120" ${S(5)}/><path d="M0,-118 L70,-30 L0,-30Z" fill="${MC.cream}" ${S(4)}/></g>`;
const fullMoon = (r: number) => `<circle r="${r}" fill="#fff6d8" ${S(4)}/><circle cx="-14" cy="-10" r="${r * 0.18}" fill="#f1e2b0"/><circle cx="16" cy="14" r="${r * 0.12}" fill="#f1e2b0"/>`;
const palaceDoor = (x: number, base: number, s = 1) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-120" y="-300" width="240" height="300" fill="#f2c96d" ${S(5)}/><path d="M-60,0 L-60,-140 Q0,-210 60,-140 L60,0Z" fill="${MC.maroon}" ${S(5)}/><path d="M-130,-300 L0,-380 L130,-300Z" fill="${MC.red}" ${S(5)}/><circle cy="-330" r="12" fill="${MC.yellow}" ${S(3)}/></g>`;

// ---- cast ----
const LAKS = { female: true, skin: '#f3c38d' };
const BALI = { skin: '#8a5a3a', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: MC.yellow };
const VAMAN = { skin: '#e0a06a', bun: true, dhoti: MC.white, uttariya: MC.saffron };
const VISHNU = { skin: '#2c5e9e', crown: 'ram', dhoti: MC.yellow, uttariya: MC.red };
const DRAUP = { female: true, skin: '#c98a5a' };
const DURY = { skin: '#c98a5a', crown: 'king', beard: true, dhoti: '#5a2a6a', uttariya: INK };
const INDRA = { skin: '#e6b07c', crown: 'king', dhoti: MC.blue, uttariya: MC.white };
const INDRANI = { female: true, skin: '#eab88a' };
const HUM = { skin: '#d9a070', crown: 'king', beard: true, dhoti: MC.green, uttariya: MC.white };
const BOY = { skin: '#e0a06a', dhoti: MC.saffron, uttariya: MC.green };
const SIS = WOMAN;
const BRO = { ...MAN, skin: '#e0a06a' };
const st = (o: any, lt: number, k = 0, p: any = {}) => ({ eyeOpen: blink(lt + k), ...p });

// 1 Lakshmi (plain woman) at the king's door with a thread
const R1 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palaceDoor(740, FL, 0.95) + sunFace(160, 110, 40);
  const x = lerp(-60, 470, ease(prog(lt, 0.2, 4.4)));
  g += fig(WOMAN, x, FL + 40, 0.5, false, { armF: lt > 4.6 ? -50 : 8, armB: -6, legSwing: walk(lt, lt < 4.4), eyeOpen: blink(lt) });
  g += at(lt, 4.8, x + 60, FL - 100, rakhi(0, 0, 0.5));
  g += fig(MAN, 880, FL + 40, 0.3, true, { armF: 8, armB: -6 }, { uttariya: MC.red });
  return g;
});
// 2 she is Lakshmi; the king calls her sister
const R2 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palaceDoor(780, FL, 0.95);
  const rev = lt > 2.3;
  if (rev) g += glow(380, 250, 60 + 200 * prog(lt, 2.3, 3.2), 0.9 * prog(lt, 2.3, 3.2));
  g += fig(rev ? { ...LAKS, uttariya: MC.red } : WOMAN, 380, FL + 40, 0.52, false, { armF: rev ? -60 : 8, armB: -6, eyeOpen: blink(lt) }, rev ? { handItem: lotusInHand } : {});
  if (rev) g += at(lt, 2.9, 380, 105, lotus(0, 0, 0.8) );
  const bx = lerp(1050, 600, ease(prog(lt, 4.8, 7.4)));
  g += fig(BALI, bx, FL + 40, 0.5, true, { armF: lt > 7.6 ? -80 : 8, armB: -6, legSwing: walk(lt, lt < 7.4, 2), eyeOpen: blink(lt + 1) });
  if (lt > 7.8) g += hearts(lt, 490, 300, 4) + at(lt, 7.8, 490, 120, chip(0, 0, 'बहन', MC.red, 30));
  return g;
});
// 3 the thread
const R3 = mk((lt) => {
  let g = bgPlain('#ffe6b0', MC.saffron) + glow(480, 230, 230, 0.7);
  g += `<g transform="translate(480,${240 + 8 * Math.sin(lt * 2)}) rotate(${5 * Math.sin(lt * 1.5)})">${rakhi(0, 0, 1.9)}</g>`;
  g += at(lt, 2.6, 480, 470, chip(0, 0, 'राखी', MC.red, 36));
  return g;
});
// 4 Raksha Bandhan: sister ties rakhi, tilak, sweets
const R4 = mk((lt) => {
  let g = bgPlain('#f8e7bf', MC.saffron);
  g += at(lt, 0.4, 780, 100, fullMoon(50)) + at(lt, 0.5, 480, 60, chip(0, 0, 'श्रावण पूर्णिमा', MC.blue, 26));
  g += fig(BRO, 640, FL + 40, 0.5, true, { armF: -70, armB: -6, eyeOpen: blink(lt) });
  g += fig(SIS, 330, FL + 40, 0.5, false, { armF: lt > 4 ? -70 + sway(lt, 6, 5) : 8, armB: -6, headTilt: lt > 4 ? 8 : 0, eyeOpen: blink(lt + 1) });
  if (lt > 4.6) g += at(lt, 4.6, 520, 270, rakhi(0, 0, 0.45)) + glow(520, 270, 50, 0.5 * prog(lt, 4.6, 5.4));
  if (lt > 8.4) g += at(lt, 8.4, 604, 195, `<circle r="7" fill="${MC.red}"/>`);
  if (lt > 9.9) g += at(lt, 9.9, 480, 430, `<ellipse rx="70" ry="18" fill="#d9a441" ${S(4)}/><rect x="-40" y="-26" width="26" height="22" fill="${MC.cream}" ${S(3)}/><rect x="-10" y="-26" width="26" height="22" fill="${MC.pink}" ${S(3)}/><rect x="20" y="-26" width="26" height="22" fill="${MC.yellow}" ${S(3)}/>`);
  return g;
});
// 5 brother's gift and vow
const R5 = mk((lt) => {
  let g = bgPlain('#f8e7bf', MC.saffron);
  g += fig(SIS, 700, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(BRO, 330, FL + 40, 0.52, false, { armF: lt > 2.3 ? -110 : -40, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.4, 520, 330, `<rect x="-34" y="-30" width="68" height="56" fill="${MC.red}" ${S(4)}/><rect x="-6" y="-30" width="12" height="56" fill="${MC.yellow}" ${S(2)}/><path d="M0,-30 Q-26,-60 -12,-44 M0,-30 Q26,-60 12,-44" fill="none" ${S(4)}/>`);
  if (lt > 2.3) { const k = prog(lt, 2.3, 3.4); g += glow(330, 220, 70 + 30 * k, 0.6 * k) + at(lt, 2.5, 330, 90, chip(0, 0, 'रक्षा का वचन', MC.green, 26)); }
  return g;
});
// 6 date
const R6 = mk((lt) => {
  let g = bgPlain('#f8e7bf', MC.saffron);
  g += at(lt, 0.3, 360, 220, calendar(0, 0, '१७', 'अगस्त', 1.0));
  g += at(lt, 4.9, 680, 200, `<g transform="rotate(8)">${fullMoon(54)}</g>`) + at(lt, 5.2, 700, 340, chip(0, 0, 'पूर्णिमा', MC.blue, 26));
  if (lt > 9.6) g += at(lt, 9.6, 700, 400, book(0, 0, 0.7, 0.4));
  g += fig(WOMAN, 130, FL + 40, 0.36, false, { armF: lt > 9.6 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  return g;
});
// 7 three tales
const R7 = mk((lt) => {
  let g = bgPlain('#ffe6b0', MC.saffron) + glow(480, 240, 260, 0.5);
  if (lt < 6.2) g += at(lt, 0.4, 480, 220, question(0, 0, 2.2));
  else for (let i = 0; i < 3; i++) g += at(lt, 6.3 + i * 0.35, 220 + i * 260, 230, rakhi(0, 0, 0.95, (i - 1) * 8));
  g += at(lt, 6.3, 480, 440, chip(0, 0, 'तीन कथाएँ', MC.red, 36));
  return g;
});
// 8 title: Bali + Lakshmi
const R8 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 220, 0.5);
  g += fig(BALI, 270, FL + 40, 0.5, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }) + fig({ ...LAKS, uttariya: MC.red }, 690, FL + 40, 0.5, true, { armF: -60, armB: -6, eyeOpen: blink(lt + 1) }, { handItem: lotusInHand });
  g += at(lt, 0.4, 480, 90, chip(0, 0, 'पहली कथा', MC.red, 34));
  return g;
});
// 9 Bali, king of asuras, conquers three worlds
const R9 = mk((lt) => {
  let g = bgCourt(lt) + throne(480, FL - 40, 1.0);
  g += fig(BALI, 480, FL - 30, 0.46, false, { armF: -30, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 190, 130, chip(0, 0, 'असुर राजा बलि', MC.maroon, 26));
  const worlds: [number, string][] = [[200, 'sun'], [740, 'earth']];
  g += at(lt, 4.6, 190, 300, `<circle r="52" fill="${MC.saffron}" ${S(4)}/><circle r="30" fill="${MC.yellow}" ${S(3)}/>`) ;
  g += at(lt, 5.1, 770, 300, `<circle r="52" fill="${MC.blue}" ${S(4)}/><path d="M-30,-10 Q-10,-30 10,-14 Q30,-10 24,10 Q0,26 -30,-10Z" fill="${MC.green}" ${S(3)}/>`);
  g += at(lt, 5.6, 480, 150, cloud(0, 0, 0.7));
  return g;
});
// 10 Vamana comes asking three steps
const R10 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(800, FL - 10, 0.55);
  const x = lerp(-60, 350, ease(prog(lt, 0.2, 3.8)));
  g += fig(VAMAN, x, FL + 40, 0.28, false, { armF: lt > 3.9 ? -90 : 8, armB: -6, legSwing: walk(lt, lt < 3.8), eyeOpen: blink(lt) });
  g += `<g transform="translate(${x - 14},${FL - 60})"><path d="M-30,0 Q0,-44 30,0Z" fill="${MC.red}" ${S(3)}/><line y1="0" y2="42" ${S(3)}/></g>`;
  g += fig(BALI, 640, FL + 40, 0.5, true, { armF: lt > 4.5 ? -50 : 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'वामन — विष्णु', MC.blue, 26));
  for (let i = 0; i < 3; i++) g += at(lt, 5.7 + i * 0.45, 330 + i * 90, FL + 80, `<path d="M0,0 C-14,-8 -14,-40 0,-44 C14,-40 14,-8 0,0Z" fill="${MC.red}" ${S(3)}/>`);
  return g;
});
// 11 Bhagavata Purana; Bali agrees
const R11 = mk((lt) => {
  let g = bgPlain('#f8e7bf', MC.saffron) + glow(250, 240, 180, 0.5);
  g += at(lt, 0.3, 250, 230, book(0, 0, 1.2, 0.5)) + at(lt, 0.5, 250, 80, chip(0, 0, 'भागवत पुराण', MC.green, 26));
  g += fig(BALI, 690, FL + 40, 0.55, true, { armF: lt > 3.6 ? -110 : -50 + sway(lt, 8, 6), armB: -6, headTilt: lt > 3.4 ? 8 + 4 * Math.sin(lt * 8) : 0, eyeOpen: blink(lt) });
  return g;
});
// 12 Vamana grows: earth, sky
const R12 = mk((lt) => {
  let g = bgBattle(lt);
  const k = ease(prog(lt, 0.3, 2.2)), k2 = ease(prog(lt, 4.0, 5.4));
  g += fig(VAMAN, 320, FL + 20, lerp(0.28, 0.5, k) + 0.05 * k2, false, { armF: lt > 2.2 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(BALI, 800, FL + 40, 0.3, true, { armF: -50, armB: -6, headTilt: -10 - 8 * k, eyeOpen: blink(lt + 1) });
  if (lt > 3.5) g += at(lt, 3.5, 560, FL + 20, `<path d="M0,0 C-30,-14 -30,-70 0,-76 C30,-70 30,-14 0,0Z" fill="${MC.red}" ${S(4)}/>`, 1.2);
  if (lt > 4.7) g += `<g opacity="${prog(lt, 4.7, 5.5)}">${cloud(480, 120, 1)}${cloud(740, 80, 0.8)}</g>`;
  return g;
});
// 13 third step on Bali's head
const R13 = mk((lt) => {
  let g = bgPlain('#fbe9c4', '#c9a25e') + glow(480, 250, 200, 0.4);
  g += fig(BALI, 480, FL + 70, 0.5, false, { armF: -110, armB: -110, headTilt: lt > 3.4 ? 28 : 0, eyeOpen: lt > 3.4 ? 0.2 : 1 });
  const dy = lerp(-120, 250, ease(prog(lt, 5.4, 8.0)));
  g += `<g transform="translate(480,${dy})"><path d="M-40,-200 L40,-200 L34,-30 C32,-6 -34,-6 -36,-30Z" fill="${MC.blue}" ${S(4)}/><path d="M-36,-30 C-40,10 40,10 34,-30Z" fill="${MC.pink}" ${S(3)}/></g>`;
  if (lt > 9.0) g += glow(480, 150, 120, 0.7) + petals(lt, 13, 20);
  return g;
});
// 14 Patala: Vishnu as doorkeeper
const R14 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216');
  g += palaceDoor(640, FL, 0.95).replace(/#f2c96d/, '#5a3a78') + at(lt, 0.3, 200, 80, chip(0, 0, 'पाताल', MC.yellow, 28));
  g += seated(BALI, 280, FL - 30, 0.46, false, { armF: -40, armB: 20, eyeOpen: blink(lt) }, {}, MC.red);
  g += fade(prog(lt, 2.4, 3.4), fig(VISHNU, 640, FL + 40, 0.5, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }));
  if (lt > 4.6) g += glow(640, 240, 90, 0.6) + at(lt, 4.6, 640, 80, chip(0, 0, 'द्वारपाल', MC.blue, 24));
  return g;
});
// 15 tradition tells further
const R15 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 200, 0.5);
  g += at(lt, 0.2, 480, 240, `<g transform="rotate(${3 * Math.sin(lt * 2)})">${book(0, 0, 1.6, 0.3)}</g>`) + at(lt, 0.8, 480, 90, chip(0, 0, 'परंपरा की कथा', MC.saffron, 28));
  return g;
});
// 16 Lakshmi alone in Vaikuntha
const R16 = mk((lt) => {
  let g = bgPlain('#e6f0f8', '#c9d8e8') + at(lt, 0.4, 480, 70, chip(0, 0, 'वैकुंठ', MC.blue, 26));
  g += cloud(160, 150, 1.1) + cloud(800, 120, 1);
  g += lotus(480, FL + 30, 2.2, 1);
  g += seated({ ...LAKS, uttariya: MC.red }, 480, FL - 70, 0.5, false, { armF: -20, armB: 10, headTilt: 8 + 3 * Math.sin(lt * 1.5), eyeOpen: blink(lt) }, {}, MC.pink);
  if (lt > 3.4) g += fade(prog(lt, 3.4, 4.2) * 0.5, fig(VISHNU, 780, FL + 40, 0.4, true, { armF: 8, armB: -6 })) + at(lt, 3.6, 780, 150, question(0, 0, 0.9));
  return g;
});
// 17 Lakshmi walks to Bali: "I have no brother"
const R17 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(820, FL - 10, 0.55);
  const x = lerp(-60, 400, ease(prog(lt, 0.4, 3.6)));
  g += fig(WOMAN, x, FL + 40, 0.5, false, { armF: lt > 3.7 ? -60 : 8, armB: -6, legSwing: walk(lt, lt < 3.6), eyeOpen: blink(lt) });
  g += fig(BALI, 640, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 4.1) g += at(lt, 4.1, 400, 120, chip(0, 0, 'भाई नहीं', MC.red, 28));
  return g;
});
// 18 "From today I am your brother"; she ties the thread
const R18 = mk((lt) => {
  let g = bgPlain('#f8e7bf', MC.saffron);
  g += fig(BALI, 640, FL + 40, 0.52, true, { armF: lt > 0.4 ? -100 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(WOMAN, 330, FL + 40, 0.5, false, { armF: lt > 3.6 ? -70 + sway(lt, 6, 5) : 8, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 1.0 && lt < 3.8) g += hearts(lt, 480, 330, 3);
  if (lt > 4.0) g += at(lt, 4.0, 520, 270, rakhi(0, 0, 0.45)) + glow(520, 270, 70, 0.5 * prog(lt, 4.0, 5.0)) + petals(lt, 18, 14);
  return g;
});
// 19 asks for the doorkeeper
const R19 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palaceDoor(830, FL, 0.8);
  g += fig(BALI, 600, FL + 40, 0.5, true, { armF: lt > 3.6 ? -70 + sway(lt, 6, 4) : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig({ ...LAKS, uttariya: MC.red }, 330, FL + 40, 0.5, false, { armF: lt > 5.2 ? -85 : 8, armB: -6, eyeOpen: blink(lt + 1) }, { handItem: lotusInHand });
  if (lt > 5.4) g += fade(prog(lt, 5.4, 6.2), fig(VISHNU, 820, FL + 40, 0.44, true, { armF: -100, armB: -100 }));
  if (lt > 5.4) g += glow(820, 250, 80, 0.5);
  return g;
});
// 20 Bali keeps his word; Vishnu & Lakshmi go home
const R20 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palaceDoor(800, FL, 0.8);
  g += fig(BALI, 640, FL + 40, 0.5, true, { armF: -100, armB: -100, headTilt: 8, eyeOpen: blink(lt) });
  const k = ease(prog(lt, 3.0, 5.8));
  g += fig(VISHNU, lerp(800, 160, k), FL + 40, 0.46, true, { armF: 8, armB: -6, legSwing: walk(lt, lt > 3 && lt < 5.8) });
  g += fig({ ...LAKS, uttariya: MC.red }, lerp(840, 100, k), FL + 40, 0.46, true, { armF: 8, armB: -6 }, { handItem: lotusInHand });
  if (lt > 3.0) g += petals(lt, 20, 14);
  return g;
});
// 21 Brahmin rakhi shloka
const R21 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += seated(BRO, 640, FL - 20, 0.42, true, { armF: -70, armB: 20, eyeOpen: blink(lt) }, {}, MC.saffron);
  g += fig(MUNI, 330, FL + 40, 0.5, false, { armF: -70 + sway(lt, 6, 4), armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 1.5, 500, 270, rakhi(0, 0, 0.4)) + glow(500, 270, 60, 0.4);
  g += at(lt, 5.0, 480, 80, chip(0, 0, 'बलि का नाम', MC.maroon, 28));
  g += at(lt, 4.4, 480, 160, `<g opacity=".9">${lotus(0, 0, 0.5)}</g>`);
  return g;
});
// 22 second tale title
const R22 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 220, 0.5);
  g += fig(KRISH, 280, FL + 40, 0.52, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }) + fig(DRAUP, 690, FL + 40, 0.5, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.4, 480, 90, chip(0, 0, 'दूसरी कथा', MC.red, 34));
  return g;
});
// 23 folk tradition
const R23 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(KRISH, 340, FL + 40, 0.52, false, { armF: -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }) + fig(DRAUP, 620, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.4, 480, 130, chip(0, 0, 'लोक कथा', MC.saffron, 30));
  g += at(lt, 3.6, 780, 240, book(0, 0, 0.6, 0.3));
  return g;
});
// 24 Sudarshan, finger cut
const R24 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(KRISH, 300, FL + 40, 0.55, false, { armF: lt > 2.6 ? -100 : -40, armB: -6, eyeOpen: blink(lt) });
  const cx = lerp(180, 640, ease(prog(lt, 0.2, 2.0)));
  if (lt < 3.0) g += chakra(cx, 260 - 40 * Math.sin(lt * 1.5), 1.0, lt);
  if (lt > 2.7) for (let i = 0; i < 3; i++) { const k = ((lt - 2.7) * 0.8 + i * 0.33) % 1; g += `<path transform="translate(${356 + i * 5},${200 + 150 * k})" d="M0,-10 C8,2 8,10 0,12 C-8,10 -8,2 0,-10Z" fill="${MC.red}" ${S(2)} opacity="${(1 - k).toFixed(2)}"/>`; }
  if (lt > 5.2) g += fig(MAN, 600, FL + 40, 0.4, true, { armF: -110, armB: -110 }) + fig(WOMAN, 760, FL + 40, 0.4, true, { armF: -110, armB: -110 });
  return g;
});
// 25 Draupadi tears sari and ties
const R25 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(KRISH, 700, FL + 40, 0.55, true, { armF: -100, armB: -6, eyeOpen: blink(lt) });
  const k = ease(prog(lt, 1.2, 3.2)), k2 = ease(prog(lt, 3.8, 5.0));
  g += fig(DRAUP, 300, FL + 40, 0.52, false, { armF: lt > 1.0 ? -80 + sway(lt, 6, 6) : 8, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 1.2 && lt < 3.8) g += `<g transform="translate(${lerp(330, 480, k)},${lerp(200, 250, k)}) rotate(${lerp(-10, 6, k)})"><rect x="-50" y="-12" width="100" height="24" fill="${MC.pink}" ${S(3)}/><path d="M-50,-12 L-62,0 L-50,12Z" fill="${MC.pink}" ${S(3)}/></g>`;
  if (lt > 3.8) g += `<g transform="translate(${lerp(480, 640, k2)},${lerp(250, 232, k2)})"><rect x="-26" y="-9" width="52" height="18" rx="6" fill="${MC.pink}" ${S(3)}/></g>` + glow(640, 232, 40, 0.6 * k2);
  return g;
});
// 26 "debt of this thread"
const R26 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 200, 0.5);
  g += fig(KRISH, 280, FL + 40, 0.54, false, { armF: lt > 2.2 ? -100 : -50, armB: -6, eyeOpen: blink(lt) }) + fig(DRAUP, 690, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 1.6, 480, 90, chip(0, 0, 'बहन', MC.red, 32)) + at(lt, 3.0, 480, 260, rakhi(0, 0, 0.55)) + hearts(lt + 3, 480, 250, 3);
  return g;
});
// 27 cloth never ends
const R27 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(DURY, 780, FL + 40, 0.5, true, { armF: -60 + sway(lt, 20, 6), armB: -6, eyeOpen: blink(lt) });
  g += fig(DRAUP, 380, FL + 40, 0.5, false, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) });
  const len = 380 * ease(prog(lt, 3.6, 6.6));
  g += `<rect x="${620 - len}" y="${FL + 20}" width="${len}" height="26" fill="${MC.pink}" ${S(4)}/><rect x="${620 - len}" y="${FL + 30}" width="${len}" height="8" fill="${MC.yellow}"/>`;
  if (lt > 5.6) g += glow(380, 150, 110, 0.6) + fade(prog(lt, 5.6, 6.4), fig(KRISH, 380, 330, 0.28, false, { armF: -100, armB: -6 }));
  return g;
});
// 28 debt of the thread
const R28 = mk((lt) => {
  let g = bgPlain('#fbe3c0', MC.saffron) + glow(480, 230, 210, 0.6);
  g += `<g transform="translate(480,${230 + 6 * Math.sin(lt * 2)})">${rakhi(0, 0, 1.4)}</g>` + hearts(lt, 480, 250, 6);
  g += at(lt, 0.8, 480, 450, chip(0, 0, 'धागे का क़र्ज़', MC.red, 34));
  return g;
});
// 29 original text vs later tradition
const R29 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += glow(260, 240, 170, 0.5) + at(lt, 0.4, 260, 240, book(0, 0, 1.4, 0.5));
  g += fig(DRAUP, 700, FL + 40, 0.44, true, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 5.8) g += at(lt, 5.8, 530, 210, `<rect x="-26" y="-9" width="52" height="18" rx="6" fill="${MC.pink}" ${S(3)}/>`, 1.2) + at(lt, 6.0, 480, 90, chip(0, 0, 'बाद में जुड़ा', MC.saffron, 28));
  if (lt > 10.4) g += fade(prog(lt, 10.4, 11.4), seated(MAN, 480, FL - 30, 0.34, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron));
  return g;
});
// 30 Indra and Indrani
const R30 = mk((lt) => {
  let g = bgBattle(lt) + army(1, lt, FL - 40, 7, '#2b120a') + army(-1, lt, FL - 40, 4, MC.blue);
  g += at(lt, 3.4, 480, 80, chip(0, 0, 'भविष्य पुराण', MC.green, 26));
  g += fig(INDRA, 400, FL + 30, 0.5, false, { armF: lt > 8.6 ? -100 : -30, armB: -6, eyeOpen: blink(lt) });
  const ix = lerp(120, 290, ease(prog(lt, 7.0, 8.2)));
  if (lt > 6.8) g += fig(INDRANI, ix, FL + 30, 0.5, false, { armF: lt > 8.3 ? -70 : 8, armB: -6, legSwing: walk(lt, lt < 8.2), eyeOpen: blink(lt + 1) });
  if (lt > 8.8) g += glow(460, 260, 70, 0.6) + at(lt, 8.8, 462, 262, rakhi(0, 0, 0.38));
  return g;
});
// 31 victory
const R31 = mk((lt) => {
  let g = bgBattle(lt) + glow(480, 250, 280, 0.35);
  g += fig(INDRA, 480, FL + 40, 0.56, false, { armF: -120, armB: -120 + sway(lt, 6, 5), eyeOpen: blink(lt) });
  g += wristBand(500, 150 + 0, 0.7) ;
  const fl = prog(lt, 1.0, 4.0);
  g += `<g opacity="${1 - fl}"><g transform="translate(${lerp(760, 960, fl)},0)">${army(1, lt, FL - 40, 4, '#2b120a')}</g></g>`;
  g += petals(lt, 31, 24);
  return g;
});
// 32 wife, not sister
const R32 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += fig(INDRA, 190, FL + 40, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(INDRANI, 330, FL + 40, 0.42, true, { armF: -70, armB: -6, eyeOpen: blink(lt + 1) });
  g += fig(BRO, 640, FL + 40, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(SIS, 790, FL + 40, 0.42, true, { armF: -70, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.3, 260, 130, chip(0, 0, 'पत्नी', MC.red, 30)) + at(lt, 2.6, 715, 130, chip(0, 0, 'बहन', MC.blue, 30));
  g += at(lt, 3.2, 715, 250, `<path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`);
  return g;
});
// 33 anyone could tie it; becomes brother-sister festival
const R33 = mk((lt) => {
  let g = bgPlain('#f8e7bf', MC.saffron);
  const pairs: [any, any][] = [[MUNI, BOY], [WOMAN, MAN], [BRO, { ...MAN, skin: '#f0c28e' }]];
  pairs.forEach(([a, b], i) => {
    const x = 170 + i * 310, o = lt > 5.0 && i !== 2 ? 1 - 0.65 * prog(lt, 5.0, 6.0) : 1;
    g += fade(prog(lt, i * 0.5, i * 0.5 + 0.6) * o, fig(a, x - 60, FL + 40, 0.38, false, { armF: -70, armB: -6, eyeOpen: blink(lt + i) }) + fig(b, x + 60, FL + 40, 0.36, true, { armF: 8, armB: -6 }) + at(lt, 1.8 + i * 0.6, x, 270, rakhi(0, 0, 0.3)));
  });
  if (lt > 5.2) g += glow(790, 250, 120, 0.5 * prog(lt, 5.2, 6.2)) + hearts(lt, 790, 260, 4);
  return g;
});
// 34 Karnavati sends the rakhi
const R34 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(QUEEN, 300, FL + 40, 0.52, false, { armF: lt > 2 ? -70 : 8, armB: -6, eyeOpen: blink(lt) }, { uttariya: MC.red });
  g += at(lt, 3.9, 480, 120, chip(0, 0, 'रानी कर्णावती', MC.maroon, 28));
  g += at(lt, 2.4, 450, 280, rakhi(0, 0, 0.4));
  const hx = lerp(560, 1100, ease(prog(lt, 4.6, 6.8)));
  g += horse(hx, FL + 40, 0.5, lt) + fig(MAN, hx - 10, FL - 25, 0.3, false, { armF: -40, armB: -6 });
  return g;
});
// 35 messenger rides
const R35 = mk((lt) => {
  let g = bgPlain('#fbe9c4', '#c9a25e') + `<path d="M0,330 Q240,290 480,320 T960,310 L960,${FL} L0,${FL}Z" fill="#e4b46a" ${S(3)}/>`;
  g += cloud(200, 100, 0.8) + cloud(700, 70, 1);
  const x = lerp(-120, 640, ease(prog(lt, 0, 5.4)));
  g += horse(x + 60, FL + 40, 0.72, lt * 2) + fig(MAN, x + 50, FL - 35, 0.34, false, { armF: -50, armB: -6 });
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'मुग़ल बादशाह', MC.green, 26));
  g += `<g transform="translate(850,${FL - 20})"><path d="M-60,0 L-40,-90 L40,-90 L60,0Z" fill="${MC.red}" ${S(4)}/></g>` + fade(prog(lt, 5.0, 5.8), fig(HUM, 860, FL + 40, 0.38, true, { armF: 8, armB: -6 }));
  return g;
});
// 36 historians disagree
const R36 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += fig(HUM, 480, FL + 40, 0.54, true, { armF: -60, armB: -6, headTilt: 6 * Math.sin(lt * 2), eyeOpen: blink(lt) });
  g += at(lt, 0.6, 330, 150, question(0, 0, 1)) + at(lt, 1.6, 560, 110, question(0, 0, 0.7)) + at(lt, 2.4, 240, 270, question(0, 0, 0.6));
  g += at(lt, 3.3, 760, 220, `<circle r="60" fill="${MC.cream}" ${S(5)}/><line y2="-40" ${S(5)}/><line x2="${28 * Math.cos(lt * 3)}" y2="${28 * Math.sin(lt * 3)}" ${S(5)}/><circle r="5" fill="${INK}"/>`);
  g += at(lt, 7.4, 480, 470, chip(0, 0, 'सिर्फ़ प्रचलित कहानी', MC.saffron, 28));
  return g;
});
// 37 today: thali
const R37 = mk((lt) => {
  let g = bgPlain('#f8e7bf', MC.saffron) + sunFace(160, 110 + 30 * (1 - ease(prog(lt, 4.2, 6.0))), 44);
  g += at(lt, 0.6, 480, 70, chip(0, 0, 'आज का त्योहार', MC.green, 28));
  g += at(lt, 4.8, 480, 340, thali(0, 0, 1.5, lt));
  g += fig(WOMAN, 780, FL + 40, 0.46, true, { armF: lt > 5 ? -60 + sway(lt, 8, 4) : 8, armB: -6, eyeOpen: blink(lt) });
  return g;
});
// 38 rakhi by courier
const R38 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e');
  const house = (x: number, c: string) => `<g transform="translate(${x},${FL})"><rect x="-70" y="-110" width="140" height="110" fill="${c}" ${S(4)}/><path d="M-85,-110 L0,-170 L85,-110Z" fill="${MC.red}" ${S(4)}/><rect x="-18" y="-60" width="36" height="60" fill="${MC.maroon}" ${S(3)}/></g>`;
  g += house(130, '#f2c96d') + house(830, '#f4d58c') + cloud(480, 90, 1);
  const k = ease(prog(lt, 0.4, 3.6));
  g += `<g transform="translate(${lerp(190, 770, k)},${300 - 120 * Math.sin(Math.PI * k)})"><rect x="-34" y="-26" width="68" height="52" fill="${MC.cream}" ${S(4)}/><rect x="-6" y="-26" width="12" height="52" fill="${MC.red}"/>${rakhi(0, -42, 0.28)}</g>`;
  g += fig(WOMAN, 260, FL + 40, 0.36, false, { armF: -60, armB: -6 }) + fig(BRO, 700, FL + 40, 0.36, true, { armF: lt > 3.8 ? -80 : 8, armB: -6 });
  return g;
});
// 39 Narali Purnima
const R39 = mk((lt) => {
  let g = bgWater(lt);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'नारली पूर्णिमा', MC.blue, 28));
  const bx = lt < 7.4 ? 300 : lerp(300, 860, ease(prog(lt, 7.4, 11)));
  g += boat(bx, 320, 1.0, lt);
  g += fig(MAN, bx - 20, 330, 0.34, false, { armF: lt > 5.0 && lt < 6.2 ? -110 : -40, armB: -6 }, { uttariya: MC.red });
  g += fig({ ...MAN, skin: '#c98a5a' }, bx + 50, 330, 0.3, false, { armF: 8, armB: -6 });
  if (lt > 5.2 && lt < 7.0) { const k = prog(lt, 5.2, 6.6); g += coconut(bx + 30 + 200 * k, 250 - 120 * Math.sin(Math.PI * k) + 90 * k, 1.4); }
  if (lt > 6.6 && lt < 7.6) g += `<circle cx="${bx + 230}" cy="340" r="${(lt - 6.6) * 40}" fill="none" stroke="#fff" stroke-width="3" opacity="${1 - (lt - 6.6)}"/>`;
  return g;
});
// 40 Jhulan Purnima: swing
const R40 = mk((lt) => {
  let g = bgForest(lt);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'झूलन पूर्णिमा', MC.pink, 28));
  const a = 12 * Math.sin(lt * 1.8);
  g += `<path d="M300,${FL} L420,110 M660,${FL} L540,110 M420,110 L540,110" fill="none" stroke="${MC.maroon}" stroke-width="12" stroke-linecap="round"/>`;
  g += `<g transform="rotate(${a} 480 110)"><line x1="400" y1="110" x2="400" y2="300" ${S(4)}/><line x1="560" y1="110" x2="560" y2="300" ${S(4)}/><rect x="380" y="296" width="200" height="22" rx="8" fill="${MC.red}" ${S(4)}/>` +
    fig(KRISH, 450, 300, 0.3, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig({ female: true, skin: '#f0c28e' }, 520, 300, 0.28, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }) + `<path d="M400,110 Q480,170 560,110" fill="none" stroke="${MC.pink}" stroke-width="8"/></g>`;
  g += petals(lt, 40, 18);
  return g;
});
// 41 janeu
const R41 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 190, 0.4);
  g += fig(MUNI, 330, FL + 40, 0.52, false, { armF: -90, armB: -6, eyeOpen: blink(lt) }) + fig({ ...MAN, beard: false }, 660, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.8, 480, 90, chip(0, 0, 'नया जनेऊ', MC.saffron, 28));
  g += at(lt, 1.6, 495, 220, `<path d="M-50,-40 C-80,40 0,70 50,-40" fill="none" stroke="${MC.white}" stroke-width="9"/><path d="M-50,-40 C-80,40 0,70 50,-40" fill="none" ${S(2)}/>`);
  return g;
});
// 42 not only real siblings
const R42 = mk((lt) => {
  let g = bgPlain('#f8e7bf', MC.saffron);
  g += at(lt, 0.2, 480, 70, chip(0, 0, 'सबसे सुंदर बात', MC.green, 28));
  g += fig(WOMAN, 130, FL + 40, 0.42, false, { armF: lt > 3.0 ? -70 + sway(lt, 5, 5) : 8, armB: -6, eyeOpen: blink(lt) });
  const others = [{ ...MAN, skin: '#f0c28e' }, BOY, { ...MAN, beard: true }, { ...WOMAN, skin: '#eab88a' }];
  others.forEach((o, i) => { g += fade(prog(lt, 3.6 + i * 1.0, 4.2 + i * 1.0), fig(o, 330 + i * 190, FL + 40, 0.38, true, { armF: 8, armB: -6, eyeOpen: blink(lt + i) }) + at(lt, 4.2 + i * 1.0, 300 + i * 190 + 10, 300, rakhi(0, 0, 0.26))); });
  return g;
});
// 43 one thread, big promise
const R43 = mk((lt) => {
  let g = bgPlain('#fbe3c0', MC.saffron) + glow(480, 240, 230, 0.6);
  g += `<g transform="translate(480,${240 + 8 * Math.sin(lt * 2)}) scale(${1 + 0.05 * Math.sin(lt * 3)})">${rakhi(0, 0, 1.6)}</g>`;
  const ppl = [WOMAN, MAN, BOY, QUEEN, BRO];
  ppl.forEach((o, i) => { g += fade(prog(lt, 0.5 + i * 0.4, 1.0 + i * 0.4), fig(o, 110 + i * 185, FL + 55, 0.3, i > 2, { armF: -50, armB: -6, eyeOpen: blink(lt + i) })); });
  g += at(lt, 5.3, 480, 70, chip(0, 0, 'बड़ा वचन', MC.red, 34));
  return g;
});
// 44 Rajasthan lumba, then the family meal
const R44 = mk((lt) => {
  let g = '';
  if (lt < 3.6) {
    g += bgPlain('#f8e7bf', MC.saffron);
    g += fig(QUEEN, 330, FL + 40, 0.5, false, { armF: -80, armB: -6, eyeOpen: blink(lt) }, { uttariya: MC.red }) + fig(WOMAN, 650, FL + 40, 0.5, true, { armF: -80, armB: -6, eyeOpen: blink(lt + 1) });
    g += `<g transform="translate(490,250)"><ellipse rx="26" ry="26" fill="none" stroke="${MC.yellow}" stroke-width="9"/></g>` + at(lt, 0.6, 490, 215, rakhi(0, 0, 0.3)) + at(lt, 0.4, 480, 70, chip(0, 0, 'लूँबा', MC.red, 30));
  } else {
    g += bgPlain('#f7e2b0');
    const ppl = [MAN, WOMAN, BOY, QUEEN, BRO];
    ppl.forEach((o, i) => { g += seated(o, 150 + i * 165, FL - 30, 0.32, i > 2, { armF: -50, armB: -40, eyeOpen: blink(lt + i) }, {}, MC.saffron); });
    g += `<ellipse cx="480" cy="${FL + 40}" rx="400" ry="22" fill="#d9a441" ${S(4)}/>`;
    for (let i = 0; i < 5; i++) g += at(lt, 3.9 + i * 0.25, 150 + i * 165, FL + 36, `<ellipse rx="22" ry="8" fill="${MC.cream}" ${S(2)}/>`);
  }
  return g;
});
// 45 family reunion
const R45 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 240, 220, 0.4);
  const ppl = [MAN, WOMAN, BOY, QUEEN, BRO];
  ppl.forEach((o, i) => { g += seated(o, 150 + i * 165, FL - 30, 0.34, i > 2, { armF: -40 + sway(lt, 6, 3 + i), armB: -40, eyeOpen: blink(lt + i) }, {}, MC.red); });
  g += hearts(lt, 480, 300, 6) + at(lt, 0.5, 480, 70, chip(0, 0, 'रिश्ते फिर जुड़ें', MC.red, 28));
  return g;
});
// 46 old quarrels forgotten
const R46 = mk((lt) => {
  let g = bgPlain('#f8e7bf', MC.saffron);
  const k = ease(prog(lt, 4.0, 7.0));
  g += fig(BRO, lerp(250, 400, k), FL + 40, 0.52, lt > 3.6, { armF: lt > 3.6 ? -80 : -30, armB: -6, eyeOpen: blink(lt) });
  g += fig({ ...MAN, skin: '#c98a5a', beard: true }, lerp(710, 560, k), FL + 40, 0.52, lt < 3.6, { armF: lt > 3.6 ? -80 : -30, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt < 3.6) g += at(lt, 1.0, 480, 200, `<path d="M-30,-20 L-10,0 L-26,10 L0,40" fill="none" stroke="${MC.red}" stroke-width="8"/>`);
  if (lt > 7.2) g += at(lt, 7.2, 480, 300, rakhi(0, 0, 0.5)) + glow(480, 300, 80, 0.5) + hearts(lt, 480, 260, 5);
  if (lt > 10.4) for (let i = 0; i < 2; i++) g += fade(prog(lt, 10.4 + i * 0.4, 11 + i * 0.4), fig(i ? WOMAN : BOY, 120 + i * 720, FL + 50, 0.34, i > 0, { armF: -60, armB: -6 }));
  return g;
});
// 47 recap: they kept their word
const R47 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 240, 230, 0.5);
  g += fig(BALI, 170, FL + 40, 0.5, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }) + fig(KRISH, 790, FL + 40, 0.5, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 1) });
  g += `<g transform="translate(480,250)">${rakhi(0, 0, 1.0)}</g>`;
  g += at(lt, 8.6, 480, 80, chip(0, 0, 'वचन निभाया', MC.green, 32));
  return g;
});

// ---- teaser: Janmashtami ----
const nightSky = (lt: number) => bgNight(lt) + `<path d="M0,${FL - 20} L960,${FL - 20} L960,540 L0,540Z" fill="#0b0b2a"/>`;
const R48 = mk((lt) => {
  let g = nightSky(lt) + moon(760, 120 + 4 * Math.sin(lt * 0.4), 60, 0.9);
  g += `<g transform="translate(300,${FL - 20})"><rect x="-120" y="-120" width="240" height="120" fill="#17173f" ${S(4)}/><path d="M-140,-120 L0,-200 L140,-120Z" fill="#241a4f" ${S(4)}/><rect x="-24" y="-80" width="48" height="80" fill="${MC.yellow}" opacity="${(0.6 + 0.3 * Math.sin(lt * 3)).toFixed(2)}"/></g>`;
  g += at(lt, 1.0, 480, 80, chip(0, 0, 'अगली कहानी', MC.yellow, 32));
  return g;
});
const R49 = mk((lt) => {
  let g = nightSky(lt);
  g += `<rect x="260" y="130" width="440" height="${FL - 150}" fill="#3a3a4a" ${S(5)}/>` + `<g>${bars(380, 580, 190, 340, 6)}</g><rect x="380" y="190" width="200" height="150" fill="${MC.yellow}" opacity="${(0.25 + 0.15 * Math.sin(lt * 2)).toFixed(2)}"/>`;
  g += moon(120, 100, 44, 0.9);
  return g;
});
const R50 = mk((lt) => {
  let g = bgPlain('#1d1b30', '#2a2530') + bars(80, 880, 40, 300, 12);
  g += seated({ ...MAN, dhoti: MC.white }, 330, FL - 20, 0.4, false, { armF: -40, armB: -40, eyeOpen: blink(lt) }, {}, MC.maroon) + seated(QUEEN, 600, FL - 20, 0.4, true, { armF: -40, armB: -40, eyeOpen: blink(lt + 1) }, {}, MC.maroon);
  g += glow(480, 380, 30 + 15 * Math.sin(lt * 2), 0.4);
  return g;
});
const R51 = mk((lt) => {
  let g = bgPlain('#1d1b30', '#2a2530');
  g += glow(480, 360, 120 + 20 * prog(lt, 1, 3), 0.9 * prog(lt, 0.4, 2)) + at(lt, 0.8, 480, 380, baby(0, 0, 1.2));
  g += fig({ ...MAN, skin: '#8a6a50' }, 160, FL + 50, 0.34, false, { armF: 8, armB: -6, headTilt: 30, eyeOpen: 0.1 }) + fig({ ...MAN, skin: '#8a6a50' }, 800, FL + 50, 0.34, true, { armF: 8, armB: -6, headTilt: 30, eyeOpen: 0.1 });
  if (lt > 5.4) for (let i = 0; i < 2; i++) { const k = prog(lt, 5.4 + i * 0.3, 8.0); g += `<g transform="translate(${360 + i * 240},${FL - 20 + 80 * k}) rotate(${(i ? 1 : -1) * 40 * k})"><ellipse rx="26" ry="16" fill="none" stroke="#9a9a9a" stroke-width="8"/></g>`; }
  return g;
});
const R52 = mk((lt) => {
  let g = bgWater(lt).replace(/#2f6fb5/, '#1c3f78') + `<rect width="${W}" height="${H}" fill="#0a0a2a" opacity=".35"/>`;
  const r = rnd(9); for (let i = 0; i < 40; i++) { const x = r() * W, y = ((lt * 300 + r() * 540) % 540); g += `<line x1="${x}" y1="${y}" x2="${x - 8}" y2="${y + 22}" stroke="#cfe0f0" stroke-width="2" opacity=".6"/>`; }
  const x = lerp(80, 760, ease(prog(lt, 0.2, 7.6)));
  g += fig({ ...MAN, skin: '#8a6a50' }, x, 400, 0.4, false, { armF: -70, armB: -6, legSwing: walk(lt, true) }) + glow(x + 40, 260, 40, 0.7) + at(lt, 0.3, x + 40, 255, baby(0, 0, 0.35));
  return g;
});
const R53 = mk((lt) => {
  let g = nightSky(lt) + glow(480, 260, 260, 0.5);
  g += moon(160, 110, 50, 0.95);
  g += at(lt, 0.4, 480, 300, baby(0, 0, 1.5));
  g += at(lt, 1.4, 480, 90, chip(0, 0, 'कृष्ण जन्माष्टमी', MC.yellow, 38));
  g += petals(lt, 53, 22);
  return g;
});
// recap filler for the long stretch with no narration yet (kept calm)
const FILL = [R3, R4, R12, R16, R18, R28, R33, R40, R43, R45];
// closing
const R54 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  g += seated(MAN, 300, FL - 20, 0.4, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + at(lt, 0.4, 640, 190, `<g>${rakhi(0, 0, 0.9)}</g>`);
  g += at(lt, 0.3, 480, 80, question(0, 0, 1.1));
  return g;
});
const R55 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(690, 130, 50 + 3 * Math.sin(lt));
  g += fig(KRISH, 300, FL + 40, 0.56, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + at(lt, 0.5, 690, 270, T(0, 0, 'जय श्री कृष्ण', 60, MC.red)) + petals(lt, 7, 26);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 8.2, R1], [8.2, 19.0, R2], [19.0, 24.4, R3], [24.4, 35.9, R4], [35.9, 41.4, R5], [41.4, 54.8, R6], [54.8, 62.6, R7], [62.6, 66.6, R8],
  [66.6, 74.1, R9], [74.1, 83.0, R10], [83.0, 88.8, R11], [88.8, 96.5, R12], [96.5, 108.6, R13], [108.6, 117.0, R14], [117.0, 121.1, R15],
  [121.1, 128.0, R16], [128.0, 134.7, R17], [134.7, 143.2, R18], [143.2, 153.9, R19], [153.9, 159.9, R20], [159.9, 167.0, R21],
  [167.0, 173.0, R22], [173.0, 180.5, R23], [180.5, 187.2, R24], [187.2, 194.4, R25], [194.4, 199.2, R26], [199.2, 206.0, R27],
  [206.0, 211.5, R28], [211.5, 225.8, R29], [225.8, 237.6, R30], [237.6, 242.8, R31], [242.8, 248.9, R32], [248.9, 257.2, R33],
  [257.2, 264.3, R34], [264.3, 271.0, R35], [271.0, 280.8, R36], [280.8, 289.2, R37], [289.2, 294.0, R38], [294.0, 305.5, R39],
  [305.5, 313.6, R40], [313.6, 318.3, R41], [318.3, 326.8, R42], [326.8, 334.8, R43], [334.8, 343.0, R44], [343.0, 353.0, R45],
  [353.0, 365.4, R46], [365.4, 377.5, R47], [377.5, 391.5, R48], [391.5, 405.5, R49], [405.5, 419.2, R50], [419.2, 429.3, R51],
  [429.3, 437.9, R52], [437.9, 451.9, R53],
];
// filler 451.9 -> 984.0 in ~14 s cuts
{
  const a = 451.9, b = 984.0, n = Math.ceil((b - a) / 14);
  for (let i = 0; i < n; i++) LIST.push([a + (b - a) * i / n, a + (b - a) * (i + 1) / n, FILL[i % FILL.length]]);
}
LIST.push([984.0, 988.0, R54], [988.0, 992.1, R55]);
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
