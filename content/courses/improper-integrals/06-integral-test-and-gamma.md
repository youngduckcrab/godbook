---
title: 적분 판정법과 감마함수
summary: 0 이상이고 단조감소인 함수에 대하여 급수의 수렴과 이상적분의 수렴이 같다는 적분 판정법을 이상적분으로 다시 쓰고 시작점을 자연수 k 로 넓히며, 로그가 든 급수와 n exp(−n) 의 급수에 쓴다.
concepts:
  - integral-test-with-improper-integrals
  - integrals-and-series-examples
---

급수와 멱급수 강의의 [[integral-test-for-series|급수의 적분 판정법]]은 이상적분 없이 "$\int_1^m f$들이 위로 유계"라고 진술했습니다. 이 단원은 앞의 두 단원에서 세운 이상적분으로 그 판정법을 다시 씁니다.

[[integral-test-with-improper-integrals|이상적분으로 쓴 적분 판정법]]은 자연수 $k$ 이상에서 정의되고 $0$ 이상이며 단조감소인 함수 $f$에 대하여, $f(n)$의 급수가 수렴하는 것은 정확히 $\int_k^\infty f$가 수렴할 때이고 그때 합이 $\int_k^\infty f$와 $f(k) + \int_k^\infty f$ 사이에 있다는 것입니다. 증명은 $0$ 이상인 함수의 이상적분이 적분값들의 상한이라는 5단원의 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]과, 항이 $0$ 이상인 급수의 합이 부분합들의 상한이라는 것을 부분합과 적분 사이의 부등식으로 잇습니다. 급수와 멱급수 강의의 판정법에 나온 수열의 극한이 바로 $\int_1^\infty f$라는 것도 그 항목에서 보입니다.

[[integrals-and-series-examples|이상적분과 급수의 비교의 예]]는 판정법을 $n \ge 2$에서 정해진 항 $n^{-1}(\ln n)^{-p}$의 급수에 써서, 4단원의 [[change-of-variables-in-improper-integrals|이상적분의 치환]]과 [[p-integrals|p-적분]]으로 이 급수가 정확히 $p > 1$일 때 수렴한다는 것과 합의 어림을 얻습니다. 부분적분으로 값을 구하는 $\int_1^\infty x\exp(-x)\,dx$로 $n\exp(-n)$의 급수의 합도 누릅니다.
