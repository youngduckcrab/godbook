---
title: 삼각급수의 항별 미분
title_en: Termwise Differentiation of Trigonometric Series
aliases: [삼각급수의 미분, 푸리에 급수의 항별 미분, termwise differentiation of a trigonometric series, differentiating Fourier series term by term]
kind: theorem
field: harmonic-analysis
msc: ["42A20", "42A32"]
level: undergrad
summary: "정수로 번호가 붙은 복소수열 (c_n) 에서 k(|c_k| + |c_{−k}|) 의 급수가 수렴하면, 삼각급수의 극한 g 는 연속미분가능하고 그 도함수는 계수가 in c_n 인 삼각급수의 극한이다. 곧 g′(x) = lim Σ_{n=−N}^{N} in c_n exp(inx) 이고 g′ 의 n번째 계수는 in c_n 이다. 계수가 in c_n 인 열이 다시 가정을 만족하는 조건, 실수 꼴 계수의 판, |c_n| ≤ C/|n|^α (α > 2) 이면 가정이 성립한다는 것도 진술한다."
requires: [real-number-arithmetic, absolute-value, power-of-a-real-number, sequence, series-and-partial-sums, harmonic-series-diverges, ratio-test-for-series, comparison-test, linearity-of-series, sum-of-a-series, real-power, p-series, complex-number, complex-field, complex-triangle-inequality, modulus-of-complex-number, convergence-of-complex-sequences, limit-laws-for-complex-sequences, addition-law-of-complex-exponential, cosine-and-sine, uniform-convergence, uniform-convergence-and-complex-valued-integrals, derivative-of-complex-valued-function, integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, symmetric-finite-sum, periodic-function, trigonometric-polynomial, orthogonality-of-complex-exponentials, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-derivative, absolutely-convergent-trigonometric-series]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Proposition 11.8.5 와 그 증명, 그 뒤 문단 (p.196); 11.2절 Swapping limits, 11.2.3소절 Differentiation, Theorem 11.2.14 (p.149); 11.2.4소절 Exercises, Exercise 11.2.6 (p.152)"
    checked: original
    note: "Proposition 11.8.5(p.196)는 상수 C, α > 2 에 대하여 모든 n ∈ ℤ ∖ {0} 에서 |c_n| ≤ C/|n|^α 이면 Σ c_n e^{inx} 가 ℝ 에서 연속미분가능한 함수로 수렴한다고 진술한다. 증명은 Proposition 11.8.4 로 급수가 한 점에서 수렴한다는 것, 부분합을 미분한 Σ_{n=−N}^{N} inc_n e^{inx} 와 |inc_n| ≤ C/|n|^{α−1}, M 판정법, Theorem 11.2.14 를 차례로 쓰는 문단이고, 극한의 도함수가 미분한 급수라고 적는다. (2)와 (6)이 이 명제이고, 이 항목은 가정을 Σ k(|c_k| + |c_{−k}|) 의 수렴으로 둔다. 출처가 쓰는 Theorem 11.2.14(p.149)는 복소수값 함수의 열에 대한 미분 교환 정리이고 증명은 Exercise 11.2.6(p.152)으로 남겨져 있다. 이 항목은 그 정리 대신 부분합의 미적분학의 기본정리와 적분과 고른 극한의 교환으로 (2)를 증명한다. 그 뒤 문단(p.196)은 α > k + 1 이면 같은 추론을 되풀이해 k번 연속미분가능한 함수를 얻는다고 적는다. (4)가 이 되풀이의 한 단계이다."
  - ref: lebl-diffyqs
    loc: "4.3.3소절 Differentiation and integration of Fourier series, Theorem 4.3.2 (p.212); 4.3.4소절 Rates of convergence and smoothness, Example 4.3.6 뒤의 문단 (pp.213–214); 4.3.5소절 Exercises, Exercise 4.3.103 (p.216)"
    checked: original
    note: "Theorem 4.3.2(p.212)는 연속이고 조각마다 매끄러운 f 의 도함수가 조각마다 매끄러우면 f′ 을 항별 미분으로 얻는다고 진술한다. 이 항목은 가정을 함수가 아니라 계수에 둔다. pp.213–214 는 계수가 1/n³ 처럼 (또는 더 빨리) 0 으로 가면 어디서나 미분가능한 함수를 얻는다고 적고, Σ sin(nt)/n³ 을 항별 미분하면 Σ cos(nt)/n² 이 되어 계수가 1/n² 처럼 준다고 적는다. (5)를 a_n = 0, b_n = 1/n³ 에 쓴 것이 이 계산이다. 출처는 증명을 적지 않는다. p.214 는 또 Σ cos(nt)/n² 을 미분하면 톱니파와 비슷한 Σ −sin(nt)/n 이 되고, 한 번 더 미분하면 수렴하지 않는 Σ −cos(nt) 가 된다고 적는다. 반례 '항별 미분한 급수가 $0$에서 발산하는 $\\sin(nx)/n^2$'과 같은 현상이다. Exercise 4.3.103(p.216)은 계수가 1/(n(n² + 1)) 인 사인 급수를 항별 미분하게 한다. 예시 '$\\sin(nx)/n^3$의 급수'와 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 수치와 진술 번호를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 정수 $n$과 실수 $x$에 대한 $inx$는 [[trigonometric-polynomial]]의 것이다. 양쪽 유한 합 $\sum_{n=-N}^{N}$은 [[symmetric-finite-sum|양쪽 유한 합]]의 것이고, 실수열의 급수와 그 수렴은 [[series-and-partial-sums]]의 것이다. 양수 밑의 실수 거듭제곱 $|n|^\alpha$는 [[real-power]]의 것이다. 함수 $\mathbb{R} \to \mathbb{C}$의 미분가능, 도함수, 연속미분가능은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]에서 구간을 $\mathbb{R}$로 둔 것이다. 정수로 번호가 붙은 복소수열, 삼각급수, 대칭 부분합, 삼각급수의 수렴과 고른 수렴, $\lim_{N \to \infty} \sum_{n=-N}^{N}$은 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이고, 적분가능한 $2\pi$-주기함수, 실숫값, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$는 [[fourier-coefficients|푸리에 계수]]의 것이다. 도함수의 계수를 $\widehat{g'}(n)$으로 쓰는 것은 [[fourier-coefficients-of-derivative|도함수의 푸리에 계수]]의 것이다.

아래 (1)–(4)에서 $(c_n)_{n \in \mathbb{Z}}$는 정수로 번호가 붙은 복소수열이고, 자연수 $k$에서의 값이 $k\bigl(|c_k| + |c_{-k}|\bigr)$인 실수열의 급수가 수렴한다고 하자. 정수 $n$에서의 값이 $in\,c_n$인 정수로 번호가 붙은 복소수열을 $(d_n)$이라 하자. 곧 $d_0 = 0$이다. 그러면 다음이 성립한다.

1. (두 열의 가정) 자연수 $k$에서
   $$
   \begin{aligned}
   |c_k| + |c_{-k}| &\le k\bigl(|c_k| + |c_{-k}|\bigr), \\
   |d_k| + |d_{-k}| &= k\bigl(|c_k| + |c_{-k}|\bigr)
   \end{aligned}
   $$
   이다. 따라서 $(c_n)$과 $(d_n)$은 둘 다 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (1)–(4)의 가정을 만족한다. 그 항목의 (1)의 극한을 $(c_n)$에 대해 $g$, $(d_n)$에 대해 $h$라 하자. 곧 모든 실수 $x$에서
   $$
   \begin{aligned}
   g(x) &= \lim_{N \to \infty} \sum_{n=-N}^{N} c_n\exp(inx), \\
   h(x) &= \lim_{N \to \infty} \sum_{n=-N}^{N} in\,c_n\exp(inx)
   \end{aligned}
   $$
   이고, $g$와 $h$는 연속인 $2\pi$-주기함수이며 두 삼각급수는 $\mathbb{R}$ 위에서 각각 $g$, $h$로 고르게 수렴한다.
2. (항별 미분) $g$는 연속미분가능하고 $g' = h$이다. 곧 모든 실수 $x$에서
   $$
   g'(x) = \lim_{N \to \infty} \sum_{n=-N}^{N} in\,c_n\exp(inx)
   $$
   이다. 또 $0$ 이상인 모든 정수 $N$에서, $x$에서의 값이 $\sum_{n=-N}^{N} c_n\exp(inx)$인 함수는 연속미분가능하고 그 도함수의 $x$에서의 값은 $\sum_{n=-N}^{N} in\,c_n\exp(inx)$이다.
3. (계수) 모든 정수 $n$에서 $\hat{g}(n) = c_n$이고 $\widehat{g'}(n) = in\,c_n$이다. 모든 실수 $x$에서 $g(x + 2\pi) = g(x)$이고 $g'(x + 2\pi) = g'(x)$이다.
4. (되풀이) $(d_n)$이 이 항목의 가정을 만족하는 것, 곧 자연수 $k$에서의 값이 $k\bigl(|d_k| + |d_{-k}|\bigr)$인 실수열의 급수가 수렴하는 것은 정확히, 자연수 $k$에서의 값이 $k^2\bigl(|c_k| + |c_{-k}|\bigr)$인 실수열의 급수가 수렴할 때이다. 이때 (2)를 $(d_n)$에 쓰면, $g'$은 연속미분가능하고 그 도함수의 $x$에서의 값은 $\lim_{N \to \infty} \sum_{n=-N}^{N} (in)^2 c_n\exp(inx)$이다.
5. (실수 꼴) $0$ 이상인 정수 $n$마다 복소수 $a_n$이, 양의 정수 $n$마다 복소수 $b_n$이 정해져 있고, 자연수 $n$에서의 값이 $n\bigl(|a_n| + |b_n|\bigr)$인 실수열의 급수가 수렴한다고 하자. [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (5)처럼 $a_n$, $b_n$에서 정한 $(c_n)$은 이 항목의 가정을 만족한다. 그 $(c_n)$에 대한 $g$는 연속미분가능하고, $0$ 이상인 정수 $N$에서 $x$에서의 값이
   $$
   \sum_{n=1}^{N} \bigl(n\,b_n\cos(nx) - n\,a_n\sin(nx)\bigr)
   $$
   인 함수들은 $\mathbb{R}$ 위에서 $g'$으로 고르게 수렴한다. 곧 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$과 모든 실수 $x$에서 위의 합과 $g'(x)$의 차의 절댓값이 $\varepsilon$보다 작다. 또 $a_0(g') = 0$이고, 양의 정수 $n$에서 $a_n(g') = n\,b_n$, $b_n(g') = -n\,a_n$이다.
6. (거듭제곱으로 누르기) $(c_n)_{n \in \mathbb{Z}}$가 정수로 번호가 붙은 복소수열이고, 실수 $C$와 $\alpha > 2$인 실수 $\alpha$가 있어 $0$이 아닌 모든 정수 $n$에서 $|c_n| \le C/|n|^\alpha$이면, 자연수 $k$에서 $k\bigl(|c_k| + |c_{-k}|\bigr) \le 2C/k^{\alpha - 1}$이고 이 항목의 가정이 성립한다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, real complex numbers and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field, and moduli are those of the entry on the modulus. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, cosine and sine are those of the entry on cosine and sine, and $inx$ for an integer $n$ and a real number $x$ is that of the entry on trigonometric polynomials. The two-sided finite sum $\sum_{n=-N}^{N}$ is that of the entry on two-sided finite sums, and series of real sequences and their convergence are those of the entry on series and partial sums. Real powers $|n|^\alpha$ with positive base are those of the entry on real powers. Differentiability, derivatives, and continuous differentiability of functions $\mathbb{R} \to \mathbb{C}$ are those of the entry on derivatives of complex-valued functions of a real variable with the interval taken to be $\mathbb{R}$. Complex sequences indexed by integers, trigonometric series, symmetric partial sums, convergence and uniform convergence of trigonometric series, and $\lim_{N \to \infty} \sum_{n=-N}^{N}$ are those of the entry on partial sums of a Fourier series, and integrable $2\pi$-periodic functions, real-valuedness, Fourier coefficients $\hat{f}(n)$, and real Fourier coefficients $a_n(f)$, $b_n(f)$ are those of the entry on Fourier coefficients. Writing the coefficients of a derivative as $\widehat{g'}(n)$ follows the entry on Fourier coefficients of the derivative.

In (1)–(4) below, $(c_n)_{n \in \mathbb{Z}}$ is a complex sequence indexed by integers such that the series of the real sequence whose value at a natural number $k$ is $k\bigl(|c_k| + |c_{-k}|\bigr)$ converges. Let $(d_n)$ be the complex sequence indexed by integers whose value at an integer $n$ is $in\,c_n$; thus $d_0 = 0$. Then the following hold.

1. (Hypotheses for the two sequences) For a natural number $k$,
   $$
   \begin{aligned}
   |c_k| + |c_{-k}| &\le k\bigl(|c_k| + |c_{-k}|\bigr), \\
   |d_k| + |d_{-k}| &= k\bigl(|c_k| + |c_{-k}|\bigr).
   \end{aligned}
   $$
   Hence $(c_n)$ and $(d_n)$ both satisfy the hypothesis of (1)–(4) of the entry on absolutely convergent trigonometric series. Let $g$ and $h$ be the limits of (1) of that entry for $(c_n)$ and for $(d_n)$ respectively; that is, for every real number $x$
   $$
   \begin{aligned}
   g(x) &= \lim_{N \to \infty} \sum_{n=-N}^{N} c_n\exp(inx), \\
   h(x) &= \lim_{N \to \infty} \sum_{n=-N}^{N} in\,c_n\exp(inx),
   \end{aligned}
   $$
   $g$ and $h$ are continuous $2\pi$-periodic functions, and the two trigonometric series converge uniformly on $\mathbb{R}$ to $g$ and to $h$ respectively.
2. (Termwise differentiation) $g$ is continuously differentiable and $g' = h$; that is, for every real number $x$
   $$
   g'(x) = \lim_{N \to \infty} \sum_{n=-N}^{N} in\,c_n\exp(inx).
   $$
   Moreover, for every integer $N \ge 0$, the function whose value at $x$ is $\sum_{n=-N}^{N} c_n\exp(inx)$ is continuously differentiable, and the value of its derivative at $x$ is $\sum_{n=-N}^{N} in\,c_n\exp(inx)$.
3. (Coefficients) For every integer $n$, $\hat{g}(n) = c_n$ and $\widehat{g'}(n) = in\,c_n$. For every real number $x$, $g(x + 2\pi) = g(x)$ and $g'(x + 2\pi) = g'(x)$.
4. (Iteration) $(d_n)$ satisfies the hypothesis of this entry, that is, the series of the real sequence whose value at a natural number $k$ is $k\bigl(|d_k| + |d_{-k}|\bigr)$ converges, exactly when the series of the real sequence whose value at a natural number $k$ is $k^2\bigl(|c_k| + |c_{-k}|\bigr)$ converges. In that case, applying (2) to $(d_n)$, $g'$ is continuously differentiable and the value of its derivative at $x$ is $\lim_{N \to \infty} \sum_{n=-N}^{N} (in)^2 c_n\exp(inx)$.
5. (Real form) Suppose a complex number $a_n$ is given for each integer $n \ge 0$ and a complex number $b_n$ for each positive integer $n$, and the series of the real sequence whose value at a natural number $n$ is $n\bigl(|a_n| + |b_n|\bigr)$ converges. The sequence $(c_n)$ defined from $a_n$, $b_n$ as in (5) of the entry on absolutely convergent trigonometric series satisfies the hypothesis of this entry. The function $g$ for that $(c_n)$ is continuously differentiable, and the functions whose value at $x$ is
   $$
   \sum_{n=1}^{N} \bigl(n\,b_n\cos(nx) - n\,a_n\sin(nx)\bigr)
   $$
   for integers $N \ge 0$ converge uniformly on $\mathbb{R}$ to $g'$; that is, for every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ such that for every integer $N \ge N_0$ and every real number $x$ the modulus of the difference between the sum above and $g'(x)$ is less than $\varepsilon$. Moreover $a_0(g') = 0$, and for positive integers $n$, $a_n(g') = n\,b_n$ and $b_n(g') = -n\,a_n$.
6. (Bounding by powers) If $(c_n)_{n \in \mathbb{Z}}$ is a complex sequence indexed by integers and there are a real number $C$ and a real number $\alpha > 2$ with $|c_n| \le C/|n|^\alpha$ for every nonzero integer $n$, then $k\bigl(|c_k| + |c_{-k}|\bigr) \le 2C/k^{\alpha - 1}$ for every natural number $k$ and the hypothesis of this entry holds.
:::

## 직관

대칭 부분합 $\sum_{n=-N}^{N} c_n\exp(inx)$는 삼각다항식이므로 항마다 미분할 수 있고, 미분하면 $n$번째 계수가 $in\,c_n$인 삼각다항식이 됩니다. 문제는 극한을 미분한 것이 미분한 것의 극한과 같은지입니다. 부분합이 고르게 수렴하는 것만으로는 이것이 보장되지 않고, 미분한 부분합도 고르게 수렴해야 합니다. 미분한 계수의 크기 $|in\,c_n| = |n|\,|c_n|$을 보면, 미분한 급수에 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]를 쓰려면 $k(|c_k| + |c_{-k}|)$의 합이 유한해야 합니다. 이 항목의 가정이 바로 그것입니다.

증명은 미분 대신 적분으로 순서를 바꿉니다. 부분합 $G_N$은 $G_N(x) - G_N(0) = \int_0^x G_N'$을 만족하고, 오른쪽의 피적분함수가 $h$로 고르게 수렴하므로 적분도 수렴합니다. 그래서 $g(x) - g(0) = \int_0^x h$이고, 연속함수의 적분을 미분하면 원래 함수가 되므로 $g' = h$입니다.

(4)는 이 정리를 다시 쓸 수 있는 조건입니다. 미분한 계수 $in\,c_n$에 이 항목의 가정을 다시 넣으면 $k^2(|c_k| + |c_{-k}|)$의 합이 유한해야 합니다. 계수가 빨리 줄수록 더 여러 번 항별 미분을 할 수 있습니다.

## 증명

:::idea
부분합의 도함수가 미분한 열의 부분합이라는 것은 삼각다항식의 도함수 공식이다. 부분합에 미적분학의 기본정리를 쓰고 적분과 고른 극한의 순서를 바꾸면 $g(x) - g(0) = \int_0^x h$이고, 연속인 $h$의 적분은 미분하면 $h$이다.
:::

:::hint
$G_N$과 $H_N$을 각각 $(c_n)$과 $(d_n)$의 $N$번째 대칭 부분합으로 두세요. [[trigonometric-polynomial|삼각다항식]]의 (5)가 $G_N' = H_N$을, [[fundamental-theorem-for-complex-valued-functions|복소수값 함수의 미적분학의 기본정리]]의 (1)이 $G_N(x) - G_N(0) = \int_0^x H_N$을 줍니다.
:::

:::hint
(5)에서는 $d_n = in\,c_n$이 $a_n$, $b_n$ 대신 $n\,b_n$, $-n\,a_n$에서 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (5)처럼 정한 열이라는 것을 직접 계산해 보세요.
:::

:::proof
"절대 (n)"은 [[absolutely-convergent-trigonometric-series]], "고른 적분 (n)"은 [[uniform-convergence-and-complex-valued-integrals]], "기본정리 (n)"은 [[fundamental-theorem-for-complex-valued-functions]], "미분 (n)"은 [[derivative-of-complex-valued-function]], "삼각다항식 (n)"은 [[trigonometric-polynomial]], "계수 (n)"은 [[fourier-coefficients]]의 번호이다. $0$ 이상인 정수 $N$에 대하여 $G_N(x) = \sum_{n=-N}^{N} c_n\exp(inx)$, $H_N(x) = \sum_{n=-N}^{N} d_n\exp(inx)$로 둔다.

**1의 증명.** 자연수 $k$에서 $1 \le k$이고 $|c_k| + |c_{-k}| \ge 0$이므로 첫 부등식이 성립한다. [[modulus-of-complex-number]]의 (3), (5)와 $|i| = 1$에 의해 $|d_k| = |ik\,c_k| = k|c_k|$이고 $|d_{-k}| = |{-ik}\,c_{-k}| = k|c_{-k}|$이므로 둘째 등식이 성립한다. 가정과 [[comparison-test|비교 판정법]]의 (2)에 의해 $|c_k| + |c_{-k}|$의 급수는 수렴하고, $|d_k| + |d_{-k}|$의 급수는 가정의 급수 자신이다. 나머지는 절대 (1)과 (3)이다.

**2의 증명.** 삼각다항식 (5)에 의해 $G_N$은 연속미분가능하고 $G_N'(x) = \sum_{n=-N}^{N} in\,c_n\exp(inx) = H_N(x)$이다. 이것이 (2)의 마지막 문장이다. 실수 $x$를 잡자. 기본정리 (1)에 의해 모든 $N$에서
$$
G_N(x) - G_N(0) = \int_0^x H_N
$$
이다(방향 있는 적분이고, $x \le 0$이어도 된다). 절대 (1)에 의해 $j$번째 항이 $H_{j-1}$인 사상의 열은 $\mathbb{R}$ 위에서 $h$로 고르게 수렴하고, 모든 $H_{j-1}$은 연속이므로 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (3)에 의해 $0$과 $x$ 사이에서 적분가능하다. 고른 적분 (4)의 방향 있는 꼴(구간 $\mathbb{R}$, $\alpha = 0$, $\beta = x$)에 의해 $h$는 $0$과 $x$ 사이에서 적분가능하고, $j$번째 항이 $\int_0^x H_{j-1}$인 복소수열은 $\int_0^x h$로 수렴한다. 한편 절대 (1)에 의해 $j$번째 항이 $G_{j-1}(x)$, $G_{j-1}(0)$인 복소수열은 각각 $g(x)$, $g(0)$으로 수렴하므로, [[limit-laws-for-complex-sequences]]의 (1)에 의해 그 차의 수열은 $g(x) - g(0)$으로 수렴한다. 두 수열은 같은 수열이므로 [[convergence-of-complex-sequences]]의 (2)에 의해
$$
g(x) - g(0) = \int_0^x h
$$
이다. $h$는 연속이므로(절대 (3)) 기본정리 (2)를 $I = \mathbb{R}$, $p = 0$에 쓰면 $F(t) = \int_0^t h$로 정한 $F : \mathbb{R} \to \mathbb{C}$는 연속미분가능하고 $F' = h$이다. 모든 $t$에서 $g(t) = F(t) + g(0)$이고, 값이 $g(0)$인 상수함수는 미분 (9)에 의해 연속미분가능하며 도함수가 값이 $0$인 상수함수이므로, 미분 (4)에 의해 $g$는 연속미분가능하고 $g' = h$이다.

**3의 증명.** 절대 (4)를 $(c_n)$과 $(d_n)$에 쓰면 $\hat{g}(n) = c_n$이고 $\hat{h}(n) = d_n = in\,c_n$이며, (2)에 의해 $h = g'$이다. 주기는 절대 (3)이다.

**4의 증명.** (1)의 등식에 의해 자연수 $k$에서 $k\bigl(|d_k| + |d_{-k}|\bigr) = k^2\bigl(|c_k| + |c_{-k}|\bigr)$이므로 두 급수는 같은 수열의 급수이다. 이때 (2)를 $(d_n)$에 쓰면, $(d_n)$에 대한 $g$는 (1)의 $h = g'$이고 그것은 연속미분가능하며, 그 도함수의 값은 $n$에서의 값이 $in\,d_n = (in)^2 c_n$인 열의 삼각급수의 극한이다.

**5의 증명.** 절대 (5)의 증명처럼 양의 정수 $n$에서 $|c_n| + |c_{-n}| \le |a_n| + |b_n|$이므로 $0 \le n\bigl(|c_n| + |c_{-n}|\bigr) \le n\bigl(|a_n| + |b_n|\bigr)$이고, [[comparison-test|비교 판정법]]의 (2)에 의해 $(c_n)$은 이 항목의 가정을 만족한다. (2)에 의해 $g$는 연속미분가능하다. 이제 $a_0' = 0$, 양의 정수 $n$에서 $a_n' = n\,b_n$, $b_n' = -n\,a_n$으로 두자. 양의 정수 $n$에서
$$
\begin{aligned}
d_n &= in\,\frac{a_n - i b_n}{2} \\
&= \frac{n b_n + i n a_n}{2} = \frac{a_n' - i b_n'}{2}, \\
d_{-n} &= -in\,\frac{a_n + i b_n}{2} \\
&= \frac{n b_n - i n a_n}{2} = \frac{a_n' + i b_n'}{2}
\end{aligned}
$$
이고 $d_0 = 0 = a_0'/2$이므로, $(d_n)$은 $a_n'$, $b_n'$에서 절대 (5)처럼 정한 열이다. 자연수 $n$에서 $|a_n'| + |b_n'| = n\bigl(|b_n| + |a_n|\bigr)$이므로 그 급수는 가정의 급수이다. 절대 (5)를 $a_n'$, $b_n'$에 쓰면, $(d_n)$에 대한 극한, 곧 $h = g'$에 대하여 진술의 고른 수렴이 성립하고(오른쪽의 $a_0'/2$는 $0$이다), $a_0(g') = a_0' = 0$, $a_n(g') = a_n' = n\,b_n$, $b_n(g') = b_n' = -n\,a_n$이다.

**6의 증명.** [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (6)의 증명처럼 $C \ge 0$이고 $|c_k| + |c_{-k}| \le 2C\,(k^\alpha)^{-1}$이다. [[real-power]]의 (1)과 (4)의 (ii)에 의해 $k\,(k^\alpha)^{-1} = k^1 k^{-\alpha} = k^{1 - \alpha} = (k^{\alpha - 1})^{-1}$이므로 $k\bigl(|c_k| + |c_{-k}|\bigr) \le 2C\,(k^{\alpha - 1})^{-1}$이다. $\alpha - 1 > 1$이므로 [[p-series|p-급수]]의 (1)과 [[linearity-of-series|급수의 선형성]]의 (2)에 의해 오른쪽의 급수는 수렴하고, [[comparison-test|비교 판정법]]의 (2)에 의해 가정의 급수가 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[$\sin(nx)/n^3$의 급수]
(5)에서 모든 $a_n = 0$, 양의 정수 $n$에서 $b_n = 1/n^3$으로 두면 $n(|a_n| + |b_n|) = 1/n^2$이고, [[comparison-test|비교 판정법]]의 (6)에 의해 그 급수는 수렴합니다. 그래서 $x$에서의 값이 $\sum_{n=1}^{N} \sin(nx)/n^3$인 함수들이 고르게 수렴하는 극한 $g$는 연속미분가능하고, $x$에서의 값이 $\sum_{n=1}^{N} \cos(nx)/n^2$인 함수들이 $g'$으로 고르게 수렴합니다. $a_n(g') = n \cdot n^{-3} = 1/n^2$이고 $b_n(g') = 0$입니다. 미분한 급수에 다시 (4)를 쓰려면 $k^2 \cdot k^{-3} = 1/k$의 합이 유한해야 하는데, 이것은 조화급수라서 발산합니다. 그러므로 이 항목으로는 $g'$이 미분가능한지 알 수 없습니다.
:::

:::counterexample[항별 미분한 급수가 $0$에서 발산하는 $\sin(nx)/n^2$]
$a_n = 0$, $b_n = 1/n^2$이면 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (5)에 의해 $\sum_{n=1}^{N} \sin(nx)/n^2$은 연속인 $2\pi$-주기함수로 고르게 수렴합니다. 그런데 $n(|a_n| + |b_n|) = 1/n$의 급수는 조화급수라서 이 항목의 가정이 성립하지 않습니다. 실제로 항별 미분한 $\sum_{n=1}^{N} \cos(nx)/n$은 $x = 0$에서 $\sum_{n=1}^{N} 1/n$이고, [[harmonic-series-diverges|조화급수의 발산]]에 의해 $N$이 커질 때 수렴하지 않습니다. 급수가 고르게 수렴하는 것만으로는 항별 미분한 급수가 수렴하지 않을 수 있습니다.
:::

## 확인 질문

:::check[$c_n = 2^{-|n|}$이면 $g'$의 $n$번째 계수는?]
$k(|c_k| + |c_{-k}|) = 2k \cdot 2^{-k}$입니다. $k \ge 2$이면 다음 항과의 비가 $\frac{k + 1}{2k} \le \frac34$이므로 [[ratio-test-for-series|급수의 비 판정법]]의 (1)에 의해 이 급수는 수렴하고, (3)에 의해 $\widehat{g'}(n) = in\,2^{-|n|}$입니다. $n = 0$이면 $0$입니다.
:::

:::check[$|c_n| \le 5/|n|^3$이면 $g$는 연속미분가능한가?]
$\alpha = 3 > 2$이므로 (6)에 의해 이 항목의 가정이 성립하고, (2)에 의해 그렇습니다. $k(|c_k| + |c_{-k}|) \le 10/k^2$입니다.
:::
