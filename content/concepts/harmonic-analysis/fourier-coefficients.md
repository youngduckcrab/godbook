---
title: 푸리에 계수
title_en: Fourier Coefficients
aliases: [푸리에 계수, 적분가능한 2π-주기함수, 실수 꼴 푸리에 계수, 코사인 계수, 사인 계수, Fourier coefficient, Fourier coefficients, real Fourier coefficients]
kind: definition
field: harmonic-analysis
msc: ["42A16"]
level: undergrad
summary: "2π-주기이고 [−π, π] 에서 적분가능한 함수 f : ℝ → ℂ 의 n번째 푸리에 계수를 f̂(n) = (1/2π)∫_{−π}^{π} f(x)exp(−inx)dx 로, 실수 꼴 계수를 a_n(f) = (1/π)∫ f(x)cos(nx)dx, b_n(f) = (1/π)∫ f(x)sin(nx)dx 로 정의한다. 계수는 f 에 대해 선형이고, 켤레의 계수는 f̂(−n) 의 켤레이며, 두 꼴은 a_n = f̂(n) + f̂(−n), b_n = i(f̂(n) − f̂(−n)) 로 이어진다. 계수는 (1/2π)∫|f| 이하이고, 삼각다항식의 계수는 그 삼각다항식의 계수와 같으며, 유한 개의 점에서 값을 바꾸어도 계수는 그대로이다."
requires: [finite-set, complex-triangle-inequality, interval, real-number-arithmetic, riemann-integral, changing-finitely-many-values, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, addition-law-of-complex-exponential, cosine-and-sine, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, continuity-of-complex-operations, periodic-function, integral-of-periodic-function, complex-valued-products-and-integration-by-parts, trigonometric-polynomial, orthogonality-of-complex-exponentials]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.2소절 Fourier series (pp.193–195)"
    checked: original
    note: "출처는 적분가능한 함수 f : [−π, π] → ℂ 에 대하여 c_n = (1/2π)∫_{−π}^{π} f(x)e^{−inx} dx 를 f 의 Fourier coefficients 라 하고, 어느 함수의 계수인지 드러낼 때 f̂(n) 으로 쓴다(p.194). 이 항목은 계수를 2π-주기함수에 대해 정의하고, 출처처럼 [−π, π] 위의 함수에서 시작하는 경우는 (7)의 (iii)으로 주기적 연장의 계수와 같음을 보인다. 출처는 p.193 에서 Euler 공식으로 사인과 코사인의 급수 a₀ + Σ_{n=1}^∞ (a_n cos(nx) + b_n sin(nx)) 로도 모든 것을 할 수 있다고 적는데, 상수항을 a₀ 로 쓴다. 이 항목은 아래 Notes on Diffy Qs 의 정의처럼 a₀/2 로 쓴다. p.195 는 Example 11.8.3 의 h 에서 'integration does not notice if the value of a function changes at a single point' 라고 적는다. (7)이 이것을 유한 개의 점에 대해 진술한 것이다."
  - ref: lebl-diffyqs
    loc: "4.2.3소절 The trigonometric series (pp.200–201, p.205); 4.2.4소절 Exercises, Exercise 4.2.3 (p.206), Exercise 4.2.101, 4.2.103 (p.207)"
    checked: original
    note: "출처는 2π-주기함수 f(t) 를 a₀/2 + Σ_{n=1}^∞ (a_n cos(nt) + b_n sin(nt)) 로 나타내려 하고, 상수항의 계수를 'for convenience' a₀/2 로 쓴다고 적는다(p.200). 계수는 a_n = (1/π)∫_{−π}^{π} f(t)cos(nt) dt, b_n = (1/π)∫_{−π}^{π} f(t)sin(nt) dt, a₀ = (1/π)∫_{−π}^{π} f(t) dt 이다(p.201). 이 항목의 a_n(f), b_n(f) 가 이 정의이다. 출처는 4.2.3소절에서 계수를 정의할 때 적분가능성의 가정을 적지 않는다(책 전체에서 integrable, Riemann integr 는 0건이고, 4.3절(p.211)의 수렴 정리는 piecewise smooth 를 가정한다). p.205 는 사각파의 급수를 불연속점에서의 값을 바꾼 함수와 같게 만든 뒤 'We will generally not worry about changing the function values at several (finitely many) points' 라고 적는다. (7)이 계수가 유한 개의 점의 값에 기대지 않는다는 것을 진술한 것이다. Exercise 4.2.3(p.206)은 [−π, π] 위의 sin(5t) + cos(3t) 를, Exercise 4.2.101, 4.2.103(p.207)은 sin(t), sin²(t) 를 늘인 함수의 푸리에 급수를 구하게 한다. 예시 '삼각다항식의 계수'는 이것들처럼 삼각다항식의 계수를 구하는 것이고, (6)이 그 일반형이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 계수 계산과 출처 메모를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 켤레는 [[complex-conjugate]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이다. 함수 $f, g : \mathbb{R} \to \mathbb{C}$와 복소수 $c$에 대한 $f + g$, $f - g$, $cf$, $\overline{f}$, $\operatorname{Re} f$, $\operatorname{Im} f$, $|f|$는 [[continuity-of-complex-operations|복소수 연산의 연속]]의 머리말의 것이다. $p$-주기와 $p$-주기적 연장은 [[periodic-function|주기함수]]의 것이다. 복소수값 함수의 적분가능, 적분, 정의역이 더 큰 함수가 "$[a, b]$에서 적분가능"하다는 것과 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. 삼각다항식, 정수 $n$과 실수 $x$에 대한 $inx$는 [[trigonometric-polynomial|삼각다항식]]의 것이고, 삼각다항식의 $n$번째 계수는 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (4)의 (ii)의 것이다. 함수 $f : \mathbb{R} \to \mathbb{C}$가 **실숫값**이라는 것은 모든 실수 $x$에서 $f(x)$가 실수인 복소수라는 것이다.

**적분가능한 $2\pi$-주기함수.** 함수 $f : \mathbb{R} \to \mathbb{C}$가 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능할 때, $f$를 **적분가능한 $2\pi$-주기함수**라 한다. 이때 [[integral-of-periodic-function|주기함수의 적분]]의 (1)과 (2)에 의해 $f$는 모든 닫힌구간에서 적분가능하고, 모든 실수 $x$에서 $|f(x)| \le B$인 실수 $B$가 있다.

**푸리에 계수.** $f$를 적분가능한 $2\pi$-주기함수, $n$을 정수라 하자. 아래 (1)에 의해 $x$에서의 값이 $f(x)\exp(-inx)$인 함수는 $[-\pi, \pi]$에서 적분가능하다. 복소수
$$
\hat{f}(n) = \frac{1}{2\pi} \int_{-\pi}^{\pi} f(x) \exp(-inx)\,dx
$$
를 $f$의 $n$번째 **푸리에 계수**(Fourier coefficient)라 한다. 함수를 식으로 적을 때는 $\widehat{f + g}(n)$처럼 쓴다. 또 $0$ 이상인 정수 $n$과 양의 정수 $m$에 대하여 복소수
$$
\begin{aligned}
a_n(f) &= \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\,dx, \\
b_m(f) &= \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(mx)\,dx
\end{aligned}
$$
를 $f$의 **실수 꼴 푸리에 계수**라 한다. 여기서 $\cos(nx)$와 $\sin(mx)$는 [[complex-field]]의 (3)의 약속대로 $\iota$로 옮긴 복소수이다. 어느 함수의 계수인지 분명하면 $a_n$, $b_m$으로 줄여 쓴다. $f$가 실숫값이어도 $f(x)\exp(-inx)$는 실수가 아닐 수 있으므로 $\hat{f}(n)$은 복소수이다.

다음이 성립한다. 아래에서 $f$, $g$는 적분가능한 $2\pi$-주기함수, $c$는 복소수, $n$은 정수이다.

1. (적분가능성과 주기 구간) $x$에서의 값이 $f(x)\exp(-inx)$인 함수와, $n \ge 0$이면 $x$에서의 값이 $f(x)\cos(nx)$, $f(x)\sin(nx)$인 함수 $\mathbb{R} \to \mathbb{C}$는 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하다. 모든 실수 $a$에서 $\hat{f}(n)$은 $\int_a^{a + 2\pi} f(x) \exp(-inx)\,dx$를 $2\pi$로 나눈 것과 같고, $a_n(f)$와 $b_n(f)$에서도 $\int_{-\pi}^{\pi}$를 $\int_a^{a + 2\pi}$로 바꾸어도 같다. 특히 $\int_{-\pi}^{\pi}$를 $\int_0^{2\pi}$로 바꾸어도 같다.
2. (선형성) $f + g$, $f - g$, $cf$는 적분가능한 $2\pi$-주기함수이고
   $$
   \begin{aligned}
   \widehat{f + g}(n) &= \hat{f}(n) + \hat{g}(n), \\
   \widehat{f - g}(n) &= \hat{f}(n) - \hat{g}(n), \\
   \widehat{cf}(n) &= c\,\hat{f}(n)
   \end{aligned}
   $$
   이다. $a_n$과 $b_n$에서도 같다.
3. (켤레) $\overline{f}$는 적분가능한 $2\pi$-주기함수이고 $\widehat{\overline{f}}(n) = \overline{\hat{f}(-n)}$이다.
4. (두 꼴의 관계)
   - (i) $a_0(f) = 2\hat{f}(0)$이고, 양의 정수 $n$에 대하여
     $$
     \begin{aligned}
     a_n(f) &= \hat{f}(n) + \hat{f}(-n), \\
     b_n(f) &= i\bigl(\hat{f}(n) - \hat{f}(-n)\bigr)
     \end{aligned}
     $$
     이다. 거꾸로 $\hat{f}(0) = a_0(f)/2$이고, 양의 정수 $n$에 대하여
     $$
     \begin{aligned}
     \hat{f}(n) &= \frac{a_n(f) - i\,b_n(f)}{2}, \\
     \hat{f}(-n) &= \frac{a_n(f) + i\,b_n(f)}{2}
     \end{aligned}
     $$
     이다.
   - (ii) $f$가 실숫값이면 모든 정수 $n$에서 $\hat{f}(-n) = \overline{\hat{f}(n)}$이고, $\hat{f}(0)$은 실수인 복소수이다. 또 $a_n(f)$, $b_n(f)$는 실수인 복소수이고 양의 정수 $n$에 대하여 $a_n(f) = 2\operatorname{Re} \hat{f}(n)$, $b_n(f) = -2\operatorname{Im} \hat{f}(n)$이다. 이때 $f = \iota \circ u$인 실함수 $u$에 대하여 $a_n(f) = \frac{1}{\pi}\int_{-\pi}^{\pi} u(x)\cos(nx)\,dx$이고 $b_n(f) = \frac{1}{\pi}\int_{-\pi}^{\pi} u(x)\sin(nx)\,dx$이다(오른쪽은 실함수의 적분).
5. (크기) 실함수 $|f|$는 $[-\pi, \pi]$에서 적분가능하고
   $$
   |\hat{f}(n)| \le \frac{1}{2\pi} \int_{-\pi}^{\pi} |f(x)|\,dx
   $$
   이다. $n \ge 0$이면 $|a_n(f)|$와 $|b_n(f)|$는 $\frac{1}{\pi}\int_{-\pi}^{\pi} |f(x)|\,dx$ 이하이다. 실수 $B$가 $[-\pi, \pi]$의 모든 $x$에서 $|f(x)| \le B$를 만족하면 $|\hat{f}(n)| \le B$이고, $n \ge 0$이면 $|a_n(f)| \le 2B$, $|b_n(f)| \le 2B$이다.
6. (삼각다항식) 삼각다항식 $p$는 적분가능한 $2\pi$-주기함수이고, $\hat{p}(n)$은 $p$의 $n$번째 계수이다. 특히 값이 복소수 $w$인 상수함수의 계수는 $n = 0$이면 $w$이고 $n \ne 0$이면 $0$이며, 정수 $k$에 대하여 $x$에서의 값이 $\exp(ikx)$인 함수의 계수는 $n = k$이면 $1$이고 $n \ne k$이면 $0$이다.
7. (유한 개의 점)
   - (i) $a < b$이고 $[a, b] \subseteq D_1 \subseteq \mathbb{R}$, $[a, b] \subseteq D_2 \subseteq \mathbb{R}$이며 $h_1 : D_1 \to \mathbb{C}$가 $[a, b]$에서 적분가능하고 $S$가 유한집합이라 하자. $h_2 : D_2 \to \mathbb{C}$가 $[a, b] - S$의 모든 $x$에서 $h_2(x) = h_1(x)$를 만족하면, $h_2$는 $[a, b]$에서 적분가능하고 $\int_a^b h_2 = \int_a^b h_1$이다.
   - (ii) $S$가 유한집합이고 $F : \mathbb{R} \to \mathbb{C}$가 $2\pi$-주기이며 $[-\pi, \pi] - S$의 모든 $x$에서 $F(x) = f(x)$이면, $F$는 적분가능한 $2\pi$-주기함수이고 모든 정수 $m$에서 $\hat{F}(m) = \hat{f}(m)$이며, $0$ 이상인 모든 정수 $m$에서 $a_m(F) = a_m(f)$이고 양의 정수 $m$에서 $b_m(F) = b_m(f)$이다.
   - (iii) $g_0 : [-\pi, \pi] \to \mathbb{C}$가 적분가능하고 $F$가 $g_0$의 $2\pi$-주기적 연장([[periodic-function|주기함수]]의 (4)의 (iii))이면, $F$는 적분가능한 $2\pi$-주기함수이고, $x$에서의 값이 $g_0(x)\exp(-imx)$인 함수 $[-\pi, \pi] \to \mathbb{C}$는 적분가능하며, 모든 정수 $m$에서 $\hat{F}(m)$은 $\int_{-\pi}^{\pi} g_0(x) \exp(-imx)\,dx$를 $2\pi$로 나눈 것이다. $a_m(F)$, $b_m(F)$에서도 $F$를 $g_0$로 바꾼 적분과 같다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, real complex numbers and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field; conjugates and moduli are those of the corresponding entries. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, and cosine and sine are those of the entry on cosine and sine. For functions $f, g : \mathbb{R} \to \mathbb{C}$ and a complex number $c$, the functions $f + g$, $f - g$, $cf$, $\overline{f}$, $\operatorname{Re} f$, $\operatorname{Im} f$, $|f|$ are those of the preamble of the entry on continuity of complex operations. $p$-periodicity and $p$-periodic extensions are those of the entry on periodic functions. Integrability and integrals of complex-valued functions, the phrase "integrable on $[a, b]$" for a function with a larger domain, and the convention on the variable of integration are those of the entry on the integral of a complex-valued function. Trigonometric polynomials and $inx$ for an integer $n$ and a real number $x$ are those of the entry on trigonometric polynomials, and the $n$th coefficient of a trigonometric polynomial is that of item (4)(ii) of the entry on orthogonality of complex exponentials. A function $f : \mathbb{R} \to \mathbb{C}$ is **real-valued** if $f(x)$ is a real complex number for every real number $x$.

**Integrable $2\pi$-periodic functions.** A function $f : \mathbb{R} \to \mathbb{C}$ that is $2\pi$-periodic and integrable on $[-\pi, \pi]$ is called an **integrable $2\pi$-periodic function**. Then by items (1) and (2) of the entry on the integral of a periodic function, $f$ is integrable on every closed interval, and there is a real number $B$ with $|f(x)| \le B$ for every real number $x$.

**Fourier coefficients.** Let $f$ be an integrable $2\pi$-periodic function and $n$ an integer. By (1) below, the function whose value at $x$ is $f(x)\exp(-inx)$ is integrable on $[-\pi, \pi]$. The complex number
$$
\hat{f}(n) = \frac{1}{2\pi} \int_{-\pi}^{\pi} f(x) \exp(-inx)\,dx
$$
is called the $n$th **Fourier coefficient** of $f$. When the function is written as an expression we write, for example, $\widehat{f + g}(n)$. For an integer $n \ge 0$ and a positive integer $m$, the complex numbers
$$
\begin{aligned}
a_n(f) &= \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \cos(nx)\,dx, \\
b_m(f) &= \frac{1}{\pi} \int_{-\pi}^{\pi} f(x) \sin(mx)\,dx
\end{aligned}
$$
are called the **real Fourier coefficients** of $f$. Here $\cos(nx)$ and $\sin(mx)$ are moved by $\iota$ to complex numbers, following the convention of item (3) of the entry on the complex field. When it is clear which function is meant we abbreviate them to $a_n$, $b_m$. Even if $f$ is real-valued, $f(x)\exp(-inx)$ need not be real, so $\hat{f}(n)$ is a complex number.

The following hold. Below, $f$, $g$ are integrable $2\pi$-periodic functions, $c$ is a complex number, and $n$ is an integer.

1. (Integrability and period intervals) The function whose value at $x$ is $f(x)\exp(-inx)$ and, if $n \ge 0$, the functions $\mathbb{R} \to \mathbb{C}$ whose values at $x$ are $f(x)\cos(nx)$ and $f(x)\sin(nx)$ are $2\pi$-periodic and integrable on every closed interval. For every real number $a$, $\hat{f}(n)$ equals $\int_a^{a + 2\pi} f(x) \exp(-inx)\,dx$ divided by $2\pi$, and likewise $a_n(f)$ and $b_n(f)$ are unchanged when $\int_{-\pi}^{\pi}$ is replaced by $\int_a^{a + 2\pi}$. In particular $\int_{-\pi}^{\pi}$ may be replaced by $\int_0^{2\pi}$.
2. (Linearity) $f + g$, $f - g$, $cf$ are integrable $2\pi$-periodic functions and
   $$
   \begin{aligned}
   \widehat{f + g}(n) &= \hat{f}(n) + \hat{g}(n), \\
   \widehat{f - g}(n) &= \hat{f}(n) - \hat{g}(n), \\
   \widehat{cf}(n) &= c\,\hat{f}(n).
   \end{aligned}
   $$
   The same holds for $a_n$ and $b_n$.
3. (Conjugates) $\overline{f}$ is an integrable $2\pi$-periodic function and $\widehat{\overline{f}}(n) = \overline{\hat{f}(-n)}$.
4. (Relation between the two forms)
   - (i) $a_0(f) = 2\hat{f}(0)$, and for a positive integer $n$
     $$
     \begin{aligned}
     a_n(f) &= \hat{f}(n) + \hat{f}(-n), \\
     b_n(f) &= i\bigl(\hat{f}(n) - \hat{f}(-n)\bigr).
     \end{aligned}
     $$
     Conversely $\hat{f}(0) = a_0(f)/2$, and for a positive integer $n$
     $$
     \begin{aligned}
     \hat{f}(n) &= \frac{a_n(f) - i\,b_n(f)}{2}, \\
     \hat{f}(-n) &= \frac{a_n(f) + i\,b_n(f)}{2}.
     \end{aligned}
     $$
   - (ii) If $f$ is real-valued, then $\hat{f}(-n) = \overline{\hat{f}(n)}$ for every integer $n$, and $\hat{f}(0)$ is a real complex number. Moreover $a_n(f)$, $b_n(f)$ are real complex numbers, and for a positive integer $n$, $a_n(f) = 2\operatorname{Re} \hat{f}(n)$ and $b_n(f) = -2\operatorname{Im} \hat{f}(n)$. In this case, for the real-valued function $u$ with $f = \iota \circ u$, $a_n(f) = \frac{1}{\pi}\int_{-\pi}^{\pi} u(x)\cos(nx)\,dx$ and $b_n(f) = \frac{1}{\pi}\int_{-\pi}^{\pi} u(x)\sin(nx)\,dx$ (the right-hand sides are integrals of real-valued functions).
5. (Size) The real-valued function $|f|$ is integrable on $[-\pi, \pi]$ and
   $$
   |\hat{f}(n)| \le \frac{1}{2\pi} \int_{-\pi}^{\pi} |f(x)|\,dx.
   $$
   If $n \ge 0$, then $|a_n(f)|$ and $|b_n(f)|$ are at most $\frac{1}{\pi}\int_{-\pi}^{\pi} |f(x)|\,dx$. If a real number $B$ satisfies $|f(x)| \le B$ for every $x$ in $[-\pi, \pi]$, then $|\hat{f}(n)| \le B$, and if $n \ge 0$, then $|a_n(f)| \le 2B$ and $|b_n(f)| \le 2B$.
6. (Trigonometric polynomials) A trigonometric polynomial $p$ is an integrable $2\pi$-periodic function, and $\hat{p}(n)$ is the $n$th coefficient of $p$. In particular, the coefficients of the constant function with value a complex number $w$ are $w$ for $n = 0$ and $0$ for $n \ne 0$, and for an integer $k$ the coefficients of the function whose value at $x$ is $\exp(ikx)$ are $1$ for $n = k$ and $0$ for $n \ne k$.
7. (Finitely many points)
   - (i) Let $a < b$, $[a, b] \subseteq D_1 \subseteq \mathbb{R}$, $[a, b] \subseteq D_2 \subseteq \mathbb{R}$, let $h_1 : D_1 \to \mathbb{C}$ be integrable on $[a, b]$, and let $S$ be a finite set. If $h_2 : D_2 \to \mathbb{C}$ satisfies $h_2(x) = h_1(x)$ for every $x$ in $[a, b] - S$, then $h_2$ is integrable on $[a, b]$ and $\int_a^b h_2 = \int_a^b h_1$.
   - (ii) If $S$ is a finite set, $F : \mathbb{R} \to \mathbb{C}$ is $2\pi$-periodic, and $F(x) = f(x)$ for every $x$ in $[-\pi, \pi] - S$, then $F$ is an integrable $2\pi$-periodic function, $\hat{F}(m) = \hat{f}(m)$ for every integer $m$, $a_m(F) = a_m(f)$ for every integer $m \ge 0$, and $b_m(F) = b_m(f)$ for every positive integer $m$.
   - (iii) If $g_0 : [-\pi, \pi] \to \mathbb{C}$ is integrable and $F$ is the $2\pi$-periodic extension of $g_0$ (item (4)(iii) of the entry on periodic functions), then $F$ is an integrable $2\pi$-periodic function, the function $[-\pi, \pi] \to \mathbb{C}$ whose value at $x$ is $g_0(x)\exp(-imx)$ is integrable, and for every integer $m$, $\hat{F}(m)$ is $\int_{-\pi}^{\pi} g_0(x) \exp(-imx)\,dx$ divided by $2\pi$. Likewise $a_m(F)$ and $b_m(F)$ equal the integrals with $F$ replaced by $g_0$.
:::

## 직관

삼각다항식 $p$의 계수는 $\frac{1}{2\pi}\int_{-\pi}^{\pi} p(x)\exp(-inx)\,dx$로 되찾아집니다([[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 (2)). 이 적분은 $p$가 삼각다항식이 아니어도 뜻이 있습니다. 적분가능한 $2\pi$-주기함수 $f$에 같은 적분을 써서 얻은 수가 $f$의 푸리에 계수입니다. $f$를 $\exp(inx)$들의 "합"으로 쓸 수 있다면 그 계수는 이것이어야 한다는 것이 출발점입니다. 그 합이 실제로 $f$로 돌아오는지는 이 정의만으로는 알 수 없습니다.

계수는 $[-\pi, \pi]$ 위의 적분이지만, 정의역을 $\mathbb{R}$로 두고 주기를 요구하면 $f(x - t)$처럼 옮긴 함수도 같은 종류의 함수로 다룰 수 있습니다. 한 주기 구간 위의 함수만 주어졌다면 주기적으로 늘이면 되고, (7)의 (iii)에 의해 계수는 늘이기 전의 함수로 계산해도 같습니다.

실수 꼴 계수 $a_n$, $b_n$은 같은 정보를 코사인과 사인으로 나눠 적은 것입니다. $\cos(nx)$는 $\exp(inx)$와 $\exp(-inx)$의 평균이므로 $a_n$은 $\hat{f}(n)$과 $\hat{f}(-n)$의 합이 됩니다(앞에 $\frac{1}{\pi}$를 쓰므로 평균이 아니라 합입니다). 상수항만은 $a_0 = 2\hat{f}(0)$이어서, 급수를 $a_0/2 + \cdots$로 씁니다. $f$가 실숫값이면 $\hat{f}(-n)$은 $\hat{f}(n)$의 켤레이므로 $n \ge 0$의 계수만 알면 충분하고, 그때 $a_n$과 $b_n$은 실수입니다.

(7)은 적분이 유한 개의 점의 값을 보지 못한다는 것입니다. 그래서 서로 다른 두 함수의 계수가 모두 같을 수 있습니다. 예를 들어 영함수와 $2\pi$의 정수배에서만 $1$인 함수는 계수가 모두 같습니다(이 단원의 예 항목).

## 증명

:::idea
푸리에 계수는 복소수값 함수의 적분이므로, 적분의 선형성·켤레·절댓값의 부등식이 그대로 계수의 성질이 된다. 두 꼴의 관계는 코사인과 사인을 $\exp(\pm inx)$의 일차결합으로 쓰는 것이고, 삼각다항식의 계수는 직교 관계가 이미 준다.
:::

:::hint
(3)에서는 $\overline{f(x)}\exp(-inx)$를 $f(x)\exp(inx)$의 켤레로 쓰고, $\exp(inx)$를 $\exp(-i(-n)x)$로 읽습니다.
:::

:::proof
"주기 (n)"은 [[periodic-function]], "주기 적분 (n)"은 [[integral-of-periodic-function]], "곱 (n)"은 [[complex-valued-products-and-integration-by-parts]], "삼각 (n)"은 [[trigonometric-polynomial]], "직교 (n)"은 [[orthogonality-of-complex-exponentials]], "적분 성질 (n)"은 [[properties-of-integral-of-complex-valued-function]], "복소 적분 (n)"은 [[integral-of-complex-valued-function]], "덧셈 법칙 (n)"은 [[addition-law-of-complex-exponential]]의 번호이다. 정의 앞 문단의 두 사실은 주기 적분 (1), (2)를 $p = 2\pi$, $a_0 = -\pi$로 쓴 것이다.

**1의 증명.** 삼각 (2)의 (i)에 의해 $x$에서의 값이 $\exp(-inx)$인 함수는 삼각다항식이고, $n \ge 1$이면 삼각 (2)의 (ii)에 의해 $\cos(nx)$, $\sin(nx)$의 함수(를 $\iota$로 옮긴 것)도 삼각다항식이고, $n = 0$이면 이 둘은 값이 $1$, $0$인 상수함수이므로 삼각 (2)의 (i)에 의해 삼각다항식이다. 삼각 (5)에 의해 이 함수들은 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능하다. $f$도 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능하므로, 곱 (4)의 (ii)에 의해 $f$와 이 함수들의 곱은 $2\pi$-주기이고 모든 닫힌구간에서 적분가능하다. 곱이 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능하므로 주기 적분 (1)에 의해 모든 실수 $a$에서 $\int_a^{a + 2\pi}$의 값은 $\int_{-\pi}^{\pi}$의 값과 같다. $a = 0$으로 두면 마지막 문장이다.

**2의 증명.** 주기 (3)에 의해 $f + g$, $f - g$, $cf$는 $2\pi$-주기이다. 적분 성질 (1)을 $f$, $g$를 $[-\pi, \pi]$로 제한한 것에 쓰면 이 셋은 $[-\pi, \pi]$에서 적분가능하다. 모든 실수 $x$에서 $(f + g)(x)\exp(-inx) = f(x)\exp(-inx) + g(x)\exp(-inx)$이고 $(cf)(x)\exp(-inx) = c\,f(x)\exp(-inx)$이며 차도 같다. (1)에 의해 오른쪽의 함수들은 $[-\pi, \pi]$에서 적분가능하므로 적분 성질 (1)에 의해 적분이 각각 합, 차, $c$배가 되고, $\frac{1}{2\pi}$를 곱하면 세 등식이다. $\cos(nx)$, $\sin(nx)$를 곱한 함수와 $\frac{1}{\pi}$에서도 같다.

**3의 증명.** 주기 (3)에 의해 $\overline{f}$는 $2\pi$-주기이고, 적분 성질 (1)에 의해 $[-\pi, \pi]$에서 적분가능하다. 덧셈 법칙 (5)와 [[complex-field]]의 (2)에 의해 $\overline{\exp(i\,\iota(nx))} = \exp(-i\,\iota(nx))$이므로 $\exp(-inx) = \overline{\exp(inx)}$이다. 또 $inx = -i(-n)x$이므로 $\exp(inx) = \exp(-i(-n)x)$이다. [[complex-conjugate]]의 (2)에 의해 모든 실수 $x$에서
$$
\begin{aligned}
&\overline{f(x)}\exp(-inx) \\
&\quad = \overline{f(x)\exp(-i(-n)x)}
\end{aligned}
$$
이다. 오른쪽의 켤레 안의 함수는 (1)에 의해 $[-\pi, \pi]$에서 적분가능하므로, 적분 성질 (1)의 켤레의 등식에 의해
$$
\int_{-\pi}^{\pi} \overline{f(x)}\exp(-inx)\,dx = \overline{2\pi \hat{f}(-n)}
$$
이다. $\frac{1}{2\pi}$는 실수이므로 [[complex-conjugate]]의 (2)와 (4)에 의해 $\frac{1}{2\pi}\overline{2\pi\hat{f}(-n)} = \overline{\hat{f}(-n)}$이다.

**4의 증명.** (i) 삼각 (2)의 (ii)에 의해 양의 정수 $n$과 실수 $x$에서 $\cos(nx) = \frac12\exp(inx) + \frac12\exp(-inx)$이고 $\sin(nx) = \frac{1}{2i}\exp(inx) - \frac{1}{2i}\exp(-inx)$이다. (3)의 증명처럼 $\exp(inx) = \exp(-i(-n)x)$이다. 따라서
$$
\begin{aligned}
&f(x)\cos(nx) \\
&\quad = \tfrac12 f(x)\exp(-i(-n)x) \\
&\qquad + \tfrac12 f(x)\exp(-inx)
\end{aligned}
$$
이고, (1)과 적분 성질 (1)에 의해 $\int_{-\pi}^{\pi} f(x)\cos(nx)\,dx = \frac12 \cdot 2\pi\hat{f}(-n) + \frac12 \cdot 2\pi\hat{f}(n)$이다. $\frac{1}{\pi}$를 곱하면 $a_n(f) = \hat{f}(n) + \hat{f}(-n)$이다. 같은 방법으로
$$
\begin{aligned}
&\int_{-\pi}^{\pi} f(x)\sin(nx)\,dx \\
&\quad = \tfrac{1}{2i} \cdot 2\pi\hat{f}(-n) - \tfrac{1}{2i} \cdot 2\pi\hat{f}(n) \\
&\quad = \pi i\bigl(\hat{f}(n) - \hat{f}(-n)\bigr)
\end{aligned}
$$
이다($\frac{1}{i} = -i$). 따라서 $b_n(f) = i(\hat{f}(n) - \hat{f}(-n))$이다. $n = 0$이면 $\cos 0 = 1$([[cosine-and-sine]]의 (2))이고 $\exp(-i\,\iota(0)\,\iota(x)) = \exp(0) = 1$이므로 $a_0(f) = \frac{1}{\pi}\int_{-\pi}^{\pi} f = 2\hat{f}(0)$이다. 거꾸로, $a_n - i b_n = \hat{f}(n) + \hat{f}(-n) + (\hat{f}(n) - \hat{f}(-n)) = 2\hat{f}(n)$이고($-i \cdot i = 1$) $a_n + i b_n = \hat{f}(n) + \hat{f}(-n) - (\hat{f}(n) - \hat{f}(-n)) = 2\hat{f}(-n)$이다.

(ii) $f$가 실숫값이면 [[complex-conjugate]]의 (4)에 의해 모든 $x$에서 $\overline{f(x)} = f(x)$이므로 $\overline{f} = f$이다. (3)을 $-n$에 쓰면 $\hat{f}(-n) = \widehat{\overline{f}}(-n) = \overline{\hat{f}(n)}$이다. $n = 0$이면 $\hat{f}(0) = \overline{\hat{f}(0)}$이므로 [[complex-conjugate]]의 (4)에 의해 $\hat{f}(0)$은 실수인 복소수이고, 따라서 $a_0(f) = 2\hat{f}(0)$도 실수인 복소수이다. 양의 정수 $n$에서 (i)과 [[complex-conjugate]]의 (3)에 의해
$$
\begin{aligned}
a_n(f) &= \hat{f}(n) + \overline{\hat{f}(n)} \\
&= 2\operatorname{Re}\hat{f}(n), \\
b_n(f) &= i\bigl(\hat{f}(n) - \overline{\hat{f}(n)}\bigr) \\
&= i \cdot 2(\operatorname{Im}\hat{f}(n))\,i \\
&= -2\operatorname{Im}\hat{f}(n)
\end{aligned}
$$
이고 둘 다 실수인 복소수이다. 마지막 문장: [[complex-field]]의 (2)의 (iii)에 의해 $f = \iota \circ u$인 실함수 $u$($u = \operatorname{Re} f$)가 있고, $f(x)\cos(nx) = \iota(u(x)\cos(nx))$이다. (1)에 의해 이 함수는 $[-\pi, \pi]$에서 적분가능하므로 복소 적분 (2)에 의해 실함수 $u(x)\cos(nx)$도 그렇고 $\int_{-\pi}^{\pi} f(x)\cos(nx)\,dx = \iota\bigl(\int_{-\pi}^{\pi} u(x)\cos(nx)\,dx\bigr)$이다. 사인도 같다.

**5의 증명.** 적분 성질 (2)에 의해 $|f|$는 $[-\pi, \pi]$에서 적분가능하다. 덧셈 법칙 (5)에 의해 $|\exp(-inx)| = 1$이므로 [[modulus-of-complex-number]]의 (3)에 의해 모든 $x$에서 $|f(x)\exp(-inx)| = |f(x)|$이다. 곧 $x$에서의 값이 $|f(x)\exp(-inx)|$인 함수는 $|f|$이다. 적분 성질 (3)에 의해
$$
\begin{aligned}
&\Bigl|\int_{-\pi}^{\pi} f(x)\exp(-inx)\,dx\Bigr| \\
&\quad \le \int_{-\pi}^{\pi} |f(x)|\,dx
\end{aligned}
$$
이고, [[modulus-of-complex-number]]의 (5)에 의해 $|\frac{1}{2\pi}w| = \frac{1}{2\pi}|w|$이므로 첫 부등식이 나온다. $n = 0$이면 (4)에 의해 $|a_0(f)| = 2|\hat{f}(0)|$이고, $n \ge 1$이면 (4)와 [[complex-triangle-inequality]]의 (2)에 의해 $|a_n(f)| \le |\hat{f}(n)| + |\hat{f}(-n)|$이며, $|i| = 1$이므로 $|b_n(f)| \le |\hat{f}(n)| + |\hat{f}(-n)|$이다. 각 항이 $\frac{1}{2\pi}\int_{-\pi}^{\pi}|f|$ 이하이므로 둘째 문장이 나온다. $[-\pi, \pi]$에서 $|f(x)\exp(-inx)| = |f(x)| \le B$이면 적분 성질 (4)에 의해 $|\int_{-\pi}^{\pi} f(x)\exp(-inx)\,dx| \le 2\pi B$이므로 $|\hat{f}(n)| \le B$이고, 위와 같이 $|a_n(f)|$, $|b_n(f)|$는 $2B$ 이하이다.

**6의 증명.** 삼각 (5)에 의해 $p$는 $2\pi$-주기이고 $[-\pi, \pi]$에서 적분가능하다. $p$를 나타내는 계수를 $c_{-N}, \dots, c_N$이라 하면, 직교 (2)에 의해 $\hat{p}(n)$은 $|n| \le N$이면 $c_n$, $|n| > N$이면 $0$이고, 이것은 직교 (4)의 (ii)의 $n$번째 계수이다. 상수함수와 $\exp(ikx)$의 함수를 나타내는 계수는 삼각 (2)의 (i)의 것이다.

**7의 증명.** (i) 모든 $x \in [a, b] - S$에서 $\operatorname{Re} h_2(x) = \operatorname{Re} h_1(x)$이고 $\operatorname{Im} h_2(x) = \operatorname{Im} h_1(x)$이다. 복소 적분의 "더 큰 정의역" 문단에 의해 $\operatorname{Re} h_1$과 $\operatorname{Im} h_1$은 $[a, b]$에서 적분가능하므로, [[changing-finitely-many-values|유한 개의 값을 바꾸어도 적분은 그대로]]의 (4)에 의해 $\operatorname{Re} h_2$와 $\operatorname{Im} h_2$도 $[a, b]$에서 적분가능하고 적분이 각각 같다. 같은 문단에 의해 $h_2$는 $[a, b]$에서 적분가능하고 $\int_a^b h_2 = \int_a^b h_1$이다.

(ii) $F$와 $f$는 $[-\pi, \pi] - S$에서 같으므로 (i)에 의해 $F$는 $[-\pi, \pi]$에서 적분가능하고, 가정에 의해 $2\pi$-주기이다. 정수 $m$마다 $[-\pi, \pi] - S$의 모든 $x$에서 $F(x)\exp(-imx) = f(x)\exp(-imx)$이고 (1)에 의해 오른쪽의 함수는 $[-\pi, \pi]$에서 적분가능하므로, (i)에 의해 두 적분이 같다. 따라서 $\hat{F}(m) = \hat{f}(m)$이다. $a_m$, $b_m$은 (4)의 (i)에 의해 계수로 정해지므로 같다.

(iii) 주기 적분 (4)에 의해 $F$는 $[-\pi, \pi]$에서 적분가능하고, $F$는 $2\pi$-주기이므로 적분가능한 $2\pi$-주기함수이다. 주기 (4)의 (iii)에 의해 $[-\pi, \pi)$의 모든 $x$에서 $F(x) = g_0(x)$이다. $x$에서의 값이 $\exp(-imx)$인 함수는 (1)의 증명대로 $[-\pi, \pi]$에서 적분가능하므로, 그것을 $[-\pi, \pi]$로 제한한 함수와 $g_0$에 곱 (1)을 쓰면 $x$에서의 값이 $g_0(x)\exp(-imx)$인 함수 $[-\pi, \pi] \to \mathbb{C}$는 적분가능하다. 이 함수와 $F(x)\exp(-imx)$의 함수는 $[-\pi, \pi] - \{\pi\}$에서 같으므로 (i)에 의해 $[-\pi, \pi]$ 위의 적분이 같다. $\cos(mx)$, $\sin(mx)$를 곱한 함수에서도 같다. $\blacksquare$
:::

## 예시와 반례

:::example[삼각다항식의 계수]
$p(x) = 1 + 4\cos(2x)$인 함수는 [[trigonometric-polynomial|삼각다항식]]의 (2)의 (ii)에 의해 $c_0 = 1$, $c_2 = c_{-2} = 2$이고 나머지가 $0$인 계수가 나타내는 삼각다항식입니다. (6)에 의해 $\hat{p}(0) = 1$, $\hat{p}(2) = \hat{p}(-2) = 2$이고 그 밖의 $n$에서 $\hat{p}(n) = 0$입니다. (4)의 (i)에 의해 $a_0(p) = 2$, $a_2(p) = 2 + 2 = 4$, $b_2(p) = i(2 - 2) = 0$이고, 다른 $a_n$, $b_n$은 $0$입니다. $a_0/2 = 1$이 상수항이고 $a_2 = 4$가 $\cos(2x)$의 계수이므로, 실수 꼴 계수가 처음의 식을 그대로 돌려줍니다.
:::

:::counterexample[켤레 관계가 깨지는 실숫값이 아닌 함수]
$x$에서의 값이 $\exp(ix)$인 함수 $q$는 (6)에 의해 $\hat{q}(1) = 1$이고 $\hat{q}(-1) = 0$입니다. $\hat{q}(-1) \ne \overline{\hat{q}(1)}$이므로 (4)의 (ii)의 등식은 이 함수에서 성립하지 않습니다. 실제로 $q(\pi/2) = \exp(i\pi/2) = i$는 실수가 아닙니다. (4)의 (i)에 의해 $a_1(q) = 1$, $b_1(q) = i$이고, $b_1(q)$는 실수가 아닙니다.
:::

## 확인 질문

:::check[$f$가 적분가능한 $2\pi$-주기함수이고 $g = 3f$이면 $\hat{g}(5)$는?]
(2)에 의해 $\hat{g}(5) = 3\hat{f}(5)$입니다.
:::

:::check[실숫값인 $f$에서 $\hat{f}(2) = 1 - 2i$이면 $\hat{f}(-2)$, $a_2(f)$, $b_2(f)$는?]
(4)의 (ii)에 의해 $\hat{f}(-2) = \overline{1 - 2i} = 1 + 2i$이고, $a_2(f) = 2\operatorname{Re}\hat{f}(2) = 2$, $b_2(f) = -2\operatorname{Im}\hat{f}(2) = 4$입니다. (4)의 (i)로도 $a_2 = (1 - 2i) + (1 + 2i) = 2$, $b_2 = i((1 - 2i) - (1 + 2i)) = i(-4i) = 4$입니다.
:::
