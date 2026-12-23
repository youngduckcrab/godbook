---
title: 이차형식과 하세–민코프스키 정리
title_en: Quadratic Forms and the Hasse–Minkowski Theorem
summary: 체 위의 이차형식과 대각화, 비트의 소거 정리, 힐베르트 기호와 곱 공식, p진수체 위의 이차형식의 분류, 하세–민코프스키 정리, 유리수 위의 이차형식의 동치, 세 제곱수의 합과 네 제곱수의 합, 유한 사영평면에 관한 브루크–라이저 정리.
level: undergrad
order: 42
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-2, number-theory-3, analysis-intro, linear-algebra, linear-algebra-2, linear-algebra-3, complex-linear-algebra, abstract-algebra, polynomials-fields-and-galois, ring-theory-2, modules-over-euclidean-domains, representation-theory-2, quadratic-number-fields, elliptic-curves-intro, dirichlet-theorem, p-adic-numbers]
status: in-progress
planned_units:
  - 체 위의 이차형식
  - 나타내는 값과 소거
  - 힐베르트 기호
  - ℚ_p 위의 이차형식
  - 하세–민코프스키 정리
  - ℚ 위의 동치
  - 제곱수의 합
  - 유한 사영평면
---

어떤 자연수가 세 정수의 제곱의 합일까요? $x^2 + y^2 = 3z^2$을 만족하는 유리수 $x$, $y$, $z$는 모두 $0$일 때뿐일까요? 이런 물음에 나오는 식은 모든 항의 차수가 $2$인 식입니다. 이런 식으로 정한 함수를 이차형식이라 합니다. 이 강의는 계수가 유리수인 이차형식이 유리수에서 어떤 값을 갖는지, 두 이차형식이 언제 변수를 바꾸어 서로 옮겨지는지를 다룹니다.

유리수만 보고 이런 물음에 답하기는 어렵습니다. 그런데 유리수체는 실수체에 들어 있고, 소수 $p$마다 $p$진수체 $\mathbb{Q}_p$로도 옮겨집니다. 실수에서는 부호만 보면 되고, $\mathbb{Q}_p$에서는 법 $p$와 법 $8$의 합동식으로 답을 낼 수 있습니다. 이 강의의 목표는 $0$이 아닌 벡터에서 값이 $0$이 되는지를 유리수에서 판정하는 문제가 실수와 모든 $p$진수에서 판정하는 문제로 바뀐다는 하세–민코프스키 정리를 증명하고, 그것으로 제곱수의 합에 관한 고전적인 정리들을 얻는 것입니다.

여덟 단원으로 이루어집니다. 앞의 두 단원은 표수가 $2$가 아닌 체 위의 이차형식의 일반론입니다. 이차형식을 대칭행렬로 나타내고, 섞인 항이 없는 꼴로 바꾸고, 공통인 항을 지우는 소거 정리를 증명합니다. 다음 두 단원은 이차방정식 $ax^2 + by^2 = z^2$이 풀리는지를 기록하는 힐베르트 기호를 계산하고, 그 기호로 $\mathbb{Q}_p$ 위의 이차형식을 분류합니다. 다섯째 단원이 하세–민코프스키 정리의 증명이고, 여섯째 단원은 같은 방법으로 유리수 위의 이차형식의 동치를 판정합니다. 마지막 두 단원은 응용입니다. 세 제곱수의 합과 네 제곱수의 합에 관한 정리, 그리고 유한 사영평면의 위수에 관한 브루크–라이저 정리를 증명합니다.

내용은 Rainer Schulze-Pillot 의 *Lecture Notes on Quadratic Forms and their Arithmetic*(출처 항목 `schulze-pillot-quadratic-forms`)을 바탕으로 하고, Oliver W. Gnilke 등의 *Invariants of Quadratic Forms and applications in Design Theory*(출처 항목 `gnilke-et-al-quadratic-form-invariants`)와 공개된 형식 증명의 계획서와 원본을 함께 봅니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리를 쓰지 않습니다. 이차형식의 스칼라의 체는 늘 표수가 $2$가 아니고 벡터공간은 유한차원입니다. 계수가 $a_1, \dots, a_n$이고 섞인 항이 없는 이차형식은 $\mathsf{q}[a_1, \dots, a_n]$으로 씁니다. 다른 책에서는 꺾쇠괄호를 쓰는 일이 많지만, 이 사이트에서 꺾쇠괄호는 내적과 생성한 부분군에 씁니다. 실수체에 관한 조건과 $\mathbb{Q}_p$에 관한 조건은 늘 나누어 적고, 실수를 가리키는 소수를 따로 두지 않습니다.

이 강의는 표수가 $2$인 체 위의 이차형식, 정수 위의 이차형식의 분류, 유리수체의 유한 확대체 위의 하세–민코프스키 정리, 제곱수의 합으로 쓰는 방법의 개수를 다루지 않습니다.
