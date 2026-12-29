---
title: 양자 정보와 양자 계산 입문
title_en: Introduction to Quantum Information and Quantum Computation
summary: 유한차원 복소 내적공간의 선형대수와 유한 확률만으로 양자 정보의 기본 정의와 정리를 세우는 강의이다. 상태벡터와 측정을 수학적 정의로 두고, 거기서 나오는 확률을 증명으로 계산한다.
level: undergrad
order: 74
track: 대수
requires: [language-of-math, analysis-intro, linear-algebra, number-theory-intro, abstract-algebra, group-actions-and-sylow, polynomials-fields-and-galois, complex-linear-algebra, complex-numbers, number-theory-2, combinatorics-and-graphs, discrete-probability, number-theory-3, representation-theory-of-finite-groups, primality-and-factoring, representation-theory-2, field-theory-2, riemann-integral, coding-theory, additive-combinatorics-intro]
status: in-progress
planned_units:
  - 물음 알고리즘
  - 푸리에 변환과 인수분해
  - 양자 오류 정정
---

양자 컴퓨터에 관한 글을 읽으면 "동시에 여러 상태에 있다" 같은 말을 자주 만납니다. 이 강의는 그런 말 대신 정의와 증명으로 같은 이야기를 합니다. 양자 정보의 정의에 필요한 것은 유한차원 복소 내적공간의 선형대수와, 결과가 유한 개인 확률입니다. 인수분해를 다룰 때는 정수론도 씁니다. 물리학의 지식은 쓰지 않습니다.

출발점은 유한집합 $X$ 위의 복소수 값 함수의 공간 $\mathbb{C}^X$입니다. 노름이 $1$인 함수를 상태벡터라 하고, 유니터리 사상으로 상태벡터를 옮기며, 직교사영으로 확률을 정합니다. 이 강의에서 상태벡터와 측정은 자연에 관한 가정이 아니라 수학의 정의입니다. 실험에서 무엇을 뜻하는지는 진술과 증명 밖의 설명에만 적습니다. "상태"라는 말을 혼자 쓰지 않고 언제나 상태벡터라고 적는 것도 정의가 무엇인지 분명히 하려는 것입니다.

기호는 앞 강의의 것을 이어 씁니다. 내적은 첫째 자리에 대하여 선형이고 둘째 자리에 켤레가 붙습니다. 작용소의 합성 $S \circ T$는 $ST$로 줄이고, 항등사상은 허수단위 $i$와 헷갈리지 않도록 $\mathsf{I}$로 씁니다. 책에서 $|x\rangle$로 쓰는 벡터는 $e_x$, $|u\rangle\langle v|$로 쓰는 작용소는 $uv^*$입니다.

내용은 John Watrous 의 *Understanding Quantum Information and Computation*(출처 항목 `watrous-quantum-information`)을 주로 따르고, Ronald de Wolf 의 *Quantum Computing: Lecture Notes*(출처 항목 `de-wolf-quantum-computing`)를 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다.
