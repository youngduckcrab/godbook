---
title: 강한 판정을 통과하는 밑은 넷 가운데 하나를 넘지 않는다
title_en: At Most One Quarter of the Bases Pass the Strong Test
aliases: [밀러–라빈 판정의 1/4 어림, 라빈의 어림, 모니에의 어림, 강한 거짓말쟁이의 개수, Miller-Rabin bound, Rabin bound, strong liars]
kind: theorem
field: number-theory
msc: ["11Y11", "11A07"]
level: undergrad
summary: 9 보다 큰 홀수인 합성수 n 에서 강한 판정을 통과하는 밑의 동치류는 φ(n) 의 1/4 이하이다. 통과하는 밑을 품는 단원군의 부분군을 하나 만들고 그 원소의 개수를 소인수마다 정확히 센 뒤, 소인수가 셋 이상인 경우, 둘인 경우, 하나인 경우를 나누어 견준다. n = 9 에서는 φ(9) 의 1/3 이지만 n − 1 의 1/4 이다. 부분군의 크기는 지수의 홀수 부분이 아무 홀수일 때로 세어 둔다.
requires: [prime-number, well-ordering-principle, congruence-modulo-n, congruence-arithmetic, divisibility, greatest-common-divisor, coprime-divides-product, coprime-divisors-product-divides, common-divisor-divides-gcd, prime-power-divisors, even-and-odd, finite-product, mathematical-induction, integers-modulo-n, residues-modulo-n, group-of-units-modulo-n, order-modulo-n, euler-phi-function, euler-phi-of-prime-power, euler-phi-is-multiplicative, coprime-to-modulus, subgroup, subgroup-criteria, laws-of-exponents, distinct-prime-factors-bound, sum-of-two-squares-theorem, square-roots-modulo-n, disjoint-union-count, fermat-pseudoprime, strong-probable-prime, euclids-lemma]
proof: full
sources:
  - ref: schoof-four-primality-testing-algorithms
    loc: "1절 A probabilistic test, Theorem 1.1 과 그 증명, pp.2–3"
    checked: original
    note: "출처의 정리는 홀수인 합성수 n > 9 에서 #B/φ(n) ≤ 1/4 이라는 것이고, 증명은 모든 소인수 p 에서 p − 1 을 나누는 가장 큰 2^l 을 잡아 B 를 x^{m2^{l−1}} = ±1 인 단원의 집합 B′ 에 넣고 B′ 을 세는 것이다. 이 항목의 (2), (3), (5)가 이 길을 따른다. 출처는 비율이 1/4 보다 크다고 가정하고 모순을 얻는다. 이 항목은 φ(n) = 2^{s−1}c_1⋯c_s|D_m(n)| 이라는 등식을 먼저 세우고 경우마다 c_i 를 아래에서 어림한다. 출처는 m 이 n − 1 의 홀수 부분일 때만 세고, 이 항목의 (2)–(4)는 아무 홀수 u 에서 센다. 서로 다른 두 소수의 곱인 경우 출처는 p − 1 과 q − 1 의 홀수 부분이 서로를 나눈다는 것으로 p = q 를 끌어내고, 이 항목은 큰 소수 q 에서 q − 1 이 n − 1 을 나누지 않는다는 것을 쓴다."
  - ref: gerbessiotis-number-theory-for-computer-science
    loc: "4.7.7소절 Proving the Rabin bound, Theorem 4.11, p.165, Proposition 4.10, Proposition 4.11, p.166, Proposition 4.12, pp.167–168, Proposition 4.13, pp.168–169; 4.7.5소절 Example 4.7.1, Example 4.7.2, pp.160–161"
    checked: original
    note: "같은 집합을 C(n) 이라 하고 Proposition 4.12 에서 원소의 개수를, Proposition 4.13 에서 φ(n)/4 이하라는 것을 보인다. 식 (4.60)의 지수는 2^m·l 로 적혀 있고, 원소를 세는 Proposition 4.12 의 증명은 지수 2^{b(n)−1}·l 로 한다. Proposition 4.13 의 경우 3b 는 q − 1 이 n − 1 을 나누지 않으므로 n − 1 을 나누지 않는 q − 1 의 소인수가 있다고 적는다. n = 7·19 에서 q − 1 = 18 은 n − 1 = 132 를 나누지 않지만 18 의 소인수 2 와 3 은 모두 132 를 나눈다. 이 항목의 (5)는 소인수를 찾지 않고 q − 1 = 2^l N 이 될 수 없다는 것만 쓴다. Example 4.7.1 은 n = 9 의 표이고 (6)의 앞부분과 겹친다. Example 4.7.2 는 n = 13 의 표이고 반례 '소수 13'과 같은 수를 다룬다."
  - ref: oi-wiki-primality-and-factoring
    loc: "Miller–Rabin 素性测试, prime.md:112–192"
    checked: original
    note: "같은 정리와 증명이다(포함 129–135줄, 개수 137–167줄, 1/4 어림 169–189줄). 출처는 φ(n)/|S′| 가 정수라는 것에서 그 값이 1, 2, 3 인 경우를 없앤다."
  - ref: planetmath-dynamical-systems
    loc: "Miller-Rabin prime test, 11Y11-MillerRabinPrimeTest.tex:46–57"
    checked: original
    note: "소수가 아닌 홀수 N ≥ 3 에서 Card(A) ≤ φ(N)/4 라고 진술하고 N = 9 를 빼지 않는다. (6)에 의해 N = 9 에서는 Card(A) = 2 이고 φ(9)/4 = 3/2 이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
합성수는 [[prime-number|소수]], 합동은 [[congruence-modulo-n|합동]], $\gcd$는 [[greatest-common-divisor|최대공약수]], 정수의 거듭제곱은 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 것이다. $U(n)$은 [[group-of-units-modulo-n|법 n의 단원군]], $\varphi$는 [[euler-phi-function|오일러 피 함수]], 부분군은 [[subgroup|부분군]]의 것이다. 강한 판정과 $B(n)$은 [[strong-probable-prime|강한 판정과 강한 유사소수]]의 것이고, 서로 다른 소인수의 개수는 [[distinct-prime-factors-bound|서로 다른 소인수의 개수]]의 것이다.

$n \ge 3$이 홀수라 하고 $n - 1 = 2^k m$, $k \ge 1$, $m$은 홀수라 하자. $p_1, \dots, p_s$가 $n$의 소인수 전체를 겹치지 않게 늘어놓은 것이고 $e_i \ge 1$이 [[sum-of-two-squares-theorem|n에서 소수의 지수]]라 하자. 곧 $n = p_1^{e_1} \cdots p_s^{e_s}$이다. $1 \le i \le s$에서
$$
\varphi_i = p_i^{e_i - 1}(p_i - 1) = \varphi(p_i^{e_i})
$$
로 둔다. $l$은 모든 $i$에서 $2^l \mid p_i - 1$인 가장 큰 정수이다.

홀수인 자연수 $u$에 대하여
$$
\begin{aligned}
D_u(n) = \{&[x] \in U(n) : \\
&x^{2^{l-1}u} \equiv 1 \text{이거나} \\
&x^{2^{l-1}u} \equiv -1 \pmod n\}
\end{aligned}
$$
로 두고, $N_i = \gcd(u, \varphi_i)$라 하자. 다음이 성립한다.

1. ($l$의 범위) $1 \le l \le k$이다.
2. (한 부분군에 가두기) $u$가 홀수인 자연수이고 정수 $x$가 다음 둘 가운데 하나를 만족하면 $[x] \in D_u(n)$이다.
   - (i) $x^u \equiv 1 \pmod n$이다.
   - (ii) $x^{2^i u} \equiv -1 \pmod n$인 정수 $i \ge 0$이 있다. 이때 $i \le l - 1$이다.

   특히 $B(n) \subseteq D_m(n)$이다. $l = 1$이면 $B(n) = D_m(n)$이다.
3. (개수) $u$가 홀수인 자연수이면 $D_u(n)$은 $U(n)$의 부분군이고
   $$
   \begin{aligned}
   |D_u(n)| &= 2 \cdot (2^{l-1}N_1)(2^{l-1}N_2) \\
   &\phantom{{} = {}} \cdots (2^{l-1}N_s)
   \end{aligned}
   $$
   이다. 각 $i$에서 $\varphi_i = 2^l N_i c_i$인 자연수 $c_i$가 하나씩 있고
   $$
   \varphi(n) = 2^{s-1} c_1 c_2 \cdots c_s \cdot |D_u(n)|
   $$
   이다.
4. (소인수가 둘 이상일 때) $s \ge 2$이고 $u$가 홀수인 자연수이면 $2|D_u(n)| \le \varphi(n)$이다.
5. ($1/4$ 어림) $n$이 합성수이고 $n > 9$이면
   $$
   4|B(n)| \le 4|D_m(n)| \le \varphi(n)
   $$
   이다.
6. ($n = 9$와 분모) $B(9) = \{[1], [8]\}$이고 $3|B(9)| = 6 = \varphi(9)$이다. 곧 $n = 9$에서는 $4|B(n)| \le \varphi(n)$이 성립하지 않는다. 그러나 $4|B(9)| = 8 = 9 - 1$이다. 따라서 모든 홀수인 합성수 $n$에서
   $$
   4|B(n)| \le n - 1
   $$
   이다.
:::

:::english
Composite numbers are those of the entry on prime numbers, congruence is that of the entry on congruence, $\gcd$ is that of the entry on the greatest common divisor, and the integer powers are those of the entry on prime powers and their divisors. The group $U(n)$ is the group of units modulo $n$, $\varphi$ is Euler's phi function, and subgroups are those of the entry on subgroups. The strong test and $B(n)$ are those of the entry on the strong test and strong pseudoprimes, and the number of distinct prime factors is that of the entry of that name.

Let $n \ge 3$ be odd and $n - 1 = 2^k m$ with $k \ge 1$ and $m$ odd. Let $p_1, \dots, p_s$ be all the prime factors of $n$, listed without repetition, and let $e_i \ge 1$ be the exponent of $p_i$ in $n$; that is, $n = p_1^{e_1} \cdots p_s^{e_s}$. For $1 \le i \le s$ put
$$
\varphi_i = p_i^{e_i - 1}(p_i - 1) = \varphi(p_i^{e_i}).
$$
Let $l$ be the largest integer with $2^l \mid p_i - 1$ for all $i$.

For an odd natural number $u$ put
$$
\begin{aligned}
D_u(n) = \{&[x] \in U(n) : \\
&x^{2^{l-1}u} \equiv 1 \text{ or} \\
&x^{2^{l-1}u} \equiv -1 \pmod n\}
\end{aligned}
$$
and $N_i = \gcd(u, \varphi_i)$. The following hold.

1. (Range of $l$) $1 \le l \le k$.
2. (Confinement to one subgroup) If $u$ is an odd natural number and an integer $x$ satisfies one of the following two conditions, then $[x] \in D_u(n)$.
   - (i) $x^u \equiv 1 \pmod n$.
   - (ii) There is an integer $i \ge 0$ with $x^{2^i u} \equiv -1 \pmod n$. In this case $i \le l - 1$.

   In particular $B(n) \subseteq D_m(n)$. If $l = 1$, then $B(n) = D_m(n)$.
3. (Counting) If $u$ is an odd natural number, then $D_u(n)$ is a subgroup of $U(n)$ and
   $$
   \begin{aligned}
   |D_u(n)| &= 2 \cdot (2^{l-1}N_1)(2^{l-1}N_2) \\
   &\phantom{{} = {}} \cdots (2^{l-1}N_s).
   \end{aligned}
   $$
   For each $i$ there is a unique natural number $c_i$ with $\varphi_i = 2^l N_i c_i$, and
   $$
   \varphi(n) = 2^{s-1} c_1 c_2 \cdots c_s \cdot |D_u(n)|.
   $$
4. (At least two prime factors) If $s \ge 2$ and $u$ is an odd natural number, then $2|D_u(n)| \le \varphi(n)$.
5. (The bound $1/4$) If $n$ is composite and $n > 9$, then
   $$
   4|B(n)| \le 4|D_m(n)| \le \varphi(n).
   $$
6. ($n = 9$ and the denominator) $B(9) = \{[1], [8]\}$ and $3|B(9)| = 6 = \varphi(9)$. That is, $4|B(n)| \le \varphi(n)$ fails for $n = 9$. However, $4|B(9)| = 8 = 9 - 1$. Hence for every odd composite number $n$
   $$
   4|B(n)| \le n - 1.
   $$
:::

## 직관

$B(n)$은 부분군이 아닐 수 있어서 라그랑주 정리를 바로 쓸 수 없습니다. 그래서 $B(n)$을 품으면서도 크기를 셀 수 있는 부분군을 찾습니다. 열쇠는 $-1$이 나오는 자리입니다. 제곱을 $i$번 한 뒤 법 $n$으로 $-1$이 나오면 모든 소인수 $p$를 법으로도 $-1$이므로, 모든 $p - 1$이 $2^{i+1}$로 나누어집니다. 모든 $p - 1$을 함께 나누는 $2$의 거듭제곱에는 한계 $2^l$이 있으므로 $-1$은 늦어도 $l - 1$번 제곱한 뒤에는 나와야 합니다. 그래서 통과하는 밑은 모두 "$l - 1$번 제곱한 자리에서 $1$이거나 $-1$"입니다. 이것이 $D_m(n)$입니다.

$D_u(n)$의 크기를 재는 일은 소수의 거듭제곱마다 따로 할 수 있습니다. $p_i^{e_i}$를 법으로 $1$이 되는 것과 $-1$이 되는 것은 똑같이 $2^{l-1}N_i$개씩, 합해서 $2^l N_i$개입니다. 만일 소인수마다 $1$과 $-1$을 마음대로 고를 수 있다면 $2^s$가지 조합이 생깁니다. 그런데 법 $n$으로 $1$이거나 $-1$이려면 모두 $1$이거나 모두 $-1$이어야 하므로 두 조합만 남습니다. 여기서 $2^{s-1}$배의 손실이 생기고, 소인수가 셋이면 이것만으로 $1/4$입니다.

소인수가 적으면 다른 곳에서 손실을 찾습니다. (3)의 $c_i$가 그것을 잽니다. $c_i$는 $p_i^{e_i}$를 법으로 한 단원 가운데 $2^{l-1}u$제곱이 $\pm 1$인 것이 몇 분의 일인지를 나타냅니다. $p_i$가 $n$에 두 번 이상 들어 있으면 $c_i$가 $p_i$의 배수가 됩니다. $n = pq$이고 $p < q$이면 $q - 1$이 $n - 1$을 나누지 못해서 큰 소수 쪽의 $c_i$가 $2$ 이상이 됩니다. 남는 것은 소수의 거듭제곱인데, $c_1 \ge p^{e-1}$이 $4$보다 작은 경우는 $3^2$뿐입니다. 정리에서 $n = 9$를 빼는 까닭이 여기에 있습니다.

(6)은 비율의 분모를 구별합니다. $9$와 서로소인 밑은 여섯 개이고 그 가운데 둘이 통과하므로 서로소인 밑 가운데서는 $1/3$입니다. $1$부터 $8$까지의 수 가운데서는 $2/8 = 1/4$입니다. 밑을 $\{1, \dots, n - 1\}$에서 고르는 판정에서는 $n = 9$를 따로 뺄 필요가 없습니다.

(3)과 (4)를 아무 홀수 $u$에서 진술한 것은, 모든 단원을 $1$로 보내는 $n - 1$이 아닌 지수로 같은 방법을 쓸 때도, 소인수가 둘 이상이면 약수를 내놓는 밑이 절반 이상이라는 것을 말할 수 있기 때문입니다. $1/4$ 어림에는 $u = m$이라는 것이 두 번 쓰입니다. $p_i$가 $m$을 나누지 않는다는 것과, $2^k m = n - 1$이라는 것입니다.

## 증명

:::idea
(2)는 $-1$이 나오는 자리를 소인수가 제한한다는 것이다. (3)은 $x^e \equiv 1$의 해의 개수 공식을 $e = 2^{l-1}u$와 $2e$에 쓰면 $-1$이 되는 것의 개수까지 나온다. (5)는 등식 $\varphi(n) = 2^{s-1}c_1 \cdots c_s |D_m(n)|$에서 $2^{s-1}c_1 \cdots c_s \ge 4$를 $s \ge 3$, $s = 2$, $s = 1$로 나누어 보인다.
:::

:::hint
(3)에서 홀수인 소수의 거듭제곱을 법으로 $y^2 \equiv 1$이면 $y \equiv \pm 1$이다. $y = x^e$에 써 보아라.
:::

:::hint
(5)에서 $n = pq$, $p < q$이면 $n - 1 = p(q - 1) + (p - 1)$이다.
:::

:::hint
(5)에서 $u = m$일 때 $p_i^{e_i - 1}$은 $2^l N_i c_i$를 나누지만 $2^l N_i$와는 서로소이다.
:::

:::proof
"거듭제곱의 ($i$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($i$), "제곱근의 ($i$)"는 [[square-roots-modulo-n|법 n에서 1의 제곱근의 개수]]의 ($i$), "강한 판정의 ($i$)"는 강한 판정과 강한 유사소수의 ($i$)이다. $X_N(j, c)$는 제곱근의 진술의 것, 곧 $0 \le x \le N - 1$이고 $x^j \equiv c \pmod N$인 정수 $x$ 전체의 집합이다. $n$이 홀수이므로 $p_i$는 모두 홀수이고 $p_i \ge 3$이다. 서로 다른 소인수의 개수의 (1), (4)에 의해 $s \ge 1$, $n = p_1^{e_1} \cdots p_s^{e_s}$이고 $p_i^{e_i}$는 둘씩 서로소이다. $\varphi_i = \varphi(p_i^{e_i})$는 [[euler-phi-of-prime-power|소수의 거듭제곱의 오일러 피 함수]]의 (3)이다. $2^j \mid p_i - 1$이면 $2^j \le p_i - 1$이므로 그런 $j$는 위로 유계이고, $j = 0$은 조건을 만족하므로 $l$이 정해진다.

**(1)** $p_i - 1$은 모두 짝수이므로 $l \ge 1$이다. 모든 $i$에서 $p_i \equiv 1 \pmod{2^l}$이므로 [[congruence-arithmetic|합동의 계산]]의 (3)과 (5)에 의해 $n \equiv 1 \pmod{2^l}$이고 $2^l \mid n - 1 = 2^k m$이다. $m$이 홀수이므로 거듭제곱의 (5)에 의해 $l \le k$이다.

**(2)** (i)이면 $x^{2^{l-1}u} = (x^u)^{2^{l-1}} \equiv 1 \pmod n$이다. (ii)라 하자. 모든 $j$에서 $x^{2^i u} \equiv -1 \pmod{p_j}$이므로 강한 판정의 (5)에 의해 $2^{i+1} \mid p_j - 1$이다. $l$이 가장 크므로 $i + 1 \le l$이다. 따라서
$$
\begin{aligned}
x^{2^{l-1}u} &= \left(x^{2^i u}\right)^{2^{l-1-i}} \\
&\equiv (-1)^{2^{l-1-i}} \pmod n
\end{aligned}
$$
이고, 오른쪽은 $i = l - 1$이면 $-1$, $i < l - 1$이면 $1$이다. 어느 경우에나 $x^{2^l u} \equiv 1 \pmod n$이므로 [[fermat-pseudoprime|페르마 유사소수]]의 (1)에 의해 $\gcd(x, n) = 1$이고 $[x] \in D_u(n)$이다.

$u = m$이라 하면 강한 판정의 정의에 의해 $B(n) \subseteq D_m(n)$이다. $l = 1$이면 $D_m(n)$은 $x^m \equiv 1$이거나 $x^m \equiv -1$인 $[x]$ 전체이고, $k \ge 1$이므로 이것은 강한 판정을 통과하는 조건(둘째 것은 $i = 0$)이다. 따라서 $D_m(n) \subseteq B(n)$이다.

**(3)** $e = 2^{l-1}u$로 쓴다.

(부분군) $x \equiv x' \pmod n$이면 $x^e \equiv x'^e$이므로 조건은 동치류에만 달려 있다. $1^e = 1$이므로 $[1] \in D_u(n)$이다. $[x], [y] \in D_u(n)$이면 [[order-modulo-n|법 n에서의 위수]]의 (10)과 [[laws-of-exponents|지수법칙]]의 (4)에 의해 $(xy)^e \equiv x^e y^e \pmod n$이고, 오른쪽은 $1$이나 $-1$과 합동이다. $U(n)$은 유한군이므로 [[subgroup-criteria|부분군 판정법]]의 (4)에 의해 $D_u(n)$은 부분군이다.

(최대공약수) $j$가 $0 \le j \le l$인 정수이면
$$
\gcd(2^j u, \varphi_i) = 2^j N_i
$$
임을 보인다. $u$가 홀수이므로 $N_i$도 홀수이고 거듭제곱의 (4)에 의해 $\gcd(2^j, N_i) = 1$이다. $2^j \mid 2^l \mid p_i - 1$이고 $N_i \mid \varphi_i$이므로 [[coprime-divisors-product-divides|서로소인 두 약수의 곱은 약수이다]]에 의해 $2^j N_i \mid \varphi_i$이다. $N_i \mid u$이므로 $2^j N_i \mid 2^j u$이다. 거꾸로 $d = \gcd(2^j u, \varphi_i)$를 거듭제곱의 (5)에 의해 $d = 2^h d'$, $d'$은 홀수로 쓴다. $2^h \mid 2^j u$이고 $u$가 홀수이므로 거듭제곱의 (4)에 의해 $2^h \mid 2^j$이다. $d' \mid 2^j u$이고 $\gcd(d', 2^j) = 1$이므로 [[coprime-divides-product|곱의 한 인수와 서로소인 약수는 다른 인수를 나눈다]]에 의해 $d' \mid u$이다. $d' \mid \varphi_i$이므로 [[common-divisor-divides-gcd|공약수는 최대공약수의 약수이다]]에 의해 $d' \mid N_i$이다. 따라서 $d \mid 2^j N_i$이고, 두 자연수가 서로를 나누므로 같다.

$j = l$에서 $2^l N_i \mid \varphi_i$이므로 $\varphi_i = 2^l N_i c_i$인 자연수 $c_i$가 하나 있다.

(소수의 거듭제곱을 법으로 하는 개수) $q = p_i^{e_i}$라 하자. 제곱근의 (3)에 의해
$$
\begin{aligned}
|X_q(e, 1)| &= \gcd(2^{l-1}u, \varphi_i) \\
&= 2^{l-1}N_i, \\
|X_q(2e, 1)| &= \gcd(2^l u, \varphi_i) \\
&= 2^l N_i
\end{aligned}
$$
이다. $x^{2e} \equiv 1 \pmod q$이면 $y = x^e$가 $y^2 \equiv 1 \pmod q$를 만족하므로 제곱근의 (5)의 (i)에 의해 $x^e \equiv 1$이거나 $x^e \equiv -1 \pmod q$이다. 거꾸로 이 둘 가운데 하나이면 $x^{2e} \equiv 1$이다. $q \ge 3$이므로 $1 \not\equiv -1 \pmod q$이다. 따라서 $X_q(2e, 1)$은 서로소인 $X_q(e, 1)$과 $X_q(e, -1)$의 합집합이고, [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 (1)에 의해
$$
\begin{aligned}
|X_q(e, -1)| &= 2^l N_i - 2^{l-1}N_i \\
&= 2^{l-1}N_i
\end{aligned}
$$
이다.

(법 $n$) 제곱근의 (2)에 의해 $c = 1$일 때와 $c = -1$일 때 모두 $|X_n(e, c)|$는 $s$개의 수 $2^{l-1}N_1, \dots, 2^{l-1}N_s$의 곱이다. 이 곱을 $\Pi$라 하자. $n \ge 3$이므로 $X_n(e, 1)$과 $X_n(e, -1)$은 서로소이고 합집합 $X$는 원소가 $2\Pi$개이다. $x \in X$이면 $x^{2e} \equiv 1 \pmod n$이므로 페르마 유사소수의 (1)에 의해 $\gcd(x, n) = 1$이고 $[x] \in D_u(n)$이다. $x \in X$에 $[x]$를 대응시키는 함수 $X \to D_u(n)$은 [[coprime-to-modulus|법과 서로소인 수의 성질]]의 (5)에 의해 단사이고, $[x] \in D_u(n)$이면 $x$를 $n$으로 나눈 나머지가 $X$에 들고 $[x]$를 대표하므로([[residues-modulo-n|법 n에 대한 나머지]]의 1) 전사이다. 따라서 $|D_u(n)| = 2\Pi$이다.

(피 함수) $p_i^{e_i}$가 둘씩 서로소이므로 [[euler-phi-is-multiplicative|오일러 피 함수의 곱셈성]]의 (3)과 법과 서로소인 수의 성질의 (3)을 써서 $s$에 대한 귀납법으로 $\varphi(n) = \varphi_1 \varphi_2 \cdots \varphi_s$를 얻는다. $\varphi_i = 2c_i \cdot 2^{l-1}N_i$이므로, 다시 $s$에 대한 귀납법으로 인수를 모으면
$$
\begin{aligned}
\varphi(n) &= 2^s c_1 \cdots c_s \cdot \Pi \\
&= 2^{s-1} c_1 \cdots c_s \cdot |D_u(n)|
\end{aligned}
$$
이다.

**(4)** $c_i \ge 1$이고 $2^{s-1} \ge 2$이므로 (3)의 등식에서 나온다.

**(5)** 첫 부등식은 (2)이다. $u = m$이라 하자. (3)의 등식에 의해
$$
2^{s-1} c_1 c_2 \cdots c_s \ge 4
$$
를 보이면 된다. $c_i$는 모두 자연수이다.

먼저 $p_i^{e_i - 1} \mid c_i$임을 보인다. $p_i \mid m$이면 $p_i \mid n - 1$이고 $p_i \mid n$이므로 $p_i \mid 1$이 되어 모순이다. 따라서 $p_i \nmid m$이고, $N_i \mid m$이므로 $p_i \nmid N_i$이다. $p_i$는 $2$와 다른 소수이므로 $p_i \nmid 2^l$이고, [[euclids-lemma|유클리드 보조정리]]에 의해 $p_i \nmid 2^l N_i$이다. $p_i^{e_i - 1} \mid \varphi_i = 2^l N_i \cdot c_i$이므로 거듭제곱의 (4)에 의해 $p_i^{e_i - 1} \mid c_i$이다. 특히 $c_i \ge p_i^{e_i - 1}$이다.

(경우 1) $s \ge 3$이면 $2^{s-1} \ge 4$이다.

(경우 2) $s = 2$라 하자. $2c_1 c_2 \ge 4$, 곧 $c_1 \ge 2$이거나 $c_2 \ge 2$임을 보이면 된다. 어떤 $e_i \ge 2$이면 $c_i \ge p_i \ge 3$이다. $e_1 = e_2 = 1$이라 하고, 두 소인수를 $p < q$로 쓰자. $n = pq$이다. $q$에 해당하는 $c_i$, $N_i$를 $c$, $N$이라 하면 $q - 1 = 2^l N c$이다. $c = 1$이라고 가정하자. (1)에 의해 $l \le k$이므로 $2^l \mid 2^k$이고 $N \mid m$이므로 $q - 1 = 2^l N$은 $2^k m = n - 1$을 나눈다. 그런데
$$
n - 1 = pq - 1 = p(q - 1) + (p - 1)
$$
이므로 $q - 1 \mid p - 1$이다. $0 < p - 1 < q - 1$이므로 모순이다. 따라서 $c \ge 2$이다.

(경우 3) $s = 1$이라 하자. $n = p^e$이고 $n$이 합성수이므로 $e \ge 2$이다. $c_1 \ge p^{e-1}$이다. $p \ge 5$이면 $p^{e-1} \ge 5$이다. $p = 3$이면 $n \ne 9$이므로 $e \ge 3$이고 $p^{e-1} \ge 9$이다. $p$는 홀수인 소수이므로 $p = 3$이거나 $p \ge 5$이다. 어느 경우에나 $2^0 c_1 \ge 4$이다.

**(6)** $n = 9$이면 $9 - 1 = 2^3 \cdot 1$이므로 $m = 1$이고, $p_1 = 3$이므로 $l = 1$이다. (2)에 의해 $B(9) = D_1(9)$는 $x \equiv 1$이거나 $x \equiv -1 \pmod 9$인 $[x]$ 전체, 곧 $\{[1], [8]\}$이다. $\varphi(9) = 3 \cdot 2 = 6$이다. $n$이 $9$가 아닌 홀수인 합성수이면 $n > 9$이다($1$은 합성수가 아니고 $3$, $5$, $7$은 소수이다). 이때 오일러 피 함수의 (3)에 의해 $\varphi(n) \le n - 1$이므로 (5)에서 $4|B(n)| \le \varphi(n) \le n - 1$이다.
:::

## 예시와 반례

:::example[법 65에서 세기]
$65 = 5 \cdot 13$이고 $64 = 2^6 \cdot 1$이므로 $k = 6$, $m = 1$입니다. $4$와 $12$를 함께 나누는 $2$의 거듭제곱은 $4$까지이므로 $l = 2$입니다. $u = 1$에서 $N_1 = N_2 = 1$이고
$$
|D_1(65)| = 2 \cdot 2 \cdot 2 = 8
$$
입니다. $4 = 2^2 \cdot 1 \cdot 1$, $12 = 2^2 \cdot 1 \cdot 3$이므로 $c_1 = 1$, $c_2 = 3$이고 $\varphi(65) = 48 = 2 \cdot 1 \cdot 3 \cdot 8$입니다.

$D_1(65)$는 $x^2 \equiv \pm 1 \pmod{65}$인 것들입니다. $x^2 \equiv 1$인 것은 $1, 14, 51, 64$, $x^2 \equiv -1$인 것은 $8, 18, 47, 57$입니다. 이 가운데 $14$와 $51$은 강한 판정을 통과하지 못하므로 $B(65)$는 원소가 $6$개이고, $l \ge 2$일 때는 $B(n) \ne D_m(n)$일 수 있습니다.
:::

:::example[등호가 되는 15와 되지 않는 21]
$15 = 3 \cdot 5$이면 $14 = 2 \cdot 7$이므로 $m = 7$이고 $l = 1$입니다. $\gcd(7, 2) = \gcd(7, 4) = 1$이므로 $|B(15)| = 2 \cdot 1 \cdot 1 = 2$이고 $4 \cdot 2 = 8 = \varphi(15)$입니다. (5)의 부등식이 등식이 됩니다.

$21 = 3 \cdot 7$이면 $20 = 2^2 \cdot 5$이므로 $m = 5$, $l = 1$입니다. $\gcd(5, 2) = \gcd(5, 6) = 1$이므로 $|B(21)| = 2$이고 $4 \cdot 2 = 8 < 12 = \varphi(21)$입니다.
:::

:::counterexample[소인수가 하나뿐인 25에서 (4)]
(4)에서 $s \ge 2$라는 가정을 빼면 결론이 깨집니다. $n = 25$이면 $s = 1$, $l = 2$이고 $\varphi_1 = 20$입니다. $u = 5$로 잡으면 $N_1 = \gcd(5, 20) = 5$이고 $|D_5(25)| = 2 \cdot 2 \cdot 5 = 20 = \varphi(25)$입니다. 곧 $D_5(25) = U(25)$입니다. $u = m = 3$이면 $N_1 = 1$이고 $|D_3(25)| = 4$이므로 (5)의 부등식 $16 \le 20$은 성립합니다.
:::

:::counterexample[소수 13]
(5)에서 합성수라는 가정을 빼면 결론이 깨집니다. $13 - 1 = 2^2 \cdot 3$이므로 $m = 3$, $l = 2$이고 $N_1 = \gcd(3, 12) = 3$입니다. $|D_3(13)| = 2 \cdot 2 \cdot 3 = 12 = \varphi(13)$입니다. 소수는 모든 단원에서 통과하므로 당연한 일입니다.
:::

## 확인 질문

:::check[n = 27 에서 (3)의 등식을 확인하고 강한 판정을 통과하는 밑을 구하여라.]
$27 - 1 = 2 \cdot 13$이므로 $k = 1$, $m = 13$입니다. $p_1 = 3$, $e_1 = 3$, $\varphi_1 = 18$, $l = 1$입니다. $N_1 = \gcd(13, 18) = 1$이므로 $|D_{13}(27)| = 2$이고 $c_1 = 9$, $18 = 2^0 \cdot 9 \cdot 2$입니다. $l = 1$이므로 $B(27) = D_{13}(27)$이고, $[1]$과 $[26]$은 언제나 들어 있으므로 $B(27) = \{[1], [26]\}$입니다. 비율은 $2/18 = 1/9$입니다.
:::

:::check[경우 2 에서 큰 소수 q 대신 작은 소수 p 의 c 도 언제나 2 이상입니까?]
아닙니다. $n = 65$에서 $p = 5$이면 $c_1 = 1$입니다(예시 '법 65에서 세기'). $q - 1$은 $n - 1$을 나누지 못하지만 $p - 1$은 나눌 수 있습니다. $n - 1 = q(p - 1) + (q - 1)$이므로 $p - 1 \mid n - 1$인 것은 $p - 1 \mid q - 1$일 때이고, $4 \mid 12$입니다.
:::
