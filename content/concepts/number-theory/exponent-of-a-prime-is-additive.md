---
title: 곱에서 소수의 지수
title_en: The Exponent of a Prime in a Product
aliases: [소수의 지수의 덧셈, 지수의 덧셈 법칙, p-adic valuation of a product, additivity of the exponent of a prime]
kind: theorem
field: number-theory
msc: ["11A51"]
level: undergrad
summary: 소수 p 와 자연수 a, b 에 대하여 ab 에서 p 의 지수는 a 에서 p 의 지수와 b 에서 p 의 지수의 합이다. n 에서 p 의 지수가 r 이면 p^r ≤ n 이고, p > n 이면 지수는 0 이다. 자연수 n 은 ln n = Σ_{p≤n} (n 에서 p 의 지수)·ln p 를 만족한다.
requires: [prime-number, divisibility, well-ordering-principle, even-and-odd, strong-induction, euclids-lemma, prime-power-divisors, sum-of-two-squares-theorem, finite-set, real-number-arithmetic, real-order-axioms, order-properties-of-reals, natural-logarithm, laws-of-logarithm, sum-over-a-finite-set, prime-counting, squarefree-number]
proof: full
sources:
  - ref: paker-erdos-bertrand
    loc: 2.3절 Erdős' proof part three, Lemma 2.3 의 증명 (p.7)
    checked: original
    note: "출처는 'the power a of p in the prime factorization of n!' 이라는 말로 n! 에서 p 의 지수를 쓰고, C(2n, n) = (2n)!·(1/n!)·(1/n!) 에서 p 의 지수를 세 지수의 합과 차로 계산한다(p.7). 지수가 곱에서 더해진다는 이 항목의 (1)을 출처는 증명 없이 쓴다."
  - ref: villarino-mertens-proof
    loc: 3.5절 Proof the the Grossehilfsatz 1, Theorem 11 의 증명 (p.14)
    checked: original
    note: "출처는 르장드르의 정리에서 ln([x]!) = Σ_{p⩽x}([x/p] + [x/p²] + ⋯) ln p 를 이끈다(p.14). 이 식은 자연수 n 의 로그가 소인수의 로그에 지수를 곱해 더한 것이라는 이 항목의 (4)를 n = [x]! 에 쓴 것이고, 출처는 이 단계를 따로 적지 않는다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수와 양의 약수는 [[prime-number|소수]]의 것이고, 나누어떨어짐 $a \mid b$는 [[divisibility|나누어떨어짐]]의 것이며, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $p^k$($p^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 것이다. **$n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이다. 곧 소수 $p$와 자연수 $n$에 대하여 $n = p^r \cdot m$, $p \nmid m$인 $0$ 이상인 정수 $r$과 자연수 $m$의 쌍이 정확히 하나 있고, 이 $r$이 $n$에서 $p$의 지수이다. 이 항목도 기호를 두지 않는다. $\operatorname{Pr}(x)$와 소수 위의 합 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. (K7)에 의해 정수는 실수이다.

다음이 성립한다. 아래에서 $p$는 소수이다.

1. (곱) 자연수 $a$, $b$에 대하여, $ab$에서 $p$의 지수는 $a$에서 $p$의 지수와 $b$에서 $p$의 지수의 합이다.
2. (거듭제곱과 작은 수)
   - (i) $0$ 이상인 정수 $k$에 대하여 $p^k$에서 $p$의 지수는 $k$이다. $q$가 $p$와 다른 소수이면 $q^k$에서 $p$의 지수는 $0$이다. 특히 $1$에서 $p$의 지수는 $0$이다.
   - (ii) 자연수 $n$에서 $p$의 지수가 $r$이면 $p^r \le n$이다.
   - (iii) 자연수 $n$이 $n < p$이면 $n$에서 $p$의 지수는 $0$이다.
3. (나눔) 자연수 $a$, $b$가 $a \mid b$이면 $a$에서 $p$의 지수는 $b$에서 $p$의 지수 이하이다.
4. (로그) $n$이 자연수이고, 소수 $p$마다 $e_p$를 $n$에서 $p$의 지수라 하자.
   - (i) 다음이 성립한다. $n = 1$이면 양변이 모두 $0$이다.
     $$
     \ln n = \sum_{p \le n} e_p \ln p
     $$
   - (ii) $x$가 실수이고 $e_p \ge 1$인 모든 소수 $p$가 $p \le x$를 만족하면 $\ln n = \sum_{p \le x} e_p \ln p$이다. 특히 $x \ge n$인 모든 실수 $x$에서 그렇다.
:::

:::english
Primes and positive divisors are as in the entry on prime numbers, divisibility $a \mid b$ is as in the entry on divisibility, and the integer power $p^k$ for an integer $k \ge 0$ (with $p^0 = 1$) is as in the entry on prime power divisors. The **exponent of $p$ in $n$** is as in the first paragraph of the entry on the sum of two squares theorem: for a prime $p$ and a natural number $n$ there is exactly one pair of an integer $r \ge 0$ and a natural number $m$ with $n = p^r \cdot m$ and $p \nmid m$, and this $r$ is the exponent of $p$ in $n$. This entry introduces no symbol for it either. $\operatorname{Pr}(x)$ and the sum over primes $\sum_{p \le x}$ are as in the entry on the set and number of primes up to $x$, and $\ln$ is as in the entry on the natural logarithm. By (K7) integers are real numbers.

The following hold. Below, $p$ is a prime.

1. (Products) For natural numbers $a$ and $b$, the exponent of $p$ in $ab$ is the sum of the exponent of $p$ in $a$ and the exponent of $p$ in $b$.
2. (Powers and small numbers)
   - (i) For an integer $k \ge 0$, the exponent of $p$ in $p^k$ is $k$. If $q$ is a prime different from $p$, the exponent of $p$ in $q^k$ is $0$. In particular, the exponent of $p$ in $1$ is $0$.
   - (ii) If the exponent of $p$ in a natural number $n$ is $r$, then $p^r \le n$.
   - (iii) If a natural number $n$ satisfies $n < p$, then the exponent of $p$ in $n$ is $0$.
3. (Divisibility) If natural numbers $a$ and $b$ satisfy $a \mid b$, then the exponent of $p$ in $a$ is at most the exponent of $p$ in $b$.
4. (Logarithms) Let $n$ be a natural number, and for each prime $p$ let $e_p$ be the exponent of $p$ in $n$.
   - (i) The following holds. If $n = 1$, both sides are $0$.
     $$
     \ln n = \sum_{p \le n} e_p \ln p
     $$
   - (ii) If $x$ is a real number and every prime $p$ with $e_p \ge 1$ satisfies $p \le x$, then $\ln n = \sum_{p \le x} e_p \ln p$. In particular this holds for every real number $x \ge n$.
:::

## 직관

$12 = 2^2 \cdot 3$과 $18 = 2 \cdot 3^2$을 곱하면 $216 = 2^3 \cdot 3^3$입니다. 소인수분해를 나란히 놓고 곱하면 같은 소수의 거듭제곱끼리 모이므로, 각 소수의 지수는 더해집니다. 이것이 (1)입니다. 로그는 곱을 합으로 바꾸므로, $n$을 소수의 거듭제곱의 곱으로 쓴 것에 로그를 취하면 "소수마다 (지수) $\times$ ($\ln p$)"를 더한 것이 됩니다. 이것이 (4)입니다. 합을 $n$ 이하인 소수 위에서 하는 까닭은 $n$을 나누는 소수가 모두 $n$ 이하이기 때문이고, 나머지 소수에서는 지수가 $0$이라 합에 더해지는 것이 없습니다.

## 증명

:::idea
$a = p^r a'$, $b = p^s b'$($p \nmid a'$, $p \nmid b'$)이면 $ab = p^{r+s} a'b'$이고, 유클리드 보조정리에 의해 $p \nmid a'b'$이므로 지수의 유일성에서 (1)이 나온다. (4)는 $n$을 소수 $q$와 더 작은 수 $m$의 곱 $n = qm$으로 쪼개는 강한 귀납법이다.
:::

:::hint
(4)에서 $\ln q$를 $\sum_{p \le n}$ 꼴로 쓸 때, (2)의 (i)에 의해 $q$에서 $p$의 지수는 $p = q$일 때만 $1$이고 나머지에서는 $0$입니다.
:::

:::proof
정수의 곱의 교환·결합법칙과 정수끼리의 곱이 정수라는 것은 [[well-ordering-principle|정렬 원리]]의 진술과 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.

**(1)** [[prime-power-divisors|소수의 거듭제곱인 약수]]의 (5)에 의해 $a = p^r a'$, $p \nmid a'$이고 $b = p^s b'$, $p \nmid b'$인 $0$ 이상인 정수 $r$, $s$와 자연수 $a'$, $b'$이 있다. 그 항목의 (1)의 (ii)에 의해
$$
ab = p^r p^s \, a'b' = p^{r+s} \cdot a'b'
$$
이고 $a'b'$은 자연수이다. $p \mid a'b'$이라면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid a'$이거나 $p \mid b'$이어서 가정과 어긋나므로 $p \nmid a'b'$이다. 그 항목의 (5)의 유일성에 의해 $ab$에서 $p$의 지수는 $r + s$이다.

**(2)** (i) $p^k = p^k \cdot 1$이다. $p \mid 1$이라면 $p$는 $1$의 양의 약수이므로 [[prime-number|소수]]의 진술의 "양의 약수 $d$는 $1 \le d \le n$"에 의해 $1 \le p \le 1$, 곧 $p = 1$인데, $1$은 소수가 아니므로 어긋난다. 따라서 $p \nmid 1$이고, 지수의 유일성에 의해 $p^k$에서 $p$의 지수는 $k$이다. $k = 0$이면 $p^0 = 1$이므로 $1$에서 $p$의 지수는 $0$이다.

$q$가 $p$와 다른 소수이면 $q$의 양의 약수는 $1$과 $q$뿐이고 $p \ne 1$, $p \ne q$이므로 $p \nmid q$이다. 그래서 $q = p^0 \cdot q$이고 $q$에서 $p$의 지수는 $0$이다. $k$에 대한 귀납법으로 $q^k$에서 $p$의 지수가 $0$임을 보인다. $k = 0$이면 $q^0 = 1$이고 위에서 보았다. $q^k$에서 성립하면, 소수의 거듭제곱인 약수의 (1)의 (i)에 의해 $q^{k+1} = q^k \cdot q$이므로 (1)에 의해 $q^{k+1}$에서 $p$의 지수는 $0 + 0 = 0$이다.

(ii) $n = p^r m$, $p \nmid m$이라 하자. $m$은 자연수이므로 $1 \le m$이고, 소수의 거듭제곱인 약수의 (2)에 의해 $0 < 1 \le p^r$이므로 (Z3)에 의해 $p^r = 1 \cdot p^r \le m p^r = n$이다.

(iii) $n$에서 $p$의 지수 $r$이 $1$ 이상이라면 소수의 거듭제곱인 약수의 (2)와 (ii)에 의해 $p \le p^r \le n$이어서 $n < p$와 어긋난다. 따라서 $r = 0$이다.

**(3)** $b = ac$인 정수 $c$가 있다. $a$, $b$가 양수이므로 $c \le 0$이면 (Z2)에 의해 $b = ac \le 0$이 되어 어긋나고, 따라서 $c$는 자연수이다. (1)에 의해 $b$에서 $p$의 지수는 $a$에서 $p$의 지수와 $c$에서 $p$의 지수의 합이고, 뒤의 것은 $0$ 이상이므로 앞의 것 이상이다.

**(4)** 먼저 (i)이 성립하는 $n$에 대하여 (ii)를 보인다. $E$를 $e_p \ge 1$인 소수 $p$ 전체의 집합이라 하자. $p \in E$이면 소수의 거듭제곱인 약수의 (5)에 의해 $p \mid n$이고, $p$는 $n$의 양의 약수이므로 $p \le n$이다. 그래서 $E \subseteq \operatorname{Pr}(n)$이고, 가정에 의해 $E \subseteq \operatorname{Pr}(x)$이다. $\operatorname{Pr}(n) - E$와 $\operatorname{Pr}(x) - E$의 원소 $p$에서는 $e_p = 0$이므로 항 $e_p \ln p$가 $0$이다. [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)의 등호 경우를 두 번 쓰면
$$
\begin{aligned}
\sum_{p \le n} e_p \ln p &= \sum_{p \in E} e_p \ln p \\
&= \sum_{p \le x} e_p \ln p
\end{aligned}
$$
이고, (i)에 의해 이것은 $\ln n$이다. $x \ge n$이면 $p \in E$에서 $p \le n \le x$이므로 가정이 성립한다.

(i)을 $n$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $n = 1$이면 [[natural-logarithm|자연로그]]의 (1)에 의해 $\ln 1 = 0$이고, [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (i)에 의해 $\sum_{p \le 1} e_p \ln p = 0$이다.

$n \ge 2$이고 $n$보다 작은 모든 자연수에서 (i)이 성립한다고 하자. [[squarefree-number|제곱 인수가 없는 수]]의 (1)의 (iii)에 의해 $n$을 나누는 소수 $q$가 있고, $n = qm$인 자연수 $m$이 있다(위 (3)의 증명과 같은 까닭으로 $m$은 자연수이다). $2 \le q$이고 $0 < m$이므로 (Z3)에 의해 $2m \le qm = n$이고, (Z7)에 의해 $m = 0 + m < m + m = 2m$이므로 $m < n$이다. 소수가 $2$ 이상이라는 것은 $q \ne 1$인 자연수 $q$에 (Z1)을 쓴 것이다. 소수 $p$마다 $c_p$를 $q$에서 $p$의 지수, $d_p$를 $m$에서 $p$의 지수라 하자. (1)에 의해 $e_p = c_p + d_p$이다.

귀납 가정에 의해 $m$에서 (i)이 성립하고, $m \le n$이므로 위에서 보인 (ii)에 의해 $\ln m = \sum_{p \le n} d_p \ln p$이다.

(2)의 (i)을 $k = 1$에 쓰면 $c_q = 1$이고 $p \ne q$이면 $c_p = 0$이다. $q \mid n$이므로 $q \le n$이고 $q \in \operatorname{Pr}(n)$이다. 유한집합 위의 합의 (5)의 (ii)를 $E = \{q\}$에 쓰고, $\operatorname{Pr}(n) - \{q\}$ 위의 항이 모두 $0$이므로 그 항목의 (4)의 (iv)에 의해 그 위의 합이 $0$이며, 그 항목의 (1)의 (iii)에 의해
$$
\sum_{p \le n} c_p \ln p = c_q \ln q = \ln q
$$
이다. (K7)에 의해 정수의 곱 $qm$은 실수의 곱이므로 [[laws-of-logarithm|로그의 법칙]]의 (1)과 유한집합 위의 합의 (4)의 (i)에 의해
$$
\begin{aligned}
\ln n &= \ln q + \ln m \\
&= \sum_{p \le n} (c_p + d_p) \ln p \\
&= \sum_{p \le n} e_p \ln p
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[360 의 소인수의 지수]
$360 = 2^3 \cdot 45$이고 $45$는 홀수이므로 $360$에서 $2$의 지수는 $3$입니다. 같은 방법으로 $360 = 3^2 \cdot 40$, $3 \nmid 40$이므로 $3$의 지수는 $2$이고, $360 = 5 \cdot 72$, $5 \nmid 72$이므로 $5$의 지수는 $1$입니다. $7$부터 $360$까지의 다른 소수는 $360$을 나누지 않으므로 지수가 $0$입니다. (4)의 (i)에 의해
$$
\ln 360 = 3 \ln 2 + 2 \ln 3 + \ln 5
$$
입니다. 실제로 $2^3 \cdot 3^2 \cdot 5 = 360$이고, 로그의 법칙으로도 같은 식이 나옵니다.
:::

:::example[12 와 18 의 곱]
$12 = 2^2 \cdot 3$에서 $2$의 지수는 $2$, $3$의 지수는 $1$이고, $18 = 2 \cdot 9$에서 $2$의 지수는 $1$, $3$의 지수는 $2$입니다. (1)에 의해 $12 \cdot 18 = 216$에서 $2$의 지수는 $3$, $3$의 지수는 $3$이고, 실제로 $216 = 2^3 \cdot 27 = 3^3 \cdot 8$입니다. (3)에 맞게 $12 \mid 216$이고 두 소수에서 모두 지수가 늘었습니다.
:::

:::counterexample[두 수의 합에서 2 의 지수]
지수는 곱에서는 더해지지만 합에서는 두 수의 지수만으로 정해지지 않습니다. $2$, $6$, $10$에서 $2$의 지수는 모두 $1$인데, $2 + 2 = 4 = 2^2$에서는 $2$, $2 + 6 = 8 = 2^3$에서는 $3$, $2 + 10 = 12 = 2^2 \cdot 3$에서는 $2$입니다.
:::

## 확인 질문

:::check[$96$에서 $2$의 지수와 $3$의 지수는?]
$96 = 2^5 \cdot 3$이고 $3$은 홀수이므로 $2$의 지수는 $5$입니다. $96 = 3 \cdot 32$이고 $3 \nmid 32$이므로 $3$의 지수는 $1$입니다. (2)의 (ii)의 부등식은 $2^5 = 32 \le 96$, $3^1 = 3 \le 96$입니다.
:::

:::check[(2)의 (ii)의 부등식 $p^r \le n$이 등호인 것은 언제인가?]
$n = p^r m$, $p \nmid m$에서 $p^r = n$인 것은 정확히 $m = 1$일 때, 곧 $n$이 $p$의 거듭제곱 $p^r$일 때입니다($r = 0$이면 $n = 1$). 예를 들어 $n = 8$, $p = 2$이면 $r = 3$이고 $2^3 = 8$입니다.
:::
