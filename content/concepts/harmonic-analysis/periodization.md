---
title: 함수의 주기화
title_en: Periodization of a Function
aliases: [주기화, 정수만큼 옮긴 함수의 합, 양쪽으로 절대수렴하는 수열, 양쪽 합의 극한, periodization, periodic summation]
kind: definition
field: harmonic-analysis
msc: ["42A38", "42A16"]
level: undergrad
summary: "알맞게 감소하는 함수 f 를 모든 정수 n 만큼 옮겨 더한 함수 F(x) = lim Σ f(x+n) (n = −N 부터 N 까지의 합의 극한)을 f 의 주기화라 한다. 이 합은 모든 유계인 구간에서 고르게 수렴하고, F 는 연속인 1-주기함수이며, F 의 n번째 푸리에 계수는 f 의 푸리에 변환의 n 에서의 값이다."
requires: [complex-number, complex-field, modulus-of-complex-number, complex-exponential-function, definition-of-pi, symmetric-finite-sum, fourier-partial-sums, convergence-of-complex-sequences, complex-series, absolute-convergence-of-complex-series, sum-of-a-series, periodic-function, fourier-coefficients, function-of-moderate-decrease, fourier-transform, comparison-test, telescoping-sum, uniform-convergence-and-complex-valued-integrals, improper-integral-of-complex-valued-function, integral-of-complex-valued-function, fundamental-theorem-for-complex-valued-functions, periodicity-of-trigonometric-functions, composition-of-continuous-maps, limit-laws-for-complex-sequences, fourier-transform-symmetries]
proof: full
sources:
  - ref: laugesen-harmonic-analysis
    loc: "23장 Periodization and Poisson summation, Definition 23.1 (p.135), Lemma 23.3 (pp.135–136); Theorem 23.5 의 증명의 마지막 두 문단 (p.138); Assignment 3, Problem 19 (p.157); 14장 Fourier transforms: basic properties, Example 14.8 의 2번과 Table 14.1 (pp.81–82)"
    checked: original
    note: "출처는 ℝ^d 의 L¹ 함수에 대해 2πn 만큼 옮긴 값을 더하고 앞에 (2π)^d 를 곱한 것을 주기화라 한다. 이 항목은 d = 1 에서 정수만큼 옮기고 상수를 곱하지 않으므로 주기가 1 이고, 푸리에 변환의 지수에 2π 가 들어 있어 (4)에 다른 상수가 나오지 않는다. 출처 Lemma 23.3 은 급수가 거의 모든 점에서 절대수렴하고 푸리에 계수가 푸리에 변환의 정수에서의 값과 같다고 진술하고 증명을 Problem 19 로 넘긴다. 연속과 고른 수렴은 출처가 Theorem 23.5 의 증명에서 감소 가정 (23.1)로 얻으며 연습(exercise)이라고만 적는다. 예시 '주기화가 상수함수인 삼각형 모양 함수'의 함수는 Example 14.8 의 2번의 함수이고, 출처는 그 변환을 직접 계산한다."
  - ref: limani-uncertainty-principle
    loc: "4.1절 The Fourier transform on the real line, Theorem 4.1 의 증명 (pp.76–77)"
    checked: original
    note: "출처는 급감소함수에 대해 2πk 만큼 옮긴 값을 더하고 2π 를 곱한 함수를 만들어, 급수가 절대수렴하고 고르게 수렴하며 푸리에 계수가 푸리에 변환의 정수에서의 값이라는 것을 항별 적분으로 보인다. (4)의 증명이 같은 길이다. 출처의 계수를 적은 줄에는 적분 앞에 1/(2π) 가 적혀 있지 않다."
  - ref: loeffler-stoll-formalizing-zeta
    loc: "3.1절 Fourier analysis (p.48)"
    checked: original
    note: "출처는 이 항목과 같은 정규화로 F(x) = Σ f(x + k) 를 두고, 연속인 주기함수이고 그 n번째 푸리에 계수가 f 의 푸리에 변환의 n 에서의 값이라고 적는다."
  - ref: mathlib4-fourier-gamma
    loc: "Real.fourierCoeff_tsum_comp_add (Mathlib/Analysis/Fourier/PoissonSummation.lean:46–50)"
    checked: original
    note: "출처의 진술은 정수만큼 옮긴 연속함수의 합의 푸리에 계수가 푸리에 변환의 정수에서의 값이라는 (4)이고, 가정은 모든 콤팩트 집합에서 옮긴 함수의 최대 절댓값의 급수가 수렴한다는 것이다."
status: reviewed
review_note: "2026-12-22 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-22
added: 2026-12-22
---

:::statement
복소수와 $i$는 [[complex-number]], 체 $\mathbb{C}$의 연산과 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]], 복소 지수함수 $\exp$는 [[complex-exponential-function]], 원주율 $\pi$는 [[definition-of-pi]]의 것이다. 양쪽 유한 합 $\sum_{n=-N}^{N}$은 [[symmetric-finite-sum]], 정수로 번호가 붙은 복소수열 $(z_n)_{n \in \mathbb{Z}}$는 [[fourier-partial-sums]], 0부터 번호가 붙은 복소수열과 그 극한은 [[convergence-of-complex-sequences]], 복소수 항의 급수의 합 $\sum_{n=m}^{\infty}$는 [[complex-series]], 그 절대수렴은 [[absolute-convergence-of-complex-series]], 실수 항의 급수의 합은 [[sum-of-a-series]]의 것이다. $p$-주기는 [[periodic-function]], 적분가능한 $2\pi$-주기함수와 그 푸리에 계수 $\hat{G}(n)$은 [[fourier-coefficients]]의 것이고, 알맞게 감소한다는 것과 그 상수는 [[function-of-moderate-decrease]], 푸리에 변환 $\mathsf{F}f$는 [[fourier-transform]]의 것이다.

**양쪽 합의 극한과 절대수렴.** $(z_n)_{n \in \mathbb{Z}}$를 정수로 번호가 붙은 복소수열이라 하자. $N$에서의 값이 $\sum_{n=-N}^{N} z_n$인 0부터 번호가 붙은 복소수열이 수렴할 때 그 극한을
$$
\lim_{N \to \infty} \sum_{n=-N}^{N} z_n
$$
으로 쓴다. $\exp(0) = 1$이므로 이것은 $(z_n)$의 삼각급수가 $0$에서 수렴할 때의 극한과 같은 말, 같은 수이다. $(z_n)$이 **양쪽으로 절대수렴한다**(converges absolutely on both sides)는 것은 정확히 $k$번째 항이 $|z_k| + |z_{-k}|$인 실수열의 급수가 수렴할 때이다.

**주기화.** $f : \mathbb{R} \to \mathbb{C}$가 알맞게 감소하는 함수라 하자. 아래 (2)에 의해 모든 실수 $x$에서
$$
F(x) = \lim_{N \to \infty} \sum_{n=-N}^{N} f(x + n)
$$
이 정해진다. 이 함수 $F : \mathbb{R} \to \mathbb{C}$를 $f$의 **주기화**(periodization)라 한다. 주기화를 나타내는 기호는 따로 두지 않는다.

다음이 성립한다. (1)에서 $(z_n)_{n \in \mathbb{Z}}$는 정수로 번호가 붙은 복소수열이고, (2)–(5)에서 $f$는 상수 $A$로 알맞게 감소하는 함수, $F$는 그 주기화이다.

1. (양쪽으로 절대수렴하는 수열)
   - (i) $(z_n)$이 양쪽으로 절대수렴하면, $n \ge 0$에서 정해진 항 $z_n$의 급수, $n \ge 1$에서 정해진 항 $z_{-n}$의 급수, $k \ge 1$에서 정해진 항 $z_k + z_{-k}$의 급수는 모두 절대수렴하고, 양쪽 합의 극한이 있으며
     $$
     \begin{aligned}
     &\lim_{N \to \infty} \sum_{n=-N}^{N} z_n \\
     &\quad = z_0 + \sum_{k=1}^{\infty} (z_k + z_{-k}) \\
     &\quad = \sum_{n=0}^{\infty} z_n + \sum_{n=1}^{\infty} z_{-n}
     \end{aligned}
     $$
     이다.
   - (ii) $0$이 아닌 모든 정수 $n$에서 $|z_n| \le C/n^2$인 실수 $C$가 있으면 $(z_n)$은 양쪽으로 절대수렴한다.
2. (수렴과 고른 어림) 모든 실수 $x$에서, $n$에서의 값이 $f(x + n)$인 정수로 번호가 붙은 복소수열은 양쪽으로 절대수렴한다. 또 $R$이 양의 실수이고 $N$이 $N \ge 1$, $N \ge 2R$인 정수이면, $|x| \le R$인 모든 실수 $x$에서
   $$
   \Bigl| F(x) - \sum_{n=-N}^{N} f(x + n) \Bigr| \le \frac{8A}{N}
   $$
   이다. 따라서 이 양쪽 유한 합은 $[-R, R]$ 위에서 $F$로 고르게 수렴한다.
3. (연속과 주기) $F$는 연속이고 $1$-주기이다.
4. (푸리에 계수) 모든 정수 $n$에서
   $$
   \begin{aligned}
   &\int_0^1 F(x)\exp(-2\pi i n x)\,dx \\
   &\quad = \mathsf{F}f(n)
   \end{aligned}
   $$
   이다.
5. ($2\pi$-주기함수로 옮기기) $x$에서의 값이 $G(x) = F\bigl(\frac{x}{2\pi}\bigr)$인 함수 $G : \mathbb{R} \to \mathbb{C}$는 연속인 $2\pi$-주기함수이고 적분가능한 $2\pi$-주기함수이다. 모든 실수 $x$에서 $F(x) = G(2\pi x)$이고, 모든 정수 $n$에서 $\hat{G}(n) = \mathsf{F}f(n)$이다.
:::

:::english
Complex numbers, $i$, the operations of the field $\mathbb{C}$, the convention of writing real numbers in place of complex numbers, absolute values, the complex exponential function $\exp$ and the number $\pi$ are those of their entries. The symmetric finite sum $\sum_{n=-N}^{N}$, sequences of complex numbers $(z_n)_{n \in \mathbb{Z}}$ indexed by the integers, sequences of complex numbers indexed from zero and their limits, sums $\sum_{n=m}^{\infty}$ of series of complex terms and their absolute convergence, and sums of series of real terms are those of their entries. The notion of $p$-periodic, integrable $2\pi$-periodic functions and their Fourier coefficients $\hat{G}(n)$, moderate decrease and its constant, and the Fourier transform $\mathsf{F}f$ are those of their entries.

**Limits of two-sided sums and absolute convergence.** Let $(z_n)_{n \in \mathbb{Z}}$ be a sequence of complex numbers indexed by the integers. When the sequence indexed from zero whose value at $N$ is $\sum_{n=-N}^{N} z_n$ converges, its limit is written
$$
\lim_{N \to \infty} \sum_{n=-N}^{N} z_n.
$$
Since $\exp(0) = 1$, this says the same as, and is the same number as, the limit when the trigonometric series of $(z_n)$ converges at $0$. The sequence $(z_n)$ **converges absolutely on both sides** if and only if the series of the real sequence with $k$-th term $|z_k| + |z_{-k}|$ converges.

**Periodization.** Let $f : \mathbb{R} \to \mathbb{C}$ be a function of moderate decrease. By (2) below,
$$
F(x) = \lim_{N \to \infty} \sum_{n=-N}^{N} f(x + n)
$$
is defined for every real $x$. The function $F : \mathbb{R} \to \mathbb{C}$ is called the **periodization** of $f$. No separate symbol is introduced for it.

The following hold. In (1), $(z_n)_{n \in \mathbb{Z}}$ is a sequence of complex numbers indexed by the integers; in (2)–(5), $f$ is of moderate decrease with constant $A$ and $F$ is its periodization.

1. (Sequences converging absolutely on both sides)
   - (i) If $(z_n)$ converges absolutely on both sides, then the series of the terms $z_n$ defined for $n \ge 0$, of the terms $z_{-n}$ defined for $n \ge 1$, and of the terms $z_k + z_{-k}$ defined for $k \ge 1$ all converge absolutely, the limit of the two-sided sums exists, and
     $$
     \begin{aligned}
     &\lim_{N \to \infty} \sum_{n=-N}^{N} z_n \\
     &\quad = z_0 + \sum_{k=1}^{\infty} (z_k + z_{-k}) \\
     &\quad = \sum_{n=0}^{\infty} z_n + \sum_{n=1}^{\infty} z_{-n}.
     \end{aligned}
     $$
   - (ii) If there is a real number $C$ with $|z_n| \le C/n^2$ for every nonzero integer $n$, then $(z_n)$ converges absolutely on both sides.
2. (Convergence and a uniform estimate) For every real $x$, the sequence indexed by the integers with value $f(x + n)$ at $n$ converges absolutely on both sides. Moreover, if $R$ is a positive real number and $N$ is an integer with $N \ge 1$ and $N \ge 2R$, then for every real $x$ with $|x| \le R$
   $$
   \Bigl| F(x) - \sum_{n=-N}^{N} f(x + n) \Bigr| \le \frac{8A}{N}.
   $$
   Hence these symmetric finite sums converge uniformly to $F$ on $[-R, R]$.
3. (Continuity and period) $F$ is continuous and $1$-periodic.
4. (Fourier coefficients) For every integer $n$,
   $$
   \begin{aligned}
   &\int_0^1 F(x)\exp(-2\pi i n x)\,dx \\
   &\quad = \mathsf{F}f(n).
   \end{aligned}
   $$
5. (Passing to a $2\pi$-periodic function) The function $G : \mathbb{R} \to \mathbb{C}$ with value $G(x) = F\bigl(\frac{x}{2\pi}\bigr)$ at $x$ is a continuous $2\pi$-periodic function and an integrable $2\pi$-periodic function. We have $F(x) = G(2\pi x)$ for every real $x$, and $\hat{G}(n) = \mathsf{F}f(n)$ for every integer $n$.
:::

## 직관

실수 전체를 길이가 $1$인 구간 $[n, n + 1)$들로 자른 다음, 모든 조각을 $[0, 1)$ 위로 옮겨 포개어 더한다고 생각해 봅시다. $x$의 자리에는 $f(x), f(x + 1), f(x - 1), \dots$이 쌓이고, 그 합이 주기화 $F(x)$입니다. $x$를 $1$만큼 옮기면 쌓이는 값들의 번호만 하나씩 밀리므로 $F$는 $1$-주기입니다.

포개어 더하는 일은 적분과 잘 맞습니다. $[0, 1]$에서 $F$를 적분하면 조각마다의 $f$의 적분을 모두 더한 것, 곧 실수 전체에서의 $f$의 적분이 됩니다. $\exp(-2\pi i n x)$는 $n$이 정수이면 그 자신이 $1$-주기라서 옮겨도 바뀌지 않습니다. 그래서 $f(x)\exp(-2\pi i n x)$에 같은 계산을 하면 (4)가 나옵니다. $n$ 자리에 정수가 아닌 $\xi$를 넣으면 곱한 진동이 $1$-주기가 아니어서 이 계산은 통하지 않습니다. 주기화가 기억하는 것은 정수에서의 $\mathsf{F}f$의 값뿐입니다.

알맞게 감소한다는 가정은 (2)에 쓰입니다. $x$가 $[-R, R]$에 있고 $k$가 $2R$보다 크면 $x + k$와 $x - k$는 $0$에서 $k/2$ 넘게 떨어져 있어 두 값의 합이 $8A/k^2$ 이하입니다. 이 어림에는 $x$가 나오지 않으므로 수렴이 고르고, 고른 수렴이 $F$의 연속과 항별 적분을 줍니다.

[[fourier-coefficients]] 항목은 $2\pi$-주기함수의 계수를 다루므로, (5)는 변수의 눈금을 $2\pi$배로 바꾸어 두 언어를 이어 줍니다.

## 증명

:::idea
먼 항을 $4A/k^2$으로 눌러 꼬리를 망원 합으로 어림한다. 주기는 $x$를 $x + 1$로 바꾼 유한 합과의 차가 끝의 두 항뿐이라는 것에서, 푸리에 계수는 길이가 $1$인 구간의 적분을 이어 붙이는 것에서 나온다.
:::

:::hint
(4)에서는 $F$ 대신 $h(x) = f(x)\exp(-2\pi i n x)$의 주기화를 먼저 살펴봅니다. $h$도 알맞게 감소합니다.
:::

:::proof
**(1).** (i) $|z_k|$, $|z_{-k}|$, $|z_k + z_{-k}|$는 모두 $|z_k| + |z_{-k}|$ 이하이므로 [[absolute-convergence-of-complex-series]]의 (3)에 의해 $k \ge 1$에서 정해진 항 $z_k$, $z_{-k}$, $z_k + z_{-k}$의 급수는 절대수렴한다. 항 하나를 더한 $n \ge 0$에서 정해진 항 $z_n$의 급수도 절대수렴한다. 양쪽 유한 합의 정의에 의해 $\sum_{n=-N}^{N} z_n = z_0 + \sum_{k=1}^{N}(z_k + z_{-k})$이므로 $N$을 크게 하면 첫째 등식이 나온다. [[complex-series]]의 (5)에 의해 $\sum_{k=1}^{\infty}(z_k + z_{-k}) = \sum_{k=1}^{\infty} z_k + \sum_{k=1}^{\infty} z_{-k}$이고, 그 항목의 (4)에 의해 $z_0 + \sum_{k=1}^{\infty} z_k = \sum_{n=0}^{\infty} z_n$이므로 둘째 등식이 나온다.

(ii) $|z_k| + |z_{-k}| \le 2C/k^2$이고, [[comparison-test]]의 (6)에 의해 $1/k^2$의 급수가 수렴하므로 그 항목의 (2)에 의해 결론이 나온다.

**(2).** 먼저 $N$이 자연수이면
$$
\sum_{k=N+1}^{\infty} \frac{1}{k^2} \le \frac{1}{N}
$$
임을 보인다. $k \ge 2$이면 $\frac{1}{k^2} \le \frac{1}{(k - 1)k} = \frac{1}{k - 1} - \frac{1}{k}$이므로, $M > N$인 정수 $M$에서 [[telescoping-sum]]에 의해 $\sum_{k=N+1}^{M} \frac{1}{k^2} \le \frac{1}{N} - \frac{1}{M} \le \frac{1}{N}$이다. [[sum-of-a-series]]의 (4)의 (ii)에 의해 급수의 합은 부분합들의 상한이므로 결론이 나온다.

$R$과 $N$이 진술과 같고 $|x| \le R$이며 $k \ge N + 1$이라 하자. $R \le N/2 < k/2$이므로 $|x + k| \ge k - R > k/2$이고 $|x - k| \ge k - R > k/2$이다. 따라서 $|f(x + k)|$와 $|f(x - k)|$는 모두
$$
\frac{A}{1 + k^2/4} \le \frac{4A}{k^2}
$$
이하이다.

실수 $x$에 대하여 $R = |x| + 1$로 두고 $N \ge 2R$인 자연수 $N$을 하나 잡으면, $k > N$인 모든 $k$에서 $|f(x + k)| + |f(x - k)| \le 8A/k^2$이다. [[comparison-test]]의 (4)와 (6)에 의해 $f(x + n)$은 양쪽으로 절대수렴하고, (1)에 의해 $F(x)$가 정해진다. 이제 $R$, $N$, $x$가 진술과 같다고 하자. (1)의 (i)과 [[complex-series]]의 (4), [[absolute-convergence-of-complex-series]]의 (3)에 의해
$$
\begin{aligned}
&\Bigl| F(x) - \sum_{n=-N}^{N} f(x + n) \Bigr| \\
&\quad = \Bigl| \sum_{k=N+1}^{\infty} \bigl(f(x + k) + f(x - k)\bigr) \Bigr| \\
&\quad \le \sum_{k=N+1}^{\infty} \frac{8A}{k^2} \le \frac{8A}{N}
\end{aligned}
$$
이다. 오른쪽에 $x$가 없고 $N$이 커지면 $0$으로 가므로 $[-R, R]$ 위에서 고르게 수렴한다.

**(3).** $S_N(x) = \sum_{n=-N}^{N} f(x + n)$으로 두자. $f$가 연속이므로 [[symmetric-finite-sum]]의 (11)의 (i)에 의해 $S_N$은 연속이다. $c < d$인 실수 $c$, $d$에 대하여 $[c, d] \subseteq [-R, R]$인 $R$을 잡으면, (2)와 [[uniform-convergence-and-complex-valued-integrals]]의 (2)에 의해 $F|_{[c, d]}$는 연속이다. $c$, $d$가 임의이므로 [[improper-integral-of-complex-valued-function]]의 (1)의 (iii)에 의해 $F$는 연속이다.

[[symmetric-finite-sum]]의 (8)에 의해
$$
\begin{aligned}
&S_N(x + 1) - S_N(x) \\
&\ = \sum_{n=-N}^{N} \bigl(f(x + n + 1) - f(x + n)\bigr) \\
&\ = f(x + N + 1) - f(x - N)
\end{aligned}
$$
이다. [[function-of-moderate-decrease]]의 (4)에 의해 $f$의 두 끝값은 $0$이므로 $N$이 커지면 오른쪽은 $0$으로 수렴한다. 왼쪽은 [[limit-laws-for-complex-sequences]]의 (7)에 의해 $F(x + 1) - F(x)$로 수렴하므로 $F(x + 1) = F(x)$이다.

**(4).** $w(x) = \exp(-2\pi i n x)$로 두면 [[periodicity-of-trigonometric-functions]]의 (2)에 의해 모든 정수 $k$에서 $w(x + k) = w(x)$이다. $h(x) = f(x)w(x)$는 [[fourier-transform]]의 (1)에 의해 상수 $A$로 알맞게 감소하고, $h(x + k) = f(x + k)w(x)$이므로 $h$의 주기화는 $F(x)w(x)$이다. (2)를 $h$와 $R = 1$에 쓰면 $\sum_{k=-N}^{N} h(x + k)$는 $[0, 1]$ 위에서 $F(x)w(x)$로 고르게 수렴한다. [[uniform-convergence-and-complex-valued-integrals]]의 (4)와 [[symmetric-finite-sum]]의 (11)의 (ii)에 의해
$$
\begin{aligned}
&\int_0^1 F(x)w(x)\,dx \\
&\quad = \lim_{N \to \infty} \sum_{k=-N}^{N} \int_0^1 h(x + k)\,dx
\end{aligned}
$$
이다. $H(t) = \int_0^t h$로 두면 [[fundamental-theorem-for-complex-valued-functions]]의 (3)의 일차 치환과 (2)에 의해 $\int_0^1 h(x + k)\,dx = \int_k^{k+1} h = H(k + 1) - H(k)$이므로, [[symmetric-finite-sum]]의 (8)에 의해
$$
\begin{aligned}
&\sum_{k=-N}^{N} \int_0^1 h(x + k)\,dx \\
&\quad = H(N + 1) - H(-N) \\
&\quad = \int_{-N}^{N+1} h
\end{aligned}
$$
이다. $([-N, N + 1])_{N \ge 1}$은 $\mathbb{R}$의 소진 구간열이므로 [[improper-integral-of-complex-valued-function]]의 (4)의 (ii)에 의해 이 값은 $\int_{-\infty}^{\infty} h = \mathsf{F}f(n)$으로 수렴한다.

**(5).** $x/(2\pi)$는 $x$의 연속함수이므로 [[composition-of-continuous-maps|연속함수의 합성 (위상공간) 항목]]의 (1)에 의해 $G$는 연속이고, $G(x + 2\pi) = F\bigl(\frac{x}{2\pi} + 1\bigr) = G(x)$이다. 연속함수는 닫힌구간에서 적분가능하므로([[integral-of-complex-valued-function]]의 (3)) $G$는 적분가능한 $2\pi$-주기함수이다. $F(x) = G(2\pi x)$는 정의에서 나온다. [[fourier-coefficients]]의 (1)에 의해 적분 구간을 $[0, 2\pi]$로 잡을 수 있고, $g(y) = F(y)\exp(-2\pi i n y)$로 두면 $G(x)\exp(-inx) = g\bigl(\frac{x}{2\pi}\bigr)$이다. [[fundamental-theorem-for-complex-valued-functions]]의 (3)의 일차 치환을 $m = \frac{1}{2\pi}$, $k = 0$으로 쓰면
$$
\begin{aligned}
\hat{G}(n) &= \int_0^{2\pi} \frac{1}{2\pi}\, g\Bigl(\frac{x}{2\pi}\Bigr)dx \\
&= \int_0^1 g = \mathsf{F}f(n)
\end{aligned}
$$
이다. 마지막 등식은 (4)이다.
:::

## 예시와 반례

:::example[주기화가 상수함수인 삼각형 모양 함수]
$|x| \le 1$에서 $f(x) = 1 - |x|$이고 $|x| > 1$에서 $f(x) = 0$인 함수는 연속이고 $[-1, 1]$ 밖에서 $0$이므로 알맞게 감소합니다. $0 \le x < 1$이면 $f(x + n) \ne 0$일 수 있는 정수 $n$은 $0$과 $-1$뿐이고, $f(x) + f(x - 1) = (1 - x) + x = 1$입니다. 그래서 주기화는 값이 $1$인 상수함수입니다. (4)에 의해 $\mathsf{F}f(0) = 1$이고 $0$이 아닌 모든 정수 $n$에서 $\mathsf{F}f(n) = 0$입니다. 변환을 직접 계산하지 않고도 정수에서의 값을 모두 알게 됩니다.
:::

:::counterexample[영함수가 아닌데 주기화가 영함수인 함수]
위의 삼각형 모양 함수를 $f$라 하고 $u(x) = f(x) - f(x - 1)$로 둡니다. $u(0) = 1$이므로 $u$는 영함수가 아닙니다. $f(x - 1)$의 주기화는 $f$의 주기화를 $1$만큼 옮긴 것이라 같은 상수함수이고, 따라서 $u$의 주기화는 $0$입니다. 변환으로 보면 [[fourier-transform-symmetries|옮기기·크기 바꾸기와 푸리에 변환]]의 (1)에 의해 $\mathsf{F}u(\xi) = (1 - \exp(-2\pi i\xi))\,\mathsf{F}f(\xi)$이고, $\xi$가 정수이면 괄호가 $0$입니다. 주기화만 보고 원래 함수를 되찾을 수는 없습니다.
:::

## 확인 질문

:::check[서로 다른 함수의 주기화가 같을 수 있는가?]
있습니다. $f$가 영함수가 아니면 $f(x)$와 $f(x - 1)$은 서로 다른 함수입니다. 같다면 $f$가 $1$-주기이고, 먼 곳에서 $0$으로 가는 주기함수는 영함수뿐이기 때문입니다. 두 함수의 주기화는 (3)에 의해 같습니다.
:::

:::check[f 가 짝함수이면 주기화도 짝함수인가?]
그렇습니다. $f(-x + n) = f(x - n)$이고, [[symmetric-finite-sum]]의 (5)에 의해 양쪽 유한 합은 첨자의 부호를 뒤집어도 같습니다. 따라서 $S_N(-x) = S_N(x)$이고 극한에서 $F(-x) = F(x)$입니다. $F$는 $1$-주기이므로 $F(1 - x) = F(x)$이기도 합니다. 곧 $[0, 1]$에서 $\frac{1}{2}$에 대해 대칭입니다.
:::
