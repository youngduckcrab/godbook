---
title: 서로 다른 소인수의 개수
title_en: Number of Distinct Prime Factors
aliases: [소인수의 개수의 어림, 서로 다른 소수의 거듭제곱의 곱, number of distinct prime factors, distinct prime divisors]
kind: theorem
field: number-theory
msc: ["11A51", "11N05"]
level: undergrad
summary: 자연수 N 을 나누는 서로 다른 소수들의 곱은 N 을 나눈다. 그래서 N 의 서로 다른 소인수가 s 개이면 2 의 s 제곱은 N 이하이고, s 는 ln N/ln 2 이하이다. 또 N 은 서로 다른 소인수의 거듭제곱의 곱이며, 그 거듭제곱들은 둘씩 서로소이다.
requires: [prime-number, divisibility, divisibility-is-transitive, greatest-common-divisor, finite-product, coprime-to-modulus, coprime-divisors-product-divides, prime-power-divisors, squarefree-number, sum-of-two-squares-theorem, finite-set, number-of-elements-is-unique, subset-of-finite-set, power-of-a-real-number, natural-logarithm, laws-of-logarithm, mathematical-induction, fundamental-theorem-of-arithmetic]
proof: full
sources:
  - ref: schoof-four-primality-testing-algorithms
    loc: "2절, 'Running time analysis' 의 둘째 문단, pp.8–9"
    checked: original
    note: "출처는 r 보다 작은 모든 소수 l 이 수 n∏(n^i − 1) 을 나눈다는 것에서 그 소수들의 log l 의 합이 이 수의 log 이하라는 부등식을 얻는다. 이것은 (2)의 p_1⋯p_t ≤ N 에 로그를 취한 것과 같은 추론이다. 출처는 까닭을 따로 적지 않는다. (3)은 소수마다 2 ≤ p 만 써서 개수로 바꾼 것이다."
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "2.1절 Euler's totient function, Definition 2.1, p.51; 4.7.7절 Proving the Rabin bound, Proposition 4.11, p.166"
    checked: original
    note: "출처는 (4)의 꼴 n = p_1^{a_1}⋯p_k^{a_k}(p_i 는 서로 다른 소수, a_i ≥ 1)을 써서 오일러 피 함수를 정의하고, 합동식의 해의 개수를 셀 때도 이 꼴에서 시작한다."
  - ref: planetmath-dynamical-systems
    loc: "number of distinct prime factors function, 11A25-NumberOfDistinctPrimeFactorsFunction.tex:43–45"
    checked: original
    note: "출처는 n = ∏p_i^{a_i}(p_i 는 서로 다른 소수, a_i 는 자연수)로 적을 때 소수의 개수 k 를 ω(n) 이라 한다. (1)의 s 가 이 수이고, 적은 꼴이 (4)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N$이 자연수라 하자. $N$의 **소인수**는 [[squarefree-number|제곱 인수가 없는 수]]의 것, 곧 $N$을 나누는 [[prime-number|소수]]이다. 정수의 열의 곱은 [[finite-product|유한 곱]]의 것이고, $0$ 이상인 정수 $k$에 대한 정수의 거듭제곱 $a^k$($a^0 = 1$)는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $N$에서 $p$의 지수는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이고, $\ln$은 [[natural-logarithm|자연로그]]이다. 원소의 개수는 [[number-of-elements-is-unique|원소의 개수의 유일성]]의 뜻이다.

1. (유한집합) $N$의 소인수 전체의 집합은 유한집합이다. 그 원소의 개수 $s$를 **$N$의 서로 다른 소인수의 개수**라 한다. $s = 0$인 것은 정확히 $N = 1$일 때이다.
2. (서로 다른 소인수의 곱) $t$가 자연수이고 $p_1, \dots, p_t$가 $N$의 서로 다른 소인수이면(전부가 아니어도 된다) $p_1 p_2 \cdots p_t \mid N$이고
   $$
   2^t \le p_1 p_2 \cdots p_t \le N
   $$
   이다.
3. (개수의 어림) $2^s \le N$이고 $s \le \dfrac{\ln N}{\ln 2}$이다. 또 $P$가 $N$의 소인수로만 이루어진 집합이면 $P$는 유한집합이고 $2^{|P|} \le N$, $|P| \le \dfrac{\ln N}{\ln 2}$이다.
4. (소수의 거듭제곱의 곱) $N \ge 2$이고 $p_1, \dots, p_s$가 $N$의 소인수 전체를 겹치지 않게 늘어놓은 것이며 $e_i$가 $N$에서 $p_i$의 지수라 하자. 그러면 모든 $i$에서 $e_i \ge 1$이고
   $$
   N = p_1^{e_1} p_2^{e_2} \cdots p_s^{e_s}
   $$
   이며, $i \ne j$이면 $\gcd(p_i^{e_i}, p_j^{e_j}) = 1$이다.
:::

:::english
Let $N$ be a natural number. A **prime factor** of $N$ is as in the entry on squarefree numbers, that is, a prime dividing $N$. Products of sequences of integers are those of the entry on finite products, and for an integer $k \ge 0$ the integer power $a^k$ ($a^0 = 1$) is that of the entry on prime powers and their divisors. The exponent of $p$ in $N$ is that of the first paragraph of the entry on sums of two squares, and $\ln$ is the natural logarithm. The number of elements is as in the entry on its uniqueness.

1. (A finite set) The set of all prime factors of $N$ is finite. Its number of elements $s$ is called the **number of distinct prime factors of $N$**. We have $s = 0$ exactly when $N = 1$.
2. (Product of distinct prime factors) If $t$ is a natural number and $p_1, \dots, p_t$ are distinct prime factors of $N$ (not necessarily all of them), then $p_1 p_2 \cdots p_t \mid N$ and
   $$
   2^t \le p_1 p_2 \cdots p_t \le N.
   $$
3. (Bound for the number) We have $2^s \le N$ and $s \le \dfrac{\ln N}{\ln 2}$. Moreover, if $P$ is a set consisting only of prime factors of $N$, then $P$ is finite, $2^{|P|} \le N$ and $|P| \le \dfrac{\ln N}{\ln 2}$.
4. (Product of prime powers) Let $N \ge 2$, let $p_1, \dots, p_s$ be a list of all prime factors of $N$ without repetition, and let $e_i$ be the exponent of $p_i$ in $N$. Then $e_i \ge 1$ for all $i$,
   $$
   N = p_1^{e_1} p_2^{e_2} \cdots p_s^{e_s},
   $$
   and $\gcd(p_i^{e_i}, p_j^{e_j}) = 1$ whenever $i \ne j$.
:::

## 직관

$N$을 나누는 소수를 하나 더 찾을 때마다 $N$의 아래 어림은 두 배 이상이 됩니다. 서로 다른 소수는 서로소여서, 저마다 $N$을 나누면 곱도 $N$을 나누기 때문입니다. 그래서 소인수가 $s$개이면 $N$은 $2$를 $s$번 곱한 것 이상입니다. $2$가 아닌 소수는 $3$ 이상이므로 소인수가 둘 이상이면 이 어림에는 여유가 있습니다. 대신 $N$의 소인수를 하나도 몰라도 쓸 수 있습니다.

이 어림은 거꾸로도 씁니다. 많은 소수가 한 수 $N$을 모두 나눈다고 가정했을 때, 그 개수가 $\ln N / \ln 2$보다 크면 모순입니다. 그러면 그 소수 가운데 적어도 하나는 $N$을 나누지 않습니다.

(4)는 [[fundamental-theorem-of-arithmetic|산술의 기본 정리]]의 소인수분해에서 같은 소수를 모아 적은 꼴입니다. 법 $N$의 문제를 서로소인 법 $p_i^{e_i}$의 문제로 쪼갤 때 이 꼴에서 시작합니다. (2)에서 소수들이 서로 다르다는 가정은 곱이 $N$을 나눈다는 데 쓰입니다.

## 증명

:::idea
서로소인 두 약수의 곱은 약수라는 것을 되풀이해 (2)를 얻고, 곱의 인수마다 $2$ 이상이라는 것으로 개수를 어림한다. (4)는 $p_i^{e_i}$의 곱이 $N$을 나눈다는 것을 같은 방법으로 보인 뒤, 나머지 인수가 $1$이라는 것을 지수가 가장 크다는 것에서 얻는다.
:::

:::hint
서로 다른 두 소수 $p$, $q$에서 $\gcd(p^e, q^f) = 1$이다. 앞의 $t$개의 곱과 $t + 1$번째 수가 서로소라는 것은 어떻게 얻는가?
:::

:::hint
(4)에서 $N = p_1^{e_1} \cdots p_s^{e_s} \cdot m$이고 $m \ge 2$이면 $m$의 소인수는 어떤 $p_i$이다.
:::

:::proof
(Z1), (Z3)은 [[prime-number|소수]]의 진술의 것이다. "거듭제곱의 ($n$)"은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($n$)이다. 소수는 $2$ 이상이다(거듭제곱의 (2)).

**(가)** $p$, $q$가 서로 다른 소수이고 $e$, $f$가 $0$ 이상인 정수이면 $\gcd(p^e, q^f) = 1$이다. $q^f$의 양의 약수는 거듭제곱의 (3)에 의해 $q^j$($0 \le j \le f$)뿐이다. $p = q^j$이면 거듭제곱의 (6)에 의해 $j = 1$이고 $p = q$가 되므로, $p \nmid q^f$이다. 거듭제곱의 (4)에 의해 $\gcd(p^e, q^f) = 1$이다.

**(나)** $m_1, \dots, m_t$($t \ge 1$)가 자연수이고 $i < j$이면 $\gcd(m_i, m_j) = 1$이며 모든 $i$에서 $m_i \mid N$이면, $m_1 m_2 \cdots m_t \mid N$이다. $t$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $t = 1$이면 가정이다. $t$에서 참이라 하고 $t + 1$개의 수가 주어졌다 하자. $M = m_1 \cdots m_t$라 하면 귀납 가정에 의해 $M \mid N$이다. 모든 $i \le t$에서 $\gcd(m_i, m_{t+1}) = 1$이므로 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 3을 법 $m_{t+1}$에 쓰면 $\gcd(M, m_{t+1}) = 1$이다. [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $M \cdot m_{t+1} \mid N$이고, 이것은 유한 곱의 정의에 의해 $m_1 \cdots m_{t+1} \mid N$이다.

**(1)** $N$의 소인수는 $N$의 양의 약수이므로 $1$ 이상 $N$ 이하이다. 곧 소인수 전체의 집합은 $\{1, \dots, N\}$의 부분집합이고, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 [[finite-set|유한집합]]이다. $s = 0$인 것은 소인수가 없을 때이고, 제곱 인수가 없는 수의 (1)의 (iii)에 의해 소인수가 없는 자연수는 $1$뿐이다($1$의 양의 약수는 $1$뿐이고 $1$은 소수가 아니므로 $1$에는 소인수가 없다).

**(2)** 첫 문장은 (가)를 $e = f = 1$에 쓴 것과 (나)이다. $N = (p_1 \cdots p_t)c$인 정수 $c$가 있고, 유한 곱의 (P5)에 의해 $p_1 \cdots p_t$는 양의 정수이므로 $N$의 양의 약수로서 $N$ 이하이다. $2^t \le p_1 \cdots p_t$는 $t$에 대한 귀납법으로 보인다. $t = 1$이면 $2 \le p_1$이다. $t$에서 참이면 (Z3)에 의해
$$
\begin{aligned}
2^{t+1} &= 2^t \cdot 2 \\
&\le (p_1 \cdots p_t) \cdot 2 \\
&\le (p_1 \cdots p_t) \cdot p_{t+1}
\end{aligned}
$$
이다.

**(3)** $P$는 (1)의 유한집합의 부분집합이므로 유한집합의 부분집합의 1에 의해 유한집합이다. $t = |P|$라 하자. $t = 0$이면 $2^0 = 1 \le N$이다. $t \ge 1$이면 유한집합의 정의에 의해 $P$의 원소를 겹치지 않게 $p_1, \dots, p_t$로 늘어놓을 수 있고, (2)에 의해 $2^t \le N$이다. 제곱 인수가 없는 수의 (4)에 의해 $2^t$는 [[power-of-a-real-number|실수의 거듭제곱]]으로도 같은 수이다. [[laws-of-logarithm|로그의 성질]]의 (3)과 자연로그의 (3)에 의해 $t \ln 2 = \ln(2^t) \le \ln N$이고, 자연로그의 (6)에 의해 $0 < \ln 2$이므로 $t \le \ln N / \ln 2$이다. $P$를 소인수 전체의 집합으로 두면 $s$에 대한 두 부등식이다.

**(4)** $p_i \mid N$이므로 두 제곱수의 합 정리의 첫 문단에 의해 $e_i \ge 1$이다. $i \ne j$이면 (가)에 의해 $\gcd(p_i^{e_i}, p_j^{e_j}) = 1$이다. 지수의 뜻에 의해 $p_i^{e_i} \mid N$이므로 (나)에 의해 $M = p_1^{e_1} \cdots p_s^{e_s}$는 $N$을 나눈다. $N = Mm$인 정수 $m$이 있고, $M$과 $N$이 양의 정수이므로 $m$은 자연수이다. $m \ge 2$라 하자. 제곱 인수가 없는 수의 (1)의 (iii)에 의해 $m$은 소인수 $q$를 갖고, [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $q \mid N$이므로 $q = p_i$인 $i$가 있다. 유한 곱의 (P4)에 의해 $M = p_i^{e_i} c$, 그리고 $m = p_i d$인 정수 $c$, $d$가 있으므로 $N = p_i^{e_i + 1} cd$이고 $p_i^{e_i+1} \mid N$이다. 그러나 거듭제곱의 (5)에 의해 $p_i^j \mid N$이면 $j \le e_i$이므로 모순이다. 따라서 $m = 1$이고 $N = M$이다.
:::

## 예시와 반례

:::example[$N = 360$]
$360 = 2^3 \cdot 3^2 \cdot 5$이므로 서로 다른 소인수는 $2$, $3$, $5$이고 $s = 3$입니다. (2)는 $30 \mid 360$과 $2^3 = 8 \le 30 \le 360$을 말합니다. (4)의 세 수는 $8$, $9$, $5$이고 둘씩 서로소입니다. (3)의 어림은 $2^8 = 256 \le 360 < 512 = 2^9$이므로 $s \le 8$이라는 말이 되어 실제 값보다 큽니다.
:::

:::example[작은 소수 다섯 개의 곱]
$N = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 = 2310$이면 $s = 5$입니다. (2)에 의해 이 다섯 소수로 모두 나누어지는 자연수는 $2310$의 배수이므로 $2310$ 이상입니다.
:::

:::counterexample[같은 소수를 두 번 쓴 곱]
$N = 6$이고 $p_1 = p_2 = 2$이면 $p_1 \mid 6$, $p_2 \mid 6$이지만 $p_1 p_2 = 4$는 $6$을 나누지 않습니다. (2)에서 소수들이 서로 다르다는 가정을 뺄 수 없습니다.
:::

:::counterexample[소수가 아닌 약수들의 곱]
$4 \mid 12$이고 $6 \mid 12$이지만 $4 \cdot 6 = 24$는 $12$를 나누지 않습니다. 서로 다른 약수라는 것만으로는 모자라고, 둘씩 서로소라는 것이 쓰입니다.
:::

## 확인 질문

:::check[(3)의 $2^s \le N$이 등호로 성립하는 $N$은 무엇입니까?]
$N = 1$과 $N = 2$뿐입니다. $N = 1$이면 $s = 0$이고 $2^0 = 1$입니다. $s \ge 1$이고 $N = 2^s$이라 하면 $N$의 소인수는 $2$뿐이므로 $s = 1$이고 $N = 2$입니다. $N = 2$에서는 실제로 $s = 1$이고 $2^1 = 2$입니다.
:::

:::check[$1000$ 이하인 자연수는 $11$ 이상인 서로 다른 소인수를 몇 개까지 가질 수 있습니까?]
두 개까지입니다. 그런 소인수가 $p_1, p_2, p_3$으로 셋 이상 있으면 (2)에 의해 $p_1 p_2 p_3 \le N \le 1000$인데, $p_1 p_2 p_3 \ge 11^3 = 1331$이므로 모순입니다. $143 = 11 \cdot 13$은 두 개를 갖습니다. 소인수의 크기를 알면 $2$ 대신 그 크기로 같은 어림을 할 수 있습니다.
:::
