// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, chip, pop, xdefs, rnd, blink, sway,
  BHIMA, MUNI, QUEEN, MAN, WOMAN, KRISH,
  frame, bgForest, bgNight, bgPlain, bgWater, diya, bubble, army,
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
const WATER = '#2f6fb5', WL = '#9cc3ea';

// ---- cast (existing figure options only) ----
const BHAG = { skin: '#e0a06a', crown: 'king', dhoti: MC.saffron, uttariya: MC.green };
const SAGAR = { skin: '#c98a5a', crown: 'king', beard: true, dhoti: MC.blue, uttariya: MC.yellow };
const PRINCE = { skin: '#e6b07c', crown: 'king', dhoti: MC.green, uttariya: MC.red };
const INDRA = { skin: '#e9b48a', crown: 'ram', dhoti: MC.blue, uttariya: MC.yellow };
const KAPILA = { ...MUNI, skin: '#c97b4a' };
const BRAHMA = { skin: '#e9a56d', bun: true, beard: true, dhoti: MC.white, uttariya: MC.red };
const SHIV = { skin: '#cfe0f0', bun: true, dhoti: MC.white, uttariya: MC.blue };
const GANGA = { female: true, skin: '#a9cdee' };
const JAHNU = { ...MUNI, skin: '#d9915a', uttariya: MC.green };
const ANSH = { skin: '#e0a06a', crown: 'king', beard: true, dhoti: MC.red, uttariya: MC.white };
const OLD = (o: any) => ({ ...o, beard: true, bun: true, crown: 'none', bunColor: '#f4f1ea' });
const VISHNU = KRISH;
const PARV = { female: true, skin: '#eab88a' };

// ---- props ----
const ash = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-34,0 Q-22,-28 0,-34 Q22,-28 34,0Z" fill="#a8a29a" ${S(3)}/><path d="M-14,-10 Q0,-22 14,-10" fill="none" stroke="#7d776f" stroke-width="3"/></g>`;
const pot = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-20,-30 Q-36,0 -16,24 L16,24 Q36,0 20,-30Z" fill="#c8742a" ${S(3)}/><rect x="-18" y="-40" width="36" height="12" rx="4" fill="#a85a1e" ${S(3)}/><path d="M-14,-4 Q0,6 14,-4" fill="none" stroke="${MC.yellow}" stroke-width="4"/></g>`;
const mount = (lt = 0, col = '#9aa7c4') => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>`;
  g += `<path d="M0,330 L130,150 L240,300 L360,120 L500,320 L640,160 L780,310 L900,140 L960,230 L960,${H} L0,${H}Z" fill="${col}" ${S(4)}/>`;
  g += `<path d="M130,150 L100,200 L130,190 L160,210Z M360,120 L322,184 L360,170 L394,190Z M640,160 L612,206 L640,198 L670,214Z M900,140 L870,190 L900,182 L930,196Z" fill="#fff" ${S(3)}/>`;
  g += `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  return g;
};
// flowing river: wavy ribbon from (x0,y0) to (x1,y1), animated
const ribbon = (lt: number, x0: number, y0: number, x1: number, y1: number, w = 40, k = 1) => {
  const mx = (x0 + x1) / 2 + 40 * Math.sin(lt * 2), my = (y0 + y1) / 2;
  const d = `M${x0},${y0} Q${mx},${my} ${x1},${y1}`;
  return `<path d="${d}" fill="none" stroke="${WATER}" stroke-width="${w * k}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${WL}" stroke-width="${w * 0.35 * k}" stroke-linecap="round" stroke-dasharray="26 22" stroke-dashoffset="${(-lt * 120).toFixed(0)}"/>`;
};
const waves = (lt: number, y0: number, y1: number, col = WL) => { let g = ''; for (let i = 0; i < 10; i++) g += `<path d="M${-40 + ((i * 130 + lt * 24) % 1040)},${y0 + (i % 4) * ((y1 - y0) / 4)} q30,-10 60,0 t60,0" fill="none" stroke="${col}" stroke-width="3"/>`; return g; };
const trident = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="0" y1="0" x2="0" y2="-200" ${S(6)}/><line x1="0" y1="0" x2="0" y2="-200" stroke="${MC.maroon}" stroke-width="3"/><path d="M-26,-176 Q-26,-214 -22,-224 M26,-176 Q26,-214 22,-224 M-26,-176 Q0,-160 26,-176 M0,-170 L0,-232" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round"/></g>`;
const jata = (lt: number, x: number, y: number, s = 1, flow = 0) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  for (let i = 0; i < 7; i++) { const a = -150 + i * 50; g += `<path d="M0,0 C${60 * Math.cos(a * Math.PI / 180)},${-40 + 60 * Math.sin(a * Math.PI / 180)} ${90 * Math.cos((a + 40) * Math.PI / 180)},${90 * Math.sin((a + 40) * Math.PI / 180) - 30} ${40 * Math.cos((a + 80) * Math.PI / 180)},${-20 + 40 * Math.sin((a + 80) * Math.PI / 180)}" fill="none" stroke="#2b170a" stroke-width="16" stroke-linecap="round"/>`; }
  g += `<circle r="42" fill="#3a2212" ${S(4)}/>`;
  if (flow) g += `<path d="M-30,-20 Q0,-60 30,-20 Q10,10 -26,0 Q-10,-30 14,-14" fill="none" stroke="${WL}" stroke-width="9" stroke-linecap="round" stroke-dasharray="14 10" stroke-dashoffset="${(-lt * 80).toFixed(0)}"/>`;
  return g + `</g>`;
};
const tcrescent = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,-14 A18,18 0 1 0 14,10 A14,14 0 1 1 -14,-14Z" fill="${MC.cream}" ${S(2)}/></g>`;
const dust = (lt: number, x: number, y: number, n = 14, sp = 60) => { const r = rnd(9); let g = ''; for (let i = 0; i < n; i++) { const t = (lt * sp / 60 + r()) % 1; g += `<circle cx="${(x + (r() - 0.5) * 90 + 20 * Math.sin(lt + i)).toFixed(1)}" cy="${(y - t * 120).toFixed(1)}" r="${(2 + r() * 3).toFixed(1)}" fill="#8e8a84" opacity="${(1 - t).toFixed(2)}"/>`; } return g; };
const steps = (y = 300) => { let g = ''; for (let i = 0; i < 6; i++) g += `<rect x="0" y="${y + i * 30}" width="${W}" height="30" fill="${i % 2 ? '#e7c98a' : '#f2d99c'}" ${S(3)}/>`; return g; };
const stars = (x: number, y: number, s: number) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-26 L7,-8 L26,-8 L11,4 L16,24 L0,12 L-16,24 L-11,4 L-26,-8 L-7,-8Z" fill="${MC.yellow}" ${S(2)}/></g>`;
const flame = (x: number, y: number, s: number, lt: number) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="${34 + 3 * Math.sin(lt * 9)}" cy="-20" fill="url(#fireg)"/><path d="M0,-50 C16,-30 12,-8 0,0 C-12,-8 -16,-30 0,-50Z" fill="${MC.saffron}" ${S(3)}/></g>`;
const soul = (x: number, y: number, s = 1, o = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="${o}">${glow(0, 0, 40, 0.9)}<path d="M0,-26 C12,-12 12,4 0,10 C-12,4 -12,-12 0,-26Z" fill="${MC.yellow}" ${S(2)}/></g>`;

// ---- scenes ----
// 1 hook: sixty thousand princes turn to ash before Kapila
const A1 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216') + glow(700, 250, 200, 0.45 * prog(lt, 0.5, 1.5));
  g += seated(KAPILA, 700, FL - 20, 0.46, true, { armF: 30, armB: 20, eyeOpen: lt > 3.2 ? 1 : 0.1 }, {}, MC.saffron);
  const burn = prog(lt, 2.5, 4.5);
  for (let i = 0; i < 12; i++) { const x = 120 + (i % 6) * 70, y = FL + 10 + Math.floor(i / 6) * 50; g += fade(1 - burn, fig(PRINCE, x, y, 0.26, false, { armF: -80 })); if (burn > 0.3) g += fade(burn, ash(x, y, 0.5)); }
  if (burn > 0.2) g += flame(300, FL - 40, 1.6 * burn, lt);
  g += at(lt, 0.3, 300, 90, chip(0, 0, '६०,००० राजकुमार', MC.red, 26));
  if (burn > 0.5) g += dust(lt, 250, FL, 16);
  return g;
});
// 2 descendants do tapasya, fail
const A2 = mk((lt) => {
  let g = bgForest(lt) + ash(480, FL + 10, 1.2);
  [[200, 0], [330, 1], [640, 2], [770, 3]].forEach(([x, i]) => { g += seated(i % 2 ? OLD(ANSH) : ANSH, x, FL - 20, 0.38, i > 1, { armF: -90, armB: -90, eyeOpen: 0.1 }, {}, MC.saffron) + glow(x, FL - 150, 40 + 6 * Math.sin(lt * 3 + i), 0.5); });
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'वंशजों की तपस्या', MC.saffron, 24));
  if (lt > 5.4) g += at(lt, 5.4, 480, 220, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`);
  return g;
});
// 3 Bhagirath decides: river from heaven
const A3 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + cloud(200, 90, 1.1) + cloud(700, 70, 1.3) + cloud(480, 120, 0.9);
  const x = lerp(-60, 300, ease(prog(lt, 0.2, 3)));
  g += fig(BHAG, x, FL + 40, 0.5, false, { armF: lt > 3.4 ? -100 : 8, armB: lt > 3.4 ? -100 : -6, legSwing: walk(lt, lt < 3), eyeOpen: blink(lt) });
  g += at(lt, 5.5, 480, 60, chip(0, 0, 'भगीरथ', MC.green, 24));
  if (lt > 7.3) { const k = ease(prog(lt, 7.3, 9)); g += `<g opacity="${k}">${ribbon(lt, 700, 130, 640, 130 + 300 * k, 46)}</g>` + at(lt, 8.6, 790, 330, chip(0, 0, 'गंगा', MC.blue, 30)); }
  return g;
});
// 4 Ganga Dussehra title
const A4 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 110, 52 + 3 * Math.sin(lt));
  g += `<rect x="0" y="330" width="${W}" height="${H}" fill="${WATER}"/>` + waves(lt, 350, 470);
  g += temple(780, 340, 0.4) + lotus(220, 400, 0.7) + lotus(420, 450, 0.6) + lotus(620, 420, 0.5);
  g += ribbon(lt, 110, 20, 130, 330, 40);
  g += at(lt, 3.2, 480, 250, T(0, 0, 'गंगा दशहरा', 64, MC.red));
  return g;
});
// 5 Ayodhya, King Sagar
const A5 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(700, FL - 10, 0.75) + at(lt, 0.3, 700, 70, chip(0, 0, 'अयोध्या', MC.red, 26));
  g += sunFace(160, 110, 44 + 2 * Math.sin(lt * 2)) + at(lt, 1.0, 160, 190, chip(0, 0, 'सूर्यवंश', MC.saffron, 20));
  const x = lerp(-40, 380, ease(prog(lt, 1.2, 3.6)));
  g += fig(SAGAR, x, FL + 40, 0.5, false, { armF: lt > 3.7 ? -60 + sway(lt, 8, 3) : 8, armB: -6, legSwing: walk(lt, lt < 3.6), eyeOpen: blink(lt) });
  if (lt > 3.8) g += at(lt, 3.8, 380, 100, chip(0, 0, 'राजा सगर', MC.blue, 24));
  return g;
});
// 6 Ashwamedha yagna, horse released
const A6 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += fire(260, FL + 20, 1.5, lt) + at(lt, 0.2, 260, 130, chip(0, 0, 'अश्वमेध यज्ञ', MC.saffron, 24));
  g += fig(MUNI, 120, FL + 40, 0.42, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + fig(SAGAR, 400, FL + 40, 0.46, true, { armF: -60, armB: -6, eyeOpen: blink(lt) });
  const hx = lt < 3.4 ? 610 : lerp(610, 1200, ease(prog(lt, 3.4, 5)));
  g += horse(hx, FL + 20, 0.7, lt * (lt > 3.4 ? 1.6 : 0.3));
  return g;
});
// 7 Indra steals the horse (Ramayana version)
const A7 = mk((lt) => {
  let g = bgPlain('#cfe0f0', '#9cc3ea') + cloud(180, 120, 1.2) + cloud(780, 90, 1.4) + cloud(480, 200, 1);
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'रामायण के अनुसार', MC.blue, 22));
  g += fig(INDRA, 700, FL - 70, 0.46, true, { armF: lt > 1.4 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 2.8 && lt < 4.6) g += at(lt, 2.8, 700, 110, bubble(0, 0, 'गद्दी चली जाएगी!', 280, 24, INK));
  const k = lt > 5.2 ? ease(prog(lt, 5.2, 7.2)) : 0;
  g += horse(lerp(300, 520, k), lerp(FL + 20, FL - 70, k), lerp(0.7, 0.55, k), lt * 1.3);
  if (lt > 5.2) g += `<g opacity="${k}">${cloud(lerp(300, 520, k), lerp(FL + 30, FL - 60, k), 0.6, '#ffffff')}</g>`;
  return g;
});
// 8 Patala, horse near Kapila's ashram; princes set out
const A8 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216');
  g += `<path d="M640,${FL - 20} L640,250 L740,190 L840,250 L840,${FL - 20}Z" fill="#a0603a" ${S(4)}/><path d="M620,260 L740,170 L860,260Z" fill="#6b3a1a" ${S(4)}/>`;
  g += seated(KAPILA, 740, FL - 40, 0.34, true, { armF: 30, armB: 20, eyeOpen: 0.1 }, {}, MC.saffron);
  g += horse(540, FL + 20, 0.55, lt * 0.3) + at(lt, 0.8, 540, FL - 170, chip(0, 0, 'पाताल', MC.maroon, 22));
  for (let i = 0; i < 6; i++) { const x = lerp(-60 - i * 50, 200 - i * 45 + 90, ease(prog(lt, 2.2 + i * 0.1, 5.8))); g += fig(PRINCE, x, FL + 40 + (i % 2) * 24, 0.3, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 5.8, i) }); }
  g += at(lt, 3.6, 150, 100, chip(0, 0, '६०,००० बेटे', MC.red, 22));
  return g;
});
// 9 dig the earth
const A9 = mk((lt) => {
  let g = bgForest(lt);
  g += `<path d="M300,${FL - 10} Q480,${FL + 80} 660,${FL - 10}Z" fill="#3d2216" ${S(4)}/>`;
  for (let i = 0; i < 4; i++) { const sw = Math.sin(lt * 6 + i); g += fig(PRINCE, 240 + i * 150, FL + 30, 0.34, false, { armF: -100 + 40 * sw, armB: -80 + 40 * sw, eyeOpen: blink(lt + i) }) + `<g transform="translate(${240 + i * 150 + 40},${FL - 160}) rotate(${60 * sw})"><line x1="0" y1="-60" x2="0" y2="80" stroke="#8a5a2b" stroke-width="8"/><path d="M-22,80 L22,80 L0,110Z" fill="#cfd6dc" ${S(3)}/></g>`; }
  g += dust(lt, 480, FL, 20, 90);
  if (lt > 2.6) { const k = prog(lt, 2.6, 3.4); g += fade(k, horse(480, FL + 85, 0.45, 0)) + at(lt, 2.8, 480, 140, chip(0, 0, 'घोड़ा मिला!', MC.green, 24)); }
  return g;
});
// 10 Kapila meditating, princes accuse
const A10 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216');
  g += seated(KAPILA, 700, FL - 20, 0.46, true, { armF: 30, armB: 20, eyeOpen: 0.1 }, {}, MC.saffron) + horse(860, FL + 20, 0.4, 0);
  g += at(lt, 0.3, 700, 80, chip(0, 0, 'कपिल मुनि', MC.saffron, 24));
  for (let i = 0; i < 5; i++) { const sw = lt > 2.8 ? Math.sin(lt * 8 + i) : 0; g += fig(PRINCE, 120 + i * 85, FL + 30 + (i % 2) * 22, 0.34, false, { armF: lt > 2.4 ? -110 + 15 * sw : 8, armB: -6, headTilt: lt > 4 ? 6 * sw : 0, eyeOpen: blink(lt + i) }); }
  if (lt > 2.4 && lt < 6.2) g += at(lt, 2.4, 330, 150, bubble(0, 0, 'चोर यही है!', 220, 26, INK));
  if (lt > 5.4) for (let i = 0; i < 3; i++) g += `<text x="${440 + i * 40}" y="${240 - i * 14 + 6 * Math.sin(lt * 8)}" font-family="NSB" font-weight="800" font-size="34" fill="${MC.red}">!</text>`;
  return g;
});
// 11 eyes open, burn to ash
const A11 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216');
  const open = prog(lt, 0.3, 1.0);
  g += glow(700, 230, 60 + 160 * prog(lt, 0.8, 3), 0.9 * open);
  g += seated(KAPILA, 700, FL - 20, 0.46, true, { armF: 30, armB: 20, eyeOpen: open > 0.5 ? 1 : 0.1 }, {}, MC.saffron);
  const burn = prog(lt, 1.4, 3.8);
  for (let i = 0; i < 6; i++) { const x = 120 + i * 80, y = FL + 30 + (i % 2) * 22; g += fade(1 - burn, fig(PRINCE, x, y, 0.34, false, { armF: -70 })); g += fade(burn, ash(x, y, 0.7)); if (burn > 0 && burn < 1) g += flame(x, y, 1.1 * Math.sin(Math.PI * burn), lt + i); }
  if (lt > 3.6) g += at(lt, 3.6, 330, 110, chip(0, 0, 'राख', MC.maroon, 30));
  return g;
});
// 12 no rites -> soul not at peace
const A12 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e');
  g += `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#7a5a3a"/>`;
  for (let i = 0; i < 7; i++) g += ash(110 + i * 120, FL + 20 + (i % 2) * 30, 1.1);
  if (lt > 2) for (let i = 0; i < 5; i++) { const y = 300 - 30 * ((lt * 0.8 + i * 0.3) % 1.5); g += soul(160 + i * 160, y + 40 * Math.sin(lt * 2 + i), 0.8, 0.8); }
  g += at(lt, 3.5, 330, 90, chip(0, 0, 'अंतिम संस्कार', MC.saffron, 24)) + at(lt, 5.0, 650, 90, chip(0, 0, 'जल-तर्पण', MC.blue, 24));
  if (lt > 5.4) g += pot(480, 230, 1.2) + at(lt, 5.8, 480, 150, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/>`);
  if (lt > 7.4) g += at(lt, 7.4, 480, 470, chip(0, 0, 'सिर्फ़ राख बची', MC.maroon, 24));
  return g;
});
// 13 only Ganga can save; Ganga in heaven
const A13 = mk((lt) => {
  let g = bgPlain('#cfe0f0', '#7a5a3a') + cloud(220, 100, 1.3) + cloud(700, 80, 1.5) + glow(480, 150, 150, 0.6);
  g += fig(GANGA, 480, 215, 0.2, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + ribbon(lt, 480, 215, 480, 300, 22);
  g += at(lt, 0.4, 480, 50, chip(0, 0, 'स्वर्ग में गंगा', MC.blue, 24));
  for (let i = 0; i < 5; i++) g += ash(140 + i * 170, FL + 30, 1);
  g += at(lt, 4, 480, 330, `<g>${soul(0, 0, 1.2)}</g>`);
  return g;
});
// 14 Anshuman, Dilip try
const A14 = mk((lt) => {
  let g = bgForest(lt);
  g += seated(ANSH, 260, FL - 20, 0.44, false, { armF: -90, armB: -90, eyeOpen: 0.1 }, {}, MC.saffron) + glow(260, FL - 170, 50, 0.5);
  g += at(lt, 0.4, 260, 80, chip(0, 0, 'अंशुमान', MC.green, 24));
  if (lt > 2.4) g += fade(prog(lt, 2.4, 3.2), seated({ ...ANSH, dhoti: MC.green, beard: false }, 700, FL - 20, 0.44, true, { armF: -90, armB: -90, eyeOpen: 0.1 }, {}, MC.saffron) + glow(700, FL - 170, 50, 0.5)) + at(lt, 2.6, 700, 80, chip(0, 0, 'दिलीप', MC.blue, 24));
  if (lt > 5.8) { const k = ease(prog(lt, 5.8, 7.4)); g += `<g opacity="${k}">${cloud(480, 120, 0.8)}<g transform="translate(480,${lerp(40, 120, k)})"><path d="M0,0 C30,-10 60,-40 56,-70 C20,-50 -10,-30 0,0Z" fill="${MC.blue}" ${S(3)}/><circle cx="52" cy="-76" r="14" fill="${MC.yellow}" ${S(3)}/></g></g>` + at(lt, 7.0, 480, 220, chip(0, 0, 'गरुड़ ने बताया उपाय', MC.blue, 20)); }
  return g;
});
// 15 generations pass
const A15 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + ash(480, FL + 40, 1.6);
  const n = 4;
  for (let i = 0; i < n; i++) { const t0 = i * 1.8; const old = prog(lt, t0 + 0.8, t0 + 1.4); const x = 110 + i * 190; const leave = ease(prog(lt, t0 + 1.2, t0 + 2.6)); const y = FL - 20 - 140 * 0 ;
    g += fade(1 - leave * 0.9, seated(i % 2 ? ANSH : BHAG, x, y, 0.36, false, { armF: -90, armB: -90, eyeOpen: 0.1 }, {}, MC.saffron)) ; if (old > 0) g += fade(old * (1 - leave), seated(OLD(ANSH), x, y, 0.36, false, { armF: -90, armB: -90, eyeOpen: 0.1 }, {}, MC.saffron)); if (leave > 0.2) g += soul(x, FL - 200 - 120 * leave, 0.8, 1 - leave); }
  g += at(lt, 0.3, 480, 80, chip(0, 0, 'पीढ़ी दर पीढ़ी', MC.saffron, 24));
  if (lt > 6.6) g += at(lt, 6.6, 480, 330, chip(0, 0, 'राख वहीं की वहीं', MC.maroon, 24));
  return g;
});
// 16 Bhagirath leaves kingdom
const A16 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(190, FL - 10, 0.6);
  g += fig(KING_M(), 330, FL + 40, 0.4, false, { armF: lt > 1.2 ? -70 : 8, armB: -6, eyeOpen: blink(lt) }) + at(lt, 1.3, 330, 120, chip(0, 0, 'मंत्री', MC.green, 20));
  const bx = lt < 2.6 ? 450 : lerp(450, 900, ease(prog(lt, 2.6, 6)));
  g += at(lt, 0.3, 450, 100, `<g/>`);
  g += fig(BHAG, bx, FL + 40, 0.5, lt > 2.6, { armF: lt < 2.6 ? -60 : 8, armB: -6, legSwing: walk(lt, lt > 2.6 && lt < 6), eyeOpen: blink(lt) });
  g += glow(bx, FL - 200, 0, 0);
  if (lt > 6.4) g += fade(prog(lt, 6.4, 7), `<g>${tree(880, FL + 20, 0.5)}</g>`);
  return g;
});
function KING_M() { return { skin: '#e2a46e', dhoti: MC.green, uttariya: MC.saffron, beard: true }; }
// 17 Brahma appears, speaks; Ganga too fast; only Mahadev
const A17 = mk((lt) => {
  let g = bgForest(lt) + glow(700, 250, 150, 0.7 * prog(lt, 0.2, 1.4));
  g += seated(BHAG, 250, FL - 20, 0.44, false, { armF: -90, armB: -90, eyeOpen: 0.1 }, {}, MC.saffron);
  const k = prog(lt, 0.4, 1.2);
  g += fade(k, fig(BRAHMA, 700, FL + 40, 0.5, true, { armF: lt > 2.6 ? -70 + sway(lt, 8, 3) : 8, armB: -6, eyeOpen: blink(lt) })) + at(lt, 1.4, 700, 70, chip(0, 0, 'ब्रह्माजी', MC.red, 24));
  if (lt > 5.2) { g += `<g transform="translate(500,160)">${cloud(0, 0, 0.6)}</g>` + ribbon(lt, 500, 60, 500 + 20 * Math.sin(lt * 10), 300, 40, 1) + at(lt, 6.0, 500, 340, chip(0, 0, 'तेज़ वेग', MC.blue, 22)); }
  if (lt > 11) g += at(lt, 11, 480, 90, chip(0, 0, 'सिर्फ़ महादेव', MC.blue, 28));
  return g;
});
// 18 Bhagirath on one thumb
const A18 = mk((lt) => {
  let g = bgForest(lt) + glow(480, 250, 160, 0.4 + 0.2 * Math.sin(lt * 3));
  g += fig(BHAG, 480, FL + 40, 0.52, false, { armF: -150, armB: -150, headTilt: 0, eyeOpen: 0.1 });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'एक साल, अँगूठे पर', MC.saffron, 26));
  g += `<g transform="translate(480,${FL + 52})"><ellipse rx="22" ry="8" fill="#8a5a2b" ${S(3)}/></g>`;
  return g;
});
// 19 Shiva pleased
const A19 = mk((lt) => {
  let g = mount(lt) + glow(700, 230, 170, 0.6);
  g += seated(BHAG, 230, FL - 20, 0.42, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.saffron);
  const k = prog(lt, 0.2, 1.4);
  g += fade(k, seated(SHIV, 700, FL - 20, 0.5, true, { armF: lt > 4 ? -60 : 8, armB: -6, eyeOpen: blink(lt) }, {}, '#e7c98a') + tcrescent(692, FL - 20 - 0.5 * 465, 1.0) + trident(820, FL + 20, 1.0));
  g += at(lt, 1.0, 700, 70, chip(0, 0, 'महादेव', MC.blue, 26));
  if (lt > 5.4) g += at(lt, 5.4, 480, 160, bubble(0, 0, 'मैं धारण करूँगा', 300, 26, INK));
  return g;
});
// 20 proud Ganga
const A20 = mk((lt) => {
  let g = bgPlain('#cfe0f0', '#9cc3ea') + cloud(150, 100, 1.2) + cloud(800, 90, 1.3);
  const sw = 10 * Math.sin(lt * 3);
  g += glow(480, 250, 150, 0.4) + fig(GANGA, 480, FL + 40, 0.58, false, { armF: -60, armB: 30, headTilt: -14, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'गंगा का घमंड', MC.blue, 26));
  if (lt > 3.4) g += at(lt, 3.4, 770, 200, bubble(0, 0, 'शिव को भी बहा दूँगी!', 330, 24, MC.red));
  if (lt > 4.2) g += `<g transform="translate(250,${FL - 140 + sw})">${fig(SHIV, 0, 160, 0.3, false, { armF: 8, armB: -6, eyeOpen: 1 })}</g>` + ribbon(lt, 480, 260, 300, 380, 24);
  return g;
});
// 21 Ganga falls into the locks
const A21 = mk((lt) => {
  let g = mount(lt);
  g += fig(SHIV, 480, FL + 40, 0.6, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + tcrescent(480, FL + 40 - 0.6 * 520, 1.2);
  const fall = ease(prog(lt, 1.2, 4.2));
  const jy = FL + 40 - 0.6 * 510;
  g += jata(lt, 480, jy, 1.0, lt > 4.2 ? 1 : 0);
  g += `<g>${ribbon(lt, 480, -40, 480, lerp(0, jy - 30, fall), 40)}</g>`;
  g += at(lt, 3.2, 150, 140, chip(0, 0, 'आसमान से', MC.blue, 22));
  if (lt > 6) g += at(lt, 6, 760, 200, chip(0, 0, 'जटाओं में समा गईं', MC.maroon, 22));
  if (lt > 7.2) g += `<g opacity="${prog(lt, 7.2, 8)}">${[0, 1, 2].map((i) => `<path d="M${400 + i * 80},${jy - 50} q20,-30 40,0" fill="none" stroke="${MC.red}" stroke-width="4"/>`).join('')}</g>`;
  return g;
});
// 22 Ganga circles in locks; pride breaks; Bhagirath prays
const A22 = mk((lt) => {
  let g = mount(lt);
  g += fig(SHIV, 600, FL + 40, 0.56, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + tcrescent(600, FL + 40 - 0.56 * 520, 1.1);
  const jy = FL + 40 - 0.56 * 510;
  g += jata(lt, 600, jy, 1, 1);
  const a = lt * 3; g += `<g transform="translate(${600 + 70 * Math.cos(a)},${jy - 10 + 30 * Math.sin(a)})"><circle r="9" fill="${WL}" ${S(2)}/></g>`;
  if (lt > 2.6) g += at(lt, 2.6, 320, 110, chip(0, 0, 'घमंड टूटा', MC.blue, 24));
  if (lt > 4.6) g += fig(BHAG, 280, FL + 40, 0.48, false, { armF: -100, armB: -100, eyeOpen: 0.1 }) + at(lt, 4.8, 280, 170, chip(0, 0, 'प्रार्थना', MC.green, 22));
  if (lt < 4.6) g += `<g opacity="0.0"/>`;
  return g;
});
// 23 release: streams, chariot ahead
const A23 = mk((lt) => {
  let g = mount(lt);
  g += fig(SHIV, 220, FL + 40, 0.5, false, { armF: lt > 2 ? -80 : 8, armB: -6, eyeOpen: blink(lt) }) + jata(lt, 220, FL + 40 - 0.5 * 510, 0.8, 1);
  const x = lerp(300, 760, ease(prog(lt, 3.2, 8.5)));
  g += ribbon(lt, 220, FL - 230, 300 + (x - 300) * 0.4, FL + 10, 30) + ribbon(lt, 220, FL - 230, 330 + (x - 300) * 0.6, FL + 40, 26) + ribbon(lt, 220, FL - 230, 260 + (x - 300) * 0.5, FL + 70, 22);
  g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="${WATER}" opacity="0.0"/>`;
  g += horse(x + 240, FL + 20, 0.6, lt) + chariot(x, FL + 20, 0.7, lt) + fig(BHAG, x + 30, FL - 100, 0.36, false, { armF: -50, armB: -40, eyeOpen: blink(lt) });
  g += at(lt, 4, 560, 90, chip(0, 0, 'आगे भगीरथ, पीछे गंगा', MC.green, 22));
  return g;
});
// 24 Jahnu's ashram swept away, he drinks Ganga
const A24 = mk((lt) => {
  let g = bgForest(lt);
  g += `<path d="M560,${FL - 20} L560,240 L670,180 L780,240 L780,${FL - 20}Z" fill="#a0603a" ${S(4)}/><path d="M540,250 L670,160 L800,250Z" fill="#6b3a1a" ${S(4)}/>`;
  const flood = ease(prog(lt, 0.8, 2.6));
  g += at(lt, 0.2, 670, 100, chip(0, 0, 'जह्नु ऋषि का आश्रम', MC.green, 22));
  const drink = ease(prog(lt, 4.2, 5.8));
  g += fig(JAHNU, 830, FL + 40, 0.46, true, { armF: lt > 4.2 ? -80 : 8, armB: -6, headTilt: -14 * drink, eyeOpen: blink(lt) });
  g += `<g opacity="${1 - drink}">${ribbon(lt, -40, FL - 10, 460 + 200 * flood, FL + 50, 70)}</g>`;
  if (lt > 4.2) g += glow(830, FL - 200, 70, 0.8 * drink) + `<g opacity="${drink}">${[0, 1, 2].map((i) => `<path d="M${720 + i * 30},${FL - 190} q8,-20 0,-34" stroke="${MC.red}" stroke-width="4" fill="none"/>`).join('')}</g>`;
  g += `<g opacity="${prog(lt, 5.5, 6.2)}">${waves(lt, FL + 20, FL + 80, '#d8a060')}</g>`;
  return g;
});
// 25 Jahnu releases from ear; Jahnavi
const A25 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(BHAG, 160, FL + 40, 0.44, false, { armF: lt > 0.4 ? -100 : 8, armB: lt > 0.4 ? -100 : -6, eyeOpen: blink(lt) });
  g += fig(JAHNU, 560, FL + 40, 0.52, false, { armF: 8, armB: -6, headTilt: 8, eyeOpen: blink(lt) });
  if (lt > 1.8) { const k = prog(lt, 1.8, 3.4); g += `<g opacity="${k}">${ribbon(lt, 590, FL - 270, 800, FL - 60, 30)}${ribbon(lt, 800, FL - 60, 960, FL + 30, 40)}</g>`; }
  if (lt > 1.8) g += glow(590, FL - 270, 30, 0.8);
  g += at(lt, 4.0, 480, 90, chip(0, 0, 'जाह्नवी', MC.blue, 34));
  return g;
});
// 26 the sight: river from sky, chariot, water everywhere
const A26 = mk((lt) => {
  let g = bgPlain('#cfe0f0', '#9cc3ea') + cloud(180, 100, 1.2) + cloud(760, 80, 1.1);
  g += ribbon(lt, 120, 30, 500, 360, 56) ;
  g += `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="${WATER}"/>` + waves(lt, FL, FL + 70);
  const x = lerp(-250, 560, ease(prog(lt, 0, 8.5)));
  g += horse(x + 240, FL - 30, 0.55, lt) + chariot(x, FL - 30, 0.65, lt) + fig(BHAG, x + 30, FL - 135, 0.34, false, { armF: -50, armB: -40, eyeOpen: blink(lt) });
  for (let i = 0; i < 5; i++) g += bird(100 + i * 170, 140 + 20 * Math.sin(lt * 2 + i), 0.35, Math.sin(lt * 6 + i));
  return g;
});
// 27 Patala: water touches ashes, souls rise
const A27 = mk((lt) => {
  let g = bgPlain('#2a1840', '#3d2216');
  const rise = prog(lt, 2.0, 4.4);
  const wy = lerp(H, FL - 10, ease(prog(lt, 0, 2.6)));
  g += `<rect x="0" y="${wy}" width="${W}" height="${H}" fill="${WATER}" opacity="0.8"/>` + waves(lt, wy + 10, wy + 60);
  for (let i = 0; i < 6; i++) { const x = 130 + i * 140; g += fade(1 - rise, ash(x, FL + 30, 1.1)); if (rise > 0.1) g += soul(x, FL - 40 - 230 * rise, 1.3, 1 - 0.3 * rise); }
  g += glow(480, 120, 80 * rise, rise) + at(lt, 4.8, 480, 70, chip(0, 0, 'मुक्ति', MC.yellow, 34));
  if (lt > 6.2) g += at(lt, 6.2, 480, 200, chip(0, 0, '६०,००० राजकुमार', MC.saffron, 22));
  return g;
});
// 28 Brahma: daughter, Bhagirathi
const A28 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.5);
  g += fig(BRAHMA, 230, FL + 40, 0.5, false, { armF: lt > 0.6 ? -70 + sway(lt, 8, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(BHAG, 520, FL + 40, 0.48, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) });
  g += fig(GANGA, 760, FL + 40, 0.4, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 2) });
  if (lt > 2.4) g += at(lt, 2.4, 640, 130, `<path d="M0,10 C-30,-20 -30,-40 0,-24 C30,-40 30,-20 0,10Z" fill="${MC.red}" ${S(3)}/>`);
  if (lt > 5.4) g += at(lt, 5.4, 480, 70, chip(0, 0, 'भागीरथी', MC.blue, 34));
  return g;
});
// 29 two versions: Himavan's daughter
const A29 = mk((lt) => {
  let g = mount(lt) + glow(480, 250, 180, 0.4);
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'कथा के दो रूप', MC.red, 28));
  if (lt > 3.3) { g += fig(GANGA, 380, FL + 40, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(PARV, 570, FL + 40, 0.52, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }) + at(lt, 3.5, 380, 120, chip(0, 0, 'हिमालय की बेटी', MC.blue, 22)) + at(lt, 6.0, 570, 110, chip(0, 0, 'पार्वती की बहन', MC.red, 22)); }
  return g;
});
// 30 Vishnu & Brahma washes foot (Purana version)
const A30 = mk((lt) => {
  let g = bgPlain('#cfe0f0', '#9cc3ea') + cloud(150, 130, 1.1) + cloud(820, 150, 1.2);
  g += at(lt, 0.3, 480, 55, chip(0, 0, 'पुराणों की परंपरा', MC.saffron, 24));
  g += fig(VISHNU, 230, FL + 40, 0.46, false, { armF: lt > 2 ? -60 : 8, armB: -6, eyeOpen: blink(lt) }) + at(lt, 0.8, 230, 120, chip(0, 0, 'विष्णु', MC.blue, 22));
  if (lt > 6.8) {
    const k = ease(prog(lt, 6.8, 8.8));
    g += fade(k, `<g transform="translate(600,${FL + 40})"><path d="M-30,0 L-30,${-620 * k} Q-30,${-660 * k} 20,${-660 * k} L30,${-660 * k} L30,0Z" fill="${MC.skinD}" ${S(4)}/></g>`);
    g += at(lt, 7.6, 740, 130, chip(0, 0, 'वामन अवतार', MC.red, 22));
  }
  return g;
});
// 31 Brahma pours water on the foot -> Ganga
const A31 = mk((lt) => {
  let g = bgPlain('#cfe0f0', '#9cc3ea') + cloud(180, 110, 1.1) + cloud(800, 100, 1.1);
  g += `<path d="M430,${FL + 40} L430,60 L520,60 L520,${FL + 40}Z" fill="${MC.skinD}" ${S(4)}/><path d="M390,70 Q475,10 560,70 L540,40Z" fill="${MC.skinD}" ${S(4)}/>`;
  g += fig(BRAHMA, 250, 170, 0.28, false, { armF: -40, armB: -30, eyeOpen: blink(lt) });
  g += pot(330, 110, 0.8) + at(lt, 0.4, 250, 40, chip(0, 0, 'ब्रह्माजी', MC.red, 20));
  if (lt > 1.5) g += ribbon(lt, 350, 110, 520, 280 + 0 * lt, 22) + ribbon(lt, 520, 100, 600, 470, 34) ;
  if (lt > 2.6) g += at(lt, 2.8, 700, 300, chip(0, 0, 'वही जल गंगा बना', MC.blue, 24));
  return g;
});
// 32 both stories
const A32 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += `<rect x="478" y="40" width="4" height="${FL}" fill="${INK}"/>`;
  g += mount(lt).replace(/width="960"/g, 'width="480"').slice(0, 0);
  g += fig(GANGA, 240, FL + 40, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(VISHNU, 720, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.4, 240, 100, chip(0, 0, 'रामायण', MC.green, 26)) + at(lt, 0.8, 720, 100, chip(0, 0, 'पुराण', MC.saffron, 26));
  g += ribbon(lt, 240, 150, 240, 190, 20) + ribbon(lt, 720, 150, 720, 190, 20);
  g += at(lt, 1.4, 480, 470, `<path d="M-14,-6 C-14,-26 14,-26 14,-6 C14,10 -14,10 -14,-6Z" fill="${MC.red}" ${S(3)}/>`);
  return g;
});
// 33 Dus-hara: ten sins
const A33 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + sunFace(480, 100, 44);
  g += at(lt, 0.3, 480, 200, chip(0, 0, 'दश + हरा', MC.red, 36));
  g += fig(MAN, 480, FL + 40, 0.46, false, { armF: lt > 4 ? -100 : 8, armB: lt > 4 ? -100 : -6, eyeOpen: blink(lt) });
  for (let i = 0; i < 10; i++) { const t = prog(lt, 5.4 + i * 0.1, 8.4); const a = i * 36; const x = 480 + (90 + 220 * t) * Math.cos(a * Math.PI / 180) * (i % 2 ? 1 : 1.2), y = 330 + (60 + 200 * t) * Math.sin(a * Math.PI / 180) * 0.8; if (lt > 3.2) g += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(16 * (1 - t * 0.6)).toFixed(1)}" fill="#3a2a3a" opacity="${(1 - t).toFixed(2)}" ${S(2)}/>`; }
  g += at(lt, 3.2, 480, 470, chip(0, 0, 'दस पाप हरने वाला', MC.maroon, 24));
  return g;
});
// 34 Jyeshtha shukla dashami
const A34 = mk((lt) => {
  let g = bgNight(lt);
  g += moon(260, 220, 90, lerp(0.1, 0.45, ease(prog(lt, 0.5, 4)))) + at(lt, 1.0, 260, 360, chip(0, 0, 'ज्येष्ठ', MC.saffron, 26));
  g += at(lt, 4.0, 700, 180, badge10()) + at(lt, 5.4, 700, 360, chip(0, 0, 'शुक्ल पक्ष की दशमी', MC.yellow, 24));
  return g;
});
function badge10() { return `<circle r="70" fill="${MC.cream}" stroke="${MC.red}" stroke-width="6"/><text y="22" text-anchor="middle" font-family="NSB" font-weight="800" font-size="70" fill="${MC.red}">१०</text>`; }
// 35 Ganga Saptami: Jahnu released
const A35 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(JAHNU, 330, FL + 40, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  g += ribbon(lt, 360, FL - 260, 640, FL - 40, 28) + ribbon(lt, 640, FL - 40, 960, FL + 40, 36);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'गंगा सप्तमी', MC.blue, 34));
  g += at(lt, 4.4, 480, 130, chip(0, 0, 'ऋषि ने गंगा को छोड़ा', MC.green, 22));
  return g;
});
// 36 calendar: 13 June Sunday
const A36 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + sunFace(800, 100, 40);
  const k = pop(lt, 0.4);
  g += `<g transform="translate(480,250) scale(${k})"><rect x="-180" y="-150" width="360" height="300" rx="20" fill="${MC.cream}" ${S(5)}/><rect x="-180" y="-150" width="360" height="70" rx="20" fill="${MC.red}" ${S(5)}/><text y="-100" text-anchor="middle" font-family="NSB" font-weight="800" font-size="40" fill="#fff">जून २०२७</text><text y="50" text-anchor="middle" font-family="NSB" font-weight="800" font-size="130" fill="${MC.maroon}">१३</text><text y="115" text-anchor="middle" font-family="Hind" font-weight="700" font-size="34" fill="${MC.red}">रविवार</text></g>`;
  g += at(lt, 3.0, 800, 220, `<g>${lotus(0, 0, 0.7)}</g>`);
  return g;
});
// 37 panchang: time differs by city
const A37 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#c9a25e');
  g += `<g transform="translate(480,200)"><circle r="90" fill="${MC.cream}" ${S(5)}/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => `<line x1="0" y1="-76" x2="0" y2="-66" stroke="${INK}" stroke-width="3" transform="rotate(${i * 30})"/>`).join('') + `<line x1="0" y1="0" x2="0" y2="-60" ${S(5)} transform="rotate(${lt * 40})"/><line x1="0" y1="0" x2="0" y2="-40" ${S(6)} transform="rotate(${lt * 3})"/></g>`;
  ['दिल्ली', 'पटना', 'पुणे'].forEach((c, i) => { g += at(lt, 1.0 + i * 0.6, 220 + i * 260, 400, `<g>${temple(0, 0, 0.18)}${chip(0, 40, c, MC.blue, 20)}</g>`); });
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'शहर के अनुसार समय', MC.saffron, 24));
  return g;
});
// 38 Har ki Pauri morning crowd, dip
const A38 = mk((lt) => {
  let g = bgPlain('#ffd59a', '#e7c98a') + sunFace(480, 90, 46) + steps(280);
  g += `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="${WATER}"/>` + waves(lt, FL, FL + 70);
  g += temple(150, 290, 0.3) + temple(820, 290, 0.3);
  g += at(lt, 0.3, 480, 200, chip(0, 0, 'हर की पौड़ी, हरिद्वार', MC.red, 24));
  const P = [MAN, WOMAN, { ...MAN, uttariya: MC.red }, { ...WOMAN, skin: '#eab88a' }, MAN, WOMAN];
  P.forEach((p, i) => { const dip = lt > 4.8 ? Math.max(0, Math.sin((lt - 4.8) * 2 + i)) : 0; const x = 120 + i * 145; g += fig(p, x, FL + 30 + dip * 26, 0.26, false, { armF: lt > 4.4 ? -100 : 8, armB: lt > 4.4 ? -100 : -6, eyeOpen: blink(lt + i) }); g += `<rect x="${x - 40}" y="${FL + 10}" width="80" height="60" fill="${WATER}" opacity="0.0"/>`; });
  g += `<rect x="0" y="${FL + 4}" width="${W}" height="${H}" fill="${WATER}" opacity="0.7"/>` + waves(lt, FL + 14, FL + 70);
  g += at(lt, 4.6, 480, 250, chip(0, 0, 'डुबकी', MC.blue, 28));
  return g;
});
// 39 evening aarti, diya boats
const A39 = mk((lt) => {
  let g = bgNight(lt);
  g += `<rect x="0" y="330" width="${W}" height="${H}" fill="#1d3f73"/>` + waves(lt, 350, 480, '#3f6aa8');
  g += temple(480, 330, 0.5);
  for (let i = 0; i < 9; i++) { const x = ((i * 120 + lt * 22) % 1000) - 20, y = 380 + (i % 3) * 38; g += diya(x, y, 0.6, lt + i); }
  g += at(lt, 0.4, 200, 100, chip(0, 0, 'गंगा आरती', MC.saffron, 26));
  if (lt > 2.6) g += at(lt, 2.6, 760, 100, chip(0, 0, 'दीयों के दोने', MC.yellow, 24));
  g += fig(MUNI, 150, 460, 0.3, false, { armF: -60 + 20 * Math.sin(lt * 4), armB: -6, eyeOpen: 1 });
  return g;
});
// 40 Varanasi + Prayagraj
const A40 = mk((lt) => {
  let g = '';
  if (lt < 4.85) {
    g += bgPlain('#ffd59a', '#e7c98a') + sunFace(800, 90, 38) + steps(300) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="${WATER}"/>` + waves(lt, FL + 10, FL + 80);
    g += temple(200, 300, 0.4) + temple(480, 300, 0.3) + temple(740, 300, 0.4);
    for (let i = 0; i < 8; i++) g += diya(80 + i * 110, FL + 20 + (i % 2) * 40, 0.5, lt + i);
    g += at(lt, 0.3, 480, 80, chip(0, 0, 'वाराणसी · दशाश्वमेध घाट', MC.red, 24));
  } else {
    g += bgWater(lt) + `<path d="M0,250 Q480,${400} 960,250 L960,${H} L0,${H}Z" fill="#2f6fb5"/>`;
    g += `<path d="M-20,${FL - 150} C300,${FL - 220} 500,${FL - 60} 980,${FL - 190}" stroke="#3b8a5c" stroke-width="40" fill="none"/><path d="M-20,${FL - 150} C300,${FL - 220} 500,${FL - 60} 980,${FL - 190}" stroke="${WL}" stroke-width="12" fill="none" stroke-dasharray="20 16" stroke-dashoffset="${-lt * 80}"/>`;
    for (let i = 0; i < 5; i++) g += fig(i % 2 ? WOMAN : MAN, 180 + i * 150, FL + 40, 0.28, false, { armF: -100, armB: -100, eyeOpen: blink(lt + i) });
    g += at(lt, 5.2, 480, 80, chip(0, 0, 'प्रयागराज · संगम', MC.blue, 26));
  }
  return g;
});
// 41 summer: cold water & sharbat as charity
const A41 = mk((lt) => {
  let g = bgPlain('#fff0c4', '#c9a25e') + sunFace(800, 90, 56 + 3 * Math.sin(lt * 2));
  g += `<rect x="150" y="${FL - 130}" width="230" height="20" fill="${MC.red}" ${S(4)}/><rect x="170" y="${FL - 110}" width="12" height="110" fill="#8a5a2b"/><rect x="350" y="${FL - 110}" width="12" height="110" fill="#8a5a2b"/>`;
  g += pot(200, FL - 40, 1.4) + pot(290, FL - 40, 1.2);
  g += fig(WOMAN, 440, FL + 20, 0.42, true, { armF: lt > 2 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  const x = lerp(1000, 640, ease(prog(lt, 0.4, 3.4)));
  g += fig(MAN, x, FL + 40, 0.42, true, { armF: 8, armB: -6, legSwing: walk(lt, lt < 3.4), eyeOpen: blink(lt) });
  g += at(lt, 2.4, 300, 100, chip(0, 0, 'ठंडा पानी · शरबत', MC.blue, 24));
  if (lt > 6.2) g += at(lt, 6.2, 480, 220, chip(0, 0, 'दान', MC.saffron, 40));
  return g;
});
// 42 Uttarakhand mountains
const A42 = mk((lt) => {
  let g = mount(lt) + sunFace(480, 70, 36);
  g += tree(120, FL + 10, 0.5) + tree(840, FL + 10, 0.5);
  [[240, 0], [480, 1], [720, 2]].forEach(([x, i]) => { g += `<g transform="translate(${x},${FL - 10})"><rect x="-60" y="-100" width="120" height="100" fill="#a0603a" ${S(4)}/><path d="M-80,-100 L0,-160 L80,-100Z" fill="#6b3a1a" ${S(4)}/><rect x="-16" y="-60" width="32" height="60" fill="#2b170a"/></g>`; });
  g += at(lt, 0.4, 480, 250, chip(0, 0, 'कुमाऊँ · गढ़वाल', MC.green, 28));
  return g;
});
// 43 dwarpatra
const A43 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += `<rect x="250" y="${FL - 330}" width="460" height="${330}" fill="#a0603a" ${S(5)}/><rect x="330" y="${FL - 240}" width="300" height="240" fill="#2b170a"/>`;
  const k = pop(lt, 1.2);
  g += `<g transform="translate(480,${FL - 285}) scale(${k})"><rect x="-130" y="-40" width="260" height="76" fill="${MC.cream}" ${S(4)}/><path d="M-130,-40 L-110,-60 L-90,-40 L-70,-60 L-50,-40 L-30,-60 L-10,-40 L10,-60 L30,-40 L50,-60 L70,-40 L90,-60 L110,-40 L130,-60" fill="none" stroke="${MC.red}" stroke-width="6"/>` + [0, 1, 2, 3, 4].map((i) => `<circle cx="${-90 + i * 45}" cy="0" r="14" fill="${[MC.red, MC.yellow, MC.green, MC.blue, MC.saffron][i]}" ${S(2)}/>`).join('') + `</g>`;
  g += at(lt, 2.4, 480, 80, chip(0, 0, 'द्वारपत्र', MC.red, 34));
  g += fig(WOMAN, 150, FL + 40, 0.42, false, { armF: lt > 3 ? -90 : 8, armB: -6, eyeOpen: blink(lt) });
  return g;
});
// 44 mantras written; protects home
const A44 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 250, 260, 0.35 + 0.1 * Math.sin(lt * 2));
  g += `<rect x="330" y="${FL - 310}" width="300" height="${310}" fill="#a0603a" ${S(5)}/><rect x="400" y="${FL - 200}" width="160" height="200" fill="#2b170a"/>`;
  g += `<g transform="translate(480,${FL - 270})"><rect x="-100" y="-30" width="200" height="60" fill="${MC.cream}" ${S(4)}/>` + [0, 1, 2, 3].map((i) => `<path d="M${-70 + i * 46},-12 q10,-10 20,0 t0,16" fill="none" stroke="${MC.red}" stroke-width="4"/>`).join('') + `</g>`;
  if (lt > 0.4) for (let i = 0; i < 12; i++) { const a = i * 30 + lt * 30; g += `<circle cx="${480 + 240 * Math.cos(a * Math.PI / 180)}" cy="${250 + 170 * Math.sin(a * Math.PI / 180)}" r="8" fill="${MC.yellow}" ${S(2)} opacity="${0.4 + 0.5 * prog(lt, 1, 2.4)}"/>`; }
  g += at(lt, 0.5, 160, 150, chip(0, 0, 'मंत्र', MC.red, 28));
  if (lt > 2.2) g += at(lt, 2.2, 790, 150, chip(0, 0, 'घर की रक्षा', MC.green, 24));
  return g;
});
// 45 Kumaon just calls it Dussehra
const A45 = mk((lt) => {
  let g = mount(lt);
  g += `<g transform="translate(480,${FL - 20})"><rect x="-70" y="-100" width="140" height="100" fill="#a0603a" ${S(4)}/><path d="M-90,-100 L0,-170 L90,-100Z" fill="#6b3a1a" ${S(4)}/></g>`;
  g += at(lt, 0.3, 480, 200, chip(0, 0, 'कुमाऊँ', MC.green, 30)) + at(lt, 1.6, 480, 270, chip(0, 0, 'सिर्फ़ "दशहरा"', MC.red, 36));
  g += fig(WOMAN, 240, FL + 40, 0.42, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 720, FL + 40, 0.42, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 1) });
  return g;
});
// 46 three generations
const A46 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 240, 0.5);
  g += at(lt, 0.2, 480, 80, chip(0, 0, 'बड़ा काम · एक पीढ़ी में नहीं', MC.saffron, 24));
  const gens = [{ ...OLD(MAN), dhoti: MC.white }, MAN, { ...MAN, uttariya: MC.red }];
  const sc = [0.4, 0.34, 0.26];
  gens.forEach((o, i) => { g += fade(prog(lt, 0.8 + i * 1.4, 1.4 + i * 1.4), fig(o, 220 + i * 230, FL + 40, sc[i], false, { armF: i === 0 ? -50 : 8, armB: -6, eyeOpen: blink(lt + i) })); });
  g += `<g transform="translate(220,430)"><rect x="-6" y="-70" width="12" height="70" fill="#8a5a2b"/></g>`;
  if (lt > 6.2) g += at(lt, 6.2, 760, 300, `<g>${tree(0, 80, 0.6)}<ellipse cx="0" cy="-90" rx="46" ry="34" fill="${MC.saffron}" ${S(3)}/></g>`) + at(lt, 6.8, 700, 140, chip(0, 0, 'फल', MC.saffron, 30)) + at(lt, 4.0, 700, 100, `<g/>`);
  return g;
});
// 47 teaser: Bhima, strong but hungry
const A47 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += fig(BHIMA, 330, FL + 40, 0.62, false, { armF: lt > 1 ? -50 + 15 * Math.sin(lt * 4) : 8, armB: -30, eyeOpen: blink(lt) });
  const k = pop(lt, 0.8);
  g += `<g transform="translate(690,${FL - 10}) scale(${k})"><ellipse rx="170" ry="50" fill="${MC.cream}" ${S(5)}/>` + [0, 1, 2, 3, 4, 5, 6].map((i) => `<ellipse cx="${-110 + i * 36}" cy="${-24 - (i % 3) * 10}" rx="30" ry="22" fill="${[MC.yellow, MC.saffron, MC.red, MC.green][i % 4]}" ${S(3)}/>`).join('') + `</g>`;
  g += at(lt, 3.0, 150, 130, chip(0, 0, 'ताक़तवर', MC.red, 28)) + at(lt, 4.8, 690, 200, chip(0, 0, 'पर भूखा नहीं रह सकता', MC.maroon, 22));
  return g;
});
// 48 everyone fasts, Bhima thinks
const A48 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  [[110, MAN], [220, WOMAN], [330, { ...MAN, uttariya: MC.red }]].forEach(([x, o], i) => { g += seated(o, x, FL - 20, 0.3, false, { armF: -90, armB: -90, eyeOpen: 0.1 }, {}, MC.saffron); });
  g += at(lt, 0.4, 220, 140, chip(0, 0, 'एकादशी व्रत', MC.green, 22));
  g += fig(BHIMA, 660, FL + 40, 0.56, true, { armF: -60, armB: 8, headTilt: 8, eyeOpen: blink(lt) });
  if (lt > 1.4) g += at(lt, 1.4, 440, 150, bubble(0, 0, 'मैं क्या करूँ?', 270, 28, INK));
  if (lt > 3.4) g += `<g transform="translate(540,300)"><text font-family="NSB" font-size="60" font-weight="800" fill="${MC.red}" opacity="${0.6 + 0.4 * Math.sin(lt * 4)}">?</text></g>`;
  return g;
});
// 49 the new fast: not even a drop of water
const A49 = mk((lt) => {
  let g = bgPlain('#fff0c4', '#c9a25e') + sunFace(800, 90, 50);
  g += pot(480, FL - 20, 2) ;
  if (lt > 1.8) g += at(lt, 1.8, 480, FL - 40, `<g><circle r="64" fill="none" stroke="${MC.red}" stroke-width="10"/><line x1="-46" y1="46" x2="46" y2="-46" stroke="${MC.red}" stroke-width="10"/></g>`);
  g += `<path d="M300,200 C300,170 330,170 330,200 C330,222 300,222 300,200Z" fill="${WL}" ${S(3)} transform="translate(-0,${((lt * 40) % 120)})" opacity="${lt > 1 ? 0.8 : 0}"/>`;
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'पानी की एक बूँद भी नहीं', MC.blue, 26));
  if (lt > 6.6) g += at(lt, 6.6, 480, 150, chip(0, 0, '२४ एकादशी = १ व्रत', MC.saffron, 26));
  if (lt > 5.2) for (let i = 0; i < 4; i++) g += at(lt, 5.4 + i * 0.25, 190 + i * 195, 340, `<g>${lotus(0, 0, 0.5)}</g>`);
  return g;
});
// 50 end card: Nirjala Ekadashi
const A50 = mk((lt) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="30" y="30" width="900" height="460" fill="url(#dotsY)" opacity=".18"/>`;
  g += at(lt, 0.2, 480, 190, chip(0, 0, 'अगला वीडियो', MC.yellow, 28)) + at(lt, 0.8, 480, 300, T(0, 0, 'निर्जला एकादशी', 70, MC.yellow)) + at(lt, 1.8, 480, 380, chip(0, 0, 'भीम की कहानी', MC.saffron, 26));
  g += fig(BHIMA, 160, FL + 60, 0.4, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  return g;
});
// 51 comment + Har Har Gange
const A51 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.5);
  if (lt < 5.4) {
    g += `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="${WATER}"/>` + waves(lt, FL, FL + 70);
    g += seated(WOMAN, 300, FL - 20, 0.36, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + pot(420, FL - 40, 1.1);
    g += at(lt, 0.3, 640, 160, bubble(0, 0, 'गंगाजल की कोई याद?', 360, 28));
  } else {
    g += `<rect x="0" y="330" width="${W}" height="${H}" fill="${WATER}"/>` + waves(lt, 350, 480);
    g += lotus(200, 400, 0.8) + lotus(760, 420, 0.8) + diya(480, 440, 1.2, lt);
    g += at(lt, 5.5, 480, 200, T(0, 0, 'हर हर गंगे', 76, MC.red));
    for (let i = 0; i < 6; i++) g += diya(120 + i * 140, 480, 0.5, lt + i);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 5.89, A1], [5.89, 13.86, A2], [13.86, 24.14, A3], [24.14, 30.05, A4], [30.05, 35.26, A5], [35.26, 40.22, A6], [40.22, 47.6, A7],
  [47.6, 54.68, A8], [54.68, 58.94, A9], [58.94, 67.4, A10], [67.4, 72.89, A11], [72.89, 83.35, A12], [83.35, 90.17, A13], [90.17, 100.36, A14],
  [100.36, 109.86, A15], [109.86, 117.6, A16], [117.6, 133.04, A17], [133.04, 138.04, A18], [138.04, 147.4, A19], [147.4, 152.53, A20],
  [152.53, 162.74, A21], [162.74, 170.32, A22], [170.32, 179.12, A23], [179.12, 187.31, A24], [187.31, 195.47, A25], [195.47, 204.7, A26],
  [204.7, 212.72, A27], [212.72, 221.18, A28], [221.18, 231.33, A29], [231.33, 242.16, A30], [242.16, 247.34, A31], [247.34, 251.88, A32],
  [251.88, 262.42, A33], [262.42, 272.33, A34], [272.33, 281.79, A35], [281.79, 290.65, A36], [290.65, 296.35, A37], [296.35, 304.78, A38],
  [304.78, 310.57, A39], [310.57, 320.4, A40], [320.4, 329.43, A41], [329.43, 335.15, A42], [335.15, 345.15, A43], [345.15, 349.07, A44],
  [349.07, 352.65, A45], [352.65, 362.53, A46], [362.53, 369.25, A47], [369.25, 373.0, A48], [373.0, 383.55, A49], [383.55, 387.71, A50],
  [387.71, 397.1, A51],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
