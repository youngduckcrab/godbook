// 벌어진 각이 β 인 쐐기에서 극을 두 벽에 거듭 반사한 점과 부호. β = 180°/m 이면 (5)의 그린 함수의 등위선도 그린다.
// 등위선: z = x^m 의 반평면에서 |z − Y|/|z − Ȳ| = k 는 원이고 z = (Y − wȲ)/(1 − w), |w| = k 로 적힌다. m 제곱근으로 쐐기에 되돌린다.
// 각은 0.01도 단위의 정수로 다루어 겹치는 점을 정확히 가린다.
import { view, line, path, circle, dot, square, math, text, clip, claim, near } from '../lib/fig.mjs';
const FULL = 36000; const mod = (a) => ((a % FULL) + FULL) % FULL; const rad = (a) => (a * Math.PI) / 18000;
/** 반사 ψ ↦ −ψ, ψ ↦ 2β − ψ 를 새 점이 나오지 않을 때까지 되풀이한다. [각, 부호] 의 목록. */
function images(B, th) {
  const seen = new Map([[`${th}:1`, [th, 1]]]); const queue = [[th, 1]];
  while (queue.length) { const [a, s] = queue.pop(); for (const b of [mod(-a), mod(2 * B - a)]) { const key = `${b}:${-s}`; if (!seen.has(key)) { seen.set(key, [b, -s]); queue.push([b, -s]); } } }
  return [...seen.values()];
}
const places = (im) => [...new Set(im.map((p) => p[0]))];
const good = (beta) => near(180 / beta, Math.round(180 / beta)) ? Math.round(180 / beta) : 0;
const LEVELS = [-0.01, -0.03, -0.1, -0.25];
/** 쐐기 안의 등위선을 [반지름, 각(라디안)] 으로 적는다. */
function level(m, th, G, K) {
  const k = Math.exp(2 * Math.PI * G); const [p, q] = [Math.cos(m * th), Math.sin(m * th)];
  return Array.from({ length: K }, (_, i) => { const T = 2 * m * th; const u = ((2 * i) / K) % 1; const e1 = u * u * (3 - 2 * u); const t = 2 * i < K ? T * e1 : T + (2 * Math.PI - T) * e1; /* w = 1 은 먼 쪽, w = e^{iT} 는 꼭짓점 쪽이므로 그 둘레를 촘촘히 */ const [a, b] = [k * Math.cos(t), k * Math.sin(t)];
    const [nx, ny] = [p - (a * p + b * q), q - (b * p - a * q)]; const e = (1 - a) ** 2 + b * b; const [x, y] = [(nx * (1 - a) - ny * b) / e, (ny * (1 - a) + nx * b) / e];
    return [Math.hypot(x, y) ** (1 / m), Math.atan2(y, x) / m]; });
}
const green = (im, x, y) => im.reduce((s, [a, e]) => s + (e / (2 * Math.PI)) * Math.log(Math.hypot(x - Math.cos(rad(a)), y - Math.sin(rad(a)))), 0);
export default {
  height: 352,
  controls: [{ name: 'beta', label: '벌어진 각', min: 30, max: 180, step: 3, value: 60, unit: '°' }, { name: 't', label: '극의 각 ÷ 벌어진 각', min: 0.2, max: 0.8, step: 0.05, value: 0.35 }],
  check() {
    for (let b = 30; b <= 180; b += 3) for (let j = 4; j <= 16; j++) {
      const th = 5 * b * j; const im = images(100 * b, th); const inside = im.filter(([a]) => a > 0 && a < 100 * b); const m = good(b);
      claim(im.reduce((s, p) => s + p[1], 0) === 0, '부호의 합은 0');
      if (!m) { claim(inside.length > 1, `${b}도: 쐐기 안에 다른 점이 있다`); continue; }
      claim(im.length === 2 * m && inside.length === 1 && places(im).length === 2 * m, `${b}도: 2m 개, 안에는 극 하나`);
      for (const s of [0.3, 1, 2.2]) claim(near(green(im, s, 0), 0, 1e-12) && near(green(im, s * Math.cos(rad(100 * b)), s * Math.sin(rad(100 * b))), 0, 1e-12), '벽에서 0');
      for (const G of LEVELS) for (const [r, a] of level(m, rad(th), G, 12)) claim(a > 0 && a < rad(100 * b) && near(green(im, r * Math.cos(a), r * Math.sin(a)), G, 1e-9), `등위선 ${G}`);
    }
    claim(near(green(images(6000, 2000), 2 * Math.cos(Math.PI / 6), 1), -0.0345, 5e-5), '60도의 예');
    claim(places(images(12000, 4000)).sort((a, b) => a - b).join() === '4000,8000,16000,20000,28000,32000', '120도의 예');
    claim(images(7200, 3000).length === 10 && images(7200, 3000).filter(([a]) => a > 0 && a < 7200).map((p) => p[0]).sort().join() === '3000,4200', '72도의 예');
  },
  draw({ beta, t }) {
    const B = Math.round(100 * beta); const th = Math.round(20 * t) * Math.round(5 * beta); const m = good(beta); const im = images(B, th);
    const v = view({ x: [-1.9, 1.9], y: [-1.5, 1.5], left: 10, top: 8, width: 340 }); const at = (r, a) => v.P([r * Math.cos(a), r * Math.sin(a)]);
    const b = rad(B); const wedge = [v.P([0, 0]), ...Array.from({ length: 25 }, (_, i) => at(4, (b * i) / 24))];
    let g = path(wedge, 'f1 none', true) + circle(v.P([0, 0]), v.k, 'sm dash');
    if (m) for (const G of LEVELS) {
      for (let j = 0; j < m; j++) for (const s of [1, -1]) if (j || s < 0) g += path(level(m, rad(th), G, 64).map(([r, a]) => at(r, 2 * b * j + s * a)), 'sm hair', true);
      g += path(level(m, rad(th), G, 110).map(([r, a]) => at(r, a)), 's1 thin', true);
    }
    g += line(v.P([0, 0]), at(4, 0), 's0 thick') + line(v.P([0, 0]), at(4, b), 's0 thick');
    const many = im.length > 24; const cancel = places(im).length < im.length; const ins = places(im).filter((a) => a > 0 && a < B).length;
    const signs = new Map(); for (const [a, s] of im) signs.set(a, (signs.get(a) ?? 0) + s);
    for (const [a, s] of signs) {
      const p = at(1, rad(a)); const bad = a > 0 && a < B && a !== th;
      if (many) g += !s ? circle(p, 3, 's0 hole') : s > 0 ? dot(p, 'p1', 3) : square(p, 'p2', 2.6); else if (!s) g += circle(p, 7.5, 's0 hole') + text([p[0], p[1] + 4], '±'); else g += (s > 0 ? dot(p, 'p1', 7) : square(p, 'p2', 6.4)) + text([p[0], p[1] + 4], s > 0 ? '+' : '−', { class: 'num' });
      if (bad) g += circle(p, many ? 5.5 : 10.5, 's2');
    }
    if (many && !cancel) g += dot(at(1, rad(th)), 'p1', 6);
    const q = at(1, rad(th)); g += math([v.X(0) + (q[0] - v.X(0)) * 1.21, v.Y(0) + (q[1] - v.Y(0)) * 1.21 + 5], 'y');
    return clip(10, 8, 340, v.height, g)
      + text([180, 302], m ? `${beta}° = 180°/${m}: 점 ${2 * m}개 가운데 쐐기 안에는 극 y 하나` : `${beta}°: 반사한 점의 자리 ${places(im).length}곳 가운데 쐐기 안에 ${ins}곳`)
      + text([180, 322], m ? '등위선은 안쪽부터 −0.25, −0.1, −0.03, −0.01. 벽에서 0' : cancel ? '극의 자리에 부호가 반대인 점이 겹친다: 쓸 수 없다' : '극 말고 다른 점이 쐐기 안에 있다: 쓸 수 없다')
      + dot([128, 340], 'p1', 4) + text([138, 344], '부호 1', { 'text-anchor': 'start' }) + square([204, 340], 'p2', 3.8) + text([214, 344], '부호 −1', { 'text-anchor': 'start' });
  },
};
