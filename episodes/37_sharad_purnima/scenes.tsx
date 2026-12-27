// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, sunFace, bird, tree, prog, ease, lerp, clamp, cloud, lotus, temple, chip, pop, xdefs, rnd, blink, sway, palace,
  KRISH, MUNI, QUEEN, MAN, WOMAN, frame, bgNight, bgPlain, diya, bubble, book, scroll,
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
const glow = (x, y, r, o = 1) => `<circle cx="${x}" cy="${y}" r="${Math.max(1, r)}" fill="url(#glowY)" opacity="${o}"/>`;
const T = (x, y, txt, size = 34, col = INK, fam = 'NSB') => `<text x="${x}" y="${y}" text-anchor="middle" font-family="${fam}" font-weight="800" font-size="${size}" fill="${col}">${txt}</text>`;
const at = (lt, t, x, y, inner) => (lt > t ? `<g transform="translate(${x},${y}) scale(${pop(lt, t)})">${inner}</g>` : '');
const fade = (o, inner) => `<g opacity="${clamp(o).toFixed(3)}">${inner}</g>`;
const walk = (lt, on, k = 0) => (on ? 12 * Math.sin(lt * 7 + k) : 0);
const petals = (lt, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 50 + r() * 60, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; g += `<ellipse cx="${(x0 + 20 * Math.sin(lt * 2 + ph)).toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="4" fill="${i % 2 ? MC.pink : MC.yellow}" transform="rotate(${(lt * 90 + i * 30) % 360} ${x0} ${y})"/>`; } return g; };

const moon = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff6d8" ${S(4)}/><circle cx="${x - r * 0.3}" cy="${y - r * 0.2}" r="${r * 0.18}" fill="#f0e0b0"/><circle cx="${x + r * 0.35}" cy="${y + r * 0.3}" r="${r * 0.24}" fill="#f0e0b0"/>`;
// ---- cast ----
const GOP1 = { female: true, skin: '#d9915a' }, GOP2 = { female: true, skin: '#eab88a' }, GOP3 = { female: true, skin: '#c98a5a' };
const GOPS = [GOP1, GOP2, GOP3];
const LAKSH = { female: true, skin: '#eab88a', crown: 'king' };
const SHIVA = { female: true, skin: '#cfe0f0', crown: 'king' };
const PANDIT = MUNI;
const ELDER = { ...MUNI, skin: '#e0a06a' };
const BOY = { skin: '#d9915a', dhoti: MC.green, uttariya: MC.yellow };

// ---- props ----
const FLUTE = `<g transform="translate(9,-185) rotate(-80)"><rect x="-6" y="-70" width="12" height="150" rx="5" fill="#d9a441" ${S(3)}/><circle cy="-30" r="3" fill="${INK}"/><circle cy="-8" r="3" fill="${INK}"/><circle cy="14" r="3" fill="${INK}"/></g>`;
const TRIDENT = `<g transform="translate(9,-185)"><line x1="0" y1="-190" x2="0" y2="110" ${S(8)}/><line x1="0" y1="-190" x2="0" y2="110" stroke="#cfd6dc" stroke-width="4"/><path d="M-26,-210 Q-26,-170 0,-168 Q26,-170 26,-210 M0,-232 L0,-168" fill="none" ${S(6)}/></g>`;
const LAMP = `<g transform="translate(24,-170) scale(1.6)">${`<path d="M0,-34 C9,-20 8,-6 0,0 C-8,-6 -9,-20 0,-34Z" fill="${MC.yellow}" stroke="${INK}" stroke-width="2"/><path d="M-22,0 Q0,24 22,0Z" fill="#b3541e" stroke="${INK}" stroke-width="3"/>`}</g>`;
const notes = (lt, x, y, n = 5, dir = 1) => { let g = ''; for (let i = 0; i < n; i++) { const k = ((lt * 0.5 + i / n) % 1); g += `<g opacity="${(1 - k).toFixed(2)}" transform="translate(${x + dir * k * 220},${y - k * 90 + 14 * Math.sin(lt * 4 + i)})"><ellipse rx="9" ry="6" fill="${INK}"/><path d="M8,0 L8,-30 q10,2 12,12" fill="none" ${S(3)}/></g>`; } return g; };
const rings = (lt, x, y, n = 3, max = 260, col = '#fff6d8') => { let g = ''; for (let i = 0; i < n; i++) { const k = ((lt * 0.35 + i / n) % 1); g += `<circle cx="${x}" cy="${y}" r="${(20 + k * max).toFixed(0)}" fill="none" stroke="${col}" stroke-width="4" opacity="${(0.8 * (1 - k)).toFixed(2)}"/>`; } return g; };
const nightGround = (col = '#2f4a3a') => `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="${col}"/><rect x="0" y="${FL - 24}" width="${W}" height="6" fill="${INK}"/>`;
const night = (lt, mx = 780, my = 110, mr = 52) => bgNight(lt) + glow(mx, my, mr * 3.2, 0.7) + moon(mx, my, mr, 0.99);
const house = (x, y, s = 1, lit = false, lt = 0) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-70" y="-110" width="140" height="110" fill="#e9c98a" ${S(4)}/><path d="M-90,-110 L0,-190 L90,-110Z" fill="${MC.maroon}" ${S(4)}/><rect x="-20" y="-70" width="40" height="70" rx="6" fill="${lit ? MC.yellow : '#4a3a2a'}" ${S(3)}/>${lit ? glow(0, -40, 120 + 8 * Math.sin(lt * 5), 0.8) + diya(0, -4, 0.7, lt) : ''}</g>`;
const village = (lt, litIdx = -1, y = FL - 5) => [140, 330, 520, 710, 880].map((x, i) => house(x, y + (i % 2) * 10, 0.9, i === litIdx, lt)).join('');
const forestNight = (lt, mx = 780, my = 110) => night(lt, mx, my) + nightGround() + tree(70, FL - 10, 0.6) + tree(230, FL - 30, 0.42) + tree(900, FL - 10, 0.6) + tree(740, FL - 30, 0.42);
const yamuna = (lt) => { let g = `<rect x="0" y="${FL - 80}" width="${W}" height="110" fill="#2f5f9a"/>`; for (let i = 0; i < 7; i++) g += `<path d="M${-40 + ((i * 150 + lt * 18) % 1040)},${FL - 60 + (i % 3) * 26} q30,-10 60,0 t60,0" fill="none" stroke="#a9cdf0" stroke-width="3"/>`; return g; };
const sand = `<rect x="0" y="${FL - 6}" width="${W}" height="${H}" fill="#e7c98a"/><rect x="0" y="${FL - 10}" width="${W}" height="6" fill="${INK}"/>`;
const heart = (x, y, s = 1, col = MC.red) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M0,24 C-46,-8 -30,-44 0,-22 C30,-44 46,-8 0,24Z" fill="${col}" ${S(3)}/></g>`;
const thought = (x, y, w, inner) => `<g transform="translate(${x},${y})"><ellipse rx="${w}" ry="${w * 0.55}" fill="${MC.cream}" ${S(3)}/><circle cx="${-w * 0.6}" cy="${w * 0.7}" r="9" fill="${MC.cream}" ${S(2)}/><circle cx="${-w * 0.75}" cy="${w * 0.95}" r="5" fill="${MC.cream}" ${S(2)}/>${inner}</g>`;
const bowl = (x, y, s = 1, fill = '#fff6e0') => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-60,-30 Q0,60 60,-30Z" fill="#c9a25e" ${S(4)}/><ellipse cy="-30" rx="60" ry="14" fill="${fill}" ${S(4)}/><circle cx="-20" cy="-32" r="3" fill="${MC.saffron}"/><circle cx="14" cy="-30" r="3" fill="${MC.saffron}"/><circle cx="30" cy="-34" r="3" fill="${MC.saffron}"/></g>`;
const cradle = (x, y, s = 1, baby = 0) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,-10 Q0,50 70,-10Z" fill="${MC.maroon}" ${S(4)}/><line x1="-70" y1="-10" x2="-70" y2="-90" ${S(5)}/><line x1="70" y1="-10" x2="70" y2="-90" ${S(5)}/><line x1="-70" y1="-90" x2="70" y2="-90" ${S(5)}/>${baby > 0 ? `<g opacity="${baby}"><ellipse cx="0" cy="-14" rx="46" ry="22" fill="${MC.yellow}" ${S(3)}/><circle cx="-26" cy="-26" r="17" fill="#eab88a" ${S(3)}/><circle cx="-31" cy="-28" r="2" fill="${INK}"/></g>` : ''}</g>`;
const eye = (x, y, s = 1, lt = 0) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-110,0 Q0,-90 110,0 Q0,90 -110,0Z" fill="${MC.white}" ${S(5)}/><circle r="44" fill="${MC.blue}" ${S(4)}/><circle r="18" fill="${INK}"/>${glow(0, 0, 50 + 6 * Math.sin(lt * 4), 0.9)}${diya(0, 14, 0.5, lt)}</g>`;
const alpana = (x, y, s = 1, k = 1) => `<g transform="translate(${x},${y}) scale(${s})" opacity="${k}"><ellipse rx="160" ry="44" fill="none" stroke="#fffaf0" stroke-width="8"/><ellipse rx="110" ry="30" fill="none" stroke="#fffaf0" stroke-width="5" stroke-dasharray="3 12"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = i * Math.PI / 4; return `<g transform="translate(${160 * Math.cos(a) * 0.7},${44 * Math.sin(a) * 0.7})"><path d="M0,0 C-8,-12 -6,-28 0,-34 C6,-28 8,-12 0,0Z" fill="#fffaf0" transform="rotate(${i * 45})"/></g>`; }).join('') + `<circle r="14" fill="${MC.red}" stroke="#fffaf0" stroke-width="3"/></g>`;
const foot = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse rx="12" ry="22" fill="#fffaf0" stroke="${MC.red}" stroke-width="3"/>${[-10, -4, 2, 8].map((dx) => `<circle cx="${dx}" cy="-28" r="3" fill="#fffaf0" stroke="${MC.red}" stroke-width="2"/>`).join('')}</g>`;
const calendar = (x, y, s, day, mon) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-110" y="-120" width="220" height="240" rx="16" fill="${MC.cream}" ${S(5)}/><rect x="-110" y="-120" width="220" height="56" rx="16" fill="${MC.red}" ${S(5)}/>${T(0, -80, mon, 30, MC.cream)}${T(0, 52, day, 100, MC.maroon)}<circle cx="-60" cy="-126" r="8" fill="${INK}"/><circle cx="60" cy="-126" r="8" fill="${INK}"/></g>`;
const karwa = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-44,0 C-60,-50 -40,-80 -20,-90 L20,-90 C40,-80 60,-50 44,0Z" fill="#c9622a" ${S(4)}/><rect x="-22" y="-104" width="44" height="16" fill="#c9622a" ${S(3)}/><path d="M44,-60 q30,6 40,30" fill="none" ${S(4)}/><path d="M-36,-50 L36,-50 M-42,-26 L42,-26" stroke="${MC.yellow}" stroke-width="5"/></g>`;
const sieve = (x, y, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><circle r="46" fill="none" stroke="#c9a25e" stroke-width="8"/><circle r="46" fill="none" ${S(2)}/>${[-20, 0, 20].map((a) => `<line x1="-40" y1="${a}" x2="40" y2="${a}" stroke="#c9a25e" stroke-width="2"/>`).join('')}</g>`;
const stars = (lt, x, y, n = 8, r = 90) => { let g = ''; for (let i = 0; i < n; i++) { const a = i * 6.283 / n + lt * 2, k = 0.5 + 0.5 * Math.sin(lt * 6 + i); g += `<path d="M0,-12 L3,-3 L12,0 L3,3 L0,12 L-3,3 L-12,0 L-3,-3Z" fill="${MC.yellow}" transform="translate(${x + r * Math.cos(a)},${y + r * Math.sin(a) * 0.8}) scale(${0.4 + k * 0.6})" opacity="${k.toFixed(2)}"/>`; } return g; };
const sparks = (lt, x, y) => { let g = ''; for (let i = 0; i < 12; i++) { const a = i * 0.52, k = clamp(lt / 1.2); g += `<circle cx="${x + Math.cos(a) * 130 * k}" cy="${y - 150 + Math.sin(a) * 130 * k}" r="${5 * (1 - k)}" fill="${MC.yellow}"/>`; } return g; };

// ring of dancers around a centre. items: [{o, s, flip?}] alternate.
const ring = (lt, items, cx, cy, rx, ry, base = 0.3, spin = 0.5) => {
  const n = items.length; const arr = items.map((it, i) => { const a = lt * spin + i * 6.283 / n; return { it, a, y: cy + ry * Math.sin(a), x: cx + rx * Math.cos(a) }; }).sort((p, q) => p.y - q.y);
  return arr.map(({ it, a, x, y }, i) => fig(it.o, x, y + 70, base * (0.8 + 0.3 * Math.sin(a) * 0.5 + 0.15) , Math.cos(a) > 0, { armF: -100 + sway(lt, 8, 4 + i), armB: -100, eyeOpen: blink(lt + i), legSwing: 8 * Math.sin(lt * 6 + i) }, it.extra || {})).join('');
};
const raasItems = (nG, withK = true) => { const a = []; for (let i = 0; i < nG; i++) { a.push({ o: GOPS[i % 3] }); if (withK) a.push({ o: KRISH, extra: { feather: true } }); } return a; };

// ===== scenes =====
// 1 midnight, Lakshmi above sleeping village (0–7.88)
const A1 = mk((lt) => {
  let g = night(lt, 220, 100, 56) + nightGround('#26382c') + village(lt);
  const k = ease(prog(lt, 4.4, 7.0));
  if (lt > 4.4) g += glow(700, 190, 200 * k + 40, 0.7) + `<g opacity="${k.toFixed(2)}">${lotus(700, 250 + (1 - k) * 40, 0.9) + fig(LAKSH, 700, 240 + (1 - k) * 40 + 20, 0.34, false, { armF: -60, armB: -6, eyeOpen: 1 })}</g>`;
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'आधी रात', MC.maroon, 28));
  g += cloud(500 + 20 * Math.sin(lt * 0.4), 190, 0.5, '#6a6fa0') ;
  return g;
});
// 2 "को जागर्ति?" (7.88–16.64)
const A2 = mk((lt) => {
  let g = night(lt, 160, 100, 46) + nightGround('#26382c') + village(lt);
  g += glow(640, 280, 240, 0.8) + rings(lt, 640, 280, 3, 260, '#ffe9a8');
  g += lotus(640, 380, 1.0) + fig(LAKSH, 640, 400, 0.5, false, { armF: lt > 1.7 ? -70 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.2, 640, 50, chip(0, 0, 'को जागर्ति?', MC.red, 36));
  g += at(lt, 6.5, 200, 270, chip(0, 0, 'देवी लक्ष्मी', MC.pink, 26));
  return g;
});
// 3 Lakshmi walks; stops at lit house (16.64–24.75)
const A3 = mk((lt) => {
  let g = night(lt, 160, 100, 46) + nightGround('#26382c') + village(lt, lt > 4.3 ? 3 : -1);
  const x = lerp(-60, 600, ease(prog(lt, 0.2, 4.3)));
  g += glow(x, 300, 140, 0.5) + fig(LAKSH, x, FL + 55, 0.5, false, { armF: lt > 4.3 ? -70 : 8, armB: -6, legSwing: walk(lt, lt < 4.3), eyeOpen: blink(lt) });
  g += at(lt, 4.4, 710, 90, chip(0, 0, 'जो जागता है', MC.green, 24));
  return g;
});
// 4 flute in the forest (24.75–32.48)
const A4 = mk((lt) => {
  let g = forestNight(lt, 760, 110);
  g += fig(KRISH, 480, FL + 50, 0.55, false, { armF: lt > 1.3 ? -70 + sway(lt, 3, 6) : 8, armB: lt > 1.3 ? -40 : -6, eyeOpen: blink(lt) }, lt > 1.3 ? { handItem: FLUTE } : {});
  if (lt > 1.3) g += notes(lt, 540, 290, 5);
  g += at(lt, 4.7, 480, 90, chip(0, 0, 'शरद पूर्णिमा', MC.red, 34));
  return g;
});
// 5 clear autumn night, moon rises (32.48–42.14)
const A5 = mk((lt) => {
  const my = lerp(320, 110, ease(prog(lt, 0, 6.3)));
  let g = bgNight(lt) + glow(480, my, 180, 0.7) + moon(480, my, 56, 0.99);
  g += cloud(lerp(300, 1100, ease(prog(lt, 1, 5))), 130, 0.7, '#8d93c4') + cloud(lerp(700, 1300, ease(prog(lt, 0.5, 5))), 210, 0.55, '#8d93c4');
  g += yamuna(lt) + `<rect x="0" y="${FL + 20}" width="${W}" height="${H}" fill="#2f4a3a"/>` + tree(120, FL + 30, 0.6) + tree(840, FL + 30, 0.6);
  g += `<path d="M${480 - 40},${FL - 70} L${480 + 40},${FL - 70} L${480 + 110},${FL + 20} L${480 - 110},${FL + 20}Z" fill="#fff6d8" opacity="${(0.3 * prog(lt, 3, 6.3)).toFixed(2)}"/>`;
  g += at(lt, 4.3, 480, 440, chip(0, 0, 'शरद ऋतु', MC.green, 28));
  return g;
});
// 6 Krishna raises the flute (42.14–47.80)
const A6 = mk((lt) => {
  let g = forestNight(lt, 760, 110);
  g += at(lt, 0.2, 200, 100, `${book(0, 0, 0.5, 0.5)}`) + at(lt, 0.4, 200, 190, chip(0, 0, 'भागवत पुराण', MC.maroon, 22));
  const up = ease(prog(lt, 2.7, 3.7));
  g += fig(KRISH, 520, FL + 50, 0.58, false, { armF: lerp(8, -75, up), armB: lerp(-6, -40, up), eyeOpen: blink(lt) }, up > 0.5 ? { handItem: FLUTE } : {});
  if (up > 0.9) g += notes(lt, 580, 300, 4);
  return g;
});
// 7 gopis run (47.80–58.95)
const A7 = mk((lt) => {
  let g = forestNight(lt, 160, 100);
  GOPS.forEach((o, i) => { const x = lerp(-100 - i * 60, 300 + i * 190, ease(prog(lt, 0, 3.5))) + (lt > 3.5 ? 18 * (lt - 3.5) : 0); g += fig(o, x, FL + 55 + (i % 2) * 8, 0.46, false, { armF: -60 + 15 * Math.sin(lt * 8 + i), armB: 20, legSwing: walk(lt, true, i), eyeOpen: blink(lt + i) }); });
  g += at(lt, 4.4, 330, 180, `<path d="M-30,0 Q0,60 30,0Z" fill="#b3541e" ${S(4)}/><rect x="-34" y="-8" width="68" height="12" fill="#c9a25e" ${S(3)}/>`);
  g += at(lt, 6.25, 520, 170, `<circle r="26" fill="${MC.cream}" ${S(4)}/><circle r="18" fill="#bfe0f0" ${S(2)}/><line x1="0" y1="26" x2="0" y2="52" ${S(5)}/>`);
  g += at(lt, 8.85, 710, 180, `<path d="M-30,0 Q0,60 30,0Z" fill="#c9a25e" ${S(4)}/><path d="M-6,-20 C4,-34 4,-48 -2,-58 C-12,-44 -12,-28 -6,-20Z" fill="${MC.saffron}" ${S(2)}/>`);
  g += notes(lt, 880, 140, 4, -1);
  return g;
});
// 8 hear the call (58.95–63.83)
const A8 = mk((lt) => {
  let g = forestNight(lt, 160, 100);
  GOPS.forEach((o, i) => { g += fig(o, 280 + i * 130, FL + 55, 0.5, false, { armF: lt > 2.7 ? -110 : 8, armB: -6, headTilt: 8 * Math.sin(lt * 3 + i), eyeOpen: blink(lt + i) }); });
  g += notes(lt, 880, 250, 6, -1);
  g += at(lt, 2.7, 560, 110, chip(0, 0, 'बाँसुरी की पुकार', MC.maroon, 26));
  return g;
});
// 9 Krishna speaks: go home (63.83–74.55)
const A9 = mk((lt) => {
  let g = forestNight(lt, 160, 100);
  const x = (i) => lerp(-80, 140 + i * 110, ease(prog(lt, 0, 2.5)));
  GOPS.forEach((o, i) => { g += fig(o, x(i), FL + 55, 0.46, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 2.5, i), eyeOpen: blink(lt + i) }); });
  g += fig(KRISH, 700, FL + 50, 0.52, true, { armF: lt > 4.25 ? -60 + sway(lt, 6, 3) : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 4.5, 560, 130, bubble(0, 0, 'इतनी रात को क्यों?', 300, 26, INK));
  if (lt > 9.0) g += `<g opacity="${clamp(1)}"><rect x="360" y="90" width="400" height="80" fill="none"/></g>` + at(lt, 9.3, 560, 130, bubble(0, 0, 'घर लौट जाओ', 300, 30, MC.red)).replace('<g transform', '<g transform');
  return g;
});
// 10 gopis refuse (74.55–82.55)
const A10 = mk((lt) => {
  let g = forestNight(lt, 160, 100);
  const x = (i) => lerp(140 + i * 110, 250 + i * 100, ease(prog(lt, 1, 4)));
  GOPS.forEach((o, i) => { g += fig(o, x(i), FL + 55, 0.46, false, { armF: lt > 4 ? -110 : -50, armB: lt > 4 ? -100 : -6, eyeOpen: blink(lt + i) }); });
  g += fig(KRISH, 700, FL + 50, 0.52, true, { armF: -50, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 500, 120, thought(0, 0, 80, `<path d="M-30,10 L0,-24 L30,10Z" fill="${MC.red}" ${S(2)}/><rect x="-22" y="10" width="44" height="26" fill="${MC.yellow}" ${S(2)}/>`));
  g += at(lt, 5.2, 440, 120, bubble(0, 0, 'हमें मत लौटाइए', 320, 28, MC.red)) + at(lt, 6.4, 500, 60, heart(0, 0, 0.8));
  return g;
});
// 11 Krishna leads to the Yamuna (82.55–90.97)
const A11 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 120, 220, 0.7) + moon(480, 120, 56, 0.99) + yamuna(lt) + sand;
  const kx = lerp(120, 480, ease(prog(lt, 0, 4.5)));
  g += fig(KRISH, kx, FL + 50, 0.52, false, { armF: -70, armB: -6, legSwing: walk(lt, lt < 4.5), eyeOpen: blink(lt) });
  GOPS.forEach((o, i) => { g += fig(o, kx - 90 - i * 85, FL + 55, 0.44, false, { armF: -70, armB: 20, legSwing: walk(lt, lt < 4.5, i + 1), eyeOpen: blink(lt + i) }); });
  g += at(lt, 5.0, 480, 70, chip(0, 0, 'यमुना किनारे', MC.blue, 28));
  g += tree(60, FL + 10, 0.55) + tree(900, FL + 10, 0.55);
  return g;
});
// 12 Maha-raas (90.97–101.81)
const A12 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 110, 240, 0.7) + moon(480, 110, 58, 0.99) + yamuna(lt) + sand + stars(lt, 480, 260, 8, 330);
  const items = lt < 2.2 ? [{ o: GOP1 }, { o: GOP2 }, { o: GOP3 }, { o: KRISH, extra: { feather: true } }, { o: GOP1 }, { o: GOP2 }] : raasItems(6);
  g += ring(lt, items, 480, 330, 330, 54, 0.36, 0.5);
  g += at(lt, 1.5, 480, 455, chip(0, 0, 'महारास', MC.red, 36));
  if (lt > 7.8) g += glow(480, 330, 120, 0.6 * Math.abs(Math.sin(lt * 3)));
  return g;
});
// 13 pride (101.81–111.43)
const A13 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 110, 240, 0.6) + moon(480, 110, 58, 0.99) + yamuna(lt) + sand;
  g += ring(lt, raasItems(3), 480, 330, 300, 46, 0.36, 0.35);
  if (lt > 4.9) {
    const k = prog(lt, 4.9, 6.5);
    g += fig(GOP2, 200, FL + 60, 0.5, false, { armF: 8, armB: -6, headTilt: -8, eyeOpen: blink(lt) });
    g += at(lt, 5.0, 260, 150, thought(0, 0, 90, `<circle r="${20 + 12 * Math.sin(lt * 4)}" fill="${MC.red}" opacity=".85" ${S(3)}/>`)) + at(lt, 5.4, 480, 70, chip(0, 0, 'अभिमान', MC.maroon, 32));
  }
  return g;
});
// 14 Krishna vanishes (111.43–118.04)
const A14 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 110, 240, 0.6) + moon(480, 110, 58, 0.99) + yamuna(lt) + sand;
  const vis = 1 - prog(lt, 2.4, 3.2);
  GOPS.forEach((o, i) => { g += fig(o, 250 + i * 230, FL + 60, 0.46, false, { armF: lt > 4.0 ? -30 : -100, armB: lt > 4.0 ? -10 : -100, headTilt: lt > 4.0 ? 10 * Math.sin(lt * 4 + i) : 0, eyeOpen: blink(lt + i) }); });
  if (vis > 0.01) g += fade(vis, fig(KRISH, 480, FL + 60, 0.5, false, { armF: -100, armB: -100, eyeOpen: 1 }, { feather: true }));
  if (lt > 2.4) g += sparks(lt - 2.4, 480, FL + 40);
  g += at(lt, 2.6, 480, 80, chip(0, 0, 'अंतर्धान', MC.blue, 32));
  return g;
});
// 15 searching (118.04–127.78)
const A15 = mk((lt) => {
  let g = forestNight(lt, 800, 100);
  g += tree(480, FL - 10, 0.7) + tree(350, FL, 0.5);
  GOPS.forEach((o, i) => { const x = 140 + i * 230 + 30 * Math.sin(lt * 0.9 + i * 2); g += fig(o, x, FL + 55, 0.46, Math.cos(lt * 0.9 + i * 2) < 0, { armF: -120 + 15 * Math.sin(lt * 4 + i), armB: -80, legSwing: walk(lt, true, i), eyeOpen: blink(lt + i) }); });
  g += at(lt, 4.3, 700, 190, chip(0, 0, 'पेड़ों से पूछा', MC.green, 24));
  g += at(lt, 7.1, 300, 120, bubble(0, 0, 'कृष्ण कहाँ हैं?', 280, 26, INK));
  return g;
});
// 16 sing Gopi Geet (127.78–135.76)
const A16 = mk((lt) => {
  let g = night(lt, 480, 100, 52) + nightGround() + tree(80, FL - 10, 0.6) + tree(880, FL - 10, 0.6);
  GOPS.forEach((o, i) => { g += seated(o, 300 + i * 180, FL - 10, 0.42, false, { armF: -90, armB: -90, headTilt: -8, eyeOpen: blink(lt + i) }, {}, MC.maroon); });
  g += notes(lt, 330, 240, 5) + notes(lt + 0.4, 520, 250, 5);
  g += at(lt, 3.5, 480, 100, chip(0, 0, 'गोपी गीत', MC.red, 32));
  return g;
});
// 17 Krishna returns, raas, long night (135.76–146.62)
const A17 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 110, 240, 0.7) + moon(480, 110, 58, 0.99) + yamuna(lt) + sand;
  if (lt < 3.0) {
    GOPS.forEach((o, i) => { g += seated(o, 220 + i * 100, FL - 10, 0.42, false, { armF: -90, armB: -90, eyeOpen: blink(lt + i) }, {}, MC.saffron); });
    g += fade(prog(lt, 2.4, 3.0), fig(KRISH, 700, FL + 55, 0.52, true, { armF: -50, armB: -6, eyeOpen: blink(lt) })) + (lt > 2.4 ? sparks(lt - 2.4, 700, FL + 40) : '');
  } else g += ring(lt, raasItems(3), 480, 330, 320, 50, 0.3, 0.5);
  g += at(lt, 5.2, 480, 455, chip(0, 0, 'रुकी हुई रात', MC.blue, 28));
  return g;
});
// 18 Shiva as gopi (146.62–158.64)
const A18 = mk((lt) => {
  let g = bgNight(lt) + glow(240, 110, 240, 0.6) + moon(240, 110, 52, 0.99) + yamuna(lt) + sand;
  g += `<g opacity=".95">${ring(lt, raasItems(2), 300, 340, 220, 38, 0.24, 0.5)}</g>`;
  const sx = lerp(1060, 720, ease(prog(lt, 3.7, 6.5)));
  if (lt > 3.7) g += glow(sx, 300, 140, 0.5) + fig(SHIVA, sx, FL + 70, 0.5, true, { armF: -20, armB: -6, legSwing: walk(lt, lt < 6.5), eyeOpen: blink(lt) }, { handItem: TRIDENT });
  g += at(lt, 0.3, 480, 75, chip(0, 0, 'ब्रज की लोक मान्यता', MC.maroon, 24));
  g += at(lt, 7.3, 720, 130, chip(0, 0, 'गोपेश्वर महादेव', MC.blue, 26));
  return g;
});
// 19 scroll: not in verses; ego dissolves (158.64–169.35)
const A19 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  if (lt < 5.2) {
    g += scroll(480, 250, 420, 230, '', [], MC.red).replace(/<text[^>]*>.*?<\/text>/g, '');
    g += fig(SHIVA, 480, FL + 40, 0.42, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { handItem: TRIDENT });
    g += at(lt, 1.9, 480, 90, chip(0, 0, 'मूल श्लोकों में नहीं', MC.maroon, 26));
  } else {
    const k = prog(lt, 6.6, 7.4);
    g += glow(480, 250, 220, 0.5) + fig(GOP2, 300, FL + 40, 0.5, false, { armF: 8, armB: -6, headTilt: -6 * (1 - k), eyeOpen: blink(lt) });
    g += `<g opacity="${(1 - k).toFixed(2)}" transform="translate(300,170) scale(${1 + 0.6 * k})"><circle r="${34 + 4 * Math.sin(lt * 5)}" fill="${MC.red}" ${S(3)}/></g>`;
    g += fade(k, fig(KRISH, 640, FL + 40, 0.52, true, { armF: -40, armB: -6, eyeOpen: blink(lt) }, { feather: true })) + at(lt, 5.4, 480, 80, chip(0, 0, 'अहंकार छूटा', MC.red, 30));
  }
  return g;
});
// 20 love without demand (169.35–176.72)
const A20 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 250, 300, 0.4) + nightGround();
  GOPS.forEach((o, i) => { g += fig(o, 150 + i * 120, FL + 55, 0.46, false, { armF: lt > 0.5 ? -40 : 8, armB: -6, eyeOpen: blink(lt + i) }); });
  g += fig(KRISH, 700, FL + 50, 0.54, true, { armF: -50, armB: -6, eyeOpen: blink(lt) }, { feather: true });
  g += at(lt, 2.9, 380, 120, chip(0, 0, 'कोई माँग नहीं', MC.maroon, 28));
  for (let i = 0; i < 4; i++) g += at(lt, 4.8 + i * 0.25, 340 + i * 90, 250 - 30 * Math.sin(i), heart(0, 0, 0.6 + 0.1 * i));
  return g;
});
// 21 raasleela stage (176.72–184.44)
const A21 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + temple(760, FL - 10, 0.8);
  g += fig(BOY, 120, FL + 30, 0.4, false, { armF: -80 + sway(lt, 10, 4), armB: -80, eyeOpen: blink(lt) }, { crown: 'ram', feather: true, skin: '#2c5e9e' });
  g += fig(GOP1, 250, FL + 30, 0.4, false, { armF: -80 - sway(lt, 10, 4), armB: -80 });
  g += fig(GOP2, 380, FL + 30, 0.4, true, { armF: -80 + sway(lt, 10, 4), armB: -80 });
  [520, 600, 680].forEach((x, i) => { g += fig(i % 2 ? MAN : WOMAN, x, FL + 60, 0.3, false, { armF: -20 + sway(lt, 6, 3 + i), armB: -6 }); });
  g += at(lt, 3.2, 300, 80, chip(0, 0, 'रासलीला', MC.red, 34)) + diya(880, FL - 4, 0.8, lt);
  return g;
});
// 22 bhagavata: unnamed special gopi (184.44–194.03)
const A22 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 280, 0.4);
  g += book(200, 190, 0.9, 0.5) + at(lt, 0.4, 200, 320, chip(0, 0, 'भागवत पुराण', MC.maroon, 24));
  if (lt > 3.0) g += at(lt, 3.0, 560, 100, chip(0, 0, 'राधा का नाम?', MC.red, 26));
  g += [0, 1, 2, 3].map((i) => fig(GOPS[i % 3], 470 + i * 90, FL + 50, 0.38, false, { armF: 8, armB: -6, eyeOpen: blink(lt + i) })).join('');
  if (lt > 6.6) g += at(lt, 6.6, 890, 300, `<text text-anchor="middle" font-size="90" font-family="NSB" font-weight="800" fill="${MC.red}">?</text>`);
  return g;
});
// 23 special gopi leaves with Krishna; later traditions (194.03–204.53)
const A23 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 110, 220, 0.5) + moon(480, 110, 48, 0.99) + nightGround();
  const x = lerp(300, 760, ease(prog(lt, 0.5, 4.5)));
  g += fig(KRISH, x, FL + 50, 0.5, false, { armF: -60, armB: -6, legSwing: walk(lt, lt < 4.5), eyeOpen: blink(lt) }, { feather: true }) + fig(GOP2, x - 80, FL + 55, 0.46, false, { armF: -50, armB: 20, legSwing: walk(lt, lt < 4.5, 2), eyeOpen: blink(lt) });
  if (lt > 4.9) g += at(lt, 4.9, 250, 80, chip(0, 0, 'गौड़ीय संप्रदाय', MC.blue, 24)) + at(lt, 6.2, 700, 80, chip(0, 0, 'ब्रह्मवैवर्त पुराण', MC.maroon, 24));
  return g;
});
// 24 Radha at the centre (204.53–209.44)
const A24 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 250, 300, 0.6) + nightGround();
  g += stars(lt, 480, 240, 8, 220) + fig(GOP2, 380, FL + 50, 0.55, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }, {}) + fig(KRISH, 580, FL + 50, 0.55, true, { armF: -60, armB: -6, eyeOpen: blink(lt + 1) }, { feather: true });
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'राधा रास की केंद्र', MC.pink, 28)) + at(lt, 2.4, 480, 130, chip(0, 0, 'दोनों मान्यताएँ', MC.green, 26));
  return g;
});
// 25 two forms: split (209.44–214.54)
const A25 = mk((lt) => {
  let g = `<rect width="480" height="${H}" fill="#142046"/><rect x="480" width="480" height="${H}" fill="#2a1a40"/>` + `<line x1="480" y1="0" x2="480" y2="${H}" stroke="${MC.yellow}" stroke-width="6"/>`;
  g += `<g transform="translate(0,0)">${ring(lt, raasItems(2), 240, 330, 150, 30, 0.26, 0.5)}</g>` + moon(240, 100, 40, 0.99);
  g += `<g>${lotus(720, 380, 0.6)}${fig(LAKSH, 720, 395, 0.34, false, { armF: -60, armB: -6, eyeOpen: blink(lt) })}</g>` + moon(720, 100, 40, 0.99);
  g += at(lt, 0.5, 240, 450, chip(0, 0, 'ब्रज', MC.red, 28)) + at(lt, 2.0, 720, 450, chip(0, 0, 'बंगाल · ओडिशा · असम', MC.pink, 22));
  return g;
});
// 26 Kojagari Bengal (214.54–224.18)
const A26 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 120, 260, 0.6) + moon(480, 110, 50, 0.99) + nightGround('#3a2a2a');
  g += alpana(480, FL + 40, 1.0, prog(lt, 0.5, 2)) + lotus(480, FL - 30, 0.7) + fig(LAKSH, 480, FL - 10, 0.38, false, { armF: -50, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'कोजागरी', MC.pink, 32)) + at(lt, 3.0, 140, 120, chip(0, 0, 'लक्ष्मी की रात', MC.red, 22)) + at(lt, 5.4, 800, 120, chip(0, 0, 'एक पूर्णिमा, दो कथाएँ', MC.blue, 22));
  g += diya(120, FL + 40, 0.8, lt) + diya(840, FL + 40, 0.8, lt);
  return g;
});
// 27 Lakshmi checks houses (224.18–237.91)
const A27 = mk((lt) => {
  let g = night(lt, 160, 100, 46) + nightGround('#26382c') + village(lt, lt > 9.2 ? 2 : -1);
  const x = lerp(100, 520, ease(prog(lt, 4.6, 9.2)));
  g += glow(x, 250, 120, 0.4) + fig(LAKSH, x, FL + 55, 0.46, false, { armF: lt > 9.2 ? -70 : 8, armB: -6, legSwing: walk(lt, lt > 4.6 && lt < 9.2), eyeOpen: blink(lt) });
  g += at(lt, 2.9, 600, 80, chip(0, 0, 'कौन जाग रहा है?', MC.red, 30));
  if (lt > 4.6 && lt < 9.2) g += `<g transform="translate(${x + 40},${FL - 220})">${eye(0, 0, 0.3, lt)}</g>`;
  return g;
});
// 28 Bengal families awake, lamps outside (237.91–244.99)
const A28 = mk((lt) => {
  let g = night(lt, 800, 100, 46) + nightGround('#3a2a2a');
  g += house(220, FL, 1.5, false, lt).replace('#4a3a2a', MC.yellow) + glow(220, FL - 90, 240, 0.4);
  g += fig(WOMAN, 480, FL + 55, 0.48, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }, { handItem: LAMP }) + fig(MAN, 620, FL + 55, 0.46, true, { armF: -90, armB: -90, eyeOpen: blink(lt + 1) });
  [60, 400, 740, 900].forEach((x, i) => { g += at(lt, 4.4 + i * 0.3, x, FL + 90, diya(0, 0, 0.8, lt + i)); });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'रात भर जागरण', MC.pink, 28));
  return g;
});
// 29 awake in the mind (244.99–253.07)
const A29 = mk((lt) => {
  let g = bgPlain('#fbe8c0', '#c9a25e') + glow(480, 230, 260, 0.4);
  g += seated(ELDER, 200, FL - 10, 0.42, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }, {}, MC.saffron) + seated(BOY, 330, FL - 10, 0.3, false, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }, {}, MC.saffron);
  g += at(lt, 0.5, 640, 200, eye(0, 0, 1.2, lt)) + at(lt, 2.7, 640, 360, chip(0, 0, 'मन भी सजग', MC.green, 30));
  return g;
});
// 30 folk tale intro (253.07–263.20)
const A30 = mk((lt) => {
  let g = night(lt, 800, 100, 46) + nightGround('#3a2a2a') + house(480, FL + 5, 1.6, true, lt);
  g += at(lt, 0.2, 480, 60, chip(0, 0, 'लोक कथा', MC.maroon, 34));
  if (lt > 4.3) { g += fig(MAN, 170, FL + 60, 0.46, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { beard: true }); g += at(lt, 4.4, 170, 120, chip(0, 0, 'साहूकार', MC.saffron, 22)); }
  if (lt > 5.2) g += fade(prog(lt, 5.2, 5.8), fig(WOMAN, 700, FL + 60, 0.46, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }));
  if (lt > 5.8) g += fade(prog(lt, 5.8, 6.4), fig(GOP3, 820, FL + 60, 0.4, true, { armF: 8, armB: -6, eyeOpen: blink(lt + 1) }));
  if (lt > 7.2) g += at(lt, 7.2, 760, 150, chip(0, 0, 'पूर्णिमा व्रत', MC.red, 24));
  return g;
});
// 31 elder keeps vow, younger leaves it (263.20–269.55)
const A31 = mk((lt) => {
  let g = night(lt, 480, 90, 46) + nightGround('#3a2a2a');
  g += diya(220, FL - 70, 1.1, lt) + fig(WOMAN, 220, FL + 55, 0.5, false, { armF: -70, armB: -60, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 220, 130, chip(0, 0, 'बड़ी बेटी: पूरा व्रत', MC.green, 22));
  if (lt > 2.8) { g += fig(GOP3, 720, FL + 55, 0.5, true, { armF: lt > 4 ? -30 : 8, armB: -6, eyeOpen: blink(lt) }) + at(lt, 3.0, 720, 130, chip(0, 0, 'छोटी: अधूरा', MC.red, 22)) + at(lt, 3.6, 600, 330, `<ellipse rx="40" ry="14" fill="#c9a25e" ${S(3)}/><circle cx="-10" cy="-8" r="10" fill="${MC.saffron}" ${S(2)}/>`); }
  return g;
});
// 32 empty cradle (269.55–275.02)
const A32 = mk((lt) => {
  let g = bgPlain('#e8d3a3', '#a87a4a') + glow(480, 250, 240, 0.3);
  const b = lt < 1.8 ? ease(prog(lt, 0.2, 0.9)) : 1 - ease(prog(lt, 2.2, 3.4));
  g += cradle(300, FL + 20, 1.3, b) + fig(GOP3, 620, FL + 55, 0.52, true, { armF: 8, armB: -6, headTilt: 18, eyeOpen: 0.3 });
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'लोक कथा', MC.maroon, 26));
  return g;
});
// 33 pandits, full fast, cradle full (275.02–288.65)
const A33 = mk((lt) => {
  let g = bgPlain('#f8e7bf', '#c9a25e') + glow(480, 250, 200, 0.18);
  if (lt < 4.0) {
    g += fig(PANDIT, 250, FL + 50, 0.5, false, { armF: -60 + sway(lt, 8, 4), armB: -6, eyeOpen: blink(lt) }) + fig(GOP3, 700, FL + 55, 0.5, true, { armF: 8, armB: -6, headTilt: 14, eyeOpen: 0.6 });
    g += at(lt, 1.2, 380, 140, bubble(0, 0, 'व्रत अधूरा क्यों?', 300, 26, INK));
  } else if (lt < 9.1) {
    g += fig(GOP3, 300, FL + 55, 0.5, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }) + diya(400, FL - 60, 1.1, lt) + moon(700, 110, 50, 0.99) + glow(700, 110, 150, 0.5);
    g += at(lt, 4.3, 480, 70, chip(0, 0, 'पूरे मन से व्रत', MC.green, 30));
    if (lt > 6.8) g += cradle(640, FL + 20, 1.2, ease(prog(lt, 6.8, 7.6))) + at(lt, 7.6, 640, 190, heart(0, 0, 1)) + petals(lt, 5, 14);
  } else {
    g += glow(480, 250, 200, 0.25) + cradle(300, FL + 20, 1.2, 1) + fig(GOP3, 640, FL + 55, 0.52, true, { armF: -50, armB: -6, eyeOpen: blink(lt) }) + at(lt, 9.4, 480, 80, chip(0, 0, 'पूरे मन से करो', MC.red, 34));
  }
  return g;
});
// 34 date (288.65–294.90)
const A34 = mk((lt) => {
  let g = bgNight(lt) + glow(700, 250, 300, 0.5) + moon(700, 250, 90, 0.99);
  g += at(lt, 0.2, 260, 270, calendar(0, 0, 1.1, '१४', 'अक्टूबर'));
  g += at(lt, 3.4, 260, 470, chip(0, 0, 'गुरुवार · २०२७', MC.red, 28));
  return g;
});
// 35 panchang, jagaran (294.90–302.87)
const A35 = mk((lt) => {
  let g = night(lt, 160, 100, 50) + nightGround('#3a2a2a') + temple(700, FL - 5, 0.8);
  g += at(lt, 0.3, 300, 200, `<rect x="-120" y="-90" width="240" height="180" rx="12" fill="${MC.cream}" ${S(4)}/>` + T(0, -30, 'पंचांग', 40, MC.maroon) + `<circle cx="0" cy="30" r="26" fill="#fff6d8" ${S(3)}/>`);
  if (lt > 4.0) g += [0, 1, 2].map((i) => fade(prog(lt, 4 + i * 0.4, 4.6 + i * 0.4), fig([WOMAN, MAN, GOP2][i], 180 + i * 130, FL + 60, 0.38, false, { armF: -90, armB: -90, eyeOpen: blink(lt + i) }))).join('') + at(lt, 4.1, 480, 70, chip(0, 0, 'उसी रात जागरण', MC.pink, 28)) + diya(80, FL + 30, 0.8, lt);
  return g;
});
// 36 kheer under moon (302.87–311.64)
const A36 = mk((lt) => {
  let g = night(lt, 480, 100, 56) + nightGround('#3a2a2a');
  g += `<path d="M${480 - 50},${180} L${480 + 50},${180} L${480 + 200},${FL + 20} L${480 - 200},${FL + 20}Z" fill="#fff6d8" opacity="${(0.12 + 0.05 * Math.sin(lt * 2)).toFixed(2)}"/>`;
  const k = ease(prog(lt, 1.0, 3.5));
  g += fig(WOMAN, lerp(150, 300, k), FL + 55, 0.5, false, { armF: lt > 3.5 ? -60 : -30, armB: -6, legSwing: walk(lt, lt < 3.5), eyeOpen: blink(lt) });
  g += bowl(520, lerp(FL - 40, FL + 20, k), 1.5) + at(lt, 3.8, 520, FL - 80, `<g>${stars(lt, 0, 0, 6, 70)}</g>`);
  g += at(lt, 0.3, 480, 480, chip(0, 0, 'चाँदनी में खीर', MC.pink, 30));
  return g;
});
// 37 morning prasad (311.64–318.08)
const A37 = mk((lt) => {
  let g = bgPlain('#ffe4a8', '#c9a25e') + sunFace(480, 110, 56);
  g += fig(WOMAN, 260, FL + 55, 0.5, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }, { handItem: LAMP.replace('translate(24,-170)', 'translate(24,-150)') }) + fig(BOY, 480, FL + 70, 0.36, false, { armF: -50, armB: -6, eyeOpen: blink(lt + 1) }) + fig(MAN, 700, FL + 55, 0.5, true, { armF: -50, armB: -6, eyeOpen: blink(lt + 2) });
  g += bowl(480, FL - 80, 1.1);
  g += at(lt, 3.6, 480, 490, chip(0, 0, 'परंपरा की आस्था', MC.maroon, 28));
  return g;
});
// 38 Maharashtra / Gujarat garba (318.08–327.34)
const A38 = mk((lt) => {
  let g = night(lt, 480, 100, 50) + nightGround('#3a2a2a');
  g += ring(lt, [{ o: WOMAN }, { o: MAN }, { o: GOP2 }, { o: BOY }, { o: GOP1 }, { o: MAN }, { o: GOP3 }, { o: BOY }], 480, 345, 330, 40, 0.3, 0.6);
  g += diya(480, FL - 20, 1.2, lt);
  g += at(lt, 0.3, 480, 480, chip(0, 0, 'कोजागिरी · गरबा', MC.red, 28));
  if (lt > 6.6) g += at(lt, 6.6, 140, 300, `<path d="M-30,0 Q0,60 30,0Z" fill="#e9d6b0" ${S(4)}/><path d="M-20,-14 q10,-20 0,-34 M6,-14 q10,-20 0,-34" fill="none" stroke="#fff" stroke-width="4"/>`) + at(lt, 7.0, 140, 360, chip(0, 0, 'मसाला दूध', MC.saffron, 20));
  return g;
});
// 39 Bengal alpana + Odisha Kumar Purnima (327.34–341.42)
const A39 = mk((lt) => {
  if (lt < 6.56) {
    let g = night(lt, 800, 100, 46) + nightGround('#4a3a3a');
    g += alpana(400, FL + 20, 1.5, prog(lt, 0.4, 3)) + fig(WOMAN, 620, FL + 55, 0.5, false, { armF: -40, armB: -6, eyeOpen: blink(lt) });
    [0, 1, 2].forEach((i) => { g += at(lt, 4.0 + i * 0.5, 250 + i * 140, FL + 120, foot(0, 0, 1.2)); });
    g += at(lt, 0.3, 480, 60, chip(0, 0, 'बंगाल: अल्पना', MC.pink, 28)) + at(lt, 4.2, 480, 160, chip(0, 0, 'लक्ष्मी जी के पाँव', MC.red, 22));
    return g;
  }
  const l = lt - 6.56;
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(700, 130, 54) + moon(220, 120, 36, 0.99) + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#c9a25e"/>`;
  [0, 1, 2].forEach((i) => { g += fig(GOPS[i], 300 + i * 120, FL + 55, 0.46, false, { armF: -100 + sway(l, 6, 3 + i), armB: -100, eyeOpen: blink(l + i) }); });
  g += at(l, 0.3, 480, 70, chip(0, 0, 'ओडिशा: कुमार पूर्णिमा', MC.green, 26));
  return g;
});
// 40 Banke Bihari (341.42–354.57)
const A40 = mk((lt) => {
  let g = night(lt, 160, 100, 46) + nightGround('#3a2a2a') + temple(480, FL - 5, 1.15);
  g += glow(480, 250, 160 + 10 * Math.sin(lt * 3), 0.7);
  g += fig(KRISH, 480, FL - 30, 0.34, false, { armF: lt > 5.9 ? -70 : 8, armB: lt > 5.9 ? -40 : -6, eyeOpen: blink(lt) }, { feather: true, ...(lt > 5.9 ? { handItem: FLUTE } : {}) });
  [200, 300, 660, 760, 860].forEach((x, i) => { g += fig(i % 2 ? MAN : WOMAN, x, FL + 85, 0.3, false, { armF: -90, armB: -90, eyeOpen: blink(lt + i) }); });
  g += at(lt, 1.9, 480, 60, chip(0, 0, 'बाँके बिहारी, वृंदावन', MC.maroon, 26)) + at(lt, 5.9, 480, 120, chip(0, 0, 'बाँसुरी और मुकुट', MC.yellow, 24));
  return g;
});
// 41 bhajan, rooftop, children's fair (354.57–365.87)
const A41 = mk((lt) => {
  if (lt < 3.76) {
    let g = bgPlain('#f8e7bf', '#c9a25e') + temple(760, FL - 5, 0.9);
    [0, 1, 2, 3].forEach((i) => { g += seated([WOMAN, MAN, GOP2, BOY][i], 120 + i * 130, FL - 5, 0.36, false, { armF: -90 + sway(lt, 8, 5 + i), armB: -90, eyeOpen: blink(lt + i) }, {}, MC.saffron); });
    g += notes(lt, 300, 230, 4) + at(lt, 0.3, 300, 70, chip(0, 0, 'भजन-कीर्तन', MC.red, 28));
    return g;
  }
  if (lt < 7.7) {
    let g = night(lt, 700, 110, 70) + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#6a4a3a"/><rect x="0" y="${FL - 14}" width="${W}" height="6" fill="${INK}"/>`;
    [0, 1, 2, 3].forEach((i) => { g += fig([MAN, WOMAN, BOY, GOP2][i], 200 + i * 110, FL + 60, i === 2 ? 0.3 : 0.44, false, { armF: lt > 4 ? -150 : 8, armB: -6, headTilt: -10, eyeOpen: blink(lt + i) }); });
    g += at(lt, 3.9, 480, 70, chip(0, 0, 'छत पर चाँद', MC.blue, 28));
    return g;
  }
  let g = bgNight(lt) + nightGround('#3a2a2a');
  [150, 480, 810].forEach((x, i) => { g += `<rect x="${x - 60}" y="${FL - 70}" width="120" height="60" fill="${MC.cream}" ${S(4)}/><path d="M${x - 80},${FL - 70} L${x - 50},${FL - 130} L${x + 50},${FL - 130} L${x + 80},${FL - 70}Z" fill="${[MC.red, MC.yellow, MC.green][i]}" ${S(4)}/>` + diya(x, FL - 135, 0.8, lt + i); });
  g += fig(BOY, 300, FL + 60, 0.34, false, { armF: -150 + sway(lt, 10, 5), armB: -6 }) + fig(BOY, 640, FL + 60, 0.34, true, { armF: -150 - sway(lt, 10, 5), armB: -6 }, { skin: '#c98a5a' });
  g += at(lt, 7.8, 480, 70, chip(0, 0, 'बच्चों का मेला', MC.saffron, 28));
  return g;
});
// 42 nobody alone; two stories (365.87–379.04)
const A42 = mk((lt) => {
  if (lt < 6.4) {
    let g = night(lt, 480, 100, 60) + `<rect x="0" y="${FL - 10}" width="${W}" height="${H}" fill="#6a4a3a"/>`;
    [0, 1, 2, 3, 4].forEach((i) => { g += fig([MAN, WOMAN, BOY, GOP2, ELDER][i], 180 + i * 150, FL + 60, i === 2 ? 0.3 : 0.44, false, { armF: i % 2 ? -20 : 8, armB: -6, eyeOpen: blink(lt + i) }); });
    g += at(lt, 0.4, 480, 480, chip(0, 0, 'सब मिलकर जागते हैं', MC.pink, 28)) + diya(480, FL + 100, 0.9, lt);
    return g;
  }
  let g = night(lt, 480, 90, 64) + nightGround();
  const l = lt - 6.4;
  g += at(l, 3.0, 240, 260, `${glow(0, 0, 150, 0.6)}${fig(KRISH, 0, 140, 0.48, false, { armF: -70, armB: -40, eyeOpen: blink(lt) }, { feather: true, handItem: FLUTE })}`);
  g += at(l, 4.85, 720, 260, `${glow(0, 0, 150, 0.6)}${lotus(0, 50, 0.9)}${fig(LAKSH, 0, 70, 0.48, false, { armF: -70, armB: -6, eyeOpen: blink(lt) })}`);
  g += at(lt, 6.5, 480, 480, chip(0, 0, 'दो कहानियाँ, एक रात', MC.red, 28));
  return g;
});
// 43 teaser: Veeravati (379.04–388.59)
const A43 = mk((lt) => {
  let g = night(lt, 740, 110, 56) + nightGround('#3a2a2a');
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'अगला वीडियो', MC.yellow, 28));
  const fall = ease(prog(lt, 6.3, 7.3));
  g += fig(QUEEN, 300, FL + 55, 0.52, false, { armF: lt > 4.1 ? 10 : -60, armB: -6, headTilt: lt > 4.1 ? 20 : 0, eyeOpen: blink(lt) });
  g += `<g transform="translate(640,${FL + 40}) rotate(${-fall * 80} 0 0)">${figure({ ...{ skin: '#e0a06a', crown: 'king', dhoti: MC.white, uttariya: MC.red }, pose: { armF: 8, armB: -6, eyeOpen: fall > 0.3 ? 0.1 : 1 } }).replace('<g>', '<g transform="scale(0.5)">')}</g>`;
  g += at(lt, 4.1, 300, 150, chip(0, 0, 'व्रत टूटा', MC.red, 26));
  return g;
});
// 44 Veeravati's fate (388.59–396.96)
const A44 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 250, 280, 0.35) + nightGround();
  g += fig(QUEEN, 480, FL + 55, 0.56, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }) + moon(780, 110, 48, 0.9) + stars(lt, 480, 220, 8, 240);
  g += at(lt, 0.3, 300, 80, chip(0, 0, 'रानी वीरावती', MC.pink, 30));
  g += at(lt, 4.9, 480, 505, chip(0, 0, 'करवा चौथ', MC.red, 34)) + at(lt, 5.1, 160, 330, karwa(0, 0, 1.2)) + at(lt, 5.3, 800, 330, sieve(0, 0, 1.2));
  return g;
});
// 45 comment + greeting (396.96–406.3)
const A45 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 230, 300, 0.4) + nightGround('#2a3a4a');
  if (lt < 6.3) {
    g += bowl(220, FL - 40, 1.2) + at(lt, 2.0, 480, 330, `<g>${[0, 1, 2].map((i) => `<circle cx="${(i - 1) * 40}" cy="0" r="28" fill="${[MC.red, MC.yellow, MC.green][i]}" ${S(3)}/>`).join('')}</g>`) + diya(740, FL - 30, 1.4, lt);
    g += at(lt, 0.3, 480, 90, chip(0, 0, 'खीर · गरबा · जागरण', MC.pink, 30)) + at(lt, 3.6, 480, 160, bubble(0, 0, 'कमेंट में बताइए', 300, 28, MC.red));
  } else {
    g += moon(780, 100, 50) + fig(KRISH, 480, FL + 55, 0.6, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }, { feather: true }) + at(lt, 6.5, 480, 200, T(0, 0, 'जय श्री कृष्ण', 56, MC.yellow)) + petals(lt, 7, 26);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 7.88, A1], [7.88, 16.64, A2], [16.64, 24.75, A3], [24.75, 32.48, A4], [32.48, 42.14, A5], [42.14, 47.80, A6], [47.80, 58.95, A7],
  [58.95, 63.83, A8], [63.83, 74.55, A9], [74.55, 82.55, A10], [82.55, 90.97, A11], [90.97, 101.81, A12], [101.81, 111.43, A13],
  [111.43, 118.04, A14], [118.04, 127.78, A15], [127.78, 135.76, A16], [135.76, 146.62, A17], [146.62, 158.64, A18], [158.64, 169.35, A19],
  [169.35, 176.72, A20], [176.72, 184.44, A21], [184.44, 194.03, A22], [194.03, 204.53, A23], [204.53, 209.44, A24], [209.44, 214.54, A25],
  [214.54, 224.18, A26], [224.18, 237.91, A27], [237.91, 244.99, A28], [244.99, 253.07, A29], [253.07, 263.20, A30], [263.20, 269.55, A31],
  [269.55, 275.02, A32], [275.02, 288.65, A33], [288.65, 294.90, A34], [294.90, 302.87, A35], [302.87, 311.64, A36], [311.64, 318.08, A37],
  [318.08, 327.34, A38], [327.34, 341.42, A39], [341.42, 354.57, A40], [354.57, 365.87, A41], [365.87, 379.04, A42], [379.04, 388.59, A43],
  [388.59, 396.96, A44], [396.96, 406.3, A45],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
