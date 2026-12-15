---
title: 메르텐스의 정리들
summary: 르장드르 공식과 계승의 로그의 어림으로 소수 p ≤ N 에 걸친 ln p/p 의 합이 ln N 과 3 이내라는 메르텐스의 제1 정리를 증명한다. 소수 위의 부분합 공식으로 소수의 역수의 합에서 ln ln N 을 뺀 수가 급수로 정한 상수 B 와 8/ln N 이내라는 제2 정리를, 곱 ∏_{p≤N}(1 − 1/p) 에 ln N 을 곱한 수가 상수 c 로 수렴한다는 곱 정리를 증명하고, |Pr(n)| ln n / n 이 수렴한다면 극한은 1 이라는 체비쇼프의 조건부 정리를 얻는다.
concepts:
  - mertens-first-theorem
  - mertens-second-theorem
  - mertens-product-theorem
  - chebyshev-conditional-prime-number-theorem
  - mertens-theorems-examples
---

이 단원은 1단원의 [[prime-counting|x 이하인 소수의 집합과 개수]]와 [[euler-product-inequality|오일러 곱의 부등식]], 2단원의 [[legendre-formula-for-factorials|르장드르 공식]], [[bounds-for-log-factorial|계승의 로그의 어림]], [[chebyshev-theta|체비쇼프 함수 ϑ]], [[chebyshev-bounds-for-primes|체비쇼프의 소수 어림]], 5단원의 [[summation-by-parts-over-primes|소수 위에서 부분합으로 바꾸어 더하기]]를 먼저 읽는다고 가정합니다. 급수의 합은 급수와 멱급수 강의의 [[sum-of-a-series|급수의 합]]의 것이고, 자연로그와 지수함수는 리만 적분 강의의 것입니다. 적분과 큰 O 기호는 쓰지 않고, 모든 진술은 $2$ 이상인 정수 $N$에서 상수를 밝힌 부등식과 수열의 극한으로 합니다.

[[mertens-first-theorem|메르텐스의 제1 정리]]는 $N$ 이하인 소수 $p$에 걸친 $\ln p/p$의 합 $A(N)$이 $\ln N$과 $3$ 이내라는 것입니다. 르장드르 공식으로 $\ln N!$을 소수마다의 지수 $e_p$와 $\ln p$의 곱의 합으로 쓰고, $e_p$를 $N/p - 1$과 $N/p + N/(p(p-1))$ 사이에 두면 $\ln N!$이 $N A(N)$ 근처에 놓입니다. 한편 $\ln N!$은 $N \ln N$ 근처에 있으므로 두 어림을 나란히 놓아 $N$으로 나누면 됩니다. 아래 쪽에는 $p(p-1)$로 나눈 합 $c_N$이 남는데, 이것은 모든 $N$에서 $\ln 2 + 1$보다 작습니다.

[[mertens-second-theorem|메르텐스의 제2 정리]]는 소수의 역수의 합 $S(N)$에서 $\ln \ln N$을 뺀 수가 상수 $B$와 $8/\ln N$ 이내라는 것입니다. 소수 위의 부분합 공식에 $\ln p/p$와 $1/\ln n$을 넣으면 $S(N)$이 $A(n)$들과 차 $1/\ln n - 1/\ln(n+1)$로 쓰이고, 제1 정리의 나머지 $R(n) = A(n) - \ln n$이 유계라는 것과 그 차들의 합이 망원 합이라는 것으로 두 급수가 수렴합니다. $B$는 그 두 급수로 정의하고, $S(N) - \ln \ln N$이 $B$로 수렴한다는 것은 오차 어림에서 따라 나옵니다. Villarino 의 해설이 적는 메르텐스의 계산값은 $B \approx 0.2614972$입니다.

[[mertens-product-theorem|메르텐스의 곱 정리]]는 오일러 곱의 부등식의 곱 $\prod_{p \le N}(1 - 1/p)$에 $\ln N$을 곱한 수가 양수 $c = \exp(-B - H)$의 $\exp(\pm 9/\ln N)$배 사이에 있고 $c$로 수렴한다는 것입니다. 곱의 로그는 $\ln(1 - 1/p)$의 합이고, 이것을 $-1/p$와 작은 몫 $h_p$로 나누면 앞부분은 제2 정리가, 뒷부분은 수렴하는 급수의 합 $H$가 맡습니다. $c$가 오일러–마스케로니 상수 $\gamma$에 대해 $e^{-\gamma}$와 같다는 것은 이 단원에서 증명하지 않습니다.

[[chebyshev-conditional-prime-number-theorem|체비쇼프의 조건부 정리]]는 $|\operatorname{Pr}(n)| \ln n / n$의 수열이 수렴한다면 그 극한은 $1$이라는 것입니다. 5단원의 공식으로 소수의 역수의 합을 소수의 개수로 쓰고, 극한이 $L \ne 1$이면 그 합이 $L \ln \ln N$ 정도로 자라야 하는데 제2 정리는 $\ln \ln N$ 정도라고 하므로 모순입니다. 수렴한다는 것 자체는 소수 정리이고 이 강의에서 증명하지 않습니다. [[mertens-theorems-examples|메르텐스의 정리들의 작은 예]]는 $N = 2, 3$에서 각 정리의 나머지와 등식을 정확한 식으로 풀어 확인합니다.
