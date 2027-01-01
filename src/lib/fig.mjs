// 그림(src/figures/*.mjs)이 함께 쓰는 도구. 빌드(Node)와 조작하는 그림의 브라우저 양쪽에서 돌므로 DOM 도 fs 도 쓰지 않는다.
// 색과 선 굵기는 global.css 의 ".fig" 아래 클래스가 정한다: s0 글자색, s1 파랑, s2 주황, s3 초록, sm 흐린 선, f1–f3 옅은 채움, p1–p3 진한 채움.
export const WIDTH = 360; // 390px 휴대폰에서 거의 1:1 로 보이는 너비. 글자는 12 아래로 쓰지 않는다.

/** 좌표를 짧게 적는다. */
export const n = (x) => String(Math.round(x * 10) / 10);
const at = (o = {}) => Object.entries(o).map(([k, v]) => ` ${k}="${v}"`).join('');

/** 평면의 창 [x0, x1] × [y0, y1] 을 왼쪽 위가 (left, top), 너비가 width 인 상자로 옮긴다. ky 를 빼면 가로세로 배율이 같다. */
export function view({ x: [x0, x1], y: [y0, y1], left = 10, top = 10, width = WIDTH - 20, ky }) {
  const k = width / (x1 - x0);
  const k2 = ky ?? k;
  const v = { k, ky: k2, left, top, width, height: k2 * (y1 - y0), X: (x) => left + k * (x - x0), Y: (y) => top + k2 * (y1 - y) };
  v.P = ([x, y]) => [v.X(x), v.Y(y)];
  return v;
}

export const line = (a, b, c) => `<path class="${c}" d="M${n(a[0])} ${n(a[1])}L${n(b[0])} ${n(b[1])}"/>`;
export const d = (pts, close) => 'M' + pts.map((p) => `${n(p[0])} ${n(p[1])}`).join('L') + (close ? 'Z' : '');
export const path = (pts, c, close) => `<path class="${c}" d="${d(pts, close)}"/>`;
export const raw = (data, c) => `<path class="${c}" d="${data}"/>`;
export const circle = ([x, y], r, c) => `<circle class="${c}" cx="${n(x)}" cy="${n(y)}" r="${n(r)}"/>`;
export const rect = (x, y, w, h, c) => `<rect class="${c}" x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}"/>`;
export const dot = (p, c = 'p0', r = 3.5) => circle(p, r, `${c} dot`);
export const square = ([x, y], c, r = 3.5) => rect(x - r, y - r, 2 * r, 2 * r, `${c} dot`);
export const triangle = ([x, y], c, r = 4.6) => path([[x, y - r], [x + r * 0.9, y + r * 0.65], [x - r * 0.9, y + r * 0.65]], `${c} dot`, true);
/** 점 p 에서 방향 (dx, dy) 를 가리키는 화살촉. */
export function arrow([x, y], [dx, dy], c, r = 5) {
  const l = Math.hypot(dx, dy) || 1; const u = dx / l; const v = dy / l;
  return path([[x + u * r, y + v * r], [x - u * r * 0.7 - v * r * 0.75, y - v * r * 0.7 + u * r * 0.75], [x - u * r * 0.7 + v * r * 0.75, y - v * r * 0.7 - u * r * 0.75]], c, true);
}
/** 수식 글자. "M_A" 처럼 밑줄 뒤는 아래 첨자가 된다. */
export function math([x, y], s, o) {
  const up = (t) => t.replace(/[0-9()=+²/]+/g, '<tspan class="up">$&</tspan>'); // 숫자와 괄호는 곧게 세운다
  const body = s.split(/(_(?:\{[^}]*\}|.))/).map((t) => t[0] === '_' && t.length > 1 ? `<tspan class="sub" dy="3.5">${up(t.slice(1).replace(/[{}]/g, ''))}</tspan><tspan dy="-3.5">&#8203;</tspan>` : up(t)).join('');
  return `<text class="m" x="${n(x)}" y="${n(y)}"${at({ 'text-anchor': 'middle', ...o })}>${body}</text>`;
}
/** 한글이나 숫자 글. */
export const text = ([x, y], s, o) => `<text x="${n(x)}" y="${n(y)}"${at({ 'text-anchor': 'middle', ...o })}>${s}</text>`;

let clips = 0;
/** 상자 밖을 잘라 낸다. */
export const clip = (x, y, w, h, inner) => { const id = `fc${++clips}-${n(x)}-${n(y)}`.replace(/\./g, '_'); return `<clipPath id="${id}">${rect(x, y, w, h, '')}</clipPath><g clip-path="url(#${id})">${inner}</g>`; };

/** 그림이 말하려는 수학이 맞는지 빌드할 때 확인한다. */
export function claim(ok, message) { if (!ok) throw new Error(`그림의 확인이 실패했다: ${message}`); }
export const near = (a, b, e = 1e-9) => Math.abs(a - b) < e;
