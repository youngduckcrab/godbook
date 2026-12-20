---
title: 모양 연산자의 예
title_en: Examples of the Shape Operator
aliases: [모양 연산자의 예, 구면·원기둥·안장·나선면의 모양 연산자, examples of the shape operator]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "반지름 r 인 구면 위에 놓인 두 번 연속미분가능한 정칙 매개 곡면의 모양 연산자는 각 점에서 단위 법벡터가 바깥을 가리키면 −r⁻¹ 곱하기, 안쪽을 가리키면 r⁻¹ 곱하기이고, 어느 쪽인지는 매개화가 정한다(위반구는 바깥, 아래반구의 그래프와 구면 좌표는 안쪽). 원기둥, 안장 (p₁, p₂, p₁p₂), 나선면에서 모양 연산자의 행렬, 행렬식, 대각합, 고윳값과 고유벡터를 구한다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, open-ball, vector-space, subspace, basis, linear-map, matrix, matrix-vector-product, matrix-product, determinant, trace, eigenvalue-and-eigenvector, determinant-and-trace-of-linear-map, matrix-in-bases, partial-derivative, second-partial-derivatives, hessian-matrix, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, square-root-exists, cosine-and-sine, derivatives-of-cosine-and-sine, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, first-fundamental-form, second-fundamental-form, shape-operator, matrix-of-shape-operator]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Example 1, p.44; Example 2, p.46; Example 5, p.49; Example 6, p.49–50; 2.2 Exercises, 연습문제 2, 3, 4, p.53"
    checked: original
    note: "Example 2(p.46)는 원점이 중심이고 반지름이 a 인 구면에서 n = (1/a)x 로 두어 S_P 가 접평면 위의 −1/a 곱하기임을 보인다. (1)이 이것을 구면 위에 놓인 아무 매개 곡면으로 넓히고, 단위 법벡터가 −(1/a)x 인 매개화에서는 1/a 곱하기가 된다는 것을 함께 진술한 것이다. Example 1(p.44)은 구면에서 가우스 사상이 'the (normalized) position vector' 라고 적고, Example 5(p.49)는 원기둥에서 모양 연산자가 가역이 아니라 det S_P = 0 이라고 적는다. Example 6(p.49–50)은 안장 x(u, v) = (u, v, uv) 의 모양 연산자의 행렬을 첫째 행이 (−uv, 1 + u²), 둘째 행이 (1 + v², −uv) 인 행렬에 (1 + u² + v²)^{−3/2} 을 곱한 것으로 구하고 K = −1/(1 + u² + v²)² 을 얻는다. (3)이 같은 곡면이고 같은 행렬이다. 연습문제 2(a)는 행렬 I_P^{−1}II_P 를, 연습문제 3은 (a) 원기둥 (a cos u, a sin u, v), (c) 나선면 (u cos v, u sin v, bv) 등의 제2 기본 형식과 모양 연산자의 행렬, H, K 를 구하라고 하고, 연습문제 4는 그 곡면들의 주곡률과 주방향을 구하라고 한다. (2)의 원기둥은 매개변수의 순서가 연습문제 3(a)와 반대이고, (4)의 나선면은 연습문제 3(c)와 같은 매개화이며 (4)의 고윳값과 고유벡터가 연습문제 4의 나선면 부분에 해당한다."
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, D Shape operator, 10.8 Exercise, p.96, surfaces-curvature.tex:364–376"
    checked: original
    note: "10.8 Exercise 는 주곡률이 모두 1 인 곡면에서 (a) 모양 연산자가 항등사상임을 보이고, (b) 점 p + ν(p) 가 p 에 따르지 않아 곡면이 그 점을 중심으로 하는 단위 구면에 들어 있음을 보이라고 한다. (1)은 그 거꾸로 방향, 곧 반지름 r 인 구면 위의 매개 곡면에서 단위 법벡터가 안쪽(ν = −r⁻¹𝐱)을 가리키면 모양 연산자가 r⁻¹ 곱하기라는 것을 진술한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 제1 기본 형식 $\mathbf{I}_{\mathbf{x}}(p)$는 [[first-fundamental-form|제1 기본 형식]], 사상의 이계 편도함수 $\partial_m \partial_\ell \mathbf{x}(p)$와 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]], 기저 $\mathcal{B}_p = \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$에 관한 행렬 $[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p}$는 [[matrix-of-shape-operator|모양 연산자의 행렬]]의 것이다. 위반구, 구면 좌표, 원기둥, 나선면과 그래프 매개화는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 것이고($r$, $W$, $h$, $S$, $b$는 그 항목의 것이다), 선형사상의 행렬식과 대각합은 [[determinant-and-trace-of-linear-map|선형사상의 행렬식과 대각합]], 고윳값과 고유벡터는 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 것이다.

1. (구면) $r > 0$이고 $U$가 $\mathbb{R}^2$의 열린집합이며, $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 모든 $q \in U$에서 $\lVert \mathbf{x}(q) \rVert = r$이라 하자. $q \in U$라 하자.
   - (i) $\mathbf{x}(q)$는 $T_q\mathbf{x}$의 모든 원소에 수직이고, $\nu_{\mathbf{x}}(q) = \sigma r^{-1}\mathbf{x}(q)$인 $\sigma \in \{1, -1\}$이 하나 있다.
   - (ii) 그 $\sigma$에 대하여 $\mathbf{II}_{\mathbf{x}}(q) = -\sigma r^{-1}\,\mathbf{I}_{\mathbf{x}}(q)$이고, 모든 $v \in T_q\mathbf{x}$에서
     $$
     \operatorname{Shape}_{\mathbf{x}}(q)(v) = -\sigma r^{-1} v
     $$
     이다. 따라서 $\det \operatorname{Shape}_{\mathbf{x}}(q) = r^{-2}$, $\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(q) = -2\sigma r^{-1}$이고, $T_q\mathbf{x}$의 $0_{\mathbb{R}^3}$이 아닌 모든 원소가 $-\sigma r^{-1}$에 속하는 고유벡터이다.
   - (iii) 위반구에서는 모든 점에서 $\sigma = 1$이다. 구면 좌표를 띠 $S$로 제한한 것에서는 모든 점에서 $\sigma = -1$이다. $W = B(0_{\mathbb{R}^2}, r)$에서 $\mathbf{x}^-(p) = (p_1,\ p_2,\ -h(p))$로 정한 아래반구 $\mathbf{x}^- : W \to \mathbb{R}^3$($-h$의 그래프 매개화)은 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고 $\lVert \mathbf{x}^-(p) \rVert = r$이며, $\nu_{\mathbf{x}^-}(p) = -r^{-1}\mathbf{x}^-(p)$, 곧 모든 점에서 $\sigma = -1$이고 $\operatorname{Shape}_{\mathbf{x}^-}(p)(v) = r^{-1}v$이다.
2. (원기둥) 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$에서 모든 $p \in \mathbb{R}^2$에 대하여 $E = 1$, $F = 0$, $G = r^2$, $L = M = 0$, $N = r$이고
   $$
   [\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p} = \begin{pmatrix} 0 & 0 \\ 0 & r^{-1} \end{pmatrix}
   $$
   이다. $\det \operatorname{Shape}_{\mathbf{x}}(p) = 0$, $\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p) = r^{-1}$이고, $\partial_1 \mathbf{x}(p)$는 $0$에, $\partial_2 \mathbf{x}(p)$는 $r^{-1}$에 속하는 고유벡터이다.
3. (안장) $\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$($h(p) = p_1 p_2$의 그래프 매개화)에서 $w = \sqrt{1 + p_1^2 + p_2^2}$로 두면
   $$
   \begin{aligned}
   &[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p} \\
   &\quad = w^{-3}\begin{pmatrix} -p_1 p_2 & 1 + p_1^2 \\ 1 + p_2^2 & -p_1 p_2 \end{pmatrix}
   \end{aligned}
   $$
   이고, $\det \operatorname{Shape}_{\mathbf{x}}(p) = -w^{-4}$, $\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p) = -2p_1 p_2 w^{-3}$이다. 원점에서 행렬은 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고, 고윳값은 $1$과 $-1$이며 $(1, 1, 0)$이 $1$에, $(1, -1, 0)$이 $-1$에 속하는 고유벡터이다.
4. (나선면) 나선면 $\mathbf{x}(p) = (p_1\cos p_2,\ p_1\sin p_2,\ bp_2)$에서 $w = \sqrt{b^2 + p_1^2}$로 두면 $E = 1$, $F = 0$, $G = w^2$, $L = N = 0$, $M = -b/w$이고
   $$
   \begin{aligned}
   &[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{B}_p} \\
   &\quad = \begin{pmatrix} 0 & -b/w \\ -b/w^3 & 0 \end{pmatrix}
   \end{aligned}
   $$
   이다. $\det \operatorname{Shape}_{\mathbf{x}}(p) = -b^2/w^4$, $\operatorname{tr} \operatorname{Shape}_{\mathbf{x}}(p) = 0$이고, 고윳값은 $b/w^2$와 $-b/w^2$이다. $\partial_1 \mathbf{x}(p) - w^{-1}\partial_2 \mathbf{x}(p)$가 $b/w^2$에, $\partial_1 \mathbf{x}(p) + w^{-1}\partial_2 \mathbf{x}(p)$가 $-b/w^2$에 속하는 고유벡터이다.

(2)–(4)에서 $E$, $F$, $G$, $L$, $M$, $N$은 $p$에서의 $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값이다.
:::

:::english
1. (Sphere) If $\mathbf{x} : U \to \mathbb{R}^3$ is a $2$ times continuously differentiable regular parametrized surface with $\lVert \mathbf{x}(q) \rVert = r$ for all $q$, then at each $q$ we have $\nu_{\mathbf{x}}(q) = \sigma r^{-1}\mathbf{x}(q)$ with $\sigma = \pm 1$, $\mathbf{II}_{\mathbf{x}}(q) = -\sigma r^{-1}\mathbf{I}_{\mathbf{x}}(q)$ and $\operatorname{Shape}_{\mathbf{x}}(q) = -\sigma r^{-1}\operatorname{id}$, so $\det = r^{-2}$ and $\operatorname{tr} = -2\sigma/r$. For the upper hemisphere $\sigma = 1$; for spherical coordinates on the strip $S$ and for the lower hemisphere $(p_1, p_2, -h(p))$, $\sigma = -1$.
2. (Cylinder) For $(r\cos p_2, r\sin p_2, p_1)$ the matrix is $\operatorname{diag}(0, r^{-1})$; $\det = 0$, $\operatorname{tr} = r^{-1}$.
3. (Saddle) For $(p_1, p_2, p_1p_2)$ with $w = \sqrt{1 + p_1^2 + p_2^2}$ the matrix is $w^{-3}\begin{pmatrix} -p_1p_2 & 1 + p_1^2 \\ 1 + p_2^2 & -p_1p_2 \end{pmatrix}$; $\det = -w^{-4}$, $\operatorname{tr} = -2p_1p_2w^{-3}$; at the origin the eigenvalues are $\pm 1$ with eigenvectors $(1, \pm 1, 0)$.
4. (Helicoid) For $(p_1\cos p_2, p_1\sin p_2, bp_2)$ with $w = \sqrt{b^2 + p_1^2}$ the matrix is $\begin{pmatrix} 0 & -b/w \\ -b/w^3 & 0 \end{pmatrix}$; $\det = -b^2/w^4$, $\operatorname{tr} = 0$, eigenvalues $\pm b/w^2$ with eigenvectors $\partial_1\mathbf{x}(p) \mp w^{-1}\partial_2\mathbf{x}(p)$.
:::

## 직관

구면에서는 어느 방향으로 걸어가도 바늘이 같은 빠르기로 기웁니다. 바늘이 바깥을 가리키면 바늘은 걷는 방향으로 기울고, 모양 연산자는 바늘이 기우는 속도에 $-1$을 곱한 것이므로 $-r^{-1}$ 곱하기가 됩니다. 바늘이 안쪽을 가리키면 부호가 반대입니다. 어느 쪽을 가리키는지는 매개화가 정하고, 같은 구면이라도 위반구의 그래프와 아래반구의 그래프는 서로 다른 쪽을 고릅니다.

원기둥에서는 직선(모선)을 따라 걸으면 바늘이 기울지 않고, 둘레를 따라 걸을 때만 기웁니다. 그래서 한 고윳값이 $0$이고 행렬식이 $0$입니다. 안장과 나선면에서는 두 고윳값의 부호가 반대여서 행렬식이 음수입니다. 곡면이 한 방향으로는 위로, 다른 방향으로는 아래로 휘기 때문입니다. 나선면은 그 두 고윳값의 합이 늘 $0$입니다.

## 증명

:::idea
(1)은 $\langle \mathbf{x}, \mathbf{x} \rangle = r^2$을 두 번 편미분해 $\langle \partial_i \partial_j \mathbf{x}, \mathbf{x} \rangle = -\langle \partial_i \mathbf{x}, \partial_j \mathbf{x} \rangle$을 얻고, $\nu_{\mathbf{x}} = \sigma r^{-1}\mathbf{x}$와 내적해 $\mathbf{II} = -\sigma r^{-1}\mathbf{I}$를 얻는다. 그러면 모양 연산자의 행렬 $\mathbf{I}^{-1}\mathbf{II}$는 $-\sigma r^{-1}I_2$이다. (2)–(4)는 $E, F, G, L, M, N$을 계산해 [[matrix-of-shape-operator|모양 연산자의 행렬]]에 넣는다.
:::

:::proof
**(1)** (i) $q' \in U$에서의 값이 $\lVert \mathbf{x}(q') \rVert^2 = \mathbf{x}_1(q')^2 + \mathbf{x}_2(q')^2 + \mathbf{x}_3(q')^2$인 함수는 상수 $r^2$이다. 성분 함수 $\mathbf{x}_k$는 $2$번 연속미분가능하므로 $U$의 모든 점에서 편도함수 $\partial_j \mathbf{x}_k$가 있고([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (i)), [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱과 합의 규칙과 (6)의 (i)에 의해 모든 $q' \in U$에서
$$
\begin{aligned}
0 &= \textstyle\sum_k 2\,\mathbf{x}_k(q')\,\partial_j \mathbf{x}_k(q') \\
&= 2\langle \mathbf{x}(q'), \partial_j \mathbf{x}(q') \rangle
\end{aligned}
$$
이다. [[tangent-plane-of-parametrized-surface|접평면]]의 (1)에 의해 $T_q\mathbf{x}$의 원소는 $\partial_1 \mathbf{x}(q)$, $\partial_2 \mathbf{x}(q)$의 일차결합이므로 $\mathbf{x}(q)$는 그 모든 원소에 수직이다. $\lVert r^{-1}\mathbf{x}(q) \rVert = 1$이므로 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (1)의 마지막 문장에 의해 $r^{-1}\mathbf{x}(q) = \nu_{\mathbf{x}}(q)$이거나 $r^{-1}\mathbf{x}(q) = -\nu_{\mathbf{x}}(q)$이다. 둘이 함께 성립하면 $\nu_{\mathbf{x}}(q) = 0_{\mathbb{R}^3}$이 되어 $\lVert \nu_{\mathbf{x}}(q) \rVert = 1$과 어긋나므로 $\sigma$는 하나이다. 어느 경우든 $\nu_{\mathbf{x}}(q) = \sigma r^{-1}\mathbf{x}(q)$이다($\sigma^2 = 1$).

(ii) 위 식에서 $q'$에서의 값이 $\langle \mathbf{x}(q'), \partial_j \mathbf{x}(q') \rangle = \sum_k \mathbf{x}_k(q')\,\partial_j \mathbf{x}_k(q')$인 함수는 $U$ 위에서 상수 $0$이다. [[second-fundamental-form|제2 기본 형식]]의 (1)의 (i)에 의해 $\partial_i \partial_j \mathbf{x}_k(q)$가 있고 그것은 $\partial_i \partial_j \mathbf{x}(q)$의 $k$번째 성분이므로, 편도함수의 (5)와 (6)의 (i)로 이 함수를 $i$번째 변수로 편미분하면
$$
\begin{aligned}
0 &= \langle \partial_i \mathbf{x}(q), \partial_j \mathbf{x}(q) \rangle \\
&\quad + \langle \mathbf{x}(q), \partial_i \partial_j \mathbf{x}(q) \rangle
\end{aligned}
$$
이다. 제2 기본 형식의 (2)에 의해 $\mathbf{II}_{\mathbf{x}}(q)$의 $(i, j)$ 성분은
$$
\begin{aligned}
&\langle \partial_i \partial_j \mathbf{x}(q), \sigma r^{-1}\mathbf{x}(q) \rangle \\
&\quad = -\sigma r^{-1}\langle \partial_i \mathbf{x}(q), \partial_j \mathbf{x}(q) \rangle
\end{aligned}
$$
이고, 오른쪽의 내적은 [[first-fundamental-form|제1 기본 형식]]의 정의에 의해 $\mathbf{I}_{\mathbf{x}}(q)$의 $(i, j)$ 성분이다. 따라서 $\mathbf{II}_{\mathbf{x}}(q) = -\sigma r^{-1}\mathbf{I}_{\mathbf{x}}(q)$이다. 2 × 2 행렬 $B = -\sigma r^{-1}I_2$는 $\mathbf{I}_{\mathbf{x}}(q)B = \mathbf{II}_{\mathbf{x}}(q)$를 만족하므로([[matrix-product|행렬의 곱]]의 (2)), 모양 연산자의 행렬의 (1)의 마지막 문장과 (1)에 의해 $[\operatorname{Shape}_{\mathbf{x}}(q)]_{\mathcal{B}_q} = B$이고 모든 $h \in \mathbb{R}^2$에서 $\operatorname{Shape}_{\mathbf{x}}(q)(D\mathbf{x}(q)h) = D\mathbf{x}(q)(-\sigma r^{-1}h) = -\sigma r^{-1}D\mathbf{x}(q)h$이다. 접평면의 (1)에 의해 $T_q\mathbf{x}$의 모든 원소가 $D\mathbf{x}(q)h$ 꼴이므로 $\operatorname{Shape}_{\mathbf{x}}(q)(v) = -\sigma r^{-1}v$이다. 모양 연산자의 행렬의 (4)에 의해 $\det = \det B = r^{-2}$, $\operatorname{tr} = \operatorname{tr} B = -2\sigma r^{-1}$이고, 마지막 문장은 [[eigenvalue-and-eigenvector|고윳값과 고유벡터]]의 정의이다.

(iii) 위반구와 구면 좌표는 매개 곡면의 예의 (3), (4)에 의해 $\lVert \mathbf{x}(p) \rVert = r$이고, 단위 법벡터의 (5)의 (iii)과 (iv)에 의해 $\nu_{\mathbf{x}}(p) = r^{-1}\mathbf{x}(p)$와 $\nu_{\mathbf{x}|_S}(p) = -r^{-1}\mathbf{x}(p)$이므로 $\sigma$는 차례로 $1$, $-1$이다. 아래반구는 $-h$가 모든 $k$에서 $k$번 연속미분가능하므로([[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)) 매개 곡면의 예의 (1)에 의해 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이다. $\lVert \mathbf{x}^-(p) \rVert^2 = p_1^2 + p_2^2 + h(p)^2 = r^2$이다. 매개 곡면의 예의 (3)에 의해 $\partial_j(-h)(p) = p_j/h(p)$이므로, 단위 법벡터의 (5)의 (i)에서 $m(p) = \sqrt{1 + (p_1^2 + p_2^2)/h(p)^2} = r/h(p)$이고
$$
\begin{aligned}
\nu_{\mathbf{x}^-}(p) &= \frac{h(p)}{r}\Bigl(-\frac{p_1}{h(p)},\ -\frac{p_2}{h(p)},\ 1\Bigr) \\
&= -r^{-1}\bigl(p_1,\ p_2,\ -h(p)\bigr)
\end{aligned}
$$
이다. 곧 $\sigma = -1$이고 (ii)에 의해 $\operatorname{Shape}_{\mathbf{x}^-}(p)(v) = r^{-1}v$이다.

**(2)** 매개 곡면의 예의 (5)에 의해 $\partial_1 \mathbf{x}(p) = (0, 0, 1)$, $\partial_2 \mathbf{x}(p) = (-r\sin p_2,\ r\cos p_2,\ 0)$이므로 $E = 1$, $F = 0$, $G = r^2$이다. 성분마다 한 번 더 편미분하면($\cos$, $\sin$의 도함수는 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]) $\partial_1 \partial_1 \mathbf{x}(p) = \partial_2 \partial_1 \mathbf{x}(p) = 0_{\mathbb{R}^3}$, $\partial_2 \partial_2 \mathbf{x}(p) = (-r\cos p_2,\ -r\sin p_2,\ 0)$이다. 단위 법벡터의 (5)의 (v)에 의해 $\nu_{\mathbf{x}}(p) = (-\cos p_2,\ -\sin p_2,\ 0)$이므로 제2 기본 형식의 (2)에 의해 $L = M = 0$, $N = r(\cos^2 p_2 + \sin^2 p_2) = r$이다. $F = M = 0$이므로 모양 연산자의 행렬의 (6)의 (iii)에 의해 행렬은 대각성분이 $L/E = 0$, $N/G = r^{-1}$인 대각행렬이고, $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$는 차례로 $0$, $r^{-1}$에 속하는 고유벡터이다. 같은 항목의 (4)로 $\det = (0 \cdot r - 0)/r^2 = 0$, $\operatorname{tr} = (1 \cdot r - 0 + r^2 \cdot 0)/r^2 = r^{-1}$이다.

**(3)** 매개 곡면의 예의 (1)에 의해 $\partial_1 \mathbf{x}(p) = (1, 0, p_2)$, $\partial_2 \mathbf{x}(p) = (0, 1, p_1)$이므로 $E = 1 + p_2^2$, $F = p_1 p_2$, $G = 1 + p_1^2$이고 $\Delta = EG - F^2 = 1 + p_1^2 + p_2^2 = w^2$이다. $\partial_1 \partial_1 h = \partial_2 \partial_2 h = 0$, $\partial_2 \partial_1 h = \partial_1 \partial_2 h = 1$이므로 제2 기본 형식의 (7)의 (i)에 의해 $\mathbf{II}_{\mathbf{x}}(p) = w^{-1}\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$, 곧 $L = N = 0$, $M = w^{-1}$이다. 모양 연산자의 행렬의 (2)에 의해 성분은
$$
\begin{aligned}
&w^{-2}\bigl(GL - FM,\ GM - FN, \\
&\qquad EM - FL,\ EN - FM\bigr) \\
&= w^{-3}\bigl(-p_1 p_2,\ 1 + p_1^2, \\
&\qquad 1 + p_2^2,\ -p_1 p_2\bigr)
\end{aligned}
$$
이다(차례로 $(1,1)$, $(1,2)$, $(2,1)$, $(2,2)$ 성분). 같은 항목의 (4)로 $\det = (0 - w^{-2})/w^2 = -w^{-4}$, $\operatorname{tr} = (0 - 2p_1 p_2 w^{-1} + 0)/w^2 = -2p_1 p_2 w^{-3}$이다. 원점에서는 $w = 1$이므로 행렬이 $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$이고, $(1, 1)$과 $(1, -1)$에 곱하면 각각 $(1, 1)$과 $(-1, 1) = -(1, -1)$이다. 같은 항목의 (5)의 (i)과 $\partial_1 \mathbf{x}(0_{\mathbb{R}^2}) = e_1$, $\partial_2 \mathbf{x}(0_{\mathbb{R}^2}) = e_2$에 의해 $(1, 1, 0)$, $(1, -1, 0)$이 차례로 $1$, $-1$에 속하는 고유벡터이다. 같은 항목의 (5)의 (ii)의 이차방정식 $\lambda^2 - 0\cdot\lambda - 1 = 0$의 근이 $\pm 1$뿐이므로 다른 고윳값은 없다.

**(4)** $\partial_1 \mathbf{x}(p) = (\cos p_2,\ \sin p_2,\ 0)$, $\partial_2 \mathbf{x}(p) = (-p_1\sin p_2,\ p_1\cos p_2,\ b)$이므로 $E = 1$, $F = 0$, $G = p_1^2 + b^2 = w^2$이다. 매개 곡면의 예의 (7)에 의해 $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) = (b\sin p_2,\ -b\cos p_2,\ p_1)$이고 그 노름은 $w$이므로 단위 법벡터의 정의에 의해 $\nu_{\mathbf{x}}(p) = w^{-1}(b\sin p_2,\ -b\cos p_2,\ p_1)$이다. 한 번 더 편미분하면 $\partial_1 \partial_1 \mathbf{x}(p) = 0_{\mathbb{R}^3}$, $\partial_2 \partial_1 \mathbf{x}(p) = (-\sin p_2,\ \cos p_2,\ 0)$, $\partial_2 \partial_2 \mathbf{x}(p) = (-p_1\cos p_2,\ -p_1\sin p_2,\ 0)$이므로
$$
\begin{aligned}
L &= 0, \\
M &= w^{-1}(-b\sin^2 p_2 - b\cos^2 p_2) \\
&= -b/w, \\
N &= w^{-1}(-bp_1\sin p_2\cos p_2 \\
&\qquad + bp_1\cos p_2\sin p_2) \\
&= 0
\end{aligned}
$$
이다. $F = 0$이므로 모양 연산자의 행렬의 (6)의 (i)에 의해 행렬은 $\begin{pmatrix} 0 & M/E \\ M/G & 0 \end{pmatrix}$, 곧 위의 행렬이다. 같은 항목의 (4)로 $\det = (0 - b^2/w^2)/w^2 = -b^2/w^4$, $\operatorname{tr} = 0$이고, (5)의 (ii)에 의해 고윳값은 $\lambda^2 - b^2/w^4 = 0$의 근 $\pm b/w^2$이다. $h = (1, -w^{-1})$이면
$$
\begin{aligned}
&\begin{pmatrix} 0 & -b/w \\ -b/w^3 & 0 \end{pmatrix}h \\
&\quad = \bigl(b/w^2,\ -b/w^3\bigr) = \frac{b}{w^2}h
\end{aligned}
$$
이고, $h = (1, w^{-1})$이면 같은 계산으로 $-\frac{b}{w^2}h$이다. 같은 항목의 (5)의 (i)과 [[tangent-plane-of-parametrized-surface|접평면]]의 (1)의 $D\mathbf{x}(p)h = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$에 의해 마지막 문장이 따른다.
:::

## 예시와 반례

:::example[같은 구면의 세 매개화를 한 점에서 비교하기]
$r = 1$이고 점 $y_0 = (0, 2^{-1/2}, 2^{-1/2})$를 보자. 위반구에서는 $p = (0, 2^{-1/2})$일 때 $\mathbf{x}(p) = y_0$이고 (1)의 (iii)에 의해 $\nu = y_0$, 모양 연산자는 $-1$ 곱하기이다. 구면 좌표에서는 $p = (\pi/4, \pi/2)$일 때 $\mathbf{x}(p) = (\cos\tfrac{\pi}{4}\cos\tfrac{\pi}{2},\ \cos\tfrac{\pi}{4}\sin\tfrac{\pi}{2},\ \sin\tfrac{\pi}{4}) = y_0$이고 $\nu = -y_0$, 모양 연산자는 $1$ 곱하기이다. 두 매개화의 접평면은 둘 다 $y_0$에 수직인 평면이므로 같은 평면 위의 두 선형사상이 부호만 다르다. 두 경우 모두 행렬식은 $1$이고 대각합은 $-2$와 $2$이다.
:::

:::example[반지름이 1/2 인 원기둥의 행렬]
(2)에서 $r = 1/2$이면 행렬은 대각성분이 $0$, $2$인 대각행렬이다. 반지름이 작을수록 둘레 방향의 고윳값 $r^{-1}$이 커진다. 모선 방향 $\partial_1 \mathbf{x}(p) = (0, 0, 1)$으로는 바늘 $(-\cos p_2, -\sin p_2, 0)$이 $p_1$에 따르지 않으므로 고윳값이 $0$이다.
:::

:::counterexample[안장의 점 (1, 0) 에서는 기저 ∂₁𝐱(p), ∂₂𝐱(p) 에 관한 모양 연산자의 행렬이 대칭이 아니다]
(3)에서 $p = (1, 1)$이면 $w = \sqrt{3}$이고 행렬은 $3^{-3/2}\begin{pmatrix} -1 & 2 \\ 2 & -1 \end{pmatrix}$로 대칭이다. 반면 $p = (1, 0)$이면 $w = \sqrt{2}$이고 행렬은 $2^{-3/2}\begin{pmatrix} 0 & 2 \\ 1 & 0 \end{pmatrix}$이어서 대칭이 아니다. 모양 연산자는 자기수반이지만, 기저 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$가 정규직교가 아니면 그 행렬은 대칭이 아닐 수 있다. 이 점에서 $\partial_1 \mathbf{x}(p) = (1, 0, 0)$, $\partial_2 \mathbf{x}(p) = (0, 1, 1)$은 길이가 $1$과 $\sqrt{2}$로 다르다.
:::

## 확인 질문

:::check[(1)의 σ 가 한 매개 곡면 안에서 점마다 달라질 수 있는가?]
$U$가 연결이 아니면 그렇다. 예를 들어 $U$를 두 원판 $B((0, 0), 1/2)$와 $B((3, 0), 1/2)$의 합집합으로 두고, 첫째 원판에서는 $r = 1$인 위반구, 둘째 원판에서는 $(p_1 - 3,\ p_2,\ -h(p_1 - 3, p_2))$로 아래반구를 그리면, 첫째에서 $\sigma = 1$, 둘째에서 $\sigma = -1$이다. (1)은 점마다의 진술이라 이런 경우도 담는다.
:::

:::check[(4)의 나선면에서 고윳값의 크기 |b|/w² 는 축에서 멀어질수록 어떻게 되는가?]
$w^2 = b^2 + p_1^2$이므로 $|p_1|$이 커질수록 $|b|/w^2$는 작아지고, 축 위($p_1 = 0$)에서 가장 큰 값 $1/|b|$를 갖는다. 축에서 멀리 갈수록 나선면은 거의 평평한 띠처럼 보인다.
:::
