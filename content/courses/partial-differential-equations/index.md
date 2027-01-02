---
title: 편미분방정식 입문
title_en: Introduction to Partial Differential Equations
summary: 1계 방정식의 특성곡선에서 시작해 구간과 실수 전체 위의 열방정식, 파동방정식, 원판과 다른 영역의 디리클레 문제와 푸아송 방정식을 고전적 해의 뜻으로 풀고, 해의 유일성을 최대 원리와 에너지로 증명한 뒤 정사각형의 라플라시안 고윳값과 디리클레 원리를 다루는 강의입니다.
level: undergrad
order: 50
track: 해석
requires: [language-of-math, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, metric-spaces-and-completeness, series-and-power-series, improper-integrals, complex-numbers, complex-analysis, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, ordinary-differential-equations, fourier-series, fourier-transform-and-zeta, combinatorics-and-graphs, stirling-and-de-moivre-laplace, information-theory-intro, differential-geometry-of-surfaces, discrete-probability, hilbert-spaces-intro]
status: complete
planned_units: []
---

상미분방정식의 해는 변수 하나의 함수였습니다. 막대의 온도나 줄의 모양은 자리와 시각에 함께 달려 있으므로 변수가 둘인 함수이고, 그것이 따르는 법칙은 자리에 대한 편도함수와 시각에 대한 편도함수를 잇는 방정식입니다. 이런 방정식이 편미분방정식입니다. 이 강의는 그 가운데 가장 기본이 되는 열방정식, 파동방정식, 라플라스 방정식을 풀고, 푼 것이 정말로 해인지와 해가 그것뿐인지를 증명합니다.

일곱 단원으로 이루어집니다. 첫 단원은 해의 뜻을 정하고, 급수나 적분으로 적은 함수를 편미분하는 정리를 준비한 뒤 특성곡선으로 1계 방정식을 풉니다. 둘째와 셋째 단원은 구간과 실수 전체 위의 열방정식을, 넷째 단원은 파동방정식을 다룹니다. 다섯째 단원은 원판의 경계에서 값을 정해 준 조화함수를 푸아송 핵으로 만들고, 여섯째 단원은 직사각형과 반평면, 그리고 오른쪽 변이 $0$이 아닌 푸아송 방정식으로 넘어갑니다. 마지막 단원은 정사각형에서 라플라시안의 고윳값을 구하고, 디리클레 문제의 해가 에너지를 가장 작게 하는 함수라는 것을 다룹니다.

이 강의에서 해는 언제나 **고전적 해**입니다. 방정식은 열린집합에서, 방정식에 나오는 편도함수가 있고 연속일 때 성립한다고 말하고, 초기 조건과 경계 조건은 그 경계까지 연속인 함수의 값으로 말합니다. 그래서 정리마다 정의역과 매끄러움을 되풀이해 적습니다. 편도함수는 $\partial_1 u$, $\partial_1\partial_1 u$로 쓰고, 라플라시안은 미분형식과 스토크스 정리 강의처럼 $\operatorname{lap} u$로 씁니다. 조화함수, 푸리에 급수, 가우스 핵은 앞 강의의 것을 그대로 인용합니다.

내용은 Benoit Dionne 의 강의록 *Partial Differential Equations*(출처 항목 `dionne-partial-differential-equations`), William F. Trench 의 *Elementary Differential Equations with Boundary Value Problems*(출처 항목 `trench-differential-equations-bvp`), Jiří Lebl 의 *Notes on Diffy Qs*(출처 항목 `lebl-diffyqs`)와 *Guide to Cultivating Complex Analysis*(출처 항목 `lebl-guide-complex-analysis`)를 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 약해와 초함수, 일반 영역의 디리클레 문제, 공간의 차원이 둘 이상인 열방정식과 파동방정식, 충격파가 생긴 뒤의 해, 이계 방정식의 분류의 일반론은 다루지 않습니다. 이 가운데 약해는 뒤의 강의 "약해와 소볼레프 공간 입문"이, 일반 영역의 디리클레 문제는 뒤의 강의 "라플라스 방정식과 푸아송 방정식"이 다룹니다. 공간의 차원이 둘 이상인 열방정식과 파동방정식은 뒤의 강의 "열방정식"과 "파동방정식"에, 충격파가 생긴 뒤의 해는 뒤의 강의 "1계 방정식과 보존법칙"에 있습니다.
