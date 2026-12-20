---
title: 접평면–법선 좌표와 높이 함수
title_en: Tangent-Normal Coordinates and the Height Function
aliases: [접평면–법선 좌표, 접평면-법선 좌표, 높이 함수, 접평면에 대한 높이, tangent-normal coordinates, height function over the tangent plane]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 𝐱 의 점 p 에서 높이 함수 g(q) = ⟨𝐱(q) − 𝐱(p), ν_𝐱(p)⟩ 의 헤세 행렬은 𝐈𝐈_𝐱(p) 이다. 또 접평면의 정규직교 기저 u₁, u₂ 와 ν_𝐱(p) 를 행으로 하는 행렬식 1 인 직교행렬 Q 로 곡면을 옮기면, p 근처에서 곡면은 접평면 위의 함수 h 의 그래프가 되고 h(0) = 0, ∂₁h(0) = ∂₂h(0) = 0 이며, 모양 연산자의 기저 u₁, u₂ 에 관한 행렬은 Hess h(0) 이다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, open-ball, standard-basis, vector-space, subspace, basis, linear-map, matrix, matrix-vector-product, matrix-product, transpose, determinant, orthogonal-matrix, matrix-in-bases, partial-derivative, second-partial-derivatives, hessian-matrix, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, diffeomorphism-of-open-sets, rigid-motion-of-rn, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, change-of-parameters-of-a-surface, local-graph-form-of-a-surface, first-fundamental-form, second-fundamental-form, shape-operator, shape-operator-is-self-adjoint, matrix-of-shape-operator, second-fundamental-form-under-change-of-parameters]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "10 Curvatures, A Tangent-normal coordinates, p.91, surfaces-curvature.tex:8–73; D Shape operator, 10.6 Corollary, p.95, surfaces-curvature.tex:290–328; 9 First-order structure, A Tangent plane, 9.4 Exercise, p.83, first-order.tex:53–57"
    checked: original
    note: "출처는 곡면 위의 점 p 에서 원점이 p 이고 (x, y)-평면이 접평면이며 z 축이 ν(p) 쪽인 좌표를 잡고, 9.4 Exercise 로 곡면을 p 근처에서 그래프 z = f(x, y) 로 나타낸 뒤 f(0, 0) = 0, f_x(0, 0) = f_y(0, 0) = 0 을 적는다. ℓ, m, n 을 f 의 (0, 0) 에서의 이계 편도함수로 두고 그 행렬 M_p 를 헤세 행렬이라 부르며, 이계까지의 테일러 전개와 osculating paraboloid 를 적는다. 10.6 Corollary 는 이 좌표에서 Shape(i) = ℓi + mj, Shape(j) = mi + nj 라고 진술하고, 매개화 s(u, v) = (u, v, f(u, v)) 의 원점에서의 편도함수로 증명한다. (2)가 이 계산의 그래프판이고 (3)의 (iv)가 이 따름정리를 정규직교 기저 u₁, u₂ 와 행렬식 1 인 직교행렬 Q 로 진술한 것이다. 출처는 'Consider a coordinate system (x, y, z) with origin at p …' 로 그 좌표를 들이고 그 좌표를 tangent-normal coordinates 라 부르며, 이 항목의 이름은 이것을 옮긴 것이다. (3)의 (i)–(iii)은 그 좌표를 고유 강체 운동으로 만들고, 9.4 Exercise 의 그래프 꼴과 f_x = f_y = 0 을 이 사이트의 국소 그래프 꼴과 접평면의 식으로 보인 것이다. (1)의 높이 함수 g 는 이 좌표의 z 성분을 원래 매개변수로 쓴 것이고((3)의 (iii)의 h(φ(q)) = g(q)), 출처는 이 함수를 따로 정의하지 않는다."
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Exercises, 연습문제 21, p.56"
    checked: original
    note: "연습문제 21은 좌표를 알맞게 골라 P 가 원점이고 접평면이 xy-평면이며 x, y 축이 주방향이 되게 하면 곡면이 국소적으로 z = f(x, y) = ½(k₁x² + k₂y²) + ε(x, y) 꼴의 그래프임을 테일러 정리로 보이라고 한다. 이 항목의 (3)이 그 좌표를 만드는 과정이고, 축을 주방향으로 잡는 것은 4단원의 주곡률에서 한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 사상의 이계 편도함수 $\partial_m \partial_\ell \mathbf{x}(p)$와 제2 기본 형식 $\mathbf{II}_{\mathbf{x}}(p)$는 [[second-fundamental-form|제2 기본 형식]], 모양 연산자 $\operatorname{Shape}_{\mathbf{x}}(p)$는 [[shape-operator|모양 연산자]]의 것이다. 그래프 매개화는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)의 것이고, $k$번 연속미분가능한 미분동형은 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 것이다. 실숫값 함수의 이계 편도함수 $\partial_m \partial_\ell g$는 [[second-partial-derivatives|이계 편도함수]], 헤세 행렬 $\operatorname{Hess} g(p)$는 [[hessian-matrix|헤세 행렬]], 제1 기본 형식 $\mathbf{I}_{\mathbf{y}}(w)$는 [[first-fundamental-form|제1 기본 형식]], 직교행렬은 [[orthogonal-matrix|직교행렬]], 강체 운동과 고유 강체 운동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]], 기저에 관한 선형사상의 행렬 $[T]_{\mathcal{B}}$는 [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 것이다. $e_1$, $e_2$, $e_3$은 $\mathbb{R}^3$의 [[standard-basis|표준기저]]이고, $\mathbf{x}$의 $i$번째 성분 함수를 $\mathbf{x}_i$로 쓴다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이며, $p \in U$이고 $\nu = \nu_{\mathbf{x}}(p)$이다.

1. (높이 함수) $q \in U$에서의 값이
   $$
   g(q) = \langle \mathbf{x}(q) - \mathbf{x}(p), \nu \rangle
   $$
   인 함수 $g : U \to \mathbb{R}$를 $\mathbf{x}$의 $p$에서의 **높이 함수**(height function)라 한다. $g$는 $2$번 연속미분가능하고, $\mathbf{x}$가 $k$번 연속미분가능하면 $g$도 그렇다. $g(p) = 0$이고, 모든 $q \in U$와 $j, \ell, m \in \{1, 2\}$에서
   $$
   \begin{aligned}
   \partial_j g(q) &= \langle \partial_j \mathbf{x}(q), \nu \rangle, \\
   \partial_m \partial_\ell g(q) &= \langle \partial_m \partial_\ell \mathbf{x}(q), \nu \rangle
   \end{aligned}
   $$
   이다. 특히 $\partial_1 g(p) = \partial_2 g(p) = 0$이고 $\operatorname{Hess} g(p) = \mathbf{II}_{\mathbf{x}}(p)$이다.
2. (기울기가 $0$인 점의 그래프) $W$가 $\mathbb{R}^2$의 열린집합이고 $h : W \to \mathbb{R}$가 $2$번 연속미분가능하며 $\mathbf{y}$가 $h$의 그래프 매개화라 하자. $w \in W$에서 $\partial_1 h(w) = \partial_2 h(w) = 0$이고 $H = \operatorname{Hess} h(w)$의 $(i, j)$ 성분을 $H_{i,j}$로 쓰면, $\partial_j \mathbf{y}(w) = e_j$($j = 1, 2$), $T_w\mathbf{y} = \{v \in \mathbb{R}^3 : v_3 = 0\}$, $\nu_{\mathbf{y}}(w) = e_3$이고, $\mathbf{I}_{\mathbf{y}}(w) = I_2$, $\mathbf{II}_{\mathbf{y}}(w) = H$이며, $j = 1, 2$에서
   $$
   \begin{aligned}
   &\operatorname{Shape}_{\mathbf{y}}(w)(e_j) \\
   &\quad = H_{1,j}e_1 + H_{2,j}e_2
   \end{aligned}
   $$
   이다. 곧 기저 $e_1, e_2$에 관한 $\operatorname{Shape}_{\mathbf{y}}(w)$의 행렬은 $H$이다.
3. (접평면–법선 좌표) 
   - (i) $T_p\mathbf{x}$의 정규직교 기저 $u_1, u_2$로서, 첫째 행이 $u_1$, 둘째 행이 $u_2$, 셋째 행이 $\nu$인 $3 \times 3$ 행렬 $Q$가 직교행렬이고 $\det Q = 1$인 것이 있다. 더 자세히, $u_1', u_2$가 $T_p\mathbf{x}$의 아무 정규직교 기저이면 $u_1 = u_1'$이나 $u_1 = -u_1'$로 두어 그런 $u_1, u_2$를 얻는다. 이때 $Qu_1 = e_1$, $Qu_2 = e_2$, $Q\nu = e_3$이다.
   - (ii) (i)의 $Q$에 대하여 $f(y) = Q(y - \mathbf{x}(p))$로 정한 $f : \mathbb{R}^3 \to \mathbb{R}^3$은 고유 강체 운동이다. $\mathbf{z} = f \circ \mathbf{x}$로 두면 $\mathbf{z}$는 $2$번 연속미분가능한 정칙 매개 곡면이고 $\mathbf{z}(p) = 0_{\mathbb{R}^3}$, $T_p\mathbf{z} = \{v \in \mathbb{R}^3 : v_3 = 0\}$, $\nu_{\mathbf{z}}(p) = e_3$이며, 모든 $q \in U$에서 $\mathbf{z}$의 셋째 성분은 $\mathbf{z}_3(q) = g(q)$이다.
   - (iii) (ii)의 $\mathbf{z}$에 대하여, $p$를 중심으로 하는 열린 공 $V \subseteq U$, $0_{\mathbb{R}^2}$을 원소로 갖는 $\mathbb{R}^2$의 열린집합 $W$, $2$번 연속미분가능한 함수 $h : W \to \mathbb{R}$와 $V$에서 $W$로의 $2$번 연속미분가능한 미분동형 $\varphi$가 있어 다음이 성립한다. 모든 $q \in V$에서 $\varphi(q) = (\mathbf{z}_1(q),\ \mathbf{z}_2(q))$이고 $\mathbf{z}(q) = (\varphi_1(q),\ \varphi_2(q),\ h(\varphi(q)))$이며 $h(\varphi(q)) = g(q)$이다. 또 $\varphi(p) = 0_{\mathbb{R}^2}$, $h(0_{\mathbb{R}^2}) = 0$, $\partial_1 h(0_{\mathbb{R}^2}) = \partial_2 h(0_{\mathbb{R}^2}) = 0$, $\det\,[D\varphi(p)] > 0$이다. $\mathbf{x}$가 $k$번($k \ge 2$) 연속미분가능하면 $h$와 $\varphi$를 $k$번 연속미분가능하게 잡을 수 있다.
   - (iv) (i)의 $u_1, u_2$와 (iii)의 $h$에 대하여 $H = \operatorname{Hess} h(0_{\mathbb{R}^2})$의 $(i, j)$ 성분을 $H_{i,j}$로 쓰면, $j = 1, 2$에서
     $$
     \begin{aligned}
     &\operatorname{Shape}_{\mathbf{x}}(p)(u_j) \\
     &\quad = H_{1,j}u_1 + H_{2,j}u_2
     \end{aligned}
     $$
     이다. 곧 $\mathcal{C} = u_1, u_2$로 두면 $[\operatorname{Shape}_{\mathbf{x}}(p)]_{\mathcal{C}} = H$이고, $i, j \in \{1, 2\}$에서 $\langle \operatorname{Shape}_{\mathbf{x}}(p)(u_j), u_i \rangle = H_{i,j}$이다.
:::

:::english
Let $U \subseteq \mathbb{R}^2$ be open, $\mathbf{x} : U \to \mathbb{R}^3$ a $2$ times continuously differentiable regular parametrized surface, $p \in U$ and $\nu = \nu_{\mathbf{x}}(p)$.

1. (Height function) The height function $g(q) = \langle \mathbf{x}(q) - \mathbf{x}(p), \nu \rangle$ is $2$ (or $k$) times continuously differentiable, $g(p) = 0$, $\partial_j g(q) = \langle \partial_j \mathbf{x}(q), \nu \rangle$, $\partial_m \partial_\ell g(q) = \langle \partial_m \partial_\ell \mathbf{x}(q), \nu \rangle$; in particular $\partial_j g(p) = 0$ and $\operatorname{Hess} g(p) = \mathbf{II}_{\mathbf{x}}(p)$.
2. (Graph with zero slope) If $\mathbf{y}$ is the graph parametrization of a $2$ times continuously differentiable $h$ and $\partial_1 h(w) = \partial_2 h(w) = 0$, then $\partial_j \mathbf{y}(w) = e_j$, $T_w\mathbf{y}$ is the plane $v_3 = 0$, $\nu_{\mathbf{y}}(w) = e_3$, the first fundamental form is $I_2$, $\mathbf{II}_{\mathbf{y}}(w) = \operatorname{Hess} h(w)$, and the matrix of $\operatorname{Shape}_{\mathbf{y}}(w)$ in the basis $e_1, e_2$ is $\operatorname{Hess} h(w)$.
3. (Tangent-normal coordinates) (i) There is an orthonormal basis $u_1, u_2$ of $T_p\mathbf{x}$ such that the matrix $Q$ with rows $u_1, u_2, \nu$ is orthogonal with $\det Q = 1$ (from any orthonormal basis $u_1', u_2$ take $u_1 = \pm u_1'$); then $Qu_1 = e_1$, $Qu_2 = e_2$, $Q\nu = e_3$. (ii) $f(y) = Q(y - \mathbf{x}(p))$ is a proper rigid motion and $\mathbf{z} = f \circ \mathbf{x}$ satisfies $\mathbf{z}(p) = 0$, $T_p\mathbf{z} = \{v_3 = 0\}$, $\nu_{\mathbf{z}}(p) = e_3$, $\mathbf{z}_3 = g$. (iii) Near $p$, $\mathbf{z}$ is the graph of a $2$ (or $k$) times continuously differentiable $h$ via a diffeomorphism $\varphi = (\mathbf{z}_1, \mathbf{z}_2)$ with $\varphi(p) = 0$, $h(0) = 0$, $\partial_1 h(0) = \partial_2 h(0) = 0$, $\det[D\varphi(p)] > 0$ and $h \circ \varphi = g$. (iv) The matrix of $\operatorname{Shape}_{\mathbf{x}}(p)$ in the basis $u_1, u_2$ is $\operatorname{Hess} h(0)$.
:::

## 직관

접평면을 바닥으로, 단위 법벡터를 위쪽으로 놓고 곡면을 바라보면, $p$ 근처의 곡면은 바닥 위의 높이로 그린 그래프처럼 보입니다. 이 그래프는 $p$에서 높이가 $0$이고 기울기도 $0$이므로, 일계까지는 바닥과 구별되지 않습니다. 곡면이 어떻게 휘는지는 그 다음 차수, 곧 높이 함수의 헤세 행렬에 처음 나타납니다. (1)은 높이를 원래 매개변수로 잰 것이고, 그 헤세 행렬이 제2 기본 형식입니다. (3)은 공간 전체를 돌리고 옮겨 접평면을 실제로 바닥 $v_3 = 0$에 놓은 것이고, 그러면 모양 연산자의 행렬이 바로 높이 함수의 헤세 행렬이 됩니다.

여기서 바닥의 좌표축이 정규직교라는 것이 중요합니다. 정규직교가 아닌 기저로는 [[matrix-of-shape-operator|모양 연산자의 행렬]]처럼 $\mathbf{I}_{\mathbf{x}}(p)^{-1}$이 끼어듭니다.

## 증명

:::idea
(1)은 $g$가 $\mathbf{x}$의 성분들의 일차결합에 상수를 더한 것이라는 데서 바로 나온다. (2)는 그래프 매개화의 편도함수가 $p$에서 $e_1$, $e_2$가 되어 제1 기본 형식이 $I_2$라는 것이다. (3)은 행렬식이 $1$인 직교행렬로 접평면을 바닥에 놓고, 국소 그래프 꼴로 그래프를 얻은 뒤, 매개변수 바꾸기와 강체 운동에서 모양 연산자가 어떻게 바뀌는지로 (2)를 $\mathbf{x}$에 옮긴다.
:::

:::proof
**(1)** $\nu = (\nu_1, \nu_2, \nu_3)$, $c = \langle \mathbf{x}(p), \nu \rangle$로 두면 모든 $q \in U$에서 $g(q) = \nu_1\mathbf{x}_1(q) + \nu_2\mathbf{x}_2(q) + \nu_3\mathbf{x}_3(q) - c$이다. 성분 함수 $\mathbf{x}_i$는 정의([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 사상의 정의)에 의해 $2$번($\mathbf{x}$가 $k$번이면 $k$번) 연속미분가능하고 상수함수는 모든 차수로 연속미분가능하므로, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)과 (2)에 의해 $g$도 그렇다. $g(p) = \langle 0_{\mathbb{R}^3}, \nu \rangle = 0$이다.

$\mathbf{x}$는 $2$번 연속미분가능하므로 모든 $q \in U$에서 $\partial_j \mathbf{x}_i(q)$가 있다(k번 연속미분가능한 함수의 (2)의 (i)). [[partial-derivative|편도함수와 방향 미분계수]]의 (5)와 (6)의 (i)에 의해 $\partial_j g(q) = \sum_i \nu_i\,\partial_j \mathbf{x}_i(q)$이고, $\partial_j \mathbf{x}_i(q)$는 $\partial_j \mathbf{x}(q)$의 $i$번째 성분이므로 이것은 $\langle \partial_j \mathbf{x}(q), \nu \rangle$이다. 이 식은 $U$의 모든 점에서 성립하므로, 함수 $\partial_\ell g : U \to \mathbb{R}$는 함수 $\partial_\ell \mathbf{x}_i$들의 같은 일차결합이다. [[second-fundamental-form|제2 기본 형식]]의 (1)의 (i)에 의해 $\partial_m \partial_\ell \mathbf{x}_i(q)$가 있고 그것은 $\partial_m \partial_\ell \mathbf{x}(q)$의 $i$번째 성분이므로, 다시 편도함수의 (5)에 의해 $\partial_m \partial_\ell g(q) = \sum_i \nu_i\,\partial_m \partial_\ell \mathbf{x}_i(q) = \langle \partial_m \partial_\ell \mathbf{x}(q), \nu \rangle$이다.

$q = p$이면 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (1)에 의해 $\partial_j g(p) = \langle \partial_j \mathbf{x}(p), \nu \rangle = 0$이다. [[hessian-matrix|헤세 행렬]]의 정의에 의해 $\operatorname{Hess} g(p)$의 $(\ell, m)$ 성분은 $\partial_m \partial_\ell g(p) = \langle \partial_m \partial_\ell \mathbf{x}(p), \nu \rangle$이다. 제2 기본 형식의 (1)의 (ii)에 의해 $\partial_m \partial_\ell \mathbf{x}(p) = \partial_\ell \partial_m \mathbf{x}(p)$이고, 제2 기본 형식의 (2)에 의해 $\langle \partial_\ell \partial_m \mathbf{x}(p), \nu \rangle$는 $\mathbf{II}_{\mathbf{x}}(p)$의 $(\ell, m)$ 성분이다. 따라서 $\operatorname{Hess} g(p) = \mathbf{II}_{\mathbf{x}}(p)$이다.

**(2)** [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (1)에 의해 $\partial_1 \mathbf{y}(w) = (1, 0, \partial_1 h(w)) = e_1$, $\partial_2 \mathbf{y}(w) = (0, 1, \partial_2 h(w)) = e_2$이다. [[tangent-plane-of-parametrized-surface|접평면]]의 (5)의 (i)에 의해 $T_w\mathbf{y} = \{v : v_3 = 0 \cdot v_1 + 0 \cdot v_2\} = \{v : v_3 = 0\}$이다. 단위 법벡터의 (5)의 (i)에서 $m(w) = 1$이므로 $\nu_{\mathbf{y}}(w) = (0, 0, 1) = e_3$이다. [[first-fundamental-form|제1 기본 형식]]의 정의에 의해 $\mathbf{I}_{\mathbf{y}}(w)$의 $(i, j)$ 성분은 $\langle e_i, e_j \rangle$이므로 $\mathbf{I}_{\mathbf{y}}(w) = I_2$이다. 제2 기본 형식의 (7)의 (i)의 마지막 문장에 의해 $\mathbf{II}_{\mathbf{y}}(w) = H$이다. [[matrix-of-shape-operator|모양 연산자의 행렬]]의 (6)의 (ii)에 의해 기저 $\partial_1 \mathbf{y}(w), \partial_2 \mathbf{y}(w)$, 곧 $e_1, e_2$에 관한 행렬은 $H$이고, 그 항목의 (3)의 첫째 식이 $\operatorname{Shape}_{\mathbf{y}}(w)(e_j) = H_{1,j}e_1 + H_{2,j}e_2$이다.

**(3)** (i) [[shape-operator-is-self-adjoint|모양 연산자는 자기수반이다]]의 (2)에 의해 $T_p\mathbf{x}$의 정규직교 기저가 있다. 그런 기저 $u_1', u_2$를 아무것이나 잡자. 단위 법벡터의 (1)에 의해 $\lVert \nu \rVert = 1$이고 $\nu$는 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$에 수직이므로, 접평면의 (1)에 의해 그 일차결합인 $u_1'$, $u_2$에도 수직이다. 따라서 길이 $3$인 열 $u_1', u_2, \nu$는 정규직교이고, 이것을 행으로 하는 행렬 $Q'$은 [[orthogonal-matrix|직교행렬]]의 (2)의 (바)에 의해 직교행렬이며, 그 항목의 (5)에 의해 $\det Q' = \pm 1$이다. $\det Q' = 1$이면 $u_1 = u_1'$, $Q = Q'$으로 둔다. $\det Q' = -1$이면 $u_1 = -u_1'$로 두면 $u_1, u_2$도 $T_p\mathbf{x}$의 정규직교 기저이고, $u_1, u_2, \nu$를 행으로 하는 $Q$는 $Q'$의 첫째 행에 $-1$을 곱한 것이라 [[determinant|행렬식]]의 (7)의 (b)에 의해 $\det Q = -\det Q' = 1$이며, 행이 정규직교이므로 직교행렬이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 정의에 의해 $Qv$의 $i$번째 성분은 $Q$의 $i$번째 행과 $v$의 내적이므로, 행들이 정규직교라는 것에서 $Qu_1 = e_1$, $Qu_2 = e_2$, $Q\nu = e_3$이다.

(ii) $f(y) = Qy - Q\mathbf{x}(p)$이고 $Q$가 행렬식 $1$인 직교행렬이므로 $f$는 고유 강체 운동이다([[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 정의). [[regular-parametrized-surface|정칙 매개 곡면]]의 (3)의 (ii)에 의해 $\mathbf{z}$는 $2$번($\mathbf{x}$가 $k$번이면 $k$번) 연속미분가능한 정칙 매개 곡면이다. $\mathbf{z}(p) = Q\,0_{\mathbb{R}^3} = 0_{\mathbb{R}^3}$이다. 접평면의 (4)의 (ii)에 의해 $T_p\mathbf{z} = \{Qv : v \in T_p\mathbf{x}\}$이고, $v = a u_1 + b u_2$이면 $Qv = ae_1 + be_2$이므로 $T_p\mathbf{z} = \{v : v_3 = 0\}$이다. 단위 법벡터의 (4)의 (ii)에 의해 $\nu_{\mathbf{z}}(p) = (\det Q)\,Q\nu = e_3$이다. $\mathbf{z}_3(q)$는 $Q$의 셋째 행 $\nu$와 $\mathbf{x}(q) - \mathbf{x}(p)$의 내적이므로 $g(q)$이다.

(iii) $\mathbf{z}$의 $p$에서의 두 편도함수의 외적의 셋째 성분을 $n_3$이라 하면, $e_3 \notin T_p\mathbf{z}$이므로 [[local-graph-form-of-a-surface|매개 곡면의 국소 그래프 꼴]]의 (1)의 (iii)에 의해 $n_3 \ne 0$이다. 그 항목의 (2)를 $\mathbf{z}$, $l = 3$, $O = U$, $\mathbf{x}$가 $k$번이면 그 $k$로 쓰면, $p$를 중심으로 하는 열린 공 $V \subseteq U$, 열린집합 $W$, $2$번($k$번) 연속미분가능한 $h : W \to \mathbb{R}$, $V$에서 $W$로의 $2$번($k$번) 연속미분가능한 미분동형 $\varphi(q) = (\mathbf{z}_1(q),\ \mathbf{z}_2(q))$가 있고, 그 (2)의 (v)에 의해 $h$의 그래프 매개화를 $\mathbf{y}$라 하면 모든 $q \in V$에서 $\mathbf{z}(q) = \mathbf{y}(\varphi(q)) = (\varphi_1(q),\ \varphi_2(q),\ h(\varphi(q)))$이다. 셋째 성분을 비교하면 (ii)에 의해 $h(\varphi(q)) = \mathbf{z}_3(q) = g(q)$이다. $\mathbf{z}(p) = 0_{\mathbb{R}^3}$이므로 $\varphi(p) = 0_{\mathbb{R}^2} \in W$이고 $h(0_{\mathbb{R}^2}) = g(p) = 0$이다.

$\mathbf{z}|_V = \mathbf{y} \circ \varphi$이므로 접평면의 (4)의 (i)과 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (3)(그 (2)의 (ii)의 가정이 성립한다)에 의해 $T_p\mathbf{z} = T_p(\mathbf{z}|_V) = T_{0_{\mathbb{R}^2}}\mathbf{y}$이다. 접평면의 (5)의 (i)에 의해 $T_{0_{\mathbb{R}^2}}\mathbf{y} = \{v : v_3 = \partial_1 h(0_{\mathbb{R}^2})v_1 + \partial_2 h(0_{\mathbb{R}^2})v_2\}$이고, (ii)에 의해 $e_1$, $e_2$가 이 집합에 들므로 $0 = \partial_1 h(0_{\mathbb{R}^2})$, $0 = \partial_2 h(0_{\mathbb{R}^2})$이다. 그러면 (2)에 의해 $\nu_{\mathbf{y}}(0_{\mathbb{R}^2}) = e_3$이다. 단위 법벡터의 (4)의 (i)과 (3)의 (ii)에 의해 $\nu_{\mathbf{z}|_V}(p) = \nu_{\mathbf{z}}(p) = e_3$이다. 만약 $\det\,[D\varphi(p)] < 0$이면 매개변수 바꾸기의 (4)에 의해 $\nu_{\mathbf{z}|_V}(p) = -\nu_{\mathbf{y}}(0_{\mathbb{R}^2}) = -e_3$이 되어 어긋난다. 매개변수 바꾸기의 (3)의 마지막 문장에 의해 $\det\,[D\varphi(p)] \ne 0$이므로 $\det\,[D\varphi(p)] > 0$이다.

(iv) $S = \operatorname{Shape}_{\mathbf{x}}(p)$로 쓴다. [[second-fundamental-form-under-change-of-parameters|매개변수 바꾸기와 제2 기본 형식]]의 (3)을 $\mathbf{y}$와 $\varphi$에 쓰면(그 가정은 $\varphi$가 미분동형이므로 매개변수 바꾸기의 (3)의 마지막 문장으로 성립하고, (iii)에 의해 $\varepsilon = 1$이다) $\operatorname{Shape}_{\mathbf{z}|_V}(p) = \operatorname{Shape}_{\mathbf{y}}(0_{\mathbb{R}^2})$이고, [[shape-operator|모양 연산자]]의 (4)의 (i)에 의해 $\operatorname{Shape}_{\mathbf{z}}(p) = \operatorname{Shape}_{\mathbf{z}|_V}(p)$이다. 따라서 (2)에 의해 $\operatorname{Shape}_{\mathbf{z}}(p)(e_j) = H_{1,j}e_1 + H_{2,j}e_2$이다. 한편 모양 연산자의 (4)의 (ii)와 $\det Q = 1$, $Qu_j = e_j$에 의해 $\operatorname{Shape}_{\mathbf{z}}(p)(e_j) = \operatorname{Shape}_{\mathbf{z}}(p)(Qu_j) = Q\,S(u_j)$이다. 그러므로
$$
\begin{aligned}
Q\,S(u_j) &= H_{1,j}Qu_1 + H_{2,j}Qu_2 \\
&= Q\bigl(H_{1,j}u_1 + H_{2,j}u_2\bigr)
\end{aligned}
$$
이다. 직교행렬 $Q$는 $Q^TQ = I_3$을 만족하므로 양쪽 왼쪽에 $Q^T$를 곱하면([[matrix-product|행렬의 곱]]의 (1)) $S(u_j) = H_{1,j}u_1 + H_{2,j}u_2$이다. [[matrix-in-bases|기저에 관한 선형사상의 행렬]]의 (1)과 (2)에 의해 $[S]_{\mathcal{C}}$의 $j$번째 열은 $(H_{1,j}, H_{2,j})$이므로 $[S]_{\mathcal{C}} = H$이다. 마지막 식은 $u_1, u_2$가 정규직교이므로 $\langle S(u_j), u_i \rangle = H_{i,j}$인 것이다.
:::

## 예시와 반례

:::example[위반구의 북극에서]
$r > 0$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (3)의 위반구, $p = 0_{\mathbb{R}^2}$라 하자. $\mathbf{x}(p) = (0, 0, r)$이고 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (iii)에 의해 $\nu = r^{-1}\mathbf{x}(p) = e_3$이다. 높이 함수는 $g(q) = \langle (q_1, q_2, h(q) - r), e_3 \rangle = \sqrt{r^2 - q_1^2 - q_2^2} - r$이다. 직접 편미분하면 $\partial_1 \partial_1 g(0) = \partial_2 \partial_2 g(0) = -r^{-1}$이고 $\partial_2 \partial_1 g(0) = 0$이므로 (1)에 의해 $\mathbf{II}_{\mathbf{x}}(p) = -r^{-1}I_2$이다. 여기서는 $Q = I_3$, $u_1 = e_1$, $u_2 = e_2$로 잡을 수 있고 $\mathbf{z}(q) = (q_1,\ q_2,\ g(q))$이므로 $h = g$, $\varphi(q) = q$이다. (3)의 (iv)에 의해 $\operatorname{Shape}_{\mathbf{x}}(p)$의 행렬은 $-r^{-1}I_2$이고, 이것은 [[shape-operator|모양 연산자]]의 (5)의 (ii)와 맞는다.
:::

:::example[원기둥에서 Q 를 실제로 만들기]
$r > 0$이고 $\mathbf{x}$가 매개 곡면의 예의 (5)의 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$, $p = 0_{\mathbb{R}^2}$라 하자. $\mathbf{x}(p) = (r, 0, 0)$이고 단위 법벡터의 (5)의 (v)에 의해 $\nu = (-1, 0, 0)$이다. $\partial_1 \mathbf{x}(p) = (0, 0, 1)$, $\partial_2 \mathbf{x}(p) = (0, r, 0)$이므로 $u_1' = (0, 0, 1)$, $u_2 = (0, 1, 0)$이 접평면의 정규직교 기저이다. 행이 $u_1', u_2, \nu$인 행렬은
$$
Q' = \begin{pmatrix} 0 & 0 & 1 \\ 0 & 1 & 0 \\ -1 & 0 & 0 \end{pmatrix}
$$
이고 첫째 열로 전개하면 $\det Q' = (-1)\cdot(0 \cdot 0 - 1 \cdot 1) = 1$이므로 $u_1 = u_1'$, $Q = Q'$이다. $f(y) = Q(y - (r, 0, 0))$에서 $\mathbf{z}(q) = (q_1,\ r\sin q_2,\ r - r\cos q_2)$이다. $\varphi(q) = (q_1,\ r\sin q_2)$는 $|q_2| < \pi/2$에서 $\det\,[D\varphi(q)] = r\cos q_2 > 0$이고, $h(w) = r - \sqrt{r^2 - w_2^2}$($|w_2| < r$)로 두면 $h(\varphi(q)) = r - r\cos q_2 = g(q)$이다. $\operatorname{Hess} h(0_{\mathbb{R}^2})$는 대각성분이 $0$, $r^{-1}$인 대각행렬이므로 (3)의 (iv)에 의해 $\operatorname{Shape}_{\mathbf{x}}(p)(u_1) = 0_{\mathbb{R}^3}$, $\operatorname{Shape}_{\mathbf{x}}(p)(u_2) = r^{-1}u_2$이다. $u_1 = \partial_1 \mathbf{x}(p)$, $u_2 = r^{-1}\partial_2 \mathbf{x}(p)$이므로 이것은 모양 연산자의 (5)의 (iv)와 맞는다.
:::

:::counterexample[원기둥의 기저 ∂₁𝐱(p), ∂₂𝐱(p) 에서는 높이 함수의 헤세 행렬이 모양 연산자의 행렬과 다르다]
(3)의 (iv)는 $u_1, u_2$가 정규직교일 때의 진술이다. 위 원기둥에서 $r = 2$이고 정규직교가 아닌 기저 $\partial_1 \mathbf{x}(p) = (0, 0, 1)$, $\partial_2 \mathbf{x}(p) = (0, 2, 0)$을 쓰면, 높이 함수 $g(q) = \langle \mathbf{x}(q) - \mathbf{x}(p), \nu \rangle = 2 - 2\cos q_2$의 헤세 행렬은 (1)에 의해 $\mathbf{II}_{\mathbf{x}}(p)$와 같고 대각성분이 $0$, $2$인 대각행렬이다. 그런데 모양 연산자의 (5)의 (iv)에 의해 이 기저에 관한 모양 연산자의 행렬은 대각성분이 $0$, $1/2$인 대각행렬이다. 높이를 원래 매개변수로 잰 헤세 행렬은 모양 연산자의 행렬이 아니라 제2 기본 형식이다.
:::

## 확인 질문

:::check[(3)의 (iii)의 det [Dφ(p)] > 0 은 (3)의 (iv)의 증명 어디에 쓰이는가?]
[[second-fundamental-form-under-change-of-parameters|매개변수 바꾸기와 제2 기본 형식]]의 (3)을 쓸 때 $\varepsilon = 1$이라는 데 쓰인다. 야코비 행렬식이 음수였다면 $\operatorname{Shape}_{\mathbf{z}|_V}(p) = -\operatorname{Shape}_{\mathbf{y}}(0_{\mathbb{R}^2})$가 되어 결론의 부호가 바뀌었을 것이다. (iii)은 이것을 $\nu_{\mathbf{z}}(p) = e_3$과 $\nu_{\mathbf{y}}(0_{\mathbb{R}^2}) = e_3$이 같은 쪽을 가리킨다는 것으로 보였고, $\nu_{\mathbf{z}}(p) = e_3$은 (i)에서 $\det Q = 1$로 고른 데서 나왔다.
:::

:::check[(1)의 높이 함수 g 의 헤세 행렬은 p 가 아닌 점 q 에서도 𝐈𝐈_𝐱(q) 인가?]
그렇지 않다. (1)에 의해 $\operatorname{Hess} g(q)$의 성분은 $\langle \partial_m \partial_\ell \mathbf{x}(q), \nu_{\mathbf{x}}(p) \rangle$이고, $\mathbf{II}_{\mathbf{x}}(q)$의 성분은 $\langle \partial_m \partial_\ell \mathbf{x}(q), \nu_{\mathbf{x}}(q) \rangle$이다. 위 원기둥($r = 2$, $p = 0_{\mathbb{R}^2}$)에서 $g(q) = 2 - 2\cos q_2$이므로 $\partial_2 \partial_2 g(q) = 2\cos q_2$이지만, $N_{\mathbf{x}}(q) = 2$이다. 둘은 $q_2 = 0$일 때만 같다.
:::
