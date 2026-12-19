// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, bowShape, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chariot, horse, parrots, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  KRISH, ARJ, YUDH, BHIMA, NAK, SAH, DURY, KAUR, BHISHMA, DRONA, DHRIT, SANJAY, VAIKH, MUNI, QUEEN, MAN, WOMAN,
  gandiva, conch, book, verse, frame, bgCourt, bgBattle, army, bgForest, bgNight, bgPlain, bgWater, diya, bubble, couch, lying, dice, badge,
} from './mb3';
import { RAM, SITA, baby, fire, scroll } from './mb2';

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

const SAGES = [
  { ...MUNI, dhoti: MC.white, uttariya: MC.saffron },
  { ...MUNI, skin: '#c98a5a', uttariya: MC.red },
  { ...MUNI, skin: '#e0a06a', dhoti: MC.yellow, uttariya: MC.green },
  { ...MUNI, skin: '#b97a4a', uttariya: MC.blue },
  { ...MUNI, skin: '#d9915a', dhoti: MC.saffron, uttariya: MC.white },
  { ...MUNI, skin: '#e6b07c', bunColor: '#f4f1ea', uttariya: MC.maroon },
  { ...MUNI, skin: '#c97b4a', dhoti: MC.green, uttariya: MC.yellow },
];
const ATRI = SAGES[0], VASH = SAGES[6], VISHW = { ...MUNI, skin: '#e6b07c', uttariya: MC.red };
const SUMITRA = { ...MAN, bun: true, uttariya: MC.saffron }, SUMATI = { ...MAN, skin: '#e0a06a', uttariya: MC.blue };
const JAYA = { ...WOMAN, skin: '#d9915a' };
const stars7 = (cx: number, cy: number, s: number, lt: number, t0 = 0, per = 0.25) => {
  const P: [number, number][] = [[-210, 60], [-130, 20], [-60, 10], [0, 0], [20, -70], [100, -90], [140, -30]];
  let g = ''; const pts = P.map(([x, y]) => [cx + x * s, cy + y * s]);
  const n = Math.min(7, Math.max(0, Math.floor((lt - t0) / per) + 1));
  if (n > 1) g += `<path d="M${pts.slice(0, n).map((p) => p.join(',')).join(' L')}" fill="none" stroke="${MC.yellow}" stroke-width="3" opacity=".7"/>`;
  pts.forEach(([x, y], i) => { if (i < n) { const k = pop(lt, t0 + i * per, 0.3); g += glow(x, y, 26 * s * k + 8, 0.8) + `<g transform="translate(${x},${y}) scale(${k * s * 1.1})"><path d="M0,-16 L4,-4 L16,0 L4,4 L0,16 L-4,4 L-16,0 L-4,-4Z" fill="#fff6c8" ${S(2)}/></g>`; } });
  return g;
};
const ox = (x: number, y: number, s: number, flip = false, lt = 0) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><rect x="-70" y="-110" width="140" height="70" rx="30" fill="#f4f1ea" ${S(4)}/><rect x="-60" y="-50" width="14" height="50" fill="#f4f1ea" ${S(3)}/><rect x="40" y="-50" width="14" height="50" fill="#f4f1ea" ${S(3)}/><ellipse cx="80" cy="-100" rx="30" ry="24" fill="#f4f1ea" ${S(4)}/><path d="M72,-120 Q60,-150 48,-134 M92,-120 Q104,-150 114,-134" fill="none" ${S(5)}/><circle cx="88" cy="-104" r="4" fill="${INK}"/><path d="M-70,-80 Q-100,${-60 + 8 * Math.sin(lt * 4)} -96,-30" fill="none" ${S(4)}/></g>`;
const dog = (x: number, y: number, s: number, flip = false, lt = 0) => `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})"><rect x="-50" y="-70" width="100" height="42" rx="20" fill="#b9814f" ${S(4)}/><rect x="-42" y="-34" width="10" height="34" fill="#b9814f" ${S(3)}/><rect x="30" y="-34" width="10" height="34" fill="#b9814f" ${S(3)}/><ellipse cx="62" cy="-76" rx="24" ry="19" fill="#b9814f" ${S(4)}/><path d="M56,-92 L60,-110 L72,-92Z" fill="#8a5a2b" ${S(3)}/><circle cx="70" cy="-80" r="3.5" fill="${INK}"/><path d="M-50,-60 Q-74,${-78 + 10 * Math.sin(lt * 9)} -72,-96" fill="none" ${S(5)}/></g>`;
const snake = (x: number, y: number, lt: number) => `<path d="M${x},${y} q20,${-20 + 6 * Math.sin(lt * 6)} 40,0 t40,0 t40,0" fill="none" stroke="${MC.green}" stroke-width="12" stroke-linecap="round"/><circle cx="${x + 126}" cy="${y}" r="10" fill="${MC.green}" ${S(3)}/>`;
const pot = (x: number, y: number, s: number, col = MC.cream) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-50,-60 C-70,-20 -50,30 0,30 C50,30 70,-20 50,-60Z" fill="${col}" ${S(4)}/><rect x="-54" y="-72" width="108" height="16" rx="8" fill="${MC.red}" ${S(3)}/></g>`;
const hut = (x: number, s = 1) => `<g transform="translate(${x},${FL - 10}) scale(${s})"><path d="M-110,0 L-110,-130 L0,-190 L110,-130 L110,0Z" fill="#a0603a" ${S(4)}/><path d="M-130,-120 L0,-210 L130,-120Z" fill="#6b3a1a" ${S(4)}/><rect x="-30" y="-90" width="60" height="90" fill="#2b170a"/></g>`;
const cross = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/></g>`;
const house = (x: number, s = 1) => `<g transform="translate(${x},${FL - 10}) scale(${s})"><rect x="-130" y="-170" width="260" height="170" fill="#f4e3c0" ${S(4)}/><path d="M-150,-170 L0,-250 L150,-170Z" fill="${MC.red}" ${S(4)}/><rect x="-36" y="-100" width="72" height="100" fill="#6b3a1a" ${S(3)}/><rect x="70" y="-130" width="40" height="40" fill="${MC.yellow}" ${S(3)}/></g>`;
const bow = (lt: number, t0: number) => 22 * Math.sin(Math.PI * clamp((lt - t0) / 1.6));

// 1 night sky, seven stars
const A1 = mk((lt) => {
  let g = bgNight(lt) + moon(820, 100, 36, 0.3);
  g += stars7(480, 200, 1.2, lt, 3.7, 0.12);
  g += fig(MAN, 300, FL + 60, 0.4, false, { armF: lt > 2 ? -100 : 8, armB: 8, headTilt: -14, eyeOpen: blink(lt) });
  g += at(lt, 7.7, 480, 460, chip(0, 0, 'सप्तऋषि', MC.saffron, 30));
  return g;
});
// 2 people bow to the stars
const A2 = mk((lt) => {
  let g = bgNight(lt) + stars7(480, 130, 1.0, lt, 0, 0.01) + glow(480, 130, 200, 0.2);
  [[260, MAN], [420, WOMAN], [560, { ...MAN, uttariya: MC.red }], [700, { ...WOMAN, skin: '#eab88a' }]].forEach(([x, o]: any, i) => {
    g += fig(o, x, FL + 60, 0.4, false, { armF: lt > 6 ? -100 : 8, armB: lt > 6 ? -100 : -6, headTilt: lt > 6 ? 18 : 0, eyeOpen: blink(lt + i) });
  });
  return g;
});
// 3 title + Bhadrapada Shukla Panchami
const A3 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 110, 44);
  g += at(lt, 0.1, 480, 250, T(0, 0, 'ऋषि पंचमी', 66, MC.red));
  const k = ease(prog(lt, 2.6, 6));
  g += moon(300, 340, 52, lerp(0.05, 0.4, k)) + at(lt, 3, 300, 440, chip(0, 0, 'भाद्रपद शुक्ल पक्ष', MC.blue, 22));
  g += at(lt, 4.2, 660, 340, badge(0, 0, '५', 'पंचमी', MC.saffron, 0.8));
  return g;
});
// 4 Ganesh Chaturthi then Rishi Panchami, date
const A4 = mk((lt) => {
  let g = bgPlain('#fbe9c4');
  g += at(lt, 0.2, 260, 150, badge(0, 0, '४', 'चतुर्थी', MC.red, 0.9)) + at(lt, 0.4, 260, 60, chip(0, 0, 'गणेश चतुर्थी', MC.red, 24));
  g += at(lt, 1.6, 480, 160, `<path d="M-40,0 L40,0 M20,-20 L40,0 L20,20" fill="none" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`);
  g += at(lt, 1.8, 700, 150, badge(0, 0, '५', 'पंचमी', MC.saffron, 0.9));
  g += fig(MAN, 180, FL + 60, 0.4, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 270, FL + 60, 0.38, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 5.4, 700, 345, `<rect x="-120" y="-60" width="240" height="150" rx="14" fill="${MC.cream}" ${S(4)}/><rect x="-120" y="-60" width="240" height="40" rx="14" fill="${MC.red}" ${S(4)}/>` + T(0, 45, '५ सितंबर', 40, INK) + T(0, 80, '२०२७', 28, MC.maroon));
  return g;
});
// 5 seven sages with names
const NAMES = ['कश्यप', 'अत्रि', 'भारद्वाज', 'विश्वामित्र', 'गौतम', 'जमदग्नि', 'वसिष्ठ'];
const NT = [4.0, 4.0, 4.4, 4.9, 5.4, 6.0, 7.0];
const A5 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 120, 240, 0.25);
  g += at(lt, 0.2, 480, 70, chip(0, 0, 'ये सात ऋषि हैं कौन?', MC.saffron, 26));
  SAGES.forEach((o, i) => {
    const x = 90 + i * 130; const t0 = 3.4 + i * 1.0;
    g += fade(prog(lt, t0, t0 + 0.5), fig(o, x, FL + 60, 0.36, false, { armF: 8 + (lt > t0 && lt < t0 + 1.4 ? -60 : 0), armB: -6, eyeOpen: blink(lt + i) }));
    g += at(lt, t0 + 0.2, x, 150 + (i % 2) * 38, chip(0, 0, NAMES[i], MC.maroon, 17));
  });
  return g;
}, 0.02);
// 6 mantradrashta + gotra
const A6 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 220, 230, 0.5);
  g += fig(MUNI, 480, FL + 40, 0.5, false, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: lt > 1 && lt < 4 ? 0.15 : blink(lt) });
  g += book(480, 140, 0.9, 0.5 + 0.2 * Math.sin(lt * 2));
  g += at(lt, 6.2, 480, 60, chip(0, 0, 'गोत्र', MC.red, 30));
  [[150, MAN], [260, WOMAN], [700, WOMAN], [810, MAN]].forEach(([x, o]: any, i) => {
    const t0 = 8.4 + i * 0.5;
    if (lt > t0) g += `<path d="M${x},${FL - 150} Q${(x + 480) / 2},${FL - 260} 480,${FL - 190}" fill="none" stroke="${MC.saffron}" stroke-width="5" stroke-dasharray="10 8" opacity="${prog(lt, t0, t0 + 0.6)}"/>` + fade(prog(lt, t0, t0 + 0.5), fig(o, x, FL + 60, 0.3, x > 480, { armF: -60, armB: 8, eyeOpen: blink(lt + i) }));
  });
  return g;
});
// 7 differing lists
const A7 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#f7e2b0') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  g += at(lt, 0.2, 480, 80, chip(0, 0, 'सूची अलग-अलग', MC.red, 28));
  const L = (x: number, nm: string[], c: string, t0: number) => at(lt, t0, x, 250, `<rect x="-170" y="-110" width="340" height="250" rx="20" fill="${MC.cream}" ${S(4)}/>` + nm.map((n, i) => T(0, -50 + i * 60, n, 34, c)).join(''));
  g += L(250, ['कश्यप', 'अत्रि', 'वसिष्ठ'], MC.maroon, 0.8);
  g += L(710, ['मरीचि', 'अंगिरा', 'पुलस्त्य', 'क्रतु'].slice(0, 3), MC.blue, 5.2);
  g += at(lt, 8.4, 480, 400, chip(0, 0, 'कोई एक सूची आख़िरी नहीं', MC.green, 24));
  return g;
});
// 8 Atri & Anasuya
const A8 = mk((lt) => {
  let g = bgForest(lt) + hut(700, 1.1);
  g += fig(ATRI, 380, FL + 50, 0.44, false, { armF: lt > 2 ? -70 + sway(lt, 8, 3) : 8, armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 500, FL + 50, 0.42, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 2.8, 380, 100, chip(0, 0, 'अत्रि', MC.saffron, 24)) + at(lt, 3.4, 520, 100, chip(0, 0, 'अनसूया', MC.red, 24));
  return g;
});
// 9 Vasishtha & Arundhati, tiny star
const A9 = mk((lt) => {
  let g = bgNight(lt) + stars7(480, 130, 1.0, lt, 0, 0.01);
  g += fig(VASH, 330, FL + 60, 0.44, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(QUEEN, 450, FL + 60, 0.42, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.6, 330, 235, chip(0, 0, 'वसिष्ठ', MC.saffron, 22));
  if (lt > 6.6) { const k = pop(lt, 6.6, 0.5); g += glow(560, 105, 40 * k, 0.9) + `<circle cx="560" cy="105" r="${4 + 2 * Math.sin(lt * 6)}" fill="#fff6c8" ${S(1.5)}/>` + at(lt, 7.4, 600, 190, chip(0, 0, 'अरुंधती', MC.pink, 22)); }
  return g;
});
// 10 Vishwamitra king -> sage; Gayatri sun
const A10 = mk((lt) => {
  let g = bgForest(lt);
  const sage = lt > 3.6;
  g += fig(sage ? VISHW : { ...VAIKH, crown: 'king', dhoti: MC.maroon }, 380, FL + 50, 0.5, false, { armF: sage ? -60 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.5, 380, 100, chip(0, 0, sage ? 'विश्वामित्र' : 'राजा', sage ? MC.saffron : MC.maroon, 24));
  if (lt > 3.6) g += fade(prog(lt, 3.6, 4.4), glow(380, 200, 130, 0.7));
  if (lt > 5.6) { const k = ease(prog(lt, 5.6, 7)); g += sunFace(640, lerp(300, 190, k), 50) + glow(640, lerp(300, 190, k), 120, 0.6 * k) + at(lt, 7, 640, 290, chip(0, 0, 'गायत्री', MC.saffron, 26)); }
  return g;
});
// 11 remembrance diyas
const A11 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + glow(480, 200, 260, 0.3);
  SAGES.forEach((o, i) => { const x = 90 + i * 130; g += fade(prog(lt, i * 0.3, i * 0.3 + 0.5), fig(o, x, FL + 40, 0.3, false, { armF: -100, armB: -100, headTilt: 10, eyeOpen: 0.2 }) + diya(x, FL + 70, 0.7, lt + i)); });
  g += at(lt, 3.6, 480, 110, chip(0, 0, 'ऋषियों की याद', MC.saffron, 30));
  return g;
});
// 12 two versions of vrat katha
const A12 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'व्रत कथा', MC.red, 32));
  g += book(480, 230, 1.3, 0.6 + 0.2 * Math.sin(lt * 2));
  g += at(lt, 3.6, 220, 260, `<g>${glow(0, 0, 80, 0.5)}<rect x="-60" y="-80" width="120" height="160" rx="8" fill="${MC.cream}" ${S(4)}/><path d="M-36,-40 H36 M-36,-10 H36 M-36,20 H20" stroke="${MC.maroon}" stroke-width="5"/></g>`) + at(lt, 5.2, 740, 260, `<g>${glow(0, 0, 80, 0.5)}<rect x="-60" y="-80" width="120" height="160" rx="8" fill="${MC.cream}" ${S(4)}/><path d="M-36,-40 H36 M-36,-10 H36 M-36,20 H20" stroke="${MC.blue}" stroke-width="5"/></g>`);
  return g;
});
// 13 Krishna tells Yudhishthira
const A13 = mk((lt) => {
  let g = bgCourt(lt);
  g += fig(YUDH, 300, FL + 40, 0.46, false, { armF: lt > 3 ? -100 : 8, armB: lt > 3 ? -100 : -6, eyeOpen: blink(lt) }) + fig(KRISH, 620, FL + 40, 0.48, true, { armF: lt > 5.2 ? -80 + sway(lt, 8, 3) : 8, armB: -6, eyeOpen: blink(lt + 0.5) });
  g += at(lt, 0.4, 300, 100, chip(0, 0, 'युधिष्ठिर', MC.green, 24)) + at(lt, 1.8, 480, 190, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 36, MC.red, 'Hind')}`);
  g += at(lt, 5.4, 620, 100, chip(0, 0, 'श्रीकृष्ण', MC.blue, 24));
  return g;
});
// 14 Sumitra and Jayashri
const A14 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + house(700, 1.1);
  g += fig(SUMITRA, 300, FL + 50, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(JAYA, 430, FL + 50, 0.44, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 0.7) });
  g += at(lt, 1.0, 300, 100, chip(0, 0, 'सुमित्र', MC.saffron, 24));
  g += at(lt, 4.8, 440, 130, chip(0, 0, 'जयश्री', MC.red, 24));
  return g;
});
// 15 careless with purity rules; they pass away
const A15 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  const fadeO = 1 - prog(lt, 5.4, 7.2);
  g += fade(fadeO, fig(SUMITRA, 300, FL + 50, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(JAYA, 430, FL + 50, 0.44, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 0.7) }));
  g += at(lt, 2.2, 620, 330, pot(0, 0, 1, '#ddd')) + at(lt, 3.6, 620, 330, cross(0, -20, 1.2));
  if (lt > 5.4) { const k = prog(lt, 5.4, 8); g += glow(360, lerp(320, 100, k), 80, 0.9 * (1 - k * 0.3)) + `<g opacity="${1 - k * 0.4}" transform="translate(360,${lerp(320, 100, k)})"><ellipse rx="26" ry="38" fill="#fff6c8" opacity=".9"/></g>` + at(lt, 5.8, 480, 80, `<path d="M-60,0 L60,0" stroke="${INK}" stroke-width="2" opacity="0"/>`); }
  return g;
});
// 16 next birth: ox and dog come to son's house
const A16 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + house(700, 1.1);
  const a = ease(prog(lt, 0.5, 5));
  g += ox(lerp(-100, 520, a), FL + 40, 0.7, false, lt) + dog(lerp(-300, 380, a), FL + 40, 0.7, false, lt);
  g += at(lt, 5.4, 700, 120, chip(0, 0, 'बेटे का घर', MC.green, 24));
  return g;
});
// 17 Sumati performs shraddha
const A17 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 0.2, 480, 70, chip(0, 0, 'सुमति', MC.blue, 28));
  g += fig(SUMATI, 340, FL + 50, 0.46, false, { armF: lt > 1 ? -70 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += diya(500, FL + 30, 1, lt) + diya(580, FL + 30, 1, lt + 1);
  [0, 1, 2].forEach((i) => { g += at(lt, 3 + i * 0.4, 440 + i * 70, FL - 40, `<ellipse rx="26" ry="18" fill="${MC.cream}" ${S(3)}/>`) });
  g += at(lt, 4.6, 740, 330, `<path d="M-40,40 L-40,-40 M40,40 L40,-40" stroke="${INK}" stroke-width="0"/>` + chip(0, 0, 'श्राद्ध', MC.red, 26));
  return g;
});
// 18 kheer, snake poisons it
const A18 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + house(780, 1);
  g += pot(400, FL - 10, 1.6, MC.cream);
  g += at(lt, 0.6, 400, FL - 80, `<ellipse rx="64" ry="14" fill="#fff6e0" ${S(2)}/>`);
  if (lt > 2.6) { const k = ease(prog(lt, 2.6, 4.2)); g += snake(lerp(80, 340, k), lerp(150, 190, k), lt); }
  if (lt > 4.2) g += at(lt, 4.2, 400, 150, `<circle r="12" fill="${MC.green}" ${S(2)}/>`);
  return g;
});
// 19 dog sees, thinks of Brahmin guests
const A19 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += pot(560, FL - 10, 1.3, MC.cream) + `<circle cx="560" cy="${FL - 70}" r="10" fill="${MC.green}" opacity=".8"/>`;
  g += dog(280, FL + 40, 0.8, false, lt);
  g += at(lt, 0.8, 380, 150, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 36, MC.red, 'Hind')}`);
  g += at(lt, 3.0, 700, 230, bubbleThink(lt));
  return g;
});
function bubbleThink(lt: number) { return `<ellipse rx="130" ry="90" fill="${MC.cream}" ${S(4)}/><g transform="translate(0,20)">${fig(SUMITRA, 0, 70, 0.22, false, { armF: 8, armB: -6, headTilt: 12 })}</g><path d="M-30,-70 q30,-20 60,0" fill="none" stroke="${MC.red}" stroke-width="5"/>`; }
// 20 dog touches, beaten
const A20 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + house(800, 0.9);
  g += pot(420, FL - 10, 1.4, MC.cream);
  const dd = lt < 3 ? lerp(180, 330, ease(prog(lt, 0.5, 1.8))) : lerp(330, 200, ease(prog(lt, 4.2, 5.4)));
  g += dog(dd, FL + 40, 0.8, false, lt);
  const hit = lt > 3.1;
  g += fade(prog(lt, 2.6, 3.2), fig(WOMAN, 620, FL + 50, 0.46, true, { armF: hit ? -110 + (lt < 4.2 ? 30 * Math.sin(lt * 18) : 0) : 8, armB: -6, eyeOpen: blink(lt) }, { dhoti: MC.red }));
  if (lt > 3.4 && lt < 4.4) g += `<g transform="translate(${dd + 90},${FL - 90})">${cross(0, 0, 0.8)}</g>`;
  if (lt > 6) g += at(lt, 6.0, 300, 190, `<circle r="40" fill="${MC.cream}" ${S(3)}/>${T(0, -2, 'खाना', 20, MC.red)}${cross(0, 6, 0.8)}`);
  return g;
});
// 21 night: ox and dog talk, Sumati listens
const A21 = mk((lt) => {
  let g = bgNight(lt) + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#3d2216"/>` + house(800, 0.9);
  g += ox(300, FL + 40, 0.8, false, lt) + dog(480, FL + 40, 0.8, true, lt);
  g += at(lt, 1.2, 330, 200, `<ellipse rx="50" ry="30" fill="${MC.cream}" ${S(3)}/><circle cx="-14" cy="0" r="4"/><circle cx="0" cy="0" r="4"/><circle cx="14" cy="0" r="4"/>`) + at(lt, 3.2, 470, 190, `<ellipse rx="50" ry="30" fill="${MC.cream}" ${S(3)}/><circle cx="-14" cy="0" r="4"/><circle cx="0" cy="0" r="4"/><circle cx="14" cy="0" r="4"/>`);
  g += fade(prog(lt, 4.6, 5.6), fig(SUMATI, 680, FL + 50, 0.42, true, { armF: 8, armB: -6, headTilt: 8, eyeOpen: 1 })) + at(lt, 8.6, 680, 100, `<circle r="30" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '!', 36, MC.red, 'Hind')}`);
  if (lt > 10) g += glow(390, FL - 120, 90 * prog(lt, 10, 11), 0.6);
  return g;
});
// 22 Sumati goes to sages; vrat
const A22 = mk((lt) => {
  let g = bgForest(lt) + hut(760, 1);
  const x = lerp(-60, 330, ease(prog(lt, 0, 2.2)));
  g += fig(SUMATI, x, FL + 50, 0.44, false, { armF: lt > 2.4 ? -100 : 8, armB: lt > 2.4 ? -100 : -6, headTilt: lt > 2.4 ? 18 : 0, legSwing: walk(lt, lt < 2.2), eyeOpen: blink(lt) });
  g += seated(SAGES[1], 560, FL - 40, 0.42, true, { armF: lt > 3 ? -60 + sway(lt, 8, 3) : 8, armB: 8, eyeOpen: blink(lt) }, {}, MC.saffron);
  if (lt > 7.5) g += at(lt, 7.5, 330, 130, `<g>${glow(0, 0, 60, 0.7)}<path d="M0,40 C-40,10 -30,-30 0,-14 C30,-30 40,10 0,40Z" fill="${MC.pink}" ${S(3)}/></g>`) + diya(450, FL + 40, 0.9, lt);
  if (lt > 9.4) g += at(lt, 9.4, 480, 80, chip(0, 0, 'व्रत', MC.green, 28));
  return g;
});
// 23 parents freed
const A23 = mk((lt) => {
  let g = bgPlain('#fbe9c4') + glow(480, 220, 260, 0.6);
  const k = ease(prog(lt, 2.4, 5.4));
  g += fade(1 - k, ox(380, FL + 40, 0.8, false, lt) + dog(560, FL + 40, 0.8, true, lt));
  g += fade(k, fig(SUMITRA, 380, lerp(FL + 40, FL - 30, k), 0.46, false, { armF: -100, armB: -100, eyeOpen: 1 }) + fig(JAYA, 560, lerp(FL + 40, FL - 30, k), 0.44, true, { armF: -100, armB: -100, eyeOpen: 1 }));
  g += petals(lt, 11, 30);
  g += at(lt, 3.0, 480, 80, chip(0, 0, 'मुक्ति', MC.saffron, 32));
  return g;
});
// 24 two versions split
const A24 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + `<rect x="478" y="0" width="6" height="${H}" fill="${INK}"/>`;
  g += at(lt, 0.2, 480, 70, chip(0, 0, 'कथा के दो रूप', MC.red, 30));
  g += at(lt, 0.8, 240, 170, badge(0, 0, '१', 'कथा', MC.green, 0.8)) + at(lt, 1.4, 720, 170, badge(0, 0, '२', 'कथा', MC.blue, 0.8));
  g += fade(prog(lt, 1.6, 2.4), ox(160, FL + 30, 0.55, false, lt) + dog(300, FL + 30, 0.55, false, lt));
  g += fade(prog(lt, 4, 4.8), fig(WOMAN, 720, FL + 50, 0.44, false, { armF: 8, armB: -6, headTilt: 10, eyeOpen: blink(lt) }));
  return g;
});
// 25 Uttanka's daughter
const A25 = mk((lt) => {
  let g = bgForest(lt) + hut(720, 1);
  g += at(lt, 0.6, 330, 110, chip(0, 0, 'उत्तंक की बेटी', MC.red, 26));
  g += fig({ ...WOMAN, skin: '#e0a06a' }, 360, FL + 50, 0.46, false, { armF: 8, armB: -6, headTilt: lt > 5.2 ? 16 : 6, eyeOpen: blink(lt) }, { dhoti: MC.white });
  if (lt > 5.4) g += `<g opacity="${prog(lt, 5.4, 6.4) * 0.6}"><rect x="0" y="0" width="${W}" height="${H}" fill="#2a1840" opacity=".4"/></g>` + at(lt, 7.6, 560, 190, `<ellipse rx="70" ry="40" fill="${MC.cream}" ${S(3)}/><path d="M-30,0 Q0,-20 30,0" fill="none" stroke="${INK}" stroke-width="5"/>`);
  if (lt > 11) g += at(lt, 11, 360, 110, `<path d="M-50,-20 q50,-40 100,0" fill="none" stroke="${MC.red}" stroke-width="6"/>`);
  return g;
});
// 26 she fasts, relief
const A26 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 230, 240, 0.5 * prog(lt, 1, 3));
  g += fig({ ...WOMAN, skin: '#e0a06a' }, 480, FL + 50, 0.5, false, { armF: -100, armB: -100, eyeOpen: 0.15, headTilt: 8 * (1 - prog(lt, 2, 4)) }, { dhoti: MC.white }) + diya(380, FL + 40, 0.9, lt) + diya(580, FL + 40, 0.9, lt + 1);
  g += at(lt, 4.6, 230, 130, chip(0, 0, 'माता-पिता के लिए', MC.green, 24)) + at(lt, 7.5, 740, 130, chip(0, 0, 'अपने लिए', MC.blue, 24));
  return g;
});
// 27 common message: forgiveness
const A27 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 220, 0.5);
  g += fig(MAN, 300, FL + 50, 0.46, false, { armF: -100, armB: -100, headTilt: 18, eyeOpen: blink(lt) }) + fig(SAGES[0], 650, FL + 50, 0.48, true, { armF: -60 + sway(lt, 6, 3), armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 1.4, 480, 90, chip(0, 0, 'क्षमा', MC.saffron, 36));
  return g;
});
// 28 monthly rules: scroll/calendar
const A28 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 0.3, 300, 250, badge(0, 0, '॥', 'पुरानी परंपरा', MC.maroon, 1.1));
  g += moon(660, 230, 70, lerp(0.05, 0.5, ease(prog(lt, 1, 6)))) + at(lt, 4.8, 660, 360, chip(0, 0, 'प्रायश्चित्त', MC.red, 24));
  return g;
});
// 29 modern view: respect and forgiveness
const A29 = mk((lt) => {
  let g = bgPlain('#fbe9c4') + sunFace(480, 110, 44);
  g += fig(WOMAN, 300, FL + 50, 0.46, false, { armF: -100, armB: -100, headTilt: 14, eyeOpen: blink(lt) }) + fig(SAGES[4], 640, FL + 50, 0.48, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 3.4, 300, 190, chip(0, 0, 'सम्मान', MC.green, 26)) + at(lt, 6.0, 640, 190, chip(0, 0, 'क्षमा', MC.red, 26));
  g += stars7(480, 70, 0.5, lt, 9, 0.2);
  return g;
});
// 30 women fast, river bath
const A30 = mk((lt) => {
  let g = bgWater(lt);
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'व्रत', MC.green, 30));
  [[200, 0], [380, 1], [560, 2]].forEach(([x, i]: any) => { g += fig(i % 2 ? { ...WOMAN, skin: '#eab88a' } : WOMAN, x, FL + 40 + (i ? 10 : 0), 0.4, false, { armF: lt > 4 ? -80 + 10 * Math.sin(lt * 3 + i) : 8, armB: lt > 4 ? -80 : -6, eyeOpen: blink(lt + i) }); });
  g += at(lt, 4.4, 760, 330, chip(0, 0, 'नदी · तालाब स्नान', MC.blue, 22));
  return g;
});
// 31 apamarga twigs, worship of seven symbols
const A31 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  if (lt < 6) {
    g += at(lt, 0.4, 480, 80, chip(0, 0, 'अपामार्ग', MC.green, 30));
    for (let i = 0; i < 5; i++) g += at(lt, 1 + i * 0.3, 300 + i * 90, 330, `<path d="M0,100 Q${10 * Math.sin(lt * 2 + i)},0 ${(i - 2) * 14},-110" fill="none" stroke="${MC.green}" stroke-width="7" stroke-linecap="round"/>` + [-60, -30, 0].map((y) => `<ellipse cx="${(i - 2) * 6 + 12}" cy="${y}" rx="14" ry="6" fill="${MC.leaf}" ${S(2)}/><ellipse cx="${(i - 2) * 6 - 12}" cy="${y - 12}" rx="14" ry="6" fill="${MC.leaf}" ${S(2)}/>`).join(''));
    g += fig(WOMAN, 140, FL + 50, 0.4, false, { armF: -70, armB: -6, eyeOpen: blink(lt) });
  } else {
    g += `<rect x="150" y="${FL - 110}" width="660" height="40" rx="10" fill="${MC.red}" ${S(4)}/>`;
    for (let i = 0; i < 7; i++) g += at(lt, 6.4 + i * 0.35, 210 + i * 90, FL - 150, `<path d="M-22,40 C-26,0 -12,-40 0,-44 C12,-40 26,0 22,40Z" fill="${['#e9b48a', '#cfd6dc'][i % 2]}" ${S(3)}/>`) + (lt > 7 ? fade(prog(lt, 7, 8), diya(210 + i * 90, FL - 100 + 100, 0.5, lt + i).replace(/translate\(([\d.]+),[\d.]+\)/, 'translate($1,' + (FL - 40) + ')')) : '');
    g += fig(WOMAN, 480, FL + 90, 0.38, false, { armF: -100, armB: -100, headTilt: 10, eyeOpen: 0.2 });
    g += at(lt, 7.6, 480, 70, chip(0, 0, 'सात ऋषि · पूजा', MC.saffron, 26));
  }
  return g;
});
// 32 rishichi bhaji
const A32 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e');
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'ऋषीची भाजी', MC.green, 32));
  g += at(lt, 0.8, 480, 360, pot(0, 0, 2.1, '#d9915a'));
  const veg = [[MC.green, 'M0,0 C20,-30 40,-30 50,0 C30,10 10,10 0,0Z'], [MC.red, 'M0,0 A18,18 0 1,1 36,0 A18,18 0 1,1 0,0Z'], [MC.saffron, 'M0,0 L40,-10 L30,20Z'], [MC.leaf, 'M0,0 C10,-30 40,-30 40,0 C20,20 10,20 0,0Z'], [MC.yellow, 'M0,0 A16,16 0 1,1 32,0 A16,16 0 1,1 0,0Z']];
  veg.forEach(([c, d]: any, i) => { const t0 = 3 + i * 0.8; if (lt > t0) { const k = ease(prog(lt, t0, t0 + 0.8)); const sx = 160 + i * 160; g += `<g transform="translate(${lerp(sx, 450 + (i - 2) * 20, k)},${lerp(160, 290, k) - 60 * Math.sin(Math.PI * k)})"><path d="${d}" fill="${c}" ${S(3)}/></g>`; } });
  g += fire(480, FL + 30, 0.9, lt);
  return g;
});
// 33 no plough; sathi rice
const A33 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#9a6a3a');
  g += `<rect x="40" y="${FL - 10}" width="420" height="${H - FL - 30}" fill="#8a5a2b"/>`;
  for (let i = 0; i < 4; i++) g += `<path d="M50,${FL + 4 + i * 20} H450" stroke="#5a3a1b" stroke-width="5"/>`;
  g += at(lt, 0.4, 250, FL - 100, `<g transform="translate(0,0)"><path d="M-80,-30 L40,-10" stroke="#8a5a2b" stroke-width="10" stroke-linecap="round"/><path d="M40,-10 L80,40 L48,40Z" fill="#cfd6dc" ${S(3)}/></g>`);
  g += at(lt, 3.6, 250, FL - 100, cross(0, 0, 2.2));
  g += at(lt, 3.4, 250, 110, chip(0, 0, 'हल की जुताई का अनाज नहीं', MC.red, 20));
  if (lt > 6.6) { g += `<rect x="500" y="${FL - 10}" width="420" height="${H - FL - 30}" fill="#7fa65a" opacity=".6"/>`; for (let i = 0; i < 9; i++) g += at(lt, 7 + i * 0.15, 530 + i * 46, FL - 20, `<path d="M0,20 Q${6 * Math.sin(lt * 2 + i)},-30 4,-80" fill="none" stroke="${MC.leaf}" stroke-width="5"/><ellipse cx="4" cy="-86" rx="7" ry="14" fill="${MC.yellow}" ${S(2)}/>`); g += at(lt, 8.2, 710, 110, chip(0, 0, 'साठी चावल', MC.green, 26)) + at(lt, 9.4, 710, 170, chip(0, 0, 'बिना जुताई', MC.saffron, 20)); }
  return g;
});
// 34 across regions, gotra sage remembered
const A34 = mk((lt) => {
  let g = bgPlain('#fbe9c4') + `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#c9a25e"/>` + temple(480, FL - 10, 0.5);
  g += at(lt, 0.4, 200, 120, chip(0, 0, 'उत्तर भारत', MC.red, 24)) + at(lt, 3.4, 760, 120, chip(0, 0, 'गुजरात', MC.blue, 24));
  g += fig(WOMAN, 180, FL + 50, 0.38, false, { armF: -70, armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 760, FL + 50, 0.38, true, { armF: -70, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 5.6) { const k = ease(prog(lt, 5.6, 7.2)); g += glow(480, 140, 120 * k, 0.6) + fade(k, fig(MUNI, 480, 270 + (1 - k) * 40, 0.3, false, { armF: -50, armB: -6, eyeOpen: 1 })); g += at(lt, 6.4, 480, 50, chip(0, 0, 'गोत्र के ऋषि', MC.saffron, 24)); }
  return g;
});
// 35 look at the stars, pranam
const A35 = mk((lt) => {
  let g = bgNight(lt) + stars7(480, 150, 1.2, lt, 0.3, 0.2) + glow(480, 150, 250, 0.2);
  g += fig(MAN, 380, FL + 60, 0.42, false, { armF: lt > 3.4 ? -100 : 8, armB: lt > 3.4 ? -100 : -6, headTilt: lt > 3.4 ? 18 : -14, eyeOpen: blink(lt) }) + fig(WOMAN, 540, FL + 60, 0.4, false, { armF: lt > 3.4 ? -100 : 8, armB: lt > 3.4 ? -100 : -6, headTilt: lt > 3.4 ? 18 : -14, eyeOpen: blink(lt + 1) });
  return g;
});
// 36 Barsana
const A36 = mk((lt) => {
  let g = bgPlain('#fde9d0', '#d9a066') + palace(480, FL - 10, 0.75);
  g += at(lt, 5.4, 480, 80, chip(0, 0, 'बरसाना', MC.pink, 36));
  g += `<g opacity=".9">${lotus(150, FL + 20, 0.7, 1)}${lotus(820, FL + 20, 0.7, 1)}</g>`;
  g += petals(lt, 5, 20);
  return g;
});
// 37 baby with closed eyes, Radha
const A37 = mk((lt) => {
  let g = bgPlain('#fbe9c4') + glow(480, 280, 240, 0.4);
  g += at(lt, 0.6, 480, 360, baby(0, 0, 1.6));
  g += fig(QUEEN, 250, FL + 50, 0.46, false, { armF: -40, armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 710, FL + 50, 0.44, true, { armF: -40, armB: -6, eyeOpen: blink(lt + 1) });
  if (lt > 6.5) g += at(lt, 6.5, 480, 150, `<circle r="34" fill="${MC.cream}" ${S(3)}/>${T(0, 12, '?', 40, MC.red, 'Hind')}`);
  return g;
});
// 38 next video title
const A38 = mk((lt) => {
  let g = bgPlain(MC.maroon, MC.maroon) + `<rect x="30" y="30" width="900" height="460" fill="url(#dotsW)" opacity=".15"/>`;
  g += at(lt, 0.2, 480, 190, chip(0, 0, 'अगला वीडियो', MC.yellow, 28)) + at(lt, 0.8, 480, 300, T(0, 0, 'राधा अष्टमी', 66, MC.yellow));
  g += lotus(480, 440, 0.9, ease(prog(lt, 0.6, 2)));
  return g;
});
// 39 comment prompt
const A39 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 240, 0.5);
  g += fig(WOMAN, 330, FL + 50, 0.46, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 630, FL + 50, 0.46, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.6, 330, 150, bubble(0, 0, 'आपके घर में क्या बनता है?', 330, 22)) + at(lt, 4.2, 640, 150, bubble(0, 0, 'आपके गोत्र के ऋषि?', 300, 22));
  g += stars7(480, 70, 0.4, lt, 8, 0.2);
  return g;
});
// 40 Jai Siya Ram
const A40 = mk((lt) => {
  let g = bgPlain('#ffd59a', MC.saffron) + sunFace(480, 150, 56 + 3 * Math.sin(lt));
  g += fig(RAM, 200, FL + 40, 0.5, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + fig(SITA, 760, FL + 40, 0.48, true, { armF: -60, armB: -6, eyeOpen: blink(lt + 0.6) });
  g += at(lt, 0.8, 480, 300, T(0, 0, 'जय सिया राम', 54, MC.red)) + petals(lt, 9, 24);
  return g;
});

const LIST: [number, number, any][] = [
  [0, 10.7, A1], [10.7, 21.6, A2], [21.6, 30.25, A3], [30.25, 43.78, A4], [43.78, 57.35, A5], [57.35, 72.29, A6], [72.29, 85.96, A7],
  [85.96, 96.06, A8], [96.06, 109.84, A9], [109.84, 119.84, A10], [119.84, 126.34, A11], [126.34, 134.6, A12], [134.6, 143.63, A13],
  [143.63, 152.62, A14], [152.62, 161.04, A15], [161.04, 172.0, A16], [172.0, 179.74, A17], [179.74, 186.62, A18], [186.62, 194.56, A19],
  [194.56, 204.53, A20], [204.53, 217.24, A21], [217.24, 228.17, A22], [228.17, 233.89, A23], [233.89, 239.96, A24], [239.96, 255.92, A25],
  [255.92, 265.13, A26], [265.13, 271.27, A27], [271.27, 281.05, A28], [281.05, 294.4, A29], [294.4, 303.36, A30], [303.36, 314.19, A31],
  [314.19, 322.91, A32], [322.91, 339.53, A33], [339.53, 349.83, A34], [349.83, 355.95, A35], [355.95, 363.21, A36], [363.21, 371.89, A37],
  [371.89, 375.92, A38], [375.92, 384.24, A39], [384.24, 387.3, A40],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
