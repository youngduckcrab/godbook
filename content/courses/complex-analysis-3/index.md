---
title: "복소해석 3: 등각사상과 리만 사상 정리"
title_en: "Complex Analysis III: Conformal Maps and the Riemann Mapping Theorem"
summary: 정칙인 전단사, 곧 쌍정칙 함수를 중심에 두고 등각성과 정칙함수의 국소 꼴, 확장된 복소평면과 뫼비우스 변환, 슈바르츠 보조정리, 단일연결 영역의 코시 정리, 정규족, 리만 사상 정리, 무한곱과 유리형 함수, 단엽함수와 쾨베의 1/4 정리를 다루는 강의입니다.
level: undergrad
order: 51
track: 해석
requires: [language-of-math, number-theory-intro, linear-algebra, linear-algebra-2, linear-algebra-3, analysis-intro, topology-intro, topology-2, riemann-integral, metric-spaces-and-completeness, series-and-power-series, abstract-algebra, polynomials-fields-and-galois, ring-theory-2, complex-numbers, complex-analysis, complex-analysis-2, multivariable-analysis, multivariable-analysis-2, vector-calculus, differential-forms-and-stokes, fourier-series, lebesgue-integration, homotopy-and-fundamental-group, free-groups-and-covering-spaces, prime-number-theorem, stirling-and-de-moivre-laplace, simplicial-homology-2, plane-algebraic-curves, transcendental-numbers, hilbert-spaces-intro, fourier-transform-and-zeta, modular-forms-intro, differential-geometry-of-curves, differential-geometry-of-surfaces, set-theory-size-order-choice, combinatorics-and-graphs, improper-integrals, field-theory-2, analytic-number-theory-intro, ramsey-and-probabilistic-method, complex-linear-algebra, modules-over-euclidean-domains, matrix-groups-and-lie-algebras]
status: in-progress
planned_units:
  - 슈바르츠 보조정리와 자기동형
  - 리만 사상 정리
  - 단엽함수와 쾨베의 1/4 정리
---

상반평면과 원판은 모양이 다릅니다. 하나는 끝없이 뻗어 있고 하나는 유계입니다. 그런데 정칙함수로 옮기면 둘은 같은 것이 됩니다. 정칙인 전단사가 있어 한쪽의 정칙함수를 다른 쪽의 정칙함수로 빠짐없이 바꾸어 주기 때문입니다. 그러면 평면의 열린집합 가운데 원판과 이런 뜻에서 같은 것은 어느 것일까요? 이 강의는 이 물음에 답하는 리만 사상 정리를 향해 갑니다. 답은 "공집합도 평면 전체도 아닌 단일연결 열린집합 전부"입니다.

여덟 단원으로 이루어집니다. 첫 단원은 정칙인 전단사인 쌍정칙 함수를 정하고, 미분계수가 $0$이 아닌 점에서 각이 그대로라는 것과 정칙함수가 한 점 가까이에서 거듭제곱 함수처럼 보인다는 것을 증명합니다. 둘째 단원은 점 하나를 더한 확장된 복소평면과 뫼비우스 변환을, 셋째 단원은 슈바르츠 보조정리와 원판의 쌍정칙 자기동형을 다룹니다. 넷째 단원에서 단일연결 영역 위의 정칙함수에 원시함수와 로그와 제곱근이 있다는 것을, 다섯째 단원에서 정칙함수열의 후르비츠 정리와 몽텔 정리를 증명합니다. 여섯째 단원이 리만 사상 정리입니다. 일곱째 단원은 영점과 극을 미리 정해 두고 함수를 만드는 무한곱과 유리형 함수를, 마지막 단원은 원판 위의 단사인 정칙함수가 얼마나 휠 수 있는지를 말하는 쾨베의 1/4 정리를 다룹니다.

이름에 대한 약속이 있습니다. 책에서 흔히 등각사상이라 부르는 것을 이 강의는 "쌍정칙 함수"라 부릅니다. 미분계수가 $0$이 아니기만 한 함수를 등각이라 부르는 책도 있어서, 등각사상이라는 말은 강의 제목에만 쓰고 정의하지 않습니다. 확장된 복소평면은 새로 만들지 않고 복소수 위의 사영직선 $\mathbb{P}^1(\mathbb{C})$로 두며, 기호 $\infty$를 점의 이름으로 쓰지 않습니다. 단일연결은 호모토피와 기본군 강의에서 정한 뜻입니다. 앞 강의와 같이 $\mathbb{R} \subseteq \mathbb{C}$라고 쓰지 않고 실수는 $\iota$로 옮깁니다.

내용은 Jiří Lebl 의 *Guide to Cultivating Complex Analysis*(출처 항목 `lebl-guide-complex-analysis`)를 바탕으로 하고, 뫼비우스 변환에는 Matthias Beck, Gerald Marchesi, Dennis Pixton, Lucas Sabalka 의 *A First Course in Complex Analysis*(출처 항목 `beck-first-course-complex-analysis`)를, 마지막 단원에는 Jiakai Qu 의 단엽함수 강의록(출처 항목 `qu-univalent-functions`)과 John Erik Fornæss 의 강의록(출처 항목 `fornaess-complex-dynamics`)을, 그리고 공개된 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)와 조르당 곡선 정리를 쓰지 않습니다. 그래서 리만 사상 정리는 여러 책이 하듯 극값을 이루는 함수를 고르는 대신, 다음 함수가 식으로 정해지는 반복으로 증명합니다. 쌍정칙 함수를 경계까지 넓히는 문제, 단일연결이 아닌 영역의 분류, 리만 곡면은 다루지 않습니다.
