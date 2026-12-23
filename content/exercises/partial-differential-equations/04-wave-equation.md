---
written_by: Claude
status: reviewed
sources:
  - ref: trench-differential-equations-bvp
    loc: "12.2절 The Wave Equation, Exercise 12.2.4, book/chapters/12/12.2.tex (처음 속도가 이차식인 양 끝을 붙잡은 줄. 문제 '처음 값으로 삼을 수 있는 것과 가운데의 높이'의 2번과 3번)"
added: 2026-12-23
---

:::exercise[한쪽으로만 보내는 처음 속도]
$c = 3$이고 $\alpha$가 실수라 하자. $f(x) = \exp(-x^2)$, $g(x) = \alpha x\exp(-x^2)$이고 $u$는 $f$, $g$의 달랑베르 식이다.

1. $u(x, t) = A\exp(-(x + 3t)^2) + B\exp(-(x - 3t)^2)$인 실수 $A$, $B$를 구하라.
2. $u(x, t) = H(x - 3t)$인 함수 $H : \mathbb{R} \to \mathbb{R}$가 있는 $\alpha$를 모두 구하라.
3. $u(0, t)$가 $\alpha$에 따르지 않음을 확인하고, 그 까닭을 말하라.
:::

:::solution
1. $g$는 $-\frac{\alpha}{2}\exp(-x^2)$의 도함수이므로 [[dalembert-formula|달랑베르 공식]]의 식에서
   $$
   \begin{aligned}
   &\frac{1}{6}\int_{x - 3t}^{x + 3t} g(y)\,dy \\
   &= -\frac{\alpha}{12}\bigl(\exp(-(x + 3t)^2) \\
   &\qquad - \exp(-(x - 3t)^2)\bigr)
   \end{aligned}
   $$
   이다. 여기에 $\frac{1}{2}(f(x + 3t) + f(x - 3t))$를 더하면
   $$
   A = \frac{1}{2} - \frac{\alpha}{12}, \qquad B = \frac{1}{2} + \frac{\alpha}{12}
   $$
   이다.

2. $\alpha = 6$이면 $A = 0$이므로 $H(\eta) = \exp(-\eta^2)$로 둘 수 있다. 거꾸로 그런 $H$가 있으면 $u$는 $F(\xi) = A\exp(-\xi^2)$과 $B\exp(-\eta^2)$의 합이면서 영함수와 $H$의 합이다. [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (3)에 의해 $A\exp(-\xi^2)$은 상수함수이고, 따라서 $A = 0$, 곧 $\alpha = 6$이다.

3. $x = 0$이면 두 지수함수의 값이 모두 $\exp(-9t^2)$이므로
   $$
   \begin{aligned}
   u(0, t) &= (A + B)\exp(-9t^2) \\
   &= \exp(-9t^2)
   \end{aligned}
   $$
   이다. $\alpha$는 $g$에만 들어 있고 $g$는 홀함수이므로, $x = 0$에서 $g$의 적분 구간 $[-3t, 3t]$의 양쪽이 서로 지워진다.

$\alpha$는 처음의 산을 왼쪽으로 가는 몫 $A$와 오른쪽으로 가는 몫 $B$로 나눈다. $\alpha = -6$이면 모두 왼쪽으로 간다.
:::

:::exercise[특성직선 위의 값으로 해를 정하기]
$c = 1$이고 $\varphi, \psi : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하며 $\varphi(0) = \psi(0)$이라 하자.

1. $\mathbb{R}^2$에서 파동방정식의 해이고 모든 실수 $s$에서
   $$
   \begin{aligned}
   u(s, s) &= \varphi(s), \\
   u(s, -s) &= \psi(s)
   \end{aligned}
   $$
   인 $u$가 정확히 하나 있음을 보이고 그 식을 구하라.
2. $\varphi(s) = s^2$, $\psi(s) = \sin s$일 때 $u(1, 0)$을 구하라.
3. 직선 $x = t$ 위에서 $u$, $\partial_1 u$, $\partial_2 u$의 값이 모두 $0$인 해는 영함수뿐인가?
:::

:::solution
1. $u$가 그런 해라 하자. [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (5)에서 $\chi(\xi, \eta) = \bigl(\frac{\xi + \eta}{2}, \frac{\xi - \eta}{2}\bigr)$이다. $(x, t)$에 대하여 $\xi = x + t$, $\eta = x - t$라 하고 평행사변형 등식을 $\xi$와 $0$, $\eta$와 $0$에 쓰면
   $$
   \begin{aligned}
   &u(\chi(\xi, \eta)) + u(\chi(0, 0)) \\
   &\quad = u(\chi(\xi, 0)) + u(\chi(0, \eta))
   \end{aligned}
   $$
   이다. $\chi(\xi, \eta) = (x, t)$, $\chi(\xi, 0) = \bigl(\frac{\xi}{2}, \frac{\xi}{2}\bigr)$, $\chi(0, \eta) = \bigl(\frac{\eta}{2}, -\frac{\eta}{2}\bigr)$이므로
   $$
   \begin{aligned}
   &u(x, t) = \varphi\Bigl(\frac{x + t}{2}\Bigr) \\
   &\quad + \psi\Bigl(\frac{x - t}{2}\Bigr) - \varphi(0)
   \end{aligned}
   $$
   이다. 그러므로 해는 많아야 하나이다.

   거꾸로 이 식으로 $u$를 정하면 파동방정식의 일반해의 (1)에 의해 $\mathbb{R}^2$에서 해이다. $u(s, s) = \varphi(s) + \psi(0) - \varphi(0) = \varphi(s)$이고 $u(s, -s) = \varphi(0) + \psi(s) - \varphi(0) = \psi(s)$이다.

2. $u(1, 0) = \varphi\bigl(\frac{1}{2}\bigr) + \psi\bigl(\frac{1}{2}\bigr) - \varphi(0) = \frac{1}{4} + \sin\frac{1}{2}$이다.

3. 아니다. $u(x, t) = (x - t)^2$은 해이고 $\partial_1 u = 2(x - t)$, $\partial_2 u = -2(x - t)$이므로 $x = t$에서 세 값이 모두 $0$이지만 영함수가 아니다.

직선 $t = 0$ 위에서는 $u$와 $\partial_2 u$의 값이 해를 하나로 정한다. 특성직선 하나 위에서는 도함수의 값까지 주어도 모자란다. 그 직선을 건너는 쪽으로 변하는 파동은 직선 위에 흔적을 남기지 않을 수 있기 때문이다.
:::

:::exercise[두 관측자가 찾은 흔들림의 자리]
$c = 2$이고 $\alpha < \beta$라 하자. $g : \mathbb{R} \to \mathbb{R}$는 연속미분가능하고 $\alpha < x < \beta$에서 $g(x) > 0$, 다른 $x$에서 $g(x) = 0$이다. $u$는 $u(x, 0) = 0$, $\partial_2 u(x, 0) = g(x)$인 파동방정식의 해이고, $-10 < \alpha$, $\beta < 10$이다.

1. $t \ge 0$에서 $u(10, t)$가 언제 $0$이고 언제 순증가하며 언제 변하지 않는지 $\alpha$, $\beta$로 나타내라.
2. $x = 10$에 있는 관측자는 $t = 3$까지 $u = 0$을 보았고, 그 뒤로 높이가 오르기 시작해 $t = 6$부터 $5$에 머무는 것을 보았다. $\alpha$, $\beta$와 $\int_\alpha^\beta g(y)\,dy$를 구하라.
3. $x = -10$에 있는 관측자는 무엇을 보는가?
:::

:::solution
1. [[dalembert-formula|달랑베르 공식]]에 의해 $u(10, t) = \frac{1}{4}\int_{10 - 2t}^{10 + 2t} g(y)\,dy$이다. $\beta < 10$이므로 위끝을 $\beta$로 바꾸어도 값이 같고, $10 - 2t < \beta$이면
   $$
   \begin{aligned}
   &u(10, t) \\
   &\quad = \frac{1}{4}\int_{\max\{\alpha, 10 - 2t\}}^{\beta} g(y)\,dy
   \end{aligned}
   $$
   이다. $t \le \frac{10 - \beta}{2}$이면 적분 구간에서 $g = 0$이므로 $u(10, t) = 0$이다. $\frac{10 - \beta}{2} \le t \le \frac{10 - \alpha}{2}$에서는 아래끝 $10 - 2t$가 $\beta$에서 $\alpha$까지 내려가고 $(\alpha, \beta)$에서 $g > 0$이므로 $u(10, t)$는 순증가한다. $t \ge \frac{10 - \alpha}{2}$이면 $u(10, t) = \frac{1}{4}\int_\alpha^\beta g$로 변하지 않는다([[domain-of-dependence|파동방정식의 의존 구간과 유한한 전파 속도]]의 (3)의 (ii)).

2. $\frac{10 - \beta}{2} = 3$에서 $\beta = 4$이고, $\frac{10 - \alpha}{2} = 6$에서 $\alpha = -2$이다. $\frac{1}{4}\int_{-2}^{4} g = 5$이므로 적분은 $20$이다.

3. 같은 논법을 왼쪽에 쓰면 $u(-10, t) = \frac{1}{4}\int_{-2}^{\min\{4, -10 + 2t\}} g(y)\,dy$이다($t \ge 4$). 높이는 $t = \frac{10 + (-2)}{2} = 4$까지 $0$이고, $t = \frac{10 + 4}{2} = 7$까지 올라 그 뒤로 $5$에 머문다.

한 관측자가 신호의 시작과 끝을 모두 보면 흔들린 구간의 두 끝을 안다. 머무는 높이는 처음 속도의 적분만 알려 주고, $g$의 모양은 올라가는 동안의 빠르기에 나타난다.
:::

:::exercise[잦아드는 힘이 남긴 파동]
$c = 1$이고 $h(x, t) = 2\exp(-t)\cos x$라 하자. $t \ge 0$에서 $\partial_2\partial_2 u = \partial_1\partial_1 u + h$이고 정지 상태에서 출발한 해, 곧 $u(x, 0) = 0$이고 $\lim_{t \to 0^+}\partial_2 u(x, t) = 0$인 해를 $w$라 하자.

1. $w(x, t) = y(t)\cos x$ 꼴로 찾아 $w$를 구하라.
2. 힘이 없는 파동방정식의 해 $z$로서 모든 $x$와 $t \ge 0$에서 $|w(x, t) - z(x, t)| \le \exp(-t)$인 것을 하나 구하라.
3. [[inhomogeneous-wave-equation|비동차 파동방정식]]의 (3)에서 나오는 어림 $|w(x, t)| \le t^2$을 적고, $\theta < 1$이면 이것을 $\theta t^2$으로 바꿀 수 없음을 보여라.
:::

:::solution
1. $y$는 $y'' + y = 2\exp(-t)$, $y(0) = y'(0) = 0$을 만족하면 된다. $\exp(-t)$가 방정식의 한 해이므로 $y(t) = \exp(-t) + A\cos t + B\sin t$로 두면, $y(0) = 0$에서 $A = -1$, $y'(0) = 0$에서 $B = 1$이다. 곧
   $$
   \begin{aligned}
   w(x, t) &= \bigl(\exp(-t) - \cos t \\
   &\qquad + \sin t\bigr)\cos x
   \end{aligned}
   $$
   이다. 이 함수는 $\mathbb{R}^2$에서 두 번 연속미분가능하고 $\partial_2\partial_2 w - \partial_1\partial_1 w = (y'' + y)\cos x = h$이며 처음 조건을 만족한다. $h$와 그 $x$에 대한 편도함수는 연속이므로, 비동차 파동방정식의 (2)에 의해 이런 해는 이것뿐이다.

2. $z(x, t) = (\sin t - \cos t)\cos x$로 두면 $\partial_2\partial_2 z = -z = \partial_1\partial_1 z$이므로 파동방정식의 해이고
   $$
   \begin{aligned}
   |w - z| &= \exp(-t)\,|\cos x| \\
   &\le \exp(-t)
   \end{aligned}
   $$
   이다.

3. $t \ge 0$에서 $|h| \le 2$이므로 비동차 파동방정식의 (3)에 $M = 2$를 넣으면 $|w(x, t)| \le \frac{t^2}{2} \cdot 2 = t^2$이다. $y(0) = y'(0) = 0$이고 $y''(0) = 2$이다. $y'' = 2\exp(-t) - y$는 연속이고, 부분적분으로
   $$
   y(t) = \int_0^t (t - s)\,y''(s)\,ds
   $$
   이고, $\theta < 1$일 때 $0$ 가까이의 모든 $s$에서 $y''(s) > 2\theta$이므로 작은 $t > 0$에서 $w(0, t) = y(t) > 2\theta\int_0^t (t - s)\,ds = \theta t^2$이다.

힘이 사라진 뒤에도 줄은 멈추지 않는다. $\sin t - \cos t = \sqrt{2}\sin\bigl(t - \frac{\pi}{4}\bigr)$이므로 폭이 $\sqrt{2}$인 진동이 남는다.
:::

:::exercise[처음 값으로 삼을 수 있는 것과 가운데의 높이]
길이가 $\pi$이고 양 끝을 붙잡은 줄을 생각하자.

1. 다음 가운데 처음 모양이 $f$이고 처음 속도가 $g$인 줄의 해가 있는 것을 모두 골라라.
   - (가) $f(x) = x^2(\pi - x)^2$, $g = 0$
   - (나) $f(x) = x^3(\pi - x)^3$, $g = 0$
   - (다) $f = 0$, $g(x) = x(\pi - x)$
   - (라) $f(x) = \sin x$, $g(x) = \cos x$
2. (다)의 해 $u$에서 $u\bigl(\frac{\pi}{2}, \frac{\pi}{2c}\bigr)$를 적분으로 구하라.
3. 같은 값을 사인 급수로 적어 $\sum_{k=1}^{\infty}\frac{1}{(2k - 1)^4}$을 구하라.
:::

:::solution
1. [[vibrating-string|양 끝을 붙잡은 줄]]의 (3)의 조건을 본다. 네 경우 모두 $f$와 $g$는 필요한 만큼 연속미분가능하다.
   - (가) $f(x) = \pi^2x^2 - 2\pi x^3 + x^4$이므로 $f''(0) = 2\pi^2 \ne 0$이다. 해가 없다.
   - (나) $f$는 $x^3$에 다항식을 곱한 것이므로 $f(0) = f''(0) = 0$이다. $f(\pi - x) = f(x)$이므로 $x = \pi$에서도 같다. 해가 있다.
   - (다) $f = 0$이고 $g(0) = g(\pi) = 0$이다. $g''$에 대한 조건은 없으므로 해가 있다.
   - (라) $g(0) = 1 \ne 0$이다. 해가 없다.

   답은 (나)와 (다)이다.

2. 양 끝을 붙잡은 줄의 (3)의 식에 $x = \frac{\pi}{2}$, $ct = \frac{\pi}{2}$를 넣으면 적분 구간은 $[0, \pi]$이고 거기서 $\widetilde{g} = g$이다. 따라서
   $$
   \begin{aligned}
   u\Bigl(\frac{\pi}{2}, \frac{\pi}{2c}\Bigr) &= \frac{1}{2c}\int_0^\pi y(\pi - y)\,dy \\
   &= \frac{\pi^3}{12c}
   \end{aligned}
   $$
   이다.

3. $x(\pi - x)$의 사인 계수는 [[cosine-and-sine-series-examples|코사인 급수와 사인 급수의 예]]의 (1)의 (i)에 의해 $n$이 홀수이면 $\frac{8}{\pi n^3}$, 짝수이면 $0$이다. $m = 2k - 1$로 쓰면 [[sine-series-for-the-vibrating-string|줄의 진동의 사인 급수]]의 (1)에 의해
   $$
   \begin{aligned}
   &u(x, t) \\
   &= \frac{8}{\pi c}\sum_{k=1}^{\infty}\frac{\sin(mct)\sin(mx)}{m^4}
   \end{aligned}
   $$
   이다. $x = ct = \frac{\pi}{2}$이면 $\sin(mct)\sin(mx) = \bigl(\sin\frac{m\pi}{2}\bigr)^2 = 1$이므로
   $$
   \frac{8}{\pi c}\sum_{k=1}^{\infty}\frac{1}{(2k - 1)^4} = \frac{\pi^3}{12c}
   $$
   이고, 합은 $\frac{\pi^4}{96}$이다.
:::

:::exercise[에너지를 삼키는 끝]
$c, \ell > 0$이고 $\beta$가 실수라 하자. $0 \le x \le \ell$, $t \ge 0$에서 닫힌 띠까지 연속미분가능한 파동방정식의 해 $u$가 있고, 그 기울기 $p$와 속도 $q$가 모든 $t \ge 0$에서
$$
u(0, t) = 0, \qquad p(\ell, t) = -\beta\,q(\ell, t)
$$
를 만족한다고 하자. 뜻은 [[energy-of-the-wave-equation|파동방정식의 에너지와 해의 유일성]]의 것이고 $\kappa = 0$, $h = 0$이다.

1. $\beta \ge 0$이면 에너지 $\mathfrak{E}$가 단조감소임을 보여라. 처음 모양과 처음 속도가 같은 두 해는 같음을 이끌어 내라.
2. $\varphi : \mathbb{R} \to \mathbb{R}$가 두 번 연속미분가능하고 $0 < y < \ell$이 아닌 모든 $y$에서 $\varphi(y) = 0$이라 하자. $\beta = \frac{1}{c}$이면 $u(x, t) = \varphi(x - ct)$가 위의 조건을 만족함을 보이고, $t \ge \frac{\ell}{c}$일 때 에너지를 구하라.
3. $u(x, t) = \exp(t)\sinh(x/c)$가 어떤 $\beta < 0$에 대하여 위의 조건을 만족함을 보이고, 에너지가 어떻게 변하는지 말하라.
:::

:::solution
1. $u(0, t)$가 상수함수이므로 파동방정식의 에너지와 해의 유일성의 (1)의 (i)에 의해 $q(0, t) = 0$이다. (2)의 에너지 등식에서
   $$
   \begin{aligned}
   \mathfrak{E}'(t) &= c^2p(\ell, t)\,q(\ell, t) \\
   &= -c^2\beta\,q(\ell, t)^2 \le 0
   \end{aligned}
   $$
   이므로 $\mathfrak{E}$는 단조감소이다.

   두 해의 차를 $z$라 하자. 방정식과 두 끝의 조건은 선형이므로 $z$도 같은 조건을 만족하는 해이고, 처음 모양과 처음 속도가 $0$이다. $z(x, 0) = 0$이므로 $t = 0$에서 $z$의 기울기도 $0$이고, $z$의 에너지는 $t = 0$에서 $0$이다. 에너지는 $0$ 이상이고 단조감소이므로 늘 $0$이다. 피적분함수는 연속이고 $0$ 이상이므로 $z$의 속도는 어디서나 $0$이고, $z(x, t) = z(x, 0) = 0$이다.

2. $u$는 [[general-solution-of-the-wave-equation|파동방정식의 일반해]]의 (1)에 의해 $\mathbb{R}^2$에서 해이고, 따라서 파동방정식의 에너지와 해의 유일성의 (1)의 (ii)에 의해 닫힌 띠까지 연속미분가능한 해이다. $t \ge 0$이면 $-ct \le 0$이므로 $u(0, t) = \varphi(-ct) = 0$이다. $p(x, t) = \varphi'(x - ct)$이고 $q(x, t) = -c\varphi'(x - ct)$이므로 모든 점에서 $p = -\frac{1}{c}q$이고, 특히 $x = \ell$에서 그렇다.

   $t \ge \frac{\ell}{c}$이고 $0 \le x \le \ell$이면 $x - ct \le 0$이므로 $u(x, t) = 0$이다. $\varphi$는 $y \le 0$에서 $0$이고 연속미분가능하므로 $\varphi'$도 거기서 $0$이다. 따라서 에너지는 $0$이다.

3. $\partial_2\partial_2 u = u = c^2\,\partial_1\partial_1 u$이고 $u(0, t) = 0$이다.
   $$
   \begin{aligned}
   p(\ell, t) &= \frac{1}{c}\exp(t)\cosh(\ell/c), \\
   q(\ell, t) &= \exp(t)\sinh(\ell/c)
   \end{aligned}
   $$
   이고 $\sinh(\ell/c) > 0$이므로
   $$
   \beta = -\frac{\cosh(\ell/c)}{c\sinh(\ell/c)} < 0
   $$
   으로 두면 $p(\ell, t) = -\beta q(\ell, t)$이다. $p$와 $q$에 모두 $\exp(t)$가 곱해져 있으므로 $\mathfrak{E}(t) = \exp(2t)\,\mathfrak{E}(0)$이고 $\mathfrak{E}(0) > 0$이다. 에너지는 끝없이 커진다.

$\beta = 0$이면 끝이 자유로워 에너지가 보존된다. $\beta > 0$은 움직임에 저항하는 끝이고, $\beta = \frac{1}{c}$이면 오른쪽으로 오는 파동을 되돌리지 않고 모두 삼킨다. $\beta < 0$이면 끝이 줄을 움직이는 쪽으로 밀어 에너지를 넣는다.
:::

:::exercise[사인의 세제곱 모양의 힘과 공명]
길이가 $\pi$이고 $c = 1$인 줄에 힘 $h(x, t) = \cos(\omega t)\,(\sin x)^3$이 걸린다. $\omega \ge 0$이고 저항은 없다. 정지 상태에서 출발하고 양 끝에서 $0$인, $0 \le x \le \pi$, $t \ge 0$까지 연속미분가능한 해를 $u$라 하자.

1. $\omega = 2$일 때 $u$를 구하라.
2. $\omega = 3$일 때 $u$를 구하라.
3. $u$가 유계가 아닌 $\omega$를 모두 구하라.
:::

:::solution
$(\sin x)^3 = \frac{3}{4}\sin x - \frac{1}{4}\sin(3x)$이다. [[forced-string-and-resonance|외력을 받는 줄과 공명]]의 (5)에 의해 힘 $\frac{3}{4}\cos(\omega t)\sin x$와 $-\frac{1}{4}\cos(\omega t)\sin(3x)$에 대한 해를 따로 구해 더하면 되고, 해는 그것뿐이다. 앞의 것은 $m = 1$, $\nu = 1$, $A = \frac{3}{4}$이고, 뒤의 것은 $m = 3$, $\nu = 3$, $A = -\frac{1}{4}$이다. 그 항목의 (3)의 함수를 차례로 $y_1$, $y_3$이라 하면
$$
u(x, t) = y_1(t)\sin x + y_3(t)\sin(3x)
$$
이다.

1. $\omega = 2$는 $1$도 $3$도 아니므로 (3)의 (i)에 의해
   $$
   \begin{aligned}
   y_1(t) &= \frac{3}{4} \cdot \frac{\cos(2t) - \cos t}{1 - 4} \\
   &= \frac{\cos t - \cos(2t)}{4}, \\
   y_3(t) &= -\frac{1}{4} \cdot \frac{\cos(2t) - \cos(3t)}{9 - 4} \\
   &= \frac{\cos(3t) - \cos(2t)}{20}
   \end{aligned}
   $$
   이다.

2. $y_1$에는 (3)의 (i)을, $y_3$에는 $\omega = \nu = 3$이므로 (3)의 (ii)를 쓴다.
   $$
   \begin{aligned}
   y_1(t) &= \frac{3}{4} \cdot \frac{\cos(3t) - \cos t}{1 - 9} \\
   &= \frac{3\bigl(\cos t - \cos(3t)\bigr)}{32}, \\
   y_3(t) &= -\frac{1}{24}\,t\sin(3t)
   \end{aligned}
   $$
   이다.

3. $\omega \ne 1$이고 $\omega \ne 3$이면 (3)의 (i)에 의해 $y_1$과 $y_3$이 유계이므로 $u$도 유계이다. $\omega$가 $1$이거나 $3$이면 $y_1$과 $y_3$ 가운데 정확히 하나가 $t \ge 0$에서 유계가 아니고 다른 하나는 유계이다. $u\bigl(\frac{\pi}{2}, t\bigr) = y_1(t) - y_3(t)$이므로 이때 $u$는 유계가 아니다. 답은 $\omega = 1$과 $\omega = 3$이다.

$\omega = 2$는 줄의 둘째 진동의 진동수와 같지만 공명이 없다. 힘의 모양에 $\sin(2x)$가 들어 있지 않기 때문이다.
:::
