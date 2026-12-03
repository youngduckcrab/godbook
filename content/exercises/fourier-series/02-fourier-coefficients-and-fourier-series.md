---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "4.2절 4.2.4소절 Exercises, 연습문제 4.2.7 (p.206) — 문제 '$x^3 - \\pi^2 x$를 늘인 함수의 계수'와 비슷한 물음(삼차식 t³ 을 늘인 함수의 푸리에 급수)"
  - ref: lebl-basic-analysis-2
    loc: "11.8절 11.8.7소절 Exercises, 연습문제 11.8.7 (p.206) — 문제 '계수가 $|n|^{-3}$ 꼴인 삼각급수의 도함수'와 같은 발상(|a_n| ≤ C/n^α 인 사인 급수가 연속이고 미분할 수 있다는 것)"
  - ref: lebl-diffyqs
    loc: "4.3절 4.3.5소절 Exercises, 연습문제 4.3.6 (p.215) — 문제 '계수가 $|n|^{-3}$ 꼴인 삼각급수의 도함수'와 비슷한 물음(Σ cos(nt)/n³ 이 미분가능한가)"
added: 2026-12-03
---

:::exercise[$x^3 - \pi^2 x$를 늘인 함수의 계수]
$[-\pi, \pi]$에서 값이 $x^3 - \pi^2 x$인 함수 $[-\pi, \pi] \to \mathbb{C}$의 $2\pi$-주기적 연장을 $f$라 하자. 모든 정수 $n$에서 $\hat{f}(n)$을 구하고, $a_n(f)$($n \ge 0$)와 $b_n(f)$($n \ge 1$)를 구하라.
:::

:::solution
$g_0(x) = x^3 - \pi^2 x$로 두면 $g_0(-\pi) = -\pi^3 + \pi^3 = 0 = g_0(\pi)$이다. [[fourier-coefficients|푸리에 계수]]의 (7)의 (iii)에 의해 $f$는 적분가능한 $2\pi$-주기함수이고
$$
\begin{aligned}
&\hat{f}(n) \\
&\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} (x^3 - \pi^2 x) \\
&\qquad\qquad \cdot \exp(-inx)\,dx
\end{aligned}
$$
이다. $f$는 실숫값이다.

**$n = 0$.** [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\begin{aligned}
&\int_{-\pi}^{\pi} (x^3 - \pi^2 x)\,dx \\
&\quad = \Bigl(\frac{\pi^4}{4} - \frac{\pi^4}{4}\Bigr) - \pi^2\Bigl(\frac{\pi^2}{2} - \frac{\pi^2}{2}\Bigr) \\
&\quad = 0
\end{aligned}
$$
이므로 $\hat{f}(0) = 0$이다.

**$n \ne 0$.** $G(x) = x^3 - \pi^2 x$, $H(x) = \frac{i}{n}\exp(-inx)$로 정한 $G, H : [-\pi, \pi] \to \mathbb{C}$를 보자. [[continuously-differentiable]]의 (3), (4)와 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (3)에 의해 $G$는 연속미분가능하고 $G'(x) = 3x^2 - \pi^2$이다. 같은 항목의 (8)과 (4)에 의해 $H$는 연속미분가능하고 $H'(x) = \frac{i}{n}(-in)\exp(-inx) = \exp(-inx)$이다. [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (5)에 의해
$$
\begin{aligned}
\int_{-\pi}^{\pi} G H' ={}& G(\pi)H(\pi) \\
&- G(-\pi)H(-\pi) \\
&- \frac{i}{n}\int_{-\pi}^{\pi} (3x^2 - \pi^2) \\
&\qquad\quad \cdot \exp(-inx)\,dx
\end{aligned}
$$
이고, $G(\pm\pi) = 0$이므로 앞의 두 항은 $0$이다.

남은 적분을 구하자. [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (1)의 (i)과 (iii)에 의해
$$
\begin{aligned}
&\int_{-\pi}^{\pi} \exp(-inx)\,dx \\
&\quad = \frac{i}{n}\bigl((-1)^n - (-1)^n\bigr) = 0
\end{aligned}
$$
이다. 같은 항목의 (5)의 $q$에 대하여 [[fourier-coefficients|푸리에 계수]]의 (7)의 (iii)에 의해 $\int_{-\pi}^{\pi} x^2\exp(-inx)\,dx = 2\pi\hat{q}(n) = 4\pi(-1)^n/n^2$이다. [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1)에 의해
$$
\begin{aligned}
&\int_{-\pi}^{\pi} (3x^2 - \pi^2)\exp(-inx)\,dx \\
&\quad = \frac{12\pi(-1)^n}{n^2}
\end{aligned}
$$
이다. 따라서 $\int_{-\pi}^{\pi} GH' = -12\pi i(-1)^n/n^3$이고, $GH'$의 $x$에서의 값이 $(x^3 - \pi^2 x)\exp(-inx)$이므로
$$
\hat{f}(n) = -\frac{6i(-1)^n}{n^3} \qquad (n \ne 0)
$$
이다.

**실수 꼴.** 푸리에 계수의 (4)의 (i)에 의해 $a_0(f) = 2\hat{f}(0) = 0$이다. 양의 정수 $n$에서 $(-1)^{-n} = (-1)^n$이고 $(-n)^3 = -n^3$이므로 $\hat{f}(-n) = 6i(-1)^n/n^3 = -\hat{f}(n)$이고,
$$
\begin{aligned}
a_n(f) &= \hat{f}(n) + \hat{f}(-n) = 0, \\
b_n(f) &= i\bigl(\hat{f}(n) - \hat{f}(-n)\bigr) \\
&= \frac{12(-1)^n}{n^3}
\end{aligned}
$$
이다. 예를 들어 $b_1(f) = -12$, $b_2(f) = 3/2$이다.
:::

:::exercise[옮긴 함수의 계수와 반 주기만큼 옮기면 부호가 바뀌는 함수]
$f$를 적분가능한 $2\pi$-주기함수, $s$를 실수라 하고, $g(x) = f(x - s)$로 정한 함수 $g : \mathbb{R} \to \mathbb{C}$를 생각하자.

1. $g$는 적분가능한 $2\pi$-주기함수이고 모든 정수 $n$에서 $\hat{g}(n) = \exp(-ins)\hat{f}(n)$임을 보여라.
2. 모든 실수 $x$에서 $f(x + \pi) = -f(x)$이면, 모든 짝수 $n$에서 $\hat{f}(n) = 0$임을 보여라.
:::

:::solution
**1.** 모든 실수 $x$에서 $g(x + 2\pi) = f(x - s + 2\pi) = f(x - s) = g(x)$이므로 $g$는 $2\pi$-주기이다. [[integral-of-periodic-function|주기함수의 적분]]의 (3)에 의해 $g$는 모든 닫힌구간에서 적분가능하다. 따라서 $g$는 적분가능한 $2\pi$-주기함수이다.

$n$을 정수라 하고 $H(t) = f(t)\exp(-int)$로 두자. [[fourier-coefficients|푸리에 계수]]의 (1)에 의해 $H$는 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하다. [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]에 의해 $\exp(-int) = \exp(-in(t - s))\exp(-ins)$이므로 모든 실수 $t$에서
$$
\begin{aligned}
&g(t)\exp(-int) \\
&\quad = \exp(-ins)\,H(t - s)
\end{aligned}
$$
이다. [[integral-of-translated-and-reflected-function|옮기고 뒤집은 함수의 적분]]의 (4)를 $h = H$, $[a, b] = [-\pi - s, \pi - s]$에 쓰면 $t$에서의 값이 $H(t - s)$인 함수는 $[-\pi, \pi]$에서 적분가능하고
$$
\int_{-\pi}^{\pi} H(t - s)\,dt = \int_{-\pi - s}^{\pi - s} H
$$
이며, [[integral-of-periodic-function|주기함수의 적분]]의 (1)에 의해 오른쪽은 $\int_{-\pi}^{\pi} H = 2\pi\hat{f}(n)$이다. [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1)로 $\exp(-ins)$를 밖으로 내면 $\hat{g}(n) = \exp(-ins)\hat{f}(n)$이다.

**2.** $s = -\pi$로 두면 $g(x) = f(x + \pi) = -f(x)$이므로 $g = (-1)f$이고, 푸리에 계수의 (2)에 의해 $\hat{g}(n) = -\hat{f}(n)$이다. 한편 1과 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (1)의 (iii)에 의해 $\hat{g}(n) = \exp(in\pi)\hat{f}(n) = (-1)^n\hat{f}(n)$이다. $n = 2k$이면 $(-1)^n = 1$이므로 $\hat{f}(n) = -\hat{f}(n)$이고, 따라서 $\hat{f}(n) = 0$이다.
:::

:::exercise[$f' = cf$인 연속미분가능한 주기함수의 계수]
$c$를 복소수라 하고, $f : \mathbb{R} \to \mathbb{C}$가 연속미분가능한 $2\pi$-주기함수이며 모든 실수 $x$에서 $f'(x) = c f(x)$라 하자.

1. 모든 정수 $n$에서 $(in - c)\hat{f}(n) = 0$임을 보여라.
2. 어떤 정수 $n$에 대해서도 $c \ne in$이면 $f$의 푸리에 계수가 모두 $0$임을 보여라.
3. $c = 3i$이면 $n \ne 3$인 모든 정수 $n$에서 $\hat{f}(n) = 0$임을 보이고, $f(x) = \exp(3ix)$가 이 경우의 가정을 만족하며 $\hat{f}(3) = 1$임을 확인하라.
:::

:::solution
**1.** [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (1)에 의해 $f$와 $f'$은 적분가능한 $2\pi$-주기함수이고, (2)에 의해 $\widehat{f'}(n) = in\hat{f}(n)$이다. 한편 $f' = cf$이므로 [[fourier-coefficients|푸리에 계수]]의 (2)에 의해 $\widehat{f'}(n) = c\hat{f}(n)$이다. 두 식을 빼면 $(in - c)\hat{f}(n) = 0$이다.

**2.** 정수 $n$마다 $in - c \ne 0$이므로 1의 식의 양변에 $(in - c)^{-1}$을 곱하면 $\hat{f}(n) = 0$이다.

**3.** $c = 3i$이면 $n \ne 3$에서 $in - c = i(n - 3) \ne 0$이므로 2와 같이 $\hat{f}(n) = 0$이다. $f(x) = \exp(3ix)$이면 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (8)에 의해 $f$는 연속미분가능하고 $f'(x) = 3i\exp(3ix) = 3if(x)$이며, [[trigonometric-polynomial|삼각다항식]]의 (5)에 의해 $2\pi$-주기이다. 푸리에 계수의 (6)에 의해 $\hat{f}(3) = 1$이고 $n \ne 3$이면 $\hat{f}(n) = 0$이다.
:::

:::exercise[계수가 $|n|^{-3}$ 꼴인 삼각급수의 도함수]
첫째 문제의 계수를 써서 $c_0 = 0$, $n \ne 0$이면 $c_n = -6i(-1)^n/n^3$으로 정수로 번호가 붙은 복소수열 $(c_n)$을 정하자. $q$는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (5)의 함수이다.

1. $(c_n)$의 삼각급수가 $\mathbb{R}$ 위에서 연속미분가능한 함수 $V : \mathbb{R} \to \mathbb{C}$로 고르게 수렴하고, 모든 정수 $n$에서 $\hat{V}(n) = c_n$임을 보여라.
2. 모든 실수 $x$에서 $N$에서의 값이 $3s_N(q; x) - \pi^2$인 0부터 번호가 붙은 복소수열이 $V'(x)$로 수렴함을 보여라.
:::

:::solution
$n \ne 0$이면 $|(-1)^n| = 1$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해 $|c_n| = 6/|n|^3$이다.

**1.** [[termwise-differentiation-of-trigonometric-series|삼각급수의 항별 미분]]의 (6)을 $C = 6$, $\alpha = 3 > 2$에 쓰면 $(c_n)$은 그 항목의 가정을 만족한다. 그 항목의 (1)의 $g$를 $V$라 하면 $(c_n)$의 삼각급수는 $\mathbb{R}$ 위에서 $V$로 고르게 수렴하고, (2)에 의해 $V$는 연속미분가능하며, (3)에 의해 $\hat{V}(n) = c_n$이다.

**2.** 같은 항목의 (2)에 의해 모든 실수 $x$에서
$$
V'(x) = \lim_{N \to \infty} \sum_{n=-N}^{N} in\,c_n\exp(inx)
$$
이다. $d_n = inc_n$으로 두면 $d_0 = 0$이고, $n \ne 0$이면 $i \cdot (-6i) = 6$이므로 $d_n = 6(-1)^n/n^2$이다.

한편 기본 함수의 푸리에 계수의 (5)에 의해 $3\hat{q}(0) = \pi^2$이고 $n \ne 0$이면 $3\hat{q}(n) = 6(-1)^n/n^2$이다. [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 $x$에서의 값이 $s_N(q; x)$인 함수는 $\hat{q}(-N), \dots, \hat{q}(N)$이 나타내는 삼각다항식이고, 값이 $\pi^2$인 상수함수는 $n = 0$에서 $\pi^2$이고 나머지가 $0$인 계수가 나타내는 삼각다항식이다([[trigonometric-polynomial|삼각다항식]]의 (2)의 (i)과 (1)의 (ii)). 삼각다항식의 (3)에 의해 $x$에서의 값이 $3s_N(q; x) - \pi^2$인 함수는 $n = 0$에서 $3\hat{q}(0) - \pi^2 = 0$이고 $n \ne 0$에서 $3\hat{q}(n)$인 계수가 나타내는 삼각다항식이다. 이 계수는 $d_n$과 같으므로 모든 $N$과 $x$에서
$$
\begin{aligned}
&\sum_{n=-N}^{N} in\,c_n\exp(inx) \\
&\quad = 3s_N(q; x) - \pi^2
\end{aligned}
$$
이다. 따라서 $N$에서의 값이 $3s_N(q; x) - \pi^2$인 수열은 $V'(x)$로 수렴한다.

$V$와 첫째 문제의 $f$는 모든 푸리에 계수가 같다. 그러나 이 문제의 결론만으로는 $V = f$인지 알 수 없다. 계수가 모두 같은 서로 다른 두 함수가 있기 때문이다([[fourier-coefficients-examples|푸리에 계수의 예]]의 (4)).
:::

:::exercise[곱의 부분합과 부분합의 곱이 다른 예]
$N$을 양의 정수라 하고, $x$에서의 값이 $\exp(iNx)$인 함수를 $f$라 하자. 모든 실수 $x$에서 $s_N(ff; x) = 0$이지만 $s_N(f; x)\,s_N(f; x) \ne 0$임을 보여라. 따라서 [[fourier-partial-sums|푸리에 급수의 부분합]]의 (2)의 선형성과 같은 등식이 곱에서는 성립하지 않는다.
:::

:::solution
[[trigonometric-polynomial|삼각다항식]]의 (2)의 (i)에 의해 $f$는 차수가 $N$ 이하인 삼각다항식이므로, [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)에 의해 모든 $x$에서 $s_N(f; x) = f(x) = \exp(iNx)$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (6)에 의해 $\exp(iNx)$는 곱셈군 $\mathbb{C}^{\times}$의 원소, 곧 $0$이 아닌 복소수이므로 $s_N(f; x)\,s_N(f; x) = \exp(iNx)^2 \ne 0$이다.

[[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]에 의해 $f(x)f(x) = \exp(2iNx)$이므로 $ff$는 $x$에서의 값이 $\exp(2iNx)$인 함수이다. [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 그 $n$번째 푸리에 계수는 $n \ne 2N$이면 $0$이다. $N \ge 1$이므로 $|n| \le N$인 모든 $n$에서 $n \ne 2N$이고, 따라서
$$
s_N(ff; x) = \sum_{n=-N}^{N} 0 \cdot \exp(inx) = 0
$$
이다.
:::
