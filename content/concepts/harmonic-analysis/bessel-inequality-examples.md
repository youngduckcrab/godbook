---
title: 베셀 부등식(푸리에 계수)의 예
title_en: Examples of Bessel's Inequality for Fourier Coefficients
aliases: ["1/n² 의 합의 어림", "홀수의 역수의 제곱의 합의 어림", "홀수의 역수의 네제곱의 합의 어림", examples of Bessel's inequality for Fourier series]
kind: proposition
field: harmonic-analysis
msc: ["42A16", "40A05"]
level: undergrad
summary: "기본 함수의 푸리에 계수에 베셀 부등식(푸리에 계수)을 쓰면 급수의 합의 위쪽 어림이 나온다. 계단함수에서 Σ 1/(2j − 1)² ≤ π²/8, 절댓값 함수에서 Σ 1/(2j − 1)⁴ ≤ π⁴/96, 톱니 모양 함수에서 Σ 1/k² ≤ π²/6 이다."
requires: [order-properties-of-reals, power-of-a-real-number, sequence, series-and-partial-sums, sum-of-a-series, linearity-of-series, grouping-terms-of-a-series, complex-number, complex-field, modulus-of-complex-number, fourier-coefficients, fourier-coefficients-of-basic-functions, integral-inner-product, bessel-inequality]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 과 그 뒤 문단 (pp.194–195); 11.8.7소절 Exercises, Exercise 11.8.8 (p.206)"
    checked: original
    note: "출처의 Exercise 11.8.8(p.206)은 0 < x < 2π 에서 f(x) = x 인 2π-주기함수에 파스발 정리를 써서 Σ_{n=1}^∞ 1/n² = π²/6 을 구하게 한다. (3)은 같은 꼴의 함수(톱니 모양 함수 r 은 −π < x < π 에서 r(x) = f(x + π) − π 이다)에 베셀 부등식을 써서 그 등식의 한쪽인 Σ 1/k² ≤ π²/6 을 얻는다. 출처의 Example 11.8.3(p.194)과 그 뒤 문단(p.195)은 계단함수 h 와 g(x) = |x| 의 주기적 연장의 계수를 구하고, 두 함수 모두 (ĝ(0) 을 빼면) 짝수 번째 계수가 0 이라고 적는다. (1)과 (2)는 이 계수를 쓴다."
  - ref: lebl-diffyqs
    loc: "4.2절 The trigonometric series, Example 4.2.4 (pp.203–204); 4.3절 More on the Fourier series, 4.3.4소절 Rates of convergence and smoothness (pp.213–214); 4.3.5소절 Exercises, Exercise 4.3.10 (p.216)"
    checked: original
    note: "출처의 Example 4.2.4(pp.203–204)는 −π < t ≤ 0 에서 0, 0 < t ≤ π 에서 π 인 함수를 주기적으로 늘인 square wave 의 푸리에 급수 π/2 + Σ_{k≥1} (2/(2k − 1)) sin((2k − 1)t) 를 구한다. (1)의 계단함수 h 는 π 의 정수배를 빼면 이 함수에서 π/2 를 빼고 2/π 를 곱한 것이어서, 0 이 아닌 짝수 번째 계수가 0 인 것이 같다. 4.3.4소절(pp.213–214)은 연속이지만 미분가능하지 않으면 계수가 1/n² 처럼, 불연속점이 있으면 대략 1/n 처럼 0 으로 간다고 적는다. (1)의 h 와 (3)의 r 의 계수는 1/n 꼴이고 (2)의 절댓값 함수의 계수는 1/n² 꼴이다. Exercise 4.3.10(p.216)은 (−1, 1] 위의 t² 을 늘인 함수의 푸리에 급수로 Σ 1/n² 을 구하게 한다. (3)이 같은 합을 어림한다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 베셀 부등식의 예 셋(π²/8, π⁴/96, π²/6)을 다시 계산하고 11.8절 연습문제에서 부정 주장을 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
계단함수 $h$, 절댓값 함수 $g$, 톱니 모양 함수 $r$, 제곱 함수 $q$와 그 계수는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)–(5)의 것이다. 푸리에 계수와 실수 꼴 계수는 [[fourier-coefficients|푸리에 계수]], L² 반노름은 [[integral-inner-product|적분 내적]]의 것이다. 실수열의 급수와 그 수렴, 합 $\sum_{j=1}^{\infty}$는 [[series-and-partial-sums]], [[sum-of-a-series]]의 것이고, 정수 지수의 거듭제곱은 [[power-of-a-real-number]]의 것이다. 다음이 성립한다.

1. (계단함수) $\|h\|_2 = 1$이다. $j$번째 항이 $1/(2j - 1)^2$인 수열의 급수는 수렴하고
   $$
   \sum_{j=1}^{\infty} \frac{1}{(2j - 1)^2} \le \frac{\pi^2}{8}
   $$
   이다.
2. (절댓값 함수) $\|g\|_2^2 = \pi^2/3$이다. $j$번째 항이 $1/(2j - 1)^4$인 수열의 급수는 수렴하고
   $$
   \sum_{j=1}^{\infty} \frac{1}{(2j - 1)^4} \le \frac{\pi^4}{96}
   $$
   이다.
3. (톱니 모양 함수) $\|r\|_2^2 = \pi^2/3$이다. $k$번째 항이 $1/k^2$인 수열의 급수는 수렴하고
   $$
   \sum_{k=1}^{\infty} \frac{1}{k^2} \le \frac{\pi^2}{6}
   $$
   이다.
:::

:::english
The step function $h$, the absolute value function $g$, the sawtooth function $r$, the square function $q$ and their coefficients are those of items (2)–(5) of the entry on Fourier coefficients of basic functions. Fourier coefficients and real-form coefficients are those of the entry on Fourier coefficients, and the L² seminorm is that of the entry on the integral inner product. Series of real sequences, their convergence and the sum $\sum_{j=1}^{\infty}$ are those of the entries on series and partial sums and sums of series, and powers with integer exponents are those of the entry on powers of real numbers. The following hold.

1. (Step function) $\|h\|_2 = 1$. The series of the sequence whose $j$th term is $1/(2j - 1)^2$ converges, and
   $$
   \sum_{j=1}^{\infty} \frac{1}{(2j - 1)^2} \le \frac{\pi^2}{8}.
   $$
2. (Absolute value function) $\|g\|_2^2 = \pi^2/3$. The series of the sequence whose $j$th term is $1/(2j - 1)^4$ converges, and
   $$
   \sum_{j=1}^{\infty} \frac{1}{(2j - 1)^4} \le \frac{\pi^4}{96}.
   $$
3. (Sawtooth function) $\|r\|_2^2 = \pi^2/3$. The series of the sequence whose $k$th term is $1/k^2$ converges, and
   $$
   \sum_{k=1}^{\infty} \frac{1}{k^2} \le \frac{\pi^2}{6}.
   $$
:::

## 직관

[[bessel-inequality|푸리에 계수의 베셀 부등식]]은 계수의 제곱의 합을 함수의 L² 반노름의 제곱으로 위에서 누릅니다. 계수를 알고 반노름을 계산할 수 있는 함수에서는, 이것이 곧 수치 급수의 합의 위쪽 어림이 됩니다. 계단함수와 톱니 모양 함수의 계수는 $1/n$ 꼴이어서 제곱하면 $1/n^2$ 꼴의 급수가 나오고, 절댓값 함수의 계수는 $1/n^2$ 꼴이어서 $1/n^4$ 꼴의 급수가 나옵니다. 계단함수와 절댓값 함수는 $0$이 아닌 짝수 번째 계수가 $0$이므로 홀수의 거듭제곱만 남습니다.

베셀 부등식은 부등식이므로 여기서 얻는 것은 위쪽 어림뿐입니다. 예를 들어 (3)의 $\pi^2/6 \approx 1.645$는 처음 몇 항의 합 $1 + 1/4 + 1/9 \approx 1.361$보다 크고, 이 항목만으로는 어림이 얼마나 정확한지 알 수 없습니다.

## 증명

:::idea
세 함수의 L² 반노름의 제곱은 $|h|^2 = 1$이거나, $[-\pi, \pi]$에서 (유한 개의 점을 빼면) $|g|^2$, $|r|^2$이 $x^2$이어서 $\hat{q}(0) = \pi^2/3$으로 계산됩니다. 그다음 [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 (2)에 계수를 넣고, 짝수 번째 항이 $0$인 급수는 두 항씩 묶어 홀수 번째 항만의 급수로 바꿉니다.
:::

:::hint
값이 $0$인 항을 끼워 넣거나 빼도 급수의 합은 바뀌지 않습니다. 이것을 [[grouping-terms-of-a-series|급수의 항 묶기]]의 (2)로 정확히 적습니다.
:::

:::proof
"기본 (n)"은 [[fourier-coefficients-of-basic-functions]], "베셀 (n)"은 [[bessel-inequality|베셀 부등식(푸리에 계수)]], "내적 (n)"은 [[integral-inner-product]], "계수 (n)"은 [[fourier-coefficients]]의 번호이다. 함수 $f$와 자연수 $k$에 대하여 $t_k(f) = |\hat{f}(k)|^2 + |\hat{f}(-k)|^2$으로 쓴다.

**반노름.** 모든 $x$에서 $|h(x)| = 1$이므로 내적 (3)에 의해 $x$에서의 값이 $|h(x)|$인 함수, 곧 값이 $1$인 상수함수의 반노름이 $\|h\|_2$이고 그것은 $|1| = 1$이다.

$[-\pi, \pi]$의 모든 $x$에서 $g(x) = |x|$이고 $q(x) = x^2$이므로(기본 (3), (5)), [[modulus-of-complex-number]]의 (2)와 (5)에 의해 $g(x)\overline{g(x)} = |x|\,|x| = x^2 = q(x)$이다. 또 $-\pi < x < \pi$에서 $r(x) = x$이므로 같은 이유로 $r(x)\overline{r(x)} = q(x)$이고, 이 등식은 $x = \pm\pi$에서만 성립하지 않을 수 있다. 내적 (1)과 계수 (7)의 (i)에 의해
$$
\begin{aligned}
\|g\|_2^2 &= \frac{1}{2\pi}\int_{-\pi}^{\pi} g\overline{g} = \frac{1}{2\pi}\int_{-\pi}^{\pi} q \\
&= \hat{q}(0) = \frac{\pi^2}{3}
\end{aligned}
$$
이고(정의에서 $\exp(-i0x) = 1$), 같은 계산으로 $\|r\|_2^2 = \pi^2/3$이다.

**1의 증명.** 기본 (2)와 (6)에 의해 $\hat{h}(0) = 0$이고, 홀수 $k$에서 $|\hat{h}(\pm k)| = 2/(\pi k)$, $0$이 아닌 짝수 $k$에서 $\hat{h}(\pm k) = 0$이다. 그래서 $k$가 홀수이면 $t_k(h) = 8/(\pi^2k^2)$이고 짝수이면 $0$이다. 베셀 (2)에 의해 $(t_k(h))$의 급수는 수렴하고 합 $S_h$가 $\|h\|_2^2 - |\hat{h}(0)|^2 = 1$ 이하이다.

첨자열 $p_j = 2j$로 $(t_k(h))$의 항을 묶은 수열 $(y_j)$는 $y_j = t_{2j-1}(h) + t_{2j}(h) = 8/(\pi^2(2j - 1)^2)$이다. [[grouping-terms-of-a-series|급수의 항 묶기]]의 (2)에 의해 $(y_j)$의 급수는 수렴하고 합이 $S_h$이다. [[linearity-of-series]]의 (2)를 $\pi^2/8$에 쓰면 $j$번째 항이 $1/(2j - 1)^2$인 수열의 급수가 수렴하고 그 합은 $(\pi^2/8)S_h \le \pi^2/8$이다.

**2의 증명.** 기본 (3)과 (6)에 의해 $\hat{g}(0) = \pi/2$이고, 홀수 $k$에서 $|\hat{g}(\pm k)| = 2/(\pi k^2)$, $0$이 아닌 짝수 $k$에서 $\hat{g}(\pm k) = 0$이다. 그래서 $k$가 홀수이면 $t_k(g) = 8/(\pi^2k^4)$이고 짝수이면 $0$이다. 베셀 (2)에 의해 $(t_k(g))$의 급수는 수렴하고 그 합 $S_g$는
$$
\|g\|_2^2 - |\hat{g}(0)|^2 = \frac{\pi^2}{3} - \frac{\pi^2}{4} = \frac{\pi^2}{12}
$$
이하이다. 1의 증명과 같이 $p_j = 2j$로 묶으면 $y_j = 8/(\pi^2(2j - 1)^4)$이고, $j$번째 항이 $1/(2j - 1)^4$인 수열의 급수는 수렴하며 그 합은 $(\pi^2/8)S_g \le (\pi^2/8)(\pi^2/12) = \pi^4/96$이다.

**3의 증명.** 기본 (4)와 (6)에 의해 $\hat{r}(0) = 0$이고 자연수 $k$에서 $|\hat{r}(\pm k)| = 1/k$이므로 $t_k(r) = 2/k^2$이다. 베셀 (2)에 의해 $(t_k(r))$의 급수는 수렴하고 그 합은 $\|r\|_2^2 - 0 = \pi^2/3$ 이하이다. [[linearity-of-series]]의 (2)를 $1/2$에 쓰면 $1/k^2$의 급수가 수렴하고 그 합은 $\pi^2/6$ 이하이다. $\blacksquare$
:::

## 예시와 반례

:::example[실수 꼴로 본 톱니 모양 함수]
(3)을 [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 (4)로도 얻을 수 있습니다. [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (4)에 의해 $a_n(r) = 0$이고 양의 정수 $k$에서 $b_k(r) = 2(-1)^{k+1}/k$이므로, 같은 항목의 (1)의 (iii)의 $|(-1)^n| = 1$로 $|a_k(r)|^2 + |b_k(r)|^2 = 4/k^2$입니다. (4)는
$$
0 + \frac{1}{2}\sum_{k=1}^{\infty} \frac{4}{k^2} \le \|r\|_2^2 = \frac{\pi^2}{3}
$$
이고, 양변을 $2$로 나누면 (3)입니다.
:::

## 확인 질문

:::check[(1)의 어림에서 첫 두 항의 합과 비교하면?]
$1 + 1/9 = 10/9 \approx 1.111$이고 $\pi^2/8 \approx 1.234$입니다. 항이 모두 양수이므로 부분합은 합 이하이고, (1)과 맞습니다.
:::

:::check[값이 $c$인 상수함수에 베셀 부등식(푸리에 계수)의 (2)를 쓰면 무엇이 나오는가?]
계수는 $n = 0$에서 $c$, 그 밖에서 $0$이고([[fourier-coefficients|푸리에 계수]]의 (6)) L² 반노름은 $|c|$입니다([[integral-inner-product|적분 내적]]의 (3)). 그래서 (2)의 급수는 항이 모두 $0$이고, 부등식은 $|c|^2 + 0 \le |c|^2$, 곧 등호입니다.
:::
