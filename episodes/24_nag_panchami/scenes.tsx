// @ts-nocheck
// Episode: Nag Panchami — Kaliya mardan (Bhagavata) + Astika / Sarpa Satra (Mahabharata)
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, garland, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, cloud, fire, lotus, moon, temple, chip, pop, xdefs, rnd, blink, sway, lotusInHand,
  KRISH, MUNI, QUEEN, MAN, WOMAN, frame, bgCourt, bgNight, bgPlain, bgWater, bgForest, diya, book, lying,
} from './mb3';
import { ox } from './mb2';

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
const P = prog;
const petals = (lt: number, seed = 3, n = 36) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 70 + r() * 70, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="6" ry="4" fill="${i % 3 ? MC.saffron : MC.pink}" ${S(1.2)} transform="rotate(${((lt * 120 + ph * 40) % 360).toFixed(0)} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };
const hx = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
const mix = (a: string, b: string, k: number) => { const A = hx(a), B = hx(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(k)).toString(16).padStart(2, '0')).join(''); };

// ---------- cast ----------
const BOY = { skin: '#d9915a', dhoti: MC.green, uttariya: MC.red };
const BOY2 = { skin: '#e0a06a', dhoti: MC.blue, uttariya: MC.yellow };
const NANDA = { skin: '#d9915a', crown: 'king', beard: true, dhoti: MC.white, uttariya: MC.blue };
const YASH = { female: true, skin: '#e0a06a' };
const PARIK = { skin: '#e2a46e', crown: 'king', dhoti: MC.blue, uttariya: MC.yellow };
const JANAM = { skin: '#c98a5a', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: MC.saffron };
const ASTIK = { skin: '#e9b48a', bun: true, dhoti: MC.white, uttariya: MC.green };
const INDRA = { skin: '#e0a06a', crown: 'king', dhoti: MC.blue, uttariya: MC.pink };
const SHIVA = { skin: '#d7e4f2', bun: true, dhoti: '#8a5a2b', uttariya: MC.white };
const VISHNU = { skin: '#3b7fc4', crown: 'ram', dhoti: MC.yellow, uttariya: MC.red };
const LAKSH = { female: true, skin: '#f3c38d' };
const DRAUP = { female: true, skin: '#e0a06a' };
const BALI = { skin: '#c98a5a', crown: 'king', beard: true, dhoti: MC.red, uttariya: MC.yellow };
const FATHER = { ...MUNI, skin: '#d9915a' };
const KCOL = '#27384f'; // Kaliya
const NCOL = MC.green;

// ---------- snake drawing ----------
const tongue = (x: number, y: number, t: number, dir = 1) => (Math.sin(t * 9) > 0 ? `<path d="M${x},${y} l${12 * dir},0 l${6 * dir},-4 M${x + 12 * dir},${y} l${6 * dir},4" fill="none" stroke="${MC.red}" stroke-width="3" stroke-linecap="round"/>` : '');
// horizontal slithering snake; head at far end
const serp = (x: number, y: number, len: number, t: number, o: any = {}) => {
  const n = 26, amp = o.amp ?? 14, w = o.w ?? 16, col = o.col || NCOL, dir = o.dir ?? 1, ph = o.ph || 0, sp = o.sp ?? 5;
  let d = '', px = 0, py = 0;
  for (let i = 0; i <= n; i++) { const u = i / n; px = x + dir * u * len; py = y + amp * Math.sin(u * 9 - t * sp + ph) * (0.35 + 0.65 * u); d += (i ? 'L' : 'M') + px.toFixed(1) + ',' + py.toFixed(1); }
  const hy = py, sc = w / 16;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w + 6}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${MC.yellow}" stroke-width="${w * 0.35}" stroke-dasharray="${w * 0.4} ${w * 0.9}" opacity=".85"/>` +
    `<g transform="translate(${px.toFixed(1)},${hy.toFixed(1)}) scale(${dir * sc},${sc})"><ellipse cx="8" cy="0" rx="19" ry="13" fill="${col}" ${S(3)}/><circle cx="12" cy="-3" r="5" fill="#fff" ${S(1.5)}/><circle cx="13" cy="-3" r="2.2" fill="${INK}"/>${tongue(26, 2, t)}</g>`;
};
// front-facing cobra hood. (x,y)=neck base, hood top is about y-170*s
const cobra = (x: number, y: number, s = 1, t = 0, o: any = {}) => {
  const col = o.col || NCOL, rot = o.rot ?? (Math.sin(t * 2 + (o.ph || 0)) * 4 * (o.sway ?? 1));
  const shut = o.shut;
  const eye = (ex: number) => shut ? `<path d="M${ex - 8},-128 l16,0" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>` : `<circle cx="${ex}" cy="-128" r="9" fill="#fff" ${S(2)}/><circle cx="${ex}" cy="-127" r="4" fill="${INK}"/>`;
  return `<g transform="translate(${x},${y}) rotate(${rot}) scale(${s})"><path d="M-24,0 L-18,-70 L18,-70 L24,0Z" fill="${col}" ${S(4)}/><path d="M0,-40 C-64,-52 -72,-132 -34,-158 C-14,-172 14,-172 34,-158 C72,-132 64,-52 0,-40Z" fill="${col}" ${S(4)}/>` +
    `<path d="M0,-52 C-36,-64 -42,-116 -22,-138 C-8,-146 8,-146 22,-138 C42,-116 36,-64 0,-52Z" fill="url(#dotsY)" ${S(2)} opacity=".9"/><path d="M-12,-100 C-8,-90 8,-90 12,-100" fill="none" ${S(2)}/>` +
    eye(-15) + eye(15) + (o.crown ? `<path d="M-26,-160 L-18,-186 L-8,-166 L0,-192 L8,-166 L18,-186 L26,-160Z" fill="${MC.yellow}" ${S(3)}/>` : '') +
    (shut ? '' : `<path d="M0,-108 l0,12 M0,-96 l-6,8 M0,-96 l6,8" stroke="${MC.red}" stroke-width="3" fill="none" stroke-linecap="round"/>`) + `</g>`;
};
// stacked coils
const coils = (cx: number, cy: number, rw: number, rh: number, n: number, col = KCOL, w = 26, t = 0) => {
  let g = '';
  for (let i = 0; i < n; i++) { const y = cy - i * (w * 0.75), r = rw * (1 - i * 0.08) + 3 * Math.sin(t * 2 + i); g += `<ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${rh}" fill="none" stroke="${INK}" stroke-width="${w + 6}"/><ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${rh}" fill="none" stroke="${col}" stroke-width="${w}"/><ellipse cx="${cx}" cy="${y}" rx="${r}" ry="${rh}" fill="none" stroke="${MC.yellow}" stroke-width="${w * 0.3}" stroke-dasharray="6 14" opacity=".7"/>`; }
  return g;
};
// Kaliya: coils + 5 hoods. (x,y) = water-level centre. Returns svg and hood tops (for standing on)
const HDX = [-100, -52, 0, 52, 100];
const kaliya = (x: number, y: number, s: number, t: number, o: any = {}) => {
  const nh = o.n ?? 5, droop = o.droop ?? 0, press: number[] = o.press || [];
  const order = [0, 4, 1, 3, 2]; let g = coils(x, y, 120 * s, 24 * s, 3, KCOL, 28 * s, t);
  const tops: number[][] = [];
  const idx = nh >= 5 ? [0, 1, 2, 3, 4] : nh === 3 ? [1, 2, 3] : [2];
  order.forEach((i) => {
    if (!idx.includes(i)) return;
    const hh = i === 2 ? 70 : i === 1 || i === 3 ? 48 : 30; const pr = (press[i] || 0) * 28;
    const by = y - (hh - droop * 40 + pr) * s - 10 * s + Math.sin(t * 2 + i) * 4 * (1 - droop);
    g += cobra(x + HDX[i] * s, by, 0.62 * s, t, { col: KCOL, ph: i, shut: droop > 0.5, rot: (droop * (i - 2) * 14), sway: 1 - droop });
    tops[i] = [x + HDX[i] * s, by - 170 * 0.62 * s * 0.98];
  });
  return { g, tops };
};
const garuda = (x: number, y: number, s: number, t: number) => { const fl = Math.sin(t * 9) * 22; return `<g transform="translate(${x},${y}) scale(${s})"><path d="M-70,6 L-130,30 L-120,6 L-140,-6 L-60,-8Z" fill="${MC.red}" ${S(4)}/><path d="M-6,-10 C-40,${-90 - fl} -110,${-84 - fl} -140,${-30 - fl} C-100,-40 -60,-24 -6,8Z" fill="${MC.yellow}" ${S(4)}/><ellipse cx="0" cy="0" rx="52" ry="30" fill="${MC.saffron}" ${S(4)}/><path d="M-30,-6 q30,-12 60,0" fill="none" ${S(2)}/><path d="M10,-14 C30,${-100 + fl} 90,${-96 + fl} 120,${-40 + fl} C80,-48 50,-26 16,6Z" fill="${MC.red}" ${S(4)}/><circle cx="56" cy="-30" r="20" fill="${MC.yellow}" ${S(4)}/><path d="M72,-30 L100,-18 L74,-14Z" fill="${MC.red}" ${S(3)}/><circle cx="60" cy="-34" r="5" fill="#fff" ${S(2)}/><circle cx="61" cy="-34" r="2" fill="${INK}"/><path d="M42,-46 L46,-68 L54,-52 L62,-70 L66,-48Z" fill="${MC.yellow}" ${S(3)}/><path d="M10,28 l-6,24 M-14,28 l-8,22" ${S(5)}/></g>`; };
const globe = (x: number, y: number, r: number) => `<g transform="translate(${x},${y})"><circle r="${r}" fill="${MC.blue}" ${S(4)}/><path d="M${-r * 0.7},${-r * 0.2} q${r * 0.3},${-r * 0.5} ${r * 0.6},${-r * 0.3} q${r * 0.2},${r * 0.4} ${-r * 0.2},${r * 0.5}Z M${r * 0.1},${r * 0.1} q${r * 0.5},${-r * 0.2} ${r * 0.6},${r * 0.3} q${-r * 0.3},${r * 0.4} ${-r * 0.7},${r * 0.1}Z" fill="${MC.leaf}" ${S(2)}/><circle r="${r}" fill="none" ${S(4)}/></g>`;
const splash = (x: number, y: number, k: number) => k <= 0 || k >= 1 ? '' : `<ellipse cx="${x}" cy="${y}" rx="${20 + 90 * k}" ry="${6 + 16 * k}" fill="none" stroke="#fff" stroke-width="4" opacity="${1 - k}"/>` + [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${x + (i - 2.5) * 22 * k * 1.5}" cy="${y - 80 * Math.sin(Math.PI * k) * (0.5 + (i % 3) * 0.3)}" r="${6 - 3 * k}" fill="#cfe6ff" ${S(1.5)}/>`).join('');

// ---------- backgrounds ----------
const bgPool = (lt: number, clear = 0, grass = true) => {
  const sky = mix('#dfd29a', '#f8e7bf', clear), wat = mix('#2f5a3a', '#3a86c8', clear), wat2 = mix('#3f7048', '#6bb0e0', clear);
  let g = `<rect width="${W}" height="${H}" fill="${sky}"/>`;
  g += `<path d="M0,300 Q200,250 380,290 T700,280 T960,290 L960,${H} L0,${H}Z" fill="${mix('#9a8a4a', '#79a05a', clear)}"/>`;
  g += `<path d="M0,${FL - 30} L340,${FL - 30} Q372,${FL - 10} 390,${H} L0,${H}Z" fill="${mix('#b89a5a', '#c9a25e', clear)}" ${S(3)}/>`;
  g += `<rect x="330" y="310" width="640" height="${H}" fill="${wat}"/>`;
  for (let i = 0; i < 6; i++) g += `<path d="M${340 + ((i * 130 + lt * 16) % 640)},${340 + i * 36} q25,-9 50,0 t50,0" fill="none" stroke="${wat2}" stroke-width="3"/>`;
  g += `<path d="M330,310 q40,-10 80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0 t80,0" fill="none" stroke="${INK}" stroke-width="4"/>`;
  const r = rnd(9);
  for (let i = 0; i < 16; i++) { const bx = 360 + r() * 580, sp = 20 + r() * 30, by = 520 - ((lt * sp + r() * 220) % 220); g += `<circle cx="${(bx + 6 * Math.sin(lt * 3 + i)).toFixed(1)}" cy="${by.toFixed(1)}" r="${(3 + r() * 5).toFixed(1)}" fill="none" stroke="${clear > 0.5 ? '#ffffff' : '#c9e68a'}" stroke-width="2" opacity=".7"/>`; }
  if (clear < 0.9) for (let i = 0; i < 6; i++) { const sx = 420 + i * 90, sy = 300 - ((lt * 26 + i * 40) % 130); g += `<ellipse cx="${sx + 12 * Math.sin(lt + i)}" cy="${sy}" rx="${26 + (sy < 250 ? 10 : 0)}" ry="10" fill="#e9f0b0" opacity="${(0.4 * (1 - clear) * (1 - (300 - sy) / 140)).toFixed(2)}"/>`; }
  if (grass) for (let i = 0; i < 9; i++) { const gx = 20 + i * 36, ok = clear > 0.5; g += `<path d="M${gx},${FL - 28} l-6,-26 M${gx},${FL - 28} l2,-32 M${gx},${FL - 28} l9,-24" stroke="${ok ? MC.leaf : '#8a6a2a'}" stroke-width="5" stroke-linecap="round" fill="none"/>`; }
  return g;
};
const deadTree = (x: number, y: number, s: number) => `<g transform="translate(${x},${y}) scale(${s})"><path d="M-16,0 C-12,-80 -14,-160 -4,-230 L6,-230 C14,-160 12,-80 16,0Z" fill="#5a3a22" ${S(4)}/><path d="M0,-150 L-70,-220 M0,-180 L66,-250 M-4,-220 L-30,-290 M4,-230 L36,-300" ${S(8)} fill="none"/><path d="M0,-150 L-70,-220 M0,-180 L66,-250 M-4,-220 L-30,-290 M4,-230 L36,-300" stroke="#5a3a22" stroke-width="4" fill="none"/></g>`;
const cowAt = (x: number, y: number, s: number, t: number, flip = false) => `<g transform="translate(${x},${y}) scale(${flip ? -1 : 1},1)">${ox(0, 0, s, t)}</g>`;
const book2 = (x: number, y: number, s: number, g: number, col = MC.red) => book(x, y, s, g);
const stand = (x: number, y: number) => `<g transform="translate(${x},${y})"><rect x="-60" y="-8" width="120" height="24" rx="6" fill="${MC.maroon}" ${S(4)}/><rect x="-44" y="16" width="88" height="14" fill="${MC.saffron}" ${S(3)}/></g>`;
// clay naga idol
const idol = (x: number, y: number, s: number, t: number) => `<g transform="translate(${x},${y}) scale(${s})">${coils(0, -10, 70, 14, 3, '#b5653a', 22, t)}${cobra(0, -34, 0.55, t, { col: '#b5653a', sway: 0.6 })}</g>`;
const sparkle = (x: number, y: number, r: number, t: number) => `<path d="M${x},${y - r} L${x + r * 0.25},${y - r * 0.25} L${x + r},${y} L${x + r * 0.25},${y + r * 0.25} L${x},${y + r} L${x - r * 0.25},${y + r * 0.25} L${x - r},${y} L${x - r * 0.25},${y - r * 0.25}Z" fill="${MC.yellow}" ${S(2)} opacity="${(0.6 + 0.4 * Math.sin(t * 6 + x)).toFixed(2)}"/>`;
const xmark = (x: number, y: number, r = 36) => `<path d="M${x - r},${y - r} L${x + r},${y + r} M${x + r},${y - r} L${x - r},${y + r}" stroke="${MC.red}" stroke-width="12" stroke-linecap="round"/>`;
const nagFig = (o: any, x: number, y: number, s: number, flip: boolean, pose: any, t: number) => cobra(x + (flip ? 10 : -10) * s, y - 410 * s, s * 0.85, t, { col: NCOL, sway: 0.6 }) + fig(o, x, y, s, flip, pose);
const hut = (x: number, y: number, s: number) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-80" y="-100" width="160" height="100" fill="#d9a066" ${S(4)}/><path d="M-100,-100 L0,-190 L100,-100Z" fill="#b5653a" ${S(4)}/><rect x="-22" y="-62" width="44" height="62" rx="6" fill="${MC.maroon}" ${S(3)}/></g>`;
const bgGround = (sky = '#f7e2b0', floor = '#c9a25e') => `<rect width="${W}" height="${H}" fill="${sky}"/><rect x="0" y="${FL - 30}" width="${W}" height="${H}" fill="${floor}"/>`;
const cal = (x: number, y: number, s: number, hi: number, lt = 0) => {
  let g = `<g transform="translate(${x},${y}) scale(${s})"><rect x="-130" y="-120" width="260" height="250" rx="14" fill="${MC.cream}" ${S(5)}/><rect x="-130" y="-120" width="260" height="46" rx="14" fill="${MC.red}" ${S(5)}/>`;
  const dn = ['४', '५', '६', '७', '८', '९', '१०', '११', '१२', '१३', '१४', '१५', '१६', '१७'];
  dn.forEach((n, i) => { const cx = -96 + (i % 5) * 48, cy = -34 + Math.floor(i / 5) * 56; g += (i === hi ? `<circle cx="${cx}" cy="${cy}" r="22" fill="${MC.yellow}" stroke="${MC.red}" stroke-width="5"/>` : '') + `<text x="${cx}" y="${cy + 9}" text-anchor="middle" font-family="Hind" font-weight="700" font-size="26" fill="${INK}">${n}</text>`; });
  return g + '</g>';
};
const rakhi = (x: number, y: number, s: number, t: number) => `<g transform="translate(${x},${y}) rotate(${6 * Math.sin(t * 2)}) scale(${s})"><path d="M-110,-40 Q-60,40 0,0 Q60,40 110,-40" fill="none" stroke="${INK}" stroke-width="14" stroke-linecap="round"/><path d="M-110,-40 Q-60,40 0,0 Q60,40 110,-40" fill="none" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/><circle cx="0" cy="10" r="34" fill="${MC.yellow}" ${S(4)}/>${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${30 * Math.cos(i * 1.047)}" cy="${10 + 30 * Math.sin(i * 1.047)}" rx="10" ry="5" fill="${MC.pink}" ${S(2)} transform="rotate(${i * 60} ${30 * Math.cos(i * 1.047)} ${10 + 30 * Math.sin(i * 1.047)})"/>`).join('')}<circle cx="0" cy="10" r="12" fill="${MC.red}" ${S(3)}/></g>`;

// =============== SCENES ===============
// 1 (0–10.3) boiling Yamuna pool, bird falls, grass dries
const N1 = mk((lt) => {
  let g = bgPool(lt, 0, false);
  // dry grass appears
  const k = P(lt, 7.5, 8.6);
  for (let i = 0; i < 9; i++) { const gx = 20 + i * 36, c = mix(MC.leaf, '#8a6a2a', k); g += `<path d="M${gx},${FL - 28} l-6,-26 M${gx},${FL - 28} l2,-32 M${gx},${FL - 28} l9,-24" stroke="${c}" stroke-width="5" stroke-linecap="round" fill="none"/>`; }
  g += deadTree(90, FL - 30, 0.8);
  // bird flies over then drops
  if (lt > 3.3 && lt < 7.5) {
    const u = P(lt, 3.4, 5.6), fall = P(lt, 5.6, 6.9);
    const bx = lerp(250, 640, ease(u)), by = 150 + 30 * Math.sin(u * 6) + 190 * fall * fall;
    g += bird(bx, by, 0.55, Math.sin(lt * 14) * (1 - fall));
    if (fall >= 1) g += splash(640, 318, P(lt, 6.9, 7.8));
  }
  return g;
});
// 2 (10.3–19.9) little cowherd climbs the tree, leaps
const N2 = mk((lt) => {
  let g = bgPool(lt, 0, false);
  g += tree(230, FL - 28, 1.05);
  let x = 0, y = FL, rot = 0, climbing = false;
  if (lt < 4.8) { x = lerp(-40, 120, ease(P(lt, 0.4, 2.6))); y = FL + 8; }
  else if (lt < 7.4) { const u = ease(P(lt, 5.4, 7.2)); x = lerp(120, 262, u); y = lerp(FL + 8, 262, u); climbing = true; }
  else { const u = P(lt, 8.0, 9.4); x = lerp(262, 560, u); y = 262 - 90 * Math.sin(Math.PI * u) + 150 * u * u; rot = 330 * u; }
  const sp = lt < 2.8 || (lt > 5.4 && lt < 7.2) ? walk(lt, true) : 0;
  g += `<g transform="translate(${x},${y}) rotate(${rot})">${fig(KRISH, 0, 0, 0.3, false, { armF: lt > 7.4 ? -150 : 8, armB: lt > 7.4 ? -150 : -6, legSwing: sp, eyeOpen: blink(lt) })}</g>`;
  g += splash(560, 345, P(lt, 9.2, 9.6 + 0.0001) );
  return g;
});
// 3 (19.9–26.0) that cowherd was Krishna; Kaliya waiting below
const N3 = mk((lt) => {
  let g = bgPlain('#cfe6f5', '#1f4f6a');
  g = `<rect width="${W}" height="${H}" fill="#1c4a66"/><rect width="${W}" height="200" fill="#2f78a8" opacity=".55"/>`;
  for (let i = 0; i < 14; i++) g += `<circle cx="${60 + i * 66}" cy="${520 - ((lt * (20 + (i % 4) * 8) + i * 50) % 480)}" r="${4 + (i % 3) * 3}" fill="none" stroke="#bfe3ff" stroke-width="2" opacity=".6"/>`;
  g += glow(300, 230, 170, 0.55 * P(lt, 0.2, 0.8)) + fig(KRISH, 300, FL + 40, 0.5, false, { armF: -50 + sway(lt, 6), armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 300, 70, chip(0, 0, 'श्रीकृष्ण', MC.blue, 28));
  const k = ease(P(lt, 2.3, 3.6));
  const kl = kaliya(680, FL + 60 + (1 - k) * 160, 1.15, lt);
  g += kl.g;
  if (k > 0.8) g += `<circle cx="${680 - 6}" cy="${FL - 135}" r="3" fill="${MC.yellow}" opacity="${0.5 + 0.5 * Math.sin(lt * 8)}"/>`;
  return g;
});
// 4 (26.0–31.2) title card
const N4 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 250, 300, 0.45);
  g += cobra(480, 330, 1.4, lt, { col: NCOL, crown: true });
  g += at(lt, 0.2, 480, 400, T(0, 0, 'नाग पंचमी', 70, MC.yellow));
  g += diya(180, 470, 1.1, lt) + diya(780, 470, 1.1, lt) + petals(lt, 11, 24);
  return g;
});
// 5 (31.2–43.2) calendar: Shravan shukla panchami, Friday 6th; may differ
const N5 = mk((lt) => {
  let g = bgPlain('#dbe8f4', '#7ab070');
  for (let i = 0; i < 3; i++) g += cloud(130 + i * 280 + 10 * Math.sin(lt + i), 90 + (i % 2) * 40, 1.1, '#8aa0b8');
  for (let i = 0; i < 26; i++) { const x = 40 + (i * 37) % 880, y = ((lt * 220 + i * 61) % 380) + 120; g += `<path d="M${x},${y} l-5,16" stroke="#4a78a8" stroke-width="3" stroke-linecap="round" opacity=".6"/>`; }
  g += `<g transform="translate(250,260)">${moon(0, 0, 70, 0.25 + 0.25 * P(lt, 0.4, 5))}</g>`;
  const hi = lt < 5 ? -1 : lt < 8.6 ? 2 : lt < 10 ? 1 : lt < 11 ? 3 : 2;
  g += cal(650, 280, 1.15, hi, lt);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'श्रावण शुक्ल पंचमी', MC.green, 28));
  return g;
}, 0.03);
// 6 (43.2–52.0) fear & reverence; Shiva with serpent, Vishnu on Shesha
const N6 = mk((lt) => {
  let g = '';
  if (lt < 4.5) {
    g = bgForest(lt);
    const u = P(lt, 0.2, 2.0);
    g += serp(300, FL + 25, lerp(120, 200, u), lt, { dir: 1, col: NCOL, w: 18 });
    g += fig(MAN, lerp(180, 90, ease(P(lt, 0.8, 1.6))), FL + 30, 0.4, false, { armF: -120, armB: -110, legSwing: walk(lt, lt < 1.6), headTilt: -8, eyeOpen: 1 });
    g += fig(WOMAN, 760, FL + 40, 0.4, true, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + diya(670, FL + 30, 0.8, lt);
    g += serp(540, FL + 25, 150, lt, { dir: 1, col: NCOL, w: 18, ph: 2 });
  } else {
    g = bgPlain('#f1d9a0', '#c9a25e');
    const k = P(lt, 4.5, 5.0);
    g += glow(250, 230, 200, 0.5 * k);
    g += fig(SHIVA, 250, FL + 40, 0.5, false, { armF: -50, armB: -6, eyeOpen: blink(lt) });
    g += `<g transform="translate(250,${FL + 40 - 0.5 * 414}) scale(0.5)">${coils(0, 30, 64, 14, 2, NCOL, 20, lt)}${cobra(60, 10, 0.5, lt, { sway: 0.5 })}</g>`;
    g += `<g transform="translate(250,${FL + 40 - 0.5 * 560}) scale(0.5)">${moon(0, 0, 26, 0.3)}</g>`;
    if (lt > 6.2) {
      const k2 = P(lt, 6.2, 6.8);
      g += fade(k2, glow(710, 240, 220, 0.5) + coils(710, FL + 5, 190, 30, 3, MC.cream, 28, lt));
      g += fade(k2, [0, 1, 2, 3, 4].map((i) => cobra(600 + i * 55, FL - 50 - (i === 2 ? 20 : 0), 0.5, lt, { col: MC.cream, ph: i })).join(''));
      g += fade(k2, lying(VISHNU, 760, FL - 105, 0.34));
    }
  }
  return g;
});
// 7 (52.0–57.0) earth on Shesha's hoods
const N7 = mk((lt) => {
  let g = bgNight(lt) + glow(480, 190, 260, 0.35);
  g += coils(480, FL + 30, 220, 36, 3, MC.cream, 30, lt);
  const hs = [0, 1, 2, 3, 4, 5, 6];
  hs.forEach((i) => { g += cobra(480 + (i - 3) * 62, FL - 40 - (3 - Math.abs(i - 3)) * 26, 0.55, lt, { col: MC.cream, ph: i, sway: 0.7 }); });
  g += globe(480, 130 + 6 * Math.sin(lt * 2), 100 * pop(lt, 0.2));
  g += at(lt, 3.2, 480, 500, chip(0, 0, 'शेषनाग', MC.blue, 26));
  return g;
});
// 8 (57.0–63.0) people worship the nag so field & home stay safe
const N8 = mk((lt) => {
  let g = bgGround('#f7e2b0', '#c9a25e');
  g += hut(200, FL - 28, 1.3);
  for (let i = 0; i < 6; i++) g += `<g transform="translate(${660 + i * 50},${FL - 28})"><path d="M0,0 l0,-60 M0,-20 l-14,-26 M0,-30 l14,-26 M0,-50 l-10,-20 M0,-56 l10,-20" stroke="${MC.green}" stroke-width="6" stroke-linecap="round" fill="none"/></g>`;
  g += stand(480, FL + 18) + idol(480, FL + 8, 1.0, lt) + diya(560, FL + 20, 0.7, lt);
  g += fig(WOMAN, 340, FL + 40, 0.42, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  g += fig(MAN, 640, FL + 40, 0.42, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) });
  const k = P(lt, 2.5, 3.5);
  g += fade(k, `<circle cx="200" cy="${FL - 100}" r="${150 + 8 * Math.sin(lt * 3)}" fill="none" stroke="${MC.yellow}" stroke-width="8" stroke-dasharray="14 12" opacity=".8"/>` + glow(750, FL - 80, 150, 0.5));
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'नाग पूजा', MC.red, 28));
  return g;
});
// 9 (63.0–71.4) two stories: Vrindavan, Hastinapur
const N9 = mk((lt) => {
  let g = bgGround('#f7e2b0', '#c9a25e');
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'दो कथाएँ', MC.red, 28));
  g += `<path d="M480,${FL + 80} Q480,${FL - 10} 330,${FL - 60} M480,${FL + 80} Q480,${FL - 10} 640,${FL - 60}" stroke="${MC.maroon}" stroke-width="12" fill="none" stroke-dasharray="20 14"/>`;
  g += at(lt, 2.8, 230, FL - 20, tree(0, 0, 0.9) + cowAt(70, 20, 0.5, lt) + `<g transform="translate(-90,24)">${lotus(0, 0, 0.5)}</g>`);
  g += at(lt, 4.3, 730, FL - 20, palace(0, 0, 0.8));
  const k = P(lt, 6.3, 7.4);
  g += glow(230, 260, 200, 0.5 * k);
  const x = lerp(480, 270, ease(k));
  g += fig(KRISH, x, FL + 70 - 40 * (1 - 0), 0.3, false, { armF: 8, armB: -6, legSwing: walk(lt, k < 1 && lt > 6.3), eyeOpen: blink(lt) });
  return g;
});
// 10 (71.4–82.1) Bhagavata Purana canto 10 → deep pool, Kaliya with many hoods
const N10 = mk((lt) => {
  let g = '';
  if (lt < 4.8) {
    g = bgPlain('#f7e2b0') + glow(480, 250, 280, 0.5) + book2(480, 280, 2.0, 0.6 + 0.2 * Math.sin(lt * 2));
    g += at(lt, 0.4, 480, 80, chip(0, 0, 'भागवत पुराण', MC.red, 30));
    g += at(lt, 2.6, 480, 440, T(0, 0, 'दसवाँ स्कंध', 38, MC.maroon));
  } else {
    g = bgPool(lt, 0);
    g += `<g opacity="${P(lt, 4.8, 5.4)}">` + tree(120, FL - 28, 0.9) + `</g>`;
    const n = lt < 8.6 ? 1 : 5;
    const k = ease(P(lt, 5.2, 6.4));
    const kl = kaliya(650, FL + 70 + (1 - k) * 160, 1.15, lt, { n: lt < 9.4 ? 1 : 5 });
    g += kl.g.replace(/$/, '');
    g += `<rect x="330" y="${FL + 70}" width="640" height="200" fill="#2f5a3a" opacity=".0"/>`;
  }
  return g;
});
// 11 (82.1–90.0) poison: water boils; trees, animals scorched
const N11 = mk((lt) => {
  let g = bgPool(lt, 0, false);
  g += `<rect width="${W}" height="${H}" fill="#c9e68a" opacity="${0.12 + 0.05 * Math.sin(lt * 3)}"/>`;
  g += deadTree(90, FL - 30, 0.9);
  const k = P(lt, 2.2, 3.6);
  g += tree(250, FL - 30, 0.55 * (1 - 0 )).replace(new RegExp(MC.leaf, 'g'), mix(MC.leaf, '#8a6a2a', k));
  const kl = kaliya(700, FL + 60, 1.0, lt, { n: 5 });
  g += kl.g;
  // vapour rising
  for (let i = 0; i < 5; i++) g += `<ellipse cx="${520 + i * 80 + 10 * Math.sin(lt * 2 + i)}" cy="${300 - ((lt * 40 + i * 50) % 200)}" rx="34" ry="14" fill="#e9f0b0" opacity=".35"/>`;
  // animals collapse
  const c = ease(P(lt, 4.4, 5.6));
  g += `<g transform="translate(220,${FL + 12}) rotate(${-80 * c} 0 0)">${cowAt(0, 0, 0.4, lt * (1 - c))}</g>`;
  g += `<g transform="translate(120,${FL - 10}) rotate(${70 * P(lt, 5.6, 6.6)})">${bird(0, -20, 0.4, Math.sin(lt * 10) * (1 - P(lt, 5.6, 6.6)))}</g>`;
  return g;
});
// 12a (90.4–97.0) Ramanaka island; Garuda eats nagas
const N12a = mk((lt) => {
  let g = bgWater(lt);
  g += `<path d="M120,${FL + 60} Q480,${FL - 130} 840,${FL + 60}Z" fill="#e0b870" ${S(5)}/>`;
  g += tree(330, FL - 20, 0.5) + tree(620, FL - 14, 0.55);
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'रमणक द्वीप', MC.blue, 28));
  [0, 1, 2, 3].forEach((i) => { const flee = P(lt, 4.6, 6.0); g += serp(300 + i * 90 + flee * (i % 2 ? 120 : -120), FL - 10 + (i % 2) * 20, 90, lt, { dir: i % 2 ? 1 : -1, col: NCOL, w: 14, ph: i }); });
  g += cobra(480, FL - 20, 0.5, lt, { col: KCOL });
  // garuda swoops
  const u = P(lt, 3.6, 5.6);
  if (lt > 3.6) { const gx = lerp(1040, 360, ease(u)), gy = lerp(40, 330, ease(u)); g += `<g transform="translate(${gx},${gy}) scale(-1,1)">${glow(0, 0, 110, 0.4)}${garuda(0, 0, 1.4, lt)}</g>`; }
  return g;
});
// 12b (97.0–105.6) rishi's curse; Garuda barred; Kaliya settles in the pool
const N12b = mk((lt) => {
  let g = bgPool(lt, 0, false);
  g += fig(MUNI, 150, FL + 30, 0.42, false, { armF: lt > 0.6 ? -85 + sway(lt, 4, 6) : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 0.8) g += `<circle cx="${150 + 60}" cy="${FL - 170}" r="${40 + 8 * Math.sin(lt * 8)}" fill="url(#fireg)" opacity="${P(lt, 0.8, 1.4)}"/>`;
  // barrier
  const bk = P(lt, 1.8, 2.6);
  g += fade(bk, `<path d="M520,40 Q560,200 520,330" fill="none" stroke="${MC.red}" stroke-width="8" stroke-dasharray="16 10"/>`);
  const gx = lt < 3.4 ? lerp(1020, 570, ease(P(lt, 0.6, 3.3))) : lerp(570, 800, ease(P(lt, 3.4, 4.6)));
  g += `<g transform="translate(${gx},170) scale(-1,1)">${garuda(0, 0, 0.95, lt)}</g>`;
  if (lt > 3.2) g += at(lt, 3.3, 560, 170, xmark(0, 0, 30));
  const k = ease(P(lt, 5.3, 6.6));
  if (k > 0) g += kaliya(700, FL + 70 + (1 - k) * 170, 0.9, lt, { n: 1 }).g;
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'ऋषि का श्राप', MC.maroon, 28));
  return g;
});
// 13 (105.6–115.6) cows & boys drink poisoned water, faint; Krishna revives with a glance
const N13 = mk((lt) => {
  let g = bgPool(lt, 0, false);
  const f1 = ease(P(lt, 5.1, 5.9)), up = ease(P(lt, 8.4, 9.4)), fl = f1 * (1 - up);
  const drink = P(lt, 1.0, 1.6) * (1 - P(lt, 5.0, 5.2));
  g += `<g transform="translate(260,${FL + 10}) rotate(${-84 * fl} 0 0)">${fig(BOY, 0, 0, 0.3, false, { armF: 50, armB: 40, headTilt: 25 * drink, eyeOpen: fl > 0.3 ? 0.1 : blink(lt) })}</g>`;
  g += `<g transform="translate(190,${FL + 30}) rotate(${-84 * fl} 0 0)">${fig(BOY2, 0, 0, 0.3, false, { armF: 50, armB: 40, headTilt: 25 * drink, eyeOpen: fl > 0.3 ? 0.1 : blink(lt + 1) })}</g>`;
  g += `<g transform="translate(110,${FL + 70}) rotate(${-84 * fl} 0 0)">${cowAt(0, 0, 0.45, lt * (1 - fl), false)}</g>`;
  g += `<g transform="translate(330,${FL + 50}) rotate(${-84 * fl} 0 0)">${cowAt(0, 0, 0.4, lt * (1 - fl), false)}</g>`;
  // Krishna arrives
  const kx = lerp(1040, 560, ease(P(lt, 6.2, 7.6)));
  g += fig(KRISH, kx, FL + 60, 0.38, true, { armF: -40, armB: -6, legSwing: walk(lt, lt > 6.2 && lt < 7.6), eyeOpen: blink(lt) });
  if (lt > 7.4 && lt < 9.6) { const r = P(lt, 7.4, 9.4); g += `<path d="M${kx - 20},${FL - 90} L240,${FL - 60} L60,${FL - 60}Z" fill="${MC.yellow}" opacity="${0.5 * Math.sin(Math.PI * r)}"/>` + [0, 1, 2, 3].map((i) => sparkle(80 + i * 90 + r * 40, FL - 70 - 20 * Math.sin(r * 6 + i), 12, lt)).join(''); }
  return g;
});
// 14 (115.6–124.4) Krishna decides: climbs the kadamba, leaps into the pool
const N14 = mk((lt) => {
  let g = bgPool(lt, 0, false);
  g += tree(190, FL - 28, 1.2);
  let x = 120, y = FL + 8, rot = 0;
  const pt = lt > 0.4 && lt < 4.8 ? 1 : 0;
  if (lt < 5.6) { x = 120; y = FL + 8; }
  else if (lt < 7.2) { const u = ease(P(lt, 5.6, 7.1)); x = lerp(120, 218, u); y = lerp(FL + 8, 250, u); }
  else { const u = P(lt, 7.4, 8.5); x = lerp(218, 560, u); y = 250 - 80 * Math.sin(Math.PI * u) + 140 * u * u; rot = 340 * u; }
  g += `<g transform="translate(${x},${y}) rotate(${rot})">${fig(KRISH, 0, 0, 0.32, false, { armF: lt < 5 ? (lt > 0.4 ? -80 : 8) : lt > 7.4 ? -150 : 8, armB: lt > 7.4 ? -150 : -6, legSwing: lt > 5.6 && lt < 7.2 ? walk(lt, true) : 0, eyeOpen: blink(lt) })}</g>`;
  g += at(lt, 0.8, 560, 250, `<path d="M-40,0 L40,0 M30,-10 L44,0 L30,10" stroke="${MC.red}" stroke-width="8" fill="none" stroke-linecap="round"/>`);
  g += splash(560, 345, P(lt, 8.4, 8.8));
  return g;
}, 0.03);
// 15 (124.4–133.9) Kaliya coils around Krishna; boys weep; Nanda & Yashoda run
const N15 = mk((lt) => {
  let g = bgPool(lt, 0, false);
  const tight = ease(P(lt, 0.3, 1.8));
  const kl = kaliya(680, FL + 100, 1.0, lt, { n: 3 });
  g += kl.g;
  g += fig(KRISH, 680, FL + 55, 0.3, false, { armF: lt > 1.8 ? 150 : 8, armB: lt > 1.8 ? 140 : -6, eyeOpen: 0.5 });
  g += `<g opacity="${tight}">` + coils(680, FL + 40, 54, 10, 3, KCOL, 22, lt) + `</g>`;
  g += `<rect x="330" y="${FL + 60}" width="640" height="${H}" fill="#2f5a3a" opacity=".55"/>`;
  const wp = P(lt, 4.5, 5.2);
  g += fig(BOY, 130, FL + 30, 0.3, false, { armF: -130, armB: -125, headTilt: 12, eyeOpen: 0.3 });
  g += fig(BOY2, 220, FL + 40, 0.3, false, { armF: -125, armB: -130, headTilt: 12, eyeOpen: 0.3 });
  if (wp > 0) for (let i = 0; i < 6; i++) g += `<path d="M${130 + (i % 2) * 90},${FL - 100} q-6,${20 + ((lt * 60 + i * 20) % 50)} 0,${30}" stroke="#7ab8ff" stroke-width="5" stroke-linecap="round" fill="none" opacity="${wp}"/>`;
  const rx = lerp(-100, 300, ease(P(lt, 6.8, 8.6)));
  const run = lt > 6.8 && lt < 8.6;
  g += fig(NANDA, rx, FL + 55, 0.38, false, { armF: -60, armB: 40, legSwing: walk(lt, run) * 1.6, eyeOpen: 1 });
  g += fig(YASH, rx - 80, FL + 55, 0.36, false, { armF: -60, armB: 40, legSwing: 0, eyeOpen: 1 });
  return g;
});
// 16 (133.9–138.9) Krishna grows, coils loosen
const N16 = mk((lt) => {
  let g = bgPool(lt, 0, false);
  const k = ease(P(lt, 0.5, 2.6));
  g += kaliya(680, FL + 100, 1.0, lt, { n: 3 }).g;
  const s = lerp(0.3, 0.68, k);
  g += glow(680, FL - 100, 120 + 240 * k, 0.7 * Math.sin(Math.PI * clamp(k * 1.1)) + 0.15);
  g += fig(KRISH, 680, FL + 55, s, false, { armF: lerp(150, -60, k), armB: lerp(140, -40, k), eyeOpen: 1 });
  const rr = 54 + 160 * k;
  g += `<g opacity="${1 - k}">` + coils(680, FL + 40, rr, 10, 3, KCOL, 22 - 10 * k, lt) + `</g>`;
  if (k > 0.5) g += [0, 1, 2, 3, 4, 5].map((i) => sparkle(680 + 150 * Math.cos(i * 1.05 + lt), FL - 80 + 120 * Math.sin(i * 1.05 + lt), 10, lt)).join('');
  return g;
});
// 17 (138.9–149.4) Krishna dances on Kaliya's hoods; devas shower flowers
const dancer = (x: number, y: number, s: number, lt: number, sp = 5) => {
  const ph = Math.sin(lt * sp);
  return fig(KRISH, x + 4 * ph, y - 8 * Math.abs(Math.sin(lt * sp)), s, false, { armF: -70 + 50 * ph, armB: -60 - 50 * ph, legSwing: 24 * ph, headTilt: 8 * ph, eyeOpen: blink(lt) });
};
const N17 = mk((lt) => {
  let g = bgPool(lt, 0.1, false);
  g += `<rect width="${W}" height="${H}" fill="${MC.yellow}" opacity="${0.12 * P(lt, 4, 5)}"/>`;
  const kl = kaliya(480, FL + 80, 1.15, lt, { n: 5 });
  g += kl.g;
  const top = kl.tops[2];
  const jump = P(lt, 0.5, 1.4);
  const px = lerp(300, top[0], ease(jump)), py = lerp(FL - 20, top[1], ease(jump)) - 90 * Math.sin(Math.PI * jump);
  g += lt < 1.4 ? fig(KRISH, px, py, 0.36, false, { armF: -40, armB: -40, eyeOpen: 1 }) : dancer(top[0], top[1] + 6, 0.36, lt - 1.4);
  if (lt > 4.6) { const b = (lt * 5) % 1; g += `<ellipse cx="${top[0]}" cy="${top[1] + 6}" rx="${30 + 70 * b}" ry="${8 + 14 * b}" fill="none" stroke="${MC.yellow}" stroke-width="4" opacity="${1 - b}"/>`; }
  if (lt > 7.4) { g += cloud(120, 60, 1, '#fff') + cloud(840, 80, 1.1, '#fff') + petals(lt, 5, 40); }
  return g;
});
// 18 (149.4–155.5) steps on each rising hood; Kaliya exhausted
const N18 = mk((lt) => {
  let g = bgPool(lt, 0.15, false);
  const order = [0, 1, 2, 3, 4, 3, 2];
  const hop = Math.min(order.length - 1, Math.floor(Math.max(0, lt - 0.4) / 0.55));
  const press: number[] = [0, 0, 0, 0, 0];
  const droop = P(lt, 4.0, 5.2);
  // hood under foot is pressed
  const hi = order[hop];
  if (lt > 0.4 && lt < 3.9) press[hi] = 1;
  const kl = kaliya(480, FL + 80, 1.15, lt, { n: 5, press, droop });
  g += kl.g;
  const ti = kl.tops[hi] || kl.tops[2];
  const prev = kl.tops[order[Math.max(0, hop - 1)]] || ti;
  const u = clamp(((lt - 0.4) % 0.55) / 0.3);
  const px = lerp(prev[0], ti[0], ease(u)), py = lerp(prev[1], ti[1], ease(u)) - 40 * Math.sin(Math.PI * u);
  const kx = lt < 4.0 ? px : kl.tops[2][0], ky = lt < 4.0 ? py : kl.tops[2][1] + 8;
  g += lt < 4.0 ? dancer(px, py + 6, 0.36, lt) : fig(KRISH, kl.tops[2][0], kl.tops[2][1] + 14, 0.36, false, { armF: -50, armB: -20, eyeOpen: 1 });
  if (lt > 4.5) g += [0, 1, 2].map((i) => `<text x="${380 + i * 100}" y="${260 - ((lt - 4.5) * 30 + i * 10) % 60}" font-family="NSB" font-size="34" fill="${MC.maroon}" opacity=".7">~</text>`).join('');
  return g;
});
// 19 (155.5–162.0) nagpatnis plead with folded hands
const N19 = mk((lt) => {
  let g = bgPool(lt, 0.2, false);
  g += kaliya(300, FL + 80, 1.0, lt, { n: 5, droop: 1 }).g;
  g += fig(KRISH, 140, FL + 20, 0.3, false, { armF: -50, armB: -6, eyeOpen: blink(lt) });
  [0, 1, 2].forEach((i) => { const x = lerp(1100, 600 + i * 110, ease(P(lt, 0.4 + i * 0.3, 2.2 + i * 0.3))); g += nagFig(WOMAN, x, FL + 50 + (i % 2) * 14, 0.4, true, { armF: lt > 2.4 ? -110 : 8, armB: lt > 2.4 ? -110 : -6, headTilt: lt > 2.6 ? 8 : 0, eyeOpen: 1 }, lt); });
  g += at(lt, 3.0, 660, 120, chip(0, 0, 'नागपत्नियाँ', MC.pink, 28));
  return g;
});
// 20 (162.0–175.0) blessed with life; family leaves for Ramanaka; Yamuna turns clear
const N20 = mk((lt) => {
  const clear = P(lt, 7.0, 10.5);
  let g = bgPool(lt, clear, false);
  g += fig(KRISH, 150, FL + 20, 0.34, false, { armF: lt > 0.5 ? -70 + sway(lt, 6, 4) : 8, armB: -6, eyeOpen: blink(lt) });
  const lv = ease(P(lt, 3.2, 7.4));
  const fx = lerp(600, 1100, lv);
  const bob = 8 * Math.sin(lt * 3);
  g += `<g transform="translate(${fx},${FL + 60 + bob}) scale(0.7)">${coils(0, 0, 80, 16, 2, KCOL, 24, lt)}${cobra(0, -20, 0.7, lt, { col: KCOL })}</g>`;
  [0, 1].forEach((i) => { g += `<g transform="translate(${fx - 150 - i * 80},${FL + 70 - i * 20 + bob}) scale(0.5)">${coils(0, 0, 70, 14, 2, NCOL, 22, lt)}${cobra(0, -20, 0.8, lt, { col: NCOL })}</g>`; });
  if (clear > 0.1) { g += fade(clear, lotus(520, 340, 0.5) + lotus(780, 350, 0.45) + fish(620, 440, 0.6, 0, MC.saffron) + fish(860, 480, 0.5, 0, MC.pink)); g += [0, 1, 2, 3].map((i) => sparkle(420 + i * 150, 380 + (i % 2) * 70, 12, lt)).join(''); }
  const gr = P(lt, 8.5, 10);
  if (gr > 0) for (let i = 0; i < 9; i++) { const gx = 20 + i * 36; g += `<path d="M${gx},${FL - 28} l-6,-26 M${gx},${FL - 28} l2,-32 M${gx},${FL - 28} l9,-24" stroke="${MC.leaf}" stroke-width="5" stroke-linecap="round" fill="none" opacity="${gr}"/>`; }
  return g;
});
// 21 (175.0–180.8) Vrindavan breathes easy
const N21 = mk((lt) => {
  let g = bgPool(lt, 1, true) + tree(140, FL - 28, 0.9);
  const ppl: [any, number, number, boolean][] = [[NANDA, 230, 0.38, false], [YASH, 300, 0.36, false], [BOY, 150, 0.3, false], [BOY2, 380, 0.3, false]];
  ppl.forEach(([o, x, s, fl], i) => { g += fig(o, x, FL + 28 + i * 6, s, fl, { armF: -150 + 20 * Math.sin(lt * 6 + i), armB: -150 + 20 * Math.sin(lt * 6 + i + 1), eyeOpen: blink(lt + i) }); });
  g += cowAt(60, FL + 30, 0.4, lt);
  g += fig(KRISH, 600, FL + 80, 0.0001, false, {}) + petals(lt, 4, 22);
  return g;
});
// 22 (180.8–186.5) second story: Mahabharata, Adi Parva
const N22 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + palace(790, FL - 20, 0.6) + glow(330, 270, 230, 0.5);
  g += book2(330, 280, 2.0, 0.6 + 0.2 * Math.sin(lt * 2));
  g += fig(MUNI, 560, FL + 40, 0.42, false, { armF: -60, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.3, 480, 70, chip(0, 0, 'महाभारत · आदि पर्व', MC.blue, 28));
  return g;
});
// 23 (186.5–193.4) Parikshit bitten by Takshaka
const N23 = mk((lt) => {
  let g = bgCourt(lt);
  const fall = ease(P(lt, 5.0, 6.2));
  g += `<g transform="translate(480,${FL + 40}) rotate(${-82 * fall} 0 0)">${fig(PARIK, 0, 0, 0.44, false, { armF: lt > 4 ? -50 : 8, armB: -6, eyeOpen: fall > 0.2 ? 0.1 : blink(lt) })}</g>`;
  const sx = lerp(1050, 560, ease(P(lt, 1.6, 3.8)));
  const striked = P(lt, 3.8, 4.2);
  g += serp(sx, FL + 30, 180, lt, { dir: -1, col: '#4a2a5a', w: 18, amp: lt < 3.8 ? 12 : 4 });
  if (lt > 3.9 && lt < 5.2) g += `<circle cx="540" cy="${FL - 40}" r="${30 + 100 * P(lt, 3.9, 5.2)}" fill="url(#flash)" opacity="${1 - P(lt, 3.9, 5.2)}"/>`;
  return g;
});
// 24a (193.4–202.1) Janamejaya's anger; the sarpa satra begins
const N24a = mk((lt) => {
  let g = bgCourt(lt);
  const rage = P(lt, 0.4, 2.0);
  g += `<rect width="${W}" height="${H}" fill="${MC.red}" opacity="${(0.25 * rage * (0.7 + 0.3 * Math.sin(lt * 7))).toFixed(2)}"/>`;
  g += fig(JANAM, 300, FL + 40, 0.5, false, { armF: lt < 4.8 ? -50 + 20 * Math.sin(lt * 10) * rage : -90, armB: lt < 4.8 ? -60 : -6, headTilt: -8 * rage, eyeOpen: 1 });
  g += at(lt, 0.9, 340, FL - 270, `<path d="M-20,-10 l14,-14 l6,14 l16,-10 M-36,10 l-14,-4" stroke="${MC.red}" stroke-width="8" fill="none" stroke-linecap="round"/>`);
  if (lt > 5.0) { g += fade(P(lt, 5.0, 5.8), fire(700, FL + 20, 1.3, lt) + fig(MUNI, 560, FL + 40, 0.38, false, { armF: -90, armB: -6, eyeOpen: blink(lt) }) + fig({ ...MUNI, dhoti: MC.cream }, 860, FL + 40, 0.38, true, { armF: -90, armB: -6, eyeOpen: blink(lt + 1) })); g += at(lt, 5.3, 700, 70, chip(0, 0, 'सर्प सत्र', MC.red, 30)); }
  return g;
});
// 24b (202.1–209.9) snakes pulled by mantras into the fire
const N24b = mk((lt) => {
  let g = bgNight(lt, 'stormg') + glow(480, FL - 40, 280, 0.45);
  g += `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#4a2a2a"/>`;
  g += fire(480, FL + 30, 1.6, lt);
  g += fig(MUNI, 150, FL + 50, 0.38, false, { armF: -90, armB: -6, eyeOpen: blink(lt) }) + fig({ ...MUNI, dhoti: MC.cream }, 810, FL + 50, 0.38, true, { armF: -90, armB: -6, eyeOpen: blink(lt + 1) });
  const n = lt < 5.4 ? 6 : 14;
  const r = rnd(21);
  for (let i = 0; i < n; i++) {
    const side = i % 2 ? 1 : -1, y0 = 80 + r() * 300, ph = r(), d0 = i * 0.35;
    const u = ((lt - d0 * (i < 6 ? 0.4 : 0.15)) * 0.35 + ph) % 1;
    const x = 480 + side * (480 - 440 * u * u), y = lerp(y0, FL - 20, u * u);
    const sc = 1.1 - 0.7 * u * u;
    g += `<g transform="translate(${x},${y}) scale(${sc * -side},${sc})">${serp(0, 0, 120, lt + i, { dir: -1, col: i % 3 ? NCOL : '#6a3a8a', w: 16, amp: 9 })}</g>`;
  }
  return g;
});
// 25 (209.9–215.8) Takshaka hides near Indra
const N25 = mk((lt) => {
  let g = bgPlain('#cfe6f5', '#f2c96d') + cloud(150, 100, 1.4) + cloud(800, 90, 1.2) + cloud(470, 440, 2.2, '#fff');
  g += seated(INDRA, 560, FL - 40, 0.5, true, { armF: -30, armB: -6, eyeOpen: blink(lt) }, {}, MC.blue);
  g += `<g transform="translate(470,${FL + 30})">${coils(0, 0, 60, 12, 2, '#4a2a5a', 22, lt)}${cobra(0, -14, 0.5, lt, { col: '#4a2a5a', sway: 0.2 })}</g>`;
  g += at(lt, 0.3, 480, 60, chip(0, 0, 'तक्षक', '#4a2a5a', 28));
  // pull lines from the fire
  for (let i = 0; i < 3; i++) g += `<path d="M0,${360 + i * 24} Q200,${300 + i * 20} 380,${FL + 30}" fill="none" stroke="${MC.saffron}" stroke-width="5" stroke-dasharray="14 14" stroke-dashoffset="${-(lt * 60) % 28}" opacity=".7"/>`;
  g += fire(60, FL + 30, 0.7, lt);
  return g;
});
// 26a (215.8–222.3) Vasuki panics; his sister's son Astika
const N26a = mk((lt) => {
  let g = bgNight(lt) + glow(300, 250, 230, 0.35);
  const sh = 5 * Math.sin(lt * 25) * (lt < 3.1 ? 1 : 0.3);
  g += `<g transform="translate(${300 + sh},${FL + 60})">${coils(0, 0, 130, 24, 3, '#2a6a8a', 30, lt)}${cobra(0, -40, 1.0, lt, { col: '#2a6a8a', crown: true, sway: 0.3 })}</g>`;
  for (let i = 0; i < 4; i++) g += `<path d="M${380 + i * 24},${150 + ((lt * 60 + i * 20) % 40)} q-8,14 0,22 q8,-8 0,-22" fill="#9fd0ff" ${S(2)}/>`;
  g += at(lt, 0.3, 300, 50, chip(0, 0, 'वासुकि', '#2a6a8a', 28));
  if (lt > 3.1) { g += nagFig(WOMAN, 690, FL + 40, 0.42, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }, lt); g += fig(ASTIK, 800, FL + 40, 0.26, true, { armF: -50, armB: -6, eyeOpen: blink(lt) }); }
  return g;
});
// 26b (222.3–230.7) half sage, half naga lineage
const N26b = mk((lt) => {
  let g = bgPlain('#e8d9f2', '#c9a25e') + glow(480, 250, 260, 0.45);
  g += (lt > 0.5 ? fade(P(lt, 0.5, 1.2), fig(FATHER, 180, FL + 40, 0.46, false, { armF: -60, armB: -6, eyeOpen: blink(lt) })) : '');
  g += fade(P(lt, 1.8, 2.5), nagFig(WOMAN, 780, FL + 40, 0.46, true, { armF: -60, armB: -6, eyeOpen: blink(lt + 1) }, lt));
  const k = P(lt, 3.0, 4.0);
  g += fig(ASTIK, 480, FL + 40, 0.36 + 0.06 * k, false, { armF: -50, armB: -6, eyeOpen: blink(lt) });
  g += fade(k, `<path d="M240,300 Q360,260 430,300 M720,300 Q600,260 530,300" stroke="${MC.red}" stroke-width="6" fill="none" stroke-dasharray="12 10"/>`);
  g += at(lt, 3.4, 480, 80, chip(0, 0, 'आधे ऋषि · आधे नाग', MC.maroon, 28));
  return g;
});
// 27 (230.7–238.2) Astika arrives at the yajna hall and praises the king
const N27 = mk((lt) => {
  let g = bgCourt(lt);
  g += fire(560, FL + 20, 0.9, lt);
  const ax = lerp(-60, 260, ease(P(lt, 0.2, 2.2)));
  g += fig(ASTIK, ax, FL + 50, 0.4, false, { armF: lt > 2.4 ? -80 + sway(lt, 10, 5) : 8, armB: lt > 2.4 ? -40 : -6, legSwing: walk(lt, lt < 2.2), eyeOpen: blink(lt) });
  g += seated(JANAM, 780, FL - 20, 0.48, true, { armF: lt > 5.6 ? -110 : -20, armB: lt > 5.6 ? -110 : -6, eyeOpen: blink(lt) }, {}, MC.red);
  if (lt > 3.0) for (let i = 0; i < 3; i++) g += `<text x="${330 + i * 40}" y="${FL - 240 - ((lt - 3 + i * 0.4) * 30) % 60}" font-family="NSB" font-size="38" fill="${MC.maroon}" opacity=".8">♪</text>`;
  if (lt > 5.6) g += glow(780, FL - 160, 120, 0.7 * P(lt, 5.6, 6.2)) + sparkle(700, FL - 300, 14, lt) + sparkle(860, FL - 290, 12, lt);
  return g;
});
// 28a (238.2–247.8) king offers a boon; Astika asks to stop; king ponders
const N28a = mk((lt) => {
  let g = bgCourt(lt);
  g += seated(JANAM, 760, FL - 20, 0.48, true, { armF: lt < 4 ? -75 : -20, armB: -6, headTilt: lt > 6.6 ? 10 : 0, eyeOpen: blink(lt) }, {}, MC.red);
  g += fig(ASTIK, 240, FL + 50, 0.42, false, { armF: lt > 4.6 ? -85 : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt < 4.4) g += at(lt, 0.5, 500, 150, `<g transform="scale(0.8)">${garland(0, 0, 40, 56)}</g>`) + at(lt, 1.2, 580, 220, cowAt(0, 0, 0.3, lt)) + at(lt, 1.9, 420, 220, `<rect x="-36" y="-26" width="72" height="52" rx="8" fill="${MC.yellow}" ${S(4)}/><path d="M-36,-6 L36,-6" ${S(3)}/>`);
  if (lt > 4.9) { const k = P(lt, 4.9, 5.6); g += fade(k, `<g transform="translate(470,${FL - 100})"><path d="M-70,0 L-70,-120 L70,-120 L70,0Z" fill="${MC.cream}" ${S(4)}/>${fire(0, 0, 0.5, lt)}</g>`); g += at(lt, 5.4, 470, FL - 250, xmark(0, 0, 40)); }
  if (lt > 6.8) g += [0, 1, 2].map((i) => `<circle cx="${780 + i * 18}" cy="${FL - 290 - i * 22}" r="${5 + i * 3}" fill="${MC.cream}" ${S(2)}/>`).join('');
  return g;
});
// 28b (247.8–255.7) a promise was given; yajna stops; snakes saved
const N28b = mk((lt) => {
  let g = bgNight(lt, 'nightg') + `<rect x="0" y="${FL - 20}" width="${W}" height="${H}" fill="#4a2a2a"/>`;
  const out = P(lt, 1.8, 3.6);
  g += fire(480, FL + 30, 1.4 * (1 - 0.85 * ease(out)), lt);
  g += seated(JANAM, 800, FL - 20, 0.42, true, { armF: -90, armB: -6, eyeOpen: blink(lt) }, {}, MC.red);
  g += fig(ASTIK, 160, FL + 50, 0.4, false, { armF: -90, armB: -6, eyeOpen: blink(lt) });
  const r = rnd(8);
  for (let i = 0; i < 8; i++) { const side = i % 2 ? 1 : -1, u = ease(P(lt, 2.0 + i * 0.1, 4.0)); const x = 480 + side * (60 + 330 * u) , y = FL + 10 + (i % 4) * 14; g += serp(x, y, 80, lt + i, { dir: -side, col: i % 3 ? NCOL : '#6a3a8a', w: 12, amp: 6 }); }
  if (lt > 4.2) { const k = P(lt, 4.2, 5.0); g += fade(k, glow(480, FL - 110, 200, 0.5) + `<g transform="translate(480,${FL + 20})">${coils(0, 0, 70, 14, 2, '#4a2a5a', 22, lt)}${cobra(0, -14, 0.6, lt, { col: '#4a2a5a' })}</g>`); }
  return g;
});
// 29 (255.7–264.0) believed to be Shravan shukla panchami; worship
const N29 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 220, 260, 0.35);
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'माना जाता है', MC.maroon, 28));
  g += `<g transform="translate(250,250)">${moon(0, 0, 74, 0.35)}</g>` + at(lt, 1.0, 250, 360, `<circle r="26" fill="${MC.yellow}" stroke="${MC.red}" stroke-width="5"/><text y="9" text-anchor="middle" font-family="Hind" font-weight="700" font-size="30" fill="${INK}">५</text>`);
  if (lt > 4.3) { const k = P(lt, 4.3, 5.0); g += fade(k, stand(660, FL + 18) + idol(660, FL + 8, 1.0, lt) + diya(740, FL + 20, 0.7, lt) + fig(WOMAN, 540, FL + 40, 0.4, false, { armF: -100, armB: -100, eyeOpen: blink(lt) }) + fig(MAN, 820, FL + 40, 0.4, true, { armF: -100, armB: -100, eyeOpen: blink(lt + 1) })); }
  return g;
});
// 30 (264.0–275.4) two versions of the story
const N30 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'कथा के दो रूप', MC.red, 30));
  g += `<path d="M480,300 L480,360 M480,360 L230,${FL - 10} M480,360 L730,${FL - 10}" stroke="${MC.maroon}" stroke-width="10" fill="none" stroke-linecap="round"/>`;
  g += cobra(480, 330, 0.8, lt, { col: NCOL });
  if (lt > 3.2) g += fade(P(lt, 3.2, 4), book2(230, FL - 100, 1.2, 0.5) + fig(ASTIK, 130, FL + 40, 0.34, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }));
  if (lt > 6.6) g += fade(P(lt, 6.6, 7.4), cal(730, FL - 120, 0.62, 2, lt) + `<text x="730" y="${FL - 100}" text-anchor="middle" font-family="NSB" font-weight="800" font-size="90" fill="${MC.red}" opacity="${0.5 + 0.4 * Math.sin(lt * 5)}">?</text>`);
  return g;
});
// 31 (275.4–282.5) Mahabharata mentions Astika in many places; no date
const N31 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(330, 260, 230, 0.45) + book2(330, 270, 2.1, 0.6);
  [[190, 120], [470, 150], [240, 410], [440, 400]].forEach(([x, y], i) => { g += at(lt, 0.5 + i * 0.7, x, y, cobra(0, 20, 0.28, lt, { col: NCOL, ph: i })); });
  if (lt > 4.4) g += fade(P(lt, 4.4, 5.2), cal(740, 250, 0.9, -1, lt) + `<text x="740" y="${290}" text-anchor="middle" font-family="NSB" font-weight="800" font-size="120" fill="${MC.red}" opacity="${0.55 + 0.35 * Math.sin(lt * 5)}">?</text>`);
  return g;
});
// 32 (282.5–288.4) Kaliya in Bhagavata and Vishnu Purana
const N32 = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  g += at(lt, 0.3, 270, 260, glow(0, 0, 200, 0.5) + book2(0, 0, 1.9, 0.5));
  g += at(lt, 0.9, 270, 130, cobra(0, 0, 0.45, lt, { col: KCOL }));
  g += at(lt, 4.3, 700, 260, glow(0, 0, 200, 0.5) + `<g transform="scale(1.9)"><path d="M-90,-50 Q-45,-64 0,-48 Q45,-64 90,-50 L90,50 Q45,34 0,50 Q-45,34 -90,50Z" fill="${MC.cream}" ${S(3)}/><path d="M0,-48 L0,50" ${S(3)}/>${[0, 1, 2, 3].map((i) => `<line x1="-74" y1="${-26 + i * 18}" x2="-16" y2="${-28 + i * 18}" stroke="${MC.blue}" stroke-width="3"/><line x1="16" y1="${-28 + i * 18}" x2="74" y2="${-26 + i * 18}" stroke="${MC.blue}" stroke-width="3"/>`).join('')}</g>`);
  g += at(lt, 4.9, 700, 130, cobra(0, 0, 0.45, lt, { col: KCOL, ph: 2 }));
  g += at(lt, 5.0, 480, 270, `<text text-anchor="middle" font-family="NSB" font-weight="800" font-size="70" fill="${MC.red}">+</text>`);
  return g;
});
// 33a (288.4–295.4) which story is behind Nag Panchami? depends on region
const N33a = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#d8b46a');
  g += glow(480, 220, 240, 0.4);
  g += `<text x="480" y="300" text-anchor="middle" font-family="NSB" font-weight="800" font-size="190" fill="${MC.red}" opacity="${0.8 + 0.2 * Math.sin(lt * 3)}" transform="scale(${pop(lt, 0.2)})" transform-origin="480 240">?</text>`;
  g += `<g opacity="${P(lt, 3.8, 4.6)}">` + [[200, 380, MC.blue], [480, 420, MC.green], [760, 380, MC.saffron]].map(([x, y, c], i) => `<path d="M${x},${y} m0,-40 a30,30 0 1,1 0.1,0 L${x},${y + 20}Z" fill="${c}" ${S(4)} transform="translate(0,${-6 * Math.abs(Math.sin(lt * 3 + i))})"/><circle cx="${x}" cy="${y - 40}" r="10" fill="#fff"/>`).join('') + `</g>`;
  return g;
});
// 33b (295.4–301.7) some remember Astika, some Krishna, some only the Nag deity
const N33b = mk((lt) => {
  let g = bgPlain('#f7e2b0');
  const col = (x: number, i: number) => `<path d="M${x - 110},${FL + 20} L${x - 110},250 Q${x},150 ${x + 110},250 L${x + 110},${FL + 20}Z" fill="${i === 1 ? '#f2c96d' : '#f4d58c'}" ${S(4)}/>`;
  [170, 480, 790].forEach((x, i) => (g += col(x, i)));
  g += at(lt, 0.4, 170, FL + 40, fig(ASTIK, 0, 0, 0.4, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }));
  g += at(lt, 1.9, 480, FL + 40, fig(KRISH, 0, 0, 0.42, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }));
  g += at(lt, 3.9, 790, FL + 14, idol(0, 0, 1.0, lt));
  return g;
});
// 34 (301.7–311.4) how it's celebrated today; Maharashtra / Karnataka women
const N34 = mk((lt) => {
  let g = bgGround('#f7e2b0', '#c9a25e') + petals(lt, 6, 20);
  for (let i = 0; i < 7; i++) g += at(lt, 0.3 + i * 0.3, 80 + i * 130, 150, `<path d="M0,-30 L0,0" ${S(3)}/><path d="M-14,0 L14,0 L0,26Z" fill="${i % 2 ? MC.red : MC.yellow}" ${S(3)}/>`);
  g += `<path d="M0,120 Q480,190 960,120" stroke="${INK}" stroke-width="4" fill="none"/>`;
  const ent = (i: number) => lerp(-100 - i * 90, 200 + i * 110, ease(P(lt, 3.2 + i * 0.3, 6.0 + i * 0.3)));
  [0, 1, 2].forEach((i) => { g += fig({ ...WOMAN, skin: i % 2 ? '#d9915a' : '#e0a06a' }, ent(i), FL + 40 + (i % 2) * 14, 0.4, false, { armF: lt > 7 ? -100 : 8, armB: lt > 7 ? -100 : -6, legSwing: walk(lt, lt < 6.6, i), eyeOpen: blink(lt + i) }); });
  g += at(lt, 6.4, 700, FL + 18, stand(0, 0) + idol(0, -10, 1.0, lt)).replace('', '') + diya(790, FL + 20, 0.7, lt);
  g += at(lt, 3.4, 480, 60, chip(0, 0, 'महाराष्ट्र · कर्नाटक', MC.green, 28));
  return g;
});
// 35 (311.4–320.1) milk, lava, flowers; Shirala fair
const N35 = mk((lt) => {
  let g = '';
  if (lt < 3.9) {
    g = bgGround('#f7e2b0', '#c9a25e') + stand(480, FL + 18) + idol(480, FL + 8, 1.4, lt);
    const k = P(lt, 0.4, 3.6);
    g += `<g transform="translate(560,170) rotate(${-40 * Math.min(1, k * 3)})"><path d="M-30,-30 L30,-30 L24,30 L-24,30Z" fill="${MC.cream}" ${S(4)}/></g>`;
    if (k > 0.1) g += `<path d="M520,200 L478,${FL - 110}" stroke="#fff" stroke-width="10" stroke-linecap="round" stroke-dasharray="14 8" stroke-dashoffset="${-(lt * 80) % 22}"/>`;
    g += [0, 1, 2, 3, 4].map((i) => `<circle cx="${640 + (i % 3) * 18}" cy="${FL + 14 - Math.floor(i / 3) * 14}" r="9" fill="#fff8ec" ${S(2)}/>`).join('') + at(lt, 1.8, 330, FL + 10, `<circle r="12" fill="${MC.saffron}" ${S(2)}/>`) + at(lt, 2.2, 360, FL + 14, `<circle r="12" fill="${MC.pink}" ${S(2)}/>`);
    g += petals(lt, 3, 12);
  } else {
    g = bgGround('#cfe6f5', '#c9a25e');
    for (let i = 0; i < 5; i++) { const x = 100 + i * 190; g += at(lt, 4.0 + i * 0.25, x, FL - 20, `<path d="M-70,0 L-70,-70 L0,-120 L70,-70 L70,0Z" fill="${i % 2 ? MC.red : MC.saffron}" ${S(4)}/><rect x="-50" y="-70" width="100" height="60" fill="${MC.cream}" ${S(3)}/>`); }
    for (let i = 0; i < 10; i++) g += fade(P(lt, 4.4 + i * 0.1, 5), fig(i % 2 ? MAN : WOMAN, 80 + i * 90, FL + 50 + (i % 3) * 14, 0.24, i % 2 > 0, { armF: 8, armB: -6, legSwing: walk(lt, true, i) * 0.4 }));
    g += at(lt, 4.0, 480, 60, chip(0, 0, 'शिराला मेला', MC.red, 30));
  }
  return g;
});
// 36 (320.1–328.0) snake drawn on the wall with cow dung / geru
const N36 = mk((lt) => {
  let g = bgGround('#f7e2b0', '#c9a25e');
  g += `<rect x="260" y="90" width="520" height="${FL - 100}" fill="#ecd3a2" ${S(5)}/><rect x="260" y="90" width="520" height="30" fill="url(#tri)" ${S(3)}/>`;
  const k = ease(P(lt, 0.8, 5.8));
  const d = 'M330,380 C400,300 330,240 420,230 C510,220 440,300 520,300 C600,300 560,200 650,200 C700,200 720,240 710,270';
  g += `<path d="${d}" fill="none" stroke="#7a3a1a" stroke-width="24" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${(1 - k).toFixed(3)}"/>`;
  g += `<path d="${d}" fill="none" stroke="#b5532a" stroke-width="8" stroke-linecap="round" pathLength="1" stroke-dasharray="0.02 0.03" stroke-dashoffset="${(1 - k).toFixed(3)}"/>`;
  if (k > 0.97) g += `<circle cx="712" cy="268" r="8" fill="#fff" ${S(2)}/>` + `<circle cx="714" cy="268" r="3" fill="${INK}"/>`;
  g += fig(WOMAN, 150, FL + 40, 0.44, false, { armF: -75 + 14 * Math.sin(lt * 5), armB: -6, eyeOpen: blink(lt) });
  g += diya(850, FL + 20, 0.8, lt);
  return g;
});
// 37 (328.0–334.3) Kerala: Mannarasala temple, year-round worship
const N37 = mk((lt) => {
  const k = lt % 6 / 6;
  let g = bgGround('#cfe6f5', '#7ab070') + `<g transform="translate(${100 + 760 * k},${230 - 120 * Math.sin(Math.PI * k)})">${sunFace(0, 0, 36)}</g>`;
  g += temple(480, FL - 10, 0.9) + tree(120, FL - 10, 0.7) + tree(850, FL - 10, 0.7);
  for (let i = 0; i < 6; i++) g += at(lt, 0.8 + i * 0.3, 240 + i * 90, FL + 20 + (i % 2) * 18, `<rect x="-22" y="-28" width="44" height="30" rx="8" fill="#9a9a90" ${S(3)}/>${cobra(0, -24, 0.26, lt, { col: '#6a6a60', ph: i })}`);
  g += diya(370, FL + 60, 0.7, lt) + diya(590, FL + 60, 0.7, lt);
  g += at(lt, 0.4, 250, 60, chip(0, 0, 'मन्नारशाला', MC.green, 30));
  return g;
});
// 38 (334.3–339.9) Bengal: goddess Manasa
const N38 = mk((lt) => {
  let g = bgPlain('#f7d6dc', '#c9a25e') + glow(480, 220, 250, 0.5);
  g += cobra(486, 268, 0.95, lt, { col: NCOL, sway: 0.4 });
  g += seated(QUEEN, 480, FL - 40, 0.55, false, { armF: -50, armB: -6, eyeOpen: blink(lt) }, {}, MC.red);
  g += serp(300, FL - 10, 100, lt, { dir: 1, col: NCOL, w: 14, amp: 8 }) + serp(660, FL - 10, 100, lt, { dir: -1, col: NCOL, w: 14, amp: 8, ph: 2 });
  g += lotus(180, FL - 10, 0.6) + lotus(790, FL - 10, 0.6) + diya(330, FL + 40, 0.7, lt);
  g += at(lt, 0.4, 480, 60, chip(0, 0, 'मनसा देवी', MC.pink, 30));
  return g;
});
// 39 (339.9–350.0) no digging; no tawa on the stove
const N39 = mk((lt) => {
  let g = bgGround('#f7e2b0', '#c9a25e');
  g += `<rect x="0" y="${FL + 20}" width="480" height="${H}" fill="#7a4a2a"/><path d="M0,${FL + 20} L480,${FL + 20}" ${S(4)}/>`;
  g += at(lt, 3.2, 130, FL + 80, `<g transform="scale(0.8)">${serp(0, 0, 130, lt, { dir: 1, col: NCOL, w: 16, amp: 8 })}</g>`) + at(lt, 3.6, 330, FL + 100, `<path d="M0,0 q20,-14 40,0" fill="none" stroke="#d98a8a" stroke-width="8" stroke-linecap="round"/>`);
  const dig = Math.sin(lt * 3);
  g += `<g transform="translate(240,${FL - 50 + (lt < 4 ? 20 * dig : 0)}) rotate(20)"><line x1="0" y1="-160" x2="0" y2="50" stroke="#8a5a2b" stroke-width="12" stroke-linecap="round"/><path d="M-30,50 L30,50 L24,110 L-24,110Z" fill="#cfd6dc" ${S(4)}/></g>`;
  g += at(lt, 2.2, 240, FL - 120, xmark(0, 0, 50));
  // chulha + tawa
  g += `<g transform="translate(740,${FL + 10})"><path d="M-90,0 L-70,-110 L70,-110 L90,0Z" fill="#b5653a" ${S(5)}/><path d="M-40,0 q40,-70 80,0Z" fill="${INK}"/>${fire(0, -6, 0.35, lt)}</g>`;
  const tk = ease(P(lt, 7.4, 8.4));
  g += `<g transform="translate(${740 + 40 * tk},${FL - 130 - 70 * tk}) rotate(${-14 * tk})"><ellipse rx="86" ry="14" fill="#555" ${S(4)}/><path d="M80,0 L150,-10" ${S(8)}/></g>`;
  g += at(lt, 8.6, 740, FL - 220, xmark(0, 0, 40));
  return g;
});
// 40 (350.0–356.6) real snakes don't drink milk; it can harm them
const N40 = mk((lt) => {
  let g = bgForest(lt);
  g += `<g transform="translate(430,${FL + 20})"><path d="M-70,-50 L70,-50 L50,10 L-50,10Z" fill="${MC.cream}" ${S(4)}/><ellipse cx="0" cy="-48" rx="62" ry="10" fill="#fff" ${S(3)}/></g>`;
  const turn = ease(P(lt, 2.4, 3.6));
  g += serp(lerp(720, 840, turn), FL + 20, 170, lt, { dir: -1, col: NCOL, w: 18, amp: 12 * (1 - turn) + 4 });
  g += at(lt, 4.2, 440, FL - 120, xmark(0, 0, 38));
  g += at(lt, 5.0, 440, FL - 180, `<path d="M0,-40 L44,36 L-44,36Z" fill="${MC.yellow}" ${S(5)}/><text y="26" text-anchor="middle" font-family="NSB" font-weight="800" font-size="46" fill="${MC.red}">!</text>`);
  return g;
});
// 41 (356.6–363.4) worship the idol or picture; leave the real snake alone
const N41 = mk((lt) => {
  let g = bgGround('#f7e2b0', '#c9a25e');
  g += `<path d="M480,60 L480,${FL + 100}" stroke="${MC.maroon}" stroke-width="6" stroke-dasharray="14 10"/>`;
  g += stand(240, FL + 18) + idol(240, FL + 8, 1.0, lt) + diya(330, FL + 20, 0.7, lt) + fig(WOMAN, 140, FL + 40, 0.4, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  g += `<g transform="translate(240,150)"><rect x="-70" y="-50" width="140" height="100" fill="${MC.cream}" ${S(5)}/><path d="M-40,20 C-20,-30 0,30 20,-20 C30,-34 40,-10 40,0" fill="none" stroke="${NCOL}" stroke-width="12" stroke-linecap="round"/></g>`;
  g += `<rect x="480" y="${FL - 30}" width="480" height="140" fill="${MC.leaf}" opacity=".6"/>`;
  const away = P(lt, 4.2, 6.4);
  g += serp(lerp(620, 900, ease(away)), FL + 30, 130, lt, { dir: 1, col: NCOL, w: 16 });
  g += at(lt, 4.0, 700, 180, `<path d="M0,28 C-60,-20 -30,-60 0,-26 C30,-60 60,-20 0,28Z" fill="${MC.red}" ${S(4)}/>`);
  return g;
});
// 42 (363.4–375.3) shared moral: even the frightening has a right to live; forgiveness beats conquest
const N42 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e') + glow(480, 230, 270, 0.55);
  g += `<g transform="translate(480,${FL + 20})">${coils(0, 10, 150, 26, 2, KCOL, 26, lt)}</g>`;
  g += [0, 1, 2, 3, 4].map((i) => cobra(480 + (i - 2) * 56, FL - 14 - (2 - Math.abs(i - 2)) * 14, 0.4, lt, { col: KCOL, ph: i, sway: 0.5, shut: lt < 3.6 })).join('');
  g += fig(KRISH, 480, FL - 100, 0.4, false, { armF: lt > 4 ? -60 : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 5.5) g += fade(P(lt, 5.5, 6.5), lotus(210, FL + 30, 0.6) + lotus(750, FL + 30, 0.6));
  g += sunFace(170, 90, 34 + 2 * Math.sin(lt));
  g += at(lt, 7.6, 780, 90, chip(0, 0, 'क्षमा', MC.red, 36)) + petals(lt, 14, 14);
  return g;
}, 0.03);
// 43 (375.3–380.4) next: a thread, not of silk but of a promise
const N43 = mk((lt) => {
  let g = bgPlain('#fbe3b8', '#c9a25e') + glow(480, 240, 300, 0.6);
  g += at(lt, 0.4, 480, 66, chip(0, 0, 'अगली कहानी', MC.red, 30));
  g += rakhi(480, 250, 1.6 * pop(lt, 0.3), lt) + petals(lt, 22, 16);
  return g;
});
// 44 (380.4–386.9) Lakshmi ties a rakhi on Bali's wrist
const N44 = mk((lt) => {
  let g = bgPlain('#fbe3b8', '#c9a25e') + palace(820, FL - 20, 0.45);
  const lx = lerp(-60, 330, ease(P(lt, 0.2, 2.2)));
  g += fig(BALI, 520, FL + 40, 0.46, true, { armF: lt > 2.4 ? -75 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(LAKSH, lx, FL + 40, 0.44, false, { armF: lt > 2.4 ? -70 : 8, armB: -6, legSwing: 0, eyeOpen: blink(lt) }, { handItem: lt < 2.4 ? lotusInHand : '' });
  if (lt > 2.8) g += at(lt, 2.8, 430, FL - 190, rakhi(0, 0, 0.3, lt)) + glow(430, FL - 190, 70, 0.5);
  if (lt > 5.2) g += fade(P(lt, 5.2, 6), fig(VISHNU, 720, FL + 40, 0.42, true, { armF: -50, armB: -6, eyeOpen: blink(lt) }) + glow(720, 240, 130, 0.4));
  return g;
});
// 45 (386.9–398.1) Draupadi's strip of cloth; Krishna's lifelong promise; next: Raksha Bandhan
const N45 = mk((lt) => {
  let g = bgPlain('#f7e2b0', '#c9a25e');
  g += fig(KRISH, 600, FL + 40, 0.46, true, { armF: lt > 1.5 ? -75 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(DRAUP, 330, FL + 40, 0.44, false, { armF: lt > 1.5 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  if (lt > 2.4) g += at(lt, 2.4, 480, FL - 200, `<path d="M-40,0 q20,-14 40,0 t40,0 l0,12 q-20,14 -40,0 t-40,0Z" fill="${MC.red}" ${S(3)}/>`) + glow(480, FL - 200, 80, 0.5 * P(lt, 2.4, 3.2));
  if (lt > 6.0) { const k = P(lt, 6.0, 9.0); g += `<path d="M545,${FL - 200} Q${470 + 20 * Math.sin(lt * 3)},${FL - 60} ${480 + 240 * k},${FL + 30}" fill="none" stroke="${INK}" stroke-width="20" stroke-linecap="round"/><path d="M545,${FL - 200} Q${470 + 20 * Math.sin(lt * 3)},${FL - 60} ${480 + 240 * k},${FL + 30}" fill="none" stroke="${MC.red}" stroke-width="13" stroke-linecap="round"/>`; }
  if (lt > 7.5) g += at(lt, 7.6, 480, 70, chip(0, 0, 'रक्षा बंधन', MC.red, 32)) + petals(lt, 9, 14);
  return g;
}, 0.03);
// 46 (398.1–406.8) comment question; Jai Shri Krishna
const N46 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  if (lt < 5.4) {
    g += seated(MAN, 280, FL - 20, 0.36, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + idol(420, FL + 6, 0.6, lt) + diya(520, FL + 10, 0.6, lt);
    g += at(lt, 0.4, 680, 170, `<g transform="translate(0,0)"><rect x="-130" y="-34" width="260" height="62" rx="22" fill="${MC.cream}" ${S(3)}/><path d="M-20,28 L-34,52 L6,28Z" fill="${MC.cream}" ${S(3)}/><rect x="-26" y="22" width="36" height="8" fill="${MC.cream}"/><text x="0" y="14" text-anchor="middle" font-family="NSB" font-weight="800" font-size="46" fill="${MC.red}">आपके यहाँ?</text></g>`);
    g += seated(WOMAN, 700, FL - 20, 0.36, true, { armF: -60, armB: -6, eyeOpen: blink(lt + 1) }, {}, MC.saffron);
  } else {
    g += fig(KRISH, 480, FL + 40, 0.56, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + at(lt, 5.6, 480, 85, T(0, 0, 'जय श्री कृष्ण', 52, MC.red)) + petals(lt, 7, 30);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 10.3, N1], [10.3, 19.9, N2], [19.9, 26.0, N3], [26.0, 31.2, N4], [31.2, 43.2, N5], [43.2, 52.0, N6], [52.0, 57.0, N7], [57.0, 63.0, N8],
  [63.0, 71.4, N9], [71.4, 82.1, N10], [82.1, 90.4, N11], [90.4, 97.0, N12a], [97.0, 105.6, N12b], [105.6, 115.6, N13], [115.6, 124.4, N14],
  [124.4, 133.9, N15], [133.9, 138.9, N16], [138.9, 149.4, N17], [149.4, 155.5, N18], [155.5, 162.0, N19], [162.0, 175.0, N20], [175.0, 180.8, N21],
  [180.8, 186.5, N22], [186.5, 193.4, N23], [193.4, 202.1, N24a], [202.1, 209.9, N24b], [209.9, 215.8, N25], [215.8, 222.3, N26a], [222.3, 230.7, N26b],
  [230.7, 238.2, N27], [238.2, 247.8, N28a], [247.8, 255.7, N28b], [255.7, 264.0, N29], [264.0, 275.4, N30], [275.4, 282.5, N31], [282.5, 288.4, N32],
  [288.4, 295.4, N33a], [295.4, 301.7, N33b], [301.7, 311.4, N34], [311.4, 320.1, N35], [320.1, 328.0, N36], [328.0, 334.3, N37], [334.3, 339.9, N38],
  [339.9, 350.0, N39], [350.0, 356.6, N40], [356.6, 363.4, N41], [363.4, 375.3, N42], [375.3, 380.4, N43], [380.4, 386.9, N44], [386.9, 398.1, N45], [398.1, 406.8, N46],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
