// :::figure{name="nine-point-circle" alt="그림을 보지 못하는 독자를 위한 설명"}
// 캡션 한 문단 ($수식$ 과 [[링크]] 를 쓸 수 있다)
// :::
// name 은 src/figures/<name>.mjs. 그 모듈의 draw() 가 만든 SVG 를 쪽에 넣는다. 쓰는 법은 docs/figures.md.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { visit } from 'unist-util-visit';

const DIR = path.join(process.cwd(), 'src/figures');
export const FIGURE = /^:::figure\{name="([a-z0-9-]+)"/gm;
/** 본문이 쓰는 그림들의 코드. 본문 캐시의 이름에 들어간다. */
// 그림이 함께 쓰는 도구(src/lib/fig*.mjs)가 바뀌어도 다시 그린다.
const LIBS = () => fs.readdirSync('src/lib').filter((f) => /^fig.*\.mjs$/.test(f)).sort().map((f) => fs.readFileSync(`src/lib/${f}`, 'utf8')).join('');
export const figureSources = (body) => [...body.matchAll(FIGURE)].map((m) => fs.readFileSync(path.join(DIR, `${m[1]}.mjs`), 'utf8') + LIBS());
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

export async function figureHtml(name, alt) {
  const file = path.join(DIR, `${name}.mjs`);
  const fig = (await import(/* @vite-ignore */ `${pathToFileURL(file).href}?v=${fs.statSync(file).mtimeMs}`)).default;
  fig.check?.();
  const values = Object.fromEntries((fig.controls ?? []).map((c) => [c.name, c.value]));
  const svg = `<svg viewBox="0 0 360 ${fig.height}" role="img" aria-label="${esc(alt)}" data-pagefind-ignore>${fig.draw(values)}</svg>`;
  const controls = (fig.controls ?? []).map((c) => `<label>${esc(c.label)} <input type="range" name="${c.name}" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.value}"><output>${c.value}${c.unit ?? ''}</output></label>`).join('');
  // 자바스크립트가 없으면 조작 칸은 숨은 채로 있고 그림만 보인다.
  return svg + (controls ? `<div class="fig-controls" data-pagefind-ignore hidden>${controls}</div>` : '');
}

export function remarkFigures() {
  return async (tree, file) => {
    const nodes = [];
    visit(tree, (node) => { if (node.type === 'containerDirective' && node.name === 'figure') nodes.push(node); });
    for (const node of nodes) {
      const { name, alt } = node.attributes ?? {};
      const html = await figureHtml(name, alt ?? '').catch((e) => { throw new Error(`그림 ${name} (${file.path ?? '본문'}): ${e.stack}`); });
      node.data = { hName: 'figure', hProperties: { class: 'fig', 'data-fig': name } };
      for (const c of node.children) if (c.type === 'paragraph') c.data = { hName: 'figcaption' };
      node.children.unshift({ type: 'html', value: html });
    }
  };
}
