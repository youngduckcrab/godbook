---
title: 다변수 해석학 2
title_en: Multivariable Analysis II
summary: 고계 편도함수와 이계 테일러 정리, 극값의 이계 판정법, k번 연속미분가능한 사상의 역함수 정리와 음함수 정리를 다루고, ℝⁿ 의 상자 위의 리만 적분, 푸비니 정리, 부피가 0 인 집합과 조르당 가측 집합, 영집합과 리만–르베그 판정, 선형사상과 부피, 변수 바꾸기 정리로 나아간다. 선택 공리를 쓰지 않고 증명 없이 새로 받아들이는 사실을 두지 않는다.
level: undergrad
order: 13
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, topology-intro, riemann-integral, metric-spaces-and-completeness, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, series-and-power-series, improper-integrals, multivariable-analysis, combinatorics-and-graphs, lebesgue-integration]
status: in-progress
planned_units:
  - 조르당 가측 집합과 그 위의 적분
  - 선형사상과 부피
  - 변수 바꾸기 정리
---

다변수 해석학 강의는 $\mathbb{R}^n$의 열린집합 위의 사상을 전미분으로 어림하고, 역함수 정리와 음함수 정리를 증명하고, 곱집합 $\mathbb{R} \times \mathbb{R}$의 직사각형 위에서 리만 적분을 했습니다. 이 강의는 그 다음입니다. 앞부분은 미분입니다. 이계 편도함수를 모은 헤세 행렬로 함수를 이차식까지 어림하는 이계 테일러 정리와 극값의 이계 판정법을 증명하고, 편도함수를 여러 번 할 수 있는 함수에 대해 역함수 정리와 음함수 정리가 그 매끄러움을 지킨다는 것을 봅니다. 뒷부분은 적분입니다. $\mathbb{R}^n$의 상자 위에서 다르부 합으로 리만 적분을 정의하고, 푸비니 정리, 부피가 $0$인 집합과 조르당 가측 집합 위의 적분, 영집합과 리만–르베그 판정, 선형사상이 바꾸는 부피를 거쳐 변수 바꾸기 정리를 증명합니다.

내용은 Jiří Lebl 의 *Basic Analysis II*(출처 항목 `lebl-basic-analysis-2`)의 8·10장과 William F. Trench 의 *Introduction to Real Analysis*(출처 항목 `trench-real-analysis`)의 5–7장을 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳, 출처의 오식은 각 항목의 출처 메모에 적습니다.

다변수 해석학 강의의 약속을 그대로 따릅니다. $\mathbb{R}^n$은 $\{1, \dots, n\}$에서 $\mathbb{R}$로의 함수의 집합이고, $\mathbb{R}$과 $\mathbb{R}^1$, $\mathbb{R} \times \mathbb{R}$와 $\mathbb{R}^2$처럼 서로 다른 집합을 같은 것으로 보지 않습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 편도함수가 모두 $0$인 점에 따로 이름을 두지 않고, 여러 번 연속미분가능한 함수에도 기호를 두지 않고 말로 씁니다.

"수학의 언어", 정수론 입문, 해석학 입문, 위상수학 입문, 리만 적분, 거리공간과 완비성, 선형대수, 선형대수 2–4, 급수와 멱급수, 다변수 해석학을 배웠다고 가정합니다. 조합론과 그래프 이론 강의에서는 유한집합 위의 실수의 합을 다루는 [[sum-over-a-finite-set|유한집합 위의 합]] 항목 하나를, 이상적분 강의에서는 구간의 분할의 [[mesh-of-a-partition|분할의 메시]] 항목 하나를 빌립니다. 6단원은 르베그 적분과 측도론 강의의 1단원(집합열, 짝짓기, 유리수의 열거, $[0, \infty]$의 합)과 7단원(실수의 영집합, 점에서의 진동, 리만–르베그 판정)을 먼저 읽는다고 가정합니다.
