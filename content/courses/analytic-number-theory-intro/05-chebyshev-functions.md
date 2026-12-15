---
title: 체비쇼프 함수와 부분합
summary: 소수의 거듭제곱에서 밑의 로그를 주는 폰 망골트 함수 Λ 를 정의하고 약수 위의 합이 ln n 이라는 것을 증명한다. x 이하인 n 에 걸친 Λ(n) 의 합으로 체비쇼프 함수 ψ 를 정의해 ϑ 와의 차를 (√x − 1) ln x 로 어림하고, 계승의 로그를 Λ 와 ψ 로 쓰는 체비쇼프 항등식을 증명한다. 소수 위의 합을 부분합으로 바꾸어 더하는 공식으로 소수의 역수의 합을 소수의 개수로 다시 쓴다.
concepts:
  - von-mangoldt-function
  - chebyshev-psi
  - chebyshev-identity
  - summation-by-parts-over-primes
  - chebyshev-functions-examples
---

이 단원은 1단원의 [[prime-counting|x 이하인 소수의 집합과 개수]]와 [[multiples-up-to-n|x 이하인 d 의 배수의 개수]], 2단원의 [[legendre-formula-for-factorials|르장드르 공식]], [[chebyshev-theta|체비쇼프 함수 ϑ]], [[chebyshev-bounds-for-primes|체비쇼프의 소수 어림]]과 4단원의 [[dirichlet-convolution|디리클레 곱]], [[mobius-inversion|뫼비우스 반전]], 급수와 멱급수의 [[summation-by-parts|부분합으로 바꾸어 더하기]]를 먼저 읽는다고 가정합니다. 3단원의 항목은 쓰지 않습니다.

[[von-mangoldt-function|폰 망골트 함수]] $\Lambda$는 자연수가 소수 $p$의 $1$ 이상인 거듭제곱이면 $\ln p$, 그렇지 않으면 $0$을 주는 산술함수입니다. $n$의 약수 가운데 $p$의 거듭제곱은 $n$에서 $p$의 지수만큼 있으므로, $n$의 약수 위에서 $\Lambda$를 더하면 $\ln n$이 됩니다. 디리클레 곱으로는 $\Lambda \ast \mathbf{1} = \ln$이고, 뫼비우스 반전으로 $\Lambda = \mu \ast \ln$입니다. 이 항목은 또 $x$ 이하인 $p$의 거듭제곱의 지수의 최댓값 $c_p(x)$를 정하고, $x$ 이하인 자연수에 걸친 $\Lambda$의 합을 소수마다 묶는 식을 둡니다.

[[chebyshev-psi|체비쇼프 함수 ψ]]는 $x$ 이하인 자연수에 걸친 $\Lambda$의 합입니다. 소수 $p$가 $c_p(x)$번 세어지므로 $\psi(x)$는 $\vartheta(x)$보다 크거나 같고, 둘의 차는 $p^2 \le x$인 소수에서만 생겨 $x \ge 1$이면 $(\sqrt{x} - 1) \ln x$를 넘지 않습니다. 2단원의 $\vartheta$의 위 어림과 합치면 $x \ge 0$에서 $\psi(x) \le (2 + \ln 4)x$입니다.

[[chebyshev-identity|체비쇼프 항등식]]은 $x \ge 1$, $N = \lfloor x \rfloor$에서 $\ln N!$을 $N$ 이하인 $n$에 걸친 $\Lambda(n)\lfloor x/n \rfloor$의 합으로 씁니다. 디리클레 곱의 앞부분 합의 식에서 바로 나오고, 소수마다 묶으면 르장드르 공식이 됩니다. 같은 합을 곱이 $x$ 이하인 쌍 위에서 다른 순서로 더하면 $\ln N!$이 $\psi(x/n)$들의 합이 되고, 바닥을 없애면 $\ln N!$이 $x$와 ($N$ 이하인 $n$에 걸친 $\Lambda(n)/n$의 합)의 곱에서 $\psi(x)$ 이내에 있다는 어림이 나옵니다.

[[summation-by-parts-over-primes|소수 위에서 부분합으로 바꾸어 더하기]]는 $N$ 이하인 소수 $p$에 걸친 $g(p) h(p)$의 합을, $n$ 이하인 소수에 걸친 $g(p)$의 합 $G(n)$과 차 $h(n) - h(n+1)$로 다시 씁니다. 소수가 아닌 자리에 $0$을 넣으면 급수와 멱급수의 공식이 그대로 쓰입니다. $h(n) = 1/n$이면 소수의 역수의 합이 $|\operatorname{Pr}(N)|/N$과 $|\operatorname{Pr}(n)|/(n(n+1))$들의 합이 됩니다. [[chebyshev-functions-examples|체비쇼프 함수의 예]]는 $16$까지의 $\Lambda$의 값, $\psi(16)$과 $\vartheta(16)$, $x = 12.5$에서의 체비쇼프 항등식, $N = 13$에서의 소수의 역수의 합을 직접 계산합니다.
