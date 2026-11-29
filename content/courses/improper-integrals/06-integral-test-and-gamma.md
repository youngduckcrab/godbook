---
title: 적분 판정법과 감마함수
summary: 0 이상이고 단조감소인 함수에 대하여 급수의 수렴과 이상적분의 수렴이 같다는 적분 판정법을 이상적분으로 다시 쓰고 시작점을 자연수 k 로 넓히며, 로그가 든 급수와 n exp(−n) 의 급수에 쓴다. 이어서 양수 x 에서 0 부터 무한대까지의 t^(x−1) exp(−t) 의 이상적분으로 감마함수를 정의하고, Γ(x + 1) = xΓ(x) 와 Γ(n + 1) = n! 을 증명하며, 치환으로 감마함수에 옮겨 구하는 적분을 본다.
concepts:
  - integral-test-with-improper-integrals
  - integrals-and-series-examples
  - gamma-function
  - gamma-functional-equation
  - gamma-and-exponential-integrals-examples
---

급수와 멱급수 강의의 [[integral-test-for-series|급수의 적분 판정법]]은 이상적분 없이 "$\int_1^m f$들이 위로 유계"라고 진술했습니다. 이 단원은 앞의 두 단원에서 세운 이상적분으로 그 판정법을 다시 씁니다.

[[integral-test-with-improper-integrals|이상적분으로 쓴 적분 판정법]]은 자연수 $k$ 이상에서 정의되고 $0$ 이상이며 단조감소인 함수 $f$에 대하여, $f(n)$의 급수가 수렴하는 것은 정확히 $\int_k^\infty f$가 수렴할 때이고 그때 합이 $\int_k^\infty f$와 $f(k) + \int_k^\infty f$ 사이에 있다는 것입니다. 증명은 $0$ 이상인 함수의 이상적분이 적분값들의 상한이라는 5단원의 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]과, 항이 $0$ 이상인 급수의 합이 부분합들의 상한이라는 것을 부분합과 적분 사이의 부등식으로 잇습니다. 급수와 멱급수 강의의 판정법에 나온 수열의 극한이 바로 $\int_1^\infty f$라는 것도 그 항목에서 보입니다.

[[integrals-and-series-examples|이상적분과 급수의 비교의 예]]는 판정법을 $n \ge 2$에서 정해진 항 $n^{-1}(\ln n)^{-p}$의 급수에 써서, 4단원의 [[change-of-variables-in-improper-integrals|이상적분의 치환]]과 [[p-integrals|p-적분]]으로 이 급수가 정확히 $p > 1$일 때 수렴한다는 것과 합의 어림을 얻습니다. 부분적분으로 값을 구하는 $\int_1^\infty x\exp(-x)\,dx$로 $n\exp(-n)$의 급수의 합도 누릅니다.

뒤의 세 항목은 감마함수를 다룹니다. [[gamma-function|감마함수]]는 양수 $x$에서 $\int_0^\infty t^{x-1}\exp(-t)\,dt$로 정의됩니다. 이 적분은 두 끝이 모두 이상이어서 4단원의 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]으로 쓰고, $\infty$ 쪽은 5단원의 극한 비교 판정법으로, $0$ 쪽은 p-적분과의 비교로 수렴을 봅니다. $x \le 0$이면 $0$ 쪽에서 발산하므로 정의역은 양의 실수 전체입니다.

[[gamma-functional-equation|감마함수의 점화식과 계승]]은 양 끝이 이상인 적분의 부분적분으로 $\Gamma(x + 1) = x\Gamma(x)$를 얻고, $\Gamma(1) = 1$과 함께 급수와 멱급수 강의의 [[factorial-from-zero|0부터의 계승]]의 점화식으로 $\Gamma(n + 1) = n!$을 얻습니다. [[gamma-and-exponential-integrals-examples|감마함수로 구하는 적분]]은 4단원의 [[change-of-variables-in-improper-integrals|이상적분의 치환]]으로 $t^{x-1}\exp(-st)$와 $t^{2n+1}\exp(-t^2)$의 적분을 감마함수의 값으로 바꿉니다. 정수가 아닌 $x$에서의 $\Gamma(x)$의 값과 감마함수의 연속성은 이 강의에서 다루지 않습니다.
