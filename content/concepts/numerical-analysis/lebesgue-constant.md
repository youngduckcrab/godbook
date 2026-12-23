---
title: 르베그 상수
title_en: The Lebesgue Constant
aliases: [보간의 르베그 상수, 보간 작용소의 노름, 보간의 안정성, 체비쇼프 마디의 르베그 상수, 같은 간격 마디의 르베그 상수, Lebesgue constant, Lebesgue constant of interpolation]
kind: theorem
field: numerical-analysis
msc: ["41A05", "65D05", "41A10"]
level: undergrad
summary: 라그랑주 다항함수의 절댓값의 합의 최댓값인 르베그 상수를 정의하고, 그것이 보간의 작용소 노름이며 보간다항식이 최량 근사보다 얼마나 나쁠 수 있는지를 누른다는 것을 증명한다. 같은 간격 마디에서는 지수로 커지고 체비쇼프 마디에서는 로그로만 커지며, 같은 간격 마디로는 보간다항식이 유계도 아닌 연속함수가 있다.
requires: [polynomial-interpolation, interpolation-error-formula, best-uniform-approximation, bernstein-polynomials, minimality-of-chebyshev-polynomials, chebyshev-polynomials, polynomial-function, finite-sums-of-functions, coefficients-of-polynomial-function, series-indexed-from-zero, finite-sums-in-a-ring, linearity-and-order-of-finite-sums, finite-product-of-reals, factorial-from-zero, binomial-coefficient, binomial-theorem, normed-space, space-of-bounded-functions-is-banach, bounded-linear-operator, space-of-bounded-operators, uniform-boundedness-principle, separable-normed-space, partition-of-an-interval, lipschitz-continuity, cosine-and-sine, definition-of-pi, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, inverse-cosine, chain-rule, derivative-and-monotonicity, natural-logarithm, integrals-with-logarithm-and-exponential, limits-of-exponential-logarithm-and-powers, extreme-value-theorem, archimedean-property, square-root-exists, limit-of-sequence, interval, absolute-value, triangle-inequality]
proof: full
sources:
  - ref: demanet-townsend-extrapolation
    loc: "2. How bad is equally spaced polynomial interpolation?, Definition 2.1 (p.7) 과 그 뒤의 글 (p.8–9)"
    checked: original
    note: "정의는 Definition 2.1 이고 구간은 [−1, 1], 마디는 N + 1 개이다. (2)의 (i)은 p.8–9 의 부등식이며 출처는 다른 책으로 증명을 돌린다. (4)의 아래 어림은 출처가 인용만 하는 2^{N−2}/N² < Λ_N 과 같은 수이고, 출처는 위쪽 어림 2^{N+3}/N 도 적는다. (5)의 자리에 출처는 더 좋은 어림 (2/π)log(N + 1) + 1 을 다른 문헌에서 인용한다. 이 항목의 (4), (5)는 그 문헌을 쓰지 않고 직접 증명한 것이고, (5)의 상수는 출처의 것보다 크다. 출처는 마디에서의 값이 1 이하이고 어느 점에서 르베그 상수를 이루는 다항식이 있다는 것을 p.10 에서 쓴다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
마디의 열, 라그랑주 다항함수 $\ell_j$와 보간다항식 $P_X f$는 [[polynomial-interpolation|다항식 보간과 라그랑주 꼴]]의 것이고, $\lVert \cdot \rVert_\infty$, $E_n(f)$는 [[best-uniform-approximation|고른 노름의 최량 근사]], 체비쇼프 마디는 [[minimality-of-chebyshev-polynomials|체비쇼프 다항식의 극값 성질]]의 (3), 유계 작용소와 $\lVert \cdot \rVert_{\mathrm{op}}$는 [[bounded-linear-operator|유계 작용소와 작용소 노름]]의 것이다. $a < b$는 실수, $n \ge 0$은 정수이고, $X = (x_0, \dots, x_n)$은 $[a, b]$의 원소로 된 마디의 열이다. $[a, b]$ 위의 연속함수의 공간 $C([a, b], \mathbb{R})$에는 고른 노름을 준다.

**르베그 상수.** $x$에서의 값이 $\sum_{j=0}^{n} |\ell_j(x)|$인 함수는 연속이므로 $[a, b]$에서 최댓값을 갖는다.
$$
\operatorname{Leb}(X) = \max_{a \le x \le b}\ \sum_{j=0}^{n} |\ell_j(x)|
$$
를 $[a, b]$에서의 $X$의 **르베그 상수**(Lebesgue constant)라 한다.

다음이 성립한다. $f$는 $C([a, b], \mathbb{R})$의 원소이다.

1. (작용소 노름) $f$를 $P_X f$의 $[a, b]$로의 제한으로 보내는 함수 $\mathsf{I}_X : C([a, b], \mathbb{R}) \to C([a, b], \mathbb{R})$는 유계 작용소이고
   $$
   \lVert \mathsf{I}_X \rVert_{\mathrm{op}} = \operatorname{Leb}(X) \ge 1
   $$
   이다.
2. (보간의 오차와 안정성)
   - (i) $\lVert f - P_X f \rVert_\infty \le \bigl(1 + \operatorname{Leb}(X)\bigr)E_n(f)$이다.
   - (ii) $\varepsilon \ge 0$이고 실수 $y_0, \dots, y_n$이 모든 $j$에서 $|y_j - f(x_j)| \le \varepsilon$이며, $q \in \mathcal{P}_n$이 모든 $j$에서 $q(x_j) = y_j$이면 $\lVert q - P_X f \rVert_\infty \le \operatorname{Leb}(X)\,\varepsilon$이다.
3. (구간 옮기기) $\alpha \ne 0$과 $\beta$가 실수이고 $\varphi(x) = \alpha x + \beta$가 $[a, b]$를 $[c, d]$로 옮기는 전단사이면, $[c, d]$에서의 $(\varphi(x_0), \dots, \varphi(x_n))$의 르베그 상수는 $\operatorname{Leb}(X)$와 같다.
4. (같은 간격 마디) $n \ge 1$이고 $x_j = a + j(b - a)/n$이면
   $$
   \operatorname{Leb}(X) \ge \frac{2^n}{4n^2}
   $$
   이다.
5. (체비쇼프 마디) $x_0, \dots, x_n$이 $[a, b]$의 체비쇼프 마디이면
   $$
   \operatorname{Leb}(X) \le 4 + \frac{4}{\pi}\bigl(1 + \ln(n + 1)\bigr)
   $$
   이다.
6. (립시츠 연속인 함수의 체비쇼프 보간) $f$의 립시츠 상수가 $L$이고, $n \ge 1$이며 $X$가 체비쇼프 마디의 열이면
   $$
   \begin{aligned}
   &\lVert f - P_X f \rVert_\infty \\
   &\quad \le \Bigl(5 + \frac{4}{\pi}\bigl(1 + \ln(n + 1)\bigr)\Bigr) \\
   &\qquad\quad \cdot \frac{L(b - a)}{2\sqrt{n}}
   \end{aligned}
   $$
   이다. 따라서 모든 양수 $\varepsilon$에 대하여 자연수 $N$이 있어, $n \ge N$이면 $n + 1$개의 체비쇼프 마디에서의 $f$의 보간다항식과 $f$의 차의 고른 노름은 $\varepsilon$보다 작다.
7. (같은 간격 마디에서 유계가 아닌 보간) 자연수 $n$마다 $X_n$을 $x_j = a + j(b - a)/n$ ($0 \le j \le n$)인 마디의 열이라 하자. $f \in C([a, b], \mathbb{R})$가 있어, 모든 실수 $M$에 대하여 $\lVert P_{X_n} f \rVert_\infty > M$인 자연수 $n$이 있다.
:::

:::english
Sequences of nodes, the Lagrange polynomials $\ell_j$ and the interpolating polynomial $P_X f$ are those of the entry on polynomial interpolation and the Lagrange form; $\lVert \cdot \rVert_\infty$ and $E_n(f)$ are those of the entry on best uniform approximation, Chebyshev nodes those of (3) of the entry on extremal properties of Chebyshev polynomials, and bounded operators and $\lVert \cdot \rVert_{\mathrm{op}}$ those of the entry on bounded operators and the operator norm. Let $a < b$ be real numbers, $n \ge 0$ an integer, and $X = (x_0, \dots, x_n)$ a sequence of nodes in $[a, b]$. The space $C([a, b], \mathbb{R})$ of continuous functions on $[a, b]$ carries the uniform norm.

**Lebesgue constant.** The function whose value at $x$ is $\sum_{j=0}^{n} |\ell_j(x)|$ is continuous, so it has a maximum on $[a, b]$. The number
$$
\operatorname{Leb}(X) = \max_{a \le x \le b}\ \sum_{j=0}^{n} |\ell_j(x)|
$$
is called the **Lebesgue constant** of $X$ on $[a, b]$.

The following hold. $f$ is an element of $C([a, b], \mathbb{R})$.

1. (Operator norm) The function $\mathsf{I}_X : C([a, b], \mathbb{R}) \to C([a, b], \mathbb{R})$ carrying $f$ to the restriction of $P_X f$ to $[a, b]$ is a bounded operator, and
   $$
   \lVert \mathsf{I}_X \rVert_{\mathrm{op}} = \operatorname{Leb}(X) \ge 1.
   $$
2. (Error and stability of interpolation)
   - (i) $\lVert f - P_X f \rVert_\infty \le \bigl(1 + \operatorname{Leb}(X)\bigr)E_n(f)$.
   - (ii) Let $\varepsilon \ge 0$, let the real numbers $y_0, \dots, y_n$ satisfy $|y_j - f(x_j)| \le \varepsilon$ for all $j$, and let $q \in \mathcal{P}_n$ satisfy $q(x_j) = y_j$ for all $j$. Then $\lVert q - P_X f \rVert_\infty \le \operatorname{Leb}(X)\,\varepsilon$.
3. (Moving the interval) If $\alpha \ne 0$ and $\beta$ are real and $\varphi(x) = \alpha x + \beta$ is a bijection of $[a, b]$ onto $[c, d]$, then the Lebesgue constant of $(\varphi(x_0), \dots, \varphi(x_n))$ on $[c, d]$ equals $\operatorname{Leb}(X)$.
4. (Equally spaced nodes) If $n \ge 1$ and $x_j = a + j(b - a)/n$, then
   $$
   \operatorname{Leb}(X) \ge \frac{2^n}{4n^2}.
   $$
5. (Chebyshev nodes) If $x_0, \dots, x_n$ are the Chebyshev nodes of $[a, b]$, then
   $$
   \operatorname{Leb}(X) \le 4 + \frac{4}{\pi}\bigl(1 + \ln(n + 1)\bigr).
   $$
6. (Chebyshev interpolation of Lipschitz functions) If $L$ is a Lipschitz constant of $f$, $n \ge 1$, and $X$ is the sequence of Chebyshev nodes, then
   $$
   \begin{aligned}
   &\lVert f - P_X f \rVert_\infty \\
   &\quad \le \Bigl(5 + \frac{4}{\pi}\bigl(1 + \ln(n + 1)\bigr)\Bigr) \\
   &\qquad\quad \cdot \frac{L(b - a)}{2\sqrt{n}}.
   \end{aligned}
   $$
   Hence for every positive $\varepsilon$ there is a natural number $N$ such that for $n \ge N$ the uniform norm of the difference between $f$ and its interpolating polynomial at the $n + 1$ Chebyshev nodes is less than $\varepsilon$.
7. (Unbounded interpolation at equally spaced nodes) For each natural number $n$ let $X_n$ be the sequence of nodes $x_j = a + j(b - a)/n$ ($0 \le j \le n$). There is $f \in C([a, b], \mathbb{R})$ such that for every real $M$ there is a natural number $n$ with $\lVert P_{X_n} f \rVert_\infty > M$.
:::

## 직관

마디에서 잰 값이 하나만 $\varepsilon$만큼 틀려도 보간다항식은 $\varepsilon\,\ell_j$만큼 바뀝니다. 마디에서는 틀린 만큼만 바뀌지만 마디 사이에서는 $\ell_j$가 클 수 있어 훨씬 많이 바뀔 수 있습니다. 모든 값이 가장 나쁜 쪽으로 $\varepsilon$씩 틀렸을 때 바뀌는 양의 최댓값이 $\operatorname{Leb}(X)\,\varepsilon$입니다.

르베그 상수는 마디만으로 정해지고 $f$와 상관없습니다. 그래서 (2)의 (i)은 보간의 오차를 두 몫으로 나눕니다. $E_n(f)$는 $f$가 다항식에 얼마나 가까운지를, $1 + \operatorname{Leb}(X)$는 마디를 얼마나 잘 놓았는지를 말합니다.

같은 간격으로 놓은 마디는 자연스러워 보이지만 끝 쪽의 마디 사이에서 $\ell_j$가 아주 큽니다. 체비쇼프 마디는 원둘레 위에 고르게 놓은 점을 지름에 내린 것이라 끝으로 갈수록 촘촘합니다. 각 $\theta$로 보면 마디가 고르고, $\ell_j$의 크기는 각의 거리에 반비례하는 수로 눌립니다. 그것을 더하면 조화 합이 되어 로그가 나옵니다.

(7)은 같은 간격 마디에서 나쁜 일이 실제로 일어난다는 말입니다. 르베그 상수가 유계가 아니면, 고른 유계 원리가 모든 $n$에 걸쳐 나쁜 함수 하나를 줍니다. 이 증명은 그런 함수를 식으로 보여 주지는 않습니다.

## 증명

:::idea
(1)과 (2)는 라그랑주 꼴 $P_X f = \sum f(x_j)\ell_j$에서 바로 나온다. (4)는 $[0, n]$으로 옮겨 $x = \tfrac{1}{2}$에서 $|\ell_j|$를 이항계수로 아래에서 누른다. (5)는 $x = \cos\theta$로 두고 $|\ell_j|$를 각의 거리로 누른다. (6)은 번스타인 다항식의 어림을 (2)에 넣고, (7)은 고른 유계 원리를 쓴다.
:::

:::hint
(1)에서 $\operatorname{Leb}(X)$를 이루는 점 $x_*$를 잡고, $x_j$에서의 값이 $\ell_j(x_*)$의 부호인 꺾은선 함수를 보간해 보라.
:::

:::hint
(5)에서 $x_j = \cos\theta_j$, $M = n + 1$이면 $|\ell_j(\cos\theta)| = |\cos M\theta|\sin\theta_j/(M|\cos\theta - \cos\theta_j|)$이다. $\sin\theta_j \le \sin\theta + \sin\theta_j$를 쓰고 합과 차를 곱으로 바꾸어 보라.
:::

:::hint
(5)에서 $\theta$의 왼쪽에 있는 $\theta_j$를 가까운 것부터 세면 $k$번째까지의 거리는 얼마 이상인가?
:::

:::proof
다항함수는 연속함수이고([[finite-sums-of-functions|함수의 유한 합]]의 (7)(i)) 연속함수의 절댓값과 유한 합은 연속이므로 정의의 최댓값이 있다([[extreme-value-theorem|최대·최소 정리]]).

**(1).** 다항식 보간과 라그랑주 꼴의 (3)(i)에 의해 $\mathsf{I}_X$는 선형이다. $x \in [a, b]$에서
$$
\begin{aligned}
|P_X f(x)| &\le \sum_{j=0}^{n} |f(x_j)|\,|\ell_j(x)| \\
&\le \operatorname{Leb}(X)\,\lVert f \rVert_\infty
\end{aligned}
$$
이므로 $\mathsf{I}_X$는 유계 작용소이고 유계 작용소와 작용소 노름의 (2)(ii)에 의해 $\lVert \mathsf{I}_X \rVert_{\mathrm{op}} \le \operatorname{Leb}(X)$이다. 거꾸로 $\operatorname{Leb}(X) = \sum_j |\ell_j(x_*)|$인 $x_* \in [a, b]$를 잡고, $\ell_j(x_*) \ge 0$이면 $s_j = 1$, 아니면 $s_j = -1$로 두자. $\{a, b, x_0, \dots, x_n\}$은 $[a, b]$의 분할이고, [[interpolation-error-formula|보간 오차의 식과 꺾은선 보간]]의 (6)에 의해 $x_j$에서의 값이 $s_j$이고 $a$나 $b$가 마디가 아니면 거기에서의 값이 $1$인 꺾은선 함수 $g$가 있다. 작은 구간 $[u, v]$의 점 $x$에서 $g(x)$는 $g(u)$와 $g(v)$에 합이 $1$인 $0$ 이상의 무게 $(v - x)/(v - u)$, $(x - u)/(v - u)$를 곱해 더한 수이므로 $|g(x)| \le 1$이다. 그러므로 $\lVert g \rVert_\infty \le 1$이고
$$
\begin{aligned}
\lVert \mathsf{I}_X \rVert_{\mathrm{op}} &\ge |P_X g(x_*)| \\
&= \sum_{j=0}^{n} s_j\ell_j(x_*) \\
&= \operatorname{Leb}(X)
\end{aligned}
$$
이다. 또 다항식 보간과 라그랑주 꼴의 (3)(ii)에 의해 $\sum_j \ell_j(x_*) = 1$이므로 $\operatorname{Leb}(X) \ge 1$이다.

**(2).** (i) $p \in \mathcal{P}_n$이 $f$의 최량 근사라 하자(고른 노름의 최량 근사의 (1)). $P_X p = p$이므로 $f - P_X f = (f - p) - P_X(f - p)$이고, (1)에 의해 $\lVert f - P_X f \rVert_\infty \le (1 + \operatorname{Leb}(X))\lVert f - p \rVert_\infty$이다. (ii) $q - P_X f = \sum_j (y_j - f(x_j))\ell_j$이므로 $[a, b]$에서 절댓값이 $\varepsilon\sum_j|\ell_j(x)|$ 이하이다.

**(3).** $\varphi(x_j)$는 서로 다르므로 마디의 열을 이룬다. 그 $j$번째 라그랑주 다항함수의 $\varphi(x)$에서의 값은 $i \ne j$마다
$$
\frac{\varphi(x) - \varphi(x_i)}{\varphi(x_j) - \varphi(x_i)} = \frac{x - x_i}{x_j - x_i}
$$
를 하나씩 놓고 곱한 수이고 $\ell_j(x)$와 같다. $x$가 $[a, b]$를 움직이면 $\varphi(x)$는 $[c, d]$ 전체를 움직이므로 두 최댓값이 같다.

**(4).** (3)에 의해 $[a, b] = [0, n]$, $x_j = j$로 두어도 된다. $\mathsf{w}_X(\tfrac{1}{2}) = \tfrac{1}{2}(\tfrac{1}{2} - 1) \cdots (\tfrac{1}{2} - n)$이다. $|\tfrac{1}{2} - 0| = |\tfrac{1}{2} - 1| = \tfrac{1}{2}$이고 $2 \le i \le n$이면 $|\tfrac{1}{2} - i| = i - \tfrac{1}{2} \ge i - 1$이므로 $|\mathsf{w}_X(\tfrac{1}{2})| \ge \tfrac{1}{4}(n-1)!$이다. $0 \le j \le n$이면 $|\tfrac{1}{2} - j| \le n$이므로
$$
\begin{aligned}
|\mathsf{w}_{X,j}(\tfrac{1}{2})| &= \frac{|\mathsf{w}_X(\tfrac{1}{2})|}{|\tfrac{1}{2} - j|} \\
&\ge \frac{(n-1)!}{4n}
\end{aligned}
$$
이다. 한편 $\mathsf{w}_{X,j}(j)$는 $i \ne j$인 $j - i$의 곱이고 절댓값이 $j!\,(n - j)!$이다. [[binomial-coefficient|이항계수]]의 (2)와 (6)에 의해 $j!\,(n-j)!\,C(n, j) = n!$이므로
$$
\begin{aligned}
|\ell_j(\tfrac{1}{2})| &\ge \frac{(n-1)!}{4n\,j!\,(n-j)!} \\
&= \frac{C(n, j)}{4n^2}
\end{aligned}
$$
이다. [[binomial-theorem|이항정리]]의 (1)에 $1$과 $1$을 넣으면 $\sum_{j=0}^{n} C(n, j) = 2^n$이므로 $\operatorname{Leb}(X) \ge \sum_j|\ell_j(\tfrac{1}{2})| \ge 2^n/(4n^2)$이다.

**(5).** $[-1, 1]$의 체비쇼프 마디를 $\varphi(y) = \tfrac{a+b}{2} + \tfrac{b-a}{2}y$로 옮기면 $[a, b]$의 체비쇼프 마디이므로 (3)에 의해 $[a, b] = [-1, 1]$로 두어도 된다. $M = n + 1$, $\theta_j = (2j + 1)\pi/(2M)$이라 하면 $x_j = \cos\theta_j$이고 $0 < \theta_0 < \cdots < \theta_n < \pi$이며 이웃한 두 수의 차는 $\pi/M$이다. $x \in [-1, 1]$이 마디이면 $\sum_j|\ell_j(x)| = 1$이고 어림이 성립한다. $x$가 마디가 아니라 하고 $x = \cos\theta$, $0 \le \theta \le \pi$로 쓰자([[inverse-cosine|아크코사인]]의 (1)(iv)).

*$\ell_j$의 식.* 체비쇼프 다항식의 극값 성질의 (3)(i)에 의해 $\mathsf{w}_X = 2^{-n}\operatorname{Cheb}_M$이다. $\operatorname{Cheb}_M(\cos\tau) = \cos(M\tau)$를 $\tau = \theta_j$에서 [[chain-rule|연쇄 법칙]]으로 미분하면 $-\sin\theta_j\operatorname{Cheb}_M'(x_j) = -M\sin(M\theta_j)$이다. $M\theta_j = \pi/2 + j\pi$이므로 $|\sin(M\theta_j)| = 1$이고, $\sin\theta_j > 0$이다. 다항식 보간과 라그랑주 꼴의 (5)(ii)에 넣으면
$$
|\ell_j(x)| = \frac{|\cos(M\theta)|\sin\theta_j}{M\,|\cos\theta - \cos\theta_j|}
$$
이다.

*각의 거리로 누르기.* $d_j = |\theta - \theta_j|$로 두면 $0 < d_j < \pi$이다. $\sigma_j = \tfrac{1}{2}(\theta + \theta_j)$라 하면 $0 < \sigma_j < \pi$이므로 $\sin\sigma_j > 0$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)를 $\sigma_j$와 $\tfrac{1}{2}(\theta - \theta_j)$에 쓰면
$$
\begin{aligned}
|\cos\theta - \cos\theta_j| &= 2\sin\sigma_j\sin\tfrac{d_j}{2}, \\
\sin\theta + \sin\theta_j &= 2\sin\sigma_j\cos\tfrac{d_j}{2}
\end{aligned}
$$
이다. $\sin\theta \ge 0$이므로 $\sin\theta_j \le 2\sin\sigma_j\cos(d_j/2)$이고
$$
|\ell_j(x)| \le \frac{|\cos(M\theta)|}{M} \cdot \frac{\cos(d_j/2)}{\sin(d_j/2)}
$$
이다. $0 < u < \pi/2$이면 $u\cos u \le \sin u$이다. $\sin u - u\cos u$는 $u = 0$에서 $0$이고 도함수 $u\sin u$가 $0 \le u \le \pi/2$에서 $0$ 이상이기 때문이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)). $u = d_j/2$로 두면
$$
|\ell_j(x)| \le \frac{2\,|\cos(M\theta)|}{M d_j}
$$
이다. 이 부등식을 (나)라 하자. $|\cos(M\theta)| = |\cos(M\theta) - \cos(M\theta_j)| \le M d_j$이므로([[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (3)) (나)의 오른쪽은 언제나 $2$ 이하이다.

*더하기.* $\theta_j < \theta$인 $j$를 $\theta$에 가까운 것부터 세면 $k$번째 것은 첫째 것에서 $(k - 1)\pi/M$만큼 떨어져 있으므로 $d_j \ge (k - 1)\pi/M$이다. 첫째 것에서는 $|\ell_j(x)| \le 2$이고, $k \ge 2$이면 (나)에 의해 $|\ell_j(x)| \le 2/\bigl((k - 1)\pi\bigr)$이다. 이런 $j$는 많아야 $M$개이므로 이들에 대한 $|\ell_j(x)|$의 합은
$$
2 + \frac{2}{\pi}\sum_{m=1}^{n} \frac{1}{m}
$$
이하이다. $n = 0$이면 합은 빈 합이다. $\theta_j > \theta$인 $j$에 대해서도 같다. $n \ge 1$이면 [[integrals-with-logarithm-and-exponential|로그와 지수로 구하는 적분]]의 (6)에 의해 $\sum_{m=1}^{n} m^{-1} \le 1 + \ln n \le 1 + \ln(n + 1)$이고, $n = 0$이면 $0 \le 1$이다. 두 쪽을 더하면 결론이다.

**(6).** [[bernstein-polynomials|번스타인 다항식]]의 (6)에 의해 $E_n(f) \le L(b - a)/(2\sqrt{n})$이다. (2)(i)과 (5)에 넣으면 부등식을 얻는다. [[limits-of-exponential-logarithm-and-powers|지수·로그·거듭제곱의 무한대에서의 극한]]의 (4)를 $q = \tfrac{1}{4}$에 쓰면 $\ln(n + 1) < 4(n + 1)^{1/4} \le 4(2n)^{1/4}$이므로 $\ln(n + 1)/\sqrt{n} \le 4 \cdot 2^{1/4} n^{-1/4}$이고, 같은 항목의 (3)에 의해 $n^{-1/4}$과 $n^{-1/2}$은 $n$이 커지면 $0$에 얼마든지 가까워진다. 따라서 부등식의 오른쪽은 충분히 큰 모든 $n$에서 $\varepsilon$보다 작다.

**(7).** $\mathcal{F} = \{\mathsf{I}_{X_n} : n \in \mathbb{N}\}$은 $C([a, b], \mathbb{R})$에서 자신으로의 유계 작용소의 집합이다. $n \ge 4$이면 이항계수의 (6)에서 $C(n, 3) = n(n-1)(n-2)/6$이고 $n - 1$과 $n - 2$는 $n/2$ 이상이므로 $2^n \ge C(n, 3) \ge n^3/24$이다. (1)과 (4)에 의해
$$
\lVert \mathsf{I}_{X_n} \rVert_{\mathrm{op}} \ge \frac{2^n}{4n^2} \ge \frac{n}{96}
$$
이므로, 모든 실수 $C$에 대하여 작용소 노름이 $C$보다 큰 $\mathcal{F}$의 원소가 있다. $C([a, b], \mathbb{R})$는 [[separable-normed-space|가분 거리공간과 가분 노름공간]]의 (8)(ii)와 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 (5)(i)에 의해 가분 바나흐 공간이다. [[uniform-boundedness-principle|고른 유계 원리]]의 (3)이 결론이다.
:::

## 예시와 반례

:::example[마디 두 개]
$[-1, 1]$에서 마디가 $-1$, $1$이면 $\ell_0(x) = \tfrac{1}{2}(1 - x)$, $\ell_1(x) = \tfrac{1}{2}(1 + x)$이고 둘 다 $[-1, 1]$에서 $0$ 이상이므로 $\operatorname{Leb}(X) = 1$입니다. 두 끝점을 잇는 직선은 값의 오차를 키우지 않습니다. (4)의 아래 어림은 이때 $\tfrac{1}{2}$입니다.
:::

:::example[두 마디 배치의 크기]
$[-1, 1]$에서 $n = 20$일 때 르베그 상수를 셈하면 같은 간격 마디에서는 약 $1.1 \times 10^4$이고 체비쇼프 마디에서는 약 $2.9$입니다. (4)의 아래 어림은 약 $655$, (5)의 위 어림은 약 $9.1$입니다. 값마다 $10^{-6}$까지 틀릴 수 있으면 보간다항식은 같은 간격 마디에서는 $10^{-2}$쯤까지 틀릴 수 있고 체비쇼프 마디에서는 $3 \times 10^{-6}$보다 많이 틀리지 않습니다.
:::

:::counterexample[마디가 구간의 한쪽에 몰린 경우]
$[0, 1]$에서 마디가 $0$, $\tfrac{1}{10}$이면 $\ell_0(x) = 1 - 10x$, $\ell_1(x) = 10x$이고 $x = 1$에서 절댓값의 합이 $9 + 10 = 19$입니다. 같은 마디를 $[0, \tfrac{1}{10}]$에서 쓰면 르베그 상수는 $1$입니다. $\operatorname{Leb}(X)$는 마디뿐 아니라 어느 구간에서 재는지에도 달려 있습니다.
:::

:::counterexample[다항식에서는 드러나지 않는 (7)]
$f$가 $\mathcal{P}_m$의 원소의 제한이면 $n \ge m$에서 $P_{X_n} f$는 그 다항함수이므로 $\lVert P_{X_n} f \rVert_\infty$는 유계입니다. (7)은 어떤 연속함수에서 그렇다는 말이고 모든 연속함수에서 그렇다는 말이 아닙니다.
:::

## 확인 질문

:::check[마디 하나]
$n = 0$이면 르베그 상수는 얼마이고 (2)의 (i)은 무엇을 말하나요?

$\ell_0 = t^0$이므로 $\operatorname{Leb}(X) = 1$입니다. (2)의 (i)은 $\lVert f - f(x_0) \rVert_\infty \le 2E_0(f)$이고, 오른쪽은 고른 노름의 최량 근사의 (6)에 의해 $f$의 최댓값과 최솟값의 차입니다. 한 점의 값으로 어림한 오차가 $f$의 변화 폭을 넘지 않는다는 말입니다.
:::

:::check[르베그 상수가 1 인 마디]
$[a, b]$에서 $\operatorname{Leb}(X) = 1$이면 $[a, b]$에서 $\ell_j$의 부호는 어떤가요?

$\sum_j \ell_j(x) = 1$이고 $\sum_j |\ell_j(x)| \le 1$이므로 $\sum_j\bigl(|\ell_j(x)| - \ell_j(x)\bigr) \le 0$입니다. 각 항이 $0$ 이상이니 모두 $0$이고, $[a, b]$의 모든 점에서 모든 $\ell_j(x) \ge 0$입니다.
:::

:::check[체비쇼프 보간이 립시츠 함수에서 수렴하는 까닭]
(5)에서 르베그 상수가 $n$과 함께 커질 수 있는데도 (6)에서 오차가 $0$으로 가는 까닭은 무엇인가요?

오차는 $(1 + \operatorname{Leb}(X))E_n(f)$ 이하이고, $f$가 립시츠 연속이면 $E_n(f)$가 $1/\sqrt{n}$의 상수배보다 크지 않습니다. 르베그 상수의 위 어림은 $\ln(n + 1)$의 꼴로 커져서 $\sqrt{n}$보다 느립니다.
:::
