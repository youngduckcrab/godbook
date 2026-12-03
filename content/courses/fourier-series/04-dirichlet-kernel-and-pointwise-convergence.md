---
title: 디리클레 핵과 점별 수렴
summary: 코사인의 유한 합으로 디리클레 핵 D_N 을 정의하고, 그것이 exp(int) 를 −N 부터 N 까지 더한 것과 같다는 것, 한 주기의 평균이 1 이라는 것, sin(t/2) 를 곱하면 sin((N + 1/2)t) 가 된다는 것과 0 이 아닌 곳에서의 어림을 다룬다. 푸리에 급수의 부분합을 D_N 과의 적분으로 쓰는 꼴도 다룬다. 이것으로 한 점에서 립시츠 조건을 만족하는 점에서 푸리에 급수가 함숫값으로 수렴한다는 디리클레의 수렴 정리, 양쪽에서 다른 값에 다가가는 점에서 두 값의 평균으로 수렴한다는 것, 수렴이 그 점 근처의 값만으로 정해진다는 국소화 원리를 증명한다. 그 결과로 조각마다 연속미분가능한 함수의 점별 수렴, 연속미분가능한 주기함수의 푸리에 급수가 그 함수로 고르게 수렴한다는 것을 얻고, 한 점에서의 수렴으로 Σ1/n² = π²/6 같은 급수의 합을 구한다.
concepts:
  - dirichlet-kernel
  - fourier-partial-sum-as-integral
  - dirichlet-convergence-theorem
  - dirichlet-convergence-at-a-jump
  - localization-principle
  - pointwise-convergence-for-piecewise-c1
  - uniform-convergence-for-c1-periodic-functions
  - pointwise-convergence-examples
---

이 단원은 1단원의 [[trigonometric-polynomial|삼각다항식]]과 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교 관계]]를 바탕으로 합니다.

[[dirichlet-kernel|디리클레 핵]] $D_N$은 $t$에서의 값이 $1 + 2\cos t + 2\cos(2t) + \cdots + 2\cos(Nt)$인 실함수이고, $\iota$로 옮기면 $\exp(int)$를 $n = -N$부터 $N$까지 계수 $1$로 더한 삼각다항식입니다. 그래서 한 주기의 평균 $\frac{1}{2\pi}\int_{-\pi}^{\pi} D_N$은 상수항 $1$이고, 짝인 함수라 $[0, \pi]$ 위의 적분은 $[-\pi, \pi]$ 위의 적분 $2\pi$의 절반인 $\pi$입니다.

$D_N$의 모양은 $\sin(t/2)D_N(t) = \sin((N + \frac{1}{2})t)$라는 식으로 드러납니다. $t = 0$에서의 값 $2N + 1$은 $N$과 함께 커지지만, $0 < |t| \le \pi$에서는 $|\sin(t/2)| \ge |t|/6$이라서 $|D_N(t)| \le 6/|t|$로 $N$에 기대지 않는 수로 눌립니다. 다만 $N \ge 1$이면 $D_N$은 음수 값도 가집니다(예를 들어 $D_N(\pi) = (-1)^N$이므로 $N$이 홀수이면 $D_N(\pi) = -1$입니다).

[[fourier-partial-sum-as-integral|부분합의 적분 표현]]은 2단원의 [[fourier-partial-sums|부분합]] $s_N(f; x)$를 디리클레 핵을 무게로 쓴 적분 $\frac{1}{2\pi}\int_{-\pi}^{\pi} f(x - t)D_N(t)\,dt$로 적습니다. 계수 하나하나가 $f$의 적분이므로, 유한 합을 적분 안으로 넣으면 $\exp(in(x - t))$의 합, 곧 $D_N(x - t)$가 나옵니다. 무게의 평균이 $1$이므로 어떤 복소수 $c$를 빼든 $s_N(f; x) - c$를 $f(x - t) - c$의 적분으로 쓸 수 있고, $D_N$이 짝이므로 $[0, \pi]$ 위에서 $x$의 오른쪽 값 $f(x + t)$와 왼쪽 값 $f(x - t)$를 함께 쓰는 꼴로도 적을 수 있습니다. 부분합이 어떤 값에 가까운지 묻는 물음이 이렇게 적분이 작은지 묻는 물음으로 바뀝니다.

[[dirichlet-convergence-theorem|디리클레의 수렴 정리]]는 이 물음의 첫 답입니다. $x$ 근처에서 $|f(x + t) - f(x)| \le M|t|$이면 $s_N(f; x)$는 $f(x)$로 갑니다. 반 주기 꼴에서 $f(x + t) - f(x)$와 $f(x - t) - f(x)$의 합을 $\sin(t/2)$로 나눈 몫이 유계로 남고, 남은 적분은 3단원의 [[riemann-lebesgue-lemma|리만–르베그 보조정리]]로 $0$으로 갑니다. $x$에서 미분가능하면 이 가정이 성립하고, 절댓값 함수의 $0$처럼 미분가능하지 않은 점에서도 성립할 수 있습니다.

[[dirichlet-convergence-at-a-jump|점프에서의 수렴]]은 $x$의 오른쪽에서 $L_+$에, 왼쪽에서 $L_-$에 같은 방식으로 다가가는 경우입니다. 반 주기 꼴이 두 쪽에 같은 무게를 주므로 극한은 $(L_+ + L_-)/2$이고, $f(x)$의 값은 극한에 나타나지 않습니다. 계단함수는 값이 뛰는 점에서 $0$으로 수렴합니다.

[[localization-principle|국소화 원리]]는 같은 생각을 두 함수의 차에 쓴 것입니다. 열린구간에서 같은 두 함수는 계수가 다를 수 있지만, 그 구간의 점에서 두 푸리에 급수가 수렴하는지와 그 극한은 같습니다.

[[pointwise-convergence-for-piecewise-c1|조각마다 연속미분가능한 함수의 점별 수렴]]은 위의 가정을 확인하기 쉬운 꼴로 바꿉니다. 닫힌구간에서 연속미분가능한 함수는 도함수가 유계라서 함숫값의 차가 거리의 상수배로 눌리므로, $x$의 양쪽이 연속미분가능한 조각이면 점프에서의 수렴의 가정이 성립합니다. 두 조각이 $x$에서 같은 값을 가지면 극한은 $f(x)$이고, $x$ 근처를 연속미분가능한 조각 몇 개로 나눌 수 있는 함수는 꺾인 점에서도 $f(x)$로 수렴합니다.

[[uniform-convergence-for-c1-periodic-functions|연속미분가능한 주기함수의 고른 수렴]]은 3단원의 [[absolutely-summable-coefficients-of-c1-function|계수의 절대합가능]]과 디리클레의 수렴 정리를 잇습니다. 계수의 절대합가능은 푸리에 급수가 어떤 연속함수로 고르게 수렴한다는 것까지만 주고, 디리클레의 수렴 정리가 그 극한이 모든 점에서 $f$의 값이라는 것을 줍니다. 오차는 $x$에 기대지 않는 계수의 꼬리 합으로 눌립니다.

[[pointwise-convergence-examples|점별 수렴의 예]]는 2단원에서 계수를 구해 둔 함수들에 이 정리들을 써서 수의 급수의 합을 얻습니다. 계단함수의 $\pi/2$에서 $1 - 1/3 + 1/5 - \cdots = \pi/4$가, 제곱 함수의 $\pi$에서 $1 + 1/4 + 1/9 + \cdots = \pi^2/6$이 나오고, 지수함수를 늘인 함수는 값이 뛰는 $\pi$에서 양쪽 값의 평균으로 수렴합니다.
