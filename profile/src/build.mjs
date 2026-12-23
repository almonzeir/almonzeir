// Generates the animated SVGs for the GitHub profile README.
// Every figure comes from the Nov 2026 CV.
import { writeFileSync, mkdirSync } from 'node:fs';
const OUT = process.argv[2];
mkdirSync(OUT, { recursive: true });

const C = { bg: '#04050b', panel: '#0a0d18', panel2: '#0d1120', cy: '#5fdcff', am: '#ffae3b', tx: '#eef2fa', mu: '#8d96ad', dim: '#4a5370', line: '#1a2136' };
const SANS = "'Segoe UI Variable Display','Segoe UI','Inter',system-ui,-apple-system,'Helvetica Neue',Arial,sans-serif";
const MONO = "'JetBrains Mono','Cascadia Code','SFMono-Regular',Consolas,'Liberation Mono',monospace";
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
let seed = 7; const rnd = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const f = n => +n.toFixed(2);
const svg = (w, h, body, label) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}"><title>${esc(label)}</title>${body}</svg>\n`;
const save = (name, s) => { writeFileSync(`${OUT}/${name}`, s); console.log(name, (s.length / 1024).toFixed(1) + 'KB'); };

const baseCss = `text{font-family:${SANS}}.m{font-family:${MONO}}
@keyframes up{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
@keyframes blink{50%{opacity:0}}
@keyframes beam{to{stroke-dashoffset:-1000}}
.up{opacity:0;animation:up .9s cubic-bezier(.2,.8,.2,1) forwards}
.blink{animation:blink 1.1s steps(1) infinite}`;

// ───────────────────────── HERO ─────────────────────────
function hero() {
  const W = 1000, H = 480, cx = 760, cy = 220;
  let b = `<defs>
<radialGradient id="gc" cx="${cx}" cy="${cy}" r="300" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.cy}" stop-opacity=".28"/><stop offset=".45" stop-color="${C.cy}" stop-opacity=".06"/><stop offset="1" stop-color="${C.cy}" stop-opacity="0"/></radialGradient>
<radialGradient id="ga" cx="120" cy="470" r="420" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${C.am}" stop-opacity=".16"/><stop offset="1" stop-color="${C.am}" stop-opacity="0"/></radialGradient>
<radialGradient id="core"><stop offset="0" stop-color="#fff"/><stop offset=".25" stop-color="#d8f6ff"/><stop offset=".6" stop-color="${C.cy}" stop-opacity=".55"/><stop offset="1" stop-color="${C.cy}" stop-opacity="0"/></radialGradient>
<linearGradient id="name" x1="0" x2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".55" stop-color="#cfefff"/><stop offset="1" stop-color="${C.cy}"/></linearGradient>
<linearGradient id="fadeR" x1="0" x2="1"><stop offset="0" stop-color="${C.cy}" stop-opacity="0"/><stop offset=".5" stop-color="${C.cy}" stop-opacity=".9"/><stop offset="1" stop-color="${C.cy}" stop-opacity="0"/></linearGradient>
<linearGradient id="gridfade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#fff" stop-opacity="1"/></linearGradient>
<mask id="gm"><rect x="0" y="330" width="${W}" height="150" fill="url(#gridfade)"/></mask>
<filter id="glow" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="2.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="soft"><feGaussianBlur stdDeviation="9"/></filter>
<clipPath id="card"><rect width="${W}" height="${H}" rx="20"/></clipPath>
<clipPath id="reveal"><rect x="40" y="90" width="0" height="200"><animate attributeName="width" from="0" to="620" dur="1.3s" begin=".25s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1"/></rect></clipPath>
</defs>
<style>${baseCss}
.role{opacity:0;animation:role 16s infinite}
@keyframes role{0%{opacity:0;transform:translateY(10px)}3%,22%{opacity:1;transform:none}25%,100%{opacity:0;transform:translateY(-8px)}}
.tag{opacity:0;animation:up .8s ease forwards}
.lane{animation:lane 1.6s linear infinite}
@keyframes lane{to{transform:translateY(22px)}}
</style>
<g clip-path="url(#card)">
<rect width="${W}" height="${H}" fill="${C.bg}"/>
<rect width="${W}" height="${H}" fill="url(#ga)"/>
<rect width="${W}" height="${H}" fill="url(#gc)"/>`;
  // star field
  for (let i = 0; i < 90; i++) {
    const x = f(rnd() * W), y = f(rnd() * 330), r = f(rnd() * 1.1 + .3), o = f(rnd() * .5 + .15), d = f(2 + rnd() * 4);
    b += `<circle cx="${x}" cy="${y}" r="${r}" fill="#cfe9ff" opacity="${o}">${i % 3 ? '' : `<animate attributeName="opacity" values="${o};.05;${o}" dur="${d}s" repeatCount="indefinite"/>`}</circle>`;
  }
  // perspective floor grid
  b += `<g mask="url(#gm)" stroke="${C.cy}" stroke-opacity=".22" stroke-width="1">`;
  const vx = 500, vy = 300;
  for (let i = -14; i <= 14; i++) b += `<line x1="${vx}" y1="${vy}" x2="${vx + i * 90}" y2="${H}"/>`;
  b += `<g class="lane">`;
  for (let k = 0; k < 9; k++) { const y = 330 + k * 22; b += `<line x1="0" y1="${y}" x2="${W}" y2="${y}"/>`; }
  b += `</g></g>`;

  // ── core: orbits, rings, shockwaves
  b += `<g transform="translate(${cx} ${cy})">`;
  b += `<circle r="210" fill="none" stroke="${C.cy}" stroke-opacity=".06"/><circle r="150" fill="none" stroke="${C.cy}" stroke-opacity=".08" stroke-dasharray="2 6"/>`;
  for (const [i, beg] of [[0, 0], [1, 1.4], [2, 2.8]]) b += `<circle r="40" fill="none" stroke="${i === 1 ? C.am : C.cy}" stroke-width="1.4" opacity="0"><animate attributeName="r" values="40;205" dur="4.2s" begin="${beg}s" repeatCount="indefinite"/><animate attributeName="opacity" values=".7;0" dur="4.2s" begin="${beg}s" repeatCount="indefinite"/></circle>`;
  const orbits = [{ r: 175, tilt: -16, sy: .34, n: 70, dur: 26, col: C.cy }, { r: 128, tilt: 24, sy: .42, n: 48, dur: 17, col: C.cy, rev: 1 }, { r: 92, tilt: -58, sy: .5, n: 30, dur: 11, col: C.am }, { r: 205, tilt: 8, sy: .22, n: 60, dur: 40, col: '#9fdcff', rev: 1 }];
  for (const o of orbits) {
    b += `<g transform="rotate(${o.tilt})"><g transform="scale(1 ${o.sy})"><ellipse rx="${o.r}" ry="${o.r}" fill="none" stroke="${o.col}" stroke-opacity=".18" stroke-width="1"/><g filter="url(#glow)">`;
    for (let i = 0; i < o.n; i++) {
      const a = (i / o.n) * Math.PI * 2 + rnd() * .2, rr = o.r + (rnd() - .5) * 14;
      b += `<circle cx="${f(Math.cos(a) * rr)}" cy="${f(Math.sin(a) * rr)}" r="${f(rnd() * 1.5 + .6)}" fill="${rnd() < .14 ? C.am : o.col}" opacity="${f(rnd() * .6 + .4)}"/>`;
    }
    b += `<animateTransform attributeName="transform" type="rotate" from="${o.rev ? 360 : 0}" to="${o.rev ? 0 : 360}" dur="${o.dur}s" repeatCount="indefinite"/></g></g></g>`;
  }
  // tilted spinning rings
  b += `<g transform="rotate(-28)"><ellipse rx="72" ry="24" fill="none" stroke="${C.cy}" stroke-width="2" stroke-dasharray="40 16 6 16" opacity=".9"><animate attributeName="stroke-dashoffset" from="0" to="-156" dur="3s" repeatCount="indefinite"/></ellipse></g>`;
  b += `<g transform="rotate(32)"><ellipse rx="62" ry="20" fill="none" stroke="${C.am}" stroke-width="1.6" stroke-dasharray="24 12" opacity=".85"><animate attributeName="stroke-dashoffset" from="0" to="144" dur="2.4s" repeatCount="indefinite"/></ellipse></g>`;
  b += `<circle r="70" fill="url(#core)" filter="url(#soft)" opacity=".8"><animate attributeName="r" values="62;78;62" dur="3.2s" repeatCount="indefinite"/></circle><circle r="15" fill="#fff"><animate attributeName="r" values="13;17;13" dur="3.2s" repeatCount="indefinite"/></circle>`;
  b += `</g>`;

  // data streams flowing into the core
  const streams = [
    { p: `M1010 40 C 900 60, 860 140, ${cx} ${cy}`, t: 'iris_scan.png', d: 0 },
    { p: `M1010 420 C 920 400, 860 300, ${cx} ${cy}`, t: 'rx_handwritten.jpg', d: 1.6 },
    { p: `M560 470 C 600 380, 680 300, ${cx} ${cy}`, t: 'book_120p.pdf', d: 3.2 },
    { p: `M600 -10 C 640 80, 700 160, ${cx} ${cy}`, t: 'interview.wav', d: 4.8 },
    { p: `M1010 230 C 930 250, 860 220, ${cx} ${cy}`, t: 'نص بلهجة سودانية', d: 6.4 },
  ];
  for (const s of streams) {
    b += `<path d="${s.p}" fill="none" stroke="url(#fadeR)" stroke-opacity=".35" stroke-width="1" stroke-dasharray="3 7"><animate attributeName="stroke-dashoffset" from="0" to="-100" dur="2s" repeatCount="indefinite"/></path>`;
    b += `<g opacity="0"><animateMotion path="${s.p}" dur="8s" begin="${s.d}s" repeatCount="indefinite" calcMode="spline" keyTimes="0;1" keySplines=".4 0 .9 .6"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.12;.75;1" dur="8s" begin="${s.d}s" repeatCount="indefinite"/><rect x="-4" y="-11" width="${s.t.length * 6.9 + 16}" height="20" rx="10" fill="${C.panel}" stroke="${C.cy}" stroke-opacity=".5"/><circle cx="6" cy="-1" r="2.6" fill="${C.am}"/><text x="13" y="3" class="m" font-size="11" fill="#cfeaff">${esc(s.t)}</text></g>`;
  }

  // HUD tags (real CV figures)
  const tags = [
    { x: 812, y: 62, a: 'EfficientNet-B3 · iris', b: 'ROC-AUC 0.9464', c: C.cy, lx: 790, ly: 160, d: 1.6 },
    { x: 832, y: 352, a: 'CRNN + CTC · Arabic Rx', b: '97.9% char acc', c: C.am, lx: 800, ly: 268, d: 2.0 },
    { x: 584, y: 72, a: 'Whisper → rubric', b: '−68% screening time', c: C.cy, lx: 700, ly: 168, d: 2.4 },
    { x: 586, y: 378, a: 'INT8 quantised', b: '15 MB · CPU offline', c: C.am, lx: 712, ly: 262, d: 2.8 },
  ];
  for (const t of tags) {
    const w = Math.max(t.a.length, t.b.length) * 7.1 + 26;
    const ax = t.x < t.lx ? t.x + w : t.x, ay = t.y + 18;
    b += `<g class="tag" style="animation-delay:${t.d}s"><path d="M${ax} ${ay} L${t.lx} ${t.ly}" stroke="${t.c}" stroke-opacity=".45" stroke-dasharray="2 4"/><circle cx="${t.lx}" cy="${t.ly}" r="3" fill="${t.c}"><animate attributeName="r" values="2;4.5;2" dur="2s" repeatCount="indefinite"/></circle>
<rect x="${t.x}" y="${t.y}" width="${w}" height="38" rx="7" fill="${C.panel}" fill-opacity=".88" stroke="${t.c}" stroke-opacity=".55"/><path d="M${t.x + 8} ${t.y} h14" stroke="${t.c}" stroke-width="2"/>
<text x="${t.x + 12}" y="${t.y + 15}" class="m" font-size="10" fill="${C.mu}">${esc(t.a)}</text><text x="${t.x + 12}" y="${t.y + 30}" class="m" font-size="12.5" font-weight="700" fill="${t.c}">${esc(t.b)}</text></g>`;
  }

  // ── left: identity
  b += `<g class="up" style="animation-delay:.1s"><rect x="44" y="52" width="250" height="26" rx="13" fill="${C.cy}" fill-opacity=".08" stroke="${C.cy}" stroke-opacity=".35"/><circle cx="60" cy="65" r="4" fill="#4ade80"><animate attributeName="opacity" values="1;.3;1" dur="1.6s" repeatCount="indefinite"/></circle><text x="72" y="69.5" class="m" font-size="11.5" fill="#bfe9ff" letter-spacing=".5">B.CS DATA SCIENCE · CLASS OF 2026</text></g>`;
  b += `<g clip-path="url(#reveal)"><text x="40" y="160" font-size="80" font-weight="800" letter-spacing="-2.5" fill="url(#name)">ALMONZER</text><text x="40" y="242" font-size="80" font-weight="800" letter-spacing="-2.5" fill="url(#name)">HAMID<tspan fill="${C.am}">.</tspan></text></g>`;
  b += `<text class="up" style="animation-delay:1.1s" x="350" y="234" font-size="28" fill="${C.am}" fill-opacity=".9" font-family="'Segoe UI','Noto Naskh Arabic','Geeza Pro',Tahoma,sans-serif">المنذر حامد</text>`;
  // rotating role line
  const roles = ['Applied Data Science', 'Statistical Machine Learning', 'Multilingual &amp; Arabic NLP', 'Medical AI on the edge'];
  b += `<text x="44" y="290" class="m" font-size="17" fill="${C.cy}">&gt;</text>`;
  roles.forEach((r, i) => { b += `<text opacity="0" x="64" y="290" font-size="21" font-weight="600" fill="${C.tx}">${r}<tspan class="blink" fill="${C.cy}"> ▍</tspan><animate attributeName="opacity" values="0;1;1;0;0" keyTimes="0;.04;.22;.25;1" dur="16s" begin="${i * 4}s" repeatCount="indefinite"/></text>`; });
  b += `<g class="up" style="animation-delay:1.4s"><text x="44" y="330" font-size="14.5" fill="${C.mu}">I take messy real-world data — clinical images, handwritten</text><text x="44" y="351" font-size="14.5" fill="${C.mu}">Arabic, speech, PDFs — and ship small, verified ML systems.</text></g>`;
  // bottom status bar
  b += `<g class="up" style="animation-delay:1.8s"><line x1="40" y1="410" x2="960" y2="410" stroke="${C.line}"/><text x="44" y="440" class="m" font-size="11.5" fill="${C.dim}">NOW BUILDING</text><text x="150" y="440" class="m" font-size="12" fill="${C.tx}">Lenvra Read <tspan fill="${C.dim}">·</tspan> Mihna AI</text>
<text x="956" y="440" class="m" font-size="11.5" fill="${C.dim}" text-anchor="end">Albukhary Full Scholar · Google AI Hackathon APAC finalist · Malaysia</text></g>`;
  b += `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="20" fill="none" stroke="${C.cy}" stroke-opacity=".18"/>`;
  b += `<rect x=".5" y=".5" width="${W - 1}" height="${H - 1}" rx="20" fill="none" stroke="url(#fadeR)" stroke-width="1.5" stroke-dasharray="180 820" pathLength="1000" style="animation:beam 7s linear infinite"/>`;
  b += `</g>`;
  save('hero.svg', svg(W, H, b, 'Almonzer Hamid — Applied Data Science, Statistical Machine Learning, Multilingual and Arabic NLP'));
}

// ───────────────────────── SECTION HEADER ─────────────────────────
function header(file, num, title, sub) {
  const W = 1000, H = 74;
  let b = `<defs><linearGradient id="hl" x1="0" x2="1"><stop offset="0" stop-color="${C.cy}"/><stop offset=".3" stop-color="${C.cy}" stop-opacity=".25"/><stop offset="1" stop-color="${C.cy}" stop-opacity="0"/></linearGradient></defs><style>${baseCss}
@keyframes grow{from{transform:scaleX(0)}to{transform:scaleX(1)}} .grow{transform-origin:0 0;transform-box:fill-box;animation:grow 1.4s cubic-bezier(.2,.8,.2,1) forwards}</style>`;
  b += `<text x="2" y="30" class="m" font-size="13" fill="${C.am}" letter-spacing="2">${num}</text>`;
  b += `<text x="44" y="32" font-size="27" font-weight="750" fill="${C.tx}" letter-spacing="-.5" style="fill:${C.tx}">${esc(title)}</text>`;
  b += `<text x="44" y="56" class="m" font-size="12" fill="${C.mu}">${esc(sub)}</text>`;
  b += `<rect class="grow" x="2" y="68" width="996" height="2" fill="url(#hl)"/>`;
  b += `<circle cx="992" cy="24" r="3.5" fill="${C.cy}"><animate attributeName="opacity" values="1;.2;1" dur="2s" repeatCount="indefinite"/></circle>`;
  save(file, svg(W, H, b, title));
}

// ───────────────────────── METRICS ─────────────────────────
function metrics() {
  const W = 1000, tiles = [
    { v: '92.86%', l: 'accuracy', c: 'Iris → diabetes screening, 56 held-out patients', p: .9286, col: C.cy },
    { v: '0.9464', l: 'ROC-AUC', c: 'Dual-geometry EfficientNet-B3 ensemble', p: .9464, col: C.cy },
    { v: '97.9%', l: 'character accuracy', c: 'Offline handwritten Arabic prescription OCR', p: .979, col: C.am },
    { v: '15 MB', l: 'on-device model', c: 'INT8 quantised · ONNX / TFLite · CPU only', p: .3, col: C.am },
    { v: '−68%', l: 'manual screening time', c: 'Mihna AI · Whisper + 10-competency rubric', p: .68, col: C.cy },
    { v: '$0.05', l: 'per 120-page book', c: 'Lenvra Read ingestion, 14-metric OCR benchmark', p: .2, col: C.am },
  ];
  const tw = 320, th = 132, gap = 20, H = 2 * th + gap + 4;
  let b = `<style>${baseCss}
@keyframes fill{from{transform:scaleX(0)}to{transform:scaleX(1)}} .bar{transform-origin:0 0;transform-box:fill-box;transform:scaleX(0);animation:fill 1.6s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes sweep{0%{transform:translateX(-120px)}100%{transform:translateX(440px)}} .sw{animation:sweep 5s linear infinite}</style>
<defs><linearGradient id="sh" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".06"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>`;
  tiles.forEach((t, i) => {
    const x = (i % 3) * (tw + gap) + 1, y = Math.floor(i / 3) * (th + gap) + 1, d = (.15 * i).toFixed(2);
    b += `<g class="up" style="animation-delay:${d}s"><clipPath id="t${i}"><rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="14"/></clipPath>
<rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="14" fill="${C.panel}" stroke="${C.line}"/>
<g clip-path="url(#t${i})"><circle cx="${x + tw - 20}" cy="${y + 10}" r="90" fill="${t.col}" opacity=".07"/><rect class="sw" style="animation-delay:${i * .7}s" x="${x}" y="${y}" width="120" height="${th}" fill="url(#sh)"/></g>
<path d="M${x + 18} ${y + 1} h34" stroke="${t.col}" stroke-width="2"/>
<text x="${x + 20}" y="${y + 54}" font-size="40" font-weight="800" letter-spacing="-1" fill="${t.col}">${esc(t.v)}</text>
<text x="${x + 21}" y="${y + 80}" font-size="14" fill="${C.tx}" font-weight="600">${esc(t.l)}</text>
<text x="${x + 20}" y="${y + 100}" class="m" font-size="10.5" fill="${C.mu}">${esc(t.c)}</text>
<rect x="${x + 20}" y="${y + 114}" width="${tw - 40}" height="4" rx="2" fill="${C.line}"/>
<rect class="bar" style="animation-delay:${(+d + .4).toFixed(2)}s" x="${x + 20}" y="${y + 114}" width="${f((tw - 40) * t.p)}" height="4" rx="2" fill="${t.col}"/></g>`;
  });
  save('metrics.svg', svg(W, H, b, 'Measured results: 92.86% accuracy, 0.9464 ROC-AUC, 97.9% character accuracy, 15 MB model, 68% less screening time, $0.05 per book'));
}

// ───────────────────────── PROJECT CARD ─────────────────────────
function card(file, p) {
  const W = 490, H = 300, col = p.col;
  let b = `<style>${baseCss}</style><defs><linearGradient id="bm" x1="0" x2="1"><stop offset="0" stop-color="${col}" stop-opacity="0"/><stop offset=".5" stop-color="${col}"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></linearGradient>
<radialGradient id="rg" cx="${W - 40}" cy="20" r="260" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="${col}" stop-opacity=".16"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient></defs>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="${C.panel}" stroke="${C.line}"/><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="url(#rg)"/>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="16" fill="none" stroke="url(#bm)" stroke-width="1.6" pathLength="1000" stroke-dasharray="140 860" style="animation:beam ${6 + (p.i % 3)}s linear infinite;animation-delay:-${p.i * 1.3}s"/>`;
  // mini visual glyph top-right
  b += glyph(p.glyph, W - 74, 52, col);
  b += `<text x="26" y="40" class="m" font-size="11" fill="${col}" letter-spacing="1.2">${esc(p.kicker.toUpperCase())}</text>`;
  b += `<text x="26" y="76" font-size="27" font-weight="800" letter-spacing="-.6" fill="${C.tx}">${esc(p.title)}</text>`;
  p.desc.forEach((l, i) => { b += `<text x="26" y="${106 + i * 20}" font-size="13.5" fill="#aeb6c9">${esc(l)}</text>`; });
  if (p.metric) {
    const w = p.metric.length * 7.4 + 34;
    b += `<rect x="26" y="${H - 120}" width="${w}" height="26" rx="13" fill="${col}" fill-opacity=".1" stroke="${col}" stroke-opacity=".5"/><circle cx="41" cy="${H - 107}" r="3.5" fill="${col}"><animate attributeName="opacity" values="1;.25;1" dur="1.8s" repeatCount="indefinite"/></circle><text x="51" y="${H - 102.5}" class="m" font-size="12" font-weight="700" fill="${col}">${esc(p.metric)}</text>`;
  }
  let x = 26;
  for (const s of p.stack) { const w = s.length * 6.6 + 18; b += `<rect x="${x}" y="${H - 82}" width="${w}" height="22" rx="6" fill="#121829" stroke="#222b44"/><text x="${x + 9}" y="${H - 67}" class="m" font-size="11" fill="#c3cadb">${esc(s)}</text>`; x += w + 7; }
  b += `<line x1="26" y1="${H - 46}" x2="${W - 26}" y2="${H - 46}" stroke="${C.line}"/>`;
  b += `<text x="${W - 26}" y="${H - 22}" class="m" font-size="11.5" fill="${p.link ? col : C.dim}" text-anchor="end">${esc(p.link || 'private · industry')}${p.link ? ' ↗' : ''}</text>`;
  save(file, svg(W, H, b, `${p.title} — ${p.desc.join(' ')}`));
}

function glyph(kind, x, y, col) {
  let g = `<g transform="translate(${x} ${y})" opacity=".95">`;
  if (kind === 'eye') {
    g += `<path d="M-30 0 Q0 -24 30 0 Q0 24 -30 0Z" fill="none" stroke="${col}" stroke-width="1.6"/><circle r="11" fill="none" stroke="${col}" stroke-width="1.4"/><circle r="4.5" fill="${col}"/>`;
    for (let i = 0; i < 12; i++) { const a = i * Math.PI / 6; g += `<line x1="${f(Math.cos(a) * 6)}" y1="${f(Math.sin(a) * 6)}" x2="${f(Math.cos(a) * 10.5)}" y2="${f(Math.sin(a) * 10.5)}" stroke="${col}" stroke-opacity=".6"/>`; }
    g += `<line x1="-34" y1="-26" x2="34" y2="-26" stroke="${col}" stroke-opacity=".7"><animate attributeName="y1" values="-26;26;-26" dur="3s" repeatCount="indefinite"/><animate attributeName="y2" values="-26;26;-26" dur="3s" repeatCount="indefinite"/></line>`;
  } else if (kind === 'rx') {
    g += `<rect x="-26" y="-30" width="52" height="60" rx="5" fill="none" stroke="${col}" stroke-width="1.4"/><text x="-18" y="-10" font-size="15" font-weight="700" fill="${col}" font-family="Georgia,serif">℞</text>`;
    [-2, 9, 20].forEach((yy, i) => { g += `<path d="M-18 ${yy} q4 -5 8 0 t8 0 t8 0 t8 0" fill="none" stroke="${col}" stroke-opacity=".7" stroke-dasharray="40" stroke-dashoffset="40"><animate attributeName="stroke-dashoffset" values="40;0;0;40" keyTimes="0;.4;.85;1" dur="3.2s" begin="${i * .35}s" repeatCount="indefinite"/></path>`; });
  } else if (kind === 'book') {
    g += `<path d="M0 -20 Q-14 -28 -30 -24 V24 Q-14 20 0 28 Q14 20 30 24 V-24 Q14 -28 0 -20 V28" fill="none" stroke="${col}" stroke-width="1.4"/>`;
    [-12, -3, 6, 15].forEach((yy, i) => { g += `<line x1="5" y1="${yy}" x2="24" y2="${yy - 1}" stroke="${col}" stroke-opacity=".5"/><circle cx="-14" cy="${yy}" r="2" fill="${col}" opacity=".2"><animate attributeName="opacity" values=".15;1;.15" dur="2.4s" begin="${i * .5}s" repeatCount="indefinite"/></circle>`; });
  } else if (kind === 'wave') {
    for (let i = 0; i < 11; i++) { const h = [8, 16, 26, 12, 30, 20, 34, 14, 24, 10, 18][i]; g += `<rect x="${-30 + i * 5.6}" y="${-h / 2}" width="3" height="${h}" rx="1.5" fill="${col}"><animate attributeName="height" values="${h};${h * .35};${h}" dur="${(1 + (i % 4) * .25).toFixed(2)}s" repeatCount="indefinite"/><animate attributeName="y" values="${-h / 2};${-h * .175};${-h / 2}" dur="${(1 + (i % 4) * .25).toFixed(2)}s" repeatCount="indefinite"/></rect>`; }
  } else if (kind === 'dialect') {
    const pts = [[-24, -16], [-6, -26], [14, -18], [26, 2], [12, 22], [-10, 24], [-26, 6], [0, 0]];
    pts.slice(0, 7).forEach(([a, c2]) => { g += `<line x1="0" y1="0" x2="${a}" y2="${c2}" stroke="${col}" stroke-opacity=".35"/>`; });
    pts.forEach(([a, c2], i) => { g += `<circle cx="${a}" cy="${c2}" r="${i === 7 ? 5 : 3}" fill="${col}"><animate attributeName="r" values="${i === 7 ? 5 : 2.5};${i === 7 ? 6.5 : 4.2};${i === 7 ? 5 : 2.5}" dur="2s" begin="${i * .25}s" repeatCount="indefinite"/></circle>`; });
  } else if (kind === 'chart') {
    [14, 26, 18, 34, 28, 42].forEach((h, i) => { g += `<rect x="${-30 + i * 10.5}" y="${24 - h}" width="7" height="${h}" rx="1.5" fill="${col}" opacity="${.35 + i * .11}"><animate attributeName="height" values="0;${h}" dur="1.2s" begin="${i * .12}s" fill="freeze"/><animate attributeName="y" values="24;${24 - h}" dur="1.2s" begin="${i * .12}s" fill="freeze"/></rect>`; });
    g += `<line x1="-34" y1="25" x2="34" y2="25" stroke="${col}" stroke-opacity=".6"/>`;
  } else if (kind === 'cube') {
    g += `<g><path d="M0 -26 L24 -13 L24 13 L0 26 L-24 13 L-24 -13Z M0 -26 L0 0 M0 0 L24 -13 M0 0 L-24 -13" fill="none" stroke="${col}" stroke-width="1.4" transform="rotate(0)"><animateTransform attributeName="transform" type="rotate" values="0;0;60;60" keyTimes="0;.6;.8;1" dur="4s" repeatCount="indefinite"/></path></g>`;
  } else if (kind === 'pin') {
    g += `<path d="M0 22 C -18 0 -16 -22 0 -22 C 16 -22 18 0 0 22Z" fill="none" stroke="${col}" stroke-width="1.5"/><circle cy="-6" r="5" fill="${col}"/><ellipse cy="26" rx="14" ry="4" fill="none" stroke="${col}" stroke-opacity=".5"><animate attributeName="rx" values="6;22" dur="2s" repeatCount="indefinite"/><animate attributeName="opacity" values="1;0" dur="2s" repeatCount="indefinite"/></ellipse>`;
  } else if (kind === 'agent') {
    for (let i = 0; i < 4; i++) { g += `<rect x="${-30 + (i % 2) * 36}" y="${-26 + Math.floor(i / 2) * 32}" width="24" height="20" rx="4" fill="none" stroke="${col}" stroke-width="1.3"><animate attributeName="fill-opacity" values="0;.5;0" dur="2.4s" begin="${i * .6}s" repeatCount="indefinite"/><animate attributeName="fill" values="${col};${col}" dur="1s"/></rect>`; }
  } else if (kind === 'wavelet') {
    g += `<path d="M-32 0 Q-24 -18 -16 0 T0 0 T16 0 T32 0" fill="none" stroke="${col}" stroke-width="1.6" stroke-dasharray="6 4"><animate attributeName="stroke-dashoffset" from="0" to="-40" dur="1.5s" repeatCount="indefinite"/></path><path d="M-32 12 H32" stroke="${col}" stroke-opacity=".35"/>`;
  } else if (kind === 'attn') {
    for (let r = 0; r < 5; r++) for (let c = 0; c <= r; c++) g += `<rect x="${-28 + c * 11}" y="${-28 + r * 11}" width="9" height="9" rx="1.5" fill="${col}" opacity=".2"><animate attributeName="opacity" values=".15;.9;.15" dur="2.5s" begin="${((r + c) * .15).toFixed(2)}s" repeatCount="indefinite"/></rect>`;
  }
  return g + `</g>`;
}

// ───────────────────────── TIMELINE ─────────────────────────
function timeline() {
  const W = 1000, H = 330, y0 = 165;
  const ev = [
    ['2022', 'Albukhary Foundation', 'full scholarship · AIU', C.am],
    ['2023', 'Bootcamp instructor', '50+ undergrads · ML/NLP', C.cy],
    ['2024', 'National CTF', '1st R1 · 4th national final', C.cy],
    ['2025', 'Google AI Hackathon', 'APAC finalist · SaySimple', C.am],
    ['DEC 25', 'STEM outreach', '70+ rural students', C.cy],
    ['FEB 26', 'MaiKedah delivered', 'to Alor Setar City Council', C.cy],
    ['MAR 26', 'Afia Healthcare', 'Junior ML Engineer', C.am],
    ['MAY 26', 'Appen Malaysia', 'industrial training · A+', C.cy],
    ['JUL 26', 'Invited speaker', 'Diplomatic Majlis, KL', C.cy],
    ['NOV 26', 'B.CS Data Science', 'graduated · CGPA 3.37', C.am],
  ];
  const x0 = 88, step = (W - 2 * x0) / (ev.length - 1);
  let b = `<style>${baseCss}@keyframes draw{to{stroke-dashoffset:0}}.ln{stroke-dasharray:900;stroke-dashoffset:900;animation:draw 2.8s cubic-bezier(.3,.7,.2,1) forwards}</style>
<defs><linearGradient id="tl" x1="0" x2="1"><stop offset="0" stop-color="${C.am}"/><stop offset=".5" stop-color="${C.cy}"/><stop offset="1" stop-color="${C.am}"/></linearGradient></defs>
<rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="${C.panel}" stroke="${C.line}"/>
<line x1="${x0}" y1="${y0}" x2="${W - x0}" y2="${y0}" stroke="${C.line}" stroke-width="2"/>
<line class="ln" x1="${x0}" y1="${y0}" x2="${W - x0}" y2="${y0}" stroke="url(#tl)" stroke-width="2.5" pathLength="900"/>
<circle r="4" fill="#fff"><animate attributeName="cx" values="${x0};${W - x0}" dur="6s" begin="2.8s" repeatCount="indefinite"/><animate attributeName="opacity" values="0;1;1;0" keyTimes="0;.05;.95;1" dur="6s" begin="2.8s" repeatCount="indefinite"/><set attributeName="cy" to="${y0}" begin="0s"/></circle>`;
  ev.forEach(([d, a, c, col], i) => {
    const x = f(x0 + i * step), top = i % 2 === 0, dl = (.25 * i + .2).toFixed(2);
    const ty = top ? y0 - 40 : y0 + 52;
    b += `<g class="up" style="animation-delay:${dl}s"><line x1="${x}" y1="${y0}" x2="${x}" y2="${top ? y0 - 26 : y0 + 26}" stroke="${col}" stroke-opacity=".5" stroke-dasharray="2 3"/>
<circle cx="${x}" cy="${y0}" r="9" fill="${C.panel}" stroke="${col}" stroke-width="2"/><circle cx="${x}" cy="${y0}" r="3.5" fill="${col}"/>
<text x="${x}" y="${top ? ty - 34 : ty}" class="m" font-size="11" font-weight="700" fill="${col}" text-anchor="middle" letter-spacing="1">${d}</text>
<text x="${x}" y="${top ? ty - 15 : ty + 19}" font-size="12.5" font-weight="700" fill="${C.tx}" text-anchor="middle">${esc(a)}</text>
<text x="${x}" y="${top ? ty + 1 : ty + 35}" font-size="10.5" fill="${C.mu}" text-anchor="middle">${esc(c)}</text></g>`;
  });
  save('timeline.svg', svg(W, H, b, 'Timeline 2022 to 2026: scholarship, teaching, CTF, Google AI hackathon finalist, Afia Healthcare, Appen, invited speaker, graduation'));
}

// ───────────────────────── STACK ─────────────────────────
function stack() {
  const W = 1000, rows = [
    ['DATA SCIENCE', C.cy, ['Hypothesis testing', 'Patient-level validation', 'Leakage prevention', 'ROC-AUC & sensitivity', 'Feature engineering', 'SQL / PostgreSQL']],
    ['ML & DEEP LEARNING', C.am, ['PyTorch', 'scikit-learn', 'EfficientNet', 'CRNN · BiGRU · CTC', 'Tesseract', 'Whisper STT']],
    ['NLP & DATA QUALITY', C.cy, ['Arabic dialect NLP', 'Multilingual NLP', 'Ground-truth annotation', 'Hallucination checks', 'Claude · Gemini · Llama · Qwen']],
    ['PRODUCTION & MLOPS', C.am, ['Python', 'R', 'FastAPI', 'TypeScript', 'Next.js', 'React', 'Docker', 'ONNX · TFLite INT8', 'AWS SageMaker']],
  ];
  let b = ""; let Y = 26;
  rows.forEach(([lab, col, chips], r) => {
    const y = Y;
    b += `<g class="up" style="animation-delay:${r * .18}s"><circle cx="34" cy="${y + 15}" r="4" fill="${col}"/><text x="48" y="${y + 19.5}" class="m" font-size="11.5" font-weight="700" fill="${col}" letter-spacing="1.4">${esc(lab)}</text>`;
    let x = 230;
    let cy2 = y; chips.forEach(c => { const w = c.length * 7.3 + 24; if (x + w > W - 28) { x = 230; cy2 += 40; } b += `<rect x="${x}" y="${cy2}" width="${w}" height="30" rx="8" fill="#111728" stroke="${col}" stroke-opacity=".28"/><text x="${x + 12}" y="${cy2 + 19.5}" font-size="13" fill="${C.tx}">${esc(c)}</text>`; x += w + 8; });
    b += `</g>`;
    Y = cy2 + 58; if (r < rows.length - 1) b += `<line x1="30" y1="${cy2 + 44}" x2="${W - 30}" y2="${cy2 + 44}" stroke="${C.line}" stroke-dasharray="2 5"/>`;
  });
  const H = Y - 8; b = `<style>${baseCss}</style><rect x="1" y="1" width="${W - 2}" height="${H - 2}" rx="18" fill="${C.panel}" stroke="${C.line}"/>` + b;
  save('stack.svg', svg(W, H, b, 'Skills: data science, machine learning, NLP and production MLOps'));
}

// ───────────────────────── FOOTER ─────────────────────────
function footer() {
  const W = 1000, H = 120;
  let b = `<style>${baseCss}</style><defs><linearGradient id="fw" x1="0" x2="1"><stop offset="0" stop-color="${C.cy}" stop-opacity="0"/><stop offset=".3" stop-color="${C.cy}"/><stop offset=".7" stop-color="${C.am}"/><stop offset="1" stop-color="${C.am}" stop-opacity="0"/></linearGradient></defs>`;
  for (let k = 0; k < 3; k++) {
    let d = 'M0 60'; for (let x = 0; x <= W; x += 20) d += ` L${x} ${f(60 + Math.sin(x / 70 + k) * (14 - k * 4) * Math.sin(x / 330))}`;
    b += `<path d="${d}" fill="none" stroke="url(#fw)" stroke-width="${1.6 - k * .4}" opacity="${.9 - k * .25}"><animateTransform attributeName="transform" type="translate" values="0 0;-140 0;0 0" dur="${10 + k * 4}s" repeatCount="indefinite"/></path>`;
  }
  b += `<text x="500" y="108" text-anchor="middle" class="m" font-size="11.5" fill="${C.dim}">every number on this page comes from a real, measured result · خلاص</text>`;
  save('footer.svg', svg(W, H, b, 'Footer'));
}

// ───────────────────────── RUN ─────────────────────────
hero(); metrics(); timeline(); stack(); footer();
header('h-impact.svg', '01', 'Impact, measured', 'results from production and research work — not estimates');
header('h-work.svg', '02', 'Selected work', 'medical AI · document intelligence · speech · Arabic NLP · data platforms');
header('h-oss.svg', '03', 'Open source & research code', 'things I build in public');
header('h-research.svg', '04', 'Publications', 'peer-reviewed and preprint');
header('h-path.svg', '05', 'The path so far', '2022 → 2026');
header('h-stack.svg', '06', 'Toolbox', 'what I reach for');

const P = [
  { glyph: 'rx', col: C.am, kicker: 'Afia Healthcare · 2026', title: 'Arabic Rx Reader', desc: ['Offline OCR for handwritten Arabic prescriptions.', 'CRNN (ResNet + BiGRU) trained with CTC loss,', 'INT8-quantised for CPU in low-connectivity clinics.'], metric: '97.9% char accuracy · 15 MB', stack: ['PyTorch', 'CRNN', 'CTC', 'ONNX', 'TFLite'], link: '' },
  { glyph: 'eye', col: C.cy, kicker: 'Afia Healthcare · preprint 2026', title: 'Iris → Diabetes', desc: ['Non-invasive blood-glucose screening from iris', 'images: EfficientNet-B3 on raw iris + Daugman polar', 'maps, patient-level splits across 196 subjects.'], metric: '92.86% acc · 0.9464 ROC-AUC', stack: ['PyTorch', 'EfficientNet-B3', 'scikit-learn'], link: 'zenodo.org/records/19321167' },
  { glyph: 'book', col: C.cy, kicker: 'Founder · 2026 – now', title: 'Lenvra Read', desc: ['Bilingual (EN / RTL Arabic) PDFs turned into', 'argument-aligned sections, every point verified', 'against its source page: extract → check → repair.'], metric: '$0.05 per 120-page book', stack: ['Next.js', 'TypeScript', 'LLMs', 'OCR'], link: 'lenvra-read-app.vercel.app' },
  { glyph: 'wave', col: C.am, kicker: 'Lead AI Engineer · 2025 – now', title: 'Mihna AI', desc: ['Whisper transcription + 10-competency rubric', 'scoring for candidate screening, with fallback', 'routing Llama 3.1 → Qwen → Llama 3.3.'], metric: '−68% manual screening time', stack: ['Python', 'Whisper', 'FastAPI', 'LLMs'], link: 'github · NEXUS-Interview-AI' },
  { glyph: 'dialect', col: C.cy, kicker: 'Google AI Hackathon APAC · finalist', title: 'SaySimple', desc: ['Simplifies dense bureaucratic and medical text,', 'and translates across 50+ languages and', '22 regional Arabic dialects.'], metric: '22 Arabic dialects · 50+ languages', stack: ['Gemini', 'TypeScript', 'React'], link: 'github · GeminiSimplify' },
  { glyph: 'chart', col: C.am, kicker: 'Lead Data & Software Eng · FYP', title: 'MaiKedah', desc: ['Smart-tourism analytics for Alor Setar City', 'Council: PostgreSQL/Supabase warehouse, Flutter', 'app and the TourStat executive dashboard.'], metric: 'delivered to a city council', stack: ['PostgreSQL', 'Supabase', 'Flutter', 'Next.js'], link: 'github · tourism-analytics-dashboard' },
  { glyph: 'cube', col: C.cy, kicker: 'Co-founder · 2025 – now', title: 'UltraFolio', desc: ['SaaS that parses PDF résumés into structured', 'entities and turns them into interactive 3D', 'web portfolios.'], metric: '100+ active users', stack: ['PDF parsing', '3D web', 'SaaS'], link: 'ultrafilo.vercel.app' },
  { glyph: 'pin', col: C.am, kicker: 'Code for Sudan Hackathon · 2025', title: 'Your Medicine Guide', desc: ['Low-bandwidth geospatial locator mapping', 'medicine availability and clinical services', 'across crisis zones in Sudan.'], metric: 'built for low connectivity', stack: ['Geospatial', 'Low-bandwidth', 'Civic tech'], link: '' },
];
P.forEach((p, i) => card(`p${i + 1}.svg`, { ...p, i }));
const O = [
  { glyph: 'agent', col: C.cy, kicker: 'Python · Windows', title: 'Glide', desc: ['Open-source AI agent for Windows. Works in', 'four windows at once, and code checks the', 'result before it may say done.'], metric: 'open source', stack: ['Python', 'Agents', 'Computer use'], link: 'github · glide' },
  { glyph: 'wavelet', col: C.am, kicker: 'PyTorch · arXiv:2603.15569', title: 'Mamba-3 MIMO', desc: ['Unofficial pure-PyTorch implementation of the', 'Mamba-3 MIMO state space block.'], metric: 'state space models', stack: ['PyTorch', 'SSM'], link: 'github · Mamba3-MIMO-PyTorch' },
];
O.forEach((p, i) => card(`o${i + 1}.svg`, { ...p, i: i + 3 }));
