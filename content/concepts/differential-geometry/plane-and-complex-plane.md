---
title: ℝ² 와 ℂ, 직각 회전
title_en: The Plane ℝ², the Complex Plane, and the Quarter Turn
aliases: [직각 회전, 평면의 원소를 복소수로 옮기기, ϖ, J, quarter turn, rotation by a right angle, plane as complex numbers]
kind: definition
field: differential-geometry
msc: ["53A04"]
level: undergrad
summary: "ℝ² 의 원소 x 를 복소수 x₁ + x₂i 로 옮기는 전단사 ϖ 와, x 를 (−x₂, x₁) 로 보내는 직각 회전 J 를 정한다. ϖ 는 노름을 절댓값으로, 직각 회전을 i 를 곱하는 것으로 옮기고, 켤레를 붙인 곱의 실수부와 허수부가 내적과 2 × 2 행렬식이다. 단위벡터 u 에 대해 u, Ju 는 정규직교 기저이다."
requires: [function, injective-surjective-bijective, inverse-function, function-composition, interval, real-number-arithmetic, square-root-exists, real-function-space, standard-basis, linear-map, matrix, matrix-vector-product, determinant, dimension, inner-product-space, standard-inner-product, norm-in-inner-product-space, orthonormal-list, orthonormal-basis, orthogonal-map, orthogonal-matrix, orthogonal-matrices-2x2, euclidean-metric-on-rn, rn-identifications-and-concatenation, topological-space, continuous-map, composition-of-continuous-maps, subspace-and-continuity, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-plane-as-metric-space, complex-exponential-function, cosine-and-sine, unit-circle-parametrization, circle-from-interval, derivative, derivative-rules, continuously-differentiable, curves-and-mean-value-inequality, derivative-of-complex-valued-function]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.1절 Complex numbers, 11.1.1소절 The complex plane (p.139); Definition 11.1.1 뒤 문단 (p.140); 11.1.4소절 Exercise 11.1.6 (p.143)"
    checked: original
    note: "출처는 복소수를 ℝ² 의 순서쌍 (x, y) 에 곱셈을 준 것으로 정의하고 x + iy 로 쓰며(p.139), ℂ 가 ℝ² 이므로 ℂ 에 ℝ² 의 유클리드 거리를 주고 |z| 가 ℝ² 의 유클리드 노름과 같다고 적는다(p.140). 이 사이트는 ℂ 를 곱집합 ℝ × ℝ 로, ℝ² 를 함수의 집합으로 두므로 두 집합을 잇는 전단사 ϖ 를 따로 두었고, (3)이 출처의 '|z| 는 유클리드 노름'에 해당한다. Exercise 11.1.6 은 x + iy 에 첫째 행이 x, −y 이고 둘째 행이 y, x 인 행렬을 대응시키면 이 행렬을 (s, t) 에 곱한 것이 (x + iy)(s + it) 와 같음을 보이게 한다. x = 0, y = 1 이면 이 행렬은 (5)의 (i)의 행렬이고, 그 경우가 (5)의 (ii)이다."
  - ref: petrunin-curves-and-surfaces
    loc: "6 Signed curvature, A Definitions, p.54, plane-curves.tex:14–16; B Fundamental theorem of plane curves, Theorem 6.2 의 증명, p.56, plane-curves.tex:119–122"
    checked: original
    note: "출처는 평면 곡선의 단위 접벡터 t(s) 를 반시계 방향으로 π/2 만큼 돌린 벡터를 n(s) 로 쓰고(p.54), t = (cos θ, sin θ) 이면 n = (−sin θ, cos θ) 라 적는다(p.56). 이 항목의 J 가 그 회전이고, (7)의 둘째 식이 출처 p.56 의 식이다. 출처는 이 회전에 이름이나 기호를 붙이지 않고 복소수를 쓰지 않는다."
status: reviewed
added: 2026-12-16
review_note: "2026-12-16 자기 검토와 지휘자의 확인(반바퀴의 부호, 등호 경우)"
updated: 2026-12-16
---

:::statement
$\mathbb{R}^2$와 그 원소는 [[real-function-space|실숫값 함수의 공간]]의 것이고, $x \in \mathbb{R}^2$의 $k$에서의 값을 $x_k = x(k)$로, $1$에서의 값이 $a$이고 $2$에서의 값이 $b$인 $\mathbb{R}^2$의 원소를 $(a, b)$로 쓴다. $e_1$, $e_2$는 [[standard-basis|표준기저]]이다. $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]와 그 거리위상을 준다. 곱집합 $\mathbb{R} \times \mathbb{R}$에서 $\mathbb{R}^2$로 가는 전단사 $\varphi$는 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (3)의 것이다. 복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속과 $a + bi$ 꼴은 [[complex-field]], 켤레 $\overline{z}$는 [[complex-conjugate]], 절댓값 $|z|$는 [[modulus-of-complex-number]]의 것이며, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]와 그 거리위상을 준다. 원 $\mathbb{T}$는 [[unit-circle-parametrization|원 𝕋 의 매개화]]의 것이고 $\mathbb{C}$의 부분공간 위상을 주며, 함수 $e : \mathbb{R} \to \mathbb{T}$는 [[circle-from-interval|닫힌구간의 두 끝을 붙인 원]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다.

**ℝ² 를 ℂ 로 옮기는 사상.** $x \in \mathbb{R}^2$에서의 값이 복소수
$$
\varpi(x) = x_1 + x_2 i
$$
인 함수 $\varpi : \mathbb{R}^2 \to \mathbb{C}$를 **ℝ² 를 ℂ 로 옮기는 사상**이라 한다. [[complex-field]]의 (4)에 의해 $\varpi(x)$는 순서쌍 $(x_1, x_2) \in \mathbb{R} \times \mathbb{R} = \mathbb{C}$이다. 글자 $\varpi$는 이 강의에서 이 사상으로만 쓴다.

**직각 회전.** $x \in \mathbb{R}^2$에서의 값이
$$
Jx = (-x_2,\ x_1)
$$
인 함수 $J : \mathbb{R}^2 \to \mathbb{R}^2$를 $\mathbb{R}^2$의 **직각 회전**(rotation by a right angle)이라 한다. $J(x)$를 $Jx$로도 쓴다. 이 강의에서 아래첨자 없이 사상으로 쓰는 글자 $J$는 이 직각 회전이다. 조르당 블록 $J_p(\lambda)$는 아래첨자가 늘 붙는 다른 기호이다.

다음이 성립한다. 아래에서 $x$, $y$는 $\mathbb{R}^2$의 원소이고, $c$와 $\theta$는 실수, $z$는 복소수이다.

1. (전단사) $\varpi$는 [[injective-surjective-bijective|전단사]]이고, 그 역함수는 $z$에서의 값이 $(\operatorname{Re} z, \operatorname{Im} z) \in \mathbb{R}^2$인 함수이다. $\varpi$는 $\varphi$의 역함수이다. $\operatorname{Re} \varpi(x) = x_1$, $\operatorname{Im} \varpi(x) = x_2$이고, $\varpi(0_{\mathbb{R}^2}) = 0$, $\varpi(e_1) = 1$, $\varpi(e_2) = i$이다.
2. (선형) $\varpi(x + y) = \varpi(x) + \varpi(y)$, $\varpi(x - y) = \varpi(x) - \varpi(y)$이고 $\varpi(cx) = \iota(c)\,\varpi(x)$이다.
3. (노름과 거리)
   - (i) $|\varpi(x)| = \lVert x \rVert$이고 $|\varpi(x) - \varpi(y)| = \lVert x - y \rVert$이다. 따라서 $\varpi$는 $\mathbb{R}^2$에서 $\mathbb{C}$로의 [[rn-identifications-and-concatenation|거리를 보존하는 전단사]]이고 위상동형사상이다. 또 $\varpi(x) \in \mathbb{T}$인 것은 정확히 $\lVert x \rVert = 1$일 때이다.
   - (ii) $Z$가 위상공간이고 $f : Z \to \mathbb{R}^2$가 함수이며 $z_0 \in Z$라 하자. $f$가 $z_0$에서 연속인 것은 정확히 $\varpi \circ f : Z \to \mathbb{C}$가 $z_0$에서 연속일 때이고, $f$가 연속인 것은 정확히 $\varpi \circ f$가 연속일 때이다.
   - (iii) (ii)에서 모든 $z \in Z$에서 $\lVert f(z) \rVert = 1$이면 $\varpi \circ f$의 값은 모두 $\mathbb{T}$에 들고, $\varpi \circ f$를 $Z$에서 $\mathbb{T}$로의 함수로 본 것이 연속인 것은 정확히 $f$가 연속일 때이다.
4. (켤레를 붙인 곱)
   $$
   \begin{aligned}
   &\overline{\varpi(x)}\,\varpi(y) \\
   &\quad = \langle x, y \rangle + (x_1 y_2 - x_2 y_1)\,i
   \end{aligned}
   $$
   이다. 곧 $\langle x, y \rangle = \operatorname{Re}\bigl(\overline{\varpi(x)}\,\varpi(y)\bigr)$이고 $x_1 y_2 - x_2 y_1 = \operatorname{Im}\bigl(\overline{\varpi(x)}\,\varpi(y)\bigr)$이다. 특히 $\overline{\varpi(x)}\,\varpi(x) = \iota(\lVert x \rVert^2)$이다.
5. (직각 회전)
   - (i) $J$는 [[linear-map|선형사상]]이고, 모든 $x$에서 $Jx = Ax$이다. 여기서 $A$는 아래 행렬이고 $Ax$는 [[matrix-vector-product|행렬과 벡터의 곱]]이다.
     $$
     A = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}
     $$
     $A$는 [[orthogonal-matrices-2x2|2 × 2 직교행렬]]의 $a = 0$, $b = 1$인 첫째 꼴이고, [[orthogonal-matrix|직교행렬]]이며 $\det A = 1$이다.
   - (ii) $\varpi(Jx) = i\,\varpi(x)$이다.
   - (iii) $J(Jx) = -x$이다. 따라서 $J$는 전단사이고 그 역함수는 $x$에서의 값이 $-Jx$인 함수이다.
   - (iv) $\langle Jx, Jy \rangle = \langle x, y \rangle$이고 $\lVert Jx \rVert = \lVert x \rVert$이다. 곧 $J$는 [[orthogonal-map|직교사상]]이다. 또 $\langle Jx, x \rangle = 0$이고 $\langle x, Jy \rangle = -\langle Jx, y \rangle$이다.
   - (v) $\langle Jx, y \rangle = x_1 y_2 - x_2 y_1$이고, 이것은 첫째 열이 $x$, 둘째 열이 $y$인 행렬의 [[determinant|행렬식]]이다.
     $$
     \begin{aligned}
     \langle Jx, y \rangle &= \det \begin{pmatrix} x_1 & y_1 \\ x_2 & y_2 \end{pmatrix} \\
     &= \operatorname{Im}\bigl(\overline{\varpi(x)}\,\varpi(y)\bigr)
     \end{aligned}
     $$
6. (단위벡터가 정하는 기저) $u \in \mathbb{R}^2$이고 $\lVert u \rVert = 1$이라 하자.
   - (i) $\lVert Ju \rVert = 1$이고 $\langle u, Ju \rangle = 0$이다. 길이 $2$인 열 $u, Ju$는 $\mathbb{R}^2$의 [[orthonormal-basis|정규직교 기저]]이다.
   - (ii) 모든 $x$에서
     $$
     x = \langle x, u \rangle u + \langle x, Ju \rangle Ju
     $$
     이고 $\lVert x \rVert^2 = \langle x, u \rangle^2 + \langle x, Ju \rangle^2$이다.
   - (iii) 첫째 열이 $u$, 둘째 열이 $Ju$인 행렬의 행렬식은 $\langle Ju, Ju \rangle = 1$이다.
   - (iv) $y$가 $\lVert y \rVert = 1$이고 $\langle u, y \rangle = 0$이면 $y = Ju$이거나 $y = -Ju$이다. 둘 가운데 $y = Ju$인 것은 정확히 $\langle Ju, y \rangle = 1$일 때이고, $y = -Ju$인 것은 정확히 $\langle Ju, y \rangle = -1$일 때이다.
7. (코사인과 사인) $\varpi(\cos\theta, \sin\theta) = \exp(i\theta)$이고 $\lVert (\cos\theta, \sin\theta) \rVert = 1$이며
   $$
   J(\cos\theta, \sin\theta) = (-\sin\theta,\ \cos\theta)
   $$
   이다. 실수 $s$에 대하여 $\varpi\bigl(\cos(2\pi s), \sin(2\pi s)\bigr) = e(s)$이다. 또 $\lVert u \rVert = 1$인 $u \in \mathbb{R}^2$마다 $u = (\cos\theta, \sin\theta)$인 실수 $\theta$가 있고, 실수 $\theta$, $\theta'$이 둘 다 그런 수이면 $\theta - \theta' \in 2\pi\mathbb{Z}$이다.
8. (곡선) $I$가 [[interval|구간]]이고 $\gamma : I \to \mathbb{R}^2$가 [[curves-and-mean-value-inequality|곡선]]이며 $t \in I$라 하자. $\operatorname{Re}(\varpi \circ \gamma) = \gamma_1$이고 $\operatorname{Im}(\varpi \circ \gamma) = \gamma_2$이다.
   - (i) $\varpi \circ \gamma : I \to \mathbb{C}$가 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 뜻으로 $t$에서 미분가능한 것은 정확히 $\gamma$가 $t$에서 미분가능할 때이고, 그때 $(\varpi \circ \gamma)'(t) = \varpi(\gamma'(t))$이다. $\varpi \circ \gamma$가 연속미분가능한 것은 정확히 $\gamma$가 연속미분가능할 때이다.
   - (ii) $\gamma$가 $t$에서 미분가능하면 곡선 $J \circ \gamma$도 $t$에서 미분가능하고 $(J \circ \gamma)'(t) = J(\gamma'(t))$이다. $\gamma$가 연속미분가능하면 $J \circ \gamma$도 연속미분가능하다.
:::

:::english
$\mathbb{R}^2$ and its elements are those of "Space of Real-Valued Functions and ℝⁿ"; for $x \in \mathbb{R}^2$ we write $x_k = x(k)$, and $(a, b)$ is the element of $\mathbb{R}^2$ with value $a$ at $1$ and $b$ at $2$. $e_1$, $e_2$ is the standard basis. $\mathbb{R}^2$ carries the standard inner product $\langle \cdot, \cdot \rangle$, its norm $\lVert \cdot \rVert$, the euclidean metric and its metric topology. The bijection $\varphi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}^2$ is that of (3) of "ℝ¹, ℝ² and Concatenation of Vectors". Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$ and $i$ are as in "Complex Number"; the field operations of $\mathbb{C}$, the map $\iota$, the convention of writing real numbers in complex positions and the form $a + bi$ are as in "The Field of Complex Numbers"; the conjugate $\overline{z}$ and the modulus $|z|$ are as in "Complex Conjugate" and "Modulus of a Complex Number", and $\mathbb{C}$ carries the metric of "The Metric on the Complex Plane" and its topology. The circle $\mathbb{T}$ is that of "Parametrization of the Circle Group", with the subspace topology of $\mathbb{C}$, and $e : \mathbb{R} \to \mathbb{T}$ is that of "Gluing the Ends of a Closed Interval into a Circle". Cosine and sine are those of "Cosine and Sine".

**The map from ℝ² to ℂ.** The function $\varpi : \mathbb{R}^2 \to \mathbb{C}$ whose value at $x$ is the complex number $\varpi(x) = x_1 + x_2 i$ is called the **map taking ℝ² to ℂ**. By (4) of "The Field of Complex Numbers", $\varpi(x)$ is the ordered pair $(x_1, x_2) \in \mathbb{R} \times \mathbb{R} = \mathbb{C}$. In this course the letter $\varpi$ is used only for this map.

**The quarter turn.** The function $J : \mathbb{R}^2 \to \mathbb{R}^2$ with $Jx = (-x_2, x_1)$ is called the **rotation by a right angle** of $\mathbb{R}^2$. We also write $Jx$ for $J(x)$. In this course the letter $J$ without subscripts, used as a map, is always this rotation; the Jordan block $J_p(\lambda)$ is a different symbol that always carries subscripts.

The following hold, where $x$, $y \in \mathbb{R}^2$, $c$ and $\theta$ are real numbers and $z$ is a complex number.

1. (Bijection) $\varpi$ is a bijection whose inverse sends $z$ to $(\operatorname{Re} z, \operatorname{Im} z) \in \mathbb{R}^2$. $\varpi$ is the inverse of $\varphi$. $\operatorname{Re} \varpi(x) = x_1$, $\operatorname{Im} \varpi(x) = x_2$, and $\varpi(0_{\mathbb{R}^2}) = 0$, $\varpi(e_1) = 1$, $\varpi(e_2) = i$.
2. (Linearity) $\varpi(x + y) = \varpi(x) + \varpi(y)$, $\varpi(x - y) = \varpi(x) - \varpi(y)$ and $\varpi(cx) = \iota(c)\,\varpi(x)$.
3. (Norm and distance)
   - (i) $|\varpi(x)| = \lVert x \rVert$ and $|\varpi(x) - \varpi(y)| = \lVert x - y \rVert$. Hence $\varpi$ is a distance-preserving bijection from $\mathbb{R}^2$ to $\mathbb{C}$ and a homeomorphism. Moreover $\varpi(x) \in \mathbb{T}$ exactly when $\lVert x \rVert = 1$.
   - (ii) Let $Z$ be a topological space, $f : Z \to \mathbb{R}^2$ a function and $z_0 \in Z$. Then $f$ is continuous at $z_0$ exactly when $\varpi \circ f : Z \to \mathbb{C}$ is continuous at $z_0$, and $f$ is continuous exactly when $\varpi \circ f$ is.
   - (iii) If in (ii) $\lVert f(z) \rVert = 1$ for all $z \in Z$, then all values of $\varpi \circ f$ lie in $\mathbb{T}$, and $\varpi \circ f$ regarded as a function $Z \to \mathbb{T}$ is continuous exactly when $f$ is continuous.
4. (Product with a conjugate) $\overline{\varpi(x)}\,\varpi(y) = \langle x, y \rangle + (x_1 y_2 - x_2 y_1)\,i$. That is, $\langle x, y \rangle = \operatorname{Re}\bigl(\overline{\varpi(x)}\,\varpi(y)\bigr)$ and $x_1 y_2 - x_2 y_1 = \operatorname{Im}\bigl(\overline{\varpi(x)}\,\varpi(y)\bigr)$. In particular $\overline{\varpi(x)}\,\varpi(x) = \iota(\lVert x \rVert^2)$.
5. (The quarter turn)
   - (i) $J$ is a linear map and $Jx = Ax$ for all $x$, where $A$ is the matrix with rows $(0, -1)$ and $(1, 0)$. $A$ is the first form with $a = 0$, $b = 1$ of "2 × 2 Orthogonal Matrices"; it is an orthogonal matrix and $\det A = 1$.
   - (ii) $\varpi(Jx) = i\,\varpi(x)$.
   - (iii) $J(Jx) = -x$. Hence $J$ is a bijection whose inverse sends $x$ to $-Jx$.
   - (iv) $\langle Jx, Jy \rangle = \langle x, y \rangle$ and $\lVert Jx \rVert = \lVert x \rVert$; that is, $J$ is an orthogonal map. Moreover $\langle Jx, x \rangle = 0$ and $\langle x, Jy \rangle = -\langle Jx, y \rangle$.
   - (v) $\langle Jx, y \rangle = x_1 y_2 - x_2 y_1$, which is the determinant of the matrix whose first column is $x$ and second column is $y$, and also equals $\operatorname{Im}\bigl(\overline{\varpi(x)}\,\varpi(y)\bigr)$.
6. (The basis given by a unit vector) Let $u \in \mathbb{R}^2$ with $\lVert u \rVert = 1$.
   - (i) $\lVert Ju \rVert = 1$ and $\langle u, Ju \rangle = 0$. The list $u, Ju$ of length $2$ is an orthonormal basis of $\mathbb{R}^2$.
   - (ii) For all $x$, $x = \langle x, u \rangle u + \langle x, Ju \rangle Ju$ and $\lVert x \rVert^2 = \langle x, u \rangle^2 + \langle x, Ju \rangle^2$.
   - (iii) The determinant of the matrix with first column $u$ and second column $Ju$ is $\langle Ju, Ju \rangle = 1$.
   - (iv) If $\lVert y \rVert = 1$ and $\langle u, y \rangle = 0$, then $y = Ju$ or $y = -Ju$; the first holds exactly when $\langle Ju, y \rangle = 1$, the second exactly when $\langle Ju, y \rangle = -1$.
7. (Cosine and sine) $\varpi(\cos\theta, \sin\theta) = \exp(i\theta)$, $\lVert (\cos\theta, \sin\theta) \rVert = 1$, and $J(\cos\theta, \sin\theta) = (-\sin\theta, \cos\theta)$. For real $s$, $\varpi\bigl(\cos(2\pi s), \sin(2\pi s)\bigr) = e(s)$. Every $u \in \mathbb{R}^2$ with $\lVert u \rVert = 1$ is $(\cos\theta, \sin\theta)$ for some real $\theta$, and if $\theta$, $\theta'$ both work then $\theta - \theta' \in 2\pi\mathbb{Z}$.
8. (Curves) Let $I$ be an interval, $\gamma : I \to \mathbb{R}^2$ a curve and $t \in I$. Then $\operatorname{Re}(\varpi \circ \gamma) = \gamma_1$ and $\operatorname{Im}(\varpi \circ \gamma) = \gamma_2$.
   - (i) $\varpi \circ \gamma : I \to \mathbb{C}$ is differentiable at $t$ in the sense of "Derivative of a Complex-Valued Function of a Real Variable" exactly when $\gamma$ is differentiable at $t$, and then $(\varpi \circ \gamma)'(t) = \varpi(\gamma'(t))$. $\varpi \circ \gamma$ is continuously differentiable exactly when $\gamma$ is.
   - (ii) If $\gamma$ is differentiable at $t$, so is the curve $J \circ \gamma$, with $(J \circ \gamma)'(t) = J(\gamma'(t))$. If $\gamma$ is continuously differentiable, so is $J \circ \gamma$.
:::

## 직관

$\mathbb{R}^2$의 원소와 복소수는 둘 다 실수 두 개로 정해지지만, 이 사이트에서는 $\mathbb{R}^2$가 $\{1, 2\}$ 위의 함수의 집합이고 $\mathbb{C}$가 순서쌍의 집합이어서 서로 다른 집합이다. $\varpi$는 두 실수를 그대로 옮겨 적는 사상일 뿐이므로 덧셈, 실수배, 노름, 거리가 모두 그대로 옮겨진다((1)–(3)).

옮긴 뒤에는 $\mathbb{C}$의 곱셈을 쓸 수 있다. $i$를 곱하면 $e_1$이 $e_2$로, $e_2$가 $-e_1$로 가므로, $i$를 곱하는 것은 평면을 $e_1$에서 $e_2$ 쪽으로 직각만큼 돌리는 것이고 $\mathbb{R}^2$ 쪽에서는 $J$이다((5)의 (ii)). $J$를 두 번 하면 반대 방향 $-x$가 된다.

켤레를 붙인 곱 $\overline{\varpi(x)}\,\varpi(y)$에는 두 가지 정보가 함께 들어 있다. 실수부는 내적으로 두 벡터가 같은 쪽을 향하는 정도를, 허수부는 행렬식으로 $y$가 $x$의 왼쪽($Jx$ 쪽)에 있는지 오른쪽에 있는지와 두 벡터가 만드는 평행사변형의 넓이를 잰다. 그래서 단위벡터 $u$가 하나 정해지면 $u$와 $Ju$가 직교하는 두 축이 되고 모든 벡터를 그 두 축의 성분으로 나눌 수 있다((6)). 이 강의는 평면 곡선의 단위 접벡터 $u$에 이 틀을 쓴다.

## 증명

:::idea
모두 성분의 계산이다. $\varpi$가 노름을 절댓값으로 옮기는 것은 두 쪽의 제곱이 모두 $x_1^2 + x_2^2$이기 때문이고, 연속에 관한 (3)의 (ii)는 거리를 보존하는 전단사의 일반 성질이다. (6)은 $u, Ju$가 길이 $2$인 정규직교 열이라는 것과 $\dim \mathbb{R}^2 = 2$에서 나온다.
:::

:::hint
(4)는 $(x_1 - x_2 i)(y_1 + y_2 i)$를 전개하면 된다.
:::

:::proof
**(1).** $z$에서의 값이 $(\operatorname{Re} z, \operatorname{Im} z) \in \mathbb{R}^2$인 함수를 $\rho : \mathbb{C} \to \mathbb{R}^2$라 하자(이 증명 안에서만 쓰는 이름이다). $x \in \mathbb{R}^2$이면 [[complex-field]]의 (4)에 의해 $\operatorname{Re} \varpi(x) = x_1$, $\operatorname{Im} \varpi(x) = x_2$이므로 $\rho(\varpi(x))$는 $1$에서 $x_1$, $2$에서 $x_2$를 갖는 원소, 곧 $x$이다. $z \in \mathbb{C}$이면 $\varpi(\rho(z)) = \operatorname{Re} z + (\operatorname{Im} z) i = z$이다(같은 항목의 (4)). 따라서 $\varpi$와 $\rho$는 서로의 [[inverse-function|역함수]]이고 $\varpi$는 전단사이다. $(a, b) \in \mathbb{R} \times \mathbb{R}$이면 $\varphi(a, b)$는 $\mathbb{R}^2$의 원소 $(a, b)$이므로 $\varpi(\varphi(a, b)) = a + bi$이고, 이것은 [[complex-field]]의 (4)에 의해 순서쌍 $(a, b)$이다. 곧 $\varpi \circ \varphi$는 $\mathbb{R} \times \mathbb{R}$ 위의 항등함수이고, $\varphi$가 전단사이므로 $\varpi = \varphi^{-1}$이다. 끝으로 $0_{\mathbb{R}^2} = (0, 0)$, $e_1 = (1, 0)$, $e_2 = (0, 1)$이므로 $\varpi$의 값은 $0 + 0i = 0$, $1 + 0i = 1$, $0 + 1i = i$이다.

**(2).** [[complex-number]]의 (2)와 [[complex-field]]의 (2)의 (ii)에 의해 $\varpi(x) + \varpi(y)$의 실수부와 허수부는 $x_1 + y_1$, $x_2 + y_2$이고 $\iota(c)\varpi(x)$의 실수부와 허수부는 $cx_1$, $cx_2$이다. 이것은 각각 $\varpi(x + y)$와 $\varpi(cx)$의 실수부와 허수부이므로 [[complex-number]]의 (1)에 의해 두 등식이 성립한다. 뺄셈은 $x - y = x + (-1)y$와 [[complex-field]]의 (2)의 (i)에서 나온다.

**(3).** (i) [[modulus-of-complex-number]]의 (1)과 (1)에 의해 $|\varpi(x)|^2 = x_1^2 + x_2^2$이고, [[standard-inner-product|표준내적]]의 (1)에 의해 $\langle x, x \rangle = x_1^2 + x_2^2$이다. $0 \le |\varpi(x)|$이므로 [[norm-in-inner-product-space|노름]]의 (2)에 의해 $\lVert x \rVert = |\varpi(x)|$이다. (2)에 의해 $|\varpi(x) - \varpi(y)| = |\varpi(x - y)| = \lVert x - y \rVert$이고, 이것은 왼쪽이 [[complex-plane-as-metric-space|복소평면의 거리]] $d(\varpi(x), \varpi(y))$이고 오른쪽이 [[euclidean-metric-on-rn|유클리드 거리]]라는 뜻이다. (1)과 함께 $\varpi$는 거리를 보존하는 전단사이고, [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (1)의 (iii)에 의해 위상동형사상이다. $\mathbb{T}$는 절댓값이 $1$인 복소수 전체이므로 $\varpi(x) \in \mathbb{T}$인 것은 정확히 $\lVert x \rVert = |\varpi(x)| = 1$일 때이다.

(ii) 한 점에서의 주장은 [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (1)의 (vi)의 둘째 문장을 $h = \varpi$, $k = f$에 쓴 것이다. $\varpi$와 그 역함수는 (i)에 의해 연속이므로, [[composition-of-continuous-maps|연속함수의 합성]]의 (1)에 의해 $f$가 연속이면 $\varpi \circ f$가 연속이고, $\varpi \circ f$가 연속이면 $f = \varpi^{-1} \circ (\varpi \circ f)$가 연속이다.

(iii) (i)에 의해 $\varpi \circ f$의 값은 모두 $\mathbb{T}$에 든다. [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해, $\varpi \circ f$를 $Z$에서 $\mathbb{T}$로의 함수로 본 것이 연속인 것은 정확히 $\varpi \circ f : Z \to \mathbb{C}$가 연속일 때이고, (ii)에 의해 이것은 정확히 $f$가 연속일 때이다.

**(4).** [[complex-conjugate]]의 정의에 의해 $\overline{\varpi(x)} = x_1 - x_2 i$이다. [[complex-number]]의 (2)에 의해
$$
\begin{aligned}
&\operatorname{Re}\bigl(\overline{\varpi(x)}\,\varpi(y)\bigr) \\
&\quad = x_1 y_1 - (-x_2) y_2 = x_1 y_1 + x_2 y_2, \\
&\operatorname{Im}\bigl(\overline{\varpi(x)}\,\varpi(y)\bigr) \\
&\quad = x_1 y_2 + (-x_2) y_1 = x_1 y_2 - x_2 y_1
\end{aligned}
$$
이고, [[standard-inner-product|표준내적]]의 정의에 의해 첫째 값은 $\langle x, y \rangle$이다. [[complex-field]]의 (4)에 의해 등식이 성립한다. $y = x$이면 허수부는 $x_1 x_2 - x_2 x_1 = 0$이고 실수부는 $\langle x, x \rangle = \lVert x \rVert^2$이다.

**(5).** (i) $A$와 $x$의 곱은 [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $(0 \cdot x_1 + (-1) x_2,\ 1 \cdot x_1 + 0 \cdot x_2) = (-x_2, x_1) = Jx$이다. 같은 항목의 (2)에 의해 $x$에서의 값이 $Ax$인 함수는 선형사상이다. $A$는 [[orthogonal-matrices-2x2|2 × 2 직교행렬]]의 첫째 꼴에서 $a = 0$, $b = 1$로 둔 것이고 $0^2 + 1^2 = 1$이므로, 같은 항목의 (1)과 (2)에 의해 $A$는 직교행렬이고 $\det A = 1$이다.

(ii) [[complex-number]]의 (4)에 의해 $\varpi(x) i = (-x_2, x_1)$이고, 이것은 $\varpi(-x_2, x_1) = \varpi(Jx)$이다. [[complex-field]]의 (1)에 의해 곱셈은 교환법칙을 만족하므로 $i\varpi(x) = \varpi(Jx)$이다.

(iii) $J(Jx) = J(-x_2, x_1) = (-x_1, -x_2) = -x$이다. $x$에서의 값이 $-Jx$인 함수를 $J'$이라 하면 (i)의 선형성에 의해 $J(J'x) = -J(Jx) = x$이고 $J'(Jx) = -J(Jx) = x$이므로 $J'$은 $J$의 역함수이다.

(iv) [[standard-inner-product|표준내적]]의 정의에 의해
$$
\begin{aligned}
\langle Jx, Jy \rangle &= (-x_2)(-y_2) + x_1 y_1 \\
&= \langle x, y \rangle, \\
\langle Jx, x \rangle &= -x_2 x_1 + x_1 x_2 = 0, \\
\langle x, Jy \rangle &= -x_1 y_2 + x_2 y_1
\end{aligned}
$$
이다. 첫째 식에서 $y = x$로 두면 $\lVert Jx \rVert^2 = \lVert x \rVert^2$이므로 [[norm-in-inner-product-space|노름]]의 (2)에 의해 $\lVert Jx \rVert = \lVert x \rVert$이다. 첫째 식과 (i)에 의해 $J$는 직교사상이다. 셋째 식은 아래 (v)의 값의 $-1$배이다.

(v) $\langle Jx, y \rangle = (-x_2) y_1 + x_1 y_2 = x_1 y_2 - x_2 y_1$이다. [[determinant|행렬식]]의 (4)에 의해 $2 \times 2$ 행렬의 행렬식은 $a_{1,1}a_{2,2} - a_{2,1}a_{1,2}$이고, 첫째 열이 $x$, 둘째 열이 $y$인 행렬에서는 $a_{1,1} = x_1$, $a_{2,1} = x_2$, $a_{1,2} = y_1$, $a_{2,2} = y_2$이므로 그 값은 $x_1 y_2 - x_2 y_1$이다. 마지막 등식은 (4)이다.

**(6).** (i) (5)의 (iv)에 의해 $\lVert Ju \rVert = \lVert u \rVert = 1$이고 $\langle u, Ju \rangle = \langle Ju, u \rangle = 0$이다. 따라서 $u, Ju$는 [[orthonormal-list|직교하는 열과 정규직교 열]]의 뜻으로 길이 $2$인 정규직교 열이다. [[dimension|차원]]의 (4)에 의해 $\dim \mathbb{R}^2 = 2$이므로 [[orthonormal-basis|정규직교 기저]]의 (1)에 의해 이 열은 $\mathbb{R}^2$의 정규직교 기저이다.

(ii) 첫째 식은 [[orthonormal-basis|정규직교 기저]]의 (2)이고, 둘째 식은 같은 항목의 (3)을 $v = w = x$에 쓴 것이다.

(iii) (5)의 (v)를 $x = u$, $y = Ju$에 쓰면 행렬식은 $\langle Ju, Ju \rangle = \lVert Ju \rVert^2 = 1$이다.

(iv) (ii)를 $x = y$에 쓰면 $\langle y, u \rangle = 0$이므로 $y = \langle y, Ju \rangle Ju$이고 $1 = \lVert y \rVert^2 = \langle y, Ju \rangle^2$이다. 실수의 제곱이 $1$이면 그 수는 $1$ 또는 $-1$이므로 $y = Ju$이거나 $y = -Ju$이다. $y = Ju$이면 $\langle Ju, y \rangle = 1$이고 $y = -Ju$이면 $\langle Ju, y \rangle = -1$이다. $1 \ne -1$이므로 두 경우는 함께 일어나지 않고, 따라서 각 경우는 정확히 그 값일 때이다.

**(7).** [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\varpi(\cos\theta, \sin\theta) = \cos\theta + (\sin\theta) i = \exp(i\theta)$이다. [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (2)에 의해 이 값은 $\mathbb{T}$에 들므로 (3)의 (i)에 의해 $\lVert (\cos\theta, \sin\theta) \rVert = 1$이다. $J$의 정의에 의해 $J(\cos\theta, \sin\theta) = (-\sin\theta, \cos\theta)$이다. $\theta = 2\pi s$로 두면 $\varpi(\cos(2\pi s), \sin(2\pi s)) = \exp(i \cdot 2\pi s) = \exp(2\pi i s) = e(s)$이다([[complex-field]]의 (1)의 곱셈의 교환법칙과 결합법칙).

$\lVert u \rVert = 1$이면 (3)의 (i)에 의해 $\varpi(u) \in \mathbb{T}$이고, [[unit-circle-parametrization|원 𝕋 의 매개화]]의 (4)에 의해 $\exp(i\theta) = \varpi(u)$인 실수 $\theta$가 있다. 그러면 $\varpi(\cos\theta, \sin\theta) = \varpi(u)$이고 $\varpi$가 단사이므로 $u = (\cos\theta, \sin\theta)$이다. $\theta$, $\theta'$이 둘 다 그런 수이면 $\exp(i\theta) = \varpi(u) = \exp(i\theta')$이므로 같은 항목의 (5)에 의해 $\theta - \theta' \in 2\pi\mathbb{Z}$이다.

**(8).** (1)에 의해 모든 $s \in I$에서 $\operatorname{Re} \varpi(\gamma(s)) = \gamma_1(s)$, $\operatorname{Im} \varpi(\gamma(s)) = \gamma_2(s)$이다.

(i) [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 정의에 의해 $\varpi \circ \gamma$가 $t$에서 미분가능한 것은 정확히 $\gamma_1$과 $\gamma_2$가 $t$에서 미분가능할 때이고, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 정의에 의해 이것은 정확히 $\gamma$가 $t$에서 미분가능할 때이다. 그때 두 정의에 의해 $(\varpi \circ \gamma)'(t) = \gamma_1'(t) + \gamma_2'(t) i$이고 $\gamma'(t) = (\gamma_1'(t), \gamma_2'(t))$이므로 $(\varpi \circ \gamma)'(t) = \varpi(\gamma'(t))$이다. 연속미분가능도 두 정의가 모두 "두 성분 함수가 연속미분가능하다"는 것이므로 같다.

(ii) $J \circ \gamma$의 두 성분 함수는 $-\gamma_2$와 $\gamma_1$이다. $\gamma_1$, $\gamma_2$가 $t$에서 미분가능하면 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (1)에 의해 $-\gamma_2 = (-1)\gamma_2$도 $t$에서 미분가능하고 그 미분계수는 $-\gamma_2'(t)$이다. 따라서 $(J \circ \gamma)'(t) = (-\gamma_2'(t), \gamma_1'(t)) = J(\gamma'(t))$이다. $\gamma_1$, $\gamma_2$가 연속미분가능하면 [[continuously-differentiable|연속미분가능한 함수]]의 (3)에 의해 $-\gamma_2$도 연속미분가능하므로 $J \circ \gamma$는 연속미분가능하다.
:::

## 예시와 반례

:::example[벡터 (3, 4) 와 (1, 2)]
$x = (3, 4)$, $y = (1, 2)$이면 $\varpi(x) = 3 + 4i$, $\varpi(y) = 1 + 2i$이고 $|\varpi(x)| = \sqrt{9 + 16} = 5 = \lVert x \rVert$이다. $Jx = (-4, 3)$이고 $\varpi(Jx) = -4 + 3i = i(3 + 4i)$이다. 켤레를 붙인 곱은
$$
\begin{aligned}
(3 - 4i)(1 + 2i) &= 3 + 6i - 4i + 8 \\
&= 11 + 2i
\end{aligned}
$$
이고, 실제로 $\langle x, y \rangle = 3 + 8 = 11$, $\langle Jx, y \rangle = -4 + 6 = 2 = 3 \cdot 2 - 4 \cdot 1$이다. $\langle Jx, y \rangle > 0$이므로 $y$는 $x$에서 $Jx$ 쪽에 있다.
:::

:::example[단위벡터 (3/5, 4/5) 가 정하는 기저]
$u = (3/5, 4/5)$이면 $\lVert u \rVert = 1$이고 $Ju = (-4/5, 3/5)$이다. $x = (1, 2)$에 대하여 $\langle x, u \rangle = 11/5$, $\langle x, Ju \rangle = 2/5$이고
$$
\begin{aligned}
&\tfrac{11}{5}\,u + \tfrac{2}{5}\,Ju \\
&\quad = \bigl(\tfrac{33 - 8}{25},\ \tfrac{44 + 6}{25}\bigr) = (1, 2)
\end{aligned}
$$
이다. 또 $(11/5)^2 + (2/5)^2 = 125/25 = 5 = \lVert x \rVert^2$이다. 이것이 (6)의 (ii)이다.
:::

:::counterexample[반대쪽으로 돌린 벡터]
$x$에서의 값이 $(x_2, -x_1)$인 사상, 곧 $-J$도 직교사상이고 $\langle -Jx, x \rangle = 0$이다. 그러나 $\varpi(-Jx) = -i\varpi(x)$이고, $\lVert u \rVert = 1$이면 첫째 열이 $u$, 둘째 열이 $-Ju$인 행렬의 행렬식은 $-1$이다. 그래서 (6)의 (iv)에서 $u$에 수직인 단위벡터는 $Ju$와 $-Ju$ 둘이고, 행렬식 $\langle Ju, y \rangle$의 부호가 둘을 가른다.
:::

:::counterexample[영벡터에서의 직각 회전]
$J0_{\mathbb{R}^2} = 0_{\mathbb{R}^2}$이다. $u = 0_{\mathbb{R}^2}$이면 $u, Ju$는 둘 다 영벡터이므로 기저가 아니다. (6)이 $\lVert u \rVert = 1$을 가정하는 까닭이다. 영벡터가 아닌 $x$라면 $x / \lVert x \rVert$에 (6)을 쓸 수 있다.
:::

## 역사와 맥락

Lebl 의 *Basic Analysis II* 는 복소수를 $\mathbb{R}^2$의 순서쌍에 곱셈을 준 것으로 정의하고, $\mathbb{C}$가 평면이므로 그 거리를 $\mathbb{R}^2$의 유클리드 거리로 둔다. 이 사이트는 $\mathbb{C}$를 곱집합 $\mathbb{R} \times \mathbb{R}$로, $\mathbb{R}^2$를 $\{1, 2\}$ 위의 실숫값 함수의 집합으로 정의했으므로, 둘을 같다고 하지 않고 $\varpi$로 옮긴다. Petrunin 과 Zamora Barrera 의 *What is differential geometry: curves and surfaces* 는 평면 곡선의 단위 접벡터를 반시계 방향으로 직각만큼 돌린 벡터로 평면 곡선의 틀을 만든다. 이 강의의 $J$가 그 회전이다.

## 확인 질문

:::check[$J$를 네 번 하면 무엇이 되는가?]
(5)의 (iii)을 두 번 쓰면 $J(J(J(Jx))) = J(J(-x)) = -J(Jx) = x$이다. $\varpi$로 옮기면 $i^4 = 1$을 곱하는 것이다.
:::

:::check[$\langle Jx, y \rangle$와 $\langle Jy, x \rangle$는 어떤 관계인가?]
(5)의 (v)에 의해 $\langle Jy, x \rangle = y_1 x_2 - y_2 x_1 = -\langle Jx, y \rangle$이다. 두 열을 바꾸면 행렬식의 부호가 바뀐다.
:::
