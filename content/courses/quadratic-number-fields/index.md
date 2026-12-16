---
title: "대수적 정수론 입문: 이차 수체"
title_en: "Introduction to Algebraic Number Theory: Quadratic Fields"
summary: ℚ 에 제곱 인수가 없는 정수 d 의 제곱근 √d 를 붙인 이차 수체와 그 켤레, 노름과 대각합에서 시작해, 이차 수체의 정수환, 원소의 분해와 가역원, 아이디얼의 표준 기저와 노름, 아이디얼의 유일 인수분해, 소수의 분해, 아이디얼 류군과 류수를 다루는 강의입니다.
level: undergrad
order: 21
track: 대수
requires: [language-of-math, number-theory-intro, abstract-algebra, linear-algebra, analysis-intro, linear-algebra-2, complex-numbers, polynomials-fields-and-galois, ring-theory-2, number-theory-3, analytic-number-theory-intro, field-theory-2, complex-linear-algebra, modules-over-euclidean-domains, representation-theory-of-finite-groups, group-theory-2, group-actions-and-sylow]
status: in-progress
planned_units:
  - 아이디얼의 유일 인수분해
  - 소수의 분해
  - 아이디얼 류군
  - 류수 계산과 실이차체의 가역원
---

정수 $6$은 $2 \cdot 3$으로 쓰이지만, $\sqrt{-5}$를 붙인 수의 세계에서는 $(1 + \sqrt{-5})(1 - \sqrt{-5})$로도 쓰입니다. 정수의 소인수분해가 하나뿐이라는 사실이 이런 수의 세계에서는 깨질 수 있습니다. 대수적 정수론은 유리수에 대수적인 수를 붙인 체와 그 안의 "정수"를 연구하고, 깨진 유일 인수분해를 원소 대신 아이디얼에서 되살립니다. 이 강의는 그 가장 단순한 경우인 이차 수체, 곧 $\mathbb{Q}$에 $\sqrt{d}$ 하나를 붙인 체에서 이 이야기를 처음부터 끝까지 따라갑니다.

강의는 제곱 인수가 없는 정수 $d$와 이차 수체 $\iota(\mathbb{Q})(\sqrt{d})$, 그 켤레 $\sigma_d$, 노름 $\operatorname{Nm}_d$과 대각합 $\operatorname{Tr}_d$에서 시작합니다. 그다음 정수환과 그 원소의 분해, 가역원을 다루고, 아이디얼의 곱과 노름, 유일 인수분해, 소수가 정수환에서 어떻게 갈라지는지, 아이디얼 류군이 유한하다는 것과 작은 $d$에서의 류수 계산으로 나아갑니다. 일반 데데킨트 정역은 두지 않고 이차 수체에서만 증명합니다.

수학의 언어와 정수론 입문의 소수와 최대공약수, 해석학 입문의 실수의 순서와 제곱근, 다항식환과 체의 단순 대수적 확대·최소다항식과 체를 다른 체에 넣는 $\iota$, 복소수 강의의 복소수체와 켤레복소수 위에 서 있습니다. 실수 속의 $\mathbb{Q}(\sqrt{d})$와 그 노름 $N_d$는 정수론 3 의 것을, 가우스 정수와 그 노름은 환론 2 의 것을, 차수가 $2$인 확대는 체론 2 의 것을, 제곱 인수가 없는 수는 해석적 정수론 입문의 것을 그대로 인용하고, 이 강의의 노름이 정수론 3 과 환론 2 의 노름과 같은 값임을 진술합니다. 노름을 행렬의 행렬식과 대각합으로 보는 데는 선형대수와 선형대수 2 의 것을 씁니다. 정수환에는 유한군의 표현론의 대수적 정수, 가군 강의의 자유 가군과 계수, 복소 선형대수의 가환환 위의 행렬과 행렬식을 씁니다.

내용은 William Stein 의 *Algebraic Number Theory, a Computational Approach*(출처 항목 `stein-algebraic-number-theory`)와 Evan Chen 의 *An Infinitely Large Napkin*(출처 항목 `chen-napkin`)의 대수적 정수론 장들을 바탕으로 합니다. 출처가 증명을 넘기거나 다르게 한 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 이차 수체는 복소수체 $\mathbb{C}$의 부분체로 정의하고, 유리수는 $\iota$로 옮겨 $\mathbb{C}$ 안의 원소로 씁니다.
