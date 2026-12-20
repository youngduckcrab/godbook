---
title: 곡선의 길이를 지키는 대응과 제1 기본 형식
title_en: Length-Preserving Correspondence and the First Fundamental Form
aliases: [길이를 지키는 대응, 길이 보존, 국소 등거리의 판정, length-preserving correspondence, locally isometric parametrizations]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "같은 열린집합 U 위의 두 정칙 매개 곡면 𝐱, 𝐱̃ 에 대하여, U 안의 모든 닫힌구간 위의 연속미분가능한 곡선 c 에서 ℓ(𝐱 ∘ c) = ℓ(𝐱̃ ∘ c) 인 것(곡선의 길이를 지키며 대응한다)은 정확히 U 위에서 E, F, G 가 각각 같을 때이고, 방향 e₁, e₂, e₁ + e₂ 의 짧은 곧은 곡선만 보아도 된다. 그때 속력, 각, 넓이도 같다. 강체 운동을 합성한 매개 곡면은 원래 것과 길이를 지키며 대응한다."
requires: [real-function-space, total-derivative, open-ball, continuity-of-sum-and-product, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-set-in-metric-space, continuous-function, riemann-integral, linearity-of-the-integral, k-times-continuously-differentiable, rigid-motion-of-rn, curve-on-a-closed-interval, piecewise-continuously-differentiable-curve, length-of-a-curve, regular-parametrized-surface, examples-of-parametrized-surfaces, first-fundamental-form, curve-on-a-parametrized-surface, angle-and-orthogonal-parametrization, area-of-a-parametrized-surface]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "18 Semigeodesic charts, G Intrinsic isometries, p.160, polar-chart.tex:684–692; H The remarkable theorem, 18.16 Theorem 의 증명, p.161–162, polar-chart.tex:773–792"
    checked: original
    note: "출처는 두 곡면 사이의 사상 f 가 모든 곡선 γ 에서 f ∘ γ 의 길이를 같게 하면 length-preserving 이라 하고, 매끄러운 전단사이기도 하면 intrinsic isometry 라 한다(p.160). 그 바로 뒤의 예는 s(x, y) = (cos x, sin x, y) 로 평면을 원기둥에 감는 사상이다. 18.16 Theorem(빼어난 정리)의 증명(p.161–162)은 차트 s 와 s* = f ∘ s 에서 좌표선 t ↦ s(t, v), t ↦ s(u, t) 의 길이가 지켜지는 것으로 ⟨s_u, s_u⟩ = ⟨s*_u, s*_u⟩, ⟨s_v, s_v⟩ = ⟨s*_v, s*_v⟩ 를 얻고, 곡선 t ↦ s(t, c − t) 의 길이가 지켜지는 것과 앞의 두 등식으로 ⟨s_u, s_v⟩ = ⟨s*_u, s*_v⟩ 를 얻는다. 출처는 길이가 지켜지는 것에서 곧바로 'we get the first and the third identities' 라고 적는다. 이 항목의 (1)의 (다) ⇒ (가)는 그 논법을 매개변수 평면의 곡선으로 진술하고, 길이의 등식에서 피적분함수의 값의 등식으로 가는 단계를 짧은 곡선의 귀류로 쓴 것이다. 출처의 대각선 방향은 e₁ − e₂ 이고 이 항목은 e₁ + e₂ 를 쓴다. 이 항목은 곡면 사이의 사상을 두지 않고 같은 매개변수 평면 위의 두 매개화를 비교한다."
  - ref: shifrin-differential-geometry
    loc: "2.1 Parametrized Surfaces and the First Fundamental Form, p.39–40; Exercises 2.1 의 2, p.41"
    checked: original
    note: "출처는 같은 정의역 U 의 두 정칙 매개화 x, x* 에서 대응하는 점마다 I_P = I*_P 인 것이 있으면 두 곡면이 locally isometric 이라 하고, 그러면 f = x* ∘ x⁻¹ 이 제1 기본 형식을 지키므로 거리를 지킨다고 Exercise 2 를 가리킨다(p.39–40). Exercises 2.1 의 2(p.41)는 곡선의 길이를 √(I(α′, α′)) 의 적분, 곧 E(u′)² + 2Fu′v′ + G(v′)² 의 근호의 적분으로 쓰게 하고, locally isometric 한 곡면의 대응하는 곡선은 길이가 같다고 결론짓게 한다. 이 항목의 (1)의 (가) ⇒ (나)와 같은 방향이다. Example 6(p.40)은 평면 x(u, v) = (u, v, 0) 과 원기둥 x*(u, v) = (cos u, sin u, v) 가 E = E* = 1, F = F* = 0, G = G* = 1 이라 locally isometric 이라고 적는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]], $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $\mathbf{I}_{\mathbf{x}}(p)$는 [[first-fundamental-form|제1 기본 형식]], 매개 곡면 위의 곡선 $\mathbf{x} \circ c$는 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]], 두 벡터의 각 $\angle$은 [[angle-and-orthogonal-parametrization|각과 직교 매개화]], 넓이 $\operatorname{Area}(\mathbf{x}; S)$는 [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 것이다. $[a, b]$ 위의 연속미분가능한 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], 조각마다 연속미분가능한 곡선은 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]], 길이 $\ell$은 [[length-of-a-curve|곡선의 길이]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고, $\mathbf{x}, \tilde{\mathbf{x}} : U \to \mathbb{R}^3$은 정의역이 같은 두 정칙 매개 곡면이다.

**곡선의 길이를 지키는 대응.** $a < b$이고 값이 모두 $U$에 있는 $[a, b]$ 위의 연속미분가능한 곡선 $c : [a, b] \to \mathbb{R}^2$ 모두에서 $\ell(\mathbf{x} \circ c) = \ell(\tilde{\mathbf{x}} \circ c)$일 때 $\mathbf{x}$와 $\tilde{\mathbf{x}}$가 **곡선의 길이를 지키며 대응한다**고 한다. 같은 매개변수의 곡선이 주는 두 곡면 위의 곡선을 비교하는 것이고, 두 상 사이의 사상을 따로 두지 않는다.

다음이 성립한다.

1. (판정) 다음 셋은 서로 같다.
   - (가) 모든 $p \in U$에서 $E_{\mathbf{x}}(p) = E_{\tilde{\mathbf{x}}}(p)$, $F_{\mathbf{x}}(p) = F_{\tilde{\mathbf{x}}}(p)$, $G_{\mathbf{x}}(p) = G_{\tilde{\mathbf{x}}}(p)$이다. 곧 $\mathbf{I}_{\mathbf{x}}(p) = \mathbf{I}_{\tilde{\mathbf{x}}}(p)$이다.
   - (나) $\mathbf{x}$와 $\tilde{\mathbf{x}}$는 곡선의 길이를 지키며 대응한다.
   - (다) $p \in U$, $v \in \{e_1,\ e_2,\ e_1 + e_2\}$, $h > 0$이고 $0 \le t \le h$인 모든 $t$에서 $p + tv \in U$이면, $c(t) = p + tv$로 정한 곧은 곡선 $c : [0, h] \to \mathbb{R}^2$에서 $\ell(\mathbf{x} \circ c) = \ell(\tilde{\mathbf{x}} \circ c)$이다.
2. (같아지는 양) (1)의 (가)가 성립한다고 하자.
   - (i) $a < b$이고 $c : [a, b] \to \mathbb{R}^2$가 값이 모두 $U$에 있고 조각마다 연속미분가능하면 $\ell(\mathbf{x} \circ c) = \ell(\tilde{\mathbf{x}} \circ c)$이다.
   - (ii) $J$가 구간이고 곡선 $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있으며 $t \in J$에서 미분가능하면 $\lVert (\mathbf{x} \circ c)'(t) \rVert = \lVert (\tilde{\mathbf{x}} \circ c)'(t) \rVert$이다.
   - (iii) $p \in U$이고 $h$, $h' \in \mathbb{R}^2$가 영벡터가 아니면 $\angle(D\mathbf{x}(p)h,\ D\mathbf{x}(p)h') = \angle(D\tilde{\mathbf{x}}(p)h,\ D\tilde{\mathbf{x}}(p)h')$이다.
   - (iv) $S \subseteq U$가 콤팩트하고 조르당 가측이면 $\operatorname{Area}(\mathbf{x}; S) = \operatorname{Area}(\tilde{\mathbf{x}}; S)$이다.
3. (강체 운동) $f$가 $\mathbb{R}^3$의 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]이면 $f \circ \mathbf{x}$는 정칙 매개 곡면이고, $\mathbf{x}$와 $f \circ \mathbf{x}$는 곡선의 길이를 지키며 대응한다.
:::

:::english
Let $\mathbf{x}, \tilde{\mathbf{x}} : U \to \mathbb{R}^3$ be regular parametrized surfaces on the same open set. They **correspond preserving lengths of curves** if $\ell(\mathbf{x} \circ c) = \ell(\tilde{\mathbf{x}} \circ c)$ for every continuously differentiable curve $c : [a, b] \to U$.

1. The following are equivalent: (a) $E$, $F$, $G$ of $\mathbf{x}$ and $\tilde{\mathbf{x}}$ agree on $U$; (b) they correspond preserving lengths of curves; (c) the straight curves $t \mapsto p + tv$ on $[0, h]$ in $U$ with $v \in \{e_1, e_2, e_1 + e_2\}$ have equal lengths.
2. Under (a), lengths of piecewise continuously differentiable curves, speeds, angles between tangent vectors, and areas over compact Jordan measurable sets agree.
3. For a rigid motion $f$ of $\mathbb{R}^3$, $\mathbf{x}$ and $f \circ \mathbf{x}$ correspond preserving lengths of curves.
:::

## 직관

길이는 속력의 적분이고, 속력의 제곱은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (2)의 (i)에 의해 $E$, $F$, $G$와 매개변수의 속도만으로 정해집니다. 그러니 $E$, $F$, $G$가 같으면 길이도 같습니다. 거꾸로 길이가 늘 같으면, 점 $p$에서 한 방향으로 아주 조금 움직이는 곧은 곡선의 길이는 거의 "그 방향의 속력 × 시간"이므로 두 매개화의 그 방향 속력이 $p$에서 같아야 합니다. 방향 $e_1$에서 $E$를, $e_2$에서 $G$를, $e_1 + e_2$에서 $E + 2F + G$를 읽어 내면 $F$까지 정해집니다.

길이를 지키는 대응이 상의 모양까지 지킨다고 할 수는 없습니다. 평면을 둘둘 말아 원기둥을 만들어도 종이 위의 곡선의 길이는 그대로입니다.

## 증명

:::idea
(가) ⇒ (나)는 길이 공식의 피적분함수가 같다는 것이다. (다) ⇒ (가)는 피적분함수가 연속이라는 것을 써서, 피적분함수의 시작점의 값이 다르면 충분히 짧은 곧은 곡선의 길이가 달라진다는 귀류이다.
:::

:::proof
**(1), (가) ⇒ (나).** $c : [a, b] \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $[a, b]$ 위의 연속미분가능한 곡선이면, [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (3)의 (i)에 의해
$$
\begin{aligned}
&\ell(\mathbf{x} \circ c) \\
&\quad = \int_a^b \sqrt{\langle \mathbf{I}_{\mathbf{x}}(c(t))c'(t),\ c'(t) \rangle}\,dt
\end{aligned}
$$
이고 $\tilde{\mathbf{x}}$에 대해서도 같다. (가)에 의해 모든 $t$에서 $\mathbf{I}_{\mathbf{x}}(c(t)) = \mathbf{I}_{\tilde{\mathbf{x}}}(c(t))$이므로 두 피적분함수는 같은 함수이고, 두 길이는 같다.

**(나) ⇒ (다).** (다)의 곧은 곡선 $c$는 $c'(t) = v$인 $[0, h]$ 위의 연속미분가능한 곡선이고 값이 모두 $U$에 있으므로 (나)를 그대로 쓴다.

**(다) ⇒ (가).** $p \in U$를 하나 잡고 $v \in \{e_1, e_2, e_1 + e_2\}$라 하자. $U$가 열린집합이므로 $B(p, \rho) \subseteq U$인 $\rho > 0$이 있다. $h_0 = \rho/2$로 두면 $0 \le t \le h_0$에서 $\lVert tv \rVert \le h_0\sqrt{2} < \rho$이므로 $p + tv \in U$이다. $[0, h_0]$ 위의 함수 $g$, $\tilde{g}$를
$$
\begin{aligned}
g(t) &= \sqrt{\langle \mathbf{I}_{\mathbf{x}}(p + tv)v,\ v \rangle}, \\
\tilde{g}(t) &= \sqrt{\langle \mathbf{I}_{\tilde{\mathbf{x}}}(p + tv)v,\ v \rangle}
\end{aligned}
$$
로 정하면, 매개 곡면 위의 곡선의 (3)의 (i)에 의해 둘 다 연속이고, (3)의 (ii)에 의해 $0 < \delta \le h_0$인 모든 $\delta$에서 $[0, \delta]$ 위의 곧은 곡선 $c_\delta(t) = p + tv$의 길이는 $\ell(\mathbf{x} \circ c_\delta) = \int_0^\delta g$, $\ell(\tilde{\mathbf{x}} \circ c_\delta) = \int_0^\delta \tilde{g}$이다(적분은 $g$, $\tilde{g}$를 $[0, \delta]$로 제한한 것의 적분이다).

$g(0) \ne \tilde{g}(0)$이라고 하자. 두 매개화의 이름을 바꿔도 (다)는 그대로이므로 $g(0) > \tilde{g}(0)$이라 해도 된다. $\varepsilon = g(0) - \tilde{g}(0) > 0$으로 두자. [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (1)에 의해 $g - \tilde{g}$는 $0$에서 연속이고 $(g - \tilde{g})(0) = \varepsilon > \varepsilon/2$이므로, [[continuous-function]]의 (7)에 의해 양수 $\delta_1$이 있어 $0 \le t \le h_0$, $t < \delta_1$인 모든 $t$에서 $(g - \tilde{g})(t) > \varepsilon/2$이다. $\delta = \min(\delta_1/2,\ h_0)$로 두면 $0 < \delta \le h_0$이고 $0 \le t \le \delta$에서 $(g - \tilde{g})(t) > \varepsilon/2$이다. [[linearity-of-the-integral|적분의 선형성]]의 (4)와 [[riemann-integral|리만 적분]]의 (2)에 의해
$$
\begin{aligned}
&\ell(\mathbf{x} \circ c_\delta) - \ell(\tilde{\mathbf{x}} \circ c_\delta) \\
&\quad = \int_0^\delta (g - \tilde{g}) \ge \frac{\varepsilon}{2}\,\delta > 0
\end{aligned}
$$
이다. 이것은 (다)를 $h = \delta$로 쓴 것과 어긋난다. 따라서 $g(0) = \tilde{g}(0)$이고, 둘 다 $0$ 이상이므로 제곱하면 $\langle \mathbf{I}_{\mathbf{x}}(p)v, v \rangle = \langle \mathbf{I}_{\tilde{\mathbf{x}}}(p)v, v \rangle$이다.

[[first-fundamental-form|제1 기본 형식]]의 (2)에 의해 $\langle \mathbf{I}_{\mathbf{x}}(p)v, v \rangle$는 $v = e_1$이면 $E_{\mathbf{x}}(p)$, $v = e_2$이면 $G_{\mathbf{x}}(p)$, $v = e_1 + e_2$이면 $E_{\mathbf{x}}(p) + 2F_{\mathbf{x}}(p) + G_{\mathbf{x}}(p)$이고, $\tilde{\mathbf{x}}$도 같다. 세 등식에서 $E_{\mathbf{x}}(p) = E_{\tilde{\mathbf{x}}}(p)$, $G_{\mathbf{x}}(p) = G_{\tilde{\mathbf{x}}}(p)$이고, 셋째 등식에서 앞의 둘을 빼고 $2$로 나누면 $F_{\mathbf{x}}(p) = F_{\tilde{\mathbf{x}}}(p)$이다. $p$는 아무 점이었다.

**(2).** (i) 매개 곡면 위의 곡선의 (4)에 의해 두 길이는 각각 분할의 조각마다의 길이의 합이고, 조각마다 (1)의 (가) ⇒ (나)를 쓴다. (ii) 매개 곡면 위의 곡선의 (2)의 (i)에 의해 두 속력의 제곱은 $\langle \mathbf{I}_{\mathbf{x}}(c(t))c'(t), c'(t) \rangle$와 $\langle \mathbf{I}_{\tilde{\mathbf{x}}}(c(t))c'(t), c'(t) \rangle$이고 (가)에 의해 같다. 노름은 $0$ 이상이므로 속력도 같다. (iii) [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (2)에 의해 두 각의 코사인은 각각 $\mathbf{I}_{\mathbf{x}}(p)$와 $\mathbf{I}_{\tilde{\mathbf{x}}}(p)$로 같은 식으로 주어지고 (가)에 의해 같다. 두 각은 모두 $0$ 이상 $\pi$ 이하이고(같은 항목의 (1)의 (i)) 각의 정의에 의해 코사인이 정하는 수이므로 같다. (iv) [[area-of-a-parametrized-surface|매개 곡면의 넓이]]의 정의에서 두 피적분함수 $\sqrt{E_{\mathbf{x}}G_{\mathbf{x}} - F_{\mathbf{x}}^2}$, $\sqrt{E_{\tilde{\mathbf{x}}}G_{\tilde{\mathbf{x}}} - F_{\tilde{\mathbf{x}}}^2}$이 $S$ 위에서 같은 함수이다.

**(3).** [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)에 의해 $\mathbf{x}$는 $1$번 연속미분가능한 정칙 매개 곡면이다. [[regular-parametrized-surface|정칙 매개 곡면]]의 (3)에 의해 $f \circ \mathbf{x}$는 정칙 매개 곡면이고, 제1 기본 형식의 (6)의 (ii)($k = 1$)에 의해 모든 $p \in U$에서 $\mathbf{I}_{f \circ \mathbf{x}}(p) = \mathbf{I}_{\mathbf{x}}(p)$이다. (1)의 (가) ⇒ (나)를 쓴다. $\blacksquare$
:::

## 예시와 반례

:::example[강체 운동과 수배]
평면 $\mathbf{x}(p) = (p_1, p_2, 0)$을 $z$축 둘레로 돌리고 옮긴 $f \circ \mathbf{x}$는 (3)에 의해 $\mathbf{x}$와 곡선의 길이를 지키며 대응합니다. 반면 $2\mathbf{x}(p) = (2p_1, 2p_2, 0)$은 [[first-fundamental-form|제1 기본 형식]]의 (6)의 (iii)에 의해 $\mathbf{I}_{2\mathbf{x}} = 4\,\mathbf{I}_{\mathbf{x}}$이어서 (1)의 (가)가 성립하지 않고, 실제로 곧은 곡선 $c(t) = te_1$ ($0 \le t \le 1$)에서 길이가 $1$과 $2$로 다릅니다. 두 매개 곡면의 상은 모두 같은 평면 $\{y \in \mathbb{R}^3 : y_3 = 0\}$입니다.
:::

:::counterexample[상이 같지만 길이를 지키지 않는 두 매개화]
$\mathbf{x}(p) = (p_1, p_2, 0)$과 $\tilde{\mathbf{x}}(p) = (2p_1, p_2, 0)$은 모두 $\mathbb{R}^2$ 위의 정칙 매개 곡면이고([[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)) 상이 같습니다. $\partial_1\tilde{\mathbf{x}} = (2, 0, 0)$이므로 $E_{\tilde{\mathbf{x}}} = 4 \ne 1 = E_{\mathbf{x}}$이고, 곧은 곡선 $c(t) = te_1$ ($0 \le t \le 1$)에서 $\ell(\mathbf{x} \circ c) = 1$, $\ell(\tilde{\mathbf{x}} \circ c) = 2$입니다. 길이를 지키며 대응하는지는 상이 아니라 매개화의 짝에 대한 성질입니다. 같은 곡선 $c$를 두 매개화에 넣는 것이 "대응"이기 때문입니다.
:::

## 확인 질문

:::check[(1)의 (다)에서 방향 $e_1 + e_2$를 빼고 $e_1$, $e_2$만 보면 충분한가?]
충분하지 않습니다. $e_1$, $e_2$ 방향은 $E$와 $G$만 알려 줍니다. 예를 들어 $\mathbf{x}(p) = (p_1, p_2, 0)$과 $\tilde{\mathbf{x}}(p) = (p_1 + p_2/\sqrt{2},\ p_2/\sqrt{2},\ 0)$은 $\partial_1\tilde{\mathbf{x}} = (1, 0, 0)$, $\partial_2\tilde{\mathbf{x}} = (1/\sqrt{2}, 1/\sqrt{2}, 0)$이어서 $E = 1$, $G = 1$이 같지만 $F_{\mathbf{x}} = 0$, $F_{\tilde{\mathbf{x}}} = 1/\sqrt{2}$입니다. 곧은 곡선 $c(t) = t(e_1 + e_2)$ ($0 \le t \le 1$)의 길이는 $\sqrt{2}$와 $\lVert (1 + 1/\sqrt{2},\ 1/\sqrt{2},\ 0) \rVert = \sqrt{2 + \sqrt{2}}$로 다릅니다.
:::

