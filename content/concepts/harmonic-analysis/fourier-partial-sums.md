---
title: 푸리에 급수의 부분합
title_en: Partial Sums of a Fourier Series
aliases: [푸리에 급수, 삼각급수, 대칭 부분합, 정수로 번호가 붙은 복소수열, s_N(f; x), Fourier series, trigonometric series, symmetric partial sum, partial sums of a Fourier series]
kind: definition
field: harmonic-analysis
msc: ["42A20"]
level: undergrad
summary: "정수로 번호가 붙은 복소수열 (c_n) 의 N번째 대칭 부분합을 Σ_{n=−N}^{N} c_n exp(inx) 로 정하고, 삼각급수가 x 에서 수렴한다는 것과 집합 위에서 고르게 수렴한다는 것을 이 대칭 부분합의 열로 정의한다. 적분가능한 2π-주기함수 f 의 푸리에 급수는 계수 f̂(n) 의 삼각급수이고, 그 부분합 s_N(f; x) 는 차수가 N 이하인 삼각다항식이다. 부분합은 f 에 대해 선형이고, 실수 꼴로 쓸 수 있으며, 대칭 부분합의 수렴은 0 부터 번호가 붙은 급수의 수렴과 같다. 양쪽으로 나눈 두 급수가 수렴하면 대칭 부분합도 수렴하지만, 거꾸로는 아니다."
requires: [recursion-theorem, real-number-arithmetic, harmonic-series-diverges, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-finite-sum, convergence-of-complex-sequences, complex-series, addition-law-of-complex-exponential, cosine-and-sine, uniform-convergence, uniform-convergence-and-complex-valued-integrals, complex-plane-as-metric-space, symmetric-finite-sum, trigonometric-polynomial, orthogonality-of-complex-exponentials, fourier-coefficients]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series (pp.193–194)"
    checked: original
    note: "출처는 급수 Σ_{n=−∞}^∞ c_n e^{inx} 를 Fourier series 라 하고(p.193), 이 급수에는 극한이 둘 있다고 하면서 푸리에 급수의 수렴을 말할 때는 흔히 lim_{N→∞} Σ_{n=−N}^{N} c_n e^{inx} 를 뜻한다고 적은 뒤 symmetric partial sums s_N(f; x) = Σ_{n=−N}^{N} c_n e^{inx} 를 정의한다(p.194). 이어 계수를 정의하고 f(x) ∼ Σ_{n=−∞}^∞ c_n e^{inx} 로 형식적으로 적으며, ∼ 는 두 쪽이 같다는 뜻이 아니라고 적는다(p.194). 이 항목은 대칭 부분합의 열로 수렴을 정의하는 것을 따르고, 이름은 계수 (c_n) 이 아무 복소수열일 때 '삼각급수', 계수가 f̂(n) 일 때 '푸리에 급수'로 나눈다. 기호 Σ_{n=−∞}^∞ 와 ∼ 는 쓰지 않는다."
  - ref: lebl-diffyqs
    loc: "4.2.3소절 The trigonometric series (pp.200–201); 4.2.4소절 Exercises, Exercise 4.2.3 (p.206), Exercise 4.2.9 (p.207)"
    checked: original
    note: "출처는 a₀/2 + Σ_{n=1}^∞ (a_n cos(nt) + b_n sin(nt)) 를 f(t) 의 'Fourier series' 또는 'trigonometric series' 라 부르고, a_n cos(nt) + b_n sin(nt) 를 n th harmonic 이라 부른다(p.200). (3)이 부분합을 이 꼴로 쓴 것이다. 4.2.4소절의 Exercise 4.2.9(p.207)는 이 꼴의 급수를 Euler 공식으로 Σ_{m=−∞}^∞ c_m e^{imt} 꼴로 바꾸게 하고, 힌트로 c₀ + Σ_{m=1}^∞ (c_m e^{imt} + c_{−m} e^{−imt}) 로 묶어 쓰라고 적는다. (4)의 (iii)의 묶음 u_k 가 이것과 같다. Exercise 4.2.3(p.206)은 [−π, π] 위의 sin(5t) + cos(3t) 를 늘인 함수의 푸리에 급수를 구하게 한다. 예시 '삼각다항식의 푸리에 급수'는 이것처럼 삼각다항식의 급수가 그 삼각다항식 자신이 된다는 것을 일반 꼴로 보인 것이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 계수 계산과 출처 메모를 표본 확인했다."
added: 2026-12-03
updated: 2027-01-01
---

:::statement
복소수와 $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 준다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 양쪽 유한 합 $\sum_{n=-N}^{N}$은 [[symmetric-finite-sum|양쪽 유한 합]], 복소수의 유한 합과 $0$부터의 합은 [[complex-finite-sum]]의 것이다. 삼각다항식과 그것을 나타내는 계수, $inx$는 [[trigonometric-polynomial|삼각다항식]], 삼각다항식의 $n$번째 계수는 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (4)의 (ii)의 것이다. 0부터 번호가 붙은 복소수열과 그 수렴, $\lim_{N \to \infty}$는 [[convergence-of-complex-sequences|복소수열의 수렴]]의 (6)의 것이고, 복소 급수와 그 합 $\sum_{k=0}^{\infty}$는 [[complex-series|복소 급수]], 사상의 열의 고른 수렴은 [[uniform-convergence|고른 수렴]], 0부터 번호가 붙은 사상의 열의 함수항 급수와 그 고른 수렴은 [[uniform-convergence-and-complex-valued-integrals|고른 수렴과 복소수값 함수의 적분]]의 것이다. 적분가능한 $2\pi$-주기함수, 실숫값, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$는 [[fourier-coefficients|푸리에 계수]]의 것이다.

**정수로 번호가 붙은 복소수열.** 함수 $c : \mathbb{Z} \to \mathbb{C}$를 **정수로 번호가 붙은 복소수열**이라 하고, $n$에서의 값을 $c_n$, 함수 $c$를 $(c_n)_{n \in \mathbb{Z}}$로 쓴다. 정수 $n$마다 복소수 $c_n$이 $n$에 대한 식이나 이미 정해진 대상으로 하나씩 정해져 있으면, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $n$에서의 값이 $c_n$인 정수로 번호가 붙은 복소수열이 있다.

**삼각급수와 대칭 부분합.** $(c_n)_{n \in \mathbb{Z}}$를 정수로 번호가 붙은 복소수열이라 하자. $0$ 이상인 정수 $N$에 대하여, $x$에서의 값이
$$
\sum_{n=-N}^{N} c_n \exp(inx)
$$
인 함수 $\mathbb{R} \to \mathbb{C}$, 곧 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식을 $(c_n)$의 **$N$번째 대칭 부분합**(symmetric partial sum)이라 한다. "$(c_n)$의 **삼각급수**"(trigonometric series)에 대해 말하는 문장은 대칭 부분합들에 대한 문장이며, 삼각급수는 따로 정한 대상이 아니다.

- 실수 $x$와 복소수 $L$에 대하여, $(c_n)$의 삼각급수가 **$x$에서 $L$로 수렴한다**는 것은 정확히 $N$에서의 값이 $\sum_{n=-N}^{N} c_n \exp(inx)$인 0부터 번호가 붙은 복소수열이 $L$로 수렴할 때이다. 이때
  $$
  \lim_{N \to \infty} \sum_{n=-N}^{N} c_n \exp(inx) = L
  $$
  로 쓴다. 어떤 $L$로 수렴하면 $x$**에서 수렴한다**고 하고, 그렇지 않으면 $x$**에서 발산한다**고 한다.
- $A \subseteq \mathbb{R}$이고 $g : A \to \mathbb{C}$라 하자. $(c_n)$의 삼각급수가 **$A$ 위에서 $g$로 고르게 수렴한다**는 것은 정확히, 자연수 $j$에서의 값이 $(j - 1)$번째 대칭 부분합을 $A$로 제한한 사상인 사상의 열이 [[uniform-convergence|고른 수렴]]의 뜻으로 $g$로 고르게 수렴할 때이다.

이 사이트는 이런 수렴을 나타내는 기호로 $\sum_{n=-\infty}^{\infty}$를 쓰지 않고, 늘 대칭 부분합의 극한 $\lim_{N \to \infty} \sum_{n=-N}^{N}$으로 쓴다.

**푸리에 급수와 그 부분합.** $f$를 적분가능한 $2\pi$-주기함수라 하자. 정수 $n$에서의 값이 $\hat{f}(n)$인 정수로 번호가 붙은 복소수열의 삼각급수를 $f$의 **푸리에 급수**(Fourier series)라 한다. $0$ 이상인 정수 $N$과 실수 $x$에 대하여
$$
s_N(f; x) = \sum_{n=-N}^{N} \hat{f}(n) \exp(inx)
$$
로 쓰고, $x$에서의 값이 $s_N(f; x)$인 함수를 $f$의 푸리에 급수의 **$N$번째 부분합**이라 한다. 기호 $s_N(f; x)$는 늘 두 자리를 함께 적는다.

다음이 성립한다. 아래에서 $f$, $g$는 적분가능한 $2\pi$-주기함수, $w$는 복소수, $N$은 $0$ 이상인 정수, $x$는 실수, $(c_n)_{n \in \mathbb{Z}}$는 정수로 번호가 붙은 복소수열이다.

1. (부분합은 삼각다항식이다) $x$에서의 값이 $s_N(f; x)$인 함수는 $\hat{f}(-N), \dots, \hat{f}(N)$이 나타내는 차수가 $N$ 이하인 삼각다항식이고, 그 $n$번째 계수는 $|n| \le N$이면 $\hat{f}(n)$, $|n| > N$이면 $0$이다. 이 함수는 $2\pi$-주기이고 연속미분가능하며 적분가능한 $2\pi$-주기함수이다. $p$가 차수가 $M$ 이하인 삼각다항식이면, $N \ge M$인 모든 $N$과 모든 실수 $x$에서 $s_N(p; x) = p(x)$이다.
2. (선형성과 켤레)
   $$
   \begin{aligned}
   &s_N(f + g; x) \\
   &\quad = s_N(f; x) + s_N(g; x), \\
   &s_N(f - g; x) \\
   &\quad = s_N(f; x) - s_N(g; x), \\
   &s_N(wf; x) = w\,s_N(f; x)
   \end{aligned}
   $$
   이고, $s_N(\overline{f}; x) = \overline{s_N(f; x)}$이다. $f$가 실숫값이면 $s_N(f; x)$는 실수인 복소수이다.
3. (실수 꼴) 
   $$
   \begin{aligned}
   &s_N(f; x) = \frac{a_0(f)}{2} \\
   &\quad + \sum_{n=1}^{N} \bigl(a_n(f)\cos(nx) \\
   &\qquad + b_n(f)\sin(nx)\bigr)
   \end{aligned}
   $$
   이다. $f$가 실숫값이면 $a_n(f)$, $b_n(f)$는 실수인 복소수이고, 오른쪽을 그 실수부들로 쓴 실수의 유한 합을 $\iota$로 옮긴 것이 $s_N(f; x)$이다.
4. (다른 꼴의 수렴)
   - (i) $(c_n)$의 삼각급수가 $x$에서 $L$로 수렴하는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$에서 $\bigl|\sum_{n=-N}^{N} c_n\exp(inx) - L\bigr| < \varepsilon$일 때이다.
   - (ii) $(c_n)$의 삼각급수가 $A$ 위에서 $g$로 고르게 수렴하는 것은 정확히, 모든 양의 실수 $\varepsilon$에 대하여 $0$ 이상인 정수 $N_0$이 있어 $N \ge N_0$인 모든 정수 $N$과 $A$의 모든 점 $x$에서 $\bigl|\sum_{n=-N}^{N} c_n\exp(inx) - g(x)\bigr| < \varepsilon$일 때이다.
   - (iii) (0부터의 급수) $u_0$을 값이 $c_0$인 상수함수 $\mathbb{R} \to \mathbb{C}$로, 양의 정수 $k$에 대하여 $u_k$를 $x$에서의 값이 $c_k\exp(ikx) + c_{-k}\exp(-ikx)$인 함수 $\mathbb{R} \to \mathbb{C}$로 두자. 그러면 모든 $N$과 모든 실수 $x$에서 $\sum_{n=-N}^{N} c_n \exp(inx) = \sum_{k=0}^{N} u_k(x)$이다. 따라서 $(c_n)$의 삼각급수가 $x$에서 $L$로 수렴하는 것은 정확히 $(u_k(x))_{k \ge 0}$의 급수가 수렴하고 $\sum_{k=0}^{\infty} u_k(x) = L$일 때이고, $A$ 위에서 $g$로 고르게 수렴하는 것은 정확히 0부터 번호가 붙은 사상의 열 $(u_k|_A)_{k \ge 0}$의 함수항 급수가 $g$로 고르게 수렴할 때이다.
5. (고른 수렴과 점마다의 수렴) $(c_n)$의 삼각급수가 $A$ 위에서 $g$로 고르게 수렴하면, $A$의 모든 점 $x$에서 $x$에서 $g(x)$로 수렴한다. 이때 $(c_n)$의 삼각급수가 $A$ 위에서 $h : A \to \mathbb{C}$로도 고르게 수렴하면 $g = h$이다. 또 $(c_n)$의 삼각급수가 $x$에서 $L$로도 $L'$으로도 수렴하면 $L = L'$이다.
6. (양쪽으로 나눈 두 급수) $0$ 이상인 정수 $n$에서 정해진 항 $c_n\exp(inx)$의 급수와 양의 정수 $n$에서 정해진 항 $c_{-n}\exp(-inx)$의 급수가 둘 다 수렴하면, $(c_n)$의 삼각급수는 $x$에서 수렴하고
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \sum_{n=-N}^{N} c_n\exp(inx) \\
   &\quad = \sum_{n=0}^{\infty} c_n\exp(inx) \\
   &\qquad + \sum_{n=1}^{\infty} c_{-n}\exp(-inx)
   \end{aligned}
   $$
   이다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, real complex numbers and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; conjugates and moduli are those of the corresponding entries. $\mathbb{C}$ carries the metric of the entry on the metric of the complex plane. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, and cosine and sine are those of the entry on cosine and sine. Symmetric finite sums $\sum_{n=-N}^{N}$ are those of the entry on symmetric finite sums, and finite sums of complex numbers and sums from $0$ are those of the entry on finite sums of complex numbers. Trigonometric polynomials, the coefficients representing them, and $inx$ are those of the entry on trigonometric polynomials, and the $n$th coefficient of a trigonometric polynomial is that of item (4)(ii) of the entry on orthogonality of complex exponentials. Complex sequences indexed from $0$, their convergence and $\lim_{N \to \infty}$ are those of item (6) of the entry on convergence of complex sequences; complex series and their sums $\sum_{k=0}^{\infty}$ are those of the entry on complex series; uniform convergence of sequences of maps is that of the entry on uniform convergence; and series of functions of sequences of maps indexed from $0$ and their uniform convergence are those of the entry on uniform convergence and integrals of complex-valued functions. Integrable $2\pi$-periodic functions, real-valuedness, Fourier coefficients $\hat{f}(n)$, and real Fourier coefficients $a_n(f)$, $b_n(f)$ are those of the entry on Fourier coefficients.

**Complex sequences indexed by integers.** A function $c : \mathbb{Z} \to \mathbb{C}$ is called a **complex sequence indexed by the integers**; its value at $n$ is written $c_n$, and the function $c$ is written $(c_n)_{n \in \mathbb{Z}}$. If for each integer $n$ a complex number $c_n$ is determined by an expression in $n$ or by an already given object, then by item (1) of the recursion theorem there is a complex sequence indexed by the integers whose value at $n$ is $c_n$.

**Trigonometric series and symmetric partial sums.** Let $(c_n)_{n \in \mathbb{Z}}$ be a complex sequence indexed by the integers. For an integer $N \ge 0$, the function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is
$$
\sum_{n=-N}^{N} c_n \exp(inx),
$$
that is, the trigonometric polynomial of degree at most $N$ represented by $c_{-N}, \dots, c_N$, is called the **$N$th symmetric partial sum** of $(c_n)$. A sentence about "the **trigonometric series** of $(c_n)$" is a sentence about its symmetric partial sums; the trigonometric series is not a separately defined object.

- For a real number $x$ and a complex number $L$, the trigonometric series of $(c_n)$ **converges to $L$ at $x$** exactly when the complex sequence indexed from $0$ whose value at $N$ is $\sum_{n=-N}^{N} c_n \exp(inx)$ converges to $L$. We then write
  $$
  \lim_{N \to \infty} \sum_{n=-N}^{N} c_n \exp(inx) = L.
  $$
  If it converges to some $L$ we say it **converges at $x$**; otherwise it **diverges at $x$**.
- Let $A \subseteq \mathbb{R}$ and $g : A \to \mathbb{C}$. The trigonometric series of $(c_n)$ **converges uniformly to $g$ on $A$** exactly when the sequence of maps whose value at a natural number $j$ is the restriction to $A$ of the $(j - 1)$th symmetric partial sum converges uniformly to $g$ in the sense of the entry on uniform convergence.

This site does not use the symbol $\sum_{n=-\infty}^{\infty}$ for such convergence; it always writes the limit of symmetric partial sums $\lim_{N \to \infty} \sum_{n=-N}^{N}$.

**Fourier series and their partial sums.** Let $f$ be an integrable $2\pi$-periodic function. The trigonometric series of the complex sequence indexed by the integers whose value at an integer $n$ is $\hat{f}(n)$ is called the **Fourier series** of $f$. For an integer $N \ge 0$ and a real number $x$ we write
$$
s_N(f; x) = \sum_{n=-N}^{N} \hat{f}(n) \exp(inx),
$$
and the function whose value at $x$ is $s_N(f; x)$ is called the **$N$th partial sum** of the Fourier series of $f$. The symbol $s_N(f; x)$ is always written with both slots.

The following hold. Below, $f$, $g$ are integrable $2\pi$-periodic functions, $w$ is a complex number, $N$ is an integer with $N \ge 0$, $x$ is a real number, and $(c_n)_{n \in \mathbb{Z}}$ is a complex sequence indexed by the integers.

1. (Partial sums are trigonometric polynomials) The function whose value at $x$ is $s_N(f; x)$ is the trigonometric polynomial of degree at most $N$ represented by $\hat{f}(-N), \dots, \hat{f}(N)$, and its $n$th coefficient is $\hat{f}(n)$ if $|n| \le N$ and $0$ if $|n| > N$. This function is $2\pi$-periodic, continuously differentiable, and an integrable $2\pi$-periodic function. If $p$ is a trigonometric polynomial of degree at most $M$, then $s_N(p; x) = p(x)$ for every $N \ge M$ and every real number $x$.
2. (Linearity and conjugates)
   $$
   \begin{aligned}
   &s_N(f + g; x) \\
   &\quad = s_N(f; x) + s_N(g; x), \\
   &s_N(f - g; x) \\
   &\quad = s_N(f; x) - s_N(g; x), \\
   &s_N(wf; x) = w\,s_N(f; x),
   \end{aligned}
   $$
   and $s_N(\overline{f}; x) = \overline{s_N(f; x)}$. If $f$ is real-valued, then $s_N(f; x)$ is a real complex number.
3. (Real form)
   $$
   \begin{aligned}
   &s_N(f; x) = \frac{a_0(f)}{2} \\
   &\quad + \sum_{n=1}^{N} \bigl(a_n(f)\cos(nx) \\
   &\qquad + b_n(f)\sin(nx)\bigr).
   \end{aligned}
   $$
   If $f$ is real-valued, then $a_n(f)$, $b_n(f)$ are real complex numbers, and $s_N(f; x)$ is the image under $\iota$ of the finite sum of real numbers obtained by writing the right-hand side with their real parts.
4. (Other forms of convergence)
   - (i) The trigonometric series of $(c_n)$ converges to $L$ at $x$ exactly when for every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ such that $\bigl|\sum_{n=-N}^{N} c_n\exp(inx) - L\bigr| < \varepsilon$ for every integer $N \ge N_0$.
   - (ii) The trigonometric series of $(c_n)$ converges uniformly to $g$ on $A$ exactly when for every positive real number $\varepsilon$ there is an integer $N_0 \ge 0$ such that $\bigl|\sum_{n=-N}^{N} c_n\exp(inx) - g(x)\bigr| < \varepsilon$ for every integer $N \ge N_0$ and every point $x$ of $A$.
   - (iii) (Series from $0$) Let $u_0$ be the constant function $\mathbb{R} \to \mathbb{C}$ with value $c_0$, and for a positive integer $k$ let $u_k$ be the function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is $c_k\exp(ikx) + c_{-k}\exp(-ikx)$. Then $\sum_{n=-N}^{N} c_n \exp(inx) = \sum_{k=0}^{N} u_k(x)$ for every $N$ and every real number $x$. Hence the trigonometric series of $(c_n)$ converges to $L$ at $x$ exactly when the series of $(u_k(x))_{k \ge 0}$ converges and $\sum_{k=0}^{\infty} u_k(x) = L$, and it converges uniformly to $g$ on $A$ exactly when the series of functions of the sequence of maps indexed from $0$, $(u_k|_A)_{k \ge 0}$, converges uniformly to $g$.
5. (Uniform convergence and convergence at each point) If the trigonometric series of $(c_n)$ converges uniformly to $g$ on $A$, then at every point $x$ of $A$ it converges to $g(x)$. If it also converges uniformly to $h : A \to \mathbb{C}$ on $A$, then $g = h$. If the trigonometric series of $(c_n)$ converges at $x$ both to $L$ and to $L'$, then $L = L'$.
6. (The two one-sided series) If the series of the terms $c_n\exp(inx)$ defined for integers $n \ge 0$ and the series of the terms $c_{-n}\exp(-inx)$ defined for positive integers $n$ both converge, then the trigonometric series of $(c_n)$ converges at $x$ and
   $$
   \begin{aligned}
   &\lim_{N \to \infty} \sum_{n=-N}^{N} c_n\exp(inx) \\
   &\quad = \sum_{n=0}^{\infty} c_n\exp(inx) \\
   &\qquad + \sum_{n=1}^{\infty} c_{-n}\exp(-inx).
   \end{aligned}
   $$
:::

## 직관

삼각다항식은 $\exp(inx)$를 유한 개 더한 것입니다. 무한히 많은 $n$에 계수 $c_n$을 주면 그 "합"을 생각하고 싶어지는데, $n$이 양쪽으로 끝없이 가므로 어떤 순서로 더할지를 먼저 정해야 합니다. 이 사이트는 출처를 따라 $n = -N$부터 $N$까지 대칭으로 자른 합을 늘려 가는 것으로 정합니다. 그래서 "삼각급수가 수렴한다"는 것은 이 대칭 부분합의 수열이 수렴한다는 것이고, 고른 수렴도 이 부분합의 열로 정합니다.

대칭으로 자르면 $n$과 $-n$의 항이 늘 함께 들어갑니다. (4)의 (iii)은 이것을 짝 $u_k(x) = c_k\exp(ikx) + c_{-k}\exp(-ikx)$로 묶으면 보통의 $0$부터의 급수가 된다는 것입니다. 이렇게 바꾸면 복소 급수와 함수항 급수에 대해 이미 아는 정리(M 판정법, 항별 적분)를 그대로 쓸 수 있습니다. 반면 $n \ge 0$의 급수와 $n \ge 1$의 음의 첨자 급수를 따로 수렴시키는 것은 더 강한 조건입니다. (6)이 그 한 방향이고, 반대 방향이 틀린 예가 아래에 있습니다.

푸리에 급수는 계수가 $\hat{f}(n)$인 삼각급수이고, 그 부분합 $s_N(f; x)$는 언제나 삼각다항식입니다. 부분합이 $f$로 돌아오는지는 이 정의만으로는 알 수 없습니다.

:::figure{name="fourier-partial-sums" alt="위에는 주황 톱니 모양 함수 r과 N이 4인 파란 부분합, 마지막에 더한 사인 물결이 있다. 아래에는 x가 2일 때 N이 0부터 30까지인 부분합의 값이 높이 2인 선의 위아래에 점으로 찍혀 있다."}
$-\pi < x < \pi$에서 $r(x) = x$이고 $r(\pm\pi) = 0$인 [[fourier-coefficients-of-basic-functions|톱니 모양 함수]] $r$의 부분합 $s_N(r; x)$입니다. $N$을 하나 늘릴 때마다 초록 점선의 물결이 하나 더해집니다. 아래는 $x$를 하나 정하고 $N$만 늘린 값들입니다. 삼각급수가 $x$에서 수렴하는지는 이 점들의 수열에 대한 물음입니다.
:::

## 증명

:::idea
부분합은 계수가 $\hat{f}(n)$인 삼각다항식이므로 (1)–(3)은 삼각다항식과 푸리에 계수의 성질을 옮긴 것이다. (4)는 정의를 다시 쓴 것이고, 대칭 합을 $n$과 $-n$의 짝으로 묶으면 $0$부터의 합이 된다는 양쪽 유한 합의 정의가 열쇠이다.
:::

:::hint
(4)의 (ii)에서 고른 수렴의 정의는 자연수 $j$로 번호를 붙이므로, $N = j - 1$로 옮겨 $N_0 = M - 1$과 $M = N_0 + 1$을 맞춥니다.
:::

:::proof
"계수 (n)"은 [[fourier-coefficients]], "삼각 (n)"은 [[trigonometric-polynomial]], "직교 (n)"은 [[orthogonality-of-complex-exponentials]], "양쪽 합 (n)"은 [[symmetric-finite-sum]], "수열 (n)"은 [[convergence-of-complex-sequences]], "급수 (n)"은 [[complex-series]]의 번호이다.

**1의 증명.** 삼각다항식의 정의에 의해 $x$에서의 값이 $s_N(f; x)$인 함수는 $\hat{f}(-N), \dots, \hat{f}(N)$이 나타내는 차수가 $N$ 이하인 삼각다항식이고, 직교 (4)의 (ii)에 의해 그 $n$번째 계수는 $|n| \le N$이면 $\hat{f}(n)$, 범위 밖이면 $0$이다. 삼각 (5)에 의해 이 함수는 $2\pi$-주기이고 연속미분가능하며, 계수 (6)에 의해 적분가능한 $2\pi$-주기함수이다. $p$가 $c_{-M}, \dots, c_M$이 나타내는 삼각다항식이고 $N \ge M$이면, 계수 (6)과 직교 (4)의 (ii)에 의해 $|n| \le M$에서 $\hat{p}(n) = c_n$이고 $M < |n| \le N$에서 $\hat{p}(n) = 0$이다. 삼각 (1)의 (ii)에 의해 $\hat{p}(-N), \dots, \hat{p}(N)$도 $p$를 나타내므로 모든 $x$에서 $s_N(p; x) = p(x)$이다.

**2의 증명.** 계수 (2)와 양쪽 합 (3)에 의해
$$
\begin{aligned}
&s_N(f + g; x) \\
&\quad = \sum_{n=-N}^{N} \bigl(\hat{f}(n) + \hat{g}(n)\bigr)\exp(inx) \\
&\quad = s_N(f; x) + s_N(g; x)
\end{aligned}
$$
이고, 차와 $w$배도 같다. 계수 (3)에 의해 $\widehat{\overline{f}}(n) = \overline{\hat{f}(-n)}$이다. 삼각 (3)에 의해, $\hat{f}(-N), \dots, \hat{f}(N)$이 나타내는 삼각다항식의 켤레의 $x$에서의 값은 $\sum_{n=-N}^{N} \overline{\hat{f}(-n)}\exp(inx)$이므로
$$
\begin{aligned}
\overline{s_N(f; x)} &= \sum_{n=-N}^{N} \widehat{\overline{f}}(n)\exp(inx) \\
&= s_N(\overline{f}; x)
\end{aligned}
$$
이다. $f$가 실숫값이면 [[complex-conjugate]]의 (4)에 의해 $\overline{f} = f$이므로 $\overline{s_N(f; x)} = s_N(f; x)$이고, 같은 번호에 의해 $s_N(f; x)$는 실수인 복소수이다.

**3의 증명.** $c_n = \hat{f}(n)$($|n| \le N$)으로 두자. 계수 (4)의 (i)에 의해 $a_0(f) = 2c_0$이고 $1 \le n \le N$에서 $a_n(f) = c_n + c_{-n}$, $b_n(f) = i(c_n - c_{-n})$이다. 삼각 (4)의 (ii)의 둘째 문장에 의해, 이 $a_n(f)$, $b_n(f)$로 쓴 진술의 오른쪽은 $c_{-N}, \dots, c_N$이 나타내는 삼각다항식의 $x$에서의 값, 곧 $s_N(f; x)$이다. $f$가 실숫값이면 계수 (4)의 (ii)에 의해 $a_n(f)$, $b_n(f)$는 실수인 복소수이므로, 삼각 (4)의 (iii)에 의해 그 실수부로 쓴 실수의 유한 합을 $\iota$로 옮긴 것이 같은 삼각다항식의 값이다.

**4의 증명.** (i) 수열 (6)의 (ii)의 첫 문장이다.

(ii) 정의의 사상의 열을 $(T_j)$라 하자. 자연수 $j$에서 $T_j$는 $(j - 1)$번째 대칭 부분합을 $A$로 제한한 것이다. [[uniform-convergence|고른 수렴]]의 정의와 $\mathbb{C}$의 거리 $|z - w|$에 의해, $(T_j)$가 $g$로 고르게 수렴하는 것은 정확히 모든 $\varepsilon > 0$에 대하여 자연수 $M$이 있어 $j \ge M$인 모든 자연수 $j$와 $A$의 모든 $x$에서 $|T_j(x) - g(x)| < \varepsilon$일 때이다. 이런 $M$이 있으면 $N_0 = M - 1$로 두면 $N \ge N_0$인 $N$에서 $j = N + 1 \ge M$이므로 진술의 부등식이 성립한다. 거꾸로 진술의 $N_0$이 있으면 $M = N_0 + 1$로 두면 $j \ge M$인 $j$에서 $N = j - 1 \ge N_0$이다.

(iii) 양쪽 합의 정의에 의해 $\sum_{n=-N}^{N} c_n\exp(inx) = c_0\exp(i\,\iota(0)\,\iota(x)) + \sum_{k=1}^{N} (c_k\exp(ikx) + c_{-k}\exp(-ikx))$이고, $\exp(0) = 1$이므로 첫 항은 $c_0 = u_0(x)$이다. $-ikx = i(-k)x$이므로 둘째 합의 $k$번째 항은 $u_k(x)$이다. [[complex-finite-sum]]의 (8)에 의해 $\sum_{k=0}^{N} u_k(x) = u_0(x) + \sum_{k=1}^{N} u_k(x)$이므로 첫 등식이 나온다. 따라서 $N$에서의 값이 대칭 부분합인 0부터 번호가 붙은 수열은 $N$에서의 값이 $\sum_{k=0}^{N} u_k(x)$인 수열과 같고, 급수 (1)에 의해 이것이 $L$로 수렴하는 것은 정확히 $(u_k(x))_{k \ge 0}$의 급수가 수렴하고 합이 $L$일 때이다. [[uniform-convergence-and-complex-valued-integrals|고른 수렴과 복소수값 함수의 적분]]의 부분합 사상의 정의에 의해 $(u_k|_A)_{k \ge 0}$의 부분합 사상의 열의 $j$번째 항은 $G_{j-1}$, 곧 $x \in A$에서의 값이 $\sum_{k=0}^{j-1} u_k(x)$인 사상이고, 이것은 정의의 $(j - 1)$번째 대칭 부분합을 $A$로 제한한 것과 같은 사상이다. 함수항 급수의 고른 수렴은 이 열의 고른 수렴이므로 마지막 문장이 나온다.

**5의 증명.** (4)의 (ii)의 $N_0$은 $A$의 각 점 $x$에서 (4)의 (i)의 조건을 $L = g(x)$로 만족하므로 첫 문장이 나온다. $g$와 $h$로 고르게 수렴하면 $A$의 각 $x$에서 대칭 부분합의 수열이 $g(x)$와 $h(x)$로 수렴하고, 수열 (6)의 (i)과 수열 (2)에 의해 $g(x) = h(x)$이다. 마지막 문장도 수열 (6)의 (i)과 수열 (2)이다.

**6의 증명.** $t_n = c_n\exp(inx)$($n \ge 0$)로 두고, $w_0 = 0$, $n \ge 1$에서 $w_n = c_{-n}\exp(-inx)$로 두자. 급수 (4)에 의해 $(w_n)_{n \ge 0}$의 급수는 수렴하고 $\sum_{n=0}^{\infty} w_n = 0 + \sum_{n=1}^{\infty} c_{-n}\exp(-inx)$이다. 급수 (5)에 의해 $t_n + w_n$의 급수는 수렴하고 그 합은 진술의 오른쪽이다. $t_0 + w_0 = c_0 = u_0(x)$이고 $k \ge 1$에서 $t_k + w_k = u_k(x)$이므로, (4)의 (iii)에 의해 삼각급수는 $x$에서 그 합으로 수렴한다. $\blacksquare$
:::

## 예시와 반례

:::example[삼각다항식의 푸리에 급수]
$p(x) = 1 + 4\cos(2x)$인 삼각다항식은 $c_0 = 1$, $c_{\pm 2} = 2$이고 나머지가 $0$인 계수가 나타냅니다. [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $\hat{p}(n)$은 이 계수와 같으므로 $s_0(p; x) = 1$, $s_1(p; x) = 1$이고, (1)에 의해 $N \ge 2$이면 $s_N(p; x) = p(x)$입니다. 부분합의 열이 $N = 2$부터 $p$와 같으므로 (4)의 (ii)에서 모든 $\varepsilon$에 $N_0 = 2$를 잡을 수 있고, $p$의 푸리에 급수는 $\mathbb{R}$ 위에서 $p$로 고르게 수렴합니다.
:::

:::counterexample[대칭 부분합만 수렴하는 삼각급수]
$c_0 = 0$이고 양의 정수 $n$에 대하여 $c_n = 1/n$, $c_{-n} = -1/n$인 정수로 번호가 붙은 복소수열을 보겠습니다. $x = 0$에서 $\exp(in \cdot 0) = 1$이므로 (4)의 (iii)의 $u_k(0)$은 $k \ge 1$에서 $1/k - 1/k = 0$이고 $u_0(0) = 0$입니다. 그래서 모든 대칭 부분합이 $0$이고, 이 삼각급수는 $x = 0$에서 $0$으로 수렴합니다. 그러나 $n \ge 1$에서 정해진 항 $c_n\exp(in \cdot 0) = 1/n$의 급수는 [[harmonic-series-diverges|조화급수의 발산]]과 [[complex-series|복소 급수]]의 (3)에 의해 발산하고, [[complex-series|복소 급수]]의 (4)에 의해 $n \ge 0$의 급수도 발산합니다. 따라서 (6)의 가정이 성립하지 않아도 대칭 부분합은 수렴할 수 있습니다.
:::

## 확인 질문

:::check[$(c_n)$의 $0$번째 대칭 부분합은 어떤 함수인가?]
$N = 0$이면 양쪽 유한 합은 $n = 0$의 항 하나이고 $\exp(i \cdot 0 \cdot x) = 1$이므로, 값이 $c_0$인 상수함수입니다.
:::

:::check[적분가능한 $2\pi$-주기함수 $f$, $g$에서 $s_3(2f - g; x)$를 $s_3(f; x)$와 $s_3(g; x)$로 쓰면?]
(2)에 의해 $s_3(2f - g; x) = s_3(2f; x) - s_3(g; x) = 2s_3(f; x) - s_3(g; x)$입니다.
:::
