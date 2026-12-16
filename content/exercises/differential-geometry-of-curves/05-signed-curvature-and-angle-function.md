---
written_by: Claude
status: reviewed
sources:
  - ref: deturck-four-vertex-theorem
    loc: "I. Why is the Four Vertex Theorem true?, 1. A simple construction, p.3 — 문제 '극좌표로 주어진 곡선의 부호 곡률'의 4의 곡선 r = 1 + 2cos t 는 출처가 극좌표로 r = −1 − 2sin θ 라 적는 고리 하나 있는 곡선과 같은 모양(돌린 것)이고, 출처는 그 곡률의 최솟값 5/9 와 최댓값 3 을 적는다. 이 문제의 식 (9 + 6cos t)/(5 + 4cos t)^{3/2} 는 cos t = 1, −1 에서 이 두 값이다."
added: 2026-12-16
---

:::exercise[로그 나선의 부호 곡률과 각 함수]
실수 $t$에서의 값이 $\gamma(t) = (e^t\cos t,\ e^t\sin t)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. 모든 실수 $t$에서 $\varpi(\gamma(t)) = \exp((1 + i)t)$임을 보이고, $\gamma$가 $2$번 연속미분가능한 정칙 곡선이며 $\lVert \gamma'(t) \rVert = \sqrt{2}\,e^t$임을 보여라.
2. 모든 실수 $t$에서 $k_\gamma(t) = e^{-t}/\sqrt{2}$임을 보여라.
3. $\theta$가 $\gamma$의 각 함수이면 모든 실수 $t$에서 $\theta(t) = \theta(0) + t$임을 보여라.
:::

:::solution
**1.** [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (4)와 [[cosine-and-sine|코사인과 사인]]의 (5)에 의해
$$
\begin{aligned}
\exp((1 + i)t) &= \exp(t + it) \\
&= e^t(\cos t + i\sin t)
\end{aligned}
$$
이고, [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (1)에 의해 이것이 $\varpi(\gamma(t))$이다. $z(t) = \exp((1 + i)t)$로 두자. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)에 의해 $z$는 연속미분가능하고 $z'(t) = (1 + i)z(t)$이며, 같은 항목의 (4)에 의해 $z'$도 연속미분가능하고 $z''(t) = (1 + i)^2 z(t) = 2i\,z(t)$이다. ℝ² 와 ℂ 의 (8)의 (i)에 의해 $\gamma$는 연속미분가능하고 $\varpi(\gamma'(t)) = z'(t)$이며, 같은 번호를 곡선 $\gamma'$($\varpi \circ \gamma' = z'$)에 다시 쓰면 $\gamma'$도 연속미분가능하고 $\varpi(\gamma''(t)) = z''(t)$이다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (ii)에 의해 $\gamma$는 $2$번 연속미분가능하다.

ℝ² 와 ℂ 의 (3)의 (i), [[modulus-of-complex-number|복소수의 절댓값]]의 (3), 덧셈 법칙의 (6)에 의해
$$
\lVert \gamma'(t) \rVert = |1 + i|\,|z(t)| = \sqrt{2}\,e^t > 0
$$
이므로 $\gamma$는 정칙 곡선이다.

**2.** [[signed-curvature|부호 곡률]]의 정의의 분자는 $\gamma_1'\gamma_2'' - \gamma_2'\gamma_1''$이고, ℝ² 와 ℂ 의 (4)에 의해 이것은 $\operatorname{Im}\bigl(\overline{z'(t)}\,z''(t)\bigr)$이다. [[complex-conjugate|켤레복소수]]의 (2)와 복소수의 절댓값의 (2)에 의해
$$
\begin{aligned}
\overline{z'(t)}\,z''(t) &= (1 - i)\,\overline{z(t)} \cdot 2i\,z(t) \\
&= (2 + 2i)\,|z(t)|^2 \\
&= (2 + 2i)e^{2t}
\end{aligned}
$$
이므로 분자는 $2e^{2t}$이다. 1에 의해 분모는 $(\sqrt{2}\,e^t)^3 = 2\sqrt{2}\,e^{3t}$이므로 $k_\gamma(t) = 2e^{2t}/(2\sqrt{2}\,e^{3t}) = e^{-t}/\sqrt{2}$이다.

**3.** [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 (4)의 (iii)을 $t_0 = 0$에 쓰면, 1과 2에 의해 피적분함수는 $\sqrt{2}\,e^s \cdot e^{-s}/\sqrt{2} = 1$이므로
$$
\theta(t) = \theta(0) + \int_0^t 1\,ds = \theta(0) + t
$$
이다($t < 0$이어도 방향 있는 적분으로 같다). 곧 단위 접벡터는 속력과 상관없이 매개변수와 같은 빠르기로 돈다. 속력이 $\sqrt{2}\,e^t$로 변하는 만큼 부호 곡률이 $e^{-t}/\sqrt{2}$로 변해 곱이 늘 $1$이기 때문이다.
:::

:::exercise[극좌표로 주어진 곡선의 부호 곡률]
$r : \mathbb{R} \to \mathbb{R}$가 $2$번 연속미분가능하고 모든 실수 $t$에서 $r(t)^2 + r'(t)^2 > 0$이라 하자. $u(t) = (\cos t, \sin t)$로 두고, $t$에서의 값이 $\gamma(t) = r(t)\,u(t)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. $\gamma$가 $2$번 연속미분가능한 정칙 곡선이고, 모든 $t$에서
   $$
   \begin{aligned}
   \gamma'(t) &= r'(t)\,u(t) + r(t)\,Ju(t), \\
   \gamma''(t) &= \bigl(r''(t) - r(t)\bigr)u(t) \\
   &\quad + 2r'(t)\,Ju(t)
   \end{aligned}
   $$
   이며 $\lVert \gamma'(t) \rVert^2 = r(t)^2 + r'(t)^2$임을 보여라.
2. 모든 $t$에서 다음을 보여라.
   $$
   \begin{aligned}
   &k_\gamma(t) \\
   &= \frac{r(t)^2 + 2r'(t)^2 - r(t)\,r''(t)}{\bigl(r(t)^2 + r'(t)^2\bigr)^{3/2}}
   \end{aligned}
   $$
3. $r(t) = 2 + \cos t$일 때 $k_\gamma(t) = 6(1 + \cos t)/(5 + 4\cos t)^{3/2}$임을 보이고, $k_\gamma(t) = 0$인 $t$를 모두 구하라.
4. $r(t) = 1 + 2\cos t$에 2를 쓴 값이 [[examples-of-rotation-index|회전 지수의 예]]의 (6)이 적는 부호 곡률과 같음을 확인하라.
:::

:::solution
**1.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $u$는 연속미분가능하고 $u'(t) = (-\sin t, \cos t)$이며, [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (7)에 의해 이것은 $Ju(t)$이다. 같은 계산으로 $(Ju)'(t) = (-\cos t, -\sin t) = -u(t)$이다. 같은 항목에 의해 $\cos$, $\sin$은 무한 번 미분가능하므로 $u$, $Ju$는 모든 $k$에서 $k$번 연속미분가능하다. [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i)에 의해 $\gamma = ru$는 $2$번 연속미분가능하고, (2)의 (iv)의 곱의 법칙에 의해
$$
\begin{aligned}
\gamma' &= r'u + rJu, \\
\gamma'' &= r''u + r'Ju + r'Ju - ru
\end{aligned}
$$
이므로 문제의 식이 나온다. ℝ² 와 ℂ 의 (6)의 (i)에 의해 $u(t), Ju(t)$는 정규직교 기저이므로, (6)의 (ii)에 의해 $\lVert \gamma'(t) \rVert^2 = r'(t)^2 + r(t)^2 > 0$이다. 따라서 $\gamma$는 정칙 곡선이다.

**2.** [[signed-curvature|부호 곡률]]의 (2)의 (i)에 의해 분자는 $\langle J\gamma', \gamma'' \rangle$이다. ℝ² 와 ℂ 의 (5)의 (i), (iii)에 의해 $J\gamma' = r'Ju + rJJu = r'Ju - ru$이고, $u, Ju$가 정규직교이므로
$$
\begin{aligned}
\langle J\gamma', \gamma'' \rangle &= -r(r'' - r) + r' \cdot 2r' \\
&= r^2 + 2r'^2 - rr''
\end{aligned}
$$
이다. 분모는 1에 의해 $(r^2 + r'^2)^{3/2}$이다.

**3.** $r' = -\sin t$, $r'' = -\cos t$이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $\sin^2 t = 1 - \cos^2 t$이므로
$$
\begin{aligned}
r^2 + r'^2 &= 4 + 4\cos t + 1 \\
&= 5 + 4\cos t, \\
r^2 + 2r'^2 - rr'' &= (2 + \cos t)^2 \\
&\quad + 2\sin^2 t \\
&\quad + (2 + \cos t)\cos t \\
&= 6 + 6\cos t
\end{aligned}
$$
이다. 같은 항목의 (4)에 의해 $\cos t \ge -1$이므로 $5 + 4\cos t \ge 1 > 0$이어서 문제의 가정이 성립하고, 2에 의해 $k_\gamma(t) = 6(1 + \cos t)/(5 + 4\cos t)^{3/2}$이다. 이 값은 늘 $0$ 이상이고, $0$인 것은 정확히 $\cos t = -1$일 때이다. 코사인과 사인의 (6)에 의해 이것은 $\exp(it) = -1 = \exp(i\pi)$와 같고([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)), 주기성의 (3′)에 의해 정확히 $t - \pi \in 2\pi\mathbb{Z}$일 때이다. 곧 $k_\gamma(t) = 0$인 $t$는 $\pi$의 홀수배 전체이다.

**4.** $r = 1 + 2\cos t$이면 $r' = -2\sin t$, $r'' = -2\cos t$이고
$$
\begin{aligned}
r^2 + r'^2 &= 1 + 4\cos t + 4 \\
&= 5 + 4\cos t, \\
r^2 + 2r'^2 - rr'' &= 1 + 4\cos t \\
&\quad + 4\cos^2 t + 8\sin^2 t \\
&\quad + 2\cos t + 4\cos^2 t \\
&= 9 + 6\cos t
\end{aligned}
$$
이다. $5 + 4\cos t > 0$인지는 따로 보아야 한다. [[examples-of-rotation-index|회전 지수의 예]]의 (6)에 의해 이 곡선은 정칙 곡선이므로 1에 의해 $r^2 + r'^2 = \lVert \gamma' \rVert^2 > 0$이다. 따라서 2가 $k_\gamma(t) = (9 + 6\cos t)/(5 + 4\cos t)^{3/2}$를 주고, 같은 (6)의 값과 같다.
:::

:::exercise[부호 곡률이 홀함수인 단위 속력 곡선]
$\beta : \mathbb{R} \to \mathbb{R}^2$가 $2$번 연속미분가능한 단위 속력 곡선이고 모든 실수 $s$에서 $k_\beta(-s) = -k_\beta(s)$라 하자.

1. 모든 실수 $s$에서 $\beta(-s) = 2\beta(0) - \beta(s)$임을 보여라. 곧 $\beta$의 상은 점 $\beta(0)$에 대하여 점대칭이다.
2. 부호 곡률이 $s^3$인 $2$번 연속미분가능한 단위 속력 곡선 $\mathbb{R} \to \mathbb{R}^2$가 있음을 보이고, 그런 곡선 $\beta$마다 $\beta(1) + \beta(-1) = 2\beta(0)$임을 보여라.
:::

:::solution
**1.** $s$에서의 값이 $\eta(s) = 2\beta(0) - \beta(-s)$인 곡선 $\eta : \mathbb{R} \to \mathbb{R}^2$를 둔다. $h(s) = -s$로 두면 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (3)에 의해 $\beta \circ h$는 $2$번 연속미분가능하고 $(\beta \circ h)'(s) = -\beta'(-s)$이며, 같은 번호를 $\beta'$에 쓰면 $s$에서의 값이 $\beta'(-s)$인 곡선의 도함수는 $-\beta''(-s)$이다. 같은 항목의 (2)의 (i), (iv)에 의해 $\eta$는 $2$번 연속미분가능하고
$$
\begin{aligned}
\eta'(s) &= \beta'(-s), \\
\eta''(s) &= -\beta''(-s)
\end{aligned}
$$
이다. 따라서 $\lVert \eta'(s) \rVert = 1$이어서 $\eta$는 단위 속력 곡선이고 정칙 곡선이다. [[signed-curvature|부호 곡률]]의 정의의 분자는 두 열에 대해 선형이므로
$$
\begin{aligned}
k_\eta(s) &= \eta_1'(s)\eta_2''(s) \\
&\quad - \eta_2'(s)\eta_1''(s) \\
&= -\beta_1'(-s)\beta_2''(-s) \\
&\quad + \beta_2'(-s)\beta_1''(-s) \\
&= -k_\beta(-s) = k_\beta(s)
\end{aligned}
$$
이다(분모는 $1$이다). 또 $\eta(0) = \beta(0)$이고, [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (3)의 (i)에 의해 $\mathbf{t}_\eta(0) = \eta'(0) = \beta'(0) = \mathbf{t}_\beta(0)$이다. 두 곡선의 속력은 늘 $1$로 같으므로 [[fundamental-theorem-of-plane-curves|평면 곡선의 기본정리]]의 (2)의 (i)에 의해 $\eta = \beta$이다. 곧 $2\beta(0) - \beta(-s) = \beta(s)$이다.

**2.** $\rho(s) = s^3$은 연속함수이므로 평면 곡선의 기본정리의 (4)에 의해 부호 곡률이 $\rho$인 $2$번 연속미분가능한 단위 속력 곡선이 있다. $(-s)^3 = -s^3$이므로 그런 곡선 $\beta$는 1의 가정을 만족하고, 1을 $s = 1$에 쓰면 $\beta(-1) = 2\beta(0) - \beta(1)$이다.
:::

:::exercise[두 원 운동을 더한 곡선의 회전 지수]
$c$가 양수이고 $c \ne 1/3$이라 하자. $\gamma : \mathbb{R} \to \mathbb{R}^2$를 모든 실수 $t$에서 $\varpi(\gamma(t)) = \exp(it) + c\exp(3it)$인 곡선으로 둔다.

1. $\gamma$가 연속미분가능한 $2\pi$-주기 곡선이고 모든 $t$에서
   $$
   \begin{aligned}
   &\varpi(\gamma'(t)) \\
   &= i\exp(it)\bigl(1 + 3c\exp(2it)\bigr)
   \end{aligned}
   $$
   임을 보여라.
2. $0 < c < 1/3$이면 $\gamma$는 정칙 곡선이고 주기 $2\pi$에 대한 회전 지수가 $1$임을 보여라.
3. $c > 1/3$이면 $\gamma$는 정칙 곡선이고 주기 $2\pi$에 대한 회전 지수가 $3$임을 보여라.
4. $c = 1/3$이면 같은 식으로 정한 곡선이 정칙 곡선이 아님을 보여라.
:::

:::solution
**1.** [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (1)에 의해 $\varpi$는 전단사이므로 그런 $\gamma$가 하나 있다. [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8), (4)에 의해 $z(t) = \exp(it) + c\exp(3it)$는 연속미분가능하고 $z'(t) = i\exp(it) + 3ic\exp(3it)$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $\exp(3it) = \exp(it)\exp(2it)$이므로 $z'(t)$는 문제의 식과 같다. ℝ² 와 ℂ 의 (8)의 (i)에 의해 $\gamma$는 연속미분가능하고 $\varpi(\gamma'(t)) = z'(t)$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\exp(i(t + 2\pi)) = \exp(it)$이고 $\exp(3i(t + 2\pi)) = \exp(i(3t + 6\pi)) = \exp(3it)$이므로 $z(t + 2\pi) = z(t)$이고, $\varpi$가 단사이므로 $\gamma(t + 2\pi) = \gamma(t)$이다.

**2.** 주기성의 (1)에 의해 $i = \exp(i\pi/2)$이므로 덧셈 법칙의 (1)에 의해
$$
\varpi(\gamma'(t)) = \exp\Bigl(i\Bigl(t + \frac{\pi}{2}\Bigr)\Bigr)\,w(t)
$$
이다. 여기서 $w(t) = 1 + 3c\exp(2it)$이다. $w$는 연속이고 1과 같은 이유로 $w(t + 2\pi) = w(t)$이며, [[cosine-and-sine|코사인과 사인]]의 (1), (4)에 의해
$$
\begin{aligned}
\operatorname{Re} w(t) &= 1 + 3c\cos(2t) \\
&\ge 1 - 3c > 0
\end{aligned}
$$
이다. 특히 $w(t) \ne 0$이고 $\exp$의 값은 $0$이 아니므로(덧셈 법칙의 (2)) $\varpi(\gamma'(t)) \ne 0$이어서 $\gamma'(t) \ne 0_{\mathbb{R}^2}$이다. 곧 $\gamma$는 정칙 곡선이다. [[examples-of-rotation-index|회전 지수의 예]]의 (1)을 $L = 2\pi$, $m = 1$, $\alpha = \pi/2$에 쓰면 회전 지수는 $1$이다.

**3.** 덧셈 법칙의 (1), (2)에 의해 $1 = \exp(2it)\exp(-2it)$이므로
$$
\begin{aligned}
&\varpi(\gamma'(t)) \\
&\quad = i\exp(3it)\bigl(\exp(-2it) + 3c\bigr) \\
&\quad = \exp\Bigl(i\Bigl(3t + \frac{\pi}{2}\Bigr)\Bigr)\,\tilde w(t)
\end{aligned}
$$
이다. 여기서 $\tilde w(t) = 3c + \exp(-2it)$는 연속이고 $2\pi$-주기이며, 코사인과 사인의 (1), (3), (4)에 의해 $\operatorname{Re}\tilde w(t) = 3c + \cos(2t) \ge 3c - 1 > 0$이다. 2와 같이 $\gamma$는 정칙 곡선이고, 회전 지수의 예의 (1)을 $m = 3$에 쓰면 회전 지수는 $3$이다($2\pi \cdot 3t/(2\pi) = 3t$).

**4.** $c = 1/3$이면 1의 계산은 그대로이고 $t = \pi/2$에서 주기성의 (1)에 의해 $\exp(2it) = \exp(i\pi) = -1$이므로 $1 + 3c\exp(2it) = 0$이다. 따라서 $\gamma'(\pi/2) = 0_{\mathbb{R}^2}$이어서 정칙 곡선이 아니다. $c$가 $1/3$을 지날 때 회전 지수가 $1$에서 $3$으로 뛰는 자리에서 곡선이 정칙이기를 멈춘다.
:::

:::exercise[부호 곡률이 주기함수인데 닫히지 않는 곡선]
$\beta : \mathbb{R} \to \mathbb{R}^2$가 $2$번 연속미분가능한 단위 속력 곡선이고 모든 실수 $s$에서 $k_\beta(s) = \cos s$라 하자([[fundamental-theorem-of-plane-curves|평면 곡선의 기본정리]]의 (4)에 의해 이런 곡선이 있다).

1. $\theta$가 $\beta$의 각 함수이면 모든 $s$에서 $\theta(s) = \theta(0) + \sin s$임을 보여라.
2. $v = (\cos\theta(0), \sin\theta(0))$로 두자. 모든 $s$에서 $\langle \beta'(s), v \rangle > 0$임을 보이고, 어떤 양수 $L$에 대해서도 $\beta$가 $L$-주기 곡선이 아님을 보여라.
3. $k_\beta$가 $2\pi$-주기 함수이고 $\int_0^{2\pi} k_\beta = 0$임을 확인하라. 2와 견주어, 이 두 성질에서 무엇을 결론지을 수 없는지 말하라.
:::

:::solution
**1.** [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 (2)의 (i)에 의해 $\beta$의 각 함수가 있다. 단위 속력이므로 같은 항목의 (4)의 (iii)에 의해
$$
\begin{aligned}
\theta(s) &= \theta(0) + \int_0^s \cos \\
&= \theta(0) + \sin s - \sin 0
\end{aligned}
$$
이다. 마지막 등식은 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)($\sin' = \cos$)과 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)이고, [[cosine-and-sine|코사인과 사인]]의 (2)에 의해 $\sin 0 = 0$이다.

**2.** 각 함수의 (5)를 $\alpha = \theta(0)$, $w = v$에 쓰면, $\lVert \beta'(s) \rVert = 1$이므로 1에 의해
$$
\begin{aligned}
\langle \beta'(s), v \rangle &= \cos\bigl(\theta(s) - \theta(0)\bigr) \\
&= \cos(\sin s)
\end{aligned}
$$
이다. 코사인과 사인의 (4)에 의해 $|\sin s| \le 1$이고 [[definition-of-pi|원주율]]의 (4)에 의해 $1 < \pi/2$이므로, 원주율의 (2)의 (iii)에 의해 $\cos(\sin s) > 0$이다.

$f(s) = \langle \beta(s), v \rangle$로 두면 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (ii), (iv)에 의해 $f$는 미분가능하고 $f'(s) = \langle \beta'(s), v \rangle > 0$이다(상수 곡선의 도함수는 $0_{\mathbb{R}^2}$이다). [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $f$는 순증가이다. $L > 0$이고 $\beta$가 $L$-주기 곡선이면 $\beta(L) = \beta(0)$이어서 $f(L) = f(0)$인데, $0 < L$이므로 $f(0) < f(L)$이어야 한다. 모순이므로 $\beta$는 어떤 양수 $L$에 대해서도 $L$-주기 곡선이 아니다.

**3.** [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\cos(s + 2\pi) = \cos s$이고, 1의 계산과 같이 $\int_0^{2\pi}\cos = \sin(2\pi) - \sin 0 = 0$이다(주기성의 (5)에 의해 $\sin(2\pi) = 0$).

$\beta$가 주기 곡선이라면 [[rotation-index|회전 지수]]의 (4)는 한 주기의 적분이 $2\pi$의 정수배여야 한다고 말한다. 여기서는 그 적분이 $0 = 2\pi \cdot 0$이어서 이 필요조건이 성립한다. 그런데도 2에 의해 $\beta$는 닫히지 않는다. 곧 "부호 곡률이 $2\pi$-주기이고 한 주기의 적분이 $2\pi$의 정수배이다"에서 곡선이 주기 곡선이라는 결론은 나오지 않는다. 곡선이 닫히는지는 접벡터를 적분한 $\beta(s + 2\pi) - \beta(s)$가 $0_{\mathbb{R}^2}$인지에 달려 있는데, 부호 곡률의 적분은 접벡터의 각이 처음으로 돌아오는지만 알려 준다.
:::
