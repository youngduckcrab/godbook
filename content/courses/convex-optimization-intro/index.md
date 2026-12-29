---
title: 볼록 최적화 입문
title_en: Introduction to Convex Optimization
summary: 볼록함수를 볼록집합 위에서 가장 작게 만드는 문제를 다루는 강의입니다. 부분기울기와 켤레함수, 라그랑주 쌍대와 KKT 조건으로 최소점을 알아보고, 경사하강법과 가속, 근접 사상, 뉴턴 방법과 내점법이 몇 걸음 만에 최솟값에 가까워지는지 증명한 뒤 준정부호 계획에 씁니다.
level: undergrad
order: 80
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, riemann-integral, improper-integrals, series-and-power-series, linear-algebra, linear-algebra-2, linear-algebra-3, topology-intro, metric-spaces-and-completeness, multivariable-analysis, multivariable-analysis-2, differential-forms-and-stokes, convexity-and-linear-programming, ramsey-and-probabilistic-method, graph-theory-2, spectral-graph-theory, combinatorics-and-graphs, number-theory-3, complex-numbers, differential-geometry-of-surfaces, numerical-analysis-intro]
status: in-progress
planned_units:
  - 켤레함수와 펜셸 쌍대
  - 라그랑주 쌍대와 KKT 조건
  - 경사하강법과 가속
  - 부분기울기법과 근접 사상
  - 뉴턴 방법과 내점법
---

안개가 낀 산에서 가장 낮은 곳을 찾아 내려간다고 해 봅시다. 보이는 것은 발밑의 기울기뿐입니다. 산에 골짜기가 여럿이면 내려가다 멈춘 곳이 가장 낮은 곳인지 알 수 없습니다. 그런데 땅의 모양이 그릇처럼 볼록하면 더 내려갈 데가 없는 곳이 곧 가장 낮은 곳입니다. 이 강의는 이 차이를 정리로 적고, 기울기만 보고 걷는 방법이 몇 걸음 만에 바닥에 얼마나 가까워지는지를 증명합니다.
