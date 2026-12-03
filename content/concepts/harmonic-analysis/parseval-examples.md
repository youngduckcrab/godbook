---
title: 파스발 정리(푸리에 급수)의 예
title_en: Examples of Parseval's Theorem for Fourier Series
aliases: ["1/n² 의 합", "1/n⁴ 의 합", "홀수의 역수의 제곱의 합", "홀수의 역수의 네제곱의 합", "바젤 문제", Basel problem, examples of Parseval's theorem for Fourier series]
kind: proposition
field: harmonic-analysis
msc: ["42A16", "40A05"]
level: undergrad
summary: "기본 함수의 푸리에 계수에 파스발 정리(푸리에 급수)를 쓰면 급수의 합이 정확히 나온다. 계단함수에서 Σ 1/(2j − 1)² = π²/8, 톱니 모양 함수에서 Σ 1/k² = π²/6, 절댓값 함수에서 Σ 1/(2j − 1)⁴ = π⁴/96, 제곱 함수에서 Σ 1/k⁴ = π⁴/90 이다."
requires: [real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sequence, series-and-partial-sums, sum-of-a-series, linearity-of-series, grouping-terms-of-a-series, antiderivative-and-integral-of-power, complex-number, complex-field, modulus-of-complex-number, fourier-coefficients, fourier-coefficients-of-basic-functions, integral-inner-product, bessel-inequality-examples, parseval-theorem]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.6소절 Parseval's theorem, Theorem 11.8.13 (p.204); 11.8.7소절 Exercises, Exercise 11.8.8 (p.206); 11.8.2소절 Fourier series, Example 11.8.3 (pp.194–195)"
    checked: original
    note: "Exercise 11.8.8 (p.206)은 0 < x < 2π 에서 f(x) = x 인 2π-주기함수에 파스발 정리를 써서 Σ_{n=1}^∞ 1/n² = π²/6 을 구하게 한다. (2)는 같은 꼴의 함수(톱니 모양 함수 r 은 −π < x < π 에서 r(x) = f(x + π) − π 이다)에 Theorem 11.8.13 (p.204)의 마지막 등식 ‖f‖₂² = Σ|c_n|² 을 써서 같은 합을 얻는다. (1)의 h 와 (3)의 g 는 Example 11.8.3(pp.194–195)이 계수를 구하는 두 함수이다(h 는 π 의 홀수배에서만 다르다)."
  - ref: lebl-diffyqs
    loc: "4.2.4소절 Exercises, Exercise 4.2.4, Exercise 4.2.6, Exercise 4.2.8 (p.206); 4.2.3소절 The trigonometric series, Example 4.2.3 (pp.201–202); 4.3.5소절 Exercises, Exercise 4.3.10 (p.216)"
    checked: original
    note: "Exercise 4.3.10 (p.216)은 −1 < t ≤ 1 에서 t² 인 함수를 주기적으로 늘여 푸리에 급수를 구하고, t = 0 을 넣어 Σ (−1)ⁿ/n² 을 구한 뒤 Σ 1/n² 을 구하게 한다. (2)와 같은 합을 푸리에 급수의 한 점에서의 값으로 구하는 것이고, 이 항목은 반노름의 등식으로 구한다. Exercise 4.2.4 와 Exercise 4.2.8 (p.206)은 [−π, π] 에서 |t| 와 t² 인 함수를 주기적으로 늘여 푸리에 급수를 구하게 한다. 이 두 함수가 (3)과 (4)가 쓰는 g 와 q 이다. Exercise 4.2.6(p.206)의 (−π, 0] 에서 −1, (0, π] 에서 1 인 함수는 (1)의 h 와 π 의 정수배에서만 다르고, Example 4.2.3(pp.201–202)의 톱니파는 (2)의 r 과 π 의 홀수배에서만 다르다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 ‖q‖₂² = π⁴/5 와 Σ1/k⁴ = π⁴/90 을 파스발 등식으로 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
계단함수 $h$, 절댓값 함수 $g$, 톱니 모양 함수 $r$, 제곱 함수 $q$와 그 계수는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (2)–(5)의 것이다. L² 반노름은 [[integral-inner-product|적분 내적]]의 것이다. 실수열의 급수와 그 수렴, 합 $\sum_{j=1}^{\infty}$는 [[series-and-partial-sums]], [[sum-of-a-series]]의 것이고, 정수 지수의 거듭제곱은 [[power-of-a-real-number]]의 것이다. 다음이 성립한다.

1. (계단함수) $j$번째 항이 $1/(2j - 1)^2$인 수열의 급수는 수렴하고
   $$
   \sum_{j=1}^{\infty} \frac{1}{(2j - 1)^2} = \frac{\pi^2}{8}
   $$
   이다.
2. (톱니 모양 함수) $k$번째 항이 $1/k^2$인 수열의 급수는 수렴하고
   $$
   \sum_{k=1}^{\infty} \frac{1}{k^2} = \frac{\pi^2}{6}
   $$
   이다.
3. (절댓값 함수) $j$번째 항이 $1/(2j - 1)^4$인 수열의 급수는 수렴하고
   $$
   \sum_{j=1}^{\infty} \frac{1}{(2j - 1)^4} = \frac{\pi^4}{96}
   $$
   이다.
4. (제곱 함수) $\|q\|_2^2 = \pi^4/5$이다. $k$번째 항이 $1/k^4$인 수열의 급수는 수렴하고
   $$
   \sum_{k=1}^{\infty} \frac{1}{k^4} = \frac{\pi^4}{90}
   $$
   이다.
:::

:::english
The step function $h$, the absolute value function $g$, the sawtooth function $r$, the square function $q$ and their coefficients are those of (2)–(5) of the entry on Fourier coefficients of basic functions. The L² seminorm is that of the entry on the integral inner product. Series of real sequences, their convergence and sums $\sum_{j=1}^{\infty}$ are those of the entries on series and partial sums and on sums of series, and integer powers are those of the entry on powers of a real number. The following hold.

1. (Step function) The series of the sequence whose $j$-th term is $1/(2j - 1)^2$ converges and
   $$
   \sum_{j=1}^{\infty} \frac{1}{(2j - 1)^2} = \frac{\pi^2}{8}.
   $$
2. (Sawtooth function) The series of the sequence whose $k$-th term is $1/k^2$ converges and
   $$
   \sum_{k=1}^{\infty} \frac{1}{k^2} = \frac{\pi^2}{6}.
   $$
3. (Absolute value function) The series of the sequence whose $j$-th term is $1/(2j - 1)^4$ converges and
   $$
   \sum_{j=1}^{\infty} \frac{1}{(2j - 1)^4} = \frac{\pi^4}{96}.
   $$
4. (Square function) $\|q\|_2^2 = \pi^4/5$. The series of the sequence whose $k$-th term is $1/k^4$ converges and
   $$
   \sum_{k=1}^{\infty} \frac{1}{k^4} = \frac{\pi^4}{90}.
   $$
:::

## 직관

[[bessel-inequality-examples|베셀 부등식(푸리에 계수)의 예]]에서는 같은 계산으로 이 합들의 위쪽 어림만 얻었습니다. [[parseval-theorem|파스발 정리(푸리에 급수)]]는 베셀 부등식이 등식이라고 말하므로, 같은 계산이 그대로 등식이 됩니다. 함수 하나마다 할 일은 두 가지입니다. $\|f\|_2^2$을 적분으로 계산하고, 계수의 절댓값 제곱을 $k$와 $-k$끼리 묶어 적는 것입니다.

계단함수와 절댓값 함수는 $0$이 아닌 짝수 번째 계수가 $0$이어서 홀수 번째 항만 남고, 톱니 모양 함수와 제곱 함수는 번호가 $0$이 아닌 계수가 모두 $0$이 아니어서 모든 $k$의 합이 나옵니다. 계수가 $1/k$ 꼴이면 제곱의 합 $\sum 1/k^2$이, $1/k^2$ 꼴이면 $\sum 1/k^4$이 나옵니다.

## 증명

:::idea
파스발 정리(푸리에 급수)의 (1)에 의해 $t_k(f) = |\hat{f}(k)|^2 + |\hat{f}(-k)|^2$의 급수의 합은 $\|f\|_2^2 - |\hat{f}(0)|^2$이다. 기본 함수의 계수로 $t_k$를 적고, 짝수 번째 항이 $0$이면 둘씩 묶은 뒤 상수배를 옮긴다.
:::

:::proof
"기본 (n)"은 [[fourier-coefficients-of-basic-functions]], "파스발 (n)"은 [[parseval-theorem|파스발 정리(푸리에 급수)]], "베셀 예 (n)"은 [[bessel-inequality-examples|베셀 부등식(푸리에 계수)의 예]], "내적 (n)"은 [[integral-inner-product]]의 번호이다. 적분가능한 $2\pi$-주기함수 $f$와 자연수 $k$에 대하여 $t_k(f) = |\hat{f}(k)|^2 + |\hat{f}(-k)|^2$으로 쓰고, 파스발 (1)에 의해 $(t_k(f))$의 급수는 수렴하며 그 합은 $\|f\|_2^2 - |\hat{f}(0)|^2$이다. 아래에서 $|z|^2$은 [[modulus-of-complex-number]]의 (2)와 (5)로 계산한다.

**묶기.** 짝수 번째 항이 모두 $0$인 수열 $(x_n)$의 급수가 수렴하면, 첨자열 $p_j = 2j$로 항을 묶은 수열은 $y_j = x_{2j-1} + x_{2j} = x_{2j-1}$이므로, [[grouping-terms-of-a-series|급수의 항 묶기]]의 (2)에 의해 $j$번째 항이 $x_{2j-1}$인 수열의 급수는 수렴하고 그 합은 $(x_n)$의 급수의 합과 같다.

**(1)** 기본 (2)와 (6)에 의해 $\hat{h}(0) = 0$이고, 홀수 $k$에서 $|\hat{h}(\pm k)| = 2/(\pi k)$, $0$이 아닌 짝수 $k$에서 $\hat{h}(\pm k) = 0$이다. 그래서 $k$가 홀수이면 $t_k(h) = 8/(\pi^2 k^2)$이고 짝수이면 $0$이다. 베셀 예 (1)에 의해 $\|h\|_2 = 1$이므로 $(t_k(h))$의 급수의 합은 $1 - 0 = 1$이다. 묶기에 의해 $j$번째 항이 $8/(\pi^2(2j - 1)^2)$인 수열의 급수는 수렴하고 그 합은 $1$이다. [[linearity-of-series]]의 (2)를 $\pi^2/8$에 쓰면 $j$번째 항이 $1/(2j - 1)^2$인 수열의 급수는 수렴하고 그 합은 $\pi^2/8$이다.

**(2)** 기본 (4)와 (6)에 의해 $\hat{r}(0) = 0$이고 자연수 $k$에서 $|\hat{r}(\pm k)| = 1/k$이므로 $t_k(r) = 2/k^2$이다. 베셀 예 (3)에 의해 $\|r\|_2^2 = \pi^2/3$이므로 $(t_k(r))$의 급수의 합은 $\pi^2/3$이다. linearity-of-series 의 (2)를 $1/2$에 쓰면 $1/k^2$의 급수는 수렴하고 그 합은 $\pi^2/6$이다.

**(3)** 기본 (3)과 (6)에 의해 $\hat{g}(0) = \pi/2$이고, 홀수 $k$에서 $|\hat{g}(\pm k)| = 2/(\pi k^2)$, $0$이 아닌 짝수 $k$에서 $\hat{g}(\pm k) = 0$이다. 그래서 $k$가 홀수이면 $t_k(g) = 8/(\pi^2 k^4)$이고 짝수이면 $0$이다. 베셀 예 (2)에 의해 $\|g\|_2^2 = \pi^2/3$이므로 $(t_k(g))$의 급수의 합은
$$
\frac{\pi^2}{3} - \frac{\pi^2}{4} = \frac{\pi^2}{12}
$$
이다. 묶기에 의해 $j$번째 항이 $8/(\pi^2(2j - 1)^4)$인 수열의 급수는 수렴하고 그 합은 $\pi^2/12$이다. linearity-of-series 의 (2)를 $\pi^2/8$에 쓰면 $j$번째 항이 $1/(2j - 1)^4$인 수열의 급수는 수렴하고 그 합은 $(\pi^2/8)(\pi^2/12) = \pi^4/96$이다.

**(4)** 기본 (5)에 의해 $q$는 실숫값이고 $[-\pi, \pi]$의 모든 $x$에서 $q(x) = x^2$이다. $q = \iota \circ u$인 실함수 $u$를 잡으면 $[-\pi, \pi]$에서 $u(x)^2 = x^4$이므로, 내적 (3)의 마지막 문장과 [[antiderivative-and-integral-of-power]]의 (3)을 $n = 4$에 쓰면
$$
\begin{aligned}
\|q\|_2^2 &= \frac{1}{2\pi}\int_{-\pi}^{\pi} x^4\,dx \\
&= \frac{1}{2\pi} \cdot \frac{\pi^5 - (-\pi)^5}{5} = \frac{\pi^4}{5}
\end{aligned}
$$
이다. 기본 (5)와 (6)에 의해 $\hat{q}(0) = \pi^2/3$이고 자연수 $k$에서 $|\hat{q}(\pm k)| = 2/k^2$이므로 $t_k(q) = 8/k^4$이다. $(t_k(q))$의 급수의 합은
$$
\frac{\pi^4}{5} - \frac{\pi^4}{9} = \frac{4\pi^4}{45}
$$
이다. linearity-of-series 의 (2)를 $1/8$에 쓰면 $1/k^4$의 급수는 수렴하고 그 합은 $4\pi^4/360 = \pi^4/90$이다.
:::

## 예시와 반례

:::example[짝수의 역제곱의 합]
(2)에서 (1)을 빼면 짝수 번째 항만 남습니다. $k$번째 항이 $1/k^2$인 수열의 항을 $p_j = 2j$로 묶으면 $j$번째 묶음은 $1/(2j - 1)^2 + 1/(2j)^2$이고, [[grouping-terms-of-a-series|급수의 항 묶기]]의 (2)와 [[linearity-of-series]]의 (4)에 의해 $j$번째 항이 $1/(2j)^2$인 수열의 급수는 수렴하고
$$
\sum_{j=1}^{\infty} \frac{1}{(2j)^2} = \frac{\pi^2}{6} - \frac{\pi^2}{8} = \frac{\pi^2}{24}
$$
입니다. 이것은 $\frac{1}{4}\sum_{j=1}^{\infty} 1/j^2 = \frac{1}{4} \cdot \frac{\pi^2}{6}$과 같습니다. 짝수 $2j$의 역제곱이 $j$의 역제곱의 $1/4$이므로 두 계산이 맞습니다. 같은 방법으로 (4)에서 (3)을 빼면 $\sum 1/(2j)^4 = \pi^4/90 - \pi^4/96 = \pi^4/1440$이고, 이것은 $\frac{1}{16} \cdot \frac{\pi^4}{90}$입니다.
:::

:::example[내적의 식으로 다시 얻는 홀수의 역제곱의 합]
[[parseval-theorem|파스발 정리(푸리에 급수)]]의 (2)를 $r$과 $h$에 써 봅니다. $[-\pi, \pi]$에서 $r(x)h(x)$는 $-\pi$와 $\pi$를 빼면 $|x|$이므로 $\langle r, h \rangle_2 = \frac{1}{2\pi}\int_{-\pi}^{\pi}|x|\,dx = \pi/2$입니다. 계수의 곱은 $n \ne 0$에서
$$
\hat{r}(n)\,\overline{\hat{h}(n)} = \frac{1 - (-1)^n}{\pi n^2}
$$
이므로 홀수 $n$에서 $2/(\pi n^2)$, 짝수 $n$에서 $0$이고, $n$과 $-n$을 묶으면 $4/(\pi n^2)$입니다. 그러면 (2)는 홀수 $n$에 대한 $4/(\pi n^2)$의 합이 $\pi/2$라는 것이 되어, 양변에 $\pi/4$를 곱하면 (1)과 같은 등식 $\sum 1/(2j - 1)^2 = \pi^2/8$이 나옵니다.
:::

## 확인 질문

:::check[(1)과 베셀 부등식(푸리에 계수)의 예의 (1)은 무엇이 다른가?]
[[bessel-inequality-examples|베셀 부등식(푸리에 계수)의 예]]의 (1)은 같은 급수가 수렴하고 합이 $\pi^2/8$ 이하라는 것입니다. 이 항목의 (1)은 합이 정확히 $\pi^2/8$이라는 것입니다. 쓰는 계수와 $\|h\|_2 = 1$은 같고, 베셀 부등식 대신 파스발 정리(푸리에 급수)를 쓴 것만 다릅니다.
:::

:::check[(4)에서 ‖q‖₂² 을 π⁴/9 로 잘못 계산하면 어떻게 되는가?]
$\pi^4/9 = |\hat{q}(0)|^2$이므로 계수 쪽의 합이 $0$이 되어, 양수인 항 $8/k^4$의 급수의 합이 $0$이라는 모순이 나옵니다. $\|q\|_2^2$은 $x^4$의 평균이고 $|\hat{q}(0)|^2$은 $x^2$의 평균의 제곱이어서, 앞의 것이 더 큽니다. 그 차 $4\pi^4/45$가 $0$이 아닌 번째 계수들의 몫입니다.
:::
