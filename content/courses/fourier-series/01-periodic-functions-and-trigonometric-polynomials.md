---
title: 주기함수와 삼각다항식
summary: 정의역이 ℝ 이고 값이 복소수인 주기함수와 그 주기적 연장을 정의하고, 연속인 주기함수가 유계이고 고르게 연속임을 보인다. 적분가능한 함수를 옮기거나 뒤집어도 적분이 같다는 것, 한 주기에서 적분가능한 주기함수의 적분이 주기 구간에 따르지 않는다는 것, 복소수값 함수의 곱의 적분가능성과 부분적분, 음의 첨자부터 더하는 양쪽 유한 합을 다룬다. 마지막으로 exp(inx) 의 유한 합인 삼각다항식을 정의하고, exp(inx) 들의 직교 관계로 계수를 적분으로 되찾아 계수가 하나로 정해짐을 보인다.
concepts:
  - periodic-function
  - integral-of-translated-and-reflected-function
  - integral-of-periodic-function
  - complex-valued-products-and-integration-by-parts
  - symmetric-finite-sum
  - trigonometric-polynomial
  - orthogonality-of-complex-exponentials
  - trigonometric-polynomial-examples
---

이 단원은 푸리에 급수를 다루기 위한 바탕을 마련합니다. 다룰 함수는 [[periodic-function|주기함수]]입니다. 모든 실수 $x$에서 $f(x + p) = f(x)$인 함수를 $p$-주기라 하고, 한 주기 구간 위에서만 정해진 함수를 주기적으로 늘이는 방법과, 늘인 함수가 연속일 조건을 봅니다. 연속인 주기함수는 한 주기 구간이 닫힌구간이라는 덕에 $\mathbb{R}$ 전체에서 유계이고 고르게 연속입니다.

푸리에 계수는 $[-\pi, \pi]$ 위의 적분으로 정하지만, 계산할 때는 $[0, 2\pi]$나 $[x - \pi, x + \pi]$ 위의 적분으로 자주 바꿉니다. 그 근거가 둘 있습니다. [[integral-of-translated-and-reflected-function|옮긴 함수와 뒤집은 함수의 적분]]은 적분가능한 함수를 옮기거나 뒤집어도 적분이 같다는 것을 다르부 합으로 보입니다. 연속을 가정하지 않으므로 리만 적분 강의의 변수 바꾸기와 다른 정리입니다. [[integral-of-periodic-function|주기함수의 적분]]은 이것으로 한 주기에서 적분가능한 주기함수가 모든 닫힌구간에서 적분가능하고, 길이가 한 주기인 어느 구간 위의 적분도 같다는 것을 증명합니다.

푸리에 급수의 계산에는 $f(x)$와 $\exp(inx)$의 켤레의 곱이나 $|f(x)|^2$의 적분이 계속 나옵니다. [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]은 이런 곱이 적분가능하다는 것과, 복소수값 함수에서도 부분적분이 된다는 것을 실수부와 허수부로 나누어 보입니다. 마지막으로 [[symmetric-finite-sum|양쪽 유한 합]]은 $n = -N$부터 $N$까지 더하는 합을 복소수의 유한 합으로 정의하고, 범위를 넓혀 $0$을 채우는 것, 이중합의 순서를 바꾸는 것, 등비합 같은 계산 규칙을 모읍니다.

이 준비 위에서 [[trigonometric-polynomial|삼각다항식]]을 정의합니다. 삼각다항식은 $\exp(inx)$들을 유한 개 복소수배해 더한 함수이고, 코사인과 사인을 유한 개 더한 꼴과 계수를 바꾸는 식이 있습니다. [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]은 $\frac{1}{2\pi}\int_{-\pi}^{\pi} \exp(imx)\,\overline{\exp(inx)}\,dx$가 $m = n$일 때만 $1$이고 나머지는 $0$이라는 것입니다. 이것으로 삼각다항식 $p$의 계수가 $\frac{1}{2\pi}\int_{-\pi}^{\pi} p(x)\exp(-imx)\,dx$로 되찾아지고, 그래서 같은 함수를 나타내는 계수는 하나뿐입니다. 이 적분을 삼각다항식이 아닌 함수에도 써 보는 것이 푸리에 계수의 출발점입니다. [[trigonometric-polynomial-examples|삼각다항식의 예]]는 $(\sin x)^2$나 $(\cos x)^3$ 같은 함수의 계수를 구하고, $[-1, 1]$에서 $|x|$와 같은 삼각다항식은 없다는 것을 보입니다.
