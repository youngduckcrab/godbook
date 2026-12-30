---
title: 격자의 단면과 사영의 여부피
title_en: Covolumes of Sections and Projections of a Lattice
aliases: [격자의 단면과 사영, 격자의 직교사영, 격자의 층, 쌍대 격자의 원시 벡터와 층, projection of a lattice, section of a lattice, lattice hyperplanes, layers of a lattice]
kind: theorem
field: convex-geometry
msc: ["11H06"]
level: undergrad
summary: "부분공간 W 가 격자 𝔏 의 원소로 생성되면 W 의 직교 여공간으로 𝔏 을 사영한 것도 격자이고, 𝔏 의 여부피는 W 로 자른 것의 여부피와 사영한 것의 여부피의 곱이다. 쌍대 격자의 원시 벡터 w 에 수직인 초평면은 이런 W 이고, 𝔏 은 w 와의 내적이 정수인 층마다 놓이며 이웃한 층의 거리는 w 의 노름의 역수이다."
proof: full
requires: [real-function-space, matrix, matrix-product, matrix-vector-product, transpose, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, orthogonal-vectors, subspace, linear-independence, linear-combination-and-span, basis, dimension, independent-and-spanning-bounds, orthonormal-list, orthonormal-basis, orthonormal-basis-exists, orthogonal-matrix, orthogonal-projection, orthogonal-complement, properties-of-orthogonal-projection, determinant, determinant-of-product, determinant-of-transpose, determinant-and-invertibility, block-triangular-determinant, generated-submodule, lattice-in-rn, lattice-in-a-subspace, basis-adapted-to-sublattice-flag, dual-lattice]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 연습문제 3(a)–(c), chapter02-basis-reduction.tex:693–704. 4장 The dual lattice 절의 끝 문단과 연습문제 1, chapter04-dual-fourier.tex:128–136, 918–922"
    checked: original
    note: "(1)이 2장 연습문제 3 의 (b)와 (c)이고, 출처는 풀이를 싣지 않았다. (3)의 (iii)은 4장 연습문제 1 의 한 방향이고, 이웃한 초평면의 거리가 1/‖y‖ 라는 것은 4장 본문에 증명 없이 적혀 있다. 이 항목의 증명은 자른 것의 ℤ-기저를 전체의 ℤ-기저로 늘린 뒤 두 부분공간의 정규직교 기저로 행렬식을 블록 위삼각행렬로 만든다."
  - ref: hahnle-lattices-and-convex-bodies
    loc: "1장 The existence of bases 절, 안쪽의 Lemma 와 증명, chapter01-basics.tex:487–534"
    checked: original
    note: "원시 벡터 하나에 수직인 부분공간으로 격자를 사영하면 다시 격자가 된다는 것을 증명한다. dim W = 1 인 (1)의 (i)이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "2장 Theorem 2.16 b), pp.29–30, 3.1절 Theorem 3.9 의 증명, p.36"
    checked: original
    note: "직교하는 두 부분공간으로 나눌 때 한쪽으로 자른 격자와 다른 쪽으로 사영한 격자의 행렬식의 곱이 전체의 행렬식이라는 것이다. 자른 것의 기저를 전체의 기저로 늘리고, 나머지 벡터를 그 사영으로 바꾸는 행렬식이 1 인 선형사상을 쓴다. (1)의 (ii)와 같다. 정리는 내적의 값이 정수인 격자에서 진술하고, Theorem 3.9 의 증명에서 이 부분에는 그 조건이 필요하지 않다고 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathfrak{L}$은 [[lattice-in-rn|ℝⁿ 의 격자]]이다. $W$는 $\mathfrak{L}$의 원소로 생성되는 $\mathbb{R}^n$의 부분공간이고 $k = \dim W$이다. 부분공간의 격자, 그 $\mathbb{Z}$-기저와 여부피 $\operatorname{covol}_W$, "원소로 생성된다"는 [[lattice-in-a-subspace|부분공간의 격자]]의 것이다. 그 항목의 (5)에 의해 $\mathfrak{L} \cap W$는 $W$의 격자이다. $W^\perp$는 [[orthogonal-complement|직교 여공간]]의 것이고 $P = \operatorname{proj}_{W^\perp}$는 $W^\perp$로의 [[orthogonal-projection|직교사영]]이다. $x \in \mathbb{R}^n$에서 $\lVert Px \rVert$는 $x$와 $W$의 점 사이의 거리의 최솟값이므로, 이것을 $x$와 $W$의 거리라 한다. $\mathfrak{L}^{*}$는 [[dual-lattice|쌍대 격자]]이고, 원시 벡터는 [[basis-adapted-to-sublattice-flag|부분공간의 열에 맞춘 ℤ-기저]]의 것이다.

다음이 성립한다.

1. (단면과 사영)
   - (i) $P(\mathfrak{L})$은 $W^\perp$의 격자이다. $b_1, \dots, b_n$이 $\mathfrak{L}$의 $\mathbb{Z}$-기저이고 $b_1, \dots, b_k$가 $\mathfrak{L} \cap W$의 $\mathbb{Z}$-기저이면 $Pb_{k+1}, \dots, Pb_n$은 $P(\mathfrak{L})$의 $\mathbb{Z}$-기저이다.
   - (ii) 여부피는
     $$
     \begin{aligned}
     &\operatorname{covol}(\mathfrak{L}) \\
     &\quad = \operatorname{covol}_W(\mathfrak{L} \cap W) \\
     &\qquad \cdot \operatorname{covol}_{W^\perp}(P(\mathfrak{L}))
     \end{aligned}
     $$
     이다.
2. (초평면과 층) $k = n - 1$이라 하자. $P(\mathfrak{L}) = \{mp : m \in \mathbb{Z}\}$인 $0$이 아닌 $p \in W^\perp$가 있고, 그런 $p$는 부호만 빼고 하나뿐이다. $h = \lVert p \rVert$로 두자.
   - (i) $\operatorname{covol}(\mathfrak{L}) = h\, \operatorname{covol}_W(\mathfrak{L} \cap W)$이다.
   - (ii) $b \in \mathfrak{L}$이 $Pb = p$이면, 모든 $x \in \mathfrak{L}$은 $y \in \mathfrak{L} \cap W$와 $m \in \mathbb{Z}$로 $x = y + mb$로 하나뿐인 방법으로 쓰이고, $x$와 $W$의 거리는 $|m|h$이다. 특히 $h$는 $W$에 들지 않는 $\mathfrak{L}$의 원소와 $W$의 거리 가운데 최솟값이다.
3. (쌍대 격자의 원시 벡터) $w$가 $\mathfrak{L}^{*}$의 원시 벡터이고 $w^\perp = \{x \in \mathbb{R}^n : \langle x, w \rangle = 0\}$이라 하자.
   - (i) $w^\perp$는 $\mathfrak{L}$의 원소로 생성되는 $n - 1$차원 부분공간이다.
   - (ii) $\operatorname{covol}_{w^\perp}(\mathfrak{L} \cap w^\perp) = \lVert w \rVert \operatorname{covol}(\mathfrak{L})$이다.
   - (iii) $\{\langle x, w \rangle : x \in \mathfrak{L}\} = \mathbb{Z}$이다. $W = w^\perp$에 대한 (2)의 $h$는 $1/\lVert w \rVert$이다.
   - (iv) 정수 $m$마다 $E_m = \{x \in \mathbb{R}^n : \langle x, w \rangle = m\}$으로 두자. $\mathfrak{L}$의 모든 원소는 어느 하나의 $E_m$에 들고, 모든 $E_m$에는 $\mathfrak{L}$의 원소가 있다. $x \in E_m$이고 $y \in E_{m+1}$이면 $\lVert x - y \rVert \ge 1/\lVert w \rVert$이고, $x \in E_m$마다 등호가 성립하는 $y \in E_{m+1}$이 있다.
4. (초평면의 쌍대 벡터) $k = n - 1$이면 $W = w^\perp$인 $\mathfrak{L}^{*}$의 원시 벡터 $w$가 있고, 그런 $w$는 부호만 빼고 하나뿐이다.
:::

:::english
$n$ is a natural number and $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$. $W$ is a subspace of $\mathbb{R}^n$ spanned by elements of $\mathfrak{L}$ and $k = \dim W$. Lattices in a subspace, their $\mathbb{Z}$-bases and covolume $\operatorname{covol}_W$, and the phrase "spanned by elements" are as in the entry on lattices in a subspace; by (5) of that entry $\mathfrak{L} \cap W$ is a lattice in $W$. $W^\perp$ is the orthogonal complement and $P = \operatorname{proj}_{W^\perp}$ is the orthogonal projection onto $W^\perp$. For $x \in \mathbb{R}^n$, $\lVert Px \rVert$ is the minimum of the distances between $x$ and points of $W$, and is called the distance between $x$ and $W$. $\mathfrak{L}^{*}$ is the dual lattice, and primitive vectors are as in the entry on adapted bases.

The following hold.

1. (Sections and projections)
   - (i) $P(\mathfrak{L})$ is a lattice in $W^\perp$. If $b_1, \dots, b_n$ is a $\mathbb{Z}$-basis of $\mathfrak{L}$ and $b_1, \dots, b_k$ is a $\mathbb{Z}$-basis of $\mathfrak{L} \cap W$, then $Pb_{k+1}, \dots, Pb_n$ is a $\mathbb{Z}$-basis of $P(\mathfrak{L})$.
   - (ii) The covolumes satisfy
     $$
     \begin{aligned}
     &\operatorname{covol}(\mathfrak{L}) \\
     &\quad = \operatorname{covol}_W(\mathfrak{L} \cap W) \\
     &\qquad \cdot \operatorname{covol}_{W^\perp}(P(\mathfrak{L})).
     \end{aligned}
     $$
2. (Hyperplanes and layers) Let $k = n - 1$. There is a nonzero $p \in W^\perp$ with $P(\mathfrak{L}) = \{mp : m \in \mathbb{Z}\}$, and it is unique up to sign. Put $h = \lVert p \rVert$.
   - (i) $\operatorname{covol}(\mathfrak{L}) = h\, \operatorname{covol}_W(\mathfrak{L} \cap W)$.
   - (ii) If $b \in \mathfrak{L}$ satisfies $Pb = p$, then every $x \in \mathfrak{L}$ can be written in exactly one way as $x = y + mb$ with $y \in \mathfrak{L} \cap W$ and $m \in \mathbb{Z}$, and the distance between $x$ and $W$ is $|m|h$. In particular $h$ is the minimum of the distances between $W$ and the elements of $\mathfrak{L}$ not in $W$.
3. (Primitive vectors of the dual lattice) Let $w$ be a primitive vector of $\mathfrak{L}^{*}$ and $w^\perp = \{x \in \mathbb{R}^n : \langle x, w \rangle = 0\}$.
   - (i) $w^\perp$ is an $(n-1)$-dimensional subspace spanned by elements of $\mathfrak{L}$.
   - (ii) $\operatorname{covol}_{w^\perp}(\mathfrak{L} \cap w^\perp) = \lVert w \rVert \operatorname{covol}(\mathfrak{L})$.
   - (iii) $\{\langle x, w \rangle : x \in \mathfrak{L}\} = \mathbb{Z}$. For $W = w^\perp$, the number $h$ of (2) is $1/\lVert w \rVert$.
   - (iv) For each integer $m$ put $E_m = \{x \in \mathbb{R}^n : \langle x, w \rangle = m\}$. Every element of $\mathfrak{L}$ lies in exactly one $E_m$, and every $E_m$ contains an element of $\mathfrak{L}$. If $x \in E_m$ and $y \in E_{m+1}$, then $\lVert x - y \rVert \ge 1/\lVert w \rVert$, and for every $x \in E_m$ there is $y \in E_{m+1}$ with equality.
4. (The dual vector of a hyperplane) If $k = n - 1$, there is a primitive vector $w$ of $\mathfrak{L}^{*}$ with $W = w^\perp$, and it is unique up to sign.
:::

## 직관

책을 쌓아 놓은 모습을 떠올리면 됩니다. 평면 $W$ 위에 놓인 격자의 점들이 책 한 권이고, 나머지 점들은 그것을 나란히 옮긴 책들 위에 놓입니다. 기본 칸의 부피는 밑넓이와 높이의 곱이므로, 전체의 여부피는 한 층의 여부피와 층 사이의 간격의 곱입니다. (2)가 이 말이고, (1)은 $W$의 차원이 더 낮을 때 높이의 자리에 "$W$의 방향을 잊고 본 격자"의 여부피가 들어간다는 것입니다.

$W$의 방향을 잊는 사상이 $P$입니다. $W$가 격자의 원소로 생성된다는 가정이 여기서 꼭 필요합니다. 그렇지 않으면 사영한 점들이 몰려서 격자가 되지 않을 수 있습니다.

(3)은 쌍대 격자의 원소가 무엇을 재는지 말해 줍니다. 원시 벡터 $w$는 격자를 초평면으로 써는 한 가지 방법입니다. $w$가 짧을수록 층 사이가 멀고, 대신 한 층은 촘촘합니다. (4)는 격자의 점으로 뻗은 초평면이면 모두 이런 $w$로 얻는다는 것입니다.

## 증명

:::idea
$\mathfrak{L} \cap W$의 $\mathbb{Z}$-기저를 $\mathfrak{L}$의 $\mathbb{Z}$-기저로 늘립니다. $W$와 $W^\perp$의 정규직교 기저를 이어 붙인 기저로 좌표를 적으면 행렬이 블록 위삼각행렬이 되고, 두 대각 블록의 행렬식이 두 여부피입니다. (3)은 $w$를 $\mathfrak{L}^{*}$의 $\mathbb{Z}$-기저의 첫 항으로 놓고 내적에 관한 쌍대 기저를 보면 됩니다.
:::

:::hint
$u_1, \dots, u_k$가 $W$의 정규직교 기저이고 $u_{k+1}, \dots, u_n$이 $W^\perp$의 정규직교 기저일 때, $j \le k < i$이면 $\langle b_j, u_i \rangle$는 얼마입니까?
:::

:::hint
$c_1 = w, c_2, \dots, c_n$이 $\mathfrak{L}^{*}$의 $\mathbb{Z}$-기저일 때, 내적에 관한 쌍대 기저 $b_1, \dots, b_n$ 가운데 $w$와 직교하는 것은 어느 것입니까?
:::

:::proof
"부분격자 ($n$)"은 [[lattice-in-a-subspace]], "맞춘기저 ($n$)"은 [[basis-adapted-to-sublattice-flag]], "쌍대격자 ($n$)"은 [[dual-lattice]], "여공간 ($n$)"은 [[orthogonal-complement]]의 번호이다. 여공간 (3), (4)와 (6)에 의해 $P$가 정해지고 $\dim W^\perp = n - k$이며 $x - Px \in W$이다. $\lVert Px \rVert$가 거리의 최솟값이라는 것은 [[orthogonal-projection|직교사영]]의 (2)를 $W$로의 직교사영 $x - Px$에 쓴 것이다. [[properties-of-orthogonal-projection|직교사영의 성질]]의 (1)과 여공간 (5)에 의해 $Px = 0$인 것은 정확히 $x \in W$일 때이다.

**1의 증명.** $k = 0$이면 $W = \{0\}$이고 $P$는 항등사상이며 $\operatorname{covol}_W(\{0\}) = 1$이므로, 부분격자 (2)에 의해 분명하다. $k = n$이면 $W^\perp = \{0\}$이고 $P(\mathfrak{L}) = \{0\}$이며 그 여부피는 $1$이므로 역시 분명하다. $1 \le k \le n - 1$이라 하자.

맞춘기저 (2)의 (i)에 의해 $b_1, \dots, b_k$가 $\mathfrak{L} \cap W$의 $\mathbb{Z}$-기저인 $\mathfrak{L}$의 $\mathbb{Z}$-기저 $b_1, \dots, b_n$이 있다. 그런 것을 아무거나 잡고, $B$를 이것을 열로 하는 $n \times n$ 행렬이라 하자. [[orthonormal-basis-exists|정규직교 기저의 존재]]의 (3)에 의해 $W$의 정규직교 기저 $u_1, \dots, u_k$와 $W^\perp$의 정규직교 기저 $u_{k+1}, \dots, u_n$이 있다. 앞의 것과 뒤의 것은 서로 직교하므로 $u_1, \dots, u_n$은 $\mathbb{R}^n$의 정규직교 열이고, 이것을 열로 하는 행렬 $U$는 [[orthogonal-matrix|직교행렬]]의 (2)에 의해 직교행렬이다. $U^T B$의 $(i, j)$ 성분은 $\langle u_i, b_j \rangle$이다. $j \le k < i$이면 $b_j \in W$이고 $u_i \in W^\perp$이므로 이 성분은 $0$이다. 따라서
$$
U^T B = \begin{pmatrix} X & Y \\ O & Z \end{pmatrix}
$$
꼴이고 $X$는 $k \times k$, $Z$는 $(n - k) \times (n - k)$ 행렬이다. $\det U$는 $1$이거나 $-1$이므로(직교행렬의 (5)) [[block-triangular-determinant|블록 삼각행렬의 행렬식]]의 (2)에 의해
$$
|\det B| = |\det X|\,|\det Z|
$$
이다. $\det B \ne 0$이므로 $\det X \ne 0$이고 $\det Z \ne 0$이다.

$X$의 $j$번째 열은 $W$의 정규직교 기저 $u_1, \dots, u_k$에 관한 $b_j$의 좌표이다. [[orthonormal-basis|정규직교 기저]]의 (3)에 의해 $X^T X$의 $(i, j)$ 성분은 $\langle b_i, b_j \rangle$이므로 $(\det X)^2 = \det(X^T X) = \operatorname{covol}_W(\mathfrak{L} \cap W)^2$이다.

$j > k$라 하자. $b_j - Pb_j \in W$이므로 $i > k$이면 $\langle u_i, b_j \rangle = \langle u_i, Pb_j \rangle$이다. 곧 $Z$의 열은 $W^\perp$의 정규직교 기저 $u_{k+1}, \dots, u_n$에 관한 $Pb_{k+1}, \dots, Pb_n$의 좌표이다. $\det Z \ne 0$이므로 $Z$의 열은 일차독립이고([[determinant-and-invertibility|행렬식과 가역성]]의 (3)), 따라서 $Pb_{k+1}, \dots, Pb_n$도 일차독립이며 길이가 $\dim W^\perp$이므로 $W^\perp$의 기저이다([[independent-and-spanning-bounds]]의 (3)). $j \le k$이면 $Pb_j = 0$이므로
$$
\begin{aligned}
&P(\mathfrak{L}) \\
&\quad = \operatorname{span}_{\mathbb{Z}}(Pb_{k+1}, \dots, Pb_n)
\end{aligned}
$$
이다. 부분격자 (1)의 (ii)에 의해 $P(\mathfrak{L})$은 $W^\perp$의 격자이고 이 열은 그 $\mathbb{Z}$-기저이다. 이로써 (i)이 증명되었다. 위와 같이 $Z^T Z$의 $(i, j)$ 성분은 $\langle Pb_{k+i}, Pb_{k+j} \rangle$이므로 $|\det Z| = \operatorname{covol}_{W^\perp}(P(\mathfrak{L}))$이고, (ii)를 얻는다.

**2의 증명.** $\dim W^\perp = 1$이므로 (1)과 부분격자 (1)의 (i)에 의해 $P(\mathfrak{L})$에는 길이 $1$인 $\mathbb{Z}$-기저 $p$가 있고 $p \ne 0$이다. $P(\mathfrak{L}) = \{mp' : m \in \mathbb{Z}\}$이면 $p' = jp$, $p = j'p'$인 정수 $j$, $j'$이 있어 $jj' = 1$이므로 $p'$은 $p$이거나 $-p$이다.

(i) $p$를 열로 하는 행렬 $G$에서 $G^T G$는 성분이 $\langle p, p \rangle$ 하나인 행렬이므로 $\operatorname{covol}_{W^\perp}(P(\mathfrak{L})) = \lVert p \rVert = h$이다. (1)의 (ii)에 넣는다.

(ii) $x \in \mathfrak{L}$이면 $Px = mp$인 정수 $m$이 있다. $P(x - mb) = 0$이므로 $y = x - mb$는 $\mathfrak{L} \cap W$의 원소이다. $x = y + mb = y' + m'b$이면 $P$를 써서 $mp = m'p$이고 $m = m'$, $y = y'$이다. $x$와 $W$의 거리는 $\lVert Px \rVert = |m|h$이다. $x \notin W$인 것은 정확히 $m \ne 0$일 때이고 $m = 1$인 원소 $b$가 있으므로, 최솟값은 $h$이다.

**3의 증명.** 맞춘기저 (3)의 (i)에 의해 $c_1 = w$인 $\mathfrak{L}^{*}$의 $\mathbb{Z}$-기저 $c_1, \dots, c_n$이 있다. 그 내적에 관한 쌍대 기저를 $b_1, \dots, b_n$이라 하면 쌍대격자 (1)의 (ii)와 (3)에 의해 이것은 $(\mathfrak{L}^{*})^{*} = \mathfrak{L}$의 $\mathbb{Z}$-기저이다. $\langle b_1, w \rangle = 1$이고 $i \ge 2$이면 $\langle b_i, w \rangle = 0$이다.

(i) $w \ne 0$이므로 $w^\perp = \operatorname{span}(w)^\perp$의 차원은 여공간 (4)에 의해 $n - 1$이다. $b_2, \dots, b_n$은 $w^\perp$에 드는 길이 $n - 1$인 일차독립인 열이므로 $w^\perp$의 기저이고 $\mathfrak{L}$의 원소로 되어 있다.

(iii) $x = m_1 b_1 + \cdots + m_n b_n$($m_i \in \mathbb{Z}$)이면 $\langle x, w \rangle = m_1$이고, $m_1$은 모든 정수가 될 수 있다. $W = w^\perp$이면 여공간 (5)에 의해 $W^\perp = \operatorname{span}(w)$이므로 직교사영의 (3)에 의해 모든 $x \in \mathbb{R}^n$에서
$$
Px = \frac{\langle x, w \rangle}{\lVert w \rVert^2}\, w
$$
이다. 따라서 $P(\mathfrak{L}) = \{m \lVert w \rVert^{-2} w : m \in \mathbb{Z}\}$이고 $h = \lVert w \rVert^{-2} \lVert w \rVert = 1/\lVert w \rVert$이다.

(ii) (2)의 (i)에 $h = 1/\lVert w \rVert$를 넣는다.

(iv) 첫 문장은 (iii)이다. $x \in E_m$이고 $y \in E_{m+1}$이면 $1 = \langle y - x, w \rangle \le \lVert y - x \rVert \lVert w \rVert$이다([[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)). $x \in E_m$이면 $y = x + \lVert w \rVert^{-2}w$는 $E_{m+1}$에 들고 $\lVert x - y \rVert = 1/\lVert w \rVert$이다.

**4의 증명.** $\mathfrak{L} \cap W$의 $\mathbb{Z}$-기저를 $\mathfrak{L}$의 $\mathbb{Z}$-기저 $b_1, \dots, b_n$으로 늘려 $b_1, \dots, b_{n-1}$이 $\mathfrak{L} \cap W$의 $\mathbb{Z}$-기저가 되게 하고(맞춘기저 (2)의 (i)), 그 내적에 관한 쌍대 기저의 마지막 항을 $w$라 하자. $w$는 $\mathfrak{L}^{*}$의 $\mathbb{Z}$-기저의 한 항이고, 항의 차례를 바꾼 열도 $\mathbb{Z}$-기저이므로 맞춘기저 (3)의 (i)에 의해 원시 벡터이다. $b_1, \dots, b_{n-1}$은 $W$의 기저이고 모두 $w$와 직교하므로 $W \subseteq w^\perp$이다. 두 부분공간의 차원이 모두 $n - 1$이므로 $W = w^\perp$이다.

$w'$도 $\mathfrak{L}^{*}$의 원시 벡터이고 $w'^\perp = W$이면 여공간 (5)에 의해 $\operatorname{span}(w') = W^\perp = \operatorname{span}(w)$이다. 맞춘기저 (3)의 (i)에 의해 $\{mw : m \in \mathbb{Z}\} = \mathfrak{L}^{*} \cap W^\perp = \{mw' : m \in \mathbb{Z}\}$이므로, (2)의 증명에서와 같이 $w'$은 $w$이거나 $-w$이다.
:::

## 예시와 반례

:::example[$\mathbb{Z}^3$을 $(1, 2, 2)$에 수직인 층으로 썰기]
$\mathbb{Z}^3$의 쌍대 격자는 $\mathbb{Z}^3$ 자신이고 $w = (1, 2, 2)$는 그 원시 벡터입니다. $\lVert w \rVert = 3$이므로 (3)에 의해 평면 $x_1 + 2x_2 + 2x_3 = 0$ 위의 정수점이 만드는 격자의 여부피는 $3$이고, $x_1 + 2x_2 + 2x_3 = m$인 평면들 사이의 간격은 $\frac{1}{3}$입니다. 두 수의 곱은 $\mathbb{Z}^3$의 여부피 $1$입니다.
:::

:::example[한 벡터를 따라 사영하기]
$\mathfrak{L}$이 $(2, 0)$, $(1, 3)$으로 정해지는 $\mathbb{R}^2$의 격자이고 $W = \operatorname{span}((1, 0))$이라 합시다. $\mathfrak{L} \cap W$의 $\mathbb{Z}$-기저는 $(2, 0)$이고 $P(\mathfrak{L}) = \{(0, 3m) : m \in \mathbb{Z}\}$입니다. 여부피는 $2$와 $3$이고 곱은 $\operatorname{covol}(\mathfrak{L}) = 6$입니다. $(0, 3)$은 $P(\mathfrak{L})$의 원소이지만 $\mathfrak{L}$의 원소가 아닙니다. 사영한 격자는 $\mathfrak{L} \cap W^\perp$와 다릅니다. $\mathfrak{L} \cap W^\perp$의 $\mathbb{Z}$-기저는 $(0, 6)$입니다.
:::

:::counterexample[격자가 되지 않는 사영]
$W = \operatorname{span}((1, -\sqrt{2}))$는 $\mathbb{Z}^2$의 원소로 생성되지 않습니다. $W^\perp = \operatorname{span}((\sqrt{2}, 1))$이고, $u = \frac{1}{\sqrt{3}}(\sqrt{2}, 1)$로 두면 $x \in \mathbb{Z}^2$에서 $Px = \frac{1}{\sqrt{3}}(x_1\sqrt{2} + x_2)u$입니다. $x_1\sqrt{2} + x_2$는 $(\sqrt{2} - 1)^m$($m$은 자연수)을 모두 값으로 가지고 이 수들은 $0$으로 다가가므로, $P(\mathbb{Z}^2)$는 이산이 아니고 $W^\perp$의 격자가 아닙니다.
:::

## 확인 질문

:::check[$w \in \mathfrak{L}^{*}$가 원시 벡터가 아니고 $0$이 아니면 (3)은 어떻게 바뀌는가?]
$w = mv$이고 $m \ge 2$, $v$는 원시 벡터입니다. $w^\perp = v^\perp$이므로 (i)은 그대로입니다. 그러나 $\langle x, w \rangle = m \langle x, v \rangle$이므로 $\mathfrak{L}$의 원소는 $m$의 배수인 층에만 놓이고, 단면의 여부피는 $\lVert w \rVert \operatorname{covol}(\mathfrak{L})$이 아니라 그 $\frac{1}{m}$배입니다.
:::

:::check[$n = 1$이면 (3)은 무슨 말인가?]
$\mathfrak{L} = \{mte_1 : m \in \mathbb{Z}\}$($t > 0$)이면 $\mathfrak{L}^{*}$의 원시 벡터는 $\pm t^{-1}e_1$입니다. $w^\perp = \{0\}$이고 그 격자의 여부피는 $1$로 약속했으므로 (ii)는 $1 = t^{-1} \cdot t$입니다. (iii)의 간격 $1/\lVert w \rVert$는 $t$입니다.
:::
