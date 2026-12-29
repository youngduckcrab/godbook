---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[한쪽 끝과 양쪽 끝을 풀어 주기]
$\Omega = \{(x, y, p) \in \mathbb{R}^3 : 0 < x < 3\}$, $L(x, y, p) = \tfrac{1}{2}x^2p^2$, $a = 1$, $b = 2$이고 $g(u) = \tfrac{1}{2}(u - 1)^2$이라 하자.

1. $y(1) = 0$인 자유 끝점 문제, 곧 $\mathfrak{J}_L(y) + g(y(2))$를 가장 작게 하는 문제의 엄격한 전역 최소와 최솟값을 구하라.
2. $y(1)$도 정하지 않고 $h(u) = \tfrac{1}{2}u^2$으로 두어 $h(y(1)) + \mathfrak{J}_L(y) + g(y(2))$를 가장 작게 하는 문제를 생각하자. 필요조건으로 후보를 찾고, 차를 직접 전개해 그것이 하나뿐인 최소임을 보여라. 최솟값도 구하라.
:::

:::solution
$L_p = x^2p$, $L_y = 0$이므로 적분 꼴은 꺾인 점이 아닌 모든 점에서 $x^2y'(x) = c$라는 뜻이다. 이때 $y'(x) = \tfrac{c}{x^2}$이고 $y(x) = y(1) + c\bigl(1 - \tfrac{1}{x}\bigr)$이다.

**1.** $y(1) = 0$이므로 $y(2) = \tfrac{c}{2}$이다. [[natural-boundary-condition|자유 끝점의 조건]]의 (1)의 등식은 $4y'(2) = -(y(2) - 1)$, 곧 $c = 1 - \tfrac{c}{2}$이므로 $c = \tfrac{2}{3}$이다. 후보는
$$
y_0(x) = \frac{2}{3}\Bigl(1 - \frac{1}{x}\Bigr)
$$
이다. $x \in [1, 2]$에서 $\tfrac{1}{2}x^2q^2$은 $q$에 대해 순볼록이므로 [[convex-lagrangian-sufficiency|볼록 라그랑지언과 최소]]의 (4)의 (i)에 의해 $L$은 볼록하고 그 (3)의 가정도 성립한다. $g$도 볼록이다. 따라서 자유 끝점의 조건의 (3)에 의해 $y_0$은 엄격한 전역 최소이다. 최솟값은
$$
\begin{aligned}
&\frac{1}{2}\int_1^2 \frac{c^2}{x^2}\,dx + \frac{1}{2}\Bigl(\frac{1}{3} - 1\Bigr)^2 \\
&\quad = \frac{1}{2} \cdot \frac{4}{9} \cdot \frac{1}{2} + \frac{2}{9} = \frac{1}{3}
\end{aligned}
$$
이다.

**2.** 자유 끝점의 조건의 (4)에 의해 약한 극소는 적분 꼴과 $L_p(1) = h'(y(1))$, $L_p(2) = -g'(y(2))$를 만족한다. 곧 $c = y(1)$이고 $c = 1 - y(2)$이다. $y(2) = c + \tfrac{c}{2}$이므로 $c = 1 - \tfrac{3}{2}c$, $c = \tfrac{2}{5}$이고 후보는
$$
y_1(x) = \frac{2}{5}\Bigl(2 - \frac{1}{x}\Bigr)
$$
이다. $y_1(1) = \tfrac{2}{5}$, $y_1(2) = \tfrac{3}{5}$이다.

$\eta \in \mathsf{PC}^1[1, 2]$라 하자. $y_1 + \eta$에서의 값에서 $y_1$에서의 값을 뺀 것의 일차항은
$$
\begin{aligned}
&y_1(1)\eta(1) + \int_1^2 x^2y_1'\eta' \\
&\quad + (y_1(2) - 1)\eta(2) \\
&= \tfrac{2}{5}\eta(1) + \tfrac{2}{5}\bigl(\eta(2) - \eta(1)\bigr) \\
&\quad - \tfrac{2}{5}\eta(2) = 0
\end{aligned}
$$
이고, 남는 이차항은
$$
\frac{1}{2}\eta(1)^2 + \frac{1}{2}\int_1^2 x^2(\eta')^2 + \frac{1}{2}\eta(2)^2 \ge 0
$$
이다. 이것이 $0$이면 유한 개의 점을 빼고 $\eta' = 0$이고 $\eta(1) = 0$이므로 $\eta = 0$이다. 따라서 $y_1$은 하나뿐인 최소이다. 최솟값은
$$
\begin{aligned}
&\frac{1}{2} \cdot \frac{4}{25} + \frac{1}{2} \cdot \frac{4}{25} \cdot \frac{1}{2} + \frac{1}{2} \cdot \frac{4}{25} \\
&\quad = \frac{1}{5}
\end{aligned}
$$
이다. $y(1) = 0$이면 $h(y(1)) = 0$이므로 1의 함수도 2에서 견주는 함수이고, 최솟값은 $\tfrac{1}{3}$에서 $\tfrac{1}{5}$로 줄었다.
:::

:::exercise[쌍곡선 위에서 끝나는 두 문제]
$\Omega = \mathbb{R}^3$, $a = 0$, $A = 0$이고 $\psi : (0, \infty) \to \mathbb{R}$를 $\psi(x) = \tfrac{2}{x}$로 정하자. $\psi$ 위에서 끝나는 허용쌍 $(\beta, y)$를 생각한다.

1. $L(x, y, p) = \sqrt{1 + p^2}$일 때 값을 가장 작게 하는 허용쌍을 모두 구하고, 그 그래프가 쌍곡선과 직교하는지 확인하라.
2. $L(x, y, p) = \tfrac{1}{2}p^2 + \tfrac{1}{2}$일 때 값을 가장 작게 하는 허용쌍을 모두 구하라. 횡단 조건이 성립하는지, 그래프가 쌍곡선과 직교하는지 확인하라.
:::

:::solution
두 문제 모두 $\beta > 0$을 고정하고 $y(0) = 0$, $y(\beta) = \tfrac{2}{\beta}$인 함수 가운데 최소를 먼저 구한다. 이 두 점을 잇는 선분의 기울기는 $m = \tfrac{2}{\beta^2}$이다.

**1.** $\beta$를 고정하면 [[euler-lagrange-examples|오일러–라그랑주 방정식의 예]]의 (1)에 의해 선분이 엄격한 최소이고, 그 길이의 제곱은
$$
\beta^2 + \frac{4}{\beta^2} = \Bigl(\beta - \frac{2}{\beta}\Bigr)^2 + 4 \ge 4
$$
이다. 등호는 정확히 $\beta = \sqrt{2}$일 때 성립한다. 따라서 값을 가장 작게 하는 허용쌍은 $\beta = \sqrt{2}$, $y(x) = x$ 하나이고 최솟값은 $2$이다. $\psi'(\sqrt{2}) = -1$, $y'(\sqrt{2}) = 1$이므로 $1 + \psi'y' = 0$, 곧 두 그래프는 직교한다. [[transversality-condition|횡단 조건]]의 (4)의 (ii)가 말하는 대로이다.

**2.** $\beta$를 고정하면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (11)에 의해
$$
\int_0^\beta (y')^2 \ge \frac{1}{\beta}\Bigl(\int_0^\beta y'\Bigr)^2 = \frac{4}{\beta^3}
$$
이고 등호는 정확히 $y$가 선분일 때 성립한다. 따라서 최솟값은
$$
v(\beta) = \frac{2}{\beta^3} + \frac{\beta}{2}
$$
이다. $v'(\beta) = \tfrac{1}{2} - \tfrac{6}{\beta^4}$은 $\beta^4 < 12$이면 음수, $\beta^4 > 12$이면 양수이다. 그러므로 $\beta_0 = 12^{1/4}$이고, 값을 가장 작게 하는 허용쌍은 $\beta_0$과 기울기가 $m = \tfrac{2}{\beta_0^2} = \tfrac{2}{\sqrt{12}} = \tfrac{1}{\sqrt{3}}$인 선분 $y(x) = \tfrac{x}{\sqrt{3}}$ 하나이다.

$\psi'(\beta_0) = -\tfrac{2}{\beta_0^2} = -m$이고 $L_p = p$이므로
$$
\begin{aligned}
&L + (\psi' - y')L_p \\
&\quad = \frac{m^2}{2} + \frac{1}{2} - 2m^2 \\
&\quad = \frac{1}{2}(1 - 3m^2) = 0
\end{aligned}
$$
으로 횡단 조건이 성립한다. 그러나 $1 + \psi'y' = 1 - m^2 = \tfrac{2}{3} \ne 0$이므로 직교하지 않는다. 직교는 길이처럼 $n\sqrt{1 + p^2}$ 꼴인 라그랑지언의 결론이다.
:::

:::exercise[수직 벽까지 가장 빨리 내려가기]
$l > 0$, $g > 0$이라 하자. $(0, 0)$에서 가만히 출발한 점이 수직선 $x = l$에 닿기만 하면 되고 닿는 깊이는 정하지 않는다. 곧 $B \ge 0$인 모든 $B$에 대하여 [[brachistochrone|최단강하선]]의 $\mathscr{Y}$를 모두 모은 집합에서 $T$를 가장 작게 하는 문제를 생각한다.

1. $0 < \theta \le 2\pi$라 하자. $x = l$에서 매개변수가 $\theta$인 사이클로이드 호의 내려가는 시간이 $\sqrt{\tfrac{l}{g} \cdot \tfrac{\theta^2}{\theta - \sin\theta}}$임을 보여라.
2. $T$를 가장 작게 하는 함수가 하나뿐임을 보이고, 그 함수와 닿는 깊이와 시간을 구하라.
3. 2의 함수가 벽에 닿는 각은 얼마인가? 자유 끝점의 조건과 견주어라.
:::

:::solution
**1.** 호의 끝이 $x = l$이면 $r(\theta - \sin\theta) = l$이므로 $r = \tfrac{l}{\theta - \sin\theta}$이다. 최단강하선의 (1)에 의해 시간은 $\theta\sqrt{\tfrac{r}{g}}$이고, 여기에 $r$을 넣으면 된다.

**2.** $B \ge 0$을 정하면 최단강하선의 (2)에 의해 $(l, B)$에서 끝나는 사이클로이드 호가 하나뿐인 최소이다. [[cycloid-through-two-points|두 점을 지나는 사이클로이드]]의 (3)에 의해 그 호는 $0 < \theta \le 2\pi$인 $\theta$ 하나를 정하고, 거꾸로 이런 $\theta$마다 1의 $r$로 끝점이 $(l, r(1 - \cos\theta))$인 호가 있다. 따라서 $0 < \theta \le 2\pi$에서 $N(\theta) = \tfrac{\theta^2}{\theta - \sin\theta}$을 가장 작게 하는 $\theta$를 찾으면 된다. $N'(\theta)$의 부호는
$$
\begin{aligned}
&2\theta(\theta - \sin\theta) - \theta^2(1 - \cos\theta) \\
&= \theta\bigl(\theta(1 + \cos\theta) - 2\sin\theta\bigr) \\
&= 2\theta\cos\frac{\theta}{2}\Bigl(\theta\cos\frac{\theta}{2} - 2\sin\frac{\theta}{2}\Bigr)
\end{aligned}
$$
의 부호와 같다. $\phi = \tfrac{\theta}{2}$로 두면 괄호 안은 $2(\phi\cos\phi - \sin\phi)$이다. $w(\phi) = \phi\cos\phi - \sin\phi$는 $w(0) = 0$이고 $0 < \phi < \pi$에서 $w'(\phi) = -\phi\sin\phi < 0$이므로 $0 < \phi \le \pi$에서 음수이다. 따라서 $N'(\theta)$의 부호는 $\cos\tfrac{\theta}{2}$의 부호와 반대이다. $N$은 $0 < \theta \le \pi$에서 순감소, $\pi \le \theta \le 2\pi$에서 순증가이고 $\theta = \pi$에서만 가장 작다.

그러므로 하나뿐인 최소는 $r = \tfrac{l}{\pi}$, $\theta_1 = \pi$인 사이클로이드 호이다. 닿는 깊이는 $2r = \tfrac{2l}{\pi}$이고 시간은 $\sqrt{\tfrac{\pi l}{g}}$이다. 출발한 높이로 돌아오는 호($\theta = 2\pi$)의 $\sqrt{\tfrac{2\pi l}{g}}$보다 짧다.

**3.** 두 점을 지나는 사이클로이드의 (1)의 (ii)에 의해 $0 < \theta < \pi$에서 기울기는 $\cos\tfrac{\theta}{2}/\sin\tfrac{\theta}{2}$이고, $\theta$가 $\pi$로 가면 $0$으로 간다. 곧 그래프는 벽에 직각으로 닿는다.

라그랑지언 $L = \sqrt{\tfrac{1 + p^2}{y}}$에서 $L_p = \tfrac{p}{\sqrt{y(1 + p^2)}}$이므로, [[natural-boundary-condition|자유 끝점의 조건]]의 자연 경계조건 $L_p = 0$은 기울기가 $0$이라는 뜻이다. 이 호는 $0$에서 미분가능하지 않아 그 정리를 $[0, l]$에 바로 쓸 수는 없지만, 직접 구한 답은 같은 조건을 만족한다.
:::

:::exercise[꺾일 수 있는 높이가 하나뿐인 문제]
$\Omega = \mathbb{R}^3$, $L(x, y, p) = y^2(1 - p)^2$, $a = -1$, $b = 1$, $A = 0$, $B = 1$인 변분 문제를 생각하자.

1. 허용함수 $y$가 적분 꼴을 만족하고 $e$가 $y$의 꺾인 점이면 $y(e) = 0$임을 보여라.
2. 전역 최소가 정확히 하나임을 보이고 그것을 구하라.
3. 연속미분가능한 허용함수 전체에서 $\mathfrak{J}_L$의 하한을 구하고, 그 값을 주는 함수가 있는지 답하라.
:::

:::solution
**1.** $L_p(x, y, p) = 2y^2(p - 1)$이다. [[erdmann-corner-conditions|바이어슈트라스–에르트만 꺾인 점 조건]]의 (1)에 의해
$$
\begin{aligned}
&2y(e)^2(y'(e-) - 1) \\
&\quad = 2y(e)^2(y'(e+) - 1)
\end{aligned}
$$
이다. 꺾인 점에서는 $y'(e-) \ne y'(e+)$이므로 $y(e)^2 = 0$이다.

**2.** $L \ge 0$이고, $[-1, 0]$에서 $0$, $[0, 1]$에서 $x$인 함수 $y_0$은 $\mathfrak{J}_L(y_0) = 0$인 허용함수이므로 전역 최소이다.

$y$가 $\mathfrak{J}_L(y) = 0$인 허용함수라 하자. [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 꺾인 점이 아닌 모든 $x$에서 $y(x) = 0$이거나 $y'(x) = 1$이다.

$y(-1) = 0$이므로 $\{x \in [-1, 1] : y(x) = 0\}$은 공집합이 아니다. 그 상한을 $\xi$라 하면 $y$가 연속이므로 $y(\xi) = 0$이고, $y(1) = 1$이므로 $\xi < 1$이다. $(\xi, 1]$에서 $y \ne 0$이므로 유한 개의 점을 빼고 $y' = 1$이고 $1 = y(1) - y(\xi) = 1 - \xi$이다. 따라서 $\xi = 0$이고 $[0, 1]$에서 $y(x) = x$이다.

$[-1, 0]$의 어떤 점 $t$에서 $y(t) \ne 0$이라 하자. $y(-1) = y(0) = 0$이고 $y$가 연속이므로, $t$의 왼쪽에 있는 영점의 상한 $\alpha$와 오른쪽에 있는 영점의 하한 $\beta$를 잡으면 $\alpha < t < \beta$, $y(\alpha) = y(\beta) = 0$이고 $(\alpha, \beta)$에서 $y \ne 0$이다. 그러면 $(\alpha, \beta)$에서 유한 개의 점을 빼고 $y' = 1$이므로 $0 = y(\beta) - y(\alpha) = \beta - \alpha > 0$이 되어 모순이다. 그러므로 $[-1, 0]$에서 $y = 0$이고 $y = y_0$이다.

**3.** [[rounding-corners|꺾인 점 다듬기]]의 (2)의 (ii)를 $G = \mathbb{R}^2$으로 쓰면 연속미분가능한 허용함수 전체에서의 하한은 모든 허용함수에서의 하한 $0$과 같다. 그 값을 주는 연속미분가능한 함수가 있으면 그것은 변분 문제의 전역 최소이므로 2에 의해 $y_0$이다. 그러나 $y_0$은 $0$에서 꺾이므로 연속미분가능하지 않다. 따라서 그런 함수는 없다.
:::

:::exercise[무게를 단 적분값이 정해진 문제와 승수의 개수]
$L(x, y, p) = p^2$, $M(x, y, p) = xy$이고 $\Omega = \mathbb{R}^3$이라 하자.

1. $k$가 실수일 때, $\int_0^1 xy(x)\,dx = k$인 $y \in \mathsf{PC}^1_0[0, 1]$ 가운데 $\int_0^1 (y')^2$을 가장 작게 하는 함수, 라그랑주 승수, 최솟값을 구하라.
2. 모든 $y \in \mathsf{PC}^1_0[0, 1]$에서 $\bigl(\int_0^1 xy\bigr)^2 \le \tfrac{1}{45}\int_0^1 (y')^2$임을 보이고, 등호가 성립하는 $y$를 모두 구하라.
3. (일반적인 $L$, $M$과 $\Omega$에서) $y_0 \in \mathscr{Y}_k$가 비정상이면, $y_0$이 $L + \lambda M$의 적분 꼴을 만족하는 실수 $\lambda$ 전체의 집합은 공집합이거나 $\mathbb{R}$임을 보여라. $\Omega = \mathbb{R}^3$, $M = p^2$, $a = 0$, $b = 1$, $A = 0$, $B = 1$, $k = 1$에서 두 경우가 모두 일어남을 $L = y$와 $L = p^4$으로 보여라.
:::

:::solution
**1.** $L + \lambda M = p^2 + \lambda xy$의 오일러–라그랑주 방정식은 $2y'' = \lambda x$이다. $y(0) = y(1) = 0$인 해는
$$
y(x) = -\frac{\lambda}{12}(x - x^3)
$$
이다. $\int_0^1 x(x - x^3)\,dx = \tfrac{1}{3} - \tfrac{1}{5} = \tfrac{2}{15}$이므로 제약은 $-\tfrac{\lambda}{90} = k$, 곧 $\lambda = -90k$이다. 따라서
$$
y_k(x) = \frac{15k}{2}(x - x^3)
$$
로 두면 $y_k \in \mathscr{Y}_k$이고 $y_k$는 $L + \lambda M$의 적분 꼴을 만족한다. $q^2$은 순볼록이고 $\lambda xu$는 $u$에 대해 일차식이므로 [[convex-lagrangian-sufficiency|볼록 라그랑지언과 최소]]의 (4)의 (i)과 (3)에 의해 $y_k$는 $L + \lambda M$의 변분 문제의 엄격한 전역 최소이다. [[lagrange-multiplier-rule|승수 정리]]의 (3)에 의해 $y_k$는 $\mathscr{Y}_k$에서 엄격한 전역 최소이다. $M_p = 0$, $M_y = x$이므로 $M$의 적분 꼴 $0 = c + \tfrac{x^2}{2}$은 성립할 수 없고, 모든 함수가 정상이다. 따라서 승수는 $\lambda = -90k$ 하나이다. 부분적분하면 최솟값은
$$
\begin{aligned}
\int_0^1 (y_k')^2 &= -\int_0^1 y_ky_k'' \\
&= 45k\int_0^1 xy_k = 45k^2
\end{aligned}
$$
이다.

**2.** $y \in \mathsf{PC}^1_0[0, 1]$이라 하고 $k = \int_0^1 xy$로 두면 $y \in \mathscr{Y}_k$이므로 1에 의해 $45k^2 \le \int_0^1 (y')^2$이다. 이것이 구하는 부등식이다. 등호가 성립하는 것은 정확히 $y = y_k$일 때이다. 곧 등호가 성립하는 함수는 실수 $\alpha$에 대한 $\alpha(x - x^3)$ 전체이다($\alpha = \tfrac{15k}{2}$이고 $k$는 아무 실수나 될 수 있다).

**3.** $y_0$이 $L + \lambda M$의 적분 꼴을 만족하고 $\lambda'$이 실수라 하자. 비정상이므로 $y_0$은 $M$의 적분 꼴도 만족한다. 두 적분 꼴에서 뒤의 식에 $\lambda' - \lambda$를 곱해 앞의 식에 더하면, $y_0$은 $L + \lambda'M$의 적분 꼴을 만족한다. 그러므로 $\lambda$가 하나라도 있으면 모든 실수가 그렇다.

$M = p^2$이고 $\int_0^1 (y')^2 = 1$, $y(0) = 0$, $y(1) = 1$이면 $\bigl(\int_0^1 y'\bigr)^2 = 1 = \int_0^1 (y')^2$이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (11)에 의해 $y'$은 상수이고 $y = x$이다. 곧 $\mathscr{Y}_1 = \{y_0\}$, $y_0(x) = x$이다. $M_p = 2y_0' = 2$는 상수이고 $M_y = 0$이므로 $y_0$은 비정상이다.

- $L = y$이면 $L + \lambda M$의 적분 꼴은 $2\lambda y_0'(x) = c + x$, 곧 $2\lambda = c + x$인데 왼쪽은 상수이다. 이런 $\lambda$는 없다.
- $L = p^4$이면 $4y_0'^3 + 2\lambda y_0' = 4 + 2\lambda$는 상수이고 $y$에 대한 편도함수는 $0$이다. 모든 $\lambda$에서 적분 꼴이 성립한다.
:::

:::exercise[넓이가 정해진 가장 짧은 그래프]
$d > 0$이라 하고 $\operatorname{len}$과 $\mathscr{D}_\ell$은 [[dido-problem|디도 문제]]의 것이라 하자.

1. $d = \sqrt{2}$, $\ell = \tfrac{\pi}{2}$일 때 디도 문제의 최대 함수와 최댓값을 구하라.
2. $d < \ell < \tfrac{\pi}{2}d$이고 $y_0$이 디도 문제의 (1)의 함수라 하자. $y \in \mathsf{PC}^1_0[0, d]$이고 $\int_0^d y \ge \int_0^d y_0$이면 $\operatorname{len}(y) \ge \ell$이고, 등호는 $y = y_0$일 때만 성립함을 보여라.
3. $0 < \sigma < \tfrac{\pi d^2}{8}$이라 하자. $\int_0^d y = \sigma$인 $y \in \mathsf{PC}^1_0[0, d]$ 가운데 그래프가 가장 짧은 것이 정확히 하나 있고, 그 그래프가 원호임을 보여라.
:::

:::solution
**1.** $\tfrac{d}{\ell} = \tfrac{2\sqrt{2}}{\pi}$이고 $t = \tfrac{\pi}{4}$이면 $\tfrac{\sin t}{t} = \tfrac{\sqrt{2}/2}{\pi/4} = \tfrac{2\sqrt{2}}{\pi}$이다. $0 < \tfrac{\pi}{4} < \tfrac{\pi}{2}$이므로 이것이 디도 문제의 (1)의 $t$이고 $\lambda = \tfrac{\ell}{2t} = 1$이다. 따라서 최대 함수는
$$
y_0(x) = \sqrt{1 - \Bigl(x - \frac{\sqrt{2}}{2}\Bigr)^2} - \frac{\sqrt{2}}{2}
$$
이고, 그 (2)에 의해 최댓값은
$$
\frac{1}{2}\Bigl(\frac{\pi}{2} - \sqrt{2} \cdot \frac{\sqrt{2}}{2}\Bigr) = \frac{\pi}{4} - \frac{1}{2}
$$
이다.

**2.** $\operatorname{len}(y) \le \ell$이라 하자. 그러면 $y \in \mathscr{D}_\ell$이므로 디도 문제의 (2)에 의해 $\int_0^d y \le \int_0^d y_0$이다. 가정과 함께 등호가 성립하므로 $y = y_0$이고 $\operatorname{len}(y) = \ell$이다. 곧 $\operatorname{len}(y) < \ell$일 수 없고, $\operatorname{len}(y) = \ell$이면 $y = y_0$이다.

**3.** $0 < t < \tfrac{\pi}{2}$에 대하여 $\ell = \tfrac{dt}{\sin t}$로 두자. $\tfrac{\sin t}{t}$는 $0 < t < \tfrac{\pi}{2}$에서 순감소이다. 실제로 그 도함수는 $\tfrac{t\cos t - \sin t}{t^2}$이고, 분자는 $0$에서 $0$이며 도함수가 $-t\sin t < 0$이다. $t$가 $0$으로 갈 때 $\tfrac{\sin t}{t}$는 $1$로 가고 $t = \tfrac{\pi}{2}$에서의 값은 $\tfrac{2}{\pi}$이므로 $\tfrac{2}{\pi} < \tfrac{\sin t}{t} < 1$이다. 따라서 $d < \ell < \tfrac{\pi}{2}d$이고, $t$는 이 $\ell$에 대한 디도 문제의 (1)의 수이다. 그 함수를 $y_t$라 하면 (2)에 의해
$$
\begin{aligned}
S(t) &= \int_0^d y_t \\
&= \frac{d}{4\sin t}\Bigl(\frac{dt}{\sin t} - d\cos t\Bigr) \\
&= \frac{d^2}{4} \cdot \frac{t - \sin t\cos t}{(\sin t)^2}
\end{aligned}
$$
이다. $S$는 $0 < t \le \tfrac{\pi}{2}$에서 이 식으로 연속이고 $t = \tfrac{\pi}{2}$에서의 값은 $\tfrac{\pi d^2}{8}$이다. 또 $v(t) = t - \sin t\cos t$는 $v(0) = 0$이고 $v'(t) = 2(\sin t)^2$이다. $\sin$은 $[0, \tfrac{\pi}{2}]$에서 증가하므로 $0 < v(t) \le 2t(\sin t)^2$이고 $0 < S(t) \le \tfrac{d^2t}{2}$이다. 그러므로 $t$를 작게 잡으면 $S(t) < \sigma$이고, [[intermediate-value-theorem|중간값 정리]]에 의해 $S(t) = \sigma$인 $0 < t < \tfrac{\pi}{2}$가 있다.

이 $t$의 $y_t$는 $\int_0^d y_t = \sigma$이고, 2에 의해 $\int_0^d y = \sigma$인 다른 모든 $y \in \mathsf{PC}^1_0[0, d]$보다 그래프가 짧다. 따라서 가장 짧은 것은 $y_t$ 하나이고, 디도 문제의 (1)에 의해 그 그래프는 반지름이 $\tfrac{d}{2\sin t}$인 원의 호이다.
:::

:::exercise[코사인을 더한 문제의 첫째 고윳값]
$a < b$이고, 연속함수 $q : [a, b] \to \mathbb{R}$에 대하여 [[first-eigenvalue-by-constrained-minimum|제약이 있는 최소로 본 첫째 고윳값]]의 $\lambda_1$과 $\mathfrak{Q}$를 $\lambda_1(q)$와 $\mathfrak{Q}_q$로 쓰자.

1. $q$와 $\tilde{q}$가 $[a, b]$ 위의 연속함수이면
   $$
   \begin{aligned}
   &\tfrac{1}{2}\bigl(\lambda_1(q) + \lambda_1(\tilde{q})\bigr) \\
   &\quad \le \lambda_1\Bigl(\frac{q + \tilde{q}}{2}\Bigr)
   \end{aligned}
   $$
   임을 보여라.
2. $\hat{q}(x) = q(a + b - x)$이면 $\lambda_1(\hat{q}) = \lambda_1(q)$임을 보여라.
3. $[a, b] = [0, \pi]$이고 $q(x) = \cos x$일 때 $0 < \lambda_1(q) < 1$임을 보여라.
:::

:::solution
$\mathscr{S}$를 $\int_a^b \eta^2 = 1$인 $\eta \in \mathsf{PC}^1_0[a, b]$ 전체의 집합이라 하자. 제약이 있는 최소로 본 첫째 고윳값의 (3)에 의해 $\lambda_1(q)$는 $\mathscr{S}$에서 $\mathfrak{Q}_q$의 최솟값이고, 그 값을 주는 함수는 첫째 고유함수와 그 $-1$배뿐이다.

**1.** $\bar{q} = \tfrac{1}{2}(q + \tilde{q})$로 두고 $\bar{q}$의 첫째 고유함수를 $e$라 하자. $e \in \mathscr{S}$이고 $\mathfrak{Q}_{\bar{q}}(e) = \tfrac{1}{2}\bigl(\mathfrak{Q}_q(e) + \mathfrak{Q}_{\tilde{q}}(e)\bigr)$이므로
$$
\begin{aligned}
\lambda_1(\bar{q}) &= \tfrac{1}{2}\bigl(\mathfrak{Q}_q(e) + \mathfrak{Q}_{\tilde{q}}(e)\bigr) \\
&\ge \tfrac{1}{2}\bigl(\lambda_1(q) + \lambda_1(\tilde{q})\bigr)
\end{aligned}
$$
이다.

**2.** $\eta \in \mathscr{S}$이면 $\hat{\eta}(x) = \eta(a + b - x)$도 $\mathsf{PC}^1_0[a, b]$에 들고 $\hat{\eta}'(x) = -\eta'(a + b - x)$이다. 작은 구간마다 [[change-of-variables|치환적분]]의 (3)을 쓰면 $\int_a^b \hat{\eta}^2 = \int_a^b \eta^2 = 1$이고
$$
\begin{aligned}
\mathfrak{Q}_{\hat{q}}(\hat{\eta}) &= \int_a^b \bigl((\hat{\eta}')^2 + \hat{q}\,\hat{\eta}^2\bigr) \\
&= \mathfrak{Q}_q(\eta)
\end{aligned}
$$
이다. 따라서 $\lambda_1(\hat{q}) \le \lambda_1(q)$이다. $q$ 대신 $\hat{q}$를 넣으면 반대쪽 부등식을 얻는다.

**3.** *위쪽.* $\hat{q}(x) = \cos(\pi - x) = -\cos x = -q(x)$이므로 2에 의해 $\lambda_1(-q) = \lambda_1(q)$이다. $q$와 $-q$의 평균은 상수함수 $0$이고 $[0, \pi]$에서 $\lambda_1(0) = 1$이다([[sturm-liouville-eigenfunction-expansion|스투름–리우빌 고유함수 전개]]의 (7)). 1에 의해 $\lambda_1(q) \le 1$이다.

$\lambda_1(q) = 1$이라 하자. $e(x) = \sqrt{\tfrac{2}{\pi}}\sin x$를 상수함수 $0$의 첫째 고유함수라 하면 $\mathfrak{Q}_q(e)$와 $\mathfrak{Q}_{-q}(e)$는 모두 $1$ 이상이고 그 평균은 $\mathfrak{Q}_0(e) = 1$이다. 따라서 $\mathfrak{Q}_q(e) = 1 = \lambda_1(q)$이고, $e$는 $q$의 첫째 고유함수이거나 그 $-1$배이다. 그러면 $-e'' + qe = e$이다. 그런데 $-e'' = e$이므로 모든 $x$에서 $e(x)\cos x = 0$이어야 하고, 이것은 $x = \tfrac{\pi}{4}$에서 거짓이다. 그러므로 $\lambda_1(q) < 1$이다.

*아래쪽.* $q$의 첫째 고유함수를 $e_1$이라 하자. $\int_0^\pi (e_1')^2 = \mathfrak{Q}_0(e_1) \ge \lambda_1(0) = 1 = \int_0^\pi e_1^2$이므로
$$
\begin{aligned}
\lambda_1(q) &= \int_0^\pi (e_1')^2 \\
&\quad + \int_0^\pi e_1(x)^2\cos x\,dx \\
&\ge \int_0^\pi (1 + \cos x)\,e_1(x)^2\,dx
\end{aligned}
$$
이다. 오른쪽의 피적분함수는 연속이고 $0$ 이상이다. 적분이 $0$이면 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (4)에 의해 $(1 + \cos x)e_1(x)^2 = 0$이고, $0 \le x < \pi$에서 $1 + \cos x > 0$이므로 $e_1 = 0$이 되어 $\int_0^\pi e_1^2 = 1$에 어긋난다. 따라서 $\lambda_1(q) > 0$이다.
:::
