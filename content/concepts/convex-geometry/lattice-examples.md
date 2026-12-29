---
title: 격자의 예
title_en: Examples of Lattices
aliases: [정수점 격자의 성질, 직사각 격자, 육각 격자의 그람 행렬, 격자의 좋은 기저와 나쁜 기저, rectangular lattice, hexagonal lattice Gram matrix, good and bad bases]
kind: proposition
field: convex-geometry
msc: ["11H06"]
level: undergrad
summary: "ℤⁿ, 좌표축 방향의 벡터가 정하는 직사각 격자, 육각 격자의 그람 행렬과 여부피, 쌍대 격자를 구한다. 육각 격자는 크기를 맞추면 𝔏(A₂)와 등거리 동치이다. 또 ℤ² 에는 두 항이 얼마든지 길고 거의 나란한 ℤ-기저가 있음을 보인다."
proof: full
requires: [real-function-space, matrix, matrix-product, matrix-vector-product, transpose, standard-basis, standard-inner-product, norm-in-inner-product-space, subspace, orthogonal-matrix, determinant, positive-definite-matrix, finite-product-of-reals, diagonalizable, translation-lattice-and-point-group, plane-isometries-in-matrix-form, square-and-hexagonal-lattices, lattice-in-rn, lattice-in-a-subspace, basis-adapted-to-sublattice-flag, dual-lattice, gram-matrix-of-a-lattice, sections-and-projections-of-a-lattice, integral-and-unimodular-lattices, root-lattices-a-and-d]
sources:
  - ref: hahnle-lattices-and-convex-bodies
    loc: "4장 Successive minima and covering radius 절의 두 Example, chapter04-dual-fourier.tex:167–183, 243–255"
    checked: original
    note: "대각행렬로 정한 ℝ² 의 격자의 쌍대 격자와 가장 짧은 벡터의 길이를 적는다. (2)의 n = 2 인 경우이다. 앞의 Example 의 격자는 확인 질문 '(2)에서 $a_1 = 1$, $a_2 = 3$이면 $\\mathfrak{L}^{*}$에서 $\\mathfrak{L}$의 지표는 얼마인가?'의 격자와 같다."
  - ref: peikert-lattices-in-cryptography
    loc: "1강 Lemma(두 기저가 같은 격자를 정하는 조건)와 그 앞 문단, src/lec01 - Introduction.tex:149–172"
    checked: original
    note: "한 격자의 여러 기저가 모두 유니모듈러 행렬로 이어진다는 것과, 기저가 여럿이라는 것이 암호에 쓰인다는 말이 있다. ℤⁿ 의 기저가 바로 유니모듈러 행렬이라는 Corollary(169–172)를 행렬식이 1 인 2 차 행렬에 쓴 것이 (4)이다."
  - ref: de-laat-vallentin-breakthrough-in-sphere-packing
    loc: "2.1절 Lattice Packings, 세 격자의 기저, p.2"
    checked: original
    note: "2 차원에서 가장 조밀한 격자를 (2, 0)과 (−1, √3)으로 정한다. (3)에서 c = 2 인 육각 격자의 ℤ-기저 v, Rt(2π/3)v 와 같은 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이다. 격자, $\mathbb{Z}$-기저, 여부피 $\operatorname{covol}$은 [[lattice-in-rn|ℝⁿ 의 격자]], $\mathfrak{L}^{*}$는 [[dual-lattice|쌍대 격자]], 그람 행렬과 등거리 동치는 [[gram-matrix-of-a-lattice|격자의 그람 행렬]], 정수 격자·짝수 격자·유니모듈러 격자는 [[integral-and-unimodular-lattices|같은 이름의 항목]]의 것이다. $e_1, \dots, e_n$은 [[standard-basis|표준기저]]이고, 육각 격자와 $\mathbb{R}^2$의 격자의 가장 짧은 벡터는 [[square-and-hexagonal-lattices|정사각 격자와 육각 격자]], $\operatorname{Rt}(\theta)$는 [[plane-isometries-in-matrix-form|행렬로 적은 평면의 강체 운동]], $\mathfrak{L}(\mathrm{A}_2)$는 [[root-lattices-a-and-d|근 격자]]의 것이다.

1. ($\mathbb{Z}^n$) $(\mathbb{Z}^n)^{*} = \mathbb{Z}^n$이고 $\mathbb{Z}^n$은 유니모듈러 격자이며 짝수 격자가 아니다. $0$이 아닌 $x \in \mathbb{Z}^n$의 $\lVert x \rVert$의 최솟값은 $1$이고, 그 값을 갖는 원소는 $e_1, -e_1, \dots, e_n, -e_n$의 $2n$개이다.
2. (직사각 격자) $a_1, \dots, a_n$이 양의 실수이고 $\mathfrak{L}$이 $a_1 e_1, \dots, a_n e_n$이 정하는 격자라 하자.
   - (i) $\operatorname{covol}(\mathfrak{L}) = a_1 \cdots a_n$이고, $\mathfrak{L}^{*}$는 $a_1^{-1}e_1, \dots, a_n^{-1}e_n$이 정하는 격자이다. $0$이 아닌 $x \in \mathfrak{L}$의 $\lVert x \rVert$의 최솟값은 $a_1, \dots, a_n$의 최솟값이다.
   - (ii) $\mathfrak{L}$이 정수 격자인 것은 정확히 $a_1^2, \dots, a_n^2$이 모두 자연수일 때이다. $\mathfrak{L}$이 유니모듈러 격자인 것은 정확히 $\mathfrak{L} = \mathbb{Z}^n$일 때이다.
3. (육각 격자) $L$이 $\mathbb{R}^2$의 육각 격자이고 $v$가 $L$의 가장 짧은 벡터이며 $c = \lVert v \rVert$라 하자.
   - (i) $\mathbb{Z}$-기저 $v, \operatorname{Rt}(2\pi/3)v$에 관한 $L$의 그람 행렬은 $\dfrac{c^2}{2}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$이고 $\operatorname{covol}(L) = \frac{\sqrt{3}}{2}c^2$이다.
   - (ii) $\mathfrak{L}(\mathrm{A}_2)$는 $c = \sqrt{2}$인 육각 격자와 등거리 동치이다. 일반적으로 $L$은 $\frac{c}{\sqrt{2}}\,\mathfrak{L}(\mathrm{A}_2)$와 등거리 동치이다.
   - (iii) $L^{*}$도 육각 격자이고, 그 가장 짧은 벡터의 노름은 $\frac{2}{\sqrt{3}\,c}$이다.
4. (긴 벡터로 된 $\mathbb{Z}$-기저) $k$가 자연수이면 $u_k = (k, 1)$, $v_k = (k^2 - 1, k)$는 $\mathbb{Z}^2$의 $\mathbb{Z}$-기저이다. $\lVert u_k \rVert \ge k$이고 $\lVert v_k \rVert \ge k$이며, $v_k$와 $\operatorname{span}(u_k)$의 거리는 $\dfrac{1}{\sqrt{k^2 + 1}}$이다.
:::

:::english
$n$ is a natural number. Lattices, $\mathbb{Z}$-bases, the covolume, the dual lattice $\mathfrak{L}^{*}$, Gram matrices, isometric lattices, and integral, even and unimodular lattices are as in the corresponding entries. $e_1, \dots, e_n$ is the standard basis. Hexagonal lattices and shortest vectors of lattices in $\mathbb{R}^2$ are as in the entry on square and hexagonal lattices, $\operatorname{Rt}(\theta)$ is the rotation matrix, and $\mathfrak{L}(\mathrm{A}_2)$ is the root lattice.

1. ($\mathbb{Z}^n$) $(\mathbb{Z}^n)^{*} = \mathbb{Z}^n$, and $\mathbb{Z}^n$ is a unimodular lattice that is not even. The minimum of $\lVert x \rVert$ over nonzero $x \in \mathbb{Z}^n$ is $1$, and it is attained by exactly the $2n$ elements $e_1, -e_1, \dots, e_n, -e_n$.
2. (Rectangular lattices) Let $a_1, \dots, a_n$ be positive real numbers and let $\mathfrak{L}$ be the lattice determined by $a_1 e_1, \dots, a_n e_n$.
   - (i) $\operatorname{covol}(\mathfrak{L}) = a_1 \cdots a_n$, and $\mathfrak{L}^{*}$ is the lattice determined by $a_1^{-1}e_1, \dots, a_n^{-1}e_n$. The minimum of $\lVert x \rVert$ over nonzero $x \in \mathfrak{L}$ is the minimum of $a_1, \dots, a_n$.
   - (ii) $\mathfrak{L}$ is integral if and only if $a_1^2, \dots, a_n^2$ are all natural numbers. $\mathfrak{L}$ is unimodular if and only if $\mathfrak{L} = \mathbb{Z}^n$.
3. (Hexagonal lattices) Let $L$ be a hexagonal lattice in $\mathbb{R}^2$, let $v$ be a shortest vector of $L$ and let $c = \lVert v \rVert$.
   - (i) The Gram matrix of $L$ with respect to the $\mathbb{Z}$-basis $v, \operatorname{Rt}(2\pi/3)v$ is $\dfrac{c^2}{2}\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$, and $\operatorname{covol}(L) = \frac{\sqrt{3}}{2}c^2$.
   - (ii) $\mathfrak{L}(\mathrm{A}_2)$ is isometric to a hexagonal lattice with $c = \sqrt{2}$. In general $L$ is isometric to $\frac{c}{\sqrt{2}}\,\mathfrak{L}(\mathrm{A}_2)$.
   - (iii) $L^{*}$ is also a hexagonal lattice, and its shortest vectors have norm $\frac{2}{\sqrt{3}\,c}$.
4. ($\mathbb{Z}$-bases of long vectors) If $k$ is a natural number, then $u_k = (k, 1)$, $v_k = (k^2 - 1, k)$ is a $\mathbb{Z}$-basis of $\mathbb{Z}^2$. Moreover $\lVert u_k \rVert \ge k$, $\lVert v_k \rVert \ge k$, and the distance between $v_k$ and $\operatorname{span}(u_k)$ is $\dfrac{1}{\sqrt{k^2 + 1}}$.
:::

## 직관

앞 항목들에서 정한 말을 손으로 계산할 수 있는 격자에서 확인합니다. (1)과 (2)는 좌표축을 따라 놓인 격자여서 모든 것이 성분마다 따로 계산됩니다. 한 방향으로 길게 늘이면 쌍대 격자는 그 방향으로 짧아집니다.

육각 격자는 정삼각형으로 평면을 채운 꼭짓점들입니다. 그람 행렬을 보면 $\mathbb{R}^3$의 평면 위에 놓인 $\mathfrak{L}(\mathrm{A}_2)$와 같은 격자임을 알 수 있습니다. 쌍대 격자도 다시 육각 격자가 되는 것은 회전 대칭이 쌍대 격자로 그대로 넘어가기 때문입니다.

(4)는 뒤집어 읽어야 합니다. $\mathbb{Z}^2$에는 $e_1$, $e_2$라는 짧고 직교하는 $\mathbb{Z}$-기저가 있지만, 같은 격자를 아주 길고 거의 나란한 두 벡터로도 적을 수 있습니다. 긴 $\mathbb{Z}$-기저만 받은 사람에게는 이 격자에 길이가 $1$인 벡터가 있다는 것이 한눈에 보이지 않습니다.

## 증명

:::idea
(2)는 대각행렬의 계산이고 (1)은 그 특별한 경우입니다. (3)은 그람 행렬을 $\mathfrak{L}(\mathrm{A}_2)$의 것과 견주고, 쌍대 격자에는 회전으로 하는 육각 격자의 판정을 씁니다. (4)는 행렬식이 $1$이라는 것과 단면의 여부피입니다.
:::

:::hint
$\operatorname{Rt}(2\pi/3)$이 $L$을 $L$로 보내면 $L^{*}$는 어디로 보냅니까?
:::

:::proof
**2의 증명.** (i) $a_1 e_1, \dots, a_n e_n$을 열로 하는 행렬은 $D = \operatorname{diag}(a_1, \dots, a_n)$이고 $\det D = a_1 \cdots a_n > 0$이다. $(D^T)^{-1} = \operatorname{diag}(a_1^{-1}, \dots, a_n^{-1})$이므로 쌍대 격자의 (1)의 (ii)에서 둘째 주장이 나온다. $x = m_1 a_1 e_1 + \cdots + m_n a_n e_n$($m_i \in \mathbb{Z}$)이고 $x \ne 0$이면 $m_i \ne 0$인 $i$가 있고 $\lVert x \rVert \ge |m_i| a_i \ge a_i$이다. 따라서 $\lVert x \rVert$는 $a_1, \dots, a_n$의 최솟값 이상이고, 그 최솟값이 $a_i$이면 $x = a_i e_i$에서 같다.

(ii) 이 $\mathbb{Z}$-기저에 관한 그람 행렬은 $\operatorname{diag}(a_1^2, \dots, a_n^2)$이다. 정수 격자, 짝수 격자, 유니모듈러 격자의 (1)의 (i)에 의해 $\mathfrak{L}$이 정수 격자인 것은 정확히 $a_i^2$이 모두 정수, 곧 자연수일 때이다. $\mathfrak{L}$이 유니모듈러 격자이면 $a_1^2 \cdots a_n^2 = 1$인 자연수들이므로 모두 $1$이고, $a_i > 0$이므로 $a_i = 1$이며 $\mathfrak{L} = \mathbb{Z}^n$이다. 거꾸로 $\mathbb{Z}^n$의 그람 행렬 $I_n$은 성분이 정수이고 행렬식이 $1$이므로 $\mathbb{Z}^n$은 유니모듈러 격자이다.

**1의 증명.** (2)에서 $a_1 = \cdots = a_n = 1$인 경우이다. $\lVert e_1 \rVert^2 = 1$은 홀수이므로 짝수 격자가 아니다. 성분이 정수인 $x$에서 $\lVert x \rVert^2 = 1$이면 제곱의 합이 $1$이므로 꼭 한 성분이 $1$이나 $-1$이고 나머지는 $0$이다.

**3의 증명.** $R = \operatorname{Rt}(2\pi/3)$로 두자. 정사각 격자와 육각 격자의 (4)의 (i)에 의해 $v, Rv$는 $L$의 $\mathbb{Z}$-기저이고 정수 $k$, $l$에서 $\lVert kv + lRv \rVert^2 = (k^2 - kl + l^2)c^2$이다.

(i) $\lVert v \rVert^2 = \lVert Rv \rVert^2 = c^2$이고, $k = l = 1$로 두면 $\lVert v + Rv \rVert^2 = c^2$이므로 $2\langle v, Rv \rangle = c^2 - 2c^2 = -c^2$이다. 이것이 그람 행렬이고, 그 행렬식은 $c^4 - \frac{1}{4}c^4 = \frac{3}{4}c^4$이다. 격자의 그람 행렬의 (1)에 의해 여부피는 그 제곱근이다.

(ii) 근 격자의 (1)에 의해 $\mathfrak{L}(\mathrm{A}_2)$의 $\mathbb{Z}$-기저 $e_1 - e_2, e_2 - e_3$에 관한 그람 행렬은 $\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}$이고, $t > 0$이면 $t\,\mathfrak{L}(\mathrm{A}_2)$의 것은 그 $t^2$배이다. $t = c/\sqrt{2}$이면 (i)의 행렬과 같으므로 격자의 그람 행렬의 (4)의 (ii)에 의해 두 격자는 등거리 동치이다. $c = \sqrt{2}$인 육각 격자가 있음을 보인다. $v' = (\sqrt{2}, 0)$으로 두면 $\lVert v' \rVert^2 = \lVert Rv' \rVert^2 = 2$이고 $\langle v', Rv' \rangle = 2\cos(2\pi/3) = -1$이다. $v'$과 $Rv'$은 서로의 실수배가 아니므로 $\mathbb{R}^2$의 기저이고, 이 기저가 정하는 격자는 육각 격자이다. 정수 $k$, $l$에서 $\lVert kv' + lRv' \rVert^2 = 2(k^2 - kl + l^2)$이고, $k^2 - kl + l^2 = (k - \frac{l}{2})^2 + \frac{3}{4}l^2$은 $k = l = 0$일 때만 $0$이고 그 밖에는 양의 정수이므로 $v'$은 이 격자의 가장 짧은 벡터이다.

(iii) 정사각 격자와 육각 격자의 (2)에 의해 $R \in \operatorname{O}_L$, 곧 $T_R(L) = L$이다. $R$는 직교행렬이므로 쌍대 격자의 (4)의 (ii)에 의해 $T_R(L^{*}) = T_R(L)^{*} = L^{*}$이고, 같은 (2)에 의해 $L^{*}$는 육각 격자이다. 그 가장 짧은 벡터의 노름을 $c'$이라 하면 (i)과 쌍대 격자의 (2)에 의해 $\frac{\sqrt{3}}{2}c^2 \cdot \frac{\sqrt{3}}{2}c'^2 = 1$이고, $c'^2 = \frac{4}{3c^2}$이다.

**4의 증명.** $u_k$, $v_k$를 열로 하는 정수행렬의 행렬식은 $k \cdot k - (k^2 - 1) \cdot 1 = 1$이다. ℝⁿ 의 격자의 (1)의 (iii)에 의해 두 벡터가 정하는 격자는 여부피가 $1$이고 $\mathbb{Z}^2$에 포함되므로, 그 항목의 (2)의 (ii)에 의해 $\mathbb{Z}^2$이다. $\lVert u_k \rVert^2 = k^2 + 1 \ge k^2$이고
$$
\begin{aligned}
\lVert v_k \rVert^2 &= (k^2 - 1)^2 + k^2 \\
&\ge k^2
\end{aligned}
$$
이다. $W = \operatorname{span}(u_k)$라 하자. [[basis-adapted-to-sublattice-flag|부분공간의 열에 맞춘 ℤ-기저]]의 (2)의 (ii)에 의해 $\mathbb{Z}^2 \cap W$의 $\mathbb{Z}$-기저는 $u_k$이고 여부피는 $\sqrt{k^2 + 1}$이다. [[sections-and-projections-of-a-lattice|격자의 단면과 사영]]의 (1)의 (i)에 의해 $v_k$의 $W^\perp$로의 직교사영은 $\mathbb{Z}^2$의 사영의 $\mathbb{Z}$-기저이므로 그 노름은 (2)의 $h$이고, (2)의 (i)에 의해 $h = 1/\sqrt{k^2 + 1}$이다.
:::

## 예시와 반례

:::example[$k = 10$일 때의 (4)]
$u_{10} = (10, 1)$, $v_{10} = (99, 10)$은 $\mathbb{Z}^2$의 $\mathbb{Z}$-기저입니다. $e_1 = 10u_{10} - v_{10}$이고 $e_2 = -99u_{10} + 10v_{10}$입니다. 짧은 벡터 $e_2$를 얻으려면 큰 계수가 필요합니다. 두 벡터의 길이는 약 $10.05$와 $99.50$이지만 $v_{10}$은 $u_{10}$이 생성하는 직선에서 $0.1$보다 조금 덜 떨어져 있습니다.
:::

:::example[그람 행렬로 견준 정사각 격자와 육각 격자]
가장 짧은 벡터의 노름이 $1$인 정사각 격자의 여부피는 $1$이고, 육각 격자의 여부피는 (3)에 의해 $\frac{\sqrt{3}}{2} \approx 0.866$입니다. 두 점 사이의 거리가 $1$ 이상이라는 조건을 똑같이 지키면서 육각 격자가 점을 더 촘촘히 놓습니다.
:::

:::counterexample[쌍대 격자와 등거리 동치이지만 유니모듈러 격자가 아닌 육각 격자]
$c^2 = \frac{2}{\sqrt{3}}$인 육각 격자 $L$의 여부피는 $1$이고, (3)의 (iii)에 의해 $L^{*}$의 가장 짧은 벡터의 노름의 제곱도 $\frac{4}{3c^2} = \frac{2}{\sqrt{3}}$입니다. (3)의 (ii)에 의해 $L$과 $L^{*}$는 등거리 동치입니다. 그러나 $\frac{2}{\sqrt{3}}$은 정수가 아니므로 $L$은 정수 격자가 아니고, $L \ne L^{*}$입니다. 유니모듈러 격자라는 조건은 $L^{*}$와 모양이 같은 것이 아니라 같은 집합이라는 것입니다.
:::

## 확인 질문

:::check[(2)에서 $a_1 = 1$, $a_2 = 3$이면 $\mathfrak{L}^{*}$에서 $\mathfrak{L}$의 지표는 얼마인가?]
그람 행렬이 $\operatorname{diag}(1, 9)$이므로 $\mathfrak{L}$은 정수 격자이고 지표는 여부피의 제곱 $9$입니다. 실제로 $\mathfrak{L}^{*}$는 $e_1$, $\frac{1}{3}e_2$가 정하는 격자이고, $\frac{1}{3}e_2$의 $9$배가 $3e_2$입니다.
:::

:::check[$\mathfrak{L}(\mathrm{A}_2)$는 $\mathbb{R}^2$의 직사각 격자와 등거리 동치인가?]
아닙니다. $\mathfrak{L}(\mathrm{A}_2)$에는 노름의 제곱이 $2$인 원소가 $6$개이고 이것이 가장 짧은 원소입니다. 직사각 격자 $\mathfrak{L}$에서 $m_1^2a_1^2 + m_2^2a_2^2$의 $0$이 아닌 최솟값을 갖는 원소는 $a_1 \ne a_2$이면 $2$개, $a_1 = a_2$이면 $4$개입니다. 등거리 동치인 두 격자에서는 이 개수가 같아야 합니다.
:::
