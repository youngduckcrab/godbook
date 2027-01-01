---
title: 확정 특이점을 갖는 방정식
title_en: Equations with a Regular Singular Point
aliases: [확정 특이점, 정칙 특이점, 보통점, 결정방정식, 결정다항식, regular singular point, ordinary point, indicial equation, indicial polynomial]
kind: definition
field: ordinary-differential-equations
msc: ["34A30", "34A25"]
level: undergrad
summary: "0 을 중심으로 하는 실멱급수 p, q 에 대하여 x²y″ + xp(x)y′ + q(x)y = 0 꼴의 방정식을 x > 0 에서 다룬다. 보통점, 확정 특이점, 결정방정식 ρ(ρ − 1) + p₀ρ + q₀ = 0 을 정의하고, 해 공간이 2차원이라는 것, 결정방정식의 두 실근의 관계, p, q 가 상수인 오일러 방정식의 해(복소수 근이면 x^μ cos(ω ln x), x^μ sin(ω ln x)), 중심을 다른 점으로 옮기는 변수 바꿈을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, archimedean-property, absolute-value, interval, real-valued-function, continuous-function, continuity-of-sum-and-product, limit-of-sequence, one-sided-limit, function-diverges-to-infinity, limits-of-exponential-logarithm-and-powers, derivative, derivative-rules, chain-rule, higher-derivative, exponential-function, natural-logarithm, real-power, square-root-exists, cosine-and-sine, series-indexed-from-zero, cauchy-product, power-series, power-series-comparison-lemma, radius-of-convergence, algebra-of-power-series, derivatives-of-power-series, power-series-converges-uniformly, uniqueness-of-power-series-coefficients, mathematical-induction, linear-independence, basis, isomorphism, linear-equation-of-order-n, solution-space-of-order-n-equation, order-n-linear-equation-examples, general-solution-of-constant-coefficient-equation]
sources:
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절 The Frobenius method for second-order equations, 오일러 방정식의 예와 식 (4.22)–(4.27) (pp.116–117), 식 (4.30) (p.117), 식 (4.36)–(4.38) (p.118)"
    checked: original
    note: "출처는 복소 평면에서 u″ + p(z)u′ + q(z)u = 0 을 다루고 (4.30)에서 zp(z), z²q(z) 가 멱급수라고 둔다. 이 항목의 p, q 는 출처의 zp(z), z²q(z) 이고, 이 항목은 x > 0 인 실수에서만 다룬다. 결정다항식은 (4.36)의 왼쪽이고, (4)의 인수분해는 (4.38)에 해당한다. 오일러 방정식을 ζ = log(z) 로 바꾸어 상수계수 방정식 (4.24)로 만드는 것은 (5)의 (iii)의 증명에서 쓴 것과 같다. 출처의 해 z^{α₁}, z^{α₂} 는 복소수 지수의 거듭제곱이고, (5)의 (iii)은 이것을 실함수로 쓴 것이다."
  - ref: trench-differential-equations-bvp
    loc: "Regular Singular Points: Euler Equations 절, Definition 7.4.1, Definition 7.4.2, Theorem 7.4.3과 그 증명, Example 7.4.3, 연습문제 7.4.22, 7.4.23, 이 판의 book/chapters/07/7.4.tex:23–39, 66–71, 87–95, 175–227, 366–400"
    checked: original
    note: "출처의 Definition 7.4.1 은 계수가 공통인수 없는 다항식 P₀, P₁, P₂ 이고 P₀(x₀) = 0 일 때, (x − x₀)²A(x)y″ + (x − x₀)B(x)y′ + C(x)y = 0, A(x₀) ≠ 0 꼴로 쓸 수 있으면 x₀ 을 regular singular point 라 한다. 이 항목은 A 로 나눈 꼴에서 B/A, C/A 대신 수렴하는 멱급수 p, q 를 둔다. (5)는 Theorem 7.4.3 에서 a = 1 로 둔 것이고, (iii)의 증명은 출처처럼 x = e^t 로 상수계수 방정식을 얻는다. 출처의 indicial polynomial 을 이 항목은 결정다항식이라 부른다. 반례 '$y$의 계수가 $x^{-4}$만큼 커지는 방정식'은 Example 7.4.3 의 x³y″ + xy′ + y = 0 처럼 확정 특이점이 아닌 점을 보이는 것이고, (6)의 중심 옮기기는 연습문제 7.4.22 와 7.4.23 이 t = x − x₀ 으로 묻는 것이다."
  - ref: lebl-diffyqs
    loc: "7.3.2소절 The method of Frobenius, 확정 특이점의 정의와 Example 7.3.3 (p.345); 7.3.1소절, indicial equation (p.344)"
    checked: original
    note: "쪽수는 2026년 12월 11일의 6.12판 PDF 로 확인했다. 출처는 P(x₀) = 0 인 점 x₀ 에서 (x − x₀)Q(x)/P(x) 와 (x − x₀)²R(x)/P(x) 의 극한이 있으면 regular singular point 라 한다. 이 항목은 극한 대신 두 함수가 멱급수로 주어진다는 것을 가정한다. 출처(p.345)는 x₀ ≠ 0 이면 해의 x 를 모두 x − x₀ 으로 바꾸면 된다고 적고, (6)이 이것을 x₀ 의 왼쪽까지 포함해 적은 것이다. Example 7.3.3 의 뒷부분은 계수를 조금 바꾸면 확정 특이점이 아니게 되는 방정식이다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 설명 글의 일반 문장 넷(새 계수의 크기, b_N 의 선택, 로그가 나오는 경우, 반례 제목)과 반례의 계산을 고쳤다. 지휘자가 진술·증명과 예시의 계산을 확인했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
구간은 [[interval]]의 것이고, $\mathbb{R}_{>0}$과 $\ln$은 [[natural-logarithm]]의 것이다. 양수의 실수 거듭제곱 $x^t$은 [[real-power]]의 것이며, 제곱근은 [[square-root-exists]]의 것이다. 0부터 번호가 붙은 수열과 급수는 [[series-indexed-from-zero]], 코시 곱은 [[cauchy-product]], 멱급수와 그 수렴은 [[power-series]]의 것이다. 오른쪽에서 수렴한다는 것은 [[one-sided-limit]]의 것이고, $0^+$에서 $\infty$로 발산한다는 것은 [[function-diverges-to-infinity]]의 것이다. $n$번 미분가능과 $f''$은 [[higher-derivative]]의 것이고, 2계 동차 선형 방정식과 그 해는 [[linear-equation-of-order-n]], 해 공간은 [[solution-space-of-order-n-equation]]의 것이다.

**구간 $J$와 $J$의 계수열.** $J$는 $R > 0$인 실수 $R$에 대한 열린구간 $(0, R)$이거나 $\mathbb{R}_{>0}$이다. 0부터 번호가 붙은 수열 $(c_n)_{n \ge 0}$이 **$J$의 계수열**이라는 것은 정확히, 중심이 $0$이고 계수가 $(c_n)_{n \ge 0}$인 멱급수가 $J$의 모든 점에서 수렴할 때이다.

**$(p, q)$의 방정식.** $(p_n)_{n \ge 0}$과 $(q_n)_{n \ge 0}$이 $J$의 계수열이라 하고, $x \in J$에서
$$
\begin{aligned}
p(x) &= \sum_{n=0}^{\infty} p_n x^n, \\
q(x) &= \sum_{n=0}^{\infty} q_n x^n
\end{aligned}
$$
으로 정한 함수를 $p, q : J \to \mathbb{R}$라 하자. 아래 (1)에 의해 $p$, $q$는 연속함수이다. $J$ 위의 2계 동차 선형 방정식
$$
\begin{aligned}
&y'' + p(x)x^{-1}y' \\
&\quad + q(x)x^{-2}y = 0
\end{aligned}
$$
을 **$J$ 위의 $(p, q)$의 방정식**이라 하고, $x^2y'' + xp(x)y' + q(x)y = 0$으로도 쓴다.

**보통점과 확정 특이점.** $p_0 = q_0 = q_1 = 0$이면 $0$을 이 방정식의 **보통점**(ordinary point)이라 하고, 그렇지 않으면 **확정 특이점**(regular singular point)이라 한다.

**결정방정식.** 실수 $\rho$에 대하여
$$
\mathcal{I}(\rho) = \rho(\rho - 1) + p_0\rho + q_0
$$
로 쓴다. $\mathcal{I}$를 이 방정식의 **결정다항식**(indicial polynomial), $\mathcal{I}(\rho) = 0$을 **결정방정식**(indicial equation)이라 하고, $\mathcal{I}(r) = 0$인 실수 $r$을 그 실근이라 한다.

다음이 성립한다.

1. ($J$의 계수열) $(c_n)_{n \ge 0}$과 $(d_n)_{n \ge 0}$이 $J$의 계수열이라 하고, $x \in J$에서 $f(x) = \sum_{n=0}^{\infty} c_n x^n$, $g(x) = \sum_{n=0}^{\infty} d_n x^n$이라 하자.
   - (i) $J = (0, R)$이면 $|x| < R$인 모든 실수 $x$에서, $J = \mathbb{R}_{>0}$이면 모든 실수 $x$에서 계수가 $(c_n)_{n \ge 0}$인 멱급수는 절대수렴한다.
   - (ii) $f$는 무한 번 미분가능하고, $n$에서의 값이 $nc_n$인 수열과 $n(n - 1)c_n$인 수열은 $J$의 계수열이며, 모든 $x \in J$에서
     $$
     \begin{aligned}
     xf'(x) &= \sum_{n=0}^{\infty} nc_n x^n, \\
     x^2f''(x) &= \sum_{n=0}^{\infty} n(n - 1)c_n x^n
     \end{aligned}
     $$
     이다.
   - (iii) $f$는 $0$에서 오른쪽에서 $c_0$으로 수렴한다.
   - (iv) 모든 $x \in J$에서 $f(x) = g(x)$이면, $0$ 이상인 모든 정수 $n$에서 $c_n = d_n$이다.
   - (v) $k$가 실수이면 $(kc_n + d_n)_{n \ge 0}$과, $(c_n)_{n \ge 0}$과 $(d_n)_{n \ge 0}$의 코시 곱은 $J$의 계수열이고, $x \in J$에서의 합은 각각 $kf(x) + g(x)$, $f(x)g(x)$이다. 또 $N$이 $0$ 이상인 정수이면, $n < N$에서 값이 $0$이고 $n \ge N$에서 값이 $c_{n-N}$인 수열은 $J$의 계수열이고, $x \in J$에서의 합은 $x^Nf(x)$이다.
2. (보통점의 뜻) $0$이 보통점이면 $(p_{n+1})_{n \ge 0}$과 $(q_{n+2})_{n \ge 0}$은 $J$의 계수열이고, 모든 $x \in J$에서
   $$
   \begin{aligned}
   p(x)x^{-1} &= \sum_{n=0}^{\infty} p_{n+1}x^n, \\
   q(x)x^{-2} &= \sum_{n=0}^{\infty} q_{n+2}x^n
   \end{aligned}
   $$
   이다. $0$이 확정 특이점이면, $x \in J$에서의 값이 $|p(x)x^{-1}|$인 함수와 $|q(x)x^{-2}|$인 함수 가운데 적어도 하나는 $0^+$에서 $\infty$로 발산한다.
3. (해와 해 공간) 함수 $f : J \to \mathbb{R}$가 $J$ 위에서 $(p, q)$의 방정식의 해인 것은 정확히 $f$가 $2$번 미분가능하고 모든 $x \in J$에서 $x^2f''(x) + xp(x)f'(x) + q(x)f(x) = 0$일 때이다. $J$ 위의 해 공간은 $2$차원이고, $J$ 위의 두 해 $f_1$, $f_2$가 그 기저인 것은 정확히 $f_1$, $f_2$가 일차독립일 때이다.
4. (결정방정식의 실근) $r$이 결정방정식의 실근이고 $s = 1 - p_0 - r$이라 하자.
   - (i) 모든 실수 $\rho$에서 $\mathcal{I}(\rho) = (\rho - r)(\rho - s)$이다. 따라서 $s$도 실근이고, $r + s = 1 - p_0$, $rs = q_0$이며, $r$, $s$ 말고는 실근이 없다.
   - (ii) $0$ 이상인 모든 정수 $n$에서 $\mathcal{I}(r + n) = n(n + r - s)$이고 $\mathcal{I}(s + n) = n\bigl(n - (r - s)\bigr)$이다.
   - (iii) $r \ge s$이면 모든 자연수 $n$에서 $\mathcal{I}(r + n) \ge n^2 > 0$이다. $r \ge s$일 때, 모든 자연수 $n$에서 $\mathcal{I}(s + n) \ne 0$인 것은 정확히 $r - s$가 자연수가 아닐 때이다.
5. (오일러 방정식) $n \ge 1$인 모든 정수 $n$에서 $p_n = q_n = 0$이고 $J = \mathbb{R}_{>0}$이라 하자. 이때 $(p, q)$의 방정식은 $y'' + p_0x^{-1}y' + q_0x^{-2}y = 0$이다.
   - (i) $r \ne s$가 결정방정식의 두 실근이면, $x$에서의 값이 $x^r$, $x^s$인 두 함수는 해 공간의 기저이다.
   - (ii) 결정방정식의 실근이 $r$ 하나뿐이면, $x$에서의 값이 $x^r$, $x^r\ln x$인 두 함수는 해 공간의 기저이다.
   - (iii) 결정방정식의 실근이 없으면 $(p_0 - 1)^2 < 4q_0$이다. $\mu = (1 - p_0)/2$, $\omega = \sqrt{4q_0 - (p_0 - 1)^2}/2$로 두면 $0 < \omega$이고, $x$에서의 값이 $x^\mu\cos(\omega\ln x)$, $x^\mu\sin(\omega\ln x)$인 두 함수는 해 공간의 기저이다.
6. (중심 옮기기) $c$가 실수이고 $\varepsilon$이 $1$ 또는 $-1$이라 하자. $J_c = \{x \in \mathbb{R} : \varepsilon(x - c) \in J\}$는 구간이다. $u : J \to \mathbb{R}$에 대하여 $x \in J_c$에서의 값이 $u(\varepsilon(x - c))$인 함수를 $u_c : J_c \to \mathbb{R}$라 하자. $u$가 $J$ 위에서 $(p, q)$의 방정식의 해인 것은 정확히 $u_c$가 $J_c$ 위에서 2계 동차 선형 방정식
   $$
   \begin{aligned}
   &y'' + \frac{p(\varepsilon(x - c))}{x - c}\,y' \\
   &\quad + \frac{q(\varepsilon(x - c))}{(x - c)^2}\,y = 0
   \end{aligned}
   $$
   의 해일 때이다. $u$를 $u_c$로 보내는 함수는 $J$ 위의 $(p, q)$의 방정식의 해 공간에서 $J_c$ 위의 이 방정식의 해 공간으로의 동형사상이다.
:::

:::english
Intervals are those of the entry on intervals; $\mathbb{R}_{>0}$ and $\ln$ are those of the entry on the natural logarithm; real powers $x^t$ of positive numbers are those of the entry on real powers; and square roots are those of the entry on square roots. Sequences indexed from zero and their series, Cauchy products, and power series with their convergence are those of the respective entries. Convergence from the right is that of the entry on one-sided limits, and divergence to $\infty$ at $0^+$ is that of the entry on functions diverging to infinity. "$n$ times differentiable" and $f''$ are those of the entry on higher derivatives; homogeneous linear equations of order $2$ and their solutions are those of the entry on linear equations of order $n$; and solution spaces are those of the entry on the solution space of a linear equation of order $n$.

**The interval $J$ and coefficient sequences of $J$.** $J$ is either an open interval $(0, R)$ for a real number $R > 0$, or $\mathbb{R}_{>0}$. A sequence $(c_n)_{n \ge 0}$ indexed from zero is a **coefficient sequence of $J$** exactly when the power series with center $0$ and coefficients $(c_n)_{n \ge 0}$ converges at every point of $J$.

**The equation of $(p, q)$.** Let $(p_n)_{n \ge 0}$ and $(q_n)_{n \ge 0}$ be coefficient sequences of $J$, and let $p, q : J \to \mathbb{R}$ be the functions given for $x \in J$ by
$$
\begin{aligned}
p(x) &= \sum_{n=0}^{\infty} p_n x^n, \\
q(x) &= \sum_{n=0}^{\infty} q_n x^n.
\end{aligned}
$$
By (1) below, $p$ and $q$ are continuous functions. The homogeneous linear equation of order $2$ on $J$
$$
\begin{aligned}
&y'' + p(x)x^{-1}y' \\
&\quad + q(x)x^{-2}y = 0
\end{aligned}
$$
is called the **equation of $(p, q)$ on $J$**, and is also written $x^2y'' + xp(x)y' + q(x)y = 0$.

**Ordinary points and regular singular points.** If $p_0 = q_0 = q_1 = 0$, then $0$ is called an **ordinary point** of this equation; otherwise it is called a **regular singular point**.

**The indicial equation.** For a real number $\rho$ write
$$
\mathcal{I}(\rho) = \rho(\rho - 1) + p_0\rho + q_0.
$$
$\mathcal{I}$ is called the **indicial polynomial** of this equation and $\mathcal{I}(\rho) = 0$ its **indicial equation**, and a real number $r$ with $\mathcal{I}(r) = 0$ is called a real root of it.

The following hold.

1. (Coefficient sequences of $J$) Let $(c_n)_{n \ge 0}$ and $(d_n)_{n \ge 0}$ be coefficient sequences of $J$, and for $x \in J$ let $f(x) = \sum_{n=0}^{\infty} c_n x^n$ and $g(x) = \sum_{n=0}^{\infty} d_n x^n$.
   - (i) The power series with coefficients $(c_n)_{n \ge 0}$ converges absolutely at every real $x$ with $|x| < R$ if $J = (0, R)$, and at every real $x$ if $J = \mathbb{R}_{>0}$.
   - (ii) $f$ is infinitely differentiable, the sequences with values $nc_n$ and $n(n - 1)c_n$ at $n$ are coefficient sequences of $J$, and for every $x \in J$
     $$
     \begin{aligned}
     xf'(x) &= \sum_{n=0}^{\infty} nc_n x^n, \\
     x^2f''(x) &= \sum_{n=0}^{\infty} n(n - 1)c_n x^n.
     \end{aligned}
     $$
   - (iii) $f$ converges to $c_0$ from the right at $0$.
   - (iv) If $f(x) = g(x)$ for every $x \in J$, then $c_n = d_n$ for every integer $n \ge 0$.
   - (v) If $k$ is a real number, then $(kc_n + d_n)_{n \ge 0}$ and the Cauchy product of $(c_n)_{n \ge 0}$ and $(d_n)_{n \ge 0}$ are coefficient sequences of $J$, with sums $kf(x) + g(x)$ and $f(x)g(x)$ at $x \in J$, respectively. Moreover, if $N$ is an integer with $N \ge 0$, then the sequence with value $0$ for $n < N$ and $c_{n-N}$ for $n \ge N$ is a coefficient sequence of $J$, with sum $x^Nf(x)$ at $x \in J$.
2. (What an ordinary point means) If $0$ is an ordinary point, then $(p_{n+1})_{n \ge 0}$ and $(q_{n+2})_{n \ge 0}$ are coefficient sequences of $J$, and for every $x \in J$
   $$
   \begin{aligned}
   p(x)x^{-1} &= \sum_{n=0}^{\infty} p_{n+1}x^n, \\
   q(x)x^{-2} &= \sum_{n=0}^{\infty} q_{n+2}x^n.
   \end{aligned}
   $$
   If $0$ is a regular singular point, then at least one of the functions with values $|p(x)x^{-1}|$ and $|q(x)x^{-2}|$ at $x \in J$ diverges to $\infty$ at $0^+$.
3. (Solutions and the solution space) A function $f : J \to \mathbb{R}$ is a solution on $J$ of the equation of $(p, q)$ exactly when $f$ is twice differentiable and $x^2f''(x) + xp(x)f'(x) + q(x)f(x) = 0$ for every $x \in J$. The solution space on $J$ has dimension $2$, and two solutions $f_1$, $f_2$ on $J$ form a basis of it exactly when $f_1$, $f_2$ are linearly independent.
4. (Real roots of the indicial equation) Let $r$ be a real root of the indicial equation and let $s = 1 - p_0 - r$.
   - (i) $\mathcal{I}(\rho) = (\rho - r)(\rho - s)$ for every real $\rho$. Hence $s$ is also a real root, $r + s = 1 - p_0$, $rs = q_0$, and there are no real roots other than $r$ and $s$.
   - (ii) For every integer $n \ge 0$, $\mathcal{I}(r + n) = n(n + r - s)$ and $\mathcal{I}(s + n) = n\bigl(n - (r - s)\bigr)$.
   - (iii) If $r \ge s$, then $\mathcal{I}(r + n) \ge n^2 > 0$ for every natural number $n$. When $r \ge s$, $\mathcal{I}(s + n) \ne 0$ for every natural number $n$ exactly when $r - s$ is not a natural number.
5. (Euler's equation) Suppose that $p_n = q_n = 0$ for every integer $n \ge 1$ and $J = \mathbb{R}_{>0}$. Then the equation of $(p, q)$ is $y'' + p_0x^{-1}y' + q_0x^{-2}y = 0$.
   - (i) If $r \ne s$ are two real roots of the indicial equation, then the two functions with values $x^r$, $x^s$ at $x$ form a basis of the solution space.
   - (ii) If $r$ is the only real root of the indicial equation, then the two functions with values $x^r$, $x^r\ln x$ at $x$ form a basis of the solution space.
   - (iii) If the indicial equation has no real root, then $(p_0 - 1)^2 < 4q_0$. Put $\mu = (1 - p_0)/2$ and $\omega = \sqrt{4q_0 - (p_0 - 1)^2}/2$; then $0 < \omega$, and the two functions with values $x^\mu\cos(\omega\ln x)$, $x^\mu\sin(\omega\ln x)$ at $x$ form a basis of the solution space.
6. (Moving the center) Let $c$ be a real number and let $\varepsilon$ be $1$ or $-1$. $J_c = \{x \in \mathbb{R} : \varepsilon(x - c) \in J\}$ is an interval. For $u : J \to \mathbb{R}$, let $u_c : J_c \to \mathbb{R}$ be the function with value $u(\varepsilon(x - c))$ at $x \in J_c$. Then $u$ is a solution on $J$ of the equation of $(p, q)$ exactly when $u_c$ is a solution on $J_c$ of the homogeneous linear equation of order $2$
   $$
   \begin{aligned}
   &y'' + \frac{p(\varepsilon(x - c))}{x - c}\,y' \\
   &\quad + \frac{q(\varepsilon(x - c))}{(x - c)^2}\,y = 0.
   \end{aligned}
   $$
   The function sending $u$ to $u_c$ is an isomorphism from the solution space on $J$ of the equation of $(p, q)$ to the solution space on $J_c$ of this equation.
:::

## 직관

2계 선형 방정식은 계수가 연속인 구간에서는 얌전합니다. 초깃값을 주면 해가 하나 있고 해 공간은 2차원입니다. 어려운 것은 계수가 폭발하는 점의 근처입니다. 이 항목은 그 폭발이 심하지 않은 경우를 골라냅니다. $y'$의 계수는 $x^{-1}$만큼, $y$의 계수는 $x^{-2}$만큼까지만 커질 수 있게 한 것이 $(p, q)$의 방정식입니다.

왜 하필 $x^{-1}$과 $x^{-2}$일까요? $x^t$을 한 번 미분하면 지수가 $1$ 내려가고 두 번 미분하면 $2$ 내려갑니다. 그래서 $y''$, $x^{-1}y'$, $x^{-2}y$에 $y = x^t$을 넣으면 셋이 모두 $x^{t-2}$의 상수배가 되어 서로 지울 수 있습니다. 이때 나오는 상수를 모은 것이 바로 결정다항식 $\mathcal{I}(t) = t(t - 1) + p_0t + q_0$입니다. $p$와 $q$가 상수인 오일러 방정식에서는 이것으로 끝이고, $\mathcal{I}(t) = 0$인 $t$마다 해 $x^t$을 얻습니다. 상수가 아니면 $p_1x$, $q_1x$ 같은 나머지 항이 더 높은 거듭제곱을 만들어 내므로 $x^t$에 멱급수를 곱한 꼴로 고쳐 가야 합니다.

결정방정식의 두 근의 차 $r - s$는 뒤에서 중요한 구실을 합니다. $r$에서 시작해 지수를 $1$씩 올려 가면 (4)의 (iii)에 의해 다시 근을 만나지 않습니다. 작은 근 $s$에서 시작하면, 차가 자연수 $N$일 때 $N$걸음 뒤에 큰 근과 부딪칩니다.

복소수 근 $\mu \pm i\omega$가 나오면 $x^\mu$에 $\cos(\omega\ln x)$가 곱해집니다. $x$가 $0$에 가까워지면 $\ln x$가 한없이 작아지므로, 이 해는 $0$에 다가가면서 한없이 여러 번 부호를 바꿉니다.

## 성질의 증명

:::proof
"반지름 (n)"은 [[radius-of-convergence]]의 번호, "연산 (n)"은 [[algebra-of-power-series]]의 번호, "자리 (n)"은 [[function-diverges-to-infinity]]의 번호, "거듭제곱 (n)"은 [[real-power]]의 번호이다.

**(1).** (i) $x$가 (i)의 실수이면 $|x| < x_1$인 $x_1 \in J$가 있다. $J = (0, R)$이면 $x_1 = (|x| + R)/2$, $J = \mathbb{R}_{>0}$이면 $x_1 = |x| + 1$로 두면 된다. 멱급수가 $0$이 아닌 $x_1$에서 수렴하므로 [[power-series-comparison-lemma]]의 (2)에 의해 $x$에서 절대수렴한다.

(ii) $J = (0, R)$이면 (i)과 반지름 (6)의 (ii)에 의해 멱급수는 모든 실수에서 수렴하는 멱급수이거나 수렴 반지름이 $R$ 이상이다. $J = \mathbb{R}_{>0}$이면 (i)과 반지름 (4)에 의해 모든 실수에서 수렴하는 멱급수이다. 따라서 반지름 (7)의 (i)의 두 경우 가운데 하나이고, 거기서 정한 구간 $I$는 $J$와 $0$을 품는다. 멱급수가 $I$ 위에 나타내는 함수를 $F$라 하면 $f = F|_J$이다. [[derivatives-of-power-series]]의 (3)에 의해 $F$는 무한 번 미분가능하고 모든 $x \in I$에서
$$
\begin{aligned}
F'(x) &= \sum_{n=0}^{\infty} (n + 1)c_{n+1}x^n, \\
F''(x) &= \sum_{n=0}^{\infty} (n + 2)(n + 1)c_{n+2}x^n
\end{aligned}
$$
이다. 연산 (4)에 의해 첫 급수에 $x$를 한 번 곱한 멱급수의 계수는 $n = 0$에서 $0$, $n \ge 1$에서 $nc_n$이고, 이것은 모든 $n \ge 0$에서 $nc_n$이다. 둘째 급수에 $x$를 두 번 곱한 멱급수의 계수는 $n = 0, 1$에서 $0$, $n \ge 2$에서 $n(n - 1)c_n$이고, 이것은 모든 $n \ge 0$에서 $n(n - 1)c_n$이다. 같은 연산 (4)에 의해 이 두 멱급수는 $I$의 모든 점에서 수렴하고 합은 $xF'(x)$, $x^2F''(x)$이다. [[higher-derivative]]의 (5)에 의해 $J$에서 $f$의 도함수들은 $F$의 도함수들과 같다.

(iii) [[power-series-converges-uniformly]]의 (3)에 의해 $F$는 연속이고 $F(0) = c_0$이다. $\varepsilon_0 > 0$이면 $\delta > 0$이 있어 $x \in I$, $|x| < \delta$일 때 $|F(x) - c_0| < \varepsilon_0$이고, 특히 $x \in J$, $0 < x < \delta$일 때 $|f(x) - c_0| < \varepsilon_0$이다. 이것은 [[one-sided-limit]]의 (1)과 (8)에 의해 (iii)이다.

(v) $x \in J$라 하자. 일차결합은 연산 (1)이고, (i)에 의해 두 멱급수가 $x$에서 절대수렴하므로 코시 곱은 연산 (2)이다. 끝 문장은 연산 (4)를 $N$번 쓴 것이다($N$에 대한 [[mathematical-induction|귀납]]).

(iv) (v)에 의해 $(c_n - d_n)_{n \ge 0}$은 $J$의 계수열이고 그 합은 $J$에서 $0$이다. $J = (0, R)$이면 $R_1 = R$, $J = \mathbb{R}_{>0}$이면 $R_1 = 1$로 두고 $x_k = R_1/(k + 1)$이라 하면, 모든 자연수 $k$에서 $x_k \in J$이고 [[archimedean-property]]의 (3)에 의해 $(x_k)$는 $0$으로 수렴한다([[limit-of-sequence|수열의 수렴]]). [[uniqueness-of-power-series-coefficients]]의 (2)에 의해 모든 $n$에서 $c_n - d_n = 0$이다.

(ii)에 의해 $p$, $q$는 미분가능하므로 연속함수이고([[higher-derivative]]의 (7)), $x^{-1}$, $x^{-2}$은 $J$에서 연속이므로([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)) $(p, q)$의 방정식은 2계 동차 선형 방정식이다.

**(2).** $p_0 = q_0 = q_1 = 0$이라 하자. $p_0 = 0$이므로 $(p_n)_{n \ge 0}$은 $(p_{n+1})_{n \ge 0}$에 $x$를 곱한 멱급수의 계수이다. 연산 (4)에 의해 $(p_{n+1})_{n \ge 0}$은 $J$의 계수열이고 $p(x) = x\sum_{n=0}^{\infty} p_{n+1}x^n$이다. $q$에는 같은 것을 두 번 쓴다.

$0$이 확정 특이점이라 하자. 자리 $0^+$에서 본다. 먼저 $p_0 \ne 0$이면 (1)의 (iii)과 자리 (12)의 (ii)에 의해 $|p(x)|$는 양수 $|p_0|$으로 수렴하고, $x^{-1}$은 $\infty$로 발산하므로([[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 극한]]의 (3)) 자리 (9)의 (iii)에 의해 $|p(x)x^{-1}|$은 $\infty$로 발산한다. $q_0 \ne 0$이면 같은 까닭으로 $|q(x)x^{-2}|$이 $\infty$로 발산한다. 남은 경우는 $q_0 = 0$이고 $q_1 \ne 0$일 때이다. 이때 연산 (4)에 의해 $(q_{n+1})_{n \ge 0}$은 $J$의 계수열이고 $q(x)x^{-2} = x^{-1}\sum_{n=0}^{\infty} q_{n+1}x^n$이며, 뒤의 합은 $q_1 \ne 0$으로 수렴하므로 앞과 같다.

**(3).** [[linear-equation-of-order-n]]의 (2)의 (i)을 $n = 2$에 쓰면, $f$가 해인 것은 정확히 $f$가 $2$번 미분가능하고 모든 $x \in J$에서 $f''(x) + p(x)x^{-1}f'(x) + q(x)x^{-2}f(x) = 0$일 때이다. $x^2 \ne 0$을 곱하거나 나누면 진술의 등식과 같다. 나머지는 [[solution-space-of-order-n-equation]]의 (3)과 (4)의 (iii)이다.

**(4).** (i) $\mathcal{I}(r) = 0$이므로 $q_0 = -r(r - 1) - p_0r = r(1 - p_0 - r) = rs$이다. $r + s = 1 - p_0$이므로
$$
\begin{aligned}
(\rho - r)(\rho - s) &= \rho^2 - (1 - p_0)\rho + q_0 \\
&= \mathcal{I}(\rho)
\end{aligned}
$$
이다. 두 수의 곱이 $0$이면 하나가 $0$이므로 실근은 $r$과 $s$뿐이다.

(ii) (i)에 $\rho = r + n$과 $\rho = s + n$을 넣는다.

(iii) $r - s \ge 0$이면 $n(n + r - s) \ge n^2 > 0$이다. $n$이 자연수이면 $n \ne 0$이므로 $\mathcal{I}(s + n) = 0$인 것은 정확히 $n = r - s$일 때이다.

**(5).** $x^{-1}$, $x^{-2}$은 거듭제곱 (2)에 의해 실수 거듭제곱으로 보아도 같다. 이 방정식은 [[order-n-linear-equation-examples|n계 선형 방정식의 예]]의 (1)에서 $b = p_0$, $c = q_0$으로 둔 것이고, 거기의 이차식 $\rho^2 + (b - 1)\rho + c$는 $\mathcal{I}(\rho)$이다. (i)은 그 (1)의 (ii)이다. (ii)에서는 (4)의 (i)에 의해 $s = r$이므로 $2r = 1 - p_0$이고 $4q_0 = 4r^2 = (p_0 - 1)^2$이다. 따라서 (ii)는 그 (1)의 (iii)이다.

(iii) 모든 실수 $\rho$에서
$$
\begin{aligned}
4\mathcal{I}(\rho) &= (2\rho + p_0 - 1)^2 \\
&\quad + 4q_0 - (p_0 - 1)^2
\end{aligned}
$$
이다. $(p_0 - 1)^2 \ge 4q_0$이면 $2\rho = 1 - p_0 + \sqrt{(p_0 - 1)^2 - 4q_0}$인 $\rho$가 실근이므로, 실근이 없으면 $(p_0 - 1)^2 < 4q_0$이고 $0 < \omega$이다. [[general-solution-of-constant-coefficient-equation|상수계수 선형 방정식의 일반해]]의 (4)의 (iii)을 $\mathbb{R}$ 위의 방정식 $w'' + (p_0 - 1)w' + q_0w = 0$에 쓰면, $t$에서의 값이
$$
\begin{aligned}
w_1(t) &= \exp(\mu t)\cos(\omega t), \\
w_2(t) &= \exp(\mu t)\sin(\omega t)
\end{aligned}
$$
인 두 함수는 그 해 공간의 기저이다.

$w$가 그 방정식의 해라 하고 $x \in \mathbb{R}_{>0}$에서 $f(x) = w(\ln x)$라 하자. [[chain-rule]]의 (2)와 $\ln'(x) = x^{-1}$에 의해 $f'(x) = x^{-1}w'(\ln x)$이고, [[derivative-rules|미분의 법칙]]의 (6)에 의해 $f''(x) = x^{-2}\bigl(w''(\ln x) - w'(\ln x)\bigr)$이다. 따라서
$$
\begin{aligned}
&x^2f''(x) + p_0xf'(x) + q_0f(x) \\
&\quad = w''(\ln x) + (p_0 - 1)w'(\ln x) \\
&\qquad + q_0w(\ln x) = 0
\end{aligned}
$$
이고, (3)에 의해 $f$는 해이다. $x^\mu = \exp(\mu\ln x)$이므로 진술의 두 함수 $f_1$, $f_2$는 $w_1$, $w_2$에서 이렇게 얻은 해이다. 실수 $c_1$, $c_2$에 대하여 $c_1f_1 + c_2f_2$가 값이 $0$인 상수함수이면, 모든 실수 $t$에서 $x = \exp(t)$를 넣어 $c_1w_1(t) + c_2w_2(t) = 0$을 얻으므로 $c_1 = c_2 = 0$이다. 따라서 $f_1$, $f_2$는 일차독립이고, (3)에 의해 기저이다.

**(6).** $z = \varepsilon(x - c)$로 쓰면 $x = c + \varepsilon z$이므로 $J_c$는 $J$의 원소 $z$에 대한 $c + \varepsilon z$ 전체이다. $J = (0, R)$이면 $J_c$는 $\varepsilon = 1$일 때 $(c, c + R)$, $\varepsilon = -1$일 때 $(c - R, c)$이고, $J = \mathbb{R}_{>0}$이면 $c$보다 큰 실수 전체이거나 $c$보다 작은 실수 전체이므로 구간이다.

$u$가 $2$번 미분가능하면 [[chain-rule]]의 (2)에 의해 $u_c$는 $2$번 미분가능하고 $u_c'(x) = \varepsilon u'(z)$, $u_c''(x) = \varepsilon^2u''(z) = u''(z)$이다. 거꾸로 $u(z) = u_c(c + \varepsilon z)$이므로 $u_c$가 $2$번 미분가능하면 $u$도 그렇다. $(x - c)^{-1} = \varepsilon z^{-1}$이고 $(x - c)^2 = z^2$이므로
$$
\begin{aligned}
&u_c''(x) + \frac{p(z)}{x - c}\,u_c'(x) + \frac{q(z)}{(x - c)^2}\,u_c(x) \\
&\quad = u''(z) + p(z)z^{-1}u'(z) \\
&\qquad + q(z)z^{-2}u(z)
\end{aligned}
$$
이다. $x$가 $J_c$의 모든 원소를 지날 때 $z$는 $J$의 모든 원소를 지나므로, [[linear-equation-of-order-n]]의 (2)의 (i)에 의해 $u$가 해인 것과 $u_c$가 해인 것은 같다. $J_c$ 위의 계수가 연속인 것은 연속함수의 합성과 곱이기 때문이다.

$u$를 $u_c$로 보내는 함수는 합과 상수배를 지키고, $v : J_c \to \mathbb{R}$를 $z \in J$에서의 값이 $v(c + \varepsilon z)$인 함수로 보내는 함수가 그 역이다. 따라서 [[isomorphism|동형사상]]이다.
:::

## 예시와 반례

:::example[계수를 나누어 얻는 $(p, q)$의 방정식]
$J = (0, 1)$ 위에서 $x^2(1 - x)y'' + 2xy' - 6y = 0$을 생각합니다. $1 - x$로 나누면 $x^2y'' + xp(x)y' + q(x)y = 0$이고
$$
\begin{aligned}
p(x) &= \frac{2}{1 - x} = \sum_{n=0}^{\infty} 2x^n, \\
q(x) &= -\frac{6}{1 - x} = \sum_{n=0}^{\infty} (-6)x^n
\end{aligned}
$$
입니다([[series-indexed-from-zero]]의 (13)). 두 급수는 $0 < x < 1$에서 수렴하므로 $(p, q)$의 방정식입니다. $p_0 = 2 \ne 0$이므로 $0$은 확정 특이점이고, 결정다항식은
$$
\begin{aligned}
\mathcal{I}(\rho) &= \rho(\rho - 1) + 2\rho - 6 \\
&= (\rho - 2)(\rho + 3)
\end{aligned}
$$
입니다. 실근은 $r = 2$, $s = -3$이고 $r + s = -1 = 1 - p_0$, $rs = -6 = q_0$입니다. 결정다항식에는 $p$, $q$의 상수항만 들어가므로, 처음 방정식에서 $1 - x$를 $1$로 바꾸어 계산해도 같은 식이 나옵니다.
:::

:::example[$0$이 보통점인 $y'' + y = 0$]
양변에 $x^2$을 곱하면 $x^2y'' + x^2y = 0$이므로 $p(x) = 0$, $q(x) = x^2$이고, $\mathbb{R}_{>0}$ 위의 $(p, q)$의 방정식입니다. $p_0 = q_0 = q_1 = 0$이므로 $0$은 보통점입니다. 결정다항식은 $\rho(\rho - 1)$이고 실근은 $1$과 $0$입니다. 해 $\cos x$와 $\sin x$는 $x$가 $0$에 가까울 때 각각 $x^0 = 1$, $x^1$과 비슷하게 움직입니다.
:::

:::counterexample[$y$의 계수가 $x^{-4}$만큼 커지는 방정식]
$\mathbb{R}_{>0}$ 위의 방정식
$$
y'' + 2x^{-1}y' - x^{-4}y = 0
$$
을 생각합니다. 이 방정식이 어떤 $J$ 위에서 $(p, q)$의 방정식이라면 $q(x) = x^2 \cdot (-x^{-4}) = -x^{-2}$이어야 합니다. 그런데 (1)의 (iii)에 의해 $q$는 $0$에서 오른쪽에서 수렴해야 하고, $-x^{-2}$은 $0^+$에서 $-\infty$로 발산하므로 그럴 수 없습니다([[function-diverges-to-infinity]]의 (5)).

$\mathbb{R}_{>0}$에서 $\exp(x^{-1})$과 $\exp(-x^{-1})$이 이 방정식의 해입니다. 예를 들어 $f(x) = \exp(x^{-1})$이면 $f'(x) = -x^{-2}f(x)$, $f''(x) = (2x^{-3} + x^{-4})f(x)$이므로 $f''(x) + 2x^{-1}f'(x) - x^{-4}f(x) = 0$입니다. 이 $f$는 $0^+$에서 $x$의 어떤 거듭제곱보다도 빨리 커집니다. 오일러 방정식의 해에서는 볼 수 없던 모습입니다.
:::

## 확인 질문

:::check[$2x^2y'' + 5xy' - (2 + x)y = 0$의 결정방정식과 그 실근은 무엇인가?]
$2$로 나누면 $p(x) = 5/2$, $q(x) = -1 - x/2$이므로 $p_0 = 5/2$, $q_0 = -1$입니다. 결정다항식은
$$
\begin{aligned}
\mathcal{I}(\rho) &= \rho(\rho - 1) + \tfrac{5}{2}\rho - 1 \\
&= \bigl(\rho - \tfrac{1}{2}\bigr)(\rho + 2)
\end{aligned}
$$
이고 실근은 $1/2$과 $-2$입니다. 두 근의 차 $5/2$는 자연수가 아니므로, (4)의 (iii)에 의해 두 근 모두에서 자연수 $n$을 더한 곳에 다시 근이 없습니다. $q_1 = -1/2$은 결정방정식에 들어가지 않습니다.
:::

:::check[$x^2y'' + 5xy' + 13y = 0$의 $\mathbb{R}_{>0}$ 위의 해는 무엇인가?]
오일러 방정식이고 $p_0 = 5$, $q_0 = 13$입니다. $(p_0 - 1)^2 = 16 < 52 = 4q_0$이므로 실근이 없고, $\mu = (1 - 5)/2 = -2$, $\omega = \sqrt{52 - 16}/2 = 3$입니다. (5)의 (iii)에 의해 해는 실수 $c_1$, $c_2$에 대한
$$
x^{-2}\bigl(c_1\cos(3\ln x) + c_2\sin(3\ln x)\bigr)
$$
입니다.
:::
