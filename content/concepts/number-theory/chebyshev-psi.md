---
title: 체비쇼프 함수 ψ
title_en: The Chebyshev Function ψ
aliases: [체비쇼프의 프사이 함수, 둘째 체비쇼프 함수, 폰 망골트 함수의 합, Chebyshev psi function, second Chebyshev function]
kind: definition
field: number-theory
msc: ["11N05", "11A25"]
level: undergrad
summary: 실수 x 에 대하여 x 이하인 자연수 n 에 걸친 폰 망골트 함수 Λ(n) 의 합을 ψ(x) 로 쓴다. ψ(x) 는 x 이하인 소수 p 마다 c_p(x) ln p 를 더한 것이고, ψ(x) − ϑ(x) 는 √x 이하인 소수에서만 생긴다. x ≥ 1 이면 0 ≤ ψ(x) − ϑ(x) ≤ (√x − 1) ln x 이고 ψ(x) ≤ x ln 4 + (√x − 1) ln x 이며, x ≥ 0 이면 ψ(x) ≤ (2 + ln 4)x 이다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, real-number-arithmetic, real-order-axioms, order-properties-of-reals, finite-sum-of-reals, splitting-and-shifting-finite-sums, linearity-and-order-of-finite-sums, sum-over-a-finite-set, natural-logarithm, laws-of-logarithm, floor-function, square-root-exists, prime-counting, chebyshev-theta, von-mangoldt-function]
proof: full
sources:
  - ref: mathlib4-prime-estimates
    loc: Mathlib/NumberTheory/Chebyshev.lean 의 머리 주석 (Chebyshev.lean:18–57), psi 의 정의 (68–70), psi_nonneg (82), psi_eq_zero_of_lt_two (107), psi_eq_psi_coe_floor (160), psi_mono (169), psi_eq_sum_mul_log_prime (269–291), psi_le_primeCounting_mul_log' (301), theta_le_psi (432), abs_psi_sub_theta_le_sqrt_mul_log (441–470), psi_le (471–480), psi_le_const_mul_self (482–497), psi_eq_log_lcmUpto (309–312), psi_sub_theta_eq_sum_not_prime (508–515)
    checked: original
    note: "출처는 실수 x 에서 ψ x 를 0 < n ≤ ⌊x⌋ 인 자연수 n 에 걸친 Λ n 의 합으로 정의하고(68–70) 0 이상, x < 2 이면 0, ψ x = ψ ⌊x⌋, 단조를 진술한다(82, 107, 160, 169). 이 항목의 (1), (2)와 같은 내용이다. ψ n = Σ_{p ≤ n} (p.log n) log p(269)가 (3)의 첫 식이고, ψ x ≤ π⌊x⌋ · log x(301)가 (5)의 (i)이며, θ x ≤ ψ x(432)와 ψ x − θ x 가 소수가 아닌 n 에 걸친 Λ n 의 합이라는 것(508)이 (4)의 첫 부등식과 (3)의 둘째 식의 바탕이다. 출처의 ψ − θ 의 위 어림은 |ψ x − θ x| ≤ 2√x log x(441)이고, ψ − θ 를 지수 n ≥ 2 마다 θ(x^{1/n}) 의 합으로 쓴 뒤 θ 의 위 어림으로 증명한다(441–470). 이 항목의 (4)는 소수 p ≤ √x 마다 (c_p(x) − 1) ln p ≤ ln x 로 어림해 상수 2 대신 1 과 √x − 1 을 얻는다. 출처의 psi_le 는 ψ x ≤ log 4 · x + 2√x log x(472)이고, psi_le_const_mul_self 는 x ≥ 0 에서 ψ x ≤ (log 4 + 4)x 이다(484). 이 항목의 (5)의 (ii)는 둘째 항이 (√x − 1) ln x 인 같은 꼴의 어림이고, (iii)은 상수가 2 + ln 4 인 같은 꼴의 어림이다. 출처는 또 자연수 n 에서 ψ n 이 1 부터 n 까지의 최소공배수의 로그라는 것을 증명하며(psi_eq_log_lcmUpto, 309–312), 예시 'x = 10 에서의 값'의 ψ(10) = ln 2520 은 그 정리의 n = 10 인 경우이다(2520 은 1 부터 10 까지의 최소공배수이다)."
  - ref: villarino-mertens-proof
    loc: 3.5절 'Proof the the Grossehilfsatz 1', (3.5.4) 와 Theorem 11 의 증명, (3.5.5), pp. 14–15
    checked: original
    note: "출처는 θ(x) + θ(√x) + θ(∛x) + ⋯ 를 χ(x) 로 둔다((3.5.4)). 이것은 ψ(x) 와 같은 수이고(이 항목의 (3)의 첫 식에서 c_p(x) ln p 를 지수 k 마다 나누어 모으면 k 번째 묶음이 θ(x^{1/k}) 이다), 출처는 이 함수를 χ 로 쓴다. 출처에서 ψ 는 참고문헌의 논문 제목에만 나온다. 출처는 Theorem 11 의 증명에서 (3.5.5) χ(x) − χ(x/2) < x 를 x, x/2, x/4, … 에 써서 더해 χ(x) < 2x 를 얻고, 그로부터 θ(x) < 2x 를 얻는다(pp. 14–15). χ(x) < 2x 는 이 항목의 (5)의 (iii)과 같은 꼴(ψ(x) ≤ 상수 · x)의 어림이고, 출처의 상수는 2 이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. ψ(16) = ln 720720, Σ_{p≤13} 1/p 재계산, Villarino 의 Λ·Mangoldt 검색 재확인."
added: 2026-12-15
---

:::statement
$\Lambda$와 소수의 거듭제곱, $c_p(x)$는 [[von-mangoldt-function|폰 망골트 함수]]의 것이고, $\vartheta$는 [[chebyshev-theta|체비쇼프 함수 ϑ]]의 것이다. $\operatorname{Pr}(x)$, $|\operatorname{Pr}(x)|$와 소수 위의 합 $\sum_{p \le x}$는 [[prime-counting|x 이하인 소수의 집합과 개수]]의 것이고, $\ln$은 [[natural-logarithm|자연로그]]의 것이며, 바닥 $\lfloor x \rfloor$는 [[floor-function|바닥 함수]]의 것이고, $\sqrt{x}$는 [[square-root-exists|제곱근의 존재]]의 것이다. 실수의 유한 합 $\sum_{n=m}^{N}$과 빈 합은 [[finite-sum-of-reals|실수의 유한 합]]의 것이다.

**정의.** 실수 $x$에 대하여
$$
\psi(x) =
\begin{cases}
\displaystyle\sum_{n=1}^{\lfloor x \rfloor} \Lambda(n), & x \ge 0, \\
0, & x < 0
\end{cases}
$$
로 둔다($0 \le x < 1$이면 $\lfloor x \rfloor = 0$이고 빈 합 $0$이다). 함수 $\psi : \mathbb{R} \to \mathbb{R}$를 **체비쇼프 함수**(Chebyshev function) $\psi$라 한다.

다음이 성립한다. 아래에서 $x$, $y$는 실수이다.

1. (바닥과 작은 수) $\psi(x) = \psi(\lfloor x \rfloor)$이다. $x < 2$이면 $\psi(x) = 0$이다.
2. (한 칸씩과 단조성) 자연수 $n$에 대하여 $\psi(n) - \psi(n - 1) = \Lambda(n)$이다. $0 \le \psi(x)$이고, $x \le y$이면 $\psi(x) \le \psi(y)$이다. $0 \le x \le y$이면
   $$
   \psi(y) - \psi(x) = \sum_{n = \lfloor x \rfloor + 1}^{\lfloor y \rfloor} \Lambda(n)
   $$
   이다.
3. (소수마다 묶기) $x \ge 1$이면
   $$
   \begin{aligned}
   &\psi(x) = \sum_{p \le x} c_p(x) \ln p, \\
   &\psi(x) - \vartheta(x) \\
   &\quad = \sum_{p \le \sqrt{x}} \bigl(c_p(x) - 1\bigr) \ln p
   \end{aligned}
   $$
   이다.
4. ($\psi$와 $\vartheta$의 차) 모든 $x$에서 $\vartheta(x) \le \psi(x)$이다. $x \ge 1$이면
   $$
   \begin{aligned}
   0 &\le \psi(x) - \vartheta(x) \\
   &\le |\operatorname{Pr}(\sqrt{x})| \ln x \\
   &\le (\sqrt{x} - 1) \ln x
   \end{aligned}
   $$
   이다.
5. (위 어림)
   - (i) $x \ge 1$이면 $\psi(x) \le |\operatorname{Pr}(x)| \ln x$이다.
   - (ii) $x \ge 1$이면 $\psi(x) \le x \ln 4 + (\sqrt{x} - 1) \ln x$이다.
   - (iii) $x \ge 0$이면 $\psi(x) \le (2 + \ln 4)\, x$이다.
:::

:::english
$\Lambda$, prime powers and $c_p(x)$ are as in the entry on the von Mangoldt function, and $\vartheta$ is as in the entry on the Chebyshev function $\vartheta$. $\operatorname{Pr}(x)$, $|\operatorname{Pr}(x)|$ and the sum over primes $\sum_{p \le x}$ are as in the entry on the set and number of primes up to $x$; $\ln$ is the natural logarithm, $\lfloor x \rfloor$ the floor, and $\sqrt{x}$ the square root. Finite sums $\sum_{n=m}^{N}$ and empty sums are as in the entry on finite sums of real numbers.

**Definition.** For a real number $x$, let
$$
\psi(x) =
\begin{cases}
\displaystyle\sum_{n=1}^{\lfloor x \rfloor} \Lambda(n), & x \ge 0, \\
0, & x < 0
\end{cases}
$$
(if $0 \le x < 1$, then $\lfloor x \rfloor = 0$ and this is the empty sum $0$). The function $\psi : \mathbb{R} \to \mathbb{R}$ is called the **Chebyshev function** $\psi$.

The following hold, where $x$, $y$ are real numbers.

1. (Floor and small arguments) $\psi(x) = \psi(\lfloor x \rfloor)$. If $x < 2$, then $\psi(x) = 0$.
2. (One step at a time and monotonicity) For a natural number $n$, $\psi(n) - \psi(n - 1) = \Lambda(n)$. $0 \le \psi(x)$, and $\psi(x) \le \psi(y)$ whenever $x \le y$. If $0 \le x \le y$, then
   $$
   \psi(y) - \psi(x) = \sum_{n = \lfloor x \rfloor + 1}^{\lfloor y \rfloor} \Lambda(n).
   $$
3. (Grouping by primes) If $x \ge 1$, then
   $$
   \begin{aligned}
   &\psi(x) = \sum_{p \le x} c_p(x) \ln p, \\
   &\psi(x) - \vartheta(x) \\
   &\quad = \sum_{p \le \sqrt{x}} \bigl(c_p(x) - 1\bigr) \ln p.
   \end{aligned}
   $$
4. (Difference of $\psi$ and $\vartheta$) $\vartheta(x) \le \psi(x)$ for all $x$. If $x \ge 1$, then
   $$
   \begin{aligned}
   0 &\le \psi(x) - \vartheta(x) \\
   &\le |\operatorname{Pr}(\sqrt{x})| \ln x \\
   &\le (\sqrt{x} - 1) \ln x.
   \end{aligned}
   $$
5. (Upper bounds)
   - (i) If $x \ge 1$, then $\psi(x) \le |\operatorname{Pr}(x)| \ln x$.
   - (ii) If $x \ge 1$, then $\psi(x) \le x \ln 4 + (\sqrt{x} - 1) \ln x$.
   - (iii) If $x \ge 0$, then $\psi(x) \le (2 + \ln 4)\, x$.
:::

## 직관

$\vartheta(x)$는 $x$ 이하인 소수 $p$마다 $\ln p$를 한 번 더하고, $\psi(x)$는 $x$ 이하인 소수의 거듭제곱 $p^k$마다 $\ln p$를 한 번 더합니다. 그래서 소수 $p$는 $\psi(x)$에 $c_p(x)$번, 곧 $p, p^2, \dots, p^{c_p(x)}$의 개수만큼 들어갑니다((3)). 두 함수가 갈라지는 것은 $p^2 \le x$인 소수, 곧 $p \le \sqrt{x}$인 소수에서뿐이고, 그런 소수는 많아야 $\sqrt{x} - 1$개이며 하나가 보태는 양은 $\ln x$를 넘지 않습니다((4)). 이 차는 $x$보다 훨씬 느리게 자라므로, $x$에 비례하는 크기를 따질 때는 $\psi$와 $\vartheta$를 바꿔 써도 됩니다.

$\psi$를 따로 두는 까닭은 다음 항목의 체비쇼프 항등식에 있습니다. 계승의 로그를 $\Lambda$로 쓰면 소수마다 지수를 따로 셀 필요가 없어지고, 그 식에 나타나는 합이 바로 $\psi$입니다.

(4)의 위 어림은 $x = 4$에서 정확하지는 않지만 차이가 작습니다. $\psi(4) - \vartheta(4) = \Lambda(4) = \ln 2$이고 $(\sqrt{4} - 1) \ln 4 = 2 \ln 2$입니다. $1 \le x < 4$에서는 $\sqrt{x}$ 이하인 소수가 없어 차가 $0$이고, $x = 1$에서는 위 어림도 $0$입니다.

## 증명

:::proof
실수의 순서는 [[order-properties-of-reals|실수의 순서의 성질]]의 번호를 "순서의"로 인용한다. 소수 $p$에서 $0 < \ln p$이고, [[von-mangoldt-function|폰 망골트 함수]]의 (1)의 (ii)에 의해 모든 자연수 $n$에서 $0 \le \Lambda(n)$이다.

**(1)** $x < 0$이면 [[floor-function|바닥 함수]]의 (1)에 의해 $\lfloor x \rfloor \le x < 0$이므로 양변이 $0$이다. $x \ge 0$이면 바닥 함수의 (1)의 (i)에 의해 $0 \le \lfloor x \rfloor$이고, 정수 $\lfloor x \rfloor$의 바닥은 바닥 함수의 (3)에 의해 $\lfloor x \rfloor$ 자신이므로 두 합이 같다. $0 \le x < 2$이면 $\lfloor x \rfloor$은 $0$이거나 $1$이고, 합은 빈 합 $0$이거나 $\Lambda(1) = 0$이다(폰 망골트 함수의 (1)의 (i)).

**(2)** 자연수 $n$에서 $\psi(n) = \sum_{k=1}^{n} \Lambda(k)$, $\psi(n - 1) = \sum_{k=1}^{n-1} \Lambda(k)$이므로 [[finite-sum-of-reals|실수의 유한 합]]의 (3)에 의해 차는 $\Lambda(n)$이다. $x \ge 0$이면 항이 모두 $0$ 이상이므로 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (6)에 의해 $0 \le \psi(x)$이고, $x < 0$이면 $\psi(x) = 0$이다. $0 \le x \le y$이면 바닥 함수의 (2)에 의해 $\lfloor x \rfloor \le \lfloor y \rfloor$이고, [[splitting-and-shifting-finite-sums|유한 합의 쪼개기와 첨자 옮기기]]의 (1)에 의해
$$
\sum_{n=1}^{\lfloor y \rfloor} \Lambda(n) = \sum_{n=1}^{\lfloor x \rfloor} \Lambda(n) + \sum_{n=\lfloor x \rfloor + 1}^{\lfloor y \rfloor} \Lambda(n)
$$
이며, 마지막 합은 유한 합의 선형성과 부등식의 (6)에 의해 $0$ 이상이다. $x < 0$이면 $\psi(x) = 0 \le \psi(y)$이다.

**(3)** $x \ge 1$이라 하자. 폰 망골트 함수의 (5)를 $g(n) = 1$에 쓰면, 유한 합의 선형성과 부등식의 (2)에 의해 $\sum_{k=1}^{c_p(x)} 1 = c_p(x)$이므로 첫 식을 얻는다. [[chebyshev-theta|체비쇼프 함수 ϑ]]의 정의에 의해 $\vartheta(x) = \sum_{p \le x} \ln p$이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i)에 의해
$$
\psi(x) - \vartheta(x) = \sum_{p \le x} \bigl(c_p(x) - 1\bigr) \ln p
$$
이다. $x = \sqrt{x}\sqrt{x} \ge \sqrt{x}$이므로([[square-root-exists|제곱근의 존재]]의 (2)에 의해 $1 \le \sqrt{x}$) [[prime-counting|x 이하인 소수의 집합과 개수]]의 (5)의 (ii)에 의해 이 합은 $p \le \sqrt{x}$인 소수에 걸친 합과 $\sqrt{x} < p \le x$인 소수에 걸친 합의 합이다. 뒤의 합의 항은 폰 망골트 함수의 (4)의 (ii)에 의해 $c_p(x) = 1$이어서 모두 $0$이다.

**(4)** $x < 2$이면 (1)과 체비쇼프 함수 ϑ의 (1)에 의해 $\psi(x) = 0 = \vartheta(x)$이다. $x \ge 2$이면 아래의 $0 \le \psi(x) - \vartheta(x)$에 의해 $\vartheta(x) \le \psi(x)$이다.

$x \ge 1$이라 하고 $p \le \sqrt{x}$인 소수 $p$를 보자. $p \le \sqrt{x} \le x$이므로 폰 망골트 함수의 (4)의 (ii)에 의해 $c_p(x) \ge 1$이고, (4)의 (i)에 의해 $c_p(x) \ln p \le \ln x$이므로
$$
\begin{aligned}
0 &\le \bigl(c_p(x) - 1\bigr) \ln p \\
&\le \ln x - \ln p \le \ln x
\end{aligned}
$$
이다. 이것을 (3)의 둘째 식에서 더하면, 유한집합 위의 합의 (4)의 (ii), (iv)에 의해 $0 \le \psi(x) - \vartheta(x) \le |\operatorname{Pr}(\sqrt{x})| \ln x$이다.

$M = \lfloor \sqrt{x} \rfloor$은 바닥 함수의 (1)의 (i)과 $1 \le \sqrt{x}$에 의해 자연수이고 $M \le \sqrt{x}$이다. x 이하인 소수의 집합과 개수의 (1)의 (i), (iii)에 의해 $|\operatorname{Pr}(\sqrt{x})| = |\operatorname{Pr}(M)| \le M - 1 \le \sqrt{x} - 1$이고, $0 \le \ln x$이므로(자연로그의 (3)) 마지막 부등식이 나온다.

**(5)** (i) $x \ge 1$이면 (3)의 첫 식과 폰 망골트 함수의 (4)의 (i)의 $c_p(x) \ln p \le \ln x$에 의해, 유한집합 위의 합의 (4)의 (ii), (iv)로 $\psi(x) \le |\operatorname{Pr}(x)| \ln x$이다.

(ii) $x \ge 1$이면 (4)와 체비쇼프 함수 ϑ의 (5)의 (i)에 의해
$$
\begin{aligned}
\psi(x) &= \vartheta(x) + \bigl(\psi(x) - \vartheta(x)\bigr) \\
&\le x \ln 4 + (\sqrt{x} - 1) \ln x
\end{aligned}
$$
이다.

(iii) $0 \le x < 1$이면 $\psi(x) = 0 \le (2 + \ln 4)x$이다. $x \ge 1$이라 하자. [[laws-of-logarithm|로그의 성질]]의 (4)와 자연로그의 (6)에 의해
$$
\ln x = 2 \ln \sqrt{x} \le 2(\sqrt{x} - 1)
$$
이다. $\sqrt{x} - 1 \ge 0$이므로 이것을 곱하면
$$
\begin{aligned}
(\sqrt{x} - 1) \ln x &\le 2(\sqrt{x} - 1)^2 \\
&= 2x - 4\sqrt{x} + 2 \le 2x
\end{aligned}
$$
이고(마지막은 $2 \le 4 \le 4\sqrt{x}$), (ii)와 합치면 $\psi(x) \le x \ln 4 + 2x$이다.
:::

## 예시와 반례

:::example[x = 10 에서의 값]
$10$ 이하인 소수의 거듭제곱은 $2, 3, 4, 5, 7, 8, 9$이므로
$$
\begin{aligned}
\psi(10) &= 3 \ln 2 + 2 \ln 3 + \ln 5 + \ln 7 \\
&= \ln 2520
\end{aligned}
$$
입니다. $c_2(10) = 3$, $c_3(10) = 2$, $c_5(10) = c_7(10) = 1$이 (3)의 첫 식의 계수입니다. $\vartheta(10) = \ln 210$이므로 $\psi(10) - \vartheta(10) = 2 \ln 2 + \ln 3 = \ln 12$이고, $\sqrt{10}$ 이하인 소수는 $2, 3$이므로 (4)의 가운데 어림은 $2 \ln 10 = \ln 100$입니다.
:::

:::counterexample[(5)의 (iii)에서 x ≥ 0 을 빼면]
$x < 0$이면 $\psi(x) = 0$이지만 $(2 + \ln 4)x < 0$이므로 부등식이 거짓입니다. 예를 들어 $x = -1$이면 $\psi(-1) = 0 > -(2 + \ln 4)$입니다.
:::

## 확인 질문

:::check[$\psi(9) - \psi(8)$과 $\psi(8) - \psi(7)$은?]
(2)에 의해 각각 $\Lambda(9) = \ln 3$과 $\Lambda(8) = \ln 2$입니다. $\vartheta$는 이 두 자리에서 변하지 않습니다.
:::

:::check[$1 \le x < 4$이면 $\psi(x) - \vartheta(x)$는?]
$\sqrt{x} < 2$이므로 $\sqrt{x}$ 이하인 소수가 없고, (3)의 둘째 식은 빈 합이어서 $0$입니다. 실제로 $4$보다 작은 소수의 거듭제곱 $2, 3$은 모두 소수입니다.
:::
