---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-23
---

:::exercise[식었다가 더워지는 가운데]
$f(x) = x^4 - 6x^2$이고 $u$를 $f$의 열핵 적분이라 하자.

1. $u(x, t)$를 $x$와 $t$의 다항식으로 나타내라.
2. $t \ge 0$에서 $u(0, t)$가 가장 작은 시각과 그 값을 구하라.
3. $t \ge 0$을 고정할 때 $u(x, t)$의 최솟값과 그것을 주는 $x$를 모두 구하라.
:::

:::solution
1. [[heat-equation-on-the-line-examples|실수 전체 위의 열방정식의 예]]의 (1)의 (ii)에 의해 $x^4$과 $x^2$의 열핵 적분은 $p_4$와 $p_2$이고, [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (6)의 (i)에 의해
   $$
   \begin{aligned}
   u(x, t) &= p_4(x, t) - 6p_2(x, t) \\
   &= x^4 + 12x^2t + 12t^2 \\
   &\quad - 6x^2 - 12t
   \end{aligned}
   $$
   이다.

2. $u(0, t) = 12t^2 - 12t = 12\bigl(t - \frac{1}{2}\bigr)^2 - 3$이므로 $t = \frac{1}{2}$에서 가장 작고 그 값은 $-3$이다.

3. $x^2$에 대하여 완전제곱으로 고치면
   $$
   \begin{aligned}
   u(x, t) &= \bigl(x^2 - (3 - 6t)\bigr)^2 \\
   &\quad - 24t^2 + 24t - 9
   \end{aligned}
   $$
   이다. $0 \le t < \frac{1}{2}$이면 $x = \pm\sqrt{3 - 6t}$에서만 가장 작고 최솟값은 $-24t^2 + 24t - 9$이다. $t \ge \frac{1}{2}$이면 $3 - 6t \le 0$이므로 $x = 0$에서만 가장 작고 최솟값은 $12t^2 - 12t$이다.

처음에는 $x = \pm\sqrt{3}$에 온도가 $-9$인 두 골이 있고 그 사이에 온도가 $0$인 언덕이 있다. 언덕은 두 골로 열을 빼앗겨 식고, 두 골은 더워지면서 안쪽으로 옮겨 온다. 시각 $\frac{1}{2}$에 셋이 $x = 0$에서 만나고, 그 뒤로는 골이 하나이며 온도가 어디서나 오른다.
:::

:::exercise[적분이 0 이면 더 빨리 식는다]
$R > 0$이고 $f : \mathbb{R} \to \mathbb{R}$가 연속이며 $|y| > R$에서 $f(y) = 0$이라 하자. $u$를 $f$의 열핵 적분이라 한다.

1. $F : \mathbb{R} \to \mathbb{R}$가 연속미분가능하고 $|y| > R$에서 $F(y) = 0$이며 $F' = f$라 하자. $F$의 열핵 적분을 $U$라 하면 $t > 0$에서 $u = \partial_1 U$임을 보여라.
2. $\int_{-R}^{R} f(y)\,dy = 0$이면 실수 $C$가 있어 모든 $x$와 $t > 0$에서 $|u(x, t)| \le \frac{C}{t}$임을 보여라.
3. $\int_{-R}^{R} f(y)\,dy \ne 0$이면 그런 $C$가 없음을 보여라.
:::

:::solution
1. 열핵을 $H$로 쓰자. $x$와 $t > 0$을 고정하면 $H(x - y, t)F(y)$를 $y$로 미분한 것은
   $$
   \begin{aligned}
   &-(\partial_1 H)(x - y, t)\,F(y) \\
   &\quad + H(x - y, t)\,f(y)
   \end{aligned}
   $$
   이다. $F$는 연속이므로 $F(-R) = F(R) = 0$이고, $-R$부터 $R$까지 적분하면
   $$
   \begin{aligned}
   &\int_{-R}^{R} (\partial_1 H)(x - y, t)F(y)\,dy \\
   &\quad = \int_{-R}^{R} H(x - y, t)f(y)\,dy
   \end{aligned}
   $$
   이다. $|y| > R$에서 $F$와 $f$가 $0$이므로 오른쪽은 $u(x, t)$이고, 왼쪽은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (1)에 의해 $\partial_1 U(x, t)$이다.

2. $F(x) = \int_{-R}^{x} f(y)\,dy$로 두자. $F' = f$이고 $x < -R$에서 $F(x) = 0$이다. $x > R$에서는 $F(x) = \int_{-R}^{R} f = 0$이다. 따라서 1번을 쓸 수 있다. $F$는 연속이고 $|x| > R$에서 $0$이므로 [[function-of-moderate-decrease|알맞게 감소하는 함수]]이다. $I = \int_{-R}^{R} |F(y)|\,dy$라 하자.

   $t > 0$이고 $s = \frac{t}{2}$라 하자. [[properties-of-heat-flow|열 흐름의 성질]]의 (3)에 의해 모든 $x$에서
   $$
   |U(x, s)| \le \frac{I}{\sqrt{4\pi s}} = \frac{I}{\sqrt{2\pi t}}
   $$
   이다. 그 항목의 (1)에 의해 $U(x, s + s)$는 유계 연속함수 $U(\cdot, s)$의 열핵 적분의 시각 $s$에서의 값이므로, (4)에 의해
   $$
   \begin{aligned}
   |\partial_1 U(x, t)| &\le \frac{I}{\sqrt{2\pi t}} \cdot \frac{1}{\sqrt{\pi s}} \\
   &= \frac{I}{\pi t}
   \end{aligned}
   $$
   이다. $C = \frac{I}{\pi}$로 두면 된다.

3. $J = \int_{-R}^{R} f \ne 0$이라 하자. [[heat-equation-on-the-line-examples|실수 전체 위의 열방정식의 예]]의 (4)에서 $x = 0$으로 두면 $t \to \infty$일 때 $\sqrt{4\pi t}\,u(0, t)$는 $J$로 간다. $|u(0, t)| \le \frac{C}{t}$라면 $\sqrt{4\pi t}\,|u(0, t)| \le \frac{\sqrt{4\pi}\,C}{\sqrt{t}}$가 $0$으로 가므로 $J = 0$이 되어 어긋난다.

처음 온도의 적분이 $0$이라는 것은 데운 만큼 식혀 두었다는 뜻이다. 더운 곳과 찬 곳의 열이 서로 지우므로, 멀리 퍼지기만 하는 경우의 $\frac{1}{\sqrt{t}}$보다 빨리 줄어든다.
:::

:::exercise[올라가는 온도는 계속 올라간다]
1. $f : \mathbb{R} \to \mathbb{R}$가 유계인 연속함수이고 단조증가이며 상수함수가 아니라 하자. $f$의 열핵 적분을 $u$라 하면, 모든 $t > 0$에서 $x$에서의 값이 $u(x, t)$인 함수가 순증가임을 보여라.
2. $f(x) = x + 2\sin x$는 단조증가가 아니다. 그 열핵 적분 $u$를 구하고, $t \ge \ln 2$이면 $x$에서의 값이 $u(x, t)$인 함수가 순증가임을 보여라.
:::

:::solution
1. $h > 0$이라 하고 $g(y) = f(y + h)$라 하자. $f$가 단조증가이므로 $f \le g$이다. $f = g$라고 하면 $f$는 $h$-주기이고, $y \le z$일 때 $z \le y + nh$인 자연수 $n$을 잡아
   $$
   \begin{aligned}
   f(y) &\le f(z) \le f(y + nh) \\
   &= f(y)
   \end{aligned}
   $$
   를 얻으므로 $f$가 상수함수가 되어 가정과 어긋난다. 따라서 $f \ne g$이다. 두 함수는 유계이므로 [[properties-of-heat-flow|열 흐름의 성질]]의 (2)를 $a = 0$으로 쓸 수 있고, $u(x, t)$는 $g$의 열핵 적분의 $(x, t)$에서의 값보다 작다. 그 값은 [[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (6)의 (ii)에 의해 $u(x + h, t)$이다. 곧 $u(x, t) < u(x + h, t)$이다.

2. $w(x, t) = x + 2\exp(-t)\sin x$는 연속이고 $t > 0$에서 열방정식의 해이며 $w(x, 0) = f(x)$이다. $|w(x, t)| \le |x| + 2 \le 3\exp(x^2)$이고, 모든 $b > 0$에 대하여 $|f(y)| \le B\exp(by^2)$인 $B$가 있다. [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 (3)의 (i)을 모든 $T > 0$에 쓰면 $u = w$이다.

   $\partial_1 u(x, t) = 1 + 2\exp(-t)\cos x$이다. $t > \ln 2$이면 $2\exp(-t) < 1$이므로 이 값은 양수이다. $t = \ln 2$이면 $1 + \cos x$이고, $0$ 이상이며 $0$이 되는 점은 $\pi$에 $2\pi$의 정수배를 더한 것뿐이다. 이런 점들은 서로 떨어져 있어 어떤 구간에서도 도함수가 늘 $0$이지는 않으므로 이때도 순증가이다.

1번의 거꾸로는 성립하지 않는다. 2번의 처음 온도는 오르내리지만 시각 $\ln 2$부터는 내리막이 없다.
:::

:::exercise[끝이 있는 막대의 두 다항식과 어림]
$T > 0$이고 [[heat-equation-on-a-half-line|반직선 위의 열방정식]]의 $S_T$에서 생각한다.

1. $f(x) = x^3$인 디리클레 문제의 해와 $f(x) = x^2$인 노이만 문제의 해를 구하라.
2. $f(x) = x^2$인 디리클레 문제의 해를 $u$라 하자. $S_T$에서
   $$
   0 \le u(x, t) \le x\sqrt{x^2 + 6t}
   $$
   임을 보여라.
:::

:::solution
$x^2$과 $x^3$은 모든 $a > 0$에 대하여 어떤 $A$로 $A\exp(ax^2)$ 이하이므로, $4aT < 1$인 $a$를 잡아 반직선 위의 열방정식의 (2)와 (3)을 쓸 수 있다.

1. $x^3$을 홀함수로 넓힌 것은 $F(y) = y^3$이고, $x^2$을 짝함수로 넓힌 것은 $F(y) = y^2$이다. [[heat-equation-on-the-line-examples|실수 전체 위의 열방정식의 예]]의 (1)에 의해 두 해는 차례로
   $$
   x^3 + 6xt, \qquad x^2 + 2t
   $$
   이다. 앞의 것은 $x = 0$에서 $0$이고, 뒤의 것은 $x = 0$에서 기울기가 $0$이다.

2. 반직선 위의 열방정식의 (4)의 (iii)에 의해 $x > 0$, $0 < t \le T$에서 $u > 0$이고, $x = 0$이거나 $t = 0$이면 $u \ge 0$이다.

   $\delta > 0$이라 하자. $x \ge 0$에서 $2x^2 \le \delta x + \frac{x^3}{\delta}$이다. 오른쪽에서 왼쪽을 뺀 것이 $\frac{x}{\delta}(x - \delta)^2$이기 때문이다. 이 부등식의 오른쪽을 처음 온도로 하는 해에서 나온
   $$
   v(x, t) = \frac{1}{2}\Bigl(\delta x + \frac{x^3 + 6xt}{\delta}\Bigr)
   $$
   를 생각하자. $u - v$는 $S_T$에서 연속이고 안쪽에서 열방정식의 해이며, 어떤 $B$, $b$로 $u - v \le B\exp(bx^2)$이다. $t = 0$에서 $u - v \le 0$이고 $x = 0$에서 $u - v = 0$이다. 반직선 위의 열방정식의 (1)의 (i)을 $M = 0$으로 쓰면 $S_T$에서 $u \le v$이다.

   이것은 모든 $\delta > 0$에서 성립한다. $x > 0$인 점 $(x, t)$를 고정하고 $\delta = \sqrt{x^2 + 6t}$로 두면
   $$
   \begin{aligned}
   v(x, t) &= \frac{x}{2}\Bigl(\delta + \frac{x^2 + 6t}{\delta}\Bigr) \\
   &= x\sqrt{x^2 + 6t}
   \end{aligned}
   $$
   이다. $x = 0$이면 양쪽이 모두 $0$이다.

끝을 막은 막대의 온도 $x^2 + 2t$는 $x = 0$에서 $2t$만큼 오른다. 끝을 $0$도로 둔 막대에서는 끝 가까이의 온도가 $\sqrt{6t}\,x$ 정도를 넘지 못한다. 점마다 다른 $\delta$를 고른 것이 이 어림을 준다.
:::

:::exercise[옮겨 다니는 열원을 뒤쫓는 온도]
열원이 $g(x, s) = \cos(x - s)$이고 처음 온도가 $0$인 실수 전체 위의 비동차 문제를 생각하자.

1. $s \ge 0$을 고정할 때, $y$에서의 값이 $g(y, s)$인 함수의 열핵 적분을 구하라.
2. 해 $v$가
   $$
   \begin{aligned}
   &v(x, t) \\
   &= \frac{\cos(x - t) - \sin(x - t)}{2} \\
   &\quad - \frac{\cos x - \sin x}{2}\exp(-t)
   \end{aligned}
   $$
   임을 보여라.
3. $t$가 클 때 가장 더운 자리는 열원이 가장 센 자리에서 얼마나 떨어져 있는가?
:::

:::solution
1. $\exp(-\tau)\cos(x - s)$는 $\tau \ge 0$에서 연속이고 유계이며 $\tau > 0$에서 $(x, \tau)$에 대한 열방정식의 해이고, $\tau = 0$에서 $\cos(x - s)$이다. [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 (3)의 (ii)에 의해 이것이 열핵 적분이다.

2. $g$와 그 $x$에 대한 두 도함수는 연속이고 절댓값이 $1$ 이하이므로 [[inhomogeneous-heat-equation-on-the-line|실수 전체 위의 비동차 열방정식]]의 (2)와 (3)에 의해 해는
   $$
   \begin{aligned}
   &v(x, t) \\
   &= \int_0^t \exp(s - t)\cos(x - s)\,ds \\
   &= \int_0^t \exp(-\tau)\cos(z + \tau)\,d\tau
   \end{aligned}
   $$
   이다. 둘째 줄에서 $\tau = t - s$로 치환하고 $z = x - t$로 두었다. $\exp(-\tau)\cos(z + \tau)$는
   $$
   \begin{aligned}
   &\frac{\exp(-\tau)}{2} \\
   &\ \cdot \bigl(\sin(z + \tau) - \cos(z + \tau)\bigr)
   \end{aligned}
   $$
   를 $\tau$로 미분한 것이다. $\tau = t$에서 $z + \tau = x$이므로 적분값은
   $$
   \begin{aligned}
   &\frac{\exp(-t)}{2}(\sin x - \cos x) \\
   &\quad - \frac{1}{2}(\sin z - \cos z)
   \end{aligned}
   $$
   이고, 이것이 주어진 식이다.

3. $\exp(-t)$가 붙은 항은 $0$으로 간다. 남는 항은
   $$
   \begin{aligned}
   &\frac{\cos(x - t) - \sin(x - t)}{2} \\
   &\quad = \frac{1}{\sqrt{2}}\cos\Bigl(x - t + \frac{\pi}{4}\Bigr)
   \end{aligned}
   $$
   이고, $x = t - \frac{\pi}{4}$와 거기에 $2\pi$의 정수배를 더한 자리에서 가장 크다. 열원은 $x = t$와 거기에 $2\pi$의 정수배를 더한 자리에서 가장 세다. 그러므로 가장 더운 자리는 열원을 거의 $\frac{\pi}{4}$만큼 뒤에서 따라간다.

열원이 멈추어 있으면 온도의 폭은 $1$로 간다. 열원이 움직이면 한곳을 데울 시간이 모자라 폭이 $\frac{1}{\sqrt{2}}$에 그친다.
:::

:::exercise[온도의 폭과 그래프의 기울기]
$m \le M$이 실수이고 $f : \mathbb{R} \to \mathbb{R}$가 연속이며 모든 $y$에서 $m \le f(y) \le M$이라 하자. $u$를 $f$의 열핵 적분이라 한다.

1. 모든 $x$와 $t > 0$에서
   $$
   |\partial_1 u(x, t)| \le \frac{M - m}{2\sqrt{\pi t}}
   $$
   임을 보여라.
2. $m = 0$, $M = 1$이고 $t > 0$이라 하자. $u(x_1, t) = \frac{1}{4}$이고 $u(x_2, t) = \frac{3}{4}$이면 $|x_2 - x_1| \ge \sqrt{\pi t}$임을 보여라.
3. $\varphi(x) = \frac{1}{2} + \frac{1}{2}\sin(10x)$라 하자. 값이 모두 $[0, 1]$에 드는 연속인 처음 온도에서는 시각 $1$의 온도가 $\varphi$일 수 없음을 보여라. 값의 범위에 대한 조건을 빼면 어떻게 되는가?
:::

:::solution
1. $\gamma = \frac{m + M}{2}$라 하면 모든 $y$에서 $|f(y) - \gamma| \le \frac{M - m}{2}$이다. 상수함수 $\gamma$의 열핵 적분은 $\gamma$이므로([[initial-value-problem-for-the-heat-equation|실수 전체 위의 열방정식의 초깃값 문제]]의 (4)) $f - \gamma$의 열핵 적분은 $u - \gamma$이다. [[properties-of-heat-flow|열 흐름의 성질]]의 (4)를 $f - \gamma$와 $B = \frac{M - m}{2}$에 쓰면 $\partial_1(u - \gamma) = \partial_1 u$이므로 결론을 얻는다.

2. $x_1 \ne x_2$이다. [[mean-value-theorem|평균값 정리]]에 의해 $x_1$과 $x_2$ 사이의 어떤 $\xi$에서 $\frac{1}{2} = \partial_1 u(\xi, t)(x_2 - x_1)$이다. 1번에 의해
   $$
   \frac{1}{2} \le \frac{|x_2 - x_1|}{2\sqrt{\pi t}}
   $$
   이므로 $|x_2 - x_1| \ge \sqrt{\pi t}$이다.

3. $\varphi'(0) = 5$이다. 처음 온도의 값이 $[0, 1]$에 들면 시각 $1$의 기울기는 1번에 의해 $\frac{1}{2\sqrt{\pi}} < 1$ 이하이므로 $\varphi$일 수 없다.

   범위의 조건을 빼면 가능하다. $f(x) = \frac{1}{2} + \frac{1}{2}\exp(100)\sin(10x)$는 유계인 연속함수이고, $\frac{1}{2} + \frac{1}{2}\exp(100 - 100t)\sin(10x)$는 연속이고 유계이며 열방정식의 해이다. [[tychonoff-uniqueness-theorem|티호노프의 유일성 정리]]의 (3)의 (ii)에 의해 이것이 $f$의 열핵 적분이고, $t = 1$에서 $\varphi$이다.

지금 온도가 $0$과 $1$ 사이에서 촘촘히 오르내리면 전에는 훨씬 크게 오르내렸다. 2번은 온도가 $\frac{1}{4}$에서 $\frac{3}{4}$으로 바뀌는 띠의 폭이 적어도 $\sqrt{\pi t}$라고 말한다.
:::

:::exercise[원의 맞은편 두 점]
$h_t$를 [[periodic-heat-kernel|주기적 열핵]]이라 하고 $t > 0$이라 하자.

1. 모든 실수 $x$에서 $h_t(x) + h_t(x + \pi) = 2h_{4t}(2x)$임을 보여라.
2. $h_t(\pi) < \frac{1}{2\pi} < h_t(0)$임을 보여라.
3. $h_{4t}(0) < h_t(0)$임을 보여라.
:::

:::solution
1. 주기적 열핵의 (1)에 의해
   $$
   \begin{aligned}
   &h_t(x) + h_t(x + \pi) \\
   &= \frac{1}{\pi} + \frac{1}{\pi}\sum_{n=1}^{\infty} \exp(-n^2t) \\
   &\ \cdot \bigl(\cos(nx) + \cos(nx + n\pi)\bigr)
   \end{aligned}
   $$
   이다. $\cos(nx + n\pi) = (-1)^n\cos(nx)$이므로 홀수 $n$의 항은 $0$이고, $n = 2k$인 항은 $2\exp(-4k^2t)\cos(2kx)$이다. 따라서 이 합은
   $$
   \begin{aligned}
   &2\Bigl(\frac{1}{2\pi} + \frac{1}{\pi}\sum_{k=1}^{\infty} \exp(-k^2 \cdot 4t) \\
   &\qquad \cdot \cos(k \cdot 2x)\Bigr) \\
   &\quad = 2h_{4t}(2x)
   \end{aligned}
   $$
   이다.

2. $x = 0$이면 급수의 항이 모두 양수이므로 $h_t(0) > \frac{1}{2\pi}$이다. $x = \pi$이면
   $$
   \begin{aligned}
   &h_t(\pi) = \frac{1}{2\pi} \\
   &\ + \frac{1}{\pi}\sum_{n=1}^{\infty} (-1)^n\exp(-n^2t)
   \end{aligned}
   $$
   이다. $\exp(-n^2t)$는 $n$에 대하여 순감소하고 $0$으로 가므로, [[alternating-series-test|교대급수 판정법]]의 (1)에 의해 급수의 합은 $-\exp(-t) + \exp(-4t) < 0$ 이하이다. 따라서 $h_t(\pi) < \frac{1}{2\pi}$이다.

3. 1번에서 $x = 0$으로 두면 $h_{4t}(0) = \frac{1}{2}\bigl(h_t(0) + h_t(\pi)\bigr)$이고, 2번에 의해 $h_t(\pi) < h_t(0)$이므로 오른쪽은 $h_t(0)$보다 작다.

1번의 왼쪽은 둘레가 $2\pi$인 고리의 맞은편 두 점에서 같은 양의 열이 퍼진 온도이다. 이 온도는 $\pi$마다 되풀이되므로 둘레가 $\pi$인 고리에서 한 점의 열이 퍼진 것과 같고, 길이를 두 배로 늘려 보면 시각은 네 배가 된다.
:::
