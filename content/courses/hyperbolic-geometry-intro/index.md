---
title: 쌍곡기하 입문
title_en: Introduction to Hyperbolic Geometry
summary: 상반평면에 거리를 새로 주고 그 거리로 직선과 각, 삼각형과 넓이를 다시 세운다. 두 점의 거리를 식으로 정의하고 그것이 가장 짧은 곡선의 길이임을 보인 뒤, 거리를 보존하는 사상의 분류, 삼각법과 각의 합, 넓이의 공식을 증명한다. 끝으로 이산군의 디리클레 영역과 반사군이 상반평면을 다각형으로 채우는 것을 다룬다.
level: undergrad
order: 58
track: 해석
requires: [language-of-math, number-theory-intro, analysis-intro, topology-intro, linear-algebra, linear-algebra-2, linear-algebra-3, riemann-integral, metric-spaces-and-completeness, abstract-algebra, group-actions-and-sylow, group-theory-2, free-groups-and-covering-spaces, complex-numbers, complex-analysis, complex-analysis-3, complex-linear-algebra, matrix-groups-and-lie-algebras, p-adic-numbers, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, differential-geometry-of-curves, differential-geometry-of-surfaces, convexity-and-linear-programming, modular-forms-intro]
status: in-progress
planned_units:
  - 쌍곡 등거리사상
  - 각과 삼각형
  - 반평면과 볼록 다각형
  - 직선과 원과 호로사이클
  - 쌍곡 넓이
  - 이산군과 디리클레 영역
  - 반사군과 타일 깔기
---

자의 눈금이 자리마다 달라지는 평면을 생각해 봅시다. 아래쪽 끝에 가까울수록 눈금이 촘촘해서, 같은 간격도 아래에서 재면 길고 위에서 재면 짧습니다. 이런 자로 재면 두 점을 잇는 가장 짧은 길은 곧은 선분이 아니라 위로 휘어진 원호입니다. 이 강의는 상반평면에 이런 거리를 주고, 그 거리에서 직선, 각, 삼각형, 원, 넓이가 어떤 성질을 갖는지 처음부터 증명합니다.

상반평면은 허수부가 양수인 복소수의 집합이고, 복소해석 3 강의에서 원판과 함께 다루었습니다. 거리는 식으로 정의합니다. 그 거리가 삼각부등식을 만족한다는 것은 슈바르츠–픽 정리에서 나오고, 가장 짧은 곡선의 길이와 같다는 것은 첫 단원에서 증명합니다. 책에서는 상반평면에 이 거리를 준 것을 쌍곡평면이라 부릅니다. 이 강의에서는 상반평면과 그 거리라고 풀어서 말합니다.

첫 단원은 거리와 직선, 선분을 세우고 같은 거리를 단위 원판으로 옮깁니다. 둘째 단원은 거리를 보존하는 사상을 모두 찾아 종류를 나눕니다. 셋째 단원은 각을 정의하고 삼각형의 변과 각 사이의 등식을 얻습니다. 넷째 단원은 직선이 나누는 두 쪽과 볼록 다각형을, 다섯째 단원은 직선과 원, 호로사이클의 자리 관계를 다룹니다. 여섯째 단원은 넓이를 정의하고 삼각형의 넓이가 세 각으로 정해진다는 것을 보입니다. 일곱째 단원은 점들이 흩어지도록 움직이는 군과 그 군이 정하는 디리클레 영역을, 마지막 단원은 다각형의 변에서 뒤집기를 되풀이해 상반평면을 채우는 것을 다룹니다.

곡선과 그 위의 적분은 벡터 미적분 강의의 것을, 상반평면의 정칙 자기동형은 복소해석 3 강의의 것을 그대로 씁니다. 곡면의 미분기하 강의는 공간 안의 매개 곡면만 다루었으므로 그 정리를 이 강의의 근거로 쓰지 않습니다.

내용은 Anton Petrunin 의 *Euclidean plane and its relatives*(출처 항목 `petrunin-euclidean-plane`)와 Bruno Martelli 의 *An Introduction to Geometric Topology*(출처 항목 `martelli-geometric-topology`), Theodore Shifrin 의 *Differential Geometry*(출처 항목 `shifrin-differential-geometry`)를 바탕으로 하고, 공개된 논문과 형식 증명을 함께 봅니다. 출처와 정의나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 추상 곡면과 리만 계량, 3차원 쌍곡공간, 콤팩트 곡면의 균일화, 변을 짝지어 붙이는 일반 다각형 정리는 다루지 않습니다. 평행선에 관한 공준이 다른 공준에서 나오지 않는다는 것은 책의 말로만 전하고 이 강의의 정리로 적지 않습니다.
