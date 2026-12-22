---
title: 복소 감마함수
summary: 매개변수에 대해 정칙인 함수의 적분과 이상적분에 관한 두 정리로 오른쪽 반평면 위의 복소 감마함수를 만들고, 곱의 극한으로 만든 정함수 𝖦 가 그 역수임을 증명한다. 이것으로 감마함수를 0 이하의 정수를 뺀 복소평면으로 넓혀 극과 유수를 구하고, 사인의 곱과 반사 공식, 배가 공식을 얻는다.
concepts:
  - holomorphic-parameter-integral
  - holomorphic-improper-parameter-integral
  - complex-gamma-function
  - gamma-limit-product
  - reciprocal-of-gamma-function
  - zeros-of-reciprocal-gamma
  - extended-gamma-function
  - euler-sine-product-and-reflection-formula
  - gamma-duplication-formula
---

소수 정리 강의의 1단원에서 증명한 [[weierstrass-convergence-theorem|정칙함수열의 바이어슈트라스 정리]]와 [[complex-power-of-a-positive-real|양수의 복소 거듭제곱]], 이상적분 강의의 실수의 [[gamma-function|감마함수]], 4단원의 [[partial-fractions-of-hyperbolic-cotangent|쌍곡코탄젠트의 부분분수 급수]]를 먼저 읽는다고 가정합니다. 이 단원은 감마함수를 두 길로 만듭니다. 하나는 적분이고 하나는 곱의 극한입니다. 적분은 오른쪽 반평면에서만 수렴하지만 계산에 쓰기 좋고, 곱의 극한은 복소평면 전체에서 뜻이 있습니다. 두 길에서 나온 함수가 서로의 역수라는 것이 단원의 가운데에 있습니다.

[[holomorphic-parameter-integral|매개변수에 대해 정칙인 적분]]은 적분으로 만드는 방법입니다. 닫힌구간의 점 $t$마다 $s$의 정칙함수 $h(t, s)$가 있고 $h$가 두 변수에 대해 연속이면, $t$로 적분한 것도 $s$의 정칙함수입니다. 구간을 $n$등분해 만든 유한 합이 적분으로 다가가는데, 콤팩트 집합 위의 고른 연속이 그 속도가 $s$에 따르지 않게 해 줍니다. 적분 안에서 $s$로 미분해도 된다는 것까지 얻습니다.

[[holomorphic-improper-parameter-integral|매개변수에 대해 정칙인 이상적분]]은 구간이 $(0, \infty)$처럼 끝점을 품지 않을 때의 정리입니다. 점마다 그 둘레에서 피적분함수를 함께 누르는 함수가 있고 그 이상적분이 수렴하면, 닫힌구간으로 자른 적분이 국소적으로 고르게 수렴하므로 앞의 정리와 바이어슈트라스 정리를 이어 쓸 수 있습니다. 이것을 $t^{s-1}\exp(-t)$에 쓰면 [[complex-gamma-function|복소 감마함수]]가 $\operatorname{Re} s > 0$에서 정칙이라는 것이 나옵니다. 실수에서는 이미 아는 감마함수와 같고, 점화식 $\Gamma(s + 1) = s\,\Gamma(s)$도 그대로입니다. $\exp(-\lambda t)$를 넣은 적분이 $\lambda^{-s}\,\Gamma(s)$라는 등식도 여기서 얻습니다.

[[gamma-limit-product|감마함수의 역수를 만드는 극한]]은 곱으로 만드는 방법입니다. $0, -1, -2, \dots$에서 $0$이 되는 함수를 얻으려고 $s(s + 1) \cdots (s + n)$을 생각하고, 크기를 맞추려고 $n^{-s}/n!$을 곱합니다. 이웃한 두 항은 $1 + s/n$과 $(1 - 1/n)^s$의 곱만큼 다르고, 이 곱은 $1$과 $1/n^2$ 크기밖에 차이 나지 않습니다. 이 어림이 모든 원판 위에서 고른 수렴을 주므로 극한 $\mathsf{G}$는 정함수입니다. $\mathsf{G}(s) = s\,\mathsf{G}(s + 1)$이라는 관계식과 $\mathsf{G}(m + 1) = 1/m!$이라는 값은 계승의 점화식을 떠올리게 합니다. 이웃한 두 항의 관계는 나누지 않는 꼴로 씁니다. $s = 0, -1, -2, \dots$에서는 $\mathsf{G}_{n-1}(s)$가 $0$일 수 있기 때문입니다.

[[reciprocal-of-gamma-function|감마함수의 역수]]에서 두 길이 만납니다. $\exp(-t)$를 $(1 - t/n)^n$으로 바꾸어 $0$부터 $n$까지 적분하면 부분적분으로 끝까지 계산되고, 그 값이 정확히 $1/\mathsf{G}_n(s)$입니다. 바꾸면서 생긴 오차는 $\Gamma(\operatorname{Re} s + 2)/n$ 이하이므로 $\Gamma(s)\,\mathsf{G}(s) = 1$입니다. 그래서 오른쪽 반평면에서 $\mathsf{G}$는 $0$이 되지 않고, 관계식으로 왼쪽까지 옮기면 [[zeros-of-reciprocal-gamma|감마함수의 역수의 영점]]이 $0, -1, -2, \dots$뿐이며 모두 중복도 $1$이라는 것을 알게 됩니다.

[[extended-gamma-function|감마함수의 연장과 극]]은 이 결과를 뒤집어 읽습니다. $\mathsf{G}$의 영점을 뺀 곳에서 $\Gamma(s) = 1/\mathsf{G}(s)$로 정하면 정칙함수가 되고, 빠진 점은 모두 단순극이며 $-n$에서의 유수는 $(-1)^n/n!$입니다. 극과 유수는 복소해석 2 강의의 [[pole-and-its-order|극과 극의 위수]]와 [[residue|유수]]의 것입니다.

$\mathsf{G}(s)$는 $0$ 이하의 정수에서, $\mathsf{G}(1 - s)$는 $1$ 이상인 정수에서 $0$이 되므로 둘의 곱은 모든 정수에서 $0$이 됩니다. [[euler-sine-product-and-reflection-formula|사인의 곱과 반사 공식]]은 이 곱을 지수함수로 정확히 적습니다. 유한 단계의 곱 $\mathsf{G}_n(s)\,\mathsf{G}_n(-s)$는 $1 - \frac{s^2}{k^2}$들의 곱이고, $s = it$에서는 그 극한을 4단원에서 쌍곡사인으로 구해 두었습니다. 양쪽이 정함수이므로 일치 정리가 등식을 모든 복소수로 옮깁니다. 정수가 아닌 실수 $x$에서는 $\Gamma(x)\,\Gamma(1 - x) = \frac{\pi}{\sin(\pi x)}$가 됩니다.

끝으로 [[gamma-duplication-formula|감마함수의 배가 공식]]은 $s, s + \frac{1}{2}, s + 1, \dots$이 $2s, 2s + 1, 2s + 2, \dots$의 절반이라는 것을 유한 단계의 곱에서 그대로 씁니다. 남는 상수의 극한은 스털링 공식 강의의 중심 이항계수의 어림이 줍니다.
