---
title: 덧셈 조합론
title_en: Introduction to Additive Combinatorics
summary: 아벨군의 유한 부분집합 둘을 더한 집합이 얼마나 작을 수 있는지, 작으면 어떤 구조를 갖는지를 다룬다. 코시–대븐포트 정리와 크네저 정리, 다항식 방법, 루자의 계산, 에너지와 합곱 현상, 유한 아벨군의 푸리에 해석과 로스 정리를 거쳐 정수의 프라이만 정리까지 증명한다.
level: undergrad
order: 68
track: 대수
requires: [language-of-math, number-theory-intro, linear-algebra, linear-algebra-2, linear-algebra-3, analysis-intro, riemann-integral, series-and-power-series, abstract-algebra, group-actions-and-sylow, group-theory-2, polynomials-fields-and-galois, field-theory-2, groebner-bases, number-theory-2, number-theory-3, combinatorics-and-graphs, representation-theory-of-finite-groups, ramsey-and-probabilistic-method, complex-numbers, complex-linear-algebra, lebesgue-integration, topology-intro, multivariable-analysis, multivariable-analysis-2, number-fields, analytic-number-theory-intro, spectral-graph-theory, dirichlet-theorem]
status: in-progress
planned_units: []
---

정수 열 개로 된 집합 $A$에서 두 원소를 골라(같은 것을 두 번 골라도 됩니다) 더한 수를 모두 모으면 몇 개가 될까요? 흩어진 수들이면 $55$개까지 나옵니다. $A = \{1, 2, \dots, 10\}$이면 $2$부터 $20$까지 $19$개뿐입니다. 더한 집합이 이렇게 작으면 $A$는 어떤 모양이어야 할까요? 이 강의는 이 물음을 정수와 여러 아벨군에서 다룹니다.

앞의 두 단원은 더한 집합의 크기를 아래에서 어림합니다. 소수를 법으로 하는 정수에서는 코시–대븐포트 정리가, 일반 아벨군에서는 크네저 정리가 답을 줍니다. 셋째 단원은 같은 종류의 어림을 다항식의 근을 세어 얻습니다. 넷째 단원과 다섯째 단원은 더한 집합이 작다는 가정을 다른 집합으로 옮기는 부등식들, 그리고 더하기와 곱하기를 함께 볼 때 나타나는 현상을 다룹니다.

여섯째 단원에서 유한 아벨군의 지표로 푸리에 변환을 세우고, 일곱째 단원에서 그것으로 원소가 많은 집합에는 세 항 등차수열이 있다는 로스 정리를 증명합니다. 마지막 단원의 프라이만 정리는 첫 물음의 답입니다. 정수의 유한집합을 자기 자신과 더한 것이 작으면, 그 집합은 차원이 작고 크기가 원래 집합의 상수배 이하인 일반화 등차수열 안에 들어갑니다. 차원과 상수는 더한 집합이 몇 배로 커졌는지만으로 정해집니다.

군은 모두 덧셈 표기로 쓰는 아벨군이고, 더하는 집합은 따로 말하지 않으면 그 유한 부분집합입니다. $A - B$는 이 사이트에서 차집합이므로, $a - b$ 꼴의 원소를 모은 집합은 언제나 $A + (-B)$로 씁니다. 또 $A$를 $k$번 더한 집합은 $A^{+k}$로 써서 정수의 배 $k\mathbb{Z}$와 구별합니다.

내용은 Tom Sanders 의 개관 논문 *The structure theory of set addition revisited*(출처 항목 `sanders-structure-of-set-addition`), Béla Bajnok 의 *Additive Combinatorics: A Menu of Research Problems*(출처 항목 `bajnok-additive-combinatorics-menu`), Ben Green 의 개관 논문 *Finite field models in additive combinatorics*(출처 항목 `green-finite-field-models`), Ben Green 과 Imre Z. Ruzsa 의 *Freiman's theorem in an arbitrary abelian group*(출처 항목 `green-ruzsa-freiman-theorem`)을 주로 따르고, 정리마다의 공개 논문과 공개된 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 프라이만의 $3|A| - 4$ 정리, 창의 정리와 차원이 배증 상수의 다항식 크기로 눌리는 꼴의 프라이만 정리, 유한체의 합곱 정리, 세메레디–트로터 정리와 그것을 쓰는 엘레케시의 합곱 어림, 코너 정리와 네 항 이상의 등차수열에 관한 세메레디 정리는 다루지 않습니다. 세 항 등차수열이 없는 집합의 크기에 관한 더 나은 어림, 곧 아래 어림을 개선한 엘킨의 결과와 위 어림을 개선한 켈리–메카의 결과도 다루지 않습니다.
