---
title: 체비쇼프 함수 ϑ
title_en: The Chebyshev Function ϑ
aliases: [체비쇼프의 세타 함수, 소수의 로그의 합, Chebyshev theta function, first Chebyshev function]
kind: definition
field: number-theory
msc: ["11N05", "11A41"]
level: undergrad
summary: 실수 x 에 대하여 x 이하인 소수 p 에 걸친 ln p 의 합을 ϑ(x) 로 쓴다. ϑ(x) = ϑ(⌊x⌋) 이고 x < 2 이면 0 이며, 0 이상이고 증가하는 함수이다. 자연수 N 에서 ϑ(N) = ln N# 이고, 소수 계승의 위 어림에 의해 x ≥ 0 이면 ϑ(x) ≤ x ln 4 이다.
requires: [set, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, floor-function, prime-counting, primorial, primorial-at-most-four-to-the-n]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Chebyshev.lean 의 머리 주석 (Chebyshev.lean:18–47), theta 의 정의 (Chebyshev.lean:75–80), theta_nonneg (84), theta_eq_zero_of_lt_two (133), theta_eq_zero_iff (142), theta_eq_theta_coe_floor (164), theta_mono (176), theta_eq_log_primorial (182–187), theta_le_log4_mul_x (189–197)
    checked: original
    note: "출처는 실수 x 에서 θ x 를 x 이하인 소수 p 에 걸친 log p 의 합으로 정의하고(Chebyshev.lean:75–77), 0 이상, x < 2 이면 0, θ x = θ ⌊x⌋, 단조, θ x = log(⌊x⌋ 의 소수 계승), x ≥ 0 이면 θ x ≤ log 4 · x 를 진술한다. 이 항목의 (1), (2), (4)와 (5)의 (i)이 이 여섯과 같은 내용이다. 마지막 것의 주석은 'Chebyshev's upper bound' 이고(189), 증명은 소수 계승 ≤ 4^⌊x⌋ 과 ⌊x⌋ ≤ x 이다(190–197). theta_eq_zero_iff 는 θ x = 0 이 x < 2 와 동치라고 진술하며(142행), (1)의 둘째 문장과 그 역이다. 출처는 이 함수를 θ 로 쓰고, 이 사이트는 ϑ 로 쓴다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인"
added: 2026-12-15
---

:::statement
소수와 $\operatorname{Pr}(x)$, 소수 위의 합 $\sum_{p \le x}$, $\sum_{x < p \le y}$는 [[prime-number|소수]]와 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이며, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이다. 소수 계승 $N\#$은 [[primorial|소수 계승]]의 것이다.

**정의.** 실수 $x$에 대하여
$$
\vartheta(x) = \sum_{p \le x} \ln p
$$
로 둔다. 소수 $p$는 $2$ 이상이므로 $\ln p$는 실수이고, [[prime-counting|x 이하인 소수의 집합과 개수]]의 (1)에 의해 $\operatorname{Pr}(x)$는 유한집합이어서 이 합이 정해진다. 함수 $\vartheta : \mathbb{R} \to \mathbb{R}$를 **체비쇼프 함수**(Chebyshev function) $\vartheta$라 한다.

다음이 성립한다. 아래에서 $x$, $y$는 실수이다.

1. (바닥과 작은 수) $\vartheta(x) = \vartheta(\lfloor x \rfloor)$이다. $x < 2$이면 $\vartheta(x) = 0$이다.
2. (부호와 단조성) $0 \le \vartheta(x)$이다. $x \le y$이면
   $$
   \vartheta(y) - \vartheta(x) = \sum_{x < p \le y} \ln p \ge 0
   $$
   이고, 따라서 $\vartheta(x) \le \vartheta(y)$이다.
3. (한 칸씩) $n \ge 2$인 정수 $n$에 대하여 $\vartheta(n) - \vartheta(n - 1)$은 $n$이 소수이면 $\ln n$이고, 그렇지 않으면 $0$이다.
4. (소수 계승) 자연수 $N$에 대하여 $\vartheta(N) = \ln N\#$이다. $x \ge 1$이면 $\vartheta(x) = \ln \lfloor x \rfloor\#$이다.
5. (위 어림)
   - (i) $x \ge 0$이면 $\vartheta(x) \le x \ln 4$이다.
   - (ii) $x > 0$이면 $\vartheta(x) < x \ln 4$이다.
:::

:::english
Primes, $\operatorname{Pr}(x)$ and the sums over primes $\sum_{p \le x}$, $\sum_{x < p \le y}$ are as in the entries on prime numbers and on the set and number of primes up to $x$; $\ln$ is as in the entry on the natural logarithm, and the floor $\lfloor x \rfloor$ is as in the entry on the floor function. The primorial $N\#$ is as in the entry on the primorial.

**Definition.** For a real number $x$, let
$$
\vartheta(x) = \sum_{p \le x} \ln p.
$$
Since every prime $p$ is at least $2$, $\ln p$ is a real number, and by (1) of the entry on the set and number of primes up to $x$ the set $\operatorname{Pr}(x)$ is finite, so the sum is defined. The function $\vartheta : \mathbb{R} \to \mathbb{R}$ is called the **Chebyshev function** $\vartheta$.

The following hold, where $x$, $y$ are real numbers.

1. (Floor and small arguments) $\vartheta(x) = \vartheta(\lfloor x \rfloor)$. If $x < 2$, then $\vartheta(x) = 0$.
2. (Sign and monotonicity) $0 \le \vartheta(x)$. If $x \le y$, then
   $$
   \vartheta(y) - \vartheta(x) = \sum_{x < p \le y} \ln p \ge 0,
   $$
   and hence $\vartheta(x) \le \vartheta(y)$.
3. (One step at a time) For an integer $n \ge 2$, $\vartheta(n) - \vartheta(n - 1)$ equals $\ln n$ if $n$ is prime and $0$ otherwise.
4. (Primorial) For a natural number $N$, $\vartheta(N) = \ln N\#$. If $x \ge 1$, then $\vartheta(x) = \ln \lfloor x \rfloor\#$.
5. (Upper bound)
   - (i) If $x \ge 0$, then $\vartheta(x) \le x \ln 4$.
   - (ii) If $x > 0$, then $\vartheta(x) < x \ln 4$.
:::

## 직관

$\vartheta(x)$는 $x$ 이하인 소수를 하나씩 세되, 소수 $p$를 $1$이 아니라 $\ln p$로 세는 함수입니다. 이렇게 무게를 주면 합이 곧 소수들의 곱의 로그, 곧 소수 계승의 로그가 되어 이항계수와 계승의 어림을 그대로 쓸 수 있습니다. $x$ 이하인 소수의 개수 $|\operatorname{Pr}(x)|$와는 소수마다 $\ln p$와 $1$의 차이뿐이라, 두 함수의 크기는 이 단원의 뒤쪽에 있는 체비쇼프의 소수 어림이 서로 옮깁니다.

$\vartheta$는 정수에서만 값이 바뀌는 계단 모양의 함수이고, 소수 $p$에서 $\ln p$만큼 뛰어오릅니다. (5)의 (ii)에서 $x > 0$이 필요한 것은 $x = 0$에서 양변이 모두 $0$이기 때문입니다.

## 증명

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용한다. 소수 $p$는 $2$ 이상이므로 $1 < p$이고, [[natural-logarithm|자연로그]]의 (1)과 (3)에 의해 $0 = \ln 1 < \ln p$이다.

**(1)** [[prime-counting|x 이하인 소수의 집합과 개수]]의 (4)의 (iii)에 의해 $\vartheta(x) = \sum_{p \le \lfloor x \rfloor} \ln p = \vartheta(\lfloor x \rfloor)$이고, 그 항목의 (4)의 (i)에 의해 $x < 2$이면 $\vartheta(x) = 0$이다.

**(2)** 모든 소수 $p$에서 $0 \le \ln p$이다. $x \le y$이면 x 이하인 소수의 집합과 개수의 (5)의 (ii)에 의해
$$
\vartheta(y) = \vartheta(x) + \sum_{x < p \le y} \ln p
$$
이고, 그 항목의 (5)의 (iii)에 의해 오른쪽의 둘째 합은 $0$ 이상이다. 따라서 $\vartheta(y) - \vartheta(x)$는 진술의 합과 같고 $0$ 이상이다. 또 $x < 2$이면 (1)에 의해 $\vartheta(x) = 0$이고, $x \ge 2$이면 방금 보인 것을 $1 \le x$에 써서 $\vartheta(x) \ge \vartheta(1) = 0$이다((1)). 따라서 $0 \le \vartheta(x)$이다.

**(3)** x 이하인 소수의 집합과 개수의 (4)의 (ii)를 $f(p) = \ln p$에 쓰면 된다.

**(4)** 자연수 $N$에서 $\vartheta(N) = \sum_{p \le N} \ln p = \ln N\#$은 [[primorial|소수 계승]]의 (2)이다. $x \ge 1$이면 바닥 함수의 (1)의 (i)에 의해 $1 \le \lfloor x \rfloor$이므로 $\lfloor x \rfloor$은 자연수이고, (1)과 방금 보인 것에 의해 $\vartheta(x) = \vartheta(\lfloor x \rfloor) = \ln \lfloor x \rfloor\#$이다.

**(5)** $x \ge 0$이라 하자. $0 \le x < 1$이면 (1)에 의해 $\vartheta(x) = 0$이고, $\ln 4 > 0$이므로 $0 \le x \ln 4$이며, $0 < x$이면 $0 < x \ln 4$이다(순서의 (4)의 (i)).

$x \ge 1$이면 $N = \lfloor x \rfloor$은 자연수이고 $N \le x$이다([[floor-function|바닥 함수]]의 (1)). (4)와 [[primorial-at-most-four-to-the-n|소수 계승은 4의 거듭제곱보다 작다]]의 (2)에 의해
$$
\vartheta(x) = \ln N\# < N \ln 4 \le x \ln 4
$$
이다(순서의 (4)의 (i)). 따라서 $x \ge 0$이면 $\vartheta(x) \le x \ln 4$이고, $x > 0$이면 두 경우 모두 $\vartheta(x) < x \ln 4$이다.
:::

## 예시와 반례

:::example[x = 10 까지의 값]
$10$ 이하인 소수는 $2, 3, 5, 7$이므로 $\vartheta(10) = \ln 2 + \ln 3 + \ln 5 + \ln 7 = \ln 210 \approx 5.347$이고, $10 \ln 4 \approx 13.863$입니다. $\vartheta$는 $x = 2, 3, 5, 7$에서 각각 $\ln 2$, $\ln 3$, $\ln 5$, $\ln 7$만큼 뛰고 그 사이에서는 변하지 않으므로, 예를 들어 $\vartheta(7.9) = \vartheta(7) = \ln 210$, $\vartheta(4) = \vartheta(3) = \ln 6$입니다.
:::

:::counterexample[(5)에서 x ≥ 0 을 빼면]
$x < 0$이면 $\vartheta(x) = 0$이지만 $x \ln 4 < 0$이므로 $\vartheta(x) \le x \ln 4$는 거짓입니다. 예를 들어 $x = -1$이면 $\vartheta(-1) = 0 > -\ln 4$입니다. $\vartheta$는 음이 아닌 값만 갖고, $x \ln 4$는 음수 $x$에서 음수이기 때문입니다.
:::

## 확인 질문

:::check[$\vartheta(13) - \vartheta(11)$과 $\vartheta(12) - \vartheta(11)$은?]
$11 < p \le 13$인 소수는 $13$ 하나이므로 $\vartheta(13) - \vartheta(11) = \ln 13$이고, $12$는 소수가 아니므로 $\vartheta(12) - \vartheta(11) = 0$입니다.
:::

:::check[(5)의 (i)에서 등호가 성립하는 $x$는?]
$x = 0$뿐입니다. $x > 0$이면 (5)의 (ii)에 의해 부등식이 엄격하고, $x = 0$이면 $\vartheta(0) = 0 = 0 \cdot \ln 4$입니다.
:::
