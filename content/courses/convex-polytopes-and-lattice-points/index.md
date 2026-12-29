---
title: 볼록다포체와 격자점 세기
title_en: Convex Polytopes and Lattice Points
summary: 유한 개의 점의 볼록 껍질인 다포체의 면과 오일러 관계, h-벡터와 단체 다포체의 위 한계 정리를 증명하고, 격자다각형의 픽의 정리에서 에르하르트의 정리와 상호 법칙까지 다포체 안의 격자점을 세는 강의이다.
level: undergrad
order: 77
track: 대수
requires: [number-theory-intro, number-theory-3, linear-algebra-2, modules-over-euclidean-domains, multivariable-analysis-2, number-fields, abstract-algebra, language-of-math, linear-algebra, analysis-intro, topology-intro, riemann-integral, linear-algebra-3, linear-algebra-4, complex-linear-algebra, combinatorics-and-graphs, multivariable-analysis, representation-theory-of-finite-groups, simplicial-homology, convexity-and-linear-programming, symmetry-of-plane-and-space, polynomials-fields-and-galois, set-theory-size-order-choice, posets-and-matroids, group-actions-and-sylow, field-theory-2, ring-theory-2, knot-theory-intro]
status: in-progress
---

삼각형, 정육면체, 그리고 그것들을 더 높은 차원으로 넓힌 도형은 모두 유한 개의 점의 볼록 껍질입니다. 이런 도형을 다포체라 부릅니다. 이 강의는 다포체에 관해 두 가지를 셉니다. 하나는 꼭짓점, 모서리, 면의 개수이고, 다른 하나는 다포체 안에 든 격자점, 곧 좌표가 모두 정수인 점의 개수입니다.

앞부분은 면을 셉니다. 면을 한 방향으로 가장 먼 점들의 집합으로 정하고, 면 전체가 포함 관계로 이루는 순서격자를 봅니다. 차원마다 센 면의 수가 만족하는 오일러 관계는 초평면으로 다포체를 쓸어 가며 증명합니다. 모든 진면이 단체인 다포체에서는 꼭짓점의 수가 정해졌을 때 면이 얼마나 많을 수 있는지에 대한 위 한계 정리까지 갑니다.

뒷부분은 격자점을 셉니다. 꼭짓점이 격자점인 볼록다각형의 넓이를 격자점의 수로 적는 픽의 정리에서 시작합니다. 이어서 다포체를 단체로 나누고 겹치는 경계를 한쪽에만 주는 분해를 만들어, $n$배로 늘린 격자 다포체의 격자점의 수가 $n$의 다항식이라는 에르하르트의 정리를 증명합니다. 마지막은 상호 법칙입니다. 차원이 $d$인 격자 다포체에서 그 다항식에 $-n$을 넣고 $(-1)^d$을 곱하면, $n$배로 늘린 다포체의 상대 내부에 있는 격자점의 수가 나옵니다. 상대 내부는 다포체에서 진면을 모두 뺀 부분입니다. 이 법칙을 부분순서집합, 그래프의 색칠, 마방진을 세는 데 씁니다.

이름의 약속은 다음과 같습니다. 강의 "볼록집합과 선형계획법"의 다면체는 유계가 아니거나 공집합이어도 되고, 강의 "평면과 공간의 대칭"의 볼록다면체는 $\mathbb{R}^3$에서 한 평면에 들지 않는 것입니다. 이 강의의 **다포체**는 $\mathbb{R}^n$의 공집합이 아닌 유계인 다면체이고 차원이 $n$보다 낮아도 됩니다. **꼭짓점**은 차원이 $0$인 면이며 극점과 같다는 것을 증명합니다. **격자점**은 $\mathbb{Z}^d$의 점이고, 순서론의 격자는 "순서격자"라 부릅니다.

주로 견주어 본 문헌은 Jean Gallier 의 노트(출처 항목 `gallier-convex-sets`)와 Federico Ardila 의 글(출처 항목 `ardila-algebraic-and-geometric-methods`)입니다. 진술이나 증명이 출처와 다른 곳은 항목마다 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 다음은 다루지 않습니다: 단체 다포체가 아닌 다포체의 위 한계 정리, g-정리, 껍질 벗기기, h\*-벡터의 단조성, 바르비노크의 알고리즘, 볼록이 아닌 다각형의 픽의 정리, 셋 이상의 동전, 다포체의 그래프의 평면성과 슈타이니츠의 정리, 차원이 공간보다 낮은 다포체의 정규화한 부피.
