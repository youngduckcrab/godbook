---
title: p진수 입문
title_en: Introduction to p-adic Numbers
summary: 체 위의 절댓값과 p진 절댓값, 오스트로프스키 정리와 절댓값의 곱 공식, 거리공간과 체의 완비화, p진수체와 p진 정수환의 구성, p진 전개와 p진 정수환의 위상, p진 급수와 지수·로그, 헨젤 보조정리와 p진수체의 제곱수, 르장드르 정리와 세 변수 대각형의 국소–대역 원리.
level: undergrad
order: 39
track: 대수
requires: [language-of-math, number-theory-intro, number-theory-2, number-theory-3, analysis-intro, linear-algebra, linear-algebra-2, abstract-algebra, topology-intro, riemann-integral, metric-spaces-and-completeness, series-and-power-series, complex-numbers, topology-2, lebesgue-integration, group-actions-and-sylow, polynomials-fields-and-galois, ring-theory-2, analytic-number-theory-intro, elliptic-curves-intro, quadratic-number-fields, set-theory-size-order-choice]
status: complete
planned_units: []
---

두 유리수가 가깝다는 것을 보통은 수직선 위의 거리로 잽니다. 소수 $p$를 하나 정하고, 두 수의 차가 $p$의 큰 거듭제곱으로 나누어떨어질수록 가깝다고 해도 거리가 됩니다. 이 거리로 유리수의 빈틈을 메우면 실수체와는 전혀 다른 체, $p$진수체 $\mathbb{Q}_p$를 얻습니다.

이렇게 하는 까닭은 정수론의 합동식 계산이 극한의 말로 바뀌기 때문입니다. 방정식을 법 $p$로, 법 $p^2$으로, 법 $p^3$으로 차례로 풀어 가는 일은 $\mathbb{Q}_p$에서 근에 점점 가까이 가는 일입니다. 완비성과 콤팩트성 같은 거리공간의 도구를 정수의 문제에 쓸 수 있게 됩니다. 이 강의의 목표는 $\mathbb{Q}_p$를 만들고 그 위에서 급수와 방정식을 다루며, 실수와 모든 $p$진수에서 알게 된 것으로 유리수에 관해 무엇을 말할 수 있는지 살펴보는 것입니다.

여덟 단원으로 이루어집니다. 앞의 두 단원은 체 위의 절댓값을 정의하고 유리수체의 절댓값을 모두 찾습니다. 다음 두 단원은 거리공간과 체를 완비화하는 방법을 다루고, $\mathbb{Q}_p$를 합동식의 열로 만든 뒤 그것이 유리수체의 완비화임을 확인합니다. 이어서 $p$진 정수환의 아이디얼과 콤팩트성, $p$진 급수와 지수함수·로그, 근을 어림값에서 찾아내는 헨젤 보조정리를 차례로 배웁니다. 마지막 단원은 실수체와 모든 $\mathbb{Q}_p$에서 풀리는 방정식이 유리수체에서도 풀리는지를 묻습니다. $ax^2 + by^2 + cz^2 = 0$에서는 그렇다는 것을 르장드르 정리로 증명하고, 그렇지 않은 방정식의 예를 봅니다.

내용은 William Stein 의 *Algebraic Number Theory, a Computational Approach*(출처 항목 `stein-algebraic-number-theory`)의 절댓값과 완비화에 관한 장을 중심으로, Stephen Semmes 의 *Notes on p-adic numbers*(출처 항목 `semmes-p-adic-numbers`)와 Evan Chen 의 *An Infinitely Large Napkin*(출처 항목 `chen-napkin`)의 $p$진수 장, Xavier Caruso 의 *Computations with p-adic numbers*(출처 항목 `caruso-p-adic-computations`)를 함께 참고합니다. 마지막 단원은 Wayne Aitken 과 Franz Lemmermeyer 의 *Counterexamples to the Hasse principle*(출처 항목 `aitken-lemmermeyer-hasse`)에도 기댑니다. 출처와 진술이나 증명이 다른 곳은 각 항목의 출처 메모에 적습니다.

강의 전체에 걸쳐 따로 정한 것이 있습니다. 증명 없이 새로 받아들이는 사실은 없고, 선택 공리를 쓰지 않습니다. 절댓값은 삼각부등식을 만족하는 것만 가리킵니다. 유리수에서 $p$가 몇 번 나누어떨어지는지를 나타내는 정수는 강의 "타원곡선 입문"에서 정한 "유리수에서 $p$의 지수"를 그대로 쓰고, $0$의 지수는 두지 않습니다. 보통 절댓값의 이름 $|\cdot|_{\infty}$에 있는 $\infty$는 이름의 일부이고 수가 아닙니다. $\mathbb{Z}_n$은 앞의 강의들처럼 법 $n$의 정수의 환을 뜻합니다.

이 강의는 변수의 개수가 셋이 아닌 이차 방정식에 대한 하세–민코프스키 정리, 힐베르트 기호, $\mathbb{Q}_p$의 확대체, $p$진수체 위의 적분을 다루지 않습니다. 이 가운데 하세–민코프스키 정리는 강의 "이차형식과 하세–민코프스키 정리"가 변수의 개수에 상관없이 증명합니다.
