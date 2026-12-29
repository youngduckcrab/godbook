---
title: "가군 2: 텐서곱과 외대수"
title_en: "Modules II: Tensor Products and Exterior Algebra"
summary: 가환환 위의 가군을 준동형과 완전열로 다루는 강의이다. 뱀 보조정리와 갈라지는 완전열에서 시작해 텐서곱을 만들고, 사영 가군과 평탄 가군을 여러 가지로 판정한다. 외대수를 만들고 가환환 위의 행렬식과 피팅 아이디얼을 다룬 뒤, 텐서곱과 준동형의 가군이 완전열을 깨뜨리는 정도를 재는 Tor₁ 과 Ext¹ 로 가군의 확대와 호몰로지의 계수 바꾸기를 설명한다.
level: undergrad
order: 76
track: 대수
requires: [combinatorics-and-graphs, polynomials-fields-and-galois, representation-theory-of-finite-groups, field-theory-2, group-actions-and-sylow, riemann-integral, knot-theory-intro, linear-algebra-2, language-of-math, number-theory-intro, abstract-algebra, linear-algebra-4, complex-linear-algebra, ring-theory-2, modules-over-euclidean-domains, simplicial-homology, representation-theory-2, category-theory-intro, commutative-algebra-intro, groebner-bases, complex-numbers, analysis-intro, quadratic-number-fields, linear-algebra, differential-forms-and-stokes]
status: in-progress
planned_units: []
---

유한차원 벡터공간은 차원 하나로 동형인지가 정해지지만, 환 위의 가군은 그렇지 않습니다. 그래서 가군을 하나씩 들여다보는 대신, 이미 아는 가군과 준동형으로 이어 놓고 그 사이의 관계에서 정보를 읽는 방법을 씁니다. 완전열은 그 관계를 적는 말입니다. 가군 $M$이 부분가군 $M'$과 몫 $M''$으로 이루어졌다는 것은 짧은 완전열 하나로 적히고, $M$에 관한 물음은 $M'$과 $M''$에 관한 물음과 둘을 잇는 방식에 관한 물음으로 나뉩니다.

여덟 단원으로 이루어집니다. 첫 단원은 완전열 사이를 오가는 도구입니다. 두 완전열 사이의 준동형들에서 핵과 여핵을 한 줄로 잇는 뱀 보조정리와, 이웃한 준동형에서 가운데 준동형이 동형사상인지를 읽는 다섯 보조정리를 원소를 따라가며 증명하고, 짧은 완전열이 갈라지는 조건과 유한 표시 가군, 준동형의 가군을 다룹니다. 둘째 단원은 쌍선형사상을 준동형으로 바꾸어 주는 텐서곱을 만들고, 셋째 단원은 텐서곱이 직합과 완전열, 스칼라의 확대와 어떻게 어울리는지를 증명합니다.

준동형의 가군을 만들거나 텐서곱을 하면 짧은 완전열에서 늘 지켜지는 것은 한쪽뿐입니다. 넷째 단원은 이 어긋남이 생기지 않는 가군 가운데 사영 가군과 바에르 조건을 만족하는 가군을, 다섯째 단원은 평탄 가군을 다룹니다. 여섯째 단원은 가군을 여러 번 텐서곱하여 텐서 대수, 대칭 대수, 외대수를 만들고, 일곱째 단원은 가환환 위의 행렬식을 다시 다루어 소행렬식 아이디얼로 행렬이 단사인지 전사인지를 판정하고 피팅 아이디얼을 정의합니다. 마지막 단원은 어긋남이 생겼을 때 그 크기를 재는 가군 $\operatorname{Tor}_1$과 $\operatorname{Ext}^1$을 정의합니다. 이것으로 가군의 확대를 가려내고, 단체 호몰로지의 계수를 바꾸는 보편 계수 정리를 증명합니다.

환 $R$는 늘 단위원 $1$을 갖는 가환환이고 $1 \ne 0$입니다. 가군 강의의 부분가군, 몫가군, 직합, 기저와, 단체 호몰로지 강의의 완전열을 배웠다고 가정합니다. 가환대수 입문의 극대 조건은 유한생성과 유한 표시를 견줄 때, 표현론 2 의 쌍대공간은 쌍대 가군과 맞추어 볼 때 씁니다. 선택 공리는 쓰지 않습니다. 원상을 고르는 듯 보이는 곳에서는 고른 것에 관계없이 정해지는 값으로 정의하거나, 고를 것이 유한개인 경우만 다룹니다.

내용은 The Stacks project 의 *Homological Algebra* 장(출처 항목 `stacks-project-homology`)과 *Commutative Algebra* 장(출처 항목 `stacks-project-algebra`), Henri Lombardi 와 Claude Quitté 의 책(출처 항목 `lombardi-quitte-constructive-commutative-algebra`)을 바탕으로 합니다. 텐서곱의 구성과 기본 성질, 보편 계수 정리에서는 Michael S. Postol 의 책(출처 항목 `postol-algebraic-topology-for-data-scientists`)을, 평탄 가군과 외거듭제곱을 비롯한 여러 곳에서는 Lean 의 수학 라이브러리 mathlib(출처 항목 `mathlib4-modules`)을, 바에르 조건과 피팅 아이디얼 등에서는 The Stacks project 의 *More on Algebra* 장(출처 항목 `stacks-project-more-algebra`)을 함께 견주었습니다. *Homological Algebra* 장은 아벨 범주에서 진술하므로 이 강의에서는 가군의 경우를 원소로 다시 증명합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않습니다. 높은 번호의 $\operatorname{Tor}$와 $\operatorname{Ext}$, 일반적인 사영 분해와 단사 분해, 유한생성이 아닌 가군의 $\operatorname{Ext}^1$, 코호몰로지의 보편 계수 정리와 퀴네트 정리, 비가환환 위의 가군의 텐서곱은 다루지 않습니다.
