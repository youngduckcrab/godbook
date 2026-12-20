---
title: 곡면 위 곡선의 예
title_en: Examples of Curves on Surfaces
aliases: [좌표 곡선의 측지 곡률, 위선의 측지 곡률, geodesic curvature of coordinate curves, geodesic curvature of a latitude circle]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "직교 매개화에서 좌표 곡선의 법곡률과 측지 곡률을 제1·제2 기본 형식의 성분과 그 편도함수로 적고, 이것으로 회전면의 경선과 위선, 구면의 위선, 나선면의 나선을 계산한다. 원기둥에서는 매개변수 평면의 직선을 따라가는 곡선의 측지 곡률이 모두 0 이다."
requires: [real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, square-root-exists, absolute-value, cosine-and-sine, derivatives-of-cosine-and-sine, derivative, derivative-rules, chain-rule, interval, curves-and-mean-value-inequality, regular-curve, curvature-of-a-curve, partial-derivative, symmetry-of-mixed-partial-derivatives, positively-oriented-orthonormal-basis, cross-product, regular-parametrized-surface, examples-of-parametrized-surfaces, surface-of-revolution, unit-normal-of-parametrized-surface, first-fundamental-form, angle-and-orthogonal-parametrization, second-fundamental-form, shape-operator, examples-of-shape-operator, curvatures-of-surface-of-revolution, curve-on-a-parametrized-surface, darboux-frame, normal-and-geodesic-curvature, normal-curvature-and-shape-operator]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "3.1 Holonomy and the Gauss-Bonnet Theorem, Proposition 1.1, p.80; Example 1, Proposition 1.3, p.81; p.84; 2.2 The Gauss Map and the Second Fundamental Form, Example 4, p.48; 2.2 Exercises, 연습문제 5, p.53; 연습문제 12, p.54; 2.4 Covariant Differentiation, Parallel Translation, and Geodesics, 2.4 Exercises, 연습문제 4, 5, p.75; 3.3 Surface Theory with Differential Forms, p.105, 3.3 Exercises, 연습문제 2, p.105"
    checked: original
    note: "출처의 Proposition 1.1 은 직교 매개화에서 e₁ = x_u/√E, e₂ = x_v/√G 로 두고 곡선 α(t) = x(u(t), v(t)) 를 따라 φ₁₂ = e₁′·e₂ 가 'φ₁₂ = (1/(2√(EG)))(−E_v u′ + G_u v′)' 임을 'the key point is to take full advantage of the orthogonality of x_u and x_v' 로 보이고, Proposition 1.3 은 호의 길이 매개화에서 T = cos θ e₁ + sin θ e₂ 일 때 'κ_g(s) = φ₁₂(s) + θ′(s)' 라 한다. (1)의 (ii)와 (iii)이 θ 가 상수인 좌표 곡선(θ = 0, π 또는 π/2, 3π/2)에서 이 식을 일반 속력으로 진술한 것이고, 증명은 출처의 계산과 같은 길이다. (1)의 (i)은 출처가 증명에서 'by the formulas … on p. 58' 로 넘기는 내적의 식이다. Example 1 은 단위구의 위도선 u = u₀(출처의 u 는 북극에서 잰 각)에서 v = t 로 매개화해 φ₁₂ = cos u₀ 를 계산하고, 호의 길이로 매개화하면 φ₁₂(s) = cot u₀ 라 적는다. 같은 절 p.84 는 v-곡선에서 θ = π/2 이므로 κ_g = φ₁₂(s) = cot u₀ 라 하고, 3.3절 본문 p.105 도 ω₁₂ = cos u dv 로 κ_g = cot u₀ 를 얻는다. (3)이 이 사이트의 구면 좌표(적도에서 잰 위도 p₁, 반지름 r)로 같은 곡선을 계산한 것이다. 이 사이트의 띠 위의 구면 좌표는 바늘이 안쪽을 향하고(examples-of-shape-operator (1)(iii)의 σ = −1) 북반구의 위선에서 측지 곡률이 음수가 되므로, 출처의 양수 cot u₀ 와는 부호가 다르다. 크기는 r = 1 이고 출처의 극각이 π/2 − u₀ 일 때 같다. 연습문제 2.4.4 는 위도선의 측지 곡률을 '(a) directly, (b) by applying the result of Exercise 2' 로 구하게 하고, 연습문제 2.2.12(a) 는 'Apply Meusnier's Formula to a latitude circle on a sphere of radius a to calculate the normal curvature' 이다. (3)의 법곡률과 곡률이 이것들이다. 연습문제 2.4.5(p.75)는 꼭지각이 2α 인 직원뿔 (u tan α cos v, u tan α sin v, u) 의 원 u = u₀ 의 측지 곡률을 구하고 원뿔을 펼친 'pacman' 그림의 원의 곡률과 맞는지 확인하라 한다. 확인 질문 '원뿔의 위선의 법곡률과 측지 곡률은?'이 같은 곡선을 다룬다. 3.3절의 연습문제 2 는 다르부 틀을 따라 'Show that as a 1-form on α, ω₁₂ = κ_g ω₁' 을 보이게 한다. 2.2절 Example 4 는 나선면의 생성선과 나선이 점근 곡선이라 하고 계산은 연습문제 5 로 넘긴다. 연습문제 5 는 'Prove by calculation that any one of the helices α(t) = (a cos t, a sin t, bt) is an asymptotic curve on the helicoid' 이고 생성선이 점근 곡선인 까닭도 묻는다. (4)의 법곡률이 이것들이다."
  - ref: petrunin-curves-and-surfaces
    loc: "11 Curves in a surface, A Darboux frame, p.98–99, surfaces-curvature.tex:449–517; B Euler's formula, 11.7 Exercise, p.100, surfaces-curvature.tex:591–615; 11.9 Exercise, p.101, surfaces-curvature.tex:638–642; 해답 11.9, p.196, sol-new.tex:1467"
    checked: original
    note: "출처는 단위 속력 곡선의 가속도를 γ″ = k_g·μ + k_n·ν 으로 나누어 측지 곡률과 법곡률을 정한다. 11.7 Exercise 는 단위 속력 생성 곡선 (x(s), y(s)) 의 회전면(x축 둘레)에서 'Show that |x′(s)|/y(s) and −y″(s)/|x′(s)| are the principal curvatures of Σ ... in the direction of the corresponding parallel and meridian' 이라 하고, (2)의 위선과 경선의 법곡률이 이 주곡률이다(이 사이트는 z축 둘레로 돌린다). 11.9 Exercise 는 나선면을 s(u, v) = (u·sin v, u·cos v, v) 로 매개화하고(이 사이트의 나선면에서 b = 1 이고 앞의 두 성분이 바뀐 꼴), 그 해답은 좌표 곡선 α_v : u ↦ s(u, v), β_u : v ↦ s(u, v) 가 'asymptotic; that is, they have vanishing normal curvature' 라 한다. (4)의 나선과 생성선의 법곡률이 이것이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 이계 편도함수 $\partial_m \partial_\ell \mathbf{x}(p)$와 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$는 [[second-fundamental-form|제2 기본 형식]], $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 직교 매개화는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], 실함수의 편도함수 $\partial_j E_{\mathbf{x}}(p)$는 [[partial-derivative|편도함수와 방향 미분계수]], 회전면 $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$은 [[surface-of-revolution|회전면]], $k_\alpha$와 $\lambda_\alpha$는 [[curvatures-of-surface-of-revolution|회전면의 곡률]], 법곡률 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$와 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 것이다. 구간은 [[interval]], 정칙 곡선은 [[regular-curve|정칙 곡선과 단위 접벡터]], 곡선의 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]], $\cos$, $\sin$은 [[cosine-and-sine|코사인과 사인]]의 것이다. 원기둥, 구면 좌표, 나선면과 그 수 $r$, $b$는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5), (4), (7)의 것이다.

1. (직교 매개화의 좌표 곡선) $U$가 $\mathbb{R}^2$의 열린집합이고 $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 직교 매개화라 하자.
   - (i) 모든 $p \in U$와 $j \in \{1, 2\}$에서 $\partial_j E_{\mathbf{x}}(p)$와 $\partial_j G_{\mathbf{x}}(p)$가 있다. $p$에서의 값을 $(p)$와 아래첨자 $\mathbf{x}$ 없이 쓰면
     $$
     \begin{aligned}
     \langle \partial_2 \partial_1 \mathbf{x}, \partial_1 \mathbf{x} \rangle &= \tfrac{1}{2}\partial_2 E, \\
     \langle \partial_1 \partial_2 \mathbf{x}, \partial_2 \mathbf{x} \rangle &= \tfrac{1}{2}\partial_1 G, \\
     \langle \partial_1 \partial_1 \mathbf{x}, \partial_2 \mathbf{x} \rangle &= -\tfrac{1}{2}\partial_2 E, \\
     \langle \partial_2 \partial_2 \mathbf{x}, \partial_1 \mathbf{x} \rangle &= -\tfrac{1}{2}\partial_1 G
     \end{aligned}
     $$
     이다.
   - (ii) $\sigma \in \{1, -1\}$, $\tau$, $v_0$이 실수이고 $J$가 구간이며 모든 $t \in J$에서 $(\sigma t + \tau, v_0) \in U$라 하자. $c(t) = (\sigma t + \tau, v_0)$으로 정한 $c : J \to \mathbb{R}^2$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이고, $\gamma = \mathbf{x} \circ c$, $t \in J$, $p = c(t)$이며 $E$, $G$, $L$과 $\partial_2 E$가 $p$에서의 $E_{\mathbf{x}}$, $G_{\mathbf{x}}$, $L_{\mathbf{x}}$, $\partial_2 E_{\mathbf{x}}$의 값이면
     $$
     \begin{aligned}
     \lVert \gamma'(t) \rVert &= \sqrt{E}, \\
     \kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) &= \frac{L}{E}, \\
     \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,\lVert \gamma'(t) \rVert &= -\frac{\sigma\,\partial_2 E}{2\sqrt{EG}}
     \end{aligned}
     $$
     이다.
   - (iii) (ii)의 $\sigma$, $\tau$, $J$와 실수 $u_0$에 대하여 모든 $t \in J$에서 $(u_0, \sigma t + \tau) \in U$이고 $d(t) = (u_0, \sigma t + \tau)$라 하자. $d$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이고, $\eta = \mathbf{x} \circ d$, $t \in J$, $p = d(t)$이며 $E$, $G$, $N$과 $\partial_1 G$가 $p$에서의 값이면
     $$
     \begin{aligned}
     \lVert \eta'(t) \rVert &= \sqrt{G}, \\
     \kappa_{\mathrm{n}}^{\mathbf{x}}[d](t) &= \frac{N}{G}, \\
     \kappa_{\mathrm{g}}^{\mathbf{x}}[d](t)\,\lVert \eta'(t) \rVert &= \frac{\sigma\,\partial_1 G}{2\sqrt{EG}}
     \end{aligned}
     $$
     이다.
2. (회전면의 경선과 위선) $I$가 구간이면서 $\mathbb{R}$의 열린집합이고 $\alpha : I \to \mathbb{R}^2$가 $2$번 연속미분가능한 정칙 곡선이며 모든 $t \in I$에서 $\alpha_1(t) > 0$이라 하자. 실수 $v$에 대하여 경선을 주는 $c(t) = (t, v)$($t \in I$)와, $t_0 \in I$에 대하여 위선을 주는 $d(s) = (t_0, s)$($s \in \mathbb{R}$)에서
   $$
   \begin{aligned}
   \kappa_{\mathrm{n}}^{\mathbf{x}_\alpha}[c](t) &= k_\alpha(t), \\
   \kappa_{\mathrm{g}}^{\mathbf{x}_\alpha}[c](t) &= 0, \\
   \kappa_{\mathrm{n}}^{\mathbf{x}_\alpha}[d](s) &= \lambda_\alpha(t_0), \\
   \kappa_{\mathrm{g}}^{\mathbf{x}_\alpha}[d](s) &= \frac{\alpha_1'(t_0)}{\alpha_1(t_0)\,\lVert \alpha'(t_0) \rVert}
   \end{aligned}
   $$
   이고, $\eta = \mathbf{x}_\alpha \circ d$의 곡률은 $\kappa_\eta(s) = 1/\alpha_1(t_0)$이다.
3. (구면의 위선) $r > 0$이고 $\mathbf{x}$가 구면 좌표, $S = \{p \in \mathbb{R}^2 : |p_1| < \pi/2\}$라 하자. $-\pi/2 < u_0 < \pi/2$이고 $d(s) = (u_0, s)$($s \in \mathbb{R}$), $\eta = \mathbf{x} \circ d$이면
   $$
   \begin{aligned}
   \kappa_{\mathrm{n}}^{\mathbf{x}|_S}[d](s) &= \frac{1}{r}, \\
   \kappa_{\mathrm{g}}^{\mathbf{x}|_S}[d](s) &= -\frac{\sin u_0}{r\cos u_0}, \\
   \kappa_\eta(s) &= \frac{1}{r\cos u_0}
   \end{aligned}
   $$
   이다. 특히 적도($u_0 = 0$)의 측지 곡률은 $0$이고, $0 < u_0$이면 측지 곡률은 음수, $u_0 < 0$이면 양수이다. 또 실수 $v$에 대하여 $c(t) = (t, v)$($|t| < \pi/2$)이면 $\kappa_{\mathrm{n}}^{\mathbf{x}|_S}[c](t) = 1/r$, $\kappa_{\mathrm{g}}^{\mathbf{x}|_S}[c](t) = 0$이다.
4. (나선면의 나선과 생성선) $\mathbf{x}$가 나선면 $\mathbf{x}(p) = (p_1\cos p_2,\ p_1\sin p_2,\ bp_2)$($b \ne 0$)라 하자. 실수 $a$에 대하여 $d(t) = (a, t)$($t \in \mathbb{R}$), $\eta = \mathbf{x} \circ d$, 곧 $\eta(t) = (a\cos t,\ a\sin t,\ bt)$이면
   $$
   \begin{aligned}
   \kappa_{\mathrm{n}}^{\mathbf{x}}[d](t) &= 0, \\
   \kappa_{\mathrm{g}}^{\mathbf{x}}[d](t) &= \frac{a}{a^2 + b^2}, \\
   \kappa_\eta(t) &= \frac{|a|}{a^2 + b^2}
   \end{aligned}
   $$
   이다. 실수 $v$에 대하여 $c(t) = (t, v)$($t \in \mathbb{R}$)이면 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이다.
5. (원기둥) $\mathbf{x}$가 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$($r > 0$)이고, $q \in \mathbb{R}^2$, 실수 $m$, $n$이 $(m, n) \ne 0_{\mathbb{R}^2}$이며 $c(t) = q + t(m, n)$($t \in \mathbb{R}$), $\gamma = \mathbf{x} \circ c$라 하자. 그러면 모든 $t$에서
   $$
   \begin{aligned}
   \kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) &= 0, \\
   \kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) &= \kappa_\gamma(t) = \frac{rn^2}{m^2 + r^2n^2}
   \end{aligned}
   $$
   이다. 곧 원기둥의 수평원($m = 0$), 생성선($n = 0$), 나선($mn \ne 0$)의 측지 곡률은 모두 $0$이다.
:::

:::english
1. Let $\mathbf{x}$ be a $C^2$ orthogonal parametrization ($F_{\mathbf{x}} = 0$). Then $\langle \partial_2\partial_1\mathbf{x}, \partial_1\mathbf{x} \rangle = \tfrac12\partial_2 E$, $\langle \partial_1\partial_2\mathbf{x}, \partial_2\mathbf{x} \rangle = \tfrac12\partial_1 G$, $\langle \partial_1\partial_1\mathbf{x}, \partial_2\mathbf{x} \rangle = -\tfrac12\partial_2 E$, $\langle \partial_2\partial_2\mathbf{x}, \partial_1\mathbf{x} \rangle = -\tfrac12\partial_1 G$. For $c(t) = (\sigma t + \tau, v_0)$ with $\sigma = \pm1$: $\kappa_{\mathrm{n}} = L/E$ and $\kappa_{\mathrm{g}}\lVert\gamma'\rVert = -\sigma\,\partial_2 E/(2\sqrt{EG})$. For $d(t) = (u_0, \sigma t + \tau)$: $\kappa_{\mathrm{n}} = N/G$ and $\kappa_{\mathrm{g}}\lVert\eta'\rVert = \sigma\,\partial_1 G/(2\sqrt{EG})$.
2. On a surface of revolution, meridians have $\kappa_{\mathrm{n}} = k_\alpha$, $\kappa_{\mathrm{g}} = 0$; the parallel at $t_0$ has $\kappa_{\mathrm{n}} = \lambda_\alpha(t_0)$, $\kappa_{\mathrm{g}} = \alpha_1'(t_0)/(\alpha_1(t_0)\lVert\alpha'(t_0)\rVert)$ and curvature $1/\alpha_1(t_0)$.
3. On the sphere of radius $r$ (spherical coordinates on the strip), the latitude circle $p_1 = u_0$ has $\kappa_{\mathrm{n}} = 1/r$, $\kappa_{\mathrm{g}} = -\sin u_0/(r\cos u_0)$ and curvature $1/(r\cos u_0)$; meridians have $\kappa_{\mathrm{n}} = 1/r$, $\kappa_{\mathrm{g}} = 0$.
4. On the helicoid, the helix $(a\cos t, a\sin t, bt)$ has $\kappa_{\mathrm{n}} = 0$, $\kappa_{\mathrm{g}} = a/(a^2 + b^2)$, curvature $|a|/(a^2 + b^2)$; rulings have both curvatures $0$.
5. On the cylinder, every curve $c(t) = q + t(m, n)$ has $\kappa_{\mathrm{g}} = 0$ and $\kappa_{\mathrm{n}} = \kappa_\gamma = rn^2/(m^2 + r^2n^2)$.
:::

## 직관

직교 매개화에서 $t$에서의 값이 $(t, v_0)$인 좌표 곡선은 접평면의 틀 $E^{-1/2}\partial_1 \mathbf{x}$, $G^{-1/2}\partial_2 \mathbf{x}$의 첫째 축을 따라 달립니다. 측지 곡률은 그 진행 방향이 접평면 안에서 둘째 축 쪽으로 돌아가는 빠르기인데, 첫째 축의 길이 $\sqrt{E}$가 $v$ 방향으로 늘어나는 정도 $\partial_2 E$가 바로 그 돌아감을 만듭니다. 좌표선들이 한쪽으로 벌어지면 그 사이를 달리는 좌표 곡선은 좁은 쪽으로 휘어 보이기 때문입니다. 그래서 $E$가 $v$에 기대지 않으면 $u$-곡선은 측지 곡률이 $0$이고, 회전면의 경선이 그렇습니다.

위선은 반지름 $\alpha_1(t_0)$인 원이므로 곡률은 늘 $1/\alpha_1(t_0)$입니다. 이 곡률이 곡면 바늘 쪽 몫(법곡률)과 접평면 쪽 몫(측지 곡률)으로 나뉘고, 그 비율은 위선이 놓인 자리에서 곡면이 축과 이루는 기울기가 정합니다. 구면의 적도에서는 바늘이 원의 중심을 향하므로 곡률이 모두 법곡률이고 측지 곡률은 $0$입니다. 적도에서 멀어질수록 원은 작아지는데 법곡률은 $1/r$ 그대로이므로, 늘어난 곡률은 측지 곡률이 맡습니다. 원기둥에서는 매개변수 평면의 직선이 곡면을 펼친 평면의 직선이어서 측지 곡률이 모두 $0$입니다.

## 증명

:::idea
(1)은 $F = 0$을 편미분해 이계 편도함수와 일계 편도함수의 내적을 $E$, $G$의 편도함수로 바꾸고, 좌표 곡선의 다르부 틀이 직교 매개화의 정규직교 틀 $E^{-1/2}\partial_1 \mathbf{x}$, $G^{-1/2}\partial_2 \mathbf{x}$와 바늘이라는 것을 쓴다. (2)–(4)는 (1)에 각 곡면의 $E$, $G$, $L$, $N$을 넣고, 곡률은 법곡률과 측지 곡률의 (3)으로 구한다. (5)는 가속도가 바늘의 실수배라는 것에서 바로 나온다.
:::

:::hint[힌트 1]
$E_{\mathbf{x}} = \langle \partial_1 \mathbf{x}, \partial_1 \mathbf{x} \rangle$을 성분의 제곱의 합으로 쓰고 편도함수의 곱의 규칙을 쓴다. $F_{\mathbf{x}}$는 상수 $0$이므로 편도함수가 $0$이다.
:::

:::hint[힌트 2]
$c(t) = (\sigma t + \tau, v_0)$에서 $\mathbf{t}_\gamma = \sigma E^{-1/2}\partial_1 \mathbf{x}$이다. 다르부 틀의 (3)의 (ii)로 $\nu_{\mathbf{x}} \times \mathbf{t}_\gamma$를 구한다.
:::

:::proof
**(1)** (i) $p \in U$라 하자. [[first-fundamental-form|제1 기본 형식]]의 정의와 표준내적의 정의에 의해 $E_{\mathbf{x}} = \sum_{r=1}^{3} ((\partial_1 \mathbf{x})_r)^2$이고 $F_{\mathbf{x}} = \sum_{r=1}^{3} (\partial_1 \mathbf{x})_r (\partial_2 \mathbf{x})_r$, $G_{\mathbf{x}} = \sum_{r=1}^{3} ((\partial_2 \mathbf{x})_r)^2$이다(아래첨자 $r$은 성분의 번호이다). [[second-fundamental-form|제2 기본 형식]]의 (1)의 (i)에 의해 $\ell, m \in \{1, 2\}$에서 $(\partial_\ell \mathbf{x})_r$의 $m$번째 편도함수가 $p$에서 있고 그 값은 $\partial_m \partial_\ell \mathbf{x}(p)$의 $r$번째 성분이다. [[partial-derivative|편도함수와 방향 미분계수]]의 (5)의 곱과 합의 규칙에 의해 $\partial_m E_{\mathbf{x}}(p)$, $\partial_m F_{\mathbf{x}}(p)$, $\partial_m G_{\mathbf{x}}(p)$가 있고
$$
\begin{aligned}
\partial_m E_{\mathbf{x}}(p) &= 2\langle \partial_m \partial_1 \mathbf{x}(p), \partial_1 \mathbf{x}(p) \rangle, \\
\partial_m G_{\mathbf{x}}(p) &= 2\langle \partial_m \partial_2 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle, \\
\partial_m F_{\mathbf{x}}(p) &= \langle \partial_m \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle \\
&\quad + \langle \partial_1 \mathbf{x}(p), \partial_m \partial_2 \mathbf{x}(p) \rangle
\end{aligned}
$$
이다. $m = 2$로 둔 첫 식과 $m = 1$로 둔 둘째 식이 처음 두 등식이다. 직교 매개화이므로 $F_{\mathbf{x}}$는 상수 $0$이고, 편도함수와 방향 미분계수의 (6)의 (i)에 의해 $\partial_m F_{\mathbf{x}}(p) = 0$이다. 제2 기본 형식의 (1)의 (ii)에 의해 $\partial_1 \partial_2 \mathbf{x}(p) = \partial_2 \partial_1 \mathbf{x}(p)$이다. $m = 1$이면
$$
\begin{aligned}
&\langle \partial_1 \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle \\
&\quad = -\langle \partial_1 \mathbf{x}(p), \partial_2 \partial_1 \mathbf{x}(p) \rangle \\
&\quad = -\tfrac{1}{2}\partial_2 E_{\mathbf{x}}(p)
\end{aligned}
$$
이고, $m = 2$이면 같은 식으로 $\langle \partial_2 \partial_2 \mathbf{x}(p), \partial_1 \mathbf{x}(p) \rangle = -\langle \partial_2 \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle = -\langle \partial_1 \partial_2 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle = -\tfrac{1}{2}\partial_1 G_{\mathbf{x}}(p)$이다.

(ii) $c(t) = (\tau, v_0) + t(\sigma, 0)$이고 $(\sigma, 0) \ne 0_{\mathbb{R}^2}$이므로 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (i)에 의해 $c$는 $2$번 연속미분가능한 정칙 곡선이고, $c' = (\sigma, 0)$, $c'' = 0_{\mathbb{R}^2}$이다. [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (5)에 의해 $\gamma'(t) = \sigma\,\partial_1 \mathbf{x}(p)$이고 $\gamma''(t) = \sigma^2\,\partial_1 \partial_1 \mathbf{x}(p) = \partial_1 \partial_1 \mathbf{x}(p)$이다. 따라서 $\lVert \gamma'(t) \rVert = \sqrt{E}$이고, $b_1 = E^{-1/2}\partial_1 \mathbf{x}(p)$, $b_2 = G^{-1/2}\partial_2 \mathbf{x}(p)$(두 글자는 이 증명 안에서만 쓴다)로 두면 $\mathbf{t}_\gamma(t) = \sigma b_1$이다. [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (3)의 (iii)에 의해 $b_1, b_2, \nu_{\mathbf{x}}(p)$는 양의 방향 정규직교 기저이므로 $\det[b_1 \;\; b_2 \;\; \nu_{\mathbf{x}}(p)] = 1$이고([[positively-oriented-orthonormal-basis|ℝ³ 의 양의 방향 정규직교 기저]]의 정의), [[darboux-frame|다르부 틀]]의 (3)의 (ii)에 의해 $\nu_{\mathbf{x}}(p) \times b_1 = b_2$, $\nu_{\mathbf{x}}(p) \times b_2 = -b_1$이다. [[cross-product|외적]]의 (1)에 의해 $\nu_{\mathbf{x}}(p) \times \mathbf{t}_\gamma(t) = \sigma b_2$이다. 정의에 넣으면 제2 기본 형식의 정의에 의해
$$
\begin{aligned}
\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) &= \frac{\langle \partial_1 \partial_1 \mathbf{x}(p), \nu_{\mathbf{x}}(p) \rangle}{E} \\
&= \frac{L}{E}, \\
\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) &= \frac{\sigma\langle \partial_1 \partial_1 \mathbf{x}(p), \partial_2 \mathbf{x}(p) \rangle}{E\sqrt{G}}
\end{aligned}
$$
이고, (i)에 의해 둘째 값은 $-\sigma\,\partial_2 E/(2E\sqrt{G})$이다. 양쪽에 $\sqrt{E}$를 곱하면 [[square-root-exists|제곱근의 존재]]의 (2)의 $\sqrt{E}\sqrt{G} = \sqrt{EG}$에 의해 마지막 식이다.

(iii) 같은 길로 $\eta'(t) = \sigma\,\partial_2 \mathbf{x}(p)$, $\eta''(t) = \partial_2 \partial_2 \mathbf{x}(p)$, $\mathbf{t}_\eta(t) = \sigma b_2$, $\nu_{\mathbf{x}}(p) \times \mathbf{t}_\eta(t) = -\sigma b_1$이다. 따라서 $\kappa_{\mathrm{n}}^{\mathbf{x}}[d](t) = N/G$이고 $\kappa_{\mathrm{g}}^{\mathbf{x}}[d](t) = -\sigma\langle \partial_2 \partial_2 \mathbf{x}(p), \partial_1 \mathbf{x}(p) \rangle/(G\sqrt{E}) = \sigma\,\partial_1 G/(2G\sqrt{E})$이며, $\sqrt{G}$를 곱하면 마지막 식이다.

**(2)** [[surface-of-revolution|회전면]]의 (1)에 의해 $\mathbf{x}_\alpha$는 $2$번 연속미분가능한 정칙 매개 곡면이고, 각과 직교 매개화의 (5)의 (i)에 의해 직교 매개화이며 $E(p) = \lVert \alpha'(p_1) \rVert^2$, $G(p) = \alpha_1(p_1)^2$이다($E$, $G$는 $E_{\mathbf{x}_\alpha}$, $G_{\mathbf{x}_\alpha}$). 실수 $s$에 대하여 $E((p_1, s)) = E(p)$이므로 편도함수의 정의에 의해 $\partial_2 E(p) = 0$이다. 실수 $t \in I$에 대하여 $G((t, p_2)) = \alpha_1(t)^2$이므로 편도함수의 정의와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4)에 의해 $\partial_1 G(p) = 2\alpha_1(p_1)\alpha_1'(p_1)$이다. [[curvatures-of-surface-of-revolution|회전면의 곡률]]의 (1)에 의해 $L/E = k_\alpha(p_1)$, $N/G = \lambda_\alpha(p_1)$이다. (1)의 (ii)를 $\sigma = 1$, $\tau = 0$, $v_0 = v$에 쓰면 경선의 두 식이 나온다. (1)의 (iii)을 $u_0 = t_0$에 쓰면 $\kappa_{\mathrm{n}} = \lambda_\alpha(t_0)$이고, $\lVert \eta'(s) \rVert = \alpha_1(t_0)$이므로
$$
\begin{aligned}
\kappa_{\mathrm{g}}^{\mathbf{x}_\alpha}[d](s) &= \frac{2\alpha_1\alpha_1'}{2\lVert \alpha' \rVert \alpha_1 \cdot \alpha_1} \\
&= \frac{\alpha_1'}{\alpha_1 \lVert \alpha' \rVert}
\end{aligned}
$$
이다(오른쪽은 $t_0$에서의 값). 법곡률과 측지 곡률의 (3)에 의해 $\kappa_\eta(s)^2$은 두 곡률의 제곱의 합이고, $\lambda_\alpha = \alpha_2'/(\alpha_1\lVert \alpha' \rVert)$이므로
$$
\begin{aligned}
\kappa_\eta(s)^2 &= \frac{(\alpha_2')^2 + (\alpha_1')^2}{\alpha_1^2\lVert \alpha' \rVert^2} \\
&= \frac{1}{\alpha_1^2}
\end{aligned}
$$
이다. $\kappa_\eta(s) \ge 0$이고 $\alpha_1 > 0$이므로 $\kappa_\eta(s) = 1/\alpha_1(t_0)$이다.

**(3)** 회전면의 (5)의 (i)에 의해 $\mathbf{x}|_S$는 $I = \{t : -\pi/2 < t < \pi/2\}$ 위의 $\alpha(t) = (r\cos t,\ r\sin t)$의 회전면이고 $U_I = S$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]에 의해 $\alpha'(t) = (-r\sin t,\ r\cos t)$, $\lVert \alpha'(t) \rVert = r$이고, $\alpha_1(t) = r\cos t > 0$이다. [[examples-of-shape-operator|모양 연산자의 예]]의 (1)의 (iii)에 의해 띠 $S$ 위에서 그 항목의 부호 $\sigma$는 $-1$이고(이 증명의 $\sigma$와는 다른 수이다), 그 (1)의 (ii)에 의해 모든 단위 접벡터 $v$에서 $\langle \operatorname{Shape}(v), v \rangle = \langle r^{-1}v, v \rangle = 1/r$이므로 [[normal-curvature-and-shape-operator|법곡률은 방향에만 의존한다]]의 (1)에 의해 모든 곡선의 법곡률은 $1/r$이다. (2)에 의해 위선의 측지 곡률은 $(-r\sin u_0)/(r\cos u_0 \cdot r) = -\sin u_0/(r\cos u_0)$, 곡률은 $1/(r\cos u_0)$이고, 경선의 측지 곡률은 $0$이다. $-\pi/2 < u_0 < \pi/2$에서 $\cos u_0 > 0$이고 $\sin u_0$의 부호는 $u_0$의 부호와 같으므로([[cosine-and-sine|코사인과 사인]]) 부호에 관한 문장이 나온다.

**(4)** [[examples-of-shape-operator|모양 연산자의 예]]의 (4)에 의해 모든 $p$에서 $E = 1$, $F = 0$, $G = b^2 + p_1^2$, $L = N = 0$이므로 $\mathbf{x}$는 직교 매개화이고, [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (7)에 의해 모든 $k$에서 $k$번 연속미분가능하다. $\partial_2 E = 0$이고, 실수 $t$에서 $G((t, p_2)) = b^2 + t^2$이므로 $\partial_1 G(p) = 2p_1$이다. (1)의 (iii)을 $u_0 = a$, $\sigma = 1$, $\tau = 0$에 쓰면 $\kappa_{\mathrm{n}}^{\mathbf{x}}[d](t) = 0/G = 0$이고 $\lVert \eta'(t) \rVert = \sqrt{a^2 + b^2}$이므로
$$
\kappa_{\mathrm{g}}^{\mathbf{x}}[d](t) = \frac{2a}{2(a^2 + b^2)} = \frac{a}{a^2 + b^2}
$$
이다. 법곡률과 측지 곡률의 (3)에 의해 $\kappa_\eta(t)^2 = a^2/(a^2 + b^2)^2$이고 $\kappa_\eta(t) \ge 0$이므로 $\kappa_\eta(t) = |a|/(a^2 + b^2)$이다. (1)의 (ii)를 $v_0 = v$에 쓰면 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) = L/E = 0$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이다.

**(5)** 정칙 곡선의 (4)의 (i)에 의해 $c$는 $2$번 연속미분가능한 정칙 곡선이다. $\gamma(t) = (r\cos(q_2 + nt),\ r\sin(q_2 + nt),\ q_1 + mt)$이고, 코사인과 사인의 도함수와 [[chain-rule|연쇄 법칙]]에 의해 성분마다 미분하면($\theta = q_2 + nt$로 두고)
$$
\begin{aligned}
\gamma'(t) &= (-rn\sin\theta,\ rn\cos\theta,\ m), \\
\gamma''(t) &= -rn^2(\cos\theta,\ \sin\theta,\ 0)
\end{aligned}
$$
이다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (v)에 의해 $\nu_{\mathbf{x}}(c(t)) = (-\cos\theta, -\sin\theta, 0)$이므로 $\gamma''(t) = rn^2\,\nu_{\mathbf{x}}(c(t))$이다. [[cross-product|외적]]의 (3)에 의해 $\langle \nu_{\mathbf{x}}(c(t)) \times \mathbf{t}_\gamma(t), \nu_{\mathbf{x}}(c(t)) \rangle = 0$이므로 측지 곡률의 정의의 분자가 $0$이고, 법곡률은 $rn^2/\lVert \gamma'(t) \rVert^2 = rn^2/(r^2n^2 + m^2)$이다. 법곡률과 측지 곡률의 (3)에 의해 $\kappa_\gamma(t)^2$은 이 법곡률의 제곱이고, $\kappa_\gamma(t)$와 이 법곡률이 모두 $0$ 이상이므로 둘은 같다.
:::

## 예시와 반례

:::example[구면의 위선의 측지 곡률의 부호]
(3)에서 $u_0 = 0$이면 위선은 적도 $\eta(s) = r(\cos s, \sin s, 0)$이고 측지 곡률이 $0$이며 곡률 $1/r$이 모두 법곡률이다. $0 < u_0 < \pi/2$이면 측지 곡률 $-\sin u_0/(r\cos u_0)$은 음수이다. 이 부호는 (1)의 증명에서 위선의 다르부 틀의 둘째 벡터가 $\nu \times b_2 = -b_1$, 곧 위도가 줄어드는 남쪽을 가리키기 때문이다. 위선의 가속도는 $z$축을 향하고, 그 접평면 쪽 성분은 북쪽을 가리키므로 남쪽 벡터와의 내적이 음수이다. $s$를 $-s$로 바꿔 반대 방향으로 돌면 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (6)에 의해 측지 곡률의 부호가 바뀐다.
:::

:::counterexample[곡률이 같은 두 원의 측지 곡률이 다를 수 있다]
$0 < u_0 < \pi/2$이고 $\rho = r\cos u_0$이라 하자. (3)의 위선은 반지름 $\rho$인 원이고 곡률은 $1/\rho$, 측지 곡률은 $-\sin u_0/(r\cos u_0) \ne 0$이다. 한편 반지름 $\rho$인 원기둥에서 (5)를 $m = 0$, $n = 1$에 쓴 수평원도 반지름 $\rho$인 원이고 곡률은 $1/\rho$이지만 측지 곡률은 $0$이다. 같은 크기의 원이라도 어느 곡면 위에 놓였는가에 따라 곡률이 법곡률과 측지 곡률로 나뉘는 몫이 다르다.
:::

## 확인 질문

:::check[원뿔의 위선의 법곡률과 측지 곡률은?]
[[surface-of-revolution|회전면]]의 (5)의 (iii)에 의해 원뿔을 $\{p : p_1 > 0\}$로 제한한 것은 $\alpha(t) = (t, t)$($t > 0$)의 회전면이다. $\alpha_1 = t$, $\alpha_1' = \alpha_2' = 1$, $\lVert \alpha' \rVert = \sqrt{2}$이므로 (2)에 의해 $s$에서의 값이 $(t_0, s)$인 위선의 법곡률은 $\lambda_\alpha(t_0) = 1/(\sqrt{2}\,t_0)$, 측지 곡률은 $1/(\sqrt{2}\,t_0)$이고, 곡률은 $1/t_0$이다. 제곱의 합 $1/(2t_0^2) + 1/(2t_0^2) = 1/t_0^2$이 곡률의 제곱과 맞는다.
:::

:::check[회전면의 경선의 측지 곡률이 늘 0 인 까닭은?]
회전면은 직교 매개화이고 $E = \lVert \alpha'(p_1) \rVert^2$이 $p_2$에 기대지 않으므로 $\partial_2 E = 0$이다. (1)의 (ii)에 의해 $u$-곡선인 경선의 측지 곡률은 $-\sigma\,\partial_2 E/(2E\sqrt{G}) = 0$이다. 경선은 생성 곡선을 $xz$-평면 같은 축을 품은 평면 안에 놓은 곡선이어서, 휘는 방향이 그 평면 안에 있고 곡면의 바늘도 그 평면 안에 있다.
:::
