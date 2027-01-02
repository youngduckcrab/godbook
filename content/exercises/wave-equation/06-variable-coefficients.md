---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[멀리 갈수록 빨라지는 매질]
$J = \mathbb{R}$, $\rho = 1$, $p(x) = (1 + x^2)^a$이고 $a$는 실수이다. $q = h = 0$이고 기준점은 $x_0 = 0$이다.

1. $a = 1$일 때 주행 시간을 구하라. 처음 값이 $[-1, 1]$ 밖에서 $0$이면 시각 $t$의 해는 어떤 구간 밖에서 $0$인가?
2. $a = 2$일 때 원점에서 난 소식은 시각 $\frac{\pi}{2}$가 되기 전에 직선의 모든 점에 닿음을 보여라.
3. [[wave-equation-with-variable-coefficients|계수가 변하는 1차원 파동방정식]]의 (3)의 (ii)로 "처음 값이 해를 하나로 정한다"고 말할 수 있는 $a$를 모두 구하라.
:::

:::solution
전파 속도는 $c(x) = (1 + x^2)^{a/2}$이다.

**1.** $\sinh$의 도함수는 $\cosh = \sqrt{1 + (\sinh)^2}$이고 $\sinh : \mathbb{R} \to \mathbb{R}$는 전단사이다([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (2), (4), (6)). $s = \sinh y$로 바꾸면
$$
\tau(x) = \int_0^x \frac{ds}{\sqrt{1 + s^2}}
$$
는 $\sinh y = x$인 $y$, 곧 $\ln\bigl(x + \sqrt{1 + x^2}\bigr)$이고 $Y = \mathbb{R}$, $X = \sinh$이다. 같은 항목의 (3)의 (i)을 영함수인 해와 견주면, $\tau(x) > \tau(1) + t$이거나 $\tau(x) < -\tau(1) - t$일 때 $u(x, t) = 0$이다. $\sinh\tau(1) = 1$, $\cosh\tau(1) = \sqrt{2}$이므로 덧셈 공식에서 해는
$$
|x| \le \cosh t + \sqrt{2}\sinh t
$$
인 구간 밖에서 $0$이다. 앞머리는 지수함수처럼 빨리 달아나지만 어느 시각에나 유한한 곳에 있다.

**2.** $c(x) = 1 + x^2$이다. 원점에서 오른쪽으로 떠난 특성곡선은 $x' = 1 + x^2$, $x(0) = 0$을 만족하는 $x(t) = \frac{\sin t}{\cos t}$이고 $0 \le t < \frac{\pi}{2}$에서 정해진다. $t$가 $\frac{\pi}{2}$로 가면 한없이 커지므로 사잇값 정리에 의해 모든 $x > 0$을 $\frac{\pi}{2}$ 앞의 시각에 지난다. 왼쪽도 같다.

**3.** $Y = \mathbb{R}$인지 보면 된다. $c$가 짝함수이므로 $\int_0^\infty (1 + s^2)^{-a/2}\,ds$가 한없이 커지는지를 본다. $a \le 1$이면 $(1 + s^2)^{-a/2} \ge (1 + s^2)^{-1/2}$이고 1에서 그 적분이 한없이 커진다. $a > 1$이면 $s \ge 1$에서 $(1 + s^2)^{-a/2} \le s^{-a}$이므로 적분이 유한하다. 따라서 답은 정확히 $a \le 1$이다.

$a$가 음수이면 멀리 갈수록 느려지므로 더욱 문제가 없다. $a > 1$이면 이 정리는 아무 말도 하지 않는다. 무한히 먼 곳이 유한한 시간 안에 닿는 거리에 있어서, 거기서 무엇이 들어오는지를 처음 값이 알려 주지 못한다.
:::

:::exercise[두 매질 사이의 층과 짧은 파동]
$Z_1 = 1$, $Z_3 = 4$인 두 매질이 있다. 임피던스와 에너지의 비는 [[reflection-and-transmission-of-waves|두 매질의 경계에서의 반사와 투과]]의 것이다.

1. 두 매질을 바로 이으면 왼쪽에서 온 파동의 에너지 가운데 얼마가 되돌아가는가?
2. 사이에 $Z_2 = 2$이고 전파 속도가 $c_2$인 층을 끼운다. 진동수 $\omega_0$의 반사파가 없도록 층의 두께 $L$을 가장 얇게 정하라. 그 두께로 반사파가 없는 진동수를 모두 구하라.
3. 이번에는 층을 지나는 데 걸리는 시간 $\frac{L}{c_2}$보다 짧게 끝나는 파동을 보낸다. 층의 첫 경계와 둘째 경계를 처음으로 만날 때 되돌아가는 비율을 보고, 오른쪽 매질에 처음으로 들어가는 에너지의 몫을 구하라. 층이 없을 때와 견주어라. 이 파동에는 층이 2에서처럼 반사를 없애 주는가?
:::

:::solution
**1.** $\mathsf{r} = \frac{1 - 4}{1 + 4} = -\frac{3}{5}$이고 같은 항목의 (2)에 의해 되돌아가는 몫은 $\mathsf{r}^2 = \frac{9}{25} = 0.36$이다.

**2.** $Z_2^2 = 4 = Z_1Z_3$이고 $Z_1 \ne Z_3$이므로, 같은 항목의 (4)에서 반사파가 없는 것은 정확히 $\theta = \frac{\omega L}{c_2}$의 코사인이 $0$일 때이다. $\omega_0$에서 가장 얇은 것은 $L = \frac{\pi c_2}{2\omega_0}$이다. 이 두께이면 $\theta = \frac{\pi}{2}\cdot\frac{\omega}{\omega_0}$이므로 반사파가 없는 진동수는 정확히 $\omega_0$의 홀수배 $\omega_0, 3\omega_0, 5\omega_0, \dots$이다.

**3.** 파동이 층을 지나는 시간보다 짧으므로, 한 경계를 지나는 동안 다른 경계와 만나는 부분이 없다. 그래서 만남마다 (1)과 (2)를 따로 쓸 수 있다. 첫 경계의 반사 계수는 $\frac{1 - 2}{1 + 2} = -\frac{1}{3}$이고, 둘째 경계의 것은 $\frac{2 - 4}{2 + 4} = -\frac{1}{3}$이다. 만날 때마다 에너지의 $\frac{1}{9}$이 되돌아가고 $\frac{8}{9}$이 지나가므로, 오른쪽에 처음으로 들어가는 몫은
$$
\Bigl(\frac{8}{9}\Bigr)^2 = \frac{64}{81} \approx 0.790
$$
이다. 층이 없을 때는 $1 - \frac{9}{25} = \frac{16}{25} = 0.64$이다. 그래서 층은 짧은 파동에도 도움이 된다.

그러나 반사를 없애지는 못한다. 첫 경계에서 되돌아간 $\frac{1}{9}$은 그대로 왼쪽으로 떠난다. 2에서 반사파가 없는 까닭은 둘째 경계에서 돌아온 파동이 첫 경계에서 되돌아가는 파동과 겹쳐 지워지기 때문이다. 짧은 파동은 둘째 경계에서 돌아왔을 때 앞의 것이 이미 떠나고 없어서 지울 것이 없다. 한 진동수로 오래 이어지는 파동을 위해 만든 층이다.
:::

:::exercise[타원뿔을 따라서는 뛰지 못한다]
$n = 2$, $c = 1$이고 $U = \{(x, t) : t > 0\} \subset \mathbb{R}^3$이다. $u$는 [[jumps-across-characteristics|특이성은 특성곡면을 따라서만]]의 이계도함수만 뛰는 함수이고
$$
G(x, t) = t^2 - \frac{x_1^2}{4} - x_2^2
$$
의 영점의 집합 $\Sigma$의 양쪽에서 $\partial_t\partial_tu = \operatorname{lap}u$를 만족한다. $u$는 $U$에서 두 번 연속미분가능함을 보여라. $G$를 $t^2 - x_1^2 - x_2^2$으로 바꾸면 같은 추론이 어디서 멈추는가?
:::

:::solution
$DG = \bigl(-\frac{x_1}{2}, -2x_2, 2t\bigr)$는 $t > 0$에서 영벡터가 아니므로 같은 항목의 가정에 맞는다. $\Sigma$에서 $t^2 = \frac{x_1^2}{4} + x_2^2$이므로
$$
\begin{aligned}
&(\partial_tG)^2 - \lVert \operatorname{grad}G \rVert^2 \\
&\quad = 4t^2 - \frac{x_1^2}{4} - 4x_2^2 \\
&\quad = \frac{3}{4}x_1^2
\end{aligned}
$$
이다. (2)에 의해 $\Sigma$에서 $\alpha \cdot \frac34x_1^2 = 0$이므로 $x_1 \ne 0$인 점에서 $\alpha = 0$이다.

$x_1 = 0$인 $\Sigma$의 점 $(0, x_2, |x_2|)$($x_2 \ne 0$)에서는 이 식이 아무 말도 하지 않는다. 그런데 이런 점은 $x_1 = \frac{1}{k}$인 $\Sigma$의 점 $\bigl(\frac{1}{k}, x_2, \sqrt{\tfrac{1}{4k^2} + x_2^2}\bigr)$의 극한이고, (1)에 의해 $\alpha$는 연속이므로 거기서도 $\alpha = 0$이다. $\Sigma$ 전체에서 $\alpha = 0$이므로 (1)에 의해 $u$는 두 번 연속미분가능하다.

$G = t^2 - x_1^2 - x_2^2$이면 $\Sigma$에서 $(\partial_tG)^2 - \lVert \operatorname{grad}G \rVert^2 = 4t^2 - 4x_1^2 - 4x_2^2 = 0$이 되어 첫 걸음에서 멈춘다. 이 곡면은 특성곡면이므로 도약이 금지되지 않는다. 타원뿔은 $x_1$ 쪽으로 속도 $2$로 넓어지는데, 파동의 속도는 $1$이라 그 앞머리를 따라갈 수 없다. 특성곡면과 닿는 방향이 몇 군데 있다는 것만으로는 도약이 실려 갈 수 없다.
:::

:::exercise[두 일차 작용소로 나뉘는 방정식]
$a$, $b$는 실수이고 $S = [0, 1] \times [0, 1]$이다. $\varphi, \psi : [0, 1] \to \mathbb{R}$는 연속미분가능하고 $\varphi(0) = \psi(0)$이다.
$$
\begin{aligned}
&\partial_1\partial_2w + a\,\partial_1w \\
&\quad + b\,\partial_2w + ab\,w = 0
\end{aligned}
$$
을 $w(\xi, 0) = \varphi(\xi)$, $w(0, \eta) = \psi(\eta)$로 푼다.

1. $w = e^{-a\eta - b\xi}z$로 두어 해를 급수나 적분 없이 구하라.
2. $\varphi = \psi = 1$이고 $a, b \ge 0$이면 $S$에서 $0 < w \le 1$임을 보여라.
3. 이 방정식의 리만 함수는 왜 지수함수뿐이고 베셀 함수가 나타나지 않는가? 1과 견주어 설명하라.
:::

:::solution
**1.** $w$가 [[goursat-problem|구르사 문제]]의 $\mathcal{G}(S)$의 원소인 것과 $z$가 그런 것은 같은 말이다. $\partial_2w + aw = e^{-a\eta - b\xi}\partial_2z$이고, 이것을 $\xi$로 미분하고 $b$배를 더하면
$$
\begin{aligned}
&\partial_1(\partial_2w + aw) + b(\partial_2w + aw) \\
&\quad = e^{-a\eta - b\xi}\,\partial_1\partial_2z
\end{aligned}
$$
이다. 왼쪽은 처음 방정식의 왼쪽이므로 방정식은 $\partial_1\partial_2z = 0$이다. 같은 항목의 (6)에서 $\kappa = 0$이므로 $z = \alpha(\xi) + \beta(\eta)$이고, 변의 값 $z(\xi, 0) = e^{b\xi}\varphi(\xi)$, $z(0, \eta) = e^{a\eta}\psi(\eta)$를 넣으면 $z = e^{b\xi}\varphi(\xi) + e^{a\eta}\psi(\eta) - \varphi(0)$이다. 따라서
$$
\begin{aligned}
w(\xi, \eta) &= e^{-a\eta}\varphi(\xi) + e^{-b\xi}\psi(\eta) \\
&\quad - \varphi(0)e^{-a\eta - b\xi}
\end{aligned}
$$
이다. (1)에 의해 이것이 하나뿐인 해이다.

**2.** 식을 묶으면
$$
w = 1 - (1 - e^{-a\eta})(1 - e^{-b\xi})
$$
이다. 두 괄호는 $0$ 이상이고 $1$보다 작으므로 $0 < w \le 1$이다.

**3.** [[riemann-function|리만 함수]]의 (5)에서 베셀 함수의 급수 $\mathcal{C}_0$에는 $(ab - q)$가 곱해져 들어간다. 여기서는 $q = ab$이므로 $\mathcal{C}_0(0) = 1$만 남고 $R = e^{b(\xi - \xi_0) + a(\eta - \eta_0)}$이다. 1은 그 까닭을 보여 준다. $q = ab$이면 작용소가 $\partial_1 + b$와 $\partial_2 + a$를 차례로 쓴 것으로 나뉘고, 지수함수를 곱하면 일차항과 영차항이 한꺼번에 사라진다. $q \ne ab$이면 같은 바꿈 뒤에 $(q - ab)z$가 남고, 이 항이 특성 직사각형 안쪽 전체에서 값을 조금씩 보태어 급수를 만든다.
:::

:::exercise[방법을 고르라: 자리마다 무게와 탄성이 다른 줄]
$x > 0$에서
$$
\begin{aligned}
&\tfrac12\sqrt{x}\,\partial_t\partial_tu = \partial_x\bigl(2x\sqrt{x}\,\partial_xu\bigr), \\
&u(x, 0) = x\,e^{-x}, \\
&\partial_tu(x, 0) = 0
\end{aligned}
$$
이다. $x > 0$이고 $0 \le t < \sqrt{x}$인 곳에서 해를 구하려 한다.

1. 푸리에 변환, 리만의 방법, 주행 시간 좌표 가운데 무엇을 쓸지 까닭과 함께 정하고 해를 구하라.
2. 왜 $t < \sqrt{x}$인 곳만 물었는가?
:::

:::solution
**방법을 정한다.** 계수가 자리에 따르므로 푸리에 변환을 하면 곱이 합성곱이 되어 간단해지지 않는다. 리만의 방법은 쓸 수 있지만 리만 함수를 먼저 찾아야 한다. 계수가 시각에 따르지 않는 1차원 방정식이면 주행 시간으로 자리를 다시 재어 속도를 $1$로 만드는 것이 먼저이다. 그 뒤에 영차항이 남는지는 계산해 보아야 안다.

**1.** $\rho = \frac12\sqrt{x}$, $p = 2x\sqrt{x}$이므로 전파 속도는 $c = \sqrt{p/\rho} = 2\sqrt{x}$이고, $x_0 = 1$로 재면
$$
\tau(x) = \int_1^x \frac{ds}{2\sqrt{s}} = \sqrt{x} - 1
$$
이다. 임피던스는 $\sqrt{\rho p} = x$이고 $x = (y + 1)^2$이므로 그 제곱근은 $s(y) = y + 1$이다. 일차식이므로 $s'' = 0$이고 영차항이 남지 않는다. [[travel-time-coordinates|주행 시간 좌표]]의 (1)에 의해 $v(y, t) = s(y)u$는 파동방정식 $\partial_t\partial_tv = \partial_y\partial_yv$를 만족하고, 같은 항목의 (4)에 의해 처음 값은
$$
\begin{aligned}
v(y, 0) &= \sqrt{x}\,u(x, 0) \\
&= (y + 1)^3e^{-(y+1)^2}
\end{aligned}
$$
과 $\partial_tv(y, 0) = 0$이다. $E(r) = r^3e^{-r^2}$으로 쓰고 달랑베르 식에 넣으면
$$
\begin{aligned}
u(x, t) &= \frac{1}{2\sqrt{x}}\bigl(E(\sqrt{x} + t) \\
&\qquad + E(\sqrt{x} - t)\bigr)
\end{aligned}
$$
이다. $t < \sqrt{x}$이면 의존 구간 $[y - t, y + t]$가 $y > -1$ 안에 있으므로 이것이 그 점의 하나뿐인 값이다([[cauchy-problem-with-lower-order-terms|낮은 차수의 항이 있는 초깃값 문제]]의 (1), (2)).

**2.** $\tau$의 값은 $-1$보다 크다. 곧 $x$에서 끝 $0$까지 가는 데 시간이 $\sqrt{x}$밖에 걸리지 않는다. $t \ge \sqrt{x}$이면 끝에서 떠난 소식이 이미 와 있을 수 있는데, 끝의 조건을 주지 않았으므로 해가 하나로 정해지지 않는다. 위의 식은 거기서도 뜻이 있고 방정식을 만족하지만, 끝을 어떻게 다루었을 때의 해인지는 따로 따져야 한다.

참고로 $r = \sqrt{x}$로 쓰면 이 식은 3차원 구면파의 꼴이다. 낯선 계수의 방정식이 아는 방정식의 좌표를 바꾼 것일 때가 있고, 주행 시간과 임피던스가 그것을 알아보게 한다.
:::

:::exercise[방법을 고르라: 낮은 차수의 항이 있는 세 물음]
$\gamma$는 실수이고
$$
\begin{aligned}
\partial_t\partial_tu &= \partial_x\partial_xu + 4\,\partial_xu \\
&\quad - 2\,\partial_tu + \gamma u
\end{aligned}
$$
를 $\mathbb{R} \times [0, \infty)$에서 생각한다. 물음마다 방법과 까닭을 먼저 적고 답하라.

1. $\gamma = 3$이고 $u(x, 0) = f(x)$, $\partial_tu(x, 0) = 0$일 때 해를 $f$로 적어라. $f$는 두 번 연속미분가능하다.
2. $\gamma = 8$이고 $u(x, 0) = e^{-2x}\cos x$, $\partial_tu(x, 0) = 0$일 때 해를 구하라. 원점의 값은 오래 지나면 어떻게 되는가?
3. $\gamma$를 모르고, 처음 값이 $[-1, 1]$ 밖에서 $0$이라는 것만 안다. $x = 6$에서 언제까지는 $u = 0$이라고 말할 수 있는가?
:::

:::solution
세 물음 모두 [[cauchy-problem-with-lower-order-terms|낮은 차수의 항이 있는 초깃값 문제]]의 것이다. $c = 1$, $\alpha = 4$, $\beta = -2$이므로
$$
\lambda = \frac{4\gamma - 16 + 4}{16} = \frac{\gamma - 3}{4}
$$
이고, 같은 항목의 (4)에 의해 $u = e^{-t - 2x}v$로 두면 $\partial_t\partial_tv = \partial_x\partial_xv + (\gamma - 3)v$이다.

**1.** **방법을 정한다.** $\gamma = 3$이면 $\lambda = 0$이고 남는 것이 파동방정식이므로 달랑베르 식 하나로 끝난다. 일반의 적분 공식을 쓸 까닭이 없다. $v(x, 0) = e^{2x}f(x)$이고, $\partial_tv = e^{t + 2x}(\partial_tu + u)$이므로 $\partial_tv(x, 0) = e^{2x}f(x)$이다. 따라서
$$
\begin{aligned}
&u(x, t) = \tfrac12e^{t}f(x + t) \\
&\quad + \tfrac12e^{-3t}f(x - t) \\
&\quad + \tfrac12e^{-t}\int_{x-t}^{x+t} e^{2(y - x)}f(y)\,dy
\end{aligned}
$$
이다.

**2.** **방법을 정한다.** $\gamma = 8$이면 $v$의 방정식에 $5v$가 남으므로 달랑베르 식을 쓸 수 없다. 일반 공식은 $\mathcal{C}_0$이 든 적분을 남긴다. 그런데 처음 값을 바꾸어 보면 $v(x, 0) = \partial_tv(x, 0) = \cos x$이고, $\cos x$는 $\partial_x\partial_x$를 하면 $-1$배가 되는 함수이다. 그래서 $v = T(t)\cos x$로 두면 상미분방정식만 남는다.
$$
T'' = 4T, \quad T(0) = T'(0) = 1
$$
이므로 $T(t) = \cosh 2t + \frac12\sinh 2t$이고
$$
\begin{aligned}
u(x, t) &= e^{-t - 2x}\cos x \\
&\quad \cdot \bigl(\cosh 2t + \tfrac12\sinh 2t\bigr)
\end{aligned}
$$
이다. 해가 하나뿐이므로 이것이 답이다. 원점에서는 $e^{-t}\bigl(\frac34e^{2t} + \frac14e^{-2t}\bigr)$이므로 한없이 커진다.

**3.** **방법을 정한다.** 해를 구할 것이 아니라 소식이 닿았는지만 물었으므로 의존 영역을 본다. 낮은 차수의 항은 전파 속도를 바꾸지 않는다. 같은 항목의 (2)에 의해 $u(6, t)$는 $[6 - t, 6 + t]$의 처음 값으로 정해지고, $t < 5$이면 그 구간에서 처음 값이 모두 $0$이므로 영함수인 해와 견주어 $u(6, t) = 0$이다. 이어지는 함수이므로 $t = 5$에서도 $0$이다. $\gamma$가 무엇이든 같다.
:::
