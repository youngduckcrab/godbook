---
title: 연속미분가능한 주기함수의 계수의 절대수렴
title_en: Absolute Summability of the Fourier Coefficients of a Continuously Differentiable Function
aliases: [연속미분가능한 함수의 푸리에 계수의 절대합, 계수의 절댓값의 급수가 수렴한다, absolutely summable Fourier coefficients of C¹ functions, absolute convergence of Fourier series of C¹ functions]
kind: theorem
field: harmonic-analysis
msc: ["42A16", "42A20"]
level: undergrad
summary: "연속미분가능한 2π-주기함수 f 에 대하여 자연수 k 에서 |f̂(k)| + |f̂(−k)| 인 항의 급수가 수렴한다. 0 이 아닌 n 에서 |f̂(n)| ≤ (|f̂′(n)|² + 1/n²)/2 이고, f′ 에 베셀 부등식을 쓰면 이 어림의 급수가 수렴하기 때문이다. 그래서 f 의 푸리에 급수는 ℝ 위에서 연속인 2π-주기함수로 고르게 수렴하고 그 함수의 계수는 f 의 계수와 같다. 또 |n| 이 커지면 n f̂(n) 이 0 으로 간다."
requires: [order-properties-of-reals, absolute-value, sequence, series-and-partial-sums, comparison-test, linearity-of-series, harmonic-series-diverges, complex-number, complex-field, modulus-of-complex-number, derivative-of-complex-valued-function, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, fourier-coefficients-of-derivative, absolutely-convergent-trigonometric-series, integral-inner-product, bessel-inequality]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 와 그 뒤 문단 (pp.194–195), Proposition 11.8.4 (p.196); 11.8.7소절 Exercises, Exercise 11.8.11 (p.207)"
    checked: original
    note: "출처의 Exercise 11.8.11(p.207)은 2π-주기함수 f 가 모든 구간에서 리만 적분가능한 g 에 대하여 f(x) = f(0) + ∫_0^x g 이면 0 이 아닌 모든 n 에서 |c_n| ≤ C/|n| 인 C > 0 이 있음을 보이게 한다. 연속미분가능한 f 에 대해서는 이 어림이 이 사이트의 도함수의 푸리에 계수 항목의 (4)이다. 출처의 Proposition 11.8.4(p.196)는 C 와 α > 1 에 대하여 |c_n| ≤ C/|n|^α 이면 급수가 절대수렴하고 고르게 수렴한다고 진술하는데, C/|n| 의 어림은 α = 1 이어서 그 가정을 만족하지 않는다. 이 항목은 그 대신 f′ 의 계수에 베셀 부등식을 쓰고 |f̂(n)| = |f̂′(n)|·(1/|n|) 를 산술–기하 꼴의 부등식으로 어림한다. 11.8절의 본문과 연습문제 11.8.1–11.8.13 에서 연속미분가능한 함수의 계수의 절댓값의 급수가 수렴한다는 진술은 찾지 못했다(검색어 'absolutely' 는 p.194 의 물음, Proposition 11.8.4, Exercise 11.8.1 에 나오고, 'summable' 은 0건, 'continuously differentiable' 은 Proposition 11.8.5 와 그 뒤 문단, Theorem 11.8.10 뒤의 문단과 Corollary 11.8.11 앞의 정의(p.202), Exercise 11.8.2, 11.8.7, 11.8.12 에 나온다). Example 11.8.3 뒤의 문단(p.195)은 불연속인 계단함수 h 의 계수가 대략 1/n 처럼, 연속인 g(x) = |x| 의 주기적 연장의 계수가 대략 1/n² 처럼 0 으로 간다고 적고, (−π, π] 에서 x 인 함수의 주기적 연장은 ±π 에서 불연속이라고 적는다. 반례 '미분가능하지 않은 절댓값 함수'는 이 g 와 같은 함수이고, 반례 '연속이 아닌 톱니 모양 함수'의 r 은 그 불연속인 함수와 π 의 홀수배에서만 다르다."
  - ref: lebl-diffyqs
    loc: "4.3절 More on the Fourier series, 4.3.4소절 Rates of convergence and smoothness (pp.213–214)"
    checked: original
    note: "출처(pp.213–214)는 조각마다 다항식으로 만든 함수에 대하여, 한 번 미분가능하고 두 번은 아니면 계수가 대략 1/n³ 처럼, 연속이지만 미분가능하지 않으면 1/n² 처럼, 불연속점이 있으면 대략 1/n 처럼 0 으로 간다고 적고, 거꾸로 계수가 1/n² 처럼(또는 더 빨리) 0 으로 가면 늘 연속함수를 얻는다고 적는다. 반례 '미분가능하지 않은 절댓값 함수'는 이 가운데 연속이지만 미분가능하지 않은 경우의 예이고, 반례 '연속이 아닌 톱니 모양 함수'는 불연속점이 있는 경우의 예이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 베셀 부등식의 예 셋(π²/8, π⁴/96, π²/6)을 다시 계산하고 11.8절 연습문제에서 부정 주장을 대조해 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수와 $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 함수 $\mathbb{R} \to \mathbb{C}$의 연속미분가능과 도함수 $f'$은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]에서 구간을 $\mathbb{R}$로 둔 것이다. 적분가능한 $2\pi$-주기함수와 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]]의 것이고, $\widehat{f'}(n)$은 [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 것이다. 정수로 번호가 붙은 복소수열, 삼각급수의 고른 수렴, 푸리에 급수는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 실수열의 급수와 그 수렴은 [[series-and-partial-sums]]의 것이다.

$f : \mathbb{R} \to \mathbb{C}$를 연속미분가능한 $2\pi$-주기함수라 하자. 다음이 성립한다.

1. (절대수렴) 자연수 $k$에서의 값이 $|\hat{f}(k)| + |\hat{f}(-k)|$인 실수열의 급수는 수렴한다. 따라서 정수 $n$에서의 값이 $\hat{f}(n)$인 정수로 번호가 붙은 복소수열은 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (1)–(4)의 가정을 만족하고, $f$의 푸리에 급수는 $\mathbb{R}$ 위에서 연속인 어떤 $2\pi$-주기함수 $g$로 고르게 수렴하며, 모든 정수 $n$에서 $\hat{g}(n) = \hat{f}(n)$이다.
2. (계수의 어림) $0$이 아닌 정수 $n$에서
   $$
   |\hat{f}(n)| \le \frac{1}{2}\Bigl(|\widehat{f'}(n)|^2 + \frac{1}{n^2}\Bigr)
   $$
   이다.
3. ($n\hat{f}(n)$은 $0$으로 간다) 모든 양의 실수 $\varepsilon$에 대하여 자연수 $K$가 있어 $|n| \ge K$인 모든 정수 $n$에서 $|n\,\hat{f}(n)| = |\widehat{f'}(n)| < \varepsilon$이다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the map $\iota$ and the convention of using real numbers in place of complex numbers are those of the entry on the complex field, and the modulus is that of the entry on the modulus of a complex number. Continuous differentiability and the derivative $f'$ of a function $\mathbb{R} \to \mathbb{C}$ are those of the entry on derivatives of complex-valued functions of a real variable, with the interval taken to be $\mathbb{R}$. Integrable $2\pi$-periodic functions and Fourier coefficients $\hat{f}(n)$ are those of the entry on Fourier coefficients, and $\widehat{f'}(n)$ is that of the entry on Fourier coefficients of the derivative. Sequences of complex numbers indexed by integers, uniform convergence of trigonometric series, and Fourier series are those of the entry on Fourier series and partial sums. Series of real sequences and their convergence are those of the entry on series and partial sums.

Let $f : \mathbb{R} \to \mathbb{C}$ be a continuously differentiable $2\pi$-periodic function. The following hold.

1. (Absolute convergence) The series of the real sequence whose value at a natural number $k$ is $|\hat{f}(k)| + |\hat{f}(-k)|$ converges. Hence the sequence of complex numbers indexed by integers whose value at $n$ is $\hat{f}(n)$ satisfies the hypotheses of items (1)–(4) of the entry on absolutely convergent trigonometric series, the Fourier series of $f$ converges uniformly on $\mathbb{R}$ to some continuous $2\pi$-periodic function $g$, and $\hat{g}(n) = \hat{f}(n)$ for every integer $n$.
2. (Bound on the coefficients) For every nonzero integer $n$,
   $$
   |\hat{f}(n)| \le \frac{1}{2}\Bigl(|\widehat{f'}(n)|^2 + \frac{1}{n^2}\Bigr).
   $$
3. ($n\hat{f}(n)$ tends to $0$) For every positive real number $\varepsilon$ there is a natural number $K$ such that $|n\,\hat{f}(n)| = |\widehat{f'}(n)| < \varepsilon$ for every integer $n$ with $|n| \ge K$.
:::

## 직관

연속미분가능한 $f$에서는 도함수의 계수가 $\widehat{f'}(n) = in\,\hat{f}(n)$이므로, $|\hat{f}(n)|$은 $|\widehat{f'}(n)|$을 $|n|$으로 나눈 것입니다. $|\widehat{f'}(n)|$은 [[bessel-inequality|베셀 부등식(푸리에 계수)]]에 의해 제곱의 합이 유한하고, $1/|n|$도 제곱의 합이 유한합니다($1/n^2$의 급수). 두 수의 곱은 두 수의 제곱의 평균 이하이므로($ab \le (a^2 + b^2)/2$), 곱 $|\hat{f}(n)|$의 합도 유한합니다. 이것이 (1)과 (2)입니다.

$|\hat{f}(n)| \le C/|n|$이라는 어림만으로는 이 결론이 나오지 않습니다. $1/|n|$의 합은 조화급수처럼 발산하기 때문입니다. 제곱의 합이 유한하다는 베셀 부등식의 정보가 더해져야 합니다.

(1)은 $f$의 푸리에 급수가 어떤 연속함수 $g$로 고르게 수렴하고 $g$의 계수가 $f$의 계수와 같다는 데서 멈춥니다. $g$가 $f$ 자신이라는 것은 이 항목이 말하지 않습니다.

거꾸로는 성립하지 않습니다. 계수의 절댓값의 급수가 수렴해도 $f$가 연속미분가능이 아닐 수 있습니다(아래 반례).

## 증명

:::idea
[[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (4)로 $|\hat{f}(n)| = |\widehat{f'}(n)| \cdot (1/|n|)$이고, $0 \le (a - b)^2$에서 $ab \le (a^2 + b^2)/2$를 얻어 (2)가 나옵니다. (2)의 오른쪽의 급수는 $f'$에 쓴 [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 (2)와 $1/k^2$의 급수의 수렴으로 수렴하고, 비교 판정법으로 (1)이 나옵니다. (3)은 $f'$에 쓴 베셀 부등식의 (3)입니다.
:::

:::hint
$n$과 $-n$에서 $1/n^2$은 같은 수입니다. 그래서 $k$번째 항을 어림하면 $1/k^2$이 두 번 나와 $2 \cdot \frac{1}{2} \cdot \frac{1}{k^2} = 1/k^2$이 됩니다.
:::

:::proof
"순서 (n)"은 [[order-properties-of-reals]], "도함수 (n)"은 [[fourier-coefficients-of-derivative]], "베셀 (n)"은 [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 번호이다. 도함수 (1)에 의해 $f$와 $f'$은 연속인 적분가능한 $2\pi$-주기함수이다.

**2의 증명.** $n \ne 0$이라 하자. 도함수 (4)에 의해 $|\hat{f}(n)| = |\widehat{f'}(n)|/|n|$이다. $a = |\widehat{f'}(n)|$, $b = 1/|n|$로 두면 $|\hat{f}(n)| = ab$이다. 순서 (5)의 (iii)에 의해 $0 \le (a - b)(a - b) = aa + bb - 2ab$이므로 순서 (3)의 (i)과 (6)의 (iv)에 의해 $ab \le (aa + bb)/2$이다. [[absolute-value]]의 (5)와 (9)에 의해 $bb = 1/(|n|\,|n|) = 1/n^2$이므로 진술의 부등식이다.

**1의 증명.** 자연수 $k$에 대하여 $x_k = |\hat{f}(k)| + |\hat{f}(-k)|$,
$$
y_k = \frac{1}{2}\Bigl(|\widehat{f'}(k)|^2 + |\widehat{f'}(-k)|^2\Bigr) + \frac{1}{k^2}
$$
로 두자. (2)를 $n = k$와 $n = -k$에 쓰고 $(-k)^2 = k^2$을 쓰면, 순서 (2)의 (iii)에 의해 $x_k \le y_k$이다. [[modulus-of-complex-number]]의 (1)에 의해 $0 \le x_k$이다.

베셀 (2)를 적분가능한 $2\pi$-주기함수 $f'$에 쓰면 자연수 $k$에서의 값이 $|\widehat{f'}(k)|^2 + |\widehat{f'}(-k)|^2$인 실수열의 급수가 수렴한다. [[comparison-test|비교 판정법]]의 (6)에 의해 $k$번째 항이 $(k^2)^{-1}$인 수열의 급수가 수렴한다. [[linearity-of-series]]의 (2)와 (3)에 의해 $(y_k)$의 급수가 수렴하고, 비교 판정법의 (2)에 의해 $(x_k)$의 급수가 수렴한다. 이것이 첫 문장이다.

따라서 $c_n = \hat{f}(n)$으로 둔 정수로 번호가 붙은 복소수열은 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (1)–(4)의 가정을 만족한다. 그 (1)과 (3)의 $g$는 연속인 $2\pi$-주기함수이고 $(c_n)$의 삼각급수, 곧 $f$의 푸리에 급수([[fourier-partial-sums|푸리에 급수의 부분합]]의 정의)는 $\mathbb{R}$ 위에서 $g$로 고르게 수렴하며, 그 (4)에 의해 모든 정수 $n$에서 $\hat{g}(n) = c_n = \hat{f}(n)$이다.

**3의 증명.** $\varepsilon > 0$이라 하자. 베셀 (3)을 $f'$에 쓰면 자연수 $K$가 있어 $|n| \ge K$인 모든 정수 $n$에서 $|\widehat{f'}(n)| < \varepsilon$이다. 도함수 (2)에 의해 $\widehat{f'}(n) = in\,\hat{f}(n)$이고, [[modulus-of-complex-number]]의 (3)과 (5)에 의해 $|i| = 1$이므로 $|n\,\hat{f}(n)| = |\widehat{f'}(n)|$이다. $\blacksquare$
:::

## 예시와 반례

:::counterexample[미분가능하지 않은 절댓값 함수]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (3)의 $g$는 $[-\pi, \pi]$에서 $g(x) = |x|$인 연속인 $2\pi$-주기함수입니다. 같은 항목의 (6)에 의해 $0$이 아닌 $n$에서 $|\hat{g}(n)| \le 2/(\pi n^2)$이므로, [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (6)($C = 2/\pi$, $\alpha = 2$)에 의해 계수의 절댓값의 급수가 수렴합니다. 그런데 $g$는 $0$에서 미분가능하지 않습니다. $0 < t \le \pi$이면 $(g(t) - g(0))/t = 1$이고 $-\pi \le t < 0$이면 $-1$입니다. 미분계수 $L$이 있다면 $\varepsilon = 1$에 대한 $\delta$ 안의 양수 $t$와 음수 $t$에서 $|1 - L| < 1$과 $|-1 - L| < 1$이 함께 성립해야 하는데, 그러면 $2 = |(L + 1) - (L - 1)| < 2$가 되어 모순입니다. 따라서 (1)의 역은 성립하지 않습니다.
:::

:::counterexample[연속이 아닌 톱니 모양 함수]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (4)의 $r$은 $-\pi < x < \pi$에서 $r(x) = x$이고 $r(\pi) = 0$인 $2\pi$-주기함수입니다. $\pi$보다 조금 작은 $x$에서 $r(x)$는 $\pi$에 가깝지만 $r(\pi) = 0$이므로 $r$은 $\pi$에서 연속이 아니고, 따라서 연속미분가능하지 않습니다. 같은 항목의 (6)에 의해 $|\hat{r}(k)| + |\hat{r}(-k)| = 2/k$인데, 이 항의 급수가 수렴한다면 [[linearity-of-series]]의 (2)에 의해 $1/k$의 급수도 수렴해야 하므로 [[harmonic-series-diverges|조화급수의 발산]]과 어긋납니다. 연속미분가능이라는 가정이 없으면 (1)의 결론이 성립하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$f$가 연속미분가능한 $2\pi$-주기함수이고 $\|f'\|_2 \le 1$이면 $|\hat{f}(3)|$은 얼마 이하인가?]
[[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 (4)에 의해 $|\hat{f}(3)| = |\widehat{f'}(3)|/3$입니다. [[bessel-inequality|베셀 부등식(푸리에 계수)]]의 (1)을 $f'$과 $N = 3$에 쓰면 $|\widehat{f'}(3)|^2 \le \|f'\|_2^2 \le 1$이므로 $|\widehat{f'}(3)| \le 1$입니다. 따라서 $|\hat{f}(3)| \le 1/3$입니다.
:::
