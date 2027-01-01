---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-01
---

:::exercise[발산하는 급수로 값 구하기]
$x > 0$에서
$$
F(x) = \int_0^\infty \frac{\exp(-xt)}{1 + t^2}\,dt
$$
로 둔다.

1. $0$ 이상인 모든 정수 $N$에 대하여
   $$
   \begin{aligned}
   &F(x) - \sum_{n=0}^{N-1} \frac{(-1)^n(2n)!}{x^{2n+1}} \\
   &\quad = (-1)^N R_N(x), \\
   &0 < R_N(x) < \frac{(2N)!}{x^{2N+1}}
   \end{aligned}
   $$
   인 $R_N(x)$가 있음을 보이고, $F$의 점근 전개를 적어라.
2. 이 전개의 급수는 어느 $x > 0$에서도 수렴하지 않음을 보여라.
3. $N = 3$과 $N = 4$를 써서 $F(10)$이 들어 있는 길이 $0.0001$ 이하의 구간을 구하여라.
:::

:::solution
**1.** 등비합의 공식에 의해 모든 실수 $t$에서
$$
\begin{aligned}
\frac{1}{1 + t^2} &= \sum_{n=0}^{N-1} (-1)^nt^{2n} \\
&\quad + (-1)^N\frac{t^{2N}}{1 + t^2}
\end{aligned}
$$
이다. [[oscillatory-integral-with-an-endpoint-singularity|끝점에 특이점이 있는 진동 적분]]의 (1)을 $\mu = 2n + 1$, $\lambda = x$에 쓰면 $\int_0^\infty t^{2n}\exp(-xt)\,dt = (2n)!\,x^{-2n-1}$이다. 따라서
$$
R_N(x) = \int_0^\infty \frac{t^{2N}}{1 + t^2}\exp(-xt)\,dt
$$
로 두면 등식이 성립한다. $t > 0$에서 적분하는 함수는 양수이고 $t^{2N}\exp(-xt)$보다 작으므로 부등식도 성립한다.

$n = N - 1$까지의 합과 $F(x)$의 차의 절댓값이 $(2N)!\,x^{-(2N+1)}$ 이하이므로 [[asymptotic-expansion|점근 전개]]의 (2)에 의해 $F$는 급수 $\sum (-1)^n(2n)!\,x^{-(2n+1)}$을 점근 전개로 갖는다.

**2.** $n$번째 항의 절댓값을 $t_n$이라 하면
$$
\frac{t_{n+1}}{t_n} = \frac{(2n + 1)(2n + 2)}{x^2}
$$
이고 $n$이 충분히 크면 이 비는 $1$보다 크다. 항이 $0$으로 수렴하지 않으므로 급수는 발산한다([[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (2)).

**3.** $N = 3$이면 합은
$$
0.1 - 0.002 + 0.00024 = 0.09824
$$
이고 $R_3(10) > 0$이므로 $F(10) < 0.09824$이다. $N = 4$이면 합에서 $\frac{6!}{10^7} = 0.000072$를 더 뺀 $0.098168$이고 $R_4(10) > 0$이므로 $F(10) > 0.098168$이다. 따라서
$$
0.098168 < F(10) < 0.09824
$$
이다. 구간의 길이는 $0.000072$이다.
:::

:::exercise[구간 밖에서 르장드르 다항식이 커지는 빠르기]
$y > 1$이고 $w = \sqrt{y^2 - 1}$이라 하자.

1. $n$이 커질 때
   $$
   \frac{\sqrt{n}\,\operatorname{Leg}_n(y)}{(y + w)^n}
   $$
   이 $\displaystyle\frac{1}{\sqrt{2\pi}}\sqrt{\frac{y + w}{w}}$로 수렴함을 보여라.
2. $y = \frac{5}{4}$일 때 1이 말하는 것을 적어라.
:::

:::solution
**1.** [[laplace-integral-for-legendre-polynomials|르장드르 다항식의 라플라스 적분]]의 (1)의 (ii)에 의해
$$
\operatorname{Leg}_n(y) = \frac{1}{\pi}\int_0^\pi (y + w\cos s)^n\,ds
$$
이다. $w < y$이므로 $[0, \pi]$에서 $y + w\cos s > 0$이고, $\varphi(s) = \ln(y + w\cos s)$로 두면 적분하는 함수는 $\exp(n\varphi(s))$이다. $\cos$은 $[0, \pi]$에서 순감소하므로 $0 < s \le \pi$이면 $\varphi(s) < \varphi(0)$이다. 또
$$
\begin{aligned}
\varphi'(s) &= \frac{-w\sin s}{y + w\cos s}, \\
\varphi'(0) &= 0, \\
\varphi''(0) &= -\frac{w}{y + w} < 0
\end{aligned}
$$
이다. [[laplace-method|라플라스 방법]]의 (1)에 의해 그 항목의 조건 (가)와 (나)가 성립하고, 최대점 $0$은 왼쪽 끝점이므로 라플라스 방법의 (4)를 $a = 1$에 쓰면
$$
\sqrt{n}\,(y + w)^{-n}\int_0^\pi \exp(n\varphi(s))\,ds
$$
는 $\frac{1}{2}\sqrt{\frac{2\pi(y + w)}{w}}$로 수렴한다. $\pi$로 나누면 원하는 극한이다.

**2.** $w = \frac{3}{4}$이고 $y + w = 2$이므로 $\sqrt{n}\,2^{-n}\operatorname{Leg}_n\bigl(\frac{5}{4}\bigr)$은
$$
\frac{1}{\sqrt{2\pi}}\sqrt{\frac{8}{3}} = \frac{2}{\sqrt{3\pi}}
$$
로 수렴한다. 이 값은 약 $0.651$이다. $[-1, 1]$에서는 $|\operatorname{Leg}_n| \le 1$인데, 구간을 조금만 벗어난 $\frac{5}{4}$에서는 $\frac{2^n}{\sqrt{n}}$의 빠르기로 커진다.
:::

:::exercise[이계도함수가 0인 정류점]
[[stationary-phase|정지 위상 방법]]의 (2)에서 $a(c) = 0$이면 실수 $C$가 있어 모든 $x > 0$에서 $|I(x)| \le \frac{C}{x}$이다. $\varphi''(c) \ne 0$이라는 가정을 빼면 이 결론이 성립하지 않음을 다음 적분으로 보인다.
$$
I(x) = \int_{-1}^1 t\exp(ixt^3)\,dt
$$

1. 모든 $x > 0$에서 다음을 보여라.
   $$
   \Bigl|I(x) - \frac{i\,\Gamma(2/3)}{\sqrt{3}}\,x^{-2/3}\Bigr| \le \frac{4}{3x}
   $$
2. 모든 $x > 0$에서 $|I(x)| \le \frac{C}{x}$인 실수 $C$는 없음을 보여라.
:::

:::solution
**1.** $t$를 $-t$로 바꾸면 $[-1, 0]$ 위의 적분은 $-\int_0^1 t\exp(-ixt^3)\,dt$이므로
$$
\begin{aligned}
&I(x) = K(x) - \overline{K(x)} = 2i\operatorname{Im} K(x), \\
&K(x) = \int_0^1 t\exp(ixt^3)\,dt
\end{aligned}
$$
이다. $t = s^{1/3}$으로 치환하면([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (1))
$$
K(x) = \frac{1}{3}\int_0^1 s^{-1/3}\exp(ixs)\,ds
$$
이다. 오른쪽은 $(0, 1]$ 위의 이상적분이다. [[oscillatory-integral-with-an-endpoint-singularity|끝점에 특이점이 있는 진동 적분]]의 (5)를 $\mu = \frac{2}{3}$, $b = 1$, $g = 1$, $\sigma = 1$에 쓴다. $g' = 0$이므로 $D = 0$으로 잡을 수 있고 그때 $C = 2$이다. 따라서
$$
\begin{aligned}
&\Bigl|K(x) - \frac{1}{3}\Gamma\Bigl(\frac{2}{3}\Bigr)\exp\Bigl(\frac{i\pi}{3}\Bigr)x^{-2/3}\Bigr| \\
&\quad \le \frac{2}{3x}
\end{aligned}
$$
이다. 허수부를 잡아 $2i$를 곱하면, $\sin\frac{\pi}{3} = \frac{\sqrt{3}}{2}$이므로 원하는 부등식을 얻는다.

**2.** 1에 의해
$$
x\,|I(x)| \ge \frac{\Gamma(2/3)}{\sqrt{3}}\,x^{1/3} - \frac{4}{3}
$$
이고 $\Gamma(2/3) > 0$이므로 오른쪽은 $x$가 커질 때 위로 유계가 아니다. 따라서 그런 $C$는 없다.

여기서 $\varphi(t) = t^3$이고 정류점은 $c = 0$ 하나이며 $a(t) = t$는 $a(0) = 0$이다. 정지 위상 방법의 (2)의 다른 가정은 모두 성립하고 $\varphi''(0) = 0$인 것만 다르다.
:::

:::exercise[두 베셀 함수의 곱]
1. 실수 $C$가 있어 모든 $x \ge 1$에서
   $$
   \Bigl|x\operatorname{J}_0(x)\operatorname{J}_1(x) + \frac{\cos(2x)}{\pi}\Bigr| \le \frac{C}{x}
   $$
   임을 보여라.
2. $(0, \infty)$ 위의 이상적분 $\displaystyle\int_0^\infty \operatorname{J}_0(x)\operatorname{J}_1(x)\,dx$가 수렴함을 보이고 그 값을 구하여라.
:::

:::solution
**1.** $A = \sqrt{\frac{2}{\pi x}}$, $\omega = x - \frac{\pi}{4}$로 쓰자. $\cos\bigl(\omega - \frac{\pi}{2}\bigr) = \sin\omega$이므로 [[bessel-function-asymptotics|베셀 함수의 점근 전개]]의 (1)에 의해 실수 $C_1$이 있어 $x \ge 1$에서
$$
\begin{aligned}
\operatorname{J}_0(x) &= A\cos\omega + r_0, \\
\operatorname{J}_1(x) &= A\sin\omega + r_1, \\
|r_0|, |r_1| &\le C_1x^{-3/2}
\end{aligned}
$$
이다. $A \le x^{-1/2}$이므로 두 값의 곱과 $A^2\cos\omega\sin\omega$의 차의 절댓값은
$$
\begin{aligned}
&A|r_0| + A|r_1| + |r_0r_1| \\
&\quad \le 2C_1x^{-2} + C_1^2x^{-3} \\
&\quad \le (2C_1 + C_1^2)x^{-2}
\end{aligned}
$$
이하이다. 한편
$$
\begin{aligned}
A^2\cos\omega\sin\omega &= \frac{1}{\pi x}\sin(2\omega) \\
&= \frac{1}{\pi x}\sin\Bigl(2x - \frac{\pi}{2}\Bigr) \\
&= -\frac{\cos(2x)}{\pi x}
\end{aligned}
$$
이다. 양쪽에 $x$를 곱하면 $C = 2C_1 + C_1^2$으로 원하는 부등식이 성립한다.

**2.** $\operatorname{J}_0' = -\operatorname{J}_1$이므로([[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (2)) $\bigl(-\frac{1}{2}\operatorname{J}_0^2\bigr)' = \operatorname{J}_0\operatorname{J}_1$이다. $0$에서 오른쪽에서 $\operatorname{J}_0(x)$는 $1$로 수렴하고([[bessel-function|베셀 함수]]의 (4)의 (ii)), $x$가 커질 때는 1에서 쓴 식에 의해 $0$으로 수렴한다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 이상적분은 수렴하고 그 값은 $0 - \bigl(-\frac{1}{2}\bigr) = \frac{1}{2}$이다.
:::

:::exercise[차수와 상관없는 적분값]
$0$ 이상인 모든 정수 $n$에서 $(0, \infty)$ 위의 이상적분이 수렴하고
$$
\int_0^\infty \operatorname{J}_n(x)\,dx = 1
$$
임을 다음 차례로 보여라.

1. $n = 1$일 때 성립한다.
2. $\displaystyle\int_0^\infty \frac{\operatorname{J}_1(x)}{x}\,dx$는 절대수렴하고 그 값은 $1$이다. (양수 $s$에서 $\exp(-sx)\operatorname{J}_0(x)$의 적분을 부분적분으로 바꾼 뒤 $s$를 $0$으로 보낸다.)
3. $n = 0$일 때 성립한다.
4. $n \ge 2$일 때도 성립한다.
:::

:::solution
[[bessel-function-asymptotics|베셀 함수의 점근 전개]]의 (1)에 의해, $0$ 이상인 정수 $n$마다 실수 $C_n$이 있어 $x \ge 1$에서 $|\operatorname{J}_n(x)| \le C_nx^{-1/2}$이다. 특히 $x$가 커질 때 $\operatorname{J}_n(x)$는 $0$으로 수렴한다. 도함수의 이상적분에는 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)를 쓴다.

**1.** $\operatorname{J}_1 = (-\operatorname{J}_0)'$이므로([[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (2)) 값은 $0 - (-\operatorname{J}_0(0)) = 1$이다.

**2.** $h(x) = \frac{\operatorname{J}_1(x)}{x}$로 두자. [[poisson-integral-for-bessel-functions|베셀 함수의 푸아송 적분]]의 (3)의 (i)에 의해 $|h(x)| \le \frac{1}{2}$이고, $x \ge 1$이면 $|h(x)| \le C_1x^{-3/2}$이다. 따라서 $h$의 이상적분은 절대수렴한다([[p-integrals|p-적분]], [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)과 (7)).

점화식과 반정수 차수의 (2)에 의해 $\operatorname{J}_0 = \operatorname{J}_1' + h$이다. $s > 0$이면 $\exp(-sx)\operatorname{J}_1(x)$의 두 끝값이 $0$이므로 부분적분하여
$$
\begin{aligned}
&\int_0^\infty \exp(-sx)\operatorname{J}_0(x)\,dx \\
&\quad = s\int_0^\infty \exp(-sx)\operatorname{J}_1(x)\,dx \\
&\qquad + \int_0^\infty \exp(-sx)h(x)\,dx
\end{aligned}
$$
를 얻는다. [[integrals-of-bessel-functions|베셀 함수가 든 적분]]의 (2)에 의해 왼쪽은 $\frac{1}{\sqrt{s^2 + 1}}$이고, 오른쪽 첫 항은 $0$과 $s$ 사이에 있다.

$s = \frac{1}{k}$($k$는 자연수)로 두고 $k$를 키우자. $|\exp(-x/k)h(x)| \le |h(x)|$이고, $[c, d] \subseteq (0, \infty)$에서
$$
\begin{aligned}
&|\exp(-x/k)h(x) - h(x)| \\
&\quad \le \frac{1}{2}\bigl(1 - \exp(-d/k)\bigr)
\end{aligned}
$$
이므로 $[c, d]$ 위에서 고르게 수렴한다. [[limits-of-improper-integrals|이상적분과 극한의 순서]]의 (2)에 의해 오른쪽 둘째 항은 $\int_0^\infty h$로 수렴한다. 왼쪽은 $1$로, 오른쪽 첫 항은 $0$으로 수렴하므로 $\int_0^\infty h = 1$이다.

**3.** $\operatorname{J}_0 = \operatorname{J}_1' + h$이고 $\operatorname{J}_1$은 두 끝에서 $0$으로 수렴하므로 $\operatorname{J}_1'$의 이상적분은 $0$이다. 2에 의해 $\operatorname{J}_0$의 이상적분은 수렴하고 그 값은 $0 + 1 = 1$이다.

**4.** $n \ge 1$이면 $\operatorname{J}_{n+1} = \operatorname{J}_{n-1} - 2\operatorname{J}_n'$이고, $\operatorname{J}_n$은 두 끝에서 $0$으로 수렴하므로 $\operatorname{J}_n'$의 이상적분은 $0$이다. 따라서 $\operatorname{J}_{n-1}$의 이상적분이 수렴하고 값이 $1$이면 $\operatorname{J}_{n+1}$의 이상적분도 그렇다. 3에서 시작하면 짝수 $n$에서, 1에서 시작하면 홀수 $n$에서 모두 성립한다.
:::

:::exercise[일차식이 계수인 방정식의 유계인 해]
1. $a > 0$이고 $b$가 실수이며 $k$가 $k^3 = a$인 양수일 때, $y(x) = \operatorname{Ai}\bigl(k(x + \frac{b}{a})\bigr)$가 $\mathbb{R}$ 위에서 $y'' = (ax + b)y$의 해임을 보여라.
2. $y$가 $\mathbb{R}$ 위에서 $y'' = xy$의 해이고 $[0, \infty)$에서 유계이면 $y$는 $\operatorname{Ai}$의 상수배임을 보여라. ($\operatorname{Ai}$의 상수배를 빼서 $0$에서의 값을 $0$으로 만들고 제곱의 이계도함수를 본다.)
3. $E$를 실수라 하자. $[0, \infty)$ 위에서
   $$
   -y'' + xy = Ey, \qquad y(0) = 0
   $$
   이고 유계이며 영함수가 아닌 $y$가 있는 것은 정확히 $\operatorname{Ai}(-E) = 0$일 때임을 보여라. 그런 $E$는 모두 양수이고, 그 전체의 집합은 위로 유계가 아님을 보여라.
:::

:::solution
**1.** $z = k\bigl(x + \frac{b}{a}\bigr)$로 쓰면 [[airy-function|에어리 함수]]의 (1)에 의해
$$
\begin{aligned}
y''(x) &= k^2\operatorname{Ai}''(z) \\
&= k^2z\operatorname{Ai}(z) \\
&= k^3\Bigl(x + \frac{b}{a}\Bigr)y(x) \\
&= (ax + b)y(x)
\end{aligned}
$$
이다.

**2.** [[airy-function-asymptotics|에어리 함수의 점근 전개]]의 (3)에 의해 $\operatorname{Ai}$는 $[0, \infty)$에서 양수이고 순감소하므로 유계이다. $c = \frac{y(0)}{\operatorname{Ai}(0)}$으로 두면 $v = y - c\operatorname{Ai}$는 $y'' = xy$의 해이고 $[0, \infty)$에서 유계이며 $v(0) = 0$이다. $p = v^2$으로 두면 $p'(0) = 2v(0)v'(0) = 0$이고 $x \ge 0$에서
$$
\begin{aligned}
p''(x) &= 2v'(x)^2 + 2v(x)v''(x) \\
&= 2v'(x)^2 + 2xv(x)^2 \ge 0
\end{aligned}
$$
이므로 $p'$은 $[0, \infty)$에서 단조증가하고 $0$ 이상이다.

$p'(x_0) > 0$인 $x_0 > 0$이 있으면, $x \ge x_0$에서 $p'(x) \ge p'(x_0)$이므로 [[mean-value-theorem|평균값 정리]]에 의해
$$
p(x) \ge p(x_0) + p'(x_0)(x - x_0)
$$
이다. 이것은 $p$가 $[0, \infty)$에서 유계라는 것과 모순이다. 따라서 $[0, \infty)$에서 $p' = 0$이고 $p = p(0) = 0$이다. 곧 $[0, \infty)$에서 $v = 0$이고, 특히 $v(1) = v'(1) = 0$이다. [[linear-equation-of-order-n|n계 선형 방정식의 존재와 유일성]]의 (3)에 의해 $v$는 $\mathbb{R}$에서 영함수이고 $y = c\operatorname{Ai}$이다.

**3.** 방정식은 $y'' = (x - E)y$이다. $y$가 $[0, \infty)$ 위의 유계인 해라 하자. 존재와 유일성의 (3)에 의해 $y$는 $\mathbb{R}$ 위의 해로 이어지고, $Y(z) = y(z + E)$는 $\mathbb{R}$ 위에서 $Y'' = zY$의 해이다. $Y$는 $[-E, \infty)$에서 유계이고 닫힌구간에서는 언제나 유계이므로 $[0, \infty)$에서도 유계이다. 2에 의해 $Y = c\operatorname{Ai}$이고 $y(x) = c\operatorname{Ai}(x - E)$이다. $y$가 영함수가 아니면 $c \ne 0$이고, $y(0) = 0$에서 $\operatorname{Ai}(-E) = 0$을 얻는다.

거꾸로 $\operatorname{Ai}(-E) = 0$이면 $y(x) = \operatorname{Ai}(x - E)$는 1에 의해 해이고 $y(0) = 0$이며 유계이다. $\operatorname{Ai}(0) \ne 0$이므로 $y(E) \ne 0$이고, 아래에서 보듯 $E > 0$이므로 $y$는 $[0, \infty)$에서 영함수가 아니다.

에어리 함수의 점근 전개의 (4)에 의해 $\operatorname{Ai}$의 영점은 모두 음수이므로 $E > 0$이고, 모든 실수 $r$에 대하여 $r$보다 작은 영점이 있으므로 이런 $E$의 집합은 위로 유계가 아니다.
:::

:::exercise[경계에서 0이 되는지와 계수의 크기]
$j_n = j_{0,n}$으로 쓴다. $[0, 1]$ 위의 연속함수 $g$에 대하여 [[fourier-bessel-expansion|푸리에–베셀 전개]]의 (2)에서 $\nu = 0$일 때의 계수를 $a_n$이라 하자.

1. $g = 1$이면 $a_n = \dfrac{2}{j_n\operatorname{J}_1(j_n)}$이고, $(-1)^{n-1}\sqrt{n}\,a_n$이 $\sqrt{2}$로 수렴함을 보여라.
2. $g(x) = 1 - x^2$이면 $a_n = \dfrac{8}{j_n^3\operatorname{J}_1(j_n)}$이고, $(-1)^{n-1}n^{5/2}a_n$이 $\dfrac{4\sqrt{2}}{\pi^2}$로 수렴함을 보여라.
3. $|a_n|$의 급수는 1에서 발산하고 2에서 수렴함을 보여라.
:::

:::solution
$n$이 커질 때 $j_n - \bigl(n - \frac{1}{4}\bigr)\pi$가 $0$으로 수렴하므로([[asymptotics-of-bessel-zeros|베셀 함수의 영점의 점근 공식]]의 (2)) $\frac{n}{j_n}$은 $\frac{1}{\pi}$로 수렴한다. 또 $q_n = (-1)^{n-1}\sqrt{j_n}\operatorname{J}_1(j_n)$은 $\sqrt{\frac{2}{\pi}}$로 수렴한다(점근 공식의 (4)).

**1.** [[integrals-of-bessel-functions|베셀 함수가 든 적분]]의 (1)에 $\nu = 0$, $a = j_n$, $r = 1$을 넣으면
$$
\int_0^1 x\operatorname{J}_0(j_nx)\,dx = \frac{\operatorname{J}_1(j_n)}{j_n}
$$
이고, $\frac{2}{\operatorname{J}_1(j_n)^2}$를 곱하면 $a_n$의 식을 얻는다. 따라서
$$
(-1)^{n-1}\sqrt{n}\,a_n = \frac{2}{q_n}\sqrt{\frac{n}{j_n}}
$$
이고 이것은 $2\sqrt{\frac{\pi}{2}}\cdot\frac{1}{\sqrt{\pi}} = \sqrt{2}$로 수렴한다.

**2.** [[bessel-recurrence-relations|베셀 함수의 점화식과 반정수 차수]]의 (1)에 의해 $(x^2\operatorname{J}_2(x))' = x^2\operatorname{J}_1(x)$이고 $(x\operatorname{J}_1(x))' = x\operatorname{J}_0(x)$이다. 그래서 $1 - x^2$을 미분하고 $x\operatorname{J}_0(j_nx)$를 적분하는 부분적분을 하면, 끝점의 항은 $0$이고
$$
\begin{aligned}
&\int_0^1 x(1 - x^2)\operatorname{J}_0(j_nx)\,dx \\
&\quad = \frac{2}{j_n}\int_0^1 x^2\operatorname{J}_1(j_nx)\,dx \\
&\quad = \frac{2}{j_n^2}\operatorname{J}_2(j_n)
\end{aligned}
$$
이다. $\operatorname{J}_0(j_n) = 0$이므로 점화식과 반정수 차수의 (2)에 의해 $\operatorname{J}_2(j_n) = \frac{2}{j_n}\operatorname{J}_1(j_n)$이다. 따라서 적분은 $\frac{4}{j_n^3}\operatorname{J}_1(j_n)$이고 $a_n$의 식을 얻는다. 이제
$$
(-1)^{n-1}n^{5/2}a_n = \frac{8}{q_n}\Bigl(\frac{n}{j_n}\Bigr)^{5/2}
$$
이고 이것은 $8\sqrt{\frac{\pi}{2}}\cdot\pi^{-5/2} = \frac{4\sqrt{2}}{\pi^2}$로 수렴한다.

**3.** 1에 의해 $n$이 충분히 크면 $|a_n| \ge \frac{1}{\sqrt{n}}$이고, $\frac{1}{\sqrt{n}}$의 급수는 발산하므로 $|a_n|$의 급수도 발산한다. 2에 의해 $n$이 충분히 크면 $|a_n| \le n^{-5/2}$이고($\frac{4\sqrt{2}}{\pi^2} < 1$이다) $n^{-5/2}$의 급수는 수렴하므로 $|a_n|$의 급수도 수렴한다([[p-series|p-급수]]의 (1)과 [[comparison-test|비교 판정법]]).

$1 - x^2$은 $x = 1$에서 $\operatorname{J}_0(j_nx)$들처럼 $0$이지만 상수함수 $1$은 그렇지 않다. 그 차이가 계수가 줄어드는 빠르기에 나타난다.
:::
