---
title: 마르코프 연쇄
title_en: Markov Chains
summary: 유한 개의 상태 위에서 전이행렬로 움직이는 마르코프 연쇄를 다룹니다. 확률행렬과 행렬열의 극한, 유한 시각의 경로 공간 위의 연쇄, 첫 도달, 흡수 연쇄, 정칙 연쇄와 에르고딕 연쇄의 극한, 평균 첫 도달 시간과 귀환 시간, 가역 연쇄와 그래프 위의 걷기를 차례로 다룹니다.
level: undergrad
order: 17
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, linear-algebra, linear-algebra-2, riemann-integral, series-and-power-series, linear-algebra-4, combinatorics-and-graphs, discrete-probability]
status: in-progress
planned_units:
  - 경로 공간과 마르코프 연쇄
  - 첫 도달
  - 흡수 연쇄
  - 정칙 연쇄
  - 에르고딕 연쇄
  - 평균 첫 도달 시간과 귀환 시간
  - 가역 연쇄와 그래프 위의 걷기
---

마르코프 연쇄는 유한 개의 상태 사이를 옮겨 다니는 과정으로, 다음 상태로 가는 확률이 지금의 상태에만 달려 있습니다. 이 확률들을 늘어놓은 전이행렬의 거듭제곱이 여러 단계 뒤의 확률을 주므로, 연쇄의 긴 시간의 모습은 행렬의 거듭제곱이 어디로 가는지의 문제가 됩니다.

내용은 Grinstead 와 Snell 의 *Introduction to Probability*(출처 항목 `grinstead-snell-introduction-to-probability`) 11장을 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

상태는 언제나 번호 $1, \dots, r$이고 확률벡터는 $1 \times r$ 행렬, 전이행렬은 행의 합이 $1$인 $r \times r$ 행렬입니다. 행렬의 수렴은 성분마다의 수렴으로 정합니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다.

"수학의 언어", 해석학 입문, 선형대수, 이산 확률을 배웠다고 가정합니다. 행렬의 거듭제곱은 선형대수 4, 유한집합의 최댓값은 리만 적분, 0부터 번호가 붙은 급수는 급수와 멱급수, 유한집합 위의 합은 조합론과 그래프 이론 강의의 항목을 빌립니다.
