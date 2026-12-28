// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, sunFace, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, horse, chip, pop, xdefs, rnd, blink, sway,
  KRISH, ARJ, YUDH, BHIMA, MUNI, QUEEN, MAN, WOMAN,
  frame, bgCourt, bgForest, bgNight, bgPlain, bgWater, diya, bubble, lying, book,
} from './mb3';

type Fn = (lt: number, d: number) => string;
const mk = (fn: Fn, push = 0.03) => ({ dur }: { t0: number; dur: number }) => {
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
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const ground = (col = '#c9a25e') => `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="${col}"/>`;

// ---- cast ----
const VEER = { female: true, skin: '#e6a974', dhoti: MC.red, uttariya: MC.yellow };
const VEERQ = { ...VEER, crown: 'king' };
const PATI = { skin: '#e2a46e', crown: 'king', dhoti: MC.white, uttariya: MC.blue };
const BRO = [{ ...MAN, uttariya: MC.red }, { ...MAN, skin: '#e0a06a', uttariya: MC.blue }, { ...MAN, skin: '#c98a5a', uttariya: MC.yellow }];
const SAAS = { female: true, skin: '#d9a070', bun: true, bunColor: '#f4f1ea', dhoti: MC.white, uttariya: MC.blue };
const PARV = { female: true, skin: '#eab88a', crown: 'king', dhoti: MC.red, uttariya: MC.green };
const INDR = { female: true, skin: '#f0c28e', crown: 'ram', dhoti: MC.blue, uttariya: MC.pink };
const YAMA = { skin: '#3d4a6a', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: INK };
const KARVA = { female: true, skin: '#d9915a', dhoti: MC.green, uttariya: MC.saffron };
const DRAUP = { ...QUEEN, dhoti: MC.blue, uttariya: MC.red };
const GUEST = [{ ...WOMAN, dhoti: MC.green }, { ...WOMAN, skin: '#eab88a', dhoti: MC.blue }, { ...WOMAN, skin: '#e6a974', dhoti: MC.saffron }, { ...WOMAN, skin: '#c98a5a', dhoti: MC.maroon }];
const hi = (lt: number, k = 0) => ({ eyeOpen: blink(lt + k) });

// ---- props ----
const sieve = (x: number, y: number, s = 1) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><circle r="36" fill="#f6e9c8" ${S(4)}/>`;
  for (let i = -2; i <= 2; i++) { const h = Math.sqrt(36 * 36 - (i * 13) ** 2) - 3; g += `<line x1="${-h}" y1="${i * 13}" x2="${h}" y2="${i * 13}" stroke="${INK}" stroke-width="1.6"/><line x1="${i * 13}" y1="${-h}" x2="${i * 13}" y2="${h}" stroke="${INK}" stroke-width="1.6"/>`; }
  return g + `<circle r="36" fill="none" stroke="${MC.red}" stroke-width="5"/></g>`;
};
const karwa = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-46,-58 C-70,-30 -56,0 -30,0 L30,0 C56,0 70,-30 46,-58 L22,-74 L-22,-74Z" fill="#c4572f" ${S(3)}/><path d="M-22,-74 L22,-74 L18,-92 L-18,-92Z" fill="#a8441f" ${S(3)}/><path d="M44,-52 L76,-72 L82,-62 L52,-34Z" fill="#c4572f" ${S(3)}/><path d="M-54,-42 Q0,-24 54,-42" fill="none" stroke="${MC.yellow}" stroke-width="6"/>${[-30, -10, 10, 30].map((x2) => `<circle cx="${x2}" cy="-18" r="4" fill="${MC.cream}"/>`).join('')}<ellipse cy="-92" rx="18" ry="4" fill="#2f6fb5"/></g>`;
const thali = (x: number, y: number, s = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="86" ry="22" fill="${MC.yellow}" ${S(4)}/><ellipse rx="66" ry="14" fill="none" stroke="${MC.red}" stroke-width="3"/>${[-40, 40].map((a, i) => `<circle cx="${a}" cy="-6" r="9" fill="${[MC.saffron, MC.pink][i]}" ${S(2)}/>`).join('')}<path d="M-14,-8 L14,-8 L8,0 L-8,0Z" fill="${MC.red}" ${S(2)}/><path d="M0,-34 C7,-24 6,-16 0,-11 C-6,-16 -7,-24 0,-34Z" fill="${MC.saffron}" ${S(2)} transform="rotate(${4 * Math.sin(t * 9)} 0 -11)"/></g>`;
const heart = (x: number, y: number, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,30 C-50,-6 -36,-44 -14,-40 C-4,-38 0,-30 0,-26 C0,-30 4,-38 14,-40 C36,-44 50,-6 0,30Z" fill="${col}" ${S(4)}/></g>`;
const crossX = (col = MC.red, w = 9) => `<path d="M-28,-28 L28,28 M28,-28 L-28,28" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
const drop = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,-34 C22,-8 22,18 0,22 C-22,18 -22,-8 0,-34Z" fill="#3b8fd9" ${S(3)}/></g>`;
const house = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="-70" width="120" height="70" fill="${MC.cream}" ${S(4)}/><path d="M-76,-70 L0,-130 L76,-70Z" fill="${MC.red}" ${S(4)}/><rect x="-16" y="-44" width="32" height="44" fill="${MC.saffron}" ${S(3)}/></g>`;
const croc = (x: number, y: number, s: number, flip: boolean, t: number, bite = 0) => {
  const jaw = 14 * (1 - bite) + 4 * Math.sin(t * 6) * (1 - bite);
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><path d="M-170,6 C-130,-4 -90,-20 -50,-24 L-50,10 C-90,14 -130,20 -170,6Z" fill="#3f6b32" ${S(4)}/><ellipse cx="-10" cy="-8" rx="70" ry="28" fill="#4a7a3a" ${S(4)}/><path d="M40,-22 L140,-14 L140,-2 L40,4Z" fill="#4a7a3a" ${S(4)} transform="rotate(${-jaw} 40 -4)"/><path d="M40,2 L136,6 L136,16 L40,22Z" fill="#3f6b32" ${S(4)} transform="rotate(${jaw * 0.5} 40 8)"/>${[60, 80, 100, 120].map((a) => `<path d="M${a},-6 l5,${jaw > 6 ? 9 : 5} l5,-${jaw > 6 ? 9 : 5}Z" fill="#fff"/>`).join('')}<circle cx="22" cy="-26" r="8" fill="#fff" ${S(3)}/><circle cx="24" cy="-26" r="3.5" fill="${INK}"/>${[-50, 10].map((a) => `<path d="M${a},14 l-10,16 l24,0Z" fill="#3f6b32" ${S(3)}/>`).join('')}</g>`;
};
const fan = (x: number, y: number, t: number) => `<g transform="translate(${x},${y}) rotate(${25 * Math.sin(t * 5)})"><rect x="-3" y="0" width="6" height="40" fill="#8a5a2b"/><circle cy="-8" r="26" fill="${MC.yellow}" ${S(3)}/><circle cy="-8" r="14" fill="${MC.red}" ${S(2)}/></g>`;
const laddu = (x: number, y: number, s = 1) => `<circle cx="${x}" cy="${y}" r="${12 * s}" fill="${MC.saffron}" ${S(2.5)}/>`;
const bangles = (x: number, y: number, s = 1) => [MC.red, MC.green, MC.yellow, MC.pink, MC.blue].map((c, i) => `<ellipse cx="${x}" cy="${y - i * 11 * s}" rx="${46 * s}" ry="${13 * s}" fill="none" stroke="${c}" stroke-width="${8 * s}"/>`).join('');
const palm = (x: number, y: number, s = 1, k = 1) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,40 L-44,-20 C-44,-30 -32,-30 -32,-20 L-30,-50 C-30,-62 -18,-62 -18,-50 L-16,-60 C-16,-72 -4,-72 -4,-60 L0,-52 C2,-64 14,-62 14,-52 L16,-20 L44,-6 C54,2 46,14 36,10 L30,24 C26,50 20,60 0,60 L-30,56Z" fill="#e0a06a" ${S(4)}/>`;
  const n = Math.floor(14 * k);
  for (let i = 0; i < n; i++) { const a = i * 0.9; g += `<circle cx="${-24 + (i % 4) * 14}" cy="${-30 + Math.floor(i / 4) * 18}" r="3.4" fill="#7a2a12"/>`; }
  return g + `<path d="M-30,30 Q0,10 24,36" fill="none" stroke="#7a2a12" stroke-width="3" stroke-dasharray="1 7" stroke-linecap="round" opacity="${k}"/></g>`;
};
const pour = (x: number, y: number, h: number) => `<path d="M${x},${y} L${x},${y + h}" stroke="#3b8fd9" stroke-width="6" stroke-linecap="round" stroke-dasharray="10 8"/>`;
const night = (lt: number, ground2 = '#3d2216') => bgNight(lt) + `<rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="${ground2}"/>`;
const lookUp = (lt: number, k = 0) => ({ ...hi(lt, k), headTilt: -14 });

// 1 hungry, no water
const A1 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + sunFace(790, 100, 52 + 2 * Math.sin(lt * 2));
  for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4 + lt * 0.3; g += `<line x1="${790 + 66 * Math.cos(a)}" y1="${100 + 66 * Math.sin(a)}" x2="${790 + 90 * Math.cos(a)}" y2="${100 + 90 * Math.sin(a)}" stroke="${MC.saffron}" stroke-width="6" stroke-linecap="round"/>`; }
  g += fig(VEER, 380, FL + 50, 0.62, false, { armF: 40, armB: -6, headTilt: 14 + sway(lt, 3, 2), eyeOpen: 0.4 });
  g += karwa(620, FL + 40, 1.1);
  g += at(lt, 3.4, 690, 220, `<g>${drop(0, 0, 1.6)}<g transform="translate(0,6) scale(1.3)">${crossX()}</g></g>`);
  return g;
});
// fake-moon scene shared
const fakeMoon = (lt: number, t0: number, wx: number, wPose: any, brothers = true) => {
  let g = night(lt) + moon(180, 90, 36, 0.35);
  g += tree(790, FL + 25, 0.95);
  const on = ease(prog(lt, t0, t0 + 1));
  g += glow(760, 235, 90 * on + 1, 0.9 * on) + fig(BRO[0], 800, 330, 0.22, true, { armF: -100, armB: -80, eyeOpen: 1 });
  g += `<g opacity="${0.4 + 0.6 * on}">${sieve(745, 255, 0.9)}</g>` + fade(on, `<path d="M0,-14 C7,-6 6,0 0,4 C-6,0 -7,-6 0,-14Z" fill="${MC.saffron}" transform="translate(745,258)"/>`);
  g += fig(VEER, wx, FL + 50, 0.52, false, wPose);
  if (brothers) { g += fig(BRO[1], wx + 130, FL + 50, 0.45, false, { armF: lt > t0 + 1 ? -110 : 8, armB: -6, ...hi(lt, 1) }) + fig(BRO[2], wx + 210, FL + 50, 0.45, false, { armF: lt > t0 + 1.4 ? -110 + sway(lt, 6, 5) : 8, armB: -6, ...hi(lt, 2) }); }
  return g;
};
// 2 false moon appears
const A2 = mk((lt) => {
  let g = fakeMoon(lt, 1.6, 250, { armF: lt > 7 ? -80 : 8, armB: -6, ...hi(lt), headTilt: lt > 2.5 ? -8 : 0 });
  if (lt > 6.8) g += karwa(300, FL + 45, 0.7) + pour(300, FL - 25, 20);
  if (lt > 8.2) g += fade(prog(lt, 8.2, 8.8), `<g transform="translate(120,180)">${thali(0, 0, 0.9, lt)}</g>`);
  return g;
});
// 3 bad news
const A3 = mk((lt) => {
  let g = night(lt) + moon(180, 90, 36, 0.35);
  const mx = lerp(1060, 560, ease(prog(lt, 0.4, 2.0)));
  g += fig(VEER, 330, FL + 50, 0.56, false, { armF: lt > 2.4 ? -110 : 8, armB: lt > 2.4 ? -110 : -6, eyeOpen: lt > 2.4 ? 1 : blink(lt), headTilt: lt > 2.4 ? -10 : 0 });
  g += fig(MAN, mx, FL + 50, 0.5, true, { armF: -50, armB: -20, legSwing: walk(lt, lt < 2, 1), eyeOpen: 1 });
  g += at(lt, 2.0, 560, 170, `<circle r="36" fill="${MC.cream}" ${S(4)}/>${T(0, 18, '!', 56, MC.red, 'Hind')}`);
  if (lt > 2.4) g += `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${0.35 * prog(lt, 2.4, 3.2)}"/>`;
  if (lt > 2.5 && lt < 2.8) g += `<rect width="${W}" height="${H}" fill="#fff" opacity=".6"/>`;
  return g;
});
// 4 title
const A4 = mk((lt) => {
  let g = night(lt) + glow(480, 160, 180, 0.7) + moon(480, 160, 80, 0.3);
  g += fig(VEER, 250, FL + 50, 0.58, false, { armF: -100, armB: -90, ...hi(lt) }) + fig(PATI, 710, FL + 50, 0.58, true, { armF: 8, armB: -6, ...hi(lt, 1) });
  g += sieve(335, 195 + 3 * Math.sin(lt * 2), 1.3);
  g += at(lt, 5.8, 480, 392, T(0, 0, 'करवा चौथ', 74, MC.yellow));
  return g;
});
// 5 calendar by moon
const A5 = mk((lt) => {
  let g = night(lt);
  const ph = [0.03, 0.12, 0.22, 0.32, 0.42];
  ph.forEach((p, i) => { const x = 140 + i * 170, y = 230 - 70 * Math.sin(Math.PI * (i / 4)); const on = lt > 0.5 + i * 0.5; if (on) { g += at(lt, 0.5 + i * 0.5, x, y, moon(0, 0, i === 3 ? 56 : 42, p)); } });
  const hl = ease(prog(lt, 5.2, 6.4));
  g += glow(140 + 3 * 170, 230 - 70 * Math.sin(Math.PI * 0.75), 100 * hl + 1, 0.9 * hl);
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'कार्तिक · कृष्ण पक्ष', MC.saffron, 26));
  g += at(lt, 6.0, 650, 372, chip(0, 0, 'चौथ', MC.red, 36));
  return g;
});
// 6 sargi at dawn
const A6 = mk((lt) => {
  let g = bgPlain('#ffd59a', '#c9a25e');
  g += sunFace(480, lerp(FL + 10, 160, ease(prog(lt, 0, 5))), 60);
  g += seated(VEER, 300, FL - 10, 0.5, false, { armF: lt > 2 ? -70 + 12 * Math.sin(lt * 4) : 8, armB: -6, ...hi(lt) }, {}, MC.saffron);
  g += fig(SAAS, 760, FL + 50, 0.5, true, { armF: -40, armB: -6, ...hi(lt, 1) });
  g += thali(540, FL + 20, 1, lt) + `<g transform="translate(540,${FL + 20})">${[-30, 30].map((a) => `<circle cx="${a}" cy="-14" r="7" fill="${MC.green}" ${S(2)}/>`).join('')}</g>`;
  g += at(lt, 4.1, 480, 70, chip(0, 0, 'सरगी', MC.green, 34));
  return g;
});
// 7 whole day no water, then moon
const A7 = mk((lt, d) => {
  const day = prog(lt, 0, 4.2);
  let g = bgPlain('#f8e7bf', '#c9a25e');
  const sx = lerp(120, 840, day), sy = 330 - 220 * Math.sin(Math.PI * day);
  g += sunFace(sx, sy, 44);
  g += fig(VEER, 300, FL + 50, 0.58, false, { armF: 12, armB: -6, headTilt: 6 + sway(lt, 3, 2), ...hi(lt) });
  g += at(lt, 0.4, 600, 270, `<g>${drop(0, 0, 1.4)}<g transform="translate(0,6) scale(1.2)">${crossX()}</g></g>`) + at(lt, 1.4, 740, 330, `<g><circle r="30" fill="${MC.saffron}" ${S(3)}/><g transform="scale(1.2)">${crossX()}</g></g>`);
  const n = prog(lt, 3.6, 5.2);
  if (n > 0) g += `<g opacity="${n}">${night(lt)}${moon(660, lerp(300, 130, ease(n)), 50, 0.3)}${fig(VEER, 300, FL + 50, 0.58, false, { armF: -100, armB: -6, ...hi(lt) })}${sieve(370, 170, 1.2)}</g>`;
  return g;
});
// 8 prayer for husband
const A8 = mk((lt) => {
  let g = night(lt) + moon(480, 100, 44, 0.3);
  g += fig(VEER, 370, FL + 50, 0.58, false, { armF: -100, armB: -100, headTilt: -6, ...hi(lt) }) + fig(PATI, 590, FL + 50, 0.58, true, { armF: 8, armB: -6, ...hi(lt, 1) });
  g += diya(480, FL + 50, 1.1, lt) + glow(480, 250, 150, 0.4);
  g += at(lt, 1.0, 480, 190, heart(0, 0, 1.2 + 0.1 * Math.sin(lt * 4)));
  if (lt > 3.2) g += at(lt, 3.2, 240, 190, lotus(0, 0, 0.7)) + at(lt, 3.5, 720, 190, lotus(0, 0, 0.7)) + petals(lt, 9, 16);
  return g;
});
// 9 karwa and chauth
const A9 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += at(lt, 0.3, 300, FL + 30, karwa(0, 0, 2.3));
  if (lt > 1.6) g += pour(300, 70, 190 * Math.min(1, (lt - 1.6) / 0.6)) + (lt > 2.2 ? `<ellipse cx="300" cy="${FL - 190}" rx="${30 + 8 * Math.sin(lt * 8)}" ry="7" fill="none" stroke="#3b8fd9" stroke-width="3"/>` : '');
  g += at(lt, 0.6, 300, 90, chip(0, 0, 'करवा = मिट्टी का लोटा', MC.red, 24));
  if (lt > 5.0) g += at(lt, 5.0, 700, 220, moon(0, 0, 70, 0.32)) + [0, 1, 2, 3].map((i) => at(lt, 5.4 + i * 0.4, 600 + i * 66, 340, `<circle r="20" fill="${MC.saffron}" ${S(3)}/>${T(0, 10, ['१', '२', '३', '४'][i], 26, INK, 'Hind')}`)).join('') + at(lt, 5.2, 700, 90, chip(0, 0, 'चौथ = चौथी तिथि', MC.blue, 24));
  return g;
});
// 10 katha listened at home
const A10 = mk((lt) => {
  let g = bgPlain('#f4d58c', '#c9a25e') + diya(480, FL + 30, 1.2, lt) + glow(480, 300, 130, 0.35);
  g += seated(SAAS, 200, FL - 10, 0.5, false, { armF: -60 + 14 * Math.sin(lt * 3), armB: -20, ...hi(lt) }, {}, MC.red) + book(130, FL - 70, 0.35, 0.3);
  GUEST.slice(0, 3).forEach((o, i) => { g += seated(o, 640 + i * 110, FL - 10, 0.42, true, { armF: -50, armB: -40, headTilt: 6 + 4 * Math.sin(lt * 2 + i), ...hi(lt, i) }, {}, MC.saffron); });
  g += fig(MAN, 500, FL + 60, 0.3, true, { armF: 8, armB: -6, ...hi(lt, 3) });
  g += at(lt, 3.2, 480, 80, chip(0, 0, 'लोक कथा', MC.maroon, 34));
  return g;
});
// 11 Veeravati and seven brothers
const A11 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(VEERQ, 250, FL + 40, 0.56, false, { armF: 8 + sway(lt, 6, 3), armB: -6, ...hi(lt) });
  g += at(lt, 1.3, 440, 200, chip(0, 0, 'वीरवती', MC.red, 28));
  for (let i = 0; i < 7; i++) { const o = BRO[i % 3]; g += fade(prog(lt, 5.8 + i * 0.3, 6.2 + i * 0.3), fig(o, 470 + i * 62, FL + 52 - (i % 2) * 6, 0.3, true, { armF: 8, armB: -6, ...hi(lt, i) })); }
  g += at(lt, 6.0, 640, 150, chip(0, 0, 'सात भाई', MC.blue, 28));
  g += at(lt, 8.6, 250, 300, heart(0, 0, 0.9 + 0.08 * Math.sin(lt * 4)));
  return g;
});
// 12 wedding then maika
const A12 = mk((lt) => {
  let g = '';
  if (lt < 1.9) {
    g = bgPlain('#f8e7bf', MC.saffron) + fire(480, FL + 10, 0.9, lt) + fig(VEER, 330, FL + 45, 0.55, false, { armF: -20, armB: -6, ...hi(lt) }) + fig(PATI, 630, FL + 45, 0.55, true, { armF: 8, armB: -6, ...hi(lt, 1) });
    g += `<g transform="translate(480,250)">${garland(0, 0, 90, 40)}</g>`;
  } else {
    const k = prog(lt, 1.9, 2.2);
    g = bgPlain('#f8e7bf', '#c9a25e') + palace(710, FL - 10, 0.7);
    g += fig(VEER, lerp(-60, 300, ease(prog(lt, 1.9, 4.6))), FL + 55, 0.55, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4.6), ...hi(lt) });
    g += fig(BRO[1], 520, FL + 55, 0.42, true, { armF: lt > 4.2 ? -110 : 8, armB: -6, ...hi(lt, 1) });
    g += `<rect width="${W}" height="${H}" fill="#f8e7bf" opacity="${1 - k}"/>`;
    g += at(lt, 3.6, 480, 80, chip(0, 0, 'पहली करवा चौथ', MC.red, 28));
  }
  return g;
});
// 13 fast through the day, evening hunger
const A13 = mk((lt) => {
  const ev = prog(lt, 2.0, 6.0);
  let g = bgPlain('#f8e7bf', '#c9a25e') + sunFace(lerp(480, 880, ev), lerp(110, 360, ev), 46);
  g += `<rect width="${W}" height="${H}" fill="${MC.saffron}" opacity="${0.35 * ev}"/>`;
  g += seated(VEER, 300, FL - 10, 0.55, false, { armF: 40, armB: -6, headTilt: lerp(0, 16, ev) + sway(lt, 2, 2), eyeOpen: lerp(1, 0.4, ev) }, {}, MC.saffron);
  g += at(lt, 0.6, 620, 260, `<g>${drop(0, 0, 1.4)}<g transform="translate(0,6) scale(1.2)">${crossX()}</g></g>`);
  [BRO[0], BRO[1], BRO[2]].forEach((o, i) => { g += fade(prog(lt, 5.4 + i * 0.3, 5.9 + i * 0.3), fig(o, 640 + i * 90, FL + 55, 0.4, true, { armF: -60, armB: -6, headTilt: 10, ...hi(lt, i) })); });
  g += at(lt, 7.0, 640, 150, `<g>${heart(0, 0, 1.0, MC.pink)}</g>`);
  return g;
});
// 14 brothers plan, one climbs tree
const A14 = mk((lt) => {
  let g = night(lt) + tree(780, FL + 25, 0.95);
  const y = lerp(FL + 50, 330, ease(prog(lt, 4.4, 6.0)));
  g += fig(BRO[0], 780, y, 0.3, false, { armF: lt > 6 ? -100 : -30, armB: -30, legSwing: walk(lt, lt > 4.4 && lt < 6, 1), ...hi(lt) });
  if (lt > 6.4) { const on = ease(prog(lt, 6.4, 7.2)); g += glow(745, 255, 90 * on + 1, 0.8 * on) + sieve(745, 255, 0.9) + `<path d="M0,-14 C7,-6 6,0 0,4 C-6,0 -7,-6 0,-14Z" fill="${MC.saffron}" transform="translate(745,258)"/>`; }
  g += fig(BRO[1], 250, FL + 55, 0.46, false, { armF: 8, armB: -6, ...hi(lt) }) + fig(BRO[2], 400, FL + 55, 0.46, true, { armF: lt > 2 ? -90 + sway(lt, 6, 5) : 8, armB: -6, ...hi(lt, 1) });
  if (lt > 1.0) g += at(lt, 1.0, 330, 130, `<g><ellipse rx="86" ry="52" fill="${MC.cream}" ${S(4)}/><circle cx="-30" cy="62" r="9" fill="${MC.cream}" ${S(3)}/><circle cx="-48" cy="84" r="5" fill="${MC.cream}" ${S(3)}/>${moon(0, 0, 32, 0.2)}</g>`);
  return g;
});
// 15 looks like the moon
const A15 = mk((lt) => {
  let g = fakeMoon(lt, 0.2, 230, { armF: lt > 4 ? -80 : 8, armB: -6, ...(lt > 2.2 ? lookUp(lt) : hi(lt)) });
  if (lt > 6.0) g += at(lt, 6.0, 330, 140, bubble(0, 0, 'अर्घ्य दे!', 230, 30));
  return g;
});
// 16 arghya, first bite, sneeze
const A16 = mk((lt) => {
  const sn = lt > 3.9 && lt < 5.2;
  let g = night(lt) + moon(700, 110, 30, 0.4) + glow(700, 110, 60, 0.4);
  g += fig(VEER, 400 + (sn ? 3 * Math.sin(lt * 50) : 0), FL + 50, 0.62, false, { armF: lt < 1.8 ? -70 : -85 + 8 * Math.sin(lt * 3), armB: -6, headTilt: sn ? 18 : 0, ...hi(lt) });
  if (lt < 1.9) g += karwa(560, FL + 40, 0.9) + pour(500, 270, 100);
  g += thali(610, FL + 40, 1, lt);
  if (lt > 2.9) g += at(lt, 2.9, 560, 150, `<circle r="12" fill="${MC.saffron}" ${S(3)}/>`);
  if (sn) for (let i = 0; i < 5; i++) g += `<line x1="${520 + i * 6}" y1="${180 + i * 12}" x2="${570 + i * 18}" y2="${170 + i * 20}" stroke="${MC.cream}" stroke-width="5" stroke-linecap="round"/>`;
  return g;
});
// 17 hair, third morsel, bad news
const A17 = mk((lt) => {
  let g = night(lt);
  const fell = ease(prog(lt, 6.2, 7.0));
  g += fig(VEER, 350, FL + 50, 0.62, false, { armF: lt > 2.3 && lt < 6.2 ? -85 : 8, armB: -6, headTilt: fell * 14, eyeOpen: fell > 0.3 ? 1 : blink(lt) });
  g += `<g transform="translate(${560 + fell * 40},${FL + 40 + fell * 10}) rotate(${fell * 30})">${thali(0, 0, 1, lt)}</g>`;
  g += at(lt, 0.5, 700, 170, `<circle r="64" fill="${MC.cream}" ${S(4)}/><path d="M-36,10 C-20,-34 -4,30 10,-20 C20,-34 30,0 36,-8" fill="none" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>`);
  if (lt < 2.2) g += '';
  g += at(lt, 2.4, 700, 300, laddu(0, 0, 1.6));
  const mx = lerp(1060, 700, ease(prog(lt, 4.4, 6.0)));
  if (lt > 4.4) g += fig(MAN, mx, FL + 50, 0.5, true, { armF: -50, armB: -20, legSwing: walk(lt, lt < 6, 1), eyeOpen: 1 });
  if (lt > 6.2) g += `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${0.4 * prog(lt, 6.2, 7.5)}"/>` + at(lt, 6.6, 480, 80, chip(0, 0, 'पति नहीं रहे', MC.maroon, 30));
  return g;
});
// 18 runs crying; Parvati appears
const A18 = mk((lt) => {
  let g = bgForest(lt);
  const x = lt < 3.4 ? lerp(-80, 360, ease(prog(lt, 0, 3.4))) : 360 + 0 * lt;
  g += fig(VEER, x, FL + 50, 0.52, false, { armF: lt < 3.4 ? -40 : -100, armB: -6, legSwing: walk(lt, lt < 3.4), headTilt: 10, eyeOpen: 0.5 });
  for (let i = 0; i < 4; i++) g += drop(x + 70 + ((lt * 60 + i * 30) % 90) * 0.2, FL - 190 + ((lt * 90 + i * 40) % 100), 0.3);
  const p = ease(prog(lt, 3.4, 4.8));
  if (p > 0) g += glow(720, 250, 150 * p, 0.8 * p) + fade(p, fig(PARV, 720, FL + 50, 0.6, true, { armF: -70, armB: -6, ...hi(lt) }));
  return g;
});
// 19 Parvati guides
const A19 = mk((lt) => {
  let g = bgForest(lt) + glow(680, 240, 190, 0.5);
  g += fig(PARV, 680, FL + 50, 0.62, true, { armF: -85 + sway(lt, 10, 3), armB: -6, ...hi(lt) });
  g += fig(VEER, 330, FL + 50, 0.52, false, { armF: -100, armB: -100, headTilt: 14, eyeOpen: 0.6 });
  g += at(lt, 0.4, 330, 110, chip(0, 0, 'देवी पार्वती', MC.red, 28));
  if (lt > 6.0) g += at(lt, 6.0, 480, 130, `<g>${moon(-70, 0, 38, 0.3)}${karwa(70, 36, 0.8)}<path d="M-20,-4 L10,-4" stroke="${MC.red}" stroke-width="5"/></g>`);
  return g;
});
// 20 tends husband for a year
const A20 = mk((lt) => {
  let g = bgCourt(lt) + couchPati(lt);
  g += seated(VEER, 640, FL - 30, 0.5, true, { armF: -50, armB: -6, headTilt: 8, ...hi(lt) }, {}, MC.saffron) + fan(560, FL - 200, lt);
  const r = lt * 40;
  if (lt > 5.0) g += at(lt, 5.0, 800, 130, `<g><circle r="56" fill="${MC.cream}" ${S(4)}/><g transform="rotate(${r})">${sunFace(0, -30, 16)}<g transform="translate(0,30)">${moon(0, 0, 14, 0.3)}</g></g></g>`) + at(lt, 5.4, 800, 215, chip(0, 0, 'पूरा साल', MC.blue, 22));
  return g;
});
function couchPati(lt: number) {
  let g = `<g transform="translate(430,${FL - 10}) scale(0.9)"><rect x="-200" y="-40" width="400" height="60" rx="16" fill="${MC.red}" ${S(4)}/><rect x="-200" y="-40" width="400" height="16" fill="url(#tri)"/><rect x="-190" y="20" width="14" height="50" fill="${INK}"/><rect x="176" y="20" width="14" height="50" fill="${INK}"/></g>`;
  g += lying(PATI, 280, FL - 70, 0.36);
  return g;
}
// 21 next year fast and revival
const A21 = mk((lt) => {
  let g = night(lt) + moon(480, 90, 44, 0.3);
  const up = ease(prog(lt, 7.0, 8.4));
  g += fig(VEER, 90, FL + 50, 0.58, false, { armF: -100, armB: -100, eyeOpen: lt > 5 ? 1 : 0.2, headTilt: -6 });
  g += karwa(200, FL + 45, 0.75);
  if (lt < 7.4) g += `<g opacity="${1 - up}">${couchPati(lt)}</g>`;
  if (lt > 7.0) g += glow(620, 240, 140 * up, 0.8 * up) + fade(up, fig(PATI, 680, FL + 50, 0.58, true, { armF: -30, armB: -6, ...hi(lt) })) + petals(lt, 14, 24);
  g += at(lt, 3.0, 780, 90, `<g>${sieve(-60, 0, 0.8)}${T(60, 12, '१ साल', 34, MC.yellow)}</g>`);
  return g;
});
// 22 versions of the tale
const A22 = mk((lt) => {
  let g = bgPlain('#f4d58c', '#c9a25e');
  const card = (x: number, c: string) => `<rect x="${x}" y="110" width="420" height="300" rx="22" fill="${MC.cream}" ${S(4)}/><rect x="${x + 14}" y="124" width="392" height="272" rx="14" fill="none" stroke="${c}" stroke-width="3" stroke-dasharray="3 8"/>`;
  g += at(lt, 0.2, 480, 60, chip(0, 0, 'कथा के दो रूप', MC.red, 28));
  if (lt < 7.2) {
    if (lt > 2.2) g += fade(prog(lt, 2.2, 2.8), card(40, MC.red) + fig(VEER, 120, 400, 0.4, false, { armF: 8, armB: -6, ...hi(lt) }) + [0, 1, 2, 3, 4, 5, 6].map((i) => fig(BRO[i % 3], 200 + i * 33, 400 - (i % 2) * 6, 0.22, true, { armF: 8, armB: -6 })).join(''));
    if (lt > 5.0) g += fade(prog(lt, 5.0, 5.6), card(500, MC.blue) + fig(VEERQ, 600, 400, 0.4, false, { armF: 8, armB: -6, ...hi(lt, 1) }) + fig(PATI, 790, 400, 0.4, true, { armF: 8, armB: -6, ...hi(lt, 2) }));
  } else {
    g += card(40, MC.red) + card(500, MC.blue);
    g += fig(VEER, 100, 400, 0.4, false, { armF: 8, armB: -6, ...hi(lt) }) + fig(PARV, 280, 400, 0.44, true, { armF: -80, armB: -6, ...hi(lt, 1) }) + at(lt, 7.5, 250, 150, chip(0, 0, 'पार्वती', MC.red, 22));
    g += fig(VEER, 560, 400, 0.4, false, { armF: 8, armB: -6, ...hi(lt, 2) }) + fig(INDR, 740, 400, 0.44, true, { armF: -80, armB: -6, ...hi(lt, 3) }) + at(lt, 8.4, 720, 150, chip(0, 0, 'इंद्राणी', MC.blue, 22));
    if (lt > 11) g += at(lt, 11.0, 480, 470, chip(0, 0, 'सावित्री-सत्यवान', MC.green, 22));
  }
  return g;
});
// 23 own tradition, same feeling
const A23 = mk((lt) => {
  let g = '';
  if (lt < 4.5) {
    g = bgForest(lt) + tree(780, FL + 20, 0.7) + fig(WOMAN, 330, FL + 50, 0.52, false, { armF: -90 + sway(lt, 6, 3), armB: -6, ...hi(lt) }) + fig(MAN, 480, FL + 55, 0.46, true, { armF: 8, armB: -6, headTilt: -8, eyeOpen: 0.3 });
    g += fade(prog(lt, 1.5, 2.5), fig(YAMA_S, 640, FL + 50, 0.5, true, { armF: 8, armB: -6, ...hi(lt) })) + at(lt, 0.3, 400, 90, chip(0, 0, 'सावित्री-सत्यवान', MC.green, 24));
  } else if (lt < 8.0) {
    g = bgPlain('#f8e7bf', '#c9a25e') + house(480, FL + 20, 2.1) + diya(480, FL + 45, 1, lt) + glow(480, 250, 120, 0.4);
    g += fig(SAAS, 250, FL + 50, 0.46, false, { armF: 8, armB: -6, ...hi(lt) }) + fig(MAN, 710, FL + 50, 0.46, true, { armF: 8, armB: -6, ...hi(lt, 1) });
    g += at(lt, 4.8, 480, 70, chip(0, 0, 'अपने घर की परंपरा', MC.red, 26));
  } else {
    g = bgPlain('#ffd59a', MC.saffron) + glow(480, 220, 240, 0.7);
    g += at(lt, 8.3, 480, 220, heart(0, 0, 3.0 + 0.2 * Math.sin(lt * 4)));
    g += fig(VEER, 280, FL + 55, 0.5, false, { armF: 8, armB: -6, ...hi(lt) }) + fig(PATI, 680, FL + 55, 0.5, true, { armF: 8, armB: -6, ...hi(lt, 1) });
    g += at(lt, 9.5, 480, 420, chip(0, 0, 'सच्चा प्रेम · भरोसा', MC.red, 28)) + petals(lt, 17, 14);
  }
  return g;
});
const YAMA_S = { ...YAMA, beard: false };
// 24 Karva's husband and the crocodile
const A24 = mk((lt) => {
  let g = bgWater(lt) + `<path d="M0,380 L330,380 Q380,420 330,${H} L0,${H}Z" fill="#c9a25e" ${S(4)}/>`;
  const bite = prog(lt, 7.9, 8.3);
  const cx = lerp(980, 640, ease(prog(lt, 4.8, 7.9)));
  g += fig(KARVA, 200, 450, 0.55, false, { armF: lt > 8 ? -110 : 8, armB: lt > 8 ? -110 : -6, ...hi(lt) });
  const hy = 398 + (lt > 8 ? 4 * Math.sin(lt * 20) : 0);
  g += fig(PATI, lerp(380, 560, ease(prog(lt, 5.4, 6.8))), hy, 0.45, true, { armF: lt > 8 ? -110 : 8, armB: 8, legSwing: walk(lt, lt > 5.4 && lt < 6.8, 1), eyeOpen: 1 });
  g += `<rect x="330" y="${hy - 70}" width="${W}" height="${H}" fill="#2f6fb5" opacity=".55"/>`;
  for (let i = 0; i < 5; i++) g += `<path d="M${380 + ((i * 130 + lt * 24) % 560)},${hy - 62} q20,-8 40,0 t40,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`;
  if (lt > 4.8) g += croc(cx, hy - 10, 0.7, true, lt, bite);
  g += at(lt, 0.4, 200, 140, chip(0, 0, 'करवा', MC.green, 30));
  if (lt > 8.4) g += at(lt, 8.4, 440, 200, `<circle r="34" fill="${MC.cream}" ${S(4)}/>${T(0, 18, '!', 54, MC.red, 'Hind')}`);
  return g;
});
// 25 bound with thread, to Yamraj
const A25 = mk((lt) => {
  const walkk = ease(prog(lt, 3.2, 6.0));
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += `<rect width="${W}" height="${H}" fill="url(#nightg)" opacity="${0.8 * walkk}"/>` + (walkk > 0.2 ? cloud(200, 90, 1.2, '#cdb8e0') + cloud(700, 130, 1.4, '#cdb8e0') : '');
  const kx = lerp(260, 640, walkk);
  g += fig(KARVA, kx, FL + 50, 0.58, false, { armF: -30, armB: -6, legSwing: walk(lt, lt > 3.2 && lt < 6), ...hi(lt) });
  const cxx = kx + 230, cwr = Math.min(1, lt / 1.8);
  g += croc(cxx, FL + 40, 0.8, false, lt, 1);
  g += `<path d="M${kx + 70},${FL - 120} Q${kx + 120},${FL - 60} ${cxx - 30},${FL + 10}" fill="none" stroke="${MC.red}" stroke-width="6" stroke-linecap="round"/>`;
  for (let i = 0; i < 4; i++) g += `<ellipse cx="${cxx - 50 + i * 36}" cy="${FL + 28}" rx="6" ry="34" fill="none" stroke="${MC.red}" stroke-width="5" opacity="${cwr}"/>`;
  g += glow(cxx, FL + 20, 60 * cwr, 0.4 * cwr);
  g += at(lt, 0.6, 420, 90, chip(0, 0, 'कच्चा सूत', MC.saffron, 26));
  return g;
});
// 26 Yamraj court
const A26 = mk((lt) => {
  let g = bgCourt(lt) + `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".3"/>`;
  const bow = lt > 7.4 ? Math.sin(Math.PI * clamp((lt - 7.4) / 2.2)) * 22 : 0;
  g += seated(YAMA, 700, FL - 40, 0.58, true, { armF: lt > 5.4 && lt < 7.4 ? -50 + sway(lt, 12, 5) : 8, armB: -6, headTilt: bow, ...hi(lt) }, {}, MC.maroon);
  g += fig(KARVA, 280, FL + 45, 0.55, false, { armF: lt < 4 ? -100 : -40 + sway(lt, 6, 3), armB: lt < 4 ? -100 : -6, ...hi(lt, 1) });
  g += croc(130, FL + 55, 0.3, false, lt, 1);
  g += at(lt, 0.3, 870, 120, chip(0, 0, 'यमराज', MC.maroon, 28));
  if (lt > 3.7) { const l = 140 + 220 * ease(prog(lt, 3.9, 5.6)); g += at(lt, 3.7, 500, 150, `<rect x="0" y="-8" width="${l}" height="16" rx="8" fill="${MC.yellow}" ${S(3)} transform="translate(${-l / 2},0)"/>`); }
  if (lt > 8.2) g += glow(300, 200, 90, 0.7) + petals(lt, 21, 14);
  return g;
});
// 27 karwa pot gives the name
const A27 = mk((lt) => {
  let g = night(lt) + glow(560, 270, 200 + 10 * Math.sin(lt * 3), 0.8);
  g += karwa(560, FL + 20, 2.2);
  g += fig(KARVA, 260, FL + 50, 0.58, false, { armF: -50, armB: -6, ...hi(lt) });
  for (let i = 0; i < 6; i++) { const a = lt * 1.2 + i * 1.05; g += `<path d="M${560 + 190 * Math.cos(a)},${250 + 110 * Math.sin(a)} l4,-12 l4,12 l-12,-6 l16,0Z" fill="${MC.yellow}" ${S(1.5)}/>`; }
  g += at(lt, 1.6, 560, 70, chip(0, 0, 'करवा → करवा चौथ', MC.red, 28));
  return g;
});
// 28 Draupadi and Pandavas on the mountain
const A28 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#a9a07a') + `<path d="M560,${FL - 30} L780,150 L980,${FL - 30}Z" fill="#8a7a6a" ${S(5)}/><path d="M730,200 L780,150 L830,200 L800,190 L780,205 L760,190Z" fill="#fff" ${S(3)}/>`;
  g += cloud(200, 90, 1.4, '#7a7a98') + cloud(520, 140, 1.1, '#7a7a98');
  g += seated(ARJ, 800, 270, 0.26, false, { armF: -100, armB: -100, eyeOpen: 0.1 }, {}, MC.saffron) + glow(800, 120, 40, 0.6);
  g += at(lt, 0.4, 780, 60, chip(0, 0, 'अर्जुन की तपस्या', MC.red, 22));
  g += fig(YUDH, 90, FL + 50, 0.46, false, { armF: 8, armB: -6, headTilt: 10, ...hi(lt) }) + fig(BHIMA, 190, FL + 50, 0.46, false, { armF: 8, armB: -6, headTilt: 10, ...hi(lt, 1) });
  g += fig(DRAUP, 480, FL + 50, 0.54, true, { armF: lt > 7.9 ? -100 : 8, armB: lt > 7.9 ? -100 : -6, ...hi(lt, 2) });
  if (lt > 7.9) g += glow(330, 230, 140 * prog(lt, 7.9, 8.8), 0.8) + fade(prog(lt, 7.9, 8.6), fig(KRISH, 330, FL + 50, 0.56, false, { armF: -60, armB: -6, ...hi(lt, 3) }));
  return g;
});
// 29 Krishna tells the vrat
const A29 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(280, 250, 200, 0.5);
  g += fig(KRISH, 280, FL + 50, 0.58, false, { armF: -85 + sway(lt, 8, 3), armB: -6, ...hi(lt) }) + fig(DRAUP, 600, FL + 50, 0.52, true, { armF: -100, armB: -100, ...hi(lt, 1) });
  g += at(lt, 1.0, 480, 130, karwa(0, 30, 0.9)) + at(lt, 1.5, 420, 150, moon(0, 0, 30, 0.3)) + at(lt, 2.0, 560, 140, sieve(0, 0, 0.9));
  if (lt > 4.1) g += fade(prog(lt, 4.1, 4.6), `<rect x="680" y="170" width="${200}" height="170" rx="16" fill="${MC.cream}" ${S(4)}/>`) + at(lt, 4.2, 780, 255, book(0, 0, 0.9, 0.2)) + at(lt, 4.8, 780, 255, `<g transform="scale(1.7)">${crossX(MC.red, 7)}</g>`);
  g += at(lt, 6.0, 780, 380, chip(0, 0, 'बाद की परंपरा', MC.saffron, 24));
  return g;
});
// 30 Punjab sargi thali
const A30 = mk((lt) => {
  let g = bgPlain('#ffe0a8', '#c9a25e') + at(lt, 2.6, 480, 70, chip(0, 0, 'पंजाब · सरगी की थाली', MC.green, 28));
  g += fig(SAAS, 280, FL + 50, 0.56, false, { armF: -40, armB: -6, ...hi(lt) }) + fig(VEER, 690, FL + 50, 0.56, true, { armF: -40, armB: -6, ...hi(lt, 1) });
  const k = ease(prog(lt, 1.2, 3.6));
  g += thali(lerp(350, 610, k), FL - 100 - 40 * Math.sin(Math.PI * k), 1.0, lt);
  g += petals(lt, 5, 10);
  return g;
});
// 31 group listens to katha
const A31 = mk((lt) => {
  let g = bgPlain('#f4d58c', '#c9a25e') + diya(480, FL + 30, 1.2, lt) + glow(480, 300, 120, 0.3);
  const xs = [140, 270, 690, 820];
  xs.forEach((x, i) => { g += seated(GUEST[i], x, FL - 10, 0.42, x > 480, { armF: -50, armB: -40, headTilt: 6 + 4 * Math.sin(lt * 2 + i), ...hi(lt, i) }, {}, [MC.red, MC.saffron][i % 2]); });
  g += seated(SAAS, 480, FL - 60, 0.4, false, { armF: -60 + 12 * Math.sin(lt * 3), armB: -20, ...hi(lt) }, {}, MC.red) + book(540, FL - 110, 0.3, 0.2);
  g += at(lt, 0.5, 480, 70, chip(0, 0, 'राजस्थान · उत्तर प्रदेश', MC.blue, 24));
  return g;
});
// 32 thali swapping
const A32 = mk((lt) => {
  let g = bgPlain('#ffe0a8', '#c9a25e');
  g += fig(GUEST[0], 220, FL + 50, 0.54, false, { armF: -40, armB: -6, ...hi(lt) }) + fig(GUEST[1], 740, FL + 50, 0.54, true, { armF: -40, armB: -6, ...hi(lt, 1) });
  const a = lt * 2.4;
  g += thali(480 + 150 * Math.cos(a), 270 + 40 * Math.sin(a), 0.8, lt) + thali(480 - 150 * Math.cos(a), 270 - 40 * Math.sin(a), 0.8, lt + 1);
  if (lt > 3.0) { const k = ease(prog(lt, 3.0, 4.6)); g += karwa(lerp(380, 580, k), 380 - 40 * Math.sin(Math.PI * k), 0.7) + karwa(lerp(580, 380, k), 380 + 0 * k, 0.7); }
  g += petals(lt, 7, 14);
  return g;
});
// 33 sieve: moon then husband
const A33 = mk((lt) => {
  let g = night(lt);
  const k = ease(prog(lt, 3.0, 3.8));
  g += moon(520, 100, 40, 0.3);
  g += fig(VEER, 330, FL + 50, 0.6, false, { armF: lt < 3.2 ? -105 : -60, armB: -6, headTilt: lt < 3.2 ? -16 : 0, ...hi(lt) });
  g += sieve(lerp(420, 440, k), lerp(150, 215, k), 1.5);
  g += fade(prog(lt, 3.2, 3.8), fig(PATI, 640, FL + 50, 0.6, true, { armF: 8, armB: -6, ...hi(lt, 1) }));
  g += at(lt, 3.6, 540, 170, heart(0, 0, 0.8));
  return g;
});
// 34 husband gives water; husbands fast too
const A34 = mk((lt) => {
  let g = '';
  if (lt < 4.6) {
    const k = ease(prog(lt, 1.2, 3.4));
    g = night(lt) + moon(480, 90, 38, 0.3) + fig(VEER, 360, FL + 50, 0.6, false, { armF: -50, armB: -6, headTilt: 4, ...hi(lt) }) + fig(PATI, 620, FL + 50, 0.6, true, { armF: -70, armB: -6, ...hi(lt, 1) });
    g += `<g transform="translate(${lerp(560, 440, k)},${lerp(260, 240, k)})"><path d="M-16,-26 L16,-26 L11,18 L-11,18Z" fill="#cfe8f7" ${S(3)}/><path d="M-13,-8 L13,-8 L11,16 L-11,16Z" fill="#3b8fd9"/></g>` + at(lt, 3.4, 400, 210, heart(0, 0, 0.6));
  } else {
    g = bgPlain('#f7e2b0') + fig(VEER, 280, FL + 50, 0.58, false, { armF: 8, armB: -6, ...hi(lt) }) + fig(PATI, 680, FL + 50, 0.58, true, { armF: 8, armB: -6, ...hi(lt, 1) });
    g += at(lt, 4.9, 280, 180, karwa(0, 0, 1.2)) + at(lt, 5.2, 680, 180, karwa(0, 0, 1.2)) + at(lt, 5.5, 480, 180, heart(0, 0, 1.3 + 0.1 * Math.sin(lt * 4))) + at(lt, 6.0, 480, 80, chip(0, 0, 'अब पति भी व्रत रखते हैं', MC.green, 24));
  }
  return g;
});
// 35 bayna
const A35 = mk((lt) => {
  let g = bgPlain('#ffe0a8', '#c9a25e');
  const k = ease(prog(lt, 0.2, 4.2));
  g += fig(VEER, lerp(140, 400, k), FL + 50, 0.56, false, { armF: -50, armB: -6, legSwing: walk(lt, lt < 4.2), ...hi(lt) });
  g += fig(SAAS, 700, FL + 50, 0.56, true, { armF: lt > 9.5 ? -100 + sway(lt, 6, 4) : 8, armB: -6, ...hi(lt, 1) });
  const tx = lerp(140, 400, k) + 100, ty = FL - 150;
  g += thali(tx, ty, 0.95, lt);
  if (lt > 3.8) g += at(lt, 3.8, tx - 36, ty - 26, laddu(0, 0, 1.3)) + at(lt, 4.6, tx + 6, ty - 28, `<circle r="14" fill="${MC.red}" ${S(2.5)}/>`) + at(lt, 5.4, tx + 40, ty - 24, `<rect x="-16" y="-10" width="32" height="20" fill="${MC.blue}" ${S(2.5)}/>`);
  if (lt > 9.7) g += glow(700, FL - 230, 80, 0.8) + petals(lt, 11, 18);
  g += at(lt, 4.2, 480, 70, chip(0, 0, 'बायना', MC.red, 34));
  return g;
});
// 36 clay idols
const A36 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + `<rect x="260" y="${FL - 60}" width="440" height="22" fill="#8a5a2b" ${S(4)}/><rect x="290" y="${FL - 38}" width="16" height="90" fill="#8a5a2b"/><rect x="654" y="${FL - 38}" width="16" height="90" fill="#8a5a2b"/>`;
  const clay = { female: true, skin: '#c4572f', crown: 'king', dhoti: '#a8441f', uttariya: '#d98a52' };
  g += fig(clay, 400, FL - 60, 0.3, false, { armF: -20, armB: -6, eyeOpen: 1 }) + fig({ ...clay, skin: '#cf6a3c' }, 560, FL - 60, 0.3, true, { armF: -20, armB: -6, eyeOpen: 1 });
  g += at(lt, 0.8, 400, 120, chip(0, 0, 'करवा माता', MC.red, 22)) + at(lt, 1.6, 560, 175, chip(0, 0, 'गौरी माँ', MC.blue, 22));
  g += fig(VEER, 110, FL + 50, 0.52, false, { armF: -60 + 10 * Math.sin(lt * 4), armB: -6, ...hi(lt) }) + fig(GUEST[0], 850, FL + 50, 0.52, true, { armF: -60 + 10 * Math.sin(lt * 4 + 1), armB: -6, ...hi(lt, 1) });
  if (lt > 3.0) g += at(lt, 3.0, 480, FL - 130, `<g>${garland(0, 0, 70, 24)}</g>`) + petals(lt, 6, 10);
  return g;
});
// 37 market: bangles, mehendi, thalis
const A37 = mk((lt) => {
  let g = bgPlain('#ffe0a8', '#c9a25e') + `<path d="M0,12 L${W},12 L${W},90 Q480,60 0,90Z" fill="${MC.red}" ${S(3)}/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${60 + i * 120},90 l20,-36 l20,36Z" fill="${[MC.yellow, MC.green, MC.pink][i % 3]}" ${S(3)}/>`).join('');
  g += at(lt, 0.2, 190, FL + 20, bangles(0, 0, 1.5));
  g += at(lt, 2.2, 480, FL - 40, thali(0, 0, 1.4, lt));
  g += at(lt, 2.6, 480, FL - 100, thali(0, 0, 1.0, lt + 1));
  g += at(lt, 4.2, 780, 300, palm(0, 0, 1.7, clamp((lt - 6.6) / 3)));
  if (lt > 5.0) g += `<g transform="translate(900,200) rotate(30)"><path d="M0,0 L-14,50 L14,50Z" fill="#8a5a2b" ${S(3)}/><path d="M-14,50 L0,100 L14,50Z" fill="#7a2a12" ${S(3)}/></g>`;
  return g;
});
// 38 date; panchang
const A38 = mk((lt) => {
  let g = bgPlain('#f4d58c', '#c9a25e');
  g += at(lt, 0.4, 280, 250, `<rect x="-150" y="-170" width="300" height="340" rx="20" fill="${MC.cream}" ${S(5)}/><path d="M-150,-170 L150,-170 L150,-100 L-150,-100Z" fill="${MC.red}" ${S(5)}/>${T(0, -118, 'अक्टूबर २०२७', 38, MC.cream)}${T(0, 60, '१८', 130, MC.maroon)}`);
  g += at(lt, 1.8, 120, 130, moon(0, 0, 30, 0.3));
  for (let i = 0; i < 3; i++) { const x = 560 + i * 130; g += at(lt, 5.4 + i * 0.5, x, 380, house(0, 0, 0.8)) + at(lt, 5.8 + i * 0.5, x, 220, `<circle r="30" fill="${MC.cream}" ${S(4)}/><line x1="0" y1="0" x2="0" y2="-20" stroke="${INK}" stroke-width="4"/><line x1="0" y1="0" x2="${[18, -14, 6][i]}" y2="${[6, 10, 18][i]}" stroke="${INK}" stroke-width="4" transform="rotate(${lt * [20, 35, 50][i]})"/>`); }
  if (lt > 9.0) g += at(lt, 9.0, 760, 80, book(0, 0, 0.7, 0.5)) + at(lt, 9.2, 760, 150, chip(0, 0, 'पंचांग', MC.saffron, 24));
  return g;
});
// 39 moral: trust and truth, worry and wrong turn
const A39 = mk((lt) => {
  let g = '';
  if (lt < 6.5) {
    g = night(lt) + moon(480, 90, 40, 0.3) + fig(VEER, 330, FL + 50, 0.58, false, { armF: 8, armB: -6, ...hi(lt) }) + fig(PATI, 630, FL + 50, 0.58, true, { armF: 8, armB: -6, ...hi(lt, 1) });
    g += at(lt, 0.6, 480, 270, heart(0, 0, 1.4 + 0.1 * Math.sin(lt * 4))) + at(lt, 2.9, 200, 160, `<g>${diya(0, 0, 1.3, lt)}</g>`) + at(lt, 3.4, 760, 150, `<g transform="scale(1.4)">${heart(0, 0, 0.9, MC.pink)}</g>`);
    g += at(lt, 2.9, 200, 220, chip(0, 0, 'सच', MC.yellow, 24)) + at(lt, 3.5, 760, 220, chip(0, 0, 'भरोसा', MC.pink, 24));
  } else {
    g = bgForest(lt) + fig(BRO[0], 260, FL + 50, 0.52, false, { armF: -40, armB: -6, headTilt: 8, ...hi(lt) }) + at(lt, 6.8, 260, 150, heart(0, 0, 0.9));
    g += `<path d="M420,${H} L560,${FL - 20} L560,300" fill="none" stroke="#e7c98a" stroke-width="40" stroke-linecap="round" stroke-linejoin="round"/><path d="M560,${FL - 20} L760,${FL - 80}" fill="none" stroke="#e7c98a" stroke-width="40" stroke-linecap="round"/>`;
    g += at(lt, 8.0, 760, 330, `<g>${crossX(MC.red, 10)}</g>`);
    g += at(lt, 8.6, 560, 250, chip(0, 0, 'गलत रास्ता', MC.red, 24));
  }
  return g;
});
// 40 waiting
const A40 = mk((lt, d) => {
  const m = prog(lt, 0, d);
  let g = night(lt) + moon(lerp(180, 700, m), lerp(300, 90, ease(m)), 48, 0.3) + glow(lerp(180, 700, m), lerp(300, 90, ease(m)), 90, 0.4);
  g += `<path d="M0,${FL - 30} L${W},${FL - 30}" stroke="${MC.saffron}" stroke-width="4"/>`;
  g += fig(VEER, 200, FL + 50, 0.6, false, { armF: -60, armB: -6, headTilt: -8, ...hi(lt) }) + thali(310, FL + 30, 0.7, lt);
  const hx = lerp(1050, 540, ease(prog(lt, 4.4, 10)));
  g += fig(PATI, hx, FL + 50, 0.44, true, { armF: 8, armB: -6, legSwing: walk(lt, lt > 4.4 && lt < 10), ...hi(lt, 1) });
  if (lt > 10.2) g += at(lt, 10.2, 400, 200, heart(0, 0, 1.2));
  return g;
});
// 41 a day together
const A41 = mk((lt) => {
  let g = night(lt, '#7a3a22') + `<path d="M0,120 Q240,200 480,120 T960,120" fill="none" stroke="${MC.green}" stroke-width="6"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<circle cx="${60 + i * 120}" cy="${120 + (i % 2 ? 16 : 26)}" r="14" fill="${i % 2 ? MC.saffron : MC.yellow}" ${S(3)}/>`).join('');
  for (let i = 0; i < 7; i++) g += diya(110 + i * 125, FL + 70, 0.7, lt + i);
  g += glow(480, 300, 280, 0.35) + fig(VEER, 380, FL + 40, 0.6, false, { armF: 8, armB: -6, headTilt: 6 * Math.sin(lt * 5), ...hi(lt) }) + fig(PATI, 600, FL + 40, 0.6, true, { armF: 8, armB: -6, headTilt: 6 * Math.sin(lt * 5 + 1), ...hi(lt, 1) });
  g += petals(lt, 23, 22);
  return g;
});
// 42 next story: Ahoi
const A42 = mk((lt) => {
  let g = bgForest(lt);
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'अगली कहानी', MC.maroon, 28));
  g += fig(WOMAN, 330, FL + 50, 0.58, false, { armF: lt > 2 ? 30 : 8, armB: -6, headTilt: lt > 3 ? 14 : 0, ...hi(lt) });
  const cubA = `<g transform="translate(560,${FL + 40}) rotate(${lt > 2.2 ? 90 * ease(prog(lt, 2.2, 3)) : 0})"><ellipse rx="40" ry="22" fill="#c98a5a" ${S(3)}/><circle cx="46" cy="-8" r="18" fill="#c98a5a" ${S(3)}/><circle cx="48" cy="-12" r="3" fill="${INK}"/><path d="M40,-24 l-4,-14 l12,6Z" fill="#c98a5a" ${S(2)}/></g>`;
  g += cubA;
  if (lt > 3.2) g += at(lt, 3.2, 560, FL - 30, `<path d="M0,0 l6,-14 l6,14 l-14,-9 l16,0Z" fill="${MC.yellow}" ${S(1.5)}/>`);
  [0, 1, 2].forEach((i) => { const t0 = 6.9 + i * 0.5; if (lt > 3.4 && lt < t0 + 1) g += fade(1 - prog(lt, t0, t0 + 0.9), fig(MAN, 760 + i * 70, FL + 55, 0.22, true, { armF: 8, armB: -6, ...hi(lt, i) })); });
  if (lt > 10.9) { const p = ease(prog(lt, 10.9, 12.2)); g += glow(480, 150, 150 * p, 0.8 * p) + fade(p, fig(PARV, 700, FL + 50, 0.58, true, { armF: -85, armB: -6, ...hi(lt) })); }
  return g;
});
// 43 Ahoi Ashtami title
const A43 = mk((lt) => {
  let g = night(lt) + glow(300, 250, 220, 0.5);
  g += fig(PARV, 300, FL + 50, 0.58, false, { armF: -85 + sway(lt, 6, 3), armB: -6, ...hi(lt) });
  for (let i = 0; i < 8; i++) { const a = lt * 0.6 + i * Math.PI / 4; g += `<path d="M${650 + 130 * Math.cos(a)},${210 + 90 * Math.sin(a)} l5,-14 l5,14 l-14,-8 l18,0Z" fill="${MC.yellow}" ${S(1.5)}/>`; }
  g += diya(650, FL + 30, 1.4, lt) + at(lt, 5.7, 650, 170, T(0, 0, 'अहोई अष्टमी', 66, MC.yellow));
  return g;
});
// 44 question to viewers
const A44 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.5);
  g += seated(VEER, 170, FL - 10, 0.5, false, { armF: -60, armB: -50, headTilt: 5, ...hi(lt) }, {}, MC.saffron) + seated(PATI, 520, FL - 10, 0.5, true, { armF: -60, armB: -50, ...hi(lt, 1) }, {}, MC.saffron);
  g += at(lt, 1.5, 345, 100, `<circle r="40" fill="${MC.cream}" ${S(4)}/>${T(0, 18, '?', 60, MC.red, 'Hind')}`);
  g += at(lt, 2.9, 700, 200, book(0, 0, 1.0, 0.3)) + at(lt, 5.2, 780, 330, `<g>${moon(0, -50, 40, 0.3)}${sieve(0, 20, 1.2)}</g>`);
  g += at(lt, 8.8, 480, 70, chip(0, 0, 'कमेंट में बताइए', MC.red, 32));
  return g;
});
// 45 farewell
const A45 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + glow(480, 230, 280, 0.7);
  g += fig(PARV, 480, FL + 50, 0.5, false, { armF: -100, armB: -100, ...hi(lt) }) + fig(VEER, 220, FL + 50, 0.46, false, { armF: -100, armB: -100, headTilt: 8, ...hi(lt, 1) }) + fig(PATI, 740, FL + 50, 0.46, true, { armF: -100, armB: -100, headTilt: 8, ...hi(lt, 2) });
  g += at(lt, 0.2, 480, 72, T(0, 0, 'हर हर गौरी', 48, MC.red)) + at(lt, 1.0, 480, 118, T(0, 0, 'जय माता पार्वती', 38, MC.maroon)) + petals(lt, 8, 28);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 6.45, A1], [6.45, 16.59, A2], [16.59, 21.12, A3], [21.12, 28.75, A4], [28.75, 37.52, A5], [37.52, 43.48, A6], [43.48, 49.99, A7], [49.99, 56.39, A8],
  [56.39, 64.28, A9], [64.28, 74.52, A10], [74.52, 85.47, A11], [85.47, 91.01, A12], [91.01, 101.48, A13], [101.48, 111.81, A14], [111.81, 121.16, A15],
  [121.16, 128.84, A16], [128.84, 139.31, A17], [139.31, 147.36, A18], [147.36, 157.91, A19], [157.91, 165.63, A20], [165.63, 176.63, A21], [176.63, 190.06, A22],
  [190.06, 202.7, A23], [202.7, 214.23, A24], [214.23, 220.31, A25], [220.31, 231.25, A26], [231.25, 237.34, A27], [237.34, 249.06, A28], [249.06, 258.5, A29],
  [258.5, 265.21, A30], [265.21, 271.3, A31], [271.3, 276.69, A32], [276.69, 282.23, A33], [282.23, 291.29, A34], [291.29, 304.23, A35], [304.23, 310.58, A36],
  [310.58, 321.59, A37], [321.59, 333.43, A38], [333.43, 343.93, A39], [343.93, 355.73, A40], [355.73, 363.05, A41], [363.05, 376.95, A42], [376.95, 385.02, A43],
  [385.02, 395.94, A44], [395.94, 402.5, A45],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
