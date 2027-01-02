---
title: 대수적 위상수학
title_en: Algebraic Topology
summary: 표준 단체에서 공간으로 가는 연속함수로 만드는 특이 호몰로지를 정의하고, 호모토피 불변성, 절제 정리, 마이어–비토리스 완전열을 증명해 구면의 호몰로지와 영역의 불변성을 얻는다. 이어 세포 호몰로지, 계수와 곱공간, 코호몰로지와 컵곱, 위상다양체의 방향과 푸앵카레 쌍대성까지 다룬다.
level: grad
order: 109
track: 해석
requires: [language-of-math, linear-algebra-2, differential-topology-intro, complex-analysis, differential-geometry-of-curves, complex-analysis-3, plane-topology, ring-theory-2, polynomials-fields-and-galois, complex-linear-algebra, abstract-algebra, analysis-intro, category-theory-intro, free-groups-and-covering-spaces, group-theory-2, homotopy-and-fundamental-group, modules-2, modules-over-euclidean-domains, multivariable-analysis, representation-theory-of-finite-groups, simplicial-homology, topology-2, topology-intro, simplicial-homology-2, metric-spaces-and-completeness, linear-algebra-3, matrix-groups-and-lie-algebras, complex-numbers, number-theory-intro, group-actions-and-sylow]
status: in-progress
planned_units:
  - 세포 호몰로지
  - 계수와 곱공간
  - 코호몰로지와 곱
  - 코호몰로지 환의 계산과 쓰임
  - 다양체와 쌍대성
---

차원이 다른 두 유클리드 공간의 열린집합은 위상동형일 수 있을까요? 두 구면의 곱과, 차원을 맞춘 세 구면을 한 점에서 붙인 공간은 호몰로지 가군이 같은데도 왜 서로 다른 공간일까요? 모든 점 둘레가 유클리드 공간처럼 생긴 콤팩트 공간에서는 왜 $p$차원의 정보와 $n - p$차원의 정보가 짝을 이룰까요? 이 강의는 공간에 가군과 환을 대응시켜 이런 물음에 답합니다.

앞의 두 강의 "단체 호몰로지 입문"과 "단체 호몰로지 2"는 유한 단체 복합체에서 호몰로지를 정의하고, 그것이 실현의 위상만으로 정해진다는 것을 마지막에 증명했습니다. 이 강의는 처음부터 모든 위상공간에서 정의합니다. 표준 단체에서 공간으로 가는 연속함수를 모두 모은 사슬 복합체를 쓰므로 위상 불변성은 정의에서 나오고, 그 대신 계산하는 도구를 하나씩 증명합니다. 단체 복합체의 실현에서는 두 호몰로지가 같다는 것도 보이므로 앞 강의의 계산을 그대로 가져다 쓸 수 있습니다.

강의는 네 부분입니다. 먼저 특이 호몰로지를 정의하고 호모토피 불변성과 절제 정리를 증명해 구면을 계산하고, 사상의 차수를 한 점 둘레에서 재어 영역의 불변성에 이릅니다. 다음으로 세포를 붙여 만든 공간의 호몰로지를 작은 행렬로 계산하고, 계수를 바꾸는 법과 곱공간의 호몰로지를 구합니다. 셋째로 코호몰로지를 정의하고 컵곱으로 환을 만들어, 호몰로지 가군만으로는 구별되지 않는 공간을 구별합니다. 마지막으로 위상다양체에서 방향과 기본류를 정의하고 쌍대성을 증명합니다.

공간 $X$의 특이 사슬군은 $C_p(X; R)$, 호몰로지는 $H_p(X; R)$로 씁니다. $R$는 단위원을 갖는 가환환이고 $R = \mathbb{Z}$이면 적지 않습니다. 단체 복합체 $K$의 $C_p(K; R)$, $H_p(K; R)$와는 괄호 안이 공간인지 복합체인지로 구별합니다. 코경계에는 부호를 붙이지 않습니다.

내용은 Sanath Devalapurkar 가 Haynes Miller 의 강의를 정리한 대수적 위상수학 강의록(출처 항목 `miller-devalapurkar-algebraic-topology`)을 뼈대로 하고, Isabelle/HOL 의 호몰로지 형식 증명(출처 항목 `isabelle-hol-homology`)과 Evan Chen 의 *An Infinitely Large Napkin*(출처 항목 `chen-napkin`)을 함께 봅니다. 곱공간의 사슬, 렌즈공간, 컵 길이, 호프 불변량에는 다른 공개 문헌을 더 쓰고 각 항목의 출처에 적습니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 그래서 사슬 호모토피를 만들 때 "경계가 되는 사슬을 고른다"고 하지 않고 뿔 작용소라는 식으로 그 사슬을 적으며, 세포 복합체는 세포가 유한 개인 것만 다룹니다. 드람 코호몰로지, 세포가 무한히 많은 복합체, 콤팩트 받침 코호몰로지, 이차 이상의 호모토피 군, 스틴로드 연산, 벡터다발, 국소계수는 다루지 않습니다.
