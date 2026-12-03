---
title: 삼각다항식의 예
title_en: Examples of Trigonometric Polynomials
aliases: [사인의 제곱의 삼각다항식, 코사인의 세제곱, sin 5x + cos 3x, 절댓값 함수는 삼각다항식이 아니다, examples of trigonometric polynomials]
kind: proposition
field: harmonic-analysis
msc: ["42A05"]
level: undergrad
summary: "(sin x)², (cos x)², (cos x)³, (sin x)³, sin(5x) + cos(3x) 를 exp(inx) 의 합으로 나타내는 계수를 구하고, (sin x)², (cos x)², (sin(5x) + cos(3x))² 의 [−π, π] 위의 적분을 직교 관계로 계산한다. [−1, 1] 에서 |x| 와 같은 삼각다항식은 없다."
requires: [interval, real-number-arithmetic, derivative, linearity-of-the-integral, complex-number, complex-field, cosine-and-sine, trigonometric-addition-formulas, derivative-of-complex-valued-function, periodic-function, trigonometric-polynomial, orthogonality-of-complex-exponentials]
proof: full
sources:
  - ref: lebl-diffyqs
    loc: "4.2.4소절 Exercises, Exercise 4.2.3 (p.206), Exercise 4.2.4 (p.206), Exercise 4.2.103 (p.207); 4.8.5소절 Exercises, Exercise 4.8.3 (p.257); 4.10.4소절 Exercises, Exercise 4.10.3 (p.271); 2.2.2소절 Complex numbers and Euler’s formula, Exercise 2.2.5 (p.87); 4.6.4소절 Exercises, Exercise 4.6.11 (p.242)"
    checked: original
    note: "Exercise 4.2.3(p.206)은 [−π, π] 위의 sin(5t) + cos(3t) 를 주기적으로 늘여 푸리에 급수를 구하게 하고, Exercise 4.2.103(p.207)은 (−π, π] 위의 sin²(t) 로 같은 것을 하게 한다. (3)과 (1)이 이 두 함수를 exp(inx) 의 합으로 나타낸 것이다. Exercise 4.10.3(p.271)은 경계값 g(θ) 가운데 하나로 sin²(θ) 를 들고 'Hint: trig identities' 라고 적는다. Exercise 4.8.3(p.257)은 초기 조건에 sin³(πx) 와 sin⁵(πx) 를 쓴다. (2)의 (sin x)³ 은 이와 같이 거듭제곱을 3배각 공식으로 sin 의 일차결합으로 바꾸는 발상이다. Exercise 4.2.4(p.206)는 [−π, π] 위의 |t| 를 주기적으로 늘여 푸리에 급수를 구하게 한다. (4)는 그 함수가 삼각다항식이 아니라는 것이다. Exercise 2.2.5(p.87)는 오일러 공식으로 sin(2θ) = 2 sin θ cos θ 등의 배각 공식을 유도하게 한다. 확인 질문 '$x$에서의 값이 $\\sin x\\cos x$인 실함수는 어떤 계수가 나타내는 삼각다항식인가?' 가 같은 등식을 쓴다. Exercise 4.6.11(p.242)은 cos²(πx) 를 다루며 'Hint: a trig identity' 라고 적는다. (1)이 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토. 지휘자가 출처 메모와 수치를 표본 확인했다."
added: 2026-12-03
---

:::statement
복소수와 $i$는 [[complex-number]]의 것이고, 함수 $\iota$와 실수를 복소수 자리에 쓰는 약속은 [[complex-field]]의 것이다. 코사인과 사인, 값의 거듭제곱을 $(\sin x)^2$처럼 괄호를 쳐서 쓰는 약속은 [[cosine-and-sine|코사인과 사인]]의 것이다. 삼각다항식과 그것을 나타내는 계수는 [[trigonometric-polynomial|삼각다항식]]의 것이고, 실숫값인 삼각다항식과 $n$번째 계수는 [[orthogonality-of-complex-exponentials|복소 지수함수의 직교성]]의 것이다. 실함수 $u : \mathbb{R} \to \mathbb{R}$에 대하여 "$u$의 함수"가 삼각다항식이라는 것은 $\iota \circ u$가 삼각다항식이라는 것이다. 아래에서 $x$는 실수이다.

1. (사인과 코사인의 제곱)
   $$
   \begin{aligned}
   (\sin x)^2 &= \frac{1}{2} - \frac{1}{2}\cos(2x), \\
   (\cos x)^2 &= \frac{1}{2} + \frac{1}{2}\cos(2x)
   \end{aligned}
   $$
   이다. 따라서 $x$에서의 값이 $(\sin x)^2$인 실함수는 $0$번째 계수가 $1/2$, $\pm 2$번째 계수가 $-1/4$이고 나머지 계수가 $0$인 차수가 $2$ 이하인 삼각다항식이고, $(\cos x)^2$의 함수는 $0$번째 계수가 $1/2$, $\pm 2$번째 계수가 $1/4$이고 나머지가 $0$인 삼각다항식이다. 또
   $$
   \begin{aligned}
   \int_{-\pi}^{\pi} (\sin x)^2\,dx &= \pi, \\
   \int_{-\pi}^{\pi} (\cos x)^2\,dx &= \pi
   \end{aligned}
   $$
   이다.
2. (사인과 코사인의 세제곱)
   $$
   \begin{aligned}
   (\cos x)^3 &= \frac{3}{4}\cos x + \frac{1}{4}\cos(3x), \\
   (\sin x)^3 &= \frac{3}{4}\sin x - \frac{1}{4}\sin(3x)
   \end{aligned}
   $$
   이다. 따라서 $(\cos x)^3$의 함수는 $\pm 1$번째 계수가 $3/8$, $\pm 3$번째 계수가 $1/8$이고 나머지가 $0$인 차수가 $3$ 이하인 삼각다항식이고, $(\sin x)^3$의 함수는 $1$번째 계수가 $-3i/8$, $-1$번째가 $3i/8$, $3$번째가 $i/8$, $-3$번째가 $-i/8$이고 나머지가 $0$인 차수가 $3$ 이하인 삼각다항식이다.
3. ($\sin(5x) + \cos(3x)$) $x$에서의 값이 $\sin(5x) + \cos(3x)$인 실함수는 $\pm 3$번째 계수가 $1/2$, $5$번째 계수가 $-i/2$, $-5$번째 계수가 $i/2$이고 나머지가 $0$인 차수가 $5$ 이하인 삼각다항식이고,
   $$
   \begin{aligned}
   &\int_{-\pi}^{\pi} \bigl(\sin(5x) + \cos(3x)\bigr)^2\,dx \\
   &\quad = 2\pi
   \end{aligned}
   $$
   이다.
4. (절댓값은 삼각다항식이 아니다) $[-1, 1]$의 모든 $x$에서 $p(x) = |x|$인 삼각다항식 $p$는 없다. 특히 $[-\pi, \pi]$ 위의 $|x|$의 $2\pi$-주기적 연장([[periodic-function]]의 (4)의 (iii))은 삼각다항식이 아니다.
:::

:::english
Complex numbers and $i$ are those of the entry on complex numbers, and the function $\iota$ and the convention for writing real numbers in place of complex numbers are those of the entry on the complex field. Cosine and sine, and the convention of writing powers of values with parentheses as in $(\sin x)^2$, are those of the entry on cosine and sine. Trigonometric polynomials and the coefficients representing them are those of the entry on trigonometric polynomials, and real-valued trigonometric polynomials and the $n$th coefficient are those of the entry on orthogonality of complex exponentials. For a real-valued function $u : \mathbb{R} \to \mathbb{R}$, "the function $u$ is a trigonometric polynomial" means that $\iota \circ u$ is a trigonometric polynomial. Below, $x$ is a real number.

1. (Squares of sine and cosine)
   $$
   \begin{aligned}
   (\sin x)^2 &= \frac{1}{2} - \frac{1}{2}\cos(2x), \\
   (\cos x)^2 &= \frac{1}{2} + \frac{1}{2}\cos(2x).
   \end{aligned}
   $$
   Hence the real-valued function with value $(\sin x)^2$ at $x$ is the trigonometric polynomial of degree at most $2$ whose $0$th coefficient is $1/2$, whose $\pm 2$nd coefficients are $-1/4$, and whose other coefficients are $0$, and the function of $(\cos x)^2$ is the trigonometric polynomial whose $0$th coefficient is $1/2$, whose $\pm 2$nd coefficients are $1/4$, and whose others are $0$. Moreover
   $$
   \begin{aligned}
   \int_{-\pi}^{\pi} (\sin x)^2\,dx &= \pi, \\
   \int_{-\pi}^{\pi} (\cos x)^2\,dx &= \pi.
   \end{aligned}
   $$
2. (Cubes of sine and cosine)
   $$
   \begin{aligned}
   (\cos x)^3 &= \frac{3}{4}\cos x + \frac{1}{4}\cos(3x), \\
   (\sin x)^3 &= \frac{3}{4}\sin x - \frac{1}{4}\sin(3x).
   \end{aligned}
   $$
   Hence the function of $(\cos x)^3$ is the trigonometric polynomial of degree at most $3$ whose $\pm 1$st coefficients are $3/8$, whose $\pm 3$rd coefficients are $1/8$, and whose others are $0$, and the function of $(\sin x)^3$ is the trigonometric polynomial of degree at most $3$ whose $1$st coefficient is $-3i/8$, $-1$st is $3i/8$, $3$rd is $i/8$, $-3$rd is $-i/8$, and whose others are $0$.
3. ($\sin(5x) + \cos(3x)$) The real-valued function with value $\sin(5x) + \cos(3x)$ at $x$ is the trigonometric polynomial of degree at most $5$ whose $\pm 3$rd coefficients are $1/2$, whose $5$th coefficient is $-i/2$, whose $-5$th coefficient is $i/2$, and whose others are $0$, and
   $$
   \begin{aligned}
   &\int_{-\pi}^{\pi} \bigl(\sin(5x) + \cos(3x)\bigr)^2\,dx \\
   &\quad = 2\pi.
   \end{aligned}
   $$
4. (The absolute value is not a trigonometric polynomial) There is no trigonometric polynomial $p$ with $p(x) = |x|$ for every $x$ in $[-1, 1]$. In particular, the $2\pi$-periodic extension of $|x|$ on $[-\pi, \pi]$ (item (4)(iii) of the entry on periodic functions) is not a trigonometric polynomial.
:::

## 직관

코사인과 사인의 거듭제곱이나 곱은 배각 공식과 3배각 공식으로 $\cos(kx)$, $\sin(kx)$의 일차결합으로 바뀌므로 삼각다항식입니다. 일차결합으로 바꾸고 나면 [[trigonometric-polynomial|삼각다항식]]의 (2)의 (ii)에 따라 $\cos(kx)$는 $\pm k$번째 계수에 $1/2$씩, $\sin(kx)$는 $k$번째에 $-i/2$, $-k$번째에 $i/2$를 보탭니다. 이 예들은 모두 실숫값이므로 $-n$번째 계수가 $n$번째 계수의 켤레입니다.

적분은 직교 관계로 계산합니다. $(\sin x)^2$의 적분은 그래프를 그려 보면 $[-\pi, \pi]$에서 높이 $1/2$인 직사각형의 넓이 $\pi$와 같고, 그것이 $0$번째 계수 $1/2$에 $2\pi$를 곱한 값입니다.

(4)는 삼각다항식이 모든 점에서 미분가능하다는 데서 나옵니다. 반대로 $|x|$는 $0$에서 꺾이므로, 아무리 큰 $N$을 잡아도 $\exp(inx)$를 유한 개 더해서는 $[-1, 1]$에서 $|x|$를 만들 수 없습니다.

## 증명

:::idea
배각·3배각 공식으로 거듭제곱을 $\cos(kx)$, $\sin(kx)$의 일차결합으로 바꾸고, 삼각다항식의 기본 함수와 연산으로 계수를 읽는다. 적분은 코사인과 사인의 직교 관계로 한다. (4)는 삼각다항식이 미분가능하다는 것과 $|x|$가 $0$에서 미분가능하지 않다는 것을 맞세운다.
:::

:::hint
(3)의 적분은 제곱을 펼친 세 항의 적분을 직교 관계로 따로 계산합니다.
:::

:::proof
"삼각 (n)"은 [[trigonometric-polynomial]], "직교 (n)"은 [[orthogonality-of-complex-exponentials]]의 번호이다.

**1의 증명.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos(2x) = 1 - 2(\sin x)^2 = 2(\cos x)^2 - 1$이고, 옮겨 $2$로 나누면 두 등식이다. 삼각 (2)에 의해 상수함수 $1/2$은 $0$번째 계수가 $1/2$인 삼각다항식이고 $\cos(2x)$의 함수는 $\pm 2$번째 계수가 $1/2$인 삼각다항식이다. 삼각 (1)의 (ii)로 둘을 차수가 $2$ 이하인 것으로 나타내고 삼각 (3)의 합과 복소수배를 쓰면, $(\sin x)^2$의 함수의 계수는 $0$번째에서 $1/2$, $\pm 2$번째에서 $-\frac12 \cdot \frac12 = -\frac14$이고 나머지에서 $0$이다. $(\cos x)^2$도 같다. 적분은 직교 (6)의 (i)을 $m = n = 1$에 쓴 것이다.

**2의 증명.** 같은 항목의 (4)에 의해 $\cos(3x) = 4(\cos x)^3 - 3\cos x$, $\sin(3x) = 3\sin x - 4(\sin x)^3$이고, 옮겨 $4$로 나누면 두 등식이다. 삼각 (2)의 (ii)의 계수에 삼각 (3)을 쓰면 $(\cos x)^3$의 계수는 $\pm 1$번째에서 $\frac34 \cdot \frac12 = \frac38$, $\pm 3$번째에서 $\frac14 \cdot \frac12 = \frac18$이다. $(\sin x)^3$의 계수는 $1$번째에서 $\frac34 \cdot (-\frac{i}{2}) = -\frac{3i}{8}$, $-1$번째에서 $\frac34 \cdot \frac{i}{2} = \frac{3i}{8}$, $3$번째에서 $-\frac14 \cdot (-\frac{i}{2}) = \frac{i}{8}$, $-3$번째에서 $-\frac14 \cdot \frac{i}{2} = -\frac{i}{8}$이다.

**3의 증명.** 삼각 (2)의 (ii)에 의해 $\sin(5x)$의 함수는 $5$번째 계수가 $-i/2$, $-5$번째가 $i/2$이고, $\cos(3x)$의 함수는 $\pm 3$번째 계수가 $1/2$이다. 삼각 (1)의 (ii)로 둘을 차수가 $5$ 이하인 것으로 나타내고 삼각 (3)의 합을 쓰면 진술의 계수이다. 적분은
$$
\begin{aligned}
&\bigl(\sin(5x) + \cos(3x)\bigr)^2 \\
&\quad = (\sin(5x))^2 + 2\sin(5x)\cos(3x) \\
&\qquad + (\cos(3x))^2
\end{aligned}
$$
이므로 [[linearity-of-the-integral|적분의 선형성]]의 (4)에 의해 세 항의 적분의 합이다. 직교 (6)의 (i)에 의해 첫 항과 셋째 항의 적분은 각각 $\pi$이고($m = n = 5$, $m = n = 3$), 둘째 항은 $\int_{-\pi}^{\pi} \cos(3x)\sin(5x)\,dx = 0$의 $2$배이므로 $0$이다. 따라서 적분은 $2\pi$이다.

**4의 증명.** 그런 삼각다항식 $p$가 있다고 하자. 삼각 (5)에 의해 $p$는 미분가능하므로 [[derivative-of-complex-valued-function|실변수 복소수값 함수의 미분]]의 (2)에 의해 제한 $p|_{[-1, 1]}$은 $0$에서 미분가능하다. $s(x) = |x|$로 정한 $s : [-1, 1] \to \mathbb{R}$에 대하여 모든 $x \in [-1, 1]$에서 $p(x) = \iota(s(x))$이므로 $p|_{[-1, 1]} = \iota \circ s$이다. 같은 항목의 (3)에 의해 $s$는 $0$에서 미분가능하다. 그런데 [[derivative|도함수]]의 (3)을 $I = [-1, 1]$, $r = 1$에 쓰면 $s$는 $0$에서 미분가능하지 않으므로 모순이다.

$g_0(x) = |x|$로 정한 $g_0 : [-\pi, \pi] \to \mathbb{C}$는 $g_0(-\pi) = \pi = g_0(\pi)$이므로, [[periodic-function]]의 (4)의 (iii)에 의해 그 $2\pi$-주기적 연장 $F$는 $[-\pi, \pi]$에서 $g_0$와 값이 같다. $[-1, 1] \subseteq [-\pi, \pi]$이므로 $F$는 $[-1, 1]$에서 $|x|$와 같고, 앞 문단에 의해 삼각다항식이 아니다. $\blacksquare$
:::

## 예시와 반례

:::example[(sin x)² 의 둘째 계수를 적분으로]
(1)의 계수를 직교 (2)로 다시 확인해 봅시다. $\frac{1}{2\pi}\int_{-\pi}^{\pi} (\sin x)^2 \exp(-2ix)\,dx$는 $(\sin x)^2$의 함수의 $2$번째 계수이므로 $-1/4$입니다. 실수부와 허수부로 나누면 $\exp(-2ix) = \cos(2x) - i\sin(2x)$이므로 $\frac{1}{2\pi}\int_{-\pi}^{\pi} (\sin x)^2\cos(2x)\,dx = -\frac14$이고 $\int_{-\pi}^{\pi} (\sin x)^2 \sin(2x)\,dx = 0$입니다. 첫째 값은 (1)의 등식으로 $(\sin x)^2\cos(2x) = \frac12\cos(2x) - \frac12(\cos(2x))^2$를 적분해 $0 - \frac12 \pi$를 $2\pi$로 나눈 것과 같습니다.
:::

:::counterexample[계수가 실수가 아닌 실숫값 삼각다항식]
$\sin x$의 함수는 실숫값이지만 계수 $\mp i/2$는 실수가 아닙니다. 실숫값이라는 것은 계수가 실수라는 것이 아니라, 직교 (5)대로 $-n$번째 계수가 $n$번째 계수의 켤레라는 것입니다. 거꾸로 계수가 모두 실수인 $\exp(ix)$(곧 $1$번째 계수만 $1$)는 $x = \pi/2$에서 값이 $i$이므로 실숫값이 아닙니다.
:::

## 확인 질문

:::check[$(\cos x)^3$의 함수의 $0$번째 계수와 $\int_{-\pi}^{\pi} (\cos x)^3\,dx$는?]
(2)에 의해 $0$번째 계수는 $0$이므로, 직교 (2)의 마지막 문장에 의해 적분도 $2\pi \cdot 0 = 0$입니다.
:::

:::check[$x$에서의 값이 $\sin x\cos x$인 실함수는 어떤 계수가 나타내는 삼각다항식인가?]
배각 공식으로 $\sin x\cos x = \frac12\sin(2x)$이므로 $2$번째 계수가 $\frac12 \cdot (-\frac{i}{2}) = -\frac{i}{4}$, $-2$번째 계수가 $\frac{i}{4}$이고 나머지가 $0$입니다.
:::
