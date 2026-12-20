---
title: 매개 곡면의 단위 법벡터
title_en: Unit Normals of Parametrized Surfaces
aliases: [단위 법벡터, 법벡터, unit normal, normal vector]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "정칙 매개 곡면 𝐱 의 점 p 에서의 단위 법벡터 ν_𝐱(p) 는 외적 ∂₁𝐱(p) × ∂₂𝐱(p) 를 그 노름으로 나눈 단위벡터이다. 접평면에 수직이고 접평면에 수직인 단위벡터는 ν_𝐱(p) 와 −ν_𝐱(p) 뿐이라는 것, ∂₁𝐱, ∂₂𝐱, ν_𝐱 가 ℝ³ 의 기저이고 그 행렬식이 양수라는 것, 𝐱 가 k번 연속미분가능하면 ν_𝐱 는 k − 1번 연속미분가능하고 그 편도함수가 접평면에 있다는 것, 제한·강체 운동·수배에서의 꼴, 그래프·평면·구면·원기둥·회전면의 단위 법벡터를 진술한다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, interval, linear-combination-and-span, linear-independence, dimension, dimension-of-subspace, orthogonal-complement, orthogonal-matrix, determinant, partial-derivative, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, rules-for-higher-derivatives-of-real-functions, cosine-and-sine, definition-of-pi, cross-product, rigid-motion-of-rn, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, tangent-plane-of-parametrized-surface]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, F Normal vector and orientation, p.88–89, first-order.tex:311–342; 9.10 Exercise, p.89, first-order.tex:344–347"
    checked: original
    note: "출처는 곡면 Σ 위의 연속 사상 ν 로 늘 ν(p) ⊥ T_p 이고 |ν(p)| = 1 인 것을 단위 법벡터장(normal field)이라 하고, 그런 ν 를 갖춘 곡면을 oriented 라 하며 'Each orientable surface admits two orientations: ν and −ν' 라고 적는다(p.88). 이어서 차트 s(u, v) 마다 ν = s_u × s_v / |s_u × s_v| 가 방향을 준다고 하고, s_u, s_v 가 일차독립이라 외적이 0 이 아니며 접평면에 수직이라는 것과 'Evidently' 연속이라는 것을 근거로 든다(p.88–89). 이 항목의 정의는 이 식을 매개 곡면 𝐱 에 둔 것이고, (1)과 (3)의 연속은 출처가 근거로 드는 두 사실을 이 사이트의 항목으로 증명한 것이다. 출처의 'two orientations' 는 곡면 위의 연속 단위 법벡터장에 관한 말이고, 이 항목의 (1)에서 접평면에 수직인 단위벡터가 ν_𝐱(p) 와 −ν_𝐱(p) 뿐이라는 것은 한 점에서의 단위벡터에 관한 것이다. 9.10 Exercise 는 단위 법벡터가 상수인 곡면이 평면 안에 있음을 보이게 한다. (5)의 (ii)는 그 거꾸로 쪽인, 평면의 매개화의 단위 법벡터가 상수라는 것이다."
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, unit normal, p.39; Example 4, Example 5, p.39; Example 1 (d), p.37; Exercises 2.1 의 5, p.42"
    checked: original
    note: "출처는 접평면에 수직인 단위벡터가 둘이라고 적고, 정칙 매개화 𝐱 에서 𝐱_u × 𝐱_v 가 𝐱_u, 𝐱_v 가 생성하는 평면에 수직인 0 이 아닌 벡터이므로 n = 𝐱_u × 𝐱_v / ‖𝐱_u × 𝐱_v‖ 로 두고 이것을 the unit normal of the parametrized surface 라 부른다(p.39). 이 항목의 정의는 이것과 같은 식이고, 출처의 n 을 이 항목은 ν_𝐱 로 쓴다. Example 4 는 원점이 중심인 단위구면의 단위 법벡터가 위치 벡터 자신이라는 것을 Example 1 (d)에서 이미 보았다고 적는다. Example 1 (d)(p.37)의 구면 좌표는 x(u, v) = (sin u cos v, sin u sin v, cos u), 0 < u < π 로 극에서 잰 각을 쓰고 𝐱_u × 𝐱_v = (sin u) x(u, v) 이다. 이 항목의 (5)의 (iv)는 적도에서 잰 각 p₁ 을 쓰는 매개 곡면의 예의 (4)이고, 그 단위 법벡터는 −𝐱(p)/r 로 안쪽을 향한다. Example 5 는 나선면의 n 을 (b sin v, −b cos v, u)/√(u² + b²) 로 계산한다. 이것은 매개 곡면의 예의 (7)의 외적을 노름으로 나눈 것이다. Exercises 2.1 의 5 는 모든 법선이 한 점을 지나면 곡면이 구면(의 일부)임을 보이게 한다. (5)의 (iii)은 그 거꾸로 쪽인, 위반구의 단위 법벡터가 위치 벡터의 수배라는 것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]]의 것이다. 외적 $\times$와 행렬 $[u \; v \; w]$는 [[cross-product|외적]], 직교 여공간 $S^\perp$는 [[orthogonal-complement|직교 여공간]], 생성 $\operatorname{span}$은 [[linear-combination-and-span|일차결합과 생성]]의 것이다. 사상 $U \to \mathbb{R}^3$의 편도함수 $\partial_j \nu(p)$는 [[partial-derivative|편도함수와 방향 미분계수]], $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이다.

**단위 법벡터.** $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이고 $p \in U$라 하자. $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \ne 0_{\mathbb{R}^3}$이므로
$$
\begin{aligned}
&\nu_{\mathbf{x}}(p) = \frac{1}{\lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert} \\
&\qquad \cdot \bigl(\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)\bigr)
\end{aligned}
$$
가 정해진다. $\nu_{\mathbf{x}}(p)$를 $\mathbf{x}$의 $p$에서의 **단위 법벡터**(unit normal)라 하고, $p$에서의 값이 $\nu_{\mathbf{x}}(p)$인 사상 $\nu_{\mathbf{x}} : U \to \mathbb{R}^3$도 $\mathbf{x}$의 단위 법벡터라 한다. 접평면처럼 단위 법벡터도 매개변수 영역의 점 $p$에 붙인다.

다음이 성립한다. 아래에서 $\mathbf{x} : U \to \mathbb{R}^3$은 정칙 매개 곡면이고 $p \in U$이다.

1. (접평면에 수직인 단위벡터) $\lVert \nu_{\mathbf{x}}(p) \rVert = 1$이고, $j \in \{1, 2\}$에서 $\langle \nu_{\mathbf{x}}(p), \partial_j \mathbf{x}(p) \rangle = 0$이다. 또
   $$
   \begin{gathered}
   T_p\mathbf{x} = \{\nu_{\mathbf{x}}(p)\}^\perp, \\
   (T_p\mathbf{x})^\perp = \operatorname{span}(\nu_{\mathbf{x}}(p))
   \end{gathered}
   $$
   이다. $u \in \mathbb{R}^3$이 $\lVert u \rVert = 1$이고 모든 $w \in T_p\mathbf{x}$에서 $\langle u, w \rangle = 0$인 것은 정확히 $u = \nu_{\mathbf{x}}(p)$이거나 $u = -\nu_{\mathbf{x}}(p)$일 때이다.
2. (기저와 행렬식) 길이 $3$인 열 $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p), \nu_{\mathbf{x}}(p)$는 $\mathbb{R}^3$의 기저이고
   $$
   \begin{aligned}
   &\det\,[\partial_1 \mathbf{x}(p) \;\; \partial_2 \mathbf{x}(p) \;\; \nu_{\mathbf{x}}(p)] \\
   &\quad = \lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert > 0
   \end{aligned}
   $$
   이다.
3. (미분 횟수) $k$가 자연수이고 $\mathbf{x}$가 $k$번 연속미분가능하다고 하자.
   - (i) $\nu_{\mathbf{x}} : U \to \mathbb{R}^3$은 $k - 1$번 연속미분가능하다. 특히 $\nu_{\mathbf{x}}$는 연속이고, $k \ge 2$이면 연속미분가능하다.
   - (ii) $k \ge 2$이면 모든 $q \in U$와 $j \in \{1, 2\}$에서 $\partial_j \nu_{\mathbf{x}}(q)$가 있고 $\langle \nu_{\mathbf{x}}(q), \partial_j \nu_{\mathbf{x}}(q) \rangle = 0$이다. 곧 $\partial_j \nu_{\mathbf{x}}(q) \in T_q\mathbf{x}$이다.
4. (제한, 강체 운동, 수배) $k$가 자연수이고 $\mathbf{x}$가 $k$번 연속미분가능하다고 하자. $\mathbf{x}|_V$, $f \circ \mathbf{x}$, $a\mathbf{x} + b$는 정칙 매개 곡면의 (3)의 사상이다.
   - (i) $V \subseteq U$가 열린집합이고 $q \in V$이면 $\nu_{\mathbf{x}|_V}(q) = \nu_{\mathbf{x}}(q)$이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이고 모든 $y$에서 $f(y) = Qy + c$이면 $\nu_{f \circ \mathbf{x}}(p) = (\det Q)\,Q\,\nu_{\mathbf{x}}(p)$이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면 $\nu_{a\mathbf{x} + b}(p) = \nu_{\mathbf{x}}(p)$이다.
5. (예) [[examples-of-parametrized-surfaces|매개 곡면의 예]]와 [[surface-of-revolution|회전면]]의 사상들에 대하여 다음이 성립한다($h$, $a$, $b$, $r$, $S$, $\alpha$, $\mathbf{x}_\alpha$는 그 항목들의 것이다).
   - (i) (1)의 그래프 매개화에서 $m(p) = \sqrt{1 + \partial_1 h(p)^2 + \partial_2 h(p)^2}$로 두면
     $$
     \begin{aligned}
     &\nu_{\mathbf{x}}(p) = \frac{1}{m(p)} \\
     &\qquad \cdot \bigl(-\partial_1 h(p), \\
     &\qquad\quad -\partial_2 h(p),\ 1\bigr)
     \end{aligned}
     $$
     이고, 그 셋째 성분 $1/m(p)$은 양수이다.
   - (ii) (2)의 평면에서 모든 $p$에 대하여 $\nu_{\mathbf{x}}(p) = \lVert a \times b \rVert^{-1}(a \times b)$이다.
   - (iii) (3)의 위반구에서 $\nu_{\mathbf{x}}(p) = r^{-1}\mathbf{x}(p)$이다.
   - (iv) (4)의 구면 좌표를 띠 $S$로 제한한 $\mathbf{x}|_S$에서 $\nu_{\mathbf{x}|_S}(p) = -r^{-1}\mathbf{x}(p)$이다.
   - (v) (5)의 원기둥에서 $\nu_{\mathbf{x}}(p) = (-\cos p_2,\ -\sin p_2,\ 0)$이다.
   - (vi) 회전면 $\mathbf{x}_\alpha$에서, $\alpha_1'$, $\alpha_2'$, $\alpha'$을 $p_1$에서의 값으로 두면
     $$
     \begin{aligned}
     &\nu_{\mathbf{x}_\alpha}(p) \\
     &\quad = \frac{1}{\lVert \alpha' \rVert} \\
     &\qquad \cdot \bigl(-\alpha_2' \cos p_2, \\
     &\qquad\quad -\alpha_2' \sin p_2, \\
     &\qquad\quad \alpha_1'\bigr)
     \end{aligned}
     $$
     이다.
:::

:::english
Let $U$ be an open subset of $\mathbb{R}^2$, let $\mathbf{x} : U \to \mathbb{R}^3$ be a regular parametrized surface, and let $p \in U$. The **unit normal** of $\mathbf{x}$ at $p$ is $\nu_{\mathbf{x}}(p) = \lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert^{-1}(\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p))$; the map $\nu_{\mathbf{x}} : U \to \mathbb{R}^3$ is also called the unit normal.

1. (Unit vectors perpendicular to the tangent plane) $\lVert \nu_{\mathbf{x}}(p) \rVert = 1$ and $\langle \nu_{\mathbf{x}}(p), \partial_j \mathbf{x}(p) \rangle = 0$. Moreover $T_p\mathbf{x} = \{\nu_{\mathbf{x}}(p)\}^\perp$ and $(T_p\mathbf{x})^\perp = \operatorname{span}(\nu_{\mathbf{x}}(p))$. A unit vector is perpendicular to $T_p\mathbf{x}$ exactly when it is $\nu_{\mathbf{x}}(p)$ or $-\nu_{\mathbf{x}}(p)$.
2. (Basis and determinant) $\partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p), \nu_{\mathbf{x}}(p)$ is a basis of $\mathbb{R}^3$, and $\det[\partial_1 \mathbf{x}(p) \; \partial_2 \mathbf{x}(p) \; \nu_{\mathbf{x}}(p)] = \lVert \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p) \rVert > 0$.
3. (Differentiability) If $\mathbf{x}$ is $k$ times continuously differentiable, then (i) $\nu_{\mathbf{x}}$ is $k - 1$ times continuously differentiable, in particular continuous, and continuously differentiable if $k \ge 2$; (ii) if $k \ge 2$, then $\partial_j \nu_{\mathbf{x}}(q)$ exists and $\langle \nu_{\mathbf{x}}(q), \partial_j \nu_{\mathbf{x}}(q) \rangle = 0$, so $\partial_j \nu_{\mathbf{x}}(q) \in T_q\mathbf{x}$.
4. (Restriction, rigid motions, multiples) $\nu_{\mathbf{x}|_V}(q) = \nu_{\mathbf{x}}(q)$; for a rigid motion $f(y) = Qy + c$, $\nu_{f \circ \mathbf{x}}(p) = (\det Q)\,Q\,\nu_{\mathbf{x}}(p)$; for $a \ne 0$, $\nu_{a\mathbf{x} + b}(p) = \nu_{\mathbf{x}}(p)$.
5. (Examples) For the graph of $h$, $\nu_{\mathbf{x}} = (1 + (\partial_1 h)^2 + (\partial_2 h)^2)^{-1/2}(-\partial_1 h, -\partial_2 h, 1)$; for the plane, $\lVert a \times b \rVert^{-1}(a \times b)$; for the upper hemisphere, $r^{-1}\mathbf{x}(p)$; for spherical coordinates on the strip $S$, $-r^{-1}\mathbf{x}(p)$; for the cylinder, $(-\cos p_2, -\sin p_2, 0)$; for a surface of revolution, $\lVert \alpha' \rVert^{-1}(-\alpha_2' \cos p_2, -\alpha_2' \sin p_2, \alpha_1')$.
:::

## 직관

접평면은 곡면에 바짝 붙은 판이고, 단위 법벡터는 그 판에 꽂힌 길이 $1$인 바늘입니다. 판에 수직인 방향은 위와 아래 둘뿐이므로 길이 $1$인 바늘도 둘뿐이고((1)), 매개화가 그중 하나를 고릅니다. 고르는 규칙은 "$\partial_1 \mathbf{x}$, $\partial_2 \mathbf{x}$, $\nu_{\mathbf{x}}$가 오른손 순서가 되게"이고, (2)의 행렬식이 양수라는 것이 그 말입니다.

같은 구면이라도 매개화에 따라 바늘이 바깥을 향하기도 하고 안쪽을 향하기도 합니다. (5)의 (iii)의 위반구는 바깥을, (iv)의 구면 좌표는 안쪽을 향합니다. 두 매개변수의 순서를 바꾸면 외적의 부호가 바뀌어 바늘이 뒤집힙니다.

(3)의 (ii)는 바늘의 길이가 늘 $1$이므로 바늘이 움직일 때 그 변화가 바늘 자신과 수직이라는 것입니다. 원 위를 도는 단위벡터의 속도가 그 벡터에 수직인 것과 같은 까닭입니다. 그래서 바늘의 변화는 늘 접평면 안에 있고, 뒤의 단원에서 이 변화로 곡면이 휘는 정도를 잽니다. (3)의 (ii)가 $\mathbf{x}$에 두 번 연속미분가능함을 요구하는 것은, 그 가정 아래에서 바늘이 미분가능하다는 것이 보장되기 때문입니다. $\mathbf{x}$를 한 번 미분해 외적을 만드는 데서 미분 횟수가 하나 줄어듭니다.

## 증명

:::idea
(1)은 외적이 두 인수에 수직이라는 것과 접평면의 (3)이다. (2)는 외적과 행렬식의 관계에 $\nu_{\mathbf{x}}$의 정의를 넣은 것이다. (3)의 (i)은 외적이 $k - 1$번 연속미분가능하고 노름의 역수가 그것의 매끄러운 함수라는 것이고, (ii)는 $\langle \nu_{\mathbf{x}}, \nu_{\mathbf{x}} \rangle$가 상수 $1$이라는 것을 편미분한 것이다.
:::

:::proof
아래에서 $n = \partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$로 쓴다. $n \ne 0_{\mathbb{R}^3}$이므로 [[standard-inner-product|표준내적]]의 (1)에 의해 $\lVert n \rVert > 0$이고, $\nu_{\mathbf{x}}(p) = \lVert n \rVert^{-1} n$이다.

**(1)** [[norm-in-inner-product-space|노름]]의 정의와 내적의 쌍선형성에 의해 $\lVert \nu_{\mathbf{x}}(p) \rVert^2 = \lVert n \rVert^{-2}\langle n, n \rangle = 1$이고, 노름은 $0$ 이상이므로 $\lVert \nu_{\mathbf{x}}(p) \rVert = 1$이다. [[cross-product|외적]]의 (3)에 의해 $\langle n, \partial_j \mathbf{x}(p) \rangle = 0$이므로 $\langle \nu_{\mathbf{x}}(p), \partial_j \mathbf{x}(p) \rangle = \lVert n \rVert^{-1} \cdot 0 = 0$이다.

$w \in \mathbb{R}^3$에서 $\langle w, \nu_{\mathbf{x}}(p) \rangle = \lVert n \rVert^{-1}\langle w, n \rangle$이므로 $\langle w, \nu_{\mathbf{x}}(p) \rangle = 0$인 것은 정확히 $\langle w, n \rangle = 0$일 때이다. 따라서 $\{\nu_{\mathbf{x}}(p)\}^\perp = \{n\}^\perp$이고, [[tangent-plane-of-parametrized-surface|접평면]]의 (3)에 의해 이것은 $T_p\mathbf{x}$이다. [[orthogonal-complement|직교 여공간]]의 (1)에 의해 $\{\nu_{\mathbf{x}}(p)\}^\perp = \operatorname{span}(\nu_{\mathbf{x}}(p))^\perp$이고, $\operatorname{span}(\nu_{\mathbf{x}}(p))$는 [[dimension-of-subspace|부분공간의 차원]]의 (4)에 의해 유한차원이므로 직교 여공간의 (5)에 의해 $(T_p\mathbf{x})^\perp = (\operatorname{span}(\nu_{\mathbf{x}}(p))^\perp)^\perp = \operatorname{span}(\nu_{\mathbf{x}}(p))$이다.

마지막 문장: $\lVert u \rVert = 1$이고 모든 $w \in T_p\mathbf{x}$에서 $\langle u, w \rangle = 0$이면 $u \in (T_p\mathbf{x})^\perp$이므로 $u = c\,\nu_{\mathbf{x}}(p)$인 실수 $c$가 있다. $1 = \langle u, u \rangle = c^2 \langle \nu_{\mathbf{x}}(p), \nu_{\mathbf{x}}(p) \rangle = c^2$이므로 $c = 1$이거나 $c = -1$이다. 거꾸로 $u = \pm\nu_{\mathbf{x}}(p)$이면 $\lVert u \rVert = 1$이고, $T_p\mathbf{x} = \{\nu_{\mathbf{x}}(p)\}^\perp$이므로 $w \in T_p\mathbf{x}$에서 $\langle u, w \rangle = \pm\langle w, \nu_{\mathbf{x}}(p) \rangle = 0$이다.

**(2)** 외적의 (2)에 의해 $\det\,[\partial_1 \mathbf{x}(p) \;\; \partial_2 \mathbf{x}(p) \;\; \nu_{\mathbf{x}}(p)] = \langle n, \nu_{\mathbf{x}}(p) \rangle = \lVert n \rVert^{-1}\langle n, n \rangle = \lVert n \rVert$이고 이것은 양수이다. 기저임을 보이자. 실수 $a$, $b$, $c$에 대하여 $a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p) + c\,\nu_{\mathbf{x}}(p) = 0_{\mathbb{R}^3}$이면, $\nu_{\mathbf{x}}(p)$와 내적해 (1)을 쓰면 $c = 0$이고, 그러면 정칙 매개 곡면의 (1)의 (가)에 의해 $a = b = 0$이다. 따라서 이 열은 [[linear-independence|일차독립]]이고, 부분공간의 차원의 (4)에 의해 그 생성의 차원은 $3$이다. [[dimension|차원]]의 (4)에 의해 $\dim \mathbb{R}^3 = 3$이므로 부분공간의 차원의 (5)에 의해 그 생성은 $\mathbb{R}^3$이다. 일차독립이고 $\mathbb{R}^3$을 생성하는 열은 기저이다(일차결합으로 쓰는 계수가 둘이면 그 차가 $0_{\mathbb{R}^3}$의 일차결합이 되어 일차독립에 의해 같다).

**(3)** (i) $p$에서의 값이 $\partial_1 \mathbf{x}(p) \times \partial_2 \mathbf{x}(p)$인 사상을 $N : U \to \mathbb{R}^3$이라 하자(이 증명 안에서만 쓰는 이름이다). 정칙 매개 곡면의 (2)의 (i)에 의해 $N$은 $k - 1$번 연속미분가능하다. $q$에서의 값이 $\langle N(q), N(q) \rangle = N_1(q)^2 + N_2(q)^2 + N_3(q)^2$인 함수 $\varphi : U \to \mathbb{R}$는 [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (2)에 의해 $k - 1$번 연속미분가능하고, 모든 $q$에서 $\varphi(q) > 0$이다. 구간 $(0, \infty)$ 위에서 $t$에서의 값이 $t^{-1/2}$인 실함수 $\theta$는 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)와 (6)(항등함수에 $s = -1/2$)에 의해 $k - 1$번 연속미분가능하다. 따라서 같은 규칙의 (6)에 의해 $\theta \circ \varphi$는 $k - 1$번 연속미분가능하고, $\nu_{\mathbf{x}} = (\theta \circ \varphi) N$이므로 사상의 규칙의 (2)에 의해 $\nu_{\mathbf{x}}$는 $k - 1$번 연속미분가능하다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (2)의 (iii)에 의해 $\nu_{\mathbf{x}}$는 연속이고, $k - 1 \ge 1$이면 연속미분가능하다.

(ii) $k \ge 2$이면 (i)에 의해 $\nu_{\mathbf{x}}$는 연속미분가능하므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 (1)에 의해 모든 $q \in U$와 $j$에서 $\partial_j \nu_{\mathbf{x}}(q)$가 있고, 그 성분은 $\partial_j (\nu_{\mathbf{x}})_i(q)$이다. (1)에 의해 함수 $(\nu_{\mathbf{x}})_1^2 + (\nu_{\mathbf{x}})_2^2 + (\nu_{\mathbf{x}})_3^2$는 값이 $1$인 상수함수이므로 그 $j$번째 편도함수는 $0$이다([[partial-derivative|편도함수와 방향 미분계수]]의 정의에서 선 위의 함수가 상수함수이다). 한편 편도함수의 (5)의 곱과 합의 규칙에 의해 그 편도함수는 $2\bigl((\nu_{\mathbf{x}})_1 \partial_j(\nu_{\mathbf{x}})_1 + (\nu_{\mathbf{x}})_2 \partial_j(\nu_{\mathbf{x}})_2 + (\nu_{\mathbf{x}})_3 \partial_j(\nu_{\mathbf{x}})_3\bigr)(q) = 2\langle \nu_{\mathbf{x}}(q), \partial_j \nu_{\mathbf{x}}(q) \rangle$이다. 따라서 $\langle \nu_{\mathbf{x}}(q), \partial_j \nu_{\mathbf{x}}(q) \rangle = 0$이고, (1)을 점 $q$에서 쓰면 $\partial_j \nu_{\mathbf{x}}(q) \in \{\nu_{\mathbf{x}}(q)\}^\perp = T_q\mathbf{x}$이다.

**(4)** (i) 정칙 매개 곡면의 (3)의 (i)에 의해 편도함수가 같으므로 외적과 그 노름이 같다.

(ii) 정칙 매개 곡면의 (3)의 (ii)에 의해 $f \circ \mathbf{x}$의 $p$에서의 두 편도함수의 외적은 $(\det Q)\,Q n$이다. [[orthogonal-matrix|직교행렬]]의 (5)에 의해 $\det Q$는 $1$이거나 $-1$이고, [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)에 의해 $\lVert Qn \rVert = \lVert n \rVert$이므로 그 노름은 $\lVert n \rVert$이다. 따라서 $\nu_{f \circ \mathbf{x}}(p) = \lVert n \rVert^{-1}(\det Q)\,Qn = (\det Q)\,Q\,\nu_{\mathbf{x}}(p)$이다.

(iii) 정칙 매개 곡면의 (3)의 (iii)에 의해 외적은 $a^2 n$이고 $a^2 > 0$이므로 그 노름은 $a^2\lVert n \rVert$이다. 따라서 $\nu_{a\mathbf{x} + b}(p) = (a^2\lVert n \rVert)^{-1}a^2 n = \nu_{\mathbf{x}}(p)$이다.

**(5)** 각 경우에 매개 곡면의 예와 회전면에서 계산된 외적을 그 노름으로 나눈다.

(i) 매개 곡면의 예의 (1)에 의해 외적은 $(-\partial_1 h(p), -\partial_2 h(p), 1)$이고 그 노름의 제곱은 $1 + \partial_1 h(p)^2 + \partial_2 h(p)^2$이다. 셋째 성분은 그 노름의 역수이므로 양수이다.

(ii) 매개 곡면의 예의 (2)에 의해 외적은 $p$와 무관하게 $a \times b$이다.

(iii) 매개 곡면의 예의 (3)에 의해 외적은 $h(p)^{-1}\mathbf{x}(p)$이고 $h(p) > 0$, $\lVert \mathbf{x}(p) \rVert = r$이므로 그 노름은 $h(p)^{-1}r$이다. 나누면 $r^{-1}\mathbf{x}(p)$이다.

(iv) 매개 곡면의 예의 (4)와 정칙 매개 곡면의 (3)의 (i)에 의해 $\mathbf{x}|_S$의 $p$에서의 외적은 $-r\cos p_1\,\mathbf{x}(p)$이다. $p \in S$이면 $|p_1| < \pi/2$이므로 [[definition-of-pi|원주율의 정의]]의 (2)의 (iii)에 의해 $\cos p_1 > 0$이고, $\lVert \mathbf{x}(p) \rVert = r$이므로 외적의 노름은 $r^2\cos p_1$이다. 나누면 $-r^{-1}\mathbf{x}(p)$이다.

(v) 매개 곡면의 예의 (5)에 의해 외적은 $(-r\cos p_2, -r\sin p_2, 0)$이고 그 노름은 $r$이다.

(vi) 회전면의 (1)에 의해 외적은 $\alpha_1(-\alpha_2'\cos p_2, -\alpha_2'\sin p_2, \alpha_1')$이고 그 노름은 $\alpha_1\lVert \alpha' \rVert$이며 $\alpha_1 > 0$이다. 나누면 보이려는 식이다. $\blacksquare$
:::

## 예시와 반례

:::example[나선면의 단위 법벡터]
매개 곡면의 예의 (7)의 나선면 $\mathbf{x}(p) = (p_1 \cos p_2, p_1 \sin p_2, bp_2)$에서 외적은 $(b\sin p_2, -b\cos p_2, p_1)$이고 그 노름은 $\sqrt{b^2 + p_1^2}$이므로
$$
\begin{aligned}
&\nu_{\mathbf{x}}(p) = \frac{1}{\sqrt{b^2 + p_1^2}} \\
&\qquad \cdot \bigl(b\sin p_2,\ -b\cos p_2,\ p_1\bigr)
\end{aligned}
$$
이다. $p_1 = 0$이면 셋째 성분이 $0$이어서 단위 법벡터가 수평이다. 셋째 성분의 절댓값 $|p_1|(b^2 + p_1^2)^{-1/2}$은 늘 $1$보다 작고, $|p_1| = |b|$에서 $1/\sqrt{2}$, $|p_1| = 3|b|$에서 $3/\sqrt{10}$이다. $p_2$를 고정하고 $p_1$을 움직여도 단위 법벡터는 늘 수평 벡터 $\partial_1 \mathbf{x}(p) = (\cos p_2, \sin p_2, 0)$에 수직이다(내적이 $b\sin p_2\cos p_2 - b\cos p_2\sin p_2 = 0$이다).
:::

:::counterexample[매개변수의 순서를 바꾸면 뒤집힌다]
$\mathbf{x}$가 $U$ 위의 정칙 매개 곡면이고 $\tilde{U} = \{(q_2, q_1) : q \in U\}$, $\tilde{\mathbf{x}}(q) = \mathbf{x}((q_2, q_1))$라 하자. 두 좌표를 바꾸는 사상은 거리를 지키는 전단사이므로 $\tilde{U}$도 열린집합이다. 편도함수의 정의에서 $\tilde{\mathbf{x}}$의 첫째 변수를 움직이는 것은 $\mathbf{x}$의 둘째 변수를 움직이는 것이므로 $\partial_1 \tilde{\mathbf{x}}(q) = \partial_2 \mathbf{x}((q_2, q_1))$, $\partial_2 \tilde{\mathbf{x}}(q) = \partial_1 \mathbf{x}((q_2, q_1))$이므로 외적의 (1)의 교대성에 의해 $\nu_{\tilde{\mathbf{x}}}(q) = -\nu_{\mathbf{x}}((q_2, q_1))$이다. 같은 점들을 그리는 두 매개화의 단위 법벡터가 반대일 수 있으므로, 단위 법벡터는 상의 점이 아니라 매개화가 정한다. 예를 들어 평면 $\mathbf{x}(p) = (p_1, p_2, 0)$의 단위 법벡터는 $(0, 0, 1)$이고, 순서를 바꾼 $\tilde{\mathbf{x}}(q) = (q_2, q_1, 0)$의 단위 법벡터는 $(0, 0, -1)$이다.
:::

## 확인 질문

:::check[(1)에서 접평면에 수직인 단위벡터가 둘뿐이라는 것은 어디서 차원을 쓰는가?]
$(T_p\mathbf{x})^\perp = \operatorname{span}(\nu_{\mathbf{x}}(p))$를 얻는 데서 쓴다. 이 등식은 $T_p\mathbf{x} = \{\nu_{\mathbf{x}}(p)\}^\perp$에 직교 여공간을 한 번 더 취한 것이고, 그 $T_p\mathbf{x} = \{n\}^\perp$은 접평면의 (3)에서 $\dim T_p\mathbf{x} = 2 = 3 - 1$로 얻었다. 수직인 벡터가 모두 한 직선 위에 있으므로 길이 $1$인 것은 둘뿐이다.
:::

:::check[$\mathbf{x}$가 연속미분가능하기만 하면 (3)의 (ii)를 말할 수 있는가?]
(3)의 (i)은 $k = 1$일 때 $\nu_{\mathbf{x}}$가 연속이라는 것만 준다. 편도함수 $\partial_j \nu_{\mathbf{x}}(q)$가 있다는 것을 보장하지 않으므로 (ii)는 $k \ge 2$에서만 진술한다.
:::
