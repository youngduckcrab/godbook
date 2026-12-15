---
written_by: Claude
status: reviewed
added: 2026-12-15
---

:::exercise[자릿수가 같은 소수 세 개]
$k$가 자연수이면 $10^{k-1} \le p < 10^k$인 소수 $p$가 적어도 세 개 있음을 보여라. 곧 십진법으로 $k$자리인 소수가 적어도 세 개 있다.
:::

:::solution
$a = 10^{k-1}$로 두자([[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 $0$제곱과 (1)의 (iv)에 의해 $a$는 자연수이다). [[bertrand-postulate|베르트랑 공준]]의 (1)을 자연수 $a$, $2a$, $4a$에 쓰면
$$
\begin{gathered}
a < p_1 \le 2a, \qquad 2a < p_2 \le 4a, \\
4a < p_3 \le 8a
\end{gathered}
$$
인 소수 $p_1$, $p_2$, $p_3$이 있다. $p_1 \le 2a < p_2 \le 4a < p_3$이므로 세 소수는 서로 다르다. 또 $a \ge 1$이므로 $8a < 10a = 10^k$이고(소수의 거듭제곱과 그 약수의 (1)의 (i)), 세 소수는 모두 $a < p_i < 10^k$를 만족한다.

$k = 1$이면 $a = 1$이고 세 구간은 $(1, 2]$, $(2, 4]$, $(4, 8]$이어서 소수 $2$, $3$과 $5$, $7$ 가운데 하나를 얻습니다.
:::

:::exercise[2의 거듭제곱 이하인 소수의 개수]
1. $0$ 이상인 모든 정수 $k$에 대하여 $|\operatorname{Pr}(2^k)| \ge k$임을 보여라.
2. 1의 부등식이 등호로 성립하는 $k$를 모두 구하라.
:::

:::solution
[[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 정수 $2^k$와 실수 $2^k$는 같은 수이고, $2^k \ge 1$이다.

**1.** $k$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $k = 0$이면 $|\operatorname{Pr}(1)| \ge 0$은 당연하다. $|\operatorname{Pr}(2^k)| \ge k$라 하자. $x = 2^k \ge 1$에 [[bertrand-postulate|베르트랑 공준]]의 (3)을 쓰면 $|\operatorname{Pr}(2^k)| < |\operatorname{Pr}(2^{k+1})|$이고, 두 수는 정수이므로 $|\operatorname{Pr}(2^{k+1})| \ge |\operatorname{Pr}(2^k)| + 1 \ge k + 1$이다.

**2.** 1의 귀납 단계는 $|\operatorname{Pr}(2^{k+1})| - (k + 1) \ge |\operatorname{Pr}(2^k)| - k$를 보인다. 곧 $|\operatorname{Pr}(2^k)| - k$는 $k$에 대하여 줄지 않는 $0$ 이상인 정수이므로, 한 번 양수가 되면 그 뒤로 늘 양수이다.

- $\operatorname{Pr}(1) = \emptyset$이다([[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)의 (ii)). [[chebyshev-bounds-examples|체비쇼프 어림의 예]]의 (1)에 의해 $20$ 이하인 소수는 정확히 $2, 3, 5, 7, 11, 13, 17, 19$이므로, $x \le 20$이면 $\operatorname{Pr}(x)$는 이 가운데 $x$ 이하인 것 전체이다. 곧 $\operatorname{Pr}(2) = \{2\}$, $\operatorname{Pr}(4) = \{2, 3\}$, $\operatorname{Pr}(8) = \{2, 3, 5, 7\}$이다.
- 그래서 $k = 0, 1, 2$에서 $|\operatorname{Pr}(2^k)| - k = 0$이고 등호가 성립한다. $|\operatorname{Pr}(8)| - 3 = 1 > 0$이므로 $k \ge 3$에서는 등호가 성립하지 않는다.

답은 $k = 0, 1, 2$이다.
:::

:::exercise[중심 이항계수와 계승은 거듭제곱수가 아니다]
$k \ge 2$인 정수라 하자.

1. 소수 $p$와 자연수 $m$에 대하여 $m^k$에서 $p$의 지수는 $m$에서 $p$의 지수의 $k$배임을 보여라.
2. $n$이 자연수이면 $C(2n, n) = m^k$인 자연수 $m$이 없음을 보여라.
3. $n \ge 2$인 정수이면 $n! = m^k$인 자연수 $m$이 없음을 보여라.
:::

:::solution
**1.** $m$에서 $p$의 지수를 $r$이라 하고, $0$ 이상인 정수 $j$에 대하여 $m^j$에서 $p$의 지수가 $jr$임을 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $j = 0$이면 $m^0 = 1$이고 [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (2)의 (i)에 의해 그 지수는 $0$이다. $m^j$에서 성립하면, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (1)의 (i)에 의해 $m^{j+1} = m^j \cdot m$이므로 곱에서 소수의 지수의 (1)에 의해 $m^{j+1}$에서 $p$의 지수는 $jr + r = (j + 1)r$이다.

이 사실에서 다음이 나온다. $m^k$에서 $p$의 지수는 $kr$이고 $r$은 $0$ 이상인 정수이므로, 이 지수는 $0$이거나($r = 0$) $k$ 이상이다($r \ge 1$). 특히 $k \ge 2$이므로 $1$이 아니다.

**2.** [[bertrand-postulate|베르트랑 공준]]의 (1)에 의해 $n < p \le 2n$인 소수 $p$가 있고, [[primes-in-central-binomial|중심 이항계수의 소인수]]의 (2)의 (v)에 의해 $C(2n, n)$에서 $p$의 지수는 $1$이다. $C(2n, n) = m^k$이면 1에 의해 이 지수는 $1$이 아니므로 모순이다.

**3.** [[bertrand-postulate-consequences|베르트랑 공준의 따름]]의 (2)의 (i)에 의해 $n/2 < p \le n$인 소수 $p$가 있고 $n!$에서 $p$의 지수는 $1$이다. $n! = m^k$이면 1에 의해 모순이다.

$k = 2$인 3은 베르트랑 공준의 따름의 (2)의 (ii)입니다. 1에서 지수가 $0$인 소수는 아무 제약을 주지 않으므로, 2와 3의 증명은 지수가 정확히 $1$인 소수 하나를 찾는 데 달려 있습니다.
:::

:::exercise[반을 넘는 소수를 뺀 나머지의 곱]
$n \ge 2$인 정수이고 $p$가 $\dfrac{n}{2} < p \le n$인 소수라 하자([[bertrand-postulate-consequences|베르트랑 공준의 따름]]의 (2)의 (i)에 의해 이런 $p$가 있다). $T = \{1, \dots, n\} - \{p\}$로 두고 $M = \prod_{s \in T} s$라 하자.

1. $T$의 모든 원소 $t$에서 $t \mid M$이고, $p \nmid M$임을 보여라.
2. $\{1, \dots, n\}$을 공집합이 아니고 서로소인 두 집합 $A$, $B$의 합집합으로 나누면 $\prod_{s \in A} s \ne \prod_{s \in B} s$임을 보여라.
3. $\displaystyle\sum_{k=1}^{n} \frac{1}{k}$은 정수가 아님을 보여라.
:::

:::solution
곱 $\prod_{s \in S} s$는 [[product-over-a-finite-set|유한집합 위의 곱]]의 것이다. $\{1, \dots, n\}$은 원소를 $n \ge 2$개 가지므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $T$는 원소를 $n - 1 \ge 1$개 갖는 유한집합이다.

**준비.** (가) *$\{1, \dots, n\}$에서 $p$로 나누어떨어지는 수는 $p$뿐이다.* $1 \le t \le n$이고 $t = pc$인 정수 $c$가 있으면 $t > 0$, $p > 0$이므로 $c \ge 1$이다. $c \ge 2$이면 $t \ge 2p > n$이 되어 모순이므로 $c = 1$, 곧 $t = p$이다.

(나) *$S$가 공집합이 아닌 유한 정수 집합이고 $p$로 나누어떨어지는 원소가 없으면 $p \nmid \prod_{s \in S} s$이다.* $S$의 원소의 개수 $j$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $j = 1$, $S = \{b\}$이면 유한집합 위의 곱의 2에 의해 곱은 $b$이고 $p \nmid b$이다. $j \ge 2$이면 $b \in S$를 하나 잡을 때 유한집합 위의 곱의 3에 의해 $\prod_{s \in S} s = \left(\prod_{s \in S - \{b\}} s\right) \cdot b$이고, $S - \{b\}$는 원소가 $j - 1$개이므로 귀납 가정에 의해 $p$는 앞의 곱을 나누지 않고 $p \nmid b$이다. [[euclids-lemma|유클리드 보조정리]]의 1에 의해 $p$는 그 곱을 나누지 않는다.

(다) *$S$가 공집합이 아닌 유한 정수 집합이고 $b \in S$이면 $b \mid \prod_{s \in S} s$이다.* $S = \{b\}$이면 곱은 $b$이고, $S$의 원소가 둘 이상이면 유한집합 위의 곱의 3에 의해 곱은 $\left(\prod_{s \in S - \{b\}} s\right) \cdot b$이다.

**1.** $t \in T$이면 (다)에 의해 $t \mid M$이다. (가)에 의해 $T$의 원소는 $p$로 나누어떨어지지 않으므로 (나)에 의해 $p \nmid M$이다.

**2.** $\prod_{s \in A} s = \prod_{s \in B} s$라 하고 모순을 이끌어 내자. $A$와 $B$의 역할을 바꿔도 되므로 $p \in A$라 하자. $A$와 $B$는 서로소이므로 $p \notin B$이고, $B \subseteq \{1, \dots, n\}$이므로 (가)에 의해 $B$의 원소는 $p$로 나누어떨어지지 않는다. (나)에 의해 $p \nmid \prod_{s \in B} s$이다. 그런데 (다)에 의해 $p \mid \prod_{s \in A} s = \prod_{s \in B} s$이므로 모순이다.

**3.** $H = \sum_{k=1}^{n} \frac{1}{k}$이 정수라 하고 모순을 이끌어 내자. [[sum-over-a-finite-set|유한집합 위의 합]]의 (2)의 (i)에 의해 $H = \sum_{k \in \{1, \dots, n\}} \frac{1}{k}$이고, 그 (5)의 (ii)와 (1)의 (iii)에 의해 $H = \frac{1}{p} + \sum_{t \in T} \frac{1}{t}$이다. 양변에 $M$을 곱하면 유한집합 위의 합의 (4)의 (i)에 의해
$$
\frac{M}{p} = MH - \sum_{t \in T} \frac{M}{t}
$$
이다. 1에 의해 $t \in T$마다 $\frac{M}{t}$는 정수이고, 정수의 유한 합은 정수이므로(원소의 개수에 대한 귀납과 유한집합 위의 합의 (1)의 (ii), (5)의 (ii), (1)의 (iii)) 오른쪽은 정수이다. 곧 $M = p \cdot \frac{M}{p}$에서 $p \mid M$인데, 이것은 1과 어긋난다.

$n = 1$이면 $\sum_{k=1}^{1} \frac{1}{k} = 1$은 정수이므로 3에서 $n \ge 2$는 뺄 수 없습니다.
:::

:::exercise[n과 2n 사이에 소수가 두 개 이상 있는가]
[[bertrand-postulate|베르트랑 공준]]의 (1)은 $n < p \le 2n$인 소수가 하나 이상 있다는 것이다. $1 \le n \le 10$인 정수 가운데 $n < p \le 2n$인 소수가 두 개 이상 있지 않은 $n$을 모두 구하라.
:::

:::solution
[[chebyshev-bounds-examples|체비쇼프 어림의 예]]의 (1)에 의해 $20$ 이하인 소수는 정확히 $2, 3, 5, 7, 11, 13, 17, 19$이다. $n \le 10$이면 $2n \le 20$이므로 $n < p \le 2n$인 소수는 이 여덟 수 가운데에서 고르면 된다.

이제 각 $n$에서 $n < p \le 2n$인 소수를 늘어놓는다.

| $n$ | $n < p \le 2n$인 소수 $p$ | 개수 |
|---|---|---|
| $1$ | $2$ | $1$ |
| $2$ | $3$ | $1$ |
| $3$ | $5$ | $1$ |
| $4$ | $5, 7$ | $2$ |
| $5$ | $7$ | $1$ |
| $6$ | $7, 11$ | $2$ |
| $7$ | $11, 13$ | $2$ |
| $8$ | $11, 13$ | $2$ |
| $9$ | $11, 13, 17$ | $3$ |
| $10$ | $11, 13, 17, 19$ | $4$ |

답은 $n = 1, 2, 3, 5$이다. 따라서 베르트랑 공준의 "하나 이상"을 "두 개 이상"으로 바꾼 문장은 거짓이다.
:::
