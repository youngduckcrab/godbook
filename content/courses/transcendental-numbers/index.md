---
title: 무리수와 초월수
title_en: Irrational and Transcendental Numbers
summary: e 와 π 의 무리성과 니븐 정리에서 시작해, 대수적 수의 체와 초월수의 존재, 리우빌의 근사 정리와 리우빌 수, e 의 초월성과 연분수, π 의 초월성과 원적 문제의 불가능성, 린데만–바이어슈트라스 정리와 대수적 독립을 다루는 강의입니다.
level: undergrad
order: 46
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-3, analysis-intro, linear-algebra, riemann-integral, series-and-power-series, abstract-algebra, complex-numbers, polynomials-fields-and-galois, groebner-bases, representation-theory-of-finite-groups, analytic-number-theory-intro, field-theory-2, set-theory-size-order-choice, lebesgue-integration, discrete-probability, mathematical-logic-intro, combinatorics-and-graphs, differential-geometry-of-surfaces, vector-calculus]
status: in-progress
planned_units:
  - 유리수 근사와 리우빌 수
  - 에르미트 합과 e
  - e 의 연분수
  - π 의 초월성과 원적 문제
  - 린데만–바이어슈트라스 정리
  - 따름과 대수적 독립
---

정수를 정수로 나누어 얻을 수 없는 실수가 무리수입니다. 한 걸음 더 나아가, 정수를 계수로 갖고 0 이 아닌 다항식의 근으로도 나타나지 않는 수를 초월수라고 합니다. $\sqrt{2}$는 무리수이지만 $X^2 - 2$의 근이므로 초월수가 아닙니다. 이 강의는 $e$와 $\pi$를 중심으로, 주어진 수가 무리수인지 또는 초월수인지를 어떻게 증명하는지 배웁니다.

증명들의 뼈대는 하나입니다. $0$이 아닌 정수의 절댓값은 $1$ 이상입니다. 그래서 어떤 수가 유리수이거나 대수적 수라고 가정하고, 그 가정에서 $0$이 아니면서 절댓값이 $1$보다 작은 정수를 만들어 내면 모순입니다. $e$의 무리성처럼 짧은 증명에서도, 린데만–바이어슈트라스 정리처럼 긴 증명에서도 이 생각을 씁니다. 정수임을 보이는 쪽에는 대수가, 작다는 것을 보이는 쪽에는 해석이 필요합니다.

여덟 단원으로 이루어집니다. 첫 단원은 무리수를 판정하는 방법을 모읍니다. 둘째 단원은 대수적 수 전체가 체이고 가산 개뿐이라는 것에서 초월수의 존재를 얻고, 셋째 단원은 대수적 수가 유리수로 너무 잘 근사되지 않는다는 리우빌의 정리로 초월수를 직접 만듭니다. 넷째와 다섯째 단원은 $e$의 초월성과 연분수 전개를, 여섯째 단원은 $\pi$의 초월성과 그 따름인 원적 문제의 불가능성을 다룹니다. 일곱째 단원은 이 결과들을 아우르는 린데만–바이어슈트라스 정리를 증명하고, 마지막 단원은 로그와 삼각함수의 값, 여러 수의 대수적 독립에 관한 따름을 끌어냅니다.

내용은 Sever Angel Popescu 의 린데만–바이어슈트라스 정리 해설(출처 항목 `popescu-lindemann-weierstrass`), Lorenz Milla 의 $\pi$의 초월성 해설(출처 항목 `milla-transcendence-of-pi`), Sophie Bernard 등의 $e$와 $\pi$의 초월성의 형식 증명(출처 항목 `bernard-bertot-rideau-strub-transcendence`)을 중심으로, Isabelle 의 형식 증명 모음과 mathlib4 의 형식 증명(출처 항목 `afp-transcendental-numbers`, `mathlib4-transcendental-numbers`)을 함께 참고합니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

이 강의는 증명 없이 받아들이는 사실을 새로 두지 않고, 선택 공리(가산 선택과 의존 선택을 포함해)를 쓰지 않습니다. 실수와 복소수를 구별하여, 실수 $x$를 복소수로 볼 때는 앞의 강의들처럼 $\iota(x)$로 씁니다.
