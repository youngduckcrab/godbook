---
title: 소수 계승은 4의 거듭제곱보다 작다
title_en: The Primorial Is Less Than a Power of Four
aliases: [N# < 4^N, 소수의 곱의 어림, 체비쇼프의 위 어림, primorial bound, Chebyshev bound for the product of primes]
kind: theorem
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: 음이 아닌 정수 m 에 대하여 m + 1 < p ≤ 2m + 1 인 소수는 모두 C(2m + 1, m) 을 나누므로 그 소수들의 ln p 의 합은 ln C(2m + 1, m) ≤ m ln 4 이하이다. 이것으로 N 에 대한 강한 귀납법을 하면 모든 자연수 N 에서 N# < 4ᴺ, 곧 N 이하인 소수 p 에 걸친 ln p 의 합이 N ln 4 보다 작다.
requires: [set, set-operations, finite-set, number-of-elements-is-unique, prime-number, divisibility, well-ordering-principle, even-and-odd, mathematical-induction, strong-induction, prime-power-divisors, factorial, binomial-coefficient, real-number-arithmetic, real-order-axioms, order-properties-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, floor-function, prime-counting, squarefree-number, exponent-of-a-prime-is-additive, legendre-formula-for-factorials, central-binomial-coefficient-bounds, primorial]
proof: full
sources:
  - ref: paker-erdos-bertrand
    loc: 2.2절의 Lemma 2.2 (Chebychev bound) 와 그 증명 (pp.6–7)
    checked: original
    note: "출처의 Lemma 2.2 는 정수 n ≥ 2 에서 n 이하인 소수 전체의 곱이 4ⁿ 이하라는 것이고, 증명은 닐센을 따른 귀납법이다(p.6). n 이 홀수이면 n + 1 이 소수가 아니어서 곱이 그대로이고, n = 2m 다음의 2m + 1 에서는 곱을 p ≤ m + 1 과 m + 1 < p ≤ 2m + 1 의 두 조각으로 나눈다. 뒤 조각은 C(2m + 1, m) 의 분자 (2m + 1)(2m)⋯(m + 2) 에 그 소수들이 모두 있고 분모 m! 에는 없으므로 C(2m + 1, m) 을 나눈다고 하고, C(2m + 1, m) ≤ 2^{2m} 을 쓴다(pp.6–7). 이 항목은 곱 대신 ln 의 합으로 같은 두 조각을 나누고, 나눔은 르장드르 공식으로 그 소수의 지수를 세어 보인다. 출처는 귀납 가정을 2 < k ≤ n 인 k 에 두고 k = m + 1 에 쓰는데, n = 2 이면 m + 1 = 2 는 그 범위 밖이고 기초 단계 n = 2 가 그 자리를 채운다."
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Primorial.lean 의 primorial_add_dvd, primorial_add_le (Primorial.lean:79–90), primorial_lt_four_pow (Primorial.lean:121–139), primorial_le_four_pow (Primorial.lean:141–144)
    checked: original
    note: "출처는 n ≠ 0 이면 n# < 4ⁿ, 모든 n 에서 n# ≤ 4ⁿ 을 진술한다(Primorial.lean:121, 141). 이 항목의 (2)와 같다. 증명은 n 에 대한 강한 귀납법이고, 홀수 2m + 1 에서는, n ≤ m 이면 (m + n)# 이 m#·C(m + n, m) 을 나눈다는 primorial_add_dvd(Primorial.lean:79–87)에서 나온 primorial_add_le(89–90)를 (m + 1, m) 에 써서 (2m + 1)# ≤ (m + 1)#·C(2m + 1, m + 1) = (m + 1)#·C(2m + 1, m) < 4^{m+1}·4^m 으로 하고, 짝수 n + 1 에서는 (n + 1)# = n# 을 쓴다(Primorial.lean:121–139). 이 항목의 (1)이 primorial_add_dvd 의 이 경우를 로그의 부등식으로 쓴 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수, 계승, 이항계수 $C(n, k)$와 소수 계승 $N\#$은 [[prime-number|소수]], [[factorial|계승]], [[binomial-coefficient|이항계수]], [[primorial|소수 계승]]의 것이고, **$n$에서 $p$의 지수**는 [[sum-of-two-squares-theorem|두 제곱수의 합 정리]]의 첫 문단의 것이다. $\operatorname{Pr}(x)$와 소수 위의 합 $\sum_{p \le x}$, $\sum_{x < p \le y}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이다. $0$ 이상인 정수 $k$에 대한 $4^k$는 [[prime-power-divisors|소수의 거듭제곱인 약수]]의 정수의 거듭제곱이고, [[squarefree-number|제곱 인수가 없는 수]]의 (4)에 의해 실수의 거듭제곱과 같은 수이다.

다음이 성립한다.

1. (가운데 구간의 소수) $m$이 $0$ 이상인 정수이고 $p$가 $m + 1 < p \le 2m + 1$인 소수이면 $C(2m + 1, m)$에서 $p$의 지수는 $1$ 이상이다. 또
   $$
   \begin{aligned}
   &\sum_{m + 1 < p \le 2m + 1} \ln p \\
   &\quad \le \ln C(2m + 1, m) \le m \ln 4
   \end{aligned}
   $$
   이다.
2. (소수 계승의 위 어림) 모든 자연수 $N$에서 $N\# < 4^N$이고
   $$
   \ln N\# = \sum_{p \le N} \ln p < N \ln 4
   $$
   이다.
:::

:::english
Primes, factorials, the binomial coefficient $C(n, k)$ and the primorial $N\#$ are as in the entries on prime numbers, the factorial, the binomial coefficient and the primorial, and the **exponent of $p$ in $n$** is as in the first paragraph of the entry on the sum of two squares theorem. $\operatorname{Pr}(x)$ and the sums over primes $\sum_{p \le x}$, $\sum_{x < p \le y}$ are as in the entry on the set and number of primes up to $x$, and $\ln$ is as in the entry on the natural logarithm. For an integer $k \ge 0$, $4^k$ is the integer power of the entry on prime power divisors; by (4) of the entry on squarefree numbers it equals the real power.

The following hold.

1. (Primes in the middle range) If $m$ is an integer with $m \ge 0$ and $p$ is a prime with $m + 1 < p \le 2m + 1$, then the exponent of $p$ in $C(2m + 1, m)$ is at least $1$. Moreover,
   $$
   \begin{aligned}
   &\sum_{m + 1 < p \le 2m + 1} \ln p \\
   &\quad \le \ln C(2m + 1, m) \le m \ln 4.
   \end{aligned}
   $$
2. (Upper bound for the primorial) For every natural number $N$, $N\# < 4^N$ and
   $$
   \ln N\# = \sum_{p \le N} \ln p < N \ln 4.
   $$
:::

## 직관

$C(2m + 1, m) = \dfrac{(2m + 1)(2m) \cdots (m + 2)}{m!}$의 분자에는 $m + 1$보다 크고 $2m + 1$ 이하인 소수가 모두 들어 있고, 분모 $m!$에는 그런 소수가 하나도 없습니다. 그래서 이 소수들의 곱은 $C(2m + 1, m)$ 이하이고, $C(2m + 1, m)$은 $(1 + 1)^{2m+1}$의 전개에서 같은 두 항 가운데 하나라 $4^m$ 이하입니다.

이제 $1$부터 $N$까지의 소수의 곱을 위아래 반으로 나눕니다. $N = 2m + 1$이면 위 반 $m + 1 < p \le 2m + 1$의 몫은 $4^m$ 이하이고, 아래 반 $p \le m + 1$의 몫은 귀납 가정으로 $4^{m+1}$보다 작으므로 둘을 곱하면 $4^{2m+1}$보다 작습니다. $N$이 $4$ 이상인 짝수이면 $N$은 소수가 아니어서 $N - 1$일 때와 곱이 같습니다.

## 증명

:::idea
(1)은 계승 꼴 $m!\,(m + 1)!\,C(2m + 1, m) = (2m + 1)!$과 르장드르 공식으로 지수를 세고, 지수가 $1$ 이상인 소수의 $\ln p$를 모은다. (2)는 $\ln N\# < N \ln 4$에 대한 강한 귀납법으로, 홀수 $N = 2m + 1$에서 (1)과 귀납 가정을 더한다.
:::

:::proof
정수의 계산과 부등식에 관하여 [[prime-number|소수]]의 (Z1)–(Z3)과 [[well-ordering-principle|정렬 원리]]의 (Z5)–(Z7), (L3)을, 정수끼리의 합과 곱이 정수라는 것과 모든 정수가 $2k$나 $2k + 1$ 꼴이라는 것은 [[even-and-odd|짝수와 홀수]]에서 받아들인 사실과 그 항목의 진술을 쓴다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수의 부등식은 실수의 부등식으로 읽어도 같고, 실수의 순서는 그 항목의 번호를 "순서의"로 인용한다. $\ln 4 > 0$이다([[natural-logarithm|자연로그]]의 (3)).

**(1)** $m = 0$이면 $m + 1 < p \le 2m + 1$은 $1 < p \le 1$이 되어 그런 소수가 없으므로 첫 문장은 할 말이 없고, 왼쪽 합은 공집합 위의 합이라 $0$이며([[prime-counting|x 이하인 소수의 집합과 개수]]의 (5)의 (i)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (1)), $C(1, 0) = 1$이므로 가운데와 오른쪽도 $0$이다.

$m \ge 1$이라 하자. $2m + 1 \ge 2$이고 $1 \le m \le 2m$이므로 [[binomial-coefficient|이항계수]]의 (6)(계승 꼴)을 $(2m + 1, m)$에 쓰면
$$
\begin{aligned}
&m! \cdot (m + 1)! \cdot C(2m + 1, m) \\
&\quad = (2m + 1)!
\end{aligned}
$$
이고, 이항계수의 (2)에 의해 $C = C(2m + 1, m)$은 자연수이다. $p$가 $m + 1 < p \le 2m + 1$인 소수라 하자. $m < m + 1 < p$이므로 [[legendre-formula-for-factorials|르장드르 공식]]의 (4)에 의해 $m!$과 $(m + 1)!$에서 $p$의 지수는 $0$이다. 그 항목의 (3)에 의해 $(2m + 1)!$에서 $p$의 지수는 $\lfloor (2m + 1)/p \rfloor$ 이상이고, $1 \le (2m + 1)/p$이므로([[order-properties-of-reals|순서의]] (6)의 (iv)) [[floor-function|바닥 함수]]의 (1)의 (i)에 의해 $1 \le \lfloor (2m + 1)/p \rfloor$이다. [[exponent-of-a-prime-is-additive|곱에서 소수의 지수]]의 (1)에 의해 $(2m + 1)!$에서 $p$의 지수는 $0 + 0 + (C\text{에서 } p\text{의 지수})$이므로, $C$에서 $p$의 지수는 $1$ 이상이다.

이제 $E = \operatorname{Pr}(2m + 1) - \operatorname{Pr}(m + 1)$로 두면, $E$는 $m + 1 < p \le 2m + 1$인 소수 전체의 집합이다(x 이하인 소수의 집합과 개수의 (5)의 (i)). 소수마다 $e_p$를 $C$에서 $p$의 지수라 하자. $p \in E$이면 $e_p \ge 1$이므로, 곱에서 소수의 지수의 (2)의 (iii)에 의해 $C < p$일 수 없고 $p \le C$이다. 따라서 $E \subseteq \operatorname{Pr}(C)$이다. 곱에서 소수의 지수의 (4)의 (i)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (iii)(모든 항 $e_p \ln p$가 $0$ 이상이다), (4)의 (ii)에 의해
$$
\begin{aligned}
\ln C &= \sum_{p \le C} e_p \ln p \ge \sum_{p \in E} e_p \ln p \\
&\ge \sum_{p \in E} \ln p
\end{aligned}
$$
이다. 마지막 부등식은 $p \in E$에서 $e_p \ge 1$이고 $\ln p > 0$이기 때문이다(순서의 (4)의 (iii)). 왼쪽 끝의 합이 진술의 $\sum_{m + 1 < p \le 2m + 1} \ln p$이다.

마지막으로 [[central-binomial-coefficient-bounds|중심 이항계수의 어림]]의 (3)에 의해 $C \le 4^m$이므로, 자연로그의 (3)과 [[laws-of-logarithm|로그의 법칙]]의 (3)에 의해 $\ln C \le \ln(4^m) = m \ln 4$이다.

**(2)** 먼저 $\ln N\# = \sum_{p \le N} \ln p$는 [[primorial|소수 계승]]의 (2)이다. 자연수 $N$에 대한 명제 "$\ln N\# < N \ln 4$"를 $N$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. $N$보다 작은 모든 자연수에서 성립한다고 하자.

- $N = 1$이면 $\ln 1\# = \ln 1 = 0 < \ln 4$이다.
- $N = 2$이면 $\ln 2\# = \ln 2 < \ln 4 < 2 \ln 4$이다(자연로그의 (3)).
- $N \ge 4$가 짝수이면 $2 \mid N$이고 $2 < N$이므로 $N$은 소수가 아니다. 소수 계승의 정의에 의해 $N\# = (N - 1)\#$이고, $N - 1$은 $N$보다 작은 자연수이므로 $\ln N\# = \ln (N - 1)\# < (N - 1) \ln 4 < N \ln 4$이다.
- $N = 2m + 1$이 홀수이고 $N \ge 3$이면 $m \ge 1$이고 $m + 1 < 2m + 1 = N$이다. $\operatorname{Pr}(m + 1) \subseteq \operatorname{Pr}(N)$이므로 x 이하인 소수의 집합과 개수의 (5)의 (ii)와 소수 계승의 (2), 귀납 가정과 (1)에 의해
  $$
  \begin{aligned}
  \ln N\# &= \sum_{p \le m + 1} \ln p \\
  &\quad + \sum_{m + 1 < p \le N} \ln p \\
  &< (m + 1) \ln 4 + m \ln 4 \\
  &= N \ln 4
  \end{aligned}
  $$
  이다(순서의 (2)의 (iv)).

[[even-and-odd|짝수와 홀수]]에 의해 모든 자연수 $N$은 위의 네 경우 가운데 하나이다($N = 2k$이면 $k = 1$이거나 $k \ge 2$이고, $N = 2m + 1$이면 $m = 0$이거나 $m \ge 1$이며 $m = 0$은 $N = 1$이다). 따라서 모든 자연수 $N$에서 $\ln N\# < N \ln 4 = \ln(4^N)$이고, 자연로그의 (3)에 의해 $N\# < 4^N$이다.
:::

## 예시와 반례

:::example[m = 9 에서 가운데 구간]
$m = 9$이면 $10 < p \le 19$인 소수는 $11, 13, 17, 19$이고 그 곱은 $46189$입니다. $C(19, 9) = 92378 = 2 \cdot 46189$이므로 네 소수가 모두 $C(19, 9)$를 나누고, (1)의 부등식은 $46189 \le 92378 \le 4^9 = 262144$를 로그로 쓴 것입니다.
:::

:::example[N = 20 에서 위 어림]
$20\# = 9699690$이고 $4^{20} = 1099511627776$입니다. 로그로는 $\ln 20\# \approx 16.088$, $20 \ln 4 \approx 27.726$이어서 어림에 여유가 꽤 있습니다.
:::

:::counterexample[밑 4를 2로 바꾸면]
(2)의 밑 $4$를 $2$로 바꾼 "$N\# < 2^N$"은 $N = 1, \dots, 6$에서는 참이지만($5\# = 30 < 32$), $N = 7$에서 $7\# = 210 > 128 = 2^7$이어서 거짓입니다. 증명에서 밑 $4$는 $C(2m + 1, m) \le 4^m$에서 왔고, $C(2m + 1, m)$은 $2^m$보다 클 수 있습니다($C(7, 3) = 35 > 8$).
:::

## 확인 질문

:::check[$m = 2$에서 (1)의 세 수는?]
$3 < p \le 5$인 소수는 $5$ 하나이므로 왼쪽은 $\ln 5$이고, $C(5, 2) = 10$이므로 가운데는 $\ln 10$, 오른쪽은 $2 \ln 4 = \ln 16$입니다. $5 \le 10 \le 16$입니다.
:::

:::check[$N = 1, 2, 3$에서 $N\#$과 $4^N$은?]
$1\# = 1 < 4$, $2\# = 2 < 16$, $3\# = 6 < 64$입니다. $N = 3$은 홀수 경우 $m = 1$이고, $\ln 3\# = \ln 2 + \ln 3 < 2 \ln 4 + \ln 4$입니다.
:::
