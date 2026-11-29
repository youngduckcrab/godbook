---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis
    loc: "2.5.7 소절, Exercise 2.5.3 e) (p.97) — 문제 'n exp(−n²) 의 급수의 어림'과 같은 급수(출처는 수렴만 묻는다)"
  - ref: lebl-basic-analysis
    loc: "5.5.2 소절, Exercise 5.5.3 a) (p.224) — 문제 'n exp(−n²) 의 급수의 어림'과 같은 발상(적분 판정법의 부등식으로 급수의 합을 어림한다)"
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.5 (a), trench_real_analysis.tex:12009–12012 — 문제 'tⁿ exp(−√t) 의 적분'에서 치환한 뒤의 적분 ∫_0^∞ e^{−x}x^{2n+1} dx 가 출처의 적분이다"
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.10, trench_real_analysis.tex:12069–12077; 4.3 Infinite Series of Constants, 연습문제 4.3.11, tex:16653–16660 — 문제 '로그를 두 번 쓴 급수'와 같은 발상(되풀이한 로그로 만든 이상적분과 급수가 지수 p > 1 일 때 수렴한다. 이 문제는 k = 1, p = 2 인 것이다)"
  - ref: lebl-basic-analysis
    loc: "2.5.7 소절, Exercise 2.5.16 d) (p.99) — 문제 '로그를 두 번 쓴 급수'와 같은 급수(출처는 n = 2 부터의 급수를 코시 응축 원리로 판정하게 한다)"
added: 2026-11-29
---

:::exercise[n exp(−n²) 의 급수의 어림]
$n$번째 항이 $n\exp(-n^2)$인 수열의 급수가 수렴하고
$$
\begin{aligned}
\frac{\exp(-1)}{2} &\le \sum_{n=1}^{\infty} n\exp(-n^2) \\
&\le \frac{3\exp(-1)}{2}
\end{aligned}
$$
임을 보여라. 이것으로 합이 $1/6$보다 크고 $2/3$보다 작음을 보여라.
:::

:::solution
아래에서 "연속미분"은 [[continuously-differentiable|연속미분가능한 함수]]의 번호이고, "지수"는 [[exponential-function|지수함수]]의 번호, "순서 성질"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. $J = [1, \infty)$로 두고 $f(x) = x\exp(-x^2)$로 정한 $f : J \to \mathbb{R}$를 생각한다. 여기서 $x^2 = xx$이다.

**$f$는 양수이고 순감소.** 연속미분 (4)에 의해 $x$와 $-x^2$으로 정한 함수 $J \to \mathbb{R}$는 연속미분가능하고 도함수는 $1$과 $-2x$이다(상수배는 (3)). 지수 (3)과 연속미분 (5)에 의해 $\exp(-x^2)$은 연속미분가능하고 도함수는 $-2x\exp(-x^2)$이며, 연속미분 (3)에 의해 $f$는 연속미분가능하고
$$
\begin{aligned}
f'(x) &= \exp(-x^2) - 2x^2\exp(-x^2) \\
&= (1 - 2x^2)\exp(-x^2)
\end{aligned}
$$
이다. $1 \le x$이면 순서 성질 (7)의 (ii)에 의해 $1 \le x^2$이고 $1 < 2 \le 2x^2$이므로 $1 - 2x^2 < 0$이며, 지수 (1)에 의해 $0 < \exp(-x^2)$이므로 순서 성질 (4)의 (iv)에 의해 $f'(x) < 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $f$는 순감소, 따라서 단조감소이다. $0 < x$와 $0 < \exp(-x^2)$에서 $0 < f(x)$이다(순서 성질 (4)의 (i)).

**$\int_1^\infty \exp(-u)\,du$.** [[p-integrals|p-적분]]의 (4)를 $a = 1$에 쓰면 $[0, \infty)$ 위의 $\exp(-u)$의 이상적분은 수렴하고 값은 $1$이다. [[improper-integral|이상적분]]의 (5)를 $c = 1$에 쓰면 $\int_1^\infty \exp(-u)\,du$도 수렴하고
$$
\begin{aligned}
1 &= \int_0^1 \exp(-u)\,du \\
&\quad + \int_1^\infty \exp(-u)\,du
\end{aligned}
$$
이다. $F(u) = -\exp(-u)$로 정한 $F : \mathbb{R} \to \mathbb{R}$는 연속미분 (4)(일차함수 $-u$), (5)(합성), (3)(상수배 $-1$)과 지수 (3)에 의해 연속미분가능하고 $F'(u) = -\exp(-u) \cdot (-1) = \exp(-u)$이므로, [[fundamental-theorem-of-calculus-first-form|미적분의 기본정리 (첫째 꼴)]]의 (2)와 지수 (1)의 $\exp(0) = 1$에 의해 $\int_0^1 \exp(-u)\,du = F(1) - F(0) = 1 - \exp(-1)$이다. 따라서 $\int_1^\infty \exp(-u)\,du = \exp(-1)$이다.

**$\int_1^\infty f$.** $\varphi(x) = x^2$으로 정한 $\varphi : J \to \mathbb{R}$는 연속미분 (4)에 의해 연속미분가능하고 $\varphi'(x) = 2x > 0$이므로 도함수와 증가·감소의 (4)에 의해 순증가이며, $\varphi(1) = 1$이다. [[real-power|양수의 실수 거듭제곱]]의 (1)에 의해 $x^2$은 실수 거듭제곱 $x^2$과 같고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)에 의해 $\mathbb{R}_{>0}$ 위의 $x^2$은 $\infty$에서 $\infty$로 발산한다. [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (1)의 (vi)에 의해 그 $J$로의 제한 $\varphi$도 그렇고, 이상적분의 (6)의 (ii)에 의해 $\varphi$는 $J$의 오른쪽 끝에서 $\infty$로 발산한다. $\exp(-u)$로 정한 함수 $J \to \mathbb{R}$는 연속함수이다(연속미분 (1)). [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (1)을 $a = c = 1$, $b = d = \infty$와 이 $\varphi$에 쓰면, $\exp(-\varphi(x))\,\varphi'(x) = 2x\exp(-x^2) = 2f(x)$의 이상적분은 수렴하고 그 값은 $\int_1^\infty \exp(-u)\,du = \exp(-1)$이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (1)을 상수 $2^{-1}$에 쓰면 $\int_1^\infty f = \exp(-1)/2$이다.

**급수.** $f$는 [[integral-test-with-improper-integrals|이상적분으로 쓴 적분 판정법]]의 가정을 $k = 1$로 만족하고, 자연수 $n$에서 $f(n) = n\exp(-n^2)$, $f(1) = \exp(-1)$이다. 그 (3)에 의해 급수는 수렴하고
$$
\begin{aligned}
\frac{\exp(-1)}{2} &\le \sum_{n=1}^{\infty} n\exp(-n^2) \\
&\le \exp(-1) + \frac{\exp(-1)}{2} \\
&= \frac{3\exp(-1)}{2}
\end{aligned}
$$
이다.

**분수로 누르기.** $e = \exp(1)$이라 하면 [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $9/4 < e < 3$이다. [[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (2)에 의해 $\exp(-1) = e^{-1}$이고, 순서 성질 (6)의 (ii)에 의해 $1/3 < \exp(-1) < 4/9$이다. 따라서 $\exp(-1)/2 > 1/6$이고 $3\exp(-1)/2 < 3 \cdot 4/18 = 2/3$이다.
:::

:::exercise[tⁿ exp(−√t) 의 적분]
$n$이 $0$ 이상인 정수일 때, $t^n\exp(-t^{1/2})$로 정한 함수 $(0, \infty) \to \mathbb{R}$의 양 끝이 이상인 적분이 수렴하고
$$
\int_0^\infty t^n\exp(-\sqrt{t})\,dt = 2\,(2n + 1)!
$$
임을 보여라. 특히 $\int_0^\infty \exp(-\sqrt{t})\,dt = 2$이다. 여기서 $t^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이고, 양수 $t$에서 $t^{1/2} = \sqrt{t}$이다([[real-power|양수의 실수 거듭제곱]]의 (3)).
:::

:::solution
아래에서 "거듭제곱"은 [[real-power|양수의 실수 거듭제곱]]의 번호이고, "연속미분"은 [[continuously-differentiable|연속미분가능한 함수]]의 번호이다. $I = J = (0, \infty) = \mathbb{R}_{>0}$([[unbounded-interval-notation|유계가 아닌 구간의 기호]]의 (3))로 두고, $f(t) = t^n\exp(-t^{1/2})$로 정한 $f : J \to \mathbb{R}$를 생각한다.

**$f$의 연속.** [[power-function-is-continuous|거듭제곱 함수의 연속]]의 (1)과 [[continuous-function|연속함수]]의 (5)에 의해 $t^n$으로 정한 함수 $J \to \mathbb{R}$는 연속이다. 거듭제곱 (7)의 (ii)에 의해 $t^{1/2}$은 $J$ 위에서 연속미분가능하고, 연속미분 (3)(상수배 $-1$), (5)(합성)와 [[exponential-function|지수함수]]의 (3)에 의해 $\exp(-t^{1/2})$도 연속미분가능하므로 연속미분 (1)에 의해 연속이다. [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $f$는 연속함수이다.

**치환하는 함수.** $\varphi(u) = uu$로 정한 $\varphi : I \to \mathbb{R}$는 연속미분 (4)에 의해 연속미분가능하고 $\varphi'(u) = 2u > 0$이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 순증가이다. 거듭제곱 (1)에 의해 $uu$는 실수 거듭제곱 $u^2$과 같고, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)을 $p = 2$에 쓰면 $\varphi$는 $0^+$에서 $0$으로 수렴하고 $\infty$에서 $\infty$로 발산한다. [[improper-integral|이상적분]]의 (2)의 (iv)와 (6)의 (ii)에 의해 $\varphi$는 $I$의 왼쪽 끝에서 $0$으로 수렴하고 오른쪽 끝에서 $\infty$로 발산한다.

**치환한 피적분함수.** $u \in I$에서 거듭제곱 (4)의 (iii)과 (1)에 의해 $(u^2)^{1/2} = u^1 = u$이고, [[power-of-a-real-number|실수의 거듭제곱]]의 (2)의 (ii), (i)에 의해 $(u^2)^n u = u^{2n}u = u^{2n+1}$이다. 따라서
$$
\begin{aligned}
f(\varphi(u))\,\varphi'(u) &= (u^2)^n\exp(-u) \cdot 2u \\
&= 2\,u^{2n+1}\exp(-u)
\end{aligned}
$$
이다. 거듭제곱 (1)에 의해 $u^{2n+1}$은 실수 거듭제곱 $u^{(2n+2)-1}$과 같으므로, 이 함수는 [[gamma-function|감마함수]]의 $g_{2n+2}$의 $2$배이다.

**값.** $2n + 2 > 0$이므로 감마함수의 (1)에 의해 $g_{2n+2}$의 $I$ 위의 양 끝이 이상인 적분은 수렴하고 값은 $\Gamma(2n + 2)$이다. [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (2)를 $0$ 이상인 정수 $2n + 1$에 쓰면 $\Gamma(2n + 2) = (2n + 1)!$이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)을 상수 $2$에 쓰면 $2g_{2n+2}$의 이상적분은 수렴하고 값은 $2\,(2n + 1)!$이다. [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (5)를 $a = c = 0$, $b = d = \infty$, 이 $\varphi$와 연속함수 $f$에 쓰면, $\int_0^\infty f$와 $\int_0^\infty f(\varphi(u))\,\varphi'(u)\,du$는 함께 수렴하고 값이 같다. 따라서 $\int_0^\infty f = 2\,(2n + 1)!$이다.

**$n = 0$.** $t^0 = 1$이고 [[factorial-from-zero|0부터의 계승]]의 (1)에 의해 $1! = 1$이므로 $\int_0^\infty \exp(-\sqrt{t})\,dt = 2$이다.
:::

:::exercise[감마함수가 0 근처에서 커지는 정도]
모든 양수 $x$에서
$$
\Gamma(x) \ge \frac{\exp(-1)}{x}
$$
임을 보이고, 이것으로 $\Gamma$가 $(0, 1]$ 위에서 위로 유계가 아님을 보여라.
:::

:::solution
아래에서 $g_x(t) = t^{x-1}\exp(-t)$는 [[gamma-function|감마함수]]의 것이고, "감마 (1)"은 그 항목의 번호, "거듭제곱"은 [[real-power|양수의 실수 거듭제곱]]의 번호, "순서 성질"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. $0 < x$라 하자.

**두 조각.** 감마 (1)에 의해 $\int_0^1 g_x$와 $\int_1^\infty g_x$가 수렴하고 $\Gamma(x) = \int_0^1 g_x + \int_1^\infty g_x$이다. 감마함수의 진술에 의해 $g_x$의 값은 모두 양수이므로, [[properties-of-improper-integrals|이상적분의 성질]]의 (3)의 둘째 문장에 의해 $0 \le \int_1^\infty g_x$이다.

**$0$ 쪽 조각의 아래 어림.** $0 < t \le 1$이면 $-1 \le -t$이므로(순서 성질 (3)의 (iii)) [[exponential-function|지수함수]]의 (2)에 의해 $\exp(-1) \le \exp(-t)$이고, 거듭제곱 (4)의 (i)에 의해 $0 < t^{x-1}$이므로 순서 성질 (4)의 (iii)에 의해
$$
0 \le \exp(-1)\,t^{x-1} \le g_x(t)
$$
이다. [[p-integrals|p-적분]]의 (2)를 $b = 1$, $p = 1 - x$에 쓰면($t^{x-1} = t^{-(1-x)}$이고 $1 - x < 1$) $\int_0^1 t^{x-1}\,dt$는 수렴하고 값은 $1^{x}x^{-1} = x^{-1}$이다(거듭제곱 (4)의 (iv)). 이상적분의 성질의 (5)로 왼쪽 끝에 옮긴 (1)에 의해 $\exp(-1)\,t^{x-1}$의 $(0, 1]$ 위의 이상적분은 수렴하고 값은 $\exp(-1)\,x^{-1}$이다. 두 함수는 연속이므로 국소 적분가능하고([[improper-integral|이상적분]]의 (1)의 (iii)), $\int_0^1 g_x$가 수렴하므로, [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (4)로 왼쪽 끝에 옮긴 (1)의 (iii)을 작은 쪽에 $\exp(-1)\,t^{x-1}$, 큰 쪽에 $g_x$를 두고 쓰면 $\exp(-1)\,x^{-1} \le \int_0^1 g_x$이다.

**합치기.** 순서 성질 (2)의 (iii)에 의해 $\exp(-1)\,x^{-1} + 0 \le \int_0^1 g_x + \int_1^\infty g_x = \Gamma(x)$이다.

**위로 유계가 아니다.** 실수 $M$을 잡고 $y = \exp(-1)\,(|M| + 1)^{-1}$로 두자. [[absolute-value|절댓값]]의 (2)에 의해 $1 \le |M| + 1$이므로 순서 성질 (6)의 (i), (ii)에 의해 $0 < (|M| + 1)^{-1} \le 1$이고, 지수함수의 (1), (2)에 의해 $0 < \exp(-1) < \exp(0) = 1$이다. 순서 성질 (4)의 (i), (iii)과 (1)의 (v)에 의해 $0 < y \le \exp(-1) < 1$이므로 $y \in (0, 1]$이다. 위의 부등식에 의해
$$
\Gamma(y) \ge \exp(-1)\,y^{-1} = |M| + 1 > M
$$
이다(절댓값의 (6)). 곧 어떤 실수 $M$도 집합 $\{\Gamma(x) : x \in (0, 1]\}$의 상계가 아니므로, $\Gamma$는 $(0, 1]$ 위에서 위로 유계가 아니다.
:::

:::exercise[반정수에서의 감마함수]
$0$ 이상인 모든 정수 $n$에서
$$
\Gamma\Bigl(n + \frac{1}{2}\Bigr) = \frac{(2n)!}{4^n\,n!}\,\Gamma\Bigl(\frac{1}{2}\Bigr)
$$
임을 보여라. 이것으로 $\Gamma(7/2)$를 $\Gamma(1/2)$로 나타내라.
:::

:::solution
아래에서 계승은 [[factorial-from-zero|0부터의 계승]]의 것이고 $4^n$은 [[power-of-a-real-number|실수의 거듭제곱]]의 것이다. [[factorial-from-zero|0부터의 계승]]의 (3)에 의해 $n! \ne 0$이고, 실수의 거듭제곱의 (3)에 의해 $4^n \ne 0$이므로 오른쪽의 분수는 정해진다. $0$ 이상인 정수 $n$에 대한 명제 $S_n$을 위의 등식으로 두고, [[mathematical-induction|수학적 귀납법]]을 시작점 $0$으로 쓴다.

**$S_0$.** 계승의 (1)에 의해 $0! = 1$이고, 실수의 거듭제곱의 정의에 의해 $4^0 = 1$이므로 오른쪽은 $\Gamma(1/2)$이다.

**$S_n$에서 $S_{n+1}$로.** $n \ge 0$이고 $S_n$이 참이라 하자. $n + 1/2 > 0$이므로 [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (1)을 $x = n + 1/2$에 쓰면
$$
\begin{aligned}
&\Gamma\Bigl(n + 1 + \frac{1}{2}\Bigr) \\
&\quad = \Bigl(n + \frac{1}{2}\Bigr)\Gamma\Bigl(n + \frac{1}{2}\Bigr) \\
&\quad = \frac{2n + 1}{2} \cdot \frac{(2n)!}{4^n\,n!}\,\Gamma\Bigl(\frac{1}{2}\Bigr)
\end{aligned}
$$
이다. 한편 계승의 (1)을 두 번 쓰면 $(2n + 2)! = (2n)!\,(2n + 1)\,(2n + 2)$이고, $(n + 1)! = n!\,(n + 1)$이며, 실수의 거듭제곱의 (1)에 의해 $4^{n+1} = 4^n \cdot 4$이다. $2n + 2 = 2(n + 1)$이므로 [[real-number-arithmetic|실수의 계산 법칙]]에 의해
$$
\begin{aligned}
&\frac{(2n + 2)!}{4^{n+1}\,(n + 1)!} \\
&\quad = \frac{(2n)!\,(2n + 1) \cdot 2(n + 1)}{4 \cdot 4^n\,n!\,(n + 1)} \\
&\quad = \frac{2n + 1}{2} \cdot \frac{(2n)!}{4^n\,n!}
\end{aligned}
$$
이다. 두 식을 견주면 $S_{n+1}$이 참이다. 따라서 $0$ 이상인 모든 정수 $n$에서 $S_n$이 참이다.

**$\Gamma(7/2)$.** $n = 3$이면 $6! = 720$, $4^3 = 64$, $3! = 6$이므로 $(2n)!/(4^n n!) = 720/384 = 15/8$이고 $\Gamma(7/2) = \tfrac{15}{8}\,\Gamma(1/2)$이다.
:::

:::exercise[로그를 두 번 쓴 급수]
$3 \le x$이면 $1 < \ln x$이므로 $0 < \ln(\ln x)$이다. $h(x) = x^{-1}(\ln x)^{-1}\bigl(\ln(\ln x)\bigr)^{-2}$로 정한 $h : [3, \infty) \to \mathbb{R}$에 대하여 다음을 보여라.

1. $\int_3^\infty h$는 수렴하고 그 값은 $\bigl(\ln(\ln 3)\bigr)^{-1}$이다.
2. $n \ge 3$에서 정해진 항 $h(n)$의 급수는 수렴하고
   $$
   \begin{aligned}
   \frac{1}{\ln(\ln 3)} &\le \sum_{n=3}^{\infty} h(n) \\
   &\le h(3) + \frac{1}{\ln(\ln 3)}
   \end{aligned}
   $$
   이다.
:::

:::solution
아래에서 "로그"는 [[natural-logarithm|자연로그]]의 번호이고, "거듭제곱"은 [[real-power|양수의 실수 거듭제곱]]의 번호, "연속미분"은 [[continuously-differentiable|연속미분가능한 함수]]의 번호, "순서 성질"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. $I = [3, \infty)$로 둔다.

**문제 글의 부등식.** 거듭제곱 (8)에 의해 $e < 3$이고 거듭제곱 (5)에 의해 $\ln e = 1$이므로, 로그 (3)(순증가)에 의해 $3 \le x$이면 $1 = \ln e < \ln 3 \le \ln x$이다(순서 성질 (1)의 (v)). 다시 로그 (3)과 (1)에 의해 $0 = \ln 1 < \ln(\ln x)$이다. 따라서 $h(x)$의 세 인수는 모두 정해지고 양수이다(거듭제곱 (4)의 (i), 순서 성질 (6)의 (i)).

**1의 증명.** $\varphi(x) = \ln(\ln x)$로 정한 $\varphi : I \to \mathbb{R}$를 생각하자. 로그 (2)와 연속미분 (2)에 의해 $\ln$의 $I$로의 제한은 연속미분가능하고 그 값은 $\mathbb{R}_{>0}$에 들며, $\ln : \mathbb{R}_{>0} \to \mathbb{R}$도 연속미분가능하므로 연속미분 (5)에 의해 $\varphi$는 연속미분가능하고 $\varphi'(x) = (\ln x)^{-1}x^{-1}$이다. 이 값은 양수이므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $\varphi$는 순증가이다. $a = \varphi(3) = \ln(\ln 3)$로 두면 위에서 $0 < a$이다.

[[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (2)에 의해 $\ln$은 $\infty$에서 $\infty$로 발산하고, [[function-diverges-to-infinity|무한대로 발산하는 함수]]의 (1)의 (vi)에 의해 그 $I$로의 제한도 그렇다. 그 제한은 $I$에서 $\mathbb{R}_{>0}$으로 가는 함수로 볼 수 있고 $\infty$는 $\mathbb{R}_{>0}$의 자리이므로, [[limit-of-composition|극한의 합성]]의 (2)의 (iii)에 의해 $\varphi$는 $\infty$에서 $\infty$로 발산한다. [[improper-integral|이상적분]]의 (6)의 (ii)에 의해 $\varphi$는 $I$의 오른쪽 끝에서 $\infty$로 발산한다.

$J = [a, \infty)$로 두면 $J \subseteq \mathbb{R}_{>0}$이고, $u^{-2}$로 정한 함수 $J \to \mathbb{R}$는 거듭제곱 (7)의 (ii)와 연속미분 (1)에 의해 연속함수이다. $x \in I$에서
$$
\begin{aligned}
\varphi(x)^{-2}\,\varphi'(x) &= \bigl(\ln(\ln x)\bigr)^{-2} \\
&\quad \cdot (\ln x)^{-1}x^{-1} \\
&= h(x)
\end{aligned}
$$
이다. [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (1)을 $c = 3$, $d = \infty$, $b = \infty$와 이 $\varphi$, $u^{-2}$에 쓰면, $\int_3^\infty h$가 수렴하는 것은 정확히 $\int_a^\infty u^{-2}\,du$가 수렴할 때이고 그때 두 값이 같다. [[p-integrals|p-적분]]의 (1)을 양수 $a$와 $p = 2$에 쓰면 $\int_a^\infty u^{-2}\,du$는 수렴하고 값은 $a^{-1}(2 - 1)^{-1} = a^{-1}$이다(거듭제곱 (2)에 의해 $a^{-1}$은 역수). 따라서 $\int_3^\infty h = \bigl(\ln(\ln 3)\bigr)^{-1}$이다.

**$h$는 단조감소.** $3 \le x < y$라 하자. 로그 (3)에 의해 $1 < \ln x < \ln y$이고 다시 $0 < \ln(\ln x) < \ln(\ln y)$이다. 순서 성질 (7)의 (i)에 의해 $\bigl(\ln(\ln x)\bigr)^2 < \bigl(\ln(\ln y)\bigr)^2$이고, 순서 성질 (11)의 (ii)를 두 번 쓰면
$$
\begin{aligned}
0 &< x\,(\ln x)\,\bigl(\ln(\ln x)\bigr)^2 \\
&< y\,(\ln y)\,\bigl(\ln(\ln y)\bigr)^2
\end{aligned}
$$
이다. 거듭제곱 (2)에 의해 $\bigl(\ln(\ln x)\bigr)^{-2}$은 $\bigl(\ln(\ln x)\bigr)^2$의 역수이므로, 실수의 계산 법칙에 의해 $h(x)$는 왼쪽 곱의 역수이고 $h(y)$는 오른쪽 곱의 역수이다. 순서 성질 (6)의 (ii)에 의해 $0 < h(y) < h(x)$이다. 곧 $h$는 순감소, 따라서 단조감소이고 값은 양수이다.

**2의 증명.** $h$는 [[integral-test-with-improper-integrals|이상적분으로 쓴 적분 판정법]]의 가정을 자연수 $k = 3$으로 만족한다. 그 (3)과 1에 의해 $n \ge 3$에서 정해진 항 $h(n)$의 급수는 수렴하고 구하는 두 부등식이 성립한다.
:::

:::exercise[단조감소가 아닌 두 함수와 적분 판정법]
[[integral-test-with-improper-integrals|이상적분으로 쓴 적분 판정법]]의 (3)에서 "$f$는 단조감소"라는 가정을 뺄 수 없음을 다음 두 함수로 보여라. 둘 다 $[1, \infty)$ 위의 함수이고 값이 $0$ 이상이다.

1. $w$를 [[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 (4)의 물결 함수라 하고 $f(x) = 6\,|w(x)|$로 둔다. $f(n)$의 급수는 수렴하지만 $f$의 이상적분은 $\infty$로 발산한다.
2. $f$를 [[improper-integrals-and-limits-of-integrands|이상적분과 피적분함수의 극한]]의 (3)의 함수라 한다. $\int_1^\infty f$는 수렴하지만 $f(n)$의 급수는 발산한다.
:::

:::solution
아래에서 "물결 (4)"는 [[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 (4)이고, "순서 성질"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다.

**1.** 물결 (4)의 (i)에 의해 $w$는 연속이므로 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $f = 6|w|$도 연속함수이고, [[absolute-value|절댓값]]의 (2)와 순서 성질 (4)의 (iii)에 의해 값이 $0$ 이상이다.

*$f(n)$의 급수.* 자연수 $n$에서 물결 (4)의 (i)의 식을 $x = n$에 쓰면 $w(n) = (-1)^n \cdot 0 \cdot 1 = 0$이므로 $f(n) = 0$이다. 모든 항이 $0$인 수열의 부분합은 [[finite-sum-of-reals|실수의 유한 합]]의 (1)과 [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (2)에 의해 모두 $n \cdot 0 = 0$이고, 모든 항이 $0$인 수열은 [[limit-of-sequence|수열의 극한]]의 정의와 절댓값의 (2)에 의해 $0$으로 수렴한다. 곧 $f(n)$의 급수는 수렴한다.

*$f$의 이상적분.* 자연수 $n$과 $[n, n + 1]$의 $x$에서 물결 (4)의 (i)에 의해 $w(x) = (-1)^n(x - n)(n + 1 - x)$이고, $0 \le x - n$, $0 \le n + 1 - x$이므로 순서 성질 (4)의 (iv)에 의해 $0 \le (x - n)(n + 1 - x)$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (4)와 (2)의 (iv)에 의해 $|(-1)^n| = 1$이므로 절댓값의 (4), (1)에 의해 $|w(x)| = (x - n)(n + 1 - x)$이고, $(-1)^n(-1)^n = (-1)^{2n} = 1$(실수의 거듭제곱의 (2)의 (i), (5))에 의해 $|w(x)| = (-1)^n w(x)$이다. 연속인 $w$는 $[n, n + 1]$에서 적분가능하므로([[continuous-implies-integrable|연속함수의 적분가능성]]의 (2)), [[oriented-integral|방향 있는 적분]]의 (5)와 [[linearity-of-the-integral|적분의 선형성]]의 (6), 물결 (4)의 (i)의 $\int_n^{n+1} w = (-1)^n/6$에 의해
$$
\begin{aligned}
\int_n^{n+1} f &= 6(-1)^n\int_n^{n+1} w \\
&= 6 \cdot (-1)^n(-1)^n \cdot \frac{1}{6} = 1
\end{aligned}
$$
이다. [[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 (1)의 (i)을 $c_n = 1$에 쓰면 $f$는 국소 적분가능하고, 자연수 $m$에서 $\int_1^{m+1} f$는 모든 항이 $1$인 수열의 $m$번째 부분합 $m \cdot 1 = m$이다(유한 합의 (1), 선형성과 부등식의 (2)). $x_m = m + 1$로 둔 수열은 [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4), (8)에 의해 $\infty$로 발산하고, $m$번째 항이 $\int_1^{x_m} f = m$인 수열도 같은 (4)에 의해 $\infty$로 발산한다. $f$는 $0$ 이상이므로 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (3)의 마지막 문장에 의해 $f$의 이상적분은 $\infty$로 발산한다.

*단조감소가 아니다.* $f(1) = 0$이고, $3/2 \in [1, 2]$에서 $f(3/2) = 6 \cdot \tfrac12 \cdot \tfrac12 = \tfrac32$이므로 $1 < 3/2$인데 $f(1) < f(3/2)$이다.

**2.** [[improper-integrals-and-limits-of-integrands|이상적분과 피적분함수의 극한]]의 (3)에 의해 $f$는 $0$ 이상이고 $\int_1^\infty f$는 수렴한다. 자연수 $n$에서 $x = n$이면 $n \le x < n + 1$이고 $x < n + n^{-3}$이므로($0 < n^{-3}$) 정의에 의해 $f(n) = n$이다. [[sequence-diverges-to-infinity|무한대로 발산하는 수열]]의 (4), (3)에 의해 $n$번째 항이 $n$인 수열은 수렴하지 않으므로 $0$으로 수렴하지 않고, [[terms-of-convergent-series-tend-to-zero|수렴하는 급수의 항은 0 으로 수렴한다]]의 (2)에 의해 $f(n)$의 급수는 발산한다. $f(1) = 1 < 2 = f(2)$이므로 이 $f$도 단조감소가 아니다.

**정리.** 1에서는 급수가 수렴하고 이상적분이 발산하며, 2에서는 이상적분이 수렴하고 급수가 발산한다. 적분 판정법의 (3)의 결론 "둘이 함께 수렴한다"는 두 방향 모두 단조감소의 가정 없이는 성립하지 않을 수 있다.
:::
