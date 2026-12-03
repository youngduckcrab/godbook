---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-03
---

:::exercise[절댓값 함수에 가장 가까운 차수 $1$ 이하의 삼각다항식]
$g$를 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (3)의 함수(값이 $|x|$인 함수의 $2\pi$-주기적 연장)라 하자.

1. $s_1(g; x)$를 코사인으로 쓰고, $\|g(x) - s_1(g; x)\|_2^2 = \dfrac{\pi^2}{12} - \dfrac{8}{\pi^2}$임을 보여라.
2. $x$에서의 값이 $\pi/2 - \cos x$인 삼각다항식 $p$에 대하여 $\|g(x) - p(x)\|_2^2$를 구하고, 이것이 1의 값보다 큼을 보여라.
3. $\|g(x) - s_2(g; x)\|_2$가 $\|g(x) - s_1(g; x)\|_2$와 같음을 보여라.
:::

:::solution
기본 함수의 푸리에 계수의 (3)에 의해 $\hat{g}(0) = \pi/2$이고, $(-1)^{\pm 1} = -1$이므로 $\hat{g}(\pm 1) = -2/\pi$이며, $(-1)^{\pm 2} = 1$이므로 $\hat{g}(\pm 2) = 0$이다. 또 $a_1(g) = -4/\pi$이다.

**1.** [[fourier-partial-sums|푸리에 급수의 부분합]]의 (3)에 의해 $s_1(g; x) = \frac{\pi}{2} - \frac{4}{\pi}\cos x$이다. [[best-approximation-by-fourier-partial-sums|푸리에 부분합의 최선 근사]]의 (2)와 [[bessel-inequality-examples|베셀 부등식의 예]]의 (2)의 $\|g\|_2^2 = \pi^2/3$에 의해
$$
\begin{aligned}
&\|g(x) - s_1(g; x)\|_2^2 \\
&\quad = \frac{\pi^2}{3} - \Bigl(\frac{\pi^2}{4} + \frac{4}{\pi^2} + \frac{4}{\pi^2}\Bigr) \\
&\quad = \frac{\pi^2}{12} - \frac{8}{\pi^2}
\end{aligned}
$$
이다(어림값은 약 $0.0119$이다).

**2.** [[trigonometric-polynomial|삼각다항식]]의 (2)의 (ii)와 (3)에 의해 $p$는 $d_0 = \pi/2$, $d_{\pm 1} = -1/2$가 나타내는 차수가 $1$ 이하인 삼각다항식이다. 최선 근사의 (1)에 의해
$$
\begin{aligned}
&\|g(x) - p(x)\|_2^2 \\
&\quad = \frac{\pi^2}{12} - \frac{8}{\pi^2} + 2\Bigl(\frac{2}{\pi} - \frac{1}{2}\Bigr)^2 \\
&\quad = \frac{\pi^2}{12} - \frac{4}{\pi} + \frac{1}{2}
\end{aligned}
$$
이다. 여기서 $d_0 - \hat{g}(0) = 0$이고 $d_{\pm 1} - \hat{g}(\pm 1) = 2/\pi - 1/2$를 썼다. [[definition-of-pi|원주율]]의 (4)에 의해 $\pi < 4$이므로 $2/\pi > 1/2$이고, $(2/\pi - 1/2)^2 > 0$이다. 따라서 이 값은 1의 값보다 크다. 최선 근사의 (3)의 등호 조건($d_{\pm 1} \ne \hat{g}(\pm 1)$)과도 맞는다.

**3.** $\hat{g}(\pm 2) = 0$이므로 $\sum_{n=-2}^{2} |\hat{g}(n)|^2 = \sum_{n=-1}^{1} |\hat{g}(n)|^2$이다([[symmetric-finite-sum|양쪽 유한 합]]의 (6)). 최선 근사의 (2)에 의해 두 거리의 제곱이 같고, 둘 다 $0$ 이상이므로 거리도 같다.
:::

:::exercise[적분 내적을 반노름으로 되찾기]
$f$, $g$를 적분가능한 $2\pi$-주기함수라 하자. 다음을 보여라.

1. $\|f + g\|_2^2 + \|f - g\|_2^2 = 2\|f\|_2^2 + 2\|g\|_2^2$.
2. 
   $$
   \begin{aligned}
   4\langle f, g \rangle_2 ={}& \|f + g\|_2^2 - \|f - g\|_2^2 \\
   &+ i\|f + ig\|_2^2 \\
   &- i\|f - ig\|_2^2.
   \end{aligned}
   $$
:::

:::solution
[[fourier-coefficients|푸리에 계수]]의 (2)에 의해 $f \pm g$와 $ig$, $f \pm ig$는 적분가능한 $2\pi$-주기함수이다.

**1.** [[integral-inner-product|적분 내적]]의 (5)의 두 식을 더하면 $2\operatorname{Re}\langle f, g \rangle_2$가 지워져서 등식이 나온다.

**2.** 같은 (5)의 두 식을 빼면
$$
\|f + g\|_2^2 - \|f - g\|_2^2 = 4\operatorname{Re}\langle f, g \rangle_2
$$
이다. $g$ 대신 $ig$를 넣고, 적분 내적의 (3)에 의해 $\|ig\|_2 = \|g\|_2$, (2)에 의해 $\langle f, ig \rangle_2 = \overline{i}\langle f, g \rangle_2 = -i\langle f, g \rangle_2$임을 쓰면
$$
\begin{aligned}
&\|f + ig\|_2^2 - \|f - ig\|_2^2 \\
&\quad = 4\operatorname{Re}\bigl(-i\langle f, g \rangle_2\bigr)
\end{aligned}
$$
이다. $z = \langle f, g \rangle_2 = a + bi$($a$, $b$ 실수)이면 $-iz = b - ai$이므로 $\operatorname{Re}(-iz) = b = \operatorname{Im} z$이다. 따라서 오른쪽은
$$
4\operatorname{Re} z + i \cdot 4\operatorname{Im} z = 4z
$$
이다([[complex-field]]의 (4)).

곧 반노름 $\|\ \|_2$만 알면 적분 내적이 정해진다.
:::

:::exercise[$(\sin Nx)^2$를 곱한 적분의 극한]
$f$를 적분가능한 $2\pi$-주기함수라 하자. $N$에서의 값이
$$
\int_{-\pi}^{\pi} f(x)\,(\sin(Nx))^2\,dx
$$
인 0부터 번호가 붙은 복소수열이 $\frac{1}{2}\int_{-\pi}^{\pi} f$로 수렴함을 보여라. 여기서 $(\sin(Nx))^2$는 실수를 $\iota$로 옮긴 복소수이다.
:::

:::solution
[[trigonometric-polynomial-examples|삼각다항식의 예]]의 (1)을 $Nx$에 쓰면 모든 실수 $x$에서 $(\sin(Nx))^2 = \frac{1}{2} - \frac{1}{2}\cos(2Nx)$이다. 따라서
$$
\begin{aligned}
&f(x)(\sin(Nx))^2 \\
&\quad = \frac{1}{2}f(x) - \frac{1}{2}f(x)\cos(2Nx)
\end{aligned}
$$
이다. [[riemann-lebesgue-lemma|리만–르베그 보조정리]]의 (1)에 의해 $x$에서의 값이 $f(x)\cos(Mx)$인 함수는 $[-\pi, \pi]$에서 적분가능하므로, [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1)에 의해 왼쪽의 함수도 적분가능하고
$$
\begin{aligned}
&\int_{-\pi}^{\pi} f(x)(\sin(Nx))^2\,dx - \frac{1}{2}\int_{-\pi}^{\pi} f \\
&\quad = -\frac{1}{2}\int_{-\pi}^{\pi} f(x)\cos(2Nx)\,dx
\end{aligned}
$$
이다.

$\varepsilon > 0$이라 하자. 리만–르베그 보조정리의 (1)을 $2\varepsilon$에 쓰면 $0$ 이상인 정수 $N_0$이 있어 $M \ge N_0$인 모든 $M$에서 $\bigl|\int_{-\pi}^{\pi} f(x)\cos(Mx)\,dx\bigr| < 2\varepsilon$이다. $N \ge N_0$이면 $2N \ge N_0$이므로 위의 차의 절댓값은 $\frac{1}{2} \cdot 2\varepsilon = \varepsilon$보다 작다. 따라서 수열은 $\frac{1}{2}\int_{-\pi}^{\pi} f$로 수렴한다([[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 (ii)).

$f$가 값이 $1$인 상수함수이면 극한은 $\frac{1}{2} \cdot 2\pi = \pi$이다. $f$가 $\frac{1}{2}\int_{-\pi}^{\pi} f \ne 0$을 만족하면 수열이 $0$으로 가지 않는다는 점에서, $\cos(Nx)$나 $\sin(Nx)$를 한 번만 곱한 리만–르베그 보조정리의 적분과 다르다.
:::

:::exercise[계수의 곱의 합과 L² 반노름]
$f$, $g$를 적분가능한 $2\pi$-주기함수라 하자.

1. $0$ 이상인 모든 정수 $N$에서
   $$
   \sum_{n=-N}^{N} |\hat{f}(n)|\,|\hat{g}(n)| \le \|f\|_2\,\|g\|_2
   $$
   임을 보여라.
2. $f$가 연속미분가능한 $2\pi$-주기함수이면 $0$ 이상인 모든 정수 $N$에서
   $$
   \begin{aligned}
   &\sum_{n=-N}^{N} |\hat{f}(n)| \\
   &\quad \le |\hat{f}(0)| + \frac{\pi}{\sqrt{3}}\,\|f'\|_2
   \end{aligned}
   $$
   임을 보여라.
:::

:::solution
**1.** $a_n = |\hat{f}(n)|$, $b_n = |\hat{g}(n)|$로 두자. 양의 실수 $t$에 대하여 [[order-properties-of-reals|실수의 순서]]의 (5)의 (iii)에 의해 $0 \le (ta_n - b_n)^2$이고, 이것을 $t$로 나누면($t^{-1} > 0$, 같은 항목의 (6)의 (i))
$$
2a_nb_n \le t a_n^2 + \frac{b_n^2}{t}
$$
이다. [[symmetric-finite-sum|양쪽 유한 합]]의 (4)의 (i)과 (3)으로 더하고 [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 (1)을 $f$와 $g$에 쓰면
$$
2\sum_{n=-N}^{N} a_nb_n \le t\|f\|_2^2 + \frac{\|g\|_2^2}{t}
$$
이다.

$\|f\|_2 > 0$이고 $\|g\|_2 > 0$이면 $t = \|g\|_2/\|f\|_2$로 두어 오른쪽이 $2\|f\|_2\|g\|_2$가 되고 결론이 나온다.

$\|f\|_2 = 0$이면 베셀 부등식의 (1)에 의해 $\sum_{n=-N}^{N} a_n^2 \le 0$이다. 항이 모두 $0$ 이상이므로 각 $a_n^2$이 $0$이고(한 항이 양수이면 합이 그 항 이상이다 — 양쪽 유한 합의 (4)의 (i)), 따라서 모든 $a_n = 0$이고 왼쪽은 $0 = \|f\|_2\|g\|_2$이다. $\|g\|_2 = 0$일 때도 같다.

**2.** [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (1)에 의해 $f'$은 적분가능한 $2\pi$-주기함수이고, (4)에 의해 $n \ne 0$이면 $|\hat{f}(n)| = |\widehat{f'}(n)|/|n|$이다. $r$을 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (4)의 톱니 모양 함수라 하면, 같은 항목의 (6)에 의해 $n \ne 0$이면 $|\hat{r}(n)| = 1/|n|$이고 (4)에 의해 $\hat{r}(0) = 0$이다.

$w_0 = 0$, $n \ne 0$이면 $w_n = |\hat{f}(n)|$으로 두면, 모든 $n$에서 $w_n = |\widehat{f'}(n)|\,|\hat{r}(n)|$이다. 1을 $f'$과 $r$에 쓰고 [[bessel-inequality-examples|베셀 부등식의 예]]의 (3)의 $\|r\|_2^2 = \pi^2/3$을 쓰면
$$
\sum_{n=-N}^{N} w_n \le \|f'\|_2\,\|r\|_2 = \frac{\pi}{\sqrt{3}}\|f'\|_2
$$
이다. $|\hat{f}(n)| - w_n$은 $n = 0$에서 $|\hat{f}(0)|$이고 나머지에서 $0$이므로, 양쪽 유한 합의 (3)과 [[trigonometric-polynomial|삼각다항식]]의 (1)의 (i)(과 양쪽 유한 합의 (2)의 $\iota$)에 의해 $\sum_{n=-N}^{N} |\hat{f}(n)| = |\hat{f}(0)| + \sum_{n=-N}^{N} w_n$이다. 따라서 결론이 나온다.
:::

:::exercise[L² 반노름으로는 한 점의 값을 누를 수 없다]
$N$을 $0$ 이상인 정수라 하고, $-N \le n \le N$인 모든 $n$에서 $c_n = 1/(2N + 1)$인 계수가 나타내는 삼각다항식을 $p_N$이라 하자.

1. $p_N(0) = 1$이고 $\|p_N\|_2^2 = 1/(2N + 1)$임을 보여라.
2. "연속인 $2\pi$-주기함수 $f$마다 $|f(0)| \le C\|f\|_2$"를 만족하는 실수 $C$가 없음을 보여라.
:::

:::solution
**1.** $\exp(0) = 1$이므로 [[symmetric-finite-sum|양쪽 유한 합]]의 (3)에 의해 $p_N(0) = (2N + 1) \cdot \frac{1}{2N + 1} = 1$이다. [[integral-inner-product|적분 내적]]의 (7)의 (iii)에 의해
$$
\|p_N\|_2^2 = \sum_{n=-N}^{N} \frac{1}{(2N + 1)^2} = \frac{1}{2N + 1}
$$
이다.

**2.** 그런 $C$가 있다고 하자. [[trigonometric-polynomial|삼각다항식]]의 (5)에 의해 $p_N$은 연속인 $2\pi$-주기함수이므로 모든 $N$에서 $1 \le C/\sqrt{2N + 1}$이고, 양변이 $0$ 이상이므로 제곱하면 $2N + 1 \le C^2$이다. 그런데 [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $C^2 < n$인 자연수 $n$이 있고, $N = n$이면 $2N + 1 > n > C^2$이어서 모순이다.

반대 방향의 어림은 있다. [[integral-inner-product|적분 내적]]의 (6)의 (i)에 의해 $[-\pi, \pi]$에서 $|f| \le B$이면 $\|f\|_2 \le B$이다. 이 문제는 그 거꾸로가 성립하지 않음을 보여 준다.
:::
