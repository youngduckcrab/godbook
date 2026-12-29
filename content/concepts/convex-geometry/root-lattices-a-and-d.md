---
title: 근 격자 𝔏(Aₙ)과 𝔏(Dₙ)
title_en: The Root Lattices of Types A and D
aliases: [근 격자, Aₙ 격자, Dₙ 격자, 체스판 격자, A_n 격자, D_n 격자, root lattice, A_n lattice, D_n lattice, checkerboard lattice]
kind: theorem
field: convex-geometry
msc: ["11H06", "17B22"]
level: undergrad
summary: "성분의 합이 0 인 정수점 전체 𝔏(Aₙ)과 성분의 합이 짝수인 정수점 전체 𝔏(Dₙ)은 짝수 격자이고, 고전형 근계의 밑이 그 ℤ-기저이다. 여부피의 제곱은 n + 1 과 4 이고, 0 이 아닌 원소의 노름의 제곱의 최솟값은 2 이며 그 값을 갖는 원소는 꼭 근들이다. 𝔏(Dₙ)의 쌍대 격자와 𝔏(A₃), 𝔏(D₃)의 등거리 동치도 증명한다."
proof: full
requires: [even-and-odd, real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, subspace, dimension, basis, independent-and-spanning-bounds, orthogonal-complement, matrix, determinant, lagrange-theorem, left-coset, generated-submodule, classical-root-systems, square-and-hexagonal-lattices, lattice-in-rn, lattice-in-a-subspace, basis-adapted-to-sublattice-flag, dual-lattice, gram-matrix-of-a-lattice, sections-and-projections-of-a-lattice, integral-and-unimodular-lattices]
sources:
  - ref: cohn-packing-coding-ground-states
    loc: "1강 4절의 D_n 의 정의 (p.11)와 그 채우기의 반지름을 적은 문장 (pp.11–12), 연습문제 4.2 (p.12)"
    checked: original
    note: "D_n 을 성분의 합이 짝수인 정수점 전체로 정하고, 𝟎 에 가장 가까운 격자점의 거리가 √2 라고 적는다. 연습문제 4.2 는 D_n 의 가장 짧은 벡터를 묻는다. 연습문제의 바로 앞 문단은 공 하나에 닿는 공의 최대 개수가 3 차원에서 12, 4 차원에서 24 라고 적고, 연습문제는 D_n 의 가장 짧은 벡터가 이 배치를 준다고 적는다. 예시 '$\\mathfrak{L}(\\mathrm{D}_3)$의 가장 짧은 원소 열두 개'가 3 차원의 배치이다."
  - ref: schulze-pillot-quadratic-forms
    loc: "6.4절 Lattices over ℤ, continued, Example 6.20 a), b), pp.80–81, 3.1절 Example 3.13 b), p.40"
    checked: original
    note: "A_n 의 행렬식이 n + 1 이라는 것을 A_n 이 ℤⁿ⁺¹ 에서 (1, …, 1)에 수직인 부분이라는 것으로 얻는다. (2)의 증명도 같은 길이다. D_n 은 ℤⁿ 에서 지표가 2 이고, D₃ 은 A₃ 과 등거리 동치라고 적는다. (2)와 (5)에 해당한다. Example 3.13 b)는 (1)의 n = 4 인 ℤ-기저로 D₄ 를 정한다."
  - ref: peikert-lattices-in-cryptography
    loc: "1강 Mathematical Background 절의 격자의 예, src/lec01 - Introduction.tex:78"
    checked: original
    note: "성분의 합이 짝수인 정수점 전체를 checkerboard 격자라 부른다. 𝔏(Dₙ)과 같은 집합이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 내적과 노름은 [[standard-inner-product|표준내적]]의 것이고 $e_1, e_2, \dots$는 [[standard-basis|표준기저]]이다. $\mathbb{R}^{n+1}$의 부분공간 $H_n = \{x : x_1 + \cdots + x_{n+1} = 0\}$과 근계 $\Phi(\mathrm{A}_n)$, $\Phi(\mathrm{D}_n)$은 [[classical-root-systems|고전형 근계]]의 것이다. $H_n$의 격자와 $\operatorname{covol}_{H_n}$은 [[lattice-in-a-subspace|부분공간의 격자]], 짝수 격자는 [[integral-and-unimodular-lattices|정수 격자, 짝수 격자, 유니모듈러 격자]], 쌍대 격자는 [[dual-lattice|쌍대 격자]], 등거리 동치는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]]의 것이다.

**근 격자.** $n \ge 1$일 때
$$
\mathfrak{L}(\mathrm{A}_n) = \mathbb{Z}^{n+1} \cap H_n
$$
으로 두고, $n \ge 2$일 때
$$
\begin{aligned}
\mathfrak{L}(\mathrm{D}_n) = \{x \in \mathbb{Z}^n :\ &x_1 + \cdots + x_n \\
&\text{은 짝수}\}
\end{aligned}
$$
로 둔다. 둘을 각각 $\mathrm{A}_n$형과 $\mathrm{D}_n$형의 **근 격자**(root lattice)라 한다. $\alpha_i = e_i - e_{i+1}$로 쓴다.

다음이 성립한다. $\mathrm{A}_n$에서는 $n \ge 1$, $\mathrm{D}_n$에서는 $n \ge 2$이다.

1. ($\mathbb{Z}$-기저) $\mathfrak{L}(\mathrm{A}_n)$은 $H_n$의 격자이고 $\alpha_1, \dots, \alpha_n$은 그 $\mathbb{Z}$-기저이다. $\mathfrak{L}(\mathrm{D}_n)$은 $\mathbb{R}^n$의 격자이고 $\alpha_1, \dots, \alpha_{n-1}, e_{n-1} + e_n$은 그 $\mathbb{Z}$-기저이다. 곧 고전형 근계의 (1)의 밑이 $\mathbb{Z}$-기저이다.
2. (여부피) $\operatorname{covol}_{H_n}(\mathfrak{L}(\mathrm{A}_n)) = \sqrt{n+1}$이고 $\operatorname{covol}(\mathfrak{L}(\mathrm{D}_n)) = 2$이다. $\mathbb{Z}^n$에서 $\mathfrak{L}(\mathrm{D}_n)$의 지표는 $2$이다.
3. (가장 짧은 원소) $\mathfrak{L}(\mathrm{A}_n)$과 $\mathfrak{L}(\mathrm{D}_n)$은 짝수 격자이고, $0$이 아닌 원소 $x$의 $\lVert x \rVert^2$의 최솟값은 $2$이다. $\lVert x \rVert^2 = 2$인 원소 전체는 $\mathfrak{L}(\mathrm{A}_n)$에서는 $\Phi(\mathrm{A}_n)$, $\mathfrak{L}(\mathrm{D}_n)$에서는 $\Phi(\mathrm{D}_n)$이고, 그 개수는 각각 $n(n+1)$과 $2n(n-1)$이다.
4. ($\mathfrak{L}(\mathrm{D}_n)$의 쌍대 격자) $s = \frac{1}{2}(e_1 + \cdots + e_n)$으로 두면
   $$
   \mathfrak{L}(\mathrm{D}_n)^{*} = \mathbb{Z}^n \cup (s + \mathbb{Z}^n)
   $$
   이고 $[\mathfrak{L}(\mathrm{D}_n)^{*} : \mathfrak{L}(\mathrm{D}_n)] = 4$이다.
5. ($n = 3$) $\mathfrak{L}(\mathrm{A}_3)$과 $\mathfrak{L}(\mathrm{D}_3)$은 등거리 동치이다.
:::

:::english
$n$ is a natural number. The inner product and norm are the standard ones and $e_1, e_2, \dots$ is the standard basis. The subspace $H_n = \{x : x_1 + \cdots + x_{n+1} = 0\}$ of $\mathbb{R}^{n+1}$ and the root systems $\Phi(\mathrm{A}_n)$, $\Phi(\mathrm{D}_n)$ are as in the entry on classical root systems. Lattices in $H_n$ and $\operatorname{covol}_{H_n}$, even lattices, dual lattices and isometric lattices are as in the corresponding entries.

**Root lattices.** For $n \ge 1$ put
$$
\mathfrak{L}(\mathrm{A}_n) = \mathbb{Z}^{n+1} \cap H_n,
$$
and for $n \ge 2$ put
$$
\begin{aligned}
\mathfrak{L}(\mathrm{D}_n) = \{x \in \mathbb{Z}^n :\ &x_1 + \cdots + x_n \\
&\text{is even}\}.
\end{aligned}
$$
These are the **root lattices** of types $\mathrm{A}_n$ and $\mathrm{D}_n$. We write $\alpha_i = e_i - e_{i+1}$.

The following hold, with $n \ge 1$ for $\mathrm{A}_n$ and $n \ge 2$ for $\mathrm{D}_n$.

1. ($\mathbb{Z}$-bases) $\mathfrak{L}(\mathrm{A}_n)$ is a lattice in $H_n$ with $\mathbb{Z}$-basis $\alpha_1, \dots, \alpha_n$. $\mathfrak{L}(\mathrm{D}_n)$ is a lattice in $\mathbb{R}^n$ with $\mathbb{Z}$-basis $\alpha_1, \dots, \alpha_{n-1}, e_{n-1} + e_n$. Thus the bases of the root systems in (1) of the entry on classical root systems are $\mathbb{Z}$-bases.
2. (Covolumes) $\operatorname{covol}_{H_n}(\mathfrak{L}(\mathrm{A}_n)) = \sqrt{n+1}$ and $\operatorname{covol}(\mathfrak{L}(\mathrm{D}_n)) = 2$. The index of $\mathfrak{L}(\mathrm{D}_n)$ in $\mathbb{Z}^n$ is $2$.
3. (Shortest elements) $\mathfrak{L}(\mathrm{A}_n)$ and $\mathfrak{L}(\mathrm{D}_n)$ are even lattices, and the minimum of $\lVert x \rVert^2$ over nonzero elements $x$ is $2$. The elements with $\lVert x \rVert^2 = 2$ are exactly those of $\Phi(\mathrm{A}_n)$ in $\mathfrak{L}(\mathrm{A}_n)$ and those of $\Phi(\mathrm{D}_n)$ in $\mathfrak{L}(\mathrm{D}_n)$; their numbers are $n(n+1)$ and $2n(n-1)$ respectively.
4. (The dual lattice of $\mathfrak{L}(\mathrm{D}_n)$) With $s = \frac{1}{2}(e_1 + \cdots + e_n)$,
   $$
   \mathfrak{L}(\mathrm{D}_n)^{*} = \mathbb{Z}^n \cup (s + \mathbb{Z}^n)
   $$
   and $[\mathfrak{L}(\mathrm{D}_n)^{*} : \mathfrak{L}(\mathrm{D}_n)] = 4$.
5. (The case $n = 3$) $\mathfrak{L}(\mathrm{A}_3)$ and $\mathfrak{L}(\mathrm{D}_3)$ are isometric.
:::

## 직관

$\mathbb{Z}^2$의 점을 체스판처럼 두 색으로 번갈아 칠하면, 원점과 같은 색인 점이 $\mathfrak{L}(\mathrm{D}_2)$입니다. $\mathfrak{L}(\mathrm{D}_n)$은 같은 일을 $n$차원에서 한 것입니다. 점의 반을 버리므로 여부피가 $2$배가 되고, 대신 가장 가까운 두 점의 거리는 $1$에서 $\sqrt{2}$로 늘어납니다.

$\mathfrak{L}(\mathrm{A}_n)$은 $\mathbb{Z}^{n+1}$을 대각선 방향 $(1, \dots, 1)$에 수직으로 자른 것입니다. $\mathfrak{L}(\mathrm{A}_2)$는 정삼각형이 깔린 모양입니다. 한 차원 높은 공간에 놓아 둔 덕분에 좌표가 모두 정수입니다.

근계는 유한 개의 벡터이고 격자는 무한히 많은 점입니다. 그런데 근을 정수 계수로 더하고 빼서 만든 격자에서 가장 짧은 원소를 모으면 처음의 근이 그대로 나옵니다. 이 두 계열에서는 근의 길이가 모두 $\sqrt{2}$입니다. 길이가 다른 근이 섞인 근계라면 긴 근은 가장 짧은 원소가 될 수 없습니다.

## 증명

:::idea
(1)은 $x$의 성분을 앞에서부터 더한 부분합이 $\alpha_i$의 계수가 된다는 것입니다. $\mathfrak{L}(\mathrm{A}_n)$의 여부피는 $(1, \dots, 1)$이 $\mathbb{Z}^{n+1}$의 원시 벡터라는 것에서 곧바로 나옵니다. (3)은 정수의 제곱 몇 개를 더해 $2$가 되는 경우를 세는 것입니다.
:::

:::hint
$x_1 e_1 + \cdots + x_N e_N$을 $\alpha_1, \dots, \alpha_{N-1}, e_N$으로 쓰면 계수가 무엇입니까?
:::

:::hint
정수 $a$에서 $a^2$과 $a$는 홀짝이 같습니다.
:::

:::proof
"부분격자 ($n$)"은 [[lattice-in-a-subspace]]의 번호이다. $N$이 자연수이고 $x \in \mathbb{R}^N$일 때 $s_i = x_1 + \cdots + x_i$($1 \le i \le N$)로 두면
$$
\begin{aligned}
x &= s_1 \alpha_1 + \cdots \\
&\quad + s_{N-1}\alpha_{N-1} + s_N e_N \quad (*)
\end{aligned}
$$
이다. 오른쪽의 $e_i$의 계수는 $i = 1$이면 $s_1$이고 $i \ge 2$이면 $s_i - s_{i-1}$이기 때문이다.

**1의 증명.** $x \in \mathfrak{L}(\mathrm{A}_n)$이면 $N = n + 1$인 $(*)$에서 $s_{n+1} = 0$이고 나머지 $s_i$는 정수이므로 $x \in \operatorname{span}_{\mathbb{Z}}(\alpha_1, \dots, \alpha_n)$이다. $\alpha_i$는 모두 $\mathfrak{L}(\mathrm{A}_n)$의 원소이므로 두 집합은 같다. 같은 식을 $x \in H_n$에 쓰면 $\alpha_1, \dots, \alpha_n$이 $H_n$을 생성한다. $H_n = (e_1 + \cdots + e_{n+1})^\perp$의 차원은 [[orthogonal-complement|직교 여공간]]의 (4)에 의해 $n$이므로 이 열은 $H_n$의 기저이고([[independent-and-spanning-bounds]]의 (4)), 부분격자 (1)의 (ii)에 의해 $\mathfrak{L}(\mathrm{A}_n)$은 $H_n$의 격자이며 이 열은 그 $\mathbb{Z}$-기저이다.

$x \in \mathfrak{L}(\mathrm{D}_n)$이라 하자. $N = n$인 $(*)$에서 $s_n$은 짝수이고
$$
2e_n = (e_{n-1} + e_n) - \alpha_{n-1}
$$
이므로 $x$는 $\alpha_1, \dots, \alpha_{n-1}, e_{n-1} + e_n$의 정수 계수 일차결합이다. 이 $n$개의 벡터는 성분의 합이 $0$이나 $2$이므로 $\mathfrak{L}(\mathrm{D}_n)$의 원소이고, 따라서 $\mathfrak{L}(\mathrm{D}_n)$은 이 열의 $\operatorname{span}_{\mathbb{Z}}$이다. 같은 식을 실수 계수로 읽으면 이 열은 $\mathbb{R}^n$을 생성하고, 길이가 $n$이므로 $\mathbb{R}^n$의 기저이다. 그러므로 $\mathfrak{L}(\mathrm{D}_n)$은 이 기저가 정하는 격자이고, [[lattice-in-rn|ℝⁿ 의 격자]]의 (1)의 (i)에 의해 이 열은 그 $\mathbb{Z}$-기저이다.

**2의 증명.** $w = e_1 + \cdots + e_{n+1}$이라 하자. $\mathbb{Z}^{n+1}$의 쌍대 격자는 $\mathbb{Z}^{n+1}$이고(쌍대 격자의 (1)의 (ii)를 $B = I_{n+1}$에 쓴다), $w$는 성분이 모두 $1$이므로 [[basis-adapted-to-sublattice-flag|부분공간의 열에 맞춘 ℤ-기저]]의 (3)의 (iv)에 의해 $\mathbb{Z}^{n+1}$의 원시 벡터이다. $w^\perp = H_n$이므로 [[sections-and-projections-of-a-lattice|격자의 단면과 사영]]의 (3)의 (ii)에 의해
$$
\begin{aligned}
&\operatorname{covol}_{H_n}(\mathfrak{L}(\mathrm{A}_n)) \\
&\quad = \lVert w \rVert \operatorname{covol}(\mathbb{Z}^{n+1}) = \sqrt{n+1}
\end{aligned}
$$
이다.

$x, y \in \mathbb{Z}^n$이 모두 $\mathfrak{L}(\mathrm{D}_n)$에 들지 않으면 두 성분의 합은 홀수이므로 $x - y \in \mathfrak{L}(\mathrm{D}_n)$이다. $e_1 \notin \mathfrak{L}(\mathrm{D}_n)$이므로 [[left-coset|잉여류]]는 $\mathfrak{L}(\mathrm{D}_n)$과 $e_1 + \mathfrak{L}(\mathrm{D}_n)$ 둘이고 지표는 $2$이다. ℝⁿ 의 격자의 (2)의 (i)에 의해 여부피는 $2$이다.

**3의 증명.** 정수 $a$에서 $a^2 - a = a(a-1)$은 짝수이므로, 성분이 정수인 $x$에서 $\lVert x \rVert^2$은 성분의 합과 홀짝이 같다. 두 격자의 원소는 성분의 합이 짝수이므로 $\lVert x \rVert^2$은 짝수이고, $x \ne 0$이면 $2$ 이상이다. $\lVert \alpha_1 \rVert^2 = 2$이고 $\alpha_1$은 두 격자의 원소이므로 최솟값은 $2$이다.

$\lVert x \rVert^2 = 2$라 하자. 성분의 제곱은 $0$ 이상인 정수이고 합이 $2$이므로, 제곱이 $4$ 이상인 성분은 없고 꼭 두 성분이 $1$이나 $-1$이며 나머지는 $0$이다. 곧 $i < j$이고 $x$는 네 벡터 $\pm e_i \pm e_j$ 가운데 하나이다. $\mathfrak{L}(\mathrm{A}_n)$에서는 성분의 합이 $0$이므로 $x$는 $e_i - e_j$이거나 $e_j - e_i$이고, 이것 전체가 $\Phi(\mathrm{A}_n)$이다. $\mathfrak{L}(\mathrm{D}_n)$에서는 네 벡터가 모두 들고, 이것 전체가 $\Phi(\mathrm{D}_n)$이다. 개수는 고전형 근계의 (1)에 있다.

**4의 증명.** $y \in \mathfrak{L}(\mathrm{D}_n)^{*}$라 하자. $i \ne j$이면 $e_i + e_j$와 $e_i - e_j$가 $\mathfrak{L}(\mathrm{D}_n)$의 원소이므로 $y_i + y_j$와 $y_i - y_j$는 정수이다. 더하면 $2y_i$도 정수이다. $n \ge 2$이므로 이것은 모든 $i$에서 성립한다. $y_1$이 정수이면 모든 $y_j$가 정수이고 $y \in \mathbb{Z}^n$이다. $y_1$이 정수가 아니면 $y_1 - \frac{1}{2}$이 정수이고 모든 $y_j - \frac{1}{2}$도 정수이므로 $y \in s + \mathbb{Z}^n$이다. 거꾸로 $x \in \mathfrak{L}(\mathrm{D}_n)$이고 $z \in \mathbb{Z}^n$이면 $\langle x, z \rangle$는 정수이고 $\langle x, s \rangle = \frac{1}{2}(x_1 + \cdots + x_n)$도 정수이므로 $z$와 $s + z$는 쌍대 격자에 든다. 지표는 정수 격자, 짝수 격자, 유니모듈러 격자의 (2)의 (i)과 (2)에 의해 $2^2 = 4$이다.

**5의 증명.** $\mathfrak{L}(\mathrm{A}_3)$의 $\mathbb{Z}$-기저 $\alpha_1, \alpha_2, \alpha_3$에 관한 그람 행렬은
$$
\begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}
$$
이다. $\mathfrak{L}(\mathrm{D}_3)$의 $\mathbb{Z}$-기저를 $e_2 - e_3$, $e_1 - e_2$, $e_2 + e_3$의 차례로 늘어놓으면, 노름의 제곱은 모두 $2$이고 이웃한 둘의 내적은 $-1$이며 첫째와 셋째의 내적은 $1 - 1 = 0$이므로 그람 행렬이 같다. 격자의 그람 행렬의 (4)의 (ii)에 의해 두 격자는 등거리 동치이다.
:::

## 예시와 반례

:::example[$\mathfrak{L}(\mathrm{A}_1)$과 $\mathfrak{L}(\mathrm{D}_2)$]
$\mathfrak{L}(\mathrm{A}_1) = \{(m, -m) : m \in \mathbb{Z}\}$는 직선 $H_1$ 위의 격자이고 여부피는 $\sqrt{2}$입니다. 가장 짧은 원소는 $\pm(1, -1)$의 $1 \cdot 2 = 2$개입니다. $\mathfrak{L}(\mathrm{D}_2)$의 $\mathbb{Z}$-기저는 $(1, -1)$, $(1, 1)$이고 둘은 직교하며 노름이 $\sqrt{2}$입니다. 그래서 $\mathfrak{L}(\mathrm{D}_2)$는 [[square-and-hexagonal-lattices|정사각 격자]]입니다. 또 $\mathfrak{L}(\mathrm{D}_2)$는 두 직선 위에 놓인, $\mathfrak{L}(\mathrm{A}_1)$과 등거리 동치인 격자의 직교합입니다. 가장 짧은 원소는 $2 \cdot 2 \cdot 1 = 4$개입니다.
:::

:::example[$\mathfrak{L}(\mathrm{D}_3)$의 가장 짧은 원소 열두 개]
$(\pm 1, \pm 1, 0)$, $(\pm 1, 0, \pm 1)$, $(0, \pm 1, \pm 1)$의 $12$개입니다. (3)의 두 식 $n(n+1)$과 $2n(n-1)$은 $n = 3$에서 모두 $12$를 줍니다. (5)와 맞습니다.
:::

:::counterexample[유니모듈러 격자가 아닌 $\mathfrak{L}(\mathrm{A}_n)$과 $\mathfrak{L}(\mathrm{D}_n)$]
$\mathfrak{L}(\mathrm{A}_n)$의 여부피의 제곱은 $n + 1 \ge 2$이고 $\mathfrak{L}(\mathrm{D}_n)$의 것은 $4$이므로, 두 계열에는 유니모듈러 격자가 하나도 없습니다. 특히 $s = \frac{1}{2}(e_1 + \cdots + e_n)$은 $\mathfrak{L}(\mathrm{D}_n)$의 모든 원소와의 내적이 정수이지만 $\mathfrak{L}(\mathrm{D}_n)$의 원소가 아닙니다.
:::

## 확인 질문

:::check[$\mathfrak{L}(\mathrm{D}_4)^{*}$에서 $0$이 아닌 원소의 노름의 최솟값은 얼마이고 몇 개의 원소가 그 값을 갖는가?]
$\mathbb{Z}^4$의 $0$이 아닌 원소 가운데 가장 짧은 것은 노름이 $1$인 $\pm e_i$의 $8$개입니다. $s + \mathbb{Z}^4$의 원소는 성분의 절댓값이 모두 $\frac{1}{2}$ 이상이므로 노름이 $1$ 이상이고, $1$인 것은 $(\pm\frac{1}{2}, \pm\frac{1}{2}, \pm\frac{1}{2}, \pm\frac{1}{2})$의 $16$개입니다. 최솟값은 $1$이고 모두 $24$개입니다. $\mathfrak{L}(\mathrm{D}_4)$의 가장 짧은 원소도 $24$개입니다.
:::

:::check[$\alpha_1, \dots, \alpha_n$ 대신 $e_1 - e_{n+1}, e_2 - e_{n+1}, \dots, e_n - e_{n+1}$도 $\mathfrak{L}(\mathrm{A}_n)$의 $\mathbb{Z}$-기저인가?]
그렇습니다. $x \in \mathfrak{L}(\mathrm{A}_n)$이면 $x = x_1(e_1 - e_{n+1}) + \cdots + x_n(e_n - e_{n+1})$입니다. $e_{n+1}$의 계수는 $-(x_1 + \cdots + x_n) = x_{n+1}$이 되기 때문입니다. 이 $\mathbb{Z}$-기저에 관한 그람 행렬은 대각성분이 $2$이고 나머지 성분이 모두 $1$입니다.
:::
