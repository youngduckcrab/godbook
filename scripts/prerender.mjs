// 본문(항목, 단원, 강의, 연습문제, 길잡이)을 여러 프로세스로 나눠 미리 HTML 로 만들어 .cache/html 에 둔다. astro build 는 그것을 읽는다.
// 본문·링크한 항목의 제목·플러그인·패키지가 그대로이면 다시 만들지 않는다. JOBS 로 프로세스 수를 바꾼다.
import { fork } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { CONTENT, loadConcepts, readMd, walk } from '../src/lib/content-index.mjs';
import { CACHE, cacheFile, renderBody } from '../src/lib/markdown.mjs';

const base = '/godbook'; // astro.config.mjs 의 base 와 같게 둔다(다르면 캐시를 못 찾아 느려질 뿐 결과는 맞다)
const titles = new Map(loadConcepts().map((c) => [c.id, c.data.title]));
const FILES = ['concepts', 'courses', 'exercises', 'guides'].flatMap((d) => walk(path.join(CONTENT, d), '.md'));

if (process.send) {
  process.on('message', async (i) => {
    const { body } = readMd(FILES[i]);
    const out = cacheFile(body, { titles, base });
    const tmp = `${out}.${process.pid}`;
    fs.writeFileSync(tmp, zlib.gzipSync(await renderBody(body, { titles, base }), { level: 1 }));
    fs.renameSync(tmp, out);
    process.send(i);
  });
  process.send('ready');
} else {
  fs.mkdirSync(CACHE, { recursive: true });
  const t0 = Date.now();
  const wanted = new Set();
  const todo = [];
  FILES.forEach((f, i) => {
    const out = cacheFile(readMd(f).body, { titles, base });
    if (!wanted.has(path.basename(out)) && !fs.existsSync(out)) todo.push(i);
    wanted.add(path.basename(out));
  });
  for (const f of fs.readdirSync(CACHE)) if (!wanted.has(f)) fs.rmSync(path.join(CACHE, f));
  const jobs = Math.min(Number(process.env.JOBS) || os.availableParallelism(), todo.length);
  let next = 0;
  await Promise.all(Array.from({ length: jobs }, () => new Promise((done, fail) => {
    const w = fork(new URL(import.meta.url).pathname);
    w.on('message', () => { if (next < todo.length) w.send(todo[next++]); else { w.disconnect(); done(); } });
    w.on('exit', (code) => { if (code) fail(new Error(`렌더 프로세스가 코드 ${code} 로 끝났다`)); });
  })));
  console.log(`본문 ${FILES.length}개 가운데 ${todo.length}개를 렌더했다 (${((Date.now() - t0) / 1000).toFixed(0)}초, 프로세스 ${jobs}개)`);
}
