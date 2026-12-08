---
title: 펠 방정식의 모든 해
title_en: All Solutions of Pell's Equation
aliases: [펠 방정식의 해의 구조, 기본해의 거듭제곱, structure of solutions of Pell's equation, all solutions of Pell's equation, powers of the fundamental solution]
kind: theorem
field: number-theory
msc: ["11D09"]
level: undergrad
summary: 펠 방정식의 기본해 (x₁, y₁) 로 ε = x₁ + y₁√d 라 하고 εⁿ = x_n + y_n√d 로 정수 x_n, y_n 을 정하면, 펠 방정식의 양의 해는 정확히 (x_n, y_n)(n 은 자연수)이고 n 마다 서로 다르다. 펠 방정식의 해 전체는 부호를 붙인 (±x_n, ±y_n)(n ≥ 0)이고, 노름이 1 인 ℤ[√d] 의 가역원은 정확히 ±εⁿ, ±(ε′)ⁿ 이다. x_n, y_n 은 점화식 x_{n+1} = x₁x_n + dy₁y_n, y_{n+1} = x₁y_n + y₁x_n 으로 구한다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, archimedean-property, bernoulli-inequality, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, real-quadratic-integers, pell-equation, existence-of-pell-solutions, fundamental-solution-of-pell]
proof: full
sources:
  - ref: oi-wiki-continued-fraction-pell
    loc: "Pell 方程, 解的结构 절의 Pell 方程 소절, 定理와 증명, pell-equation.md:48–72"
    checked: original
    note: "출처의 定理(50–55행)는 기본해 (x₁, y₁) 에 대하여 펠 방정식의 해 전체가 x + y√D = ±(x₁ + y₁√D)^k(k ∈ ℤ)인 (x, y) 의 집합이라고 진술한다. 이 사이트는 음의 지수를 정의하지 않으므로, 이 항목의 (5)는 같은 집합을 εⁿ, −εⁿ, (ε′)ⁿ, −(ε′)ⁿ(n ≥ 0)으로 쓴다. 출처의 증명(57–72행)은 제1사분면에 다른 해가 있다면 x_k + y_k√D < x + y√D < x_{k+1} + y_{k+1}√D 인 k ≥ 0 이 있다고 두고 x_k − y_k√D 를 곱해 1 과 기본해 사이의 해를 얻는다. 그런 k 가 있다는 것은 증명하지 않는다. 이 항목의 (3)이 그것을 베르누이 부등식, 아르키메데스 성질, 정렬 원리로 증명하고, (4)의 증명이 같은 곱하기 논법이다. 48행은 (x₁ + y₁√D)^k 로 정한 (x_k, y_k) 가 모두 제1사분면의 해라고 적는다(이 항목의 (2))."
  - ref: greicius-elementary-number-theory
    loc: "Unit groups of quadratic extensions, th_quad_rings_units (2), source/s_quad_ring_units.ptx:61–83; '(1) implies (2)' 의 증명, 168–176; cor_quad_ring_units 의 증명, 190–216"
    checked: original
    note: "출처 th_quad_rings_units (2)는 제곱인수 없는 d 에 대하여 𝒪_K^* = {±ε_dⁿ : n ∈ ℤ} 라고 진술한다. 출처의 𝒪_K^* 는 노름이 −1 인 가역원도 포함하고 d ≡ 1 (mod 4) 이면 반정수 계수를 포함하므로, 이 항목의 (5)의 노름이 1 인 가역원의 집합과는 다른 집합이다. 출처의 '(1) implies (2)' 의 증명(168–176행)은 u 가 (1, ∞) 에 있다고 둘 수 있다는 데까지 적는다. cor_quad_ring_units 의 증명(200–209행)은 εⁿ = r_n + s_n√d 의 점화식 r_{n+1} = r₁r_n + s₁s_nd, s_{n+1} = r₁s_n + r_ns₁ 을 적으며, 이것이 이 항목의 (1)의 점화식이다. 예시 'd = 11: 기본해 (10, 3) 의 거듭제곱'의 표가 이 점화식으로 계산한다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산과 순서는 [[real-number-arithmetic|실수의 계산 법칙]], [[real-order-axioms|실수의 순서 공리]], [[order-properties-of-reals|실수의 순서의 성질]]의 것이고, 거듭제곱 $\alpha^n$($n$은 $0$ 이상인 정수)은 [[power-of-a-real-number|실수의 거듭제곱]]의 것, 역수 $\alpha^{-1}$은 실수의 역수이다. 켤레 $\alpha'$과 노름 $N_d(\alpha)$는 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것이고, $\mathbb{Z}[\sqrt{d}]$와 그 가역원은 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 것이다. 펠 방정식, 그 해와 양의 해는 [[pell-equation|펠 방정식]]의 것이고, 펠 방정식의 기본해는 [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 것이다.

**설정.** $d$를 제곱수가 아닌 자연수, $(x_1, y_1)$을 펠 방정식의 기본해라 하고 $\varepsilon = x_1 + y_1\sqrt{d}$라 하자. $0$ 이상인 정수 $n$마다 $\varepsilon^n \in \mathbb{Z}[\sqrt{d}]$이므로 $\varepsilon^n = x_n + y_n\sqrt{d}$인 정수 $x_n$, $y_n$이 정확히 하나씩 있다. $n = 1$이면 이 $x_1$, $y_1$은 기본해의 두 좌표이다.

다음이 성립한다.

1. (점화식과 켤레) $x_0 = 1$, $y_0 = 0$이고, $0$ 이상인 모든 정수 $n$에서
   $$
   \begin{aligned}
   x_{n+1} &= x_1x_n + dy_1y_n, \\
   y_{n+1} &= x_1y_n + y_1x_n
   \end{aligned}
   $$
   이다. 또 $(\varepsilon^n)' = (\varepsilon')^n = x_n - y_n\sqrt{d}$이고, 이것은 $(\varepsilon^n)^{-1}$과 같다.
2. (해와 크기) $0$ 이상인 모든 정수 $n$에서 $(x_n, y_n)$은 펠 방정식의 해이고, $n \ge 1$이면 양의 해이다. 또 $1 \le \varepsilon^n < \varepsilon^{n+1}$이고 $x_n < x_{n+1}$, $y_n < y_{n+1}$이다.
3. (거듭제곱 사이에 끼우기) $u \ge 1$인 모든 실수 $u$에 대하여 $\varepsilon^n \le u < \varepsilon^{n+1}$인 $0$ 이상인 정수 $n$이 정확히 하나 있다.
4. (양의 해 전체) 펠 방정식의 양의 해는 정확히 $(x_n, y_n)$($n$은 자연수)이다. 곧 모든 양의 해 $(x, y)$에 대하여 $(x, y) = (x_n, y_n)$인 자연수 $n$이 정확히 하나 있다.
5. (해 전체와 가역원) 펠 방정식의 해는 정확히 $(sx_n, ty_n)$($n$은 $0$ 이상인 정수, $s$, $t$는 각각 $1$이거나 $-1$)이다. 노름이 $1$인 $\mathbb{Z}[\sqrt{d}]$의 가역원은 정확히 $\varepsilon^n$, $-\varepsilon^n$, $(\varepsilon')^n$, $-(\varepsilon')^n$($n$은 $0$ 이상인 정수)이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic and order of real numbers, powers $\alpha^n$ ($n$ an integer with $n \ge 0$) are powers of real numbers, and $\alpha^{-1}$ is the reciprocal of a real number. The conjugate $\alpha'$ and the norm $N_d(\alpha)$ are as in the entry on $\mathbb{Q}(\sqrt{d})$ inside the reals, and $\mathbb{Z}[\sqrt{d}]$ and its units are as in the entry on $\mathbb{Z}[\sqrt{d}]$ and the norm. Pell's equation, its solutions and positive solutions are as in the entry on Pell's equation, and the fundamental solution of Pell's equation is as in the entry on it.

**Setting.** Let $d$ be a natural number that is not a perfect square, let $(x_1, y_1)$ be the fundamental solution of Pell's equation, and let $\varepsilon = x_1 + y_1\sqrt{d}$. For each integer $n \ge 0$ we have $\varepsilon^n \in \mathbb{Z}[\sqrt{d}]$, so there are unique integers $x_n$, $y_n$ with $\varepsilon^n = x_n + y_n\sqrt{d}$. For $n = 1$ these $x_1$, $y_1$ are the coordinates of the fundamental solution.

The following hold.

1. (Recursion and conjugates) $x_0 = 1$, $y_0 = 0$, and for every integer $n \ge 0$,
   $$
   \begin{aligned}
   x_{n+1} &= x_1x_n + dy_1y_n, \\
   y_{n+1} &= x_1y_n + y_1x_n.
   \end{aligned}
   $$
   Moreover $(\varepsilon^n)' = (\varepsilon')^n = x_n - y_n\sqrt{d}$, and this equals $(\varepsilon^n)^{-1}$.
2. (Solutions and size) For every integer $n \ge 0$, $(x_n, y_n)$ is a solution of Pell's equation, and it is a positive solution if $n \ge 1$. Moreover $1 \le \varepsilon^n < \varepsilon^{n+1}$, $x_n < x_{n+1}$ and $y_n < y_{n+1}$.
3. (Between consecutive powers) For every real number $u \ge 1$ there is exactly one integer $n \ge 0$ with $\varepsilon^n \le u < \varepsilon^{n+1}$.
4. (All positive solutions) The positive solutions of Pell's equation are exactly the pairs $(x_n, y_n)$ with $n$ a natural number. That is, for every positive solution $(x, y)$ there is exactly one natural number $n$ with $(x, y) = (x_n, y_n)$.
5. (All solutions and units) The solutions of Pell's equation are exactly the pairs $(sx_n, ty_n)$ with $n$ an integer, $n \ge 0$, and each of $s$, $t$ equal to $1$ or $-1$. The units of $\mathbb{Z}[\sqrt{d}]$ of norm $1$ are exactly $\varepsilon^n$, $-\varepsilon^n$, $(\varepsilon')^n$, $-(\varepsilon')^n$ with $n$ an integer, $n \ge 0$.
:::

## 직관

기본해 $\varepsilon = x_1 + y_1\sqrt{d}$의 거듭제곱 $\varepsilon, \varepsilon^2, \varepsilon^3, \dots$은 모두 노름이 $1$인 가역원이고 점점 커지므로, 펠 방정식의 양의 해를 끝없이 줍니다((2)). 이 항목의 요점은 그 반대, 곧 양의 해가 이것들뿐이라는 것입니다((4)).

수직선 위에서 보면 $1 = \varepsilon^0 < \varepsilon < \varepsilon^2 < \cdots$은 $1$ 이상인 실수를 $[\varepsilon^n, \varepsilon^{n+1})$ 모양의 칸으로 나눕니다((3)). 양의 해 $u = x + y\sqrt{d}$가 어느 칸 $\varepsilon^n \le u < \varepsilon^{n+1}$에 들어 있다고 합시다. 여기에 $(\varepsilon^n)^{-1}$을 곱하면 $1 \le u(\varepsilon^n)^{-1} < \varepsilon$이 되는데, $u(\varepsilon^n)^{-1}$도 노름이 $1$인 가역원입니다. $1$보다 크면서 $\varepsilon$보다 작은 노름 $1$인 가역원은 없으므로([[fundamental-solution-of-pell|펠 방정식의 기본해]]의 (3)) 그 값은 $1$이고, $u = \varepsilon^n$입니다. 곧 칸의 왼쪽 끝에만 해가 있습니다.

자명하지 않은 해는 부호를 바꾸면 양의 해가 되므로((5)), 해 전체는 $\pm\varepsilon^n$과 그 켤레 $\pm(\varepsilon')^n$에 해당합니다. $n = 0$이 자명한 해 $(\pm 1, 0)$입니다.

## 증명

:::idea
점화식은 곱의 공식이다. "양의 해는 εⁿ 뿐"은 u 를 εⁿ ≤ u < ε^{n+1} 에 끼운 뒤 (εⁿ)⁻¹ 을 곱해 1 ≤ v < ε 인 노름 1 의 가역원 v 를 얻고, 기본해의 최소성으로 v = 1 이라 하는 것이다. 끼울 n 은 베르누이 부등식과 아르키메데스 성질로 위가 막힌 뒤 정렬 원리로 잡는다.
:::

:::hint
(3)에서 $u < \varepsilon^m$인 자연수 $m$ 전체의 집합이 공집합이 아님을 먼저 보인다. $\varepsilon = 1 + (\varepsilon - 1)$이고 $\varepsilon - 1 > 0$이다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)–(Z8)과 (L1)–(L3)은 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들이거나 증명한 것이고, 정수의 합·차·곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같고, 그 번호는 "순서 (4)의 (i)"처럼 짚는다. [[power-of-a-real-number|실수의 거듭제곱]]의 번호는 "거듭제곱 (6)의 (iv)"처럼, [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 번호는 "ℚ(√d) (3)(i)"처럼, [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 번호는 "ℤ[√d] (3)"처럼, [[pell-equation|펠 방정식]]의 번호는 "펠 (1)"처럼, [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 번호는 "기본해 (3)"처럼 짚는다.

설정의 $x_n$, $y_n$이 있고 하나씩인 것은 ℤ[√d] (2)($\varepsilon^n \in \mathbb{Z}[\sqrt{d}]$)와 (1)(iii)이다. 기본해 (3), (4)에 의해 $\varepsilon$은 노름이 $1$인 가역원이고 $\varepsilon > 1$, $\varepsilon' = \varepsilon^{-1}$이다.

**(1)** 거듭제곱의 정의에 의해 $\varepsilon^0 = 1 = 1 + 0\sqrt{d}$이므로 유일성에 의해 $x_0 = 1$, $y_0 = 0$이다. $\varepsilon^{n+1} = \varepsilon\,\varepsilon^n$(거듭제곱 (1))이고, 펠 (4)의 둘째 식에 의해
$$
\begin{aligned}
&(x_1 + y_1\sqrt{d})(x_n + y_n\sqrt{d}) \\
&\quad = (x_1x_n + dy_1y_n) \\
&\qquad + (x_1y_n + x_ny_1)\sqrt{d}
\end{aligned}
$$
이다. 오른쪽의 두 계수는 정수이므로 유일성에 의해 점화식이 성립한다.

ℚ(√d)의 (2)(iv)에 의해 $(\varepsilon^n)' = (\varepsilon')^n$이고, ℤ[√d] (1)(iii)에 의해 $(x_n + y_n\sqrt{d})' = x_n - y_n\sqrt{d}$이다. 거듭제곱 (3)에 의해 $(\varepsilon')^n = (\varepsilon^{-1})^n = (\varepsilon^n)^{-1}$이다.

**(2)** 펠 (6)을 해 $(x_1, y_1)$과 $s = 1$에 쓰면 $(x_n, y_n)$은 펠 방정식의 해이다. $1 < \varepsilon$이므로 거듭제곱 (6)의 (iv)에 의해 $1 \le \varepsilon^n < \varepsilon^{n+1}$이다. $n \ge 1$이면 같은 것을 $n - 1$에 써서 $1 \le \varepsilon^{n-1} < \varepsilon^n$이므로 $\varepsilon^n > 1$이고, 펠 (5)에 의해 $(x_n, y_n)$은 양의 해이다.

$n \ge 1$이면 $\varepsilon^n$과 $\varepsilon^{n+1}$은 $1$보다 큰 노름 $1$의 가역원이고 $\varepsilon^n < \varepsilon^{n+1}$이므로 ℤ[√d] (5)에 의해 $x_n < x_{n+1}$, $y_n < y_{n+1}$이다. $n = 0$이면 기본해 (1)에 의해 $x_0 = 1 < 2 \le x_1$이고 $y_0 = 0 < 1 \le y_1$이다.

**(3)** 먼저 $0 \le k \le l$인 정수 $k$, $l$에 대하여 $\varepsilon^k \le \varepsilon^l$임을 보인다. 거듭제곱 (2)의 (i)에 의해 $\varepsilon^l = \varepsilon^k\varepsilon^{l-k}$이고, 거듭제곱 (6)의 (iv)에 의해 $1 \le \varepsilon^{l-k}$이며 거듭제곱 (6)의 (i)에 의해 $0 < \varepsilon^k$이므로, 순서 (4)의 (iii)에 의해 $\varepsilon^k = \varepsilon^k \cdot 1 \le \varepsilon^k\varepsilon^{l-k} = \varepsilon^l$이다.

$u \ge 1$이라 하고 $B = \{m \in \mathbb{N} : u < \varepsilon^m\}$이라 하자. $\varepsilon - 1 > 0$이므로 [[archimedean-property|아르키메데스 성질]]의 (2)에 의해 $u < m(\varepsilon - 1)$인 자연수 $m$이 있다. $\varepsilon - 1 > 0 > -1$이므로 [[bernoulli-inequality|베르누이 부등식]]에 의해 $\varepsilon^m = (1 + (\varepsilon - 1))^m \ge 1 + m(\varepsilon - 1) > m(\varepsilon - 1) > u$이다. 따라서 $m \in B$이고 $B$는 공집합이 아니다. 정렬 원리의 (2)에 의해 $B$는 최소 원소 $m_0$을 갖는다. $n = m_0 - 1$로 두면 $n \ge 0$이고 $u < \varepsilon^{n+1}$이다. $n = 0$이면 $\varepsilon^0 = 1 \le u$이다. $n \ge 1$이면 $n < m_0$이므로 $n \notin B$이고(최소 원소보다 작은 자연수는 $B$에 없다), 따라서 $u < \varepsilon^n$이 아니며 순서 (1)의 (iii)에 의해 $\varepsilon^n \le u$이다.

유일성: $0 \le n < \tilde{n}$인 두 정수가 모두 조건을 만족한다고 하자. (Z1)에 의해 $n + 1 \le \tilde{n}$이므로 첫 문단에 의해 $\varepsilon^{n+1} \le \varepsilon^{\tilde{n}}$이고, $u < \varepsilon^{n+1} \le \varepsilon^{\tilde{n}} \le u$가 되어 순서 (1)의 (i)에 어긋난다.

**(4)** (2)에 의해 자연수 $n$마다 $(x_n, y_n)$은 양의 해이다. 거꾸로 $(x, y)$가 양의 해라 하고 $u = x + y\sqrt{d}$라 하자. 펠 (1), (5)에 의해 $u$는 노름이 $1$인 가역원이고 $u > 1$이다. (3)에 의해 $\varepsilon^n \le u < \varepsilon^{n+1}$인 $0$ 이상인 정수 $n$이 있다. $v = u(\varepsilon')^n$이라 하자.

- (1)에 의해 $(\varepsilon')^n = (\varepsilon^n)^{-1}$이고, 이것은 거듭제곱 (6)의 (i)과 순서 (6)의 (i)에 의해 양수이다. 순서 (4)의 (i)과 (iii)으로 부등식 $\varepsilon^n \le u < \varepsilon^{n+1}$에 $(\varepsilon^n)^{-1}$을 곱하면 $1 \le v < \varepsilon^{n+1}(\varepsilon^n)^{-1} = \varepsilon$이다(거듭제곱 (2)의 (i)).
- ℤ[√d] (2)에 의해 $\varepsilon' \in \mathbb{Z}[\sqrt{d}]$, $(\varepsilon')^n \in \mathbb{Z}[\sqrt{d}]$이므로 부분환인 $\mathbb{Z}[\sqrt{d}]$에서 $v \in \mathbb{Z}[\sqrt{d}]$이다. ℚ(√d) (3)(i)에 의해 $N_d(v) = N_d(u)N_d(\varepsilon')^n = 1 \cdot N_d(\varepsilon)^n = 1$이므로 ℤ[√d] (3)에 의해 $v$는 노름이 $1$인 가역원이다.

$v > 1$이라면 기본해 (3)에 의해 $\varepsilon \le v$인데, 이것은 $v < \varepsilon$과 어긋난다(순서 (1)의 (i)). 따라서 $1 \le v$이면서 $1 < v$가 아니므로 $v = 1$이다. 그러면 $u = u(\varepsilon')^n\varepsilon^n = v\varepsilon^n = \varepsilon^n$이고, $u = 1$일 수 없으므로 $n \ne 0$, 곧 $n$은 자연수이다. $x + y\sqrt{d} = x_n + y_n\sqrt{d}$이므로 ℤ[√d] (1)(iii)의 유일성에 의해 $(x, y) = (x_n, y_n)$이다.

$n$이 하나뿐인 것: 자연수 $n < \tilde{n}$에 대하여 $(x_n, y_n) = (x_{\tilde{n}}, y_{\tilde{n}})$이라면 $\varepsilon^n = \varepsilon^{\tilde{n}}$이다. 그런데 (2)에 의해 $\varepsilon^n < \varepsilon^{n+1}$이고, (Z1)에 의해 $n + 1 \le \tilde{n}$이므로 (3)의 첫 문단에 의해 $\varepsilon^{n+1} \le \varepsilon^{\tilde{n}}$이어서 $\varepsilon^n < \varepsilon^{\tilde{n}}$이다. 이것은 순서 (1)의 (i)에 어긋난다.

**(5)** 펠 (3)에 의해 $(sx_n, ty_n)$은 모두 해이다. 거꾸로 $(x, y)$가 해라 하자. 자명한 해이면 $(x, y) = (\pm 1, 0) = (\pm x_0, y_0)$이다. 자명하지 않은 해이면 펠 (5)에 의해 네 쌍 $(x, y)$, $(-x, -y)$, $(x, -y)$, $(-x, y)$ 가운데 하나가 양의 해이고, (4)에 의해 그것은 어떤 자연수 $n$에 대한 $(x_n, y_n)$이다. 부호를 되돌리면 $(x, y) = (sx_n, ty_n)$인 $s$, $t$가 있다.

가역원: 펠 (1)에 의해 노름이 $1$인 가역원은 정확히 펠 방정식의 해 $(x, y)$에 해당하는 $x + y\sqrt{d}$이다. 앞 문단과 (1)에 의해 이것은 $x_n + y_n\sqrt{d} = \varepsilon^n$, $-x_n - y_n\sqrt{d} = -\varepsilon^n$, $x_n - y_n\sqrt{d} = (\varepsilon')^n$, $-x_n + y_n\sqrt{d} = -(\varepsilon')^n$ 가운데 하나이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 11: 기본해 (10, 3) 의 거듭제곱]
$y = 1$에서 $1 + 11 = 12$, $y = 2$에서 $1 + 44 = 45$는 제곱수가 아니고 $y = 3$에서 $1 + 99 = 100 = 10^2$이므로, [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 (2)에 의해 기본해는 $(x_1, y_1) = (10, 3)$입니다. (1)의 점화식 $x_{n+1} = 10x_n + 33y_n$, $y_{n+1} = 10y_n + 3x_n$으로

| $n$ | $0$ | $1$ | $2$ | $3$ |
|---|---|---|---|---|
| $x_n$ | $1$ | $10$ | $199$ | $3970$ |
| $y_n$ | $0$ | $3$ | $60$ | $1197$ |

입니다. 예를 들어 $199^2 - 11 \cdot 60^2 = 39601 - 39600 = 1$이고 $3970^2 - 11 \cdot 1197^2 = 15760900 - 15760899 = 1$입니다. (4)에 의해 $x \le 3970$인 양의 해는 이 표의 셋뿐입니다.
:::

:::counterexample[d = 11: 기본해가 아닌 해의 거듭제곱]
(4)는 기본해의 거듭제곱에 대한 진술입니다. 기본해가 아닌 양의 해 $(199, 60)$을 써서 $w = 199 + 60\sqrt{11}$의 거듭제곱을 보면, $w^0 = 1$이고 $m \ge 1$이면 $w^m \ge w > 10 + 3\sqrt{11}$입니다. 그러므로 양의 해 $(10, 3)$은 어떤 $w^m$에도 해당하지 않습니다. 실제로 $w = \varepsilon^2$이어서 $w$의 거듭제곱은 짝수 번째 해 $(x_2, y_2)$, $(x_4, y_4)$, …만 줍니다.
:::

## 확인 질문

:::check[d = 11 에서 해 (−199, 60) 은 (5)의 어느 꼴인가?]
$(-199, 60) = (-x_2, y_2)$이므로 $s = -1$, $t = 1$, $n = 2$입니다. 가역원으로는 $-199 + 60\sqrt{11} = -(199 - 60\sqrt{11}) = -(\varepsilon')^2$입니다.
:::

:::check[d = 6 의 (x_2, y_2) 는?]
$y = 1$에서 $1 + 6 = 7$은 제곱수가 아니고 $y = 2$에서 $1 + 24 = 25 = 5^2$이므로, [[fundamental-solution-of-pell|펠 방정식의 기본해]]의 (2)에 의해 기본해는 $(5, 2)$입니다. (1)의 점화식으로 $x_2 = 5 \cdot 5 + 6 \cdot 2 \cdot 2 = 49$, $y_2 = 5 \cdot 2 + 2 \cdot 5 = 20$이고, $49^2 - 6 \cdot 20^2 = 2401 - 2400 = 1$입니다.
:::
