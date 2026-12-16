---
written_by: Claude
status: reviewed
sources:
  - ref: deturck-four-vertex-theorem
    loc: "I. Why is the Four Vertex Theorem true?, 1. A simple construction, p.2–3 — 문제 '부호 곡률이 1 + ½cos s 인 곡선이 닫히는지 묻기'는 출처가 부호 곡률이 최솟값과 최댓값을 하나씩만 갖는 단순 닫힌 볼록 곡선을 원호를 이어 만들려다 곡선이 닫히지 않는 것을 보이는 것과 같은 발상이다. 출처는 원호를 이어 그림으로 보이고, 이 문제는 네 꼭짓점 정리로 푼다."
added: 2026-12-16
---

:::exercise[볼록한 리마송의 강볼록성과 꼭짓점]
$t$에서의 값이 $\gamma(t) = (3 + \cos t)(\cos t, \sin t)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. 모든 $t$에서 $\varpi(\gamma(t)) = \tfrac{1}{2} + 3\exp(it) + \tfrac{1}{2}\exp(2it)$임을 보이고, $\gamma$가 모든 $k$에서 $k$번 연속미분가능한 $2\pi$-주기 정칙 곡선이며 주기 $2\pi$에 대한 회전 지수가 $1$임을 보여라.
2. 모든 $t$에서 다음을 보이고, $\gamma$가 강볼록 $2\pi$-주기 곡선임을 보여라.
   $$
   k_\gamma(t) = \frac{11 + 9\cos t}{(10 + 6\cos t)^{3/2}}
   $$
3. $0 \le t < 2\pi$인 꼭짓점 $t$를 모두 구하라. 몇 개인가?
:::

:::solution
**1.** [[cosine-and-sine|코사인과 사인]]의 (1)과 [[complex-conjugate|켤레복소수]]의 (3), [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $\cos t = \tfrac{1}{2}\bigl(\exp(it) + \exp(-it)\bigr)$이다. [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (2), (7)에 의해 $\varpi(\gamma(t)) = (3 + \cos t)\exp(it)$이고, 덧셈 법칙의 (1), (2)로 전개하면 문제의 식이 나온다. 이 식을 $z(t)$라 하자.

[[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8), (4)에 의해 $z$는 연속미분가능하고
$$
\begin{aligned}
z'(t) &= 3i\exp(it) + i\exp(2it) \\
&= i\exp(it)\bigl(3 + \exp(it)\bigr), \\
z''(t) &= -3\exp(it) - 2\exp(2it) \\
&= -\exp(it)\bigl(3 + 2\exp(it)\bigr)
\end{aligned}
$$
이다. 도함수도 같은 꼴(상수와 $\exp(int)$의 상수배의 합)이므로 이것을 되풀이하면, ℝ² 와 ℂ 의 (8)의 (i)과 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (1)의 (ii)에 의해 $\gamma$는 모든 $k$에서 $k$번 연속미분가능하다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $z(t + 2\pi) = z(t)$이므로 $\gamma$는 $2\pi$-주기이다.

주기성의 (1)에 의해 $i = \exp(i\pi/2)$이므로 $z'(t) = \exp\bigl(i(t + \pi/2)\bigr)w(t)$이고, 여기서 $w(t) = 3 + \exp(it)$는 연속이고 $2\pi$-주기이며 $\operatorname{Re} w(t) = 3 + \cos t \ge 2 > 0$이다(코사인과 사인의 (4)). 따라서 $z'(t) \ne 0$이어서 $\gamma$는 정칙 곡선이고, [[examples-of-rotation-index|회전 지수의 예]]의 (1)을 $m = 1$, $\alpha = \pi/2$에 쓰면 회전 지수는 $1$이다.

**2.** [[signed-curvature|부호 곡률]]의 정의의 분자는 ℝ² 와 ℂ 의 (4)에 의해 $\operatorname{Im}\bigl(\overline{z'(t)}\,z''(t)\bigr)$이다. 켤레복소수의 (2)와 덧셈 법칙의 (5)에 의해
$$
\begin{aligned}
\overline{z'(t)}\,z''(t) &= i\bigl(3 + e^{-it}\bigr)\bigl(3 + 2e^{it}\bigr) \\
&= i\bigl(11 + 6e^{it} + 3e^{-it}\bigr)
\end{aligned}
$$
이다(여기서 $e^{\pm it}$는 $\exp(\pm it)$을 줄여 쓴 것이다). 그 허수부는 $11 + 9\cos t$이다. 분모는 $|z'(t)|^3 = |3 + e^{it}|^3$이고 [[modulus-of-complex-number|복소수의 절댓값]]의 (1), (3)과 코사인과 사인의 (4)에 의해 $|3 + e^{it}|^2 = (3 + \cos t)^2 + \sin^2 t = 10 + 6\cos t$이다. 따라서 문제의 식이 나온다. $11 + 9\cos t \ge 2 > 0$이므로 모든 $t$에서 $k_\gamma(t) > 0$이고, 1과 함께 [[strictly-convex-periodic-curve|강볼록 주기 곡선]]의 정의의 (i), (ii)가 성립한다.

**3.** $N(t) = 11 + 9\cos t$, $D(t) = 10 + 6\cos t$라 하자. 부호 곡률의 (3)에 의해 $k_\gamma$는 연속미분가능하고, $k_\gamma > 0$이므로 $k_\gamma'(t) = 0$인 것은 정확히 $(k_\gamma^2)'(t) = 2k_\gamma(t)k_\gamma'(t) = 0$일 때이다. $k_\gamma^2 = N^2/D^3$이고 $N' = -9\sin t$, $D' = -6\sin t$이므로 몫의 미분법으로
$$
\begin{aligned}
(k_\gamma^2)' &= \frac{N\,(2N'D - 3ND')}{D^4} \\
&= \frac{18\,N(t)\sin t\,(1 + 3\cos t)}{D(t)^4}
\end{aligned}
$$
이다($2N'D - 3ND' = 18\sin t\,(-(10 + 6\cos t) + (11 + 9\cos t))$). $N > 0$이므로 [[vertex-of-a-curve|곡선의 꼭짓점]]의 정의에 의해 $t$가 꼭짓점인 것은 정확히 $\sin t = 0$이거나 $\cos t = -\tfrac{1}{3}$일 때이다.

$0 \le t < 2\pi$에서 $\sin t = 0$인 것은 주기성의 (5)에 의해 $t = 0, \pi$이다.

$\cos t = -\tfrac{1}{3}$을 보자. [[definition-of-pi|원주율]]의 (1)에 의해 $\cos(\pi/2) = 0$이고 주기성의 (1)에 의해 $\cos\pi = -1$이므로 [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $\cos t_1 = -\tfrac{1}{3}$인 $t_1 \in (\pi/2, \pi)$가 있다. $(0, \pi)$에서 $\sin$은 $0$이 되지 않고(주기성의 (5)) $\sin(\pi/2) = 1 > 0$이므로, 사잇값 정리에 의해 $(0, \pi)$의 모든 점에서 $\sin > 0$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $\cos' = -\sin < 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\cos$는 $(0, \pi)$에서 순감소이고, $(0, \pi)$의 해는 $t_1$뿐이다. 코사인과 사인의 (3)과 주기성의 (4)에 의해 $\cos(2\pi - t) = \cos t$이고 $t$를 $2\pi - t$로 보내는 함수는 $(\pi, 2\pi)$에서 $(0, \pi)$로 가는 전단사이므로 $(\pi, 2\pi)$의 해는 $2\pi - t_1$뿐이다. $\cos 0 = 1$, $\cos\pi = -1$은 $-\tfrac{1}{3}$이 아니다.

따라서 $[0, 2\pi)$의 꼭짓점은 $0$, $t_1$, $\pi$, $2\pi - t_1$의 정확히 넷이다($t_1 \approx 1.911$). [[four-vertex-theorem-for-strictly-convex-curves|강볼록 곡선의 네 꼭짓점 정리]]의 (3)이 말하는 최소 개수와 같다. 네 꼭짓점에서의 값은 $k_\gamma(0) = 20/16^{3/2} = \tfrac{5}{16}$, $k_\gamma(\pi) = 2/4^{3/2} = \tfrac{1}{4}$, $k_\gamma(t_1) = k_\gamma(2\pi - t_1) = 8/8^{3/2} = 1/(2\sqrt{2})$이다.
:::

:::exercise[강볼록 곡선의 평행한 두 접선]
$L$이 양수이고 $\gamma : \mathbb{R} \to \mathbb{R}^2$가 강볼록 $L$-주기 곡선이며, $a$가 실수이고 $v \in \mathbb{R}^2$가 $\lVert v \rVert = 1$이라 하자.

1. $\mathbf{t}_\gamma(t_+) = v$인 $t_+ \in [a, a + L)$와 $\mathbf{t}_\gamma(t_-) = -v$인 $t_- \in [a, a + L)$가 각각 정확히 하나 있음을 보여라.
2. $w = Jv$라 하자. 두 수 $\langle \gamma(t_+), w \rangle$와 $\langle \gamma(t_-), w \rangle$는 서로 다르고, 모든 실수 $t$에서 $\langle \gamma(t), w \rangle$가 두 수 사이에 있음을 보여라. 곧 $\gamma(t_\pm)$에서의 두 접선은 서로 다른 평행한 직선이고 곡선은 그 사이에 있다.
:::

:::solution
**1.** [[strictly-convex-periodic-curve|강볼록 주기 곡선]]의 (1)의 (ii)를 $v$와 $-v$에 쓰면 된다. $v \ne -v$이므로 $t_+ \ne t_-$이다.

**2.** [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (5)의 (iv)에 의해 $\lVert w \rVert = 1$이고, (5)의 (iii)에 의해 $Jw = J(Jv) = -v$이다. 강볼록 주기 곡선의 (2)의 (ii)에 의해 $h_w'(t) = 0$인 것은 정확히 $\mathbf{t}_\gamma(t) = -v$이거나 $\mathbf{t}_\gamma(t) = v$일 때이므로, $[a, a + L)$에서 $h_w'$이 $0$인 점은 1에 의해 정확히 $t_+$와 $t_-$이다.

(2)의 (iii)에 의해 $[a, a + L)$에 $h_w$의 최솟값을 갖는 점 $s$와 최댓값을 갖는 점 $u$가 있고, $h_w'$이 $0$인 점은 $s$와 $u$뿐이며 $h_w(s) < h_w(u)$이다. 따라서 $\{s, u\} = \{t_+, t_-\}$이고, $h_w(t_+) = \langle \gamma(t_+), w \rangle$와 $h_w(t_-)$는 $h_w$의 최솟값과 최댓값을 하나씩 맡는다. 두 값은 서로 다르고, 모든 $t$에서 $h_w(s) \le h_w(t) \le h_w(u)$이다.

$\gamma(t_\pm)$에서의 접선은 방향이 $\pm v$이므로 $w = Jv$에 수직이고, $\{x : \langle x, w \rangle = h_w(t_\pm)\}$이다. 두 값이 다르므로 두 접선은 서로 다른 평행한 직선이다.
:::

:::exercise[강볼록 곡선이 놓인 접선의 쪽]
$L$이 양수이고 $\gamma : \mathbb{R} \to \mathbb{R}^2$가 강볼록 $L$-주기 곡선이며 $s$가 실수라 하자. $f(t) = \langle \gamma(t) - \gamma(s),\ J\mathbf{t}_\gamma(s) \rangle$로 정한 $f : \mathbb{R} \to \mathbb{R}$를 생각한다.

1. $f(s) = f'(s) = 0$이고 $f''(s) = \lVert \gamma'(s) \rVert^2 k_\gamma(s) > 0$임을 보여라.
2. $f(t) > 0$인 $t$가 있음을 보이고, 모든 실수 $t$에서 $f(t) \ge 0$이며 $f(t) = 0$인 것은 정확히 $t - s \in L\mathbb{Z}$일 때임을 보여라.
3. $p \in \mathbb{R}^2$, $r > 0$일 때 원 곡선 $\tilde{c}_{p,r}$에서 $J\mathbf{t}(s)$가 $\gamma(s)$에서 중심 $p$를 향하는 단위벡터임을 확인하라.
:::

:::solution
**1.** $f(s) = 0$은 바로 나온다. $J\mathbf{t}_\gamma(s)$는 상수 벡터이므로 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (ii), (iv)에 의해 $f$는 $2$번 연속미분가능하고 $f'(t) = \langle \gamma'(t), J\mathbf{t}_\gamma(s) \rangle$, $f''(t) = \langle \gamma''(t), J\mathbf{t}_\gamma(s) \rangle$이다. [[regular-curve|정칙 곡선과 단위 접벡터]]의 (1)의 (i)과 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (5)의 (iv)($\langle Jx, x \rangle = 0$)에 의해 $f'(s) = \lVert \gamma'(s) \rVert\,\langle \mathbf{t}_\gamma(s), J\mathbf{t}_\gamma(s) \rangle = 0$이다. [[signed-curvature|부호 곡률]]의 (2)의 (i)에 의해 $f''(s) = \lVert \gamma'(s) \rVert^2 k_\gamma(s)$이고, 강볼록이므로 이것은 양수이다.

**2.** $f''$은 $s$에서 연속이고 $f''(s) > 0$이므로 [[continuous-function]]의 (7)에 의해 양수 $\delta$가 있어 $|x - s| < \delta$인 모든 $x$에서 $f''(x) > 0$이다. $t = s + \delta/2$로 두자. [[mean-value-theorem|평균값 정리]]에 의해 $f(t) - f(s) = f'(\xi)(t - s)$인 $\xi \in (s, t)$가 있고, 다시 평균값 정리에 의해 $f'(\xi) - f'(s) = f''(\eta)(\xi - s)$인 $\eta \in (s, \xi)$가 있다. $|\eta - s| < \delta$이므로 $f''(\eta) > 0$이고, 1에 의해 $f'(\xi) > 0$, $f(t) > 0$이다.

[[strictly-convex-periodic-curve|강볼록 주기 곡선]]의 (4)에 의해 "모든 $t$에서 $f(t) \ge 0$"과 "모든 $t$에서 $f(t) \le 0$" 가운데 하나가 성립하는데, $f(t) > 0$인 $t$가 있으므로 앞의 것이다. $f(t) = 0$인 것이 정확히 $t - s \in L\mathbb{Z}$일 때라는 것도 같은 (4)이다. 곧 곡선은 늘 접선의 $J\mathbf{t}_\gamma(s)$ 쪽, 진행 방향의 왼쪽에 있다.

**3.** [[regular-curve|정칙 곡선과 단위 접벡터]]의 (4)의 (ii)에 의해 $\mathbf{t}(s) = (-\sin s, \cos s)$이고, ℝ² 와 ℂ 의 (5)의 (i)에 의해 $J\mathbf{t}(s) = (-\cos s, -\sin s)$이다. [[circle-curve|원 곡선]]의 정의에 의해 $\tilde{c}_{p,r}(s) = p + r(\cos s, \sin s)$이므로 $p - \tilde{c}_{p,r}(s) = rJ\mathbf{t}(s)$이다. 곧 $J\mathbf{t}(s)$는 중심을 향하고, 2가 말하는 대로 원은 각 접선의 중심 쪽에 있다.
:::

:::exercise[부호 곡률이 1 + ½cos s 인 곡선이 닫히는지 묻기]
$\beta : \mathbb{R} \to \mathbb{R}^2$가 $3$번 연속미분가능한 단위 속력 곡선이고 모든 실수 $s$에서 $k_\beta(s) = 1 + \tfrac{1}{2}\cos s$라 하자([[fundamental-theorem-of-plane-curves|평면 곡선의 기본정리]]의 (1)의 (v)에 의해 이런 곡선이 있다).

1. $\theta$가 $\beta$의 각 함수이면 모든 $s$에서 $\theta(s) = \theta(0) + s + \tfrac{1}{2}\sin s$이고 $\theta(s + 2\pi) = \theta(s) + 2\pi$임을 보여라.
2. $C = \beta(2\pi) - \beta(0)$으로 두면 모든 실수 $s$에서 $\beta(s + 2\pi) - \beta(s) = C$임을 보여라.
3. $C \ne 0_{\mathbb{R}^2}$임을 보여라.
4. $\beta$는 어떤 양수 $L$에 대해서도 $L$-주기 곡선이 아님을 보여라.
:::

:::solution
**1.** [[angle-function-of-plane-curve|평면 곡선의 각 함수]]의 (4)의 (iii)에 의해, 단위 속력이므로
$$
\begin{aligned}
\theta(s) &= \theta(0) + \int_0^s \Bigl(1 + \frac{1}{2}\cos x\Bigr)\,dx \\
&= \theta(0) + s + \frac{1}{2}\sin s
\end{aligned}
$$
이다([[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)와 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)). [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (4)에 의해 $\sin(s + 2\pi) = \sin s$이므로 $\theta(s + 2\pi) = \theta(s) + 2\pi$이다.

**2.** [[arc-length-parametrization-of-regular-curve|정칙 곡선의 호의 길이 매개화]]의 (3)의 (i)과 각 함수의 정의에 의해 $\beta'(s) = \mathbf{t}_\beta(s) = (\cos\theta(s), \sin\theta(s))$이고, 1과 주기성의 (4)에 의해 $\beta'(s + 2\pi) = \beta'(s)$이다. $g(s) = \beta(s + 2\pi) - \beta(s)$로 두면 [[k-times-continuously-differentiable-curve|k번 연속미분가능한 곡선]]의 (2)의 (i), (iv)와 (3)에 의해 $g'(s) = \beta'(s + 2\pi) - \beta'(s) = 0_{\mathbb{R}^2}$이고, 같은 항목의 (4)의 (i)에 의해 $g$는 값이 하나인 곡선이다. 곧 $g(s) = g(0) = C$이다.

**3.** $C = 0_{\mathbb{R}^2}$라 하자. 그러면 2에 의해 $\beta$는 $2\pi$-주기 곡선이고, $3$번 연속미분가능한 정칙 곡선이다. [[cosine-and-sine|코사인과 사인]]의 (4)에 의해 $k_\beta(s) \ge \tfrac{1}{2} > 0$이다. [[rotation-index|회전 지수]]의 (4)에 의해 주기 $2\pi$에 대한 회전 지수 $m$은
$$
2\pi m = \int_0^{2\pi} \Bigl(1 + \frac{1}{2}\cos s\Bigr)\,ds = 2\pi
$$
를 만족하므로($\int_0^{2\pi}\cos = \sin 2\pi - \sin 0 = 0$, 주기성의 (5)) $m = 1$이다. 따라서 $\beta$는 강볼록 $2\pi$-주기 곡선이고, [[four-vertex-theorem-for-strictly-convex-curves|강볼록 곡선의 네 꼭짓점 정리]]의 (3)에 의해 $[0, 2\pi)$에 꼭짓점이 넷 이상 있어야 한다. 그런데 $k_\beta'(s) = -\tfrac{1}{2}\sin s$이고, 주기성의 (5)에 의해 $[0, 2\pi)$에서 이것이 $0$인 곳은 $0$과 $\pi$뿐이다. 모순이므로 $C \ne 0_{\mathbb{R}^2}$이다. (각 함수를 $\theta(0) = 0$으로 잡고 수치적분하면 $C \approx (-1.522,\ 0)$이다.)

**4.** $L > 0$이고 $\beta$가 $L$-주기 곡선이라 하자. [[periodic-curve|주기 곡선]]의 (2)에 의해 $\beta'$, $\beta''$도 $L$-주기이므로 [[signed-curvature|부호 곡률]]의 정의에 의해 $k_\beta(s + L) = k_\beta(s)$, 곧 모든 $s$에서 $\cos(s + L) = \cos s$이다. 주기성의 (4)에 의해 $L \in 2\pi\mathbb{Z}$이고, $L > 0$이므로 $L = 2\pi j$인 자연수 $j$가 있다. 2를 $j$번 쓰면 $\beta(s + 2\pi j) - \beta(s) = jC$이고(귀납법), 3에 의해 이것은 $0_{\mathbb{R}^2}$가 아니다. 모순이다. 부호 곡률이 최댓값과 최솟값을 한 주기에 하나씩만 가지면, 곡선은 한 바퀴 돌 때마다 $C$만큼 밀려 나가며 닫히지 않는다.
:::

:::exercise[단순하고 회전 지수가 1 이지만 오목한 곳이 있는 리마송]
$t$에서의 값이 $\gamma(t) = \bigl(\tfrac{3}{2} + \cos t\bigr)(\cos t, \sin t)$인 곡선 $\gamma : \mathbb{R} \to \mathbb{R}^2$를 생각한다.

1. $\gamma$가 $2$번 연속미분가능한 단순 $2\pi$-주기 정칙 곡선이고 주기 $2\pi$에 대한 회전 지수가 $1$임을 보여라.
2. $k_\gamma(\pi) < 0$임을 보이고, $\gamma$가 강볼록 $2\pi$-주기 곡선이 아님을 보여라.
3. $w = (1, 0)$ 방향의 높이 함수 $h_w(t) = \langle \gamma(t), w \rangle$에 대하여 $h_w'(t) = 0$인 $t \in [0, 2\pi)$가 셋 이상임을 보여라. [[strictly-convex-periodic-curve|강볼록 주기 곡선]]의 (2)의 어느 결론이 이 곡선에서 성립하지 않는가?
:::

:::solution
**1.** 앞의 볼록한 리마송 문제와 같이 $\cos t = \tfrac{1}{2}(\exp(it) + \exp(-it))$를 쓰면 $z(t) = \varpi(\gamma(t)) = \bigl(\tfrac{3}{2} + \cos t\bigr)\exp(it) = \tfrac{1}{2} + \tfrac{3}{2}\exp(it) + \tfrac{1}{2}\exp(2it)$이고, [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8), (4)에 의해
$$
\begin{aligned}
z'(t) &= i\exp(it)\Bigl(\frac{3}{2} + \exp(it)\Bigr), \\
z''(t) &= -\exp(it)\Bigl(\frac{3}{2} + 2\exp(it)\Bigr)
\end{aligned}
$$
이다. 그 문제와 같은 이유로 $\gamma$는 $2$번 연속미분가능한 $2\pi$-주기 곡선이다. $\operatorname{Re}\bigl(\tfrac{3}{2} + \exp(it)\bigr) = \tfrac{3}{2} + \cos t \ge \tfrac{1}{2} > 0$이므로 정칙이고, [[examples-of-rotation-index|회전 지수의 예]]의 (1)을 $m = 1$, $\alpha = \pi/2$에 쓰면 회전 지수는 $1$이다.

단순성: $0 \le s < t < 2\pi$이고 $\gamma(s) = \gamma(t)$라 하자. $\tfrac{3}{2} + \cos x \ge \tfrac{1}{2} > 0$이고 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $|\exp(ix)| = 1$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해 $|z(x)| = \tfrac{3}{2} + \cos x$이다. $z(s) = z(t)$에서 절댓값을 비교하면 $\tfrac{3}{2} + \cos s = \tfrac{3}{2} + \cos t$이고, 이 양수로 나누면 $\exp(is) = \exp(it)$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3′)에 의해 $t - s \in 2\pi\mathbb{Z}$인데 $0 < t - s < 2\pi$이므로 모순이다.

**2.** [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 (4)에 의해 [[signed-curvature|부호 곡률]]의 분자는 $\operatorname{Im}\bigl(\overline{z'}\,z''\bigr)$이다. 주기성의 (1)에 의해 $\exp(i\pi) = -1$이므로
$$
\begin{aligned}
z'(\pi) &= -i\Bigl(\frac{3}{2} - 1\Bigr) = -\frac{i}{2}, \\
z''(\pi) &= \frac{3}{2} - 2 = -\frac{1}{2}
\end{aligned}
$$
이고 $\overline{z'(\pi)}\,z''(\pi) = \tfrac{i}{2} \cdot \bigl(-\tfrac{1}{2}\bigr) = -\tfrac{i}{4}$이다. 분자가 $-\tfrac{1}{4}$이고 분모 $|z'(\pi)|^3 = \tfrac{1}{8}$은 양수이므로 $k_\gamma(\pi) = -2 < 0$이다. 강볼록 주기 곡선의 정의의 (i)이 성립하지 않으므로 강볼록 $2\pi$-주기 곡선이 아니다.

**3.** ℝ² 와 ℂ 의 (1)에 의해 $h_w(t) = \operatorname{Re} z(t) = \tfrac{1}{2} + \tfrac{3}{2}\cos t + \tfrac{1}{2}\cos 2t$이고, [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)($\sin 2t = 2\sin t\cos t$)에 의해
$$
h_w'(t) = -\sin t\,\Bigl(\frac{3}{2} + 2\cos t\Bigr)
$$
이다. $t = 0$과 $t = \pi$에서 $\sin t = 0$이므로 $h_w'(t) = 0$이다. 또 $\tfrac{3}{2} + 2\cos t$는 $t = \pi/2$에서 $\tfrac{3}{2} > 0$, $t = \pi$에서 $-\tfrac{1}{2} < 0$이므로([[definition-of-pi|원주율]]의 (1)) [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $\tfrac{3}{2} + 2\cos t_1 = 0$인 $t_1 \in (\pi/2, \pi)$가 있다. 곧 $0$, $t_1$, $\pi$는 $[0, 2\pi)$의 서로 다른 세 점이고 $h_w'$이 모두 $0$이다($2\pi - t_1$도 그렇다).

강볼록 주기 곡선이라면 그 (2)의 (ii)에 의해 $[0, 2\pi)$에서 $h_w'$이 $0$인 점은 정확히 둘이어야 한다. 이 곡선에서는 그 결론이 성립하지 않는다. 단순하고 회전 지수가 $1$이어도 부호 곡률이 음수인 곳이 있으면, 곡선이 오목하게 들어간 곳에서 같은 방향의 접선이 더 생긴다.
:::
