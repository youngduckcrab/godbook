---
title: 이상적분
title_en: Improper Integrals
summary: 한쪽 극한과 무한대에서의 극한, 무한대로의 발산과 단조함수, 코시의 평균값 정리와 로피탈의 법칙, 아벨의 극한 정리, 이상적분과 그 수렴 판정, 적분 판정법과 감마함수, 리만 합과 메시.
level: undergrad
order: 10
track: 해석
requires: [language-of-math, number-theory-intro, linear-algebra, analysis-intro, topology-intro, riemann-integral, metric-spaces-and-completeness, series-and-power-series]
status: in-progress
planned_units:
  - 한쪽 극한과 무한대에서의 극한
  - 무한대로의 발산과 단조함수
  - 코시의 평균값 정리, 로피탈의 법칙, 아벨의 극한 정리
  - 이상적분
  - 이상적분의 수렴 판정
  - 적분 판정법과 감마함수
  - 리만 합과 메시
---

해석학 입문은 함수의 극한을 정의역의 집적점에서만 정의했고, 리만 적분은 닫힌구간 위의 유계함수에만 정의했습니다. 이 강의는 그 둘을 넓힙니다. 먼저 한쪽에서만 다가가는 극한과 변수가 한없이 커질 때의 극한, 함수가 무한대로 발산한다는 것을 정의하고, 단조함수의 한쪽 극한과 함수의 극한에 대한 코시 판정법을 봅니다. 이어서 코시의 평균값 정리와 로피탈의 법칙, 멱급수가 수렴 구간의 끝점에서 연속이라는 아벨의 극한 정리를 다룹니다. 그 도구로 구간의 끝에서 함수가 유계가 아니거나 구간이 유계가 아닐 때의 적분인 이상적분을 정의하고, 그 수렴 판정, 급수의 적분 판정법과의 관계, 감마함수를 봅니다. 끝으로 표본점으로 정하는 리만 합과 분할의 메시로 리만 적분을 다시 봅니다.

내용은 Jiří Lebl 의 *Basic Analysis I: Introduction to Real Analysis, Volume I*(출처 항목 `lebl-basic-analysis`)의 3.1.4절, 3.4–3.6절, 4.2절, 5.1절, 5.4–5.5절과 William F. Trench 의 *Introduction to Real Analysis*(출처 항목 `trench-real-analysis`)의 2.1–2.4절, 3.1–3.2절, 3.4절, 4.1절, 4.3절, 4.5절을 바탕으로 합니다. 출처가 증명을 연습문제나 독자에게 맡긴 것은 직접 증명하고, 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없습니다. 선택 공리와 가산 선택을 쓰지 않습니다. 그래서 "모든 수열에서 함숫값의 수열이 수렴하면 함수도 수렴한다"는 방향의 판정은 쓰지 않고, 함수의 극한은 $\varepsilon$–$\delta$로 직접 보입니다. 기호 $\lim$은 극한이 실수로 있을 때에만 쓰고, 무한대로 발산하는 것에는 쓰지 않으며 "무한대로 발산한다"고 말로 씁니다. 기호 $\lim_{x \to c^-}$, $\lim_{x \to \infty}$의 $c^-$, $\infty$는 실수가 아니라 기호의 일부입니다.

"수학의 언어"의 1단원부터 9단원까지와 해석학 입문, 위상수학 입문, 리만 적분, 거리공간과 완비성, 급수와 멱급수 전체를 배웠다고 가정합니다. 그 강의들이 빌린 정수론 입문 1단원의 [[well-ordering-principle|정렬 원리]]와 선형대수 1단원의 [[real-number-arithmetic|실수의 계산 법칙]]도 씁니다.
