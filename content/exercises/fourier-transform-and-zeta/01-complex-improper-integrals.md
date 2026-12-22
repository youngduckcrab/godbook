---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-22
---

:::exercise[코사인의 제곱을 곱한 감소하는 지수함수]
1. $c_0$이 $\operatorname{Re} c_0 < 0$인 복소수이면 $[0, \infty)$ 위의 $\exp(c_0 t)$의 이상적분이 수렴하고 그 값이 $-1/c_0$임을 보여라.
2. 다음 두 이상적분이 수렴함을 보이고 값을 구하여라.
   $$
   \begin{gathered}
   \int_0^\infty \exp(-t)\,(\cos t)^2\,dt, \\
   \int_0^\infty \exp(-t)\,(\sin t)^2\,dt
   \end{gathered}
   $$
:::

:::solution
**1.** $\operatorname{Re} c_0 \ne 0$이므로 $c_0 \ne 0$이다. $G(t) = \exp(c_0 t)/c_0$으로 정한 $G : [0, \infty) \to \mathbb{C}$는 연속미분가능하고 $G'(t) = \exp(c_0 t)$이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (4), (8)). 왼쪽 끝값은 $G(0) = 1/c_0$이다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (6)에 의해
$$
|G(t)| = \frac{\exp(t \operatorname{Re} c_0)}{|c_0|}
$$
이고, $\operatorname{Re} c_0 < 0$이므로 오른쪽은 $\infty$에서 $0$으로 수렴한다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)). 따라서 $G$의 오른쪽 끝값은 $0$이다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (9)의 (ii)). [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (4)에 의해 이상적분은 수렴하고 값은 $0 - 1/c_0 = -1/c_0$이다.

**2.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $(\cos t)^2 = \frac{1}{2}(1 + \cos(2t))$이고 $(\sin t)^2 = \frac{1}{2}(1 - \cos(2t))$이다. 또 $\exp(-t)\cos(2t)$는 $\exp((-1 + 2i)t)$의 실수부이다(실변수 복소수값 함수의 미분의 (8)). 1을 $c_0 = -1$과 $c_0 = -1 + 2i$에 쓰면 두 이상적분이 수렴하고
$$
\begin{gathered}
\int_0^\infty \exp(-t)\,dt = 1, \\
\int_0^\infty \exp((-1 + 2i)t)\,dt = \frac{1}{1 - 2i} \\
= \frac{1 + 2i}{5}
\end{gathered}
$$
이다. 실수부를 취하면 $\int_0^\infty \exp(-t)\cos(2t)\,dt = \frac{1}{5}$이다. 복소수값 함수의 이상적분의 (5)에 의해 구하는 두 이상적분은 수렴하고, 값은 차례로
$$
\begin{gathered}
\frac{1}{2}\Bigl(1 + \frac{1}{5}\Bigr) = \frac{3}{5}, \\
\frac{1}{2}\Bigl(1 - \frac{1}{5}\Bigr) = \frac{2}{5}
\end{gathered}
$$
이다. 두 값의 합은 $\int_0^\infty \exp(-t)\,dt = 1$과 맞는다.
:::

:::exercise[옮긴 함수의 가장 작은 상수]
실수 $x$에서의 값이
$$
f(x) = \frac{1}{x^2 - 2x + 2}
$$
인 함수 $f : \mathbb{R} \to \mathbb{R}$를 생각한다.

1. $f$가 상수 $4$로 알맞게 감소함을 보이고 $\int_{-\infty}^{\infty} f$를 구하여라.
2. $f$가 상수 $A$로 알맞게 감소하는 실수 $A \ge 0$ 가운데 가장 작은 것을 구하여라.
:::

:::solution
**1.** $x^2 - 2x + 2 = 1 + (x - 1)^2 > 0$이므로 $f$는 정해지고 연속이며, $g(x) = 1/(1 + x^2)$로 두면 $f(x) = g(x - 1)$이다. $g$는 상수 $1$로 알맞게 감소하므로 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (3)의 (ii)를 $k = -1$로 쓰면 $f$는 상수 $2(1 + 1) \cdot 1 = 4$로 알맞게 감소한다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i)과 알맞게 감소하는 함수의 (1)의 (i)에 의해
$$
\int_{-\infty}^{\infty} f = \int_{-\infty}^{\infty} g = \pi
$$
이다.

**2.** $x^2 - 2x + 2$와 $1 + x^2$은 양수이므로, $f$가 상수 $A$로 알맞게 감소하는 것은 정확히 모든 실수 $x$에서
$$
\begin{aligned}
q(x) &= A(x^2 - 2x + 2) \\
&\quad - (1 + x^2) \\
&= (A - 1)x^2 - 2Ax + (2A - 1)
\end{aligned}
$$
가 $0$ 이상일 때이다. $q(1) = A - 2$이므로 $A \ge 2$여야 한다. $A \ge 2$이면 $A - 1 > 0$이고
$$
\begin{aligned}
&(A - 1)\,q(x) \\
&\quad = \bigl((A - 1)x - A\bigr)^2 \\
&\qquad + (A - 1)(2A - 1) - A^2 \\
&\quad = \bigl((A - 1)x - A\bigr)^2 \\
&\qquad + A^2 - 3A + 1
\end{aligned}
$$
이다. 제곱은 $x = A/(A - 1)$에서 $0$이 되므로, 모든 $x$에서 $q(x) \ge 0$인 것은 정확히 $A^2 - 3A + 1 \ge 0$일 때이다. 이차식 $A^2 - 3A + 1$의 두 근은 $\frac{3 - \sqrt{5}}{2}$와 $\frac{3 + \sqrt{5}}{2}$이고, 앞의 근은 $1$보다 작다. 따라서 $A \ge 2$에서 이 조건은 $A \ge \frac{3 + \sqrt{5}}{2}$와 같고, $\frac{3 + \sqrt{5}}{2} > 2$이므로 가장 작은 상수는
$$
A = \frac{3 + \sqrt{5}}{2} = 2.618\ldots
$$
이다. 1에서 얻은 상수 $4$는 쓸 수 있는 상수이지만 가장 작은 것은 아니다.
:::

:::exercise[거듭제곱을 곱한 지수함수의 이상적분]
$c_0$을 $\operatorname{Re} c_0 < 0$인 복소수라 하자.

1. $0$ 이상인 모든 정수 $n$에서 $[0, \infty)$ 위의 $t^n \exp(c_0 t)$의 이상적분이 수렴하고
   $$
   \int_0^\infty t^n \exp(c_0 t)\,dt = \frac{n!}{(-c_0)^{n+1}}
   $$
   임을 $n$에 대한 귀납법으로 보여라. 앞 문제 '코사인의 제곱을 곱한 감소하는 지수함수'의 1을 써도 된다.
2. 다음 두 이상적분의 값을 구하여라.
   $$
   \begin{gathered}
   \int_0^\infty t^3 \exp(-t)\cos t\,dt, \\
   \int_0^\infty t^3 \exp(-t)\sin t\,dt
   \end{gathered}
   $$
:::

:::solution
**1.** $n = 0$이면 앞 문제 '코사인의 제곱을 곱한 감소하는 지수함수'의 1이다. $n \ge 1$이고 $n - 1$에서 성립한다고 하자. $u(t) = t^n$, $v(t) = \exp(c_0 t)/c_0$으로 정한 $u, v : [0, \infty) \to \mathbb{C}$는 연속미분가능하고
$$
\begin{gathered}
u(t)v'(t) = t^n \exp(c_0 t), \\
u'(t)v(t) = \frac{n}{c_0}\,t^{n-1}\exp(c_0 t)
\end{gathered}
$$
이다([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (3), (4), (8)). $n \ge 1$이므로 $uv$의 왼쪽 끝값은 $u(0)v(0) = 0$이다. 또
$$
|u(t)v(t)| = \frac{t^n \exp(t\operatorname{Re} c_0)}{|c_0|}
$$
이고 $\operatorname{Re} c_0 < 0$이므로 오른쪽은 $\infty$에서 $0$으로 수렴한다([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)). 따라서 $uv$의 오른쪽 끝값도 $0$이다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (9)의 (ii)). 귀납 가정에 의해 $u'v$의 이상적분이 수렴하므로, [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (5)에 의해 $uv'$의 이상적분도 수렴하고
$$
\begin{aligned}
&\int_0^\infty t^n \exp(c_0 t)\,dt \\
&\quad = -\frac{n}{c_0}\int_0^\infty t^{n-1}\exp(c_0 t)\,dt \\
&\quad = \frac{n}{-c_0}\cdot\frac{(n-1)!}{(-c_0)^n} \\
&\quad = \frac{n!}{(-c_0)^{n+1}}
\end{aligned}
$$
이다.

**2.** $c_0 = -1 + i$로 두면 $\operatorname{Re} c_0 = -1 < 0$이고, $t^3\exp(c_0 t)$의 실수부와 허수부는 $t^3\exp(-t)\cos t$와 $t^3\exp(-t)\sin t$이다. $(1 - i)^2 = -2i$이므로 $(1 - i)^4 = -4$이고, 1에 의해
$$
\begin{aligned}
&\int_0^\infty t^3 \exp((-1 + i)t)\,dt \\
&\quad = \frac{3!}{(1 - i)^4} = -\frac{3}{2}
\end{aligned}
$$
이다. 실수부와 허수부를 취하면 첫째 값은 $-\frac{3}{2}$, 둘째 값은 $0$이다.
:::

:::exercise[역수 치환으로 없어지는 로그의 이상적분]
1. $(0, \infty)$ 위의 $\frac{\ln x}{1 + x^2}$의 이상적분이 수렴하고 그 값이 $0$임을 보여라.
2. 양의 실수 $s$에 대하여
   $$
   \int_0^\infty \frac{\ln x}{s^2 + x^2}\,dx = \frac{\pi \ln s}{2s}
   $$
   임을 보여라.
:::

:::solution
**1.** $f(x) = \frac{\ln x}{1 + x^2}$로 두면 $f : (0, \infty) \to \mathbb{R}$는 연속이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (4)를 $q = \frac{1}{2}$로 쓰면 $x \ge 1$에서 $0 \le \ln x < 2x^{1/2}$이므로
$$
0 \le f(x) \le \frac{2x^{1/2}}{x^2} = 2x^{-3/2}
$$
이다. [[p-integrals|p-적분]]의 (1)에 의해 $\int_1^\infty 2x^{-3/2}\,dx$가 수렴하므로 $\int_1^\infty f$도 수렴한다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (i)). 한편 $t > 0$이면
$$
\begin{aligned}
\frac{f(1/t)}{t^2} &= \frac{-\ln t}{t^2(1 + t^{-2})} \\
&= -\frac{\ln t}{1 + t^2} = -f(t)
\end{aligned}
$$
이다. $\int_1^\infty (-f)$가 수렴하므로 [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (3)의 둘째 줄에 의해 $(0, 1]$ 위의 이상적분 $\int_0^1 f$도 수렴하고
$$
\int_0^1 f = \int_1^\infty (-f) = -\int_1^\infty f
$$
이다. 복소수값 함수의 이상적분의 (7)을 $p = 1$로 쓰면 $f$의 이상적분은 수렴하고 그 값은 $\int_0^1 f + \int_1^\infty f = 0$이다.

**2.** 먼저 $\int_0^\infty \frac{1}{1 + t^2}\,dt = \frac{\pi}{2}$이다. [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (1)의 (i)에 의해 $\mathbb{R}$ 위의 값은 $\pi$이고, $0$에서 나누면 두 쪽의 값은 뒤집기(복소수값 이상적분의 치환과 부분적분의 (2)의 (ii))에 의해 같기 때문이다. $[0, \infty)$ 위의 이상적분을 $(0, \infty)$ 위의 것으로 읽어도 값은 같다([[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (4)).

$t > 0$에서
$$
\begin{aligned}
&\frac{\ln(st)}{s^2 + s^2t^2} \\
&\quad = \frac{1}{s^2}\Bigl(\frac{\ln t}{1 + t^2} + \frac{\ln s}{1 + t^2}\Bigr)
\end{aligned}
$$
이고, 1과 위의 값에 의해 오른쪽의 이상적분은 수렴하며 그 값은 $\frac{1}{s^2}\bigl(0 + \frac{\pi}{2}\ln s\bigr)$이다. $g(x) = \frac{\ln x}{s^2 + x^2}$로 두면 왼쪽은 $g(st)$이므로, 복소수값 이상적분의 치환과 부분적분의 (2)에 의해 $g$의 이상적분도 수렴하고
$$
\begin{aligned}
\int_0^\infty g(x)\,dx &= s\int_0^\infty g(st)\,dt \\
&= \frac{\pi\ln s}{2s}
\end{aligned}
$$
이다. $s = 1$이면 1의 값 $0$이다.
:::

:::exercise[t 를 쌍곡사인으로 나눈 함수의 이상적분]
$(0, \infty)$ 위의 $\frac{t}{\sinh t}$의 이상적분이 수렴하고
$$
\int_0^\infty \frac{t}{\sinh t}\,dt = \frac{\pi^2}{4}
$$
임을 보여라.
:::

:::solution
$t > 0$이면 $\sinh t > 0$이고([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (3)의 (ii)), $0 < \exp(-2t) < 1$이므로 등비급수([[sum-of-a-series|급수의 합의 기호]]의 (6)의 (i))에 의해
$$
\begin{aligned}
\frac{t}{\sinh t} &= \frac{2t\exp(-t)}{1 - \exp(-2t)} \\
&= \sum_{k=1}^{\infty} 2t\exp(-(2k - 1)t)
\end{aligned}
$$
이다. $J = (0, \infty)$ 위에서 $f_k(t) = 2t\exp(-(2k - 1)t)$로 두고 [[termwise-integration-of-improper-integrals|이상적분의 항별 적분]]의 두 가정을 확인하자.

(가) $0 < c < d$라 하자. $[c, d]$의 모든 $t$에서
$$
0 \le f_k(t) \le 2d\exp(-(2k - 1)c)
$$
이고, 오른쪽을 $k$번째 항으로 하는 급수는 공비가 $\exp(-2c) < 1$인 등비급수이므로 수렴한다. [[uniform-convergence-and-complex-valued-integrals|복소수값 함수열의 고른 수렴과 적분]]의 (3)에 의해 함수항 급수는 $[c, d]$ 위에서 $\frac{t}{\sinh t}$로 고르게 수렴한다.

(나) $f_k \ge 0$이고, [[gamma-and-exponential-integrals-examples|감마함수로 구하는 적분]]의 (2)를 $x = 2$, $s = 2k - 1$로 쓰면 $\Gamma(2) = 1$([[gamma-functional-equation|감마함수의 점화식과 계승]]의 (2))이므로
$$
\begin{aligned}
\int_J |f_k| &= 2\int_0^\infty t\exp(-(2k - 1)t)\,dt \\
&= \frac{2}{(2k - 1)^2}
\end{aligned}
$$
이다. [[pointwise-convergence-examples|점별 수렴의 예]]의 (2)에 의해 이 수들의 급수는 수렴하고 그 합은 $2 \cdot \frac{\pi^2}{8} = \frac{\pi^2}{4}$이다.

따라서 항별 적분의 (1), (2)에 의해 이상적분은 절대수렴하고
$$
\begin{aligned}
\int_0^\infty \frac{t}{\sinh t}\,dt &= \sum_{k=1}^{\infty} \frac{2}{(2k - 1)^2} \\
&= \frac{\pi^2}{4}
\end{aligned}
$$
이다. $J$를 $[0, \infty)$가 아니라 $(0, \infty)$로 둔 것은 $c > 0$이어야 (가)의 등비급수가 수렴하기 때문이다.
:::

:::exercise[사인을 y 로 나눈 함수에 지수함수를 곱한 이상적분]
$h(0) = 1$이고 $y > 0$이면 $h(y) = \frac{\sin y}{y}$인 함수 $h : [0, \infty) \to \mathbb{R}$를 생각한다.

1. $[0, \infty)$의 모든 $y$에서 $h(y) = \int_0^1 \cos(uy)\,du$임을 보여라.
2. $\exp(-y)\,h(y)$의 이상적분이 수렴하고
   $$
   \begin{aligned}
   &\int_0^\infty \exp(-y)\,h(y)\,dy \\
   &\quad = \int_0^1 \frac{1}{1 + u^2}\,du
   \end{aligned}
   $$
   임을 보여라.
3. 2의 값이 $\frac{\pi}{4}$임을 보여라.
:::

:::solution
**1.** $y = 0$이면 적분하는 함수가 상수 $1$이므로 값은 $1 = h(0)$이다. $y > 0$이면 $u$에서의 값이 $\frac{\sin(uy)}{y}$인 함수의 도함수의 값이 $\cos(uy)$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[chain-rule|연쇄 법칙]]) 미적분의 기본정리([[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (1))에 의해 적분은 $\frac{\sin y}{y} - 0 = h(y)$이다.

**2.** $K(u, y) = \exp(-y)\cos(uy)$로 정한 $K : [0, 1] \times [0, \infty) \to \mathbb{C}$는 연속이고 $|K(u, y)| \le \exp(-y)$이다. $\int_0^\infty \exp(-y)\,dy$는 수렴하므로 [[swapping-improper-integrals|두 이상적분의 순서 바꾸기]]의 (1)을 $v(y) = \exp(-y)$로 쓸 수 있다. 1에 의해
$$
\int_0^1 K(u, y)\,du = \exp(-y)\,h(y)
$$
이므로 이 함수의 이상적분은 절대수렴하고
$$
\begin{aligned}
&\int_0^\infty \exp(-y)\,h(y)\,dy \\
&\quad = \int_0^1 \Bigl(\int_0^\infty K(u, y)\,dy\Bigr)\,du
\end{aligned}
$$
이다. $K(u, y)$는 $\exp((-1 + iu)y)$의 실수부이고 $\operatorname{Re}(-1 + iu) = -1 < 0$이므로, 앞 문제 '코사인의 제곱을 곱한 감소하는 지수함수'의 1에 의해
$$
\begin{aligned}
\int_0^\infty K(u, y)\,dy &= \operatorname{Re}\frac{1}{1 - iu} \\
&= \frac{1}{1 + u^2}
\end{aligned}
$$
이다.

**3.** $g(x) = \frac{1}{1 + x^2}$로 두면 $t > 0$에서 $\frac{g(1/t)}{t^2} = \frac{1}{t^2 + 1} = g(t)$이다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (3)의 둘째 줄에 의해 $\int_0^1 g = \int_1^\infty g$이다($g$는 $[0, 1]$에서 연속이므로 $(0, 1]$ 위의 이상적분은 $[0, 1]$ 위의 적분과 같다). $g$가 짝함수이므로 [[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (7)과 복소수값 이상적분의 치환과 부분적분의 (2)의 (ii)에 의해
$$
\begin{aligned}
\int_{-\infty}^{\infty} g &= 2\int_0^\infty g \\
&= 2\Bigl(\int_0^1 g + \int_1^\infty g\Bigr) \\
&= 4\int_0^1 g
\end{aligned}
$$
이다. 왼쪽은 $\pi$이므로([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (1)의 (i)) $\int_0^1 g = \frac{\pi}{4}$이다.
:::

:::exercise[쌍곡코사인의 역수의 도함수와 급감소]
$x$에서의 값이 $w(x) = \frac{1}{\cosh x}$인 함수 $w : \mathbb{R} \to \mathbb{R}$와 $x$에서의 값이 $u(x) = \frac{\sinh x}{\cosh x}$인 함수 $u : \mathbb{R} \to \mathbb{R}$를 생각한다.

1. $w' = -uw$이고 $u' = 1 - u^2$임을 보여라.
2. $0$ 이상인 모든 정수 $k$에 대하여, $w$가 $k$번 미분가능하고 $w^{(k)}(x) = P_k(u(x))\,w(x)$인 실계수 다항함수 $P_k$가 있음을 보여라. $P_1$과 $P_2$를 구하여라.
3. $w$가 급감소함수임을 보여라.
:::

:::solution
**1.** $\cosh x \ge 1$이므로 두 함수는 정해진다. $\cosh' = \sinh$, $\sinh' = \cosh$([[hyperbolic-cosine-and-sine|쌍곡코사인과 쌍곡사인]]의 (4))와 몫의 법칙([[derivative-rules|미분의 선형성과 곱·몫의 법칙]]의 (5))에 의해
$$
\begin{aligned}
w'(x) &= -\frac{\sinh x}{(\cosh x)^2} = -u(x)w(x), \\
u'(x) &= \frac{(\cosh x)^2 - (\sinh x)^2}{(\cosh x)^2} \\
&= 1 - u(x)^2
\end{aligned}
$$
이다.

**2.** $k$에 대한 귀납법을 쓴다. $k = 0$이면 $P_0 = 1$이다. $w^{(k)} = P_k(u)\,w$이면 연쇄법칙과 곱의 법칙과 1에 의해 $w^{(k)}$는 미분가능하고
$$
\begin{aligned}
w^{(k+1)} &= P_k'(u)\,(1 - u^2)\,w \\
&\quad - P_k(u)\,u\,w
\end{aligned}
$$
이므로
$$
P_{k+1}(y) = (1 - y^2)P_k'(y) - y\,P_k(y)
$$
로 두면 된다. 이것은 다시 다항함수이다. 차례로 $P_1(y) = -y$이고
$$
\begin{aligned}
P_2(y) &= -(1 - y^2) + y^2 \\
&= 2y^2 - 1
\end{aligned}
$$
이다.

**3.** 2에 의해 모든 자연수 $k$에서 $w$는 $k$번 미분가능하고, $w^{(k)} = P_k(u)\,w$는 연속함수의 곱과 합성이므로 연속이다. 곧 [[rapidly-decreasing-function|급감소함수]]의 조건 (a)가 성립한다([[decay-of-fourier-coefficients|계수의 감소와 매끄러움]]의 (1)의 (iv)).

조건 (b)를 보이자. $n$, $k$를 $0$ 이상인 정수라 하자. 쌍곡코사인과 쌍곡사인의 (3)의 (iii)에 의해 $|u(x)| < 1$이고, $P_k$는 닫힌구간 $[-1, 1]$에서 연속이므로 $[-1, 1]$의 모든 $y$에서 $|P_k(y)| \le C$인 실수 $C$가 있다([[extreme-value-theorem|최대·최소 정리]]의 (2)). 또 $\cosh x \ge \frac{1}{2}\exp(|x|)$이므로 $0 < w(x) \le 2\exp(-|x|)$이다. 따라서
$$
|x^n w^{(k)}(x)| \le 2C\,|x|^n \exp(-|x|)
$$
이다. $y^n\exp(-y)$는 $\infty$에서 $0$으로 수렴하므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)) 어떤 $R > 0$에 대하여 $y \ge R$에서 $1$ 이하이고, $[0, R]$에서는 연속이므로 최대·최소 정리에 의해 위로 유계이다. 그러므로 $|x^n w^{(k)}(x)|$는 유계이고, $w$는 급감소함수이다.
:::

:::exercise[멀어져 가는 봉우리와 누르는 함수]
자연수 $n$마다 $x$에서의 값이
$$
f_n(x) = \frac{1}{1 + (x - n)^2}
$$
인 함수 $f_n : \mathbb{R} \to \mathbb{R}$를 생각한다.

1. $c < d$인 모든 실수 $c$, $d$에서 $(f_n)$이 $[c, d]$ 위에서 영함수로 고르게 수렴함을 보여라.
2. $n$번째 항이 $\int_{-\infty}^{\infty} f_n$인 수열이 영함수의 적분으로 수렴하지 않음을 보여라.
3. 1과 2에서 [[limits-of-improper-integrals|이상적분과 극한의 순서]]의 가정 (나)가 성립하지 않는다는 것이 따라 나온다. 이것을 그 항목을 쓰지 않고 직접 보여라. 곧 $\int_{-\infty}^{\infty} g$가 수렴하는 국소 적분가능한 함수 $g : \mathbb{R} \to \mathbb{R}$로서 모든 자연수 $n$과 모든 실수 $x$에서 $f_n(x) \le g(x)$인 것이 없음을 보여라.
:::

:::solution
**1.** $R = \max\{|c|, |d|\}$로 두자. $n > R$이고 $x \in [c, d]$이면 $n - x \ge n - R > 0$이므로
$$
0 < f_n(x) \le \frac{1}{1 + (n - R)^2}
$$
이다. 오른쪽은 $x$와 상관없고 $n$이 커지면 $0$으로 수렴하므로 고르게 수렴한다.

**2.** 평행이동([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i))과 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (1)의 (i)에 의해 모든 $n$에서
$$
\int_{-\infty}^{\infty} f_n = \int_{-\infty}^{\infty} \frac{1}{1 + x^2}\,dx = \pi
$$
이다. 이 수열은 $\pi$로 수렴하고, 영함수의 적분은 $0$이다.

**3.** 그런 $g$가 있다고 하자. $x \ge 1$이면 $n \le x < n + 1$인 자연수 $n$이 있고, $0 \le x - n < 1$이므로
$$
g(x) \ge f_n(x) \ge \frac{1}{1 + 1} = \frac{1}{2}
$$
이다. $f_1 > 0$이므로 $g$의 값은 모두 양수이고 $|g| = g$이다. 따라서 $d > 1$인 모든 실수 $d$에서
$$
\frac{d - 1}{2} \le \int_1^d g \le \int_{-\infty}^{\infty} g
$$
이다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (ii)). 왼쪽은 $d$를 크게 잡으면 어떤 실수보다도 커지므로 모순이다.

각 $f_n$은 알맞게 감소하지만, $f_n(n) = 1$이므로 그 상수는 $1 + n^2$ 이상이어야 한다. 상수 하나로 모든 $f_n$을 누를 수 없다는 것이 여기서도 보인다.
:::
