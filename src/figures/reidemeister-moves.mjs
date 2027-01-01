// 세 움직임의 앞과 뒤. 아래로 지나는 가닥을 먼저 그리고, 위 가닥을 배경색 띠(halo)와 함께 덮어 그린다.
import { line, raw, rect, arrow, math, text } from '../lib/fig.mjs';
const over = (d, c) => raw(d, 'halo') + raw(d, `${c} thick`);
export default {
  height: 372,
  draw() {
    const g = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`;
    const both = (y) => line([172, y], [208, y], 's0') + arrow([207, y], [1, 0], 'p0') + arrow([173, y], [-1, 0], 'p0');
    const box = (x, y) => rect(x, y, 112, 108, 'sm');
    // R1: 고리 하나. 가운데에서 자기를 가로지른다.
    const r1 = raw('M6 92C76 92 96 14 56 14', 's1 thick') + over('M56 14C16 14 36 92 106 92', 's1');
    const r1b = raw('M6 92C36 92 42 44 56 44C70 44 76 92 106 92', 's1 thick');
    // R2: 위 가닥(주황)이 아래 가닥(초록)을 두 번 가로지른다.
    const r2 = raw('M78 4C22 36 22 72 78 104', 's3 thick') + over('M34 4C90 36 90 72 34 104', 's2');
    const r2b = raw('M84 4C64 36 64 72 84 104', 's3 thick') + over('M28 4C48 36 48 72 28 104', 's2');
    // 가로 가닥과 파랑의 교차점이 1, 가로 가닥과 초록이 2, 파랑과 초록이 3 이다(항목의 이름).
    // R3: 가운데 가닥(파랑)과 맨 아래 가닥(초록)이 (56, 54) 에서 만난다. 맨 위 가닥(주황)이 그 점을 넘어간다.
    const cross = raw('M20 4L92 104', 's3 thick') + over('M92 4L20 104', 's1');
    const r3 = cross + over('M4 78C40 78 72 78 108 78', 's2');
    const r3b = cross + over('M4 30C40 30 72 30 108 30', 's2');
    const row = (i, name, a, b) => { const y = 8 + i * 122; return text([10, y + 58], name, { 'text-anchor': 'start' }) + box(52, y) + g(52, y, a) + both(y + 54) + box(216, y) + g(216, y, b); };
    return row(0, 'R1', r1 + math([56, 101], 'c'), r1b)
      + row(1, 'R2', r2 + math([56, 40], 'a') + math([56, 78], 'b'), r2b)
      + row(2, 'R3', r3 + math([22, 73], '1') + math([90, 73], '2') + math([56, 42], '3'), r3b + math([91, 46], '1') + math([21, 46], '2') + math([56, 76], '3'))
      ;
  },
};
