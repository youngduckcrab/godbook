---
title: 반사군과 콕세터 군
title_en: Reflection Groups and Coxeter Groups
summary: 유한 개의 거울이 만드는 군을 반사 근계로 읽고, 생성원 두 개씩의 관계만으로 정한 콕세터 군이 기하 표현으로 실제 반사의 군이 된다는 것을 증명한 뒤, 그래프 하나하나를 살펴 유한 콕세터 군을 모두 분류한다.
level: undergrad
order: 71
track: 대수
requires: [language-of-math, linear-algebra, analysis-intro, number-theory-intro, number-theory-3, set-theory-size-order-choice, abstract-algebra, group-actions-and-sylow, linear-algebra-2, linear-algebra-3, riemann-integral, polynomials-fields-and-galois, complex-numbers, group-theory-2, combinatorics-and-graphs, representation-theory-of-finite-groups, differential-geometry-of-surfaces, representation-theory-2, ring-theory-2, category-theory-intro, central-limit-theorem, free-groups-and-covering-spaces, hyperbolic-geometry-intro, matrix-groups-and-lie-algebras, symmetry-of-plane-and-space, lie-algebras-and-root-systems]
status: complete
---

거울 두 장을 마주 세우면 상이 거듭 비칩니다. 비추기를 끝없이 되풀이한다고 하면, 두 거울이 만나서 이루는 각이 $\pi$의 유리수배일 때는 상이 유한 개만 생기고 무리수배일 때는 끝없이 많아집니다. 만화경은 앞의 경우입니다. 평면이나 공간, 더 높은 차원의 내적공간에서 거울을 여러 장 세워 유한 개의 상만 생기게 하는 방법은 얼마나 있을까요? 이 강의는 이 물음에 끝까지 답합니다.

답을 찾는 길은 둘입니다. 하나는 기하입니다. 거울마다 수직인 벡터를 두 개씩 세우면 유한 개의 벡터로 된 배치가 생기고, 이것을 반사 근계라 부릅니다. 강의 "리 대수와 근계"의 근계에서 정수 조건을 뺀 것이어서, 정오각형의 대칭처럼 그 강의에 나오지 않던 군까지 담습니다. 그 가운데 몇 개를 골라 단순계로 삼으면, 나머지 벡터와 군 전체가 단순계에서 나옵니다.

다른 하나는 대수입니다. 제곱하면 $1$이 되는 생성원 몇 개를 두고, 두 개씩의 곱의 위수만 정해 군을 만듭니다. 이것이 콕세터 군입니다. 정한 것이 이렇게 적은데도 이 군에서는 많은 것이 결정됩니다. 원소의 길이가 근의 부호로 읽히고, 생성원 하나를 곱할 때 낱말의 어느 글자가 지워지는지 알 수 있고, 생성원의 일부가 만든 부분군과 그 잉여류가 가지런히 놓입니다.

두 길은 만납니다. 콕세터 군은 언제나 실수 위의 벡터공간에서 반사들로 나타나고, 군이 유한하면 그 공간에 내적이 있어 유한 반사군이 됩니다. 거꾸로 유한 반사군은 모두 콕세터 군입니다. 그래서 유한 콕세터 군을 찾는 일은 어떤 대칭 행렬이 양의 정부호인지를 가리는 일로 바뀌고, 그 행렬은 점과 변으로 된 그래프 하나에 적힙니다. 가능한 그래프를 모두 가려내면 세 개의 무한한 계열과 이면체군의 계열, 그리고 여섯 개의 예외가 남습니다. 마지막 단원에서는 이 목록에서 정다면체를 다시 만나, 정다면체의 대칭변환군이 생성원 셋을 한 줄로 이은 그래프의 콕세터 군임을 확인합니다.

선형대수에서는 내적공간과 직교사상, 양의 정부호 행렬을, 군론에서는 부분집합이 생성하는 부분군과 군의 표시를 씁니다. 평면의 회전과 반사는 행렬로 적은 것을 쓰고, 그래프는 나무와 연결 성분까지 씁니다. 마지막 단원에서는 강의 "평면과 공간의 대칭"의 강체 운동과 정다면체를 씁니다. 강의 "리 대수와 근계"에서는 근계와 밑, 바일 군을 인용합니다. 그 강의의 6단원과 7단원의 일부를 쓸 뿐이고, 리 대수는 몰라도 됩니다.

**약속.** 벡터공간은 실수 위의 것이고, 생성원은 언제나 유한 개입니다. 반사의 곱은 합성이며 오른쪽 것을 먼저 합니다. 반사 근계의 원소는 단위벡터일 필요가 없고 공간을 생성할 필요도 없습니다. 거울이 한 장도 없는 경우와 생성원이 하나도 없는 경우도 버리지 않습니다. $\mathrm{A}_n$형, $\mathrm{D}_n$형처럼 "형"을 붙인 이름은 그래프의 이름이고, 교대군 $A_n$이나 이면체군 $D_n$과 다릅니다.

**출처.** 반사 근계와 유한 반사군은 Pooja Singla 의 강의록(출처 항목 `singla-finite-coxeter-groups`)과 Drew Armstrong 의 책(출처 항목 `armstrong-noncrossing-partitions-coxeter`), 콕세터 군의 기본 정리는 George Lusztig 의 강의록(출처 항목 `lusztig-hecke-algebras-unequal-parameters`), 분류는 Meinolf Geck 과 Gunter Malle 의 개관(출처 항목 `geck-malle-reflection-groups`)과 견주었습니다. Lean 의 mathlib 에 있는 형식 증명도 함께 보았습니다. 출처에 증명이 없거나 증명을 다르게 한 곳은 항목마다 출처 메모에 적습니다.

증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 무한 개의 생성원, 다항식 불변식과 그 차수, 약한 순서, 이중 잉여류, 아핀 콕세터 군의 분류, 복소 반사군, 헤케 대수는 다루지 않습니다.
