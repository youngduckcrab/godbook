---
title: 바이어슈트라스 근사 정리
title_en: Weierstrass Approximation Theorem
aliases: [바이어슈트라스의 근사 정리, 다항함수에 의한 고른 근사, 연속함수의 다항함수 근사, Weierstrass approximation theorem, uniform approximation by polynomials]
kind: theorem
field: harmonic-analysis
msc: ["41A10"]
level: undergrad
proof: full
summary: "a < b 이고 f : [a, b] → ℝ 가 연속이면, 모든 ε > 0 에 대하여 [a, b] 의 모든 점에서 f 와 ε 보다 덜 떨어진 다항함수 p 가 있다. 복소수값 연속함수는 다항함수 두 개 p₁ + p₂ i 로 어림된다. 거꾸로 모든 ε 에 그런 다항함수가 있는 함수는 연속이다. 증명은 [a, b] 를 [0, π] 로 옮기고 짝으로 늘인 함수를 삼각다항식으로 어림한 뒤, 각 exp 를 지수급수의 유한 부분으로 바꾼다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, triangle-inequality, power-of-a-real-number, interval, real-valued-function, continuous-function, continuous-on-closed-interval-is-bounded, continuity-of-sum-and-product, geometric-sequence-limit, geometric-series, series-indexed-from-zero, factorial-from-zero, exponential-power-series, polynomial-function, odd-dimension-has-real-eigenvalue, continuous-map, metric-space-examples, continuity-agrees-with-analysis, uniform-convergence, complex-number, complex-field, modulus-of-complex-number, power-of-a-complex-number, complex-finite-sum, complex-plane-as-metric-space, continuity-of-complex-operations, complex-polynomial-function, complex-exponential-function, addition-law-of-complex-exponential, uniform-convergence-and-complex-valued-integrals, symmetric-finite-sum, trigonometric-polynomial, density-of-trigonometric-polynomials]
sources:
  - ref: lebl-basic-analysis-2
    loc: "11.7절 The Stone–Weierstrass theorem, 11.7.1소절 Weierstrass approximation, Theorem 11.7.1 과 그 증명 (pp.179–182), Remark 11.7.3 뒤의 Warning 문단과 그다음 문단 (pp.182–183), Corollary 11.7.4 (p.183); 11.7.3소절 Exercises, Exercise 11.7.2, Exercise 11.7.3 (p.189), Exercise 11.7.8 (p.190)"
    checked: original
    note: "Theorem 11.7.1(Weierstrass approximation theorem)은 연속함수 f : [a, b] → ℂ 로 [a, b] 위에서 고르게 수렴하는 다항식의 열이 있고, f 가 실숫값이면 실계수로 잡을 수 있다고 진술한다(p.179). 이 항목의 (1)은 실숫값의 경우, (2)는 복소수값의 경우이고, 출처의 '열이 있다' 꼴 대신 '모든 ε 에 대하여 다항함수가 있다' 꼴로 진술한다. 출처의 증명(pp.179–182)은 f 에서 일차함수를 빼고 정의역을 옮겨 g(0) = g(1) = 0 인 [0, 1] 위의 함수 g 를 만들고, q_n(x) = c_n(1 − x²)ⁿ 과의 합성곱으로 다항식 p_n 을 식으로 정하고, 각주(p.181)에서 p_n 의 계수가 n 에 따라 바뀐다고 적는다. 이 항목은 [a, b] 를 [0, π] 로 옮겨 짝으로 늘인 함수에 삼각다항식의 조밀성 항목의 (2)를 쓰고, 각 exp 를 지수급수의 유한 부분으로 바꾸어 증명한다. 그 (2)는 출처의 Exercise 11.7.8(p.190)의 진술이다. 출처는 Corollary 11.7.2 와 Remark 11.7.3 뒤의 Warning 문단과 그다음 문단(pp.182–183)에서, 연속함수가 다항식으로 고르게 어림된다고 해서 멱급수와 같다는 뜻은 아니며 바이어슈트라스 정리의 다항식은 한 멱급수의 부분합이 아니고 다항식마다 계수가 완전히 다를 수 있다고 적는다. 예 '$[0, 1]$ 위의 $1/(1 + x)$와 등비급수의 부분합' 은 이것과 같은 점을 보인다. Exercise 11.7.2(p.189)는 ℝ 위에서는 e^t 를 다항식으로 고르게 어림할 수 없음을 보이라고 한다. 반례 '열린 끝이 있는 구간 위의 $1/x$' 는 닫힌구간이 아닌 정의역에서 결론이 깨지는 다른 예이다. Exercise 11.7.3(p.189)은 차수가 d 이하인 다항식의 고른 극한은 차수가 d 이하인 다항식이므로 다항식이 아닌 함수를 어림하려면 차수가 커져야 한다고 결론짓게 한다. 확인 질문 '모든 $\\varepsilon$에 같은 $p$가 맞으면 $f$는 어떤 함수인가?' 는 같은 쪽의 물음을 차수 대신 '하나의 p' 로 묻는다. Corollary 11.7.4(p.183)는 [−a, a] 위의 |x| 를 다항식으로 어림한다."
  - ref: lebl-basic-analysis
    loc: "2.5절 Series, 2.5.1소절 Definition, Proposition 2.5.5 와 그 뒤의 문단 (pp.88–89); 2.6절 More on series, 2.6.5소절 Power series (p.109); 3.3절 Extreme and intermediate value theorems, 3.3.1소절 Min-max or extreme value theorem, Example 3.3.5 (p.132); 6.2절 Interchange of limits, 6.2.1소절 Continuity of the limit, Theorem 6.2.2 (p.235); 4.3절 Taylor’s theorem, 4.3.2소절 Taylor’s theorem, Figure 4.9 앞의 문단 (p.173)"
    checked: original
    note: "Theorem 6.2.2(p.235)는 S ⊂ ℝ 위의 연속함수의 열이 f 로 고르게 수렴하면 f 가 연속이라고 진술하고 수열로 증명한다. 이 항목의 (3)은 그 열 대신 '모든 ε 에 대하여 다항함수가 있다' 는 가정을 두고 ε/3 으로 직접 증명한다. Proposition 2.5.5(p.88)는 −1 < r < 1 에서 등비급수의 합이 1/(1 − r) 이라고 진술하고, 그 뒤의 문단(p.89)은 증명을 연습문제로 남기며 부분합의 식 (1 − r^k)/(1 − r) 에서 극한을 잡는 길만 적는다. 예 '$[0, 1]$ 위의 $1/(1 + x)$와 등비급수의 부분합' 은 r = −x 인 그 부분합을 쓴다. 2.6.5소절(p.109)은 (−1, 1) 에서 1/(1 − x) = Σ xⁿ 이고 |x| > 1 이면 1/(1 − x) 가 정의되어 있어도 급수가 발산한다고 적고, 4.3.2소절(p.173)은 x/(1 − x) 의 테일러 다항식이 등비급수의 부분합이라 x < −1 에서는 차수가 오를수록 어림이 나빠진다고 적는다. 그 예가 x = 1 에서 부분합으로 어림하지 못하는 것과 같은 발상이다. Example 3.3.5(p.132)는 (0, 1) 위의 1/x 가 연속이지만 (0, 1) 이 닫혀 있지 않아 최댓값도 최솟값도 없고 0 근처에서 값이 유계가 아니라고 적는다. 반례 '열린 끝이 있는 구간 위의 $1/x$' 는 같은 함수를 (0, 1] 위에 두고 같은 유계가 아님을 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토. 출처와 다른 증명(짝으로 접기, 삼각다항식의 조밀성, 지수급수 자르기)을 지휘자가 통독했다."
added: 2026-12-03
---

:::statement
실수의 순서와 절댓값은 [[order-properties-of-reals]], [[absolute-value]], [[triangle-inequality|삼각부등식]]의 것이고, 닫힌구간 $[a, b]$는 [[interval]], 실함수의 연속과 연속함수는 [[continuous-function|연속함수]]의 것이다. $t^k$, 다항함수와 그 값은 [[polynomial-function|다항함수]]의 것이다. 복소수, 함수 $\iota$, $a + bi$ 꼴과 실수를 복소수 자리에 쓰는 약속은 [[complex-number]]와 [[complex-field]], 절댓값은 [[modulus-of-complex-number]]의 것이다. $[a, b]$에는 $\mathbb{R}$의 보통 거리를 제한한 거리를, $\mathbb{C}$에는 [[complex-plane-as-metric-space|복소평면의 거리]]를 주고, 복소수값 함수의 연속은 [[continuous-map|위상공간 사이의 연속함수]]의 것이다. 아래에서 $a < b$인 실수 $a$, $b$를 고정한다.

1. (**바이어슈트라스 근사 정리**) $f : [a, b] \to \mathbb{R}$가 연속함수이면, 모든 양의 실수 $\varepsilon$에 대하여 다항함수 $p : \mathbb{R} \to \mathbb{R}$가 있어 $[a, b]$의 모든 $x$에서
   $$
   |f(x) - p(x)| < \varepsilon
   $$
   이다.
2. (복소수값 함수) $f : [a, b] \to \mathbb{C}$가 연속이면, 모든 양의 실수 $\varepsilon$에 대하여 다항함수 $p_1$, $p_2 : \mathbb{R} \to \mathbb{R}$가 있어 $[a, b]$의 모든 $x$에서
   $$
   \bigl|f(x) - \bigl(p_1(x) + p_2(x)\,i\bigr)\bigr| < \varepsilon
   $$
   이다.
3. (연속은 빠질 수 없다) $f : [a, b] \to \mathbb{R}$가 함수이고, 모든 양의 실수 $\varepsilon$에 대하여 $[a, b]$의 모든 $x$에서 $|f(x) - p(x)| < \varepsilon$인 다항함수 $p$가 있으면 $f$는 연속함수이다. 따라서 연속이 아닌 $f : [a, b] \to \mathbb{R}$에는 (1)의 결론이 성립하지 않는다.
:::

:::english
The order and absolute value of real numbers are those of the entries on order properties of the reals, absolute value and the triangle inequality; the closed interval $[a, b]$ is that of the entry on intervals, and continuity of real functions and continuous functions are those of the entry on continuous functions. $t^k$, polynomial functions and their values are those of the entry on polynomial functions. Complex numbers, the function $\iota$, the form $a + bi$ and the convention for writing real numbers in place of complex numbers are those of the entries on complex numbers and on the complex field, and absolute values are those of the entry on the modulus of a complex number. We give $[a, b]$ the restriction of the usual metric of $\mathbb{R}$ and $\mathbb{C}$ the metric of the complex plane, and continuity of complex-valued functions is that of the entry on continuous maps between topological spaces. Below, $a < b$ are fixed real numbers.

1. (**Weierstrass approximation theorem**) If $f : [a, b] \to \mathbb{R}$ is a continuous function, then for every positive real number $\varepsilon$ there is a polynomial function $p : \mathbb{R} \to \mathbb{R}$ such that for every $x$ in $[a, b]$,
   $$
   |f(x) - p(x)| < \varepsilon.
   $$
2. (Complex-valued functions) If $f : [a, b] \to \mathbb{C}$ is continuous, then for every positive real number $\varepsilon$ there are polynomial functions $p_1$, $p_2 : \mathbb{R} \to \mathbb{R}$ such that for every $x$ in $[a, b]$,
   $$
   \bigl|f(x) - \bigl(p_1(x) + p_2(x)\,i\bigr)\bigr| < \varepsilon.
   $$
3. (Continuity cannot be dropped) If $f : [a, b] \to \mathbb{R}$ is a function and for every positive real number $\varepsilon$ there is a polynomial function $p$ with $|f(x) - p(x)| < \varepsilon$ for every $x$ in $[a, b]$, then $f$ is a continuous function. Hence the conclusion of (1) fails for every $f : [a, b] \to \mathbb{R}$ that is not continuous.
:::

## 직관

다항함수는 덧셈과 곱셈만으로 값을 구할 수 있는 가장 단순한 함수입니다. (1)은 닫힌구간 위의 연속함수라면 아무리 꺾여 있어도 다항함수로 원하는 만큼 고르게 가까이 다가갈 수 있다는 것입니다. 다가가는 다항함수는 $\varepsilon$마다 달라도 됩니다. 한 멱급수의 부분합처럼 앞의 계수를 그대로 두고 항을 덧붙여 가는 꼴로 잡을 수 있어야 하는 것은 아닙니다.

증명은 이 강의의 앞 단원들을 이어 씁니다. 먼저 $[a, b]$를 늘이고 옮겨 $[0, \pi]$에 놓고, $0$에 대해 거울처럼 접어 $[-\pi, \pi]$ 위의 함수로 만듭니다. 이렇게 접으면 두 끝 $\pm\pi$에서 값이 같아지므로 [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (2)가 쓰여 삼각다항식 $\sum c_n \exp(ins)$로 어림됩니다. 남은 것은 각 $\exp$를 다항함수로 바꾸는 일입니다. 지수급수 $\sum z^k/k!$은 절댓값이 $R$ 이하인 복소수 전체에서 한꺼번에 고르게 수렴하므로, 항이 유한 개인 삼각다항식에 쓰이는 지수들을 하나의 $K$에서 모두 자를 수 있습니다.

연속이라는 가정은 접은 함수가 연속이어야 조밀성 정리를 쓸 수 있다는 데서 쓰이고, 닫힌구간이라는 것은 끝값 $f(a)$, $f(b)$가 있어 $[0, \pi]$ 전체에서 접은 함수가 정해진다는 데서 쓰입니다. (3)은 거꾸로 다항함수가 연속이므로 그것으로 고르게 어림되는 함수도 연속이라는 것입니다.

## 증명

:::idea
(1): $u(s) = f(a + |s|/\alpha)$로 $[-\pi, \pi]$ 위의 짝인 연속함수를 만들고 조밀성 정리의 (2)를 $\varepsilon/2$로 쓴다. $s = \alpha x + \beta$를 넣어 $\exp(ins) = \exp(in\beta)\exp(in\alpha x)$로 나누고, 지수급수가 $|z| \le R$에서 고르게 수렴한다는 것으로 하나의 $K$를 잡아 자른다. 자른 합의 실수부가 다항함수이다. (2)는 실수부와 허수부에 (1)을 쓴다. (3)은 다항함수의 연속과 $\varepsilon/3$ 논법이다.
:::

:::hint
(1)에서 $\exp(z)$를 자르는 곳은 $n$마다 다르지만, $|n| \le M$과 $x \in [a, b]$에서 모든 지수가 절댓값 $R$ 이하인 한 집합에 들어간다는 데서 $K$ 하나로 충분합니다. 복소 M 판정법을 그 집합 위에서 쓰세요.
:::

:::proof
**1의 증명.** $\varepsilon$을 양의 실수라 하자. $a < b$이므로 $\alpha = \pi/(b - a)$는 양의 실수이다. $\beta = -\alpha a$로 둔다.

*접은 함수.* $s \in [-\pi, \pi]$이면 [[absolute-value]]의 (2)와 (7)에 의해 $0 \le |s| \le \pi$이므로 $0 \le |s|/\alpha \le \pi/\alpha = b - a$이고, $a + |s|/\alpha \in [a, b]$이다. 그래서 $s$에서의 값이 $u(s) = f(a + |s|/\alpha)$인 함수 $u : [-\pi, \pi] \to \mathbb{R}$와 $g = \iota \circ u : [-\pi, \pi] \to \mathbb{C}$가 정해진다. $[-\pi, \pi]$에는 $\mathbb{R}$의 보통 거리를 제한한 거리([[metric-space-examples]]의 (1)과 (3))를 준다.

$g$가 연속임을 보인다. $s_0 \in [-\pi, \pi]$와 양의 실수 $\eta$가 주어졌다고 하자. $x_0 = a + |s_0|/\alpha$로 두면 $f$는 $x_0$에서 연속이므로([[continuous-function|연속함수]]) 양의 실수 $\delta$가 있어 $x \in [a, b]$이고 $|x - x_0| < \delta$이면 $|f(x) - f(x_0)| < \eta$이다. $s \in [-\pi, \pi]$이고 $|s - s_0| < \alpha\delta$이면 [[triangle-inequality|삼각부등식]]의 (2)에 의해
$$
\begin{aligned}
&\Bigl|\Bigl(a + \frac{|s|}{\alpha}\Bigr) - x_0\Bigr| = \frac{\bigl||s| - |s_0|\bigr|}{\alpha} \\
&\quad \le \frac{|s - s_0|}{\alpha} < \delta
\end{aligned}
$$
이므로 $|u(s) - u(s_0)| < \eta$이다. [[complex-field]]의 (2)의 (i)과 [[modulus-of-complex-number]]의 (5)에 의해 $|g(s) - g(s_0)| = |\iota(u(s) - u(s_0))| = |u(s) - u(s_0)| < \eta$이다. [[continuity-of-complex-operations|복소수 연산의 연속]]의 (6)의 (i)에 의해 $g$는 $s_0$에서 연속이고, $s_0$은 아무것이었으므로 $g$는 연속이다. 또 $|-\pi| = |\pi| = \pi$이므로 $u(-\pi) = f(b) = u(\pi)$이고 $g(-\pi) = g(\pi)$이다.

*삼각다항식.* [[density-of-trigonometric-polynomials|삼각다항식의 조밀성]]의 (2)를 $g$와 $\varepsilon/2$에 쓰면 $0$ 이상인 정수 $M$과 복소수 $c_{-M}, \dots, c_M$이 있어, $P(s) = \sum_{n=-M}^{M} c_n \exp(ins)$로 두면 $[-\pi, \pi]$의 모든 $s$에서 $|g(s) - P(s)| < \varepsilon/2$이다. $x \in [a, b]$이면 $s = \alpha x + \beta = \alpha(x - a)$는 $0 \le s \le \pi$를 만족하므로 [[absolute-value]]의 (1)에 의해 $|s| = s$이고 $a + s/\alpha = x$, 곧 $u(s) = f(x)$이다. [[complex-field]]의 (1)과 (2)의 (ii)에 의해 $\operatorname{Re}\bigl(\iota(f(x)) - P(s)\bigr) = f(x) - \operatorname{Re} P(s)$이므로, [[modulus-of-complex-number]]의 (6)에 의해 $[a, b]$의 모든 $x$에서
$$
|f(x) - \operatorname{Re} P(\alpha x + \beta)| < \frac{\varepsilon}{2}
$$
이다. 이 부등식은 아래의 *합치기*에서 쓴다.

*지수를 나누기.* $-M \le n \le M$인 정수 $n$과 실수 $x$에 대하여 $w_n = c_n\exp(in\beta)$, $z_n(x) = i\,\iota(n\alpha x)$로 둔다. 체 $\mathbb{C}$의 계산과 $\iota$가 환 준동형이라는 것([[complex-field]]의 (2))에 의해 $in(\alpha x + \beta) = in\beta + z_n(x)$이므로, [[addition-law-of-complex-exponential|복소 지수함수의 덧셈 법칙]]의 (1)에 의해 $c_n\exp\bigl(in(\alpha x + \beta)\bigr) = w_n \exp(z_n(x))$이고 $P(\alpha x + \beta) = \sum_{n=-M}^{M} w_n\exp(z_n(x))$이다. 그 (5)와 [[modulus-of-complex-number]]의 (3)에 의해 $|w_n| = |c_n|$이다.

*하나의 $K$.* $\rho = |a| + |b|$, $R = M\alpha\rho$로 두면 $0 \le R$이다. $x \in [a, b]$이면 $0 \le x$일 때 $|x| = x \le b \le |b| \le \rho$이고 $x < 0$일 때 $|x| = -x \le -a \le |a| \le \rho$이다([[absolute-value]]의 (1), (2), (6)). 따라서 $|n| \le M$이고 $x \in [a, b]$이면 [[modulus-of-complex-number]]의 (3), (5)와 $|i| = 1$, [[absolute-value]]의 (4)에 의해
$$
|z_n(x)| = |n|\,\alpha\,|x| \le M\alpha\rho = R
$$
이다. $D = \{z \in \mathbb{C} : |z| \le R\}$로 두자. $0$ 이상인 정수 $k$에 대하여 $D$에서 $\mathbb{C}$로의 사상 $f_k$를 $f_k(z) = z^k/k!$로, 실수 $M_k = R^k/k!$로 정한다($k!$은 [[factorial-from-zero]]의 것). [[power-of-a-complex-number]]의 (4), [[modulus-of-complex-number]]의 (3), (4), (5)와 [[power-of-a-real-number]]의 (6)의 (ii)에 의해 $z \in D$이면 $|f_k(z)| = |z|^k/k! \le R^k/k! = M_k$이고, [[exponential-power-series|지수함수의 멱급수]]의 (1)을 $x = R$에 쓰면 $(M_k)_{k \ge 0}$의 급수는 수렴한다. [[uniform-convergence-and-complex-valued-integrals|고른 수렴과 복소수값 함수의 적분]]의 (3)의 (iv)에 의해 $(f_k)_{k \ge 0}$의 함수항 급수는 합 사상으로 $D$ 위에서 고르게 수렴하고, [[complex-exponential-function|복소 지수함수]]의 정의에 의해 그 합 사상의 $z$에서의 값은 $\exp(z)$이다.

$L = \sum_{n=-M}^{M} |c_n|$로 두면 [[symmetric-finite-sum|양쪽 유한 합]]의 (4)의 (i)에 의해 $0 \le L$이고, $\eta = \varepsilon/\bigl(2(L + 1)\bigr)$은 양의 실수이다. 그 부분합 사상의 열의 $j$번째 항은 $z$에서의 값이 $\sum_{k=0}^{j-1} z^k/k!$인 사상이다(그 항목의 0부터의 부분합 사상). [[uniform-convergence|고른 수렴]]의 정의를 $\eta$에 쓰면($\mathbb{C}$의 거리는 $|z - w|$) 자연수 $J$가 있어 $j \ge J$인 모든 자연수 $j$와 $D$의 모든 $z$에서 그 $j$번째 항의 값과 $\exp(z)$의 차의 절댓값이 $\eta$보다 작다. $j = J$로 두고 $K = J - 1$이라 하면 $0 \le K$이고, $D$의 모든 $z$에서
$$
\Bigl|\exp(z) - \sum_{k=0}^{K} \frac{z^k}{k!}\Bigr| < \eta
$$
이다. 이 부등식을 *자르기의 어림*이라 부른다.

*다항함수.* $0 \le k \le K$에서
$$
B_k = \frac{1}{k!}\sum_{n=-M}^{M} w_n \bigl(i\,\iota(n\alpha)\bigr)^k
$$
로 두고 $A_k = \operatorname{Re} B_k$라 하자. $A_0, \dots, A_K$는 $0$부터 번호가 붙은 실수의 열이므로 $p = A_0 t^0 + \cdots + A_K t^K$는 [[polynomial-function|다항함수]]이다. 실수 $x$에서 $z_n(x) = i\,\iota(n\alpha)\,\iota(x)$이므로 [[power-of-a-complex-number]]의 (3)의 (i)과 (5)에 의해 $z_n(x)^k = \bigl(i\,\iota(n\alpha)\bigr)^k\iota(x^k)$이다. 그래서
$$
E(x) = \sum_{n=-M}^{M} w_n \sum_{k=0}^{K} \frac{z_n(x)^k}{k!}
$$
로 두면, [[complex-finite-sum]]의 (4)와 (8)로 $w_n$을 안으로 넣고, [[symmetric-finite-sum|양쪽 유한 합]]의 (10)의 (i)로 두 합의 순서를 바꾸고, 그 (3)으로 $\iota(x^k)$를 밖으로 내면 $E(x) = \sum_{k=0}^{K} B_k\,\iota(x^k)$이다. [[complex-finite-sum]]의 (1)과 (8), [[complex-field]]의 (2)의 (ii)에 의해
$$
\operatorname{Re} E(x) = \sum_{k=0}^{K} A_k x^k
$$
이고, [[complex-polynomial-function|복소 다항함수]]의 (7)의 (i)에 의해 이것은 $p(x)$이다.

*합치기.* $x \in [a, b]$라 하자. [[symmetric-finite-sum|양쪽 유한 합]]의 (3)과 [[complex-finite-sum]]의 (4), (8)에 의해
$$
\begin{aligned}
&P(\alpha x + \beta) - E(x) \\
&\quad = \sum_{n=-M}^{M} w_n \Bigl(\exp(z_n(x)) \\
&\qquad - \sum_{k=0}^{K} \frac{z_n(x)^k}{k!}\Bigr)
\end{aligned}
$$
이다. $z_n(x) \in D$이므로 [[symmetric-finite-sum|양쪽 유한 합]]의 (4)의 (iii)과 (i), [[modulus-of-complex-number]]의 (3), 자르기의 어림, 양쪽 유한 합의 (3)에 의해 이 절댓값은 $\sum_{n=-M}^{M} |c_n|\,\eta = L\eta$ 이하이고, $L < L + 1$이므로 $L\eta < \varepsilon/2$이다. [[complex-field]]의 (1)에 의해 $\operatorname{Re}\bigl(P(\alpha x + \beta) - E(x)\bigr) = \operatorname{Re} P(\alpha x + \beta) - p(x)$이므로, [[modulus-of-complex-number]]의 (6)에 의해
$$
\begin{aligned}
&|\operatorname{Re} P(\alpha x + \beta) - p(x)| \\
&\quad \le |P(\alpha x + \beta) - E(x)| < \frac{\varepsilon}{2}
\end{aligned}
$$
이다. *삼각다항식*에서 얻은 부등식과 [[triangle-inequality|삼각부등식]]의 (4)에 의해 $|f(x) - p(x)| < \varepsilon/2 + \varepsilon/2 = \varepsilon$이다.

**2의 증명.** [[continuity-of-complex-operations|복소수 연산의 연속]]의 (1)에 의해 $\operatorname{Re} f$, $\operatorname{Im} f : [a, b] \to \mathbb{R}$는 연속이고, [[continuity-agrees-with-analysis]]의 (3)에 의해 해석학 입문의 뜻으로도 연속함수이다. (1)을 $\varepsilon/2$로 두 번 써서 $[a, b]$의 모든 $x$에서 $|\operatorname{Re} f(x) - p_1(x)| < \varepsilon/2$, $|\operatorname{Im} f(x) - p_2(x)| < \varepsilon/2$인 다항함수 $p_1$, $p_2$를 얻는다. $z = f(x) - (p_1(x) + p_2(x)\,i)$로 두면 [[complex-field]]의 (1)과 (4)에 의해 $\operatorname{Re} z = \operatorname{Re} f(x) - p_1(x)$, $\operatorname{Im} z = \operatorname{Im} f(x) - p_2(x)$이고, [[modulus-of-complex-number]]의 (6)에 의해 $|z| \le |\operatorname{Re} z| + |\operatorname{Im} z| < \varepsilon$이다.

**3의 증명.** $c \in [a, b]$와 양의 실수 $\varepsilon$이 주어졌다고 하자. 가정을 $\varepsilon/3$에 써서 $[a, b]$의 모든 $x$에서 $|f(x) - p(x)| < \varepsilon/3$인 다항함수 $p$를 잡는다. [[odd-dimension-has-real-eigenvalue]]의 (1)에 의해 $p$는 연속함수이므로 양의 실수 $\delta$가 있어 $|x - c| < \delta$인 모든 실수 $x$에서 $|p(x) - p(c)| < \varepsilon/3$이다. $x \in [a, b]$이고 $|x - c| < \delta$이면 [[triangle-inequality|삼각부등식]]의 (4)를 두 번 써서
$$
\begin{aligned}
&|f(x) - f(c)| \le |f(x) - p(x)| \\
&\quad + |p(x) - p(c)| + |p(c) - f(c)| \\
&\quad < \varepsilon
\end{aligned}
$$
이다. 따라서 $f$는 $c$에서 연속이고, $c$는 아무것이었으므로 $f$는 연속함수이다. 둘째 문장은 첫째 문장의 대우이다.
:::

## 예시와 반례

:::example[$[0, 1]$ 위의 $1/(1 + x)$와 등비급수의 부분합]
$f(x) = 1/(1 + x)$로 둔 $f : [0, 1] \to \mathbb{R}$는 연속이므로 (1)이 쓰입니다. 자연수 $m$에 대하여 [[geometric-series|등비급수]]의 (1)을 $a = 1$, $r = -x$에 쓰면 $r \ne 1$이므로 첫째 항이 $1$이고 공비가 $-x$인 등비급수의 $m$번째 부분합은
$$
\begin{aligned}
s_m(x) &= \frac{1 - (-x)^m}{1 + x}, \\
f(x) - s_m(x) &= \frac{(-x)^m}{1 + x}
\end{aligned}
$$
입니다. 부분합은 [[series-indexed-from-zero]]의 약속으로 $s_m(x) = \sum_{k=0}^{m-1} (-x)^k$이고, [[power-of-a-real-number]]의 (2)의 (iii)에 의해 $(-x)^k = (-1)^k x^k$이므로 이것은 다항함수 $(-1)^0 t^0 + \cdots + (-1)^{m-1} t^{m-1}$의 $x$에서의 값입니다([[complex-polynomial-function|복소 다항함수]]의 (7)의 (i)).

$0 \le x \le 1/2$이면 $1 \le 1 + x$이고 [[power-of-a-real-number]]의 (4)와 (6)의 (ii)에 의해 $|f(x) - s_m(x)| = x^m/(1 + x) \le x^m \le (1/2)^m$이므로, [[geometric-sequence-limit|등비수열의 극한]]에 의해 $(1/2)^m$은 $0$으로 수렴하므로 $(1/2)^m < \varepsilon$인 $m$을 잡으면 $[0, 1/2]$ 위에서는 부분합 하나로 $\varepsilon$을 맞출 수 있습니다. 그러나 $x = 1$에서는 위의 식과 [[power-of-a-real-number]]의 (5)에 의해 $s_m(1) = (1 - (-1)^m)/2$가 $m$이 짝수이면 $0$, 홀수이면 $1$이라 모든 $m$에서 $|f(1) - s_m(1)| = 1/2$이므로, $[0, 1]$ 위에서 $\varepsilon = 1/2$을 맞추는 부분합은 없습니다. 그래도 (1)이 말하는 다항함수는 있습니다. $x \in [0, 1]$이면 $1 \le 1 + x \le 2$이므로 $1/2 \le f(x) \le 1$이고, 값이 $3/4$인 상수함수 $p = \frac{3}{4}t^0$에 대하여 [[absolute-value]]의 (7)에 의해 $|f(x) - p(x)| \le 1/4 < 1/2$입니다. (1)의 다항함수는 한 급수의 부분합으로 고를 필요가 없습니다.
:::

:::counterexample[열린 끝이 있는 구간 위의 $1/x$]
$f(x) = 1/x$로 둔 $f : (0, 1] \to \mathbb{R}$는 [[continuity-of-sum-and-product|연속함수의 합과 곱]]의 (3)에 의해 연속이지만, $(0, 1]$의 모든 $x$에서 $|f(x) - p(x)| < 1$인 다항함수 $p$는 없습니다. 그런 $p$가 있다고 하면, [[odd-dimension-has-real-eigenvalue]]의 (1)에 의해 $p$는 $[0, 1]$에서 연속이므로 [[continuous-on-closed-interval-is-bounded|닫힌구간에서 연속인 함수는 유계]]의 (2)에 의해 $[0, 1]$의 모든 $x$에서 $|p(x)| \le B$인 실수 $B$가 있고, $0 \le |p(0)| \le B$입니다. $x = 1/(B + 2)$는 $(0, 1/2]$에 있으므로 [[triangle-inequality|삼각부등식]]의 (1)에 의해
$$
\begin{aligned}
B + 2 &= f(x) \\
&\le |f(x) - p(x)| + |p(x)| \\
&< 1 + B
\end{aligned}
$$
가 되어 모순입니다. 정의역이 닫힌구간이 아니어서 (1)을 쓸 수 없고, 실제로 결론도 성립하지 않습니다.
:::

## 확인 질문

:::check[모든 $\varepsilon$에 같은 $p$가 맞으면 $f$는 어떤 함수인가?]
하나의 다항함수 $p$가 모든 양의 실수 $\varepsilon$에 대하여 $[a, b]$의 모든 $x$에서 $|f(x) - p(x)| < \varepsilon$을 만족한다고 합시다. 어떤 $x$에서 $|f(x) - p(x)|$가 양수라면 $\varepsilon = |f(x) - p(x)|$에서 $|f(x) - p(x)| < |f(x) - p(x)|$가 되어 모순이므로, 모든 $x \in [a, b]$에서 $f(x) = p(x)$입니다. 곧 $f$는 $[a, b]$에서 다항함수와 값이 같은 함수입니다. 그렇지 않은 연속함수에서는 (1)의 $p$가 $\varepsilon$에 따라 달라져야 합니다.
:::

:::check[$x < 0$이면 $0$, $x \ge 0$이면 $1$인 $[-1, 1]$ 위의 함수에 (1)의 결론이 성립하는가?]
성립하지 않습니다. 이 함수 $f$는 $0$에서 연속이 아닙니다. $\varepsilon = 1/2$에 대하여 어떤 양의 실수 $\delta$를 잡아도 $x = -\min\{\delta, 1\}/2$는 $[-1, 1]$에 있고 $|x - 0| < \delta$인데 $|f(x) - f(0)| = 1$입니다. 그래서 (3)에 의해 모든 $\varepsilon$에 맞는 다항함수가 있을 수는 없습니다. 실제로 $\varepsilon = 1/3$에서 이미 깨집니다. $[-1, 1]$에서 $|f - p| < 1/3$인 다항함수 $p$가 있다면, $p$가 $0$에서 연속이므로 $0$에 충분히 가까운 음수 $x$에서 $|p(x) - p(0)| < 1/3$이고, 삼각부등식으로 $1 = |f(x) - f(0)| < 1/3 + 1/3 + 1/3 = 1$이 되어 모순입니다.
:::
