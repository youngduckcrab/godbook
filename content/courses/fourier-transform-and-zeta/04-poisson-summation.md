---
title: 푸아송 합 공식
summary: 알맞게 감소하는 함수를 정수만큼 옮겨 모두 더한 주기함수의 푸리에 계수가 푸리에 변환의 정수에서의 값임을 보이고, 푸아송 합 공식을 증명한다. 가우스 함수와 양쪽 지수함수에 쓴 결과에서 쌍곡코탄젠트의 부분분수 급수와 짝수에서의 제타 함수의 값을 얻는다.
concepts:
  - periodization
  - poisson-summation-formula
  - poisson-summation-examples
  - partial-fractions-of-hyperbolic-cotangent
  - power-series-of-x-coth-x
  - zeta-at-even-integers
---

푸리에 급수는 주기함수를 다루고 푸리에 변환은 실수 전체에서 감소하는 함수를 다룹니다. 이 단원은 둘을 잇습니다. 감소하는 함수 $f$를 정수만큼 옮긴 것을 모두 더하면 주기가 $1$인 함수가 되는데, 이것이 [[periodization|함수의 주기화]]입니다. 주기화의 $n$번째 푸리에 계수는 $f$의 푸리에 변환의 $n$에서의 값입니다. 푸리에 급수 강의는 주기가 $2\pi$인 함수를 다루므로 이 항목은 두 주기를 옮기는 식도 적어 둡니다.

주기화를 정의대로 더한 값과 푸리에 급수로 더한 값이 같다는 것이 [[poisson-summation-formula|푸아송 합 공식]]입니다. 가정이 두 가지라는 데 주의해야 합니다. $f$가 감소하면 앞의 합은 수렴하지만, 뒤의 합이 수렴하려면 변환 쪽에도 가정이 필요합니다. 급감소함수에는 언제나 쓸 수 있습니다.

[[poisson-summation-examples|푸아송 합 공식의 예]]는 푸리에 변환을 이미 구한 두 함수를 다룹니다. 가우스 함수에서는 $t$와 $1/t$를 맞바꾸는 등식이 나옵니다. $\exp(-2\pi t|x|)$에서는 한쪽 합이 등비급수여서 직접 계산되고, 다른 쪽은 $\frac{1}{t^2 + n^2}$의 급수가 됩니다.

뒤의 예에서 $x = 0$으로 둔 등식이 [[partial-fractions-of-hyperbolic-cotangent|쌍곡코탄젠트의 부분분수 급수]]입니다. 이 급수를 항별로 적분하면 쌍곡사인을 인수 $1 + \frac{t^2}{n^2}$들의 곱의 극한으로 적은 식이 되고, 각 항을 등비급수로 펼치면 [[power-series-of-x-coth-x|x coth x 의 멱급수]]가 됩니다. 그 계수에는 $\frac{1}{n^2}, \frac{1}{n^4}, \dots$의 합이 들어 있습니다.

마지막으로 $(x\coth x)\sinh x = x\cosh x$의 계수를 비교해 [[zeta-at-even-integers|짝수에서의 제타 함수의 값]]을 구합니다. $\zeta(2k)$는 모두 $\pi^{2k}$의 유리수배입니다. $\zeta(2) = \frac{\pi^2}{6}$과 $\zeta(4) = \frac{\pi^4}{90}$은 푸리에 급수 강의에서 특정한 함수의 푸리에 급수로 구한 적이 있고, 여기서는 모든 짝수를 한 번에 다루는 재귀식에서 같은 값이 다시 나옵니다.
