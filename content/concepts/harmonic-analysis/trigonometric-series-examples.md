---
title: 삼각급수의 예
title_en: Examples of Trigonometric Series
aliases: ["sin(nx)/n² 의 급수", "sin(nx)/n³ 의 급수", "2⁻ⁿ sin(nx) 의 급수", "|x| 와 x² 의 푸리에 급수의 고른 수렴", "examples of trigonometric series"]
kind: proposition
field: harmonic-analysis
msc: ["42A20", "42A32"]
level: undergrad
summary: "사인 급수 Σ sin(nx)/n² 이 실숫값인 연속 2π-주기함수 S 로 고르게 수렴하고 S 의 계수가 b_n(S) = 1/n², 모든 정수 k 에서 S(kπ) = 0, |S| ≤ 2 라는 것, Σ sin(nx)/n³ 의 극한 T 가 연속미분가능하고 T′ 이 Σ cos(nx)/n² 의 극한이라는 것, Σ 2^{−n} sin(nx) 의 극한 W 를 두 번 항별 미분할 수 있다는 것, |x| 와 x² 를 늘인 함수의 푸리에 급수가 ℝ 위에서 고르게 수렴하고 그 극한의 계수가 원래 함수의 계수와 같다는 것을 보인다."
requires: [real-number-arithmetic, absolute-value, power-of-a-real-number, sequence, series-and-partial-sums, comparison-test, linearity-of-series, sum-of-a-series, ratio-test-for-series, complex-number, complex-field, modulus-of-complex-number, convergence-of-complex-sequences, addition-law-of-complex-exponential, cosine-and-sine, periodicity-of-trigonometric-functions, derivative-of-complex-valued-function, symmetric-finite-sum, periodic-function, trigonometric-polynomial, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions, fourier-coefficients-examples, absolutely-convergent-trigonometric-series, termwise-differentiation-of-trigonometric-series]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.2절 Swapping limits, 11.2.1소절 Continuity, Example 11.2.5 (p.146), Example 11.2.10 (p.148); 11.8절 Fourier series, 11.8.2소절 Fourier series, Example 11.8.3 뒤의 문단 (p.195), Proposition 11.8.4 앞 문단 (p.196); 11.8.7소절 Exercises, Exercise 11.8.10 (p.207)"
    checked: original
    note: "Example 11.2.5(p.146)는 Σ sin(nx)/n² 이 |sin(nx)/n²| ≤ 1/n² 과 M 판정법으로 ℝ 에서 고르게 수렴한다고 하고, Example 11.2.10(p.148)은 그 극한이 연속이라 한다. p.196 의 Proposition 11.8.4 앞 문단도 같은 급수를 들어 연속함수로 수렴한다고 적는다. (1)이 같은 급수이고, 계수, 0 과 π 의 정수배에서의 값, 크기의 어림을 더했다. Exercise 11.8.10(p.207)은 Σ e^{−n} sin(nx) 가 무한 번 미분가능한 함수로 수렴함을 보이게 한다. (3)은 계수를 2^{−n} 으로 바꾼 같은 꼴의 급수에서 두 번까지 항별 미분을 한다. p.195 는 |x| 를 늘인 g 의 계수가 대략 1/n² 처럼 0 으로 간다고 적는다. (4)의 g 가 이 함수이다."
  - ref: lebl-diffyqs
    loc: "4.3.4소절 Rates of convergence and smoothness, Example 4.3.6 뒤의 문단 (pp.213–214); 4.3.5소절 Exercises, Exercise 4.3.6 (p.215)"
    checked: original
    note: "pp.213–214 는 f(t) = Σ sin(nt)/n³ 을 항별 미분하면 Σ cos(nt)/n² 이 되고 계수가 1/n² 처럼 줄어 연속함수를 얻는다고 적는다. (2)가 이 계산이다. Exercise 4.3.6(p.215)은 Σ cos(nt)/n³ 이 어디서나 연속이고 미분가능한지 묻고 도함수를 구하게 한다. (2)와 같은 발상으로 a_n = 1/n³, b_n = 0 에 termwise-differentiation-of-trigonometric-series 의 (5)를 쓰는 물음이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 수치와 진술 번호를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수와 $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, $\pi\mathbb{Z}$와 그 원소 $k\pi$는 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 것이다. 실수열의 급수와 그 합 $\sum_{n=1}^{\infty}$, 꼬리의 합은 [[series-and-partial-sums]], [[sum-of-a-series]]의 것이다. 함수 $\mathbb{R} \to \mathbb{C}$의 미분가능, 도함수, 연속미분가능은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]에서 구간을 $\mathbb{R}$로 둔 것이다. 적분가능한 $2\pi$-주기함수, 실숫값, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$는 [[fourier-coefficients|푸리에 계수]]의 것이고, 부분합 $s_N(f; x)$와 푸리에 급수는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. $g$와 $q$는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (3)과 (5)의 함수이다. 아래 (1)–(4)에서 정하는 함수의 이름 $S$, $T$, $W$, $G$, $Q$는 이 항목에서만 쓴다.

다음이 성립한다. 아래에서 $N$은 $0$ 이상인 정수이다.

1. ($\sin(nx)/n^2$의 급수) 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 $N$과 모든 실수 $x$에서
   $$
   \Bigl|\, \sum_{n=1}^{N} \frac{\sin(nx)}{n^2} - S(x) \Bigr| < \varepsilon
   $$
   인 함수 $S : \mathbb{R} \to \mathbb{C}$가 정확히 하나 있다. $S$는 실숫값이고 연속인 적분가능한 $2\pi$-주기함수이며, $a_n(S) = 0$($n \ge 0$), $b_n(S) = 1/n^2$($n \ge 1$), 곧 $\hat{S}(0) = 0$이고 양의 정수 $n$에서
   $$
   \begin{gathered}
   \hat{S}(n) = -\frac{i}{2n^2}, \\
   \hat{S}(-n) = \frac{i}{2n^2}
   \end{gathered}
   $$
   이다. 모든 정수 $k$에서 $S(k\pi) = 0$이고, 모든 실수 $x$에서 $|S(x)| \le 2$이다.
2. ($\sin(nx)/n^3$의 급수) (1)과 같은 뜻으로 $\sum_{n=1}^{N} \sin(nx)/n^3$이 $\mathbb{R}$ 위에서 고르게 수렴하는 함수 $T : \mathbb{R} \to \mathbb{C}$가 정확히 하나 있다. $T$는 실숫값이고 연속미분가능하며, $\sum_{n=1}^{N} \cos(nx)/n^2$은 같은 뜻으로 $\mathbb{R}$ 위에서 $T'$으로 고르게 수렴한다. $T'$은 실숫값이고 연속인 $2\pi$-주기함수이며, $a_0(T') = 0$, 양의 정수 $n$에서 $a_n(T') = 1/n^2$, $b_n(T') = 0$이다. 모든 정수 $k$에서 $T(k\pi) = 0$이고, $T'(0) = \sum_{n=1}^{\infty} 1/n^2$이다.
3. ($2^{-n}\sin(nx)$의 급수) (1)과 같은 뜻으로 $\sum_{n=1}^{N} 2^{-n}\sin(nx)$가 $\mathbb{R}$ 위에서 고르게 수렴하는 함수 $W : \mathbb{R} \to \mathbb{C}$가 정확히 하나 있다. $W$는 연속미분가능하고 $\sum_{n=1}^{N} n\,2^{-n}\cos(nx)$는 $W'$으로 고르게 수렴하며, $W'$도 연속미분가능하고 $\sum_{n=1}^{N} (-n^2 2^{-n})\sin(nx)$는 $W'$의 도함수로 고르게 수렴한다.
4. ($g$와 $q$의 푸리에 급수) $g$의 푸리에 급수는 $\mathbb{R}$ 위에서 연속인 $2\pi$-주기함수 $G$로 고르게 수렴하고, $q$의 푸리에 급수는 $\mathbb{R}$ 위에서 연속인 $2\pi$-주기함수 $Q$로 고르게 수렴한다. 모든 정수 $n$에서 $\hat{G}(n) = \hat{g}(n)$이고 $\hat{Q}(n) = \hat{q}(n)$이다. 또 모든 실수 $x$에서
   $$
   \begin{aligned}
   |G(x) - s_N(g; x)| &\le \sum_{k=N+1}^{\infty} \frac{4}{\pi k^2}, \\
   |Q(x) - s_N(q; x)| &\le \sum_{k=N+1}^{\infty} \frac{4}{k^2}
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, real complex numbers and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field, and moduli are those of the entry on the modulus. Cosine and sine are those of the entry on cosine and sine, and $\pi\mathbb{Z}$ and its elements $k\pi$ are those of the entry on periodicity of the trigonometric functions. Series of real sequences, their sums $\sum_{n=1}^{\infty}$, and sums of tails are those of the entries on series and partial sums and on the sum of a series. Differentiability, derivatives, and continuous differentiability of functions $\mathbb{R} \to \mathbb{C}$ are those of the entry on derivatives of complex-valued functions of a real variable with the interval taken to be $\mathbb{R}$. Integrable $2\pi$-periodic functions, real-valuedness, Fourier coefficients $\hat{f}(n)$, and real Fourier coefficients $a_n(f)$, $b_n(f)$ are those of the entry on Fourier coefficients, and partial sums $s_N(f; x)$ and Fourier series are those of the entry on partial sums of a Fourier series. $g$ and $q$ are the functions of (3) and (5) of the entry on Fourier coefficients of basic functions. The names $S$, $T$, $W$, $G$, $Q$ of the functions defined in (1)–(4) below are used only in this entry.

The following hold. Below, $N$ is an integer with $N \ge 0$.

1. (The series of $\sin(nx)/n^2$) There is exactly one function $S : \mathbb{R} \to \mathbb{C}$ such that for every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ with
   $$
   \Bigl|\, \sum_{n=1}^{N} \frac{\sin(nx)}{n^2} - S(x) \Bigr| < \varepsilon
   $$
   for every $N \ge N_0$ and every real number $x$. $S$ is a real-valued continuous integrable $2\pi$-periodic function, $a_n(S) = 0$ ($n \ge 0$) and $b_n(S) = 1/n^2$ ($n \ge 1$); that is, $\hat{S}(0) = 0$ and for a positive integer $n$
   $$
   \begin{gathered}
   \hat{S}(n) = -\frac{i}{2n^2}, \\
   \hat{S}(-n) = \frac{i}{2n^2}.
   \end{gathered}
   $$
   $S(k\pi) = 0$ for every integer $k$, and $|S(x)| \le 2$ for every real number $x$.
2. (The series of $\sin(nx)/n^3$) There is exactly one function $T : \mathbb{R} \to \mathbb{C}$ to which $\sum_{n=1}^{N} \sin(nx)/n^3$ converges uniformly on $\mathbb{R}$ in the sense of (1). $T$ is real-valued and continuously differentiable, and $\sum_{n=1}^{N} \cos(nx)/n^2$ converges uniformly on $\mathbb{R}$ to $T'$ in the same sense. $T'$ is a real-valued continuous $2\pi$-periodic function, $a_0(T') = 0$, and for a positive integer $n$, $a_n(T') = 1/n^2$ and $b_n(T') = 0$. $T(k\pi) = 0$ for every integer $k$, and $T'(0) = \sum_{n=1}^{\infty} 1/n^2$.
3. (The series of $2^{-n}\sin(nx)$) There is exactly one function $W : \mathbb{R} \to \mathbb{C}$ to which $\sum_{n=1}^{N} 2^{-n}\sin(nx)$ converges uniformly on $\mathbb{R}$ in the sense of (1). $W$ is continuously differentiable and $\sum_{n=1}^{N} n\,2^{-n}\cos(nx)$ converges uniformly to $W'$; $W'$ is also continuously differentiable and $\sum_{n=1}^{N} (-n^2 2^{-n})\sin(nx)$ converges uniformly to the derivative of $W'$.
4. (The Fourier series of $g$ and $q$) The Fourier series of $g$ converges uniformly on $\mathbb{R}$ to a continuous $2\pi$-periodic function $G$, and the Fourier series of $q$ converges uniformly on $\mathbb{R}$ to a continuous $2\pi$-periodic function $Q$. For every integer $n$, $\hat{G}(n) = \hat{g}(n)$ and $\hat{Q}(n) = \hat{q}(n)$. Moreover, for every real number $x$,
   $$
   \begin{aligned}
   |G(x) - s_N(g; x)| &\le \sum_{k=N+1}^{\infty} \frac{4}{\pi k^2}, \\
   |Q(x) - s_N(q; x)| &\le \sum_{k=N+1}^{\infty} \frac{4}{k^2}.
   \end{aligned}
   $$
:::

## 직관

네 급수는 모두 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]와 [[termwise-differentiation-of-trigonometric-series|삼각급수의 항별 미분]]의 가정을 계수의 크기로 확인하는 연습입니다. 계수가 $1/n^2$이면 극한이 연속이라는 것까지, $1/n^3$이면 한 번 미분할 수 있다는 것까지, $2^{-n}$처럼 아주 빨리 줄면 여러 번 미분할 수 있다는 것까지 나옵니다.

(4)는 조심해서 읽어야 합니다. $g$와 $q$의 계수는 [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (6)에 의해 $1/n^2$의 상수배로 어림되므로 두 푸리에 급수는 고르게 수렴하고, 그 극한 $G$, $Q$는 각각 $g$, $q$와 모든 계수가 같습니다. 그러나 계수가 모두 같다는 것만으로 두 함수가 같다고 할 수는 없습니다. [[fourier-coefficients-examples|푸리에 계수의 예]]의 (4)의 $z$는 영함수와 모든 계수가 같지만 영함수가 아닙니다. (4)는 $G = g$나 $Q = q$를 말하지 않습니다.

## 증명

:::idea
(1)–(3)은 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (5)와 [[termwise-differentiation-of-trigonometric-series|삼각급수의 항별 미분]]의 (5)를 $a_n = 0$과 $b_n = 1/n^2$, $1/n^3$, $2^{-n}$에 쓰고, 필요한 급수의 수렴을 비교 판정법과 비 판정법으로 확인한다. 극한이 하나뿐이라는 것은 부분합의 고른 극한의 유일성이다. (4)는 계수의 크기 어림을 그대로 넣는다.
:::

:::hint
$\sum 1/n^2 \le 2$는 $\frac{1}{n^2} \le \frac{2}{n(n+1)}$과 [[comparison-test|비교 판정법]]의 (5)의 $\sum \frac{1}{n(n+1)} = 1$에서 나옵니다.
:::

:::proof
"절대 (n)"은 [[absolutely-convergent-trigonometric-series]], "항별 (n)"은 [[termwise-differentiation-of-trigonometric-series]], "부분합 (n)"은 [[fourier-partial-sums]], "비교 (n)"은 [[comparison-test]]의 번호이다. 아래에서 모든 $n$에서 $a_n = 0$으로 둔다. 하나뿐이라는 것은 모두 같은 방법이다. 두 함수가 (1)의 뜻으로 같은 부분합에 고르게 가까워지면, 각 실수 $x$에서 두 값은 $N$번째 항이 그 부분합의 $x$에서의 값인 0부터 번호가 붙은 복소수열의 극한이다([[convergence-of-complex-sequences]]의 (6)의 (ii)). 극한은 하나뿐이므로(같은 항목의 (2)와 (6)의 (i)) 두 값은 같다. 아래에서 이것을 "극한의 유일성"이라 한다. 또 $a_0 = 0$이면 절대 (5)의 오른쪽 $\frac{a_0}{2} + \sum_{n=1}^{N}(a_n\cos(nx) + b_n\sin(nx))$는 $\sum_{n=1}^{N}(a_n\cos(nx) + b_n\sin(nx))$이다.

**1의 증명.** $b_n = 1/n^2$으로 두자. 자연수 $n$에서 $|a_n| + |b_n| = 1/n^2$이고 비교 (6)에 의해 그 급수는 수렴하므로, 절대 (5)에 의해 진술의 $S$가 있고, $S$는 절대 (3)에 의해 연속인 적분가능한 $2\pi$-주기함수, 절대 (5)에 의해 실숫값이며 $a_n(S) = 0$, $b_n(S) = 1/n^2$이다. 절대 (5)의 정의대로 $\hat{S}(0) = a_0/2 = 0$, $\hat{S}(n) = (0 - i/n^2)/2$, $\hat{S}(-n) = (0 + i/n^2)/2$이다(절대 (4)). 정수 $k$와 자연수 $n$에서 $nk\pi \in \pi\mathbb{Z}$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\sin(nk\pi) = 0$이고, 따라서 $x = k\pi$에서 모든 부분합이 $0$이다. $0$으로만 이루어진 수열은 $0$으로 수렴하므로 극한의 유일성에 의해 $S(k\pi) = 0$이다. 끝으로 절대 (2)에 의해 $|S(x)| \le |c_0| + A$이고, 여기서 $c_0 = 0$, $|c_k| + |c_{-k}| = 1/(2k^2) + 1/(2k^2) = 1/k^2$이므로 $A = \sum_{k=1}^{\infty} 1/k^2$이다. 자연수 $k$에서 $k + 1 \le 2k$이므로 $\frac{1}{k^2} \le \frac{2}{k(k+1)}$이고, 비교 (5), [[linearity-of-series|급수의 선형성]]의 (2), 비교 (2)에 의해 $A \le 2 \cdot 1 = 2$이고, 따라서 $|S(x)| \le 0 + A \le 2$이다.

**2의 증명.** $b_n = 1/n^3$으로 두자. 자연수 $n$에서 $n(|a_n| + |b_n|) = 1/n^2$이므로 그 급수는 수렴하고, 항별 (5)에 의해 진술의 $T$가 있고 연속미분가능하며, 항별 (5)의 합이 $\sum_{n=1}^{N} (n \cdot n^{-3})\cos(nx) = \sum_{n=1}^{N} \cos(nx)/n^2$이므로 이것은 $T'$으로 고르게 수렴하고 $a_0(T') = 0$, $a_n(T') = 1/n^2$, $b_n(T') = 0$이다. $T$가 실숫값인 것은 절대 (5)이다. 자연수 $n$에서 $|1/n^2| + |0| = 1/n^2$이고 그 급수는 비교 (6)에 의해 수렴하므로 절대 (5)를 $a_0' = 0$, $a_n' = 1/n^2$, $b_n' = 0$에 쓸 수 있고, 그 극한은 $T'$과 같은 부분합에 (1)의 뜻으로 고르게 가까워지므로 극한의 유일성에 의해 $T'$과 같다. 따라서 절대 (3)과 (5)에 의해 $T'$은 실숫값이고 연속인 $2\pi$-주기함수이다. $T(k\pi) = 0$은 1의 증명과 같다. $x = 0$에서 $\sum_{n=1}^{N} \cos(0)/n^2 = \sum_{n=1}^{N} 1/n^2$이고 이 수열은 $T'(0)$으로 수렴하므로, 급수의 합의 정의와 극한의 유일성에 의해 $T'(0) = \sum_{n=1}^{\infty} 1/n^2$이다.

**3의 증명.** $b_n = 2^{-n}$으로 두자. 자연수 $n$에서 $y_n = n^2 2^{-n}$으로 두면 $n \ge 3$에서
$$
\frac{y_{n+1}}{y_n} = \frac{(n + 1)^2}{2n^2} \le \frac{16}{18} = \frac{8}{9}
$$
이다($n \ge 3$이면 $3(n + 1) \le 4n$이므로 $(n+1)^2/n^2 \le 16/9$). [[ratio-test-for-series|급수의 비 판정법]]의 (1)에 의해 $n^2 2^{-n}$의 급수는 수렴하고, $0 \le n\,2^{-n} \le n^2 2^{-n}$이므로 비교 (2)에 의해 $n\,2^{-n}$의 급수도 수렴한다. 항별 (5)를 $a_n = 0$, $b_n = 2^{-n}$에 쓰면 진술의 $W$가 있고 연속미분가능하며 $\sum_{n=1}^{N} n\,2^{-n}\cos(nx)$는 $W'$으로 고르게 수렴한다. 다음으로 항별 (5)를 $a_n' = n\,2^{-n}$, $b_n' = 0$에 쓴다. $n(|a_n'| + |b_n'|) = n^2 2^{-n}$의 급수는 수렴하므로, $a_n'$, $b_n'$에서 정한 극한 $W_1$은 연속미분가능하고 $\sum_{n=1}^{N} (n \cdot 0 \cdot \cos(nx) - n \cdot n\,2^{-n}\sin(nx))$, 곧 $\sum_{n=1}^{N} (-n^2 2^{-n})\sin(nx)$는 $W_1'$으로 고르게 수렴한다. $W_1$은 항별 (5)가 쓰는 절대 (5)의 극한이므로 $\sum_{n=1}^{N} n\,2^{-n}\cos(nx)$에 (1)의 뜻으로 고르게 가까워지고, $W'$도 그렇다. 극한의 유일성에 의해 $W_1 = W'$이고, 따라서 $W'$은 연속미분가능하며 진술의 급수는 $W'$의 도함수로 고르게 수렴한다.

**4의 증명.** [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (6)에 의해 자연수 $k$에서 $|\hat{g}(k)| + |\hat{g}(-k)| \le \frac{4}{\pi k^2}$이고 $|\hat{q}(k)| + |\hat{q}(-k)| = \frac{4}{k^2}$이다. 비교 (6)과 [[linearity-of-series|급수의 선형성]]의 (2), 비교 (2)에 의해 두 급수는 수렴하므로, $(\hat{g}(n))$과 $(\hat{q}(n))$은 절대 (1)–(4)의 가정을 만족한다. 그 극한을 각각 $G$, $Q$라 하면 절대 (1), (3), (4)에 의해 $G$, $Q$는 연속인 $2\pi$-주기함수이고 $\hat{G}(n) = \hat{g}(n)$, $\hat{Q}(n) = \hat{q}(n)$이며, $g$, $q$의 푸리에 급수의 부분합은 정의에 의해 $(\hat{g}(n))$, $(\hat{q}(n))$의 대칭 부분합이므로 두 푸리에 급수는 각각 $G$, $Q$로 고르게 수렴한다. 절대 (2)의 꼬리에 위의 어림을 넣으면 [[sum-of-a-series|급수의 합]]의 (2)와 (4)에 의해 진술의 부등식이 나온다. $\blacksquare$
:::

## 예시와 반례

:::example[$S(\pi/2)$의 어림]
[[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)에서 $\exp(i\pi/2) = i$, $\exp(i\pi) = -1$, $\exp(3\pi i/2) = -i$, $\exp(2\pi i) = 1$이므로, 허수부를 보면 $\sin(n\pi/2)$는 $n = 1, 2, 3, 4$에서 $1, 0, -1, 0$입니다. 따라서 $\sum_{n=1}^{4} \sin(n\pi/2)/n^2 = 1 - \frac19 = \frac89$입니다. (1)의 증명의 $c_n$은 $|c_k| + |c_{-k}| = 1/k^2$이므로 [[absolutely-convergent-trigonometric-series|절대수렴하는 삼각급수]]의 (2)에 의해 $|S(\pi/2) - \frac89| \le \sum_{k=5}^{\infty} 1/k^2$입니다. 자연수 $k$에서 $\frac{1}{k^2} \le \frac{2}{k(k+1)}$이고, [[comparison-test|비교 판정법]]의 (5)에서 $\frac{1}{k(k+1)}$의 넷째 부분합이 $1 - \frac15 = \frac45$이므로 [[sum-of-a-series|급수의 합]]의 (2), (3), (4)에 의해
$$
\sum_{k=5}^{\infty} \frac{1}{k^2} \le 2\Bigl(1 - \frac45\Bigr) = \frac25
$$
입니다. 그래서 $S(\pi/2)$는 $\frac89 - \frac25 = \frac{22}{45}$ 이상, $\frac89 + \frac25 = \frac{58}{45}$ 이하입니다. 특히 $S(\pi/2) > 0$이므로 $S$는 영함수가 아닙니다.
:::

:::counterexample[계수의 크기만 같은 두 급수]
(1)의 사인 급수와, 같은 크기 $1/n^2$의 계수를 코사인에 붙인 $\sum_{n=1}^{N} \cos(nx)/n^2$은 둘 다 고르게 수렴하지만 $x = 0$에서의 극한이 다릅니다. 앞의 것은 $S(0) = 0$이고, 뒤의 것은 (2)에 의해 $T'(0) = \sum_{n=1}^{\infty} 1/n^2$이며 이 수는 첫 항 $1$ 이상입니다. 이 항목이 쓴 정리들은 수렴과 매끄러움을 계수의 크기로 판정하지만, 극한의 값은 계수의 크기만으로 정해지지 않습니다.
:::

## 확인 질문

:::check[$S$의 $n = 3$번째 계수 $\hat{S}(3)$과 $b_3(S)$는?]
(1)에 의해 $\hat{S}(3) = -i/18$이고 $b_3(S) = 1/9$입니다. [[fourier-coefficients|푸리에 계수]]의 (4)의 (i)로 확인하면 $b_3(S) = i(\hat{S}(3) - \hat{S}(-3)) = i(-i/18 - i/18) = 1/9$입니다.
:::

:::check[(2)의 $T$에서 $\widehat{T'}(2)$는?]
$T$는 $a_n = 0$, $b_n = 1/n^3$에서 정한 극한이므로 $\hat{T}(2) = -i/(2 \cdot 8) = -i/16$입니다. [[termwise-differentiation-of-trigonometric-series|삼각급수의 항별 미분]]의 (3)에 의해 $\widehat{T'}(2) = 2i \cdot (-i/16) = 1/8$입니다. (2)의 $a_2(T') = 1/4$와 [[fourier-coefficients|푸리에 계수]]의 (4)의 (i)로 맞추면 $\widehat{T'}(2) + \widehat{T'}(-2) = 1/8 + 1/8 = 1/4$입니다.
:::
