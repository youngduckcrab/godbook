---
title: 점별 수렴의 예
title_en: Examples of Pointwise Convergence
aliases: [라이프니츠 급수, 1/n² 의 합, 바젤 문제, 푸리에 급수로 구하는 급수의 합, Leibniz series, sum of 1/n^2, Basel problem, series sums from Fourier series]
kind: proposition
field: harmonic-analysis
msc: ["42A20"]
level: undergrad
summary: "계단함수, 절댓값 함수, 제곱 함수, 지수함수를 늘인 함수의 푸리에 급수가 한 점에서 수렴하는 값을 이 단원의 수렴 정리로 정하고, 그 점에서 부분합을 계산해 1 − 1/3 + 1/5 − ⋯ = π/4, Σ1/(2k − 1)² = π²/8, Σ1/n² = π²/6, Σ(−1)^{n+1}/n² = π²/12 와 Σ1/(1 + n²), Σ(−1)ⁿ/(1 + n²) 의 값을 얻는다."
requires: [interval, real-number-arithmetic, order-properties-of-reals, absolute-value, finite-sum-of-reals, series-and-partial-sums, linearity-of-series, sum-of-a-series, exponential-function, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, addition-law-of-complex-exponential, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, derivative-of-complex-valued-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, fourier-coefficients-examples, dirichlet-convergence-theorem, localization-principle, pointwise-convergence-for-piecewise-c1]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.3절 More on the Fourier series, 4.3.5소절 Exercises, Exercise 4.3.9 (p.215), Exercise 4.3.10 (p.216), Exercise 4.3.105 (p.217); 4.4절 Sine and cosine series, 4.4.2소절 Sine and cosine series, Example 4.4.2 (p.221); 4.2절 The trigonometric series, 4.2.4소절 Exercises, Exercise 4.2.4, 4.2.6, 4.2.8 (p.206)"
    checked: original
    note: "Exercise 4.3.105(p.217)는 −π < t < π 에서 t/2 인 함수를 주기적으로 늘인 것의 푸리에 급수를 구하고 t = π/2 를 넣어 π/4 의 급수 표현을 얻게 한다. (1)은 같은 값을 계단함수 h 의 급수에 x = π/2 를 넣어 얻는다. Example 4.4.2(p.221)는 [0, π] 의 t² 를 짝으로 늘인 함수의 코사인 급수 π²/3 + Σ 4(−1)ⁿ/n² cos(nt) 를 구한다. 이것은 (3)이 쓰는 q 의 급수와 같은 급수이다. Exercise 4.2.6, 4.2.4, 4.2.8(p.206)은 (−π, 0] 에서 −1, (0, π] 에서 1 인 함수와 [−π, π] 위의 |t|, t² 를 주기적으로 늘여 급수를 구하게 한다. 둘째와 셋째가 (2)의 g 와 (3)의 q 이고, 첫째는 (1)의 h 와 π 의 정수배에서만 다르다. Exercise 4.3.10(p.216)은 (−1, 1] 위의 t² 를 늘인 함수의 급수에 t = 0 을 넣어 Σ(−1)ⁿ/n² 을 구한 뒤 Σ1/n² 을 구하게 한다. (3)이 q 의 급수에 0 과 π 를 넣어 같은 두 합을 얻는 것과 같은 발상이다. Exercise 4.3.9(p.215)는 (−1, 1] 위의 e^t 를 늘인 함수의 급수를 구하고 t = 1 에서 급수가 무엇으로 수렴하는지 묻는다. (4)가 E 의 급수의 π 에서의 극한을 구하는 것과 같은 발상이다."
  - ref: lebl-basic-analysis
    loc: "2.5절 Series, 2.5.5소절 Comparison test and the p-series, Proposition 2.5.17 뒤 문단 (p.95); 5.5절 Improper integrals, 5.5.1소절 Integral test for series, Example 5.5.14 (pp.223–224)"
    checked: original
    note: "출처는 p.95 에서 Σ1/n² 가 수렴한다는 것은 p-급수 판정으로 알지만 그 합이 π²/6 이라는 것을 찾기는 훨씬 어렵다고 적고, Example 5.5.14(pp.223–224)에서 적분 판정으로 그 합을 어림한 뒤 실제 합이 π²/6 ≈ 1.6449 라고 적는다(p.224). (3)은 그 값을 푸리에 급수로 얻는다."
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.7소절 Exercises, Exercise 11.8.8 (p.206); 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤 문단 (pp.194–195)"
    checked: original
    note: "Exercise 11.8.8(p.206)은 0 < x < 2π 에서 f(x) = x 인 2π-주기함수에 파스발 정리를 써서 Σ1/n² = π²/6 을 구하게 한다. (3)은 같은 값을 파스발 정리 대신 한 점에서의 수렴으로 얻는다. Example 11.8.3(pp.194–195)은 계단함수 h 와 g(x) = |x| 의 주기적 연장의 부분합 s_N(h; x), s_N(g; x) 를 구하는데, (1)과 (2)는 이 두 함수의 급수에 x = π/2 와 x = 0 을 넣은 것이다(이 항목의 h 는 출처의 h 와 π 의 홀수배에서만 다르다). 반례 '계단함수의 0 에서의 극한은 함숫값이 아니다'의 s_N(h; 0) = 0 은 그 뒤 문단(p.195)이 적는 것과 같다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 지수함수 예의 0 과 π(점프)에서의 값(Σ(−1)ⁿ/(1+n²) = π/sinh π, Σ1/(1+n²) = π coth π)을 다시 계산하고 π 오른쪽의 함수 exp(−2π)exp(y) 를 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
실수열의 급수, 그 수렴과 합 $\sum_{k=1}^{\infty}$는 [[series-and-partial-sums|급수와 부분합]], [[sum-of-a-series|급수의 합]]의 것이다. 복소수와 절댓값은 [[complex-number]], [[modulus-of-complex-number]]의 것이고, 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. 실수 $x$에서 $\exp(x)$는 실수의 지수함수 [[exponential-function]]의 값이다. 원주율 $\pi$는 [[definition-of-pi|원주율]]의 것이다. 함수 $h$, $g$, $q$는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2), (3), (5)의 것이고, 함수 $E$와 수 $K = (\exp(\pi) - \exp(-\pi))/(2\pi)$는 [[fourier-coefficients-examples|푸리에 계수의 예]]의 (1)의 것이다. 부분합 $s_N(f; x)$와 푸리에 급수가 $x$에서 수렴한다는 것은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다.

다음이 성립한다.

1. (라이프니츠 급수) $h$의 푸리에 급수는 $\pi/2$에서 $1$로 수렴한다. 자연수 $k$에서의 값이 $(-1)^{k-1}/(2k - 1)$인 실수열의 급수는 수렴하고
   $$
   \sum_{k=1}^{\infty} \frac{(-1)^{k-1}}{2k - 1} = \frac{\pi}{4}
   $$
   이다.
2. (홀수 제곱의 역수) $g$의 푸리에 급수는 $0$에서 $0$으로 수렴한다. 자연수 $k$에서의 값이 $1/(2k - 1)^2$인 실수열의 급수는 수렴하고
   $$
   \sum_{k=1}^{\infty} \frac{1}{(2k - 1)^2} = \frac{\pi^2}{8}
   $$
   이다.
3. (제곱의 역수) $q$의 푸리에 급수는 $\pi$에서 $\pi^2$으로, $0$에서 $0$으로 수렴한다. 자연수 $n$에서의 값이 $1/n^2$인 실수열과 $(-1)^{n+1}/n^2$인 실수열의 급수는 수렴하고
   $$
   \begin{gathered}
   \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}, \\
   \sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12}
   \end{gathered}
   $$
   이다.
4. (지수함수) $E$의 푸리에 급수는 $0$에서 $1$로, $\pi$에서 $(\exp(\pi) + \exp(-\pi))/2$로 수렴한다. $E(\pi) = \exp(-\pi)$이므로 뒤의 값은 $E(\pi)$가 아니다. $A = \exp(\pi) + \exp(-\pi)$, $D = \exp(\pi) - \exp(-\pi)$로 두면 $D > 0$이고, 자연수 $n$에서의 값이 $1/(1 + n^2)$인 실수열과 $(-1)^n/(1 + n^2)$인 실수열의 급수는 수렴하며
   $$
   \begin{aligned}
   \sum_{n=1}^{\infty} \frac{1}{1 + n^2} &= \frac12\Bigl(\frac{\pi A}{D} - 1\Bigr), \\
   \sum_{n=1}^{\infty} \frac{(-1)^n}{1 + n^2} &= \frac12\Bigl(\frac{2\pi}{D} - 1\Bigr)
   \end{aligned}
   $$
   이다.
:::

:::english
Series of real numbers, their convergence and sums $\sum_{k=1}^{\infty}$ are those of the entries on series and partial sums and on the sum of a series. Complex numbers and the modulus are those of the entries on complex numbers and on the modulus, and the convention of writing real numbers in place of complex numbers is that of the entry on the field of complex numbers. For real $x$, $\exp(x)$ is the value of the real exponential function. The number $\pi$ is that of the entry on the definition of pi. The functions $h$, $g$, $q$ are those of (2), (3), (5) of the entry on Fourier coefficients of basic functions, and the function $E$ and the number $K = (\exp(\pi) - \exp(-\pi))/(2\pi)$ are those of (1) of the entry on examples of Fourier coefficients. Partial sums $s_N(f; x)$ and convergence of a Fourier series at $x$ are those of the entry on partial sums of a Fourier series.

The following hold.

1. (The Leibniz series) The Fourier series of $h$ converges at $\pi/2$ to $1$. The series of the real sequence whose value at a natural number $k$ is $(-1)^{k-1}/(2k - 1)$ converges and
   $$
   \sum_{k=1}^{\infty} \frac{(-1)^{k-1}}{2k - 1} = \frac{\pi}{4}.
   $$
2. (Reciprocals of odd squares) The Fourier series of $g$ converges at $0$ to $0$. The series of the real sequence whose value at $k$ is $1/(2k - 1)^2$ converges and
   $$
   \sum_{k=1}^{\infty} \frac{1}{(2k - 1)^2} = \frac{\pi^2}{8}.
   $$
3. (Reciprocals of squares) The Fourier series of $q$ converges at $\pi$ to $\pi^2$ and at $0$ to $0$. The series of the real sequences whose values at $n$ are $1/n^2$ and $(-1)^{n+1}/n^2$ converge and
   $$
   \begin{gathered}
   \sum_{n=1}^{\infty} \frac{1}{n^2} = \frac{\pi^2}{6}, \\
   \sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^2} = \frac{\pi^2}{12}.
   \end{gathered}
   $$
4. (The exponential function) The Fourier series of $E$ converges at $0$ to $1$ and at $\pi$ to $(\exp(\pi) + \exp(-\pi))/2$. Since $E(\pi) = \exp(-\pi)$, the latter value is not $E(\pi)$. Put $A = \exp(\pi) + \exp(-\pi)$ and $D = \exp(\pi) - \exp(-\pi)$; then $D > 0$, the series of the real sequences whose values at $n$ are $1/(1 + n^2)$ and $(-1)^n/(1 + n^2)$ converge, and
   $$
   \begin{aligned}
   \sum_{n=1}^{\infty} \frac{1}{1 + n^2} &= \frac12\Bigl(\frac{\pi A}{D} - 1\Bigr), \\
   \sum_{n=1}^{\infty} \frac{(-1)^n}{1 + n^2} &= \frac12\Bigl(\frac{2\pi}{D} - 1\Bigr).
   \end{aligned}
   $$
:::

## 직관

푸리에 급수가 한 점에서 어떤 값으로 수렴하는지 수렴 정리로 알고, 그 점에서 부분합을 직접 계산하면 수의 급수가 하나 나옵니다. 두 계산이 같은 극한을 가리키므로 그 급수의 합이 정해집니다. 계수가 $1/n$이나 $1/n^2$ 꼴인 함수를 고르면 $\sum 1/n^2$처럼 다른 방법으로는 합을 구하기 어려운 급수가 나옵니다.

점마다 쓰는 정리가 다릅니다. $h$는 $\pi/2$ 근처에서 상수라서 [[localization-principle|국소화 원리]]를, $g$와 $q$는 꺾인 점에서도 함숫값의 차가 거리의 상수배로 눌려서 [[dirichlet-convergence-theorem|디리클레 수렴 정리]]를, $E$는 $\pi$에서 값이 뛰므로 [[pointwise-convergence-for-piecewise-c1|조각마다 연속미분가능한 함수의 점별 수렴]]의 (2)를 씁니다. 값이 뛰는 점에서 급수의 극한은 함숫값이 아니라 양쪽 값의 평균이고, (4)의 둘째 합은 그 평균으로 계산한 것입니다.

## 증명

:::idea
점마다 수렴 정리로 극한을 정하고, 부분합을 계산해 "상수 + 양수 × (실수열의 부분합)" 꼴로 쓴 뒤, 극한의 $\varepsilon$ 꼴을 실수열의 부분합의 $\varepsilon$ 꼴로 옮깁니다.
:::

:::hint
$h$와 $g$에서는 짝수 번째 계수가 $0$이라, 홀수 번호 $N = 2m - 1$의 부분합만 보면 됩니다. $\cos(n\pi)$와 $\sin(n\pi)$는 $\exp(in\pi) = (-1)^n$에서 읽습니다.
:::

:::proof
"부분합 (n)"은 [[fourier-partial-sums]], "기본 (n)"은 [[fourier-coefficients-of-basic-functions]], "미분 (n)"은 [[derivative-of-complex-valued-function]], "조각 (n)"은 [[pointwise-convergence-for-piecewise-c1]], "코사인과 사인 (n)"은 [[cosine-and-sine]]의 번호이다. 기본 (1)의 (iii)에 의해 정수 $n$에서 $\exp(in\pi) = (-1)^n$은 실수이므로, 코사인과 사인의 정의에 의해 $\cos(n\pi) = (-1)^n$, $\sin(n\pi) = 0$이다. 또 코사인과 사인 (2)에 의해 $\cos 0 = 1$, $\sin 0 = 0$이다.

**(가) 옮기는 방법.** $f$가 적분가능한 $2\pi$-주기함수이고 그 푸리에 급수가 $x$에서 실수 $L$로 수렴한다고 하자. 실수 $\alpha$, 양의 실수 $\beta$, 실수열 $(P_m)_{m \ge 1}$과, 자연수 $m$마다 $N_m \ge m - 1$인 $0$ 이상인 정수 $N_m$이 있어 모든 $m$에서 $s_{N_m}(f; x) = \alpha + \beta P_m$이면, $(P_m)$은 $(L - \alpha)/\beta$로 수렴한다. 실제로 $\varepsilon > 0$이면 부분합 (4)의 (i)에 의해 $N \ge N_0$인 모든 $N$에서 $|s_N(f; x) - L| < \beta\varepsilon$인 $N_0$이 있고, $m \ge N_0 + 1$이면 $N_m \ge N_0$이므로 [[modulus-of-complex-number|절댓값]]의 (5)와 [[absolute-value]]의 (4)에 의해
$$
\begin{aligned}
&\Bigl|P_m - \frac{L - \alpha}{\beta}\Bigr| \\
&\quad = \frac{|s_{N_m}(f; x) - L|}{\beta} < \varepsilon
\end{aligned}
$$
이다. $P_m$이 어떤 실수열의 $m$번째 부분합이면, 그 급수는 수렴하고 합이 $(L - \alpha)/\beta$이다.

**1의 증명.** 기본 (2)에 의해 $0 \le y < \pi$에서 $h(y) = 1$이므로 $h$는 열린구간 $(0, \pi)$에서 값이 $1$이다. [[localization-principle|국소화 원리]]의 (3)에 의해 $h$의 푸리에 급수는 $\pi/2$에서 $1$로 수렴한다.

$T_m = \sum_{k=1}^{m} (-1)^{k-1}/(2k - 1)$로 두고, 자연수 $m$에서 $s_{2m-1}(h; \pi/2) = (4/\pi)T_m$임을 $m$에 대한 귀납으로 보이자. 기본 (2)에 의해 $s_N(h; \pi/2) = \sum_{n=1}^{N} b_n(h)\sin(n\pi/2)$이고, 짝수 $n$에서 $(-1)^n = 1$이라 $b_n(h) = 0$, 홀수 $n$에서 $(-1)^n = -1$이라 $b_n(h) = 4/(\pi n)$이다(기본 (1)의 (iii)). 또 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]과 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에 의해 $0$ 이상인 정수 $j$에서
$$
\begin{aligned}
&\exp\bigl(i(2j + 1)\pi/2\bigr) \\
&\quad = \exp(i\pi/2)\exp(ij\pi) = (-1)^j i
\end{aligned}
$$
이므로 $\sin((2j + 1)\pi/2) = (-1)^j$이다. $m = 1$이면 $s_1(h; \pi/2) = b_1(h)\sin(\pi/2) = 4/\pi = (4/\pi)T_1$이다. $s_{2m-1}(h; \pi/2) = (4/\pi)T_m$이면
$$
\begin{aligned}
&s_{2m+1}(h; \pi/2) \\
&\quad = s_{2m-1}(h; \pi/2) + 0 \\
&\qquad + \frac{4}{\pi(2m + 1)}(-1)^m \\
&\quad = \frac{4}{\pi}T_{m+1}
\end{aligned}
$$
이다. (가)를 $L = 1$, $\alpha = 0$, $\beta = 4/\pi$, $N_m = 2m - 1$로 쓰면 급수의 합은 $\pi/4$이다.

**2의 증명.** 기본 (3)에 의해 $|t| < \pi$이면 $g(t) = |t|$이고 $g(0) = 0$이므로, $0 < |t| < \pi$에서 $|g(0 + t) - g(0)| = |t|$이다. [[dirichlet-convergence-theorem|디리클레 수렴 정리]]의 (1)을 $M = 1$, $\delta = \pi$로 쓰면 $g$의 푸리에 급수는 $0$에서 $g(0) = 0$으로 수렴한다.

$\cos 0 = 1$이므로 기본 (3)에 의해 $s_N(g; 0) = \pi/2 + \sum_{n=1}^{N} a_n(g)$이고, 짝수 $n$에서 $a_n(g) = 0$, 홀수 $n$에서 $a_n(g) = -4/(\pi n^2)$이다. $U_m = \sum_{k=1}^{m} 1/(2k - 1)^2$로 두면 1의 증명과 같은 귀납으로 $s_{2m-1}(g; 0) = \pi/2 - (4/\pi)U_m$이다. $s_{2m-1}(g; 0) = \pi/2 + (4/\pi)(-U_m)$이므로 (가)를 $L = 0$, $\alpha = \pi/2$, $\beta = 4/\pi$, $P_m = -U_m$으로 쓰면 $(-U_m)$은 $-\pi^2/8$로 수렴하고, 따라서 $(U_m)$은 $\pi^2/8$로 수렴한다.

**3의 증명.** 기본 (5)에 의해 $s_N(q; x) = \pi^2/3 + \sum_{n=1}^{N} (4(-1)^n/n^2)\cos(nx)$이다.

*$x = \pi$.* $0 < t < \pi$이면 $\pi + t - 2\pi = t - \pi \in [-\pi, \pi]$이므로 주기성에 의해 $q(\pi + t) = (t - \pi)^2$이고 $q(\pi + t) - q(\pi) = t(t - 2\pi)$이다. $-\pi < t < 0$이면 $q(\pi + t) = (\pi + t)^2$이고 $q(\pi + t) - q(\pi) = t(t + 2\pi)$이다. 두 경우 모두 $|t \pm 2\pi| \le 2\pi$이므로 $|q(\pi + t) - q(\pi)| \le 2\pi|t|$이다. 디리클레 수렴 정리의 (1)을 $M = 2\pi$, $\delta = \pi$로 쓰면 $q$의 푸리에 급수는 $\pi$에서 $q(\pi) = \pi^2$으로 수렴한다. $\cos(n\pi) = (-1)^n$이고 $(-1)^n(-1)^n = 1$이므로 $s_N(q; \pi) = \pi^2/3 + 4\sum_{n=1}^{N} 1/n^2$이다. (가)를 $L = \pi^2$, $\alpha = \pi^2/3$, $\beta = 4$, $N_m = m$으로 쓰면 첫째 급수의 합은 $(\pi^2 - \pi^2/3)/4 = \pi^2/6$이다.

*$x = 0$.* $0 < |t| < \pi$이면 $|q(t) - q(0)| = t^2 \le \pi|t|$이므로 디리클레 수렴 정리의 (1)을 $M = \pi$, $\delta = \pi$로 쓰면 $q$의 푸리에 급수는 $0$에서 $q(0) = 0$으로 수렴한다. $\cos 0 = 1$이므로
$$
\begin{aligned}
&s_N(q; 0) = \frac{\pi^2}{3} - 4\sum_{n=1}^{N} \frac{(-1)^{n+1}}{n^2}
\end{aligned}
$$
이다. (가)를 $L = 0$, $\alpha = \pi^2/3$, $\beta = 4$와 $P_m = -\sum_{n=1}^{m} (-1)^{n+1}/n^2$, $N_m = m$으로 쓰면 $(P_m)$은 $-\pi^2/12$로 수렴하고, 따라서 둘째 급수의 합은 $\pi^2/12$이다.

**4의 증명.** [[exponential-function]]의 (2)에 의해 $\exp(-\pi) < \exp(\pi)$이므로 $D > 0$이고 $K = D/(2\pi) > 0$이다. [[fourier-coefficients-examples|푸리에 계수의 예]]의 (1)과 부분합 (3)에 의해 $a_0(E)/2 = K$이고
$$
\begin{aligned}
&s_N(E; x) = K \\
&\quad + \sum_{n=1}^{N} \Bigl(\frac{2(-1)^n K}{1 + n^2}\cos(nx) \\
&\qquad + \frac{2(-1)^{n+1} nK}{1 + n^2}\sin(nx)\Bigr)
\end{aligned}
$$
이다. $\varphi(t) = \exp(t)$로 정한 $\varphi : \mathbb{R} \to \mathbb{C}$는 미분 (8)($c_0 = 1$)에 의해 연속미분가능하고, 미분 (2)에 의해 그것을 구간으로 제한한 것도 연속미분가능하다.

*$x = 0$.* $[-1, 1] \subseteq [-\pi, \pi)$에서 $E = \varphi$이므로 $E$를 $[-1, 0]$, $[0, 1]$로 제한한 것은 연속미분가능하다. 조각 (3)을 $\delta = 1$로 쓰면 $E$의 푸리에 급수는 $0$에서 $E(0) = \exp(0) = 1$로 수렴한다. $\cos 0 = 1$, $\sin 0 = 0$이므로 $s_N(E; 0) = K + 2K\sum_{n=1}^{N} (-1)^n/(1 + n^2)$이고, (가)를 $L = 1$, $\alpha = K$, $\beta = 2K$, $N_m = m$으로 쓰면 둘째 급수의 합은 $(1 - K)/(2K) = \frac12(2\pi/D - 1)$이다.

*$x = \pi$.* $u$를 $\varphi$를 $[0, \pi]$로 제한한 것, $v$를 $[\pi, 2\pi]$에서 값이 $\exp(-2\pi)\varphi(y)$인 함수라 하자. 미분 (4)에 의해 $v$도 연속미분가능하다. $0 \le y < \pi$이면 $E(y) = \exp(y) = u(y)$이다. $\pi < y \le 2\pi$이면 $y - 2\pi \in (-\pi, 0]$이므로 주기성과 덧셈 법칙에 의해 $E(y) = \exp(y - 2\pi) = \exp(-2\pi)\exp(y) = v(y)$이다. 조각 (2)를 $\delta = \pi$로 쓰면 $E$의 푸리에 급수는 $\pi$에서 $(u(\pi) + v(\pi))/2 = (\exp(\pi) + \exp(-\pi))/2$로 수렴한다. $\cos(n\pi) = (-1)^n$, $\sin(n\pi) = 0$이므로 $s_N(E; \pi) = K + 2K\sum_{n=1}^{N} 1/(1 + n^2)$이고, (가)를 $N_m = m$으로 쓰면 첫째 급수의 합은
$$
\begin{aligned}
&\frac{1}{2K}\Bigl(\frac{A}{2} - K\Bigr) \\
&\quad = \frac12\Bigl(\frac{\pi A}{D} - 1\Bigr)
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[계단함수의 처음 부분합]
1의 증명의 식으로 $s_1(h; \pi/2) = 4/\pi \approx 1.273$이고 $s_3(h; \pi/2) = (4/\pi)(1 - 1/3) = 8/(3\pi) \approx 0.849$, $s_5(h; \pi/2) = (4/\pi)(1 - 1/3 + 1/5) \approx 1.104$입니다. 이 세 값은 극한 $1$보다 크고, 작고, 큽니다.
:::

:::counterexample[계단함수의 0 에서의 극한은 함숫값이 아니다]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)에 의해 모든 $N$에서 $s_N(h; 0) = 0$이므로 $h$의 푸리에 급수는 $0$에서 $0$으로 수렴하지만 $h(0) = 1$입니다. $0$에서 부분합을 계산해 극한을 $h(0) = 1$로 두면 $0 = 1$이라는 틀린 결론이 나옵니다. 수렴 정리를 쓸 때 극한이 함숫값인지, 양쪽 값의 평균인지를 먼저 확인해야 합니다. (4)의 $x = \pi$가 평균 쪽의 예입니다.
:::

## 확인 질문

:::check[$g$의 푸리에 급수에 $x = \pi$를 넣으면 무엇이 나오는가?]
$g(\pi) = \pi$이고, $\cos(n\pi) = (-1)^n$이므로 $s_N(g; \pi) = \pi/2 + \sum_{n=1}^{N} a_n(g)(-1)^n$입니다. 홀수 $n$에서 $a_n(g)(-1)^n = 4/(\pi n^2)$이므로 $s_{2m-1}(g; \pi) = \pi/2 + (4/\pi)U_m$($U_m$은 2의 증명의 것)이 되고, 극한이 $\pi$라는 것에서 다시 $\sum 1/(2k - 1)^2 = \pi^2/8$을 얻습니다($g$는 $\pi$에서도 디리클레 수렴 정리의 (1)의 가정을 $M = 1$로 만족합니다).
:::

:::check[(3)의 두 합에서 (2)의 합을 얻을 수 있는가?]
[[linearity-of-series|급수의 선형성]]의 (3)에 의해 두 급수를 항마다 더한 급수는 수렴하고 그 합은 $\pi^2/6 + \pi^2/12 = \pi^2/4$입니다. 그 $n$번째 항은 $n$이 홀수이면 $2/n^2$, 짝수이면 $0$이므로 $2m - 1$번째 부분합은 $2U_m$이고, 따라서 $(U_m)$은 $\pi^2/8$로 수렴합니다. (2)를 쓰지 않고 같은 값이 나옵니다.
:::
