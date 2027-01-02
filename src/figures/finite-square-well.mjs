// a = 1 인 네모 우물. 위: 준위 E_j 와 그 높이에 그린 묶인 상태. 아래: z = ka 의 그래프로 찾기 (진술의 (4)). 준위는 z tan z = √(Z²−z²), −z cot z = √(Z²−z²) 를 이분법으로 푼다.
import { view, line, path, dot, math, text, clip, claim, near } from '../lib/fig.mjs';
const H = Math.PI / 2; const num = (x, d = 3) => x.toFixed(d).replace('-', '−');
const levels = (V) => { const Z = Math.sqrt(2 * V); const r = []; for (let j = 1; (j - 1) * H < Z; j++) { let a = (j - 1) * H; let b = Math.min(j * H, Z); for (let i = 0; i < 60; i++) { const z = (a + b) / 2; const f = (j % 2 ? z * Math.tan(z) : -z / Math.tan(z)) - Math.sqrt(Math.max(0, Z * Z - z * z)); if (f > 0) b = z; else a = z; } const z = (a + b) / 2; r.push({ j, z, E: (z * z) / 2 - V }); } return r; };
// 정규화한 묶인 상태
const state = ({ j, z, E }) => { const q = Math.sqrt(-2 * E); const odd = j % 2 === 0; const e = odd ? Math.sin(z) : Math.cos(z); const n = Math.sqrt(1 + ((odd ? -1 : 1) * Math.sin(2 * z)) / (2 * z) + (e * e) / q); return (x) => { const y = Math.abs(x); const s = odd && x < 0 ? -1 : 1; return (s * (y < 1 ? (odd ? Math.sin(z * y) : Math.cos(z * y)) : e * Math.exp(-q * (y - 1)))) / n; }; };
const DIG = '₀₁₂₃₄₅₆';
export default {
  height: 446,
  controls: [{ name: 'V', label: '우물의 깊이 V₀', min: 0.1, max: 16, step: 0.1, value: 8 }],
  check() {
    // 다른 길: 바깥의 감쇠하는 해에서 출발해 우물을 룽게–쿠타로 지나며 마디를 센다. 에너지 E 아래의 준위의 수 = 오른쪽까지의 0 의 개수.
    const count = (E, V) => { const q = Math.sqrt(-2 * E); let y = 1; let p = q; let c = 0; const N = 400; const h = 2 / N; const k = -2 * (E + V); for (let i = 0; i < N; i++) { const a1 = p; const b1 = k * y; const a2 = p + (h / 2) * b1; const b2 = k * (y + (h / 2) * a1); const a3 = p + (h / 2) * b2; const b3 = k * (y + (h / 2) * a2); const a4 = p + h * b3; const b4 = k * (y + h * a3); const y2 = y + (h / 6) * (a1 + 2 * a2 + 2 * a3 + a4); p += (h / 6) * (b1 + 2 * b2 + 2 * b3 + b4); if (y2 * y < 0) c++; y = y2; } return c + (y * (p + q * y) < 0 && y !== 0 ? 1 : 0); };
    for (const V of [0.1, 1, 1.2, 1.3, 3, 4.9, 5, 8, 11.1, 11.2, 16]) { const L = levels(V); claim(L.length === Math.ceil((2 * Math.sqrt(2 * V)) / Math.PI) && count(-1e-9, V) === L.length, `준위의 수 (V₀ = ${V})`); L.forEach(({ j, E }) => { claim(count(E - 1e-6, V) === j - 1 && (E > -2e-6 || count(E + 1e-6, V) === j), `E_${j} (V₀ = ${V})`); claim(E + V < (j * j * Math.PI ** 2) / 8, '무한히 깊은 우물보다 낮다'); }); }
    const L = levels(8); [-7.2158, -4.9382, -1.5369].forEach((e, i) => claim(near(L[i].E, e, 6e-5), '예시의 에너지')); claim(near(levels(0.1)[0].E, -0.0159, 5e-5), '얕은 우물');
    for (const l of L) { const f = state(l); let I = 0; let z = 0; for (let x = -9; x < 9; x += 0.002) { I += f(x + 0.001) ** 2 * 0.002; if (f(x) * f(x + 0.002) < 0) z++; } claim(near(I, 1, 1e-5) && z === l.j - 1, '노름과 마디의 수'); }
  },
  draw({ V }) {
    const L = levels(V); const Z = Math.sqrt(2 * V); const o = { 'text-anchor': 'start' };
    const v = view({ x: [-3, 3], y: [-16.4, 1.4], left: 12, width: 262, top: 8, ky: 12 }); const w = view({ x: [0, 6.28], y: [0, 6], left: 40, width: 250, top: 246, ky: 22 }); const P = v.P; const Q = w.P;
    let s = line(P([-3, 0]), P([3, 0]), 'sm dash') + path([[-3, 0], [-1, 0], [-1, -V], [1, -V], [1, 0], [3, 0]].map(P), 's0');
    let last = Infinity; const lab = []; // 오른쪽 글자가 겹치지 않게 아래에서부터 놓는다
    L.forEach((l) => { const f = state(l); const c = l.j % 2 ? 's1' : 's2'; const pts = []; for (let x = -3; x <= 3.001; x += 0.05) pts.push([v.X(x), v.Y(l.E) - 11 * f(x)]); s += line(P([-3, l.E]), P([3, l.E]), `${c} hair`) + path(pts, l.j % 2 ? 's1 thick' : 's2'); let y = v.Y(l.E) + 4; if (y > last - 15) y = last - 15; last = y; lab.push(text([v.X(3) + 5, y], `E${DIG[l.j]} ≈ ${num(l.E)}`, o)); });
    s += lab.join('') + text([v.X(0), v.Y(-V) + 16], `−V₀ = −${V.toFixed(1)}`) + text([v.X(-3) + 8, v.Y(0) - 6], '0');
    let g = ''; for (let j = 1; j <= 4; j++) { const pts = []; for (let i = 0; i <= 60; i++) { const z = (j - 1) * H + (H * i) / 60; const y = i === 0 ? 0 : i === 60 ? 40 : j % 2 ? z * Math.tan(z) : -z / Math.tan(z); pts.push(Q([z, Math.min(y, 40)])); } g += path(pts, j % 2 ? 's1' : 's2 dash') + line(Q([j * H, 0]), Q([j * H, 6]), 'sm hair'); }
    const arc = []; for (let i = 0; i <= 80; i++) { const a = (i / 80) * H; arc.push(Q([Z * Math.cos(a), Z * Math.sin(a)])); }
    s += clip(40, 244, 250, 134, g) + line(Q([0, 0]), Q([6.28, 0]), 'sm') + line(Q([0, 0]), Q([0, 6]), 'sm') + path(arc, 's3 thick'); L.forEach((l) => { s += dot(Q([l.z, Math.sqrt(Math.max(0, Z * Z - l.z * l.z))]), l.j % 2 ? 'p1' : 'p2', 4.4); });
    ['π/2', 'π', '3π/2', '2π'].forEach((l, i) => { s += text([w.X((i + 1) * H), w.Y(0) + 16], l); });
    return s + text([w.X(0), w.Y(0) + 16], '0') + math([w.X(6.28) + 14, w.Y(0) + 5], 'z') + math([30, 256], 'y') + line([298, 268], [314, 268], 's1') + text([318, 272], '짝', o) + line([298, 290], [314, 290], 's2 dash') + text([318, 294], '홀', o) + line([298, 312], [314, 312], 's3 thick') + text([318, 316], '원', o)
      + text([180, 414], `Z = √(2V₀) = ${num(Z)},  2Z/π = ${num((2 * Z) / Math.PI)}`) + text([180, 436], `묶인 상태 ${L.length}개`);
  },
};
