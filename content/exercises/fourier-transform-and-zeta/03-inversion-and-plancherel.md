---
written_by: Claude
status: reviewed
sources:
  - ref: laugesen-harmonic-analysis
    loc: "16장, Example 16.3 과 Table 16.1 (p.96) (반전 공식으로 삼각형 모양 함수와 사인 몫의 제곱을 잇는 것)"
added: 2026-12-22
---

:::exercise[사인 몫의 제곱과 네제곱의 이상적분]
$S(0) = 1$이고 $\xi \ne 0$이면 $S(\xi) = \bigl(\frac{\sin(\pi\xi)}{\pi\xi}\bigr)^2$인 함수 $S : \mathbb{R} \to \mathbb{R}$와, $x$에서의 값이 $r(x) = \max\{1 - |x|,\ 0\}$인 함수 $r : \mathbb{R} \to \mathbb{R}$를 생각한다. 2단원 연습문제 '삼각형 모양 함수의 푸리에 변환'에서 $r$와 $S = \mathsf{F}r$가 모두 알맞게 감소함을 보았다.

1. $\mathsf{F}S = r$임을 보이고 $\int_{-\infty}^{\infty} S$와 $\int_{-\infty}^{\infty} S(\xi)\cos(\pi\xi)\,d\xi$를 구하여라.
2. $\int_{-\infty}^{\infty} S(\xi)^2\,d\xi$를 구하여라.
3. $0$에서의 값을 $1$로 정한 함수 $\bigl(\frac{\sin y}{y}\bigr)^2$과 $\bigl(\frac{\sin y}{y}\bigr)^4$의 $\mathbb{R}$ 위의 이상적분을 구하여라.
:::

:::solution
**1.** $r$와 $\mathsf{F}r = S$가 모두 알맞게 감소하므로 [[fourier-inversion-formula|푸리에 반전 공식]]의 (2)를 쓸 수 있다. $r$는 짝함수이므로 모든 실수 $x$에서
$$
\mathsf{F}S(x) = \mathsf{F}(\mathsf{F}r)(x) = r(-x) = r(x)
$$
이다. $x = 0$을 넣으면 $\int_{-\infty}^{\infty} S = r(0) = 1$이다([[fourier-transform|푸리에 변환]]의 (4)). $x = \frac{1}{2}$을 넣으면
$$
\int_{-\infty}^{\infty} S(\xi)\exp(-\pi i\xi)\,d\xi = r\bigl(\tfrac{1}{2}\bigr) = \tfrac{1}{2}
$$
이고, 실수부를 취하면 $\int_{-\infty}^{\infty} S(\xi)\cos(\pi\xi)\,d\xi = \frac{1}{2}$이다.

**2.** [[plancherel-formula|플랑셰렐 공식]]의 (1)을 $r$에 쓰면 $S^2$의 이상적분은 수렴하고
$$
\begin{aligned}
\int_{-\infty}^{\infty} S^2 &= \int_{-\infty}^{\infty} r(x)^2\,dx \\
&= 2\int_0^1 (1 - x)^2\,dx = \frac{2}{3}
\end{aligned}
$$
이다($r$는 짝함수이고 $[-1, 1]$ 밖에서 $0$이다).

**3.** 두 함수의 $y$에서의 값은 $S\bigl(\frac{y}{\pi}\bigr)$와 $S\bigl(\frac{y}{\pi}\bigr)^2$이다. [[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (2)의 (i)을 $m = \frac{1}{\pi}$로 쓰면 두 이상적분은 수렴하고 값은 1과 2의 값의 $\pi$배이다. 곧
$$
\begin{gathered}
\int_{-\infty}^{\infty} \Bigl(\frac{\sin y}{y}\Bigr)^2\,dy = \pi, \\
\int_{-\infty}^{\infty} \Bigl(\frac{\sin y}{y}\Bigr)^4\,dy = \frac{2\pi}{3}
\end{gathered}
$$
이다.
:::

:::exercise[두 이차식의 곱의 역수의 푸리에 변환]
1. 양의 실수 $t$에 대하여 $x$에서의 값이 $\frac{1}{t^2 + x^2}$인 함수의 푸리에 변환의 $\xi$에서의 값이 $\frac{\pi}{t}\exp(-2\pi t|\xi|)$임을 보여라.
2. $x$에서의 값이 $f(x) = \frac{1}{(1 + x^2)(4 + x^2)}$인 함수의 푸리에 변환을 구하여라.
3. $\int_{-\infty}^{\infty} \frac{\cos x}{(1 + x^2)(4 + x^2)}\,dx$를 구하여라.
:::

:::solution
**1.** $p(x) = \exp(-2\pi t|x|)$로 두면 [[fourier-transform-examples|푸리에 변환의 예]]의 (1), (2)에 의해 $p$와 $\mathsf{F}p$는 모두 알맞게 감소하고 $\mathsf{F}p(\xi) = \frac{t}{\pi(t^2 + \xi^2)}$이다. $p$는 짝함수이므로 [[fourier-inversion-formula|푸리에 반전 공식]]의 (2)에 의해 $\mathsf{F}(\mathsf{F}p) = p$이다. $\frac{1}{t^2 + x^2} = \frac{\pi}{t}\,\mathsf{F}p(x)$이므로 [[fourier-transform|푸리에 변환]]의 (3)에 의해 구하는 변환의 값은 $\frac{\pi}{t}\exp(-2\pi t|\xi|)$이다.

**2.** 모든 $x$에서
$$
f(x) = \frac{1}{3}\Bigl(\frac{1}{1 + x^2} - \frac{1}{4 + x^2}\Bigr)
$$
이다. $\frac{1}{1 + x^2}$과 $\frac{1}{4 + x^2}$은 알맞게 감소하므로 $f$도 알맞게 감소하고, 1을 $t = 1$과 $t = 2$에 쓰면
$$
\begin{aligned}
\mathsf{F}f(\xi) &= \frac{\pi}{3}\Bigl(\exp(-2\pi|\xi|) \\
&\qquad - \frac{1}{2}\exp(-4\pi|\xi|)\Bigr)
\end{aligned}
$$
이다.

**3.** $\xi = \frac{1}{2\pi}$을 넣으면 $\exp(-2\pi i x\xi) = \exp(-ix)$이고 그 실수부는 $\cos x$이다. $f$의 값은 실수이므로 실수부를 취하면
$$
\begin{aligned}
&\int_{-\infty}^{\infty} \frac{\cos x}{(1 + x^2)(4 + x^2)}\,dx \\
&\quad = \frac{\pi}{3}\Bigl(\exp(-1) - \frac{\exp(-2)}{2}\Bigr)
\end{aligned}
$$
이다. 어림하면 $0.3144$이다. $\cos x$를 $1$로 바꾼 적분의 값은 $\xi = 0$을 넣은 $\frac{\pi}{3} \cdot \frac{1}{2} = \frac{\pi}{6}$, 곧 약 $0.5236$이므로 진동 때문에 값이 줄었다.
:::

:::exercise[자기 자신과의 합성곱]
$f : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수라 하자.

1. $f * f$가 영함수이면 $f$는 영함수임을 보여라.
2. $f * f = f$이면 $f$는 영함수임을 보여라.
:::

:::solution
[[convolution-on-the-line|ℝ 위의 합성곱]]의 (3)에 의해 $\mathsf{F}(f * f)(\xi) = \mathsf{F}f(\xi)^2$이다.

**1.** 모든 $\xi$에서 $\mathsf{F}f(\xi)^2 = 0$이므로 $\mathsf{F}f(\xi) = 0$이다. [[fourier-inversion-formula|푸리에 반전 공식]]의 (3)에 의해 $f$는 영함수이다.

**2.** 모든 $\xi$에서 $\mathsf{F}f(\xi)^2 = \mathsf{F}f(\xi)$이므로 $\mathsf{F}f(\xi)$는 $0$이거나 $1$이다. $v(\xi) = \operatorname{Re}\mathsf{F}f(\xi)$로 두면 $v : \mathbb{R} \to \mathbb{R}$는 연속이고([[fourier-transform|푸리에 변환]]의 (2)) 그 값은 $0$이거나 $1$이다. $v(\xi_0) = 1$인 $\xi_0$이 있다고 하자. [[fourier-transform-vanishes-at-infinity|푸리에 변환은 무한대에서 0 으로 간다]]의 (2)에 의해 $\xi_1 > \xi_0$이고 $|\mathsf{F}f(\xi_1)| < \frac{1}{2}$인 $\xi_1$이 있고, 이때 $v(\xi_1) = 0$이다. [[intermediate-value-theorem|사잇값 정리]]의 (1)에 의해 $v$는 $\xi_0$과 $\xi_1$ 사이에서 값 $\frac{1}{2}$을 가지므로 모순이다. 따라서 $\mathsf{F}f$는 영함수이고, 푸리에 반전 공식의 (3)에 의해 $f$는 영함수이다.

$\mathsf{F}f$가 알맞게 감소한다고는 가정하지 않았다. 여기서 쓴 (3)은 그 가정이 필요 없는 부분이다.
:::

:::exercise[가우스 함수와의 합성곱이 주어진 방정식]
$G(x) = \exp(-\pi x^2)$으로 두자.

1. 모든 실수 $x$에서 $(f * G)(x) = \exp\bigl(-\frac{\pi x^2}{2}\bigr)$인 알맞게 감소하는 함수 $f$를 모두 구하여라.
2. 모든 실수 $x$에서 $(f * G)(x) = \exp(-2\pi x^2)$인 알맞게 감소하는 함수 $f$는 없음을 보여라.
:::

:::solution
[[convolution-on-the-line|ℝ 위의 합성곱]]의 (3)과 [[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (2)에 의해 $\mathsf{F}(f * G)(\xi) = \mathsf{F}f(\xi)\exp(-\pi\xi^2)$이다.

**1.** 오른쪽 함수의 변환은 가우스 함수의 푸리에 변환의 (1)을 $t = \frac{1}{2}$로 쓴 $\sqrt{2}\exp(-2\pi\xi^2)$이다. $f$가 해이면
$$
\begin{aligned}
\mathsf{F}f(\xi) &= \sqrt{2}\exp(-2\pi\xi^2)\exp(\pi\xi^2) \\
&= \sqrt{2}\exp(-\pi\xi^2) \\
&= \mathsf{F}\bigl(\sqrt{2}\,G\bigr)(\xi)
\end{aligned}
$$
이므로 [[fourier-inversion-formula|푸리에 반전 공식]]의 (3)에 의해 $f = \sqrt{2}\,G$이다. 거꾸로 $f = \sqrt{2}\,G$이면 $f * G$의 변환은 $\sqrt{2}\exp(-2\pi\xi^2)$이고, 이것은 오른쪽 함수의 변환과 같으므로 다시 푸리에 반전 공식의 (3)에 의해 $f$는 해이다. 따라서 해는 $x$에서의 값이 $\sqrt{2}\exp(-\pi x^2)$인 함수 하나뿐이다.

**2.** 오른쪽 함수의 변환은 $\frac{1}{\sqrt{2}}\exp\bigl(-\frac{\pi\xi^2}{2}\bigr)$이다. $f$가 해이면
$$
\mathsf{F}f(\xi) = \frac{1}{\sqrt{2}}\exp\Bigl(\frac{\pi\xi^2}{2}\Bigr)
$$
이고, 이 함수는 유계가 아니다. 그런데 알맞게 감소하는 함수의 푸리에 변환은 유계이므로([[fourier-transform|푸리에 변환]]의 (1)) 모순이다. $f * G$는 $G$보다 폭이 좁은 가우스 함수가 될 수 없다.
:::

:::exercise[두 퍼짐의 합의 아래 어림]
$f : \mathbb{R} \to \mathbb{C}$가 급감소함수라 하고
$$
\begin{aligned}
N &= \int_{-\infty}^{\infty} |f(x)|^2\,dx, \\
V &= \int_{-\infty}^{\infty} x^2|f(x)|^2\,dx, \\
W &= \int_{-\infty}^{\infty} \xi^2|\mathsf{F}f(\xi)|^2\,d\xi
\end{aligned}
$$
로 두자.

1. $V + W \ge \frac{N}{2\pi}$임을 보여라.
2. 등호가 성립하는 것은 정확히 $f(x) = C\exp(-\pi x^2)$인 복소수 $C$가 있을 때임을 보여라.
3. $\int_{-\infty}^{\infty} |f'(x)|^2\,dx + 4\pi^2 V \ge 2\pi N$임을 보여라.
:::

:::solution
[[heisenberg-uncertainty-principle|하이젠베르크 불확정성 부등식]]을 $a = b = 0$으로 쓴다. 세 이상적분은 수렴하고 모두 $0$ 이상이다.

**1.** $V + W - 2\sqrt{VW} = (\sqrt{V} - \sqrt{W})^2 \ge 0$이므로 그 항목의 (1)에 의해
$$
V + W \ge 2\sqrt{VW} \ge \frac{2N}{4\pi} = \frac{N}{2\pi}
$$
이다.

**2.** 등호가 성립하면 위의 두 부등호가 모두 등호이므로 $V = W$이고 $VW = \frac{N^2}{16\pi^2}$이다. 하이젠베르크 불확정성 부등식의 (2)에 의해 복소수 $C$와 양의 실수 $s$가 있어 $f(x) = C\exp(-\pi s x^2)$이다. $C = 0$이면 $f$는 영함수이고 구하는 꼴이다. $C \ne 0$이라 하자.

이런 $f$의 $V$와 $W$를 구하자. $u(x) = x$, $v(x) = \exp(-2\pi s x^2)$으로 두면 $uv$의 두 끝값은 $0$이고 $v'(x) = -4\pi s x\,v(x)$이므로 부분적분([[calculus-of-complex-valued-improper-integrals|복소수값 이상적분의 치환과 부분적분]]의 (5))에 의해
$$
\begin{aligned}
&\int_{-\infty}^{\infty} x^2\exp(-2\pi s x^2)\,dx \\
&\quad = \frac{1}{4\pi s}\int_{-\infty}^{\infty} \exp(-2\pi s x^2)\,dx
\end{aligned}
$$
이다. 따라서 $V = \frac{N}{4\pi s}$이다. 이 계산은 모든 양의 실수 $s$에서 성립한다. $\mathsf{F}f(\xi) = \frac{C}{\sqrt{s}}\exp\bigl(-\frac{\pi\xi^2}{s}\bigr)$이므로([[fourier-transform-of-gaussian|가우스 함수의 푸리에 변환]]의 (1)) $s$를 $\frac{1}{s}$로 바꾼 같은 계산과 [[plancherel-formula|플랑셰렐 공식]]의 (1)에 의해
$$
\begin{aligned}
W &= \frac{s}{4\pi}\int_{-\infty}^{\infty} |\mathsf{F}f(\xi)|^2\,d\xi \\
&= \frac{sN}{4\pi}
\end{aligned}
$$
이다. $C \ne 0$이면 $N > 0$이므로 $V = W$에서 $s^2 = 1$, 곧 $s = 1$이다.

거꾸로 $f(x) = C\exp(-\pi x^2)$이면 위의 식에서 $s = 1$이므로 $V = W = \frac{N}{4\pi}$이고 $V + W = \frac{N}{2\pi}$이다($C = 0$이면 양쪽이 모두 $0$이다).

**3.** $f'$은 급감소함수이고([[rapidly-decreasing-function|급감소함수]]의 (1)의 (i)) $\mathsf{F}(f')(\xi) = 2\pi i\xi\,\mathsf{F}f(\xi)$이다([[fourier-transform-and-derivatives|미분과 곱셈의 맞바꿈]]의 (1)). 플랑셰렐 공식의 (1)을 $f'$에 쓰면
$$
\int_{-\infty}^{\infty} |f'(x)|^2\,dx = 4\pi^2 W
$$
이다. 따라서 1의 부등식에 $4\pi^2$을 곱한 것이 구하는 부등식이다.
:::

:::exercise[급감소함수를 오른쪽에 둔 이계 미분방정식]
$g : \mathbb{R} \to \mathbb{C}$가 급감소함수이고 $E(x) = \exp(-2\pi|x|)$라 하자.

1. $\xi$에서의 값이 $m(\xi) = \frac{1}{1 + \xi^2}$인 함수 $m$과 급감소함수의 곱은 급감소함수임을 보여라.
2. 모든 실수 $x$에서 $-u''(x) + 4\pi^2 u(x) = g(x)$인 급감소함수 $u$가 정확히 하나 있음을 보여라.
3. 2의 $u$가 $u = \frac{1}{4\pi}\,(E * g)$임을 보여라. $g$의 값이 모두 $0$ 이상인 실수이면 $u$의 값도 그러한가?
:::

:::solution
**1.** $0$ 이상인 모든 정수 $k$에 대하여 $m$이 $k$번 미분가능하고
$$
m^{(k)}(\xi) = \frac{Q_k(\xi)}{(1 + \xi^2)^{k+1}}
$$
인 실계수 다항함수 $Q_k$가 있음을 귀납법으로 보이자. $Q_0 = 1$이고, $k$에서 성립하면 몫을 미분하여
$$
\begin{aligned}
Q_{k+1}(\xi) &= (1 + \xi^2)Q_k'(\xi) \\
&\quad - 2(k + 1)\xi\,Q_k(\xi)
\end{aligned}
$$
로 두면 된다. 특히 모든 $m^{(k)}$는 연속이므로 $m$은 모든 자연수 $k$에서 $k$번 연속미분가능하다. $0$ 이상인 정수 $j$에서 $|\xi|^j \le (1 + \xi^2)^j$이므로, $Q_k$의 계수의 절댓값의 합을 $B$라 하고 $Q_k$의 식에 나오는 가장 큰 지수를 $M$이라 하면
$$
|m^{(k)}(\xi)| \le |Q_k(\xi)| \le B(1 + \xi^2)^M
$$
이다. [[rapidly-decreasing-function|급감소함수]]의 (3)의 (i)에 의해 $m$과 급감소함수의 곱은 급감소함수이다.

**2.** $u$가 급감소함수이면 $u''$도 급감소함수이고, [[fourier-transform-of-rapidly-decreasing-functions|급감소함수의 푸리에 변환]]의 (1)의 (i)에 의해
$$
\begin{aligned}
&\mathsf{F}(-u'' + 4\pi^2 u)(\xi) \\
&\quad = 4\pi^2(1 + \xi^2)\,\mathsf{F}u(\xi)
\end{aligned}
$$
이다. [[fourier-inversion-formula|푸리에 반전 공식]]의 (3)에 의해 $u$가 방정식을 만족하는 것은 정확히 이 식의 오른쪽이 모든 $\xi$에서 $\mathsf{F}g(\xi)$일 때, 곧
$$
\mathsf{F}u = \frac{1}{4\pi^2}\,m\,\mathsf{F}g
$$
일 때이다. $\mathsf{F}g$는 급감소함수이므로(급감소함수의 푸리에 변환의 (3)) 1에 의해 오른쪽은 급감소함수이고, 푸리에 반전 공식의 (4)에 의해 이런 급감소함수 $u$는 정확히 하나 있다.

**3.** [[fourier-transform-examples|푸리에 변환의 예]]의 (1)에 의해 $E$는 알맞게 감소하고 $\mathsf{F}E = \frac{1}{\pi}m$이다. [[convolution-on-the-line|ℝ 위의 합성곱]]의 (1), (3)에 의해 $\frac{1}{4\pi}(E * g)$는 알맞게 감소하고 그 변환은
$$
\frac{1}{4\pi}\cdot\frac{1}{\pi}\,m\,\mathsf{F}g = \mathsf{F}u
$$
이다. 푸리에 반전 공식의 (3)에 의해 $u = \frac{1}{4\pi}(E * g)$이다. 곧
$$
\begin{aligned}
u(x) &= \frac{1}{4\pi}\int_{-\infty}^{\infty} \Bigl(\exp(-2\pi|x - y|) \\
&\qquad\qquad \cdot g(y)\Bigr)\,dy
\end{aligned}
$$
이다. $g \ge 0$이면 적분하는 함수가 $0$ 이상이므로 $u \ge 0$이다. 그러하다.
:::

:::exercise[푸리에 변환으로 나눈 네 조각]
$f$를 급감소함수라 하고, $\mathsf{F}^0 f = f$, $\mathsf{F}^{k+1}f = \mathsf{F}(\mathsf{F}^k f)$로 두자. $j = 0, 1, 2, 3$에 대하여
$$
f_j = \frac{1}{4}\sum_{k=0}^{3} i^{jk}\,\mathsf{F}^k f
$$
로 정한다.

1. $f = f_0 + f_1 + f_2 + f_3$이고 $\mathsf{F}f_j = (-i)^j f_j$임을 보여라.
2. 급감소함수 $g_0$, $g_1$, $g_2$, $g_3$이 $f = g_0 + g_1 + g_2 + g_3$이고 모든 $j$에서 $\mathsf{F}g_j = (-i)^j g_j$를 만족하면 $g_j = f_j$임을 보여라.
3. $f(x) = x^3\exp(-\pi x^2)$일 때 $\mathsf{F}f$를 구하고 네 조각을 구하여라.
:::

:::solution
급감소함수의 푸리에 변환은 급감소함수이고, 네 번 변환하면 자기 자신이다([[fourier-inversion-formula|푸리에 반전 공식]]의 (4)). 곧 $\mathsf{F}^4 f = f$이다. 정수 $l$에 대하여 $w = i^l$로 두면 $w^4 = 1$이므로, $w \ne 1$이면 $1 + w + w^2 + w^3 = \frac{w^4 - 1}{w - 1} = 0$이고 $w = 1$이면 이 합은 $4$이다.

**1.** $j$에 대하여 더하면 $\mathsf{F}^k f$의 계수는 $\frac{1}{4}\sum_{j=0}^{3} (i^k)^j$이고, 이것은 $k = 0$이면 $1$, $k = 1, 2, 3$이면 $0$이다. 따라서 $f_0 + f_1 + f_2 + f_3 = f$이다. 또 [[fourier-transform|푸리에 변환]]의 (3)에 의해
$$
\begin{aligned}
\mathsf{F}f_j &= \frac{1}{4}\sum_{k=0}^{3} i^{jk}\,\mathsf{F}^{k+1}f \\
&= i^{-j}\cdot\frac{1}{4}\sum_{k=0}^{3} i^{j(k+1)}\,\mathsf{F}^{k+1}f
\end{aligned}
$$
이다. $\mathsf{F}^4 f = f$이고 $i^{4j} = 1$이므로 $k = 3$인 항은 $f_j$의 식의 $k = 0$인 항과 같다. 그래서 오른쪽은 $i^{-j}f_j = (-i)^j f_j$이다.

**2.** $\mathsf{F}^k g_l = (-i)^{lk}g_l = i^{-lk}g_l$이므로
$$
\begin{aligned}
f_j &= \frac{1}{4}\sum_{k=0}^{3} i^{jk}\sum_{l=0}^{3} \mathsf{F}^k g_l \\
&= \sum_{l=0}^{3}\Bigl(\frac{1}{4}\sum_{k=0}^{3} (i^{j-l})^k\Bigr)g_l
\end{aligned}
$$
이다. 괄호 안은 $l = j$이면 $1$이고, $l \ne j$이면 $i^{j-l} \ne 1$이므로 $0$이다. 따라서 $f_j = g_j$이다.

**3.** $G(x) = \exp(-\pi x^2)$으로 두자. $\mathsf{F}G = G$이므로 [[fourier-transform-of-rapidly-decreasing-functions|급감소함수의 푸리에 변환]]의 (1)의 (ii)를 $k = 3$으로 쓰면
$$
\begin{aligned}
G^{(3)}(\xi) &= (-2\pi i)^3\,\mathsf{F}f(\xi) \\
&= 8\pi^3 i\,\mathsf{F}f(\xi)
\end{aligned}
$$
이다. 미분하면 $G'(\xi) = -2\pi\xi G(\xi)$, $G''(\xi) = (4\pi^2\xi^2 - 2\pi)G(\xi)$,
$$
G^{(3)}(\xi) = (-8\pi^3\xi^3 + 12\pi^2\xi)G(\xi)
$$
이므로
$$
\mathsf{F}f(\xi) = i\Bigl(\xi^3 - \frac{3}{2\pi}\xi\Bigr)G(\xi)
$$
이다. $p(x) = xG(x)$로 두면 $\mathsf{F}f = if - \frac{3i}{2\pi}p$이고, [[fourier-transform-examples|푸리에 변환의 예]]의 (3)에 의해 $\mathsf{F}p = -ip$이다. $q = f - \frac{3}{4\pi}p$로 두면
$$
\begin{aligned}
\mathsf{F}q &= if - \frac{3i}{2\pi}p + \frac{3i}{4\pi}p \\
&= i\Bigl(f - \frac{3}{4\pi}p\Bigr) = iq
\end{aligned}
$$
이다. $(-i)^1 = -i$이고 $(-i)^3 = i$이므로, $f = \frac{3}{4\pi}p + q$에 2를 쓰면 $f_0$과 $f_2$는 영함수이고
$$
\begin{aligned}
f_1(x) &= \frac{3}{4\pi}\,x\exp(-\pi x^2), \\
f_3(x) &= \Bigl(x^3 - \frac{3}{4\pi}x\Bigr)\exp(-\pi x^2)
\end{aligned}
$$
이다.
:::
