---
title: 뫼니에 정리
title_en: Meusnier's Theorem
aliases: [뫼니에 공식, Meusnier's formula, Meusnier theorem]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "곡률이 양수인 점에서 곡면 위 곡선의 법곡률은 곡률에 '단위 접벡터가 휘는 방향'과 곡면의 단위 법벡터 사이의 각의 코사인을 곱한 것이고, 측지 곡률은 같은 방향과 다르부 틀의 둘째 벡터의 내적에 곡률을 곱한 것이다. 따라서 같은 점을 같은 방향으로 지나는 곡선들은 곡률과 그 코사인의 곱이 모두 같고, 법곡률이 0 이 아니면 곡률은 그 각으로 정해진다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, orthonormal-basis, determinant, interval, inverse-cosine, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, curvature-of-a-curve, frenet-frame, cross-product, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, curve-on-a-parametrized-surface, angle-and-orthogonal-parametrization, examples-of-shape-operator, darboux-frame, normal-and-geodesic-curvature, normal-curvature-and-shape-operator]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.2 The Gauss Map and the Second Fundamental Form, Proposition 2.5 (Meusnier's Formula)와 그 앞뒤 문단, p.51; 2.2 Exercises, 연습문제 12, p.54; Example 6, p.49; p.48; p.61; 3.3 Exercises, 연습문제 3, 4, pp.105–106"
    checked: original
    note: "출처의 Proposition 2.5 는 단위 접벡터 V 로 P 를 지나는 곡선 α 에 대해 'II_P(V, V) = κ_n = κ cos φ, where φ is the angle between the principal normal, N, of α and the surface normal, n, at P' 라고 진술한다. 앞 문단의 계산이 호의 길이로 매개화된 곡선에서 하므로, (1)은 이것을 일반 속력과 1번 연속미분가능한 단위 접벡터로, (3)은 출처의 주법벡터 N 을 쓰는 꼴로 진술한 것이다. 각의 부호 약속은 출처와 같다(φ 는 N 과 n 사이의 각이다). 출처는 그 뒤에 점근 곡선이면 κ ≠ 0 인 한 주법벡터가 곡면에 접한다고 적는다. 연습문제 12 (b)는 반지름 a 인 구면 위의 모든 곡선의 곡률이 1/a 이상임을 보이라 한다 — 예시 '구면 위의 곡선의 곡률은 1/r 이상이다'와 같은 내용이다. p.61 의 Proposition 3.5 의 증명도 연습문제 1.2.7, 곧 s₀ 에 충분히 가까운 모든 s 에서 ‖α(s)‖ ≤ ‖α(s₀)‖ = R 인 호의 길이 매개 공간 곡선은 κ(s₀) ≥ 1/R 이라는 것을 쓴다. 3.3절의 연습문제 3(pp.105–106)은 다르부 틀의 뒤 두 벡터를 어떤 각만큼 돌리면 프레네 틀의 뒤 두 벡터가 된다고 하고, 연습문제 4(p.106)는 그것으로 이 공식(Proposition 2.5)을 다시 증명하게 한다. 반례 '법곡률이 0 인 방향에서는 각이 같아도 곡률이 다를 수 있다'의 안장은 출처 p.49 의 Example 6 의 안장 (u, v, uv) 와 같은 곡면이고, 출처 p.48 은 안장의 어떤 법단면이 직선이라는 것('certain normal slices of a saddle surface are true lines')에서 점근 방향을 정의한다 — 반례 끝의 곡선 (t, 0, 0) 이 그런 직선이다. 다르부 틀로 쓴 측지 곡률의 식 κ_g = κ⟨u, ν × 𝐭⟩ 은 출처 2.4절의 분해식 κN = κ_g(n × T) + κ_n n (p.70)에 해당한다."
  - ref: petrunin-curves-and-surfaces
    loc: "11 Curves in a surface, 11.5 Meusnier's theorem 과 그 증명, 11.6 Exercise, p.100, surfaces-curvature.tex:562–589"
    checked: original
    note: "출처의 11.5 Meusnier's theorem 은 'κ(t₀)·cos α = k_n(t₀)' 이고 α 는 'the angle between the normal vector to Σ at p and the normal vector in the Frenet frame of γ at t₀' 이다. 증명은 'γ″ = t′ = κ·n' 을 쓰므로 단위 속력 곡선의 계산이다. 이 항목의 (1)의 증명은 법곡률과 측지 곡률의 (2)의 𝐭′ 의 분해로 일반 속력에서 같은 일을 한다. 11.6 Exercise 는 같은 방향으로 지나는 곡선들의 접촉원이 중심 p + k_v⁻¹ ν, 반지름 1/|k_v| 인 구면을 쓸고 지나간다는 것을 보이라 한다. 이 항목은 접촉원을 정의하지 않고, (4)가 그 바탕의 등식 κ cos α = k_v 를 같은 방향의 모든 곡선에 대해 진술한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면과 $k$번 연속미분가능한 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 다르부 틀은 [[darboux-frame|다르부 틀]], 법곡률 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$와 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 것이다. 구간은 [[interval]], 곡선과 그 도함수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 단위 접벡터 $\mathbf{t}_\gamma$는 [[regular-curve|정칙 곡선과 단위 접벡터]], 곡률 $\kappa_\gamma$는 [[curvature-of-a-curve|곡선의 곡률]], 주법벡터 $\mathbf{n}_\gamma$와 종법벡터 $\mathbf{b}_\gamma$는 [[frenet-frame|프레네 틀]], 외적 $\times$는 [[cross-product|외적]], 두 벡터 사이의 각 $\angle(v, w)$는 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이며, $J$는 구간이고 $c : J \to \mathbb{R}^2$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이다. $\gamma = \mathbf{x} \circ c$로 두고, $t \in J$와 $p = c(t)$에 대하여 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t)$, $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)$를 $\kappa_{\mathrm{n}}$, $\kappa_{\mathrm{g}}$로 줄여 쓴다.

다음이 성립한다.

1. (뫼니에 공식) $t \in J$에서 $\kappa_\gamma(t) > 0$이라 하자. 그러면 $\mathbf{t}_\gamma'(t) \ne 0_{\mathbb{R}^3}$이고, 단위벡터 $u = \lVert \mathbf{t}_\gamma'(t) \rVert^{-1}\mathbf{t}_\gamma'(t)$(글자 $u$는 이 번호와 (2)에서만 쓴다)는 $\mathbf{t}_\gamma(t)$와 수직이며
   $$
   \begin{aligned}
   \kappa_{\mathrm{n}} &= \kappa_\gamma(t)\,\langle u,\ \nu_{\mathbf{x}}(p) \rangle \\
   &= \kappa_\gamma(t)\,\cos \angle\bigl(u,\ \nu_{\mathbf{x}}(p)\bigr), \\
   \kappa_{\mathrm{g}} &= \kappa_\gamma(t)\,\bigl\langle u,\ \nu_{\mathbf{x}}(p) \times \mathbf{t}_\gamma(t) \bigr\rangle
   \end{aligned}
   $$
   이다. 또 $\kappa_\gamma(t)\,u = \kappa_{\mathrm{g}}\,\nu_{\mathbf{x}}(p) \times \mathbf{t}_\gamma(t) + \kappa_{\mathrm{n}}\,\nu_{\mathbf{x}}(p)$이다.
2. (곡률과 법곡률의 크기) $t \in J$라 하자.
   - (i) $|\kappa_{\mathrm{n}}| \le \kappa_\gamma(t)$이고, 등호는 정확히 $\kappa_{\mathrm{g}} = 0$일 때 성립한다.
   - (ii) $\kappa_\gamma(t) = 0$이면 $\kappa_{\mathrm{n}} = \kappa_{\mathrm{g}} = 0$이다.
   - (iii) $\kappa_{\mathrm{n}} \ne 0$이면 $\kappa_\gamma(t) > 0$이고, (1)의 $u$에 대해 $\langle u, \nu_{\mathbf{x}}(p) \rangle \ne 0$이며
     $$
     \kappa_\gamma(t) = \frac{\kappa_{\mathrm{n}}}{\langle u,\ \nu_{\mathbf{x}}(p) \rangle}
     $$
     이다.
   - (iv) $\kappa_\gamma(t) > 0$이고 $\kappa_{\mathrm{g}} = 0$이면, (1)의 $u$는 $\kappa_{\mathrm{n}} > 0$일 때 $\nu_{\mathbf{x}}(p)$이고 $\kappa_{\mathrm{n}} < 0$일 때 $-\nu_{\mathbf{x}}(p)$이다.
3. (프레네 틀로 쓴 꼴) $\mathbf{x}$와 $c$가 $3$번 연속미분가능하고 모든 $s \in J$에서 $\kappa_\gamma(s) > 0$이라 하자. 그러면 모든 $t \in J$에서
   $$
   \begin{aligned}
   \kappa_{\mathrm{n}} &= \kappa_\gamma(t)\,\bigl\langle \mathbf{n}_\gamma(t),\ \nu_{\mathbf{x}}(p) \bigr\rangle, \\
   \kappa_{\mathrm{g}} &= \kappa_\gamma(t)\,\bigl\langle \mathbf{b}_\gamma(t),\ \nu_{\mathbf{x}}(p) \bigr\rangle
   \end{aligned}
   $$
   이고, $\kappa_{\mathrm{n}} = \kappa_\gamma(t)\cos \angle\bigl(\mathbf{n}_\gamma(t), \nu_{\mathbf{x}}(p)\bigr)$이다.
4. (같은 방향으로 지나는 곡선들) $t \in J$이고 $p = c(t)$라 하자. $J'$이 구간이고 $d : J' \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이며, $s \in J'$에서 $d(s) = p$이고 $0$이 아닌 실수 $\lambda$에 대해 $(\mathbf{x} \circ d)'(s) = \lambda\,\gamma'(t)$라 하자. $\eta = \mathbf{x} \circ d$로 두자.
   - (i) $\kappa_\eta(s) \ge |\kappa_{\mathrm{n}}|$이고, 등호는 정확히 $\kappa_{\mathrm{g}}^{\mathbf{x}}[d](s) = 0$일 때 성립한다.
   - (ii) $\kappa_{\mathrm{n}} \ne 0$이면 $\kappa_\eta(s) > 0$이고
     $$
     \begin{aligned}
     &\kappa_\eta(s)\,\Bigl\langle \frac{\mathbf{t}_\eta'(s)}{\lVert \mathbf{t}_\eta'(s) \rVert},\ \nu_{\mathbf{x}}(p) \Bigr\rangle \\
     &\quad = \kappa_{\mathrm{n}}
     \end{aligned}
     $$
     이다. 곧 이런 곡선들의 곡률은 단위 접벡터가 휘는 방향과 $\nu_{\mathbf{x}}(p)$ 사이의 각으로 정해진다.
:::

:::english
Let $\mathbf{x}$ be a $C^2$ regular parametrized surface, $c$ a $C^2$ regular curve in its domain, $\gamma = \mathbf{x} \circ c$, $p = c(t)$.
1. (Meusnier's formula) If $\kappa_\gamma(t) > 0$, let $u = \mathbf{t}_\gamma'(t)/\lVert \mathbf{t}_\gamma'(t) \rVert$. Then $\kappa_{\mathrm{n}} = \kappa_\gamma(t)\langle u, \nu_{\mathbf{x}}(p) \rangle = \kappa_\gamma(t)\cos\angle(u, \nu_{\mathbf{x}}(p))$ and $\kappa_{\mathrm{g}} = \kappa_\gamma(t)\langle u, \nu_{\mathbf{x}}(p) \times \mathbf{t}_\gamma(t) \rangle$.
2. Always $|\kappa_{\mathrm{n}}| \le \kappa_\gamma(t)$, with equality iff $\kappa_{\mathrm{g}} = 0$; if $\kappa_\gamma(t) = 0$ both curvatures vanish; if $\kappa_{\mathrm{n}} \ne 0$ then $\kappa_\gamma(t) = \kappa_{\mathrm{n}}/\langle u, \nu_{\mathbf{x}}(p) \rangle$; if $\kappa_{\mathrm{g}} = 0 < \kappa_\gamma(t)$ then $u = \pm\nu_{\mathbf{x}}(p)$ with the sign of $\kappa_{\mathrm{n}}$.
3. For $C^3$ data with positive curvature, $\kappa_{\mathrm{n}} = \kappa_\gamma\langle \mathbf{n}_\gamma, \nu_{\mathbf{x}} \circ c \rangle$ and $\kappa_{\mathrm{g}} = \kappa_\gamma\langle \mathbf{b}_\gamma, \nu_{\mathbf{x}} \circ c \rangle$.
4. All curves through $p$ with velocity parallel to $\gamma'(t)$ have curvature at least $|\kappa_{\mathrm{n}}|$, and if $\kappa_{\mathrm{n}} \ne 0$ their curvature times the cosine of the angle between their turning direction and $\nu_{\mathbf{x}}(p)$ equals $\kappa_{\mathrm{n}}$.
:::

## 직관

곡선이 곡면 위에서 얼마나 휘는지는 곡률 $\kappa_\gamma$가 재고, 어느 쪽으로 휘는지는 단위 접벡터가 바뀌는 방향 $u$가 알려 줍니다. 곡선은 곡면을 떠날 수 없으므로 $u$가 바늘 $\nu_{\mathbf{x}}$ 쪽을 얼마나 향하는가는 곡면이 정합니다. 이것이 법곡률이고, 앞 항목에서 본 대로 법곡률은 접선의 방향만으로 정해집니다. 뫼니에 정리는 이 두 사실을 하나로 묶습니다: 곡률에 "휘는 방향과 바늘 사이의 각"의 코사인을 곱하면 법곡률이 됩니다.

그래서 같은 점을 같은 방향으로 지나는 곡선들 가운데 바늘 쪽으로 곧게 휘는 곡선(측지 곡률이 $0$인 곡선)이 가장 덜 휘고, 옆으로 기울어 휠수록 곡률이 커져야 합니다. 곡면이 바늘 쪽으로 요구하는 몫 $\kappa_{\mathrm{n}}$을 비스듬한 방향으로 채우려면 더 많이 휘어야 하기 때문입니다. 법곡률이 $0$인 방향에서는 곡면이 요구하는 몫이 없으므로 곡선은 곧을 수도, 옆으로 얼마든지 휠 수도 있습니다(아래 반례).

## 증명

:::idea
법곡률과 측지 곡률의 (2)는 $\mathbf{t}_\gamma'$을 다르부 틀의 둘째, 셋째 벡터로 나눈 식이다. 곡률이 양수이면 $\mathbf{t}_\gamma'$의 길이가 $\lVert \gamma' \rVert \kappa_\gamma$이므로 그 식을 이 길이로 나누면 된다. 나머지는 법곡률과 측지 곡률의 (3)과 앞 항목의 (2)이다.
:::

:::hint[힌트 1]
$\lVert \mathbf{t}_\gamma'(t) \rVert$를 곡률로 쓰면?
:::

:::hint[힌트 2]
$\langle u, \nu_{\mathbf{x}}(p) \rangle$을 구하려면 $\mathbf{t}_\gamma'(t)$와 $\nu_{\mathbf{x}}(p)$의 내적을 알면 된다. 법곡률과 측지 곡률의 (2)를 본다.
:::

:::proof
아래에서 $w = \nu_{\mathbf{x}}(p)$, $e = \mathbf{t}_\gamma(t)$로 둔다(두 글자는 이 증명 안에서만 쓴다).

**(1)** [[curvature-of-a-curve|곡선의 곡률]]의 (1)의 (i)에 의해 $\lVert \mathbf{t}_\gamma'(t) \rVert = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t)$이고, 정칙 곡선이므로 $\lVert \gamma'(t) \rVert > 0$이어서 이것은 양수이다. 따라서 $\mathbf{t}_\gamma'(t) \ne 0_{\mathbb{R}^3}$이고 $u$는 단위벡터이다. 모든 $s$에서 $\langle \mathbf{t}_\gamma(s), \mathbf{t}_\gamma(s) \rangle = 1$이므로 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $2\langle \mathbf{t}_\gamma'(t), e \rangle = 0$이고, $u$는 $e$와 수직이다. [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (2)에 의해
$$
\begin{aligned}
&\mathbf{t}_\gamma'(t) \\
&\quad = \lVert \gamma'(t) \rVert\,\bigl(\kappa_{\mathrm{g}}\,w \times e + \kappa_{\mathrm{n}}\,w\bigr)
\end{aligned}
$$
이므로, 양쪽을 $\lVert \mathbf{t}_\gamma'(t) \rVert = \lVert \gamma'(t) \rVert\,\kappa_\gamma(t)$로 나누면 $u = \kappa_\gamma(t)^{-1}(\kappa_{\mathrm{g}}\,w \times e + \kappa_{\mathrm{n}}\,w)$, 곧 $\kappa_\gamma(t)\,u$의 식을 얻는다. [[darboux-frame|다르부 틀]]의 (1)에 의해 $e$, $w \times e$, $w$는 정규직교 기저이므로 $\langle w \times e, w \rangle = 0$, $\langle w, w \rangle = \langle w \times e, w \times e \rangle = 1$이고, $u$의 식과 $w$, $w \times e$의 내적을 잡으면 $\langle u, w \rangle = \kappa_\gamma(t)^{-1}\kappa_{\mathrm{n}}$, $\langle u, w \times e \rangle = \kappa_\gamma(t)^{-1}\kappa_{\mathrm{g}}$이다. 양쪽에 $\kappa_\gamma(t)$를 곱하면 첫째와 셋째 등식이다. $u$와 $w$는 단위벡터이므로 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (1)의 (i)에 의해 $\cos \angle(u, w) = \langle u, w \rangle$이고, 둘째 등식이 나온다.

**(2)** (i) 법곡률과 측지 곡률의 (3)에 의해 $\kappa_\gamma(t)^2 = \kappa_{\mathrm{g}}^2 + \kappa_{\mathrm{n}}^2 \ge \kappa_{\mathrm{n}}^2$이고 $\kappa_\gamma(t) \ge 0$이므로 $|\kappa_{\mathrm{n}}| \le \kappa_\gamma(t)$이다. 두 수가 $0$ 이상이므로 등호는 정확히 $\kappa_\gamma(t)^2 = \kappa_{\mathrm{n}}^2$, 곧 $\kappa_{\mathrm{g}}^2 = 0$일 때이다.

(ii) 같은 식에서 $0 = \kappa_{\mathrm{g}}^2 + \kappa_{\mathrm{n}}^2$이므로 둘 다 $0$이다.

(iii) (ii)의 대우에 의해 $\kappa_\gamma(t) \ne 0$이고, 곡률은 $0$ 이상이므로 $\kappa_\gamma(t) > 0$이다. (1)에 의해 $\kappa_\gamma(t)\langle u, w \rangle = \kappa_{\mathrm{n}} \ne 0$이므로 $\langle u, w \rangle \ne 0$이고, 양쪽을 $\langle u, w \rangle$로 나누면 된다.

(iv) (1)의 $\kappa_\gamma(t)\,u$의 식에서 $\kappa_{\mathrm{g}} = 0$이므로 $u = \kappa_\gamma(t)^{-1}\kappa_{\mathrm{n}}\,w$이다. $u$와 $w$가 단위벡터이므로 $|\kappa_\gamma(t)^{-1}\kappa_{\mathrm{n}}| = 1$이고, $\kappa_\gamma(t) > 0$이므로 $\kappa_\gamma(t)^{-1}\kappa_{\mathrm{n}}$은 $\kappa_{\mathrm{n}}$과 부호가 같다. 따라서 그 값은 $\kappa_{\mathrm{n}} > 0$이면 $1$, $\kappa_{\mathrm{n}} < 0$이면 $-1$이다. ($\kappa_{\mathrm{n}} = 0$은 일어나지 않는다: (i)의 등호 경우이므로 $|\kappa_{\mathrm{n}}| = \kappa_\gamma(t) > 0$이다.)

**(3)** [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)에 의해 $\gamma$는 $3$번 연속미분가능하고, 정의 문단에 의해 정칙 곡선이므로 [[frenet-frame|프레네 틀]]의 기호를 쓸 수 있다. 그 정의에 의해 $\mathbf{n}_\gamma(t) = \lVert \mathbf{t}_\gamma'(t) \rVert^{-1}\mathbf{t}_\gamma'(t)$는 (1)의 $u$이므로 첫 등식과 각의 꼴은 (1)이다. [[cross-product|외적]]의 (2)에 의해
$$
\begin{aligned}
\bigl\langle w \times e,\ \mathbf{n}_\gamma(t) \bigr\rangle &= \bigl\langle e \times \mathbf{n}_\gamma(t),\ w \bigr\rangle \\
&= \langle \mathbf{b}_\gamma(t), w \rangle
\end{aligned}
$$
이고(마지막은 종법벡터의 정의), (1)의 셋째 등식에 넣으면 둘째 등식이다.

**(4)** [[normal-curvature-and-shape-operator|법곡률은 방향에만 의존한다]]의 (2)에 의해 $\kappa_{\mathrm{n}}^{\mathbf{x}}[d](s) = \kappa_{\mathrm{n}}$이다. (i)은 이 등식과, $d$와 $s$에 쓴 (2)의 (i)이다. (ii)는 이 등식과, $d$와 $s$에 쓴 (2)의 (iii)과 (1)이다.
:::

## 예시와 반례

:::example[구면 위의 곡선의 곡률은 1/r 이상이다]
[[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표를 띠 $S$로 제한한 $\mathbf{x}|_S$를 보자. [[unit-normal-of-parametrized-surface|단위 법벡터]]의 (5)의 (iv)에 의해 $\nu_{\mathbf{x}|_S}(q) = -r^{-1}\mathbf{x}(q)$이다. $c$가 값이 모두 $S$에 있는 $2$번 연속미분가능한 정칙 곡선이고 $\gamma = \mathbf{x} \circ c$이면, 모든 $s$에서 $\langle \gamma(s), \gamma(s) \rangle = r^2$이다. 이것을 두 번 미분하면 $\langle \gamma'(s), \gamma(s) \rangle = 0$이고 $\langle \gamma''(s), \gamma(s) \rangle + \lVert \gamma'(s) \rVert^2 = 0$이므로
$$
\begin{aligned}
\kappa_{\mathrm{n}}^{\mathbf{x}|_S}[c](t) &= \frac{\langle \gamma''(t),\ -r^{-1}\gamma(t) \rangle}{\lVert \gamma'(t) \rVert^2} \\
&= \frac{1}{r}
\end{aligned}
$$
이다. (2)의 (i)에 의해 $\kappa_\gamma(t) \ge 1/r$이고, 등호는 정확히 측지 곡률이 $0$일 때이다. 따라서 곡률은 양수이고, (1)에 의해 곡률과 $\cos \angle\bigl(\mathbf{t}_\gamma'(t)/\lVert \mathbf{t}_\gamma'(t) \rVert,\ \nu_{\mathbf{x}|_S}(c(t))\bigr)$의 곱은 늘 $1/r$이다. 곧 구면 위의 곡선은 휘는 방향이 구의 중심 쪽에서 기울수록 더 많이 휜다. 이 값은 [[examples-of-shape-operator|모양 연산자의 예]]의 (1)에서 $\sigma = -1$인 경우와 [[normal-curvature-and-shape-operator|법곡률은 방향에만 의존한다]]의 (1)로도 얻는다: 모든 단위벡터 $v$에서 $\langle r^{-1}v, v \rangle = 1/r$이다.
:::

:::counterexample[법곡률이 0 인 방향에서는 각이 같아도 곡률이 다를 수 있다]
(2)의 (iii)과 (4)의 (ii)에는 $\kappa_{\mathrm{n}} \ne 0$이 필요하다. [[examples-of-shape-operator|모양 연산자의 예]]의 (3)의 안장 $\mathbf{x}(p) = (p_1, p_2, p_1p_2)$에서 원점의 방향 $e_1 = \partial_1 \mathbf{x}(0)$을 보자. $c(t) = (t, t^2)$과 $d(t) = (t, 2t^2)$은 $t = 0$에서 원점을 지나고 $c'(0) = d'(0) = (1, 0)$이다. 위에 놓인 곡선은 $(t, t^2, t^3)$과 $(t, 2t^2, 2t^3)$이고, $t = 0$에서 속도는 둘 다 $e_1$, 가속도는 $(0, 2, 0)$과 $(0, 4, 0)$이다. $\nu_{\mathbf{x}}(0) = e_3$이고 $e_3 \times e_1 = e_2$이므로 두 곡선의 법곡률은 둘 다 $0$, 측지 곡률은 $2$와 $4$이며, [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (3)에 의해 곡률도 $2$와 $4$이다. (1)의 $u$는 두 곡선 모두 $e_2$이고 바늘과의 각은 둘 다 $\pi/2$이다. 같은 점을 같은 방향으로 지나고 휘는 방향과 바늘 사이의 각까지 같은데 곡률이 다르다. 곡선 $(t, 0, 0)$처럼 곡률이 $0$이어서 $u$가 없는 곡선도 같은 방향으로 지난다.
:::

## 확인 질문

:::check[법곡률이 2 이고 (1)의 u 와 바늘 사이의 각이 π/3 이면 곡률은?]
(2)의 (iii)과 (1)에 의해 $\kappa_\gamma(t) = \kappa_{\mathrm{n}} / \cos(\pi/3) = 2 / (1/2) = 4$이다. 같은 점을 같은 방향으로 지나는 곡선 가운데 측지 곡률이 $0$인 것의 곡률은 (2)의 (i)에 의해 $|\kappa_{\mathrm{n}}| = 2$이다.
:::

:::check[곡률이 양수이고 법곡률이 0 인 점에서 (1)의 u 는?]
(1)에 의해 $\langle u, \nu_{\mathbf{x}}(p) \rangle = 0$이므로 $u$는 바늘과 수직이고, $\mathbf{t}_\gamma(t)$와도 수직이다. [[darboux-frame|다르부 틀]]의 (1)에 의해 $u$는 다르부 틀의 둘째 벡터 $\nu_{\mathbf{x}}(p) \times \mathbf{t}_\gamma(t)$의 $\pm 1$배이고, (1)의 $\kappa_\gamma(t)\,u$의 식에 의해 부호는 $\kappa_{\mathrm{g}}$의 부호이다. 이때 $|\kappa_{\mathrm{g}}| = \kappa_\gamma(t)$이다. 곧 휘는 방향이 곡면에 접한다.
:::
