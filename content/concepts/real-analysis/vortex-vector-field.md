---
title: 회오리 벡터장
title_en: The Vortex Vector Field
aliases: [회오리 벡터장, vortex vector field, "(−y, x)/(x² + y²)"]
kind: proposition
field: real-analysis
msc: ["26B20"]
level: undergrad
summary: "원점을 뺀 평면 U₀ 위의 벡터장 F(x, y) = (−y/(x² + y²), x/(x² + y²)) 는 연속미분가능하고 모든 점에서 ∂₁F₂ = ∂₂F₁ 이다. 그러나 원점을 가운데 둔 정사각형의 둘레를 시계 반대 방향으로 도는 꺾은선을 따른 선적분은 한 변이 a 이든 같은 값 4∫_{−1}^{1} (1 + t²)⁻¹ dt 이고, 이 값은 4 이상 8 이하라서 0 이 아니다. 따라서 F 에는 U₀ 에서 퍼텐셜이 없고, 그런 정사각형을 품는 U₀ 의 열린 부분집합에서도 없다."
requires: [real-number-arithmetic, order-properties-of-reals, real-function-space, standard-basis, standard-inner-product, norm-in-inner-product-space, euclidean-metric-on-rn, open-ball, open-set-in-metric-space, continuity-of-sum-and-product, riemann-integral, monotonicity-of-the-integral, change-of-variables, partial-derivative, continuously-differentiable-map, k-times-continuously-differentiable, rules-for-k-times-continuously-differentiable-maps, symmetry-of-mixed-partial-derivatives, second-partial-derivatives, continuity-of-maps-into-rn, properties-of-line-integrals, length-of-a-curve, curve-on-a-closed-interval, chain-of-curves, vector-field-and-line-integral, potential-of-a-vector-field, fundamental-theorem-for-line-integrals]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "9.2.2소절 Path integral of a one-form, Example 9.2.8 (p.74), Example 9.2.11 (p.75); 9.3.1소절 Path independent integrals, Example 9.3.7 (p.88); 9.3.3소절 Exercises, Exercise 9.3.10 (p.90); 10.6절 Green's theorem, Example 10.6.5 (pp.131–132)"
    checked: original
    note: "출처 Example 9.2.8 은 ω(x, y) = −y/(x² + y²) dx + x/(x² + y²) dy 를 ℝ² ∖ {(0, 0)} 위의 일차 미분형식의 예로 든다. 출처 Example 9.3.7 은 같은 ω 에 대하여 ∂/∂y(−y/(x² + y²)) = (y² − x²)/(x² + y²)² = ∂/∂x(x/(x² + y²)) 를 계산하고, Example 9.2.11 에서 단위원 (cos t, sin t) 를 따라 적분한 값 2π 가 0 이 아니므로 df = ω 인 f 가 없다고 적는다. 출처 Example 9.2.11 은 이 ω 를 (cos t, sin t) (t ∈ [0, 2π]) 와 (cos 2πt, sin 2πt) (t ∈ [0, 1]) 를 따라 적분해 둘 다 2π 를 얻는다. 이 항목은 사인과 코사인을 쓰지 않으려고 원 대신 정사각형 둘레를 따라 적분해 같은 결론을 얻는다. (1)의 네 편도함수 가운데 ∂₂P 와 ∂₁Q 는 출처의 계산과 같다. 출처 Example 10.6.5 는 (P, Q) 를 vortex vector field 라 부르고, 원점이 안에 있는 직사각형 둘레를 시계 반대 방향으로 도는 경로를 따른 적분이 2π 라는 것을 그린 정리로 작은 원 위의 적분으로 옮겨 계산한다. (3)의 정사각형 둘레의 적분값은 이것과 같은 수이지만, 이 항목은 값이 2π 라는 것은 진술하지 않고 4 이상 8 이하라는 것만 증명한다. 출처 Exercise 9.3.10 은 ℝ² ∖ {(0, 0)} 안의 닫힌 조각마다 매끄러운 경로 γ 가 R = {(x, y) : x ≤ 0, y = 0} 과 k 개의 점에서만 만날 때 ∫_γ ω = 2πℓ 이고 |ℓ| ≤ k 인 정수 ℓ 이 있음을 보이게 하고, ℓ 을 winding number 라 부른다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 정사각형 둘레의 회오리 적분(한 변이 ∫_{−1}^{1}(1+s²)⁻¹ds, 그 값이 1 과 2 사이)을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
$\mathbb{R}^2$의 원소 $(x, y)$와 함수 $P : U \to \mathbb{R}$의 값 $P(x, y)$, 벡터장, 그 성분, 선적분 $\int_\gamma F$, $\int_\Gamma F$, 표기 $\int_\gamma P\,dx + Q\,dy$는 [[vector-field-and-line-integral|벡터장의 선적분]]의 것이다. $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]] $\lVert \cdot \rVert$, [[euclidean-metric-on-rn|유클리드 거리]]를 주고, 열린집합은 [[open-set-in-metric-space]]의 것이다. 편도함수 $\partial_j P$는 [[partial-derivative|편도함수와 방향 미분계수]]의 것이고, 실숫값 함수의 연속미분가능은 [[continuously-differentiable-map|연속미분가능한 사상]]의 것이다. 선분 곡선 $\sigma_{p,q}$는 [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 것이고, 닫힌 곡선열, 꺾은선, 뒤집은 곡선열 $\Gamma^-$는 [[chain-of-curves|곡선열]]의 것이며, 퍼텐셜은 [[potential-of-a-vector-field|퍼텐셜]]의 것이다.

**회오리 벡터장.** $U_0 = \{z \in \mathbb{R}^2 : z \ne 0_{\mathbb{R}^2}\}$라 하자. 아래 (1)에 의해 $U_0$은 열린집합이고 $U_0$의 모든 점 $(x, y)$에서 $x^2 + y^2 > 0$이다. $P, Q : U_0 \to \mathbb{R}$를
$$
\begin{aligned}
P(x, y) &= -y\,(x^2 + y^2)^{-1}, \\
Q(x, y) &= x\,(x^2 + y^2)^{-1}
\end{aligned}
$$
로 정하고, $z \in U_0$에서의 값이 $P(z)e_1 + Q(z)e_2$인 사상 $F : U_0 \to \mathbb{R}^2$를 **회오리 벡터장**(vortex vector field)이라 한다. 그 성분은 $F_1 = P$, $F_2 = Q$이다.

다음이 성립한다.

1. (열린집합과 연속미분가능) $U_0$은 $\mathbb{R}^2$의 열린집합이고, $(x, y) \in U_0$이면 $x^2 + y^2 = \lVert (x, y) \rVert^2 > 0$이다. $P$와 $Q$는 $U_0$에서 연속미분가능하므로 $F$는 $U_0$ 위의 벡터장이다. $U_0$의 모든 점 $(x, y)$에서 $r = x^2 + y^2$로 두면
   $$
   \begin{aligned}
   \partial_1 P(x, y) &= 2xy\,(r^2)^{-1}, \\
   \partial_2 P(x, y) &= (y^2 - x^2)(r^2)^{-1}, \\
   \partial_1 Q(x, y) &= (y^2 - x^2)(r^2)^{-1}, \\
   \partial_2 Q(x, y) &= -2xy\,(r^2)^{-1}
   \end{aligned}
   $$
   이다.
2. (대칭 조건) $U_0$의 모든 점에서 $\partial_1 F_2 = \partial_2 F_1$, 곧 $\partial_1 Q = \partial_2 P$이다.
3. (정사각형 둘레) $a > 0$인 실수 $a$에 대하여 $(-a, -a)$, $(a, -a)$, $(a, a)$, $(-a, a)$, $(-a, -a)$를 차례로 잇는 꺾은선을 $\Sigma_a$라 하자. $\Sigma_a$는 $U_0$ 안의 닫힌 곡선열이고, 그 네 곡선 $\sigma_{(-a,-a),(a,-a)}$, $\sigma_{(a,-a),(a,a)}$, $\sigma_{(a,a),(-a,a)}$, $\sigma_{(-a,a),(-a,-a)}$를 따른 $F$의 선적분은 모두 $\int_{-1}^{1} (1 + t^2)^{-1}\,dt$와 같다. 따라서
   $$
   \int_{\Sigma_a} F = 4 \int_{-1}^{1} \frac{1}{1 + t^2}\,dt
   $$
   이고, 이 값은 $a$에 무관하며 $4 \le \int_{\Sigma_a} F \le 8$이다. 특히 $\int_{\Sigma_a} F \ne 0$이다.
4. (퍼텐셜이 없다) $F$에는 $U_0$에서 퍼텐셜이 없다. 더 나아가 $V \subseteq U_0$이 열린집합이고 어떤 $a > 0$에서 $\Sigma_a$의 상이 $V$의 부분집합이면, $V$ 위의 벡터장 $F|_V$에도 퍼텐셜이 없다.
:::

:::english
Let $U_0 = \{z \in \mathbb{R}^2 : z \ne 0\}$, $P(x, y) = -y/(x^2 + y^2)$, $Q(x, y) = x/(x^2 + y^2)$, and let the **vortex vector field** $F : U_0 \to \mathbb{R}^2$ be the map whose value at $z$ is $P(z)e_1 + Q(z)e_2$.

1. (Open set and continuous differentiability) $U_0$ is open and $x^2 + y^2 > 0$ on $U_0$. $P$ and $Q$ are continuously differentiable on $U_0$, so $F$ is a vector field, and with $r = x^2 + y^2$, $\partial_1 P = 2xy/r^2$, $\partial_2 P = (y^2 - x^2)/r^2$, $\partial_1 Q = (y^2 - x^2)/r^2$, $\partial_2 Q = -2xy/r^2$.
2. (Symmetry condition) $\partial_1 F_2 = \partial_2 F_1$ at every point of $U_0$.
3. (Perimeter of a square) For $a > 0$, let $\Sigma_a$ be the polygonal chain through $(-a, -a)$, $(a, -a)$, $(a, a)$, $(-a, a)$, $(-a, -a)$. It is a closed chain in $U_0$, the line integral of $F$ along each of its four segments equals $\int_{-1}^{1} (1 + t^2)^{-1}\,dt$, so $\int_{\Sigma_a} F = 4\int_{-1}^{1} (1 + t^2)^{-1}\,dt$, independent of $a$, and $4 \le \int_{\Sigma_a} F \le 8$. In particular it is not $0$.
4. (No potential) $F$ has no potential on $U_0$. Moreover, if $V \subseteq U_0$ is open and contains the image of some $\Sigma_a$, then $F|_V$ has no potential.
:::

## 직관

회오리 벡터장은 원점 둘레를 시계 반대 방향으로 도는 흐름입니다. $(x, y)$에서의 벡터 $(-y, x)/(x^2 + y^2)$는 $(x, y)$와 수직이고(내적이 $-xy + yx = 0$), 크기는 $1/\lVert (x, y) \rVert$이라서 원점에 가까울수록 빨리 돕니다.

(2)는 퍼텐셜이 두 번 연속미분가능한 벡터장이 늘 만족하는 조건입니다. 퍼텐셜 $g$가 두 번 연속미분가능하면 $\partial_1 F_2 = \partial_1 \partial_2 g$와 $\partial_2 F_1 = \partial_2 \partial_1 g$가 같기 때문입니다. 회오리 벡터장은 이 조건을 모든 점에서 만족하지만 퍼텐셜이 없습니다((4)). 원점을 둘러싼 정사각형 $\Sigma_a$를 시계 반대 방향으로 돌면 네 변 모두에서 흐름이 움직이는 쪽을 거들어 피적분함수가 양수이고 선적분이 양수가 되는데, 퍼텐셜이 있다면 출발점으로 돌아올 때 선적분이 $0$이어야 하기 때문입니다([[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (4)).

(3)에서 값이 $a$에 무관한 것은 $F$의 크기가 원점에서 멀어질수록 $1/\lVert z \rVert$로 줄고 정사각형의 둘레는 $a$에 비례해 늘어나서 둘이 상쇄되기 때문입니다. 출처는 원 위의 적분으로 이 값이 $2\pi$라고 계산하지만, 그 계산에는 사인과 코사인이 필요해서 이 항목은 $4$ 이상 $8$ 이하라는 것만 증명합니다.

## 증명

:::idea
(1)은 다항함수의 몫이 연속미분가능하다는 일반 규칙과 편도함수의 몫의 규칙으로 계산한다. (3)은 네 변을 따로 계산해 일차 치환으로 모두 같은 적분 $\int_{-1}^{1} (1 + t^2)^{-1}\,dt$로 옮기고, 피적분함수를 $1/2$과 $1$ 사이로 눌러 어림한다. (4)는 (3)과 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)이다.
:::

:::proof
**1의 증명.** $z \in U_0$이면 [[norm-in-inner-product-space|노름]]의 (1)에 의해 $\lVert z \rVert > 0$이다. $w \in B(z, \lVert z \rVert)$([[open-ball]])이면 $\lVert w - z \rVert < \lVert z \rVert = \lVert 0_{\mathbb{R}^2} - z \rVert$이므로 $w \ne 0_{\mathbb{R}^2}$, 곧 $w \in U_0$이다. 따라서 $B(z, \lVert z \rVert) \subseteq U_0$이고, $U_0$은 열린집합이다. $z = (x, y)$이면 [[standard-inner-product|표준내적]]의 정의와 노름의 (2)에 의해 $\lVert z \rVert^2 = \langle z, z \rangle = x^2 + y^2$이고, 이것은 양수의 제곱이므로 양수이다([[order-properties-of-reals|실수의 순서 성질]]).

$x$, $y$를 첫째와 둘째 좌표 함수를 $U_0$으로 제한한 것으로 읽자. [[rules-for-k-times-continuously-differentiable-maps|k번 연속미분가능한 사상의 규칙]]의 (1), (2)에 의해 $-y$와 $x$, 그리고 $r = x \cdot x + y \cdot y$는 $1$번 연속미분가능하고, $U_0$에서 $r$이 $0$이 아니므로 같은 항목의 (3)에 의해 몫 $P = (-y)/r$와 $Q = x/r$도 $1$번 연속미분가능하다. [[k-times-continuously-differentiable|k번 연속미분가능한 함수]]의 (1)의 (ii)에 의해 $P$와 $Q$는 연속미분가능하고, [[continuously-differentiable-map|연속미분가능한 사상]]의 (3)에 의해 연속이다. 그러면 $F$의 성분 $P$, $Q$가 연속이므로 [[vector-field-and-line-integral|벡터장의 선적분]]의 (3)에 의해 $F$는 $U_0$ 위의 벡터장이다.

편도함수는 [[partial-derivative|편도함수와 방향 미분계수]]로 계산한다. 같은 항목의 (6)의 (ii)에 의해 $\partial_1 x = 1$, $\partial_2 x = 0$, $\partial_1 y = 0$, $\partial_2 y = 1$이고, (5)의 곱과 합, 상수배에 의해 $\partial_1 r = 2x$, $\partial_2 r = 2y$, $\partial_j(-y) = -\partial_j y$이다. (5)의 몫의 규칙 $\partial_j(g/h) = (\partial_j g \cdot h - g\,\partial_j h)(h^2)^{-1}$에 넣으면
$$
\begin{aligned}
\partial_1 P &= (0 \cdot r - (-y) \cdot 2x)(r^2)^{-1} \\
&= 2xy\,(r^2)^{-1}, \\
\partial_2 P &= ((-1) r - (-y) \cdot 2y)(r^2)^{-1} \\
&= (-x^2 - y^2 + 2y^2)(r^2)^{-1} \\
&= (y^2 - x^2)(r^2)^{-1}, \\
\partial_1 Q &= (1 \cdot r - x \cdot 2x)(r^2)^{-1} \\
&= (y^2 - x^2)(r^2)^{-1}, \\
\partial_2 Q &= (0 \cdot r - x \cdot 2y)(r^2)^{-1} \\
&= -2xy\,(r^2)^{-1}
\end{aligned}
$$
이다([[real-number-arithmetic|실수의 계산 법칙]]).

**2의 증명.** (1)의 둘째 식과 셋째 식이 같다.

**3의 증명.** 네 꼭짓점을 $q_0 = (-a, -a)$, $q_1 = (a, -a)$, $q_2 = (a, a)$, $q_3 = (-a, a)$, $q_4 = q_0$이라 하자. [[chain-of-curves|곡선열]]의 (5)에 의해 $\Sigma_a$는 $q_0$에서 $q_4 = q_0$으로 가는 곡선열, 곧 닫힌 곡선열이다. [[curve-on-a-closed-interval|닫힌구간 위의 연속미분가능한 곡선]]의 정의에 의해 $t \in [0, 1]$에서
$$
\begin{aligned}
\sigma_{q_0,q_1}(t) &= (a(2t - 1), -a), \\
\sigma_{q_1,q_2}(t) &= (a, a(2t - 1)), \\
\sigma_{q_2,q_3}(t) &= (a(1 - 2t), a), \\
\sigma_{q_3,q_4}(t) &= (-a, a(1 - 2t))
\end{aligned}
$$
이다. 네 곡선의 모든 점은 한 좌표가 $a$나 $-a$이므로 $0_{\mathbb{R}^2}$이 아니고, 네 곡선은 $U_0$ 안의 곡선이다. 그래서 $\Sigma_a$는 $U_0$ 안의 곡선열이다.

$t \in [0, 1]$에서 $s = 2t - 1$로 두면 $(1 - 2t)^2 = s^2$이고, 네 곡선의 $t$에서의 점 $(x, y)$는 모두 $r = x^2 + y^2 = a^2(1 + s^2)$을 만족한다. 벡터장의 선적분 (2)에 의해 $\int_{\sigma_{p,q}} F = \int_0^1 \langle F(\sigma_{p,q}(t)), q - p \rangle\,dt$이고, $q_1 - q_0 = (2a, 0)$, $q_2 - q_1 = (0, 2a)$, $q_3 - q_2 = (-2a, 0)$, $q_4 - q_3 = (0, -2a)$이다. 피적분함수의 $t$에서의 값은 차례로
$$
\begin{aligned}
&2a\,P(a s, -a) = 2a \cdot a\,r^{-1}, \\
&2a\,Q(a, a s) = 2a \cdot a\,r^{-1}, \\
&(-2a)\,P(-a s, a) = 2a \cdot a\,r^{-1}, \\
&(-2a)\,Q(-a, -a s) = 2a \cdot a\,r^{-1}
\end{aligned}
$$
이므로($P(-as, a) = -a\,r^{-1}$, $Q(-a, -as) = -a\,r^{-1}$이고 [[standard-inner-product|표준내적]]의 정의와 $a(1 - 2t) = -as$를 쓴다) 네 경우 모두 $2a^2 r^{-1} = 2(1 + (2t - 1)^2)^{-1}$이다.

$u$에서의 값이 $(1 + u^2)^{-1}$인 함수 $f : \mathbb{R} \to \mathbb{R}$는 [[continuity-of-sum-and-product|합과 곱의 연속]]의 (3)에 의해 연속함수이다($1 + u^2 \ge 1 > 0$). [[change-of-variables|치환적분]]의 (3)을 $m = 2$, $k = -1$, $[a, b] = [0, 1]$로 쓰면
$$
\int_0^1 2 f(2t - 1)\,dt = \int_{-1}^{1} f
$$
이다. 그래서 네 곡선을 따른 선적분은 모두 $\int_{-1}^{1} (1 + t^2)^{-1}\,dt$이고, 곡선열의 선적분의 정의에 의해 $\int_{\Sigma_a} F$는 그 $4$배이다. 이 식에는 $a$가 없다.

$-1 \le u \le 1$이면 $0 \le u^2 \le 1$이므로 $1 \le 1 + u^2 \le 2$이고 $1/2 \le f(u) \le 1$이다([[order-properties-of-reals|실수의 순서 성질]]). $f$는 $[-1, 1]$에서 연속이므로 적분가능하고, [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 [[riemann-integral]]의 (5)에 의해
$$
1 = \frac{1}{2} \cdot 2 \le \int_{-1}^{1} f \le 1 \cdot 2 = 2
$$
이다. $4$를 곱하면 $4 \le \int_{\Sigma_a} F \le 8$이다.

**4의 증명.** $V \subseteq U_0$이 열린집합이고 $\Sigma_a$의 상이 $V$의 부분집합이면 $\Sigma_a$는 $V$ 안의 닫힌 곡선열이고, (3)에 의해 $\int_{\Sigma_a} F \ne 0$이다. [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)의 (ii)에 의해 $F|_V$에는 퍼텐셜이 없다. $V = U_0$으로 두면 ($\Sigma_1$의 상은 $U_0$의 부분집합이다) $F$에는 퍼텐셜이 없다. $\blacksquare$
:::

## 예시와 반례

:::example[한 점에서의 편도함수]
$(1, 0) \in U_0$에서 $r = 1$이므로 (1)에 의해 $\partial_1 P(1, 0) = 0$, $\partial_2 P(1, 0) = (0 - 1) \cdot 1 = -1$, $\partial_1 Q(1, 0) = -1$, $\partial_2 Q(1, 0) = 0$입니다. $\partial_1 Q(1, 0) = \partial_2 P(1, 0) = -1$로 (2)대로 같습니다. 직접 확인하면, $y$를 $0$에 고정하고 $x$만 움직인 $Q(x, 0) = x \cdot x^{-2} = x^{-1}$의 $x = 1$에서의 미분계수가 $-1$이고, $x$를 $1$에 고정한 $P(1, y) = -y(1 + y^2)^{-1}$의 $y = 0$에서의 미분계수도 $-1$입니다.
:::

:::example[선적분의 어림과 맞춰 보기]
$z \in U_0$이면 $\lVert F(z) \rVert^2 = (y^2 + x^2)(r^2)^{-1} = r^{-1}$이므로 $\lVert F(z) \rVert = 1/\lVert z \rVert$입니다. $\Sigma_a$의 상의 점은 한 좌표의 절댓값이 $a$이므로 [[continuity-of-maps-into-rn|ℝᵐ 값 함수의 연속]]의 (4)의 (i)에 의해 $\lVert z \rVert \ge a$이고, 그 위에서 $\lVert F(z) \rVert \le 1/a$입니다. 네 변의 길이는 모두 $2a$이므로 [[length-of-a-curve|곡선의 길이]]의 (6)의 (v)에 의해 $\ell(\Sigma_a) = 8a$이고, [[properties-of-line-integrals|선적분의 성질]]의 (7)의 (iii)에 의해 $|\int_{\Sigma_a} F| \le (1/a) \cdot 8a = 8$이고, 이것은 (3)의 위쪽 어림과 같은 수입니다. 벡터장이 원점 가까이에서 커지는 것과 둘레가 줄어드는 것이 맞물려 $a$가 지워집니다.
:::

:::counterexample[대칭 조건을 만족해도 퍼텐셜이 없는 벡터장]
퍼텐셜 $g$가 두 번 연속미분가능하면 [[symmetry-of-mixed-partial-derivatives|혼합 편도함수의 대칭]]의 (2)에 의해 두 이계 편도함수가 같아서 $\partial_1 F_2 = \partial_2 F_1$입니다. 그러나 거꾸로 "연속미분가능한 벡터장이 모든 점에서 $\partial_1 F_2 = \partial_2 F_1$을 만족하면 퍼텐셜이 있다"는 성립하지 않습니다. 회오리 벡터장은 (2)에 의해 $U_0$의 모든 점에서 이 조건을 만족하지만 (4)에 의해 $U_0$에서 퍼텐셜이 없습니다. 조건은 각 점 가까이의 모양만 보고, 퍼텐셜이 있는지는 원점이 빠진 $U_0$의 모양에도 달려 있습니다.
:::

## 확인 질문

:::check[$\Sigma_a$를 뒤집은 곡선열 $\Sigma_a^-$를 따른 $F$의 선적분은 얼마이고, 그것으로도 퍼텐셜이 없다는 것을 알 수 있는가?]
[[properties-of-line-integrals|선적분의 성질]]의 (5)에 의해 $\int_{\Sigma_a^-} F = -4\int_{-1}^{1} (1 + t^2)^{-1}\,dt$이고, 이 값은 $-8$ 이상 $-4$ 이하입니다. $\Sigma_a^-$도 $U_0$ 안의 닫힌 곡선열이고 값이 $0$이 아니므로 [[fundamental-theorem-for-line-integrals|선적분의 기본정리]]의 (6)의 (ii)로 같은 결론을 얻습니다.
:::

:::check[$F$를 연속인 채로 $\mathbb{R}^2$ 전체로 넓혀 $(0, 0)$에서의 값을 정할 수 있는가?]
없습니다. 예시 '선적분의 어림과 맞춰 보기'에 의해 $\lVert F(z) \rVert = 1/\lVert z \rVert$이므로, 원점에 가까운 점에서 $\lVert F(z) \rVert$는 얼마든지 커집니다. $(0, 0)$에서 연속이라면 $(0, 0)$ 가까이에서 $\lVert F(z) \rVert$가 $\lVert F(0, 0) \rVert + 1$ 이하여야 하는데, $\lVert z \rVert < (\lVert F(0, 0) \rVert + 1)^{-1}$인 $z \ne 0_{\mathbb{R}^2}$에서는 $\lVert F(z) \rVert > \lVert F(0, 0) \rVert + 1$입니다.
:::
