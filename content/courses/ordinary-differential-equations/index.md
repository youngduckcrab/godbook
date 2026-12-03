---
title: 상미분방정식 입문
title_en: Introduction to Ordinary Differential Equations
summary: 적분과 변수분리, 적분인자로 푸는 1계 방정식에서 시작해 연립 방정식의 존재와 유일성, 최대 해, 선형 연립 방정식과 기본해 행렬, n계 선형 방정식과 상수계수 방정식, 행렬 지수, 자율 방정식의 평형점과 안정성을 다룬다. 선택 공리를 쓰지 않고 증명 없이 새로 받아들이는 사실을 두지 않는다.
level: undergrad
order: 14
track: 해석
requires: [language-of-math, number-theory-intro, abstract-algebra, analysis-intro, topology-intro, riemann-integral, metric-spaces-and-completeness, series-and-power-series, complex-numbers, improper-integrals, multivariable-analysis, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, complex-linear-algebra, polynomials-fields-and-galois]
status: complete
---

미분방정식은 모르는 함수와 그 도함수 사이의 관계입니다. 거리공간과 완비성 강의는 피카르 정리로 초깃값 문제의 해가 짧은 구간에서 하나뿐임을 보였습니다. 이 강의는 거기서 출발해 해를 실제로 구하는 방법과, 해가 어디까지 정의되고 어떻게 움직이는지를 다룹니다. 먼저 적분, 변수분리, 적분인자로 푸는 1계 방정식을 보고, 여러 개의 모르는 함수가 얽힌 연립 방정식으로 넓혀 존재와 유일성, 해를 늘일 수 있는 데까지 늘인 최대 해를 증명합니다. 이어서 선형 연립 방정식과 기본해 행렬, n계 선형 방정식과 상수계수 방정식, 행렬 지수를 다룹니다. 끝으로 시각에 기대지 않는 자율 방정식의 평형점과 그 안정성을 정의하고, 한 변수 자율 방정식에서는 평형점 양쪽의 부호로 안정성을 판정하며, 상수계수 선형 연립 방정식과 n계 상수계수 방정식에서는 모든 해가 시간이 지나며 0 으로 가는지를 행렬이나 방정식의 특성다항식의 복소수 근의 실수부로 판정합니다.

내용은 Jiří Lebl 의 *Notes on Diffy Qs: Differential Equations for Engineers*(출처 항목 `lebl-diffyqs`)를 바탕으로 합니다. 이 책은 대부분의 정리를 증명 없이 진술하므로, 증명은 Gerald Teschl 의 *Ordinary Differential Equations and Dynamical Systems*(출처 항목 `teschl-ode-dynamical-systems`)와 같은 저자 Lebl 의 *Basic Analysis I*(출처 항목 `lebl-basic-analysis`)를 참고해 이 사이트의 도구로 씁니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 한 변수 방정식은 거리공간과 완비성 강의의 [[initial-value-problem-and-integral-equation|초깃값 문제의 해]]를 그대로 쓰고, 연립 방정식의 정의역은 곱집합 $\mathbb{R} \times \mathbb{R}^n$의 부분집합으로 둡니다.
