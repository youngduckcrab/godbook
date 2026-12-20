---
title: 클레로 관계
title_en: Clairaut's Relation
aliases: [클레로의 관계, 클레로 정리, Clairaut's relation, Clairaut relation, Clairaut's theorem for surfaces of revolution]
kind: theorem
field: differential-geometry
msc: ["53A05"]
level: undergrad
summary: "회전면 위의 측지선에서는 회전축까지의 거리의 제곱과 경도 방향 속도 성분의 곱, 곧 α₁(c₁)²c₂′ 이 일정하다. 그래서 측지선은 회전축까지의 거리가 그 상수를 속력으로 나눈 값의 절댓값보다 작은 곳에 가지 못하고, 속력이 v 인 측지선과 위선 방향의 단위벡터의 내적에 축까지의 거리를 곱한 값은 상수를 v 로 나눈 값이다. 거꾸로 속력이 일정하고 이 양이 일정하며 c₁′ 이 어느 구간에서도 늘 0 이지는 않은 곡선은 측지선이다."
requires: [real-function-space, standard-inner-product, norm-in-inner-product-space, cauchy-schwarz-inequality, interval, real-valued-function, derivative, derivative-rules, chain-rule, derivative-and-monotonicity, continuous-function, rules-for-higher-derivatives-of-real-functions, curves-and-mean-value-inequality, k-times-continuously-differentiable-curve, regular-curve, cosine-and-sine, definition-of-pi, regular-parametrized-surface, examples-of-parametrized-surfaces, first-fundamental-form, surface-of-revolution, curve-on-a-parametrized-surface, geodesic-on-a-parametrized-surface, geodesics-have-constant-speed, geodesic-equation]
proof: full
sources:
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Proposition 4.4 (Clairaut's relation)와 그 증명, Remark, p.73; 2.4 Exercises, 연습문제 6, p.75, 연습문제 18, 19, 22, p.77, 연습문제 27, p.78; Solutions to Selected Exercises, 2.4.18, p.123"
    checked: original
    note: "출처 Proposition 4.4 는 회전면 위의 측지선이 생성 곡선의 회전축까지의 거리 r 과 측지선이 위선과 이루는 각 φ 에 대해 r cos φ 가 일정하다는 관계 (◇)를 만족한다고 진술하고, 'Conversely, any (constant speed) curve satisfying (◇) that is not a parallel is a geodesic' 이라고 적는다. 증명은 E = 1, F = 0, G = f(u)² 인 매개화(생성 곡선이 호의 길이 매개화)에서 크리스토펠 기호 Γ^v_{uv} = f′/f, Γ^u_{vv} = −ff′ 를 써서 v 의 측지선 방정식을 f(u)² v′ = 상수로 적분한다. 그 적분은 ln v′ 를 거치므로 v′ ≠ 0 인 곳에서 진행되고, 역은 'provided u′(t) ≠ 0, a constant-speed curve satisfying (†₂) satisfies (†₁) as well' 이라고 보이며((†₁), (†₂)는 회전면에서 적은 측지선 방정식 (♣♣)의 두 식이다) 위선의 경우는 연습문제 6(위선 u = u₀ 이 측지선인 것은 f′(u₀) = 0 일 때)으로 넘긴다. 이 항목은 생성 곡선을 호의 길이로 매개화하지 않고 측지선 방정식의 (5)의 둘째 식이 α₁(c₁)²c₂′ 의 도함수라는 것으로 (2)를 얻으며, 역 (3)의 가정을 c₁′ 이 늘 0 인 구간 J₁ ⊆ J 가 없다는 것으로 둔다. 출처 Remark 는 이 관계가 각운동량 보존이라고 적는다. 반례 '클레로 관계를 만족하지만 측지선이 아닌 위선'은 출처 연습문제 6 과 같은 대상을 다룬다. 연습문제 18 은 클레로 관계로 그림의 회전면들의 측지선을 분석하라고 하고, 그 풀이(p.123)는 r cos φ = c 인 측지선이 가운데 원을 지나 위선 r = c 에 다가가거나 두 위선 r = c 사이를 오간다고 적는다. (2)의 (ii)의 마지막 부등식(축까지의 거리가 늘 |K|/v 이상)이, 풀이에서 측지선이 위선 r = c 에 닿아 되돌아가거나 그 위선에 다가가기만 한다는 것의 바탕이 되는 사실이다. 연습문제 19 는 클레로 관계로 구면의 대원이 측지선임을 확인하라고 한다. 확인 질문 '구면의 적도에서 c′(0) = (1, 1) 로 출발한 측지선에서 cos c₁(t) 는 얼마 이상인가?'는 연습문제 22(원환면에서 바깥 위선과 각 φ₀ 를 이루며 출발한 측지선을 클레로 관계로 기술하라)와 같은 발상을 구면에 쓴 것이다. 연습문제 27(a)는 측지선이 위선에 다가가면 r > r₀ 쪽에서 다가가야 함을 클레로 관계로 보이라고 한다."
  - ref: petrunin-curves-and-surfaces
    loc: "15 Geodesics, A Definition, 15.1 Exercise, p.123, geodesics-new.tex:9–11; 15.3 Exercise와 그 앞 문장, p.123–124, geodesics-new.tex:43–52; E Shortest paths are geodesics, 15.13 Exercise, p.129, geodesics-new.tex:336–340"
    checked: original
    note: "출처 15.3 Exercise 는 회전면 위의 측지선 γ 에 대해 r(t)·cos θ(t) 가 일정하다는 것을 연습문제로 보이라고 하며, r(t) 는 γ(t) 에서 회전축까지의 거리, θ(t) 는 γ 와 γ(t) 를 지나는 위선 사이의 각이다. 출처는 이것이 각운동량 보존에서 얻어진다고 적는다. 이 항목의 (2)의 (ii)가 각 대신 단위벡터의 내적으로 적은 같은 관계이다. 15.1 Exercise 는 반지름 1 인 원기둥 위의 나선 (cos t, sin t, t) 가 측지선임을 보이라고 하며, 예시 '원기둥의 나선'의 곡선에서 r = a = b = 1 로 둔 것이다. 연습문제 15.13(p.129, geodesics-new.tex:336–340)도 같은 나선이 측지선이지만 최단 경로는 아님을 보이라고 한다."
status: reviewed
added: 2026-12-20
review_note: "2026-12-20 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-20
---

:::statement
$\mathbb{R}^3$, 표준내적 $\langle \cdot, \cdot \rangle$과 노름 $\lVert \cdot \rVert$, 편도함수 $\partial_j \mathbf{x}(p)$는 [[regular-parametrized-surface|정칙 매개 곡면]]의 것이고, 회전면 $\mathbf{x}_\alpha : U_I \to \mathbb{R}^3$과 생성 곡선은 [[surface-of-revolution|회전면]], 측지선은 [[geodesic-on-a-parametrized-surface|측지선]]의 것이다. 구간은 [[interval]], 곡선과 그 미분계수는 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]], $k$번 연속미분가능한 곡선과 $\gamma''$은 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]], 정칙 곡선과 속력은 [[regular-curve|정칙 곡선]]의 것이다.

아래에서 $I$는 구간이면서 $\mathbb{R}$의 열린집합이고, $\alpha : I \to \mathbb{R}^2$는 $2$번 연속미분가능한 정칙 곡선이며 모든 $s \in I$에서 $\alpha_1(s) > 0$이다. $\mathbf{x} = \mathbf{x}_\alpha$로 쓰고, $J$는 구간, $c : J \to \mathbb{R}^2$는 값이 모두 $U_I$에 있는 $2$번 연속미분가능한 곡선, $\gamma = \mathbf{x} \circ c$이다. $t \in J$에 대한 식에서 $\alpha_1$, $\alpha_1'$, $\alpha'$은 $c_1(t)$에서의 값, $c_k'$, $c_k''$은 $t$에서의 값, $\partial_j \mathbf{x}$는 $c(t)$에서의 값을 줄여 쓴 것이다.

1. (축까지의 거리와 경도 방향 성분) $t \in J$이면
   $$
   \begin{aligned}
   \gamma_1(t)^2 + \gamma_2(t)^2 &= \alpha_1^2, \\
   \langle \gamma'(t), \partial_2 \mathbf{x} \rangle &= \alpha_1^2\,c_2', \\
   \lVert \gamma'(t) \rVert^2 &= \lVert \alpha' \rVert^2 (c_1')^2 \\
   &\quad + \alpha_1^2\,(c_2')^2
   \end{aligned}
   $$
   이다. 또 $t$에서의 값이 $\alpha_1(c_1(t))^2\,c_2'(t)$인 실함수 $J \to \mathbb{R}$는 미분가능하고, $t$에서의 미분계수는 $\langle \gamma''(t), \partial_2 \mathbf{x}(c(t)) \rangle$이다.
2. (클레로 관계) $c$가 $\mathbf{x}$의 측지선이면 실수 $K$가 있어 모든 $t \in J$에서
   $$
   \alpha_1(c_1(t))^2\,c_2'(t) = K
   $$
   이다. 이 $K$에 대하여 다음이 성립한다.
   - (i) 모든 $t \in J$에서 $\alpha_1(c_1(t))\,\lVert \gamma'(t) \rVert \ge |K|$이다.
   - (ii) $c$의 값이 하나가 아니면, 양수 $v$가 있어 $\gamma$는 속력이 늘 $v$인 정칙 곡선이다. 이때 $t \in J$마다 $u(t) = \alpha_1(c_1(t))^{-1}\,\partial_2 \mathbf{x}(c(t))$로 두면 $\lVert u(t) \rVert = 1$이고
     $$
     \begin{aligned}
     &\alpha_1(c_1(t))\,\bigl\langle v^{-1}\gamma'(t),\ u(t) \bigr\rangle \\
     &\quad = K/v
     \end{aligned}
     $$
     이며, 모든 $t \in J$에서 $\alpha_1(c_1(t)) \ge |K|/v$이다.
3. (역) $0$ 이상인 실수 $v$와 실수 $K$가 있어 모든 $t \in J$에서 $\lVert \gamma'(t) \rVert = v$이고 $\alpha_1(c_1(t))^2\,c_2'(t) = K$라 하자. 또 $J_1 \subseteq J$인 구간 $J_1$로서 모든 $t \in J_1$에서 $c_1'(t) = 0$인 것은 없다고 하자. 그러면 $c$는 $\mathbf{x}$의 측지선이다.
:::

:::english
Let $\alpha : I \to \mathbb{R}^2$ be a $C^2$ regular curve with $\alpha_1 > 0$ on an open interval $I$, $\mathbf{x} = \mathbf{x}_\alpha$, $c : J \to U_I$ a $C^2$ curve and $\gamma = \mathbf{x} \circ c$.
1. $\gamma_1^2 + \gamma_2^2 = \alpha_1(c_1)^2$, $\langle \gamma', \partial_2\mathbf{x}(c) \rangle = \alpha_1(c_1)^2 c_2'$, $\lVert \gamma' \rVert^2 = \lVert \alpha'(c_1) \rVert^2 (c_1')^2 + \alpha_1(c_1)^2 (c_2')^2$, and the derivative of $\alpha_1(c_1)^2 c_2'$ is $\langle \gamma'', \partial_2\mathbf{x}(c) \rangle$.
2. (Clairaut's relation) If $c$ is a geodesic, then $\alpha_1(c_1)^2 c_2' = K$ is constant. Hence $\alpha_1(c_1)\lVert \gamma' \rVert \ge |K|$, and if $c$ is not constant, with speed $v > 0$ and the unit vector $u = \alpha_1(c_1)^{-1}\partial_2\mathbf{x}(c)$ along the parallel, $\alpha_1(c_1)\langle v^{-1}\gamma', u \rangle = K/v$ and $\alpha_1(c_1) \ge |K|/v$.
3. (Converse) If $\gamma$ has constant speed, $\alpha_1(c_1)^2 c_2'$ is constant, and $c_1'$ does not vanish identically on any subinterval of $J$, then $c$ is a geodesic.
:::

## 직관

회전면은 회전축 둘레로 돌려도 그대로입니다. 그래서 측지선을 따라 달리는 점의 "회전축에 대한 각운동량"이 보존됩니다. 회전축까지의 거리가 $\alpha_1(c_1)$이고, 점이 축 둘레를 도는 각속도가 $c_2'$이므로, 각운동량에 해당하는 양은 거리의 제곱과 각속도의 곱 $\alpha_1(c_1)^2 c_2'$입니다. 증명에서는 이 양의 도함수가 정확히 가속도의 위선 방향 성분 $\langle \gamma'', \partial_2 \mathbf{x} \rangle$이라는 것을 쓰고, 측지선은 이 성분이 $0$입니다.

$\langle v^{-1}\gamma', u \rangle$은 두 단위벡터의 내적이므로, 측지선이 위선과 이루는 각의 코사인으로 읽을 수 있습니다. (2)의 (ii)는 "축까지의 거리 × 위선과 이루는 각의 코사인 = 일정"이라는 고전적인 꼴입니다. $K \ne 0$이면 축에 가까워질수록 거리가 작아지므로 코사인의 절댓값이 커져야 하고, 코사인의 절댓값은 $1$을 넘을 수 없으므로 측지선은 거리가 $|K|/v$보다 작은 곳으로 가지 못합니다. $K = 0$이면 코사인이 늘 $0$이고, 측지선은 위선과 늘 수직으로, 곧 한 경선을 따라 달립니다(둘째 확인 질문).

역에서 가정이 셋인 까닭은, 속력이 일정하다는 것이 가속도의 접선 성분 가운데 속도 방향의 것만 없애 주기 때문입니다. 경도 방향의 성분은 클레로의 양이 일정하다는 것으로 없어지지만, 경선 방향의 성분은 $c_1' \ne 0$인 곳에서만 속력의 식으로부터 없어집니다. 위선처럼 $c_1'$이 늘 $0$인 곡선에서는 두 가정이 경선 방향의 성분에 대해 아무것도 말해 주지 않습니다(반례).

## 증명

:::idea
측지선 방정식의 회전면 꼴에서 둘째 식이 $\alpha_1(c_1)^2 c_2'$의 도함수라는 것을 확인한다. 측지선이면 이 도함수가 $0$이므로 그 양이 일정하고, 코시–슈바르츠 부등식이 나머지를 준다. 역은 속력이 일정하다는 것에서 $c_1'$과 경선 방향 성분의 곱이 $0$임을 얻고, 그 성분의 연속성으로 $c_1' = 0$인 점에서도 $0$임을 보인다.
:::

:::proof
**(1)** [[surface-of-revolution|회전면]]의 정의에서 $\gamma(t) = (\alpha_1\cos c_2,\ \alpha_1\sin c_2,\ \alpha_2)$이고(여기서 $\alpha_k$는 $c_1(t)$에서, $c_2$는 $t$에서의 값), [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\gamma_1(t)^2 + \gamma_2(t)^2 = \alpha_1^2$이다. 회전면의 (1)을 $k = 2$에 쓰면 $\mathbf{x}$는 $2$번 연속미분가능한 정칙 매개 곡면이고, $\langle \partial_1 \mathbf{x}, \partial_2 \mathbf{x} \rangle = 0$, $\lVert \partial_1 \mathbf{x} \rVert = \lVert \alpha' \rVert$, $\lVert \partial_2 \mathbf{x} \rVert = \alpha_1$이다. [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (1)에 의해 $\gamma'(t) = c_1'\,\partial_1 \mathbf{x} + c_2'\,\partial_2 \mathbf{x}$이므로 내적의 선형성으로
$$
\begin{aligned}
\langle \gamma'(t), \partial_2 \mathbf{x} \rangle &= c_1' \cdot 0 + c_2'\,\alpha_1^2, \\
\lVert \gamma'(t) \rVert^2 &= (c_1')^2\lVert \alpha' \rVert^2 + 0 \\
&\quad + (c_2')^2\alpha_1^2
\end{aligned}
$$
이다.

$\alpha_1$은 $2$번 연속미분가능하므로 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (1)의 (ii)에 의해 미분가능하고, $c_1$은 값이 모두 $I$에 있는 미분가능한 함수이다. [[chain-rule|연쇄법칙]]의 (2), (3)에 의해 $\alpha_1 \circ c_1$은 미분가능하고 그 도함수는 $t$에서 $\alpha_1'(c_1(t))\,c_1'(t)$이다. $c_2'$은 미분가능하고 도함수는 $c_2''$이다(같은 규칙의 (1)의 (ii)). [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (4), (6)의 곱의 법칙을 두 번 쓰면, $t$에서의 값이 $\alpha_1(c_1(t))^2 c_2'(t)$인 함수는 미분가능하고 $t$에서의 미분계수는
$$
\begin{aligned}
&2\alpha_1\,\alpha_1'\,c_1'\,c_2' + \alpha_1^2\,c_2''
\end{aligned}
$$
이다. [[geodesic-equation|측지선 방정식]]의 (5)에 의해 이것은 $\langle \gamma''(t), \partial_2 \mathbf{x} \rangle$이다.

**(2)** $c$가 측지선이면 [[geodesic-on-a-parametrized-surface|측지선]]의 (1)의 (나)에 의해 모든 $t$에서 $\langle \gamma''(t), \partial_2 \mathbf{x}(c(t)) \rangle = 0$이다. (1)에 의해 $\alpha_1(c_1)^2 c_2'$의 도함수가 늘 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 이 함수는 상수함수이고, 그 값을 $K$라 하면 된다.

(i): (1)과 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
|K| &= |\langle \gamma'(t), \partial_2 \mathbf{x} \rangle| \\
&\le \lVert \gamma'(t) \rVert\,\lVert \partial_2 \mathbf{x} \rVert \\
&= \lVert \gamma'(t) \rVert\,\alpha_1
\end{aligned}
$$
이다.

(ii): $c$의 값이 하나가 아니므로 [[geodesics-have-constant-speed|측지선의 속력은 일정하다]]의 (2)에서 (i)이 아니고 (ii)가 성립한다. 곧 그 항목의 (1)의 $v$는 양수이고 $\gamma$는 속력이 늘 $v$인 정칙 곡선이다. $\lVert \partial_2 \mathbf{x} \rVert = \alpha_1 > 0$이므로 $\lVert u(t) \rVert = \alpha_1^{-1}\alpha_1 = 1$이고, (1)에서
$$
\begin{aligned}
&\alpha_1\,\langle v^{-1}\gamma'(t),\ u(t) \rangle \\
&\quad = v^{-1}\langle \gamma'(t), \partial_2 \mathbf{x} \rangle = K/v
\end{aligned}
$$
이다. 마지막 부등식은 (i)에 $\lVert \gamma'(t) \rVert = v$를 넣고 양수 $v$로 나눈 것이다.

**(3)** $t \in J$에서 $P(t) = \langle \gamma''(t), \partial_1 \mathbf{x}(c(t)) \rangle$, $R(t) = \langle \gamma''(t), \partial_2 \mathbf{x}(c(t)) \rangle$로 두자. 가정에서 $\alpha_1(c_1)^2 c_2'$은 상수함수이므로 [[derivative|미분계수와 도함수]]의 (1)에 의해 도함수가 늘 $0$이고, (1)에 의해 모든 $t$에서 $R(t) = 0$이다.

[[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (ii)에 의해 $\gamma'$은 연속미분가능하고 $(\gamma')' = \gamma''$이다. [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)의 내적 규칙에 의해 $t$에서의 값이 $\langle \gamma'(t), \gamma'(t) \rangle$인 함수는 미분가능하고 미분계수는 $2\langle \gamma''(t), \gamma'(t) \rangle$이다. 가정에서 이 함수는 값이 늘 $v^2$인 상수함수이므로 미분의 (1)에 의해 $\langle \gamma''(t), \gamma'(t) \rangle = 0$이다. $\gamma'(t) = c_1'\,\partial_1 \mathbf{x} + c_2'\,\partial_2 \mathbf{x}$이므로
$$
\begin{aligned}
0 &= \langle \gamma''(t), \gamma'(t) \rangle \\
&= c_1'(t)\,P(t) + c_2'(t)\,R(t) \\
&= c_1'(t)\,P(t)
\end{aligned}
$$
이다. 따라서 $c_1'(t) \ne 0$인 $t$에서 $P(t) = 0$이다.

$P$가 [[continuous-function|연속함수]]임을 보이자. 측지선 방정식의 (5)에 의해
$$
\begin{aligned}
P(t) &= \lVert \alpha'(c_1(t)) \rVert^2 c_1''(t) \\
&\quad + \langle \alpha'(c_1(t)), \alpha''(c_1(t)) \rangle \\
&\qquad \cdot c_1'(t)^2 \\
&\quad - \alpha_1(c_1(t))\,\alpha_1'(c_1(t))\,c_2'(t)^2
\end{aligned}
$$
이다. 실함수의 고계 도함수의 규칙의 (1)의 (iii)에 의해 $\alpha_k$, $\alpha_k'$, $\alpha_k''$과 $c_k$, $c_k'$, $c_k''$은 모두 연속함수이고, 같은 (1)의 (i)에 의해 $0$번 연속미분가능하다. 같은 규칙의 (5)를 $k = 0$에 쓰면 $\alpha_k \circ c_1$, $\alpha_k' \circ c_1$, $\alpha_k'' \circ c_1$은 $0$번 연속미분가능하고, (2), (3)의 합·상수배·곱으로 $P$는 $0$번 연속미분가능, 곧 (1)의 (i)에 의해 연속함수이다.

이제 어떤 $t_* \in J$에서 $P(t_*) \ne 0$이라 하자. 연속함수의 (7)에 의해 양수 $\delta$가 있어 $t \in J$, $|t - t_*| < \delta$인 모든 $t$에서 $P(t) \ne 0$이다. $J_1 = \{t \in J : |t - t_*| < \delta\}$로 두자. [[interval]]의 (i)에 의해 $J$에는 $t_*$와 다른 원소 $z$가 있다. $\varepsilon = \min\{\delta, |z - t_*|\}/2$로 두고, $z > t_*$이면 $t_* + \varepsilon$을, $z < t_*$이면 $t_* - \varepsilon$을 생각하면 이 수는 $t_*$와 $z$ 사이에 있으므로 구간의 (ii)에 의해 $J$에 들고, $t_*$와의 거리가 $\varepsilon < \delta$이므로 $J_1$에 든다. 또 $J_1$의 두 원소 사이의 실수는 $J$에 들고 $t_*$와의 거리가 $\delta$보다 작다. 따라서 $J_1$은 $J$에 포함된 구간이고, $J_1$의 모든 점에서 $P \ne 0$이므로 앞 문단에 의해 $c_1' = 0$이다. 이것은 가정에 어긋난다. 따라서 모든 $t$에서 $P(t) = 0$이고 $R(t) = 0$이므로, 측지선의 (1)의 (나)에 의해 $c$는 측지선이다.
:::

## 예시와 반례

:::example[원기둥의 나선]
$r > 0$이고 $\alpha(s) = (r, s)$, $I = \mathbb{R}$이라 하자. 회전면의 (5)의 (ii)에 의해 $\mathbf{x}_\alpha(p) = (r\cos p_2,\ r\sin p_2,\ p_1)$은 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (5)의 원기둥이다. $a$, $b$가 실수이고 $a \ne 0$이며 $c(t) = (at, bt)$, $J = \mathbb{R}$이라 하자. 그러면 $\alpha_1 = r$, $\lVert \alpha' \rVert = 1$이므로 (1)에서
$$
\begin{aligned}
\alpha_1(c_1(t))^2\,c_2'(t) &= r^2 b, \\
\lVert \gamma'(t) \rVert^2 &= a^2 + r^2 b^2
\end{aligned}
$$
이고 둘 다 상수이다. $c_1' = a \ne 0$이므로 $c_1'$이 늘 $0$인 구간은 없고, (3)에 의해 $c$는 측지선이다. $\gamma(t) = (r\cos bt,\ r\sin bt,\ at)$는 $b \ne 0$이면 나선이고 $b = 0$이면 회전축과 평행한 직선이다. (2)의 (ii)의 상수는 $K/v = r^2 b/\sqrt{a^2 + r^2 b^2}$이고, 축까지의 거리가 늘 $r$이므로 $\langle v^{-1}\gamma', u \rangle = rb/\sqrt{a^2 + r^2 b^2}$이 일정하다. 단위 접벡터와 위선 방향 단위벡터의 내적이 일정하다는 말이다.
:::

:::counterexample[클레로 관계를 만족하지만 측지선이 아닌 위선]
(3)의 셋째 가정은 뺄 수 없다. $r > 0$이고 $\alpha(s) = (r\cos s,\ r\sin s)$, $I = (-\pi/2, \pi/2)$라 하자. 회전면의 (5)의 (i)에 의해 $\mathbf{x}_\alpha$는 구면 좌표를 띠 $\{p : |p_1| < \pi/2\}$로 제한한 것이다. $0 < \beta < \pi/2$인 실수 $\beta$를 고정하고 위선 $c(t) = (\beta, t)$, $J = \mathbb{R}$을 보자. $c_1' = 0$, $c_2' = 1$이므로 (1)에서
$$
\begin{aligned}
\alpha_1(c_1(t))^2\,c_2'(t) &= r^2\cos^2\beta, \\
\lVert \gamma'(t) \rVert^2 &= r^2\cos^2\beta
\end{aligned}
$$
이고 둘 다 상수이다. 그러나 측지선 방정식의 예시 '구면 좌표의 측지선 방정식'에서 보았듯이 첫째 식의 값이 $\sin\beta\cos\beta$이고, [[definition-of-pi|원주율의 정의]]의 (2)의 (iii)과 (3)의 (i)에 의해 $\cos\beta > 0$, $\sin\beta > 0$이므로 이 값은 $0$이 아니다. 따라서 $c$는 측지선이 아니다. 이 곡선에서는 $c_1'$이 $J$ 전체에서 $0$이다.
:::

## 확인 질문

:::check[구면의 적도에서 c′(0) = (1, 1) 로 출발한 측지선에서 cos c₁(t) 는 얼마 이상인가?]
반례의 구면 $\mathbf{x}_\alpha$에서, 실수 $b$에 대하여 $c(0) = (0, b)$이고 $c'(0) = (1, 1)$인 측지선 $c$를 생각합니다. $t = 0$에서 $\alpha_1(0) = r$, $\lVert \alpha' \rVert = r$이므로 (1)에서 $K = r^2 \cdot 1 = r^2$이고 $\lVert \gamma'(0) \rVert^2 = r^2 + r^2 = 2r^2$입니다. 측지선의 속력은 일정하므로 $v = \sqrt{2}\,r$이고, (2)의 (ii)에 의해 모든 $t$에서 $r\cos c_1(t) \ge r^2/(\sqrt{2}\,r)$, 곧 $\cos c_1(t) \ge 1/\sqrt{2}$입니다. 이 측지선은 위도가 이 부등식을 만족하는 띠를 벗어나지 않습니다.
:::

:::check[(2)의 (i)에서 K = 0 이면 무엇을 알 수 있는가?]
$\alpha_1 > 0$이므로 $\alpha_1(c_1)^2 c_2' = 0$에서 모든 $t$에서 $c_2'(t) = 0$이고, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $c_2$는 상수입니다. 곧 측지선이 한 경선 위에 머뭅니다. 이때 (2)의 (i)의 부등식 $\alpha_1\lVert \gamma' \rVert \ge 0$은 아무것도 막지 않습니다.
:::
