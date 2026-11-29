---
written_by: Claude
status: reviewed
sources:
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.5 의 (c), trench_real_analysis.tex:12009–12023 — 문제 'x/(1 + x²)² 의 이상적분'과 비슷한 대상(실수 전체 위에서 x 를 1 + x² 의 거듭제곱으로 나눈 함수의 이상적분. 출처의 분모는 1제곱이다)"
  - ref: lebl-basic-analysis
    loc: "5.5절, Exercise 5.5.9 (p.225) — 문제 '단조감소하는 함수의 이상적분과 x f(x)'와 같은 가정(0 이상이고 단조감소하며 이상적분이 수렴하는 함수). 출처의 a) 는 f → 0 을, b) 는 그 역이 성립하지 않음을 묻고, 이 문제는 x f(x) → 0 과 그 역의 반례를 묻는다"
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.9 의 (e), trench_real_analysis.tex:12056–12068 — 문제 '단조감소하는 함수의 이상적분과 x f(x)'의 2 와 같은 대상(1/(x (log x)^p) 의 이상적분에서 p = 1 인 경우를 x + 2 로 옮긴 것)"
  - ref: lebl-basic-analysis
    loc: "2.5절, Exercise 2.5.16 의 a), b) (p.99) — 문제 'ln x / x² 의 1 부터 ∞ 까지의 이상적분'과 문제 '단조감소하는 함수의 이상적분과 x f(x)'의 2 의 함수에 대응하는 급수 Σ ln n / n², Σ 1/(n ln n)"
added: 2026-11-29
---

:::exercise[x/(1 + x²)² 의 이상적분]
$f(x) = x\,\bigl((1 + x^2)^2\bigr)^{-1}$로 정한 $f : \mathbb{R} \to \mathbb{R}$를 생각한다.

1. $\int_0^\infty f$가 수렴하고 그 값이 $2^{-1}$임을 보여라.
2. $\int_{-\infty}^0 f$와 양 끝이 이상인 적분 $\int_{-\infty}^\infty f$가 수렴함을 보이고 값을 구하라.
:::

:::solution
아래에서 "자리 (n)"은 [[function-diverges-to-infinity|무한대로 발산하는 함수]], "이상적분 (n)"은 [[improper-integral|이상적분]]의 번호이다.

**원시함수.** $v(x) = 1 + xx$로 정한 $v : \mathbb{R} \to \mathbb{R}$는 [[continuously-differentiable|연속미분가능한 함수]]의 (3), (4)에 의해 연속미분가능하고 $v'(x) = 2x$이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (ii), (iii)과 (2)의 (iv)에 의해 $0 < v(x)$이다. $F(x) = -2^{-1}\,v(x)^{-1}$로 정한 $F : \mathbb{R} \to \mathbb{R}$는 같은 항목의 (6)과 (3)에 의해 연속미분가능하고
$$
\begin{aligned}
F'(x) &= -2^{-1}\bigl(-2x\,(v(x)^2)^{-1}\bigr) \\
&= x\,\bigl((1 + x^2)^2\bigr)^{-1} \\
&= f(x)
\end{aligned}
$$
이다([[real-number-arithmetic|실수의 계산 법칙]]의 (K9), (K12)의 (iii), [[power-of-a-real-number|실수의 거듭제곱]]의 (1)). 따라서 $f = F'$은 연속함수이고, 이상적분 (1)의 (iii)에 의해 $\mathbb{R}$과 그 안의 모든 구간에서 국소 적분가능하다. [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 모든 실수 $\alpha$, $\beta$에서 $\int_\alpha^\beta f = F(\beta) - F(\alpha)$이고, $F(0) = -2^{-1}$이다.

**$v$의 두 무한대.** 자리 (11)의 (i)에 의해 항등함수 $i$는 $\infty$에서 $\infty$로 발산하므로, 자리 (9)의 (iii)("$g$가 $\infty$로 발산하면")에 의해 $ii$도 그렇고, 상수 $1$을 더해도 자리 (9)의 (i)에 의해 그렇다. 곧 $v$는 $\infty$에서 $\infty$로 발산한다. 또 $i$는 $-\infty$에서 $-\infty$로 발산하므로 자리 (3)에 의해 $-i$는 $-\infty$에서 $\infty$로 발산하고, (K12)의 (iii)에 의해 $ii = (-i)(-i)$이므로 같은 까닭으로 $v$는 $-\infty$에서 $\infty$로 발산한다. $v$는 $0$이 되지 않으므로 자리 (10)의 (i)에 의해 $1/v$는 $\infty$와 $-\infty$에서 $0$으로 수렴한다.

**1.** $J = [0, \infty)$의 원소 $x$에서
$$
\begin{aligned}
\int_0^x f &= F(x) - F(0) \\
&= 2^{-1} - 2^{-1}\,v(x)^{-1}
\end{aligned}
$$
이다. 자리 (12)의 (i), (ii)에 의해 오른쪽은 $\infty$에서 $2^{-1} - 2^{-1} \cdot 0 = 2^{-1}$로 수렴하고, $\infty$는 $J$의 자리이므로 자리 (1)의 (vi)에 의해 $J$로 제한해도 그렇다. 이상적분 (2)의 (ii)에 의해 $x$에서의 값이 $\int_0^x f$인 함수는 $J$의 오른쪽 끝에서 $2^{-1}$로 수렴하므로, 이상적분의 정의와 더 큰 정의역의 약속에 의해 $\int_0^\infty f$는 수렴하고 그 값은 $2^{-1}$이다.

**2.** $(-\infty, 0]$의 원소 $x$에서 $\int_x^0 f = F(0) - F(x) = -2^{-1} + 2^{-1}\,v(x)^{-1}$이고, 이것은 같은 까닭으로 $-\infty$에서 $-2^{-1}$로 수렴한다. 이상적분 (2)의 (iv)에 의해 이 함수는 $(-\infty, 0]$의 왼쪽 끝에서 $-2^{-1}$로 수렴하므로 $\int_{-\infty}^0 f$는 수렴하고 그 값은 $-2^{-1}$이다.

$0 \in \mathbb{R}$에서 $\int_{-\infty}^0 f$와 $\int_0^\infty f$가 모두 수렴하므로, [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 정의에 의해 $\int_{-\infty}^\infty f$는 수렴하고
$$
\begin{aligned}
\int_{-\infty}^\infty f &= \int_{-\infty}^0 f + \int_0^\infty f \\
&= -2^{-1} + 2^{-1} \\
&= 0
\end{aligned}
$$
이다.
:::

:::exercise[x ln x 의 0 부터 1 까지의 이상적분]
$J = (0, 1]$ 위에서 $f(x) = x\ln x$로 정한 $f : J \to \mathbb{R}$를 생각한다.

1. $\int_0^1 f$가 수렴하고 그 값이 $-4^{-1}$임을 보여라.
2. $f$가 유계임을 보이고, $h(0) = 0$이며 $J$에서 $h = f$인 $h : [0, 1] \to \mathbb{R}$가 리만 적분가능하고 $\int_0^1 h = -4^{-1}$임을 보여라.
:::

:::solution
아래에서 "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]], "로그 (n)"은 [[natural-logarithm|자연로그]]의 번호이다. $J$의 원소는 양수이다.

**1.** $\mathbb{R}_{>0}$ 위에서 $G(x) = 2^{-1}x^2\ln x - 4^{-1}x^2$으로 정한 함수 $G$는 로그 (2)와 [[continuously-differentiable|연속미분가능한 함수]]의 (3), (4)에 의해 연속미분가능하고
$$
\begin{aligned}
G'(x) &= 2^{-1}\bigl(2x\ln x + x^2 x^{-1}\bigr) \\
&\qquad - 2^{-1}x \\
&= x\ln x
\end{aligned}
$$
이다([[real-number-arithmetic|실수의 계산 법칙]]의 (K3), (K8)의 (iii)). 곧 $f$는 $G'$의 $J$로의 제한이고 연속함수이며, [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $J$에서 국소 적분가능하다. $x \in J$이면 [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)와 [[oriented-integral|방향 있는 적분]]의 (5)에 의해, 로그 (1)의 $\ln 1 = 0$을 쓰면
$$
\begin{aligned}
\int_x^1 f &= G(1) - G(x) \\
&= -4^{-1} - 2^{-1}x^2\ln x \\
&\qquad + 4^{-1}x^2
\end{aligned}
$$
이다.

[[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)를 $p = 2$에 쓰면 $x^2\ln x$는 $0^+$에서 $0$으로 수렴한다([[real-power|양수의 실수 거듭제곱]]의 (1)에 의해 실수 지수의 $x^2$은 거듭제곱의 $x^2$이다). [[one-sided-limit|한쪽 극한]]의 (8)이 바꾸어 말하는 (5)의 (i), (ii)에 의해 $x^2 = xx$도 $0$에서 오른쪽에서 $0$으로 수렴한다. $0^+$는 $J$의 자리이므로([[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (1)의 (vi)로 $J$로 제한해도 된다), 같은 (5)의 (i), (ii)에 의해 $x$에서의 값이 $\int_x^1 f$인 함수는 $0$에서 오른쪽에서 $-4^{-1}$로 수렴한다. 이상적분 (2)의 (iv)에 의해 이것은 그 함수가 $J$의 왼쪽 끝에서 $-4^{-1}$로 수렴한다는 것이므로, $\int_0^1 f$는 수렴하고 그 값은 $-4^{-1}$이다.

**2.** $x \in J$라 하자. $x < 1$이면 로그 (3)에 의해 $\ln x < 0$이고, $x = 1$이면 $\ln x = 0$이므로 $\ln x \le 0$이다. $0 < x$이므로 순서 (4)의 (iv)에 의해 $f(x) \le 0$이다. 또 로그 (6)에 의해 $1 - x^{-1} \le \ln x$이므로, 순서 (4)의 (iii)에 의해 $x\,(1 - x^{-1}) \le x\ln x$, 곧 $x - 1 \le f(x)$이고, $0 < x$이므로 순서 (2)의 (ii)에 의해 $-1 < x - 1$이다. 따라서 $-1 \le f(x) \le 0 \le 1$이고 [[absolute-value|절댓값]]의 (7)에 의해 $|f(x)| \le 1$이다. 곧 $f$는 유계이다([[bounded-function|유계인 함수]]).

$f$는 $(0, 1]$에서 국소 적분가능하고 유계이므로, [[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (2)의 (ii)를 $D = [0, 1]$에 쓰면 $h$는 $[0, 1]$에서 리만 적분가능하고 $\int_0^1 h = \int_0^1 f = -4^{-1}$이다. 왼쪽은 리만 적분이고 오른쪽은 1의 이상적분이다.
:::

:::exercise[0 이 아닌 극한을 갖는 함수의 무한대까지의 이상적분]
$a$를 실수, $J = [a, \infty)$라 하고, $f : J \to \mathbb{R}$가 $J$에서 국소 적분가능하며 $\infty$에서 실수 $L$로 수렴한다고 하자.

1. $0 < L$이면 $\int_a^\infty f$가 $\infty$로 발산함을 보여라.
2. $L < 0$이면 $\int_a^\infty f$가 $-\infty$로 발산함을 보여라.
3. 따라서 $\int_a^\infty f$가 수렴하면 $L = 0$임을 보여라.
:::

:::solution
아래에서 "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]], "자리 (n)"은 [[function-diverges-to-infinity|무한대로 발산하는 함수]], "이상적분 (n)"은 [[improper-integral|이상적분]]의 번호이고, $F(x) = \int_a^x f$($x \in J$)이다. 이상적분 (2)의 (ii)에 의해 $J$는 위로 유계가 아니고, 이상적분 (6)의 (ii)에 의해 $F$가 $J$의 오른쪽 끝에서 $\infty$($-\infty$)로 발산하는 것은 정확히 $F$가 $\infty$에서 $\infty$($-\infty$)로 발산할 때이다.

**1.** 순서 (8)에 의해 $L/2 < L$이므로, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (3)의 (i)에 의해 실수 $K$가 있어 $x \in J$이고 $K < x$이면 $L/2 < f(x)$이다. $c = \max\{a, K\} + 1$로 두면 [[absolute-value|절댓값]]의 (10)과 순서 (2)의 (ii)에 의해 $a < c$이고 $K < c$이므로 $c \in J$이다.

$x \in J$이고 $c < x$라 하자. $f$는 $[a, x]$에서 적분가능하므로 [[oriented-integral|방향 있는 적분]]의 (2)에 의해 $F(x) = \int_a^c f + \int_c^x f$이다. $c \le t \le x$인 모든 $t$에서 $K < t$이므로 $L/2 < f(t)$이고, [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)과 방향 있는 적분의 (4)에 의해
$$
\begin{aligned}
\int_c^x f &\ge \int_c^x \frac{L}{2}\,dt \\
&= \frac{L}{2}(x - c)
\end{aligned}
$$
이다. 따라서 $c < x$인 $J$의 모든 원소 $x$에서
$$
\begin{aligned}
\ell(x) &= F(c) + \frac{L}{2}(x - c) \\
&\le F(x)
\end{aligned}
$$
이다. 곧 "$\ell(x) \le F(x)$"는 $\infty$ 가까이에서, 곧 충분히 큰 $x$에서 성립한다.

자리 (11)의 (i)에 의해 $J$ 위의 항등함수는 $\infty$에서 $\infty$로 발산하고, $0 < L/2$이므로 자리 (9)의 (ii)에 의해 그 $L/2$배도 그렇고, 상수 $F(c) - (L/2)c$를 더해도 자리 (9)의 (i)에 의해 그렇다. 곧 $\ell$은 $\infty$에서 $\infty$로 발산한다. 자리 (8)에 의해 $F$도 $\infty$에서 $\infty$로 발산하고, 따라서 $\int_a^\infty f$는 $\infty$로 발산한다.

**2.** $L < 0$이면 무한대에서의 극한의 성질의 (2)의 (i)에 의해 $(-1)f$는 $\infty$에서 $-L$로 수렴하고 순서 (3)의 (ii)에 의해 $0 < -L$이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $(-1)f$도 국소 적분가능하므로, 1에 의해 $x$에서의 값이 $\int_a^x (-1)f$인 함수는 $\infty$에서 $\infty$로 발산한다. [[linearity-of-the-integral|적분의 선형성]]의 (6)에 의해 그 값은 $-F(x)$이므로, 자리 (3)에 의해 $F$는 $\infty$에서 $-\infty$로 발산하고, $\int_a^\infty f$는 $-\infty$로 발산한다.

**3.** $L \ne 0$이면 [[real-order-axioms|실수의 순서]]의 (W1)에 의해 $0 < L$이거나 $L < 0$이고, 1이나 2에 의해 $\int_a^\infty f$는 $\infty$나 $-\infty$로 발산하므로 이상적분 (6)의 (iv)에 의해 발산한다. 따라서 $\int_a^\infty f$가 수렴하면 $L = 0$이다.
:::

:::exercise[단조감소하는 함수의 이상적분과 x f(x)]
$J = [0, \infty)$라 하자.

1. $f : J \to \mathbb{R}$가 단조감소이고 $J$의 모든 $x$에서 $0 \le f(x)$이며 $\int_0^\infty f$가 수렴하면, $x$에서의 값이 $x f(x)$인 함수와 $f$가 모두 $\infty$에서 $0$으로 수렴함을 보여라.
2. $g(x) = \bigl((x + 2)\ln(x + 2)\bigr)^{-1}$로 정한 $g : J \to \mathbb{R}$는 단조감소이고 양수이며 $x g(x)$가 $\infty$에서 $0$으로 수렴하지만, $\int_0^\infty g$는 $\infty$로 발산함을 보여라.
:::

:::solution
아래에서 "순서 (n)"은 [[order-properties-of-reals|실수의 순서의 성질]], "자리 (n)"은 [[function-diverges-to-infinity|무한대로 발산하는 함수]], "이상적분 (n)"은 [[improper-integral|이상적분]], "로그 (n)"은 [[natural-logarithm|자연로그]]의 번호이다. $J$는 위로 유계가 아니다(이상적분 (2)의 (ii)).

**1.** 단조함수이므로 이상적분 (1)의 (iii)에 의해 $f$는 $J$에서 국소 적분가능하다. 양의 실수 $\varepsilon$을 잡자. [[cauchy-criterion-for-improper-integrals|이상적분의 코시 판정법]]의 (1)에 의해 $r \in J$가 있어 $r \le x_1$, $r \le x_2$인 $J$의 모든 원소 $x_1$, $x_2$에서 $\left|\int_{x_1}^{x_2} f\right| < \varepsilon/2$이다. $K = 2r$로 둔다.

$x \in J$이고 $K < x$라 하자. $0 \le r$이므로 $0 < x$이고, 순서 (8)에 의해 $x/2 < x$이며, $2r < x$에서 순서 (6)의 (iv)에 의해 $r < x/2$이다. $x/2 \le t \le x$이면 $f$가 단조감소이므로 $f(x) \le f(t)$이다($t = x$이면 같다). [[monotonicity-of-the-integral|적분의 단조성]]의 (6)의 (i)과 [[oriented-integral|방향 있는 적분]]의 (4)에 의해
$$
\begin{aligned}
\frac{x}{2}\,f(x) &= \int_{x/2}^x f(x)\,dt \\
&\le \int_{x/2}^x f \\
&< \frac{\varepsilon}{2}
\end{aligned}
$$
이다. 여기서 $x_1 = x/2$, $x_2 = x$는 $r$ 이상이다. $0 \le f(x)$이고 $0 < x$이므로 순서 (4)의 (iv)에 의해 $0 \le x f(x)$이고, 위 식의 양변에 $2$를 곱하면 $0 \le x f(x) < \varepsilon$, 곧 $|x f(x) - 0| < \varepsilon$이다([[absolute-value|절댓값]]의 (1)). [[limit-at-infinity|무한대에서의 극한]]의 정의에 의해 $x f(x)$는 $\infty$에서 $0$으로 수렴한다.

$A = (0, \infty)$로 두면 무한대에서의 극한의 (6)의 (iii)에 의해 $f$가 $\infty$에서 $0$으로 수렴하는 것은 정확히 $f|_A$가 그럴 때이다. $A$에서 $f(x) = \bigl(x f(x)\bigr)\,x^{-1}$이고, 같은 항목의 (6)의 (ii)에 의해 $x f(x)$의 $A$로의 제한은 $0$으로 수렴하며, [[limit-laws-at-infinity|무한대에서의 극한의 성질]]의 (4)에 의해 $x^{-1}$은 $A$에서 $\infty$에서 $0$으로 수렴한다. 그 (2)의 (i)에 의해 $f|_A$는 $0 \cdot 0 = 0$으로 수렴하고, 따라서 $f$는 $\infty$에서 $0$으로 수렴한다.

**2. 양수이고 단조감소.** $x \in J$이면 $1 < 2 \le x + 2$이므로 로그 (3)에 의해 $0 < \ln(x + 2)$이고, 순서 (4)의 (i)과 (6)의 (i)에 의해 $0 < g(x)$이다. $0 \le x < y$이면 $0 < x + 2 < y + 2$이고 로그 (3)에 의해 $0 < \ln(x + 2) < \ln(y + 2)$이므로, 순서 (11)의 (ii)에 의해 $(x + 2)\ln(x + 2) < (y + 2)\ln(y + 2)$이고 순서 (6)의 (ii)에 의해 $g(y) < g(x)$이다. 곧 $g$는 단조감소이다.

**2. $x g(x) \to 0$.** $w(x) = x + 2$로 정한 $w : J \to \mathbb{R}_{>0}$는 자리 (11)의 (i), (9)의 (i)에 의해 $\infty$에서 $\infty$로 발산하므로 $\infty$에서 $\mathbb{R}_{>0}$의 자리 $\infty$로 가고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln$은 $\infty$에서 $\infty$로 발산하므로, [[limit-of-composition|극한의 합성]]의 (2)의 (iii)에 의해 $u(x) = \ln(x + 2)$로 정한 $u : J \to \mathbb{R}_{>0}$도 $\infty$에서 $\infty$로 발산한다. 자리 (10)의 (i)에 의해 $1/w$와 $1/u$는 $\infty$에서 $0$으로 수렴한다. [[real-number-arithmetic|실수의 계산 법칙]]으로 $x\,w(x)^{-1} = 1 - 2\,w(x)^{-1}$이므로 자리 (12)의 (i), (ii)에 의해 이것은 $1 - 2 \cdot 0 = 1$로 수렴하고, $x g(x) = x\,w(x)^{-1}\,u(x)^{-1}$이므로 자리 (12)의 (ii)에 의해 $x g(x)$는 $1 \cdot 0 = 0$으로 수렴한다.

**2. 이상적분의 발산.** 연속미분가능한 함수의 합성으로, $H(x) = \ln\bigl(\ln(x + 2)\bigr)$로 정한 $H : J \to \mathbb{R}$는 연속미분가능하고([[continuously-differentiable|연속미분가능한 함수]]의 (4), (5)와 로그 (2)), 그 (5)의 식에 의해
$$
\begin{aligned}
H'(x) &= \bigl(\ln(x + 2)\bigr)^{-1} \\
&\qquad \cdot (x + 2)^{-1} \\
&= g(x)
\end{aligned}
$$
이다. 따라서 $g$는 연속함수이고 국소 적분가능하며, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)에 의해 $x \in J$에서 $\int_0^x g = H(x) - H(0)$이다. $u$는 $\infty$에서 $\mathbb{R}_{>0}$의 자리 $\infty$로 가므로 극한의 합성의 (2)의 (iii)에 의해 $H = \ln \circ u$는 $\infty$에서 $\infty$로 발산하고, 자리 (9)의 (i)에 의해 $H(x) - H(0)$도 그렇다. 이상적분 (6)의 (ii)에 의해 $\int_0^\infty g$는 $\infty$로 발산한다.

1은 단조감소이고 $0$ 이상인 함수의 이상적분이 수렴하면 $x f(x) \to 0$이 따라 나온다는 것이고, 2의 $g$는 그 가정과 $x g(x) \to 0$을 모두 만족하면서도 이상적분이 발산한다.
:::

:::exercise[ln x / x² 의 1 부터 ∞ 까지의 이상적분]
1. [[properties-of-improper-integrals|이상적분의 성질]]의 부분적분으로 $\int_1^\infty (\ln x)\,x^{-2}\,dx = 1$임을 보여라.
2. $\int_1^\infty (1 + \ln x)\,x^{-2}\,dx$를 구하라.
:::

:::solution
아래에서 "성질 (n)"은 이상적분의 성질의 번호이고, $x^{-2}$, $x^{-1}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. 그 (2)에 의해 $x^{-1}$은 역수이고 $x^{-2} = (x^2)^{-1}$이다. $J = [1, \infty)$로 둔다.

**1.** $u = \ln|_J$, $v(x) = -x^{-1}$로 $J$ 위의 함수를 정한다. [[natural-logarithm|자연로그]]의 (2)와 [[continuously-differentiable|연속미분가능한 함수]]의 (2), (3), (4), (6)에 의해 $u$, $v$는 연속미분가능하고 $u'(x) = x^{-1}$, $v'(x) = (x^2)^{-1} = x^{-2}$이다. 따라서 $u v'(x) = (\ln x)\,x^{-2}$이고 $u' v(x) = -x^{-2}$이다([[real-number-arithmetic|실수의 계산 법칙]]의 (K12)의 (ii), (vi)).

곱 $uv(x) = -(\ln x)\,x^{-1}$은 [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)($p = 1$, 양수의 실수 거듭제곱의 (1)의 $x^1 = x$)와 [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (1)의 (vi), (12)의 (ii)에 의해 $\infty$에서 $(-1) \cdot 0 = 0$으로 수렴하고, [[improper-integral|이상적분]]의 (2)의 (ii)에 의해 $J$의 오른쪽 끝에서 $K = 0$으로 수렴한다.

[[p-integrals|p-적분]]의 (1)을 $a = 1$, $p = 2$에 쓰면 $1 < 2$이므로 $\int_1^\infty x^{-2}\,dx$는 수렴하고 그 값은 $1^{-1}(2 - 1)^{-1} = 1$이다(양수의 실수 거듭제곱의 (4)의 (iv)). 성질 (1)에 의해 $\int_1^\infty u'v = -\int_1^\infty x^{-2}\,dx = -1$로 수렴한다. 성질 (4)에 의해 $\int_1^\infty u v'$도 수렴하고, 자연로그의 (1)의 $u(1) = \ln 1 = 0$을 쓰면
$$
\begin{aligned}
&\int_1^\infty (\ln x)\,x^{-2}\,dx \\
&\quad = K - u(1)v(1) - \int_1^\infty u'v \\
&\quad = 0 - 0 - (-1) = 1
\end{aligned}
$$
이다.

**2.** $(1 + \ln x)\,x^{-2} = x^{-2} + (\ln x)\,x^{-2}$이고(K3) 두 이상적분 $\int_1^\infty x^{-2}\,dx = 1$과 1의 값이 수렴하므로, 성질 (1)에 의해 $\int_1^\infty (1 + \ln x)\,x^{-2}\,dx$는 수렴하고 그 값은 $1 + 1 = 2$이다.
:::

:::exercise[exp(−|x − 3|) 의 실수 전체 위의 이상적분]
$f(x) = \exp(-|x - 3|)$로 정한 $f : \mathbb{R} \to \mathbb{R}$의 양 끝이 이상인 적분 $\int_{-\infty}^\infty f$가 수렴함을 보이고 그 값을 구하라. [[change-of-variables-in-improper-integrals|이상적분의 치환]]으로 $f$를 옮긴 뒤 계산하라.
:::

:::solution
아래에서 "이상적분 (n)"은 [[improper-integral|이상적분]]의 번호이다.

**연속.** 항등함수와 상수함수는 [[continuous-function|연속함수]]의 (4)에 의해 연속이고, [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $x - 3$과 그 절댓값과 $-1$배도 연속이며, [[exponential-function|지수함수]]의 (2)와 [[composition-of-continuous-functions|연속함수의 합성]]의 (2)에 의해 $f$는 연속함수이다. 같은 까닭으로 $g(t) = \exp(-|t|)$로 정한 $g : \mathbb{R} \to \mathbb{R}$도 연속함수이고, 이상적분 (1)의 (iii)에 의해 둘은 $\mathbb{R}$과 그 안의 모든 구간에서 국소 적분가능하다.

**치환.** 이상적분의 치환의 (7)을 $a = -\infty$, $b = \infty$(곧 $J = \mathbb{R}$), $m = 1$, $k = 3$에 쓰면 $c = -\infty$, $d = \infty$이고, $\int_{-\infty}^\infty f$가 수렴하는 것은 정확히 $\int_{-\infty}^\infty f(t + 3)\,dt$가 수렴할 때이며 그때 두 값은 같다($m = 1$). [[real-number-arithmetic|실수의 계산 법칙]]으로 $(t + 3) - 3 = t$이므로 $f(t + 3) = g(t)$이다.

**$g$의 오른쪽.** $0 \le t$이면 [[absolute-value|절댓값]]의 (1)에 의해 $g(t) = \exp(-t) = \exp(-1 \cdot t)$이다. [[p-integrals|p-적분]]의 (4)를 $a = 1$에 쓰면 $\int_0^\infty \exp(-t)\,dt$는 수렴하고 그 값은 $1^{-1} = 1$이다. $[0, \infty)$ 위에서 $g$와 이 함수는 같으므로 $\int_0^\infty g = 1$이다.

**$g$의 왼쪽.** $t \le 0$이면 절댓값의 (1)에 의해 $|t| = -t$이고 $g(t) = \exp(t)$이다. $x \le 0$이면 [[integrals-with-logarithm-and-exponential|로그와 지수가 든 적분]]의 (2)와 [[oriented-integral|방향 있는 적분]]의 (5)에 의해
$$
\begin{aligned}
\int_x^0 g &= \exp(0) - \exp(x) \\
&= 1 - \exp(x)
\end{aligned}
$$
이다(지수함수의 (1)). [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (1)에 의해 $\exp$는 $-\infty$에서 $0$으로 수렴하므로, [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (1)의 (vi), (12)의 (i), (ii)에 의해 $(-\infty, 0]$ 위에서 $x$에서의 값이 $1 - \exp(x)$인 함수는 $-\infty$에서 $1$로 수렴한다. 이상적분 (2)의 (iv)에 의해 이것은 $(-\infty, 0]$의 왼쪽 끝에서의 수렴이므로 $\int_{-\infty}^0 g$는 수렴하고 그 값은 $1$이다.

**합치기.** $0 \in \mathbb{R}$에서 두 이상적분이 모두 수렴하므로 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 정의에 의해 $\int_{-\infty}^\infty g = 1 + 1 = 2$이다. 치환에 의해 $\int_{-\infty}^\infty f$도 수렴하고 그 값은 $2$이다.
:::

:::exercise[두 이상적분이 수렴하지만 곱의 이상적분은 발산하는 예]
$J = (0, 1]$이라 하자.

1. $f(x) = g(x) = x^{-1/2}$로 정한 $f, g : J \to \mathbb{R}$에 대하여 $\int_0^1 f$와 $\int_0^1 g$는 수렴하지만 $\int_0^1 fg$는 $\infty$로 발산함을 보여라.
2. 거꾸로 $f, g : J \to \mathbb{R}$가 $J$에서 국소 적분가능하고 유계이면 $\int_0^1 fg$가 수렴함을 보여라.
:::

:::solution
**1.** $x^{-1/2}$은 [[real-power|양수의 실수 거듭제곱]]의 것이다. [[p-integrals|p-적분]]의 (2)를 $b = 1$, $p = 2^{-1}$에 쓰면 $2^{-1} < 1$이므로 $\int_0^1 x^{-1/2}\,dx$는 수렴하고 그 값은 $1^{1/2}(1 - 2^{-1})^{-1} = 2$이다(양수의 실수 거듭제곱의 (4)의 (iv)의 $1^x = 1$). 곧 $\int_0^1 f = \int_0^1 g = 2$이다. 한편 양수의 실수 거듭제곱의 (4)의 (ii)에 의해 $J$의 모든 $x$에서 $f(x)g(x) = x^{-1/2 - 1/2} = x^{-1}$이고, p-적분의 (2)를 $p = 1$에 쓰면 $1 \le 1$이므로 $\int_0^1 x^{-1}\,dx$는 $\infty$로 발산한다. 곧 $\int_0^1 fg$는 $\infty$로 발산한다. 여기서 $f$와 $g$는 유계가 아니다.

**2.** $c < d$인 $J$의 원소 $c$, $d$를 잡으면 $f$와 $g$는 $[c, d]$에서 적분가능하므로, [[product-is-integrable|곱의 적분가능성]]의 (1)에 의해 그 제한의 곱, 곧 $fg$의 $[c, d]$로의 제한([[real-valued-function|실함수와 그 연산]]의 (6))도 적분가능하다. 따라서 $fg$는 $J$에서 국소 적분가능하다([[improper-integral|이상적분]]의 국소 적분가능의 정의). 실수 $B$, $C$가 $J$의 모든 $x$에서 $|f(x)| \le B$, $|g(x)| \le C$를 만족하면, [[absolute-value|절댓값]]의 (4)와 [[order-properties-of-reals|실수의 순서의 성질]]의 (11)의 (i)에 의해 $|f(x)g(x)| = |f(x)|\,|g(x)| \le BC$이므로 $fg$는 유계이다. [[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (2)의 (ii)에 의해 $\int_0^1 fg$는 수렴한다.

2에 의해, 1처럼 국소 적분가능한 두 함수의 곱의 이상적분이 발산하려면 두 함수 가운데 적어도 하나는 유계가 아니어야 한다.
:::
