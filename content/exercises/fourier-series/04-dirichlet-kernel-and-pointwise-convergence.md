---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-diffyqs
    loc: "4.4절 4.4.2소절 Sine and cosine series (p.219) — 문제 '홀함수의 부분합은 $0$과 $\\pi$에서 $0$이다'와 같은 발상(홀함수의 푸리에 급수에는 사인 항만 남는다)"
  - ref: lebl-diffyqs
    loc: "4.3절 4.3.5소절 Exercises, 연습문제 4.3.10 (p.216) — 문제 '홀수의 세제곱의 역수를 번갈아 더한 합'과 같은 발상(푸리에 급수에 점을 넣어 수의 급수의 합을 구한다)"
added: 2026-12-03
---

:::exercise[두 디리클레 핵의 곱의 적분]
$0 \le N \le M$인 정수 $N$, $M$에 대하여
$$
\int_{-\pi}^{\pi} D_N(t)\,D_M(t)\,dt = 2\pi(2N + 1)
$$
임을 보여라. 특히 $\int_{-\pi}^{\pi} D_N(t)^2\,dt = 2\pi(2N + 1)$이다.
:::

:::solution
[[dirichlet-kernel|디리클레 핵]]의 (1)에 의해 $\iota \circ D_N$은 $-N \le n \le N$에서 $c_n = 1$인 계수가 나타내는 차수가 $N$ 이하인 삼각다항식이다. [[trigonometric-polynomial|삼각다항식]]의 (1)의 (ii)에 의해 $N < |n| \le M$에서 $c_n = 0$으로 둔 $c_{-M}, \dots, c_M$도 $\iota \circ D_N$을 나타낸다. $\iota \circ D_M$은 $-M \le n \le M$에서 $d_n = 1$인 계수가 나타낸다.

[[orthogonality-of-complex-exponentials|복소 지수함수의 직교 관계]]의 (3)에 의해
$$
\begin{aligned}
&\frac{1}{2\pi}\int_{-\pi}^{\pi} \iota(D_N(t))\,\overline{\iota(D_M(t))}\,dt \\
&\quad = \sum_{n=-M}^{M} c_n \cdot 1
\end{aligned}
$$
이다. [[symmetric-finite-sum|양쪽 유한 합]]의 (6)과 (3)에 의해 오른쪽은 $\sum_{n=-N}^{N} 1 = 2N + 1$이다. 실수의 켤레는 자기 자신이므로 왼쪽의 피적분함수는 $\iota(D_N(t)D_M(t))$이고, [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (2)에 의해 왼쪽은 $\iota\bigl(\frac{1}{2\pi}\int_{-\pi}^{\pi} D_ND_M\bigr)$이다. 따라서 $\int_{-\pi}^{\pi} D_ND_M = 2\pi(2N + 1)$이다. $M = N$이면 둘째 등식이다.
:::

:::exercise[디리클레 핵이 $0$이 되는 점]
$N$을 $0$ 이상인 정수라 하자. $-\pi \le t \le \pi$이고 $D_N(t) = 0$인 실수 $t$는 정확히
$$
\begin{gathered}
t = \frac{2\pi k}{2N + 1} \\
(k \text{는 정수},\ 1 \le |k| \le N)
\end{gathered}
$$
임을 보여라. 따라서 그런 점은 $2N$개이고, $N = 0$이면 없다.
:::

:::solution
$t = 0$이면 [[dirichlet-kernel|디리클레 핵]]의 (5)에 의해 $D_N(0) = 2N + 1 \ne 0$이다.

$0 < |t| \le \pi$라 하자. $t = 2\pi m$($m$은 정수)이면 $m \ne 0$이므로 $|t| \ge 2\pi > \pi$가 되어 모순이다. 따라서 $t \notin 2\pi\mathbb{Z}$이고, 디리클레 핵의 (5)에 의해 $\sin(t/2) \ne 0$이며
$$
D_N(t) = \frac{\sin\bigl((N + \tfrac{1}{2})t\bigr)}{\sin(t/2)}
$$
이다. 그래서 $D_N(t) = 0$인 것은 정확히 $\sin\bigl((N + \frac{1}{2})t\bigr) = 0$일 때이고, [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 정확히 $(N + \frac{1}{2})t = k\pi$인 정수 $k$가 있을 때, 곧 $t = 2\pi k/(2N + 1)$일 때이다.

이런 $t$가 $0 < |t| \le \pi$를 만족하는 것은 정확히 $0 < |k| \le N + \frac{1}{2}$일 때이고, $k$가 정수이므로 정확히 $1 \le |k| \le N$일 때이다. 서로 다른 $k$는 서로 다른 $t$를 주므로 점의 개수는 $k = \pm 1, \dots, \pm N$의 개수 $2N$이다. $N = 0$이면 $1 \le |k| \le 0$인 정수가 없다. 예를 들어 $N = 1$이면 점은 $\pm 2\pi/3$이다.
:::

:::exercise[홀함수의 부분합은 $0$과 $\pi$에서 $0$이다]
$f$가 적분가능한 $2\pi$-주기함수이고 모든 실수 $x$에서 $f(-x) = -f(x)$라 하자. $0$ 이상인 모든 정수 $N$에서 $s_N(f; 0) = 0$이고 $s_N(f; \pi) = 0$임을 보여라. 또 $f(0) = f(\pi) = 0$이고, 따라서 $f$의 푸리에 급수가 $0$과 $\pi$에서 각각 $f(0)$과 $f(\pi)$로 수렴함을 보여라.
:::

:::solution
[[fourier-partial-sum-as-integral|적분으로 쓴 푸리에 부분합]]의 (3)에 의해 모든 실수 $x$에서
$$
\begin{aligned}
&s_N(f; x) \\
&\quad = \frac{1}{2\pi}\int_0^\pi \bigl(f(x - t) + f(x + t)\bigr) \\
&\qquad\qquad \cdot D_N(t)\,dt
\end{aligned}
$$
이다.

$x = 0$이면 모든 $t$에서 $f(-t) + f(t) = 0$이다. $x = \pi$이면 [[periodic-function|주기함수]]의 (2)와 가정에 의해 $f(\pi + t) = f(t - \pi) = -f(\pi - t)$이므로 $f(\pi - t) + f(\pi + t) = 0$이다. 두 경우 모두 피적분함수가 영함수이므로 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (5)에 의해 적분은 $0$이다.

가정을 $x = 0$에 쓰면 $f(0) = -f(0)$이므로 $f(0) = 0$이다. $x = \pi$에 쓰고 주기성을 쓰면 $f(\pi) = f(-\pi) = -f(\pi)$이므로 $f(\pi) = 0$이다. 부분합이 모든 $N$에서 $0$이므로 $0$으로 수렴하고, 이것은 $f(0)$, $f(\pi)$와 같다.

$f$가 $0$이나 $\pi$ 근처에서 어떤 모양이든(값이 뛰어도) 이 결론은 성립한다. 예를 들어 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (4)의 톱니 모양 함수 $r$은 $\pi$에서 값이 뛰지만, 이 결과에 의해 $r$의 푸리에 급수는 $\pi$에서 $r(\pi) = 0$으로 수렴한다(그 항목의 (4)에 의해 $-\pi < x < \pi$에서 $r(-x) = -x = -r(x)$이고, $r(\pm\pi) = 0$이며, 주기성에 의해 모든 실수에서 $r(-x) = -r(x)$이다).
:::

:::exercise[홀수의 세제곱의 역수를 번갈아 더한 합]
[[trigonometric-series-examples|삼각급수의 예]]의 (2)가 주는 함수, 곧 $\sum_{n=1}^{N} \sin(nx)/n^3$이 $\mathbb{R}$ 위에서 고르게 수렴하는 함수를 여기서 $\Phi$라 하자. 다음을 보여라.

1. $0 \le x \le \pi/2$인 모든 $x$에서 $\Phi'(x) = \dfrac{x^2}{4} - \dfrac{\pi x}{2} + \dfrac{\pi^2}{6}$이다.
2. $\Phi(\pi/2) = \pi^3/32$이다.
3. 자연수 $k$에서의 값이 $(-1)^{k-1}/(2k - 1)^3$인 실수열의 급수는 수렴하고
   $$
   \sum_{k=1}^{\infty} \frac{(-1)^{k-1}}{(2k - 1)^3} = \frac{\pi^3}{32}
   $$
   이다.
:::

:::solution
삼각급수의 예의 (2)에 의해 $\Phi$는 실숫값이고 연속미분가능하며, 모든 실수 $x$에서 $\sum_{n=1}^{N} \cos(nx)/n^2$은 $N \to \infty$일 때 $\Phi'(x)$로 수렴하고, $\Phi(0) = 0$이며 $\Phi'(0) = \sum_{n=1}^{\infty} 1/n^2$이다.

**1.** $q$를 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (5)의 함수라 하자. 그 (5)에 의해 모든 실수 $y$에서 $s_N(q; y) = \frac{\pi^2}{3} + \sum_{n=1}^{N} \frac{4(-1)^n}{n^2}\cos(ny)$이다.

정수 $n$과 실수 $x$에서 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해
$$
\begin{aligned}
&\cos(n(x - \pi)) \\
&\quad = \cos(nx)\cos(n\pi) \\
&\qquad + \sin(nx)\sin(n\pi)
\end{aligned}
$$
이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\sin(n\pi) = 0$이고, 기본 함수의 푸리에 계수의 (1)의 (iii)과 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\cos(n\pi) = \operatorname{Re}\exp(in\pi) = (-1)^n$이다. $(-1)^n(-1)^n = 1$이므로
$$
\begin{aligned}
&\sum_{n=1}^{N} \frac{\cos(nx)}{n^2} \\
&\quad = \frac{1}{4}\Bigl(s_N(q; x - \pi) - \frac{\pi^2}{3}\Bigr)
\end{aligned}
$$
이다.

$0 < x \le \pi/2$라 하고 $y = x - \pi$로 두면 $-\pi < y \le -\pi/2$이다. $\delta = y + \pi > 0$으로 두면 $[y - \delta, y + \delta] = [-\pi, 2y + \pi] \subseteq [-\pi, \pi]$이고, 기본 함수의 푸리에 계수의 (5)에 의해 이 구간에서 $q$의 값은 $t^2$이다. [[continuously-differentiable]]의 (3), (4)와 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (3)에 의해 $q$를 $[y - \delta, y]$와 $[y, y + \delta]$로 제한한 것은 연속미분가능하므로, [[pointwise-convergence-for-piecewise-c1|조각마다 연속미분가능한 함수의 수렴]]의 (3)에 의해 $s_N(q; y)$는 $y^2$으로 수렴한다. $L = \frac{1}{4}\bigl(y^2 - \frac{\pi^2}{3}\bigr)$로 두면 위 식에 의해
$$
\sum_{n=1}^{N} \frac{\cos(nx)}{n^2} - L = \frac{1}{4}\bigl(s_N(q; y) - y^2\bigr)
$$
이므로, $|s_N(q; y) - y^2| < \varepsilon$인 $N$에서 왼쪽의 절댓값은 $\varepsilon/4 < \varepsilon$이다. 따라서 $\sum_{n=1}^{N} \cos(nx)/n^2$은 $L$로도 수렴하고, [[convergence-of-complex-sequences|복소수열의 수렴]]의 (2)(극한은 하나뿐이다)에 의해
$$
\Phi'(x) = L = \frac{x^2}{4} - \frac{\pi x}{2} + \frac{\pi^2}{6}
$$
이다.

$x = 0$이면 [[pointwise-convergence-examples|점마다 수렴하는 예]]의 (3)에 의해 $\Phi'(0) = \pi^2/6$이고, 이것은 오른쪽 식의 $x = 0$에서의 값이다.

**2.** [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (1)에 의해 $\Phi(\pi/2) - \Phi(0) = \int_0^{\pi/2} \Phi'$이다. 1에 의해 $[0, \pi/2]$에서 $\Phi'$의 값은 실함수 $P(x) = x^2/4 - \pi x/2 + \pi^2/6$의 값과 같으므로, [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (6)과 (2), [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\begin{aligned}
\int_0^{\pi/2} \Phi' &= \frac{1}{12}\Bigl(\frac{\pi}{2}\Bigr)^3 - \frac{\pi}{4}\Bigl(\frac{\pi}{2}\Bigr)^2 \\
&\quad + \frac{\pi^2}{6}\cdot\frac{\pi}{2} \\
&= \frac{\pi^3}{96} - \frac{\pi^3}{16} + \frac{\pi^3}{12} \\
&= \frac{\pi^3}{32}
\end{aligned}
$$
이다. $\Phi(0) = 0$이므로 $\Phi(\pi/2) = \pi^3/32$이다.

**3.** $\sin(n\pi/2)$를 구하자. $n = 2j$이면 $\sin(j\pi) = 0$이다(삼각함수의 주기성의 (5)). $n = 2j - 1$이면 $n\pi/2 = (j - 1)\pi + \pi/2$이므로 삼각함수의 주기성의 (2)에 의해 $\sin(n\pi/2) = \cos((j - 1)\pi) = (-1)^{j-1}$이다.

$P_N = \sum_{n=1}^{N} \sin(n\pi/2)/n^3$으로 두면, 삼각급수의 예의 (2)에 의해 $(P_N)$은 $\Phi(\pi/2) = \pi^3/32$로 수렴한다. 문제의 급수의 $m$번째 부분합을 $\sigma_m$이라 하자. $m$에 대한 귀납으로 $\sigma_m = P_{2m}$이다. $m = 1$이면 $P_2 = 1 + 0 = \sigma_1$이고, $\sigma_m = P_{2m}$이면
$$
\begin{aligned}
P_{2m + 2} &= P_{2m} + \frac{(-1)^m}{(2m + 1)^3} + 0 \\
&= \sigma_{m + 1}
\end{aligned}
$$
이다([[finite-sum-of-reals|실수의 유한 합]]의 (3)).

$\varepsilon > 0$이면 $N \ge N_0$에서 $|P_N - \pi^3/32| < \varepsilon$인 $N_0$이 있고, $m \ge N_0$이면 $2m \ge N_0$이므로 $|\sigma_m - \pi^3/32| < \varepsilon$이다. 따라서 급수는 수렴하고 합은 $\pi^3/32$이다.
:::

:::exercise[디리클레 핵의 절댓값의 적분은 유계가 아니다]
$N$을 양의 정수라 하자.

1. 
   $$
   \int_0^\pi |D_N(t)|\,dt \ge \frac{4}{\pi}\sum_{j=1}^{N} \frac{1}{j}
   $$
   임을 보여라.
2. 모든 실수 $B$에 대하여 $\int_0^\pi |D_N| > B$인 양의 정수 $N$이 있음을 보여라.
3. $f$가 적분가능한 $2\pi$-주기함수이고 모든 실수에서 $|f| \le B$이면 [[fourier-partial-sum-as-integral|적분으로 쓴 푸리에 부분합]]의 (1)에서 $|s_N(f; x)| \le \frac{B}{2\pi}\int_{-\pi}^{\pi} |D_N|$을 얻는다. $B > 0$이면 이 어림의 오른쪽이 $N$에 대해 유계가 아님을 보여라.
:::

:::solution
[[dirichlet-kernel|디리클레 핵]]의 (2)의 (i)에 의해 $D_N$은 연속이므로 $|D_N|$도 연속이고([[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)) 모든 닫힌구간에서 적분가능하다.

**1.** $\lambda = N + \frac{1}{2}$로 두고, $0 \le k \le N - 1$인 정수 $k$마다 $I_k = [k\pi/\lambda, (k + 1)\pi/\lambda]$로 두자. $(k + 1)\pi/\lambda \le N\pi/\lambda < \pi$이므로 $I_k \subseteq [0, \pi)$이다.

*$I_k$ 위의 어림.* $t \in I_k$, $t > 0$이라 하자. $0 < t < \pi$이므로 디리클레 핵의 (5)에 의해 $|D_N(t)| = |\sin(\lambda t)|/|\sin(t/2)|$이다. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)에 의해 $0 < |\sin(t/2)| \le t/2 \le (k + 1)\pi/(2\lambda)$이므로
$$
|D_N(t)| \ge \frac{2\lambda}{(k + 1)\pi}\,|\sin(\lambda t)|
$$
이다. $t = 0$($k = 0$일 때만)이면 오른쪽이 $0$이므로 이 부등식이 성립한다.

*사인의 적분.* $G(t) = -\cos(\lambda t)/\lambda$는 [[chain-rule|연쇄법칙]]의 (2)와 코사인과 사인의 도함수의 (1)에 의해 $G'(t) = \sin(\lambda t)$이다. [[antiderivative-and-integral-of-power|원시함수와 거듭제곱의 적분]]의 (2)에 의해
$$
\begin{aligned}
&\int_{I_k} \sin(\lambda t)\,dt \\
&\quad = \frac{\cos(k\pi) - \cos((k + 1)\pi)}{\lambda} \\
&\quad = \frac{2(-1)^k}{\lambda}
\end{aligned}
$$
이다. 여기서 $\cos(m\pi) = (-1)^m$은 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (1)의 (iii)과 [[cosine-and-sine|코사인과 사인]]의 (1)에서 나온다. [[monotonicity-of-the-integral|적분의 단조성]]의 (5)에 의해 $\int_{I_k} |\sin(\lambda t)|\,dt \ge 2/\lambda$이다.

*더하기.* 적분의 단조성의 (3)과 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해
$$
\int_{I_k} |D_N| \ge \frac{2\lambda}{(k + 1)\pi}\cdot\frac{2}{\lambda} = \frac{4}{(k + 1)\pi}
$$
이다. 점 $0, \pi/\lambda, \dots, N\pi/\lambda$는 $[0, N\pi/\lambda]$의 분할이므로 [[additivity-of-the-integral|적분의 구간 덧셈]]의 (3)에 의해 $\int_0^{N\pi/\lambda} |D_N| = \sum_{k=0}^{N-1} \int_{I_k} |D_N|$이고, 같은 항목의 (1)과 적분의 단조성의 (4)에 의해 $\int_0^\pi |D_N| \ge \int_0^{N\pi/\lambda} |D_N|$이다. 항마다 더하면(번호를 $j = k + 1$로 바꾼다)
$$
\int_0^\pi |D_N| \ge \sum_{j=1}^{N} \frac{4}{j\pi} = \frac{4}{\pi}\sum_{j=1}^{N} \frac{1}{j}
$$
이다.

**2.** $\sum_{j=1}^{N} 1/j$는 조화급수의 $N$번째 부분합이다. [[harmonic-series-diverges|조화급수의 발산]]의 (3)에 의해 이것이 $\pi B/4$보다 큰 $N$이 있고, 1에 의해 그 $N$에서 $\int_0^\pi |D_N| > B$이다.

**3.** 먼저 어림을 확인하자. [[fourier-partial-sum-as-integral|적분으로 쓴 푸리에 부분합]]의 (1)에 의해 $s_N(f; x)$는 $t$에서의 값이 $f(x - t)D_N(t)$인 함수의 적분을 $2\pi$로 나눈 것이다. [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (2), (3)과 [[modulus-of-complex-number|복소수의 절댓값]]의 (3), (5)에 의해 그 절댓값은 $\frac{1}{2\pi}\int_{-\pi}^{\pi} |f(x - t)|\,|D_N(t)|\,dt$ 이하이고, 적분의 단조성의 (3)과 적분의 선형성의 (4)에 의해 이것은 $\frac{B}{2\pi}\int_{-\pi}^{\pi} |D_N|$ 이하이다.

디리클레 핵의 (2)의 (i)에 의해 $|D_N|$은 짝이므로 [[integral-of-translated-and-reflected-function|옮기고 뒤집은 함수의 적분]]의 (2)와 적분의 구간 덧셈의 (1)에 의해 $\int_{-\pi}^{\pi} |D_N| = 2\int_0^\pi |D_N|$이다. 따라서 $B > 0$이므로 2에 의해 $\frac{B}{2\pi}\int_{-\pi}^{\pi} |D_N|$은 $N$에 대해 유계가 아니다. 곧 $|f| \le B$라는 가정만으로 이 적분 꼴을 직접 어림해서는 부분합을 $N$에 상관없이 누를 수 없다. [[dirichlet-convergence-theorem|디리클레 수렴 정리]]는 $|D_N|$의 적분 대신, 한 점의 립시츠 조건 아래에서 $\psi(t)D_N(t)$의 적분(그 정리의 (3))을 다룬다.
:::
