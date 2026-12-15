---
written_by: Claude
status: reviewed
sources:
  - ref: stein-elementary-number-theory
    loc: "1.2.1 소절 There Are Infinitely Many Primes, Theorem 1.2.1 의 증명 뒤의 예 2 · 3 · 5 · 7 · 11 · 13 + 1 = 30031 = 59 · 509 (p.11) — 문제 '유클리드 논법의 수 510511'과 같은 발상(처음 몇 소수의 곱에 1 을 더한 수가 소수가 아니지만 새 소인수를 가진다. 출처는 13 까지의 곱, 이 문제는 17 까지의 곱)"
  - ref: mestrovic-infinitude-of-primes-survey
    loc: "2.1절 Proofs of IP based on Euclid's idea 의 둘째 문단 (p.9) — 문제 '유클리드 논법의 수 510511'의 2와 같은 발상(목록의 수들의 곱에 1 을 더한 수의 소인수는 목록의 어느 수로도 나누어떨어지지 않는다. 출처는 n! + 1 의 가장 작은 소인수가 n 보다 크다는 꼴을 든다)"
added: 2026-12-15
---

:::exercise[6의 배수이지만 4의 배수가 아닌 수]
$1000$ 이하인 자연수 가운데 $6$의 배수이지만 $4$의 배수가 아닌 것은 몇 개인가?
:::

:::solution
$1000$ 이하인 자연수 가운데 $6$의 배수 전체의 집합을 $D_6$, $12$의 배수 전체의 집합을 $D_{12}$라 하자.

*$D_6$의 원소 가운데 $4$의 배수인 것은 정확히 $D_{12}$의 원소이다.* $k \in D_{12}$이면 $k = 12c$인 정수 $c$가 있고 $k = 6 \cdot (2c) = 4 \cdot (3c)$이므로 $k \in D_6$이고 $4 \mid k$이다. 거꾸로 $k \in D_6$이고 $4 \mid k$이면 $k = 6a = 4b$인 정수 $a$, $b$가 있다. $2(3a) = 2(2b)$이므로 [[integer-cancellation|정수 곱셈의 소거 법칙]]의 2에 의해 $3a = 2b$이고, $2 \mid 3a$이다. $2$는 [[prime-number|소수]]이고, $3 = 2 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 $2 \nmid 3$이다. 그래서 [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $2 \mid a$이다. $a = 2a'$으로 쓰면 $k = 12a'$이므로 $k \in D_{12}$이다.

따라서 구하는 수 전체의 집합은 $D_6 - D_{12}$이고 $D_{12} \subseteq D_6$이다.

*개수.* $6 \cdot 166 = 996 \le 1000 < 1002 = 6 \cdot 167$이므로 [[floor-function|바닥 함수]]의 (1)에 의해 $\lfloor 1000/6 \rfloor = 166$이고, $12 \cdot 83 = 996 \le 1000 < 1008 = 12 \cdot 84$이므로 $\lfloor 1000/12 \rfloor = 83$이다. [[multiples-up-to-n|x 이하인 d 의 배수의 개수]]의 (1)에 의해 $D_6$, $D_{12}$는 유한집합이고 $|D_6| = 166$, $|D_{12}| = 83$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해
$$
|D_6 - D_{12}| = 166 - 83 = 83
$$
이다. 답은 $83$개이다.
:::

:::exercise[홀수로 하는 소수의 개수의 어림]
$N$을 자연수라 하자.

1. $|\operatorname{Pr}(N)| \le N - \lfloor N/2 \rfloor$임을 보여라.
2. 1의 부등식이 등호로 성립하는 $N$을 모두 구하라.
:::

:::solution
**준비.** $D = \{k \in \mathbb{N} : k \le N,\ 2 \mid k\}$로 두고 $O = \{1, \dots, N\} - D$로 두자. [[multiples-up-to-n|x 이하인 d 의 배수의 개수]]의 (3)에 의해 $N$ 이하인 자연수 전체의 집합은 $\{1, \dots, N\}$이고 원소를 $N$개 가지며, $D \subseteq \{1, \dots, N\}$이고 그 항목의 (1)에 의해 $|D| = \lfloor N/2 \rfloor$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (2)에 의해 $O$는 유한집합이고 $|O| = N - \lfloor N/2 \rfloor$이다. $O$는 $N$ 이하인 홀수 전체의 집합이고, $2 \nmid 1$이므로 $1 \in O$이다.

$p$가 $2$가 아닌 소수이면 $2 \nmid p$이다. $2 \mid p$이면 $2$는 $p$의 양의 약수인데 [[prime-number|소수]]의 정의에 의해 $p$의 양의 약수는 $1$과 $p$뿐이고 $2 \ne 1$이므로 $p = 2$가 되기 때문이다.

**1.** $N = 1$이면 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)의 (ii)에 의해 $|\operatorname{Pr}(1)| = 0$이고 $1 - \lfloor 1/2 \rfloor = 1$이므로 부등식이 엄격하게 성립한다.

$N \ge 2$라 하자. $2$는 소수이므로 $2 \in \operatorname{Pr}(N)$이다. $P' = \operatorname{Pr}(N) - \{2\}$, $O' = O - \{1\}$로 두자. $p \in P'$이면 $p$는 $2$가 아닌 소수이므로 $p$는 홀수이고, $1 \le 2 \le p \le N$이며 $p \ne 1$이므로 $p \in O'$이다. 곧 $P' \subseteq O'$이다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $|P'| = |\operatorname{Pr}(N)| - 1$이고 $|O'| = |O| - 1$이며, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $|P'| \le |O'|$이다. 따라서
$$
|\operatorname{Pr}(N)| \le |O| = N - \lfloor N/2 \rfloor
$$
이다.

**2.** 1에서 보았듯이 $N = 1$에서는 등호가 아니다. $N \ge 2$이면 등호는 정확히 $|P'| = |O'|$일 때이고, 유한집합의 부분집합의 2에 의해 이것은 정확히 $P' = O'$일 때, 곧 $3 \le k \le N$인 모든 홀수 $k$가 소수일 때이다.

- $2 \le N \le 8$이면 $3 \le k \le N$인 홀수 $k$는 $3$, $5$, $7$ 가운데 몇 개이다. 소수의 진술에 의해 $k$의 양의 약수 $d$는 $1 \le d \le k$이므로, $k$가 소수임을 보이려면 $2 \le d \le k - 1$인 $d$가 $k$를 나누지 않음을 보이면 된다. $3 = 2 \cdot 1 + 1$, $5 = 2 \cdot 2 + 1 = 3 \cdot 1 + 2 = 4 \cdot 1 + 1$, $7 = 2 \cdot 3 + 1 = 3 \cdot 2 + 1 = 4 \cdot 1 + 3 = 5 \cdot 1 + 2 = 6 \cdot 1 + 1$이므로 [[division-theorem|나눗셈 정리]]의 유일성에 의해 그런 $d$는 하나도 $k$를 나누지 않는다. 따라서 $3$, $5$, $7$은 모두 소수이고 등호가 성립한다.
- $N \ge 9$이면 $9 = 2 \cdot 4 + 1$은 $3 \le 9 \le N$인 홀수인데 $9 = 3 \cdot 3$이어서 $3$이 $1$도 $9$도 아닌 양의 약수이므로 소수가 아니다. 곧 $9 \in O' - P'$이고 부등식은 엄격하다.

답은 $N = 2, 3, 4, 5, 6, 7, 8$이다.
:::

:::exercise[소수가 없는 긴 구간]
$N$을 자연수라 하고 $m = (N + 1)! + 1$로 두자.

1. $m + 1, m + 2, \dots, m + N$이 모두 소수가 아님을 보여라.
2. $|\operatorname{Pr}(m + N)| = |\operatorname{Pr}(m)|$임을 보여라.
:::

:::solution
**1.** $1 \le j \le N$인 정수 $j$를 잡고 $k = j + 1$로 두면 $2 \le k \le N + 1$이고 $m + j = (N + 1)! + k$이다. [[factorial|계승]]의 (2)에 의해 $(N + 1)!$은 양의 정수이고 $k \mid (N + 1)!$이므로 $(N + 1)! = kc$인 정수 $c$가 있고, $m + j = k(c + 1)$이어서 $k \mid m + j$이다. 그런데 $k \ge 2$이어서 $k \ne 1$이고, $(N + 1)! \ge 1$이므로 $k < (N + 1)! + k = m + j$이어서 $k \ne m + j$이다. 곧 $m + j$는 $1$과 자기 자신이 아닌 양의 약수 $k$를 가지므로 [[prime-number|소수]]의 정의에 의해 소수가 아니다.

**2.** $0 \le j \le N$인 정수 $j$에 대하여 $|\operatorname{Pr}(m + j)| = |\operatorname{Pr}(m)|$임을 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $j = 0$이면 당연하다. $j < N$에서 성립한다고 하자. $m + j + 1 \ge 2$이고 1에 의해 $m + j + 1$은 소수가 아니므로, [[prime-counting|x 이하인 소수의 집합과 개수]]의 (3)의 (ii)에 의해 $|\operatorname{Pr}(m + j + 1)| = |\operatorname{Pr}(m + j)| = |\operatorname{Pr}(m)|$이다. $j = N$으로 두면 2가 나온다.

예를 들어 $N = 4$이면 $m = 121$이고 $122 = 2 \cdot 61$, $123 = 3 \cdot 41$, $124 = 4 \cdot 31$, $125 = 5 \cdot 25$입니다. 소수가 없는 구간의 길이는 얼마든지 길 수 있지만, [[set-of-primes-is-infinite|소수 전체의 집합은 무한집합이다]]에 의해 그 구간 뒤에는 언제나 다시 소수가 있습니다.
:::

:::exercise[오일러 곱으로 하는 소수의 개수의 아래 어림]
$N$을 자연수라 하자.

1. $\displaystyle\prod_{p \le N} \left( 1 - \frac{1}{p} \right) \ge \left( \frac{1}{2} \right)^{|\operatorname{Pr}(N)|}$임을 보여라.
2. $\ln(N + 1) \le 2^{|\operatorname{Pr}(N)|}$이고, 따라서 $|\operatorname{Pr}(N)| \ln 2 \ge \ln \ln(N + 1)$임을 보여라.
:::

:::solution
$\prod_{p \le N}(1 - 1/p)$은 [[euler-product-inequality|오일러 곱의 부등식]]에서 재귀로 정한 수 $E_N$이다. 거듭제곱은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, $\frac{1}{2} = 2^{-1}$이다.

**1.** $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $N = 1$이면 $E_1 = 1$이고 [[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)의 (ii)에 의해 $|\operatorname{Pr}(1)| = 0$이므로 오른쪽은 $\left(\frac{1}{2}\right)^0 = 1$이다.

$N$에서 성립한다고 하고 $k = |\operatorname{Pr}(N)|$이라 하자. 실수의 거듭제곱의 (6)의 (i)에 의해 $\left(\frac{1}{2}\right)^k > 0$이다.

- $N + 1$이 소수이면 $E_{N+1} = E_N \left(1 - \frac{1}{N+1}\right)$이다. $N + 1 \ge 2$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)에 의해 $\frac{1}{N+1} \le \frac{1}{2}$이고, $1 - \frac{1}{N+1} \ge \frac{1}{2} > 0$이다. 귀납 가정 $E_N \ge \left(\frac{1}{2}\right)^k > 0$과 순서의 성질의 (11)의 (i)에 의해
  $$
  E_{N+1} \ge \left(\frac{1}{2}\right)^k \cdot \frac{1}{2} = \left(\frac{1}{2}\right)^{k+1}
  $$
  이고, x 이하인 소수의 집합과 개수의 (3)의 (i)에 의해 $|\operatorname{Pr}(N+1)| = k + 1$이다.
- $N + 1$이 소수가 아니면 $E_{N+1} = E_N$이고 그 항목의 (3)의 (ii)에 의해 $|\operatorname{Pr}(N+1)| = k$이다.

어느 경우에도 $N + 1$에서 성립한다.

**2.** $k = |\operatorname{Pr}(N)|$이라 하자. 오일러 곱의 부등식의 (1)에 의해 $E_N > 0$이고, 1에 의해 $0 < \left(\frac{1}{2}\right)^k \le E_N$이므로 순서의 성질의 (6)의 (ii)에 의해 $E_N^{-1} \le \left(\left(\frac{1}{2}\right)^k\right)^{-1}$이다(두 수가 같으면 역수도 같다). 실수의 거듭제곱의 (3)에 의해 $\left(\left(\frac{1}{2}\right)^k\right)^{-1} = \left(\left(\frac{1}{2}\right)^{-1}\right)^k = 2^k$이다. 오일러 곱의 부등식의 (4)의 (i)과 (3)에 의해
$$
\ln(N + 1) \le \sum_{n=1}^{N} \frac{1}{n} \le E_N^{-1} \le 2^k
$$
이다.

$N + 1 \ge 2 > 1$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln(N + 1) > 0$이다. 같은 (3)에 의해 $\ln$은 순증가이므로 위 부등식에서 $\ln \ln(N + 1) \le \ln(2^k)$이고, [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln(2^k) = k \ln 2$이다.

에르되시의 어림 [[erdos-lower-bound-for-prime-count|에르되시의 소수 개수의 아래 어림]]의 (3)은 $\ln N / (2 \ln 2)$이므로 큰 $N$에서 이 문제의 어림보다 훨씬 강합니다. 이 문제는 오일러 곱의 부등식만으로도 소수의 개수가 위로 유계 없이 자란다는 것이 나온다는 것을 보여 줍니다.
:::

:::exercise[소수에 걸친 곱은 0으로 수렴한다]
자연수 $N$마다 $E_N = \prod_{p \le N} \left( 1 - \dfrac{1}{p} \right)$로 두자.

1. 수열 $(E_N)$은 $0$으로 수렴함을 보여라.
2. $N \ge 2^{20}$이면 $E_N < \dfrac{1}{10}$임을 보여라.
:::

:::solution
**어림.** 자연수 $N$에 대하여 $N + 1 \ge 2 > 1$이므로 [[natural-logarithm|자연로그]]의 (3)에 의해 $\ln(N + 1) > 0$이다. [[euler-product-inequality|오일러 곱의 부등식]]의 (4)의 (i)과 (3)에 의해 $0 < \ln(N + 1) \le E_N^{-1}$이고, 그 (1)에 의해 $E_N > 0$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)에 의해(두 수가 같으면 역수도 같다)
$$
0 < E_N \le \frac{1}{\ln(N + 1)}
$$
이다.

**1.** $\varepsilon$을 양의 실수라 하자. [[laws-of-logarithm|로그의 성질]]의 (5)를 $M = \varepsilon^{-1}$에 쓰면, 양의 실수 $K$가 있어 $K < x$인 모든 $x \in \mathbb{R}_{>0}$에서 $\varepsilon^{-1} < \ln x$이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $K < N_0$인 자연수 $N_0$이 있다. $N \ge N_0$인 자연수 $N$에서 $K < N_0 \le N < N + 1$이므로 $\varepsilon^{-1} < \ln(N + 1)$이고, 순서의 성질의 (6)의 (ii)에 의해 $\frac{1}{\ln(N+1)} < \varepsilon$이다. 위의 어림과 합치면
$$
|E_N - 0| = E_N < \varepsilon
$$
이다. [[limit-of-sequence|수열의 극한]]의 정의에 의해 $(E_N)$은 $0$으로 수렴한다.

**2.** [[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 정수 $2^{20}$과 실수 $2^{20}$은 같은 수이다. $N \ge 2^{20}$이면 $N + 1 > 2^{20}$이므로 자연로그의 (3)과 [[laws-of-logarithm|로그의 성질]]의 (3)에 의해 $\ln(N + 1) > \ln(2^{20}) = 20 \ln 2$이다. 자연로그의 (6)에 의해 $\ln 2 > \frac{1}{2}$이므로 $\ln(N + 1) > 10$이고, 순서의 성질의 (6)의 (ii)에 의해 $\frac{1}{\ln(N + 1)} < \frac{1}{10}$이다. 위의 어림에 의해 $E_N < \frac{1}{10}$이다.

$2^{20} = 1048576$은 어림이 보장하는 문턱일 뿐이고, 실제로 $E_N < \frac{1}{10}$이 처음 성립하는 것은 $N = 257$입니다($E_{257} \approx 0.09996$).
:::

:::exercise[유클리드 논법의 수 510511]
$2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 \cdot 17 + 1 = 510511$이다.

1. $510511$은 소수가 아님을 보여라.
2. $510511$을 나누는 소수는 모두 $17$보다 큼을 보여라.
:::

:::solution
$c = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13 \cdot 17$로 두면 $2 \cdot 3 = 6$, $6 \cdot 5 = 30$, $30 \cdot 7 = 210$, $210 \cdot 11 = 2310$, $2310 \cdot 13 = 30030$, $30030 \cdot 17 = 510510$이므로 $c = 510510$이고 $c + 1 = 510511$이다.

**1.** $19 \cdot 26869 = 510511$이다($19 \cdot 26869 = 19 \cdot 26000 + 19 \cdot 869 = 494000 + 16511$). 그래서 $19$는 $510511$의 양의 약수이고 $19 \ne 1$, $19 \ne 510511$이므로 [[prime-number|소수]]의 정의에 의해 $510511$은 소수가 아니다.

**2.** $q$가 $510511$을 나누는 소수이고 $q \le 17$이라 하자. $2 \le q \le 17$이고, $2$부터 $17$까지의 정수 가운데 $2, 3, 5, 7, 11, 13, 17$이 아닌 것은 $4 = 2 \cdot 2$, $6 = 2 \cdot 3$, $8 = 2 \cdot 4$, $9 = 3 \cdot 3$, $10 = 2 \cdot 5$, $12 = 2 \cdot 6$, $14 = 2 \cdot 7$, $15 = 3 \cdot 5$, $16 = 2 \cdot 8$이어서 모두 $1$과 자기 자신이 아닌 양의 약수를 가지므로 소수가 아니다. 따라서 $q$는 $2, 3, 5, 7, 11, 13, 17$ 가운데 하나이고, [[finite-product|유한 곱]]의 (P4)에 의해 $q \mid c$이다. $q \mid c + 1$이기도 하므로 $c = qa$, $c + 1 = qb$인 정수 $a$, $b$가 있고 $1 = q(b - a)$이다. 그러면 $q$는 $1$의 양의 약수이므로 소수의 진술($1$의 양의 약수 $d$는 $1 \le d \le 1$)에 의해 $q \le 1$인데, 이것은 $q \ge 2$와 어긋난다. 따라서 $510511$을 나누는 소수는 모두 $17$보다 크다.

실제로 $510511 = 19 \cdot 97 \cdot 277$입니다. "처음 몇 개의 소수를 곱해 $1$을 더하면 소수가 된다"는 일반 문장은 거짓이고, 정수론 입문의 [[infinitely-many-primes|소수는 무한히 많다]]의 증명이 쓰는 것은 2처럼 그 수의 소인수가 목록에 없다는 것뿐입니다.
:::
