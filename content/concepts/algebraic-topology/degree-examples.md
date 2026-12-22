---
title: 사상도의 계산
title_en: Computing Degrees
aliases: [가역행렬이 주는 구면 사상의 사상도, 사상도의 예, 두 바퀴 도는 사상의 사상도, degree of a linear map on the sphere, examples of degrees]
kind: proposition
proof: full
field: algebraic-topology
msc: ["55M25"]
level: undergrad
summary: 가역행렬을 곱한 다음 노름으로 나누는 구면의 사상의 사상도는 행렬식이 양수이면 1, 음수이면 -1이고, 직교행렬이면 행렬식과 같다. 원에서 각을 두 배로 하는 사상의 사상도가 2라는 것을 단체 근사로 셈하고, 그 거듭한 합성과 반사로 사상도가 2의 거듭제곱과 그 음수인 사상을, 전사이지만 사상도가 0인 사상을 적는다.
requires: [degree-of-a-sphere-map, degree-of-reflections-and-antipodal-map, sphere-maps-without-fixed-points, cross-polytope-complex, unit-sphere-in-rn, matrix, matrix-vector-product, matrix-product, elementary-matrix, row-equivalence, invertible-matrix, invertible-matrix-and-row-reduction, determinant, determinant-of-product, orthogonal-matrix, norm-in-inner-product-space, continuity-of-maps-into-rn, max-metric-and-product-topology, maps-into-a-product, subspace-and-continuity, homotopy-of-maps, simplicial-approximation, open-star-of-a-vertex, realization-of-barycentric-subdivision, barycentric-subdivision, code-of-a-finite-set-of-integers, subdivision-chain-map, subdivision-preserves-homology, chain-map-of-a-simplicial-map, ordered-simplex-symbol, square-root-exists]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1.7 소절 Application: Maps of Spheres and Fixed Point Theorems, and Euler Number, Theorem 4.1.29, p.68; Theorem 4.1.32 뒤 문단, p.69"
    checked: original
    note: "(1)의 증명이 쓰는 두 가지, 곧 합성의 사상도가 곱이라는 것과 좌표 하나의 부호를 바꾸는 사상의 사상도가 −1 이라는 것의 근거이다."
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "9.2절 The Fundamental Group, 원의 기본군의 예, p.192"
    checked: original
    note: "(2), (3)과 관계있다. 출처는 원에서 z 를 z^n 으로 보내는 사상의 사상도가 n 이라고 다른 책(Hu)을 들어 적는다. (2)의 함수는 ℝ² 의 점을 복소수로 옮기면 제곱이다."
  - ref: blumberg-mandell-quantitative-homotopy
    loc: "4절 Review of Simplicial Approximation, Example 4.6, p.7"
    checked: original
    note: "(2)와 관계있다. 출처는 단체의 둘레 ∂∆[2] 를 원의 모형으로 하여 원을 d 번 감는 사상을 거듭한 세분에서 단체 사상으로 근사하는 것을 다룬다. (2)의 증명은 변이 넷인 Oct_1 을 한 번 세분한다."
status: reviewed
added: 2026-12-22
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
---

:::statement
$n \ge 1$은 정수이다. $\mathbb{S}^n$과 $\rho$는 [[unit-sphere-in-rn|ℝⁿ⁺¹ 의 단위구면]]의 것이고, 사상도는 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 것이다. $Ax$는 [[matrix-vector-product|행렬과 벡터의 곱]], $\det$는 [[determinant|행렬식]], 가역은 [[invertible-matrix|가역행렬과 역행렬]]의 것, 직교행렬은 [[orthogonal-matrix|직교행렬]]의 것이다.

1. (가역행렬) $A$가 가역인 $(n + 1) \times (n + 1)$ [[matrix|행렬]]이면 $x \in \mathbb{S}^n$에서 $Ax \ne 0$이고,
   $$
   \begin{aligned}
   \varphi_A(x) &= \rho(Ax) \\
   &= \lVert Ax \rVert^{-1} Ax
   \end{aligned}
   $$
   로 정한 $\varphi_A : \mathbb{S}^n \to \mathbb{S}^n$은 연속이다. $\varphi_A$의 사상도는 $\det A > 0$이면 $1$, $\det A < 0$이면 $-1$이다. $A$가 직교행렬이면 $\varphi_A(x) = Ax$이고 사상도는 $\det A$이다.
2. (두 바퀴) $x \in \mathbb{S}^1$에서
   $$
   q(x) = (x_1^2 - x_2^2,\ 2x_1x_2)
   $$
   로 정한 $q$는 $\mathbb{S}^1$에서 $\mathbb{S}^1$로의 연속함수이고 사상도는 $2$이다.
3. (거듭한 합성) $k \ge 1$이 정수이고 $q^{(k)}$가 $q$를 $k$번 합성한 함수이면 $q^{(k)}$의 사상도는 $2^k$이다. $r(x) = (x_1, -x_2)$이면 $r \circ q^{(k)}$의 사상도는 $-2^k$이다.
4. (전사이지만 사상도가 $0$인 함수) $x \in \mathbb{S}^1$에서
   $$
   f(x) = (x_1^2 - x_2^2,\ 2x_1|x_2|)
   $$
   로 정한 $f$는 $\mathbb{S}^1$에서 $\mathbb{S}^1$로의 연속인 전사이고 사상도는 $0$이다.

$\varphi_A$, $q$, $q^{(k)}$는 이 항목 안에서만 쓰는 이름이다.
:::

:::english
Let $n \ge 1$, and let $\rho(x) = \lVert x \rVert^{-1} x$ for nonzero $x \in \mathbb{R}^{n+1}$.

1. (Invertible matrices) If $A$ is an invertible $(n + 1) \times (n + 1)$ matrix, then $Ax \ne 0$ for $x \in \mathbb{S}^n$ and $\varphi_A(x) = \rho(Ax) = \lVert Ax \rVert^{-1} Ax$ defines a continuous map $\varphi_A : \mathbb{S}^n \to \mathbb{S}^n$. Its degree is $1$ if $\det A > 0$ and $-1$ if $\det A < 0$. If $A$ is orthogonal, then $\varphi_A(x) = Ax$ and the degree is $\det A$.
2. (Twice around) The formula $q(x) = (x_1^2 - x_2^2,\ 2x_1x_2)$ defines a continuous map $q : \mathbb{S}^1 \to \mathbb{S}^1$ of degree $2$.
3. (Iterated composition) If $k \ge 1$ and $q^{(k)}$ is the composite of $k$ copies of $q$, then $q^{(k)}$ has degree $2^k$. With $r(x) = (x_1, -x_2)$, the map $r \circ q^{(k)}$ has degree $-2^k$.
4. (Surjective of degree $0$) The formula $f(x) = (x_1^2 - x_2^2,\ 2x_1|x_2|)$ defines a continuous surjective map $f : \mathbb{S}^1 \to \mathbb{S}^1$ of degree $0$.
:::

## 직관

가역행렬은 구면을 늘이고 기울이지만, 노름으로 나누면 다시 구면이 됩니다. 행렬을 기본행렬의 곱으로 쪼개면, 한 행에 다른 행의 배수를 더하는 것과 한 행에 양수를 곱하는 것은 조금씩 줄여 가며 단위행렬까지 되돌릴 수 있고 그동안 내내 가역입니다. 되돌릴 수 없는 것은 부호를 바꾸는 것과 두 행을 맞바꾸는 것이고, 이 둘은 사상도에도 행렬식에도 $-1$을 곱합니다. 그래서 사상도는 행렬식의 크기는 잊고 부호만 기억합니다.

(2)의 $q$는 각이 $\theta$인 점을 각이 $2\theta$인 점으로 보내는 함수입니다. 원을 한 바퀴 도는 동안 값은 두 바퀴를 돕니다. (4)의 $f$는 위쪽 반원에서는 $q$와 같고 아래쪽 반원에서는 $q$를 거꾸로 따라갑니다. 위쪽 반원만으로 원 전체를 한 번 덮지만, 아래쪽에서 그것을 되감아 합이 $0$이 됩니다. 사상도가 $0$이라는 것과 어떤 점을 빠뜨린다는 것은 같은 말이 아닙니다.

## 증명

:::idea
(1)은 두 행렬의 곱이 두 사상의 합성에 대응한다는 것으로 기본행렬의 경우로 줄이고, 기본행렬은 가역인 행렬들을 지나는 호모토피와 앞 항목의 (2)로 처리한다. (2)는 $\operatorname{Oct}_1$을 한 번 세분한 여덟 꼭짓점에서 단체 근사를 적고 순환 $z_1$이 가는 곳을 셈한다. (4)는 $f$를 전사가 아닌 함수와 $q$의 합성으로 적는다.
:::

:::hint
(1)에서 $c < 0$이면 $D_k(c) = D_k(-c)D_k(-1)$이다.
:::

:::hint
(2)에서 꼭짓점 $c(\sigma)$의 열린 별은 세분에서 $\sigma$의 꼭짓점의 좌표가 다른 모든 꼭짓점의 좌표보다 큰 점들이 이루는 집합이다. $\sigma = \{1\}$이면 $\mathbb{S}^1$에서 $y_1 > |y_2|$인 점들이다.
:::

:::proof
**(1)** $A$가 가역이고 $Ax = 0$이면 $x = A^{-1}(Ax) = 0$이므로 $x \in \mathbb{S}^n$에서 $Ax \ne 0$이다. $x$를 $Ax$로 보내는 함수는 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (iii)에 의해 연속이고 $\rho$는 단위구면의 (2)에 의해 연속이므로 $\varphi_A$는 연속이다. $c > 0$이면 $\rho(cy) = \rho(y)$라는 것(같은 (2))을 쓰면, $A$, $B$가 가역일 때 $c = \lVert Bx \rVert^{-1}$로 두어
$$
\begin{aligned}
\varphi_A(\varphi_B(x)) &= \rho(A(cBx)) \\
&= \rho(c\,(AB)x) \\
&= \varphi_{AB}(x)
\end{aligned}
$$
이다([[matrix-product|행렬의 곱]]의 (1)). 곧 $\varphi_{AB} = \varphi_A \circ \varphi_B$이고 [[degree-of-a-sphere-map|구면 사이 사상의 사상도]]의 (4)에 의해 $\varphi_{AB}$의 사상도는 $\varphi_A$와 $\varphi_B$의 사상도의 곱이다.

실수 $a \ne 0$의 부호를 $a > 0$이면 $1$, $a < 0$이면 $-1$이라 하자. 곱의 부호는 부호의 곱이다. "$\varphi_A$의 사상도는 $\det A$의 부호이다"를 $A$에 대한 주장이라 하자. $A$와 $B$에 대한 주장이 성립하면 [[determinant-of-product|곱의 행렬식]]의 (1)에 의해 $AB$에 대한 주장도 성립한다.

*기본행렬.* $(n + 1) \times (n + 1)$ [[elementary-matrix|기본행렬과 기본 행 연산]]의 세 꼴에서 주장을 보인다. 먼저 다음을 쓴다. $t \in [0, 1]$마다 가역행렬 $M_t$가 있고 각 성분이 $t$의 일차 이하의 식 $a + bt$이면, $\varphi_{M_0}$은 $\varphi_{M_1}$과 호모토픽하다([[homotopy-of-maps|연속사상의 호모토피]]). 실제로 $M_t x$의 각 좌표는 $(x, t)$의 좌표들의 곱과 합이므로, [[max-metric-and-product-topology|최대 거리의 위상은 곱위상이다]]의 (1), [[maps-into-a-product|사영과 곱으로 가는 함수]]의 (1)의 (i), ℝᵐ 값 함수의 연속의 (1), (2)에 의해 $(x, t)$에서의 값이 $M_t x$인 함수 $\mathbb{S}^n \times [0, 1] \to \mathbb{R}^{n+1} - \{0\}$은 연속이다. 여기에 $\rho$를 합성하면 $\varphi_{M_0}$에서 $\varphi_{M_1}$로의 호모토피이다.

- $R_{k,j}(c)$: $M_t = R_{k,j}(tc)$로 둔다. 기본행렬과 기본 행 연산의 (3)에 의해 모든 $t$에서 가역이고, $M_0 = I_{n+1}$, $M_1 = R_{k,j}(c)$이다. $\varphi_{I_{n+1}}$은 항등함수이므로 구면 사이 사상의 사상도의 (2), (3)에 의해 $\varphi_{R_{k,j}(c)}$의 사상도는 $1$이다. [[determinant|행렬식]]의 (5)에 의해 $\det R_{k,j}(c) = 1$이다.
- $D_k(c)$, $c > 0$: $M_t = D_k((1 - t) + tc)$로 둔다. $1 - t$와 $tc$는 $0$ 이상이고 함께 $0$일 수 없으므로 $(1 - t) + tc > 0$이고 $M_t$는 가역이다. $M_0 = I_{n+1}$, $M_1 = D_k(c)$이므로 사상도는 $1$이고, $\det D_k(c) = c > 0$이다.
- $D_k(c)$, $c < 0$: 기본행렬과 기본 행 연산의 (2)에 의해 $D_k(c) = D_k(-c)D_k(-1)$이다. $\varphi_{D_k(-1)}$은 $k$번째 좌표의 부호만 바꾸는 함수이므로 [[degree-of-reflections-and-antipodal-map|좌표의 부호와 자리를 바꾸는 사상의 사상도]]의 (2)에 의해 사상도가 $-1$이다. $-c > 0$이므로 $\varphi_{D_k(c)}$의 사상도는 $1 \cdot (-1) = -1$이고, $\det D_k(c) = c < 0$이다.
- $P_{j,k}$: $\varphi_{P_{j,k}}$는 $j$번째와 $k$번째 좌표를 맞바꾸는 함수이므로 같은 (2)에 의해 사상도가 $-1$이고, $\det P_{j,k} = -1$이다.

*일반의 경우.* $A$가 가역이면 [[invertible-matrix-and-row-reduction|가역행렬과 행 소거]]의 (1)에 의해 $A$는 기본행렬의 곱이다. 곧 [[row-equivalence|행 동치]]의 뜻에서 $F_1 = I_{n+1}$, $F_N = A$이고 $1 \le i < N$인 각 $i$에서 $F_{i+1} = G F_i$인 기본행렬 $G$가 있는 열 $F_1, \dots, F_N$이 있다. $F_1$에 대한 주장은 성립하고, $F_i$에 대한 주장이 성립하면 $F_{i+1} = GF_i$에 대한 주장도 성립한다. 귀납법에 의해 $A$에 대한 주장이 성립한다.

$A$가 직교행렬이면 직교행렬의 (2)의 (다)에 의해 가역이고 (아)에 의해 $\lVert Ax \rVert = \lVert x \rVert = 1$이므로 $\varphi_A(x) = Ax$이다. 직교행렬의 (5)에 의해 $\det A$는 $1$이거나 $-1$이므로 그 부호와 같다.

**(2)** $x \in \mathbb{S}^1$이면
$$
\begin{aligned}
&(x_1^2 - x_2^2)^2 + (2x_1x_2)^2 \\
&\quad = (x_1^2 + x_2^2)^2 = 1
\end{aligned}
$$
이므로 $q(x) \in \mathbb{S}^1$이다. 성분이 좌표의 곱과 합이므로 ℝᵐ 값 함수의 연속의 (1), (2)와 [[subspace-and-continuity|부분공간 위상과 연속]]의 (3)의 (i)에 의해 $q$는 연속이다.

$K = \operatorname{Oct}_1$, $\eta = \eta_1$, $z_1$을 [[cross-polytope-complex|십자다면체 모양 복합체]]의 것이라 하고 $\varphi = \eta^{-1} \circ q \circ \eta$라 하자. $K$의 단체는 $\{1\}$, $\{-1\}$, $\{2\}$, $\{-2\}$와 $\{1, 2\}$, $\{-1, 2\}$, $\{-2, -1\}$, $\{-2, 1\}$의 여덟이고, [[code-of-a-finite-set-of-integers|정수의 유한집합의 번호]] $c$로 만든 $c(\sigma)$가 [[barycentric-subdivision|무게중심 세분]] $\operatorname{Sd} K$의 꼭짓점이다. 함수 $g : V(\operatorname{Sd} K) \to V(K)$를 다음 표로 정한다. 셋째 열은 뒤에서 쓸 $y = \eta(x)$에 대한 조건이다.

| $\sigma$ | $g(c(\sigma))$ | $y$의 조건 |
|---|---|---|
| $\{1\}$ | $1$ | $y_1 > \lvert y_2 \rvert$ |
| $\{1, 2\}$ | $2$ | $y_1 > 0$, $y_2 > 0$ |
| $\{2\}$ | $-1$ | $y_2 > \lvert y_1 \rvert$ |
| $\{-1, 2\}$ | $-2$ | $y_1 < 0$, $y_2 > 0$ |
| $\{-1\}$ | $1$ | $-y_1 > \lvert y_2 \rvert$ |
| $\{-2, -1\}$ | $2$ | $y_1 < 0$, $y_2 < 0$ |
| $\{-2\}$ | $-1$ | $-y_2 > \lvert y_1 \rvert$ |
| $\{-2, 1\}$ | $-2$ | $y_1 > 0$, $y_2 < 0$ |

*$g$는 $\varphi$의 $1$번 세분한 단체 근사이다.* [[open-star-of-a-vertex|꼭짓점의 열린 별]]은 그 꼭짓점의 자리의 좌표가 양수인 점 전체이다. [[realization-of-barycentric-subdivision|무게중심 세분의 실현]]의 (3)의 역함수의 식에서, $x \in X_K$가 $\beta_K(\operatorname{st}_{\operatorname{Sd} K}(c(\sigma)))$에 드는 것은 정확히 $x[v]$의 $v \in \sigma$에 걸친 최솟값이 $v \in V(K) - \sigma$에 걸친 최댓값보다 클 때이다($K$에는 $\sigma = V(K)$인 단체가 없다). $y = \eta(x)$이고 $s = |y_1| + |y_2|$이면 십자다면체 모양 복합체의 (3)의 (i)에 의해 $x[\pm i] = s^{-1}\max\{\pm y_i, 0\}$이다. $\sigma = \{1\}$이면 조건은 $\max\{y_1, 0\}$이 $\max\{-y_1, 0\}$, $\max\{y_2, 0\}$, $\max\{-y_2, 0\}$보다 크다는 것이고, 이것은 $y_1 > |y_2|$와 같은 말이다. $\sigma = \{1, 2\}$이면 조건은 $\max\{y_1, 0\}$과 $\max\{y_2, 0\}$이 둘 다 $\max\{-y_1, 0\}$과 $\max\{-y_2, 0\}$보다 크다는 것이다. 뒤의 두 수는 $0$ 이상이므로 이때 $y_1 > 0$, $y_2 > 0$이고, 거꾸로 $y_1 > 0$, $y_2 > 0$이면 뒤의 두 수는 $0$이다. 나머지 여섯도 부호와 자리를 바꾸어 같으므로 표의 셋째 열을 얻는다.

같은 (i)에 의해 $\varphi(x) \in \operatorname{st}_K(i)$인 것은 $q(y)_i > 0$일 때이고 $\varphi(x) \in \operatorname{st}_K(-i)$인 것은 $q(y)_i < 0$일 때이다($i = 1, 2$). $q(y)_1 = y_1^2 - y_2^2$은 $|y_1| > |y_2|$이면 양수, $|y_2| > |y_1|$이면 음수이고, $q(y)_2 = 2y_1y_2$는 $y_1$과 $y_2$의 부호가 같으면 양수, 다르면 음수이다. 표의 각 줄에서 셋째 열의 조건이 성립하면 $\varphi(x)$는 $\operatorname{st}_K(g(c(\sigma)))$에 든다. 따라서 $g$는 [[simplicial-approximation|단체 근사]]이다.

*셈.* [[subdivision-preserves-homology|무게중심 세분은 호몰로지를 바꾸지 않는다]]의 $\lambda^{K,1}$은 $\lambda^K$이다. 서로 다른 정수 $a$, $b$에 대하여 $\{a, b\} \in K$이면 [[subdivision-chain-map|세분 사슬 사상]]의 (3)에 의해
$$
\begin{aligned}
&\lambda^K_1([a, b]) \\
&\quad = e_{\{c(\{a\}),\, c(\{a, b\})\}} \\
&\qquad - e_{\{c(\{b\}),\, c(\{a, b\})\}}
\end{aligned}
$$
이다. $a < b$이면 (3)의 식 그대로이고, $a > b$이면 $[a, b] = -[b, a]$이기 때문이다([[ordered-simplex-symbol|꼭짓점 열과 방향 기호]]의 (2)). $c(\{a\})$와 $c(\{b\})$는 $c(\{a, b\})$보다 작으므로 오른쪽의 두 항은 $[c(\{a\}), c(\{a, b\})]$와 $-[c(\{b\}), c(\{a, b\})]$이고, [[chain-map-of-a-simplicial-map|단체 사상이 유도하는 사슬 사상]]의 정의에 의해, 표에서 $\{a\}$, $\{b\}$의 줄과 $\{a, b\}$의 줄의 $g$의 값이 다르므로
$$
\begin{aligned}
&(g_\#)_1(\lambda^K_1([a, b])) \\
&\quad = [g(c(\{a\})), g(c(\{a, b\}))] \\
&\qquad - [g(c(\{b\})), g(c(\{a, b\}))]
\end{aligned}
$$
이다. 표의 값을 넣으면 $[1, 2]$, $[-1, 2]$, $[1, -2]$, $[-1, -2]$는 차례로
$$
\begin{gathered}
[1, 2] - [-1, 2], \\
[1, -2] - [-1, -2], \\
[1, -2] - [-1, -2], \\
[1, 2] - [-1, 2]
\end{gathered}
$$
로 간다. $z_1 = [1, 2] - [-1, 2] - [1, -2] + [-1, -2]$이므로
$$
\begin{aligned}
&(g_\#)_1(\lambda^K_1(z_1)) \\
&\quad = 2[1, 2] - 2[-1, 2] \\
&\qquad - 2[1, -2] + 2[-1, -2] \\
&\quad = 2z_1
\end{aligned}
$$
이다. 구면 사이 사상의 사상도의 (6)의 (i)에 의해 $q$의 사상도는 $2$이다.

**(3)** 구면 사이 사상의 사상도의 (4)와 $k$에 대한 귀납법에 의해 $q^{(k)}$의 사상도는 $2^k$이다. $r$은 둘째 좌표의 부호만 바꾸는 함수이므로 사상도가 $-1$이고, $r \circ q^{(k)}$의 사상도는 $-2^k$이다.

**(4)** $a(x) = (x_1, |x_2|)$로 $a : \mathbb{S}^1 \to \mathbb{S}^1$을 정한다. $|x_2| = \lVert x_2 e_2 \rVert$이므로([[norm-in-inner-product-space|내적공간의 노름]]의 (3)) ℝᵐ 값 함수의 연속의 (1), (3)에 의해 $a$는 연속이다. 또 $|x_2|^2 = x_2^2$이므로 $f = q \circ a$이다. $a$는 $-e_2$를 값으로 갖지 않아 전사가 아니므로 사상도가 $0$이고, $f$의 사상도는 $2 \cdot 0 = 0$이다.

$y \in \mathbb{S}^1$이라 하자. $-1 \le y_1 \le 1$이므로 $x_2 = \sqrt{(1 - y_1)/2}$와 $u = \sqrt{(1 + y_1)/2}$를 정할 수 있다([[square-root-exists|제곱근의 존재]]의 (1)). $y_2 \ge 0$이면 $x_1 = u$, $y_2 < 0$이면 $x_1 = -u$로 둔다. $x_1^2 + x_2^2 = 1$이므로 $x = (x_1, x_2) \in \mathbb{S}^1$이고, $x_1^2 - x_2^2 = y_1$이다. 또 $(2ux_2)^2 = (1 + y_1)(1 - y_1) = y_2^2$이고 $2ux_2 \ge 0$이므로 $2ux_2 = |y_2|$이다. $x_2 \ge 0$이므로 $2x_1|x_2|$는 $y_2 \ge 0$이면 $|y_2| = y_2$, $y_2 < 0$이면 $-|y_2| = y_2$이다. 따라서 $f(x) = y$이고 $f$는 전사이다.
:::

## 예시와 반례

:::example[행렬식은 다르고 사상도는 같은 두 행렬]
다음 두 행렬을 봅시다.
$$
\begin{aligned}
A &= \begin{pmatrix} 1 & 3 \\ 0 & 1 \end{pmatrix}, \\
B &= \begin{pmatrix} 2 & -1 \\ 1 & 4 \end{pmatrix}
\end{aligned}
$$
$\det A = 1$, $\det B = 9$이고 둘 다 양수이므로 $\varphi_A$와 $\varphi_B$의 사상도는 $1$입니다. $A$는 직교행렬이 아니라서 $\varphi_A$에서 노름으로 나누는 것을 뺄 수 없습니다. $Ae_2 = (3, 1)$의 노름은 $\sqrt{10}$이고 $\varphi_A(e_2) = \tfrac{1}{\sqrt{10}}(3, 1)$입니다. $B$의 두 행을 맞바꾸면 행렬식이 $-9$가 되고, 그 행렬이 주는 사상의 사상도는 $-1$입니다.
:::

:::counterexample[가역이 아닌 행렬들을 지나는 길]
$M_t = (1 - t)I_2 + tD_2(-1)$이라 합시다. $M_0 = I_2$이고 $M_1 = D_2(-1)$이며 성분은 $t$의 일차 이하의 식입니다. 그러나 $M_{1/2}e_2 = 0$이라 $\rho(M_{1/2}e_2)$를 정할 수 없고, $\varphi_{M_0}$의 사상도는 $1$, $\varphi_{M_1}$의 사상도는 $-1$입니다. (1)의 증명에서 호모토피가 지나는 행렬이 모두 가역이라는 것을 확인해야 하는 까닭입니다.
:::

## 확인 질문

:::check[$q$에는 고정점과 대척점으로 가는 점이 각각 몇 개 있습니까?]
사상도 $2$는 $1$도 $-1$도 아니므로 [[sphere-maps-without-fixed-points|고정점이 없는 구면의 자기 사상]]의 (4)에 의해 둘 다 있습니다. 직접 구하면 $2x_1x_2 = x_2$에서 $x_2 = 0$이거나 $x_1 = \tfrac{1}{2}$이고, 첫째 좌표까지 맞는 것은 $(1, 0)$ 하나입니다. $x_1 = \tfrac{1}{2}$이면 $x_1^2 - x_2^2 = \tfrac{1}{4} - \tfrac{3}{4} = -\tfrac{1}{2} \ne x_1$이기 때문입니다. 마찬가지로 $q(x) = -x$이면 $2x_1x_2 = -x_2$에서 $x_2 = 0$이거나 $x_1 = -\tfrac{1}{2}$이고, $x_1 = -\tfrac{1}{2}$이면 $x_1^2 - x_2^2 = -\tfrac{1}{2} \ne -x_1$이므로 남는 것은 $(-1, 0)$ 하나입니다.
:::

:::check[$n$이 짝수이고 $A$가 가역인 $(n + 1) \times (n + 1)$ 행렬이면 $\varphi_A$나 $\varphi_{-A}$에 고정점이 있습니까?]
있습니다. $n + 1$이 홀수이므로 $\det(-A) = -\det A$이고, $A$와 $-A$ 가운데 하나는 행렬식이 양수입니다. 그 행렬이 주는 사상의 사상도는 $1$이고 $(-1)^{n+1} = -1$과 다르므로 고정점이 없는 구면의 자기 사상의 (1)에 의해 고정점을 갖습니다. $\varphi_A(x) = x$이면 $Ax = \lVert Ax \rVert x$이므로 $x$는 $A$의 고유벡터입니다. 곧 홀수 크기의 가역인 실행렬에는 실고윳값이 있습니다.
:::
