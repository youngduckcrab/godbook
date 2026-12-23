// 문장 안 수식 바로 옆의 따옴표를 바로잡는다.
// 스마트 따옴표 변환은 텍스트 조각마다 따로 하므로, "$x$에서" 처럼 수식 바로 뒤에
// 오는 닫는 따옴표가 여는 따옴표(“)로, 수식 바로 앞의 여는 따옴표가 곧은 따옴표나
// 닫는 따옴표로 남는다. 수식(span.katex) 바로 뒤 텍스트의 첫 글자와 바로 앞 텍스트의
// 끝 글자만 고친다.
function isInlineMath(node) {
  if (!node || node.type !== 'element') return false;
  const c = node.properties && node.properties.className;
  const list = Array.isArray(c) ? c : typeof c === 'string' ? c.split(/\s+/) : [];
  return list.includes('katex') && !list.includes('katex-display');
}

function fix(children) {
  for (let i = 0; i < children.length; i++) {
    const node = children[i];
    if (node.type === 'text') {
      const prev = children[i - 1];
      const next = children[i + 1];
      // 닫는 괄호 바로 뒤이고 한글이나 문장부호 앞인 것("분류의 (4)"는)은 닫는 따옴표이다.
      node.value = node.value
        .replace(/([)\]])“(?=[가-힣.,)])/g, '$1”')
        .replace(/([)\]])‘(?=[가-힣.,)])/g, '$1’');
      if (isInlineMath(prev)) {
        // 수식 바로 뒤: 닫는 따옴표. 사이에 닫는 괄호만 있는 것("섬유의 ($n$)"은)도 같다.
        node.value = node.value
          .replace(/^([)\]]*)[“"]/, '$1”')
          .replace(/^([)\]]*)[‘']/, '$1’');
      }
      if (isInlineMath(next)) {
        // 수식 바로 앞: 그 앞이 글의 처음이거나 공백·여는 괄호이면 여는 따옴표
        const v = node.value;
        const last = v.slice(-1);
        const before = v.length >= 2 ? v.slice(-2, -1) : '';
        const opens = before === '' ? (i === 0 || !isInlineMath(children[i - 1])) : /[\s(\[{–—]/.test(before);
        if (opens && (last === '"' || last === '”')) node.value = v.slice(0, -1) + '“';
        else if (opens && (last === "'" || last === '’')) node.value = v.slice(0, -1) + '‘';
      }
    }
    if (node.children && !isInlineMath(node)) fix(node.children);
  }
}

export function rehypeQuotesAroundMath() {
  return (tree) => fix(tree.children);
}
