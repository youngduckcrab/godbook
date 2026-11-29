---
written_by: Claude
status: reviewed
sources:
  - ref: lebl-basic-analysis
    loc: "5.5.2 소절, Exercise 5.5.12 (p.225) — 문제 'x^(3/2) + 1 의 역수의 이상적분 어림'과 같은 발상(피적분함수에 거듭제곱을 곱한 것이 유계이면 거듭제곱과 견주어 수렴을 본다. 출처는 x²f(x) 가 유계일 때이다)"
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.8 (d), trench_real_analysis.tex:12041–12055 — 문제 'x^(3/2) + 1 의 역수의 이상적분 어림'과 같은 발상(무한대 쪽에서 x^(−3/2) 과 견준다)"
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, Example 3.4.14, trench_real_analysis.tex:11749–11781 — 문제 '(−1)^(n+1)/√n 의 계단 모양 함수'와 같은 발상(부호가 번갈아 바뀌는 함수에 x^(−1/2) 꼴을 곱한 것이 조건수렴한다. 출처는 sin x/x^p 이다)"
  - ref: trench-real-analysis
    loc: "4.3 Infinite Series of Constants, 연습문제 4.3.30, trench_real_analysis.tex:16839–16847; 답(Answers to Selected Exercises), tex:39922–39923 — 문제 '수렴하는 두 이상적분의 곱이 발산하는 예'와 같은 발상(수렴하지만 제곱의 급수가 발산하는 급수. 출처의 답 Σ(−1)ⁿ/√n 은 문제 '(−1)^(n+1)/√n 의 계단 모양 함수'의 급수의 −1 배이다)"
  - ref: lebl-basic-analysis
    loc: "5.5.2 소절, Exercise 5.5.7 (p.224) — 문제 '유계인 함수와 절대수렴하는 이상적분의 곱'과 같은 발상(절대수렴하는 이상적분에 유계인 함수를 곱해도 수렴한다. 출처의 유계인 함수는 sin, cos 이다)"
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.14, trench_real_analysis.tex:12105–12112 — 문제 '유계인 함수와 절대수렴하는 이상적분의 곱'과 같은 결론(곱의 절댓값의 이상적분이 수렴한다). 출처의 가정은 f 의 부호가 끝 가까이에서 바뀌지 않고 그 적분이 유계인 것이다"
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.13, trench_real_analysis.tex:12100–12104 — 문제 '제곱근을 x 로 나눈 이상적분'과 같은 발상((f ± g)² ≥ 0 에서 곱을 제곱의 합으로 누른다)"
  - ref: trench-real-analysis
    loc: "3.4 Improper Integrals, 연습문제 3.4.18 (b), (c), trench_real_analysis.tex:12143–12158 — 문제 '물결 함수에 ln x / x 를 곱한 이상적분'과 같은 발상(진동하는 함수에 로그가 든 감소함수를 곱한 이상적분의 조건수렴. 출처의 진동하는 함수는 sin 이다)"
added: 2026-11-29
---

:::exercise[x^(3/2) + 1 의 역수의 이상적분 어림]
$f(x) = (x^{3/2} + 1)^{-1}$로 정한 $f : [1, \infty) \to \mathbb{R}$를 생각하자. $\int_1^\infty f$가 수렴하고
$$
1 \le \int_1^\infty \frac{dx}{x^{3/2} + 1} \le 2
$$
임을 보여라.
:::

:::solution
아래에서 "순서 성질"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이고, "거듭제곱"은 [[real-power|양수의 실수 거듭제곱]]의 번호이다. $J = [1, \infty)$로 둔다. $J$의 원소는 $1$ 이상이므로 양수이고, $J \subseteq \mathbb{R}_{>0}$이다.

**국소 적분가능.** 거듭제곱 (7)의 (ii)에 의해 $x^{3/2}$로 정한 함수 $\mathbb{R}_{>0} \to \mathbb{R}$는 연속미분가능하므로 [[continuously-differentiable|연속미분가능한 함수]]의 (1)에 의해 연속함수이고, [[continuous-function|연속함수]]의 (5)에 의해 그 $J$로의 제한도 연속함수이다. 값이 $1$인 상수함수는 같은 항목의 (4)에 의해 연속이므로 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $x^{3/2} + 1$은 $J$ 위의 연속함수이다. 거듭제곱 (4)의 (i)에 의해 $0 < x^{3/2}$이므로 이 함수는 $J$의 어느 점에서도 $0$이 아니고, 같은 (3)에 의해 그 역수 $f$는 $J$ 위의 연속함수이다. [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $f$는 $J$에서 국소 적분가능하다.

**두 부등식.** $x \in J$라 하자. $1 \le x$이고 거듭제곱 (6)의 (ii)에 의해 $x^{3/2}$은 $\mathbb{R}_{>0}$ 위에서 순증가하므로($3/2 > 0$) $1^{3/2} \le x^{3/2}$이고($x = 1$이면 같다), 거듭제곱 (4)의 (iv)에 의해 $1^{3/2} = 1$이다. 순서 성질 (2)의 (i), (ii)와 $0 < 1$(순서 성질 (5)의 (ii))에 의해
$$
\begin{aligned}
0 < x^{3/2} &< x^{3/2} + 1 \\
&\le x^{3/2} + x^{3/2} = 2x^{3/2}
\end{aligned}
$$
이다. 순서 성질 (6)의 (ii)에 의해 역수를 취하면 부등호가 바뀌어(가운데 $\le$가 등식이면 역수도 같다)
$$
(2x^{3/2})^{-1} \le f(x) < (x^{3/2})^{-1}
$$
이다. 거듭제곱 (4)의 (ii)에 의해 $(x^{3/2})^{-1} = x^{-3/2}$이고, [[real-number-arithmetic|실수의 계산 법칙]]에 의해 $(2x^{3/2})^{-1} = 2^{-1}x^{-3/2}$이다. 또 순서 성질 (6)의 (i)에 의해 $0 < 2^{-1}x^{-3/2}$이다.

**비교하는 두 함수의 이상적분.** [[p-integrals|p-적분]]의 (1)을 $a = 1$, $p = 3/2$에 쓰면 $1 < 3/2$이므로 $\int_1^\infty x^{-3/2}\,dx$는 수렴하고 그 값은 $1^{-1/2}(3/2 - 1)^{-1} = 1 \cdot 2 = 2$이다(거듭제곱 (4)의 (iv)). $x^{-3/2}$의 $J$로의 제한은 거듭제곱 (7)의 (ii)와 같은 이유로 연속이므로 국소 적분가능하다. [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $2^{-1}x^{-3/2}$의 이상적분도 수렴하고 값은 $2^{-1} \cdot 2 = 1$이다.

**위쪽 어림.** $J$의 모든 $x$에서 $0 \le f(x) \le x^{-3/2}$이고 $\int_1^\infty x^{-3/2}\,dx$가 수렴하므로, [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (1)의 (iii)에 의해 $\int_1^\infty f$는 수렴하고 $0 \le \int_1^\infty f \le 2$이다.

**아래쪽 어림.** $J$의 모든 $x$에서 $0 \le 2^{-1}x^{-3/2} \le f(x)$이고, 방금 본 대로 $\int_1^\infty f$가 수렴하므로, 같은 (1)의 (iii)을 작은 쪽에 $2^{-1}x^{-3/2}$, 큰 쪽에 $f$를 두고 쓰면 $1 \le \int_1^\infty f$이다. 따라서 $1 \le \int_1^\infty f \le 2$이다.
:::

:::exercise[(−1)^(n+1)/√n 의 계단 모양 함수]
[[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 $\nu$와 계단 모양 함수를 쓴다. 자연수 $n$에 대하여 $a_n = (-1)^{n+1} n^{-1/2}$로 두고, $(a_n)$의 계단 모양 함수, 곧 $f(x) = a_{\nu(x)}$로 정한 $f : [1, \infty) \to \mathbb{R}$를 생각하자. $\int_1^\infty f$가 조건수렴하고
$$
1 - 2^{-1/2} \le \int_1^\infty f \le 1
$$
임을 보여라.
:::

:::solution
아래에서 "계단 (2)"는 [[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 번호이고, "거듭제곱"은 [[real-power|양수의 실수 거듭제곱]]의 번호이다. [[order-properties-of-reals|실수의 순서의 성질]]의 (10)에 의해 자연수 $n$은 양수이므로 $n^{-1/2}$은 거듭제곱의 정의로 정해진다.

**$(a_n)$의 급수.** $x_n = n^{-1/2}$로 두자. 거듭제곱 (4)의 (ii)에 의해 $x_n = (n^{1/2})^{-1}$이고, [[p-series|p-급수]]의 (5)를 $p = 1/2 > 0$에 쓰면 $(x_n)$은 단조감소이고 $0$으로 수렴한다. [[alternating-series-test|교대급수 판정법]]의 (1)에 의해 $n$번째 항이 $(-1)^n x_n$인 수열의 급수는 수렴하고, 그 합 $S$는
$$
-x_1 \le S \le -x_1 + x_2
$$
를 만족한다. 거듭제곱 (4)의 (iv)에 의해 $x_1 = 1^{-1/2} = 1$이고 $x_2 = 2^{-1/2}$이다. [[power-of-a-real-number|실수의 거듭제곱]]의 (1)에 의해 $(-1)^{n+1} = (-1)^n(-1)$이므로 $a_n = (-1)\bigl((-1)^n x_n\bigr)$이고, [[linearity-of-series|급수의 선형성]]의 (2)를 $c = -1$에 쓰면 $(a_n)$의 급수는 수렴하고 그 합은 $-S$이다. 위 부등식에 $-1$을 곱하면([[order-properties-of-reals|실수의 순서의 성질]]의 (3)의 (iii))
$$
1 - 2^{-1/2} \le -S \le 1
$$
이다.

**절대수렴하지 않는다.** [[absolute-value|절댓값]]의 정의에 의해 $|-1| = 1$이므로, [[power-of-a-real-number|실수의 거듭제곱]]의 (4)와 (2)의 (iv)에 의해 $|(-1)^{n+1}| = 1^{n+1} = 1$이다. 절댓값의 (4)와 (1)($0 < x_n$, 거듭제곱 (4)의 (i))에 의해 $|a_n| = x_n = (n^{1/2})^{-1}$이다. [[p-series|p-급수]]의 (1)에 의해 $1 < 1/2$가 아니므로 $(|a_n|)$의 급수는 수렴하지 않는다. [[absolute-convergence|절대수렴]]의 정의에 의해 $(a_n)$의 급수는 수렴하지만 절대수렴하지 않으므로 조건수렴한다.

**이상적분.** 계단 (2)의 (ii)에 의해 $\int_1^\infty f$는 수렴하고 그 값은 $(a_n)$의 급수의 합 $-S$이며, 계단 (2)의 (iii)에 의해 $f$의 이상적분은 조건수렴한다. 따라서 $1 - 2^{-1/2} \le \int_1^\infty f \le 1$이다. 같은 (2)의 (iii)에 의해 $|f|$는 $(|a_n|)$의 계단 모양 함수이고 그 이상적분은 수렴하지 않으며, $|f|$의 값은 $0$ 이상이므로 [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $\infty$로 발산한다.
:::

:::exercise[유계인 함수와 절대수렴하는 이상적분의 곱]
$a$는 실수, $b$는 $a$보다 큰 실수이거나 $\infty$이고, $J = [a, b)$라 하자($b$가 $\infty$이면 $[a, \infty)$). $f$, $g : J \to \mathbb{R}$가 $J$에서 국소 적분가능하고, 실수 $B$가 $J$의 모든 원소 $x$에서 $|f(x)| \le B$를 만족하며, $g$의 이상적분이 절대수렴한다고 하자. $fg$의 이상적분이 절대수렴하고
$$
\left|\int_a^b fg\right| \le B\int_a^b |g|
$$
임을 보여라.
:::

:::solution
아래에서 "절대수렴"은 [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 번호이다.

**$fg$의 국소 적분가능.** $c < d$인 $J$의 원소 $c$, $d$를 잡자. 국소 적분가능의 정의([[improper-integral|이상적분]])와 [[riemann-integral|리만 적분]]의 (4)에 의해 제한 $f|_{[c, d]}$와 $g|_{[c, d]}$는 리만 적분가능하고, [[product-is-integrable|곱의 적분가능성]]의 (1)에 의해 그 곱도 리만 적분가능하다. [[real-valued-function|실함수와 그 연산]]의 (6)에 의해 그 곱은 $(fg)|_{[c, d]}$이므로 $fg$는 $[c, d]$에서 적분가능하다. 곧 $fg$는 $J$에서 국소 적분가능하다.

**비교.** $J$의 원소 $x$에서 [[absolute-value|절댓값]]의 (4)에 의해 $|fg|(x) = |f(x)|\,|g(x)|$이고, 절댓값의 (2)에 의해 $0 \le |g(x)|$이므로 [[order-properties-of-reals|실수의 순서의 성질]]의 (4)의 (iii)에 의해 $|f(x)|\,|g(x)| \le B\,|g(x)|$이다. 또 절댓값의 (2)에 의해 $0 \le |fg|(x)$이다. 곧 $J$의 모든 $x$에서
$$
0 \le |fg|(x) \le B\,|g|(x)
$$
이다. 절대수렴 (1)에 의해 $|g|$와 $|fg|$는 $J$에서 국소 적분가능하고, 가정과 절대수렴의 정의에 의해 $\int_a^b |g|$가 수렴하므로 [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $B|g|$의 이상적분도 수렴하고 그 값은 $B\int_a^b |g|$이다.

**결론.** 위 부등식은 $J$의 모든 원소에서 성립하므로 $J$의 오른쪽 끝 가까이에서도 성립하고, 절대수렴 (4)에 의해 $fg$의 이상적분은 절대수렴한다. 절대수렴 (2)에 의해 $fg$의 이상적분은 수렴하고 $\left|\int_a^b fg\right| \le \int_a^b |fg|$이다. [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (1)의 (iii)을 작은 쪽에 $|fg|$, 큰 쪽에 $B|g|$를 두고 쓰면 $\int_a^b |fg| \le B\int_a^b |g|$이다. 두 부등식을 이으면([[order-properties-of-reals|실수의 순서의 성질]]의 (1)의 (v)) 구하는 부등식이다.
:::

:::exercise[제곱근을 x 로 나눈 이상적분]
$f : [1, \infty) \to \mathbb{R}$가 연속함수이고 모든 $x$에서 $0 < f(x)$이며 $\int_1^\infty f$가 수렴한다고 하자. $h(x) = f(x)^{1/2}\,x^{-1}$로 정한 $h : [1, \infty) \to \mathbb{R}$의 이상적분이 수렴하고
$$
\int_1^\infty \frac{\sqrt{f(x)}}{x}\,dx \le \frac{1}{2}\Bigl(\int_1^\infty f + 1\Bigr)
$$
임을 보여라. $f(x) = x^{-2}$이면 이 부등식이 등식임도 확인하라. 여기서 $f(x)^{1/2}$은 양수 $f(x)$의 실수 거듭제곱이고 $\sqrt{f(x)}$와 같다.
:::

:::solution
아래에서 "거듭제곱"은 [[real-power|양수의 실수 거듭제곱]]의 번호이고, "순서 성질"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. $J = [1, \infty)$로 둔다. 거듭제곱 (3)에 의해 양수 $a$에서 $a^{1/2} = \sqrt{a}$이다.

**$h$의 연속.** $v(t) = t^{1/2}$로 정한 $v : \mathbb{R}_{>0} \to \mathbb{R}$는 거듭제곱 (7)의 (ii)에 의해 연속미분가능하므로 [[continuously-differentiable|연속미분가능한 함수]]의 (1)에 의해 연속함수이다. $f$의 값은 모두 $\mathbb{R}_{>0}$에 들므로 [[composition-of-continuous-functions|연속함수의 합성]]의 (3), (2)에 의해 $x$에서의 값이 $f(x)^{1/2}$인 함수 $J \to \mathbb{R}$는 연속함수이다. $J$의 모든 원소는 양수이므로 [[continuous-function|연속함수]]의 (4)와 [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)에 의해 $x^{-1}$로 정한 함수 $J \to \mathbb{R}$와 곱 $h$는 연속함수이고, [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $h$는 $J$에서 국소 적분가능하다. 거듭제곱 (4)의 (i)과 순서 성질 (6)의 (i)에 의해 $0 < f(x)^{1/2}$, $0 < x^{-1}$이고, 순서 성질 (4)의 (i)에 의해 $0 < h(x)$이다.

**부등식.** $x \in J$에서 $s = f(x)^{1/2}$, $r = x^{-1}$로 두자. 거듭제곱 (3)에 의해 $ss = f(x)$이고, [[real-number-arithmetic|실수의 계산 법칙]]과 [[power-of-a-real-number|실수의 거듭제곱]]의 (1), 거듭제곱 (2)에 의해 $rr = (xx)^{-1} = (x^2)^{-1} = x^{-2}$이다. 순서 성질 (5)의 (iii)에 의해 $0 \le (s - r)(s - r)$이고, 실수의 계산 법칙으로 전개하면 $0 \le ss - 2sr + rr$이다. 순서 성질 (2)의 (ii)에 의해 $2sr \le ss + rr$, 곧
$$
2h(x) \le f(x) + x^{-2}
$$
이고, 순서 성질 (4)의 (iii)으로 $2^{-1}$을 곱하면 $h(x) \le 2^{-1}\bigl(f(x) + x^{-2}\bigr)$이다.

**큰 쪽의 이상적분.** [[p-integrals|p-적분]]의 (1)을 $a = 1$, $p = 2$에 쓰면 $\int_1^\infty x^{-2}\,dx = 1^{-1}(2 - 1)^{-1} = 1$이다(거듭제곱 (4)의 (iv)). $x^{-2}$의 $J$로의 제한은 연속이므로(거듭제곱 (7)의 (ii)) 국소 적분가능하고, [[properties-of-improper-integrals|이상적분의 성질]]의 (1)에 의해 $k(x) = 2^{-1}\bigl(f(x) + x^{-2}\bigr)$로 정한 $k$의 이상적분은 수렴하며
$$
\int_1^\infty k = \frac{1}{2}\Bigl(\int_1^\infty f + 1\Bigr)
$$
이다.

**결론.** $J$의 모든 $x$에서 $0 \le h(x) \le k(x)$이므로 [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (1)의 (iii)에 의해 $\int_1^\infty h$는 수렴하고 $\int_1^\infty h \le \int_1^\infty k$이다.

**등식인 경우.** $f(x) = x^{-2}$이면 $f$는 연속이고 양수이며 위에서 본 대로 $\int_1^\infty f = 1$이다. 거듭제곱 (4)의 (iii)에 의해 $f(x)^{1/2} = (x^{-2})^{1/2} = x^{-1}$이므로 거듭제곱 (4)의 (ii)에 의해 $h(x) = x^{-1}x^{-1} = x^{-2}$이고 $\int_1^\infty h = 1$이다. 오른쪽은 $2^{-1}(1 + 1) = 1$이므로 등식이다. 이때는 모든 $x$에서 $s = r$이다.
:::

:::exercise[물결 함수에 ln x / x 를 곱한 이상적분]
$w : [1, \infty) \to \mathbb{R}$를 [[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 (4)의 물결 함수라 하자. $h(x) = w(x)\,(\ln x)\,x^{-1}$로 정한 $h : [1, \infty) \to \mathbb{R}$의 이상적분이 조건수렴함을 보여라.
:::

:::solution
아래에서 "물결 (4)"는 [[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 (4)이고, "로그"는 [[natural-logarithm|자연로그]]의 번호, "순서 성질"은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. $J = [1, \infty)$, $J' = [3, \infty)$로 둔다.

**$\ln 3 > 1$.** [[real-power|양수의 실수 거듭제곱]]의 (8)에 의해 $e < 3$이고 그 (5)에 의해 $\ln e = 1$이므로, 로그 (3)(순증가)에 의해 $1 = \ln e < \ln 3$이다. 따라서 $3 \le x$이면 로그 (3)과 순서 성질 (1)의 (v)에 의해 $1 < \ln x$이다($x = 3$이면 $\ln x = \ln 3$).

**$h$의 국소 적분가능.** 물결 (4)의 (i)에 의해 $w$는 연속함수이고, 로그 (2)와 [[continuous-function|연속함수]]의 (5)에 의해 $\ln$의 $J$로의 제한은 연속이며, $x^{-1}$로 정한 함수 $J \to \mathbb{R}$도 연속이다(같은 항목의 (4), [[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)). 같은 (3)에 의해 $h$는 연속함수이고, [[improper-integral|이상적분]]의 (1)의 (iii)에 의해 $J$에서 국소 적분가능하다.

**$J'$ 위의 $g$.** $g(x) = (\ln x)\,x^{-1}$로 정한 $g : J' \to \mathbb{R}$를 생각하자. 로그 (2)와 [[continuously-differentiable|연속미분가능한 함수]]의 (2)에 의해 $\ln$의 $J'$로의 제한은 연속미분가능하고 도함수가 $x^{-1}$이며, 같은 항목의 (4)에 의해 항등함수 $i_{J'}$는 연속미분가능하고 도함수가 $1$이며 $J'$에서 $0$이 아니다. 같은 항목의 (6)에 의해 $g$는 연속미분가능하고
$$
\begin{aligned}
g'(x) &= \bigl(x^{-1}x - (\ln x) \cdot 1\bigr)(x^2)^{-1} \\
&= (1 - \ln x)(x^2)^{-1}
\end{aligned}
$$
이다. $x \in J'$이면 $1 - \ln x < 0$이고 $0 < (x^2)^{-1}$이므로 순서 성질 (4)의 (iv)에 의해 $g'(x) < 0$이다. [[derivative-and-monotonicity|도함수와 증가·감소]]의 (4)에 의해 $g$는 순감소이므로 단조감소이다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (5)에 의해 $(\ln x)/x$는 $\mathbb{R}_{>0}$ 위에서 $\infty$에서 $0$으로 수렴하고, [[limit-at-infinity|무한대에서의 극한]]의 (6)의 (ii)에 의해 그 $J'$로의 제한 $g$도 그렇다. 이상적분의 (2)의 (ii)에 의해 $g$는 $J'$의 오른쪽 끝에서 $0$으로 수렴한다.

**$J'$ 위의 적분값의 유계.** $W(x) = \int_1^x w$로 두면 물결 (4)의 (ii)에 의해 $3$은 홀수이므로 $W(3) = 0$이고, $J$의 모든 $x$에서 $-1/6 \le W(x) \le 0$이다. $x \in J'$이면 [[fundamental-theorem-of-calculus-second-form|미적분의 기본정리 (둘째 꼴)]]의 (1)에 의해 $\int_3^x w = W(x) - W(3) = W(x)$이고, [[oriented-integral|방향 있는 적분]]의 (5)에 의해 이것은 $w|_{J'}$의 $3$부터 $x$까지의 적분과 같다. [[absolute-value|절댓값]]의 (7)에 의해 $J'$의 모든 $x$에서 $\left|\int_3^x w|_{J'}\right| \le 1/6$이다.

**수렴.** $w|_{J'}$는 연속함수이므로([[continuous-function|연속함수]]의 (5)), [[dirichlet-test-for-improper-integrals|이상적분의 디리클레 판정법]]의 (2)를 $a = 3$, $b = \infty$, $f = w|_{J'}$, $B = 1/6$과 위의 $g$에 쓸 수 있다. 그 결론에 의해 $w|_{J'}\,g$의 이상적분 $\int_3^\infty$가 수렴한다. [[real-valued-function|실함수와 그 연산]]의 (6)에 의해 $w|_{J'}\,g = h|_{J'}$이므로, 이상적분의 (5)를 $c = 3$에 쓰면 $\int_1^\infty h$가 수렴한다.

**절대수렴하지 않는다.** $q(x) = |w(x)|\,x^{-1}$로 정한 $q : J \to \mathbb{R}$를 두자. 절댓값의 (4), (1)에 의해 $q(x) = |w(x)\,x^{-1}|$이므로 $q$는 물결 (4)의 (iv)의 피적분함수의 절댓값이다. 그 (iv)에 의해 그 이상적분은 조건수렴하므로, [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 정의에 의해 $\int_1^\infty q$는 수렴하지 않는다. 한편 $x \in J'$이면 절댓값의 (4), (1)과 $0 < \ln x$, $0 < x^{-1}$에 의해 $|h(x)| = |w(x)|\,(\ln x)\,x^{-1}$이고, $1 < \ln x$와 $0 \le |w(x)|\,x^{-1}$에 의해(순서 성질 (4)의 (iii))
$$
0 \le q(x) \le |h(x)|
$$
이다. 곧 "$0 \le q(x) \le |h(x)|$"가 $J$의 오른쪽 끝 가까이에서($r = 3$으로) 성립한다. [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 (1)에 의해 $|h|$와 $q$는 $J$에서 국소 적분가능하므로($q$는 $w(x)\,x^{-1}$의 절댓값이다), [[comparison-test-for-improper-integrals|이상적분의 비교 판정법]]의 (1)의 (ii)를 작은 쪽에 $q$, 큰 쪽에 $|h|$를 두고 쓰면 $|h|$의 이상적분은 $\infty$로 발산하고 수렴하지 않는다. 따라서 $h$의 이상적분은 수렴하지만 절대수렴하지 않으므로 조건수렴한다.
:::

:::exercise[수렴하는 두 이상적분의 곱이 발산하는 예]
문제 2의 함수 $f$를 생각하자. $f$가 유계이고 $\int_1^\infty f$가 수렴하지만, 곱 $ff$의 이상적분은 $\infty$로 발산함을 보여라. 그래서 문제 3에서 "$g$의 이상적분이 절대수렴한다"는 가정을 "$g$의 이상적분이 수렴한다"로 바꾸면 결론이 성립하지 않을 수 있다.
:::

:::solution
아래에서 "계단 (2)"는 [[conditionally-convergent-improper-integrals|조건수렴하는 이상적분의 예]]의 번호이고, "거듭제곱"은 [[real-power|양수의 실수 거듭제곱]]의 번호이다. 문제 2의 풀이에서 보인 대로 자연수 $n$에서 $|a_n| = n^{-1/2}$이다.

**$f$는 유계.** 자연수 $n$은 $1 \le n$이므로 거듭제곱 (6)의 (ii)와 (4)의 (iv)에 의해 $1 = 1^{1/2} \le n^{1/2}$이고, [[order-properties-of-reals|실수의 순서의 성질]]의 (6)의 (ii)에 의해($n = 1$이면 같다) $n^{-1/2} = (n^{1/2})^{-1} \le 1$이다(거듭제곱 (4)의 (ii)). 따라서 $[1, \infty)$의 모든 $x$에서 $|f(x)| = |a_{\nu(x)}| \le 1$이다. 문제 2에 의해 $\int_1^\infty f$는 수렴한다(조건수렴한다).

**$ff$는 $(n^{-1})$의 계단 모양 함수.** $[1, \infty)$의 $x$에서 $n = \nu(x)$로 두면 $(ff)(x) = a_n a_n$이다. [[absolute-value|절댓값]]의 (5)에 의해 $a_n a_n = |a_n|\,|a_n| = n^{-1/2}n^{-1/2}$이고, 거듭제곱 (4)의 (ii)에 의해 이것은 $n^{-1}$이며, 거듭제곱 (2)에 의해 $n^{-1}$은 $n$의 역수이다. 곧 $ff$는 $n$번째 항이 $n^{-1}$인 수열의 계단 모양 함수이다.

**발산.** 계단 (2)의 (i)과 (1)의 (i)에 의해 $ff$는 $[1, \infty)$에서 국소 적분가능하다. [[harmonic-series-diverges|조화급수의 발산]]의 (2)에 의해 조화급수는 발산하므로, 계단 (2)의 (ii)에 의해 $\int_1^\infty ff$는 수렴하지 않는다. [[order-properties-of-reals|실수의 순서의 성질]]의 (5)의 (iii)에 의해 $ff$의 값은 모두 $0$ 이상이므로, [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (1)에 의해 $ff$의 이상적분은 $\infty$로 발산한다.

**문제 3과의 관계.** 문제 3에서 $J = [1, \infty)$, 그 $f$와 $g$를 모두 이 $f$로, $B = 1$로 두면, $g = f$의 이상적분은 수렴하지만 절대수렴하지 않고(문제 2), 곱 $fg = ff$의 이상적분은 수렴하지도 않는다. 따라서 문제 3의 절대수렴의 가정은 수렴으로 약하게 할 수 없다.
:::
