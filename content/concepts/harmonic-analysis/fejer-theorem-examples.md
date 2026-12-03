---
title: 페예르 정리의 예
title_en: Examples for Fejér's Theorem
aliases: [지수함수의 페예르 평균, 계단함수의 페예르 평균, 절댓값 함수의 페예르 평균, examples of Fejér means, Fejér means of the step function, Fejér means of the absolute value function]
kind: proposition
field: harmonic-analysis
msc: ["42A24"]
level: undergrad
proof: full
summary: "exp(ikx) 의 페예르 평균은 N > |k| 이면 (1 − |k|/N)exp(ikx), N ≤ |k| 이면 0 이라 k ≠ 0 이면 어느 N 에서도 exp(ikx) 와 같지 않다. 계단함수 h 의 페예르 평균은 π 의 정수배에서 늘 0 이고, 그 밖의 점에서 h(x) 로 수렴하며, 절댓값이 1 을 넘지 않지만, 어느 N 에서도 (0, π) 의 어떤 점에서 h 와 1/2 넘게 떨어져 있어 고르게 수렴하지 않는다. 절댓값 함수 g 의 페예르 평균은 g 로 고르게 수렴하고 값이 [0, π] 에 있다. 두 함수의 σ_2, σ_3 을 구한다."
requires: [real-number-arithmetic, absolute-value, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, symmetric-finite-sum, complex-plane-as-metric-space, continuous-map, continuity-in-metric-spaces, convergence-of-complex-sequences, addition-law-of-complex-exponential, trigonometric-values-and-pi-estimates, cosine-and-sine, periodicity-of-trigonometric-functions, periodic-function, trigonometric-polynomial, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, fejer-mean, fejer-theorem]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤의 두 문단 (pp.194–195)"
    checked: original
    note: "Example 11.8.3 은 [0, π] 에서 1, (−π, 0) 에서 −1 인 계단함수 h 를 늘이고 계수와 s_N(h; x) = Σ_{n=1}^{N} (2(1 − (−1)ⁿ)/(πn)) sin(nx) 를 구한다(p.194). 이어서 |x| 를 늘인 함수 g 의 계수와 s_N(g; x) = π/2 + Σ_{n=1}^{N} (2((−1)ⁿ − 1)/(πn²)) cos(nx) 를 구하고(p.195), h 의 부분합이 모든 N 에서 s_N(h; 0) = 0 이라는 것을 적는다(p.195). (2)와 (3)은 이 두 함수의 페예르 평균에 대한 것이고, (2)의 (ii)는 s_N(h; 0) = 0 을 π 의 정수배로 넓혀 평균한 것이다. 이 항목의 h 는 [−π, 0) 에서 −1, [0, π) 에서 1 로 늘인 것이라 출처의 h 와 π 의 홀수배에서 값이 다르고(이 항목의 h 는 −1, 출처의 h 는 1) 그 밖의 점에서는 같다."
  - ref: lebl-diffyqs
    loc: "4.2절 The trigonometric series, 4.2.3소절 The trigonometric series, Example 4.2.4 와 그 뒤의 문단 (pp.203–205); 4.2.4소절 Exercises, Exercise 4.2.4, 4.2.6 (p.206); 4.3절 More on the Fourier series, 4.3.1소절 2L-periodic functions, Example 4.3.1 (p.209)"
    checked: original
    note: "Example 4.2.4 의 사각파(−π < t ≤ 0 에서 0, 0 < t ≤ π 에서 π)는 π 의 정수배가 아닌 점에서 (π/2)(1 + h) 와 같고, 출처는 그 급수의 처음 세 항 π/2 + 2 sin t + (2/3) sin(3t) 를 적고(p.204) π 의 정수배에서 급수가 π/2 라고 적는다(p.205). (2)는 이 사각파와 π 의 정수배를 뺀 곳에서 (π/2)(1 + h) 의 관계로 이어지는 h 의 페예르 평균에 대한 것이다. Exercise 4.2.6(p.206)은 (−π, 0] 에서 −1, (0, π] 에서 1 인 함수(h 와 π 의 정수배에서만 다르다)를, Exercise 4.2.4(p.206)는 [−π, π] 위의 |t| 를 주기적으로 늘여 푸리에 급수를 구하게 하고, 뒤의 것은 (3)의 g 와 같은 함수이다. Example 4.3.1 은 (−1, 1] 의 |t| 를 늘인 2-주기 함수의 푸리에 급수를 구한다(p.209). (3)의 g 는 같은 식을 [−π, π] 위에서 2π-주기로 늘인 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유일성의 '출처에 없다'를 Lebl II 11.8절과 연습문제에서 다시 찾고 페예르 평균의 수치 넷을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $i$, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-number]]와 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 주고, "$x$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 복소수열의 수렴은 [[convergence-of-complex-sequences|복소수열의 수렴]], 푸리에 계수와 부분합 $s_N(f; x)$는 [[fourier-coefficients]]와 [[fourier-partial-sums]], 페예르 평균 $\sigma_N(f; x)$는 [[fejer-mean|페예르 평균]]의 것이다. $h$와 $g$는 [[fourier-coefficients-of-basic-functions|기본 함수들의 푸리에 계수]]의 (2)의 계단함수와 (3)의 절댓값 함수이다. 아래에서 $N$은 자연수, $x$는 실수이다.

1. (지수함수) $k$를 정수라 하고 $p_k$를 $x$에서의 값이 $\exp(ikx)$인 함수 $\mathbb{R} \to \mathbb{C}$라 하자. 그러면 $N > |k|$이면
   $$
   \sigma_N(p_k; x) = \Bigl(1 - \frac{|k|}{N}\Bigr)\exp(ikx)
   $$
   이고 $N \le |k|$이면 $\sigma_N(p_k; x) = 0$이다. 또 $|\sigma_N(p_k; x) - p_k(x)|$는 $N > |k|$이면 $|k|/N$, $N \le |k|$이면 $1$이다. 따라서 $k \ne 0$이면 어느 $N$에서도 $\sigma_N(p_k; \cdot) \ne p_k$이다. 한편 $N \ge |k|$인 $0$ 이상인 모든 정수 $N$에서 $s_N(p_k; x) = p_k(x)$이다.
2. (계단함수 $h$)
   - (i) $j$가 정수이고 $2j\pi < x < (2j + 1)\pi$이면 $h(x) = 1$이고, $(2j - 1)\pi < x < 2j\pi$이면 $h(x) = -1$이다. 모든 정수 $m$에서 $x \ne m\pi$이면, $x$는 어떤 정수 $j$에 대하여 이 두 열린구간 가운데 하나에 들고, $h$는 $x$에서 연속이며, $N$번째 항이 $\sigma_N(h; x)$인 복소수열은 $h(x)$로 수렴한다.
   - (ii) 모든 정수 $m$과 모든 $N$에서 $\sigma_N(h; m\pi) = 0$이다.
   - (iii) $\sigma_N(h; x)$는 실수인 복소수이고 $|\sigma_N(h; x)| \le 1$이다.
   - (iv) $\sigma_2(h; x) = \frac{2}{\pi}\sin x$이고 $\sigma_3(h; x) = \frac{8}{3\pi}\sin x$이다.
   - (v) (고른 수렴이 아니다) 모든 $N$에 대하여 $0 < y < \pi$인 실수 $y$가 있어 $|\sigma_N(h; y) - h(y)| > 1/2$이다.
3. (절댓값 함수 $g$)
   - (i) 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N_0$이 있어 $N \ge N_0$인 모든 자연수 $N$과 모든 실수 $x$에서 $|\sigma_N(g; x) - g(x)| < \varepsilon$이다.
   - (ii) $\sigma_N(g; x) = \iota(r)$이고 $0 \le r \le \pi$인 실수 $r$이 있다.
   - (iii) $\sigma_2(g; x) = \frac{\pi}{2} - \frac{2}{\pi}\cos x$이고 $\sigma_3(g; x) = \frac{\pi}{2} - \frac{8}{3\pi}\cos x$이다.
:::

:::english
Complex numbers, $i$, the function $\iota$ and the convention for writing real numbers in place of complex numbers are those of the entries on complex numbers and on the complex field, and absolute values are those of the entry on the modulus of a complex number. We give $\mathbb{R}$ the usual metric and $\mathbb{C}$ the metric of the complex plane, and "continuous at $x$" is that of the entry on continuous maps between topological spaces. Convergence of complex sequences is that of its entry, Fourier coefficients and partial sums $s_N(f; x)$ are those of the entries on Fourier coefficients and on partial sums of Fourier series, and Fejér means $\sigma_N(f; x)$ are those of the entry on Fejér means. $h$ and $g$ are the step function of (2) and the absolute value function of (3) of the entry on Fourier coefficients of basic functions. Below, $N$ is a natural number and $x$ is a real number.

1. (Exponentials) Let $k$ be an integer and let $p_k$ be the function $\mathbb{R} \to \mathbb{C}$ with value $\exp(ikx)$ at $x$. Then if $N > |k|$, we have
   $$
   \sigma_N(p_k; x) = \Bigl(1 - \frac{|k|}{N}\Bigr)\exp(ikx)
   $$
   and if $N \le |k|$, then $\sigma_N(p_k; x) = 0$. Moreover, $|\sigma_N(p_k; x) - p_k(x)|$ is $|k|/N$ if $N > |k|$ and $1$ if $N \le |k|$. Hence if $k \ne 0$, then $\sigma_N(p_k; \cdot) \ne p_k$ for every $N$. On the other hand, $s_N(p_k; x) = p_k(x)$ for every integer $N \ge 0$ with $N \ge |k|$.
2. (The step function $h$)
   - (i) If $j$ is an integer and $2j\pi < x < (2j + 1)\pi$, then $h(x) = 1$; if $(2j - 1)\pi < x < 2j\pi$, then $h(x) = -1$. If $x \ne m\pi$ for every integer $m$, then $x$ lies in one of these two open intervals for some integer $j$, $h$ is continuous at $x$, and the complex sequence whose $N$th term is $\sigma_N(h; x)$ converges to $h(x)$.
   - (ii) $\sigma_N(h; m\pi) = 0$ for every integer $m$ and every $N$.
   - (iii) $\sigma_N(h; x)$ is a real complex number and $|\sigma_N(h; x)| \le 1$.
   - (iv) $\sigma_2(h; x) = \frac{2}{\pi}\sin x$ and $\sigma_3(h; x) = \frac{8}{3\pi}\sin x$.
   - (v) (Not uniform) For every $N$ there is a real number $y$ with $0 < y < \pi$ and $|\sigma_N(h; y) - h(y)| > 1/2$.
3. (The absolute value function $g$)
   - (i) For every positive real number $\varepsilon$ there is a natural number $N_0$ such that $|\sigma_N(g; x) - g(x)| < \varepsilon$ for every natural number $N \ge N_0$ and every real number $x$.
   - (ii) There is a real number $r$ with $\sigma_N(g; x) = \iota(r)$ and $0 \le r \le \pi$.
   - (iii) $\sigma_2(g; x) = \frac{\pi}{2} - \frac{2}{\pi}\cos x$ and $\sigma_3(g; x) = \frac{\pi}{2} - \frac{8}{3\pi}\cos x$.
:::

## 직관

(1)은 페예르 평균이 계수를 $(1 - |n|/N)$배로 줄인다는 것을 가장 단순한 함수에서 본 것입니다. 부분합은 $N \ge |k|$이면 $\exp(ikx)$를 그대로 돌려주지만, $k \ne 0$이면 페예르 평균은 $N > |k|$에서 $|k|/N$만큼 떨어져 있고 $N$이 커져야 다가갑니다. [[fejer-mean|페예르 평균]]의 예 '$\exp(ix)$의 페예르 평균'은 $k = 1$인 경우입니다.

(2)는 페예르 정리의 결론을 하나씩 계단함수에서 확인합니다. 연속인 점에서는 함수값으로((i)), 점프에서는 두 한쪽 값 $1$과 $-1$의 평균 $0$으로((ii)) 갑니다. 페예르 평균은 값의 범위를 넘지 않으므로 $[-1, 1]$에 머뭅니다((iii)). 하지만 $h$가 연속이 아니므로 페예르 정리의 (1)은 쓸 수 없고, 실제로 수렴은 고르지 않습니다((v)). 페예르 평균은 연속함수라 $0$에서의 값 $0$ 근처에 머물다가 오른쪽의 값 $1$로 올라가야 하는데, 그 사이에서 $1$과 떨어진 곳이 늘 남습니다.

(3)의 $g$는 연속이라 페예르 정리의 (1)이 그대로 쓰입니다.

## 증명

:::idea
모두 [[fejer-mean|페예르 평균]]의 (2)(계수의 꼴), (6)·(7)(크기와 실숫값)과 [[fejer-theorem|페예르 정리]]의 (1)·(2)를 계수가 알려진 함수에 쓴 것이다. (2)의 (v)는 페예르 평균이 연속이고 $0$에서 값이 $0$이라는 것으로 $0$ 가까이의 점을 잡는다.
:::

:::hint
(2)의 (i)에서 $h(x)$를 구할 때는 [[periodic-function|주기함수]]의 (4)의 (i)이 주는 정수, 곧 $-\pi + 2j\pi \le x < \pi + 2j\pi$인 $j$가 무엇인지 먼저 보세요.
:::

:::proof
**1의 증명.** [[trigonometric-polynomial|삼각다항식]]의 (2)의 (i)과 [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $p_k$는 적분가능한 $2\pi$-주기함수이고 $\hat{p}_k(k) = 1$, $n \ne k$이면 $\hat{p}_k(n) = 0$이다. [[fejer-mean|페예르 평균]]의 (2)에 의해
$$
\begin{aligned}
&\sigma_N(p_k; x) \\
&\quad = \sum_{n=-(N-1)}^{N-1} \Bigl(1 - \frac{|n|}{N}\Bigr)\hat{p}_k(n) \\
&\qquad\qquad \cdot \exp(inx)
\end{aligned}
$$
이다. $N > |k|$이면 $|k| \le N - 1$이므로, $n \ne k$인 항이 모두 $0$이라 [[trigonometric-polynomial|삼각다항식]]의 (1)의 (i)에 의해 합은 $k$번째 항 $(1 - |k|/N)\exp(ikx)$이다. $N \le |k|$이면 $|n| \le N - 1 < |k|$인 모든 $n$에서 $n \ne k$이므로 모든 항이 $0$이고, [[symmetric-finite-sum|양쪽 유한 합]]의 (3)에 의해 합은 $(2(N - 1) + 1) \cdot 0 = 0$이다.

[[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해 $|\exp(ikx)| = 1$이다. $N > |k|$이면 $\sigma_N(p_k; x) - p_k(x) = -\frac{|k|}{N}\exp(ikx)$이므로 [[modulus-of-complex-number]]의 (2), (3), (5)에 의해 그 절댓값은 $\frac{|k|}{N} \cdot 1 = |k|/N$이다. $N \le |k|$이면 그 차는 $-\exp(ikx)$이고 절댓값은 $1$이다. $k \ne 0$이면 두 경우 모두 이 값이 $0$이 아니므로, [[modulus-of-complex-number]]의 (1)에 의해 $\sigma_N(p_k; x) \ne p_k(x)$이다. $p_k$는 차수가 $|k|$ 이하인 삼각다항식이므로 마지막 문장은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 (1)의 마지막 문장이다.

**2의 증명.** $h$는 $-\pi \le y < 0$이면 값이 $-1$이고 $0 \le y < \pi$이면 값이 $1$인 함수 $h_0 : [-\pi, \pi) \to \mathbb{C}$의 $2\pi$-주기적 연장이다.

(i) $2j\pi < x < (2j + 1)\pi$이면 $-\pi + 2j\pi \le x < \pi + 2j\pi$이므로, [[periodic-function|주기함수]]의 (4)의 (ii)의 값의 식에서 정수는 $j$이고 $h(x) = h_0(x - 2j\pi)$이다. $0 < x - 2j\pi < \pi$이므로 $h(x) = 1$이다. $(2j - 1)\pi < x < 2j\pi$일 때도 같은 $j$가 그 정수이고, $-\pi < x - 2j\pi < 0$이므로 $h(x) = -1$이다.

모든 정수 $m$에서 $x \ne m\pi$라 하자. 주기함수의 (4)의 (i)에 의해 $(2j - 1)\pi \le x < (2j + 1)\pi$인 정수 $j$가 있고, $x \ne (2j - 1)\pi$이고 $x \ne 2j\pi$이므로 $(2j - 1)\pi < x < 2j\pi$이거나 $2j\pi < x < (2j + 1)\pi$이다. 그 열린구간을 $(\alpha, \beta)$라 하면 앞 문단에 의해 $h$는 $(\alpha, \beta)$에서 값이 $h(x)$인 상수이다. $\eta$를 $x - \alpha$와 $\beta - x$ 가운데 크지 않은 쪽으로 두면 $\eta > 0$이고, $|y - x| < \eta$이면 [[absolute-value]]의 (8)에 의해 $\alpha < y < \beta$이므로 $|h(y) - h(x)| = 0$이다. 그래서 모든 양의 실수 $\varepsilon$에 이 $\eta$가 맞고, [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)에 의해 $h$는 $x$에서 연속이다. [[fejer-theorem|페예르 정리]]의 (2)에 의해 $\sigma_N(h; x)$는 $h(x)$로 수렴한다.

(ii) [[fourier-coefficients-of-basic-functions|기본 함수들의 푸리에 계수]]의 (2)에 의해 $0$ 이상인 모든 정수 $k$에서 $s_k(h; m\pi) = 0$이다. 페예르 평균의 정의와 [[complex-finite-sum]]의 (8)의 상수의 합에 의해 $\sigma_N(h; m\pi) = \frac{1}{N}(N \cdot 0) = 0$이다.

(iii) $h$의 값은 $h_0$의 값 $1$, $-1$뿐이므로 $h$는 실숫값이고, [[modulus-of-complex-number]]의 (5)에 의해 모든 실수 $y$에서 $|h(y)| = 1$이다. [[fejer-mean|페예르 평균]]의 (7)과 (6)을 $B = 1$에 쓰면 된다.

(iv) [[fourier-coefficients-of-basic-functions|기본 함수들의 푸리에 계수]]의 (2)에 의해 $s_k(h; x) = \sum_{n=1}^{k} b_n(h)\sin(nx)$이고 $b_1(h) = \frac{2(1 - (-1))}{\pi} = \frac{4}{\pi}$, $b_2(h) = 0$이다. [[complex-finite-sum]]의 (2)에 의해 $s_0(h; x) = 0$이고 $s_1(h; x) = s_2(h; x) = \frac{4}{\pi}\sin x$이다. 정의와 [[complex-finite-sum]]의 (8)에 의해
$$
\begin{aligned}
\sigma_2(h; x) &= \tfrac{1}{2}\bigl(0 + \tfrac{4}{\pi}\sin x\bigr) = \tfrac{2}{\pi}\sin x, \\
\sigma_3(h; x) &= \tfrac{1}{3}\bigl(0 + \tfrac{8}{\pi}\sin x\bigr) = \tfrac{8}{3\pi}\sin x
\end{aligned}
$$
이다.

(v) $N$을 자연수라 하자. 페예르 평균의 (2)에 의해 $y$에서의 값이 $\sigma_N(h; y)$인 함수 $\mathbb{R} \to \mathbb{C}$는 연속이고, (ii)에 의해 $0$에서의 값은 $0$이다. [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (2)와 (1)의 (c)를 $\varepsilon = 1/2$에 쓰면 양의 실수 $\eta$가 있어 $|y| < \eta$인 모든 실수 $y$에서 $|\sigma_N(h; y)| < 1/2$이다. $y$를 $\eta/2$와 $\pi/2$ 가운데 크지 않은 쪽으로 두면 $0 < y < \pi$이고 $|y| < \eta$이다. (i)을 $j = 0$에 쓰면 $h(y) = 1$이므로, [[complex-triangle-inequality|복소수의 삼각부등식]]의 (4)와 [[absolute-value]]의 (6), [[modulus-of-complex-number]]의 (2)에 의해
$$
\begin{aligned}
&|\sigma_N(h; y) - h(y)| \\
&\quad \ge |h(y)| - |\sigma_N(h; y)| \\
&\quad > 1 - \tfrac{1}{2} = \tfrac{1}{2}
\end{aligned}
$$
이다.

**3의 증명.** [[fourier-coefficients-of-basic-functions|기본 함수들의 푸리에 계수]]의 (3)에 의해 $g$는 연속이고 실숫값인 적분가능한 $2\pi$-주기함수이며 $[-\pi, \pi]$에서 $g(x) = |x|$이다.

(i) [[fejer-theorem|페예르 정리]]의 (1)이다.

(ii) $g_0$를 값이 $|y|$인 함수 $[-\pi, \pi] \to \mathbb{C}$라 하자. [[periodic-function|주기함수]]의 (4)의 (ii), (iii)에 의해 실수 $x$마다 정수 $j$가 있어 $-\pi \le x - 2j\pi < \pi$이고 $g(x) = g_0(x - 2j\pi) = \iota(|x - 2j\pi|)$이며, [[absolute-value]]의 (2), (7)에 의해 $0 \le |x - 2j\pi| \le \pi$이다. 그래서 $u(x) = \operatorname{Re} g(x)$로 둔 실함수 $u$는 [[complex-field]]의 (2)의 (ii)에 의해 $u(x) = |x - 2j\pi|$이고 $g = \iota \circ u$, $0 \le u \le \pi$이다. [[fejer-mean|페예르 평균]]의 (7)을 $m = 0$, $M = \pi$에 쓰면 된다.

(iii) 같은 항목의 (3)에 의해 $s_k(g; x) = \frac{\pi}{2} + \sum_{n=1}^{k} a_n(g)\cos(nx)$이고 $a_1(g) = \frac{2(-1 - 1)}{\pi} = -\frac{4}{\pi}$, $a_2(g) = 0$이다. 그래서 $s_0(g; x) = \frac{\pi}{2}$, $s_1(g; x) = s_2(g; x) = \frac{\pi}{2} - \frac{4}{\pi}\cos x$이고
$$
\begin{aligned}
\sigma_2(g; x) &= \tfrac{1}{2}\bigl(\pi - \tfrac{4}{\pi}\cos x\bigr) \\
&= \tfrac{\pi}{2} - \tfrac{2}{\pi}\cos x, \\
\sigma_3(g; x) &= \tfrac{1}{3}\bigl(\tfrac{3\pi}{2} - \tfrac{8}{\pi}\cos x\bigr) \\
&= \tfrac{\pi}{2} - \tfrac{8}{3\pi}\cos x
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[$x = 0$에서 $g$의 부분합과 페예르 평균]
$g(0) = 0$입니다. (3)의 (iii)의 증명의 식에서 [[cosine-and-sine|코사인과 사인]]의 (2)의 $\cos 0 = 1$을 쓰면 $s_0(g; 0) = \pi/2 \approx 1.571$, $s_1(g; 0) = s_2(g; 0) = \pi/2 - 4/\pi \approx 0.298$이고, $\sigma_2(g; 0) = \pi/2 - 2/\pi \approx 0.934$, $\sigma_3(g; 0) = \pi/2 - 8/(3\pi) \approx 0.722$입니다. 이 점에서 $s_1$, $s_2$는 $\sigma_2$, $\sigma_3$보다 $g(0)$에 더 가깝습니다. 한 까닭은 페예르 평균에 멀리 떨어진 $s_0(g; 0) = \pi/2$가 늘 $1/N$의 무게로 들어간다는 것입니다. 페예르 평균이 좋은 점은 빠르기가 아니라, 연속인 주기함수이기만 하면 반드시 고르게 수렴한다는 것입니다.
:::

:::counterexample[$N = 3$에서 $h$와 멀리 떨어진 점]
(2)의 (v)의 점을 $N = 3$에서 직접 찾아봅시다. (2)의 (iv)에 의해 $\sigma_3(h; x) = \frac{8}{3\pi}\sin x$이고, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 원주율의 어림]]의 (2)에 의해 $\sin(\pi/6) = 1/2$이므로 $\sigma_3(h; \pi/6) = \frac{4}{3\pi} \approx 0.424$입니다. (2)의 (i)에 의해 $h(\pi/6) = 1$이므로 차는 약 $0.576$으로 $1/2$보다 큽니다. 그래서 "$N$을 하나 잡으면 $(0, \pi)$ 전체에서 $\sigma_N(h; \cdot)$이 $h$와 $1/2$보다 가깝다"는 것은 $N = 3$에서도 거짓이고, (2)의 (v)에 의해 어느 $N$에서도 거짓입니다.
:::

## 확인 질문

:::check[(1)에서 $k = 0$이면 무엇을 얻는가?]
$p_0$은 값이 $\exp(0) = 1$인 상수함수입니다. 모든 자연수 $N$이 $N > 0 = |k|$를 만족하므로 $\sigma_N(p_0; x) = (1 - 0/N) \cdot 1 = 1$이고, 차는 $|k|/N = 0$입니다. 상수함수는 첫 $N$부터 페예르 평균과 같습니다. "어느 $N$에서도 $\sigma_N(p_k; \cdot) \ne p_k$"에 $k \ne 0$이 붙은 까닭이 이것입니다.
:::

:::check[$\sigma_N(h; \pi/2)$는 $N$이 커지면 어디로 가는가?]
$\pi/2$는 $\pi$의 정수배가 아니고 $0 < \pi/2 < \pi$이므로, (2)의 (i)을 $j = 0$에 쓰면 $h(\pi/2) = 1$이고 $\sigma_N(h; \pi/2)$는 $1$로 수렴합니다. 처음 값은 (2)의 (iv)와 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)의 $\sin(\pi/2) = 1$에 의해 $\sigma_2(h; \pi/2) = 2/\pi \approx 0.637$, $\sigma_3(h; \pi/2) = 8/(3\pi) \approx 0.849$이고, (2)의 (iii)대로 $1$을 넘지 않습니다.
:::
