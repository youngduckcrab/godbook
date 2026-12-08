---
title: 복소해석 2
title_en: Complex Analysis II
summary: 원환 영역 위의 코시 정리와 코시 적분 공식에서 시작해 로랑 급수와 고립 특이점의 분류, 유수와 유수 정리, 유수로 하는 실적분, 편각 원리와 루셰 정리, 정칙함수의 열린 사상 정리를 다루는 강의입니다.
level: undergrad
order: 19
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, topology-intro, riemann-integral, metric-spaces-and-completeness, series-and-power-series, abstract-algebra, linear-algebra-2, complex-numbers, complex-analysis, improper-integrals]
status: in-progress
planned_units:
  - 로랑 급수
  - 고립 특이점
  - 유수와 유수 정리
  - 유수로 하는 실적분
  - 편각 원리, 루셰 정리, 열린 사상 정리
---

복소해석 강의는 코시 정리와 코시 적분 공식을 별 모양 열린집합, 곧 한 점에서 모든 점으로 가는 선분이 그 안에 드는 열린집합에서 증명했습니다. 원판에서 중심 한 점을 뺀 집합이나 두 원 사이의 고리 모양의 집합은 별 모양이 아니므로, 그런 집합 위에서 정칙인 함수, 예컨대 $1/z$나 $\exp(1/z)$는 그 강의의 정리로 다룰 수 없었습니다. 이 강의는 그런 집합, 곧 원환 영역에서 출발합니다.

다루는 범위는 다음과 같습니다. 먼저 원호 경로와 원 위의 적분을 쪼개는 방법을 세우고, 원환 영역을 부채꼴 조각으로 잘라 조각마다 원판의 코시 정리를 써서 원환 영역의 코시 정리와 코시 적분 공식을 증명합니다. 이어서 원환 영역 위의 정칙함수가 양의 거듭제곱과 음의 거듭제곱의 두 급수의 합, 곧 로랑 급수로 전개된다는 것을 보이고, 중심을 뺀 원판 위의 로랑 전개로 고립 특이점을 제거가능 특이점, 극, 진성 특이점으로 나눕니다. 그 위에서 유수를 정의하고 유수 정리를 증명한 뒤, 그것으로 실수 위의 적분을 계산합니다. 끝으로 정칙함수의 영점을 원 위의 적분으로 세는 편각 원리와 루셰 정리, 정칙함수의 열린 사상 정리를 증명합니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 앞 강의와 같이 $\mathbb{R} \subseteq \mathbb{C}$라고 쓰지 않고 실수는 $\iota$로 옮깁니다. 일반 영역의 코시 정리, 호모토피, 감는 수, 조르당 곡선 정리를 쓰지 않으므로 적분 경로는 원, 원호, 선분과 그것들로 된 경로열뿐이고, 원환 영역의 바깥 반지름은 늘 실수입니다. 극에는 "위수"를, 영점에는 앞 강의대로 "중복도"를 쓰고, 편각 원리는 영점만 세는 꼴로 진술합니다. 로랑 급수는 $0$부터의 급수와 $1$부터의 급수의 두 열로 쓰고 양쪽으로 무한한 합의 기호를 두지 않습니다. 복소 변수의 코사인과 사인은 앞 강의처럼 정의하지 않습니다.

내용은 Jiří Lebl 의 *Guide to Cultivating Complex Analysis*(출처 항목 `lebl-guide-complex-analysis`)와 Matthias Beck, Gerald Marchesi, Dennis Pixton, Lucas Sabalka 의 *A First Course in Complex Analysis*(출처 항목 `beck-first-course-complex-analysis`)를 바탕으로 합니다. 두 책은 원환 영역의 코시 정리를 감는 수나 호모토피로 증명하는데, 이 강의는 그 대신 부채꼴 조각과 원판의 코시 정리로 증명합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

복소해석 강의와 그 선행 강의, 그리고 실수 위의 적분을 계산하는 단원을 위해 이상적분 강의를 배웠다고 가정합니다.
