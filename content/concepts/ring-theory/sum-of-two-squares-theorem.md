---
title: 두 제곱수의 합 정리
title_en: The Sum of Two Squares Theorem
aliases: [두 제곱수의 합으로 쓰이는 자연수, 소인수의 지수로 본 두 제곱수의 합, sum of two squares theorem, "n = x² + y²"]
kind: theorem
field: ring-theory
msc: ["11E25", "11A41"]
level: undergrad
summary: 자연수 n 이 두 제곱수의 합인 것은 정확히 4 로 나눈 나머지가 3 인 모든 소수 p 에 대하여 n 에서 p 의 지수가 짝수일 때이다. 두 방향 모두 n 에 대한 강한 귀납으로, 앞 방향은 p | x² + y² 이면 p 가 x 와 y 를 나눈다는 것으로, 뒤 방향은 페르마의 두 제곱수 정리와 두 제곱수의 합의 곱으로 증명한다.
requires: [divisibility, prime-number, well-ordering-principle, even-and-odd, integer-cancellation, congruence-modulo-n, strong-induction, euclids-lemma, prime-power-divisors, legendre-symbol-of-minus-one, sum-of-two-squares-obstruction, ring, integral-domain, gaussian-integers, norm-of-gaussian-integer, sum-of-two-squares-for-primes, product-of-sums-of-two-squares]
proof: full
sources:
  - ref: stein-elementary-number-theory
    loc: "5.7절 Sums of Two Squares, Theorem 5.7.1 과 그 뒤의 예 (p.117), SAGE Example 5.7.2 (p.118), Theorem 5.7.1 (⇒) 의 증명과 (⇐) 의 준비 (p.119); 5.8절 Exercises 5.9 (p.122); Answers and Hints, Chapter 5 의 9 (p.153)"
    checked: original
    note: "출처 Theorem 5.7.1(p.117)은 'A positive integer n is a sum of two squares if and only if all prime factors of p | n such that p ≡ 3 (mod 4) have even exponent in the prime factorization of n' 이라고 진술하며, 이 항목의 (2)와 같은 내용이다. 출처는 지수를 소인수분해에서 읽고, 이 항목은 prime-power-divisors 의 (5)의 하나뿐인 r 로 정의한다. 출처의 (⇒) 의 증명(p.119)은 d = gcd(x, y) 로 나누어 원시 표현을 만들고 Lemma 5.7.4 를 쓴다. 이 항목은 gcd 를 쓰지 않고, p | x² + y² 이면 p | x, p | y 라는 sum-of-two-squares-obstruction (1)로 p² 을 떼어 내는 n 에 대한 강한 귀납으로 한다. 출처는 (⇐) 를 n = n₁²n₂ 로 쓰고 등식 (5.7.1)과 'p ≡ 1 (mod 4) 인 소수는 두 제곱수의 합' 으로 줄이며(p.119), 이 항목은 n 의 소인수 하나를 떼어 내는 강한 귀납으로 한다. 출처의 Answers and Hints 의 Chapter 5 의 9(p.153)는 ord_p 라는 기호로 지수를 쓴다. 예시 '$2 \\cdot 3^2 \\cdot 7^2 \\cdot 13 = 11466$' 은 출처가 Theorem 5.7.1 뒤(p.117)에서 2 · 3⁴ · 5 · 7² · 13 이 두 제곱수의 합이라고 하는 것과 같은 발상이며, 출처 SAGE Example 5.7.2(p.118)는 그 수의 표현 (189, 693) 을 계산한다. 반례 '$4$로 나눈 나머지가 $1$인 $3^3 \\cdot 7 \\cdot 13$' 은 2001 이 3 으로 나누어떨어지고 9 로는 나누어떨어지지 않아 두 제곱수의 합이 아니라고 하는 것과 같은 발상이다. 확인 질문 '$2^5 \\cdot 11^2$은 두 제곱수의 합인가?' 도 앞의 2 · 3⁴ · 5 · 7² · 13 과 같은 발상이고, 확인 질문 '$1$부터 $20$까지의 자연수 가운데 두 제곱수의 합이 아닌 것은?' 의 답에 든 7 은 출처가 p.117 에서 두 제곱수의 합이 아니라고 하는 수이다. 연습문제 5.9(p.122)는 유리수의 두 제곱의 합인 자연수가 정수의 두 제곱의 합임을 보이라 하고, 그 답(p.153)이 이 정리를 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 11 + 13i 와 221 의 분해를 다시 계산하고 Judson 에서 가우스 정수의 기약원 분류 진술을 검색으로 찾아보았으며 n = 1 경계를 따졌다."
added: 2026-12-03
---

:::statement
"두 제곱수의 합"은 [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 정의이고, 합동 $a \equiv b \pmod n$은 [[congruence-modulo-n|합동]]의 것이다.

**$n$에서 $p$의 지수.** $p$가 [[prime-number|소수]]이고 $n$이 자연수이면, [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 (5)에 의해 $n = p^r \cdot m$, $p \nmid m$인 $0$ 이상인 정수 $r$과 자연수 $m$의 쌍 $(r, m)$이 정확히 하나 있다. 이 $r$을 **$n$에서 $p$의 지수**라 한다. 기호는 두지 않는다. 그 (5)에 의해 $p \mid n$인 것은 정확히 $n$에서 $p$의 지수가 $1$ 이상일 때이다.

1. (지수의 계산) $p$가 소수, $m$이 자연수이고 $r$이 $m$에서 $p$의 지수라 하자.
   - (i) $q$가 $p$와 다른 소수이면 $qm$에서 $p$의 지수는 $r$이다.
   - (ii) $pm$에서 $p$의 지수는 $r + 1$이고, $p^2 m$에서 $p$의 지수는 $r + 2$이다.
2. (두 제곱수의 합 정리) 자연수 $n$이 두 제곱수의 합인 것은 정확히 $p \equiv 3 \pmod 4$인 모든 소수 $p$에 대하여 $n$에서 $p$의 지수가 짝수일 때이다.
:::

:::english
"Sum of two squares" is the definition in the entry on Fermat's theorem on sums of two squares, and the congruence $a \equiv b \pmod n$ is that of the entry on congruences.

**The exponent of $p$ in $n$.** If $p$ is a prime and $n$ is a natural number, then by item (5) of the entry on prime powers and their divisors there is exactly one pair $(r, m)$ of an integer $r \ge 0$ and a natural number $m$ with $n = p^r \cdot m$ and $p \nmid m$. This $r$ is called the **exponent of $p$ in $n$**. No symbol is introduced for it. By that item (5), $p \mid n$ if and only if the exponent of $p$ in $n$ is at least $1$.

1. (Computing exponents) Let $p$ be a prime, $m$ a natural number, and $r$ the exponent of $p$ in $m$.
   - (i) If $q$ is a prime different from $p$, then the exponent of $p$ in $qm$ is $r$.
   - (ii) The exponent of $p$ in $pm$ is $r + 1$, and the exponent of $p$ in $p^2 m$ is $r + 2$.
2. (Sum of two squares theorem) A natural number $n$ is a sum of two squares if and only if, for every prime $p$ with $p \equiv 3 \pmod 4$, the exponent of $p$ in $n$ is even.
:::

## 직관

[[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]는 소수에 대한 답입니다. 이 정리는 그것을 모든 자연수로 넓힙니다. 재료는 둘입니다.

- 두 제곱수의 합끼리 곱해도 두 제곱수의 합입니다([[product-of-sums-of-two-squares|두 제곱수의 합의 곱]]). 그래서 $2$와 $4$로 나눈 나머지가 $1$인 소수들, 그리고 어떤 정수의 제곱을 마음대로 곱해도 두 제곱수의 합으로 남습니다.
- $4$로 나눈 나머지가 $3$인 소수 $p$가 $x^2 + y^2$을 나누면 $p$는 $x$와 $y$를 모두 나눕니다([[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (1)). 그래서 $p$는 언제나 $p^2$씩 짝지어 빠져나가고, $n$에 홀수 번 들어 있으면 마지막에 한 번이 남아 어긋납니다.

예를 들어 $117 = 3^2 \cdot 13 = 6^2 + 9^2$에서는 $3$이 두 번 들어 있고, $13 = 2^2 + 3^2$에 $3^2$을 곱한 것입니다. $39 = 3 \cdot 13$에서는 $3$이 한 번만 들어 있으므로 두 제곱수의 합이 아닙니다.

정리는 자연수에 대한 것입니다. $0 = 0^2 + 0^2$은 두 제곱수의 합이지만 $0$에는 지수를 정하지 않았고, 음의 정수는 두 제곱수의 합의 (3)에 의해 두 제곱수의 합이 아닙니다. $p = 2$의 지수는 아무래도 됩니다. $2 = 1^2 + 1^2$이므로 $2$는 몇 번 곱해도 됩니다.

## 증명

:::idea
두 방향 모두 $n$에 대한 강한 귀납이다. 앞 방향에서 $n = x^2 + y^2$이고 $p \equiv 3 \pmod 4$인 소수 $p$가 $n$을 나누면, $p$가 $x$와 $y$를 나누므로 $n = p^2 n'$이고 $n'$도 두 제곱수의 합이다. 귀납 가정으로 $n'$에서 $p$의 지수가 짝수이고, $n$에서의 지수는 그보다 $2$ 크다. 뒤 방향에서는 $n$의 가장 작은 $2$ 이상의 약수 $q$가 소수임을 쓴다. $q \equiv 3 \pmod 4$가 아니면 $n = qm$에서 $m$이 조건을 만족하므로 귀납 가정과 두 제곱수의 합의 곱을, $q \equiv 3 \pmod 4$이면 지수가 $2$ 이상이므로 $n = q^2 m'$에 귀납 가정을 쓴다.
:::

:::hint
(1)의 (i)에서 $m = p^r m''$, $p \nmid m''$이면 $qm = p^r (qm'')$입니다. $p \nmid qm''$을 [[euclids-lemma|유클리드 보조정리]]로 보이면 (5)의 쌍이 하나뿐이라는 것으로 끝납니다.
:::

:::hint
뒤 방향에서 $q \equiv 3 \pmod 4$이면, $n$에서 $q$의 지수 $r$은 짝수이고 $q \mid n$이므로 $r \ge 1$입니다. 짝수인 $r \ge 1$은 $r \ge 2$입니다.
:::

:::proof
**쓰는 사실.** 정수의 순서는 [[prime-number|소수]]의 (Z1)–(Z4)와 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z8), (L1), (L2)를, 정수의 계산 법칙은 정렬 원리의 진술에서 받아들인 것을, 정수끼리의 합·곱이 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다는 아니라는 것은 [[even-and-odd|짝수와 홀수]]의 것을 쓴다. "거듭제곱의 ($k$)"는 [[prime-power-divisors|소수의 거듭제곱과 그 약수]]의 ($k$)이고, "두 제곱수의 합의 ($k$)"는 [[product-of-sums-of-two-squares|두 제곱수의 합의 곱]]의 ($k$)이다. 거듭제곱의 (1)의 (i), (ii)에 의해 $p^1 = p$, $p^2 = p \cdot p$, $p^{j+k} = p^j p^k$이다.

**보조 사실 (가).** *소수 $p$, $q$에 대하여 $p \mid q$이면 $p = q$이다.* $p$는 $q$의 양의 약수이고 $p \ne 1$이므로 소수의 정의에 의해 $p = q$이다.

**보조 사실 (나).** *모든 소수 $q$에 대하여 "$q = 2$", "$q \equiv 1 \pmod 4$", "$q \equiv 3 \pmod 4$" 가운데 정확히 하나가 성립한다.* $2 \equiv 1 \pmod 4$이면 $4 \mid 1$이고, $2 \equiv 3 \pmod 4$이면 $4 \mid -1$이므로 $4 \mid 1$이다. 어느 쪽이든 $4$가 $1$의 양의 약수가 되어 소수의 진술에 의해 $4 \le 1$이므로 (L1)과 어긋난다. $q \ne 2$이면 $q$는 짝수가 아니다. $q = 2c$이면 $2 \mid q$이고 보조 사실 (가)에 의해 $q = 2$이기 때문이다. 따라서 $q$는 홀수인 소수이고, [[legendre-symbol-of-minus-one|−1의 르장드르 기호]]의 (3)에 의해 $q \equiv 1 \pmod 4$와 $q \equiv 3 \pmod 4$ 가운데 정확히 하나가 성립한다.

**보조 사실 (다).** *$n \ge 2$인 정수 $n$에는 $q \mid n$인 소수 $q$가 있다.* $B = \{d \in \mathbb{Z} : d \ge 2,\ d \mid n\}$은 $n$을 원소로 가지므로 정렬 원리에 의해 최소 원소 $q$를 갖는다. $q$가 소수가 아니면 [[integral-domain|영인자와 정역]]의 (3)의 (i)에 의해 $q = dc$이고 $1 < d < q$, $1 < c < q$인 정수 $d$, $c$가 있다. $n = qe$인 정수 $e$에 대해 $n = d(ce)$이므로 $d \in B$이고 $d < q$여서 최소성과 어긋난다. 따라서 $q$는 소수이다.

**1.** 거듭제곱의 (5)에 의해 $m = p^r m''$, $p \nmid m''$인 자연수 $m''$이 있다.

(i) $qm = q(p^r m'') = p^r (qm'')$이고 $qm''$은 자연수이다. $p \mid qm''$이라 하면 [[euclids-lemma|유클리드 보조정리]]의 (1)에 의해 $p \mid q$이거나 $p \mid m''$이다. 앞의 경우 보조 사실 (가)에 의해 $p = q$가 되어 $q \ne p$와 어긋나고, 뒤의 경우는 $p \nmid m''$과 어긋난다. 따라서 $p \nmid qm''$이고, $(r, qm'')$은 $qm$에 대한 거듭제곱의 (5)의 쌍이다. 그 쌍은 하나뿐이므로 $qm$에서 $p$의 지수는 $r$이다.

(ii) $pm = p \cdot p^r m'' = p^{r+1} m''$이고 $p \nmid m''$이므로, 거듭제곱의 (5)의 쌍이 하나뿐이라는 것에 의해 $pm$에서 $p$의 지수는 $r + 1$이다. $p^2 m = p(pm)$이므로 같은 이유로 $p^2 m$에서 $p$의 지수는 $(r + 1) + 1 = r + 2$이다.

**2의 앞 방향.** 자연수 $n$마다 명제 $S_n$을 "$n$이 두 제곱수의 합이면, $p \equiv 3 \pmod 4$인 모든 소수 $p$에 대하여 $n$에서 $p$의 지수가 짝수이다"로 두고 [[strong-induction|강한 귀납법]]($m = 1$, $r = 0$)으로 보인다.

기초 단계: 소수 $p$에 대해 $p \mid 1$이면 $p$가 $1$의 양의 약수가 되어 $p \le 1$이므로 $p \nmid 1$이다. 거듭제곱의 (5)에 의해 $1$에서 $p$의 지수는 $0$이고, $0 = 2 \cdot 0$은 짝수이다. 따라서 $S_1$이 참이다.

귀납 단계: $k \ge 1$이고 $S_1, \dots, S_k$가 참이라 하자. $n = k + 1 = x^2 + y^2$인 정수 $x$, $y$가 있고, $p$가 $p \equiv 3 \pmod 4$인 소수라 하자. $p \nmid n$이면 $n$에서 $p$의 지수는 $0$이므로 짝수이다. $p \mid n$이라 하자. [[sum-of-two-squares-obstruction|두 제곱수의 합과 4k + 3 꼴의 소수]]의 (1)에 의해 $p \mid x$이고 $p \mid y$이므로 $x = px'$, $y = py'$인 정수 $x'$, $y'$이 있고,
$$
n = p^2 (x'^2 + y'^2)
$$
이다. $n' = x'^2 + y'^2$이라 하자. 두 제곱수의 합의 (3)에 의해 $n' \ge 0$이고, $n' = 0$이면 $n = 0$이 되어 어긋나므로 $n' \ge 1$이다. $p^2 \ge 4$이므로 (Z3)에 의해 $n = p^2 n' \ge 4n' > n'$이고, $1 \le n' \le k$이다. $n'$은 두 제곱수의 합이므로 귀납 가정 $S_{n'}$에 의해 $n'$에서 $p$의 지수 $r'$은 짝수이다. (1)의 (ii)에 의해 $n = p^2 n'$에서 $p$의 지수는 $r' + 2$이고, $r' = 2s$이면 $r' + 2 = 2(s + 1)$이므로 짝수이다. 따라서 $S_{k+1}$이 참이다.

**2의 뒤 방향.** 자연수 $n$마다 명제 $T_n$을 "$p \equiv 3 \pmod 4$인 모든 소수 $p$에 대하여 $n$에서 $p$의 지수가 짝수이면, $n$은 두 제곱수의 합이다"로 두고 강한 귀납법($m = 1$, $r = 0$)으로 보인다.

기초 단계: $1 = 1^2 + 0^2$이므로 $T_1$이 참이다.

귀납 단계: $k \ge 1$이고 $T_1, \dots, T_k$가 참이라 하자. $n = k + 1 \ge 2$가 $T_n$의 가정을 만족한다고 하자. 보조 사실 (다)에 의해 $q \mid n$인 소수 $q$가 있다. 보조 사실 (나)에 의해 다음 두 경우가 있다.

$q = 2$이거나 $q \equiv 1 \pmod 4$인 경우: $n = qm$인 정수 $m$이 있다. $n > 0$, $q > 0$이므로 (Z2)에 의해 $m > 0$이고, $q \ge 2$이므로 (Z3)에 의해 $n = qm \ge 2m > m$이어서 $1 \le m \le k$이다. 보조 사실 (나)에 의해 $q \not\equiv 3 \pmod 4$이므로, $p \equiv 3 \pmod 4$인 소수 $p$는 $q$와 다르고, (1)의 (i)에 의해 $m$에서 $p$의 지수는 $n = qm$에서 $p$의 지수와 같아 짝수이다. 귀납 가정 $T_m$에 의해 $m$은 두 제곱수의 합이다. [[sum-of-two-squares-for-primes|페르마의 두 제곱수 정리]]의 (1)의 (ii)⇒(i)에 의해 $q$도 두 제곱수의 합이므로, 두 제곱수의 합의 (1)에 의해 $n = qm$은 두 제곱수의 합이다.

$q \equiv 3 \pmod 4$인 경우: $n$에서 $q$의 지수를 $r$이라 하면 가정에 의해 $r$은 짝수이고, $q \mid n$이므로 $r \ge 1$이다. $r = 2s$이면 $2s \ge 1$이므로 $s \ge 1$이고(그렇지 않으면 $s \le 0$이어서 $2s \le 0$), $r \ge 2$이다. 거듭제곱의 (5)에 의해 $n = q^r m''$, $q \nmid m''$인 자연수 $m''$이 있고, $m' = q^{r-2} m''$으로 두면 $n = q^2 m'$이다. $m'$은 자연수이고, $q^2 \ge 4$이므로 $n \ge 4m' > m'$이어서 $1 \le m' \le k$이다. 거듭제곱의 (5)의 쌍이 하나뿐이므로 $m'$에서 $q$의 지수는 $r - 2 = 2(s - 1)$이고 짝수이다. $p \equiv 3 \pmod 4$이고 $p \ne q$인 소수 $p$에 대해서는, $n = q(qm')$이므로 (1)의 (i)을 두 번 쓰면 $n$, $qm'$, $m'$에서 $p$의 지수가 모두 같아 짝수이다. 따라서 $m'$은 $T_{m'}$의 가정을 만족하고, 귀납 가정에 의해 두 제곱수의 합이다. 두 제곱수의 합의 (2)에 의해 $n = q^2 m'$은 두 제곱수의 합이다.

어느 경우든 $T_{k+1}$이 참이다. $\blacksquare$
:::

## 예시와 반례

:::example[$2 \cdot 3^2 \cdot 7^2 \cdot 13 = 11466$]
$4$로 나눈 나머지가 $3$인 소인수는 $3$과 $7$이고, $11466$에서 둘의 지수는 모두 $2$입니다. (2)에 의해 $11466$은 두 제곱수의 합입니다. 증명을 따라 표현을 만들면, $2 = 1^2 + 1^2$, $13 = 2^2 + 3^2$에서 두 제곱수의 합의 (1)의 등식으로
$$
\begin{aligned}
26 &= (1 \cdot 2 - 1 \cdot 3)^2 + (1 \cdot 3 + 1 \cdot 2)^2 \\
&= (-1)^2 + 5^2
\end{aligned}
$$
이고, $(3 \cdot 7)^2 = 441$을 곱하면 두 제곱수의 합의 (2)에 의해
$$
\begin{aligned}
11466 &= 441 \cdot 26 \\
&= (-21)^2 + 105^2
\end{aligned}
$$
입니다. 실제로 $441 + 11025 = 11466$입니다.
:::

:::counterexample[$4$로 나눈 나머지가 $1$인 $3^3 \cdot 7 \cdot 13$]
$n = 3^3 \cdot 7 \cdot 13 = 2457 = 4 \cdot 614 + 1$이므로 $n \equiv 1 \pmod 4$이고, [[product-of-sums-of-two-squares|두 제곱수의 합의 곱]]의 (3)으로는 걸러지지 않습니다. 그러나 $n$에서 $3$의 지수는 $3$이고 $7$의 지수는 $1$로 홀수이므로 (2)에 의해 $n$은 두 제곱수의 합이 아닙니다. 나머지가 $3$인 소수가 둘이고 각각 홀수 번 들어 있어서, 그 둘의 곱 $21$의 나머지는 $1$이 됩니다.
:::

## 확인 질문

:::check[$2^5 \cdot 11^2$은 두 제곱수의 합인가?]
그렇습니다. $4$로 나눈 나머지가 $3$인 소인수는 $11$뿐이고 그 지수는 $2$이므로 (2)에 의해 두 제곱수의 합입니다. 실제로 $2^5 = 32 = 4^2 + 4^2$이고 두 제곱수의 합의 (2)에 $k = 11$을 넣으면 $2^5 \cdot 11^2 = 3872 = 44^2 + 44^2$입니다.
:::

:::check[$1$부터 $20$까지의 자연수 가운데 두 제곱수의 합이 아닌 것은?]
(2)에 의해 $4$로 나눈 나머지가 $3$인 소수 $3$, $7$, $11$, $19$ 가운데 하나가 홀수 번 들어 있는 수입니다. $3, 6, 7, 11, 12, 14, 15, 19$입니다. 예를 들어 $12 = 2^2 \cdot 3$에서 $3$의 지수는 $1$이고, $18 = 2 \cdot 3^2 = 3^2 + 3^2$에서 $3$의 지수는 $2$입니다.
:::
