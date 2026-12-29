# 연습문제 작성자 공통 지시

docs/writing.md 의 "연습문제 파일" 절과 docs/conventions.md 를 처음부터 끝까지 읽고 그대로 따른다. 이미 있는 연습문제 파일 하나(예: content/exercises/number-theory-3/01-finite-continued-fractions.md)를 열어 꼴을 본다.

- 파일: content/exercises/<강의 id>/<단원 파일과 같은 이름>.md. 머리말은 그 예를 따르고 `written_by: Claude`(모델 이름 금지), `status: unreviewed` 로 둔다(지휘자가 확인 뒤 reviewed 로 바꾼다. source-checked 는 연습문제 스키마에 없다).
- 단원마다 5~8문제, 쉬운 것부터: (가) 정의를 쓰는 계산 (나) 짧은 증명 (다) 그 단원의 정리를 함께 쓰는 문제 (라) 반례나 가정이 필요함을 보이는 문제.
- 풀이는 그 단원까지의 항목(과 그 항목들이 빌리는 선행 강의의 항목)만 진술 번호로 인용한다. 인용할 때는 항목을 열어 실제 번호를 확인한다. 검사(scripts/check.mjs)가 뒤 단원과 선행이 아닌 강의로 가는 링크를 막는다.
- 모든 계산은 프로그램(분수 계산, sympy, mpmath)으로 다시 확인하고 스크립트를 스크래치패드에 남긴다.
- 그 단원 항목의 예시·반례·확인 질문과, 출처 책의 연습문제와 같은 문제는 쓰지 않는다. 대상이나 방법을 바꾼다. 발상이 겹치는 것은 머리말 sources 에 찾은 것만 적는다(부정 주장 "출처에 없다"는 쓰지 않는다).
- 받아들이는 사실을 새로 쓰지 않고 선택을 쓰지 않는다. 일반 문장은 경계값(n = 0, 1, 빈 경우)을 넣어 본다.
- 검사: `git worktree add --detach <스크래치패드 폴더> HEAD` 로 HEAD 를 꺼내 자기 파일만 얹어 `node scripts/check.mjs`(node_modules 는 심볼릭 링크). 자기 파일이 아닌 오류는 무시하고 보고에 적는다.
- 화면: worktree 의 astro dev(worktree 의 astro.config.mjs 에만 cacheDir: "./.astro-cache")와 Playwright 로 390px·1000px 에서 KaTeX 글꼴을 불러온 상태로 넘침을 잰다. node_modules 가 심볼릭 링크이면 dev 서버가 글꼴을 403 으로 막아 넘침이 없는 것처럼 나오므로, worktree 의 astro.config.mjs 에 `vite: { server: { fs: { strict: false } } }` 도 넣는다. 전체 빌드는 하지 않는다. 끝나면 자기 dev 서버를 끄고 worktree 를 지운다.
- 건드리지 말 것: 자기 연습문제 파일 말고는 아무것도. 항목에서 문제를 보면 고치지 말고 보고한다.
- 보고: 단원마다 문제 목록(종류, 인용한 번호), 계산 확인 결과, 바꾼 문제와 그 까닭, 겹침, 검사·화면 결과, 지휘자가 다시 해 볼 만한 계산 셋.
- 서로 독립인 읽기·검색·확인은 한 응답에 모아서 하고, 큰 파일은 필요한 줄만 읽는다. 응답 한 번마다 그때까지의 문맥 전부를 다시 읽는다.
