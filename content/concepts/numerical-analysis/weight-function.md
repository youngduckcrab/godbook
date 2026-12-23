---
title: 가중치 함수와 가중 내적
title_en: Weight Functions and Weighted Inner Products
aliases: [가중치 함수, 가중 내적, 가중 노름, 적분의 가중 평균값 정리, 체비쇼프 가중치, weight function, weighted inner product, weighted mean value theorem for integrals]
kind: definition
field: numerical-analysis
msc: ["42C05", "26A42", "46C05"]
level: undergrad
summary: 열린구간 위의 양의 연속함수로서 이상적분이 수렴하는 가중치 함수를 정의하고, 그것을 곱해 적분하는 것이 연속함수의 공간 위의 내적을 정한다는 것, 가중 평균값 정리, 보통의 적분과의 관계, 구간 [−1, 1] 위의 체비쇼프 가중치를 증명한다.
requires: [interval, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, real-valued-function, absolute-value, square-root-exists, power-of-a-real-number, extreme-value-theorem, intermediate-value-theorem, riemann-integral, continuous-implies-integrable, mean-value-theorem-for-integrals, change-of-variables, improper-integral, improper-integral-on-open-interval, properties-of-improper-integrals, absolute-convergence-of-improper-integrals, improper-and-riemann-integral, change-of-variables-in-improper-integrals, p-integrals, finite-sums-of-functions, polynomial-function, roots-of-polynomial-function, inner-product-space, norm-in-inner-product-space, space-of-bounded-functions-is-banach, normed-space-examples, cosine-and-sine, definition-of-pi, inverse-cosine, derivatives-of-cosine-and-sine, trigonometric-addition-formulas, periodicity-of-trigonometric-functions]
sources:
  - ref: dionne-numerical-analysis
    loc: "L² spaces, approx_funct_A.tex:222–240; Bases of Polynomial, approx_funct_A.tex:645–649; Chebyshev Polynomials, approx_funct_B.tex:102–133; Gauss-Chebyshev quadrature, diff_int.tex:1882–1900"
    checked: original
    note: "출처의 가중치 함수는 닫힌구간 위에서 조각마다 연속이고 거의 모든 점에서 양수인 함수이고, 열린구간과 유계가 아닌 구간도 허락한다. 내적은 제곱적분가능한 가측함수의 공간 위의 것이다. 이 항목은 유계인 열린구간 위의 양의 연속함수와 닫힌구간 위의 연속함수로 좁혔다. approx_funct_B.tex:102–133 은 θ = arccos x 로 치환해 (6)의 식을 체비쇼프 다항식의 곱에 쓰고, 130–133행이 π 라는 값이다. approx_funct_A.tex:645–649 는 (1 − x²) 의 제곱근의 적분을 반지름이 1 인 원판의 넓이의 반으로 구하고, 확인 질문 '반원의 넓이'와 같은 값이다. diff_int.tex:1882–1900 의 예는 체비쇼프 가중치로 x² 을 적분하고, 예시 '체비쇼프 가중치로 구한 적분'과 견줄 수 있다."
  - ref: vaes-numerical-analysis
    loc: "Orthogonal polynomials, notes/mainmatter/interpolation_approximation.typ:923–940"
    checked: original
    note: "출처의 가중치 함수는 적분이 양수인 0 이상의 함수이고, 가중 내적을 식으로 적는다. 932–940행의 표에 가중치 1 과 (1 − x²) 의 제곱근의 역수, 유계가 아닌 구간의 가중치가 있다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
열린구간 $(a, b)$와 닫힌구간 $[a, b]$는 [[interval|구간]], 연속함수는 [[continuous-function|연속함수]]의 것이다. 이 항목의 $a < b$는 실수이다. $(a, b)$ 위의 함수의 이상적분과 그 수렴은 [[improper-integral-on-open-interval|양 끝이 이상인 적분]]의 것이고, 절대수렴은 [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 것이다. $C([a, b], \mathbb{R})$은 연속함수 $[a, b] \to \mathbb{R}$ 전체의 공간이고, $\lVert f \rVert_\infty$는 그 위의 고른 노름, 곧 $|f(x)|$의 $[a, b]$에서의 최댓값이다([[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 (4), (5)). 내적은 [[inner-product-space|내적과 내적공간]]의 것이다.

**가중치 함수.** 연속함수 $w : (a, b) \to \mathbb{R}$가 $(a, b)$ 위의 **가중치 함수**(weight function)인 것은 정확히, $(a, b)$의 모든 $x$에서 $w(x) > 0$이고 $w$의 이상적분이 수렴할 때이다. 이때
$$
W = \int_a^b w(x)\,dx
$$
로 쓴다. $w$는 $a$와 $b$에서 정의되지 않아도 되고 유계가 아니어도 된다. 연속함수는 국소 적분가능하므로([[improper-integral|이상적분]]의 (1)(iii)) 이상적분을 말할 수 있다. $f \in C([a, b], \mathbb{R})$이면 $\int_a^b f w$는 $(a, b)$에서의 값이 $f(x)w(x)$인 연속함수의 이상적분을 뜻한다.

아래에서 $w$는 $(a, b)$ 위의 가중치 함수이고 $f, g, \varphi \in C([a, b], \mathbb{R})$이며 $\alpha$, $\beta$는 실수이다.

1. (수렴과 크기) $W > 0$이다. $\int_a^b f w$는 절대수렴하고
   $$
   \Bigl|\int_a^b f w\Bigr| \le \lVert f \rVert_\infty\, W
   $$
   이다.
2. (선형, 단조, 양의 값)
   - (i) $\int_a^b (\alpha f + \beta g)w = \alpha\int_a^b f w + \beta\int_a^b g w$이다.
   - (ii) $[a, b]$의 모든 $x$에서 $f(x) \le g(x)$이면 $\int_a^b f w \le \int_a^b g w$이다.
   - (iii) $[a, b]$의 모든 $x$에서 $f(x) \ge 0$이고 $f(x_0) > 0$인 $x_0 \in [a, b]$가 있으면 $\int_a^b f w > 0$이다.
3. (**가중 내적**)
   - (i) $\langle f, g \rangle_w = \int_a^b f g\, w$로 정한 함수는 $C([a, b], \mathbb{R})$ 위의 내적이다. 이것을 $w$가 정하는 **가중 내적**(weighted inner product)이라 하고, 그 노름을 $\lVert f \rVert_w = \sqrt{\int_a^b f^2 w}$로 쓴다.
   - (ii) $\lVert f \rVert_w \le \sqrt{W}\,\lVert f \rVert_\infty$이다.
   - (iii) $\langle \varphi f, g \rangle_w = \langle f, \varphi g \rangle_w$이다.
   - (iv) [[polynomial-function|다항함수]] $p$, $q$에 대하여 $\langle p, q \rangle_w$와 $\lVert p \rVert_w$는 $[a, b]$로 제한한 함수의 것을 뜻한다. 정수 $n \ge 0$마다 $\langle p, q \rangle_w$는 $\mathcal{P}_n$ 위의 내적이다. 특히 다항함수 $p$에 대하여 $\lVert p \rVert_w = 0$이면 $p$는 영함수이다.
4. (**가중 평균값 정리**) $[a, b]$의 모든 $x$에서 $\varphi(x) \ge 0$이면
   $$
   \int_a^b f\varphi\, w = f(\xi)\int_a^b \varphi\, w
   $$
   인 $\xi \in [a, b]$가 있다. 특히 $\int_a^b f w = f(\xi)\,W$인 $\xi \in [a, b]$가 있다.
5. (보통의 적분) $w$가 어떤 연속함수 $\tilde w : [a, b] \to \mathbb{R}$를 $(a, b)$로 제한한 것이면 $\int_a^b f w$는 $[a, b]$ 위의 리만 적분 $\int_a^b f \tilde w$와 같다. 값이 $1$인 상수함수 $w$는 가중치 함수이고 $W = b - a$이다. 이때 $\langle f, g \rangle_w$는 [[normed-space-examples|노름공간의 예]]의 (1)의 내적 $\int_a^b f(t)g(t)\,dt$이고, (4)의 둘째 문장은 [[mean-value-theorem-for-integrals|적분의 평균값 정리]]의 (1)이다.
6. (체비쇼프 가중치) $w(x) = 1/\sqrt{1 - x^2}$은 $(-1, 1)$ 위의 가중치 함수이고 $W = \pi$이다. 모든 $f \in C([-1, 1], \mathbb{R})$에서
   $$
   \begin{aligned}
   &\int_{-1}^1 \frac{f(x)}{\sqrt{1 - x^2}}\,dx \\
   &\quad = \int_0^\pi f(\cos\theta)\,d\theta
   \end{aligned}
   $$
   이다. 오른쪽은 리만 적분이다.
:::

:::english
The open interval $(a, b)$ and the closed interval $[a, b]$ are those of the entry on intervals, and continuous functions those of the entry on continuous functions. In this entry $a < b$ are real numbers. The improper integral of a function on $(a, b)$ and its convergence are those of the entry on integrals improper at both ends, and absolute convergence is that of the entry on absolute and conditional convergence. $C([a, b], \mathbb{R})$ is the space of all continuous functions $[a, b] \to \mathbb{R}$, and $\lVert f \rVert_\infty$ is the uniform norm on it, that is, the maximum of $|f(x)|$ on $[a, b]$ (parts (4) and (5) of the entry on the space of bounded functions). Inner products are those of the entry on inner product spaces.

**Weight functions.** A continuous function $w : (a, b) \to \mathbb{R}$ is a **weight function** on $(a, b)$ if and only if $w(x) > 0$ for every $x$ in $(a, b)$ and the improper integral of $w$ converges. We then write
$$
W = \int_a^b w(x)\,dx.
$$
The function $w$ need not be defined at $a$ and $b$, and need not be bounded. A continuous function is locally integrable (part (1)(iii) of the entry on improper integrals), so its improper integral makes sense. For $f \in C([a, b], \mathbb{R})$, $\int_a^b f w$ denotes the improper integral of the continuous function on $(a, b)$ whose value is $f(x)w(x)$.

Below, $w$ is a weight function on $(a, b)$, $f, g, \varphi \in C([a, b], \mathbb{R})$, and $\alpha$, $\beta$ are real numbers.

1. (Convergence and size) $W > 0$. The integral $\int_a^b f w$ converges absolutely, and
   $$
   \Bigl|\int_a^b f w\Bigr| \le \lVert f \rVert_\infty\, W.
   $$
2. (Linearity, monotonicity, positivity)
   - (i) $\int_a^b (\alpha f + \beta g)w = \alpha\int_a^b f w + \beta\int_a^b g w$.
   - (ii) If $f(x) \le g(x)$ for every $x$ in $[a, b]$, then $\int_a^b f w \le \int_a^b g w$.
   - (iii) If $f(x) \ge 0$ for every $x$ in $[a, b]$ and there is $x_0 \in [a, b]$ with $f(x_0) > 0$, then $\int_a^b f w > 0$.
3. (**Weighted inner product**)
   - (i) The function defined by $\langle f, g \rangle_w = \int_a^b f g\, w$ is an inner product on $C([a, b], \mathbb{R})$. We call it the **weighted inner product** given by $w$ and write its norm as $\lVert f \rVert_w = \sqrt{\int_a^b f^2 w}$.
   - (ii) $\lVert f \rVert_w \le \sqrt{W}\,\lVert f \rVert_\infty$.
   - (iii) $\langle \varphi f, g \rangle_w = \langle f, \varphi g \rangle_w$.
   - (iv) For polynomial functions $p$, $q$, the symbols $\langle p, q \rangle_w$ and $\lVert p \rVert_w$ refer to the restrictions to $[a, b]$. For every integer $n \ge 0$, $\langle p, q \rangle_w$ is an inner product on $\mathcal{P}_n$. In particular, a polynomial function $p$ with $\lVert p \rVert_w = 0$ is the zero function.
4. (**Weighted mean value theorem**) If $\varphi(x) \ge 0$ for every $x$ in $[a, b]$, then there is $\xi \in [a, b]$ with
   $$
   \int_a^b f\varphi\, w = f(\xi)\int_a^b \varphi\, w.
   $$
   In particular there is $\xi \in [a, b]$ with $\int_a^b f w = f(\xi)\,W$.
5. (Ordinary integrals) If $w$ is the restriction to $(a, b)$ of a continuous function $\tilde w : [a, b] \to \mathbb{R}$, then $\int_a^b f w$ equals the Riemann integral $\int_a^b f \tilde w$ over $[a, b]$. The constant function $w$ with value $1$ is a weight function with $W = b - a$. In that case $\langle f, g \rangle_w$ is the inner product $\int_a^b f(t)g(t)\,dt$ of part (1) of the entry on examples of normed spaces, and the second sentence of (4) is part (1) of the mean value theorem for integrals.
6. (The Chebyshev weight) $w(x) = 1/\sqrt{1 - x^2}$ is a weight function on $(-1, 1)$ with $W = \pi$. For every $f \in C([-1, 1], \mathbb{R})$,
   $$
   \begin{aligned}
   &\int_{-1}^1 \frac{f(x)}{\sqrt{1 - x^2}}\,dx \\
   &\quad = \int_0^\pi f(\cos\theta)\,d\theta.
   \end{aligned}
   $$
   The right-hand side is a Riemann integral.
:::

## 직관

함수의 평균을 낼 때 어떤 곳을 더 중요하게 보고 싶을 때가 있습니다. 가중치 함수 $w$는 그 중요도를 점마다 적어 둔 것입니다. $\int_a^b f w$를 $W$로 나누면 $w$를 중요도로 삼은 $f$의 평균이고, (4)는 그 평균이 언제나 $f$의 값 가운데 하나라고 말합니다.

$w$가 양 끝에서 한없이 커져도 됩니다. 그래서 보통의 적분이 아니라 이상적분을 씁니다. $f$는 닫힌구간에서 연속이라 유계이므로, $w$의 이상적분만 수렴하면 $f w$의 이상적분도 수렴합니다.

$f$와 $g$를 곱해 $w$로 적분하면 내적이 됩니다. $w > 0$이라는 조건이 쓰이는 곳은 $\langle f, f \rangle_w = 0$이면 $f$가 영함수라는 부분입니다. $w$가 어떤 구간에서 $0$이면 그 구간에서만 $0$이 아닌 $f$를 내적이 알아보지 못합니다.

(6)의 가중치는 양 끝에서 커집니다. $x = \cos\theta$로 바꾸면 이 가중치가 사라지고 $\theta$에 대한 평범한 적분이 됩니다. 원 위를 같은 빠르기로 도는 점의 $x$좌표가 $-1$과 $1$ 가까이에서 더 오래 머무는 것과 같습니다.

## 증명

:::idea
수렴은 $|f w| \le \lVert f \rVert_\infty w$라는 비교에서 나온다. 양의 값은 $f w$가 어떤 작은 닫힌구간에서 양의 상수보다 크다는 데서 나오고, 가중 평균값 정리는 $f$의 최솟값과 최댓값으로 누른 뒤 사잇값 정리를 쓴다.
:::

:::hint
(2)(iii)에서 $x_0$이 끝점이면 $f$의 연속으로 $(a, b)$ 안에서 $f$가 양수인 점을 찾아보라.
:::

:::hint
(6)에서는 순증가하는 치환 $x = -\cos\theta$를 쓴 뒤 $\theta$를 $\pi - \theta$로 바꾼다.
:::

:::proof
$f w$는 연속함수의 곱이므로 $(a, b)$에서 연속이고([[continuity-of-sum-and-product|연속함수의 합·곱·몫]]의 (3)) 국소 적분가능하다. $f$, $g$가 연속이면 $\alpha f + \beta g$, $fg$도 연속이다.

**(1)의 수렴.** $(a, b)$의 모든 $x$에서 $|f(x)w(x)| \le \lVert f \rVert_\infty w(x)$이고, 오른쪽의 이상적분은 [[properties-of-improper-integrals|이상적분의 성질]]의 (6)(i)에 의해 수렴하며 값은 $\lVert f \rVert_\infty W$이다. [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 (4)에 의해 $\int_a^b f w$는 절대수렴한다. 같은 항목의 (2)에 의해 $|\int_a^b f w| \le \int_a^b |f w|$이고, 이상적분의 성질의 (6)(i)의 비교에 의해 이것은 $\lVert f \rVert_\infty W$ 이하이다.

**(2).** (i)과 (ii)는 이상적분의 성질의 (6)(i)이다. $f(x) \le g(x)$이면 $w(x) > 0$이므로 $f(x)w(x) \le g(x)w(x)$이다.

(iii) $f$는 $x_0$에서 연속이고 $f(x_0) > 0$이므로 $x_0$ 가까이의 $[a, b]$의 점에서 $f > 0$이다([[continuous-function|연속함수]]의 (7)). 그런 점 가운데 $(a, b)$에 드는 것 $x_1$이 있다. $c = \tfrac{1}{2}f(x_1)w(x_1) > 0$으로 두면 $f w$는 $x_1$에서 연속이므로 $a < d < x_1 < e < b$인 $d$, $e$가 있어 $[d, e]$에서 $f w \ge c$이다. 이상적분의 정의와 [[improper-integral|이상적분]]의 (5)에 의해
$$
\int_a^b f w = \int_a^d f w + \int_d^e f w + \int_e^b f w
$$
이다. 첫째와 셋째 항은 이상적분의 성질의 (3)과 (5)에 의해 $0$ 이상이고, 가운데 항은 [[riemann-integral|리만 적분]]의 (2)(ii)에 의해 $c(e - d) > 0$ 이상이다. 특히 $f$가 값이 $1$인 상수함수이면 $W > 0$이고, 이것으로 (1)이 끝난다.

**(3).** (i) 대칭은 $fg = gf$에서, 첫째 자리에 대한 선형성은 (2)(i)에서 나온다. $f^2 \ge 0$이므로 $\langle f, f \rangle_w \ge 0$이고, $f$가 영함수가 아니면 $f(x_0)^2 > 0$인 $x_0$이 있으므로 (2)(iii)에 의해 $\langle f, f \rangle_w > 0$이다. (ii) $f^2 \le \lVert f \rVert_\infty^2$이므로 (2)(ii)에 의해 $\lVert f \rVert_w^2 \le \lVert f \rVert_\infty^2 W$이고, [[norm-in-inner-product-space|내적공간의 노름]]의 (2)에서와 같이 제곱근을 비교한다. (iii) 두 쪽이 모두 $\int_a^b \varphi f g\, w$이다.

(iv) 다항함수는 연속함수이다([[finite-sums-of-functions|함수의 유한 합]]의 (7)(i)). $p$를 $[a, b]$로의 제한으로 보내는 함수는 $\mathcal{P}_n$에서 $C([a, b], \mathbb{R})$로 가고 합과 스칼라배를 지킨다. 따라서 대칭과 선형성은 (i)에서 나온다. $\langle p, p \rangle_w = 0$이면 (i)에 의해 $p$는 $[a, b]$의 모든 점에서 $0$이고, [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (2)에 의해 영함수이다.

**(4).** [[extreme-value-theorem|최대·최소 정리]]의 (2)에 의해 $f$의 최솟값 $m$과 최댓값 $M$이 있다. $I = \int_a^b \varphi w$로 두면 $I \ge 0$이고, $m\varphi \le f\varphi \le M\varphi$이므로 (2)에 의해 $mI \le \int_a^b f\varphi w \le MI$이다. $I = 0$이면 가운데도 $0$이므로 $\xi = a$로 두면 된다. $I > 0$이면 $\int_a^b f\varphi w$를 $I$로 나눈 수가 $m$과 $M$ 사이에 있으므로, [[intermediate-value-theorem|사잇값 정리]]의 (4)에 의해 그 수를 값으로 갖는 $\xi \in [a, b]$가 있다. 둘째 문장은 $\varphi$가 값이 $1$인 상수함수일 때이다.

**(5).** $f\tilde w$는 $[a, b]$에서 연속이므로 리만 적분가능하고([[continuous-implies-integrable|연속함수의 적분가능성]]의 (1)), [[improper-and-riemann-integral|이상적분과 리만 적분의 일치]]의 (1)(iii)에 의해 그 적분은 $(a, b)$로 제한한 함수의 이상적분과 같다. 상수함수의 적분은 리만 적분의 (5)이다.

**(6).** $(-1, 1)$에서 $1 - x^2 > 0$이므로 $w$는 양의 값을 갖는 연속함수이다. $f \in C([-1, 1], \mathbb{R})$이라 하고 $(0, \pi)$에서 $u(\theta) = -\cos\theta$로 두자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해 $u'(\theta) = \sin\theta$이고 $u$는 연속미분가능하다. [[inverse-cosine|아크코사인]]의 (1)에 의해 $u$는 순증가이고 $(0, \pi)$에서 $\sin\theta > 0$이며, $\cos$의 연속에 의해 $u$는 왼쪽 끝에서 $-1$로, 오른쪽 끝에서 $1$로 수렴한다. $\sqrt{1 - (\cos\theta)^2} = \sin\theta$이므로
$$
(f w)(u(\theta))\,u'(\theta) = f(-\cos\theta)
$$
이다. 오른쪽은 $[0, \pi]$ 위의 연속함수를 제한한 것이므로 (5)에서와 같이 그 이상적분은 수렴하고 리만 적분 $\int_0^\pi f(-\cos\theta)\,d\theta$와 같다. [[change-of-variables-in-improper-integrals|이상적분의 치환]]의 (5)에 의해 $\int_{-1}^1 f w$도 수렴하고 값이 같다. $f$가 값이 $1$인 상수함수이면 $w$의 이상적분이 수렴하고 $W = \pi$라는 것이므로, $w$는 가중치 함수이다. 끝으로 $-\cos\theta = \cos(\pi - \theta)$이므로(아크코사인의 (1)(iii)) [[change-of-variables|치환적분]]의 (3)을 $m = -1$, $k = \pi$로 쓰고 두 끝의 순서를 바꾸면
$$
\begin{aligned}
&\int_0^\pi f(\cos(\pi - \theta))\,d\theta \\
&\quad = \int_0^\pi f(\cos\theta)\,d\theta
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[한 끝에서 커지는 가중치]
$(0, 1)$에서 $w(x) = 1/\sqrt{x}$은 양의 값을 갖는 연속함수이고 [[p-integrals|p-적분]]의 (2)에 의해 $\int_0^1 w = 2$이므로 가중치 함수입니다. $0$ 가까이에서 유계가 아닙니다. $f(x) = x$이면 $\int_0^1 f w = \int_0^1 \sqrt{x}\,dx = 2/3$이고, 이것을 $W = 2$로 나눈 가중 평균은 $1/3$입니다. (4)의 $\xi$는 $1/3$입니다. $w = 1$로 낸 평균 $1/2$보다 작은 것은 이 가중치가 $0$ 가까이를 더 중요하게 보기 때문입니다.
:::

:::example[체비쇼프 가중치로 구한 적분]
(6)에서 $f(x) = x^2$이면
$$
\begin{aligned}
&\int_{-1}^1 \frac{x^2}{\sqrt{1 - x^2}}\,dx \\
&\quad = \int_0^\pi (\cos\theta)^2\,d\theta = \frac{\pi}{2}
\end{aligned}
$$
입니다. $(\cos\theta)^2 = \tfrac{1}{2}(1 + \cos(2\theta))$이고 $\int_0^\pi \cos(2\theta)\,d\theta = 0$이기 때문입니다. 가중 평균은 $1/2$이고, (4)의 $\xi$로는 $1/\sqrt{2}$과 $-1/\sqrt{2}$이 모두 됩니다.
:::

:::counterexample[이상적분이 수렴하지 않는 양의 함수]
$(0, 1)$에서 $w(x) = 1/x$은 양의 값을 갖는 연속함수이지만 [[p-integrals|p-적분]]의 (2)에 의해 이상적분이 수렴하지 않습니다. 따라서 가중치 함수가 아닙니다. 이 $w$로는 값이 $1$인 상수함수의 가중 노름을 말할 수 없습니다.
:::

:::counterexample[부호가 바뀌는 φ로 쓴 가중 평균값 정리]
(4)의 가정 $\varphi \ge 0$을 빼면 결론이 깨질 수 있습니다. $[-1, 1]$에서 $w = 1$이고 $f(x) = \varphi(x) = x$이면 $\int_{-1}^1 f\varphi = 2/3$인데 $\int_{-1}^1 \varphi = 0$이므로 $f(\xi)\int_{-1}^1 \varphi$는 언제나 $0$입니다.
:::

## 확인 질문

:::check[어떤 구간에서 0인 함수로 곱해 적분하기]
$[0, 2]$에서 $u(x) = \max\{0, x - 1\}$로 두고 $\int_0^2 f g u$를 내적으로 삼을 수 있나요?

없습니다. $f(x) = \max\{0, 1 - x\}$는 영함수가 아닌 연속함수이지만 모든 점에서 $f(x)^2u(x) = 0$이므로 $\int_0^2 f^2u = 0$입니다. 내적의 조건 가운데 양의 정부호가 깨집니다. $u$는 $(0, 1]$에서 $0$이므로 가중치 함수가 아닙니다.
:::

:::check[반원의 넓이]
(6)에 $f(x) = 1 - x^2$을 넣으면 어떤 적분의 값을 얻나요?

$(1 - x^2)/\sqrt{1 - x^2} = \sqrt{1 - x^2}$이므로 왼쪽은 $\int_{-1}^1 \sqrt{1 - x^2}\,dx$입니다. 오른쪽은 $\int_0^\pi (\sin\theta)^2\,d\theta = \pi - \pi/2 = \pi/2$입니다. $\sqrt{1 - x^2}$도 $(-1, 1)$ 위의 가중치 함수이고 이때 $W = \pi/2$입니다.
:::

:::check[가중치에 양수를 곱하면]
$\lambda > 0$일 때 $w$를 $\lambda w$로 바꾸면 가중 내적과 두 함수의 직교는 어떻게 달라지나요?

$\lambda w$도 가중치 함수이고 $\langle f, g \rangle_{\lambda w} = \lambda\langle f, g \rangle_w$입니다. 한쪽이 $0$인 것은 정확히 다른 쪽이 $0$일 때이므로 직교하는 쌍은 그대로입니다. (4)의 $\xi$로 쓸 수 있는 점도 같습니다.
:::
