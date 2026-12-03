---
title: 페예르 정리
title_en: Fejér's Theorem
aliases: [페예르의 정리, 페예르 평균의 수렴, Fejér theorem, Fejer theorem, Cesàro summability of Fourier series]
kind: theorem
field: harmonic-analysis
msc: ["42A24"]
level: undergrad
proof: full
summary: "적분가능한 2π-주기함수 f 의 페예르 평균 σ_N(f; x) 는, f 가 연속이면 ℝ 위에서 f 로 고르게 수렴하고, f 가 x 에서 연속이면 f(x) 로 수렴하며, x 의 오른쪽과 왼쪽에서 f 가 복소수 L₊, L₋ 에 다가가면 (L₊ + L₋)/2 로 수렴한다. 그런 점에서 푸리에 급수가 수렴하면 그 합은 f(x) 나 (L₊ + L₋)/2 여야 한다는 것과, 이 모두의 바탕인 어림 |σ_N(f; x) − (a + b)/2| ≤ α/2 + 18C/(Nδ²) 를 함께 진술한다."
requires: [real-number-arithmetic, order-properties-of-reals, archimedean-property, recursion-theorem, riemann-integral, additivity-of-the-integral, monotonicity-of-the-integral, linearity-of-the-integral, changing-finitely-many-values, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, convergence-of-complex-sequences, continuous-map, continuity-in-metric-spaces, uniform-convergence, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, periodic-function, integral-of-periodic-function, fourier-coefficients, fourier-partial-sums, fejer-kernel, fejer-mean, fourier-coefficients-of-basic-functions, fourier-coefficients-examples]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.7절 The Stone–Weierstrass theorem, 11.7.1소절 Weierstrass approximation, Theorem 11.7.1 의 증명 (pp.179–182); 11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤의 문단 (pp.194–195); 11.8.7소절 Exercises, Exercise 11.8.12 (p.207)"
    checked: original
    note: "페예르라는 이름과 이 정리는 출처에 없다(이 책과 Lebl, Basic Analysis I, Notes on Diffy Qs 에서 'Fejér', 'Fejer', 'Cesàro', 'Cesaro', 'arithmetic mean', 'averag' 로 찾았다. 'Cesàro' 는 Basic Analysis I 의 본문에서 p.111 에만 나오고, 'averag' 의 건들은 아래의 p.180, p.195 와 이 정리와 관계없는 평균값이다). 출처는 Theorem 11.7.1 의 증명 안에서 q_n 과의 합성곱을 q_n 을 무게로 한 g 의 'weighted average' 라 부르고, 봉우리가 좁아지면 x 에 더 가까운 값들의 평균이 되어 g(x) 에 가까워지리라고 설명한다(p.180). 이 항목의 직관의 첫 문단은 같은 설명을 K_N 에 대해 한 것이다. 증명의 방법은 Theorem 11.7.1 의 증명과 같다: 출처는 0 이상이고 적분이 1 인 q_n 으로 p_n(x) − g(x) 를 (g(x + t) − g(x))q_n(t) 의 적분으로 쓰고(p.181), g 의 고른 연속에서 ε/2 로 잡은 δ 와 상계 M 으로 [−1, −δ], [−δ, δ], [δ, 1] 의 세 조각을 어림한다(pp.181–182). 이 항목은 q_n 대신 페예르 핵 K_N 을, 세 조각 대신 [0, δ] 와 [δ, π] 의 두 조각을 쓴다(페예르 평균 항목의 (4)로 반 주기에 모았다). 출처는 Example 11.8.3 뒤에서 계단함수의 부분합이 0 에서 0 이라는 것을 보이고, 좋은 점프에서는 부분합의 극한이 평균이라는 것을 연습문제로 미루며, 함수가 연속인 점에서도 푸리에 급수가 그 함수값으로 수렴한다는 보장은 없다고 적는다(p.195). Exercise 11.8.12 는 (a) 에서 (−π, 0) 에서 0, (0, π) 에서 1 인 2π-주기함수 φ 의 부분합이 0 에서 1/2 로 수렴함을, (b) 에서 x 의 왼쪽과 오른쪽에서 각각 연속미분가능한 함수와 같은 f 의 부분합이 두 한쪽 극한의 평균으로 수렴함을 보이라고 한다(p.207). 이 항목의 (3)은 부분합 대신 페예르 평균에 대하여 연속미분가능 가정 없이 같은 평균을 결론으로 한다. 예시 '계단함수의 0 에서'의 h 는 Example 11.8.3(p.194)의 계단함수와 π 의 홀수배에서만 다르다. 반례 '한 점에서만 값이 다른 함수'는 p.195 의 문장(계수는 적분으로 계산되므로 한 점에서 함수의 값이 바뀌어도 알아채지 못한다)과 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: "2.6절 More on series, 2.6.6소절 Exercises, Exercise 2.6.11 앞의 문단과 Exercise 2.6.11 (p.111)"
    checked: original
    note: "출처는 부분합의 평균 (s_1 + ⋯ + s_n)/n 이 수렴하는 급수를 'Cesàro summable' 이라 정의하고, Exercise 2.6.11 (a) 에서 수렴하는 급수는 같은 합으로 Cesàro summable 이라는 것을 보이라고 한다(p.111). 이 항목의 (4)는 그 사실(페예르 평균 항목의 (1)의 (i))을 푸리에 급수의 부분합에 쓴 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유일성의 '출처에 없다'를 Lebl II 11.8절과 연습문제에서 다시 찾고 페예르 평균의 수치 넷을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
적분가능한 $2\pi$-주기함수는 [[fourier-coefficients|푸리에 계수]], 부분합 $s_N(f; x)$와 푸리에 급수가 $x$에서 수렴한다는 것은 [[fourier-partial-sums|푸리에 급수의 부분합]], 페예르 평균 $\sigma_N(f; x)$는 [[fejer-mean|페예르 평균]]의 것이다. 복소수, 함수 $\iota$, 실수를 복소수 자리에 쓰는 약속은 [[complex-number]]와 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 주고, "$x$에서 연속"은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 복소수열의 수렴은 [[convergence-of-complex-sequences|복소수열의 수렴]], 사상의 열의 고른 수렴은 [[uniform-convergence|고른 수렴]]의 것이다.

$f$를 적분가능한 $2\pi$-주기함수라 하자. 다음이 성립한다.

1. (연속함수: 고른 수렴) $f$가 연속이면, 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N_0$이 있어 $N \ge N_0$인 모든 자연수 $N$과 모든 실수 $x$에서
   $$
   |\sigma_N(f; x) - f(x)| < \varepsilon
   $$
   이다. 곧 $N$번째 항이 $x$에서의 값이 $\sigma_N(f; x)$인 사상 $\mathbb{R} \to \mathbb{C}$인 사상의 열은 $f$로 고르게 수렴한다.
2. (연속인 점) $x$가 실수이고 $f$가 $x$에서 연속이면, $N$번째 항이 $\sigma_N(f; x)$인 복소수열은 $f(x)$로 수렴한다.
3. (점프) $x$가 실수이고 복소수 $L_+$, $L_-$가 다음을 만족한다고 하자: 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $\eta$가 있어 $0 < t < \eta$인 모든 실수 $t$에서
   $$
   \begin{aligned}
   |f(x + t) - L_+| &< \varepsilon, \\
   |f(x - t) - L_-| &< \varepsilon
   \end{aligned}
   $$
   이다. 그러면 $N$번째 항이 $\sigma_N(f; x)$인 복소수열은 $(L_+ + L_-)/2$로 수렴한다.
4. (부분합의 극한) $f$의 푸리에 급수가 실수 $x$에서 복소수 $L$로 수렴한다고 하자. $f$가 $x$에서 연속이면 $L = f(x)$이다. $x$에서 (3)의 가정을 만족하는 복소수 $L_+$, $L_-$가 있으면 $L = (L_+ + L_-)/2$이다.
5. (어림) $x$가 실수, $a$, $b$가 복소수이고, 실수 $t$에서
   $$
   \begin{aligned}
   \psi(t) &= \bigl(f(x + t) - a\bigr) \\
   &\quad + \bigl(f(x - t) - b\bigr)
   \end{aligned}
   $$
   로 두자. 실수 $\delta$, $\alpha$, $C$가 $0 < \delta < \pi$, $0 \le \alpha$, $0 \le C$를 만족하고, $0 < t \le \delta$인 모든 $t$에서 $|\psi(t)| \le \alpha$, $\delta \le t \le \pi$인 모든 $t$에서 $|\psi(t)| \le C$이면, 모든 자연수 $N$에서
   $$
   \begin{aligned}
   &\Bigl|\sigma_N(f; x) - \frac{a + b}{2}\Bigr| \\
   &\quad \le \frac{\alpha}{2} + \frac{18C}{N\delta^2}
   \end{aligned}
   $$
   이다.
:::

:::english
Integrable $2\pi$-periodic functions are those of the entry on Fourier coefficients; partial sums $s_N(f; x)$ and convergence of a Fourier series at $x$ are those of the entry on partial sums of Fourier series; Fejér means $\sigma_N(f; x)$ are those of the entry on Fejér means. Complex numbers, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entries on complex numbers and on the complex field, and absolute values are those of the entry on the modulus of a complex number. We give $\mathbb{R}$ the usual metric and $\mathbb{C}$ the metric of the complex plane, and "continuous at $x$" is that of the entry on continuous maps between topological spaces. Convergence of complex sequences is that of the entry on convergence of complex sequences, and uniform convergence of sequences of maps is that of the entry on uniform convergence.

Let $f$ be an integrable $2\pi$-periodic function. The following hold.

1. (Continuous functions: uniform convergence) If $f$ is continuous, then for every positive real number $\varepsilon$ there is a natural number $N_0$ such that for every natural number $N \ge N_0$ and every real number $x$,
   $$
   |\sigma_N(f; x) - f(x)| < \varepsilon.
   $$
   That is, the sequence of maps $\mathbb{R} \to \mathbb{C}$ whose $N$th term is the map with value $\sigma_N(f; x)$ at $x$ converges uniformly to $f$.
2. (Points of continuity) If $x$ is a real number and $f$ is continuous at $x$, then the complex sequence whose $N$th term is $\sigma_N(f; x)$ converges to $f(x)$.
3. (Jumps) Let $x$ be a real number and suppose that complex numbers $L_+$, $L_-$ satisfy the following: for every positive real number $\varepsilon$ there is a positive real number $\eta$ such that for every real number $t$ with $0 < t < \eta$,
   $$
   \begin{aligned}
   |f(x + t) - L_+| &< \varepsilon, \\
   |f(x - t) - L_-| &< \varepsilon.
   \end{aligned}
   $$
   Then the complex sequence whose $N$th term is $\sigma_N(f; x)$ converges to $(L_+ + L_-)/2$.
4. (Limits of partial sums) Suppose the Fourier series of $f$ converges at a real number $x$ to a complex number $L$. If $f$ is continuous at $x$, then $L = f(x)$. If there are complex numbers $L_+$, $L_-$ satisfying the hypothesis of (3) at $x$, then $L = (L_+ + L_-)/2$.
5. (Estimate) Let $x$ be a real number, $a$, $b$ complex numbers, and for real $t$ put
   $$
   \begin{aligned}
   \psi(t) &= \bigl(f(x + t) - a\bigr) \\
   &\quad + \bigl(f(x - t) - b\bigr).
   \end{aligned}
   $$
   If real numbers $\delta$, $\alpha$, $C$ satisfy $0 < \delta < \pi$, $0 \le \alpha$, $0 \le C$, and $|\psi(t)| \le \alpha$ for every $t$ with $0 < t \le \delta$ and $|\psi(t)| \le C$ for every $t$ with $\delta \le t \le \pi$, then for every natural number $N$,
   $$
   \begin{aligned}
   &\Bigl|\sigma_N(f; x) - \frac{a + b}{2}\Bigr| \\
   &\quad \le \frac{\alpha}{2} + \frac{18C}{N\delta^2}.
   \end{aligned}
   $$
:::

## 직관

페예르 평균은 $f(x - t)$에 무게 $K_N(t)/(2\pi)$를 주어 평균한 값입니다. 이 무게는 $0$ 이상이고 합이 $1$이며, $N$이 커지면 $t = 0$ 근처에 모입니다. 그래서 $\sigma_N(f; x)$는 $N$이 클수록 $x$ 근처의 $f$의 값들만의 평균에 가까워집니다. $f$가 $x$에서 연속이면 그 근처의 값들이 모두 $f(x)$에 가까우므로 평균도 $f(x)$에 가깝습니다((2)). 연속인 주기함수는 고르게 연속이어서 "근처"의 폭을 모든 점에서 같게 잡을 수 있고, 그래서 수렴이 고릅니다((1)).

$x$에서 $f$가 끊어져 있어도, 오른쪽 값들이 $L_+$에, 왼쪽 값들이 $L_-$에 다가가면 무게가 짝이므로 오른쪽과 왼쪽이 반씩 들어가 평균은 $(L_+ + L_-)/2$에 다가갑니다((3)). 증명은 이 그림을 그대로 따릅니다. $[0, \pi]$를 $0$ 근처 $[0, \delta]$와 나머지 $[\delta, \pi]$로 나누면, 앞쪽에서는 $f$가 목표값에 가깝고 뒤쪽에서는 무게가 $36/(N\delta^2)$ 이하로 작습니다((5)).

부분합에서는 같은 일이 되지 않습니다. $N \ge 1$이면 무게 $D_N$이 음수 값도 가지고, $0$에서 떨어진 곳의 값이 $N$이 커져도 $0$으로 가지 않기 때문입니다([[fejer-kernel|페예르 핵]]의 반례 '디리클레 핵의 꼬리'). 출처도 함수가 연속인 점에서조차 푸리에 급수가 그 값으로 수렴한다는 보장은 없다고 적습니다. 하지만 (4)가 말하듯, 부분합이 수렴하기만 하면 그 극한은 페예르 평균의 극한과 같아야 하므로 다른 값으로 수렴할 수는 없습니다.

## 증명

:::idea
(5)는 페예르 평균의 반 주기 꼴을 $[0, \delta]$와 $[\delta, \pi]$의 두 조각으로 나누어, 앞 조각은 $|\psi| \le \alpha$와 $\frac{1}{2\pi}\int_0^\pi K_N = \frac{1}{2}$로, 뒤 조각은 페예르 핵의 꼬리 어림으로 누른다. (1)–(3)은 $\alpha$를 $\varepsilon$으로 잡을 수 있는 $\delta$를 고르고 $N$을 크게 한다. (4)는 체사로 평균이 수렴하는 수열의 극한을 지킨다는 것과 극한이 하나뿐이라는 것이다.
:::

:::hint
(5)에서 $t = 0$은 가정 $0 < t \le \delta$에 들지 않습니다. 한 점의 값은 적분에 영향을 주지 않으므로, 그 점에서만 비교 함수의 값을 바꾸어 두면 됩니다. (1)–(3)에서 $\delta$를 $\pi$보다 작게 잡는 것은 두 조각이 모두 길이가 양수이게 하고 꼬리 어림의 조건 $\delta \le \pi$를 맞추기 위해서입니다.
:::

:::proof
"K (n)"은 [[fejer-kernel]]의 번호, "평균 (n)"은 [[fejer-mean]]의 번호, "복소 적분 (n)"은 [[integral-of-complex-valued-function]]의 번호, "적분 성질 (n)"은 [[properties-of-integral-of-complex-valued-function]]의 번호이다. 절댓값의 곱 $|zw| = |z||w|$와 $|\iota(r)| = |r|$은 [[modulus-of-complex-number]]의 (3), (5)이다.

**5의 증명.** $F(t) = \psi(t)\iota(K_N(t))$로 두자. 평균 (4)에 의해 $F$는 모든 닫힌구간에서 적분가능하고 $\sigma_N(f; x) - \frac{a + b}{2} = \frac{1}{2\pi}\int_0^\pi F$이다. 복소 적분 (4)의 (iii)을 $[0, \pi]$와 세 점 $0$, $\delta$, $\pi$에 쓰고 (4)의 (i)로 읽으면 $\int_0^\pi F = \int_0^\delta F + \int_\delta^\pi F$이다.

앞 조각: 적분 성질 (2), (3)에 의해 $|F|$는 $[0, \delta]$에서 적분가능하고 $\bigl|\int_0^\delta F\bigr| \le \int_0^\delta |F|$이다. K (4)에 의해 $K_N \ge 0$이므로 $0 < t \le \delta$에서 $|F(t)| = |\psi(t)|K_N(t) \le \alpha K_N(t)$이다. $[0, \delta]$ 위의 실함수 $\varphi$를 $t \ne 0$이면 $\varphi(t) = \alpha K_N(t)$, $\varphi(0) = |F(0)|$로 두자. K (5)와 [[linearity-of-the-integral]]의 (4)에 의해 $t$에서의 값이 $\alpha K_N(t)$인 함수는 $[0, \delta]$에서 적분가능하므로, [[changing-finitely-many-values]]의 (2)에 의해 $\varphi$는 적분가능하고 $\int_0^\delta \varphi = \alpha\int_0^\delta K_N$이다. $[0, \delta]$의 모든 $t$에서 $|F(t)| \le \varphi(t)$이므로 [[monotonicity-of-the-integral]]의 (3)에 의해 $\int_0^\delta |F| \le \alpha\int_0^\delta K_N$이다. [[additivity-of-the-integral]]의 (1), (5)에 의해 $\int_0^\pi K_N = \int_0^\delta K_N + \int_\delta^\pi K_N$이고 [[monotonicity-of-the-integral]]의 (4)에 의해 $\int_\delta^\pi K_N \ge 0$이므로, K (5)와 함께 $\int_0^\delta K_N \le \int_0^\pi K_N = \pi$이다. 따라서 $\bigl|\int_0^\delta F\bigr| \le \alpha\pi$이다.

뒤 조각: $\delta \le t \le \pi$이면 $0 < \delta \le |t| = t \le \pi$이므로 K (6)에 의해 $K_N(t) \le 36/(N\delta^2)$이고, $|F(t)| = |\psi(t)|K_N(t) \le 36C/(N\delta^2)$이다. 적분 성질 (4)에 의해
$$
\begin{aligned}
\Bigl|\int_\delta^\pi F\Bigr| &\le \frac{36C}{N\delta^2}(\pi - \delta) \\
&\le \frac{36C\pi}{N\delta^2}
\end{aligned}
$$
이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)로 두 조각을 합치면
$$
\begin{aligned}
&\Bigl|\sigma_N(f; x) - \frac{a + b}{2}\Bigr| \\
&\quad \le \frac{1}{2\pi}\Bigl(\alpha\pi + \frac{36C\pi}{N\delta^2}\Bigr) \\
&\quad = \frac{\alpha}{2} + \frac{18C}{N\delta^2}
\end{aligned}
$$
이다.

**3의 증명.** $\varepsilon$을 양의 실수라 하자. 가정을 $\varepsilon/2$에 쓰면 양의 실수 $\eta$가 있어 $0 < t < \eta$에서 $|f(x + t) - L_+| < \varepsilon/2$이고 $|f(x - t) - L_-| < \varepsilon/2$이다. $\delta$를 $\eta/2$와 $\pi/2$ 가운데 크지 않은 쪽으로 두면 $0 < \delta < \eta$이고 $\delta < \pi$이다. $a = L_+$, $b = L_-$로 두면, $0 < t \le \delta$에서 $t < \eta$이므로 삼각부등식에 의해 $|\psi(t)| < \varepsilon$이다. [[integral-of-periodic-function|주기함수의 적분]]의 (2)에 의해 모든 실수 $y$에서 $|f(y)| \le B$인 실수 $B$가 있고, $C = 2B + |L_+| + |L_-|$로 두면 삼각부등식에 의해 모든 실수 $t$에서 $|\psi(t)| \le C$이다. $|f(0)| \ge 0$이므로 $B \ge 0$이고 $C \ge 0$이다. (5)를 $\alpha = \varepsilon$에 쓰면 모든 자연수 $N$에서
$$
\begin{aligned}
&\Bigl|\sigma_N(f; x) - \frac{L_+ + L_-}{2}\Bigr| \\
&\quad \le \frac{\varepsilon}{2} + \frac{18C}{N\delta^2}
\end{aligned}
$$
이다. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $N_0 > 36C/(\varepsilon\delta^2)$인 자연수 $N_0$이 있다. $N \ge N_0$이면 $N > 36C/(\varepsilon\delta^2)$이므로 $18C/(N\delta^2) < \varepsilon/2$이고, 왼쪽은 $\varepsilon$보다 작다. 복소수열의 수렴의 (1)에 의해 결론이 나온다.

**2의 증명.** [[continuity-in-metric-spaces|거리공간에서 연속과 ε–δ]]의 (1)의 (c)에 의해, 모든 양의 실수 $\varepsilon$에 대하여 양의 실수 $\eta$가 있어 $|y - x| < \eta$인 모든 실수 $y$에서 $|f(y) - f(x)| < \varepsilon$이다. $0 < t < \eta$이면 $|(x + t) - x| = |(x - t) - x| = t < \eta$이므로 $|f(x + t) - f(x)| < \varepsilon$이고 $|f(x - t) - f(x)| < \varepsilon$이다. 곧 $L_+ = L_- = f(x)$가 (3)의 가정을 만족하고, (3)에 의해 $\sigma_N(f; x)$는 $(f(x) + f(x))/2 = f(x)$로 수렴한다.

**1의 증명.** [[periodic-function|주기함수]]의 (6)에 의해 모든 실수 $y$에서 $|f(y)| \le B$인 실수 $B$가 있고, 앞에서처럼 $B \ge 0$이다. $\varepsilon$을 양의 실수라 하자. 주기함수의 (7)을 $\varepsilon/2$에 쓰면 양의 실수 $\eta$가 있어 $|y - z| < \eta$인 모든 실수 $y$, $z$에서 $|f(y) - f(z)| < \varepsilon/2$이다. $\delta$를 $\eta/2$와 $\pi/2$ 가운데 크지 않은 쪽으로 두고, [[archimedean-property|아르키메데스 성질]]의 (1)로 $N_0 > 144B/(\varepsilon\delta^2)$인 자연수 $N_0$을 잡는다. $\eta$, $\delta$, $N_0$은 $x$와 관계없이 정해진다.

실수 $x$를 아무것이나 잡고 $a = b = f(x)$로 두자. $0 < t \le \delta$이면 $t < \eta$이므로 $|\psi(t)| \le |f(x + t) - f(x)| + |f(x - t) - f(x)| < \varepsilon$이고, 모든 $t$에서 $|\psi(t)| \le 4B$이다. (5)를 $\alpha = \varepsilon$, $C = 4B$에 쓰면 $N \ge N_0$인 모든 자연수 $N$에서
$$
\begin{aligned}
|\sigma_N(f; x) - f(x)| &\le \frac{\varepsilon}{2} + \frac{72B}{N\delta^2} \\
&< \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
이다. 둘째 부등식은 $N > 144B/(\varepsilon\delta^2)$에서 온다. 마지막 문장: [[recursion-theorem|재귀 정리]]의 (1)에 의해 $N$번째 항이 $x$에서의 값이 $\sigma_N(f; x)$인 사상인 사상의 열이 있고, $\mathbb{C}$의 거리는 $|z - w|$이므로 위의 사실은 [[uniform-convergence]]의 정의 그대로이다.

**4의 증명.** 푸리에 급수가 $x$에서 $L$로 수렴한다는 것은 $k$에서의 값이 $s_k(f; x)$인 0부터 번호가 붙은 복소수열이 $L$로 수렴한다는 것이다([[fourier-partial-sums]]). 평균 (1)의 (i)에 의해 그 체사로 평균의 열, 곧 $N$번째 항이 $\sigma_N(f; x)$인 복소수열은 $L$로 수렴한다. 한편 (2) 또는 (3)에 의해 같은 수열은 $f(x)$ 또는 $(L_+ + L_-)/2$로 수렴한다. 복소수열의 수렴의 (2)에 의해 극한은 하나뿐이므로 $L$은 그 값과 같다.
:::

## 예시와 반례

:::example[계단함수의 0 에서]
$h$를 [[fourier-coefficients-of-basic-functions|기본 함수들의 푸리에 계수]]의 (2)의 계단함수라 하고 $x = 0$을 봅시다. $0 < t < \pi$이면 $h(t) = 1$이고 $h(-t) = -1$이므로, 아무 $\varepsilon$에 $\eta = \pi$를 잡으면 $L_+ = 1$, $L_- = -1$이 (3)의 가정을 만족합니다. (3)에 의해 $\sigma_N(h; 0)$은 $0$으로 수렴합니다. 실제로는 같은 항목의 (2)에 의해 모든 $k$에서 $s_k(h; 0) = 0$이므로 모든 $N$에서 $\sigma_N(h; 0) = 0$이고, (4)와도 맞습니다. 값 $h(0) = 1$은 $L_+$와 같지만 극한 $0$과는 다릅니다.
:::

:::counterexample[한 점에서만 값이 다른 함수]
[[fourier-coefficients-examples|푸리에 계수의 예]]의 (4)의 함수 $z$는 $2\pi\mathbb{Z}$에서 $1$, 그 밖에서 $0$이고 계수가 모두 $0$입니다. 그래서 [[fejer-mean|페예르 평균]]의 (2)에 의해 모든 $N$과 $x$에서 $\sigma_N(z; x) = 0$이고, $x = 0$에서 이 수열의 극한 $0$은 $z(0) = 1$과 다릅니다. $z$는 $0$에서 연속이 아니므로 (2)와 어긋나지 않습니다. $0 < t < 2\pi$이면 $z(t) = z(-t) = 0$이므로 $L_+ = L_- = 0$이 (3)의 가정을 만족하고, (3)이 말하는 극한 $0$이 맞습니다. (2)의 결론에서 "$f$가 $x$에서 연속"이라는 가정을 빼면, 극한은 $f(x)$가 아니라 그 근처의 값들로 정해집니다.
:::

## 확인 질문

:::check[(1)의 $N_0$이 $x$에 관계없이 잡히는 까닭은?]
증명에서 $N_0$은 $B$, $\varepsilon$, $\delta$로만 정해지고, $\delta$는 $\eta$에서, $\eta$는 고른 연속에서 옵니다. 고른 연속은 모든 점에서 같은 $\eta$를 주므로 $N_0$에 $x$가 들어가지 않습니다. (2)에서처럼 한 점에서의 연속만 쓰면 $\eta$가 $x$마다 다를 수 있습니다.
:::

:::check[$f$가 값이 복소수 $w$인 상수함수이면 (5)는 무엇을 주는가?]
$a = b = w$로 두면 모든 $t$에서 $\psi(t) = 0$이므로 $\alpha = C = 0$으로 쓸 수 있고, (5)는 $|\sigma_N(f; x) - w| \le 0$, 곧 모든 $N$에서 $\sigma_N(f; x) = w$를 줍니다. [[fejer-mean|페예르 평균]]의 (2)로 직접 보아도 상수함수의 계수는 $\hat{f}(0) = w$뿐이므로 $\sigma_N(f; x) = w$입니다.
:::
