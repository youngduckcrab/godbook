---
title: 푸리에 계수와 푸리에 급수
summary: 적분가능한 2π-주기함수의 푸리에 계수 f̂(n) 과 실수 꼴 계수 a_n, b_n 을 정의하고, 대칭 부분합 s_N(f; x) 와 삼각급수의 수렴을 정한다. 계단함수, |x|, x, x² 를 늘인 함수의 계수를 구해 뒤 단원에서 인용할 수 있게 진술에 두고, 지수함수와 사각파의 계수, 그리고 계수가 모두 0 인데 영함수가 아닌 함수를 예로 든다. 이어서 연속미분가능한 주기함수의 도함수의 계수가 in f̂(n) 임을 보이고, 계수의 절댓값의 합이 유한한 삼각급수가 연속인 2π-주기함수로 고르게 수렴하며 그 극한의 계수가 처음의 계수라는 것과 항별 미분의 조건을 증명해, 사인 급수와 |x|, x² 의 푸리에 급수에 쓴다.
concepts:
  - fourier-coefficients
  - fourier-partial-sums
  - fourier-coefficients-of-basic-functions
  - fourier-coefficients-examples
  - fourier-coefficients-of-derivative
  - absolutely-convergent-trigonometric-series
  - termwise-differentiation-of-trigonometric-series
  - trigonometric-series-examples
---

이 단원은 1단원의 [[periodic-function|주기함수]], [[integral-of-periodic-function|주기함수의 적분]], [[trigonometric-polynomial|삼각다항식]], [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]을 바탕으로 합니다.

1단원에서 삼각다항식 $p$의 계수는 $\frac{1}{2\pi}\int_{-\pi}^{\pi} p(x)\exp(-inx)\,dx$로 되찾아졌습니다. [[fourier-coefficients|푸리에 계수]]는 이 적분을 삼각다항식이 아닌 함수에도 쓴 것입니다. 대상은 $[-\pi, \pi]$에서 적분가능한 $2\pi$-주기함수이고, 이런 함수를 **적분가능한 $2\pi$-주기함수**라 부릅니다. 계수 $\hat{f}(n)$이 기본 꼴이고, 코사인과 사인으로 쓰는 실수 꼴 계수 $a_n(f)$, $b_n(f)$는 $a_0(f) = 2\hat{f}(0)$, $a_n(f) = \hat{f}(n) + \hat{f}(-n)$, $b_n(f) = i(\hat{f}(n) - \hat{f}(-n))$로 이어집니다. 계수는 선형이고, 어느 주기 구간 위의 적분으로 계산해도 되며, 함수의 값을 한 주기 안의 유한 개의 점에서 바꾸어도 달라지지 않습니다.

[[fourier-partial-sums|푸리에 급수의 부분합]]은 $n = -N$부터 $N$까지 대칭으로 더한 부분합, 곧 $\hat{f}(n)\exp(inx)$를 $n = -N$부터 $N$까지 더한 $s_N(f; x)$를 정의합니다. 푸리에 급수가 $x$에서 수렴한다는 것은 이 대칭 부분합의 수열이 수렴한다는 뜻으로 정합니다. 양의 쪽과 음의 쪽을 따로 더한 두 급수가 모두 수렴하면 대칭 부분합도 수렴하지만, 거꾸로는 성립하지 않습니다. 그래서 이 단원은 $n$이 음의 무한부터 양의 무한까지 가는 합의 기호를 두지 않고, 대칭 부분합의 극한 $\lim_{N \to \infty} s_N(f; x)$로 말합니다.

[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]는 계단함수 $h$, $|x|$를 늘인 $g$, $x$를 늘인 $r$, $x^2$을 늘인 $q$의 계수를 구합니다. 뒤 단원에서 인용할 수 있도록 계수와 그 크기의 어림을 모두 진술의 번호로 둡니다. 연속인 $g$, $q$의 계수는 $1/n^2$의 상수배로 어림되고, 값이 뛰는 $h$, $r$의 계수는 $1/|n|$의 상수배로 어림됩니다. [[fourier-coefficients-examples|푸리에 계수의 예]]는 지수함수와 사각파, $[0, 2\pi)$의 $x$를 늘인 함수의 계수를 구하고, $2\pi$의 정수배에서만 $1$인 함수가 영함수와 같은 계수를 가진다는 것으로 계수가 함수를 하나로 정하지 못함을 보입니다.

후반의 첫 항목 [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]는 연속미분가능한 $2\pi$-주기함수 $f$의 도함수도 $2\pi$-주기이고 $\widehat{f'}(n) = in\,\hat{f}(n)$이라는 것을 부분적분으로 보입니다. 경계에서 생기는 항이 주기성으로 사라지는 것이 요점이고, 값이 뛰는 $r$에서는 그 항이 남아 등식이 깨집니다. 이 등식에서 $|\hat{f}(n)|$이 $1/|n|$의 상수배로 어림됩니다.

[[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]는 거꾸로 계수에서 함수로 갑니다. 정수로 번호가 붙은 복소수열 $(c_n)$에서 $|c_k| + |c_{-k}|$의 급수가 수렴하면, 삼각급수는 바이어슈트라스 M 판정법에 의해 $\mathbb{R}$ 위에서 고르게 수렴하고, 그 극한 $g$는 연속인 $2\pi$-주기함수이며 $\hat{g}(n) = c_n$입니다. 그래서 $g$의 푸리에 급수는 $g$로 고르게 수렴합니다. [[termwise-differentiation-of-trigonometric-series|삼각급수의 항별 미분]]은 $k(|c_k| + |c_{-k}|)$의 급수가 수렴하면 극한이 연속미분가능하고 그 도함수가 항별로 미분한 급수의 극한이라는 것을 보입니다. 계수가 빨리 줄수록 극한이 매끄럽다는 것을 이 두 항목이 정리의 꼴로 말합니다.

[[trigonometric-series-examples|삼각급수의 예]]는 이 정리들을 $\sin(nx)/n^2$, $\sin(nx)/n^3$, $2^{-n}\sin(nx)$의 급수에 쓰고, $|x|$와 $x^2$을 늘인 $g$, $q$의 푸리에 급수가 고르게 수렴한다는 것을 보입니다. 그 극한은 $g$, $q$와 모든 계수가 같지만, 계수가 같다는 것만으로는 극한이 $g$, $q$ 자신이라고 말할 수 없습니다. 앞의 [[fourier-coefficients-examples|푸리에 계수의 예]]의 함수처럼, 계수가 모두 같은 서로 다른 함수가 있기 때문입니다.
