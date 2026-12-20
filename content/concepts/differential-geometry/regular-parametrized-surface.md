---
title: 정칙 매개 곡면
title_en: Regular Parametrized Surfaces
aliases: [정칙 매개 곡면, 매개 곡면, 매개변수 영역, regular parametrized surface, regular parametrization, coordinate patch]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "ℝ² 의 열린집합 U 위의 연속미분가능한 사상 𝐱 : U → ℝ³ 이 모든 점에서 ∂₁𝐱 × ∂₂𝐱 ≠ 0 을 만족하면 정칙 매개 곡면이라 하고, k번 연속미분가능하면 k번 연속미분가능한 정칙 매개 곡면이라 한다. 단사는 요구하지 않는다. 이 조건이 두 편도함수의 일차독립, 전미분의 단사, 야코비 행렬의 계수 2 와 같다는 것, 외적이 0 이 아닌 점 전체가 열린집합이라는 것, 열린 부분집합으로의 제한·강체 운동·0 이 아닌 수배가 정칙을 지킨다는 것을 진술한다."
requires: [real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, continuity-in-metric-spaces, continuity-of-maps-into-rn, linear-independence, matrix, matrix-of-a-linear-map, rank-of-a-matrix, determinant, orthogonal-matrix, total-derivative, chain-rule-for-total-derivative, partial-derivative, jacobian-matrix, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, cross-product, rigid-motion-of-rn]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "8 Definitions, F Local parametrizations, p.78, surfaces-def.tex:118–124; B Smooth surfaces, p.76, surfaces-def.tex:16–25"
    checked: original
    note: "출처는 열린 영역 U ⊆ ℝ² 위의 매끄러운(smooth, 출처에서는 무한 번 미분가능) 사상 s 의 야코비 행렬이 최대 계수일 때 s 를 regular 라 하고, 이것이 s_u, s_v 가 모든 점에서 일차독립이라는 것, 곧 s_u × s_v ≠ 0 이라는 것과 같다고 적는다(p.78). 이 항목의 정칙 매개 곡면은 같은 조건을 연속미분가능한 사상에 둔 것이고, 미분 횟수는 'k번 연속미분가능한 정칙 매개 곡면'처럼 따로 적는다. 출처는 곡면을 ℝ³ 의 부분집합으로 정의하고(B Smooth surfaces, p.76: 각 점 근처에서 알맞은 좌표계의 매끄러운 함수의 그래프인 연결 집합) 국소 매개화를 그 부분집합으로의 사상으로 다룬다. 이 항목은 부분집합을 정의하지 않고 사상 𝐱 자체를 대상으로 하며, 단사를 요구하지 않는다. (1)의 네 조건이 같다는 것은 출처가 증명 없이 적는 동치를 이 사이트의 외적·계수 항목으로 증명한 것이다. 출처의 편도함수 s_u, s_v 는 이 항목에서 ∂₁𝐱, ∂₂𝐱 로 쓴다."
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, Definition (regular parametrization), p.35; 각주 1, p.35; Example 1 (a), p.35; 2.2 The Gauss Map and the Second Fundamental Form, Example 6, p.49"
    checked: original
    note: "출처는 부분집합 M ⊆ ℝ³ 의 regular parametrization 을 열린집합 U ⊆ ℝ² 위의 C³ 단사 함수 𝐱 : U → M 으로 𝐱_u × 𝐱_v ≠ 0 인 것으로 정의하고, 각주 1 에서 역함수 𝐱⁻¹ : 𝐱(U) → U 의 연속도 요구해야 하지만 이 과정에서는 다루지 않는다고 적는다. 이 항목은 미분 횟수를 k 로 두고(k ≥ 1) 단사와 역함수의 연속을 요구하지 않는다. 출처의 기호 𝐱 를 그대로 쓰고, 매개변수 평면의 점은 출처의 (u, v) 대신 굵지 않은 p, q 로 쓴다. 예시 '외적의 셋째 성분이 늘 1인 매개 곡면'의 사상 (p₁, p₂, p₁p₂) 는 출처 2.2절 Example 6(p.49)의 saddle surface (u, v, uv) 와 같고, 출처는 거기서 𝐱_u = (1, 0, v), 𝐱_v = (0, 1, u) 와 단위 법벡터를 계산한다. 그 외적의 셋째 성분이 1 이라는 것은 2.1절 Example 1 (a)(p.35)가 그래프 매개화 x(u, v) = (u, v, f(u, v)) 에서 x_u × x_v = (−f_u, −f_v, 1) 로 계산하는 것과 같은 발상이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$와 $\mathbb{R}^3$은 [[real-function-space|실숫값 함수의 공간]]의 것이고, $p \in \mathbb{R}^2$의 $1$, $2$에서의 값을 $p_1$, $p_2$로 쓴다. 두 공간에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|ℝⁿ 의 유클리드 거리]]를 주고, 열린집합은 [[open-set-in-metric-space]]의 것이다. 전미분 $D\mathbf{x}(p)$는 [[total-derivative|전미분]], 편도함수 $\partial_j \mathbf{x}(p) \in \mathbb{R}^3$은 [[partial-derivative|편도함수와 방향 미분계수]], 야코비 행렬 $[D\mathbf{x}(p)]$는 [[jacobian-matrix|야코비 행렬]], 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]], $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. 외적 $\times$와 행렬 $[u \; v \; w]$는 [[cross-product|외적]], 강체 운동은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]], 계수 $\operatorname{rank}$는 [[rank-of-a-matrix|행렬의 계수]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

**정칙 매개 곡면.** 연속미분가능한 사상 $\mathbf{x} : U \to \mathbb{R}^3$이 모든 $p \in U$에서
$$
\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \ne 0_{\mathbb{R}^3}
$$
을 만족할 때 $\mathbf{x}$를 $U$ 위의 **정칙 매개 곡면**(regular parametrized surface)이라 하고, $U$를 $\mathbf{x}$의 **매개변수 영역**이라 한다. $k$가 자연수이고 $\mathbf{x}$가 $k$번 연속미분가능한 정칙 매개 곡면이면 "$k$번 연속미분가능한 정칙 매개 곡면"이라 한다. $\mathbf{x}$가 단사일 것은 요구하지 않는다. 매개 곡면의 이름은 굵은 글자 $\mathbf{x}$, $\tilde{\mathbf{x}}$로, 매개변수 영역의 점은 굵지 않은 글자 $p$, $q$로 쓴다. "정칙"은 이 강의에서 "정칙 곡선"과 "정칙 매개 곡면"이라는 이름 안에서만 쓴다.

다음이 성립한다. 아래에서 $k$는 자연수이다.

1. (같은 조건) $\mathbf{x} : U \to \mathbb{R}^3$이 $p \in U$에서 미분가능하다고 하자. 다음 넷은 서로 같다.
   - (가) 길이 $2$인 열 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$가 [[linear-independence|일차독립]]이다.
   - (나) $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \ne 0_{\mathbb{R}^3}$이다.
   - (다) 전미분 $D\mathbf{x}(p) : \mathbb{R}^2 \to \mathbb{R}^3$이 단사이다.
   - (라) $3 \times 2$ 행렬 $[D\mathbf{x}(p)]$의 계수가 $2$이다.

   이 조건이 성립하면 $w = \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$로 둘 때
   $$
   \begin{aligned}
   &\det\,[\partial_1 \mathbf{x}(p) \;\; \partial_2 \mathbf{x}(p) \;\; w] \\
   &\quad = \lVert w \rVert^2 > 0
   \end{aligned}
   $$
   이다. 따라서 연속미분가능한 $\mathbf{x}$가 정칙 매개 곡면인 것은 정확히 모든 $p \in U$에서 (가)–(라) 가운데 하나(따라서 모두)가 성립할 때이다.
2. (외적의 연속과 열린 조건) $\mathbf{x} : U \to \mathbb{R}^3$이 연속미분가능하다고 하자.
   - (i) $p$에서의 값이 $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$인 사상 $U \to \mathbb{R}^3$은 연속이다. $\mathbf{x}$가 $k$번 연속미분가능하면 이 사상은 $k - 1$번 연속미분가능하다.
   - (ii) 집합 $U_0 = \{p \in U : \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \ne 0_{\mathbb{R}^3}\}$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x}$를 $U_0$으로 제한한 사상 $\mathbf{x}|_{U_0}$은 $U_0$ 위의 정칙 매개 곡면이다. $\mathbf{x}$가 $k$번 연속미분가능하면 $\mathbf{x}|_{U_0}$은 $k$번 연속미분가능한 정칙 매개 곡면이다.
3. (제한, 강체 운동, 수배) $\mathbf{x} : U \to \mathbb{R}^3$이 $k$번 연속미분가능한 정칙 매개 곡면이고 $p \in U$라 하자.
   - (i) $V \subseteq U$가 열린집합이면 $\mathbf{x}|_V$는 $V$ 위의 $k$번 연속미분가능한 정칙 매개 곡면이고, 모든 $q \in V$와 $j \in \{1, 2\}$에서 $\partial_j(\mathbf{x}|_V)(q) = \partial_j \mathbf{x}(q)$이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이고 모든 $y$에서 $f(y) = Qy + c$이면 $f \circ \mathbf{x} : U \to \mathbb{R}^3$은 $k$번 연속미분가능한 정칙 매개 곡면이고, $j \in \{1, 2\}$에서 $\partial_j(f \circ \mathbf{x})(p) = Q\,\partial_j \mathbf{x}(p)$이며
     $$
     \begin{aligned}
     &\partial_1 (f \circ \mathbf{x})(p) \\
     &\quad \times \partial_2 (f \circ \mathbf{x})(p) \\
     &\quad = (\det Q)\,Q\bigl(\partial_1 \mathbf{x}(p) \\
     &\qquad \times \partial_2 \mathbf{x}(p)\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면, $q$에서의 값이 $a\mathbf{x}(q) + b$인 사상 $a\mathbf{x} + b : U \to \mathbb{R}^3$은 $k$번 연속미분가능한 정칙 매개 곡면이고, $j \in \{1, 2\}$에서 $\partial_j(a\mathbf{x} + b)(p) = a\,\partial_j \mathbf{x}(p)$이며 두 편도함수의 외적은 $a^2\bigl(\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)\bigr)$이다.
:::

:::english
$\mathbb{R}^2$ and $\mathbb{R}^3$ carry the standard inner product, norm and metric; $U \subseteq \mathbb{R}^2$ is open.

**Regular parametrized surfaces.** A continuously differentiable map $\mathbf{x} : U \to \mathbb{R}^3$ with $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \ne 0$ for every $p \in U$ is a **regular parametrized surface** on $U$, and $U$ is its **parameter domain**. If moreover $\mathbf{x}$ is $k$ times continuously differentiable ($k \ge 1$), it is a $k$ times continuously differentiable regular parametrized surface. Injectivity is not required. Surfaces are named by bold letters, points of the parameter domain by plain letters $p$, $q$. "Regular" is used in this course only within the names "regular curve" and "regular parametrized surface".

1. (Equivalent conditions) If $\mathbf{x}$ is differentiable at $p$, the following are equivalent: $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p)$ are linearly independent; their cross product is nonzero; $D\mathbf{x}(p)$ is injective; the $3 \times 2$ matrix $[D\mathbf{x}(p)]$ has rank $2$. In that case $\det[\partial_1 \mathbf{x}(p) \; \partial_2 \mathbf{x}(p) \; \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)] = \lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert^2 > 0$.
2. (Continuity and openness) If $\mathbf{x}$ is continuously differentiable, the map whose value at $p$ is $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$ is continuous, and $k - 1$ times continuously differentiable when $\mathbf{x}$ is $k$ times. The set $U_0$ where it is nonzero is open, and $\mathbf{x}|_{U_0}$ is a regular parametrized surface of the same order.
3. (Restriction, rigid motions, scaling) For a $k$ times continuously differentiable regular parametrized surface $\mathbf{x}$: its restriction to an open $V \subseteq U$ is one, with the same partial derivatives; for a rigid motion $f(y) = Qy + c$, $f \circ \mathbf{x}$ is one with $\partial_j(f \circ \mathbf{x}) = Q\,\partial_j \mathbf{x}$ and cross product $(\det Q)\,Q(\partial_1 \mathbf{x} \times \partial_2 \mathbf{x})$; for real $a \ne 0$ and $b \in \mathbb{R}^3$, $a\mathbf{x} + b$ is one with partial derivatives $a\,\partial_j \mathbf{x}$ and cross product $a^2(\partial_1 \mathbf{x} \times \partial_2 \mathbf{x})$.
:::

## 직관

종이 한 장의 점에 좌표 $(p_1, p_2)$를 매기고, 그 종이를 구부려 공간에 놓는다고 생각해 봅시다. 좌표 $p$의 점이 놓인 자리가 $\mathbf{x}(p)$입니다. $\partial_1 \mathbf{x}(p)$와 $\partial_2 \mathbf{x}(p)$는 종이 위의 두 좌표 방향으로 조금 움직일 때 공간의 점이 움직이는 속도입니다.

정칙이라는 조건은 이 두 속도가 한 직선 위에 눕지 않는다는 것, 곧 종이가 그 점에서 구겨지거나 접혀 한 방향이 사라지지 않는다는 것입니다. 두 벡터가 일차독립인지는 외적이 $0$이 아닌지로 한 번에 알 수 있습니다. 비유가 맞지 않는 곳도 있습니다. 종이와 달리 매개 곡면은 자기 자신을 지나가도 되고(단사를 요구하지 않는다), 같은 자리를 여러 번 덮어도 됩니다. 정칙은 점마다의 조건이어서, 한 점에서 성립하면 그 근처에서도 성립합니다((2)).

## 증명

:::idea
(1)은 외적의 (5)와 계수의 (2)를 야코비 행렬의 열에 쓴 것이다. (2)는 외적의 성분이 편도함수의 성분의 곱의 차라는 것과 연속의 $\varepsilon$–$\delta$ 판정에서, (3)은 연쇄법칙과 외적의 (6), (1)에서 나온다.
:::

:::proof
**(1).** [[jacobian-matrix|야코비 행렬]]의 (2)에 의해 $[D\mathbf{x}(p)]$의 $j$번째 열은 $\partial_j \mathbf{x}(p)$이다. (가)와 (나)가 같다는 것은 [[cross-product|외적]]의 (5)이다. [[rank-of-a-matrix|행렬의 계수]]의 (2)를 $A = [D\mathbf{x}(p)]$에 쓰면, (라)는 (가)와 같고 또 $T_A$가 단사라는 것과 같다. [[matrix-of-a-linear-map|선형사상의 행렬]]의 (1)에 의해 $T_A = D\mathbf{x}(p)$이므로 (라)는 (다)와 같다. 행렬식의 식은 (가)가 성립할 때의 외적의 (5)이다. 마지막 문장은 정칙 매개 곡면의 정의와 앞의 동치이다.

**(2).** 이 증명에서 $w(p) = \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$로 쓴다(이 증명 안에서만 쓰는 글자이다). $\partial_j \mathbf{x}(p)$의 $i$번째 성분을 $a_{i,j}(p)$로 쓰면, [[partial-derivative|편도함수와 방향 미분계수]]의 사상의 편도함수의 정의에 의해 $a_{i,j}(p) = \partial_j \mathbf{x}_i(p)$이다. 여기서 $\mathbf{x}_i$는 $\mathbf{x}$의 $i$번째 성분 함수이다. 외적의 정의에 의해, $(j, s, t)$가 $(1, 2, 3)$, $(2, 3, 1)$, $(3, 1, 2)$ 가운데 하나이면 $w$의 $j$번째 성분 함수는 $a_{s,1}a_{t,2} - a_{t,1}a_{s,2}$이다.

(i) [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)의 (나)에 의해 모든 $a_{i,j} = \partial_j \mathbf{x}_i : U \to \mathbb{R}$는 연속이다. [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (2)에 의해 실숫값 함수의 곱과 합(차는 $-1$배인 상수함수와의 곱을 더한 것)은 연속이므로 $w$의 성분 함수는 모두 연속이고, 같은 항목의 (1)에 의해 $w$는 연속이다. $\mathbf{x}$가 $k$번 연속미분가능하면 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 정의(사상은 성분마다)와 (2)의 (i)에 의해 모든 $a_{i,j}$는 $k - 1$번 연속미분가능하고, [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)에 의해 $w$의 성분 함수는 $k - 1$번 연속미분가능하므로 $w$는 $k - 1$번 연속미분가능하다.

(ii) $p \in U_0$이라 하자. $\varepsilon = \lVert w(p) \rVert$는 [[norm-in-inner-product-space|노름]]의 (1)에 의해 양수이다. (i)과 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 양수 $\delta$가 있어 $\lVert q - p \rVert < \delta$인 모든 $q \in U$에서 $\lVert w(q) - w(p) \rVert < \varepsilon$이다. $U$가 열린집합이므로 $B(p, \rho) \subseteq U$인 양수 $\rho$가 있다([[open-set-in-metric-space]]의 정의, [[open-ball]]). $r$을 $\delta$와 $\rho$ 가운데 작은 쪽(같으면 그 값)으로 두고 $q \in B(p, r)$이라 하자. 그러면 $q \in U$이고, $w(q) = 0_{\mathbb{R}^3}$이면 $\lVert w(q) - w(p) \rVert = \lVert w(p) \rVert = \varepsilon$이어서 앞의 부등식에 어긋나므로 $w(q) \ne 0_{\mathbb{R}^3}$, 곧 $q \in U_0$이다. 따라서 $B(p, r) \subseteq U_0$이고 $U_0$은 열린집합이다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (3)에 의해 $\mathbf{x}|_{U_0}$은 $\mathbf{x}$와 같은 차수로 연속미분가능하고, 편도함수의 (1)의 (iii)에 의해 $\partial_j(\mathbf{x}|_{U_0})(q) = \partial_j \mathbf{x}(q)$이므로 $U_0$의 정의에 의해 정칙이다. $\mathbf{x}$가 연속미분가능한 것만 가정할 때는 같은 (3)을 $k = 1$로 쓰고 같은 항목의 (1)의 (ii)를 쓴다.

**(3).** (i) (2)의 (ii)의 마지막 두 문장과 같은 근거이다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (3)과 편도함수의 (1)의 (iii)에 의해 $\mathbf{x}|_V$는 $k$번 연속미분가능하고 편도함수가 같으므로 정칙이다.

(ii) $f$는 $y$에서의 값이 $Qy + c$인 사상이므로 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1)에 의해 모든 차수로 연속미분가능하고, 같은 항목의 (5)에 의해 $f \circ \mathbf{x}$는 $k$번 연속미분가능하다. [[total-derivative|전미분]]의 (3)에 의해 $f$는 모든 점에서 미분가능하고 그 전미분은 $T_Q$이다($y$에서의 값이 $Qy$인 선형사상). [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)에 의해 $\mathbf{x}$는 연속미분가능하므로 $p$에서 미분가능하고, [[chain-rule-for-total-derivative|전미분의 연쇄법칙]]의 (1)에 의해 $D(f \circ \mathbf{x})(p) = T_Q \circ D\mathbf{x}(p)$이다. [[jacobian-matrix|야코비 행렬]]의 (1)에 의해
$$
\begin{aligned}
\partial_j (f \circ \mathbf{x})(p) &= D(f \circ \mathbf{x})(p)e_j \\
&= Q\bigl(D\mathbf{x}(p)e_j\bigr) \\
&= Q\,\partial_j \mathbf{x}(p)
\end{aligned}
$$
이다. 강체 운동의 정의에서 $Q$는 직교행렬이므로 외적의 (6)에 의해 $Q\partial_1 \mathbf{x}(p) \times Q\partial_2 \mathbf{x}(p) = (\det Q)\,Q(\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p))$이다. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)에 의해 $\lVert Qz \rVert = \lVert z \rVert$이고 [[orthogonal-matrix|직교행렬]]의 (5)에 의해 $\det Q$는 $1$이거나 $-1$이므로, 이 벡터의 노름은 $\lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert > 0$이다. 따라서 $f \circ \mathbf{x}$는 정칙이다.

(iii) $y$에서의 값이 $ay + b$인 사상 $\mathbb{R}^3 \to \mathbb{R}^3$은 $y$에서의 값이 $ay$인 선형사상 $T_{aI_3}$에 $b$를 더한 아핀 사상이므로, (ii)와 같은 근거로 $a\mathbf{x} + b$는 $k$번 연속미분가능하고 $\partial_j(a\mathbf{x} + b)(p) = a\,\partial_j \mathbf{x}(p)$이다. 외적의 (1)의 (i)을 두 번 쓰면 $a\partial_1 \mathbf{x}(p) \times a\partial_2 \mathbf{x}(p) = a^2(\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p))$이고, $a^2 \ne 0$이므로 이것은 $0_{\mathbb{R}^3}$이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[외적의 셋째 성분이 늘 1인 매개 곡면]
$\mathbf{x}(p) = (p_1,\ p_2,\ p_1 p_2)$로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$의 편도함수는 $\partial_1 \mathbf{x}(p) = (1, 0, p_2)$, $\partial_2 \mathbf{x}(p) = (0, 1, p_1)$이고
$$
\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) = (-p_2,\ -p_1,\ 1)
$$
이다. 셋째 성분이 늘 $1$이므로 $\mathbf{x}$는 $\mathbb{R}^2$ 위의 정칙 매개 곡면이고, 성분 함수가 좌표 함수의 곱이므로 모든 $k$에서 $k$번 연속미분가능하다. (1)의 행렬식은 $p_1^2 + p_2^2 + 1$이다.
:::

:::counterexample[한 직선 위로 접히는 사상]
$\mathbf{x}(p) = (p_1 + p_2,\ (p_1 + p_2)^2,\ 0)$으로 정한 $\mathbf{x} : \mathbb{R}^2 \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능하지만, 모든 $p$에서 $\partial_1 \mathbf{x}(p) = \partial_2 \mathbf{x}(p) = (1,\ 2(p_1 + p_2),\ 0)$이므로 외적이 $0_{\mathbb{R}^3}$이고 어느 점에서도 정칙이 아니다. 상은 곡면이 아니라 포물선 $\{(t, t^2, 0) : t \in \mathbb{R}\}$이다. (1)의 (다)로 보면 $D\mathbf{x}(p)$는 $(1, -1)$을 $0_{\mathbb{R}^3}$으로 보내므로 단사가 아니다.
:::

:::counterexample[평면 위의 점을 그리지만 정칙이 아닌 사상]
$\mathbf{z}(p) = (p_1,\ p_2^3,\ 0)$으로 정한 $\mathbf{z} : \mathbb{R}^2 \to \mathbb{R}^3$은 모든 $k$에서 $k$번 연속미분가능하고 $\partial_1 \mathbf{z}(p) = (1, 0, 0)$, $\partial_2 \mathbf{z}(p) = (0, 3p_2^2, 0)$이므로 외적은 $(0, 0, 3p_2^2)$이다. 따라서 $\mathbf{z}$는 $p_2 = 0$인 점에서 정칙이 아니다. 그런데 $\mathbf{z}$의 값은 모두 정칙 매개 곡면 $\mathbf{y}(q) = (q_1, q_2, 0)$의 상인 평면 $\{y \in \mathbb{R}^3 : y_3 = 0\}$ 안에 있고, $\mathbf{z}(p) = \mathbf{y}((p_1, p_2^3))$이다. 정칙은 상이 아니라 사상의 성질이다. (2)의 (ii)의 $U_0$은 $\{p \in \mathbb{R}^2 : p_2 \ne 0\}$이다.
:::

## 확인 질문

:::check[$U$가 서로 만나지 않는 두 열린 원판의 합집합이어도 정칙 매개 곡면을 정할 수 있는가?]
그렇다. 정의는 $U$가 열린집합이기만 하면 되고 연결을 요구하지 않는다. 예를 들어 $U = B((0, 0), 1) \cup B((3, 0), 1)$이면 $\mathbf{x}(p) = (p_1, p_2, 0)$은 $U$ 위의 정칙 매개 곡면이다(외적이 늘 $(0, 0, 1)$이다).
:::

:::check[(3)의 (iii)에서 $a = 0$이면 무엇이 깨지는가?]
$0\mathbf{x} + b$는 값이 늘 $b$인 상수 사상이고 편도함수가 모두 $0_{\mathbb{R}^3}$이므로 외적이 $0_{\mathbb{R}^3}$이다. 정칙 매개 곡면이 아니다.
:::
