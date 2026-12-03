---
title: 평균제곱 수렴의 예
title_en: Examples of Mean-Square Convergence of Fourier Series
aliases: [평균제곱 수렴의 속도, 계단함수의 평균제곱 오차, 절댓값 함수의 평균제곱 오차, examples of mean-square convergence]
kind: proposition
field: harmonic-analysis
msc: ["42A20", "42A16"]
level: undergrad
summary: "계단함수 h 와 절댓값 함수 g 에 대하여 N = 2m − 1, 2m 일 때 ‖f(x) − s_N(f; x)‖₂² 을 홀수의 역제곱, 역네제곱의 급수의 꼬리로 정확히 적고, 망원 합으로 그 꼬리를 위아래에서 어림한다. 계단함수의 거리의 제곱은 4/(π²(2m + 1)) 이상 4/(π²(2m − 1)) 이하이고, 절댓값 함수의 것은 8/(π²(2m + 1)⁴) 이상 4/(π²(2m − 1)(2m + 1)²) 이하이다."
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sequence, basic-limits, comparison-with-null-sequence, limit-of-sum-and-product, series-and-partial-sums, sum-of-a-series, linearity-of-series, grouping-terms-of-a-series, telescoping-sum, splitting-and-shifting-finite-sums, complex-number, complex-field, modulus-of-complex-number, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, integral-inner-product, best-approximation-by-fourier-partial-sums, bessel-inequality, bessel-inequality-examples, mean-square-convergence, parseval-examples]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤 문단 (pp.194–195); 11.8.6소절 Parseval's theorem, Theorem 11.8.13 (p.204)"
    checked: original
    note: "Theorem 11.8.13 (p.204)의 첫 주장 lim_{N→∞} ‖f − s_N(f)‖₂² = 0 을, 이 항목은 두 함수에서 ‖f − s_N(f)‖₂² 의 크기로 적는다. Example 11.8.3 (pp.194–195)은 계단함수와 |x| 의 주기적 연장의 계수를 구하고, 그 뒤 문단(p.195)은 앞의 것이 대략 1/n 처럼, 뒤의 것이 1/n² 처럼 0 으로 간다고 적는다. (2)와 (3)의 거리의 제곱이 각각 1/m 과 1/m³ 의 크기인 것은 이 계수의 크기를 제곱해 꼬리를 더한 것이다. 같은 문단(p.195)은 두 함수 모두 짝수 번째 계수가 (ĝ(0) 을 빼고) 0 이라고 적는다. 반례 'N 이 커져도 거리가 그대로인 경우'의 ‖h(x) − s_{2m−1}(h; x)‖₂ = ‖h(x) − s_{2m}(h; x)‖₂ 는 이 사실에서 나온다. 이 항목의 h 는 출처의 h 와 π 의 홀수배에서만 다르다."
  - ref: lebl-diffyqs
    loc: "4.3절 More on the Fourier series, 4.3.4소절 Rates of convergence and smoothness (pp.213–214); 4.2절 The trigonometric series, 4.2.4소절 Exercises, Exercise 4.2.4, Exercise 4.2.6 (p.206)"
    checked: original
    note: "4.3.4소절(pp.213–214)은 계수가 0 으로 가는 빠르기와 함수의 매끄러움을 잇고, 조각마다 다항식인 함수가 연속이지만 미분가능하지 않으면 계수가 1/n² 처럼, 불연속점이 있으면 대략 1/n 처럼 0 으로 간다고 적는다. 계단함수 h 와 절댓값 함수 g 가 이 두 경우이다. Exercise 4.2.4(p.206)는 [−π, π] 위의 |t| 를 늘인 함수 g 의 급수를, Exercise 4.2.6(p.206)은 (−π, 0] 에서 −1, (0, π] 에서 1 인 함수(h 와 π 의 정수배에서만 다르다)의 급수를 구하게 한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ‖q‖₂² = π⁴/5 와 Σ1/k⁴ = π⁴/90 을 파스발 등식으로 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
계단함수 $h$와 절댓값 함수 $g$와 그 계수는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2), (3)의 것이고, 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]], L² 반노름과 그 안에 값의 식을 쓰는 약속은 [[integral-inner-product|적분 내적]]의 것이다. 급수의 합 $\sum_{j=m+1}^{\infty}$는 [[sum-of-a-series]]의 것이고, 그 급수가 수렴한다는 것은 [[parseval-examples|파스발 정리(푸리에 급수)의 예]]의 (1), (3)과 sum-of-a-series 의 (2)에 의해 성립한다. 아래에서 $m$은 자연수이다.

1. (꼬리의 어림)
   $$
   \begin{aligned}
   \frac{1}{2(2m + 1)} &\le \sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^2} \\
   &\le \frac{1}{2(2m - 1)}
   \end{aligned}
   $$
   이고
   $$
   \begin{aligned}
   &\frac{1}{(2m + 1)^4} \\
   &\quad \le \sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^4} \\
   &\quad \le \frac{1}{2(2m - 1)(2m + 1)^2}
   \end{aligned}
   $$
   이다.
2. (계단함수) $\|h(x) - s_0(h; x)\|_2 = 1$이다. $N = 2m - 1$이거나 $N = 2m$이면
   $$
   \begin{aligned}
   &\|h(x) - s_N(h; x)\|_2^2 \\
   &\quad = \frac{8}{\pi^2}\sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^2}
   \end{aligned}
   $$
   이고, 따라서
   $$
   \begin{aligned}
   &\frac{4}{\pi^2(2m + 1)} \\
   &\quad \le \|h(x) - s_N(h; x)\|_2^2 \\
   &\quad \le \frac{4}{\pi^2(2m - 1)}
   \end{aligned}
   $$
   이다.
3. (절댓값 함수) $\|g(x) - s_0(g; x)\|_2^2 = \pi^2/12$이다. $N = 2m - 1$이거나 $N = 2m$이면
   $$
   \begin{aligned}
   &\|g(x) - s_N(g; x)\|_2^2 \\
   &\quad = \frac{8}{\pi^2}\sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^4}
   \end{aligned}
   $$
   이고, 따라서
   $$
   \begin{aligned}
   &\frac{8}{\pi^2(2m + 1)^4} \\
   &\quad \le \|g(x) - s_N(g; x)\|_2^2 \\
   &\quad \le \frac{4}{\pi^2(2m - 1)(2m + 1)^2}
   \end{aligned}
   $$
   이다.
:::

:::english
The step function $h$, the absolute value function $g$ and their coefficients are those of (2) and (3) of the entry on Fourier coefficients of basic functions; partial sums $s_N(f; x)$ are those of the entry on partial sums of Fourier series, and the L² seminorm with the convention of writing an expression for values inside it is that of the entry on the integral inner product. Sums of series $\sum_{j=m+1}^{\infty}$ are those of the entry on sums of series, and these series converge by (1) and (3) of the entry on examples of Parseval's theorem and (2) of the entry on sums of series. Below, $m$ is a natural number.

1. (Bounds for the tails)
   $$
   \begin{aligned}
   \frac{1}{2(2m + 1)} &\le \sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^2} \\
   &\le \frac{1}{2(2m - 1)}
   \end{aligned}
   $$
   and
   $$
   \begin{aligned}
   &\frac{1}{(2m + 1)^4} \\
   &\quad \le \sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^4} \\
   &\quad \le \frac{1}{2(2m - 1)(2m + 1)^2}.
   \end{aligned}
   $$
2. (Step function) $\|h(x) - s_0(h; x)\|_2 = 1$. If $N = 2m - 1$ or $N = 2m$, then
   $$
   \begin{aligned}
   &\|h(x) - s_N(h; x)\|_2^2 \\
   &\quad = \frac{8}{\pi^2}\sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^2},
   \end{aligned}
   $$
   and hence
   $$
   \begin{aligned}
   &\frac{4}{\pi^2(2m + 1)} \\
   &\quad \le \|h(x) - s_N(h; x)\|_2^2 \\
   &\quad \le \frac{4}{\pi^2(2m - 1)}.
   \end{aligned}
   $$
3. (Absolute value function) $\|g(x) - s_0(g; x)\|_2^2 = \pi^2/12$. If $N = 2m - 1$ or $N = 2m$, then
   $$
   \begin{aligned}
   &\|g(x) - s_N(g; x)\|_2^2 \\
   &\quad = \frac{8}{\pi^2}\sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^4},
   \end{aligned}
   $$
   and hence
   $$
   \begin{aligned}
   &\frac{8}{\pi^2(2m + 1)^4} \\
   &\quad \le \|g(x) - s_N(g; x)\|_2^2 \\
   &\quad \le \frac{4}{\pi^2(2m - 1)(2m + 1)^2}.
   \end{aligned}
   $$
:::

## 직관

[[mean-square-convergence|평균제곱 수렴]]은 $\|f(x) - s_N(f; x)\|_2$가 $0$으로 간다고만 말하고 얼마나 빨리 가는지는 말하지 않습니다. 계수를 아는 함수에서는 [[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]의 피타고라스 식으로 거리의 제곱을 정확히 쓸 수 있습니다. 그것은 부분합에 들어가지 않은 계수들의 절댓값 제곱의 합, 곧 [[parseval-examples|파스발 정리(푸리에 급수)의 예]]의 급수의 꼬리입니다.

계단함수의 계수는 $1/n$ 꼴이어서 꼬리가 $\sum_{j > m} 1/(2j - 1)^2$이고, 이것은 대략 $1/(4m)$입니다. 연속인 절댓값 함수의 계수는 $1/n^2$ 꼴이어서 꼬리가 $\sum_{j > m} 1/(2j - 1)^4$이고, 이것은 대략 $1/(48m^3)$입니다. 차수가 커질수록 점프가 있는 함수 쪽이 평균으로 훨씬 멀리 남습니다. 꼬리를 위아래에서 누르는 데는 $1/(2j - 1)^2$을 이웃한 홀수의 곱 $(2j - 3)(2j - 1)$과 $(2j - 1)(2j + 1)$로 바꾸어 망원 합을 만드는 방법을 씁니다.

## 증명

:::idea
피타고라스 식으로 $\|f(x) - s_N(f; x)\|_2^2 = \|f\|_2^2 - |\hat{f}(0)|^2 - \sum_{k=1}^{N} t_k(f)$이고, 파스발 정리(푸리에 급수)의 예의 등식에서 꼬리가 남는다. 꼬리는 $\frac{1}{(2j - 1)(2j + 1)} \le \frac{1}{(2j - 1)^2} \le \frac{1}{(2j - 3)(2j - 1)}$과 망원 합으로 누른다.
:::

:::proof
"기본 (n)"은 [[fourier-coefficients-of-basic-functions]], "최선 근사 (n)"은 [[best-approximation-by-fourier-partial-sums]], "베셀 (n)"은 [[bessel-inequality|베셀 부등식(푸리에 계수)]], "베셀 예 (n)"은 [[bessel-inequality-examples|베셀 부등식(푸리에 계수)의 예]], "파스발 예 (n)"은 [[parseval-examples|파스발 정리(푸리에 급수)의 예]], "급수 (n)"은 [[sum-of-a-series]], "순서 (n)"은 [[order-properties-of-reals]]의 번호이다. 자연수 $j$에서 $2j - 1 \ge 1 > 0$이다.

**(1) 위쪽 어림.** 정수 $j \ge m + 1$이면 $j \ge 2$이므로 $2j - 3 \ge 1$이고 $0 < 2j - 3 < 2j - 1$이다. 순서 (4)의 (i)과 (6)의 (ii)에 의해 $(2j - 3)(2j - 1) < (2j - 1)^2$이고 $\frac{1}{(2j - 1)^2} < \frac{1}{(2j - 3)(2j - 1)}$이다. 또
$$
\begin{aligned}
&\frac{1}{(2j - 3)(2j - 1)} \\
&\quad = \frac{1}{2}\Bigl(\frac{1}{2j - 3} - \frac{1}{2j - 1}\Bigr)
\end{aligned}
$$
이다([[real-number-arithmetic]]). $m + 1 \le j$에서 정해진 항 $e_j = \frac{1}{2j - 3} - \frac{1}{2j - 1}$의 급수를 보자. 자연수 $i$에서 $x_i = -\frac{1}{2i - 1}$로 두면 $e_j = x_j - x_{j-1}$이고($j \ge 2$), [[telescoping-sum]]의 (3)에 의해 $K \ge m$인 정수 $K$에서 $\sum_{i=m}^{K-1} (x_{i+1} - x_i) = x_K - x_m$이다. [[splitting-and-shifting-finite-sums]]의 (2)로 첨자를 하나 옮기면
$$
\begin{aligned}
\sum_{j=m+1}^{K} e_j &= x_K - x_m \\
&= \frac{1}{2m - 1} - \frac{1}{2K - 1}
\end{aligned}
$$
이다. 급수 (1)에 의해 이 급수의 $k$번째 부분합은 $K = k + m$일 때의 값이다. $0 < \frac{1}{2k + 2m - 1} \le \frac{1}{k}$이고 [[basic-limits]]의 (2)에 의해 $1/k$는 $0$으로 가므로, [[comparison-with-null-sequence]]의 (3)에 의해 $\frac{1}{2k + 2m - 1}$은 $0$으로 가고, [[limit-of-sum-and-product]]의 (5)에 의해 부분합은 $\frac{1}{2m - 1}$로 간다. 곧 $(e_j)$의 급수는 수렴하고 그 합은 $\frac{1}{2m - 1}$이다. [[linearity-of-series]]의 (2)로 $\frac{1}{2}$배를 하고 급수 (4)의 (iii)을 쓰면
$$
\sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^2} \le \frac{1}{2(2m - 1)}
$$
이다.

**(1) 아래쪽 어림.** 같은 방법으로 $j \ge m + 1$에서 $0 < 2j - 1 < 2j + 1$이므로 $\frac{1}{(2j - 1)(2j + 1)} < \frac{1}{(2j - 1)^2}$이고, $\frac{1}{(2j - 1)(2j + 1)} = \frac{1}{2}\bigl(\frac{1}{2j - 1} - \frac{1}{2j + 1}\bigr)$이다. $d_j = x_{j+1} - x_j = \frac{1}{2j - 1} - \frac{1}{2j + 1}$로 두면 telescoping-sum 의 (3)에 의해 $\sum_{j=m+1}^{K} d_j = x_{K+1} - x_{m+1} = \frac{1}{2m + 1} - \frac{1}{2K + 1}$이고, 위와 같이 $(d_j)$의 급수는 수렴하고 그 합은 $\frac{1}{2m + 1}$이다. 급수 (4)의 (iii)을 $\frac{1}{2}d_j$와 $\frac{1}{(2j - 1)^2}$에 쓰면 $\frac{1}{2(2m + 1)} \le \sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^2}$이다.

**(1) 네제곱.** $j \ge m + 1$이면 $2j - 1 \ge 2m + 1 > 0$이므로 순서 (7)의 (ii)에 의해 $(2m + 1)^2 \le (2j - 1)^2$이고, 순서 (6)의 (ii)(같으면 그대로)와 (4)의 (iii)에 의해
$$
\frac{1}{(2j - 1)^4} \le \frac{1}{(2m + 1)^2} \cdot \frac{1}{(2j - 1)^2}
$$
이다. 급수 (4)의 (iii)과 linearity-of-series 의 (2), 위쪽 어림에 의해 $\sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^4} \le \frac{1}{(2m + 1)^2} \cdot \frac{1}{2(2m - 1)}$이다. 아래쪽은 급수 (4)의 (ii)를 $k = m + 1$에 쓴 것이다. 항이 모두 양수이므로 첫 항 $\frac{1}{(2m + 1)^4}$은 합 이하이다.

**(2)** 함수 $f$와 자연수 $k$에 대하여 $t_k(f) = |\hat{f}(k)|^2 + |\hat{f}(-k)|^2$으로 쓰자. 최선 근사 (2)와 베셀 (2)에 의해, $0$ 이상인 정수 $N$에서
$$
\begin{aligned}
&\|f(x) - s_N(f; x)\|_2^2 \\
&\quad = \|f\|_2^2 - |\hat{f}(0)|^2 - \sum_{k=1}^{N} t_k(f)
\end{aligned}
$$
이다. $N = 0$이면 마지막 합은 빈 합이다.

$f = h$이면 베셀 예 (1)에 의해 $\|h\|_2 = 1$이고 기본 (2)에 의해 $\hat{h}(0) = 0$이므로, $N = 0$에서 $\|h(x) - s_0(h; x)\|_2^2 = 1$이고 반노름은 $1$이다. 기본 (2)와 (6)에 의해 홀수 $k$에서 $t_k(h) = 8/(\pi^2k^2)$이고 짝수 $k$에서 $t_k(h) = 0$이다. 첨자열 $p_j = 2j$로 $(t_k(h))$의 항을 묶은 수열은 $y_j = 8/(\pi^2(2j - 1)^2)$이고, [[grouping-terms-of-a-series|급수의 항 묶기]]의 (1)에 의해
$$
\sum_{k=1}^{2m} t_k(h) = \frac{8}{\pi^2}\sum_{j=1}^{m} \frac{1}{(2j - 1)^2}
$$
이다. $t_{2m}(h) = 0$이므로 $\sum_{k=1}^{2m-1} t_k(h)$도 같은 값이다. 파스발 예 (1)과 급수 (2)에 의해 $\frac{\pi^2}{8} = \sum_{j=1}^{m} \frac{1}{(2j - 1)^2} + \sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^2}$이므로, $N = 2m - 1$과 $N = 2m$에서
$$
\begin{aligned}
&\|h(x) - s_N(h; x)\|_2^2 \\
&\quad = \frac{8}{\pi^2}\Bigl(\frac{\pi^2}{8} - \sum_{j=1}^{m} \frac{1}{(2j - 1)^2}\Bigr) \\
&\quad = \frac{8}{\pi^2}\sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^2}
\end{aligned}
$$
이다. 부등식은 (1)의 첫 어림에 $\frac{8}{\pi^2} > 0$을 곱한 것이다(순서 (4)의 (iii)).

**(3)** $f = g$이면 베셀 예 (2)에 의해 $\|g\|_2^2 = \pi^2/3$이고 기본 (3)에 의해 $\hat{g}(0) = \pi/2$이므로, $\|g(x) - s_0(g; x)\|_2^2 = \pi^2/3 - \pi^2/4 = \pi^2/12$이다. 기본 (3)과 (6)에 의해 홀수 $k$에서 $t_k(g) = 8/(\pi^2k^4)$이고 짝수 $k$에서 $t_k(g) = 0$이다. (2)와 같이 $N = 2m - 1$과 $N = 2m$에서 $\sum_{k=1}^{N} t_k(g) = \frac{8}{\pi^2}\sum_{j=1}^{m} \frac{1}{(2j - 1)^4}$이고, 파스발 예 (3)과 급수 (2)에 의해
$$
\begin{aligned}
&\|g(x) - s_N(g; x)\|_2^2 \\
&\quad = \frac{\pi^2}{12} - \frac{8}{\pi^2}\sum_{j=1}^{m} \frac{1}{(2j - 1)^4} \\
&\quad = \frac{8}{\pi^2}\Bigl(\frac{\pi^4}{96} - \sum_{j=1}^{m} \frac{1}{(2j - 1)^4}\Bigr) \\
&\quad = \frac{8}{\pi^2}\sum_{j=m+1}^{\infty} \frac{1}{(2j - 1)^4}
\end{aligned}
$$
이다. 부등식은 (1)의 둘째 어림에 $\frac{8}{\pi^2}$을 곱한 것이다.
:::

## 예시와 반례

:::example[m = 1 일 때의 값]
$m = 1$이면 $N = 1$과 $N = 2$에서, 꼬리는 전체 합에서 첫 항 $1$을 뺀 것이므로
$$
\begin{aligned}
&\|h(x) - s_1(h; x)\|_2^2 \\
&\quad = 1 - \frac{8}{\pi^2} \approx 0.1894, \\
&\|g(x) - s_1(g; x)\|_2^2 \\
&\quad = \frac{\pi^2}{12} - \frac{8}{\pi^2} \approx 0.0119
\end{aligned}
$$
입니다. (2)의 범위는 $4/(3\pi^2) \approx 0.1351$부터 $4/\pi^2 \approx 0.4053$까지이고, (3)의 범위는 $8/(81\pi^2) \approx 0.0100$부터 $4/(9\pi^2) \approx 0.0450$까지여서 두 값이 그 안에 있습니다. $N = 0$일 때의 값 $1$과 $\pi^2/12 \approx 0.8225$에 비하면, 첫 부분합 하나로 $g$의 거리의 제곱은 약 $70$분의 $1$로, $h$의 것은 약 $5$분의 $1$로 줄었습니다.
:::

:::counterexample[N 이 커져도 거리가 그대로인 경우]
[[best-approximation-by-fourier-partial-sums|부분합의 최선 근사]]의 (4)는 $N$이 커질 때 $\|f(x) - s_N(f; x)\|_2$가 커지지 않는다고만 말합니다. (2)에 의해 $\|h(x) - s_{2m-1}(h; x)\|_2 = \|h(x) - s_{2m}(h; x)\|_2$이므로, $N$이 하나 커질 때마다 거리가 줄어드는 것은 아닙니다. 짝수 번째 계수 $\hat{h}(\pm 2m)$이 $0$이어서 $s_{2m}(h; x) = s_{2m-1}(h; x)$이기 때문입니다.
:::

## 확인 질문

:::check[‖h(x) − s_N(h; x)‖₂ 가 0.1 보다 작아지는 가장 작은 N 은 어디쯤인가?]
반노름이 $0.1$보다 작은 것은 그 제곱이 $0.01$보다 작은 것과 같습니다. (2)의 아래쪽 어림에 의해 $4/(\pi^2(2m + 1)) < 0.01$이어야 하므로 $2m + 1 > 400/\pi^2 \approx 40.5$, 곧 $m \ge 20$이어야 합니다. 위쪽 어림에 의해 $4/(\pi^2(2m - 1)) < 0.01$이면 충분하므로 $2m - 1 > 40.5$, 곧 $m \ge 21$이면 됩니다. 그래서 그런 $N$ 가운데 가장 작은 것은 $2 \cdot 20 - 1 = 39$ 이상 $2 \cdot 21 - 1 = 41$ 이하입니다.
:::

:::check[(3)의 위쪽 어림에서 (2m + 1)² 으로 나누는 것은 어디서 오는가?]
꼬리의 항 $1/(2j - 1)^4$을 $1/(2j - 1)^2$과 $1/(2j - 1)^2$의 곱으로 보고, 앞의 것을 꼬리에서 가장 큰 값 $1/(2m + 1)^2$로 바꾼 것입니다. 그러면 네제곱의 꼬리가 제곱의 꼬리를 $(2m + 1)^2$으로 나눈 것 이하가 되어, (1)의 첫 어림을 다시 쓸 수 있습니다.
:::
