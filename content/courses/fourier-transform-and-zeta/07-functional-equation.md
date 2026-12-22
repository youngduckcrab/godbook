---
title: 제타 함수의 함수 방정식
summary: 세타 함수에 거듭제곱을 곱해 적분하면 제타 함수가 나온다는 것에서 시작해, 적분을 1 에서 나누고 세타 함수의 변환식을 써서 완비 제타 함수를 만든다. 이것으로 제타 함수를 1 을 뺀 복소평면 전체로 넓히고, 그런 정칙함수가 하나뿐임을 증명한 뒤, s 와 1 − s 에서의 값을 잇는 함수 방정식을 얻는다.
concepts:
  - mellin-transform-of-theta-function
  - theta-tail-integral
  - completed-zeta-function
  - zeta-on-the-punctured-plane
  - functional-equation-of-zeta
  - entire-form-of-completed-zeta
---

5단원의 [[theta-transformation-formula|세타 함수의 변환식]]과 [[theta-function-estimates|세타 함수의 어림]], 6단원의 [[complex-gamma-function|복소 감마함수]]와 [[extended-gamma-function|감마함수의 연장과 극]], 1단원의 [[termwise-integration-of-improper-integrals|이상적분의 항별 적분]]을 먼저 읽는다고 가정합니다. 소수 정리 강의의 [[riemann-zeta-function|리만 제타 함수]]와 [[zeta-continuation|제타 함수의 연장]]도 씁니다. 그 강의에서 제타 함수는 먼저 $\operatorname{Re} s > 1$에서 급수로 정해졌고, 이어 $\operatorname{Re} s > 0$에서 $1$을 뺀 곳까지 넓혀졌습니다. 이 단원에서는 $1$을 뺀 복소평면 전체로 넓히고, 왼쪽과 오른쪽을 잇는 대칭을 증명합니다.

출발점은 [[mellin-transform-of-theta-function|세타 함수의 멜린 적분]]입니다. $\exp(-\pi n^2 t)$에 $t^{s/2-1}$을 곱해 $0$부터 무한대까지 적분하면 감마함수의 값과 $n^{-s}$이 나옵니다. $n$에 대해 더하면 왼쪽은 세타 함수의 적분이, 오른쪽은 $\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s)$가 됩니다. 더하기와 적분의 차례를 바꾸어도 된다는 것은 항별 적분 정리의 가정을 확인해 보입니다. 이 적분은 $\operatorname{Re} s > 1$에서만 절대수렴하고, 막히는 곳은 $t$가 $0$에 가까운 쪽입니다.

그래서 $1$부터의 적분을 먼저 따로 봅니다. [[theta-tail-integral|1 부터의 세타 적분]] $\mathsf{W}(s)$는 $\mathsf{T}(t) - 1$이 지수함수만큼 빠르게 줄어드는 덕에 모든 복소수 $s$에서 수렴하고, 6단원의 [[holomorphic-improper-parameter-integral|매개변수에 대해 정칙인 이상적분]]에 의해 정함수입니다. 두 거듭제곱 $t^{s/2-1}$과 $t^{(1-s)/2-1}$을 함께 넣어 두었으므로 $s$를 $1 - s$로 바꾸어도 변하지 않습니다.

[[completed-zeta-function|완비 제타 함수]] $\Upsilon$은 $\mathsf{W}(s)$에서 $\frac{1}{s}$과 $\frac{1}{1 - s}$을 뺀 것입니다. 이 단원의 가운데에 있는 계산은 $\operatorname{Re} s > 1$에서 이것이 $\pi^{-s/2}\,\Gamma(s/2)\,\zeta(s)$와 같다는 것입니다. 멜린 적분을 $1$에서 나누고 $0$ 쪽에서 $t$를 $1/t$로 바꾸면, 세타 함수의 변환식이 그 적분을 다시 $1$부터의 적분으로 고쳐 줍니다. 두 분수는 그때 떨어져 나오는 거듭제곱의 적분입니다.

$\Upsilon$은 $0$과 $1$ 밖의 모든 곳에 있으므로, 앞의 등식을 $\zeta(s)$에 대해 풀면 왼쪽에서도 값을 정할 수 있습니다. [[zeta-on-the-punctured-plane|제타 함수를 ℂ − {1} 로 넓히기]]에서는 $\Gamma(s/2)$로 나누는 대신 그 역수인 정함수 $\mathsf{G}(s/2)$를 곱하고, $s = 0$에서 일어나는 상쇄를 식에 미리 반영합니다. 이렇게 만든 함수가 소수 정리 강의의 제타 함수와 겹치는 곳에서 같고, 급수에서 출발해 $\mathbb{C} - \{1\}$로 넓힌 정칙함수가 이것뿐이라는 것을 보인 다음에야 같은 이름 $\zeta$로 부릅니다. $1$은 위수가 $1$이고 유수가 $1$인 극입니다.

[[functional-equation-of-zeta|제타 함수의 함수 방정식]]은 $\Upsilon(1 - s) = \Upsilon(s)$를 제타 함수로 옮겨 적은 것입니다. 감마함수로 쓰면 눈에 익은 꼴이 되지만 $s$가 음의 짝수이거나 $3$ 이상의 홀수일 때는 감마함수의 값이 없습니다. $\mathsf{G}$로 쓰면 $0$과 $1$ 밖의 모든 $s$에서 성립합니다. $s = 2$를 넣으면 $\zeta(-1) = -\frac{1}{12}$이, $s = 3$을 넣으면 $\zeta(-2) = 0$이 나옵니다.

끝으로 [[entire-form-of-completed-zeta|극을 없앤 완비 제타 함수]]는 $\Upsilon(s)$에 $s(s - 1)$을 곱해 두 극을 한꺼번에 없앤 정함수입니다. 대칭은 그대로 남고, 실수에서는 값이 늘 양수입니다. 리만의 $\xi$라고 불리는 함수가 이것의 절반입니다.
