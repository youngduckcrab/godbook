---
title: 이항계수와 체비쇼프 어림
summary: 곱에서 소수의 지수가 더해진다는 것과 르장드르 공식, ln n! 의 두 쪽 어림, 중심 이항계수 C(2n, n) 의 위아래 어림과 그 소인수의 지수를 증명하고, 소수 계승 N# 이 4ᴺ 보다 작다는 것과 체비쇼프 함수 ϑ 를 거쳐 x 이하인 소수의 개수가 x/ln x 의 두 상수배 사이에 있다는 체비쇼프의 소수 어림을 얻는다.
concepts:
  - exponent-of-a-prime-is-additive
  - legendre-formula-for-factorials
  - bounds-for-log-factorial
  - central-binomial-coefficient-bounds
  - primes-in-central-binomial
  - primorial
  - primorial-at-most-four-to-the-n
  - chebyshev-theta
  - chebyshev-bounds-for-primes
  - chebyshev-bounds-examples
---

이 단원은 1단원과, 다항식환과 체의 [[binomial-coefficient|이항계수]], 조합론과 그래프 이론의 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]], 환론 2 의 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]] 첫 문단에서 정의한 "$n$에서 $p$의 지수"를 먼저 읽는다고 가정합니다. 이항계수 $C(n, k)$는 파스칼 규칙으로 정의한 것이고, 계승 꼴 $k!\,(n-k)!\,C(n, k) = n!$은 그 항목의 (6)입니다.

[[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]는 두 수를 곱하면 소수 $p$의 지수가 더해진다는 것과, 자연수 $n$의 로그가 $n$ 이하인 소수 $p$마다 ($n$에서 $p$의 지수)$\times \ln p$를 더한 것이라는 식을 증명합니다. 소수에 걸친 곱을 쓰지 않고 소인수분해를 로그의 합으로 다루는 것이 이 강의의 방식입니다.

[[legendre-formula-for-factorials|르장드르 공식]]은 $n!$에서 $p$의 지수가 $\lfloor n/p \rfloor + \lfloor n/p^2 \rfloor + \cdots$라는 것입니다. $p^i$가 $n$보다 커지면 항이 $0$이 되므로 합은 유한 합입니다. 이 지수는 $n/p - 1$보다 크고 $n/(p - 1)$보다 작아서 대략 $n/p$이고, 이 어림이 뒤에서 $\ln n!$을 소수에 걸친 합으로 견줄 때 쓰입니다. [[bounds-for-log-factorial|계승의 로그의 어림]]은 스털링 공식 없이 $\ln n!$을 $n \ln n - n + 1$과 그것에 $\ln n$을 더한 수 사이에 끼웁니다.

[[central-binomial-coefficient-bounds|중심 이항계수의 어림]]은 파스칼 삼각형에서 $C(2n, 0), \dots, C(2n, 2n)$으로 이루어진 행의 가운데 항 $C(2n, n)$이 그 행에서 가장 크다는 것과, 행의 합이 $4^n$이라는 데서 $C(2n, n) \le 4^n$과, $n \ge 1$이면 $4^n \le 2n \cdot C(2n, n)$을 얻습니다. $n \ge 4$이면 $4^n < n \cdot C(2n, n)$으로 조금 더 좋아집니다.

[[primes-in-central-binomial|중심 이항계수의 소인수]]는 르장드르 공식으로 $C(2n, n)$에서 소수 $p$의 지수를 셉니다. 이 지수는 $\lfloor 2n/p^i \rfloor - 2\lfloor n/p^i \rfloor$들의 합이고 각 항이 $0$이나 $1$이어서, $p^{(\text{지수})}$는 $2n$을 넘지 못합니다. 또 $\sqrt{2n}$보다 큰 소수의 지수는 $1$ 이하이고, $2n/3 < p \le n$인 소수($n \ge 3$)의 지수는 $0$이며, $n < p \le 2n$인 소수의 지수는 $1$입니다. 이 세 사실이 다음 단원의 베르트랑 공준의 재료입니다. 끝으로 $\ln C(2n, n)$은 $|\operatorname{Pr}(2n)| \ln(2n)$ 이하입니다.

[[primorial|소수 계승]] $N\#$은 $N$ 이하인 소수를 모두 곱한 수이고, 재귀로 정의해 $\ln N\#$이 $N$ 이하인 소수의 로그를 더한 것임을 보입니다. [[primorial-at-most-four-to-the-n|소수 계승은 4의 거듭제곱보다 작다]]는 $m + 1 < p \le 2m + 1$인 소수가 모두 $C(2m + 1, m)$에 들어 있다는 것과 강한 귀납법으로 $N\# < 4^N$을 증명합니다.

[[chebyshev-theta|체비쇼프 함수 ϑ]]는 $x$ 이하인 소수의 로그를 더한 함수 $\vartheta(x)$이고, 자연수에서는 소수 계승의 로그와 같으므로 $\vartheta(x) \le x \ln 4$입니다. [[chebyshev-bounds-for-primes|체비쇼프의 소수 어림]]은 $\vartheta(x)$와 $x$ 이하인 소수의 개수 $|\operatorname{Pr}(x)|$을 서로 어림하고, 위의 어림과 중심 이항계수의 아래 어림을 합쳐 $x \ge 2$에서
$$
\frac{\ln 2}{2} \cdot \frac{x}{\ln x} - 1 \le |\operatorname{Pr}(x)| < \frac{6x}{\ln x}
$$
를 얻습니다. 상수 $\ln 2/2$와 $6$은 증명이 주는 그대로입니다. [[chebyshev-bounds-examples|체비쇼프 어림의 예]]는 $x = 20$에서 이 수들을 직접 따라갑니다.
