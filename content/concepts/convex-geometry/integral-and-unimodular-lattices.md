---
title: 정수 격자, 짝수 격자, 유니모듈러 격자
title_en: Integral, Even and Unimodular Lattices
aliases: [내적이 정수인 격자, 유니모듈러 격자, 짝수 격자, 자기쌍대 격자, 격자의 직교합, integral lattice, unimodular lattice, even lattice, self-dual lattice, orthogonal sum of lattices]
kind: definition
field: convex-geometry
msc: ["11H06", "11H55"]
level: undergrad
summary: "모든 내적이 정수인 격자를 정수 격자, 모든 노름의 제곱이 짝수인 격자를 짝수 격자, 여부피가 1 인 정수 격자를 유니모듈러 격자라 한다. 그람 행렬과 쌍대 격자로 쓴 판정, 격자의 직교합과 그 성질, 정수 격자에서 유니모듈러인 부분을 직교합으로 떼어 내는 것을 증명한다."
proof: full
requires: [even-and-odd, real-function-space, matrix, matrix-product, matrix-vector-product, transpose, standard-inner-product, norm-in-inner-product-space, orthogonal-vectors, subspace, subspace-intersection-and-sum, linear-combination-and-span, linear-independence, basis, dimension, orthogonal-map, orthogonal-projection, orthogonal-complement, positive-definite-matrix, determinant, determinant-of-product, determinant-and-invertibility, block-triangular-determinant, spanning-list-contains-basis, rn-identifications-and-concatenation, invertible-matrix-over-a-domain, lagrange-theorem, generated-submodule, lattice-in-rn, lattice-in-a-subspace, dual-lattice, gram-matrix-of-a-lattice]
sources:
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.1절의 끝 문단 (p.3)"
    checked: original
    note: "유니모듈러 격자를 L = L* 인 격자, 짝수 격자를 나타나는 벡터의 길이의 제곱이 모두 짝수인 격자로 정한다. 이 항목은 부분공간의 격자에도 쓰려고 유니모듈러를 여부피가 1 인 정수 격자로 정하고, ℝⁿ 의 격자에서 𝔏 = 𝔏* 와 같음을 (2)에서 증명한다. 쌍대 격자와 여부피가 역수라는 것도 같은 문단에 있다."
  - ref: schulze-pillot-quadratic-forms
    loc: "1.7절 Lattices and orthogonal decompositions, Definition 1.66 과 Lemma 1.69, p.23, 3.1절, p.34"
    checked: original
    note: "Definition 1.66 은 쌍대 격자와 같은 격자를 유니모듈러라 하고, 모든 x 의 b(x, x)가 짝수이면 짝수 유니모듈러라 한다. 3.1절은 기저의 내적이 모두 정수인 격자를 integral, 거기에 더해 ‖x‖²/2 이 언제나 정수인 격자를 even integral 이라 한다. Lemma 1.69 를 ℤ 위의 유니모듈러 부분격자에 쓰면 (5)의 직교합이 된다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $W$는 $\mathbb{R}^n$의 부분공간이며 $k = \dim W$이고, $M$은 $W$의 [[lattice-in-a-subspace|격자]]이다. $\mathbb{Z}$-기저와 $\operatorname{covol}_W$는 그 항목의 것이고, $W = \mathbb{R}^n$이면 [[lattice-in-rn|ℝⁿ 의 격자]]와 $\operatorname{covol}$이다. 그람 행렬과 등거리 동치는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]], $\mathfrak{L}^{*}$는 [[dual-lattice|쌍대 격자]]의 것이고, 짝수는 [[even-and-odd|짝수와 홀수]]의 것이다. 이어 붙인 벡터 $x \frown y$는 [[rn-identifications-and-concatenation|벡터 이어 붙이기]]의 (4)의 것이고, $W^\perp$는 [[orthogonal-complement|직교 여공간]]의 것이다.

**세 가지 격자.**

- $M$이 **정수 격자**(integral lattice)인 것은 정확히 모든 $x, y \in M$에서 $\langle x, y \rangle \in \mathbb{Z}$일 때이다.
- $M$이 **짝수 격자**(even lattice)인 것은 정확히 모든 $x \in M$에서 $\lVert x \rVert^2$이 짝수인 정수일 때이다.
- $M$이 **유니모듈러 격자**(unimodular lattice)인 것은 정확히 $M$이 정수 격자이고 $\operatorname{covol}_W(M) = 1$일 때이다.

**직교합.** $W_1$과 $W_2$가 서로 직교하는 $\mathbb{R}^n$의 부분공간이고 $M_1$, $M_2$가 각각 $W_1$, $W_2$의 격자일 때, 부분군 $M_1 + M_2 = \{x + y : x \in M_1,\ y \in M_2\}$를 $M_1$과 $M_2$의 **직교합**(orthogonal sum)이라 한다. $\mathfrak{L}_1$이 $\mathbb{R}^m$의 격자이고 $\mathfrak{L}_2$가 $\mathbb{R}^n$의 격자이면
$$
\begin{aligned}
&\mathfrak{L}_1 \frown \mathfrak{L}_2 \\
&\quad = \{x \frown y : x \in \mathfrak{L}_1,\ y \in \mathfrak{L}_2\} \\
&\quad \subseteq \mathbb{R}^{m+n}
\end{aligned}
$$
로 쓰고 이것도 $\mathfrak{L}_1$과 $\mathfrak{L}_2$의 직교합이라 한다.

다음이 성립한다.

1. (그람 행렬로 판정하기) $k \ge 1$이고 $A$가 $M$의 한 그람 행렬이라 하자.
   - (i) $M$이 정수 격자인 것은 정확히 $A$의 성분이 모두 정수일 때이다. 그때 $\operatorname{covol}_W(M)^2 = \det A$는 자연수이다.
   - (ii) $M$이 짝수 격자인 것은 정확히 $A$의 성분이 모두 정수이고 대각성분이 모두 짝수일 때이다. 특히 짝수 격자는 정수 격자이다.
   - (iii) $M$이 유니모듈러 격자인 것은 정확히 $A$의 성분이 모두 정수이고 $\det A = 1$일 때이다.
2. (쌍대 격자로 판정하기) $\mathfrak{L}$이 $\mathbb{R}^n$의 격자라 하자.
   - (i) $\mathfrak{L}$이 정수 격자인 것은 정확히 $\mathfrak{L} \subseteq \mathfrak{L}^{*}$일 때이다. 그때 $[\mathfrak{L}^{*} : \mathfrak{L}] = \operatorname{covol}(\mathfrak{L})^2$이다.
   - (ii) $\mathfrak{L}$이 유니모듈러 격자인 것은 정확히 $\mathfrak{L} = \mathfrak{L}^{*}$일 때이다.
3. (등거리 동치) $k \ge 1$이고 $M'$이 $M$과 등거리 동치인 격자이면, $M'$이 정수 격자, 짝수 격자, 유니모듈러 격자인 것은 각각 정확히 $M$이 그러할 때이다.
4. (직교합) $M_1$, $M_2$가 서로 직교하는 부분공간 $W_1$, $W_2$의 격자라 하고 $N = M_1 + M_2$로 두자.
   - (i) $N$은 $W_1 + W_2$의 격자이고 $M_1$의 $\mathbb{Z}$-기저와 $M_2$의 $\mathbb{Z}$-기저를 이어 붙인 열은 $N$의 $\mathbb{Z}$-기저이다. $N \cap W_1 = M_1$이고 $N \cap W_2 = M_2$이며
     $$
     \begin{aligned}
     &\operatorname{covol}_{W_1 + W_2}(N) \\
     &\quad = \operatorname{covol}_{W_1}(M_1) \\
     &\qquad \cdot \operatorname{covol}_{W_2}(M_2)
     \end{aligned}
     $$
     이다.
   - (ii) $N$이 정수 격자, 짝수 격자, 유니모듈러 격자인 것은 각각 정확히 $M_1$과 $M_2$가 모두 그러할 때이다.
   - (iii) $\mathfrak{L}_1$이 $\mathbb{R}^m$의, $\mathfrak{L}_2$가 $\mathbb{R}^n$의 격자이면 $\mathfrak{L}_1 \frown \mathfrak{L}_2$는 $\mathbb{R}^{m+n}$의 격자이고, 여부피는 $\operatorname{covol}(\mathfrak{L}_1)\operatorname{covol}(\mathfrak{L}_2)$이며, $(\mathfrak{L}_1 \frown \mathfrak{L}_2)^{*} = \mathfrak{L}_1^{*} \frown \mathfrak{L}_2^{*}$이다. $\mathfrak{L}_1 \frown \mathfrak{L}_2$가 정수 격자, 짝수 격자, 유니모듈러 격자인 것은 각각 정확히 $\mathfrak{L}_1$과 $\mathfrak{L}_2$가 모두 그러할 때이다.
5. (유니모듈러인 부분 떼어 내기) $M$이 정수 격자이고 $U$가 $W$에 포함되는 부분공간이며, $N \subseteq M$이 $U$의 유니모듈러 격자라 하자. 그러면 $M \cap U^\perp$는 $W \cap U^\perp$의 격자이고 $M$은 $N$과 $M \cap U^\perp$의 직교합이다. 특히 $v \in M$이고 $\lVert v \rVert = 1$이면 $M$은 $\{mv : m \in \mathbb{Z}\}$와 $\{x \in M : \langle x, v \rangle = 0\}$의 직교합이고, $\operatorname{covol}_W(M)$은 뒤의 것의 여부피와 같다.
:::

:::english
$n$ is a natural number, $W$ is a subspace of $\mathbb{R}^n$ with $k = \dim W$, and $M$ is a lattice in $W$, with $\mathbb{Z}$-bases and $\operatorname{covol}_W$ as in the entry on lattices in a subspace; for $W = \mathbb{R}^n$ these are lattices in $\mathbb{R}^n$ and $\operatorname{covol}$. Gram matrices, isometric lattices, the dual lattice $\mathfrak{L}^{*}$, even integers, the concatenation $x \frown y$ of vectors and the orthogonal complement $W^\perp$ are as in the corresponding entries.

**Three kinds of lattices.**

- $M$ is an **integral lattice** if and only if $\langle x, y \rangle \in \mathbb{Z}$ for all $x, y \in M$.
- $M$ is an **even lattice** if and only if $\lVert x \rVert^2$ is an even integer for all $x \in M$.
- $M$ is a **unimodular lattice** if and only if $M$ is an integral lattice and $\operatorname{covol}_W(M) = 1$.

**Orthogonal sum.** If $W_1$ and $W_2$ are mutually orthogonal subspaces of $\mathbb{R}^n$ and $M_1$, $M_2$ are lattices in $W_1$, $W_2$, the subgroup $M_1 + M_2 = \{x + y : x \in M_1,\ y \in M_2\}$ is the **orthogonal sum** of $M_1$ and $M_2$. If $\mathfrak{L}_1$ is a lattice in $\mathbb{R}^m$ and $\mathfrak{L}_2$ is a lattice in $\mathbb{R}^n$, we write
$$
\begin{aligned}
&\mathfrak{L}_1 \frown \mathfrak{L}_2 \\
&\quad = \{x \frown y : x \in \mathfrak{L}_1,\ y \in \mathfrak{L}_2\} \\
&\quad \subseteq \mathbb{R}^{m+n}
\end{aligned}
$$
and call this, too, the orthogonal sum of $\mathfrak{L}_1$ and $\mathfrak{L}_2$.

The following hold.

1. (Criteria by the Gram matrix) Let $k \ge 1$ and let $A$ be a Gram matrix of $M$.
   - (i) $M$ is integral if and only if all entries of $A$ are integers. In that case $\operatorname{covol}_W(M)^2 = \det A$ is a natural number.
   - (ii) $M$ is even if and only if all entries of $A$ are integers and all its diagonal entries are even. In particular an even lattice is integral.
   - (iii) $M$ is unimodular if and only if all entries of $A$ are integers and $\det A = 1$.
2. (Criteria by the dual lattice) Let $\mathfrak{L}$ be a lattice in $\mathbb{R}^n$.
   - (i) $\mathfrak{L}$ is integral if and only if $\mathfrak{L} \subseteq \mathfrak{L}^{*}$. In that case $[\mathfrak{L}^{*} : \mathfrak{L}] = \operatorname{covol}(\mathfrak{L})^2$.
   - (ii) $\mathfrak{L}$ is unimodular if and only if $\mathfrak{L} = \mathfrak{L}^{*}$.
3. (Isometric lattices) Let $k \ge 1$ and let $M'$ be a lattice isometric to $M$. Then $M'$ is integral, even or unimodular if and only if $M$ is integral, even or unimodular, respectively.
4. (Orthogonal sums) Let $M_1$, $M_2$ be lattices in mutually orthogonal subspaces $W_1$, $W_2$ and put $N = M_1 + M_2$.
   - (i) $N$ is a lattice in $W_1 + W_2$, and a $\mathbb{Z}$-basis of $M_1$ followed by a $\mathbb{Z}$-basis of $M_2$ is a $\mathbb{Z}$-basis of $N$. Moreover $N \cap W_1 = M_1$, $N \cap W_2 = M_2$ and
     $$
     \begin{aligned}
     &\operatorname{covol}_{W_1 + W_2}(N) \\
     &\quad = \operatorname{covol}_{W_1}(M_1) \\
     &\qquad \cdot \operatorname{covol}_{W_2}(M_2).
     \end{aligned}
     $$
   - (ii) $N$ is integral, even or unimodular if and only if both $M_1$ and $M_2$ are integral, even or unimodular, respectively.
   - (iii) If $\mathfrak{L}_1$ is a lattice in $\mathbb{R}^m$ and $\mathfrak{L}_2$ is a lattice in $\mathbb{R}^n$, then $\mathfrak{L}_1 \frown \mathfrak{L}_2$ is a lattice in $\mathbb{R}^{m+n}$ with covolume $\operatorname{covol}(\mathfrak{L}_1)\operatorname{covol}(\mathfrak{L}_2)$, and $(\mathfrak{L}_1 \frown \mathfrak{L}_2)^{*} = \mathfrak{L}_1^{*} \frown \mathfrak{L}_2^{*}$. It is integral, even or unimodular if and only if both $\mathfrak{L}_1$ and $\mathfrak{L}_2$ are integral, even or unimodular, respectively.
5. (Splitting off a unimodular part) Let $M$ be integral, let $U$ be a subspace contained in $W$, and let $N \subseteq M$ be a unimodular lattice in $U$. Then $M \cap U^\perp$ is a lattice in $W \cap U^\perp$ and $M$ is the orthogonal sum of $N$ and $M \cap U^\perp$. In particular, if $v \in M$ and $\lVert v \rVert = 1$, then $M$ is the orthogonal sum of $\{mv : m \in \mathbb{Z}\}$ and $\{x \in M : \langle x, v \rangle = 0\}$, and $\operatorname{covol}_W(M)$ equals the covolume of the latter.
:::

## 직관

격자의 원소끼리 내적을 했더니 언제나 정수가 나오면, 격자는 자기 자신의 쌍대 격자 안에 들어 있습니다. 둘이 얼마나 다른지는 지표로 재고, 그 지표가 바로 여부피의 제곱입니다. 여부피가 $1$이면 둘은 같아집니다. 이것이 유니모듈러 격자입니다.

짝수 격자는 겉보기에는 길이에 대한 조건뿐이지만 내적까지 정수로 만듭니다. $2\langle x, y \rangle$가 $\lVert x + y \rVert^2 - \lVert x \rVert^2 - \lVert y \rVert^2$이고 오른쪽이 짝수이기 때문입니다. 반대로 정수 격자가 짝수 격자인지는 모든 원소가 아니라 $\mathbb{Z}$-기저의 원소만 살피면 됩니다.

직교합은 두 격자를 서로 수직인 방향으로 놓아 만든 격자입니다. (5)는 거꾸로 언제 격자를 이렇게 쪼갤 수 있는지를 말합니다. 정수 격자 안에 유니모듈러 격자가 하나 들어 있으면 그것은 언제나 깨끗하게 떨어집니다. 노름이 $1$인 원소 하나도 그런 부분입니다.

이름이 비슷한 [[totally-unimodular-matrix|완전 유니모듈러 행렬]]은 모든 소행렬식이 $0$, $1$, $-1$인 행렬을 가리키는 다른 말입니다.

## 증명

:::idea
(1)과 (2)는 앞의 두 항목을 그대로 읽은 것이고, 직교합의 그람 행렬은 블록 대각행렬입니다. (5)는 $x \in M$을 $U$로 사영한 것이 다시 $N$에 든다는 것을, $N$의 그람 행렬의 역행렬이 정수행렬이라는 것으로 보입니다.
:::

:::hint
$x = m_1 g_1 + \cdots + m_k g_k$일 때 $\lVert x \rVert^2$을 $\lVert g_i \rVert^2$과 $\langle g_i, g_j \rangle$로 써 보십시오. $i \ne j$인 항은 몇 번 나옵니까?
:::

:::hint
$N$의 $\mathbb{Z}$-기저를 $g_1, \dots, g_l$이라 하고 $x$의 $U$로의 직교사영을 $t_1 g_1 + \cdots + t_l g_l$로 쓰면, $\langle x, g_i \rangle$는 $t_1, \dots, t_l$과 어떤 관계입니까?
:::

:::proof
"부분격자 ($n$)"은 [[lattice-in-a-subspace]], "그람 ($n$)"은 [[gram-matrix-of-a-lattice]], "쌍대격자 ($n$)"은 [[dual-lattice]]의 번호이다.

**1의 증명.** $A$가 $\mathbb{Z}$-기저 $g_1, \dots, g_k$에 관한 그람 행렬이라 하자.

(i) $M$이 정수 격자이면 성분 $\langle g_i, g_j \rangle$는 정수이다. 거꾸로 성분이 모두 정수이면, $M$의 두 원소의 내적은 $\langle g_i, g_j \rangle$들의 정수 계수 일차결합이므로 정수이다. 그때 그람 (1)에 의해 $\operatorname{covol}_W(M)^2 = \det A$이고, 이것은 성분이 정수인 행렬의 행렬식이므로 정수이며 양수이다.

(ii) $M$이 짝수 격자이면 [[norm-in-inner-product-space|노름]]의 (5)에 의해 $2\langle x, y \rangle = \lVert x + y \rVert^2 - \lVert x \rVert^2 - \lVert y \rVert^2$은 짝수이므로 $\langle x, y \rangle$는 정수이다. 따라서 $M$은 정수 격자이고 $A$의 성분은 정수이며, 대각성분 $\lVert g_i \rVert^2$은 짝수이다. 거꾸로 성분이 모두 정수이고 대각성분이 짝수이면, $m_1, \dots, m_k \in \mathbb{Z}$이고 $x = m_1 g_1 + \cdots + m_k g_k$일 때 $\lVert x \rVert^2$은 $m_i^2 \lVert g_i \rVert^2$들과 $i < j$인 $2m_i m_j \langle g_i, g_j \rangle$들을 모두 더한 것이므로 짝수이다.

(iii) (i)과 $\operatorname{covol}_W(M) > 0$에서 나온다.

**2의 증명.** (i) $\mathfrak{L}$이 정수 격자라는 말은 $\mathfrak{L}$의 모든 원소가 $\mathfrak{L}^{*}$에 든다는 말이다. 그때 [[lattice-in-rn|ℝⁿ 의 격자]]의 (2)의 (i)과 쌍대격자 (2)에 의해
$$
\begin{aligned}
[\mathfrak{L}^{*} : \mathfrak{L}] &= \frac{\operatorname{covol}(\mathfrak{L})}{\operatorname{covol}(\mathfrak{L}^{*})} \\
&= \operatorname{covol}(\mathfrak{L})^2
\end{aligned}
$$
이다. (ii) $\mathfrak{L}$이 유니모듈러 격자이면 (i)에 의해 $\mathfrak{L} \subseteq \mathfrak{L}^{*}$이고 지표가 $1$이므로 $\mathfrak{L} = \mathfrak{L}^{*}$이다. 거꾸로 $\mathfrak{L} = \mathfrak{L}^{*}$이면 (i)에 의해 정수 격자이고 $\operatorname{covol}(\mathfrak{L})^2 = 1$이며, 여부피는 양수이므로 $1$이다.

**3의 증명.** 그람 (4)의 (v)에 의해 내적을 지키는 전단사 $M \to M'$이 있고 여부피가 같다. 세 정의는 내적의 값과 여부피만으로 되어 있다.

**4의 증명.** (i) $W_1 = \{0\}$이거나 $W_2 = \{0\}$이면 분명하다. $k_1 = \dim W_1 \ge 1$, $k_2 = \dim W_2 \ge 1$이라 하고 $M_1$의 $\mathbb{Z}$-기저 $g_1, \dots, g_{k_1}$과 $M_2$의 $\mathbb{Z}$-기저 $h_1, \dots, h_{k_2}$를 잡자. $W_2 \subseteq W_1^\perp$이므로 직교 여공간의 (2)에 의해 $W_1 + W_2$의 원소를 $W_1$의 원소와 $W_2$의 원소의 합으로 쓰는 방법은 하나뿐이다. 따라서 이어 붙인 열 $g_1, \dots, g_{k_1}, h_1, \dots, h_{k_2}$는 $W_1 + W_2$의 기저이고, 이것이 $\mathbb{Z}$ 위에서 생성하는 것은 $M_1 + M_2 = N$이다. 부분격자 (1)의 (ii)에 의해 $N$은 $W_1 + W_2$의 격자이고 이 열은 그 $\mathbb{Z}$-기저이다. $x + y \in W_1$이고 $x \in M_1$, $y \in M_2$이면 합으로 쓰는 방법이 하나뿐이므로 $y = 0$이고, $N \cap W_1 = M_1$이다. $W_2$에 대해서도 같다. $g_i$와 $h_j$의 내적은 $0$이므로 이 $\mathbb{Z}$-기저에 관한 $N$의 그람 행렬은 $M_1$과 $M_2$의 그람 행렬 $A_1$, $A_2$를 대각 블록으로 하는 블록 대각행렬이다. [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (4)에 의해 그 행렬식은 $\det A_1 \det A_2$이고, 그람 (1)에 의해 여부피의 등식을 얻는다.

(ii) $x, x' \in M_1$이고 $y, y' \in M_2$이면 $\langle x + y, x' + y' \rangle = \langle x, x' \rangle + \langle y, y' \rangle$이고 $\lVert x + y \rVert^2 = \lVert x \rVert^2 + \lVert y \rVert^2$이다. 따라서 $M_1$과 $M_2$가 모두 정수 격자이면 $N$도 그렇고, 짝수 격자에 대해서도 같다. $M_1$과 $M_2$는 $N$에 포함되므로 역도 성립한다. 유니모듈러 격자에 대하여, $M_1$과 $M_2$가 유니모듈러이면 (i)에 의해 $N$의 여부피는 $1$이다. 거꾸로 $N$이 유니모듈러이면 $M_1$과 $M_2$는 정수 격자이고, (1)의 (i)에 의해(차원이 $0$이면 약속에 의해) 두 여부피의 제곱은 자연수이다. 그 곱이 $1$이므로 둘 다 $1$이다.

(iii) $W_1 = \{x \frown 0 : x \in \mathbb{R}^m\}$, $W_2 = \{0 \frown y : y \in \mathbb{R}^n\}$으로 두고, $T_1 : \mathbb{R}^m \to W_1$과 $T_2 : \mathbb{R}^n \to W_2$를 $T_1 x = x \frown 0$, $T_2 y = 0 \frown y$로 정하자. 벡터 이어 붙이기의 (4)의 (i)–(iii)에 의해 $T_1$, $T_2$는 동형사상인 직교사상이고 $W_1$과 $W_2$는 서로 직교하며 $W_1 + W_2 = \mathbb{R}^{m+n}$이다. $\mathfrak{L}_1 \frown \mathfrak{L}_2 = T_1(\mathfrak{L}_1) + T_2(\mathfrak{L}_2)$이므로, 부분격자 (3)의 (ii)와 (2), (3), (i), (ii)에서 쌍대 격자에 관한 것을 뺀 나머지를 얻는다. 쌍대 격자를 보자. $z = u \frown v \in \mathbb{R}^{m+n}$이면 $\langle x \frown y, z \rangle = \langle x, u \rangle + \langle y, v \rangle$이다. 이것이 모든 $x \in \mathfrak{L}_1$, $y \in \mathfrak{L}_2$에서 정수인 것은, $y = 0$인 경우와 $x = 0$인 경우를 보면 정확히 $u \in \mathfrak{L}_1^{*}$이고 $v \in \mathfrak{L}_2^{*}$일 때이다.

**5의 증명.** $l = \dim U$라 하자. $l = 0$이면 $N = \{0\}$, $U^\perp = \mathbb{R}^n$이고 분명하다. $l \ge 1$이라 하고 $N$의 $\mathbb{Z}$-기저 $g_1, \dots, g_l$과 그 그람 행렬 $A$를 잡자. $P$를 $U$로의 직교사영이라 하자.

$x \in M$이면 $Px \in N$임을 보인다. $g_1, \dots, g_l$이 $U$의 기저이므로 $Px = t_1 g_1 + \cdots + t_l g_l$인 실수 $t_1, \dots, t_l$이 있다. $t = (t_1, \dots, t_l) \in \mathbb{R}^l$로 두면 $At$의 $i$번째 값은 $\langle g_i, Px \rangle$이고, [[orthogonal-projection|직교사영]]의 (1)에 의해 이것은 $\langle g_i, x \rangle$이다. $g_i, x \in M$이고 $M$이 정수 격자이므로 $At \in \mathbb{Z}^l$이다. (1)의 (iii)에 의해 $A$의 성분은 정수이고 $\det A = 1$이므로, [[invertible-matrix-over-a-domain|정역 위의 가역행렬]]의 (8)에 의해 $A^{-1}$의 성분도 정수이다. 따라서 $t = A^{-1}(At) \in \mathbb{Z}^l$이고 $Px \in N$이다.

$W' = W \cap U^\perp$라 하자. $x \in M$이면 $x - Px$는 $M$의 원소이고 $U^\perp$에 들며, $M \subseteq W$이므로 $M \cap U^\perp = M \cap W'$의 원소이다. $M \cap W'$은 이산인 $M$의 부분군이므로 이산이다. $W'$이 $M$의 원소로 생성됨을 보인다. $M$의 원소로 된 $W$의 기저를 $w_1, \dots, w_k$라 하자. $z \in W'$은 $z = \alpha_1 w_1 + \cdots + \alpha_k w_k$로 쓰이고, $z \in U^\perp$이므로 $Pz = 0$이다. 따라서 $z = z - Pz$는 $M \cap W'$의 원소 $w_1 - Pw_1, \dots, w_k - Pw_k$의 일차결합이다. 곧 이 열은 $W'$을 생성하고, [[spanning-list-contains-basis|생성하는 열은 기저를 품는다]]에 의해 그 항들로 된 $W'$의 기저가 있다. 그러므로 $M \cap W'$은 $W'$의 격자이다. $x = Px + (x - Px)$이므로 $M \subseteq N + (M \cap W')$이고, 거꾸로의 포함은 분명하다. 또 $z \in W$이면 $U \subseteq W$이므로 $z - Pz \in W'$이고, 따라서 $W = U + W'$이다.

$v \in M$이고 $\lVert v \rVert = 1$이면 $N = \{mv : m \in \mathbb{Z}\}$은 $U = \operatorname{span}(v)$의 격자이고 그람 행렬의 성분은 $1$ 하나이므로 유니모듈러 격자이다. $M \cap U^\perp$는 $\langle x, v \rangle = 0$인 $x \in M$ 전체이고, 여부피의 등식은 (4)의 (i)과 $\operatorname{covol}_U(N) = 1$에서 나온다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^n$]
$\mathbb{Z}^n$의 표준기저에 관한 그람 행렬은 $I_n$입니다. (1)에 의해 $\mathbb{Z}^n$은 유니모듈러 격자이고, 대각성분이 $1$이므로 짝수 격자가 아닙니다. (5)를 $v = e_n$에 쓰면 $\mathbb{Z}^n$은 $\{me_n : m \in \mathbb{Z}\}$와 마지막 성분이 $0$인 정수점 전체의 직교합입니다.
:::

:::example[그람 행렬이 $\begin{pmatrix} 2 & 1 \\ 1 & 4 \end{pmatrix}$인 $\mathbb{R}^2$의 격자]
이 격자는 (1)에 의해 짝수 격자입니다. $\lVert x \rVert^2 = 2x_1^2 + 2x_1x_2 + 4x_2^2$이 정수에서 언제나 짝수인 것을 바로 볼 수 있습니다. 행렬식이 $7$이므로 여부피는 $\sqrt{7}$이고, 쌍대 격자에서 이 격자의 지표는 $7$입니다.
:::

:::counterexample[여부피가 $1$이지만 유니모듈러 격자가 아닌 것]
$\mathbb{R}^2$에서 $(2, 0)$, $(0, \frac{1}{2})$이 정하는 격자는 여부피가 $1$입니다. 그러나 $\lVert (0, \frac{1}{2}) \rVert^2 = \frac{1}{4}$이므로 정수 격자가 아니고, 유니모듈러 격자도 아닙니다.
:::

:::counterexample[$(1, -1, 0)$을 떼어 낼 수 없는 $\{x \in \mathbb{Z}^3 : x_1 + x_2 + x_3 = 0\}$]
이 정수 격자를 $M$, $v = (1, -1, 0)$이라 합시다. $v$와 직교하는 $M$의 원소는 $(a, a, -2a)$ 꼴입니다. $mv + (a, a, -2a)$의 셋째 성분은 짝수이므로 $(0, 1, -1)$을 이렇게 쓸 수 없습니다. (5)에서 떼어 낼 부분이 유니모듈러라는 가정을 뺄 수 없습니다. $\{mv : m \in \mathbb{Z}\}$의 여부피는 $\sqrt{2}$입니다.
:::

## 확인 질문

:::check[모든 $x \in M$에서 $\lVert x \rVert^2$이 정수이면 $M$은 정수 격자인가?]
아닙니다. (1)의 (ii)의 논법으로는 $2\langle x, y \rangle$가 정수라는 것까지만 나옵니다. 그람 행렬이 $\begin{pmatrix} 1 & \frac{1}{2} \\ \frac{1}{2} & 1 \end{pmatrix}$인 격자에서는 $\lVert x \rVert^2 = x_1^2 + x_1x_2 + x_2^2$이 언제나 정수이지만 $\mathbb{Z}$-기저의 두 원소의 내적은 $\frac{1}{2}$입니다.
:::

:::check[$\mathfrak{L}$이 정수 격자이고 $c$가 자연수이면 $c\mathfrak{L}$과 $\sqrt{2}\,\mathfrak{L}$은 어떤 격자인가?]
$c\mathfrak{L}$의 내적은 $c^2$배가 되므로 정수 격자입니다. $\sqrt{2}\,\mathfrak{L}$에서는 $\lVert \sqrt{2}x \rVert^2 = 2\lVert x \rVert^2$이 짝수이므로 짝수 격자입니다. $\mathfrak{L}$이 $\mathbb{R}^n$의 격자이면 $\sqrt{2}\,\mathfrak{L}$의 여부피는 $2^{n/2}\operatorname{covol}(\mathfrak{L})$이고, 그 제곱 $2^n \operatorname{covol}(\mathfrak{L})^2$은 $1$보다 크므로 유니모듈러 격자가 아닙니다.
:::
