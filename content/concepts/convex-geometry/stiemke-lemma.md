---
title: 슈팀케의 보조정리
title_en: Stiemke's Lemma
aliases: [슈팀케 정리, 슈팀케의 양자택일 정리, Stiemke lemma, Stiemke theorem]
kind: lemma
field: convex-geometry
msc: ["15A39", "52A20"]
level: undergrad
summary: k × l 행렬 A 에 대하여, Aᵀy = 0 이고 모든 성분이 양수인 y 가 있거나 Ax 의 성분이 모두 0 이상이고 모두 0 은 아닌 x 가 있으며, 둘이 함께 성립하지는 않는다. 파르카스 보조정리를 한 번 써서 증명하고, 같은 내용을 ℝᵏ 의 부분공간과 그 직교 여공간의 말로도 적는다.
requires: [real-number-arithmetic, order-properties-of-reals, finite-sum-of-vectors, linear-combination-and-span, dimension, dimension-of-subspace, subspace, matrix, matrix-vector-product, transpose, standard-basis, standard-inner-product, orthogonal-complement, rn-identifications-and-concatenation, componentwise-order-on-rn, polyhedron, farkas-lemma, gordan-theorem, matrix-game]
proof: full
sources:
  - ref: von-stengel-zero-sum-lp-duality
    loc: "5 The theorems of Stiemke and Loomis, Theorem 3, 식 (23), p.10 (증명은 p.11)"
    checked: original
    note: "출처의 Theorem 3 은 yᵀA 의 성분이 모두 0 이상이고 모두 0 은 아닌 y 가 없는 것과 Ax = 0 이고 x > 0 인 x 가 있는 것이 같다는 것이다. A 를 Aᵀ 로 바꾸어 읽으면 이 항목의 (1)이다. 출처의 증명은 행공간과 영공간이 서로의 직교 여공간이라는 것(식 (25))과 열의 개수에 관한 귀납법을 쓴다. 이 항목의 증명은 파르카스 보조정리를 쓴다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "MartingalePricingDiscreteModels.pdf, 1.2 Pricing in Single-Period Models, Theorem 3, p.5 (증명은 pp.5–6)"
    checked: original
    note: "출처의 Theorem 3 은 Ax ≥ 0 인 x 가 모두 Ax = 0 이면 Aᵀy = 0 이고 y > 0 인 y 가 있다는 것, 곧 (1)에서 (나)가 아니면 (가)라는 쪽이다. 출처는 성분마다 선형계획 문제를 하나씩 두고 그 쌍대 문제에서 얻은 벡터들을 더한다. 이 항목은 부등식을 하나로 모아 파르카스 보조정리를 한 번만 쓴다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Pricing/Duality/ConvexSeparation.lean, exists_pos_dual_of_disjoint_stdSimplex (52–55줄)"
    checked: original
    note: "성분이 0 이상이고 합이 1 인 벡터를 갖지 않는 부분공간에는 그것에 수직인 양의 벡터가 있다는 정리이다. (2)에서 (나)가 아니면 (가)라는 쪽에 해당한다. 출처는 볼록집합의 분리로 증명한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$k$, $l$이 자연수라 하자. $A^T$는 [[transpose|전치행렬]], $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]]이고, 벡터 사이의 $\le$와 $<$는 [[componentwise-order-on-rn|ℝⁿ 의 성분별 순서]]의 것이며 영벡터는 $0$으로 쓴다. 특히 $y > 0$은 $y$의 모든 성분이 양수라는 뜻이다. $\mathbf{1}_k$는 모든 성분이 $1$인 $\mathbb{R}^k$의 벡터([[matrix-game|행렬 게임과 혼합 전략]])이고, $E^\perp$는 [[orthogonal-complement|직교 여공간]]이다.

1. (행렬의 꼴) $A$가 $k \times l$ [[matrix|행렬]]이라 하자. 다음 둘 가운데 정확히 하나가 성립한다.
   - (가) $A^T y = 0$이고 $y > 0$인 $y \in \mathbb{R}^k$가 있다.
   - (나) $Ax \ge 0$이고 $Ax \ne 0$인 $x \in \mathbb{R}^l$이 있다.
2. (부분공간의 꼴) $E$가 $\mathbb{R}^k$의 [[subspace|부분공간]]이라 하자. 다음 둘 가운데 정확히 하나가 성립한다.
   - (가) $y > 0$인 $y \in E^\perp$가 있다.
   - (나) $z \ge 0$이고 $z \ne 0$인 $z \in E$가 있다.
3. (크기를 맞추기) (1)의 (가)나 (2)의 (가)가 성립하면, 거기서 $y$를 $\langle \mathbf{1}_k, y \rangle = y_1 + \cdots + y_k = 1$이 되게 잡을 수 있다.
:::

:::english
Let $k$, $l$ be natural numbers. $A^T$ is the transpose, $\langle \cdot, \cdot \rangle$ the standard inner product, $\le$ and $<$ between vectors refer to the componentwise order, and $0$ also denotes the zero vector. In particular $y > 0$ means that every component of $y$ is positive. $\mathbf{1}_k$ is the vector of $\mathbb{R}^k$ all of whose components are $1$, and $E^\perp$ is the orthogonal complement.

1. (Matrix form) Let $A$ be a $k \times l$ matrix. Exactly one of the following holds.
   - (a) There is $y \in \mathbb{R}^k$ with $A^T y = 0$ and $y > 0$.
   - (b) There is $x \in \mathbb{R}^l$ with $Ax \ge 0$ and $Ax \ne 0$.
2. (Subspace form) Let $E$ be a subspace of $\mathbb{R}^k$. Exactly one of the following holds.
   - (a) There is $y \in E^\perp$ with $y > 0$.
   - (b) There is $z \in E$ with $z \ge 0$ and $z \ne 0$.
3. (Normalization) If (a) of (1) or (a) of (2) holds, then $y$ there can be chosen with $\langle \mathbf{1}_k, y \rangle = y_1 + \cdots + y_k = 1$.
:::

## 직관

$\mathbb{R}^k$에서 성분이 모두 $0$ 이상인 벡터들은 원점을 꼭짓점으로 하는 모퉁이를 이룹니다. $k = 2$이면 축을 포함한 제$1$사분면입니다. 원점을 지나는 직선이나 평면 $E$가 이 모퉁이와 원점 말고 다른 점에서도 만나면 (나)입니다. 만나지 않으면 $E$에 수직이면서 모퉁이의 안쪽을 가리키는 화살표가 있다는 것이 (가)입니다. $k = 2$에서 $E$가 기울기가 음수인 직선이면 그 직선에 수직인 방향 가운데 제$1$사분면 안쪽을 가리키는 것이 있습니다.

두 조건이 함께 성립하지 않는 것은 내적 하나로 보입니다. 모든 성분이 양수인 $y$와 $0$ 이상이고 $0$이 아닌 $z$의 내적은 양수이므로 둘은 수직일 수 없습니다.

[[gordan-theorem|고르당 정리]]의 (1)을 $A^T$에 쓴 것과 견주어 보면 엄격한 부등호의 자리가 다릅니다. 고르당 정리는 "$A^T y = 0$, $y \ge 0$, $y \ne 0$인 $y$가 있다"와 "$Ax > 0$인 $x$가 있다"를 맞세우고, 이 보조정리는 $y > 0$과 "$Ax \ge 0$, $Ax \ne 0$"을 맞세웁니다. 한쪽을 세게 하면 다른 쪽이 약해집니다.

## 증명

:::idea
(나)의 $x$는 양수를 곱해도 (나)를 만족하므로 "$Ax \ne 0$"을 "$Ax$의 성분의 합이 $1$ 이상이다"로 바꿀 수 있다. 그러면 (나)는 일차부등식계의 해가 있다는 말이 되고, 해가 없으면 파르카스 보조정리가 증거를 준다. 성분의 합에 관한 부등식에 곱해지는 수 $t$가 양수라는 것이 $y$의 모든 성분을 양수로 만든다.
:::

:::hint
$Ax \ge 0$이고 $Ax$의 성분의 합이 $1$ 이상이라는 것을 $Bx \le b$의 꼴로 적어 보세요. 마지막 행은 $-A^T\mathbf{1}_k$입니다.
:::

:::hint
파르카스 보조정리의 (1)의 (나)가 주는 벡터를 $y' \frown te_1$로 나누어 쓰면 $y' \ge 0$이고 $t > 0$입니다. $y' + t\mathbf{1}_k$를 보세요.
:::

:::proof
성분별 순서의 번호를 "순서의 (5)"처럼 쓴다.

**(1)의 증명.** 둘이 함께 성립한다고 하자. [[standard-inner-product|표준내적]]의 (4)와 순서의 (5)의 (ii)에 의해
$$
0 = \langle x, A^T y \rangle = \langle Ax, y \rangle > 0
$$
이므로 모순이다.

(나)가 성립하지 않는다고 하자. $a = A^T\mathbf{1}_k \in \mathbb{R}^l$로 두면 표준내적의 (4)에 의해 모든 $x \in \mathbb{R}^l$에서 $\langle a, x \rangle = \langle \mathbf{1}_k, Ax \rangle$, 곧 $Ax$의 성분의 합이다. [[polyhedron|쌓은 행렬]] $B = \begin{pmatrix} -A \\ -a \end{pmatrix}$와 $b = 0 \frown (-1)e_1 \in \mathbb{R}^{k+1}$에 대하여 $Bx \le b$인 $x \in \mathbb{R}^l$은 없다. 그런 $x$가 있으면 [[polyhedron|다면체]]의 (2)의 (ii)에 의해 $-Ax \le 0$이고 $-\langle a, x \rangle \le -1$이므로, $Ax \ge 0$이고 $Ax$의 성분의 합은 $1$ 이상이다. 그러면 $Ax \ne 0$이므로 (나)가 성립하게 된다.

따라서 [[farkas-lemma|파르카스 보조정리]]의 (1)에 의해 $w \ge 0$, $B^T w = 0$, $\langle b, w \rangle < 0$인 $w \in \mathbb{R}^{k+1}$이 있다. $w = y' \frown te_1$ ($y' \in \mathbb{R}^k$, $t \in \mathbb{R}$)로 쓰면 $y' \ge 0$이고(순서의 (7)) $\langle b, w \rangle = -t < 0$이므로 $t > 0$이다. 다면체의 (1)의 (iv)에 의해
$$
\begin{aligned}
0 = B^T w &= -A^T y' - ta \\
&= -A^T(y' + t\mathbf{1}_k)
\end{aligned}
$$
이다. $y = y' + t\mathbf{1}_k$로 두면 $A^T y = 0$이다. $t\mathbf{1}_k > 0$이고 $y' \ge 0$이므로 순서의 (2)의 (iv)에 의해 $y > 0$이다. 곧 (가)가 성립한다.

**(2)의 증명.** [[dimension-of-subspace|부분공간의 차원]]의 (1)에 의해 $E$는 [[dimension|유한차원]]이므로 $E$를 [[linear-combination-and-span|생성]]하는 $E$의 벡터의 열이 있다. 이 열이 빈 열이면 $E = \{0\}$이고, 이때는 항이 $0$ 하나인 열도 $E$를 생성한다. 따라서 길이 $l \ge 1$인 열 $u_1, \dots, u_l$로 $E = \operatorname{span}(u_1, \dots, u_l)$이라 할 수 있다. $i$번째 열이 $u_i$인 $k \times l$ 행렬을 $A$라 하자.

[[matrix-vector-product|행렬과 벡터의 곱]]의 (6)에 의해 $E = \{Ax : x \in \mathbb{R}^l\}$이므로 (2)의 (나)는 (1)의 (나)와 같은 말이다. 표준내적의 (3)에 의해 $A^T y$의 $i$번째 성분은 $\langle u_i, y \rangle$이므로, $A^T y = 0$인 것은 정확히 모든 $i$에서 $\langle u_i, y \rangle = 0$일 때이고, [[orthogonal-complement|직교 여공간]]의 (1)에 의해 이것은 $y \in E^\perp$와 같은 말이다. 따라서 (2)의 (가)는 (1)의 (가)와 같은 말이고, (1)에서 (2)가 나온다.

**(3)의 증명.** $y > 0$이면 $\sigma = \langle \mathbf{1}_k, y \rangle$는 양수의 합이므로 양수이다. $y' = \sigma^{-1}y$로 두면 $y' > 0$이고 $\langle \mathbf{1}_k, y' \rangle = 1$이다. $A^T y = 0$이면 $A^T y' = 0$이고, $E^\perp$는 부분공간이므로(직교 여공간의 (1)) $y \in E^\perp$이면 $y' \in E^\perp$이다.
:::

## 예시와 반례

:::example[한 행이 다른 행의 음수배인 행렬]
$A = \begin{pmatrix} 1 & -2 \\ -2 & 4 \end{pmatrix}$이면 $Ax = (x_1 - 2x_2)(1, -2)$입니다. 두 성분의 부호가 반대이거나 둘 다 $0$이므로 (나)를 만족하는 $x$는 없습니다. $y = (2, 1)$은
$$
\begin{aligned}
A^T y &= (2 - 2, -4 + 4) \\
&= (0, 0)
\end{aligned}
$$
이므로 (가)를 만족합니다. 성분의 합이 $1$이 되게 줄이면 $(\frac{2}{3}, \frac{1}{3})$입니다.
:::

:::example[$\mathbb{R}^3$의 평면]
$E = \{z \in \mathbb{R}^3 : z_1 + 2z_2 + 5z_3 = 0\}$이면 $(1, 2, 5) \in E^\perp$이므로 (2)의 (가)가 성립하고, $E$의 벡터 가운데 성분이 모두 $0$ 이상인 것은 $0$뿐입니다. $E = \{z \in \mathbb{R}^3 : z_1 + 2z_2 - 5z_3 = 0\}$이면 $(5, 0, 1) \in E$이므로 (나)가 성립합니다. 이때 $E^\perp$의 벡터는 $(1, 2, -5)$의 실수배이므로 모든 성분이 양수인 것이 없습니다.
:::

:::counterexample[(가)의 $y > 0$을 약하게 바꾼 경우]
$A = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$이면 $x = e_1 \in \mathbb{R}^1$에서 $Ax = (0, 1)$이므로 (나)가 성립합니다. 그런데 $y = (1, 0)$은 $A^T y = 0$, $y \ge 0$, $y \ne 0$을 만족합니다. (가)에서 $y > 0$을 "$y \ge 0$이고 $y \ne 0$"으로 바꾸면 두 조건이 함께 성립할 수 있습니다.
:::

## 확인 질문

:::check[$k = 1$이면 (1)은 무엇을 말합니까?]
$A$의 행이 $r \in \mathbb{R}^l$ 하나입니다. (가)는 $y_1 > 0$이고 $y_1 r = 0$이라는 것이므로 $r = 0$과 같습니다. (나)는 $\langle r, x \rangle > 0$인 $x$가 있다는 것이고, $r \ne 0$이면 $x = r$이 그런 벡터입니다. 따라서 정확히 하나가 성립합니다.
:::

:::check[$E = \mathbb{R}^k$일 때와 $E = \{0\}$일 때 (2)의 어느 쪽이 성립합니까?]
$E = \mathbb{R}^k$이면 $e_1 \in E$이므로 (나)입니다. $E^\perp = \{0\}$에는 모든 성분이 양수인 벡터가 없습니다. $E = \{0\}$이면 $E^\perp = \mathbb{R}^k$이므로 $y = \mathbf{1}_k$로 (가)가 성립하고, $E$에는 $0$이 아닌 벡터가 없습니다.
:::
