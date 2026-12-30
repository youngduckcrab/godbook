---
title: 쌍대 격자
title_en: Dual Lattice
aliases: [격자의 쌍대, 내적에 관한 쌍대 기저, 역격자, dual lattice, reciprocal lattice, polar lattice, dual basis of a lattice]
kind: definition
field: convex-geometry
msc: ["11H06"]
level: undergrad
summary: "ℝⁿ 의 격자의 모든 원소와의 내적이 정수인 벡터를 모은 것이 쌍대 격자이다. 그것이 다시 격자이고 ℤ-기저가 전치행렬의 역행렬의 열이라는 것, 여부피가 역수라는 것, 두 번 쌍대를 취하면 처음으로 돌아온다는 것, 선형사상과 부분격자를 어떻게 따르는지를 증명한다."
proof: full
requires: [real-function-space, matrix, matrix-product, matrix-vector-product, transpose, invertible-matrix, inverse-matrix-properties, matrix-of-a-linear-map, invertible-linear-maps, standard-inner-product, orthogonal-matrix, determinant, determinant-of-product, determinant-of-transpose, determinant-and-invertibility, subgroup, lagrange-theorem, lattice-in-rn]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 The dual lattice 절의 정의와 Lemma, Corollary, chapter04-dual-fourier.tex:48–126, 연습문제 2, chapter04-dual-fourier.tex:924"
    checked: original
    note: "정의와 (1)–(4)의 근거이다. Corollary 의 증명은 연습문제 2 로 남아 있어 이 항목이 적었다. 배율은 α > 0 에서 말하는데 이 항목은 0 이 아닌 실수로 넓혔다."
  - ref: peikert-lattices-in-cryptography
    loc: "9강 Definitions 소절의 쌍대 격자의 정의, src/lec09 - Fourier, Gaussians.tex:88–97, Properties of the Dual Lattice 소절의 앞의 세 Claim, src/lec09 - Fourier, Gaussians.tex:107–143"
    checked: original
    note: "Bᵀ 의 역행렬이 쌍대 격자의 기저라는 것과 두 번 쌍대, 행렬식의 역수를 증명한다."
  - ref: schulze-pillot-quadratic-forms
    loc: "1.6절 Lattices and their duals, Definition 1.58 (p.21), Lemma 1.64 (p.22)"
    checked: original
    note: "정역 위의 격자에서 쌍대 격자를 정하고, 두 번 쌍대를 취하면 처음 격자가 된다는 것, 포함관계가 뒤집힌다는 것, 행렬식이 역수가 된다는 것을 적는다. 차례로 (3), (5)의 첫 문장, (2)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $\mathfrak{L}$은 [[lattice-in-rn|ℝⁿ 의 격자]]이다. $\mathbb{Z}$-기저와 여부피 $\operatorname{covol}$은 그 항목의 것이고, 내적은 [[standard-inner-product|표준내적]]이다. 행렬 $A$가 정하는 선형사상 $T_A$는 [[matrix-vector-product|행렬과 벡터의 곱]], $A^T$는 [[transpose|전치행렬]], 역행렬은 [[invertible-matrix|가역행렬과 역행렬]], 직교행렬은 [[orthogonal-matrix|직교행렬]], 지표는 [[lagrange-theorem|라그랑주 정리]]의 것이다.

**쌍대 격자.** 집합
$$
\begin{aligned}
\mathfrak{L}^{*} = \{y \in \mathbb{R}^n :\ &\text{모든 } x \in \mathfrak{L} \text{에서} \\
&\langle x, y \rangle \in \mathbb{Z}\}
\end{aligned}
$$
를 $\mathfrak{L}$의 **쌍대 격자**(dual lattice)라 한다. 아래 (1)에 의해 이것은 $\mathbb{R}^n$의 격자이다.

다음이 성립한다. $b_1, \dots, b_n$은 $\mathfrak{L}$의 $\mathbb{Z}$-기저이고 $B$는 $k$번째 열이 $b_k$인 $n \times n$ 행렬이다.

1. (내적에 관한 쌍대 기저) $C = (B^T)^{-1}$로 두고 그 열을 $c_1, \dots, c_n$이라 하자.
   - (i) 모든 $i$, $j$에서 $\langle b_i, c_j \rangle$는 $i = j$이면 $1$, $i \ne j$이면 $0$이다. 이 조건을 만족하는 $\mathbb{R}^n$의 벡터의 열 $c_1, \dots, c_n$은 하나뿐이다. 이 열을 $b_1, \dots, b_n$의 **내적에 관한 쌍대 기저**라 한다.
   - (ii) $\mathfrak{L}^{*} = T_C(\mathbb{Z}^n)$이다. 따라서 $\mathfrak{L}^{*}$는 $\mathbb{R}^n$의 격자이고 $c_1, \dots, c_n$은 그 $\mathbb{Z}$-기저이다.
   - (iii) 모든 $x \in \mathbb{R}^n$에서 $x = \langle x, c_1 \rangle b_1 + \cdots + \langle x, c_n \rangle b_n$이고 $x = \langle x, b_1 \rangle c_1 + \cdots + \langle x, b_n \rangle c_n$이다.
2. (여부피) $\operatorname{covol}(\mathfrak{L}^{*}) \operatorname{covol}(\mathfrak{L}) = 1$이다.
3. (두 번 쌍대) $(\mathfrak{L}^{*})^{*} = \mathfrak{L}$이고, $c_1, \dots, c_n$의 내적에 관한 쌍대 기저는 $b_1, \dots, b_n$이다.
4. (선형사상)
   - (i) $A$가 가역인 $n \times n$ 행렬이면 $T_A(\mathfrak{L})^{*} = T_{(A^T)^{-1}}(\mathfrak{L}^{*})$이다.
   - (ii) $U$가 직교행렬이면 $T_U(\mathfrak{L})^{*} = T_U(\mathfrak{L}^{*})$이다.
   - (iii) $c$가 $0$이 아닌 실수이면 $(c\mathfrak{L})^{*} = c^{-1}\mathfrak{L}^{*}$이다.
5. (부분격자) $\mathfrak{L}'$도 $\mathbb{R}^n$의 격자라 하자. $\mathfrak{L}' \subseteq \mathfrak{L}$인 것은 정확히 $\mathfrak{L}^{*} \subseteq \mathfrak{L}'^{*}$일 때이다. 그때 $\mathfrak{L}$에서 $\mathfrak{L}'$의 지표와 $\mathfrak{L}'^{*}$에서 $\mathfrak{L}^{*}$의 지표는 유한하고 $[\mathfrak{L}'^{*} : \mathfrak{L}^{*}] = [\mathfrak{L} : \mathfrak{L}']$이다.
:::

:::english
$n$ is a natural number and $\mathfrak{L}$ is a lattice in $\mathbb{R}^n$. $\mathbb{Z}$-bases and the covolume are as in the entry on lattices, and the inner product is the standard one. The linear map $T_A$ of a matrix $A$, transposes, inverse matrices, orthogonal matrices and the index of a subgroup are as in the corresponding entries.

**Dual lattice.** The set
$$
\begin{aligned}
\mathfrak{L}^{*} = \{y \in \mathbb{R}^n :\ &\langle x, y \rangle \in \mathbb{Z} \\
&\text{for all } x \in \mathfrak{L}\}
\end{aligned}
$$
is the **dual lattice** of $\mathfrak{L}$. By (1) below it is a lattice in $\mathbb{R}^n$.

The following hold, where $b_1, \dots, b_n$ is a $\mathbb{Z}$-basis of $\mathfrak{L}$ and $B$ is the $n \times n$ matrix with $k$-th column $b_k$.

1. (Dual basis with respect to the inner product) Put $C = (B^T)^{-1}$ and let $c_1, \dots, c_n$ be its columns.
   - (i) For all $i$, $j$, $\langle b_i, c_j \rangle$ is $1$ if $i = j$ and $0$ if $i \ne j$. There is only one sequence $c_1, \dots, c_n$ of vectors of $\mathbb{R}^n$ with this property; it is called the **dual basis of $b_1, \dots, b_n$ with respect to the inner product**.
   - (ii) $\mathfrak{L}^{*} = T_C(\mathbb{Z}^n)$. Hence $\mathfrak{L}^{*}$ is a lattice in $\mathbb{R}^n$ and $c_1, \dots, c_n$ is a $\mathbb{Z}$-basis of it.
   - (iii) For every $x \in \mathbb{R}^n$, $x = \langle x, c_1 \rangle b_1 + \cdots + \langle x, c_n \rangle b_n$ and $x = \langle x, b_1 \rangle c_1 + \cdots + \langle x, b_n \rangle c_n$.
2. (Covolume) $\operatorname{covol}(\mathfrak{L}^{*}) \operatorname{covol}(\mathfrak{L}) = 1$.
3. (Double dual) $(\mathfrak{L}^{*})^{*} = \mathfrak{L}$, and the dual basis of $c_1, \dots, c_n$ with respect to the inner product is $b_1, \dots, b_n$.
4. (Linear maps)
   - (i) If $A$ is an invertible $n \times n$ matrix, then $T_A(\mathfrak{L})^{*} = T_{(A^T)^{-1}}(\mathfrak{L}^{*})$.
   - (ii) If $U$ is an orthogonal matrix, then $T_U(\mathfrak{L})^{*} = T_U(\mathfrak{L}^{*})$.
   - (iii) If $c$ is a nonzero real number, then $(c\mathfrak{L})^{*} = c^{-1}\mathfrak{L}^{*}$.
5. (Sublattices) Let $\mathfrak{L}'$ be another lattice in $\mathbb{R}^n$. Then $\mathfrak{L}' \subseteq \mathfrak{L}$ if and only if $\mathfrak{L}^{*} \subseteq \mathfrak{L}'^{*}$. In that case the index of $\mathfrak{L}'$ in $\mathfrak{L}$ and the index of $\mathfrak{L}^{*}$ in $\mathfrak{L}'^{*}$ are finite and $[\mathfrak{L}'^{*} : \mathfrak{L}^{*}] = [\mathfrak{L} : \mathfrak{L}']$.
:::

## 직관

$0$이 아닌 벡터 $y$를 하나 고르면 $\langle x, y \rangle$의 값에 따라 공간이 서로 평행한 층으로 나뉩니다. $y$가 쌍대 격자에 든다는 것은 $\mathfrak{L}$의 모든 점이 값이 정수인 층 위에만 놓인다는 말입니다. $y$가 길면 이웃한 층이 가깝고, 짧으면 멉니다. 그래서 $\mathfrak{L}$을 모든 방향으로 $c$배 촘촘하게 하면 쌍대 격자는 $c$배 성기게 됩니다. (2)의 여부피가 역수라는 것이 이 관계를 가장 간단하게 적은 것입니다.

$\mathbb{Z}$-기저 $b_1, \dots, b_n$만 살피면 모든 원소를 살핀 것과 같으므로, $y$의 조건은 $\langle b_1, y \rangle, \dots, \langle b_n, y \rangle$가 정수라는 $n$개의 조건입니다. 이 $n$개의 수를 좌표로 삼는 기저가 $c_1, \dots, c_n$입니다.

[[dual-space|쌍대공간과 쌍대기저]]의 쌍대기저는 벡터가 아니라 선형 범함수의 열입니다. $c_j$는 $x$를 $\langle x, c_j \rangle$로 보내는 범함수가 그 쌍대기저의 $j$번째 항이 되는 벡터입니다. 그 항목에서처럼 $c_j$는 $b_j$ 하나가 아니라 $b_1, \dots, b_n$ 전체로 정해집니다.

## 증명

:::idea
$B^T C = I_n$이라는 등식 하나를 성분으로 읽으면 (1)이고, 행렬식을 취하면 (2), 전치를 취하면 (3)입니다. (5)는 (3)과 여부피의 비로 얻습니다.
:::

:::hint
$B^T C$의 $(i, j)$ 성분은 어떤 내적입니까?
:::

:::hint
$y$를 $c_1, \dots, c_n$으로 쓸 때의 계수를 $b_i$와의 내적으로 구해 보십시오.
:::

:::proof
"격자 ($n$)"은 [[lattice-in-rn]]의 번호이다. 격자 (1)의 (ii)에 의해 $b_1, \dots, b_n$은 $\mathbb{R}^n$의 기저이고 $\det B \ne 0$이므로 $B$는 가역이고([[determinant-and-invertibility|행렬식과 가역성]]의 (1)), [[inverse-matrix-properties|역행렬의 성질]]의 (4)에 의해 $B^T$도 가역이며 $C = (B^T)^{-1} = (B^{-1})^T$이다.

**1의 증명.** (i) [[standard-inner-product|표준내적]]의 (5)에 의해, 열이 $c_1, \dots, c_n$인 $n \times n$ 행렬 $C'$에 대하여 $B^T C'$의 $(i, j)$ 성분은 $\langle b_i, c_j \rangle$이다. 따라서 진술의 조건은 $B^T C' = I_n$이라는 것이고, $B^T$가 가역이므로 이것은 $C' = (B^T)^{-1}$과 같은 말이다.

(iii) $C^T = B^{-1}$이므로 $x = B(C^T x)$이고, 같은 항목의 (3)에 의해 $C^T x$의 $j$번째 값은 $\langle c_j, x \rangle$이다. 이것이 첫째 등식이다. $x = C(B^T x)$이고 $B^T x$의 $j$번째 값이 $\langle b_j, x \rangle$이므로 둘째 등식을 얻는다.

(ii) $y \in \mathbb{R}^n$이라 하자. $y \in \mathfrak{L}^{*}$이면 모든 $i$에서 $\langle b_i, y \rangle \in \mathbb{Z}$이다. 거꾸로 모든 $i$에서 $\langle b_i, y \rangle \in \mathbb{Z}$이면, $\mathfrak{L}$의 원소 $x = m_1 b_1 + \cdots + m_n b_n$($m_i \in \mathbb{Z}$)에 대하여 $\langle x, y \rangle = m_1 \langle b_1, y \rangle + \cdots + m_n \langle b_n, y \rangle \in \mathbb{Z}$이므로 $y \in \mathfrak{L}^{*}$이다. 곧 $y \in \mathfrak{L}^{*}$인 것은 정확히 $B^T y \in \mathbb{Z}^n$일 때이고, $y = C(B^T y)$이므로 이것은 정확히 $y \in T_C(\mathbb{Z}^n)$일 때이다. $\det C \ne 0$이므로 격자 (1)의 (iii)에 의해 $T_C(\mathbb{Z}^n)$은 격자이고 $C$의 열은 그 $\mathbb{Z}$-기저이다.

**2의 증명.** $B^T C = I_n$에서 [[determinant-of-product|곱의 행렬식]]의 (1)과 [[determinant-of-transpose|전치행렬의 행렬식]]의 (1)에 의해 $\det B \cdot \det C = 1$이다. 절댓값을 취하고 (1)의 (ii)를 쓴다.

**3의 증명.** (1)을 격자 $\mathfrak{L}^{*}$와 그 $\mathbb{Z}$-기저 $c_1, \dots, c_n$에 쓰면 $(\mathfrak{L}^{*})^{*} = T_{(C^T)^{-1}}(\mathbb{Z}^n)$이다. $C^T = B^{-1}$이므로 $(C^T)^{-1} = B$이고, 이것은 $T_B(\mathbb{Z}^n) = \mathfrak{L}$이다. 내적에 관한 쌍대 기저는 $(C^T)^{-1} = B$의 열이다.

**4의 증명.** (i) 표준내적의 (4)에 의해 $x, y \in \mathbb{R}^n$이면 $\langle Ax, y \rangle = \langle x, A^T y \rangle$이다. 따라서 $y \in T_A(\mathfrak{L})^{*}$인 것은 정확히 $A^T y \in \mathfrak{L}^{*}$일 때이고, 이것은 정확히 $y \in T_{(A^T)^{-1}}(\mathfrak{L}^{*})$일 때이다. (ii) $U$가 직교행렬이면 [[orthogonal-matrix|직교행렬]]의 (2)에 의해 $U^{-1} = U^T$이므로 $(U^T)^{-1} = U$이다. (iii) $A = cI_n$으로 두면 $(A^T)^{-1} = c^{-1}I_n$이다.

**5의 증명.** $\mathfrak{L}' \subseteq \mathfrak{L}$이고 $y \in \mathfrak{L}^{*}$이면 모든 $x \in \mathfrak{L}'$에서 $\langle x, y \rangle \in \mathbb{Z}$이므로 $y \in \mathfrak{L}'^{*}$이다. 거꾸로 $\mathfrak{L}^{*} \subseteq \mathfrak{L}'^{*}$이면 방금 보인 것을 이 두 격자에 써서 $(\mathfrak{L}'^{*})^{*} \subseteq (\mathfrak{L}^{*})^{*}$이고, (3)에 의해 $\mathfrak{L}' \subseteq \mathfrak{L}$이다. 이때 격자 (2)의 (i)에 의해 두 지표는 유한하고, (2)를 쓰면
$$
\begin{aligned}
[\mathfrak{L}'^{*} : \mathfrak{L}^{*}] &= \frac{\operatorname{covol}(\mathfrak{L}^{*})}{\operatorname{covol}(\mathfrak{L}'^{*})} \\
&= \frac{\operatorname{covol}(\mathfrak{L}')}{\operatorname{covol}(\mathfrak{L})} \\
&= [\mathfrak{L} : \mathfrak{L}']
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[$b_1 = (2, 0)$, $b_2 = (1, 3)$이 정하는 격자]
$B = \begin{pmatrix} 2 & 1 \\ 0 & 3 \end{pmatrix}$이고 여부피는 $6$입니다.
$$
C = (B^T)^{-1} = \begin{pmatrix} \tfrac{1}{2} & 0 \\ -\tfrac{1}{6} & \tfrac{1}{3} \end{pmatrix}
$$
이므로 $c_1 = (\frac{1}{2}, -\frac{1}{6})$, $c_2 = (0, \frac{1}{3})$입니다. $\langle b_2, c_1 \rangle = \frac{1}{2} - \frac{1}{2} = 0$이고 $\langle b_1, c_2 \rangle = 0$입니다. 쌍대 격자의 여부피는 $\frac{1}{6}$입니다.
:::

:::example[$c\mathbb{Z}^n$의 쌍대 격자]
$\mathbb{Z}^n$의 표준기저는 자기 자신의 내적에 관한 쌍대 기저이므로 $(\mathbb{Z}^n)^{*} = \mathbb{Z}^n$입니다. $c \ne 0$이면 (4)의 (iii)에 의해 $(c\mathbb{Z}^n)^{*} = c^{-1}\mathbb{Z}^n$입니다. $c > 1$이면 성긴 격자의 쌍대 격자가 촘촘합니다.
:::

:::counterexample[$b_1$이 같아도 $c_1$이 달라지는 두 $\mathbb{Z}$-기저]
위의 격자에서 $b_2$를 $b_1 + b_2 = (3, 3)$으로 바꾸어 봅시다. $b_1, b_1 + b_2$도 같은 격자의 $\mathbb{Z}$-기저이고, 내적에 관한 쌍대 기저는 $(\frac{1}{2}, -\frac{1}{2})$, $(0, \frac{1}{3})$입니다. $b_1$은 그대로인데 첫째 항이 바뀌었습니다. 쌍대 격자 자체는 $\mathbb{Z}$-기저를 고르는 방법에 따르지 않지만, 원소 하나하나에 짝을 지어 주지는 않습니다.
:::

## 확인 질문

:::check[여부피가 $1$이면 $\mathfrak{L}^{*} = \mathfrak{L}$인가?]
아닙니다. $\mathbb{R}^2$에서 $(2, 0)$, $(0, \frac{1}{2})$이 정하는 격자의 여부피는 $1$이지만, 쌍대 격자는 $(\frac{1}{2}, 0)$, $(0, 2)$가 정하는 격자이고 $(\frac{1}{2}, 0)$은 처음 격자에 없습니다. 거꾸로 $\mathfrak{L}^{*} = \mathfrak{L}$이면 (2)에 의해 여부피는 $1$입니다.
:::

:::check[$\mathfrak{L} \cap \mathfrak{L}^{*}$에는 언제나 $0$이 아닌 원소가 있는가?]
그렇지 않을 수 있습니다. $\mathbb{R}^1$에서 $t > 0$이고 $\mathfrak{L} = \{mte_1 : m \in \mathbb{Z}\}$이면 $\mathfrak{L}^{*} = \{mt^{-1}e_1 : m \in \mathbb{Z}\}$입니다. $0$이 아닌 공통 원소가 있으면 $mt = m't^{-1}$인 $0$이 아닌 정수 $m$, $m'$이 있고 $t^2$은 유리수입니다. $t^2 = \sqrt{2}$인 $t$를 잡으면 공통 원소는 $0$뿐입니다.
:::
