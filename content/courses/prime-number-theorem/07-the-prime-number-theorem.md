---
title: 소수 정리와 따름
summary: 세 비 ϑ(x)/x, ψ(x)/x, |Pr(x)| ln x/x 의 차가 0 으로 가므로 셋 가운데 하나의 극한이 나머지의 극한을 정한다. ψ(x)/x 가 1 로 수렴하므로 |Pr(x)| ln x/x 도 1 로 수렴하고, 이것이 소수 정리이다. n번째 소수 p_n 을 정의하고, x 이하인 소수가 n 개인 것은 정확히 p_n ≤ x < p_{n+1} 일 때임을 보인다. 따름으로 p_n 과 n ln n 의 비, x 와 λx 사이의 소수의 개수, 로그 적분 Li(x) 와의 비, 두 소수의 비의 조밀성을 얻고, 수치로 견주어 본다.
concepts:
  - equivalent-forms-of-prime-number-theorem
  - prime-number-theorem
  - sequence-of-primes
  - nth-prime-asymptotics
  - primes-in-short-intervals
  - logarithmic-integral
  - density-of-prime-quotients
  - prime-number-theorem-examples
---

이 단원은 6단원의 $\psi(x)/x$의 극한과, 해석적 정수론 입문 강의의 소수의 개수 $|\operatorname{Pr}(x)|$, 체비쇼프 함수 $\vartheta$와 $\psi$, 체비쇼프의 소수 어림을 씁니다.

[[equivalent-forms-of-prime-number-theorem|세 비의 극한]]은 $\vartheta(x)/x$, $\psi(x)/x$, $|\operatorname{Pr}(x)| \ln x / x$가 $x$가 커질 때 서로 얼마든지 가까워진다는 것을 보입니다. $\psi$와 $\vartheta$의 차는 소수의 거듭제곱에서만 나오고 $\sqrt{x} \ln x$ 이하입니다. $\vartheta$와 $|\operatorname{Pr}(x)| \ln x$의 차는, $x^{1-\varepsilon}$보다 큰 소수에서 $\ln p$가 $(1 - \varepsilon) \ln x$보다 크다는 것으로 어림합니다. 그래서 셋 가운데 하나가 실수 $L$로 수렴하면 나머지 둘도 $L$로 수렴하고, 체비쇼프의 조건부 정리에 의해 그때 $L$은 $1$입니다. 소수의 개수에 관한 물음을 $\psi$에 관한 물음으로 옮겨도 되는 것은 이 정리 덕분입니다.

[[prime-number-theorem|소수 정리]]는 $|\operatorname{Pr}(x)| \ln x / x$가 $1$로 수렴한다는 정리입니다. 6단원에서 $\psi(x)/x$가 $1$로 수렴함을 보였으므로 세 비의 극한에서 바로 나옵니다. 체비쇼프의 조건부 정리가 "수렴한다면 $1$이다"까지 말했다면, 여기서는 수렴한다는 것을 얻습니다. 같은 정리를 부등식으로 쓰면, $\alpha < 1 < \beta$일 때 충분히 큰 $x$에서 소수의 개수가 $\alpha x/\ln x$와 $\beta x/\ln x$ 사이에 있다는 것입니다. "충분히 큰"이 얼마부터인지는 이 증명이 알려 주지 않습니다.

[[sequence-of-primes|n번째 소수]]는 소수를 작은 것부터 늘어놓은 수열 $p_1 = 2, p_2 = 3, p_3 = 5, \dots$를 재귀로 정의하고, 모든 소수가 정확히 한 번씩 나온다는 것을 보입니다. $x$ 이하인 소수가 $n$개인 것은 정확히 $p_n \le x < p_{n+1}$일 때이므로, 소수의 개수와 $n$번째 소수는 같은 것을 반대 방향으로 읽은 것입니다. 특히 $|\operatorname{Pr}(p_n)| = n$이어서, 소수의 개수에 관한 식에 $x = p_n$을 넣으면 $n$번째 소수에 관한 식이 됩니다.

나머지 다섯 항목은 소수 정리에서 나오는 따름입니다. 소수 정리를 받아들이고 나면 복소함수는 더 나오지 않고, 이상적분 강의의 무한대에서의 극한과 로피탈의 법칙, 로그의 성질로 증명합니다.

[[nth-prime-asymptotics|n번째 소수의 크기]]는 소수 정리의 비에 $x = p_n$을 넣어 $p_n$과 $n \ln n$의 비가 $1$로 수렴함을 보입니다. 넣은 식에 나오는 것은 $n \ln p_n$이고, 로그를 한 번 더 취해 $\ln p_n$을 $\ln n$으로 바꿉니다. 이웃한 두 소수의 비가 $1$로 수렴한다는 것도 여기서 나옵니다. 간격이 소수의 크기에 비해 작다는 뜻이고, 간격 자체는 얼마든지 클 수 있습니다.

[[primes-in-short-intervals|x 와 λx 사이의 소수]]는 소수 정리를 두 점 $x$와 $\lambda x$에 써서 뺀 것입니다. $\lambda$가 $1$보다 크기만 하면 $x$가 커질 때 그 사이의 소수의 개수가 끝없이 커집니다. 베르트랑 공준은 $\lambda = 2$에서 모든 $x \ge 1$에 대하여 소수가 하나 있다고 했습니다. 여기서는 $\lambda$를 $1$에 가깝게 잡을 수 있는 대신 $x$가 얼마나 커야 하는지는 알 수 없습니다.

[[logarithmic-integral|로그 적분]]은 $1/\ln t$를 $2$부터 $x$까지 적분한 $\operatorname{Li}(x)$를 정의하고, $\operatorname{Li}(x)$와 $x/\ln x$의 비가 $1$로 수렴함을 로피탈의 법칙으로 보입니다. 그래서 소수 정리는 $|\operatorname{Pr}(x)|$와 $\operatorname{Li}(x)$의 비가 $1$로 수렴한다는 말로 적어도 됩니다.

[[density-of-prime-quotients|소수의 비의 조밀성]]은 $x$와 $\lambda x$ 사이의 소수를 두 번 씁니다. $\alpha q$와 $\beta q$ 사이에서 소수를 찾으면 $\alpha$와 $\beta$ 사이에 두 소수의 비가 있고, $m \cdot 10^k$와 $(m+1) \cdot 10^k$ 사이에서 찾으면 $m$의 숫자들로 시작하는 소수가 있습니다.

[[prime-number-theorem-examples|소수 정리의 예]]는 $100$ 이하인 소수를 구해 앞의 정의들을 확인하고, $x$ 이하인 소수와 $x$부터 $2x$까지의 소수, 소수와 제곱수의 개수를 견줍니다. $x/\ln x$와 로그 적분이 실제 개수와 얼마나 다른지 표로도 봅니다. 표는 몇 곳에서 본 값이고 정리가 아닙니다.
