---
title: 해석적 정수론 입문
title_en: Introduction to Analytic Number Theory
summary: 소수 전체의 집합이 무한집합이고 소수의 역수의 합이 발산한다는 것에서 시작해, 이항계수로 하는 체비쇼프의 어림, 베르트랑 공준, 산술함수와 디리클레 곱, 체비쇼프 함수, 메르텐스의 정리, 약수의 개수의 평균을 명시적인 부등식으로 다루는 강의입니다.
level: undergrad
order: 20
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-2, number-theory-3, analysis-intro, linear-algebra, riemann-integral, series-and-power-series, combinatorics-and-graphs, group-actions-and-sylow, polynomials-fields-and-galois, ring-theory-2]
status: complete
planned_units: []
---

소수는 무한히 많지만 자연수 사이에 고르게 흩어져 있지 않습니다. 이 강의는 "$N$ 이하인 소수는 몇 개쯤인가", "소수의 역수를 $N$까지 더하면 얼마쯤인가" 같은 물음에, 극한을 직접 계산하는 대신 모든 $N$에서 성립하는 부등식으로 답합니다. 해석적 정수론이라는 이름은 이런 물음에 로그와 극한 같은 해석학의 도구를 쓰는 데서 왔습니다.

정수론 입문의 소수와 산술의 기본정리, 해석학 입문의 실수의 순서와 최소상계 성질, 수열의 극한 위에 서 있습니다. 실수의 계산 법칙은 선형대수의 것을, 자연로그와 실수의 유한 합은 리만 적분의 것을, 급수의 합과 부분합으로 바꾸어 더하기는 급수와 멱급수의 것을, 유한집합 위의 합과 섬유로 나누어 세기는 조합론과 그래프 이론의 것을, 오일러 피 함수의 곱셈성과 소수의 거듭제곱에서의 값은 정수론 2 의 것을, 바닥 함수는 정수론 3 의 것을, 소수의 거듭제곱인 약수는 군의 작용과 실로우 정리 강의의 것을 그대로 인용합니다.

$x$ 이하인 소수의 집합을 $\operatorname{Pr}(x)$로, 그 원소의 개수를 $|\operatorname{Pr}(x)|$로 씁니다. 여러 책이 이 개수를 $\pi(x)$로 쓰지만 이 사이트에서 $\pi$는 원주율이므로 쓰지 않습니다. "어느 정도의 크기"를 나타내는 큰 O 기호도 쓰지 않고, 상수를 밝힌 부등식과 극한의 존재로 진술합니다.

내용은 William Stein 의 *Elementary Number Theory: Primes, Congruences, and Secrets*(출처 항목 `stein-elementary-number-theory`), Romeo Meštrović 의 소수의 무한성에 관한 역사 조사(출처 항목 `mestrovic-infinitude-of-primes-survey`), Mark B. Villarino 의 메르텐스 정리 해설(출처 항목 `villarino-mertens-proof`), mathlib4 의 형식 증명 원본(출처 항목 `mathlib4-prime-estimates`)과 OI Wiki 의 산술함수 문서(출처 항목 `oi-wiki-arithmetic-functions`)를 바탕으로 합니다. 출처가 증명을 넘기거나 다르게 한 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 소수에 걸친 곱은 $N$에 대한 재귀로 정의합니다.
