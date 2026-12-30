---
title: 부분공간의 격자
title_en: Lattices in a Subspace
aliases: [부분공간 안의 격자, 낮은 차원의 격자, 부분공간의 격자의 여부피, 격자의 단면, lattice in a subspace, lattice of lower rank, relative covolume, sublattice index]
kind: definition
field: convex-geometry
msc: ["11H06"]
level: undergrad
summary: "ℝⁿ 의 부분공간 W 에 놓인 이산 부분군이 W 의 기저를 담으면 W 의 격자라 한다. ℤ-기저를 열로 하는 행렬 G 로 여부피를 √det(GᵀG) 로 정하고, 이 값이 기저를 고르는 방법에 따르지 않으며 직교사상으로 옮겨도 같다는 것, 격자를 그 원소로 생성되는 부분공간으로 자르면 다시 격자라는 것을 증명한다."
proof: full
requires: [real-function-space, matrix, matrix-product, matrix-vector-product, transpose, standard-inner-product, standard-basis, norm-in-inner-product-space, subspace, linear-combination-and-span, linear-independence, basis, dimension, dimension-of-subspace, independent-and-spanning-bounds, extension-to-a-basis, isomorphism, orthonormal-basis, orthonormal-basis-exists, orthogonal-map, positive-definite-matrix, square-root-exists, determinant, determinant-of-product, determinant-of-transpose, subgroup, lagrange-theorem, generated-submodule, independence-and-basis-of-modules, invertible-matrix-over-a-domain, subset-of-finite-set, compact-metric-closed-and-bounded, lattice-in-rn, discrete-subgroup-has-basis]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "1장의 격자의 정의와 Lemma(기저의 교환), chapter01-basics.tex:96–99, 215–240, 연습문제 1, chapter01-basics.tex:579–589. 2장 The determinant of general lattices 절, chapter02-basis-reduction.tex:282–347. 2장 연습문제 3(a), chapter02-basis-reduction.tex:693–697"
    checked: original
    note: "출처는 ℝᵈ 의 이산 부분군을 모두 격자라 하고 그것이 생성하는 부분공간의 차원을 계수라 한다. 이 항목은 ℝⁿ 의 기저를 담는 것만 격자라 하는 이 사이트의 정의를 지키고, 부분공간을 밝혀 W 의 격자라 한다. 여부피의 식 √det(GᵀG) 와 그것이 기저에 따르지 않는다는 계산은 출처의 것이다. 직교변환이 여부피를 바꾸지 않는다는 것도 같은 절의 끝(343–347)에 있고 (3)의 (ii)에 해당한다. 부분격자의 지표가 행렬식의 비와 같다는 (4)는 1장 연습문제 1 이고, 그 (b)가 꽉 차지 않은 차원의 격자까지 넓히는 문제이다. (5)는 연습문제 3(a)이고 출처에 풀이는 없다."
  - ref: peikert-lattices-in-cryptography
    loc: "1강 Mathematical Background 절, 계수의 정의와 그 뒤의 문단, src/lec01 - Introduction.tex:115–123"
    checked: original
    note: "계수가 k 인 격자를 그것이 생성하는 부분공간으로 제한하고, 내적을 지키는 선형사상으로 그 부분공간을 ℝᵏ 로 옮길 수 있다고 적는다. (3)의 (i)과 (ii)를 쓰는 방법이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "1.6절 Lattices and their duals, Remark 1.62 와 Lemma 1.63, p.21"
    checked: original
    note: "한 격자가 다른 격자에 들어 있을 때 지표의 제곱으로 두 그람 행렬식을 잇고, 행렬식이 같으면 두 격자가 같다고 적는다. (4)와 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $\mathbb{R}^n$의 [[subspace|부분공간]]이며 $k = \dim W$이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. 차원은 [[dimension-of-subspace|부분공간의 차원]], 기저는 [[basis|기저]], 행렬식은 [[determinant|행렬식]], $G^T$는 [[transpose|전치행렬]], 지표는 [[lagrange-theorem|라그랑주 정리]], $GL_k(\mathbb{Z})$는 [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 것이다. $\mathbb{R}^n$의 격자와 그 여부피 $\operatorname{covol}$, $\mathbb{Z}$-기저는 [[lattice-in-rn|ℝⁿ 의 격자]]의 것이고, 이산은 [[discrete-subgroup-has-basis|이산 부분군]]의 것이다. $\operatorname{span}_{\mathbb{Z}}$는 [[generated-submodule|생성한 부분가군]]의 것이고, 직교사상은 [[orthogonal-map|직교사상]]의 것이다. 부분공간은 그 내적을 제한한 내적공간으로 본다.

**부분공간의 격자.** 덧셈군 $\mathbb{R}^n$의 부분군 $M$이 **$W$의 격자**(lattice in $W$)인 것은 정확히 $M \subseteq W$이고 $M$이 이산이며 $M$의 원소로 된 $W$의 기저가 있을 때이다.

**여부피.** $M$이 $W$의 격자라 하자. $k \ge 1$이면 $M$의 $\mathbb{Z}$-기저 $g_1, \dots, g_k$를 차례로 열로 하는 $n \times k$ 행렬 $G$로
$$
\operatorname{covol}_W(M) = \sqrt{\det(G^T G)}
$$
로 두고, $k = 0$이면 $\operatorname{covol}_W(M) = 1$로 둔다. 이것을 $W$에서의 $M$의 **여부피**라 한다. 아래 (1)에 의해 $\mathbb{Z}$-기저는 있고 길이가 $k$이며, 이 값은 $\mathbb{Z}$-기저를 고르는 방법에 따르지 않는다.

**원소로 생성되는 부분공간.** $M$이 $W$의 격자이고 $U$가 $W$에 포함되는 부분공간일 때, $U$가 **$M$의 원소로 생성된다**는 것은 정확히 $M$의 원소로 된 $U$의 기저가 있을 때이다. 빈 열이 $\{0\}$의 기저이므로 $\{0\}$은 언제나 $M$의 원소로 생성된다.

다음이 성립한다. (3)–(5)에서 $M$은 $W$의 격자이다.

1. ($\mathbb{Z}$-기저)
   - (i) $M$이 $W$의 격자이면 $M$에는 $\mathbb{Z}$-기저가 있다. $M$의 모든 $\mathbb{Z}$-기저는 길이가 $k$이고 $W$의 기저이다.
   - (ii) $g_1, \dots, g_k$가 $W$의 기저이면 $\operatorname{span}_{\mathbb{Z}}(g_1, \dots, g_k)$는 $W$의 격자이고 $g_1, \dots, g_k$는 그 $\mathbb{Z}$-기저이다.
   - (iii) $k \ge 1$이고 $n \times k$ 행렬 $G$의 열이 $W$의 격자 $M$의 $\mathbb{Z}$-기저라 하자. $n \times k$ 행렬 $G'$의 열이 $M$의 $\mathbb{Z}$-기저인 것은 정확히 $G' = GQ$인 $Q \in GL_k(\mathbb{Z})$가 있을 때이다. 그때 $\det(G'^T G') = \det(G^T G) > 0$이다.
2. ($W = \mathbb{R}^n$일 때) 부분군 $M$이 $W = \mathbb{R}^n$의 격자인 것은 정확히 $M$이 $\mathbb{R}^n$의 격자일 때이고, 그때 $\operatorname{covol}_{\mathbb{R}^n}(M) = \operatorname{covol}(M)$이다.
3. (옮기기)
   - (i) $k \ge 1$이면 $W$에서 $\mathbb{R}^k$로의 직교사상이 있고, 그런 사상은 모두 동형사상이다.
   - (ii) $W'$이 어떤 자연수 $n'$에 대한 $\mathbb{R}^{n'}$의 부분공간이고 $T : W \to W'$이 직교사상이며 동형사상이라 하자. $T(M)$은 $W'$의 격자이고 $\operatorname{covol}_{W'}(T(M)) = \operatorname{covol}_W(M)$이다. $g_1, \dots, g_k$가 $M$의 $\mathbb{Z}$-기저이면 $Tg_1, \dots, Tg_k$는 $T(M)$의 $\mathbb{Z}$-기저이다.
   - (iii) $c$가 $0$이 아닌 실수이면 $cM = \{cx : x \in M\}$은 $W$의 격자이고 $\operatorname{covol}_W(cM) = |c|^k \operatorname{covol}_W(M)$이다.
4. (부분군) $H$가 $M$의 부분군이라 하자. $H$가 $W$의 격자인 것은 정확히 $M$에서 $H$의 지표가 유한할 때이다. 그때
   $$
   \begin{aligned}
   &\operatorname{covol}_W(H) \\
   &\quad = [M : H]\, \operatorname{covol}_W(M)
   \end{aligned}
   $$
   이고, $\operatorname{covol}_W(H) = \operatorname{covol}_W(M)$이면 $H = M$이다.
5. (자르기) $U$가 $W$에 포함되는 부분공간이고 $M$의 원소로 생성되면 $M \cap U$는 $U$의 격자이다. 특히 $\mathfrak{L}$이 $\mathbb{R}^n$의 격자이고 부분공간 $U$가 $\mathfrak{L}$의 원소로 생성되면 $\mathfrak{L} \cap U$는 $U$의 격자이다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ and $k = \dim W$. $\mathbb{R}^n$ carries the standard inner product and its norm. Dimension, bases, determinants, transposes, the index of a subgroup, $GL_k(\mathbb{Z})$, lattices in $\mathbb{R}^n$ with their covolume and $\mathbb{Z}$-bases, discrete subgroups, $\operatorname{span}_{\mathbb{Z}}$ and orthogonal maps are as in the corresponding entries. Subspaces are inner product spaces with the restricted inner product.

**Lattice in a subspace.** A subgroup $M$ of the additive group $\mathbb{R}^n$ is a **lattice in $W$** if and only if $M \subseteq W$, $M$ is discrete, and there is a basis of $W$ consisting of elements of $M$.

**Covolume.** Let $M$ be a lattice in $W$. If $k \ge 1$, let $G$ be the $n \times k$ matrix whose columns are the terms of a $\mathbb{Z}$-basis $g_1, \dots, g_k$ of $M$, and put
$$
\operatorname{covol}_W(M) = \sqrt{\det(G^T G)};
$$
if $k = 0$, put $\operatorname{covol}_W(M) = 1$. This is the **covolume** of $M$ in $W$. By (1) below a $\mathbb{Z}$-basis exists and has length $k$, and the value does not depend on its choice.

**Subspaces spanned by elements.** Let $M$ be a lattice in $W$ and let $U$ be a subspace contained in $W$. $U$ is **spanned by elements of $M$** if and only if there is a basis of $U$ consisting of elements of $M$. Since the empty sequence is a basis of $\{0\}$, the subspace $\{0\}$ is always spanned by elements of $M$.

The following hold. In (3)–(5), $M$ is a lattice in $W$.

1. ($\mathbb{Z}$-bases)
   - (i) If $M$ is a lattice in $W$, then $M$ has a $\mathbb{Z}$-basis. Every $\mathbb{Z}$-basis of $M$ has length $k$ and is a basis of $W$.
   - (ii) If $g_1, \dots, g_k$ is a basis of $W$, then $\operatorname{span}_{\mathbb{Z}}(g_1, \dots, g_k)$ is a lattice in $W$ and $g_1, \dots, g_k$ is a $\mathbb{Z}$-basis of it.
   - (iii) Let $k \ge 1$ and let the columns of the $n \times k$ matrix $G$ form a $\mathbb{Z}$-basis of the lattice $M$ in $W$. The columns of an $n \times k$ matrix $G'$ form a $\mathbb{Z}$-basis of $M$ if and only if $G' = GQ$ for some $Q \in GL_k(\mathbb{Z})$. In that case $\det(G'^T G') = \det(G^T G) > 0$.
2. (The case $W = \mathbb{R}^n$) A subgroup $M$ is a lattice in $W = \mathbb{R}^n$ in the present sense if and only if $M$ is a lattice in $\mathbb{R}^n$, and then $\operatorname{covol}_{\mathbb{R}^n}(M) = \operatorname{covol}(M)$.
3. (Transport)
   - (i) If $k \ge 1$, there is an orthogonal map from $W$ to $\mathbb{R}^k$, and every such map is an isomorphism.
   - (ii) Let $W'$ be a subspace of $\mathbb{R}^{n'}$ for some natural number $n'$ and let $T : W \to W'$ be an orthogonal map that is an isomorphism. Then $T(M)$ is a lattice in $W'$ and $\operatorname{covol}_{W'}(T(M)) = \operatorname{covol}_W(M)$. If $g_1, \dots, g_k$ is a $\mathbb{Z}$-basis of $M$, then $Tg_1, \dots, Tg_k$ is a $\mathbb{Z}$-basis of $T(M)$.
   - (iii) If $c$ is a nonzero real number, then $cM = \{cx : x \in M\}$ is a lattice in $W$ and $\operatorname{covol}_W(cM) = |c|^k \operatorname{covol}_W(M)$.
4. (Subgroups) Let $H$ be a subgroup of $M$. $H$ is a lattice in $W$ if and only if $H$ has finite index in $M$. In that case
   $$
   \begin{aligned}
   &\operatorname{covol}_W(H) \\
   &\quad = [M : H]\, \operatorname{covol}_W(M),
   \end{aligned}
   $$
   and if $\operatorname{covol}_W(H) = \operatorname{covol}_W(M)$, then $H = M$.
5. (Sections) If $U$ is a subspace contained in $W$ and is spanned by elements of $M$, then $M \cap U$ is a lattice in $U$. In particular, if $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$ and the subspace $U$ is spanned by elements of $\mathfrak{L}$, then $\mathfrak{L} \cap U$ is a lattice in $U$.
:::

## 직관

공간에 놓인 격자를 그 원소 두 방향으로 뻗은 평면으로 자르면 평면 위에 규칙적으로 놓인 점들이 남습니다. 이 점들은 평면에서 보면 격자이지만, 공간의 기저를 담지 못하므로 공간의 격자는 아닙니다. 그래서 어느 부분공간에서 보는지를 밝혀 "$W$의 격자"라고 부릅니다.

여부피는 $\mathbb{Z}$-기저가 만드는 기본 칸의 크기입니다. $W$가 직선이면 길이, 평면이면 넓이입니다. 그런데 $k < n$이면 $G$는 정사각행렬이 아니어서 행렬식이 없습니다. 대신 $G^T G$는 열끼리의 내적을 모은 정사각행렬이고, $G$가 정사각행렬일 때 $\det(G^T G) = (\det G)^2$입니다. 제곱근을 씌운 식은 두 경우에 모두 쓸 수 있습니다. 내적만으로 적은 식이므로 $W$를 돌려서 $\mathbb{R}^k$ 위에 눕혀도 값이 바뀌지 않습니다. (4)는 이렇게 눕힌 뒤 이미 아는 $\mathbb{R}^k$의 격자의 사실을 읽은 것입니다.

(5)의 가정은 필요합니다. 원점을 지나고 기울기가 무리수인 직선에는 원점 말고는 정수점이 없으므로, $\mathbb{Z}^2$을 그 직선으로 자르면 $\{0\}$만 남습니다.

## 증명

:::idea
(1)의 있음은 부분공간 안의 이산 부분군의 정리입니다. 기저를 바꾸는 행렬이 $GL_k(\mathbb{Z})$에 든다는 것에서 $\det(G^T G)$가 그대로임이 나옵니다. (4)는 (3)으로 $\mathbb{R}^k$에 옮겨 얻습니다.
:::

:::hint
$W$의 기저를 $\mathbb{R}^n$의 기저로 늘리면 $\operatorname{span}_{\mathbb{Z}}(g_1, \dots, g_k)$는 $\mathbb{R}^n$의 어떤 격자에 들어갑니까?
:::

:::hint
$T$가 직교사상이면 $Tg_1, \dots, Tg_k$끼리의 내적은 $g_1, \dots, g_k$끼리의 내적과 어떤 관계입니까?
:::

:::proof
"격자 ($n$)"은 [[lattice-in-rn]], "이산 ($n$)"은 [[discrete-subgroup-has-basis]], "직교사상 ($n$)"은 [[orthogonal-map]], "양정 ($n$)"은 [[positive-definite-matrix]], "길이 ($n$)"은 [[independent-and-spanning-bounds]]의 번호이다.

**1의 증명.** (i) 이산 (2)의 (ii)를 $G = M$, $V = W$, $d = k$에 쓴 것이다.

(ii) $k = 0$이면 $W = \{0\}$이고 $\operatorname{span}_{\mathbb{Z}}$는 $\{0\}$이므로 분명하다. $k \ge 1$이라 하고 $M = \operatorname{span}_{\mathbb{Z}}(g_1, \dots, g_k)$라 하자. $M$은 $W$에 포함되는 부분군이고 $W$의 기저 $g_1, \dots, g_k$를 담는다. [[extension-to-a-basis|일차독립인 열을 기저로 늘리기]]의 (2)에 의해 $g_1, \dots, g_k$를 앞부분으로 하는 $\mathbb{R}^n$의 기저가 있고, 그 기저가 정하는 $\mathbb{R}^n$의 격자를 $\mathfrak{L}$이라 하면 $M \subseteq \mathfrak{L}$이다. $D \subseteq \mathbb{R}^n$이 유계이면 격자 (3)에 의해 $\mathfrak{L} \cap D$는 유한집합이고, 그 부분집합 $M \cap D$도 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 (1)). 따라서 $M$은 이산이고 $W$의 격자이다. $g_1, \dots, g_k$는 $\mathbb{R}$ 위에서 일차독립이므로 $\mathbb{Z}$ 위에서도 일차독립이고 $M$을 생성하므로 $M$의 $\mathbb{Z}$-기저이다.

(iii) $G$의 열을 $g_1, \dots, g_k$, $G'$의 열을 $g'_1, \dots, g'_k$라 하자. (i)에 의해 $g_1, \dots, g_k$는 $W$의 기저이다. 특히 $x \in \mathbb{R}^k$이고 $Gx = 0$이면 $x = 0$이다.

$G'$의 열이 $M$의 $\mathbb{Z}$-기저라 하자. 각 $g'_j$는 $g_1, \dots, g_k$의 정수 계수 일차결합이므로 성분이 정수인 $k \times k$ 행렬 $Q$가 있어 $G' = GQ$이고, 두 기저를 바꾸어 $G = G'R$인 정수행렬 $R$도 있다. $G(QR) = G$이므로 모든 $x \in \mathbb{R}^k$에서 $G(QRx - x) = 0$이고, 따라서 $QRx = x$, 곧 $QR = I_k$이다. [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (5)에 의해 $Q \in GL_k(\mathbb{Z})$이다.

거꾸로 $Q \in GL_k(\mathbb{Z})$이고 $G' = GQ$라 하자. $G'$의 열은 $M$의 원소이고 $G = G'Q^{-1}$이므로 $g_1, \dots, g_k$는 모두 $G'$의 열의 정수 계수 일차결합이다. 따라서 $G'$의 열은 $\mathbb{Z}$ 위에서 $M$을 생성하고 $\mathbb{R}$ 위에서 $W$를 생성한다. 길이가 $k$이므로 길이 (4)에 의해 $W$의 기저이고, (ii)에 의해 $\operatorname{span}_{\mathbb{Z}}$인 $M$의 $\mathbb{Z}$-기저이다.

이때 $G'^T G' = Q^T (G^T G) Q$이다. 같은 항목의 (8)에 의해 $\det Q$는 $1$이거나 $-1$이므로, [[determinant-of-product|곱의 행렬식]]의 (1)과 [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에서
$$
\begin{aligned}
\det(G'^T G') &= (\det Q)^2 \det(G^T G) \\
&= \det(G^T G)
\end{aligned}
$$
이다. $G$의 열이 $\mathbb{R}$ 위에서 일차독립이므로 양정 (9)에 의해 $G^T G$는 양의 정부호이고, 양정 (6)의 (i)에 의해 $\det(G^T G) > 0$이다. 이로써 여부피는 $\mathbb{Z}$-기저를 고르는 방법에 따르지 않는 양수이다.

**2의 증명.** 앞의 문장은 이산 (4)이다. 두 정의의 $\mathbb{Z}$-기저는 같은 말이고, $B$가 $M$의 $\mathbb{Z}$-기저를 열로 하는 $n \times n$ 행렬이면 $\det(B^T B) = \det B^T \cdot \det B = (\det B)^2$이다. 그 제곱근은 $|\det B| = \operatorname{covol}(M)$이다.

**3의 증명.** (i) [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (1)에 의해 $W$에는 길이 $k$인 정규직교 기저가 있고, $\mathbb{R}^k$의 표준기저는 [[orthonormal-basis|정규직교 기저]]의 (5)에 의해 정규직교 기저이다. 직교사상 (7)에 의해 앞의 것을 뒤의 것으로 보내는 직교사상이 있다. $\dim W = \dim \mathbb{R}^k$이므로 직교사상 (6)에 의해 $W$에서 $\mathbb{R}^k$로의 직교사상은 모두 동형사상이다.

(ii) $g_1, \dots, g_k$를 $M$의 $\mathbb{Z}$-기저라 하자. (1)의 (i)에 의해 $W$의 기저이고 $T$가 동형사상이므로 $Tg_1, \dots, Tg_k$는 $W'$의 기저이다. $T$가 선형사상이므로 $T(M) = \operatorname{span}_{\mathbb{Z}}(Tg_1, \dots, Tg_k)$이고, (1)의 (ii)에 의해 이것은 $W'$의 격자이며 $Tg_1, \dots, Tg_k$는 그 $\mathbb{Z}$-기저이다. $k = 0$이면 두 여부피는 모두 $1$이다. $k \ge 1$이면 [[standard-inner-product|표준내적]]의 (5)에 의해 $G^T G$의 $(i, j)$ 성분은 $\langle g_i, g_j \rangle$이고, $Tg_1, \dots, Tg_k$를 열로 하는 행렬로 만든 것의 $(i, j)$ 성분은 $\langle Tg_i, Tg_j \rangle$이다. $T$가 직교사상이므로 둘은 같고, 여부피도 같다.

(iii) $g_1, \dots, g_k$가 $M$의 $\mathbb{Z}$-기저이면 $cg_1, \dots, cg_k$는 $W$의 기저이고 $cM$을 $\mathbb{Z}$ 위에서 생성한다. (1)의 (ii)에 의해 $cM$은 $W$의 격자이고 이 열은 그 $\mathbb{Z}$-기저이다. $k = 0$이면 $|c|^0 = 1$이므로 등식이 성립한다. $k \ge 1$이면 $(cG)^T(cG) = c^2 G^T G$이고, 곱의 행렬식의 (4)에 의해 그 행렬식은 $c^{2k}\det(G^T G)$이며 제곱근은 $|c|^k \operatorname{covol}_W(M)$이다.

**4의 증명.** $k = 0$이면 $M = H = \{0\}$이고 지표는 $1$이므로 분명하다. $k \ge 1$이라 하고 (3)의 (i)의 직교사상 $T : W \to \mathbb{R}^k$를 하나 잡자. (3)의 (ii)와 (2)에 의해 $T(M)$은 $\mathbb{R}^k$의 격자이다. $T$는 $M$에서 $T(M)$으로의 덧셈군의 동형사상이고 $H$를 $T(H)$로 보내므로, 두 지표는 하나가 유한하면 다른 것도 유한하고 서로 같다. $T^{-1}$도 직교사상이므로(직교사상 (6)) (3)의 (ii)를 $T$와 $T^{-1}$에 쓰면, $H$가 $W$의 격자인 것은 정확히 $T(H)$가 $\mathbb{R}^k$의 격자일 때이다. 격자 (2)의 (i)에 의해 이것은 정확히 지표가 유한할 때이고, 그때
$$
\begin{aligned}
&\operatorname{covol}(T(H)) \\
&\quad = [T(M) : T(H)]\, \operatorname{covol}(T(M))
\end{aligned}
$$
이다. (3)의 (ii)와 (2)로 $W$로 되돌리면 등식을 얻는다. 여부피가 양수이므로 두 여부피가 같으면 $[M : H] = 1$이고 $H = M$이다.

**5의 증명.** $M \cap U$는 부분군이고 $U$에 포함된다. $D$가 유계이면 $M \cap U \cap D$는 유한집합 $M \cap D$의 부분집합이므로 유한집합이다. 가정에 의해 $M$의 원소로 된 $U$의 기저가 있고, 그 항들은 $M \cap U$의 원소이다. 따라서 $M \cap U$는 $U$의 격자이다. 둘째 문장은 (2)에 의해 $W = \mathbb{R}^n$, $M = \mathfrak{L}$인 경우이다.
:::

## 예시와 반례

:::example[평면 $x_1 + 2x_2 + 2x_3 = 0$ 위의 정수점]
$\mathbb{R}^3$에서 $W = \{x : x_1 + 2x_2 + 2x_3 = 0\}$이라 하고 $M = \mathbb{Z}^3 \cap W$라 합시다. $g_1 = (-2, 1, 0)$, $g_2 = (-2, 0, 1)$은 $M$의 원소로 된 $W$의 기저이므로 (5)에 의해 $M$은 $W$의 격자입니다. $x \in M$이면 $x = x_2 g_1 + x_3 g_2$이므로 $g_1$, $g_2$는 $M$의 $\mathbb{Z}$-기저입니다. 따라서
$$
\begin{aligned}
G^T G &= \begin{pmatrix} 5 & 4 \\ 4 & 5 \end{pmatrix}, \\
\det(G^T G) &= 9
\end{aligned}
$$
이고 $\operatorname{covol}_W(M) = 3$입니다. $M$은 $\mathbb{R}^3$의 격자가 아니지만 $W$에서는 넓이 $3$인 평행사변형을 되풀이한 배열입니다.
:::

:::example[직선 위의 격자]
$g \in \mathbb{R}^n$이 영벡터가 아니고 $W = \operatorname{span}(g)$이면 $\{mg : m \in \mathbb{Z}\}$는 (1)의 (ii)에 의해 $W$의 격자입니다. $G^T G$는 성분이 $\langle g, g \rangle$ 하나인 행렬이므로 여부피는 $\lVert g \rVert$, 곧 이웃한 두 점 사이의 거리입니다.
:::

:::counterexample[기울기가 $\sqrt{2}$인 직선으로 자른 $\mathbb{Z}^2$]
$U = \operatorname{span}((1, \sqrt{2}))$라 합시다. $\mathbb{Z}^2 \cap U$의 원소는 $(t, t\sqrt{2})$에서 $t$와 $t\sqrt{2}$가 모두 정수인 것이고, $\sqrt{2}$가 무리수이므로 $t = 0$뿐입니다. $\mathbb{Z}^2 \cap U = \{0\}$은 $U$의 기저를 담지 못하므로 $U$의 격자가 아닙니다. (5)에서 $U$가 격자의 원소로 생성된다는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[$W$의 격자 $M$이 주어지면 $W$는 $M$만으로 정해지는가?]
정해집니다. $M \subseteq W$이고 $M$의 원소로 된 $W$의 기저가 있으므로, $W$는 $M$을 포함하는 부분공간 가운데 가장 작은 것입니다. 그래서 같은 $M$이 서로 다른 두 부분공간의 격자가 될 수 없습니다. $\operatorname{covol}_W$에 $W$를 적는 것은 어느 차원에서 잰 값인지 보이기 위해서입니다.
:::

:::check[$k \ge 1$일 때 $\operatorname{covol}_W(2M)$은 $\operatorname{covol}_W(M)$의 몇 배이고, $M$에서 $2M$의 지표는 얼마인가?]
(3)의 (iii)에 의해 $2^k$배입니다. $2M$은 $M$의 부분군이면서 $W$의 격자이므로 (4)에 의해 지표는 여부피의 비 $2^k$입니다.
:::
