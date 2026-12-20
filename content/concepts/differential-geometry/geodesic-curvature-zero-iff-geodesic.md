---
title: 측지 곡률이 0 인 것과 측지선
title_en: Vanishing Geodesic Curvature and Geodesics
aliases: [측지 곡률이 0 인 곡선, 측지 곡률과 측지선, geodesic curvature zero, geodesics and geodesic curvature]
kind: proposition
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "두 번 연속미분가능한 정칙 매개 곡면 위의 두 번 연속미분가능한 정칙 곡선이 측지선인 것은 정확히 곡면 위의 곡선의 속력이 일정하고 측지 곡률이 늘 0 일 때이다. 측지 곡률이 늘 0 인 것은 다시 매겨도 지켜지므로, 그것은 정확히 그 곡선을 호의 길이로 다시 매긴 것이 측지선일 때이고, 정확히 어떤 가역 다시 매기기로 측지선이 될 때이다. 측지선을 다시 매긴 곡선이 측지선인 것은 정확히 다시 매기기가 일차식일 때이다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, interval, real-valued-function, derivative, derivative-and-monotonicity, exponential-function, natural-logarithm, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, regular-reparametrization, arc-length-parametrization-of-regular-curve, cosine-and-sine, derivatives-of-cosine-and-sine, determinant, cross-product, regular-parametrized-surface, examples-of-parametrized-surfaces, tangent-plane-of-parametrized-surface, unit-normal-of-parametrized-surface, curve-on-a-parametrized-surface, normal-and-geodesic-curvature, geodesic-on-a-parametrized-surface, geodesics-have-constant-speed]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Definition (geodesic) 아래 문단과 Figure 4.3 아래 문단, p.70–71; 2.4 Exercises, 연습문제 1, 3, p.75"
    checked: original
    note: "출처는 호의 길이로 매개화된 곡선 α 의 곡률 벡터를 다르부 틀로 나눈 뒤 'This terminology arises from the fact that α is a geodesic if and only if its geodesic curvature vanishes' 라고 적는다(p.71). 출처는 측지선을 정의한 문단(p.70)에서 매개화되지 않은 곡선은 호의 길이 매개화가 측지선일 때 측지선이라 부른다고 하므로, 이 문장은 (3)의 꼴과 같다. 연습문제 2.4.3 은 호의 길이로 매개화되지 않은 곡선의 속도 벡터가 평행인 것이 정확히 κ_g = 0 이고 υ′ = 0 일 때임을 보이라고 한다. (1)이 같은 조건을 속도의 평행 대신 측지선(가속도가 접평면에 수직)으로 진술한 것이고, 반례 '점점 빨라지는 가로 원'은 그 연습문제의 υ′ = 0 이 깨지는 경우이다. 연습문제 2.4.1 은 원기둥 x² + y² = a² 위의 원 x² + y² = a², z = 0 을 따라 벡터 (0, 0, 1) 을 평행 이동하게 하며, 예시 '원기둥의 가로 원'과 같은 곡선을 다룬다."
  - ref: petrunin-curves-and-surfaces
    loc: "16 Parallel transport, D Total geodesic curvature, p.137, parallel-new.tex:144–149; 15 Geodesics, A Definition, 15.5 Exercise, p.124, geodesics-new.tex:63–67"
    checked: original
    note: "출처는 측지 곡률의 적분을 다루는 절에서 'In particular, geodesics have vanishing geodesic curvature' 라고 적는다. (1)의 ⇒ 방향이다. 측지 곡률 k_g 의 정의는 같은 책 11장 A Darboux frame(p.98)의 단위 속력 곡선의 것이다. 출처의 연습문제 15.5(거울 대칭인 곡면과 대칭 평면이 만나는 곡선을 호의 길이로 매개화하면 측지선이다)는 예시 '원기둥의 가로 원'의 원기둥과 평면 y₃ = b 에도 해당한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^2$, $\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 정칙 매개 곡면은 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 접평면 $T_p\mathbf{x}$는 [[tangent-plane-of-parametrized-surface|접평면]], 단위 법벡터 $\nu_{\mathbf{x}}$는 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]], $\mathbf{x}$ 위의 곡선은 [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]], 법곡률 $\kappa_{\mathrm{n}}^{\mathbf{x}}[c]$와 측지 곡률 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c]$는 [[normal-and-geodesic-curvature|법곡률과 측지 곡률]], 측지선은 [[geodesic-on-a-parametrized-surface|측지선]]의 것이다. 구간은 [[interval]], $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 속력 $\lVert \gamma' \rVert$은 [[regular-curve|정칙 곡선과 단위 접벡터]], 가역 다시 매기기와 "방향을 지키는"은 [[regular-reparametrization|정칙 곡선의 다시 매기기]], 호의 길이 함수 $s_{\gamma, t_0}$와 단위 속력 곡선은 [[arc-length-parametrization-of-regular-curve|호의 길이로 다시 매기기]]의 것이다. 아래에서 $U$는 $\mathbb{R}^2$의 열린집합, $J$는 구간이고, $\mathbf{x} : U \to \mathbb{R}^3$은 $2$번 연속미분가능한 정칙 매개 곡면, $c : J \to \mathbb{R}^2$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이며 $\gamma = \mathbf{x} \circ c$이다. 매개 곡면 위의 곡선의 (2)의 (iii)에 의해 $\gamma$는 $2$번 연속미분가능한 정칙 곡선이다.

1. (판정) $c$가 $\mathbf{x}$의 측지선인 것은 정확히 다음 둘이 모두 성립할 때이다.
   - (i) 속력 $\lVert \gamma' \rVert : J \to \mathbb{R}$가 상수함수이다.
   - (ii) 모든 $t \in J$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이다.

   이때 모든 $t \in J$에서
   $$
   \begin{aligned}
   \gamma''(t) &= \lVert \gamma'(t) \rVert^2\,\kappa_{\mathrm{n}}^{\mathbf{x}}[c](t) \\
   &\qquad \cdot \nu_{\mathbf{x}}(c(t))
   \end{aligned}
   $$
   이다.
2. (속력이 일정하게 다시 매기기) $K$가 구간이고 $h : K \to J$가 $2$번 연속미분가능한 가역 다시 매기기이며, 곡선 $\mathbf{x} \circ (c \circ h)$의 속력이 상수함수라 하자. 그러면 $c \circ h$가 $\mathbf{x}$의 측지선인 것은 정확히 모든 $t \in J$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$일 때이다.
3. (호의 길이로 다시 매기기) $t_0 \in J$이고, $L = s_{\gamma, t_0}(J)$, $h = s_{\gamma, t_0}^{-1} : L \to J$라 하자. 그러면 $L$은 구간이고, $h$는 방향을 지키는 $2$번 연속미분가능한 가역 다시 매기기이며, $\mathbf{x} \circ (c \circ h)$는 $\gamma$를 $t_0$에서 호의 길이로 다시 매긴 곡선이어서 속력이 늘 $1$이다. 다음 셋은 서로 같다.
   - (가) 모든 $t \in J$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이다.
   - (나) $c \circ h$가 $\mathbf{x}$의 측지선이다.
   - (다) 어떤 구간 $K$와 $2$번 연속미분가능한 가역 다시 매기기 $g : K \to J$가 있어 $c \circ g$가 $\mathbf{x}$의 측지선이다.
4. (측지선을 다시 매기기) $c$가 $\mathbf{x}$의 측지선이고, $K$가 구간이며 $h : K \to J$가 $2$번 연속미분가능한 가역 다시 매기기라 하자. 그러면 $c \circ h$가 $\mathbf{x}$의 측지선인 것은 정확히 도함수 $h'$이 상수함수일 때이고, 이것은 정확히 $0$이 아닌 실수 $m$과 실수 $b$가 있어 모든 $s \in K$에서 $h(s) = ms + b$일 때이다.
:::

:::english
Let $\mathbf{x} : U \to \mathbb{R}^3$ be a $C^2$ regular parametrized surface, $c : J \to U$ a $C^2$ regular curve and $\gamma = \mathbf{x} \circ c$.
1. $c$ is a geodesic of $\mathbf{x}$ if and only if $\lVert \gamma' \rVert$ is constant and $\kappa_{\mathrm{g}}^{\mathbf{x}}[c] = 0$ everywhere; then $\gamma'' = \lVert \gamma' \rVert^2 \kappa_{\mathrm{n}}^{\mathbf{x}}[c]\,(\nu_{\mathbf{x}} \circ c)$.
2. If $h : K \to J$ is a $C^2$ invertible reparametrization such that $\mathbf{x} \circ c \circ h$ has constant speed, then $c \circ h$ is a geodesic if and only if $\kappa_{\mathrm{g}}^{\mathbf{x}}[c] = 0$ everywhere.
3. In particular, $\kappa_{\mathrm{g}}^{\mathbf{x}}[c] = 0$ everywhere if and only if the arc length reparametrization of $c$ is a geodesic, if and only if some $C^2$ invertible reparametrization of $c$ is a geodesic.
4. If $c$ is a geodesic, a reparametrization $c \circ h$ is a geodesic if and only if $h$ is affine, $h(s) = ms + b$ with $m \ne 0$.
:::

## 직관

[[normal-and-geodesic-curvature|법곡률과 측지 곡률]]은 곡면 위의 곡선의 가속도를 셋으로 나눴습니다. 진행 방향 성분은 속력이 바뀌는 정도, 접평면 안에서 진행 방향에 수직인 성분은 측지 곡률, 바늘 쪽 성분은 법곡률입니다. 측지선은 가속도가 접평면에 수직인 곡선이므로, 앞의 두 성분이 모두 $0$인 곡선, 곧 속력이 일정하고 측지 곡률이 $0$인 곡선입니다((1)).

두 조건은 성격이 다릅니다. 측지 곡률은 다시 매겨도 부호만 바뀌므로 "$0$이다"는 곡선의 모양에 관한 조건입니다. 속력이 일정하다는 것은 달리는 빠르기에 관한 조건이고, 다시 매기면 깨질 수도 있고 새로 생길 수도 있습니다. 그래서 측지 곡률이 $0$인 곡선은 빠르기만 고치면 측지선이 되고, 그 고치는 방법의 하나가 호의 길이로 다시 매기기입니다((3)). 거꾸로 측지선을 다시 매겨 다시 측지선이 되게 하려면 빠르기가 계속 일정해야 하므로 시각을 일차식으로 바꾸는 수밖에 없습니다((4)).

곡면 위의 곡선이 측지선을 다시 매긴 것인지만 물을 때는 (3)의 (가), 곧 측지 곡률이 $0$인지만 보면 됩니다. 좌표 곡선처럼 속력이 일정하지 않은 곡선에 대해서도 그렇게 판정할 수 있습니다.

## 증명

:::idea
(1)은 법곡률과 측지 곡률의 (1)의 (ii)에 측지선의 속력이 일정하다는 것을 더한 것이다. (2)는 다시 매긴 곡선에 (1)을 쓰고, 측지 곡률이 다시 매기기에서 부호만 바뀐다는 것을 쓴다. (3)과 (4)는 (2)를 속력이 일정한 두 가지 다시 매기기에 쓴다.
:::

:::proof
$\gamma$가 $2$번 연속미분가능한 정칙 곡선이므로 [[regular-curve|정칙 곡선]]의 (2)의 (i)에 의해 속력 $\lVert \gamma' \rVert$는 $1$번 연속미분가능하고, 그 도함수 $\lVert \gamma' \rVert'$이 있다.

**(1)** $c$가 측지선이라 하자. [[geodesics-have-constant-speed|측지선의 속력은 일정하다]]의 (1)에 의해 (i)이 성립한다. 그러면 [[derivative|미분계수와 도함수]]의 (1)에 의해 모든 $t$에서 $\lVert \gamma' \rVert'(t) = 0$이다. 측지선의 정의에 의해 $\gamma''(t)$는 $T_{c(t)}\mathbf{x}$의 모든 원소와 수직이므로, [[normal-and-geodesic-curvature|법곡률과 측지 곡률]]의 (1)의 (ii)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이다. 곧 (ii)가 성립한다.

거꾸로 (i)과 (ii)가 성립하면, 미분계수와 도함수의 (1)에 의해 모든 $t$에서 $\lVert \gamma' \rVert'(t) = 0$이고 (ii)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이므로, 법곡률과 측지 곡률의 (1)의 (ii)에 의해 $\gamma''(t)$는 $T_{c(t)}\mathbf{x}$의 모든 원소와 수직이다. 따라서 $c$는 측지선이다.

이때 법곡률과 측지 곡률의 (1)의 (i)에 $\lVert \gamma' \rVert'(t) = 0$과 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$을 넣으면 마지막 식이다.

**(2)** 법곡률과 측지 곡률의 (6)에 의해 $c \circ h$는 값이 모두 $U$에 있는 $2$번 연속미분가능한 정칙 곡선이므로, (1)을 $c \circ h$에 쓸 수 있다. 가정에 의해 $\mathbf{x} \circ (c \circ h)$의 속력은 상수함수이므로, (1)에 의해 $c \circ h$가 측지선인 것은 정확히 모든 $s \in K$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c \circ h](s) = 0$일 때이다. 법곡률과 측지 곡률의 (6)에 의해 $\varepsilon \in \{1, -1\}$이 있어 모든 $s \in K$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c \circ h](s) = \varepsilon\,\kappa_{\mathrm{g}}^{\mathbf{x}}[c](h(s))$이다. $h : K \to J$는 전단사이므로 $J$의 모든 원소는 어떤 $s \in K$의 $h(s)$이다. 따라서 모든 $s \in K$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c \circ h](s) = 0$인 것은 정확히 모든 $t \in J$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$일 때이다.

**(3)** [[arc-length-parametrization-of-regular-curve|호의 길이로 다시 매기기]]의 (1)의 (ii)와 (2)의 (i)을 $k = 2$로 쓰면 $L$은 구간이고 $h$는 방향을 지키는 $2$번 연속미분가능한 가역 다시 매기기이며, 같은 항목의 (2)의 (ii)에 의해 $\gamma \circ h$는 단위 속력 곡선이다. $\mathbf{x} \circ (c \circ h) = \gamma \circ h$이므로 그 속력은 늘 $1$이다.

(가)와 (나)가 같은 것은 (2)를 이 $h$와 $K = L$에 쓴 것이다. (나)이면 $K = L$, $g = h$로 두어 (다)이다. (다)이면 측지선의 속력은 일정하다의 (1)에 의해 $\mathbf{x} \circ (c \circ g)$의 속력은 상수함수이므로, (2)를 이 $g$에 쓰면 (가)이다.

**(4)** $c$가 측지선이므로 (1)에 의해 $\lVert \gamma' \rVert$는 어떤 실수 $v$인 상수함수이고, $\gamma$가 정칙이므로 $v > 0$이며, 모든 $t$에서 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이다. 따라서 (2)에 의해, 곡선 $\mathbf{x} \circ (c \circ h) = \gamma \circ h$의 속력이 상수함수이면 $c \circ h$는 측지선이다. 거꾸로 $c \circ h$가 측지선이면 측지선의 속력은 일정하다의 (1)에 의해 그 속력은 상수함수이다. 곧 $c \circ h$가 측지선인 것은 정확히 $\gamma \circ h$의 속력이 상수함수일 때이다.

[[regular-reparametrization|정칙 곡선의 다시 매기기]]의 (2)의 (i)에 의해 $\gamma \circ h$의 $s$에서의 속력은 $|h'(s)|\,\lVert \gamma'(h(s)) \rVert = |h'(s)|\,v$이다. $v > 0$이므로 이것이 상수함수인 것은 정확히 $|h'|$이 상수함수일 때이다. 다시 매기기의 (1)에 의해 $h$는 순증가이거나 순감소이다. 순증가이면 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)에 의해 모든 $s$에서 $0 \le h'(s)$이고, 가역 다시 매기기의 정의에 의해 $h'(s) \ne 0$이므로 $0 < h'(s)$이며 $|h'| = h'$이다. 순감소이면 같은 논법으로 $h'(s) < 0$이고 $|h'| = -h'$이다. 어느 쪽이든 $|h'|$이 상수함수인 것은 정확히 $h'$이 상수함수일 때이다.

$h'$이 값이 $m$인 상수함수이면 $m = h'(s) \ne 0$이고, $h$와 $s$에서의 값이 $ms$인 함수는 미분계수와 도함수의 (1)에 의해 도함수가 같으므로, 도함수와 증가·감소의 (2)에 의해 실수 $b$가 있어 모든 $s \in K$에서 $h(s) = ms + b$이다. 거꾸로 $h(s) = ms + b$이면 미분계수와 도함수의 (1)에 의해 $h'$은 값이 $m$인 상수함수이다.
:::

## 예시와 반례

:::example[원기둥의 가로 원]
$r > 0$이고 $\mathbf{x}$가 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 원기둥 $\mathbf{x}(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$이라 하자. 실수 $b$를 고정하고 $c(t) = (b, t)$로 정한 $c : \mathbb{R} \to \mathbb{R}^2$는 $2$번 연속미분가능한 정칙 곡선이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]로 미분하면
$$
\begin{aligned}
\gamma(t) &= (r\cos t,\ r\sin t,\ b), \\
\gamma'(t) &= r(-\sin t,\ \cos t,\ 0), \\
\gamma''(t) &= -r(\cos t,\ \sin t,\ 0)
\end{aligned}
$$
이다. 속력은 [[cosine-and-sine|코사인과 사인]]의 $\cos^2 t + \sin^2 t = 1$에 의해 늘 $r$이다. 단위 법벡터의 (5)의 (v)에 의해 $\nu_{\mathbf{x}}(c(t)) = (-\cos t, -\sin t, 0)$이다. 세 벡터 $\nu_{\mathbf{x}}(c(t))$, $\gamma'(t)$, $\gamma''(t)$의 셋째 성분이 모두 $0$이므로 행렬 $[\nu_{\mathbf{x}}(c(t)) \;\; \gamma'(t) \;\; \gamma''(t)]$의 셋째 행이 $0$이고 그 [[determinant|행렬식]]은 $0$이다. 법곡률과 측지 곡률의 (4)에 의해 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t)\,r^3 = 0$, 곧 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이다. (1)에 의해 $c$는 측지선이고, $\gamma''(t) = r^2 \cdot (1/r) \cdot \nu_{\mathbf{x}}(c(t))$이므로 법곡률은 $1/r$이다.
:::

:::counterexample[점점 빨라지는 가로 원]
위 예시의 원기둥에서 $c(t) = (b, \exp t)$로 정한 $c : \mathbb{R} \to \mathbb{R}^2$를 보자. $\exp$는 [[exponential-function|지수함수]]이고 그 도함수는 자기 자신이다. $u = \exp t$로 쓰면 $\gamma(t) = (r\cos u,\ r\sin u,\ b)$이고, 연쇄법칙과 곱의 법칙으로
$$
\begin{aligned}
\gamma'(t) &= r\exp t \\
&\quad \cdot (-\sin u,\ \cos u,\ 0), \\
\gamma''(t) &= r\exp t \\
&\quad \cdot (-\sin u,\ \cos u,\ 0) \\
&\quad + r(\exp t)^2 \\
&\quad \cdot (-\cos u,\ -\sin u,\ 0)
\end{aligned}
$$
이다. 이번에도 세 벡터 $\nu_{\mathbf{x}}(c(t))$, $\gamma'(t)$, $\gamma''(t)$의 셋째 성분이 모두 $0$이므로 같은 이유로 $\kappa_{\mathrm{g}}^{\mathbf{x}}[c](t) = 0$이다. 그러나 속력은 $r\exp t$로 상수가 아니므로 (1)에 의해 $c$는 측지선이 아니다. 실제로 $\langle \gamma''(t), \gamma'(t) \rangle = r^2 (\exp t)^2 \ne 0$이다. 상은 위 예시의 가로 원과 같다.

(3)대로 호의 길이로 다시 매기면 측지선이 된다. $t_0 = 0$으로 두자. 호의 길이로 다시 매기기의 (1)의 (i)에 의해 $s_{\gamma, 0}$의 도함수는 속력 $r\exp t$이고 $s_{\gamma, 0}(0) = 0$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (2)에 의해 $s_{\gamma, 0}(t) = r(\exp t - 1)$이다. 따라서 $L = (-r, \infty)$이고 $h(u) = \ln(1 + u/r)$이다([[natural-logarithm|자연로그]]). $c(h(u)) = (b,\ 1 + u/r)$는 [[geodesic-on-a-parametrized-surface|측지선]]의 예시 '원기둥의 나선'에서 $a = 0$, $\omega = 1/r$, $\phi = 1$로 둔 곡선을 $L$로 제한한 것이므로, 측지선의 (2)의 (ii)에 의해 측지선이다.
:::

## 확인 질문

:::check[원기둥의 세로 직선 c(t) = (t³ + t, β) 는 측지선인가? 측지 곡률은?]
위 예시의 원기둥에서 $\gamma(t) = (r\cos\beta,\ r\sin\beta,\ t^3 + t)$이므로 $\gamma'(t) = (0, 0, 3t^2 + 1)$, $\gamma''(t) = (0, 0, 6t)$입니다. 두 벡터가 $e_3$의 실수배이므로 행렬 $[\nu \;\; \gamma' \;\; \gamma'']$의 둘째와 셋째 열이 평행하고 행렬식은 $0$, 측지 곡률은 늘 $0$입니다. 그러나 속력 $3t^2 + 1$이 상수가 아니므로 (1)에 의해 측지선이 아닙니다. (4)로 보아도, 측지선 $(s, \beta)$를 일차식이 아닌 $h(t) = t^3 + t$로 다시 매긴 것입니다.
:::

:::check[측지선 c 를 h(s) = 2s + 1 과 h(s) = s³ + s 로 다시 매기면 각각 측지선인가? (정의역이 맞는다고 하자)]
(4)에 의해 첫째는 $h' = 2$로 상수이므로 측지선이고, 둘째는 $h'(s) = 3s^2 + 1$이 상수가 아니므로 측지선이 아닙니다. 둘째도 법곡률과 측지 곡률의 (6)에 의해 측지 곡률은 여전히 $0$입니다. 첫째는 [[geodesics-have-constant-speed|측지선의 속력은 일정하다]]의 (3)에서 $\lambda = 2$, $t_0 = 1$인 경우이기도 합니다.
:::
