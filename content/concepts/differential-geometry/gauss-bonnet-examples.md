---
title: 좌표 직사각형의 가우스–보네 공식의 예
title_en: Examples of the Gauss–Bonnet Formula for Coordinate Rectangles
aliases: [회전면의 좌표 직사각형, 회전면의 가우스–보네 공식, examples of the Gauss-Bonnet formula for coordinate rectangles, Gauss-Bonnet formula on a surface of revolution]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "회전면의 좌표 직사각형에서 경선 쪽 두 변은 측지 곡률이 0 이고, 위선 쪽 두 변은 측지 곡률이 상수이며, 전체 측지 곡률과 가우스 곡률의 적분이 생성 곡선의 단위 접벡터의 첫 성분만으로 정해진다. 이것을 평면의 극좌표, 회전 원환면, 유사구에 적용한다. 원환면에서는 가우스 곡률에 넓이 요소를 곱한 것이 cos p₁ 이고, 유사구에서는 위선 쪽 변의 측지 곡률이 ∓1 이다."
requires: [real-function-space, interval, riemann-integral, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, rules-for-higher-derivatives-of-real-functions, k-times-continuously-differentiable-curve, regular-curve, partial-derivative, cosine-and-sine, derivatives-of-cosine-and-sine, periodicity-of-trigonometric-functions, hyperbolic-cosine-and-sine, examples-of-parametrized-surfaces, regular-parametrized-surface, first-fundamental-form, angle-and-orthogonal-parametrization, surface-of-revolution, curvatures-of-surface-of-revolution, gauss-and-mean-curvature, examples-of-gauss-curvature, normal-and-geodesic-curvature, geodesic-curvature-in-orthogonal-parametrization, total-geodesic-curvature, local-gauss-bonnet-for-coordinate-rectangles]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Exercises 2.4, 5, 6, p.75; 3.1 Holonomy and the Gauss-Bonnet Theorem, Example 1, p.81; Example 3, p.84; Corollary 1.11, p.88; Exercises 3.1, 1, 3, 9, 13, pp.89–90"
    checked: original
    note: "출처 3.1절의 Example 1(p.81)은 단위 구면의 위도원 u = u₀ 을 따라 φ₁₂ 를 구하고(Proposition 1.1 로도 다시 구한다), Example 3(p.84)은 그것과 Proposition 1.3 으로 κ_g = cot u₀ 를 얻어 구면 모자에서 Theorem 1.6 을 확인한다. 이 항목의 (1)은 그 계산을 회전면의 좌표 직사각형으로 옮긴 것이다. 연습문제 2.4.6(p.75)은 Proposition 4.4 꼴의 회전면에서 위선 u = u₀ 이 측지선인 것이 정확히 f′(u₀) = 0 일 때임을 확인하라고 한다. 이 항목의 (1)에서 위쪽 변의 측지 곡률이 0 인 것이 정확히 α₁′(b₁) = 0 일 때라는 것(확인 질문 '(1)에서 오른쪽 변의 측지 곡률이 0 인 것은 언제인가?')이 같은 대상의 측지 곡률 쪽 판이다. 연습문제 2.4.5(p.75)는 꼭지각이 2φ 인 원뿔 x(u, v) = (u tan φ cos v, u tan φ sin v, u) 의 원 u = u₀ 의 측지 곡률을 구하고 원뿔을 펼친 그림의 원의 곡률과 맞춰 보라고 하고, 연습문제 3.1.13(p.90)은 원뿔의 경계 원에서 ∫κ_g ds = 2π sin φ 를 보이라고 한다. 예시 '원뿔의 좌표 직사각형'은 φ = π/4 인 원뿔에서 같은 값을 얻는다. 연습문제 3.1.1(p.89)은 원환면 x(u, v) = ((a + b cos u) cos v, (a + b cos u) sin v, b sin u) 와 현수면의 위선 u = u₀ 둘레의 홀로노미를 구하게 한다. 연습문제 3.1.9(p.90)는 Example 8(2.2절, p.51)의 유사구 x(u, v) = (u − tanh u, sech u cos v, sech u sin v) 에서 원 u = u₀ 의 측지 곡률과 ∫κ_g ds 를 구하고, 가우스–보네 정리로 ∬K dA 를 구하라고 한다. 연습문제 3.1.3(p.89)은 Example 1(c)의 원환면의 가우스 곡률을 구해 Corollary 1.11(p.88, 경계 없는 콤팩트 곡면에서 ∬K dA = 2πχ)을 확인하라고 하며, 반례 '첫 항이 0 인데 가우스 곡률은 0 이 아닌 원환면의 띠'에서 b₂ − a₂ = 2π 로 두면 같은 원환면 전체의 첫 항 0 을 얻는다. 이 항목의 (4)는 같은 생성 곡선을 z축 둘레로 돌린 유사구에서 같은 양을 좌표 직사각형에 대해 계산한 것이다."
  - ref: petrunin-curves-and-surfaces
    loc: "17 Gauss–Bonnet formula, A Formulation, 17.1 Theorem, p.140, gauss-bonnet.tex:11–17; F General domains, 17.16 Exercise, p.148, gauss-bonnet.tex:481–538"
    checked: original
    note: "출처 17.1 Theorem 은 위상적 원판 Δ 에서 Ψ(∂Δ) + ∬_Δ K = 2π 를 진술한다(Ψ 는 출처의 전체 측지 곡률 기호이다). 이 항목은 그 식의 좌표 직사각형판(좌표 직사각형의 가우스–보네 공식의 (2))을 회전면에 적용한다. 출처 17.16 Exercise 는 원환면 전체의 가우스 곡률의 적분을 구하라고 한다. 반례 '첫 항이 0 인데 가우스 곡률은 0 이 아닌 원환면의 띠'에서 b₁ − a₁ = 2π, b₂ − a₂ = 2π 로 두면 매개변수 영역이 원환면 전체를 한 번 덮고, 첫 항이 0 이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]], $E_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 직교 매개화는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], 회전면 $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$과 생성 곡선은 [[surface-of-revolution|회전면]], 가우스 곡률 $K_{\mathbf{x}}$는 [[gauss-and-mean-curvature|가우스 곡률과 평균 곡률]], 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]], 전체 측지 곡률 $\operatorname{tgc}^{\mathbf{x}}[c]$는 [[total-geodesic-curvature|전체 측지 곡률]]의 것이다. 정칙 곡선과 $\alpha'$, 속력 $\lVert \alpha' \rVert$은 [[regular-curve|정칙 곡선과 단위 접벡터]], $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 것이다. $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]], $\cosh$, $\sinh$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 것이다.

아래에서 $a_1 < b_1$, $a_2 < b_2$는 실수이고 $T = \{p \in \mathbb{R}^2 : a_1 \le p_1 \le b_1,\ a_2 \le p_2 \le b_2\}$이다. $T$가 직교 매개화의 정의역에 포함될 때, $T$의 네 변 $\beta_1$, $\beta_2$, $\beta_3$, $\beta_4$는 [[local-gauss-bonnet-for-coordinate-rectangles|좌표 직사각형의 가우스–보네 공식]]의 것이다. 곧 $\beta_1$은 아래쪽 변 $p_2 = a_2$, $\beta_2$는 오른쪽 변 $p_1 = b_1$, $\beta_3$은 위쪽 변 $p_2 = b_2$, $\beta_4$는 왼쪽 변 $p_1 = a_1$을 지나고, 넷이 차례로 $T$의 경계를 시계 반대 방향으로 돈다.

1. (회전면) $I$가 구간이면서 $\mathbb{R}$의 열린집합이고, $\alpha : I \to \mathbb{R}^2$가 $3$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $\alpha_1(t) > 0$이라 하자. $\mathbf{x} = \mathbf{x}_\alpha$로 두고 $a_1, b_1 \in I$라 하자. 그러면 $T \subseteq U_I$이고, $\mathbf{x}$는 $3$번 연속미분가능한 직교 매개화이다. 네 변의 정의역의 모든 $t$에서
   $$
   \begin{aligned}
   \kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_1](t) &= \kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_3](t) = 0, \\
   \kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_2](t) &= \frac{\alpha_1'(b_1)}{\alpha_1(b_1)\,\lVert \alpha'(b_1) \rVert}, \\
   \kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_4](t) &= -\frac{\alpha_1'(a_1)}{\alpha_1(a_1)\,\lVert \alpha'(a_1) \rVert}
   \end{aligned}
   $$
   이고,
   $$
   \begin{aligned}
   \operatorname{tgc}^{\mathbf{x}}[\beta_1] &= \operatorname{tgc}^{\mathbf{x}}[\beta_3] = 0, \\
   \operatorname{tgc}^{\mathbf{x}}[\beta_2] &= (b_2 - a_2)\,\frac{\alpha_1'(b_1)}{\lVert \alpha'(b_1) \rVert}, \\
   \operatorname{tgc}^{\mathbf{x}}[\beta_4] &= -(b_2 - a_2)\,\frac{\alpha_1'(a_1)}{\lVert \alpha'(a_1) \rVert}
   \end{aligned}
   $$
   이며,
   $$
   \begin{aligned}
   &\int_T K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)}\,dp \\
   &\quad = (b_2 - a_2)\Bigl(\frac{\alpha_1'(a_1)}{\lVert \alpha'(a_1) \rVert} \\
   &\qquad - \frac{\alpha_1'(b_1)}{\lVert \alpha'(b_1) \rVert}\Bigr)
   \end{aligned}
   $$
   이다.
2. (평면의 극좌표) $I = \{t \in \mathbb{R} : t > 0\}$ 위의 $\alpha(t) = (t,\ 0)$의 회전면 $\mathbf{x} = \mathbf{x}_\alpha$, 곧 $\mathbf{x}(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ 0)$ ($p_1 > 0$)과 $0 < a_1$에 대하여, $E_{\mathbf{x}}(p) = 1$, $G_{\mathbf{x}}(p) = p_1^2$, $K_{\mathbf{x}}(p) = 0$이고, $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_2]$는 값이 $1/b_1$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_4]$는 값이 $-1/a_1$인 상수함수이며,
   $$
   \begin{aligned}
   \operatorname{tgc}^{\mathbf{x}}[\beta_2] &= b_2 - a_2, \\
   \operatorname{tgc}^{\mathbf{x}}[\beta_4] &= -(b_2 - a_2)
   \end{aligned}
   $$
   이다.
3. (회전 원환면) $0 < r < R$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (8)의 회전 원환면이라 하자. 그러면 모든 $p \in \mathbb{R}^2$에서 $K_{\mathbf{x}}(p)\sqrt{E_{\mathbf{x}}(p)G_{\mathbf{x}}(p)} = \cos p_1$이고, $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_2]$는 값이 $-\sin b_1/(R + r\cos b_1)$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_4]$는 값이 $\sin a_1/(R + r\cos a_1)$인 상수함수이며,
   $$
   \begin{aligned}
   &\operatorname{tgc}^{\mathbf{x}}[\beta_2] = -(b_2 - a_2)\sin b_1, \\
   &\operatorname{tgc}^{\mathbf{x}}[\beta_4] = (b_2 - a_2)\sin a_1, \\
   &\int_T K_{\mathbf{x}}\sqrt{E_{\mathbf{x}}G_{\mathbf{x}}} \\
   &\quad = (b_2 - a_2)(\sin b_1 - \sin a_1)
   \end{aligned}
   $$
   이다.
4. (유사구) $\mathbf{x}$가 [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (5)의 유사구, 곧 $I = \{t \in \mathbb{R} : t > 0\}$ 위의 $\alpha(t) = \bigl(1/\cosh t,\ t - \sinh t/\cosh t\bigr)$의 회전면이고 $0 < a_1$이라 하자. 그러면 $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_2]$는 값이 $-1$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[\beta_4]$는 값이 $1$인 상수함수이며,
   $$
   \begin{aligned}
   \operatorname{tgc}^{\mathbf{x}}[\beta_2] &= -\frac{b_2 - a_2}{\cosh b_1}, \\
   \operatorname{tgc}^{\mathbf{x}}[\beta_4] &= \frac{b_2 - a_2}{\cosh a_1}
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\int_T K_{\mathbf{x}}\sqrt{E_{\mathbf{x}}G_{\mathbf{x}}} \\
   &\quad = -(b_2 - a_2) \\
   &\qquad \cdot \Bigl(\frac{1}{\cosh a_1} - \frac{1}{\cosh b_1}\Bigr) \\
   &\quad < 0
   \end{aligned}
   $$
   이다.
:::

:::english
Let $T = [a_1, b_1] \times [a_2, b_2]$ and let $\beta_1, \dots, \beta_4$ be its four sides, traversed counterclockwise, as in the Gauss–Bonnet formula for coordinate rectangles.

1. For the surface of revolution $\mathbf{x}_\alpha$ of a $C^3$ regular profile curve $\alpha$ with $\alpha_1 > 0$ and $[a_1, b_1] \subseteq I$, the meridian sides have geodesic curvature $0$, the parallel sides have constant geodesic curvature $\alpha_1'(b_1)/(\alpha_1(b_1)\lVert\alpha'(b_1)\rVert)$ and $-\alpha_1'(a_1)/(\alpha_1(a_1)\lVert\alpha'(a_1)\rVert)$, the total geodesic curvatures are $0$, $(b_2 - a_2)\alpha_1'(b_1)/\lVert\alpha'(b_1)\rVert$, $0$, $-(b_2 - a_2)\alpha_1'(a_1)/\lVert\alpha'(a_1)\rVert$, and $\int_T K\sqrt{EG} = (b_2 - a_2)\bigl(\alpha_1'(a_1)/\lVert\alpha'(a_1)\rVert - \alpha_1'(b_1)/\lVert\alpha'(b_1)\rVert\bigr)$.
2. For the plane in polar coordinates, $K = 0$ and the outer and inner arcs have total geodesic curvature $\pm(b_2 - a_2)$.
3. For the torus of revolution, $K\sqrt{EG} = \cos p_1$ and $\int_T K\sqrt{EG} = (b_2 - a_2)(\sin b_1 - \sin a_1)$.
4. For the pseudosphere, the parallel sides have geodesic curvature $-1$ and $1$, and $\int_T K\sqrt{EG} = -(b_2 - a_2)(1/\cosh a_1 - 1/\cosh b_1) < 0$.
:::

## 직관

회전면에서는 매개변수 $p_2$가 회전각이므로 $E$와 $G$가 $p_1$에만 기댑니다. 그래서 경선(좌표 직사각형의 아래쪽과 위쪽 변)은 측지 곡률이 $0$이고, 측지 곡률이 생기는 곳은 위선 쪽 두 변뿐입니다. 위선은 반지름 $\alpha_1$인 원이므로 그 곡률은 $1/\alpha_1$이지만, 곡면 안에서 휘는 몫인 측지 곡률은 (오른쪽 변의 방향으로 돌 때) 그 곡률에 생성 곡선의 단위 접벡터의 첫 성분 $\alpha_1'/\lVert \alpha' \rVert$를 곱한 것입니다. 생성 곡선이 수평으로 지나가면(첫 성분이 $\pm 1$) 위선은 곡면 안에서 평면의 원처럼 휘고, 생성 곡선이 수직으로 지나가는 높이(첫 성분이 $0$)에서는 위선이 곡면 안에서 휘지 않습니다. 원기둥의 가로 원과 원환면의 바깥 적도·안쪽 적도가 그렇습니다.

위선 쪽 변의 길이는 $(b_2 - a_2)\alpha_1$이므로 전체 측지 곡률은 길이와 측지 곡률의 곱 $(b_2 - a_2)\,\alpha_1'/\lVert \alpha' \rVert$이고, 반지름 $\alpha_1$이 지워집니다. 가우스–보네 공식에 의해 가우스 곡률의 적분은 두 높이에서의 이 첫 성분의 차에 $b_2 - a_2$를 곱한 것입니다. 구면 좌표([[surface-of-revolution|회전면]]의 (5)의 (i))와 회전 원환면은 생성 곡선이 원이어서 첫 성분이 $-\sin t$로 같으므로, (1)에 넣으면 둘 다 첫 항이 $(b_2 - a_2)(\sin b_1 - \sin a_1)$입니다. 다만 구면 좌표에서는 $-\pi/2 < a_1 < b_1 < \pi/2$여서 이 값이 늘 양수이고, 원환면에서는 $p_1$이 실수 전체를 지나므로 음수도 될 수 있습니다.

## 증명

:::idea
회전면에서 $E$, $G$를 생성 곡선으로 쓰면 $\partial_2 E = 0$, $\partial_1 G = 2\alpha_1\alpha_1'$이다. 이것을 직교 매개화에서의 측지 곡률의 좌표 곡선 꼴과 좌표 직사각형의 가우스–보네 공식의 (1), (2)에 넣는다. (2)–(4)는 (1)에 생성 곡선을 넣는다.
:::

:::proof
아래에서 $\mathbf{x}$를 고정하고 $E$, $G$, $K$, $\kappa_{\mathrm{g}}$, $\operatorname{tgc}$의 아래첨자와 위첨자를 뺀다.

**(1)** [[surface-of-revolution|회전면]]의 (1)에서 $k = 3$으로 두면 $U_I = \{p : p_1 \in I\}$는 열린집합이고 $\mathbf{x}$는 $3$번 연속미분가능한 정칙 매개 곡면이다. $I$는 구간이고 $a_1, b_1 \in I$이므로 $[a_1, b_1] \subseteq I$이고, 따라서 $T \subseteq U_I$이다. [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에 의해 $\mathbf{x}$는 직교 매개화이고 $E(p) = \lVert \alpha'(p_1) \rVert^2$, $G(p) = \alpha_1(p_1)^2$이다.

$p \in U_I$를 잡는다. $t$에서의 값이 $E(p + te_2)$인 함수는 값이 $\lVert \alpha'(p_1) \rVert^2$인 상수함수이므로 [[partial-derivative|편도함수와 방향 미분계수]]의 정의에 의해 $\partial_2 E(p) = 0$이다. $t$에서의 값이 $G(p + te_1) = \alpha_1(p_1 + t)^2$인 함수는 [[chain-rule|연쇄 법칙]]과 [[derivative-rules|미분법의 규칙]]의 (4)에 의해 $0$에서 미분가능하고 그 미분계수는 $2\alpha_1(p_1)\alpha_1'(p_1)$이므로 $\partial_1 G(p) = 2\alpha_1(p_1)\alpha_1'(p_1)$이다. $\alpha$가 정칙이고 $\alpha_1 > 0$이므로 $\sqrt{E(p)G(p)} = \lVert \alpha'(p_1) \rVert\,\alpha_1(p_1) > 0$이다. 따라서 좌표 직사각형의 가우스–보네 공식의 $P$, $Q$는
$$
\begin{aligned}
P(p) &= \frac{\partial_2 E(p)}{2\sqrt{E(p)G(p)}} = 0, \\
Q(p) &= \frac{\partial_1 G(p)}{2\sqrt{E(p)G(p)}} = \frac{\alpha_1'(p_1)}{\lVert \alpha'(p_1) \rVert}
\end{aligned}
$$
이다.

*측지 곡률.* 네 변은 좌표 직사각형의 가우스–보네 공식의 (1)에 의해 $2$번 연속미분가능한 정칙 곡선이다. $\gamma_m = \mathbf{x} \circ \beta_m$으로 두면 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (5)에 의해 $\gamma_1'(t) = \partial_1 \mathbf{x}(\beta_1(t))$, $\gamma_3'(t) = -\partial_1 \mathbf{x}(\beta_3(t))$, $\gamma_2'(t) = \partial_2 \mathbf{x}(\beta_2(t))$, $\gamma_4'(t) = -\partial_2 \mathbf{x}(\beta_4(t))$이고, 회전면의 (1)에 의해 그 노름은 차례로 $\lVert \alpha'(t) \rVert$, $\lVert \alpha'(a_1 + b_1 - t) \rVert$, $\alpha_1(b_1)$, $\alpha_1(a_1)$로 모두 양수이다. $\beta_1(t) = (t, a_2)$, $\beta_3(t) = (-t + (a_1 + b_1), b_2)$, $\beta_2(t) = (b_1, t)$, $\beta_4(t) = (a_1, -t + (a_2 + b_2))$이므로 [[geodesic-curvature-in-orthogonal-parametrization|직교 매개화에서의 측지 곡률]]의 (5)의 (i)을 $\sigma = 1$과 $\sigma = -1$로, (ii)를 $\sigma = 1$과 $\sigma = -1$로 쓰면
$$
\begin{aligned}
\kappa_{\mathrm{g}}[\beta_1](t)\,\lVert \gamma_1'(t) \rVert &= -P(\beta_1(t)) = 0, \\
\kappa_{\mathrm{g}}[\beta_3](t)\,\lVert \gamma_3'(t) \rVert &= P(\beta_3(t)) = 0, \\
\kappa_{\mathrm{g}}[\beta_2](t)\,\alpha_1(b_1) &= Q(\beta_2(t)) \\
&= \frac{\alpha_1'(b_1)}{\lVert \alpha'(b_1) \rVert}, \\
\kappa_{\mathrm{g}}[\beta_4](t)\,\alpha_1(a_1) &= -Q(\beta_4(t)) \\
&= -\frac{\alpha_1'(a_1)}{\lVert \alpha'(a_1) \rVert}
\end{aligned}
$$
이다. 양수인 노름으로 나누면 첫째 식이다.

*전체 측지 곡률과 적분.* 좌표 직사각형의 가우스–보네 공식의 (1)에서 $P = 0$이므로 $\operatorname{tgc}[\beta_1] = \operatorname{tgc}[\beta_3] = 0$이다. $Q((b_1, t))$와 $Q((a_1, t))$는 $t$에 기대지 않으므로 [[riemann-integral|리만 적분]]의 (5)에 의해
$$
\begin{aligned}
\operatorname{tgc}[\beta_2] &= \int_{a_2}^{b_2} Q((b_1, t))\,dt \\
&= (b_2 - a_2)\frac{\alpha_1'(b_1)}{\lVert \alpha'(b_1) \rVert}, \\
\operatorname{tgc}[\beta_4] &= -\int_{a_2}^{b_2} Q((a_1, t))\,dt \\
&= -(b_2 - a_2)\frac{\alpha_1'(a_1)}{\lVert \alpha'(a_1) \rVert}
\end{aligned}
$$
이다. 같은 항목의 (2)에 의해 $\int_T K\sqrt{EG} = -\sum_{m=1}^{4}\operatorname{tgc}[\beta_m]$이고, 이것이 마지막 식이다.

**(2)** $\alpha$의 두 성분은 일차함수와 상수함수이므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하고, $\alpha'(t) = (1, 0)$이어서 정칙이며, $I$에서 $\alpha_1(t) = t > 0$이다. 따라서 (1)의 가정이 성립하고, $\alpha_1'(t)/\lVert \alpha'(t) \rVert = 1$이다. (1)에 의해 $E(p) = 1$, $G(p) = p_1^2$이고 측지 곡률과 전체 측지 곡률은 적힌 값이다. 또 $\alpha_2' = 0$이므로 [[curvatures-of-surface-of-revolution|회전면의 곡률]]의 머리말의 $\lambda_\alpha$가 $0$이고, 그 항목의 (3)에 의해 $K(p) = k_\alpha(p_1)\lambda_\alpha(p_1) = 0$이다.

**(3)** 회전면의 (5)의 (iv)에 의해 $\mathbf{x}$는 $I = \mathbb{R}$ 위의 $\alpha(t) = (R + r\cos t,\ r\sin t)$의 회전면이다. $\alpha$의 성분은 상수와 $\cos$, $\sin$의 상수배의 합이므로 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (2)와 실함수의 고계 도함수의 규칙의 (1)의 (iv), (2)에 의해 모든 $k$에서 $k$번 연속미분가능하다. $\alpha'(t) = (-r\sin t,\ r\cos t)$이고 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\lVert \alpha'(t) \rVert = r > 0$이며, 같은 (4)에 의해 $\alpha_1(t) = R + r\cos t \ge R - r > 0$이다. 따라서 (1)의 가정이 성립하고 $\alpha_1'(t)/\lVert \alpha'(t) \rVert = -\sin t$이다. (1)에 넣으면 측지 곡률, 전체 측지 곡률, 적분이 적힌 값이다. 또 회전면의 곡률의 (5)에 의해 $K(p) = \cos p_1/\bigl(r(R + r\cos p_1)\bigr)$이고 $\sqrt{E(p)G(p)} = \lVert \alpha'(p_1) \rVert\,\alpha_1(p_1) = r(R + r\cos p_1)$이므로 $K(p)\sqrt{E(p)G(p)} = \cos p_1$이다.

**(4)** 가우스 곡률의 예의 (5)에 의해 $\alpha$는 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고, 모든 $t \in I$에서 $\alpha_1(t) > 0$, $\lVert \alpha'(t) \rVert = \sinh t/\cosh t$이다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (i)과 (4), 미분법의 규칙의 (5)에 의해 $\alpha_1'(t) = -\sinh t/(\cosh t)^2$이고, 같은 (3)의 (ii)에 의해 $t > 0$에서 $\sinh t > 0$이므로
$$
\begin{gathered}
\frac{\alpha_1'(t)}{\lVert \alpha'(t) \rVert} = -\frac{1}{\cosh t}, \\
\frac{\alpha_1'(t)}{\alpha_1(t)\,\lVert \alpha'(t) \rVert} = -1
\end{gathered}
$$
이다. (1)에 넣으면 측지 곡률과 전체 측지 곡률, 적분의 식이 나온다. 마지막으로 $I$ 위에서 $\cosh' = \sinh > 0$이므로 [[derivative-and-monotonicity|도함수와 단조성]]의 (4)에 의해 $\cosh$는 $I$ 위에서 순증가이고, $0 < a_1 < b_1$이므로 $\cosh a_1 < \cosh b_1$, 곧 $1/\cosh a_1 - 1/\cosh b_1 > 0$이다. $b_2 - a_2 > 0$이므로 적분은 음수이다.
:::

## 예시와 반례

:::example[원뿔의 좌표 직사각형]
[[surface-of-revolution|회전면]]의 (5)의 (iii)의 원뿔, 곧 $I = \{t \in \mathbb{R} : t > 0\}$ 위의 $\alpha(t) = (t,\ t)$의 회전면을 봅니다. $\alpha$는 성분이 일차함수여서 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하고, $\lVert \alpha' \rVert = \sqrt{2}$, $\alpha_1' = 1$이므로 (1)에 의해 $0 < a_1$일 때 위선 쪽 변의 측지 곡률은 $1/(\sqrt{2}\,b_1)$과 $-1/(\sqrt{2}\,a_1)$이고, 전체 측지 곡률은 $(b_2 - a_2)/\sqrt{2}$와 $-(b_2 - a_2)/\sqrt{2}$입니다. 경선 쪽 두 변은 $0$이므로 넷의 합은 $0$이고, (1)의 적분도 $0$입니다. 이것은 [[examples-of-gauss-curvature|가우스 곡률의 예]]의 (4)에서 원뿔의 가우스 곡률이 늘 $0$인 것과 맞습니다. 반지름 $b_1$인 위선은 곡면 안에서 휘어 측지 곡률이 $0$이 아니지만, 그 몫을 반지름이 작은 위선이 반대 부호로 꼭 갚습니다. $b_2 - a_2 = 2\pi$이면 위쪽 원 한 바퀴의 전체 측지 곡률은 $2\pi/\sqrt{2} = \sqrt{2}\,\pi$입니다.
:::

:::counterexample[첫 항이 0 인데 가우스 곡률은 0 이 아닌 원환면의 띠]
(3)의 회전 원환면에서 $b_1 = a_1 + 2\pi$로 두면 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\cos b_1 = \cos a_1$, $\sin b_1 = \sin a_1$이므로 첫 항 $\int_T K\sqrt{EG}$는 $0$입니다. 그러나 $K(p) = \cos p_1/\bigl(r(R + r\cos p_1)\bigr)$는 $\cos p_1 > 0$인 점에서 양수, $\cos p_1 < 0$인 점에서 음수이고, 길이가 $2\pi$인 구간 $[a_1, a_1 + 2\pi]$에는 $2\pi$의 정수배인 수와 $\pi$에 $2\pi$의 정수배를 더한 수가 하나씩 있어 $T$에는 두 종류의 점이 다 있습니다. 첫 항이 $0$인 것은 가우스 곡률이 $0$이어서가 아니라 양수인 곳과 음수인 곳이 서로 지운 것입니다. 이때 $\mathbf{x} \circ \beta_2$와 $\mathbf{x} \circ \beta_4$는 같은 위선을 반대 방향으로 돌고, 전체 측지 곡률 $-(b_2 - a_2)\sin b_1$과 $(b_2 - a_2)\sin a_1$도 서로 지웁니다.
:::

## 확인 질문

:::check[(1)에서 오른쪽 변의 측지 곡률이 0 인 것은 언제인가?]
오른쪽 변 $\beta_2$는 매개변수 평면의 직선 $p_1 = b_1$ 위를 지나므로, 곡면에서는 $\alpha_1(b_1)$을 반지름으로 하는 위선 위를 돕니다. (1)에 의해 그 측지 곡률은 상수 $\alpha_1'(b_1)/(\alpha_1(b_1)\lVert \alpha'(b_1) \rVert)$이고, $\alpha_1(b_1) > 0$이므로 이것이 $0$인 것은 정확히 $\alpha_1'(b_1) = 0$, 곧 생성 곡선의 접벡터가 $b_1$에서 수직일 때입니다. 회전 원환면에서는 $\sin b_1 = 0$인 높이, 곧 바깥 적도와 안쪽 적도입니다. 유사구에서는 그런 높이가 없습니다.
:::

:::check[회전 원환면에서 바깥쪽 절반과 안쪽 절반의 첫 항은 각각 얼마인가?]
$a_2 = 0$, $b_2 = 2\pi$로 두고 (3)을 씁니다. 바깥쪽 절반 $a_1 = -\pi/2$, $b_1 = \pi/2$에서는 $2\pi(1 - (-1)) = 4\pi$이고, 안쪽 절반 $a_1 = \pi/2$, $b_1 = 3\pi/2$에서는 $2\pi(-1 - 1) = -4\pi$입니다. 두 경우 모두 위선 쪽 두 변은 맨 위의 원과 맨 아래의 원 위를 돌고, (3)에 의해 그 측지 곡률은 바깥쪽 절반에서 둘 다 $-1/R$, 안쪽 절반에서 둘 다 $1/R$로 $0$이 아닙니다.
:::
