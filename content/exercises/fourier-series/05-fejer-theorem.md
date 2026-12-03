---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 11.8.1소절 Trigonometric polynomials, Proposition 11.8.1 과 그 증명 (p.193) — 문제 '푸리에 계수가 모두 실수인 연속함수'와 짝을 이루는 발상(출처는 삼각다항식이 실숫값인 것이 정확히 모든 m 에서 c_{−m} 이 c_m 의 켤레일 때임을, 켤레를 계수의 적분 안으로 넣어 보인다. 이 문제는 계수가 실수인 것과 f(−x) 가 f(x) 의 켤레인 것을 잇는다)"
added: 2026-12-03
---

:::exercise[$\pi$에서의 페예르 핵의 값]
1. $0$ 이상인 모든 정수 $k$에서 $\sin(k\pi + \pi/2) = (-1)^k$임을 보여라.
2. 자연수 $N$에 대하여, $N$이 홀수이면 $K_N(\pi) = 1/N$이고 $N$이 짝수이면 $K_N(\pi) = 0$임을 [[fejer-kernel|페예르 핵]]의 (3)으로 보여라.
3. $0$ 이상인 모든 정수 $k$에서 $D_k(\pi) = (-1)^k$임을 보이고, 이것으로 2의 값을 [[fejer-mean|페예르 평균]]의 (1)의 (ii)에서 다시 얻어라.
:::

:::solution
아래에서 "주기성"은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 번호이다.

**1.** $k$에 대한 귀납법으로 보인다. $k = 0$이면 주기성의 (1)에 의해 $\sin(\pi/2) = 1 = (-1)^0$이다. 어떤 $k$에서 $\sin(k\pi + \pi/2) = (-1)^k$라 하면, 주기성의 (2)의 $\sin(x + \pi) = -\sin x$를 $x = k\pi + \pi/2$에 써서
$$
\begin{aligned}
&\sin\bigl((k + 1)\pi + \pi/2\bigr) \\
&\quad = -\sin(k\pi + \pi/2) \\
&\quad = -(-1)^k = (-1)^{k+1}
\end{aligned}
$$
이다.

**2.** 먼저 $\pi \notin 2\pi\mathbb{Z}$이다. 정수 $m$에서 $\pi = 2\pi m$이면 양변을 $\pi$로 나누어 $1 = 2m$인데, $m \le 0$이면 $2m \le 0$이고 $m \ge 1$이면 $2m \ge 2$이므로 그런 정수는 없다. 페예르 핵의 (3)에 의해
$$
\begin{aligned}
K_N(\pi) &= \frac{\bigl(\sin(N\pi/2)\bigr)^2}{N\bigl(\sin(\pi/2)\bigr)^2} \\
&= \frac{\bigl(\sin(N\pi/2)\bigr)^2}{N}
\end{aligned}
$$
이다(주기성의 (1)에 의해 $\sin(\pi/2) = 1$). $N$이 짝수이면 $N = 2m$인 자연수 $m$이 있고 $N\pi/2 = m\pi \in \pi\mathbb{Z}$이므로 주기성의 (5)에 의해 $\sin(N\pi/2) = 0$, 곧 $K_N(\pi) = 0$이다. $N$이 홀수이면 $N = 2m + 1$인 $0$ 이상인 정수 $m$이 있고 $N\pi/2 = m\pi + \pi/2$이므로 1에 의해 $\sin(N\pi/2) = (-1)^m$, 그 제곱은 $1$이고 $K_N(\pi) = 1/N$이다.

**3.** 2에서 본 대로 $\pi \notin 2\pi\mathbb{Z}$이므로 [[dirichlet-kernel|디리클레 핵]]의 (5)에 의해
$$
\begin{aligned}
D_k(\pi) &= \frac{\sin\bigl((k + \tfrac{1}{2})\pi\bigr)}{\sin(\pi/2)} \\
&= \sin(k\pi + \pi/2) = (-1)^k
\end{aligned}
$$
이다(마지막은 1). 페예르 핵의 정의에 의해 $K_N(\pi) = \frac{1}{N}\sum_{k=0}^{N-1} D_k(\pi) = \frac{1}{N}\sum_{k=0}^{N-1} (-1)^k$이고, 이것을 복소수 자리에 쓴 $\iota(K_N(\pi))$는 $s_k = (-1)^k$인 0부터 번호가 붙은 복소수열의 $N$번째 체사로 평균이다. 페예르 평균의 (1)의 (ii)에 의해 이 평균은 $N$이 짝수이면 $0$, 홀수이면 $1/N$이고, 2의 값과 같다.
:::

:::exercise[제곱 함수 $q$의 $0$에서 페예르 정리의 어림 쓰기]
$q$를 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (5)의 함수(값이 $x^2$인 함수 $[-\pi, \pi] \to \mathbb{C}$의 $2\pi$-주기적 연장)라 하자.

1. [[fejer-theorem|페예르 정리]]의 (5)를 $x = 0$, $a = b = 0$, $\delta = 1/5$로 써서, $N \ge 153600$인 모든 자연수 $N$에서 $|\sigma_N(q; 0)| < 1/10$임을 보여라.
2. $\sigma_2(q; 0)$과 $\sigma_3(q; 0)$을 구하라.
:::

:::solution
**1.** 실수 $t$에서 $\psi(t) = (q(0 + t) - 0) + (q(0 - t) - 0) = q(t) + q(-t)$이다. $0 < t \le \pi$이면 $t$와 $-t$가 $[-\pi, \pi]$에 있으므로 기본 함수의 푸리에 계수의 (5)에 의해 $q(t) = q(-t) = t^2$이고, $\psi(t) = 2t^2$, $|\psi(t)| = 2t^2$이다.

[[trigonometric-values-and-pi-estimates|삼각함수의 값과 π의 어림]]의 (3)에 의해 $3 < \pi < 16/5$이므로 $\delta = 1/5$는 $0 < \delta < \pi$를 만족한다. $0 < t \le \delta$이면 $t^2 \le \delta^2$이므로 $|\psi(t)| \le 2\delta^2 = 2/25$이고, $\delta \le t \le \pi$이면 $t^2 \le \pi^2$이므로 $|\psi(t)| \le 2\pi^2$이다. 페예르 정리의 (5)를 $\alpha = 2/25$, $C = 2\pi^2$로 쓰면 모든 자연수 $N$에서
$$
\begin{aligned}
|\sigma_N(q; 0)| &\le \frac{1}{25} + \frac{18 \cdot 2\pi^2}{N \cdot (1/25)} \\
&= \frac{1}{25} + \frac{900\pi^2}{N}
\end{aligned}
$$
이다. $0 < \pi < 16/5$에서 $\pi^2 < 256/25$이므로 $900\pi^2 < 9216$이고, $N \ge 153600$이면
$$
\frac{900\pi^2}{N} < \frac{9216}{153600} = \frac{3}{50}
$$
이다. 따라서 $|\sigma_N(q; 0)| < 1/25 + 3/50 = 1/10$이다.

**2.** 기본 함수의 푸리에 계수의 (5)에 의해 $\hat{q}(0) = \pi^2/3$, $\hat{q}(\pm 1) = -2$, $\hat{q}(\pm 2) = 2/4 = 1/2$이다. [[fejer-mean|페예르 평균]]의 (2)를 $x = 0$에서 쓰면 $\exp(in \cdot 0) = 1$이므로, [[symmetric-finite-sum|양쪽 유한 합]]의 정의대로 $n$과 $-n$의 항을 묶어
$$
\begin{aligned}
\sigma_2(q; 0) &= \hat{q}(0) + \tfrac{1}{2}\bigl(\hat{q}(1) + \hat{q}(-1)\bigr) \\
&= \frac{\pi^2}{3} - 2, \\
\sigma_3(q; 0) &= \hat{q}(0) + \tfrac{2}{3}\bigl(\hat{q}(1) + \hat{q}(-1)\bigr) \\
&\quad + \tfrac{1}{3}\bigl(\hat{q}(2) + \hat{q}(-2)\bigr) \\
&= \frac{\pi^2}{3} - \frac{8}{3} + \frac{1}{3} = \frac{\pi^2 - 7}{3}
\end{aligned}
$$
이다. $\pi > 3$에서 $\pi^2 > 9$이므로 두 값은 모두 양수이다($\sigma_2(q; 0) \approx 1.290$, $\sigma_3(q; 0) \approx 0.957$). $q$는 연속이므로 페예르 정리의 (2)에 의해 $\sigma_N(q; 0)$은 $q(0) = 0$으로 수렴하고, 1의 $N$은 그것이 $1/10$ 안으로 들어오는 것을 보장하는 하나의 값일 뿐이다.
:::

:::exercise[페예르 평균의 립시츠 조건]
$f$를 적분가능한 $2\pi$-주기함수, $M$을 $0$ 이상인 실수라 하고, 모든 실수 $y$, $z$에서 $|f(y) - f(z)| \le M|y - z|$라 하자. 모든 자연수 $N$과 모든 실수 $y$, $z$에서
$$
|\sigma_N(f; y) - \sigma_N(f; z)| \le M|y - z|
$$
임을 보여라.
:::

:::solution
$N$, $y$, $z$를 정하자. 실수 $t$에서 $G_y(t) = f(y - t)K_N(t)$, $G_z(t) = f(z - t)K_N(t)$로 두자($K_N(t)$는 복소수 자리에 쓴 실수이다). [[fejer-mean|페예르 평균]]의 (3)을 $c = 0$으로 $y$와 $z$에 쓰면 $G_y$와 $G_z$는 $[-\pi, \pi]$에서 적분가능하고 $\sigma_N(f; y) = \frac{1}{2\pi}\int_{-\pi}^{\pi} G_y$, $\sigma_N(f; z) = \frac{1}{2\pi}\int_{-\pi}^{\pi} G_z$이다. $H = G_y - G_z$로 두면 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1)에 의해 $H$는 $[-\pi, \pi]$에서 적분가능하고
$$
\sigma_N(f; y) - \sigma_N(f; z) = \frac{1}{2\pi}\int_{-\pi}^{\pi} H
$$
이다. 같은 항목의 (2)와 (3)에 의해 $|H|$는 적분가능하고 $\bigl|\int_{-\pi}^{\pi} H\bigr| \le \int_{-\pi}^{\pi} |H|$이다.

[[fejer-kernel|페예르 핵]]의 (4)에 의해 $K_N(t) \ge 0$이므로 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)과 (5)에 의해, 또 $(y - t) - (z - t) = y - z$이므로 가정에 의해
$$
\begin{aligned}
|H(t)| &= |f(y - t) - f(z - t)| \\
&\qquad \cdot K_N(t) \\
&\le M|y - z|\,K_N(t)
\end{aligned}
$$
이다. 페예르 핵의 (5)에 의해 $K_N$은 $[-\pi, \pi]$에서 적분가능하고 $\int_{-\pi}^{\pi} K_N = 2\pi$이므로, [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 $t$에서의 값이 $M|y - z|K_N(t)$인 실함수는 적분가능하고 그 적분은 $2\pi M|y - z|$이다. [[monotonicity-of-the-integral|적분의 단조성]]의 (3)에 의해 $\int_{-\pi}^{\pi} |H| \le 2\pi M|y - z|$이고, 따라서
$$
\begin{aligned}
&|\sigma_N(f; y) - \sigma_N(f; z)| \\
&\quad \le \frac{1}{2\pi} \cdot 2\pi M|y - z| = M|y - z|
\end{aligned}
$$
이다.
:::

:::exercise[페예르 평균이 함수 자신과 같아지는 경우]
$f$를 적분가능한 $2\pi$-주기함수, $N$을 자연수라 하자. 모든 실수 $x$에서 $\sigma_N(f; x) = f(x)$인 것은 정확히 $f$가 상수함수일 때임을 보여라.
:::

:::solution
아래에서 "계수"는 [[fourier-coefficients|푸리에 계수]]의 번호이다.

*상수함수이면.* $f$의 값이 복소수 $w$이면 계수의 (6)에 의해 $\hat{f}(0) = w$이고 $n \ne 0$이면 $\hat{f}(n) = 0$이다. [[fejer-mean|페예르 평균]]의 (2)의 합에서 $n \ne 0$인 항은 모두 $0$이고 $n = 0$인 항은 $(1 - 0)\,w\exp(0) = w$이므로 모든 실수 $x$에서 $\sigma_N(f; x) = w = f(x)$이다.

*거꾸로.* 모든 $x$에서 $\sigma_N(f; x) = f(x)$라 하자. 페예르 평균의 (2)에 의해 $x$에서의 값이 $\sigma_N(f; x)$인 함수 $P$는 연속인 삼각다항식이고, 그 $n$번째 계수는 $|n| \le N - 1$이면 $(1 - |n|/N)\hat{f}(n)$, $|n| \ge N$이면 $0$이다. $f = P$이므로 $f$는 연속이고, 계수의 (6)에 의해 $\hat{f}(n) = \hat{P}(n)$은 $P$의 $n$번째 계수이다. 따라서

- $|n| \ge N$이면 $\hat{f}(n) = 0$이다.
- $1 \le |n| \le N - 1$이면 $\hat{f}(n) = (1 - |n|/N)\hat{f}(n)$, 곧 $(|n|/N)\hat{f}(n) = 0$이고 $|n|/N \ne 0$이므로 $\hat{f}(n) = 0$이다($N = 1$이면 이런 $n$은 없다).

곧 $0$이 아닌 모든 정수 $n$에서 $\hat{f}(n) = 0$이다. 값이 $\hat{f}(0)$인 상수함수를 $c$라 하면 계수의 (6)에 의해 $\hat{c}(0) = \hat{f}(0)$이고 $n \ne 0$이면 $\hat{c}(n) = 0 = \hat{f}(n)$이다. $f$와 $c$는 연속인 $2\pi$-주기함수이고 모든 계수가 같으므로 [[uniqueness-of-fourier-coefficients|푸리에 계수의 유일성]]의 (1)에 의해 $f = c$, 곧 $f$는 상수함수이다.
:::

:::exercise[푸리에 계수가 모두 실수인 연속함수]
1. $f$가 적분가능한 $2\pi$-주기함수이고 모든 실수 $x$에서 $f(-x) = \overline{f(x)}$이면, 모든 정수 $n$에서 $\hat{f}(n)$이 실수임을 보여라.
2. $f$가 연속인 $2\pi$-주기함수이고 모든 정수 $n$에서 $\hat{f}(n)$이 실수이면, 모든 실수 $x$에서 $f(-x) = \overline{f(x)}$임을 보여라.
3. $x - 1 \in 2\pi\mathbb{Z}$이면 $w(x) = 1$, 그렇지 않으면 $w(x) = 0$인 함수 $w : \mathbb{R} \to \mathbb{C}$는 적분가능한 $2\pi$-주기함수이고 계수가 모두 $0$(실수)이지만 $w(-1) \ne \overline{w(1)}$임을 보여라. 곧 2에서 연속 가정을 뺄 수 없다.
:::

:::solution
아래에서 "계수"는 [[fourier-coefficients|푸리에 계수]], "사인과 코사인"은 [[cosine-and-sine|코사인과 사인]]의 번호이다. 실수 $y$에서 사인과 코사인의 (1)과 (3)에 의해
$$
\begin{aligned}
\exp(-iy) &= \cos y - i\sin y \\
&= \overline{\exp(iy)}
\end{aligned}
$$
이다.

**1.** 정수 $n$을 정하자. $h(t) = f(t)\exp(-int)$로 두면 계수의 (1)에 의해 $h$는 $[-\pi, \pi]$에서 적분가능하고 $\hat{f}(n) = \frac{1}{2\pi}\int_{-\pi}^{\pi} h$이다. [[integral-of-translated-and-reflected-function|옮긴 함수와 뒤집은 함수의 적분]]의 (4)의 둘째 등식에 의해 $t$에서의 값이 $h(-t) = f(-t)\exp(int)$인 함수는 $[-\pi, \pi]$에서 적분가능하고 그 적분은 $\int_{-\pi}^{\pi} h$이다. 가정에 의해
$$
\begin{aligned}
&f(-t)\exp(int) \\
&\quad = \overline{f(t)}\;\overline{\exp(-int)} \\
&\quad = \overline{f(t)\exp(-int)} = \overline{h(t)}
\end{aligned}
$$
이므로 [[properties-of-integral-of-complex-valued-function|복소수값 함수의 적분의 성질]]의 (1)에 의해
$$
\begin{aligned}
\int_{-\pi}^{\pi} h &= \int_{-\pi}^{\pi} \overline{h(t)}\,dt \\
&= \overline{\int_{-\pi}^{\pi} h}
\end{aligned}
$$
이다. 양변을 $2\pi$로 나누면 $\hat{f}(n) = \overline{\hat{f}(n)}$이고, 곧 $\operatorname{Im}\hat{f}(n) = 0$이다.

**2.** 자연수 $N$과 실수 $x$를 정하자. [[fejer-mean|페예르 평균]]의 (2)와 [[symmetric-finite-sum|양쪽 유한 합]]의 (2)에 의해
$$
\begin{aligned}
&\overline{\sigma_N(f; -x)} \\
&= \sum_{n=-(N-1)}^{N-1} \Bigl(1 - \frac{|n|}{N}\Bigr)\overline{\hat{f}(n)} \\
&\qquad\quad \cdot \overline{\exp(-inx)} \\
&= \sum_{n=-(N-1)}^{N-1} \Bigl(1 - \frac{|n|}{N}\Bigr)\hat{f}(n) \\
&\qquad\quad \cdot \exp(inx) \\
&= \sigma_N(f; x)
\end{aligned}
$$
이다(가운데에서 $\hat{f}(n)$이 실수라는 가정과 위의 $\overline{\exp(-iy)} = \exp(iy)$를 썼다). $f$는 연속이므로 [[fejer-theorem|페예르 정리]]의 (2)에 의해 $N$번째 항이 $\sigma_N(f; x)$인 복소수열은 $f(x)$로, $\sigma_N(f; -x)$인 복소수열은 $f(-x)$로 수렴한다. [[convergence-of-complex-sequences|복소수열의 수렴]]의 (3)에 의해 켤레를 취한 열 $\overline{\sigma_N(f; -x)}$는 $\overline{f(-x)}$로 수렴하고(실수부는 같고 허수부는 부호만 바뀐다), 이 열은 $\sigma_N(f; x)$의 열과 같으므로 같은 항목의 (2)에 의해 $\overline{f(-x)} = f(x)$이다. 양변의 켤레를 취하면 $f(-x) = \overline{f(x)}$이다.

**3.** $x - 1 \in 2\pi\mathbb{Z}$인 것은 정확히 $(x + 2\pi) - 1 \in 2\pi\mathbb{Z}$일 때이므로 $w$는 $2\pi$-주기이다. $x \in [-\pi, \pi]$이고 $x - 1 = 2\pi m$인 정수 $m$이 있으면 $-\pi - 1 \le 2\pi m \le \pi - 1$이고, $\pi > 3$이므로 $-2\pi < 2\pi m < 2\pi$, 곧 $m = 0$이고 $x = 1$이다. 따라서 $[-\pi, \pi] - \{1\}$에서 $w$는 영함수 $O$와 같고, 계수의 (7)의 (ii)에 의해 $w$는 적분가능한 $2\pi$-주기함수이며 모든 정수 $n$에서 $\hat{w}(n) = \hat{O}(n) = 0$이다(계수의 (6)).

$w(1) = 1$이므로 $\overline{w(1)} = 1$이다. 한편 $-1 - 1 = -2 = 2\pi m$인 정수 $m$이 있다면 $m \ne 0$이므로 $|2\pi m| \ge 2\pi > 6$인데 $|-2| = 2$이므로 모순이다. 곧 $w(-1) = 0 \ne 1 = \overline{w(1)}$이다. $w$는 1의 가정(계수가 실수)을 만족하지만 2의 결론을 만족하지 않으므로, 2에서 $f$의 연속 가정을 뺄 수 없다. 1의 방향은 연속을 쓰지 않는다.
:::

:::exercise[연속함수의 부분합과의 L² 거리를 페예르 정리로 누르기]
$f$를 연속인 $2\pi$-주기함수라 하자.

1. 양의 실수 $\varepsilon$에 대하여 [[fejer-theorem|페예르 정리]]의 (1)이 주는 자연수를 $N_0$이라 하자. $M \ge N_0 - 1$인 $0$ 이상인 모든 정수 $M$에서 $\|f(x) - s_M(f; x)\|_2 \le \varepsilon$임을 보여라.
2. 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $M_0$이 있어, $M \ge M_0$인 모든 정수 $M$에서
   $$
   0 \le \|f\|_2^2 - \sum_{n=-M}^{M} |\hat{f}(n)|^2 < \varepsilon
   $$
   임을 보여라.
:::

:::solution
[[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (1)에 의해 $f$는 적분가능한 $2\pi$-주기함수이다.

**1.** $M \ge N_0 - 1$인 $0$ 이상인 정수 $M$을 정하고 $N = M + 1$로 두면 $N$은 $N \ge N_0$인 자연수이다. $x$에서의 값이 $\sigma_N(f; x)$인 함수를 $P$라 하면, [[fejer-mean|페예르 평균]]의 (2)에 의해 $P$는 $d_n = (1 - |n|/N)\hat{f}(n)$($|n| \le M$)이 나타내는 차수가 $N - 1 = M$ 이하인 삼각다항식이고 적분가능한 $2\pi$-주기함수이다. [[best-approximation-by-fourier-partial-sums|푸리에 부분합의 최선 근사]]의 (3)을 $M$과 이 $P$에 쓰면
$$
\begin{aligned}
&\|f(x) - s_M(f; x)\|_2 \\
&\quad \le \|f(x) - P(x)\|_2
\end{aligned}
$$
이다. [[fourier-coefficients|푸리에 계수]]의 (2)에 의해 $f - P$는 적분가능한 $2\pi$-주기함수이고, 페예르 정리의 (1)에 의해 모든 실수 $x$에서 $|f(x) - P(x)| < \varepsilon$이므로 [[integral-inner-product|적분 내적]]의 (6)의 (i)을 $B = \varepsilon$으로 쓰면 $\|f(x) - P(x)\|_2 \le \varepsilon$이다. 두 부등식을 이으면 된다.

**2.** 양의 실수 $\varepsilon$에 대하여 $\varepsilon_1 = \varepsilon/(1 + \varepsilon)$으로 두면 $0 < \varepsilon_1 < 1$이고 $\varepsilon_1 < \varepsilon$이므로 $\varepsilon_1^2 < \varepsilon_1 < \varepsilon$이다. 페예르 정리의 (1)이 $\varepsilon_1$에 대하여 주는 자연수를 $N_0$이라 하고 $M_0 = N_0 - 1$로 두면 $M_0 \ge 0$이다. $M \ge M_0$이면 1에 의해 $\|f(x) - s_M(f; x)\|_2 \le \varepsilon_1$이고, 최선 근사의 (2)에 의해
$$
\begin{aligned}
&\|f\|_2^2 - \sum_{n=-M}^{M} |\hat{f}(n)|^2 \\
&\quad = \|f(x) - s_M(f; x)\|_2^2 \\
&\quad \le \varepsilon_1^2 < \varepsilon
\end{aligned}
$$
이다. 왼쪽은 $0$ 이상인 실수의 제곱이므로 $0$ 이상이다.
:::

:::exercise[$\pi/N$에서의 페예르 핵]
1. 모든 자연수 $N$에서
   $$
   \begin{aligned}
   &K_N(\pi/N) \\
   &= \frac{1}{N\bigl(\sin(\pi/(2N))\bigr)^2} \\
   &\ge \frac{4N}{\pi^2}
   \end{aligned}
   $$
   임을 보여라.
2. 실수열 $(c_N)$이 모든 자연수 $N$과 $0 < |t| \le \pi$인 모든 실수 $t$에서 $K_N(t) \le c_N$을 만족하면 $(c_N)$은 유계가 아니고, 따라서 수렴하지 않음을 보여라. 곧 [[fejer-kernel|페예르 핵]]의 (6)에서 $\delta$를 고정하지 않고 $0 < |t| \le \pi$ 전체에서 $N$이 커지면 작아지는 위쪽 어림은 얻을 수 없다.
:::

:::solution
**1.** $t = \pi/N$으로 두면 $0 < t \le \pi$이다. $t = 2\pi m$인 정수 $m$이 있다면 $t > 0$이므로 $m \ge 1$이고 $t \ge 2\pi > \pi$가 되어 모순이므로 $t \notin 2\pi\mathbb{Z}$이다. 페예르 핵의 (3)에 의해
$$
K_N(t) = \frac{\bigl(\sin(Nt/2)\bigr)^2}{N\bigl(\sin(t/2)\bigr)^2}
$$
이고, $Nt/2 = \pi/2$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 분자는 $1$이다. 이것이 첫째 등식이다.

$s = \pi/(2N)$으로 두면 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π의 어림]]의 (3)에 의해 $0 < s \le \pi/2 < 8/5 \le 2$이므로 [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (4)의 (iv)에 의해 $0 < \sin s$이고, 같은 항목의 (3)에 의해 $\sin s \le s$이다. 따라서 $0 < (\sin s)^2 \le s^2 = \pi^2/(4N^2)$이고, 양수의 역수는 순서를 뒤집으므로
$$
\begin{aligned}
K_N(\pi/N) &= \frac{1}{N(\sin s)^2} \\
&\ge \frac{4N^2}{N\pi^2} = \frac{4N}{\pi^2}
\end{aligned}
$$
이다.

**2.** 자연수 $N$마다 $t = \pi/N$은 $0 < |t| \le \pi$를 만족하므로 1에 의해 $c_N \ge K_N(\pi/N) \ge 4N/\pi^2$이다. 실수 $B$가 모든 $N$에서 $|c_N| \le B$를 만족한다고 하자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $B\pi^2/4 < N$인 자연수 $N$이 있고, 그 $N$에서 $c_N \ge 4N/\pi^2 > B$이므로 모순이다. 곧 $(c_N)$은 유계가 아니고, [[convergent-sequence-is-bounded|수렴하는 수열은 유계이다]]의 (2)에 의해 수렴하지 않는다.

한편 $\delta$를 $0 < \delta \le \pi$로 고정하면 페예르 핵의 (6)에 의해 $\delta \le |t| \le \pi$에서 $K_N(t) \le 36/(N\delta^2)$이고 이 위쪽 어림은 $N$이 커지면 작아진다. 1의 점 $\pi/N$은 $N$이 커지면 $0$으로 다가가므로, 고정된 $\delta$에 대하여 $N > \pi/\delta$이면 $|\pi/N| < \delta$가 되어 이 어림의 범위 밖에 놓인다.
:::
