---
title: 펠 방정식
title_en: Pell's Equation
aliases: [Pell equation, Pell's equation, 음의 펠 방정식, negative Pell equation, 펠 방정식의 해, 자명한 해, 양의 해, 브라마굽타 항등식, Brahmagupta identity]
kind: definition
field: number-theory
msc: ["11D09"]
level: undergrad
summary: 제곱수가 아닌 자연수 d 에 대하여 정수 x, y 에 대한 방정식 x² − dy² = 1 을 펠 방정식, x² − dy² = −1 을 음의 펠 방정식이라 한다. (x, y) 가 해인 것은 정확히 N_d(x + y√d) 가 1 또는 −1 일 때이고, 두 방정식의 해는 ℤ[√d] 의 가역원과 하나씩 대응한다. 펠 방정식의 자명한 해는 (±1, 0) 이고, 음의 펠 방정식에는 x 나 y 가 0 인 해가 없다. 두 해를 곱으로 합성하면 다시 해가 되고, 해 (x, y) 가 x ≥ 1, y ≥ 1 인 것은 정확히 x + y√d > 1 일 때이다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, cartesian-product, field, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, real-quadratic-integers]
proof: full
sources:
  - ref: greicius-elementary-number-theory
    loc: "Pell's equations, Pell's equations 소절, d_pell_eqn, source/s_pells_eqn.ptx:9–27; Negative Pell's equation 소절, source/s_pells_eqn.ptx:200–217; th_neg_pell_prime, source/s_pells_eqn.ptx:236–247; Unit groups of quadratic extensions, th_quad_rings_units 뒤 문단, source/s_quad_ring_units.ptx:92–94"
    checked: original
    note: "출처 d_pell_eqn(9–27행)은 d 를 제곱수가 아닌 양의 정수로 두고 x² − dy² = 1 을 Pell's equation, 0 이 아닌 정수 n 에 대한 x² − dy² = n 을 generalized Pell equation, x² − dy² = −1 을 negative Pell equation 이라 부른다. 이 항목의 정의는 앞의 것과 뒤의 것이고, 일반화한 꼴은 싣지 않는다. 뒤의 정리(87–97행)는 'in positive integers' 인 해를 말한다. 음의 펠 방정식 소절(200–217행)은 d 를 2 보다 큰 제곱인수 없는 정수로 두고 양의 정수해 (a, b) 를 다룬다. s_quad_ring_units.ptx 의 92–94행은 실이차체의 가역원에 관한 정리의 증명을 펠 방정식 x² − dy² = 1 의 분석으로 미룬다고 적으며, 해와 가역원을 잇는 것은 이 항목의 (1)이다. 확인 질문 '$d = 3$에 대한 음의 펠 방정식 $x^2 - 3y^2 = -1$에는 해가 있는가?'의 결론은 th_neg_pell_prime(236–247행)의 p = 3 인 경우이고, 211–216행의 필요조건(d 의 소인수가 3 (mod 4) 가 아니다)을 d = 3 에 쓴 것과 같다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "Pell 方程, 引入 절, pell-equation.md:3–13; 解的结构 절, pell-equation.md:15–42; Pell 方程 소절, pell-equation.md:46–48; 负 Pell 方程 소절, pell-equation.md:326–346; 각주 not-square, pell-equation.md:746"
    checked: original
    note: "출처는 D 를 제곱수가 아닌 양의 정수, N 을 0 이 아닌 정수로 두고 x² − Dy² = N 을 일반화한 펠 방정식이라 하며, '펠 방정식'은 N = 1 인 경우, N = −1 인 경우는 음의 펠 방정식(负 Pell 方程)이라 부른다(5–13행). 해의 구조 절(15–42행)은 해 (x, y) 를 x + y√D 로 쓰고 노름이 x² − Dy² 라는 것, 브라마굽타 항등식 (x₁² − Dy₁²)(x₂² − Dy₂²) = (x₁x₂ + Dy₁y₂)² − D(x₁y₂ + x₂y₁)² (29–30행), 그리고 방정식 x² − Dy² = N₁ 과 x² − Dy² = N₂ 의 해를 합성해 x² − Dy² = N₁N₂ 의 해를 얻는다는 것(42행)을 적는다. 이것이 이 항목의 (1)과 (4)이다. 46–48행은 쌍곡선이 두 축에 대하여 대칭이므로 제1사분면의 해만 보면 되고 그것이 x + y√D > 1 인 해만 보는 것과 같다고 적으며, 자명한 해를 (±1, 0) 이라 한다. 이것이 이 항목의 (3)과 (5)이고, 출처는 그 '같다'의 까닭으로 대칭만 든다. 각주(746행)는 D 가 제곱수이면 인수분해로 N = 1 의 해는 (±1, 0) 뿐이고 D ≠ 1 이면 N = −1 의 해가 없다고 적으며, 반례 '제곱수 d = 4' 의 앞 경우와 같다. 예시 'd = 10 의 음의 펠 방정식'에서 음의 펠 방정식의 해 (3, 1) 을 자기 자신과 합성해 펠 방정식의 해 (19, 6) 을 얻는 것은 326–338행이 (A_{ℓ−1} + B_{ℓ−1}√D)^k 가 k 가 홀수이면 음의 펠 방정식, 짝수이면 펠 방정식의 해라고 적는 것과 같은 발상이다. 확인 질문 '$d = 3$에 대한 음의 펠 방정식 $x^2 - 3y^2 = -1$에는 해가 있는가?'의 결론은 342–346행의 정리(D 에 4k + 3 꼴의 소인수가 있으면 해가 없다)를 D = 3 에 쓴 것과 같다."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. (K7)에 의해 정수는 실수이고, 거듭제곱 $x^2$, $\alpha^n$($n$은 $0$ 이상인 정수)은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 뜻이고, 켤레 $\alpha'$와 노름 $N_d(\alpha)$는 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것이며, $\mathbb{Z}[\sqrt{d}]$와 그 가역원은 [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 것이다. $\mathbb{Z} \times \mathbb{Z}$는 [[cartesian-product|곱집합]]이다.

**정의.** $d$가 제곱수가 아닌 자연수라 하자.

- 정수 $x$, $y$에 대한 방정식 $x^2 - dy^2 = 1$을 ($d$에 대한) **펠 방정식**(Pell's equation)이라 하고, $x^2 - dy^2 = 1$을 만족하는 $(x, y) \in \mathbb{Z} \times \mathbb{Z}$를 펠 방정식의 **해**(solution)라 한다. $(1, 0)$과 $(-1, 0)$을 펠 방정식의 **자명한 해**(trivial solution)라 한다.
- 정수 $x$, $y$에 대한 방정식 $x^2 - dy^2 = -1$을 ($d$에 대한) **음의 펠 방정식**(negative Pell equation)이라 하고, $x^2 - dy^2 = -1$을 만족하는 $(x, y) \in \mathbb{Z} \times \mathbb{Z}$를 그 **해**라 한다.
- 두 방정식 가운데 하나의 해 $(x, y)$로서 $x \ge 1$이고 $y \ge 1$인 것을 그 방정식의 **양의 해**(positive solution)라 한다.

다음이 성립한다. 아래에서 $d$는 제곱수가 아닌 자연수이고, $s$, $s_1$, $s_2$는 각각 $1$이거나 $-1$이다.

1. (노름과 가역원) 정수 $x$, $y$에 대하여 $x^2 - dy^2 = s$인 것은 정확히 $N_d(x + y\sqrt{d}) = s$일 때이다. $(x, y) \in \mathbb{Z} \times \mathbb{Z}$에 $x + y\sqrt{d}$를 대응시키는 함수 $\mathbb{Z} \times \mathbb{Z} \to \mathbb{Z}[\sqrt{d}]$는 전단사이다. $(x, y)$가 펠 방정식이나 음의 펠 방정식의 해인 것은 정확히 $x + y\sqrt{d}$가 $\mathbb{Z}[\sqrt{d}]$의 가역원일 때이고, 펠 방정식의 해인 것은 정확히 $x + y\sqrt{d}$가 노름이 $1$인 가역원일 때이다.
2. (자명한 해) 펠 방정식의 해 $(x, y)$ 가운데 $y = 0$인 것은 정확히 자명한 해 둘이고, $x = 0$인 해는 없다. 음의 펠 방정식에는 $x = 0$인 해도 $y = 0$인 해도 없다.
3. (부호 바꾸기) $(x, y)$가 $x^2 - dy^2 = s$의 해이면 $(-x, y)$, $(x, -y)$, $(-x, -y)$도 그 해이다. 또 $x + (-y)\sqrt{d} = (x + y\sqrt{d})'$이고 $(-x) + (-y)\sqrt{d} = -(x + y\sqrt{d})$이다.
4. (해의 합성) 모든 정수 $x_1$, $y_1$, $x_2$, $y_2$에 대하여
   $$
   \begin{aligned}
   &(x_1^2 - dy_1^2)(x_2^2 - dy_2^2) \\
   &\quad = (x_1x_2 + dy_1y_2)^2 \\
   &\qquad - d(x_1y_2 + x_2y_1)^2
   \end{aligned}
   $$
   이다(브라마굽타 항등식). 따라서 $(x_1, y_1)$이 $x^2 - dy^2 = s_1$의 해이고 $(x_2, y_2)$가 $x^2 - dy^2 = s_2$의 해이면, $(x_1x_2 + dy_1y_2,\ x_1y_2 + x_2y_1)$은 $x^2 - dy^2 = s_1s_2$의 해이고
   $$
   \begin{aligned}
   &(x_1 + y_1\sqrt{d})(x_2 + y_2\sqrt{d}) \\
   &\quad = (x_1x_2 + dy_1y_2) \\
   &\qquad + (x_1y_2 + x_2y_1)\sqrt{d}
   \end{aligned}
   $$
   이다. 특히 펠 방정식의 두 해, 또는 음의 펠 방정식의 두 해를 합성하면 펠 방정식의 해이고, 펠 방정식의 해와 음의 펠 방정식의 해를 합성하면 음의 펠 방정식의 해이다.
5. (양의 해) 펠 방정식이나 음의 펠 방정식의 해 $(x, y)$가 양의 해인 것은 정확히 $x + y\sqrt{d} > 1$일 때이다. $(x, y)$가 펠 방정식의 자명하지 않은 해이거나 음의 펠 방정식의 해이면, 네 쌍 $(x, y)$, $(-x, -y)$, $(x, -y)$, $(-x, y)$ 가운데 양의 해는 정확히 하나이다.
6. (거듭제곱) $(x, y)$가 $x^2 - dy^2 = s$의 해이고 $n$이 $0$ 이상인 정수라 하자. $(x + y\sqrt{d})^n = x_n + y_n\sqrt{d}$인 정수 $x_n$, $y_n$은 $x_n^2 - dy_n^2 = s^n$을 만족한다. 특히 $(x, y)$가 펠 방정식의 해이면 $(x_n, y_n)$도 펠 방정식의 해이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic and order of real numbers; by (K7) integers are real numbers, and the powers $x^2$, $\alpha^n$ ($n$ an integer with $n \ge 0$) are powers of real numbers. Perfect squares are as in the entry on irrationality of square roots of non-squares, the conjugate $\alpha'$ and the norm $N_d(\alpha)$ are as in the entry on the field $\mathbb{Q}(\sqrt{d})$ inside the reals, and $\mathbb{Z}[\sqrt{d}]$ and its units are as in the entry on $\mathbb{Z}[\sqrt{d}]$ and the norm. $\mathbb{Z} \times \mathbb{Z}$ is the Cartesian product.

**Definition.** Let $d$ be a natural number that is not a perfect square.

- The equation $x^2 - dy^2 = 1$ in integers $x$, $y$ is called **Pell's equation** (for $d$), and a pair $(x, y) \in \mathbb{Z} \times \mathbb{Z}$ with $x^2 - dy^2 = 1$ is a **solution** of Pell's equation. The pairs $(1, 0)$ and $(-1, 0)$ are the **trivial solutions** of Pell's equation.
- The equation $x^2 - dy^2 = -1$ in integers $x$, $y$ is called the **negative Pell equation** (for $d$), and a pair $(x, y) \in \mathbb{Z} \times \mathbb{Z}$ with $x^2 - dy^2 = -1$ is a **solution** of it.
- A solution $(x, y)$ of either equation with $x \ge 1$ and $y \ge 1$ is called a **positive solution** of that equation.

The following hold. Below, $d$ is a natural number that is not a perfect square, and each of $s$, $s_1$, $s_2$ is $1$ or $-1$.

1. (Norms and units) For integers $x$, $y$, we have $x^2 - dy^2 = s$ exactly when $N_d(x + y\sqrt{d}) = s$. The function $\mathbb{Z} \times \mathbb{Z} \to \mathbb{Z}[\sqrt{d}]$ sending $(x, y)$ to $x + y\sqrt{d}$ is bijective. A pair $(x, y)$ is a solution of Pell's equation or of the negative Pell equation exactly when $x + y\sqrt{d}$ is a unit of $\mathbb{Z}[\sqrt{d}]$, and it is a solution of Pell's equation exactly when $x + y\sqrt{d}$ is a unit of norm $1$.
2. (Trivial solutions) The solutions $(x, y)$ of Pell's equation with $y = 0$ are exactly the two trivial solutions, and no solution has $x = 0$. The negative Pell equation has no solution with $x = 0$ and no solution with $y = 0$.
3. (Changing signs) If $(x, y)$ is a solution of $x^2 - dy^2 = s$, so are $(-x, y)$, $(x, -y)$ and $(-x, -y)$. Moreover $x + (-y)\sqrt{d} = (x + y\sqrt{d})'$ and $(-x) + (-y)\sqrt{d} = -(x + y\sqrt{d})$.
4. (Composing solutions) For all integers $x_1$, $y_1$, $x_2$, $y_2$,
   $$
   \begin{aligned}
   &(x_1^2 - dy_1^2)(x_2^2 - dy_2^2) \\
   &\quad = (x_1x_2 + dy_1y_2)^2 \\
   &\qquad - d(x_1y_2 + x_2y_1)^2
   \end{aligned}
   $$
   (Brahmagupta's identity). Hence if $(x_1, y_1)$ is a solution of $x^2 - dy^2 = s_1$ and $(x_2, y_2)$ is a solution of $x^2 - dy^2 = s_2$, then $(x_1x_2 + dy_1y_2,\ x_1y_2 + x_2y_1)$ is a solution of $x^2 - dy^2 = s_1s_2$, and
   $$
   \begin{aligned}
   &(x_1 + y_1\sqrt{d})(x_2 + y_2\sqrt{d}) \\
   &\quad = (x_1x_2 + dy_1y_2) \\
   &\qquad + (x_1y_2 + x_2y_1)\sqrt{d}.
   \end{aligned}
   $$
   In particular, composing two solutions of Pell's equation, or two solutions of the negative Pell equation, gives a solution of Pell's equation, and composing a solution of Pell's equation with a solution of the negative Pell equation gives a solution of the negative Pell equation.
5. (Positive solutions) A solution $(x, y)$ of Pell's equation or of the negative Pell equation is positive exactly when $x + y\sqrt{d} > 1$. If $(x, y)$ is a nontrivial solution of Pell's equation or a solution of the negative Pell equation, then exactly one of the four pairs $(x, y)$, $(-x, -y)$, $(x, -y)$, $(-x, y)$ is a positive solution.
6. (Powers) Let $(x, y)$ be a solution of $x^2 - dy^2 = s$ and $n$ an integer with $n \ge 0$. The integers $x_n$, $y_n$ with $(x + y\sqrt{d})^n = x_n + y_n\sqrt{d}$ satisfy $x_n^2 - dy_n^2 = s^n$. In particular, if $(x, y)$ is a solution of Pell's equation, so is $(x_n, y_n)$.
:::

## 직관

펠 방정식 $x^2 - dy^2 = 1$은 정수 좌표의 점을 쌍곡선 위에서 찾는 문제입니다. 자명한 해 $(\pm 1, 0)$은 늘 있고, 물음은 그 밖의 해가 있는가, 있다면 어떻게 생겼는가입니다.

이 문제를 푸는 열쇠는 해 $(x, y)$를 수 $x + y\sqrt{d}$로 보는 것입니다. $x^2 - dy^2$은 바로 노름 $N_d(x + y\sqrt{d})$이므로, 해는 노름이 $1$인 $\mathbb{Z}[\sqrt{d}]$의 원소, 곧 가역원입니다((1)). 노름은 곱을 곱으로 보내므로 두 해에 해당하는 수를 곱하면 다시 해가 나옵니다((4)). 브라마굽타 항등식은 이 곱을 정수의 식으로 풀어 적은 것입니다. 그래서 자명하지 않은 해가 하나라도 있으면 거듭제곱으로 해가 끝없이 생깁니다((6)).

쌍곡선은 두 축에 대하여 대칭이므로 해의 부호를 바꿔도 해입니다((3)). 자명한 해가 아니면, 부호를 바꾼 네 해 가운데 두 좌표가 모두 양수인 것은 정확히 하나이고, 그것은 $x + y\sqrt{d}$가 $1$보다 큰 것입니다((5)). 해를 정리할 때 양의 해만 보면 되는 까닭이 이것입니다.

## 증명

:::idea
모두 노름의 성질로 옮긴다. (1)은 노름의 식과 ℤ[√d] 의 가역원 판정, (4)는 노름의 곱셈성, (5)는 ℤ[√d] 와 노름의 (4)를 해에 해당하는 가역원에 쓴 것이다.
:::

:::hint
(2)에서 $x = 0$이면 $-dy^2 = \pm 1$이고, $dy^2$은 $0$이거나 $2$ 이상이다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같고, 그 번호는 "순서 (5)의 (i)"처럼 앞에 "순서"를 붙여 짚는다. [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 번호는 "ℚ(√d)의 (3)(i)"처럼, [[real-quadratic-integers|√d 를 붙인 정수환과 노름]]의 번호는 "ℤ[√d]의 (3)"처럼 짚는다. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $d \ge 2$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $x^2 = xx$이다.

**(1)** 정수 $x$, $y$에 대하여 ℤ[√d]의 (2)에 의해 $N_d(x + y\sqrt{d}) = x^2 - dy^2$이므로 첫 문장이 성립한다. $(x, y)$에 $x + y\sqrt{d}$를 대응시키는 함수는 $\mathbb{Z}[\sqrt{d}]$의 정의에 의해 전사이고, ℤ[√d]의 (1)(iii)의 유일성에 의해 단사이다. ℤ[√d]의 (3)에 의해 $x + y\sqrt{d}$가 가역원인 것은 정확히 그 노름이 $1$이거나 $-1$일 때이고, 첫 문장에 의해 이것은 정확히 $(x, y)$가 펠 방정식이나 음의 펠 방정식의 해일 때이다. 노름이 $1$인 경우가 펠 방정식이다.

**(2)** $(x, 0)$이 펠 방정식의 해이면 $xx = 1$이므로 $x$는 환 $\mathbb{Z}$의 가역원이고, [[field|가역원과 체]]의 (2)의 (i)에 의해 $x = 1$이거나 $x = -1$이다. 거꾸로 $(\pm 1)(\pm 1) - d \cdot 0 = 1$이므로 자명한 해는 해이다.

$(0, y)$가 $x^2 - dy^2 = s$의 해라 하자. 그러면 $-dyy = s$이다. $y = 0$이면 $-dyy = 0 \ne s$이다. $y \ne 0$이면 순서 (5)의 (i)에 의해 $0 < yy$이고, $yy$는 정수이므로 (Z1)에 의해 $1 \le yy$이다. $2 \le d$와 순서 (11)의 (i)에 의해 $2 \le dyy$이고, 순서 (3)의 (iii)에 의해 $-dyy \le -2$이므로 $-dyy$는 $1$도 $-1$도 아니다. 따라서 두 방정식 모두 $x = 0$인 해가 없다.

$(x, 0)$이 음의 펠 방정식의 해라면 $xx = -1 < 0$이 되어 순서 (5)의 (iii)의 $0 \le xx$에 어긋난다.

**(3)** (K12)의 (iii)에 의해 $(-x)(-x) = xx$, $(-y)(-y) = yy$이므로 세 쌍 모두 $x^2 - dy^2$의 값이 $(x, y)$의 값과 같다. 둘째 문장은 켤레의 정의(ℤ[√d]의 (1)(iii))와 $-(x + y\sqrt{d}) = (-x) + (-y)\sqrt{d}$((K12)의 (iv), (K9))이다.

**(4)** $\alpha_1 = x_1 + y_1\sqrt{d}$, $\alpha_2 = x_2 + y_2\sqrt{d}$라 하자. ℚ(√d)의 (1)의 곱셈 공식에 의해 $\alpha_1\alpha_2 = (x_1x_2 + dy_1y_2) + (x_1y_2 + x_2y_1)\sqrt{d}$이고, 오른쪽의 두 계수는 정수이다. ℚ(√d)의 (3)(i)과 (1)의 첫 문장의 계산에 의해
$$
\begin{aligned}
&(x_1^2 - dy_1^2)(x_2^2 - dy_2^2) \\
&\quad = N_d(\alpha_1)N_d(\alpha_2) = N_d(\alpha_1\alpha_2) \\
&\quad = (x_1x_2 + dy_1y_2)^2 \\
&\qquad - d(x_1y_2 + x_2y_1)^2
\end{aligned}
$$
이다. $(x_1, y_1)$, $(x_2, y_2)$가 각각 $x^2 - dy^2 = s_1$, $x^2 - dy^2 = s_2$의 해이면 왼쪽은 $s_1s_2$이므로 합성한 쌍은 $x^2 - dy^2 = s_1s_2$의 해이다. $1 \cdot 1 = (-1)(-1) = 1$이고 $1 \cdot (-1) = (-1) \cdot 1 = -1$이므로 마지막 문장이 나온다.

**(5)** $(x, y)$가 두 방정식 가운데 하나의 해이면 (1)에 의해 $u = x + y\sqrt{d}$는 $\mathbb{Z}[\sqrt{d}]$의 가역원이다. ℤ[√d]의 (4)(ii)에 의해 $u > 1$인 것은 정확히 $x \ge 1$이고 $y \ge 1$일 때, 곧 $(x, y)$가 양의 해일 때이다.

$(x, y)$가 펠 방정식의 자명하지 않은 해이거나 음의 펠 방정식의 해라 하자. $u = 1$이거나 $u = -1$이면 ℤ[√d]의 (1)(iii)의 유일성에 의해 $(x, y) = (\pm 1, 0)$이고, 이것은 펠 방정식의 자명한 해이며 (2)에 의해 음의 펠 방정식의 해가 아니다. 따라서 $u \ne 1$이고 $u \ne -1$이다. ℤ[√d]의 (4)(iii)에 의해 네 수 $u$, $-u$, $u'$, $-u'$ 가운데 $1$보다 큰 것은 정확히 하나이고, (3)에 의해 이 네 수는 차례로 네 쌍 $(x, y)$, $(-x, -y)$, $(x, -y)$, $(-x, y)$에 해당하며, 이 네 쌍은 모두 $(x, y)$와 같은 방정식의 해이다. 앞 문단에 의해 해가 양의 해인 것은 정확히 해당하는 수가 $1$보다 클 때이고, (1)의 함수가 단사이므로 네 수가 서로 다른 것과 네 쌍이 서로 다른 것은 같다. 따라서 네 쌍 가운데 양의 해는 정확히 하나이다.

**(6)** $\alpha = x + y\sqrt{d}$라 하자. ℤ[√d]의 (2)에 의해 $\alpha^n \in \mathbb{Z}[\sqrt{d}]$이므로 $\alpha^n = x_n + y_n\sqrt{d}$인 정수 $x_n$, $y_n$이 (ℤ[√d]의 (1)(iii)에 의해 하나씩) 있다. ℚ(√d)의 (3)(i)과 (1)에 의해 $x_n^2 - dy_n^2 = N_d(\alpha^n) = N_d(\alpha)^n = s^n$이다. $s = 1$이면 실수의 거듭제곱의 (2)의 (iv)에 의해 $s^n = 1$이다. $\blacksquare$
:::

## 예시와 반례

:::example[d = 19 의 해 (170, 39)]
$170^2 = 28900$이고 $19 \cdot 39^2 = 19 \cdot 1521 = 28899$이므로 $(170, 39)$는 $d = 19$에 대한 펠 방정식의 양의 해이고, (5)에 의해 $170 + 39\sqrt{19} > 1$입니다. (3)에 의해 $(-170, 39)$, $(170, -39)$, $(-170, -39)$도 해이지만 양의 해는 아닙니다.

(4)로 $(170, 39)$를 자기 자신과 합성하면
$$
\begin{aligned}
&(170^2 + 19 \cdot 39^2,\ 2 \cdot 170 \cdot 39) \\
&\quad = (57799,\ 13260)
\end{aligned}
$$
이 해입니다. 이것은 (6)의 $n = 2$인 경우로, $(170 + 39\sqrt{19})^2 = 57799 + 13260\sqrt{19}$입니다.
:::

:::example[d = 10 의 음의 펠 방정식]
$3^2 - 10 \cdot 1^2 = -1$이므로 $(3, 1)$은 $d = 10$에 대한 음의 펠 방정식의 양의 해입니다. (4)에 의해 이것을 자기 자신과 합성한
$$
\begin{aligned}
&(3 \cdot 3 + 10 \cdot 1 \cdot 1,\ 3 \cdot 1 + 3 \cdot 1) \\
&\quad = (19,\ 6)
\end{aligned}
$$
은 펠 방정식의 해이고, 실제로 $19^2 - 10 \cdot 6^2 = 361 - 360 = 1$입니다. 다시 $(19, 6)$과 $(3, 1)$을 합성한 $(19 \cdot 3 + 10 \cdot 6 \cdot 1,\ 19 \cdot 1 + 3 \cdot 6) = (117, 37)$은 음의 펠 방정식의 해입니다($117^2 - 10 \cdot 37^2 = 13689 - 13690 = -1$).
:::

:::counterexample[제곱수 d = 4]
이 항목은 $d$가 제곱수가 아니라고 둡니다. $d = 4$로 두고 같은 방정식 $x^2 - 4y^2 = 1$을 보면 자명한 해밖에 없습니다. $x^2 - 4y^2 = (x - 2y)(x + 2y)$이므로 두 정수 $x - 2y$, $x + 2y$의 곱이 $1$이고, 정수의 가역원은 $\pm 1$뿐이므로 두 수는 둘 다 $1$이거나 둘 다 $-1$입니다. 어느 경우든 $x - 2y = x + 2y$이어서 $4y = 0$, 곧 $y = 0$이고 $x = \pm 1$입니다. $\sqrt{d}$가 정수이면 해를 가역원으로 보는 (1)의 그림이 무너집니다. 정수 $x$, $y$로 만든 $x + y\sqrt{4} = x + 2y$는 모두 정수이고, 그 가운데 곱해서 $1$이 되는 짝을 가진 것은 $\pm 1$뿐입니다.
:::

## 확인 질문

:::check[$(2, 1)$과 $(7, 4)$는 $d = 3$에 대한 펠 방정식의 해인가? 둘을 합성하면?]
$2^2 - 3 \cdot 1^2 = 1$이고 $7^2 - 3 \cdot 4^2 = 49 - 48 = 1$이므로 둘 다 양의 해입니다. (4)로 합성하면 $(2 \cdot 7 + 3 \cdot 1 \cdot 4,\ 2 \cdot 4 + 7 \cdot 1) = (26, 15)$이고, $26^2 - 3 \cdot 15^2 = 676 - 675 = 1$입니다. 이것은 $(2 + \sqrt{3})(7 + 4\sqrt{3}) = 26 + 15\sqrt{3}$입니다.
:::

:::check[$d = 3$에 대한 음의 펠 방정식 $x^2 - 3y^2 = -1$에는 해가 있는가?]
없습니다. 해 $(x, y)$가 있다면 $x^2 + 1 = 3y^2$이므로 $3$이 $x^2 + 1$을 나눕니다. 나눗셈 정리로 $x = 3k + r$($k$는 정수, $r \in \{0, 1, 2\}$)이라 쓰면
$$
x^2 + 1 = 3(3k^2 + 2kr) + (r^2 + 1)
$$
이므로 $3$이 $r^2 + 1$을 나누어야 합니다. 그런데 $r^2 + 1$은 $1$, $2$, $5$ 가운데 하나이고 어느 것도 $3$의 배수가 아닙니다.
:::
