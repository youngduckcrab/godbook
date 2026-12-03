---
title: 페예르 평균
title_en: Fejér Means
aliases: [체사로 평균, 체사로 합, 산술 평균의 열, σ_N(f; x), Fejér mean, Cesàro mean, Cesàro means of Fourier series]
kind: definition
field: harmonic-analysis
msc: ["42A24"]
level: undergrad
summary: "0부터 번호가 붙은 복소수열의 처음 N개 항의 평균을 N번째 체사로 평균이라 하고, 수렴하는 수열의 체사로 평균은 같은 극한으로 수렴하지만 거꾸로는 아니라는 것((−1)^k)을 진술한다. 적분가능한 2π-주기함수 f 의 부분합 s_0(f; x), …, s_{N−1}(f; x) 의 평균 σ_N(f; x) 를 페예르 평균이라 하고, 계수가 (1 − |n|/N)f̂(n) 인 삼각다항식이라는 것, 페예르 핵과의 적분 꼴, 반 주기 위의 꼴, 선형성, |f| ≤ B 이면 |σ_N(f; x)| ≤ B 라는 것과 실숫값 f 의 값의 범위가 지켜진다는 것을 진술한다."
requires: [recursion-theorem, mathematical-induction, even-and-odd, real-number-arithmetic, archimedean-property, series-indexed-from-zero, linearity-and-order-of-finite-sums, riemann-integral, linearity-of-the-integral, monotonicity-of-the-integral, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, complex-finite-sum, convergence-of-complex-sequences, addition-law-of-complex-exponential, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, periodic-function, integral-of-periodic-function, complex-valued-products-and-integration-by-parts, symmetric-finite-sum, trigonometric-polynomial, orthogonality-of-complex-exponentials, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, dirichlet-kernel, fourier-partial-sum-as-integral, fejer-kernel]
sources:
  - ref: lebl-basic-analysis
    loc: "2.6절 More on series, 2.6.6소절 Exercises, Exercise 2.6.11 앞의 문단과 Exercise 2.6.11 (p.111)"
    checked: original
    note: "출처는 실수 급수의 부분합 s_n 에 대하여 (s_1 + s_2 + ⋯ + s_n)/n 이 수렴하면 급수가 'Cesàro summable' 이라고 정의하고(p.111), Exercise 2.6.11 (a) 에서 수렴하는 급수는 같은 값으로 Cesàro summable 이라는 것을, (b) 에서 Σ(−1)ⁿ 이 −1/2 로 Cesàro summable 이라는 것을 보이라고 한다(p.111). 이 항목의 (1)의 (i)은 (a) 를 급수 대신 복소수열에 대해 진술하고 증명한 것이고, (1)의 (ii)의 수열 (−1)^k 는 (b) 와 같은 발상이다. 출처의 평균은 1 부터 번호를 붙인 부분합의 평균이고, 이 항목은 0 부터 번호를 붙인 수열 s_0, …, s_{N−1} 의 평균으로 쓴다."
  - ref: lebl-basic-analysis-2
    loc: "11.7절 The Stone–Weierstrass theorem, 11.7.1소절 Weierstrass approximation, Theorem 11.7.1 의 증명 (pp.179–182); 11.8절 Fourier series, 11.8.2소절 Fourier series (p.194); 11.8.4소절 The Dirichlet kernel and approximate delta functions (p.201)"
    checked: original
    note: "페예르라는 이름과 부분합의 평균 σ_N(f; x) 는 출처에 없다(이 책과 Lebl, Basic Analysis I, Notes on Diffy Qs 에서 'Fejér', 'Fejer', 'Cesàro', 'Cesaro', 'arithmetic mean' 으로 찾았고, 'Cesàro' 는 Basic Analysis I 의 본문에서 p.111 에만 나온다). (3)의 적분 꼴은 11.8.4소절이 s_N(f; x) 를 (1/2π)∫ f(x − t)D_N(t)dt 로 적는 계산(p.201)을 디리클레 핵 대신 그 평균인 페예르 핵으로 한 것이다. (6)의 증명은 K_N ≥ 0 으로 피적분함수의 절댓값을 B K_N 으로 누른다. Theorem 11.7.1 의 증명이 q_n(t) ≥ 0 과 ∫q_n = 1 로 |∫(g(x + t) − g(x))q_n(t)dt| 를 ∫|g(x + t) − g(x)|q_n(t)dt 로 누르는 것(p.181)과 같은 꼴의 어림이다. 출처는 11.8.2소절(p.194)에서 대칭 부분합의 극한 말고도 더 많은 경우에 수렴을 얻는 급수의 합의 방법이 있지만 다루지 않는다고 적는다('There are other ways we can sum the series ... but we refrain from discussing those')."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 유일성의 '출처에 없다'를 Lebl II 11.8절과 연습문제에서 다시 찾고 페예르 평균의 수치 넷을 다시 계산해 표본 확인했다."
added: 2026-12-03
---

:::statement
0부터 번호가 붙은 복소수열 $(s_k)_{k \ge 0}$과 그 수렴, 극한은 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 것이고, $0$부터의 복소수의 합 $\sum_{k=0}^{N-1}$은 [[complex-finite-sum]]의 (8)의 것이다(첨자 이름은 $k$로 쓴다). 복소수, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-number]]와 [[complex-field]], 켤레는 [[complex-conjugate]]의 것이다. 적분가능한 $2\pi$-주기함수, 실숫값, 푸리에 계수 $\hat{f}(n)$은 [[fourier-coefficients|푸리에 계수]], 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]], 페예르 핵 $K_N$은 [[fejer-kernel|페예르 핵]]의 것이다. 양쪽 유한 합은 [[symmetric-finite-sum|양쪽 유한 합]], 삼각다항식과 그것을 나타내는 계수, $inx$는 [[trigonometric-polynomial|삼각다항식]], 삼각다항식의 $n$번째 계수는 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (4)의 (ii)의 것이다. 정의역이 $\mathbb{R}$인 복소수값 함수의 적분은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다.

**체사로 평균.** $(s_k)_{k \ge 0}$을 0부터 번호가 붙은 복소수열, $N$을 자연수라 하자. 복소수
$$
\frac{1}{N}\sum_{k=0}^{N-1} s_k
$$
를 $(s_k)_{k \ge 0}$의 $N$번째 **체사로 평균**(Cesàro mean)이라 한다. 곧 처음 $N$개 항 $s_0, \dots, s_{N-1}$의 평균이다. [[recursion-theorem|재귀 정리]]의 (1)에 의해 $N$번째 항이 $N$번째 체사로 평균인 복소수열이 있고, 이것을 $(s_k)_{k \ge 0}$의 **체사로 평균의 열**이라 한다. 체사로 평균에는 따로 기호를 두지 않는다.

**페예르 평균.** $f$를 적분가능한 $2\pi$-주기함수, $N$을 자연수, $x$를 실수라 하자. 복소수
$$
\sigma_N(f; x) = \frac{1}{N}\sum_{k=0}^{N-1} s_k(f; x)
$$
를 $f$의 $x$에서의 $N$번째 **페예르 평균**(Fejér mean)이라 한다. 곧 $k$에서의 값이 $s_k(f; x)$인 0부터 번호가 붙은 복소수열의 $N$번째 체사로 평균이다. 기호 $\sigma_N(f; x)$는 늘 두 자리를 함께 적고, $x$에서의 값이 $\sigma_N(f; x)$인 함수 $\mathbb{R} \to \mathbb{C}$를 $f$의 $N$번째 페예르 평균이라고도 한다.

다음이 성립한다. 아래에서 $f$, $g$는 적분가능한 $2\pi$-주기함수, $w$는 복소수, $N$은 자연수, $x$는 실수이다.

1. (체사로 평균과 수렴)
   - (i) $(s_k)_{k \ge 0}$이 복소수 $L$로 수렴하면, 그 체사로 평균의 열도 $L$로 수렴한다.
   - (ii) (거꾸로는 성립하지 않는다) $s_k = (-1)^k$로 둔 0부터 번호가 붙은 복소수열의 $N$번째 체사로 평균은 $N$이 짝수이면 $0$, 홀수이면 $1/N$이다. 이 체사로 평균의 열은 $0$으로 수렴하지만 $(s_k)_{k \ge 0}$은 발산한다.
2. (계수의 꼴)
   $$
   \begin{aligned}
   &\sigma_N(f; x) \\
   &\quad = \sum_{n=-(N-1)}^{N-1} \Bigl(1 - \frac{|n|}{N}\Bigr)\hat{f}(n) \\
   &\qquad\qquad \cdot \exp(inx)
   \end{aligned}
   $$
   이다. 따라서 $x$에서의 값이 $\sigma_N(f; x)$인 함수는 차수가 $N - 1$ 이하인 삼각다항식이고, 그 $n$번째 계수는 $|n| \le N - 1$이면 $(1 - |n|/N)\hat{f}(n)$, $|n| \ge N$이면 $0$이다. 이 함수는 연속인 $2\pi$-주기함수이고 적분가능한 $2\pi$-주기함수이다. $\sigma_1(f; x) = \hat{f}(0)$이다. $|n| \le N - 1$인 모든 정수 $n$에서 $\hat{f}(n) = \hat{g}(n)$이면 모든 실수 $x$에서 $\sigma_N(f; x) = \sigma_N(g; x)$이다.
3. (페예르 핵과의 적분) 모든 복소수 $c$에 대하여, $t$에서의 값이 $(f(x - t) - c)K_N(t)$인 함수 $\mathbb{R} \to \mathbb{C}$는 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하며
   $$
   \begin{aligned}
   &\sigma_N(f; x) - c \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} \bigl(f(x - t) - c\bigr) \\
   &\qquad\qquad \cdot K_N(t)\,dt
   \end{aligned}
   $$
   이다. 특히 $c = 0$이면 $\sigma_N(f; x) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x - t)K_N(t)\,dt$이다. 여기서 $K_N(t)$는 복소수 자리에 쓴 실수, 곧 $\iota(K_N(t))$이다.
4. (반 주기 위의 꼴) 모든 복소수 $a$, $b$에 대하여, $\psi(t) = \bigl(f(x + t) - a\bigr) + \bigl(f(x - t) - b\bigr)$로 두면 $t$에서의 값이 $\psi(t)K_N(t)$인 함수는 모든 닫힌구간에서 적분가능하고
   $$
   \begin{aligned}
   &\sigma_N(f; x) - \frac{a + b}{2} \\
   &\quad = \frac{1}{2\pi}\int_0^\pi \psi(t)K_N(t)\,dt
   \end{aligned}
   $$
   이다.
5. (선형성과 켤레)
   $$
   \begin{aligned}
   &\sigma_N(f + g; x) \\
   &\quad = \sigma_N(f; x) + \sigma_N(g; x), \\
   &\sigma_N(f - g; x) \\
   &\quad = \sigma_N(f; x) - \sigma_N(g; x), \\
   &\sigma_N(wf; x) = w\,\sigma_N(f; x)
   \end{aligned}
   $$
   이고, $\sigma_N(\overline{f}; x) = \overline{\sigma_N(f; x)}$이다.
6. (크기) 실수 $B$가 모든 실수 $y$에서 $|f(y)| \le B$를 만족하면 $|\sigma_N(f; x)| \le B$이다.
7. (실숫값) $f$가 실숫값이면 $\sigma_N(f; x)$는 실수인 복소수이다. 또 $f = \iota \circ u$인 실함수 $u$와 실수 $m$, $M$이 모든 실수 $y$에서 $m \le u(y) \le M$을 만족하면, $\sigma_N(f; x) = \iota(r)$이고 $m \le r \le M$인 실수 $r$이 있다.
:::

:::english
Sequences of complex numbers indexed from zero $(s_k)_{k \ge 0}$, their convergence and limits are those of item (6) of the entry on convergence of complex sequences, and sums of complex numbers from zero $\sum_{k=0}^{N-1}$ are those of item (8) of the entry on finite sums of complex numbers (with the index written $k$). Complex numbers, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entries on complex numbers and on the complex field, and conjugates are those of the entry on the complex conjugate. Integrable $2\pi$-periodic functions, real-valued functions and Fourier coefficients $\hat{f}(n)$ are those of the entry on Fourier coefficients, partial sums $s_N(f; x)$ are those of the entry on partial sums of Fourier series, and the Fejér kernel $K_N$ is that of the entry on the Fejér kernel. Symmetric finite sums are those of the entry on symmetric finite sums; trigonometric polynomials, the coefficients representing them, and $inx$ are those of the entry on trigonometric polynomials; and the $n$th coefficient of a trigonometric polynomial is that of item (4)(ii) of the entry on orthogonality of complex exponentials. Integrals of complex-valued functions with domain $\mathbb{R}$ are those of the entry on integrals of complex-valued functions.

**Cesàro means.** Let $(s_k)_{k \ge 0}$ be a sequence of complex numbers indexed from zero and let $N$ be a natural number. The complex number
$$
\frac{1}{N}\sum_{k=0}^{N-1} s_k
$$
is called the $N$th **Cesàro mean** of $(s_k)_{k \ge 0}$; it is the average of the first $N$ terms $s_0, \dots, s_{N-1}$. By item (1) of the recursion theorem there is a complex sequence whose $N$th term is the $N$th Cesàro mean; it is called the **sequence of Cesàro means** of $(s_k)_{k \ge 0}$. No separate symbol is used for Cesàro means.

**Fejér means.** Let $f$ be an integrable $2\pi$-periodic function, $N$ a natural number and $x$ a real number. The complex number
$$
\sigma_N(f; x) = \frac{1}{N}\sum_{k=0}^{N-1} s_k(f; x)
$$
is called the $N$th **Fejér mean** of $f$ at $x$; it is the $N$th Cesàro mean of the sequence indexed from zero whose value at $k$ is $s_k(f; x)$. The symbol $\sigma_N(f; x)$ is always written with both slots, and the function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is $\sigma_N(f; x)$ is also called the $N$th Fejér mean of $f$.

The following hold. Below, $f$ and $g$ are integrable $2\pi$-periodic functions, $w$ is a complex number, $N$ is a natural number and $x$ is a real number.

1. (Cesàro means and convergence)
   - (i) If $(s_k)_{k \ge 0}$ converges to a complex number $L$, then its sequence of Cesàro means also converges to $L$.
   - (ii) (The converse fails) For the sequence indexed from zero with $s_k = (-1)^k$, the $N$th Cesàro mean is $0$ if $N$ is even and $1/N$ if $N$ is odd. This sequence of Cesàro means converges to $0$, but $(s_k)_{k \ge 0}$ diverges.
2. (Form in coefficients)
   $$
   \begin{aligned}
   &\sigma_N(f; x) \\
   &\quad = \sum_{n=-(N-1)}^{N-1} \Bigl(1 - \frac{|n|}{N}\Bigr)\hat{f}(n) \\
   &\qquad\qquad \cdot \exp(inx).
   \end{aligned}
   $$
   Hence the function whose value at $x$ is $\sigma_N(f; x)$ is a trigonometric polynomial of degree at most $N - 1$, whose $n$th coefficient is $(1 - |n|/N)\hat{f}(n)$ if $|n| \le N - 1$ and $0$ if $|n| \ge N$. This function is a continuous $2\pi$-periodic function and an integrable $2\pi$-periodic function. $\sigma_1(f; x) = \hat{f}(0)$. If $\hat{f}(n) = \hat{g}(n)$ for every integer $n$ with $|n| \le N - 1$, then $\sigma_N(f; x) = \sigma_N(g; x)$ for every real number $x$.
3. (Integral against the Fejér kernel) For every complex number $c$, the function $\mathbb{R} \to \mathbb{C}$ whose value at $t$ is $(f(x - t) - c)K_N(t)$ is $2\pi$-periodic and integrable on every closed interval, and
   $$
   \begin{aligned}
   &\sigma_N(f; x) - c \\
   &\quad = \frac{1}{2\pi}\int_{-\pi}^{\pi} \bigl(f(x - t) - c\bigr) \\
   &\qquad\qquad \cdot K_N(t)\,dt.
   \end{aligned}
   $$
   In particular, for $c = 0$, $\sigma_N(f; x) = \frac{1}{2\pi}\int_{-\pi}^{\pi} f(x - t)K_N(t)\,dt$. Here $K_N(t)$ is a real number written in place of a complex number, that is, $\iota(K_N(t))$.
4. (Form over half a period) For all complex numbers $a$, $b$, put $\psi(t) = \bigl(f(x + t) - a\bigr) + \bigl(f(x - t) - b\bigr)$. Then the function whose value at $t$ is $\psi(t)K_N(t)$ is integrable on every closed interval, and
   $$
   \begin{aligned}
   &\sigma_N(f; x) - \frac{a + b}{2} \\
   &\quad = \frac{1}{2\pi}\int_0^\pi \psi(t)K_N(t)\,dt.
   \end{aligned}
   $$
5. (Linearity and conjugation)
   $$
   \begin{aligned}
   &\sigma_N(f + g; x) \\
   &\quad = \sigma_N(f; x) + \sigma_N(g; x), \\
   &\sigma_N(f - g; x) \\
   &\quad = \sigma_N(f; x) - \sigma_N(g; x), \\
   &\sigma_N(wf; x) = w\,\sigma_N(f; x),
   \end{aligned}
   $$
   and $\sigma_N(\overline{f}; x) = \overline{\sigma_N(f; x)}$.
6. (Size) If a real number $B$ satisfies $|f(y)| \le B$ for every real number $y$, then $|\sigma_N(f; x)| \le B$.
7. (Real values) If $f$ is real-valued, then $\sigma_N(f; x)$ is a real complex number. Moreover, if $f = \iota \circ u$ for a real function $u$ and real numbers $m$, $M$ satisfy $m \le u(y) \le M$ for every real number $y$, then $\sigma_N(f; x) = \iota(r)$ for a real number $r$ with $m \le r \le M$.
:::

## 직관

수열이 한 값 $L$에 가까워지면, 처음 몇 항이 $L$에서 멀어도 항이 쌓일수록 그 몇 항의 몫은 평균에서 작아집니다. (1)의 (i)이 이것입니다. 평균은 수열보다 얌전하기도 합니다. $1, -1, 1, -1, \dots$은 어디로도 가지 않지만, 평균은 $1, 0, \frac{1}{3}, 0, \frac{1}{5}, \dots$으로 $0$에 다가갑니다. 그래서 평균의 열이 수렴해도 수열 자신은 발산할 수 있습니다((1)의 (ii)).

푸리에 급수의 부분합에 이 평균을 쓴 것이 페예르 평균입니다. 부분합 $s_k(f; x)$는 $|n| \le k$인 계수를 모두 그대로 쓰고 그 밖의 계수를 버리는데, $s_0, \dots, s_{N-1}$을 평균하면 $\hat{f}(n)\exp(inx)$는 $|n| \le k$인 $k$, 곧 $N - |n|$개의 부분합에만 들어 있으므로 가중치 $1 - |n|/N$을 받습니다((2)). 높은 번호의 계수를 한꺼번에 자르지 않고 차츰 줄여 쓰는 셈입니다.

적분으로 보면, 부분합이 디리클레 핵 $D_k$를 무게로 쓴 평균이었듯이 페예르 평균은 그 무게들의 평균인 페예르 핵 $K_N$을 무게로 쓴 평균입니다((3)). $K_N$은 $0$ 이상이고 한 주기의 평균이 $1$이므로, $\sigma_N(f; x)$는 $f(x - t)$들의 진짜 가중 평균이 됩니다. 가중 평균은 값들의 범위를 넘지 않으므로 $|f| \le B$이면 $|\sigma_N(f; x)| \le B$이고((6)), 실숫값 $f$가 $m$과 $M$ 사이에 있으면 $\sigma_N(f; x)$도 그렇습니다((7)). 디리클레 핵은 $N \ge 1$이면 음수 값도 가지므로, 부분합은 $|f| \le B$여도 절댓값이 $B$를 넘을 수 있습니다(아래 확인 질문).

## 증명

:::idea
(1)의 (i)은 앞의 유한 개 항과 나머지를 나누어 어림한다. (2)는 페예르 핵의 계수 계산과 같은 귀납이다. (3)과 (4)는 부분합마다의 적분 꼴을 $k = 0, \dots, N - 1$에 대해 더하고 $N$으로 나눈 것이다. (6)과 (7)은 $K_N \ge 0$과 $\frac{1}{2\pi}\int_{-\pi}^{\pi} K_N = 1$에서 나온다.
:::

:::hint
(3)을 보일 때, $A_N(t) = D_0(t) + \dots + D_{N-1}(t)$로 두면 $K_N(t) = A_N(t)/N$입니다. 부분합의 적분 꼴은 $D_k$ 하나마다 성립하므로, $A_N$에 대해서는 $N$에 대한 귀납으로 더해 가면 됩니다.
:::

:::proof
"합 (8)"은 [[complex-finite-sum]]의 (8), "0부터 (n)"은 [[series-indexed-from-zero]]의 번호, "양쪽 합 (n)"은 [[symmetric-finite-sum]]의 번호, "적분 성질 (n)"은 [[properties-of-integral-of-complex-valued-function]]의 번호, "부분합 적분 (n)"은 [[fourier-partial-sum-as-integral]]의 번호, "K (n)"은 [[fejer-kernel]]의 번호이다.

**1의 (i)의 증명.** $\varepsilon$을 양의 실수라 하자. [[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 (ii)에 의해 $0$ 이상인 정수 $M_0$이 있어 $k \ge M_0$인 모든 정수 $k$에서 $|s_k - L| < \varepsilon/2$이다. $M = M_0 + 1$로 두면 $M$은 자연수이고 $k \ge M$에서도 같은 부등식이 성립한다. $x_k = |s_k - L|$로 둔 0부터 번호가 붙은 실수열을 생각하고 $A = \sum_{k=0}^{M-1} x_k$로 두자. [[archimedean-property|아르키메데스 성질]]의 (1)에 의해 $M$보다 크고 $2A/\varepsilon$보다 큰 자연수 $N_0$이 있다.

$N \ge N_0$인 자연수 $N$을 잡자. 합 (8)의 선형성과 상수의 합에 의해
$$
\begin{aligned}
&\frac{1}{N}\sum_{k=0}^{N-1} s_k - L \\
&\quad = \frac{1}{N}\sum_{k=0}^{N-1} (s_k - L)
\end{aligned}
$$
이고, 합 (8)의 절댓값과 [[modulus-of-complex-number]]의 (3), (5)에 의해 그 절댓값은 $\frac{1}{N}\sum_{k=0}^{N-1} x_k$ 이하이다. $0 \le M - 1 \le N - 1$이므로 0부터 (3)에 의해
$$
\sum_{k=0}^{N-1} x_k = A + \sum_{k=M}^{N-1} x_k
$$
이고, 둘째 합은 시작 번호가 자연수 $M$인 유한 합이다. $M \le k \le N - 1$에서 $x_k < \varepsilon/2$이므로 [[linearity-and-order-of-finite-sums]]의 (4)에 의해 둘째 합은 $(N - M)\varepsilon/2 \le N\varepsilon/2$ 이하이다. 따라서 $N > 2A/\varepsilon$에서
$$
\begin{aligned}
\Bigl|\frac{1}{N}\sum_{k=0}^{N-1} s_k - L\Bigr| &\le \frac{A}{N} + \frac{\varepsilon}{2} \\
&< \frac{\varepsilon}{2} + \frac{\varepsilon}{2} = \varepsilon
\end{aligned}
$$
이다. 복소수열의 수렴의 (1)에 의해 체사로 평균의 열은 $L$로 수렴한다.

**1의 (ii)의 증명.** $T_N = \sum_{k=0}^{N-1}(-1)^k$로 두자. [[fourier-coefficients-of-basic-functions]]의 (1)의 (iii)에 의해 정수 $j$에서 $(-1)^{2j} = 1$, $(-1)^{2j+1} = -1$이다. 합 (8)에 의해 $T_1 = 1$, $T_2 = 1 + (-1) = 0$이고, $T_{2m} = 0$인 자연수 $m$에서
$$
\begin{aligned}
T_{2m+2} &= T_{2m} + (-1)^{2m} + (-1)^{2m+1} \\
&= 0 + 1 - 1 = 0
\end{aligned}
$$
이다. 따라서 [[mathematical-induction|수학적 귀납법]]에 의해 모든 자연수 $m$에서 $T_{2m} = 0$이고, 합 (8)에 의해 $T_{2m+1} = T_{2m} + (-1)^{2m} = 1$이다. [[even-and-odd|짝수와 홀수]]에 의해 모든 자연수 $N$은 어떤 자연수 $m$에 대하여 $N = 2m$이거나 어떤 $0$ 이상인 정수 $m$에 대하여 $N = 2m + 1$이므로, $N$번째 체사로 평균 $T_N/N$은 $N$이 짝수이면 $0$이고 홀수이면 $1/N$이다($T_1 = 1$).

어느 경우든 그 절댓값은 $1/N$ 이하이다. 양의 실수 $\varepsilon$에 대하여 아르키메데스 성질로 $N_0 > 1/\varepsilon$인 자연수 $N_0$을 잡으면 $N \ge N_0$에서 $1/N < \varepsilon$이므로 체사로 평균의 열은 $0$으로 수렴한다.

$(s_k)_{k \ge 0}$이 어떤 복소수 $L$로 수렴한다고 하자. 복소수열의 수렴의 (6)의 (ii)를 $\varepsilon = 1$에 쓰면 $0$ 이상인 정수 $M$이 있어 $k \ge M$에서 $|(-1)^k - L| < 1$이다. $k = 2M$과 $k = 2M + 1$을 넣으면 $|1 - L| < 1$이고 $|-1 - L| < 1$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)의 둘째 식에 의해
$$
\begin{aligned}
2 &= |(1 - L) - (-1 - L)| \\
&\le |1 - L| + |-1 - L| < 2
\end{aligned}
$$
이 되어 모순이다. 따라서 $(s_k)_{k \ge 0}$은 발산한다.

**2의 증명.** $U_N = \sum_{k=0}^{N-1} s_k(f; x)$로 두고, $U_N = \sum_{n=-(N-1)}^{N-1} (N - |n|)\hat{f}(n)\exp(inx)$를 $N$에 대한 귀납으로 보인다. $N = 1$이면 합 (8)에 의해 $U_1 = s_0(f; x)$이고, 양쪽 합 (1)에 의해 이것은 $\hat{f}(0)\exp(0) = \hat{f}(0)$이며 오른쪽도 $(1 - 0)\hat{f}(0)\exp(0) = \hat{f}(0)$이다. $N$에서 성립한다고 하자. 합 (8)에 의해 $U_{N+1} = U_N + s_N(f; x)$이다. $|n| \le N$인 정수 $n$마다 $z_n = (N - |n|)\hat{f}(n)\exp(inx)$로 두면 $|n| = N$에서 $z_n = 0$이므로 양쪽 합 (6)과 귀납 가정에 의해 $U_N = \sum_{n=-N}^{N} z_n$이다. 부분합의 정의와 양쪽 합 (3)에 의해
$$
\begin{aligned}
&U_{N+1} \\
&\quad = \sum_{n=-N}^{N} (N + 1 - |n|) \\
&\qquad\quad \cdot \hat{f}(n)\exp(inx)
\end{aligned}
$$
이고, 이것이 $N + 1$에서의 식이다. $\sigma_N(f; x) = U_N/N$이고 양쪽 합 (3)에 의해 $\frac{1}{N}(N - |n|) = 1 - |n|/N$을 항마다 쓰면 (2)의 식이다.

$x$가 아무 실수였으므로, 삼각다항식의 정의에 의해 $x$에서의 값이 $\sigma_N(f; x)$인 함수는 $c_n = (1 - |n|/N)\hat{f}(n)$($|n| \le N - 1$)이 나타내는 차수가 $N - 1$ 이하인 삼각다항식이고, 복소 지수함수의 직교성의 (4)의 (ii)에 의해 그 $n$번째 계수는 진술대로이다. [[trigonometric-polynomial]]의 (5)에 의해 이 함수는 연속인 $2\pi$-주기함수이고, [[fourier-coefficients]]의 (6)에 의해 적분가능한 $2\pi$-주기함수이다. $N = 1$이면 합은 $n = 0$의 한 항 $\hat{f}(0)$이다. 마지막 주장은 (2)의 식의 오른쪽이 $|n| \le N - 1$인 $\hat{f}(n)$만 쓴다는 것이다.

**3과 4의 증명.** 실수 $t$에서 $A_N(t) = \sum_{k=0}^{N-1} D_k(t)$로 두면 K 의 정의에 의해 $K_N(t) = A_N(t)/N$이다. 먼저 다음을 보인다.

> $a < b$인 실수 $a$, $b$와 함수 $F : \mathbb{R} \to \mathbb{C}$, 복소수 $c$에 대하여, $0$ 이상인 모든 정수 $k$에서 $t$에서의 값이 $F(t)D_k(t)$인 함수가 $[a, b]$에서 적분가능하고 $\int_a^b F(t)D_k(t)\,dt = 2\pi(s_k(f; x) - c)$라 하자. 그러면 $t$에서의 값이 $F(t)K_N(t)$인 함수는 $[a, b]$에서 적분가능하고 $\frac{1}{2\pi}\int_a^b F(t)K_N(t)\,dt = \sigma_N(f; x) - c$이다.

$N$에 대한 귀납으로 $t$에서의 값이 $F(t)A_N(t)$인 함수가 $[a, b]$에서 적분가능하고 그 적분이 $2\pi\sum_{k=0}^{N-1}(s_k(f; x) - c)$라는 것을 보인다. $N = 1$이면 0부터 (1)에 의해 $A_1 = D_0$이고 합 (8)에 의해 오른쪽은 $2\pi(s_0(f; x) - c)$이므로 가정 그대로이다. $N$에서 성립하면, 0부터 (2)와 [[complex-field]]의 (2)에 의해 $F(t)A_{N+1}(t) = F(t)A_N(t) + F(t)D_N(t)$이므로, 적분 성질 (1)과 합 (8)에 의해 $N + 1$에서도 성립한다. 이제 $F(t)K_N(t) = \frac{1}{N}F(t)A_N(t)$이므로 적분 성질 (1)의 복소수배와 합 (8)의 선형성, 상수의 합에 의해
$$
\begin{aligned}
&\frac{1}{2\pi}\int_a^b F(t)K_N(t)\,dt \\
&\quad = \frac{1}{N}\sum_{k=0}^{N-1}(s_k(f; x) - c) \\
&\quad = \sigma_N(f; x) - c
\end{aligned}
$$
이다.

(3): $F(t) = f(x - t) - c$, $[a, b] = [-\pi, \pi]$로 두면 부분합 적분 (2)가 가정을 준다. 주기성과 모든 닫힌구간에서의 적분가능성은, [[integral-of-periodic-function|주기함수의 적분]]의 (3)과 [[periodic-function|주기함수]]의 (3)에 의해 $t$에서의 값이 $f(x - t) - c$인 함수가 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하며(값이 $c$인 상수함수는 [[integral-of-complex-valued-function]]의 (5)), K (2), (5)와 [[integral-of-complex-valued-function]]의 (2), [[periodic-function]]의 (1)에 의해 $\iota \circ K_N$도 그러하므로, [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (4)의 (ii)에서 나온다.

(4): $F = \psi$, $[a, b] = [0, \pi]$, $c$ 자리에 $(a + b)/2$를 두면 부분합 적분 (4)가 가정을 준다. 모든 닫힌구간에서의 적분가능성은 (3)과 같은 이유로 $t$에서의 값이 $f(x + t)$인 함수, $t$에서의 값이 $f(x - t)$인 함수와 $\iota \circ K_N$이 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하다는 것과 적분 성질 (1)에서 나온다.

**5의 증명.** [[fourier-partial-sums]]의 (2)에 의해 $0$ 이상인 모든 정수 $k$에서 $s_k(f + g; x) = s_k(f; x) + s_k(g; x)$이고 차, 복소수배, 켤레에서도 같다. 합 (8)의 선형성과 켤레, $1/N$이 실수라는 것($\overline{\iota(1/N)} = \iota(1/N)$, [[complex-conjugate]])에 의해 (5)의 식들이 나온다.

**6의 증명.** (3)을 $c = 0$으로 쓰고 $G(t) = f(x - t)\iota(K_N(t))$로 두자. 적분 성질 (2), (3)을 $G$의 $[-\pi, \pi]$로의 제한에 쓰면 $|G|$는 $[-\pi, \pi]$에서 적분가능하고 $\bigl|\int_{-\pi}^{\pi} G\bigr| \le \int_{-\pi}^{\pi} |G|$이다. K (4)에 의해 $K_N(t) \ge 0$이므로 [[modulus-of-complex-number]]의 (3), (5)에 의해 $|G(t)| = |f(x - t)|\,K_N(t) \le B\,K_N(t)$이다. K (5)와 [[linearity-of-the-integral]]의 (4)에 의해 $t$에서의 값이 $BK_N(t)$인 함수는 $[-\pi, \pi]$에서 적분가능하고 그 적분은 $2\pi B$이다. [[monotonicity-of-the-integral]]의 (3)에 의해 $\int_{-\pi}^{\pi}|G| \le 2\pi B$이고, 따라서 $|\sigma_N(f; x)| \le \frac{1}{2\pi}\cdot 2\pi B = B$이다.

**7의 증명.** $f$가 실숫값이면 [[fourier-partial-sums]]의 (2)에 의해 모든 $s_k(f; x)$가 실수인 복소수이다. 합 (8)의 실수부·허수부와 [[complex-field]]의 (2)의 (ii)에 의해 그 합에 $1/N$을 곱한 $\sigma_N(f; x)$의 허수부는 $0$이다.

이제 $f = \iota \circ u$이고 $m \le u \le M$이라 하자. (3)을 $c = \iota(m)$에 쓰면 피적분함수는 $t$에서의 값이 $\iota\bigl((u(x - t) - m)K_N(t)\bigr)$인 함수이다([[complex-field]]의 (2)). $v(t) = (u(x - t) - m)K_N(t)$로 둔 실함수는 [[integral-of-complex-valued-function]]의 (2)에 의해 $[-\pi, \pi]$에서 적분가능하고 $\int_{-\pi}^{\pi}\iota \circ v = \iota\bigl(\int_{-\pi}^{\pi} v\bigr)$이다. K (4)에 의해 $v \ge 0$이므로 [[monotonicity-of-the-integral]]의 (4)에 의해 $\int_{-\pi}^{\pi} v \ge 0$이다. $r = m + \frac{1}{2\pi}\int_{-\pi}^{\pi} v$로 두면 $\sigma_N(f; x) = \iota(r)$이고 $r \ge m$이다. $c = \iota(M)$에 같은 논법을 쓰면 $\sigma_N(f; x) = \iota\bigl(M + \frac{1}{2\pi}\int_{-\pi}^{\pi} v'\bigr)$이다. 여기서 $v'(t) = (u(x - t) - M)K_N(t) \le 0$이므로, [[monotonicity-of-the-integral]]의 (3)으로 값이 $0$인 상수함수와 비교하면([[riemann-integral]]의 (5)) $\int_{-\pi}^{\pi} v' \le 0$이다. $\iota$가 단사이므로([[complex-field]]의 (2)) $r = M + \frac{1}{2\pi}\int_{-\pi}^{\pi} v' \le M$이다.
:::

## 예시와 반례

:::example[상수 수열과 한 항만 다른 수열]
모든 항이 복소수 $L$인 수열의 $N$번째 체사로 평균은 $NL/N = L$입니다. $s_0 = 1$이고 $k \ge 1$에서 $s_k = 0$인 수열의 $N$번째 체사로 평균은 $1/N$이고, 수열과 평균의 열이 모두 $0$으로 수렴합니다. 첫 항이 다른 값이어도 그 몫은 $1/N$배로 줄어듭니다. 증명의 $A/N$이 이것입니다.
:::

:::example[$\exp(ix)$의 페예르 평균]
$p(x) = \exp(ix)$로 두면 [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $\hat{p}(1) = 1$이고 다른 계수는 $0$입니다. (2)에 의해 $N \ge 2$이면 $\sigma_N(p; x) = (1 - 1/N)\exp(ix)$이고, $N = 1$이면 $\sigma_1(p; x) = \hat{p}(0) = 0$입니다. 부분합은 $N \ge 1$이면 $s_N(p; x) = \exp(ix)$로 곧바로 $p$와 같아지지만, 페예르 평균은 어느 $N$에서도 $p$와 같지 않고 $|\sigma_N(p; x) - p(x)| = 1/N$입니다.
:::

## 확인 질문

:::check[$\sigma_2(f; x)$를 계수로 쓰면?]
(2)에서 $N = 2$이면 $|n| \le 1$이고 가중치는 $n = 0$에서 $1$, $n = \pm 1$에서 $1/2$입니다. 그래서 $\sigma_2(f; x) = \hat{f}(0) + \frac{1}{2}\hat{f}(1)\exp(ix) + \frac{1}{2}\hat{f}(-1)\exp(-ix)$입니다. 정의로 보아도 $\frac{1}{2}(s_0(f; x) + s_1(f; x))$이고, $s_0$에는 $\hat{f}(0)$만, $s_1$에는 $\hat{f}(-1)$, $\hat{f}(0)$, $\hat{f}(1)$이 들어 있으므로 같은 식입니다.
:::

:::check[(6)이 부분합에서도 성립하는가?]
일반에는 성립하지 않습니다. 증명은 $K_N \ge 0$을 써서 $|G(t)|$를 $B\,K_N(t)$로 누르고 $\int_{-\pi}^{\pi} K_N = 2\pi$를 쓰는데, $N \ge 1$이면 $D_N$은 음수 값도 가지므로(예컨대 $D_1(\pi) = 1 + 2\cos\pi = -1$) 같은 자리에 $\int_{-\pi}^{\pi} D_N = 2\pi$를 쓸 수 없습니다. [[fourier-coefficients-of-basic-functions|기본 함수들의 푸리에 계수]]의 (2)의 계단함수 $h$는 $|h| \le 1$이지만, 그 계수로 $s_1(h; x) = \frac{4}{\pi}\sin x$이고 $s_1(h; \pi/2) = 4/\pi > 1$입니다.
:::
