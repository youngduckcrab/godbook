---
title: 루카스–레머 수열
title_en: Lucas–Lehmer Sequence
aliases: [루카스 레머 수열, s₀ = 4인 제곱 빼기 2 수열, Lucas-Lehmer sequence]
kind: theorem
field: number-theory
msc: ["11B37", "11Y11"]
level: undergrad
summary: s₀ = 4에서 시작해 제곱하고 2를 빼기를 되풀이하는 정수의 수열을 정한다. 법 n의 정수에 3의 제곱근 ξ를 붙인 환에서 α = 2 + ξ는 가역원이고 역원이 켤레 2 − ξ이며, s_k는 α의 2ᵏ제곱과 그 켤레의 합이다. 그래서 n이 s_k를 나누는 것은 α의 2ᵏ⁺¹제곱이 −1인 것과 같다.
requires: [divisibility, congruence-modulo-n, congruence-arithmetic, prime-power-divisors, mathematical-induction, recursion-theorem, ring, field, finite-products-in-a-commutative-ring, quadratic-extension-ring-modulo-n]
proof: full
sources:
  - ref: baker-sesquicentennial-of-m127
    loc: "The Lucas–Lehmer test, 수열 (s_n) 의 정의와 첫 네 항, p.3; 식 (3), (4), (5), p.4"
    checked: original
    note: "출처는 T(x) = x² − 2 를 4 에 되풀이해 쓴 것으로 수열을 정하고 4, 14, 194, 37634 를 적는다. 식 (3)은 T(u + u^{−1}) = u² + u^{−2} 이고, 식 (4)는 체에서 α + α^{−1} = 4 이면 T 를 k 번 쓴 값이 α^{2^k} + α^{−2^k} 라는 것이다. (2)는 이것을 체가 아닐 수도 있는 환 R_{n,3} 에서 적은 것이다. 식 (5)는 체에서 u + u^{−1} = 2 인 것이 u = 1 인 것과 같다는 것으로, 확인 질문 '$s_0$을 $4$가 아니라 $2$로 바꾸면 수열은 어떻게 되는가?'의 답이 말하는 것과 겹친다."
  - ref: mathlib4-primality
    loc: "Mathlib/NumberTheory/LucasLehmer.lean, s LucasLehmer.lean:157–161, sMod :168–171, ω 와 ωb :355–367, closed_form :369–384, ω_pow_formula :502–520"
    checked: original
    note: "출처는 (2, 1) 과 (2, −1) 로 ω 와 ωb 를 두고 s_i = ω^{2^i} + ωb^{2^i} 를 귀납으로 보인다. 이 사이트의 α 와 그 켤레가 이것이다. sMod 는 걸음마다 나머지를 취하는 판으로 (4)에 해당한다. ω_pow_formula 는 양변에 ω^{2^{p'}} 을 곱해 다음 거듭제곱을 얻는 계산으로 (3)의 증명과 같은 계산이다."
  - ref: thery-primality-tests-and-prime-certificate
    loc: "5 Lucas-Lehmer test, Definition 5.5, Theorem 5.1–5.3, pp.7–8"
    checked: original
    note: "출처는 (Z/nZ)² 위에 D = 3 인 곱셈을 정하고 w = (2, 1), v = (2, n − 1) 에서 w·v = 1 과 w^{2^k} + v^{2^k} 이 수열의 항이라는 것을 보인다. Theorem 5.3 은 w^{2^{m−2}} + v^{2^{m−2}} = 0 이면 w^{2^{m−1}} ≠ (1, 0) 이고 w^{2^m} = (1, 0) 이라고 진술하며, 증명에서 w^{2^{m−1}} = −(1, 0) 을 얻는다. 이 등식이 (3)의 한 방향이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
[[recursion-theorem|재귀 정리]]에 의해, $x(1) = 4$이고 모든 자연수 $j$에서 $x(j + 1) = x(j)^2 - 2$인 함수 $x : \mathbb{N} \to \mathbb{Z}$가 정확히 하나 있다. $0$ 이상인 정수 $k$에 대하여 $s_k = x(k + 1)$로 정한다. 곧
$$
s_0 = 4, \qquad s_{k+1} = s_k^2 - 2 \quad (k \ge 0)
$$
이다. 이 정수의 수열 $s_0, s_1, s_2, \dots$를 **루카스–레머 수열**(Lucas–Lehmer sequence)이라 한다.

$n \ge 2$인 정수 $n$에 대하여 환 $R_{n,3}$과 그 원소 $\xi$, 켤레, 정수를 읽는 약속은 [[quadratic-extension-ring-modulo-n|법 n의 정수에 제곱근을 붙인 환]]의 것이고($\xi^2 = 3$),
$$\alpha = 2 + \xi \in R_{n,3}, \qquad \bar{\alpha} = 2 - \xi$$
로 둔다. 다음이 성립한다. 아래에서 $k$는 $0$ 이상인 정수이다.

1. (첫 항들) $s_0, s_1, s_2, s_3$은 차례로 $4$, $14$, $194$, $37634$이다.
2. (거듭제곱의 합) $R_{n,3}$에서 $\alpha\bar{\alpha} = 1$이고, 따라서 $\alpha$는 가역원이며 $\alpha^{-1} = \bar{\alpha}$이다. 또
   $$s_k = \alpha^{2^k} + \bar{\alpha}^{2^k}$$
   이다.
3. (나누어떨어질 조건) $n \mid s_k$인 것은 정확히 $R_{n,3}$에서 $\alpha^{2^{k+1}} = -1$일 때이다.
4. (나머지로 계산하기) 정수 $r_0, r_1, \dots, r_k$가 $r_0 \equiv 4 \pmod n$이고 $0 \le j < k$인 모든 정수 $j$에서 $r_{j+1} \equiv r_j^2 - 2 \pmod n$을 만족하면, $0 \le j \le k$인 모든 $j$에서 $r_j \equiv s_j \pmod n$이다.
:::

:::english
By the recursion theorem there is exactly one function $x : \mathbb{N} \to \mathbb{Z}$ with $x(1) = 4$ and $x(j + 1) = x(j)^2 - 2$ for every natural number $j$. For an integer $k \ge 0$ put $s_k = x(k + 1)$. Thus
$$
s_0 = 4, \qquad s_{k+1} = s_k^2 - 2 \quad (k \ge 0).
$$
This sequence of integers $s_0, s_1, s_2, \dots$ is called the Lucas–Lehmer sequence.

For an integer $n \ge 2$, the ring $R_{n,3}$, its element $\xi$, conjugates and the convention on reading integers are those of the entry on the integers modulo $n$ with a square root adjoined (so $\xi^2 = 3$), and we put
$$\alpha = 2 + \xi \in R_{n,3}, \qquad \bar{\alpha} = 2 - \xi.$$
The following hold, where $k$ is an integer with $k \ge 0$.

1. (First terms) $s_0, s_1, s_2, s_3$ are $4$, $14$, $194$, $37634$ respectively.
2. (Sum of powers) In $R_{n,3}$ we have $\alpha\bar{\alpha} = 1$; hence $\alpha$ is a unit and $\alpha^{-1} = \bar{\alpha}$. Moreover
   $$s_k = \alpha^{2^k} + \bar{\alpha}^{2^k}.$$
3. (Condition for divisibility) $n \mid s_k$ exactly when $\alpha^{2^{k+1}} = -1$ in $R_{n,3}$.
4. (Computing with remainders) If integers $r_0, r_1, \dots, r_k$ satisfy $r_0 \equiv 4 \pmod n$ and $r_{j+1} \equiv r_j^2 - 2 \pmod n$ for every integer $j$ with $0 \le j < k$, then $r_j \equiv s_j \pmod n$ for every $j$ with $0 \le j \le k$.
:::

## 직관

곱이 $1$인 두 수 $x$, $y$에서는 $(x + y)^2 - 2 = x^2 + y^2$입니다. 가운데 항 $2xy$가 $2$이기 때문입니다. 그러니 "제곱하고 $2$를 빼기"는 $x + y$를 $x^2 + y^2$으로 바꾸는 일이고, 이것을 되풀이하면 지수가 $1, 2, 4, 8, \dots$로 두 배씩 커집니다. 합이 $4$이고 곱이 $1$인 두 수는 실수에서 $2 + \sqrt{3}$과 $2 - \sqrt{3}$입니다. 그래서 $s_k$는 이 두 수의 $2^k$제곱의 합입니다.

이 항목은 같은 일을 법 $n$에서 합니다. 법 $n$의 정수에 $3$의 제곱근 노릇을 하는 $\xi$를 붙인 환 $R_{n,3}$에서 $2 + \xi$와 $2 - \xi$의 곱이 $1$입니다. $n$이 소수가 아니어도 됩니다.

(3)은 $s_k$라는 수의 성질을 $\alpha$라는 원소의 위수에 관한 말로 바꿉니다. $\alpha^{2^{k+1}} = -1$이면 한 번 더 제곱해서 $1$이 되므로, $n$이 $2$보다 크면 $\alpha$의 위수는 $2^{k+2}$입니다. 이 바꿈이 루카스–레머 판정의 두 방향에 모두 쓰입니다.

수열의 항은 아주 빨리 커져서 그대로 적기 어렵습니다. 그러나 $n$으로 나누어떨어지는지만 알면 될 때는 걸음마다 나머지로 바꾸어도 됩니다((4)).

## 증명

:::idea
$\alpha\bar{\alpha} = 1$에서 귀납으로 (2)를 얻고, $s_k$에 가역원 $\alpha^{2^k}$을 곱해 (3)을 얻는다.
:::

:::hint
$\alpha^{2^k} s_k = \alpha^{2^{k+1}} + (\alpha\bar{\alpha})^{2^k}$이다.
:::

:::proof
$(j, t) \in \mathbb{N} \times \mathbb{Z}$에 $t^2 - 2$를 대응시키는 함수의 값은 정수이므로 [[recursion-theorem|재귀 정리]]를 쓸 수 있다.

**(1)** $4^2 - 2 = 14$, $14^2 - 2 = 194$, $194^2 - 2 = 37634$이다.

**(2)** $\alpha\bar{\alpha} = 2^2 - 3 \cdot 1^2 = 1$이다([[quadratic-extension-ring-modulo-n|법 n의 정수에 제곱근을 붙인 환]]의 (3)). 따라서 $\alpha$는 가역원이고 역원은 $\bar{\alpha}$이다. 등식은 $k$에 대한 귀납으로 보인다. $k = 0$이면 $\alpha + \bar{\alpha} = 4 = s_0$이다. $k$에서 성립하면, [[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (6)에 의해
$$
\begin{aligned}
s_{k+1} &= s_k^2 - 2 \\
&= \bigl(\alpha^{2^k} + \bar{\alpha}^{2^k}\bigr)^2 - 2 \\
&= \alpha^{2^{k+1}} + \bar{\alpha}^{2^{k+1}} \\
&\quad + 2(\alpha\bar{\alpha})^{2^k} - 2 \\
&= \alpha^{2^{k+1}} + \bar{\alpha}^{2^{k+1}}
\end{aligned}
$$
이다. 첫 줄의 정수의 계산은 정수를 읽는 약속에 의해 $R_{n,3}$에서 그대로 성립한다.

**(3)** (2)에 의해
$$
\begin{aligned}
\alpha^{2^k} s_k &= \alpha^{2^k}\alpha^{2^k} + (\alpha\bar{\alpha})^{2^k} \\
&= \alpha^{2^{k+1}} + 1
\end{aligned}
$$
이다. $\alpha$가 가역원이므로 $\alpha^{2^k}$도 가역원이고, 따라서 $R_{n,3}$에서 $s_k = 0$인 것은 정확히 $\alpha^{2^{k+1}} + 1 = 0$일 때이다. 법 n의 정수에 제곱근을 붙인 환의 (1)에 의해 $R_{n,3}$에서 $s_k = 0$인 것은 정확히 $n \mid s_k$일 때이다.

**(4)** $j$에 대한 귀납이다. $j = 0$이면 $r_0 \equiv 4 = s_0$이다. $j < k$이고 $r_j \equiv s_j \pmod n$이면 [[congruence-arithmetic|합동의 계산]]의 (2), (4)에 의해 $r_{j+1} \equiv r_j^2 - 2 \equiv s_j^2 - 2 = s_{j+1} \pmod n$이다.
:::

## 예시와 반례

:::example[법 7에서 본 $s_1$]
$s_1 = 14 = 2 \cdot 7$이므로 $7 \mid s_1$입니다. (3)에 의해 $R_{7,3}$에서 $\alpha^4 = -1$이어야 합니다. 직접 계산하면 $\alpha^2 = (2 + \xi)^2 = 4 + 4\xi + 3 = 7 + 4\xi = 4\xi$이고 $\alpha^4 = 16 \cdot 3 = 48 = -1$입니다($48 = 49 - 1$).
:::

:::example[법 31에서 나머지로 계산하기]
$r_0 = 4$, $r_1 = 14$, $r_2 = 14^2 - 2 = 194 = 31 \cdot 6 + 8$에서 $8$로 바꾸고, $r_3 = 8^2 - 2 = 62 = 31 \cdot 2$에서 $0$으로 바꿉니다. (4)에 의해 $31 \mid s_3$입니다. 실제로 $s_3 = 37634 = 31 \cdot 1214$입니다.
:::

:::counterexample[법 3에서의 수열]
$3$은 $s_k$를 하나도 나누지 않습니다. $4 \equiv 1 \pmod 3$이고 $1^2 - 2 = -1$, $(-1)^2 - 2 = -1$이므로 $s_0 \equiv 1$이고 $k \ge 1$이면 $s_k \equiv -1 \pmod 3$입니다. (3)으로 보면 $R_{3,3}$에서 $\alpha$의 어떤 $2^{k+1}$제곱도 $-1$이 아니라는 말입니다.
:::

## 확인 질문

:::check[(3)에서 $n = 2$이면 어떻게 되는가?]
$s_k$는 모두 짝수이므로($4$가 짝수이고 짝수의 제곱에서 $2$를 빼면 짝수입니다) $2 \mid s_k$입니다. 그러니 $R_{2,3}$에서 $\alpha^{2^{k+1}} = -1$이어야 하는데, 법 $2$에서 $-1 = 1$이고 $\alpha^2 = 7 + 4\xi = 1$이므로 맞습니다.
:::

:::check[$s_0$을 $4$가 아니라 $2$로 바꾸면 수열은 어떻게 되는가?]
$2^2 - 2 = 2$이므로 모든 항이 $2$입니다. 합이 $2$이고 곱이 $1$인 두 수가 $1$과 $1$이라는 것과 맞습니다.
:::
