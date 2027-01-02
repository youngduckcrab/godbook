---
title: 함수해석
title_en: Functional Analysis
summary: 한–바나흐 정리와 볼록집합의 분리, 쌍대공간과 반사적인 공간, 열린 사상 정리와 닫힌 상 정리, 국소볼록공간과 약한 위상, 극점과 고정점, 콤팩트 작용소와 프레드홀름 작용소, 바나흐 대수와 겔판트 변환, 유계 자기수반 작용소와 정규 작용소의 스펙트럼 정리를 다루는 강의입니다.
level: grad
order: 106
track: 해석
requires: [modules-2, noncommutative-algebra-intro, abstract-algebra, model-theory-intro, lebesgue-integration, series-and-power-series, numerical-analysis-intro, riemann-integral, improper-integrals, complex-analysis, plane-topology, prime-number-theorem, complex-analysis-2, lie-algebras-and-root-systems, ordinary-differential-equations, fourier-series, language-of-math, analysis-intro, topology-intro, metric-spaces-and-completeness, complex-numbers, polynomials-fields-and-galois, linear-algebra-3, complex-linear-algebra, multivariable-analysis, convexity-and-linear-programming, modules-over-euclidean-domains, discrete-probability, topology-2, set-theory-size-order-choice, set-theory-2, ergodic-theory-intro, hilbert-spaces-intro]
status: in-progress
planned_units:
  - 범주와 닫힌 상
  - 국소볼록공간과 약한 위상
  - 극점과 고정점
  - 콤팩트 작용소와 프레드홀름 작용소
  - 바나흐 대수
  - 스펙트럼 정리
---

방정식 $Tx = y$가 풀리는지를 $x$를 구하지 않고 알 수 있을까요? 유한차원에서는 $y$가 $T$의 전치행렬의 핵과 직교하는지만 보면 됩니다. 무한차원에서도 같은 말을 하려면 벡터를 재는 범함수가 넉넉히 있어야 하고, 범함수들이 이루는 공간을 원래 공간만큼 잘 알아야 합니다. 이 강의는 공간과 그 쌍대공간을 나란히 놓고, 한쪽에서 어려운 물음을 다른 쪽으로 옮겨 푸는 방법을 다룹니다.

여덟 단원으로 이루어집니다. 처음 두 단원은 범함수를 만드는 한–바나흐 정리와, 그것으로 쌍대공간을 계산하고 두 번 취한 쌍대공간이 원래 공간으로 돌아오는 때를 가리는 일을 다룹니다. 셋째 단원은 베어 범주 정리에서 나오는 원리들을 작용소의 상이 닫혀 있는지의 물음에 씁니다. 넷째와 다섯째 단원은 노름보다 약한 위상으로 콤팩트를 되찾고, 콤팩트 볼록집합을 그 극점으로 되살립니다. 여섯째 단원은 콤팩트 작용소만큼 고쳐도 변하지 않는 프레드홀름 지표를 다룹니다. 마지막 두 단원은 작용소들이 이루는 대수에서 스펙트럼을 보고, 유계 자기수반 작용소와 정규 작용소를 함수처럼 계산하게 해 주는 스펙트럼 정리를 증명합니다.

이 강의는 강의 "힐베르트 공간과 함수해석 입문"을 잇습니다. 앞 강의는 내적이 있는 공간을 중심으로 하고, 바나흐 공간의 일반 정리는 가분인 경우에 증명했습니다. 그 정리들은 여기서 다시 증명하지 않고 가져다 씁니다. 이 강의는 내적이 없는 공간의 쌍대공간과 약한 위상, 콤팩트가 아닌 작용소의 스펙트럼처럼 앞 강의가 남겨 둔 것을 다루고, 앞의 정리들도 더 넓은 공간으로 옮깁니다.

넓히는 데 쓰는 가정이 **정렬 가분**입니다. 정렬할 수 있는 조밀한 부분집합이 있다는 뜻이고, 이 강의가 정한 말입니다. 가분인 공간은 아무 가정 없이 정렬 가분입니다. 전체를 정렬할 수 있는 공간도 정렬 가분이므로, 선택 공리를 받아들이면 모든 노름공간이 정렬 가분입니다. 그래서 선택 공리를 쓰는 책의 정리를 보려면 이 가정을 지우고 읽으면 되고, 선택 공리 없이 무엇이 성립하는지를 보려면 가분인 경우로 읽으면 됩니다.

바나흐 공간은 앞 강의처럼 칸토어 완비인 노름공간이고, 완비는 코시 수열로 정한 뜻입니다. 스칼라는 실수이거나 복소수이고 둘을 함께 $\mathbb{K}$로 씁니다. $X$ 위의 유계 범함수의 공간을 $X'$으로, 작용소 $T$가 쌍대공간 사이에 주는 작용소를 $T'$으로 쓰고, $T^{*}$는 힐베르트 공간의 수반작용소에만 씁니다.

내용은 Nicola Arcozzi 의 함수해석 강의록(출처 항목 `arcozzi-functional-analysis`)을 중심으로 하고, 선택 공리를 쓰지 않는 길은 Asaf Karagila 의 강의록(출처 항목 `karagila-zornian-functional-analysis`)과 Bruce Blackadar, Ilijas Farah 의 논문(출처 항목 `blackadar-farah-absoluteness-for-analysts`)을 봅니다. 반사적인 공간은 Tianyi Zhou(출처 항목 `zhou-characterizations-of-reflexive-spaces`)와 Ryan L. Acosta Babb(출처 항목 `acosta-babb-exploring-convexity`)의 글을, 정리의 진술은 mathlib 의 형식 증명(출처 항목 `mathlib4-banach-spaces-and-algebras`)을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 연속함수의 공간의 쌍대공간을 측도로 적는 리스–마르코프 정리, 스펙트럼 정리를 $L^2$ 공간의 곱셈 작용소로 적는 꼴, 유계가 아닌 작용소, 콤팩트 공간을 아무리 많이 곱해도 통하는 일반 티호노프 정리, 에베를라인–시물리안 정리와 제임스의 정리, 근사 성질, 초함수, 일반 C*-대수를 작용소로 나타내는 겔판트–나이마르크 정리는 다루지 않습니다.
