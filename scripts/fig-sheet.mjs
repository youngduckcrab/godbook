// 그림을 한 장에 모아 눈으로 본다(빌드 없이 몇 초). 조작 범위의 끝과 사이 값에서 그리기가 깨지지 않는지도 확인한다.
// 쓰는 법: node scripts/fig-sheet.mjs <나올 그림.png> <이름> '<이름>{"n":3}' …      (값을 적지 않으면 처음 값)
//   DARK=1 이면 어두운 화면. 칸 하나가 휴대폰(390px)에서 보이는 크기이다. SCALE=2 이면 두 배로 선명하다.
import fs from 'node:fs'; import path from 'node:path'; import { createRequire } from 'node:module'; import { pathToFileURL } from 'node:url';
const ROOT = path.resolve(import.meta.dirname, '..'); const read = (f, e) => fs.readFileSync(path.join(ROOT, f), e);
const { chromium } = createRequire(import.meta.url)('playwright'); const [out, ...args] = process.argv.slice(2);
const font = (n, s) => `@font-face{font-family:${n};src:url(data:font/woff2;base64,${read(`node_modules/katex/dist/fonts/${n}-${s}.woff2`).toString('base64')})}`;
const load = async (n) => (await import(pathToFileURL(path.join(ROOT, 'src/figures', `${n}.mjs`)).href)).default;
const BAD = /NaN|undefined|Infinity/; const seen = new Set(); let html = ''; let fail = 0;
for (const a of args) {
  const [, name, json] = a.match(/^([a-z0-9-]+)(\{.*\})?$/); const fig = await load(name); const cs = fig.controls ?? [];
  const init = Object.fromEntries(cs.map((c) => [c.name, c.value])); const show = JSON.parse(json ?? '{}');
  if (!seen.has(name)) { // 그림마다 한 번: check() 와, 조작 값의 양 끝·처음 값·아무 값의 모든 짝
    seen.add(name); const t0 = performance.now(); let msg = '';
    try { fig.check?.(); } catch (e) { msg += ` check 실패: ${e.message}`; }
    const t1 = performance.now(); let slow = 0; let size = 0; let sets = [{}];
    const pick = (c) => [...new Set([c.min, c.value, c.max, ...[0.13, 0.5, 0.77].map((r) => c.min + Math.round(((c.max - c.min) * r) / c.step) * c.step)])].map((x) => +x.toFixed(6));
    for (const c of cs) sets = sets.flatMap((s) => pick(c).map((x) => ({ ...s, [c.name]: x })));
    for (const s of sets) { const t = performance.now(); let g = ''; try { g = fig.draw(s); } catch (e) { msg += ` draw 실패 ${JSON.stringify(s)}: ${e.message}`; break; } slow = Math.max(slow, performance.now() - t); size = Math.max(size, g.length); if (BAD.test(g)) { msg += ` 잘못된 수 ${JSON.stringify(s)}`; break; } }
    for (const c of cs) { const k = (c.value - c.min) / c.step; if (Math.abs(k - Math.round(k)) > 1e-6) msg += ` ${c.name} 의 처음 값이 눈금 위에 없다`; }
    if (msg) fail = 1;
    console.log(`${name}: ${msg || '통과'} · check ${Math.round(t1 - t0)}ms · 그리기 가장 느린 것 ${Math.round(slow)}ms · 가장 큰 것 ${Math.round(size / 1024)}KB`);
  }
  html += `<div style="width:350px;padding:0 4px"><div style="font:11px monospace;color:#888">${name} ${json ?? ''}</div><figure class="fig"><svg viewBox="0 0 360 ${fig.height}">${fig.draw({ ...init, ...show })}</svg></figure></div>`;
}
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1430, height: 600 }, colorScheme: process.env.DARK ? 'dark' : 'light', deviceScaleFactor: +(process.env.SCALE ?? 1) });
await p.setContent(`<style>${font('KaTeX_Math', 'Italic')}${font('KaTeX_Main', 'Regular')}${read('src/styles/global.css', 'utf8')}</style><div style="display:flex;flex-wrap:wrap;align-items:flex-start">${html}</div>`);
await p.waitForTimeout(400);
// 글자가 그림 밖으로 나가거나 서로 겹치는 곳을 알린다(겹침은 눈으로 확인할 후보이다).
for (const l of await p.evaluate(() => [...document.querySelectorAll('figure > svg')].flatMap((s) => { const o = s.getBoundingClientRect(); const ts = [...s.querySelectorAll('text')].map((t) => [t.textContent.replace(/\u200b/g, ''), t.getBoundingClientRect()]).filter(([t]) => t.trim()); const who = s.closest('div').firstChild.textContent; const r = []; ts.forEach(([t, q], i) => { if (q.left < o.left - 1 || q.right > o.right + 1 || q.top < o.top - 2 || q.bottom > o.bottom + 2) r.push(`${who}: "${t}" 가 그림 밖으로 나간다`); for (const [u, w] of ts.slice(i + 1)) if (Math.min(q.right, w.right) - Math.max(q.left, w.left) > 2 && Math.min(q.bottom, w.bottom) - Math.max(q.top, w.top) > 5) r.push(`${who}: "${t}" 와 "${u}" 가 겹친다`); }); return r.slice(0, 8); }))) console.log(l);
await p.screenshot({ path: out, fullPage: true }); await b.close(); process.exit(fail);
