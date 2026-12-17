---
title: "디리클레 정리: 등차수열 속의 소수"
title_en: "Dirichlet's Theorem on Primes in Arithmetic Progressions"
summary: 첫째 항과 공차가 서로소인 등차수열에 소수가 무한히 많다는 디리클레 정리를, 유한 아벨군의 지표와 디리클레 지표, 지표 급수의 꼬리 어림, L(1, χ) 가 0 이 아니라는 것을 거쳐 증명하는 강의입니다. 복소 로그와 오일러 곱 없이 s = 1 에서의 실변수 어림과 상수를 밝힌 부등식으로 증명합니다.
level: undergrad
order: 25
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-2, number-theory-3, analytic-number-theory-intro, abstract-algebra, combinatorics-and-graphs, group-actions-and-sylow, group-theory-2, analysis-intro, linear-algebra, complex-linear-algebra, riemann-integral, improper-integrals, series-and-power-series, fourier-series, complex-numbers, polynomials-fields-and-galois, representation-theory-of-finite-groups]
status: complete
---

$3, 7, 11, 15, 19, \dots$처럼 $4$로 나눈 나머지가 $3$인 수 가운데 소수는 끝없이 나옵니다. 1837년 디리클레는 더 일반적으로, 서로소인 자연수 $a$와 $q$에 대하여 법 $q$로 $a$와 합동인 소수, 곧 $q$로 나눈 나머지가 $a$를 $q$로 나눈 나머지와 같은 소수가 무한히 많다는 것을 증명했습니다. 소수 전체가 무한히 많다는 것은 오래전부터 알려져 있었지만, 소수를 나머지에 따라 나누어 세려면 새로운 도구가 필요했습니다. 그 도구가 군의 지표이고, 이 강의는 그 도구를 세우는 데서 시작해 정리의 증명까지 따라갑니다.

강의는 유한 아벨군의 지표가 이루는 지표군 $\widehat{G}$와 직교 관계, 지표로 한 원소를 골라내는 것, 실수값 지표에서 시작합니다. 그다음 법 $q$의 디리클레 지표를 들여오고, 지표를 곱한 급수의 꼬리를 어림해 $L(1, \chi)$를 정의합니다. 지표를 곱한 폰 망골트 함수의 합을 $L(1, \chi)$로 나타낸 뒤, 주 지표가 아닌 지표에서 $L(1, \chi) \ne 0$임을 실수값이 아닌 지표와 실수값 지표로 나누어 증명하고, 마지막으로 등차수열의 메르텐스 제1 정리에서 디리클레 정리와 등차수열 속의 소수의 역수합이 발산한다는 것을 얻고, 그 역수합이 $\ln \ln N/\varphi(q)$와 상수만큼 다르다는 등차수열의 메르텐스 제2 정리로 마칩니다.

수학의 언어와 정수론 입문의 소수와 합동, 추상대수·군의 작용과 실로우 정리·군론 2 의 군과 그 위수, 직곱, 해석학 입문과 급수와 멱급수의 수열과 급수, 복소수 강의의 복소수와 1 의 거듭제곱근과 복소 급수 위에 서 있습니다. 유한군의 지표와 그 직교 관계는 유한군의 표현론 강의의 것을 인용하고, 아벨군에서 필요한 꼴로 옮겨 진술합니다.

내용은 Jeremy Avigad 와 Rebecca Morris 의 디리클레 정리 해설(출처 항목 `avigad-morris-dirichlet-character`), mathlib4 의 디리클레 지표 파일들(출처 항목 `mathlib4-dirichlet`), 그리고 유한군의 표현론 강의의 출처들을 바탕으로 합니다. 출처가 증명을 넘기거나 다르게 한 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택을 포함해)를 쓰지 않습니다. 복소 로그, 오일러 곱, $s \ne 1$인 디리클레 급수 $L(s, \chi)$, 큰 $O$ 기호를 쓰지 않고, 모든 어림은 상수를 밝힌 부등식으로 적습니다.
