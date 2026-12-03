---
title: 도함수의 푸리에 계수
title_en: Fourier Coefficients of the Derivative
aliases: [도함수의 계수, 미분하면 계수에 in 이 곱해진다, Fourier coefficients of a derivative, differentiation and Fourier coefficients]
kind: theorem
field: harmonic-analysis
msc: ["42A16"]
level: undergrad
summary: "연속미분가능한 2π-주기함수 f 의 도함수 f′ 은 연속인 2π-주기함수이고, 모든 정수 n 에서 f′ 의 n번째 푸리에 계수는 in f̂(n) 이다. 실수 꼴로는 a_n(f′) = n b_n(f), b_n(f′) = −n a_n(f) 이고, n ≠ 0 에서 |f̂(n)| 은 |f′| 의 상계를 |n| 으로 나눈 것 이하이며, s_N(f; x) 를 x 에 대해 미분하면 s_N(f′; x) 이다."
requires: [interval, real-number-arithmetic, riemann-integral, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, addition-law-of-complex-exponential, cosine-and-sine, continuity-of-complex-operations, derivative-of-complex-valued-function, integral-of-complex-valued-function, properties-of-integral-of-complex-valued-function, symmetric-finite-sum, periodic-function, integral-of-periodic-function, complex-valued-products-and-integration-by-parts, trigonometric-polynomial, orthogonality-of-complex-exponentials, fourier-coefficients, fourier-partial-sums, fourier-coefficients-of-basic-functions]
proof: full
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.8절 Fourier series, 11.8.7소절 Exercises, Exercise 11.8.11 (p.207); 11.8.2소절 Fourier series, Proposition 11.8.5 의 증명 (p.196)"
    checked: original
    note: "Exercise 11.8.11(p.207)은 모든 구간에서 리만 적분가능한 g 에 대하여 f(x) = f(0) + ∫_0^x g 인 2π-주기함수 f 의 계수 c_n 에 |c_n| ≤ C/|n|(n ≠ 0)인 C > 0 이 있음을 보이게 한다. (4)가 f 가 연속미분가능한 경우의 이 부등식이고, (2)의 등식으로 얻는다. 출처의 가정은 이 항목보다 넓다(g 가 적분가능하기만 하면 된다). 출처 11.8절은 (2)의 등식을 명제로 적지 않는다(11.8절 본문과 11.8.7소절의 연습문제 11.8.1–11.8.13 을 처음부터 읽고 'deriv', 'differentiab', 'by parts', 'inc', '′' 를 검색한 범위). Proposition 11.8.5 의 증명(p.196)은 삼각급수의 부분합을 미분해 Σ_{n=−N}^{N} inc_n e^{inx} 를 얻는다. (5)는 이 계산을 푸리에 급수의 부분합에 쓴 것이다."
  - ref: lebl-diffyqs
    loc: "4.3.3소절 Differentiation and integration of Fourier series, Theorem 4.3.2 (p.212); 4.3.5소절 Exercises, Exercise 4.3.7 (p.215)"
    checked: original
    note: "Theorem 4.3.2(p.212)는 2L-주기의 연속이고 조각마다 매끄러운 함수 f 의 도함수 f′ 도 조각마다 매끄러우면 f′ 의 푸리에 급수는 f 의 급수를 항별로 미분해 얻는다고 진술하고, 계수를 −a_n nπ/L 과 b_n nπ/L 로 적는다. L = π 이면 이것이 (3)의 a_n(f′) = n b_n(f), b_n(f′) = −n a_n(f) 이다. 출처는 증명을 적지 않고, 그 뒤 문단에서 함수가 연속이어야 하며 꺾인 점은 있어도 되지만 뛰는 점은 없어야 한다고 적는다. 반례 '값이 뛰는 $r$에서는 등식이 깨진다'가 이 말을 r 로 확인한 것이다. 이 항목의 가정(연속미분가능)은 출처의 가정(조각마다 매끄러움)보다 좁다. Exercise 4.3.7(p.215)은 Σ (−1)ⁿ/n · sin(nt) 를 다룬다. 이 급수는 r 의 급수에 −1/2 를 곱한 것이어서 그 반례와 같은 함수를 본다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 수치와 진술 번호를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수, $\operatorname{Re}$, $\operatorname{Im}$, $i$는 [[complex-number]]의 것이고, 체 $\mathbb{C}$의 연산, 함수 $\iota$, 실수인 복소수와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. 복소 지수함수 $\exp$는 [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]]의 것이고, 정수 $n$과 실수 $x$에 대한 $inx$는 [[trigonometric-polynomial]]의 것이다. 함수 $\mathbb{R} \to \mathbb{C}$의 미분가능, 도함수 $f'$, 연속미분가능은 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]에서 구간을 $\mathbb{R}$로 둔 것이고, 연속은 그 항목의 것이다. 복소수값 함수의 적분가능과 적분, 적분 변수의 약속은 [[integral-of-complex-valued-function|복소수값 함수의 적분]]의 것이다. $2\pi$-주기는 [[periodic-function|주기함수]]의 것이다. 적분가능한 $2\pi$-주기함수, 푸리에 계수 $\hat{f}(n)$, 실수 꼴 계수 $a_n(f)$, $b_n(f)$는 [[fourier-coefficients|푸리에 계수]]의 것이고, 부분합 $s_N(f; x)$는 [[fourier-partial-sums|푸리에 급수의 부분합]]의 것이다. 함수를 식으로 적을 때처럼 $f'$의 $n$번째 푸리에 계수를 $\widehat{f'}(n)$으로 쓴다.

다음이 성립한다. 아래에서 $f : \mathbb{R} \to \mathbb{C}$는 연속미분가능하고 $2\pi$-주기인 함수이고, $n$은 정수, $N$은 $0$ 이상인 정수이다.

1. (도함수의 주기와 연속) 도함수 $f' : \mathbb{R} \to \mathbb{C}$는 연속이고 $2\pi$-주기이다. 따라서 $f$와 $f'$은 둘 다 연속인 적분가능한 $2\pi$-주기함수이다.
2. (계수)
   $$
   \widehat{f'}(n) = in\,\hat{f}(n)
   $$
   이다. 특히 $\widehat{f'}(0) = 0$, 곧 $\int_{-\pi}^{\pi} f'(x)\,dx = 0$이다.
3. (실수 꼴) $a_0(f') = 0$이고, 양의 정수 $n$에 대하여
   $$
   \begin{aligned}
   a_n(f') &= n\,b_n(f), \\
   b_n(f') &= -n\,a_n(f)
   \end{aligned}
   $$
   이다.
4. (계수의 크기) $n \ne 0$이면 $\hat{f}(n) = \widehat{f'}(n)/(in)$이고
   $$
   \begin{aligned}
   |\hat{f}(n)| &= \frac{|\widehat{f'}(n)|}{|n|} \\
   &\le \frac{1}{2\pi |n|}\int_{-\pi}^{\pi} |f'(x)|\,dx
   \end{aligned}
   $$
   이다. 모든 실수 $x$에서 $|f'(x)| \le B$인 실수 $B$가 있고, 그런 $B$에 대하여 $n \ne 0$이면 $|\hat{f}(n)| \le B/|n|$이다.
5. (부분합의 도함수) $x$에서의 값이 $s_N(f; x)$인 함수는 연속미분가능하고, 그 도함수의 $x$에서의 값은 $s_N(f'; x)$이다.
:::

:::english
Complex numbers, $\operatorname{Re}$, $\operatorname{Im}$, and $i$ are those of the entry on complex numbers; the operations of the field $\mathbb{C}$, the function $\iota$, real complex numbers and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field, and moduli are those of the entry on the modulus. The complex exponential $\exp$ is that of the entry on the addition law of the complex exponential, cosine and sine are those of the entry on cosine and sine, and $inx$ for an integer $n$ and a real number $x$ is that of the entry on trigonometric polynomials. Differentiability, the derivative $f'$, and continuous differentiability of functions $\mathbb{R} \to \mathbb{C}$ are those of the entry on derivatives of complex-valued functions of a real variable with the interval taken to be $\mathbb{R}$, and continuity is that of that entry. Integrability and integrals of complex-valued functions and the convention on the variable of integration are those of the entry on the integral of a complex-valued function. $2\pi$-periodicity is that of the entry on periodic functions. Integrable $2\pi$-periodic functions, Fourier coefficients $\hat{f}(n)$, and real Fourier coefficients $a_n(f)$, $b_n(f)$ are those of the entry on Fourier coefficients, and partial sums $s_N(f; x)$ are those of the entry on partial sums of a Fourier series. As when a function is written by a formula, the $n$th Fourier coefficient of $f'$ is written $\widehat{f'}(n)$.

The following hold. Below, $f : \mathbb{R} \to \mathbb{C}$ is a continuously differentiable $2\pi$-periodic function, $n$ is an integer, and $N$ is an integer with $N \ge 0$.

1. (Periodicity and continuity of the derivative) The derivative $f' : \mathbb{R} \to \mathbb{C}$ is continuous and $2\pi$-periodic. Hence $f$ and $f'$ are both continuous integrable $2\pi$-periodic functions.
2. (Coefficients)
   $$
   \widehat{f'}(n) = in\,\hat{f}(n).
   $$
   In particular $\widehat{f'}(0) = 0$, that is, $\int_{-\pi}^{\pi} f'(x)\,dx = 0$.
3. (Real form) $a_0(f') = 0$, and for a positive integer $n$
   $$
   \begin{aligned}
   a_n(f') &= n\,b_n(f), \\
   b_n(f') &= -n\,a_n(f).
   \end{aligned}
   $$
4. (Size of the coefficients) If $n \ne 0$, then $\hat{f}(n) = \widehat{f'}(n)/(in)$ and
   $$
   \begin{aligned}
   |\hat{f}(n)| &= \frac{|\widehat{f'}(n)|}{|n|} \\
   &\le \frac{1}{2\pi |n|}\int_{-\pi}^{\pi} |f'(x)|\,dx.
   \end{aligned}
   $$
   There is a real number $B$ with $|f'(x)| \le B$ for every real number $x$, and for such $B$ we have $|\hat{f}(n)| \le B/|n|$ whenever $n \ne 0$.
5. (Derivative of the partial sums) The function whose value at $x$ is $s_N(f; x)$ is continuously differentiable, and the value of its derivative at $x$ is $s_N(f'; x)$.
:::

## 직관

$f(x)\exp(-inx)$를 적분할 때 부분적분으로 미분을 $f$ 쪽으로 옮기면, $\exp(-inx)$의 도함수 $-in\exp(-inx)$에서 $in$이 나옵니다. 부분적분에는 끝점 $\pm\pi$에서의 값 $f(\pi)\exp(-in\pi) - f(-\pi)\exp(in\pi)$가 함께 나오는데, $f$가 $2\pi$-주기라서 $f(\pi) = f(-\pi)$이고 $\exp(\mp in\pi)$는 둘 다 $(-1)^n$이므로 이 값은 $0$입니다. 그래서 미분하면 $n$번째 계수에 $in$이 곱해집니다.

이 계산에서 주기성이 쓰이는 곳은 끝점의 값이 지워지는 한 곳입니다. 아래 반례처럼 $\pm\pi$에서 값이 뛰는 함수에서는 이 항이 남아 등식이 깨집니다.

(4)는 (2)를 거꾸로 읽은 것입니다. $n \ne 0$이면 $\hat{f}(n)$은 $\widehat{f'}(n)$을 $in$으로 나눈 것이고, $\widehat{f'}(n)$의 크기는 $|f'|$의 상계 $B$ 이하이므로 $|\hat{f}(n)|$은 $B/|n|$ 이하입니다. 미분할 수 있는 함수의 계수는 $|n|$이 커질 때 적어도 $1/|n|$의 상수배만큼 빨리 $0$으로 갑니다.

## 증명

:::idea
$f'$의 주기는 $s + 2\pi$와의 합성의 도함수에서, (2)는 $[-\pi, \pi]$ 위의 부분적분에서 나온다. 끝점의 항은 주기성과 $\exp(\pm in\pi) = (-1)^n$으로 지워진다. (3)–(5)는 (2)를 다른 꼴로 옮긴 것이다.
:::

:::hint
부분적분을 $G(x) = \exp(-inx)$, $H = f$로 하세요. $G'(x) = -in\exp(-inx)$이므로 $\int G' f$는 $-in\int f(x)\exp(-inx)\,dx$입니다.
:::

:::hint
(5)는 $s_N(f; x)$가 $\hat{f}(-N), \dots, \hat{f}(N)$이 나타내는 삼각다항식이라는 것과, 삼각다항식의 도함수의 계수가 $in c_n$이라는 것을 (2)와 맞추면 됩니다.
:::

:::proof
"미분 (n)"은 [[derivative-of-complex-valued-function]], "복소 적분 (n)"은 [[integral-of-complex-valued-function]], "적분의 성질 (n)"은 [[properties-of-integral-of-complex-valued-function]], "계수 (n)"은 [[fourier-coefficients]], "부분합 (n)"은 [[fourier-partial-sums]], "주기 (n)"은 [[periodic-function]], "삼각다항식 (n)"은 [[trigonometric-polynomial]]의 번호이다.

**1의 증명.** 미분 (1)에 의해 $f$와 $f'$은 연속이다. 실함수 $\varphi : \mathbb{R} \to \mathbb{R}$를 $\varphi(s) = s + 2\pi$로 두면, 미분 (6)의 마지막 문장($m = 1$, $k = 2\pi$)에 의해 $s$에서의 값이 $f(s + 2\pi)$인 함수는 연속미분가능하고 그 도함수의 $s$에서의 값은 $f'(s + 2\pi)$이다. 그런데 $f$가 $2\pi$-주기이므로 이 함수는 $f$ 자신이고, 그 도함수는 $f'$이다. 따라서 모든 실수 $s$에서 $f'(s + 2\pi) = f'(s)$이고 $f'$은 $2\pi$-주기이다. 연속인 함수는 $[-\pi, \pi]$에서 적분가능하므로(복소 적분 (3)) $f$와 $f'$은 적분가능한 $2\pi$-주기함수이다.

**2의 증명.** $c_0 = -i\,\iota(n)$으로 두고 $G : \mathbb{R} \to \mathbb{C}$를 $G(x) = \exp(c_0\,\iota(x)) = \exp(-inx)$로 정하자. 미분 (8)에 의해 $G$는 연속미분가능하고 $G'(x) = -in\exp(-inx)$이다($n = 0$이어도 그렇다). [[complex-valued-products-and-integration-by-parts|복소수값 함수의 곱과 부분적분]]의 (5)를 구간 $\mathbb{R}$, $G$, $H = f$, $a = -\pi$, $b = \pi$에 쓰면
$$
\begin{aligned}
&\int_{-\pi}^{\pi} G f' \\
&\quad = G(\pi)f(\pi) - G(-\pi)f(-\pi) \\
&\qquad - \int_{-\pi}^{\pi} G' f
\end{aligned}
$$
이다. [[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (1)의 (iii)에 의해 $G(\pi) = \exp(-in\pi) = (-1)^n$이고 $G(-\pi) = \exp(in\pi) = (-1)^n$이며, $f$가 $2\pi$-주기이므로 $f(\pi) = f(-\pi + 2\pi) = f(-\pi)$이다. 따라서 앞의 두 항은 지워진다. 모든 $x$에서 $G'(x)f(x) = (-in)\,f(x)\exp(-inx)$이므로 적분의 성질 (1)에 의해 $\int_{-\pi}^{\pi} G'f = -in\int_{-\pi}^{\pi} f(x)\exp(-inx)\,dx$이다. 또 $G(x)f'(x) = f'(x)\exp(-inx)$이다. 그러므로
$$
\begin{aligned}
&\int_{-\pi}^{\pi} f'(x)\exp(-inx)\,dx \\
&\quad = in\int_{-\pi}^{\pi} f(x)\exp(-inx)\,dx
\end{aligned}
$$
이고, 양변을 $2\pi$로 나누면 $\widehat{f'}(n) = in\,\hat{f}(n)$이다. $n = 0$이면 오른쪽이 $0$이고 $\exp(0) = 1$이므로 $\int_{-\pi}^{\pi} f'(x)\,dx = 0$이다.

**3의 증명.** (1)에 의해 $f'$은 적분가능한 $2\pi$-주기함수이므로 계수 (4)의 (i)을 $f'$과 $f$에 쓸 수 있다. $a_0(f') = 2\widehat{f'}(0) = 0$이고, 양의 정수 $n$에서 (2)를 $n$과 $-n$에 쓰면
$$
\begin{aligned}
a_n(f') &= in\,\hat{f}(n) + i(-n)\hat{f}(-n) \\
&= n \cdot i\bigl(\hat{f}(n) - \hat{f}(-n)\bigr) \\
&= n\,b_n(f), \\
b_n(f') &= i\bigl(in\,\hat{f}(n) + in\,\hat{f}(-n)\bigr) \\
&= -n\bigl(\hat{f}(n) + \hat{f}(-n)\bigr) \\
&= -n\,a_n(f)
\end{aligned}
$$
이다.

**4의 증명.** $n \ne 0$이면 $\iota(n) \ne 0$이고 $i \ne 0$이므로 $in \ne 0$이다. (2)의 양변을 $in$으로 나누면 $\hat{f}(n) = \widehat{f'}(n)/(in)$이다. [[modulus-of-complex-number]]의 (3), (4), (5)와 $|i| = 1$에 의해 $|\hat{f}(n)| = |\widehat{f'}(n)|/|n|$이다. 계수 (5)를 $f'$에 쓰면 $|\widehat{f'}(n)| \le \frac{1}{2\pi}\int_{-\pi}^{\pi} |f'(x)|\,dx$이므로 진술의 부등식이 나온다. (1)에 의해 $f'$은 연속인 $2\pi$-주기함수이므로 주기 (6)에 의해 모든 실수 $x$에서 $|f'(x)| \le B$인 실수 $B$가 있다. 그런 $B$에 대하여 계수 (5)의 마지막 문장을 $f'$에 쓰면 $|\widehat{f'}(n)| \le B$이고, 따라서 $|\hat{f}(n)| \le B/|n|$이다.

**5의 증명.** 부분합 (1)에 의해 $x$에서의 값이 $s_N(f; x)$인 함수 $p$는 $\hat{f}(-N), \dots, \hat{f}(N)$이 나타내는 차수가 $N$ 이하인 삼각다항식이다. 삼각다항식 (5)에 의해 $p$는 연속미분가능하고 모든 실수 $x$에서
$$
p'(x) = \sum_{n=-N}^{N} in\,\hat{f}(n)\exp(inx)
$$
이다. (2)에 의해 $|n| \le N$인 모든 $n$에서 $in\,\hat{f}(n) = \widehat{f'}(n)$이므로, 오른쪽은 $s_N(f'; x)$이다. $\blacksquare$
:::

## 예시와 반례

:::example[$\cos x$와 $\sin x$]
$f(x) = \cos x$로 두면, [[trigonometric-polynomial|삼각다항식]]의 (2)의 (ii)에 의해 $f$는 $c_1 = c_{-1} = 1/2$가 나타내는 삼각다항식이고, [[fourier-coefficients|푸리에 계수]]의 (6)에 의해 $\hat{f}(1) = \hat{f}(-1) = 1/2$이며 나머지 계수는 $0$입니다. 삼각다항식의 (5)에 의해 $f'$은 $in c_n$, 곧 $n = 1$에서 $i/2$, $n = -1$에서 $-i/2$가 나타내는 삼각다항식이고, 삼각다항식의 (2)의 (ii)와 비교하면 이것은 $-\sin x$입니다. 이 항목의 (2)로 계산한 $\widehat{f'}(1) = i \cdot \frac12$, $\widehat{f'}(-1) = -i \cdot \frac12$가 이 계수와 같습니다. 실수 꼴로는 $a_1(f) = 1$, $b_1(f) = 0$이고 이 항목의 (3)에 의해 $a_1(f') = 0$, $b_1(f') = -1$입니다.
:::

:::example[꺾인 점이 있는 $g$와 $h$의 계수]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (3)의 $g$는 $|x|$를 늘인 함수이고, $0$에서 미분가능하지 않으므로 이 항목의 가정을 만족하지 않습니다. 그래도 같은 항목의 (2)와 (3)에서 $n \ne 0$이면
$$
\begin{aligned}
in\,\hat{g}(n) &= \frac{in\bigl((-1)^n - 1\bigr)}{\pi n^2} \\
&= \frac{i\bigl((-1)^n - 1\bigr)}{\pi n} = \hat{h}(n)
\end{aligned}
$$
이고, $n = 0$에서도 $0 = \hat{h}(0)$입니다. $g$는 $\pi$의 정수배가 아닌 점에서 미분가능하고 그 도함수의 값은 계단함수 $h$의 값과 같습니다. 이 예에서는 가정이 성립하지 않는데도 이 항목의 (2)와 같은 꼴의 등식이 성립합니다. 이 항목의 진술은 이런 함수에 대해서는 아무것도 말하지 않습니다.
:::

:::counterexample[값이 뛰는 $r$에서는 등식이 깨진다]
[[fourier-coefficients-of-basic-functions|기본 함수의 푸리에 계수]]의 (4)의 $r$은 $-\pi < x < \pi$에서 $r(x) = x$이므로 그 구간에서 미분가능하고 도함수의 값은 $1$입니다. 그런데 값이 $1$인 상수함수의 $n$번째 계수는 $n \ne 0$이면 $0$이고([[fourier-coefficients|푸리에 계수]]의 (6)), $r$의 계수로 계산한 $in\,\hat{r}(n)$은
$$
in \cdot \frac{(-1)^n i}{n} = -(-1)^n
$$
으로 $0$이 아닙니다. $r$은 $\pi$에서 연속이 아니어서 이 항목의 가정을 만족하지 않습니다. 2의 증명을 $[-\pi, \pi]$에서 $r$과 두 점 $\pm\pi$에서만 다른 연속미분가능한 함수 $H(x) = \iota(x)$에 그대로 하면, 끝점의 항은 $(-1)^n\pi - (-1)^n(-\pi) = 2\pi(-1)^n$이 되어 지워지지 않습니다. $H(\pi) = \pi$와 $H(-\pi) = -\pi$가 다르기 때문입니다. $n \ne 0$이면 $\int_{-\pi}^{\pi} \exp(-inx)\,dx = 0$이므로 그 식은 $0 = 2\pi(-1)^n + in\int_{-\pi}^{\pi} x\exp(-inx)\,dx$가 되고, $2\pi$로 나누면 위의 $in\,\hat{r}(n) = -(-1)^n$입니다.
:::

## 확인 질문

:::check[$\hat{f}(3) = 1/9$인 연속미분가능한 $2\pi$-주기함수 $f$에서 $\widehat{f'}(3)$은?]
(2)에 의해 $\widehat{f'}(3) = 3i \cdot \frac19 = \frac{i}{3}$입니다.
:::

:::check[연속미분가능한 $2\pi$-주기함수 $f$의 $\int_{-\pi}^{\pi} f'(x)\,dx$는?]
(2)에서 $n = 0$으로 두면 $0$입니다. 미적분학의 기본정리로 보면 $f(\pi) - f(-\pi)$이고, $f$가 $2\pi$-주기라서 이것도 $0$입니다.
:::
