---
title: 삼각다항식
title_en: Trigonometric Polynomial
aliases: [차수가 N 이하인 삼각다항식, 삼각 다항식, trigonometric polynomial, trigonometric polynomial of degree at most N]
kind: definition
field: harmonic-analysis
msc: ["42A05"]
level: undergrad
summary: "정수 n 마다 정한 복소수 c_n 으로 Σ_{n=−N}^{N} c_n exp(inx) 꼴로 쓰이는 함수 ℝ → ℂ 를 차수가 N 이하인 삼각다항식이라 한다. 차수를 늘리기, exp(ikx)·cos(kx)·sin(kx)·상수, 합·복소수배·켤레·실수부·허수부, 코사인과 사인의 꼴과의 계수 바꿈 c₀ = a₀/2, c_n = (a_n − ib_n)/2, c_{−n} = (a_n + ib_n)/2, 2π-주기성, 연속미분가능성과 도함수를 진술한다."
requires: [recursion-theorem, interval, real-number-arithmetic, finite-sum-of-reals, complex-number, complex-field, complex-conjugate, complex-finite-sum, addition-law-of-complex-exponential, cosine-and-sine, periodicity-of-trigonometric-functions, continuity-of-complex-operations, integral-of-complex-valued-function, derivative-of-complex-valued-function, periodic-function, symmetric-finite-sum]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.1소절 Trigonometric polynomials (p.192); 11.4절 Complex exponential and trigonometric functions, 11.4.2소절 Trigonometric functions and π (p.164)"
    checked: original
    note: "출처는 삼각다항식을 a₀ + Σ_{n=1}^{N}(a_n cos(nx) + b_n sin(nx)) 꼴의 'expression' 이라 하고, 오일러 공식에 의해 이것이 Σ_{n=−N}^{N} c_n e^{inx} 꼴과 'equivalently' 같다고 적는다(p.192). 이 항목은 삼각다항식을 함수 ℝ → ℂ 로 정의하고, 두 꼴 사이의 계수 바꿈을 (4)에서 식으로 진술해 증명한다. 출처의 실수 꼴은 상수항을 a₀ 로 두고, 이 항목은 a₀/2 로 둔다. 출처는 cos(nx), sin(nx), e^{inx} 가 2π-periodic 이므로 삼각다항식도 2π-periodic 이라 하고, d/dx e^{inx} = (in)e^{inx} 를 적는다(p.192). (5)가 이 둘을 증명한다. 11.4.2소절(p.164)은 cos(z) := (e^{iz} + e^{−iz})/2, sin(z) := (e^{iz} − e^{−iz})/(2i) 로 정의한다. (2)의 (ii)가 실수 x 에서의 같은 식이다."
  - ref: lebl-diffyqs
    loc: "4.2.3소절 The trigonometric series (p.200); 4.2.4소절 Exercises, Exercise 4.2.9 (p.207); 2.2.2소절 Complex numbers and Euler’s formula, Exercise 2.2.4 (p.87)"
    checked: original
    note: "출처는 2π-주기함수를 a₀/2 + Σ_{n=1}^{∞}(a_n cos(nt) + b_n sin(nt)) 꼴의 급수로 나타내려 하고, 상수항의 계수를 a₀/2 로 쓰는 것은 편의를 위해서라고 적는다(p.200). (4)의 a₀/2 는 이 정규화를 따른다. Exercise 4.2.9(p.207)는 오일러 공식으로 a₀/2 + Σ(a_n cos(nt) + b_n sin(nt)) 를 Σ_{m=−∞}^{∞} c_m e^{imt} 로 쓰는 복소수 c_m 이 있음을 보이게 하고(수렴은 신경 쓰지 말라고 한다), 힌트로 c₀ + Σ_{m=1}^{∞}(c_m e^{imt} + c_{−m} e^{−imt}) 꼴에서 시작하라고 한다. (4)는 이것을 유한 합에 대해 계수의 식까지 진술한 것이다. Exercise 2.2.4(p.87)는 cos θ = (e^{iθ} + e^{−iθ})/2, sin θ = (e^{iθ} − e^{−iθ})/(2i) 를 유도하게 한다. (2)의 (ii)가 같은 등식이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]]의 것이다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 양쪽 유한 합 $\sum_{n=-N}^{N}$은 [[symmetric-finite-sum|양쪽 유한 합]], 복소수의 유한 합 $\sum_{n=1}^{N}$은 [[complex-finite-sum|복소수의 유한 합]], 실수의 유한 합은 [[finite-sum-of-reals|실수의 유한 합]] 항목의 것이다. 함수 $p : \mathbb{R} \to \mathbb{C}$에 대한 $\overline{p}$, $\operatorname{Re} p$, $\operatorname{Im} p$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이고, 주기함수는 [[periodic-function]], 미분은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 것이다. 정수 $n$과 실수 $x$에 대하여 $inx$는 복소수 $i\,\iota(n)\,\iota(x)$이고, [[complex-field]]의 (2)에 의해 이것은 $i\,\iota(nx)$와 같다.

**삼각다항식.** $N$을 $0$ 이상인 정수라 하자. 함수 $p : \mathbb{R} \to \mathbb{C}$가 **차수가 $N$ 이하인 삼각다항식**(trigonometric polynomial of degree at most $N$)이라는 것은 $-N \le n \le N$인 정수 $n$마다 복소수 $c_n$이 있어 모든 실수 $x$에서
$$
p(x) = \sum_{n=-N}^{N} c_n \exp(inx)
$$
일 때이다. 이때 복소수 $c_{-N}, \dots, c_N$이 $p$를 **나타낸다**고 한다. 어떤 $0$ 이상인 정수 $N$에 대하여 차수가 $N$ 이하인 삼각다항식인 함수를 **삼각다항식**이라 한다. 거꾸로 $-N \le n \le N$인 정수 $n$마다 복소수 $c_n$이 정해져 있으면, [[recursion-theorem|재귀 정리]]의 (1)에 의해 $x$에서의 값이 $\sum_{n=-N}^{N} c_n \exp(inx)$인 함수 $\mathbb{R} \to \mathbb{C}$가 있고, 이것은 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이다.

다음이 성립한다.

1. (양쪽 합의 두 가지 사실)
   - (i) $-N \le n \le N$인 정수 $n$마다 복소수 $z_n$이 정해져 있고, $|k| \le N$인 정수 $k$가 있어 $n \ne k$인 모든 $n$에서 $z_n = 0$이면 $\sum_{n=-N}^{N} z_n = z_k$이다.
   - (ii) (차수 늘리기) $p$가 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이고 $N \le M$이면, $N < |n| \le M$에서 $c_n = 0$으로 둔 $c_{-M}, \dots, c_M$이 $p$를 나타낸다. 따라서 $p$는 차수가 $M$ 이하인 삼각다항식이고, 삼각다항식 둘은 같은 $N$에 대하여 차수가 $N$ 이하인 삼각다항식으로 나타낼 수 있다.
2. (기본 함수)
   - (i) 정수 $k$에 대하여 $x$에서의 값이 $\exp(ikx)$인 함수 $\mathbb{R} \to \mathbb{C}$는 $c_k = 1$이고 $n \ne k$에서 $c_n = 0$인 $c_{-|k|}, \dots, c_{|k|}$가 나타내는 차수가 $|k|$ 이하인 삼각다항식이다. 값이 복소수 $c$인 상수함수는 $c_0 = c$가 나타내는 차수가 $0$ 이하인 삼각다항식이다.
   - (ii) $0$ 이상인 정수 $k$와 실수 $x$에 대하여
     $$
     \begin{aligned}
     \cos(kx) &= \frac{1}{2}\exp(ikx) \\
     &\quad + \frac{1}{2}\exp(-ikx), \\
     \sin(kx) &= \frac{1}{2i}\exp(ikx) \\
     &\quad - \frac{1}{2i}\exp(-ikx)
     \end{aligned}
     $$
     이다(왼쪽은 [[complex-field]]의 (3)의 약속대로 $\iota$로 옮긴 것이다). 따라서 $k \ge 1$이면 $x$에서의 값이 $\cos(kx)$인 함수 $\mathbb{R} \to \mathbb{C}$는 $c_k = c_{-k} = 1/2$이고 나머지가 $0$인 계수가, $x$에서의 값이 $\sin(kx)$인 함수는 $c_k = 1/(2i) = -i/2$, $c_{-k} = -1/(2i) = i/2$이고 나머지가 $0$인 계수가 나타내는 차수가 $k$ 이하인 삼각다항식이다. $k = 0$이면 두 함수는 값이 $1$, $0$인 상수함수이다.
3. (연산) $p$, $q$를 각각 $c_{-N}, \dots, c_N$과 $d_{-N}, \dots, d_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이라 하고 $w$를 복소수라 하자. 그러면 $p + q$, $p - q$, $wp$는 각각 $c_n + d_n$, $c_n - d_n$, $w c_n$이 나타내는 차수가 $N$ 이하인 삼각다항식이다. $\overline{p}$는 $\overline{c_{-n}}$이 나타내는 차수가 $N$ 이하인 삼각다항식이고, 모든 실수 $x$에서
   $$
   \overline{p(x)} = \sum_{n=-N}^{N} \overline{c_{-n}} \exp(inx)
   $$
   이다. $x$에서의 값이 $\operatorname{Re} p(x)$, $\operatorname{Im} p(x)$인 함수 $\mathbb{R} \to \mathbb{C}$, 곧 $\iota \circ \operatorname{Re} p$와 $\iota \circ \operatorname{Im} p$는 각각 $(c_n + \overline{c_{-n}})/2$와 $(c_n - \overline{c_{-n}})/(2i)$가 나타내는 차수가 $N$ 이하인 삼각다항식이다.
4. (코사인과 사인의 꼴)
   - (i) $p$가 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이고 $1 \le n \le N$에서 $\alpha_n = c_n + c_{-n}$, $\beta_n = i(c_n - c_{-n})$으로 두면, 모든 실수 $x$에서
     $$
     \begin{aligned}
     p(x) ={}& c_0 + \sum_{n=1}^{N} \alpha_n \cos(nx) \\
     &+ \sum_{n=1}^{N} \beta_n \sin(nx)
     \end{aligned}
     $$
     이다.
   - (ii) $a_0, a_1, \dots, a_N$과 $b_1, \dots, b_N$이 복소수이면, $x$에서의 값이
     $$
     \begin{aligned}
     &\frac{a_0}{2} + \sum_{n=1}^{N} \bigl(a_n \cos(nx) \\
     &\qquad + b_n \sin(nx)\bigr)
     \end{aligned}
     $$
     인 함수 $\mathbb{R} \to \mathbb{C}$는 $1 \le n \le N$에서
     $$
     \begin{gathered}
     c_0 = \frac{a_0}{2}, \quad c_n = \frac{a_n - i b_n}{2}, \\
     c_{-n} = \frac{a_n + i b_n}{2}
     \end{gathered}
     $$
     인 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이다. 거꾸로 $c_{-N}, \dots, c_N$이 주어질 때 $a_0 = 2c_0$, $a_n = c_n + c_{-n}$, $b_n = i(c_n - c_{-n})$($1 \le n \le N$)으로 두면 이 $a_n$, $b_n$에서 위의 식으로 얻는 계수는 처음의 $c_n$이다. 따라서 (i)의 삼각다항식은 이 $a_n$, $b_n$으로 위의 꼴로 쓰인다.
   - (iii) (ii)에서 $a_0, \dots, a_N$, $b_1, \dots, b_N$이 모두 실수이면, $x$에서의 값이 $a_0/2 + \sum_{n=1}^{N} (a_n \cos(nx) + b_n \sin(nx))$(실수의 유한 합)인 실함수 $u : \mathbb{R} \to \mathbb{R}$에 대하여 $\iota \circ u$가 (ii)의 삼각다항식이다. 이때 $1 \le n \le N$에서 $c_{-n} = \overline{c_n}$이고 $c_0$은 실수인 복소수이다.
5. (주기, 연속, 미분) $p$가 $c_{-N}, \dots, c_N$이 나타내는 차수가 $N$ 이하인 삼각다항식이면 $p$는 $2\pi$-주기이고 연속미분가능하며, 모든 실수 $x$에서
   $$
   p'(x) = \sum_{n=-N}^{N} i n c_n \exp(inx)
   $$
   이다. 따라서 $p'$은 $i n c_n$이 나타내는 차수가 $N$ 이하인 삼각다항식이다. 또 $p$는 연속이므로 모든 닫힌구간에서 적분가능하다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field, and conjugates are those of the entry on the complex conjugate. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, and cosine and sine are those of the entry on cosine and sine. The symmetric finite sum $\sum_{n=-N}^{N}$ is that of the entry on symmetric finite sums, the complex finite sum $\sum_{n=1}^{N}$ is that of the entry on complex finite sums, and real finite sums are those of the entry on finite sums of reals. For a function $p : \mathbb{R} \to \mathbb{C}$, $\overline{p}$, $\operatorname{Re} p$, $\operatorname{Im} p$ are those of the preamble of the entry on continuity of complex operations; periodic functions are those of the entry on periodic functions, and derivatives are those of the entry on derivatives of complex-valued functions of a real variable. For an integer $n$ and a real number $x$, $inx$ is the complex number $i\,\iota(n)\,\iota(x)$, which by item (2) of the entry on the complex field equals $i\,\iota(nx)$.

**Trigonometric polynomials.** Let $N$ be an integer with $N \ge 0$. A function $p : \mathbb{R} \to \mathbb{C}$ is a **trigonometric polynomial of degree at most $N$** if for each integer $n$ with $-N \le n \le N$ there is a complex number $c_n$ such that for every real number $x$
$$
p(x) = \sum_{n=-N}^{N} c_n \exp(inx).
$$
The complex numbers $c_{-N}, \dots, c_N$ are then said to **represent** $p$. A function that is a trigonometric polynomial of degree at most $N$ for some integer $N \ge 0$ is called a **trigonometric polynomial**. Conversely, if a complex number $c_n$ is determined for each integer $n$ with $-N \le n \le N$, then by item (1) of the recursion theorem there is a function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is $\sum_{n=-N}^{N} c_n \exp(inx)$, and it is the trigonometric polynomial of degree at most $N$ represented by $c_{-N}, \dots, c_N$.

The following hold.

1. (Two facts on symmetric sums)
   - (i) If a complex number $z_n$ is determined for each integer $n$ with $-N \le n \le N$, and there is an integer $k$ with $|k| \le N$ such that $z_n = 0$ for every $n \ne k$, then $\sum_{n=-N}^{N} z_n = z_k$.
   - (ii) (Raising the degree) If $p$ is the trigonometric polynomial of degree at most $N$ represented by $c_{-N}, \dots, c_N$ and $N \le M$, then $c_{-M}, \dots, c_M$, with $c_n = 0$ for $N < |n| \le M$, represent $p$. Hence $p$ is a trigonometric polynomial of degree at most $M$, and any two trigonometric polynomials can be written as trigonometric polynomials of degree at most $N$ for the same $N$.
2. (Basic functions)
   - (i) For an integer $k$, the function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is $\exp(ikx)$ is the trigonometric polynomial of degree at most $|k|$ represented by $c_{-|k|}, \dots, c_{|k|}$ with $c_k = 1$ and $c_n = 0$ for $n \ne k$. The constant function with value a complex number $c$ is the trigonometric polynomial of degree at most $0$ represented by $c_0 = c$.
   - (ii) For an integer $k \ge 0$ and a real number $x$,
     $$
     \begin{aligned}
     \cos(kx) &= \frac{1}{2}\exp(ikx) \\
     &\quad + \frac{1}{2}\exp(-ikx), \\
     \sin(kx) &= \frac{1}{2i}\exp(ikx) \\
     &\quad - \frac{1}{2i}\exp(-ikx)
     \end{aligned}
     $$
     (the left-hand sides are moved by $\iota$ according to the convention of item (3) of the entry on the complex field). Hence if $k \ge 1$, the function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is $\cos(kx)$ is the trigonometric polynomial of degree at most $k$ represented by the coefficients $c_k = c_{-k} = 1/2$ and all others $0$, and the function whose value at $x$ is $\sin(kx)$ is the one represented by $c_k = 1/(2i) = -i/2$, $c_{-k} = -1/(2i) = i/2$ and all others $0$. If $k = 0$, the two functions are the constant functions with values $1$ and $0$.
3. (Operations) Let $p$, $q$ be the trigonometric polynomials of degree at most $N$ represented by $c_{-N}, \dots, c_N$ and $d_{-N}, \dots, d_N$ respectively, and let $w$ be a complex number. Then $p + q$, $p - q$, $wp$ are the trigonometric polynomials of degree at most $N$ represented by $c_n + d_n$, $c_n - d_n$, $w c_n$ respectively. $\overline{p}$ is the trigonometric polynomial of degree at most $N$ represented by $\overline{c_{-n}}$, and for every real number $x$
   $$
   \overline{p(x)} = \sum_{n=-N}^{N} \overline{c_{-n}} \exp(inx).
   $$
   The functions $\mathbb{R} \to \mathbb{C}$ whose values at $x$ are $\operatorname{Re} p(x)$ and $\operatorname{Im} p(x)$, that is $\iota \circ \operatorname{Re} p$ and $\iota \circ \operatorname{Im} p$, are the trigonometric polynomials of degree at most $N$ represented by $(c_n + \overline{c_{-n}})/2$ and $(c_n - \overline{c_{-n}})/(2i)$ respectively.
4. (The cosine and sine form)
   - (i) If $p$ is the trigonometric polynomial of degree at most $N$ represented by $c_{-N}, \dots, c_N$, and $\alpha_n = c_n + c_{-n}$, $\beta_n = i(c_n - c_{-n})$ for $1 \le n \le N$, then for every real number $x$
     $$
     \begin{aligned}
     p(x) ={}& c_0 + \sum_{n=1}^{N} \alpha_n \cos(nx) \\
     &+ \sum_{n=1}^{N} \beta_n \sin(nx).
     \end{aligned}
     $$
   - (ii) If $a_0, a_1, \dots, a_N$ and $b_1, \dots, b_N$ are complex numbers, then the function $\mathbb{R} \to \mathbb{C}$ whose value at $x$ is
     $$
     \begin{aligned}
     &\frac{a_0}{2} + \sum_{n=1}^{N} \bigl(a_n \cos(nx) \\
     &\qquad + b_n \sin(nx)\bigr)
     \end{aligned}
     $$
     is the trigonometric polynomial of degree at most $N$ represented by $c_{-N}, \dots, c_N$ with, for $1 \le n \le N$,
     $$
     \begin{gathered}
     c_0 = \frac{a_0}{2}, \quad c_n = \frac{a_n - i b_n}{2}, \\
     c_{-n} = \frac{a_n + i b_n}{2}.
     \end{gathered}
     $$
     Conversely, given $c_{-N}, \dots, c_N$, put $a_0 = 2c_0$, $a_n = c_n + c_{-n}$, $b_n = i(c_n - c_{-n})$ ($1 \le n \le N$); then the coefficients obtained from these $a_n$, $b_n$ by the formulas above are the original $c_n$. Hence the trigonometric polynomial of (i) is written in the form above with these $a_n$, $b_n$.
   - (iii) If in (ii) all of $a_0, \dots, a_N$, $b_1, \dots, b_N$ are real numbers, then for the real-valued function $u : \mathbb{R} \to \mathbb{R}$ whose value at $x$ is $a_0/2 + \sum_{n=1}^{N} (a_n \cos(nx) + b_n \sin(nx))$ (a real finite sum), $\iota \circ u$ is the trigonometric polynomial of (ii). In this case $c_{-n} = \overline{c_n}$ for $1 \le n \le N$ and $c_0$ is a real complex number.
5. (Periodicity, continuity, differentiation) If $p$ is the trigonometric polynomial of degree at most $N$ represented by $c_{-N}, \dots, c_N$, then $p$ is $2\pi$-periodic and continuously differentiable, and for every real number $x$
   $$
   p'(x) = \sum_{n=-N}^{N} i n c_n \exp(inx).
   $$
   Hence $p'$ is the trigonometric polynomial of degree at most $N$ represented by $i n c_n$. Moreover $p$ is continuous, so it is integrable on every closed interval.
:::

## 직관

삼각다항식은 $\exp(inx)$들을 유한 개만 복소수배해 더한 함수입니다. $\exp(inx) = \cos(nx) + i\sin(nx)$이므로 코사인과 사인을 유한 개 더한 것이라 해도 같고, (4)는 두 꼴의 계수를 바꾸는 식입니다. 실수 꼴의 상수항을 $a_0/2$로 두는 것은, 그래야 뒤에서 계수를 적분으로 구할 때 $a_0$도 다른 $a_n$과 같은 식으로 나오기 때문입니다.

"다항식"이라는 이름은 $z = \exp(ix)$로 두면 $\exp(inx) = z^n$이 되어 $p(x)$가 $z$의 거듭제곱(음의 거듭제곱도 포함)의 일차결합이 되는 데서 왔습니다. 다만 여기서 삼각다항식은 함수이고, 같은 함수를 나타내는 계수가 하나뿐이라는 것은 정의에서 바로 나오지 않습니다. 그것은 다음 항목에서 적분으로 계수를 되찾아 보입니다. 그때까지는 "나타내는 계수" 하나를 정해 두고 말합니다. 같은 이유로 "차수가 $N$ 이하"는 있고 "차수가 $N$"은 두지 않습니다. 차수가 $0$ 이하인 삼각다항식은 상수함수입니다.

(3)에서 켤레를 취하면 $\exp(inx)$의 켤레가 $\exp(-inx)$이므로 $n$번째 자리에 $-n$번째 계수의 켤레가 옵니다. 그래서 실수부는 $c_n$과 $\overline{c_{-n}}$의 평균이 계수가 됩니다. $p$가 실숫값이면 $c_{-n} = \overline{c_n}$이라는 것은 이 식과 계수가 하나뿐이라는 것을 합쳐 다음 항목에서 얻습니다.

(5)에서 도함수의 계수 $inc_n$은 $n = 0$에서 $0$입니다. 상수항은 미분하면 없어지고, 나머지 항의 계수는 $in$배가 되어 절댓값이 $|n|$배가 됩니다.

## 증명

:::idea
양쪽 유한 합의 성질을 항 $c_n\exp(inx)$마다 쓴다. 코사인과 사인의 꼴은 오일러 공식으로 $\exp(inx)$와 $\exp(-inx)$를 짝지어 얻고, 주기와 미분은 항마다 따져 합으로 옮긴다.
:::

:::hint
(3)의 켤레에서는 $\overline{\exp(inx)} = \exp(-inx)$를 쓴 다음 첨자 $n$을 $-n$으로 뒤집습니다. (4)의 (i)은 양쪽 유한 합의 정의 $z_0 + \sum_{n=1}^{N}(z_n + z_{-n})$을 그대로 펼친 것입니다.
:::

:::proof
"양쪽 합 (n)"은 [[symmetric-finite-sum]]의 번호이고, "덧셈 법칙 (n)"은 [[addition-law-of-complex-exponential]], "미분 (n)"은 [[derivative-of-complex-valued-function]]의 번호이다.

**1의 증명.** (i) $K = |k|$로 두면 $K \le N$이고 $K < |n| \le N$인 $n$은 $k$가 아니므로 $z_n = 0$이다. 양쪽 합 (6)에 의해 $\sum_{n=-N}^{N} z_n = \sum_{n=-K}^{K} z_n$이다. $K = 0$이면 $k = 0$이고 양쪽 합 (1)에 의해 이 합은 $z_0 = z_k$이다. $K \ge 1$이면 양쪽 합 (1)을 $K - 1$에 써서
$$
\sum_{n=-K}^{K} z_n = \sum_{n=-(K-1)}^{K-1} z_n + z_K + z_{-K}
$$
이다. $|n| \le K - 1$이면 $n \ne k$이므로 첫 합의 항은 모두 $0$이고, 양쪽 합 (3)의 상수의 합에 의해 첫 합은 $(2K - 1) \cdot 0 = 0$이다. $K \ne -K$이므로 $z_K$와 $z_{-K}$ 가운데 하나는 $z_k$이고 다른 하나는 $0$이다. 따라서 합은 $z_k$이다.

(ii) 모든 $x$에서 $N < |n| \le M$이면 $c_n \exp(inx) = 0 \cdot \exp(inx) = 0$이므로 양쪽 합 (6)에 의해 $\sum_{n=-M}^{M} c_n \exp(inx) = \sum_{n=-N}^{N} c_n \exp(inx) = p(x)$이다. 삼각다항식 둘이 각각 차수가 $N_1$, $N_2$ 이하이면 $N = \max(N_1, N_2)$에 대하여 둘 다 차수가 $N$ 이하이다.

**2의 증명.** (i) $x$를 고정하고 $z_n = c_n \exp(inx)$로 두면 $n \ne k$에서 $z_n = 0$이므로 (1)의 (i)에 의해 $\sum_{n=-|k|}^{|k|} z_n = 1 \cdot \exp(ikx) = \exp(ikx)$이다. 상수함수는 양쪽 합 (1)의 $N = 0$인 경우에 의해 $c_0 = c$가 나타내는 합의 값이 $c\exp(i\,\iota(0)\,\iota(x)) = c\exp(0) = c$이다. 여기서 $\exp(0) = 1$은 덧셈 법칙 (3)을 $n = 0$에 쓴 것이다.

(ii) $ikx = i\,\iota(kx)$이므로 [[cosine-and-sine|코사인과 사인]]의 (1)에 의해 $\exp(ikx) = \cos(kx) + i\sin(kx)$이다. $-ikx = i\,\iota(-kx)$이고 같은 항목의 (3)에 의해 $\cos(-kx) = \cos(kx)$, $\sin(-kx) = -\sin(kx)$이므로 $\exp(-ikx) = \cos(kx) - i\sin(kx)$이다. 두 식을 더하고 빼면 $\exp(ikx) + \exp(-ikx) = 2\cos(kx)$, $\exp(ikx) - \exp(-ikx) = 2i\sin(kx)$이고, $2$와 $2i$로 나누면 진술의 식이다. $k \ge 1$이면 $\exp(ikx)$와 $\exp(-ikx)$의 함수는 (i)에 의해 차수가 $k$ 이하인 삼각다항식이므로, (3)의 합과 복소수배에 의해 $\cos(kx)$와 $\sin(kx)$의 함수는 진술의 계수가 나타내는 삼각다항식이다. $1/(2i) = -i/2$는 [[complex-field]]의 (5)의 $ii = -1$에서 나온다. $k = 0$이면 $\cos 0 = 1$, $\sin 0 = 0$이다([[cosine-and-sine]]의 (2)).

**3의 증명.** 합, 차, 복소수배는 모든 $x$에서 양쪽 합 (3)에 의해
$$
\begin{aligned}
&p(x) + q(x) \\
&\quad = \sum_{n=-N}^{N} (c_n + d_n) \exp(inx), \\
&w p(x) = \sum_{n=-N}^{N} w c_n \exp(inx)
\end{aligned}
$$
이고 차도 같다. 켤레는 양쪽 합 (2)와 [[complex-conjugate]]의 (2)에 의해 $\overline{p(x)} = \sum_{n=-N}^{N} \overline{c_n}\,\overline{\exp(inx)}$이다. 덧셈 법칙 (5)에 의해 $\overline{\exp(i\,\iota(nx))} = \exp(-i\,\iota(nx)) = \exp(-inx)$이다. $u_n = \overline{c_{-n}} \exp(inx)$로 두면 $\overline{c_n}\,\exp(-inx) = u_{-n}$이므로, 양쪽 합 (5)에 의해
$$
\overline{p(x)} = \sum_{n=-N}^{N} u_{-n} = \sum_{n=-N}^{N} u_n
$$
이고 이것이 진술의 식이다. 실수부와 허수부는 [[complex-conjugate]]의 (3)에 의해 $\operatorname{Re} p(x) = (p(x) + \overline{p(x)})/2$이고 $\operatorname{Im} p(x) = (p(x) - \overline{p(x)})/(2i)$이므로, 앞의 합, 차, 복소수배를 $p$와 $\overline{p}$에 쓰면 된다.

**4의 증명.** (i) 양쪽 유한 합의 정의에 의해 $p(x)$는 $c_0 \exp(i\,\iota(0)\,\iota(x))$에 $\sum_{n=1}^{N} (c_n \exp(inx) + c_{-n} \exp(-inx))$를 더한 것이고, $i\,\iota(0)\,\iota(x) = 0$이므로 첫 항은 $c_0\exp(0) = c_0$이다. (2)의 (ii)의 증명에서 $\exp(inx) = \cos(nx) + i\sin(nx)$, $\exp(-inx) = \cos(nx) - i\sin(nx)$이므로
$$
\begin{aligned}
&c_n \exp(inx) + c_{-n} \exp(-inx) \\
&\quad = (c_n + c_{-n}) \cos(nx) \\
&\qquad + i(c_n - c_{-n}) \sin(nx)
\end{aligned}
$$
이다. [[complex-finite-sum]]의 (1)에 의해 항마다 같은 두 유한 합은 같고, 같은 항목의 (4)의 선형성으로 합을 코사인의 합과 사인의 합으로 나누면 (i)이 나온다.

(ii) 진술의 $c_n$에 대하여 $c_n + c_{-n} = a_n$이고 $i(c_n - c_{-n}) = i(-ib_n) = b_n$이며($ii = -1$) $c_0 = a_0/2$이다. 따라서 $c_{-N}, \dots, c_N$이 나타내는 삼각다항식에 (i)을 쓰고 [[complex-finite-sum]]의 (4)로 두 합을 하나로 합치면 그 값은 진술의 식이다. 거꾸로 $a_0 = 2c_0$, $a_n = c_n + c_{-n}$, $b_n = i(c_n - c_{-n})$이면
$$
\begin{aligned}
&\frac{a_n - ib_n}{2} \\
&\quad = \frac{c_n + c_{-n} + (c_n - c_{-n})}{2} = c_n, \\
&\frac{a_n + ib_n}{2} \\
&\quad = \frac{c_n + c_{-n} - (c_n - c_{-n})}{2} = c_{-n}
\end{aligned}
$$
이고 $a_0/2 = c_0$이다. 그래서 (i)의 식은 같은 방법으로 두 합을 합치면 이 $a_n$, $b_n$으로 쓴 (ii)의 꼴이다.

(iii) [[complex-field]]의 (2)에 의해 $\iota$는 합과 곱을 지키고, [[complex-finite-sum]]의 (6)에 의해 실수의 유한 합을 $\iota$로 옮긴 것은 $\iota$로 옮긴 항의 복소수의 유한 합이다. 따라서 $\iota(u(x))$는 $a_n$, $b_n$, $\cos(nx)$, $\sin(nx)$를 $\iota$로 옮겨 계산한 (ii)의 식의 값이다. $a_n$, $b_n$이 실수이면 [[complex-conjugate]]의 (4)와 (2)에 의해 $\overline{a_n + ib_n} = a_n - ib_n$이므로 $c_{-n} = \overline{c_n}$이고, $c_0 = \iota(a_0/2)$는 실수인 복소수이다.

**5의 증명.** 정수 $n$과 실수 $x$에 대하여 $n(x + 2\pi) = nx + 2\pi n$이므로 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)에 의해 $\exp(in(x + 2\pi)) = \exp(i(nx + 2\pi n)) = \exp(inx)$이다. 양쪽 합 (1)의 둘째 문장에 의해 $p(x + 2\pi) = \sum c_n \exp(in(x + 2\pi)) = \sum c_n \exp(inx) = p(x)$이므로 $p$는 $2\pi$-주기이다.

미분 (8)을 복소수 $i\,\iota(n)$에 쓰면 $x$에서의 값이 $\exp(inx)$인 함수 $g$는 연속미분가능하고 $g'(x) = i\,\iota(n) \exp(inx)$이다. 미분 (4)에 의해 $g_n = c_n g$도 연속미분가능하고 $g_n'(x) = c_n \cdot in \exp(inx)$이다. 양쪽 합 (11)의 (iii)을 이 $g_n$과 $S = \mathbb{R}$에 쓰면 $p$는 연속미분가능하고 $p'(x) = \sum_{n=-N}^{N} i n c_n \exp(inx)$이다. 이것은 $i n c_n$이 나타내는 삼각다항식의 값이다. 미분 (1)에 의해 $p$는 연속이고, [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 (3)에 의해 모든 닫힌구간에서 적분가능하다. $\blacksquare$
:::

## 예시와 반례

:::example[코사인과 사인의 꼴로 주어진 삼각다항식]
$x$에서의 값이 $1 + 2\cos x - 4\sin(2x)$인 함수를 봅시다. (4)의 (ii)에서 $N = 2$, $a_0 = 2$, $a_1 = 2$, $b_1 = 0$, $a_2 = 0$, $b_2 = -4$이므로
$$
\begin{gathered}
c_0 = 1, \quad c_1 = c_{-1} = 1, \\
c_2 = \frac{0 - i(-4)}{2} = 2i, \\
c_{-2} = \frac{0 + i(-4)}{2} = -2i
\end{gathered}
$$
입니다. 곧 이 함수의 값은 $1 + \exp(ix) + \exp(-ix) + 2i\exp(2ix) - 2i\exp(-2ix)$입니다. 계수가 모두 실수인 $a_n$, $b_n$에서 왔으므로 (4)의 (iii)대로 $c_{-1} = \overline{c_1}$이고 $c_{-2} = -2i = \overline{2i} = \overline{c_2}$입니다.
:::

:::example[exp(ix) 의 실수부]
$p(x) = \exp(ix)$이면 $c_1 = 1$이고 나머지는 $0$입니다($N = 1$). (3)에 의해 $\iota \circ \operatorname{Re} p$의 계수는 $(c_n + \overline{c_{-n}})/2$이므로 $n = 1$에서 $(1 + 0)/2 = 1/2$, $n = -1$에서 $(0 + 1)/2 = 1/2$, $n = 0$에서 $0$입니다. 이것은 (2)의 (ii)의 $\cos x = (\exp(ix) + \exp(-ix))/2$와 같습니다. $p$ 자신은 $c_{-1} = 0 \ne 1 = \overline{c_1}$이고, 실제로 $p(\pi/2) = i$는 실수인 복소수가 아닙니다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)).
:::

:::counterexample[계수를 그대로 옮긴 실수 꼴]
$p(x) = \exp(ix)$를 실수 꼴로 쓸 때 $a_1 = c_1 = 1$, $b_1 = c_{-1} = 0$처럼 계수를 그대로 옮기면 $\cos x$가 되어 $p$와 다릅니다. (4)의 (i)에 따라 $a_1 = c_1 + c_{-1} = 1$, $b_1 = i(c_1 - c_{-1}) = i$로 두어야 하고, 그러면 $\cos x + i\sin x = \exp(ix)$입니다. 실수 꼴의 계수는 $c_n$과 $c_{-n}$ 둘 다에서 정해집니다.
:::

## 확인 질문

:::check[$c_{-1} = c_1 = 1/2$이고 나머지가 $0$인 계수가 나타내는 삼각다항식의 도함수는?]
(5)에 의해 도함수를 나타내는 계수는 $inc_n$이므로 $n = 1$에서 $i/2$, $n = -1$에서 $-i/2$, 나머지에서 $0$입니다. (2)의 (ii)에서 $\sin x$를 나타내는 계수는 $n = 1$에서 $-i/2$, $n = -1$에서 $i/2$이므로, (3)의 복소수배에 의해 도함수는 $-\sin x$를 $\iota$로 옮긴 함수입니다. 실제로 원래 함수는 $\cos x$입니다.
:::

:::check[차수가 $0$ 이하인 삼각다항식은 어떤 함수인가?]
$N = 0$이면 양쪽 합 (1)에 의해 $p(x) = c_0\exp(0) = c_0$이므로 값이 $c_0$인 상수함수입니다. 거꾸로 상수함수는 (2)의 (i)에 의해 차수가 $0$ 이하인 삼각다항식입니다.
:::
