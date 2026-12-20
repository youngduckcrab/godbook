---
title: 측지선
title_en: Geodesic on a Parametrized Surface
aliases: [측지선, 곡면의 측지선, 매개 곡면의 측지선, geodesic, geodesic on a surface]
kind: definition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 위에서, 매개변수 평면의 두 번 연속미분가능한 곡선이 주는 곡면 위의 곡선의 가속도가 모든 시각에 그 점의 접평면에 수직일 때 그 곡선을 측지선이라 한다. 정칙을 요구하지 않으므로 상수 곡선도 측지선이다. 이 조건은 가속도가 두 편도함수와 수직인 것, 가속도가 단위 법벡터의 실수배인 것과 같고, 정의역의 제한, 강체 운동, 수배, 매개변수 바꾸기에서 지켜진다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, orthogonal-complement, linear-combination-and-span, interval, real-valued-function, rules-for-higher-derivatives-of-real-functions, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, k-times-continuously-differentiable, rigid-motion-of-rn, cosine-and-sine, definition-of-pi, derivative, derivative-and-monotonicity, derivatives-of-cosine-and-sine, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, change-of-parameters-of-a-surface, curve-on-a-parametrized-surface]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "15 Geodesics, A Definition, p.123–124, geodesics-new.tex:5–11, 15.5 Exercise, geodesics-new.tex:63–67; E Shortest paths are geodesics, 15.13 Exercise, p.129, geodesics-new.tex:336–340"
    checked: original
    note: "출처는 매끄러운 곡면 위의 매끄러운 곡선 γ 가 모든 t 에서 가속도 γ″(t) 가 접평면 T_{γ(t)} 에 수직일 때 geodesic 이라 한다. 이 항목의 정의가 이것을 매개 곡면 𝐱 와 매개변수 평면의 곡선 c 로 옮긴 것이고, 매끄러움 대신 두 번 연속미분가능을 가정한다. 출처의 연습문제 15.1 은 나선 (cos t, sin t, t) 가 원기둥 x² + y² = 1 의 측지선임을 보이라고 한다. 예시 '원기둥의 나선'에서 r = 1, a = ω = 1, b = φ = 0 으로 둔 것이 이 곡선이다. 출처의 연습문제 15.13(p.129)도 같은 나선 (cos t, sin t, t) 를 [0, 2π] 위에서 보며 측지선이지만 최단 경로는 아님을 보이라고 한다. 출처의 연습문제 15.5 는 평면에 대해 거울 대칭인 곡면과 그 평면이 만나는 곡선을 호의 길이로 매개화하면 측지선임을 보이라고 한다. 반례 '적도가 아닌 위선'의 끝에 든 적도는 평면 y₃ = 0 에 대해 대칭인 구면의 경우이다."
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Definition (covariant derivative), p.67; Definition (geodesic)과 그 앞 문단, p.70; Example 5, p.71; Example 6 (a), p.72; 2.4 Exercises, 연습문제 4, 6, p.75"
    checked: original
    note: "출처는 곡면 M 위의 매개화된 곡선 α 의 접벡터가 곡선을 따라 평행일 때, 곧 ∇_{α′}α′ = 0 일 때 geodesic 이라 한다. 같은 절 p.67 에서 공변미분 ∇_{α′}X 는 (X∘α)′ 을 접평면에 사영한 것으로 정의되어 있으므로, X = α′ 이면 이 조건은 α″ 이 접평면에 수직이라는 것이고 이 항목의 정의와 같다. 정의 앞 문단은 'if he travels at constant speed, any acceleration should be normal to the surface' 라고 적는다. 이 강의는 공변미분과 평행 이동을 두지 않으므로 가속도로 정의한다. 확인 질문 '평면 𝐱(p) = (p₁, p₂, 0) 의 측지선은 어떤 곡선인가?'는 출처 Example 6 (a)(p.72)가 평면의 매개화 x(u, v) = (u, v) 에서 크리스토펠 기호가 모두 0 이어서 측지선이 u″ = v″ = 0 의 해, 곧 직선 (a₁t + b₁, a₂t + b₂) 임을 보이고 속력이 일정하다고 덧붙이는 것과 같은 대상, 같은 결론이다. 반례 '적도가 아닌 위선'은 출처 Example 5(p.71, 구면의 측지선은 대원뿐이다), 연습문제 2.4.4(단위 구면의 위도원 u = u₀ 의 측지 곡률을 구하라), 연습문제 2.4.6(회전면의 위선 u = u₀ 이 측지선인 것은 정확히 f′(u₀) = 0 일 때)과 같은 대상을 다룬다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면과 $k$번 연속미분가능한 정칙 매개 곡면, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], 매개변수 바꾸기와 야코비 행렬 $[D\varphi(q)]$는 [[change-of-parameters-of-a-surface|매개변수 바꾸기]], $\mathbf{x}$ 위의 곡선 $\mathbf{x} \circ c$는 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 것이다. 구간은 [[interval]], 곡선과 그 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 사상의 $k$번 연속미분가능은 [[k-times-continuously-differentiable|k번 연속미분가능한 함수]], 직교 여공간 $S^\perp$는 [[orthogonal-complement|직교 여공간]], 생성 $\operatorname{span}$은 [[linear-combination-and-span|일차결합과 생성]], 강체 운동과 그 직교행렬 부분은 [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합이고 $J$는 구간이다.

**측지선.** $\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고, $c : J \to \mathbb{R}^2$가 값이 모두 $U$에 있는 $2$번 연속미분가능한 곡선이라 하자. 매개 곡면 위의 곡선의 (1)에 의해 $\gamma = \mathbf{x} \circ c$는 $2$번 연속미분가능한 곡선이다. 모든 $t \in J$와 모든 $w \in T_{c(t)}\mathbf{x}$에서
$$
\langle \gamma''(t), w \rangle = 0
$$
일 때, $c$를 $\mathbf{x}$의 **측지선**(geodesic)이라 한다. 곧 곡면 위의 곡선의 가속도가 모든 시각에 그 점의 접평면에 수직이다. $c$가 정칙 곡선일 것은 요구하지 않는다. 측지선인지는 $\gamma$만이 아니라 $\mathbf{x}$와 $c$에 따라 정해지므로, 늘 "$\mathbf{x}$의 측지선"이라고 곡면을 밝혀 말한다.

다음이 성립한다. (1)–(4)에서 $\mathbf{x}$, $c$, $\gamma$는 위와 같다.

1. (같은 조건) $t \in J$이고 $p = c(t)$라 하자. 다음 넷은 서로 같다.
   - (가) 모든 $w \in T_p\mathbf{x}$에서 $\langle \gamma''(t), w \rangle = 0$이다.
   - (나) $\langle \gamma''(t), \partial_1 \mathbf{x}(p) \rangle = 0$이고 $\langle \gamma''(t), \partial_2 \mathbf{x}(p) \rangle = 0$이다.
   - (다) $\gamma''(t) \in \operatorname{span}(\nu_{\mathbf{x}}(p))$이다.
   - (라) $\gamma''(t) = \langle \gamma''(t), \nu_{\mathbf{x}}(p) \rangle\,\nu_{\mathbf{x}}(p)$이다.

   따라서 $c$가 $\mathbf{x}$의 측지선인 것은 정확히 모든 $t \in J$에서 (나)가 성립할 때이고, 정확히 모든 $t \in J$에서 (라)가 성립할 때이다.
2. (상수 곡선과 제한)
   - (i) $p \in U$이고 $c$가 값이 늘 $p$인 곡선 $J \to \mathbb{R}^2$이면 $c$는 $\mathbf{x}$의 측지선이다.
   - (ii) $c$가 $\mathbf{x}$의 측지선이고 $J_1 \subseteq J$가 구간이면 $c|_{J_1}$도 $\mathbf{x}$의 측지선이다.
3. (제한, 강체 운동, 수배) $\mathbf{x}|_V$, $f \circ \mathbf{x}$, $a\mathbf{x} + b$는 정칙 매개 곡면의 (3)의 사상이다.
   - (i) $V \subseteq U$가 열린집합이고 $c$의 값이 모두 $V$에 있으면, $c$가 $\mathbf{x}|_V$의 측지선인 것은 정확히 $c$가 $\mathbf{x}$의 측지선일 때이다.
   - (ii) $f$가 $\mathbb{R}^3$의 강체 운동이면, $c$가 $f \circ \mathbf{x}$의 측지선인 것은 정확히 $c$가 $\mathbf{x}$의 측지선일 때이다.
   - (iii) $a$가 $0$이 아닌 실수이고 $b \in \mathbb{R}^3$이면, $c$가 $a\mathbf{x} + b$의 측지선인 것은 정확히 $c$가 $\mathbf{x}$의 측지선일 때이다.
4. (매개변수 바꾸기) $V$가 $\mathbb{R}^2$의 열린집합이고, $\varphi : V \to \mathbb{R}^2$가 $2$번 연속미분가능하며 모든 $q \in V$에서 $\varphi(q) \in U$이고 $\det\,[D\varphi(q)] \ne 0$이라 하자. $\tilde{\mathbf{x}} = \mathbf{x} \circ \varphi$로 두면 매개변수 바꾸기의 (2)의 (i)에 의해 $\tilde{\mathbf{x}}$는 $2$번 연속미분가능한 정칙 매개 곡면이다. $\tilde{c} : J \to \mathbb{R}^2$가 값이 모두 $V$에 있는 $2$번 연속미분가능한 곡선이면, $\varphi \circ \tilde{c}$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 곡선이고 $\tilde{\mathbf{x}} \circ \tilde{c} = \mathbf{x} \circ (\varphi \circ \tilde{c})$이며, $\tilde{c}$가 $\tilde{\mathbf{x}}$의 측지선인 것은 정확히 $\varphi \circ \tilde{c}$가 $\mathbf{x}$의 측지선일 때이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $C^2$ regular parametrized surface and $c : J \to U$ a $C^2$ curve on an interval $J$, not necessarily regular, and put $\gamma = \mathbf{x} \circ c$. Then $c$ is a geodesic of $\mathbf{x}$ if, for every $t \in J$, $\gamma''(t)$ is orthogonal to the tangent plane $T_{c(t)}\mathbf{x}$.
1. At each $t$, this is equivalent to $\gamma''(t)$ being orthogonal to $\partial_1\mathbf{x}(c(t))$ and $\partial_2\mathbf{x}(c(t))$, to $\gamma''(t) \in \operatorname{span}(\nu_{\mathbf{x}}(c(t)))$, and to $\gamma''(t) = \langle \gamma''(t), \nu_{\mathbf{x}}(c(t)) \rangle\,\nu_{\mathbf{x}}(c(t))$.
2. Constant curves are geodesics, and restrictions of geodesics to subintervals are geodesics.
3. Geodesics do not change under restriction of the surface to an open set containing the curve, under rigid motions $f \circ \mathbf{x}$, or under $a\mathbf{x} + b$ with $a \ne 0$.
4. If $\varphi : V \to U$ is $C^2$ with $\det [D\varphi] \ne 0$ everywhere, then $\tilde{c}$ is a geodesic of $\mathbf{x} \circ \varphi$ if and only if $\varphi \circ \tilde{c}$ is a geodesic of $\mathbf{x}$.
:::

## 직관

곡면 위를 마찰 없이 미끄러지는 작은 구슬을 생각합니다. 곡면 밖으로 떨어지지 않게 붙잡아 두는 힘은 곡면이 미는 힘뿐이고, 마찰이 없으니 그 힘은 곡면에 수직입니다. 뉴턴의 운동 법칙대로 가속도는 힘과 같은 방향이므로 구슬의 가속도는 늘 곡면에 수직입니다. 이런 움직임이 측지선입니다. 구슬은 곡면을 따라 휘기는 하지만, 곡면 안에서 옆으로 꺾이거나 빨라지고 느려지게 하는 힘은 받지 않습니다.

그래서 측지선은 곡선의 상만이 아니라 달리는 빠르기까지 정하는 말입니다. 원기둥의 가로 원을 일정한 빠르기로 돌면 가속도는 축을 향해 곡면에 수직이지만, 같은 원을 점점 빨라지며 돌면 진행 방향의 가속도가 생겨 측지선이 아닙니다. 다음 항목에서 보듯 측지선은 늘 속력이 일정합니다. 상수 곡선은 가속도가 $0$이어서 아무 평면에나 수직이므로 측지선에 넣습니다.

접평면은 두 편도함수가 펼치는 평면이므로, 가속도가 접평면에 수직이라는 것은 두 편도함수와 내적이 $0$이라는 두 식이고((1)의 (나)), 가속도가 단위 법벡터 쪽으로만 있다는 것이기도 합니다((1)의 (라)). 매개변수를 바꾸어도 곡면 위의 곡선 $\gamma$와 접평면이 그대로이므로 측지선은 측지선으로 옮겨 갑니다((4)).

## 증명

:::idea
(1)은 접평면이 두 편도함수로 펼쳐지고 그 직교 여공간이 단위 법벡터의 생성이라는 것이다. (2)–(4)는 각 경우에 곡면 위의 곡선의 가속도와 접평면이 어떻게 바뀌는지를 이미 있는 진술에서 읽어 정의에 넣는다.
:::

:::proof
**(1)** (가)이면 [[tangent-plane-of-parametrized-surface|접평면]]의 (1)에 의해 $\partial_1 \mathbf{x}(p)$, $\partial_2 \mathbf{x}(p) \in T_p\mathbf{x}$이므로 (나)이다. (나)이면 접평면의 (1)에 의해 $T_p\mathbf{x}$의 원소 $w$는 실수 $a$, $b$로 $w = a\,\partial_1 \mathbf{x}(p) + b\,\partial_2 \mathbf{x}(p)$이고, 내적의 선형성으로 $\langle \gamma''(t), w \rangle = 0$이므로 (가)이다. (가)는 $\gamma''(t) \in (T_p\mathbf{x})^\perp$라는 것이고, [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (1)에 의해 $(T_p\mathbf{x})^\perp = \operatorname{span}(\nu_{\mathbf{x}}(p))$이므로 (가)와 (다)는 같다. (다)이면 실수 $s$로 $\gamma''(t) = s\,\nu_{\mathbf{x}}(p)$이고, 양쪽과 $\nu_{\mathbf{x}}(p)$의 내적을 보면 단위 법벡터의 (1)의 $\lVert \nu_{\mathbf{x}}(p) \rVert = 1$에 의해 $s = \langle \gamma''(t), \nu_{\mathbf{x}}(p) \rangle$이므로 (라)이다. (라)이면 (다)는 바로 나온다. 마지막 문장은 정의와 (가)–(라)가 같다는 것이다.

**(2)** (i) 상수 곡선은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i)에 의해 $2$번 연속미분가능하고, $\gamma = \mathbf{x} \circ c$는 값이 늘 $\mathbf{x}(p)$인 상수 곡선이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 $\gamma'$은 값이 늘 $0_{\mathbb{R}^3}$인 상수 곡선이고, k번 연속미분가능한 곡선의 (1)의 (ii)에 의해 $\gamma'' = (\gamma')'$이므로 같은 (4)를 다시 쓰면 모든 $t$에서 $\gamma''(t) = 0_{\mathbb{R}^3}$이다. 따라서 모든 $w$에서 $\langle \gamma''(t), w \rangle = 0$이다.

(ii) k번 연속미분가능한 곡선의 (1)의 (iv)에 의해 $c|_{J_1}$은 $2$번 연속미분가능하다. $\mathbf{x} \circ (c|_{J_1}) = \gamma|_{J_1}$이고, 같은 (1)의 (iv)에 의해 $(\gamma|_{J_1})'' = \gamma''|_{J_1}$이다. $t \in J_1$에서 조건은 $c$의 그것과 같다.

**(3)** (i) [[regular-parametrized-surface|정칙 매개 곡면]]의 (3)의 (i)에 의해 $\mathbf{x}|_V$는 $2$번 연속미분가능한 정칙 매개 곡면이고, $(\mathbf{x}|_V) \circ c = \gamma$이며, 접평면의 (4)의 (i)에 의해 $T_{c(t)}(\mathbf{x}|_V) = T_{c(t)}\mathbf{x}$이다. 두 조건은 글자 그대로 같다.

(ii) $f(y) = Qy + b_0$이라 하자. 정칙 매개 곡면의 (3)의 (ii)에 의해 $f \circ \mathbf{x}$는 $2$번 연속미분가능한 정칙 매개 곡면이고 $(f \circ \mathbf{x}) \circ c = f \circ \gamma$이다. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (6)의 (i)에 의해 $(f \circ \gamma)''(t) = Q\gamma''(t)$이고, 접평면의 (4)의 (ii)에 의해 $T_{c(t)}(f \circ \mathbf{x})$의 원소는 정확히 $w \in T_{c(t)}\mathbf{x}$에 대한 $Qw$이다. 강체 운동의 (3)에 의해 $\langle Q\gamma''(t), Qw \rangle = \langle \gamma''(t), w \rangle$이므로 두 조건은 같다.

(iii) 정칙 매개 곡면의 (3)의 (iii)에 의해 $a\mathbf{x} + b$는 $2$번 연속미분가능한 정칙 매개 곡면이고, $(a\mathbf{x} + b) \circ c$는 $t$에서의 값이 $a\gamma(t) + b$인 곡선 $\eta$이다. k번 연속미분가능한 곡선의 (2)의 (iv)를 두 번 쓰면 $\eta'(t) = a\gamma'(t)$, $\eta''(t) = a\gamma''(t)$이다. 접평면의 (4)의 (iii)에 의해 $T_{c(t)}(a\mathbf{x} + b) = T_{c(t)}\mathbf{x}$이고, $a \ne 0$이므로 $\langle a\gamma''(t), w \rangle = 0$인 것은 정확히 $\langle \gamma''(t), w \rangle = 0$일 때이다.

**(4)** $\varphi$가 $2$번 연속미분가능하므로, 매개 곡면 위의 곡선의 (1)을 $\mathbf{y} = \varphi$, $m = 2$, $k = 2$와 정의역 $V$에 쓰면 $c = \varphi \circ \tilde{c}$는 $2$번 연속미분가능한 곡선이다. 그 값은 가정에 의해 $U$에 있고, 모든 $t$에서 $\tilde{\mathbf{x}}(\tilde{c}(t)) = \mathbf{x}(\varphi(\tilde{c}(t))) = \mathbf{x}(c(t))$이므로 $\tilde{\mathbf{x}} \circ \tilde{c} = \mathbf{x} \circ c$이다. 두 곡선이 같으므로 가속도 $\gamma''(t)$가 공통이고, [[change-of-parameters-of-a-surface|매개변수 바꾸기]]의 (3)에 의해 $T_{\tilde{c}(t)}\tilde{\mathbf{x}} = T_{\varphi(\tilde{c}(t))}\mathbf{x} = T_{c(t)}\mathbf{x}$이다. 따라서 두 조건은 같다.
:::

## 예시와 반례

:::example[원기둥의 나선]
$r > 0$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$이라 하자. 실수 $a$, $b$, $\omega$, $\phi$를 고정하고 $c(t) = (at + b,\ \omega t + \phi)$로 정한 $c : \mathbb{R} \to \mathbb{R}^2$는 성분이 일차식이므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 $2$번 연속미분가능하다. $\theta(t) = \omega t + \phi$로 쓰면
$$
\begin{aligned}
\gamma(t) &= \bigl(r\cos\theta(t),\ r\sin\theta(t), \\
&\qquad at + b\bigr)
\end{aligned}
$$
이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]로 성분마다 두 번 미분하면
$$
\begin{aligned}
\gamma''(t) &= \bigl(-r\omega^2\cos\theta(t), \\
&\qquad -r\omega^2\sin\theta(t),\ 0\bigr)
\end{aligned}
$$
이다. 단위 법벡터의 (5)의 (v)에 의해 $\nu_{\mathbf{x}}(c(t)) = (-\cos\theta(t), -\sin\theta(t), 0)$이므로 $\gamma''(t) = r\omega^2\,\nu_{\mathbf{x}}(c(t))$이고, (1)의 (다)에 의해 $c$는 $\mathbf{x}$의 측지선이다. $a \ne 0$, $\omega \ne 0$이면 $\gamma$는 나선이고, $a = 0$이면 가로 원, $\omega = 0$이면 세로 직선, 둘 다 $0$이면 상수 곡선이다.
:::

:::counterexample[적도가 아닌 위선]
$r > 0$이고 $\mathbf{x}$가 매개 곡면의 예의 (4)의 구면 좌표, $S = \{p : |p_1| < \pi/2\}$라 하자. $0 < |\beta| < \pi/2$인 실수 $\beta$를 고정하고 $c(t) = (\beta, t)$로 정한 $c : \mathbb{R} \to \mathbb{R}^2$를 보자. 값은 $S$에 있고 속력은 일정하다. $\gamma(t) = r(\cos\beta\cos t,\ \cos\beta\sin t,\ \sin\beta)$는 구면 위의 위선이고
$$
\begin{aligned}
\gamma''(t) &= -r\cos\beta \\
&\quad \cdot (\cos t,\ \sin t,\ 0)
\end{aligned}
$$
이다. 매개 곡면의 예의 (4)의 $\partial_1 \mathbf{x}$에 $p = (\beta, t)$를 넣으면
$$
\begin{aligned}
&\partial_1 \mathbf{x}(c(t)) \\
&\quad = r(-\sin\beta\cos t,\ -\sin\beta\sin t, \\
&\qquad\quad \cos\beta)
\end{aligned}
$$
이므로
$$
\begin{aligned}
&\langle \gamma''(t), \partial_1 \mathbf{x}(c(t)) \rangle \\
&\quad = r^2 \cos\beta \sin\beta
\end{aligned}
$$
이다. [[definition-of-pi|원주율]]의 (2)의 (iii)에 의해 $\cos\beta > 0$이고 (3)의 (i)에 의해 $\sin\beta \ne 0$이므로 이 값은 $0$이 아니고, (1)의 (나)에 의해 $c$는 $\mathbf{x}|_S$의 측지선이 아니다. 위선의 가속도는 위선이 놓인 평면 안에서 축을 향하므로 구의 중심을 향하지 않고, 접평면 쪽 성분이 남는다. $\beta = 0$이면 같은 계산이 $0$을 주고, 적도 $c(t) = (0, t)$는 측지선이다.
:::

## 확인 질문

:::check[평면 𝐱(p) = (p₁, p₂, 0) 의 측지선은 어떤 곡선인가?]
$\partial_1 \mathbf{x}(p) = e_1$, $\partial_2 \mathbf{x}(p) = e_2$이고 $\gamma(t) = (c_1(t), c_2(t), 0)$이므로 $\gamma''(t) = (c_1''(t), c_2''(t), 0)$이다. (1)의 (나)에 의해 $c$가 측지선인 것은 정확히 모든 $t$에서 $c_1''(t) = c_2''(t) = 0$일 때이다. $j \in \{1, 2\}$에서 $c_j'' = 0$이면 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $c_j'$은 어떤 실수 $v_j$인 상수함수이고, $c_j$와 $t$에서의 값이 $v_j t$인 함수는 [[derivative|미분계수와 도함수]]의 (1)에 의해 도함수가 같으므로 같은 항목의 (2)에 의해 실수 $a_j$로 $c_j(t) = a_j + v_j t$이다. 거꾸로 이런 $c$는 $c'' = 0$이다. 따라서 측지선은 정확히 실수 $a_1, a_2, v_1, v_2$로 $c(t) = (a_1 + v_1 t,\ a_2 + v_2 t)$인 곡선, 곧 일정한 빠르기로 달리는 직선과 상수 곡선이다.
:::

:::check[원기둥의 가로 원을 c(t) = (0, t²) 으로 돌면 측지선인가? (t > 0)]
아닙니다. 위 예시의 원기둥에서 $J = (0, \infty)$, $\theta(t) = t^2$로 두면 $\gamma(t) = (r\cos t^2, r\sin t^2, 0)$이고, 연쇄법칙과 곱의 법칙으로 계산하면 $\gamma''(t)$와 $\partial_2 \mathbf{x}(c(t)) = (-r\sin t^2,\ r\cos t^2,\ 0)$의 내적은 $2r^2$입니다. 상은 원기둥의 가로 원으로 예시의 $\omega = 1$인 측지선과 같지만, 돌아가는 빠르기가 바뀌어 진행 방향의 가속도가 생깁니다.
:::
