---
title: 소수의 무한성과 역수합
summary: 소수 전체의 집합이 무한집합임을 보이고, x 이하인 소수의 집합 Pr(x) 와 그 개수, 소수 위의 합을 정의한다. x 이하인 배수의 개수와 제곱 인수가 없는 수의 분해를 준비한 뒤, 오일러 곱의 부등식과 에르되시의 세는 논법으로 소수의 개수와 역수의 합을 아래에서 어림하고, 소수의 역수의 합이 발산함을 보인다.
concepts:
  - set-of-primes-is-infinite
  - prime-counting
  - multiples-up-to-n
  - squarefree-number
  - euler-product-inequality
  - erdos-lower-bound-for-prime-count
  - sum-of-prime-reciprocals-diverges
---

이 단원은 정수론 입문의 소수, 군의 작용과 실로우 정리 4단원의 [[prime-power-divisors|소수의 거듭제곱인 약수]], 수학의 언어의 유한집합과 원소의 개수, 해석학 입문 1–3단원(실수의 순서, 최소상계 성질, 수열의 극한, 실수의 거듭제곱)을 먼저 읽는다고 가정합니다. 리만 적분의 [[natural-logarithm|자연로그]]와 [[laws-of-logarithm|로그의 법칙]], 조합론과 그래프 이론의 [[sum-over-a-finite-set|유한집합 위의 합]]과 [[counting-by-fibres|섬유로 나누어 세기]], 정수론 3 의 [[floor-function|바닥 함수]]도 씁니다.

정수론 입문의 [[infinitely-many-primes|소수는 무한히 많다]]는 "소수를 몇 개 늘어놓든 그 목록에 없는 소수가 있다"는 꼴이었습니다. [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]는 이것을 유한집합의 정의에 맞춰 읽어, 소수 전체의 집합이 유한집합이 아니고 어떤 정수보다도 큰 소수가 있다는 것을 보입니다.

[[prime-counting|x 이하인 소수의 집합과 개수]]는 이 강의 전체가 쓰는 기호 $\operatorname{Pr}(x)$와 그 원소의 개수 $|\operatorname{Pr}(x)|$를 정합니다. $\operatorname{Pr}(x)$는 유한집합이고 $x$가 커지면 커지며, 정수 $n$을 하나 지날 때 개수는 $n$이 소수이면 $1$ 늘고 아니면 그대로입니다. $x$ 이하인 소수 $p$에 걸친 합과 $x < p \le y$인 소수에 걸친 합의 기호도 여기서 정의합니다.

다음 두 항목은 세는 도구입니다. [[multiples-up-to-n|x 이하인 d 의 배수의 개수]]는 $x$ 이하인 $d$의 배수가 정확히 $\lfloor x/d \rfloor$개라는 것이고, [[squarefree-number|제곱 인수가 없는 수]]는 모든 자연수가 제곱 인수가 없는 수와 제곱수의 곱 $n = ab^2$로 한 가지로 쪼개진다는 것과, 쓸 수 있는 소수가 $P$의 원소뿐이면 제곱 인수가 없는 수는 $2^{|P|}$개 이하라는 것입니다. 정수의 거듭제곱과 실수의 거듭제곱이 같은 수라는 것도 이 항목에 둡니다.

[[euler-product-inequality|오일러 곱의 부등식]]은 소수에 걸친 곱 $\prod_{p \le N}(1 - 1/p)$의 역수가 $1 + \tfrac{1}{2} + \cdots + \tfrac{1}{N}$ 이상이라는 것입니다. 각 자연수가 소수의 거듭제곱의 곱으로 한 가지로 쓰인다는 데서 나오고, 로그를 취하면 소수의 역수의 합이 $\ln \ln(N + 1) - 1$ 이상으로 자란다는 부등식이 됩니다. [[erdos-lower-bound-for-prime-count|에르되시의 소수 개수의 아래 어림]]은 $n = ab^2$의 분해로 $N \le 2^{|\operatorname{Pr}(N)|}\sqrt{N}$을 얻고, 여기서 $|\operatorname{Pr}(N)| \ge \dfrac{\ln N}{2 \ln 2}$가 나옵니다.

[[sum-of-prime-reciprocals-diverges|소수의 역수의 합은 발산한다]]는 이 단원의 끝입니다. 소수의 역수의 합이 위로 유계라고 하면, 큰 소수의 역수의 합이 작아지는 $k$를 잡을 수 있고, $N$ 이하의 수를 "소인수가 모두 $k$ 이하인 수"와 "$k$보다 큰 소인수가 있는 수"로 나눠 세면 두 무리를 합쳐도 $N$개가 되지 않습니다. 오일러 곱의 부등식으로 하는 다른 증명도 함께 적습니다. 소수의 무한성만으로는 역수의 합이 커진다고 말할 수 없다는 것(제곱수의 역수의 합은 위로 유계입니다)이 이 정리의 무게입니다.
