---
title: 자유군과 피복 공간
title_en: Free Groups and Covering Spaces
summary: 집합 위의 자유군과 생성원·관계로 군을 주는 표시, 자유곱과 융합곱, 자유군의 부분군을 다루고, 판 카펜 정리로 공간과 복합체의 기본군을 구하며, 기본군의 부분군으로 피복 공간을 분류하는 강의입니다.
level: undergrad
order: 41
track: 해석
requires: [language-of-math, number-theory-intro, linear-algebra, analysis-intro, abstract-algebra, group-actions-and-sylow, group-theory-2, combinatorics-and-graphs, topology-intro, topology-2, complex-numbers, complex-analysis, homotopy-and-fundamental-group, discrete-probability, mathematical-logic-intro, computability-and-incompleteness, polynomials-fields-and-galois, modules-over-euclidean-domains, category-theory-intro, matrix-groups-and-lie-algebras, simplicial-homology, simplicial-homology-2, metric-spaces-and-completeness, linear-algebra-3, multivariable-analysis, differential-geometry-of-curves, riemann-integral, linear-algebra-4, set-theory-size-order-choice, complex-linear-algebra]
status: in-progress
planned_units:
  - 자유곱과 융합곱
  - 판 카펜 정리
  - 복합체의 기본군
  - 피복의 분류
---

군을 주는 방법 가운데 하나는 생성하는 원소와 그 사이의 등식을 적는 것입니다. 이 강의는 등식을 하나도 적지 않은 군, 곧 자유군에서 시작합니다. 자유군의 원소는 글자를 늘어놓은 낱말이고, 군이면 늘 성립하는 상쇄 말고는 아무 등식이 없습니다. 여기에 등식을 더한 것이 군의 표시이고, 두 군을 등식 없이 나란히 놓은 것이 자유곱입니다.

기본군과의 관계는 두 방향입니다. 공간을 두 열린집합으로 나누면, 판 카펜 정리는 전체의 기본군을 두 조각의 기본군의 자유곱에서 등식을 더해 얻습니다. 거꾸로 공간의 기본군을 알면 그 부분군마다 피복 공간이 어떻게 대응하는지를 볼 수 있습니다. 강의 "호모토피와 기본군"에서 피복 사상은 원의 기본군을 구하는 도구였지만, 여기서는 피복 공간 자체를 기본군으로 읽습니다.

자유군과 표시에 관한 부분은 Macdonald 의 *Modern Algebra*(출처 항목 `macdonald-modern-algebra`), 형식 증명 저장소 mathlib4 의 자유군 파일(출처 항목 `mathlib4-free-groups`), Ilya Kapovich 와 Alexei Myasnikov 의 논문(출처 항목 `kapovich-myasnikov-stallings-foldings`)을 바탕으로 하고, 기본군과 피복 공간에 관한 부분은 Jesper M. Møller 의 강의록 *The fundamental group and covering spaces*(출처 항목 `moller-fundamental-group-covering-spaces`)를 바탕으로 합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택, 의존 선택을 쓰지 않습니다. 집합 $S$ 위의 자유군은 $F(S)$로 쓰고, 그 원소는 줄인 낱말입니다. 경로는 강의 "호모토피와 기본군"처럼 [[continuous-path|연속 경로]]이고, $\simeq$는 위상동형입니다.

추상대수와 군론 2 의 군, 부분군, 몫군, 준동형을 배웠다고 가정하고, 공간을 다루는 단원에서는 위상수학 입문과 위상수학 2, 강의 "호모토피와 기본군"을 배웠다고 가정합니다. 낱말을 다루는 곳에서는 수리논리 입문의 기호열을 씁니다. 자유군을 범주의 말로 옮기는 한 곳에서는 범주론 입문을 씁니다.
