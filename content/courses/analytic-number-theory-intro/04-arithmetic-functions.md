---
title: 산술함수와 디리클레 곱
summary: 자연수에서 실수로 가는 함수인 산술함수와 곱셈적 함수를 정의하고, 약수의 쌍 위의 합으로 디리클레 곱을 정의해 교환·결합·분배법칙, 항등원, 1 에서 0 이 아닌 함수의 디리클레 역을 증명한다. 곱셈적 함수의 디리클레 곱과 디리클레 역은 다시 곱셈적이다. 𝟏 의 디리클레 역으로 뫼비우스 함수 μ 를 정의해 뫼비우스 반전을 증명하고, 약수의 개수 d(n), 약수의 합 σ₁(n), 약수 위의 오일러 피 함수의 합 Σ_{d|n} φ(d) = n 을 디리클레 곱으로 다룬다.
concepts:
  - arithmetic-function
  - divisor-pairs
  - dirichlet-convolution
  - multiplicative-functions-closed-under-convolution
  - mobius-function
  - mobius-inversion
  - divisor-functions
  - sum-of-euler-phi-over-divisors
  - arithmetic-functions-examples
---

이 단원은 정수론 입문의 [[greatest-common-divisor|최대공약수]], [[bezout-identity|베주 항등식]], [[euler-phi-function|오일러 피 함수]], 정수론 2 의 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]와 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]], 조합론과 그래프 이론의 [[sum-over-a-finite-set|유한집합 위의 합]]을 먼저 읽는다고 가정합니다. 앞 단원에서는 1단원의 [[squarefree-number|제곱 인수가 없는 수]]와 [[multiples-up-to-n|x 이하인 d 의 배수의 개수]]만 쓰고, 2·3단원의 항목은 쓰지 않습니다.

[[arithmetic-function|산술함수와 곱셈적 함수]]는 자연수 전체에서 실수로 가는 함수를 산술함수라 하고, $f(1) = 1$이며 서로소인 두 수에서 값이 곱이 되는 함수를 곱셈적이라 합니다. 모든 자연수 쌍에서 값이 곱이 되면 완전 곱셈적입니다. 상수함수 $\mathbf{1}$, $1$에서만 $1$인 $\mathbf{e}$, 항등 산술함수 $\operatorname{id}$를 여기서 정합니다. 곱셈적 함수는 소수의 거듭제곱에서의 값만으로 정해집니다.

[[divisor-pairs|약수의 쌍과 서로소인 약수로 나누기]]는 $n$의 양의 약수의 집합 $\operatorname{Div}(n)$과 곱이 $n$인 자연수 쌍의 집합 $\operatorname{Div}_2(n)$을 두고, $n$의 약수 위의 합을 유한집합 위의 합으로 정합니다. 서로소인 $m$, $n$에서 $mn$의 약수가 $m$의 약수와 $n$의 약수의 곱으로 정확히 한 가지로 쓰인다는 것, 그리고 곱이 $x$ 이하인 쌍 위의 합을 곱마다 묶거나 첫째 성분마다 묶어 더할 수 있다는 것이 이 단원의 셈의 바탕입니다.

[[dirichlet-convolution|디리클레 곱]]은 $(f \ast g)(n)$을 곱이 $n$인 쌍 $(a, b)$에 걸친 $f(a)g(b)$의 합으로 정의합니다. 이 곱은 교환·결합·분배법칙을 따르고 항등원은 $\mathbf{e}$입니다. $f(1) \ne 0$이면 $f \ast g = \mathbf{e}$인 $g$가 하나 있고 점화식으로 차례로 계산됩니다. 또 $x$ 이하인 $n$에 걸친 $(f \ast g)(n)$의 합을, $x$ 이하인 $a$마다 $f(a)$와 ($x/a$ 이하인 $b$에 걸친 $g(b)$의 합)을 곱해 더한 것으로 바꿔 쓰는 식을 증명합니다.

[[multiplicative-functions-closed-under-convolution|곱셈적 함수의 디리클레 곱은 곱셈적]]은 곱셈적 함수의 디리클레 곱과 디리클레 역이 곱셈적이라는 것을 증명합니다. 그 결과 곱셈적 함수들 사이의 등식 $f \ast g = h$는 소수의 거듭제곱에서만 확인하면 됩니다.

[[mobius-function|뫼비우스 함수]] $\mu$는 $\mathbf{1}$의 디리클레 역으로 정의합니다. 그래서 $n$의 약수 $d$에 걸친 $\mu(d)$의 합이 $n = 1$에서 $1$, 나머지에서 $0$이라는 것은 정의에서 바로 나오고, 곱셈성은 앞 항목에서 나옵니다. 소수의 거듭제곱에서 $\mu(p) = -1$, $\mu(p^k) = 0$($k \ge 2$)이고, 이것과 곱셈성으로 제곱 인수가 없는 수에서는 소인수가 $k$개이면 $(-1)^k$, 그렇지 않은 수에서는 $0$이 됩니다. $x \ge 1$이면 $x$ 이하인 $n$에 걸친 $\mu(n) \lfloor x/n \rfloor$의 합이 $1$이라는 것도 여기서 증명합니다.

[[mobius-inversion|뫼비우스 반전]]은 모든 $n$에서 $F(n)$이 $n$의 약수 $d$에 걸친 $f(d)$의 합인 것과, 모든 $n$에서 $f(n)$이 $n$의 약수 $d$에 걸친 $\mu(d) F(n/d)$의 합인 것이 같다는 정리입니다. 디리클레 곱으로는 $F = f \ast \mathbf{1}$과 $f = \mu \ast F$가 같다는 것이고, 결합법칙과 $\mu \ast \mathbf{1} = \mathbf{e}$에서 나옵니다. 이때 $f$와 $F$ 가운데 하나가 곱셈적이면 다른 하나도 곱셈적입니다.

[[divisor-functions|약수의 개수와 합]]은 $d = \mathbf{1} \ast \mathbf{1}$과 $\sigma_1 = \operatorname{id} \ast \mathbf{1}$을 정의하고, $d(n)$이 실제로 양의 약수의 개수이고 $\sigma_1(n)$이 그 합임을 보입니다. 둘 다 곱셈적이어서 $d(p^k) = k + 1$과 $(p - 1)\sigma_1(p^k) = p^{k+1} - 1$로 모든 값이 정해집니다. $1$부터 $N$까지의 $d(n)$의 합이 $1$부터 $N$까지의 $\lfloor N/k \rfloor$의 합과 같다는 것도 이 항목에 있습니다.

[[sum-of-euler-phi-over-divisors|약수 위의 오일러 피 함수의 합]]은 정수론 입문의 오일러 피 함수를 $n$의 약수 위에서 더하면 $n$이 된다는 것을 양변의 곱셈성과 소수의 거듭제곱에서의 계산으로 증명하고, 뫼비우스 반전으로 $\varphi = \mu \ast \operatorname{id}$를 얻습니다. [[arithmetic-functions-examples|산술함수의 예]]는 $12$까지의 $\mu$, $d$, $\sigma_1$, $\varphi$의 값표와 몇 가지 합을 직접 계산합니다.
