---
title: 중심극한정리
title_en: The Central Limit Theorem
summary: 서로 독립인 확률변수를 많이 더해 표준화하면 그 누적분포함수가 표준정규 누적함수로 수렴한다는 중심극한정리를 이산 확률공간 위에서 증명하는 강의입니다. 항을 하나씩 공정한 부호로 바꾸어 드무아브르–라플라스 정리로 옮기고, 린데베르그 조건과 상수를 밝힌 베리–에센 어림, 표본평균과 여러 분포에의 쓰임까지 다룹니다.
level: undergrad
order: 35
track: 해석
requires: [language-of-math, number-theory-intro, number-theory-3, analytic-number-theory-intro, linear-algebra, analysis-intro, linear-algebra-2, riemann-integral, improper-integrals, series-and-power-series, lebesgue-integration, combinatorics-and-graphs, group-actions-and-sylow, polynomials-fields-and-galois, discrete-probability, stirling-and-de-moivre-laplace, abstract-algebra]
status: in-progress
planned_units:
  - 매끄러운 시험함수
  - 하나씩 바꾸기와 중심극한정리
  - 린데베르그 조건
  - 스타인의 방법과 베리–에센 정리
  - 표본평균과 신뢰구간
  - 포아송, 순열, 기하분포의 정규 근사
---

공정한 동전을 여러 번 던져 앞면의 수를 세고 표준화하면, 그 확률은 표준정규 누적함수 $\Phi(x)$의 값에 가까워집니다. 이것이 드무아브르–라플라스 정리였습니다. 동전 대신 주사위를 던지거나, 값마다 확률이 제각각인 확률변수를 더하면 어떻게 될까요? 답은 같습니다. 같은 분포를 따르는 서로 독립인 확률변수를 많이 더해 표준화하면, 더한 것이 무엇이었든 분산이 있고 $0$이 아니기만 하면 그 누적분포함수는 모든 점에서 $\Phi(x)$로 수렴합니다. 이것이 중심극한정리이고, 이 강의의 목표입니다.

증명의 길은 린데베르그의 생각을 따릅니다. 합의 항을 하나씩 다른 확률변수로 바꾸어도 매끄러운 함수의 기댓값은 조금밖에 달라지지 않습니다. 여러 책은 정규분포를 갖는 확률변수로 바꾸지만, 이 사이트의 확률은 이산 확률공간 위에만 있고 그 위에는 그런 확률변수가 없습니다. 그래서 이 강의는 값이 $1$과 $-1$이고 확률이 $1/2$씩인 공정한 부호로 바꿉니다. 다 바꾸고 나면 남는 것은 동전 던지기의 합이고, 그 극한은 스털링 공식과 드무아브르–라플라스 정리 강의가 이미 계산해 두었습니다.

먼저 누적분포함수의 수렴이 무엇인지 정하고, 그것을 매끄러운 함수의 기댓값의 수렴으로 바꾸는 도구를 세웁니다. 이어서 같은 분포를 따르는 항의 중심극한정리, 분포가 서로 다른 항에 대한 린데베르그 조건, 차가 얼마나 작은지를 상수로 말하는 베리–에센 정리를 차례로 증명하고, 마지막 두 단원에서 표본평균과 신뢰구간, 포아송 분포와 순열과 기하분포에 씁니다.

내용은 Calvin Wooyoung Chin 의 *A Short and Elementary Proof of the Central Limit Theorem by Individual Swapping*(출처 항목 `chin-clt-individual-swapping`)과 Charles M. Grinstead 와 J. Laurie Snell 의 *Introduction to Probability* 9장(출처 항목 `grinstead-snell-introduction-to-probability`)을 바탕으로 하고, 단원마다 다른 논문을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 확률은 이산 확률공간 위에서만 말합니다. 하나의 이산 확률공간 위에는 동전을 끝없이 던지는 일을 담을 수 없으므로([[no-infinite-independent-family-on-discrete-space|이산 확률공간 위의 독립인 사건의 열]]), 극한 정리는 모두 자연수 $n$마다 확률공간이 따로 있는 꼴로 진술합니다. 분포수렴은 극한이 연속인 누적분포함수일 때만 정의합니다. 특성함수는 쓰지 않습니다.

이산 확률 강의와 스털링 공식과 드무아브르–라플라스 정리 강의를 배웠다고 가정합니다. 해석학에서는 해석학 입문의 극한과 연속, 리만 적분, 급수와 멱급수, 이상적분 강의의 이상적분을 씁니다. 그 밖에 빌리는 것은 항목마다 선행 항목으로 적습니다.
