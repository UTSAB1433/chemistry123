// ============ Physics drawing tools ============
/**
 * Small SVG instruments the student can play with, one per chapter group.
 * Each returns plain HTML with a control strip; draw() is called again on every
 * input change, so nothing is ever left in an intermediate state.
 */
import { esc } from '../components.js';

const NS = 'http://www.w3.org/2000/svg';
export const TAU = Math.PI * 2;
export const deg = (r) => (r * 180) / Math.PI;
export const rad = (d) => (d * Math.PI) / 180;

const COL = {
  axis: 'rgba(255,255,255,.22)',
  grid: 'rgba(255,255,255,.07)',
  ink: '#e8e6ff',
  ray: '#ffd166',
  ray2: '#7dd3fc',
  bad: '#fb7185',
  good: '#34d399',
  accent: '#a78bfa',
};

const slider = (id, label, min, max, step, val, unitTxt = '') =>
  `<label class="tool-ctl"><span>${label}</span>
     <input type="range" data-tool="${id}" min="${min}" max="${max}" step="${step}" value="${val}">
     <b data-val="${id}">${val}${unitTxt}</b></label>`;

export function mountTool(host) {
  if (!host) return;
  const draw = () => {
    const id = host.dataset.tool;
    const fn = TOOLS[id];
    if (!fn) return;
    const res = fn.render(host) || {};
    const canvas = host.querySelector('[data-canvas]');
    canvas.innerHTML = (res.html || '') + (res.readout || '');
    host.querySelectorAll('input[type=range]').forEach((el) => {
      const out = host.querySelector(`[data-val="${el.dataset.tool}"]`);
      if (out) out.textContent = el.value + (el.dataset.suffix || '');
    });
  };
  host.addEventListener('input', (ev) => {
    if (ev.target.matches('input[type=range]')) draw();
  });
  host.addEventListener('change', (ev) => {
    if (ev.target.matches('select')) draw();
  });
  draw();
}

const get = (host, key, dflt) => {
  const el = host.querySelector(`input[data-tool="${key}"], select[data-tool="${key}"]`);
  if (!el) return dflt;
  const v = Number(el.value);
  return Number.isFinite(v) ? v : dflt;
};

const num = (host, key, dflt) => {
  const el = host.querySelector(`[data-tool="${key}"]`);
  return el ? Number(el.value) : dflt;
};

/* ---------- helpers ---------- */
const arrow = (x1, y1, x2, y2, color, w = 2.2, dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${color}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''} marker-end="url(#ar-${color.replace(/[^a-z0-9]/gi, '')})"/>`;

const defs = () => `<defs>
  ${[COL.ray, COL.ray2, COL.ink, COL.accent, COL.bad, COL.good].map((c) => {
    const id = c.replace(/[^a-z0-9]/gi, '');
    return `<marker id="ar-${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="${c}"/></marker>`;
  }).join('')}
</defs>`;

const svg = (w, h, inner) =>
  `<svg viewBox="0 0 ${w} ${h}" class="tool-svg" role="img">${defs()}
     <rect x="0" y="0" width="${w}" height="${h}" fill="none"/>${inner}</svg>`;

const txt = (x, y, s, color = COL.ink, size = 12, anchor = 'start') =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="${anchor}" font-family="ui-sans-serif,system-ui">${esc(s)}</text>`;

/* ================= 1. Ray optics bench ================= */
/**
 * The rays are not sketched by eye: the image point is computed first, then every
 * ray is drawn through that point. A concave mirror with the object inside the
 * focus therefore shows a virtual image behind the mirror with the reflected rays
 * diverging and their backward extensions meeting at the image — which is exactly
 * what the board expects drawn.
 */
function rayBench(host) {
  const kind = num(host, 'kind', 0);   // 0 concave mirror, 1 convex mirror, 2 convex lens, 3 concave lens
  const f = num(host, 'f', 60);
  const p = num(host, 'u', 90);
  const W = 640, H = 320, cx = 340, axis = 176;
  const S = Math.min(2.4, 230 / Math.max(p, f) / 1.4);
  const isMirror = kind < 2;
  const convex = kind === 3 ? false : kind === 2 ? true : kind === 1 ? false : true; // "converging?" for lens/mirror
  const converging = kind === 0 || kind === 2;

  let v;
  if (isMirror) {
    const fSigned = converging ? f : -f;
    v = 1 / (1 / fSigned - 1 / p);        // + real (same side as object), − virtual
  } else {
    v = 1 / (1 / (converging ? f : -f) - 1 / p); // + real (far side), − virtual
  }
  const k = -v / p;                        // height ratio: negative ⇒ inverted
  const h = 54;
  const px = isMirror ? cx - p * S : cx - p * S;
  const P = { x: px, y: axis - h };
  const ix = isMirror ? cx - v * S : cx + v * S;   // real image sits on the object side for a mirror
  const Q = { x: ix, y: axis - k * h };

  const line = (a, b, color, w = 2, dash = '') =>
    `<line x1="${a.x.toFixed(1)}" y1="${a.y.toFixed(1)}" x2="${b.x.toFixed(1)}" y2="${b.y.toFixed(1)}" stroke="${color}" stroke-width="${w}" ${dash ? `stroke-dasharray="${dash}"` : ''}/>`;
  const extend = (from, through, dist) => {
    const dx = through.x - from.x, dy = through.y - from.y;
    const L = Math.hypot(dx, dy) || 1;
    return { x: through.x + (dx / L) * dist, y: through.y + (dy / L) * dist };
  };
  const back = (from, through, dist) => {
    const dx = from.x - through.x, dy = from.y - through.y;
    const L = Math.hypot(dx, dy) || 1;
    return { x: from.x + (dx / L) * dist, y: from.y + (dy / L) * dist };
  };

  let g = '';
  g += `<line x1="12" y1="${axis}" x2="${W - 12}" y2="${axis}" stroke="${COL.axis}" stroke-width="1.1" stroke-dasharray="4 5"/>`;

  // the element
  if (isMirror) {
    const sgnm = converging ? 1 : -1;   // which way the mirror cups
    g += `<path d="M ${cx} ${axis - 92} Q ${cx + sgnm * 30} ${axis} ${cx} ${axis + 92}" fill="none" stroke="${COL.ink}" stroke-width="3"/>`;
    g += txt(cx - 6, axis - 100, converging ? 'concave mirror' : 'convex mirror', COL.ink, 11, 'middle');
  } else {
    g += `<path d="M ${cx} ${axis - 92} Q ${cx + 18} ${axis} ${cx} ${axis + 92} Q ${cx - 18} ${axis} ${cx} ${axis - 92} z" fill="rgba(125,211,252,.10)" stroke="${COL.ink}" stroke-width="2.4"/>`;
    g += txt(cx, axis - 100, converging ? 'convex lens' : 'concave lens', COL.ink, 11, 'middle');
  }
  g += `<circle cx="${cx}" cy="${axis}" r="3" fill="${COL.accent}"/>`;

  // focal point(s) on the side light actually travels
  const fL = isMirror ? cx - f * S : cx - f * S;
  const fR = isMirror ? cx - f * S : cx + f * S;
  for (const [fx, nm] of isMirror ? [[fL, 'F']] : [[fL, "F'"], [fR, 'F']]) {
    if (fx > 16 && fx < W - 16) {
      g += `<circle cx="${fx}" cy="${axis}" r="3" fill="${COL.ray2}"/>`;
      g += txt(fx, axis + 18, nm, COL.ray2, 11, 'middle');
    }
  }

  // object
  g += arrow(P.x, axis, P.x, P.y, COL.good, 2.6);
  g += txt(P.x - 6, P.y - 6, 'O', COL.good, 12, 'end');

  const mirrorPt1 = { x: cx, y: P.y };
  if (isMirror) {
    // ray 1: parallel to the axis, reflected through F
    g += line(P, mirrorPt1, COL.ray);
    if (converging) {
      const end = extend(mirrorPt1, Q, Math.min(300, Math.hypot(Q.x - cx, Q.y - P.y) + 60));
      g += line(mirrorPt1, end, COL.ray);
    } else {
      // convex mirror: the reflected ray diverges, away from F
      const F = { x: fL, y: axis };
      const dir = { x: mirrorPt1.x - F.x, y: mirrorPt1.y - F.y };
      const L = Math.hypot(dir.x, dir.y) || 1;
      g += line(mirrorPt1, { x: mirrorPt1.x + (dir.x / L) * 300, y: mirrorPt1.y + (dir.y / L) * 300 }, COL.ray);
      g += line(mirrorPt1, Q, COL.ray, 1.2, '5 5');
    }
    // ray 2: to the pole, reflected at an equal angle
    const pole = { x: cx, y: axis };
    g += line(P, pole, COL.ray2);
    const slope = (pole.y - P.y) / (pole.x - P.x);
    const rx = cx - 250;
    g += line(pole, { x: rx, y: axis + slope * (pole.x - rx) }, COL.ray2);
    if (v < 0) g += line(pole, Q, COL.ray2, 1.2, '5 5');
  } else {
    // lens: ray 1 parallel to the axis, then through the far focus
    g += line(P, mirrorPt1, COL.ray);
    if (converging) {
      const farF = { x: cx + f * S, y: axis };
      const aim = extend(mirrorPt1, farF, 260);
      const stop = v > 0 ? Q : aim;
      g += line(mirrorPt1, stop, COL.ray);
      if (v > 0) g += line(stop, extend(mirrorPt1, farF, 320), COL.ray);
    } else {
      const nearF = { x: cx - f * S, y: axis };
      const aim = extend(mirrorPt1, nearF, 280);
      g += line(mirrorPt1, aim, COL.ray);
      g += line(mirrorPt1, Q, COL.ray, 1.2, '5 5');
    }
    // ray 2: straight through the optic centre
    const C = { x: cx, y: axis };
    g += line(P, C, COL.ray2);
    const end = extend(P, C, 300);
    g += line(C, end, COL.ray2);
    if (v < 0) g += line(C, Q, COL.ray2, 1.2, '5 5');
  }

  // image
  const readable = isFinite(v) && Math.abs(ix - cx) < 260 && Math.abs(Q.y - axis) < 210;
  if (readable) {
    g += arrow(Q.x, axis, Q.x, Q.y, COL.bad, 2.4, '6 4');
    g += txt(Q.x + 7, Q.y + (Q.y < axis ? -6 : 14), 'I', COL.bad, 12);
  }

  const real = isMirror ? v > 0 : v > 0;
  const away = isMirror ? (v > 0 ? 'in front of the mirror' : 'behind the mirror') : (v > 0 ? 'on the far side' : 'on the object side');
  const verdict = !isFinite(v)
    ? 'The object is at the focus, so the rays emerge parallel and the image is at infinity.'
    : `v = ${Math.abs(v).toFixed(1)} cm ${away} (${real ? 'real' : 'virtual'}), m = ${Math.abs(k).toFixed(2)}
       — ${k < 0 ? 'inverted' : 'erect'}, ${Math.abs(k) > 1.02 ? 'magnified' : Math.abs(k) < 0.98 ? 'diminished' : 'the same size'}.`;

  return {
    html: svg(W, H, g),
    readout: `<div class="tool-read"><b>Result</b> ${isMirror ? 'mirror formula 1/v + 1/u = 1/f' : 'lens formula 1/v − 1/u = 1/f'}
      with |u| = ${p} cm and f = ${converging ? '+' : '−'}${f} cm ${isMirror ? '(concave is f negative, u always negative)' : '(convex is f positive)'} gives ${esc(verdict)}
      <div style="margin-top:6px">Solid lines are real light; dashed lines are where the eye <i>thinks</i> the light came from. That is the whole difference between a real and a virtual image.</div></div>`,
  };
}

/* ================= 2. Prism / dispersion ================= */
function prismTool(host) {
  const A = num(host, 'A', 60);
  const n = num(host, 'n', 1.5);
  const W = 640, H = 320;
  const apex = { x: 320, y: 46 };
  const halfA = rad(A) / 2;
  const side = 210;
  const L = { x: apex.x - Math.sin(halfA) * side, y: apex.y + Math.cos(halfA) * side };
  const Rr = { x: apex.x + Math.sin(halfA) * side, y: apex.y + Math.cos(halfA) * side };

  // minimum deviation
  const delta = 2 * Math.asin(n * Math.sin(halfA)) - rad(A);
  const i = (rad(A) + delta) / 2;

  let g = '';
  g += `<polygon points="${apex.x},${apex.y} ${L.x},${L.y} ${Rr.x},${Rr.y}" fill="rgba(167,139,250,.10)" stroke="${COL.ink}" stroke-width="2.4"/>`;
  // incident ray entering the left face at min deviation
  const inAng = Math.asin(Math.sin(i) / n) ;
  const mid = { x: (apex.x + L.x) / 2, y: (apex.y + L.y) / 2 };
  const nrm = Math.atan2(mid.y - apex.y, mid.x - apex.x); // inward normal direction roughly
  const startX = mid.x - 170 * Math.cos(nrm + Math.PI / 2 + 0.0);
  g += `<line x1="${mid.x - 150}" y1="${mid.y - 150 * Math.tan(i)}" x2="${mid.x}" y2="${mid.y}" stroke="${COL.ray}" stroke-width="2.2"/>`;
  g += txt(mid.x - 152, mid.y - 150 * Math.tan(i) - 6, 'incident', COL.ray, 11, 'end');
  g += `<line x1="${mid.x}" y1="${mid.y}" x2="${(mid.x + Rr.x) / 2}" y2="${(mid.y + Rr.y) / 2}" stroke="${COL.ray}" stroke-width="2" stroke-dasharray="4 4"/>`;
  const mid2 = { x: (apex.x + Rr.x) / 2, y: (apex.y + Rr.y) / 2 };
  // dispersed fan: violet up, red down
  ['#a78bfa', '#38bdf8', '#34d399', '#fbbf24', '#fb7185'].forEach((c, k) => {
    const off = (k - 2) * 0.045;
    g += `<line x1="${mid2.x}" y1="${mid2.y}" x2="${mid2.x + 190}" y2="${mid2.y + Math.tan(delta + off) * 190}" stroke="${c}" stroke-width="2"/>`;
  });
  g += txt(mid2.x + 196, mid2.y + Math.tan(delta) * 190 + 4, 'spectrum', COL.ink, 11);
  g += `<path d="M ${mid2.x + 150} ${mid2.y + Math.tan(delta) * 150 - 26}" A 40 40 0 0 1 ${mid2.x + 150} ${mid2.y + Math.tan(delta) * 150 + 26}" fill="none" stroke="${COL.ray2}" stroke-width="1.4"/>`;
  g += txt(mid2.x + 100, mid2.y + Math.tan(delta) * 100 + 34, `δ = ${deg(delta).toFixed(1)}°`, COL.ray2, 12);

  return {
    html: svg(W, H, g),
    readout: `<div class="tool-read"><b>At minimum deviation</b> δ<sub>m</sub> = 2·asin(n sin(A/2)) − A = ${deg(delta).toFixed(1)}°, so i = e = ${deg(i).toFixed(1)}°. A larger n bends every colour more, and violet most of all.</div>`,
  };
}

/* ================= 3. TIR / critical angle ================= */
function tirTool(host) {
  const n1 = num(host, 'n1', 1.5);
  const iDeg = num(host, 'i', 40);
  const W = 620, H = 300, y0 = 150;
  const C = deg(Math.asin(1 / n1));
  const i = rad(iDeg);
  const tir = iDeg > C;
  const r = Math.asin(Math.min(1, n1 * Math.sin(i)));

  let g = '';
  g += `<rect x="0" y="${y0}" width="${W}" height="${H - y0}" fill="rgba(56,189,248,.10)"/>`;
  g += `<line x1="0" y1="${y0}" x2="${W}" y2="${y0}" stroke="${COL.ink}" stroke-width="2"/>`;
  g += txt(10, y0 - 8, `n₁ = ${n1} (denser)`, COL.ray2, 11);
  g += txt(10, y0 + 16, 'air  n₂ = 1', COL.ink, 11);
  // normal
  g += `<line x1="${W / 2}" y1="${y0 - 110}" x2="${W / 2}" y2="${y0 + 110}" stroke="${COL.axis}" stroke-width="1.2" stroke-dasharray="4 4"/>`;
  // incident from inside
  const L = 150;
  const ixx = W / 2 + Math.sin(i) * L;
  const iyy = y0 + Math.cos(i) * L * -1 + L; // coming up from below-left
  g += `<line x1="${W / 2 - Math.sin(i) * L}" y1="${y0 + Math.cos(i) * L}" x2="${W / 2}" y2="${y0}" stroke="${COL.ray}" stroke-width="2.2"/>`;
  g += txt(W / 2 - Math.sin(i) * L - 4, y0 + Math.cos(i) * L + 14, 'incident', COL.ray, 11, 'end');
  if (!tir) {
    g += `<line x1="${W / 2}" y1="${y0}" x2="${W / 2 + Math.sin(r) * L}" y2="${y0 - Math.cos(r) * L}" stroke="${COL.good}" stroke-width="2.2"/>`;
    g += txt(W / 2 + Math.sin(r) * L + 4, y0 - Math.cos(r) * L, 'refracted', COL.good, 11);
  }
  // reflected
  g += `<line x1="${W / 2}" y1="${y0}" x2="${W / 2 + Math.sin(i) * L}" y2="${y0 + Math.cos(i) * L}" stroke="${tir ? COL.bad : COL.ray2}" stroke-width="${tir ? 2.8 : 1.6}" stroke-dasharray="${tir ? '' : '5 4'}"/>`;
  g += txt(W / 2 + Math.sin(i) * L + 4, y0 + Math.cos(i) * L + 14, tir ? 'total internal reflection' : 'reflected (weak)', tir ? COL.bad : COL.ray2, 11);

  return {
    html: svg(W, H, g),
    readout: `<div class="tool-read"><b>Critical angle</b> C = asin(1/n₁) = ${C.toFixed(1)}°. Your angle of incidence is ${iDeg}° — ${tir ? '<b style="color:#fb7185">above C, so the ray is totally internally reflected</b>' : 'below C, so some light escapes'}.${tir ? '' : ` The refracted ray leaves at ${deg(r).toFixed(1)}°.`}</div>`,
  };
}

/* ================= 4. p–n junction ================= */
function pnTool(host) {
  const bias = num(host, 'bias', 0); // 0 none, 1 forward, 2 reverse
  const W = 640, H = 300;
  const cx = 320, y0 = 80, hgt = 130;
  let g = '';
  // p region left, n region right
  g += `<rect x="${cx - 210}" y="${y0}" width="210" height="${hgt}" fill="rgba(251,113,133,.12)"/>`;
  g += `<rect x="${cx}" y="${y0}" width="210" height="${hgt}" fill="rgba(56,189,248,.12)"/>`;
  g += txt(cx - 200, y0 + 18, 'p-type  (holes  ⊕)', '#fb7185', 12);
  g += txt(cx + 15, y0 + 18, 'n-type  (electrons  ⊖)', '#38bdf8', 12);
  // depletion layer width changes with bias
  const w = bias === 1 ? 26 : bias === 2 ? 62 : 44;
  g += `<rect x="${cx - w / 2}" y="${y0}" width="${w}" height="${hgt}" fill="rgba(255,255,255,.07)" stroke="${COL.axis}"/>`;
  g += txt(cx, y0 + hgt + 18, 'depletion layer', COL.ink, 11, 'middle');
  // fixed ions
  for (let k = 0; k < 4; k += 1) {
    const yy = y0 + 26 + k * 26;
    g += txt(cx - w / 2 + 8, yy, '⊖', '#fb7185', 13);
    g += txt(cx + w / 2 - 14, yy, '⊕', '#38bdf8', 13);
  }
  // battery
  const bx = cx - 90, by = y0 + hgt + 60;
  g += `<line x1="${cx - 210}" y1="${y0 + hgt}" x2="${cx - 210}" y2="${by}" stroke="${COL.ink}" stroke-width="1.6"/>`;
  g += `<line x1="${cx - 210}" y1="${by}" x2="${bx + 18}" y2="${by}" stroke="${COL.ink}" stroke-width="1.6"/>`;
  g += `<line x1="${bx + 18}" y1="${by - 14}" x2="${bx + 18}" y2="${by + 14}" stroke="${COL.ink}" stroke-width="2.6"/>`;
  g += `<line x1="${bx + 30}" y1="${by - 8}" x2="${bx + 30}" y2="${by + 8}" stroke="${COL.ink}" stroke-width="2.6"/>`;
  g += `<line x1="${bx + 30}" y1="${by}" x2="${bx + 130}" y2="${by}" stroke="${COL.ink}" stroke-width="1.6"/>`;
  g += `<line x1="${bx + 130}" y1="${by}" x2="${bx + 130}" y2="${y0 + hgt}" stroke="${COL.ink}" stroke-width="1.6"/>`;
  g += `<line x1="${cx + 210}" y1="${y0 + hgt}" x2="${bx + 130}" y2="${y0 + hgt}" stroke="${COL.ink}" stroke-width="1.6"/>`;
  // current arrow in the circuit
  if (bias) {
    const dir = bias === 1 ? 1 : -1;
    g += `<path d="M ${bx + 74} ${by - 10} l ${dir * 26} 10 l ${-dir * 26} 10" fill="none" stroke="${bias === 1 ? COL.good : COL.bad}" stroke-width="2"/>`;
  }
  g += txt(cx - 60, by + 30, bias === 1 ? 'FORWARD BIAS — barrier lowered, current flows' : bias === 2 ? 'REVERSE BIAS — barrier raised, only leakage current' : 'NO BIAS — equilibrium at the barrier', bias === 1 ? COL.good : bias === 2 ? COL.bad : COL.ink, 11);
  // barrier height bar
  const bh = bias === 1 ? 28 : bias === 2 ? 74 : 50;
  g += `<rect x="${cx + 232}" y="${y0 + hgt - bh}" width="26" height="${bh}" fill="rgba(167,139,250,.55)"/>`;
  g += txt(cx + 236, y0 + hgt - bh - 8, `${(bh / 10).toFixed(1)} V`, COL.accent, 11);

  return {
    html: svg(W, H, g),
    readout: `<div class="tool-read"><b>Barrier</b> ${bias === 1 ? 'Forward bias supplies holes to the p-side and electrons to the n-side, so the depletion layer narrows, the barrier falls and the diode conducts at about 0.7 V for silicon.' : bias === 2 ? 'Reverse bias pulls majority carriers away, widening the depletion layer and raising the barrier. Only a tiny leakage current flows until breakdown.' : 'At equilibrium diffusion and drift balance, so the net current is zero across a barrier of about 0.7 V (Si) or 0.3 V (Ge).'}</div>`,
  };
}

/* ================= 5. YDSE ================= */
function ydseTool(host) {
  const lam = num(host, 'lam', 500);
  const d = num(host, 'd', 0.5);   // mm
  const D = num(host, 'D', 1.5);   // m
  const beta = (lam * 1e-9 * D) / (d * 1e-3) * 1000; // mm
  const W = 660, H = 300;
  const S = 188;  // px per mm on screen
  const scr = 520;
  let g = '';
  g += `<rect x="${scr}" y="20" width="18" height="${H - 40}" fill="rgba(255,255,255,.06)"/>`;
  const cx = 260;
  const sep = 34;
  g += `<line x1="60" y1="${cx}" x2="${scr}" y2="${cx}" stroke="${COL.axis}" stroke-width="1" stroke-dasharray="4 6"/>`;
  // fringes
  for (let k = -9; k <= 9; k += 1) {
    const yy = cx + k * beta * S;
    if (yy < 26 || yy > H - 26) continue;
    const I = k === 0 ? 1 : 0.55 * Math.pow(Math.cos(Math.PI * k / 1), 2);
    g += `<rect x="${scr + 2}" y="${yy - 5}" width="14" height="10" fill="rgba(255,209,102,${0.25 + 0.75 * Math.abs(Math.cos(k * Math.PI * 0.5))})"/>`;
  }
  // slits
  g += `<rect x="${cx - 4}" y="${cx - sep / 2 - 16}" width="8" height="10" fill="${COL.ink}"/>`;
  g += `<rect x="${cx - 4}" y="${cx + sep / 2 + 6}" width="8" height="10" fill="${COL.ink}"/>`;
  // rays to the centre and first max
  g += `<line x1="${cx}" y1="${cx - sep / 2 - 11}" x2="${scr}" y2="${cx}" stroke="${COL.ray}" stroke-width="1.3"/>`;
  g += `<line x1="${cx}" y1="${cx + sep / 2 + 11}" x2="${scr}" y2="${cx}" stroke="${COL.ray2}" stroke-width="1.3"/>`;
  const y1 = cx - beta * S;
  g += `<line x1="${cx}" y1="${cx - sep / 2 - 11}" x2="${scr}" y2="${y1}" stroke="${COL.ray}" stroke-width="1.1" stroke-dasharray="3 4"/>`;
  g += `<line x1="${cx}" y1="${cx + sep / 2 + 11}" x2="${scr}" y2="${y1}" stroke="${COL.ray2}" stroke-width="1.1" stroke-dasharray="3 4"/>`;
  // fringe width bracket
  if (Math.abs(y1 - cx) < 200) {
    g += `<line x1="${scr + 40}" y1="${cx}" x2="${scr + 40}" y2="${y1}" stroke="${COL.accent}" stroke-width="1.6"/>`;
    g += txt(scr + 46, (cx + y1) / 2, `β = ${beta.toFixed(2)} mm`, COL.accent, 12);
  }
  g += txt(24, cx - 8, `d = ${d} mm`, COL.ink, 11);
  g += txt(24, cx + 16, `D = ${D} m`, COL.ink, 11);
  g += txt(24, 40, `λ = ${lam} nm`, COL.ray, 11);

  return {
    html: svg(W, H, g),
    readout: `<div class="tool-read"><b>Fringe width</b> β = λD/d = ${beta.toFixed(2)} mm. The central fringe is white with white light (zero path difference for every colour); away from the centre each colour lands in a different place, which is why the fringes are coloured.</div>`,
  };
}

/* ================= 6. LCR phasor ================= */
function lcrTool(host) {
  const R = num(host, 'R', 40);
  const XL = num(host, 'XL', 70);
  const XC = num(host, 'XC', 30);
  const Z = Math.sqrt(R * R + (XL - XC) ** 2);
  const phi = deg(Math.atan2(XL - XC, R));
  const W = 620, H = 300, ox = 140, oy = 150;
  const S = 2.2;
  let g = '';
  g += `<line x1="${ox - 40}" y1="${oy}" x2="${W - 30}" y2="${oy}" stroke="${COL.axis}"/>`;
  g += `<line x1="${ox}" y1="${oy + 100}" x2="${ox}" y2="${oy - 100}" stroke="${COL.axis}"/>`;
  // R along x
  g += arrow(ox, oy, ox + R * S, oy, COL.good);
  g += txt(ox + R * S + 6, oy - 6, `R = ${R}Ω`, COL.good, 11);
  // reactance vertically from the tip
  const dx = ox + R * S;
  const dy = oy - (XL - XC) * S;
  g += arrow(dx, oy, dx, dy, COL.ray);
  g += txt(dx + 6, dy + (XL - XC >= 0 ? -6 : 14), `X_L − X_C = ${XL - XC}Ω`, COL.ray, 11);
  // resultant
  g += arrow(ox, oy, dx, dy, COL.accent, 2.8);
  g += txt((ox + dx) / 2 - 20, (oy + dy) / 2 - 10, `Z = ${Z.toFixed(1)}Ω`, COL.accent, 12);
  // angle arc
  g += `<path d="M ${ox + 60} ${oy} A 60 60 0 ${Math.abs(phi) > 180 ? 1 : 0} ${phi > 0 ? 0 : 1} ${ox + 60 * Math.cos(rad(phi))} ${oy - 60 * Math.sin(rad(phi))}" fill="none" stroke="${COL.ray2}" stroke-width="1.6"/>`;
  g += txt(ox + 66, oy + 16, `φ = ${phi.toFixed(1)}°`, COL.ray2, 12);
  const nature = Math.abs(XL - XC) < 1 ? 'in resonance — purely resistive, current and voltage in phase'
    : XL > XC ? 'inductive — current lags the voltage' : 'capacitive — current leads the voltage';

  return {
    html: svg(W, H, g),
    readout: `<div class="tool-read"><b>Phasor</b> Z = √(R² + (X_L − X_C)²) = ${Z.toFixed(1)} Ω, φ = tan⁻¹((X_L − X_C)/R) = ${phi.toFixed(1)}°. The circuit is <b>${nature}</b>.${Math.abs(XL - XC) < 1 ? ' At resonance Z is minimum, so the current is maximum.' : ''}</div>`,
  };
}

/* ================= 7. EM wave ================= */
function emTool(host) {
  const W = 640, H = 300;
  const N = 64, x0 = 60, x1 = W - 40;
  let e = '', b = '';
  for (let k = 0; k <= N; k += 1) {
    const x = x0 + ((x1 - x0) * k) / N;
    const ph = (k / N) * Math.PI * 6;
    const ey = 150 - Math.sin(ph) * 74;
    const by = 150 + Math.sin(ph) * 74;
    e += `${k === 0 ? 'M' : 'L'} ${x} ${ey} `;
    b += `${k === 0 ? 'M' : 'L'} ${x} ${by} `;
  }
  let g = '';
  g += `<line x1="${x0}" y1="150" x2="${x1 + 10}" y2="150" stroke="${COL.axis}" stroke-dasharray="4 5"/>`;
  g += `<path d="${e}" fill="none" stroke="${COL.ray}" stroke-width="2.4"/>`;
  g += `<path d="${b}" fill="none" stroke="${COL.ray2}" stroke-width="2.4"/>`;
  // one E vector and one B vector
  g += arrow(300, 150, 300, 150 - Math.sin(((300 - x0) / (x1 - x0)) * Math.PI * 6) * 74, COL.ray, 2.6);
  g += arrow(300, 150, 300, 150 + Math.sin(((300 - x0) / (x1 - x0)) * Math.PI * 6) * 74, COL.ray2, 2.6);
  g += txt(300, 46, 'E (electric field)', COL.ray, 12, 'middle');
  g += txt(300, 268, 'B (magnetic field, in phase with E)', COL.ray2, 12, 'middle');
  g += arrow(x1 + 10, 150, x1 + 46, 150, COL.ink, 2);
  g += txt(x1 + 4, 138, 'c', COL.ink, 12, 'end');

  return {
    html: svg(W, H, g),
    readout: `<div class="tool-read"><b>Structure</b> E and B are perpendicular to each other and to the direction of travel, and they are in phase. |E|/|B| = c and S = E₀B₀/2μ₀ is the intensity. The wave is transverse, which is exactly why light can be polarised.</div>`,
  };
}

/* ================= 8. Field lines ================= */
function fieldTool(host) {
  const mode = num(host, 'mode', 0); // 0 single +, 1 single −, 2 dipole, 3 uniform
  const W = 620, H = 300;
  let g = '';
  if (mode === 3) {
    for (let y = 40; y < H - 20; y += 34) g += arrow(50, y, W - 50, y, COL.ray2, 1.8);
    g += txt(W / 2, H - 8, 'uniform field — equally spaced parallel lines', COL.ink, 11, 'middle');
  } else if (mode === 2) {
    const A = { x: 220, y: 150 }, Bq = { x: 400, y: 150 };
    for (let k = 0; k < 14; k += 1) {
      const t = (k / 14) * TAU;
      const cx1 = A.x + 26 * Math.cos(t), cy1 = A.y + 18 * Math.sin(t);
      const cx2 = Bq.x - 26 * Math.cos(t), cy2 = Bq.y - 18 * Math.sin(t);
      g += `<path d="M ${A.x} ${A.y} Q ${(A.x + Bq.x) / 2 + 40 * Math.cos(t + 1.6)} ${A.y + 130 * Math.sin(t)} ${Bq.x} ${Bq.y}" fill="none" stroke="${k % 2 ? COL.ray : COL.accent}" stroke-width="1.5" opacity=".85"/>`;
    }
    g += `<circle cx="${A.x}" cy="${A.y}" r="20" fill="${COL.bad}"/>${txt(A.x, A.y + 5, '+', '#fff', 20, 'middle')}`;
    g += `<circle cx="${Bq.x}" cy="${Bq.y}" r="20" fill="${COL.ray2}"/>${txt(Bq.x, Bq.y + 5, '−', '#fff', 20, 'middle')}`;
    g += txt(W / 2, H - 8, 'field lines run from + to −, never cross, and crowd where the field is strong', COL.ink, 11, 'middle');
  } else {
    const sgn = mode === 0 ? 1 : -1;
    const c = { x: W / 2, y: 150 };
    for (let k = 0; k < 12; k += 1) {
      const t = (k / 12) * TAU;
      const x2 = c.x + Math.cos(t) * 210, y2 = c.y + Math.sin(t) * 130;
      const midx = c.x + Math.cos(t) * 20, midy = c.y + Math.sin(t) * 20;
      g += sgn > 0
        ? arrow(midx, midy, x2, y2, COL.ray, 1.6)
        : arrow(x2, y2, midx, midy, COL.ray, 1.6);
    }
    g += `<circle cx="${c.x}" cy="${c.y}" r="20" fill="${sgn > 0 ? COL.bad : COL.ray2}"/>${txt(c.x, c.y + 5, sgn > 0 ? '+' : '−', '#fff', 20, 'middle')}`;
    g += txt(c.x, H - 8, sgn > 0 ? 'radially outward — field lines never meet' : 'radially inward', COL.ink, 11, 'middle');
  }
  return { html: svg(W, H, g), readout: '<div class="tool-read"><b>Reading field lines</b> Density tells you strength, the tangent gives direction, and no two lines ever cross — crossing would mean two directions of field at one point.</div>' };
}

export const TOOLS = {
  'ray-bench': { title: 'Ray-bench: mirrors and lenses', controls: () => '' , render: rayBench },
  prism: { title: 'Prism and dispersion', render: prismTool },
  tir: { title: 'Total internal reflection', render: tirTool },
  pn: { title: 'p–n junction under bias', render: pnTool },
  ydse: { title: 'Double slit', render: ydseTool },
  lcr: { title: 'LCR phasor', render: lcrTool },
  em: { title: 'Electromagnetic wave', render: emTool },
  field: { title: 'Electric field lines', render: fieldTool },
};

/* ================= control strips ================= */
const CONTROLS = {
  'ray-bench': () => `
    <label class="tool-ctl"><span>Element</span>
      <select data-tool="kind">
        <option value="0">concave mirror</option><option value="1">convex mirror</option>
        <option value="2">convex lens</option><option value="3">concave lens</option>
      </select></label>
    ${slider('f', 'focal length (cm)', 15, 120, 5, 60)}
    ${slider('u', 'object distance (cm)', 20, 240, 5, 90)}`,
  prism: () => `${slider('A', 'prism angle A (°)', 30, 75, 1, 60)}${slider('n', 'refractive index', 1.3, 1.9, 0.02, 1.5)}`,
  tir: () => `${slider('n1', 'refractive index n₁', 1.1, 2, 0.02, 1.5)}${slider('i', 'angle of incidence (°)', 0, 89, 1, 40)}`,
  pn: () => `<label class="tool-ctl"><span>Bias</span>
      <select data-tool="bias"><option value="0">no bias</option><option value="1">forward</option><option value="2">reverse</option></select></label>`,
  ydse: () => `${slider('lam', 'wavelength (nm)', 400, 700, 5, 500)}${slider('d', 'slit separation (mm)', 0.1, 1.5, 0.05, 0.5)}${slider('D', 'screen distance (m)', 0.5, 3, 0.1, 1.5)}`,
  lcr: () => `${slider('R', 'R (Ω)', 10, 100, 5, 40)}${slider('XL', 'X_L (Ω)', 0, 120, 5, 70)}${slider('XC', 'X_C (Ω)', 0, 120, 5, 30)}`,
  em: () => '',
  field: () => `<label class="tool-ctl"><span>Configuration</span>
      <select data-tool="mode"><option value="0">positive charge</option><option value="1">negative charge</option>
      <option value="2">dipole (+ −)</option><option value="3">uniform field</option></select></label>`,
};

/** full mountable block for a tool id */
export function toolBlock(id) {
  const t = TOOLS[id];
  if (!t) return '';
  return `<div class="tool" data-tool="${id}">
    <div class="tool-head"><b>${esc(t.title)}</b><span>drag the sliders — every reading updates</span></div>
    <div class="tool-ctls">${(CONTROLS[id] || (() => ''))()}</div>
    <div data-canvas></div>
  </div>`;
}

/** ids for a chapter: which tools belong to which unit */
export const UNIT_TOOLS = {
  'p-electrostatics': ['field'],
  'p-moving': ['field'],
  'p-optics': ['ray-bench', 'prism', 'tir'],
  'p-waveoptics': ['ydse'],
  'p-ac': ['lcr'],
  'p-emwaves': ['em'],
  'p-semiconductors': ['pn'],
};
