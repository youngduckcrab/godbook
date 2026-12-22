---
title: 푸아송 합 공식의 예
title_en: Examples of the Poisson Summation Formula
aliases: [가우스 함수의 푸아송 합, 양쪽 지수함수의 주기화, Poisson summation for Gaussians, periodized two-sided exponential]
kind: theorem
field: harmonic-analysis
msc: ["42A38", "11F27"]
level: undergrad
summary: "가우스 함수 exp(−πtx²) 과 양쪽 지수함수 exp(−2πt|x|) 에 푸아송 합 공식을 쓴 결과이다. 앞의 것에서는 t 와 1/t 를 맞바꾸는 등식이 나오고, 뒤의 것에서는 주기화가 쌍곡코사인과 쌍곡사인으로 적히며 코사인 급수 Σ cos(2πnx)/(t² + n²) 의 값이 나온다."
requires: [complex-exponential-function, definition-of-pi, square-root-exists, exponential-function, cosine-and-sine, hyperbolic-cosine-and-sine, sum-of-a-series, periodization, poisson-summation-formula, rapidly-decreasing-function, fourier-transform-of-gaussian, fourier-transform-examples, laws-of-exponential-function, geometric-series, limit-laws-for-complex-sequences, complex-series, pointwise-convergence-examples]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "23장 Periodization and Poisson summation, Example 23.6 (pp.138–139), Example 23.7 (pp.139–140)"
    checked: original
    note: "Example 23.7 은 가우스 핵의 주기화를 푸아송 합 공식으로 푸리에 급수로 적은 것으로, 정규화를 맞추면 (1)이다. 출처는 그 뒤에 이 등식에서 t 와 1/t 를 맞바꾸는 세타 함수의 변환식을 얻는다. Example 23.6 은 유리함수인 푸아송 핵을 주기화해 원판의 푸아송 핵을 얻는데, 이 항목의 (2)와 (3)은 그 변환인 양쪽 지수함수 쪽을 주기화하므로 두 함수의 구실이 서로 바뀌어 있다."
  - ref: mathlib4-fourier-gamma
    loc: "Complex.tsum_exp_neg_quadratic (Mathlib/Analysis/SpecialFunctions/Gaussian/PoissonSummation.lean:83–85), Real.tsum_exp_neg_mul_int_sq (PoissonSummation.lean:119)"
    checked: original
    note: "앞의 정리는 실수부가 양수인 a 와 복소수 b 에서 exp(−πan² + 2πbn) 의 합을 바꾸는 식이고, a = 1/t, b = ix 로 두면 모든 실수 x 에서의 (1)이다. 뒤의 정리는 (1)에서 x = 0 으로 둔 등식이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소 지수함수 $\exp$는 [[complex-exponential-function]], 실수의 지수함수는 [[exponential-function]], 원주율 $\pi$는 [[definition-of-pi]], 제곱근은 [[square-root-exists]], 코사인은 [[cosine-and-sine]], 쌍곡코사인과 쌍곡사인은 [[hyperbolic-cosine-and-sine]]의 것이다. 양쪽으로 절대수렴한다는 것과 양쪽 합의 극한 $\lim_{N \to \infty} \sum_{n=-N}^{N}$은 [[periodization]], 급수의 합 $\sum_{n=1}^{\infty}$는 [[sum-of-a-series]]의 것이다.

$t$를 양의 실수라 하자. 아래에 나오는 양쪽 합은 모두 양쪽으로 절대수렴하는 복소수열의 것이고, 급수는 모두 절대수렴한다.

1. (가우스 함수) 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\sqrt{t}\,\lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-\pi t(x + n)^2) \\
   &\ = \lim_{N \to \infty} \sum_{n=-N}^{N} \Bigl(\exp\Bigl(-\frac{\pi n^2}{t}\Bigr) \\
   &\qquad \cdot \exp(2\pi i n x)\Bigr) \\
   &\ = 1 + 2\sum_{n=1}^{\infty} \Bigl(\exp\Bigl(-\frac{\pi n^2}{t}\Bigr) \\
   &\qquad \cdot \cos(2\pi n x)\Bigr)
   \end{aligned}
   $$
   이다. 특히 $x = 0$이면
   $$
   \begin{aligned}
   &\sqrt{t}\,\lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-\pi t n^2) \\
   &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \exp\Bigl(-\frac{\pi n^2}{t}\Bigr)
   \end{aligned}
   $$
   이다.
2. (양쪽 지수함수의 주기화) $0 \le x \le 1$인 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-2\pi t|x + n|) \\
   &\quad = \frac{\cosh\bigl(2\pi t(x - \frac{1}{2})\bigr)}{\sinh(\pi t)}
   \end{aligned}
   $$
   이다.
3. (코사인 급수) $0 \le x \le 1$인 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\frac{\cosh\bigl(2\pi t(x - \frac{1}{2})\bigr)}{\sinh(\pi t)} \\
   &\quad = \frac{1}{\pi t} + \frac{2t}{\pi} \sum_{n=1}^{\infty} \frac{\cos(2\pi n x)}{t^2 + n^2}
   \end{aligned}
   $$
   이다.
:::

:::english
The complex exponential function $\exp$, the real exponential function, the number $\pi$, square roots, the cosine, the hyperbolic cosine and the hyperbolic sine are those of their entries. Absolute convergence on both sides and the limit $\lim_{N \to \infty} \sum_{n=-N}^{N}$ of two-sided sums are those of the entry on periodization, and the sum $\sum_{n=1}^{\infty}$ of a series is that of its entry.

Let $t$ be a positive real number. All two-sided sums below belong to sequences of complex numbers converging absolutely on both sides, and all series converge absolutely.

1. (Gaussians) For every real $x$,
   $$
   \begin{aligned}
   &\sqrt{t}\,\lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-\pi t(x + n)^2) \\
   &\ = \lim_{N \to \infty} \sum_{n=-N}^{N} \Bigl(\exp\Bigl(-\frac{\pi n^2}{t}\Bigr) \\
   &\qquad \cdot \exp(2\pi i n x)\Bigr) \\
   &\ = 1 + 2\sum_{n=1}^{\infty} \Bigl(\exp\Bigl(-\frac{\pi n^2}{t}\Bigr) \\
   &\qquad \cdot \cos(2\pi n x)\Bigr).
   \end{aligned}
   $$
   In particular, for $x = 0$,
   $$
   \begin{aligned}
   &\sqrt{t}\,\lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-\pi t n^2) \\
   &\quad = \lim_{N \to \infty} \sum_{n=-N}^{N} \exp\Bigl(-\frac{\pi n^2}{t}\Bigr).
   \end{aligned}
   $$
2. (Periodization of the two-sided exponential) For every real $x$ with $0 \le x \le 1$,
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \sum_{n=-N}^{N} \exp(-2\pi t|x + n|) \\
   &\quad = \frac{\cosh\bigl(2\pi t(x - \frac{1}{2})\bigr)}{\sinh(\pi t)}.
   \end{aligned}
   $$
3. (A cosine series) For every real $x$ with $0 \le x \le 1$,
   $$
   \begin{aligned}
   &\frac{\cosh\bigl(2\pi t(x - \frac{1}{2})\bigr)}{\sinh(\pi t)} \\
   &\quad = \frac{1}{\pi t} + \frac{2t}{\pi} \sum_{n=1}^{\infty} \frac{\cos(2\pi n x)}{t^2 + n^2}.
   \end{aligned}
   $$
:::

## 직관

(1)의 두 합은 빨리 줄어드는 때가 서로 반대입니다. 왼쪽은 $t$가 크면 몇 항으로 끝나고 오른쪽은 $t$가 작으면 몇 항으로 끝납니다. $t$가 $0$에 가까울 때 왼쪽을 그대로 더하려면 $\frac{1}{\sqrt{t}}$에 견줄 만큼 많은 항이 필요하지만, 오른쪽으로 바꾸면 $1$에 아주 작은 수를 더한 값이 됩니다. $t$와 $\frac{1}{t}$의 이 대칭은 가우스 함수의 푸리에 변환이 다시 가우스 함수라는 데서 옵니다.

(2)에서는 등비급수 둘이 나옵니다. $x$가 $0$과 $1$ 사이이면 오른쪽으로 옮긴 봉우리들과 왼쪽으로 옮긴 봉우리들이 $x$에서 각각 등비수열을 이룹니다. 두 합을 더하면 $x = \frac{1}{2}$에 대해 대칭인 쌍곡코사인이 됩니다. $x$의 범위를 $[0, 1]$로 묶은 것은 $|x + n|$의 절댓값을 푸는 데 필요하기 때문이고, 다른 $x$에서의 값은 주기화가 $1$-주기라는 것으로 압니다.

(3)은 같은 주기화를 푸리에 급수로 적은 것입니다. 왼쪽이 이미 계산되어 있으므로 급수의 값을 아는 식으로 읽을 수 있습니다.

## 증명

:::idea
(1)과 (3)은 푸리에 변환을 이미 아는 두 함수에 푸아송 합 공식을 쓴 것이고, (2)는 등비급수의 계산이다. 양쪽 합을 $n$과 $-n$의 항끼리 묶으면 코사인이 나온다.
:::

:::hint
(2)에서 $n \ge 0$이면 $|x + n| = x + n$이고 $n \le -1$이면 $|x + n| = -n - x$입니다.
:::

:::proof
먼저 모든 정수 $n$에서 $c_{-n} = c_n$이고 양쪽으로 절대수렴하는 $(c_n)$과 실수 $x$에 대하여
$$
\begin{aligned}
&\lim_{N \to \infty} \sum_{n=-N}^{N} c_n\exp(2\pi i n x) \\
&\quad = c_0 + 2\sum_{n=1}^{\infty} c_n\cos(2\pi n x)
\end{aligned}
\qquad (\ast)
$$
이고 오른쪽 급수가 절대수렴함을 보인다. $|\exp(2\pi i n x)| = 1$이므로 왼쪽의 복소수열은 양쪽으로 절대수렴하고, [[cosine-and-sine]]의 (1)과 (3)에 의해 $\exp(2\pi i n x) + \exp(-2\pi i n x) = 2\cos(2\pi n x)$이다. [[periodization]]의 (1)의 (i)을 쓰고 [[complex-series]]의 (5)로 $2$를 앞으로 빼면 $(\ast)$이다.

**(1).** $f(x) = \exp(-\pi t x^2)$은 [[rapidly-decreasing-function]]의 (4)에 의해 급감소함수이고, [[fourier-transform-of-gaussian]]의 (1)에 의해 $\mathsf{F}f(n) = \frac{1}{\sqrt{t}}\exp\bigl(-\frac{\pi n^2}{t}\bigr)$이다. [[poisson-summation-formula]]의 (4)의 (iii)에 의해 그 항목의 (1)을 쓸 수 있고, 양쪽에 $\sqrt{t}$를 곱하면([[limit-laws-for-complex-sequences]]의 (7)) 첫째 등식이 나온다. 둘째 등식은 $c_n = \exp\bigl(-\frac{\pi n^2}{t}\bigr)$인 $(\ast)$이다. $x = 0$으로 두면 마지막 식이다.

**(2).** $f(x) = \exp(-2\pi t|x|)$은 [[fourier-transform-examples]]의 (1)에 의해 알맞게 감소하므로 [[periodization]]의 (2)에 의해 $f(x + n)$은 양쪽으로 절대수렴한다. $a = 2\pi t > 0$, $q = \exp(-a)$로 두면 $0 < q < 1$이다. $0 \le x \le 1$이라 하자. $n \ge 0$이면 $|x + n| = x + n$이고 $k \ge 1$이면 $|x - k| = k - x$이므로, [[laws-of-exponential-function]]의 (1)에 의해 $f(x + n) = \exp(-ax)q^n$, $f(x - k) = \exp(ax)q^k$이다. [[periodization]]의 (1)의 (i)과 [[geometric-series]]의 (2)에 의해 양쪽 합의 극한은
$$
\begin{aligned}
&\sum_{n=0}^{\infty} \exp(-ax)q^n + \sum_{k=1}^{\infty} \exp(ax)q^k \\
&\quad = \frac{\exp(-ax) + \exp(ax)\exp(-a)}{1 - \exp(-a)}
\end{aligned}
$$
이다. 분자와 분모에 $\exp\bigl(\frac{a}{2}\bigr)$를 곱하면
$$
\begin{aligned}
&\frac{\exp\bigl(-a(x - \frac{1}{2})\bigr) + \exp\bigl(a(x - \frac{1}{2})\bigr)}{\exp\bigl(\frac{a}{2}\bigr) - \exp\bigl(-\frac{a}{2}\bigr)} \\
&\quad = \frac{\cosh\bigl(a(x - \frac{1}{2})\bigr)}{\sinh\bigl(\frac{a}{2}\bigr)}
\end{aligned}
$$
이고 $a = 2\pi t$, $\frac{a}{2} = \pi t$이다.

**(3).** (2)의 $f$에 대하여 [[fourier-transform-examples]]의 (1)에 의해 $\mathsf{F}f(n) = \frac{t}{\pi(t^2 + n^2)}$이고, $n \ne 0$이면 이것은 $\frac{t}{\pi n^2}$ 이하이다. [[poisson-summation-formula]]의 (4)의 (i)에 의해 그 항목의 (1)을 쓸 수 있고, 왼쪽은 (2)의 값이며, 오른쪽은 $c_n = \frac{t}{\pi(t^2 + n^2)}$인 $(\ast)$에 의해
$$
\frac{1}{\pi t} + \frac{2t}{\pi}\sum_{n=1}^{\infty} \frac{\cos(2\pi n x)}{t^2 + n^2}
$$
이다.
:::

## 예시와 반례

:::example[t = 1/100 일 때의 가우스 합]
$\exp\bigl(-\frac{\pi n^2}{100}\bigr)$을 모든 정수 $n$에 걸쳐 더하려면 $|n|$이 $20$일 때에도 항이 $\exp(-4\pi) \approx 3.5 \times 10^{-6}$입니다. (1)을 쓰면 그 합은 $10\,\bigl(1 + 2\exp(-100\pi) + \cdots\bigr)$입니다. $\exp(-100\pi)$는 $10^{-136}$보다 작으므로 합은 $10$과 거의 구별되지 않습니다.
:::

:::example[x = 1/2, t = 1 인 코사인 급수]
$\cos(\pi n) = (-1)^n$이고 $\cosh 0 = 1$이므로 (3)은 $\frac{1}{\sinh \pi} = \frac{1}{\pi} + \frac{2}{\pi}\sum_{n=1}^{\infty} \frac{(-1)^n}{1 + n^2}$이 됩니다. 따라서 $\sum_{n=1}^{\infty} \frac{(-1)^n}{1 + n^2} = \frac{1}{2}\bigl(\frac{\pi}{\sinh \pi} - 1\bigr)$이고, [[pointwise-convergence-examples]]의 (4)가 다른 함수의 푸리에 급수로 얻은 값과 같습니다.
:::

:::counterexample[x 가 0 과 1 사이가 아닐 때 (2)의 오른쪽 식을 그대로 쓴 것]
$x = 2$이면 (2)의 왼쪽은 주기가 $1$이므로 $x = 0$에서의 값 $\frac{\cosh(\pi t)}{\sinh(\pi t)}$입니다. 오른쪽 식에 $x = 2$를 넣으면 $\frac{\cosh(3\pi t)}{\sinh(\pi t)}$로 더 큰 수가 나옵니다. $x = 2$에서는 $n = -1$일 때 $|x + n|$이 $-n - x$가 아니므로 증명의 계산이 맞지 않습니다.
:::

## 확인 질문

:::check[(1)에서 t = 1 이고 x = 0 이면 무엇을 알게 되는가?]
양쪽이 $\exp(-\pi n^2)$의 같은 합이 되어 아무것도 새로 알려 주지 않습니다. $t = 1$은 $t$와 $\frac{1}{t}$가 같아지는 하나뿐인 양수입니다.
:::

:::check[(2)의 왼쪽이 가장 작은 x 는 어디인가?]
$\cosh y$는 $y = 0$일 때 $1$이고 그 밖에서는 $1$보다 크므로([[hyperbolic-cosine-and-sine]]의 (3)의 (i)), $0 \le x \le 1$에서는 $x = \frac{1}{2}$에서 가장 작고 그 값은 $\frac{1}{\sinh(\pi t)}$입니다. 이웃한 두 봉우리의 한가운데입니다.
:::
