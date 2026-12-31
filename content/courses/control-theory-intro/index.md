---
title: 제어 이론 입문
title_en: Introduction to Control Theory
summary: 밖에서 넣는 입력으로 미분방정식의 해를 원하는 곳으로 보내는 문제를 다룬다. 선형계의 제어가능성과 관측가능성을 행렬의 계수로 판정하고, 되먹임으로 고윳값을 옮기고, 안정성을 계수만으로 가린다. 전달함수와 실현, 이차 비용의 최적제어와 칼만 여과기, 가장 짧은 시간의 제어를 거쳐 비선형 제어계의 국소 제어가능성에 이른다.
level: undergrad
order: 97
track: 해석
requires: [multivariable-analysis, analysis-intro, series-and-power-series, topology-intro, metric-spaces-and-completeness, improper-integrals, complex-numbers, polynomials-fields-and-galois, differential-fields-and-elementary-integration, riemann-integral, complex-analysis, modules-2, coding-theory, dynamical-systems-intro, differential-geometry-of-surfaces, multivariable-analysis-2, language-of-math, simplicial-homology-2, homotopy-and-fundamental-group, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, complex-linear-algebra, modules-over-euclidean-domains, matrix-groups-and-lie-algebras, ordinary-differential-equations, calculus-of-variations-intro, convexity-and-linear-programming, differential-topology-intro]
status: in-progress
planned_units:
  - 관측가능성과 쌍대성
  - 되먹임과 극배치
  - 안정성 판정
  - 전달함수와 상태공간 실현
  - 선형 이차 최적제어와 칼만 여과기
  - 시간최적 제어
  - 비선형 제어계
---

손바닥 위에 막대를 세우고 넘어지지 않게 하려면 손을 계속 움직여야 합니다. 막대의 운동은 미분방정식을 따르지만, 그 방정식에는 우리가 고르는 항이 하나 들어 있습니다. 손의 움직임입니다. 이렇게 밖에서 고를 수 있는 입력이 든 미분방정식을 제어계라 합니다. 미분방정식의 강의가 "처음 상태가 주어지면 어떻게 되는가"를 묻는다면, 이 강의는 "원하는 대로 되게 하려면 무엇을 넣어야 하는가"를 묻습니다.

앞의 세 단원은 선형계 $x' = Ax + Bu$를 다룹니다. 입력을 잘 고르면 어떤 상태에서든 어떤 상태로든 갈 수 있는지를 행렬 하나의 계수로 판정하고, 상태의 일부만 재어 나머지를 알아낼 수 있는지도 같은 방법으로 판정합니다. 두 물음은 행렬을 전치하면 서로 바뀝니다. 이어서 지금의 상태를 보고 입력을 정하는 되먹임을 씁니다. 제어할 수 있는 계에서는 되먹임으로 고윳값을 원하는 자리에 둘 수 있고, 상태를 다 재지 못해도 관측기로 추정한 값을 대신 쓸 수 있습니다.

가운데 단원들은 안정한지를 고윳값을 구하지 않고 가리는 법, 입력과 출력의 관계만 남긴 전달함수와 그것을 다시 상태의 방정식으로 바꾸는 실현을 다룹니다. 뒤의 단원들은 가장 좋은 입력을 찾습니다. 상태와 입력의 이차식으로 비용을 매기면 답은 리카티 방정식으로 정해지는 되먹임이고, 잡음이 섞인 측정에서 상태를 추정하는 칼만 여과기도 같은 방정식을 따릅니다. 입력의 크기가 제한되었을 때 가장 빨리 원점에 닿는 문제를 풀고, 마지막으로 비선형 제어계를 선형화와 리 괄호로 살펴봅니다.

입력은 조각마다 연속인 함수로 둡니다. 스위치를 켜고 끄는 입력을 다루기에는 넉넉하고, 적분은 리만 적분으로 충분합니다. 가측함수까지 넓혀야 하는 결과는 싣지 않습니다. 되먹임은 부호를 넣지 않고 $u = Kx$로 씁니다. 책에 따라 $u = -Kx$로 쓰므로 다른 글과 견줄 때에는 $K$의 부호를 살피기 바랍니다. 구체적인 수는 단위를 뗀 예시이고, 실제 장치의 값이 아닙니다.

선형대수학(직교 여공간, 양의 정부호 행렬, 케일리–해밀턴 정리, 복소수 고윳값)과 상미분방정식(행렬 지수, 선형계의 안정성)을 배웠다고 가정합니다. 내용은 Trélat 의 책 *Control in Finite and Infinite Dimension*(출처 항목 `trelat-control-in-finite-and-infinite-dimension`), Nguyen 의 강의록(`nguyen-control-theory-finite-dimensional`), Başar–Meyn–Perkins 의 강의록(`basar-meyn-perkins-control-system-theory`)을 중심으로 합니다. 진술이나 증명이 출처와 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 일반적인 폰트랴긴 최대원리, 일반적인 콤팩트 볼록집합으로 제한된 입력, 가측함수인 입력, 해밀턴–야코비–벨만 방정식, H∞ 제어, 하리토노프의 정리, 입력이 여럿일 때의 브루놉스키 표준형, 연속시간과 확률미분방정식의 칼만 여과기, 허수축 위의 극을 돌아가는 나이퀴스트 경로, 다양체 위의 초우의 정리, 비선형계의 관측가능성, 랴푸노프 정리의 역입니다.
