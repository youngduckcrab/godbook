---
written_by: Claude
status: reviewed
sources:
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Exercises 2.4 의 6, p.75"
    note: "문제 '현수면의 측지선 방정식과 위선'의 2는 출처 연습문제 6 (회전면의 위선 u = u₀ 이 측지선인 것은 정확히 f′(u₀) = 0 일 때)을 현수면에 쓴 것과 같은 결론이다."
  - ref: shifrin-differential-geometry
    loc: "2.3 The Codazzi and Gauss Equations and the Fundamental Theorem of Surface Theory, Exercises 2.3 의 18, p.66"
    note: "문제 '나선면의 직선이 알려 주는 현수면의 경선'은 출처 연습문제 18 이 다루는 현수면과 나선면의 국소적인 길이 보존 대응을 측지선에 쓴다."
  - ref: petrunin-curves-and-surfaces
    loc: "15 Geodesics, A Definition, Exercise 15.5, p.124, geodesics-new.tex:63–67"
    note: "문제 '나선면의 직선이 알려 주는 현수면의 경선'의 결론(현수면의 경선을 호의 길이로 매기면 측지선)은 출처 연습문제 15.5 (평면에 대해 거울 대칭인 곡면과 그 평면의 교선은 호의 길이로 매기면 측지선)를 현수면과 축을 품은 평면에 쓴 것과 같다."
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Exercises 2.4 의 12, p.76"
    note: "문제 '곡률선인 측지선은 평면 위에 있다'는 출처 연습문제 12 (b) (측지선이면서 곡률선인 곡선은 평면 곡선이다)와 같은 명제이다."
  - ref: shifrin-differential-geometry
    loc: "2.4 Covariant Differentiation, Parallel Translation, and Geodesics, Exercises 2.4 의 26, p.78"
    note: "문제 '위선에 접하며 출발한 현수면의 측지선'은 출처 연습문제 26 (a) 처럼 클레로 관계로 축까지의 거리의 아래 끝을 얻어 측지선이 어디를 지날 수 없는지를 말한다. 출처는 일엽 쌍곡면에서 측지선이 유계가 아님을 보이고, 이 문제는 현수면에서 측지선이 처음 위선의 바깥쪽에만 머문다는 것을 보인다."
added: 2026-12-20
---

이 연습문제들에서 $\mathbf{k}$와 $\mathbf{y}$는 [[examples-of-theorema-egregium|빼어난 정리의 예]]의 (2)의 현수면과 다시 매긴 나선면이다. 곧 모든 $p \in \mathbb{R}^2$에서
$$
\begin{aligned}
\mathbf{k}(p) &= (\cosh p_1 \cos p_2,\ \cosh p_1 \sin p_2, \\
&\qquad p_1), \\
\mathbf{y}(p) &= (\sinh p_1 \cos p_2,\ \sinh p_1 \sin p_2, \\
&\qquad p_2)
\end{aligned}
$$
이다. $\mathbf{k}$는 $\alpha(s) = (\cosh s,\ s)$로 정한 $\alpha : \mathbb{R} \to \mathbb{R}^2$의 회전면 $\mathbf{x}_\alpha$이다([[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (5)의 (ii)).

:::exercise[현수면의 측지선 방정식과 위선]
1. 값이 $\mathbb{R}^2$에 있는 $2$번 연속미분가능한 곡선 $c : J \to \mathbb{R}^2$가 $\mathbf{k}$의 측지선인 것은 정확히 모든 $t \in J$에서
   $$
   \begin{aligned}
   &c_1'' + \frac{\sinh c_1}{\cosh c_1}\bigl((c_1')^2 - (c_2')^2\bigr) \\
   &\quad = 0, \\
   &c_2'' + 2\,\frac{\sinh c_1}{\cosh c_1}\,c_1'c_2' = 0
   \end{aligned}
   $$
   일 때임을 보여라. ($c_1$, $\sinh c_1$ 등은 $t$에서의 값이다.)
2. $u_0$, $\omega$, $b$가 실수이고 $\omega \ne 0$일 때, 위선 $c(t) = (u_0,\ \omega t + b)$, $c : \mathbb{R} \to \mathbb{R}^2$가 $\mathbf{k}$의 측지선인 것은 정확히 $u_0 = 0$일 때임을 1의 식으로 보여라.
3. $J$가 원소가 둘 이상인 구간이고 $b$가 실수이면 경선 $c(t) = (t, b)$, $c : J \to \mathbb{R}^2$는 $\mathbf{k}$의 측지선이 아님을 보여라.
:::

:::solution
$\alpha(s) = (\cosh s, s)$는 [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4)에 의해 모든 $k$에서 $k$번 연속미분가능하고 $\alpha'(s) = (\sinh s, 1) \ne 0_{\mathbb{R}^2}$, $\alpha''(s) = (\cosh s, 0)$이며, 그 (3)의 (i)에 의해 $\alpha_1(s) = \cosh s \ge 1 > 0$이다. 그 (2)에 의해
$$
\begin{aligned}
\lVert \alpha'(s) \rVert^2 &= (\sinh s)^2 + 1 \\
&= (\cosh s)^2, \\
\langle \alpha'(s), \alpha''(s) \rangle &= \sinh s \cosh s, \\
\alpha_1(s)\alpha_1'(s) &= \cosh s \sinh s
\end{aligned}
$$
이다.

**1.** [[geodesic-equation|측지선 방정식]]의 (5)를 $I = \mathbb{R}$에 쓰면($U_I = \mathbb{R}^2$), $c$가 $\mathbf{k}$의 측지선인 것은 정확히 모든 $t \in J$에서
$$
\begin{aligned}
&(\cosh c_1)^2 c_1'' \\
&\quad + \sinh c_1 \cosh c_1\,(c_1')^2 \\
&\quad - \cosh c_1 \sinh c_1\,(c_2')^2 = 0, \\
&(\cosh c_1)^2 c_2'' \\
&\quad + 2\cosh c_1 \sinh c_1\,c_1'c_2' = 0
\end{aligned}
$$
일 때이다. $(\cosh c_1)^2 > 0$이므로 두 식을 각각 $(\cosh c_1)^2$으로 나눈 것과 같고, 그것이 문제의 두 식이다.

**2.** $c_1 = u_0$, $c_1' = c_1'' = 0$, $c_2' = \omega$, $c_2'' = 0$을 넣으면 둘째 식은 늘 성립하고 첫째 식의 왼쪽은 $-\omega^2 \sinh u_0/\cosh u_0$이다. $\omega^2 > 0$이므로 이것이 $0$인 것은 정확히 $\sinh u_0 = 0$일 때이고, 쌍곡코사인과 쌍곡사인의 (3)의 (ii)에 의해 그것은 정확히 $u_0 = 0$일 때이다. 이 결론은 [[examples-of-geodesics|측지선의 예]]의 (3)의 (ii)에 $\alpha_1'(u_0) = \sinh u_0$을 넣은 것과 같다. 곧 현수면의 위선 가운데 측지선은 가장 가는 허리의 원 하나뿐이다.

**3.** $c_1(t) = t$, $c_1' = 1$, $c_1'' = 0$, $c_2' = c_2'' = 0$을 넣으면 둘째 식은 늘 성립하고 첫째 식의 왼쪽은 $\sinh t/\cosh t$이다. $c$가 측지선이면 모든 $t \in J$에서 $\sinh t = 0$, 곧 쌍곡코사인과 쌍곡사인의 (3)의 (ii)에 의해 $t = 0$이어서 $J \subseteq \{0\}$이 되고, $J$의 원소가 둘 이상이라는 것과 어긋난다. 측지선의 예의 (3)의 (i)로 보아도 같다. $t$에서의 값이 $\lVert \alpha'(t) \rVert^2 = (\cosh t)^2$인 함수가 $J$ 위의 상수함수이면 그 도함수 $2\cosh t \sinh t$가 $J$에서 늘 $0$이어야 하고, $\cosh t > 0$이므로 다시 $J \subseteq \{0\}$이 된다.
:::

:::exercise[곡률선인 측지선은 평면 위에 있다]
$\mathbf{x} : U \to \mathbb{R}^3$이 $2$번 연속미분가능한 정칙 매개 곡면이고, $c : J \to \mathbb{R}^2$가 $\mathbf{x}$의 측지선이면서 $\mathbf{x}$의 곡률선이며, $\gamma = \mathbf{x} \circ c$라 하자. $t_0 \in J$이면, 길이가 $1$인 벡터 $m \in \mathbb{R}^3$이 있어 모든 $t \in J$에서 $\langle \gamma(t) - \gamma(t_0), m \rangle = 0$임을 보여라. 곧 $\gamma$는 한 평면 위에 있다.
:::

:::solution
곡률선은 정의에 의해 $2$번 연속미분가능한 정칙 곡선이므로 늘 $c'(t) \ne 0_{\mathbb{R}^2}$이고, 따라서 $c$는 값이 하나인 곡선이 아니다. [[geodesics-have-constant-speed|측지선의 속력은 일정하다]]의 (2)에 의해 (ii)가 성립해, 양수 $v$가 있어 모든 $t \in J$에서 $\lVert \gamma'(t) \rVert = v$이다. $T(t) = v^{-1}\gamma'(t)$, $N(t) = \nu_{\mathbf{x}}(c(t))$, $m(t) = T(t) \times N(t)$로 두자.

[[geodesic-on-a-parametrized-surface|측지선]]의 (1)의 (라)에 의해 $\gamma''(t) = \langle \gamma''(t), N(t) \rangle N(t)$이므로 $T'(t) = v^{-1}\langle \gamma''(t), N(t) \rangle N(t)$이다. [[lines-of-curvature-and-asymptotic-directions|곡률선과 점근 방향]]의 (3)에 의해 $N$은 미분가능하고, 실수 $\lambda(t)$가 있어 $N'(t) = -\lambda(t)\gamma'(t) = -\lambda(t)v\,T(t)$이다. [[cross-product|외적]]의 (7)의 (iii)에 의해 $m$은 미분가능하고, 그 (1)의 (i)과 (ii)에 의해
$$
\begin{aligned}
m'(t) &= T'(t) \times N(t) \\
&\quad + T(t) \times N'(t) \\
&= v^{-1}\langle \gamma''(t), N(t) \rangle \\
&\qquad \cdot (N(t) \times N(t)) \\
&\quad - \lambda(t)v\,(T(t) \times T(t)) \\
&= 0_{\mathbb{R}^3}
\end{aligned}
$$
이다. $m$의 세 성분 함수는 도함수가 늘 $0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 상수함수이다. 그 값으로 이루어진 벡터를 그대로 $m$이라 쓰자.

$T(t_0)$은 $\gamma'(t_0)$의 양수배여서 접평면에 있고 $N(t_0)$은 [[unit-normal-of-parametrized-surface|매개 곡면의 단위 법벡터]]여서 접평면에 수직인 단위 벡터이므로 $\langle T(t_0), N(t_0) \rangle = 0$이고 $\lVert T(t_0) \rVert = \lVert N(t_0) \rVert = 1$이다. 외적의 (4)(라그랑주 항등식)에 의해 $\lVert m \rVert^2 = 1 \cdot 1 - 0^2 = 1$이다.

$f(t) = \langle \gamma(t) - \gamma(t_0), m \rangle$으로 두면 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (3)에 의해 $f$는 미분가능하고, 외적의 (3)에 의해
$$
\begin{aligned}
f'(t) &= \langle \gamma'(t), m \rangle \\
&= v\,\langle T(t), T(t) \times N(t) \rangle = 0
\end{aligned}
$$
이다. 도함수와 증가·감소의 (1)에 의해 $f$는 상수함수이고 $f(t_0) = 0$이므로 모든 $t \in J$에서 $f(t) = 0$이다.
:::

:::exercise[나선면의 직선이 알려 주는 현수면의 경선]
$b$가 실수이고, $\sigma : \mathbb{R} \to \mathbb{R}$를 $\sigma(t) = \ln\bigl(t + \sqrt{t^2 + 1}\bigr)$로 정하자. $c(t) = (\sigma(t),\ b)$로 정한 $c : \mathbb{R} \to \mathbb{R}^2$에 대하여 다음을 보여라.

1. $\mathbf{y}(c(t)) = (t\cos b,\ t\sin b,\ b)$이고, $c$는 $\mathbf{y}$의 측지선이다.
2. $c$는 $\mathbf{k}$의 측지선이고, $\mathbf{k} \circ c$는 속력이 늘 $1$인 곡선
   $$
   \begin{aligned}
   \mathbf{k}(c(t)) = \bigl(&\sqrt{1 + t^2}\cos b, \\
   &\sqrt{1 + t^2}\sin b,\ \sigma(t)\bigr)
   \end{aligned}
   $$
   이다.
3. 앞 문제 '현수면의 측지선 방정식과 위선'의 3에서 경선 $(t, b)$는 측지선이 아니었다. 이것이 1, 2와 어긋나지 않는 까닭을 측지 곡률로 설명하라.
:::

:::solution
[[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (6)에 의해 $\sinh : \mathbb{R} \to \mathbb{R}$는 순증가인 전단사이고, $\sigma(t)$는 $\sinh x = t$인 하나뿐인 실수 $x$이다. 곧 $\sigma$는 $\sinh$의 역함수이고 모든 $t$에서 $\sinh \sigma(t) = t$이다. 그 (4)에 의해 $\sinh$는 모든 $k$에서 $k$번 연속미분가능하고 도함수 $\cosh$는 (3)의 (i)에 의해 늘 양수이므로, [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (8)에 의해 $\sigma$는 $2$번 연속미분가능하고 $\sigma'(t) = 1/\cosh \sigma(t)$이다. 또 쌍곡코사인과 쌍곡사인의 (2)에 의해 $(\cosh \sigma(t))^2 = 1 + (\sinh \sigma(t))^2 = 1 + t^2$이고 $\cosh \sigma(t) > 0$이므로 $\cosh \sigma(t) = \sqrt{1 + t^2}$이다. 따라서 $c$는 값이 $\mathbb{R}^2$에 있는 $2$번 연속미분가능한 곡선이다.

**1.** $\sinh \sigma(t) = t$를 넣으면 $\mathbf{y}(c(t)) = (t\cos b,\ t\sin b,\ b)$이다. 이것은 $t$에서의 값이 $(0, 0, b) + t(\cos b, \sin b, 0)$인 곡선이므로 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 속도가 상수이고 가속도는 늘 $0_{\mathbb{R}^3}$이다. 따라서 모든 $t$와 모든 접벡터 $w$에서 $\langle (\mathbf{y} \circ c)''(t), w \rangle = 0$이고, [[geodesic-on-a-parametrized-surface|측지선]]의 정의에 의해 $c$는 $\mathbf{y}$의 측지선이다.

**2.** [[examples-of-theorema-egregium|빼어난 정리의 예]]의 (2)에 의해 $\mathbf{k}$와 $\mathbf{y}$는 $\mathbb{R}^2$ 위의 $2$번 연속미분가능한 정칙 매개 곡면이고 $E$, $F$, $G$가 같다. [[geodesic-equation|측지선 방정식]]의 (4)에 의해 1의 $c$는 $\mathbf{k}$의 측지선이다. $\cosh \sigma(t) = \sqrt{1 + t^2}$을 넣으면 $\mathbf{k}(c(t))$는 문제의 식이다. [[curve-on-a-parametrized-surface|매개 곡면 위의 곡선과 그 길이]]의 (2)의 (i)과 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (3)의 (ii)에 의해 $c'(t) = (\sigma'(t), 0)$에서
$$
\begin{aligned}
&\lVert (\mathbf{k} \circ c)'(t) \rVert^2 \\
&\quad = E_{\mathbf{k}}(c(t))\,\sigma'(t)^2 \\
&\quad = (\cosh \sigma(t))^2 \cdot \frac{1}{(\cosh \sigma(t))^2} = 1
\end{aligned}
$$
이다.

**3.** 경선 $d(t) = (t, b)$($t \in \mathbb{R}$)에서 $c = d \circ \sigma$이고, $\sigma : \mathbb{R} \to \mathbb{R}$는 전단사이며 $2$번 연속미분가능하고 도함수가 늘 양수이므로 $2$번 연속미분가능한 가역 다시 매기기이다. $d \circ \sigma$가 $\mathbf{k}$의 측지선이므로 [[geodesic-curvature-zero-iff-geodesic|측지 곡률이 0 인 것과 측지선]]의 (3)의 (다)가 성립하고, 따라서 그 (가)에 의해 모든 $t$에서 $\kappa_{\mathrm{g}}^{\mathbf{k}}[d](t) = 0$이다. 이것은 [[examples-of-curves-on-surfaces|곡면 위 곡선의 예]]의 (2)가 말하는 경선의 측지 곡률 $0$과 맞는다. 측지선이 아니었던 까닭은 속력이다. $\mathbf{k} \circ d$의 속력은 $\sqrt{E_{\mathbf{k}}(d(t))} = \cosh t$로 상수가 아니고, 측지 곡률이 0 인 것과 측지선의 (1)은 측지선이려면 측지 곡률이 $0$인 것에 더해 속력이 일정해야 한다고 말한다. $\sigma$는 경선을 속력이 늘 $1$이 되게 다시 매긴 것이다.
:::

:::exercise[위선에 접하며 출발한 현수면의 측지선]
$u_0 > 0$이고, $c : J \to \mathbb{R}^2$가 $(0, (u_0, 0), (0, 1))$에서 출발하는 $\mathbf{k}$의 최대 측지선이라 하자. 곧 $c(0) = (u_0, 0)$이고 $c'(0) = (0, 1)$이다.

1. 모든 $t \in J$에서 $\cosh c_1(t) \ge \cosh u_0$임을 보여라.
2. 모든 $t \in J$에서 $c_1(t) \ge u_0$임을 보여라.
3. $c_1(t) > u_0$인 $t \in J$가 있음을 보여라.
:::

:::solution
$\mathbf{k} = \mathbf{x}_\alpha$, $\alpha(s) = (\cosh s, s)$이고 앞 문제 '현수면의 측지선 방정식과 위선'의 풀이에서 본 대로 $\alpha$는 정칙이며 $\alpha_1 > 0$, $\lVert \alpha'(s) \rVert = \cosh s$이다. 최대 측지선은 [[existence-and-uniqueness-of-geodesics|측지선의 존재와 유일성]]의 (5)에 의해 정확히 하나 있고, 그 (5)의 (i)에 의해 $J$는 최댓값도 최솟값도 없는, $0$을 품는 구간이다.

**1.** [[clairaut-relation|클레로 관계]]의 (2)에 의해 실수 $K$가 있어 모든 $t \in J$에서 $(\cosh c_1(t))^2 c_2'(t) = K$이다. $t = 0$을 넣으면 $K = (\cosh u_0)^2$이다. 클레로 관계의 (1)에 의해
$$
\begin{aligned}
\lVert \gamma'(0) \rVert^2 &= (\cosh u_0)^2 \cdot 0^2 \\
&\quad + (\cosh u_0)^2 \cdot 1^2 \\
&= (\cosh u_0)^2
\end{aligned}
$$
이다. $c'(0) \ne 0_{\mathbb{R}^2}$이므로 $c$의 값은 하나가 아니고, 클레로 관계의 (2)의 (ii)에 의해 $\gamma$의 속력은 늘 $v = \cosh u_0$이며 모든 $t$에서
$$
\begin{aligned}
\cosh c_1(t) &\ge \frac{|K|}{v} \\
&= \frac{(\cosh u_0)^2}{\cosh u_0} = \cosh u_0
\end{aligned}
$$
이다.

**2.** 먼저 $|x| < u_0$이면 $\cosh x < \cosh u_0$임을 보인다. [[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (1)에 의해 $\cosh x = \cosh |x|$이다. $x = 0$이면 그 (3)의 (i)에 의해 $\cosh 0 = 1 < \cosh u_0$이다. $0 < |x|$이면, 열린구간 $(0, \infty)$에서 $\cosh$의 도함수 $\sinh$는 그 (3)의 (ii)에 의해 양수이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\cosh$는 그 구간에서 순증가이고 $\cosh |x| < \cosh u_0$이다.

이제 $c_1(t_1) < u_0$인 $t_1 \in J$가 있다고 하자. $-u_0 < c_1(t_1)$이면 $|c_1(t_1)| < u_0$이다. $c_1(t_1) \le -u_0$이면, $c_1$은 연속이고 $c_1(0) = u_0 > 0 > c_1(t_1)$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $0$과 $t_1$ 사이(구간 $J$ 안)의 $t_2$에서 $c_1(t_2) = 0$이고 $|c_1(t_2)| < u_0$이다. 어느 경우든 $|c_1(t)| < u_0$인 $t \in J$가 있어 위의 사실에 의해 $\cosh c_1(t) < \cosh u_0$이 되고, 1과 어긋난다.

**3.** 모든 $t \in J$에서 $c_1(t) = u_0$이라 하자. 1의 식에서 $c_2'(t) = K/(\cosh u_0)^2 = 1$이므로 도함수와 증가·감소의 (2)에 의해 $c_2(t) = t + c_2(0) = t$이고, $c(t) = (u_0, t)$이다. 그러면 위선 $(u_0, 1 \cdot t + 0)$이 $\mathbf{k}$의 측지선인데, 앞 문제 '현수면의 측지선 방정식과 위선'의 2에 의해 이것은 $u_0 = 0$일 때뿐이어서 $u_0 > 0$과 어긋난다. 따라서 $c_1(t) \ne u_0$인 $t$가 있고, 2에 의해 그 $t$에서 $c_1(t) > u_0$이다.

곧 허리의 원이 아닌 위선에서 그 위선 방향으로 출발한 측지선은 위선을 따라 돌지 못하고, 축에서 처음보다 가까워지지도 않은 채 위선에서 떨어져 나간다.
:::

:::exercise[측지선은 같고 제1 기본 형식은 다른 두 곡면]
$\mathbf{z}(p) = (p_1,\ p_2,\ 0)$으로 정한 평면 $\mathbf{z} : \mathbb{R}^2 \to \mathbb{R}^3$과 $\mathbf{q}(p) = (2\cos p_2,\ 2\sin p_2,\ p_1)$로 정한 반지름 $2$인 원기둥 $\mathbf{q} : \mathbb{R}^2 \to \mathbb{R}^3$을 생각하자.

1. 값이 $\mathbb{R}^2$에 있는 $2$번 연속미분가능한 곡선 $c : J \to \mathbb{R}^2$가 $\mathbf{z}$의 측지선인 것은 정확히 $c$가 $\mathbf{q}$의 측지선일 때임을 보여라.
2. $\mathbf{z}$와 $\mathbf{q}$의 $E$, $F$, $G$를 비교하라. [[geodesic-equation|측지선 방정식]]의 (4)의 역, 곧 "측지선이 모두 같으면 $E$, $F$, $G$가 같다"는 성립하는가?
:::

:::solution
**1.** $\mathbf{z}$는 [[examples-of-parametrized-surfaces|매개 곡면의 예]]의 (2)의 평면에서 세 벡터를 차례로 $0_{\mathbb{R}^3}$, $e_1$, $e_2$로 둔 것이고, $\mathbf{q}$는 그 (5)의 원기둥에서 $r = 2$로 둔 것이다. [[examples-of-geodesics|측지선의 예]]의 (1)과 (2)에 의해 두 곡면 모두에서 $c$가 측지선인 것은 정확히 $q$, $w \in \mathbb{R}^2$가 있어 모든 $t \in J$에서 $c(t) = q + tw$일 때이다. 조건이 같으므로 두 곡면의 측지선은 같다.

**2.** $\partial_1 \mathbf{z}(p) = (1, 0, 0)$, $\partial_2 \mathbf{z}(p) = (0, 1, 0)$이므로 $E_{\mathbf{z}} = 1$, $F_{\mathbf{z}} = 0$, $G_{\mathbf{z}} = 1$이다. $\partial_1 \mathbf{q}(p) = (0, 0, 1)$, $\partial_2 \mathbf{q}(p) = (-2\sin p_2,\ 2\cos p_2,\ 0)$이므로 $E_{\mathbf{q}} = 1$, $F_{\mathbf{q}} = 0$이고 [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $(\cos p_2)^2 + (\sin p_2)^2 = 1$이어서 $G_{\mathbf{q}}(p) = 4$이다. 모든 점에서 $G_{\mathbf{z}} \ne G_{\mathbf{q}}$이므로 1과 함께 보면 측지선이 모두 같아도 $E$, $F$, $G$는 같지 않을 수 있다. 측지선 방정식의 (4)의 역은 성립하지 않는다.

측지선 방정식의 (3)이 이 현상을 설명한다. 측지선을 정하는 것은 크리스토펠 기호이고, 두 곡면 모두 크리스토펠 기호가 늘 $0$이다. [[christoffel-symbols-from-first-fundamental-form|크리스토펠 기호를 제1 기본 형식으로 쓰기]]의 (3)에 의해 $E$, $F$, $G$가 같으면 크리스토펠 기호도 같지만, 서로 다른 $E$, $F$, $G$가 같은 크리스토펠 기호를 줄 수 있다. 여기서는 두 곡면의 $E$, $F$, $G$가 모두 상수여서 편도함수가 모두 $0$이다.
:::
