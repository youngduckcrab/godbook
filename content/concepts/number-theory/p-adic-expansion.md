---
title: p진 전개
title_en: The p-adic Expansion
aliases: [p진 자릿수, p진 자릿수열, p-adic expansion, p-adic digits]
kind: theorem
field: number-theory
msc: ["11S99", "11A63"]
level: undergrad
summary: 모든 p진 정수는 0 이상 p 미만인 자릿수의 열로 꼭 한 가지로 전개되고, 그런 모든 자릿수열은 p진 정수 하나를 준다. 처음 n 개의 자릿수가 같다는 것은 두 수의 거리가 p⁻ⁿ 이하라는 것이다. 자릿수가 어느 자리부터 모두 0 인 것은 0 이상인 정수일 때뿐이고, 0 이 아닌 p진수는 p 의 정수 제곱을 앞에 붙여 같은 꼴로 전개된다.
requires: [set, function, recursion-theorem, prime-number, prime-power-divisors, congruence-modulo-n, well-ordering-principle, finite-sums-in-a-ring, finite-products-in-a-commutative-ring, absolute-value-on-a-field, continuity-of-field-operations, p-adic-numbers, completeness-of-p-adic-numbers, p-adic-integers]
proof: full
sources:
  - ref: caruso-p-adic-computations
    loc: "1.1.1절 Down-to-earth definition (p.3–5); 1.1.2절 Second definition: projective limits 의 사상 π_n 과 ψ (p.5); Proposition 1.1 의 증명 (b) (p.6); 1.1.5절 Tree representation (p.8–9)"
    checked: original
    note: "출처에서는 자릿수의 무한한 형식적 합이 p진 정수의 정의이고, 맞물린 열과의 일대일대응 ψ 는 법 pⁿ 의 동치류를 대표하는 0 이상 pⁿ 미만의 정수를 p진법으로 써서 만든다. 이 항목은 절댓값으로 정한 p진 정수에서 출발하므로 (1)과 (2)가 증명할 정리가 된다. 출처는 자릿수를 낮은 자리가 오른쪽에 오게 쓰고, 이 항목은 낮은 자리부터 왼쪽에서 오른쪽으로 적는다. 어느 자리부터 0 인 것이 음이 아닌 정수라는 (5)의 내용, 끝의 0 이 n 개 이상인 것이 pⁿ 의 배수라는 (3)의 (ii)의 내용이 p.4 에 있다. 0 이 아닌 p진 정수에서 끝의 0 을 떼어 가역원을 얻는 것이 p.6 의 (b)의 증명이다. p.4–5 는 유한 개의 음의 자리를 허락하여 p진수를 정의하고, (6)이 이에 해당한다. 1.1.5절은 법 pʰ 으로 합동인 것이 끝의 h 자리가 같은 것이고 두 p진 정수의 거리가 나무에서 두 경로가 갈라지는 높이 h 로 p^{−h} 이라고 적는다. (3)의 (i), 확인 질문 '어떤 p진 정수의 자릿수를 하나만 바꾸면 얼마나 움직이는가?'와 같은 발상이다."
  - ref: stein-algebraic-number-theory
    loc: "15.1절 Finite Residue Field Case, Lemma 15.1.2 와 증명, Example 15.1.3 (p.158); 14.2.2절 The Field of p-adic Numbers 의 마지막 식 (p.151)"
    checked: original
    note: "출처의 보조정리는 잉여체가 유한한 완비 이산 절댓값의 정수환에서 대표의 집합을 하나 정해 전개를 말하고, 자릿수를 하나씩 떼어 내는 것으로 증명한다. 전개가 수렴하고 모든 자릿수열이 나온다는 것은 진술에 들어 있지만 증명에서 따로 다루지 않는다. Example 15.1.3 이 대표로 0 부터 p − 1 까지의 정수를 잡은 경우이고, 받아올림을 하는 덧셈의 예가 이어진다. p.151 의 식이 (6)의 꼴이다."
  - ref: chen-napkin
    loc: "Bonus: A hint of p-adic numbers 장, Algebraic perspective 절, Base p expansion 소절, tex/calculus/p-adic.tex:160–195; Constructing ℚ_p 소절의 로랑 급수 꼴, 271–279; Analytic perspective 절, Definition 소절의 급수에 관한 문단, 394–399"
    checked: original
    note: "출처는 k 번째 성분이 정해졌을 때 다음 성분의 선택이 p 가지라는 것에서 전개를 얻고, 등식을 법 pᵉ 마다 성립하는 것으로 먼저 읽은 뒤 394–399행에서 극한으로 다시 읽는다. 뒤의 문단이 (1)의 수렴이다. 271–279행이 (6)의 꼴이다."
  - ref: mathlib4-p-adic-numbers
    loc: "NumberTheory/Padics/RingHoms.lean:356 (appr), :365 (appr_lt), :390 (dvd_appr_sub_appr), :405 (appr_spec)"
    checked: original
    note: "appr 은 (1)의 (ii)의 부분합 A_n 과 같은 정수를 정하고, 뒤의 셋은 그것이 pⁿ 보다 작다는 것, m ≤ n 이면 두 부분합의 차가 pᵐ 으로 나누어떨어진다는 것, 원래의 수와 pⁿ 을 법으로 합동이라는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
$p$는 [[prime-number|소수]]이다. $p$진 정수환 $\widehat{\mathbb{Z}}_p$, 그 합동 $x \equiv y \pmod{p^n}$, $p^n\widehat{\mathbb{Z}}_p$는 [[p-adic-integers|p진 정수환]]의 것이고, $p$진수체 $\mathbb{Q}_p$, $|\cdot|_p$, $p$의 지수는 [[p-adic-numbers|p진수체]]의 것이다. 정수를 $\mathbb{Q}_p$의 원소로 읽는 약속도 그 항목의 것이다. 합의 기호 $\sum$은 [[finite-sums-in-a-ring|환의 유한 합]]의 것이다.

**자릿수열.** $0$ 이상인 정수 전체의 집합에서 집합 $\{0, 1, \dots, p - 1\}$로의 함수를 **$p$진 자릿수열**($p$-adic digit sequence)이라 하고, 정수 $k \ge 0$에서의 값을 $d_k$라 하여 $(d_k)_{k \ge 0}$으로 쓴다. $d_k$를 **$p^k$의 자리의 자릿수**라 한다. 정수 $n \ge 0$에 대하여
$$
A_n = \sum_{k=0}^{n-1} d_k p^k
$$
을 이 자릿수열의 처음 $n$개로 만든 **부분합**이라 한다. $A_n$은 정수이고 $A_0 = 0$이다.

**전개.** $n$번째 항이 $A_n$인 수열이 $\mathbb{Q}_p$에서 $x$로 수렴할 때, 자릿수열 $(d_k)_{k \ge 0}$을 $x$의 **$p$진 전개**($p$-adic expansion)라 하고
$$
x = d_0 + d_1 p + d_2 p^2 + \cdots
$$
로도 쓴다. 이 식은 수열 $(A_n)$의 극한이 $x$라는 말을 줄여 쓴 것이다. 자릿수를 늘어놓을 때는 이 강의에서 언제나 **낮은 자리부터**, 곧 $d_0, d_1, d_2, \dots$의 차례로 적는다.

다음이 성립한다.

1. (전개는 있고 하나뿐이다)
   - (i) 모든 $x \in \widehat{\mathbb{Z}}_p$는 $p$진 전개를 정확히 하나 갖는다.
   - (ii) $x \in \widehat{\mathbb{Z}}_p$의 $p$진 전개의 부분합 $A_n$은 $x \equiv A_n \pmod{p^n}$이고 $0 \le A_n < p^n$인 하나뿐인 정수이다. 자릿수는 모든 정수 $n \ge 0$에서 $d_n = (A_{n+1} - A_n)/p^n$이다.
2. (모든 자릿수열) 모든 $p$진 자릿수열은 $\widehat{\mathbb{Z}}_p$의 정확히 한 원소의 $p$진 전개이다. 따라서 $x$에 그 $p$진 전개를 대응시키는 함수는 $\widehat{\mathbb{Z}}_p$에서 $p$진 자릿수열 전체의 집합으로의 전단사이다.
3. (자릿수와 거리) $x, y \in \widehat{\mathbb{Z}}_p$의 $p$진 전개를 $(d_k)_{k \ge 0}$, $(e_k)_{k \ge 0}$이라 하고 $n \ge 0$을 정수라 하자.
   - (i) $0 \le k < n$인 모든 정수 $k$에서 $d_k = e_k$인 것은 정확히 $|x - y|_p \le p^{-n}$일 때이다.
   - (ii) $x \in p^n\widehat{\mathbb{Z}}_p$인 것은 정확히 $0 \le k < n$인 모든 정수 $k$에서 $d_k = 0$일 때이다. $x \ne 0$이면 $x$에서 $p$의 지수는 $d_k \ne 0$인 가장 작은 정수 $k$이다. $x$가 가역원인 것은 정확히 $d_0 \ne 0$일 때이다.
4. (자리 옮기기) $m \ge 0$이 정수이고 $x \in \widehat{\mathbb{Z}}_p$의 $p$진 전개가 $(d_k)_{k \ge 0}$이라 하자.
   - (i) $p^k$의 자리의 자릿수가 $d_{m+k}$인 자릿수열을 $p$진 전개로 갖는 $p$진 정수를 $y$라 하면
     $$
     x = A_m + p^m y
     $$
     이다.
   - (ii) $p^m x$의 $p$진 전개는, $k < m$이면 $p^k$의 자리의 자릿수가 $0$이고 $k \ge m$이면 $d_{k-m}$인 자릿수열이다.
5. ($0$ 이상인 정수) $x \in \widehat{\mathbb{Z}}_p$의 $p$진 전개가 $(d_k)_{k \ge 0}$이고 $m \ge 0$이 정수라 하자. $k \ge m$인 모든 정수 $k$에서 $d_k = 0$인 것은 정확히 $x$가 $0 \le x < p^m$인 정수일 때이고, 이때 $x = A_m$이다. 따라서 $x$가 $0$ 이상인 정수인 것은 정확히 어떤 정수 $m \ge 0$이 있어 $k \ge m$인 모든 $k$에서 $d_k = 0$일 때이다.
6. ($p$진수) $x \in \mathbb{Q}_p$이고 $x \ne 0$이면, 정수 $h$와 $d_0 \ne 0$인 $p$진 자릿수열 $(d_k)_{k \ge 0}$의 쌍으로서 $n$번째 항이
   $$
   \sum_{k=0}^{n-1} d_k p^{h+k}
   $$
   인 수열이 $x$로 수렴하는 것이 정확히 하나 있다. 이때 $h$는 $x$에서 $p$의 지수이고 $(d_k)_{k \ge 0}$은 $p^{-h}x$의 $p$진 전개이다.
:::

:::english
Let $p$ be a prime. The ring $\widehat{\mathbb{Z}}_p$ of $p$-adic integers, its congruence $x \equiv y \pmod{p^n}$ and $p^n\widehat{\mathbb{Z}}_p$ are those of the entry on the ring of $p$-adic integers; the field $\mathbb{Q}_p$, $|\cdot|_p$ and the exponent of $p$ are those of the entry on the field of $p$-adic numbers, and so is the convention for reading integers as elements of $\mathbb{Q}_p$. The sum sign $\sum$ is that of the entry on finite sums in a ring.

**Digit sequences.** A function from the set of all nonnegative integers to the set $\{0, 1, \dots, p - 1\}$ is called a **$p$-adic digit sequence**; writing $d_k$ for its value at an integer $k \ge 0$, we denote it by $(d_k)_{k \ge 0}$. We call $d_k$ the **digit in the $p^k$ place**. For an integer $n \ge 0$,
$$
A_n = \sum_{k=0}^{n-1} d_k p^k
$$
is called the **partial sum** formed from the first $n$ digits. $A_n$ is an integer and $A_0 = 0$.

**Expansions.** When the sequence with $n$th term $A_n$ converges to $x$ in $\mathbb{Q}_p$, the digit sequence $(d_k)_{k \ge 0}$ is called a **$p$-adic expansion** of $x$, and we also write
$$
x = d_0 + d_1 p + d_2 p^2 + \cdots .
$$
This formula is shorthand for the statement that the limit of the sequence $(A_n)$ is $x$. When we list digits in this course, we always write them **from the lowest place**, that is, in the order $d_0, d_1, d_2, \dots$.

The following hold.

1. (The expansion exists and is unique)
   - (i) Every $x \in \widehat{\mathbb{Z}}_p$ has exactly one $p$-adic expansion.
   - (ii) The partial sum $A_n$ of the $p$-adic expansion of $x \in \widehat{\mathbb{Z}}_p$ is the unique integer with $x \equiv A_n \pmod{p^n}$ and $0 \le A_n < p^n$. The digits are $d_n = (A_{n+1} - A_n)/p^n$ for every integer $n \ge 0$.
2. (Every digit sequence) Every $p$-adic digit sequence is the $p$-adic expansion of exactly one element of $\widehat{\mathbb{Z}}_p$. Hence the function taking $x$ to its $p$-adic expansion is a bijection from $\widehat{\mathbb{Z}}_p$ to the set of all $p$-adic digit sequences.
3. (Digits and distance) Let $(d_k)_{k \ge 0}$, $(e_k)_{k \ge 0}$ be the $p$-adic expansions of $x, y \in \widehat{\mathbb{Z}}_p$, and let $n \ge 0$ be an integer.
   - (i) $d_k = e_k$ for all integers $k$ with $0 \le k < n$ exactly when $|x - y|_p \le p^{-n}$.
   - (ii) $x \in p^n\widehat{\mathbb{Z}}_p$ exactly when $d_k = 0$ for all integers $k$ with $0 \le k < n$. If $x \ne 0$, the exponent of $p$ in $x$ is the smallest integer $k$ with $d_k \ne 0$. $x$ is a unit exactly when $d_0 \ne 0$.
4. (Shifting places) Let $m \ge 0$ be an integer and let $(d_k)_{k \ge 0}$ be the $p$-adic expansion of $x \in \widehat{\mathbb{Z}}_p$.
   - (i) If $y$ is the $p$-adic integer whose $p$-adic expansion is the digit sequence with digit $d_{m+k}$ in the $p^k$ place, then
     $$
     x = A_m + p^m y.
     $$
   - (ii) The $p$-adic expansion of $p^m x$ is the digit sequence whose digit in the $p^k$ place is $0$ if $k < m$ and $d_{k-m}$ if $k \ge m$.
5. (Nonnegative integers) Let $(d_k)_{k \ge 0}$ be the $p$-adic expansion of $x \in \widehat{\mathbb{Z}}_p$ and let $m \ge 0$ be an integer. We have $d_k = 0$ for all integers $k \ge m$ exactly when $x$ is an integer with $0 \le x < p^m$, and then $x = A_m$. Hence $x$ is a nonnegative integer exactly when there is an integer $m \ge 0$ with $d_k = 0$ for all $k \ge m$.
6. ($p$-adic numbers) If $x \in \mathbb{Q}_p$ and $x \ne 0$, there is exactly one pair of an integer $h$ and a $p$-adic digit sequence $(d_k)_{k \ge 0}$ with $d_0 \ne 0$ such that the sequence with $n$th term
   $$
   \sum_{k=0}^{n-1} d_k p^{h+k}
   $$
   converges to $x$. Then $h$ is the exponent of $p$ in $x$, and $(d_k)_{k \ge 0}$ is the $p$-adic expansion of $p^{-h}x$.
:::

## 직관

자연수를 $p$진법으로 쓰면 자릿수가 유한 개입니다. $p$진 정수는 그 자릿수가 높은 자리 쪽으로 끝없이 이어지는 것을 허락한 수입니다. 높은 자리일수록 큰 수처럼 보이지만 $p$진 거리로는 거꾸로입니다. $p^k$의 자리는 $k$가 클수록 작은 보정이고, 그래서 끝없이 더해도 수렴합니다.

(3)의 (i)은 두 수가 가깝다는 말을 자릿수로 옮긴 것입니다. 낮은 자리부터 견주어 몇 자리가 같은지 세면 거리를 압니다. 자릿수를 하나씩 알아 가는 것은 법 $p$, 법 $p^2$, 법 $p^3$으로 차례로 줄여 보는 것과 같습니다. (1)의 (ii)의 $A_n$이 법 $p^n$에서의 값이고, 다음 값과의 차에서 다음 자릿수가 나옵니다.

실수의 소수 전개에서는 $0.5000\dots$과 $0.4999\dots$처럼 서로 다른 두 자릿수열이 같은 수를 나타내는 일이 있습니다([[reals-are-not-countably-infinite|실수 집합은 가산 무한이 아니다]]). $p$진 전개에서는 이런 일이 없습니다. 처음으로 다른 자리가 $p^k$의 자리이면 두 수의 거리는 꼭 $p^{-k}$이고, 뒤의 자릿수를 어떻게 골라도 이 차이를 메울 수 없습니다.

## 증명

:::idea
법 $p^n$에서 $x$와 합동인 $0$ 이상 $p^n$ 미만의 정수는 하나뿐이다. 이 정수가 부분합 $A_n$이 되어야 하므로 자릿수는 이웃한 두 정수의 차로 정해진다. 거꾸로 자릿수열이 주어지면 부분합이 맞물린 수열이 되어 $p$진 정수 하나를 정한다.
:::

:::hint
$0 \le \sum_{k=0}^{n-1} d_k p^k \le (p-1)\sum_{k=0}^{n-1} p^k = p^n - 1$이다.
:::

:::hint
$A_{n+1} - A_n = d_n p^n$이므로 $A_{n+1} \equiv A_n \pmod{p^n}$이다. [[p-adic-integers|p진 정수환]]의 (4)의 (iv)를 쓴다.
:::

:::proof
**부분합에 관한 준비.** $(d_k)_{k \ge 0}$이 $p$진 자릿수열이고 $A_n$이 그 부분합이라 하자. $0 \le d_k \le p - 1$이고 $(p - 1)\sum_{k=0}^{n-1} p^k = p^n - 1$이므로([[finite-products-in-a-commutative-ring|가환환의 유한 곱과 거듭제곱]]의 (11)의 (i))
$$
0 \le A_n \le p^n - 1 < p^n
$$
이다. $n \le l$이면 $A_l - A_n = \sum_{k=n}^{l-1} d_k p^k$의 모든 항이 $p^n$의 배수이므로 $A_l \equiv A_n \pmod{p^n}$이다. 특히 $A_{n+1} \equiv A_n \pmod{p^n}$이다.

(가) *$(A_n)$은 어떤 $x \in \widehat{\mathbb{Z}}_p$로 수렴하고, 모든 정수 $n \ge 0$에서 $A_n$은 $x \equiv A_n \pmod{p^n}$, $0 \le A_n < p^n$인 하나뿐인 정수이다.* $n \ge 1$에서 $A_n$은 $\widehat{\mathbb{Z}}_p$의 맞물린 수열이므로 [[p-adic-integers|p진 정수환]]의 (4)의 (iv)에 의해 모든 자연수 $n$에서 $x \equiv A_n \pmod{p^n}$인 $x \in \widehat{\mathbb{Z}}_p$가 있고 $(A_n)$은 $x$로 수렴한다. $n = 0$이면 합동은 언제나 성립한다. 그런 정수가 하나뿐이라는 것은 [[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (2)의 (i)이다.

**(1)과 (2)의 증명.** (가)와 극한의 유일성에 의해 모든 자릿수열은 $\widehat{\mathbb{Z}}_p$의 정확히 한 원소의 $p$진 전개이다. 또 $(d_k)_{k \ge 0}$이 $x$의 $p$진 전개이면 (가)에 의해 $A_n$은 $x$로 정해지고, $d_n p^n = A_{n+1} - A_n$이므로 $d_n$도 $x$로 정해진다. 따라서 $p$진 전개는 많아야 하나이고 (1)의 (ii)가 성립한다.

이제 $x \in \widehat{\mathbb{Z}}_p$가 $p$진 전개를 갖는다는 것을 보인다. 정수 $n \ge 0$마다 $x \equiv a_n \pmod{p^n}$이고 $0 \le a_n < p^n$인 하나뿐인 정수를 $a_n$이라 하자([[completeness-of-p-adic-numbers|p진수체는 유리수체의 완비화이다]]의 (2)의 (i)). $a_0 = 0$이다. $x \equiv a_{n+1} \pmod{p^{n+1}}$이면 $x \equiv a_{n+1} \pmod{p^n}$이므로 $a_{n+1} \equiv a_n \pmod{p^n}$이다. 따라서 $d_n = (a_{n+1} - a_n)/p^n$은 정수이다. $0 \le a_n < p^n$이고 $0 \le a_{n+1} < p^{n+1}$이므로
$$
-p^n < a_{n+1} - a_n < p^{n+1}
$$
이고, 나누면 $-1 < d_n < p$이다. 곧 $0 \le d_n \le p - 1$이다. $d_n$은 식으로 정해지므로 $(d_n)_{n \ge 0}$은 $p$진 자릿수열이다([[recursion-theorem|재귀 정리]]의 (1)). 그 부분합은 망원 합([[finite-sums-in-a-ring|환의 유한 합]]의 (6)의 (vi))
$$
\sum_{k=0}^{n-1} (a_{k+1} - a_k) = a_n - a_0 = a_n
$$
이고, 같은 (2)의 (ii)에 의해 $(a_n)$은 $x$로 수렴한다. 따라서 $(d_n)_{n \ge 0}$은 $x$의 $p$진 전개이다. (2)의 전단사는 (1)의 (i)과 (2)의 첫 문장에서 나온다.

**(3)의 증명.** (i) $x$, $y$의 부분합을 $A_n$, $B_n$이라 하자. $x \equiv A_n$이고 $y \equiv B_n \pmod{p^n}$이므로 $|x - y|_p \le p^{-n}$, 곧 $x \equiv y \pmod{p^n}$인 것은 정확히 $A_n \equiv B_n \pmod{p^n}$일 때이다. 두 정수가 $0$ 이상 $p^n$ 미만이므로 이것은 $A_n = B_n$과 같은 말이다. $k < n$인 모든 $k$에서 $d_k = e_k$이면 $A_n = B_n$이다. 거꾸로 $A_n = B_n$이면, $0 \le l \le n$인 모든 정수 $l$에서 $A_l \equiv A_n = B_n \equiv B_l \pmod{p^l}$이므로 같은 까닭으로 $A_l = B_l$이고, $l < n$이면 $d_l p^l = A_{l+1} - A_l = B_{l+1} - B_l = e_l p^l$이다.

(ii) $0$의 $p$진 전개는 모든 자릿수가 $0$인 자릿수열이다. (i)을 $y = 0$에 쓰면 첫 문장이 나온다. $x \ne 0$이고 $p$의 지수가 $h$이면 $h \ge 0$이고 $|x|_p = p^{-h}$이므로, $x \in p^h\widehat{\mathbb{Z}}_p$이고 $x \notin p^{h+1}\widehat{\mathbb{Z}}_p$이다. 첫 문장에 의해 $k < h$이면 $d_k = 0$이고 $d_h \ne 0$이다. $x$가 가역원인 것은 $x \notin p\widehat{\mathbb{Z}}_p$인 것이므로([[p-adic-integers|p진 정수환]]의 (2)의 (i)) $d_0 \ne 0$인 것과 같다.

**(4)의 증명.** (i) $y$의 부분합을 $B_n$이라 하면
$$
\begin{aligned}
A_{m+n} &= A_m + \sum_{k=0}^{n-1} d_{m+k}\,p^{m+k} \\
&= A_m + p^m B_n
\end{aligned}
$$
이다. $n \ge 1$일 때 $|x - A_{m+n}|_p \le p^{-(m+n)} \le p^{-n}$이므로 $n$번째 항이 $A_{m+n}$인 수열은 $x$로 수렴한다. 오른쪽은 [[continuity-of-field-operations|절댓값과 극한]]의 (2)에 의해 $A_m + p^m y$로 수렴한다. 극한은 하나뿐이므로 두 값이 같다.

(ii) (ii)의 자릿수열을 $p$진 전개로 갖는 $p$진 정수를 $x'$이라 하자. $x'$의 처음 $m$개의 자릿수는 $0$이고 그 뒤의 자릿수는 $x$의 자릿수이므로, (i)을 $x'$에 쓰면 $x' = 0 + p^m x$이다.

**(5)의 증명.** $k \ge m$인 모든 $k$에서 $d_k = 0$이면 $n \ge m$인 모든 $n$에서 $A_n = A_m$이다. 따라서 $x = A_m$이고 $0 \le A_m < p^m$이다. 거꾸로 $x$가 $0 \le x < p^m$인 정수라 하자. $n \ge m$이면 $x$는 $x \equiv x \pmod{p^n}$이고 $0 \le x < p^n$인 정수이므로 (1)의 (ii)에 의해 $A_n = x$이다. 따라서 $k \ge m$이면 $d_k p^k = A_{k+1} - A_k = 0$이다. $x$가 $0$ 이상인 정수이면 $x < p^x$이므로($p^x \ge 2^x > x$) $m = x$로 두어 마지막 문장을 얻는다.

**(6)의 증명.** $h$를 $x$에서 $p$의 지수라 하고 $u = p^{-h}x$라 하면 $|u|_p = 1$이다. $u$의 $p$진 전개를 $(d_k)_{k \ge 0}$이라 하면 (3)의 (ii)에 의해 $d_0 \ne 0$이고, 그 부분합에 $p^h$을 곱한 수열은 $p^h u = x$로 수렴한다. 거꾸로 $(h', (e_k)_{k \ge 0})$이 진술의 조건을 만족하면, 주어진 수열에 $p^{-h'}$을 곱한 수열, 곧 $(e_k)_{k \ge 0}$의 부분합의 수열은 $p^{-h'}x$로 수렴한다. 따라서 $(e_k)_{k \ge 0}$은 $p^{-h'}x$의 $p$진 전개이고 (2)에 의해 $p^{-h'}x \in \widehat{\mathbb{Z}}_p$이다. $e_0 \ne 0$이므로 이 원소는 가역원이고 $|x|_p = p^{-h'}$이다. 그러므로 $h' = h$이고, (1)의 (i)에 의해 두 자릿수열이 같다. $\blacksquare$
:::

## 예시와 반례

:::example[3진 정수 2/5 의 처음 네 자릿수]
$5a \equiv 2 \pmod{3^n}$이고 $0 \le a < 3^n$인 정수가 $A_n$입니다. $n = 1, 2, 3, 4$에서 차례로 $1$, $4$, $22$, $49$입니다. $5 \cdot 49 = 245 = 3 \cdot 81 + 2$로 마지막 것을 확인할 수 있습니다. 이웃한 것의 차 $1$, $3$, $18$, $27$을 $1$, $3$, $9$, $27$로 나누면 자릿수는 낮은 자리부터 $1, 1, 2, 1$입니다.
:::

:::example[7진수로 쓴 자연수와 분모에 7 이 든 수]
$100 = 2 + 0 \cdot 7 + 2 \cdot 7^2$이므로 $\widehat{\mathbb{Z}}_7$에서 $100$의 자릿수는 낮은 자리부터 $2, 0, 2$이고 그 뒤는 모두 $0$입니다. $\dfrac{100}{7}$은 $7$진 정수가 아닙니다. (6)의 꼴로 쓰면 $h = -1$이고
$$
\frac{100}{7} = 2 \cdot 7^{-1} + 0 + 2 \cdot 7
$$
입니다. 자릿수는 그대로이고 자리만 하나 내려갑니다.
:::

:::counterexample[자릿수마다 더하면]
합의 자릿수는 자릿수마다의 합이 아닙니다. $\widehat{\mathbb{Z}}_3$에서 $2$의 자릿수는 $2, 0, 0, \dots$인데 $2 + 2 = 4$의 자릿수는 $1, 1, 0, 0, \dots$입니다. $\{0, 1, \dots, p - 1\}$을 벗어난 값이 나오면 $p$로 나눈 몫을 다음 자리로 올려야 합니다. 처음 $n$개의 자릿수가 합의 처음 $n$개의 자릿수를 정한다는 것은 참입니다. 합동이 덧셈과 맞기 때문입니다.
:::

:::counterexample[p진수체의 원소를 자릿수 0 을 앞에 두고 쓰면]
(6)에서 $d_0 \ne 0$이라는 조건을 빼면 쌍이 하나로 정해지지 않습니다. $\mathbb{Q}_5$의 $1$은 $h = 0$과 자릿수 $1, 0, 0, \dots$으로도, $h = -1$과 자릿수 $0, 1, 0, 0, \dots$으로도 쓸 수 있습니다.
:::

## 확인 질문

:::check[2진 자릿수가 낮은 자리부터 0, 0, 1 로 시작하는 2진 정수의 2진 절댓값은?]
$\dfrac{1}{4}$입니다. $d_k \ne 0$인 가장 작은 $k$가 $2$이므로 (3)의 (ii)에 의해 $2$의 지수가 $2$입니다. 뒤의 자릿수는 상관없습니다.
:::

:::check[어떤 p진 정수의 자릿수를 하나만 바꾸면 얼마나 움직이는가?]
$p^k$의 자리의 자릿수를 $d$에서 $d'$으로 바꾸면 $k$보다 큰 $n$에서 부분합이 모두 $(d' - d)p^k$만큼 바뀌므로, 극한도 $(d' - d)p^k$만큼 바뀝니다. $0 < |d' - d| < p$이므로 $p \nmid d' - d$이고, 두 수의 거리는 꼭 $p^{-k}$입니다. 높은 자리를 바꿀수록 조금 움직입니다.
:::
