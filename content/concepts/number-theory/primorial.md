---
title: 소수 계승
title_en: Primorial
aliases: [N#, 소수들의 곱, product of primes up to N, primorial number]
kind: definition
field: number-theory
msc: ["11A41"]
level: undergrad
summary: 자연수 N 에 대하여 N 이하인 소수 전체의 곱 N# 을 N 에 대한 재귀로 정의한다. N# 은 자연수이고, 소수 p 의 지수는 p ≤ N 이면 1, 아니면 0 이며, ln N# 은 N 이하인 소수 p 에 걸친 ln p 의 합이다. N ≤ M 이면 N# 은 M# 을 나눈다.
requires: [function, prime-number, divisibility, divisibility-is-transitive, well-ordering-principle, even-and-odd, mathematical-induction, recursion-theorem, prime-power-divisors, real-number-arithmetic, real-order-axioms, order-properties-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, prime-counting, squarefree-number, exponent-of-a-prime-is-additive]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Primorial.lean 의 primorial (Primorial.lean:36–41), primorial_zero, primorial_one, primorial_two (Primorial.lean:49–53), primorial_dvd_primorial (Primorial.lean:65–66), Nat.Prime.dvd_primorial_iff (Primorial.lean:92–97), squarefree_primorial (Primorial.lean:146–151), Mathlib/NumberTheory/Chebyshev.lean 의 theta_eq_log_primorial (Chebyshev.lean:182–187)
    checked: original
    note: "출처는 n# 을 n 이하인 소수 전체의 곱(range (n + 1) 에서 소수만 골라 곱한 것)으로 정의하고 'n#' 이라는 기호를 파일 안에서만 쓰는 표기로 둔다(Primorial.lean:21–27, 36–41). 0# = 1# = 1, 2# = 2 와 m ≤ n 이면 m# | n# 을 진술한다(Primorial.lean:49–53, 65–66). 뒤의 것은 이 항목의 (3)과 같다. 출처의 정의에는 OEIS A034386 의 표시가 붙어 있다(Primorial.lean:38). 소수 p 에 대하여 p | n# 이 p ≤ n 과 동치라는 Nat.Prime.dvd_primorial_iff 와 n# 이 squarefree 라는 squarefree_primorial 을 합치면 이 항목의 (1)과 같은 내용이 된다. 이 항목은 곱을 유한집합 위의 곱으로 정의하지 않고 N 에 대한 재귀로 정의하며, 자연수 N 에서만 쓴다. Chebyshev.lean 의 theta_eq_log_primorial 은 x 이하인 소수 p 에 걸친 log p 의 합이 log(⌊x⌋#) 라고 진술하며(Chebyshev.lean:182–183), 이 항목의 (2)와 같은 내용이다."
  - ref: mestrovic-infinitude-of-primes-survey
    loc: 1.3절 Sequences arising from Euclid's proof of IP 의 첫 문단 (p.6)
    checked: original
    note: "출처는 소수 p 에 대하여 p 이하인 소수 전체의 곱을 p# 으로 쓰고 primorial number 라 부르며, 자연수 n 에 대하여 2 부터 n 까지의 소수의 곱으로 정의하는 둘째 정의(OEIS A034386)도 있다고 적는다(p.6). 이 항목의 정의는 둘째 정의와 같다(자연수 N 에서만 쓴다)."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수와 나누어떨어짐 $a \mid b$는 [[prime-number|소수]]와 [[divisibility|나누어떨어짐]]의 것이고, **$n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이며 [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]가 그 성질을 진술한다. $\operatorname{Pr}(x)$와 소수 위의 합 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. (K7)에 의해 정수는 실수이다.

**정의.** [[recursion-theorem|재귀 정리]]에 의해, 자연수 $N$에 대한 자연수 $N\#$을 $1\# = 1$로 두고, 자연수 $N$마다 $N + 1$이 소수이면 $(N + 1)\# = N\# \cdot (N + 1)$, 그렇지 않으면 $(N + 1)\# = N\#$으로 정한, 자연수 $N$에서의 값이 $N\#$인 함수 $\mathbb{N} \to \mathbb{N}$이 정확히 하나 있다. $N\#$을 $N$의 **소수 계승**(primorial)이라 한다. 이 기호는 자연수 $N$에서만 쓴다.

다음이 성립한다. 아래에서 $N$은 자연수이다.

1. (소수의 지수) 소수 $p$에 대하여, $N\#$에서 $p$의 지수는 $p \le N$이면 $1$이고 $N < p$이면 $0$이다.
2. (로그) $\ln N\# = \displaystyle\sum_{p \le N} \ln p$이다. $N = 1$이면 양변이 $0$이다.
3. (나눔) $N \le M$인 자연수 $M$에 대하여 $N\# \mid M\#$이다.
:::

:::english
Primes and divisibility $a \mid b$ are as in the entries on prime numbers and divisibility, and the **exponent of $p$ in $n$** is as in the first paragraph of the entry on the sum of two squares theorem; its properties are stated in the entry on the exponent of a prime in a product. $\operatorname{Pr}(x)$ and the sums over primes $\sum_{p \le x}$ are as in the entry on the set and number of primes up to $x$, and $\ln$ is as in the entry on the natural logarithm. By (K7) integers are real numbers.

**Definition.** By the recursion theorem there is exactly one function $\mathbb{N} \to \mathbb{N}$ whose value at a natural number $N$ is written $N\#$, with $1\# = 1$ and, for each natural number $N$, $(N + 1)\# = N\# \cdot (N + 1)$ if $N + 1$ is prime and $(N + 1)\# = N\#$ otherwise. $N\#$ is called the **primorial** of $N$. This notation is used only for natural numbers $N$.

The following hold. Below, $N$ is a natural number.

1. (Exponents of primes) For a prime $p$, the exponent of $p$ in $N\#$ is $1$ if $p \le N$ and $0$ if $N < p$.
2. (Logarithm) $\ln N\# = \displaystyle\sum_{p \le N} \ln p$. If $N = 1$, both sides are $0$.
3. (Divisibility) If $M$ is a natural number with $N \le M$, then $N\# \mid M\#$.
:::

## 직관

$N\#$은 $N$ 이하인 소수를 모두 곱한 수입니다. $1, 2, \dots, N$을 차례로 지나며 소수를 만날 때만 곱해 나가는 것이 재귀의 뜻이고, 그래서 계승 $N!$과 닮은 이름이 붙었습니다. 각 소수가 꼭 한 번씩 곱해지므로 $N\#$을 소인수분해하면 모든 지수가 $1$이고, 로그를 취하면 곱이 합으로 바뀌어 $\ln N\#$은 $N$ 이하인 소수의 로그를 더한 것입니다. 다음 단원부터는 곱 $N\#$보다 이 로그의 합을 주로 씁니다.

## 증명

:::idea
(1)과 (3)은 $N$에 대한 귀납법이다. (2)는 (1)과 곱에서 소수의 지수의 (4)의 (ii)에서 바로 나온다.
:::

:::proof
정수의 계산과 부등식에 관하여 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7), (L3)을, 정수끼리의 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실을 쓴다.

**정의.** 재귀 정리를 $X = \mathbb{N}$, $a = 1$과, $g(N, m)$을 $N + 1$이 소수이면 $m(N + 1)$, 아니면 $m$으로 정한 함수 $g : \mathbb{N} \times \mathbb{N} \to \mathbb{N}$에 쓴 것이다. 자연수끼리의 곱은 자연수이므로 $g$의 값은 $\mathbb{N}$에 있다.

**(1)** $N$에 대한 [[mathematical-induction|수학적 귀납법]]으로 보인다. $N = 1$이면 $1\# = 1$이고, [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (2)의 (i)에 의해 $1$에서 모든 소수의 지수는 $0$이며, 소수는 $2$ 이상이므로 모든 소수 $p$가 $1 < p$이다.

$N$에서 성립한다고 하고 $p$를 소수라 하자. $N + 1$이 소수이면 $(N + 1)\# = N\# \cdot (N + 1)$이므로, 곱에서 소수의 지수의 (1)에 의해 $(N + 1)\#$에서 $p$의 지수는 $N\#$에서의 지수와 $N + 1$에서의 지수의 합이다. 그 항목의 (2)의 (i)($k = 1$)에 의해 $N + 1$에서 $p$의 지수는 $p = N + 1$이면 $1$이고 아니면 $0$이다. 경우를 나누면
- $p \le N$이면 $p \ne N + 1$이므로 합은 $1 + 0 = 1$이고,
- $p = N + 1$이면 $N < p$이므로 합은 $0 + 1 = 1$이며,
- $N + 1 < p$이면 합은 $0 + 0 = 0$이다.

(Z1), (Z5)에 의해 $p \le N + 1$인 것은 정확히 $p \le N$이거나 $p = N + 1$일 때이므로, 세 경우 모두 진술과 같다. $N + 1$이 소수가 아니면 $(N + 1)\# = N\#$이고, 소수 $p$는 $N + 1$과 다르므로 $p \le N + 1$인 것은 정확히 $p \le N$일 때이다. 따라서 이때도 진술이 성립한다.

**(2)** (1)에 의해 $N\#$에서 지수가 $1$ 이상인 소수는 모두 $N$ 이하이므로, 곱에서 소수의 지수의 (4)의 (ii)를 $x = N$에 쓰면 $\ln N\# = \sum_{p \le N} e_p \ln p$이다. 여기서 $e_p$는 $N\#$에서 $p$의 지수이고, $p \le N$이면 (1)에 의해 $e_p = 1$이다. 따라서 [[sum-over-a-finite-set|유한집합 위의 합]]의 정의에서 항이 같으므로 $\ln N\# = \sum_{p \le N} \ln p$이다. $N = 1$이면 $\ln 1 = 0$이고([[natural-logarithm|자연로그]]의 (1)) [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (i)에 의해 오른쪽도 $0$이다.

**(3)** 모든 자연수 $K$에서 $K\# \mid (K + 1)\#$이다. $(K + 1)\#$은 $K\# \cdot (K + 1)$이거나 $K\# \cdot 1$이기 때문이다. $M = N + j$($j \ge 0$)로 쓰고 $j$에 대한 귀납법을 쓰면, $j = 0$이면 $N\# \mid N\#$이고, $N\# \mid (N + j)\#$이면 [[divisibility-is-transitive|나누어떨어짐의 추이성]]에 의해 $N\# \mid (N + j + 1)\#$이다.
:::

## 예시와 반례

:::example[N = 1 부터 20 까지의 소수 계승]
재귀를 따라가면 $1\# = 1$, $2\# = 2$, $3\# = 4\# = 6$, $5\# = 6\# = 30$, $7\# = 8\# = 9\# = 10\# = 210$, $11\# = 12\# = 2310$, $13\# = \dots = 16\# = 30030$, $17\# = 18\# = 510510$, $19\# = 20\# = 9699690$입니다. 값이 바뀌는 것은 $N$이 소수일 때뿐입니다. 예를 들어 $210 = 2 \cdot 3 \cdot 5 \cdot 7$이어서 (1)에 맞게 $7$ 이하인 소수의 지수가 모두 $1$이고, (2)에 의해 $\ln 210 = \ln 2 + \ln 3 + \ln 5 + \ln 7$입니다.
:::

:::counterexample[소수 계승은 계승이 아니다]
$N\#$은 $N!$과 다릅니다. $4\# = 6$이지만 $4! = 24$이고, $N \ge 4$이면 $N!$에서 $2$의 지수가 $2$ 이상인데 $N\#$에서 $2$의 지수는 (1)에 의해 $1$이므로 $N\# \ne N!$입니다. 두 수가 같은 것은 $N = 1, 2, 3$일 때뿐입니다($1! = 1$, $2! = 2$, $3! = 6$).
:::

## 확인 질문

:::check[$N\#$과 $(N + 1)\#$이 같은 것은 언제인가?]
정의에 의해 $N + 1$이 소수가 아닐 때이고, 그때만입니다. $N + 1$이 소수이면 $(N + 1)\# = N\# \cdot (N + 1)$이고 $N + 1 \ge 2$, $N\# \ge 1$이므로 $(N + 1)\# > N\#$입니다. 예를 들어 $N$이 $3$ 이상인 홀수이면 $N + 1$은 $2$보다 큰 짝수라 소수가 아니므로 $(N + 1)\# = N\#$입니다.
:::

:::check[$30030$에서 $13$의 지수와 $17$의 지수는?]
$30030 = 13\#$이므로 (1)에 의해 $13$의 지수는 $1$이고 $17$의 지수는 $0$입니다. 실제로 $30030 = 2 \cdot 3 \cdot 5 \cdot 7 \cdot 11 \cdot 13$입니다.
:::
