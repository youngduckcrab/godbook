---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[점화식으로 적분 구하기]
1. $r > 0$일 때
   $$
   \begin{aligned}
   &\int_0^r x^3\operatorname{J}_0(x)\,dx \\
   &\quad = r^3\operatorname{J}_1(r) - 2r^2\operatorname{J}_2(r)
   \end{aligned}
   $$
   임을 보여라.
2. $p$와 $a$가 양수일 때 다음 이상적분의 값을 구하여라.
   $$
   \int_0^\infty \exp(-p^2x^2)\,x^3\operatorname{J}_0(ax)\,dx
   $$
3. $\displaystyle\int_0^\infty \frac{\operatorname{J}_2(x)}{x}\,dx = \frac{1}{2}$임을 보여라.
:::

:::solution
**1.** [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (2)의 셋째 식을 $\nu = 1$에 쓰면 $\operatorname{J}_0(x) = \frac{2}{x}\operatorname{J}_1(x) - \operatorname{J}_2(x)$이므로
$$
x^3\operatorname{J}_0(x) = 2x^2\operatorname{J}_1(x) - x^3\operatorname{J}_2(x)
$$
이다. [[integrals-of-bessel-functions|베셀 함수가 든 적분]]의 (1)을 $\nu = 1$과 $\nu = 2$에 쓰면 왼쪽의 적분은 $2r^2\operatorname{J}_2(r) - r^3\operatorname{J}_3(r)$이다. 같은 점화식을 $\nu = 2$에 쓰면 $\operatorname{J}_3(r) = \frac{4}{r}\operatorname{J}_2(r) - \operatorname{J}_1(r)$이고, 이것을 넣으면 원하는 식이다.

**2.** 1의 식의 $x$에 $ax$를 넣고 $a^3$으로 나누면
$$
x^3\operatorname{J}_0(ax) = \frac{2}{a}x^2\operatorname{J}_1(ax) - x^3\operatorname{J}_2(ax)
$$
이다. 베셀 함수가 든 적분의 (3)을 $\nu = 1$과 $\nu = 2$에 쓰면 값은
$$
\begin{aligned}
&\Bigl(\frac{2}{a}\cdot\frac{a}{(2p^2)^2} - \frac{a^2}{(2p^2)^3}\Bigr)\exp\Bigl(-\frac{a^2}{4p^2}\Bigr) \\
&\quad = \frac{4p^2 - a^2}{8p^6}\exp\Bigl(-\frac{a^2}{4p^2}\Bigr)
\end{aligned}
$$
이다.

**3.** 점화식과 반정수 차수의 (1)의 둘째 식을 $\nu = 1$에 쓰면
$$
\Bigl(-\frac{\operatorname{J}_1(x)}{x}\Bigr)' = \frac{\operatorname{J}_2(x)}{x}
$$
이다. [[bessel-function|베셀 함수]]의 (4)의 (i)에 의해 $0$에서 오른쪽에서 $\frac{\operatorname{J}_1(x)}{x}$는 $\frac{1}{2}\mathsf{G}(2) = \frac{1}{2}$로 수렴한다. $|\operatorname{J}_1(x)| \le 1$이므로([[bessel-generating-function|베셀 함수의 생성함수와 베셀 적분]]의 (3)) $x$가 커질 때 $\frac{\operatorname{J}_1(x)}{x}$는 $0$으로 수렴한다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 이상적분은 수렴하고 그 값은 $0 - \bigl(-\frac{1}{2}\bigr) = \frac{1}{2}$이다.
:::

:::exercise[번호의 제곱을 곱한 제곱합]
$x$는 실수이다.

1. $\operatorname{J}_k(x)\operatorname{J}_{k-2}(x)$의 $k = -N$부터 $N$까지의 양쪽 유한 합이 $N$이 커질 때 $0$으로 수렴함을 보여라.
2. 다음을 보여라.
   $$
   \sum_{n=1}^{\infty} n^2\operatorname{J}_n(x)^2 = \frac{x^2}{4}
   $$
3. $1$ 이상인 모든 정수 $n$에서 $|\operatorname{J}_n(x)| \le \frac{|x|}{2n}$임을 보여라.
:::

:::solution
**1.** [[bessel-generating-function|베셀 함수의 생성함수와 베셀 적분]]의 (5)에 $n = 2$, $z = x$, $w = -x$를 넣는다. 왼쪽은 $\operatorname{J}_2(0) = 0$이다. [[bessel-function|베셀 함수]]의 (3)에 의해
$$
\begin{aligned}
\operatorname{J}_{2-k}(-x) &= (-1)^{2-k}\operatorname{J}_{2-k}(x) \\
&= \operatorname{J}_{k-2}(x)
\end{aligned}
$$
이므로 오른쪽의 합이 바로 문제의 합이다.

**2.** [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (3)에 의해 모든 정수 $n$에서 $2n\operatorname{J}_n(x) = x\bigl(\operatorname{J}_{n-1}(x) + \operatorname{J}_{n+1}(x)\bigr)$이다. $x$를 고정하고 $\operatorname{J}_n(x)$를 $c_n$으로 쓰자. 제곱하여 더하면
$$
\begin{aligned}
&4\sum_{n=-N}^{N} n^2c_n^2 \\
&\quad = x^2\sum_{n=-N}^{N} \bigl(c_{n-1}^2 + c_{n+1}^2 \\
&\qquad\qquad + 2c_{n-1}c_{n+1}\bigr)
\end{aligned}
$$
이다. $c_{-n}^2 = c_n^2$이므로 생성함수와 베셀 적분의 (4)에 의해 $c_n^2$의 $-N$부터 $N$까지의 합은 $1$로 수렴하고, 특히 $|n|$이 커질 때 $c_n$은 $0$으로 수렴한다. 번호를 하나 옮긴 합은 양 끝의 항 두 개만큼만 다르므로 $c_{n-1}^2$의 합과 $c_{n+1}^2$의 합도 $1$로 수렴한다. 또 $k = n + 1$로 두면 $c_{n-1}c_{n+1}$의 합은 1의 합과 $c_{N+1}c_{N-1} - c_{-N}c_{-N-2}$만큼 다르므로 $0$으로 수렴한다. 따라서 오른쪽은 $2x^2$으로 수렴한다.

왼쪽은 $8\sum_{n=1}^{N} n^2c_n^2$이므로 급수는 수렴하고 그 합은 $\frac{2x^2}{8} = \frac{x^2}{4}$이다.

**3.** 2의 급수의 항은 모두 $0$ 이상이므로 $n^2\operatorname{J}_n(x)^2 \le \frac{x^2}{4}$이다. 양쪽의 제곱근을 잡으면 된다.
:::

:::exercise[지수함수가 든 방정식]
$\nu \ge 0$이라 하고 $\mathbb{R}$ 위의 방정식
$$
u'' + \bigl(\exp(-2t) - \nu^2\bigr)u = 0
$$
을 생각한다.

1. $2$번 미분가능한 함수 $y : (0, \infty) \to \mathbb{R}$에 대하여 $u(t) = y(\exp(-t))$로 두자. $u$가 위 방정식의 해인 것은 정확히 $y$가 차수가 $\nu$인 베셀 방정식의 해일 때임을 보여라.
2. $u$가 위 방정식의 해라 하자. $u$가 $[0, \infty)$에서 유계인 것은 정확히 실수 $c$가 있어 $u(t) = c\operatorname{J}_\nu(\exp(-t))$일 때임을 보여라.
3. $\nu = \frac{1}{2}$일 때 해 공간의 기저를 삼각함수와 지수함수로 나타내고, 그 가운데 $[0, \infty)$에서 유계인 것을 골라라.
:::

:::solution
**1.** $x = \exp(-t)$로 두면 $\frac{dx}{dt} = -x$이므로
$$
\begin{aligned}
u'(t) &= -x\,y'(x), \\
u''(t) &= x\bigl(y'(x) + x\,y''(x)\bigr) \\
&= x^2y''(x) + x\,y'(x)
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
&u''(t) + \bigl(\exp(-2t) - \nu^2\bigr)u(t) \\
&\quad = x^2y''(x) + x\,y'(x) \\
&\qquad + (x^2 - \nu^2)y(x)
\end{aligned}
$$
이다. $t$가 $\mathbb{R}$를 지날 때 $x$는 $(0, \infty)$의 모든 수를 지나므로 왼쪽이 늘 $0$인 것은 정확히 오른쪽이 늘 $0$일 때이다.

**2.** $u$가 해이면 $y(x) = u(-\ln x)$로 정한 $y$는 $2$번 미분가능하고 $u(t) = y(\exp(-t))$이므로, 1에 의해 $y$는 베셀 방정식의 해이다. $t$가 $[0, \infty)$를 지날 때 $x$는 $(0, 1]$을 지난다. $u$가 $[0, \infty)$에서 유계이면 $y$는 $(0, 1)$에서 유계이고, [[bessel-differential-equation|베셀 방정식]]의 (3)에 의해 $y = c\operatorname{J}_\nu$인 실수 $c$가 있다.

거꾸로 $u(t) = c\operatorname{J}_\nu(\exp(-t))$이면 1에 의해 해이다. [[bessel-function|베셀 함수]]의 (5)에 의해 $\operatorname{J}_\nu$는 $(0, 1]$에서 유계이므로($\nu \ge 0$이면 $\bigl(\frac{x}{2}\bigr)^\nu \le 1$이다) $u$는 $[0, \infty)$에서 유계이다.

**3.** $\frac{1}{2}$은 정수가 아니므로 베셀 방정식의 (2)에 의해 $\operatorname{J}_{1/2}$과 $\operatorname{J}_{-1/2}$이 베셀 방정식의 해 공간의 기저이다. [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (4)에 $x = \exp(-t)$를 넣고 상수배를 없애면
$$
\begin{aligned}
u_1(t) &= \exp\Bigl(\frac{t}{2}\Bigr)\sin(\exp(-t)), \\
u_2(t) &= \exp\Bigl(\frac{t}{2}\Bigr)\cos(\exp(-t))
\end{aligned}
$$
가 기저이다. 2에 의해 $[0, \infty)$에서 유계인 해는 $u_1$의 상수배뿐이다. 실제로 $|\sin x| \le x$이므로 $t \ge 0$에서 $|u_1(t)| \le \exp(-t/2)$이고, $\cos x \ge \cos 1 > 0$($0 < x \le 1$)이므로 $u_2$는 유계가 아니다.
:::

:::exercise[구면 평균을 두 가지로 계산하기]
$a$는 양수이다. $\mathbb{S}^2$ 위의 함수 $\cos(aw_1)$의 평균을 두 가지로 계산하여
$$
\int_0^{\pi/2} \operatorname{J}_0(a\cos t)\cos t\,dt = \frac{\sin a}{a}
$$
임을 보여라.
:::

:::solution
**첫째 계산.** [[spherical-mean-and-rotations|구면 위의 평균과 회전]]의 (6)에 의해
$$
\begin{aligned}
\mathsf{m}_w(\cos(aw_1)) &= \frac{1}{2}\int_{-1}^1 \cos(as)\,ds \\
&= \frac{\sin a}{a}
\end{aligned}
$$
이다.

**둘째 계산.** 구면 위의 평균과 회전의 (7)을 쓴다. $y((\alpha, t))$의 첫째 좌표는 $\cos t\cos\alpha$이다. 적분하는 함수는 $(\alpha, t)$의 연속함수이므로 [[fubini-theorem-on-a-rectangle|직사각형 위의 푸비니 정리]]의 (5)에 의해 적분의 순서를 바꿀 수 있고
$$
\begin{aligned}
&4\pi\,\mathsf{m}_w(\cos(aw_1)) \\
&\quad = \int_{-\pi/2}^{\pi/2} K(a\cos t)\cos t\,dt, \\
&K(b) = \int_0^{2\pi} \cos(b\cos\alpha)\,d\alpha
\end{aligned}
$$
이다.

$b > 0$이면 [[poisson-integral-for-bessel-functions|베셀 함수의 푸아송 적분]]의 (2)를 $\nu = 0$에 쓰고 $\Gamma(1/2) = \sqrt{\pi}$([[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1))를 넣어
$$
\int_0^\pi \cos(b\cos\alpha)\,d\alpha = \pi\operatorname{J}_0(b)
$$
를 얻는다. $\alpha$를 $2\pi - \alpha$로 바꾸면 $\pi$부터 $2\pi$까지의 적분도 같은 값이므로 $K(b) = 2\pi\operatorname{J}_0(b)$이다. $\operatorname{J}_0(0) = 1$이므로 이 식은 $b = 0$에서도 성립한다. $\operatorname{J}_0(a\cos t)\cos t$는 $t$의 짝함수이므로
$$
\begin{aligned}
&4\pi\,\mathsf{m}_w(\cos(aw_1)) \\
&\quad = 4\pi\int_0^{\pi/2} \operatorname{J}_0(a\cos t)\cos t\,dt
\end{aligned}
$$
이다. 두 계산을 맞추면 원하는 등식이다.
:::

:::exercise[반정수 차수의 항등식]
$P_n$과 $Q_n$은 [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 다항식이고 $x > 0$이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{J}_{5/2}(x)^2 + \operatorname{J}_{-5/2}(x)^2 \\
   &\quad = \frac{2}{\pi x}\Bigl(1 + \frac{3}{x^2} + \frac{9}{x^4}\Bigr)
   \end{aligned}
   $$
2. $0$ 이상인 모든 정수 $n$과 모든 실수 $t$에서
   $$
   \begin{aligned}
   &P_n(t)Q_{n+1}(t) \\
   &\quad - P_{n+1}(t)Q_n(t) = -1
   \end{aligned}
   $$
   임을 보여라.
3. $0$ 이상인 모든 정수 $n$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{J}_{n+1/2}(x)\operatorname{J}_{-n-3/2}(x) \\
   &\qquad + \operatorname{J}_{n+3/2}(x)\operatorname{J}_{-n-1/2}(x) \\
   &\quad = (-1)^{n+1}\,\frac{2}{\pi x}
   \end{aligned}
   $$
:::

:::solution
**1.** 점화식과 반정수 차수의 (5)에서 $p = P_n\bigl(\frac{1}{x}\bigr)$, $q = Q_n\bigl(\frac{1}{x}\bigr)$로 쓰면
$$
\begin{aligned}
&\operatorname{J}_{n+1/2}(x)^2 + \operatorname{J}_{-n-1/2}(x)^2 \\
&\quad = \frac{2}{\pi x}\bigl((p\sin x + q\cos x)^2 \\
&\qquad\qquad + (p\cos x - q\sin x)^2\bigr) \\
&\quad = \frac{2}{\pi x}(p^2 + q^2)
\end{aligned}
$$
이다. $n = 2$이면 $P_2(t) = 3t \cdot t - 1 = 3t^2 - 1$이고 $Q_2(t) = 3t \cdot (-1) - 0 = -3t$이므로
$$
\begin{aligned}
&P_2(t)^2 + Q_2(t)^2 \\
&\quad = 9t^4 - 6t^2 + 1 + 9t^2 \\
&\quad = 1 + 3t^2 + 9t^4
\end{aligned}
$$
이다. $t = \frac{1}{x}$을 넣으면 된다.

**2.** 왼쪽을 $W_n$이라 하자. $W_0 = 1 \cdot (-1) - t \cdot 0 = -1$이다. $n \ge 1$이면 $P_{n+1}$과 $Q_{n+1}$에 점화식을 넣을 때 $(2n + 1)tP_nQ_n$이 지워져
$$
\begin{aligned}
W_n &= -P_nQ_{n-1} + P_{n-1}Q_n \\
&= W_{n-1}
\end{aligned}
$$
이다. 따라서 모든 $n$에서 $W_n = -1$이다.

**3.** $\frac{1}{x}$에서의 $P_n$, $Q_n$, $P_{n+1}$, $Q_{n+1}$의 값을 차례로 $p$, $q$, $p'$, $q'$으로, $\sin x$와 $\cos x$를 $S$와 $C$로 쓰자. 점화식과 반정수 차수의 (5)에 의해 왼쪽은
$$
(-1)^{n+1}\frac{2}{\pi x}
$$
에
$$
\begin{aligned}
&(pS + qC)(p'C - q'S) \\
&\quad - (p'S + q'C)(pC - qS)
\end{aligned}
$$
를 곱한 것이다. 펼치면 $SC$가 든 항은 모두 지워지고
$$
(p'q - pq')(S^2 + C^2) = p'q - pq'
$$
이 남는다. 2에 의해 이 값은 $1$이다.
:::

:::exercise[두 평면파의 내적]
$b_n(x) = \sqrt{\frac{\pi}{2x}}\operatorname{J}_{n+1/2}(x)$이고 $x$와 $y$는 양수이다.

1. $x \ne y$이면 다음이 성립함을 보여라.
   $$
   \begin{aligned}
   &\sum_{n=0}^{\infty} (2n + 1)\,b_n(x)\,b_n(y) \\
   &\quad = \frac{\sin(x - y)}{x - y}
   \end{aligned}
   $$
2. 다음 합을 구하여라.
   $$
   \sum_{n=0}^{\infty} (-1)^n(2n + 1)\,b_n(x)\,b_n(y)
   $$
3. $x = \pi$, $y = \frac{\pi}{2}$일 때 1과 2의 값을 구하고, 짝수 $n$만 더한 합을 구하여라.
:::

:::solution
**1.** $\exp(ixs)\exp(-iys)$를 $[-1, 1]$에서 적분한다. [[plane-wave-expansion|평면파의 르장드르 전개]]의 (3)에 의해
$$
\begin{aligned}
&\exp(ixs)\exp(-iys) \\
&\quad = \sum_{n=0}^{\infty} (2n + 1)\,i^n\,b_n(x) \\
&\qquad\quad \cdot \operatorname{Leg}_n(s)\exp(-iys)
\end{aligned}
$$
이다. 평면파의 전개의 (2)와 [[legendre-equation-and-generating-function|르장드르 방정식과 생성함수]]의 (3)에 의해 $n$번째 항의 절댓값은 $\frac{x^n}{n!}$ 이하이므로, [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)과 (5)에 의해 항마다 적분할 수 있다.

$b_n(y)$와 $\operatorname{Leg}_n(s)$는 실수이므로 평면파의 전개의 (1)의 켤레를 잡으면
$$
\begin{aligned}
&\frac{1}{2}\int_{-1}^1 \exp(-iys)\operatorname{Leg}_n(s)\,ds \\
&\quad = \overline{i^n}\,b_n(y)
\end{aligned}
$$
이다. $i^n\,\overline{i^n} = 1$이므로
$$
\begin{aligned}
&\sum_{n=0}^{\infty} (2n + 1)\,b_n(x)\,b_n(y) \\
&\quad = \frac{1}{2}\int_{-1}^1 \exp(i(x - y)s)\,ds \\
&\quad = \frac{\sin(x - y)}{x - y}
\end{aligned}
$$
이다.

**2.** $\exp(-iys)$ 대신 $\exp(iys)$를 곱한다. 이번에는 $i^n \cdot i^n = (-1)^n$이 나오므로 합은
$$
\begin{aligned}
&\frac{1}{2}\int_{-1}^1 \exp(i(x + y)s)\,ds \\
&\quad = \frac{\sin(x + y)}{x + y}
\end{aligned}
$$
이다.

**3.** $x - y = \frac{\pi}{2}$이고 $x + y = \frac{3\pi}{2}$이므로 1의 값은 $\frac{2}{\pi}$, 2의 값은 $-\frac{2}{3\pi}$이다. 두 급수를 더해 $2$로 나누면 짝수 $n$의 항만 남으므로 그 합은
$$
\frac{1}{2}\Bigl(\frac{2}{\pi} - \frac{2}{3\pi}\Bigr) = \frac{2}{3\pi}
$$
이다.
:::

:::exercise[차수를 반정수로 바꾸면 달라지는 것]
$x$는 양수이다. 정수 차수에서는 모든 정수 $n$에서 $|\operatorname{J}_n(x)| \le 1$이고 $\operatorname{J}_n(x)^2$을 모든 정수 $n$에 걸쳐 더하면 $1$이다. 반정수 차수에서는 어떤지 본다.

1. 다음을 보여라.
   $$
   \sum_{n=0}^{\infty} (2n + 1)\operatorname{J}_{n+1/2}(x)^2 = \frac{2x}{\pi}
   $$
2. $n$이 $0$ 이상인 정수를 지날 때 $|\operatorname{J}_{-n-1/2}(x)|$가 유계가 아님을 보여라.
3. $\operatorname{J}_{n+1/2}(x)^2 + \operatorname{J}_{-n-1/2}(x)^2$의 $n \ge 0$에 대한 급수가 발산함을 보여라.
:::

:::solution
**1.** [[plane-wave-expansion|평면파의 르장드르 전개]]의 (6)에서 $b_n(x)^2 = \frac{\pi}{2x}\operatorname{J}_{n+1/2}(x)^2$이므로 양쪽에 $\frac{2x}{\pi}$를 곱하면 된다.

**2.** 1의 급수가 수렴하므로 $n$이 커질 때 $(2n + 1)\operatorname{J}_{n+1/2}(x)^2$은 $0$으로 수렴하고([[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (1)), 따라서 $\operatorname{J}_{n+1/2}(x)$도 $0$으로 수렴한다.

실수 $B$가 있어 $0$ 이상인 모든 정수 $n$에서 $|\operatorname{J}_{-n-1/2}(x)| \le B$라고 하자. 문제 "반정수 차수의 항등식"의 3에 의해
$$
\begin{aligned}
\frac{2}{\pi x} &\le |\operatorname{J}_{n+1/2}(x)|\,|\operatorname{J}_{-n-3/2}(x)| \\
&\quad + |\operatorname{J}_{n+3/2}(x)|\,|\operatorname{J}_{-n-1/2}(x)| \\
&\le B\bigl(|\operatorname{J}_{n+1/2}(x)| \\
&\qquad + |\operatorname{J}_{n+3/2}(x)|\bigr)
\end{aligned}
$$
이다. 오른쪽은 $0$으로 수렴하는데 왼쪽은 $n$에 관계없는 양수이므로 모순이다.

**3.** 급수가 수렴하면 항이 $0$으로 수렴하므로 $\operatorname{J}_{-n-1/2}(x)$도 $0$으로 수렴하고, 특히 유계이다. 이것은 2와 모순이다. 정수 차수에서는 $\operatorname{J}_{-n} = (-1)^n\operatorname{J}_n$이어서 음의 차수도 작지만, 반정수 차수에서는 그렇지 않다.
:::
