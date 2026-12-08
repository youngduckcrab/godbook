---
title: ℤ[√d] 와 노름
title_en: The Ring ℤ[√d] and the Norm
aliases: ["ℤ[√d]", "Z[sqrt d]", 실이차 정수환, 이차 정수, quadratic integers, "ring Z[sqrt d]", "units of Z[sqrt d]", "ℤ[√d] 의 가역원"]
kind: definition
field: number-theory
msc: ["11R11", "11R27"]
level: undergrad
summary: 제곱수가 아닌 자연수 d 에 대하여 정수 x, y 로 x + y√d 꼴인 실수 전체를 ℤ[√d] 로 쓴다. ℤ[√d] 는 1 을 포함하는 ℝ 의 부분환이고 정역이며, 그 원소는 정수의 쌍으로 하나뿐인 방법으로 쓰이고, 켤레를 취하거나 거듭제곱해도 ℤ[√d] 에 머물며 노름 N_d 는 정수이다. α ∈ ℤ[√d] 가 ℤ[√d] 의 가역원인 것은 정확히 N_d(α) = ±1 일 때이다. 가역원 u = x + y√d 가 1 보다 큰 것은 정확히 x ≥ 1, y ≥ 1 일 때이고, u ≠ ±1 이면 u, −u, u′, −u′ 가운데 1 보다 큰 것은 정확히 하나이다. 1 보다 큰 두 가역원의 크기의 순서는 x 성분끼리의 순서, y 성분끼리의 순서와 같다.
requires: [prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, real-order-axioms, order-properties-of-reals, power-of-a-real-number, rational-and-irrational-numbers, subring, field, integral-domain, polynomial-ring, evaluation-homomorphism, irrationality-of-square-root-of-nonsquare, quadratic-field-in-reals, gaussian-integers]
proof: full
sources:
  - ref: greicius-elementary-number-theory
    loc: "Quadratic rings of integers, Ring of integers 소절, d_quad_ring_integers source/s_ring_integers.ptx:322–333, th_quad_ring_integers :334–433, d_quad_ring_units :437–447, prop_quad_ring_units :448–469; Unit groups of quadratic extensions, lem_quad_ring_units, source/s_quad_ring_units.ptx:95–167, cor_quad_ring_units :180–217"
    checked: original
    note: "출처는 제곱인수가 없는 d 에 대하여 ℚ(√d) 의 대수적 정수 전체를 정수환 O_K 로 정의하고(322–333행), th_quad_ring_integers(334–433행)에서 O_K 가 ℂ 의 부분환이라는 것과 d ≡ 2, 3 (mod 4) 이면 O_K = ℤ[√d] = {a + b√d : a, b ∈ ℤ}, d ≡ 1 (mod 4) 이면 O_K = ℤ[ω], ω = 1/2 + √d/2 라는 것을 진술한다. 이 항목은 대수적 정수를 쓰지 않고 ℤ[√d] 를 그 꼴의 실수 전체로 정의하며, d ≡ 2, 3 (mod 4) 인 경우에 출처의 O_K 와 같은 집합이다. 가역원의 정의(437–447행)의 443행 식은 '어떤 β ∈ O_K^* 에 대하여 αβ = 1' 로 적혀 정의하는 집합을 정의에 쓰는데, 문장(441행)은 β ∈ O_K 라고 한다. prop_quad_ring_units(448–469행)는 O_K 의 원소가 가역원인 것은 정확히 N_K(α) = ±1 일 때라는 것으로, 이 항목의 (3)이다. 452행의 문장은 'An element α ∈ O_K if and only if N_K(α) = ±1' 로 'is a unit' 이 빠져 있고, 454행의 식은 O_K = {α ∈ O_K : N_K(α) = ±1} 로 적혀 있어 왼쪽이 O_K^* 여야 한다. 증명(463–466행)은 노름이 정수이고 곱셈적이라는 것과, N_K(α) = ±1 이면 ±ᾱ 가 역원이라는 것으로 하며 이 항목의 증명과 같은 길이다. lem_quad_ring_units(s_quad_ring_units.ptx:95–167)는 가역원 u = q₁ + q₂√d ≠ ±1 에 대하여 {u, −u, u⁻¹, −u⁻¹} 가 부호를 바꾼 네 수 ±q₁ ± q₂√d 와 같고(113행), 네 구간 (−∞, −1), (−1, 0), (0, 1), (1, ∞) 에 하나씩 들어가며(119행), u ∈ (1, ∞) 인 것은 정확히 q₁, q₂ 가 양수일 때(124행)라고 진술한다. 이것이 이 항목의 (4)이다. 출처의 (4)의 증명(157–161행)은 |q₁| + |q₂|√d 가 네 수 가운데 가장 크다는 것으로 하고, 이 항목은 u > 1 이면 −1 < u′ < 1 이라는 것과 u + u′ = 2x, u − u′ = 2y√d 로 한다. 출처 136행은 u 를 α 로 적는다. cor_quad_ring_units(180–217행)는 O_K^* ∩ (1, ∞) 의 두 원소 u = q₁ + q₂√d, u′ = q₁′ + q₂′√d 에서 u < u′ 인 것은 정확히 q₁ < q₁′ 일 때라고 진술하며(이 항목의 (5)의 x 쪽. 출처의 u′ 는 켤레가 아니라 둘째 원소의 이름이다), 바로 앞 178행은 둘째 계수 q₂ 로 비교할 수 있다고 적는다. 출처의 증명은 기본 가역원 ε 이 있어 O_K^* ∩ (1, ∞) = {εⁿ : n ≥ 1} 이라는 것과 εⁿ 의 첫째 계수의 점화식으로 하고, 이 항목은 기본 가역원을 쓰지 않고 u₂u₁⁻¹ 이 1 보다 큰 가역원이라는 것과 (4)(ii)로 한다. 반례 '노름이 −1 이지만 ℤ[√29] 밖에 있는 수'의 γ = 5/2 + √29/2 = 2 + ω(ω = 1/2 + √29/2)는 th_quad_ring_integers 의 d ≡ 1 (mod 4) 경우의 O_K = ℤ[ω] 의 원소이고, 노름이 −1 이므로 prop_quad_ring_units 에 의해 O_K 의 가역원이다."
  - ref: oi-wiki-continued-fraction-pell
    loc: "Pell 方程, 解的结构 절, pell-equation.md:15–42"
    checked: original
    note: "출처는 정수 x, y 에 대한 x + y√D 의 노름이 N(x + y√D) = x² − Dy² 이고(17–21행), x, y 가 정수이면 x + y√D 는 이차 정수이지만 D ≡ 1 (mod 4) 이면 x, y 가 반정수인 이차 정수도 있다고 적는다(23행). 25행은 이차 정수환의 가역원(单位数)이 노름이 ±1 인 이차 정수라고 적으며, ℤ[√D] 에서는 이것이 이 항목의 (3)이다. 27–40행의 브라마굽타 항등식과 '노름은 곱을 지킨다'는 실이차체 항목의 (3)(i)을 ℤ[√D] 의 원소에 쓴 것이다. 반례 '노름이 −1 이지만 ℤ[√29] 밖에 있는 수'의 γ = 5/2 + √29/2 는 23행이 D ≡ 1 (mod 4) 이면 x, y 가 반정수인 이차 정수가 있다고 적는 경우이다(29 ≡ 1 (mod 4))."
status: reviewed
review_note: "2026-12-08 자기 검토와 지휘자의 확인"
added: 2026-12-08
---

:::statement
실수의 계산은 [[real-number-arithmetic|실수의 계산 법칙]]의 것이고, 순서는 [[real-order-axioms|실수의 순서 공리]]와 [[order-properties-of-reals|실수의 순서의 성질]]의 것이다. (K7)에 의해 정수는 실수이고, 거듭제곱 $\alpha^n$($n$은 $0$ 이상인 정수)은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. 제곱수는 [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 뜻이고, $\mathbb{Q}(\sqrt{d})$, 켤레 $\alpha'$, 노름 $N_d(\alpha)$는 [[quadratic-field-in-reals|실수 속의 ℚ(√d)]]의 것이다. 부분환, 정역, 가역원은 [[subring|부분환]], [[integral-domain|영인자와 정역]], [[field|가역원과 체]]의 뜻이고, 다항식환 $\mathbb{Z}[X]$와 대입한 값 $g(r)$은 [[polynomial-ring|다항식환]]과 [[evaluation-homomorphism|대입 준동형]]의 것이다.

**정의.** $d$가 제곱수가 아닌 자연수라 하자. 실수의 집합
$$
\mathbb{Z}[\sqrt{d}] = \{x + y\sqrt{d} : x, y \in \mathbb{Z}\}
$$
을 $\mathbb{Z}[\sqrt{d}]$로 쓴다. 정수는 실수이므로 $\mathbb{Z}[\sqrt{d}]$는 $\mathbb{R}$의 부분집합이고, 그 덧셈과 곱셈은 실수의 덧셈과 곱셈을 $\mathbb{Z}[\sqrt{d}]$로 제한한 것이다. "$\mathbb{Z}[\sqrt{d}]$의 가역원"은 이 연산으로 본 환 $\mathbb{Z}[\sqrt{d}]$의 가역원을 뜻한다.

다음이 성립한다. 아래에서 $d$는 제곱수가 아닌 자연수이다.

1. (부분환)
   - (i) $\mathbb{Z} \subseteq \mathbb{Z}[\sqrt{d}] \subseteq \mathbb{Q}(\sqrt{d})$이고 $\sqrt{d} \in \mathbb{Z}[\sqrt{d}]$이다.
   - (ii) $\mathbb{Z}[\sqrt{d}]$는 $1$을 포함하는 $\mathbb{R}$의 부분환이고, 단위원 $1$을 갖는 가환환이며 정역이다.
   - (iii) 각 $\alpha \in \mathbb{Z}[\sqrt{d}]$마다 $\alpha = x + y\sqrt{d}$인 정수 $x$, $y$는 정확히 하나씩 있고, 이것은 실수 속의 ℚ(√d)의 (1)의 유리수 $x$, $y$이다. 따라서 $\alpha' = x - y\sqrt{d}$이다.
   - (iv) $\mathbb{Z}[\sqrt{d}] \cap \mathbb{Q} = \mathbb{Z}$이다.
   - (v) $\mathbb{Z}[\sqrt{d}] = \{g(\sqrt{d}) : g \in \mathbb{Z}[X]\}$이다. 여기서 $g(\sqrt{d})$는 $g$를 $\mathbb{R}[X]$의 원소로 보고 $\sqrt{d}$를 대입한 값이다.
2. (켤레, 노름, 거듭제곱) $\alpha = x + y\sqrt{d} \in \mathbb{Z}[\sqrt{d}]$($x, y \in \mathbb{Z}$)라 하자. $\alpha' \in \mathbb{Z}[\sqrt{d}]$이고 $N_d(\alpha) = x^2 - dy^2$은 정수이다. $0$ 이상인 모든 정수 $n$에 대하여 $\alpha^n \in \mathbb{Z}[\sqrt{d}]$이다.
3. (가역원) $\alpha \in \mathbb{Z}[\sqrt{d}]$가 $\mathbb{Z}[\sqrt{d}]$의 가역원인 것은 정확히 $N_d(\alpha) = 1$이거나 $N_d(\alpha) = -1$일 때이다. 이때 $\mathbb{Z}[\sqrt{d}]$에서의 $\alpha$의 역원은 실수의 역수 $\alpha^{-1}$과 같고 $\alpha^{-1} = N_d(\alpha)\alpha'$이다. 또 $u$가 $\mathbb{Z}[\sqrt{d}]$의 가역원이면 $-u$, $u'$, $u^{-1}$도 그렇다.
4. ($1$보다 큰 가역원)
   - (i) $\alpha = x + y\sqrt{d} \in \mathbb{Z}[\sqrt{d}]$($x, y \in \mathbb{Z}$)에서 $x \ge 1$이고 $y \ge 1$이면 $\alpha > 1$이다.
   - (ii) $u = x + y\sqrt{d}$($x, y \in \mathbb{Z}$)가 $\mathbb{Z}[\sqrt{d}]$의 가역원이고 $u > 1$이면 $x \ge 1$이고 $y \ge 1$이다. 또 이때 $-1 < u' < 1$이다. 따라서 가역원 $u$에 대하여 $u > 1$인 것은 정확히 $x \ge 1$이고 $y \ge 1$일 때이다.
   - (iii) $u = x + y\sqrt{d}$($x, y \in \mathbb{Z}$)가 $\mathbb{Z}[\sqrt{d}]$의 가역원이고 $u \ne 1$, $u \ne -1$이라 하자. 그러면 $x \ne 0$이고 $y \ne 0$이며, 네 수 $u$, $-u$, $u'$, $-u'$ 가운데 $1$보다 큰 것은 정확히 하나이다. 그 수는 네 수 가운데 $\sqrt{d}$의 계수와 유리수 부분이 모두 자연수인 유일한 수이다.
5. (1보다 큰 가역원의 비교) $u_1 = x_1 + y_1\sqrt{d}$, $u_2 = x_2 + y_2\sqrt{d}$($x_1, y_1, x_2, y_2 \in \mathbb{Z}$)가 $\mathbb{Z}[\sqrt{d}]$의 가역원이고 $u_1 > 1$, $u_2 > 1$이라 하자(두 노름은 같지 않아도 된다). $u_1 < u_2$이면 $x_1 < x_2$이고 $y_1 < y_2$이다. 따라서 $u_1 < u_2$인 것은 정확히 $x_1 < x_2$일 때이고, 또 정확히 $y_1 < y_2$일 때이다. 또 $u_1 = u_2$인 것은 정확히 $x_1 = x_2$일 때이고, 또 정확히 $y_1 = y_2$일 때이다.
:::

:::english
Arithmetic and order of real numbers are as in the entries on the arithmetic and order of real numbers; by (K7) integers are real numbers, and $\alpha^n$ ($n$ an integer with $n \ge 0$) is the power of a real number. Perfect squares are as in the entry on irrationality of square roots of non-squares, and $\mathbb{Q}(\sqrt{d})$, the conjugate $\alpha'$ and the norm $N_d(\alpha)$ are as in the entry on the field $\mathbb{Q}(\sqrt{d})$ inside the reals. Subrings, integral domains and units are in the sense of the entries on subrings, integral domains and units, and the polynomial ring $\mathbb{Z}[X]$ and the value $g(r)$ are as in the entries on polynomial rings and the evaluation homomorphism.

**Definition.** Let $d$ be a natural number that is not a perfect square. The set of real numbers
$$
\mathbb{Z}[\sqrt{d}] = \{x + y\sqrt{d} : x, y \in \mathbb{Z}\}
$$
is written $\mathbb{Z}[\sqrt{d}]$. Since integers are real numbers, $\mathbb{Z}[\sqrt{d}]$ is a subset of $\mathbb{R}$, and its addition and multiplication are those of the real numbers restricted to $\mathbb{Z}[\sqrt{d}]$. "A unit of $\mathbb{Z}[\sqrt{d}]$" means a unit of the ring $\mathbb{Z}[\sqrt{d}]$ with these operations.

The following hold. Below, $d$ is a natural number that is not a perfect square.

1. (Subring)
   - (i) $\mathbb{Z} \subseteq \mathbb{Z}[\sqrt{d}] \subseteq \mathbb{Q}(\sqrt{d})$ and $\sqrt{d} \in \mathbb{Z}[\sqrt{d}]$.
   - (ii) $\mathbb{Z}[\sqrt{d}]$ is a subring of $\mathbb{R}$ containing $1$; it is a commutative ring with unity $1$ and an integral domain.
   - (iii) For each $\alpha \in \mathbb{Z}[\sqrt{d}]$ there is exactly one pair of integers $x$, $y$ with $\alpha = x + y\sqrt{d}$, and these are the rational numbers $x$, $y$ of (1) of the entry on $\mathbb{Q}(\sqrt{d})$. Hence $\alpha' = x - y\sqrt{d}$.
   - (iv) $\mathbb{Z}[\sqrt{d}] \cap \mathbb{Q} = \mathbb{Z}$.
   - (v) $\mathbb{Z}[\sqrt{d}] = \{g(\sqrt{d}) : g \in \mathbb{Z}[X]\}$, where $g(\sqrt{d})$ is the value at $\sqrt{d}$ of $g$ regarded as an element of $\mathbb{R}[X]$.
2. (Conjugate, norm, powers) Let $\alpha = x + y\sqrt{d} \in \mathbb{Z}[\sqrt{d}]$ ($x, y \in \mathbb{Z}$). Then $\alpha' \in \mathbb{Z}[\sqrt{d}]$ and $N_d(\alpha) = x^2 - dy^2$ is an integer. For every integer $n \ge 0$, $\alpha^n \in \mathbb{Z}[\sqrt{d}]$.
3. (Units) An element $\alpha \in \mathbb{Z}[\sqrt{d}]$ is a unit of $\mathbb{Z}[\sqrt{d}]$ exactly when $N_d(\alpha) = 1$ or $N_d(\alpha) = -1$. In that case the inverse of $\alpha$ in $\mathbb{Z}[\sqrt{d}]$ is the real reciprocal $\alpha^{-1}$, and $\alpha^{-1} = N_d(\alpha)\alpha'$. Moreover, if $u$ is a unit of $\mathbb{Z}[\sqrt{d}]$, so are $-u$, $u'$ and $u^{-1}$.
4. (Units greater than $1$)
   - (i) If $\alpha = x + y\sqrt{d} \in \mathbb{Z}[\sqrt{d}]$ ($x, y \in \mathbb{Z}$) with $x \ge 1$ and $y \ge 1$, then $\alpha > 1$.
   - (ii) If $u = x + y\sqrt{d}$ ($x, y \in \mathbb{Z}$) is a unit of $\mathbb{Z}[\sqrt{d}]$ and $u > 1$, then $x \ge 1$ and $y \ge 1$; moreover $-1 < u' < 1$. Hence for a unit $u$, $u > 1$ exactly when $x \ge 1$ and $y \ge 1$.
   - (iii) Let $u = x + y\sqrt{d}$ ($x, y \in \mathbb{Z}$) be a unit of $\mathbb{Z}[\sqrt{d}]$ with $u \ne 1$ and $u \ne -1$. Then $x \ne 0$ and $y \ne 0$, and exactly one of the four numbers $u$, $-u$, $u'$, $-u'$ is greater than $1$. It is the only one of the four whose rational part and coefficient of $\sqrt{d}$ are both natural numbers.
5. (Comparing units greater than $1$) Let $u_1 = x_1 + y_1\sqrt{d}$ and $u_2 = x_2 + y_2\sqrt{d}$ ($x_1, y_1, x_2, y_2 \in \mathbb{Z}$) be units of $\mathbb{Z}[\sqrt{d}]$ with $u_1 > 1$ and $u_2 > 1$ (their norms need not be equal). If $u_1 < u_2$, then $x_1 < x_2$ and $y_1 < y_2$. Hence $u_1 < u_2$ exactly when $x_1 < x_2$, and also exactly when $y_1 < y_2$. Moreover $u_1 = u_2$ exactly when $x_1 = x_2$, and also exactly when $y_1 = y_2$.
:::

## 직관

$\mathbb{Z}[\sqrt{d}]$는 $\mathbb{Q}(\sqrt{d})$에서 두 칸 $x$, $y$를 정수로 제한한 것입니다. 정수끼리 더하고 곱하면 정수이므로 $(x + y\sqrt{d})(u + v\sqrt{d}) = (xu + dyv) + (xv + yu)\sqrt{d}$도 다시 두 칸이 정수인 수가 되고, 그래서 $\mathbb{Z}[\sqrt{d}]$는 환입니다. 그러나 정수의 역수가 대개 정수가 아니듯 $\mathbb{Z}[\sqrt{d}]$의 원소의 역수도 대개 $\mathbb{Z}[\sqrt{d}]$ 밖에 있습니다. 역수가 안에 머무는 원소, 곧 가역원을 노름으로 알아보는 것이 (3)입니다. 노름은 곱을 곱으로 보내므로 $\alpha\beta = 1$이면 $N_d(\alpha)N_d(\beta) = 1$이고, 두 정수의 곱이 $1$이려면 둘 다 $\pm 1$이어야 합니다.

$d = 7$이면 $\mathbb{Z}[\sqrt{7}]$에는 $\pm 1$이 아닌 가역원도 있습니다. $(8 + 3\sqrt{7})(8 - 3\sqrt{7}) = 64 - 63 = 1$입니다. 이처럼 노름이 $1$이고 $\pm 1$이 아닌 가역원 $u$에서는 $u' = u^{-1}$이고, $u$와 $u'$은 하나가 $1$보다 크면 다른 하나는 $0$과 $1$ 사이에 있고, 부호를 바꾼 $-u$, $-u'$까지 합한 네 수는 수직선의 네 구간 ($1$보다 큰 곳, $0$과 $1$ 사이, $-1$과 $0$ 사이, $-1$보다 작은 곳)에 하나씩 들어갑니다. (4)는 그 가운데 $1$보다 큰 것이 "두 칸이 모두 양수인 것"이라고 말합니다. 그래서 가역원이 $1$보다 큰지는 무리수를 어림하지 않고 두 정수의 부호로 알 수 있습니다.

[[gaussian-integers|가우스 정수]] $\mathbb{Z}[i]$는 $\mathbb{Z} \subseteq \mathbb{C}$가 아니어서 정수를 $\iota$로 옮겨 정의하지만, $\mathbb{Z} \subseteq \mathbb{R}$이므로 $\mathbb{Z}[\sqrt{d}]$는 $\mathbb{R}$의 부분집합으로 바로 정의되고, (1)(v)에 의해 다항식에 $\sqrt{d}$를 대입한 값 전체와도 같습니다. 다항식환과 체 강의의 $F[\alpha]$는 체 $F$의 원소를 계수로 하는 것이므로 $\mathbb{Z}[\sqrt{d}]$는 그 기호의 경우가 아니고, 이 항목의 정의가 그 뜻입니다.

## 증명

:::idea
(1)과 (2)는 실수 속의 ℚ(√d)의 곱셈 공식에서 계수가 정수로 남는다는 것이다. (3)은 노름의 곱셈성으로 정수의 가역원 $\pm 1$에 가져간다. (4)는 $u > 1$이면 $|u'| = u^{-1} < 1$이라는 것에서 $2x = u + u'$과 $2y\sqrt{d} = u - u'$의 부호를 읽는다.
:::

:::hint
(4)(iii)에서 $x = 0$이면 $N_d(u) = -dy^2$이 $\pm 1$이어야 하는데, $y \ne 0$이면 $dy^2 \ge 2$이다.
:::

:::proof
**쓰는 사실.** 정수의 성질 (Z1)–(Z3)은 [[prime-number|소수]]의 진술에서, (Z5)는 [[well-ordering-principle|정렬 원리]]의 진술에서 받아들인 것이고, 정수의 합과 곱이 정수라는 것은 [[even-and-odd|짝수와 홀수]]의 진술에서 받아들인 것이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 정수 사이의 부등식은 정수로 읽으나 실수로 읽으나 같고, 그 번호는 "순서 (6)의 (ii)"처럼 앞에 "순서"를 붙여 짚는다. 실수 속의 ℚ(√d)의 번호는 "ℚ(√d)의 (2)(i)"처럼 짚는다. [[irrationality-of-square-root-of-nonsquare|제곱수가 아닌 수의 제곱근은 무리수]]의 (3)에 의해 $d \ge 2$이고 $1 < \sqrt{d}$이다. 정수는 유리수이다.

**(1)** (i) 정수 $n$은 $n = n + 0 \cdot \sqrt{d}$이므로 $\mathbb{Z} \subseteq \mathbb{Z}[\sqrt{d}]$이고, $\sqrt{d} = 0 + 1 \cdot \sqrt{d} \in \mathbb{Z}[\sqrt{d}]$이다. 정수는 유리수이므로 ℚ(√d)의 (1)에 의해 $\mathbb{Z}[\sqrt{d}] \subseteq \mathbb{Q}(\sqrt{d})$이다.

(ii) $0 \in \mathbb{Z}[\sqrt{d}]$이므로 공집합이 아니다. $\alpha = x + y\sqrt{d}$, $\beta = u + v\sqrt{d}$($x, y, u, v \in \mathbb{Z}$)이면 ℚ(√d)의 (1)의 공식에 의해
$$
\begin{aligned}
\alpha - \beta &= (x - u) + (y - v)\sqrt{d}, \\
\alpha\beta &= (xu + dyv) + (xv + yu)\sqrt{d}
\end{aligned}
$$
이고, 오른쪽의 계수는 정수이므로 $\alpha - \beta$, $\alpha\beta \in \mathbb{Z}[\sqrt{d}]$이다. [[subring|부분환]]의 (2)에 의해 $\mathbb{Z}[\sqrt{d}]$는 환 $\mathbb{R}$의 부분환이고, (i)에 의해 $1 \in \mathbb{Z}[\sqrt{d}]$이다. 부분환의 (5)의 (i)과 (3)의 (ii)에 의해 단위원 $1$을 갖는 가환환이고, [[field|가역원과 체]]의 (6)에 의해 체 $\mathbb{R}$의 부분환으로서 $1$을 포함하므로 정역이다.

(iii) $\alpha = x + y\sqrt{d}$인 정수 $x$, $y$는 유리수이므로 ℚ(√d)의 (1)의 유리수 $x$, $y$이고, 그 유일성에 의해 정수 $x$, $y$도 하나뿐이다. 켤레의 정의에 의해 $\alpha' = x - y\sqrt{d}$이다.

(iv) (i)에 의해 $\mathbb{Z} \subseteq \mathbb{Z}[\sqrt{d}] \cap \mathbb{Q}$이다. 거꾸로 $\alpha = x + y\sqrt{d} \in \mathbb{Z}[\sqrt{d}]$($x, y \in \mathbb{Z}$)가 유리수이면 ℚ(√d)의 (1)에 의해 $y = 0$이고 $\alpha = x \in \mathbb{Z}$이다.

(v) 정수 $x$, $y$에 대하여 $g = x + yX \in \mathbb{Z}[X]$이면 [[evaluation-homomorphism|대입 준동형]]의 (1)에 의해 $g(\sqrt{d}) = x + y\sqrt{d}$이므로 $\mathbb{Z}[\sqrt{d}]$의 모든 원소는 $g(\sqrt{d})$ 꼴이다. 거꾸로 $g \in \mathbb{Z}[X]$라 하자. $\mathbb{Z}$는 환 $\mathbb{R}$의 부분환이고(부분환의 (4)) $\mathbb{Z} \subseteq \mathbb{Z}[\sqrt{d}]$이므로, 부분환의 (3)의 (iii)에 의해 $\mathbb{Z}$는 $1$을 포함하는 환 $\mathbb{Z}[\sqrt{d}]$의 부분환이다. [[polynomial-ring|다항식환]]의 (7)을 두 번 쓰면 $\mathbb{Z}[X] \subseteq \mathbb{Z}[\sqrt{d}][X] \subseteq \mathbb{R}[X]$이고 계수는 어느 쪽으로 보아도 같다. $\sqrt{d} \in \mathbb{Z}[\sqrt{d}]$이므로 대입 준동형의 (8)에 의해 $g(\sqrt{d})$는 $g$를 $\mathbb{Z}[\sqrt{d}][X]$의 원소로 보고 환 $\mathbb{Z}[\sqrt{d}]$에서 계산한 값과 같고, 그 값은 $\mathbb{Z}[\sqrt{d}]$에 속한다.

**(2)** $\alpha' = x + (-y)\sqrt{d}$이고 $-y$는 정수이므로 $\alpha' \in \mathbb{Z}[\sqrt{d}]$이다. ℚ(√d)의 (3)(i)에 의해 $N_d(\alpha) = x^2 - dy^2 = xx - dyy$이고 이것은 정수이다. $\alpha^n \in \mathbb{Z}[\sqrt{d}]$는 $n$에 대한 귀납으로 보인다. $\alpha^0 = 1 \in \mathbb{Z}[\sqrt{d}]$이고, $\alpha^n \in \mathbb{Z}[\sqrt{d}]$이면 $\alpha^{n+1} = \alpha^n \alpha$([[power-of-a-real-number|실수의 거듭제곱]]의 정의)는 곱에 닫혀 있음((1)(ii))에 의해 $\mathbb{Z}[\sqrt{d}]$에 속한다.

**(3)** $\alpha$가 $\mathbb{Z}[\sqrt{d}]$의 가역원이라 하자. $\alpha\beta = 1$인 $\beta \in \mathbb{Z}[\sqrt{d}]$가 있다. ℚ(√d)의 (3)(i)에 의해 $N_d(\alpha)N_d(\beta) = N_d(\alpha\beta) = N_d(1) = 1$이고, (2)에 의해 $N_d(\alpha)$와 $N_d(\beta)$는 정수이다. 따라서 $N_d(\alpha)$는 환 $\mathbb{Z}$의 가역원이고, [[field|가역원과 체]]의 (2)의 (i)에 의해 $N_d(\alpha) = 1$이거나 $N_d(\alpha) = -1$이다.

거꾸로 $s = N_d(\alpha)$가 $1$이거나 $-1$이라 하자. 어느 경우든 $ss = 1$이다. (2)에 의해 $\alpha' \in \mathbb{Z}[\sqrt{d}]$이고 $s \in \mathbb{Z} \subseteq \mathbb{Z}[\sqrt{d}]$이므로 $s\alpha' \in \mathbb{Z}[\sqrt{d}]$이며,
$$
\alpha(s\alpha') = s(\alpha\alpha') = sN_d(\alpha) = ss = 1
$$
이다. 곱은 교환되므로 $(s\alpha')\alpha = 1$이기도 하다. 따라서 $\alpha$는 $\mathbb{Z}[\sqrt{d}]$의 가역원이고 그 역원은 $s\alpha'$이다. 실수에서도 $\alpha(s\alpha') = 1$이므로 (K8)의 (iii)에 의해 실수의 역수 $\alpha^{-1}$은 $s\alpha' = N_d(\alpha)\alpha'$과 같다.

$u$가 가역원이면 ℚ(√d)의 (3)(i)에 의해 $N_d(-u) = N_d(u') = N_d(u)$이고 이것은 $\pm 1$이므로 $-u$, $u'$은 가역원이다. 위에서 $u^{-1} = N_d(u)u'$이고 $N_d(u^{-1}) = N_d(u)^2 N_d(u') = N_d(u)$((K12)의 (iii)과 $ss = 1$)이므로 $u^{-1}$도 가역원이다.

**(4)** (i) $x \ge 1$, $y \ge 1$이면 $1 < \sqrt{d}$이고 $0 < y$이므로 순서 (4)의 (iii)에 의해 $\sqrt{d} = 1 \cdot \sqrt{d} \le y\sqrt{d}$이고, 따라서 $0 < 1 < \sqrt{d} \le y\sqrt{d}$이다. 순서 (2)의 (iv)에 의해 $\alpha = x + y\sqrt{d} > 1 + 0 = 1$이다.

(ii) $u$가 가역원이고 $u > 1$이라 하자. $s = N_d(u)$는 $\pm 1$이고 (3)에 의해 $u^{-1} = su'$이며, $ss = 1$이므로 $u' = su^{-1}$이다. $0 < 1 < u$이므로 순서 (6)의 (ii)에 의해 $0 < u^{-1} < 1^{-1} = 1$이다. $s = 1$이면 $u' = u^{-1}$이고 $0 < u' < 1$이다. $s = -1$이면 $u' = -u^{-1}$이고 순서 (3)의 (iii)에 의해 $-1 < u' < 0$이다. 어느 경우든 $-1 < u' < 1$이다.

ℚ(√d)의 (2)(ii)에 의해 $2x = u + u'$이고, $1 < u$와 $-1 < u'$을 더하면 순서 (2)의 (iv)에 의해 $0 < 2x$이다. $x \le 0$이면 $2x \le 0$이 되므로(순서 (4)의 (iii)) $0 < x$이고, (Z1)에 의해 $x \ge 1$이다. 또 $2y\sqrt{d} = u - u'$이고, $u' < 1 < u$이므로 순서 (3)의 (i)에 의해 $0 < u - u'$이다. $y \le 0$이면 $2\sqrt{d} > 0$이므로 $2y\sqrt{d} \le 0$이 되어(순서 (4)의 (iii)) 어긋난다. 따라서 $0 < y$이고 $y \ge 1$이다. 마지막 문장은 (i)과 이것을 합친 것이다.

(iii) $u$를 $u \ne \pm 1$인 가역원이라 하고 $s = N_d(u) = x^2 - dy^2 \in \{1, -1\}$로 둔다.

$y = 0$이라면 $u = x$는 정수이고 $xx = s$이다. $s = -1$이면 순서 (5)의 (iii)의 $0 \le xx$에 어긋나므로 $s = 1$, 곧 $xx = 1$이고, $x$는 환 $\mathbb{Z}$의 가역원이므로 가역원과 체의 (2)의 (i)에 의해 $x = \pm 1$이 되어 가정에 어긋난다. 따라서 $y \ne 0$이다.

$x = 0$이라면 $-dyy = s$이다. $y \ne 0$이므로 순서 (5)의 (i)에 의해 $0 < yy$이고, $yy$는 정수이므로 (Z1)에 의해 $1 \le yy$이다. $2 \le d$와 순서 (11)의 (i)에 의해 $2 \le dyy$이고, 따라서 $-dyy \le -2$가 되어 $s \in \{1, -1\}$에 어긋난다. 따라서 $x \ne 0$이다.

네 수는
$$
\begin{aligned}
u &= x + y\sqrt{d}, \\
-u &= (-x) + (-y)\sqrt{d}, \\
u' &= x + (-y)\sqrt{d}, \\
-u' &= (-x) + y\sqrt{d}
\end{aligned}
$$
이고, (3)에 의해 넷 다 가역원이다. 그 정수의 쌍은 $(x, y)$, $(-x, -y)$, $(x, -y)$, $(-x, y)$이다. $x \ne 0$이므로 순서 (3)의 (ii)에 의해 $x$와 $-x$ 가운데 정확히 하나가 양수이고, $y$와 $-y$도 그렇다. 따라서 네 쌍 가운데 두 성분이 모두 양수, 곧 (Z1)에 의해 모두 $1$ 이상인 쌍은 정확히 하나이다. 또 $x \ne -x$이고 $y \ne -y$이므로 네 쌍은 서로 다르고, (1)(iii)의 유일성에 의해 네 수도 서로 다르다.

두 성분이 모두 $1$ 이상인 수는 (i)에 의해 $1$보다 크다. 거꾸로 네 수 가운데 $1$보다 큰 것은 가역원이므로 (ii)에 의해 두 성분이 모두 $1$ 이상이다. 따라서 $1$보다 큰 것은 정확히 하나이고, 그것은 두 성분이 모두 자연수인 유일한 수이다.

**(5)** 먼저 $u_1 < u_2$라 하자. (3)에 의해 $u_1^{-1}$은 $\mathbb{Z}[\sqrt{d}]$의 원소이므로 (1)(ii)에 의해 $v = u_1^{-1}u_2 \in \mathbb{Z}[\sqrt{d}]$이다. ℚ(√d)의 (3)(i)에 의해 $N_d(v) = N_d(u_1^{-1})N_d(u_2)$이고, (3)에 의해 $u_1^{-1}$과 $u_2$는 가역원이므로 두 노름은 각각 $1$이거나 $-1$이며, 그 곱도 $1$이거나 $-1$이다((K12)의 (iii)). 따라서 (3)에 의해 $v$는 가역원이다. 순서 (5)의 (ii)와 (1)의 (v)에 의해 $0 < 1 < u_1$에서 $0 < u_1$이고, 순서 (6)의 (i)에 의해 $0 < u_1^{-1}$이다. 순서 (4)의 (i)을 $u_1 < u_2$에 쓰면 $1 = u_1^{-1}u_1 < u_1^{-1}u_2 = v$이다. 따라서 (4)(ii)에 의해 $v = a + b\sqrt{d}$인 정수 $a \ge 1$, $b \ge 1$이 있다. 또 (4)(ii)에 의해 $x_1 \ge 1$, $y_1 \ge 1$이다.

$u_2 = u_1 v$이므로 ℚ(√d)의 (1)의 곱의 공식에 의해
$$
u_2 = (ax_1 + dby_1) + (bx_1 + ay_1)\sqrt{d}
$$
이고, 두 괄호는 정수이므로 (1)(iii)의 유일성에 의해 $x_2 = ax_1 + dby_1$, $y_2 = bx_1 + ay_1$이다. $0 \le x_1$과 $1 \le a$에서 순서 (4)의 (iii)에 의해 $x_1 = 1 \cdot x_1 \le ax_1$이다. $d$, $b$, $y_1$은 모두 $1$ 이상이므로 순서 (11)의 (i)을 두 번 쓰면 $1 \le dby_1$이고, 따라서 $0 < dby_1$이다. 순서 (2)의 (iv)에 의해 $x_1 = x_1 + 0 < ax_1 + dby_1 = x_2$이다. 같은 방법으로 $y_1 \le ay_1$이고 $0 < bx_1$이므로 $y_1 < bx_1 + ay_1 = y_2$이다.

거꾸로 $x_1 < x_2$라 하자. $u_2 < u_1$이라면 위에서 두 수의 역할을 바꾸어 $x_2 < x_1$이 되어 순서 (1)의 (i)에 어긋나고, $u_2 = u_1$이라면 (1)(iii)의 유일성에 의해 $x_2 = x_1$이 되어 어긋난다. 따라서 $u_2 \le u_1$이 아니고, 순서 (1)의 (iii)에 의해 $u_1 < u_2$이다. $y_1 < y_2$에서도 같다.

$u_1 = u_2$이면 (1)(iii)의 유일성에 의해 $x_1 = x_2$, $y_1 = y_2$이다. 거꾸로 $x_1 = x_2$라 하자. $u_1 < u_2$이면 $x_1 < x_2$, $u_2 < u_1$이면 $x_2 < x_1$이 되어 어느 쪽이든 순서 (1)의 (i)에 어긋난다. 따라서 순서 (1)의 (iii)에 의해 $u_2 \le u_1$이고 $u_1 \le u_2$이며, 순서 (1)의 (ii)에 의해 $u_1 = u_2$이다. $y_1 = y_2$에서도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[ℤ[√7] 의 가역원 8 + 3√7]
$d = 7$이고 $u = 8 + 3\sqrt{7}$이라 하겠습니다. $N_7(u) = 64 - 7 \cdot 9 = 1$이므로 (3)에 의해 $u$는 $\mathbb{Z}[\sqrt{7}]$의 가역원이고 $u^{-1} = 1 \cdot u' = 8 - 3\sqrt{7}$입니다. 두 성분이 모두 $1$ 이상이므로 (4)(i)에 의해 $u > 1$이고, (4)(ii)에 의해 $-1 < u' < 1$입니다(실제로 $0 < 8 - 3\sqrt{7}$은 $9 \cdot 7 = 63 < 64$에서 나옵니다).

(2)에 의해 $u^2 \in \mathbb{Z}[\sqrt{7}]$이고, 곱의 공식으로 $u^2 = (64 + 63) + 48\sqrt{7} = 127 + 48\sqrt{7}$입니다. 실수 속의 ℚ(√d)의 (3)(i)에 의해 $N_7(u^2) = N_7(u)^2 = 1$이고, 직접 계산해도 $127^2 - 7 \cdot 48^2 = 16129 - 16128 = 1$입니다. $u$와 $u^2$은 둘 다 $1$보다 큰 가역원이고 $8 < 127$이므로, (5)에 의해 $u < u^2$입니다.

반면 $3 + \sqrt{7}$은 $N_7(3 + \sqrt{7}) = 9 - 7 = 2$이므로 (3)에 의해 가역원이 아닙니다. 실수의 역수 $\dfrac{3 - \sqrt{7}}{2} = \dfrac{3}{2} - \dfrac{1}{2}\sqrt{7}$의 두 성분은 정수가 아니어서 $\mathbb{Z}[\sqrt{7}]$ 밖에 있습니다.
:::

:::example[네 수 가운데 1 보다 큰 것]
$u = -8 + 3\sqrt{7}$은 $N_7(u) = 64 - 63 = 1$이므로 가역원이고 $u \ne \pm 1$입니다. 네 수는
$$
\begin{aligned}
u &= -8 + 3\sqrt{7}, & -u &= 8 - 3\sqrt{7}, \\
u' &= -8 - 3\sqrt{7}, & -u' &= 8 + 3\sqrt{7}
\end{aligned}
$$
이고, (4)(iii)에 의해 이 가운데 $1$보다 큰 것은 두 성분이 모두 자연수인 $-u' = 8 + 3\sqrt{7}$ 하나입니다. 나머지 셋은 차례로 $0$과 $1$ 사이, $-1$과 $0$ 사이, $-1$보다 작은 곳에 있습니다.
:::

:::counterexample[가역원이 아닌 5 − √7]
(4)(ii)는 가역원에 대한 것입니다. $\alpha = 5 - \sqrt{7}$은 $\sqrt{7} < 3$($7 < 9$)이므로 $\alpha > 2 > 1$이지만 $\sqrt{7}$의 계수는 $-1$입니다. 이것은 (4)(ii)에 어긋나지 않습니다. $N_7(\alpha) = 25 - 7 = 18$이어서 $\alpha$는 가역원이 아니기 때문입니다.
:::

:::counterexample[노름이 −1 이지만 ℤ[√29] 밖에 있는 수]
(3)은 $\mathbb{Z}[\sqrt{d}]$의 원소에 대한 것입니다. $\gamma = \dfrac{5}{2} + \dfrac{1}{2}\sqrt{29} \in \mathbb{Q}(\sqrt{29})$는
$$
N_{29}(\gamma) = \frac{25}{4} - 29 \cdot \frac{1}{4} = -1
$$
이지만, 두 성분이 정수가 아니므로 (1)(iii)에 의해 $\mathbb{Z}[\sqrt{29}]$의 원소가 아닙니다. 따라서 $\gamma$는 환 $\mathbb{Z}[\sqrt{29}]$의 가역원이 아닙니다. $\mathbb{Q}(\sqrt{d})$에서 노름이 $\pm 1$이라는 것만으로는 $\mathbb{Z}[\sqrt{d}]$의 가역원이 되지 않습니다.
:::

## 확인 질문

:::check[$127 + 48\sqrt{7}$의 $\mathbb{Z}[\sqrt{7}]$에서의 역원은?]
위 예에서 $N_7(127 + 48\sqrt{7}) = 1$이므로 (3)에 의해 역원은 $1 \cdot (127 + 48\sqrt{7})' = 127 - 48\sqrt{7}$입니다. 이것은 $\mathbb{Z}[\sqrt{7}]$의 원소이고, (4)(ii)에 의해 $-1$과 $1$ 사이에 있습니다.
:::

:::check[$\mathbb{Z}[\sqrt{d}]$의 가역원 가운데 $\sqrt{d}$의 계수가 $0$인 것은?]
$u = x + 0 \cdot \sqrt{d}$가 가역원이면 (4)(iii)에 의해 $u = 1$이거나 $u = -1$입니다(아니라면 $\sqrt{d}$의 계수가 $0$이 아니어야 합니다). 거꾸로 $N_d(\pm 1) = 1$이므로 $1$과 $-1$은 가역원입니다. 따라서 답은 $1$과 $-1$ 둘이고, 이것은 $\mathbb{Z}[\sqrt{d}] \cap \mathbb{Q} = \mathbb{Z}$((1)(iv))의 가역원 $\mathbb{Z}^{\times} = \{1, -1\}$과 같습니다.
:::
