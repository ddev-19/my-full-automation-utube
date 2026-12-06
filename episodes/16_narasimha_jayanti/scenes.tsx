// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, bowShape, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, horse, parrots, chip, pop, xdefs, rnd, blink, sway,
  KRISH, DURY, MUNI, QUEEN, MAN, WOMAN, KAUR,
  book, frame, bgCourt, bgForest, bgNight, bgPlain, bgWater, diya, lying, badge, scroll,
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
const T = (x: number, y: number, txt: string, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (lt: number, t: number, x: number, y: number, inner: string) => (lt > t ? `<g transform="translate(${x},${y}) scale(${pop(lt, t)})">${inner}</g>` : '');
const fade = (o: number, inner: string) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (lt: number, on: boolean, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const K = (lt: number, k = 0, e = {}) => ({ armF: 8, armB: -6, eyeOpen: blink(lt + k), ...e });
const NAM = { armF: -100, armB: -100 };
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const rays = (x: number, y: number, r: number, lt: number, n = 14, col = '#fff3b0', o = 0.55) => { let g = `<g transform="translate(${x},${y}) rotate(${lt * 12})" opacity="${o}">`; for (let i = 0; i < n; i++) { const a = (i * 360) / n; g += `<path d="M0,0 L${-r * 0.12},${-r} L${r * 0.12},${-r}Z" fill="${col}" transform="rotate(${a})"/>`; } return g + `</g>`; };
const X = (x: number, y: number, s = 1, o = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="${o}"><path d="M-40,-40 L40,40 M40,-40 L-40,40" stroke="${MC.red}" stroke-width="14" stroke-linecap="round"/></g>`;
const TICK = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,0 L-8,24 L32,-26" fill="none" stroke="${MC.green}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/></g>`;

// ---- cast ----
const HIRAN = { skin: '#a5483a', crown: 'king', dhoti: '#5a2a6a', uttariya: MC.maroon };
const HIRAK = { skin: '#8c3f35', crown: 'king', beard: true, dhoti: '#3a2a5a', uttariya: INK };
const PRAH = { skin: '#e6a974', dhoti: MC.saffron, uttariya: MC.green, garland: true };
const FRIEND = { skin: '#d9915a', dhoti: MC.blue, uttariya: MC.yellow };
const VNU = { skin: '#3b7fc4', crown: 'ram', dhoti: MC.yellow, uttariya: MC.white };
const BRAHMA = { skin: '#e8a070', bun: true, beard: true, dhoti: MC.white, uttariya: MC.red };
const NARAD = { skin: '#e9b48a', bun: true, beard: true, dhoti: MC.white, uttariya: MC.green };
const GURU = { skin: '#c97b4a', bun: true, beard: true, dhoti: MC.saffron, uttariya: MC.maroon };
const NARS = { skin: '#e8a020', crown: 'king', dhoti: MC.red, uttariya: MC.yellow };
const LAKSH = { female: true, skin: '#f3c38d' };
const HOLIKA = { female: true, skin: '#c98a5a' };
const GUARD1 = { skin: '#d9915a', crown: 'king', dhoti: MC.blue, uttariya: MC.white };
const GUARD2 = { skin: '#c98a5a', crown: 'king', dhoti: MC.green, uttariya: MC.white };
const SAGE = { skin: '#f0c28e', bun: true, dhoti: MC.white, uttariya: MC.saffron };
const SHIVA = { skin: '#cfe0f0', bun: true, dhoti: '#c9a25e', uttariya: MC.white };
const DEV2 = { skin: '#e2a46e', crown: 'king', dhoti: MC.green, uttariya: MC.saffron };
const DEV3 = { skin: '#c98a5a', crown: 'king', beard: true, dhoti: MC.blue, uttariya: MC.yellow };
const SOLD = { skin: '#b97a4a', dhoti: '#3a2a2a', uttariya: MC.maroon };
const SHANI = { skin: '#2a3350', crown: 'king', dhoti: INK, uttariya: '#3a4a7a' };
const CHHAYA = { female: true, skin: '#8a6a5a' };
const MACE = `<g transform="translate(9,-185)"><line x1="0" y1="-120" x2="0" y2="70" ${S(12)}/><line x1="0" y1="-120" x2="0" y2="70" stroke="${MC.maroon}" stroke-width="7"/><circle cx="0" cy="-150" r="42" fill="${MC.yellow}" ${S(5)}/><circle cx="0" cy="-150" r="26" fill="none" stroke="${MC.red}" stroke-width="4" stroke-dasharray="3 7"/><path d="M0,-196 L0,-210 M-44,-150 L-58,-150 M44,-150 L58,-150" ${S(7)}/></g>`;
const SWORD = `<g transform="translate(9,-185)"><path d="M-9,-250 L9,-250 L12,10 L-12,10Z" fill="#dfe6ee" ${S(4)}/><rect x="-34" y="4" width="68" height="14" rx="5" fill="${MC.yellow}" ${S(4)}/><rect x="-7" y="18" width="14" height="46" fill="${MC.maroon}" ${S(4)}/></g>`;

const nMask = (kind = 'lion', tilt = 0, roar = 0) => {
  const lion = kind === 'lion';
  let g = `<g transform="rotate(${tilt} 0 -414)"><g transform="translate(16,-470)">`;
  if (lion) {
    for (let i = 0; i < 14; i++) g += `<path d="M-18,-70 L0,-112 L18,-70Z" fill="${i % 2 ? MC.saffron : MC.red}" ${S(3)} transform="rotate(${i * (360 / 14)})"/>`;
    g += `<circle r="78" fill="${MC.saffron}" ${S(4)}/><circle r="60" fill="#f6c230" ${S(4)}/><circle cx="-44" cy="-50" r="16" fill="#f6c230" ${S(3)}/><circle cx="-44" cy="-50" r="8" fill="${MC.red}"/>`;
    g += `<ellipse cx="34" cy="14" rx="36" ry="26" fill="${MC.cream}" ${S(4)}/><path d="M60,-6 L74,2 L60,10Z" fill="${INK}"/>`;
    g += `<path d="M10,26 Q40,${44 + 10 * roar} 70,24" fill="${MC.red}" ${S(3)}/><path d="M26,28 l6,${14 + 8 * roar} l6,-14Z M50,26 l6,${14 + 8 * roar} l6,-14Z" fill="#fff" ${S(2)}/>`;
    g += `<path d="M2,-14 Q24,-30 52,-14 Q28,-2 2,-14Z" fill="#fff" ${S(3)}/><circle cx="30" cy="-14" r="6" fill="${INK}"/><path d="M-4,-34 Q28,-54 58,-26" fill="none" ${S(8)}/>`;
  } else {
    g += `<circle r="52" fill="#7a6254" ${S(4)}/><path d="M-30,-44 L-44,-76 L-8,-52Z" fill="#7a6254" ${S(3)}/><ellipse cx="46" cy="14" rx="40" ry="20" fill="#a08874" ${S(4)}/><path d="M80,6 l6,6 l-6,6" fill="none" ${S(3)}/><path d="M30,26 Q20,50 42,54" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`;
    g += `<path d="M0,-14 Q22,-28 42,-14 Q22,0 0,-14Z" fill="#fff" ${S(3)}/><circle cx="22" cy="-14" r="5" fill="${INK}"/>`;
  }
  return g + `</g></g>`;
};
const nar = (x: number, y: number, s: number, flip = false, pose = {}, kind = 'lion', roar = 0, extra = {}) =>
  `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">${figure({ ...(kind === 'lion' ? NARS : VNU), ...extra, pose })}${nMask(kind, pose.headTilt || 0, roar)}</g>`;
const narSeat = (x: number, y: number, s: number, pose = {}, seat = MC.maroon, roar = 0) =>
  `<g>${nar(x, y + 150 * s, s, false, pose, 'lion', roar)}<rect x="${x - 90 * s}" y="${y - 20 * s}" width="${180 * s}" height="${150 * s}" rx="${14 * s}" fill="${seat}" ${S(4)}/><rect x="${x - 90 * s}" y="${y - 20 * s}" width="${180 * s}" height="${26 * s}" fill="url(#tri)"/></g>`;

const pillar = (x: number, crack = 0, lt = 0) => {
  let g = `<g transform="translate(${x},0)"><rect x="-70" y="${FL - 36}" width="140" height="24" fill="${MC.maroon}" ${S(4)}/><rect x="-44" y="120" width="88" height="${FL - 150}" fill="${MC.yellow}" ${S(5)}/><rect x="-44" y="120" width="88" height="${FL - 150}" fill="url(#tri)" opacity=".35"/>`;
  for (let i = 0; i < 6; i++) g += `<path d="M-44,${150 + i * 45} Q0,${170 + i * 45} 44,${150 + i * 45}" fill="none" stroke="${MC.red}" stroke-width="4"/>`;
  g += `<rect x="-70" y="96" width="140" height="30" fill="${MC.red}" ${S(4)}/><rect x="-58" y="76" width="116" height="22" fill="${MC.saffron}" ${S(4)}/>`;
  if (crack > 0) {
    const c = clamp(crack);
    g += `<circle cx="0" cy="260" r="${30 + 220 * c}" fill="url(#flash)" opacity="${0.5 + 0.5 * c}"/><path d="M4,110 L-14,170 L12,220 L-18,280 L10,340 L-6,${FL - 40}" fill="none" stroke="#fff6c0" stroke-width="${4 + 14 * c}" stroke-linecap="round" stroke-linejoin="round"/><path d="M4,110 L-14,170 L12,220 L-18,280 L10,340 L-6,${FL - 40}" fill="none" ${S(3)}/>`;
  }
  return g + `</g>`;
};
const elephant = (x: number, y: number, s: number, lt: number) =>
  `<g transform="translate(${x},${y}) scale(${s})">` + [-70, -40, 50, 80].map((lx, i) => `<rect x="${lx - 15}" y="-50" width="30" height="${50 + 5 * Math.sin(lt * 3 + i * 1.5)}" fill="#8e8e9c" ${S(4)}/>`).join('') +
  `<ellipse cx="0" cy="-100" rx="115" ry="70" fill="#9a9aa8" ${S(5)}/><rect x="-60" y="-150" width="120" height="50" rx="12" fill="${MC.red}" ${S(4)}/><rect x="-60" y="-150" width="120" height="14" fill="url(#tri)"/>` +
  `<circle cx="125" cy="-120" r="52" fill="#9a9aa8" ${S(5)}/><ellipse cx="92" cy="-120" rx="30" ry="42" fill="#c9a3a8" ${S(4)}/><path d="M160,-110 C190,-90 190,-50 176,-20 C170,-6 190,-4 196,-18" fill="none" stroke="#9a9aa8" stroke-width="22" stroke-linecap="round"/><path d="M160,-110 C190,-90 190,-50 176,-20" fill="none" ${S(3)}/><path d="M146,-92 Q176,-84 190,-60" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/><circle cx="138" cy="-136" r="5" fill="${INK}"/></g>`;
const snake = (x: number, y: number, s: number, lt: number, flip = 1) => {
  let g = `<g transform="translate(${x},${y}) scale(${flip * s},${s})"><path d="M0,0 q20,${-24 + 6 * Math.sin(lt * 5)} 40,0 t40,0 t40,0 t40,0" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M0,0 q20,${-24 + 6 * Math.sin(lt * 5)} 40,0 t40,0 t40,0 t40,0" fill="none" stroke="${MC.green}" stroke-width="13" stroke-linecap="round" stroke-dasharray="10 8"/>`;
  return g + `<circle cx="164" cy="-2" r="14" fill="${MC.green}" ${S(4)}/><circle cx="168" cy="-5" r="3" fill="${INK}"/><path d="M176,0 l14,-3 m-14,3 l14,6" stroke="${MC.red}" stroke-width="3"/></g>`;
};
const cup = (x: number, y: number, s = 1, lt = 0) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-40,-50 L40,-50 L28,10 L-28,10Z" fill="${MC.cream}" ${S(4)}/><path d="M-36,-34 L36,-34 L32,-20 L-32,-20Z" fill="#6ab04c" ${S(3)}/><rect x="-8" y="10" width="16" height="22" fill="${MC.maroon}" ${S(3)}/><ellipse cx="0" cy="40" rx="30" ry="9" fill="${MC.maroon}" ${S(3)}/>` + [0, 1, 2].map((i) => `<circle cx="${-14 + i * 14}" cy="${-62 - ((lt * 30 + i * 12) % 30)}" r="6" fill="#6ab04c" ${S(2)}/>`).join('') + `</g>`;
const house = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-60" y="-80" width="120" height="80" fill="${MC.cream}" ${S(4)}/><path d="M-76,-80 L0,-140 L76,-80Z" fill="${MC.red}" ${S(4)}/><rect x="-16" y="-50" width="32" height="50" fill="${MC.saffron}" ${S(3)}/></g>`;
const bgDusk = (lt: number, sunY = 330, sx = 480) => `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(sx, sunY, 40) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/>`;
const crow = (x: number, y: number, s: number, lt: number) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="0" rx="86" ry="46" fill="${INK}" ${S(4)}/><path d="M-70,-10 C-130,-50 -150,-20 -120,20Z" fill="#2a2a3a" ${S(4)}/><circle cx="84" cy="-30" r="30" fill="${INK}" ${S(4)}/><path d="M108,-34 L148,-24 L108,-14Z" fill="${MC.yellow}" ${S(3)}/><circle cx="92" cy="-36" r="6" fill="#fff"/><path d="M-10,-20 C-20,${-80 - 18 * Math.sin(lt * 6)} 40,${-70 - 18 * Math.sin(lt * 6)} 50,-20Z" fill="#2a2a3a" ${S(4)}/></g>`;
const panel = (x: number, y: number, w: number, h: number, inner: string) => `<g transform="translate(${x},${y})"><clipPath id="pc${x}_${y}"><rect width="${w}" height="${h}" rx="18"/></clipPath><rect width="${w}" height="${h}" rx="18" fill="#fbeccb"/><g clip-path="url(#pc${x}_${y})"><rect x="0" y="${h - 36}" width="${w}" height="40" fill="#c9a25e"/>${inner}</g><rect width="${w}" height="${h}" rx="18" fill="none" ${S(5)}/></g>`;
const dim = (o: number, col = '#2b120a') => `<rect width="${W}" height="${H}" fill="${col}" opacity="${o}"/>`;

// ===== Scenes =====
// 1 dusk in the hall: king, boy, pillar
const A1 = mk((lt) => {
  let g = bgCourt(lt) + `<rect width="${W}" height="${H}" fill="${MC.saffron}" opacity=".18"/>`;
  g += pillar(720) + fig(PRAH, 150, FL + 40, 0.3, false, K(lt, 1, { armF: 8 }));
  g += fig(HIRAN, 440 + (lt < 4.5 ? 0 : 0), FL + 40, 0.5, false, K(lt, 0, { armF: -30 }), { handItem: MACE });
  g += at(lt, 0.4, 480, 112, chip(0, 0, 'संध्या', MC.saffron, 26));
  if (lt > 2.2) g += `<g transform="translate(110,150)">${fade(prog(lt, 2.2, 2.9), sunFace(0, 0, 18) + `<g transform="translate(90,0)">${moon(0, 0, 20, 0.35)}</g>`)}</g>` + at(lt, 3.0, 160, 215, chip(0, 0, 'न दिन, न रात', MC.saffron, 22));
  return g;
});
// 2 king questions the boy
const A2 = mk((lt) => {
  let g = bgCourt(lt) + `<rect width="${W}" height="${H}" fill="${MC.saffron}" opacity=".18"/>`;
  g += pillar(760) + fig(PRAH, 130, FL + 40, 0.3, false, K(lt, 1));
  const turn = lt > 4.3;
  g += fig(HIRAN, 380, FL + 40, 0.5, turn, K(lt, 0, { armF: -60 + sway(lt, 10, 5) }), { handItem: MACE });
  g += at(lt, 2.3, 300, 130, T(0, 0, '?', 80, MC.red));
  if (turn) g += at(lt, 4.4, 600, 200, T(0, 0, '?', 80, MC.maroon));
  return g;
}, 0.05);
// 3 boy calm; king strikes
const A3 = mk((lt) => {
  let g = bgCourt(lt) + `<rect width="${W}" height="${H}" fill="${MC.saffron}" opacity=".18"/>`;
  const sw = ease(prog(lt, 7.4, 8.4)), up = ease(prog(lt, 6.5, 7.4));
  const crack = ease(prog(lt, 8.6, 9.9));
  g += glow(150, 270, 50 * ease(prog(lt, 1.3, 2.5)), 0.8) + pillar(740, crack, lt);
  g += fig(PRAH, 150, FL + 40, 0.3, false, { ...NAM, eyeOpen: blink(lt + 1) });
  const arm = lt < 6.5 ? -30 : lerp(-150, -20, sw) * 1 + (1 - up) * 0 ;
  g += `<g transform="translate(${lt > 5 ? 20 * Math.sin(lt * 25) * clamp((8.4 - lt) / 3.4) * 0.3 : 0},0)">${fig(HIRAN, 480, FL + 40, 0.5, false, K(lt, 0, { armF: lt < 5 ? -20 : lt < 6.5 ? -20 : lerp(-150, -20, sw), headTilt: lt > 4.5 ? -6 : 0 }), { handItem: MACE })}</g>`;
  if (lt > 4.5 && lt < 8.5) g += `<g opacity=".55">${rays(480, 190, 80, lt * 3, 10, MC.red, 0.5)}</g>`;
  if (lt > 8.6 && lt < 9.2) g += `<rect width="${W}" height="${H}" fill="#fff6c0" opacity="${0.6 * (1 - (lt - 8.6) / 0.6)}"/>`;
  return g;
}, 0.05);
// 4 crack, people tremble, title
const A4 = mk((lt) => {
  let g = bgCourt(lt) + rays(740, 260, 560, lt, 16, '#fff3b0', 0.35) + pillar(740, 1, lt);
  const sh = (k: number) => 3 * Math.sin(lt * 40 + k);
  g += `<g transform="translate(${sh(0)},0)">${fig(MAN, 120, FL + 50, 0.34, false, { armF: -120, armB: -120, eyeOpen: 0.4 })}</g>`;
  g += `<g transform="translate(${sh(2)},0)">${fig(WOMAN, 240, FL + 50, 0.34, false, { armF: -120, armB: -120, eyeOpen: 0.4 })}</g>`;
  g += `<g transform="translate(${sh(4)},0)">${fig(FRIEND, 380, FL + 50, 0.34, false, { armF: -120, armB: -120, eyeOpen: 0.4 })}</g>`;
  g += at(lt, 5.0, 480, 130, chip(0, 0, 'नरसिंह जयंती', MC.red, 46));
  return g;
}, 0.04);
// 5 Bhagavata + king introduced
const A5 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 100, 40);
  g += book(220, 270, 1.2, 0.5 + 0.2 * Math.sin(lt * 2)) + at(lt, 0.6, 220, 120, chip(0, 0, 'भागवत पुराण', MC.maroon, 26));
  if (lt > 4.7) {
    g += fade(prog(lt, 4.7, 5.5), `${glow(690, 270, 150, 0.35)}` + seated(HIRAN, 690, FL - 40, 0.5, false, K(lt, 0, { armF: -30 }), {}, MC.maroon) + `<g transform="translate(690,${FL - 50 - 0.5 * 540})">${fade(1, `<path d="M-40,26 L-26,-6 L-12,18 L0,-14 L12,18 L26,-6 L40,26Z" fill="${MC.yellow}" ${S(3)}/>`)}</g>`);
    g += at(lt, 5.4, 690, 90, chip(0, 0, 'हिरण्यकशिपु', MC.maroon, 26));
  }
  return g;
});
// 6 Vaikuntha, Jaya & Vijaya stop the sages
const A6 = mk((lt) => {
  let g = bgPlain('#e9f0f8', '#f4e2b4') + cloud(150, 110, 1) + cloud(800, 90, 1.1) + cloud(520, 170, 0.8);
  g += `<g transform="translate(480,${FL})"><path d="M-150,0 L-150,-230 Q0,-330 150,-230 L150,0 L110,0 L110,-215 Q0,-290 -110,-215 L-110,0Z" fill="${MC.cream}" ${S(5)}/></g>`;
  g += glow(860, 280, 110, 0.6) + fig(VNU, 860, FL + 40, 0.4, true, K(lt, 0, { armF: -30 }));
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'वैकुंठ', MC.blue, 28));
  g += fig(GUARD1, 330, FL + 40, 0.46, false, K(lt, 1, { armF: lt > 7.2 ? -85 : 8, headTilt: lt > 9 ? 12 : 0 }));
  g += fig(GUARD2, 630, FL + 40, 0.46, true, K(lt, 2, { armF: lt > 7.2 ? -85 : 8, headTilt: lt > 9 ? 12 : 0 }));
  g += at(lt, 4.2, 330, 150, chip(0, 0, 'जय', MC.blue, 24)) + at(lt, 4.9, 630, 150, chip(0, 0, 'विजय', MC.green, 24));
  for (let i = 0; i < 4; i++) { const x = lerp(-60 - i * 70, 120 + i * 40, ease(prog(lt, 5.6 + i * 0.2, 7.2))); g += fig(SAGE, x, FL + 60, 0.26, false, K(lt, i, { legSwing: walk(lt, lt < 7.2, i) })); }
  g += at(lt, 5.8, 180, 100, chip(0, 0, 'सनकादि मुनि', MC.saffron, 24));
  if (lt > 9.4) g += fade(prog(lt, 9.4, 10), rays(480, 340, 300, lt * 3, 12, '#6a2a8a', 0.5)) + at(lt, 10.0, 480, 140, chip(0, 0, 'श्राप', '#5a2a6a', 32));
  return g;
});
// 7 two fall to earth, three births
const A7 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + cloud(200, 90, 1.2) + cloud(760, 70, 1) + `<rect x="0" y="${FL - 40}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  g += at(lt, 0.8, 480, 70, chip(0, 0, 'तीन जन्म', '#5a2a6a', 32));
  const fall = ease(prog(lt, 0.4, 3.6)); const land = lt > 3.6;
  [[330, GUARD1], [560, GUARD2]].forEach(([x, o], i) => {
    if (lt < 5.2) g += `<g transform="translate(${x},${lerp(-120, FL + 40, fall)}) rotate(${(1 - fall) * 160 * (i ? -1 : 1)})">${glow(0, -100, 90, 0.6)}${fig(o, 0, 0, 0.34, false, { armF: -150, armB: -150, eyeOpen: 0.4 })}</g>`;
  });
  if (land && lt < 4.6) g += `<circle cx="330" cy="${FL + 40}" r="${(lt - 3.6) * 90}" fill="none" stroke="#5a2a6a" stroke-width="5" opacity="${1 - (lt - 3.6)}"/><circle cx="560" cy="${FL + 40}" r="${(lt - 3.6) * 90}" fill="none" stroke="#5a2a6a" stroke-width="5" opacity="${1 - (lt - 3.6)}"/>`;
  ['१', '२', '३'].forEach((n, i) => { g += at(lt, 2.6 + i * 0.7, 380 + i * 100, 170, `<circle r="34" fill="${MC.cream}" ${S(4)}/>${T(0, 14, n, 40, MC.red)}`); });
  if (lt > 5.4) g += fade(prog(lt, 5.4, 6.2), fig(HIRAK, 290, FL + 40, 0.48, false, K(lt, 0, { armF: -30 }), { handItem: MACE }) + fig(HIRAN, 630, FL + 40, 0.5, true, K(lt, 1, { armF: -30 }), { handItem: MACE })) + dim(0, '#000') + at(lt, 6.0, 290, 110, chip(0, 0, 'हिरण्याक्ष', '#3a2a5a', 24)) + at(lt, 7.2, 630, 110, chip(0, 0, 'हिरण्यकशिपु', MC.maroon, 24));
  return g;
});
// 8 Varaha
const A8 = mk((lt) => {
  let g = bgWater(lt);
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'वराह अवतार', MC.blue, 28));
  const rise = ease(prog(lt, 2.2, 5.6));
  g += glow(600, 220, 130, 0.5) + `<g transform="translate(${600},${lerp(430, 180, rise)})"><circle r="70" fill="${MC.green}" ${S(5)}/><path d="M-40,-20 Q-10,-50 20,-20 Q40,10 10,30 Q-30,40 -40,-20Z" fill="${MC.leaf}" ${S(3)}/><path d="M30,-40 q20,6 24,24" fill="none" stroke="${MC.blue}" stroke-width="10"/></g>`;
  g += nar(480, FL - 10 - 40 * rise, 0.46, false, { armF: -120, armB: -100, eyeOpen: blink(lt) }, 'boar');
  const sink = ease(prog(lt, 4.6, 8)); g += `<g opacity="${1 - sink}" transform="translate(${180 + sink * 40},${FL - 60 + sink * 50}) rotate(${-sink * 70})">${fig(HIRAK, 0, 0, 0.4, false, { armF: -150, armB: -20, eyeOpen: 0.3 })}</g>`;
  g += at(lt, 4.8, 180, 120, chip(0, 0, 'हिरण्याक्ष', '#3a2a5a', 22));
  return g;
});
// 9 anger
const A9 = mk((lt) => {
  let g = bgPlain('#6a1d1d', '#3a0f0f') + rays(480, 250, 520, lt * 1.5, 18, MC.red, 0.35) + fire(80, FL + 10, 0.9, lt) + fire(880, FL + 10, 0.9, lt + 1);
  g += fig(HIRAN, 480, FL + 40, 0.58, false, { armF: -110 + sway(lt, 8, 6), armB: -90 + sway(lt, 8, 5), eyeOpen: 1, headTilt: -8 });
  g += at(lt, 3.6, 760, 150, `<circle r="52" fill="${MC.cream}" ${S(4)}/><g transform="translate(0,6)">${[0, 1, 2, 3, 4, 5].map((i) => `<path d="M0,-10 L${(30 * Math.cos(i * 1.047)).toFixed(0)},${(30 * Math.sin(i * 1.047) - 10).toFixed(0)}" stroke="${MC.blue}" stroke-width="5"/>`).join('')}<circle cy="-10" r="14" fill="${MC.blue}" ${S(3)}/></g>`) + at(lt, 4.4, 760, 245, X(0, 0, 0.8));
  g += at(lt, 4.0, 200, 120, chip(0, 0, 'नफ़रत', MC.red, 30));
  return g;
}, 0.05);
// 10 penance
const A10 = mk((lt) => {
  let g = bgForest(lt);
  g += fire(250, FL + 30, 0.8, lt) + fire(700, FL + 30, 0.8, lt + 2);
  g += seated(HIRAN, 480, FL - 40, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.05 }, {}, MC.saffron);
  const a = lt * 0.5; g += sunFace(480 + 380 * Math.cos(Math.PI - a % Math.PI * 1), 190 - 90 * Math.sin(a % Math.PI), 20) + `<g transform="translate(${480 - 380 * Math.cos(Math.PI - (a + Math.PI / 2) % Math.PI)},${190 - 90 * Math.sin((a + Math.PI / 2) % Math.PI)})">${moon(0, 0, 22, 0.4)}</g>`;
  g += at(lt, 0.3, 480, 66, chip(0, 0, 'कठोर तपस्या', MC.maroon, 28));
  if (lt > 5.3) g += glow(480, 240, 80 + 420 * ease(prog(lt, 5.3, 7.4)), 0.8 * ease(prog(lt, 5.3, 6.4)));
  return g;
});
// 11 Brahma appears; immortality refused
const A11 = mk((lt) => {
  let g = bgPlain('#fbe6bd', '#d9b36c') + cloud(120, 100, 1) + cloud(850, 120, 0.9);
  g += glow(720, 250, 190, 0.6) + lotus(720, FL + 40, 1.9, 1) + fig(BRAHMA, 720, FL - 30, 0.4, true, K(lt, 0, { armF: lt > 3.6 && lt < 8 ? -70 + sway(lt, 6, 4) : -40 }));
  g += fig(HIRAN, 250, FL + 40, 0.48, false, K(lt, 1, { armF: lt < 3.6 ? -100 : -60 + sway(lt, 6, 4), armB: lt < 3.6 ? -100 : -6 }));
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'ब्रह्मा जी', MC.red, 28));
  g += at(lt, 1.6, 250, 130, chip(0, 0, 'अमर होना', MC.maroon, 26));
  g += at(lt, 3.8, 500, 190, `<path d="M-50,0 C-50,-40 0,-40 0,0 C0,40 50,40 50,0 C50,-40 0,-40 0,0 C0,40 -50,40 -50,0Z" fill="none" stroke="${MC.maroon}" stroke-width="14"/>`) + at(lt, 4.6, 500, 190, X(0, 0, 1.4));
  if (lt > 8.6) g += at(lt, 8.6, 250, 200, `<path d="M0,-10 L-14,-34 L-4,-30 L0,-50 L4,-30 L14,-34Z" fill="${MC.yellow}" ${S(3)}/><circle cy="-70" r="18" fill="${MC.yellow}" ${S(3)}/>`.replace('M0,-10', 'M0,-10'));
  return g;
});
// 12 boon: four "neither/nor" cards
const A12 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#d9b36c') + at(lt, 0.2, 480, 60, chip(0, 0, 'वरदान की चालाकी', MC.maroon, 28));
  const cards: [number, number, (x: number) => string][] = [
    [0.3, 150, (x) => fig(MAN, x - 30, 360, 0.22, false, { armF: 8, armB: -6 }) + horse(x + 40, 372, 0.3, lt)],
    [6.3, 370, (x) => house(x - 38, 350, 0.55) + tree(x + 46, 372, 0.22)],
    [8.5, 590, (x) => sunFace(x - 38, 290, 22) + moon(x + 42, 290, 24, 0.4) + `<path d="M${x - 70},${352} L${x + 70},${352}" ${S(4)}/>`],
    [10.2, 810, (x) => `<path d="M${x - 75},350 L${x + 75},350" stroke="#7a3310" stroke-width="12"/>` + cloud(x, 250, 0.55) + `<path d="M${x},300 L${x},330 M${x - 8},322 L${x},332 L${x + 8},322" ${S(4)}/>`],
  ];
  cards.forEach(([t0, x, f]) => {
    if (lt > t0 - 0.2) { const k = pop(lt, t0 - 0.2); g += `<g transform="translate(${x},240) scale(${k})"><g transform="translate(${-x},-240)"><rect x="${x - 88}" y="130" width="176" height="270" rx="18" fill="${MC.cream}" ${S(5)}/><rect x="${x - 78}" y="140" width="156" height="250" rx="12" fill="none" stroke="${MC.red}" stroke-width="2" stroke-dasharray="3 7"/>${f(x)}</g></g>` + (lt > t0 + 0.9 ? at(lt, t0 + 0.9, x, 270, X(0, 0, 1.4)) : ''); }
  });
  return g;
}, 0.02);
// 13 no weapon; tathastu
const A13 = mk((lt) => {
  let g = bgPlain('#fbe6bd', '#d9b36c') + cloud(480, 90, 1);
  g += fig(HIRAN, 150, FL + 40, 0.48, false, K(lt, 1, { armF: lt > 9 ? -140 : 8, armB: lt > 9 ? -140 : -6 }));
  g += glow(810, 250, 160, 0.55) + lotus(810, FL + 40, 1.7, 1) + fig(BRAHMA, 810, FL - 30, 0.38, true, K(lt, 0, { armF: lt > 7.6 ? -80 : -40 }));
  const icons = [`<g transform="rotate(-30)"><path d="M-9,-90 L9,-90 L12,30 L-12,30Z" fill="#dfe6ee" ${S(4)}/><rect x="-34" y="30" width="68" height="14" rx="5" fill="${MC.yellow}" ${S(4)}/></g>`, `<line x1="0" y1="-70" x2="0" y2="60" ${S(10)}/><circle cy="-80" r="30" fill="${MC.yellow}" ${S(5)}/>`, `<g transform="scale(.5)">${bowShape(160, 70)}</g>`];
  icons.forEach((ic, i) => { const t0 = 1.0 + i * 1.5; g += at(lt, t0, 340 + i * 140, 240, ic) + (lt > t0 + 1.5 ? at(lt, t0 + 1.5, 340 + i * 140, 240, X(0, 0, 1.2)) : ''); });
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'कोई हथियार नहीं', MC.red, 26));
  if (lt > 7.6) g += rays(810, 220, 220, lt * 4, 12, '#fff3b0', 0.5) + at(lt, 8.0, 580, 380, chip(0, 0, 'तथास्तु', MC.red, 40));
  return g;
});
// 14 king thinks he is God
const A14 = mk((lt) => {
  let g = bgCourt(lt) + rays(480, 220, 380, lt, 16, '#fff3b0', 0.3);
  g += glow(480, 230, 150, 0.6) + seated(HIRAN, 480, FL - 40, 0.55, false, K(lt, 0, { armF: -50, armB: -40 }), {}, MC.maroon);
  [[150, MAN], [290, WOMAN], [670, FRIEND], [810, KAUR]].forEach(([x, o], i) => { const b = ease(prog(lt, 2.2 + i * 0.3, 3.2 + i * 0.3)); g += fig(o, x, FL + 60, 0.3, false, { armF: lerp(8, -100, b), armB: lerp(-6, -100, b), headTilt: 25 * b, eyeOpen: 1 }); });
  g += at(lt, 1.6, 170, 110, chip(0, 0, 'सिर्फ़ मेरी पूजा', MC.maroon, 26));
  return g;
}, 0.04);
// 15 fear spreads; devas worried
const A15 = mk((lt) => {
  let g = bgPlain('#cdb8a0', '#8a6a4a') + dim(0.25 + 0.15 * Math.sin(lt));
  g += `<g opacity=".5"><path d="M0,${H} L0,200 Q480,-40 960,200 L960,${H}Z" fill="${INK}" opacity=".25"/></g>`;
  [[110, MAN], [250, WOMAN], [390, FRIEND], [530, SOLD]].forEach(([x, o], i) => { const sh = lt > 1 ? 2.5 * Math.sin(lt * 30 + i) : 0; g += `<g transform="translate(${sh},0)">${fig(o, x, FL + 55, 0.34, false, { armF: -120, armB: -120, headTilt: 20, eyeOpen: 0.3 })}</g>`; });
  g += fig(SOLD, 780, FL + 50, 0.38, true, K(lt, 0, { armF: -50 }), { handItem: SWORD });
  g += at(lt, 4.6, 660, 140, chip(0, 0, 'डर', MC.red, 36));
  if (lt > 7.4) g += fade(prog(lt, 7.4, 8.2), cloud(220, 170, 1.3) + cloud(520, 160, 1.1) + cloud(800, 170, 1.2) + fig(DEV2, 220, 215, 0.26, false, { armF: -120, headTilt: 15 }) + fig(DEV3, 520, 205, 0.26, false, { armF: -120, headTilt: 15 }) + fig(MUNI, 800, 215, 0.26, false, { armF: -120, headTilt: 15 })) + at(lt, 8.4, 480, 60, chip(0, 0, 'देवता', MC.blue, 26));
  return g;
}, 0.03);
// ---- silent stretch: birth & childhood of Prahlad ----
const B1 = mk((lt) => {
  let g = bgNight(lt) + palace(740, FL + 10, 0.8) + moon(150, 100, 38, 0.45);
  g += seated(QUEEN, 330, FL - 10, 0.45, false, K(lt, 0, { armF: -40, armB: -30 }), {}, MC.pink) + baby(360, FL - 105, 0.55);
  g += glow(360, FL - 110, 30 + 70 * ease(prog(lt, 4, 8)) , 0.7 * ease(prog(lt, 3, 6)));
  g += at(lt, 1.0, 480, 80, chip(0, 0, 'एक नन्हा बच्चा', MC.pink, 28));
  return g;
}, 0.05);
const B2 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + palace(480, FL - 10, 0.5);
  const a = prog(lt, 0, 14) * Math.PI * 4;
  g += sunFace(480 + 400 * Math.cos(Math.PI - (a % Math.PI)), 230 - 120 * Math.sin(a % Math.PI), 22) + `<g transform="translate(${480 + 400 * Math.cos(Math.PI - ((a + Math.PI / 2) % Math.PI))},${230 - 120 * Math.sin((a + Math.PI / 2) % Math.PI)})">${moon(0, 0, 22, 0.4)}</g>`;
  g += fade(prog(lt, 0.4, 1), baby(180, FL + 20, 0.6));
  g += fade(prog(lt, 4.4, 5.4), fig(PRAH, 400, FL + 50, 0.17, false, K(lt, 0, { legSwing: walk(lt, true) })));
  g += fade(prog(lt, 8.4, 9.4), fig(PRAH, 640, FL + 50, 0.26, false, K(lt, 1, { legSwing: walk(lt, true) })));
  g += at(lt, 3.4, 480, 80, chip(0, 0, 'कुछ साल बाद', MC.green, 28));
  return g;
});
const B3 = mk((lt) => {
  let g = bgForest(lt) + glow(480, 300, 140, 0.35 + 0.15 * Math.sin(lt * 2));
  g += fig(PRAH, 480, FL + 50, 0.32, false, { ...NAM, eyeOpen: blink(lt) }) + parrots(120, 150, 0.8) + petals(lt, 4, 14);
  g += at(lt, 1.0, 480, 66, chip(0, 0, 'हरि भक्ति', MC.blue, 28));
  return g;
}, 0.05);
const B4 = mk((lt) => {
  let g = bgCourt(lt) + `<rect width="${W}" height="${H}" fill="${MC.saffron}" opacity=".12"/>`;
  g += fig(GURU, 180, FL + 40, 0.44, false, K(lt, 0, { armF: -50 + sway(lt, 8, 3) }));
  g += fig({ ...GURU, skin: '#b97a4a', dhoti: MC.green }, 330, FL + 40, 0.44, false, K(lt, 1, { armF: 8 }));
  const gx = [560, 680, 800]; [FRIEND, { ...FRIEND, dhoti: MC.red }, FRIEND].forEach((o, i) => { g += fig(o, gx[i], FL + 60, 0.26, true, K(lt, i)); });
  g += fig(PRAH, 480, FL + 60, 0.28, true, { ...NAM, eyeOpen: blink(lt) }) + glow(480, 330, 70, 0.5);
  g += at(lt, 1.0, 250, 110, chip(0, 0, 'गुरुजन', MC.saffron, 24));
  return g;
}, 0.04);
const B5 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a') + rays(480, 250, 520, lt, 18, '#ffe9a0', 0.4);
  g += lotus(480, FL + 30, 2.4, ease(prog(lt, 0, 5)));
  g += fig(PRAH, 480, FL - 50, 0.36, false, { ...NAM, eyeOpen: blink(lt) }) + glow(480, 250, 100, 0.5) + parrots(160, 130, 0.8) + parrots(800, 170, 0.8);
  g += petals(lt, 9, 20);
  return g;
}, 0.06);
// 16 Prahlad named; Narad tells the mother
const C1 = mk((lt) => {
  let g = bgForest(lt) + rays(480, 260, 520, lt, 18, '#ffe9a0', 0.25);
  g += at(lt, 0.1, 480, 90, chip(0, 0, 'प्रह्लाद', MC.red, 48));
  g += seated(QUEEN, 270, FL - 10, 0.42, false, K(lt, 0, { armF: 8 }), {}, MC.pink) + fig(NARAD, 640, FL + 40, 0.44, true, K(lt, 1, { armF: -60 + sway(lt, 8, 4) }));
  g += at(lt, 2.0, 640, 135, chip(0, 0, 'नारद मुनि', MC.green, 24));
  const k = ease(prog(lt, 3.4, 5.6)); g += `<g opacity="${k}">${glow(270, 330, 50, 0.7)}<g transform="translate(270,330) scale(.5)">${baby(0, 0, 0.8)}</g></g>`;
  g += `<g opacity="${k}" transform="translate(450,${240 - 14 * Math.sin(lt * 3)})"><text font-family="NSB" font-size="46" fill="${MC.blue}" opacity=".9">♪</text></g>`;
  return g;
});
// 17 devotion & friends
const C2 = mk((lt) => {
  let g = bgForest(lt) + glow(470, 330, 120, 0.4);
  g += fig(PRAH, 470, FL + 50, 0.36, false, { ...NAM, eyeOpen: blink(lt) });
  [[300, FRIEND], [620, { ...FRIEND, dhoti: MC.red }], [760, FRIEND]].forEach(([x, o], i) => { const b = ease(prog(lt, 4.2 + i * 0.4, 5.2 + i * 0.4)); g += fig(o, x, FL + 60, 0.26, i === 0 ? false : true, { armF: lerp(8, -100, b), armB: lerp(-6, -100, b), eyeOpen: 1 }); });
  g += fig(GURU, 130, FL + 40, 0.4, false, K(lt, 0, { armF: -30 }), { handItem: '' });
  g += at(lt, 0.8, 470, 80, chip(0, 0, 'हरि', MC.blue, 40)) + at(lt, 2.4, 130, 140, chip(0, 0, 'गुरु', MC.saffron, 22));
  g += `<g transform="translate(130,170)"><path d="M-12,-6 L12,6 M-12,6 L12,-6" stroke="${MC.red}" stroke-width="0"/></g>`;
  return g;
});
// 18 king asks Prahlad
const C3 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(HIRAN, 680, FL + 40, 0.5, true, K(lt, 0, { armF: lt > 6.5 ? -80 : -40 }));
  g += fig(PRAH, 280, FL + 50, 0.3, false, lt > 3.6 ? { ...NAM, eyeOpen: blink(lt) } : K(lt, 1));
  g += at(lt, 0.6, 600, 120, T(0, 0, '?', 74, MC.maroon));
  if (lt > 3.8) g += glow(280, 320, 80, 0.6) + at(lt, 3.8, 280, 120, chip(0, 0, 'हरि का नाम', MC.blue, 26));
  if (lt > 7.2) g += fade(prog(lt, 7.2, 8), rays(680, 250, 240, lt * 5, 12, MC.red, 0.5)) + fire(680, FL - 40 + 0, 0.01, lt);
  return g;
}, 0.05);
// 19 gentle words, king stung
const C4 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(PRAH, 300, FL + 50, 0.32, false, { armF: -50 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }) + glow(300, 330, 70, 0.5);
  g += fig(HIRAN, 690, FL + 40, 0.5, true, K(lt, 0, { armF: 8, headTilt: lt > 7 ? -6 : 0 }));
  g += at(lt, 2.0, 480, 150, `<path d="M0,28 C-50,-6 -30,-46 0,-20 C30,-46 50,-6 0,28Z" fill="${MC.red}" ${S(4)}/>`) + at(lt, 2.6, 480, 220, chip(0, 0, 'प्रेम', MC.pink, 30));
  if (lt > 8.4) g += at(lt, 8.4, 690, 100, `<path d="M-20,20 L-12,-14 L0,6 L12,-14 L20,20Z" fill="${MC.maroon}" ${S(3)}/>`) + rays(690, 250, 200, lt * 4, 10, MC.red, 0.4);
  return g;
}, 0.04);
// 20 ego
const C5 = mk((lt) => {
  let g = bgPlain('#4a1818', '#2b0f0f') + rays(480, 250, 520, lt, 14, MC.red, 0.3);
  const k = pop(lt, 0.4);
  g += `<g transform="translate(480,400) scale(${k})"><path d="M-170,0 L-190,-170 L-100,-90 L-60,-230 L0,-110 L60,-230 L100,-90 L190,-170 L170,0Z" fill="${MC.yellow}" ${S(6)}/><rect x="-170" y="-20" width="340" height="30" fill="${MC.red}" ${S(5)}/>` + [-110, -50, 10, 70, 130].map((x) => `<circle cx="${x}" cy="-5" r="9" fill="${MC.cream}" ${S(3)}/>`).join('') + `</g>`;
  g += fig(HIRAN, 480, FL + 40, 0.42, false, K(lt, 0, { armF: -110, armB: -110 }));
  g += at(lt, 1.2, 480, 66, chip(0, 0, 'अहंकार', MC.red, 36));
  return g;
}, 0.05);
// 21 four attempts
const C6 = mk((lt) => {
  const pr = (lt: number) => glow(215, 120, 60 + 6 * Math.sin(lt * 5), 0.7) + fig(PRAH, 215, 188, 0.27, false, { ...NAM, eyeOpen: 1 });
  let g = bgPlain('#fbeccb', '#d9b36c');
  g += at(lt, 0.1, 480, 270, '');
  const p1 = at(lt, 4.0, 0, 0, '') + panel(35, 30, 430, 195, `${elephant(80 + (lt - 4) * 6, 175, 0.62, lt)}${pr(lt)}`);
  const p2 = panel(495, 30, 430, 195, `${snake(60, 176, 0.9, lt)}${snake(300, 180, 0.9, lt + 1, -1)}${snake(40, 150, 0.6, lt + 2)}${pr(lt)}`);
  const fall = ease(prog(lt, 6.6, 9.5));
  const p3 = panel(35, 235, 430, 195, `<path d="M-10,160 L-10,30 L130,30 L130,160Z" fill="#a0603a" ${S(5)}/><path d="M-10,30 L130,30" ${S(5)}/>${glow(300, 20 + 100 * fall, 60, 0.6)}<g transform="translate(300,${20 + 130 * fall}) rotate(${(1 - fall) * 30})">${fig(PRAH, 0, 55, 0.27, false, { armF: -150, armB: -150, eyeOpen: 1 })}</g>`);
  const p4 = panel(495, 235, 430, 195, `${cup(120, 150, 1.1, lt)}${pr(lt).replace(/215/g, '290')}`);
  // appear in order
  const seq: [number, string][] = [[0.6, p1], [2.7, p2], [4.6, p3], [7.4, p4]];
  g = bgPlain('#fbeccb', '#d9b36c');
  seq.forEach(([t0, p]) => { if (lt > t0) g += `<g opacity="${prog(lt, t0, t0 + 0.4)}">${p}</g>`; });
  return g;
}, 0.0);
// 22 Holika (folk tale)
const C7 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 0.2, 480, 66, chip(0, 0, 'लोक कथा', MC.green, 30));
  const f = ease(prog(lt, 7.6, 9.6));
  g += seated(HOLIKA, 480, FL - 70, 0.45, false, K(lt, 0, { armF: -20 }), {}, '#7a3310') + fig(PRAH, 495, FL - 12, 0.2, false, { ...NAM, eyeOpen: 1 });
  g += at(lt, 1.6, 340, 150, chip(0, 0, 'होलिका', MC.maroon, 26));
  [-170, -60, 60, 170].forEach((dx, i) => { g += fire(480 + dx, FL + 40, 0.35 + 0.55 * f, lt + i); });
  g += at(lt, 3.8, 700, 150, chip(0, 0, 'आग से सुरक्षित', MC.red, 22));
  return g;
}, 0.05);
// 23 Holika burns, Prahlad safe; Holi
const C8 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a') + fire(190, FL + 40, 0.9, lt) + fire(770, FL + 40, 0.9, lt + 1);
  g += glow(480, 290, 140, 0.6) + fig(PRAH, 480, FL + 40, 0.34, false, { ...NAM, eyeOpen: blink(lt) });
  const b = ease(prog(lt, 0.4, 2.2));
  g += `<g opacity="${1 - b}" transform="translate(${300},${FL + 40 + 30 * b})">${fig(HOLIKA, 0, 0, 0.4, false, { armF: -120, armB: -100, eyeOpen: 0.3 })}</g>`;
  if (lt > 3.0) { const r = rnd(8); const cols = [MC.pink, MC.yellow, MC.green, MC.blue, MC.saffron, MC.red]; const k = prog(lt, 3.0, 5.2); for (let i = 0; i < 40; i++) { const a = r() * 6.283, d = (60 + r() * 380) * ease(k); g += `<circle cx="${(480 + Math.cos(a) * d).toFixed(0)}" cy="${(260 + Math.sin(a) * d * 0.6).toFixed(0)}" r="${(6 + r() * 9).toFixed(0)}" fill="${cols[i % 6]}" opacity="${(1 - 0.5 * k).toFixed(2)}"/>`; } g += at(lt, 3.1, 480, 90, chip(0, 0, 'होली की कथा', MC.pink, 28)); }
  return g;
}, 0.04);
// 24 king with sword vs Prahlad, pillar
const D1 = mk((lt) => {
  let g = bgCourt(lt) + `<rect width="${W}" height="${H}" fill="${MC.saffron}" opacity=".15"/>`;
  g += pillar(480, 0, lt) + fig(PRAH, 130, FL + 50, 0.3, false, K(lt, 1));
  g += fig(HIRAN, 800 - 80 * ease(prog(lt, 0, 2)), FL + 40, 0.5, true, K(lt, 0, { armF: lt < 3.6 ? -60 : -150, headTilt: -6 }), { handItem: SWORD });
  g += at(lt, 0.8, 800, 100, T(0, 0, '?', 70, MC.maroon));
  return g;
}, 0.05);
const D1b = mk((lt) => {
  let g = bgCourt(lt) + `<rect width="${W}" height="${H}" fill="${MC.saffron}" opacity=".15"/>`;
  const sw = ease(prog(lt, 3.3, 4.1));
  g += pillar(480, 0, lt) + glow(130, 320, 60, 0.6) + fig(PRAH, 130, FL + 50, 0.3, false, lt > 0.6 ? { ...NAM, eyeOpen: 1 } : K(lt, 1));
  g += fig(HIRAN, 720, FL + 40, 0.5, true, K(lt, 0, { armF: lt < 3.3 ? -150 : lerp(-150, -20, sw), headTilt: -6 }), { handItem: SWORD });
  if (lt > 4.1 && lt < 5.3) g += `<rect width="${W}" height="${H}" fill="#fff6c0" opacity="${0.5 * (1 - (lt - 4.1) / 1.2)}"/>`;
  return g;
}, 0.05);
// 25 pillar bursts, Narasimha appears
const D2 = mk((lt) => {
  let g = bgCourt(lt) + dim(0.15);
  const c = ease(prog(lt, 0, 2.2)); const burst = ease(prog(lt, 2.2, 3.4));
  g += rays(480, 260, 600 * burst + 10, lt * 2, 16, '#fff3b0', 0.6 * burst);
  g += `<g opacity="${1 - burst}">${pillar(480, c, lt)}</g>`;
  g += glow(480, 250, 80 + 300 * burst, 0.5 + 0.4 * burst);
  const k = ease(prog(lt, 3.3, 5)); if (lt > 3.3) g += nar(480, FL + 50, 0.2 + 0.36 * k, false, { armF: -100, armB: -80 }, 'lion', 1);
  [[220, 600], [340, 560], [620, 580], [760, 620]].forEach(([x, y], i) => { const t = clamp(lt - 2.2); g += `<rect x="${x + (x < 480 ? -1 : 1) * t * 120}" y="${(y - 200) + t * 60 * (1 + i % 2) + 100}" width="26" height="26" fill="#c9a25e" ${S(3)} opacity="${1 - clamp(t / 1.5)}" transform="rotate(${t * 200} ${x} ${y})"/>`; });
  g += fig(HIRAN, 150, FL + 40, 0.46, false, { armF: lt > 2.2 ? -120 : -150, armB: -100, headTilt: lt > 2.2 ? 12 : 0, eyeOpen: 1 }, { handItem: SWORD });
  return g;
}, 0.05);
// 26 reveal
const D3 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a') + rays(480, 250, 600, lt, 20, '#ffd86a', 0.5) + glow(480, 250, 230, 0.7);
  g += nar(480, FL + 50, 0.62, false, { armF: -100 + sway(lt, 6, 5), armB: -80, eyeOpen: 1 }, 'lion', 0.6 + 0.4 * Math.sin(lt * 6));
  g += at(lt, 3.6, 480, 66, chip(0, 0, 'भगवान नरसिंह', MC.red, 36));
  return g;
}, 0.05);
// 27 boon check: half man half lion
const D4 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a') + glow(300, 260, 200, 0.5);
  g += nar(300, FL + 50, 0.55, false, K(lt, 0, { armF: -70 }), 'lion', 0.2);
  g += at(lt, 1.8, 640, 150, chip(0, 0, 'आधा इंसान', MC.blue, 28)) + at(lt, 2.2, 840, 150, TICK(0, 0, 1)) + at(lt, 3.0, 640, 260, chip(0, 0, 'आधा सिंह', MC.saffron, 28)) + at(lt, 3.4, 840, 260, TICK(0, 0, 1));
  g += at(lt, 0.4, 640, 66, chip(0, 0, 'न इंसान, न जानवर', MC.maroon, 24));
  return g;
}, 0.04);
// 28 twilight + threshold + lap
const D5 = mk((lt) => {
  let g = bgDusk(lt, 300);
  g += `<path d="M300,${FL - 40} L300,150 Q480,40 660,150 L660,${FL - 40}Z" fill="#6a2a2a" opacity=".5" ${S(5)}/><path d="M340,${FL - 40} L340,170 Q480,80 620,170 L620,${FL - 40}Z" fill="#2b120a" opacity=".55"/><rect x="290" y="${FL - 50}" width="380" height="22" fill="${MC.maroon}" ${S(5)}/>`;
  g += at(lt, 0.4, 780, 150, `<g>${sunFace(-50, 0, 18)}<g transform="translate(40,0)">${moon(0, 0, 18, 0.4)}</g></g>`) + at(lt, 0.9, 780, 230, chip(0, 0, 'शाम, न दिन न रात', MC.saffron, 22));
  g += at(lt, 3.0, 480, 66, chip(0, 0, 'चौखट', MC.maroon, 30));
  const lap = ease(prog(lt, 6.2, 7.8));
  g += narSeat(480, FL - 10, 0.5, { armF: -50, armB: -40 }, MC.maroon, 0.6);
  g += fade(prog(lt, 2.6, 3.6), `<g transform="translate(${lerp(300, 440, lap)},${lerp(FL + 20, FL - 70, lap)}) rotate(${-90 * lap + 0})">${fig(HIRAN, 0, 0, 0.34, false, { armF: -120, armB: -100, eyeOpen: 0.7 })}</g>`.replace(/rotate\(-?[\d.]+\)/, `rotate(${-90 * lap})`));
  return g;
}, 0.04);
// 29 claws: end of the tyrant
const D6 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a') + rays(480, 260, 520, lt, 18, '#ffd86a', 0.3);
  g += narSeat(480, FL - 10, 0.55, { armF: -60, armB: -50 }, MC.maroon, 0.5);
  const lim = clamp(1 - ease(prog(lt, 4.2, 6.2)) * 1);
  g += lying(HIRAN, 560, FL - 80, 0.36);
  const f = prog(lt, 1.6, 3.2);
  if (lt > 1.6) g += glow(560, FL - 100, 30 + 130 * ease(f), 0.8 * (1 - 0.5 * prog(lt, 4, 6)));
  if (lt > 1.6 && lt < 3.4) g += rays(560, FL - 100, 150, lt * 8, 10, '#fff', 0.7);
  if (lt > 4.8) g += fade(prog(lt, 4.8, 6), dim(0.0)) + `<rect x="0" y="0" width="${W}" height="${H}" fill="#fff6c0" opacity="${0.45 * Math.max(0, 1 - Math.abs(lt - 5) )}"/>` + at(lt, 5.0, 480, 66, chip(0, 0, 'अहंकार का अंत', MC.red, 30));
  return g;
}, 0.04);
// 30 boon & army vs trust
const D7 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#d9b36c');
  const shrink = 1 - 0.55 * ease(prog(lt, 3.6, 6));
  g += `<g transform="translate(250,${FL + 20}) scale(${shrink})" opacity="${0.5 + 0.5 * shrink}">${fig(HIRAN, 0, 0, 0.5, false, K(lt, 0, { armF: -40 }), { handItem: MACE })}</g>`;
  g += at(lt, 0.4, 100, 100, chip(0, 0, 'वरदान', MC.yellow, 24)) + at(lt, 1.2, 250, 100, chip(0, 0, 'ताक़त', MC.red, 24)) + at(lt, 2.0, 400, 100, chip(0, 0, 'सेना', MC.maroon, 24));
  const g2 = ease(prog(lt, 3.6, 6));
  g += glow(720, 300, 70 + 90 * g2, 0.4 + 0.5 * g2) + fig(PRAH, 720, FL + 40, 0.3 + 0.2 * g2, false, { ...NAM, eyeOpen: 1 });
  g += at(lt, 4.2, 720, 100, chip(0, 0, 'भरोसा', MC.blue, 28));
  return g;
}, 0.04);
// 31 many versions: scrolls; fierce Narasimha with Brahma, Shiva, Lakshmi
const E1 = mk((lt) => {
  let g = bgPlain('#fbe6bd', '#d9b36c') + at(lt, 0.2, 480, 66, chip(0, 0, 'कथा के कई रूप', MC.maroon, 28));
  if (lt < 2.5) { [200, 480, 760].forEach((x, i) => { g += at(lt, 0.5 + i * 0.4, x, 160, `<g transform="rotate(${(i - 1) * 6})">${scroll(0, 0, 150, 200, '', [])}</g>`); }); return g; }
  const o = ease(prog(lt, 2.5, 3.2));
  g += rays(560, 240, 420, lt * 3, 14, MC.red, 0.3 * o);
  g += nar(600, FL + 50, 0.52, false, { armF: -70 + sway(lt, 8, 6), armB: -60, eyeOpen: 1 }, 'lion', 0.8 + 0.2 * Math.sin(lt * 7));
  const tr = (k: number) => lt > 6 ? 2 * Math.sin(lt * 30 + k) : 0;
  const bk = ease(prog(lt, 5.2, 8));
  g += `<g transform="translate(${tr(0) - 40 * bk},0)">${fig(BRAHMA, 130, FL + 50, 0.34, false, K(lt, 0, { armF: -110, armB: -90 }))}</g>${at(lt, 3.6, 130, 130, chip(0, 0, 'ब्रह्मा', MC.red, 20))}`;
  g += `<g transform="translate(${tr(1) - 40 * bk},0)">${fig(SHIVA, 260, FL + 50, 0.34, false, K(lt, 1, { armF: -110, armB: -90 }))}</g>${at(lt, 4.2, 260, 130, chip(0, 0, 'शिव', MC.blue, 20))}`;
  g += `<g transform="translate(${tr(2) - 40 * bk},0)">${fig(LAKSH, 380, FL + 50, 0.34, false, K(lt, 2, { armF: -110, armB: -90 }))}</g>${at(lt, 4.8, 380, 130, chip(0, 0, 'लक्ष्मी', MC.pink, 20))}`;
  return g;
}, 0.04);
// 32 Prahlad calms him
const E2 = mk((lt) => {
  let g = bgPlain('#fbe6bd', '#d9b36c') + cloud(140, 100, 1) + cloud(820, 110, 0.9);
  const calm = ease(prog(lt, 4.8, 6));
  g += rays(560, 240, 420, lt * 3, 14, lerp(0, 1, calm) > 0.5 ? '#ffd86a' : MC.red, 0.3);
  g += nar(640, FL + 50, 0.52, false, { armF: lerp(-70, -30, calm), armB: -40, eyeOpen: 1 }, 'lion', 0.8 * (1 - calm));
  g += fig(BRAHMA, 170, FL + 50, 0.36, false, K(lt, 0, { armF: lt > 1 && lt < 3.4 ? -70 : 8 }));
  const px = lerp(260, 470, ease(prog(lt, 2.4, 5.2)));
  g += fig(PRAH, px, FL + 55, 0.26, false, lt > 5 ? { ...NAM, eyeOpen: 1 } : { armF: 8, armB: -6, legSwing: walk(lt, lt < 5.2), eyeOpen: 1 });
  g += at(lt, 0.8, 170, 120, chip(0, 0, 'ब्रह्मा जी', MC.red, 22));
  if (lt > 6.4) { const s = ease(prog(lt, 6.4, 8)); g += rays(560, 300, 200, lt * 3, 10, '#fff3b0', 0.4); }
  return g;
}, 0.04);
// 33 blessing: lap, forgiveness, crown
const E3 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a') + rays(480, 250, 520, lt, 18, '#ffe9a0', 0.4) + glow(480, 250, 220, 0.5);
  g += narSeat(480, FL - 10, 0.55, { armF: -30, armB: -30 }, MC.maroon, 0);
  g += fig(PRAH, 505, FL - 28, 0.24, false, lt < 2.8 ? { armF: 8, armB: -6, eyeOpen: 1 } : { ...NAM, eyeOpen: 1 });
  g += at(lt, 0.9, 480, 66, chip(0, 0, 'क्षमा', MC.pink, 32));
  if (lt > 3.0) g += at(lt, 3.0, 505, FL - 28 - 0.24 * 530, `<path d="M-30,20 L-22,-8 L-10,12 L0,-14 L10,12 L22,-8 L30,20Z" fill="${MC.yellow}" ${S(3)}/>`) + at(lt, 3.4, 720, 130, chip(0, 0, 'राजा प्रह्लाद', MC.red, 26));
  return g;
}, 0.04);
// 34 other texts differ, same core
const E4 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#d9b36c');
  const icons = [`${lotus(0, 40, 0.55)}`, fire(0, 50, 0.5, lt), `<line x1="0" y1="-30" x2="0" y2="50" ${S(8)}/><circle cy="-40" r="22" fill="${MC.yellow}" ${S(4)}/>`];
  const mix = ease(prog(lt, 6.0, 8.4));
  [220, 480, 740].forEach((x, i) => { g += at(lt, 0.4 + i * 0.5, lerp(x, 480, mix), lerp(220, 250, mix), `<g opacity="${1 - 0.6 * mix}"><rect x="-80" y="-110" width="160" height="220" rx="12" fill="${MC.cream}" ${S(4)} transform="rotate(${(i - 1) * 5})"/><g transform="rotate(${(i - 1) * 5})">${icons[i]}</g></g>`); });
  if (lt > 6.8) g += glow(480, 250, 200 * mix, 0.7) + at(lt, 7.0, 480, 250, `<g transform="translate(-60,60)">${fig(PRAH, 0, 0, 0.3, false, { ...NAM })}</g><g transform="translate(60,40)">${nar(0, 80, 0.3, false, K(lt, 0, { armF: -30 }), 'lion')}</g>`);
  g += at(lt, 8.6, 300, 90, chip(0, 0, 'भक्त की रक्षा', MC.blue, 28)) + at(lt, 9.8, 700, 90, chip(0, 0, 'अहंकार का अंत', MC.red, 28));
  return g;
}, 0.03);
// 35 two forms
const E5 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a');
  g += rays(240, 250, 300, lt * 2, 12, MC.red, 0.3) + nar(240, FL + 50, 0.5, false, { armF: -70 + sway(lt, 6, 5), armB: -50, eyeOpen: 1 }, 'lion', 0.9);
  g += glow(720, 260, 160, 0.5) + narSeat(700, FL - 10, 0.46, { armF: -30, armB: -20 }, MC.maroon, 0) + fig(LAKSH, 740, FL - 40, 0.2, false, K(lt, 0, { armF: -30 }));
  g += at(lt, 2.4, 240, 66, chip(0, 0, 'उग्र रूप', MC.red, 28)) + at(lt, 6.6, 720, 66, chip(0, 0, 'लक्ष्मी नरसिंह', MC.pink, 28));
  return g;
}, 0.04);
// 36 Ahobilam
const E6 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(160, 110, 34) + cloud(700, 90, 1);
  g += `<path d="M0,${FL + 10} L200,300 L300,330 L520,160 L700,300 L960,${FL}L960,${H}L0,${H}Z" fill="#a0603a" ${S(5)}/><path d="M520,160 L470,260 L560,250Z" fill="#7a3a22" ${S(3)}/>`;
  g += temple(520, 170, 0.35) + `<path d="M420,${FL + 10} L440,330 L500,330 L520,${FL + 10}Z" fill="#2b170a" opacity=".5"/>`;
  g += at(lt, 0.6, 480, 330, '') + glow(520, 130, 50 * ease(prog(lt, 3, 5)), 0.7);
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'नरसिंह मंदिर', MC.red, 28)) + at(lt, 4.6, 700, 150, chip(0, 0, 'अहोबिलम', MC.maroon, 30));
  g += fig(MAN, 330, FL + 50, 0.3, false, K(lt, 0, { armF: -100, armB: -100 })) + fig(WOMAN, 240, FL + 50, 0.3, false, K(lt, 1, { armF: -100, armB: -100 }));
  return g;
}, 0.04);
// 37 date: Vaishakh shukla chaturdashi
const F1 = mk((lt) => {
  let g = bgNight(lt) + moon(480, 210, 70, 0.08 + 0.1 * Math.min(1, lt / 4));
  g += glow(480, 210, 130, 0.35);
  g += at(lt, 0.6, 480, 90, chip(0, 0, 'वैशाख', MC.saffron, 32)) + at(lt, 2.0, 300, 350, chip(0, 0, 'शुक्ल पक्ष', MC.blue, 28)) + at(lt, 3.2, 660, 350, chip(0, 0, 'चतुर्दशी', MC.red, 28));
  g += `<rect x="0" y="${FL + 20}" width="${W}" height="${H}" fill="#2b170a" opacity=".6"/>` + temple(120, FL + 30, 0.45) + temple(840, FL + 30, 0.45);
  return g;
}, 0.04);
// 38 this year's date
const F2 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#d9b36c') + sunFace(480, 60, 20);
  g += `<g transform="translate(300,${230})" opacity="${prog(lt, 0.2, 0.8)}"><rect x="-130" y="-140" width="260" height="280" rx="18" fill="${MC.cream}" ${S(5)}/><rect x="-130" y="-140" width="260" height="60" rx="18" fill="${MC.red}" ${S(5)}/>${T(0, -92, 'मई', 36, MC.cream)}${T(0, 40, '१८', 110, MC.maroon)}${T(0, 100, '२०२७', 34, INK)}</g>`;
  g += at(lt, 5.4, 700, 160, `<rect x="-120" y="-70" width="240" height="140" rx="14" fill="${MC.cream}" ${S(4)} transform="rotate(4)"/><g transform="rotate(4)">${T(0, -4, '१९ मई', 42, MC.blue)}${T(0, 40, 'कुछ पंचांग', 24, INK, 'Hind')}</g>`);
  g += at(lt, 8.4, 700, 350, book(0, 0, 0.6, 0.4)) + at(lt, 9.0, 700, 440, chip(0, 0, 'अपना पंचांग देखें', MC.green, 22));
  g += at(lt, 0.3, 300, 70, chip(0, 0, 'इस साल', MC.maroon, 26));
  return g;
}, 0.03);
// 39 evening puja
const F3 = mk((lt) => {
  let g = bgDusk(lt, 330, 120) + temple(740, FL - 10, 0.7);
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'शाम की पूजा', MC.saffron, 30));
  g += seated(WOMAN, 300, FL - 10, 0.4, false, K(lt, 0, { armF: -90, armB: -90 }), {}, MC.red) + seated(MAN, 430, FL - 10, 0.4, false, K(lt, 1, { armF: -90, armB: -90 }), {}, MC.red);
  g += diya(220, FL + 40, 0.8, lt) + diya(540, FL + 40, 0.8, lt + 1) + diya(380, FL + 60, 0.8, lt + 2);
  return g;
}, 0.04);
// 40 fasting
const F4 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#d9b36c');
  const a = ease(prog(lt, 0, 4.4)) * Math.PI; g += sunFace(480 + 380 * Math.cos(Math.PI - a), 230 - 140 * Math.sin(a), 30);
  const dusk = ease(prog(lt, 3.4, 5)); g += `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity="${0.4 * dusk}"/>`;
  g += seated(MAN, 380, FL - 10, 0.42, false, K(lt, 0, { armF: -90, armB: -90 }), {}, MC.saffron);
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'दिन भर व्रत', MC.green, 30)) + (lt > 4.6 ? at(lt, 4.6, 640, FL + 20, `<ellipse cx="0" cy="0" rx="60" ry="14" fill="${MC.cream}" ${S(4)}/>${diya(0, -8, 0.7, lt)}`) : '');
  return g;
}, 0.04);
// 41 charity, then bedtime story
const F5 = mk((lt) => {
  let g = lt < 3.7 ? bgPlain('#f8e7bf', '#d9b36c') : bgPlain('#fff0cf', '#e7c98a');
  if (lt < 3.7) {
    g += fig(MAN, 280, FL + 40, 0.42, false, K(lt, 0, { armF: -50 + sway(lt, 6, 3) })) + fig({ ...WOMAN, skin: '#b97a4a' }, 600, FL + 50, 0.36, true, K(lt, 1, { armF: -90 }));
    g += at(lt, 0.6, 440, 200, `<ellipse rx="40" ry="12" cy="20" fill="${MC.cream}" ${S(4)}/><circle cx="-14" cy="6" r="10" fill="${MC.saffron}" ${S(3)}/><circle cx="12" cy="4" r="10" fill="${MC.yellow}" ${S(3)}/>`) + at(lt, 1.4, 440, 90, chip(0, 0, 'दान', MC.green, 32));
  } else {
    g += seated(WOMAN, 300, FL - 10, 0.42, false, K(lt, 0, { armF: -60 + sway(lt, 6, 3) }), {}, MC.pink);
    [[480, FRIEND], [600, { ...FRIEND, dhoti: MC.red }], [720, PRAH]].forEach(([x, o], i) => { g += seated(o, x, FL + 20, 0.24, true, K(lt, i), {}, MC.saffron); });
    g += at(lt, 3.9, 480, 120, chip(0, 0, 'प्रह्लाद की कहानी', MC.blue, 26)) + book(300, 200, 0.45, 0.4);
  }
  return g;
}, 0.04);
// 42 festivals in AP and Telangana
const F6 = mk((lt) => {
  let g = bgPlain('#fbe6bd', '#d9b36c') + cloud(130, 90, 0.9) + cloud(830, 100, 1);
  g += temple(260, FL + 10, 0.8) + temple(700, FL + 10, 0.8);
  for (let i = 0; i < 9; i++) g += `<path d="M${40 + i * 110},60 q55,40 110,0" fill="none" stroke="${INK}" stroke-width="2"/>` + `<path d="M${95 + i * 110},${70} l10,24 l-20,0Z" fill="${i % 2 ? MC.saffron : MC.red}" ${S(2)}/>`;
  g += at(lt, 0.8, 260, 80, chip(0, 0, 'अहोबिलम', MC.maroon, 24)) + at(lt, 3.8, 700, 80, chip(0, 0, 'यादगिरिगुट्टा', MC.maroon, 24));
  g += diya(130, FL + 40, 0.7, lt) + diya(480, FL + 40, 0.7, lt + 1) + diya(830, FL + 40, 0.7, lt + 2);
  g += petals(lt, 11, 16);
  return g;
}, 0.04);
// 43 panakam
const F7 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a') + glow(480, 250, 200, 0.4);
  g += `<g transform="translate(300,${FL})"><path d="M-70,-110 Q-110,-30 -60,0 L60,0 Q110,-30 70,-110Z" fill="#b3541e" ${S(5)}/><rect x="-44" y="-132" width="88" height="26" rx="8" fill="#b3541e" ${S(5)}/><ellipse cx="0" cy="-132" rx="44" ry="10" fill="#e7b25a" ${S(3)}/></g>`;
  g += at(lt, 0.6, 300, 220, chip(0, 0, 'पानकम', MC.saffron, 36));
  g += at(lt, 1.4, 640, 150, `<g>${nar(0, 150, 0.3, false, { armF: -30, armB: -30, eyeOpen: 1 }, 'lion')}</g>`);
  const k = ease(prog(lt, 2.2, 4.4)); g += `<g transform="translate(${lerp(300, 560, k)},${lerp(FL - 140, FL - 90, k)})">${cup(0, 0, 0.7, lt)}</g>`;
  g += lotus(540, FL + 20, 0.7, 1) + lotus(760, FL + 20, 0.7, 1);
  return g;
}, 0.04);
// 44 lesson: ego tower crumbles
const G1 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a') + rays(700, 260, 520, lt, 16, '#ffe9a0', 0.35);
  const c = ease(prog(lt, 2.5, 6.5));
  for (let i = 0; i < 7; i++) { const dx = (i % 2 ? 1 : -1) * c * (30 + i * 12), dy = c * i * 18, rot = c * (i % 2 ? 18 : -18) * (i / 3); g += `<g opacity="${1 - 0.7 * c}" transform="translate(${210 + dx},${FL - 20 - i * 46 + dy}) rotate(${rot})"><rect x="-80" y="-44" width="160" height="44" fill="${i % 2 ? '#5a2a1a' : MC.maroon}" ${S(4)}/></g>`; }
  g += at(lt, 0.5, 210, 60, chip(0, 0, 'अहंकार', MC.maroon, 28));
  g += glow(700, 300, 130, 0.6) + fig(PRAH, 700, FL + 40, 0.38, false, { ...NAM, eyeOpen: blink(lt) }) + at(lt, 4.6, 700, 90, chip(0, 0, 'सच्ची भक्ति', MC.blue, 28)) + lotus(560, FL + 40, 0.6, 1);
  return g;
}, 0.04);
// 45 next story teaser: Shani
const H1 = mk((lt) => {
  let g = bgNight(lt) + at(lt, 0.2, 480, 66, chip(0, 0, 'अगली कहानी', MC.yellow, 30));
  g += sunFace(300, 250, 44 + 2 * Math.sin(lt * 2)) + glow(300, 250, 120, 0.4);
  g += fade(prog(lt, 3.8, 4.6), fig(CHHAYA, 640, FL + 40, 0.42, true, K(lt, 0, { armF: -40 })) + at(lt, 4.8, 640, 120, chip(0, 0, 'छाया', MC.blue, 24)));
  g += at(lt, 1.6, 300, 120, chip(0, 0, 'सूर्य देव', MC.saffron, 22));
  return g;
}, 0.04);
const H2 = mk((lt) => {
  let g = bgNight(lt) + `<path d="M0,${H} L0,${FL - 20} L200,${FL - 20} L360,330 L520,${FL - 20} L960,${FL - 20} L960,${H}Z" fill="#2a2338" ${S(4)}/>`;
  const shake = lt > 3.4 ? 3 * Math.sin(lt * 40) * clamp(1 - (lt - 3.4) / 3) : 0;
  g += `<g transform="translate(${shake},0)"><path d="M250,${FL - 20} L360,330 L470,${FL - 20}Z" fill="#4a3a5a" ${S(4)}/></g>`;
  g += `<g transform="translate(700,${FL - 20 - 80})">${crow(0, 40, 0.8, lt)}</g>` + fig(SHANI, 700, FL - 70, 0.34, true, K(lt, 0, { armF: -20, armB: -20 }));
  g += glow(740, 290, 40 + 10 * Math.sin(lt * 3), 0.3) + at(lt, 1.0, 700, 70, T(0, 0, '?', 80, MC.yellow));
  if (lt > 3.4) g += `<path d="M640,260 L420,330" stroke="${MC.red}" stroke-width="${3 + 2 * Math.sin(lt * 9)}" opacity=".6"/>`;
  g += at(lt, 3.6, 480, 80, chip(0, 0, 'शनि जयंती', MC.yellow, 40));
  return g;
}, 0.04);
// 46 comment question
const H3 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#d9b36c') + glow(480, 250, 240, 0.5) + diya(130, FL + 50, 0.9, lt) + diya(830, FL + 50, 0.9, lt + 1);
  g += seated(WOMAN, 330, FL - 10, 0.44, false, K(lt, 0, { armF: -60 + sway(lt, 6, 3) }), {}, MC.pink) + seated(PRAH, 500, FL + 30, 0.28, true, K(lt, 1, { armF: 8 }), {}, MC.saffron) + book(330, 190, 0.5, 0.4);
  g += at(lt, 1.0, 640, 150, `<g><rect x="-80" y="-50" width="160" height="90" rx="30" fill="${MC.cream}" ${S(4)}/><path d="M-30,40 L-50,70 L0,40Z" fill="${MC.cream}" ${S(4)}/>${T(0, 22, '...', 56, MC.red)}</g>`) + at(lt, 3.0, 640, 260, chip(0, 0, 'कमेंट में बताइए', MC.red, 26));
  return g;
}, 0.04);
// 47 jai
const H4 = mk((lt) => {
  let g = bgPlain('#fff0cf', '#e7c98a') + rays(480, 240, 560, lt, 20, '#ffd86a', 0.45) + glow(480, 250, 240, 0.6);
  g += nar(480, FL + 50, 0.62, false, { armF: -60 + sway(lt, 5, 3), armB: -50, eyeOpen: blink(lt) }, 'lion', 0.1);
  g += at(lt, 0.6, 480, 70, T(0, 0, 'जय श्री नरसिंह भगवान', 46, MC.red)) + petals(lt, 7, 30);
  return g;
}, 0.04);

const LIST: [number, number, any][] = [
  [0, 9.27, A1], [9.27, 16.29, A2], [16.29, 26.16, A3], [26.16, 34.16, A4], [34.16, 45.0, A5], [45.0, 57.72, A6], [57.72, 66.96, A7],
  [66.96, 76.0, A8], [76.0, 83.25, A9], [83.25, 90.88, A10], [90.88, 103.06, A11], [103.06, 115.44, A12], [115.44, 127.2, A13],
  [127.2, 133.33, A14], [133.33, 144.44, A15],
  [144.44, 158.0, B1], [158.0, 172.0, B2], [172.0, 186.0, B3], [186.0, 200.0, B4], [200.0, 221.22, B5],
  [221.22, 231.82, C1], [231.82, 241.63, C2], [241.63, 250.82, C3], [250.82, 261.19, C4], [261.19, 266.09, C5], [266.09, 278.77, C6],
  [278.77, 289.2, C7], [289.2, 294.69, C8], [294.69, 302.03, D1], [302.03, 307.55, D1b], [307.55, 314.82, D2], [314.82, 320.08, D3],
  [320.08, 324.62, D4], [324.62, 333.85, D5], [333.85, 340.56, D6], [340.56, 347.85, D7], [347.85, 359.12, E1], [359.12, 368.46, E2],
  [368.46, 374.34, E3], [374.34, 386.82, E4], [386.82, 396.74, E5], [396.74, 407.21, E6], [407.21, 413.37, F1], [413.37, 425.51, F2],
  [425.51, 431.56, F3], [431.56, 437.13, F4], [437.13, 445.69, F5], [445.69, 454.72, F6], [454.72, 459.86, F7], [459.86, 468.05, G1],
  [468.05, 477.03, H1], [477.03, 484.15, H2], [484.15, 491.13, H3], [491.13, 495.0, H4],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
