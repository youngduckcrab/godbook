---
title: 삼각다항식의 조밀성
title_en: Density of Trigonometric Polynomials
aliases: [삼각다항식에 의한 고른 근사, 연속 주기함수의 삼각다항식 근사, 삼각다항식으로 고르게 어림하기, density of trigonometric polynomials, uniform approximation by trigonometric polynomials, Weierstrass approximation theorem for periodic functions]
kind: theorem
field: harmonic-analysis
msc: ["42A10"]
level: undergrad
proof: full
summary: "연속인 2π-주기함수 f 는 적분가능한 2π-주기함수이고, 모든 ε > 0 에 대하여 자연수 N 이 있어 페예르 평균 σ_N(f; ·) 가 ℝ 의 모든 점에서 f 와 ε 보다 덜 떨어진다. σ_N(f; ·) 는 삼각다항식이고 f 가 실숫값이면 실숫값이다. 같은 결론을 [−π, π] 위의 연속이고 끝값이 같은 함수에 대하여, 그리고 실함수와 실계수의 코사인·사인 꼴에 대하여 진술하고, 끝값이 다른 함수는 삼각다항식으로 고르게 어림할 수 없다는 것도 진술한다."
requires: [real-number-arithmetic, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, complex-plane-as-metric-space, continuous-map, continuity-of-complex-operations, integral-of-complex-valued-function, cosine-and-sine, finite-sum-of-reals, periodic-function, trigonometric-polynomial, orthogonality-of-complex-exponentials, fourier-coefficients, fourier-coefficients-of-basic-functions, periodicity-of-trigonometric-functions, fejer-mean, fejer-theorem]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.7절 The Stone–Weierstrass theorem, 11.7.3소절 Exercises, Exercise 11.7.7, Exercise 11.7.8 (p.190); 11.7.1소절 Weierstrass approximation, Theorem 11.7.1 (p.179); 11.8절 Fourier series, 11.8.5소절 Localization, 소절 끝 문단 (p.203); 11.8.6소절 Parseval's theorem, Theorem 11.8.13 의 증명 (p.204); 11.8.2소절 Fourier series, Example 11.8.3 뒤 문단 (p.195); 11.7.2소절 Stone–Weierstrass approximation, Example 11.7.14 (p.188)"
    checked: original
    note: "Exercise 11.7.8 은 f(−π) = f(π) 인 연속함수 f : [−π, π] → ℂ 가 Σ_{k=−n}^{n} c_k e^{ikx} 꼴의 함수로 고르게 어림된다는 것을 보이라고 한다(p.190). 이 항목의 (2)가 그 진술이다. 그 연습문제는 스톤–바이어슈트라스 정리의 절에 놓여 있고, 이 항목은 스톤–바이어슈트라스 정리 대신 페예르 정리 항목의 (1)로 증명한다. Exercise 11.7.7 (a) 는 음의 거듭제곱까지 쓴 Σ_{k=−n}^{n} c_k z^k 꼴의 함수가 단위원 위의 연속함수 공간 C(S¹, ℂ) 에서 조밀하다는 것을 보이라고 하며(p.190), z = e^{ix} 로 읽으면 (2)와 같은 발상이다. 출처는 11.8.5소절 끝에서 끝값이 같은 [−π, π] 위의 연속함수는 삼각다항식으로 고르게 어림되지만 그 삼각다항식이 부분합 s_N 이 아닐 수 있다고 적는다(p.203). 이 항목의 (1)은 그 삼각다항식으로 페예르 평균을 잡는다. Theorem 11.8.13(파스발)의 증명은 'Via Stone–Weierstrass (namely Exercise 11.7.8)' 로 연속함수 h 와 ε 보다 덜 떨어진 삼각다항식 P 를 얻는다(p.204). Theorem 11.7.1(바이어슈트라스)은 연속함수 f : [a, b] → ℂ 로 고르게 수렴하는 다항식의 열이 있고 f 가 실숫값이면 실계수로 잡을 수 있다고 진술한다(p.179). 이 항목은 출처들의 '열이 있다' 꼴 대신 '모든 ε 에 대하여 있다' 꼴로 진술한다. Example 11.7.14(p.188)는 [0, π] 위에서 a₀ + Σ_{n=1}^{N} a_n cos(nt) 꼴의 함수 전체에 스톤–바이어슈트라스 정리가 쓰인다고 하면서, 그렇다고 모든 연속함수의 푸리에 코사인 급수가 고르게 수렴한다고 결론지어서는 안 되며 점마다도 수렴하지 않는 연속함수가 있다고 적는다. 반례 '끝값이 다른 함수 $x$'의 g 에 대하여, 출처는 p.195 에서 (−π, π] 위의 f(x) = x 를 주기적으로 늘인 함수는 끝점 ±π 에서 연속이 아니라고 적는다. 페예르라는 이름은 출처에 없다(이 책과 Lebl, Basic Analysis I, Notes on Diffy Qs 에서 'Fej', 'Ces[aà]ro' 로 찾았다)."
  - ref: lebl-diffyqs
    loc: "4.2절 The trigonometric series, 4.2.3소절 The trigonometric series, Example 4.2.3 (p.201); 4.2.4소절 Exercises, Exercise 4.2.8 (p.206); 4.4절 Sine and cosine series, 4.4.2소절 Sine and cosine series, Example 4.4.2 (p.221)"
    checked: original
    note: "Example 4.2.3 은 (−π, π] 의 t 를 늘인 톱니파의 푸리에 급수를 구한다(p.201). 반례 '끝값이 다른 함수 $x$' 의 g 는 같은 식 x 를 [−π, π] 위에 둔 것이고, 이 반례는 그 끝값이 다르다는 것을 쓴다. Example 4.4.2 는 [0, π] 의 t² 를 짝 주기함수로 늘인 함수의 푸리에 급수를 구한다(p.221). 이 함수는 예 '$x^2$을 늘인 함수의 $\\sigma_2$를 실수 꼴로' 의 q 와 같은 함수이고, 그 예와 확인 질문 '(4)는 $[-\\pi, \\pi]$ 위의 $x^2$에 대하여 무엇을 말하는가?' 는 같은 함수를 쓴다. Exercise 4.2.8(p.206)은 [−π, π] 위의 t² 를 주기적으로 늘인 같은 함수 q 의 푸리에 급수를 구하게 한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유일성의 '출처에 없다'를 Lebl II 11.8절과 연습문제에서 다시 찾고 페예르 평균의 수치 넷을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, 함수 $\iota$, 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-number]]와 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 주고, 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. $p$-주기와 $p$-주기적 연장은 [[periodic-function|주기함수]], 삼각다항식과 그것을 나타내는 계수, $n$번째 계수, $inx$는 [[trigonometric-polynomial|삼각다항식]]과 [[orthogonality-of-complex-exponentials]]의 (4)의 (ii), 코사인과 사인은 [[cosine-and-sine]], 실수의 유한 합은 [[finite-sum-of-reals]]의 것이다. 적분가능한 $2\pi$-주기함수, 실숫값, 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]], 페예르 평균 $\sigma_N(f; x)$는 [[fejer-mean|페예르 평균]]의 것이다.

1. (연속인 주기함수) $f : \mathbb{R} \to \mathbb{C}$가 연속인 $2\pi$-주기함수이면 $f$는 적분가능한 $2\pi$-주기함수이고, 모든 양의 실수 $\varepsilon$에 대하여 자연수 $N$이 있어 모든 실수 $x$에서
   $$
   |f(x) - \sigma_N(f; x)| < \varepsilon
   $$
   이다. 이때 $x$에서의 값이 $\sigma_N(f; x)$인 함수 $P : \mathbb{R} \to \mathbb{C}$는 차수가 $N - 1$ 이하인 삼각다항식이고, 그 $n$번째 계수는 $|n| \le N - 1$이면 $(1 - |n|/N)\hat{f}(n)$, $|n| \ge N$이면 $0$이다. $f$가 실숫값이면 $P$도 실숫값이다. 특히 모든 양의 실수 $\varepsilon$에 대하여, 모든 실수 $x$에서 $|f(x) - P(x)| < \varepsilon$인 삼각다항식 $P$가 있다.
2. (닫힌구간 위의 꼴) $g : [-\pi, \pi] \to \mathbb{C}$가 연속이고 $g(-\pi) = g(\pi)$이면, 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $M$과 복소수 $c_{-M}, \dots, c_M$이 있어 $[-\pi, \pi]$의 모든 $x$에서
   $$
   \Bigl|g(x) - \sum_{n=-M}^{M} c_n \exp(inx)\Bigr| < \varepsilon
   $$
   이다.
3. (실수 꼴) $u : \mathbb{R} \to \mathbb{R}$가 연속인 $2\pi$-주기 실함수이면, 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $M$과 실수 $a_0, a_1, \dots, a_M$, $b_1, \dots, b_M$이 있어 모든 실수 $x$에서
   $$
   \begin{aligned}
   \Bigl|u(x) - \Bigl(&\frac{a_0}{2} + \sum_{n=1}^{M} \bigl(a_n\cos(nx) \\
   &+ b_n\sin(nx)\bigr)\Bigr)\Bigr| < \varepsilon
   \end{aligned}
   $$
   이다(실수의 유한 합과 실수의 절댓값).
4. (끝값의 조건) $g : [-\pi, \pi] \to \mathbb{C}$가 함수이고 $P$가 삼각다항식이며, 실수 $\varepsilon$이 $[-\pi, \pi]$의 모든 $x$에서 $|g(x) - P(x)| < \varepsilon$을 만족하면 $|g(\pi) - g(-\pi)| < 2\varepsilon$이다. 따라서 $g(-\pi) \ne g(\pi)$이면, $\varepsilon = |g(\pi) - g(-\pi)|/2$에 대하여 $[-\pi, \pi]$의 모든 $x$에서 $|g(x) - P(x)| < \varepsilon$인 삼각다항식 $P$는 없다.
:::

:::english
Complex numbers, the function $\iota$, real complex numbers and the convention for writing real numbers in place of complex numbers are those of the entries on complex numbers and on the complex field, and absolute values are those of the entry on the modulus of a complex number. We give $\mathbb{R}$ the usual metric and $\mathbb{C}$ the metric of the complex plane, and continuity is that of the entry on continuous maps between topological spaces. $p$-periodicity and $p$-periodic extensions are those of the entry on periodic functions; trigonometric polynomials, the coefficients representing them, the $n$th coefficient, and $inx$ are those of the entry on trigonometric polynomials and of (4)(ii) of the entry on orthogonality of complex exponentials; cosine and sine and finite sums of real numbers are those of their entries. Integrable $2\pi$-periodic functions, real-valuedness and Fourier coefficients $\hat{f}(n)$ are those of the entry on Fourier coefficients, and Fejér means $\sigma_N(f; x)$ are those of the entry on Fejér means.

1. (Continuous periodic functions) If $f : \mathbb{R} \to \mathbb{C}$ is a continuous $2\pi$-periodic function, then $f$ is an integrable $2\pi$-periodic function, and for every positive real number $\varepsilon$ there is a natural number $N$ such that for every real number $x$,
   $$
   |f(x) - \sigma_N(f; x)| < \varepsilon.
   $$
   The function $P : \mathbb{R} \to \mathbb{C}$ whose value at $x$ is $\sigma_N(f; x)$ is a trigonometric polynomial of degree at most $N - 1$, whose $n$th coefficient is $(1 - |n|/N)\hat{f}(n)$ if $|n| \le N - 1$ and $0$ if $|n| \ge N$. If $f$ is real-valued, so is $P$. In particular, for every positive real number $\varepsilon$ there is a trigonometric polynomial $P$ with $|f(x) - P(x)| < \varepsilon$ for every real number $x$.
2. (Form on a closed interval) If $g : [-\pi, \pi] \to \mathbb{C}$ is continuous and $g(-\pi) = g(\pi)$, then for every positive real number $\varepsilon$ there are an integer $M \ge 0$ and complex numbers $c_{-M}, \dots, c_M$ such that for every $x$ in $[-\pi, \pi]$,
   $$
   \Bigl|g(x) - \sum_{n=-M}^{M} c_n \exp(inx)\Bigr| < \varepsilon.
   $$
3. (Real form) If $u : \mathbb{R} \to \mathbb{R}$ is a continuous $2\pi$-periodic real function, then for every positive real number $\varepsilon$ there are an integer $M \ge 0$ and real numbers $a_0, a_1, \dots, a_M$, $b_1, \dots, b_M$ such that for every real number $x$,
   $$
   \begin{aligned}
   \Bigl|u(x) - \Bigl(&\frac{a_0}{2} + \sum_{n=1}^{M} \bigl(a_n\cos(nx) \\
   &+ b_n\sin(nx)\bigr)\Bigr)\Bigr| < \varepsilon
   \end{aligned}
   $$
   (a finite sum of real numbers and the absolute value of a real number).
4. (The endpoint condition) If $g : [-\pi, \pi] \to \mathbb{C}$ is a function, $P$ is a trigonometric polynomial, and a real number $\varepsilon$ satisfies $|g(x) - P(x)| < \varepsilon$ for every $x$ in $[-\pi, \pi]$, then $|g(\pi) - g(-\pi)| < 2\varepsilon$. Hence if $g(-\pi) \ne g(\pi)$, then for $\varepsilon = |g(\pi) - g(-\pi)|/2$ there is no trigonometric polynomial $P$ with $|g(x) - P(x)| < \varepsilon$ for every $x$ in $[-\pi, \pi]$.
:::

## 직관

삼각다항식은 유한 개의 $\exp(inx)$를 섞은 것이라 매끄럽고 다루기 쉽습니다. (1)은 연속인 주기함수가 모두 이런 함수로 원하는 만큼 고르게 가까이 다가갈 수 있다는 것이고, 다가가는 함수로 페예르 평균을 그대로 쓸 수 있다는 것입니다. 페예르 정리가 이미 페예르 평균이 $f$로 고르게 수렴한다고 말하므로, 이 항목에서 새로 하는 일은 "고른 수렴"을 "모든 $\varepsilon$에 삼각다항식이 있다"로 읽고, 페예르 평균이 삼각다항식이라는 것을 덧붙이는 것입니다.

부분합 $s_N(f; \cdot)$도 삼각다항식이지만, 출처는 함수가 연속인 점에서조차 푸리에 급수가 그 값으로 수렴한다는 보장은 없다고 적습니다. 그래서 연속이라는 가정만으로는 부분합을 그 자리에 쓸 수 없습니다. 페예르 평균은 부분합들의 평균이라 계수가 $(1 - |n|/N)$배로 바뀌고, 그 덕분에 $f$가 연속이기만 하면 고르게 다가갑니다.

(4)는 (2)의 가정 $g(-\pi) = g(\pi)$가 빠질 수 없다는 것입니다. 삼각다항식은 $2\pi$-주기라 $-\pi$와 $\pi$에서 값이 같습니다. 두 끝에서 $g$의 값이 다르면, 두 끝에서 모두 $g$에 가까운 삼각다항식은 그 차이의 절반보다 더 가까워질 수 없습니다.

## 증명

:::idea
(1)은 페예르 정리의 (1)과 페예르 평균의 (2)·(7)을 함께 읽은 것이다. (2)는 $g$를 연속인 주기함수로 늘여 (1)에 넣는다. (3)은 실함수를 $\iota$로 옮겨 (1)에서 실숫값인 삼각다항식을 얻고, 실숫값인 삼각다항식을 코사인과 사인으로 쓴다. (4)는 삼각다항식이 $\pm\pi$에서 값이 같다는 것과 삼각부등식이다.
:::

:::hint
(3)에서 $|u(x) - v(x)|$를 복소수의 절댓값 $|\iota(u(x)) - \iota(v(x))|$로 바꾸려면 $\iota$가 뺄셈을 지킨다는 것과 $|\iota(r)| = |r|$을 쓰세요.
:::

:::proof
**1의 증명.** [[periodic-function|주기함수]]의 (5)의 둘째 문장을 $a = -\pi$, $p = 2\pi$에 쓰면 제한 $f|_{[-\pi, \pi]}$는 연속이고, [[integral-of-complex-valued-function|복소숫값 함수의 적분]]의 (3)에 의해 $f$는 $[-\pi, \pi]$에서 적분가능하다. $f$는 $2\pi$-주기이므로 적분가능한 $2\pi$-주기함수이다([[fourier-coefficients]]).

$\varepsilon$을 양의 실수라 하자. [[fejer-theorem|페예르 정리]]의 (1)에 의해 자연수 $N_0$이 있어 $N \ge N_0$인 모든 자연수 $N$과 모든 실수 $x$에서 $|\sigma_N(f; x) - f(x)| < \varepsilon$이다. $N = N_0$으로 두면, [[modulus-of-complex-number]]의 (2)의 $|-z| = |z|$에 의해 모든 실수 $x$에서 $|f(x) - \sigma_N(f; x)| = |\sigma_N(f; x) - f(x)| < \varepsilon$이다. [[fejer-mean|페예르 평균]]의 (2)에 의해 $x$에서의 값이 $\sigma_N(f; x)$인 함수 $P$는 차수가 $N - 1$ 이하인 삼각다항식이고 그 $n$번째 계수는 진술의 것이다. $f$가 실숫값이면 페예르 평균의 (7)에 의해 모든 실수 $x$에서 $P(x) = \sigma_N(f; x)$는 실수인 복소수이므로 $P$는 실숫값이다. 마지막 문장은 이 $P$로 얻는다.

**2의 증명.** [[periodic-function|주기함수]]의 (5)를 $a = -\pi$, $p = 2\pi$와 $g_0 = g$에 쓰면, $g$의 $2\pi$-주기적 연장 $F : \mathbb{R} \to \mathbb{C}$는 연속이고 $[-\pi, \pi]$의 모든 $x$에서 $F(x) = g(x)$이다. $F$는 $2\pi$-주기이므로([[periodic-function]]의 (4)의 (ii)) (1)의 마지막 문장에 의해 모든 실수 $x$에서 $|F(x) - P(x)| < \varepsilon$인 삼각다항식 $P$가 있다. 삼각다항식의 정의에 의해 $0$ 이상인 정수 $M$과 복소수 $c_{-M}, \dots, c_M$이 있어 모든 실수 $x$에서 $P(x) = \sum_{n=-M}^{M} c_n\exp(inx)$이다. $[-\pi, \pi]$의 $x$에서는 $F(x) = g(x)$이므로 결론이 나온다.

**3의 증명.** $f = \iota \circ u : \mathbb{R} \to \mathbb{C}$로 두자. [[complex-field]]의 (2)의 (ii)에 의해 모든 실수 $x$에서 $\operatorname{Re} f(x) = u(x)$이고 $\operatorname{Im} f(x) = 0$이므로, $\operatorname{Re} f = u$는 연속이고 $\operatorname{Im} f$는 값이 $0$인 상수함수라 [[continuous-map]]의 (2)에 의해 연속이다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)에 의해 $f$는 연속이다. [[periodic-function|주기함수]]의 (1)에 의해 $f$는 $2\pi$-주기이고, 모든 값이 $\iota(\mathbb{R})$에 있으므로 [[complex-field]]의 (3)에 의해 실숫값이다.

$\varepsilon$을 양의 실수라 하자. (1)에 의해 자연수 $N$이 있어 $x$에서의 값이 $\sigma_N(f; x)$인 함수 $P$는 실숫값인 삼각다항식이고, 모든 실수 $x$에서 $|f(x) - P(x)| < \varepsilon$이다. $M = N - 1$로 두고 $P$를 나타내는 계수를 $c_{-M}, \dots, c_M$이라 하자. [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (5)에 의해 $c_0$은 실수인 복소수이고, $a_0 = 2c_0$(을 실수로 읽은 것), $1 \le n \le M$에서 $a_n = 2\operatorname{Re} c_n$, $b_n = -2\operatorname{Im} c_n$으로 둔 실수들에 대하여, $x$에서의 값이
$$
\frac{a_0}{2} + \sum_{n=1}^{M} \bigl(a_n\cos(nx) + b_n\sin(nx)\bigr)
$$
인 실함수 $v$가 $P = \iota \circ v$를 만족한다. [[complex-field]]의 (2)의 (i)과 [[modulus-of-complex-number]]의 (5)에 의해 모든 실수 $x$에서
$$
\begin{aligned}
|u(x) - v(x)| &= |\iota(u(x) - v(x))| \\
&= |\iota(u(x)) - \iota(v(x))| \\
&= |f(x) - P(x)| < \varepsilon
\end{aligned}
$$
이다.

**4의 증명.** [[trigonometric-polynomial|삼각다항식]]의 (5)에 의해 $P$는 $2\pi$-주기이므로 $P(\pi) = P(-\pi + 2\pi) = P(-\pi)$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (5)와 [[modulus-of-complex-number]]의 (2)의 $|-z| = |z|$에 의해
$$
\begin{aligned}
&|g(\pi) - g(-\pi)| \\
&\quad \le |g(\pi) - P(\pi)| \\
&\qquad + |P(-\pi) - g(-\pi)| \\
&\quad < \varepsilon + \varepsilon = 2\varepsilon
\end{aligned}
$$
이다. $g(-\pi) \ne g(\pi)$이고 $\varepsilon = |g(\pi) - g(-\pi)|/2$이면 $2\varepsilon = |g(\pi) - g(-\pi)|$이므로, 그런 $P$가 있으면 $|g(\pi) - g(-\pi)| < |g(\pi) - g(-\pi)|$가 되어 모순이다.
:::

## 예시와 반례

:::example[$x^2$을 늘인 함수의 $\sigma_2$를 실수 꼴로]
[[fourier-coefficients-of-basic-functions|기본 함수들의 푸리에 계수]]의 (5)의 $q$는 $[-\pi, \pi]$에서 $q(x) = x^2$인 연속이고 실숫값인 $2\pi$-주기함수이고, $\hat{q}(0) = \pi^2/3$, $\hat{q}(\pm 1) = -2$입니다. [[fejer-mean|페예르 평균]]의 (2)에서 $N = 2$이면 $n = \pm 1$의 가중치가 $1/2$이므로, $\sigma_2(q; \cdot)$을 나타내는 계수는 $c_0 = \pi^2/3$, $c_1 = c_{-1} = -1$입니다. (3)의 증명대로 $a_0 = 2c_0 = 2\pi^2/3$, $a_1 = 2\operatorname{Re} c_1 = -2$, $b_1 = -2\operatorname{Im} c_1 = 0$이고, 실수 꼴은 $\pi^2/3 - 2\cos x$입니다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $\cos\pi = -1$이므로 $x = \pi$에서 이 값은 $\pi^2/3 + 2 \approx 5.29$이고 $q(\pi) = \pi^2 \approx 9.87$이므로, $N = 2$로는 $\varepsilon = 4$도 맞출 수 없습니다. (1)은 어떤 $\varepsilon$에도 맞는 $N$이 있다는 것이지, 작은 $N$이 된다는 것이 아닙니다.
:::

:::counterexample[끝값이 다른 함수 $x$]
$g(x) = x$로 둔 $g : [-\pi, \pi] \to \mathbb{C}$는 연속이지만 $g(-\pi) = -\pi \ne \pi = g(\pi)$입니다. (4)에 의해 $\varepsilon = |\pi - (-\pi)|/2 = \pi$에 대하여 $[-\pi, \pi]$의 모든 점에서 $g$와 $\pi$보다 덜 떨어진 삼각다항식은 없습니다. 연속이라는 것만으로는 (2)의 결론이 나오지 않습니다. 이 $g$는 연속인 주기함수로 늘일 수도 없습니다. [[periodic-function|주기함수]]의 (5)의 둘째 문장에 의해 연속인 $2\pi$-주기함수 $F$는 $F(-\pi) = F(\pi)$이므로, $[-\pi, \pi]$에서 $g$와 값이 같은 연속인 $2\pi$-주기함수는 없습니다.
:::

## 확인 질문

:::check[(4)는 $[-\pi, \pi]$ 위의 $x^2$에 대하여 무엇을 말하는가?]
$g(x) = x^2$이면 $g(\pi) - g(-\pi) = 0$이므로 (4)의 결론은 $0 < 2\varepsilon$이고, 이것은 양의 $\varepsilon$이면 늘 참이라 아무 제약도 주지 않습니다. 실제로 $g$는 연속이고 끝값이 같으므로 (2)가 쓰여, 모든 $\varepsilon$에 가까운 삼각다항식이 있습니다. (4)가 막는 것은 끝값이 다른 함수뿐입니다.
:::

:::check[(3)에서 $u$가 상수함수 $c$이면 어떤 $M$과 계수를 얻는가?]
상수함수의 계수는 $\hat{f}(0) = c$뿐이므로 [[fejer-mean|페예르 평균]]의 (2)에 의해 모든 $N$에서 $\sigma_N(f; x) = c$이고, 어느 $N$이든 차이는 $0$입니다. $N = 1$이면 $M = 0$이고 $c_0 = c$라 $a_0 = 2c$입니다. 코사인·사인 항이 없는 합은 $a_0/2 = c$이므로 맞습니다.
:::
