// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, bowShape, sunFace, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, chip, pop, xdefs, rnd, blink, sway,
  KRISH, ARJ, YUDH, MUNI, QUEEN, MAN, WOMAN,
  conch, book, frame, bgCourt, bgBattle, army, bgForest, bgNight, bgPlain, bgWater, diya, bubble, badge,
} from './mb3';
import { RAM, LAX, SITA, plough, ox } from './mb2';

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
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };

// ---- cast for this episode ----
const RAV = { skin: '#2f6b5e', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: INK };
const HANU = { skin: '#e8a24a', crown: 'king', dhoti: MC.red, uttariya: MC.yellow };
const SUGR = { skin: '#c98a3a', crown: 'king', dhoti: MC.green, uttariya: MC.saffron };
const ANGAD = { skin: '#d7a14a', crown: 'king', dhoti: MC.blue, uttariya: MC.yellow };
const VIBH = { skin: '#4a8a86', crown: 'king', dhoti: MC.white, uttariya: MC.blue };
const KUMB = { skin: '#2f5b6e', crown: 'king', beard: true, dhoti: '#5a2a6a', uttariya: INK };
const MEGH = { skin: '#2f6b8e', crown: 'king', dhoti: MC.red, uttariya: INK };
const MANDO = { female: true, skin: '#6fa59a', crown: 'king' };
const DURGA = { female: true, skin: '#f0b27a', crown: 'king' };
const LAKSH = { female: true, skin: '#f3c38d', crown: 'king' };
const MAHISH = { skin: '#5a2a6a', crown: 'king', beard: true, dhoti: INK, uttariya: MC.red };
const AGAST = { ...MUNI, skin: '#c98a5a', uttariya: MC.yellow };
const MATALI = { ...MAN, skin: '#e2a46e', dhoti: MC.blue, uttariya: MC.yellow, crown: 'king' };

const gada = `<g transform="translate(9,-185)"><line x1="0" y1="-60" x2="0" y2="40" ${S(9)}/><line x1="0" y1="-60" x2="0" y2="40" stroke="#8a5a2b" stroke-width="5"/><circle cx="0" cy="-86" r="34" fill="${MC.yellow}" ${S(4)}/></g>`;
const tail = (x, y, s, t = 0) => `<path d="M${x},${y} q${-50 * s},${10 * s} ${-70 * s},${-60 * s - 14 * Math.sin(t * 4)} q${-10 * s},${-40 * s} ${20 * s},${-60 * s}" fill="none" stroke="${MC.saffron}" stroke-width="${10 * s}" stroke-linecap="round"/>`;
const arrow = (x1: number, y1: number, x2: number, y2: number) => { const a = Math.atan2(y2 - y1, x2 - x1) * 180 / Math.PI; return `<g transform="translate(${x2},${y2}) rotate(${a})"><line x1="-90" y1="0" x2="0" y2="0" stroke="#8a5a2b" stroke-width="5" stroke-linecap="round"/><path d="M0,-8 L18,0 L0,8Z" fill="#cfd6dc" ${S(2)}/><path d="M-90,-8 L-76,0 L-90,8Z" fill="${MC.red}" ${S(2)}/></g>`; };
const tenHeads = (x: number, y: number, s: number, o: any, t = 0, n = 10, regrow = 1) => {
  let g = '';
  for (let i = 0; i < n; i++) {
    const row = i < 5 ? 0 : 1, k = row ? i - 5 : i, cnt = row ? 5 : 5;
    const hx = x + (k - 2) * 34 * s * 1.3 + (row ? 17 * s * 1.3 : 0), hy = y - (row ? 70 : 24) * s - 14 * s + 3 * Math.sin(t * 3 + i);
    const sc = 1; const op = i === 9 ? regrow : 1;
    g += `<g opacity="${op}" transform="translate(${hx},${hy}) scale(${s * 0.9})"><circle r="26" fill="${o.skin}" ${S(3)}/><path d="M-22,-10 L-14,-34 L-4,-14 L4,-36 L14,-14 L22,-30 L24,-6Z" fill="${MC.saffron}" ${S(2)}/><circle cx="-8" cy="0" r="3.5" fill="${INK}"/><circle cx="9" cy="0" r="3.5" fill="${INK}"/><path d="M-9,14 Q0,20 9,14" fill="none" ${S(2)}/></g>`;
  }
  return g;
};
const horns = (x: number, y: number, s: number) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-14,-470 Q-70,-500 -50,-570 Q-30,-520 -2,-488Z" fill="${MC.cream}" ${S(4)}/><path d="M26,-470 Q86,-500 70,-570 Q46,-520 14,-488Z" fill="${MC.cream}" ${S(4)}/></g>`;
const flame = (x: number, y: number, s: number, t: number) => { const k = 1 + 0.1 * Math.sin(t * 14); return `<g transform="translate(${x},${y}) scale(${s})"><circle cx="0" cy="-60" r="${70 * k}" fill="url(#fireg)"/><path d="M0,${-130 * k} C34,-90 38,-56 0,-20 C-38,-56 -34,-90 0,${-130 * k}Z" fill="${MC.saffron}" ${S(3)}/><path d="M0,${-95 * k} C16,-72 16,-50 0,-36 C-16,-50 -16,-72 0,${-95 * k}Z" fill="${MC.yellow}"/></g>`; };
const effigy = (x: number, y: number, s: number, o: any, lt: number, burn = 0) =>
  `<g><rect x="${x - 6 * s}" y="${y - 520 * s}" width="${12 * s}" height="${520 * s}" fill="#8a5a2b" ${S(3)}/>` + fig({ ...o, dhoti: MC.red }, x, y, s, false, { armF: -90, armB: -90, eyeOpen: 1 }, o === RAV ? {} : {}) +
  (o === RAV ? tenHeads(x, y - 450 * s, s * 1.1, o, lt) : '') + (burn > 0 ? flame(x, y - 30 * s, s * 3 * burn, lt) + flame(x - 20 * s, y - 220 * s, s * 2.6 * burn, lt + 1) + flame(x + 20 * s, y - 330 * s, s * 2 * burn, lt + 2) : '') + `</g>`;
const elephant = (x: number, y: number, s: number, t: number, devi = true) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})">`;
  [-70, -35, 40, 75].forEach((lx, i) => { g += `<rect x="${lx - 14}" y="-80" width="28" height="${80 + 6 * Math.sin(t * 5 + i * 1.6)}" fill="#8f98a3" ${S(4)}/>`; });
  g += `<ellipse cx="0" cy="-130" rx="120" ry="70" fill="#a3acb7" ${S(5)}/><path d="M110,-170 Q170,-200 175,-130 Q180,-60 150,-20 Q140,-10 134,-30 Q150,-80 140,-120 Q120,-130 100,-110Z" fill="#a3acb7" ${S(5)}/><ellipse cx="120" cy="-150" rx="30" ry="38" fill="#8f98a3" ${S(4)}/><circle cx="160" cy="-150" r="5" fill="${INK}"/><path d="M150,-110 Q190,-80 200,-60" fill="none" ${S(6)}/>`;
  g += `<path d="M-100,-170 L100,-170 L90,-80 L-90,-80Z" fill="${MC.red}" ${S(4)}/><rect x="-100" y="-130" width="200" height="22" fill="url(#tri)"/>`;
  if (devi) g += `<rect x="-60" y="-250" width="120" height="84" rx="10" fill="${MC.yellow}" ${S(4)}/><path d="M-70,-250 L0,-310 L70,-250Z" fill="${MC.saffron}" ${S(4)}/>` + fig(DURGA, 0, -166, 0.2, false, { armF: -40, armB: -40, eyeOpen: 1 });
  return g + `</g>`;
};
const durgaArms = (x: number, y: number, s: number, t: number) => {
  let g = '';
  for (let i = 0; i < 8; i++) { const a = (-70 + i * 20) * Math.PI / 180 - Math.PI / 2 + 0.0; const ang = -160 + i * 20 + 3 * Math.sin(t * 2 + i); const r = 150 * s; const ex = x + r * Math.cos(ang * Math.PI / 180), ey = y + r * Math.sin(ang * Math.PI / 180);
    g += `<line x1="${x}" y1="${y}" x2="${ex}" y2="${ey}" stroke="${MC.skin}" stroke-width="${12 * s}" stroke-linecap="round"/><line x1="${x}" y1="${y}" x2="${ex}" y2="${ey}" stroke="${INK}" stroke-width="1.5"/><circle cx="${ex}" cy="${ey}" r="${9 * s}" fill="${[MC.yellow, MC.pink, MC.cream, MC.saffron][i % 4]}" ${S(2)}/>`; }
  return g;
};
const lotusBowl = (x: number, y: number, s: number, n: number) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,-30 Q0,30 110,-30 L90,20 Q0,70 -90,20Z" fill="${MC.maroon}" ${S(4)}/><rect x="-100" y="-26" width="200" height="14" fill="url(#tri)"/>`;
  for (let i = 0; i < n; i++) { const lx = -70 + (i % 5) * 35, ly = -40 - Math.floor(i / 5) * 14; g += lotus(lx, ly, 0.2, 1); }
  return g + `</g>`;
};
const crowd = (lt: number, y: number, s: number, cols: any[], x0 = 60, dx = 70, n = 13, flip = false) => { let g = ''; for (let i = 0; i < n; i++) g += fig(cols[i % cols.length], x0 + i * dx, y + (i % 2) * 14, s, flip, { armF: 8 + (i % 3 === 0 ? -70 + 14 * Math.sin(lt * 5 + i) : 0), armB: -6, eyeOpen: blink(lt + i) }); return g; };
const PPL = [MAN, WOMAN, { ...MAN, uttariya: MC.red }, { ...WOMAN, skin: '#eab88a' }, { ...MAN, beard: true }];

// 1 (0–7.68) temple at night: 108 lotuses, one short
const S1 = mk((lt) => {
  let g = bgNight(lt) + temple(700, FL - 20, 0.55) + glow(700, 250, 200, 0.4);
  g += fig(RAM, 210, FL + 40, 0.5, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  g += lotusBowl(430, FL + 20, 1.1, Math.floor(clamp(lt / 2.6) * 20));
  g += at(lt, 0.3, 120, 110, badge(0, 0, '१०८', 'नीले कमल', MC.blue, 0.65));
  if (lt > 3.67) { const b = 0.5 + 0.5 * Math.sin(lt * 6); g += at(lt, 3.67, 560, 300, `<g opacity="${0.5 + 0.4 * b}"><circle r="34" fill="none" stroke="${MC.cream}" stroke-width="5" stroke-dasharray="6 8"/>${T(0, 12, '?', 36, MC.cream, 'Hind')}</g>`); g += at(lt, 3.9, 560, 245, `<path d="M0,-26 L0,0 M-12,-14 L0,0 L12,-14" stroke="${MC.red}" stroke-width="6" fill="none" stroke-linecap="round"/>`); }
  return g;
});
// 2 (7.68–20.36) Ram offers his eye
const S2 = mk((lt) => {
  let g = bgNight(lt) + glow(700, 260, 240, 0.35) + temple(780, FL - 20, 0.5);
  const sc = 0.62, x = 360, y = FL + 60, hy = y - 414 * sc;
  const a = ease(prog(lt, 0.3, 3.2));
  g += fig(RAM, x, y, sc, false, { armF: lerp(8, -75, a), armB: lerp(-6, -30, a), eyeOpen: blink(lt), headTilt: -4 * a });
  g += arrow(x + 130 - 30 * ease(prog(lt, 3, 7)), hy + 80 - 54 * a, x + 70 - 36 * ease(prog(lt, 3, 7)), hy - 6 + 6 * a);
  g += lotusBowl(130, FL + 40, 0.9, 20);
  g += glow(x + 18, hy - 2, 24 * (0.6 + 0.4 * Math.sin(lt * 5)), 0.7 * a);
  g += at(lt, 4.64, 560, 100, chip(0, 0, 'कमल-नयन', MC.blue, 28));
  if (lt > 7.0) g += at(lt, 7.1, 800, 100, chip(0, 0, 'बंगाल की कथा', MC.saffron, 22));
  return g;
});
// 3 (20.36–25.65) title
const S3 = mk((lt) => {
  let g = bgPlain('#fbe3b0') + sunFace(480, 120, 52 + 2 * Math.sin(lt * 2));
  g += fig(RAM, 240, FL + 40, 0.5, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185) rotate(-90)"><g transform="translate(0,-108)">${bowShape(330, 110)}</g></g>` });
  g += fig(LAX, 720, FL + 40, 0.46, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 3.83, 480, 330, T(0, 0, 'दशहरा', 78, MC.red));
  return g + petals(lt, 5, 18);
});
// 4 (25.65–36.16) exile
const S4 = mk((lt) => {
  let g = bgForest(lt);
  const p = ease(prog(lt, 0, 9));
  g += fig(RAM, lerp(-60, 560, p), FL + 50, 0.46, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 9), eyeOpen: blink(lt) });
  g += fig(SITA, lerp(-200, 420, p), FL + 50, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(LAX, lerp(-330, 290, p), FL + 50, 0.42, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 9, 2), eyeOpen: blink(lt) });
  g += at(lt, 2.5, 480, 80, chip(0, 0, '१४ साल वनवास', MC.green, 26));
  return g;
});
// 5 (36.16–40.59) abduction
const S5 = mk((lt) => {
  let g = bgForest(lt);
  const x = lerp(900, 100, ease(prog(lt, 1.4, 4.2))), y = lerp(FL + 20, 150, ease(prog(lt, 1.8, 4.2)));
  if (lt < 1.8) g += fig(SITA, 520, FL + 50, 0.44, false, { armF: -40, armB: -6 }) + fig(RAV, 740, FL + 50, 0.5, true, { armF: -40, armB: -6, eyeOpen: blink(lt) });
  if (lt >= 1.4) g += chariot(x, y, 0.55, lt) + fig(RAV, x + 40, y - 80, 0.3, true, { armF: 8, armB: -6 }) + fig(SITA, x - 40, y - 80, 0.28, false, { armF: -100, armB: -100, eyeOpen: 0.2 });
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'छल', MC.red, 28));
  return g;
});
// 6 (40.59–51.86) Ravana: scholar, strong, ten heads, boon
const S6 = mk((lt) => {
  let g = bgPlain('#e4efe6', '#9aa7a0') + glow(480, 230, 230, 0.4);
  g += tenHeads(480, FL - 160, 1.25, RAV, lt, 10, 1);
  g += fig(RAV, 480, FL + 70, 0.52, false, { armF: lt > 8 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 170, 120, chip(0, 0, 'विद्वान', MC.blue, 24)) + at(lt, 1.8, 170, 180, chip(0, 0, 'शक्तिशाली', MC.red, 24));
  g += at(lt, 3.3, 800, 100, badge(0, 0, '१०', 'सिर', MC.maroon, 0.62));
  g += at(lt, 6.8, 800, 330, chip(0, 0, 'वरदान', MC.saffron, 24));
  if (lt > 7.2) g += at(lt, 7.2, 800, 400, `<g>${fig({ skin: MC.skin, crown: 'king', dhoti: MC.white }, -50, 40, 0.18, false, { armF: -70, armB: -6 })}${fig({ skin: '#5a2a6a', crown: 'king', dhoti: MC.red }, 50, 40, 0.18, true, { armF: -70, armB: -6 })}<path d="M-90,-20 L90,20 M90,-20 L-90,20" stroke="${MC.red}" stroke-width="7" stroke-linecap="round" opacity=".8"/></g>`);
  return g;
});
// 7 (51.86–58.88) friendship with Sugriv, Hanuman
const S7 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(RAM, 330, FL + 50, 0.48, false, { armF: lt > 2 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(SUGR, 600, FL + 50, 0.44, true, { armF: lt > 2 ? -60 : 8, armB: -6, eyeOpen: blink(lt + 1) });
  const hx = lerp(1000, 820, ease(prog(lt, 0.4, 2)));
  g += `<g>${tail(hx + 34, FL - 90, 0.7, lt)}${fig(HANU, hx, FL + 50, 0.46, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 2) })}</g>`;
  if (lt > 2.6) for (let i = 0; i < 8; i++) g += fade(prog(lt, 2.6 + i * 0.12, 3 + i * 0.12), fig(HANU, 40 + i * 52, FL + 100 + (i % 2) * 8, 0.18, false, { armF: 8, armB: -6 }, { skin: i % 2 ? '#e8a24a' : '#c98a3a' }));
  g += at(lt, 0.5, 480, 90, chip(0, 0, 'वानर सेना', MC.saffron, 26));
  if (lt > 4.3) g += at(lt, 4.3, 820, 170, chip(0, 0, 'हनुमान जी', MC.red, 24));
  return g;
});
// 8 (58.88–64.75) Ashok Vatika
const S8 = mk((lt) => {
  let g = bgPlain('#e8f0d8', '#b9a35f') + tree(150, FL + 10, 0.9) + tree(820, FL + 10, 0.8) + bird(500, 100, 0.5, Math.sin(lt * 5));
  g += at(lt, 0.2, 480, 60, chip(0, 0, 'अशोक वाटिका', MC.green, 26));
  g += seated(SITA, 340, FL - 20, 0.44, false, { armF: 8, armB: -6, headTilt: 12, eyeOpen: blink(lt) }, {}, MC.green);
  const hx = lerp(1000, 660, ease(prog(lt, 0.3, 2.2)));
  g += `<g>${tail(hx + 34, FL - 90, 0.7, lt)}${fig(HANU, hx, FL + 40, 0.44, true, { armF: lt > 2.8 ? -80 : 8, armB: -6, legSwing: walk(lt, lt < 2.2), eyeOpen: blink(lt) })}</g>`;
  if (lt > 2.9) { const k = ease(prog(lt, 2.9, 5.2)); g += `<g transform="translate(${lerp(640, 400, k)},${lerp(FL - 190, FL - 150, k) - 60 * Math.sin(Math.PI * k)})"><circle r="14" fill="none" stroke="${MC.yellow}" stroke-width="7"/>${glow(0, 0, 26, 0.8)}</g>`; }
  return g;
});
// 9 (64.75–71.90) Hanuman reports; bridge over sea
const S9 = mk((lt) => {
  let g = '';
  if (lt < 3.6) {
    g += bgForest(lt) + fig(RAM, 560, FL + 50, 0.48, true, { armF: -30, armB: -6, eyeOpen: blink(lt) });
    g += `<g>${tail(190, FL - 90, 0.7, lt)}${fig(HANU, 230, FL + 50, 0.46, false, { armF: lt > 1 ? -70 + sway(lt, 8, 4) : 8, armB: -6, eyeOpen: blink(lt) })}</g>`;
    g += at(lt, 1.0, 250, 110, bubble(0, 0, 'सीता जी मिलीं', 240, 24)) ;
  } else {
    g += bgWater(lt);
    for (let i = 0; i < 12; i++) { const k = ease(prog(lt, 3.7 + i * 0.22, 4.3 + i * 0.22)); g += `<g transform="translate(${60 + i * 72},${lerp(180, 322, k)})" opacity="${k}"><ellipse rx="40" ry="16" fill="#8f98a3" ${S(3)}/>${i % 3 === 0 ? `<text y="6" text-anchor="middle" font-family="NSB" font-weight="800" font-size="16" fill="${MC.red}">राम</text>` : ''}</g>`; }
    g += `<rect x="0" y="${FL - 30}" width="${W}" height="140" fill="#c9a25e"/>`;
    if (lt > 5.5) for (let i = 0; i < 5; i++) g += fig(HANU, 80 + i * 150 + (lt - 5.5) * 60, 330, 0.2, false, { armF: 8, armB: -6, legSwing: walk(lt, true, i) }, { skin: i % 2 ? '#e8a24a' : '#c98a3a' });
    g += at(lt, 3.8, 480, 70, chip(0, 0, 'समुद्र पर सेतु', MC.blue, 26));
  }
  return g;
});
// 10 (71.90–77.26) Ram sends Angad
const S10 = mk((lt) => {
  let g = bgForest(lt);
  g += fig(RAM, 330, FL + 50, 0.5, false, { armF: lt > 1.2 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  const ax = lerp(660, 820, ease(prog(lt, 2.8, 5)));
  g += fig(ANGAD, ax, FL + 50, 0.44, lt < 2.8 ? true : false, { armF: 8, armB: -6, legSwing: walk(lt, lt > 2.8), eyeOpen: blink(lt) });
  g += at(lt, 0.6, 480, 80, chip(0, 0, 'आख़िरी कोशिश', MC.red, 26)) + at(lt, 2.6, 700, 215, chip(0, 0, 'अंगद — दूत', MC.green, 22));
  return g;
});
// 11 (77.26–89.12) Angad in Ravana's court
const S11 = mk((lt) => {
  let g = bgCourt(lt);
  g += tenHeads(760, FL - 150, 1.0, RAV, lt);
  g += seated(RAV, 760, FL - 20, 0.46, true, { armF: 8, armB: -6, headTilt: lt > 9.4 ? -10 + 10 * Math.sin(lt * 14) : 0, eyeOpen: blink(lt) }, {}, MC.maroon);
  g += fig(ANGAD, 340, FL + 50, 0.46, false, { armF: lt > 1 && lt < 9 ? -70 + sway(lt, 8, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 1.0, 340, 110, chip(0, 0, 'संदेश', MC.blue, 26));
  if (lt > 5) g += at(lt, 5, 340, 175, chip(0, 0, 'सीता लौटाओ', MC.green, 22)) + at(lt, 7, 520, 130, chip(0, 0, 'युद्ध टलेगा', MC.saffron, 22));
  if (lt > 9.4) g += at(lt, 9.4, 760, 80, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`) ;
  return g;
});
// 12 (89.12–95.27) war, Kumbhkarna falls
const S12 = mk((lt) => {
  let g = bgBattle(lt) + army(-1, lt, FL - 40, 6) + army(1, lt, FL - 40, 6);
  const fall = ease(prog(lt, 3.0, 4.4));
  g += `<g transform="translate(640,${FL + 60}) rotate(${-82 * fall} 0 0)">${fig(KUMB, 0, 0, 0.8, false, { armF: lt < 3 ? -60 + 10 * Math.sin(lt * 6) : 8, armB: -6, eyeOpen: fall > 0.5 ? 0.1 : 1 })}</g>`;
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'कुंभकर्ण', MC.maroon, 26));
  if (lt > 4.4) g += glow(460, FL + 20, 70 * prog(lt, 4.4, 5), 0.6);
  return g;
});
// 13 (95.27–101.84) Meghnad vs Lakshman
const S13 = mk((lt) => {
  let g = bgBattle(lt, 'storm');
  g += fig(LAX, 250, FL + 60, 0.5, false, { armF: lt > 3 ? -40 : -70, armB: -40, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185) rotate(-90)"><g transform="translate(0,-108)">${bowShape(330, 110)}</g></g>` });
  const fall = ease(prog(lt, 4.0, 5.5));
  g += `<g transform="translate(700,${FL + 60 - 0}) rotate(${70 * fall})">${fig(MEGH, 0, 0, 0.5, true, { armF: -50, armB: -30, eyeOpen: fall > 0.5 ? 0.1 : 1 })}</g>`;
  if (lt > 3 && lt < 4.4) g += arrow(260 + (lt - 3) * 360, 255, 330 + (lt - 3) * 360, 255);
  g += at(lt, 0.5, 700, 110, chip(0, 0, 'मेघनाद · इंद्रजीत', MC.maroon, 24)) + at(lt, 2.2, 250, 110, chip(0, 0, 'लक्ष्मण', MC.green, 24));
  return g;
});
// 14 (101.84–111.80) Vibhishan
const S14 = mk((lt) => {
  let g = bgCourt(lt);
  if (lt < 5.8) {
    g += seated(RAV, 740, FL - 20, 0.46, true, { armF: 8, armB: -6, headTilt: -8, eyeOpen: blink(lt) }, {}, MC.maroon) + tenHeads(740, FL - 150, 1.0, RAV, lt);
    g += fig(VIBH, 330, FL + 50, 0.46, false, { armF: -70 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt) });
    g += at(lt, 0.4, 330, 100, chip(0, 0, 'विभीषण', MC.blue, 26));
  } else {
    g = bgForest(lt) + fig(RAM, 700, FL + 50, 0.48, true, { armF: -40, armB: -6, eyeOpen: blink(lt) });
    const vx = lerp(100, 520, ease(prog(lt, 6, 8.8)));
    g += fig(VIBH, vx, FL + 50, 0.46, false, { armF: lt > 8.8 ? -100 : 8, armB: lt > 8.8 ? -100 : -6, legSwing: walk(lt, lt < 8.8), eyeOpen: blink(lt) });
    g += at(lt, 6.2, 480, 90, chip(0, 0, 'राम की शरण', MC.green, 26));
  }
  return g;
});
// 15 (111.80–120.10) final day, face to face
const S15 = mk((lt) => {
  let g = bgBattle(lt) + army(-1, lt, FL - 40, 5) + army(1, lt, FL - 40, 5);
  g += at(lt, 0.2, 400, 55, chip(0, 0, 'आख़िरी दिन', MC.red, 30));
  g += fig(RAM, 260, FL + 60, 0.52, false, { armF: lt > 2 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  g += chariot(690, FL + 40, 0.9, lt) + tenHeads(690, FL - 120, 0.9, RAV, lt) + fig(RAV, 700, FL - 50, 0.4, true, { armF: -50, armB: -30, eyeOpen: blink(lt) });
  if (lt > 5) g += at(lt, 5.1, 260, 140, chip(0, 0, 'पैदल', MC.green, 24)) + at(lt, 6.6, 690, 130, chip(0, 0, 'रथ पर', MC.maroon, 24));
  return g;
});
// 16 (120.10–124.96) Indra's chariot, Matali
const S16 = mk((lt) => {
  let g = bgBattle(lt) + cloud(150, 110, 1, '#fff') + cloud(800, 90, 1.1, '#fff');
  const x = lerp(1100, 560, ease(prog(lt, 0.2, 2.4))), y = FL - 20 - 40 * (1 - ease(prog(lt, 0.2, 2.4)));
  g += glow(x, y - 150, 190, 0.5) + horse(x + 210 * 0.9, y, 0.7, lt) + chariot(x, y, 0.9, lt) + fig(MATALI, x + 40, y - 105, 0.34, false, { armF: -40, armB: -30, eyeOpen: blink(lt) });
  g += fig(RAM, 190, FL + 60, 0.52, false, { armF: lt > 2.6 ? -90 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 1.6, 800, 270, chip(0, 0, 'इंद्र का रथ', MC.blue, 24)) + at(lt, 3.1, 600, 60, chip(0, 0, 'सारथी मातलि', MC.green, 22));
  return g;
});
// 17 (124.96–138.38) Agastya, Aditya Hridayam
const S17 = mk((lt) => {
  let g = bgBattle(lt) + glow(480, 160, 100 + 130 * ease(prog(lt, 4.9, 7.5)), 0.2 + 0.7 * ease(prog(lt, 4.9, 7.5)));
  const ax = lerp(1000, 640, ease(prog(lt, 0.2, 2.6)));
  g += fig(AGAST, ax, FL + 50, 0.48, true, { armF: lt > 3 ? -70 + sway(lt, 8, 3) : 8, armB: -6, legSwing: walk(lt, lt < 2.6), eyeOpen: blink(lt) });
  g += fig(RAM, 300, FL + 60, 0.52, false, { armF: lt > 8.5 ? -100 : 8, armB: lt > 8.5 ? -100 : -6, eyeOpen: lt > 8.5 ? 0.1 : blink(lt) });
  g += at(lt, 0.8, 800, 110, chip(0, 0, 'ऋषि अगस्त्य', MC.saffron, 24));
  if (lt > 4.9) g += sunFace(480, 170, 36 + 4 * Math.sin(lt * 2));
  if (lt > 5.0) g += at(lt, 5.0, 480, 60, chip(0, 0, 'आदित्य हृदयम्', MC.red, 26));
  if (lt > 9.3) { g += glow(300, FL - 150, 90 * prog(lt, 9.3, 11), 0.8); }
  return g;
});
// 18 (138.38–143.54) heads regrow
const S18 = mk((lt) => {
  let g = bgBattle(lt, 'storm') + fig(RAM, 200, FL + 60, 0.5, false, { armF: -40, armB: -30, eyeOpen: blink(lt) });
  g += fig(RAV, 640, FL + 60, 0.54, true, { armF: -50, armB: -30, eyeOpen: blink(lt) });
  const cut = (lt % 1.8) < 0.9;
  g += tenHeads(640, FL - 140, 1.2, RAV, lt, 10, 1);
  for (let i = 0; i < 3; i++) { const k = (lt * 1.1 + i * 0.33) % 1; g += `<g transform="translate(${640 - 60 + i * 60},${150 + 250 * k * k}) rotate(${k * 200})" opacity="${1 - k}"><circle r="20" fill="${RAV.skin}" ${S(3)}/></g>`; }
  g += glow(640, 130, 60 + 20 * Math.sin(lt * 8), 0.5);
  g += arrow(300 + 20 * lt, 210, 360 + 20 * lt, 210);
  return g;
});
// 19 (143.54–151.22) Brahmastra
const S19 = mk((lt) => {
  let g = bgBattle(lt, 'storm');
  const fl = prog(lt, 0.4, 2.6);
  g += fig(RAM, 220, FL + 60, 0.54, false, { armF: lerp(-20, -80, fl), armB: lerp(-6, -40, fl), eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185) rotate(-90)"><g transform="translate(0,-108)">${bowShape(330, 110)}</g></g>` });
  g += glow(300, 260, 60 * fl + 8, 0.9 * fl);
  const k = ease(prog(lt, 2.7, 3.7));
  if (lt > 2.7 && lt < 4.4) g += arrow(300 + 330 * k, 260, 380 + 330 * k, 260) + glow(380 + 330 * k, 260, 40, 0.9);
  const fall = ease(prog(lt, 3.9, 5.6));
  g += `<g transform="translate(520,${FL + 60}) rotate(${80 * fall})">${tenHeads(0, -410 * 0.54, 1.2, RAV, lt, 10, 1)}${fig(RAV, 0, 0, 0.54, true, { armF: -50, armB: -30, eyeOpen: fall > 0.5 ? 0.1 : 1 })}</g>`;
  if (lt > 3.9) g += `<circle cx="690" cy="260" r="${40 + 220 * prog(lt, 3.9, 4.6)}" fill="url(#flash)" opacity="${1 - prog(lt, 4.0, 5)}"/>`;
  if (lt > 5.5) g += at(lt, 5.6, 480, 90, chip(0, 0, 'अधर्म का अंत', MC.red, 28)) + glow(480, 250, 220 * prog(lt, 5.6, 7), 0.4);
  return g;
});
// 20 (151.22–158.35) Mandodari
const S20 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(MANDO, 330, FL + 50, 0.46, false, { armF: lt > 1.5 ? -70 + sway(lt, 8, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 330, 100, chip(0, 0, 'मंदोदरी', MC.blue, 26));
  const turn = lt > 3.8;
  g += tenHeads(680, FL - 150, 1.0, RAV, lt) + fig(RAV, 680, FL + 50, 0.5, !turn ? true : false, { armF: turn ? -80 : 8, armB: -6, headTilt: turn ? 0 : 0, eyeOpen: blink(lt) });
  if (lt > 4.2) g += at(lt, 4.2, 560, 120, chip(0, 0, 'अहंकार', MC.maroon, 28)) + petals(lt, 1, 0);
  if (lt > 4.2) g += `<g opacity="${0.5 * prog(lt, 4.2, 5)}"><rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".5"/></g>`;
  return g;
});
// 21 (158.35–164.63) knowledge & strength lose to pride
const S21 = mk((lt) => {
  let g = bgPlain('#f3e1b8', '#c9a25e');
  const a = ease(prog(lt, 3.0, 4.6));
  g += `<g transform="translate(480,300)"><rect x="-6" y="-10" width="12" height="150" fill="#8a5a2b" ${S(3)}/><path d="M-4,-10 L0,${0}" ${S(3)}/><g transform="rotate(${lerp(-4, 14, a)} 0 -10)"><line x1="-230" y1="-10" x2="230" y2="-10" ${S(7)}/>` +
    `<g transform="translate(-190,${-10})"><path d="M-60,0 L60,0 L40,40 L-40,40Z" fill="${MC.cream}" ${S(3)}/>${book(0, -40, 0.4)}<circle cx="46" cy="-34" r="22" fill="${MC.saffron}" ${S(3)}/></g><g transform="translate(190,${-10})"><path d="M-60,0 L60,0 L40,40 L-40,40Z" fill="${MC.maroon}" ${S(3)}/>${tenHeads(0, 0, 0.8, RAV, lt)}</g></g></g>`;
  g += at(lt, 0.2, 230, 150, chip(0, 0, 'ज्ञान', MC.blue, 28)) + at(lt, 1.0, 400, 100, chip(0, 0, 'ताक़त', MC.red, 28)) + at(lt, 3.0, 730, 120, chip(0, 0, 'घमंड', MC.maroon, 30));
  return g;
});
// 22 (164.63–172.29) Vibhishan crowned, Ravana's last rites
const S22 = mk((lt) => {
  let g = bgCourt(lt);
  if (lt < 4.0) {
    g += seated(VIBH, 600, FL - 20, 0.46, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }, {}, MC.red) + fig(RAM, 260, FL + 50, 0.5, false, { armF: -70, armB: -6, eyeOpen: blink(lt) });
    g += fade(prog(lt, 1, 1.6), `<g transform="translate(600,${FL - 250 - 40 * (1 - ease(prog(lt, 1, 2)))})"><path d="M-30,0 L-24,-30 L-10,-12 L0,-36 L10,-12 L24,-30 L30,0Z" fill="${MC.yellow}" ${S(3)}/></g>`);
    g += at(lt, 0.5, 480, 80, chip(0, 0, 'लंका के राजा', MC.blue, 26));
  } else {
    g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>` + fire(600, FL + 30, 1.6, lt) + fig(RAM, 270, FL + 50, 0.5, false, { armF: -100, armB: -100, headTilt: 12, eyeOpen: 0.3 });
    g += fig(VIBH, 400, FL + 60, 0.44, false, { armF: -100, armB: -100, headTilt: 12, eyeOpen: 0.3 }) + at(lt, 4.4, 480, 80, chip(0, 0, 'सम्मान के साथ', MC.saffron, 24));
  }
  return g;
});
// 23 (172.29–179.63) Ram: enmity ends with death
const S23 = mk((lt) => {
  let g = bgPlain('#fbe9c4') + sunFace(180, 110, 44) + glow(480, 250, 200, 0.4);
  g += fig(RAM, 480, FL + 50, 0.6, false, { armF: lt > 1.4 ? -60 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 1.4, 760, 170, `<g><path d="M-60,40 L60,-40" stroke="${MC.red}" stroke-width="12" stroke-linecap="round"/><path d="M-60,-40 L60,40" stroke="${MC.red}" stroke-width="12" stroke-linecap="round"/></g>`) + at(lt, 1.6, 760, 260, chip(0, 0, 'बैर', MC.red, 30));
  if (lt > 5.4) g += at(lt, 5.4, 240, 150, chip(0, 0, 'कथा के दो रूप', MC.saffron, 28)) + at(lt, 6.0, 240, 210, `<g><circle r="20" fill="${MC.yellow}" ${S(3)}/>${T(0, 10, '१', 26, INK, 'NSB')}</g>`) + at(lt, 6.4, 330, 210, `<g><circle r="20" fill="${MC.pink}" ${S(3)}/>${T(0, 10, '२', 26, INK, 'NSB')}</g>`);
  return g;
});
// 24 (179.63–186.66) Valmiki: Ram fights directly
const S24 = mk((lt) => {
  let g = bgBattle(lt) + army(1, lt, FL - 40, 4);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'वाल्मीकि रामायण', MC.blue, 26));
  g += fig(RAM, 300, FL + 60, 0.54, false, { armF: -60 + sway(lt, 10, 5), armB: -40, eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-185) rotate(-90)"><g transform="translate(0,-108)">${bowShape(330, 110)}</g></g>` });
  g += arrow(380 + ((lt * 300) % 260), 255, 450 + ((lt * 300) % 260), 255);
  if (lt > 3.7) g += at(lt, 3.7, 760, 160, `<g><circle r="46" fill="${MC.cream}" ${S(4)}/>${fig(DURGA, 0, 36, 0.16, false, { armF: 8, armB: -6 })}<path d="M-34,-34 L34,34 M34,-34 L-34,34" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/></g>`) + at(lt, 4.2, 760, 230, chip(0, 0, 'देवी पूजा नहीं', MC.red, 20));
  return g;
});
// 25 (186.66–195.88) Bengal: Krittivasi, Durga puja
const S25 = mk((lt) => {
  let g = bgNight(lt) + glow(700, 240, 230, 0.5) + temple(840, FL - 30, 0.4);
  g += durgaArms(700, 270, 1.0, lt) + fig(DURGA, 700, FL + 30, 0.5, true, { armF: -40, armB: -40, eyeOpen: blink(lt) });
  g += fig(RAM, 280, FL + 60, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.15 });
  g += lotusBowl(440, FL + 40, 0.8, 20);
  g += at(lt, 0.3, 300, 70, chip(0, 0, 'कृत्तिवासी रामायण', MC.red, 24));
  if (lt > 2.8) g += at(lt, 2.8, 700, 70, chip(0, 0, 'देवी भागवत', MC.saffron, 24));
  if (lt > 5.2) g += at(lt, 5.2, 480, 140, chip(0, 0, 'दुर्गा पूजा', MC.pink, 26));
  return g;
});
// 26 (195.88–206.81) the lotus tale again, Devi appears and blesses
const S26 = mk((lt) => {
  let g = bgNight(lt) + temple(820, FL - 30, 0.45);
  const sc = 0.6, x = 330, y = FL + 60, hy = y - 414 * sc;
  const a = ease(prog(lt, 2.4, 3.6));
  g += lotusBowl(130, FL + 40, 0.9, 20);
  g += fig(RAM, x, y, sc, false, { armF: lerp(8, -75, a), armB: lerp(-6, -30, a), eyeOpen: blink(lt) });
  if (lt > 2.4 && lt < 6.4) g += arrow(x + 100 - 28 * ease(prog(lt, 3.2, 6.2)), hy + 40, x + 40 - 28 * ease(prog(lt, 3.2, 6.2)), hy - 4);
  if (lt > 6.4) { const d = ease(prog(lt, 6.4, 8)); g += glow(680, 250, 260 * d, 0.7) + fade(d, durgaArms(680, 270, 1.0, lt) + fig(DURGA, 680, FL + 30, 0.55, true, { armF: -100, armB: -40, eyeOpen: 1 })); g += petals(lt, 11, 24); }
  if (lt > 7) g += at(lt, 7.4, 500, 90, chip(0, 0, 'विजय का आशीर्वाद', MC.saffron, 26));
  return g;
});
// 27 (206.81–213.67) Dussehra is also Devi's victory day
const S27 = mk((lt) => {
  let g = bgPlain('#fbe3b0', '#e7b86a') + sunFace(840, 100, 46);
  g += durgaArms(480, 270, 1.1, lt) + fig(DURGA, 480, FL + 50, 0.56, false, { armF: -60, armB: -40, eyeOpen: blink(lt) });
  g += fig(RAM, 190, FL + 50, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(LAX, 100, FL + 70, 0.4, false, { armF: 8, armB: -6 });
  g += at(lt, 2.1, 250, 70, chip(0, 0, 'देवी की जीत का दिन', MC.red, 28));
  return g + petals(lt, 4, 14);
});
// 28 (213.67–224.14) Durga and Mahishasura, nine days, tenth
const S28 = mk((lt) => {
  let g = bgBattle(lt, 'storm');
  g += durgaArms(300, 270, 1.0, lt) + fig(DURGA, 300, FL + 50, 0.56, false, { armF: -50, armB: -40, eyeOpen: blink(lt) });
  const fall = ease(prog(lt, 6.4, 8.4));
  g += `<g transform="translate(680,${FL + 50}) rotate(${60 * fall})">${horns(0, 0, 0.5)}${fig(MAHISH, 0, 0, 0.5, true, { armF: -60, armB: -30, eyeOpen: fall > 0.5 ? 0.1 : 1 })}</g>`;
  g += at(lt, 0.4, 700, 100, chip(0, 0, 'महिषासुर', MC.maroon, 26));
  const nine = lt > 5.2 ? 9 : Math.min(9, Math.floor(lt / 5.2 * 9));
  if (lt > 5.2) for (let i = 0; i < 9; i++) g += fade(prog(lt, 5.2 + i * 0.08, 5.4 + i * 0.08), `<circle cx="${230 + i * 38}" cy="60" r="13" fill="${MC.cream}" ${S(3)}/>`);
  if (lt > 7.4) g += at(lt, 7.4, 572, 60, `<circle r="20" fill="${MC.yellow}" ${S(3)}/>`) + glow(572, 60, 60 * prog(lt, 7.4, 8.5), 0.9);
  if (lt > 5.2) g += at(lt, 5.2, 880, 120, badge(0, 0, '९', 'दिन पूजा', MC.red, 0.6));
  return g;
}, 0.04);
// 29 (224.14–234.74) Vijayadashami
const S29 = mk((lt) => {
  let g = bgPlain('#fbe3b0', '#e7b86a') + sunFace(480, 120, 56 + 2 * Math.sin(lt * 2));
  g += at(lt, 0.3, 480, 280, T(0, 0, 'विजयादशमी', 72, MC.red));
  for (let i = 0; i < 10; i++) g += fade(prog(lt, 1.5 + i * 0.12, 2 + i * 0.12), `<circle cx="${210 + i * 60}" cy="350" r="${i === 9 ? 22 : 15}" fill="${i === 9 ? MC.yellow : MC.cream}" ${S(3)}/>` + (i === 9 ? glow(210 + i * 60, 350, 50, 0.8) : ''));
  g += fig(RAM, 190, FL + 80, 0.42, false, { armF: lt > 5.6 ? -60 : 8, armB: -6, eyeOpen: blink(lt) }) + fig(DURGA, 770, FL + 80, 0.42, true, { armF: lt > 5.6 ? -60 : 8, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 5.6) g += glow(480, 420, 90 + 14 * Math.sin(lt * 3), 0.7) + at(lt, 5.6, 480, 430, chip(0, 0, 'सत्य की जीत', MC.green, 26));
  return g + petals(lt, 8, 16);
});
// 30 (234.74–242.69) new beginnings
const S30 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#9a6a3a') + sunFace(840, 90, 36);
  g += `<g>${ox(560, FL + 40, 0.8, lt)}</g>` + plough(380, FL + 40, 0.8) + fig(MAN, 250, FL + 40, 0.44, false, { armF: -30, armB: -20, legSwing: walk(lt, true), eyeOpen: blink(lt) });
  g += at(lt, 0.3, 480, 80, chip(0, 0, 'नया काम शुभ', MC.green, 28));
  if (lt > 3.6) g += at(lt, 3.6, 820, 330, `<path d="M0,-40 L0,40 M-40,0 L40,0" stroke="${MC.red}" stroke-width="10" stroke-linecap="round"/>`) + at(lt, 4.2, 480, 160, chip(0, 0, 'सफलता', MC.saffron, 26));
  return g + (lt > 4 ? petals(lt, 9, 12) : '');
});
// 31 (242.69–251.26) Ramlila stage
const stage = (lt: number) => {
  let g = bgPlain('#2a1840', '#6b3a1a') + `<rect x="150" y="90" width="660" height="${FL - 70}" fill="${MC.cream}" ${S(5)}/><rect x="150" y="90" width="660" height="52" fill="${MC.red}" ${S(4)}/><path d="M150,142 Q215,180 280,142 T410,142 T540,142 T670,142 T810,142" fill="${MC.red}" ${S(3)}/>`;
  g += `<rect x="130" y="${FL - 8}" width="700" height="26" fill="#8a5a2b" ${S(4)}/>`;
  return g;
};
const S31 = mk((lt) => {
  let g = stage(lt);
  g += fig(RAM, 380, FL - 20, 0.42, false, { armF: lt > 2 ? -50 : 8, armB: -6, eyeOpen: blink(lt) }) + fig(SITA, 480, FL - 20, 0.4, false, { armF: 8, armB: -6 }) + fig(LAX, 580, FL - 20, 0.4, true, { armF: 8, armB: -6 });
  g += crowd(lt, FL + 105, 0.3, PPL, 40, 74, 13);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'उत्तर भारत', MC.green, 26)) + at(lt, 5.1, 480, 128, chip(0, 0, 'रामलीला · ९ दिन', MC.red, 28));
  return g;
});
// 32 (251.26–257.80) effigies burn
const S32 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>`;
  const b = (t0: number) => clamp((lt - t0) / 2);
  g += effigy(250, FL + 10, 0.42, KUMB, lt, b(3.2)) + effigy(480, FL + 10, 0.6, RAV, lt, b(2.6)) + effigy(710, FL + 10, 0.42, MEGH, lt, b(3.8));
  g += crowd(lt, FL + 90, 0.26, PPL, 50, 80, 12);
  g += at(lt, 0.2, 480, 60, chip(0, 0, 'दसवें दिन की शाम', MC.saffron, 24));
  return g;
});
// 33 (257.80–268.54) UNESCO
const S33 = mk((lt) => {
  let g = stage(lt);
  g += fig(RAM, 400, FL - 20, 0.42, false, { armF: -50 + sway(lt, 10, 3), armB: -6, eyeOpen: blink(lt) }) + fig(SITA, 520, FL - 20, 0.4, false, { armF: 8, armB: -6 });
  g += crowd(lt, FL + 105, 0.3, PPL, 40, 74, 13);
  g += at(lt, 0.6, 480, 70, chip(0, 0, 'जीवित परंपरा', MC.green, 26));
  if (lt > 5.2) g += at(lt, 5.7, 690, 250, badge(0, 0, '२००८', 'यूनेस्को', MC.blue, 0.6));
  return g;
});
// 34 (268.54–280.94) actors, mohalla gathers, children wait, inner Ravan
const S34 = mk((lt) => {
  let g = '';
  if (lt < 7.9) {
    g += stage(lt) + fig(RAM, 460, FL - 20, 0.46, false, { armF: -50 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt) });
    for (let i = 0; i < 10; i++) { const x = lerp(i % 2 ? -80 : 1040, 70 + i * 82, ease(prog(lt, 2.2 + i * 0.2, 4.6 + i * 0.2))); g += fig(PPL[i % 5], x, FL + 100 + (i % 2) * 14, 0.3, i % 2 === 0, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4.6 + i * 0.2, i) }); }
    g += at(lt, 0.4, 480, 70, chip(0, 0, 'कलाकार राम बनते हैं', MC.red, 22));
  } else {
    g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>` + effigy(700, FL + 10, 0.55, RAV, lt, 0);
    g += fig({ ...MAN, skin: '#f0c28e' }, 230, FL + 50, 0.26, false, { armF: -80, armB: -6 }) + fig({ ...WOMAN }, 140, FL + 50, 0.26, false, { armF: 8, armB: -6 }) + fig({ ...MAN, uttariya: MC.red, skin: '#f0c28e' }, 330, FL + 60, 0.22, false, { armF: -100, armB: -100 });
    if (lt > 10.6) { g += fig({ ...MAN, beard: true, bun: true, bunColor: '#f4f1ea' }, 480, FL + 40, 0.46, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }); g += at(lt, 10.6, 480, 130, `<g><circle r="46" fill="${MC.cream}" ${S(4)}/><circle cx="0" cy="8" r="24" fill="${RAV.skin}" ${S(3)}/><path d="M-20,-4 L-12,-26 L0,-8 L10,-28 L20,-6Z" fill="${MC.saffron}" ${S(2)}/></g>`); }
  }
  return g;
});
// 35 (280.94–291.41) Bengal: sindoor khela, visarjan
const S35 = mk((lt) => {
  let g = '';
  if (lt < 7.54) {
    g += bgPlain('#fbe3b0', '#e7b86a') + `<rect x="330" y="${FL - 6}" width="300" height="30" fill="#8a5a2b" ${S(4)}/>` + durgaArms(480, 230, 1.15, lt) + fig(DURGA, 480, FL + 10, 0.58, false, { armF: -40, armB: -40, eyeOpen: 1 });
    g += at(lt, 0.3, 480, 70, chip(0, 0, 'बंगाल · दुर्गा पूजा', MC.red, 26));
    [[170, 0], [270, 1], [690, 2], [790, 3]].forEach(([x, i]) => { g += fig(i % 2 ? { ...WOMAN, skin: '#eab88a' } : WOMAN, x, FL + 70, 0.36, x > 480, { armF: lt > 2.8 ? -80 + 16 * Math.sin(lt * 5 + i) : 8, armB: -6, eyeOpen: blink(lt + i) }); });
    if (lt > 2.8) for (let i = 0; i < 12; i++) { const r = rnd(i + 3); g += fade(prog(lt, 2.8 + i * 0.1, 3.2 + i * 0.1) * 0.9, `<circle cx="${190 + r() * 600}" cy="${FL - 40 - r() * 120}" r="${4 + r() * 4}" fill="${MC.verm}"/>`); }
    if (lt > 2.8) g += at(lt, 2.8, 230, 250, chip(0, 0, 'सिंदूर', MC.verm, 26));
  } else {
    g += bgWater(lt);
    const k = ease(prog(lt, 7.8, 10.4));
    g += `<g transform="translate(${lerp(300, 620, k)},${lerp(300, 330, k)})">${fig(DURGA, 0, 0, 0.5 * (1 - 0.3 * k), false, { armF: -40, armB: -40 })}</g><rect x="0" y="${300 + 70 * k}" width="${W}" height="240" fill="#2f6fb5" opacity=".92"/>`;
    g += at(lt, 7.8, 480, 70, chip(0, 0, 'विसर्जन', MC.blue, 28)) + diya(150, 380, 0.8, lt) + diya(250, 400, 0.8, lt + 1);
  }
  return g;
});
// 36 (291.41–299.73) Mysuru
const S36 = mk((lt) => {
  let g = bgPlain('#fbe3b0', '#c9a25e') + palace(240, FL - 10, 0.75) + at(lt, 0.3, 480, 70, chip(0, 0, 'मैसूर · राजसी दशहरा', MC.red, 26));
  const x = lerp(1100, 640, ease(prog(lt, 0, 5)));
  g += elephant(x, FL + 70, 0.9, lt);
  for (let i = 0; i < 6; i++) g += diya(60 + i * 160, FL + 100, 0.5, lt + i);
  if (lt > 4.1) g += at(lt, 4.2, 480, 130, chip(0, 0, 'देवी चामुंडेश्वरी', MC.pink, 24));
  return g;
});
// 37 (299.73–306.05) Kullu starts as the rest ends
const S37 = mk((lt) => {
  let g = bgPlain('#d9e8f4', '#c9a25e');
  g += `<path d="M-40,330 L180,150 L330,300 L520,100 L720,300 L860,180 L1020,330 L1020,${FL}L-40,${FL}Z" fill="#8fb0cf" ${S(4)}/><path d="M480,160 L520,100 L560,160 L520,150Z" fill="#fff" ${S(3)}/>`;
  g += tree(120, FL + 20, 0.6) + tree(860, FL + 20, 0.6) + at(lt, 0.3, 480, 60, chip(0, 0, 'कुल्लू · हिमाचल', MC.blue, 26));
  const p = ease(prog(lt, 0.5, 5.6));
  g += [0, 1, 2, 3].map((i) => fig(PPL[i], lerp(-60 - i * 80, 360 + i * 80, p), FL + 60, 0.38, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 5.6, i) })).join('');
  if (lt > 3.4) g += at(lt, 3.4, 760, 330, `<g><circle r="40" fill="${MC.cream}" ${S(3)}/><path d="M0,0 L0,-24 M0,0 L16,8" ${S(4)}/></g>`) + at(lt, 3.8, 760, 400, chip(0, 0, 'देश में ख़त्म', MC.saffron, 20));
  return g;
});
// 38 (306.05–315.66) Kullu: no effigy; palanquins to Raghunath ji
const palki = (x: number, y: number, s: number, c: string, t: number) => `<g transform="translate(${x},${y + 4 * Math.sin(t * 6)}) scale(${s})"><rect x="-60" y="-80" width="120" height="70" rx="12" fill="${c}" ${S(4)}/><path d="M-70,-80 L0,-130 L70,-80Z" fill="${MC.yellow}" ${S(4)}/><rect x="-60" y="-50" width="120" height="14" fill="url(#tri)"/><line x1="-90" y1="-20" x2="90" y2="-20" stroke="#8a5a2b" stroke-width="8" stroke-linecap="round"/>${fig(MAN, -80, 40, 0.22, false, { legSwing: 12 * Math.sin(t * 7) })}${fig(MAN, 80, 40, 0.22, true, { legSwing: 12 * Math.sin(t * 7) })}</g>`;
const S38 = mk((lt) => {
  let g = bgPlain('#e3eef7', '#c9a25e') + `<path d="M-40,330 L180,170 L330,300 L520,120 L720,300 L860,190 L1020,330 L1020,${FL}L-40,${FL}Z" fill="#9dbbd6" ${S(4)}/>`;
  g += temple(780, FL - 10, 0.4) + at(lt, 0.2, 780, 90, chip(0, 0, 'भगवान रघुनाथ जी', MC.red, 22));
  g += effigy(150, FL + 10, 0.42, RAV, lt, 0) + at(lt, 0.8, 150, 250, `<path d="M-50,-50 L50,50 M50,-50 L-50,50" stroke="${MC.red}" stroke-width="11" stroke-linecap="round"/>`);
  [MC.red, MC.green, MC.blue, MC.saffron, MC.pink].forEach((c, i) => { const x = lerp(-80 - i * 100, 340 + i * 105, ease(prog(lt, 2.4 + i * 0.4, 6.4 + i * 0.4))); g += palki(x, FL + 20 + (i % 2) * 20, 0.62, c, lt + i); });
  if (lt > 6.6) g += at(lt, 7.0, 480, 80, chip(0, 0, 'सात दिन का मेला', MC.saffron, 26));
  return g;
});
// 39 (315.66–322.34) shami leaves as gold
const S39 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + tree(480, FL + 20, 0.7);
  const leaf = (x, y, r = 0) => `<g transform="translate(${x},${y}) rotate(${r})"><path d="M0,-22 C16,-14 16,14 0,26 C-16,14 -16,-14 0,-22Z" fill="${MC.yellow}" ${S(3)}/><line x1="0" y1="-18" x2="0" y2="22" ${S(2)}/></g>`;
  g += fig(MAN, 220, FL + 60, 0.42, false, { armF: lt > 2 ? -60 : 8, armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 740, FL + 60, 0.4, true, { armF: lt > 2 ? -60 : 8, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 2) { const k = ease(prog(lt, 2, 3.4)); g += leaf(lerp(260, 700, k), 250 - 60 * Math.sin(Math.PI * k), k * 200); }
  if (lt > 3.4) { const k = ease(prog(lt, 3.8, 5.2)); g += leaf(lerp(700, 260, k), 250 - 60 * Math.sin(Math.PI * k), -k * 200) + glow(480, 150, 70, 0.6) + at(lt, 3.6, 480, 80, chip(0, 0, '“सोना”', MC.yellow, 34)); }
  g += at(lt, 0.3, 170, 100, chip(0, 0, 'शमी · आपटा', MC.green, 22)) + at(lt, 0.8, 790, 100, chip(0, 0, 'महाराष्ट्र', MC.saffron, 22));
  return g;
});
// 40 (322.34–329.76) Pandavas hide weapons in the shami tree
const S40 = mk((lt) => {
  let g = bgForest(lt) + tree(480, FL + 30, 1.0);
  const wx = [380, 440, 500, 560];
  const up = ease(prog(lt, 1.5, 5.5));
  g += fig(ARJ, 300, FL + 60, 0.44, false, { armF: lerp(8, -110, up), armB: -6, eyeOpen: blink(lt) }) + fig(YUDH, 680, FL + 60, 0.44, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 3.6 && lt < 6.4) g += at(lt, 3.6, 480, 200, `<g transform="rotate(10)">${bowShape(200, 56)}</g>`) ;
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'महाभारत की कथा', MC.blue, 26));
  const bundle = lerp(FL - 40, 150, up);
  g += `<g transform="translate(${lerp(340, 470, up)},${bundle})"><rect x="-40" y="-18" width="80" height="36" rx="12" fill="${MC.cream}" ${S(3)}/><line x1="-60" y1="0" x2="60" y2="-24" ${S(4)}/><path d="M60,-24 L72,-30 L64,-18Z" fill="#cfd6dc" ${S(2)}/></g>`;
  return g;
});
// 41 (329.76–339.01) Bastar
const S41 = mk((lt) => {
  let g = bgForest(lt) + at(lt, 0.3, 480, 60, chip(0, 0, 'बस्तर', MC.green, 28));
  const x = lerp(1150, 580, ease(prog(lt, 0.5, 5)));
  g += `<g transform="translate(${x},${FL + 50})"><rect x="-150" y="-110" width="300" height="60" fill="#8a5a2b" ${S(5)}/><rect x="-110" y="-250" width="220" height="140" fill="${MC.red}" ${S(5)}/><rect x="-100" y="-240" width="200" height="22" fill="url(#tri)"/><path d="M-130,-250 L0,-340 L130,-250Z" fill="${MC.yellow}" ${S(5)}/>` + [-110, 0, 110].map((wx) => `<g transform="translate(${wx},-24) rotate(${(lt * 60) % 360})"><circle r="42" fill="#6b3a1a" ${S(5)}/><line x1="-42" y1="0" x2="42" y2="0" ${S(3)}/><line x1="0" y1="-42" x2="0" y2="42" ${S(3)}/></g>`).join('') + `</g>`;
  g += `<path d="M-100,${FL + 30} L${x - 150},${FL + 30}" stroke="#8a5a2b" stroke-width="10" opacity=".0"/>`;
  g += fig(DURGA, x, FL - 56, 0.28, false, { armF: -40, armB: -40 });
  for (let i = 0; i < 6; i++) g += fig(PPL[i % 5], x - 200 - i * 60, FL + 70 + (i % 2) * 14, 0.28, false, { armF: -10, armB: -20, legSwing: walk(lt, lt < 5, i) });
  g += at(lt, 4.1, 480, 120, chip(0, 0, 'देवी दंतेश्वरी', MC.red, 26));
  if (lt > 6) g += at(lt, 6.0, 850, 260, `<g><circle r="38" fill="${MC.cream}" ${S(3)}/>${T(0, 10, 'कई दिन', 22, INK, 'Hind')}</g>`);
  return g;
});
// 42 (339.01–347.68) dates
const S42 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f2d99c');
  const cal = (x: number, y: number, d: string, m: string, c: string, t0: number) => at(lt, t0, x, y, `<rect x="-130" y="-120" width="260" height="240" rx="18" fill="${MC.cream}" ${S(5)}/><rect x="-130" y="-120" width="260" height="70" rx="18" fill="${c}" ${S(5)}/><text y="-70" text-anchor="middle" font-family="NSB" font-weight="800" font-size="32" fill="#fff">${m}</text><text y="50" text-anchor="middle" font-family="NSB" font-weight="800" font-size="96" fill="${INK}">${d}</text><circle cx="-80" cy="-124" r="9" fill="${INK}"/><circle cx="80" cy="-124" r="9" fill="${INK}"/>`);
  g += cal(260, 230, '९', 'अक्टूबर २०२७', MC.red, 0.4) + at(lt, 1.2, 260, 400, chip(0, 0, 'दशहरा', MC.saffron, 28));
  if (lt > 3.6) g += cal(700, 230, '१०', 'अक्टूबर', MC.blue, 3.7) + at(lt, 4.3, 700, 400, chip(0, 0, 'बंगाल में भी', MC.green, 24));
  return g;
});
// 43 (347.68–357.03) full moon
const S43 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + glow(480, 210, 190 + 12 * Math.sin(lt * 2), 0.55) + moon(480, 210 + 60 * (1 - ease(prog(lt, 0, 4))), 90, 0);
  g += `<rect x="0" y="${FL + 20}" width="${W}" height="${H}" fill="#2a3a5a"/>` + tree(120, FL + 40, 0.7) + tree(840, FL + 40, 0.7);
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'अगली कहानी', MC.yellow, 28));
  if (lt > 5.8) g += at(lt, 5.8, 480, 380, chip(0, 0, 'सबसे उजला चाँद', MC.cream, 24));
  return g;
});
// 44 (357.03–366.44) Krishna flute, gopis run
const S44 = mk((lt) => {
  let g = bgNight(lt) + glow(500, 150, 160, 0.5) + moon(800, 110, 50, 0) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#2a3a5a"/>` + tree(80, FL + 10, 0.8) + tree(880, FL + 10, 0.8) + tree(300, FL - 10, 0.5);
  const flute = `<g transform="translate(9,-250) rotate(-90)"><rect x="-4" y="-80" width="8" height="150" rx="4" fill="${MC.yellow}" ${S(3)}/></g>`;
  g += fig(KRISH, 220, FL + 50, 0.56, false, { armF: -100 + sway(lt, 3, 6), armB: -90, eyeOpen: blink(lt), headTilt: 5 }, { handItem: flute });
  for (let i = 0; i < 4; i++) { const k = ease(prog(lt, 2.8 + i * 0.5, 7.5 + i * 0.4)); g += fig({ ...WOMAN, skin: i % 2 ? '#eab88a' : '#d9915a' }, lerp(1050 + i * 60, 440 + i * 80, k), FL + 60, 0.4, true, { armF: -30, armB: -20 }); }
  for (let i = 0; i < 5; i++) { const t = (lt * 0.6 + i * 0.2) % 1; g += `<g transform="translate(${300 + t * 200},${220 - t * 100 + 10 * Math.sin(lt * 6 + i)})" opacity="${1 - t}"><path d="M0,0 q8,-14 16,0 t16,0" fill="none" stroke="${MC.cream}" stroke-width="3"/></g>`; }
  return g;
});
// 45 (366.44–376.23) Lakshmi asks "Ko jagarti?"
const S45 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 170, 160, 0.4) + moon(480, 110, 55, 0);
  g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#2a3a5a"/>`;
  for (let i = 0; i < 4; i++) g += `<g transform="translate(${100 + i * 240},${FL + 50 + (i % 2) * 20}) scale(0.5)">${`<rect x="-90" y="-60" width="180" height="70" fill="${MC.maroon}" ${S(4)}/><path d="M-110,-60 L0,-140 L110,-60Z" fill="${MC.red}" ${S(4)}/><rect x="-20" y="-40" width="40" height="50" fill="${i % 2 ? MC.yellow : '#2b170a'}"/>`}</g>`;
  const x = lerp(-80, 300, ease(prog(lt, 0.3, 4.4)));
  g += glow(x, FL - 100, 120, 0.5) + fig(LAKSH, x, FL + 60, 0.52, false, { armF: lt > 5 ? -40 : 8, armB: -6, legSwing: walk(lt, lt < 4.4), eyeOpen: blink(lt) }, { handItem: `<g transform="translate(9,-160)">${lotus(0, 0, 0.3, 1)}</g>` });
  g += at(lt, 0.8, 480, 70, chip(0, 0, 'देवी लक्ष्मी', MC.pink, 26));
  if (lt > 5.4) g += at(lt, 5.4, 650, 190, bubble(0, 0, 'को जागर्ति?', 270, 32)) + at(lt, 8.0, 740, 300, `<g><circle r="26" fill="${MC.cream}" ${S(3)}/>${T(0, 10, '?', 32, MC.red, 'Hind')}</g>`);
  return g;
});
// 46 (376.23–380.55) next title
const S46 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + glow(480, 200, 220, 0.5) + moon(480, 200, 100, 0);
  g += at(lt, 0.3, 480, 370, T(0, 0, 'शरद पूर्णिमा', 64, MC.yellow)) + at(lt, 1.2, 480, 430, chip(0, 0, 'अगले वीडियो में', MC.cream, 24));
  return g;
});
// 47 (380.55–385.82) comment
const S47 = mk((lt) => {
  let g = bgPlain('#fbe3b0', '#e7b86a') + glow(480, 220, 240, 0.4);
  g += fig(MAN, 250, FL + 50, 0.5, false, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 720, FL + 50, 0.48, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.4, 480, 90, bubble(0, 0, 'आपके शहर में दशहरा?', 420, 28));
  g += effigy(480, FL + 10, 0.35, RAV, lt, 0) ;
  g += at(lt, 3.0, 850, 100, `<g><rect x="-60" y="-40" width="120" height="80" rx="18" fill="${MC.cream}" ${S(4)}/><path d="M-20,40 L-34,66 L10,40Z" fill="${MC.cream}" ${S(3)}/><circle cx="-26" cy="0" r="7" fill="${INK}"/><circle cx="0" cy="0" r="7" fill="${INK}"/><circle cx="26" cy="0" r="7" fill="${INK}"/></g>`);
  return g;
});
// 48 (385.82–389.2) Jai Siya Ram
const S48 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 140, 56 + 3 * Math.sin(lt));
  g += fig(RAM, 190, FL + 40, 0.56, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + fig(SITA, 780, FL + 40, 0.52, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.5, 480, 330, T(0, 0, 'जय सिया राम', 48, MC.red));
  return g + petals(lt, 7, 24);
});

const LIST: [number, number, any][] = [
  [0, 7.68, S1], [7.68, 20.36, S2], [20.36, 25.65, S3], [25.65, 36.16, S4], [36.16, 40.59, S5], [40.59, 51.86, S6], [51.86, 58.88, S7], [58.88, 64.75, S8],
  [64.75, 71.90, S9], [71.90, 77.26, S10], [77.26, 89.12, S11], [89.12, 95.27, S12], [95.27, 101.84, S13], [101.84, 111.80, S14], [111.80, 120.10, S15],
  [120.10, 124.96, S16], [124.96, 138.38, S17], [138.38, 143.54, S18], [143.54, 151.22, S19], [151.22, 158.35, S20], [158.35, 164.63, S21],
  [164.63, 172.29, S22], [172.29, 179.63, S23], [179.63, 186.66, S24], [186.66, 195.88, S25], [195.88, 206.81, S26], [206.81, 213.67, S27],
  [213.67, 224.14, S28], [224.14, 234.74, S29], [234.74, 242.69, S30], [242.69, 251.26, S31], [251.26, 257.80, S32], [257.80, 268.54, S33],
  [268.54, 280.94, S34], [280.94, 291.41, S35], [291.41, 299.73, S36], [299.73, 306.05, S37], [306.05, 315.66, S38], [315.66, 322.34, S39],
  [322.34, 329.76, S40], [329.76, 339.01, S41], [339.01, 347.68, S42], [347.68, 357.03, S43], [357.03, 366.44, S44], [366.44, 376.23, S45],
  [376.23, 380.55, S46], [380.55, 385.82, S47], [385.82, 389.2, S48],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
