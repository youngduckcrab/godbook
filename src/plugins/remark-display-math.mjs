// 한 줄에 `$$수식$$` 만 쓴 줄을 줄 수식(display math)으로 바꾼다.
// remark-math 는 `$$` 가 각각 따로 줄에 있을 때만 줄 수식으로 읽고, 한 줄의 `$$…$$` 는 문단 안의 수식(inline)으로 읽는다.
// 글쓴이들은 그런 줄을 줄 수식으로 의도했으므로(항목 약 170개, 약 530줄), 그 줄이 `$$` 로 시작해 `$$` 로 끝나고
// 줄에 다른 글자가 없으면 문단을 그 앞·뒤로 나누고 가운데를 줄 수식 노드로 둔다.

function displayNode(value, position) {
  return {
    type: 'math',
    value,
    position,
    data: {
      hName: 'pre',
      hChildren: [{ type: 'element', tagName: 'code', properties: { className: ['language-math', 'math-display'] }, children: [{ type: 'text', value }] }],
    },
  };
}

function trimEdges(children) {
  // 나뉜 문단의 앞뒤에 남는 줄바꿈·공백만의 글자 노드를 다듬는다.
  const out = children.slice();
  while (out.length && out[0].type === 'text' && !out[0].value.trim()) out.shift();
  while (out.length && out[out.length - 1].type === 'text' && !out[out.length - 1].value.trim()) out.pop();
  if (out.length && out[0].type === 'text') out[0] = { ...out[0], value: out[0].value.replace(/^\s+/, '') };
  if (out.length && out[out.length - 1].type === 'text') { const l = out[out.length - 1]; out[out.length - 1] = { ...l, value: l.value.replace(/\s+$/, '') }; }
  return out;
}

export function remarkDisplayMath() {
  return (tree, file) => {
    const src = String(file.value ?? '');
    if (!src) return;
    const lines = src.split('\n');
    const isOwnLine = (node) => {
      const p = node.position;
      if (!p || p.start.line !== p.end.line) return false;
      const line = lines[p.start.line - 1] ?? '';
      const before = line.slice(0, p.start.column - 1);
      const after = line.slice(p.end.column - 1);
      const raw = line.slice(p.start.column - 1, p.end.column - 1);
      return /^\s*$/.test(before) && /^\s*$/.test(after) && raw.startsWith('$$') && raw.endsWith('$$');
    };
    const walk = (node) => {
      if (!node.children) return;
      const next = [];
      for (const child of node.children) {
        walk(child);
        if (child.type !== 'paragraph' || !child.children.some((c) => c.type === 'inlineMath' && isOwnLine(c))) { next.push(child); continue; }
        let buf = [];
        const flush = () => { const kids = trimEdges(buf); if (kids.length) next.push({ type: 'paragraph', children: kids }); buf = []; };
        for (const c of child.children) {
          if (c.type === 'inlineMath' && isOwnLine(c)) { flush(); next.push(displayNode(c.value, c.position)); }
          else buf.push(c);
        }
        flush();
      }
      node.children = next;
    };
    walk(tree);
  };
}
