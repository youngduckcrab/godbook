---
title: 스털링 공식
summary: 0 < k < 1 에서 ln((1 + k)/(1 − k)) 를 k 의 홀수 거듭제곱의 급수로 펼치고 그 급수를 기하급수로 위아래에서 누른다. 이것을 k = 1/(2n + 1) 에 써서, n! exp(n)/(nⁿ √n) 으로 정한 스털링 수열이 양수 A 로 수렴한다는 것과 계승의 양쪽 어림을 얻고, 중심 이항계수의 극한으로 A = √(2π) 를 정한다. 그 결과가 스털링 공식 n! = √(2πn)(n/e)ⁿ exp(θₙ), 1/(12n+1) < θₙ < 1/(12n) 이다. 계승의 로그의 꼴과 구체적인 계산 예를 함께 둔다.
concepts:
  - series-of-log-ratio
  - stirling-sequence
  - stirling-constant
  - stirling-formula
  - logarithm-of-factorial-asymptotics
  - stirling-formula-examples
---

이 단원은 계승 $n!$을 $\sqrt{n}\,n^n\exp(-n)$과 견줍니다. 둘의 비가 $n$이 커질 때 한 양수에 자리 잡는다는 것, 그리고 그 비가 극한에서 얼마나 떨어져 있는지를 $1/(12n)$ 정도의 정확도로 말하는 것이 목표입니다.

준비는 [[series-of-log-ratio|로그 몫의 급수]]입니다. 급수와 멱급수 강의의 [[logarithm-power-series|로그의 멱급수]]를 $x = k$와 $x = -k$에 써서 빼면 $\ln\bigl((1 + k)/(1 - k)\bigr)$가 $k$의 홀수 거듭제곱만으로 된 급수가 되고, $i$번째 항이 $k^{2i}/(2i + 1)$인 급수로 바꾼 꼴을 분모 $2i + 1$과 $3^i$의 비교로 두 기하급수 사이에 끼웁니다. 그래서 가운데 수가 $k^2/(3 - k^2)$와 $k^2/(3 - 3k^2)$ 사이에 있습니다.

[[stirling-sequence|스털링 수열]] $s_n = n!\exp(n)/(n^n\sqrt{n})$은 이웃한 두 항의 로그의 차가 $(n + \frac{1}{2})\ln(1 + 1/n) - 1$이고, 이것은 로그 몫의 급수에서 $k = 1/(2n + 1)$로 둔 수입니다. 그 어림이 정확히 $1/(12n) - 1/(12(n+1))$과 $1/(12n+1) - 1/(12(n+1)+1)$ 사이라는 꼴로 정리되므로, $s_n$에 $\exp\bigl(-1/(12n)\bigr)$을 곱한 수열은 늘고 $\exp\bigl(-1/(12n+1)\bigr)$을 곱한 수열은 줄어듭니다. 늘어나는 쪽이 위로 유계이므로 해석학 입문의 [[monotone-convergence-theorem|단조수렴정리]]로 극한이 있고, $s_n$은 양수 $A$로 수렴하며 $A\exp\bigl(1/(12n+1)\bigr) < s_n < A\exp\bigl(1/(12n)\bigr)$입니다. 이것을 $n!$에 대해 풀어 쓴 것이 그 항목의 (6)입니다. 극한 $A$가 어떤 수인지는 이 두 항목이 말하지 않습니다.

그 값을 정하는 것이 [[stirling-constant|스털링 상수]]입니다. 중심 이항계수 $C(2n, n) = (2n)!/(n!)^2$을 스털링 수열로 쓰면 $n^n$과 $\exp(n)$의 거듭제곱이 모두 지워져 $\sqrt{n\pi}\,C(2n, n)/4^n = \sqrt{2\pi}\,s_{2n}/s_n^2$이 됩니다. 왼쪽은 1단원의 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]에 의해 $1$로 가고 오른쪽은 $\sqrt{2\pi}/A$로 가므로 $A = \sqrt{2\pi}$입니다. 월리스 적분에서 들어온 $\pi$가 여기서 계승의 크기로 옮겨집니다.

두 결과를 합친 것이 [[stirling-formula|스털링 공식]]입니다. 모든 자연수 $n$에서 $n! = \sqrt{2\pi n}\,(n/e)^n\exp(\theta_n)$이고 $1/(12n + 1) < \theta_n < 1/(12n)$입니다. 지수함수를 풀어 쓰면 $\sqrt{2\pi n}\,(n/e)^n\exp\bigl(1/(12n + 1)\bigr) < n! < \sqrt{2\pi n}\,(n/e)^n\exp\bigl(1/(12n)\bigr)$이라는 로빈스의 어림이 되고, $n!$과 $\sqrt{2\pi n}\,(n/e)^n$의 비는 $1 + 1/(12n + 1)$과 $1 + 1/(12n - 1)$ 사이에 있으며 $1$로 수렴합니다. 뒤의 국소 극한 정리는 이 $\theta_n$의 꼴을 $n!$, $k!$, $(n - k)!$에 한꺼번에 씁니다.

[[logarithm-of-factorial-asymptotics|계승의 로그의 스털링 어림]]은 같은 결과의 로그를 취해 $\ln n! = (n + \frac{1}{2})\ln n - n + \ln\sqrt{2\pi} + \theta_n$으로 쓰고, 해석적 정수론 입문의 [[bounds-for-log-factorial|계승의 로그의 어림]]과 견줍니다. $n \ge 2$이면 새 어림이 앞의 어림의 두 끝 안쪽에 있지만, $n = 1$에서는 그렇지 않습니다. [[stirling-formula-examples|스털링 공식의 계산 예]]는 $n = 1$부터 $10$까지의 표, 상대 오차가 $1\%$보다 작은 $n$이 정확히 $9$ 이상이라는 것, 비가 $1$로 가도 차 $n! - \sqrt{2\pi n}\,(n/e)^n$은 끝없이 커진다는 것, 그리고 중심 이항계수에 쓴 스털링 공식이 $n = 5$에서 월리스 어림보다 좁은 범위를 준다는 것을 계산합니다.
