---
title: 매개 곡면 위의 곡선과 그 길이
title_en: Curves on a Parametrized Surface and Their Length
aliases: [매개 곡면 위의 곡선, 곡면 위의 곡선, 곡면 위 곡선의 길이, curve on a surface, length of a curve on a surface]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "매개변수 평면의 곡선 c 를 정칙 매개 곡면 𝐱 에 합성한 곡선 𝐱 ∘ c 를 c 가 주는 𝐱 위의 곡선이라 한다. 𝐱 와 c 가 k번 연속미분가능하면 𝐱 ∘ c 도 그렇고, 속도는 c₁′∂₁𝐱 + c₂′∂₂𝐱, 속력의 제곱은 E c₁′² + 2F c₁′c₂′ + G c₂′² 이며, 𝐱 ∘ c 가 정칙인 것은 c 가 정칙일 때이다. 그래서 곡면 위의 곡선의 길이는 제1 기본 형식의 적분이다. 조각마다 연속미분가능한 곡선으로도 넓힌다."
requires: [interval, real-function-space, standard-inner-product, inner-product-space, norm-in-inner-product-space, linear-map, euclidean-metric-on-rn, continuity-in-metric-spaces, curves-and-mean-value-inequality, continuously-differentiable, k-times-continuously-differentiable-curve, regular-curve, curve-on-a-closed-interval, derivative, piecewise-continuously-differentiable-curve, length-of-a-curve, total-derivative, jacobian-matrix, continuously-differentiable-map, k-times-continuously-differentiable, chain-rule-along-a-curve, cosine-and-sine, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, first-fundamental-form]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "1.1 Examples, Arclength Parametrization, Example 1 (g), p.3, Exercises 1.1 의 2, p.8; 2.1 Parametrized Surfaces and the First Fundamental Form, p.40, Exercises 2.1 의 2, p.41; 2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Example 3, p.68–69"
    checked: original
    note: "출처는 곡면 위의 곡선 α(t) = x(u(t), v(t)) 에서 α′(t₀) = u′(t₀)x_u(u₀, v₀) + v′(t₀)x_v(u₀, v₀) 가 부록 Theorem 2.2 의 연쇄법칙에서 곧바로 나온다고 적는다(p.40). 이 항목의 (1)의 식이다. Exercise 2(p.41)는 a ≤ t ≤ b 위의 곡선 α(t) = x(u(t), v(t)) 의 길이가 ∫_a^b √(I_{α(t)}(α′(t), α′(t))) dt = ∫_a^b √(E(u′)² + 2Fu′v′ + G(v′)²) dt 라는 것을 보이게 하고, 국소 등거리인 두 곡면의 대응하는 경로의 길이가 같다는 것을 끌어내게 한다. 이 항목의 (3)의 (i)이 앞 식이다. 2.4절 Example 3(p.68–69)은 단위 구면의 위선 u = u₀ 를 u(t) = u₀, v(t) = t, 0 ≤ t ≤ 2π 로 매개화하고 그 위의 평행 이동을 계산한다(출처의 u 는 북극에서 잰 각이다). 예 '구면의 위선의 길이' 와 같은 곡선이다. Example 1 (g)(p.3)은 반지름 a 인 원기둥 위를 일정한 기울기로 오르는 나선을 (a cos t, a sin t, bt) 로 적고, Exercises 1.1 의 2(p.8)는 그 속력을 구하게 한다. 예 '원기둥 위의 나선' 과 같은 곡선이다."
  - ref: petrunin-curves-and-surfaces
    loc: "9 First-order structure, A Tangent plane, 9.1 Definition, 9.2 Proposition and definition, p.82, first-order.tex:5–17; B Directional derivative, 9.6 Proposition-Definition, p.83–84, first-order.tex:76–123"
    checked: original
    note: "9.1 Definition 은 곡면 안을 달리는 곡선의 속도 벡터를 접벡터라 하고, 9.6 Proposition-Definition 의 증명은 곡선 γ(t) = s(u(t), v(t)) 에 연쇄법칙을 써서 γ′(0) = u′(0)·s_u + v′(0)·s_v 를 얻는다(p.83–84). 이 항목의 (1)의 미분계수의 식이다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면과 $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$, $\mathbf{I}_{\mathbf{x}}(p)$는 [[first-fundamental-form|제1 기본 형식]]의 것이다. 구간은 [[interval]]의 것이고, 곡선과 그 미분계수 $c'(t)$, 곡선의 연속미분가능은 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선은 [[regular-curve|정칙 곡선]], $[a, b]$ 위의 연속미분가능한 곡선은 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]], 조각마다 연속미분가능한 곡선과 곡선열 $\gamma_P$는 [[piecewise-continuously-differentiable-curve|조각마다 연속미분가능한 곡선]], 길이 $\ell$은 [[length-of-a-curve|곡선의 길이]]의 것이다. $U$는 $\mathbb{R}^2$의 열린집합이고, 곡선 $c : J \to \mathbb{R}^2$의 성분 함수를 $c_1$, $c_2$로 쓴다.

**매개 곡면 위의 곡선.** $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이고, $J$가 구간이며, 곡선 $c : J \to \mathbb{R}^2$가 모든 $t \in J$에서 $c(t) \in U$를 만족한다고 하자. $t$에서의 값이 $\mathbf{x}(c(t))$인 곡선 $\mathbf{x} \circ c : J \to \mathbb{R}^3$을 $c$가 주는 $\mathbf{x}$ **위의 곡선**(curve on $\mathbf{x}$)이라 하고, $c$를 그 **매개변수 평면의 곡선**이라 한다. 길이를 비롯한 곡선의 말은 모두 $\mathbf{x} \circ c$를 $\mathbb{R}^3$의 곡선으로 보고 쓴다. 곡면 위의 곡선의 길이를 따로 정의하지 않는다.

다음이 성립한다.

1. (미분 횟수와 속도) $k$가 $0$ 이상인 정수, $m$이 자연수이고, 사상 $\mathbf{y} : U \to \mathbb{R}^m$이 [[k-times-continuously-differentiable|k번 연속미분가능]]하며, $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $k$번 연속미분가능한 곡선이라 하자. 그러면 $t$에서의 값이 $\mathbf{y}(c(t))$인 곡선 $\mathbf{y} \circ c : J \to \mathbb{R}^m$은 $k$번 연속미분가능하다. $k \ge 1$이면 모든 $t \in J$에서
   $$
   \begin{aligned}
   (\mathbf{y} \circ c)'(t) &= c_1'(t)\,\partial_1 \mathbf{y}(c(t)) \\
   &\quad + c_2'(t)\,\partial_2 \mathbf{y}(c(t))
   \end{aligned}
   $$
   이다. $\mathbf{y}$는 정칙 매개 곡면이 아니어도 된다.
2. (속력과 정칙) $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이고 $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 곡선이며 $t \in J$에서 미분가능하다고 하자. $p = c(t)$로 두고 $E$, $F$, $G$를 $E_{\mathbf{x}}(p)$, $F_{\mathbf{x}}(p)$, $G_{\mathbf{x}}(p)$로 쓰자.
   - (i) $\mathbf{x} \circ c$는 $t$에서 미분가능하고
     $$
     \begin{aligned}
     &\lVert (\mathbf{x} \circ c)'(t) \rVert^2 \\
     &\quad = \langle \mathbf{I}_{\mathbf{x}}(p)c'(t),\ c'(t) \rangle \\
     &\quad = E c_1'(t)^2 \\
     &\qquad + 2F c_1'(t)c_2'(t) \\
     &\qquad + G c_2'(t)^2
     \end{aligned}
     $$
     이다. 또 곡선 $d : J' \to \mathbb{R}^2$가 값이 모두 $U$에 있고 $s \in J'$에서 미분가능하며 $d(s) = p$이면 $\langle (\mathbf{x} \circ c)'(t), (\mathbf{x} \circ d)'(s) \rangle = \langle \mathbf{I}_{\mathbf{x}}(p)c'(t), d'(s) \rangle$이다.
   - (ii) $(\mathbf{x} \circ c)'(t) \ne 0_{\mathbb{R}^3}$인 것은 정확히 $c'(t) \ne 0_{\mathbb{R}^2}$일 때이다.
   - (iii) $k$가 자연수이고 $\mathbf{x}$와 $c$가 $k$번 연속미분가능하면, $\mathbf{x} \circ c$가 $k$번 연속미분가능한 정칙 곡선인 것은 정확히 $c$가 정칙 곡선일 때이다.
3. (길이) $\mathbf{x} : U \to \mathbb{R}^3$이 정칙 매개 곡면이고, $a < b$이며, $c : [a, b] \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $[a, b]$ 위의 연속미분가능한 곡선이라 하자.
   - (i) $\mathbf{x} \circ c$는 $[a, b]$ 위의 연속미분가능한 곡선이고, $t$에서의 값이 $\sqrt{\langle \mathbf{I}_{\mathbf{x}}(c(t))c'(t), c'(t) \rangle}$인 함수 $[a, b] \to \mathbb{R}$는 연속이다. 이 함수를 $g_c$로 쓰면(글자 $g_c$는 이 번호 안에서만 쓴다)
     $$
     \ell(\mathbf{x} \circ c) = \int_a^b g_c(t)\,dt
     $$
     이다. 근호 안은 $c(t)$에서의 계수로 $E c_1'(t)^2 + 2F c_1'(t)c_2'(t) + G c_2'(t)^2$이다.
   - (ii) (곧은 곡선) $p \in U$, $v \in \mathbb{R}^2$, $0 < h$이고 $0 \le t \le h$인 모든 $t$에서 $p + tv \in U$이면, $c(t) = p + tv$로 정한 $c : [0, h] \to \mathbb{R}^2$에 대하여 $\ell(\mathbf{x} \circ c)$는 $t$에서의 값이 $\sqrt{\langle \mathbf{I}_{\mathbf{x}}(p + tv)v, v \rangle}$인 함수 $[0, h] \to \mathbb{R}$의 $[0, h]$ 위의 적분이다. 특히 $v = e_1$이면 근호 안은 $E_{\mathbf{x}}(p + te_1)$이고, $v = e_2$이면 $G_{\mathbf{x}}(p + te_2)$이며, $v = e_1 + e_2$이면 $c(t)$에서의 $E_{\mathbf{x}} + 2F_{\mathbf{x}} + G_{\mathbf{x}}$이다.
4. (조각마다 연속미분가능한 곡선) (3)의 $\mathbf{x}$와 $a < b$에 대하여, 곡선 $c : [a, b] \to \mathbb{R}^2$가 값이 모두 $U$에 있고 점이 $x_0, \dots, x_m$인 $[a, b]$의 분할 $P$에 대해 조각마다 연속미분가능하다고 하자. 그러면 $\mathbf{x} \circ c$는 $P$에 대해 조각마다 연속미분가능하고, $1 \le i \le m$에서 $(\mathbf{x} \circ c)|_{[x_{i-1}, x_i]} = \mathbf{x} \circ (c|_{[x_{i-1}, x_i]})$이며,
   $$
   \begin{aligned}
   \ell(\mathbf{x} \circ c) &= \ell\bigl(\mathbf{x} \circ (c|_{[x_0, x_1]})\bigr) + \cdots \\
   &\quad + \ell\bigl(\mathbf{x} \circ (c|_{[x_{m-1}, x_m]})\bigr)
   \end{aligned}
   $$
   이다. 오른쪽의 항은 모두 (3)의 (i)의 적분이다.
:::

:::english
**Curves on a parametrized surface.** Let $\mathbf{x} : U \to \mathbb{R}^3$ be a regular parametrized surface, $J$ an interval and $c : J \to \mathbb{R}^2$ a curve with values in $U$. The curve $\mathbf{x} \circ c : J \to \mathbb{R}^3$ is the **curve on $\mathbf{x}$** given by $c$, and $c$ is its curve in the parameter plane. Length and other notions for $\mathbf{x} \circ c$ are those of curves in $\mathbb{R}^3$; no separate length is defined.

1. (Smoothness and velocity) If $\mathbf{y} : U \to \mathbb{R}^m$ and the curve $c$ (with values in $U$) are $k$ times continuously differentiable ($k \ge 0$), then so is $\mathbf{y} \circ c$, and for $k \ge 1$, $(\mathbf{y} \circ c)'(t) = c_1'(t)\partial_1 \mathbf{y}(c(t)) + c_2'(t)\partial_2 \mathbf{y}(c(t))$. Here $\mathbf{y}$ need not be regular.
2. (Speed and regularity) If $c$ is differentiable at $t$ and $p = c(t)$, then $\lVert (\mathbf{x} \circ c)'(t) \rVert^2 = \langle \mathbf{I}_{\mathbf{x}}(p)c'(t), c'(t) \rangle = Ec_1'^2 + 2Fc_1'c_2' + Gc_2'^2$, and $\langle (\mathbf{x} \circ c)'(t), (\mathbf{x} \circ d)'(s) \rangle = \langle \mathbf{I}_{\mathbf{x}}(p)c'(t), d'(s) \rangle$ for another such curve $d$ with $d(s) = p$. The velocity $(\mathbf{x} \circ c)'(t)$ is nonzero exactly when $c'(t)$ is; for $k$ times continuously differentiable $\mathbf{x}$ and $c$, $\mathbf{x} \circ c$ is a regular curve exactly when $c$ is.
3. (Length) For a continuously differentiable curve $c : [a, b] \to \mathbb{R}^2$ in $U$, $\ell(\mathbf{x} \circ c) = \int_a^b \sqrt{\langle \mathbf{I}_{\mathbf{x}}(c(t))c'(t), c'(t) \rangle}\,dt$, the integrand being continuous. For the straight curve $c(t) = p + tv$ on $[0, h]$ the integrand is $\sqrt{\langle \mathbf{I}_{\mathbf{x}}(p + tv)v, v \rangle}$; for $v = e_1$, $e_2$, $e_1 + e_2$ the quantity under the root is $E_{\mathbf{x}}$, $G_{\mathbf{x}}$, $E_{\mathbf{x}} + 2F_{\mathbf{x}} + G_{\mathbf{x}}$ at $c(t)$.
4. (Piecewise continuously differentiable curves) If $c$ is piecewise continuously differentiable with respect to a partition $P$, so is $\mathbf{x} \circ c$, and $\ell(\mathbf{x} \circ c)$ is the sum of the lengths of $\mathbf{x} \circ (c|_{[x_{i-1}, x_i]})$.
:::

## 직관

곡면 위를 걷는 사람의 발자취는 곡면의 상 안의 점들로 그려지지만, 매개 곡면을 쓰는 사람은 그 발자취를 매개변수 평면 위의 곡선 $c$로 기록합니다. 곡면 위의 곡선은 그 기록을 사상 $\mathbf{x}$로 옮긴 것입니다.

평면 위에서 $c$의 속도가 $c'(t) = (c_1'(t), c_2'(t))$이면, 곡면 위에서는 첫째 좌표 방향의 속도 $\partial_1 \mathbf{x}$를 $c_1'(t)$배, 둘째 좌표 방향의 속도 $\partial_2 \mathbf{x}$를 $c_2'(t)$배 한 것을 더한 속도로 움직입니다((1)). 그래서 속력은 [[first-fundamental-form|제1 기본 형식]]만으로 계산되고((2)), 길이는 그 속력의 적분입니다((3)). 평면 위의 기록 $c$의 길이는 곡면 위의 길이와 대개 다릅니다. 두 길이를 잇는 환율이 점마다 바뀌는 행렬 $\mathbf{I}_{\mathbf{x}}$입니다.

## 증명

:::idea
(1)은 곡선을 따른 연쇄법칙으로 도함수의 식을 얻고, 도함수가 다시 같은 꼴의 합성들의 곱과 합이라는 것으로 $k$에 대한 귀납을 한다. (2)는 그 식에 제1 기본 형식의 (2)를 쓰고, 전미분이 단사라는 것으로 영벡터를 가른다. (3)과 (4)는 곡선의 길이의 정의에 (2)를 넣은 것이다.
:::

:::proof
**(1).** $k$에 대한 귀납으로, 모든 자연수 $m$, 모든 $k$번 연속미분가능한 사상 $\mathbf{y} : U \to \mathbb{R}^m$, 값이 모두 $U$에 있는 모든 $k$번 연속미분가능한 곡선 $c$에 대하여 $\mathbf{y} \circ c$가 $k$번 연속미분가능하다는 것을 보인다.

$k = 0$이면 $\mathbf{y}$와 $c$는 연속이다([[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (i), [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (i)). $t \in J$와 양수 $\varepsilon$이 주어지면, $\mathbf{y}$가 $c(t)$에서 연속이므로 [[continuity-in-metric-spaces|거리공간의 연속]]의 (1)의 (c)에 의해 양수 $\eta$가 있어 $\lVert z - c(t) \rVert < \eta$인 모든 $z \in U$에서 $\lVert \mathbf{y}(z) - \mathbf{y}(c(t)) \rVert < \varepsilon$이고, $c$가 $t$에서 연속이므로 양수 $\delta$가 있어 $|s - t| < \delta$인 모든 $s \in J$에서 $\lVert c(s) - c(t) \rVert < \eta$이다. 그런 $s$에서 $c(s) \in U$이므로 $\lVert \mathbf{y}(c(s)) - \mathbf{y}(c(t)) \rVert < \varepsilon$이다. 따라서 $\mathbf{y} \circ c$는 연속이고 $0$번 연속미분가능하다.

$k$에서 성립한다고 하고 $\mathbf{y}$와 $c$가 $k + 1$번 연속미분가능하다고 하자. k번 연속미분가능한 함수의 (2)의 (iii)에 의해 $\mathbf{y}$는 연속미분가능하므로 [[continuously-differentiable-map|연속미분가능한 사상]]의 정의에 의해 $U$의 모든 점에서 미분가능하고, k번 연속미분가능한 곡선의 (1)의 (iii), (i)에 의해 $c$는 연속미분가능하므로 $J$의 모든 점에서 미분가능하다. [[chain-rule-along-a-curve|곡선을 따른 연쇄법칙]]의 (1)에 의해 $\mathbf{y} \circ c$는 모든 $t \in J$에서 미분가능하고 $(\mathbf{y} \circ c)'(t) = D\mathbf{y}(c(t))c'(t)$이며, [[jacobian-matrix|야코비 행렬]]의 (3)에 의해 이것은 $c_1'(t)\,\partial_1 \mathbf{y}(c(t)) + c_2'(t)\,\partial_2 \mathbf{y}(c(t))$이다. 이것으로 $k \ge 1$일 때의 식도 얻는다($k$번 연속미분가능한 것은 연속미분가능하므로 같은 논법을 쓸 수 있다).

k번 연속미분가능한 함수의 (2)의 (i)에 의해 사상 $\partial_j \mathbf{y} : U \to \mathbb{R}^m$은 $k$번 연속미분가능하고, k번 연속미분가능한 곡선의 (1)의 (iii)에 의해 $c$는 $k$번 연속미분가능하므로, 귀납 가정에 의해 곡선 $\partial_j \mathbf{y} \circ c$는 $k$번 연속미분가능하다. 같은 항목의 (1)의 (ii)에 의해 $c'$은 $k$번 연속미분가능한 곡선이므로 그 성분 함수 $c_j'$은 $k$번 연속미분가능한 실함수이다. 같은 항목의 (2)의 (i)에 의해 $c_j'(\partial_j \mathbf{y} \circ c)$와 그 합 $(\mathbf{y} \circ c)'$은 $k$번 연속미분가능한 곡선이다. 특히 $(\mathbf{y} \circ c)'$은 연속이므로(같은 항목의 (1)의 (iii)) $\mathbf{y} \circ c$의 성분 함수는 도함수가 연속이고, $\mathbf{y} \circ c$는 연속미분가능하다. 같은 항목의 (1)의 (ii)에 의해 $\mathbf{y} \circ c$는 $k + 1$번 연속미분가능하다.

**(2).** (i) [[tangent-plane-of-parametrized-surface|접평면]]의 (2)의 (i)에 의해 $\mathbf{x} \circ c$는 $t$에서 미분가능하고 $(\mathbf{x} \circ c)'(t) = c_1'(t)\partial_1 \mathbf{x}(p) + c_2'(t)\partial_2 \mathbf{x}(p)$이며, 같은 항목의 (1)에 의해 이것은 $D\mathbf{x}(p)c'(t)$이다. 같은 까닭으로 $(\mathbf{x} \circ d)'(s) = D\mathbf{x}(p)d'(s)$이다. [[first-fundamental-form|제1 기본 형식]]의 (2)를 $h = c'(t)$, $h' = d'(s)$에 쓰면 둘째 식이 나오고, $d = c$, $s = t$로 두면 [[norm-in-inner-product-space|노름]]의 (2)에 의해 첫째 식이 나온다. 둘째 줄은 제1 기본 형식의 (2)의 성분 식이다.

(ii) [[regular-parametrized-surface|정칙 매개 곡면]]의 (1)에 의해 선형사상 $D\mathbf{x}(p)$는 단사이다. $c'(t) = 0_{\mathbb{R}^2}$이면 $D\mathbf{x}(p)c'(t) = 0_{\mathbb{R}^3}$이고, $c'(t) \ne 0_{\mathbb{R}^2}$이면 단사이므로 $D\mathbf{x}(p)c'(t) \ne D\mathbf{x}(p)0_{\mathbb{R}^2} = 0_{\mathbb{R}^3}$이다.

(iii) (1)에 의해 $\mathbf{x} \circ c$는 $k$번 연속미분가능하고 $k \ge 1$이므로 연속미분가능하다. [[regular-curve|정칙 곡선]]의 정의와 (ii)에 의해, 모든 $t$에서 $(\mathbf{x} \circ c)'(t) \ne 0_{\mathbb{R}^3}$인 것은 정확히 모든 $t$에서 $c'(t) \ne 0_{\mathbb{R}^2}$일 때이다.

**(3).** (i) k번 연속미분가능한 곡선의 (1)의 (v)에 의해 $c$는 $1$번 연속미분가능하고, (1)을 $k = 1$로 쓰면 $\mathbf{x} \circ c$도 $1$번 연속미분가능하므로 같은 (1)의 (v)에 의해 $[a, b]$ 위의 연속미분가능한 곡선이다. [[length-of-a-curve|곡선의 길이]]의 정의에 의해 $\ell(\mathbf{x} \circ c) = \int_a^b \lVert (\mathbf{x} \circ c)'(t) \rVert\,dt$이고 피적분함수는 연속이다. (2)의 (i)에 의해 $\lVert (\mathbf{x} \circ c)'(t) \rVert$는 $0$ 이상이고 그 제곱이 $\langle \mathbf{I}_{\mathbf{x}}(c(t))c'(t), c'(t) \rangle$이므로, 이 값은 그 수의 제곱근과 같다. 두 피적분함수가 같은 함수이므로 식이 성립한다.

(ii) $c$의 성분 함수는 $t$에서의 값이 $p_j + v_j t$인 일차함수이므로 [[derivative|미분계수와 도함수]]의 (1)에 의해 미분가능하고 도함수는 값이 $v_j$인 상수함수이다. 따라서 $c$는 $[0, h]$ 위의 연속미분가능한 곡선이고 $c'(t) = v$이다. (i)에 넣으면 식을 얻는다. $v = e_1$이면 $\mathbf{I}_{\mathbf{x}}(q)e_1 = (E_{\mathbf{x}}(q), F_{\mathbf{x}}(q))$이므로 $\langle \mathbf{I}_{\mathbf{x}}(q)e_1, e_1 \rangle = E_{\mathbf{x}}(q)$이고, $v = e_2$이면 같은 계산으로 $G_{\mathbf{x}}(q)$이며, $v = e_1 + e_2 = (1, 1)$이면 제1 기본 형식의 (2)의 성분 식에 $a = b = c = d = 1$을 넣어 $E_{\mathbf{x}}(q) + 2F_{\mathbf{x}}(q) + G_{\mathbf{x}}(q)$이다.

**(4).** $1 \le i \le m$에서 $c_i^* = c|_{[x_{i-1}, x_i]}$로 쓰자(이 증명 안에서만 쓰는 이름이다). 가정에 의해 $c_i^*$는 $[x_{i-1}, x_i]$ 위의 연속미분가능한 곡선이고 값이 $U$에 있으므로, (3)의 (i)에 의해 $\mathbf{x} \circ c_i^*$는 $[x_{i-1}, x_i]$ 위의 연속미분가능한 곡선이다. 함수로서 $(\mathbf{x} \circ c)|_{[x_{i-1}, x_i]}$와 $\mathbf{x} \circ c_i^*$는 같은 정의역의 모든 점에서 값이 $\mathbf{x}(c(t))$로 같으므로 같다. 따라서 $\mathbf{x} \circ c$는 $P$에 대해 조각마다 연속미분가능하고 $(\mathbf{x} \circ c)_P$의 $i$번째 곡선은 $\mathbf{x} \circ c_i^*$이다. [[length-of-a-curve|곡선의 길이]]의 (7)에 의해 $\ell(\mathbf{x} \circ c) = \ell((\mathbf{x} \circ c)_P)$이고, 곡선열의 길이의 정의에 의해 이것은 $\ell(\mathbf{x} \circ c_i^*)$의 합이다. $\blacksquare$
:::

## 예시와 반례

:::example[구면의 위선의 길이]
$r > 0$이고 $S = \{p \in \mathbb{R}^2 : -\pi/2 < p_1 < \pi/2\}$라 하자. [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표 $\mathbf{x}(p) = r(\cos p_1 \cos p_2,\ \cos p_1 \sin p_2,\ \sin p_1)$을 $S$로 제한한 정칙 매개 곡면에서, 같은 항목의 편도함수로 계산하면
$$
\begin{aligned}
E_{\mathbf{x}}(p) &= r^2, \quad F_{\mathbf{x}}(p) = 0, \\
G_{\mathbf{x}}(p) &= r^2 \cos^2 p_1
\end{aligned}
$$
이다. $-\pi/2 < a < \pi/2$인 $a$에서 $c(t) = (a, t)$로 정한 $c : [0, 2\pi] \to \mathbb{R}^2$는 $c'(t) = (0, 1)$이므로, (3)의 근호 안은 $G_{\mathbf{x}}(c(t)) = r^2\cos^2 a$이고
$$
\begin{aligned}
\ell(\mathbf{x} \circ c) &= \int_0^{2\pi} r\,|\cos a|\,dt \\
&= 2\pi r\,|\cos a|
\end{aligned}
$$
이다. 매개변수 평면에서 $c$의 길이는 $a$와 상관없이 $2\pi$인데, 곡면 위의 길이는 $a$에 따라 달라진다. $a = 0$이면 적도의 길이 $2\pi r$이다.
:::

:::example[원기둥 위의 나선]
$r > 0$이고 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$은 $\partial_1 \mathbf{x}(p) = (0, 0, 1)$, $\partial_2 \mathbf{x}(p) = (-r\sin p_2,\ r\cos p_2,\ 0)$이므로 $E_{\mathbf{x}} = 1$, $F_{\mathbf{x}} = 0$, $G_{\mathbf{x}} = r^2$이다. $c(t) = (t, t)$로 정한 $c : [0, 2\pi] \to \mathbb{R}^2$가 주는 곡선은 $(\mathbf{x} \circ c)(t) = (r\cos t,\ r\sin t,\ t)$이고, 속력은 (2)로 $\sqrt{1 + r^2}$이며 길이는 $2\pi\sqrt{1 + r^2}$이다. 직접 미분한 $(-r\sin t,\ r\cos t,\ 1)$의 노름과 같다.
:::

:::counterexample[정칙이 아닌 사상에 정칙 곡선을 합성한 것]
$\mathbf{z}(p) = (p_1,\ p_2^3,\ 0)$으로 정한 $\mathbf{z} : \mathbb{R}^2 \to \mathbb{R}^3$은 $\partial_2 \mathbf{z}(p) = (0, 3p_2^2, 0)$이어서 $p_2 = 0$인 점에서 정칙이 아니다. $c(t) = (0, t)$로 정한 $c : \mathbb{R} \to \mathbb{R}^2$는 $c'(t) = (0, 1)$인 정칙 곡선이지만 $(\mathbf{z} \circ c)(t) = (0, t^3, 0)$이고 $(\mathbf{z} \circ c)'(0) = 0_{\mathbb{R}^3}$이다. (2)의 (ii)와 (iii)은 $\mathbf{x}$가 정칙이라는 것을 쓴다. (1)의 미분 횟수와 속도의 식은 $\mathbf{z}$에서도 성립한다.
:::

## 확인 질문

:::check[매개변수 평면의 곡선 $c$의 길이와 곡면 위의 곡선 $\mathbf{x} \circ c$의 길이는 언제 같은가?]
(3)에 의해 $\mathbf{I}_{\mathbf{x}}(c(t))c'(t)$와 $c'(t)$의 내적이 $\lVert c'(t) \rVert^2$과 같으면 된다. 예를 들어 모든 점에서 $\mathbf{I}_{\mathbf{x}} = I_2$인 평면 $(p_1, p_2, 0)$이나 반지름 $1$인 원기둥에서는 모든 곡선에서 같다. 반지름 $2$인 원기둥 $(2\cos p_2, 2\sin p_2, p_1)$에서 $c(t) = (0, t)$, $t \in [0, 2\pi]$이면 $c$의 길이는 $2\pi$이고 곡면 위의 길이는 $4\pi$이다.
:::

:::check[$c$가 연속미분가능한 곡선이고 $\mathbf{x} \circ c$가 정칙 곡선이면 $c$도 정칙 곡선인가?]
그렇다. $c'(t) = 0_{\mathbb{R}^2}$인 $t$가 있으면 그 $t$에서 $(\mathbf{x} \circ c)'(t) = c_1'(t)\partial_1 \mathbf{x}(c(t)) + c_2'(t)\partial_2 \mathbf{x}(c(t)) = 0_{\mathbb{R}^3}$이 되어 $\mathbf{x} \circ c$가 정칙 곡선이라는 것과 어긋난다. (1)의 속도의 식만 썼으므로 $\mathbf{x}$ 대신 정칙이 아닌 연속미분가능한 사상이어도 같다. 거꾸로 사상이 정칙이 아니면 $c$가 정칙이어도 합성한 곡선이 정칙이 아닐 수 있다는 것이 위의 반례이다.
:::
