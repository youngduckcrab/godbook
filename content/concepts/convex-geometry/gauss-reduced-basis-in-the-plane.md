---
title: 평면 격자의 가우스 축소 기저
title_en: Gauss Reduced Bases of Plane Lattices
aliases: [가우스 축소 기저, 라그랑주–가우스 축소, 2차원 격자의 축소 기저, 2차원의 에르미트 상수, γ₂, Gauss reduced basis, Lagrange-Gauss reduction, Hermite constant in dimension two]
kind: theorem
field: convex-geometry
msc: ["11H06", "11H50", "11H55"]
level: undergrad
summary: "2차원 격자에서 차례로 가장 짧은 두 벡터는 ℤ-기저이고 두 벡터의 내적의 두 배는 짧은 쪽의 노름의 제곱을 넘지 않는다. 거꾸로 이 부등식을 만족하는 ℤ-기저는 차례로 가장 짧은 벡터이다. 이로부터 2차원의 에르미트 상수가 2/√3 이고 육각 격자만이 이 값을 갖는다는 것을 얻는다."
proof: full
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, floor-function, subset-of-finite-set, linear-combination-and-span, basis, norm-in-inner-product-space, positive-definite-matrix, lattice-in-a-subspace, standard-inner-product, successive-minima, square-and-hexagonal-lattices, hermite-constant, discrete-subgroup-has-basis, gram-matrix-of-a-lattice, lattice-examples, orthogonal-map, translation-lattice-and-point-group, plane-isometries-in-matrix-form]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 Reduced bases 절, 2차원 격자의 reduced basis 의 정의와 그 뒤의 Fact, chapter02-basis-reduction.tex:181–229, 연습문제 2(a), chapter02-basis-reduction.tex:685–686"
    checked: original
    note: "|μ₁₂| ≤ 1/2 이고 ‖b₁‖ ≤ ‖b₂‖ 인 ℤ-기저를 reduced 라 하고, b₁ 이 가장 짧은 벡터임을 보이기는 어렵지 않다고 적으며, 그것을 연습문제 2(a)로 낸다. (2)의 앞부분이다. μ₁₂ = ⟨b₁, b₂⟩/‖b₁‖² 이므로 이 항목의 조건과 같다. Fact 의 ‖b₂*‖ ≥ √(3/4)‖b₁‖ 는 (3)의 약한 꼴이다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 연습문제 4(a), chapter04-dual-fourier.tex:930–933"
    checked: original
    note: "2 차원 격자에는 노름이 차례로 λ₁, λ₂ 인 ℤ-기저가 늘 있음을 보이는 문제이다. (1)과 (2)에 해당한다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.1절 Minkowski reduced forms and successive minima, Example 3.6, p.34, Corollary 3.12, p.39"
    checked: original
    note: "n = 2 인 Example 3.6 의 조건은 이 항목의 조건을 그람 행렬로 적은 것과 같다. Corollary 3.12 는 4 차원까지 민코프스키 축소 기저의 벡터들이 연속 최소를 이룬다는 것과, 3 차원까지는 연속 최소를 이루는 벡터의 열을 그런 기저로 늘릴 수 있다는 것이다. (1)과 (2)는 2 차원에서의 이 사실이고, 이 항목은 직접 계산으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $\mathbb{R}^n$의 $2$차원 부분공간이며 $M$은 $W$의 [[lattice-in-a-subspace|격자]]이다. $\mathbb{Z}$-기저와 $\operatorname{covol}_W$는 그 항목의 것이고 내적은 [[standard-inner-product|표준내적]], $\operatorname{span}$은 [[linear-combination-and-span|생성]], 가장 짧은 벡터와 연속 최소 $\lambda_1$, $\lambda_2$는 [[successive-minima|연속 최소]]의 것이다. 육각 격자는 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]], 에르미트 상수 $\gamma_2$와 에르미트 불변량 $\gamma(\mathfrak{L})$은 [[hermite-constant|에르미트 상수]]의 것이다.

**가우스 축소 기저.** $M$의 $\mathbb{Z}$-기저 $b_1, b_2$가 **가우스 축소 기저**(Gauss reduced basis)인 것은 정확히 $\lVert b_1 \rVert \le \lVert b_2 \rVert$이고 $2|\langle b_1, b_2 \rangle| \le \lVert b_1 \rVert^2$일 때이다.

다음이 성립한다.

1. (차례로 가장 짧은 벡터) $M$의 가장 짧은 벡터 $v_1$이 있고, 그런 $v_1$마다 $v_2 \in M$, $v_2 \notin \operatorname{span}(v_1)$이면서 $\operatorname{span}(v_1)$에 들지 않는 모든 $x \in M$에서 $\lVert v_2 \rVert \le \lVert x \rVert$인 $v_2$가 있다. 이 조건을 만족하는 $v_1, v_2$는 언제나 $M$의 가우스 축소 기저이다.
2. (판정) $b_1, b_2$가 $M$의 가우스 축소 기저이면 $b_1$은 $M$의 가장 짧은 벡터이고, $\operatorname{span}(b_1)$에 들지 않는 모든 $x \in M$에서 $\lVert b_2 \rVert \le \lVert x \rVert$이다. 특히 $n = 2$이고 $W = \mathbb{R}^2$이면 $\lVert b_1 \rVert = \lambda_1(M)$이고 $\lVert b_2 \rVert = \lambda_2(M)$이다.
3. (여부피) $b_1, b_2$가 $M$의 가우스 축소 기저이면
   $$
   \begin{aligned}
   \operatorname{covol}_W(M)^2 &\ge \tfrac{3}{4}\lVert b_1 \rVert^2 \lVert b_2 \rVert^2 \\
   &\ge \tfrac{3}{4}\lVert b_1 \rVert^4
   \end{aligned}
   $$
   이다.
4. ($2$차원의 에르미트 상수) $\gamma_2 = \dfrac{2}{\sqrt{3}}$이다. $\mathbb{R}^2$의 격자 $\mathfrak{L}$이 $\gamma(\mathfrak{L}) = \gamma_2$를 만족하는 것은 정확히 $\mathfrak{L}$이 육각 격자일 때이다.
:::

:::english
$n$ is a natural number, $W$ is a two-dimensional subspace of $\mathbb{R}^n$ and $M$ is a lattice in $W$. $\mathbb{Z}$-bases, $\operatorname{covol}_W$, the span, shortest vectors, the successive minima $\lambda_1$, $\lambda_2$, hexagonal lattices, Hermite's constant $\gamma_2$ and the Hermite invariant $\gamma(\mathfrak{L})$ are as in the corresponding entries, and the inner product is the standard one.

**Gauss reduced basis.** A $\mathbb{Z}$-basis $b_1, b_2$ of $M$ is a **Gauss reduced basis** if and only if $\lVert b_1 \rVert \le \lVert b_2 \rVert$ and $2|\langle b_1, b_2 \rangle| \le \lVert b_1 \rVert^2$.

The following hold.

1. (Successively shortest vectors) $M$ has a shortest vector $v_1$, and for each such $v_1$ there is $v_2 \in M$ with $v_2 \notin \operatorname{span}(v_1)$ such that $\lVert v_2 \rVert \le \lVert x \rVert$ for all $x \in M$ not in $\operatorname{span}(v_1)$. Any $v_1, v_2$ satisfying these conditions form a Gauss reduced basis of $M$.
2. (Criterion) If $b_1, b_2$ is a Gauss reduced basis of $M$, then $b_1$ is a shortest vector of $M$, and $\lVert b_2 \rVert \le \lVert x \rVert$ for all $x \in M$ not in $\operatorname{span}(b_1)$. In particular, if $n = 2$ and $W = \mathbb{R}^2$, then $\lVert b_1 \rVert = \lambda_1(M)$ and $\lVert b_2 \rVert = \lambda_2(M)$.
3. (Covolume) If $b_1, b_2$ is a Gauss reduced basis of $M$, then
   $$
   \begin{aligned}
   \operatorname{covol}_W(M)^2 &\ge \tfrac{3}{4}\lVert b_1 \rVert^2 \lVert b_2 \rVert^2 \\
   &\ge \tfrac{3}{4}\lVert b_1 \rVert^4.
   \end{aligned}
   $$
4. (Hermite's constant in dimension two) $\gamma_2 = \dfrac{2}{\sqrt{3}}$. A lattice $\mathfrak{L}$ in $\mathbb{R}^2$ satisfies $\gamma(\mathfrak{L}) = \gamma_2$ if and only if $\mathfrak{L}$ is a hexagonal lattice.
:::

## 직관

$b_1$을 가로로 놓으면 가우스 축소 기저의 두 조건은 $b_2$가 놓이는 자리를 말해 줍니다. 내적의 조건은 $b_2$의 가로 성분이 $b_1$의 길이의 절반을 넘지 않는다는 뜻이고, 길이의 조건은 $b_2$가 반지름 $\lVert b_1 \rVert$인 원의 안쪽에 들지 않는다는 뜻입니다. $b_2$는 폭이 $\lVert b_1 \rVert$인 세로 띠에서 원의 안쪽을 도려낸 자리에 있습니다.

$b_2$가 이 자리에 없으면 고칠 수 있습니다. 가로로 너무 멀리 나갔으면 $b_1$의 정수배를 빼서 띠 안으로 들여오고, 그러다 $b_1$보다 짧아지면 둘의 이름을 바꿉니다. 더 고칠 것이 없을 때 남은 두 벡터가 격자에서 차례로 가장 짧은 벡터라는 것이 (2)입니다.

띠에서 원을 도려낸 자리 가운데 가로축에 가장 가까운 곳은 원과 띠의 가장자리가 만나는 모퉁이입니다. 거기서 $b_1$, $b_2$는 길이가 같고 $60$도나 $120$도를 이룹니다. $b_1$의 길이를 정해 두었을 때 여부피가 가장 작은 이 배치가 육각 격자입니다.

## 증명

:::idea
격자의 점을 $b_1, b_2$의 정수 계수로 적고, 노름의 제곱을 정수 두 개의 이차식으로 바꿉니다. 둘 다 $0$은 아닌 정수 $X$, $Y$에서 $X^2 - XY + Y^2$이 $1$ 이상이라는 것이 열쇠입니다.
:::

:::hint
$v_2 + v_1$과 $v_2 - v_1$도 $\operatorname{span}(v_1)$에 들지 않습니다. 이들의 노름을 $v_2$의 노름과 견주십시오.
:::

:::proof
**1의 증명.** [[successive-minima|연속 최소]]의 (6)의 (i)에 의해 가장 짧은 벡터 $v_1$이 있다. $M$의 원소로 된 $W$의 기저가 있고 $\dim \operatorname{span}(v_1) = 1$이므로 $\operatorname{span}(v_1)$에 들지 않는 $x_0 \in M$이 있다. $M$은 이산이므로 $\lVert x \rVert \le \lVert x_0 \rVert$인 $x \in M$은 유한 개이고([[discrete-subgroup-has-basis|이산 부분군]]의 정의), 그 가운데 $\operatorname{span}(v_1)$에 들지 않으면서 노름이 가장 작은 것을 $v_2$로 잡으면 된다.

$v_1, v_2$가 적은 조건을 만족한다고 하고 $a = \lVert v_1 \rVert^2$, $b = \langle v_1, v_2 \rangle$, $c = \lVert v_2 \rVert^2$으로 쓰자. $v_1$이 가장 짧은 벡터이므로 $0 < a \le c$이다. $v_2 - v_1$과 $v_2 + v_1$은 $M$의 원소이고 $\operatorname{span}(v_1)$에 들지 않으므로 $c \le c - 2b + a$이고 $c \le c + 2b + a$이다. 따라서 $2|b| \le a$이다.

$v_1, v_2$가 $\mathbb{Z}$-기저임을 보이자. 두 벡터는 일차독립이므로 $W$의 기저이다. $x \in M$이면 $x = sv_1 + tv_2$인 실수 $s$, $t$가 있다. $|s - k| \le \frac{1}{2}$, $|t - l| \le \frac{1}{2}$인 정수 $k$, $l$을 잡고($k = \lfloor s + \frac{1}{2} \rfloor$, $l = \lfloor t + \frac{1}{2} \rfloor$) $s' = s - k$, $t' = t - l$, $y = x - kv_1 - lv_2 = s'v_1 + t'v_2 \in M$으로 두면
$$
\begin{aligned}
\lVert y \rVert^2 &= s'^2 a + 2s't'b + t'^2 c \\
&\le \tfrac{1}{4}a + \tfrac{1}{4} \cdot 2|b| + \tfrac{1}{4}c \\
&\le \tfrac{3}{4}c < c
\end{aligned}
$$
이다. 따라서 $y \in \operatorname{span}(v_1)$이고 $t' = 0$이다. 그러면 $\lVert y \rVert^2 = s'^2 a \le \frac{1}{4}a < a$이므로 $y = 0$이다. 곧 $x = kv_1 + lv_2$이다. $M$의 모든 원소가 일차독립인 $v_1, v_2$의 정수 계수 일차결합이므로 $v_1, v_2$는 $\mathbb{Z}$-기저이고, 위의 두 부등식에 의해 가우스 축소 기저이다.

**2의 증명.** $a = \lVert b_1 \rVert^2$, $b = \langle b_1, b_2 \rangle$, $c = \lVert b_2 \rVert^2$으로 쓰면 $0 < a \le c$이고 $2|b| \le a$이다. $M$의 원소는 정수 $x$, $y$로 $xb_1 + yb_2$이다. $X = |x|$, $Y = |y|$로 두면
$$
\begin{aligned}
&\lVert xb_1 + yb_2 \rVert^2 \\
&\quad = ax^2 + 2bxy + cy^2 \\
&\quad \ge aX^2 - aXY + cY^2
\end{aligned}
$$
이다. 정수 $X$, $Y$가 둘 다 $0$은 아니면 $X^2 - XY + Y^2 = (X - \frac{1}{2}Y)^2 + \frac{3}{4}Y^2$은 양수인 정수이므로 $1$ 이상이다. $\operatorname{span}(b_1)$에 들지 않는 원소에서는 $Y \ge 1$이므로 $cY^2 \ge c + a(Y^2 - 1)$이고, 위의 값은
$$
c + a(X^2 - XY + Y^2 - 1) \ge c
$$
이상이다. $y = 0$이고 $x \ne 0$이면 노름의 제곱은 $ax^2 \ge a$이다. $a \le c$이므로 $b_1$은 가장 짧은 벡터이다.

$W = \mathbb{R}^2$이라 하자. 연속 최소의 (6)의 (i)에 의해 $\lVert b_1 \rVert = \lambda_1(M)$이다. $b_1, b_2$는 일차독립이고 노름이 $\lVert b_2 \rVert$ 이하이므로 $\lambda_2(M) \le \lVert b_2 \rVert$이다. $0 < t < \lVert b_2 \rVert$이면 노름이 $t$ 이하인 $M$의 원소는 모두 $\operatorname{span}(b_1)$에 들므로 그 가운데 일차독립인 둘이 없다. 따라서 $\lambda_2(M) = \lVert b_2 \rVert$이다.

**3의 증명.** [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 (1)에 의해 $\operatorname{covol}_W(M)^2 = ac - b^2$이다. $b^2 \le \frac{1}{4}a^2 \le \frac{1}{4}ac$이므로 $ac - b^2 \ge \frac{3}{4}ac \ge \frac{3}{4}a^2$이다.

**4의 증명.** $\mathfrak{L}$이 $\mathbb{R}^2$의 격자이면 (1)에 의해 가우스 축소 기저 $b_1, b_2$가 있고, (2)와 (3)에 의해 $\lambda_1(\mathfrak{L})^4 = \lVert b_1 \rVert^4 \le \frac{4}{3}\operatorname{covol}(\mathfrak{L})^2$이다. 따라서 $\gamma(\mathfrak{L}) \le \frac{2}{\sqrt{3}}$이다. $\mathfrak{L}$이 육각 격자이고 가장 짧은 벡터의 노름이 $r$이면 [[lattice-examples|격자의 예]]의 (3)의 (i)에 의해 여부피가 $\frac{\sqrt{3}}{2}r^2$이므로 $\gamma(\mathfrak{L}) = \frac{2}{\sqrt{3}}$이다. 그러므로 $\gamma_2 = \frac{2}{\sqrt{3}}$이다.

이제 $\gamma(\mathfrak{L}) = \frac{2}{\sqrt{3}}$이라 하자. 가우스 축소 기저에서 (3)의 증명의 부등식이 모두 등식이어야 하므로 $ac = a^2$, $b^2 = \frac{1}{4}a^2$이고, 곧 $c = a$, $|b| = \frac{1}{2}a$이다. $b > 0$이면 $b_2$를 $-b_2$로 바꾸어 $b = -\frac{1}{2}a$로 둔다. $Tb_1 = b_2$, $Tb_2 = -b_1 - b_2$인 선형사상 $T : \mathbb{R}^2 \to \mathbb{R}^2$을 잡으면 $\lVert Tb_1 \rVert^2 = a$이고
$$
\begin{aligned}
\lVert Tb_2 \rVert^2 &= a + 2b + a = a, \\
\langle Tb_1, Tb_2 \rangle &= -b - a = -\tfrac{1}{2}a
\end{aligned}
$$
이므로 $T$는 기저에서 내적을 지키고, 따라서 [[orthogonal-map|직교사상]]이다. $T(\mathfrak{L}) \subseteq \mathfrak{L}$이므로 [[translation-lattice-and-point-group|평행이동 벡터의 군과 점군]]의 (4)의 (i)에 의해 $T$의 행렬 $A$는 $\operatorname{O}_{\mathfrak{L}}$의 원소이다. 기저 $b_1, b_2$에 관한 $T$의 행렬은 $\begin{pmatrix} 0 & -1 \\ 1 & -1 \end{pmatrix}$이고 행렬식이 $1$이므로 $\det A = 1$이다. 또 $T^2b_1 = -b_1 - b_2$, $T^2 b_2 = -b_2 + b_1 + b_2 = b_1$이므로 $T^3 b_1 = b_1$, $T^3 b_2 = b_2$이다. 곧 $A^3 = I_2$이고 $A \ne I_2$이다. [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]]의 (1)과 (2)에 의해 $A = \operatorname{Rt}(\theta)$이고 $3\theta = 2\pi k$인 실수 $\theta$와 정수 $k$가 있으며, $k$는 $3$의 배수가 아니다. $k = 3m + 1$이면 $A = \operatorname{Rt}(2\pi/3)$이고, $k = 3m + 2$이면 $2\theta = 2\pi(2m + 1) + 2\pi/3$이므로 $A^2 = \operatorname{Rt}(2\pi/3)$이다. 어느 쪽이든 $\operatorname{Rt}(2\pi/3) \in \operatorname{O}_{\mathfrak{L}}$이므로 정사각 격자와 육각 격자의 (2)에 의해 $\mathfrak{L}$은 육각 격자이다.
:::

## 예시와 반례

:::example[기저를 고쳐 나가기]
$\mathbb{Z}$-기저 $(5, 1)$, $(12, 4)$가 정하는 격자를 봅시다. $(5, 1)$의 노름의 제곱은 $26$이고 내적은 $64$이므로 $(12, 4)$에서 $(5, 1)$의 두 배를 뺍니다. $(2, 2)$가 남고 더 짧습니다. 이름을 바꾸어 $(2, 2)$로 $(5, 1)$을 줄입니다. 내적은 $12$, 노름의 제곱은 $8$이므로 한 배나 두 배를 뺄 수 있고, 한 배를 빼면 $(3, -1)$입니다. 이제 $\lVert (2, 2) \rVert^2 = 8 \le 10 = \lVert (3, -1) \rVert^2$이고 내적은 $4$이므로 $2 \cdot 4 \le 8$입니다. 가우스 축소 기저이고, 두 연속 최소는 $\sqrt{8}$과 $\sqrt{10}$입니다. 여부피의 제곱은 $80 - 16 = 64$이고 처음 기저의 행렬식도 $20 - 12 = 8$입니다.
:::

:::counterexample[내적의 조건만 만족하는 기저]
$b_1 = (2, 0)$, $b_2 = (1, 1)$이면 $2\langle b_1, b_2 \rangle = 4 = \lVert b_1 \rVert^2$이지만 $b_1$은 가장 짧은 벡터가 아닙니다. $b_2$가 더 짧습니다. 길이의 조건 $\lVert b_1 \rVert \le \lVert b_2 \rVert$도 함께 필요합니다.
:::

## 확인 질문

:::check[가우스 축소 기저는 부호와 순서를 빼고 하나뿐인가?]
아닙니다. 육각 격자에서 $\lVert b_1 \rVert = \lVert b_2 \rVert$이고 $\langle b_1, b_2 \rangle = \frac{1}{2}\lVert b_1 \rVert^2$이면 $b_1, b_2$도, $b_1, b_2 - b_1$도 가우스 축소 기저입니다. 다만 (2)에 의해 두 벡터의 노름은 어느 가우스 축소 기저에서나 같습니다.
:::

:::check[$\mathbb{R}^2$의 격자의 두 연속 최소가 $3$과 $4$이면 여부피는 어느 범위에 있는가?]
가우스 축소 기저에서 $a = 9$, $c = 16$, $|b| \le \frac{9}{2}$이므로 여부피의 제곱 $144 - b^2$은 $144 - \frac{81}{4} = \frac{495}{4}$ 이상 $144$ 이하입니다. 여부피는 약 $11.12$ 이상 $12$ 이하입니다.
:::
