---
title: "대수적 정수론 2: 일반 수체"
title_en: "Algebraic Number Theory II: General Number Fields"
summary: ℚ 의 유한 확대인 수체에서 매장, 노름과 대각합, 정수환과 판별식을 정의하고, 아이디얼의 유일 인수분해와 류군의 유한성, 소수의 분해와 프로베니우스 원소, 원분체, 민코프스키 정리와 디리클레 가역원 정리를 증명한 뒤 정칙 소수에 대한 페르마 방정식의 첫째 경우를 다루는 강의입니다.
level: undergrad
order: 48
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-2, number-theory-3, linear-algebra, linear-algebra-2, linear-algebra-3, linear-algebra-4, analysis-intro, topology-intro, riemann-integral, series-and-power-series, complex-numbers, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois, field-theory-2, ring-theory-2, modules-over-euclidean-domains, quadratic-number-fields, complex-linear-algebra, representation-theory-of-finite-groups, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, convexity-and-linear-programming, coding-theory, simplicial-homology-2, combinatorics-and-graphs, groebner-bases, analytic-number-theory-intro]
status: in-progress
planned_units:
  - 아이디얼의 유일 인수분해와 류군
  - 소수의 분해
  - 갈루아 확대에서의 분해
  - 원분체
  - 민코프스키 한계
  - 가역원과 페르마 방정식
---

이차 수체의 강의는 $\mathbb{Q}$에 $\sqrt{d}$ 하나를 붙인 체에서 정수환과 아이디얼, 류군, 가역원을 다루었습니다. 그러면 $\sqrt[3]{2}$를 붙인 체나 $1$의 $5$제곱근을 붙인 체에서는 어떻게 될까요? 이차 수체에서는 원소를 $a + b\sqrt{d}$로 적고 켤레를 한 번 취하면 많은 계산이 끝났지만, 차수가 커지면 그런 식을 쓸 수 없습니다. 이 강의는 식 대신 체를 $\mathbb{C}$에 넣는 여러 방법, 곧 매장을 써서 같은 이야기를 모든 수체에서 다시 세웁니다.

아홉 단원으로 이루어집니다. 처음 두 단원은 수체와 그 매장, 노름과 대각합, 정수환과 판별식을 다룹니다. 셋째 단원에서 정수환의 아이디얼이 소 아이디얼의 곱으로 꼭 한 가지로 쓰인다는 것과 류군이 유한하다는 것을 증명합니다. 넷째 단원부터 여섯째 단원까지는 소수가 정수환에서 어떻게 분해되는지를 다루고, 갈루아 군의 원소가 그 분해를 어떻게 읽어 내는지를 원분체에서 확인합니다. 일곱째와 여덟째 단원은 $\mathbb{R}^n$의 격자에 관한 민코프스키 정리와, 그것으로 얻는 류군의 계산과 판별식의 아래 어림입니다. 마지막 단원은 디리클레 가역원 정리를 증명하고, 정칙 소수라 불리는 소수를 지수로 하는 페르마 방정식의 첫째 경우를 다룹니다.

수체는 복소수체 $\mathbb{C}$의 부분체로 정의하고, 유리수는 $\iota$로 옮겨 $\mathbb{C}$ 안의 원소로 씁니다. 대수적 정수는 유한군의 표현론의 것을, 원시원 정리와 원분체는 체론 2 의 것을, 정수 위의 자유 가군은 가군 강의의 것을 그대로 인용합니다. 정의마다 이차 수체에서는 앞 강의의 것과 같다는 것을 진술합니다. 노름 $\operatorname{Nm}_K$과 정수환 $\mathcal{O}_K$처럼 아래첨자가 수체이면 이 강의의 기호이고, $\operatorname{Nm}_d$과 $\mathcal{O}_d$처럼 아래첨자가 정수이면 이차 수체 강의의 기호입니다.

내용은 David Wright 의 *Notes on the Theory of Algebraic Numbers*(출처 항목 `wright-theory-of-algebraic-numbers`), William Stein 의 *Algebraic Number Theory, a Computational Approach*(출처 항목 `stein-algebraic-number-theory`), Evan Chen 의 *An Infinitely Large Napkin*(출처 항목 `chen-napkin`)과 공개된 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 일반 데데킨트 정역과 분수 아이디얼, 수체 둘 사이의 상대 확대의 이론, 일반 원분체의 정수환, 류수 공식은 다루지 않습니다.
