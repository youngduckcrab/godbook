---
written_by: Claude
status: reviewed
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: "10.3절 Generating Functions for Continuous Densities, Example 10.17 (pp.395–396) — 문제 'e^(sx) 를 곱한 표준정규 밀도함수의 적분'과 같은 값(표준정규 밀도의 적률생성함수 e^(t²/2))을 그 책은 적률의 급수로 얻는다"
added: 2026-12-17
---

:::exercise[1 + t² 와 9 + t² 의 음의 거듭제곱]
다음 두 이상적분이 수렴함을 보이고 값을 구하라.
$$
\begin{gathered}
\int_0^\infty (1 + t^2)^{-4}\,dt, \\
\int_0^\infty (9 + t^2)^{-2}\,dt
\end{gathered}
$$
:::

:::solution
[[integral-of-inverse-powers-of-one-plus-square|1 + t²의 음의 거듭제곱의 이상적분]]의 (1)을 $n = 4$에 쓰면 첫째 적분은 수렴하고 그 값은 $W_6$이며, [[wallis-integral-examples|월리스 적분의 계산 예]]의 (1)에 의해 $W_6 = 5\pi/32$이다.

둘째: 모든 실수 $t$에서 $9 + t^2 = 9\bigl(1 + \tfrac{1}{9}t^2\bigr)$이고 두 인수가 양수이므로, [[real-power|양수의 실수 거듭제곱]]의 (4)의 (iv)에 의해
$$
\begin{aligned}
(9 + t^2)^{-2} &= 9^{-2}\Bigl(1 + \frac{1}{9}t^2\Bigr)^{-2} \\
&= \frac{1}{81}\Bigl(1 + \frac{1}{9}t^2\Bigr)^{-2}
\end{aligned}
$$
이다(같은 항목의 (2)에 의해 $9^{-2} = 1/81$). 1 + t²의 음의 거듭제곱의 이상적분의 (2)를 $n = 2$, $a = 1/9$에 쓰면 $(1 + \tfrac{1}{9}t^2)^{-2}$의 이상적분은 수렴하고 그 값은
$$
\frac{W_2}{\sqrt{1/9}} = \frac{\pi/4}{1/3} = \frac{3\pi}{4}
$$
이다($W_2 = \pi/4$는 월리스 적분의 계산 예의 (1)). [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 둘째 적분도 수렴하고
$$
\int_0^\infty (9 + t^2)^{-2}\,dt = \frac{1}{81}\cdot\frac{3\pi}{4} = \frac{\pi}{108}
$$
이다.
:::

:::exercise[표준정규 밀도함수의 제곱과 (x² − 1)² 를 곱한 적분]
다음 두 이상적분이 양 끝이 이상인 적분의 뜻으로 수렴함을 보이고 값을 구하라.
$$
\begin{gathered}
\int_{-\infty}^{\infty} \varphi(x)^2\,dx, \\
\int_{-\infty}^{\infty} (x^2 - 1)^2\,\varphi(x)\,dx
\end{gathered}
$$
:::

:::solution
**첫째.** [[standard-normal-density|표준정규 밀도함수]]의 정의와 [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
\varphi(x)^2 &= \frac{1}{2\pi}\exp\Bigl(-\frac{x^2}{2}\Bigr)^2 \\
&= \frac{1}{2\pi}\exp(-x^2)
\end{aligned}
$$
이다. [[gaussian-integral|가우스 적분]]의 (5)에 의해 $\exp(-x^2)$의 $\mathbb{R}$ 위의 이상적분은 양 끝이 이상인 적분의 뜻으로 수렴하고 값은 $\sqrt{\pi}$이므로, [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)에 의해 첫째 적분도 수렴하고
$$
\int_{-\infty}^{\infty} \varphi(x)^2\,dx = \frac{\sqrt{\pi}}{2\pi} = \frac{1}{2\sqrt{\pi}}
$$
이다($\pi = \sqrt{\pi}\sqrt{\pi}$). 값 $1/(2\sqrt{\pi}) \approx 0.28209$는 $\bigl(\int_{-\infty}^{\infty}\varphi(x)\,dx\bigr)^2 = 1$과 다르다.

**둘째.** $(x^2 - 1)^2\varphi(x) = x^4\varphi(x) - 2x^2\varphi(x) + \varphi(x)$이다. [[gaussian-moments|표준정규 밀도함수의 적률]]의 (1)에 의해 세 함수의 $\mathbb{R}$ 위의 이상적분은 수렴하고, 같은 항목의 (3)에 의해 그 값은 차례로 $3$, $1$, $1$이다. 이상적분의 성질의 (6)의 (i)에 의해 둘째 적분도 수렴하고
$$
\begin{aligned}
&\int_{-\infty}^{\infty} (x^2 - 1)^2\,\varphi(x)\,dx \\
&\qquad = 3 - 2 \cdot 1 + 1 = 2
\end{aligned}
$$
이다.
:::

:::exercise[e^(sx) 를 곱한 표준정규 밀도함수의 적분]
모든 실수 $s$에서 $\exp(sx)\,\varphi(x)$의 $\mathbb{R}$ 위의 이상적분이 양 끝이 이상인 적분의 뜻으로 수렴하고
$$
\int_{-\infty}^{\infty} \exp(sx)\,\varphi(x)\,dx = \exp\Bigl(\frac{s^2}{2}\Bigr)
$$
임을 보여라.
:::

:::solution
모든 실수 $x$에서
$$
sx - \frac{x^2}{2} = -\frac{1}{2}(x - s)^2 + \frac{s^2}{2}
$$
이다(오른쪽을 전개하면 $-\tfrac{1}{2}x^2 + sx - \tfrac{1}{2}s^2 + \tfrac{1}{2}s^2$이다). [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해
$$
\begin{aligned}
&\exp(sx)\,\varphi(x) \\
&\qquad = \frac{1}{\sqrt{2\pi}}\exp\Bigl(sx - \frac{x^2}{2}\Bigr) \\
&\qquad = \frac{\exp(s^2/2)}{\sqrt{2\pi}} \\
&\qquad\qquad \cdot \exp\Bigl(-\frac{1}{2}(x - s)^2\Bigr)
\end{aligned}
$$
이다. [[gaussian-integral-examples|가우스 적분으로 구하는 적분]]의 (1)을 $\lambda = 1/2$, $a = s$에 쓰면 $\exp\bigl(-\frac{1}{2}(x - s)^2\bigr)$의 $\mathbb{R}$ 위의 이상적분은 수렴하고 값은 $\sqrt{\pi/(1/2)} = \sqrt{2\pi}$이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)에 의해 $\exp(sx)\,\varphi(x)$의 이상적분도 수렴하고 값은
$$
\frac{\exp(s^2/2)}{\sqrt{2\pi}}\cdot\sqrt{2\pi} = \exp\Bigl(\frac{s^2}{2}\Bigr)
$$
이다. $s = 0$이면 [[standard-normal-density|표준정규 밀도함수]]의 (2)의 $\int_{-\infty}^{\infty}\varphi(x)\,dx = 1$과 같다.
:::

:::exercise[exp(cx²) 를 곱한 적분이 수렴하는 c 의 범위]
실수 $c$에 대하여 $\exp(cx^2)\,\varphi(x)$의 $\mathbb{R}$ 위의 이상적분을 생각한다.

1. $c < 1/2$이면 이 이상적분이 양 끝이 이상인 적분의 뜻으로 수렴하고 값이 $1/\sqrt{1 - 2c}$임을 보여라.
2. $c \ge 1/2$이면 이 이상적분이 수렴하지 않음을 보여라. 곧 1의 조건 $c < 1/2$은 뺄 수 없다.
:::

:::solution
[[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (1)에 의해 모든 실수 $x$에서
$$
\begin{aligned}
&\exp(cx^2)\,\varphi(x) \\
&\qquad = \frac{1}{\sqrt{2\pi}}\exp\Bigl(-\Bigl(\frac{1}{2} - c\Bigr)x^2\Bigr)
\end{aligned}
$$
이다. 이 함수는 연속함수이므로 [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $\mathbb{R}$과 그 부분 구간에서 국소 적분가능하다.

**1.** $\lambda = 1/2 - c$는 양수이므로 [[gaussian-integral|가우스 적분]]의 (5)에 의해 $\exp(-\lambda x^2)$의 $\mathbb{R}$ 위의 이상적분은 수렴하고 값은 $\sqrt{\pi/\lambda}$이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)에 의해 주어진 이상적분도 수렴하고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 값은
$$
\frac{1}{\sqrt{2\pi}}\sqrt{\frac{\pi}{\lambda}} = \sqrt{\frac{1}{2\lambda}} = \frac{1}{\sqrt{1 - 2c}}
$$
이다. 예컨대 $c = 1/4$이면 $\sqrt{2}$, $c = 3/8$이면 $2$, $c = -3/2$이면 $1/2$이다.

**2.** $c \ge 1/2$이면 모든 $x$에서 $-(1/2 - c)x^2 = (c - 1/2)x^2 \ge 0$이므로 [[exponential-function|지수함수]]의 (1), (2)에 의해 $\exp\bigl((c - 1/2)x^2\bigr) \ge \exp(0) = 1$이고, 피적분함수는 모든 $x$에서 $1/\sqrt{2\pi}$ 이상이다. 그러면 $0 < x$에서 [[monotonicity-of-the-integral|적분의 단조성]]의 (3)과 [[oriented-integral|방향 있는 적분]]의 (4)에 의해
$$
\begin{aligned}
\int_0^x \exp(ct^2)\,\varphi(t)\,dt &\ge \int_0^x \frac{1}{\sqrt{2\pi}}\,dt \\
&= \frac{x}{\sqrt{2\pi}}
\end{aligned}
$$
이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 이 값들의 집합은 위로 유계가 아니므로, [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $[0, \infty)$ 위의 이상적분은 $\infty$로 발산하고 수렴하지 않는다. $\mathbb{R}$ 위의 이상적분이 수렴한다면 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 (1)에 의해 나누는 점을 $0$으로 잡아도 $\int_0^\infty$가 수렴해야 하므로, $\mathbb{R}$ 위의 이상적분도 수렴하지 않는다.

$c = 1/2$이면 피적분함수는 상수 $1/\sqrt{2\pi}$이고, 1의 값 $1/\sqrt{1 - 2c}$는 분모가 $0$이 되어 뜻이 없다.
:::

:::exercise[Γ(n + 1/2) 와 Γ(n) 의 비]
자연수 $n$에 대하여 다음을 보여라.

1. $\dfrac{\Gamma(n + 1/2)}{\sqrt{n}\,\Gamma(n)} = \sqrt{n\pi}\cdot\dfrac{C(2n, n)}{4^n}$이다.
2. $\dfrac{1}{\sqrt{1 + 1/(2n)}} \le \dfrac{\Gamma(n + 1/2)}{\sqrt{n}\,\Gamma(n)} < 1$이고, 이 비의 수열은 $1$로 수렴한다.
3. $\Gamma(n + 1/2) < \sqrt{\Gamma(n)\,\Gamma(n + 1)}$이다.
:::

:::solution
**1.** [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (2)에 의해 $\Gamma(n + 1/2) = (2n)!\,\sqrt{\pi}/(4^n\,n!)$이고, [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (2)에 의해 $\Gamma(n) = (n - 1)!$이다. [[factorial-from-zero|0부터의 계승]]의 (1)에 의해 $n! = (n - 1)! \cdot n$이므로 $(n - 1)! = n!/n$이고, $\sqrt{n}\sqrt{n} = n$이므로
$$
\begin{aligned}
\frac{\Gamma(n + 1/2)}{\sqrt{n}\,\Gamma(n)} &= \frac{(2n)!\,\sqrt{\pi}\;n}{4^n\,(n!)^2\,\sqrt{n}} \\
&= \sqrt{n}\,\sqrt{\pi}\cdot\frac{(2n)!}{4^n\,(n!)^2}
\end{aligned}
$$
이다. [[values-of-wallis-integrals|월리스 적분의 값]]의 (3)에 의해 $(2n)!/(n!)^2 = C(2n, n)$이고, [[square-root-exists|제곱근의 존재]]의 (2)에 의해 $\sqrt{n}\sqrt{\pi} = \sqrt{n\pi}$이다.

**2.** 1과 [[central-binomial-coefficient-and-wallis|중심 이항계수의 월리스 어림]]의 (1)(오른쪽은 등호 없이 $< 1$)에서 부등식이 나오고, 같은 항목의 (3)의 첫째 수열에서 극한 $1$이 나온다.

**3.** 감마함수의 점화식과 계승의 (1)에 의해 $\Gamma(n + 1) = n\,\Gamma(n)$이고, [[gamma-function|감마함수]]의 (3)에 의해 $\Gamma(n) > 0$이므로 제곱근의 존재의 (2)에 의해 $\sqrt{\Gamma(n)\,\Gamma(n + 1)} = \sqrt{n\,\Gamma(n)^2} = \sqrt{n}\,\Gamma(n)$이다. 2의 오른쪽 부등식에 양수 $\sqrt{n}\,\Gamma(n)$을 곱하면 $\Gamma(n + 1/2) < \sqrt{\Gamma(n)\,\Gamma(n + 1)}$이다.

예컨대 $n = 1$이면 비는 $\Gamma(3/2)/\Gamma(1) = \sqrt{\pi}/2 \approx 0.88623$이고, 아래 끝은 $1/\sqrt{3/2} \approx 0.81650$이다.
:::
