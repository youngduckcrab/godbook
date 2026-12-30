---
title: 격자의 그람 행렬과 양의 정부호 이차형식
title_en: Gram Matrices of Lattices and Positive Definite Quadratic Forms
aliases: [격자의 그람 행렬, 정수 동치, 등거리 동치, 격자의 등거리 동치, 격자와 이차형식의 대응, Gram matrix of a lattice, integrally equivalent forms, isometric lattices, congruent lattices]
kind: theorem
field: convex-geometry
msc: ["11H06", "11H55"]
level: undergrad
summary: "격자의 ℤ-기저끼리의 내적을 모은 그람 행렬은 양의 정부호이고 행렬식이 여부피의 제곱이다. 거꾸로 모든 양의 정부호 대칭행렬이 격자의 그람 행렬이다. ℤ-기저를 바꾸는 것은 정수 동치에, 격자를 직교사상으로 옮기는 것은 그람 행렬을 바꾸지 않는 것에 해당하여, 등거리 동치인 격자와 정수 동치인 행렬이 서로 대응한다."
proof: full
requires: [real-function-space, matrix, matrix-product, matrix-vector-product, matrix-of-a-linear-map, transpose, invertible-matrix, inverse-matrix-properties, self-adjoint-map, standard-basis, standard-inner-product, norm-in-inner-product-space, inner-product-space, subspace, basis, linear-map, linear-map-determined-by-basis, isomorphism, composition-of-linear-maps, orthonormal-basis, orthonormal-basis-exists, orthogonal-map, orthogonal-matrix, quadratic-form, positive-definite-matrix, determinant, determinant-of-product, determinant-of-transpose, determinant-and-invertibility, invertible-matrix-over-a-domain, equivalent-quadratic-forms, lattice-in-rn, lattice-in-a-subspace, dual-lattice]
sources:
  - ref: peikert-lattices-in-cryptography
    loc: "2강 Gram--Schmidt Orthogonalization 절의 각주, src/lec02 - SVP, Gram--Schmidt, LLL.tex:195–198"
    checked: original
    note: "그람 행렬 BᵀB 가 기저와 격자를 회전까지만 빼고 정한다는 말이 있다(증명 없음). (4)가 그 말의 정확한 꼴이고 증명은 이 항목이 적었다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 The determinant of general lattices 절, chapter02-basis-reduction.tex:318–332"
    checked: original
    note: "기저를 바꾸면 BᵀB 가 UᵀBᵀBU 꼴로 바뀐다는 (2)의 계산의 근거이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "3.1절 Minkowski reduced forms and successive minima, Lemma 3.3 뒤의 문단, p.34"
    checked: original
    note: "ℝⁿ 위의 양의 정부호 이차형식은 모두 ℝ 위에서 표준내적의 이차형식과 동치이므로 표준내적만 다루어도 된다고 적는다. (3)이 이 사실을 격자로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $k = \dim W \ge 1$인 $\mathbb{R}^n$의 부분공간이며, $M$은 $W$의 [[lattice-in-a-subspace|격자]]이다. $\mathbb{Z}$-기저와 $\operatorname{covol}_W$는 그 항목의 것이고, $W = \mathbb{R}^n$이면 [[lattice-in-rn|ℝⁿ 의 격자]]와 $\operatorname{covol}$이다. 내적은 [[standard-inner-product|표준내적]], $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]]의 것, 대칭행렬과 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]], 이차형식 $q_A(x) = \langle Ax, x \rangle$는 [[quadratic-form|쌍선형 형식과 이차형식]], 직교사상은 [[orthogonal-map|직교사상]], 직교행렬은 [[orthogonal-matrix|직교행렬]], $GL_k(\mathbb{Z})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 것이다.

**격자의 그람 행렬.** $n \times k$ 행렬 $G$의 열 $g_1, \dots, g_k$가 $M$의 $\mathbb{Z}$-기저일 때 $k \times k$ 행렬 $A = G^T G$를 $M$의 (이 $\mathbb{Z}$-기저에 관한) **그람 행렬**이라 한다. 그 $(i, j)$ 성분은 $\langle g_i, g_j \rangle$이고, 이것은 양의 정부호 행렬의 (8)에서 정한 $W$의 기저 $g_1, \dots, g_k$의 그람 행렬이다.

**정수 동치.** $k \times k$ 대칭행렬 $A$와 $A'$이 **정수 동치**(integrally equivalent)인 것은 정확히 $A' = Q^T A Q$인 $Q \in GL_k(\mathbb{Z})$가 있을 때이다.

**등거리 동치.** $W'$이 어떤 자연수 $n'$에 대한 $\mathbb{R}^{n'}$의 부분공간이고 $M'$이 $W'$의 격자라 하자. $M$과 $M'$이 **등거리 동치**(isometric)인 것은 정확히 $T(M) = M'$인 직교사상 $T : W \to W'$이 있을 때이다.

다음이 성립한다.

1. (양의 정부호) $A$가 $M$의 그람 행렬이면 $A$는 양의 정부호인 대칭행렬이고 $\det A = \operatorname{covol}_W(M)^2$이다. $A = G^T G$이면 모든 $x, y \in \mathbb{R}^k$에서 $\langle Gx, Gy \rangle = \langle Ax, y \rangle$이고 $\lVert Gx \rVert^2 = q_A(x)$이다.
2. (정수 동치) 정수 동치는 $k \times k$ 대칭행렬 사이의 동치관계이다. $A$가 $M$의 그람 행렬일 때, $k \times k$ 행렬 $A'$이 $M$의 (어떤 $\mathbb{Z}$-기저에 관한) 그람 행렬인 것은 정확히 $A'$이 $A$와 정수 동치일 때이다. $A$와 $A'$이 정수 동치이면 $\det A = \det A'$이고 $\{q_A(x) : x \in \mathbb{Z}^k\} = \{q_{A'}(x) : x \in \mathbb{Z}^k\}$이다.
3. (모든 양의 정부호 행렬) $A$가 양의 정부호인 $k \times k$ 대칭행렬이면 $A = B^T B$인 가역인 $k \times k$ 행렬 $B$가 있다. 따라서 $A$는 $\mathbb{R}^k$의 격자 $T_B(\mathbb{Z}^k)$의 그람 행렬이다.
4. (등거리 동치) $M'$은 $W'$의 격자이다.
   - (i) $T(M) = M'$인 직교사상 $T : W \to W'$은 동형사상이다. 등거리 동치는 격자 사이의 동치관계이다.
   - (ii) $\dim W' = k$이고 $A$와 $A'$이 각각 $M$과 $M'$의 그람 행렬이라 하자. $M$과 $M'$이 등거리 동치인 것은 정확히 $A$와 $A'$이 정수 동치일 때이다.
   - (iii) $\mathbb{R}^n$의 격자 $\mathfrak{L}$과 $\mathfrak{L}'$이 등거리 동치인 것은 정확히 $\mathfrak{L}' = T_U(\mathfrak{L})$인 $n \times n$ 직교행렬 $U$가 있을 때이다.
   - (iv) $M$은 $\mathbb{R}^k$의 어떤 격자와 등거리 동치이다.
   - (v) $M$과 $M'$이 등거리 동치이면 $\operatorname{covol}_W(M) = \operatorname{covol}_{W'}(M')$이고, 내적을 지키는 $M$에서 $M'$으로의 덧셈군의 동형사상이 있다. 특히 모든 실수 $r$에서, $\lVert x \rVert^2 = r$인 $x \in M$과 $\lVert x' \rVert^2 = r$인 $x' \in M'$은 개수가 같다.
5. (쌍대 격자) $b_1, \dots, b_n$이 $\mathbb{R}^n$의 격자 $\mathfrak{L}$의 $\mathbb{Z}$-기저이고 $A$가 그 그람 행렬이면, 내적에 관한 쌍대 기저에 관한 [[dual-lattice|쌍대 격자]] $\mathfrak{L}^{*}$의 그람 행렬은 $A^{-1}$이다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ with $k = \dim W \ge 1$, and $M$ is a lattice in $W$, with $\mathbb{Z}$-bases and $\operatorname{covol}_W$ as in the entry on lattices in a subspace; for $W = \mathbb{R}^n$ these are lattices in $\mathbb{R}^n$ and $\operatorname{covol}$. The inner product is the standard one. The map $T_A$, symmetric and positive definite matrices, the quadratic form $q_A(x) = \langle Ax, x \rangle$, orthogonal maps, orthogonal matrices and $GL_k(\mathbb{Z})$ are as in the corresponding entries.

**Gram matrix of a lattice.** If the columns $g_1, \dots, g_k$ of the $n \times k$ matrix $G$ form a $\mathbb{Z}$-basis of $M$, the $k \times k$ matrix $A = G^T G$ is the **Gram matrix** of $M$ (with respect to this $\mathbb{Z}$-basis). Its $(i, j)$ entry is $\langle g_i, g_j \rangle$, and it is the Gram matrix of the basis $g_1, \dots, g_k$ of $W$ defined in (8) of the entry on positive definite matrices.

**Integral equivalence.** Symmetric $k \times k$ matrices $A$ and $A'$ are **integrally equivalent** if and only if $A' = Q^T A Q$ for some $Q \in GL_k(\mathbb{Z})$.

**Isometric lattices.** Let $W'$ be a subspace of $\mathbb{R}^{n'}$ for some natural number $n'$ and let $M'$ be a lattice in $W'$. $M$ and $M'$ are **isometric** if and only if there is an orthogonal map $T : W \to W'$ with $T(M) = M'$.

The following hold.

1. (Positive definiteness) If $A$ is a Gram matrix of $M$, then $A$ is a positive definite symmetric matrix and $\det A = \operatorname{covol}_W(M)^2$. If $A = G^T G$, then $\langle Gx, Gy \rangle = \langle Ax, y \rangle$ and $\lVert Gx \rVert^2 = q_A(x)$ for all $x, y \in \mathbb{R}^k$.
2. (Integral equivalence) Integral equivalence is an equivalence relation on symmetric $k \times k$ matrices. If $A$ is a Gram matrix of $M$, then a $k \times k$ matrix $A'$ is a Gram matrix of $M$ (with respect to some $\mathbb{Z}$-basis) if and only if $A'$ is integrally equivalent to $A$. If $A$ and $A'$ are integrally equivalent, then $\det A = \det A'$ and $\{q_A(x) : x \in \mathbb{Z}^k\} = \{q_{A'}(x) : x \in \mathbb{Z}^k\}$.
3. (All positive definite matrices) If $A$ is a positive definite symmetric $k \times k$ matrix, then $A = B^T B$ for some invertible $k \times k$ matrix $B$. Hence $A$ is a Gram matrix of the lattice $T_B(\mathbb{Z}^k)$ in $\mathbb{R}^k$.
4. (Isometric lattices) Let $M'$ be a lattice in $W'$.
   - (i) An orthogonal map $T : W \to W'$ with $T(M) = M'$ is an isomorphism. Being isometric is an equivalence relation between lattices.
   - (ii) Let $\dim W' = k$ and let $A$ and $A'$ be Gram matrices of $M$ and $M'$ respectively. Then $M$ and $M'$ are isometric if and only if $A$ and $A'$ are integrally equivalent.
   - (iii) Lattices $\mathfrak{L}$ and $\mathfrak{L}'$ in $\mathbb{R}^n$ are isometric if and only if $\mathfrak{L}' = T_U(\mathfrak{L})$ for some orthogonal $n \times n$ matrix $U$.
   - (iv) $M$ is isometric to some lattice in $\mathbb{R}^k$.
   - (v) If $M$ and $M'$ are isometric, then $\operatorname{covol}_W(M) = \operatorname{covol}_{W'}(M')$ and there is an isomorphism of additive groups from $M$ to $M'$ that preserves the inner product. In particular, for every real number $r$ there are as many $x \in M$ with $\lVert x \rVert^2 = r$ as $x' \in M'$ with $\lVert x' \rVert^2 = r$.
5. (Dual lattice) If $b_1, \dots, b_n$ is a $\mathbb{Z}$-basis of a lattice $\mathfrak{L}$ in $\mathbb{R}^n$ with Gram matrix $A$, then the Gram matrix of the dual lattice $\mathfrak{L}^{*}$ with respect to the dual basis for the inner product is $A^{-1}$.
:::

## 직관

격자를 종이에 그려 놓고 종이를 돌리거나 뒤집어도 점들 사이의 거리와 각은 그대로입니다. 그람 행렬은 이렇게 돌려도 바뀌지 않는 것만 적은 표입니다. $\mathbb{Z}$-기저의 길이와 서로 이루는 각이 모두 들어 있으므로, 표만 있으면 격자를 돌림과 뒤집음까지만 빼고 다시 그릴 수 있습니다. (3)과 (4)가 그 말입니다.

격자의 원소를 $Gx$($x \in \mathbb{Z}^k$)로 쓰면 그 길이의 제곱은 정수 $x_1, \dots, x_k$를 넣은 이차식 $q_A(x)$의 값입니다. 그래서 "가장 짧은 벡터의 길이는 얼마인가"라는 기하의 물음과 "이차형식이 정수에서 취하는 가장 작은 양의 값은 얼마인가"라는 산술의 물음이 같은 물음이 됩니다. 이차형식 쪽에서 변수를 정수행렬로 바꾸는 것이 격자 쪽에서는 $\mathbb{Z}$-기저를 바꾸는 것입니다.

[[equivalent-quadratic-forms|이차형식의 동치]]는 체 위의 가역행렬로 변수를 바꾸는 것이고, 정수 동치는 정수행렬이면서 역행렬도 정수행렬인 것으로만 바꾸는 더 까다로운 관계입니다. 실수 위에서는 $k \times k$ 양의 정부호 행렬의 이차형식이 (3)에 의해 모두 $q_{I_k}$와 동치이지만, 정수 동치에서는 행렬식부터 같아야 합니다.

## 증명

:::idea
(1)과 (2)는 $\lVert Gx \rVert^2 = \langle G^T Gx, x \rangle$와 $\mathbb{Z}$-기저를 바꾸는 행렬이 $GL_k(\mathbb{Z})$에 든다는 것입니다. (3)은 $A$가 정하는 새 내적에서 정규직교 기저를 잡고 표준기저의 좌표를 적습니다. (4)는 그람 행렬이 같도록 $\mathbb{Z}$-기저를 고르면 기저를 기저로 보내는 선형사상이 노름을 지킨다는 것입니다.
:::

:::hint
(3)에서 $\langle x, y \rangle_A = \langle Ax, y \rangle$로 정한 내적의 정규직교 기저 $u_1, \dots, u_k$를 잡고, $\langle e_j, u_i \rangle_A$를 $(i, j)$ 성분으로 하는 행렬을 만들어 보십시오.
:::

:::hint
두 $\mathbb{Z}$-기저의 그람 행렬이 같으면 $\lVert G'x \rVert$와 $\lVert Gx \rVert$는 어떤 관계입니까?
:::

:::proof
"부분격자 ($n$)"은 [[lattice-in-a-subspace]], "양정 ($n$)"은 [[positive-definite-matrix]], "직교사상 ($n$)"은 [[orthogonal-map]]의 번호이다.

**1의 증명.** 부분격자 (1)의 (i)에 의해 $G$의 열은 $W$의 기저이므로 $\mathbb{R}$ 위에서 일차독립이고, 양정 (9)에 의해 $A = G^T G$는 양의 정부호인 대칭행렬이다. $\det A = \operatorname{covol}_W(M)^2$은 여부피의 정의이다. [[standard-inner-product|표준내적]]의 (4)에 의해 $\langle Gx, Gy \rangle = \langle G^T Gx, y \rangle = \langle Ax, y \rangle$이고, $y = x$로 두면 둘째 등식이다.

**2의 증명.** $I_k \in GL_k(\mathbb{Z})$이므로 $A$는 자신과 정수 동치이다. $A' = Q^T A Q$이면 $A = (Q^{-1})^T A' Q^{-1}$이고, $A'' = R^T A' R$이면 $A'' = (QR)^T A (QR)$이다. [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (1)에 의해 $Q^{-1}$과 $QR$도 $GL_k(\mathbb{Z})$의 원소이므로 정수 동치는 동치관계이다.

$A = G^T G$라 하자. 부분격자 (1)의 (iii)에 의해 $M$의 $\mathbb{Z}$-기저를 열로 하는 행렬은 $GQ$, $Q \in GL_k(\mathbb{Z})$ 전체이고, 그 그람 행렬은 $(GQ)^T GQ = Q^T A Q$이다. 이것이 둘째 문장이다.

$A' = Q^T A Q$라 하자. 같은 항목의 (8)에 의해 $\det Q$는 $1$이거나 $-1$이므로 $\det A' = (\det Q)^2 \det A = \det A$이다([[determinant-of-product|곱의 행렬식]]의 (1), [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)). [[quadratic-form|이차형식]]의 (5)에 의해 $q_{A'}(x) = q_A(Qx)$이고, $Q$와 $Q^{-1}$의 성분이 정수이므로 $x$를 $Qx$로 보내는 함수는 $\mathbb{Z}^k$에서 $\mathbb{Z}^k$로의 전단사이다. 따라서 두 값의 집합은 같다.

**3의 증명.** 양정 (7)에 의해 $\langle x, y \rangle_A = \langle Ax, y \rangle$는 $\mathbb{R}^k$ 위의 내적이다. 이 내적을 준 내적공간을 $V$라 하자. [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (1)에 의해 $V$에는 길이 $k$인 정규직교 기저 $u_1, \dots, u_k$가 있다. $B$를 $(i, j)$ 성분이 $\langle e_j, u_i \rangle_A$인 $k \times k$ 행렬이라 하자. $B^T B$의 $(j, l)$ 성분은 $B$의 $j$번째 열과 $l$번째 열의 표준내적, 곧
$$
\begin{aligned}
&\langle e_j, u_1 \rangle_A \langle e_l, u_1 \rangle_A + \cdots \\
&\quad + \langle e_j, u_k \rangle_A \langle e_l, u_k \rangle_A
\end{aligned}
$$
이고, [[orthonormal-basis|정규직교 기저]]의 (3)에 의해 $\langle e_j, e_l \rangle_A = \langle Ae_j, e_l \rangle$, 곧 $A$의 $(l, j)$ 성분과 같다. $A$는 대칭행렬이므로 $B^T B = A$이다. $(\det B)^2 = \det A > 0$이므로(양정 (6)의 (i)) $B$는 가역이다([[determinant-and-invertibility|행렬식과 가역성]]의 (1)). [[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (iii)에 의해 $T_B(\mathbb{Z}^k)$는 $\mathbb{R}^k$의 격자이고 $B$의 열이 그 $\mathbb{Z}$-기저이므로 $A$는 그 그람 행렬이다.

**4의 증명.** (i) $M'$의 원소로 된 $W'$의 기저가 있고 $M' = T(M)$은 $T$의 상에 포함되므로 $T$는 전사이다. 직교사상 (2)에 의해 단사이므로 $T$는 동형사상이다. 항등사상, $T^{-1}$(직교사상 (6)), 두 직교사상의 합성(직교사상 (8))이 직교사상이므로 등거리 동치는 반사적이고 대칭적이고 추이적이다.

(ii) $T : W \to W'$이 $T(M) = M'$인 직교사상이고 $g_1, \dots, g_k$가 $A$를 준 $M$의 $\mathbb{Z}$-기저라 하자. (i)과 부분격자 (3)의 (ii)에 의해 $Tg_1, \dots, Tg_k$는 $M'$의 $\mathbb{Z}$-기저이고, $\langle Tg_i, Tg_j \rangle = \langle g_i, g_j \rangle$이므로 이 $\mathbb{Z}$-기저에 관한 $M'$의 그람 행렬은 $A$이다. (2)에 의해 $A$와 $A'$은 정수 동치이다.

거꾸로 $A$와 $A'$이 정수 동치이면 (2)에 의해 $M$에는 그람 행렬이 $A'$인 $\mathbb{Z}$-기저 $g_1, \dots, g_k$가 있다. $A'$을 준 $M'$의 $\mathbb{Z}$-기저를 $g'_1, \dots, g'_k$라 하고, 두 열을 열로 하는 행렬을 $G$, $G'$이라 하자. $g_1, \dots, g_k$는 $W$의 기저이므로 [[linear-map-determined-by-basis|기저 위의 값으로 정해지는 선형사상]]의 (2)에 의해 모든 $j$에서 $Tg_j = g'_j$인 선형사상 $T : W \to W'$이 있다. $W$의 모든 원소는 $Gx$($x \in \mathbb{R}^k$)의 꼴이고 $T(Gx) = G'x$이므로 (1)에 의해
$$
\lVert T(Gx) \rVert^2 = q_{A'}(x) = \lVert Gx \rVert^2
$$
이다. 직교사상 (1)에 의해 $T$는 직교사상이고, $T$는 $M$의 $\mathbb{Z}$-기저를 $M'$의 $\mathbb{Z}$-기저로 보내므로 $T(M) = M'$이다.

(iii) $\mathbb{R}^n$에서 $\mathbb{R}^n$으로의 선형사상은 $T_U$의 꼴이고([[matrix-of-a-linear-map|선형사상의 행렬]]), [[orthogonal-matrix|직교행렬]]의 (2)에 의해 $T_U$가 직교사상인 것은 정확히 $U$가 직교행렬일 때이다.

(iv) 부분격자 (3)의 (i)의 직교사상 $T : W \to \mathbb{R}^k$를 잡으면 (ii)에 의해 $T(M)$은 $\mathbb{R}^k$의 격자이다.

(v) 등거리 동치를 주는 $T$는 (i)에 의해 동형사상이므로 부분격자 (3)의 (ii)에 의해 여부피가 같다. $T$를 $M$으로 제한한 것은 $M$에서 $M'$으로의 덧셈군의 동형사상이고 내적을 지킨다. 노름도 지키므로 $\lVert x \rVert^2 = r$인 $x \in M$ 전체를 $\lVert x' \rVert^2 = r$인 $x' \in M'$ 전체로 보내는 전단사이다. 두 집합은 격자의 유계인 부분이므로 유한집합이다.

**5의 증명.** $B$의 열이 $b_1, \dots, b_n$이고 $C = (B^T)^{-1}$이면 쌍대 격자의 (1)에 의해 $C$의 열이 내적에 관한 쌍대 기저이다. [[inverse-matrix-properties|역행렬의 성질]]의 (3), (4)에 의해 $C^T C = B^{-1}(B^T)^{-1} = (B^T B)^{-1} = A^{-1}$이다.
:::

## 예시와 반례

:::example[같은 격자의 두 그람 행렬]
$\mathbb{Z}^2$의 $\mathbb{Z}$-기저 $e_1, e_2$의 그람 행렬은 $I_2$이고, $\mathbb{Z}$-기저 $(1, 1)$, $(1, 2)$의 그람 행렬은 $\begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}$입니다. $Q = \begin{pmatrix} 1 & 1 \\ 1 & 2 \end{pmatrix}$로 $Q^T I_2 Q$이므로 정수 동치이고, 행렬식은 모두 $1$입니다. (2)에 의해 $2x_1^2 + 6x_1x_2 + 5x_2^2$이 정수에서 취하는 값은 두 정수의 제곱의 합과 같은 수들입니다. 실제로 이 식은 $(x_1 + x_2)^2 + (x_1 + 2x_2)^2$입니다.
:::

:::example[$\begin{pmatrix} 2 & 1 \\ 1 & 3 \end{pmatrix}$을 그람 행렬로 하는 격자]
이 행렬은 행렬식이 $5$이고 대각합이 $5$이므로 양의 정부호입니다. $b_1 = (\sqrt{2}, 0)$으로 두고 $\langle b_1, b_2 \rangle = 1$, $\lVert b_2 \rVert^2 = 3$이 되도록 $b_2 = (\frac{1}{\sqrt{2}}, \sqrt{\frac{5}{2}})$로 두면 됩니다. 여부피는 $\sqrt{2} \cdot \sqrt{\frac{5}{2}} = \sqrt{5}$로 행렬식의 제곱근입니다.
:::

:::counterexample[행렬식이 같아도 정수 동치가 아닌 두 행렬]
$A = \begin{pmatrix} 1 & 0 \\ 0 & 4 \end{pmatrix}$와 $A' = \begin{pmatrix} 2 & 0 \\ 0 & 2 \end{pmatrix}$는 모두 행렬식이 $4$입니다. $q_A(1, 0) = 1$인데 $q_{A'}(x) = 2x_1^2 + 2x_2^2$은 정수에서 짝수만 취하므로 (2)에 의해 정수 동치가 아닙니다. 그래서 $(1, 0)$, $(0, 2)$가 정하는 격자와 $(\sqrt{2}, 0)$, $(0, \sqrt{2})$가 정하는 격자는 여부피가 같지만 등거리 동치가 아닙니다. 두 이차형식은 실수 위에서는 [[equivalent-quadratic-forms|동치]]입니다.
:::

## 확인 질문

:::check[그람 행렬이 $I_k$인 $\mathbb{Z}$-기저가 있는 격자는 어떤 격자인가?]
(4)의 (ii)에 의해 $\mathbb{Z}^k$와 등거리 동치인 격자입니다. $W = \mathbb{R}^k$이면 $k \times k$ 직교행렬 $U$로 $T_U(\mathbb{Z}^k)$라 쓸 수 있습니다.
:::

:::check[$\mathfrak{L}$과 $\mathfrak{L}'$이 등거리 동치이면 쌍대 격자도 등거리 동치인가?]
그렇습니다. (4)의 (iii)에 의해 $\mathfrak{L}' = T_U(\mathfrak{L})$인 직교행렬 $U$가 있고, 쌍대 격자의 (4)의 (ii)에 의해 $\mathfrak{L}'^{*} = T_U(\mathfrak{L}^{*})$입니다. 두 쌍대 격자를 옮기는 직교행렬도 같은 $U$입니다.
:::
