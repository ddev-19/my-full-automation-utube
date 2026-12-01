// @ts-nocheck
// Episode 12 — राम नवमी. Scenes use ABSOLUTE seconds `u` (voice timeline) so events match the narration.
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs, head, arm, figure } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, garland, bowShape, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, horse, chip, pop, xdefs, rnd, blink, sway,
  KRISH, ARJ, MUNI, QUEEN, MAN, WOMAN,
  gandiva, conch, book, frame, bgCourt, bgForest, bgNight, bgPlain, bgWater, diya, bubble, couch, badge,
} from './mb3';
import { RAM, LAX, DASH, SITA, baby, mandap } from './mb2';

const mk = (s: number, e: number, fn: (u: number, lt: number, d: number) => string, push = 0.035) => {
  const C = ({ dur }: { t0: number; dur: number }) => {
    const f = useCurrentFrame();
    const lt = f / 30;
    return (
      <Stage dur={dur} push={push}>
        <g dangerouslySetInnerHTML={{ __html: defs() + xdefs() + fn(lt + s, lt, e - s) + frame() }} />
      </Stage>
    );
  };
  return [s, e, C] as [number, number, any];
};
const glow = (x: number, y: number, r: number, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (u: number, t: number, x: number, y: number, inner: string) => (u > t ? `<g transform="translate(${x},${y}) scale(${pop(u, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => (o <= 0 ? '' : `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`);
const walk = (u: number, on: boolean, k = 0) => (on ? 12 * Math.sin(u * 7 + k) : 0);
const petals = (u: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((u * sp + r() * 500) % 440) + 20; const x = x0 + 20 * Math.sin(u * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((u * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const sparks = (u: number, x: number, y: number, n = 14, seed = 9) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const sp = 40 + r() * 60, ph = r() * 6, dx = (r() - 0.5) * 120; const k = ((u * sp / 100 + ph) % 3) / 3; g += `<circle cx="${(x + dx * k + 10 * Math.sin(u * 3 + i)).toFixed(1)}" cy="${(y - 220 * k).toFixed(1)}" r="${(3.2 * (1 - k)).toFixed(1)}" fill="${MC.yellow}" opacity="${(1 - k).toFixed(2)}"/>`; } return g; };
const q = (u: number, t: number, x: number, y: number) => at(u, t, x, y, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 38, MC.red, 'Hind')}`);

// ---- cast ----
const KAUS = { ...QUEEN };
const KAIK = { ...WOMAN };
const SUMI = { female: true, skin: '#f0c28e' };
const DAS = { ...DASH };
const SUMANT = { skin: '#d9915a', beard: true, dhoti: MC.white, uttariya: MC.blue };
const RISHY = { skin: '#e9b48a', bun: true, dhoti: MC.saffron, uttariya: MC.green };
const VASH = { ...MUNI, bunColor: '#f4f1ea', uttariya: MC.red };
const BRAHMA = { skin: '#f0b27a', bun: true, beard: true, bunColor: '#f4f1ea', dhoti: MC.white, uttariya: MC.pink };
const VISHNU = { skin: MC.ramblue, crown: 'ram', dhoti: MC.yellow, uttariya: MC.green };
const DEVA = { skin: '#f0c28e', crown: 'ram', dhoti: MC.white, uttariya: MC.blue };
const DEVA2 = { skin: '#e6b07c', crown: 'ram', dhoti: MC.green, uttariya: MC.saffron };
const DEVA3 = { skin: '#eab88a', crown: 'ram', dhoti: MC.pink, uttariya: MC.white };
const RAVAN = { skin: '#3a3f5a', crown: 'king', dhoti: '#5a2a6a', uttariya: MC.maroon };
const YAKSHA = { skin: '#5aa64f', crown: 'ram', dhoti: MC.yellow, uttariya: MC.red };
const RAKSHA = { skin: '#8a3a3a', dhoti: '#3a1f24', uttariya: MC.maroon, beard: true };
const TULSI = { ...MUNI, uttariya: MC.green };
const BHARAT = { skin: '#e6b07c', crown: 'ram', dhoti: MC.blue, uttariya: MC.saffron };
const SHATRU = { skin: '#f0c28e', crown: 'ram', dhoti: MC.red, uttariya: MC.green };
const ANJANA = { female: true, skin: '#d9a070' };
const HANU_SKIN = '#e8a04a';

// ---- props ----
const vessel = (x, y, s = 1, steam = 0) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-44,-56 Q-66,-8 -34,22 L34,22 Q66,-8 44,-56Z" fill="${MC.yellow}" ${S(4)}/><path d="M-46,-8 Q0,10 46,-8" fill="none" stroke="${MC.red}" stroke-width="4"/><ellipse cx="0" cy="-56" rx="44" ry="11" fill="${MC.cream}" ${S(3)}/><path d="M-50,-44 q-22,8 -6,26 M50,-44 q22,8 6,26" fill="none" ${S(5)}/>${steam ? `<path d="M-14,-70 q-10,-16 0,-30 q10,-14 0,-28 M14,-70 q-10,-16 0,-30" fill="none" stroke="#fff" stroke-width="5" opacity=".8" transform="translate(0,${-6 * Math.sin(steam * 4)})"/>` : ''}</g>`;
const vesselHand = (armF, s = 1.2) => `<g transform="translate(9,-190) rotate(${-armF})">${vessel(0, 0, s)}</g>`;
const bowl = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-14 Q0,34 30,-14Z" fill="${MC.yellow}" ${S(3)}/><ellipse cx="0" cy="-14" rx="30" ry="8" fill="${MC.cream}" ${S(3)}/></g>`;
const cradle = (x, y, s = 1, rock = 0, withBaby = false, col = MC.red, babyCol = null) => {
  let b = baby(-6, -64, 0.8);
  if (babyCol) b = b.split(MC.skin).join(babyCol);
  return `<g transform="translate(${x},${y}) rotate(${rock})"><g transform="scale(${s})"><path d="M-112,22 Q0,52 112,22" fill="none" ${S(10)}/><rect x="-102" y="-118" width="12" height="130" fill="${MC.maroon}" ${S(3)}/><rect x="90" y="-118" width="12" height="130" fill="${MC.maroon}" ${S(3)}/><path d="M-102,-112 L102,-112" ${S(6)}/>` +
    [0, 1, 2, 3, 4].map((i) => `<circle cx="${-60 + i * 30}" cy="-98" r="7" fill="${i % 2 ? MC.saffron : MC.yellow}" ${S(2)}/>`).join('') + (withBaby ? b : '') +
    `<path d="M-92,-60 L92,-60 Q80,12 0,18 Q-80,12 -92,-60Z" fill="${col}" ${S(4)}/><path d="M-84,-52 L84,-52 L80,-36 L-80,-36Z" fill="url(#tri)"/></g></g>`;
};
const coinPile = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})">` + [[-30, 0], [10, 0], [-10, -16], [30, -2], [-50, -4], [12, -30], [-20, -34]].map(([a, b], i) => `<ellipse cx="${a}" cy="${b}" rx="22" ry="9" fill="${MC.yellow}" ${S(3)}/>`).join('') + `</g>`;
const flames = (x, y, s, u) => fire(x, y, s, u);
const fourArms = (o, x, y, s, flip, u, extra = {}) => {
  const sh = [8, -400];
  const ex = (a) => `<g transform="rotate(${a} ${sh[0]} ${sh[1]})">${arm(o.skin, sh, 0, o, true)}</g>`;
  const chakra = `<g transform="translate(205,-520)"><circle r="30" fill="${MC.yellow}" ${S(4)}/>${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="0" y1="0" x2="${(26 * Math.cos(i * Math.PI / 4)).toFixed(1)}" y2="${(26 * Math.sin(i * Math.PI / 4)).toFixed(1)}" ${S(3)}/>`).join('')}<circle r="8" fill="${MC.red}" ${S(2)}/></g>`;
  const cnch = `<g transform="translate(-170,-545) scale(1.6)">${conch(0, 0, 1)}</g>`;
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${ex(36)}${figure({ ...o, pose: { armF: -35, armB: -62, eyeOpen: blink(u), ...extra } })}${ex(-118)}${chakra}${cnch}</g>`;
};
const ravana = (x, y, s, u, flip = false, pose = {}) => {
  const hd = [[-70, -440, 0.8], [-25, -515, 0.72], [40, -535, 0.7], [-115, -520, 0.6]].map(([a, b, k]) => `<g transform="translate(${a},${b}) scale(${k})">${head({ ...RAVAN, eyeOpen: 1 })}</g>`).join('');
  return `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${hd}${figure({ ...RAVAN, pose: { armF: 8, armB: -6, eyeOpen: 1, ...pose } })}</g>`;
};
const redGlow = (x, y, r, o = 0.6) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${MC.red}" opacity="${o * 0.5}"/><circle cx="${x}" cy="${y}" r="${r * 0.6}" fill="${MC.saffron}" opacity="${o * 0.5}"/>`;
const ground = (col = '#c9a25e', y = FL) => `<rect x="0" y="${y}" width="${W}" height="${H}" fill="${col}"/>`;
const cross = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-26,-26 L26,26 M26,-26 L-26,26" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/></g>`;
const ramlala = (x, y, s, u, tilak = 0) => `${glow(x, y - 150 * s / 0.3, 90 * s / 0.3, 0.6)}<rect x="${x - 70 * s / 0.3}" y="${y - 6}" width="${140 * s / 0.3}" height="${26}" rx="8" fill="${MC.maroon}" ${S(3)}/>${fig(RAM, x, y - 6, s, false, { armF: 8, armB: -6, eyeOpen: blink(u) }, { handItem: '' })}${tilak > 0 ? `<circle cx="${x + 0.3 * 52 * s / 0.3}" cy="${y - 6 - s * 506}" r="${3 + 10 * tilak}" fill="${MC.yellow}" opacity="${tilak}"/>` : ''}`;
const calendar = (x, y, s, day, month, wd, u, tshow) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-150" y="-170" width="300" height="340" rx="20" fill="${MC.cream}" ${S(5)}/><rect x="-150" y="-170" width="300" height="84" rx="20" fill="${MC.red}" ${S(5)}/><rect x="-150" y="-120" width="300" height="36" fill="${MC.red}"/>${[-90, 90].map((a) => `<circle cx="${a}" cy="-174" r="12" fill="${MC.yellow}" ${S(3)}/>`).join('')}<text x="0" y="-108" text-anchor="middle" font-family="Hind" font-weight="700" font-size="40" fill="${MC.cream}">${month}</text><text x="0" y="40" text-anchor="middle" font-family="NSB" font-weight="800" font-size="150" fill="${MC.maroon}">${day}</text>${tshow ? `<text x="0" y="128" text-anchor="middle" font-family="Hind" font-weight="700" font-size="44" fill="${MC.green}">${wd}</text>` : ''}</g>`;
const hands = { armF: -100, armB: -100 };
const crowd = (list, u, baseY, sc, jump = 0, k0 = 0) => list.map(([o, x, fl], i) => fig(o, x, baseY - jump * Math.abs(Math.sin(u * 5 + i + k0)) * 30, sc, fl, { armF: -120 + 25 * Math.sin(u * 6 + i), armB: -110 + 25 * Math.sin(u * 6 + i + 1), eyeOpen: blink(u + i) })).join('');
const sunRed = (x, y, r, u) => `${glow(x, y, r * 2.2, 0.8)}<circle cx="${x}" cy="${y}" r="${r}" fill="${MC.red}" ${S(4)}/><circle cx="${x}" cy="${y}" r="${r * 0.78}" fill="none" ${S(2)} stroke-dasharray="3 7"/>`;
const skyBg = (top = '#ffe7b0') => `<rect width="${W}" height="${H}" fill="${top}"/>`;
const river = (u, y0 = 330) => `<rect x="0" y="${y0}" width="${W}" height="${H}" fill="#2f6fb5"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<path d="M${-40 + ((i * 170 + u * 22) % 1040)},${y0 + 30 + i * 28} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`).join('');
const dhol = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="46" ry="30" fill="${MC.maroon}" ${S(4)}/><ellipse cx="-46" cy="0" rx="10" ry="30" fill="${MC.cream}" ${S(3)}/><ellipse cx="46" cy="0" rx="10" ry="30" fill="${MC.cream}" ${S(3)}/><path d="M-40,-24 L40,24 M-40,24 L40,-24" stroke="${MC.yellow}" stroke-width="4"/></g>`;
const notes = (u, x, y) => [0, 1, 2, 3].map((i) => { const k = ((u * 0.7 + i * 0.25) % 1); return `<g transform="translate(${x + 40 * i + 14 * Math.sin(u * 3 + i)},${y - 110 * k})" opacity="${(1 - k).toFixed(2)}"><circle r="8" fill="${INK}"/><path d="M8,0 L8,-30 L24,-24" fill="none" ${S(4)}/></g>`; }).join('');

// ================= SCENES =================
// 1 yagna fire; a being rises with golden vessel of kheer
const A = mk(0, 11.04, (u) => {
  let g = bgNight(u, 'nightg') + ground('#3d2216');
  g += glow(480, 300, 280, 0.35 + 0.1 * Math.sin(u * 6)) + flames(480, FL + 10, 1.7, u) + sparks(u, 480, FL - 40, 18);
  const rise = ease(prog(u, 2.98, 5.4));
  const vz = u > 6.33 ? { handItem: vesselHand(-75 * prog(u, 6.33, 7.3)) } : {};
  if (u > 2.98) g += `<g opacity="${rise}">${glow(480, FL - 80 - 90 * rise, 190 * rise, 0.9)}${fig(DEVA, 480, lerp(FL + 150, FL + 45, rise), 0.74, false, { armF: lerp(8, -75, prog(u, 6.33, 7.3)), armB: -20, eyeOpen: blink(u) }, vz)}</g>`;
  if (u > 9.0) g += glow(555 + 5, 150, 70 * prog(u, 9, 9.8), 0.9);
  return g;
});
// 2 the being gives the prasad to the king; queens; baby appears
const B = mk(11.04, 20.78, (u) => {
  let g = bgPlain('#3a1f3a', '#3d2216') + glow(170, 300, 200, 0.4);
  g += flames(150, FL + 20, 1.1, u) + fig(DEVA, 220, FL + 40, 0.6, false, { armF: -70, armB: -20, eyeOpen: blink(u) }, { handItem: vesselHand(-70, 1.1) });
  g += fig(DAS, 520, FL + 40, 0.46, true, { armF: lerp(8, -90, prog(u, 12, 13)), armB: lerp(-6, -90, prog(u, 12, 13)), headTilt: 10, eyeOpen: blink(u + 1) });
  [KAUS, KAIK, SUMI].forEach((o, i) => { g += fade(prog(u, 15.3 + i * 0.4, 15.8 + i * 0.4), fig(o, 660 + i * 100, FL + 45, 0.4, true, { armF: 8, armB: -6, eyeOpen: blink(u + i) })); });
  if (u > 17.67) g += glow(680, 150, 110 * prog(u, 17.67, 18.4), 0.9) + at(u, 17.7, 680, 170, cradle(0, 0, 0.65, 3 * Math.sin(u * 3), true));
  return g;
});
// 3 Ram Navami title
const C = mk(20.78, 29.29, (u) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 85, 42 + 3 * Math.sin(u * 2));
  g += glow(480, 300, 240, 0.7) + cradle(480, FL + 10, 1.5, 4 * Math.sin(u * 2.5), true);
  if (u > 22.86) g += at(u, 22.86, 480, 200, chip(0, 0, 'राम नवमी', MC.red, 40)) + petals(u, 11, 26);
  if (u > 21.0 && u < 22.8) g += at(u, 21.0, 480, 250, `<circle r="1" fill="none"/>`);
  return g;
});
// 4 Ayodhya on the Sarayu
const D = mk(29.29, 34.65, (u) => {
  let g = skyBg('#ffe7b0') + sunFace(840, 100, 36);
  g += `<rect x="0" y="300" width="${W}" height="60" fill="#e7c98a"/>` + river(u, 360) + palace(300, 330, 0.55) + tree(60, 340, 0.4) + tree(880, 340, 0.4);
  g += fish(620, 450, 0.45, Math.sin(u) * 8) + fish(760, 480, 0.4, 180 + Math.cos(u) * 8, MC.saffron);
  g += at(u, 30.4, 700, 400, chip(0, 0, 'सरयू नदी', MC.blue, 28)) + at(u, 31.0, 700, 130, chip(0, 0, 'कोसल राज्य', MC.green, 24)) + at(u, 32.4, 300, 60, chip(0, 0, 'अयोध्या', MC.red, 30));
  g += bird(450, 140 + 6 * Math.sin(u), 0.4, Math.sin(u * 5));
  return g;
});
// 5 King Dasharatha: everything but a son; three queens
const EF = mk(34.65, 45.54, (u) => {
  let g = bgCourt(u);
  g += seated(DAS, 480, FL - 40, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(u) }, {}, MC.red);
  g += at(u, 34.8, 480, 105, chip(0, 0, 'राजा दशरथ', MC.red, 26));
  if (u > 38.78) g += at(u, 38.9, 120, FL + 10, coinPile(0, 0, 1.1)) + at(u, 39.0, 120, 150, chip(0, 0, 'धन', MC.saffron, 22));
  if (u > 39.7) g += fade(prog(u, 39.7, 40.2), army(1, u, FL - 30, 4)) + at(u, 39.9, 830, 150, chip(0, 0, 'सेना', MC.maroon, 22));
  if (u > 40.7) g += at(u, 40.7, 680, 300, garland(0, 0, 50, 36)) + at(u, 40.9, 680, 220, chip(0, 0, 'सम्मान', MC.green, 22));
  [[KAUS, 'कौशल्या', 42.51, 250], [SUMI, 'सुमित्रा', 43.5, 340], [KAIK, 'कैकेयी', 44.1, 640]].forEach(([o, n, t, x], i) => {
    g += fade(prog(u, t, t + 0.4), fig(o, x, FL + 45, 0.4, i > 1, { armF: 8, armB: -6, eyeOpen: blink(u + i) })) + at(u, t + 0.1, x, 220, chip(0, 0, n, MC.red, 18));
  });
  return g;
});
const army = (side, t, base, n) => {
  const col = '#2b120a'; let g = '';
  for (let i = 0; i < n; i++) { const x = side < 0 ? 40 + i * 32 : W - 40 - i * 32; const h = 60 + ((i * 37) % 30); g += `<line x1="${x}" y1="${base}" x2="${x}" y2="${base - h}" stroke="${col}" stroke-width="4"/><path d="M${x - 6},${base - h} l6,-16 l6,16Z" fill="${col}"/><circle cx="${x}" cy="${base - 26}" r="10" fill="${col}"/><rect x="${x - 9}" y="${base - 18}" width="18" height="26" fill="${col}"/>`; }
  return g;
};
// 6 the missing son: empty cradle, thinking, Sumantra arrives
const GH = mk(45.54, 57.02, (u) => {
  let g = bgCourt(u);
  g += cradle(190, FL + 20, 1.1, 2 * Math.sin(u * 2), false, MC.maroon);
  g += seated(DAS, 520, FL - 40, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(u), headTilt: u > 50.81 ? 14 : 0 }, {}, MC.red);
  g += q(u, 47.13, 190, 130);
  if (u > 50.81) for (let i = 0; i < 3; i++) g += at(u, 50.9 + i * 0.4, 600 + i * 22, 180 - i * 34, `<circle r="${6 + i * 5}" fill="${MC.cream}" ${S(2)}/>`);
  if (u > 53.56) { const x = lerp(1040, 790, ease(prog(u, 53.56, 55.8))); g += fig(SUMANT, x, FL + 40, 0.44, true, { armF: u > 55.8 ? -100 : 8, armB: u > 55.8 ? -100 : -6, legSwing: walk(u, u < 55.8), eyeOpen: blink(u) }) + at(u, 54.6, 790, 130, chip(0, 0, 'मंत्री सुमंत्र', MC.blue, 22)); }
  return g;
});
// 7 Sumantra recalls the prophecy
const I = mk(57.02, 65.7, (u) => {
  let g = bgCourt(u);
  g += seated(DAS, 270, FL - 40, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(u) }, {}, MC.red);
  g += fig(SUMANT, 700, FL + 40, 0.46, true, { armF: -60 + sway(u, 10, 5), armB: -6, eyeOpen: blink(u + 1) });
  if (u > 58.7 && u < 62.0) g += at(u, 58.7, 480, 210, cloud(0, 0, 1.6, '#fff') + seated(MUNI, 0, 40, 0.3, false, { armF: 8, armB: -6, eyeOpen: 0.1 }, {}, MC.saffron).replace(/^/, '')) + at(u, 58.9, 480, 90, chip(0, 0, 'ऋषि सनत्कुमार', MC.saffron, 22));
  if (u > 62.02) g += at(u, 62.0, 480, 210, cloud(0, 0, 1.6, '#fff')) + at(u, 62.2, 480, 205, fig(RISHY, 0, 70, 0.3, false, { armF: -90, armB: -90, eyeOpen: 1 })) + flames(560, 260, 0.35, u).replace(/^/, '') + at(u, 62.3, 480, 90, chip(0, 0, 'ऋष्यशृंग मुनि', MC.green, 22));
  return g;
});
// 8 Rishyashringa in the forest of Romapada
const J = mk(65.7, 72.75, (u) => {
  let g = bgForest(u);
  g += fig(RISHY, 400, FL + 40, 0.48, false, { armF: u > 67 ? -50 + sway(u, 10, 3) : 8, armB: -6, eyeOpen: blink(u) });
  g += at(u, 65.9, 400, 110, chip(0, 0, 'ऋष्यशृंग', MC.green, 26));
  g += bird(220, 190 + 6 * Math.sin(u * 2), 0.4, Math.sin(u * 5));
  if (u > 69.93) g += fade(prog(u, 69.93, 70.6), palace(760, FL - 40, 0.36)) + at(u, 70.2, 600, 270, chip(0, 0, 'रोमपाद का राज्य', MC.red, 22));
  return g;
});
// 9 Dasharatha fetches him; ashvamedha; putrakameshti fire
const KL = mk(72.75, 82.92, (u) => {
  let g = '';
  if (u < 77.18) {
    g += bgForest(u);
    const kx = u < 74.04 ? lerp(-60, 330, ease(prog(u, 72.75, 74.0))) : lerp(330, 760, ease(prog(u, 74.04, 77.0)));
    const rx = u < 74.04 ? 560 : lerp(560, 920, ease(prog(u, 74.04, 77.0)));
    const bow = u > 73.6 && u < 74.4 ? Math.sin(Math.PI * prog(u, 73.6, 74.4)) : 0;
    g += fig(RISHY, rx - (u < 74.04 ? 0 : 90), FL + 40, 0.46, u < 74.04, { armF: 8, armB: -6, legSwing: walk(u, u > 74.04 && u < 77, 1), eyeOpen: blink(u) });
    g += fig(DAS, kx, FL + 40, 0.46, false, { armF: u < 74.04 && u > 73.4 ? -100 : 8, armB: u < 74.04 && u > 73.4 ? -100 : -6, headTilt: 25 * bow, legSwing: walk(u, u < 73.4 || u > 74.04), eyeOpen: blink(u + 1) });
    if (u > 74.4) g += at(u, 74.5, 560, 110, chip(0, 0, 'बड़े आदर से', MC.saffron, 22));
  } else if (u < 79.93) {
    g += bgPlain('#f8e7bf', '#c9a25e') + sunFace(840, 100, 38);
    const hx = lerp(-100, 640, ease(prog(u, 77.18, 79.7)));
    g += horse(hx + 140, FL + 40, 1.05, u);
    g += at(u, 77.3, 480, 90, chip(0, 0, 'अश्वमेध यज्ञ', MC.saffron, 30));
  } else {
    g += bgPlain('#3a1f3a', '#3d2216') + glow(480, 300, 260, 0.5) + flames(480, FL + 20, 1.6, u) + sparks(u, 480, FL - 40, 16, 4);
    g += fig(RISHY, 270, FL + 40, 0.46, false, { armF: -70 + sway(u, 10, 4), armB: -6, eyeOpen: blink(u) }) + fig(DAS, 700, FL + 40, 0.46, true, { armF: -100, armB: -100, eyeOpen: blink(u + 1) });
    g += at(u, 80.05, 480, 90, chip(0, 0, 'पुत्रकामेष्टि यज्ञ', MC.red, 30));
  }
  return g;
});
// 10 gods troubled by Ravana
const M1 = mk(82.92, 90.67, (u) => {
  let g = bgNight(u, 'nightg') + cloud(160, 400, 1.6, '#cfc6e0') + cloud(520, 420, 1.8, '#cfc6e0') + ground('#2a2346', FL + 20);
  [[DEVA, 150], [DEVA2, 270], [DEVA3, 390]].forEach(([o, x], i) => { g += fig(o, x, FL + 20, 0.42, false, { armF: 8 + 6 * Math.sin(u * 4 + i), armB: -6, headTilt: 10 + 4 * Math.sin(u * 3 + i), eyeOpen: blink(u + i) }); });
  g += at(u, 83.6, 270, 120, chip(0, 0, 'देवता', MC.blue, 26));
  if (u > 85.58) { const k = ease(prog(u, 85.58, 87)); g += redGlow(770, 250, 220 * k, 0.8) + fade(k, ravana(770, FL + 40, 0.6, u, true, { armF: -40 + sway(u, 8, 3) })); g += at(u, 86.5, 770, 90, chip(0, 0, 'रावण', MC.maroon, 28)); }
  return g;
});
// 11 nobody can defeat him
const M2 = mk(90.67, 98.13, (u) => {
  let g = bgNight(u, 'stormg') + ground('#3a1f24', FL + 10) + redGlow(700, 260, 240, 0.7);
  g += ravana(700, FL + 40, 0.58, u, true, { armF: -50 + sway(u, 10, 4) });
  const atk = [[DEVA, 91.0, 'देवता'], [YAKSHA, 94.4, 'यक्ष'], [RAKSHA, 95.9, 'राक्षस']];
  atk.forEach(([o, t0, n], i) => {
    if (u < t0 - 0.2) return;
    const k = prog(u, t0, t0 + 0.9), back = prog(u, t0 + 0.9, t0 + 1.6);
    const x = lerp(60, 380, ease(k)) - 160 * ease(back);
    g += fig(o, x, FL + 45, 0.4, false, { armF: lerp(8, -60, k), armB: -6, eyeOpen: 1 }, { handItem: '' });
    if (k >= 1) g += at(u, t0 + 0.9, 430, 300, `<path d="M0,-40 L10,-12 L40,-10 L16,8 L24,38 L0,20 L-24,38 L-16,8 L-40,-10 L-10,-12Z" fill="${MC.yellow}" ${S(3)}/>`) + (back < 1 ? cross(440, 200, 1) : '');
    g += at(u, t0, 100 + i * 20, 90 + i * 0, '').replace(/^/, '');
  });
  g += at(u, 91.0, 150, 90, chip(0, 0, 'देवता', MC.blue, 22)) + at(u, 94.3, 150, 140, chip(0, 0, 'यक्ष', MC.green, 22)) + at(u, 95.8, 150, 190, chip(0, 0, 'राक्षस', MC.maroon, 22));
  return g;
});
// 12 Brahma's boon
const N = mk(98.13, 107.37, (u) => {
  let g = bgPlain('#f7e2b0') + glow(230, 270, 210, 0.5);
  g += lotus(230, FL + 20, 1.5) + fig(BRAHMA, 230, FL - 20, 0.42, false, { armF: lerp(8, -80, prog(u, 99.5, 100.2)), armB: -6, eyeOpen: blink(u) });
  g += at(u, 98.3, 230, 80, chip(0, 0, 'ब्रह्मा जी', MC.pink, 24));
  g += fig(RAVAN, 700, FL + 40, 0.46, true, { armF: -100, armB: -100, eyeOpen: blink(u) });
  g += at(u, 100.0, 460, 160, chip(0, 0, 'वरदान', MC.saffron, 30));
  g += at(u, 101.0, 470, 240, chip(0, 0, 'देवता', MC.blue, 20)) + (u > 102.0 ? at(u, 102.0, 470, 240, cross(0, 0, 0.8)) : '');
  g += at(u, 102.4, 590, 240, chip(0, 0, 'राक्षस', MC.maroon, 20)) + (u > 103.2 ? at(u, 103.2, 590, 240, cross(0, 0, 0.8)) : '');
  if (u > 104.05) g += fade(prog(u, 104.05, 104.5), fig(MAN, 520, FL + 45, 0.15, false, { armF: 8, armB: -6 })) + q(u, 105, 700, 110);
  return g;
});
// 13 only a human can end him
const O = mk(107.37, 112.19, (u) => {
  let g = bgNight(u, 'stormg') + ground('#3a1f24', FL + 10) + redGlow(720, 260, 200, 0.5);
  g += ravana(720, FL + 40, 0.6, u, true, { armF: 8 + 10 * Math.sin(u * 8) });
  g += glow(280, 280, 170 * prog(u, 108, 108.8), 0.9) + fade(prog(u, 108, 108.8), fig({ ...MAN, uttariya: MC.yellow }, 280, FL + 45, 0.5, false, { armF: -50, armB: -6, eyeOpen: blink(u) }));
  g += at(u, 108.2, 280, 90, chip(0, 0, 'सिर्फ़ मनुष्य', MC.green, 28));
  return g;
});
// 14 gods pray to Vishnu
const P = mk(112.19, 121.51, (u) => {
  let g = bgNight(u, 'nightg') + cloud(150, 450, 1.7, '#cfc6e0') + cloud(560, 470, 2.2, '#cfc6e0') + cloud(880, 440, 1.4, '#cfc6e0');
  [[DEVA, 120], [DEVA2, 230], [DEVA3, 340]].forEach(([o, x], i) => { g += fig(o, x, FL + 25, 0.4, false, { ...hands, headTilt: 12, eyeOpen: blink(u + i) }); });
  g += at(u, 112.4, 230, 110, chip(0, 0, 'देवता', MC.blue, 24));
  const k = ease(prog(u, 113.3, 114.8));
  g += glow(700, 260, 230 * k, 0.9) + fade(k, fourArms(VISHNU, 700, FL + 25, 0.55, true, u));
  g += at(u, 114.4, 700, 70, chip(0, 0, 'भगवान विष्णु', MC.blue, 26));
  if (u > 115.77) g += at(u, 115.9, 470, 190, palace(0, 40, 0.22)) + at(u, 116.3, 470, 110, chip(0, 0, 'दशरथ के घर', MC.red, 22));
  if (u > 118.0) g += at(u, 118.0, 470, 300, fig(MAN, 0, 0, 0.22, false, { armF: 8, armB: -6 })) + at(u, 118.4, 470, 340, chip(0, 0, 'मनुष्य बनकर', MC.green, 22));
  return g;
});
// 15 back to the fire; the golden vessel
const Q = mk(121.51, 127.6, (u) => {
  let g = bgPlain('#3a1f3a', '#3d2216') + glow(480, 300, 280, 0.45) + flames(480, FL + 20, 1.7, u) + sparks(u, 480, FL - 40, 18, 5);
  const v = ease(prog(u, 124.4, 125.6));
  g += at(u, 124.5, 480, 200 - 6 * Math.sin(u * 3), vessel(0, 0, 1.5, u) + glow(0, -20, 90 * v, 0.7));
  g += fig(DAS, 780, FL + 40, 0.44, true, { ...hands, eyeOpen: blink(u) });
  return g;
});
// 16 sharing the kheer
const R = mk(127.6, 140.6, (u) => {
  let g = bgCourt(u);
  g += fig(DAS, 190, FL + 40, 0.46, false, { armF: u < 131 ? -60 : 8, armB: -6, eyeOpen: blink(u) }, u < 131 ? { handItem: vesselHand(-60, 1.1) } : {});
  const Q3 = [[KAUS, 'कौशल्या', 520], [KAIK, 'कैकेयी', 660], [SUMI, 'सुमित्रा', 800]];
  Q3.forEach(([o, n, x], i) => { g += fig(o, x, FL + 45, 0.42, true, { armF: 8, armB: -6, eyeOpen: blink(u + i) }); });
  const fly = (t0, x, y, s, k) => { if (u < t0) return ''; const p = ease(prog(u, t0, t0 + 0.9)); const px = lerp(260, x, p), py = lerp(300, y, p) - 90 * Math.sin(Math.PI * p); return bowl(px, py, s); };
  g += fly(131.1, 520, 175, 1.7) + fly(133.7, 660, 175, 1.1) + fly(135.8, 770, 175, 0.8) + fly(136.8, 835, 175, 0.8);
  g += at(u, 131.3, 520, 100, chip(0, 0, 'कौशल्या', MC.red, 20)) + at(u, 133.8, 660, 100, chip(0, 0, 'कैकेयी', MC.red, 20)) + at(u, 136.0, 800, 100, chip(0, 0, 'सुमित्रा', MC.red, 20));
  if (u > 138.3) g += at(u, 138.3, 800, 285, chip(0, 0, 'दो बेटे', MC.green, 24));
  return g;
});
// 17 three queens expecting; time passes
const SS = mk(140.6, 147.32, (u) => {
  let g = bgPlain('#e9d8f0', '#c9a25e');
  const phase = (u - 140.6) / 6.7;
  g += sunFace(lerp(120, 840, phase), 190 - 120 * Math.sin(Math.PI * phase), 36) + moon(lerp(120, 840, (phase + 0.5) % 1), 160, 28, 0.3);
  [[KAUS, 270], [KAIK, 480], [SUMI, 690]].forEach(([o, x], i) => { g += fig(o, x, FL + 45, 0.46, false, { armF: -30, armB: -20, eyeOpen: blink(u + i) }) + (u > 143.66 ? glow(x + 20, FL - 100, 40 * prog(u, 143.66, 144.4) + 3 * Math.sin(u * 4), 0.9) : ''); });
  g += at(u, 141.0, 480, 100, chip(0, 0, 'कुछ समय बाद', MC.blue, 26));
  if (u > 144.63) g += glow(480, 250, 300 * prog(u, 144.63, 146.2), 0.35);
  return g;
});
// 18 Chaitra Shukla Navami, Punarvasu, midday
const TT = mk(147.32, 156.65, (u) => {
  let g = bgPlain('#ffe7b0', '#9ac06a') + sunFace(480, lerp(440, 90, ease(prog(u, 154.0, 156.2))), 40);
  g += at(u, 147.4, 200, 70, chip(0, 0, 'चैत्र मास', MC.green, 28));
  for (let i = 0; i < 7; i++) g += at(u, 147.8 + i * 0.12, 70 + i * 40, 150 + 18 * Math.sin(i), `<g transform="rotate(${i * 20})"><ellipse rx="10" ry="16" fill="${i % 2 ? MC.yellow : MC.pink}" ${S(2)}/></g>`);
  if (u > 148.92) { for (let i = 0; i < 9; i++) { const t0 = 148.92 + i * 0.26; const m = moon(90 + i * 70, 300 - 30 * Math.sin(i / 8 * Math.PI), 22, 0.05 + i * 0.045); g += at(u, t0, 0, 0, m) + (i === 8 && u > 151.3 ? '' : ''); } g += at(u, 151.1, 340, 370, chip(0, 0, 'शुक्ल पक्ष की नवमी', MC.yellow, 26)); }
  if (u > 151.46) { const pts = [[760, 130], [830, 160], [880, 110], [800, 220], [700, 200]]; g += `<g opacity="${prog(u, 151.46, 152.3)}"><path d="M${pts.map((p) => p.join(',')).join(' L')}" fill="none" stroke="${MC.yellow}" stroke-width="2" stroke-dasharray="4 5"/>${pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7" fill="${MC.yellow}" ${S(2)}/>`).join('')}</g>` + at(u, 152.0, 790, 260, chip(0, 0, 'पुनर्वसु नक्षत्र', MC.blue, 22)); }
  if (u > 155.0) g += at(u, 155.0, 480, 440, chip(0, 0, 'दिन का समय', MC.saffron, 26));
  return g;
});
// 19 Rama is born to Kausalya at noon
const U = mk(156.65, 166.14, (u) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 90, 44) + glow(480, 90, 160, 0.5);
  g += at(u, 156.8, 220, 60, chip(0, 0, 'ठीक दोपहर', MC.red, 26));
  g += seated(KAUS, 480, FL - 40, 0.5, false, { armF: -60, armB: -50, eyeOpen: blink(u) }, {}, MC.red);
  if (u > 160.14) g += glow(450, FL - 70, 110 * prog(u, 160.14, 161), 0.9) + at(u, 160.14, 465, FL - 105, baby(0, 0, 1.0));
  if (u > 163.54) g += at(u, 163.54, 220, 230, chip(0, 0, 'राम', MC.red, 52)) + petals(u, 21, 24);
  return g;
});
// 20 naming the four sons
const V = mk(166.14, 176.55, (u) => {
  let g = bgPlain('#f7e2b0');
  const names = [['राम', 110, 163.0, null], ['भरत', 280, 166.6, '#e6b07c'], ['लक्ष्मण', 450, 169.0, '#f3c38d'], ['शत्रुघ्न', 620, 170.4, '#f0c28e']];
  names.forEach(([n, x, t, col], i) => { g += cradle(x, FL + 5, 0.72, 3 * Math.sin(u * 2.4 + i), true, [MC.red, MC.green, MC.blue, MC.saffron][i], col) + at(u, i === 0 ? 166.3 : t, x, 190, chip(0, 0, n, [MC.red, MC.green, MC.blue, MC.saffron][i], 22)); });
  g += fig(VASH, 850, FL + 40, 0.5, true, { armF: u > 172.82 ? -100 : 8, armB: u > 172.82 ? -100 : -6, eyeOpen: blink(u) }) + (u > 172.9 ? at(u, 172.9, 790, 100, chip(0, 0, 'गुरु वशिष्ठ', MC.red, 22)) + glow(850, 250, 120 * prog(u, 172.9, 173.6), 0.4) : '');
  return g;
});
// 21 two forms: Valmiki
const W1 = mk(176.55, 183.5, (u) => {
  let g = bgPlain('#dfeaf5', '#c9a25e');
  g += `<rect x="480" y="12" width="468" height="${H - 24}" fill="#f5dcb0" opacity=".85"/><line x1="480" y1="12" x2="480" y2="${H - 12}" ${S(5)}/>`;
  g += at(u, 176.8, 480, 60, chip(0, 0, 'कथा के दो रूप', MC.red, 32));
  g += `<g opacity=".28">${fourArms(RAM, 720, FL + 40, 0.5, true, u)}</g>` + (u > 181 ? q(u, 181.2, 720, 150) : '');
  if (u > 179.32) g += at(u, 179.32, 240, 130, chip(0, 0, 'वाल्मीकि रामायण', MC.green, 24));
  g += seated(KAUS, 240, FL - 40, 0.5, false, { armF: -60, armB: -50, eyeOpen: blink(u) }, {}, MC.red) + glow(215, FL - 70, 70, 0.6) + baby(205, FL - 85, 1.1);
  return g;
});
// 22 ordinary infant, part of Vishnu
const W2 = mk(183.5, 192.07, (u) => {
  let g = bgPlain('#dfeaf5', '#c9a25e') + glow(480, 250, 220, 0.4);
  g += at(u, 183.6, 480, 70, chip(0, 0, 'विष्णु का अंश', MC.blue, 28));
  const k = ease(prog(u, 183.7, 185.4));
  g += fade(k * (1 - prog(u, 185.5, 186.2)), `<g transform="translate(480,${lerp(100, 300, k)}) scale(.3)">${fourArms(VISHNU, 0, 300, 1, false, u)}</g>`.replace(/^/, ''));
  const stage = u < 188.62 ? 0 : u < 190.2 ? 1 : 2;
  g += seated(KAUS, 480, FL - 40, 0.5, false, { armF: -60, armB: -50, eyeOpen: blink(u) }, {}, MC.red).replace(/^/, '');
  if (stage === 0) g += baby(450, FL - 85, 1.2) + at(u, 185.5, 480, 140, chip(0, 0, 'नन्हा बच्चा', MC.pink, 26));
  if (stage >= 1) g += fade(1 - prog(u, 190.2, 190.8) * 0.0, fig(RAM, lerp(480, 720, ease(prog(u, 188.62, 191.5))), FL + 40, stage === 1 ? 0.28 : lerp(0.28, 0.42, prog(u, 190.2, 191.8)), false, { armF: 8, armB: -6, legSwing: walk(u, true), eyeOpen: blink(u) })) + at(u, 189.0, 480, 140, chip(0, 0, 'इंसान की तरह', MC.green, 26));
  return g;
});
// 23 Tulsidas' version: four-armed form
const X = mk(192.07, 200.96, (u) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(700, 270, 240 * prog(u, 196.2, 197.4), 0.8);
  g += seated(TULSI, 230, FL - 40, 0.46, false, { armF: -50, armB: -40, eyeOpen: blink(u) }, {}, MC.saffron) + book(300, FL - 130, 0.4, 0.4);
  g += at(u, 192.2, 230, 100, chip(0, 0, 'तुलसीदास', MC.green, 26)) + at(u, 193.4, 230, 170, chip(0, 0, 'रामचरितमानस', MC.red, 22));
  g += fade(prog(u, 196.2, 197.2), fourArms(RAM, 700, FL + 40, 0.58, true, u)) + at(u, 198.0, 700, 70, chip(0, 0, 'चार भुजाओं वाला रूप', MC.blue, 22));
  return g;
});
// 24 Kausalya asks him to become a child
const Y = mk(200.96, 211.91, (u) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(700, 270, 220, 0.6);
  g += fig(KAUS, 250, FL + 45, 0.5, false, { ...hands, headTilt: 8, eyeOpen: blink(u) });
  const m = ease(prog(u, 208.5, 209.3));
  g += fade(1 - m, fourArms(RAM, 700, FL + 40, 0.58, true, u));
  g += fade(m, cradle(700, FL + 15, 1.3, 4 * Math.sin(u * 4), true));
  if (u > 209.1) for (let i = 0; i < 4; i++) { const k = ((u * 1.2 + i * 0.3) % 1); g += `<circle cx="${692 + (i % 2 ? 22 : -4)}" cy="${FL - 95 + 50 * k}" r="${5 - 3 * k}" fill="${MC.blue}" opacity="${1 - k}"/>`; }
  g += at(u, 202.0, 480, 110, bubble(0, 0, 'बच्चा बनकर रोइए', 330, 26)) + (u < 209 ? '' : '');
  g += at(u, 206.64, 250, 200, chip(0, 0, 'बाल लीला', MC.pink, 24));
  return g;
});
// 25 which form do you like + the Manas verse
const Z1 = mk(211.91, 222.01, (u) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  if (u < 214.84) {
    g += seated(KAUS, 220, FL - 40, 0.46, false, { armF: -60, armB: -50 }, {}, MC.red) + baby(195, FL - 80, 1.1) + fourArms(RAM, 740, FL + 40, 0.5, true, u);
    g += at(u, 212.2, 480, 200, chip(0, 0, 'कौन सा रूप?', MC.red, 36)) + q(u, 213.0, 480, 300);
  } else {
    g += glow(480, 250, 250, 0.5) + book(150, 130, 0.55, 0.4) + fig(TULSI, 150, FL + 40, 0.42, false, { armF: -60, armB: -6, eyeOpen: blink(u) });
    g += at(u, 214.84, 570, 210, `<rect x="-300" y="-70" width="600" height="${u > 219.52 ? 150 : 90}" rx="18" fill="${MC.cream}" ${S(4)}/>${T(0, -14, 'नौमी तिथि मधुमास पुनीत,', 34, MC.maroon)}${u > 219.52 ? T(0, 50, 'सुकल पच्छ अभिजित हरि प्रीत।', 34, MC.maroon) : ''}`);
  }
  return g;
});
// 26 midday: sun at zenith
const AA = mk(222.01, 229.68, (u) => {
  let g = skyBg('#fff1c0') + ground('#e7c98a', FL + 20) + sunFace(480, lerp(150, 80, prog(u, 222, 227)), 56 + 2 * Math.sin(u * 3));
  g += `<rect x="470" y="${150}" width="20" height="${FL - 140}" fill="${MC.yellow}" opacity="${0.25 * prog(u, 227.5, 228.5)}"/>`;
  g += at(u, 222.3, 300, 240, chip(0, 0, 'चैत्र की नवमी', MC.green, 26)) + at(u, 223.9, 300, 310, chip(0, 0, 'शुक्ल पक्ष', MC.blue, 26)) + at(u, 225.92, 660, 240, chip(0, 0, 'अभिजित मुहूर्त', MC.red, 26));
  g += at(u, 227.6, 480, 380, chip(0, 0, 'ठीक दोपहर', MC.saffron, 32)) + moon(110, 100, 26, 0.35) + tree(860, FL + 10, 0.5) + tree(90, FL + 10, 0.5);
  return g;
});
// 27 brothers pair up
const AB = mk(229.68, 237.45, (u) => {
  let g = bgPlain('#f7e2b0');
  g += at(u, 229.9, 240, 100, chip(0, 0, 'वाल्मीकि के अनुसार', MC.green, 22));
  g += fig(RAM, 150, FL + 40, 0.3, false, { armF: -40, armB: -6, eyeOpen: blink(u) }) + fig(LAX, 300, FL + 40, 0.3, true, { armF: -40, armB: -6, eyeOpen: blink(u + 1) });
  g += fig(BHARAT, 600, FL + 40, 0.3, false, { armF: -40, armB: -6, eyeOpen: blink(u + 2) }) + fig(SHATRU, 770, FL + 40, 0.3, true, { armF: -40, armB: -6, eyeOpen: blink(u + 3) });
  g += at(u, 231.6, 300, 190, chip(0, 0, 'लक्ष्मण', MC.green, 24)) + at(u, 232.4, 150, 190, chip(0, 0, 'राम', MC.red, 24));
  g += at(u, 234.8, 770, 190, chip(0, 0, 'शत्रुघ्न', MC.saffron, 24)) + at(u, 235.6, 600, 190, chip(0, 0, 'भरत', MC.blue, 24));
  if (u > 232.5) g += `<path d="M225,${FL - 90} Q235,${FL - 110} 245,${FL - 90}" fill="none" stroke="${MC.red}" stroke-width="5"/>`;
  return g;
});
// 28 four brothers together
const AC = mk(237.45, 244.21, (u) => {
  let g = bgPlain('#f8e7bf', '#9ac06a') + sunFace(840, 90, 34) + tree(80, FL + 10, 0.5) + tree(880, FL + 10, 0.5);
  const walking = u < 240.8, c = walking ? lerp(-120, 480, ease(prog(u, 237.45, 240.8))) : 480;
  [[RAM, -150], [LAX, -80], [BHARAT, 0], [SHATRU, 70]].forEach(([o, dx], i) => {
    const x = walking ? c + dx : 480 + (i - 1.5) * 90 - (u > 242.6 ? (i - 1.5) * 30 : 0);
    g += fig(o, x, FL + 45, 0.34, false, { armF: u > 242.6 ? -100 : 8, armB: u > 242.6 ? -100 : -6, legSwing: walk(u, walking, i), eyeOpen: blink(u + i) });
  });
  if (u > 240.81) g += at(u, 240.9, 480, FL - 20, book(0, 0, 0.35, 0.5));
  if (u > 242.6) g += at(u, 242.6, 480, 130, `<path d="M0,20 C-40,-20 -30,-50 0,-26 C30,-50 40,-20 0,20Z" fill="${MC.red}" ${S(4)}/>`);
  if (u > 241.0) g += at(u, 241.1, 240, 120, chip(0, 0, 'एक साथ पढ़े', MC.green, 22));
  return g;
});
// 29 news spreads; Ayodhya rejoices
const AD1 = mk(244.21, 249.01, (u) => {
  let g = skyBg('#ffd59a') + ground('#e7c98a', FL + 10) + palace(480, FL - 5, 0.62);
  g += crowd([[MAN, 120, false], [WOMAN, 210, false], [{ ...MAN, uttariya: MC.red }, 780, true], [{ ...WOMAN, skin: '#eab88a' }, 870, true], [MAN, 330, false], [WOMAN, 640, true]], u, FL + 50, 0.34, 1);
  g += petals(u, 5, 30) + at(u, 244.6, 480, 50, chip(0, 0, 'पूरी अयोध्या झूम उठी', MC.red, 28));
  return g;
});
// 30 musicians and dancers
const AD2 = mk(249.01, 253.92, (u) => {
  let g = bgPlain('#fbe0a8', MC.saffron) + `<path d="M0,140 Q240,200 480,140 T960,140" fill="none" stroke="${MC.red}" stroke-width="6"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<path d="M${60 + i * 120},${150 + (i % 2) * 14} l-14,34 l28,0Z" fill="${[MC.red, MC.yellow, MC.green, MC.blue][i % 4]}" ${S(2)}/>`).join('');
  g += fig(MAN, 180, FL + 45, 0.4, false, { armF: -60 + 20 * Math.sin(u * 12), armB: -70 - 20 * Math.sin(u * 12), eyeOpen: blink(u) }) + dhol(215, FL - 100, 0.8);
  g += fig({ ...MAN, uttariya: MC.red, beard: true }, 330, FL + 45, 0.4, false, { armF: -90 + 10 * Math.sin(u * 8), armB: -50, eyeOpen: blink(u + 1) });
  g += notes(u, 300, 190) + at(u, 249.3, 270, 90, chip(0, 0, 'गाने-बजाने वाले', MC.red, 24));
  g += fig(WOMAN, 620, FL + 45, 0.42, false, { armF: -110 + 30 * Math.sin(u * 7), armB: -80 - 30 * Math.sin(u * 7), eyeOpen: blink(u + 2) });
  const fl = prog(u, 252.74, 253.8);
  g += `<g transform="translate(800,${FL - 120 - 90 * Math.sin(Math.PI * fl)}) rotate(${360 * fl})">${fig(MAN, 0, 100, 0.3, false, { armF: -150, armB: -150 })}</g>` + (u > 252.74 ? at(u, 252.8, 740, 90, chip(0, 0, 'नट-नर्तक', MC.blue, 24)) : '');
  return g;
});
// 31 gifts to Brahmins and poor; sorrow vanishes
const AD34 = mk(253.92, 266.83, (u) => {
  let g = '';
  if (u < 258.44) {
    g += bgCourt(u);
    g += fig(DAS, 330, FL + 40, 0.46, false, { armF: -50 + 10 * Math.sin(u * 5), armB: -40, eyeOpen: blink(u) });
    g += fig(MUNI, 640, FL + 45, 0.42, true, { ...hands, headTilt: 8, eyeOpen: blink(u + 1) }) + fig({ ...MAN, uttariya: MC.red }, 780, FL + 50, 0.38, true, { ...hands, eyeOpen: blink(u + 2) });
    for (let i = 0; i < 6; i++) { const k = ((u * 0.9 + i * 0.17) % 1), tx = i < 3 ? 640 : 780; g += `<ellipse cx="${lerp(380, tx, k)}" cy="${300 - 120 * Math.sin(Math.PI * k)}" rx="11" ry="6" fill="${MC.yellow}" ${S(2)}/>`; }
    g += at(u, 254.3, 480, 110, chip(0, 0, 'ख़ूब दान', MC.saffron, 30));
  } else {
    g += bgPlain('#e8e0f0', '#c9a25e');
    const clr = prog(u, 258.44, 261.3);
    g += glow(480, 150, 300 * clr, 0.8) + fade(1 - clr, cloud(480, 130, 3.2, '#7a7690') + cloud(300, 170, 2.0, '#8a86a0'));
    g += seated(DAS, 480, FL - 40, 0.5, false, { armF: 8, armB: -6, headTilt: u < 261.3 ? 14 : 0, eyeOpen: blink(u) }, {}, MC.red);
    if (u > 262.66) g += fade(prog(u, 262.66, 263.4) * (1 - prog(u, 266.0, 266.7)), `<g opacity=".8">${cloud(740, 190, 1.3, '#fff')}<g transform="translate(740,200) scale(.4)">${cradle(0, 0, 1, 0, false, MC.maroon)}</g></g>`);
    if (u > 263.4) g += fade(prog(u, 263.4, 264) * (1 - prog(u, 266.0, 266.7)), `<g transform="translate(740,200)">${cross(0, 0, 1.6)}</g>`);
  }
  return g;
});
// 32 four sons; Rama the maryada purushottam
const AE = mk(266.83, 279.38, (u) => {
  let g = bgCourt(u) + glow(480, 260, 260, 0.35);
  const sons = [[RAM, 340, '#3b7fc4'], [BHARAT, 410, '#e6b07c'], [LAX, 550, '#f3c38d'], [SHATRU, 620, '#f0c28e']];
  const fin = u > 272.37;
  g += seated(DAS, 480, FL - 40, 0.5, false, { armF: -50, armB: -40, eyeOpen: blink(u) }, {}, MC.red);
  if (!fin) { sons.forEach(([o, x], i) => { g += at(u, 267.3 + i * 0.5, x - 10, FL - 95 - (i % 2) * 15, baby(0, 0, 1.0)) ; }); }
  if (!fin) g += at(u, 269.0, 800, 190, badge(0, 0, '४', 'बेटे', MC.red, 0.9));
  if (u > 270.29 && !fin) g += glow(330, FL - 100, 60 * prog(u, 270.29, 271), 0.9) + at(u, 270.4, 330, 200, chip(0, 0, 'सबसे बड़े राम', MC.red, 26));
  if (fin) { const k = prog(u, 272.37, 273.2); g += fade(k, glow(780, 270, 220, 0.8) + fig(RAM, 770, FL + 45, 0.56, true, { armF: 8, armB: -6, eyeOpen: blink(u) }, { handItem: gandiva })); g += at(u, 273.0, 730, 70, chip(0, 0, 'मर्यादा पुरुषोत्तम', MC.red, 24)); }
  if (u > 275.49) g += at(u, 275.5, 250, 130, chip(0, 0, 'हर हाल में मर्यादा', MC.green, 26)) + `<g opacity="${prog(u, 276, 277)}"><path d="M200,300 L260,300 M230,300 L230,250 M180,250 L280,250" stroke="${MC.yellow}" stroke-width="5" stroke-linecap="round"/></g>`;
  return g;
});
// 33 date: calendar
const AF = mk(279.38, 288.1, (u) => {
  let g = bgPlain('#fbe0a8', MC.saffron) + sunFace(160, 110, 40) + petals(u, 17, 14);
  g += at(u, 279.6, 480, 60, chip(0, 0, 'आज यह दिन कैसे मनाया जाता है', MC.red, 24));
  g += at(u, 282.84, 480, 280, calendar(0, 0, 1.0, '१५', 'अप्रैल २०२७', 'गुरुवार', u, u > 286.4));
  g += diya(180, FL + 20, 1.2, u) + diya(780, FL + 20, 1.2, u + 1);
  g += at(u, 283.4, 790, 150, chip(0, 0, 'राम नवमी', MC.red, 30));
  return g;
});
// 34 fast and recitation
const AG = mk(288.1, 295.4, (u) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += seated(MAN, 200, FL - 20, 0.42, false, { ...hands, eyeOpen: blink(u) }, {}, MC.saffron) + at(u, 288.3, 200, 130, chip(0, 0, 'व्रत', MC.green, 30));
  g += `<g transform="translate(330,${FL + 10})"><ellipse rx="44" ry="12" fill="${MC.cream}" ${S(3)}/><circle cx="-14" cy="-8" r="10" fill="${MC.saffron}" ${S(2)}/><circle cx="12" cy="-10" r="10" fill="${MC.yellow}" ${S(2)}/></g>`;
  if (u > 290.76) {
    g += fade(prog(u, 290.76, 291.4), `<g>${temple(790, FL - 40, 0.3)}${[0, 1].map((i) => seated([MAN, WOMAN][i], 560 + i * 150, FL - 20, 0.34, false, { armF: -70, armB: -60, headTilt: 10, eyeOpen: blink(u + i) }, {}, MC.saffron)).join('')}${book(630, FL - 120, 0.34, 0.5)}</g>`);
    g += at(u, 291.0, 640, 110, chip(0, 0, 'रामायण का पाठ', MC.red, 24));
  }
  return g;
});
// 35 Ramlalla's noon birthday celebration
const AH = mk(295.4, 301.84, (u) => {
  let g = skyBg('#ffe7b0') + ground('#e7c98a', FL + 10) + sunFace(480, 70, 38) + temple(480, FL - 10, 0.9);
  g += at(u, 295.5, 220, 120, chip(0, 0, 'ठीक दोपहर', MC.red, 26));
  g += `<g transform="translate(480,${FL - 10})">${ramlala(0, 0, 0.3, u)}</g>`;
  for (const [x, ph] of [[300, 0], [660, 1.5]]) g += `<g transform="translate(${x},200) rotate(${12 * Math.sin(u * 5 + ph)})"><line x1="0" y1="-30" x2="0" y2="0" ${S(3)}/><path d="M-22,0 Q0,-36 22,0Z" fill="${MC.yellow}" ${S(3)}/></g>`;
  g += at(u, 298.5, 480, 70 + 400, chip(0, 0, 'रामलला का जन्मोत्सव', MC.red, 26)) + petals(u, 41, 20);
  return g;
});
// 36 cradle & songs; Sarayu bath; Ram Mandir
const AIJ = mk(301.84, 313.46, (u) => {
  let g = '';
  if (u < 307.13) {
    g += bgPlain('#fbe0a8', MC.saffron);
    g += glow(480, 280, 220, 0.5) + cradle(480, FL + 10, 1.3, 5 * Math.sin(u * 2.5), true) + garland(480, 170, 120, 22);
    [[MAN, 180, false], [WOMAN, 300, false], [{ ...WOMAN, skin: '#eab88a' }, 660, true], [{ ...MAN, uttariya: MC.red }, 790, true]].forEach(([o, x, f], i) => { g += fig(o, x, FL + 50, 0.38, f, { armF: -90 + 20 * Math.sin(u * 5 + i), armB: -80 - 20 * Math.sin(u * 5 + i), eyeOpen: blink(u + i) }); });
    g += notes(u, 130, 220) + at(u, 302.2, 480, 80, chip(0, 0, 'पालना सजता है', MC.red, 26));
    if (u > 305.13) g += at(u, 305.2, 480, 480, `<ellipse rx="70" ry="18" fill="${MC.cream}" ${S(3)}/>` + [-30, 0, 30].map((x) => `<circle cx="${x}" cy="-14" r="12" fill="${MC.saffron}" ${S(2)}/>`).join('')) + at(u, 305.4, 700, 80, chip(0, 0, 'प्रसाद', MC.green, 24));
  } else {
    g += skyBg('#ffe7b0') + sunFace(840, 90, 34) + `<rect x="0" y="300" width="${W}" height="30" fill="#e7c98a"/>` + river(u, 330);
    [[MAN, 560], [WOMAN, 680], [{ ...MAN, uttariya: MC.red }, 800]].forEach(([o, x], i) => { g += fig(o, x, 450 + 5 * Math.sin(u * 2 + i), 0.34, false, { armF: -100 + 10 * Math.sin(u * 3 + i), armB: -100, eyeOpen: blink(u + i) }); });
    g += `<rect x="0" y="${400}" width="${W}" height="${H}" fill="#2f6fb5" opacity=".78"/>`;
    g += at(u, 307.3, 680, 250, chip(0, 0, 'सरयू में स्नान', MC.blue, 26));
    if (u > 310.12) g += fade(prog(u, 310.12, 310.8), temple(220, 340, 0.55)) + at(u, 310.4, 220, 40, chip(0, 0, 'राम मंदिर', MC.red, 26));
  }
  return g;
});
// 37 Surya Tilak
const AKL = mk(313.46, 327.12, (u) => {
  let g = skyBg('#bfe0f5') + ground('#e7c98a', FL + 10) + sunFace(110, 90, 36);
  g += temple(700, FL - 5, 0.8) + `<rect x="620" y="${FL - 130}" width="160" height="125" fill="#4a2218" opacity=".6"/>`;
  g += ramlala(700, FL - 8, 0.24, u, prog(u, 321.5, 322.6));
  g += at(u, 313.6, 480, 50, chip(0, 0, 'राम नवमी की दोपहर', MC.red, 24));
  const pts = [[150, 120], [340, 210], [520, 150], [700, 250], [700, FL - 150 - 0.24 * 5 + 0]];
  const beam = (a, b, k) => `<line x1="${a[0]}" y1="${a[1]}" x2="${lerp(a[0], b[0], k)}" y2="${lerp(a[1], b[1], k)}" stroke="#fff3b0" stroke-width="9" stroke-linecap="round" opacity=".85"/>`;
  if (u > 316.01) {
    g += at(u, 316.01, 340, 210, `<rect x="-26" y="-8" width="52" height="16" fill="#cfe6f5" ${S(3)} transform="rotate(35)"/>`) + at(u, 316.3, 520, 150, `<rect x="-26" y="-8" width="52" height="16" fill="#cfe6f5" ${S(3)} transform="rotate(-35)"/>`) + at(u, 316.7, 700, 250, `<ellipse rx="34" ry="12" fill="#cfe6f5" ${S(3)}/>`);
    g += at(u, 316.2, 330, 300, chip(0, 0, 'शीशे और लेंस', MC.blue, 24));
    const a = prog(u, 317.0, 318.0), b = prog(u, 318.0, 318.8), c = prog(u, 318.8, 319.6), d = prog(u, 319.36, 321.76);
    g += beam(pts[0], pts[1], a) + beam(pts[1], pts[2], b) + beam(pts[2], pts[3], c) + beam(pts[3], [700, FL - 8 - 0.24 * 500 + 0], d);
  }
  if (u > 322.3) g += glow(716, FL - 8 - 0.24 * 506, 40 + 6 * Math.sin(u * 5), 0.9) + at(u, 322.4, 430, 380, chip(0, 0, 'सूर्य तिलक', MC.saffron, 36));
  if (u > 324.35) g += at(u, 324.4, 250, 250, chip(0, 0, 'सूर्यवंशी राम', MC.red, 26));
  return g;
}, 0.03);
// 38 Bhadrachalam kalyanam
const AM = mk(327.12, 334.72, (u) => {
  let g = bgPlain('#fbe0a8', MC.saffron) + glow(480, 280, 240, 0.4);
  g += mandap(480, FL + 30, 1.25, u) + at(u, 327.3, 170, 60, chip(0, 0, 'भद्राचलम, तेलंगाना', MC.green, 24));
  g += fade(prog(u, 330.91, 331.6), `<text x="0" y="0"/>`) + at(u, 331.3, 480, 470, chip(0, 0, 'सीता-राम कल्याणम', MC.red, 30));
  g += crowd([[MAN, 120, false], [WOMAN, 220, false], [{ ...MAN, uttariya: MC.red }, 760, true], [WOMAN, 860, true]], u, FL + 50, 0.34, 0.6, 2) + petals(u, 61, 26);
  return g;
});
// 39 panakam
const AN = mk(334.72, 341.1, (u) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(u, 334.9, 270, FL - 10, `<path d="M-70,-150 Q-100,-40 -60,0 L60,0 Q100,-40 70,-150Z" fill="${MC.maroon}" ${S(5)}/><ellipse cx="0" cy="-150" rx="70" ry="16" fill="#d9915a" ${S(4)}/><path d="M-70,-90 Q0,-70 70,-90" fill="none" stroke="${MC.yellow}" stroke-width="6"/>`) + at(u, 335.2, 270, 100, chip(0, 0, 'पानकम', MC.red, 36));
  g += at(u, 336.6, 560, 330, `<path d="M-30,-70 L30,-70 L24,0 L-24,0Z" fill="#f6ead0" ${S(4)}/><path d="M-27,-40 L27,-40 L24,0 L-24,0Z" fill="#e0a85a"/>`);
  const items = [['गुड़', 338.24, 560, 200, `<rect x="-24" y="-18" width="48" height="36" rx="6" fill="#a8641c" ${S(3)}/>`], ['इलायची', 339.0, 700, 250, `<ellipse rx="10" ry="22" fill="${MC.leaf}" ${S(3)} transform="rotate(-30)"/><ellipse cx="22" rx="10" ry="22" fill="${MC.green}" ${S(3)} transform="rotate(20)"/>`], ['सोंठ', 339.8, 840, 200, `<path d="M-30,10 Q-10,-30 10,-10 Q30,-30 34,6 Q0,24 -30,10Z" fill="#e7c98a" ${S(3)}/>`]];
  items.forEach(([n, t, x, y, ic]) => { g += at(u, t, x, y, `<g transform="scale(1.7)">${ic}</g>`) + at(u, t + 0.1, x, y + 70, chip(0, 0, n, MC.green, 22)); });
  g += at(u, 337.3, 480, 440, chip(0, 0, 'ठंडा शरबत', MC.blue, 24));
  return g;
});
// 40 kirtan in Maharashtra
const AO = mk(341.1, 346.92, (u) => {
  let g = bgPlain('#fbe0a8', MC.saffron) + `<path d="M0,120 Q240,170 480,120 T960,120" fill="none" stroke="${MC.red}" stroke-width="6"/>`;
  [[MAN, 250], [{ ...MAN, uttariya: MC.red, beard: true }, 400], [{ ...MAN, uttariya: MC.blue }, 560], [WOMAN, 700]].forEach(([o, x], i) => { g += seated(o, x, FL - 20, 0.38, false, { armF: -90 + 14 * Math.sin(u * 8 + i), armB: -80 - 14 * Math.sin(u * 8 + i), eyeOpen: blink(u + i) }, {}, MC.saffron); });
  g += notes(u, 330, 250) + at(u, 341.4, 480, 70, chip(0, 0, 'महाराष्ट्र · कीर्तन', MC.red, 28));
  if (u > 345.28) g += at(u, 345.3, 850, 190, `<circle r="32" fill="${MC.cream}" ${S(3)}/>${T(0, 14, '!', 44, MC.red, 'Hind')}`);
  return g;
});
// 41 Tulsidas starts the Manas in Ayodhya
const AP = mk(346.92, 359.87, (u) => {
  let g = skyBg('#ffe7b0') + ground('#e7c98a', FL + 10) + sunFace(850, 80, 34) + palace(760, FL - 5, 0.5);
  g += seated(TULSI, 330, FL - 30, 0.5, false, { armF: -35 + 8 * Math.sin(u * 4), armB: -30, eyeOpen: blink(u) }, {}, MC.saffron) + book(400, FL - 140, 0.45, 0.5);
  g += at(u, 347.1, 330, 100, chip(0, 0, 'तुलसीदास', MC.green, 28)) + at(u, 348.5, 690, 110, chip(0, 0, 'अयोध्या', MC.red, 26));
  g += at(u, 349.3, 110, 190, calendar(0, 0, 0.28, 'नवमी', 'चैत्र', '', u, false));
  g += at(u, 352.2, 520, 190, chip(0, 0, 'बालकांड', MC.blue, 24));
  if (u > 355.07) { g += `<g opacity="${prog(u, 355.07, 355.8)}">` + [0, 1, 2].map((i) => seated([MAN, WOMAN, { ...MAN, uttariya: MC.red }][i], 560 + i * 130, FL - 20, 0.3, false, { armF: -70, armB: -60, headTilt: 8, eyeOpen: blink(u + i) }, {}, MC.saffron)).join('') + `</g>` + at(u, 355.3, 650, 230, chip(0, 0, 'मानस पाठ', MC.red, 26)); }
  return g;
});
// 42 nine days, then the next boy
const AQR = mk(359.87, 370.15, (u) => {
  let g = bgPlain('#fbe0a8', MC.saffron);
  if (u < 365.52) {
    for (let i = 0; i < 9; i++) { const t0 = 360.0 + i * 0.5; const on = u > t0; g += `<g transform="translate(${100 + i * 95},260)">${on ? glow(0, -10, 50, 0.7) : ''}<circle r="34" fill="${on ? MC.yellow : MC.cream}" ${S(4)}/>${T(0, 14, ['१', '२', '३', '४', '५', '६', '७', '८', '९'][i], 38, i === 8 ? MC.red : INK, 'Hind')}</g>`; }
    g += at(u, 360.0, 480, 110, chip(0, 0, 'नौ दिन का पाठ', MC.red, 30));
    if (u > 362.71) g += at(u, 364.6, 480, 400, chip(0, 0, 'नवमी को समापन', MC.green, 28));
  } else {
    g += glow(300, 300, 220, 0.5) + cradle(300, FL + 10, 1.3, 4 * Math.sin(u * 2.5), true);
    if (u > 367.22) { const x = lerp(1050, 640, ease(prog(u, 367.22, 369.6))); g += `<g opacity=".55">${fig({ ...MAN, skin: '#6b4a2a', uttariya: MC.red }, x, FL + 45, 0.3, true, { armF: 8, armB: -6, legSwing: walk(u, u < 369.6) })}</g>` + q(u, 368.6, 640, 200); }
  }
  return g;
});
// 43 Anjana and little Hanuman sees the sun
const AS = mk(370.15, 378.99, (u) => {
  let g = bgPlain('#e9f0c8', MC.leaf) + tree(90, FL + 10, 0.55) + tree(880, FL + 10, 0.5);
  g += seated(ANJANA, 330, FL - 40, 0.5, false, { armF: -60, armB: -50, eyeOpen: blink(u) }, {}, MC.red);
  const hop = u > 373.75 ? 6 * Math.abs(Math.sin(u * 5)) : 0;
  g += `<g transform="translate(0,${-hop})">${baby(300, FL - 85, 1.25).split(MC.skin).join(HANU_SKIN)}</g>`;
  g += at(u, 370.3, 330, 100, chip(0, 0, 'माँ अंजना', MC.pink, 26));
  if (u > 376.85) g += at(u, 376.85, 700, 160, sunRed(0, 0, 48, u)) + at(u, 377.2, 700, 260, chip(0, 0, 'फल?', MC.red, 30));
  return g;
});
// 44 leaps to the sun; next video
const AT = mk(378.99, 386.01, (u) => {
  let g = bgPlain('#ffd59a', '#e7c98a') + sunRed(760, 120, 56, u);
  const k = ease(prog(u, 379.2, 383.5));
  const x = lerp(160, 700, k), y = FL - 40 - 320 * Math.sin(k * Math.PI * 0.55);
  for (let i = 0; i < 6; i++) g += `<circle cx="${x - 24 * i}" cy="${y + 14 * i}" r="${12 - i * 1.6}" fill="${MC.yellow}" opacity="${0.6 - i * 0.09}"/>`;
  g += cloud(300, 220, 1.1, '#fff') + cloud(560, 330, 1.4, '#fff');
  g += `<g transform="translate(${x},${y}) rotate(${-25 + 20 * k})">${baby(0, 0, 1.2).split(MC.skin).join(HANU_SKIN)}</g>`;
  if (u > 382.16) g += at(u, 382.2, 480, 400, chip(0, 0, 'हनुमान जयंती', MC.red, 40)) + at(u, 383.2, 480, 460, chip(0, 0, 'अगला वीडियो', MC.yellow, 24));
  return g;
});
// 45 comment question
const AU = mk(386.01, 395.4, (u) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 280, 0.45);
  g += at(u, 386.2, 480, 60, bubble(0, 0, 'आपके घर में राम नवमी?', 420, 30).replace('translate(0,0)', 'translate(0,0)'));
  g += at(u, 389.73, 250, 220, cradle(0, 0, 0.8, 4 * Math.sin(u * 3), true)) + at(u, 389.8, 250, 285, chip(0, 0, 'पालना', MC.red, 24));
  g += at(u, 390.71, 480, 210, `<path d="M-70,-90 Q-100,-10 -60,30 L60,30 Q100,-10 70,-90Z" fill="${MC.maroon}" ${S(5)}/><ellipse cx="0" cy="-90" rx="70" ry="16" fill="#d9915a" ${S(4)}/>`) + at(u, 390.8, 480, 285, chip(0, 0, 'पानकम', MC.green, 24));
  g += q(u, 392.65, 720, 200) + at(u, 392.8, 720, 285, chip(0, 0, 'कोई और रीत', MC.blue, 24));
  [[MAN, 200], [WOMAN, 330], [{ ...MAN, uttariya: MC.red }, 640], [{ ...WOMAN, skin: '#eab88a' }, 770]].forEach(([o, x], i) => { g += fig(o, x, FL + 55, 0.3, i > 1, { armF: -60 + 15 * Math.sin(u * 3 + i), armB: -6, eyeOpen: blink(u + i) }); });
  g += at(u, 393.31, 480, 360, chip(0, 0, 'कमेंट में बताइए', MC.red, 28));
  return g;
});
// 46 Jai Shri Ram
const AV = mk(395.4, 400.1, (u) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(860, 100, 40 + 3 * Math.sin(u * 2)) + glow(480, 280, 300, 0.5);
  g += fig(RAM, 300, FL + 45, 0.56, false, { armF: -60, armB: -6, eyeOpen: blink(u) }, { handItem: '' }) + fig(SITA, 660, FL + 45, 0.54, true, { armF: -100, armB: -100, eyeOpen: blink(u + 1) });
  g += at(u, 395.6, 480, 110, T(0, 0, 'जय श्री राम', 56, MC.red)) + at(u, 396.7, 480, 180, T(0, 0, 'जय सिया राम', 48, MC.maroon)) + petals(u, 7, 32);
  return g;
});

const LIST = [A, B, C, D, EF, GH, I, J, KL, M1, M2, N, O, P, Q, R, SS, TT, U, V, W1, W2, X, Y, Z1, AA, AB, AC, AD1, AD2, AD34, AE, AF, AG, AH, AIJ, AKL, AM, AN, AO, AP, AQR, AS, AT, AU, AV];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
