---
title: 법곡률과 측지 곡률
title_en: Normal Curvature and Geodesic Curvature
aliases: [법곡률, 측지 곡률, normal curvature, geodesic curvature, 곡면 위 곡선의 법곡률, 곡면 위 곡선의 측지 곡률]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 위의 두 번 연속미분가능한 정칙 곡선에서, 가속도의 곡면 바늘 쪽 성분과 접평면 안에서 진행 방향에 수직인 쪽 성분을 속력의 제곱으로 나눈 것을 법곡률과 측지 곡률이라 한다. 일반 속력으로 정의하며, 단위 속력이면 가속도가 측지 곡률과 법곡률을 계수로 다르부 틀의 뒤 두 벡터로 나뉜다. 두 곡률의 제곱의 합은 곡선의 곡률의 제곱이다. 가속도의 좌표 꼴, 다시 매기기·매개변수 바꾸기·강체 운동에서 두 곡률이 바뀌는 방식도 적는다."
requires: [real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, inner-product-space, orthonormal-basis, orthogonal-complement, determinant, interval, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, rules-for-higher-derivatives-of-real-functions, regular-curve, regular-reparametrization, curvature-of-a-curve, signed-curvature, cross-product, rigid-motion-of-rn, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, k-times-continuously-differentiable, jacobian-matrix, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, curve-on-a-parametrized-surface, change-of-parameters-of-a-surface, second-fundamental-form, darboux-frame]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Figure 4.3 아래의 분해식과 그 뒤 문단, p.70–71; Example 1, p.67; 2.4 Exercises, 연습문제 2, 3, p.75; Example 5, p.71; 3.3 Exercises, 연습문제 2, p.105; 2.2 The Gauss Map and the Second Fundamental Form, Proposition 2.5 앞 문단, p.51"
    checked: original
    note: "출처는 호의 길이로 매개화된 곡선 α 의 곡률 벡터를 다르부 틀로 κN = (κN·(n × T))(n × T) + (κN·n)n 으로 나누고, 둘째 계수를 κ_n, 첫째 계수를 κ_g 라 한 뒤(p.70) 'κ_g gives the tangential component of the curvature vector and is called the geodesic curvature' 라고 적는다(p.71). 법곡률은 p.51 에서 II_P(V, V) = κN·n 으로 먼저 정의되어 있다. 단위 속력에서는 γ″ = κN 이므로 이 항목의 정의가 출처의 것과 같다((1)의 (iii)). 출처는 κ = 0 인 점에서 'the principal normal is not defined, and we really should write α″ in the place of N' 이라고 괄호로 적는다. 이 항목은 처음부터 γ″ 으로 정의하고 속력을 1 로 두지 않는다. (3)은 연습문제 2.4.2('Prove that κ² = κ_g² + κ_n²')와 같다. 연습문제 2.4.3 은 호의 길이로 매개화되지 않은 곡선의 속도 벡터가 평행인 것이 정확히 κ_g = 0 이고 υ′ = 0 일 때임을 보이라고 한다. (1)의 (ii)가 속도 벡터의 평행 대신 '가속도가 접평면에 수직이다'로 같은 조건을 진술한 것이다. 예시 '구면의 경선'의 대원은 출처의 2.4 Example 1(p.67)이 단위 접벡터의 도함수가 구의 중심을 가리킨다고 적는 곡선이고, 같은 절의 Example 5(p.71)는 구면 위의 곡선이 κ_g = 0 이면 가속도가 위치의 실수배임을 써서 대원에 놓인다는 것을 보인다. 3.3절의 연습문제 2(p.105)는 다르부 틀의 움직이는 틀로 ω₁₂ = κ_g ω₁ 을 보이라 한다."
  - ref: petrunin-curves-and-surfaces
    loc: "11 Curves in a surface, A Darboux frame, p.98, surfaces-curvature.tex:477–491"
    checked: original
    note: "출처는 단위 속력 곡선의 가속도가 접벡터에 수직이므로 γ″(s) = k_g(s)·μ(s) + k_n(s)·Norm(s) 로 쓸 수 있다고 하고, k_g 와 k_n 을 측지 곡률과 법곡률이라 부르며, k_g = ⟨γ″, μ⟩ = ⟨tan′, μ⟩, k_n = ⟨γ″, Norm⟩ = ⟨tan′, Norm⟩ 이라고 적는다. (1)의 (iii)과 (2)가 이것을 일반 속력으로 넓힌 것이다(단위 속력이면 ‖γ′‖ = 1). 출처의 μ 는 이 사이트에서 ν_𝐱(c(t)) × 𝐭_γ(t) 이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면과 $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 사상의 이계 편도함수 $\partial_m \partial_\ell \mathbf{x}(p)$는 [[second-fundamental-form|제2 기본 형식]], $\mathbf{x}$ 위의 곡선은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]], 다르부 틀은 [[darboux-frame|다르부 틀]]의 것이다. 구간은 [[interval]], 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선, 속력 $\lVert \gamma' \rVert$와 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]], 가역 다시 매기기는 [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 것이다. 외적 $\times$와 행렬 $[u \; v \; w]$는 [[cross-product|외적]], 강체 운동과 그 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]], 매개변수 바꾸기와 야코비 행렬 $[D\varphi(q)]$는 [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $J$는 구간이다.

**법곡률과 측지 곡률.** $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고, $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이라 하자. 매개 곡면 위의 곡선의 (1)과 (2)의 (iii)에 의해 $\gamma = \mathbf{x} \circ c$는 $2$번 연속미분가능한 정칙 곡선이다. $t \in J$에서
$$
\begin{aligned}
&\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) \\
&\quad = \frac{\langle \gamma''(t),\ \nu_{\mathbf{x}}(c(t)) \rangle}{\lVert \gamma'(t) \rVert^2}, \\
&\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) \\
&\quad = \frac{\bigl\langle \gamma''(t),\ \nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t) \bigr\rangle}{\lVert \gamma'(t) \rVert^2}
\end{aligned}
$$
로 정하고, $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$를 $c$가 주는 $\mathbf{x}$ 위의 곡선의 $t$에서의 **법곡률**(normal curvature), $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$를 **측지 곡률**(geodesic curvature)이라 한다. 분모는 정칙 곡선의 정의에 의해 $0$이 아니다. $t$에서의 값이 각각 이 수인 실함수 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c]$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[c] : J \to \mathbb{R}$도 법곡률, 측지 곡률이라 한다. 두 곡률은 $\gamma$만으로 정해지지 않고 $\mathbf{x}$와 $c$에 따라 정해지므로 기호에 둘을 모두 적는다.

다음이 성립한다. (1)–(5)와 (9)에서 $\mathbf{x}$, $c$, $\gamma$는 위와 같고, $t \in J$에서 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$를 $\kappa_{\mathrm{n}}$, $\kappa_{\mathrm{g}}$로 줄여 쓴다.

1. (가속도의 분해) $t \in J$라 하자.
   - (i) 다음이 성립한다.
     $$
     \begin{aligned}
     \gamma''(t) ={}& \lVert \gamma' \rVert'(t)\,\mathbf{t}_\gamma(t) \\
     &+ \lVert \gamma'(t) \rVert^2 \kappa_{\mathrm{g}} \\
     &\quad \cdot \bigl(\nu_{\mathbf{x}}(c(t)) \\
     &\qquad \times \mathbf{t}_\gamma(t)\bigr) \\
     &+ \lVert \gamma'(t) \rVert^2 \kappa_{\mathrm{n}} \\
     &\quad \cdot \nu_{\mathbf{x}}(c(t))
     \end{aligned}
     $$
   - (ii) 벡터 $\gamma''(t) - \lVert \gamma'(t) \rVert^2 \kappa_{\mathrm{n}}\,\nu_{\mathbf{x}}(c(t))$는 $T_{c(t)}\mathbf{x}$의 원소이다. $\gamma''(t)$가 $T_{c(t)}\mathbf{x}$의 모든 원소와 수직인 것은 정확히 $\lVert \gamma' \rVert'(t) = 0$이고 $\kappa_{\mathrm{g}} = 0$일 때이다.
   - (iii) 모든 $s \in J$에서 $\lVert \gamma'(s) \rVert = 1$이면
     $$
     \begin{aligned}
     \gamma''(t) ={}& \kappa_{\mathrm{g}} \\
     &\quad \cdot \bigl(\nu_{\mathbf{x}}(c(t)) \\
     &\qquad \times \mathbf{t}_\gamma(t)\bigr) \\
     &+ \kappa_{\mathrm{n}}\,\nu_{\mathbf{x}}(c(t))
     \end{aligned}
     $$
     이고, $\kappa_{\mathrm{n}} = \langle \gamma''(t), \nu_{\mathbf{x}}(c(t)) \rangle$, $\kappa_{\mathrm{g}} = \langle \gamma''(t), \nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t) \rangle$이다.
2. (단위 접벡터의 도함수) $t \in J$이면
   $$
   \begin{aligned}
   &\mathbf{t}_\gamma'(t) = \lVert \gamma'(t) \rVert \\
   &\quad \cdot \bigl(\kappa_{\mathrm{g}}\,\nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t) \\
   &\qquad + \kappa_{\mathrm{n}}\,\nu_{\mathbf{x}}(c(t))\bigr)
   \end{aligned}
   $$
   이다. 따라서 $\kappa_{\mathrm{g}}\,\lVert \gamma'(t) \rVert = \langle \mathbf{t}_\gamma'(t), \nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t) \rangle$이고 $\kappa_{\mathrm{n}}\,\lVert \gamma'(t) \rVert = \langle \mathbf{t}_\gamma'(t), \nu_{\mathbf{x}}(c(t)) \rangle$이다.
3. (곡률과의 관계) $t \in J$이면 $\kappa_\gamma(t)^2 = \kappa_{\mathrm{g}}^2 + \kappa_{\mathrm{n}}^2$이다. 따라서 $|\kappa_{\mathrm{n}}| \le \kappa_\gamma(t)$이고 $|\kappa_{\mathrm{g}}| \le \kappa_\gamma(t)$이다.
4. (외적과 행렬식으로 쓴 측지 곡률) $t \in J$이면
   $$
   \begin{aligned}
   &\kappa_{\mathrm{g}}\,\lVert \gamma'(t) \rVert^3 \\
   &\quad = \bigl\langle \nu_{\mathbf{x}}(c(t)) \times \gamma'(t),\ \gamma''(t) \bigr\rangle \\
   &\quad = \det\,[\nu_{\mathbf{x}}(c(t)) \;\; \gamma'(t) \;\; \gamma''(t)]
   \end{aligned}
   $$
   이다.
5. (좌표로 쓴 속도와 가속도) $t \in J$이고 $p = c(t)$이며, $c_1$, $c_2$가 $c$의 성분 함수이고 그 도함수를 $t$에서의 값으로 쓰면
   $$
   \begin{aligned}
   \gamma'(t) &= c_1'\,\partial_1 \mathbf{x}(p) + c_2'\,\partial_2 \mathbf{x}(p), \\
   \gamma''(t) &= c_1''\,\partial_1 \mathbf{x}(p) \\
   &\quad + c_2''\,\partial_2 \mathbf{x}(p) \\
   &\quad + (c_1')^2\,\partial_1 \partial_1 \mathbf{x}(p) \\
   &\quad + 2c_1'c_2'\,\partial_1 \partial_2 \mathbf{x}(p) \\
   &\quad + (c_2')^2\,\partial_2 \partial_2 \mathbf{x}(p)
   \end{aligned}
   $$
   이다.
6. (다시 매기기) $K$가 구간이고 $h : K \to J$가 $2$번 연속미분가능한 가역 다시 매기기이며, $h$가 방향을 지키면 $\varepsilon = 1$, 뒤집으면 $\varepsilon = -1$이라 하자. 그러면 $c \circ h$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이고, 모든 $s \in K$에서
   $$
   \begin{aligned}
   \kappa_{\mathrm{n}}^{\mathbf{x}}[c \circ h](s) &= \kappa_{\mathrm{n}}^{\mathbf{x}}[c](h(s)), \\
   \kappa_{\mathrm{g}}^{\mathbf{x}}[c \circ h](s) &= \varepsilon\,\kappa_{\mathrm{g}}^{\mathbf{x}}[c](h(s))
   \end{aligned}
   $$
   이다.
7. (매개변수 바꾸기) $V$가 $\mathbb{R}^2$의 열린집합이고, $\varphi : V \to \mathbb{R}^2$가 $2$번 연속미분가능하며 모든 $q \in V$에서 $\varphi(q) \in U$이고 $\det\,[D\varphi(q)] \ne 0$이라 하자. $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$로 두면 매개변수 바꾸기의 (2)의 (i)에 의해 $\tilde{\mathbf{x}}$는 $2$번 연속미분가능한 정칙 매개 곡면이다. $\tilde{c} : J \to \mathbb{R}^2$가 값이 모두 $V$에 있는 $2$번 연속미분가능한 정칙 곡선이고 $c = \varphi \circ \tilde{c}$라 하자. 그러면 $c$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이고 $\tilde{\mathbf{x}} \circ \tilde{c} = \mathbf{x} \circ c$이며, $t \in J$에서 $\det\,[D\varphi(\tilde{c}(t))] > 0$이면 $\varepsilon = 1$, $< 0$이면 $\varepsilon = -1$로 두면
   $$
   \begin{aligned}
   \kappa_{\mathrm{n}}^{\tilde{\mathbf{x}}}[\tilde{c}](t) &= \varepsilon\,\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t), \\
   \kappa_{\mathrm{g}}^{\tilde{\mathbf{x}}}[\tilde{c}](t) &= \varepsilon\,\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)
   \end{aligned}
   $$
   이다.
8. (제한, 강체 운동, 수배) $\mathbf{x}$, $c$가 위와 같고 $t \in J$라 하자.
   - (i) $V \subseteq U$가 열린집합이고 $c$의 값이 모두 $V$에 있으면 $\kappa_{\mathrm{n}}^{\mathbf{x}|_V}[c](t) = \kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$이고 $\kappa_{\mathrm{g}}^{\mathbf{x}|_V}[c](t) = \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$이다. $J_1 \subseteq J$가 구간이면 $c|_{J_1}$의 두 곡률은 $c$의 두 곡률을 $J_1$로 제한한 것이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이고 모든 $y$에서 $f(y) = Qy + b$이면 $\kappa_{\mathrm{n}}^{f \circ \mathbf{x}}[c](t) = (\det Q)\,\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$이고 $\kappa_{\mathrm{g}}^{f \circ \mathbf{x}}[c](t) = \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면 $\kappa_{\mathrm{n}}^{a\mathbf{x} + b}[c](t) = a^{-1}\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$이고 $\kappa_{\mathrm{g}}^{a\mathbf{x} + b}[c](t) = |a|^{-1}\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$이다.
9. (미분 횟수) $k \ge 2$인 정수 $k$에서 $\mathbf{x}$와 $c$가 $k$번 연속미분가능하면, 실함수 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c]$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[c]$와 $t$에서의 값이 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert$인 실함수 $J \to \mathbb{R}$는 $k - 2$번 연속미분가능하다. 특히 $k = 2$이어도 이 세 함수는 연속함수이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $C^2$ regular parametrized surface and $c : J \to U$ a $C^2$ regular curve, and put $\gamma = \mathbf{x} \circ c$. The normal curvature and the geodesic curvature at $t$ are
$\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = \langle \gamma''(t), \nu_{\mathbf{x}}(c(t)) \rangle / \lVert \gamma'(t) \rVert^2$ and $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = \langle \gamma''(t), \nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t) \rangle / \lVert \gamma'(t) \rVert^2$.
1. Writing $\nu$ for $\nu_{\mathbf{x}} \circ c$, $\gamma'' = \lVert \gamma' \rVert'\,\mathbf{t}_\gamma + \lVert \gamma' \rVert^2 \kappa_{\mathrm{g}}\,(\nu \times \mathbf{t}_\gamma) + \lVert \gamma' \rVert^2 \kappa_{\mathrm{n}}\,\nu$; $\gamma''(t)$ is normal to the surface iff the speed has zero derivative at $t$ and $\kappa_{\mathrm{g}}(t) = 0$; for unit speed curves $\gamma'' = \kappa_{\mathrm{g}}\,(\nu \times \mathbf{t}_\gamma) + \kappa_{\mathrm{n}}\,\nu$.
2. $\mathbf{t}_\gamma' = \lVert \gamma' \rVert(\kappa_{\mathrm{g}}\,\nu \times \mathbf{t}_\gamma + \kappa_{\mathrm{n}}\,\nu)$.
3. $\kappa_\gamma^2 = \kappa_{\mathrm{g}}^2 + \kappa_{\mathrm{n}}^2$.
4. $\kappa_{\mathrm{g}} \lVert \gamma' \rVert^3 = \det[\nu \;\; \gamma' \;\; \gamma'']$.
5. In coordinates, $\gamma'' = c_1''\partial_1\mathbf{x} + c_2''\partial_2\mathbf{x} + (c_1')^2\partial_1\partial_1\mathbf{x} + 2c_1'c_2'\partial_1\partial_2\mathbf{x} + (c_2')^2\partial_2\partial_2\mathbf{x}$.
6. Under reparametrization the normal curvature is unchanged and the geodesic curvature is multiplied by the sign of $h'$.
7. Under a change of parameters of the surface both are multiplied by the sign of the Jacobian determinant.
8. Restriction changes nothing; under a rigid motion with orthogonal part $Q$ the normal curvature is multiplied by $\det Q$ and the geodesic curvature is unchanged; for $a\mathbf{x} + b$ they become $a^{-1}\kappa_{\mathrm{n}}$ and $|a|^{-1}\kappa_{\mathrm{g}}$.
9. If $\mathbf{x}$ and $c$ are $C^k$ with $k \ge 2$, both curvatures and $\kappa_{\mathrm{g}} \lVert \gamma' \rVert$ are $C^{k-2}$; in particular they are continuous.
:::

## 직관

곡면 위를 달리는 자동차를 생각합니다. 길이 곡면을 따라 오르내리면 차는 곡면 때문에 위아래로 휘어지고, 운전자가 핸들을 돌리면 접평면 안에서 옆으로 휘어집니다. 가속도를 [[darboux-frame|다르부 틀]]로 나누면 이 두 가지가 따로 보입니다. 바늘 $\nu_{\mathbf{x}}$ 쪽 성분이 곡면이 강요하는 휨이고 이것을 속력의 제곱으로 나눈 것이 법곡률, 접평면 안에서 진행 방향에 수직인 쪽 성분이 운전자가 꺾은 정도이고 이것을 속력의 제곱으로 나눈 것이 측지 곡률입니다. 남은 진행 방향 성분은 속력이 바뀌는 정도 $\lVert \gamma' \rVert'$일 뿐 휨과는 상관이 없습니다((1)).

속력의 제곱으로 나누는 까닭은 곡선 강의의 곡률과 같습니다. 같은 길을 두 배 빠르게 달리면 휘는 가속도는 네 배가 되므로, 나누어야 길의 모양만 남습니다. 그래서 다시 매겨도 법곡률은 그대로입니다((6)). 측지 곡률은 "왼쪽"으로 꺾인 정도라서, 길을 거꾸로 달리면 왼쪽과 오른쪽이 바뀌어 부호가 바뀝니다. 법곡률은 바늘 쪽으로 휜 정도라서, 매개변수를 바꾸어 바늘이 뒤집히면 부호가 바뀝니다. 이때 왼쪽과 오른쪽도 함께 바뀌므로 측지 곡률의 부호도 바뀝니다((7)). 거울에 비추는 강체 운동에서는 법곡률의 부호만 바뀌고 측지 곡률은 그대로입니다((8)). 곡선 자체의 휨인 곡률 $\kappa_\gamma$는 두 성분을 피타고라스 식으로 합친 것입니다((3)).

측지 곡률이 $0$이고 속력이 일정한 곡선은 곡면 위에서 "핸들을 돌리지 않고" 같은 빠르기로 달리는 곡선입니다. 이 두 조건을 합친 것은 가속도가 곡면에 수직이라는 한 조건과 같고((1)의 (ii)), 가속도를 매개변수 평면의 좌표로 쓰면 (5)의 꼴이 됩니다.

## 증명

:::idea
(1)은 가속도를 다르부 틀로 전개한 것이고, 첫째 계수는 곡선 강의에서 구한 속력의 도함수이다. (2)는 곡선 강의의 단위 접벡터의 도함수 공식에 (1)을 넣은 것이고, (3)은 그 노름을 두 가지로 계산한 것이다. (6)–(8)은 다르부 틀이 바뀌는 방식과 가속도가 바뀌는 방식을 정의에 넣는다.
:::

:::proof
$t \in J$를 고정하고 $u = \mathbf{t}_\gamma(t)$, $w = \nu_{\mathbf{x}}(c(t))$로 쓴다(글자 $u$, $w$는 이 증명에서만 쓴다). $\gamma$는 $2$번 연속미분가능한 정칙 곡선이므로 $\gamma'(t) = \lVert \gamma'(t) \rVert\,u$이다([[regular-curve|정칙 곡선]]의 (1)의 (i)).

**(1)** (i) [[darboux-frame|다르부 틀]]의 (1)에 의해 $u$, $w \times u$, $w$는 정규직교 기저이고, 그 전개를 $x = \gamma''(t)$에 쓰면 $\gamma''(t) = \langle \gamma''(t), u \rangle\,u + \langle \gamma''(t), w \times u \rangle\,(w \times u) + \langle \gamma''(t), w \rangle\,w$이다. 정칙 곡선의 (2)의 (ii)에 의해 첫째 계수는 $\lVert \gamma' \rVert'(t)$이고, 정의에 의해 둘째와 셋째 계수는 $\lVert \gamma'(t) \rVert^2 \kappa_{\mathrm{g}}$와 $\lVert \gamma'(t) \rVert^2 \kappa_{\mathrm{n}}$이다.

(ii) (i)에서 $\gamma''(t) - \lVert \gamma'(t) \rVert^2 \kappa_{\mathrm{n}}\,w = \lVert \gamma' \rVert'(t)\,u + \lVert \gamma'(t) \rVert^2 \kappa_{\mathrm{g}}\,(w \times u)$이고, 다르부 틀의 (2)에 의해 $u$, $w \times u$는 $T_{c(t)}\mathbf{x}$의 기저이므로 이 벡터는 $T_{c(t)}\mathbf{x}$에 있다. $\gamma''(t)$가 $T_{c(t)}\mathbf{x}$의 모든 원소와 수직이면 특히 $u$, $w \times u$와 수직이므로 위의 두 계수 $\lVert \gamma' \rVert'(t)$와 $\lVert \gamma'(t) \rVert^2 \kappa_{\mathrm{g}}$가 $0$이고, $\lVert \gamma'(t) \rVert \ne 0$이므로 $\kappa_{\mathrm{g}} = 0$이다. 거꾸로 두 수가 $0$이면 $\gamma''(t)$는 $u$, $w \times u$와 수직이고, $T_{c(t)}\mathbf{x}$의 모든 원소가 이 둘의 일차결합이므로(다르부 틀의 (2)) 그 모든 원소와 수직이다.

(iii) 속력이 상수 $1$인 함수이므로 그 도함수는 $0$이다. (i)에 $\lVert \gamma' \rVert'(t) = 0$, $\lVert \gamma'(t) \rVert = 1$을 넣고, 두 곡률의 정의의 분모가 $1$이다.

**(2)** 정칙 곡선의 (2)의 (ii)에 의해 $\mathbf{t}_\gamma'(t) = \lVert \gamma'(t) \rVert^{-1}\bigl(\gamma''(t) - \langle u, \gamma''(t) \rangle\,u\bigr)$이다. 괄호 안은 (1)의 (i)에서 첫째 항을 뺀 것, 곧 $\lVert \gamma'(t) \rVert^2(\kappa_{\mathrm{g}}\,w \times u + \kappa_{\mathrm{n}}\,w)$이다. 마지막 두 식은 이 식과 다르부 틀의 (1)의 정규직교성에서 나온다.

**(3)** (2)와 [[orthonormal-basis|정규직교 기저]]의 (3)에 의해 $\lVert \mathbf{t}_\gamma'(t) \rVert^2 = \lVert \gamma'(t) \rVert^2(\kappa_{\mathrm{g}}^2 + \kappa_{\mathrm{n}}^2)$이다. [[curvature-of-a-curve|곡선의 곡률]]의 (1)의 (i)에 의해 $\lVert \mathbf{t}_\gamma'(t) \rVert = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t)$이므로, 양쪽을 $\lVert \gamma'(t) \rVert^2 > 0$으로 나누면 $\kappa_\gamma(t)^2 = \kappa_{\mathrm{g}}^2 + \kappa_{\mathrm{n}}^2$이다. 그러면 $\kappa_{\mathrm{n}}^2 \le \kappa_\gamma(t)^2$이고 $0 \le \kappa_\gamma(t)$이므로 $|\kappa_{\mathrm{n}}| \le \kappa_\gamma(t)$이다. $\kappa_{\mathrm{g}}$도 같다.

**(4)** 정의에 의해 $\kappa_{\mathrm{g}}\,\lVert \gamma'(t) \rVert^2 = \langle \gamma''(t), w \times u \rangle$이다. 양쪽에 $\lVert \gamma'(t) \rVert$를 곱하면 [[cross-product|외적]]의 (1)의 (i)에 의해 오른쪽은 $\langle \gamma''(t), w \times \gamma'(t) \rangle$이고, 외적의 (2)에 의해 $\langle w \times \gamma'(t), \gamma''(t) \rangle = \det\,[w \;\; \gamma'(t) \;\; \gamma''(t)]$이다.

**(5)** [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)을 $\mathbf{y} = \mathbf{x}$에 쓰면 모든 $s \in J$에서 $\gamma'(s) = c_1'(s)\,\partial_1 \mathbf{x}(c(s)) + c_2'(s)\,\partial_2 \mathbf{x}(c(s))$이다. $s = t$로 두면 첫 식이다. $\ell \in \{1, 2\}$이면 [[second-fundamental-form|제2 기본 형식]]의 정의 문단에 의해 사상 $\partial_\ell \mathbf{x} : U \to \mathbb{R}^3$은 연속미분가능하므로, 매개 곡면 위의 곡선의 (1)을 $\mathbf{y} = \partial_\ell \mathbf{x}$와 $1$번 연속미분가능한 $c$에 쓰면 곡선 $\partial_\ell \mathbf{x} \circ c$는 $t$에서 미분가능하고 그 미분계수는
$$
\begin{aligned}
&c_1'(t)\,\partial_1(\partial_\ell \mathbf{x})(p) + c_2'(t)\,\partial_2(\partial_\ell \mathbf{x})(p) \\
&= c_1'(t)\,\partial_1 \partial_\ell \mathbf{x}(p) + c_2'(t)\,\partial_2 \partial_\ell \mathbf{x}(p)
\end{aligned}
$$
이다. $c$는 $2$번 연속미분가능하므로 실함수 $c_\ell'$은 미분가능하고 그 도함수는 $c_\ell''$이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)의 곱과 합의 규칙으로 $\gamma' = c_1'\,(\partial_1 \mathbf{x} \circ c) + c_2'\,(\partial_2 \mathbf{x} \circ c)$를 $t$에서 미분하면
$$
\begin{aligned}
\gamma''(t) ={}& c_1''\,\partial_1 \mathbf{x}(p) + c_2''\,\partial_2 \mathbf{x}(p) \\
&+ c_1'\bigl(c_1'\,\partial_1 \partial_1 \mathbf{x}(p) \\
&\qquad + c_2'\,\partial_2 \partial_1 \mathbf{x}(p)\bigr) \\
&+ c_2'\bigl(c_1'\,\partial_1 \partial_2 \mathbf{x}(p) \\
&\qquad + c_2'\,\partial_2 \partial_2 \mathbf{x}(p)\bigr)
\end{aligned}
$$
이다. 제2 기본 형식의 (1)의 (ii)에 의해 $\partial_2 \partial_1 \mathbf{x}(p) = \partial_1 \partial_2 \mathbf{x}(p)$이므로 가운데 두 항을 모으면 둘째 식이다.

**(6)** [[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i)을 $c$에 쓰면 $c \circ h$는 $2$번 연속미분가능한 정칙 곡선이고 그 값은 $U$에 있으며, 다르부 틀의 (5)에 의해 $\mathbf{x} \circ (c \circ h) = \gamma \circ h$이다. $s \in K$이고 $t = h(s)$라 하고, 앞의 $u$, $w$를 이 $t$에서 쓰자. 다시 매기기의 (2)의 (i)과 (4)에 의해 $\lVert (\gamma \circ h)'(s) \rVert^2 = h'(s)^2\,\lVert \gamma'(t) \rVert^2$이고 $(\gamma \circ h)''(s) = h''(s)\,\gamma'(t) + h'(s)^2\,\gamma''(t)$이다. 다르부 틀의 (5)에 의해 $c \circ h$의 $s$에서의 다르부 틀의 뒤 두 벡터는 $\varepsilon(w \times u)$, $w$이다. $\gamma'(t) = \lVert \gamma'(t) \rVert\,u$는 $w$, $w \times u$와 수직이므로(다르부 틀의 (1))
$$
\begin{aligned}
&\langle (\gamma \circ h)''(s), w \rangle \\
&\quad = h'(s)^2\,\langle \gamma''(t), w \rangle, \\
&\langle (\gamma \circ h)''(s), \varepsilon(w \times u) \rangle \\
&\quad = \varepsilon\,h'(s)^2\,\langle \gamma''(t), w \times u \rangle
\end{aligned}
$$
이고, 이것을 $h'(s)^2\,\lVert \gamma'(t) \rVert^2$으로 나누면 두 등식이다. $h'(s) \ne 0$이므로 나눌 수 있다.

**(7)** 매개 곡면 위의 곡선의 (1)을 $\mathbf{y} = \varphi$, $m = 2$, 차수 $2$로 쓰면 $c = \varphi \circ \tilde{c}$는 $2$번 연속미분가능하고, 다르부 틀의 (6)에 의해 $c$는 값이 모두 $U$에 있는 정칙 곡선이며 $\tilde{\mathbf{x}} \circ \tilde{c} = \mathbf{x} \circ c = \gamma$이다. 두 곡선이 같으므로 $\gamma''(t)$와 $\lVert \gamma'(t) \rVert$는 공통이고, 다르부 틀의 (6)에 의해 $\tilde{c}$의 다르부 틀의 뒤 두 벡터는 $\varepsilon(w \times u)$, $\varepsilon w$이다. 정의에 넣으면 두 곡률에 $\varepsilon$이 곱해진다.

**(8)** (i) [[regular-parametrized-surface|정칙 매개 곡면]]의 (3)의 (i)에 의해 $\mathbf{x}|_V$는 $2$번 연속미분가능한 정칙 매개 곡면이고, $(\mathbf{x}|_V) \circ c = \gamma$이며, 다르부 틀의 (7)의 (i)에 의해 다르부 틀이 같다. 구간 $J_1$로의 제한은 정칙 곡선의 (1)의 (ii)에 의해 $\mathbf{t}_{\gamma|_{J_1}} = \mathbf{t}_\gamma|_{J_1}$이고, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (iv)에 의해 제한한 곡선의 도함수가 도함수의 제한이다.

(ii) 정칙 매개 곡면의 (3)의 (ii)에 의해 $f \circ \mathbf{x}$는 $2$번 연속미분가능한 정칙 매개 곡면이고 $(f \circ \mathbf{x}) \circ c = f \circ \gamma$이다. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (i), (ii)에 의해 $(f \circ \gamma)''(t) = Q\gamma''(t)$, $\lVert (f \circ \gamma)'(t) \rVert = \lVert \gamma'(t) \rVert$이고, 다르부 틀의 (7)의 (ii)에 의해 그 뒤 두 벡터는 $Q(w \times u)$, $(\det Q)\,Qw$이다. 강체 운동의 (3)에 의해 $\langle Qx, Qy \rangle = \langle x, y \rangle$이므로 $\langle Q\gamma''(t), (\det Q)\,Qw \rangle = (\det Q)\,\langle \gamma''(t), w \rangle$이고 $\langle Q\gamma''(t), Q(w \times u) \rangle = \langle \gamma''(t), w \times u \rangle$이다.

(iii) 다르부 틀의 (7)의 (iii)에 의해 $(a\mathbf{x} + b) \circ c$는 $t$에서의 값이 $a\gamma(t) + b$인 곡선 $\eta$이고, k번 연속미분가능한 곡선의 (2)의 (iv)를 두 번 쓰면 $\eta'(t) = a\gamma'(t)$, $\eta''(t) = a\gamma''(t)$이다. 다르부 틀의 (7)의 (iii)에 의해 그 뒤 두 벡터는 $(a/|a|)(w \times u)$, $w$이다. 따라서
$$
\begin{aligned}
&\kappa_{\mathrm{n}}^{a\mathbf{x} + b}[c](t) = \frac{a\,\langle \gamma''(t), w \rangle}{a^2\,\lVert \gamma'(t) \rVert^2}, \\
&\kappa_{\mathrm{g}}^{a\mathbf{x} + b}[c](t) \\
&\quad = \frac{(a^2/|a|)\,\langle \gamma''(t), w \times u \rangle}{a^2\,\lVert \gamma'(t) \rVert^2}
\end{aligned}
$$
이고, 약분하면 $a^{-1}\kappa_{\mathrm{n}}$과 $|a|^{-1}\kappa_{\mathrm{g}}$이다.

**(9)** 매개 곡면 위의 곡선의 (2)의 (iii)에 의해 $\gamma$는 $k$번 연속미분가능한 정칙 곡선이므로, k번 연속미분가능한 곡선의 (1)의 (ii)를 두 번 쓰면 $\gamma''$은 $k - 2$번 연속미분가능하다. 다르부 틀의 (4)에 의해 곡선 $\nu_{\mathbf{x}} \circ c$와 $(\nu_{\mathbf{x}} \circ c) \times \mathbf{t}_\gamma$는 $k - 1$번 연속미분가능하므로 k번 연속미분가능한 곡선의 (1)의 (iii)에 의해 $k - 2$번 연속미분가능하다. 정칙 곡선의 (2)의 (i)에 의해 실함수 $\lambda$, 곧 $t$에서의 값이 $\lVert \gamma'(t) \rVert^{-1}$인 함수는 $k - 1$번 연속미분가능하고, [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (iii)에 의해 $k - 2$번 연속미분가능하다. k번 연속미분가능한 곡선의 (2)의 (i)을 두 번 쓰면 곡선 $\lambda(\lambda(\nu_{\mathbf{x}} \circ c))$와 $\lambda(\lambda((\nu_{\mathbf{x}} \circ c) \times \mathbf{t}_\gamma))$, $\lambda((\nu_{\mathbf{x}} \circ c) \times \mathbf{t}_\gamma)$는 $k - 2$번 연속미분가능하고, 같은 항목의 (2)의 (ii)에 의해 이것들과 $\gamma''$의 내적인 세 실함수는 $k - 2$번 연속미분가능하다. 정의에서 이 세 실함수는 차례로 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c]$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[c]$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[c]\,\lVert \gamma' \rVert$이다. 마지막 문장은 $k = 2$일 때 실함수의 고계 도함수의 규칙의 (1)의 (i)이다.
:::

## 예시와 반례

:::example[평면 위의 곡선]
[[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)의 평면에서 한 점을 $0_{\mathbb{R}^3}$, 두 벡터를 $e_1$, $e_2$로 둔 $\mathbf{x}(p) = (p_1, p_2, 0)$을 보자. $\nu_{\mathbf{x}}(p) = e_3$이다. $c : J \to \mathbb{R}^2$가 $2$번 연속미분가능한 정칙 곡선이면 $\gamma(t) = (c_1(t), c_2(t), 0)$이고 $\gamma''(t) = (c_1''(t), c_2''(t), 0)$이므로 모든 $t$에서
$$
\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = 0
$$
이다. $\lVert \gamma'(t) \rVert = \lVert c'(t) \rVert$이고 $\mathbf{t}_\gamma(t) = \lVert c'(t) \rVert^{-1}(c_1'(t), c_2'(t), 0)$이며, 외적의 정의로 $e_3 \times (y_1, y_2, 0) = (-y_2, y_1, 0)$이므로
$$
\begin{aligned}
\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) &= \frac{c_1'(t)\,c_2''(t) - c_2'(t)\,c_1''(t)}{\lVert c'(t) \rVert^3} \\
&= k_c(t)
\end{aligned}
$$
이다. 마지막은 [[signed-curvature|부호 곡률]]의 정의이다. 곧 평면 위에서 법곡률은 늘 $0$이고 측지 곡률은 평면 곡선 $c$의 부호 곡률이다. 반지름 $\rho$인 원 $c(t) = (\rho\cos t, \rho\sin t)$를 넣으면 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = \rho^2/\rho^3 = 1/\rho$이다.
:::

:::example[구면의 경선]
$r > 0$이고 $\mathbf{x}$가 매개 곡면의 예의 (4)의 구면 좌표, $S = \{p : |p_1| < \pi/2\}$라 하자. 실수 $\alpha$를 고정하고 $c(t) = (t, \alpha)$, $J = (-\pi/2, \pi/2)$로 두면 $c$의 값은 $S$에 있고, $\gamma(t) = r(\cos t\cos\alpha,\ \cos t\sin\alpha,\ \sin t)$는 반지름 $r$인 대원의 일부인 경선이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]로 성분마다 미분하면 $\gamma'(t) = r(-\sin t\cos\alpha,\ -\sin t\sin\alpha,\ \cos t)$, $\lVert \gamma'(t) \rVert = r$, $\gamma''(t) = -\gamma(t)$이다. 단위 법벡터의 (5)의 (iv)에 의해 $\nu_{\mathbf{x}|_S}(c(t)) = -r^{-1}\gamma(t)$이므로 $\gamma''(t) = r\,\nu_{\mathbf{x}|_S}(c(t))$이고
$$
\begin{aligned}
\kappa_{\mathrm{n}}^{\mathbf{x}|_S}[c](t) &= \frac{r}{r^2} = \frac{1}{r}, \\
\kappa_{\mathrm{g}}^{\mathbf{x}|_S}[c](t) &= 0
\end{aligned}
$$
이다. 둘째는 $\gamma''(t)$가 $\nu_{\mathbf{x}|_S}(c(t))$의 실수배이고 이 벡터가 $\nu_{\mathbf{x}|_S}(c(t)) \times \mathbf{t}_\gamma(t)$와 수직이기 때문이다(외적의 (3)). (3)대로 $\kappa_\gamma(t) = 1/r$이고, 반지름 $r$인 원의 곡률과 같다. 경선의 가속도는 구의 중심을 가리키므로 곡면에 수직이고, 속력이 일정하므로 (1)의 (ii)와도 맞다.
:::

:::counterexample[거꾸로 돈 원의 측지 곡률]
위 예시의 평면에서 $c(t) = (\cos t, \sin t)$와 $d(t) = (\cos t, -\sin t)$는 같은 단위원을 반대 방향으로 돈다. $d = c \circ h$, $h(s) = -s$이고 $h$는 방향을 뒤집는다. 부호 곡률의 공식으로 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 1$이고 $\kappa_{\mathrm{g}}^{\mathbf{x}}[d](t) = (-\sin t)(\sin t) - (-\cos t)(-\cos t) = -1$이다. (6)대로 부호만 바뀌었다. 곧 측지 곡률은 곡선의 상만으로 정해지지 않고 도는 방향에 따라 부호가 바뀐다. 반면 두 곡선의 곡률 $\kappa$는 모두 $1$이고 법곡률은 모두 $0$이다.
:::

## 확인 질문

:::check[평면 위의 곡선 c(t) = (t³ + t, 0) 의 가속도가 접평면에 수직인 시각은 언제인가?]
위 예시의 평면 $\mathbf{x}(p) = (p_1, p_2, 0)$에서 $\gamma(t) = (t^3 + t, 0, 0)$, $\gamma'(t) = (3t^2 + 1, 0, 0)$, $\gamma''(t) = (6t, 0, 0)$이다. 곡선이 직선이므로 부호 곡률은 $0$이고 $\kappa_{\mathrm{n}} = \kappa_{\mathrm{g}} = 0$이다. 그러나 속력은 $3t^2 + 1$이고 그 도함수는 $6t$이므로, (1)의 (ii)에 의해 $\gamma''(t)$가 접평면 $\operatorname{span}(e_1, e_2)$의 모든 원소와 수직인 것은 정확히 $t = 0$일 때이다. 직접 보아도 $\langle \gamma''(t), e_1 \rangle = 6t$이다. 측지 곡률이 $0$이어도 속력이 바뀌면 가속도에 접선 쪽 성분이 남는다.
:::

:::check[구면 좌표를 평면 y₃ = 0 에 대해 거울에 비추면 경선의 법곡률과 측지 곡률은 어떻게 되는가?]
$f(y) = (y_1, y_2, -y_3)$은 직교행렬 부분이 대각성분 $1, 1, -1$인 대각행렬 $Q$인 강체 운동이고 $\det Q = -1$이다. (8)의 (ii)에 의해 $\kappa_{\mathrm{n}}^{f \circ (\mathbf{x}|_S)}[c](t) = -1/r$이고 $\kappa_{\mathrm{g}}^{f \circ (\mathbf{x}|_S)}[c](t) = 0$이다. 직접 보아도 단위 법벡터의 (4)의 (ii)에 의해 새 바늘은 $(\det Q)\,Q(-r^{-1}\gamma(t)) = r^{-1}f(\gamma(t))$, 곧 구의 바깥을 가리키고, 거울에 비춘 경선의 가속도 $-f(\gamma(t))$는 안쪽을 가리키므로 법곡률이 음수가 된다.
:::
