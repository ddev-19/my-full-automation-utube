// @ts-nocheck
// Episode 11 — Gangaur (गणगौर). Original Madhubani-style scenes. a(g) converts a global time (s) to local scene time.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, parrots, chip, pop, xdefs, rnd, blink, sway,
  MUNI, QUEEN, MAN, WOMAN,
  book, verse, frame, bgForest, bgNight, bgPlain, bgWater, diya, bubble, badge,
} from './mb3';
import { KING3, DASH, VISH } from './mb2';

type Fn = (lt: number, d: number, a: (g: number) => number) => string;
const mk = (s0: number, fn: Fn, push = 0.035) => ({ dur }: { t0: number; dur: number }) => {
  const f = useCurrentFrame();
  const lt = f / 30, d = dur / 30;
  return (
    <Stage dur={dur} push={push}>
      <g dangerouslySetInnerHTML={{ __html: defs() + xdefs() + fn(lt, d, (g: number) => g - s0) + frame() }} />
    </Stage>
  );
};
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (lt: number, t: number, x: number, y: number, inner: string) => (lt > t ? `<g transform="translate(${x},${y}) scale(${pop(lt, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };

// ---- cast ----
const SHIVA = { skin: '#d6e6f2', bun: true, bunColor: INK, beard: false, dhoti: '#b98a4a', uttariya: MC.white };
const GAURI = { female: true, skin: '#eab88a', crown: 'king' };
const NARAD = { ...MUNI, skin: '#f0c28e', dhoti: MC.yellow, uttariya: MC.white };
const BRAHM = { ...MUNI, skin: '#c97b4a', dhoti: MC.saffron, uttariya: MC.maroon };
const HIMA = { ...KING3, skin: '#e8eef4', beard: true };
const SAREE = [MC.red, MC.green, MC.blue, MC.saffron, MC.pink, MC.yellow];
const WM = (i: number) => ({ ...WOMAN, uttariya: SAREE[i % 6], dhoti: SAREE[(i + 2) % 6], skin: ['#d9915a', '#eab88a', '#c98a5a'][i % 3] });
const GIRL = (i: number) => ({ ...WM(i), skin: '#eab88a' });
const RICH = (i: number) => ({ ...WM(i), crown: undefined, uttariya: ['#5a2a6a', MC.maroon, MC.blue][i % 3], dhoti: MC.saffron });
const POOR = (i: number) => ({ ...WOMAN, uttariya: '#c9b48a', dhoti: '#b8a070', skin: ['#c98a5a', '#d9915a'][i % 2] });
const idle = (lt: number, i = 0) => ({ armF: 8 + sway(lt, 4, 2 + i * 0.3), armB: -6, eyeOpen: blink(lt + i * 0.7) });

// ---- props ----
const trident = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><line x1="0" y1="-120" x2="0" y2="120" ${S(9)}/><line x1="0" y1="-120" x2="0" y2="120" stroke="${MC.yellow}" stroke-width="5"/><path d="M-26,-96 Q-28,-132 -18,-150 M26,-96 Q28,-132 18,-150 M0,-120 L0,-160 M-26,-96 Q0,-80 26,-96" fill="none" ${S(8)}/><path d="M-26,-96 Q-28,-132 -18,-150 M26,-96 Q28,-132 18,-150 M0,-120 L0,-160 M-26,-96 Q0,-80 26,-96" fill="none" stroke="${MC.yellow}" stroke-width="4"/></g>`;
const mountain = (x: number, base: number, w: number, h: number, col = '#9db4cc') => `<path d="M${x - w / 2},${base} L${x},${base - h} L${x + w / 2},${base}Z" fill="${col}" ${S(4)}/><path d="M${x - w * 0.14},${base - h * 0.72} L${x},${base - h} L${x + w * 0.14},${base - h * 0.72} L${x + w * 0.05},${base - h * 0.78} L${x},${base - h * 0.7} L${x - w * 0.06},${base - h * 0.78}Z" fill="#fff" ${S(2.5)}/>`;
const dusk = (lt: number) => `<rect width="${W}" height="${H}" fill="url(#warg)"/><circle cx="480" cy="${300 + 6 * Math.sin(lt)}" r="80" fill="#fff0c4" opacity=".9"/><rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="#b9733f"/>`;
const pot = (x: number, y: number, s = 1, h = 1, lt = 0) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  for (let i = 0; i < 9; i++) { const dx = -28 + i * 7, hh = (22 + (i * 13 % 18)) * h; g += `<path d="M${dx},0 Q${dx + 4 + sway(lt, 2, 2 + i)},${-hh / 2} ${dx + 2},${-hh}" fill="none" stroke="${MC.green}" stroke-width="5" stroke-linecap="round"/>`; }
  return g + `<path d="M-38,0 L38,0 L28,46 L-28,46Z" fill="#b3541e" ${S(3)}/><rect x="-38" y="-4" width="76" height="12" rx="4" fill="${MC.saffron}" ${S(3)}/></g>`;
};
const thali = (x: number, y: number, s = 1, col = '#e8edf2', items = true) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="14" fill="${col}" ${S(3)}/><ellipse cx="0" cy="-3" rx="34" ry="9" fill="none" stroke="${INK}" stroke-width="1.5" stroke-dasharray="3 4"/>${items ? `<circle cx="-14" cy="-10" r="9" fill="${MC.saffron}" ${S(2)}/><circle cx="8" cy="-12" r="8" fill="${MC.red}" ${S(2)}/><circle cx="22" cy="-8" r="6" fill="${MC.yellow}" ${S(2)}/>` : ''}</g>`;
const durva = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">` + [-14, -6, 2, 10, 18].map((dx, i) => `<path d="M${dx},0 Q${dx + (i - 2) * 4},-22 ${dx + (i - 2) * 7},-40" fill="none" stroke="${MC.green}" stroke-width="4" stroke-linecap="round"/>`).join('') + `<circle cx="-4" cy="-30" r="7" fill="${MC.yellow}" ${S(2)}/><circle cx="12" cy="-34" r="6" fill="${MC.pink}" ${S(2)}/></g>`;
const idolG = (x: number, y: number, s = 1, o = GAURI) => `<g transform="translate(${x},${y})"><rect x="${-34 * s}" y="${-6 * s}" width="${68 * s}" height="${12 * s}" rx="${4 * s}" fill="${MC.maroon}" ${S(2)}/>${fig(o, 0, -4 * s, s, false, { armF: 8, armB: -6, eyeOpen: 1 })}</g>`;
const heart = (x: number, y: number, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,30 C-60,-10 -34,-52 0,-22 C34,-52 60,-10 0,30Z" fill="${col}" ${S(3)}/></g>`;
const drops = (lt: number, t0: number, x: number, y: number, col = MC.red, n = 6, spread = 80) => { let g = ''; for (let i = 0; i < n; i++) { const t = lt - t0 - i * 0.18; if (t > 0) { const k = (t % 1.2) / 1.2; g += `<path d="M${x + (i - n / 2) * spread / n},${y + 150 * k} c4,-8 8,-8 0,-18 c-8,10 -4,10 0,18Z" fill="${col}" ${S(1.5)} opacity="${1 - k * 0.5}"/>`; } } return g; };
const mehndi = (x: number, y: number, s = 1, lt = 0) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,70 C-70,0 -66,-40 -52,-60 L-40,-120 C-34,-130 -26,-126 -28,-114 L-26,-60 L-18,-140 C-12,-150 -4,-146 -6,-134 L-4,-60 L8,-146 C14,-154 22,-148 20,-136 L16,-58 L30,-120 C36,-128 44,-122 40,-110 L30,-40 C60,-20 64,30 52,70Z" fill="#eab88a" ${S(4)}/>` +
  [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${-30 + (i % 4) * 22}" cy="${-10 + Math.floor(i / 4) * 34}" r="${prog(lt, 0.4 + i * 0.25, 0.8 + i * 0.25) * 7}" fill="${MC.maroon}"/>`).join('') + `<path d="M-40,-30 Q0,-60 40,-30" fill="none" stroke="${MC.maroon}" stroke-width="4" stroke-dasharray="3 6" opacity="${prog(lt, 2.5, 3.2)}"/></g>`;
const palki = (x: number, y: number, s = 1, lt = 0) => `<g transform="translate(${x},${y + 3 * Math.sin(lt * 6)}) scale(${s})"><line x1="-110" y1="0" x2="110" y2="0" stroke="${MC.maroon}" stroke-width="9" stroke-linecap="round"/><rect x="-70" y="-90" width="140" height="84" rx="10" fill="${MC.red}" ${S(4)}/><rect x="-70" y="-90" width="140" height="18" fill="url(#tri)"/><path d="M-84,-90 Q0,-170 84,-90Z" fill="${MC.saffron}" ${S(4)}/><circle cx="0" cy="-150" r="8" fill="${MC.yellow}" ${S(3)}/>${fig(GAURI, 0, -6, 0.2, false, { armF: -90, armB: -90, eyeOpen: 1 })}</g>`;
const crowd = (lt: number, n: number, x0: number, dx: number, y: number, s: number, flip = false, mk2 = WM, on = false) => { let g = ''; for (let i = 0; i < n; i++) g += fig(mk2(i), x0 + i * dx, y + (i % 2) * 14, s, flip, { armF: 8, armB: -6, legSwing: walk(lt, on, i), eyeOpen: blink(lt + i) }); return g; };
const stand = (lt: number, o: any, x: number, y: number, s: number, flip = false, i = 0, extra = {}) => fig(o, x, y, s, flip, idle(lt, i), extra);

const SC: any[] = [];
const add = (s: number, e: number, fn: Fn, push?: number) => SC.push([s, e, mk(s, fn, push)]);

// 1 dusk procession, women with idols on heads, singing notes
add(0, 11.58, (lt, d, a) => {
  let g = dusk(lt) + `<path d="M0,${FL - 30} Q240,${FL - 80} 480,${FL - 50} T960,${FL - 60}" fill="none" stroke="#7a3a22" stroke-width="3" opacity=".5"/>`;
  g += tree(80, FL - 10, 0.5) + tree(890, FL - 10, 0.55);
  const n = 6;
  for (let i = 0; i < n; i++) { const x = lerp(-120 - i * 120, 900 - i * 120, ease(prog(lt, 0, 11))); g += fig(WM(i), x, FL + 40 + (i % 2) * 12, 0.4, false, { armF: -110, armB: -110, legSwing: walk(lt, true, i), eyeOpen: blink(lt + i) }) + (i % 2 ? '' : `<g transform="translate(${x},${FL + 40 + (i % 2) * 12 - 0.4 * 470})">${idolG(0, 0, 0.14)}</g>`); }
  for (let i = 0; i < 4; i++) { const k = (lt * 0.6 + i * 0.25) % 1; g += `<text x="${250 + i * 140}" y="${200 - k * 60}" font-size="38" fill="${MC.cream}" opacity="${1 - k}" font-family="NSB">♪</text>`; }
  g += at(lt, 3.3, 480, 90, chip(0, 0, 'सैकड़ों औरतें · गीत', MC.red, 24));
  return g;
});
// 2 daughter's farewell: Gauri
add(11.58, 22.82, (lt, d, a) => {
  let g = dusk(lt);
  g += glow(480, 250, 190 + 6 * Math.sin(lt * 3), 0.7);
  g += stand(lt, GAURI, 480, FL + 40, 0.56, false, 0, { handItem: undefined });
  g += at(lt, a(15.68), 480, 80, chip(0, 0, 'वह आम लड़की नहीं', MC.maroon, 24));
  for (let i = 0; i < 3; i++) { const x = 220 + i * 60; g += fig(WM(i), x - 80, FL + 50, 0.32, false, { armF: -60 + sway(lt, 10, 4, 0), armB: -6 }); g += fig(WM(i + 3), 1040 - x + 40, FL + 50, 0.32, true, { armF: -60, armB: -6 }); if (i === 0) break; }
  if (lt > a(18.07)) g += at(lt, a(18.07), 200, 200, T(0, 0, 'गौरी = पार्वती', 46, MC.red));
  return g;
});
// 3 Gauri at maika; Shiva arrives
add(22.82, 32.06, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(230, FL - 10, 0.6);
  g += at(lt, 0.3, 230, 70, chip(0, 0, 'मायका', MC.green, 24));
  g += stand(lt, GAURI, 260, FL + 40, 0.5, false, 0);
  const sx = lerp(1100, 700, ease(prog(lt, a(27.72), a(31.2))));
  g += fig(SHIVA, sx, FL + 40, 0.5, true, { armF: 8, armB: -6, legSwing: walk(lt, lt > a(27.72) && lt < a(31.2)), eyeOpen: blink(lt) }, { handItem: trident(0, -190, 0.9) });
  g += glow(sx, 230, 90, lt > a(27.72) ? 0.6 : 0) + (lt > a(29.5) ? at(lt, a(29.5), 700, 100, chip(0, 0, 'लेने आए शिव', MC.blue, 24)) : '');
  return g;
});
// 4 title: gan + gaur
add(32.06, 42.39, (lt, d, a) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 100, 46);
  g += stand(lt, SHIVA, 250, FL + 30, 0.5, false, 0) + stand(lt, GAURI, 710, FL + 30, 0.5, true, 1);
  g += at(lt, a(32.2), 480, 300, T(0, 0, 'गणगौर', 78, MC.red));
  g += at(lt, a(37.82), 250, 130, chip(0, 0, '"गण" = शिव', MC.blue, 28)) + at(lt, a(39.4), 710, 130, chip(0, 0, '"गौर" = गौरी', MC.red, 28));
  return g;
});
// 5 where: Rajasthan, Nimar, Gujarat
add(42.39, 51.96, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#e7c98a') + palace(250, FL - 10, 0.8);
  g += at(lt, a(42.5), 250, 90, chip(0, 0, 'राजस्थान', MC.red, 34));
  g += fade(prog(lt, a(45.3), a(46)), `<g transform="translate(720,${FL - 20})">${temple(0, 0, 0.7)}</g>`) + at(lt, a(45.4), 720, 120, chip(0, 0, 'निमाड़ (म.प्र.)', MC.green, 26));
  g += at(lt, a(47.2), 720, 200, chip(0, 0, 'गुजरात', MC.blue, 26));
  for (let i = 0; i < 4; i++) g += fig(WM(i), 120 + i * 80, FL + 50, 0.34, false, { armF: -100 + sway(lt, 8, 3, i), armB: -6, legSwing: 0, eyeOpen: blink(lt + i) });
  return g;
});
// 6 date: 9 April 2027, Chaitra shukla tritiya
add(51.96, 66.97, (lt, d, a) => {
  let g = bgPlain('#f7e2b0', '#f7e2b0');
  g += at(lt, a(52.0), 300, 250, `<rect x="-110" y="-130" width="220" height="250" rx="16" fill="${MC.cream}" ${S(5)}/><rect x="-110" y="-130" width="220" height="64" rx="16" fill="${MC.red}" ${S(5)}/><circle cx="-60" cy="-136" r="9" fill="${INK}"/><circle cx="60" cy="-136" r="9" fill="${INK}"/>${T(0, -84, 'अप्रैल', 34, MC.cream)}${T(0, 40, '९', 120, MC.maroon)}${T(0, 96, 'शुक्रवार', 28, INK, 'Hind')}`);
  g += at(lt, a(53.1), 300, 90, chip(0, 0, '२०२७', MC.blue, 26));
  if (lt > a(57.92)) { g += at(lt, a(57.92), 700, 160, moon(0, 0, 54, 0.6)) + at(lt, a(58.3), 700, 270, chip(0, 0, 'चैत्र · शुक्ल तृतीया', MC.saffron, 24)); }
  if (lt > a(61.27)) { const r = rnd(8); for (let i = 0; i < 40; i++) { const p = prog(lt, a(61.5) + i * 0.06, a(62.3) + i * 0.06); const x = 580 + r() * 340, y = 320 + r() * 120; g += `<circle cx="${x}" cy="${y}" r="${p * (8 + r() * 10)}" fill="${[MC.pink, MC.yellow, MC.green, MC.blue, MC.red][i % 5]}" opacity=".85"/>`; } g += at(lt, a(61.4), 750, 480, chip(0, 0, 'होली के अगले दिन से', MC.pink, 22)); }
  return g;
});
// 7 16-18 days -> one question
add(66.97, 76.11, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#f8e7bf');
  const n = Math.min(18, Math.floor(prog(lt, 0.2, a(70.0)) * 18));
  for (let i = 0; i < 18; i++) if (i < n) g += `<g transform="translate(${130 + (i % 9) * 88},${i < 9 ? 60 : 125}) scale(${pop(lt, 0.2 + i * 0.16)})"><circle r="30" fill="${i < 16 ? MC.yellow : MC.saffron}" ${S(3)}/>${T(0, 12, ['१', '२', '३', '४', '५', '६', '७', '८', '९', '१०', '११', '१२', '१३', '१४', '१५', '१६', '१७', '१८'][i], 28, INK)}</g>`;
  g += at(lt, a(70.1), 480, 200, chip(0, 0, 'सोलह–अठारह दिन', MC.red, 28));
  g += stand(lt, SHIVA, 250, FL + 40, 0.38, false, 0) + stand(lt, GAURI, 710, FL + 40, 0.38, true, 1);
  if (lt > a(73.15)) g += glow(480, 380, 110, 0.6) + at(lt, a(73.15), 480, 400, T(0, 0, '?', 150, MC.red));
  return g;
});
// 8 sources: Shiv Puran + Kumarsambhava
add(76.11, 86.6, (lt, d, a) => {
  let g = bgPlain('#2a1840', '#2a1840') + `<rect x="40" y="40" width="880" height="440" rx="20" fill="url(#dotsY)" opacity=".18"/>`;
  g += at(lt, a(76.2), 480, 70, chip(0, 0, 'पार्वती की तपस्या', MC.saffron, 28));
  g += at(lt, a(80.3), 280, 280, book(0, 0, 1.0, 0.7)) + at(lt, a(80.8), 280, 430, chip(0, 0, 'शिव पुराण', MC.red, 26));
  g += at(lt, a(82.6), 680, 280, `<g>${book(0, 0, 1.0, 0.7)}</g>`) + at(lt, a(83.2), 680, 430, chip(0, 0, 'कुमारसंभव', MC.blue, 26));
  return g;
});
// 9 Parvati daughter of Himalaya, wishes Shiva
add(86.6, 95.37, (lt, d, a) => {
  let g = bgPlain('#e9f0f8', '#c9d8e8') + mountain(220, FL - 30, 420, 360) + mountain(520, FL - 30, 360, 260, '#b3c7dc') + mountain(780, FL - 30, 380, 320, '#8fa8c4');
  g += at(lt, a(86.7), 480, 70, chip(0, 0, 'हिमालय की बेटी', MC.blue, 26));
  g += stand(lt, GAURI, 330, FL + 40, 0.52, false, 0);
  if (lt > a(89.94)) { const k = pop(lt, a(89.94)); g += `<g transform="translate(560,260) scale(${k})">${glow(0, 0, 110, 0.8)}<ellipse cx="0" cy="0" rx="100" ry="76" fill="${MC.cream}" ${S(4)}/>${fig(SHIVA, 0, 60, 0.2, false, { armF: -100, armB: -100, eyeOpen: 0.1 })}</g>` + `<circle cx="470" cy="${330}" r="9" fill="${MC.cream}" ${S(2)}/><circle cx="500" cy="310" r="14" fill="${MC.cream}" ${S(2)}/>`; }
  return g;
});
// 10 Shiva alone on mountain, meditating
add(95.37, 102.09, (lt, d, a) => {
  let g = bgPlain('#dfe9f4', '#c9d8e8') + mountain(300, FL - 30, 520, 380) + mountain(760, FL - 30, 460, 300, '#b3c7dc');
  g += `<path d="M430,${FL - 10} Q480,${FL - 70} 700,${FL - 40} L700,${FL}Z" fill="#8a6a4a" ${S(3)}/>`;
  g += seated(SHIVA, 560, FL - 80, 0.5, false, { armF: 30, armB: 30, eyeOpen: 0.08, headTilt: sway(lt, 1, 1) }, {}, '#b98a4a');
  g += glow(560, FL - 330, 90 + 5 * Math.sin(lt * 2), 0.5) + moon(580, FL - 540, 22, 0.35);
  g += at(lt, a(98.9), 780, 130, chip(0, 0, 'अकेले · ध्यान में', MC.blue, 24));
  return g;
});
// 11 Parvati leaves palace comforts, starts tapasya
add(102.09, 107.87, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(210, FL - 10, 0.7);
  const x = lerp(260, 760, ease(prog(lt, 0.4, 4.5)));
  g += fig(GAURI, x, FL + 40, 0.48, false, { armF: 8, armB: -6, legSwing: walk(lt, lt > 0.4 && lt < 4.5), eyeOpen: blink(lt) });
  g += tree(840, FL - 10, 0.55) + tree(660, FL - 40, 0.4);
  g += at(lt, 0.5, 210, 70, chip(0, 0, 'महल का आराम', MC.red, 22)) + at(lt, a(105.3), 760, 100, chip(0, 0, 'कठिन तपस्या', MC.green, 26));
  return g;
});
// 12 leaves only, then no leaves: Aparna
add(107.87, 118.4, (lt, d, a) => {
  let g = bgForest(lt);
  g += seated(GAURI, 480, FL - 70, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.green) + glow(480, FL - 380, 100 + 5 * Math.sin(lt * 2), 0.5);
  for (let i = 0; i < 6; i++) { const t0 = i * 0.5 + 0.5; const fell = lt > a(112.36); const k = fell ? clamp((lt - a(112.36) - i * 0.15) / 1.4) : 0; g += at(lt, t0, 250 + i * 90, 160 + k * 300, `<path d="M0,-18 C16,-12 16,12 0,22 C-16,12 -16,-12 0,-18Z" fill="${MC.green}" ${S(2.5)} transform="rotate(${i * 40 + k * 200})" opacity="${1 - k * 0.7}"/>`); }
  g += at(lt, a(109.0), 220, 90, chip(0, 0, 'सिर्फ़ पत्ते', MC.green, 26));
  if (lt > a(114.49)) g += at(lt, a(114.49), 740, 200, chip(0, 0, 'अपर्णा', MC.maroon, 40));
  return g;
});
// 13 Shiva as brahmachari arrives
add(118.4, 127.31, (lt, d, a) => {
  let g = bgForest(lt);
  g += seated(GAURI, 330, FL - 70, 0.48, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.green);
  const x = lerp(1080, 640, ease(prog(lt, a(121.6), a(124.5))));
  const bo = { ...MUNI, skin: '#f0c28e', dhoti: MC.yellow, uttariya: MC.saffron };
  g += fig(bo, x, FL + 40, 0.48, true, { armF: 8, armB: -6, legSwing: walk(lt, lt > a(121.6) && lt < a(124.5)), eyeOpen: blink(lt) });
  g += at(lt, 0.5, 480, 70, chip(0, 0, 'शिव की परीक्षा', MC.blue, 26));
  if (lt > a(121.8)) g += at(lt, a(121.8), x, 150, chip(0, 0, 'ब्रह्मचारी का रूप', MC.saffron, 22));
  return g;
});
// 14 brahmachari mocks Shiva: shmashan, ash
add(127.31, 133.64, (lt, d, a) => {
  let g = bgPlain('#3a2a3a', '#2a1a2a');
  g += at(lt, 0.2, 700, 270, `<path d="M-60,40 L-30,-40 L30,-40 L60,40Z" fill="#8a6a5a" ${S(4)}/><path d="M-40,-40 C-50,-120 50,-120 40,-40Z" fill="#c9bfa8" opacity=".6"/>`) + at(lt, 0.6, 700, 330, chip(0, 0, 'श्मशान · राख', '#6b4a6a', 24));
  g += fig({ ...MUNI, skin: '#f0c28e', dhoti: MC.yellow, uttariya: MC.saffron }, 300, FL + 40, 0.5, false, { armF: -60 + sway(lt, 14, 7), armB: -6, eyeOpen: blink(lt) });
  g += fig(GAURI, 560, FL + 40, 0.46, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 0.4) });
  g += at(lt, a(131.2), 480, 80, T(0, 0, 'उसमें भला क्या रखा है?', 36, MC.cream));
  return g;
});
// 15 Parvati calm: I have chosen
add(133.64, 140.94, (lt, d, a) => {
  let g = bgForest(lt) + glow(480, 250, 230, 0.55);
  g += fig(GAURI, 480, FL + 40, 0.58, false, { armF: -100, armB: -100, eyeOpen: blink(lt), headTilt: -4 });
  g += fig({ ...MUNI, skin: '#f0c28e', dhoti: MC.yellow, uttariya: MC.saffron }, 130, FL + 50, 0.38, false, { armF: 8, armB: -6, headTilt: 10, eyeOpen: blink(lt) });
  if (lt > a(138.2)) g += at(lt, a(138.2), 480, 90, bubble(0, 0, 'मैं उन्हीं को चुन चुकी हूँ', 400, 28));
  return g;
});
// 16 Shiva reveals, accepts: garland
add(140.94, 153.19, (lt, d, a) => {
  let g = bgForest(lt);
  const rev = ease(prog(lt, 0.4, 2.2));
  g += glow(660, 250, 260 * rev, 0.8) + petals(lt, 5, 24);
  g += fig(GAURI, 330, FL + 40, 0.54, false, { armF: lt > a(149.5) ? -100 : 8, armB: lt > a(149.5) ? -100 : -6, eyeOpen: blink(lt) });
  g += `<g opacity="${1 - rev}">${fig({ ...MUNI, skin: '#f0c28e', dhoti: MC.yellow, uttariya: MC.saffron }, 660, FL + 40, 0.54, true, idle(lt))}</g>` + `<g opacity="${rev}">${fig(SHIVA, 660, FL + 40, 0.54, true, idle(lt, 2), { handItem: trident(0, -190, 0.9) })}</g>`;
  if (lt > a(150)) g += at(lt, a(150), 495, 270, garland(0, 0, 52, 70));
  g += at(lt, a(141.2), 480, 70, chip(0, 0, 'असली रूप में शिव', MC.blue, 26));
  if (lt > a(149.3)) g += at(lt, a(149.3), 495, 140, chip(0, 0, 'पत्नी स्वीकार', MC.red, 24));
  return g;
});
// 17+18 vrat, puja; salute to determination
add(153.19, 166.55, (lt, d, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 260, 0.5);
  if (lt < a(160.21)) {
    g += idolG(480, FL - 120, 1.0) + `<g transform="translate(480,${FL - 30})">${thali(-110, 0, 1.2)}${thali(110, 0, 1.2)}</g>`;
    for (let i = 0; i < 3; i++) g += fig(WM(i), 180 + i * 70, FL + 50, 0.38, false, { armF: -100, armB: -100, eyeOpen: blink(lt + i) }) + fig(WM(i + 3), 780 - i * 70, FL + 50, 0.38, true, { armF: -100, armB: -100, eyeOpen: blink(lt + i) });
    g += at(lt, 0.4, 480, 70, chip(0, 0, 'व्रत और गौरी पूजा', MC.red, 26));
  } else {
    g += diya(480, 330, 3.2, lt) + at(lt, a(162.8), 480, 440, T(0, 0, 'लगन को सलाम', 56, MC.red)) + petals(lt, 9, 24);
    g += stand(lt, GAURI, 200, FL + 40, 0.46, false, 0) + stand(lt, SHIVA, 760, FL + 40, 0.46, true, 1);
  }
  return g;
});
// 19+20 folk tale intro; mothers to daughters
add(166.55, 180.48, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, a(167), 480, 80, `<g>${book(0, 0, 0.5, 0.4)}</g>`) + at(lt, a(172.3), 480, 90, chip(0, 0, 'लोक कथा', MC.maroon, 40));
  g += fig(WM(0), 300, FL + 40, 0.5, false, { armF: lt > a(175.9) ? -60 + sway(lt, 10, 4) : 8, armB: -6, eyeOpen: blink(lt) });
  const k = ease(prog(lt, a(176.5), a(179.5)));
  g += fig(GIRL(4), 600, FL + 70, 0.36, true, idle(lt, 1));
  g += at(lt, a(173.8), 480, 240, `<g><line x1="-70" y1="0" x2="70" y2="0" stroke="${MC.maroon}" stroke-width="6" stroke-dasharray="8 8"/><path d="M60,-16 L86,0 L60,16" fill="none" stroke="${MC.maroon}" stroke-width="6"/></g>`);
  g += at(lt, a(176.2), 480, 340, chip(0, 0, 'माँ से बेटी तक', MC.red, 26));
  return g;
});
// 21 Shiva, Parvati, Narad walk to a village
add(180.48, 187.65, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + tree(870, FL - 10, 0.6) + tree(80, FL - 10, 0.5);
  g += `<path d="M640,${FL - 40} L700,${FL - 160} L820,${FL - 160} L880,${FL - 40}Z" fill="#a0603a" ${S(4)}/>` ;
  [SHIVA, GAURI, NARAD].forEach((o, i) => { const x = lerp(-100 - i * 110, 380 - i * 110 + 160, ease(prog(lt, 0.2, 6.8))); g += fig(o, x, FL + 40, 0.46, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 6.8, i), eyeOpen: blink(lt + i) }); });
  g += at(lt, a(186.2), 700, 90, chip(0, 0, 'एक गाँव', MC.green, 26));
  return g;
});
// 22 poor women bring durva and flowers
add(187.65, 197.63, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += stand(lt, GAURI, 700, FL + 40, 0.5, true, 0) + stand(lt, SHIVA, 830, FL + 50, 0.42, true, 2);
  for (let i = 0; i < 3; i++) { const x = lerp(-80 - i * 90, 300 + i * 100, ease(prog(lt, 0.2 + i * 0.2, 3.2 + i * 0.2))); g += fig(POOR(i), x, FL + 40, 0.42, false, { armF: -40, armB: -30, legSwing: walk(lt, lt < 3.4, i), eyeOpen: blink(lt + i) }) + `<g transform="translate(${x + 40},${FL - 100})">${durva(0, 0, 0.7)}</g>`; }
  g += at(lt, a(187.9), 300, 100, chip(0, 0, 'ग़रीब औरतें', MC.green, 24)) + at(lt, a(188.7), 300, 160, `<g>${durva(0, 0, 1.1)}</g>`);
  if (lt > a(193.97)) g += at(lt, a(193.97), 700, 130, heart(0, 0, 1.0)) + glow(700, 240, 130, 0.5);
  return g;
});
// 23 Parvati sprinkles suhag-ras on the poor women
add(197.63, 202.35, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(300, 250, 200, 0.45);
  g += stand(lt, GAURI, 700, FL + 40, 0.54, true, 0, {});
  for (let i = 0; i < 3; i++) g += fig(POOR(i), 180 + i * 90, FL + 40, 0.42, false, { armF: -100, armB: -100, eyeOpen: blink(lt + i) });
  g += drops(lt, 0.4, 420, 300, MC.red, 7, 260) + drops(lt, 0.6, 330, 250, MC.pink, 5, 200);
  g += at(lt, 0.8, 480, 80, chip(0, 0, 'सुहाग-रस', MC.red, 28));
  return g;
});
// 24 rich women with silver thalis; Parvati has nothing left
add(202.35, 213.88, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += stand(lt, GAURI, 700, FL + 40, 0.5, true, 0) + at(lt, a(210.4), 700, 120, chip(0, 0, 'देने को कुछ नहीं', MC.maroon, 24));
  for (let i = 0; i < 3; i++) { const x = lerp(-80 - i * 90, 230 + i * 100, ease(prog(lt, 0.2 + i * 0.2, 3.4 + i * 0.2))); g += fig(RICH(i), x, FL + 40, 0.44, false, { armF: -40, armB: -30, legSwing: walk(lt, lt < 3.6, i), eyeOpen: blink(lt + i) }) + `<g transform="translate(${x + 50},${FL - 150})">${thali(0, 0, 1.0, '#dfe5ea')}</g>`; }
  g += at(lt, a(202.8), 260, 100, chip(0, 0, 'अमीर घराने की औरतें', '#5a2a6a', 22)) + at(lt, a(206.7), 260, 160, thali(0, 0, 1.6, '#dfe5ea'));
  return g;
});
// 25 Parvati offers her own blood drops; "who asks sincerely gets"
add(213.88, 223.14, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(700, 250, 180, 0.5);
  g += fig(GAURI, 700, FL + 40, 0.54, true, { armF: -60, armB: -6, eyeOpen: blink(lt) });
  for (let i = 0; i < 3; i++) g += fig(RICH(i), 200 + i * 90, FL + 40, 0.42, false, { armF: -100, armB: -100, eyeOpen: blink(lt + i) });
  g += drops(lt, a(214.8), 540, 280, MC.red, 6, 160) + drops(lt, a(215.8), 420, 260, MC.red, 5, 200);
  g += at(lt, a(218.8), 480, 90, chip(0, 0, 'सच्चे मन से माँगा', MC.green, 28));
  return g;
});
// 26 message: sincerity over shine
add(223.14, 229.96, (lt, d, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 280, 0.45);
  g += `<g transform="translate(300,330)">${thali(0, 0, 2.2, '#dfe5ea', true)}</g>`;
  g += at(lt, a(225.4), 300, 220, chip(0, 0, 'थाली की चमक', MC.blue, 24));
  g += at(lt, a(226.4), 680, 330, heart(0, 0, 2.4)) + at(lt, a(227.0), 680, 220, chip(0, 0, 'मन की सच्चाई', MC.red, 26));
  g += at(lt, a(227.8), 480, 80, T(0, 0, 'संदेश', 40, MC.maroon));
  return g;
});
// 27 maika: Gauri daughter, Isar son-in-law
add(229.96, 238.36, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(480, FL - 10, 0.5);
  g += stand(lt, GAURI, 260, FL + 40, 0.52, false, 0) + at(lt, a(231.9), 260, 100, chip(0, 0, 'बेटी — गौरी', MC.red, 26));
  g += stand(lt, SHIVA, 700, FL + 40, 0.52, true, 1, { handItem: trident(0, -190, 0.9) }) + at(lt, a(235.5), 700, 100, chip(0, 0, 'दामाद — ईसर', MC.blue, 26));
  g += at(lt, a(231.0), 480, 70, chip(0, 0, 'मायका', MC.green, 26));
  return g;
});
// 28 women decorate Gauri like a daughter, songs
add(238.36, 246.91, (lt, d, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 240, 0.5);
  g += fig(GAURI, 480, FL + 40, 0.56, false, idle(lt));
  const h = prog(lt, 1, 5);
  for (let i = 0; i < 3; i++) g += fig(WM(i), 230 - i * 20 + (i % 2) * 40, FL + 50, 0.38, false, { armF: -60 + sway(lt, 12, 4, i), armB: -6, eyeOpen: blink(lt + i) }) + fig(WM(i + 3), 730 + i * 20 - (i % 2) * 40, FL + 50, 0.38, true, { armF: -60 + sway(lt, 12, 4, i + 2), armB: -6, eyeOpen: blink(lt + i) });
  g += `<g opacity="${h}">${garland(480, 330, 60, 80)}</g>` + petals(lt, 11, 20);
  for (let i = 0; i < 3; i++) { const k = (lt * 0.5 + i * 0.3) % 1; g += `<text x="${400 + i * 80}" y="${150 - k * 50}" font-size="34" fill="${MC.red}" opacity="${1 - k}" font-family="NSB">♪</text>`; }
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'बेटी की तरह लाड़', MC.pink, 26));
  return g;
});
// 29 vidai: Isar comes, village sends Gauri off
add(246.91, 254.46, (lt, d, a) => {
  let g = dusk(lt) + palace(150, FL - 20, 0.5);
  const sx = lerp(1050, 800, ease(prog(lt, 0.8, 2.8)));
  g += fig(SHIVA, sx, FL + 40, 0.5, true, { armF: 8, armB: -6, legSwing: walk(lt, lt < 2.8), eyeOpen: blink(lt) }, { handItem: trident(0, -190, 0.9) });
  const gx = lerp(400, 660, ease(prog(lt, a(250.5), a(254))));
  g += fig(GAURI, gx, FL + 40, 0.5, false, { armF: 8, armB: -6, legSwing: walk(lt, lt > a(250.5)), eyeOpen: blink(lt) });
  for (let i = 0; i < 4; i++) g += fig(WM(i), 120 + i * 60, FL + 50 + (i % 2) * 10, 0.34, false, { armF: -100 + sway(lt, 14, 5, i), armB: -6, eyeOpen: blink(lt + i) });
  g += at(lt, 1.8, 480, 70, chip(0, 0, 'विदाई का दिन', MC.red, 28));
  return g;
});
// 30 sorrow & joy
add(254.46, 259.34, (lt, d, a) => {
  let g = dusk(lt);
  g += stand(lt, WM(0), 300, FL + 40, 0.52, false, 0) + `<path d="M318,${FL - 380} q-4,16 0,22 q8,-8 0,-22Z" fill="#8ec5f0" ${S(1.5)} transform="translate(0,${(lt * 40) % 40})"/>`;
  g += at(lt, 0.3, 300, 130, chip(0, 0, 'जाने का दर्द', MC.blue, 26));
  g += stand(lt, WM(2), 660, FL + 40, 0.52, true, 1, { }) + at(lt, a(257), 660, 130, chip(0, 0, 'मिलने की ख़ुशी', MC.saffron, 26)) + at(lt, a(257.2), 660, 230, sunFace(0, 0, 30));
  return g;
});
// 31 two forms of the story
add(259.34, 270.3, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#f8e7bf');
  g += `<line x1="480" y1="40" x2="480" y2="500" stroke="${INK}" stroke-width="4" stroke-dasharray="10 10"/>`;
  g += at(lt, a(261.6), 240, 70, chip(0, 0, 'शिव पुराण', MC.red, 26)) + at(lt, a(261.8), 240, 140, T(0, 0, 'तपस्या · विवाह', 30, MC.maroon));
  g += stand(lt, GAURI, 240, FL + 40, 0.48, false, 0) + at(lt, a(262.6), 240, 250, `<g>${garland(0, 0, 40, 52)}</g>`);
  g += at(lt, a(265.7), 720, 70, chip(0, 0, 'लोक परंपरा', MC.green, 26)) + at(lt, a(265.9), 720, 140, T(0, 0, 'मायका · विदाई', 30, MC.maroon));
  g += stand(lt, GAURI, 720, FL + 40, 0.48, true, 1) + at(lt, a(266.5), 720, 250, `<g>${palace(0, 80, 0.35)}</g>`);
  return g;
});
// 32 both centre on devotion; mother-daughter bond
add(270.3, 283.37, (lt, d, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 240, 260, 0.6);
  if (lt < a(276.97)) {
    g += stand(lt, GAURI, 330, FL + 40, 0.56, false, 0) + stand(lt, SHIVA, 630, FL + 40, 0.56, true, 1);
    g += at(lt, a(271.9), 480, 200, heart(0, 0, 1.5)) + at(lt, a(271.2), 480, 90, chip(0, 0, 'श्रद्धा · अटूट रिश्ता', MC.red, 26));
  } else {
    g += fig(WM(0), 380, FL + 40, 0.5, false, { armF: -50, armB: -40, eyeOpen: blink(lt) }) + fig(GIRL(4), 560, FL + 70, 0.38, true, { armF: -50, armB: -40, eyeOpen: blink(lt + 1) });
    g += at(lt, a(279.5), 480, 100, chip(0, 0, 'माँ और बेटी का त्योहार', MC.pink, 26)) + heart(470, 200, 1.2) + petals(lt, 4, 16);
  }
  return g;
});
// 33 making idols
add(283.37, 292, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'होली के बाद', MC.pink, 26));
  g += seated(WM(1), 230, FL - 40, 0.46, false, { armF: -40 + sway(lt, 10, 5), armB: -30, eyeOpen: blink(lt) }, {}, MC.saffron);
  g += at(lt, a(288), 520, FL - 70, `<rect x="-90" y="-10" width="180" height="40" rx="8" fill="#8a5a2b" ${S(3)}/>`);
  g += at(lt, a(286), 470, FL - 80, idolG(0, 0, 0.26, GAURI)) + at(lt, a(289.4), 580, FL - 80, idolG(0, 0, 0.26, SHIVA));
  g += at(lt, a(286.3), 470, 170, chip(0, 0, 'गौरी', MC.red, 22)) + at(lt, a(289.6), 580, 170, chip(0, 0, 'ईसर', MC.blue, 22));
  return g;
});
// 34 barley sprouts in pots, girls pray for a groom
add(292, 302.25, (lt, d, a) => {
  let g = bgPlain('#f7e2b0');
  for (let i = 0; i < 4; i++) g += pot(250 + i * 150, FL - 60, 1.0, prog(lt, 0.5 + i * 0.4, 5 + i * 0.4) * 1.4 + 0.2, lt);
  g += at(lt, a(292.2), 480, 70, chip(0, 0, 'जौ / गेहूँ के अंकुर', MC.green, 26));
  g += at(lt, a(296.6), 480, 140, chip(0, 0, 'पूजा में चढ़ते हैं', MC.saffron, 22));
  if (lt > a(299.65)) { for (let i = 0; i < 2; i++) g += fig(GIRL(i * 2), 120 + i * 720, FL + 60, 0.4, i > 0, { armF: -100, armB: -100, eyeOpen: blink(lt + i) }); g += at(lt, a(300.2), 480, 230, chip(0, 0, 'मनचाहा वर', MC.red, 26)) + at(lt, a(300.4), 480, 300, heart(0, 0, 0.8)); }
  return g;
});
// 35 married women pray, mehndi, ghoomar
add(302.25, 312.64, (lt, d, a) => {
  let g = bgPlain('#f7e2b0');
  if (lt < a(308.26)) {
    g += stand(lt, WM(0), 300, FL + 40, 0.52, false, 0);
    g += at(lt, a(302.5), 640, 250, `<g>${diya(0, 0, 2.2, lt)}</g>`) + at(lt, a(305.2), 480, 90, chip(0, 0, 'पति की लंबी उम्र', MC.red, 28)) + glow(640, 200, 100, 0.4);
    g += at(lt, a(302.5), 300, 100, chip(0, 0, 'विवाहित औरतें', MC.maroon, 22));
  } else {
    g += mehndi(280, 330, 1.2, lt - a(308.26));
    const c = lt * 3;
    for (let i = 0; i < 4; i++) { const ang = c + i * Math.PI / 2; g += fig(WM(i), 690 + 110 * Math.cos(ang), FL + 20 + 22 * Math.sin(ang), 0.3 + 0.03 * Math.sin(ang), false, { armF: -100 + sway(lt, 10, 6, i), armB: -100, eyeOpen: blink(lt + i) }); }
    g += at(lt, a(310.4), 690, 90, chip(0, 0, 'घूमर', MC.pink, 30)) + at(lt, a(308.5), 280, 90, chip(0, 0, 'मेहँदी', MC.maroon, 28));
  }
  return g;
});
// 36 morning groups to garden/pond, fetch durva and flowers
add(312.64, 325.59, (lt, d, a) => {
  let g = bgPlain('#e9f0f8', '#8fc27a') + sunFace(800, 90, 40);
  g += `<ellipse cx="700" cy="${FL + 10}" rx="200" ry="40" fill="#2f6fb5" ${S(4)}/>` + `<path d="M520,${FL + 10} q40,-8 70,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>` + lotus(640, FL + 5, 0.6, 1);
  g += tree(90, FL - 10, 0.55) + tree(900, FL - 20, 0.5);
  for (let i = 0; i < 5; i++) { const x = lerp(-60 - i * 80, 360 - i * 60 + 80, ease(prog(lt, 0.2, 6))); g += fig(WM(i), x, FL + 40 + (i % 2) * 10, 0.4, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 6, i), eyeOpen: blink(lt + i) }); }
  g += at(lt, a(313), 480, 70, chip(0, 0, 'रोज़ सुबह · बाग़ या तालाब', MC.green, 22));
  if (lt > a(317.68)) for (let i = 0; i < 4; i++) g += at(lt, a(317.9) + i * 0.5, 520 + i * 70, 180 + (i % 2) * 40, durva(0, 0, 1.1));
  if (lt > a(320.39)) g += at(lt, a(320.5), 840, FL - 20, idolG(0, 0, 0.24));
  return g;
});
// 37 together: sing, pray, laugh
add(325.59, 331.22, (lt, d, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 300, 200, 0.5) + idolG(480, FL - 10, 0.5);
  for (let i = 0; i < 4; i++) g += fig(WM(i), 140 + i * 70, FL + 50 + (i % 2) * 10, 0.4, false, { armF: -60 + sway(lt, 10, 5, i), armB: -6, eyeOpen: blink(lt + i) }) + fig(WM(i + 2), 820 - i * 70, FL + 50 + (i % 2) * 10, 0.4, true, { armF: -60 + sway(lt, 10, 5, i + 1), armB: -6, eyeOpen: blink(lt + i) });
  for (let i = 0; i < 4; i++) { const k = (lt * 0.5 + i * 0.25) % 1; g += `<text x="${330 + i * 100}" y="${190 - k * 60}" font-size="36" fill="${MC.red}" opacity="${1 - k}" font-family="NSB">♪</text>`; }
  g += at(lt, a(329.5), 480, 70, chip(0, 0, 'साथ गाती हैं · साथ हँसती हैं', MC.red, 22));
  return g;
});
// 38 Jaipur procession, Tripolia Gate
add(331.22, 337.71, (lt, d, a) => {
  let g = bgPlain('#f9d9c4', '#d9a06a');
  g += `<path d="M140,${FL - 20} L140,200 Q480,100 820,200 L820,${FL - 20}Z" fill="#f08a7a" ${S(4)}/><path d="M360,${FL - 20} L360,320 Q480,230 600,320 L600,${FL - 20}Z" fill="#7a3a22" ${S(4)}/>` + [0, 1, 2, 3, 4].map((i) => `<circle cx="${250 + i * 115}" cy="170" r="14" fill="${MC.yellow}" ${S(2)}/>`).join('');
  const x = lerp(-150, 1100, ease(prog(lt, 0.3, 6.4)));
  g += palki(x, FL - 5, 1.2, lt) + crowd(lt, 3, x - 330, 70, FL + 50, 0.34, false, WM, true);
  g += at(lt, a(333.7), 480, 80, chip(0, 0, 'जयपुर · त्रिपोलिया गेट', MC.red, 26));
  return g;
});
// 39 Udaipur Pichola, Gangaur Ghat, Mewar Utsav
add(337.71, 346.74, (lt, d, a) => {
  let g = bgWater(lt);
  g += `<rect x="0" y="${FL - 60}" width="${W}" height="30" fill="#e7c98a" ${S(3)}/>` + palace(220, 330, 0.6);
  for (let i = 0; i < 5; i++) g += `<path d="M${60 + i * 40},${FL - 60} l0,30 M${60 + i * 40},${FL - 30} l0,30" stroke="${INK}" stroke-width="3"/>`;
  g += at(lt, a(337.9), 480, 70, chip(0, 0, 'उदयपुर · पिछोला झील', MC.blue, 26));
  g += at(lt, a(339.5), 700, 180, chip(0, 0, 'गणगौर घाट', MC.red, 26));
  g += crowd(lt, 4, 560, 90, FL + 50, 0.36, true, WM);
  if (lt > a(342.85)) g += at(lt, a(342.85), 480, 460, `<g>${badge(-120, 0, '९–११', 'अप्रैल', MC.red, 0.55)}${chip(120, 0, 'मेवाड़ उत्सव', MC.saffron, 26)}</g>`);
  return g;
});
// 40 Nimar jhankis
add(346.74, 351.71, (lt, d, a) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + temple(480, FL - 20, 0.7);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'निमाड़ की झाँकियाँ', MC.green, 26));
  for (let i = 0; i < 3; i++) g += `<g transform="translate(${200 + i * 280},${FL - 10})"><rect x="-80" y="-30" width="160" height="30" fill="${[MC.red, MC.blue, MC.green][i]}" ${S(4)}/>${fig([GAURI, SHIVA, GAURI][i], 0, -26, 0.3 + 0.0, i === 1, idle(lt, i))}</g>`;
  g += petals(lt, 6, 20);
  return g;
});
// 41 prasad only for women
add(351.71, 366.29, (lt, d, a) => {
  let g = bgPlain('#f7e2b0');
  g += at(lt, a(351.8), 480, 70, chip(0, 0, 'एक अनोखी बात', MC.saffron, 28));
  g += `<g transform="translate(480,${FL - 100})">${thali(0, 0, 2.0, '#dfe5ea')}</g>`;
  g += stand(lt, WM(0), 200, FL + 40, 0.5, false, 0) + at(lt, a(356.4), 200, 150, chip(0, 0, 'औरतें', MC.red, 26));
  g += fig(MAN, 760, FL + 40, 0.5, true, { armF: lt > a(358.9) ? -70 + sway(lt, 10, 6) : 8, armB: -6, eyeOpen: blink(lt) }) + at(lt, a(358.91), 760, 150, `<g><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/></g>`);
  if (lt > a(360.41)) g += at(lt, a(360.5), 480, 460, chip(0, 0, 'हर जगह एक जैसा नहीं', MC.maroon, 22));
  return g;
});
// 42 Gauri returns; another farewell begins -> Ayodhya at night
add(366.29, 372.65, (lt, d, a) => {
  let g = dusk(lt);
  const x = lerp(250, 640, ease(prog(lt, 0.3, 4)));
  g += fig(GAURI, x, FL + 40, 0.5, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4), eyeOpen: blink(lt) }) + fig(SHIVA, x + 130, FL + 40, 0.5, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4, 1), eyeOpen: blink(lt) }, { handItem: trident(0, -190, 0.9) });
  g += at(lt, 0.4, 400, 90, chip(0, 0, 'गौरी ससुराल लौटीं', MC.red, 26));
  if (lt > a(368.64)) g += fade(prog(lt, a(368.64), a(370.5)), `<rect width="${W}" height="${H}" fill="#14102e" opacity=".8"/>`) + at(lt, a(369.2), 480, 270, chip(0, 0, 'एक और विदाई की कहानी…', MC.yellow, 28));
  return g;
});
// 43 Ayodhya palace, no child's laughter
add(372.65, 378.08, (lt, d, a) => {
  let g = bgNight(lt, 'nightg') + palace(480, FL - 10, 0.9) + moon(820, 100, 36, 0.4);
  g += seated(DASH, 200, FL - 40, 0.4, false, { armF: 8, armB: -6, headTilt: 12, eyeOpen: 0.3 }, {}, MC.maroon);
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'अयोध्या', MC.saffron, 32));
  g += at(lt, a(374.5), 480, 330, `<g><rect x="-30" y="-10" width="60" height="40" rx="8" fill="${MC.cream}" ${S(3)}/><path d="M-30,-10 Q0,-50 30,-10" fill="none" ${S(3)}/></g>`);
  return g;
});
// 44 yagna fire
add(378.08, 383.15, (lt, d, a) => {
  let g = bgNight(lt, 'nightg') + glow(480, 360, 260, 0.5);
  g += fire(480, FL - 60, 1.8, lt) + `<rect x="380" y="${FL - 70}" width="200" height="30" rx="6" fill="${MC.maroon}" ${S(4)}/>`;
  g += seated(DASH, 250, FL - 40, 0.42, false, { armF: -60, armB: -50, eyeOpen: blink(lt) }, {}, MC.maroon) + seated(VISH, 720, FL - 40, 0.42, true, { armF: -60, armB: -50, eyeOpen: 0.1 }, {}, MC.saffron);
  g += at(lt, 0.5, 480, 80, chip(0, 0, 'यज्ञ', MC.red, 40));
  return g;
});
// 45 something emerged, Ram Navami teaser
add(383.15, 391.03, (lt, d, a) => {
  let g = bgNight(lt, 'nightg') + glow(480, 300, 120 + 160 * ease(prog(lt, 0.2, 3)), 1);
  g += fire(480, FL - 40, 1.6, lt);
  g += at(lt, 0.8, 480, 200, `<g>${sunFace(0, 0, 60)}</g>`);
  g += at(lt, a(386.4), 480, 90, T(0, 0, 'राम नवमी', 70, MC.yellow)) + at(lt, a(389.1), 480, 460, chip(0, 0, 'अगले वीडियो में', MC.saffron, 30)) + petals(lt, 12, 16);
  return g;
});
// 46 comment question
add(391.03, 398.65, (lt, d, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  g += seated(WM(0), 300, FL - 20, 0.42, false, { armF: -60 + sway(lt, 6, 3), armB: -50, eyeOpen: blink(lt) }, {}, MC.saffron) + seated(GIRL(4), 650, FL - 10, 0.34, true, idle(lt, 1), {}, MC.green);
  g += at(lt, 0.3, 480, 110, bubble(0, 0, 'आपके यहाँ कौन सा गणगौर गीत?', 460, 28));
  g += at(lt, a(394.3), 480, 220, chip(0, 0, 'नानी-दादी की कहानी?', MC.red, 26)) + at(lt, a(396.9), 480, 460, chip(0, 0, 'कमेंट में बताइए', MC.green, 28));
  return g;
});
// 47 goodbye: Har Har Mahadev, Jai Maa Gauri
add(398.65, 403.6, (lt, d, a) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 280, 0.7) + petals(lt, 7, 30);
  g += stand(lt, SHIVA, 300, FL + 40, 0.54, false, 0, { handItem: trident(0, -190, 0.9) }) + stand(lt, GAURI, 660, FL + 40, 0.54, true, 1);
  g += at(lt, 0.2, 480, 80, T(0, 0, 'हर हर महादेव', 52, MC.blue)) + at(lt, a(400.6), 480, 160, T(0, 0, 'जय माँ गौरी', 52, MC.red));
  return g;
});

export const SCENES = SC.map(([s, e, C]) => ({ s, e, C }));
