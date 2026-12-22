---
title: 소수 정리와 따름
summary: 세 비 ϑ(x)/x, ψ(x)/x, |Pr(x)| ln x/x 의 차가 0 으로 가므로 셋 가운데 하나의 극한이 나머지의 극한을 정한다. ψ(x)/x 가 1 로 수렴하므로 |Pr(x)| ln x/x 도 1 로 수렴하고, 이것이 소수 정리이다. n번째 소수 p_n 을 정의하고, x 이하인 소수가 n 개인 것은 정확히 p_n ≤ x < p_{n+1} 일 때임을 보인다.
concepts:
  - equivalent-forms-of-prime-number-theorem
  - prime-number-theorem
  - sequence-of-primes
---

이 단원은 6단원의 $\psi(x)/x$의 극한과, 해석적 정수론 입문 강의의 소수의 개수 $|\operatorname{Pr}(x)|$, 체비쇼프 함수 $\vartheta$와 $\psi$, 체비쇼프의 소수 어림을 씁니다.

[[equivalent-forms-of-prime-number-theorem|세 비의 극한]]은 $\vartheta(x)/x$, $\psi(x)/x$, $|\operatorname{Pr}(x)| \ln x / x$가 $x$가 커질 때 서로 얼마든지 가까워진다는 것을 보입니다. $\psi$와 $\vartheta$의 차는 소수의 거듭제곱에서만 나오고 $\sqrt{x} \ln x$ 이하입니다. $\vartheta$와 $|\operatorname{Pr}(x)| \ln x$의 차는, $x^{1-\varepsilon}$보다 큰 소수에서 $\ln p$가 $(1 - \varepsilon) \ln x$보다 크다는 것으로 어림합니다. 그래서 셋 가운데 하나가 실수 $L$로 수렴하면 나머지 둘도 $L$로 수렴하고, 체비쇼프의 조건부 정리에 의해 그때 $L$은 $1$입니다. 소수의 개수에 관한 물음을 $\psi$에 관한 물음으로 옮겨도 되는 것은 이 정리 덕분입니다.

[[prime-number-theorem|소수 정리]]는 $|\operatorname{Pr}(x)| \ln x / x$가 $1$로 수렴한다는 정리입니다. 6단원에서 $\psi(x)/x$가 $1$로 수렴함을 보였으므로 세 비의 극한에서 바로 나옵니다. 체비쇼프의 조건부 정리가 "수렴한다면 $1$이다"까지 말했다면, 여기서는 수렴한다는 것을 얻습니다. 같은 정리를 부등식으로 쓰면, $\alpha < 1 < \beta$일 때 충분히 큰 $x$에서 소수의 개수가 $\alpha x/\ln x$와 $\beta x/\ln x$ 사이에 있다는 것입니다. "충분히 큰"이 얼마부터인지는 이 증명이 알려 주지 않습니다.

[[sequence-of-primes|n번째 소수]]는 소수를 작은 것부터 늘어놓은 수열 $p_1 = 2, p_2 = 3, p_3 = 5, \dots$를 재귀로 정의하고, 모든 소수가 정확히 한 번씩 나온다는 것을 보입니다. $x$ 이하인 소수가 $n$개인 것은 정확히 $p_n \le x < p_{n+1}$일 때이므로, 소수의 개수와 $n$번째 소수는 같은 것을 반대 방향으로 읽은 것입니다. 특히 $|\operatorname{Pr}(p_n)| = n$이어서, 소수의 개수에 관한 식에 $x = p_n$을 넣으면 $n$번째 소수에 관한 식이 됩니다.
