---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-17
---

:::exercise[x = 3/2 에서의 부분합]
$\kappa = 1/\sqrt{2\pi}$로 쓴다.

1. $w_0(3/2)$부터 $w_4(3/2)$까지 구하고, $A_3(3/2)$와 $A_4(3/2)$를 $1/2 + \kappa \cdot (\text{유리수})$의 꼴로 써서 $\Phi(3/2)$를 두 수 사이에 넣어라.
2. [[normal-cumulative-function-values|표준정규 누적함수의 몇 값]]의 (1)을 써서 $0.91 < \Phi(3/2) < 0.96$임을 보여라.
:::

:::solution
**1.** [[power-series-of-normal-cumulative-function|표준정규 누적함수의 멱급수]]의 $w_k(x) = x^{2k+1}/(2^k\,k!\,(2k + 1))$에 $x = 3/2$를 넣으면
$$
\begin{aligned}
w_0 &= \frac{3}{2}, \quad w_1 = \frac{27/8}{6} = \frac{9}{16}, \\
w_2 &= \frac{243/32}{40} = \frac{243}{1280}, \\
w_3 &= \frac{2187/128}{336} = \frac{729}{14336}, \\
w_4 &= \frac{19683/512}{3456} = \frac{729}{65536}
\end{aligned}
$$
이다(분모는 차례로 $2 \cdot 1 \cdot 3$, $4 \cdot 2 \cdot 5$, $8 \cdot 6 \cdot 7$, $16 \cdot 24 \cdot 9$). 교대로 더하면
$$
\begin{aligned}
&w_0 - w_1 + w_2 - w_3 = \frac{77163}{71680}, \\
&w_0 - w_1 + w_2 - w_3 + w_4 \\
&\qquad = \frac{2494731}{2293760}
\end{aligned}
$$
이므로 $A_3(3/2) = 1/2 + \kappa \cdot 77163/71680$이고 $A_4(3/2) = 1/2 + \kappa \cdot 2494731/2293760$이다. $0 \le 3/2$이고 $(3/2)^2 = 9/4 \le 6$이므로 그 항목의 (3)을 홀수 $N = 3$에 쓸 수 있고
$$
A_3(3/2) \le \Phi(3/2) \le A_4(3/2)
$$
이다. 두 끝의 차는 $\kappa\,w_4 = \kappa \cdot 729/65536$이다.

**2.** 표준정규 누적함수의 몇 값의 (1)에 의해 $39/100 < \kappa < 5/12$이다. 1의 두 유리수는 양수이므로
$$
\begin{aligned}
\Phi(3/2) &> \frac{1}{2} + \frac{39}{100}\cdot\frac{77163}{71680} \\
&= \frac{6593357}{7168000}, \\
\Phi(3/2) &< \frac{1}{2} + \frac{5}{12}\cdot\frac{2494731}{2293760} \\
&= \frac{1749081}{1835008}
\end{aligned}
$$
이다. $0.91 \cdot 7168000 = 6522880 < 6593357$이고 $0.96 \cdot 1835008 = 1761607.68 > 1749081$이므로 $0.91 < \Phi(3/2) < 0.96$이다. 1의 두 끝의 차는 $\kappa \cdot 729/65536 < (5/12)(729/65536) < 0.005$로 작은데 2의 범위가 넓은 것은, $\kappa$의 두 어림 $39/100$과 $5/12$의 차가 크기 때문이다.
:::

:::exercise[누적함수의 적분]
1. $F(x) = x\,\Phi(x) + \varphi(x)$로 정한 $F : \mathbb{R} \to \mathbb{R}$의 도함수가 $\Phi$임을 보이고, $\int_0^1 \Phi(x)\,dx = \Phi(1) + \varphi(1) - \varphi(0)$임을 보여라.
2. $[0, \infty)$ 위의 $1 - \Phi(x)$의 이상적분이 수렴하고 그 값이 $1/\sqrt{2\pi}$임을 보여라.
:::

:::solution
**1.** [[standard-normal-cumulative-function|표준정규 누적함수]]의 (4)에 의해 $\Phi' = \varphi$이고, [[standard-normal-density|표준정규 밀도함수]]의 (3)에 의해 $\varphi'(x) = -x\,\varphi(x)$이다. [[derivative|미분계수와 도함수]]의 (1)(항등함수)과 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $F$는 미분가능하고
$$
\begin{aligned}
F'(x) &= \Phi(x) + x\,\varphi(x) - x\,\varphi(x) \\
&= \Phi(x)
\end{aligned}
$$
이다. 누적함수의 (4)에 의해 $\Phi$는 연속미분가능하므로 [[continuously-differentiable|연속미분가능한 함수]]의 (1)에 의해 $[0, 1]$에서 리만 적분가능하다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해
$$
\begin{aligned}
\int_0^1 \Phi(x)\,dx &= F(1) - F(0) \\
&= \Phi(1) + \varphi(1) - \varphi(0)
\end{aligned}
$$
이다. 소수로는 약 $0.84134 + 0.24197 - 0.39894 = 0.68437$이다.

**2.** $G(x) = x\bigl(1 - \Phi(x)\bigr) - \varphi(x)$로 정한 $G : \mathbb{R} \to \mathbb{R}$는 1과 같은 이유로 미분가능하고
$$
\begin{aligned}
G'(x) &= 1 - \Phi(x) - x\,\varphi(x) \\
&\qquad + x\,\varphi(x) \\
&= 1 - \Phi(x)
\end{aligned}
$$
이다. 연속미분가능한 함수의 (3)과 (1)에 의해 $1 - \Phi$는 연속함수이므로 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $[0, \infty)$에서 국소 적분가능하고, 미적분의 기본정리 (첫째 꼴)의 (2)에 의해 $0 \le b$에서
$$
\begin{aligned}
&\int_0^b \bigl(1 - \Phi(x)\bigr)\,dx \\
&\qquad = b\bigl(1 - \Phi(b)\bigr) - \varphi(b) + \varphi(0)
\end{aligned}
$$
이다. $0 < b$이면 누적함수의 (5)와 [[gaussian-tail-bounds|가우스 꼬리의 어림]]의 (2)에 의해 $0 < b\bigl(1 - \Phi(b)\bigr) \le \varphi(b)$이다. 밀도함수의 (6)의 (ii)에 의해 $\varphi(b)$는 $\infty$에서 $0$으로 수렴하고 [[limit-at-infinity|무한대에서의 극한]]의 (5)에 의해 상수 $0$도 그렇으므로, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (3)의 (iii)에 의해 $b\bigl(1 - \Phi(b)\bigr)$는 $\infty$에서 $0$으로 수렴한다. 같은 항목의 (2)의 (i)에 의해 위 적분은 $\infty$에서 $0 - 0 + \varphi(0)$으로 수렴하므로, 이상적분의 (4)에 의해 이상적분은 수렴하고
$$
\int_0^\infty \bigl(1 - \Phi(x)\bigr)\,dx = \varphi(0) = \frac{1}{\sqrt{2\pi}}
$$
이다.
:::

:::exercise[꼬리를 exp(−x²/2)/2 로 누르기]
$0 \le x$인 모든 실수 $x$에서
$$
1 - \Phi(x) \le \frac{1}{2}\exp\Bigl(-\frac{x^2}{2}\Bigr)
$$
임을 보이고, 등호가 $x = 0$에서 성립함을 확인하라.
:::

:::solution
$x \le t$이면
$$
\begin{aligned}
t^2 &= (t - x)^2 + x^2 + 2x(t - x) \\
&\ge (t - x)^2 + x^2
\end{aligned}
$$
이다($2x(t - x) \ge 0$). 그래서 $-t^2/2 \le -(t - x)^2/2 - x^2/2$이고, [[exponential-function|지수함수]]의 (2)와 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해
$$
0 < \varphi(t) \le \exp\Bigl(-\frac{x^2}{2}\Bigr)\varphi(t - x)
$$
이다([[standard-normal-density|표준정규 밀도함수]]의 (1)).

[[standard-normal-density|표준정규 밀도함수]]의 (2)에 의해 $\int_0^\infty \varphi(u)\,du = 1/2$이다. [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (3)을 $J = [0, \infty)$, $m = 1$, $k = -x$에 쓰면 $c = x$이므로, $\int_x^\infty \varphi(t - x)\,dt$가 수렴하고 그 값은 $1/2$이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 오른쪽 함수 $\exp(-x^2/2)\,\varphi(t - x)$의 $[x, \infty)$ 위의 이상적분은 수렴하고 값은 $\frac{1}{2}\exp(-x^2/2)$이다. 두 함수는 연속이므로 국소 적분가능하고, [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (1)의 (iii)과 [[standard-normal-cumulative-function|표준정규 누적함수]]의 (1)에 의해
$$
\begin{aligned}
1 - \Phi(x) &= \int_x^\infty \varphi(t)\,dt \\
&\le \frac{1}{2}\exp\Bigl(-\frac{x^2}{2}\Bigr)
\end{aligned}
$$
이다. $x = 0$이면 누적함수의 (3)에 의해 왼쪽은 $1 - 1/2 = 1/2$이고 오른쪽은 $\frac{1}{2}\exp(0) = 1/2$이다.
:::

:::exercise[두 꼬리 어림의 비교]
양의 실수 $x$에서 앞 문제의 위 끝 $\frac{1}{2}\exp(-x^2/2)$과 [[gaussian-tail-bounds|가우스 꼬리의 어림]]의 (2)의 위 끝 $\varphi(x)/x$를 견주자.

1. $\varphi(x)/x < \frac{1}{2}\exp(-x^2/2)$인 것은 정확히 $x > \sqrt{2/\pi}$일 때임을 보여라. 또 $x \le 39/50$이면 앞 문제의 어림이, $x \ge 5/6$이면 $\varphi(x)/x$가 더 작은 위 끝임을 보여라.
2. $x$에서의 값이 $\bigl(1 - \Phi(x)\bigr)\big/\bigl(\tfrac{1}{2}\exp(-x^2/2)\bigr)$인 함수 $(0, \infty) \to \mathbb{R}$가 $\infty$에서 $0$으로 수렴함을 보여라. 곧 큰 $x$에서 앞 문제의 어림은 참값의 몇 배라도 넘을 만큼 거칠다.
:::

:::solution
$\kappa = 1/\sqrt{2\pi}$로 쓰면 $\varphi(x)/x = \kappa\exp(-x^2/2)/x$이다.

**1.** $\exp(-x^2/2)$와 $x$가 양수이므로 $\varphi(x)/x < \frac{1}{2}\exp(-x^2/2)$인 것은 정확히 $\kappa/x < 1/2$, 곧 $2\kappa < x$일 때이다. [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $2\kappa = \sqrt{4}/\sqrt{2\pi} = \sqrt{2/\pi}$이다. 같은 계산으로 $\frac{1}{2}\exp(-x^2/2) < \varphi(x)/x$인 것은 정확히 $x < \sqrt{2/\pi}$일 때이다.

[[normal-cumulative-function-values|표준정규 누적함수의 몇 값]]의 (1)에 의해 $39/100 < \kappa < 5/12$이므로 $39/50 < \sqrt{2/\pi} < 5/6$이다. 따라서 $x \le 39/50$이면 $x < \sqrt{2/\pi}$여서 앞 문제의 어림이 더 작고, $x \ge 5/6$이면 $x > \sqrt{2/\pi}$여서 $\varphi(x)/x$가 더 작다.

**2.** 가우스 꼬리의 어림의 (2)와 [[standard-normal-cumulative-function|표준정규 누적함수]]의 (5)에 의해 $0 < x$에서
$$
\begin{aligned}
0 &< \frac{1 - \Phi(x)}{\frac{1}{2}\exp(-x^2/2)} \\
&\le \frac{\kappa\exp(-x^2/2)/x}{\frac{1}{2}\exp(-x^2/2)} = \frac{2\kappa}{x}
\end{aligned}
$$
이다. [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)와 (2)의 (i)에 의해 $2\kappa/x$는 $\infty$에서 $0$으로 수렴하고 상수 $0$도 그렇으므로([[limit-at-infinity|무한대에서의 극한]]의 (5)), 같은 항목의 (3)의 (iii)에 의해 주어진 함수는 $\infty$에서 $0$으로 수렴한다.

두 위 끝 가운데 어느 하나가 모든 $x$에서 더 좋지는 않다. $x$가 $0$에 가까우면 앞 문제의 어림이, $x$가 크면 $\varphi(x)/x$가 더 좋다.
:::

:::exercise[Φ(x)φ(x) 의 적분]
$\Phi(x)\,\varphi(x)$의 $\mathbb{R}$ 위의 이상적분이 양 끝이 이상인 적분의 뜻으로 수렴하고
$$
\int_{-\infty}^{\infty} \Phi(x)\,\varphi(x)\,dx = \frac{1}{2}
$$
임을 보여라.
:::

:::solution
$H(x) = \frac{1}{2}\Phi(x)^2$으로 정한 $H : \mathbb{R} \to \mathbb{R}$를 생각한다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (4)와 [[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (6)에 의해 $H$는 미분가능하고 $H'(x) = \frac{1}{2}\bigl(\Phi(x)\varphi(x) + \varphi(x)\Phi(x)\bigr) = \Phi(x)\varphi(x)$이다. 누적함수의 (4)에 의해 $\Phi$는 연속미분가능하므로 [[continuously-differentiable|연속미분가능한 함수]]의 (3)에 의해 $H$도 연속미분가능하고, 도함수 $\Phi\varphi$는 연속함수이다. 그래서 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $\Phi\varphi$는 국소 적분가능하고, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)와 누적함수의 (3)의 $\Phi(0) = 1/2$에 의해 모든 실수 $b$에서
$$
\begin{gathered}
\int_0^b \Phi\varphi = \frac{1}{2}\Phi(b)^2 - \frac{1}{8}, \\
\int_b^0 \Phi\varphi = \frac{1}{8} - \frac{1}{2}\Phi(b)^2
\end{gathered}
$$
이다.

누적함수의 (5)에 의해 $\Phi$는 $\infty$에서 $1$로, $-\infty$에서 $0$으로 수렴한다. [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (2)의 (i)과 (5)의 (iii)에 의해 첫째 식은 $\infty$에서 $\frac{1}{2} - \frac{1}{8} = \frac{3}{8}$로, 둘째 식은 $-\infty$에서 $\frac{1}{8}$로 수렴한다. [[improper-integral|이상적분]]의 (4)에 의해 $\int_0^\infty \Phi\varphi = 3/8$이고 $\int_{-\infty}^0 \Phi\varphi = 1/8$이며, [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 정의를 나누는 점 $0$에 쓰면 $\mathbb{R}$ 위의 이상적분은 수렴하고 값은 $3/8 + 1/8 = 1/2$이다.
:::

:::exercise[립시츠 상수 1/√(2π) 를 더 줄일 수 있는가]
[[standard-normal-cumulative-function|표준정규 누적함수]]의 (4)는 모든 실수 $x$, $y$에서 $|\Phi(x) - \Phi(y)| \le |x - y|/\sqrt{2\pi}$라고 말한다. $L < 1/\sqrt{2\pi}$인 실수 $L$에 대해서는 "모든 실수 $x$, $y$에서 $|\Phi(x) - \Phi(y)| \le L|x - y|$"가 성립하지 않음을 보여라.
:::

:::solution
그런 $L$이 있다고 하자. $0 < h$이면 누적함수의 (2)에 의해 $\Phi(h) - \Phi(0) = \int_0^h \varphi(t)\,dt$이다. [[standard-normal-density|표준정규 밀도함수]]의 (5)에 의해 $0 \le t \le h$이면 $\varphi(h) \le \varphi(t)$이므로, [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 [[oriented-integral|방향 있는 적분]]의 (4)에 의해 $\int_0^h \varphi(t)\,dt \ge h\,\varphi(h)$이다. 가정과 합치면 $h\,\varphi(h) \le L h$, 곧 모든 양수 $h$에서 $\varphi(h) \le L$이다.

그런데 밀도함수의 (3)에 의해 $\varphi$는 미분가능하므로 [[differentiable-implies-continuous|미분가능하면 연속이다]]의 (1)에 의해 $0$에서 연속이고, $L < 1/\sqrt{2\pi} = \varphi(0)$이므로 [[continuous-function|연속함수]]의 (7)에 의해 양수 $\delta$가 있어 $|h| < \delta$인 모든 $h$에서 $L < \varphi(h)$이다. $h = \delta/2$로 잡으면 $0 < h$이고 $L < \varphi(h)$이어서 앞 문단과 어긋난다. 따라서 그런 $L$은 없고, (4)의 상수 $1/\sqrt{2\pi}$는 더 줄일 수 없다.
:::
