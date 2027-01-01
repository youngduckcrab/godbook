---
written_by: Claude
status: reviewed
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "5.5절, Theorem 5.26 (p.174)"
added: 2027-01-01
---

:::exercise[가중치 x가 필요하다]
[[orthogonality-of-bessel-functions|베셀 함수의 직교성]]의 (3)에는 가중치 $x$가 있다. $\nu = \frac{1}{2}$일 때
$$
\int_0^1 \operatorname{J}_\nu(j_{\nu,1}x)\operatorname{J}_\nu(j_{\nu,2}x)\,dx > 0
$$
임을 보여, 가중치를 빼면 두 함수가 직교하지 않음을 확인하여라.
:::

:::solution
[[zeros-of-bessel-functions|베셀 함수의 영점]]의 (3)의 (ii)에 의해 $j_{1/2,1} = \pi$이고 $j_{1/2,2} = 2\pi$이다. [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4)에 의해 $0 < x \le 1$에서
$$
\begin{aligned}
&\operatorname{J}_{1/2}(\pi x)\operatorname{J}_{1/2}(2\pi x) \\
&\quad = \frac{\sqrt{2}}{\pi^2x}\sin(\pi x)\sin(2\pi x) \\
&\quad = \frac{2\sqrt{2}}{\pi^2}\cdot\frac{(\sin(\pi x))^2\cos(\pi x)}{x}
\end{aligned}
$$
이다. 이 함수는 $x$가 $0$으로 갈 때 $0$으로 수렴하므로 적분에 문제가 없다.

$\frac{1}{2}$부터 $1$까지의 적분에서 $x$를 $1 - x$로 바꾸면 $\sin(\pi x)$는 그대로이고 $\cos(\pi x)$는 부호가 바뀐다. 따라서 구하는 적분은
$$
\begin{aligned}
&\frac{2\sqrt{2}}{\pi^2}\int_0^{1/2} (\sin(\pi x))^2\cos(\pi x) \\
&\qquad \cdot \Bigl(\frac{1}{x} - \frac{1}{1 - x}\Bigr)\,dx
\end{aligned}
$$
이다. $0 < x < \frac{1}{2}$이면 $\frac{1}{x} > \frac{1}{1 - x}$이고 나머지 인수도 양수이므로 이 값은 양수이다. 가중치 $x$를 곱하면 같은 계산에서 괄호 안이 $0$이 되어 적분이 $0$이 된다.
:::

:::exercise[20 이하의 영점의 개수]
[[zeros-of-bessel-functions|베셀 함수의 영점]]의 (4)의 어림과 간격에 대한 결과만 써서, $20$ 이하인 $\operatorname{J}_0$의 양의 영점이 정확히 $6$개이고 $20$ 이하인 $\operatorname{J}_1$의 양의 영점도 정확히 $6$개임을 보여라.
:::

:::solution
$\nu$마다 $d_n = j_{\nu,n+1} - j_{\nu,n}$으로 쓴다.

**$\operatorname{J}_0$.** 베셀 함수의 영점의 (3)의 (i)에 의해 $d_1 < d_2 < \cdots < \pi$이다. 따라서
$$
\begin{aligned}
j_{0,6} &< j_{0,2} + 4\pi \\
&< 5.53 + 12.57 = 18.10
\end{aligned}
$$
이다. 또 $d_1 > 5.51 - 2.41 = 3.10$이므로 모든 $n$에서 $d_n > 3.10$이고
$$
\begin{aligned}
j_{0,7} &> j_{0,2} + 5 \cdot 3.10 \\
&> 5.51 + 15.50 = 21.01
\end{aligned}
$$
이다. 따라서 $20$ 이하인 영점은 $j_{0,1}, \dots, j_{0,6}$이다.

**$\operatorname{J}_1$.** 이번에는 베셀 함수의 영점의 (3)의 (iii)에 의해 $d_1 > d_2 > \cdots > \pi$이고 $c = \frac{3}{4}$이다. $j_{1,1} > 3.83$이므로 $\frac{c}{j_{1,1}^2} < 0.052$이고
$$
d_1 \le \frac{\pi}{\sqrt{1 - 0.052}} < 3.23
$$
이다. 따라서
$$
\begin{aligned}
j_{1,6} &\le j_{1,1} + 5d_1 \\
&< 3.84 + 16.15 = 19.99
\end{aligned}
$$
이다. 한편 [[interlacing-of-bessel-zeros|베셀 함수의 영점의 엇갈림]]의 (2)에 의해 $j_{1,7} > j_{0,7} > 21$이다. 따라서 $20$ 이하인 영점은 $j_{1,1}, \dots, j_{1,6}$이다.
:::

:::exercise[영점이 많아지는 경계]
$Q : (0, \infty) \to \mathbb{R}$는 연속함수이고, $v$는 $(0, \infty)$ 위에서 $y'' + Q(t)y = 0$의 해이며 값이 $0$인 상수함수가 아니다.

1. 모든 $t > 0$에서 $Q(t) \le \frac{1}{4t^2}$이면 $v$의 영점은 많아야 하나임을 보여라.
2. $c > \frac{1}{4}$인 실수 $c$가 있어 모든 $t > 0$에서 $Q(t) \ge \frac{c}{t^2}$이면, 모든 양수 $r$에 대하여 $r$보다 큰 $v$의 영점이 있음을 보여라.
3. $Q(t) = \frac{1}{4t^2}$일 때 영점이 없는 해와 영점이 하나인 해를 들어라.
:::

:::solution
**1.** $w(t) = \sqrt{t}$는 $w''(t) = -\frac{1}{4}t^{-3/2}$이므로 $y'' + \frac{1}{4t^2}y = 0$의 해이고 영점이 없다. $v$의 영점이 둘 이상이면 [[sturm-comparison-theorem|스투름 비교 정리]]의 (1)의 (iii)에 의해 이웃한 영점 $\alpha < \beta$가 있다. 스투름 비교 정리의 (2)를 $u$ 자리에 $v$, $v$ 자리에 $w$를 놓고 쓰면, $w$가 $(\alpha, \beta)$에 영점을 갖거나 $[\alpha, \beta]$에서 $w$가 $v$의 상수배이다. 뒤의 경우에도 $w(\alpha) = 0$이므로 어느 쪽이든 $w$에 영점이 없다는 것과 모순이다.

**2.** $\kappa = \sqrt{c - \frac{1}{4}}$이라 하고 $u(t) = \sqrt{t}\sin(\kappa\ln t)$로 두면
$$
\begin{aligned}
u'(t) &= t^{-1/2}\Bigl(\frac{1}{2}\sin(\kappa\ln t) \\
&\qquad + \kappa\cos(\kappa\ln t)\Bigr), \\
u''(t) &= -\Bigl(\frac{1}{4} + \kappa^2\Bigr)t^{-3/2}\sin(\kappa\ln t) \\
&= -\frac{c}{t^2}u(t)
\end{aligned}
$$
이다. 곧 $u$는 $y'' + \frac{c}{t^2}y = 0$의 해이다. 그 영점은 정수 $n$에 대한 $t_n = \exp(n\pi/\kappa)$이고 $t_n$과 $t_{n+1}$은 이웃한다. $t_n > r$인 $n$을 잡고 스투름 비교 정리의 (2)를 쓰면, $v$는 $(t_n, t_{n+1})$에 영점을 갖거나 $[t_n, t_{n+1}]$에서 $u$의 상수배이다. 뒤의 경우에는 $v(t_n) = 0$이다. 어느 쪽이든 $r$보다 큰 영점이 있다.

**3.** $\sqrt{t}$는 영점이 없는 해이다. $u(t) = \sqrt{t}\ln t$로 두면
$$
\begin{aligned}
u'(t) &= t^{-1/2}\Bigl(\frac{1}{2}\ln t + 1\Bigr), \\
u''(t) &= -\frac{1}{4}t^{-3/2}\ln t \\
&= -\frac{1}{4t^2}u(t)
\end{aligned}
$$
이므로 $u$도 해이고, 그 영점은 $t = 1$ 하나이다. 1의 "많아야 하나"는 더 줄일 수 없다.
:::

:::exercise[첫 영점은 차수보다 크다]
$\nu > 0$이라 하자.

1. $0$에서 오른쪽에서 $x\operatorname{J}_\nu'(x)$가 $0$으로 수렴함을 보여라.
2. $\operatorname{J}_\nu$가 $(0, \nu]$에서 순증가하고 $j_{\nu,1} > \nu$임을 보여라.
3. [[zeros-of-bessel-functions|베셀 함수의 영점]]의 (2)의 $j_{\nu,1} > 2\sqrt{\nu + 1}$과 견주어, 2의 아래 어림이 더 큰 $\nu$의 범위를 구하여라.
:::

:::solution
**1.** [[bessel-function|베셀 함수]]의 (4)의 (i)에 의해 $x^{1-\nu}\operatorname{J}_\nu'(x)$는 $0$에서 오른쪽에서 실수로 수렴한다. $\nu > 0$이므로 $x^\nu$은 $0$으로 수렴하고, 둘의 곱 $x\operatorname{J}_\nu'(x)$도 $0$으로 수렴한다.

**2.** $a = \min\{\nu, j_{\nu,1}\}$이라 하자. [[bessel-differential-equation|베셀 방정식]]의 (1)에 의해
$$
\bigl(x\operatorname{J}_\nu'(x)\bigr)' = \frac{\nu^2 - x^2}{x}\operatorname{J}_\nu(x)
$$
이다. $0 < x < a$이면 $x < \nu$이고, 베셀 함수의 영점의 (2)에 의해 $\operatorname{J}_\nu(x) > 0$이므로 오른쪽은 양수이다. 따라서 $x\operatorname{J}_\nu'(x)$는 $(0, a]$에서 순증가한다([[derivative-and-monotonicity|도함수와 증가·감소]]). 1에 의해 $0$에서 오른쪽에서의 극한이 $0$이므로 $(0, a]$에서 $x\operatorname{J}_\nu'(x) > 0$이고, $\operatorname{J}_\nu$는 $(0, a]$에서 순증가한다.

$j_{\nu,1} \le \nu$라면 $a = j_{\nu,1}$이고, $(0, a)$에서 양수인 $\operatorname{J}_\nu$가 $(0, a]$에서 순증가하므로 $\operatorname{J}_\nu(a) > 0$이다. 이것은 $\operatorname{J}_\nu(j_{\nu,1}) = 0$과 모순이다. 따라서 $j_{\nu,1} > \nu$이고 $a = \nu$이다.

**3.** $\nu > 2\sqrt{\nu + 1}$은 $\nu^2 - 4\nu - 4 > 0$과 같은 말이다. $\nu > 0$이므로 그 범위는 $\nu > 2 + 2\sqrt{2}$이다.
:::

:::exercise[원판에서 39 이하의 고윳값]
반지름이 $1$인 원판 $D$ 위의 라플라시안의 고윳값을 생각한다.

1. $j_{3,1}^2 > 39$임을 보여라.
2. $39$ 이하인 고윳값을 모두 $j_{m,k}^2$의 꼴로 적고, 그 고윳값들에 대한 $\mathsf{V}_\lambda(D)$의 차원의 합을 구하여라.
3. $\lambda$가 고윳값이면 $\dim \mathsf{V}_\lambda(D) < 2\sqrt{\lambda} + 1$임을 보여라.
:::

:::solution
**1.** [[fourier-bessel-expansion|푸리에–베셀 전개]]의 (3)의 마지막 식을 $\nu = 3$에 쓰면, 모든 항이 양수이므로
$$
\begin{aligned}
\frac{1}{j_{3,1}^6} &< \sum_{n=1}^{\infty} \frac{1}{j_{3,n}^6} \\
&= \frac{1}{32 \cdot 4^3 \cdot 5 \cdot 6} \\
&= \frac{1}{61440}
\end{aligned}
$$
이다. 따라서 $j_{3,1}^6 > 61440 > 59319 = 39^3$이고 $j_{3,1}^2 > 39$이다.

**2.** [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 (2)에 의해 고윳값은 $j_{m,k}^2$들이다. $39 < 6.25^2$이므로 $6.25$보다 큰 영점은 뺀다.

- $m \ge 3$: [[interlacing-of-bessel-zeros|베셀 함수의 영점의 엇갈림]]의 (4)에 의해 $j_{m,k} \ge j_{3,1}$이므로 1에 의해 모두 빠진다.
- $m = 2$: [[zeros-of-bessel-functions|베셀 함수의 영점]]의 (4)에 의해 $5.13 < j_{2,1} < 5.14$이고, 베셀 함수의 영점의 (3)에 의해 $j_{2,2} > 5.13 + \pi > 8$이다.
- $m = 1$: $3.83 < j_{1,1} < 3.84$이고 $j_{1,2} > 3.83 + \pi > 6.9$이다.
- $m = 0$: $2.40 < j_{0,1} < 2.41$이고 $5.51 < j_{0,2} < 5.53$이다. 간격은 커지므로 $j_{0,3} > 5.51 + (5.51 - 2.41) = 8.61$이다.

따라서 $39$ 이하인 고윳값은
$$
j_{0,1}^2 < j_{1,1}^2 < j_{2,1}^2 < j_{0,2}^2
$$
의 넷이고, 위의 어림에 의해 서로 다르다. 원판의 고윳값의 (3)의 (ii)에 의해 차원은 차례로 $1$, $2$, $2$, $1$이고 그 합은 $6$이다.

**3.** 원판의 고윳값의 (3)의 (i)에 의해 $m$마다 $j_{m,k}^2 = \lambda$인 $k$는 많아야 하나이다. $m \ge 1$이고 그런 $k$가 있으면 문제 "첫 영점은 차수보다 크다"의 2에 의해
$$
m < j_{m,1} \le j_{m,k} = \sqrt{\lambda}
$$
이다. 따라서 그런 $m \ge 1$의 개수는 $\sqrt{\lambda}$보다 작다. (3)의 (ii)에 의해 차원은 $m = 0$에서 많아야 $1$, 그런 $m \ge 1$마다 $2$를 더한 것이므로 $2\sqrt{\lambda} + 1$보다 작다.
:::

:::exercise[파스발 등식으로 얻는 영점의 합]
$\nu \ge 0$이고 $s$는 $\operatorname{J}_\nu(s) \ne 0$인 양수이다. $j_n = j_{\nu,n}$으로 쓴다.

1. $[0, 1]$에서 $f(0) = 0$, $f(x) = \sqrt{x}\operatorname{J}_\nu(sx)$($0 < x \le 1$)로 정한 함수에 파스발 등식을 써서 다음을 보여라.
   $$
   \begin{aligned}
   &\sum_{n=1}^{\infty} \frac{j_n^2}{(j_n^2 - s^2)^2} \\
   &\quad = \frac{1}{4}\Bigl(\frac{\operatorname{J}_\nu'(s)^2}{\operatorname{J}_\nu(s)^2} + 1 - \frac{\nu^2}{s^2}\Bigr)
   \end{aligned}
   $$
2. $\nu = \frac{1}{2}$, $s = \frac{\pi}{2}$를 넣어 $\displaystyle\sum_{n=1}^{\infty} \frac{n^2}{(4n^2 - 1)^2}$의 값을 구하여라.
:::

:::solution
**1.** $\nu \ge 0$이면 $\operatorname{J}_\nu$는 $(0, s]$에서 유계이므로([[bessel-function|베셀 함수]]의 (5)) $f$는 $0$에서도 연속이다. [[orthogonality-of-bessel-functions|베셀 함수의 직교성]]의 (4)의 $e_{\nu,n}$에 대하여
$$
\begin{aligned}
c_n(f) &= \frac{\sqrt{2}}{|\operatorname{J}_{\nu+1}(j_n)|} \\
&\quad \cdot \int_0^1 x\operatorname{J}_\nu(sx)\operatorname{J}_\nu(j_nx)\,dx
\end{aligned}
$$
이다. $\operatorname{J}_\nu(s) \ne 0$이므로 $s \ne j_n$이다. 직교성의 (1)에 $\lambda = s$, $\mu = j_n$을 넣으면 $\operatorname{J}_\nu(j_n) = 0$이므로 위의 적분은
$$
\frac{j_n\operatorname{J}_\nu(s)\operatorname{J}_\nu'(j_n)}{s^2 - j_n^2}
$$
이다. [[interlacing-of-bessel-zeros|베셀 함수의 영점의 엇갈림]]의 (3)에 의해 $|\operatorname{J}_\nu'(j_n)| = |\operatorname{J}_{\nu+1}(j_n)|$이므로
$$
c_n(f)^2 = \frac{2j_n^2\operatorname{J}_\nu(s)^2}{(j_n^2 - s^2)^2}
$$
이다.

[[fourier-bessel-expansion|푸리에–베셀 전개]]의 (1)과 직교성의 (2)에 의해
$$
\begin{aligned}
&\sum_{n=1}^{\infty} c_n(f)^2 = \int_0^1 x\operatorname{J}_\nu(sx)^2\,dx \\
&\quad = \frac{1}{2}\Bigl(\operatorname{J}_\nu'(s)^2 \\
&\qquad\quad + \Bigl(1 - \frac{\nu^2}{s^2}\Bigr)\operatorname{J}_\nu(s)^2\Bigr)
\end{aligned}
$$
이다. 양쪽을 $2\operatorname{J}_\nu(s)^2$으로 나누면 원하는 등식이다.

**2.** $\operatorname{J}_{1/2}(x) = \sqrt{\frac{2}{\pi x}}\sin x$([[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4))이므로 $\operatorname{J}_{1/2}(x) \ne 0$인 $x$에서
$$
\frac{\operatorname{J}_{1/2}'(x)}{\operatorname{J}_{1/2}(x)} = \frac{\cos x}{\sin x} - \frac{1}{2x}
$$
이고, $x = \frac{\pi}{2}$에서 이 값은 $-\frac{1}{\pi}$이다. 또 $\frac{\nu^2}{s^2} = \frac{1}{\pi^2}$이므로 1의 오른쪽은 $\frac{1}{4}$이다. $j_n = n\pi$이므로([[zeros-of-bessel-functions|베셀 함수의 영점]]의 (3)의 (ii)) 왼쪽의 항은
$$
\frac{n^2\pi^2}{\pi^4\bigl(n^2 - \frac{1}{4}\bigr)^2} = \frac{16}{\pi^2}\cdot\frac{n^2}{(4n^2 - 1)^2}
$$
이다. 따라서
$$
\sum_{n=1}^{\infty} \frac{n^2}{(4n^2 - 1)^2} = \frac{\pi^2}{64}
$$
이다.
:::

:::exercise[한 진동수로 떨리는 막의 에너지]
$m \ge 1$, $j = j_{m,k}$, $\Phi = \Phi^{\mathrm{c}}_{m,k}$이고 $\alpha$, $\beta$는 실수이다. 막의 해
$$
\begin{aligned}
&u(x, t) = g(t)\,\Phi(x), \\
&g(t) = \alpha\cos(cjt) + \beta\sin(cjt)
\end{aligned}
$$
를 생각한다.

1. $g(t_0) = 0$인 시각 $t_0$에서 계산하여, [[vibrating-circular-membrane|원형 막의 진동]]의 (2)의 에너지가
   $$
   \frac{\pi}{4}\,c^2j^2(\alpha^2 + \beta^2)\operatorname{J}_{m+1}(j)^2
   $$
   임을 보여라.
2. $g'(t_1) = 0$인 시각 $t_1$에서 다시 계산하여 다음을 보여라.
   $$
   \begin{aligned}
   &\int_D \bigl((\partial_1\Phi)^2 + (\partial_2\Phi)^2\bigr) \\
   &\quad = j^2\int_D \Phi^2
   \end{aligned}
   $$
3. 막의 한가운데는 이 해에서 움직이지 않음을 보여라. $m = 0$이면 어떤가?
:::

:::solution
**1.** $\alpha = \beta = 0$이면 $u = 0$이고 두 쪽이 모두 $0$이다. 그렇지 않으면 $A = \sqrt{\alpha^2 + \beta^2} > 0$이고, $\alpha = A\cos\delta$, $\beta = A\sin\delta$인 실수 $\delta$를 잡으면
$$
\begin{aligned}
g(t) &= A\cos(cjt - \delta), \\
g'(t) &= -cjA\sin(cjt - \delta)
\end{aligned}
$$
이다. $g(t_0) = 0$인 $t_0$이 있고 그때 $g'(t_0)^2 = c^2j^2A^2$이다. $\partial_1u$와 $\partial_2u$는 $g(t_0)$을 인수로 가져 $t = t_0$에서 $0$이므로, 원형 막의 진동의 (2)와 [[laplacian-eigenvalues-on-a-disc|원판 위의 라플라시안의 고윳값]]의 (4)에 의해 에너지는
$$
\begin{aligned}
&\frac{1}{2}\,g'(t_0)^2\int_D \Phi^2 \\
&\quad = \frac{1}{2}\,c^2j^2A^2\cdot\frac{\pi}{2}\operatorname{J}_{m+1}(j)^2
\end{aligned}
$$
이다. 이것이 원하는 값이다.

**2.** $\alpha = 1$, $\beta = 0$인 해를 쓴다. $t_1 = 0$에서 $g(t_1) = 1$이고 $g'(t_1) = 0$이므로 에너지는
$$
\frac{c^2}{2}\int_D \bigl((\partial_1\Phi)^2 + (\partial_2\Phi)^2\bigr)
$$
이다. 에너지는 시각에 따라 달라지지 않으므로 1에서 얻은 $\frac{1}{2}c^2j^2\int_D \Phi^2$과 같다. $\frac{c^2}{2}$으로 나누면 된다.

**3.** 원판의 고윳값의 (1)에 $r = 0$을 넣으면 $\Phi(0) = \operatorname{J}_m(0)$이고, $m \ge 1$이면 이 값은 $0$이다([[bessel-function|베셀 함수]]의 (3)). 따라서 모든 $t$에서 $u(0, t) = 0$이다. $m = 0$이면 $\Phi(0) = \operatorname{J}_0(0) = 1$이므로 한가운데의 높이는 $g(t)$이고, $g$가 영함수가 아니면 한가운데도 움직인다.
:::
