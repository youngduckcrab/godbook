// 빌드한 사이트에서 그림이 있는 항목을 열어 막대마다 양 끝까지 움직여 본다. 넘침, 글꼴, 수식 오류, 잘못된 수도 본다.
// 쓰는 법: (npx astro preview --port 4321 &) && node scripts/fig-browser.cjs <나올 폴더> [이름 …]   이름을 빼면 모두. 폴더에 light-N.png, dark-N.png(열다섯 개씩)를 남긴다.
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const BASE = process.env.SITE_URL || 'http://localhost:4321/godbook'; const [dir, ...names] = process.argv.slice(2);
const ids = names.length ? names : fs.readdirSync(path.join(__dirname, '../src/figures')).map((f) => f.replace('.mjs', ''));
(async () => {
  const b = await chromium.launch(); let fail = 0;
  await Promise.all([[390, 'light'], [1000, 'dark']].map(async ([w, scheme]) => {
    const p = await b.newPage({ viewport: { width: w, height: 900 }, colorScheme: scheme }); let errs = []; p.on('pageerror', (e) => errs.push(e.message)); const shots = [];
    for (const id of ids) {
      errs = []; await p.goto(`${BASE}/c/${id}/`, { waitUntil: 'networkidle' }); await p.addStyleTag({ content: 'header{position:static!important}' });
      const f = p.locator('figure.fig').first(); const svg = () => p.locator('figure.fig > svg').first().innerHTML(); const sl = f.locator('input'); const bad = [];
      for (let j = 0; j < await sl.count(); j++) {
        const q = sl.nth(j); const before = await svg(); let moved = false; if (!await q.isVisible()) bad.push(`막대 ${j + 1} 이 안 보인다`); await q.focus();
        for (const key of ['ArrowRight', 'End', 'Home']) { await p.keyboard.press(key); const now = await svg(); if (now !== before) moved = true; if (/NaN|undefined|Infinity/.test(now)) bad.push(`막대 ${j + 1} ${key}: 잘못된 수`); }
        if (!moved) bad.push(`막대 ${j + 1} 을 움직여도 그대로이다`);
        await q.evaluate((e) => { e.value = e.defaultValue; e.dispatchEvent(new Event('input', { bubbles: true })); });
      }
      const o = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, k: document.querySelectorAll('figure .katex-error').length }));
      if (o.over > 0) bad.push(`가로로 ${o.over}px 넘친다`); if (o.k) bad.push('수식 오류'); bad.push(...errs);
      if (bad.length) { fail = 1; console.log(w, id, bad.join(' / ')); }
      shots.push((await f.screenshot()).toString('base64'));
    }
    const q = await b.newPage({ viewport: { width: w === 390 ? 1800 : 2100, height: 800 } });
    for (let i = 0; i < shots.length; i += 15) { await q.setContent(`<div style="display:flex;flex-wrap:wrap;align-items:flex-start;gap:6px">${shots.slice(i, i + 15).map((s) => `<img width=${w === 390 ? 350 : 410} src="data:image/png;base64,${s}">`).join('')}</div>`); await q.screenshot({ path: path.join(dir, `${scheme}-${i / 15 + 1}.png`), fullPage: true }); }
  }));
  await b.close(); console.log(`그림 ${ids.length}개 확인: ${fail ? '문제 있음' : '문제 없음'}`); process.exit(fail);
})();
