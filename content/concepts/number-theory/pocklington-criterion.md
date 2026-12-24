---
title: 포클링턴 판정
title_en: Pocklington Criterion
aliases: [포클링턴 정리, 포클링턴 판정법, Pocklington theorem, Pocklington primality test]
kind: theorem
field: number-theory
msc: ["11Y11", "11A51"]
level: undergrad
summary: N − 1 = FR이고 F의 소인수 q마다 a^(N−1) ≡ 1 (mod N)이면서 a^m − 1이 N과 서로소인(N − 1 = qm) 정수 a가 있으면, N의 모든 소인수는 F를 법으로 1과 합동이다. 여기에 (F + 1)² > N까지 성립하면 N은 소수이다. N − 1의 소인수를 모두 알지 못해도, 알고 있는 부분 F가 충분히 크면 소수임을 증명할 수 있다.
requires: [divisibility, prime-number, prime-factorization-exists, greatest-common-divisor, congruence-modulo-n, congruence-arithmetic, laws-of-exponents-for-integers, integer-cancellation, prime-power-divisors, sum-of-two-squares-theorem, exponent-of-a-prime-is-additive, order-modulo-n, euler-phi-function, fermats-little-theorem, primitive-root-modulo-n, primitive-root-modulo-prime, quadratic-residue, lucas-primality-test]
proof: full
sources:
  - ref: thery-primality-tests-and-prime-certificate
    loc: "6 Pocklington certificate, Theorem 6.1 과 Theorem 6.2, p.9; Theorem 6.5, p.10"
    checked: original
    note: "출처 Theorem 6.1 은 N − 1 = F1·R1, F1 > 1, R1 > 0 에서 같은 가정으로 N 의 모든 소인수가 F1 을 법으로 1 과 합동이라고 진술하고, Theorem 6.2 는 거기에 크기 조건을 더해 N 이 소수라고 한다. 크기 조건은 진술에 'F1 > N' 으로 찍혀 있으나 증명은 √N < F1 만 쓴다. 이 사이트의 (1)은 Theorem 6.1 과 같은 길(소인수를 법으로 한 a 의 위수가 q 의 거듭제곱을 모두 품는다)로 증명하되, 소수의 거듭제곱마다 나누는 것을 모으는 단계를 최대공약수로 적는다. (2)의 크기 조건은 제곱근 없이 (F + 1)² > N 으로 적으며, 증명이 쓰는 조건 F1² > N 이면 이 조건도 성립한다. F = 1 도 허락한다. 출처의 Theorem 6.5 도 Theorem 6.1 에서 소인수가 F1 을 법으로 1 과 합동이라는 것을 가져와 √N 보다 작은 F1 에도 쓸 수 있는 크기 조건을 주지만, 조건의 꼴이 (2)와 다르다. 나눗셈 기호 (N − 1)/p 대신 N − 1 = q·m 의 m 을 쓴다."
  - ref: schoof-four-primality-testing-algorithms
    loc: "4절 The elliptic curve primality test, Theorem 4.1 과 그 증명, 다음 문단, p.17"
    checked: original
    note: "출처 Theorem 4.1 은 a^s = 1 이고 s 의 모든 소인수 q 에서 a^{s/q} − 1 이 가역원인 a 가 ℤ/nℤ 에 있으면 n 의 모든 소인수가 s 를 법으로 1 과 합동이고, s 가 √n 보다 크면 n 이 소수라는 것이다. s 가 n − 1 의 약수이고 a 가 어떤 원소의 (n − 1)/s 제곱인 경우가 이 항목의 (1), (2)에서 모든 q 에 같은 정수를 쓴 경우이다. 증명은 소인수를 법으로 한 a 의 위수가 s 라는 것 하나로 끝난다. 이 사이트는 q 마다 다른 정수를 허락하므로 지수를 q 마다 견준다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$N \ge 2$가 정수이고 $F$, $R$이 $N - 1 = F \cdot R$인 자연수라 하자. $F$를 나누는 [[prime-number|소수]] $q$는 $N - 1$도 나누므로 $N - 1 = q \cdot m$인 자연수 $m$이 하나 정해진다([[integer-cancellation|소거 법칙]]). $F$를 나누는 모든 소수 $q$에 대하여 다음 두 조건을 만족하는 정수 $a$가 있는 것을 "$N$이 $F$에 대하여 **포클링턴의 조건**을 만족한다"고 하자.

- $a^{N-1} \equiv 1 \pmod N$이다.
- $N - 1 = q \cdot m$인 자연수 $m$에서 $\gcd(a^m - 1, N) = 1$이다.

정수 $a$는 $q$마다 달라도 된다. $F = 1$이면 $F$를 나누는 소수가 없으므로 이 조건은 언제나 성립한다.

1. (소인수의 꼴) $N$이 $F$에 대하여 포클링턴의 조건을 만족하면, $N$을 나누는 모든 소수 $p$에 대하여 $p \equiv 1 \pmod F$이다.
2. (판정) $N$이 $F$에 대하여 포클링턴의 조건을 만족하고 $(F + 1)^2 > N$이면 $N$은 소수이다. 특히 $F^2 \ge N$이면 크기 조건이 성립한다.
3. (역) $N$이 소수이면 $N$은 $F$에 대하여 포클링턴의 조건을 만족한다. 더 자세히, $g$가 법 $N$의 [[primitive-root-modulo-n|원시근]]이면 $F$를 나누는 모든 소수 $q$에서 $a = g$가 두 조건을 만족한다. 따라서 $(F + 1)^2 > N$일 때, $N$이 소수인 것은 정확히 $N$이 $F$에 대하여 포클링턴의 조건을 만족할 때이다.
:::

:::english
Let $N \ge 2$ be an integer and let $F$, $R$ be natural numbers with $N - 1 = F \cdot R$. A prime $q$ dividing $F$ also divides $N - 1$, so there is exactly one natural number $m$ with $N - 1 = q \cdot m$. We say that $N$ satisfies **Pocklington's condition** with respect to $F$ if for every prime $q$ dividing $F$ there is an integer $a$ satisfying the following two conditions.

- $a^{N-1} \equiv 1 \pmod N$.
- The natural number $m$ with $N - 1 = q \cdot m$ satisfies $\gcd(a^m - 1, N) = 1$.

The integer $a$ may depend on $q$. If $F = 1$, then no prime divides $F$ and the condition always holds.

1. (Shape of the prime factors) If $N$ satisfies Pocklington's condition with respect to $F$, then $p \equiv 1 \pmod F$ for every prime $p$ dividing $N$.
2. (The criterion) If $N$ satisfies Pocklington's condition with respect to $F$ and $(F + 1)^2 > N$, then $N$ is prime. In particular the size condition holds if $F^2 \ge N$.
3. (Converse) If $N$ is prime, then $N$ satisfies Pocklington's condition with respect to $F$. More precisely, if $g$ is a primitive root modulo $N$, then $a = g$ satisfies the two conditions for every prime $q$ dividing $F$. Hence, when $(F + 1)^2 > N$, the number $N$ is prime exactly when $N$ satisfies Pocklington's condition with respect to $F$.
:::

## 직관

[[lucas-primality-test|루카스의 소수 판정]]은 $N - 1$을 끝까지 인수분해해야 쓸 수 있습니다. 포클링턴 판정은 인수분해가 끝난 부분 $F$만 씁니다. 나머지 $R$은 소인수를 몰라도 됩니다.

생각은 이렇습니다. $N$의 소인수 $p$를 하나 놓고 법 $p$에서 $a$의 위수를 봅니다. 첫째 조건은 위수가 $N - 1$의 약수라고 말하고, 둘째 조건은 $N - 1$에서 $q$ 하나를 덜어 낸 지수로는 $1$이 되지 않는다고 말합니다. 그러니 위수는 $N - 1$에 들어 있는 $q$를 하나도 잃지 않고 모두 품습니다. 위수는 $p - 1$의 약수이므로 $p - 1$도 그 $q$들을 모두 품습니다. $F$의 소인수마다 이렇게 하면 $F$ 전체가 $p - 1$을 나눕니다.

그러면 $N$의 소인수는 모두 $F + 1$ 이상입니다. 합성수에는 제곱이 자신을 넘지 않는 소인수가 있으므로, $(F + 1)^2$이 $N$보다 크면 $N$은 합성수일 수 없습니다.

둘째 조건이 $a^m \not\equiv 1 \pmod N$보다 센 $\gcd(a^m - 1, N) = 1$인 까닭도 여기에 있습니다. $a^m \not\equiv 1 \pmod N$이어도 $a^m \equiv 1 \pmod p$인 소인수 $p$가 있을 수 있지만, 최대공약수가 $1$이라는 것은 $N$의 **모든** 소인수 $p$에서 $a^m \not\equiv 1 \pmod p$라는 뜻입니다.

## 증명

:::idea
$N$의 소인수 $p$와 $F$의 소인수 $q$에 대하여 법 $p$에서 $a$의 위수를 $d$라 하면 $d \mid N - 1$이고 $d \nmid m$이다. 그래서 $q$의 지수는 $d$에서와 $N - 1$에서 같고, $d \mid p - 1$이므로 $p - 1$에서 $q$의 지수는 $F$에서의 지수 이상이다.
:::

:::hint
$N - 1 = d \cdot t$라 하자. $q \mid t$이면 $d \mid m$이 된다.
:::

:::hint
$F$의 모든 소인수 $q$에서 "$F$에서 $q$의 지수 ≤ $p - 1$에서 $q$의 지수"이면 $F \mid p - 1$이다. $g = \gcd(F, p - 1)$, $F = g \cdot s$라 두고 $s \ge 2$라고 해 보라.
:::

:::proof
"$n$에서 $p$의 지수"는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단에서 정한 것이고, [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (1)에 의해 곱에서 더해진다.

**(1)** $p$가 $N$을 나누는 소수라 하자.

*$F$의 소인수 하나.* $q$가 $F$를 나누는 소수이고 $a$가 $q$에 대한 두 조건을 만족하는 정수이며 $N - 1 = q \cdot m$이라 하자. $p \mid N$이므로 $a^{N-1} \equiv 1 \pmod p$이다. $p \mid a$이면 $p \mid a^{N-1}$이 되어 $p \mid 1$이므로, $p \nmid a$이고 $\gcd(a, p) = 1$이다. $d = \operatorname{ord}_p(a)$라 하자([[order-modulo-n|법 n에서의 위수]]). 그 (2)에 의해 $d \mid N - 1$이다. 또 $a^m \equiv 1 \pmod p$라면 $p$가 $a^m - 1$과 $N$의 공약수가 되어 $\gcd(a^m - 1, N) \ge p > 1$이므로 조건에 어긋난다. 따라서 $a^m \not\equiv 1 \pmod p$이고, 다시 위수의 (2)에 의해 $d \nmid m$이다.

$N - 1 = d \cdot t$인 자연수 $t$를 잡는다. $q \mid t$라면 $t = q \cdot t'$이고 $q \cdot m = d \cdot q \cdot t' = q \cdot (dt')$이므로 소거 법칙에 의해 $m = dt'$이 되어 $d \mid m$이다. 이것은 모순이므로 $q \nmid t$이고, $t$에서 $q$의 지수는 $0$이다. 지수는 곱에서 더해지므로 $N - 1$에서 $q$의 지수는 $d$에서 $q$의 지수와 같다.

위수의 (4)와 [[euler-phi-function|오일러 피 함수]]의 (4)에 의해 $d \mid p - 1$이다. $F \mid N - 1$이고 $d \mid p - 1$이므로 곱에서 소수의 지수의 (3)에 의해
$$
\begin{aligned}
&F\text{에서 } q\text{의 지수} \\
&\quad \le N - 1\text{에서 } q\text{의 지수} \\
&\quad = d\text{에서 } q\text{의 지수} \\
&\quad \le p - 1\text{에서 } q\text{의 지수}
\end{aligned}
$$
이다.

*모으기.* $g = \gcd(F, p - 1)$이라 하고 $F = g \cdot s$, $p - 1 = g \cdot u$인 자연수 $s$, $u$를 잡는다. $s \ge 2$라 하자. [[prime-factorization-exists|소인수분해의 존재]]에 의해 $s$를 나누는 소수 $q$가 있고, $q \mid F$이다. 위의 부등식의 양 끝에서 $g$에서 $q$의 지수를 빼면 $s$에서 $q$의 지수는 $u$에서 $q$의 지수 이하이다. $q \mid s$이므로 $s$에서의 지수는 $1$ 이상이고, 따라서 $u$에서의 지수도 $1$ 이상이어서 $q \mid u$이다. 그러면 $g \cdot q$가 $F$와 $p - 1$의 공약수인데 $g \cdot q > g$이므로 $g$가 최대공약수라는 것에 어긋난다. 따라서 $s = 1$이고 $F = g$는 $p - 1$을 나눈다. 곧 $p \equiv 1 \pmod F$이다.

**(2)** $2 \le b \le F$인 정수 $b$가 $N$을 나눈다고 하자. $b$를 나누는 소수 $p$는 $p \le b \le F$이고 $N$을 나눈다. (1)에 의해 $F \mid p - 1$이고 $p - 1 \ge 1$이므로 $F \le p - 1$, 곧 $p \ge F + 1$이다. 이것은 $p \le F$에 어긋난다. 따라서 $2 \le b \le F$인 정수 $b$는 모두 $b \nmid N$이고, $(F + 1)^2 > N$이므로 [[quadratic-residue|이차잉여]]의 (8)(ii)에 의해 $N$은 소수이다. $F^2 \ge N$이면 $(F + 1)^2 > F^2 \ge N$이다.

**(3)** $N$이 소수이고 $g$가 법 $N$의 원시근이라 하자. [[lucas-primality-test|루카스의 소수 판정]]의 (3)에 의해 $g^{N-1} \equiv 1 \pmod N$이고, $N - 1$을 나누는 모든 소수 $q$에 대하여 $N - 1 = q \cdot m$인 $m$에서 $g^m \not\equiv 1 \pmod N$이다. 뒤의 것은 $N \nmid g^m - 1$이라는 뜻이다. $\gcd(g^m - 1, N)$은 소수 $N$의 양의 약수이므로 $1$이거나 $N$인데, $N$일 수 없으므로 $1$이다. $F$를 나누는 소수는 $N - 1$을 나누므로 $a = g$가 두 조건을 만족한다. 원시근은 [[primitive-root-modulo-prime|소수 법의 원시근]]의 (1)에 의해 있다. 마지막 문장은 이것과 (2)를 합친 것이다.
:::

## 예시와 반례

:::example[31이 소수임을 F = 5와 2로 확인하기]
$N = 31$, $30 = 5 \cdot 6$에서 $F = 5$, $R = 6$이라 합시다. $F$를 나누는 소수는 $5$뿐이고 $30 = 5 \cdot 6$이므로 $m = 6$입니다. $2^5 = 32 \equiv 1 \pmod{31}$이므로 $2^{30} \equiv 1$이고, $2^6 = 64 \equiv 2$이므로 $2^6 - 1 \equiv 1 \pmod{31}$이어서 $\gcd(2^6 - 1, 31) = 1$입니다. $(5 + 1)^2 = 36 > 31$이므로 (2)에 의해 $31$은 소수입니다. $6$의 소인수에 대해서는 아무것도 확인하지 않았고, $2$는 법 $31$의 원시근도 아닙니다. 위수가 $5$이기 때문입니다.
:::

:::counterexample[크기 조건이 깨지는 15]
$N = 15$, $F = 2$, $R = 7$에서 $a = 14$를 씁니다. $14 \equiv -1 \pmod{15}$이므로 $14^{14} \equiv 1$이고, $m = 7$에서 $14^7 - 1 \equiv -2 \pmod{15}$이므로 $\gcd(14^7 - 1, 15) = 1$입니다. 포클링턴의 조건은 성립하지만 $15 = 3 \cdot 5$는 합성수입니다. $(2 + 1)^2 = 9 < 15$라서 (2)를 쓸 수 없습니다. (1)은 성립합니다. $3$과 $5$는 모두 $2$를 법으로 $1$과 합동입니다.
:::

:::counterexample[최대공약수 대신 합동만 확인한 561]
둘째 조건을 $a^m \not\equiv 1 \pmod N$으로 약하게 바꾸면 (2)가 거짓이 됩니다. $N = 561 = 3 \cdot 11 \cdot 17$, $560 = 40 \cdot 14$에서 $F = 40$이라 하면 $41^2 = 1681 > 561$입니다. $F$를 나누는 소수는 $2$와 $5$이고 $m$은 각각 $280$, $112$입니다. $a = 5$를 봅시다.

$560$은 $2$, $10$, $16$의 배수이므로 [[fermats-little-theorem|페르마의 소정리]]에 의해 $5^{560}$은 법 $3$, $11$, $17$에서 모두 $1$과 합동이고, 따라서 $5^{560} \equiv 1 \pmod{561}$입니다. 법 $17$에서 $5^2 \equiv 8$, $5^4 \equiv -4$, $5^8 \equiv -1$이므로 $5^{280} = (5^8)^{35} \equiv -1$이고, 법 $11$에서 $5^5 \equiv 1$이므로 $5^{112} = 5^{110} \cdot 5^2 \equiv 3$입니다. 그래서 $5^{280}$과 $5^{112}$은 모두 법 $561$에서 $1$과 합동이 아닙니다. 그러나 $561$은 합성수입니다. 실제로 $5^{280} \equiv 1 \pmod 3$이어서 $\gcd(5^{280} - 1, 561)$은 $3$의 배수이고, 포클링턴의 둘째 조건은 성립하지 않습니다.
:::

## 확인 질문

:::check[$F = N - 1$로 두면 (2)는 [[lucas-primality-test|루카스의 소수 판정]]의 (2)와 어떻게 다른가?]
$N^2 > N$이므로 크기 조건은 언제나 성립합니다. 다른 점은 둘입니다. 여기서는 $N - 1$의 소인수 $q$마다 다른 $a$를 써도 되고, 그 대신 $a^m \not\equiv 1 \pmod N$이 아니라 더 센 $\gcd(a^m - 1, N) = 1$을 요구합니다.
:::

:::check[$N$이 $F$에 대하여 포클링턴의 조건을 만족하는데 $N$이 합성수이면, $N$은 적어도 얼마인가?]
$(F + 1)^2$ 이상입니다. (2)의 대우입니다. $N$이 합성수이면 소인수가 겹쳐 세어 둘 이상이고, (1)에 의해 하나하나가 $F + 1$ 이상이라고 보아도 됩니다.
:::
