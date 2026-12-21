// @ts-nocheck
import React from 'react';
import { useCurrentFrame } from 'remotion';
import { Stage } from './chrome';
import { defs } from './mb';
import {
  W, H, FL, INK, MC, S, fig, seated, figure, garland, sunFace, fish, bird, tree, prog, ease, lerp, clamp, palace, chest, cloud, fire, lotus, moon, temple, chip, pop, xdefs, rnd, blink, sway,
  KRISH, MUNI, QUEEN, MAN, WOMAN,
  conch, book, frame, bgCourt, bgForest, bgNight, bgPlain, bgWater, diya, bubble,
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
const petals = (lt: number, seed = 3, n = 30) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) { const x0 = 30 + r() * 900, sp = 60 + r() * 60, ph = r() * 10; const y = ((lt * sp + r() * 500) % 460) + 20; const x = x0 + 20 * Math.sin(lt * 2 + ph); g += `<ellipse cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" rx="7" ry="4" fill="${i % 3 ? MC.pink : MC.yellow}" transform="rotate(${(lt * 90 + i * 40) % 360} ${x.toFixed(1)} ${y.toFixed(1)})"/>`; } return g; };

// ---- cast ----
const BALI = { skin: '#a8573a', crown: 'king', beard: true, dhoti: MC.maroon, uttariya: MC.yellow };
const VAM = { skin: '#e6b07c', bun: true, dhoti: MC.white, uttariya: MC.yellow };
const VISHNU = { skin: '#2c5e9e', crown: 'ram', dhoti: MC.yellow, uttariya: MC.red };
const SHUK = { skin: '#c97b4a', bun: true, bunColor: '#f4f1ea', beard: true, dhoti: MC.white, uttariya: MC.red };
const INDRA = { skin: '#e2a46e', crown: 'king', dhoti: MC.blue, uttariya: MC.white };
const PRAH = { skin: '#c98a5a', bun: true, dhoti: MC.saffron, uttariya: MC.white };
const KING2 = { skin: '#e2a46e', crown: 'king', dhoti: MC.green, uttariya: MC.saffron };
const KING3 = { skin: '#c98a5a', crown: 'king', beard: true, dhoti: MC.blue, uttariya: MC.yellow };
const umbIcon = (col = MC.yellow, s = 1) => `<g transform="scale(${s})"><line x1="0" y1="60" x2="0" y2="-60" ${S(7)}/><line x1="0" y1="60" x2="0" y2="-60" stroke="#8a5a2b" stroke-width="4"/><path d="M-80,-50 Q0,-140 80,-50 Q40,-64 0,-50 Q-40,-64 -80,-50Z" fill="${col}" ${S(4)}/></g>`;
const SARI = { female: true, skin: '#d9915a' };
const KID = { skin: '#d9915a', dhoti: MC.red, uttariya: MC.yellow };
const umbrella = (col = MC.red) => `<g transform="translate(9,-185)"><line x1="0" y1="40" x2="0" y2="-170" ${S(8)}/><line x1="0" y1="40" x2="0" y2="-170" stroke="#8a5a2b" stroke-width="4"/><path d="M-78,-170 Q0,-260 78,-170 Q39,-184 0,-170 Q-39,-184 -78,-170Z" fill="${col}" ${S(4)}/><circle cx="0" cy="-232" r="6" fill="${MC.yellow}" ${S(2)}/></g>`;
const staff = `<g transform="translate(9,-185)"><line x1="0" y1="80" x2="0" y2="-200" ${S(9)}/><line x1="0" y1="80" x2="0" y2="-200" stroke="${MC.yellow}" stroke-width="5"/><circle cy="-206" r="14" fill="${MC.yellow}" ${S(3)}/></g>`;
const kusha = `<g transform="translate(9,-185)"><path d="M0,0 L40,-90" stroke="${MC.leaf}" stroke-width="7" stroke-linecap="round"/></g>`;
const footprint = (x: number, y: number, s = 1, col = MC.saffron) => `<g transform="translate(${x},${y}) scale(${s})"><ellipse cx="0" cy="14" rx="26" ry="40" fill="${col}" ${S(3)}/>` + [-20, -10, 0, 10, 20].map((dx, i) => `<ellipse cx="${dx}" cy="${-38 - (2 - Math.abs(i - 2)) * 5}" rx="7" ry="9" fill="${col}" ${S(2)}/>`).join('') + `<path d="M-12,14 Q0,0 12,14" fill="none" stroke="${MC.red}" stroke-width="3"/></g>`;
const chakra = (x: number, y: number, s = 1, t = 0) => `<g transform="translate(${x},${y}) scale(${s}) rotate(${t * 60})"><circle r="40" fill="${MC.yellow}" ${S(4)}/><circle r="22" fill="${MC.cream}" ${S(3)}/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((i) => `<line x1="0" y1="-22" x2="0" y2="-52" ${S(4)} transform="rotate(${i * 45})"/>`).join('') + `</g>`;
const palm = (x: number, base: number, s = 1, t = 0) => `<g transform="translate(${x},${base}) scale(${s})"><path d="M-10,0 C-4,-80 6,-150 22,-220 L34,-218 C20,-150 10,-80 12,0Z" fill="#8a5a2b" ${S(4)}/>` + [-70, -40, -10, 20, 50, 80].map((a, i) => `<g transform="translate(28,-222) rotate(${a + 4 * Math.sin(t * 1.5 + i)})"><path d="M0,0 Q40,-50 110,-30 Q50,-30 0,0Z" fill="${i % 2 ? MC.leaf : MC.green}" ${S(3)}/></g>`).join('') + `</g>`;
const elephant = (x: number, y: number, s = 1, t = 0, flip = false) => {
  const k = 4 * Math.sin(t * 5);
  let g = `<g transform="translate(${x},${y}) scale(${flip ? -s : s},${s})">`;
  for (const [lx, ph] of [[-70, 0], [-30, 2], [30, 1], [70, 3]]) g += `<rect x="${lx - 18}" y="-70" width="36" height="${70 + 6 * Math.sin(t * 5 + ph)}" rx="10" fill="#8d96a3" ${S(4)}/>`;
  g += `<ellipse cx="0" cy="-120" rx="120" ry="75" fill="#a0a9b6" ${S(5)}/>`;
  g += `<path d="M-100,-150 Q0,-210 100,-150 L100,-110 Q0,-150 -100,-110Z" fill="${MC.red}" ${S(4)}/><rect x="-100" y="-150" width="200" height="14" fill="url(#tri)"/>`;
  g += `<ellipse cx="105" cy="-170" rx="52" ry="48" fill="#a0a9b6" ${S(5)}/><ellipse cx="82" cy="-165" rx="30" ry="42" fill="#8d96a3" ${S(4)}/>`;
  g += `<path d="M135,-160 Q172,-120 150,-70 Q146,-50 ${158 + k},-40" fill="none" stroke="#a0a9b6" stroke-width="26" stroke-linecap="round"/><path d="M135,-160 Q172,-120 150,-70 Q146,-50 ${158 + k},-40" fill="none" ${S(3)} opacity=".5"/>`;
  g += `<path d="M130,-140 Q170,-140 176,-110" fill="none" stroke="#fffaf0" stroke-width="9" stroke-linecap="round"/><circle cx="122" cy="-182" r="5" fill="${INK}"/>`;
  g += `<path d="M82,-210 Q110,-236 138,-210 Q110,-196 82,-210Z" fill="${MC.yellow}" ${S(3)}/>`;
  return g + `</g>`;
};
const boat = (x: number, y: number, s = 1, t = 0) => {
  let g = `<g transform="translate(${x},${y + 3 * Math.sin(t * 4)}) scale(${s})"><path d="M-260,-30 Q-250,10 -200,16 L200,16 Q250,10 290,-60 Q250,-28 200,-30Z" fill="${MC.maroon}" ${S(5)}/><path d="M290,-60 Q300,-90 280,-96" fill="none" ${S(6)}/><rect x="-250" y="-34" width="480" height="10" fill="${MC.yellow}" ${S(3)}/>`;
  for (let i = 0; i < 12; i++) { const px = -220 + i * 38; g += `<rect x="${px - 10}" y="-70" width="20" height="38" rx="8" fill="${i % 2 ? MC.white : MC.red}" ${S(3)}/><circle cx="${px}" cy="-84" r="11" fill="#d9915a" ${S(3)}/><line x1="${px}" y1="-60" x2="${px - 24 + 14 * Math.sin(t * 5 + i * 0.4)}" y2="14" ${S(4)}/>`; }
  g += `<path d="M-240,-30 L-270,-130" ${S(5)}/><path d="M-270,-130 Q-230,-150 -210,-120" fill="${MC.saffron}" ${S(3)}/>`;
  return g + `</g>`;
};
const pookalam = (x: number, y: number, rx: number, ry: number, rings: number, t = 0) => {
  const cols = [MC.yellow, MC.red, MC.saffron, MC.pink, MC.white, MC.green, MC.yellow];
  let g = '';
  for (let r = rings - 1; r >= 0; r--) {
    const k = (r + 1) / rings; const a = rx * k, b = ry * k;
    g += `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${cols[r % cols.length]}" ${S(2)}/>`;
    const n = 8 + r * 5; for (let i = 0; i < n; i++) { const an = (i / n) * Math.PI * 2 + r; g += `<circle cx="${(x + a * 0.86 * Math.cos(an)).toFixed(1)}" cy="${(y + b * 0.86 * Math.sin(an)).toFixed(1)}" r="${Math.max(2, 5 * k)}" fill="${cols[(r + 3) % cols.length]}" stroke="${INK}" stroke-width="1"/>`; }
  }
  return g + `<circle cx="${x}" cy="${y}" r="${8 + 2 * Math.sin(t * 3)}" fill="${MC.red}" ${S(2)}/>`;
};
const houseK = (x: number, base: number, s = 1) => `<g transform="translate(${x},${base}) scale(${s})"><rect x="-90" y="-110" width="180" height="110" fill="${MC.cream}" ${S(4)}/><path d="M-120,-110 L0,-200 L120,-110Z" fill="#a0603a" ${S(4)}/><rect x="-24" y="-70" width="48" height="70" fill="${MC.maroon}" ${S(3)}/></g>`;
const globe = (x: number, y: number, r: number) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${MC.blue}" ${S(5)}/><path d="M${x - r * 0.6},${y - r * 0.3} q${r * 0.3},-${r * 0.4} ${r * 0.5},0 q${-r * 0.1},${r * 0.4} ${-r * 0.5},${r * 0.2}Z M${x + r * 0.1},${y + r * 0.2} q${r * 0.4},-${r * 0.3} ${r * 0.5},${r * 0.1} q${-r * 0.1},${r * 0.4} ${-r * 0.5},${r * 0.1}Z" fill="${MC.leaf}" ${S(3)}/>`;
const stars = (lt: number, seed = 9, n = 40) => { const r = rnd(seed); let g = ''; for (let i = 0; i < n; i++) g += `<circle cx="${(r() * W).toFixed(0)}" cy="${(20 + r() * 380).toFixed(0)}" r="${(1.4 + r() * 2).toFixed(1)}" fill="#fff" opacity="${(0.4 + 0.5 * Math.abs(Math.sin(lt * 2 + i))).toFixed(2)}"/>`; return g; };
const leafFeast = (x: number, y: number, lt: number, t0: number) => {
  let g = `<g transform="translate(${x},${y})"><path d="M-300,0 Q0,-70 300,0 Q0,60 -300,0Z" fill="${MC.leaf}" ${S(5)}/><path d="M-290,0 L290,0" stroke="${MC.green}" stroke-width="4"/>`;
  const cols = [MC.yellow, MC.red, MC.white, MC.saffron, MC.pink, MC.cream, MC.maroon, MC.yellow, MC.red, MC.white, MC.saffron, MC.pink];
  for (let i = 0; i < 12; i++) { const dx = -240 + i * 44, dy = i % 2 ? 14 : -14; if (lt > t0 + i * 0.3) g += `<g transform="translate(${dx},${dy}) scale(${pop(lt, t0 + i * 0.3)})"><circle r="${18 + (i % 3) * 4}" fill="${cols[i]}" ${S(3)}/><circle r="6" fill="${MC.leaf}"/></g>`; }
  return g + `</g>`;
};
const ganesha = (x: number, y: number, s = 1) => `<g transform="translate(${x},${y}) scale(${s})"><rect x="-90" y="-20" width="180" height="40" rx="8" fill="${MC.maroon}" ${S(4)}/><path d="M-70,-20 C-90,-120 -50,-190 0,-190 C50,-190 90,-120 70,-20Z" fill="${MC.saffron}" ${S(5)}/><ellipse cx="0" cy="-230" rx="60" ry="56" fill="#b6bcc6" ${S(5)}/><ellipse cx="-62" cy="-230" rx="32" ry="46" fill="#9aa2ae" ${S(4)}/><ellipse cx="62" cy="-230" rx="32" ry="46" fill="#9aa2ae" ${S(4)}/><path d="M0,-215 Q-10,-160 24,-150 Q40,-150 36,-168" fill="none" stroke="#b6bcc6" stroke-width="26" stroke-linecap="round"/><path d="M-40,-280 L-30,-330 L0,-310 L30,-330 L40,-280Z" fill="${MC.yellow}" ${S(4)}/><circle cx="-18" cy="-238" r="5" fill="${INK}"/><circle cx="18" cy="-238" r="5" fill="${INK}"/></g>`;
const water = (lt: number, y0 = 250) => { let g = `<rect x="0" y="${y0}" width="${W}" height="${H}" fill="#2f6fb5"/>`; for (let i = 0; i < 9; i++) g += `<path d="M${-40 + ((i * 140 + lt * 20) % 1040)},${y0 + 30 + i * 28} q30,-10 60,0 t60,0" fill="none" stroke="#9cc3ea" stroke-width="3"/>`; return g; };
const stepG = (n: number) => '';

const P = { armF: 8, armB: -6 };
const nodP = (lt: number, i = 0) => ({ armF: 8, armB: -6, eyeOpen: blink(lt + i) });

// 1 boy comes to court
const A1 = mk((lt) => {
  let g = bgCourt(lt) + seated(BALI, 760, FL - 5, 0.5, true, { ...nodP(lt) }, {}, MC.red);
  const x = lerp(-60, 400, ease(prog(lt, 0, 4.5)));
  g += fig(VAM, x, FL + 50, 0.32, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4.5), eyeOpen: blink(lt) }, { handItem: umbrella() });
  g += at(lt, 5.3, 330, 120, `${glow(0, 0, 70, 0.8)}${umbIcon(MC.red, 0.7)}`);
  if (lt > 6.8) g += at(lt, 6.8, 560, 480, `<ellipse cx="-14" cy="0" rx="10" ry="18" fill="#8a5a2b" ${S(3)}/><ellipse cx="14" cy="0" rx="10" ry="18" fill="#8a5a2b" ${S(3)}/>`);
  if (lt > 10.4) for (let i = 0; i < 3; i++) g += at(lt, 10.4 + i * 0.3, 470 + i * 60, 500, footprint(0, 0, 0.55));
  return g;
});
// 2 king laughs, agrees
const A2 = mk((lt) => {
  let g = bgCourt(lt) + seated(BALI, 740, FL - 5, 0.52, true, { armF: lt > 9 ? -60 : 8, armB: -6, headTilt: lt < 8 ? 6 * Math.sin(lt * 8) * (lt > 0.4 ? 1 : 0) : 0, eyeOpen: blink(lt) }, {}, MC.red);
  g += fig(VAM, 330, FL + 50, 0.32, false, nodP(lt), { handItem: umbrella() });
  for (let i = 0; i < 3; i++) g += at(lt, 0.3 + i * 0.3, 470 + i * 60, 500, footprint(0, 0, 0.55));
  if (lt > 5 && lt < 8.4) g += at(lt, 5, 580, 160, T(0, 0, 'हा हा!', 40, MC.red));
  if (lt > 9.0) g += at(lt, 9.0, 560, 170, `<circle r="34" fill="${MC.green}" ${S(3)}/><path d="M-16,2 L-4,16 L18,-12" fill="none" stroke="#fff" stroke-width="8" stroke-linecap="round"/>`);
  if (lt > 10.2) g += at(lt, 10.2, 330, 140, T(0, 0, '?', 90, MC.red));
  return g;
});
// 3 boy grows
const A3 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + palace(250, FL - 5, 0.7) + cloud(760, 110, 1) + cloud(120, 90, 0.8);
  const k = ease(prog(lt, 3.4, 8.4)); const s = lerp(0.32, 0.82, k);
  g += glow(660, 300, 130 * s + 40, 0.5 * k);
  g += fig(VAM, 660, FL + 55, s, false, { armF: 8, armB: lerp(-6, -60, k), eyeOpen: blink(lt) }, { handItem: umbrella() });
  return g;
});
// 4 Onam intro
const A4 = mk((lt) => {
  let g = bgPlain('#fbe6b8', '#d9b46e') + sunFace(840, 90, 40) + houseK(120, FL - 20, 0.8);
  g += pookalam(480, 330, 190, 70, 6, lt);
  g += at(lt, 4.3, 480, 70 + 70, T(0, 0, 'ओणम', 70, MC.red));
  const pp = [MAN, WOMAN];
  g += fig(WOMAN, 760, FL, 0.4, true, { armF: 8, armB: -6, headTilt: 6 * Math.sin(lt * 2), eyeOpen: blink(lt) }) + fig(MAN, 850, FL, 0.4, true, nodP(lt, 1));
  if (lt > 8.5) g += fade(prog(lt, 8.5, 10), `<g opacity=".95">${glow(150, 360, 80, 0.8)}${fig(BALI, 80, FL + 10, 0.34, false, nodP(lt, 2), { handItem: umbrella(MC.yellow) })}</g>`);
  return g;
});
// 5 purana
const A5 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + sunFace(480, 90, 40);
  g += book(480, 250, 1.4, 0.6 + 0.2 * Math.sin(lt * 2));
  g += fig(VISHNU, 190, FL + 40, 0.46, false, { armF: -40 + sway(lt, 6), armB: -6, eyeOpen: blink(lt) });
  g += fig(MUNI, 780, FL + 40, 0.44, true, { armF: -60, armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 3.4, 480, 400, chip(0, 0, 'भागवत पुराण', MC.red, 30));
  return g;
});
// 6 Bali introduced
const A6 = mk((lt) => {
  let g = bgCourt(lt) + seated(BALI, 480, FL - 5, 0.58, false, { armF: lt > 5.5 && lt < 7.2 ? -90 : 8, armB: lt > 5.5 && lt < 7.2 ? -90 : -6, eyeOpen: blink(lt) }, {}, MC.red);
  g += at(lt, 0.5, 480, 110, chip(0, 0, 'राजा बलि', MC.maroon, 28));
  g += fig(PRAH, 180, FL + 50, 0.34, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  g += at(lt, 3.2, 180, 190, chip(0, 0, 'प्रह्लाद', MC.saffron, 22));
  g += at(lt, 7.4, 790, 400, chest(0, 0, 0.35)) + at(lt, 7.6, 790, 330, `<circle r="30" fill="${MC.yellow}" ${S(3)}/>`);
  return g;
});
// 7 generous
const A7 = mk((lt) => {
  let g = bgCourt(lt) + seated(BALI, 220, FL - 5, 0.5, false, { armF: lt > 1 ? -50 + sway(lt, 10, 3) : 8, armB: -6, eyeOpen: blink(lt) }, {}, MC.red);
  [MAN, WOMAN, { ...MAN, uttariya: MC.red }].forEach((p, i) => {
    const x = lerp(1050 + i * 110, 520 + i * 100, ease(prog(lt, 0.1 + i * 0.4, 1.8 + i * 0.4)));
    g += fig(p, x, FL + 50, 0.34, true, { armF: lt > 2 + i * 0.3 ? -40 : 8, armB: -6, legSwing: walk(lt, lt < 1.8 + i * 0.4, i) });
    g += at(lt, 2 + i * 0.4, x - 60, FL - 110, `<circle r="20" fill="${MC.yellow}" ${S(3)}/>`);
  });
  return g;
});
// 8 conquers three worlds, gods leave
const A8 = mk((lt) => {
  let g = bgPlain('#cfe0f0', '#e8d9b0') + cloud(200, 120, 1.2) + cloud(520, 90, 1) + cloud(800, 150, 1.1);
  g += fig(BALI, 800, FL + 40, 0.5, true, { armF: lt > 0.5 ? -90 : 8, armB: -6, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 480, 70, chip(0, 0, 'तीनों लोक', MC.red, 28));
  g += `<g opacity="${lt > 3.4 ? 1 : 0}">${[INDRA, KING2, KING3].map((o, i) => { const x = lerp(520 - i * 90, -80 - i * 90, ease(prog(lt, 3.6 + i * 0.2, 7.4))); return fig(o, x, FL + 40, 0.38, true, { armF: 8, armB: -6, headTilt: 14, legSwing: walk(lt, lt < 7.4, i) }); }).join('')}</g>`;
  g += at(lt, 3.8, 250, 200, chip(0, 0, 'स्वर्ग छोड़ा', MC.blue, 22));
  return g;
});
// 9 Aditi prays
const A9 = mk((lt) => {
  let g = bgPlain('#f9eccb') + lotus(150, FL + 40, 1.0, 1);
  const x = lerp(80, 300, ease(prog(lt, 0, 2.4)));
  g += fig(WOMAN, x, FL + 40, 0.46, false, { armF: lt > 2.4 ? -100 : 8, armB: lt > 2.4 ? -100 : -6, headTilt: 10, legSwing: walk(lt, lt < 2.4), eyeOpen: blink(lt) });
  g += at(lt, 0.4, 250, 120, chip(0, 0, 'माता अदिति', MC.red, 24));
  if (lt > 2.8) g += fade(prog(lt, 2.8, 3.8), glow(700, 270, 180, 0.8) + fig(VISHNU, 700, FL + 40, 0.5, true, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + chakra(790, 220, 0.5, lt) + conch(620, 190, 0.7));
  return g;
});
// 10 promise; Vamana born
const A10 = mk((lt) => {
  let g = bgPlain('#f9eccb') + glow(480, 260, 260, 0.6);
  g += fig(VISHNU, 480, FL + 40, 0.52, false, { armF: lt > 2.4 ? -70 : 8, armB: -6, eyeOpen: blink(lt) });
  g += fig(WOMAN, 230, FL + 40, 0.42, false, { armF: -100, armB: -100, eyeOpen: blink(lt) });
  if (lt > 5.7) g += `<g opacity="${prog(lt, 5.7, 6.4)}">${glow(740, 380, 100, 0.8)}${fig(VAM, 740, FL + 40, 0.3, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { handItem: umbrella() })}</g>`;
  g += at(lt, 8.7, 740, 250, chip(0, 0, 'वामन', MC.red, 32));
  return g;
});
// 11 fifth avatar, first in human form
const A11 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 330, 200, 0.5);
  for (let i = 0; i < 10; i++) g += at(lt, 0.4 + i * 0.2, 150 + i * 73, 90, `<circle r="${i === 4 ? 26 : 18}" fill="${i === 4 ? MC.yellow : MC.cream}" ${S(3)}/>${i === 4 ? `<circle r="36" fill="none" stroke="${MC.red}" stroke-width="4"/>` : ''}`);
  g += at(lt, 2.2, 150 + 4 * 73, 170, chip(0, 0, 'पाँचवाँ अवतार', MC.red, 22));
  g += fig(VAM, 480, FL + 50, 0.5, false, { armF: 8, armB: lt > 3.2 ? -50 : -6, eyeOpen: blink(lt) }, { handItem: umbrella() });
  g += at(lt, 3.4, 780, 330, chip(0, 0, 'मनुष्य रूप', MC.green, 24));
  return g;
});
// 12 yajna
const A12 = mk((lt) => {
  let g = bgForest(lt) + fire(480, FL + 20, 1.2, lt);
  g += seated(BALI, 760, FL - 5, 0.48, true, { ...nodP(lt) }, {}, MC.red);
  g += fig(MUNI, 220, FL + 40, 0.42, false, { armF: -50 + sway(lt, 10, 4), armB: -6, eyeOpen: blink(lt) }) + fig({ ...MUNI, skin: '#c97b4a' }, 120, FL + 50, 0.38, false, nodP(lt, 1));
  g += at(lt, 0.4, 230, 80, chip(0, 0, 'महायज्ञ', MC.saffron, 28));
  for (let i = 0; i < 6; i++) g += `<circle cx="${430 + (i * 37) % 110}" cy="${FL - 140 - ((lt * 60 + i * 50) % 140)}" r="4" fill="${MC.yellow}" opacity=".8"/>`;
  return g;
});
// 13 Vamana arrives
const A13 = mk((lt) => {
  let g = bgForest(lt) + fire(500, FL + 20, 1.1, lt);
  const x = lerp(-60, 320, ease(prog(lt, 0, 4)));
  g += glow(x, 350, lt > 4 ? 110 : 0, 0.8);
  g += fig(VAM, x, FL + 50, 0.34, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4), eyeOpen: blink(lt) }, { handItem: umbrella() });
  g += fig(BALI, 780, FL + 40, 0.46, true, { armF: lt > 4.5 ? -100 : 8, armB: lt > 4.5 ? -100 : -6, eyeOpen: blink(lt) });
  g += at(lt, 0.6, 330, 110, chip(0, 0, 'छोटा क़द, तेज चेहरा', MC.saffron, 22));
  return g;
});
// 14 asks three steps
const A14 = mk((lt) => {
  let g = bgForest(lt) + fire(480, FL + 20, 1.0, lt);
  g += fig(VAM, 300, FL + 50, 0.36, false, { armF: 8, armB: lt > 0.5 ? -60 : -6, eyeOpen: blink(lt) }, { handItem: umbrella() });
  g += fig(BALI, 700, FL + 40, 0.48, true, { armF: -50, armB: -100, eyeOpen: blink(lt) });
  g += at(lt, 1.0, 480, 90, chip(0, 0, 'तीन क़दम', MC.red, 34));
  for (let i = 0; i < 3; i++) g += at(lt, 1.5 + i * 0.5, 400 + i * 80, 160, footprint(0, 0, 0.6));
  return g;
});
// 15 Shukracharya warns
const A15 = mk((lt) => {
  let g = bgForest(lt) + fire(500, FL + 20, 0.9, lt);
  g += fig(SHUK, 520, FL + 40, 0.46, false, { armF: -100 + sway(lt, 10, 6), armB: -6, headTilt: 8, eyeOpen: blink(lt) });
  g += fig(BALI, 800, FL + 40, 0.46, true, { armF: 8, armB: -6, headTilt: lt > 3 ? -8 : 0, eyeOpen: blink(lt) });
  g += at(lt, 0.4, 520, 100, chip(0, 0, 'शुक्राचार्य', MC.maroon, 26));
  g += fig(VAM, 200, FL + 50, 0.34, false, nodP(lt), { handItem: umbrella() });
  if (lt > 6.3) g += fade(prog(lt, 6.3, 7.2), glow(200, 330, 130, 0.9) + chakra(200, 160, 0.6, lt)) + at(lt, 6.4, 200, 100, chip(0, 0, 'विष्णु', MC.blue, 24));
  return g;
});
// 16 spout blocked, kusha
const A16 = mk((lt) => {
  let g = bgForest(lt);
  g += `<g transform="translate(480,${FL - 30}) scale(.7)"><path d="M-70,0 C-100,-60 -90,-140 -40,-170 L40,-170 C90,-140 100,-60 70,0Z" fill="${MC.yellow}" ${S(5)}/><rect x="-44" y="-190" width="88" height="24" rx="8" fill="${MC.saffron}" ${S(4)}/><path d="M70,-70 Q130,-80 140,-130" fill="none" stroke="${MC.yellow}" stroke-width="22" stroke-linecap="round"/><path d="M70,-70 Q130,-80 140,-130" fill="none" ${S(3)}/><circle cx="142" cy="-136" r="${lt < 7 ? 12 : 0}" fill="${INK}"/></g>`;
  if (lt > 4.0 && lt < 7) g += at(lt, 4.0, 700, 250, `<path d="M-30,-30 L30,30 M30,-30 L-30,30" stroke="${MC.red}" stroke-width="9" stroke-linecap="round"/>`);
  if (lt > 7.1) for (let i = 0; i < 6; i++) g += `<ellipse cx="${620 + i * 6}" cy="${FL - 150 + ((lt * 90 + i * 25) % 120)}" rx="5" ry="8" fill="${MC.blue}"/>`;
  g += fig(SHUK, 230, FL + 40, 0.44, false, { armF: lt > 9.4 ? -100 : -50, armB: -6, headTilt: lt > 9.4 ? 14 : 0, eyeOpen: lt > 9.4 ? 0.1 : blink(lt) });
  g += fig(VAM, 800, FL + 50, 0.38, true, { armF: lt > 6.0 ? -50 : 8, armB: -6, eyeOpen: blink(lt) }, { handItem: lt > 6.0 ? kusha : '' });
  g += at(lt, 6.2, 760, 300, chip(0, 0, 'कुश', MC.green, 24));
  if (lt > 9.4) g += at(lt, 9.4, 230, 150, `<path d="M0,-30 L6,-8 L28,-8 L10,6 L16,28 L0,14 L-16,28 L-10,6 L-28,-8 L-6,-8Z" fill="${MC.yellow}" ${S(3)}/>`);
  return g;
});
// 17 Bali insists, pours water
const A17 = mk((lt) => {
  let g = bgForest(lt) + fire(250, FL + 20, 0.9, lt);
  g += fig(SHUK, 120, FL + 50, 0.38, false, { armF: 8, armB: -6, headTilt: 12, eyeOpen: blink(lt) });
  g += fig(BALI, 560, FL + 40, 0.5, false, { armF: lt > 8.8 ? -50 : -100, armB: lt > 8.8 ? -50 : -6, eyeOpen: blink(lt) });
  g += fig(VAM, 820, FL + 50, 0.36, true, { armF: -30, armB: -6, eyeOpen: blink(lt) }, { handItem: umbrella() });
  if (lt > 9.0) { for (let i = 0; i < 8; i++) g += `<ellipse cx="${660 + (lt - 9) * 40 + i * 2}" cy="${300 + i * 12}" rx="4" ry="8" fill="${MC.blue}"/>`; g += `<path d="M640,290 Q720,300 770,370" fill="none" stroke="#7fb4e6" stroke-width="6" stroke-linecap="round"/>`; }
  if (lt > 10.0) g += fade(prog(lt, 10, 10.8), glow(700, 340, 150, 0.7));
  g += at(lt, 2.4, 560, 120, bubble(0, 0, 'और भी ख़ुशी से', 300, 26, MC.red));
  return g;
});
// 18 grows to Trivikrama
const A18 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + palace(200, FL - 5, 0.55) + cloud(760, 90, 1) + cloud(420, 70, 0.8);
  const k = ease(prog(lt, 0.5, 6.0)); const s = lerp(0.34, 0.72, k);
  g += glow(560, 280, 180 * s + 30, 0.6 * k) + fig(VAM, 560, FL + 55, s, false, { armF: 8, armB: lerp(-6, -130, k), eyeOpen: blink(lt) }, { handItem: umbrella() });
  if (lt > 5.6) g += fade(prog(lt, 5.6, 7), `<g transform="translate(830,330)">${sunFace(0, 0, 40)}</g>${moon(120, 280, 28, 0.4)}`) + at(lt, 8.0, 480, 80, chip(0, 0, 'त्रिविक्रम', MC.red, 32));
  return g;
}, 0.02);
// 19 two steps: earth, sky
const A19 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + stars(lt);
  const sky = lt > 3.8;
  g += globe(480, 510, 90);
  const k = ease(prog(lt, 3.6, 5.2));
  g += glow(480, 250, 220, 0.35);
  g += fig(VAM, 480, 440, 0.62, false, { armF: -60, armB: -6, legSwing: sky ? 20 : 0, eyeOpen: blink(lt) }, { skin: '#2c5e9e', dhoti: MC.yellow, uttariya: MC.red, crown: 'ram', bun: false, handItem: '' });
  if (!sky) g += at(lt, 0.3, 480, 70, chip(0, 0, 'पहला क़दम · धरती', MC.green, 26)) + at(lt, 0.5, 480, 490, footprint(0, 0, 0.7, MC.yellow));
  else g += at(lt, 3.8, 480, 70, chip(0, 0, 'दूसरा क़दम · स्वर्ग', MC.blue, 26)) + at(lt, 4.2, 800, 150 - 30 * k, footprint(0, 0, 0.9, MC.yellow)) + at(lt, 4.2, 180, 120, `<g>${sunFace(0, 0, 36)}</g>`);
  return g;
}, 0.02);
// 20 third step - nothing left
const A20 = mk((lt) => {
  let g = bgNight(lt, 'nightg') + stars(lt, 4);
  g += glow(300, 250, 200, 0.35);
  g += fig(VAM, 300, 450, 0.62, false, { armF: -60, armB: -6, legSwing: 16, eyeOpen: blink(lt) }, { skin: '#2c5e9e', dhoti: MC.yellow, uttariya: MC.red, crown: 'ram', handItem: '' });
  g += at(lt, 0.4, 560, 160, T(0, 0, 'तीसरा?', 80, MC.yellow)) + at(lt, 0.4, 680, 260, T(0, 0, '?', 120, MC.yellow));
  g += fig(BALI, 780, FL + 50, 0.34, true, { armF: -60, armB: -6, headTilt: -14, eyeOpen: blink(lt) });
  if (lt > 2.7) g += at(lt, 2.7, 780, 240, `<circle r="46" fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="6 8"/><path d="M-30,-30 L30,30" stroke="${MC.red}" stroke-width="8" stroke-linecap="round"/>`);
  return g;
}, 0.02);
// 21 foot on Bali's head
const A21 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 260, 0.5);
  const bow = ease(prog(lt, 0.3, 1.6));
  g += fig(BALI, 480, FL + 40, 0.56, false, { armF: -100, armB: -100, headTilt: 40 * bow, eyeOpen: bow > 0.5 ? 0.1 : blink(lt) });
  g += at(lt, 0.5, 480, 90, chip(0, 0, 'प्रभु', MC.red, 30));
  const f = ease(prog(lt, 4.6, 6.4)); g += `<g opacity="${prog(lt, 4.4, 5)}">${footprint(480, lerp(-60, 150, f), 1.2, MC.yellow)}${glow(480, lerp(-60, 150, f), 80 + 60 * f, 0.5)}</g>`;
  return g;
});
// 22 Sutala
const A22 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="#2a1747"/><rect x="0" y="12" width="${W}" height="70" fill="#8a5a2b"/>` + `<path d="M0,82 Q240,110 480,82 T960,82" fill="none" stroke="${MC.leaf}" stroke-width="10"/>`;
  g += `<rect x="0" y="${FL}" width="${W}" height="${H}" fill="#4a2a6a"/>`;
  const r = rnd(2); for (let i = 0; i < 14; i++) { const x = r() * W, y = 130 + r() * 250, c = [MC.yellow, MC.pink, '#7fe0d0'][i % 3]; g += `<path d="M${x},${y - 14} L${x + 10},${y} L${x},${y + 14} L${x - 10},${y}Z" fill="${c}" opacity="${0.5 + 0.5 * Math.abs(Math.sin(lt * 2 + i))}"/>`; }
  g += glow(560, 350, 220, 0.4);
  const x = lerp(200, 520, ease(prog(lt, 0.3, 4.5)));
  g += fig(BALI, x, FL + 40, 0.5, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 4.5), eyeOpen: blink(lt) });
  g += at(lt, 0.8, 480, 150, chip(0, 0, 'सुतल लोक', MC.pink, 30));
  return g;
}, 0.02);
// 23 blessing; Indra; doorkeeper
const A23 = mk((lt) => {
  let g = bgPlain('#e9d9f0', '#c9a0d9') + palace(780, FL - 10, 0.6);
  if (lt < 9.6) {
    g += glow(300, 300, 200, 0.5) + fig(VISHNU, 300, FL + 40, 0.5, false, { armF: -70, armB: -6, eyeOpen: blink(lt) }) + fig(BALI, 600, FL + 40, 0.48, true, { armF: -100, armB: -100, eyeOpen: blink(lt) });
    g += at(lt, 4.2, 600, 120, chip(0, 0, 'आगे इंद्र बनेंगे', MC.blue, 24)) + at(lt, 4.6, 760, 280, `<g transform="scale(.7)">${fig(INDRA, 0, 140, 0.4, true, { armF: -40, armB: -6 })}</g>`);
  } else {
    g += fig(BALI, 250, FL + 40, 0.5, false, { armF: 8, armB: -6, eyeOpen: blink(lt) }) + fig(VISHNU, 540, FL + 40, 0.5, true, { armF: 8, armB: -6, eyeOpen: blink(lt) }, { handItem: staff });
    g += at(lt, 9.8, 540, 100, chip(0, 0, 'द्वारपाल', MC.blue, 28));
  }
  return g;
});
// 24 two versions
const A24 = mk((lt) => {
  let g = `<rect width="${W / 2}" height="${H}" fill="#fbe6b8"/><rect x="${W / 2}" width="${W / 2}" height="${H}" fill="#d8ecd0"/><rect x="0" y="${FL}" width="${W}" height="${H}" fill="#d9b46e"/><rect x="${W / 2 - 3}" y="12" width="6" height="${H - 24}" fill="${INK}"/>`;
  g += at(lt, 0.4, 240, 80, chip(0, 0, 'भागवत पुराण', MC.red, 26)) + at(lt, 3.8, 720, 80, chip(0, 0, 'केरल की परंपरा', MC.green, 26));
  g += fig(BALI, 130, FL + 40, 0.42, false, { armF: -100, armB: -100, headTilt: 10, eyeOpen: blink(lt) });
  if (lt > 6.0) g += fade(prog(lt, 6, 7), fig(INDRA, 360, FL + 40, 0.42, true, { armF: -40, armB: -6, eyeOpen: blink(lt) }) + `<g transform="translate(420,230)">${temple(0, 0, 0.3)}</g>`);
  if (lt > 11.2) g += at(lt, 11.2, 130, 190, `<path d="M0,20 C-50,-20 -30,-60 0,-30 C30,-60 50,-20 0,20Z" fill="${MC.red}" ${S(3)}/>`);
  g += palm(580, FL, 0.8, lt) + palm(870, FL, 0.9, lt + 1);
  if (lt > 4.5) g += fade(prog(lt, 4.5, 5.5), fig(BALI, 720, FL + 40, 0.42, true, nodP(lt), { handItem: umbrella(MC.yellow) }));
  return g;
});
// 25 Mahabali / Maveli
const A25 = mk((lt) => {
  let g = bgPlain('#e9f5dc', '#b8d98c') + sunFace(800, 100, 40) + palm(120, FL, 1, lt) + palm(860, FL, 1, lt + 1);
  g += glow(480, 300, 200, 0.5) + fig(BALI, 480, FL + 40, 0.56, false, { armF: -60 + sway(lt, 8, 3), armB: -6, eyeOpen: blink(lt) }, { handItem: umbrella(MC.yellow) });
  g += at(lt, 0.4, 480, 90, chip(0, 0, 'महाबली', MC.maroon, 28)) + at(lt, 3.1, 240, 190, chip(0, 0, 'मावेली', MC.green, 28)) + at(lt, 5.6, 740, 190, chip(0, 0, 'आदर्श राजा', MC.red, 24));
  g += fig(WOMAN, 260, FL + 50, 0.36, false, { armF: -90 + sway(lt, 10, 5), armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 700, FL + 50, 0.36, true, { armF: -90 + sway(lt, 10, 5, 1), armB: -6, eyeOpen: blink(lt + 1) });
  return g;
});
// 26 equal people
const A26 = mk((lt) => {
  let g = bgPlain('#fbf0c8', '#d9c07a') + palm(80, FL, 0.8, lt) + palm(890, FL, 0.8, lt + 1);
  g += at(lt, 0.5, 480, 80, chip(0, 0, 'सब बराबर', MC.green, 30));
  [MAN, WOMAN, { ...MAN, uttariya: MC.red }, SARI, { ...MAN, skin: '#f0c28e' }].forEach((p, i) => { g += fade(prog(lt, 0.4 + i * 0.25, 0.9 + i * 0.25), fig(p, 190 + i * 145, FL + 40, 0.4, i > 2, { armF: -50 + sway(lt, 8, 3, i), armB: -6, eyeOpen: blink(lt + i) })); });
  if (lt > 3.3) g += at(lt, 3.3, 330, 190, `<circle r="40" fill="${MC.green}" ${S(3)}/><path d="M-18,2 L-5,16 L20,-14" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`) + at(lt, 3.7, 630, 190, `<circle r="40" fill="${MC.green}" ${S(3)}/><path d="M-18,2 L-5,16 L20,-14" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round"/>`);
  return g;
});
// 27 once a year returns
const A27 = mk((lt) => {
  let g = bgPlain('#d4e8f6', '#c9b98a') + sunFace(800, 100, 40) + houseK(560, FL - 10, 0.9) + houseK(800, FL - 10, 0.7) + palm(930, FL, 0.7, lt);
  if (lt < 6.8) {
    g += fig(BALI, 200, FL + 40, 0.5, false, { armF: -100, armB: -6, headTilt: -10, eyeOpen: blink(lt) }, { handItem: '' });
    g += at(lt, 4.2, 330, 150, `<rect x="-90" y="-60" width="180" height="120" rx="12" fill="${MC.cream}" ${S(4)}/><rect x="-90" y="-60" width="180" height="34" rx="12" fill="${MC.red}" ${S(4)}/><text y="48" text-anchor="middle" font-family="NSB" font-weight="800" font-size="62" fill="${MC.red}">१</text>`);
  } else {
    const x = lerp(-60, 420, ease(prog(lt, 6.8, 9.6)));
    g += fig(BALI, x, FL + 40, 0.5, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 9.6), eyeOpen: blink(lt) }, { handItem: umbrella(MC.yellow) });
    g += at(lt, 8.3, 480, 80, chip(0, 0, 'थिरुवोणम', MC.red, 30));
  }
  return g;
});
// 28 both versions together
const A28 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 240, 0.5);
  g += book(260, 250, 1.1, 0.5) + at(lt, 0.3, 260, 390, chip(0, 0, 'भागवत', MC.red, 26));
  g += `<g transform="translate(700,250)"><circle r="90" fill="${MC.cream}" ${S(4)}/>${palm(0, 60, 0.45, lt)}</g>` + at(lt, 0.8, 700, 390, chip(0, 0, 'केरल', MC.green, 26));
  if (lt > 3.6) g += fade(prog(lt, 3.6, 4.6), `<path d="M360,250 L600,250" stroke="${MC.red}" stroke-width="7" stroke-dasharray="3 12" stroke-linecap="round"/>` + glow(480, 250, 60, 0.9));
  return g;
});
// 29 harvest, ten days
const A29 = mk((lt) => {
  let g = bgPlain('#fbe6b8', '#e0b95a') + sunFace(880, 100, 36);
  for (let i = 0; i < 22; i++) { const x = 30 + i * 43, h = 90 + (i % 4) * 8; g += `<path d="M${x},${FL + 20} Q${x + 8 + 6 * Math.sin(lt * 2 + i)},${FL - h / 2} ${x + 4},${FL - h}" fill="none" stroke="${MC.green}" stroke-width="5"/><ellipse cx="${x + 4}" cy="${FL - h - 8}" rx="6" ry="14" fill="${MC.yellow}" ${S(2)}/>`; }
  g += fig(WOMAN, 260, FL + 90, 0.4, false, { armF: -40 + sway(lt, 10, 3), armB: -6, eyeOpen: blink(lt) }) + fig(MAN, 640, FL + 90, 0.4, true, { armF: -40 + sway(lt, 10, 3, 1), armB: -6, eyeOpen: blink(lt + 1) });
  g += at(lt, 0.4, 300, 50, chip(0, 0, 'चिंगम महीना', MC.maroon, 26)) + at(lt, 5.3, 640, 50, chip(0, 0, 'फ़सल का त्योहार', MC.green, 26));
  if (lt > 8.5) { g += fade(prog(lt, 8.5, 9), `<rect x="60" y="150" width="840" height="100" rx="20" fill="${MC.cream}" opacity=".92" ${S(4)}/>`); for (let i = 0; i < 10; i++) g += at(lt, 8.6 + i * 0.4, 110 + i * 82, 200, `<circle r="${i === 0 || i === 9 ? 24 : 17}" fill="${i === 9 ? MC.yellow : i === 0 ? MC.red : MC.saffron}" ${S(3)}/>`); g += at(lt, 8.8, 110, 300, chip(0, 0, 'अथम', MC.red, 22)) + at(lt, 12.6, 850, 300, chip(0, 0, 'थिरुवोणम', MC.maroon, 22)); }
  return g;
});
// 30 pookalam grows
const A30 = mk((lt) => {
  let g = bgPlain('#fbe6b8', '#e0c488') + houseK(130, FL - 40, 0.9) + sunFace(820, 90, 38);
  const rings = lt < 4 ? 2 : lt < 7.4 ? 3 : lt < 10.5 ? 5 : 7;
  g += pookalam(560, 420, 120 + 35 * rings, 40 + 10 * rings, rings, lt);
  g += fig(WOMAN, 200, FL + 70, 0.36, false, { armF: -20 + sway(lt, 12, 4), armB: -6, headTilt: 10, eyeOpen: blink(lt) });
  g += at(lt, 4.65, 560, 90, chip(0, 0, 'पूकलम', MC.red, 34));
  if (lt > 10.6) g += at(lt, 10.6, 840, 230, `${umbIcon(MC.yellow, 1)}`) + glow(840, 190, 70, 0.6);
  return g;
});
// 31 onasadya
const A31 = mk((lt) => {
  let g = bgPlain('#fbe6b8', '#d9b46e');
  g += leafFeast(480, 400, lt, 4.5);
  g += fig(WOMAN, 160, FL + 40, 0.42, false, { armF: lt > 2 ? -50 : 8, armB: -6, eyeOpen: blink(lt) }, { dhoti: MC.white, uttariya: MC.yellow }) + fig(MAN, 800, FL + 40, 0.42, true, nodP(lt, 1));
  g += at(lt, 0.8, 480, 100, chip(0, 0, 'ओणसद्या', MC.red, 34)) + at(lt, 6.6, 480, 230, chip(0, 0, 'शाकाहारी दावत', MC.green, 24));
  return g;
});
// 32a Athachamayam
const A32 = mk((lt) => {
  let g = bgPlain('#d4e8f6', '#c9b98a') + temple(160, FL - 20, 0.7) + palm(900, FL, 0.8, lt);
  for (let i = 0; i < 5; i++) { const x = lerp(-80 - i * 120, 760 - i * 130, ease(prog(lt, 0.2, 7))); g += fig(i % 2 ? WOMAN : MAN, x, FL + 40, 0.38, false, { armF: 8, armB: -6, legSwing: walk(lt, lt < 7, i), eyeOpen: blink(lt + i) }, { handItem: umbrella([MC.red, MC.yellow, MC.green, MC.pink, MC.saffron][i]) }); }
  g += at(lt, 0.7, 330, 80, chip(0, 0, 'पहला दिन · अथम', MC.red, 26)) + at(lt, 2.4, 700, 80, chip(0, 0, 'त्रिपुनित्तुरा', MC.maroon, 26));
  return g;
});
// 32b elephant procession
const A32b = mk((lt) => {
  let g = bgPlain('#fbe6b8', '#d9b46e') + sunFace(800, 100, 40);
  const x = lerp(-60, 520, ease(prog(lt, 0, 6.5)));
  g += elephant(x, FL + 50, 1.25, lt) + fig(MAN, x - 220, FL + 40, 0.38, false, { armF: -30 + sway(lt, 20, 9), armB: -6, legSwing: walk(lt, lt < 6.5), eyeOpen: blink(lt) }) + fig(WOMAN, x - 320, FL + 40, 0.38, false, { armF: -90 + sway(lt, 14, 4), armB: -6, legSwing: walk(lt, lt < 6.5, 2) });
  g += at(lt, 2.0, 480, 80, chip(0, 0, 'हाथी · ढोल', MC.red, 26));
  return g;
});
// 33 folk song
const A33 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 260, 240, 0.4);
  const cx = 480, cy = FL - 20;
  const ppl = [WOMAN, MAN, SARI, { ...MAN, uttariya: MC.red }, WOMAN];
  ppl.forEach((p, i) => { g += fig(p, 160 + i * 160, FL + 40 + (i % 2) * 8, 0.4, i > 2, { armF: -70 + sway(lt, 14, 3, i), armB: -70 + sway(lt, 14, 3, i + 1), eyeOpen: blink(lt + i) }); });
  for (let i = 0; i < 5; i++) { const y = 300 - ((lt * 40 + i * 50) % 220); g += `<g opacity=".8" transform="translate(${200 + i * 140},${y})"><ellipse rx="10" ry="8" fill="${INK}"/><line x1="9" y1="0" x2="9" y2="-34" ${S(4)}/></g>`; }
  if (lt > 3.4) g += at(lt, 3.4, 480, 110, `${glow(0, 0, 70, 0.7)}${umbIcon(MC.yellow, 0.7)}`);
  g += at(lt, 6.4, 480, 80, chip(0, 0, 'सब एक जैसे', MC.green, 28));
  return g;
});
// 34 kids new clothes, gifts
const A34 = mk((lt) => {
  let g = bgPlain('#fbe6b8', '#e0c488') + sunFace(820, 90, 36);
  g += fig({ ...KID, dhoti: MC.red, uttariya: MC.yellow }, 240, FL + 50, 0.3, false, { armF: -60 + sway(lt, 20, 6), armB: -60, eyeOpen: blink(lt) });
  g += fig({ ...KID, dhoti: MC.green, uttariya: MC.pink, female: true }, 340, FL + 50, 0.3, false, { armF: -60 + sway(lt, 20, 6, 1), armB: -60 });
  g += fig(MAN, 640, FL + 40, 0.45, true, { armF: lt > 1.8 ? -40 : 8, armB: -6, eyeOpen: blink(lt) }) + fig(WOMAN, 780, FL + 40, 0.45, true, { armF: -30, armB: -6 });
  g += at(lt, 0.5, 290, 190, chip(0, 0, 'नए कपड़े', MC.red, 24));
  g += at(lt, 2.3, 520, 380, `<rect x="-34" y="-28" width="68" height="56" fill="${MC.pink}" ${S(4)}/><rect x="-6" y="-28" width="12" height="56" fill="${MC.yellow}"/><path d="M0,-28 Q-30,-60 -14,-40 M0,-28 Q30,-60 14,-40" fill="none" ${S(3)}/>`);
  return g;
});
// 35 date
const A35 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 220, 0.4);
  g += at(lt, 0.4, 480, 250, `<rect x="-150" y="-150" width="300" height="300" rx="22" fill="${MC.cream}" ${S(5)}/><rect x="-150" y="-150" width="300" height="70" rx="22" fill="${MC.red}" ${S(5)}/><text y="-100" text-anchor="middle" font-family="NSB" font-weight="800" font-size="40" fill="#fff">सितंबर २०२७</text><text y="70" text-anchor="middle" font-family="NSB" font-weight="800" font-size="140" fill="${MC.maroon}">१२</text>`);
  g += at(lt, 3.6, 480, 440, chip(0, 0, 'रविवार', MC.green, 30));
  if (lt > 7.0) g += at(lt, 7.0, 740, 190, `<g transform="rotate(8)"><rect x="-70" y="-70" width="140" height="140" rx="14" fill="${MC.cream}" opacity=".9" ${S(3)} stroke-dasharray="8 6"/><text y="30" text-anchor="middle" font-family="NSB" font-weight="800" font-size="80" fill="${MC.maroon}" opacity=".8">१३?</text></g>`);
  g += `<g opacity=".0"></g>`;
  return g;
});
// 36a snake boat
const A36 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + palm(100, 330, 0.7, lt) + palm(880, 330, 0.7, lt + 1) + water(lt, 330);
  g += boat(lerp(300, 620, ease(prog(lt, 0, 6))), 400, 0.9, lt);
  g += at(lt, 0.5, 480, 80, chip(0, 0, 'आरन्मुला · वल्लम कली', MC.blue, 26));
  return g;
});
// 36b tiger dancers
const A36b = mk((lt) => {
  let g = bgPlain('#f9e0b0', '#d9b46e') + houseK(840, FL - 30, 0.7);
  const TG = { skin: '#e8892b', dhoti: '#e8892b', uttariya: '#e8892b' };
  const stripes = (x, y, s) => `<g transform="translate(${x},${y}) scale(${s})">` + [-70, -40, -10, 20, 50].map((yy) => `<path d="M-34,${yy} l20,10 M34,${yy} l-20,10" stroke="${INK}" stroke-width="7" stroke-linecap="round"/>`).join('') + `</g>`;
  [250, 480, 710].forEach((x, i) => { const jy = -10 * Math.abs(Math.sin(lt * 6 + i)); g += fig(TG, x, FL + 40 + jy, 0.44, i === 2, { armF: -80 + sway(lt, 20, 6, i), armB: -60 + sway(lt, 20, 6, i + 1), legSwing: 14 * Math.sin(lt * 6 + i), eyeOpen: 1 }) + stripes(x, FL - 140 + jy, 0.8); });
  g += at(lt, 0.4, 480, 80, chip(0, 0, 'त्रिशूर · पुलिकली', MC.saffron, 28));
  return g;
});
// 37 Thrikkakara temple
const A37 = mk((lt) => {
  let g = bgPlain('#d4e8f6', '#c9b98a') + glow(480, 280, 200, 0.4) + temple(480, FL - 10, 0.8) + palm(120, FL, 0.8, lt) + palm(860, FL, 0.8, lt + 1);
  g += at(lt, 0.3, 200, 90, chip(0, 0, 'तृक्काकरा', MC.red, 28)) + at(lt, 3.4, 760, 90, chip(0, 0, 'वामन मंदिर', MC.blue, 26));
  [WOMAN, MAN].forEach((p, i) => { const x = lerp(-60 - i * 100, 280 - i * 80, ease(prog(lt, 0.5, 4))); g += fig(p, x, FL + 50, 0.34, false, { armF: lt > 4 ? -100 : 8, armB: lt > 4 ? -100 : -6, legSwing: walk(lt, lt < 4, i), eyeOpen: blink(lt + i) }); });
  g += at(lt, 4.0, 480, 330, `${glow(0, 0, 50, 0.9)}<g transform="scale(.7)">${footprint(0, 0, 0.8, MC.yellow)}</g>`);
  return g;
});
// 38 clay figures in pookalam
const A38 = mk((lt) => {
  let g = bgPlain('#fbe6b8', '#e0c488') + houseK(130, FL - 40, 0.8);
  g += pookalam(520, 400, 280, 90, 6, lt);
  [-150, -50, 50, 150].forEach((dx, i) => { g += at(lt, 1.9 + i * 0.35, 520 + dx, 410 + (i % 2) * 14, `<path d="M-22,0 Q-22,-40 0,-76 Q22,-40 22,0Z" fill="#c07a4a" ${S(4)}/><circle cy="-80" r="8" fill="#c07a4a" ${S(3)}/><circle cx="-6" cy="-30" r="3" fill="${INK}"/><circle cx="6" cy="-30" r="3" fill="${INK}"/>`); });
  g += at(lt, 6.2, 520, 90, chip(0, 0, 'तृक्काकरयप्पन', MC.maroon, 28));
  if (lt > 8.8) g += fade(prog(lt, 8.8, 9.8), glow(520, 230, 100, 0.8) + fig(VAM, 520, 330, 0.2, false, nodP(lt), { handItem: umbrella() }));
  return g;
});
// 39 lesson
const A39 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 280, 0.6) + sunFace(840, 90, 36);
  g += fig(BALI, 480, FL + 40, 0.6, false, { armF: lt > 3 ? -100 : 8, armB: lt > 3 ? -100 : -6, eyeOpen: blink(lt) }, { handItem: '' });
  g += at(lt, 3.9, 200, 160, chip(0, 0, 'वचन', MC.red, 36));
  if (lt > 8) [WOMAN, MAN, { ...WOMAN }, KID].forEach((p, i) => { const x = [160, 260, 740, 840][i]; g += fade(prog(lt, 8 + i * 0.2, 8.6 + i * 0.2), fig(p, x, FL + 50, 0.34, i > 1, { armF: -90 + sway(lt, 12, 4, i), armB: -6, eyeOpen: blink(lt + i) })); });
  if (lt > 8) g += petals(lt, 5, 18);
  return g;
});
// 40 Ganesh visarjan farewell
const A40 = mk((lt) => {
  let g = `<rect width="${W}" height="${H}" fill="url(#warg)"/>` + sunFace(760, 150, 46) + water(lt, 330);
  g += `<rect x="0" y="${FL - 80}" width="${W}" height="${H}" fill="#d9b46e"/><rect x="0" y="${FL - 84}" width="${W}" height="6" fill="${INK}"/>`;
  const gx = lerp(220, 640, ease(prog(lt, 0.5, 8)));
  g += ganesha(gx, FL - 10 - lerp(0, 40, ease(prog(lt, 5, 8))), 0.8);
  [WOMAN, MAN, SARI].forEach((p, i) => { g += fig(p, gx - 160 - i * 80, FL + 50, 0.34, false, { armF: -70, armB: -6, legSwing: walk(lt, lt < 8, i), headTilt: 8, eyeOpen: blink(lt + i) }) + diya(gx - 130 - i * 80, FL - 40, 0.5, lt); });
  g += at(lt, 0.8, 480, 80, chip(0, 0, 'विदाई', MC.red, 34));
  return g;
}, 0.02);
// 41 thread with 14 knots
const A41 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 250, 240, 0.4);
  g += `<g transform="translate(480,300) rotate(-8)"><rect x="-300" y="-46" width="600" height="92" rx="46" fill="#d9915a" ${S(5)}/><rect x="-60" y="-52" width="120" height="104" rx="20" fill="none" stroke="${MC.yellow}" stroke-width="12"/>`;
  g += `<path d="M-60,-52 Q0,-70 60,-52 M-60,52 Q0,70 60,52" fill="none" stroke="${MC.yellow}" stroke-width="12"/>`;
  g += `</g>`;
  for (let i = 0; i < 14; i++) g += at(lt, 2.6 + i * 0.32, 270 + i * 31, 440, `<circle r="9" fill="${MC.red}" ${S(2)}/>`);
  g += at(lt, 3.6, 480, 110, chip(0, 0, 'चौदह गाँठें', MC.red, 32));
  if (lt > 8.4) g += fade(prog(lt, 8.4, 9.2), `${chakra(130, 250, 0.8, lt)}${conch(830, 250, 1)}`);
  if (lt > 9.6) g += fade(prog(lt, 9.6, 10.4), `<rect width="${W}" height="${H}" fill="${MC.maroon}" opacity=".92"/>`) + at(lt, 10, 480, 190, chip(0, 0, 'अगला वीडियो', MC.yellow, 26)) + at(lt, 10.4, 480, 300, T(0, 0, 'अनंत चतुर्दशी', 62, MC.yellow));
  return g;
});
// 42 comment + Jai Shri Hari
const A42 = mk((lt) => {
  let g = bgPlain('#f7e2b0') + glow(480, 230, 260, 0.6);
  if (lt < 5.4) {
    g += seated(MAN, 300, FL - 20, 0.36, false, { armF: -70, armB: -60, eyeOpen: blink(lt) }, {}, MC.saffron) + seated(WOMAN, 180, FL - 20, 0.34, false, { armF: -60, armB: -60, eyeOpen: blink(lt + 1) }, {}, MC.saffron);
    g += at(lt, 0.4, 650, 170, bubble(0, 0, 'आपके घर की कहानी?', 360, 28));
  } else {
    g += fig(VISHNU, 480, FL + 40, 0.5, false, { armF: -60, armB: -6, eyeOpen: blink(lt) }) + at(lt, 5.6, 480, 85, T(0, 0, 'जय श्री हरि', 52, MC.red)) + petals(lt, 7, 30);
  }
  return g;
});

const LIST: [number, number, any][] = [
  [0, 11.4, A1], [11.4, 25.4, A2], [25.4, 34.5, A3], [34.5, 46.9, A4], [46.9, 54.0, A5], [54.0, 63.0, A6], [63.0, 67.8, A7], [67.8, 75.5, A8],
  [75.5, 81.4, A9], [81.4, 91.0, A10], [91.0, 99.3, A11], [99.3, 107.0, A12], [107.0, 115.0, A13], [115.0, 123.2, A14], [123.2, 133.7, A15],
  [133.7, 145.8, A16], [145.8, 156.9, A17], [156.9, 168.5, A18], [168.5, 175.5, A19], [175.5, 182.2, A20], [182.2, 189.7, A21], [189.7, 195.2, A22],
  [195.2, 209.2, A23], [209.2, 223.5, A24], [223.5, 232.9, A25], [232.9, 239.6, A26], [239.6, 250.5, A27], [250.5, 257.0, A28], [257.0, 271.0, A29],
  [271.0, 285.0, A30], [285.0, 296.5, A31], [296.5, 305.0, A32], [305.0, 312.0, A32b], [312.0, 322.0, A33], [322.0, 328.0, A34], [328.0, 338.5, A35],
  [338.5, 344.5, A36], [344.5, 349.9, A36b], [349.9, 359.4, A37], [359.4, 371.0, A38], [371.0, 382.0, A39], [382.0, 391.0, A40], [391.0, 404.5, A41],
  [404.5, 413.2, A42],
];
export const SCENES = LIST.map(([s, e, C]) => ({ s, e, C }));
