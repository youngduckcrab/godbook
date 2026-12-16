---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-curves-and-surfaces
    loc: "3 Curvature, C Tangent indicatrix, Exercise 3.6, p.30, curve-curvature-new.tex:105–110"
    note: "문제 '자연로그의 그래프가 가장 크게 휘는 곳'과 '곡률과 속력이 같지만 겹쳐지지 않는 두 그래프'는 출처 Exercise 3.6 이 보이라고 하는 그래프의 곡률 공식 |f″(x)|/(1 + f′(x)²)^{3/2} 을 특정한 함수(자연로그, x³, |x|³)에 쓰는 계산이다."
added: 2026-12-16
---

:::exercise[자연로그의 그래프가 가장 크게 휘는 곳]
$x$에서의 값이 $\beta(x) = (x, \ln x)$인 곡선 $\beta : (0, \infty) \to \mathbb{R}^2$를 생각한다.

1. $\beta$가 $2$번 연속미분가능한 정칙 곡선이고 $\kappa_\beta(x) = x\,(1 + x^2)^{-3/2}$임을 보여라.
2. $\kappa_\beta$의 최댓값과 그 값을 갖는 $x$를 구하라.
:::

:::solution
**1.** [[natural-logarithm|자연로그]]의 (2)에 의해 $\ln$은 미분가능하고 $\ln'(x) = x^{-1}$이다. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (4)에 의해 $x^{-1}$은 모든 $k$에서 $k$번 연속미분가능하므로, 같은 항목의 (1)의 (ii)에 의해 $\ln$은 $2$번 연속미분가능하고 $\ln''(x) = -x^{-2}$이다. [[examples-of-curvature|원, 나선, 그래프와 타원의 곡률]]의 (3)의 (i)을 $u = \ln$에 쓰면 $\beta$는 $2$번 연속미분가능한 정칙 곡선이고
$$
\begin{aligned}
\kappa_\beta(x) &= \frac{x^{-2}}{(1 + x^{-2})^{3/2}} \\
&= \frac{x^{-2}}{(1 + x^2)^{3/2}\,x^{-3}} \\
&= \frac{x}{(1 + x^2)^{3/2}}
\end{aligned}
$$
이다. 가운데 등호는 $1 + x^{-2} = x^{-2}(1 + x^2)$와 $(x^{-2})^{3/2} = x^{-3}$($0 < x$)에서 온다.

**2.** $f(x) = x(1 + x^2)^{-3/2}$로 두자. [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (6)과 곱의 법칙에 의해
$$
\begin{aligned}
f'(x) &= (1 + x^2)^{-3/2} \\
&\quad - 3x^2(1 + x^2)^{-5/2} \\
&= (1 - 2x^2)(1 + x^2)^{-5/2}
\end{aligned}
$$
이다. $x_0 = 1/\sqrt{2}$로 두면 $0 < x \le x_0$에서 $1 - 2x^2 \ge 0$이고 $x_0 \le x$에서 $1 - 2x^2 \le 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)을 구간 $(0, x_0]$와 $[x_0, \infty)$에 쓰면 $f$는 앞의 구간에서 단조증가, 뒤의 구간에서 단조감소이다. 따라서 모든 $x$에서 $f(x) \le f(x_0)$이고
$$
\begin{aligned}
f(x_0) &= \frac{1}{\sqrt{2}}\Bigl(\frac{3}{2}\Bigr)^{-3/2} \\
&= \frac{1}{\sqrt{2}} \cdot \frac{2\sqrt{2}}{3\sqrt{3}} = \frac{2}{3\sqrt{3}}
\end{aligned}
$$
이다. 곧 최댓값은 $2/(3\sqrt{3}) = 2\sqrt{3}/9$이고 $x = 1/\sqrt{2}$에서 갖는다. 다른 $x$에서는 값이 더 작다. $0 < x < x_0$이면 $x < y < x_0$인 $y$를 잡을 때, 같은 항목의 (4)를 $(0, x_0)$($f' > 0$)에 써서 $f(x) < f(y) \le f(x_0)$이고, $x_0 < x$이면 같은 방법으로 $f(x) < f(y) \le f(x_0)$($x_0 < y < x$)이기 때문이다. 곡률은 $x \to 0$과 $x \to \infty$ 쪽에서 모두 $0$에 가까워진다($f(x) \le x$이고 $f(x) \le x^{-2}$).
:::

:::exercise[아스트로이드의 곡률]
$t$에서의 값이 $\gamma(t) = (\cos^3 t,\ \sin^3 t)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$와 구간 $I = (0, \pi/2)$를 생각한다.

1. $\gamma'(0) = \gamma'(\pi/2) = 0_{\mathbb{R}^2}$임을 보여라. 따라서 $\gamma$는 $\mathbb{R}$ 위의 정칙 곡선이 아니다.
2. $\gamma|_I$가 $2$번 연속미분가능한 정칙 곡선이고, 속력이 $3\sin t \cos t$, 단위 접벡터가 $(-\cos t, \sin t)$임을 보여라.
3. 모든 $t \in I$에서 $\kappa_{\gamma|_I}(t) = 1/(3\sin t \cos t)$임을 보이고, $\kappa_{\gamma|_I}$의 최솟값과 그 값을 갖는 $t$를 구하라. $\kappa_{\gamma|_I}$는 위로 유계인가?
:::

:::solution
**1.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1), (2)와 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (3)에 의해 성분 $\cos^3$, $\sin^3$은 모든 $k$에서 $k$번 연속미분가능하고, 곱의 법칙으로
$$
\begin{aligned}
\gamma'(t) &= (-3\cos^2 t \sin t,\ 3\sin^2 t \cos t) \\
&= 3\sin t \cos t\,(-\cos t,\ \sin t)
\end{aligned}
$$
이다. [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\sin 0 = 0$이고 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\cos(\pi/2) = 0$이므로 $\gamma'(0) = \gamma'(\pi/2) = 0_{\mathbb{R}^2}$이다.

**2.** [[definition-of-pi|원주율]]의 (2)의 (ii)와 (3)의 (i)에 의해 $t \in I$이면 $0 < \cos t$, $0 < \sin t$이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\lVert (-\cos t, \sin t) \rVert = 1$이므로, [[norm-in-inner-product-space|내적공간의 노름]]의 (3)에 의해 $\lVert \gamma'(t) \rVert = 3\sin t\cos t > 0$이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (iv)에 의해 $\gamma|_I$는 $2$번 연속미분가능하고 도함수는 $\gamma'|_I$이므로, $\gamma|_I$는 정칙 곡선이고
$$
\begin{aligned}
\mathbf{t}_{\gamma|_I}(t) &= \frac{\gamma'(t)}{3\sin t \cos t} \\
&= (-\cos t,\ \sin t)
\end{aligned}
$$
이다.

**3.** $\mathbf{t}_{\gamma|_I}'(t) = (\sin t, \cos t)$이고 그 노름은 $1$이다. [[curvature-of-a-curve|곡선의 곡률]]의 정의에 의해
$$
\kappa_{\gamma|_I}(t) = \frac{\lVert \mathbf{t}_{\gamma|_I}'(t) \rVert}{\lVert \gamma'(t) \rVert} = \frac{1}{3\sin t \cos t}
$$
이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $0 \le (\sin t - \cos t)^2 = 1 - 2\sin t\cos t$이므로 $0 < \sin t \cos t \le 1/2$이고, 따라서 $\kappa_{\gamma|_I}(t) \ge 2/3$이다. 등호는 정확히 $\sin t = \cos t$일 때 성립한다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1)에 의해 $\cos(\pi/4) = \sin(\pi/4) = \sqrt{2}/2$이고 $\pi/4 \in I$이므로, 최솟값은 $2/3$이고 $t = \pi/4$에서 갖는다.

위로 유계가 아니다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)에 의해 $0 < t$이면 $\sin t \le t$이고, $\cos t \le 1$이므로 $t \in I$에서 $\kappa_{\gamma|_I}(t) \ge 1/(3t)$이다. 양수 $M$이 주어지면 $t < \min(\pi/2, 1/(3M))$인 $t \in I$에서 $\kappa_{\gamma|_I}(t) > M$이다. 1에서 본 것처럼 $\gamma'$은 $I$의 두 끝에서 $0$이 되고, 끝으로 갈수록 곡률이 한없이 커진다.
:::

:::exercise[모든 접선이 한 점을 지나는 곡선]
$I$가 구간, $\gamma : I \to \mathbb{R}^n$이 $2$번 연속미분가능한 정칙 곡선, $p \in \mathbb{R}^n$이라 하자. 모든 $t \in I$에 대하여 실수 $\lambda$가 있어 $\gamma(t) - p = \lambda\,\gamma'(t)$라 하자. 곧 각 $t$에서의 접선 $\{\gamma(t) + x\gamma'(t) : x \in \mathbb{R}\}$이 $p$를 지난다.

1. 모든 $t \in I$에서 $\kappa_\gamma(t) = 0$임을 보여라.
2. $\gamma$의 상이 $p$를 지나는 한 직선 위에 있음을 보여라.
:::

:::solution
**1.** $\mu(t) = \langle \gamma(t) - p,\ \mathbf{t}_\gamma(t) \rangle$로 두자. 가정의 $\lambda$에 대하여 [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)에 의해 $\gamma(t) - p = \lambda\lVert \gamma'(t) \rVert\,\mathbf{t}_\gamma(t)$이고, 양변과 $\mathbf{t}_\gamma(t)$의 내적을 보면 $\lambda\lVert \gamma'(t) \rVert = \mu(t)$이다. 곧 모든 $t$에서
$$
\gamma(t) - p = \mu(t)\,\mathbf{t}_\gamma(t)
$$
이다. 같은 항목의 (2)의 (i)에 의해 $\mathbf{t}_\gamma$는 $1$번 연속미분가능하고, [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (ii)에 의해 $\mu$는 연속미분가능하다. 같은 항목의 (2)의 (iv)로 양변을 미분하면
$$
\gamma'(t) = \mu'(t)\,\mathbf{t}_\gamma(t) + \mu(t)\,\mathbf{t}_\gamma'(t)
$$
이다. 양변과 $\mathbf{t}_\gamma'(t)$의 내적을 본다. [[regular-curve|정칙 곡선과 단위 접벡터]]의 (2)의 (ii)에 의해 $\langle \mathbf{t}_\gamma(t), \mathbf{t}_\gamma'(t) \rangle = 0$이고, (1)의 (i)에 의해 $\langle \gamma'(t), \mathbf{t}_\gamma'(t) \rangle = \lVert \gamma'(t) \rVert \langle \mathbf{t}_\gamma(t), \mathbf{t}_\gamma'(t) \rangle = 0$이다. 따라서
$$
0 = \mu(t)\,\lVert \mathbf{t}_\gamma'(t) \rVert^2
$$
이다. 그래서 $\mu(t) \ne 0$이면 $\mathbf{t}_\gamma'(t) = 0_{\mathbb{R}^n}$이고, [[curvature-of-a-curve|곡선의 곡률]]의 (4)에 의해 $\kappa_\gamma(t) = 0$이다.

어떤 $t_0 \in I$에서 $\kappa_\gamma(t_0) > 0$이라 하자. 같은 항목의 (5)의 (ii)에 의해 $\kappa_\gamma$는 연속이므로, 양수 $\delta$가 있어 $J = \{t \in I : |t - t_0| < \delta\}$의 모든 원소에서 $\kappa_\gamma > 0$이다. $I$가 구간이므로 $J$도 서로 다른 두 원소를 갖는 구간이다. 앞 문단에 의해 $J$에서는 $\mu = 0$, 곧 $\gamma(t) = p$이다. 그러면 $\gamma|_J$는 상수 곡선이어서 [[curves-and-mean-value-inequality|곡선의 미분과 평균값 부등식]]의 (4)에 의해 도함수가 $0_{\mathbb{R}^n}$인데, [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (ii)에 의해 $\gamma|_J$는 정칙 곡선이다. 이 모순에서 모든 $t$에서 $\kappa_\gamma(t) = 0$이다.

**2.** 1과 [[zero-curvature-iff-line|곡률이 늘 0 인 곡선은 직선 위에 있다]]의 (1)의 (가) ⇒ (다)에 의해, $t_0 \in I$를 하나 잡으면 모든 $t$에서 $\gamma(t) = \gamma(t_0) + s_{\gamma, t_0}(t)\,\mathbf{t}_\gamma(t_0)$이다. 곧 $\gamma$의 상은 직선 $\{\gamma(t_0) + x\,\mathbf{t}_\gamma(t_0) : x \in \mathbb{R}\}$ 위에 있다. 1의 식 $\gamma(t_0) - p = \mu(t_0)\,\mathbf{t}_\gamma(t_0)$에서 $p = \gamma(t_0) + (-\mu(t_0))\,\mathbf{t}_\gamma(t_0)$이므로 $p$도 이 직선 위에 있다($\gamma(t_0) = p$이면 $\mu(t_0) = 0$이다).

정칙이라는 가정은 1의 마지막 문단에서 쓰였다. $\gamma(t) = p$인 시각들이 구간을 이루면 거기서는 접선의 조건이 아무것도 말하지 않는데, 정칙 곡선은 한 점에 머무를 수 없다.
:::

:::exercise[곡률로 구별하는 두 포물선]
$x$에서의 값이 $\beta_1(x) = (x, x^2)$, $\beta_2(x) = (x, 2x^2)$인 곡선 $\beta_1, \beta_2 : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. 모든 $x$에서 $\beta_2(x) = \tfrac{1}{2}\,\beta_1(2x)$임을 보이고, 이 등식과 [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서 곡률]]으로 $\kappa_{\beta_2}(x) = 4(1 + 16x^2)^{-3/2}$을 얻어라.
2. 강체 운동 $f$와 $\mathbb{R}$에서 $\mathbb{R}$로의 $2$번 연속미분가능한 가역 다시 매기기 $h$로서 $\beta_2 = f \circ \beta_1 \circ h$인 것은 없음을 보여라.
:::

:::solution
**1.** $\tfrac{1}{2}\beta_1(2x) = \tfrac{1}{2}(2x, 4x^2) = (x, 2x^2) = \beta_2(x)$이다. $g(x) = 2x$로 두면 $g : \mathbb{R} \to \mathbb{R}$는 전단사이고 [[rules-for-higher-derivatives-of-real-functions|실함수의 고계 도함수의 규칙]]의 (2)에 의해 모든 $k$에서 $k$번 연속미분가능하며 $g' = 2 \ne 0$이므로, $2$번 연속미분가능한 가역 다시 매기기이다. [[examples-of-curvature|원, 나선, 그래프와 타원의 곡률]]의 (3)의 (ii)($c = 1$)에 의해 $\beta_1$은 $2$번 연속미분가능한 정칙 곡선이고 $\kappa_{\beta_1}(x) = 2(1 + 4x^2)^{-3/2}$이다. [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서 곡률]]의 (1)과 (3)($\lambda = 1/2$)에 의해
$$
\begin{aligned}
\kappa_{\beta_2}(x) &= \frac{\kappa_{\beta_1 \circ g}(x)}{1/2} = 2\,\kappa_{\beta_1}(2x) \\
&= 4\bigl(1 + 16x^2\bigr)^{-3/2}
\end{aligned}
$$
이다. 이것은 [[examples-of-curvature|원, 나선, 그래프와 타원의 곡률]]의 (3)의 (ii)에 $c = 2$를 넣은 값과 같다.

**2.** 그런 $f$와 $h$가 있다고 하자. [[curvature-under-reparametrization-and-rigid-motion|다시 매기기와 강체 운동에서 곡률]]의 (2)에 의해 모든 $s$에서 $\kappa_{\beta_2}(s) = \kappa_{f \circ \beta_1 \circ h}(s) = \kappa_{\beta_1}(h(s))$이다. [[examples-of-curvature|원, 나선, 그래프와 타원의 곡률]]의 (3)의 (ii)에 의해 $\kappa_{\beta_1}$의 값은 모두 $2$ 이하이므로 $\kappa_{\beta_2}(0) \le 2$이다. 그러나 1에 의해 $\kappa_{\beta_2}(0) = 4$이다. 이 모순에서 그런 $f$와 $h$는 없다.

두 포물선은 하나를 $\tfrac{1}{2}$배 줄이고 다시 매기면 다른 하나가 되지만, 줄이는 것은 강체 운동이 아니다. 가장 크게 휘는 정도(꼭대기의 곡률)가 다르다는 것만으로 강체 운동과 다시 매기기로 겹칠 수 없다는 것이 나온다.
:::

:::exercise[곡률과 속력이 같지만 겹쳐지지 않는 두 그래프]
$x$에서의 값이 $\gamma_1(x) = (x, x^3)$, $\gamma_2(x) = (x, |x|^3)$인 곡선 $\gamma_1, \gamma_2 : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. $\gamma_1$과 $\gamma_2$가 $2$번 연속미분가능한 정칙 곡선이고, 모든 $x$에서 속력이 모두 $\sqrt{1 + 9x^4}$, 곡률이 모두 $6|x|(1 + 9x^4)^{-3/2}$임을 보여라.
2. 강체 운동 $f$로서 $\gamma_2 = f \circ \gamma_1$인 것은 없음을 보여라.
:::

:::solution
**1.** $\gamma_1$은 [[examples-of-curvature|원, 나선, 그래프와 타원의 곡률]]의 (3)의 (iii)의 곡선이다. 그 항목의 (3)의 (i)에 의해 $\gamma_1$은 $2$번 연속미분가능한 정칙 곡선이고 $\kappa_{\gamma_1}(x) = 6|x|(1 + 9x^4)^{-3/2}$이며, [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (iii)에 의해 $\gamma_1'(x) = (1, 3x^2)$이고 속력은 $\sqrt{1 + 9x^4}$이다.

$u(x) = |x|^3$로 두자. $0 < x$의 근방에서 $u$는 $x^3$, $x < 0$의 근방에서 $-x^3$과 같으므로 [[derivative|미분계수와 도함수]]의 정의에 의해 $0$이 아닌 $x$에서 $u'(x) = 3x|x|$, $u''(x) = 6|x|$이다. $x = 0$에서는 $h \ne 0$일 때 $u(h)/h = h|h|$와 $u'(h)/h = 3|h|$의 절댓값이 $h \to 0$에서 $0$으로 가므로 $u'(0) = u''(0) = 0$이다. 따라서 모든 $x$에서 $u'(x) = 3x|x|$, $u''(x) = 6|x|$이고, $u''$이 연속이므로 $u$는 $2$번 연속미분가능하다. [[examples-of-curvature|원, 나선, 그래프와 타원의 곡률]]의 (3)의 (i)과 $u'(x)^2 = 9x^4$에 의해 $\gamma_2$는 $2$번 연속미분가능한 정칙 곡선이고
$$
\kappa_{\gamma_2}(x) = \frac{6|x|}{(1 + 9x^4)^{3/2}}
$$
이며, $\gamma_2'(x) = (1, 3x|x|)$이므로 속력도 $\sqrt{1 + 9x^4}$이다.

**2.** 그런 $f$가 있다고 하자. [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (3)에 의해 $\lVert f(y) - f(z) \rVert = \lVert y - z \rVert$이므로
$$
\begin{aligned}
&\lVert \gamma_2(1) - \gamma_2(-1) \rVert \\
&= \lVert f(\gamma_1(1)) - f(\gamma_1(-1)) \rVert \\
&= \lVert \gamma_1(1) - \gamma_1(-1) \rVert
\end{aligned}
$$
이어야 한다. 그런데 $\gamma_2(1) - \gamma_2(-1) = (1, 1) - (-1, 1) = (2, 0)$이고 $\gamma_1(1) - \gamma_1(-1) = (1, 1) - (-1, -1) = (2, 2)$이어서, 노름이 차례로 $2$와 $2\sqrt{2}$로 다르다. 이 모순에서 그런 $f$는 없다.

평면 곡선은 같은 시각마다 속력과 곡률이 같아도 강체 운동으로 겹쳐지지 않을 수 있다. $\gamma_1$은 원점에서 휘는 방향이 바뀌고 $\gamma_2$는 바뀌지 않는데, 곡률은 휘는 정도만 재고 방향을 재지 않는다.
:::
