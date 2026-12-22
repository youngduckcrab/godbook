---
written_by: Claude
status: reviewed
sources:
  - ref: laugesen-harmonic-analysis
    loc: "15장 Fourier integrals: summability in norm, (15.7), (15.8) (p.89); 16장, Example 16.3 과 Table 16.1 (p.96) (삼각형 모양 함수와 사인 몫의 제곱이 짝이 되는 것)"
added: 2026-12-22
---

:::exercise[삼각형 모양 함수의 푸리에 변환]
실수 $x$에서의 값이 $r(x) = \max\{1 - |x|,\ 0\}$인 함수 $r : \mathbb{R} \to \mathbb{R}$를 생각한다.

1. $r$가 상수 $1$로 알맞게 감소함을 보여라.
2. $\mathsf{F}r(0) = 1$이고, $\xi \ne 0$이면
   $$
   \mathsf{F}r(\xi) = \Bigl(\frac{\sin(\pi\xi)}{\pi\xi}\Bigr)^2
   $$
   임을 보여라.
3. $\mathsf{F}r(\xi) = 0$인 실수 $\xi$를 모두 구하고, $\mathsf{F}r$도 알맞게 감소함을 보여라.
:::

:::solution
**1.** $r$는 연속이다. $|x| \ge 1$이면 $r(x) = 0$이다. $|x| < 1$이면 $s = |x|$로 둘 때 $0 \le s < 1$이고
$$
\begin{aligned}
r(x)(1 + x^2) &= (1 - s)(1 + s^2) \\
&= 1 - s(1 - s + s^2) \\
&\le 1
\end{aligned}
$$
이다($1 - s > 0$이므로 $1 - s + s^2 \ge 0$이다). 따라서 모든 $x$에서 $|r(x)| \le \frac{1}{1 + x^2}$이다.

**2.** $r$는 $[-1, 1]$ 밖에서 $0$이므로 $\mathsf{F}r(\xi)$는 $[-1, 1]$ 위의 적분과 같다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (3)). $\exp(-2\pi i x\xi) = \cos(2\pi x\xi) - i\sin(2\pi x\xi)$이고 $r$는 짝함수이므로, 사인이 든 부분의 적분은 $0$이고 코사인이 든 부분은 $[0, 1]$ 위의 적분의 $2$배이다([[even-and-odd-functions|짝함수와 홀함수]]의 (3)의 (ii)). 곧
$$
\begin{aligned}
&\mathsf{F}r(\xi) \\
&\quad = 2\int_0^1 (1 - x)\cos(2\pi x\xi)\,dx
\end{aligned}
$$
이다. $\xi = 0$이면 $2 \cdot \frac{1}{2} = 1$이다. $\xi \ne 0$이면 $b = 2\pi\xi$로 두고 부분적분([[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (5))을 하면
$$
\begin{aligned}
&\int_0^1 (1 - x)\cos(bx)\,dx \\
&\quad = \Bigl[(1 - x)\frac{\sin(bx)}{b}\Bigr]_0^1 \\
&\qquad + \frac{1}{b}\int_0^1 \sin(bx)\,dx \\
&\quad = \frac{1 - \cos b}{b^2}
\end{aligned}
$$
이다. 여기서 $[G(x)]_0^1$은 $G(1) - G(0)$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $1 - \cos b = 2(\sin(b/2))^2$이므로
$$
\begin{aligned}
\mathsf{F}r(\xi) &= \frac{4(\sin(\pi\xi))^2}{(2\pi\xi)^2} \\
&= \Bigl(\frac{\sin(\pi\xi)}{\pi\xi}\Bigr)^2
\end{aligned}
$$
이다.

**3.** $\mathsf{F}r(0) = 1 \ne 0$이고, $\xi \ne 0$이면 $\mathsf{F}r(\xi) = 0$인 것은 정확히 $\sin(\pi\xi) = 0$, 곧 $\xi$가 정수일 때이다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)). 따라서 답은 $0$이 아닌 정수 전체이다.

$\mathsf{F}r$는 연속이고([[fourier-transform|푸리에 변환]]의 (2)), 1과 2에 의해 $r \ge 0$이므로
$$
|\mathsf{F}r(\xi)| \le \int_{-\infty}^{\infty} r(x)\,dx = 1
$$
이며(푸리에 변환의 (1), (4)), 모든 $\xi$에서 $\xi^2|\mathsf{F}r(\xi)| \le \frac{1}{\pi^2}$이다. [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (5)에 의해 $\mathsf{F}r$는 상수 $1 + \frac{1}{\pi^2}$로 알맞게 감소한다.
:::

:::exercise[진동하는 양쪽 지수함수]
실수 $a$에 대하여 $x$에서의 값이 $f_a(x) = \exp(-2\pi|x|)\cos(2\pi a x)$인 함수 $f_a : \mathbb{R} \to \mathbb{R}$를 생각한다.

1. $\mathsf{F}f_a(\xi)$를 구하여라.
2. $a = 1$일 때 $\mathsf{F}f_1(0)$과 $\mathsf{F}f_1(1)$을 계산하고 크기를 비교하여라.
:::

:::solution
**1.** $e_0(x) = \exp(-2\pi|x|)$로 두면 $e_0$은 알맞게 감소하고 $\mathsf{F}e_0(\xi) = \frac{1}{\pi(1 + \xi^2)}$이다([[fourier-transform-examples|푸리에 변환의 예]]의 (1)을 $t = 1$로 쓴 것). $|\cos(2\pi ax)| \le 1$이므로 $f_a$도 알맞게 감소한다([[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (2)의 (ii)). 오일러 공식([[cosine-and-sine|코사인과 사인]]의 (1), (3))에서
$$
\begin{aligned}
f_a(x) &= \tfrac{1}{2}\exp(2\pi i a x)\,e_0(x) \\
&\quad + \tfrac{1}{2}\exp(-2\pi i a x)\,e_0(x)
\end{aligned}
$$
이므로, 선형성([[fourier-transform|푸리에 변환]]의 (3))과 [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (2)를 $a$와 $-a$에 쓰면
$$
\begin{aligned}
\mathsf{F}f_a(\xi) &= \frac{1}{2\pi}\Bigl(\frac{1}{1 + (\xi - a)^2} \\
&\qquad + \frac{1}{1 + (\xi + a)^2}\Bigr)
\end{aligned}
$$
이다. $a = 0$이면 $\mathsf{F}e_0$과 맞는다.

**2.** $a = 1$이면
$$
\begin{gathered}
\mathsf{F}f_1(0) = \frac{1}{2\pi}\Bigl(\frac{1}{2} + \frac{1}{2}\Bigr) = \frac{1}{2\pi}, \\
\mathsf{F}f_1(1) = \frac{1}{2\pi}\Bigl(1 + \frac{1}{5}\Bigr) = \frac{3}{5\pi}
\end{gathered}
$$
이고 $\frac{1}{2} < \frac{3}{5}$이므로 $\mathsf{F}f_1(0) < \mathsf{F}f_1(1)$이다. 진동수 $1$로 진동하는 함수의 변환은 $0$보다 $1$에서 더 크다.
:::

:::exercise[두 가우스 함수의 곱의 변환과 변환의 곱]
양의 실수 $s$에 대하여 $x$에서의 값이 $g_s(x) = \exp(-\pi s x^2)$인 함수를 $g_s$라 하자. $s$, $t$가 양의 실수일 때 $g_s g_t$의 푸리에 변환과 $\mathsf{F}g_s$, $\mathsf{F}g_t$의 곱을 각각 구하고, 어떤 양의 실수 $s$, $t$에서도 두 함수 $\mathsf{F}(g_s g_t)$와 $\mathsf{F}g_s\,\mathsf{F}g_t$가 같지 않음을 보여라.
:::

:::solution
$g_s g_t = g_{s+t}$이므로 [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (1)에 의해
$$
\begin{aligned}
&\mathsf{F}(g_s g_t)(\xi) \\
&\quad = \frac{1}{\sqrt{s + t}}\exp\Bigl(-\frac{\pi\xi^2}{s + t}\Bigr)
\end{aligned}
$$
이고, $\frac{1}{s} + \frac{1}{t} = \frac{s + t}{st}$이므로
$$
\begin{aligned}
&\mathsf{F}g_s(\xi)\,\mathsf{F}g_t(\xi) \\
&\quad = \frac{1}{\sqrt{st}}\exp\Bigl(-\frac{\pi(s + t)\xi^2}{st}\Bigr)
\end{aligned}
$$
이다.

두 함수가 같다고 하자. $\xi = 0$에서의 값을 비교하면 $s + t = st$이다. 이것을 쓰고 $\xi = 1$에서의 값을 비교하면 $\exp\bigl(-\frac{\pi}{s + t}\bigr) = \exp(-\pi)$이고, 실수의 지수함수는 단사이므로 $s + t = 1$이다. 그러면 $st = 1$이고
$$
\begin{aligned}
(s - t)^2 &= (s + t)^2 - 4st \\
&= 1 - 4 < 0
\end{aligned}
$$
이 되어 모순이다. 따라서 두 함수는 같지 않다. 예를 들어 $s = t = 1$이면 $0$에서의 값이 $\frac{1}{\sqrt{2}}$과 $1$로 다르다.
:::

:::exercise[한 칸 옮긴 함수와의 차로 쓸 수 있는 함수]
$g : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수이고, 알맞게 감소하는 함수 $f : \mathbb{R} \to \mathbb{C}$가 있어 모든 실수 $x$에서 $g(x) = f(x) - f(x - 1)$이라 하자.

1. 모든 정수 $n$에서 $\mathsf{F}g(n) = 0$임을 보여라.
2. $g$의 값이 모두 $0$ 이상인 실수이면 $g$는 영함수임을 보여라.
3. $x$에서의 값이 $x\exp(-\pi x^2)$인 함수는 $\mathbb{R}$ 위의 이상적분이 $0$이지만, 이런 꼴로 쓸 수 없음을 보여라.
:::

:::solution
**1.** 선형성([[fourier-transform|푸리에 변환]]의 (3))과 [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (1)에 의해
$$
\mathsf{F}g(\xi) = \bigl(1 - \exp(-2\pi i\xi)\bigr)\,\mathsf{F}f(\xi)
$$
이다. $\xi = n$이 정수이면 $\exp(-2\pi i n) = 1$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)) $\mathsf{F}g(n) = 0$이다.

**2.** 1을 $n = 0$에 쓰면 $\int_{-\infty}^{\infty} g = \mathsf{F}g(0) = 0$이다(푸리에 변환의 (4)). $g \ge 0$이므로 $c < d$인 모든 실수 $c$, $d$에서
$$
0 \le \int_c^d g \le \int_{-\infty}^{\infty} g = 0
$$
이다([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (6)의 (ii)). $g$는 연속이므로 $[c, d]$의 모든 점에서 $g = 0$이고([[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (5)), $c$, $d$는 아무 실수여도 되므로 $g$는 영함수이다.

**3.** [[fourier-transform-examples|푸리에 변환의 예]]의 (3)에 의해 이 함수의 푸리에 변환의 $\xi$에서의 값은 $-i\xi\exp(-\pi\xi^2)$이다. $\xi = 0$에서의 값이 $0$이므로 이상적분은 $0$이다. 그러나 $\xi = 1$에서의 값은 $-i\exp(-\pi) \ne 0$이므로 1에 의해 이런 꼴로 쓸 수 없다.
:::

:::exercise[x² exp(−2π|x|) 의 푸리에 변환]
$x$에서의 값이 $f(x) = \exp(-2\pi|x|)$인 함수 $f$를 생각한다.

1. $x$에서의 값이 $xf(x)$인 함수와 $x^2f(x)$인 함수가 알맞게 감소함을 보여라.
2. 모든 실수 $\xi$에서
   $$
   \begin{aligned}
   &\mathsf{F}\bigl(x^2\exp(-2\pi|x|)\bigr)(\xi) \\
   &\quad = \frac{1 - 3\xi^2}{2\pi^3(1 + \xi^2)^3}
   \end{aligned}
   $$
   임을 보여라.
3. $\int_{-\infty}^{\infty} x^2\exp(-2\pi|x|)\,dx$를 구하여라.
:::

:::solution
**1.** 두 함수는 연속이다. $0$ 이상인 정수 $n$에 대하여 $y^n\exp(-2\pi y)$는 $\infty$에서 $0$으로 수렴하고([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (6)) $[0, \infty)$에서 연속이므로 $[0, \infty)$에서 유계이다. 그래서 $|x|^n f(x)$는 $n = 1, 2, 3, 4$에서 모두 유계이다. $xf(x)$에는 $n = 1, 3$을, $x^2f(x)$에는 $n = 2, 4$를 써서 [[function-of-moderate-decrease|알맞게 감소하는 함수]]의 (5)로 판정하면 두 함수는 알맞게 감소한다.

**2.** [[fourier-transform-examples|푸리에 변환의 예]]의 (1)에 의해 $\mathsf{F}f(\xi) = \frac{1}{\pi(1 + \xi^2)}$이다. 1에 의해 [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (2)를 $f$에 쓰고, 다시 $xf(x)$에 쓸 수 있다. 그래서
$$
\begin{aligned}
(\mathsf{F}f)'(\xi) &= -2\pi i\,\mathsf{F}\bigl(xf(x)\bigr)(\xi), \\
(\mathsf{F}f)''(\xi) &= (-2\pi i)^2\,\mathsf{F}\bigl(x^2f(x)\bigr)(\xi) \\
&= -4\pi^2\,\mathsf{F}\bigl(x^2f(x)\bigr)(\xi)
\end{aligned}
$$
이다. 여기서 $(\mathsf{F}f)''$은 $(\mathsf{F}f)'$의 도함수이다. 한편
$$
\begin{aligned}
(\mathsf{F}f)'(\xi) &= -\frac{2\xi}{\pi(1 + \xi^2)^2}, \\
(\mathsf{F}f)''(\xi) &= \frac{-2(1 + \xi^2) + 8\xi^2}{\pi(1 + \xi^2)^3} \\
&= \frac{6\xi^2 - 2}{\pi(1 + \xi^2)^3}
\end{aligned}
$$
이다. $-4\pi^2$으로 나누면
$$
\begin{aligned}
\mathsf{F}\bigl(x^2f(x)\bigr)(\xi) &= \frac{2 - 6\xi^2}{4\pi^3(1 + \xi^2)^3} \\
&= \frac{1 - 3\xi^2}{2\pi^3(1 + \xi^2)^3}
\end{aligned}
$$
이다.

**3.** [[fourier-transform|푸리에 변환]]의 (4)에 의해 2에 $\xi = 0$을 넣은 값 $\frac{1}{2\pi^3}$이다. 함수의 값은 모두 $0$ 이상이지만 그 변환은 $|\xi| > \frac{1}{\sqrt{3}}$에서 음수이다.
:::

:::exercise[값이 0 이상인 함수의 변환의 크기]
$f : \mathbb{R} \to \mathbb{R}$가 알맞게 감소하고 모든 값이 $0$ 이상이며 영함수가 아니라고 하자. $0$이 아닌 모든 실수 $\xi$에서
$$
|\mathsf{F}f(\xi)| < \mathsf{F}f(0)
$$
임을 보여라. 또 "모든 값이 $0$ 이상"이라는 가정을 빼면 이것이 성립하지 않을 수 있음을 앞 문제 '진동하는 양쪽 지수함수'의 함수 $f_1$로 확인하여라.
:::

:::solution
$\xi \ne 0$을 고정하자. $\mathsf{F}f(\xi) \ne 0$이면 $w = |\mathsf{F}f(\xi)|/\mathsf{F}f(\xi)$로, $\mathsf{F}f(\xi) = 0$이면 $w = 1$로 두면 $|w| = 1$이고 $w\,\mathsf{F}f(\xi) = |\mathsf{F}f(\xi)|$이다. $\mathsf{F}f(0) = \int_{-\infty}^{\infty} f$이므로([[fourier-transform|푸리에 변환]]의 (4)) 이상적분의 선형성([[improper-integral-of-complex-valued-function|복소수값 함수의 이상적분]]의 (5))을 쓰고 실수부를 취하면
$$
\begin{gathered}
\mathsf{F}f(0) - |\mathsf{F}f(\xi)| = \int_{-\infty}^{\infty} u, \\
v(x) = \operatorname{Re}\bigl(w\exp(-2\pi i x\xi)\bigr), \\
u(x) = f(x)\bigl(1 - v(x)\bigr)
\end{gathered}
$$
이다. $|w\exp(-2\pi i x\xi)| = 1$이므로 $u$는 연속이고 모든 값이 $0$ 이상이다. 따라서 $|\mathsf{F}f(\xi)| \le \mathsf{F}f(0)$이다.

등호가 성립한다고 하자. $\int_{-\infty}^{\infty} u = 0$이므로 모든 닫힌구간에서 $u$의 적분은 $0$이고(복소수값 함수의 이상적분의 (6)의 (ii)), $u$는 영함수이다([[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (5)). $f$는 영함수가 아니므로 $f(x_0) > 0$인 $x_0$이 있고, $f$는 연속이므로 $\delta_0 > 0$이 있어 $0 \le \delta \le \delta_0$이면 $f(x_0 + \delta) > 0$이다. 그런 $\delta$에서 $u(x_0 + \delta) = 0$이므로 $w\exp(-2\pi i(x_0 + \delta)\xi)$의 실수부는 $1$이다. 절댓값이 $1$이고 실수부가 $1$인 복소수는 $1$뿐이므로 이 수는 $1$이다. $\delta = 0$일 때의 식으로 나누면
$$
\exp(-2\pi i\delta\xi) = 1 \quad (0 \le \delta \le \delta_0)
$$
이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (3)에 의해 이런 $\delta$에서 $\delta\xi$는 모두 정수이다. 그런데 $\delta = \min\bigl\{\delta_0, \frac{1}{2|\xi|}\bigr\}$로 두면 $0 < |\delta\xi| \le \frac{1}{2}$이므로 모순이다. 따라서 $|\mathsf{F}f(\xi)| < \mathsf{F}f(0)$이다.

$f_1(x) = \exp(-2\pi|x|)\cos(2\pi x)$는 $f_1\bigl(\frac{1}{2}\bigr) = -\exp(-\pi) < 0$이므로 가정을 만족하지 않고, 앞 문제 '진동하는 양쪽 지수함수'의 2에서 본 대로 $\mathsf{F}f_1(0) = \frac{1}{2\pi} < \frac{3}{5\pi} = \mathsf{F}f_1(1)$이다.
:::

:::exercise[이계 미분방정식의 두 부호]
$g(x) = \exp(-\pi x^2)$으로 두자. $f : \mathbb{R} \to \mathbb{C}$는 $2$번 연속미분가능하고 $f$, $f'$, $f''$이 모두 알맞게 감소한다고 하자.

1. 모든 $x$에서 $-f''(x) + 4\pi^2 f(x) = g(x)$이면 $\mathsf{F}f(\xi)$는 무엇인가? $\int_{-\infty}^{\infty} f$를 구하여라.
2. 모든 $x$에서 $f''(x) + 4\pi^2 f(x) = g(x)$인 $f$는 없음을 보여라.
3. $x$에서의 값이
   $$
   \begin{aligned}
   &f(x) = \frac{\sin(2\pi x)}{2\pi} \\
   &\qquad \cdot \int_0^x \cos(2\pi y)g(y)\,dy \\
   &\quad - \frac{\cos(2\pi x)}{2\pi} \\
   &\qquad \cdot \int_0^x \sin(2\pi y)g(y)\,dy
   \end{aligned}
   $$
   인 함수는 $f'' + 4\pi^2 f = g$를 만족함을 보여라. 이것은 왜 2와 어긋나지 않는가?
:::

:::solution
**1.** $f$와 $f'$은 연속미분가능하고 $f$, $f'$, $f''$이 알맞게 감소하므로 [[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (1)을 두 번 쓸 수 있다. 그래서
$$
\begin{aligned}
\mathsf{F}(f'')(\xi) &= (2\pi i\xi)^2\,\mathsf{F}f(\xi) \\
&= -4\pi^2\xi^2\,\mathsf{F}f(\xi)
\end{aligned}
$$
이다. 주어진 식의 양쪽을 변환하면 [[fourier-transform|푸리에 변환]]의 (3)과 [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (2)에 의해
$$
4\pi^2(1 + \xi^2)\,\mathsf{F}f(\xi) = \exp(-\pi\xi^2)
$$
이므로
$$
\mathsf{F}f(\xi) = \frac{\exp(-\pi\xi^2)}{4\pi^2(1 + \xi^2)}
$$
이다. $\xi = 0$을 넣으면 $\int_{-\infty}^{\infty} f = \frac{1}{4\pi^2}$이다(푸리에 변환의 (4)).

**2.** 그런 $f$가 있으면 같은 계산으로 모든 실수 $\xi$에서
$$
4\pi^2(1 - \xi^2)\,\mathsf{F}f(\xi) = \exp(-\pi\xi^2)
$$
이다. $\xi = 1$을 넣으면 왼쪽은 $0$이고 오른쪽은 $\exp(-\pi) > 0$이므로 모순이다.

**3.** 두 적분을 $x$의 함수로 보아 차례로 $C(x)$, $D(x)$라 하자. $g$와 코사인, 사인은 연속이므로 [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분의 기본정리]]의 (2)에 의해 $C$와 $D$는 연속미분가능하고 $C'(x) = \cos(2\pi x)g(x)$, $D'(x) = \sin(2\pi x)g(x)$이다. 곱의 법칙([[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (5))으로 미분하면 $g(x)$가 든 두 항은 서로 지워지고
$$
\begin{aligned}
f'(x) &= \cos(2\pi x)C(x) \\
&\quad + \sin(2\pi x)D(x)
\end{aligned}
$$
이다. 한 번 더 미분하면
$$
\begin{aligned}
f''(x) &= -2\pi\sin(2\pi x)C(x) \\
&\quad + 2\pi\cos(2\pi x)D(x) \\
&\quad + \bigl((\cos(2\pi x))^2 \\
&\qquad + (\sin(2\pi x))^2\bigr)g(x) \\
&= -4\pi^2 f(x) + g(x)
\end{aligned}
$$
이다. 곧 $f'' + 4\pi^2 f = g$이고 $f''$은 연속이다. 2에 의해 $f$, $f'$, $f''$ 가운데 적어도 하나는 알맞게 감소하지 않는다. 2는 셋이 모두 알맞게 감소하는 해가 없다고 할 뿐이므로 어긋나지 않는다.
:::
