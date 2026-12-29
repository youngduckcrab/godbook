---
title: 정수 분할과 q-급수
title_en: Integer Partitions and q-Series
summary: 수의 분할을 세는 형식적 멱급수의 등식을 수렴을 묻지 않고 증명한다. 형식적 무한합과 무한곱, 분할의 전단사, q-이항계수, 오각수 정리와 야코비 삼중곱, 라마누잔 합동식, 로저스–라마누잔 항등식, 두 제곱수의 합과 분할의 수의 크기, 평면 분할을 다룬다.
level: undergrad
order: 63
track: 대수
requires: [group-actions-and-sylow, linear-algebra, analytic-number-theory-intro, riemann-integral, central-limit-theorem, complex-linear-algebra, language-of-math, number-theory-intro, analysis-intro, abstract-algebra, polynomials-fields-and-galois, field-theory-2, complex-analysis-3, combinatorics-and-graphs, representation-theory-of-finite-groups, representation-theory-of-symmetric-groups, transcendental-numbers, modular-forms-intro, ring-theory-2, lebesgue-integration, discrete-probability, complex-numbers, linear-algebra-2, series-and-power-series, fourier-transform-and-zeta, number-theory-3]
status: in-progress
planned_units: []
---

$4$를 양의 정수의 합으로 쓰는 방법은 더하는 순서를 따지지 않으면 $4$, $3 + 1$, $2 + 2$, $2 + 1 + 1$, $1 + 1 + 1 + 1$의 다섯 가지입니다. 이렇게 수를 양의 정수의 합으로 나눈 것을 수의 분할이라 합니다. 이 강의는 분할의 개수를 계수로 갖는 형식적 멱급수가 간단한 무한곱으로 쓰인다는 오일러의 발견에서 출발해, 그 곱을 다루는 계산이 분할에 관한 어떤 정리를 주는지 살펴봅니다.

여덟 단원으로 이루어집니다. 첫째 단원은 형식적 멱급수를 무한히 많이 더하고 곱하는 일의 뜻을 정하고 분할의 생성함수를 구합니다. 둘째 단원은 분할의 두 모임 사이의 전단사와 분할의 수의 점화식을, 셋째 단원은 이항계수에 변수 $q$를 넣은 q-이항계수를 다룹니다. 넷째 단원은 오일러의 오각수 정리와 야코비 삼중곱을 증명하고, 다섯째 단원은 그것으로 $n$을 $5$로 나눈 나머지가 $4$이면 $n$의 분할의 개수가 $5$의 배수라는 라마누잔의 합동식과 법 $7$, 법 $11$의 합동식을 얻습니다. 여섯째 단원은 로저스–라마누잔 항등식을, 일곱째 단원은 수를 두 제곱수의 합으로 쓰는 방법의 수와 분할의 수의 크기를, 마지막 단원은 칸에 수를 채운 평면 분할과 맥마흔의 공식을 다룹니다.

이 강의에서 $q$는 부정원입니다. 형식적 멱급수의 등식은 계수의 등식이고, 여기에 수를 넣지 않으므로 수렴을 묻지 않습니다. 형식적 멱급수환 $R[[X]]$는 조합론과 그래프 이론의 것을, 수의 분할과 영 그림은 대칭군의 표현론의 것을 그대로 인용합니다. 해석학의 급수나 무한곱과 이름이 같은 말에는 "계수별 극한", "형식적 무한곱"처럼 구별하는 말을 붙이고, 두 뜻의 차이를 항목에서 밝힙니다. 무한곱에 복소수를 넣는 일은 일곱째 단원에서만 하고, 그때는 수렴을 따로 증명합니다.

내용은 Darij Grinberg 의 *An Introduction to Algebraic Combinatorics*(출처 항목 `grinberg-introduction-to-algebraic-combinatorics`)를 중심으로 하고, 주제마다의 강의록과 논문, 공개된 형식 증명을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 분할의 수에 대한 하디와 라마누잔의 점근식과 라데마허의 급수, 분할의 크랭크, 형식적 멱급수를 모듈러 형식으로 다루는 이론은 다루지 않습니다.
