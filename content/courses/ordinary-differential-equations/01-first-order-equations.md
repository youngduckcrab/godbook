---
title: 1계 방정식의 풀이
summary: 적분 하나로 푸는 방정식, 변수분리형 방정식, 적분인자로 푸는 1계 선형 방정식을 풀고, 해가 어느 구간에서 있으며 하나뿐인지를 정한다.
concepts:
  - ode-integral-solutions
  - separable-equation
  - separable-equation-examples
  - first-order-linear-equation
  - first-order-linear-equation-examples
---

거리공간과 완비성 강의의 [[initial-value-problem-and-integral-equation|초깃값 문제와 적분방정식]]과 피카르 정리는 초깃값 문제 $y' = F(x, y)$, $y(x_0) = y_0$의 해가 짧은 구간에서 하나뿐임을 보였지만, 해를 식으로 주지는 않았습니다. 이 단원은 $F$가 특별한 꼴일 때 해를 실제로 구하고, 그 해가 어느 구간에서 있으며 하나뿐인지를 정합니다. 해석학 입문과 리만 적분의 미적분의 기본정리, 연쇄법칙, 역함수의 미분, 지수함수와 로그가 도구입니다.

먼저 [[ode-integral-solutions|적분으로 푸는 방정식]]에서 오른쪽이 $x$만의 함수인 $y' = f(x)$를 풉니다. 구간 위에서 미분방정식의 해라는 말도 여기서 정합니다. 이 방정식의 해는 적분 하나로 정해지고 정의역의 구간 전체에서 있습니다. 뒤의 두 방정식은 모두 이 꼴로 바꾸어 풉니다.

[[separable-equation|변수분리형 방정식]] $y' = f(x)\,g(y)$는 $g$로 나누고 연쇄법칙을 쓰면 $y' = f(x)$ 꼴이 됩니다. 나눌 수 없는 $g$의 근에는 상수 해가 있고, 적분한 식을 $y$에 대해 풀 때 해가 있는 구간이 정의역보다 좁아질 수 있습니다. [[separable-equation-examples|변수분리형 방정식의 예]]에서 해가 유한한 곳에서 끝나는 경우, 실수 전체에서 있는 경우, 근에 닿아 상수 해로 이어지는 경우를 봅니다.

[[first-order-linear-equation|1계 선형 방정식과 적분인자]] $y' = a(x)\,y + b(x)$는 적분인자를 곱해 $y' = f(x)$ 꼴로 바꿉니다. 적분인자는 어디서도 $0$이 아니므로 해 전체를 얻고, 초깃값 문제의 해가 계수가 연속인 구간 전체에서 하나 있습니다. 동차 방정식의 해가 한 점에서 $0$이면 영함수라는 것과 지수 성장 방정식 $y' = ky$도 이 항목에 있습니다. [[first-order-linear-equation-examples|1계 선형 방정식의 예]]에서 공식을 몇 가지 방정식에 씁니다.
