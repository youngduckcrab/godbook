---
title: 1계 방정식과 보존법칙
title_en: First-Order Equations and Conservation Laws
summary: 1계 편미분방정식을 푸는 방법을 모아, 저마다 언제 쓰고 어떻게 계산하며 어디서 막히는지를 다룹니다. 특성곡선과 포락면에서 시작해 충격파가 생긴 뒤의 약한 해와 엔트로피 해, 파면 추적, 호프–랙스 공식, 점성해, 얕은 물 방정식, 유한부피법까지 나아가고, 해의 존재와 유일성과 근삿값의 오차를 증명하는 강의입니다.
level: grad
order: 113
track: 해석
requires: [combinatorics-and-graphs, discrete-probability, complex-numbers, heat-equation, hyperbolic-geometry-intro, fourier-transform-and-zeta, differential-geometry-of-surfaces, language-of-math, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, complex-linear-algebra, riemann-integral, improper-integrals, metric-spaces-and-completeness, series-and-power-series, multivariable-analysis, multivariable-analysis-2, differential-topology-intro, lebesgue-integration, ordinary-differential-equations, convexity-and-linear-programming, convex-optimization-intro, calculus-of-variations-intro, control-theory-intro, mathematical-statistics-intro, partial-differential-equations, sobolev-spaces-intro, numerical-analysis-intro]
status: in-progress
planned_units: [방법 고르기]
---

신호등이 빨간불로 바뀌면 달려오던 차들이 차례로 멈춥니다. 멈춘 차와 달리는 차의 경계는 길을 거슬러 뒤로 움직입니다. 차는 앞으로만 가는데 경계는 뒤로 갑니다. 차의 밀도를 자리와 시각의 함수로 보고 차가 생기거나 없어지지 않는다는 사실만 적으면 1계 편미분방정식 하나를 얻고, 그 경계는 해가 끊기는 자리로 나타납니다. 해가 끊기는데 방정식을 만족한다는 말은 무슨 뜻일까요?

이 강의는 1계 방정식을 푸는 방법을 여럿 갖춥니다. 방법마다 어떤 방정식과 어떤 자료에 쓸 수 있는지, 어떤 순서로 계산하는지, 어느 걸음에서 막히는지를 적고 예를 처음부터 끝까지 풉니다. 그리고 얻은 것이 해라는 것과 해가 그것뿐이라는 것을 증명합니다.

아홉 단원으로 이루어집니다. 첫 단원은 특성곡선과 포락면으로 매끄러운 해를 구하고, 그 해가 끊기는 자리를 찾습니다. 둘째 단원은 보존법칙에서 기울기가 폭발하는 시각을 계산하고, 끊긴 함수까지 품는 약한 해를 정합니다. 약한 해는 하나로 정해지지 않으므로 셋째 단원이 엔트로피 조건을 더해 유일성을 증명합니다. 넷째 단원은 계단 모양 자료의 해를 이어 붙여 일반 자료의 해가 있다는 것을 보입니다. 다섯째 단원은 해를 최솟값으로 적는 호프–랙스 공식과 랙스–올레이닉 공식을 세우고, 그것으로 긴 시간 뒤의 모양을 구합니다. 여섯째 단원의 주제는 점성입니다. 작은 점성을 넣었다가 없애는 극한을 계산하고, 미분할 수 없는 함수를 해밀턴–야코비 방정식의 해로 받아들이는 점성해를 다룹니다. 일곱째 단원은 미지함수가 둘 이상인 방정식으로 넘어가 댐이 무너진 뒤의 물을 계산하고, 여덟째 단원은 칸마다 평균을 고쳐 가는 유한부피법의 안정성과 오차를 증명합니다. 마지막 단원에서는 문제를 받았을 때 방법을 고르는 절차를 세우고, 같은 문제를 여러 방법으로 풀어 견줍니다.

이 강의는 강의 "편미분방정식 입문"의 첫 단원을 잇습니다. 거기서는 1계 선형 방정식과 버거스 방정식을 고전적 해의 뜻으로, 충격파가 생기기 전까지 풀었습니다. 여기서는 방정식을 비선형으로 넓히고 충격파가 생긴 뒤까지 갑니다. 해밀턴–야코비 방정식은 변분법과 역학과 제어 이론의 강의에도 나왔습니다. 그곳의 결과는 필요한 자리에서 인용하고, 이 강의는 해가 매끄럽지 않을 때를 맡습니다.

약한 해를 다루는 책은 대개 르베그 적분을 씁니다. 이 강의는 리만 적분만 쓰고, 그 대신 약한 해를 시각마다 적분할 수 있고 시각에 대하여 적분의 뜻으로 이어지는 유계함수 가운데에서 찾습니다. 존재 정리가 만드는 해가 모두 이 안에 들고, 유일성도 이 안에서 말합니다. 증명 없이 받아들이는 사실을 새로 두지 않으며, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다.

다변수의 미분과 역함수 정리, 상미분방정식의 해가 초깃값에 매끄럽게 기댄다는 정리를 배웠다고 가정합니다. 뒤로 가면 여러 변수의 리만 적분, 볼록함수와 그 켤레함수, 열핵도 씁니다. 내용은 Benoit Dionne 의 편미분방정식 책(출처 항목 `dionne-partial-differential-equations`), Alberto Bressan 의 보존법칙 글(`bressan-conservation-laws-past-and-future`), Michael Crandall, Hitoshi Ishii, Pierre-Louis Lions 의 점성해 글(`crandall-ishii-lions-users-guide`), David Ketcheson, Randall LeVeque, Mauricio del Razo 의 리만 문제 책(`ketcheson-leveque-delrazo-riemann-problems`), Robert Eymard, Thierry Gallouët, Raphaèle Herbin 의 유한부피법 책(`eymard-gallouet-herbin-finite-volume-methods`)을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

보존법칙은 공간의 차원이 하나이고 미지함수도 하나인 것을 중심으로 합니다. 연립방정식은 계수가 상수인 선형 방정식과 얕은 물 방정식만 다룹니다. 얕은 물의 해가 하나라는 말도 두 종류의 파로 이루어진 해 가운데에서만 합니다. 일반 연립방정식의 존재와 유일성, 글림의 방법, 공간의 차원이 둘 이상인 보존법칙의 이론은 이 강의의 범위 밖에 있습니다. 이계 방정식인 라플라스 방정식, 열방정식, 파동방정식은 저마다 다른 강의가 맡습니다.
