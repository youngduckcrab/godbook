---
title: 기본 함수의 푸리에 계수
title_en: Fourier Coefficients of Basic Functions
aliases: [계단함수의 푸리에 계수, 절댓값 함수의 푸리에 급수, 톱니파의 푸리에 계수, x² 의 푸리에 계수, Fourier coefficients of the step function, Fourier series of |x|, sawtooth wave, Fourier series of x squared]
kind: theorem
field: harmonic-analysis
msc: ["42A16"]
level: undergrad
summary: "정수 n ≠ 0 에서 exp(−inx) 와 x exp(−inx) 의 적분 공식과 exp(±inπ) = (−1)ⁿ 을 보이고, 이것으로 네 함수의 푸리에 계수를 구한다. [−π, π) 에서 x < 0 이면 −1, 아니면 1 인 계단함수 h 는 ĥ(n) = i((−1)ⁿ − 1)/(πn), [−π, π] 의 |x| 를 늘인 g 는 ĝ(n) = ((−1)ⁿ − 1)/(πn²), x(π 에서 0) 를 늘인 r 은 r̂(n) = (−1)ⁿi/n, x² 를 늘인 q 는 q̂(n) = 2(−1)ⁿ/n² 이다. 실수 꼴 계수와 부분합, s_N(h; kπ) = 0, 계수의 크기도 진술한다."
requires: [finite-set, power-function-is-continuous, continuity-of-sum-and-product, continuity-of-complex-operations, trigonometric-values-and-pi-estimates, interval, real-number-arithmetic, absolute-value, riemann-integral, additivity-of-the-integral, antiderivative-and-integral-of-power, derivative-of-power, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, power-of-a-complex-number, addition-law-of-complex-exponential, cosine-and-sine, periodicity-of-trigonometric-functions, derivative-of-complex-valued-function, integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, periodic-function, complex-valued-products-and-integration-by-parts, fourier-coefficients, fourier-partial-sums]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤의 두 문단 (pp.194–195); 11.8.7소절 Exercises, Exercise 11.8.12 (p.207)"
    checked: original
    note: "Example 11.8.3(p.194)은 [0, π] 에서 1, (−π, 0) 에서 −1 인 계단함수 h 를 주기적으로 늘여 ĥ(0) = 0, n ≠ 0 에서 ĥ(n) = i((−1)ⁿ − 1)/(πn) 를 'With a little bit of calculus' 로 적고, s_N(h; x) = Σ_{n=1}^N (2(1 − (−1)ⁿ)/(πn)) sin(nx) 를 적는다. 이어 p.195 는 [−π, π] 위의 g(x) = |x| 를 늘여 ĝ(0) = π/2, n ≠ 0 에서 ĝ(n) = ((−1)ⁿ − 1)/(πn²) 와 s_N(g; x) = π/2 + Σ_{n=1}^N (2((−1)ⁿ − 1)/(πn²)) cos(nx) 를 적고, 모든 N 에서 s_N(h; 0) = 0 이라 h(0) 과 다른 수로 수렴한다는 것, ĥ(n) 은 대략 1/n 처럼, ĝ(n) 은 대략 1/n² 처럼 0 으로 간다는 것을 적는다. 출처는 계산 과정을 적지 않는다. (2)의 h 는 [−π, π) 에서 정한 뒤 늘였으므로 π 의 홀수배에서 −1 이고 출처의 h 는 그곳에서 1 이다. (2), (3), (6)의 값은 출처의 값과 같고, 계산은 (1)의 공식으로 했다. 예시 '$h$의 처음 부분합'은 출처의 s_N(h; x) 를 N = 1, 2, 3 에서 적은 것이다. p.195 는 이어서 (−π, π] 위의 f(x) = x 를 주기적으로 늘인 함수가 끝점 ±π 에서 연속이 아니라고 적는다. (4)의 r 은 이 함수와 π 의 홀수배에서만 다르다. Exercise 11.8.12 (a)(p.207)는 (−π, 0) 에서 0, (0, π) 에서 1 인 2π-주기함수 φ 가 π 의 정수배가 아닌 곳에서 (1 + h)/2 와 같다는 것을 적는다. (2)의 h 의 계수가 그 계산에 쓰인다."
  - ref: lebl-diffyqs
    loc: "4.2.3소절 The trigonometric series, Example 4.2.3 (pp.201–202); 4.2.4소절 Exercises, Exercise 4.2.4, 4.2.6, 4.2.8 (p.206); 4.3.1소절 2L-periodic functions, Example 4.3.1 (p.209); 4.3.5소절 Exercises, Exercise 4.3.10, 4.3.102 (p.216), Exercise 4.3.105 (p.217)"
    checked: original
    note: "Example 4.2.3(p.201)은 (−π, π] 위의 f(t) = t 를 늘인 톱니파(sawtooth)의 계수를 홀함수·짝함수의 적분과 부분적분으로 구해 a₀ = 0, a_n = 0, b_n = 2(−1)^{n+1}/n 을 얻는다(p.202). (4)의 r 은 π 에서의 값을 0 으로 둔 것이 다르고 계수는 같다. Exercise 4.2.4, 4.2.8(p.206)은 [−π, π] 위의 |t| 와 t² 을, Exercise 4.2.6 은 (−π, 0] 에서 −1, (0, π] 에서 1 인 함수를 주기적으로 늘여 푸리에 급수를 구하게 한다. (3), (5), (2)가 이 세 계산이다(Exercise 4.2.6 의 함수와 h 는 π 의 정수배에서만 다르다). Example 4.3.1(p.209)은 (−1, 1] 위의 |t| 를 주기 2 로 늘인 함수의 급수를, Exercise 4.3.10(p.216)은 (−1, 1] 위의 t² 을 늘인 함수의 급수를 구하게 하고, t = 0 을 넣어 Σ(−1)ⁿ/n² 을, 이어서 Σ 1/n² 을 구하게 한다. Exercise 4.3.102(p.216)는 (−λ, λ] 위의 t 를 늘인 함수의 급수를 구하게 하고, λ = π 이면 (4)의 r 과 π 의 홀수배에서만 다른 함수이다. Exercise 4.3.105(p.217)는 (−π, π) 위의 t/2 를 늘인 함수의 급수를 구하게 한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 계수 계산과 출처 메모를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 정수 지수의 거듭제곱 $(-1)^n$은 [[power-of-a-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 정수 $n$과 실수 $x$에 대한 $inx$는 [[trigonometric-polynomial]]의 것이다. 복소수값 함수의 적분가능, 적분, 정의역이 더 큰 함수가 "$[a, b]$에서 적분가능"하다는 것과 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. $2\pi$-주기적 연장은 [[periodic-function|주기함수]]의 (4)의 것이다. 적분가능한 $2\pi$-주기함수, 실숫값, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$는 [[fourier-coefficients|푸리에 계수]]의 것이고, 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 아래 (2)–(5)에서 정하는 함수의 이름 $h$, $g$, $r$, $q$는 이 항목과, 이 항목의 번호를 인용하는 자리에서만 쓴다.

다음이 성립한다. 아래에서 $n$은 정수이고, $N$은 $0$ 이상인 정수이다.

1. (적분 공식)
   - (i) $n \ne 0$이고 $\alpha < \beta$인 실수 $\alpha$, $\beta$에 대하여
     $$
     \begin{aligned}
     &\int_\alpha^\beta \exp(-inx)\,dx \\
     &\quad = \frac{i}{n}\bigl(\exp(-in\beta) \\
     &\qquad\quad - \exp(-in\alpha)\bigr)
     \end{aligned}
     $$
     이다.
   - (ii) $n \ne 0$이고 $\alpha < \beta$이면 $x$에서의 값이 $x\exp(-inx)$인 함수는 $[\alpha, \beta]$에서 적분가능하고
     $$
     \begin{aligned}
     &\int_\alpha^\beta x\exp(-inx)\,dx \\
     &\quad = \frac{i}{n}\bigl(\beta\exp(-in\beta) \\
     &\qquad\quad - \alpha\exp(-in\alpha)\bigr) \\
     &\qquad + \frac{1}{n^2}\bigl(\exp(-in\beta) \\
     &\qquad\quad - \exp(-in\alpha)\bigr)
     \end{aligned}
     $$
     이다.
   - (iii) 모든 정수 $n$에서 $\exp(in\pi) = \exp(-in\pi) = (-1)^n$이다. $(-1)^n$은 실수인 복소수이고, $(-1)^n(-1)^n = 1$, $(-1)^{-n} = (-1)^n$, $|(-1)^n| = 1$이다. 정수 $k$에 대하여 $(-1)^{2k} = 1$, $(-1)^{2k+1} = -1$이다.
   - (iv) (구간 붙이기) $a < b < c$이고 $[a, c] \subseteq D \subseteq \mathbb{R}$이며 $u : D \to \mathbb{C}$가 $[a, b]$와 $[b, c]$에서 적분가능하면, $u$는 $[a, c]$에서 적분가능하고 $\int_a^c u = \int_a^b u + \int_b^c u$이다.
2. (계단함수 $h$) $h$를, $-\pi \le x < 0$이면 값이 $-1$이고 $0 \le x < \pi$이면 값이 $1$인 함수 $[-\pi, \pi) \to \mathbb{C}$의 $2\pi$-주기적 연장이라 하자. $h$는 실숫값인 적분가능한 $2\pi$-주기함수이고 $h(0) = 1$, $h(\pi) = -1$이다. 또
   $$
   \begin{gathered}
   \hat{h}(0) = 0, \\
   \hat{h}(n) = \frac{i\bigl((-1)^n - 1\bigr)}{\pi n} \quad (n \ne 0)
   \end{gathered}
   $$
   이고, $0$ 이상인 $n$에서 $a_n(h) = 0$, 양의 정수 $n$에서
   $$
   b_n(h) = \frac{2\bigl(1 - (-1)^n\bigr)}{\pi n}
   $$
   이다. 따라서 모든 실수 $x$에서 $s_N(h; x) = \sum_{n=1}^{N} b_n(h)\sin(nx)$이고, 모든 정수 $k$에서 $s_N(h; k\pi) = 0$이다.
3. (절댓값 함수 $g$) $g$를, 값이 $|x|$인 함수 $[-\pi, \pi] \to \mathbb{C}$의 $2\pi$-주기적 연장이라 하자. $g$는 연속이고 $[-\pi, \pi]$의 모든 $x$에서 $g(x) = |x|$이며, 실숫값인 적분가능한 $2\pi$-주기함수이다. 또
   $$
   \begin{gathered}
   \hat{g}(0) = \frac{\pi}{2}, \\
   \hat{g}(n) = \frac{(-1)^n - 1}{\pi n^2} \quad (n \ne 0)
   \end{gathered}
   $$
   이고, $a_0(g) = \pi$, 양의 정수 $n$에서
   $$
   \begin{gathered}
   a_n(g) = \frac{2\bigl((-1)^n - 1\bigr)}{\pi n^2}, \\
   b_n(g) = 0
   \end{gathered}
   $$
   이다. 따라서 모든 실수 $x$에서 $s_N(g; x) = \frac{\pi}{2} + \sum_{n=1}^{N} a_n(g)\cos(nx)$이다.
4. (톱니 모양 함수 $r$) $r$을, $x = -\pi$에서 값이 $0$이고 $-\pi < x < \pi$에서 값이 $x$인 함수 $[-\pi, \pi) \to \mathbb{C}$의 $2\pi$-주기적 연장이라 하자. $r$은 실숫값인 적분가능한 $2\pi$-주기함수이고, $-\pi < x < \pi$에서 $r(x) = x$, $r(-\pi) = r(\pi) = 0$이다. 또
   $$
   \begin{gathered}
   \hat{r}(0) = 0, \\
   \hat{r}(n) = \frac{(-1)^n i}{n} \quad (n \ne 0)
   \end{gathered}
   $$
   이고, $0$ 이상인 $n$에서 $a_n(r) = 0$, 양의 정수 $n$에서
   $$
   b_n(r) = \frac{2(-1)^{n+1}}{n}
   $$
   이다. 따라서 모든 실수 $x$에서 $s_N(r; x) = \sum_{n=1}^{N} b_n(r)\sin(nx)$이다.
5. (제곱 함수 $q$) $q$를, 값이 $x^2$인 함수 $[-\pi, \pi] \to \mathbb{C}$의 $2\pi$-주기적 연장이라 하자. $q$는 연속이고 $[-\pi, \pi]$의 모든 $x$에서 $q(x) = x^2$이며, 실숫값인 적분가능한 $2\pi$-주기함수이다. 또
   $$
   \begin{gathered}
   \hat{q}(0) = \frac{\pi^2}{3}, \\
   \hat{q}(n) = \frac{2(-1)^n}{n^2} \quad (n \ne 0)
   \end{gathered}
   $$
   이고, $a_0(q) = 2\pi^2/3$, 양의 정수 $n$에서
   $$
   a_n(q) = \frac{4(-1)^n}{n^2}, \qquad b_n(q) = 0
   $$
   이다. 따라서 모든 실수 $x$에서 $s_N(q; x) = \frac{\pi^2}{3} + \sum_{n=1}^{N} a_n(q)\cos(nx)$이다.
6. (계수의 크기) $n \ne 0$이면
   $$
   \begin{gathered}
   |\hat{h}(n)| \le \frac{2}{\pi |n|}, \quad |\hat{g}(n)| \le \frac{2}{\pi n^2}, \\
   |\hat{r}(n)| = \frac{1}{|n|}, \quad |\hat{q}(n)| = \frac{2}{n^2}
   \end{gathered}
   $$
   이다. $n$이 $0$이 아닌 짝수이면 $\hat{h}(n) = \hat{g}(n) = 0$이고, $n$이 홀수이면 $\hat{h}(n) = -2i/(\pi n)$, $\hat{g}(n) = -2/(\pi n^2)$이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, real complex numbers and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; moduli are those of the entry on the modulus, and integer powers $(-1)^n$ are those of the entry on powers of a complex number. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, cosine and sine are those of the entry on cosine and sine, and $inx$ for an integer $n$ and a real number $x$ is that of the entry on trigonometric polynomials. Integrability and integrals of complex-valued functions, the phrase "integrable on $[a, b]$" for a function with a larger domain, and the convention on the variable of integration are those of the entry on the integral of a complex-valued function. $2\pi$-periodic extensions are those of item (4) of the entry on periodic functions. Integrable $2\pi$-periodic functions, real-valuedness, Fourier coefficients $\hat{f}(n)$, and real Fourier coefficients $a_n(f)$, $b_n(f)$ are those of the entry on Fourier coefficients, and partial sums $s_N(f; x)$ are those of the entry on partial sums of a Fourier series. The names $h$, $g$, $r$, $q$ of the functions defined in (2)–(5) below are used only in this entry and where its items are cited.

The following hold. Below, $n$ is an integer and $N$ is an integer with $N \ge 0$.

1. (Integral formulas)
   - (i) For $n \ne 0$ and real numbers $\alpha < \beta$,
     $$
     \begin{aligned}
     &\int_\alpha^\beta \exp(-inx)\,dx \\
     &\quad = \frac{i}{n}\bigl(\exp(-in\beta) \\
     &\qquad\quad - \exp(-in\alpha)\bigr).
     \end{aligned}
     $$
   - (ii) For $n \ne 0$ and $\alpha < \beta$, the function whose value at $x$ is $x\exp(-inx)$ is integrable on $[\alpha, \beta]$ and
     $$
     \begin{aligned}
     &\int_\alpha^\beta x\exp(-inx)\,dx \\
     &\quad = \frac{i}{n}\bigl(\beta\exp(-in\beta) \\
     &\qquad\quad - \alpha\exp(-in\alpha)\bigr) \\
     &\qquad + \frac{1}{n^2}\bigl(\exp(-in\beta) \\
     &\qquad\quad - \exp(-in\alpha)\bigr).
     \end{aligned}
     $$
   - (iii) For every integer $n$, $\exp(in\pi) = \exp(-in\pi) = (-1)^n$. $(-1)^n$ is a real complex number, and $(-1)^n(-1)^n = 1$, $(-1)^{-n} = (-1)^n$, $|(-1)^n| = 1$. For an integer $k$, $(-1)^{2k} = 1$ and $(-1)^{2k+1} = -1$.
   - (iv) (Joining intervals) If $a < b < c$, $[a, c] \subseteq D \subseteq \mathbb{R}$, and $u : D \to \mathbb{C}$ is integrable on $[a, b]$ and on $[b, c]$, then $u$ is integrable on $[a, c]$ and $\int_a^c u = \int_a^b u + \int_b^c u$.
2. (The step function $h$) Let $h$ be the $2\pi$-periodic extension of the function $[-\pi, \pi) \to \mathbb{C}$ with value $-1$ for $-\pi \le x < 0$ and value $1$ for $0 \le x < \pi$. Then $h$ is a real-valued integrable $2\pi$-periodic function, $h(0) = 1$ and $h(\pi) = -1$. Moreover
   $$
   \begin{gathered}
   \hat{h}(0) = 0, \\
   \hat{h}(n) = \frac{i\bigl((-1)^n - 1\bigr)}{\pi n} \quad (n \ne 0),
   \end{gathered}
   $$
   $a_n(h) = 0$ for $n \ge 0$, and for a positive integer $n$
   $$
   b_n(h) = \frac{2\bigl(1 - (-1)^n\bigr)}{\pi n}.
   $$
   Hence $s_N(h; x) = \sum_{n=1}^{N} b_n(h)\sin(nx)$ for every real number $x$, and $s_N(h; k\pi) = 0$ for every integer $k$.
3. (The absolute value function $g$) Let $g$ be the $2\pi$-periodic extension of the function $[-\pi, \pi] \to \mathbb{C}$ with value $|x|$. Then $g$ is continuous, $g(x) = |x|$ for every $x$ in $[-\pi, \pi]$, and $g$ is a real-valued integrable $2\pi$-periodic function. Moreover
   $$
   \begin{gathered}
   \hat{g}(0) = \frac{\pi}{2}, \\
   \hat{g}(n) = \frac{(-1)^n - 1}{\pi n^2} \quad (n \ne 0),
   \end{gathered}
   $$
   $a_0(g) = \pi$, and for a positive integer $n$
   $$
   \begin{gathered}
   a_n(g) = \frac{2\bigl((-1)^n - 1\bigr)}{\pi n^2}, \\
   b_n(g) = 0.
   \end{gathered}
   $$
   Hence $s_N(g; x) = \frac{\pi}{2} + \sum_{n=1}^{N} a_n(g)\cos(nx)$ for every real number $x$.
4. (The sawtooth function $r$) Let $r$ be the $2\pi$-periodic extension of the function $[-\pi, \pi) \to \mathbb{C}$ with value $0$ at $x = -\pi$ and value $x$ for $-\pi < x < \pi$. Then $r$ is a real-valued integrable $2\pi$-periodic function, $r(x) = x$ for $-\pi < x < \pi$, and $r(-\pi) = r(\pi) = 0$. Moreover
   $$
   \begin{gathered}
   \hat{r}(0) = 0, \\
   \hat{r}(n) = \frac{(-1)^n i}{n} \quad (n \ne 0),
   \end{gathered}
   $$
   $a_n(r) = 0$ for $n \ge 0$, and for a positive integer $n$
   $$
   b_n(r) = \frac{2(-1)^{n+1}}{n}.
   $$
   Hence $s_N(r; x) = \sum_{n=1}^{N} b_n(r)\sin(nx)$ for every real number $x$.
5. (The square function $q$) Let $q$ be the $2\pi$-periodic extension of the function $[-\pi, \pi] \to \mathbb{C}$ with value $x^2$. Then $q$ is continuous, $q(x) = x^2$ for every $x$ in $[-\pi, \pi]$, and $q$ is a real-valued integrable $2\pi$-periodic function. Moreover
   $$
   \begin{gathered}
   \hat{q}(0) = \frac{\pi^2}{3}, \\
   \hat{q}(n) = \frac{2(-1)^n}{n^2} \quad (n \ne 0),
   \end{gathered}
   $$
   $a_0(q) = 2\pi^2/3$, and for a positive integer $n$
   $$
   a_n(q) = \frac{4(-1)^n}{n^2}, \qquad b_n(q) = 0.
   $$
   Hence $s_N(q; x) = \frac{\pi^2}{3} + \sum_{n=1}^{N} a_n(q)\cos(nx)$ for every real number $x$.
6. (Size of the coefficients) For $n \ne 0$,
   $$
   \begin{gathered}
   |\hat{h}(n)| \le \frac{2}{\pi |n|}, \quad |\hat{g}(n)| \le \frac{2}{\pi n^2}, \\
   |\hat{r}(n)| = \frac{1}{|n|}, \quad |\hat{q}(n)| = \frac{2}{n^2}.
   \end{gathered}
   $$
   If $n$ is a nonzero even integer, then $\hat{h}(n) = \hat{g}(n) = 0$, and if $n$ is odd, then $\hat{h}(n) = -2i/(\pi n)$ and $\hat{g}(n) = -2/(\pi n^2)$.
:::

## 직관

푸리에 계수를 직접 계산할 수 있는 함수는 많지 않습니다. 여기 넷은 손으로 끝까지 계산되면서 성질이 서로 다른 본보기입니다. $h$는 $0$과 $\pi$의 정수배에서 값이 뛰는 함수이고, $g$는 연속이지만 $0$과 $\pi$의 정수배에서 꺾이며, $r$은 $\pi$의 홀수배에서 뛰고, $q$는 연속이며 $\pi$의 홀수배에서만 꺾입니다.

계산은 (1)의 두 적분 공식으로 합니다. $\exp(-inx)$의 원시함수는 $\frac{i}{n}\exp(-inx)$이고, $x\exp(-inx)$는 부분적분으로 이것에 돌아옵니다. $x^2\exp(-inx)$는 부분적분을 한 번 하면 $x\exp(-inx)$의 적분이 됩니다. 끝점 $\pm\pi$에서 $\exp(\mp in\pi)$가 $(-1)^n$이 되므로 답에 $(-1)^n$이 나타납니다.

(6)은 계수가 $0$으로 가는 빠르기를 비교합니다. 값이 뛰는 $h$와 $r$의 계수는 $1/|n|$의 상수배로 어림되고($|\hat{r}(n)|$은 정확히 $1/|n|$), 연속인 $g$와 $q$의 계수는 $1/n^2$의 상수배로 어림됩니다.

$h(0) = 1$이지만 (2)에 의해 모든 부분합 $s_N(h; 0)$은 $0$입니다. 그래서 $h$의 푸리에 급수는 $x = 0$에서 $0$으로 수렴하고, 그 값은 $h(0)$이 아니라 왼쪽 값 $-1$과 오른쪽 값 $1$의 평균입니다. 계수는 한 주기 안의 유한 개의 점의 값을 보지 못하므로([[fourier-coefficients|푸리에 계수]]의 (7)의 (ii)), $2\pi$의 정수배에서의 값을 모두 같은 수로 바꾸어 $2\pi$-주기를 지켜도 부분합은 그대로입니다.

## 증명

:::idea
(1)의 첫 공식은 복소수값 함수의 미적분학의 기본정리, 둘째는 부분적분이다. 네 함수는 $[-\pi, \pi]$에서 많아야 유한 개의 점을 빼면 $\pm 1$, $\pm x$, $x^2$과 같으므로, 계수의 적분을 $0$에서 둘로 나누고 유한 개의 점을 무시한 뒤 (1)을 넣는다.
:::

:::hint
$q$의 계수는 부분적분을 한 번 하면 $\int_{-\pi}^{\pi} x\exp(-inx)\,dx$가 남고, 이것은 (1)의 (ii)에서 $\alpha = -\pi$, $\beta = \pi$로 둔 값입니다.
:::

:::hint
실수 꼴 계수는 [[fourier-coefficients|푸리에 계수]]의 (4)의 (i)로 $\hat{f}(n)$과 $\hat{f}(-n)$에서 얻습니다. 네 함수 모두 $\hat{f}(-n)$이 $\hat{f}(n)$이거나 $-\hat{f}(n)$입니다.
:::

:::proof
"계수 (n)"은 [[fourier-coefficients]], "부분합 (n)"은 [[fourier-partial-sums]], "주기 (n)"은 [[periodic-function]], "복소 적분 (n)"은 [[integral-of-complex-valued-function]], "기본정리 (n)"은 [[fundamental-theorem-for-complex-valued-functions]], "미분 (n)"은 [[derivative-of-complex-valued-function]], "거듭제곱 (n)"은 [[power-of-a-complex-number]], "덧셈 법칙 (n)"은 [[addition-law-of-complex-exponential]]의 번호이다.

**1의 증명.** (i) $n \ne 0$이면 $\iota(n) \ne 0$이므로 $c_0 = -i\,\iota(n) \ne 0$이고, 모든 실수 $x$에서 $c_0\,\iota(x) = -inx$이다. 기본정리 (4)의 (i)에 의해
$$
\begin{aligned}
&\int_\alpha^\beta \exp(-inx)\,dx \\
&\quad = \frac{\exp(-in\beta) - \exp(-in\alpha)}{-in}
\end{aligned}
$$
이고, $(-in)\cdot\frac{i}{n} = -i^2 = 1$이므로 $\frac{1}{-in} = \frac{i}{n}$이다.

(ii) $G, H : \mathbb{R} \to \mathbb{C}$를 $G(x) = \iota(x)$, $H(x) = \frac{i}{n}\exp(-inx)$로 정하자. [[derivative-of-power]]의 (1)과 미분 (3)에 의해 $G$는 연속미분가능하고 $G'$은 값이 $1$인 상수함수이다. 미분 (8)과 (4)에 의해 $H$는 미분가능하고 $H'(x) = \frac{i}{n}(-in)\exp(-inx) = \exp(-inx)$이며, $H'$은 연속이므로 미분 (1)에 의해 $H$는 연속미분가능하다. [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (5)에 의해 $GH'$, 곧 $x\exp(-inx)$의 함수는 $[\alpha, \beta]$에서 적분가능하고
$$
\begin{aligned}
&\int_\alpha^\beta x\exp(-inx)\,dx \\
&\quad = \beta H(\beta) - \alpha H(\alpha) \\
&\qquad - \int_\alpha^\beta H(x)\,dx
\end{aligned}
$$
이다. [[properties-of-integral-of-complex-valued-function]]의 (1)과 이 항목의 (1)의 (i)에 의해 마지막 적분은 $\frac{i}{n}\cdot\frac{i}{n}(\exp(-in\beta) - \exp(-in\alpha)) = -\frac{1}{n^2}(\exp(-in\beta) - \exp(-in\alpha))$이므로 진술의 식이 나온다.

(iii) $in\pi = \iota(n)(i\pi)$이므로 덧셈 법칙 (3)과 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\exp(in\pi) = \exp(i\pi)^n = (-1)^n$이다. 같은 항목의 (2)를 $x = -n\pi$, $k = n$에 쓰면 $\exp(i(-n\pi + 2\pi n)) = \exp(-in\pi)$이고 $-n\pi + 2\pi n = n\pi$이므로 $\exp(in\pi) = \exp(-in\pi)$이다. 거듭제곱 (5)에 의해 $(-1)^n$은 실수의 거듭제곱을 $\iota$로 옮긴 것이므로 실수인 복소수이다. 거듭제곱 (3)에 의해 $(-1)^n(-1)^n = ((-1)^2)^n = 1^n = 1$이고, $(-1)^{-n} = ((-1)^n)^{-1}$인데 $(-1)^n$의 역원은 $(-1)^n$ 자신이다. 거듭제곱 (4)에 의해 $n \ge 0$이면 $|(-1)^n| = |-1|^n = 1$이고, $n < 0$이면 $|(-1)^n| = |(-1)^{-n}| = 1$이다. 끝으로 $(-1)^{2k} = ((-1)^2)^k = 1$이고 $(-1)^{2k+1} = (-1)^{2k}(-1) = -1$이다.

(iv) 복소 적분의 "더 큰 정의역" 문단에 의해 $\operatorname{Re} u$와 $\operatorname{Im} u$는 [[riemann-integral]]의 (4)의 뜻으로 $[a, b]$와 $[b, c]$에서 적분가능하다. [[additivity-of-the-integral|적분의 구간 덧셈]]의 (1)과 (5)에 의해 둘은 $[a, c]$에서 적분가능하고 적분이 두 구간의 적분의 합이다. 같은 문단에 의해 $u$는 $[a, c]$에서 적분가능하고, 실수부와 허수부를 맞추면 진술의 등식이 나온다.

**2의 증명.** 주기 (4)의 (ii)에 의해 $h$는 $2\pi$-주기이고 $[-\pi, \pi)$에서 처음 함수와 같으므로 $h(0) = 1$이고, $h(\pi) = h(-\pi) = -1$이다. 값이 모두 $-1$이나 $1$이므로 $h$는 실숫값이다. 정수 $n$을 고정하자. $x$에서의 값이 $\exp(-inx)$인 함수는 [[derivative-of-complex-valued-function]]의 (8)과 (1)에 의해 연속이므로, 복소 적분 (3)에 의해 이 함수와 그 $-1$배는 모든 닫힌구간에서 적분가능하다. $[-\pi, 0]$에서는 $x \ne 0$이면 $h(x)\exp(-inx) = -\exp(-inx)$이고, $[0, \pi]$에서는 $x \ne \pi$이면 $h(x)\exp(-inx) = \exp(-inx)$이다. 계수 (7)의 (i)과 [[properties-of-integral-of-complex-valued-function]]의 (1)에 의해 $x$에서의 값이 $h(x)\exp(-inx)$인 함수는 $[-\pi, 0]$과 $[0, \pi]$에서 적분가능하고
$$
\begin{aligned}
&\int_{-\pi}^{0} h(x)\exp(-inx)\,dx \\
&\quad = -\int_{-\pi}^{0} \exp(-inx)\,dx, \\
&\int_0^{\pi} h(x)\exp(-inx)\,dx \\
&\quad = \int_0^{\pi} \exp(-inx)\,dx
\end{aligned}
$$
이다. (1)의 (iv)에 의해 이 함수는 $[-\pi, \pi]$에서 적분가능하고 적분은 두 값의 합이다. $n = 0$이면 $\exp(-inx) = 1$이므로 이 함수는 $h$이고, $h$는 $[-\pi, \pi]$에서 적분가능하므로 적분가능한 $2\pi$-주기함수이다. 복소 적분 (5)에 의해 $\int_{-\pi}^{\pi} h = -\pi + \pi = 0$이므로 $\hat{h}(0) = 0$이다. $n \ne 0$이면 (1)의 (i)과 (iii)에 의해
$$
\begin{aligned}
&\int_{-\pi}^{\pi} h(x)\exp(-inx)\,dx \\
&\quad = -\frac{i}{n}\bigl(1 - (-1)^n\bigr) \\
&\qquad + \frac{i}{n}\bigl((-1)^n - 1\bigr) \\
&\quad = \frac{2i}{n}\bigl((-1)^n - 1\bigr)
\end{aligned}
$$
이고, $2\pi$로 나누면 $\hat{h}(n)$의 식이다. (1)의 (iii)에 의해 $(-1)^{-n} = (-1)^n$이므로 $\hat{h}(-n) = -\hat{h}(n)$이다. 계수 (4)의 (i)에 의해 $a_0(h) = 2\hat{h}(0) = 0$, $n \ge 1$에서 $a_n(h) = \hat{h}(n) + \hat{h}(-n) = 0$이고
$$
\begin{aligned}
b_n(h) &= i\bigl(\hat{h}(n) - \hat{h}(-n)\bigr) = 2i\,\hat{h}(n) \\
&= \frac{2i \cdot i\bigl((-1)^n - 1\bigr)}{\pi n} \\
&= \frac{2\bigl(1 - (-1)^n\bigr)}{\pi n}
\end{aligned}
$$
이다. 부분합 (3)에 $a_n(h) = 0$을 넣으면 $s_N(h; x)$의 식이다. 정수 $k$와 $1 \le n \le N$에서 $nk\pi \in \pi\mathbb{Z}$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\sin(nk\pi) = 0$이고, 따라서 $s_N(h; k\pi) = 0$이다($N = 0$이면 빈 합이다).

**3의 증명.** $x$에서의 값이 $|x|$인 함수 $[-\pi, \pi] \to \mathbb{C}$를 $g_0$이라 하자. 실함수 $|x|$는 [[power-function-is-continuous]]의 (1)($p_1$)과 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 연속이고, $g_0$의 실수부는 이 함수를 $[-\pi, \pi]$로 제한한 것, 허수부는 값이 $0$인 상수함수이므로 [[continuity-of-complex-operations]]의 (1)에 의해 $g_0$은 연속이다. $g_0(-\pi) = \pi = g_0(\pi)$이므로 주기 (5)에 의해 $g$는 연속이고 $[-\pi, \pi]$에서 $g = g_0$이다. 복소 적분 (3)과 $g$가 $2\pi$-주기라는 것으로 $g$는 실숫값인 적분가능한 $2\pi$-주기함수이다. 계수 (1)에 의해 $x$에서의 값이 $g(x)\exp(-inx)$인 함수는 $[-\pi, \pi]$에서 적분가능하므로, 복소 적분 (4)의 (iii)에 의해 그 $[-\pi, \pi]$ 위의 적분은 $[-\pi, 0]$ 위의 적분과 $[0, \pi]$ 위의 적분의 합이다. $[-\pi, 0]$에서 $g(x) = -x$, $[0, \pi]$에서 $g(x) = x$이다. $n = 0$이면 [[antiderivative-and-integral-of-power]]의 (3)과 복소 적분 (2)에 의해 두 적분은 $-(0 - \pi^2)/2 = \pi^2/2$와 $\pi^2/2$이므로 $\hat{g}(0) = \pi^2/(2\pi) = \pi/2$이다. $n \ne 0$이면 (1)의 (ii)와 (iii)에 의해
$$
\begin{aligned}
&\int_0^{\pi} x \exp(-inx)\,dx \\
&\quad = \frac{i}{n}\pi(-1)^n + \frac{(-1)^n - 1}{n^2}, \\
&\int_{-\pi}^{0} (-x) \exp(-inx)\,dx \\
&\quad = -\frac{i}{n}\pi(-1)^n - \frac{1 - (-1)^n}{n^2}
\end{aligned}
$$
이다(둘째는 $\alpha = -\pi$, $\beta = 0$에서 $\beta\exp(-in\beta) - \alpha\exp(-in\alpha) = \pi(-1)^n$, $\exp(0) - \exp(in\pi) = 1 - (-1)^n$이고 부호를 바꾼 것이다). 더하면 $\frac{2((-1)^n - 1)}{n^2}$이고 $2\pi$로 나누면 $\hat{g}(n)$의 식이다. $(-1)^{-n} = (-1)^n$이고 $(-n)^2 = n^2$이므로 $\hat{g}(-n) = \hat{g}(n)$이다. 계수 (4)의 (i)에 의해 $a_0(g) = \pi$, $a_n(g) = 2\hat{g}(n)$, $b_n(g) = 0$이고, 부분합 (3)이 $s_N(g; x)$의 식이다.

**4의 증명.** 주기 (4)의 (ii)에 의해 $-\pi < x < \pi$에서 $r(x) = x$이고 $r(\pi) = r(-\pi) = 0$이다. 값이 실수이므로 $r$은 실숫값이다. $x$에서의 값이 $\iota(x)$인 함수는 연속이고, $r$은 $[-\pi, \pi]$에서 두 점 $\pm\pi$를 빼면 이것과 같으므로 계수 (7)의 (i)에 의해 $[-\pi, \pi]$에서 적분가능하다. 따라서 $r$은 적분가능한 $2\pi$-주기함수이다. 같은 방법으로 $x$에서의 값이 $r(x)\exp(-inx)$인 함수는 $[-\pi, \pi]$에서 $x\exp(-inx)$의 함수와 $\pm\pi$에서만 다르므로, 계수 (7)의 (i)에 의해 $\int_{-\pi}^{\pi} r(x)\exp(-inx)\,dx = \int_{-\pi}^{\pi} x\exp(-inx)\,dx$이다. 이 마지막 적분이 적분가능하다는 것은 $n \ne 0$이면 (1)의 (ii)이고, $n = 0$이면 복소 적분 (3)이다. $n = 0$이면 [[antiderivative-and-integral-of-power]]의 (3)과 복소 적분 (2)에 의해 이것은 $(\pi^2 - \pi^2)/2 = 0$이다. $n \ne 0$이면 (1)의 (ii)와 (iii)에 의해
$$
\begin{aligned}
&\frac{i}{n}\bigl(\pi(-1)^n + \pi(-1)^n\bigr) \\
&\quad + \frac{(-1)^n - (-1)^n}{n^2} = \frac{2\pi i(-1)^n}{n}
\end{aligned}
$$
이고, $2\pi$로 나누면 $\hat{r}(n)$의 식이다. $\hat{r}(-n) = (-1)^{-n}i/(-n) = -\hat{r}(n)$이므로 계수 (4)의 (i)에 의해 $a_n(r) = 0$이고 $b_n(r) = 2i\,\hat{r}(n) = -2(-1)^n/n = 2(-1)^{n+1}/n$이다. 부분합 (3)이 $s_N(r; x)$의 식이다.

**5의 증명.** $q_0(x) = x^2$인 $q_0 : [-\pi, \pi] \to \mathbb{C}$는 [[power-function-is-continuous]]의 (1)($p_2$)과 [[continuity-of-complex-operations]]의 (1)에 의해 연속이고 $q_0(-\pi) = \pi^2 = q_0(\pi)$이므로, 3의 증명과 같이 $q$는 연속이고 $[-\pi, \pi]$에서 $q(x) = x^2$이며 실숫값인 적분가능한 $2\pi$-주기함수이다. $n = 0$이면 [[antiderivative-and-integral-of-power]]의 (3)과 복소 적분 (2)에 의해 $\int_{-\pi}^{\pi} x^2\,dx = (\pi^3 + \pi^3)/3 = 2\pi^3/3$이므로 $\hat{q}(0) = \pi^2/3$이다. $n \ne 0$이면 $G_2(x) = \iota(x^2)$와 1의 증명의 $H$로 부분적분을 한다. [[derivative-of-power]]의 (1)과 미분 (3)에 의해 $G_2' (x) = 2x$이고 $G_2$는 연속미분가능하다. [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (5)와 [[properties-of-integral-of-complex-valued-function]]의 (1)에 의해
$$
\begin{aligned}
&\int_{-\pi}^{\pi} x^2\exp(-inx)\,dx \\
&\quad = \pi^2 H(\pi) - \pi^2 H(-\pi) \\
&\qquad - \frac{2i}{n}\int_{-\pi}^{\pi} x\exp(-inx)\,dx
\end{aligned}
$$
이다. (1)의 (iii)에 의해 $H(\pi) = H(-\pi) = \frac{i}{n}(-1)^n$이므로 앞의 두 항은 지워지고, 4의 증명에서 마지막 적분은 $2\pi i(-1)^n/n$이므로
$$
-\frac{2i}{n}\cdot\frac{2\pi i(-1)^n}{n} = \frac{4\pi(-1)^n}{n^2}
$$
이다. $2\pi$로 나누면 $\hat{q}(n)$의 식이다. $\hat{q}(-n) = \hat{q}(n)$이므로 계수 (4)의 (i)에 의해 $a_0(q) = 2\pi^2/3$, $a_n(q) = 2\hat{q}(n)$, $b_n(q) = 0$이고, 부분합 (3)이 $s_N(q; x)$의 식이다.

**6의 증명.** (1)의 (iii)과 [[complex-triangle-inequality]]의 (2)에 의해 $|(-1)^n - 1| \le 2$이고, [[modulus-of-complex-number]]의 (3), (5)에 의해 $|i| = 1$, $|\pi n| = \pi|n|$, $|n^2| = n^2$이다. 이것을 (2)–(5)의 식에 넣으면 네 부등식과 등식이 나온다. $n = 2k \ne 0$이면 $(-1)^n - 1 = 0$이고, $n = 2k + 1$이면 $(-1)^n - 1 = -2$이므로 마지막 문장이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[$h$의 처음 부분합]
(2)에서 $b_1(h) = 4/\pi$, $b_2(h) = 0$, $b_3(h) = 4/(3\pi)$입니다. 그래서 $s_1(h; x) = s_2(h; x) = \frac{4}{\pi}\sin x$이고 $s_3(h; x) = \frac{4}{\pi}\bigl(\sin x + \frac13\sin(3x)\bigr)$입니다. $x = \pi/2$에서 $s_1(h; \pi/2) = 4/\pi$이고, [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $3 < \pi < 16/5$이므로 이 값은 $5/4$보다 크고 $4/3$보다 작습니다. $h(\pi/2) = 1$인 자리에서 부분합이 $1$을 넘을 수 있습니다.
:::

:::example[$q$의 부분합과 $x = 0$]
(5)에서 $a_1(q) = -4$, $a_2(q) = 1$이므로 $s_2(q; x) = \frac{\pi^2}{3} - 4\cos x + \cos(2x)$입니다. $x = 0$에서 이 값은 $\frac{\pi^2}{3} - 3$입니다. $q(0) = 0$이므로 이 부분합은 $0$에서 $q$와 $\frac{\pi^2}{3} - 3$만큼 다릅니다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (3)에 의해 $\pi > 3$이므로 $\pi^2 > 9$이고, 이 차이는 양수입니다.
:::

## 확인 질문

:::check[$r$과 $h$의 계수에서 $b_2(r)$와 $b_2(h)$는?]
(4)에 의해 $b_2(r) = 2(-1)^3/2 = -1$이고, (2)에 의해 $b_2(h) = 2(1 - 1)/(2\pi) = 0$입니다.
:::

:::check[$\hat{g}(3)$과 $\hat{g}(-3)$은?]
(3)에 의해 $\hat{g}(3) = ((-1)^3 - 1)/(9\pi) = -2/(9\pi)$이고, $(-1)^{-3} = (-1)^3$, $(-3)^2 = 9$이므로 $\hat{g}(-3)$도 $-2/(9\pi)$입니다.
:::
