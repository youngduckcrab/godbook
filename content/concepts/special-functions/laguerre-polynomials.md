---
title: 라게르 다항식
title_en: Laguerre Polynomials
aliases: ["Laguerre polynomials", "일반화된 라게르 다항식", "generalized Laguerre polynomials"]
kind: definition
field: special-functions
msc: ["33C45", "42C05"]
level: undergrad
summary: "반직선에서 x 의 α 제곱과 exp(−x) 의 곱을 가중치로 하는 직교다항식을 올림 계승으로 적은 계수로 정의한다. 유계가 아닌 구간에서 쓸 가중 내적의 공간을 먼저 마련하고, 로드리그 공식, 직교, 노름의 값, 세 항 점화식과 노름의 급수의 수렴을 증명한다."
requires: [interval, unbounded-interval-notation, continuous-function, continuity-of-sum-and-product, real-function-space, vector-space, subspace, inner-product-space, norm-in-inner-product-space, exponential-function, real-power, factorial-from-zero, series-indexed-from-zero, mathematical-induction, rising-factorial, polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, derivative-rules, higher-derivative, finite-sums-of-functions, limits-of-exponential-logarithm-and-powers, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, absolute-convergence-of-improper-integrals, improper-integral-of-nonnegative-function, gamma-function, gamma-functional-equation, ratio-test-for-series]
sources:
  - ref: koornwinder-orthogonal-polynomials
    loc: "4.3절 Laguerre polynomials, 식 (4.6), (4.7)과 로드리그 공식, p.9; 4.5절 General method to derive the standard formulas, p.10; 예 8.6, p.18"
    checked: original
    note: "출처는 라게르 다항식을 직교성과 0 에서의 값으로 정하고 식 (4.6)을 그 표현으로 적는다. 이 항목은 (4.6)을 정의로 삼고 직교를 증명한다. (3)의 두 식은 (4.7)과 그 앞의 식이고, 미분방정식도 같은 절에 있다. 출처는 이런 식을 4.5절의 방법(부분적분과 유일성)으로 얻고, 이 항목은 계수를 직접 비교한다. (7)은 예 8.6 의 최고차계수가 1 인 다항식의 점화식을 이 항목의 정규화로 옮긴 것에 해당한다. (1)의 공간은 이 사이트의 이상적분으로 쓰기 위해 둔 것이다."
  - ref: petronilho-orthogonal-polynomials
    loc: "8장 3.2절 Laguerre functional, 식 (8.38), p.102; 5.3절 Explicit formula for Laguerre polynomials, 식 (8.66), (8.67), p.109–110; 9장 연습문제 12, p.140"
    checked: original
    note: "출처는 가중치의 적분이 수렴하는 까닭을 적은 뒤, 로드리그 공식에서 라이프니츠의 규칙으로 계수를 얻는다. 계수는 이항계수로 적혀 있고 이 항목의 올림 계승의 몫과 같다. (8.67)은 (3)의 도함수의 식을 k 번 되풀이한 것에 해당한다. 9장 연습문제 12 는 라게르 다항식을 위의 매개변수가 −n, 아래의 매개변수가 α + 1 인 초기하급수로 쓰라고 한다."
  - ref: teschl-ode-dynamical-systems
    loc: "4.2절, Problem 4.16 (Confluent hypergeometric equation), p.128–129"
    checked: original
    note: "(3)의 미분방정식은 출처의 방정식 zw″ + (c − z)w′ − aw = 0 에서 a = −n, c = α + 1 로 둔 것이다. 출처의 문제는 그 급수해를 프로베니우스 방법으로 얻으라고 한다."
status: reviewed
review_note: "2027-01-01 자기 검토. 작성자가 항등식을 기호 계산으로 확인하고 라게르 생성함수의 증명을 직접 증명으로 바꾸었다. 지휘자가 진술·증명과 예시의 값을 다시 계산했다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
올림 계승 $a^{\overline{n}}$은 [[rising-factorial|올림 계승]], 양수의 실수 거듭제곱은 [[real-power|양수의 실수 거듭제곱]], $\exp$는 [[exponential-function|지수함수]], 계승은 [[factorial-from-zero|0부터의 계승]], $0$부터의 유한 합과 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]]의 것이다. 다항함수는 [[polynomial-function|다항함수]], 차수와 최고차계수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]], $f^{(n)}$은 [[higher-derivative|고계 도함수]], $\Gamma$는 [[gamma-function|감마함수]], 내적은 [[inner-product-space|내적과 내적공간]], 이상적분은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]], 절대수렴은 [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 것이다.

**가중 내적의 공간.** $J$는 $[0, \infty)$이거나 $\mathbb{R}$이고, $J^\circ$는 $J = [0, \infty)$이면 $(0, \infty)$, $J = \mathbb{R}$이면 $\mathbb{R}$이다. $w : J^\circ \to \mathbb{R}$가 모든 값이 양수인 연속함수일 때, 연속함수 $f : J \to \mathbb{R}$ 가운데 $J^\circ$에서의 이상적분 $\int f^2 w$가 수렴하는 것 전체의 집합을 $C_w(J)$로 쓴다.

**라게르 다항식.** $\alpha$는 $-1$보다 큰 실수이고 $n$은 $0$ 이상인 정수이다. 모든 실수 $x$에서 값이
$$
\begin{aligned}
&\operatorname{Lag}^{(\alpha)}_n(x) \\
&\quad = \sum_{k=0}^{n} (-1)^k\,\frac{(\alpha + k + 1)^{\overline{n-k}}}{(n - k)!\,k!}\,x^k
\end{aligned}
$$
인 다항함수 $\operatorname{Lag}^{(\alpha)}_n$을 매개변수가 $\alpha$인 $n$번째 **라게르 다항식**(Laguerre polynomial)이라 한다. 또 $(0, \infty)$에서
$$
w_\alpha(x) = x^\alpha \exp(-x)
$$
로 둔다.

다음이 성립한다.

1. ($C_w(J)$와 내적) $f, g \in C_w(J)$이면 $J^\circ$에서의 이상적분
   $$
   \langle f, g \rangle_w = \int f g\,w
   $$
   는 절대수렴한다. $C_w(J)$는 함수의 합과 상수배로 벡터공간이고 $\langle \cdot, \cdot \rangle_w$는 그 위의 내적이다. 그 노름을 $\lVert f \rVert_w$로 쓴다. 다항함수를 $[0, \infty)$로 제한한 것은 모두 $C_{w_\alpha}([0, \infty))$에 든다.
2. (차수와 $0$에서의 값) $\operatorname{Lag}^{(\alpha)}_n$은 차수가 $n$이고 최고차계수가 $(-1)^n/n!$이며
   $$
   \operatorname{Lag}^{(\alpha)}_n(0) = \frac{(\alpha + 1)^{\overline{n}}}{n!}
   $$
   이다.
3. (**올림 관계, 도함수, 미분방정식**) $n \ge 1$이고 $q = \operatorname{Lag}^{(\alpha+1)}_{n-1}$이라 하면 모든 실수 $x$에서
   $$
   \begin{aligned}
   &x\,q'(x) + (\alpha + 1 - x)\,q(x) \\
   &\quad = n \operatorname{Lag}^{(\alpha)}_n(x), \\
   &\bigl(\operatorname{Lag}^{(\alpha)}_n\bigr)'(x) = -q(x)
   \end{aligned}
   $$
   이다. $n \ge 0$이고 $y = \operatorname{Lag}^{(\alpha)}_n$이면 모든 실수 $x$에서
   $$
   \begin{aligned}
   &x\,y''(x) + (\alpha + 1 - x)\,y'(x) \\
   &\quad + n\,y(x) = 0
   \end{aligned}
   $$
   이다.
4. (**로드리그 공식**) $(0, \infty)$에서 $w_{\alpha+n}$은 $n$번 미분가능하고
   $$
   \begin{aligned}
   &x^\alpha \exp(-x) \operatorname{Lag}^{(\alpha)}_n(x) \\
   &\quad = \frac{1}{n!}\,(w_{\alpha+n})^{(n)}(x)
   \end{aligned}
   $$
   이다.
5. (다항함수와의 적분) $p$가 다항함수이면
   $$
   \begin{aligned}
   &\int_0^\infty \operatorname{Lag}^{(\alpha)}_n\,p\;w_\alpha \\
   &\quad = \frac{(-1)^n}{n!}\int_0^\infty p^{(n)}\,w_{\alpha+n}
   \end{aligned}
   $$
   이다.
6. (**직교와 노름**) $p$가 영함수이거나 차수가 $n$보다 작은 다항함수이면 $\langle \operatorname{Lag}^{(\alpha)}_n, p \rangle_{w_\alpha} = 0$이고,
   $$
   \lVert \operatorname{Lag}^{(\alpha)}_n \rVert_{w_\alpha}^2 = \frac{\Gamma(n + \alpha + 1)}{n!}
   $$
   이다. 거꾸로 차수가 $n$인 다항함수 $f$가 차수가 $n$보다 작은 모든 다항함수와 직교하면 $f = c \operatorname{Lag}^{(\alpha)}_n$인 실수 $c$가 있다.
7. (**세 항 점화식**) $\operatorname{Lag}^{(\alpha)}_0(x) = 1$, $\operatorname{Lag}^{(\alpha)}_1(x) = \alpha + 1 - x$이고, $n \ge 1$이면 모든 실수 $x$에서
   $$
   \begin{aligned}
   &(n + 1) \operatorname{Lag}^{(\alpha)}_{n+1}(x) \\
   &\quad = (2n + \alpha + 1 - x) \operatorname{Lag}^{(\alpha)}_n(x) \\
   &\qquad - (n + \alpha) \operatorname{Lag}^{(\alpha)}_{n-1}(x)
   \end{aligned}
   $$
   이다.
8. (노름의 급수) $0 \le r < 1$이면 $\sum_{n=0}^{\infty} r^n\,\lVert \operatorname{Lag}^{(\alpha)}_n \rVert_{w_\alpha}$는 수렴한다.
:::

:::english
The rising factorial $a^{\overline{n}}$ is that of the entry on the rising factorial, real powers of positive numbers those of the entry on real powers, $\exp$ the exponential function, factorials those of the entry on factorials from zero, and finite sums and series from $0$ those of the entry on series indexed from zero. Polynomial functions are those of the entry on polynomial functions, degree and leading coefficient those of the entry on coefficients and degree, $f^{(n)}$ that of the entry on higher derivatives, $\Gamma$ the gamma function, inner products those of the entry on inner product spaces, improper integrals those of the entry on integrals improper at both ends, and absolute convergence that of the entry on absolute convergence of improper integrals.

**The space of a weighted inner product.** $J$ is $[0, \infty)$ or $\mathbb{R}$, and $J^\circ$ is $(0, \infty)$ if $J = [0, \infty)$ and $\mathbb{R}$ if $J = \mathbb{R}$. When $w : J^\circ \to \mathbb{R}$ is a continuous function all of whose values are positive, we write $C_w(J)$ for the set of all continuous functions $f : J \to \mathbb{R}$ for which the improper integral $\int f^2 w$ over $J^\circ$ converges.

**Laguerre polynomials.** Here $\alpha$ is a real number greater than $-1$ and $n$ is an integer at least $0$. The polynomial function $\operatorname{Lag}^{(\alpha)}_n$ whose value at every real $x$ is
$$
\begin{aligned}
&\operatorname{Lag}^{(\alpha)}_n(x) \\
&\quad = \sum_{k=0}^{n} (-1)^k\,\frac{(\alpha + k + 1)^{\overline{n-k}}}{(n - k)!\,k!}\,x^k
\end{aligned}
$$
is called the $n$th Laguerre polynomial with parameter $\alpha$. On $(0, \infty)$ we also put
$$
w_\alpha(x) = x^\alpha \exp(-x) .
$$

The following hold.

1. ($C_w(J)$ and its inner product) If $f, g \in C_w(J)$, then the improper integral over $J^\circ$
   $$
   \langle f, g \rangle_w = \int f g\,w
   $$
   converges absolutely. $C_w(J)$ is a vector space under the sum and the scalar multiples of functions, and $\langle \cdot, \cdot \rangle_w$ is an inner product on it. We write $\lVert f \rVert_w$ for its norm. Polynomial functions restricted to $[0, \infty)$ all belong to $C_{w_\alpha}([0, \infty))$.
2. (Degree and value at $0$) $\operatorname{Lag}^{(\alpha)}_n$ has degree $n$ and leading coefficient $(-1)^n/n!$, and
   $$
   \operatorname{Lag}^{(\alpha)}_n(0) = \frac{(\alpha + 1)^{\overline{n}}}{n!} .
   $$
3. (Raising relation, derivative, differential equation) If $n \ge 1$ and $q = \operatorname{Lag}^{(\alpha+1)}_{n-1}$, then for every real $x$
   $$
   \begin{aligned}
   &x\,q'(x) + (\alpha + 1 - x)\,q(x) \\
   &\quad = n \operatorname{Lag}^{(\alpha)}_n(x), \\
   &\bigl(\operatorname{Lag}^{(\alpha)}_n\bigr)'(x) = -q(x) .
   \end{aligned}
   $$
   If $n \ge 0$ and $y = \operatorname{Lag}^{(\alpha)}_n$, then for every real $x$
   $$
   \begin{aligned}
   &x\,y''(x) + (\alpha + 1 - x)\,y'(x) \\
   &\quad + n\,y(x) = 0 .
   \end{aligned}
   $$
4. (Rodrigues' formula) On $(0, \infty)$ the function $w_{\alpha+n}$ is $n$ times differentiable, and
   $$
   \begin{aligned}
   &x^\alpha \exp(-x) \operatorname{Lag}^{(\alpha)}_n(x) \\
   &\quad = \frac{1}{n!}\,(w_{\alpha+n})^{(n)}(x) .
   \end{aligned}
   $$
5. (Integral against a polynomial function) If $p$ is a polynomial function, then
   $$
   \begin{aligned}
   &\int_0^\infty \operatorname{Lag}^{(\alpha)}_n\,p\;w_\alpha \\
   &\quad = \frac{(-1)^n}{n!}\int_0^\infty p^{(n)}\,w_{\alpha+n} .
   \end{aligned}
   $$
6. (Orthogonality and norm) If $p$ is the zero function or a polynomial function of degree less than $n$, then $\langle \operatorname{Lag}^{(\alpha)}_n, p \rangle_{w_\alpha} = 0$, and
   $$
   \lVert \operatorname{Lag}^{(\alpha)}_n \rVert_{w_\alpha}^2 = \frac{\Gamma(n + \alpha + 1)}{n!} .
   $$
   Conversely, if a polynomial function $f$ of degree $n$ is orthogonal to every polynomial function of degree less than $n$, then there is a real number $c$ with $f = c \operatorname{Lag}^{(\alpha)}_n$.
7. (Three-term recurrence) $\operatorname{Lag}^{(\alpha)}_0(x) = 1$ and $\operatorname{Lag}^{(\alpha)}_1(x) = \alpha + 1 - x$, and if $n \ge 1$, then for every real $x$
   $$
   \begin{aligned}
   &(n + 1) \operatorname{Lag}^{(\alpha)}_{n+1}(x) \\
   &\quad = (2n + \alpha + 1 - x) \operatorname{Lag}^{(\alpha)}_n(x) \\
   &\qquad - (n + \alpha) \operatorname{Lag}^{(\alpha)}_{n-1}(x) .
   \end{aligned}
   $$
8. (Series of the norms) If $0 \le r < 1$, then $\sum_{n=0}^{\infty} r^n\,\lVert \operatorname{Lag}^{(\alpha)}_n \rVert_{w_\alpha}$ converges.
:::

## 직관

반직선 $[0, \infty)$에서는 $0$이 아닌 상수함수조차 적분이 수렴하지 않습니다. 다항함수를 적분하려면 멀리서 빠르게 줄어드는 가중치를 곱해야 하고, $\exp(-x)$가 가장 손쉬운 선택입니다. 여기에 $x^\alpha$을 곱하면 $0$ 가까이를 얼마나 무겁게 볼지를 바꿀 수 있습니다. 이 가중치로 $1, x, x^2, \dots$를 적분한 값은 감마함수의 값이라 계산이 잘 됩니다.

유계인 닫힌구간의 연속함수는 가중 적분이 저절로 수렴했습니다. 여기서는 그렇지 않으므로, 제곱에 가중치를 곱한 적분이 수렴하는 연속함수만 모은 것이 $C_w(J)$입니다. 두 함수의 곱의 적분이 수렴하는 것은 $|fg| \le \frac{1}{2}(f^2 + g^2)$ 때문입니다.

(3)의 첫 식은 $x^{\alpha+1}\exp(-x)\,q(x)$를 미분하면 $x^\alpha \exp(-x)$에 다음 차수의 라게르 다항식을 곱한 것이 나온다는 말과 같습니다. 로드리그 공식과 직교는 이 한 식을 되풀이해 나옵니다.

많은 책이 $L^{(\alpha)}_n$이나 $L^\alpha_n$으로 쓰고, $\alpha = 0$이면 위첨자를 뺍니다. $n!$을 곱한 것을 라게르 다항식이라 부르는 책도 있으므로 다른 책의 식과 견줄 때는 $0$에서의 값을 먼저 확인하는 것이 좋습니다.

## 성질의 증명

:::proof
실수의 올림 계승은 실수이고, 시작하는 수가 양수이면 양수이다.

**1의 증명.** 연속함수는 $J^\circ$에서 국소 적분가능하다([[improper-integral|이상적분]]의 (1)의 (iii)). $f, g \in C_w(J)$이면 $J^\circ$에서
$$
|f g\,w| \le \tfrac{1}{2}(f^2 w + g^2 w)
$$
이고 오른쪽의 이상적분이 수렴하므로([[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (i)), [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 (4)에 의해 $\int fg\,w$는 절대수렴한다. 영함수는 $C_w(J)$에 든다. $f, g \in C_w(J)$이고 $a$, $b$가 실수이면
$$
\begin{aligned}
(af + bg)^2 w &= a^2 f^2 w + 2ab\,fg\,w \\
&\quad + b^2 g^2 w
\end{aligned}
$$
의 이상적분이 수렴하므로 $af + bg \in C_w(J)$이다. 따라서 $C_w(J)$는 $J$에서 $\mathbb{R}$로의 함수 전체의 벡터공간([[real-function-space|실숫값 함수의 공간]])의 [[subspace|부분공간]]이다.

내적의 조건을 본다. 대칭은 $fg = gf$에서, 첫째 자리에 대한 선형성은 이상적분의 선형성에서 나온다. $f^2 w \ge 0$이므로 $\langle f, f \rangle_w \ge 0$이다. $f$가 영함수가 아니면 $f(x_0) \ne 0$인 $x_0 \in J$가 있고, $f$가 $x_0$에서 연속이므로 $x_0$ 가까이에 $f(x_1) \ne 0$인 $x_1 \in J^\circ$가 있다. $c = \frac{1}{2}f(x_1)^2 w(x_1) > 0$으로 두면 $f^2 w$의 연속에 의해 $x_1$을 품는 닫힌구간 $[d, e] \subseteq J^\circ$($d < e$)에서 $f^2 w \ge c$이다. [[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (6)에 의해 $\langle f, f \rangle_w \ge \int_d^e f^2 w \ge c\,(e - d) > 0$이다.

끝으로 $k$가 $0$ 이상인 정수이면 $x^k w_\alpha(x) = x^{(\alpha + k + 1) - 1}\exp(-x)$이고 $\alpha + k + 1 > 0$이므로, [[gamma-function|감마함수]]의 (1)에 의해
$$
\int_0^\infty x^k\,w_\alpha(x)\,dx = \Gamma(\alpha + k + 1)
$$
이다. 다항함수의 제곱은 다항함수이므로 다항함수는 모두 $C_{w_\alpha}([0, \infty))$에 든다. 이 식에 의해 아래에 나오는 다항함수와 $w_\alpha$의 곱의 이상적분은 모두 수렴한다.

**2의 증명.** $x^n$의 계수는 $k = n$인 항의 $(-1)^n/n!$이고, $x = 0$에서의 값은 $k = 0$인 항의 계수이다.

**3의 증명.** $\operatorname{Lag}^{(\alpha)}_n$의 $x^k$의 계수를 $c_k$, $q$의 $x^k$의 계수를 $b_k$라 하면 $0 \le k \le n - 1$에서
$$
b_k = (-1)^k\,\frac{(\alpha + k + 2)^{\overline{n-1-k}}}{(n - 1 - k)!\,k!}
$$
이다. $b_{-1} = b_n = 0$으로 둔다.

$0 \le k \le n - 1$이면 $(k + 1)c_{k+1} = (-1)^{k+1}\frac{(\alpha + k + 2)^{\overline{n-k-1}}}{(n - k - 1)!\,k!} = -b_k$이므로 $(\operatorname{Lag}^{(\alpha)}_n)' = -q$이다.

$x\,q' + (\alpha + 1 - x)\,q$의 $x^k$의 계수는 $(\alpha + k + 1)\,b_k - b_{k-1}$이다. [[rising-factorial|올림 계승]]의 (1)에 의해 $(\alpha + k + 1)(\alpha + k + 2)^{\overline{n-1-k}} = (\alpha + k + 1)^{\overline{n-k}}$이므로 $0 \le k \le n - 1$에서 $(\alpha + k + 1)\,b_k = (n - k)\,c_k$이고, $k = n$이면 두 쪽이 모두 $0$이다. $1 \le k \le n$이면
$$
\begin{aligned}
-b_{k-1} &= (-1)^k\,\frac{(\alpha + k + 1)^{\overline{n-k}}}{(n - k)!\,(k - 1)!} \\
&= k\,c_k
\end{aligned}
$$
이고, $k = 0$이면 두 쪽이 모두 $0$이다. 더하면 $0 \le k \le n$에서 계수는 $n\,c_k$이다.

$y = \operatorname{Lag}^{(\alpha)}_n$이라 하자. $n = 0$이면 $y$는 상수함수이므로 방정식이 성립한다. $n \ge 1$이면 $q = -y'$을 첫 식에 넣어 $-x\,y'' - (\alpha + 1 - x)\,y' = n\,y$를 얻는다.

**4의 증명.** $(0, \infty)$에서 [[real-power|양수의 실수 거듭제곱]]의 (7)의 (ii)와 곱의 미분법에 의해 $(w_{\alpha+1})'(x) = w_\alpha(x)(\alpha + 1 - x)$이고 $w_{\alpha+1}(x) = x\,w_\alpha(x)$이다. 따라서 $n \ge 1$이면 (3)에 의해
$$
(w_{\alpha+1}\,q)' = n\,w_\alpha \operatorname{Lag}^{(\alpha)}_n \qquad (\ast)
$$
이다. $n$에 대한 귀납법으로, 모든 $\alpha > -1$에서 $w_{\alpha+n}$이 $n$번 미분가능하고 $(w_{\alpha+n})^{(n)} = n!\,w_\alpha \operatorname{Lag}^{(\alpha)}_n$임을 보인다. $n = 0$이면 분명하다. $n - 1$에서 성립하면 $w_{\alpha+n} = w_{(\alpha+1)+(n-1)}$의 $n - 1$계 도함수는 $(n - 1)!\,w_{\alpha+1}\,q$이고, 이것을 한 번 더 미분하면 $(\ast)$에 의해 $n!\,w_\alpha \operatorname{Lag}^{(\alpha)}_n$이다([[higher-derivative|고계 도함수]]의 (2), (1)).

**5의 증명.** $n \ge 1$이라 하고 $v = w_{\alpha+1}\,q$로 둔다. $pv$는 $x^{\alpha+1+k}\exp(-x)$($k \ge 0$은 정수)들의 일차결합이고 $\alpha + 1 + k > 0$이므로, [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (3)과 (6)에 의해 $0$의 오른쪽과 $\infty$에서 모두 $0$으로 수렴한다. $(\ast)$와 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)의 (ii)에 의해
$$
\begin{aligned}
&\int_0^\infty \operatorname{Lag}^{(\alpha)}_n\,p\;w_\alpha = \frac{1}{n}\int_0^\infty p\,v' \\
&\quad = -\frac{1}{n}\int_0^\infty \operatorname{Lag}^{(\alpha+1)}_{n-1}\,p'\;w_{\alpha+1}
\end{aligned}
$$
이다. $n = 0$이면 보일 것이 없고, $n - 1$에서 모든 $\alpha > -1$과 모든 다항함수에 대하여 성립하면 오른쪽에 귀납 가정을 $p'$과 $\alpha + 1$로 쓴다. $(p')^{(n-1)} = p^{(n)}$이므로([[higher-derivative|고계 도함수]]의 (4)) $n$에서도 성립한다.

**6의 증명.** $p$가 영함수이거나 차수가 $n$보다 작으면 $p^{(n)}$은 영함수이므로([[higher-derivative|고계 도함수]]의 (8)의 (ii)) (5)에 의해 적분은 $0$이다. $p = \operatorname{Lag}^{(\alpha)}_n$이면 (2)에 의해 $p^{(n)}$은 값이 $n! \cdot (-1)^n/n! = (-1)^n$인 상수함수이므로
$$
\begin{aligned}
\lVert \operatorname{Lag}^{(\alpha)}_n \rVert_{w_\alpha}^2 &= \frac{1}{n!}\int_0^\infty w_{\alpha+n} \\
&= \frac{\Gamma(\alpha + n + 1)}{n!}
\end{aligned}
$$
이다.

$f$가 마지막 문장과 같다고 하자. $f$의 최고차계수를 $(-1)^n/n!$으로 나눈 수를 $c$로 두면 $h = f - c \operatorname{Lag}^{(\alpha)}_n$은 영함수이거나 차수가 $n$보다 작다. $f$와 $\operatorname{Lag}^{(\alpha)}_n$이 모두 $h$와 직교하므로 $\langle h, h \rangle_{w_\alpha} = 0$이다. 내적의 조건에 의해 $h$는 $[0, \infty)$에서 $0$이고, 서로 다른 무한히 많은 실수에서 $0$인 다항함수는 영함수이다([[coefficients-of-polynomial-function|다항함수의 계수와 차수]]의 (7)의 (i)).

**7의 증명.** 처음 둘은 정의에서 나온다. $n \ge 1$이라 하고 $x^k$의 계수를 비교한다. $\operatorname{Lag}^{(\alpha)}_m$의 $x^k$의 계수를 $c^{m}_k$로 쓰고 $k < 0$이거나 $k > m$이면 $0$으로 둔다. 보일 것은 $0 \le k \le n + 1$에서
$$
\begin{aligned}
(n + 1)\,c^{n+1}_k &= (2n + \alpha + 1)\,c^n_k - c^n_{k-1} \\
&\quad - (n + \alpha)\,c^{n-1}_k
\end{aligned}
$$
이다.

$0 \le k \le n - 1$이면
$$
e = (-1)^k\,\frac{(\alpha + k + 1)^{\overline{n-1-k}}}{k!\,(n + 1 - k)!}
$$
로 둔다. 올림 계승의 (1)에 의해
$$
\begin{aligned}
c^{n+1}_k &= e\,(\alpha + n)(\alpha + n + 1), \\
c^n_k &= e\,(\alpha + n)(n + 1 - k), \\
c^n_{k-1} &= -e\,(\alpha + n)\,k\,(\alpha + k), \\
c^{n-1}_k &= e\,(n + 1 - k)(n - k)
\end{aligned}
$$
이다(셋째 줄은 $k = 0$이면 두 쪽이 모두 $0$이다). 오른쪽을 $e\,(\alpha + n)$으로 묶으면 남는 인수는
$$
\begin{aligned}
&(2n + \alpha + 1)(n + 1 - k) + k(\alpha + k) \\
&\qquad - (n + 1 - k)(n - k) \\
&\quad = (n + 1 - k)(n + \alpha + 1 + k) \\
&\qquad + k(\alpha + k) \\
&\quad = (n + 1)(n + \alpha + 1)
\end{aligned}
$$
이므로 왼쪽과 같다.

$k = n$이면 $c^{n-1}_n = 0$, $c^n_n = \frac{(-1)^n}{n!}$, $c^n_{n-1} = -\frac{(-1)^n\,n(\alpha + n)}{n!}$, $c^{n+1}_n = \frac{(-1)^n(\alpha + n + 1)}{n!}$이고
$$
\begin{aligned}
&(2n + \alpha + 1) + n(\alpha + n) \\
&\quad = (n + 1)(\alpha + n + 1)
\end{aligned}
$$
이므로 성립한다. $k = n + 1$이면 왼쪽은 $(n + 1)\frac{(-1)^{n+1}}{(n + 1)!}$이고 오른쪽은 $-c^n_n$이므로 같다.

**8의 증명.** $r = 0$이면 $n \ge 1$인 항이 모두 $0$이다. $0 < r < 1$이라 하고 $a_n = r^n \lVert \operatorname{Lag}^{(\alpha)}_n \rVert_{w_\alpha}$로 두면 (6)에 의해 $a_n > 0$이다. [[gamma-functional-equation|감마함수의 점화식과 계승]]의 (1)에 의해
$$
\frac{a_{n+1}}{a_n} = r\,\sqrt{\frac{n + \alpha + 1}{n + 1}}
$$
이고, 이것은 $n$이 커질 때 $r$로 수렴한다. $r < 1$이므로 [[ratio-test-for-series|급수의 비 판정법]]의 (2)에 의해 급수가 수렴한다.
:::

## 예시와 반례

:::example[α = 0 인 처음 네 다항식]
올림 계승이 $(k + 1)^{\overline{n-k}} = n!/k!$이 되므로 계수가 간단합니다.
$$
\begin{aligned}
\operatorname{Lag}^{(0)}_0(x) &= 1, \\
\operatorname{Lag}^{(0)}_1(x) &= 1 - x, \\
\operatorname{Lag}^{(0)}_2(x) &= \tfrac{1}{2}(x^2 - 4x + 2), \\
\operatorname{Lag}^{(0)}_3(x) &= \tfrac{1}{6}(-x^3 + 9x^2 - 18x + 6)
\end{aligned}
$$
$\int_0^\infty x^k \exp(-x)\,dx = k!$을 쓰면 직교를 손으로 확인할 수 있습니다.
$$
\begin{aligned}
&\int_0^\infty (1 - x)(x^2 - 4x + 2)\exp(-x)\,dx \\
&\quad = -3! + 5 \cdot 2! - 6 \cdot 1! + 2 = 0
\end{aligned}
$$
노름은 모두 $1$입니다.
:::

:::example[0 가까이에서 한없이 커지는 가중치]
$\alpha = -\frac{1}{2}$이면 $w_\alpha(x) = \exp(-x)/\sqrt{x}$는 $0$ 가까이에서 유계가 아니지만 정의와 결과는 그대로입니다. $\operatorname{Lag}^{(-1/2)}_1(x) = \frac{1}{2} - x$의 노름의 제곱은 (6)에 의해 $\Gamma(\frac{3}{2}) = \frac{\sqrt{\pi}}{2}$입니다. 직접 계산하면 $\Gamma(\frac{1}{2}) = \sqrt{\pi}$, $\Gamma(\frac{3}{2}) = \frac{1}{2}\sqrt{\pi}$, $\Gamma(\frac{5}{2}) = \frac{3}{4}\sqrt{\pi}$이므로
$$
\begin{aligned}
&\int_0^\infty \bigl(\tfrac{1}{4} - x + x^2\bigr)\frac{\exp(-x)}{\sqrt{x}}\,dx \\
&\quad = \bigl(\tfrac{1}{4} - \tfrac{1}{2} + \tfrac{3}{4}\bigr)\sqrt{\pi} = \frac{\sqrt{\pi}}{2}
\end{aligned}
$$
입니다.
:::

:::counterexample[가중 적분이 수렴하지만 C_w 에 들지 않는 함수]
$\alpha = 0$일 때 $f(x) = \exp(x/2)$는 $[0, \infty)$에서 연속이고 $\int_0^\infty f\,w_0 = \int_0^\infty \exp(-x/2)\,dx = 2$입니다. 그러나 $f^2 w_0$은 값이 $1$인 상수함수여서 이상적분이 수렴하지 않습니다. 따라서 $f \notin C_{w_0}([0, \infty))$이고 $f$의 노름은 말할 수 없습니다. 유계인 닫힌구간의 연속함수에는 이런 구별이 필요 없었습니다.
:::

## 확인 질문

:::check[x³ 과의 적분]
(5)를 써서 $\int_0^\infty \operatorname{Lag}^{(0)}_2(x)\,x^3 \exp(-x)\,dx$를 구하십시오.

**답.** $p(x) = x^3$의 이계도함수는 $6x$이므로 값은 $\frac{1}{2}\int_0^\infty 6x \cdot x^2 \exp(-x)\,dx = 3 \cdot 3! = 18$입니다. 계수로 직접 계산해도 $\frac{1}{2}(5! - 4 \cdot 4! + 2 \cdot 3!) = \frac{1}{2}(120 - 96 + 12) = 18$입니다.
:::

:::check[점화식으로 셋째 다항식 구하기]
$\alpha = 0$일 때 $\operatorname{Lag}^{(0)}_1$과 $\operatorname{Lag}^{(0)}_2$에서 $\operatorname{Lag}^{(0)}_3$을 구하십시오.

**답.** (7)에 $n = 2$를 넣으면
$$
\begin{aligned}
&3 \operatorname{Lag}^{(0)}_3(x) \\
&\quad = (5 - x) \cdot \tfrac{1}{2}(x^2 - 4x + 2) \\
&\qquad - 2(1 - x) \\
&\quad = \tfrac{1}{2}(-x^3 + 9x^2 - 18x + 6)
\end{aligned}
$$
입니다. $3$으로 나누면 위의 예와 같습니다.
:::
