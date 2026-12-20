---
title: 측지선의 속력은 일정하다
title_en: Geodesics Have Constant Speed
aliases: [측지선의 속력, 측지선은 속력이 일정하다, geodesics have constant speed, constant speed of geodesics]
kind: lemma
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "매개 곡면의 측지선이 주는 곡면 위의 곡선은 가속도가 속도와 수직이어서 속력이 일정하다. 그래서 측지선은 상수 곡선이거나 정칙 곡선이고, 정칙이면 곡면 위의 곡선도 속력이 일정한 정칙 곡선이다. 측지선의 매개변수를 일차식으로 바꾸어도, 곧 시각을 상수배하고 옮겨도 측지선이며 속력은 그 상수의 절댓값배가 된다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, interval, real-valued-function, derivative, derivative-and-monotonicity, rules-for-higher-derivatives-of-real-functions, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, cosine-and-sine, derivatives-of-cosine-and-sine, definition-of-pi, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, curve-on-a-parametrized-surface, geodesic-on-a-parametrized-surface]
proof: full
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "15 Geodesics, A Definition, 15.2 Lemma, p.123, geodesics-new.tex:22–40"
    checked: original
    note: "출처 Lemma 15.2 는 측지선 γ 의 |γ′| 이 상수이고, 모든 실수 λ 에서 γ_λ(t) = γ(λ·t) 도 측지선이라고 진술한다. 증명은 γ′(t) 가 접벡터이므로 ⟨γ″, γ′⟩ = 0 이고 ⟨γ′, γ′⟩′ = 2⟨γ″, γ′⟩ = 0 이라는 것과, γ_λ″(t) = λ²γ″(λt) 라는 것이다. (1)과 (3)이 이것이고, (3)은 시각을 옮기는 t₀ 를 더하고 새 정의역 J′ 이 구간임을 보인다. 출처의 λ 는 0 을 포함한 모든 실수이고, λ = 0 이면 γ_λ 는 값이 γ(0) 인 상수 곡선이다. 이 항목의 (3)에서도 λ = 0 이면 J′ = ℝ 이고 d 는 상수 곡선이다."
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Example 1, p.67; Proposition 4.2, Definition (geodesic) 아래 문단, p.70; Example 6 (a), (b), p.72"
    checked: original
    note: "출처는 측지선을 정의한 뒤 'since parallel translation preserves lengths, α must have constant speed, although it may not be arclength-parametrized' 라고 적는다. 길이를 지킨다는 것은 같은 쪽의 Proposition 4.2(평행 이동은 길이와 각을 지킨다)이고, 그 증명은 평행인 두 벡터장의 내적을 미분해 0 을 얻는다. 이 항목의 (1)은 평행 이동 없이 같은 미분을 가속도와 속도에 직접 한다. 예시 '구면의 경선을 두 배 빠르게'의 경선은 출처 Example 1(p.67)이 단위 접벡터가 평행이라고 보이는 대원이고, Example 6 (b)(p.72)가 구면 좌표의 측지선 방정식의 해 u(t) = t, v(t) = v₀ 로 드는 북극을 지나는 대원(great circles through the north pole)과 같은 곡선이다(출처의 u 는 북극에서 잰 각이다). 확인 질문 'c(t) = (t³, 0) 은 평면 𝐱(p) = (p₁, p₂, 0) 의 측지선인가?'는 출처 Example 6 (a)(p.72)가 평면의 측지선을 직선 (a₁t + b₁, a₂t + b₂) 로 구하고 'Note that α does in fact have constant speed' 라고 적는 것과 같은 평면을 다룬다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], $\mathbf{x}$ 위의 곡선은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]], 측지선은 [[geodesic-on-a-parametrized-surface|측지선]]의 것이다. 구간은 [[interval]], 곡선과 그 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 속력 $\lVert \gamma' \rVert$은 [[regular-curve|정칙 곡선과 단위 접벡터]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합, $J$는 구간이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면, $c : J \to \mathbb{R}^2$는 $\mathbf{x}$의 측지선이며 $\gamma = \mathbf{x} \circ c$이다.

1. (속력은 일정하다) 모든 $t \in J$에서 $\langle \gamma''(t), \gamma'(t) \rangle = 0$이다. $t$에서의 값이 $\langle \gamma'(t), \gamma'(t) \rangle$인 실함수 $J \to \mathbb{R}$는 상수함수이고, $0$ 이상인 실수 $v$가 있어 모든 $t \in J$에서 $\lVert \gamma'(t) \rVert = v$이다.
2. (두 경우) (1)의 $v$에 대하여 다음 둘 가운데 하나가 성립한다.
   - (i) $v = 0$이다. 이때 $c$는 값이 하나인 곡선, 곧 어떤 $p \in U$에서 모든 $t \in J$에 대해 $c(t) = p$인 곡선이다.
   - (ii) $v > 0$이다. 이때 $c$는 $2$번 연속미분가능한 정칙 곡선이고, $\gamma$는 속력이 늘 $v$인 $2$번 연속미분가능한 정칙 곡선이다.

   따라서 측지선은 상수 곡선이거나 정칙 곡선이다.
3. (시각의 일차 변환) $\lambda$가 실수이고 $t_0 \in J$라 하자. $J' = \{s \in \mathbb{R} : \lambda s + t_0 \in J\}$는 구간이다. $s$에서의 값이 $c(\lambda s + t_0)$인 곡선 $d : J' \to \mathbb{R}^2$는 $\mathbf{x}$의 측지선이고, 모든 $s \in J'$에서
   $$
   \begin{aligned}
   (\mathbf{x} \circ d)'(s) &= \lambda\,\gamma'(\lambda s + t_0), \\
   (\mathbf{x} \circ d)''(s) &= \lambda^2\,\gamma''(\lambda s + t_0)
   \end{aligned}
   $$
   이며, 모든 $s \in J'$에서 $\lVert (\mathbf{x} \circ d)'(s) \rVert = |\lambda|\,v$이다. $\lambda = 0$이면 $J' = \mathbb{R}$이고 $d$는 값이 늘 $c(t_0)$인 상수 곡선이다.
:::

:::english
Let $c : J \to U$ be a geodesic of a $C^2$ regular parametrized surface $\mathbf{x}$ and $\gamma = \mathbf{x} \circ c$.
1. $\langle \gamma'', \gamma' \rangle = 0$, so $\lVert \gamma' \rVert$ is a constant $v \ge 0$.
2. Either $v = 0$ and $c$ is constant, or $v > 0$ and $c$ and $\gamma$ are $C^2$ regular curves, $\gamma$ having constant speed $v$.
3. For real $\lambda$ and $t_0 \in J$, the set $J' = \{s : \lambda s + t_0 \in J\}$ is an interval and $d(s) = c(\lambda s + t_0)$ is a geodesic of $\mathbf{x}$, with $(\mathbf{x} \circ d)'' = \lambda^2\,\gamma''(\lambda s + t_0)$ and $\lVert (\mathbf{x} \circ d)' \rVert = |\lambda|\,v$.
:::

## 직관

측지선의 가속도는 곡면에 수직이고, 속도는 곡면에 접합니다. 그래서 가속도는 속도와 수직이고, 달리는 방향으로 밀거나 끄는 성분이 없습니다. 속력의 제곱 $\langle \gamma', \gamma' \rangle$의 도함수가 $2\langle \gamma'', \gamma' \rangle$이므로 속력은 바뀌지 않습니다. 물리로 말하면 마찰 없이 미끄러지는 구슬의 운동 에너지가 보존된다는 것입니다.

속력이 일정하므로 측지선은 두 갈래로 나뉩니다. 한 번이라도 멈추면 늘 멈춰 있는 것이고, 한 번도 멈추지 않으면 정칙 곡선입니다. 어느 시각에만 속도가 $0$이 되는 측지선은 없습니다((2)).

시각을 $\lambda$배로 바꾸면 속도는 $\lambda$배, 가속도는 $\lambda^2$배가 됩니다. $\lambda^2 \ge 0$이므로 가속도는 방향이 그대로이거나 $0$이 되고, 어느 쪽이든 접평면에 수직이라는 것은 지켜집니다. $\lambda \ne 0$이면 같은 길을 $|\lambda|$배의 빠르기로 달리는 측지선이고, $\lambda = 0$이면 한 점에 멈춘 상수 곡선입니다((3)). 시각을 옮기는 $t_0$는 출발 시각을 바꿀 뿐입니다.

## 증명

:::idea
속도는 접평면에 있고 가속도는 접평면에 수직이므로 둘의 내적은 $0$이고, 그것이 속력의 제곱의 도함수의 절반이다. (2)는 속력이 $0$이면 매개변수 평면의 속도도 $0$이라는 것으로 가른다. (3)은 합성 곡선을 두 번 미분한다.
:::

:::proof
**(1)** $t \in J$라 하자. $c$는 미분가능하므로 [[tangent-plane-of-parametrized-surface|접평면]]의 (2)의 (i)에 의해 $\gamma'(t) \in T_{c(t)}\mathbf{x}$이고, 측지선의 정의에서 $w = \gamma'(t)$로 두면 $\langle \gamma''(t), \gamma'(t) \rangle = 0$이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (ii)에 의해 $\gamma'$은 미분가능하고 $(\gamma')' = \gamma''$이므로, [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)의 내적의 규칙에 의해 실함수 $\langle \gamma', \gamma' \rangle$은 $J$에서 미분가능하고 그 $t$에서의 미분계수는 $2\langle \gamma''(t), \gamma'(t) \rangle = 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 이 실함수는 상수함수이다. $J$의 원소 $t_1$을 하나 고정하고 $v = \lVert \gamma'(t_1) \rVert \ge 0$으로 두면, 모든 $t$에서 $\lVert \gamma'(t) \rVert^2 = v^2$이고 두 수 $\lVert \gamma'(t) \rVert$, $v$가 $0$ 이상이므로 $\lVert \gamma'(t) \rVert = v$이다. 실제로 $0 \le a < b$이면 $a^2 < b^2$이므로, $0$ 이상인 두 수의 제곱이 같으면 두 수가 같다.

**(2)** (i) $v = 0$이면 모든 $t$에서 $\gamma'(t) = 0_{\mathbb{R}^3}$이고, [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (2)의 (ii)에 의해 모든 $t$에서 $c'(t) = 0_{\mathbb{R}^2}$이다. $c$는 $1$번 연속미분가능하므로 k번 연속미분가능한 곡선의 (4)의 (i)에 의해 값이 하나인 곡선이다.

(ii) $v > 0$이면 모든 $t$에서 $\gamma'(t) \ne 0_{\mathbb{R}^3}$이므로, 매개 곡면 위의 곡선의 (2)의 (ii)에 의해 모든 $t$에서 $c'(t) \ne 0_{\mathbb{R}^2}$이다. $c$는 $2$번 연속미분가능하므로 [[regular-curve|정칙 곡선]]의 정의에 의해 $2$번 연속미분가능한 정칙 곡선이고, 매개 곡면 위의 곡선의 (2)의 (iii)을 $k = 2$로 쓰면 $\gamma$도 그렇다. 그 속력은 (1)에 의해 늘 $v$이다.

**(3)** 먼저 $J'$이 구간임을 보인다. $\lambda = 0$이면 $t_0 \in J$이므로 $J' = \mathbb{R}$이고 이것은 구간이다. $\lambda \ne 0$이라 하자. [[interval|구간]]의 정의 (i)에 의해 $J$에는 서로 다른 원소 $t_1$, $t_2$가 있고, $s_i = (t_i - t_0)/\lambda$로 두면 $\lambda s_i + t_0 = t_i \in J$이므로 $s_1$, $s_2$는 $J'$의 서로 다른 원소이다. 다음으로 $s_1$, $s_2 \in J'$이고 $s_1 < s < s_2$라 하자. $\lambda > 0$이면 $\lambda s_1 + t_0 < \lambda s + t_0 < \lambda s_2 + t_0$이고, $\lambda < 0$이면 부등호가 모두 거꾸로이다. 어느 쪽이든 $\lambda s + t_0$는 $J$의 두 원소 사이에 있으므로 구간의 정의 (ii)에 의해 $J$에 있고, $s \in J'$이다. 따라서 $J'$은 구간이다.

$h : J' \to J$를 $h(s) = \lambda s + t_0$로 두자. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 $h$를 $J'$ 위의 실함수로 본 것은 $2$번 연속미분가능하고, [[derivative|미분계수와 도함수]]의 (1)에 의해 모든 $s$에서 $h'(s) = \lambda$이다. $d = c \circ h$이고 $\mathbf{x} \circ d = \gamma \circ h$이다. k번 연속미분가능한 곡선의 (3)에 의해 $d$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 곡선이고 $(\gamma \circ h)' = h'\,(\gamma' \circ h) = \lambda\,(\gamma' \circ h)$이다. 같은 (3)을 $1$번 연속미분가능한 곡선 $\gamma'$에 쓰면 $(\gamma' \circ h)' = \lambda\,(\gamma'' \circ h)$이고, 같은 항목의 (2)의 (iv)의 상수배의 규칙에 의해
$$
\begin{aligned}
(\gamma \circ h)''(s) &= \lambda \cdot \lambda\,\gamma''(h(s)) \\
&= \lambda^2\,\gamma''(\lambda s + t_0)
\end{aligned}
$$
이다. $c$가 측지선이므로 모든 $w \in T_{d(s)}\mathbf{x} = T_{c(h(s))}\mathbf{x}$에서 $\langle \gamma''(h(s)), w \rangle = 0$이고, 따라서 $\langle (\gamma \circ h)''(s), w \rangle = \lambda^2 \cdot 0 = 0$이다. 곧 $d$는 $\mathbf{x}$의 측지선이다. 또 $\lVert (\gamma \circ h)'(s) \rVert = \lVert \lambda\,\gamma'(h(s)) \rVert = |\lambda|\,v$이다. $\lambda = 0$이면 $h$는 값이 늘 $t_0$이므로 $d$는 값이 늘 $c(t_0)$이다.
:::

## 예시와 반례

:::example[구면의 경선을 두 배 빠르게]
$r > 0$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (4)의 구면 좌표, $S = \{p : |p_1| < \pi/2\}$라 하자. 실수 $\alpha$를 고정하고 $c(t) = (t, \alpha)$, $J = (-\pi/2, \pi/2)$로 두면 $\gamma(t) = r(\cos t\cos\alpha,\ \cos t\sin\alpha,\ \sin t)$이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]로 성분마다 두 번 미분하면 $\gamma''(t) = -\gamma(t)$이다. [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]의 (5)의 (iv)에 의해 $\nu_{\mathbf{x}|_S}(c(t)) = -r^{-1}\gamma(t)$이므로 $\gamma''(t) = r\,\nu_{\mathbf{x}|_S}(c(t))$이고, 측지선의 (1)의 (다)에 의해 $c$는 $\mathbf{x}|_S$의 측지선이다. 속력은 $r$이다.

(3)을 $\lambda = 2$, $t_0 = 0$으로 쓰면
$$
\begin{aligned}
J' &= \{s : 2s \in J\} \\
&= (-\pi/4,\ \pi/4)
\end{aligned}
$$
이고, $d(s) = (2s, \alpha)$는 $\mathbf{x}|_S$의 측지선이다. $\mathbf{x} \circ d$는 같은 경선의 같은 부분을 속력 $2r$로 달리고, 가속도는 $4\gamma''(2s) = -4\gamma(2s)$이다. $\lambda = -1$이면 $d(s) = (-s, \alpha)$이고 같은 경선을 반대 방향으로 속력 $r$로 달린다.
:::

:::counterexample[속력이 일정한 평면의 원]
(1)의 역은 거짓이다. 속력이 일정하다고 측지선인 것은 아니다. 평면 $\mathbf{x}(p) = (p_1, p_2, 0)$과 $c(t) = (\cos t, \sin t)$를 보자. $\gamma(t) = (\cos t, \sin t, 0)$의 속력은 [[cosine-and-sine|코사인과 사인]]의 $\cos^2 t + \sin^2 t = 1$에 의해 늘 $1$이지만, $\gamma''(t) = (-\cos t, -\sin t, 0)$이고 $\partial_1 \mathbf{x}(c(t)) = (1, 0, 0)$이므로
$$
\langle \gamma''(t), \partial_1 \mathbf{x}(c(t)) \rangle = -\cos t
$$
이다. $t = 0$에서 이 값은 $-1$이므로 측지선의 (1)의 (나)에 의해 $c$는 $\mathbf{x}$의 측지선이 아니다. 평면 위의 원은 접평면 안에서 휘므로 가속도가 접평면 안에 있다.
:::

## 확인 질문

:::check[c(t) = (t³, 0) 은 평면 𝐱(p) = (p₁, p₂, 0) 의 측지선인가?]
아닙니다. $\gamma(t) = (t^3, 0, 0)$의 속력은 $3t^2$이어서 $t = 0$에서 $0$이고 다른 시각에서는 $0$이 아닙니다. (2)에 의해 측지선의 속력은 늘 $0$이거나 늘 양수이므로 $c$는 측지선일 수 없습니다. 직접 보아도 $\gamma''(t) = (6t, 0, 0)$과 $\partial_1 \mathbf{x} = e_1$의 내적이 $t \ne 0$에서 $0$이 아닙니다. 상은 직선이지만 속력이 바뀌는 매개화입니다.
:::

:::check[측지선 c 에서 λ = −1, t₀ 를 쓰면 어떤 곡선이 되는가?]
$d(s) = c(t_0 - s)$이고, 정의역은 $J' = \{s : t_0 - s \in J\}$입니다. 같은 곡선을 시각 $t_0$를 기준으로 거꾸로 달리는 것이고, (3)에 의해 측지선이며 속력은 $c$의 것과 같습니다. 가속도는 $(-1)^2 = 1$배이므로 시각을 맞추면 그대로입니다.
:::
