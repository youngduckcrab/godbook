---
title: 가환대수 입문
title_en: Introduction to Commutative Algebra
summary: 가환환과 그 위의 가군을 다루는 강의이다. 극대 조건과 나카야마 보조정리에서 시작해, 분수환과 국소환, 소 아이디얼과 준소 분해, 정수적 확대, 뇌터 정규화와 임의의 체 위의 영점정리, 크룰 차원, 유한 길이와 크룰의 주 아이디얼 정리, 이산 값매김환과 데데킨트 정역까지 증명한다.
level: undergrad
order: 70
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, polynomials-fields-and-galois, field-theory-2, ring-theory-2, modules-over-euclidean-domains, groebner-bases, set-theory-size-order-choice, number-fields, p-adic-numbers, plane-algebraic-curves, quadratic-number-fields, analysis-intro, mathematical-logic-intro, discrete-probability, complex-linear-algebra, representation-theory-of-finite-groups, simplicial-homology, complex-numbers, combinatorics-and-graphs, ordinary-differential-equations, transcendental-numbers]
status: in-progress
planned_units:
  - 유한 길이와 주 아이디얼 정리
  - 이산 값매김환과 데데킨트 정역
---

정수의 환 $\mathbb{Z}$와 다항식환 $\mathbb{C}[X, Y]$는 겉모습이 다릅니다. 한쪽의 원소는 수이고 다른 쪽의 원소는 식입니다. 그런데 정수를 소수의 거듭제곱의 곱으로 나누는 일과, 다항식의 공통 영점을 더 나뉘지 않는 조각으로 나누는 일은 같은 말로 적을 수 있습니다. 둘 다 가환환의 아이디얼을 소 아이디얼과 관계된 것으로 나누는 일입니다. 가환대수는 이렇게 수와 도형에서 온 환을 한꺼번에 다루는 말과 정리를 줍니다.

여덟 단원으로 이루어집니다. 첫 단원은 유한성에 관한 두 도구, 곧 극대 조건과 나카야마 보조정리입니다. 둘째 단원은 분모로 쓸 원소를 정해 분수를 만드는 분수환과, 소 아이디얼 하나의 둘레만 남긴 국소환을 다룹니다. 셋째 단원은 아이디얼을 준소 아이디얼의 교집합으로 나눕니다. 넷째 단원의 정수적 확대는 모닉 다항식의 근을 붙인 환이고, 다섯째 단원은 그것으로 체 위의 유한생성 대수를 다항식환에 견주어 영점정리를 아무 체에서나 증명합니다. 여섯째 단원은 소 아이디얼의 사슬의 길이로 환의 차원을 정하고, 일곱째 단원은 원소 하나로 생성한 아이디얼 위의 극소 소 아이디얼은 높이가 $1$을 넘지 않는다는 크룰의 정리를 증명합니다. 마지막 단원은 이산 값매김환과 데데킨트 정역에서 아이디얼이 소 아이디얼의 곱으로 분해됨을 보이고, 수체의 정수환과 평면곡선의 매끄러운 점이 그 예임을 확인합니다.

환은 늘 단위원 $1$을 갖는 가환환이고 $1 \ne 0$입니다. 환론 2 강의의 아이디얼과 뇌터 환, 가군 강의의 부분가군, 몫가군, 생성, 다항식환과 체 강의와 체론 2 강의의 체의 확대, 그뢰브너 기저 강의의 여러 변수의 다항식환을 배웠다고 가정합니다. 앞 강의에서 특별한 경우에 정한 말을 넓혀 쓸 때는 두 뜻이 같은 경우를 진술에 적습니다.

많은 책이 쓰는 "뇌터" 조건 대신 이 강의는 극대 조건을 씁니다. 부분가군으로 이루어진 공집합이 아닌 모든 집합에 극대 원소가 있다는 조건입니다. 환론 2 강의의 뇌터 환은 모든 아이디얼이 유한생성인 환으로 정했고, 극대 조건을 갖는 환은 뇌터 환입니다. 체와 $\mathbb{Z}$, 그 위의 다항식환과 그 몫환, 분수환은 모두 극대 조건을 가지므로 이 강의가 주로 다루는 환은 이 조건 안에 들어옵니다.

내용은 The Stacks project 의 *Commutative Algebra* 장(출처 항목 `stacks-project-algebra`)과 mathlib4 의 형식 증명(출처 항목 `mathlib4-commutative-algebra`)을 바탕으로 하고, 영점정리와 준소 분해에서는 Jan Stevens 의 글(출처 항목 `stevens-early-proofs-nullstellensatz`)을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 정수적 확대의 내려가기 정리, 체 위의 유한생성 정역에서 높이와 차원의 합에 관한 등식과 극대 아이디얼의 높이, 정칙 국소환, 힐베르트 다항식, 완비화, 소 아이디얼 전체에 주는 위상, 텐서곱으로 본 분수가군, 야콥슨 근기, 초월 기저는 다루지 않습니다.
