// 오른손 세잎매듭의 교차점 셋을 상태 s 대로 풀고, 이어진 끈을 따라가 원을 센다. 위쪽은 한 교차점의 네 끝과 세 가지 이음.
import { path, raw, math, text, claim, n } from '../lib/fig.mjs';
const T = 2 * Math.PI;
/** 닫힌 꺾은선들의 교차점. 곡선은 { p: 점들, z: 높이들 } (한 바퀴, 끝점은 되풀이하지 않는다). 통과마다 위치, 방향, 위아래를 준다. */
function crossings(cs) {
  const segs = cs.flatMap(({ p, z }, c) => p.map((a, i) => { const j = (i + 1) % p.length; return { c, i, N: p.length, a, b: p[j], z: [z[i], z[j]] }; })); const hits = [];
  for (let m = 0; m < segs.length; m++) for (let k = m + 1; k < segs.length; k++) {
    const { a, b } = segs[m]; const { a: c, b: d } = segs[k];
    if (Math.max(a[0], b[0]) < Math.min(c[0], d[0]) || Math.max(c[0], d[0]) < Math.min(a[0], b[0]) || Math.max(a[1], b[1]) < Math.min(c[1], d[1]) || Math.max(c[1], d[1]) < Math.min(a[1], b[1])) continue;
    if (segs[m].c === segs[k].c && (k - m === 1 || k - m === segs[m].N - 1)) continue;
    const u = [b[0] - a[0], b[1] - a[1]]; const w = [d[0] - c[0], d[1] - c[1]]; const D = u[0] * w[1] - u[1] * w[0]; if (Math.abs(D) < 1e-14) continue;
    const s = ((c[0] - a[0]) * w[1] - (c[1] - a[1]) * w[0]) / D; const t = ((c[0] - a[0]) * u[1] - (c[1] - a[1]) * u[0]) / D;
    if (s < 0 || s >= 1 || t < 0 || t >= 1) continue;
    const pass = (g, r, v) => ({ c: g.c, at: g.i + r, z: g.z[0] + r * (g.z[1] - g.z[0]), v }); const [x, y] = [pass(segs[m], s, u), pass(segs[k], t, w)]; const [o, n] = x.z > y.z ? [x, y] : [y, x];
    hits.push({ p: [a[0] + s * u[0], a[1] + s * u[1]], o, u: n, sign: Math.sign(o.v[0] * n.v[1] - o.v[1] * n.v[0]) }); // 위 가닥을 시계 반대 방향으로 180도보다 작게 돌려 아래 가닥이 되면 +
  }
  return hits;
}
/** 곡선마다 지나는 차례대로 읽은 통과. */
const passes = (cs, hits) => cs.map((_, c) => hits.flatMap((h, k) => [{ k, o: 'O', ...h.o, sign: h.sign }, { k, o: 'U', ...h.u, sign: h.sign }]).filter((x) => x.c === c).sort((x, y) => x.at - y.at));
const LAMBDA = { 1: [1, 0, 3, 2], [-1]: [3, 2, 1, 0], 0: [2, 3, 0, 1] }; // 항목의 λ_1, λ_{−1}, λ_0
const ALPHA = '1.1 2.0, 2.2 3.3, 3.1 1.0, 1.2 2.3, 2.1 3.0, 3.2 1.3'; // 항목의 예시의 여섯 쌍
const K = 31; const C = [180, 218]; const RHO = 17;
/** 교차점의 이름과 네 끝의 자리, 끝에서 끝으로 가는 여섯 호. 모두 그린 곡선에서 계산한다. */
function knot() {
  const N = 720; const at = (i) => { const t = (T * i) / N; const r = K * (2 + Math.cos(3 * t)); return [C[0] + r * Math.cos(2 * t), C[1] - r * Math.sin(2 * t)]; };
  const px = Array.from({ length: N }, (_, i) => at(i)); const c = { p: px.map(([x, y]) => [x, -y]), z: px.map((_, i) => -Math.sin((3 * T * i) / N)) };
  const hits = crossings([c]); let w = passes([c], hits)[0]; const s = w.findIndex((x) => x.o === 'O'); w = [...w.slice(s), ...w.slice(0, s)]; // O1 에서 시작
  const name = {}; for (const x of w) name[x.k] ??= Object.keys(name).length + 1;
  const mid = {}; hits.forEach((h, k) => { mid[name[k]] = [h.p[0], -h.p[1]]; });
  const ends = {}; const arcs = []; const IN = { U: 0, O: 3 }; const OUT = { U: 2, O: 1 }; // 부호가 + 인 줄의 표
  w.forEach((x, i) => {
    const y = w[(i + 1) % 6]; const [a, b] = [name[x.k], name[y.k]]; let to = y.at; if (to < x.at) to += N; const pts = [];
    for (let j = Math.ceil(x.at); j < to; j++) { const p = px[j % N]; const far = (m) => Math.hypot(p[0] - mid[m][0], p[1] - mid[m][1]); if ((j - x.at > N / 12 || far(a) > RHO) && (to - j > N / 12 || far(b) > RHO)) pts.push(p); }
    const e = [`${a}.${OUT[x.o]}`, `${b}.${IN[y.o]}`]; ends[e[0]] = pts[0]; ends[e[1]] = pts.at(-1); arcs.push({ e, pts });
  });
  return { hits, w: w.map((x) => ({ ...x, c: name[x.k] })), mid, ends, arcs };
}
/** 호와 이음을 번갈아 따라가 원마다 번호를 붙인다. */
function trace(kn, s) {
  const mate = {}; for (const { e: [a, b] } of kn.arcs) { mate[a] = b; mate[b] = a; } const color = {}; let count = 0;
  for (const e0 of Object.keys(mate)) { if (color[e0]) continue; count++; let e = e0; do { color[e] = count; e = mate[e]; color[e] = count; const [c, i] = e.split('.'); e = `${c}.${LAMBDA[s[c - 1]][i]}`; } while (e !== e0); }
  return { count, color, mate };
}
/** (4) 의 방법: 변 여섯과 쌍 L 의 류의 개수. */
function byEdges(s) {
  const code = ['o1', 'u2', 'o3', 'u1', 'o2', 'u3']; const into = (q) => code[(code.indexOf(q) + 5) % 6]; const root = Object.fromEntries(code.map((q) => [q, q])); const find = (q) => (root[q] === q ? q : find(root[q]));
  for (const c of [1, 2, 3]) { const [o, u] = [`o${c}`, `u${c}`]; for (const [x, y] of s[c - 1] === 1 ? [[into(o), u], [into(u), o]] : s[c - 1] === -1 ? [[into(o), into(u)], [o, u]] : [[into(o), o], [into(u), u]]) root[find(x)] = find(y); }
  return code.filter((q) => root[q] === q).length;
}
const V = [1, -1, 0];
export default {
  height: 372,
  controls: [1, 2, 3].map((c) => ({ name: `s${c}`, label: `s(${c})`, min: -1, max: 1, step: 1, value: 1 })),
  check() {
    const kn = knot(); claim(kn.hits.length === 3 && kn.w.map((x) => `${x.o}${x.c}${x.sign > 0 ? '+' : '-'}`).join(' ') === 'O1+ U2+ O3+ U1+ O2+ U3+', '그림의 코드가 오른손 세잎매듭의 코드이다');
    const set = (l) => l.map((e) => [...e].sort().join(' ')).sort().join(); claim(set(kn.arcs.map((a) => a.e)) === set(ALPHA.split(', ').map((x) => x.split(' '))), '끝의 여섯 쌍이 항목의 것이다');
    for (const c of [1, 2, 3]) { const a = [0, 1, 2, 3].map((i) => { const e = kn.ends[`${c}.${i}`]; return Math.atan2(-(e[1] - kn.mid[c][1]), e[0] - kn.mid[c][0]); }); const turn = a.map((x, i) => (((a[(i + 1) % 4] - x) % T) + T) % T); claim(Math.abs(turn.reduce((x, y) => x + y, 0) - T) < 1e-9, '네 끝이 시계 반대 방향으로 0, 1, 2, 3'); }
    for (const a of V) for (const b of V) for (const c of V) { const k = trace(kn, [a, b, c]).count; claim(k === byEdges([a, b, c]), '끈을 따라 센 원과 (4) 로 센 원의 개수'); if (a && b && c) claim(k === [2, 1, 2, 3][[a, b, c].filter((x) => x < 0).length], '여덟 상태의 원의 개수'); }
    for (const a of V) for (const b of V) { const k = V.map((v) => trace(kn, [v, a, b]).count).sort(); claim(k[0] === k[1] && k[2] === k[1] + 1, '(3): 하나가 나머지 둘보다 1 크다'); }
  },
  draw({ s1, s2, s3 }) {
    const s = [s1, s2, s3]; const kn = knot(); const { count, color } = trace(kn, s); let out = '';
    const join = (e, m, v, cls) => { // 네 끝 e[0..3] 을 λ_v 대로 잇는다. 그대로 두면 0–2 가 아래, 1–3 이 위.
      if (v) return [0, 1, 2, 3].filter((i) => LAMBDA[v][i] > i).map((i) => { const j = LAMBDA[v][i]; return raw(`M${n(e[i][0])} ${n(e[i][1])}Q${n(m[0])} ${n(m[1])} ${n(e[j][0])} ${n(e[j][1])}`, cls(i)); }).join('');
      const cut = (p) => { const l = Math.hypot(p[0] - m[0], p[1] - m[1]); return [m[0] + ((p[0] - m[0]) * 6) / l, m[1] + ((p[1] - m[1]) * 6) / l]; };
      return path([e[0], cut(e[0])], cls(0)) + path([e[2], cut(e[2])], cls(0)) + path([e[1], m, e[3]], cls(1));
    };
    [-1, 0, 1].forEach((v, i) => { // 위쪽의 설명 그림. 끝 0 은 오른쪽 아래
      const m = [68 + 112 * i, 36]; const e = [[20, 20], [20, -20], [-20, -20], [-20, 20]].map(([x, y]) => [m[0] + x, m[1] + y]);
      out += join(e, m, v, () => 's0 thick') + [[29, 27], [29, -17], [-29, -17], [-29, 27]].map(([x, y], j) => text([m[0] + x, m[1] + y], j)).join('') + text([m[0], 82], ['−1: B-풀기', '0: 그대로', '1: A-풀기'][i]);
    });
    const col = (e) => `s${color[e]} thick`;
    for (const a of kn.arcs) out += path(a.pts, col(a.e[0]));
    for (const c of [1, 2, 3]) {
      out += join([0, 1, 2, 3].map((i) => kn.ends[`${c}.${i}`]), kn.mid[c], s[c - 1], (i) => col(`${c}.${i}`));
      const m = kn.mid[c]; const l = Math.hypot(m[0] - C[0], m[1] - C[1]); out += text([m[0] + ((m[0] - C[0]) / l) * 27, m[1] + ((m[1] - C[1]) / l) * 27 + 4], c);
    }
    const B = s.filter((x) => x < 0).length;
    return out + math([180, 340], `|sD| = ${count}`).replace(/\|/g, '<tspan class="up">|</tspan>') + text([180, 362], s.includes(0) ? `원 ${count}개 (값 0이 있으므로 넓은 상태)` : `원 ${count}개 (B-풀기 ${B}곳)`);
  },
};
