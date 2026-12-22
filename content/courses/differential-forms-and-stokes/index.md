---
title: 미분형식과 스토크스 정리
title_en: Differential Forms and Stokes' Theorem
summary: 교대형식과 쐐기곱에서 시작해 ℝⁿ 의 열린집합 위의 미분형식과 외미분, 닫힌 형식과 푸앵카레 보조정리를 다루고, 상자에서 가는 사상인 입방체와 그 사슬 위의 적분으로 스토크스 정리를 증명한다. 이어서 면적분과 고전적 스토크스 정리, 발산 정리, 조화함수와 역제곱 벡터장의 유량으로 나아간다.
level: undergrad
order: 40
track: 해석
requires: [language-of-math, analysis-intro, linear-algebra, linear-algebra-2, linear-algebra-3, abstract-algebra, topology-intro, group-actions-and-sylow, polynomials-fields-and-galois, riemann-integral, metric-spaces-and-completeness, combinatorics-and-graphs, multivariable-analysis, multivariable-analysis-2, complex-numbers, vector-calculus, differential-geometry-of-curves, differential-geometry-of-surfaces]
status: in-progress
planned_units:
  - 미분형식과 외미분
  - 닫힌 형식과 푸앵카레 보조정리
  - 입방체 위의 적분
  - 스토크스 정리
  - 면적분과 고전적 스토크스 정리
  - 발산 정리
  - 조화함수와 역제곱 벡터장
---

미적분의 기본정리는 도함수를 구간에서 적분한 값이 두 끝점에서의 값의 차라고 말합니다. 평면의 그린 정리는 영역 위의 이중적분을 그 둘레를 도는 선적분으로 바꿉니다. 공간의 발산 정리와 고전적 스토크스 정리도 안쪽에서의 적분과 경계에서의 적분을 잇습니다. 이 강의의 목표는 이 정리들을 하나의 정리로 묶어 증명하는 것입니다.

하나로 묶으려면 "무엇을 적분하는가"를 먼저 정해야 합니다. 그 대상이 미분형식입니다. 미분형식은 점마다 교대형식, 곧 벡터 몇 개를 받아 부호 있는 부피를 재는 함수를 하나씩 정해 준 것입니다. 교대형식끼리는 쐐기곱으로 곱하고, 미분형식은 외미분으로 미분합니다. 그러면 스토크스 정리는 외미분한 형식을 안쪽에서 적분한 값과 원래 형식을 경계에서 적분한 값이 같다는 한 줄이 됩니다.

내용은 Lorenzo Sadun 의 강의록 *Lecture Notes on Differential Forms*(출처 항목 `sadun-differential-forms`)와 Evan Chen 의 *An Infinitely Large Napkin*(출처 항목 `chen-napkin`)의 미분형식 장을 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리를 쓰지 않습니다. 다양체와 1의 분할을 쓰지 않고, 닫힌 상자에서 $\mathbb{R}^n$으로 가는 사상과 그 유한한 형식적 합 위에서 적분합니다. $\mathbb{R}^n$은 $\{1, \dots, n\}$에서 $\mathbb{R}$로의 함수의 집합입니다. 교대형식의 곱은 늘 쐐기곱이라 부르고, $\mathbb{R}^3$의 두 벡터의 외적과 구별합니다.
