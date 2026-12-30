---
title: 고전역학의 수학
title_en: Mathematics of Classical Mechanics
summary: 유한 개의 질점의 운동을 뉴턴 방정식의 해로 정의하고 수학의 정리만으로 다룬다. 에너지와 운동량과 각운동량의 보존, 케플러 문제의 완전한 풀이, 제약이 있는 운동과 라그랑주 역학, 평형점 둘레의 작은 진동, 움직이는 강체와 팽이를 증명과 함께 보고, 해밀턴 역학과 푸아송 괄호와 정준변환을 거쳐 적분가능계의 원환면과 작용–각 좌표에 이른다.
level: undergrad
order: 93
track: 해석
requires: [linear-algebra-2, spectral-graph-theory, language-of-math, series-and-power-series, complex-numbers, linear-algebra-4, complex-linear-algebra, linear-algebra, analysis-intro, topology-intro, linear-algebra-3, riemann-integral, polynomials-fields-and-galois, improper-integrals, multivariable-analysis, multivariable-analysis-2, ordinary-differential-equations, vector-calculus, differential-geometry-of-curves, differential-geometry-of-surfaces, matrix-groups-and-lie-algebras, differential-forms-and-stokes, dynamical-systems-intro, calculus-of-variations-intro, differential-topology-intro, metric-spaces-and-completeness, lebesgue-integration, topology-2, group-actions-and-sylow, modules-over-euclidean-domains, number-fields, geometry-of-numbers-intro, homotopy-and-fundamental-group]
status: in-progress
planned_units: []
---

고전역학은 힘이 주어졌을 때 물체가 어떻게 움직이는지를 다룹니다. 이 강의는 그 수학을 다룹니다. 질량은 양수, 자리는 $\mathbb{R}^3$의 점, 힘은 자리와 속도의 함수이고, 운동은 뉴턴 방정식의 해입니다. 뉴턴의 법칙이나 물체가 강체라는 가정은 정의의 조건으로 들어갑니다. 그래서 "각운동량이 보존된다", "궤도는 타원이다"는 관찰이 아니라 방정식에서 증명하는 정리입니다.

강의의 앞부분은 뉴턴 방정식에서 바로 시작합니다. 해가 언제까지 있는지를 정하고, 방정식을 풀지 않고도 알 수 있는 양인 에너지와 운동량과 각운동량을 찾습니다. 이 셋으로 두 물체의 문제를 끝까지 풀어 케플러의 법칙을 얻습니다. 이어서 구면이나 원에 매인 질점처럼 제약이 있는 운동을 라그랑주 역학으로 다루고, 평형점 둘레의 작은 진동을 고윳값으로 풀고, 움직이는 강체의 회전을 관성행렬과 오일러 방정식으로 적습니다.

뒷부분은 같은 운동을 자리와 운동량의 방정식으로 다시 적습니다. 해밀턴 방정식의 흐름이 부피를 보존한다는 것, 보존량을 푸아송 괄호로 찾는 법, 방정식의 꼴을 바꾸지 않는 좌표변환인 정준변환을 봅니다. 마지막으로 서로 푸아송 괄호가 $0$인 보존량이 자유도만큼 있는 경우를 봅니다. 그 값을 모두 정한 준위집합의 연결 성분이 콤팩트이고 그 점들에서 보존량들의 기울기가 독립이면, 그 위의 운동이 원환면 위의 일정한 회전이 된다는 것을 증명합니다.

변분법 입문에도 오일러–라그랑주 방정식, 뇌터의 정리, 해밀토니안이 나옵니다. 거기에서는 적분을 가장 작게 하거나 정류로 만드는 곡선을 찾는 것이 문제이고, 곡선의 두 끝이 주어집니다. 이 강의에서는 처음 자리와 속도가 주어진 운동이 문제이고, 작용이 가장 작은지는 묻지 않습니다. 변분법 입문의 결과는 필요한 곳에서 인용하고, 여기에서는 미지함수가 여럿이고 제약이 있는 경우와 $\mathbb{R}^3$의 운동을 다룹니다.

상미분방정식의 해의 존재와 유일성, 다변수 미분, 내적과 고윳값, $\mathbb{R}^3$의 외적과 회전을 배웠다고 가정합니다. 내용은 Brauner 의 강의록 *Analytical Mechanics and Field Theory*(출처 항목 `brauner-analytical-mechanics`)를 중심으로 하고, 적분가능계와 심플렉틱 기하의 강의록과 논문을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 베르트랑의 정리, 삼체 문제, 비홀로노미 제약, 코발렙스카야의 팽이, 섭동론과 KAM 이론, 심플렉틱 다양체 일반, 모멘트 사상, 에너지면 위의 측도를 쓰는 되돌아옴, 연속체입니다. 실제 행성이나 물체의 수치도 쓰지 않습니다.
