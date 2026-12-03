---
title: 절대수렴하는 삼각급수
title_en: Absolutely Convergent Trigonometric Series
aliases: [삼각급수의 M 판정법, 계수의 합이 수렴하는 삼각급수, 삼각급수의 고른 수렴, absolutely convergent trigonometric series, Weierstrass M-test for trigonometric series]
kind: theorem
field: harmonic-analysis
msc: ["42A20", "42A32"]
level: undergrad
summary: "정수로 번호가 붙은 복소수열 (c_n) 에서 |c_k| + |c_{−k}| 의 급수가 수렴하면, 삼각급수의 대칭 부분합 Σ_{n=−N}^{N} c_n exp(inx) 는 ℝ 위에서 연속인 2π-주기함수 g 로 고르게 수렴하고, 꼬리의 어림 |g(x) − Σ_{n=−N}^{N} c_n exp(inx)| ≤ Σ_{k>N}(|c_k| + |c_{−k}|) 가 성립하며, g 의 푸리에 계수는 ĝ(n) = c_n 이다. 실수 꼴 계수의 판과, |c_n| ≤ C/|n|^α (α > 1) 이면 가정이 성립한다는 것도 진술한다."
requires: [real-number-arithmetic, absolute-value, power-of-a-real-number, sequence, limit-is-unique, series-and-partial-sums, harmonic-series-diverges, geometric-series, comparison-test, linearity-of-series, sum-of-a-series, series-indexed-from-zero, real-power, p-series, complex-number, complex-field, complex-triangle-inequality, modulus-of-complex-number, convergence-of-complex-sequences, complex-series, addition-law-of-complex-exponential, cosine-and-sine, complex-plane-as-metric-space, uniform-convergence, uniform-convergence-and-complex-valued-integrals, integral-of-complex-valued-function, symmetric-finite-sum, periodic-function, trigonometric-polynomial, orthogonality-of-complex-exponentials, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series, Proposition 11.8.4 와 그 앞 문단 (p.196); 11.2절 Swapping limits, 11.2.1소절 Continuity, Example 11.2.5 (p.146), Example 11.2.10 (p.148); 11.8.7소절 Exercises, Exercise 11.8.7, Exercise 11.8.9 (p.206), Exercise 11.8.10 (p.207)"
    checked: original
    note: "Proposition 11.8.4(p.196)는 'Fourier series' Σ c_n e^{inx} 와 상수 C, α > 1 에 대하여 모든 n ∈ ℤ ∖ {0} 에서 |c_n| ≤ C/|n|^α 이면 급수가 ℝ 에서 연속함수로 (절대적으로, 고르게) 수렴한다고 진술한다. 앞 문단(p.196)은 함수에서 급수를 얻는 것을 잠시 잊고 주어진 급수의 극한만 생각한다고 적으므로, 여기의 'Fourier series' 는 아무 계수의 삼각급수이다. 증명은 바이어슈트라스 M 판정법(Theorem 11.2.4)과 p-급수 판정법으로 고르게 수렴하고 Corollary 11.2.8 로 극한이 연속이라는 한 문장이다. (1)–(3)과 (6)이 이 명제이고, 이 항목은 가정을 Σ(|c_k| + |c_{−k}|) 의 수렴으로 두고 대칭 부분합을 0 부터의 급수로 바꾸어 M 판정법을 쓴다. 극한의 푸리에 계수가 c_n 이라는 (4)와 꼬리의 어림 (2)는 Proposition 11.8.4 의 진술에 들어 있지 않다. Example 11.2.5(p.146)는 Σ sin(nx)/n² 이 |sin(nx)/n²| ≤ 1/n² 과 M 판정법으로 ℝ 에서 고르게 수렴한다고 하고, Example 11.2.10(p.148)은 그 극한이 Corollary 11.2.8 로 연속이라 한다. 이 급수는 (5)에서 a_n = 0, b_n = 1/n² 로 둔 것이다. Exercise 11.8.7 a)(p.206)는 |a_n| ≤ C/n^α (α > 1) 인 실수열로 정한 g(x) = Σ a_n sin(nx) 가 연속임을 보이게 한다. (5)와 (6)을 함께 쓰면 나오는 결론이다. Exercise 11.8.9(p.206)는 Σ|c_n| 이 수렴한다는 가정을 두며, (1)의 가정과 같은 꼴이다. Exercise 11.8.10(p.207)은 계수가 e^{−n} 인 사인 급수를 다룬다. 예시 '계수가 $2^{-|n|}$인 삼각급수'와 같은 발상이다."
  - ref: lebl-diffyqs
    loc: "4.3.4소절 Rates of convergence and smoothness, Example 4.3.6 뒤의 문단 (pp.213–214)"
    checked: original
    note: "p.214 는 계수가 1/n² 처럼 (또는 더 빨리) 0 으로 가면 언제나 연속함수를 얻는다고 적고 증명은 적지 않는다. (6)에서 α = 2 로 둔 경우가 이 말의 한 꼴이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 수치와 진술 번호를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{R}$에는 보통 거리를, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 준다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 정수 $n$과 실수 $x$에 대한 $inx$는 [[trigonometric-polynomial]]의 것이다. 양쪽 유한 합 $\sum_{n=-N}^{N}$은 [[symmetric-finite-sum|양쪽 유한 합]]의 것이다. 실수열의 급수와 그 수렴은 [[series-and-partial-sums]], 합 $\sum_{k=1}^{\infty}$와 꼬리의 합 $\sum_{k=N+1}^{\infty}$는 [[sum-of-a-series]], $0$부터의 합 $\sum_{k=0}^{\infty}$는 [[series-indexed-from-zero]]의 것이고, 복소 급수와 절대수렴은 [[complex-series|복소 급수]]의 것이다. 양수 밑의 실수 거듭제곱 $|n|^\alpha$는 [[real-power]]의 것이다. 0부터 번호가 붙은 사상의 열의 함수항 급수와 그 고른 수렴, 합 사상은 [[uniform-convergence-and-complex-valued-integrals|고른 수렴과 복소수값 함수의 적분]]의 것이다. 정수로 번호가 붙은 복소수열, 삼각급수, 대칭 부분합, 삼각급수의 수렴과 고른 수렴, $\lim_{N \to \infty} \sum_{n=-N}^{N}$, 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이고, 적분가능한 $2\pi$-주기함수, 실숫값, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$는 [[fourier-coefficients|푸리에 계수]]의 것이다.

아래 (1)–(4)에서 $(c_n)_{n \in \mathbb{Z}}$는 정수로 번호가 붙은 복소수열이고, 자연수 $k$에서의 값이 $|c_k| + |c_{-k}|$인 실수열의 급수가 수렴한다고 하자. 그 합을
$$
A = \sum_{k=1}^{\infty} \bigl(|c_k| + |c_{-k}|\bigr)
$$
로 쓴다. 또 [[fourier-partial-sums|푸리에 급수의 부분합]]의 (4)의 (iii)처럼 $u_0$을 값이 $c_0$인 상수함수 $\mathbb{R} \to \mathbb{C}$로, 양의 정수 $k$에 대하여 $u_k$를 $x$에서의 값이 $c_k\exp(ikx) + c_{-k}\exp(-ikx)$인 함수 $\mathbb{R} \to \mathbb{C}$로 둔다. 그러면 다음이 성립한다.

1. (절대수렴과 고른 수렴) 모든 실수 $x$에서 $(u_k(x))_{k \ge 0}$의 급수는 절대수렴한다. 0부터 번호가 붙은 사상의 열 $(u_k)_{k \ge 0}$의 함수항 급수의 합 사상을 $g : \mathbb{R} \to \mathbb{C}$라 하면, $(c_n)$의 삼각급수는 $\mathbb{R}$ 위에서 $g$로 고르게 수렴하고, 모든 실수 $x$에서
   $$
   \begin{aligned}
   g(x) &= \lim_{N \to \infty} \sum_{n=-N}^{N} c_n\exp(inx) \\
   &= \sum_{k=0}^{\infty} u_k(x)
   \end{aligned}
   $$
   이다.
2. (꼬리의 어림) $0$ 이상인 모든 정수 $N$과 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\Bigl|\, g(x) - \sum_{n=-N}^{N} c_n\exp(inx) \Bigr| \\
   &\quad \le \sum_{k=N+1}^{\infty} \bigl(|c_k| + |c_{-k}|\bigr)
   \end{aligned}
   $$
   이고, $|g(x)| \le |c_0| + A$이다.
3. (연속과 주기) $g$는 연속이고 $2\pi$-주기이다. 따라서 $g$는 적분가능한 $2\pi$-주기함수이다.
4. (계수) 모든 정수 $n$에서 $\hat{g}(n) = c_n$이다. 따라서 $0$ 이상인 모든 정수 $N$과 모든 실수 $x$에서 $s_N(g; x) = \sum_{n=-N}^{N} c_n\exp(inx)$이고, $g$의 푸리에 급수는 $\mathbb{R}$ 위에서 $g$로 고르게 수렴하며, (2)의 부등식은 $|g(x) - s_N(g; x)|$의 어림이다.
5. (실수 꼴) $0$ 이상인 정수 $n$마다 복소수 $a_n$이, 양의 정수 $n$마다 복소수 $b_n$이 정해져 있고, 자연수 $n$에서의 값이 $|a_n| + |b_n|$인 실수열의 급수가 수렴한다고 하자. $c_0 = a_0/2$로, 양의 정수 $n$에서
   $$
   \begin{gathered}
   c_n = \frac{a_n - i b_n}{2}, \\
   c_{-n} = \frac{a_n + i b_n}{2}
   \end{gathered}
   $$
   로 정한 정수로 번호가 붙은 복소수열 $(c_n)$은 (1)–(4)의 가정을 만족하고, $0$ 이상인 모든 정수 $N$과 모든 실수 $x$에서
   $$
   \begin{aligned}
   &\sum_{n=-N}^{N} c_n\exp(inx) = \frac{a_0}{2} \\
   &\, + \sum_{n=1}^{N} (a_n\cos(nx) + b_n\sin(nx))
   \end{aligned}
   $$
   이다. 따라서 이 $(c_n)$에 대한 (1)의 $g$에 대하여, 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$과 모든 실수 $x$에서 위의 오른쪽과 $g(x)$의 차의 절댓값이 $\varepsilon$보다 작다. 또 $0$ 이상인 $n$에서 $a_n(g) = a_n$, 양의 정수 $n$에서 $b_n(g) = b_n$이다. $a_n$, $b_n$이 모두 실수인 복소수이면 $g$는 실숫값이다.
6. (거듭제곱으로 누르기) $(c_n)_{n \in \mathbb{Z}}$가 정수로 번호가 붙은 복소수열이고, 실수 $C$와 $\alpha > 1$인 실수 $\alpha$가 있어 $0$이 아닌 모든 정수 $n$에서 $|c_n| \le C/|n|^\alpha$이면, 자연수 $k$에서 $|c_k| + |c_{-k}| \le 2C/k^\alpha$이고 (1)–(4)의 가정이 성립한다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, real complex numbers and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field, and moduli are those of the entry on the modulus. $\mathbb{R}$ carries the usual metric and $\mathbb{C}$ the metric of the entry on the complex plane as a metric space. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, cosine and sine are those of the entry on cosine and sine, and $inx$ for an integer $n$ and a real number $x$ is that of the entry on trigonometric polynomials. The two-sided finite sum $\sum_{n=-N}^{N}$ is that of the entry on two-sided finite sums. Series of real sequences and their convergence are those of the entry on series and partial sums, the sum $\sum_{k=1}^{\infty}$ and the sum of a tail $\sum_{k=N+1}^{\infty}$ are those of the entry on the sum of a series, sums from $0$, $\sum_{k=0}^{\infty}$, are those of the entry on series indexed from zero, and complex series and absolute convergence are those of the entry on complex series. Real powers $|n|^\alpha$ with positive base are those of the entry on real powers. Series of functions for sequences of maps indexed from zero, their uniform convergence, and sum maps are those of the entry on uniform convergence and integrals of complex-valued functions. Complex sequences indexed by integers, trigonometric series, symmetric partial sums, convergence and uniform convergence of trigonometric series, $\lim_{N \to \infty} \sum_{n=-N}^{N}$, and partial sums $s_N(f; x)$ are those of the entry on partial sums of a Fourier series, and integrable $2\pi$-periodic functions, real-valuedness, Fourier coefficients $\hat{f}(n)$, and real Fourier coefficients $a_n(f)$, $b_n(f)$ are those of the entry on Fourier coefficients.

In (1)–(4) below, $(c_n)_{n \in \mathbb{Z}}$ is a complex sequence indexed by integers such that the series of the real sequence whose value at a natural number $k$ is $|c_k| + |c_{-k}|$ converges. Write its sum as
$$
A = \sum_{k=1}^{\infty} \bigl(|c_k| + |c_{-k}|\bigr).
$$
As in item (4)(iii) of the entry on partial sums of a Fourier series, let $u_0$ be the constant function $\mathbb{R} \to \mathbb{C}$ with value $c_0$, and for a positive integer $k$ let $u_k$ be the function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is $c_k\exp(ikx) + c_{-k}\exp(-ikx)$. Then the following hold.

1. (Absolute and uniform convergence) For every real number $x$, the series of $(u_k(x))_{k \ge 0}$ converges absolutely. If $g : \mathbb{R} \to \mathbb{C}$ is the sum map of the series of functions of the sequence of maps $(u_k)_{k \ge 0}$ indexed from zero, then the trigonometric series of $(c_n)$ converges uniformly on $\mathbb{R}$ to $g$, and for every real number $x$
   $$
   \begin{aligned}
   g(x) &= \lim_{N \to \infty} \sum_{n=-N}^{N} c_n\exp(inx) \\
   &= \sum_{k=0}^{\infty} u_k(x).
   \end{aligned}
   $$
2. (Tail estimate) For every integer $N \ge 0$ and every real number $x$,
   $$
   \begin{aligned}
   &\Bigl|\, g(x) - \sum_{n=-N}^{N} c_n\exp(inx) \Bigr| \\
   &\quad \le \sum_{k=N+1}^{\infty} \bigl(|c_k| + |c_{-k}|\bigr),
   \end{aligned}
   $$
   and $|g(x)| \le |c_0| + A$.
3. (Continuity and periodicity) $g$ is continuous and $2\pi$-periodic. Hence $g$ is an integrable $2\pi$-periodic function.
4. (Coefficients) $\hat{g}(n) = c_n$ for every integer $n$. Hence $s_N(g; x) = \sum_{n=-N}^{N} c_n\exp(inx)$ for every integer $N \ge 0$ and every real number $x$, the Fourier series of $g$ converges uniformly on $\mathbb{R}$ to $g$, and the inequality in (2) is an estimate of $|g(x) - s_N(g; x)|$.
5. (Real form) Suppose a complex number $a_n$ is given for each integer $n \ge 0$ and a complex number $b_n$ for each positive integer $n$, and the series of the real sequence whose value at a natural number $n$ is $|a_n| + |b_n|$ converges. The complex sequence $(c_n)$ indexed by integers defined by $c_0 = a_0/2$ and, for a positive integer $n$,
   $$
   \begin{gathered}
   c_n = \frac{a_n - i b_n}{2}, \\
   c_{-n} = \frac{a_n + i b_n}{2}
   \end{gathered}
   $$
   satisfies the hypothesis of (1)–(4), and for every integer $N \ge 0$ and every real number $x$
   $$
   \begin{aligned}
   &\sum_{n=-N}^{N} c_n\exp(inx) = \frac{a_0}{2} \\
   &\, + \sum_{n=1}^{N} (a_n\cos(nx) + b_n\sin(nx)).
   \end{aligned}
   $$
   Hence, for the function $g$ of (1) for this $(c_n)$, for every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ such that for every integer $N \ge N_0$ and every real number $x$ the modulus of the difference between the right-hand side above and $g(x)$ is less than $\varepsilon$. Moreover $a_n(g) = a_n$ for $n \ge 0$ and $b_n(g) = b_n$ for positive $n$. If all $a_n$ and $b_n$ are real complex numbers, then $g$ is real-valued.
6. (Bounding by powers) If $(c_n)_{n \in \mathbb{Z}}$ is a complex sequence indexed by integers and there are a real number $C$ and a real number $\alpha > 1$ with $|c_n| \le C/|n|^\alpha$ for every nonzero integer $n$, then $|c_k| + |c_{-k}| \le 2C/k^\alpha$ for every natural number $k$ and the hypothesis of (1)–(4) holds.
:::

## 직관

대칭 부분합 $\sum_{n=-N}^{N} c_n\exp(inx)$는 $c_0$에 $c_k\exp(ikx) + c_{-k}\exp(-ikx)$를 $k = 1$부터 $N$까지 더한 것이고, $|\exp(\pm ikx)| = 1$이므로 이 $k$번째 덩어리의 크기는 $x$와 상관없이 $|c_k| + |c_{-k}|$ 이하입니다. 이 수들의 합이 유한하면 바이어슈트라스의 M 판정법이 그대로 적용되어 급수는 모든 $x$에서 한꺼번에, 곧 고르게 수렴합니다. 부분합은 연속인 $2\pi$-주기함수이므로 그 고른 극한도 그렇습니다.

극한 $g$의 계수를 구하려면 적분과 극한의 순서를 바꿉니다. $\int_{-\pi}^{\pi} g(x)\exp(-inx)\,dx$는 부분합을 넣은 적분의 극한이고, 부분합을 넣은 적분은 $N \ge |n|$이면 직교성에 의해 늘 $2\pi c_n$입니다. 그래서 $\hat{g}(n) = c_n$이고, 이 경우에는 $g$의 푸리에 급수가 처음의 삼각급수 자신입니다. 고른 수렴이 순서 바꾸기를 허락하는 곳이 이 한 단계입니다.

가정이 계수의 크기만 보는 조건이라는 점이 중요합니다. $0$이 아닌 모든 $n$에서 $|c_n| \le 1/n^2$이면 ((6)에서 $C = 1$, $\alpha = 2$) 이 정리가 적용되고, $0$이 아닌 모든 $n$에서 $|c_n| = 1/|n|$이면 $|c_k| + |c_{-k}| = 2/k$의 급수가 발산하므로 가정이 성립하지 않습니다. 가정이 성립하지 않을 때 이 정리는 수렴에 대해 아무것도 말하지 않습니다.

## 증명

:::idea
대칭 부분합을 0부터의 급수 $\sum_{k=0}^{N} u_k(x)$로 보고 $|u_k(x)| \le |c_k| + |c_{-k}|$로 복소 M 판정법을 쓴다. 연속은 고른 극한의 연속, 주기는 부분합의 주기와 극한의 유일성, 계수는 적분과 고른 극한의 교환과 직교성에서 나온다.
:::

:::hint
$|u_k(x)| \le |c_k||\exp(ikx)| + |c_{-k}||\exp(-ikx)|$이고, $|\exp(iy)| = 1$은 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)입니다.
:::

:::hint
(4)에서는 $N \ge |n|$이면 $\int_{-\pi}^{\pi} \sum_{m=-N}^{N} c_m\exp(imx)\exp(-inx)\,dx = 2\pi c_n$이라는 것([[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (2))과, 끝에서부터 값이 모두 $2\pi c_n$인 수열의 극한이 $2\pi c_n$이라는 것을 쓰세요.
:::

:::proof
"부분합 (n)"은 [[fourier-partial-sums]], "고른 적분 (n)"은 [[uniform-convergence-and-complex-valued-integrals]], "계수 (n)"은 [[fourier-coefficients]], "삼각다항식 (n)"은 [[trigonometric-polynomial]], "복소수열 (n)"은 [[convergence-of-complex-sequences]]의 번호이다. $0$ 이상인 정수 $N$에 대하여 $G_N(x) = \sum_{k=0}^{N} u_k(x)$로 두면, 부분합 (4)의 (iii)에 의해 모든 실수 $x$에서
$$
G_N(x) = \sum_{n=-N}^{N} c_n\exp(inx)
$$
이다. 따라서 $G_N$은 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이다.

**1과 2의 증명.** 양의 정수 $k$와 실수 $x$에서 [[complex-triangle-inequality]]의 (2)와 [[modulus-of-complex-number]]의 (3), [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (5)에 의해
$$
\begin{aligned}
|u_k(x)| &\le |c_k|\,|\exp(ikx)| \\
&\quad + |c_{-k}|\,|\exp(-ikx)| \\
&= |c_k| + |c_{-k}|
\end{aligned}
$$
이다($ikx$와 $-ikx$는 순허수 $i\,\iota(kx)$, $i\,\iota(-kx)$이다). 또 $|u_0(x)| = |c_0|$이다. $M_0 = |c_0|$, 양의 정수 $k$에서 $M_k = |c_k| + |c_{-k}|$인 0부터 번호가 붙은 수열 $(M_k)_{k \ge 0}$을 잡으면, 가정과 [[series-indexed-from-zero]]의 (8)($K = 0$)에 의해 그 급수는 수렴하고 $\sum_{k=0}^{\infty} M_k = |c_0| + A$이다. 고른 적분 (3)의 (iv)를 $X = \mathbb{R}$, $(u_k)_{k \ge 0}$, $(M_k)_{k \ge 0}$에 쓰면, 모든 $x$에서 $(u_k(x))_{k \ge 0}$의 급수는 절대수렴하고, 함수항 급수는 합 사상 $g$로 고르게 수렴하며, $-1$ 이상인 모든 정수 $m$과 모든 $x$에서 $|g(x) - G_m(x)| \le \sum_{k=m+1}^{\infty} M_k$이다. 고른 적분의 정의에서 0부터 번호가 붙은 열의 함수항 급수가 고르게 수렴한다는 것은 $j$번째 항이 $G_{j-1}$인 사상의 열이 $g$로 고르게 수렴한다는 것이고, $G_{j-1}$은 $(c_n)$의 $(j - 1)$번째 대칭 부분합이므로, 부분합의 정의에 의해 $(c_n)$의 삼각급수는 $\mathbb{R}$ 위에서 $g$로 고르게 수렴한다. 부분합 (5)에 의해 모든 $x$에서 삼각급수는 $x$에서 $g(x)$로 수렴하고, 합 사상의 정의에 의해 $g(x) = \sum_{k=0}^{\infty} u_k(x)$이다. 이것이 (1)이다. $m = N \ge 0$이면 $k \ge N + 1 \ge 1$에서 $M_k = |c_k| + |c_{-k}|$이므로 위의 부등식이 (2)의 첫 부등식이고, $m = -1$이면 $G_{-1}$은 값이 $0$인 사상이므로 $|g(x)| \le \sum_{k=0}^{\infty} M_k = |c_0| + A$이다.

**3의 증명.** 삼각다항식 (5)에 의해 모든 $G_N$은 연속이다. $\mathbb{R}$는 보통 거리의 거리위상으로 위상공간이므로, 고른 적분 (2)를 $j$번째 항이 $G_{j-1}$인 사상의 열에 쓰면 $g$는 연속이다. 실수 $x$를 잡자. 삼각다항식 (5)에 의해 모든 $N$에서 $G_N(x + 2\pi) = G_N(x)$이다. (1)에 의해 $N$에서의 값이 $G_N(x)$인 수열은 $g(x)$로 수렴하므로, 같은 수열인 $N$에서의 값이 $G_N(x + 2\pi)$인 수열도 $g(x)$로 수렴한다. 곧 $(c_n)$의 삼각급수는 $x + 2\pi$에서 $g(x)$로 수렴한다. (1)에 의해 이 삼각급수는 $x + 2\pi$에서 $g(x + 2\pi)$로도 수렴하므로, 부분합 (5)의 마지막 문장에 의해 $g(x + 2\pi) = g(x)$이다. 따라서 $g$는 $2\pi$-주기이다. $g$는 연속이므로 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (3)에 의해 $[-\pi, \pi]$에서 적분가능하고, $g$는 적분가능한 $2\pi$-주기함수이다.

**4의 증명.** 정수 $n$을 고정하자. 자연수 $j$에 대하여 $\varphi_j : [-\pi, \pi] \to \mathbb{C}$를 $\varphi_j(x) = G_{j-1}(x)\exp(-inx)$로, $\varphi : [-\pi, \pi] \to \mathbb{C}$를 $\varphi(x) = g(x)\exp(-inx)$로 두자. [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (2)에 의해 $\varphi_j$는 적분가능하고, $j - 1 \ge |n|$이면 $\int_{-\pi}^{\pi} \varphi_j = 2\pi c_n$이다. 양의 실수 $\varepsilon$을 잡자. (1)과 [[uniform-convergence|고른 수렴]]의 정의에 의해 자연수 $M$이 있어 $j \ge M$인 모든 $j$와 모든 실수 $x$에서 $|G_{j-1}(x) - g(x)| < \varepsilon$이고, $|\exp(-inx)| = 1$이므로
$$
\begin{aligned}
|\varphi_j(x) - \varphi(x)| &= |G_{j-1}(x) - g(x)| \\
&< \varepsilon
\end{aligned}
$$
이다. 곧 $(\varphi_j)$는 $\varphi$로 고르게 수렴한다. 고른 적분 (4)에 의해 $j$번째 항이 $\int_{-\pi}^{\pi} \varphi_j$인 복소수열은 $\int_{-\pi}^{\pi} \varphi$로 수렴한다. 한편 이 수열은 $j \ge |n| + 1$이면 값이 $2\pi c_n$이므로, 복소수열 (1)에 의해 $2\pi c_n$으로도 수렴한다. 복소수열 (2)에 의해 $\int_{-\pi}^{\pi} g(x)\exp(-inx)\,dx = 2\pi c_n$이고, $2\pi$로 나누면 $\hat{g}(n) = c_n$이다. $s_N(g; x)$의 정의에 이것을 넣으면 $s_N(g; x) = G_N(x)$이므로, 나머지 문장은 (1)과 (2)이다.

**5의 증명.** 양의 정수 $n$에서 [[complex-triangle-inequality]]의 (2)와 [[modulus-of-complex-number]]의 (3), (5), $|i| = 1$에 의해 $|c_n| \le (|a_n| + |b_n|)/2$이고 $|c_{-n}| \le (|a_n| + |b_n|)/2$이므로 $0 \le |c_n| + |c_{-n}| \le |a_n| + |b_n|$이다. [[comparison-test|비교 판정법]]의 (2)에 의해 $|c_k| + |c_{-k}|$의 급수는 수렴한다. 삼각다항식 (4)의 (ii)에 의해 $x$에서의 값이 오른쪽인 함수는 이 $c_{-N}, \dots, c_N$이 나타내는 삼각다항식이므로 진술의 등식이 성립한다. 그러면 (1)과 부분합 (4)의 (ii)에 의해 $\varepsilon$에 관한 문장이 나온다. (4)와 계수 (4)의 (i)에 의해 $a_0(g) = 2\hat{g}(0) = a_0$이고, 양의 정수 $n$에서
$$
\begin{aligned}
a_n(g) &= c_n + c_{-n} = a_n, \\
b_n(g) &= i(c_n - c_{-n}) = i(-i\,b_n) = b_n
\end{aligned}
$$
이다. $a_n$, $b_n$이 모두 실수인 복소수이면, 삼각다항식 (4)의 (iii)에 의해 모든 $N$과 $x$에서 $G_N(x)$는 실수인 복소수, 곧 $\operatorname{Im} G_N(x) = 0$이다. 복소수열 (6)의 (ii)에 의해 $N$에서의 값이 $\operatorname{Im} G_N(x)$인 수열은 $\operatorname{Im} g(x)$로 수렴하는데, 이 수열의 항은 모두 $0$이므로 [[limit-is-unique]]에 의해 $\operatorname{Im} g(x) = 0$이다. 따라서 $g$는 실숫값이다.

**6의 증명.** $n = 1$에서 $0 \le |c_1| \le C/1^\alpha = C$이므로 $C \ge 0$이다. 자연수 $k$에서 $|-k| = k$이므로 $|c_k| + |c_{-k}| \le 2C/k^\alpha = 2C\,(k^\alpha)^{-1}$이다. $\alpha > 1$이므로 [[p-series|p-급수]]의 (1)에 의해 $(k^\alpha)^{-1}$의 급수는 수렴하고, [[linearity-of-series|급수의 선형성]]의 (2)에 의해 $2C(k^\alpha)^{-1}$의 급수도 수렴한다. [[comparison-test|비교 판정법]]의 (2)에 의해 $|c_k| + |c_{-k}|$의 급수는 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[계수가 $2^{-|n|}$인 삼각급수]
$c_n = 2^{-|n|}$, 곧 $(1/2)^{|n|}$으로 두면 자연수 $k$에서 $|c_k| + |c_{-k}| = 2 \cdot 2^{-k}$이고, [[geometric-series|등비급수]]에 의해 이 급수는 수렴하며 $A = 2\sum_{k=1}^{\infty} 2^{-k} = 2$입니다. 그래서 (1)–(4)에 의해 삼각급수는 연속인 $2\pi$-주기함수 $g$로 고르게 수렴하고, $\hat{g}(n) = 2^{-|n|}$이며, (2)에 의해 모든 $x$에서 $|g(x)| \le 1 + 2 = 3$입니다. $x = 0$에서는 대칭 부분합이 $1 + 2\sum_{k=1}^{N} 2^{-k} = 3 - 2^{1-N}$이므로 $g(0) = 3$이고, 이 어림에서 등호가 성립합니다. 꼬리의 어림 (2)는 $N = 2$에서 $\sum_{k=3}^{\infty} 2 \cdot 2^{-k} = 1/2$이고, $x = 0$에서 실제 차 $3 - (3 - 2^{-1}) = 1/2$과 같습니다.
:::

:::counterexample[계단함수 $h$의 계수에는 이 정리를 쓸 수 없다]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (6)에 의해 계단함수 $h$의 계수는 홀수 $k$에서 $|\hat{h}(k)| + |\hat{h}(-k)| = 4/(\pi k)$이고 짝수 $k$에서 $0$입니다. 그래서 $|\hat{h}(k)| + |\hat{h}(-k)|$의 급수의 $(2K - 1)$번째 부분합은 $\sum_{j=1}^{K} \frac{4}{\pi(2j - 1)}$이고, $\frac{1}{2j - 1} \ge \frac{1}{2j}$이므로 이것은 $\frac{2}{\pi}\sum_{j=1}^{K} \frac{1}{j}$ 이상입니다. [[harmonic-series-diverges|조화급수의 발산]]과 [[comparison-test|비교 판정법]]의 (1)에 의해 조화급수의 부분합은 위로 유계가 아니므로, 이 부분합들도 위로 유계가 아니고 급수는 발산합니다. $h$는 이 항목의 가정을 만족하지 않습니다.
:::

## 확인 질문

:::check[$c_n = 1/(1 + n^2)$이면 (6)의 $C$와 $\alpha$로 무엇을 잡을 수 있는가?]
$n \ne 0$이면 $1 + n^2 > n^2 = |n|^2$이므로 $|c_n| < 1/|n|^2$입니다. $C = 1$, $\alpha = 2$로 잡으면 됩니다. 그래서 이 삼각급수는 연속인 $2\pi$-주기함수로 고르게 수렴하고, 그 함수의 $n$번째 계수는 $1/(1 + n^2)$입니다.
:::

:::check[(5)에서 $a_0 = 2$이고 나머지 $a_n$, $b_n$이 모두 $0$이면 $g$는?]
$c_0 = 1$이고 나머지 $c_n$은 $0$이므로 모든 대칭 부분합의 값이 $1$입니다. 그래서 $g$는 값이 $1$인 상수함수이고, $a_0(g) = 2$입니다.
:::
