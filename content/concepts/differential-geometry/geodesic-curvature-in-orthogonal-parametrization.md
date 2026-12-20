---
title: 직교 매개화에서의 측지 곡률
title_en: Geodesic Curvature in an Orthogonal Parametrization
aliases: [직교 매개화의 측지 곡률 공식, 측지 곡률의 좌표 공식, geodesic curvature in orthogonal coordinates]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 직교 매개화 위의 곡선에서, 접평면의 정규직교 틀 E^{-1/2}∂₁𝐱, G^{-1/2}∂₂𝐱 에 대한 단위 접벡터의 좌표를 a, b 라 하면, 측지 곡률에 속력을 곱한 것은 틀 자체가 도는 빠르기 (−∂₂E·c₁′ + ∂₁G·c₂′)/(2√(EG)) 와 ab′ − ba′ 의 합이다. 단위 접벡터가 틀과 이루는 각 θ 가 미분가능하게 주어지면 ab′ − ba′ = θ′ 이다. 좌표 곡선에서는 a, b 가 상수이므로 좌표 곡선의 측지 곡률 공식이 다시 나온다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, interval, derivative, chain-rule, rules-for-higher-derivatives-of-real-functions, continuously-differentiable, cosine-and-sine, derivatives-of-cosine-and-sine, curves-and-mean-value-inequality, regular-curve, k-times-continuously-differentiable, partial-derivative, positively-oriented-orthonormal-basis, cross-product, regular-parametrized-surface, surface-of-revolution, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, first-fundamental-form, curve-on-a-parametrized-surface, angle-and-orthogonal-parametrization, second-fundamental-form, darboux-frame, normal-and-geodesic-curvature, examples-of-curves-on-surfaces]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "3.1 Holonomy and the Gauss-Bonnet Theorem, Proposition 1.1, p.80; Proposition 1.3, p.81; Remark, p.82; Example 3, p.84"
    checked: original
    note: "출처의 Proposition 1.1 은 직교 매개화에서 e₁ = x_u/√E, e₂ = x_v/√G 로 두고, 곡선 α(t) = x(u(t), v(t)) 를 따라 φ₁₂ = e₁′·e₂ 가 φ₁₂ = (1/(2√(EG)))(−E_v u′ + G_u v′) 임을 보인다. (3)의 첫 식이 이것이다(이 항목의 𝐮₁, 𝐮₂ 가 출처의 e₁, e₂ 이다). Proposition 1.3 은 호의 길이로 매개화한 곡선에서 T = cos θ e₁ + sin θ e₂ 이면 κ_g = φ₁₂ + θ′ 이라 하고, 증명은 n × T = −sin θ e₁ + cos θ e₂ 를 쓴다. (4)가 이것을 일반 속력으로 진술한 것이다. 출처는 T = cos θ e₁ + sin θ e₂ 인 C¹ 함수 θ 를 1장 Lemma 3.6(평면 곡선의 각 함수)을 'cf.' 로 가리키며 잡는다(p.81). 이 항목은 θ 대신 단위 접벡터의 좌표 a, b 로 (3)을 진술하고, θ 는 (4)에서 가정으로 둔다. (2)의 ν × 𝐭 = a𝐮₂ − b𝐮₁ 이 출처의 n × T 의 식이다. 직관의 두 몫(틀이 도는 빠르기와 틀에 대하여 도는 빠르기)으로 나누는 설명은 출처 p.82 의 Proposition 1.3 뒤 Remark 와 같다. 출처 Example 3(p.84)이 v-곡선을 따라 θ = π/2 여서 κ_g = φ₁₂ 라고 하는 것은 (5)의 (ii)와 같은 계산이다."
  - ref: petrunin-curves-and-surfaces
    loc: "18 Semigeodesic charts, D Rotation of a vector field, p.155, polar-chart.tex:442–450"
    checked: original
    note: "출처는 단순 고리 γ 의 근방에서 정의된 단위 접벡터장 u 와 v = Norm × u 에 대하여 회전 rot_γ u = ∫⟨u′, v⟩ 를 정의한다. (3)의 ⟨𝐮₁′(t), 𝐮₂(t)⟩ 가 u = 𝐮₁ 일 때 이 적분의 피적분함수이다(ν × 𝐮₁ = 𝐮₂ 이므로 v = 𝐮₂)."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 이계 편도함수 $\partial_m \partial_\ell \mathbf{x}(p)$는 [[second-fundamental-form|제2 기본 형식]], $E_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 직교 매개화는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], 실함수의 편도함수 $\partial_j E_{\mathbf{x}}(p)$는 [[partial-derivative|편도함수와 방향 미분계수]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 것이다. 구간은 [[interval]], 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 외적 $\times$는 [[cross-product|외적]], $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다.

아래에서 $U$는 $\mathbb{R}^2$의 열린집합, $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 직교 매개화, $J$는 구간, $c : J \to \mathbb{R}^2$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이고 $c_1$, $c_2$는 그 성분 함수이며, $\gamma = \mathbf{x} \circ c$이다. $t \in J$에서 $p = c(t)$로 두고 $E$, $G$, $\partial_2 E$, $\partial_1 G$를 $E_{\mathbf{x}}$, $G_{\mathbf{x}}$, $\partial_2 E_{\mathbf{x}}$, $\partial_1 G_{\mathbf{x}}$의 $p$에서의 값으로 쓴다. $t$에서의 값이 다음과 같은 곡선 $\mathbf{u}_1$, $\mathbf{u}_2 : J \to \mathbb{R}^3$과 실함수 $a$, $b$, $\psi : J \to \mathbb{R}$를 정한다(다섯 글자는 이 항목 안에서만 쓴다).
$$
\begin{aligned}
\mathbf{u}_1(t) &= \frac{\partial_1 \mathbf{x}(p)}{\sqrt{E}}, \\
\mathbf{u}_2(t) &= \frac{\partial_2 \mathbf{x}(p)}{\sqrt{G}}, \\
a(t) &= \frac{\sqrt{E}\,c_1'(t)}{\lVert \gamma'(t) \rVert}, \\
b(t) &= \frac{\sqrt{G}\,c_2'(t)}{\lVert \gamma'(t) \rVert}, \\
\psi(t) &= \frac{-\partial_2 E\,c_1'(t) + \partial_1 G\,c_2'(t)}{2\sqrt{EG}}
\end{aligned}
$$

1. (틀) $\mathbf{u}_1$, $\mathbf{u}_2$는 연속미분가능한 곡선이다. 모든 $t \in J$에서 길이 $3$인 열 $\mathbf{u}_1(t), \mathbf{u}_2(t), \nu_{\mathbf{x}}(p)$는 $\mathbb{R}^3$의 [[positively-oriented-orthonormal-basis|양의 방향 정규직교 기저]]이고, $\nu_{\mathbf{x}}(p) \times \mathbf{u}_1(t) = \mathbf{u}_2(t)$, $\nu_{\mathbf{x}}(p) \times \mathbf{u}_2(t) = -\mathbf{u}_1(t)$이다.
2. (단위 접벡터의 좌표) $a$, $b$는 연속미분가능하다. 모든 $t \in J$에서 $a(t)^2 + b(t)^2 = 1$이고
   $$
   \begin{aligned}
   &\mathbf{t}_\gamma(t) = a(t)\,\mathbf{u}_1(t) + b(t)\,\mathbf{u}_2(t), \\
   &\nu_{\mathbf{x}}(p) \times \mathbf{t}_\gamma(t) \\
   &\quad = a(t)\,\mathbf{u}_2(t) - b(t)\,\mathbf{u}_1(t)
   \end{aligned}
   $$
   이다.
3. (측지 곡률의 식) $\psi$는 연속이다. 모든 $t \in J$에서 $\langle \mathbf{u}_1'(t), \mathbf{u}_2(t) \rangle = \psi(t)$이고
   $$
   \begin{aligned}
   &\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert \\
   &\quad = \psi(t) + a(t)b'(t) - b(t)a'(t)
   \end{aligned}
   $$
   이다.
4. (각으로 쓴 꼴) 미분가능한 실함수 $\theta : J \to \mathbb{R}$가 모든 $t \in J$에서 $a(t) = \cos \theta(t)$, $b(t) = \sin \theta(t)$를 만족하면, 모든 $t \in J$에서 $a(t)b'(t) - b(t)a'(t) = \theta'(t)$이고 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert = \psi(t) + \theta'(t)$이다. 이 번호는 그런 $\theta$가 있다고 말하지 않는다.
5. (좌표 곡선) $\sigma \in \{1, -1\}$이고 $\tau$, $v_0$, $u_0$이 실수라 하자.
   - (i) 모든 $t \in J$에서 $c(t) = (\sigma t + \tau, v_0)$이면 $a$는 값이 $\sigma$인 상수함수, $b$는 값이 $0$인 상수함수이고, (3)은 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert = -\sigma\,\partial_2 E/(2\sqrt{EG})$가 된다.
   - (ii) 모든 $t \in J$에서 $c(t) = (u_0, \sigma t + \tau)$이면 $a$는 값이 $0$인 상수함수, $b$는 값이 $\sigma$인 상수함수이고, (3)은 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert = \sigma\,\partial_1 G/(2\sqrt{EG})$가 된다.

   곧 (3)은 [[examples-of-curves-on-surfaces|곡면 위 곡선의 예]]의 (1)의 (ii), (iii)의 측지 곡률의 식을 좌표 곡선이 아닌 곡선으로 넓힌 것이고, 좌표 곡선에서는 두 식이 같다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $C^2$ orthogonal parametrization and $c : J \to U$ a $C^2$ regular curve, $\gamma = \mathbf{x} \circ c$. Along $c$ put $\mathbf{u}_1 = E^{-1/2}\partial_1\mathbf{x}$, $\mathbf{u}_2 = G^{-1/2}\partial_2\mathbf{x}$, $a = \sqrt{E}\,c_1'/\lVert\gamma'\rVert$, $b = \sqrt{G}\,c_2'/\lVert\gamma'\rVert$ and $\psi = (-\partial_2 E\,c_1' + \partial_1 G\,c_2')/(2\sqrt{EG})$.

1. $\mathbf{u}_1, \mathbf{u}_2, \nu_{\mathbf{x}}$ is a positively oriented orthonormal basis, with $\nu_{\mathbf{x}} \times \mathbf{u}_1 = \mathbf{u}_2$ and $\nu_{\mathbf{x}} \times \mathbf{u}_2 = -\mathbf{u}_1$.
2. $a$, $b$ are $C^1$, $a^2 + b^2 = 1$, $\mathbf{t}_\gamma = a\mathbf{u}_1 + b\mathbf{u}_2$ and $\nu_{\mathbf{x}} \times \mathbf{t}_\gamma = a\mathbf{u}_2 - b\mathbf{u}_1$.
3. $\langle \mathbf{u}_1', \mathbf{u}_2 \rangle = \psi$ and $\kappa_{\mathrm{g}}^{\mathbf{x}}[c]\,\lVert\gamma'\rVert = \psi + ab' - ba'$.
4. If a differentiable $\theta$ satisfies $a = \cos\theta$, $b = \sin\theta$, then $\kappa_{\mathrm{g}}^{\mathbf{x}}[c]\,\lVert\gamma'\rVert = \psi + \theta'$. (The existence of such $\theta$ is not asserted.)
5. For coordinate curves $a$, $b$ are constant and (3) reduces to the formulas for the geodesic curvature of coordinate curves.
:::

## 직관

직교 매개화는 곡면의 각 점에 접평면의 정규직교 틀 $\mathbf{u}_1$, $\mathbf{u}_2$를 함께 줍니다. 곡선의 측지 곡률은 단위 접벡터가 접평면 안에서 도는 빠르기인데, 이 돌기를 두 몫으로 나눌 수 있습니다. 하나는 곡선을 따라가며 틀 자체가 도는 빠르기 $\psi = \langle \mathbf{u}_1', \mathbf{u}_2 \rangle$이고, 다른 하나는 단위 접벡터가 틀에 대하여 도는 빠르기 $ab' - ba'$입니다. 평면 곡선의 부호 곡률이 고정된 방향에 대하여 단위 접벡터가 도는 빠르기였던 것과 비슷하게, 곡면에서는 고정된 방향 대신 함께 움직이는 틀을 기준으로 잽니다.

$\psi$는 $E$, $G$의 편도함수와 $c'$만으로 정해지고, 곡면이 공간 속에서 어떻게 휘었는지(제2 기본 형식)는 들어가지 않습니다. 좌표 곡선을 따라가면 단위 접벡터는 틀의 한 축과 같은 방향이거나 반대 방향이어서 틀에 대하여 돌지 않으므로 $ab' - ba' = 0$이고, 측지 곡률은 틀이 도는 몫 $\psi$뿐입니다. 다음 항목들이 좌표 직사각형의 네 변에서 쓰는 것이 이 경우입니다.

## 증명

:::idea
측지 곡률에 속력을 곱한 것은 법곡률과 측지 곡률의 (2)에 의해 $\langle \mathbf{t}_\gamma', \nu_{\mathbf{x}} \times \mathbf{t}_\gamma \rangle$이다. $\mathbf{t}_\gamma = a\mathbf{u}_1 + b\mathbf{u}_2$를 곱의 규칙으로 미분하고, $\mathbf{u}_1$, $\mathbf{u}_2$가 늘 정규직교라는 것에서 나오는 $\langle \mathbf{u}_j', \mathbf{u}_j \rangle = 0$, $\langle \mathbf{u}_2', \mathbf{u}_1 \rangle = -\langle \mathbf{u}_1', \mathbf{u}_2 \rangle$를 쓰면 남는 것은 $\langle \mathbf{u}_1', \mathbf{u}_2 \rangle + ab' - ba'$이다. 끝으로 $\langle \mathbf{u}_1', \mathbf{u}_2 \rangle$를 이계 편도함수와 일계 편도함수의 내적으로 펼쳐 곡면 위 곡선의 예의 (1)의 (i)로 계산한다.
:::

:::hint[힌트 1]
$\mathbf{u}_1(t) = \lVert w(t) \rVert^{-1} w(t)$, $w = \partial_1 \mathbf{x} \circ c$로 보면 연속미분가능성은 곡선의 계산 규칙에서 나온다. $\mathbf{u}_1$을 미분한 식에서 $w$의 실수배 항은 $\mathbf{u}_2$와 수직이다.
:::

:::hint[힌트 2]
$a(t) = \langle \mathbf{t}_\gamma(t), \mathbf{u}_1(t) \rangle$, $b(t) = \langle \mathbf{t}_\gamma(t), \mathbf{u}_2(t) \rangle$이다.
:::

:::proof
아래에서 $\mathbf{x}$를 고정하고 $E_{\mathbf{x}}$, $G_{\mathbf{x}}$, $\nu_{\mathbf{x}}$의 아래첨자를 뺀다. $t \in J$에서 $p = c(t)$이고 $E$, $G$는 $p$에서의 값이다.

**(1)** [[k-times-continuously-differentiable|k번 연속미분가능]]의 (2)의 (i)에 의해 $\partial_1 \mathbf{x}$, $\partial_2 \mathbf{x} : U \to \mathbb{R}^3$은 연속미분가능하다. [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)을 $\mathbf{y} = \partial_j \mathbf{x}$, $k = 1$에 쓰면 $t$에서의 값이 $\partial_j \mathbf{x}(c(t))$인 곡선 $w_j : J \to \mathbb{R}^3$은 연속미분가능하고
$$
\begin{aligned}
w_j'(t) &= c_1'(t)\,\partial_1 \partial_j \mathbf{x}(p) \\
&\quad + c_2'(t)\,\partial_2 \partial_j \mathbf{x}(p)
\end{aligned}
$$
이다(이계 편도함수는 제2 기본 형식의 (1)의 것이다). [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 실함수 $\langle w_1, w_1 \rangle$은 미분가능하고 그 도함수 $2\langle w_1', w_1 \rangle$은 연속이다. 그 값은 $E$이고 [[first-fundamental-form|제1 기본 형식]]의 (3)에 의해 양수이므로, [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (i)과 (6)을 $s = -1/2$에 쓰면 $t$에서의 값이 $E^{-1/2} = \lVert w_1(t) \rVert^{-1}$인 실함수 $\rho_1 : J \to \mathbb{R}$는 연속미분가능하다. 곡선의 계산 규칙 (3)의 실숫값 함수배에 의해 $\mathbf{u}_1 = \rho_1 w_1$은 미분가능하고 도함수 $\rho_1' w_1 + \rho_1 w_1'$은 연속이므로, 같은 항목의 (5)에 의해 연속미분가능하다. $\mathbf{u}_2$도 같다.

[[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (3)의 (iii)에 의해 $\mathbf{u}_1(t), \mathbf{u}_2(t), \nu(p)$는 양의 방향 정규직교 기저이고, 그 정의에 의해 $\det[\mathbf{u}_1(t) \;\; \mathbf{u}_2(t) \;\; \nu(p)] = 1$이다. $\mathbf{u}_1(t)$, $\mathbf{u}_2(t)$는 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p)$의 실수배이므로 [[tangent-plane-of-parametrized-surface|접평면]] $T_p\mathbf{x}$의 원소이고, 정규직교이며 $T_p\mathbf{x}$가 $2$차원이므로 $T_p\mathbf{x}$의 정규직교 기저이다. [[darboux-frame|다르부 틀]]의 (3)의 (ii)에 의해 $\nu(p) \times \mathbf{u}_1(t) = \mathbf{u}_2(t)$, $\nu(p) \times \mathbf{u}_2(t) = -\mathbf{u}_1(t)$이다.

**(2)** [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (5)에 의해 $\gamma'(t) = c_1'(t)\,\partial_1 \mathbf{x}(p) + c_2'(t)\,\partial_2 \mathbf{x}(p) = \sqrt{E}\,c_1'(t)\,\mathbf{u}_1(t) + \sqrt{G}\,c_2'(t)\,\mathbf{u}_2(t)$이다. [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)에 의해 양쪽을 $\lVert \gamma'(t) \rVert > 0$으로 나누면 $\mathbf{t}_\gamma(t) = a(t)\mathbf{u}_1(t) + b(t)\mathbf{u}_2(t)$이다. $\mathbf{u}_1(t)$, $\mathbf{u}_2(t)$가 정규직교이므로 $a(t) = \langle \mathbf{t}_\gamma(t), \mathbf{u}_1(t) \rangle$, $b(t) = \langle \mathbf{t}_\gamma(t), \mathbf{u}_2(t) \rangle$이고 $a(t)^2 + b(t)^2 = \lVert \mathbf{t}_\gamma(t) \rVert^2 = 1$이다. 정칙 곡선의 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 연속미분가능하므로, 곡선의 계산 규칙 (3)의 내적 규칙에 의해 $a$, $b$는 미분가능하고
$$
\begin{aligned}
a' &= \langle \mathbf{t}_\gamma', \mathbf{u}_1 \rangle + \langle \mathbf{t}_\gamma, \mathbf{u}_1' \rangle, \\
b' &= \langle \mathbf{t}_\gamma', \mathbf{u}_2 \rangle + \langle \mathbf{t}_\gamma, \mathbf{u}_2' \rangle
\end{aligned}
$$
이며, 오른쪽은 연속인 곡선의 내적이므로 연속이다. 곧 $a$, $b$는 [[continuously-differentiable|연속미분가능]]하다. [[cross-product|외적]]의 (1)의 쌍선형성과 (1)에 의해 $\nu(p) \times \mathbf{t}_\gamma(t) = a(t)\mathbf{u}_2(t) - b(t)\mathbf{u}_1(t)$이다.

**(3)** 먼저 $\langle \mathbf{u}_1', \mathbf{u}_2 \rangle$를 계산한다. (1)의 증명의 $w_1$, $\rho_1$로 $\mathbf{u}_1 = \rho_1 w_1$이므로 $\mathbf{u}_1' = \rho_1' w_1 + \rho_1 w_1'$이다. $\langle w_1(t), \mathbf{u}_2(t) \rangle = G^{-1/2}\langle \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle = 0$(직교 매개화)이므로
$$
\begin{aligned}
&\langle \mathbf{u}_1'(t), \mathbf{u}_2(t) \rangle \\
&\quad = \frac{\langle w_1'(t), \partial_2 \mathbf{x}(p) \rangle}{\sqrt{E}\sqrt{G}} \\
&\quad = \frac{c_1'\langle \partial_1 \partial_1 \mathbf{x}, \partial_2 \mathbf{x} \rangle}{\sqrt{EG}} \\
&\qquad + \frac{c_2'\langle \partial_2 \partial_1 \mathbf{x}, \partial_2 \mathbf{x} \rangle}{\sqrt{EG}}
\end{aligned}
$$
이다(오른쪽의 편도함수는 $p$에서의 값, $c_j'$은 $t$에서의 값). 제2 기본 형식의 (1)의 (ii)에 의해 $\partial_2 \partial_1 \mathbf{x}(p) = \partial_1 \partial_2 \mathbf{x}(p)$이고, [[examples-of-curves-on-surfaces|곡면 위 곡선의 예]]의 (1)의 (i)에 의해 $\langle \partial_1 \partial_1 \mathbf{x}, \partial_2 \mathbf{x} \rangle = -\tfrac{1}{2}\partial_2 E$, $\langle \partial_1 \partial_2 \mathbf{x}, \partial_2 \mathbf{x} \rangle = \tfrac{1}{2}\partial_1 G$이다. 넣으면 $\langle \mathbf{u}_1'(t), \mathbf{u}_2(t) \rangle = \psi(t)$이다. 왼쪽은 연속인 곡선 $\mathbf{u}_1'$, $\mathbf{u}_2$의 내적이므로 $\psi$는 연속이다.

다음으로 $\mathbf{u}_1$, $\mathbf{u}_2$는 늘 정규직교이므로 실함수 $\langle \mathbf{u}_1, \mathbf{u}_1 \rangle$, $\langle \mathbf{u}_2, \mathbf{u}_2 \rangle$, $\langle \mathbf{u}_1, \mathbf{u}_2 \rangle$는 상수함수이고, 내적 규칙으로 미분하면
$$
\begin{aligned}
\langle \mathbf{u}_1', \mathbf{u}_1 \rangle &= 0, \quad \langle \mathbf{u}_2', \mathbf{u}_2 \rangle = 0, \\
\langle \mathbf{u}_2', \mathbf{u}_1 \rangle &= -\langle \mathbf{u}_1', \mathbf{u}_2 \rangle = -\psi
\end{aligned}
$$
이다. 곡선의 계산 규칙 (3)에 의해 $\mathbf{t}_\gamma' = a'\mathbf{u}_1 + a\mathbf{u}_1' + b'\mathbf{u}_2 + b\mathbf{u}_2'$이다. 법곡률과 측지 곡률의 (2)와 (2)의 둘째 식에 의해
$$
\begin{aligned}
&\kappa_{\mathrm{g}}^{\mathbf{x}}[c]\,\lVert \gamma' \rVert \\
&= \langle \mathbf{t}_\gamma',\ a\mathbf{u}_2 - b\mathbf{u}_1 \rangle \\
&= (ab' - ba') + a^2\langle \mathbf{u}_1', \mathbf{u}_2 \rangle \\
&\quad - ab\langle \mathbf{u}_1', \mathbf{u}_1 \rangle + ab\langle \mathbf{u}_2', \mathbf{u}_2 \rangle \\
&\quad - b^2\langle \mathbf{u}_2', \mathbf{u}_1 \rangle \\
&= (ab' - ba') + (a^2 + b^2)\psi
\end{aligned}
$$
이다(모두 $t$에서의 값. 첫 등식의 둘째 줄은 $\langle a'\mathbf{u}_1 + b'\mathbf{u}_2,\ a\mathbf{u}_2 - b\mathbf{u}_1 \rangle = ab' - ba'$이다). $a^2 + b^2 = 1$이므로 (3)의 식이다.

**(4)** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]와 연쇄 법칙에 의해 $a' = -\sin \theta \cdot \theta'$, $b' = \cos \theta \cdot \theta'$이므로 $ab' - ba' = (\cos^2 \theta + \sin^2 \theta)\,\theta' = \theta'$이다([[cosine-and-sine|코사인과 사인]]의 (4)). (3)에 넣으면 둘째 식이다.

**(5)** (i) $c'(t) = (\sigma, 0)$이므로 법곡률과 측지 곡률의 (5)에 의해 $\gamma'(t) = \sigma\,\partial_1 \mathbf{x}(p)$이고 $\lVert \gamma'(t) \rVert = \sqrt{E}$이다. 따라서 $a(t) = \sqrt{E}\sigma/\sqrt{E} = \sigma$, $b(t) = 0$이고, 상수함수이므로 $a' = b' = 0$이다. (3)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert = \psi(t) = -\sigma\,\partial_2 E/(2\sqrt{EG})$이다. (ii) 같은 길로 $c'(t) = (0, \sigma)$, $\lVert \gamma'(t) \rVert = \sqrt{G}$, $a = 0$, $b = \sigma$이고 $\psi(t) = \sigma\,\partial_1 G/(2\sqrt{EG})$이다. 두 식은 곡면 위 곡선의 예의 (1)의 (ii), (iii)의 마지막 식과 같다.
:::

## 예시와 반례

:::example[평면의 극좌표 위의 원]
$I = (0, \infty)$ 위의 $\alpha(t) = (t, 0)$의 [[surface-of-revolution|회전면]] $\mathbf{x}(q) = (q_1 \cos q_2,\ q_1 \sin q_2,\ 0)$($q_1 > 0$)은 평면의 극좌표이다. 회전면의 (1)에 의해 모든 $k$에서 $k$번 연속미분가능한 정칙 매개 곡면이고, [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (i)에 의해 직교 매개화이며 $E = 1$, $G = q_1^2$이다. $\partial_1 \mathbf{x}(q) = (\cos q_2, \sin q_2, 0)$, $\partial_2 \mathbf{x}(q) = (-q_1\sin q_2,\ q_1\cos q_2,\ 0)$이고 외적이 $(0, 0, q_1)$이므로 $\nu_{\mathbf{x}} = (0, 0, 1)$이다. 원 $c(t) = (r, t)$($r > 0$)에서는 $c' = (0, 1)$이므로 (5)의 (ii)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert = \partial_1 G/(2\sqrt{EG}) = 2r/(2r) = 1$이고, 속력이 $r$이므로 측지 곡률은 $1/r$이다. 이것은 평면에서 반지름 $r$인 원을 시계 반대 방향으로 돌 때의 부호 곡률 $1/r$과 같다.

좌표 곡선이 아닌 곡선으로, 같은 $\mathbf{x}$ 위에서 $c(t) = (1 + t, t)$($t > -1$)를 보자. $c' = (1, 1)$, $\lVert \gamma' \rVert = \sqrt{1 + (1 + t)^2}$이고 $a = 1/\sqrt{1 + (1 + t)^2}$, $b = (1 + t)/\sqrt{1 + (1 + t)^2}$, $\psi = 2(1 + t)/(2(1 + t)) = 1$이다. $s = 1 + t$로 두면 $ab' - ba' = 1/(1 + s^2)$이므로 (3)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c]\,\lVert \gamma' \rVert = 1 + 1/(1 + s^2)$이다. 한편 $\gamma(t) = s(\cos t, \sin t, 0)$은 평면의 곡선이므로 법곡률과 측지 곡률의 (4)의 행렬식으로 직접 계산하면 $\gamma' = (\cos t - s\sin t,\ \sin t + s\cos t,\ 0)$, $\gamma'' = (-2\sin t - s\cos t,\ 2\cos t - s\sin t,\ 0)$이고 $\det[\nu\ \gamma'\ \gamma''] = s^2 + 2$, $\lVert \gamma' \rVert^2 = 1 + s^2$이어서 $\kappa_{\mathrm{g}}\lVert \gamma' \rVert = (s^2 + 2)/(1 + s^2)$로 같은 값이다.
:::

:::counterexample[틀이 도는 몫만으로는 측지 곡률이 정해지지 않는다]
(3)에서 $\psi$는 곡선이 지나는 점과 속도만으로 정해지지만, 측지 곡률에는 $ab' - ba'$도 들어간다. 위 예의 극좌표에서 $c(t) = (1 + t, t)$의 $t = 0$에서의 점 $(1, 0)$과 속도 $(1, 1)$을 그대로 갖는 다른 곡선 $\tilde{c}(t) = (1 + t + t^2, t)$를 보자. $\psi(0)$은 두 곡선에서 같은 값 $1$이다. 그런데 $\tilde{c}$에서는 $s = 1 + t + t^2$, $c' = (1 + 2t, 1)$이고, 법곡률과 측지 곡률의 (4)로 계산하면 $t = 0$에서 $\kappa_{\mathrm{g}}\lVert \gamma' \rVert = (s^2 + 2c_1'^2 - s c_1'')/(c_1'^2 + s^2) = (1 + 2 - 2)/2 = 1/2$이어서, $c$의 값 $3/2$와 다르다. 달라진 것은 단위 접벡터가 틀에 대하여 도는 빠르기 $ab' - ba'$이다.
:::

## 확인 질문

:::check[u-곡선의 방향을 뒤집으면 (5)의 (i)의 식의 부호는?]
바뀐다. $c(t) = (-t, v_0)$이면 $\sigma = -1$이어서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert = \partial_2 E/(2\sqrt{EG})$이다. 이것은 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (6)에서 방향을 뒤집는 다시 매기기가 측지 곡률의 부호를 바꾸는 것과 맞는다.
:::

:::check[E 와 G 가 상수인 직교 매개화에서 측지 곡률은?]
$\partial_2 E = \partial_1 G = 0$이므로 $\psi = 0$이고, (3)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c]\,\lVert \gamma' \rVert = ab' - ba'$이다. 특히 좌표 곡선, 그리고 $a$, $b$가 상수인 곡선은 측지 곡률이 $0$이다. 예를 들어 [[examples-of-curves-on-surfaces|곡면 위 곡선의 예]]의 (5)의 원기둥($E = 1$, $G = r^2$)에서 매개변수 평면의 직선 $c(t) = q + t(m, n)$은 $a = m/\sqrt{m^2 + r^2n^2}$, $b = rn/\sqrt{m^2 + r^2n^2}$이 상수여서 측지 곡률이 $0$이고, 그 항목의 (5)와 같다.
:::
