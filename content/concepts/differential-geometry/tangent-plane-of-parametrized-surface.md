---
title: 접평면
title_en: Tangent Planes of Parametrized Surfaces
aliases: [접평면, 접벡터, 아핀 접평면, tangent plane, tangent vector, affine tangent plane]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "정칙 매개 곡면 𝐱 의 점 p 에서의 접평면 T_p𝐱 는 두 편도함수 ∂₁𝐱(p), ∂₂𝐱(p) 가 생성하는 ℝ³ 의 부분공간이다. 두 편도함수가 그 기저이고 차원이 2 이며 전미분 D𝐱(p) 의 상과 같다는 것, 매개변수 영역의 곡선을 𝐱 로 옮긴 곡선의 속도가 접평면에 있고 거꾸로 접평면의 모든 원소가 그런 속도라는 것, 접평면이 외적 ∂₁𝐱 × ∂₂𝐱 에 수직인 벡터 전체라는 것, 제한·강체 운동·수배와의 관계, 그래프·평면·구면의 접평면을 진술한다."
requires: [real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, interval, linear-combination-and-span, linear-independence, basis, dimension, dimension-of-subspace, subspace, linear-map, kernel-and-range, matrix-vector-product, injective-surjective-bijective, inner-product-space, orthogonal-vectors, orthogonal-complement, total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, curves-and-mean-value-inequality, chain-rule-along-a-curve, cross-product, rigid-motion-of-rn, regular-parametrized-surface, examples-of-parametrized-surfaces]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, A Tangent plane, 9.1 Definition, 9.2 Proposition and definition, p.82–83, first-order.tex:3–45; 9.4 Exercise, p.83, first-order.tex:53–56"
    checked: original
    note: "출처는 매끄러운 곡면 Σ ⊆ ℝ³ 의 점 p 에서, Σ 안을 달리며 p 에서 속도가 w 인 곡선이 있을 때 w 를 접벡터라 하고(9.1 Definition), 접벡터 전체가 평면을 이루며 국소 차트 s 에서 s_u, s_v 가 그것을 생성한다는 것을 증명과 함께 적고 그 평면을 tangent plane T_p 라 부른다(9.2 Proposition and definition, p.82). 증명은 곡선을 s(u(t), v(t)) 로 쓰고 연쇄법칙으로 γ′ = s_u u′ + s_v v′ 를 얻은 뒤 'The smooth functions t ↦ u(t) and t ↦ v(t) can be chosen arbitrarily' 로 거꾸로를 맺는다. 출처는 T_p 를 ℝ³ 의 선형 부분공간으로도, p 를 지나는 평행한 평면(affine tangent plane)으로도 볼 수 있다고 적는다. 이 항목은 접평면을 사상 𝐱 와 매개변수 점 p 에 대해 두 편도함수의 생성으로 정의하고, 출처의 9.2 를 (2)로 진술한다. (2)의 (ii)는 출처가 'can be chosen arbitrarily' 라고 하는 함수 u(t), v(t) 로 정하는 곡선을 직선 p + s(a, b) 로 정한 것이다. 9.4 Exercise 는 p 근처가 그래프 z = f(x, y) 인 것과 T_p 가 수직(vertical)이 아닌 것이 같다는 것을 보이게 한다. (5)의 (i)의 e₃ ∉ T_p𝐱 는 그 한 방향의 그래프 쪽 사실이다."
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, Definition (tangent plane), p.38; Remark, p.38–39; 2.2 The Gauss Map and the Second Fundamental Form, Example 6, p.49"
    checked: original
    note: "출처는 regular parametrized surface M 의 점 P = 𝐱(u₀, v₀) 에서 접평면 T_P M 을 𝐱_u, 𝐱_v 가 생성하는 부분공간으로 정의한다(p.38). 이 정의는 이 항목의 정의와 같은 식이다. 출처는 바로 뒤의 Remark 에서 두 사람이 서로 다른 매개화를 고르면 같은 평면이 나오는지를 묻고 Exercise 15 로 넘긴다. 출처의 𝐱 는 단사이므로 T_P M 을 상의 점 P 에 붙여 쓰지만, 이 항목은 단사를 요구하지 않으므로 접평면을 매개변수 점 p 에 붙여 T_p𝐱 로 쓴다('한 점을 두 번 지나는 매개 곡면'). 예시 '안장면의 접평면'의 곡면 (p₁, p₂, p₁p₂) 는 출처 2.2절 Example 6(p.49)의 saddle surface (u, v, uv) 와 같고, 출처는 거기서 𝐱_u = (1, 0, v), 𝐱_v = (0, 1, u) 와 단위 법벡터 (−v, −u, 1)/√(1 + u² + v²) 을 계산한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$, 전미분 $D\mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이다. 외적 $\times$는 [[cross-product|외적]], 생성 $\operatorname{span}$은 [[linear-combination-and-span|일차결합과 생성]], 기저와 차원 $\dim$은 [[basis|기저]]와 [[dimension|차원]], 상 $\operatorname{Ran}$은 [[kernel-and-range|핵과 상]], 직교 여공간 $S^\perp$는 [[orthogonal-complement|직교 여공간]]의 것이고, $\mathbb{R}^3$은 표준내적으로 내적공간으로 본다. 곡선과 그 미분계수 $\gamma'(t)$, 성분 함수 $\gamma_1$, $\gamma_2$는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

**접평면.** $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이고 $p \in U$라 하자. $\mathbb{R}^3$의 부분공간
$$
T_p\mathbf{x} = \operatorname{span}\bigl(\partial_1 \mathbf{x}(p),\ \partial_2 \mathbf{x}(p)\bigr)
$$
을 $\mathbf{x}$의 $p$에서의 **접평면**(tangent plane)이라 하고, 그 원소를 $\mathbf{x}$의 $p$에서의 **접벡터**(tangent vector)라 한다. 집합 $\{\mathbf{x}(p) + w : w \in T_p\mathbf{x}\}$를 $\mathbf{x}$의 $p$에서의 **아핀 접평면**이라 한다. 접평면은 상의 점 $\mathbf{x}(p)$가 아니라 매개변수 영역의 점 $p$에 붙인다.

다음이 성립한다. 아래에서 $\mathbf{x} : U \to \mathbb{R}^3$은 정칙 매개 곡면이고 $p \in U$이다.

1. (기저와 전미분) 길이 $2$인 열 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$는 $T_p\mathbf{x}$의 기저이고 $\dim T_p\mathbf{x} = 2$이다. 곧 모든 $w \in T_p\mathbf{x}$에 대하여 $w = a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p)$인 실수 $a$, $b$가 있고 하나뿐이다. 또 모든 $h \in \mathbb{R}^2$에서
   $$
   D\mathbf{x}(p)h = h_1\,\partial_1 \mathbf{x}(p) + h_2\,\partial_2 \mathbf{x}(p)
   $$
   이고, $\operatorname{Ran} D\mathbf{x}(p) = T_p\mathbf{x}$이며, $h$에서의 값이 $D\mathbf{x}(p)h$인 함수 $\mathbb{R}^2 \to T_p\mathbf{x}$는 전단사이다.
2. (곡선의 속도)
   - (i) $J$가 구간이고 곡선 $\gamma : J \to \mathbb{R}^2$이 모든 $s \in J$에서 $\gamma(s) \in U$를 만족하며 $t \in J$에서 미분가능하다고 하자. 그러면 $s$에서의 값이 $\mathbf{x}(\gamma(s))$인 곡선 $\mathbf{x} \circ \gamma : J \to \mathbb{R}^3$은 $t$에서 미분가능하고
     $$
     \begin{aligned}
     &(\mathbf{x} \circ \gamma)'(t) \\
     &\quad = \gamma_1'(t)\,\partial_1 \mathbf{x}(\gamma(t)) \\
     &\qquad + \gamma_2'(t)\,\partial_2 \mathbf{x}(\gamma(t))
     \end{aligned}
     $$
     이며, 이것은 $T_{\gamma(t)}\mathbf{x}$의 원소이다. $t$가 $J$의 끝점이어도 된다.
   - (ii) $w = a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p)$이고 $\rho$가 $B(p, \rho) \subseteq U$인 양수라 하자. $r = \rho(\lVert (a, b) \rVert + 1)^{-1}$로 두면 $r$은 양수이고, $\gamma(s) = p + s(a, b)$로 정한 곡선 $\gamma : (-r, r) \to \mathbb{R}^2$의 값은 모두 $U$에 있으며, $\gamma(0) = p$이고 $\mathbf{x} \circ \gamma$는 $0$에서 미분가능하며 $(\mathbf{x} \circ \gamma)'(0) = w$이다.
   - (iii) 따라서 $T_p\mathbf{x}$는 정확히 다음 꼴의 벡터 전체의 집합이다: 구간 $J$, 값이 모두 $U$에 있는 곡선 $\gamma : J \to \mathbb{R}^2$, $\gamma(t) = p$이고 $\gamma$가 미분가능한 점 $t \in J$에 대한 $(\mathbf{x} \circ \gamma)'(t)$.
3. (외적에 수직인 벡터) $n = \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$로 두면
   $$
   \begin{aligned}
   T_p\mathbf{x} &= \{w \in \mathbb{R}^3 : \langle w, n \rangle = 0\} \\
   &= \{n\}^\perp
   \end{aligned}
   $$
   이다. 특히 $n \notin T_p\mathbf{x}$이고 $\dim \{n\}^\perp = 2$이다.
4. (제한, 강체 운동, 수배) $k$가 자연수이고 $\mathbf{x}$가 $k$번 연속미분가능한 정칙 매개 곡면이라 하자.
   - (i) $V \subseteq U$가 열린집합이고 $q \in V$이면 $T_q(\mathbf{x}|_V) = T_q\mathbf{x}$이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이고 모든 $y$에서 $f(y) = Qy + c$이면 $T_p(f \circ \mathbf{x}) = \{Qw : w \in T_p\mathbf{x}\}$이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면 $T_p(a\mathbf{x} + b) = T_p\mathbf{x}$이다.

   여기서 $\mathbf{x}|_V$, $f \circ \mathbf{x}$, $a\mathbf{x} + b$는 정칙 매개 곡면의 (3)의 사상이다.
5. (예) [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 사상들에 대하여 다음이 성립한다($h$, $a$, $b$, $r$, $S$는 그 항목의 것이다).
   - (i) (1)의 그래프 매개화 $\mathbf{x}$에서 $p \in W$이면 $T_p\mathbf{x} = \{w \in \mathbb{R}^3 : w_3 = \partial_1 h(p) w_1 + \partial_2 h(p) w_2\}$이고, $e_3 = (0, 0, 1) \notin T_p\mathbf{x}$이다.
   - (ii) (2)의 평면 $\mathbf{x}$에서 모든 $p \in \mathbb{R}^2$에 대하여 $T_p\mathbf{x} = \operatorname{span}(a, b)$이다.
   - (iii) (3)의 위반구 $\mathbf{x}$에서 $p \in W$이면 $T_p\mathbf{x} = \{w \in \mathbb{R}^3 : \langle w, \mathbf{x}(p) \rangle = 0\}$이다.
   - (iv) (4)의 구면 좌표를 띠 $S$로 제한한 $\mathbf{x}|_S$에서 $p \in S$이면 $T_p(\mathbf{x}|_S) = \{w \in \mathbb{R}^3 : \langle w, \mathbf{x}(p) \rangle = 0\}$이다.
:::

:::english
Let $U$ be an open subset of $\mathbb{R}^2$, let $\mathbf{x} : U \to \mathbb{R}^3$ be a regular parametrized surface, and let $p \in U$. The subspace $T_p\mathbf{x} = \operatorname{span}(\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p))$ of $\mathbb{R}^3$ is the **tangent plane** of $\mathbf{x}$ at $p$; its elements are **tangent vectors**, and $\{\mathbf{x}(p) + w : w \in T_p\mathbf{x}\}$ is the **affine tangent plane**. The tangent plane is attached to the parameter point $p$, not to the image point $\mathbf{x}(p)$.

1. (Basis and total derivative) $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$ is a basis of $T_p\mathbf{x}$, and $\dim T_p\mathbf{x} = 2$. For $h \in \mathbb{R}^2$, $D\mathbf{x}(p)h = h_1 \partial_1 \mathbf{x}(p) + h_2 \partial_2 \mathbf{x}(p)$; $\operatorname{Ran} D\mathbf{x}(p) = T_p\mathbf{x}$, and the function $\mathbb{R}^2 \to T_p\mathbf{x}$ whose value at $h$ is $D\mathbf{x}(p)h$ is a bijection.
2. (Velocities of curves) (i) If $\gamma : J \to \mathbb{R}^2$ is a curve on an interval $J$ with values in $U$, differentiable at $t \in J$ (an endpoint is allowed), then $\mathbf{x} \circ \gamma$ is differentiable at $t$ and $(\mathbf{x} \circ \gamma)'(t) = \gamma_1'(t)\partial_1 \mathbf{x}(\gamma(t)) + \gamma_2'(t)\partial_2 \mathbf{x}(\gamma(t)) \in T_{\gamma(t)}\mathbf{x}$. (ii) If $w = a\partial_1 \mathbf{x}(p) + b\partial_2 \mathbf{x}(p)$, $B(p, \rho) \subseteq U$ and $r = \rho(\lVert (a, b) \rVert + 1)^{-1}$, then $\gamma(s) = p + s(a, b)$ on $(-r, r)$ takes values in $U$, $\gamma(0) = p$, and $(\mathbf{x} \circ \gamma)'(0) = w$. (iii) Hence $T_p\mathbf{x}$ is exactly the set of velocities $(\mathbf{x} \circ \gamma)'(t)$ of such curves with $\gamma(t) = p$.
3. (Vectors perpendicular to the cross product) With $n = \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$, $T_p\mathbf{x} = \{w : \langle w, n \rangle = 0\} = \{n\}^\perp$. In particular $n \notin T_p\mathbf{x}$.
4. (Restriction, rigid motions, multiples) If $\mathbf{x}$ is $k$ times continuously differentiable: (i) $T_q(\mathbf{x}|_V) = T_q\mathbf{x}$ for an open $V \subseteq U$ and $q \in V$; (ii) $T_p(f \circ \mathbf{x}) = \{Qw : w \in T_p\mathbf{x}\}$ for a rigid motion $f(y) = Qy + c$; (iii) $T_p(a\mathbf{x} + b) = T_p\mathbf{x}$ for $a \ne 0$ and $b \in \mathbb{R}^3$.
5. (Examples) For the graph parametrization of $h$, $T_p\mathbf{x} = \{w : w_3 = \partial_1 h(p) w_1 + \partial_2 h(p) w_2\}$ and $e_3 \notin T_p\mathbf{x}$; for the plane $c + p_1 a + p_2 b$, $T_p\mathbf{x} = \operatorname{span}(a, b)$; for the upper hemisphere and for spherical coordinates restricted to the strip $S$, $T_p\mathbf{x} = \{w : \langle w, \mathbf{x}(p) \rangle = 0\}$.
:::

## 직관

곡면 위의 점 $\mathbf{x}(p)$에 바짝 다가가서 보면 곡면은 거의 평평한 판처럼 보입니다. 그 판의 방향을 정하는 것이 접평면입니다. 매개변수 평면에서 $p$를 지나 첫째 좌표 방향으로 움직이면 곡면 위의 점은 $\partial_1 \mathbf{x}(p)$ 방향으로, 둘째 좌표 방향으로 움직이면 $\partial_2 \mathbf{x}(p)$ 방향으로 움직이기 시작합니다. 이 두 방향이 만드는 판이 $T_p\mathbf{x}$입니다.

(2)는 이 판이 "곡면 위에서 출발할 수 있는 모든 방향"이라는 뜻입니다. 매개변수 평면에서 어떤 곡선을 따라가든 곡면 위의 속도는 판 안에 있고, 판 안의 어떤 방향이든 매개변수 평면의 직선을 따라 움직여 얻을 수 있습니다(영벡터는 제자리에 머무는 곡선으로 얻습니다). 정칙이라는 조건이 여기서 쓰입니다. 두 편도함수가 일차독립이어야 판이 직선으로 납작해지지 않고 차원이 $2$가 됩니다.

(3)은 판을 식 하나로 적는 방법입니다. 외적 $n$은 두 편도함수에 모두 수직이므로 판 전체에 수직이고, $\mathbb{R}^3$에서 $0$이 아닌 벡터 하나에 수직인 벡터 전체는 꼭 평면 하나입니다.

접평면을 상의 점이 아니라 매개변수 점에 붙이는 까닭은 $\mathbf{x}$가 단사가 아닐 수 있기 때문입니다. 두 매개변수 점이 같은 점으로 가면서 두 접평면이 다를 수 있습니다('한 점을 두 번 지나는 매개 곡면').

## 증명

:::idea
(1)은 정칙의 정의인 일차독립과 전미분의 선형성, 야코비 행렬의 열이 편도함수라는 것에서 나온다. (2)의 (i)은 곡선을 따른 연쇄법칙에 (1)의 식을 넣은 것이고, (ii)는 직선을 따른 연쇄법칙이다. (3)은 외적이 두 인수에 수직이라는 것으로 한쪽 포함을 얻고, 두 쪽의 차원이 모두 $2$라는 것으로 같음을 얻는다.
:::

:::proof
$\mathbf{x}$는 연속미분가능하므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 정의에 의해 $U$의 모든 점에서 미분가능하다.

**(1)** 정칙 매개 곡면의 (1)에 의해 열 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$는 일차독립이다. $T_p\mathbf{x}$는 이 열의 생성이므로 이 열은 $T_p\mathbf{x}$를 생성하고, [[linear-combination-and-span|일차결합과 생성]]의 (N1)에 의해 $T_p\mathbf{x}$는 $\mathbb{R}^3$의 부분공간이다. 실수 $a$, $b$, $a'$, $b'$에 대하여 $a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p) = a'\,\partial_1 \mathbf{x}(p) + b'\,\partial_2 \mathbf{x}(p)$이면 $(a - a')\,\partial_1 \mathbf{x}(p) + (b - b')\,\partial_2 \mathbf{x}(p) = 0_{\mathbb{R}^3}$이고, 일차독립에 의해 $a = a'$, $b = b'$이다. 따라서 [[basis|기저]]의 정의에 의해 이 열은 $T_p\mathbf{x}$의 기저이고, [[dimension|차원]]의 (2)에 의해 $\dim T_p\mathbf{x} = 2$이다.

$h \in \mathbb{R}^2$이면 [[standard-basis|표준기저]]의 (3)에 의해 $h = h_1 e_1 + h_2 e_2$이다. $D\mathbf{x}(p)$는 선형사상이고 [[jacobian-matrix|야코비 행렬]]의 (1)에 의해 $D\mathbf{x}(p)e_j = \partial_j \mathbf{x}(p)$이므로 $D\mathbf{x}(p)h = h_1\,\partial_1 \mathbf{x}(p) + h_2\,\partial_2 \mathbf{x}(p)$이다. 표준기저의 (2)에 의해 $e_1, e_2$는 $\mathbb{R}^2$를 생성하므로 [[kernel-and-range|핵과 상]]의 (2)에 의해 $\operatorname{Ran} D\mathbf{x}(p) = \operatorname{span}(\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)) = T_p\mathbf{x}$이다. 따라서 $h$에서의 값이 $D\mathbf{x}(p)h$인 함수 $\mathbb{R}^2 \to T_p\mathbf{x}$는 전사이다. 정칙 매개 곡면의 (1)의 (다)에 의해 $D\mathbf{x}(p)$는 단사이므로 이 함수는 전단사이다.

**(2)** (i) $\mathbf{x}$는 $\gamma(t)$에서 미분가능하므로 [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해 $\mathbf{x} \circ \gamma$는 $t$에서 미분가능하고 $(\mathbf{x} \circ \gamma)'(t) = D\mathbf{x}(\gamma(t))\,\gamma'(t)$이며, $t$가 끝점이어도 된다. 곡선의 미분계수의 정의에 의해 $\gamma'(t) = (\gamma_1'(t), \gamma_2'(t))$이므로, (1)을 점 $\gamma(t)$에서 쓰면 보이려는 식을 얻는다. 오른쪽은 $\partial_1 \mathbf{x}(\gamma(t))$, $\partial_2 \mathbf{x}(\gamma(t))$의 일차결합이므로 $T_{\gamma(t)}\mathbf{x}$의 원소이다.

(ii) 곡선을 따른 연쇄법칙의 (3)을 $v = (a, b)$로 쓰면 $r$은 양수이고 모든 $s \in (-r, r)$에서 $p + s(a, b) \in U$이며, 그 (3)의 (i)에 의해 $\mathbf{x} \circ \gamma$는 $0$에서 미분가능하고 $(\mathbf{x} \circ \gamma)'(0) = D\mathbf{x}(p)(a, b)$이다. (1)에 의해 이것은 $a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p) = w$이다. $\gamma(0) = p$는 정의에서 바로 나온다.

(iii) (i)에서 $\gamma(t) = p$이면 $(\mathbf{x} \circ \gamma)'(t) \in T_p\mathbf{x}$이다. 거꾸로 $w \in T_p\mathbf{x}$이면 (1)에 의해 $w = a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p)$인 $a$, $b$가 있고, $U$가 열린집합이므로 $B(p, \rho) \subseteq U$인 양수 $\rho$가 있다. (ii)의 곡선 $\gamma$와 $t = 0$이 $w$를 이 꼴로 준다. $(-r, r)$는 구간이고 $\gamma$는 $0$에서 미분가능하다(성분이 $p_1 + sa$, $p_2 + sb$이다).

**(3)** $N = \{w \in \mathbb{R}^3 : \langle w, n \rangle = 0\}$로 두면 직교 여공간의 정의에 의해 $N = \{n\}^\perp$이고, [[orthogonal-complement|직교 여공간]]의 (1)에 의해 $N$은 부분공간이며 $N = \operatorname{span}(n)^\perp$이다. [[cross-product|외적]]의 (3)에 의해 $\langle \partial_1 \mathbf{x}(p), n \rangle = 0$이고 $\langle \partial_2 \mathbf{x}(p), n \rangle = 0$이다. $w = a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p)$이면 내적의 첫째 자리 선형성(표준내적의 (1))에 의해 $\langle w, n \rangle = a \cdot 0 + b \cdot 0 = 0$이므로 $T_p\mathbf{x} \subseteq N$이다.

$n \ne 0_{\mathbb{R}^3}$이므로 [[linear-independence|일차독립]]의 (I4)에 의해 길이 $1$인 열 $n$은 일차독립이고, [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 $\dim \operatorname{span}(n) = 1$이다. [[standard-inner-product|표준내적]]의 (1)에 의해 $\mathbb{R}^3$은 내적공간이고 [[dimension|차원]]의 (4)에 의해 $\dim \mathbb{R}^3 = 3$이므로, 직교 여공간의 (4)에 의해 $\dim N = 3 - 1 = 2$이다. $T_p\mathbf{x} \subseteq N$이고 $\dim T_p\mathbf{x} = 2 = \dim N$이므로 부분공간의 차원의 (5)에 의해 $T_p\mathbf{x} = N$이다. 마지막으로 $\langle n, n \rangle > 0$이므로(표준내적의 (1)) $n \notin N = T_p\mathbf{x}$이다.

**(4)** (i) 정칙 매개 곡면의 (3)의 (i)에 의해 $\partial_j(\mathbf{x}|_V)(q) = \partial_j \mathbf{x}(q)$이므로 두 접평면은 같은 열의 생성이다.

(ii) 정칙 매개 곡면의 (3)의 (ii)에 의해 $f \circ \mathbf{x}$는 정칙 매개 곡면이고 $\partial_j(f \circ \mathbf{x})(p) = Q\,\partial_j \mathbf{x}(p)$이다. 따라서 $T_p(f \circ \mathbf{x}) = \operatorname{span}(Q\,\partial_1 \mathbf{x}(p), Q\,\partial_2 \mathbf{x}(p))$이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (2)에 의해 $T_Q$는 선형사상이므로, 핵과 상의 (2)를 $T_Q$와 열 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$에 쓰면 이 생성은 $\{Qw : w \in T_p\mathbf{x}\}$이다.

(iii) 정칙 매개 곡면의 (3)의 (iii)에 의해 $\partial_j(a\mathbf{x} + b)(p) = a\,\partial_j \mathbf{x}(p)$이다. $\alpha\,(a\,\partial_1 \mathbf{x}(p)) + \beta\,(a\,\partial_2 \mathbf{x}(p)) = (\alpha a)\,\partial_1 \mathbf{x}(p) + (\beta a)\,\partial_2 \mathbf{x}(p)$이므로 $T_p(a\mathbf{x} + b) \subseteq T_p\mathbf{x}$이고, $a \ne 0$이므로 $\alpha\,\partial_1 \mathbf{x}(p) + \beta\,\partial_2 \mathbf{x}(p) = (\alpha a^{-1})(a\,\partial_1 \mathbf{x}(p)) + (\beta a^{-1})(a\,\partial_2 \mathbf{x}(p))$에서 거꾸로의 포함도 얻는다.

**(5)** (i) 매개 곡면의 예의 (1)에 의해 $n = (-\partial_1 h(p), -\partial_2 h(p), 1)$이므로 $\langle w, n \rangle = w_3 - \partial_1 h(p) w_1 - \partial_2 h(p) w_2$이고, (3)에서 보이려는 식을 얻는다. $w = e_3$이면 $w_3 = 1$이고 오른쪽은 $0$이므로 $e_3 \notin T_p\mathbf{x}$이다.

(ii) 매개 곡면의 예의 (2)에 의해 $\partial_1 \mathbf{x}(p) = a$, $\partial_2 \mathbf{x}(p) = b$이다.

(iii) 매개 곡면의 예의 (3)에 의해 $n = h(p)^{-1}\mathbf{x}(p)$이고 $h(p) > 0$이다. 따라서 $\langle w, n \rangle = h(p)^{-1}\langle w, \mathbf{x}(p) \rangle$이고, 이것이 $0$인 것은 정확히 $\langle w, \mathbf{x}(p) \rangle = 0$일 때이다. (3)에서 결론을 얻는다.

(iv) 매개 곡면의 예의 (4)에 의해 $\mathbf{x}|_S$는 정칙 매개 곡면이다. $p \in S$이면 (4)의 (i)과 정칙 매개 곡면의 (3)의 (i)에 의해 $\mathbf{x}|_S$의 $p$에서의 편도함수의 외적은 $-r\cos p_1\,\mathbf{x}(p)$이고, 이것이 $0_{\mathbb{R}^3}$이 아니므로 $\cos p_1 \ne 0$이다. 따라서 $\langle w, n \rangle = -r\cos p_1 \langle w, \mathbf{x}(p) \rangle$가 $0$인 것은 정확히 $\langle w, \mathbf{x}(p) \rangle = 0$일 때이고, (3)에서 결론을 얻는다. $\blacksquare$
:::

## 예시와 반례

:::example[안장면의 접평면]
$h(p) = p_1 p_2$의 그래프 매개화 $\mathbf{x}(p) = (p_1, p_2, p_1 p_2)$에서 $\partial_1 h(p) = p_2$, $\partial_2 h(p) = p_1$이다. (5)의 (i)에 의해 $p = (0, 0)$에서 $T_p\mathbf{x} = \{w : w_3 = 0\}$이고, $p = (1, 2)$에서 $T_p\mathbf{x} = \{w : w_3 = 2w_1 + w_2\}$이다. 뒤의 것은 $\partial_1 \mathbf{x}(p) = (1, 0, 2)$와 $\partial_2 \mathbf{x}(p) = (0, 1, 1)$의 생성이고, 외적 $(-2, -1, 1)$에 수직이다. 원점에서의 아핀 접평면 $\{(w_1, w_2, 0)\}$는 곡면과 두 직선 $\{(t, 0, 0)\}$, $\{(0, t, 0)\}$에서 만난다.
:::

:::counterexample[한 점을 두 번 지나는 매개 곡면]
$\mathbf{x}(p) = (p_1^2 - 1,\ p_1^3 - p_1,\ p_2)$로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 성분이 다항식이므로 모든 $k$에서 $k$번 연속미분가능하고, $\partial_1 \mathbf{x}(p) = (2p_1,\ 3p_1^2 - 1,\ 0)$, $\partial_2 \mathbf{x}(p) = (0, 0, 1)$이므로 외적은 $(3p_1^2 - 1,\ -2p_1,\ 0)$이다. 두 성분 $3p_1^2 - 1$과 $-2p_1$이 동시에 $0$일 수 없으므로 $\mathbf{x}$는 정칙 매개 곡면이다. $p = (1, 0)$과 $q = (-1, 0)$은 둘 다 $0_{\mathbb{R}^3}$으로 가지만 $T_p\mathbf{x} = \operatorname{span}((2, 2, 0), (0, 0, 1))$이고 $T_q\mathbf{x} = \operatorname{span}((-2, 2, 0), (0, 0, 1))$이다. $(2, 2, 0)$은 $q$에서의 외적 $(2, 2, 0)$과의 내적이 $8$이므로 (3)에 의해 $T_q\mathbf{x}$에 없다. 따라서 두 접평면은 다르고, 접평면을 상의 점 $0_{\mathbb{R}^3}$에 붙일 수는 없다.
:::

## 확인 질문

:::check[아핀 접평면은 늘 원점을 지나는가?]
아니다. 원점을 지나는 것은 부분공간인 접평면 $T_p\mathbf{x}$이다. 아핀 접평면은 $\mathbf{x}(p)$를 지난다($w = 0_{\mathbb{R}^3}$). 예를 들어 매개 곡면의 예의 (2)의 평면 $c + p_1 a + p_2 b$에서 아핀 접평면은 $\{c + w : w \in \operatorname{span}(a, b)\}$로 상 전체와 같고, $c$를 $\operatorname{span}(a, b)$ 밖에 두면 원점을 지나지 않는다.
:::

:::check[매개 곡면의 예의 (5)의 원기둥에서 접평면은 무엇이고, $e_3$을 원소로 갖는가?]
외적이 $(-r\cos p_2, -r\sin p_2, 0)$이므로 (3)에 의해 $T_p\mathbf{x} = \{w : w_1 \cos p_2 + w_2 \sin p_2 = 0\}$이다. $e_3$은 $w_1 = w_2 = 0$이므로 원소이고, 실제로 $\partial_1 \mathbf{x}(p) = e_3$이다. (5)의 (i)에 의해 그래프 매개화의 접평면은 $e_3$을 원소로 갖지 않으므로, 원기둥의 이 매개화는 어떤 함수의 그래프 매개화도 아니다.
:::
