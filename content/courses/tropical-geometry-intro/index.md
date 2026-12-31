---
title: 열대기하 입문
title_en: Introduction to Tropical Geometry
summary: 덧셈을 최솟값으로, 곱셈을 덧셈으로 바꾼 계산에서 다항식과 행렬과 곡선을 다시 본다. 열대 다항식의 인수분해, 최단 경로와 배정 문제, 값매김 체와 퓌죄 급수, 뉴턴–퓌죄 정리와 카프라노프 정리, 쌍대 분할과 열대 베주 정리, 네 점 정리와 나무 거리, 그래프의 리만–로흐 정리를 증명과 함께 다룬다.
level: undergrad
order: 94
track: 대수
requires: [group-actions-and-sylow, computational-complexity-intro, language-of-math, abstract-algebra, linear-algebra, linear-algebra-3, analysis-intro, topology-intro, riemann-integral, improper-integrals, multivariable-analysis, multivariable-analysis-2, combinatorics-and-graphs, convexity-and-linear-programming, convex-polytopes-and-lattice-points, additive-combinatorics-intro, number-theory-intro, linear-algebra-2, complex-linear-algebra, lebesgue-integration, group-theory-2, modules-over-euclidean-domains, graph-theory-2, random-walks-and-electric-networks, complex-numbers, polynomials-fields-and-galois, linear-algebra-4, representation-theory-of-finite-groups, commutative-algebra-intro, p-adic-numbers, elliptic-curves-intro, model-theory-intro]
status: in-progress
planned_units:
  - 열대 반환과 한 변수 열대 다항식
  - 열대 행렬과 최단 경로
  - 배정 문제와 열대 볼록성
  - 값매김 체와 퓌죄 급수
  - 열대 초곡면과 정칙 분할
  - 평면 열대 곡선
  - 나무 거리와 열대 그라스만
---

수의 덧셈을 "둘 가운데 작은 쪽"으로, 곱셈을 "보통의 덧셈"으로 바꾸어 봅시다. 결합법칙과 교환법칙과 분배법칙은 그대로 남고, 뺄셈은 사라집니다. 이 계산에서 다항식은 일차함수 몇 개의 최솟값이 되고, 그 그래프는 꺾인 선이나 꺾인 면이 됩니다. 열대기하는 이렇게 얻는 도형을 다룹니다. 트로피컬 기하라고도 부르는 분야이고, 이 강의에서는 "열대"라는 말을 씁니다.

이 계산이 쓸모 있는 까닭은 서로 멀어 보이는 여러 문제가 같은 꼴로 적히기 때문입니다. 열대 행렬의 거듭제곱은 그래프의 최단 경로를 셈하고, 열대 행렬식은 일을 나누어 맡기는 배정 문제의 답입니다. 계수에 크기를 재는 값매김이 있는 체에서는, 다항식의 근의 크기가 열대 다항식의 꺾이는 자리에서 읽힙니다. 강의의 앞부분은 이 세 가지를 차례로 다루고, 퓌죄 급수의 체가 대수적으로 닫혀 있다는 뉴턴–퓌죄 정리까지 갑니다.

뒷부분은 도형을 봅니다. 여러 변수의 열대 다항식이 꺾이는 점들의 집합이 열대 초곡면이고, 카프라노프 정리는 이것이 보통의 초곡면의 점들을 값매김으로 옮긴 것과 어떻게 맞는지를 말합니다. 평면에서는 열대 곡선이 되고, 두 곡선의 교점을 세는 베주 정리가 볼록다각형의 넓이 계산으로 증명됩니다. 마지막 두 단원은 나무 위의 거리가 언제 나무에서 오는지를 판정하는 네 점 정리와, 그래프의 점들에 놓인 칩을 옮기는 놀이에서 나오는 리만–로흐 정리입니다.

이 강의에서 $\oplus$는 최솟값이고 $\odot$는 덧셈입니다. 직합이나 배타적 논리합을 뜻하지 않습니다. 문헌에는 최솟값 대신 최댓값을 쓰는 규약도 있습니다. 두 규약은 모든 수의 부호를 바꾸면 서로 옮겨지지만, 그림은 뒤집혀 보입니다. 출처가 최댓값을 쓰면 각 항목의 출처 메모에 적습니다.

볼록다포체와 선형계획법의 쌍대성, 다항식환과 체, 그래프와 나무를 배웠다고 가정합니다. 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 다루지 않는 것은 균형 조건을 만족하는 그림이 모두 열대 곡선이라는 역, 조각 붙이기와 실대수곡선, 아메바와 개수 대응 정리, 여차원이 $2$ 이상인 열대 다양체와 그 기본정리, 길이가 있는 그래프 위의 이론, 일반적인 열대 선형공간입니다.
