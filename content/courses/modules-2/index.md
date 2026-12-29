---
title: "가군 2: 텐서곱과 외대수"
title_en: "Modules II: Tensor Products and Exterior Algebra"
summary: 가환환 위의 가군을 준동형과 완전열로 다루는 강의이다. 첫 단원에서 뱀 보조정리와 다섯 보조정리를 증명하고, 짧은 완전열이 갈라지는 조건과 유한 표시 가군, 준동형의 가군의 왼쪽 완전성을 다룬다.
level: undergrad
order: 76
track: 대수
requires: [combinatorics-and-graphs, polynomials-fields-and-galois, representation-theory-of-finite-groups, field-theory-2, group-actions-and-sylow, riemann-integral, knot-theory-intro, linear-algebra-2, language-of-math, number-theory-intro, abstract-algebra, linear-algebra-4, complex-linear-algebra, ring-theory-2, modules-over-euclidean-domains, simplicial-homology, representation-theory-2, category-theory-intro, commutative-algebra-intro, groebner-bases, complex-numbers, analysis-intro, quadratic-number-fields, linear-algebra, differential-forms-and-stokes]
status: in-progress
planned_units:
  - 외거듭제곱과 행렬식
  - Tor 와 Ext 의 입문
---

유한차원 벡터공간은 차원 하나로 동형인지가 정해지지만, 환 위의 가군은 그렇지 않습니다. 그래서 가군을 하나씩 들여다보는 대신, 이미 아는 가군과 준동형으로 이어 놓고 그 사이의 관계에서 정보를 읽는 방법을 씁니다. 완전열은 그 관계를 적는 말입니다. 가군 $M$이 부분가군 $M'$과 몫 $M''$으로 이루어졌다는 것은 짧은 완전열 하나로 적히고, $M$에 관한 물음은 $M'$과 $M''$에 관한 물음과 둘을 잇는 방식에 관한 물음으로 나뉩니다.

첫 단원은 완전열 사이를 오가는 도구입니다. 두 완전열 사이의 준동형들에서 핵과 여핵을 한 줄로 잇는 뱀 보조정리, 이웃한 준동형에서 가운데 준동형이 동형사상인지를 읽는 다섯 보조정리를 원소를 따라가며 증명합니다. 이어서 짧은 완전열이 갈라진다는 것, 곧 가운데 가군이 양 끝의 직합으로 나뉜다는 것을 여러 가지로 표현합니다. 단원의 뒷부분에서는 생성원과 관계식이 모두 유한 개인 유한 표시 가군을 다루고, 두 가군 사이의 준동형 전체를 가군으로 보아 완전열이 그 가군들의 열로 옮겨질 때 무엇이 남고 무엇이 깨지는지를 증명합니다.

환 $R$는 늘 단위원 $1$을 갖는 가환환이고 $1 \ne 0$입니다. 가군 강의의 부분가군, 몫가군, 직합, 기저와, 단체 호몰로지 강의의 완전열을 배웠다고 가정합니다. 가환대수 입문의 극대 조건은 유한생성과 유한 표시를 견줄 때, 표현론 2 의 쌍대공간은 쌍대 가군과 맞추어 볼 때 씁니다. 선택 공리는 쓰지 않습니다. 원상을 고르는 듯 보이는 곳에서는 고른 것에 관계없이 정해지는 값으로 정의하거나, 고를 것이 유한개인 경우만 다룹니다.

내용은 The Stacks project 의 *Homological Algebra* 장(출처 항목 `stacks-project-homology`)과 *Commutative Algebra* 장(출처 항목 `stacks-project-algebra`), Henri Lombardi 와 Claude Quitté 의 책(출처 항목 `lombardi-quitte-constructive-commutative-algebra`)을 바탕으로 합니다. 앞의 장은 아벨 범주에서 진술하므로 이 강의에서는 가군의 경우를 원소로 다시 증명합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.
