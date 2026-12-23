---
title: 유한군의 표현론
title_en: Representation Theory of Finite Groups
summary: 유한군을 복소 벡터공간의 가역 선형사상으로 나타내는 표현을 다루는 강의입니다. 유한군 위의 합과 대각합을 준비한 뒤, 표현과 얽힘 사상, 마슈케 정리와 슈어 보조정리, 지표와 그 직교 관계, 지표가 표현을 정한다는 것, 1차원 표현과 순열 표현, 작은 군의 지표표, 기약 표현의 차원이 군의 위수를 나눈다는 것까지 갑니다.
level: undergrad
order: 15
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, group-actions-and-sylow, group-theory-2, linear-algebra, linear-algebra-2, linear-algebra-4, complex-numbers, complex-linear-algebra, modules-over-euclidean-domains, polynomials-fields-and-galois, analysis-intro, combinatorics-and-graphs, riemann-integral, multivariable-analysis]
status: complete
---

군의 표현은 군의 원소마다 벡터공간의 가역 선형사상을 하나씩 짝지어, 군의 곱이 사상의 합성이 되게 한 것입니다. 추상적인 군을 행렬로 적어 계산할 수 있게 해 주고, 거꾸로 선형대수의 도구로 군의 성질을 읽어 낼 수 있게 해 줍니다. 이 강의는 유한군의 복소 표현을 다룹니다.

다루는 범위는 다음과 같습니다. 먼저 유한군 위의 합, 유한집합 위의 함수 공간, 체 위의 대각합, 벡터공간의 일반선형군을 준비합니다. 그 위에서 표현과 부분표현, 얽힘 사상과 표현의 동형, 직합과 기약 표현을 정의하고, 마슈케 정리(모든 표현은 기약 표현들의 직합이다)와 슈어 보조정리를 증명합니다. 표현의 지표를 정의하고 지표의 직교 관계로부터 기약 표현의 개수가 켤레류의 개수와 같다는 것, 지표가 같은 표현은 동형이라는 것, 기약 표현의 차원의 제곱의 합이 군의 위수라는 것을 얻습니다. 1차원 표현과 순열 표현을 살피고 작은 군의 지표표를 계산한 뒤, 대수적 정수를 써서 기약 표현의 차원이 군의 위수를 나눈다는 것을 보입니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리와 가산 선택을 쓰지 않습니다. 군은 유한군이고 스칼라는 복소수입니다. 영공간도 표현으로 보며, 기약 표현은 영공간이 아닌 것만 말합니다. 군환은 두지 않고, 군 위의 함수는 유한집합 위의 함수 공간 $\mathbb{C}^G$의 원소로 다룹니다. 낱말 "지표"는 표현의 지표에만 쓰고, 부분군의 지표 $[G : H]$는 기호로만 씁니다. 유도 표현과 프로베니우스 상호법칙, 번사이드의 $p^aq^b$ 정리, 표현의 텐서곱과 쌍대 표현, 실수 위의 표현은 다루지 않습니다. 이 가운데 유도 표현과 프로베니우스 상호법칙, 표현의 텐서곱과 쌍대 표현, 번사이드의 $p^aq^b$ 정리는 다음 강의 "유한군의 표현론 2"가 다루고, 실수 위의 표현은 그 강의도 다루지 않습니다. 모든 $n$에서 대칭군 $S_n$의 기약 표현을 만들고 지표를 구하는 일은 뒤의 강의 "대칭군의 표현론"이 합니다.

내용은 Anupam Singh 의 강의 노트 *Representation Theory of Finite Groups*(출처 항목 `singh-representation-theory-of-finite-groups`)의 증명 순서를 바탕으로 하고, 진술과 용어는 Etingof 등의 *Introduction to Representation Theory*(출처 항목 `etingof-introduction-to-representation-theory`)를 함께 씁니다. 출처가 증명을 비워 두거나 연습문제로 돌린 곳은 직접 증명하고, 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

"수학의 언어", "정수론 입문", "추상대수", "군의 작용과 실로우 정리", "군론 2", "선형대수"에서 "선형대수 4"까지의 강의, "복소수", "복소 선형대수"를 배웠다고 가정합니다. 그 밖에 가군과 유클리드 정역 위의 구조 정리의 내부 직합, 다항식환과 체의 다항식, 해석학 입문의 재귀 정리, 조합론과 그래프 이론의 유한집합 위의 합을 빌립니다.
