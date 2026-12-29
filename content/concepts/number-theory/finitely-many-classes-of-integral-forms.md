---
title: 정수 형식의 류의 유한성
title_en: Finiteness of Classes of Positive Definite Integral Forms
aliases: [정수 이차형식의 류수의 유한성, 유니모듈러 격자의 유한성, finiteness of the class number of integral quadratic forms, finitely many unimodular lattices]
kind: theorem
field: number-theory
msc: ["11H55", "11E12"]
level: undergrad
summary: "크기와 행렬식을 정하면 성분이 정수인 양의 정부호 대칭행렬은 정수 동치를 빼고 유한 개뿐이다. 따라서 여부피를 정한 정수 격자는 등거리 동치를 빼고 유한 개이고, 유니모듈러 격자도 차원마다 유한 개이다."
proof: full
requires: [positive-definite-matrix, gram-matrix-of-a-lattice, integral-and-unimodular-lattices, lll-algorithm, lll-reduced-basis, cauchy-schwarz-inequality]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "2장 δ-reduced bases 절, chapter02-basis-reduction.tex:434–443, 518–540"
    checked: original
    note: "증명이 쓰는 LLL 축소 기저의 정의와 성질이 있는 곳이다. 유한성은 고전적인 결과이고, 이 항목은 LLL 축소 기저의 길이의 곱의 어림으로 증명을 적었다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.2절 Lattices over ℤ, Theorem 6.10, p.77, Example 6.14 a), p.78"
    checked: original
    note: "계수와 행렬식을 정한 정수 격자의 등거리류가 유한 개라는 정리가 (3)에 해당하고, 부호가 정해지지 않은 형식까지 다룬다. 출처는 최솟값을 이루는 벡터의 직교여공간으로 차원을 낮추는 귀납법을 쓴다. Example 6.14 a)는 행렬식이 1 이고 차원이 2 이상 5 이하인 격자를 모두 구한다."
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.4절 Theta Series and Modular Forms, p.6–7"
    checked: original
    note: "차원마다 짝수 유니모듈러 격자가 유한 개라고 증명 없이 말하고, 알려진 개수를 표로 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$k$와 $D$는 자연수이다. 대칭행렬과 양의 정부호는 [[positive-definite-matrix|양의 정부호 행렬]], 그람 행렬, 정수 동치, 등거리 동치는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]], 정수 격자와 유니모듈러 격자는 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]]의 것이다.

1. (작은 대표) $A$가 성분이 모두 정수이고 $\det A = D$인 양의 정부호 $k \times k$ 대칭행렬이면, $A$와 정수 동치이고 대각성분이 자연수이며
   $$
   a'_{1,1}a'_{2,2} \cdots a'_{k,k} \le 2^{k(k-1)/2}D
   $$
   인 $k \times k$ 대칭행렬 $A' = (a'_{i,j})$이 있다. 그런 $A'$의 성분은 모두 절댓값이 $2^{k(k-1)/2}D$ 이하인 정수이다.
2. (행렬) 성분이 모두 정수이고 행렬식이 $D$인 양의 정부호 $k \times k$ 대칭행렬 유한 개가 있어, 그런 행렬은 모두 이 가운데 하나와 정수 동치이다.
3. (격자) $\mathbb{R}^k$의 정수 격자 유한 개가 있어, $\operatorname{covol}(\mathfrak{L})^2 = D$인 $\mathbb{R}^k$의 정수 격자 $\mathfrak{L}$은 모두 이 가운데 하나와 등거리 동치이다. 특히 $\mathbb{R}^k$의 유니모듈러 격자는 등거리 동치를 빼고 유한 개이다.
:::

:::english
$k$ and $D$ are natural numbers. Symmetric and positive definite matrices, Gram matrices, integral equivalence, isometry of lattices, integral lattices and unimodular lattices are as in the corresponding entries.

1. (Small representatives) If $A$ is a positive definite symmetric $k \times k$ matrix with integer entries and $\det A = D$, there is a symmetric $k \times k$ matrix $A' = (a'_{i,j})$ integrally equivalent to $A$ whose diagonal entries are natural numbers with
   $$
   a'_{1,1}a'_{2,2} \cdots a'_{k,k} \le 2^{k(k-1)/2}D.
   $$
   All entries of such an $A'$ are integers of absolute value at most $2^{k(k-1)/2}D$.
2. (Matrices) There are finitely many positive definite symmetric $k \times k$ matrices with integer entries and determinant $D$ such that every matrix of this kind is integrally equivalent to one of them.
3. (Lattices) There are finitely many integral lattices in $\mathbb{R}^k$ such that every integral lattice $\mathfrak{L}$ in $\mathbb{R}^k$ with $\operatorname{covol}(\mathfrak{L})^2 = D$ is isometric to one of them. In particular, there are only finitely many unimodular lattices in $\mathbb{R}^k$ up to isometry.
:::

## 직관

같은 격자도 $\mathbb{Z}$-기저를 바꾸면 그람 행렬이 바뀝니다. 그래서 $\mathbb{Z}^2$ 하나에서도 성분이 아무리 큰 그람 행렬이 나옵니다. 그런데 좋은 $\mathbb{Z}$-기저를 고르면 성분이 작아집니다. 얼마나 작아지는지가 격자의 모양에 따르지 않고 크기 $k$와 행렬식 $D$로만 어림된다면, 작은 정수로 적을 수 있는 행렬은 유한 개이므로 격자의 종류도 유한 개입니다.

[[lll-reduced-basis|LLL 축소 기저]]가 그 좋은 기저입니다. 길이의 제곱의 곱이 여부피의 제곱의 상수배 이하이고, 정수 격자에서는 길이의 제곱이 하나하나 $1$ 이상입니다. 곱이 유계이고 인수가 모두 $1$ 이상이면 인수도 모두 유계입니다.

정수라는 가정은 두 번 쓰입니다. 인수가 $1$ 이상이라는 곳과, 유계인 성분이 유한 가지뿐이라는 곳입니다.

## 증명

:::idea
$A$를 그람 행렬로 가지는 격자를 만들고 그 LLL 축소 기저의 그람 행렬을 $A'$으로 잡습니다.
:::

:::hint
$1$ 이상인 수 $k$개의 곱이 $C$ 이하이면 각각은 얼마 이하입니까?
:::

:::proof
**1의 증명.** 격자의 그람 행렬의 (3)에 의해 $A$는 $\mathbb{R}^k$의 어떤 격자 $\mathfrak{L}$의 그람 행렬이다. $A$의 성분이 정수이므로 정수 격자의 (1)의 (i)에 의해 $\mathfrak{L}$은 정수 격자이고 $\operatorname{covol}(\mathfrak{L})^2 = \det A = D$이다. [[lll-algorithm|LLL 알고리즘]]의 (2)에 의해 $\mathfrak{L}$에는 [[lll-reduced-basis|LLL 축소 기저]] $b_1, \dots, b_k$가 있다. 그 그람 행렬을 $A'$이라 하면 격자의 그람 행렬의 (2)에 의해 $A'$은 $A$와 정수 동치이다. 대각성분은 $a'_{i,i} = \lVert b_i \rVert^2$이고, $\mathfrak{L}$이 정수 격자이고 $b_i \ne 0$이므로 자연수이다. LLL 축소 기저의 (3)에 의해
$$
\begin{aligned}
a'_{1,1} \cdots a'_{k,k} &= \lVert b_1 \rVert^2 \cdots \lVert b_k \rVert^2 \\
&\le 2^{k(k-1)/2}D
\end{aligned}
$$
이다.

이제 $A'$이 진술의 조건을 만족하는 아무 행렬이라 하고 $C = 2^{k(k-1)/2}D$로 두자. $A' = Q^TAQ$이고 $Q \in GL_k(\mathbb{Z})$이므로 $A'$의 성분은 정수이다. 또 $A'$은 $\mathfrak{L}$의 어떤 $\mathbb{Z}$-기저 $g_1, \dots, g_k$의 그람 행렬이다(격자의 그람 행렬의 (2)). 자연수 $a'_{1,1}, \dots, a'_{k,k}$의 곱이 $C$ 이하이므로 각각이 $C$ 이하이다. [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)에 의해
$$
\begin{aligned}
(a'_{i,j})^2 &= \langle g_i, g_j \rangle^2 \\
&\le a'_{i,i}a'_{j,j} \le C^2
\end{aligned}
$$
이므로 $|a'_{i,j}| \le C$이다.

**2의 증명.** 절댓값이 $C$ 이하인 정수는 유한 개이므로 그것을 성분으로 하는 $k \times k$ 행렬도 유한 개이다. 그 가운데 양의 정부호인 대칭행렬이고 행렬식이 $D$인 것을 모두 모은다. $A$가 (2)의 행렬이면 (1)의 $A'$은 $A$와 정수 동치이므로 행렬식이 $D$이고 양의 정부호이다(격자의 그람 행렬의 (1), (2)). 따라서 $A'$은 모은 행렬 가운데 하나이다.

**3의 증명.** (2)의 유한 개의 행렬마다, 격자의 그람 행렬의 (3)에 의해 그것을 그람 행렬로 가지는 $\mathbb{R}^k$의 격자가 있다. 하나씩 잡으면 유한 개이고, 정수 격자의 (1)의 (i)에 의해 모두 정수 격자이다. $\mathfrak{L}$이 $\operatorname{covol}(\mathfrak{L})^2 = D$인 정수 격자이면 그 그람 행렬은 (2)에 의해 이 행렬 가운데 하나와 정수 동치이고, 격자의 그람 행렬의 (4)의 (ii)에 의해 $\mathfrak{L}$은 그 행렬에 대하여 잡은 격자와 등거리 동치이다. 유니모듈러 격자는 $D = 1$인 정수 격자이다.
:::

## 예시와 반례

:::example[$\mathbb{R}^2$의 유니모듈러 격자]
$k = 2$, $D = 1$이면 (1)의 대표는 $a'_{1,1}a'_{2,2} \le 2$이고 $a'_{1,1}a'_{2,2} - (a'_{1,2})^2 = 1$입니다. $a'_{1,2} = 0$이면 단위행렬이고, $a'_{1,2} = \pm 1$이면 대각성분이 $1$, $2$ 또는 $2$, $1$입니다. 뒤의 네 행렬은 $\begin{pmatrix} 1 & \pm 1 \\ 0 & 1 \end{pmatrix}$이나 $\begin{pmatrix} 1 & 0 \\ \pm 1 & 1 \end{pmatrix}$을 $Q$로 하는 $Q^TQ$이므로 단위행렬과 정수 동치입니다. 따라서 $\mathbb{R}^2$의 유니모듈러 격자는 모두 $\mathbb{Z}^2$과 등거리 동치입니다.
:::

:::counterexample[정수가 아닌 성분을 허락한 $\operatorname{diag}(t, 1/t)$]
$t > 0$이면 $\operatorname{diag}(t, 1/t)$는 행렬식이 $1$인 양의 정부호 대칭행렬입니다. $0 < t \le 1$일 때 $0$이 아닌 $x \in \mathbb{Z}^2$에서 $tx_1^2 + \frac{1}{t}x_2^2$의 최솟값은 $t$입니다. 정수 동치인 행렬에서는 이 값의 집합이 같으므로 $t$가 다르면 정수 동치가 아닙니다. 그래서 성분이 정수라는 가정을 빼면 류가 무한히 많습니다.
:::

## 확인 질문

:::check[$k = 2$, $D = 3$이면 류가 둘 이상인가?]
그렇습니다. $\begin{pmatrix} 1 & 0 \\ 0 & 3 \end{pmatrix}$과 $\begin{pmatrix} 2 & 1 \\ 1 & 2 \end{pmatrix}$는 행렬식이 모두 $3$입니다. 앞의 것은 $x = (1, 0)$에서 값 $1$을 가지지만, 뒤의 것은 $2x_1^2 + 2x_1x_2 + 2x_2^2$이므로 정수 벡터에서 짝수만 값으로 가집니다. 정수 동치이면 값의 집합이 같아야 하므로 둘은 정수 동치가 아닙니다.
:::

:::check[행렬식을 정하지 않고 크기만 정하면 류가 유한 개인가?]
아닙니다. 정수 동치인 행렬은 행렬식이 같으므로, $\operatorname{diag}(1, \dots, 1, D)$는 $D$가 다르면 서로 정수 동치가 아닙니다.
:::
