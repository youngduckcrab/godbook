---
title: 측지선 방정식
title_en: The Geodesic Equations
aliases: [측지선의 미분방정식, geodesic equation, geodesic equations, equations of geodesics]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 위의 곡선의 가속도를 편도함수 두 개와 단위 법벡터로 나누면, 접선 쪽 성분은 c_k″ 에 크리스토펠 기호와 속도의 이차식을 더한 것이고 법선 쪽 성분은 제2 기본 형식의 값이다. 그래서 매개변수 평면의 곡선이 측지선인 것은 정확히 두 개의 이계 미분방정식, 곧 측지선 방정식을 만족할 때이다. 크리스토펠 기호가 모두 0 이면 측지선은 일차식으로 달리는 곡선뿐이고, 제1 기본 형식이 같은 두 곡면은 측지선이 같다. 회전면에서는 두 식을 생성 곡선으로 적는다."
requires: [real-function-space, k-times-continuously-differentiable, standard-inner-product, norm-in-inner-product-space, basis, linear-combination-and-span, interval, real-valued-function, derivative, derivative-and-monotonicity, rules-for-higher-derivatives-of-real-functions, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, first-fundamental-form, second-fundamental-form, christoffel-symbols, christoffel-symbols-from-first-fundamental-form, surface-of-revolution, curve-on-a-parametrized-surface, geodesic-on-a-parametrized-surface]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, 식 (♣♣)과 그 앞 문단, p.71; Remark, p.68; Proposition 4.4 의 증명, p.73; Example 6 (a), (b), pp.71–72; 2.4 Exercises, 연습문제 10, 11, p.76; 2.1 Parametrized Surfaces and the First Fundamental Form, Example 6, p.40"
    checked: original
    note: "출처는 평행 이동의 식 (♣)(Proposition 4.1 의 증명, p.68)에 X = α′ = u′x_u + v′x_v 를 넣어, 곡선 α(t) = x(u(t), v(t)) 가 측지선일 조건을 u″ + Γ^u_{uu}u′² + 2Γ^u_{uv}u′v′ + Γ^u_{vv}v′² = 0 과 v 에 대한 같은 꼴의 식, 곧 (♣♣)로 적는다. 이 항목의 (2)가 이 두 식이고, 이 항목은 평행 이동 없이 가속도를 편도함수와 단위 법벡터로 나눈 (1)에서 얻는다. 출처 Example 6 (a)는 평면의 매개화 x(u, v) = (u, v) 에서 크리스토펠 기호가 모두 0 이어서 측지선이 u″ = v″ = 0 의 해, 곧 (a₁t + b₁, a₂t + b₂) 라고 하고, 이것이 (3)을 평면에 쓴 것이다. 예시 '구면 좌표의 측지선 방정식'은 출처 Example 6 (b)가 구면 좌표로 적는 두 식과 같은 대상이다. 출처의 구면 좌표 x(u, v) = (sin u cos v, sin u sin v, cos u)(p.37 Example 1 (d))는 u 를 북극에서 재고, 이 사이트의 구면 좌표는 p₁ 을 적도에서 잰다. 출처는 이어 u(t) = t, v(t) = v₀ 이 해임을 적는다. 반례 '매개변수 평면의 직선이 측지선이 아닌 평면'과 확인 질문 '극좌표 평면에서 c(t) = (t, β) 는 측지선인가? (t > 0)'은 출처 연습문제 2.4.11(극좌표로 매개화한 평면의 측지선을 (♣♣)로 구하라)과 같은 곡면을 다룬다. 연습문제 2.4.10 도 평면을 x(u, v) = (e^u cos v, e^u sin v, 0) 으로 매개화해 (♣♣)로 측지선을 구하라고 하며, 곧지 않은 매개화의 평면이라는 점에서 같은 종류이다. 확인 질문 '원기둥 𝐱(p) = (r cos p₂, r sin p₂, p₁) 의 측지선을 평면 (p₁, rp₂, 0) 으로 찾을 수 있는가?'는 출처 2.1절 Example 6(p.40)이 평면 (u, v, 0) 과 원기둥 (cos u, sin u, v) 에서 E = G = 1, F = 0 을 계산해 둘이 국소적으로 등거리라고 하는 것과 같은 발상이다. (4)는 출처 p.68 의 Remark 가 평행 이동의 식 (♣)이 제1 기본 형식에만 달려 있어 국소적으로 등거리인 곡면에서 평행 이동이 같다고 적는 것과 같은 발상이다. (5)의 두 식은 출처 Proposition 4.4 의 증명(p.73)이 E = 1, F = 0, G = f(u)² 인 회전면(생성 곡선을 호의 길이로 매개화)에서 (♣♣)를 적은 (†₁), (†₂)와 같은 대상이다."
  - ref: petrunin-curves-and-surfaces
    loc: "15 Geodesics, B Existence and uniqueness, 15.7 Lemma와 그 증명, p.125, geodesics-new.tex:105–169"
    checked: original
    note: "출처 15.7 Lemma 는 매끄러운 함수 f 의 그래프 z = f(x, y) 위의 곡선 (x(t), y(t), z(t)) 가 측지선인 것이 정확히 z = f(x, y) 이고 x″ = g(x, y, x′, y′), y″ = h(x, y, x′, y′) 꼴의 연립 방정식을 만족할 때라고 하며, g, h 는 f 로 정해지는 매끄러운 함수라고 한다. 증명은 γ″ 와 두 편도함수 s_x, s_y 의 내적이 0 이라는 두 식에 z″ 를 넣어 정리한다. 이 항목은 그래프에 한정하지 않고 아무 매개화에서 그 g, h 를 크리스토펠 기호로 적는다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면과 $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], $E_{\mathbf{x}}$, $F_{\mathbf{x}}$, $G_{\mathbf{x}}$는 [[first-fundamental-form|제1 기본 형식]], 사상의 이계 편도함수 $\partial_i \partial_j \mathbf{x}(p)$와 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$, $\mathbf{II}_{\mathbf{x}}(p)$는 [[second-fundamental-form|제2 기본 형식]], 크리스토펠 기호 $\Gamma^{\mathbf{x},k}_{ij}$는 [[christoffel-symbols|크리스토펠 기호]], 측지선은 [[geodesic-on-a-parametrized-surface|측지선]], $\mathbf{x}$ 위의 곡선은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]], 회전면 $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$과 생성 곡선은 [[surface-of-revolution|회전면]]의 것이다. 구간은 [[interval]], 곡선과 그 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선과 $c''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선은 [[regular-curve|정칙 곡선]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $J$는 구간이다.

(1)–(3)에서 $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면이고, $c : J \to \mathbb{R}^2$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 곡선이며(정칙이 아니어도 된다), $\gamma = \mathbf{x} \circ c$이고, $c_1$, $c_2$는 $c$의 성분 함수이다. $t \in J$에 대한 식에서 $c_k'$, $c_k''$은 $t$에서의 값이고, $\Gamma^k_{ij}$는 $\Gamma^{\mathbf{x},k}_{ij}(c(t))$를, $L$, $M$, $N$은 $c(t)$에서의 $L_{\mathbf{x}}$, $M_{\mathbf{x}}$, $N_{\mathbf{x}}$의 값을, $\partial_j \mathbf{x}$와 $\nu_{\mathbf{x}}$는 $c(t)$에서의 값을 줄여 쓴 것이다.

1. (가속도의 좌표) $t \in J$이면
   $$
   \begin{aligned}
   \gamma''(t) &= A_1\,\partial_1 \mathbf{x} + A_2\,\partial_2 \mathbf{x} \\
   &\quad + B\,\nu_{\mathbf{x}}
   \end{aligned}
   $$
   이다. 여기서 $k \in \{1, 2\}$에서
   $$
   \begin{aligned}
   A_k &= c_k'' + \Gamma^k_{11}(c_1')^2 \\
   &\quad + 2\Gamma^k_{12}\,c_1'c_2' \\
   &\quad + \Gamma^k_{22}(c_2')^2, \\
   B &= L(c_1')^2 + 2M c_1'c_2' \\
   &\quad + N(c_2')^2
   \end{aligned}
   $$
   이고, $B = \langle \mathbf{II}_{\mathbf{x}}(c(t))\,c'(t),\ c'(t) \rangle$이다. 글자 $A_1$, $A_2$, $B$는 이 번호 안에서만 쓴다.
2. (측지선 방정식) $c$가 $\mathbf{x}$의 측지선인 것은 정확히 모든 $t \in J$에서
   $$
   \begin{aligned}
   &c_1'' + \Gamma^1_{11}(c_1')^2 + 2\Gamma^1_{12}\,c_1'c_2' \\
   &\qquad + \Gamma^1_{22}(c_2')^2 = 0, \\
   &c_2'' + \Gamma^2_{11}(c_1')^2 + 2\Gamma^2_{12}\,c_1'c_2' \\
   &\qquad + \Gamma^2_{22}(c_2')^2 = 0
   \end{aligned}
   $$
   일 때이다. 이 두 식을 $\mathbf{x}$의 **측지선 방정식**(geodesic equations)이라 한다.
3. (크리스토펠 기호가 모두 $0$인 곡면) 모든 $p \in U$와 $i, j, k \in \{1, 2\}$에서 $\Gamma^{\mathbf{x},k}_{ij}(p) = 0$이라 하자. 그러면 $c$가 $\mathbf{x}$의 측지선인 것은 정확히 $q$, $w \in \mathbb{R}^2$가 있어 모든 $t \in J$에서 $c(t) = q + tw$일 때이다.
4. (제1 기본 형식이 같은 두 곡면) $\mathbf{x}, \tilde{\mathbf{x}} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고 $E_{\mathbf{x}} = E_{\tilde{\mathbf{x}}}$, $F_{\mathbf{x}} = F_{\tilde{\mathbf{x}}}$, $G_{\mathbf{x}} = G_{\tilde{\mathbf{x}}}$라 하자. 값이 모두 $U$에 있는 $2$번 연속미분가능한 곡선 $c : J \to \mathbb{R}^2$가 $\mathbf{x}$의 측지선인 것은 정확히 $c$가 $\tilde{\mathbf{x}}$의 측지선일 때이다.
5. (회전면) $I$가 구간이면서 $\mathbb{R}$의 열린집합이고, $\alpha : I \to \mathbb{R}^2$가 $2$번 연속미분가능한 정칙 곡선이며 모든 $s \in I$에서 $\alpha_1(s) > 0$이라 하자. 회전면의 (1)에 의해 $\mathbf{x}_\alpha$는 $2$번 연속미분가능한 정칙 매개 곡면이다. $c : J \to \mathbb{R}^2$가 값이 모두 $U_I$에 있는 $2$번 연속미분가능한 곡선이고 $\gamma = \mathbf{x}_\alpha \circ c$라 하자. $t \in J$에서, $\alpha_1$, $\alpha_1'$, $\alpha'$, $\alpha''$을 $c_1(t)$에서의 값, $c_k'$, $c_k''$을 $t$에서의 값, $\partial_j \mathbf{x}_\alpha$를 $c(t)$에서의 값으로 두면
   $$
   \begin{aligned}
   &\langle \gamma''(t), \partial_1 \mathbf{x}_\alpha \rangle \\
   &\quad = \lVert \alpha' \rVert^2 c_1'' + \langle \alpha', \alpha'' \rangle (c_1')^2 \\
   &\qquad - \alpha_1\alpha_1'(c_2')^2, \\
   &\langle \gamma''(t), \partial_2 \mathbf{x}_\alpha \rangle \\
   &\quad = \alpha_1^2\,c_2'' + 2\alpha_1\alpha_1'\,c_1'c_2'
   \end{aligned}
   $$
   이다. 따라서 $c$가 $\mathbf{x}_\alpha$의 측지선인 것은 정확히 모든 $t \in J$에서 이 두 수가 모두 $0$일 때이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $C^2$ regular parametrized surface, $c : J \to U$ a $C^2$ curve (not necessarily regular) with components $c_1$, $c_2$, and $\gamma = \mathbf{x} \circ c$. Write $\Gamma^k_{ij}$, $L$, $M$, $N$, $\partial_j\mathbf{x}$, $\nu_{\mathbf{x}}$ for the values at $c(t)$.
1. $\gamma''(t) = A_1\partial_1\mathbf{x} + A_2\partial_2\mathbf{x} + B\nu_{\mathbf{x}}$ with $A_k = c_k'' + \Gamma^k_{11}(c_1')^2 + 2\Gamma^k_{12}c_1'c_2' + \Gamma^k_{22}(c_2')^2$ and $B = L(c_1')^2 + 2Mc_1'c_2' + N(c_2')^2 = \langle \mathbf{II}_{\mathbf{x}}(c(t))c'(t), c'(t) \rangle$.
2. $c$ is a geodesic of $\mathbf{x}$ if and only if $A_1 = A_2 = 0$ for all $t$; these two equations are the geodesic equations of $\mathbf{x}$.
3. If all Christoffel symbols of $\mathbf{x}$ vanish on $U$, the geodesics are exactly the curves $c(t) = q + tw$.
4. Two surfaces on $U$ with the same first fundamental form have the same geodesics.
5. For a surface of revolution $\mathbf{x}_\alpha$ with $\alpha$ a $C^2$ regular curve with $\alpha_1 > 0$, $\langle \gamma'', \partial_1\mathbf{x}_\alpha \rangle = \lVert \alpha' \rVert^2 c_1'' + \langle \alpha', \alpha'' \rangle (c_1')^2 - \alpha_1\alpha_1'(c_2')^2$ and $\langle \gamma'', \partial_2\mathbf{x}_\alpha \rangle = \alpha_1^2 c_2'' + 2\alpha_1\alpha_1' c_1'c_2'$, with $\alpha$ and its derivatives evaluated at $c_1(t)$; $c$ is a geodesic if and only if both vanish for all $t$.
:::

## 직관

곡면 위의 곡선의 가속도에는 두 가지가 섞여 있습니다. 하나는 매개변수 평면에서 $c$ 자체가 빨라지거나 꺾이는 몫 $c_1''\,\partial_1 \mathbf{x} + c_2''\,\partial_2 \mathbf{x}$이고, 다른 하나는 $c$가 곧게 달려도 좌표선 자체가 휘어서 생기는 몫 $(c_1')^2\,\partial_1 \partial_1 \mathbf{x} + 2c_1'c_2'\,\partial_1 \partial_2 \mathbf{x} + (c_2')^2\,\partial_2 \partial_2 \mathbf{x}$입니다. 뒤의 것을 접선 쪽과 법선 쪽으로 나눈 계수가 크리스토펠 기호와 제2 기본 형식이고, (1)은 이 두 몫을 모아 적은 것입니다.

측지선은 가속도가 접평면에 수직인 곡선이므로, 접선 쪽 두 계수 $A_1$, $A_2$가 $0$이라는 것이 정확히 측지선이라는 조건입니다. 그래서 측지선은 $c'' = (\text{위치와 속도의 식})$ 꼴의 이계 미분방정식의 해이고, 다음 항목에서 상미분방정식의 존재와 유일성을 쓸 수 있게 됩니다. 법선 쪽 계수 $B$는 방정식에 들어가지 않습니다. 곡면이 바깥으로 얼마나 휘는지는 측지선이 무엇인지와 상관이 없고, 곡면이 미는 힘이 그 몫을 맡습니다.

크리스토펠 기호는 [[christoffel-symbols-from-first-fundamental-form|크리스토펠 기호의 제1 기본 형식 표현]]에 의해 $E$, $F$, $G$와 그 편도함수만으로 정해집니다. 따라서 측지선도 곡면 안에서 길이와 각을 재는 법만으로 정해지고, 제1 기본 형식이 같은 두 곡면은 측지선이 같습니다((4)). 원기둥과 평면이 그 예입니다(확인 질문).

## 증명

:::idea
곡면 위의 곡선의 속도를 편도함수로 적은 식을 한 번 더 미분하고, 이계 편도함수에 크리스토펠 기호의 분해를 넣어 계수를 모은다. 세 벡터 $\partial_1 \mathbf{x}$, $\partial_2 \mathbf{x}$, $\nu_{\mathbf{x}}$가 기저이므로 가속도가 법선 쪽에만 있는 것은 접선 쪽 계수가 모두 $0$인 것과 같다.
:::

:::proof
**(1)** [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)을 $\mathbf{y} = \mathbf{x}$와 $k = 2$에 쓰면 $\gamma$는 $2$번 연속미분가능하고, 모든 $s \in J$에서 $\gamma'(s) = c_1'(s)\,\partial_1 \mathbf{x}(c(s)) + c_2'(s)\,\partial_2 \mathbf{x}(c(s))$이다. $\ell \in \{1, 2\}$라 하자. [[second-fundamental-form|제2 기본 형식]]의 정의 문단에 의해 사상 $\partial_\ell \mathbf{x} : U \to \mathbb{R}^3$은 연속미분가능하므로 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)에 의해 $1$번 연속미분가능하고, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (iii)에 의해 $c$는 $1$번 연속미분가능하다. 매개 곡면 위의 곡선의 (1)을 $\mathbf{y} = \partial_\ell \mathbf{x}$와 $k = 1$에 쓰면 곡선 $\partial_\ell \mathbf{x} \circ c$는 미분가능하고, $t$에서의 미분계수는 $p = c(t)$에서
$$
\begin{aligned}
&c_1'(t)\,\partial_1 \partial_\ell \mathbf{x}(p) \\
&\quad + c_2'(t)\,\partial_2 \partial_\ell \mathbf{x}(p)
\end{aligned}
$$
이다. 성분 함수 $c_\ell$은 $2$번 연속미분가능하므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (ii)에 의해 $c_\ell'$은 미분가능하고 그 도함수는 $c_\ell''$이다. k번 연속미분가능한 곡선의 (1)의 (ii)에 의해 $\gamma'' = (\gamma')'$이므로, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)의 합과 곱의 규칙으로 $\gamma' = c_1'\,(\partial_1 \mathbf{x} \circ c) + c_2'\,(\partial_2 \mathbf{x} \circ c)$를 $t$에서 미분하면, 값을 모두 $t$와 $p$에서 적어
$$
\begin{aligned}
\gamma''(t) &= c_1''\,\partial_1 \mathbf{x} + c_2''\,\partial_2 \mathbf{x} \\
&\quad + c_1'\bigl(c_1'\,\partial_1 \partial_1 \mathbf{x} \\
&\qquad + c_2'\,\partial_2 \partial_1 \mathbf{x}\bigr) \\
&\quad + c_2'\bigl(c_1'\,\partial_1 \partial_2 \mathbf{x} \\
&\qquad + c_2'\,\partial_2 \partial_2 \mathbf{x}\bigr)
\end{aligned}
$$
이다. 제2 기본 형식의 (1)의 (ii)에 의해 $\partial_2 \partial_1 \mathbf{x}(p) = \partial_1 \partial_2 \mathbf{x}(p)$이므로 뒤의 네 항은 $(c_1')^2\,\partial_1 \partial_1 \mathbf{x} + 2c_1'c_2'\,\partial_1 \partial_2 \mathbf{x} + (c_2')^2\,\partial_2 \partial_2 \mathbf{x}$이다. 여기에 [[christoffel-symbols|크리스토펠 기호]]의 (1)의 세 식을 $p$에서 넣으면 $\partial_1 \mathbf{x}$의 계수는 $c_1'' + \Gamma^1_{11}(c_1')^2 + 2\Gamma^1_{12}c_1'c_2' + \Gamma^1_{22}(c_2')^2 = A_1$, $\partial_2 \mathbf{x}$의 계수는 같은 꼴로 $A_2$, $\nu_{\mathbf{x}}$의 계수는 $L(c_1')^2 + 2Mc_1'c_2' + N(c_2')^2 = B$이다. 마지막 등식 $B = \langle \mathbf{II}_{\mathbf{x}}(p)c'(t), c'(t) \rangle$은 제2 기본 형식의 (5)의 마지막 문장을 $h = c'(t)$에 쓴 것이다.

**(2)** [[geodesic-on-a-parametrized-surface|측지선]]의 (1)에 의해 $c$가 측지선인 것은 정확히 모든 $t \in J$에서 $\gamma''(t) \in \operatorname{span}(\nu_{\mathbf{x}}(c(t)))$일 때이다. $t \in J$를 고정하고 (1)의 $A_1$, $A_2$, $B$를 쓰자. $A_1 = A_2 = 0$이면 $\gamma''(t) = B\,\nu_{\mathbf{x}}$이므로 이 생성에 든다. 거꾸로 실수 $s$로 $\gamma''(t) = s\,\nu_{\mathbf{x}}$이면
$$
\begin{aligned}
&A_1\,\partial_1 \mathbf{x} + A_2\,\partial_2 \mathbf{x} + B\,\nu_{\mathbf{x}} \\
&\quad = 0\,\partial_1 \mathbf{x} + 0\,\partial_2 \mathbf{x} + s\,\nu_{\mathbf{x}}
\end{aligned}
$$
이다. 크리스토펠 기호의 (1)에 의해 길이 $3$인 열 $\partial_1 \mathbf{x}, \partial_2 \mathbf{x}, \nu_{\mathbf{x}}$는 $\mathbb{R}^3$의 [[basis|기저]]이고, 기저에 관한 좌표는 하나뿐이므로 $A_1 = A_2 = 0$이다. 따라서 $c$가 측지선인 것은 정확히 모든 $t$에서 $A_1 = A_2 = 0$일 때이고, 이것이 두 식이다.

**(3)** 가정에서 (2)의 두 식은 모든 $t$에서 $c_1''(t) = 0$, $c_2''(t) = 0$이 된다. $c$가 측지선이라 하고 $k \in \{1, 2\}$라 하자. $c_k'$의 도함수 $c_k''$이 늘 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 실수 $w_k$가 있어 늘 $c_k' = w_k$이다. [[derivative|미분계수와 도함수]]의 (1)에 의해 $t$에서의 값이 $w_k t$인 실함수의 도함수도 늘 $w_k$이므로, 도함수와 증가·감소의 (2)에 의해 실수 $q_k$가 있어 모든 $t$에서 $c_k(t) = q_k + w_k t$이다. $q = (q_1, q_2)$, $w = (w_1, w_2)$로 두면 $c(t) = q + tw$이다. 거꾸로 모든 $t$에서 $c(t) = q + tw$이면 곡선의 미분과 평균값 부등식의 (4)에 의해 $c'$은 값이 늘 $w$인 상수 곡선이고, 같은 (4)와 k번 연속미분가능한 곡선의 (1)의 (ii)에 의해 $c'' = (c')'$은 늘 $0_{\mathbb{R}^2}$이다. 따라서 두 식이 성립하고 (2)에 의해 $c$는 측지선이다.

**(4)** [[christoffel-symbols-from-first-fundamental-form|크리스토펠 기호의 제1 기본 형식 표현]]의 (3)에 의해 모든 $p \in U$와 $i, j, k$에서 $\Gamma^{\mathbf{x},k}_{ij}(p) = \Gamma^{\tilde{\mathbf{x}},k}_{ij}(p)$이다. 따라서 (2)의 두 식은 $\mathbf{x}$에 대한 것과 $\tilde{\mathbf{x}}$에 대한 것이 같은 식이고, (2)를 두 곡면에 쓰면 된다.

**(5)** $t \in J$를 고정하고 $p = c(t)$로 두며, (1)을 $\mathbf{x} = \mathbf{x}_\alpha$에 쓴다. [[surface-of-revolution|회전면]]의 (1)에 의해 $\langle \partial_1 \mathbf{x}_\alpha(p), \partial_2 \mathbf{x}_\alpha(p) \rangle = 0$, $\lVert \partial_1 \mathbf{x}_\alpha(p) \rVert^2 = \lVert \alpha' \rVert^2$, $\lVert \partial_2 \mathbf{x}_\alpha(p) \rVert^2 = \alpha_1^2$이고, [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (1)에 의해 $\nu_{\mathbf{x}_\alpha}(p)$는 $T_p\mathbf{x}_\alpha$의 모든 원소, 특히 두 편도함수와 수직이다. 따라서 (1)과 내적의 선형성으로
$$
\begin{aligned}
\langle \gamma''(t), \partial_1 \mathbf{x}_\alpha \rangle &= A_1 \lVert \alpha' \rVert^2, \\
\langle \gamma''(t), \partial_2 \mathbf{x}_\alpha \rangle &= A_2\,\alpha_1^2
\end{aligned}
$$
이다. 크리스토펠 기호의 제1 기본 형식 표현의 (5)에 의해 $p$에서 $\Gamma^1_{11} = \langle \alpha', \alpha'' \rangle / \lVert \alpha' \rVert^2$, $\Gamma^1_{12} = 0$, $\Gamma^1_{22} = -\alpha_1\alpha_1'/\lVert \alpha' \rVert^2$, $\Gamma^2_{11} = 0$, $\Gamma^2_{12} = \alpha_1'/\alpha_1$, $\Gamma^2_{22} = 0$이다. 이것을 $A_1$, $A_2$에 넣으면
$$
\begin{aligned}
A_1 \lVert \alpha' \rVert^2 &= \lVert \alpha' \rVert^2 c_1'' + \langle \alpha', \alpha'' \rangle (c_1')^2 \\
&\quad - \alpha_1\alpha_1'(c_2')^2, \\
A_2\,\alpha_1^2 &= \alpha_1^2\,c_2'' + 2\alpha_1\alpha_1'\,c_1'c_2'
\end{aligned}
$$
이다. 마지막 문장은 측지선의 (1)의 (나)이다.
:::

## 예시와 반례

:::example[구면 좌표의 측지선 방정식]
$r > 0$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표, $S = \{p : |p_1| < \pi/2\}$라 하자. 회전면의 (5)의 (i)에 의해 $\mathbf{x}|_S$는 $I = (-\pi/2, \pi/2)$ 위의 $\alpha(s) = (r\cos s,\ r\sin s)$의 회전면이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]로 $\alpha'(s) = (-r\sin s,\ r\cos s)$, $\alpha''(s) = (-r\cos s,\ -r\sin s)$이므로 $\lVert \alpha' \rVert^2 = r^2$, $\langle \alpha', \alpha'' \rangle = 0$, $\alpha_1\alpha_1' = -r^2\cos s\sin s$이다. (5)의 두 수를 $r^2$으로 나누고 둘째 것은 $\cos c_1$로도 나누면($|c_1| < \pi/2$이므로 [[definition-of-pi|원주율의 정의]]의 (2)의 (iii)에 의해 $\cos c_1 > 0$이다), $c$가 $\mathbf{x}|_S$의 측지선인 것은 정확히 모든 $t$에서
$$
\begin{aligned}
&c_1'' + \sin c_1 \cos c_1\,(c_2')^2 = 0, \\
&\cos c_1\,c_2'' - 2\sin c_1\,c_1'c_2' = 0
\end{aligned}
$$
일 때이다. 경선 $c(t) = (t, \beta)$는 $c_1'' = 0$, $c_2' = 0$이므로 두 식을 만족하고, 적도 $c(t) = (0, t)$는 $\sin 0 = 0$이고 $c_2'' = 0$이므로 두 식을 만족한다. 위선 $c(t) = (\beta, t)$는 둘째 식을 만족하지만 첫째 식은 $\sin\beta\cos\beta$이므로, $0 < |\beta| < \pi/2$이면 측지선이 아니다.
:::

:::counterexample[매개변수 평면의 직선이 측지선이 아닌 평면]
(3)의 가정, 곧 크리스토펠 기호가 모두 $0$이라는 것은 뺄 수 없다. $I = (0, \infty)$ 위의 $\alpha(s) = (s, 0)$은 모든 $k$에서 $k$번 연속미분가능한 정칙 곡선이고 $\alpha_1 > 0$이며, 그 회전면은 $\mathbf{x}_\alpha(p) = (p_1 \cos p_2,\ p_1 \sin p_2,\ 0)$, 곧 평면의 극좌표이다. $\alpha' = (1, 0)$, $\alpha'' = 0$이므로 (5)의 두 수는
$$
\begin{aligned}
&c_1'' - c_1\,(c_2')^2, \\
&c_1^2\,c_2'' + 2c_1\,c_1'c_2'
\end{aligned}
$$
이다. 매개변수 평면의 직선 $c(t) = (1, t)$는 $c'' = 0$이지만 첫째 수가 $-1$이므로 측지선이 아니다. 곡면 위에서 이 곡선은 반지름 $1$인 원을 돈다. 크리스토펠 기호의 제1 기본 형식 표현의 (5)에 의해 이 곡면에서 $\Gamma^1_{22}(p) = -p_1 \ne 0$이다. 평면이라도 매개화가 곧지 않으면 매개변수 평면의 직선과 측지선이 어긋난다.
:::

## 확인 질문

:::check[극좌표 평면에서 c(t) = (t, β) 는 측지선인가? (t > 0)]
그렇습니다. 반례의 극좌표 $\mathbf{x}_\alpha$에서 $c_1(t) = t$, $c_2(t) = \beta$이므로 $c_1'' = 0$, $c_2' = 0$, $c_2'' = 0$이고 (5)의 두 수가 모두 $0$입니다. 곡면 위에서는 원점에서 나가는 반직선 $t(\cos\beta, \sin\beta, 0)$을 속력 $1$로 달리는 곡선입니다.
:::

:::check[원기둥 𝐱(p) = (r cos p₂, r sin p₂, p₁) 의 측지선을 평면 (p₁, rp₂, 0) 으로 찾을 수 있는가?]
그렇습니다. 원기둥은 회전면의 (5)의 (ii)에 의해 $\alpha(s) = (r, s)$의 회전면이고, 회전면의 (1)에 의해 $E = 1$, $F = 0$, $G = r^2$입니다. 평면 $\tilde{\mathbf{x}}(p) = (p_1, rp_2, 0)$은 매개 곡면의 예의 (2)에서 그 항목의 점 $c$를 $0_{\mathbb{R}^3}$으로, $a = (1, 0, 0)$, $b = (0, r, 0)$으로 둔 것이고, 편도함수가 $a$, $b$이므로 $E = \lVert a \rVert^2 = 1$, $F = \langle a, b \rangle = 0$, $G = \lVert b \rVert^2 = r^2$입니다. (4)에 의해 두 곡면의 측지선은 같습니다. 평면은 제2 기본 형식의 (7)의 (ii)에 의해 이계 편도함수가 모두 $0$이므로, 크리스토펠 기호의 (1)의 좌표의 유일성에서 크리스토펠 기호가 모두 $0$이고, (3)에 의해 측지선은 $c(t) = q + tw$ 꼴뿐입니다. 따라서 원기둥의 측지선도 이 꼴뿐입니다.
:::
