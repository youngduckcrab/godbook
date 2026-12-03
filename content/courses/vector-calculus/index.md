---
title: 벡터 미적분
title_en: Vector Calculus
summary: 닫힌구간 위의 연속미분가능한 곡선과 곡선열, 곡선의 길이와 함수의 선적분에서 시작해 벡터장의 선적분, 퍼텐셜과 경로 독립, 별 모양 열린집합 위의 푸앵카레 보조정리를 증명하고, 평면의 단순 영역 위의 그린 정리와 그 응용, 원과 원판으로 나아간다. 선택 공리를 쓰지 않고 증명 없이 새로 받아들이는 사실을 두지 않는다.
level: undergrad
order: 16
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, topology-intro, topology-2, riemann-integral, metric-spaces-and-completeness, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, series-and-power-series, improper-integrals, multivariable-analysis, multivariable-analysis-2, combinatorics-and-graphs, lebesgue-integration, complex-numbers]
status: in-progress
planned_units:
  - 벡터장의 선적분과 퍼텐셜
  - 경로 독립과 퍼텐셜
  - 별 모양 열린집합과 푸앵카레 보조정리
  - 그린 정리
  - 그린 정리의 응용
  - 원과 원판
---

다변수 해석학 강의와 다변수 해석학 2 강의는 $\mathbb{R}^n$의 열린집합 위의 사상을 전미분으로 어림하고, 상자와 조르당 가측 집합 위에서 리만 적분을 했습니다. 이 강의는 그 둘을 곡선 위에서 잇습니다. 닫힌구간에서 $\mathbb{R}^n$으로 가는 연속미분가능한 곡선과, 끝과 처음이 이어진 곡선들의 유한 열인 곡선열을 먼저 정하고, 곡선의 길이와 함수의 선적분을 정의합니다. 이어서 벡터장을 곡선을 따라 적분하는 선적분, 그 값이 곡선의 끝점에만 기대는 경로 독립, 그리고 벡터장이 어떤 함수의 기울기 벡터가 되게 하는 퍼텐셜을 다루고, 별 모양 열린집합에서는 회전이 없는 벡터장에 늘 퍼텐셜이 있다는 푸앵카레 보조정리를 증명합니다. 뒷부분은 평면의 세로 단순 영역과 가로 단순 영역 위에서 영역의 이중적분과 경계를 도는 선적분을 잇는 그린 정리와 그 응용이고, 마지막 단원은 사인과 코사인으로 원과 원판을 다룹니다.

내용은 Jiří Lebl 의 *Basic Analysis II*(출처 항목 `lebl-basic-analysis-2`)의 9·10장을 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

다변수 해석학 강의의 약속을 그대로 따릅니다. $\mathbb{R}^n$은 $\{1, \dots, n\}$에서 $\mathbb{R}$로의 함수의 집합이고, $\mathbb{R}$과 $\mathbb{R}^1$, $\mathbb{R} \times \mathbb{R}$와 $\mathbb{R}^2$처럼 서로 다른 집합을 같은 것으로 보지 않습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 곡선은 도함수가 $0$이 되는 점이 있어도 되고, 꺾인 곡선은 한 함수로 이어 붙이지 않고 곡선열로 다룹니다.

"수학의 언어", 정수론 입문, 해석학 입문, 위상수학 입문, 위상수학 2, 리만 적분, 거리공간과 완비성, 선형대수, 선형대수 2–4, 급수와 멱급수, 이상적분, 다변수 해석학, 다변수 해석학 2 를 배웠다고 가정합니다. 조합론과 그래프 이론, 르베그 적분과 측도론 강의는 다변수 해석학 2 가 빌린 항목을 거쳐 쓰고, 복소수 강의는 마지막 단원의 사인과 코사인에 씁니다.
