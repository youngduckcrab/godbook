---
title: 제곱의 합동에서 얻는 인수
title_en: Factors from a Congruence of Squares
aliases: [제곱의 합동, 합동인 두 제곱수, 두 제곱의 합동으로 인수분해, congruence of squares, difference of squares modulo n]
kind: theorem
field: number-theory
msc: ["11Y05", "11A07"]
level: undergrad
summary: x² ≡ y² (mod n) 이고 x 가 y 와도 −y 와도 합동이 아니면 x − y 와 n 의 최대공약수는 1 도 n 도 아닌 n 의 약수이다. n 이 홀수이고 y 가 n 과 서로소이면 x² ≡ y² 의 해 2^s 개 가운데 정확히 2^s − 2 개가 이 조건을 만족하고, 서로 다른 소인수가 둘 이상이면 해를 고르게 고를 때 그 확률은 1/2 이상이다.
proof: full
requires: [prime-number, divisibility, greatest-common-divisor, coprime-divides-product, congruence-modulo-n, congruence-is-an-equivalence-relation, congruence-arithmetic, residues-modulo-n, coprime-to-modulus, even-and-odd, prime-power-divisors, distinct-prime-factors-bound, square-roots-modulo-n, finite-set, number-of-elements-is-unique, disjoint-union-count, uniform-distribution]
sources:
  - ref: tordable-mapreduce-for-integer-factorization
    loc: "3 Quadratic Sieve, p.2"
    checked: original
    note: "출처는 N | a^2 − b^2 이면 N | (a + b)(a − b) 이고, a + b, a − b 와 N 의 최대공약수 둘의 집합이 {1, N} 이 아니면 N 이 인수분해된다고 적는다. 이 항목은 (1)에서 그 조건을 x ≢ ±y 로 적고, (3)에 해 전체 위의 균등 확률공간에서 그 조건이 성립할 확률을 적는다."
  - ref: stein-elementary-number-theory
    loc: "3.4.3절 Factoring n Given d, Algorithm 3.4.5 다음의 설명, pp.64–65"
    checked: original
    note: "출처는 n = pq 에서 a^{m/2} 가 법 p 와 법 q 에서 ±1 이고 법 n 에서 1 이 아니면 세 가지 부호의 경우가 있고, 그 가운데 두 경우에 gcd(a^{m/2} − 1, n) 이 p 나 q 가 된다고 적는다. (1)의 y = 1 인 경우이다."
  - ref: elia-continued-fractions-and-factoring
    loc: "3 Factorization, 둘째·셋째·넷째 항목, p.5"
    checked: original
    note: "둘째 항목은 N = pq 를 법으로 이차잉여의 제곱근이 서로 다른 네 개라고 하고, −1 의 두 제곱근 s_1, s_2 에서 s_2 가 −s_1 과 다르면 s_1 − s_2 가 N 의 인수를 품는다고 적는다. (2)의 s = 2 인 경우와 같은 셈이다. 셋째 항목은 A_m^2 − N B_m^2 = d^2 에서 (A_m − d) 나 (A_m + d) 가 N 의 인수를 품을 수 있다고 하고, 제곱수의 약 절반이 N 을 인수분해한다고 적는다. 넷째 항목은 A_m^2 ≡ A_n^2 (mod N) 에서 gcd{A_m − A_n, N} 과 gcd{A_m + A_n, N} 을 구한다. 셋째와 넷째 항목은 (1)을 쓰는 곳이다."
  - ref: oi-wiki-primality-and-factoring
    loc: "Pollard Rho 算法, 引入, pollard-rho.md:44"
    checked: original
    note: "출처는 x_i ≡ x_j (mod p) 이면 p 가 gcd(|x_i − x_j|, N) 을 나눈다는 데서 인수를 얻는다. 제곱의 합동이 아니라 법 p 의 합동에서 출발하는 다른 길이다."
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "3.9절 Quadratic Residues, Lemma 3.26, p.113; Proposition 3.14 의 증명, p.114"
    checked: original
    note: "Lemma 3.26 은 서로 다른 두 소수의 곱 n = pq 를 법으로 이차잉여의 제곱근이 네 개라는 것이고, 증명은 법 p 와 법 q 의 제곱근을 중국인의 나머지 정리로 모은다. n 이 홀수이면 (2)의 s = 2 인 경우이다. Proposition 3.14 의 증명은 법 8 에서 1 의 제곱근 네 개 1, 3, 5, 7 을 적는다. 확인 질문 '(2)에서 $n$이 홀수라는 가정은 어디에 쓰입니까?'가 드는 수와 같다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합동은 [[congruence-modulo-n|합동]], $\gcd$는 [[greatest-common-divisor|최대공약수]], 합성수는 [[prime-number|소수]]의 것이다. 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이고, 서로 다른 소인수의 개수는 [[distinct-prime-factors-bound|서로 다른 소인수의 개수]]의 (1)의 것이다. 해의 집합 $X_n(k, c)$는 [[square-roots-modulo-n|법 n의 제곱근의 개수]]의 것이고, 균등 확률공간은 [[uniform-distribution|균등 분포]]의 것이다.

1. (제곱의 합동) $n$이 자연수이고 $x$, $y$가 정수이며
   $$
   \begin{gathered}
   x^2 \equiv y^2 \pmod n, \\
   x \not\equiv y, \quad x \not\equiv -y \pmod n
   \end{gathered}
   $$
   이면
   $$
   \begin{gathered}
   1 < \gcd(x - y, n) < n, \\
   1 < \gcd(x + y, n) < n
   \end{gathered}
   $$
   이다. 따라서 이때 $n$은 합성수이다.
2. (쓸 수 있는 해의 개수) $n \ge 3$이 홀수이고 서로 다른 소인수의 개수가 $s$이며, $y$가 $\gcd(y, n) = 1$인 정수라 하자. $X = X_n(2, y^2)$은 원소를 $2^s$개 갖는다. $X$의 원소 가운데 $y$나 $-y$와 법 $n$으로 합동인 것은 정확히 $2$개이고, 나머지 $2^s - 2$개는 모두 $y$와 함께 (1)의 가정을 만족한다.
3. (해를 고르게 고를 때) (2)의 상황에서 $X$ 위의 균등 확률공간을 생각하자. $x \not\equiv y$, $x \not\equiv -y \pmod n$인 $x \in X$ 전체의 사건의 확률은
   $$
   \frac{2^s - 2}{2^s}
   $$
   이다. $s \ge 2$이면 이 확률은 $\dfrac{1}{2}$ 이상이고, $s = 1$이면 $0$이다.
:::

:::english
Congruences are those of the entry on congruence, $\gcd$ is that of the entry on the greatest common divisor, and composite numbers are those of the entry on prime numbers. Integer powers are those of the entry on prime powers and their divisors, and the number of distinct prime factors is that of (1) of the entry on the number of distinct prime factors. The solution set $X_n(k, c)$ is that of the entry on the number of square roots modulo $n$, and uniform probability spaces are those of the entry on the uniform distribution.

1. (Congruence of squares) If $n$ is a natural number and $x$, $y$ are integers with
   $$
   \begin{gathered}
   x^2 \equiv y^2 \pmod n, \\
   x \not\equiv y, \quad x \not\equiv -y \pmod n,
   \end{gathered}
   $$
   then
   $$
   \begin{gathered}
   1 < \gcd(x - y, n) < n, \\
   1 < \gcd(x + y, n) < n.
   \end{gathered}
   $$
   Hence in this case $n$ is composite.
2. (Number of usable solutions) Let $n \ge 3$ be odd with $s$ distinct prime factors, and let $y$ be an integer with $\gcd(y, n) = 1$. Then $X = X_n(2, y^2)$ has $2^s$ elements. Exactly $2$ elements of $X$ are congruent to $y$ or $-y$ modulo $n$, and each of the remaining $2^s - 2$ elements satisfies the hypothesis of (1) together with $y$.
3. (Choosing a solution uniformly) In the situation of (2), consider the uniform probability space on $X$. The event consisting of all $x \in X$ with $x \not\equiv y$ and $x \not\equiv -y \pmod n$ has probability
   $$
   \frac{2^s - 2}{2^s}.
   $$
   If $s \ge 2$, this probability is at least $\dfrac{1}{2}$; if $s = 1$, it is $0$.
:::

## 직관

$n$이 $x^2 - y^2 = (x - y)(x + y)$를 나누면 $n$의 소인수는 저마다 $x - y$나 $x + y$로 갑니다. 모든 소인수가 한쪽으로만 가면 $x \equiv y$이거나 $x \equiv -y$가 되어 아무것도 얻지 못하고, 둘로 나뉘면 $x - y$와 $n$의 최대공약수가 그 한쪽을 잡아냅니다. (1)은 이 이야기를 정리한 것이고, [[square-roots-modulo-n|법 n의 제곱근의 개수]]의 (6)은 그 가운데 $y = 1$인 경우입니다.

소인수가 $s$개이면 $x^2 \equiv y^2$의 해는 소인수마다 부호를 고르는 방법의 수인 $2^s$개이고, 부호를 모두 같게 고른 두 가지만 쓸모가 없습니다. 그래서 서로 다른 소인수가 둘 이상이면 해의 절반 이상이 인수를 줍니다. 제곱의 합동을 만드는 인수분해 방법들은 모두 이 셈에 기댑니다. 다만 실제 방법이 만드는 $x$는 해 가운데 고르게 골라진 것이 아니므로, (3)은 해 전체를 셈한 것으로만 읽어야 합니다.

[[fermat-factorization-method|페르마의 인수분해 방법]]이 찾는 $t^2 - s^2 = n$은 법 $n$으로 $t^2 \equiv s^2$인 특별한 경우입니다. 그 방법은 합동이 아니라 등식을 찾기 때문에 $t$를 $t_0$부터 하나씩 늘려야 합니다.

## 증명

:::idea
$n \mid (x - y)(x + y)$에서 $\gcd(x - y, n) = 1$이면 $n \mid x + y$이다. (2)는 법 $n$의 제곱근의 개수의 (4)가 준 개수에서, $y$와 $-y$의 나머지 두 개를 뺀 것이다.
:::

:::hint
(1)에서 $\gcd(x - y, n) = n$이면 무엇이 $n$으로 나누어지는가?
:::

:::hint
(2)에서 $y \equiv -y \pmod n$이면 $n \mid 2y$이다. $n$이 홀수이고 $y$와 서로소이면 이것이 가능한가?
:::

:::proof
**(1)** $x \not\equiv y$이므로 $x - y \ne 0$이고, $g = \gcd(x - y, n)$이 정해진다. $g$는 $n$의 양의 약수이므로 $1 \le g \le n$이다. $g = n$이면 $n \mid x - y$가 되어 $x \not\equiv y$에 어긋난다. $g = 1$이라 하자. $n \mid x^2 - y^2 = (x - y)(x + y)$이므로 [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]에 의해 $n \mid x + y$이고, 이것은 $x \not\equiv -y$에 어긋난다. 따라서 $1 < g < n$이다. $x$ 대신 $-x$를 쓰면 $(-x)^2 = x^2 \equiv y^2$이고 $-x \not\equiv y$, $-x \not\equiv -y$이다([[congruence-arithmetic|합동의 계산]]으로 양변에 $-1$을 곱하면 앞의 두 조건과 같다). 따라서 $1 < \gcd(-x - y, n) < n$이고, [[greatest-common-divisor|최대공약수]]의 (iii)에 의해 $\gcd(-x - y, n) = \gcd(x + y, n)$이다. $g$는 $1$도 $n$도 아닌 $n$의 양의 약수이므로 $n$은 합성수이다.

**(2)** [[coprime-to-modulus|법과 서로소인 수의 성질]]의 2에 의해 $\gcd(y^2, n) = 1$이고, 법 $n$의 제곱근의 개수의 (4)의 마지막 문장에 의해 $|X| = 2^s$이다. $y$와 $-y$를 $n$으로 나눈 나머지를 $y_0$, $y_1$이라 하자([[residues-modulo-n|법 n에 대한 나머지]]의 1). $y_0^2 \equiv y^2$이고 $y_1^2 \equiv (-y)^2 = y^2$이므로 $y_0, y_1 \in X$이다. $y_0 = y_1$이라 하면 $y \equiv -y$이고 $n \mid 2y$이다. $n$이 홀수이므로 $2 \nmid n$이고([[even-and-odd|짝수와 홀수]]), 소수 $2$와 $n$의 공약수는 $1$뿐이므로 $\gcd(n, 2) = 1$이다. 곱의 한 인수와 서로소인 약수의 성질에 의해 $n \mid y$이고, $\gcd(y, n) = n \ge 3$이 되어 가정에 어긋난다. 따라서 $y_0 \ne y_1$이다.

$x \in X$가 $x \equiv y$이면 $x$와 $y_0$은 둘 다 $0$ 이상 $n - 1$ 이하이고 법 $n$으로 합동이므로 법과 서로소인 수의 성질의 5에 의해 $x = y_0$이다. 마찬가지로 $x \equiv -y$이면 $x = y_1$이다. 따라서 $X$의 원소 가운데 $y$나 $-y$와 합동인 것 전체의 집합은 $\{y_0, y_1\}$이고 원소가 $2$개이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2에 의해 나머지는 $2^s - 2$개이고, 그 원소 $x$는 $x^2 \equiv y^2$, $x \not\equiv y$, $x \not\equiv -y$를 만족한다.

**(3)** 균등 분포의 (2)에 의해 그 사건의 확률은 $(2^s - 2)/2^s$이다. $s \ge 2$이면 $2^s \ge 4$이므로 $2(2^s - 2) = 2^s + (2^s - 4) \ge 2^s$이고, 확률은 $\dfrac{1}{2}$ 이상이다. $s = 1$이면 $2^s - 2 = 0$이다.
:::

## 예시와 반례

:::example[법 $77$에서 $x^2 \equiv 4$]
$77 = 7 \cdot 11$이므로 $s = 2$이고 해는 $2, 9, 68, 75$로 네 개입니다. $9^2 = 81 = 77 + 4$입니다. $2$와 $75$는 $y = 2$와 $-y$의 나머지이고, 나머지 $9$와 $68$이 (1)의 가정을 만족합니다. $x = 9$에서 $\gcd(7, 77) = 7$, $\gcd(11, 77) = 11$을 얻습니다. $9$는 법 $7$에서 $2$, 법 $11$에서 $-2$와 합동이어서 두 소인수가 다른 쪽으로 갑니다.
:::

:::example[페르마의 방법이 찾은 등식]
$90^2 - 7^2 = 8051$이므로 $90^2 \equiv 7^2 \pmod{8051}$이고, $90$은 $7$과도 $-7$과도 법 $8051$로 합동이 아닙니다. (1)에 의해 $\gcd(83, 8051) = 83$과 $\gcd(97, 8051) = 97$이 약수입니다.
:::

:::counterexample[$x \equiv -y$인 경우]
법 $77$에서 $x = 75$, $y = 2$이면 $75^2 \equiv 4$이지만 $75 \equiv -2$입니다. $\gcd(73, 77) = 1$이고 $\gcd(77, 77) = 77$이어서 약수가 나오지 않습니다. (1)의 두 부정 조건을 빼면 결론이 거짓일 수 있습니다.
:::

:::counterexample[소인수가 하나뿐인 $n = 9$]
$x^2 \equiv 1 \pmod 9$의 해는 $1$과 $8$뿐이고 둘 다 $\pm 1$과 합동입니다. $s = 1$이면 (3)의 확률은 $0$이고, 제곱의 합동으로는 소수의 거듭제곱을 인수분해할 수 없습니다.
:::

## 확인 질문

:::check[법 $105$에서 $x^2 \equiv 1$의 해를 고르게 고르면 (1)의 가정을 만족할 확률은 얼마입니까?]
$105 = 3 \cdot 5 \cdot 7$이므로 $s = 3$이고, 확률은 $(8 - 2)/8 = 3/4$입니다.
:::

:::check[(2)에서 $n$이 홀수라는 가정은 어디에 쓰입니까?]
$y$와 $-y$의 나머지가 서로 다르다는 데와, 법 $n$의 제곱근의 개수의 (4)를 쓰는 데 쓰입니다. $n = 8$이면 서로 다른 소인수가 하나인데도 $x^2 \equiv 1$의 해는 $1, 3, 5, 7$로 네 개여서 개수 $2^s$가 맞지 않습니다.
:::
