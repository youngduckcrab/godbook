---
title: "군론 3: 반직곱과 정규열"
title_en: "Group Theory III: Semidirect Products and Normal Series"
summary: 군의 자기동형군과 특성부분군, 반직곱과 작은 군의 분류, 조성열과 조르당–횔더 정리, 멱영군과 유한 p-군, 슈어–차센하우스 정리와 홀 부분군, 작은 단순군과 궤도 세기를 다룬다.
level: undergrad
order: 64
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-2, abstract-algebra, group-actions-and-sylow, group-theory-2, polynomials-fields-and-galois, topology-intro, linear-algebra-2, linear-algebra-4, complex-linear-algebra, analysis-intro, modules-over-euclidean-domains, representation-theory-of-finite-groups, free-groups-and-covering-spaces, combinatorics-and-graphs, matrix-groups-and-lie-algebras, plane-algebraic-curves, representation-theory-2, analytic-number-theory-intro]
status: in-progress
planned_units:
  - "반직곱"
  - "작은 군의 분류"
  - "조성열과 조르당–횔더 정리"
  - "멱영군"
  - "프라티니 부분군과 유한 p-군"
  - "슈어–차센하우스 정리와 홀 부분군"
  - "작은 단순군과 궤도 세기"
---

군론 2 강의는 유한 아벨군이 순환군의 직곱으로 나뉜다는 것과 교대군의 단순성, 원소가 $11$개 이하인 군의 분류까지를 다뤘습니다. 아벨군이 아닌 군은 더 작은 두 군의 직곱으로 나뉘지 않을 수 있습니다. 이 강의는 그런 군을 두 가지 방법으로 살펴봅니다. 하나는 한 부분군이 다른 부분군에 자기동형으로 작용하는 방식까지 적어서 두 조각을 다시 붙이는 반직곱이고, 다른 하나는 정규부분군을 차례로 늘어놓은 열로 군을 더 작은 군으로 나누는 것입니다.

앞의 세 단원은 자기동형군과 특성부분군을 마련한 뒤 반직곱을 정의하고, 그것으로 작은 군을 분류합니다. 이어지는 세 단원은 조성열과 조르당–횔더 정리, 중심열로 정하는 멱영군, 극대부분군의 교집합인 프라티니 부분군과 유한 $p$-군을 다룹니다. 마지막 두 단원은 원소의 개수가 서로소인 두 조각으로 군이 나뉜다는 슈어–차센하우스 정리와 가해군의 홀 부분군, 그리고 원소가 적은 단순군과 궤도의 개수 세기입니다.

내용은 Sam Macdonald 의 *Modern Algebra*(출처 항목 `macdonald-modern-algebra`), Thomas W. Judson 의 *Abstract Algebra: Theory and Applications*(출처 항목 `judson-abstract-algebra`), Leandro Vendramin 의 노트(출처 항목 `vendramin-blurbs`)와 공개된 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

"군론 2"까지의 군론 강의를 배웠다고 가정합니다. 유한체와 유한체 위의 벡터공간, 체 위의 행렬과 행렬식은 "다항식환과 체"와 "복소 선형대수"의 것을 빌리고, 법 $n$의 원시근은 "정수론 2"의 것을 빌립니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 군의 확대를 코호몰로지로 분류하는 것, 원소가 $16$개나 $24$개인 군의 분류, 원소의 개수가 홀수인 군이 가해군이라는 정리, 이행 준동형과 번사이드의 정규 $p$-여부분군 정리, 화환곱, $n \ge 3$인 $\operatorname{PSL}_n$, 원소가 $168$개인 단순군이 하나뿐이라는 것, 무한군의 피팅 정리와 홀 부분군, 초가해군은 다루지 않습니다.
