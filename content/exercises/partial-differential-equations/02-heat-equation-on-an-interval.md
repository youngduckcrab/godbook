---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "4.6.4 소절 Exercises, Exercise 4.6.6, p.241 (양 끝의 온도가 다른 막대에서 일차함수를 빼는 것. 문제 '길이 2 인 막대의 두 물결'), Exercise 4.6.9, p.241 (한 끝을 막고 다른 끝을 0 으로 둔 막대의 급수. 문제 '한 끝은 얼음에, 한 끝은 막은 막대')"
  - ref: trench-differential-equations-bvp
    loc: "12.1절 The Heat Equation, Exercise 12.1.25–12.1.32, book/chapters/12/12.1.tex (왼쪽 끝은 0, 오른쪽 끝은 기울기 0 인 막대의 급수. 문제 '한 끝은 얼음에, 한 끝은 막은 막대')"
added: 2026-12-23
---

:::exercise[길이 2 인 막대의 두 물결]
$0 \le x \le 2$에서
$$
\begin{aligned}
g(x) &= 1 + x + 2\sin(\pi x) \\
&\quad - \sin\frac{3\pi x}{2}
\end{aligned}
$$
라 하자. 방정식이 $\partial_2 w = 3\,\partial_1\partial_1 w$이고 두 끝의 온도를 처음 온도의 끝값에 붙들어 둔 막대의 온도, 곧 초깃값이 $g$인 디리클레 문제의 해 $w$를 구하라. 또 $t \ge \frac{1}{4}$이면 막대의 모든 곳에서 $|w(x, t) - (1 + x)| < \frac{1}{100}$임을 보여라.
:::

:::solution
$g(0) = 1$이고 $g(2) = 3$이다. [[separated-solutions-of-the-heat-equation|열방정식의 변수분리해]]에서 본 함수의 크기를 바꾸어
$$
\begin{aligned}
w(x, t) &= 1 + x \\
&\quad + 2\exp(-3\pi^2t)\sin(\pi x) \\
&\quad - \exp\Bigl(-\frac{27\pi^2t}{4}\Bigr)\sin\frac{3\pi x}{2}
\end{aligned}
$$
로 둔다. $1 + x$는 두 번 미분하면 $0$이고 시각에 따라 변하지 않으므로 해이다. $\sin(\pi x)$를 두 번 미분하면 $-\pi^2\sin(\pi x)$, $\sin\frac{3\pi x}{2}$를 두 번 미분하면 $-\frac{9\pi^2}{4}\sin\frac{3\pi x}{2}$이고, 여기에 $3$을 곱한 것이 지수의 계수와 맞으므로 다른 두 항도 해이다. 따라서 $w$는 $\partial_2 w = 3\,\partial_1\partial_1 w$의 해이고 연속이며, $w(x, 0) = g(x)$이다. $x = 0$과 $x = 2$에서 두 사인은 $0$이므로 $w(0, t) = 1$, $w(2, t) = 3$이다. [[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]]의 (5)에 의해 해는 하나뿐이므로 이것이 구하는 $w$이다.

$t \ge 0$에서 $\exp(-\frac{27\pi^2t}{4}) \le \exp(-3\pi^2t)$이므로
$$
|w(x, t) - (1 + x)| \le 3\exp(-3\pi^2t)
$$
이다. $t \ge \frac{1}{4}$이고 $\pi > 3$이면 $3\pi^2t > \frac{27}{4} > 6$이다. $e > \frac{27}{10}$에서 $e^6 > 387$이므로 오른쪽은 $\frac{3}{387} < \frac{1}{100}$보다 작다.
:::

:::exercise[사인 곡선 사이에 끼운 온도]
$f : [0, \pi] \to \mathbb{R}$가 연속이고 $f(0) = f(\pi) = 0$이라 하자. $u$는 $f$를 초깃값으로 하는 디리클레 문제의 해이다.

1. 실수 $A \le B$가 있어 $[0, \pi]$에서 $A\sin x \le f(x) \le B\sin x$이면, $[0, \pi] \times [0, \infty)$의 모든 점에서
   $$
   \begin{aligned}
   &A\exp(-t)\sin x \le u(x, t) \\
   &\quad \le B\exp(-t)\sin x
   \end{aligned}
   $$
   임을 보여라.
2. $[0, \pi]$에서 $\frac{\pi^2}{4}\sin x \le x(\pi - x) \le \pi\sin x$임을 보이고, $f(x) = x(\pi - x)$일 때 막대의 가운데 온도 $u\bigl(\frac{\pi}{2}, t\bigr)$를 양쪽에서 어림하라.
:::

:::solution
1. $v(x, t) = B\exp(-t)\sin x$는 연속이고 열방정식의 해이며 $x = 0$, $\pi$에서 $0$이다. $T > 0$을 고르고 $[0, \pi] \times [0, T]$를 생각하자. 아랫변에서는 $u = f \le B\sin x = v$이고 두 옆변에서는 $u = v = 0$이므로, 포물 경계에서 $u \le v$이다. 안쪽에서 $\partial_2 u - \partial_1\partial_1 u = 0 = \partial_2 v - \partial_1\partial_1 v$이므로 [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (2)에 의해 $0 \le t \le T$에서 $u \le v$이다. $T$는 아무 양수여도 되므로 모든 $t \ge 0$에서 성립한다. 아래쪽 부등식은 $A\exp(-t)\sin x$와 $u$에 같은 논법을 쓴 것이다.

2. 세 함수는 모두 $x$를 $\pi - x$로 바꾸어도 그대로이므로 $[0, \frac{\pi}{2}]$에서만 보면 된다.

   *오른쪽 부등식.* $\varphi(x) = \pi\sin x - x(\pi - x)$라 하면
   $$
   \begin{aligned}
   \varphi'(x) &= \pi\cos x - \pi + 2x, \\
   \varphi''(x) &= 2 - \pi\sin x
   \end{aligned}
   $$
   이다. $[0, \frac{\pi}{2}]$에서 $\sin x$는 $0$부터 $1$까지 순증가하므로 $\varphi''$은 어떤 점까지 양수이다가 그 뒤로 음수이다. 곧 $\varphi'$은 증가하다가 감소한다. $\varphi'(0) = \varphi'(\frac{\pi}{2}) = 0$이므로 $\varphi' \ge 0$이고, $\varphi(0) = 0$에서 $\varphi \ge 0$이다.

   *왼쪽 부등식.* $\psi(x) = x(\pi - x) - \frac{\pi^2}{4}\sin x$라 하면
   $$
   \begin{aligned}
   \psi'(x) &= \pi - 2x - \frac{\pi^2}{4}\cos x, \\
   \psi''(x) &= -2 + \frac{\pi^2}{4}\sin x
   \end{aligned}
   $$
   이다. $\frac{\pi^2}{4} > 2$이므로 $\psi''$은 음수이다가 양수가 된다. 곧 $\psi'$은 감소하다가 증가한다. $\psi'(0) = \pi - \frac{\pi^2}{4} > 0$이고 $\psi'(\frac{\pi}{2}) = 0$이므로 $\psi'$은 처음에 양수이고 어떤 점부터 끝까지 $0$ 이하이다. 따라서 $\psi$는 증가하다가 감소하고, $\psi(0) = \psi(\frac{\pi}{2}) = 0$이므로 $\psi \ge 0$이다.

   1번을 $A = \frac{\pi^2}{4}$, $B = \pi$로 쓰고 $x = \frac{\pi}{2}$를 넣으면
   $$
   \begin{aligned}
   \frac{\pi^2}{4}\exp(-t) &\le u\Bigl(\frac{\pi}{2}, t\Bigr) \\
   &\le \pi\exp(-t)
   \end{aligned}
   $$
   이다.

급수를 쓰지 않고도 가운데의 온도가 $\exp(-t)$와 같은 빠르기로 줄어든다는 것을 알았다. 계수가 $2.46\cdots$과 $3.14\cdots$ 사이라는 것까지 나온다.
:::

:::exercise[한 끝은 얼음에, 한 끝은 막은 막대]
$f : \bigl[0, \frac{\pi}{2}\bigr] \to \mathbb{R}$가 연속이고 $f(0) = 0$이라 하자. 길이가 $\frac{\pi}{2}$인 막대의 왼쪽 끝은 $0$도로 두고 오른쪽 끝은 막는다. 곧 다음을 만족하는 연속함수 $u : \bigl[0, \frac{\pi}{2}\bigr] \times [0, \infty) \to \mathbb{R}$를 찾는다.

- $0 < x < \frac{\pi}{2}$, $t > 0$에서 열방정식의 해이고 $u(x, 0) = f(x)$이다.
- 모든 $t > 0$에서 $u(0, t) = 0$이고, $x$에서의 값이 $u(x, t)$인 함수는 $\frac{\pi}{2}$에서 미분가능하며 그 미분계수가 $0$이다.

1. $F(x) = f(x)$, $F(\pi - x) = f(x)$($0 \le x \le \frac{\pi}{2}$)로 정한 $F : [0, \pi] \to \mathbb{R}$를 초깃값으로 하는 디리클레 문제의 해를 써서 그런 $u$가 있음을 보여라.
2. 그 $u$를 $f$의 적분이 계수인 사인 급수로 나타내라.
3. $f(x) = x$일 때 막힌 끝의 온도 $u\bigl(\frac{\pi}{2}, t\bigr)$를 급수로 나타내라.
:::

:::solution
1. $x = \frac{\pi}{2}$에서 두 식의 값이 같으므로 $F$는 잘 정해지고 연속이며, $F(0) = F(\pi) = f(0) = 0$이다. $F$를 초깃값으로 하는 디리클레 문제의 해를 $U$라 하자([[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]]의 (1)). $F(\pi - x) = F(x)$이므로 $U(\pi - x, t)$도 $F$를 초깃값으로 하는 디리클레 문제의 해이다. 해는 하나뿐이므로 $U(\pi - x, t) = U(x, t)$이다.

   $u$를 $U$의 제한으로 두자. 열방정식과 처음 값, 왼쪽 끝의 조건은 바로 나온다. $t > 0$을 고정하면 $x$에서의 값이 $U(x, t)$인 함수는 $(0, \pi)$에서 미분가능하고, $U(\pi - x, t) = U(x, t)$를 미분하면 $-\partial_1 U(\pi - x, t) = \partial_1 U(x, t)$이다. $x = \frac{\pi}{2}$로 두면 $\partial_1 U(\frac{\pi}{2}, t) = 0$이므로 오른쪽 끝의 조건도 성립한다.

2. $U$의 급수의 계수는
   $$
   b_n(F) = \frac{2}{\pi}\int_0^\pi F(x)\sin(nx)\,dx
   $$
   이다. $\frac{\pi}{2}$부터 $\pi$까지의 적분에서 $x$를 $\pi - x$로 치환하고 $\sin(n(\pi - x)) = (-1)^{n+1}\sin(nx)$를 쓰면
   $$
   \begin{aligned}
   b_n(F) &= \frac{2}{\pi}\bigl(1 + (-1)^{n+1}\bigr) \\
   &\quad \cdot \int_0^{\pi/2} f(x)\sin(nx)\,dx
   \end{aligned}
   $$
   이다. $n$이 짝수이면 $0$이다. $m = 2k - 1$로 쓰면, $t > 0$에서
   $$
   \begin{aligned}
   &u(x, t) \\
   &\ = \sum_{k=1}^{\infty} \beta_k\exp(-m^2t)\sin(mx), \\
   &\beta_k = \frac{4}{\pi}\int_0^{\pi/2} f(x)\sin(mx)\,dx
   \end{aligned}
   $$
   이다.

3. $m = 2k - 1$이면 $\cos\frac{m\pi}{2} = 0$이고 $\sin\frac{m\pi}{2} = (-1)^{k-1}$이다. 부분적분으로
   $$
   \begin{aligned}
   &\int_0^{\pi/2} x\sin(mx)\,dx \\
   &= \frac{1}{m^2}\bigl[\sin(mx) \\
   &\qquad - mx\cos(mx)\bigr]_0^{\pi/2} \\
   &= \frac{(-1)^{k-1}}{m^2}
   \end{aligned}
   $$
   이므로 $\beta_k = \frac{4(-1)^{k-1}}{\pi m^2}$이다. $x = \frac{\pi}{2}$를 넣으면 부호가 서로 지워져, $t > 0$에서
   $$
   \begin{aligned}
   &u\Bigl(\frac{\pi}{2}, t\Bigr) \\
   &\ = \frac{4}{\pi}\sum_{k=1}^{\infty} \frac{\exp(-(2k - 1)^2t)}{(2k - 1)^2}
   \end{aligned}
   $$
   이다.

막힌 끝을 거울로 보고 막대를 두 배로 늘린 것이다. 길이가 $\pi$인 막대의 해 가운데 가운데를 축으로 대칭인 것이 이 막대의 해가 된다.
:::

:::exercise[언제부터 어디서나 양수인가]
$A > 0$이고 $f(x) = \sin x + A\sin(2x)$라 하자. $u$는 $f$를 초깃값으로 하는 디리클레 문제의 해이다.

1. $t \ge 0$일 때, $0 < x < \pi$인 모든 $x$에서 $u(x, t) > 0$인 것은 정확히 $2A\exp(-3t) \le 1$일 때임을 보여라.
2. $A = 4$이면 언제부터 막대의 안쪽이 모두 $0$도보다 따뜻한가?
:::

:::solution
1. $\exp(-t)\sin x + A\exp(-4t)\sin(2x)$는 두 끝에서 $0$이고 처음 값이 $f$인 연속함수이며 열방정식의 해이다. 해는 하나뿐이므로([[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]]의 (1)) 이것이 $u$이고, $\sin(2x) = 2\sin x\cos x$에서
   $$
   \begin{aligned}
   &u(x, t) = \exp(-t)\sin x \\
   &\ \cdot \bigl(1 + 2A\exp(-3t)\cos x\bigr)
   \end{aligned}
   $$
   이다. $0 < x < \pi$에서 $\exp(-t)\sin x > 0$이므로 부호는 괄호가 정한다. $r = 2A\exp(-3t)$라 하자. $r \le 1$이면 $\cos x > -1$에서 $1 + r\cos x > 1 - r \ge 0$이다. $r > 1$이면 $x$가 $\pi$에 가까울 때 $\cos x < -\frac{1}{r}$이 되므로 $u(x, t) < 0$인 $x$가 있다.

2. 조건은 $8\exp(-3t) \le 1$, 곧 $t \ge \frac{\ln 8}{3} = \ln 2$이다. 처음에는 오른쪽 부분에 온도가 음수인 곳이 있고, 그 부분이 오른쪽 끝으로 밀려나다가 시각 $\ln 2$에 사라진다. 바로 그 시각에도 안쪽은 모두 양수이다.
:::

:::exercise[열을 내는 막대]
$\gamma$가 실수이고 $f : [0, \pi] \to \mathbb{R}$가 $f(0) = f(\pi) = 0$인 연속함수라 하자. $S = [0, \pi] \times [0, \infty)$에서 연속이고 $0 < x < \pi$, $t > 0$에서
$$
\partial_2 u = \partial_1\partial_1 u + \gamma u
$$
의 해이며, $t > 0$에서 $u(0, t) = u(\pi, t) = 0$이고 $u(x, 0) = f(x)$인 $u : S \to \mathbb{R}$를 생각하자.

1. 그런 $u$가 정확히 하나 있음을 보여라.
2. 모든 $f$에 대하여 $u$가 $S$에서 유계인 것은 정확히 $\gamma \le 1$일 때임을 보여라.
3. [[maximum-principle-for-the-heat-equation|열방정식의 최대 원리]]의 (6)에서 $\kappa \ge 0$이라는 조건을 빼면 결론이 깨지는 예를 하나 들어라.
:::

:::solution
1. $v(x, t) = \exp(-\gamma t)\,u(x, t)$라 하자. 곱의 미분법에서
   $$
   \begin{aligned}
   &\partial_2 v - \partial_1\partial_1 v = \exp(-\gamma t) \\
   &\quad \cdot (\partial_2 u - \gamma u - \partial_1\partial_1 u)
   \end{aligned}
   $$
   이다. 그러므로 $u$가 조건을 만족하는 것은 정확히 $v$가 $f$를 초깃값으로 하는 열방정식의 디리클레 문제의 해일 때이다. $v$는 정확히 하나 있으므로([[heat-equation-on-an-interval|구간 위의 열방정식의 초기–경계값 문제]]의 (1)) $u = \exp(\gamma t)v$도 그렇다.

2. $K = \max|f|$라 하자. [[decay-for-the-heat-equation|열방정식의 해가 줄어드는 속도]]의 (6)의 (i)에 의해 $|v(x, t)| \le 4K\exp(-t)$이므로
   $$
   |u(x, t)| \le 4K\exp((\gamma - 1)t)
   $$
   이다. $\gamma \le 1$이면 오른쪽은 $4K$ 이하이다. $\gamma > 1$이면 $f(x) = \sin x$에 대하여 $u(x, t) = \exp((\gamma - 1)t)\sin x$이고, $u(\frac{\pi}{2}, t)$가 끝없이 커지므로 유계가 아니다.

3. $\kappa = -2$, 곧 $\gamma = 2$로 두고 $u(x, t) = \exp(t)\sin x$를 보자. $[0, \pi] \times [0, 1]$의 안쪽에서 $\partial_2 u - \partial_1\partial_1 u + \kappa u = 0$이고, 포물 경계에서는 $|u| \le 1$이다. 그러나 $u(\frac{\pi}{2}, 1) = e > 1$이다.

막대는 온도에 비례하는 열 $\gamma u$를 내고, 두 끝으로 열을 잃는다. 길이가 $\pi$인 막대에서 가장 느리게 식는 물결 $\sin x$가 식는 빠르기가 $1$이라, $\gamma = 1$이 두 일이 균형을 이루는 값이다.
:::

:::exercise[점점 세지는 열원과 두 끝이 다른 정상상태]
$S = [0, \pi] \times [0, \infty)$에서 [[inhomogeneous-heat-equation-on-an-interval|구간 위의 비동차 열방정식]]의 비동차 문제를 생각하자.

1. $f(x) = \sin x$, $g(x, t) = t\sin(2x)$일 때 해 $u$를 구하라.
2. $f = 0$, $g(x, t) = \cos x$일 때, 정상상태 $q$를 구하고 해 $u$가 모든 $t \ge 0$에서 $u\bigl(\frac{\pi}{2}, t\bigr) = 0$임을 보여라.
:::

:::solution
1. $g(0, t) = g(\pi, t) = 0$이고 $x$에 대한 이계 도함수 $-4t\sin(2x)$는 연속이므로 구간 위의 비동차 열방정식의 (3)을 쓸 수 있다. $s$를 고정한 $g$의 사인 계수는 $g_2(s) = s$이고 나머지는 $0$이다. 부분적분으로
   $$
   \begin{aligned}
   T_2(t) &= \int_0^t \exp(-4(t - s))\,s\,ds \\
   &= \frac{t}{4} - \frac{1}{16} + \frac{\exp(-4t)}{16}
   \end{aligned}
   $$
   이다. $T_2' = -4T_2 + t$이고 $T_2(0) = 0$임을 바로 확인할 수 있다. $f$의 계수는 $b_1 = 1$뿐이므로 (3)의 (iii)에 의해
   $$
   \begin{aligned}
   &u(x, t) = \exp(-t)\sin x \\
   &\ + \Bigl(\frac{t}{4} - \frac{1}{16} + \frac{\exp(-4t)}{16}\Bigr) \\
   &\qquad \cdot \sin(2x)
   \end{aligned}
   $$
   이다.

2. $q'' = -\cos x$이므로 $q(x) = \cos x + a + bx$ 꼴이다. $q(0) = 0$에서 $a = -1$이고 $q(\pi) = 0$에서 $b = \frac{2}{\pi}$이다. 곧
   $$
   q(x) = \cos x - 1 + \frac{2x}{\pi}
   $$
   이고, 구간 위의 비동차 열방정식의 (2)에 의해 이것이 정상상태이다. 해 $u$는 있다.

   $z(x, t) = -u(\pi - x, t)$라 하자. $z$는 $S$에서 연속이고 $z(x, 0) = 0$, $z(0, t) = z(\pi, t) = 0$이다. 또 안쪽에서
   $$
   \begin{aligned}
   \partial_2 z - \partial_1\partial_1 z &= -\cos(\pi - x) \\
   &= \cos x
   \end{aligned}
   $$
   이므로 $z$도 같은 비동차 문제의 해이다. (1)에 의해 해는 하나뿐이므로 $u(x, t) = -u(\pi - x, t)$이고, $x = \frac{\pi}{2}$로 두면 $u(\frac{\pi}{2}, t) = 0$이다.

1번에서 오래 지난 뒤의 온도는 거의 $\frac{1}{4}\bigl(t - \frac{1}{4}\bigr)\sin(2x)$이다. 온도는 열원의 세기 $t$를 $\frac{1}{4}$만큼 늦게 따라간다. 2번에서는 왼쪽 절반을 데우는 만큼 오른쪽 절반을 식히므로 가운데에서 두 일이 지워진다.
:::

:::exercise[식는 비율은 점점 줄어든다]
$f : [0, \pi] \to \mathbb{R}$가 $f(0) = f(\pi) = 0$이고 영함수가 아닌 연속함수라 하자. $u$를 $f$를 초깃값으로 하는 디리클레 문제의 해라 하고 $E(t) = \int_0^\pi u(x, t)^2\,dx$로 두자.

1. 모든 $t \ge 0$에서 $E(t) > 0$임을 보여라.
2. $0 \le h \le t$이면 $E(t)^2 \le E(t - h)\,E(t + h)$임을 보여라.
3. 모든 자연수 $n$에서
   $$
   E(n) \ge E(0)\Bigl(\frac{E(1)}{E(0)}\Bigr)^n
   $$
   임을 보여라.
:::

:::solution
$b_n = b_n(f)$로 쓰자. [[decay-for-the-heat-equation|열방정식의 해가 줄어드는 속도]]의 (3)에 의해 모든 $t \ge 0$에서
$$
E(t) = \frac{\pi}{2}\sum_{n=1}^{\infty} b_n^2\exp(-2n^2t)
$$
이다.

1. $f$가 영함수가 아니므로 열방정식의 해가 줄어드는 속도의 (1)의 (ii)에 의해 $b_n \ne 0$인 $n$이 있다. 위 급수의 항은 모두 $0$ 이상이고 그 가운데 하나가 양수이므로 $E(t) > 0$이다.

2. 실수 $x$, $y$와 $\lambda > 0$에 대하여 $2xy \le \lambda x^2 + \lambda^{-1}y^2$이다. $x = |b_n|\exp(-n^2(t - h))$, $y = |b_n|\exp(-n^2(t + h))$로 두면 $xy = b_n^2\exp(-2n^2t)$이므로
   $$
   \begin{aligned}
   &2b_n^2\exp(-2n^2t) \\
   &\quad \le \lambda\,b_n^2\exp(-2n^2(t - h)) \\
   &\qquad + \lambda^{-1}b_n^2\exp(-2n^2(t + h))
   \end{aligned}
   $$
   이다. $n$에 대하여 더하고 $\frac{\pi}{2}$를 곱하면
   $$
   \begin{aligned}
   2E(t) &\le \lambda E(t - h) \\
   &\quad + \lambda^{-1}E(t + h)
   \end{aligned}
   $$
   이다. 1번에 의해 $\lambda = \sqrt{E(t + h)/E(t - h)}$로 둘 수 있고, 그러면 오른쪽은 $2\sqrt{E(t - h)E(t + h)}$이다. 양쪽을 제곱하면 된다.

3. $r = \frac{E(1)}{E(0)}$이라 하고, 모든 자연수 $n$에서 $E(n) \ge rE(n - 1)$임을 귀납법으로 보이자. $n = 1$이면 등식이다. $n$에서 성립하면, 2번을 시각 $n$과 $h = 1$에 써서
   $$
   \begin{aligned}
   E(n + 1) &\ge \frac{E(n)}{E(n - 1)}\,E(n) \\
   &\ge rE(n)
   \end{aligned}
   $$
   이다. 이 부등식들을 이어 쓰면 $E(n) \ge r^nE(0)$이다.

열방정식의 해가 줄어드는 속도의 (5)는 $E$가 적어도 얼마나 빨리 줄어드는지를 말하고, 3번은 처음 한 단위 시간에 줄어든 비율보다 더 빨리 줄어들 수 없다고 말한다. 빨리 식는 물결이 먼저 사라지고 느리게 식는 것이 남기 때문이다.
:::
