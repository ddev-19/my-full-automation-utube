// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, bowShape, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  KRISH, ARJ, MUNI, QUEEN, MAN, WOMAN, gandiva, book, frame, bgForest, bgNight, bgPlain, bgWater, diya, bgCourt, badge,
} from './mb3';
import { RAM, LAX, SITA, VISH, DASH, KING2, KING3, ox } from './mb2';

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
const gnd = (c = '#3a2a22', y = FL) => `<rect x="0" y="${y}" width="${W}" height="${H - y}" fill="${c}"/><rect x="0" y="${y}" width="${W}" height="5" fill="${INK}"/>`;
const newMoon = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#120d26" stroke="#fff6d8" stroke-width="3" stroke-dasharray="4 7"/>`;
const A0 = { armF: 8, armB: -6 };

// ---- cast (new looks built from existing figure options) ----
const LAKSHMI = { female: true, skin: '#f2c08a' };
const VISHNU = { skin: '#2f5fa8', crown: 'ram', dhoti: MC.yellow, uttariya: MC.white };
const SHIVA = { skin: '#dfe6ee', bun: true, beard: true, dhoti: '#b8794a', uttariya: INK };
const RAVANA = { skin: '#3a3f5c', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: INK };
const HANU = { skin: '#e8892b', dhoti: MC.red, uttariya: MC.yellow };
const SUGRIV = { skin: '#b5793a', crown: 'king', dhoti: MC.green, uttariya: MC.red };
const BHARAT = { skin: '#e5a06a', bun: true, dhoti: '#c98a3a', uttariya: MC.white };
const ELDER = { ...MAN, beard: true, bun: true, bunColor: '#f4f1ea' };
const VALMIKI = { ...MUNI };
const TULSI = { ...MUNI, dhoti: MC.saffron, uttariya: MC.white, skin: '#d9a070' };
const ASURA = { skin: '#6b5a9a', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: INK };
const GURU = { skin: '#e0a06a', bun: true, bunColor: '#2f6fb5', beard: true, dhoti: MC.white, uttariya: MC.blue };
const MAHAVIR = { skin: '#f0c28e', dhoti: MC.white, uttariya: MC.white };
const KALI = { female: true, skin: '#2b3a6b' };
const POTTER = { skin: '#c98a5a', dhoti: '#b3541e', uttariya: MC.cream };
const MERCH = { ...MAN, bun: true, bunColor: MC.red, uttariya: MC.yellow };
const INDRA = { ...KING3, skin: '#d9b36a', dhoti: MC.blue, uttariya: MC.white };
const BOWI = gandiva;
const diyaItem = `<g transform="translate(9,-185)">${diya(0, 0, 1, 0)}</g>`;
const tridentItem = `<g transform="translate(9,-185)"><line x1="0" y1="60" x2="0" y2="-230" ${S(8)}/><line x1="0" y1="60" x2="0" y2="-230" stroke="${MC.yellow}" stroke-width="4"/><path d="M-26,-240 L-26,-270 M0,-240 L0,-290 M26,-240 L26,-270 M-26,-240 Q0,-220 26,-240" fill="none" ${S(6)}/></g>`;
const maceItem = `<g transform="translate(9,-185)"><line x1="0" y1="-20" x2="0" y2="-150" ${S(10)}/><circle cx="0" cy="-170" r="34" fill="${MC.yellow}" ${S(5)}/></g>`;
const hanu = (x: number, y: number, s: number, flip: boolean, pose: any, lt = 0) =>
  `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><path d="M-20,-250 C-120,-230 -150,-350 -90,-430 C-70,-450 -50,-430 -60,-410" fill="none" stroke="#e8892b" stroke-width="16" stroke-linecap="round"/><path d="M-20,-250 C-120,-230 -150,-350 -90,-430" fill="none" ${S(3)}/></g>` + fig(HANU, x, y, s, flip, pose, { handItem: maceItem });

// ---- props ----
const ganesh = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cy="-60" rx="64" ry="72" fill="#e8a04a" ${S(4)}/><path d="M-50,-50 Q0,-20 50,-50" fill="none" stroke="${MC.red}" stroke-width="8"/><ellipse cx="-62" cy="-176" rx="34" ry="42" fill="#f0b46a" ${S(4)}/><ellipse cx="62" cy="-176" rx="34" ry="42" fill="#f0b46a" ${S(4)}/><circle cy="-170" r="52" fill="#e8a04a" ${S(4)}/><path d="M-50,-200 L-30,-246 L0,-222 L30,-246 L50,-200Z" fill="${MC.yellow}" ${S(3)}/><circle cx="-20" cy="-178" r="5" fill="${INK}"/><circle cx="20" cy="-178" r="5" fill="${INK}"/><path d="M0,-165 C-6,-120 24,-100 34,-110 C30,-96 -4,-90 -16,-120" fill="#e8a04a" ${S(4)}/><path d="M22,-150 L36,-120" stroke="#fff8ec" stroke-width="7" stroke-linecap="round"/><circle cx="-50" cy="-40" r="14" fill="#fff0c4" ${S(3)}/></g>`;
const elephant = (x: number, y: number, s = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cy="-130" rx="120" ry="70" fill="#ece6d8" ${S(4)}/>` + [-80, -40, 40, 80].map((lx, i) => `<rect x="${lx - 14}" y="-80" width="28" height="${80 + 4 * Math.sin(t * 7 + i)}" fill="#ece6d8" ${S(3)}/>`).join('') + `<rect x="-60" y="-190" width="120" height="50" rx="14" fill="${MC.red}" ${S(3)}/><circle cx="125" cy="-165" r="52" fill="#ece6d8" ${S(4)}/><ellipse cx="100" cy="-160" rx="30" ry="44" fill="#d9d0bd" ${S(3)}/><path d="M160,-150 C196,-110 190,-60 160,-46" fill="none" stroke="#ece6d8" stroke-width="30" stroke-linecap="round"/><path d="M160,-150 C196,-110 190,-60 160,-46" fill="none" ${S(3)}/><path d="M148,-130 C176,-126 190,-100 176,-90" fill="none" stroke="#fff8ec" stroke-width="8" stroke-linecap="round"/><circle cx="138" cy="-180" r="5" fill="${INK}"/></g>`;
const kalash = (x: number, y: number, s = 1, glo = 0) => `<g transform="translate(${x},${y}) scale(${s})">${glo ? `<circle cy="-80" r="110" fill="url(#glowY)" opacity="${glo}"/>` : ''}<path d="M-50,-120 C-70,-60 -50,-10 -30,0 L30,0 C50,-10 70,-60 50,-120Z" fill="${MC.yellow}" ${S(4)}/><path d="M-56,-120 L56,-120 L44,-140 L-44,-140Z" fill="${MC.saffron}" ${S(4)}/><path d="M-50,-60 Q0,-40 50,-60" fill="none" stroke="${MC.red}" stroke-width="6"/><ellipse cy="-160" rx="34" ry="28" fill="#8a5a2b" ${S(3)}/><path d="M-30,-180 C-60,-220 -20,-240 0,-190 C20,-240 60,-220 30,-180" fill="${MC.leaf}" ${S(3)}/></g>`;
const dog = (x: number, y: number, s = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cy="-70" rx="64" ry="34" fill="#c98a5a" ${S(4)}/>` + [-42, -20, 26, 46].map((lx, i) => `<rect x="${lx - 7}" y="-50" width="14" height="${50 + 4 * Math.sin(t * 9 + i)}" fill="#c98a5a" ${S(3)}/>`).join('') + `<circle cx="74" cy="-104" r="28" fill="#c98a5a" ${S(4)}/><path d="M60,-126 L52,-92 L72,-100Z" fill="#8a5a2b" ${S(3)}/><ellipse cx="98" cy="-96" rx="14" ry="10" fill="#8a5a2b" ${S(3)}/><circle cx="80" cy="-110" r="4" fill="${INK}"/><path d="M-62,-80 Q-88,-110 -80,-126" fill="none" stroke="#c98a5a" stroke-width="12" stroke-linecap="round"/></g>`;
const crow = (x: number, y: number, s = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="56" ry="30" fill="#25212e" ${S(4)}/><path d="M-10,-6 Q-40,${-50 - 14 * Math.sin(t * 9)} -70,-20Z" fill="#25212e" ${S(3)}/><circle cx="50" cy="-16" r="20" fill="#25212e" ${S(4)}/><path d="M66,-18 L92,-10 L66,-4Z" fill="${MC.yellow}" ${S(3)}/><circle cx="54" cy="-22" r="4" fill="#fff"/><path d="M-54,4 L-90,20 L-50,18Z" fill="#25212e" ${S(3)}/></g>`;
const marigold = (x: number, y: number, rx: number, ry: number, n = 10, k = 1) => Array.from({ length: n }, (_, i) => { const a = Math.PI * (0.05 + 0.9 * i / (n - 1)); return i / n < k ? `<circle cx="${(x + rx * Math.cos(a)).toFixed(1)}" cy="${(y + ry * Math.sin(a)).toFixed(1)}" r="9" fill="${i % 2 ? MC.saffron : MC.yellow}" ${S(2)}/>` : ''; }).join('');
const throne = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-300" width="160" height="220" rx="20" fill="${MC.maroon}" ${S(5)}/><path d="M-80,-300 Q0,-360 80,-300Z" fill="${MC.yellow}" ${S(4)}/><rect x="-100" y="-90" width="200" height="90" rx="10" fill="${MC.yellow}" ${S(5)}/><rect x="-100" y="-90" width="200" height="22" fill="url(#tri)"/></g>`;
const paduka = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">` + [-26, 26].map((dx) => `<ellipse cx="${dx}" cy="0" rx="22" ry="38" fill="#c98a3a" ${S(3)}/><circle cx="${dx}" cy="-24" r="6" fill="${MC.yellow}" ${S(2)}/>`).join('') + `</g>`;
const house = (x: number, w: number, h: number, lit: number, col = '#3a2530', t = 0) => `<g><rect x="${x}" y="${FL - h}" width="${w}" height="${h}" fill="${col}" ${S(4)}/><path d="M${x - 10},${FL - h} L${x + w / 2},${FL - h - 50} L${x + w + 10},${FL - h}Z" fill="${lit ? MC.red : '#2a1a22'}" ${S(4)}/>` +
  `<rect x="${x + w / 2 - 20}" y="${FL - 70}" width="40" height="70" rx="18" fill="${lit ? '#ffcf5a' : '#1a1016'}" ${S(3)}/><rect x="${x + 16}" y="${FL - h + 24}" width="28" height="34" fill="${lit ? '#ffcf5a' : '#1a1016'}" ${S(3)}/><rect x="${x + w - 44}" y="${FL - h + 24}" width="28" height="34" fill="${lit ? '#ffcf5a' : '#1a1016'}" ${S(3)}/>` +
  (lit ? Array.from({ length: Math.floor(w / 36) }, (_, i) => diya(x + 24 + i * 36, FL - h + 2, 0.4, t + i)).join('') : '') + `</g>`;
const town = (lt: number, t0: number, rate: number) => {
  const xs = [20, 150, 290, 420, 560, 690, 820];
  return xs.map((x, i) => { const on = lt > t0 + i * rate; return house(x, 110 + (i % 3) * 16, 120 + (i * 37) % 60, on ? 1 : 0, '#3a2530', lt); }).join('');
};
const mountain = (x: number, y: number, s = 1, col = '#8a6a3a') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-260,0 C-220,-120 -120,-220 0,-230 C120,-220 220,-120 260,0Z" fill="${col}" ${S(5)}/><path d="M-200,-40 C-160,-130 -100,-180 -40,-196 M40,-196 C110,-170 170,-110 200,-40" fill="none" stroke="${MC.leaf}" stroke-width="10" stroke-linecap="round"/><path d="M-120,-20 L-100,-70 M-20,-10 L0,-60 M90,-20 L110,-70" fill="none" ${S(3)}/>${tree(-130, -80, 0.22)}${tree(120, -90, 0.2)}</g>`;
const rain = (lt: number, n = 70, skip = null as any) => { const r = rnd(9); let g = ''; for (let i = 0; i < n; i++) { const x0 = r() * W, sp = 500 + r() * 300, ph = r() * 600; const y = ((lt * sp + ph) % 520); const x = (x0 - y * 0.2 + W) % W; if (skip && x > skip[0] && x < skip[1] && y > skip[2]) continue; g += `<line x1="${x.toFixed(0)}" y1="${y.toFixed(0)}" x2="${(x - 6).toFixed(0)}" y2="${(y + 26).toFixed(0)}" stroke="#bcd6f0" stroke-width="2.5" opacity=".8"/>`; } return g; };
const hut = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-90,0 L-90,-110 L90,-110 L90,0Z" fill="#a0603a" ${S(4)}/><path d="M-120,-100 L0,-200 L120,-100Z" fill="#d9b04a" ${S(4)}/><rect x="-22" y="-70" width="44" height="70" rx="20" fill="#2b170a"/></g>`;
const bigDiya = (x: number, y: number, s: number, lt: number, flame: boolean, rays = 0) => `<g transform="translate(${x},${y}) scale(${s})">${flame ? `<circle cy="-50" r="${100 + 8 * Math.sin(lt * 9)}" fill="url(#fireg)"/><path d="M0,-80 C16,-56 14,-30 0,-20 C-14,-30 -16,-56 0,-80Z" fill="${MC.yellow}" ${S(2.5)}/><path d="M0,-62 C7,-48 6,-36 0,-30 C-6,-36 -7,-48 0,-62Z" fill="${MC.saffron}"/>` : ''}<path d="M-50,-20 Q0,36 50,-20Z" fill="#b3541e" ${S(3)}/><path d="M-50,-20 L50,-20" ${S(3)}/>${flame ? '' : `<path d="M44,-20 L64,-34" stroke="#fff" stroke-width="4"/>`}</g>`;
const coins = (lt: number, seed = 4, n = 20) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x = 40 + r() * 880, sp = 60 + r() * 60, ph = r() * 500; const y = (lt * sp + ph) % 470 + 10; g += `<ellipse cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" rx="${(10 * Math.abs(Math.cos(lt * 3 + i))) + 3}" ry="10" fill="${MC.yellow}" ${S(2)}/>`; } return g; };
const dawn = `<rect width="${W}" height="${H}" fill="url(#warg)"/>`;

// A1 night, Ayodhya rooftops slowly light up
const A1 = mk((lt) => bgNight(lt) + `<path d="M0,${FL - 60} Q480,${FL - 90} 960,${FL - 60}" fill="none"/>` + gnd('#2a1a22') + town(lt, 5.4, 0.7));
// A2 people run to the Sarayu
const A2 = mk((lt) => {
  let g = bgNight(lt) + gnd('#3a2a22', FL + 10) + `<rect x="0" y="${FL + 40}" width="${W}" height="${H}" fill="#1f3d78"/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M${-40 + ((i * 190 + lt * 25) % 1040)},${FL + 70 + i * 8} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`;
  for (let i = 0; i < 12; i++) g += diya(60 + i * 80, FL + 30, 0.42, lt + i);
  const P = [MAN, WOMAN, { ...MAN, uttariya: MC.red }, { ...WOMAN, skin: '#eab88a' }, ELDER, { ...MAN, skin: '#f0c28e' }];
  P.forEach((p, i) => { const x = lerp(-80 - i * 90, 330 + i * 75, ease(prog(lt, 0, 5.2))); g += fig(p, x, FL + 20, 0.36, false, { ...A0, legSwing: walk(lt, lt < 5.2, i) }); });
  if (lt > 6.2) { const x = lerp(1100, 780, ease(prog(lt, 6.2, 10.5))); g += glow(x, 150, 120, 0.8) + chariot(x, 190, 0.34, lt) + `<path d="M${x - 70},120 q-50,-30 -20,-50 M${x + 70},120 q50,-30 20,-50" fill="none" ${S(5)}/>`; }
  return g;
});
// A3 date, new moon
const A3 = mk((lt) => {
  let g = bgNight(lt) + gnd('#2a1a22', FL + 10);
  g += lt > 10.8 ? newMoon(480, 160, 80) : moon(480, 160, 80, 0.3);
  for (let i = 0; i < 9; i++) g += at(lt, 0.4 + i * 0.35, 90 + i * 97, FL + 30, diya(0, 0, 0.7, lt + i));
  g += at(lt, 4.4, 480, 290, chip(0, 0, '२९ अक्टूबर २०२७', MC.saffron, 30));
  return g;
});
// A4 Ram or Lakshmi?
const A4 = mk((lt) => {
  let g = bgPlain('#2a1f4a', '#3a2a22') + gnd('#3a2a22', FL + 10);
  g += glow(480, 250, 200, 0.5) + bigDiya(480, FL - 10, 0.9, lt, true);
  g += fade(pop(lt, 2.0), fig(RAM, 230, FL + 40, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { handItem: BOWI }));
  g += fade(pop(lt, 5.9), fig(LAKSHMI, 740, FL + 40, 0.5, true, { armF: -50 + sway(lt, 6), armB: -6, eyeOpen: blink(lt + 1) }, { handItem: lotusInHand }));
  g += at(lt, 0.8, 480, 160, T(0, 0, '?', 90, MC.yellow));
  return g;
});
// A5 Dashrath's word; Ram leaves
const A5 = mk((lt) => {
  let g = '';
  if (lt < 5.2) {
    g += bgCourt(lt) + fig(DASH, 720, FL + 40, 0.5, true, { armF: -40, armB: -6, headTilt: 10, eyeOpen: blink(lt) }) + fig(RAM, 330, FL + 40, 0.5, false, { armF: lt > 2 ? -100 : 8, armB: lt > 2 ? -100 : -6, headTilt: 6, eyeOpen: blink(lt) });
    g += at(lt, 2.0, 520, 120, `<rect x="-60" y="-34" width="120" height="68" rx="14" fill="${MC.cream}" ${S(3)}/><path d="M-36,-10 L36,-10 M-36,12 L20,12" ${S(3)}/>`);
  } else {
    g += bgForest(lt) + fig(RAM, lerp(-80, 560, ease(prog(lt, 5.2, 8.6))), FL + 40, 0.5, false, { ...A0, legSwing: walk(lt, lt < 8.6) }, { handItem: BOWI });
    g += at(lt, 6.4, 780, 110, glow(0, 0, 80, 0.7) + `<text y="30" text-anchor="middle" font-family="NSB" font-weight="800" font-size="90" fill="${MC.red}">१४</text>`);
  }
  return g;
});
// A6 Ram, Sita, Lakshman in forest
const A6 = mk((lt) => {
  let g = bgForest(lt);
  const x = lerp(-120, 520, ease(prog(lt, 0, 4.4)));
  g += fig(LAX, x - 230, FL + 50, 0.42, false, { ...A0, legSwing: walk(lt, lt < 4.4, 2) }, { handItem: BOWI });
  g += fig(SITA, x - 120, FL + 50, 0.42, false, { ...A0, legSwing: 0 });
  g += fig(RAM, x, FL + 50, 0.46, false, { ...A0, legSwing: walk(lt, lt < 4.4) }, { handItem: BOWI });
  return g;
});
// A7 Ravana takes Sita; Hanuman
const A7 = mk((lt) => {
  let g = bgForest(lt) + `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${0.15 + 0.2 * prog(lt, 0.3, 1.5)}"/>`;
  const rx = lerp(260, 1150, ease(prog(lt, 0.6, 3.6)));
  g += fig(SITA, rx - 110, FL - 20, 0.28, true, { armF: -80, armB: -80, headTilt: 10 });
  g += fig(RAVANA, rx, FL + 40, 0.5, false, { ...A0, legSwing: walk(lt, true) });
  if (lt > 2.6) g += hanu(lerp(-120, 220, ease(prog(lt, 2.6, 4.0))), FL + 40, 0.42, false, { armF: -60, armB: -6, legSwing: walk(lt, true) }, lt);
  return g;
});
// A8 army crosses to Lanka, Ravana falls
const A8 = mk((lt) => {
  let g = bgWater(lt) + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#c9a25e"/>` + palace(790, FL - 10, 0.6);
  const adv = ease(prog(lt, 0, 4.4));
  g += hanu(lerp(-100, 200, adv), FL + 50, 0.38, false, { armF: -60, armB: -6, legSwing: walk(lt, lt < 4.4) }, lt) + fig(SUGRIV, lerp(-200, 110, adv), FL + 50, 0.36, false, { ...A0, legSwing: walk(lt, lt < 4.4, 1) }) + hanu(lerp(-300, 20, adv), FL + 60, 0.32, false, { armF: -60, armB: -6, legSwing: walk(lt, lt < 4.4, 2) }, lt);
  g += fig(RAM, lerp(-60, 400, adv), FL + 50, 0.5, false, { armF: lt > 3.4 ? -80 : 8, armB: -6, legSwing: walk(lt, lt < 4.4, 3) }, { handItem: BOWI });
  const fall = ease(prog(lt, 4.7, 5.8));
  g += `<g transform="translate(640,${FL + 40}) rotate(${-90 * fall} 0 0)">${figure({ ...RAVANA, pose: { ...A0, eyeOpen: fall > 0.5 ? 0.1 : 1 } }).replace(/^/, `<g transform="scale(0.5)">`) + '</g>'}</g>`;
  if (lt > 4.7) g += glow(640, FL - 100, 140 * prog(lt, 4.7, 5.6), 0.9 - 0.4 * prog(lt, 5.6, 7)) + fire(790, FL - 10, 0.5, lt);
  return g;
});
// A9 fourteen years; Bharat with padukas on throne
const A9 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  const k = ease(prog(lt, 0.2, 1.0));
  g += `<g transform="translate(${lerp(480, 170, ease(prog(lt, 2.2, 3.0)))},${lerp(200, 140, ease(prog(lt, 2.2, 3.0)))}) scale(${k * 0.9})">${badge(0, 0, '१४', 'साल', MC.red, 1)}</g>`;
  g += at(lt, 2.8, 700, FL + 20, throne(0, 0, 0.9) + paduka(0, -95, 0.7));
  g += fig(BHARAT, 480, FL + 40, 0.5, false, { armF: lt > 3 ? -100 : 8, armB: lt > 3 ? -100 : -6, headTilt: 8, eyeOpen: blink(lt) });
  return g;
}, 0.05);
// A10 Bharat at Nandigram
const A10 = mk((lt) => {
  let g = bgForest(lt) + at(lt, 0.1, 150, FL - 40, `<g opacity=".55">${palace(0, 0, 0.42)}</g>`);
  g += `<path d="M230,${FL - 6} Q330,${FL - 30} 420,${FL - 6}" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="3 12" opacity=".7"/>`;
  g += hut(740, FL, 1.2) + seated(BHARAT, 560, FL - 30, 0.42, false, { armF: -70, armB: -60, eyeOpen: 0.15 + 0.85 * (lt > 3 ? 0 : 1) }, {}, MC.saffron);
  if (lt > 3.4) g += glow(560, 250, 90, 0.6);
  return g;
});
// A11 Hanuman brings the news
const A11 = mk((lt) => {
  let g = bgForest(lt);
  const hx = lerp(-100, 470, ease(prog(lt, 0, 4.6)));
  for (let i = 0; i < 3; i++) g += cloud(200 + i * 240 - (lt * 30) % 100, 110 + (i % 2) * 40, 0.5, '#fffaf0');
  g += hanu(hx, FL - 90 + 6 * Math.sin(lt * 4), 0.42, false, { armF: -120, armB: -80, legSwing: 10 * Math.sin(lt * 6) }, lt);
  g += fig(BHARAT, 720, FL + 40, 0.5, true, { armF: lt > 4.8 ? -100 : 8, armB: lt > 4.8 ? -100 : -6, eyeOpen: blink(lt) });
  if (lt > 5.0) g += glow(720, 200, 90 * prog(lt, 5, 6), 0.8) + petals(lt, 5, 16);
  return g;
});
// A12 Pushpak vimana
const A12 = mk((lt) => {
  let g = dawn;
  for (let i = 0; i < 4; i++) g += cloud(((i * 300 - lt * 60) % 1300 + 1300) % 1300 - 150, 100 + (i % 3) * 120, 0.8, '#ffffff');
  const by = 430 + 8 * Math.sin(lt * 2);
  g += `<g transform="translate(470,${by})"><path d="M-130,-150 C-260,-220 -300,-120 -200,-80Z M130,-150 C260,-220 300,-120 200,-80Z" fill="${MC.pink}" ${S(4)}/>${chariot(0, 0, 0.95, lt).replace(/<line[^>]*\/><path d="M-110[^>]*\/>/, '')}</g>`;
  const fy = by - 104;
  g += fig(LAX, 420, fy, 0.34, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(SITA, 490, fy, 0.34, false, { armF: 8, armB: -6 }) + fig(RAM, 560, fy, 0.36, false, { armF: lt > 3 ? -60 : 8, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 3.2) g += fade(prog(lt, 3.2, 4.4), `<g transform="translate(830,${FL + 20})">${palace(0, 0, 0.32)}</g>`);
  return g;
});
// A13 arrival: Bharat places padukas; queens
const A13 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const a = ease(prog(lt, 0, 1.5));
  g += fig(LAX, lerp(-100, 100, a), FL + 50, 0.4, false, { ...A0, legSwing: walk(lt, lt < 1.5) }) + fig(SITA, lerp(-200, 200, a), FL + 50, 0.4, false, { ...A0 }) + fig(RAM, lerp(-60, 330, a), FL + 50, 0.44, false, { ...A0, legSwing: walk(lt, lt < 1.5, 1) }, { handItem: BOWI });
  const b = ease(prog(lt, 1.2, 2.0));
  g += fig(BHARAT, 560, FL + 40, 0.44, true, { armF: lt > 1.7 ? 50 : 8, armB: lt > 1.7 ? 40 : -6, headTilt: 20 * Math.sin(Math.PI * Math.min(1, prog(lt, 1.7, 3.2))) });
  g += at(lt, 2.4, 410, FL + 60, paduka(0, 0, 0.6));
  if (lt > 5.7) [{ ...QUEEN }, { ...QUEEN, skin: '#e2a46e' }, { ...QUEEN, skin: '#f0c28e' }].forEach((q, i) => { g += fade(prog(lt, 5.8 + i * 0.6, 6.3 + i * 0.6), fig(q, 660 + i * 100, FL + 55, 0.42, true, { armF: -100, armB: -100, eyeOpen: blink(lt + i) })); });
  return g;
});
// A14 flowers shower
const A14 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + palace(480, FL - 20, 0.7) + glow(480, 250, 260, 0.5);
  g += fig(LAX, 260, FL + 50, 0.42, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + fig(SITA, 690, FL + 50, 0.42, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) });
  const k = ease(prog(lt, 0.8, 3.2));
  g += fig(RAM, lerp(300, 420, k), FL + 50, 0.46, false, { armF: lerp(8, -60, k), armB: lerp(-6, -40, k), eyeOpen: blink(lt) }) + fig(BHARAT, lerp(640, 540, k), FL + 50, 0.46, true, { armF: lerp(8, -60, k), armB: lerp(-6, -40, k) });
  return g + petals(lt, 11, 60);
});
// A15 fourteen years pass, children grow
const A15 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  for (let k = 0; k < 2; k++) { const a = lt * 1.3 + k * Math.PI; const x = 480 + 380 * Math.cos(a), y = 330 + 200 * Math.sin(a); g += k ? moon(x, y, 34, 0.35) : sunFace(x, y, 30); }
  const gr = ease(prog(lt, 3.4, 7.0)); const s = lerp(0.2, 0.44, gr);
  g += fade(1 - prog(lt, 5.2, 6.0), fig({ ...MAN, skin: '#f0c28e', dhoti: MC.yellow }, 480, FL + 40, s, false, { ...A0, eyeOpen: blink(lt) }));
  g += fade(prog(lt, 5.2, 6.0), fig({ ...MAN, skin: '#f0c28e', dhoti: MC.yellow, beard: false, uttariya: MC.red }, 480, FL + 40, s, false, { ...A0, eyeOpen: blink(lt) }));
  g += at(lt, 0.5, 200, 120, badge(0, 0, '१४', 'साल', MC.red, 0.55));
  return g;
});
// A16 old people wait by the road each morning
const A16 = mk((lt) => {
  const cyc = (lt % 3) / 3;
  let g = dawn + sunFace(480, lerp(230, 140, ease(cyc)), 40);
  g += gnd('#c9a25e', FL - 40) + `<path d="M420,${H} L540,${H} L500,${FL - 40} L460,${FL - 40}Z" fill="#e7c98a" ${S(3)}/>`;
  const joy = prog(lt, 5.1, 6.0);
  g += fig(ELDER, 300, FL + 40, 0.46, false, { armF: lerp(-115, -100, joy), armB: lerp(-6, -100, joy), headTilt: -6, eyeOpen: blink(lt) }) + fig({ ...WOMAN, skin: '#eab88a' }, 680, FL + 40, 0.44, true, { armF: lerp(-110, -100, joy), armB: lerp(-6, -100, joy), eyeOpen: blink(lt + 1) });
  if (lt > 5.1) g += glow(480, 250, 300 * joy, 0.6) + petals(lt, 17, 30);
  return g;
});
// A17 the joy repeated in diyas
const A17 = mk((lt) => {
  let g = bgNight(lt) + gnd('#2a1a22', FL + 10);
  for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) g += at(lt, 0.9 + i * 0.3 + r * 0.15, 70 + i * 100 + r * 40, FL + 20 + r * 50, diya(0, 0, 0.8, lt + i + r));
  return g + glow(480, 300, 250 * prog(lt, 1, 4), 0.35);
});
// A18 two forms of the story
const A18 = mk((lt) => {
  let g = bgPlain('#3a1f4a', '#3a2a22') + `<rect x="0" y="0" width="480" height="${H}" fill="#5a2a6a" opacity=".45"/>` + gnd('#3a2a22', FL + 10);
  g += fig(RAM, 230, FL + 40, 0.5, false, { ...A0, eyeOpen: blink(lt) }, { handItem: BOWI }) + fig(LAKSHMI, 730, FL + 40, 0.5, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 1) }, { handItem: lotusInHand });
  g += glow(230, 260, 150 + 20 * Math.sin(lt * 3), 0.45) + glow(730, 260, 150 + 20 * Math.sin(lt * 3 + 2), 0.45);
  g += at(lt, 3.4, 480, 270, `<path d="M0,-260 L-14,-180 L14,-110 L-14,-30 L14,60 L0,140 L0,270" fill="none" stroke="${MC.yellow}" stroke-width="8"/>`.replace('M0,-260', 'M0,-200'));
  return g;
});
// A19 Valmiki: Chaitra, not Kartik; tradition later
const A19 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + sunFace(800, 90, 34);
  g += `<path d="M90,${FL} C100,330 90,250 110,190 L130,190 C150,250 140,330 150,${FL}Z" fill="${MC.maroon}" ${S(4)}/>` + [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${60 + (i % 3) * 60}" cy="${160 + Math.floor(i / 3) * 40}" r="44" fill="${MC.pink}" ${S(3)}/>`).join('');
  g += seated(VALMIKI, 360, FL - 30, 0.44, false, { armF: -20 + sway(lt, 10, 5), armB: -6, headTilt: 10 }, {}, MC.saffron) + `<g transform="translate(430,${FL - 50})"><rect x="-50" y="-30" width="100" height="50" rx="6" fill="${MC.cream}" ${S(3)}/><path d="M-36,-14 L36,-14 M-36,0 L30,0" ${S(2)}/></g>`;
  g += at(lt, 3.3, 230, 110, chip(0, 0, 'चैत्र', MC.green, 30));
  g += lt > 6.0 && lt < 8.2 ? at(lt, 6.0, 760, 290, bigDiya(0, 0, 0.8, lt, true) + `<path d="M-70,-110 L70,30 M70,-110 L-70,30" stroke="${MC.red}" stroke-width="14" stroke-linecap="round"/>`) : '';
  if (lt > 8.2) { const r = rnd(8); for (let i = 0; i < 14; i++) g += at(lt, 8.2 + i * 0.3, 540 + r() * 360, 250 + r() * 150, diya(0, 0, 0.6, lt + i)); }
  return g;
});
// A20 Tulsidas: decorated Ayodhya
const A20 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + palace(690, FL - 20, 0.75);
  g += `<path d="M20,70 Q480,150 940,70" fill="none" ${S(5)}/>` + Array.from({ length: 14 }, (_, i) => `<path d="M${60 + i * 64},${80 + 42 * Math.sin((60 + i * 64) / 960 * Math.PI)} l14,30 l14,-30Z" fill="${i % 2 ? MC.saffron : MC.green}" ${S(2)}/>`).join('');
  g += seated(TULSI, 250, FL - 30, 0.46, false, { armF: -20 + sway(lt, 10, 5), armB: -6 }, {}, MC.saffron) + book(340, FL - 40, 0.4, 0.4);
  g += marigold(690, 230, 120, 40, 12, prog(lt, 0.5, 3));
  if (lt > 6.0) g += at(lt, 6.0, 690, 380, bigDiya(0, 0, 0.6, lt, true) + `<path d="M-60,-100 L60,20 M60,-100 L-60,20" stroke="${MC.red}" stroke-width="12" stroke-linecap="round"/>`);
  return g;
});
// A21 millions of lamps
const A21 = mk((lt) => {
  let g = bgNight(lt) + palace(480, FL - 30, 0.7) + glow(480, 260, 260, 0.35) + gnd('#2a1a22', FL + 10);
  const r = rnd(21);
  for (let i = 0; i < 70; i++) { const x = 30 + r() * 900, y = FL + 15 + r() * 90, t0 = r() * 5.5; g += at(lt, t0, x, y, diya(0, 0, 0.3 + (y - FL) / 300, lt + i)); }
  [[MAN, 200], [WOMAN, 340], [ELDER, 620], [{ ...WOMAN, skin: '#eab88a' }, 780]].forEach(([p, x], i) => { g += fade(prog(lt, 1 + i * 0.5, 1.6 + i * 0.5), fig(p, x, FL + 90, 0.3, false, { armF: -60, armB: -6 }, { handItem: diyaItem })); });
  return g;
});
// A22 second story: Lakshmi
const A22 = mk((lt) => {
  let g = bgPlain('#ffe3b0', '#e8a04a') + glow(480, 230, 300, 0.6) + coins(lt, 4, 16);
  g += lotus(480, FL + 30, 1.5, 1);
  g += fade(pop(lt, 1.4), fig(LAKSHMI, 480, FL + 10, 0.52, false, { armF: -50 + sway(lt, 6), armB: -6, eyeOpen: blink(lt) }, { handItem: lotusInHand }));
  return g;
});
// A23 samudra manthan
const A23 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/><rect x="0" y="250" width="${W}" height="${H}" fill="#2f6fb5"/>`;
  for (let i = 0; i < 7; i++) g += `<path d="M${-40 + ((i * 160 + lt * 24) % 1040)},${290 + i * 26} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`;
  const pull = Math.sin(lt * 3);
  g += `<rect x="0" y="${FL - 10}" width="250" height="${H}" fill="#c9a25e"/><rect x="710" y="${FL - 10}" width="250" height="${H}" fill="#c9a25e"/>`;
  g += `<g transform="translate(480,400) rotate(${4 * pull})">${mountain(0, 0, 0.9, '#8a6a3a').replace('<g transform="translate(0,0) scale(0.9)">', '<g transform="scale(0.9)">')}</g>`;
  const sp = `M200,${FL - 120} C300,340 380,300 480,300 C600,300 660,330 760,${FL - 120}`;
  g += `<path d="${sp}" fill="none" stroke="${INK}" stroke-width="26" stroke-linecap="round"/><path d="${sp}" fill="none" stroke="${MC.green}" stroke-width="18" stroke-linecap="round"/><path d="${sp}" fill="none" stroke="${MC.yellow}" stroke-width="6" stroke-dasharray="4 16" stroke-linecap="round"/>`;
  g += `<g transform="translate(190,${FL - 125})"><circle r="24" fill="${MC.green}" ${S(4)}/><circle cx="-8" cy="-6" r="4" fill="${INK}"/></g>`;
  [[KING2, 60], [ARJ, 140], [KING3, 20]].forEach(([p, x], i) => { g += fig(p, x + 40 - 14 * pull, FL + 20 + i * 10, 0.36, false, { armF: -20 - 20 * pull, armB: -30, headTilt: -8 }); });
  [[ASURA, 900], [{ ...ASURA, skin: '#7a4a6a' }, 820], [{ ...ASURA, crown: 'none', bun: true }, 930]].forEach(([p, x], i) => { g += fig(p, x - 40 + 14 * pull, FL + 20 + i * 10, 0.36, true, { armF: -20 + 20 * pull, armB: -30, headTilt: -8 }); });
  return g;
});
// A24 halahal: Shiva holds the poison
const A24 = mk((lt) => {
  let g = bgNight(lt) + gnd('#2a1a22', FL + 10) + glow(480, 250, 200, 0.4);
  const sm = ease(prog(lt, 1.0, 4.1));
  if (lt > 0.4) g += `<g opacity="${1 - 0.9 * prog(lt, 4.0, 4.6)}">` + [0, 1, 2].map((i) => cloud(lerp(140 + i * 60, 470, sm) + 15 * Math.sin(lt * 3 + i), 260 + i * 40 - 60 * sm, lerp(1.3, 0.5, sm), '#4d7a3a')).join('') + `</g>`;
  g += fig(SHIVA, 560, FL + 50, 0.56, true, { armF: lt > 4 ? -30 : 8, armB: -6, eyeOpen: lt > 4 ? 0.15 : blink(lt) }, { handItem: tridentItem });
  g += moon(534, 150, 14, 0.3);
  if (lt > 4.1) g += at(lt, 4.1, 552, 262, `<ellipse rx="30" ry="12" fill="#2f6fb5" ${S(3)}/>`);
  return g;
});
// A25 more treasures: cow, elephant, amrit
const A25 = mk((lt) => {
  let g = bgPlain('#ffe9c4', '#c9a25e');
  g += fade(pop(lt, 0.1), glow(170, 320, 150, 0.6) + ox(170, FL + 20, 1.0, lt)) + fade(pop(lt, 2.1), glow(560, 300, 170, 0.6) + elephant(500, FL + 30, 0.95, lt)) + fade(pop(lt, 3.6), kalash(860, FL + 30, 1.1, 0.7));
  return g + `<g transform="translate(0,0)">${petals(lt, 25, 14)}</g>`;
});
// A26 Lakshmi rises from the waves on a lotus
const A26 = mk((lt) => {
  let g = dawn + glow(480, 200, 220, 0.5);
  const rise = ease(prog(lt, 0.2, 4.6));
  const by = lerp(640, 430, rise);
  g += lotus(480, by + 10, 2.0, 1) + fig(LAKSHMI, 480, by - 10, 0.5, false, { armF: lt > 4.6 ? -50 : 8, armB: -6, eyeOpen: blink(lt) }, lt > 4.6 ? { handItem: lotusInHand } : {});
  g += `<rect x="0" y="440" width="${W}" height="${H}" fill="#2f6fb5"/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M${-40 + ((i * 200 + lt * 24) % 1040)},${462 + i * 16} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`;
  if (lt > 7.2) g += glow(480, 250, 160 * prog(lt, 7.2, 8), 0.8);
  return g;
});
// A27 Lakshmi chooses Vishnu
const A27 = mk((lt) => {
  let g = bgPlain('#fbe7b8', '#c9a25e') + glow(800, 250, 200, 0.4);
  [[KING2, 80], [KING3, 190], [MUNI, 300]].forEach(([p, x], i) => { g += fade(prog(lt, 0.5 + i * 0.4, 1 + i * 0.4), fig(p, x, FL + 30 + i * 10, 0.36, false, { armF: -60 + sway(lt, 10, 4 + i), armB: -6, eyeOpen: blink(lt + i) })); });
  const lx = lerp(400, 640, ease(prog(lt, 4.3, 8.4)));
  g += fig(VISHNU, 820, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(LAKSHMI, lx, FL + 40, 0.46, false, { armF: -30, armB: -6, legSwing: walk(lt, lt > 4.3 && lt < 8.4) }, lt < 8.4 ? { handItem: `<g transform="translate(9,-150)">${garland(0, 0, 34, 46)}</g>` } : {});
  if (lt > 8.4) g += at(lt, 8.4, 800, 296, garland(0, 0, 38, 20)) + glow(800, 250, 120, 0.7) + petals(lt, 5, 20);
  return g;
});
// A28 Lakshmi walks a night village; stops at a clean lit home
const A28 = mk((lt) => {
  let g = bgNight(lt) + gnd('#2a1a22', FL + 10);
  g += house(90, 180, 150, 0, '#3a2530', lt) + `<g transform="translate(150,${FL + 10})"><rect x="-20" y="-20" width="40" height="20" fill="#6b4a3a" ${S(3)}/><circle cx="30" cy="-10" r="12" fill="#5a4a3a" ${S(2)}/></g>`;
  g += house(650, 220, 170, 1, '#5a3030', lt);
  g += marigold(760, FL + 40, 70, 16, 10, prog(lt, 5, 6.5));
  const lx = lerp(-100, 520, ease(prog(lt, 0, 5.0)));
  g += glow(lx, 280, 90, 0.5) + fig(LAKSHMI, lx, FL + 50, 0.44, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 5.0), eyeOpen: blink(lt) });
  if (lt > 5.2) g += glow(700, 300, 200 * prog(lt, 5.2, 6.4), 0.5) + petals(lt, 3, 12);
  return g;
});
// A29 cleaning, rangoli
const A29 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#d9b46a') + house(560, 300, 200, 0, '#a0603a', lt);
  g += fig({ ...WOMAN, skin: '#d9915a' }, 240, FL + 40, 0.5, false, { armF: lt < 2.6 ? -30 + 22 * Math.sin(lt * 6) : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt < 2.6) g += `<g transform="translate(${310 + 14 * Math.sin(lt * 6)},${FL + 30}) rotate(-20)"><line x1="0" y1="0" x2="50" y2="-120" ${S(6)}/><path d="M-20,0 L20,0 L10,-24 L-10,-24Z" fill="${MC.yellow}" ${S(3)}/></g>`;
  const k = prog(lt, 2.6, 4.4);
  if (k > 0) { g += `<g transform="translate(440,${FL + 60}) scale(1,0.4)"><circle r="${100 * k}" fill="${MC.cream}" ${S(3)}/>` + Array.from({ length: 8 }, (_, i) => `<ellipse cx="${(70 * k * Math.cos(i * Math.PI / 4)).toFixed(1)}" cy="${(70 * k * Math.sin(i * Math.PI / 4)).toFixed(1)}" rx="${26 * k}" ry="${16 * k}" fill="${[MC.red, MC.saffron, MC.green, MC.pink][i % 4]}" transform="rotate(${i * 45} ${(70 * k * Math.cos(i * Math.PI / 4)).toFixed(1)} ${(70 * k * Math.sin(i * Math.PI / 4)).toFixed(1)})" ${S(2)}/>`).join('') + `<circle r="${18 * k}" fill="${MC.yellow}" ${S(2)}/></g>`; }
  return g;
});
// A30 Lakshmi-Ganesh puja
const A30 = mk((lt) => {
  let g = bgPlain('#4a1a2a', '#3a2a22') + glow(480, 240, 280, 0.4) + `<rect x="220" y="${FL - 40}" width="520" height="60" rx="8" fill="${MC.maroon}" ${S(4)}/><rect x="220" y="${FL - 40}" width="520" height="14" fill="url(#tri)"/>`;
  g += fig(LAKSHMI, 360, FL - 35, 0.42, false, { armF: -50 + sway(lt, 5), armB: -6, eyeOpen: blink(lt) }, { handItem: lotusInHand }) + ganesh(600, FL - 40, 0.8);
  for (let i = 0; i < 6; i++) g += at(lt, 0.4 + i * 0.5, 200 + i * 112, FL + 60, diya(0, 0, 0.6, lt + i));
  g += fig(WOMAN, 100, FL + 60, 0.38, false, { armF: -100, armB: -100 }) + fig(MAN, 870, FL + 60, 0.38, true, { armF: -100, armB: -100 });
  return g;
});
// A31 a belief
const A31 = mk((lt) => {
  let g = bgPlain('#2a1f4a', '#3a2a22') + glow(480, 330, 260, 0.5);
  g += seated(MAN, 360, FL - 20, 0.44, false, { armF: -100, armB: -100, eyeOpen: 0.12, headTilt: 6 }, {}, MC.saffron) + seated({ ...WOMAN, skin: '#eab88a' }, 600, FL - 20, 0.44, true, { armF: -100, armB: -100, eyeOpen: 0.12 }, {}, MC.saffron);
  g += bigDiya(480, FL + 50, 0.8, lt, true);
  g += at(lt, 0.4, 480, 90, chip(0, 0, 'मान्यता', MC.saffron, 30));
  return g;
});
// A32 wealth and wisdom together
const A32 = mk((lt) => {
  let g = bgPlain('#fbe7b8', '#c9a25e');
  const k = ease(prog(lt, 8.2, 9.6));
  const lx = lerp(200, 340, k), gx = lerp(760, 620, k);
  g += fig(LAKSHMI, lx, FL + 40, 0.46, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }, { handItem: lotusInHand }) + ganesh(gx, FL + 30, 0.85);
  if (lt < 8.2) {
    const tilt = lt > 3.4 ? 8 * Math.sin(lt * 1.5) : 0;
    g += `<g transform="translate(480,250)"><line x1="0" y1="-20" x2="0" y2="150" ${S(8)}/><g transform="rotate(${tilt} 0 -20)"><line x1="-130" y1="-20" x2="130" y2="-20" ${S(8)}/><g transform="translate(-130,-20)"><line x1="-36" y1="50" x2="36" y2="50" ${S(3)}/><path d="M-50,50 Q0,90 50,50Z" fill="${MC.yellow}" ${S(4)}/><ellipse cx="0" cy="38" rx="20" ry="8" fill="${MC.yellow}" ${S(3)}/></g><g transform="translate(130,-20)"><path d="M-50,50 Q0,90 50,50Z" fill="${MC.cream}" ${S(4)}/><rect x="-22" y="20" width="44" height="30" fill="${MC.blue}" ${S(3)}/></g></g></g>`.replace('<line x1="-36" y1="50" x2="36" y2="50" stroke', '');
  } else g += glow(480, 250, 200 * k, 0.5);
  return g;
});
// A33 not from a single text
const A33 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + book(480, 240, 1.3, 0.3);
  g += at(lt, 1.2, 480, 200, T(0, 20, '?', 100, MC.red));
  g += fig(LAKSHMI, 170, FL + 40, 0.4, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }, { handItem: lotusInHand }) + ganesh(800, FL + 30, 0.7);
  return g;
});
// A34 the diya: clay, oil, wick
const A34 = mk((lt) => {
  let g = bgPlain('#3a2030', '#3a2a22') + gnd('#3a2a22', FL + 10);
  g += at(lt, 2.3, 200, 140, `<ellipse rx="60" ry="42" fill="#b3541e" ${S(4)}/><path d="M-30,-10 Q0,10 30,-10" fill="none" ${S(3)}/>`);
  g += at(lt, 3.8, 480, 140, `<path d="M0,-50 C30,-10 34,20 0,36 C-34,20 -30,-10 0,-50Z" fill="${MC.yellow}" ${S(4)}/><path d="M-10,-4 Q-6,10 2,14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`);
  g += at(lt, 4.8, 760, 140, `<path d="M-40,30 C-20,-10 20,10 40,-30" fill="none" stroke="#fffaf0" stroke-width="12" stroke-linecap="round"/><path d="M-40,30 C-20,-10 20,10 40,-30" fill="none" ${S(3)}/>`);
  g += bigDiya(480, FL + 30, 2.2, lt, lt > 6.0) + (lt > 6.0 ? glow(480, 330, 260 * prog(lt, 6, 7), 0.4) : '');
  return g;
});
// A35 potter makes diyas
const A35 = mk((lt) => {
  let g = bgPlain('#fbe7b8', '#d9b46a') + sunFace(840, 90, 34);
  g += `<rect x="90" y="${FL - 30}" width="300" height="20" fill="#8a5a2b" ${S(4)}/><rect x="130" y="${FL - 10}" width="16" height="60" fill="#8a5a2b"/><rect x="330" y="${FL - 10}" width="16" height="60" fill="#8a5a2b"/>`;
  g += seated(POTTER, 250, FL - 20, 0.44, false, { armF: -20 + sway(lt, 8, 6), armB: -30, headTilt: 12, eyeOpen: blink(lt) }, {}, MC.saffron);
  g += `<g transform="translate(360,${FL - 20})"><ellipse rx="64" ry="14" fill="#8a5a2b" ${S(4)}/>${[0, 1, 2, 3].map((i) => { const a = lt * 8 + i * 1.57; return `<line x1="${(50 * Math.cos(a)).toFixed(1)}" y1="${(8 * Math.sin(a)).toFixed(1)}" x2="${(-50 * Math.cos(a)).toFixed(1)}" y2="${(-8 * Math.sin(a)).toFixed(1)}" stroke="${INK}" stroke-width="2"/>`; }).join('')}<path d="M-28,-2 Q0,-40 28,-2Z" fill="#b3541e" ${S(3)}/></g>`;
  for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const n = r * 9 + i; g += at(lt, 1.0 + n * 0.25, 470 + i * 50, 170 + r * 60, `<path d="M-22,-8 Q0,16 22,-8Z" fill="#b3541e" ${S(2.5)}/>`); }
  return g;
});
// A36 five days
const A36 = mk((lt) => {
  let g = bgNight(lt) + gnd('#2a1a22', FL + 10);
  g += at(lt, 0.1, 480, 70, chip(0, 0, 'पाँच दिन', MC.saffron, 30));
  const ts = [3.0, 4.3, 5.4, 7.4, 8.6];
  const icons = [kalash(0, 0, 0.5), bigDiya(0, 30, 0.6, lt, true), lotus(0, 20, 0.8), mountain(0, 40, 0.3), fig(MAN, -24, 60, 0.18, false, { armF: -50, armB: -6 }) + fig(WOMAN, 24, 60, 0.18, true, { armF: -50, armB: -6 })];
  ts.forEach((t, i) => { const x = 130 + i * 175; g += at(lt, t, x, 230, icons[i]); g += at(lt, t + 0.2, x, FL + 20, diya(0, 0, 1.0, lt + i)); });
  if (lt > 9.9) g += glow(480, 400, 420 * prog(lt, 9.9, 11.5), 0.5);
  return g;
});
// A37 Jain: Mahavir nirvana
const A37 = mk((lt) => {
  let g = bgNight(lt) + gnd('#2a1a22', FL + 10) + newMoon(150, 110, 44);
  const n = ease(prog(lt, 2.7, 5.0));
  g += glow(480, 270, 140 + 160 * n, 0.5);
  g += lotus(480, FL - 5, 1.3, 1) + seated(MAHAVIR, 480, FL - 40, 0.5, false, { armF: -70, armB: -60, eyeOpen: 0.1 }, {}, MC.cream);
  if (lt > 5.4) g += `<g transform="translate(480,${lerp(260, 70, ease(prog(lt, 5.4, 7.4)))})">${glow(0, 0, 50, 0.9)}<path d="M0,-30 C12,-14 12,2 0,10 C-12,2 -12,-14 0,-30Z" fill="${MC.yellow}" ${S(2)}/></g>`;
  for (let i = 0; i < 5; i++) g += at(lt, 0.6 + i * 0.4, 100 + i * 190, FL + 45, diya(0, 0, 0.6, lt + i));
  return g;
});
// A38 Sikh: Guru Hargobind returns
const A38 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  g += `<g><rect x="-20" y="190" width="300" height="${FL - 190}" fill="#b08a5a" ${S(5)}/>` + Array.from({ length: 7 }, (_, i) => `<rect x="${-10 + i * 44}" y="170" width="28" height="30" fill="#b08a5a" ${S(4)}/>`).join('') + `<path d="M90,${FL - 20} L90,300 Q150,240 210,300 L210,${FL - 20}Z" fill="#2b170a" ${S(4)}/></g>`;
  g += `<rect x="520" y="${FL - 70}" width="460" height="120" fill="#2f6fb5"/>` + `<rect x="520" y="${FL - 70}" width="460" height="6" fill="${INK}"/>`;
  g += `<g opacity=".95">${temple(760, FL - 60, 0.5)}</g>`;
  const gx = lerp(150, 470, ease(prog(lt, 0.2, 5.4)));
  g += fig(GURU, gx, FL + 40, 0.5, false, { ...A0, legSwing: walk(lt, lt < 5.4) });
  for (let i = 0; i < 7; i++) g += at(lt, 4.6 + i * 0.3, 540 + i * 62, FL + 60, diya(0, 0, 0.5, lt + i));
  return g;
});
// A39 different stories, one light
const A39 = mk((lt) => {
  let g = bgPlain('#2a1f4a', '#3a2a22') + gnd('#3a2a22', FL + 10);
  const k = ease(prog(lt, 0.5, 2.6));
  const cols = [MC.saffron, MC.blue, MC.green, MC.pink];
  cols.forEach((c, i) => { const x = lerp(140 + i * 227, 480, k), y = lerp(250 + (i % 2) * 90, FL - 10, k); g += fade(1 - 0.6 * k, `<circle cx="${x}" cy="${y - 20}" r="50" fill="${c}" opacity=".5"/>` + diya(x, y, 0.8, lt + i)); });
  g += glow(480, 330, 120 + 220 * k, 0.5 + 0.3 * k) + bigDiya(480, FL + 10, 1.6, lt, true);
  return g;
});
// A40 North India
const A40 = mk((lt) => {
  let g = bgNight(lt) + temple(480, FL - 20, 0.8) + gnd('#2a1a22', FL + 10) + glow(480, 250, 220, 0.3);
  for (let i = 0; i < 10; i++) g += at(lt, 0.3 + i * 0.25, 60 + i * 93, FL + 30, diya(0, 0, 0.6, lt + i));
  g += fig(WOMAN, 250, FL + 70, 0.4, false, { armF: -60, armB: -6 }, { handItem: diyaItem }) + fig({ ...MAN, skin: '#f0c28e' }, 140, FL + 100, 0.24, false, { armF: -60, armB: -6 }, { handItem: diyaItem }) + fig(MAN, 720, FL + 70, 0.4, true, { armF: -60, armB: -6 }, { handItem: diyaItem });
  return g;
});
// A41 Gujarat: new ledgers
const A41 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#d9b46a') + `<rect x="260" y="${FL - 30}" width="440" height="30" fill="#8a5a2b" ${S(4)}/><rect x="280" y="${FL}" width="20" height="60" fill="#8a5a2b"/><rect x="660" y="${FL}" width="20" height="60" fill="#8a5a2b"/>`;
  g += seated(MERCH, 400, FL - 55, 0.46, false, { armF: 20, armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron);
  const o = ease(prog(lt, 1.0, 2.2));
  g += `<g transform="translate(560,${FL - 60})"><rect x="-70" y="-50" width="140" height="56" rx="4" fill="${MC.red}" ${S(4)}/><rect x="-62" y="-42" width="124" height="40" fill="${MC.cream}" opacity="${o}"/><path d="M-20,-30 h40 M0,-38 v32 M-20,-30 v-6 M20,-30 v6 M20,-8 h-6" stroke="${MC.red}" stroke-width="5" fill="none" opacity="${o}"/></g>`;
  g += at(lt, 3.1, 160, 200, `<circle r="16" fill="${MC.yellow}" ${S(3)}/><circle cx="34" cy="14" r="16" fill="${MC.yellow}" ${S(3)}/><circle cx="-8" cy="32" r="16" fill="${MC.yellow}" ${S(3)}/>`) + diya(200, FL - 40, 0.7, lt) + diya(760, FL - 40, 0.7, lt + 1);
  return g;
});
// A42 Bengal / Odisha: Kali puja
const A42 = mk((lt) => {
  let g = bgPlain('#1d1240', '#3a1a2a') + gnd('#3a1a2a', FL + 10) + glow(480, 250, 240, 0.4);
  g += fig(KALI, 480, FL + 40, 0.52, false, { armF: -50 + sway(lt, 5), armB: -40, eyeOpen: blink(lt) }, { handItem: lotusInHand });
  g += marigold(480, 260, 70, 20, 0, 0);
  for (let i = 0; i < 8; i++) g += at(lt, 0.3 + i * 0.3, 90 + i * 110, FL + 60, `<circle r="14" fill="${MC.red}" ${S(2)}/><circle r="6" fill="${MC.yellow}"/>`);
  for (let i = 0; i < 4; i++) g += diya(200 + i * 190, FL + 20, 0.6, lt + i);
  return g;
});
// A43 South India: oil bath at dawn
const A43 = mk((lt) => {
  let g = dawn + sunFace(800, lerp(300, 150, ease(prog(lt, 0, 3))), 36) + gnd('#c9a25e', FL - 10);
  g += fig({ ...MAN, dhoti: MC.white, uttariya: MC.white }, 420, FL + 40, 0.5, false, { armF: -100, armB: -100, headTilt: 6, eyeOpen: 0.3 });
  const dr = ((lt * 2) % 1);
  g += `<g transform="translate(470,${FL - 290})"><path d="M-40,-20 Q0,30 40,-20Z" fill="#c98a3a" ${S(4)}/></g>`;
  for (let i = 0; i < 3; i++) { const p = (dr + i / 3) % 1; g += `<ellipse cx="${470 + 4 * i}" cy="${FL - 280 + 50 * p}" rx="5" ry="8" fill="${MC.yellow}" ${S(1.5)} opacity="${1 - p * 0.6}"/>`; }
  g += `<g transform="translate(220,${FL + 30})"><path d="M-40,0 L40,0 L50,-80 L-50,-80Z" fill="#c98a3a" ${S(4)}/><ellipse cy="-80" rx="50" ry="12" fill="#5a9ad6" ${S(3)}/></g>`;
  g += diya(700, FL + 40, 0.7, lt) + diya(760, FL + 60, 0.6, lt + 1);
  return g;
});
// A44 Maharashtra: clay forts
const A44 = mk((lt) => {
  let g = bgPlain('#fbe7b8', '#d9b46a');
  const tw = (x: number, h: number, t0: number) => at(lt, t0, x, FL + 10, `<rect x="-40" y="${-h}" width="80" height="${h}" fill="#a0603a" ${S(4)}/>` + [-34, -10, 14].map((dx) => `<rect x="${dx}" y="${-h - 20}" width="22" height="20" fill="#a0603a" ${S(3)}/>`).join('') + `<rect x="-14" y="-50" width="28" height="50" rx="12" fill="#2b170a"/>`);
  g += `<path d="M300,${FL + 10} L660,${FL + 10} L620,${FL - 80} L340,${FL - 80}Z" fill="#8a4f2a" ${S(4)}/>` + tw(300, 150, 1.0) + tw(660, 150, 1.6) + tw(480, 200, 2.2);
  g += at(lt, 3.6, 480, FL - 240, `<line x1="0" y1="0" x2="0" y2="60" ${S(4)}/><path d="M0,0 L44,14 L0,28Z" fill="${MC.saffron}" ${S(3)}/>`);
  g += fig({ ...MAN, skin: '#f0c28e' }, 150, FL + 70, 0.3, false, { armF: -40 + sway(lt, 15, 4), armB: -6, eyeOpen: blink(lt) }) + fig({ ...WOMAN, skin: '#eab88a' }, 810, FL + 70, 0.3, true, { armF: -40 + sway(lt, 15, 4.5), armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 6.6) { for (let i = 0; i < 8; i++) g += at(lt, 6.6 + i * 0.2, 340 + i * 40, FL + 10 - (i % 2) * 70, diya(0, 0, 0.35, lt + i)); g += glow(480, FL - 40, 260 * prog(lt, 6.6, 8), 0.4); }
  return g;
});
// A45 Nepal Tihar
const A45 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>`;
  g += `<path d="M0,330 L160,150 L260,260 L400,110 L560,300 L700,170 L820,260 L960,180 L960,${H} L0,${H}Z" fill="#dce8f4" ${S(4)}/><path d="M400,110 L360,170 L400,150 L430,180Z M160,150 L130,200 L170,190Z" fill="#fff" ${S(2)}/>` + gnd('#c9a25e', FL - 30);
  g += temple(480, FL - 20, 0.6);
  g += marigold(480, 80, 440, 100, 24, prog(lt, 0.8, 3.5));
  for (let i = 0; i < 8; i++) g += at(lt, 3.0 + i * 0.3, 90 + i * 110, FL + 40, diya(0, 0, 0.6, lt + i));
  return g;
});
// A46 crow, dog, cow are honoured
const A46 = mk((lt) => {
  let g = bgPlain('#fbe7b8', '#d9b46a');
  const tilak = (x: number, y: number) => `<circle cx="${x}" cy="${y}" r="6" fill="${MC.red}"/>`;
  g += at(lt, 0.1, 200, 230 + 6 * Math.sin(lt * 3), crow(0, 0, 1.0, lt) + marigold(10, 18, 30, 16, 5, 1).replace(/^/, ''));
  g += at(lt, 2.6, 480, FL + 30, dog(0, 0, 1.5, lt) + marigold(74, -100, 34, 34, 7, 1)) + tilak(560, FL - 140);
  g += at(lt, 4.3, 790, FL + 20, ox(0, 0, 1.2, lt) + marigold(70, -105, 40, 36, 8, 1));
  return g + petals(lt, 6, 12);
});
// A47 animals as festival guests
const A47 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#d9b46a') + `<rect x="260" y="${FL - 20}" width="280" height="20" fill="#8a5a2b" ${S(4)}/>`;
  g += seated(MAN, 140, FL - 20, 0.42, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron) + seated({ ...WOMAN, skin: '#eab88a' }, 650, FL - 20, 0.42, true, { armF: -40, armB: -6, eyeOpen: blink(lt + 1) }, {}, MC.saffron);
  g += dog(340, FL + 60, 0.9, lt) + ox(800, FL + 40, 0.85, lt) + crow(500, FL - 200 + 8 * Math.sin(lt * 3), 0.6, lt);
  g += diya(400, FL - 20, 0.7, lt) + diya(470, FL - 20, 0.7, lt + 1) + `<ellipse cx="540" cy="${FL - 28}" rx="30" ry="10" fill="${MC.yellow}" ${S(3)}/>`;
  g += at(lt, 3.0, 480, 110, glow(0, 0, 120, 0.6));
  return g;
});
// A48 one tiny diya against a huge darkness
const A48 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#0a0716"/>`;
  const r = rnd(48);
  for (let i = 0; i < 6; i++) g += `<ellipse cx="${(r() * W).toFixed(0)}" cy="${(r() * 400).toFixed(0)}" rx="${200 + r() * 140 + 10 * Math.sin(lt + i)}" ry="${80 + r() * 60}" fill="#1a1230" opacity=".7"/>`;
  g += glow(480, 430, 70, 0.7) + bigDiya(480, 480, 0.7, lt, true);
  g += fade(pop(lt, 0.6), `<g></g>`);
  return g;
}, 0.05);
// A49 the flame still burns; light spreads
const A49 = mk((lt) => {
  const k = ease(prog(lt, 0.5, 5.5));
  let g = `<rect width="${W}" height="${H}" fill="#0a0716"/><rect width="${W}" height="${H}" fill="url(#warg)" opacity="${k}"/>`;
  g += glow(480, 400, 80 + 520 * k, 0.5 + 0.4 * k);
  g += `<g transform="translate(480,${430}) scale(${1 + 0.6 * k}) translate(-480,-430)">` + bigDiya(480, 480, 0.7, lt, true) + `</g>`;
  if (k > 0.5) g += sunFace(480, 130, 40 * k).replace(/^/, '');
  return g + (k > 0.6 ? petals(lt, 15, 16) : '');
}, 0.05);
// A50 Braj: next morning
const A50 = mk((lt) => {
  let g = dawn + sunFace(lerp(200, 240, prog(lt, 0, 5)), lerp(280, 150, ease(prog(lt, 0, 3))), 40) + gnd('#c9a25e', FL - 30);
  g += hut(640, FL, 1.3) + hut(860, FL + 10, 1.0) + tree(420, FL, 0.6);
  g += ox(lerp(-100, 500, prog(lt, 0, 5.3)), FL + 60, 0.7, lt);
  g += fig({ ...WOMAN, skin: '#d9915a' }, 780, FL + 60, 0.38, true, { armF: -30, armB: -6, eyeOpen: blink(lt) });
  return g;
});
// A51 villagers worship the mountain, not Indra
const A51 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + mountain(600, FL, 1.1);
  g += cloud(140, 120, 0.8, '#dfe6f0') + `<path d="M120,150 l-20,40 l22,0 l-12,36" fill="none" stroke="${MC.yellow}" stroke-width="6" stroke-linejoin="round"/>`;
  g += at(lt, 1.8, 140, 170, `<path d="M-70,-50 L70,70 M70,-50 L-70,70" stroke="${MC.red}" stroke-width="14" stroke-linecap="round"/>`);
  g += marigold(600, FL - 220, 170, 50, 14, prog(lt, 3, 4.6));
  [[MAN, 330], [WOMAN, 440], [{ ...MAN, uttariya: MC.red }, 520]].forEach(([p, x], i) => { g += fig(p, lerp(x - 260 - i * 40, x, ease(prog(lt, 1.6, 3.6))), FL + 50 + i * 6, 0.36, false, { armF: lt > 3.6 ? -100 : 8, armB: lt > 3.6 ? -100 : -6, legSwing: walk(lt, lt < 3.6, i) }); });
  return g;
});
// A52 Indra angry, heavy rain
const A52 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#stormg)"/>` + gnd('#4a3a2a', FL + 20);
  const fl = lt > 1.5 && Math.sin(lt * 17) > 0.6 ? 0.35 : 0;
  g += cloud(480, 160, 2.4, '#8a90a8') + fig(INDRA, 480, 260, 0.34, false, { armF: -120, armB: -30, eyeOpen: 1 }, {});
  g += hut(200, FL + 20, 1.0) + hut(760, FL + 20, 1.0);
  g += fade(prog(lt, 1.5, 2.5), rain(lt, 90)) + `<rect width="${W}" height="${H}" fill="#fff" opacity="${fl}"/>`;
  if (lt > 1.5) g += `<path d="M430,250 l-24,70 l34,0 l-28,80" fill="none" stroke="${MC.yellow}" stroke-width="8" stroke-linejoin="round" opacity="${fl ? 1 : 0.6}"/>`;
  return g;
});
// A53 little Krishna lifts the mountain
const A53 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#stormg)"/>` + gnd('#6a5a3a', FL + 10);
  const up = ease(prog(lt, 0.3, 2.2));
  g += rain(lt, 90, [300, 660, 0]);
  g += `<g transform="translate(480,${lerp(340, 190, up)})">${mountain(0, 0, 0.7)}</g>`;
  g += fig(KRISH, 480, FL + 40, 0.46, false, { armF: lerp(8, -165, up), armB: -6, eyeOpen: blink(lt) });
  [[MAN, 210], [WOMAN, 300], [ELDER, 640], [{ ...WOMAN, skin: '#eab88a' }, 740]].forEach(([p, x], i) => { g += fig(p, x, FL + 60, 0.3, i > 1, { armF: -100, armB: -100, eyeOpen: blink(lt + i) }); });
  g += ox(820, FL + 40, 0.45, lt) + ox(130, FL + 40, 0.45, lt + 1);
  return g;
});
// A54 title: Govardhan Puja
const A54 = mk((lt) => {
  let g = dawn + sunFace(150, 110, 36) + gnd('#c9a25e', FL - 10) + mountain(600, FL, 1.4);
  g += marigold(600, FL - 300, 230, 70, 18, prog(lt, 0.4, 2.4));
  g += fig(KRISH, 200, FL + 40, 0.46, false, { armF: -70 + sway(lt, 6), armB: -6, eyeOpen: blink(lt) });
  for (let i = 0; i < 6; i++) g += at(lt, 1.0 + i * 0.3, 390 + i * 70, FL + 55, diya(0, 0, 0.5, lt + i));
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'गोवर्धन पूजा', MC.red, 32));
  return g;
});
// A55 your question
const A55 = mk((lt) => {
  let g = bgPlain('#2a1f4a', '#3a2a22') + gnd('#3a2a22', FL + 10) + glow(480, 330, 260, 0.35);
  g += seated(ELDER, 200, FL - 10, 0.4, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron) + seated({ ...WOMAN, skin: '#eab88a' }, 360, FL - 10, 0.4, false, { armF: -30, armB: -6 }, {}, MC.saffron) + seated(MAN, 780, FL - 10, 0.4, true, { armF: -40, armB: -6 }, {}, MC.saffron) + seated({ ...MAN, skin: '#f0c28e' }, 620, FL + 20, 0.26, true, { armF: -40, armB: -6 }, {}, MC.saffron);
  g += bigDiya(490, FL + 40, 0.7, lt, true);
  g += at(lt, 1.6, 480, 150, `<ellipse rx="230" ry="90" fill="${MC.cream}" ${S(4)}/><circle cx="-150" cy="110" r="14" fill="${MC.cream}" ${S(3)}/><circle cx="-180" cy="140" r="8" fill="${MC.cream}" ${S(3)}/>`);
  if (lt > 1.8 && lt < 5.3) g += at(lt, 1.8, 480, 160, T(0, 20, '?', 100, MC.red));
  if (lt > 5.3) g += at(lt, 5.3, 330, 150, `<g transform="translate(0,30)">${bowShape(110, 44)}</g>`) + at(lt, 6.1, 480, 150, lotus(0, 40, 0.8, 1)) + at(lt, 6.8, 640, 150, T(0, 20, '…', 80, MC.maroon));
  return g;
});
// A56 comment + Jai Shri Ram
const A56 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + glow(480, 240, 280, 0.6) + gnd('#c9702a', FL + 10);
  g += fig(RAM, 480, FL + 40, 0.56, false, { armF: -60 + sway(lt, 5), armB: -6, eyeOpen: blink(lt) }, { handItem: BOWI });
  for (let i = 0; i < 9; i++) g += at(lt, 0.6 + i * 0.3, 90 + i * 100, FL + 70, diya(0, 0, 0.6, lt + i));
  if (lt < 2.6) g += at(lt, 0.3, 800, 150, `<rect x="-90" y="-50" width="180" height="90" rx="26" fill="${MC.cream}" ${S(4)}/><path d="M-40,40 L-60,74 L0,40Z" fill="${MC.cream}" ${S(3)}/>` + [-40, 0, 40].map((x, i) => `<circle cx="${x}" cy="-5" r="${8 + 3 * Math.sin(lt * 8 + i)}" fill="${MC.red}"/>`).join(''));
  g += at(lt, 2.7, 480, 80, T(0, 0, 'जय श्री राम', 64, MC.red));
  return g + petals(lt, 7, 28);
});

const LIST: [number, number, any][] = [
  [0, 12.2, A1], [12.2, 23.5, A2], [23.5, 37.0, A3], [37.0, 47.2, A4], [47.2, 56.0, A5], [56.0, 60.6, A6], [60.6, 64.7, A7], [64.7, 72.0, A8],
  [72.0, 81.0, A9], [81.0, 86.0, A10], [86.0, 94.0, A11], [94.0, 100.2, A12], [100.2, 111.0, A13], [111.0, 117.6, A14], [117.6, 125.2, A15],
  [125.2, 135.8, A16], [135.8, 140.3, A17], [140.3, 145.5, A18], [145.5, 158.0, A19], [158.0, 167.0, A20], [167.0, 176.0, A21], [176.0, 182.0, A22],
  [182.0, 191.0, A23], [191.0, 198.0, A24], [198.0, 204.8, A25], [204.8, 213.5, A26], [213.5, 224.5, A27], [224.5, 233.7, A28], [233.7, 238.3, A29],
  [238.3, 242.7, A30], [242.7, 249.0, A31], [249.0, 261.6, A32], [261.6, 266.5, A33], [266.5, 273.9, A34], [273.9, 282.8, A35], [282.8, 296.0, A36],
  [296.0, 303.7, A37], [303.7, 312.8, A38], [312.8, 317.6, A39], [317.6, 321.6, A40], [321.6, 326.5, A41], [326.5, 330.4, A42], [330.4, 334.6, A43],
  [334.6, 344.6, A44], [344.6, 351.0, A45], [351.0, 356.2, A46], [356.2, 362.0, A47], [362.0, 368.3, A48], [368.3, 374.5, A49], [374.5, 379.8, A50],
  [379.8, 385.0, A51], [385.0, 389.5, A52], [389.5, 396.6, A53], [396.6, 400.8, A54], [400.8, 409.0, A55], [409.0, 417.3, A56],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
