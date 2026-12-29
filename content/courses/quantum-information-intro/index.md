---
title: 양자 정보와 양자 계산 입문
title_en: Introduction to Quantum Information and Quantum Computation
summary: 유한차원 복소 내적공간의 선형대수와 유한 확률로 상태벡터와 측정을 정의하고, 거기서 나오는 확률을 증명으로 계산하는 강의이다. 얽힘과 그 쓰임, 밀도작용소와 일반 측정, 양자 회로와 게이트의 만능성, 사이먼과 그로버의 물음 알고리즘, 쇼어의 인수분해 알고리즘, 양자 오류 정정을 다룬다. 뒤쪽 단원에서는 대수적 정수, 정수론, 부호 이론도 쓴다.
level: undergrad
order: 74
track: 대수
requires: [language-of-math, analysis-intro, linear-algebra, number-theory-intro, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois, complex-linear-algebra, complex-numbers, number-theory-2, combinatorics-and-graphs, discrete-probability, number-theory-3, representation-theory-of-finite-groups, primality-and-factoring, representation-theory-2, field-theory-2, riemann-integral, coding-theory, additive-combinatorics-intro, group-theory-2]
status: in-progress
planned_units: []
---

양자 컴퓨터에 관한 글을 읽으면 "동시에 여러 상태에 있다" 같은 말을 자주 만납니다. 이 강의는 그런 말 대신 정의와 증명으로 같은 이야기를 합니다. 양자 정보의 정의에 필요한 것은 유한차원 복소 내적공간의 선형대수와, 결과가 유한 개인 확률입니다. 뒤로 가면 다른 분야의 도구도 씁니다. 게이트 몇 개로 모든 유니터리 사상을 어림할 때는 대수적 정수를, 인수분해를 다룰 때는 정수론을, 물음 알고리즘과 오류 정정에서는 부호 이론을 씁니다. 물리학의 지식은 쓰지 않습니다.

출발점은 유한집합 $X$ 위의 복소수 값 함수의 공간 $\mathbb{C}^X$입니다. 노름이 $1$인 함수를 상태벡터라 하고, 유니터리 사상으로 상태벡터를 옮기며, 직교사영으로 확률을 정합니다. 이 강의에서 상태벡터와 측정은 자연에 관한 가정이 아니라 수학의 정의입니다. 실험에서 무엇을 뜻하는지는 진술과 증명 밖의 설명에만 적습니다. "상태"라는 말을 혼자 쓰지 않고 언제나 상태벡터라고 적는 것도 정의가 무엇인지 분명히 하려는 것입니다.

단원은 여덟 개입니다. 앞의 네 단원은 정의와 기본 정리를 세웁니다. 상태벡터와 측정에서 시작하여, 레지스터를 합칠 때 생기는 얽힘과 그 쓰임을 보고, 상태벡터를 확률로 섞거나 합친 레지스터의 일부를 버린 것을 밀도작용소로 다룹니다. 다섯째 단원은 유니터리 사상을 적은 종류의 게이트로 만드는 양자 회로입니다. 여섯째 단원은 함수의 값을 묻는 횟수로 양자 알고리즘과 고전 알고리즘을 견주고, 일곱째 단원은 양자 푸리에 변환으로 위수를 구하여 수를 인수분해하는 쇼어 알고리즘을 다룹니다. 마지막 단원은 오류가 생긴 상태벡터를 되돌리는 양자 오류 정정입니다.

기호는 앞 강의의 것을 이어 씁니다. 내적은 첫째 자리에 대하여 선형이고 둘째 자리에 켤레가 붙습니다. 작용소의 합성 $S \circ T$는 $ST$로 줄이고, 항등사상은 허수단위 $i$와 헷갈리지 않도록 $\mathsf{I}$로 씁니다. 책에서 $|x\rangle$로 쓰는 벡터는 $e_x$, $|u\rangle\langle v|$로 쓰는 작용소는 $uv^*$입니다.

내용은 John Watrous 의 *Understanding Quantum Information and Computation*(출처 항목 `watrous-quantum-information`)을 주로 따르고, Ronald de Wolf 의 *Quantum Computing: Lecture Notes*(출처 항목 `de-wolf-quantum-computing`)를 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다.
