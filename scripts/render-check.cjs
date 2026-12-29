// 빌드된 사이트의 모든 항목 페이지를 열어 화면에 보이는 문제를 찾는다.
// 쓰는 법:  npm run build && (npx astro preview --port 4321 &) && sleep 4 && node scripts/render-check.cjs
// WIDE=1 을 붙이면 390px 에서 상자보다 넓은 줄 수식(접힌 증명 안 포함)의 개수도 항목별로 알려 준다.
// Playwright 가 설치된 환경에서만 돈다 (Claude Code 클라우드 세션에는 설치되어 있다).
const { chromium } = require('playwright');
const fs = require('fs');
const path = require('path');

const BASE = process.env.SITE_URL || 'http://localhost:4321/godbook';
const ROOT = path.join(__dirname, '..', 'content', 'concepts');

(async () => {
  const ids = [];
  for (const dir of fs.readdirSync(ROOT)) {
    for (const f of fs.readdirSync(path.join(ROOT, dir))) if (f.endsWith('.md')) ids.push(f.replace(/\.md$/, ''));
  }
  // ONLY=파일 을 주면 그 파일에 한 줄에 하나씩 적힌 id 만 연다(전체를 통과한 뒤 바뀐 항목만 다시 볼 때).
  if (process.env.ONLY) {
    const only = new Set(fs.readFileSync(process.env.ONLY, 'utf8').split(/\s+/).filter(Boolean));
    ids.splice(0, ids.length, ...ids.filter((i) => only.has(i)));
  }
  const browser = await chromium.launch();
  const problems = [];
  // 탭 여럿이 목록을 나눠 연다(JOBS 로 개수를 바꾼다).
  let nextIndex = 0;
  const worker = async () => {
  const page = await browser.newPage({ viewport: { width: 390, height: 800 } });
  page.on('pageerror', (e) => problems.push('스크립트 오류: ' + e.message));
  while (nextIndex < ids.length) {
    const id = ids[nextIndex++];
    const res = await page.goto(`${BASE}/c/${id}/`, { waitUntil: 'domcontentloaded' });
    if (!res || res.status() !== 200) { problems.push(`${id}: HTTP ${res && res.status()}`); continue; }
    const info = await page.evaluate(() => {
      const text = document.querySelector('article.prose')?.innerText ?? '';
      // 수식(.katex)을 뺀 글. KaTeX 는 ⟦ 를 [ 두 개로 그리므로 "[[" 검사는 이것으로 한다.
      const art = document.querySelector('article.prose');
      let plain = '';
      if (art) {
        const c = art.cloneNode(true);
        c.querySelectorAll('.katex').forEach((k) => k.remove());
        plain = c.textContent;
      }
      return {
        katex: document.querySelectorAll('.katex-error').length,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
        rawBlock: /(^|\n):::/.test(text),
        rawLink: /\[\[[a-z0-9-]+/.test(plain),
        rawMath: (text.match(/\$[^$\n]{1,40}\$/g) || []).slice(0, 2),
        missing: document.querySelectorAll('a.wikilink.missing').length,
        head: (document.querySelector('h1')?.innerText ?? '') + ' ' + (document.querySelector('p.lead')?.innerText ?? ''),
        english: document.querySelectorAll('.box-english').length,
        wide: (() => { document.querySelectorAll('details').forEach((d) => { d.open = true; }); return [...document.querySelectorAll('.katex-display')].filter((e) => e.scrollWidth - e.clientWidth > 2).length; })(),
      };
    });
    if (info.katex) problems.push(`${id}: 수식 오류 ${info.katex}개`);
    if (info.overflow > 0) problems.push(`${id}: 휴대폰 폭(390px)에서 가로로 ${info.overflow}px 넘친다`);
    if (info.rawBlock) problems.push(`${id}: ":::" 가 그대로 보인다 (닫히지 않은 블록)`);
    if (info.rawLink) problems.push(`${id}: "[[" 가 그대로 보인다`);
    if (info.rawMath.length) problems.push(`${id}: 수식이 글자로 보인다 ${JSON.stringify(info.rawMath)}`);
    if (info.missing) problems.push(`${id}: 대상이 없는 링크 ${info.missing}개`);
    if (/[$\\]/.test(info.head)) problems.push(`${id}: 제목이나 요약에 수식이 글자로 보인다`);
    if (info.english !== 1) problems.push(`${id}: 영어 진술 상자가 ${info.english}개`);
    // 줄 수식이 상자보다 넓으면 가로로 밀어야 보인다. 오류는 아니므로 WIDE=1 일 때만 알린다(새 항목을 쓸 때 본다).
    if (process.env.WIDE && info.wide) console.log(`  (넓은 줄 수식) ${id}: ${info.wide}개`);
  }
  await page.close();
  };
  await Promise.all(Array.from({ length: Number(process.env.JOBS) || 3 }, worker));
  await browser.close();
  console.log(`항목 페이지 ${ids.length}개 확인`);
  if (problems.length) { console.log(problems.map((p) => '  - ' + p).join('\n')); process.exit(1); }
  console.log('문제 없음');
})();
