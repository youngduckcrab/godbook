// 공간 그림이 함께 쓰는 도구. fig.mjs 처럼 DOM 도 fs 도 쓰지 않는다. 좌표는 오른손 좌표계이고 셋째 축이 위쪽이다.
// 면은 화가 알고리즘(먼 것부터)으로 그린다. 불투명한 면은 바탕색(hole)을 먼저 깔고 f1–f3 의 진하기로 밝기를 나타낸다.
import { n, path, arrow, circle, dot } from './fig.mjs';
export const RAD = Math.PI / 180;
export const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const add = (a, b, k = 1) => [a[0] + k * b[0], a[1] + k * b[1], a[2] + k * b[2]];
export const unit = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
/** a 부터 b 까지 N 등분한 N + 1 개의 수. */
export const range = (a, b, N) => Array.from({ length: N + 1 }, (_, i) => a + ((b - a) * i) / N);
/** 소수 d 자리. 빼기 부호를 쓰고 −0 을 0 으로 적는다. */
export const num = (x, d = 2) => { const s = x.toFixed(d); return (Number(s) === 0 ? s.replace('-', '') : s).replace('-', '−'); };

/** 방위각 az, 올려본각 el(도)의 쪽에서 본 평행 투영. center 가 그림의 at 에 놓이고 배율은 k. D 는 클수록 보는 사람에게 가깝다. */
export function camera({ az, el, k, at, center = [0, 0, 0] }) {
  const [ca, sa, ce, se] = [Math.cos(az * RAD), Math.sin(az * RAD), Math.cos(el * RAD), Math.sin(el * RAD)];
  const right = [-sa, ca, 0]; const up = [-se * ca, -se * sa, ce]; const dir = [ce * ca, ce * sa, se];
  return { right, up, dir, k, P: (p) => { const q = add(p, center, -1); return [at[0] + k * dot3(q, right), at[1] - k * dot3(q, up)]; }, D: (p) => dot3(p, dir) };
}

/** 매개 곡면 f(u, v) 의 네모 면들. */
export const grid = (f, us, vs, o = {}) => {
  const p = us.map((u) => vs.map((v) => f(u, v))); const out = [];
  for (let i = 0; i + 1 < us.length; i++) for (let j = 0; j + 1 < vs.length; j++) out.push({ q: [p[i][j], p[i + 1][j], p[i + 1][j + 1], p[i][j + 1]], ...o });
  return out;
};
/** 면의 법선. 대각선의 외적이므로 두 점이 겹친 네모에서도 쓸 수 있다. */
export const normal = (q) => unit(q.length === 4 ? cross(add(q[2], q[0], -1), add(q[3], q[1], -1)) : cross(add(q[1], q[0], -1), add(q[2], q[0], -1)));
const LIGHT = unit([-0.45, 0.6, 0.66]); // 보는 사람의 왼쪽 위에서 오는 빛(오른쪽, 위, 앞)
const poly = (pts) => { let [x, y] = pts[0].map((t) => Math.round(t * 10)); let s = `M${x / 10} ${y / 10}l`; pts.slice(1).forEach((p, i) => { const [a, b] = p.map((t) => Math.round(t * 10)); s += `${i ? ' ' : ''}${(a - x) / 10} ${(b - y) / 10}`; [x, y] = [a, b]; }); return `${s}z`; };
/** 면들을 먼 것부터 그린다. 면마다 c(채움 클래스), line(선 클래스), clear(바탕을 깔지 않는다), tint(진하기의 범위). cull = 1 이나 −1 이면 법선이 그쪽을 보는 면만 그린다. */
export function paint(cam, faces, { c = 'f1', line = 's1 hair', tint = [0.1, 0.5], clear = false, cull = 0 } = {}) {
  return faces.map((f) => ({ f, m: normal(f.q), z: f.q.reduce((s, p) => s + cam.D(p), 0) / f.q.length })).filter(({ m }) => !cull || cull * dot3(m, cam.dir) > 0).sort((a, b) => a.z - b.z).map(({ f, m }) => {
    const e = dot3(m, cam.dir) < 0 ? -1 : 1; const l = Math.max(0, e * (dot3(m, cam.right) * LIGHT[0] + dot3(m, cam.up) * LIGHT[1] + dot3(m, cam.dir) * LIGHT[2]));
    const [lo, hi] = f.tint ?? tint; const d = poly(f.q.map(cam.P)); const o = (hi - (hi - lo) * l).toFixed(2).slice(1);
    return `${f.clear ?? clear ? '' : `<path class="hole none" d="${d}"/>`}<path class="${f.c ?? c} ${f.line ?? line}" style="fill-opacity:${o}" d="${d}"/>`;
  }).join('');
}
/** 점 p 를 면들이 가리는지 알려 주는 함수. 곡면 위의 점이 자기 면에 가려지지 않게 깊이의 차가 eps 보다 클 때만 가려진 것으로 본다. */
export function occluder(cam, faces, eps = 0.06) {
  const tri = [];
  for (const { q } of faces) for (let i = 1; i + 1 < q.length; i++) {
    const t = [q[0], q[i], q[i + 1]]; const [a, b, c] = t.map(cam.P); const A = (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
    if (Math.abs(A) > 1e-6) tri.push({ a, b, c, A, z: t.map(cam.D), x0: Math.min(a[0], b[0], c[0]), x1: Math.max(a[0], b[0], c[0]), y0: Math.min(a[1], b[1], c[1]), y1: Math.max(a[1], b[1], c[1]) });
  }
  return (p) => { const [x, y] = cam.P(p); const z = cam.D(p) + eps; return tri.some((t) => { if (x < t.x0 || x > t.x1 || y < t.y0 || y > t.y1) return false; const v = ((x - t.a[0]) * (t.c[1] - t.a[1]) - (y - t.a[1]) * (t.c[0] - t.a[0])) / t.A; const w = ((t.b[0] - t.a[0]) * (y - t.a[1]) - (t.b[1] - t.a[1]) * (x - t.a[0])) / t.A; return v >= 0 && w >= 0 && v + w <= 1 && t.z[0] + v * (t.z[1] - t.z[0]) + w * (t.z[2] - t.z[0]) > z; }); };
}
/** 반지름 r, 중심 0 인 공이 점을 가리는지(공 안의 점도 가려진 것으로 본다). */
export const ballHides = (cam, r = 1, eps = 0.02) => (p) => { const b = cam.D(p); const q = b * b - dot3(p, p) + r * r; return q > 0 && -b + Math.sqrt(q) > eps; };
/** 꺾은선을 보이는 부분(cls)과 가려진 부분(back)으로 나눠 그린다. back 이 '' 이면 가려진 부분을 그리지 않는다. 가려진 부분을 먼저 그린다. */
export function curve(cam, pts, cls, hidden = () => false, back = `${cls} thin dash`) {
  const runs = []; let h = null;
  for (let i = 0; i + 1 < pts.length; i++) { const g = hidden(add(pts[i], add(pts[i + 1], pts[i], -1), 0.5)); if (g !== h) { runs.push({ g, p: [pts[i]] }); h = g; } runs.at(-1).p.push(pts[i + 1]); }
  return runs.filter((r) => r.g && back).concat(runs.filter((r) => !r.g)).map((r) => path(r.p.map(cam.P), r.g ? back : cls)).join('');
}
/** 점 a 에서 a + v 로 가는 화살. 거의 보는 방향이어서 짧아지면 화살촉을 줄인다. */
export function vector(cam, a, v, cls, fill, r = 5) {
  const p = cam.P(a); const q = cam.P(add(a, v)); const l = Math.hypot(q[0] - p[0], q[1] - p[1]); const s = Math.min(r, l * 0.45);
  const e = l ? [q[0] - ((q[0] - p[0]) / l) * s, q[1] - ((q[1] - p[1]) / l) * s] : q;
  return l < 0.5 ? '' : `<path class="${cls}" d="M${n(p[0])} ${n(p[1])}L${n(e[0])} ${n(e[1])}"/>` + arrow(e, [q[0] - p[0], q[1] - p[1]], fill, s);
}
/** 선분 a b 를 N 조각으로 나눈 점들. */
export const seg = (a, b, N = 24) => range(0, 1, N).map((t) => add(a, add(b, a, -1), t));
/** 점. 가려져 있으면 속이 빈 동그라미로 그린다. */
export const spot = (q, hid, c = '0', r = 5) => (hid ? circle(q, r - 0.8, `hole s${c}`) : dot(q, `p${c}`, r));
