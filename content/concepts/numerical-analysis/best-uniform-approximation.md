---
title: 고른 노름의 최량 근사
title_en: Best Uniform Approximation
aliases: [최량 근사, 다항식 최량 근사, 최량 근사의 오차, 드라발레푸생 정리, best uniform approximation, best approximation error, minimax approximation, de la Vallée-Poussin theorem]
kind: theorem
field: numerical-analysis
msc: ["41A10", "41A50", "41A52"]
level: undergrad
summary: 닫힌구간 위의 연속함수를 차수가 n 이하인 다항함수로 가장 가까이 어림하는 오차 E_n(f) 를 정의하고, 그 값을 이루는 다항함수가 있다는 것, 차수를 올리면 오차가 0 으로 가는 것, 부호가 번갈아 나는 점들로 오차의 아래쪽을 어림하는 드라발레푸생의 정리를 증명한다.
requires: [polynomial-function, product-of-polynomial-functions, coefficients-of-polynomial-function, roots-of-polynomial-function, finite-sums-of-functions, space-of-bounded-functions-is-banach, normed-space, norms-on-finite-dimensional-spaces, distance-to-a-set, weierstrass-approximation-theorem, intermediate-value-theorem, extreme-value-theorem, continuous-function, maximum-of-finite-set, upper-bound-and-supremum, limit-of-sequence, interval, absolute-value, triangle-inequality]
proof: full
sources:
  - ref: sachdeva-vishnoi-approximation-theory
    loc: "2.1 Uniform Approximations, p.5–6, Theorem 2.2 (p.6)"
    checked: original
    note: "(3)은 Theorem 2.2 이고 증명의 길이 같다. 출처는 구간 [−1, 1] 에서 진술하고 다른 유한 구간으로 옮길 수 있다고 적는다. 출처의 δ 는 이 항목에서 점들에서의 |f − p| 의 최솟값이다. p.5 는 E_n(f) 가 0 으로 가는지와 그 값을 이루는 다항식이 있는지를 두 물음으로 적고, p.6 은 존재와 유일을 'proved by Borel' 이라고만 적는다. (1)의 증명은 유한차원 부분공간의 가장 가까운 점으로 한다. 출처의 기호는 ε_{f,I}(d) 이다."
  - ref: demanet-townsend-extrapolation
    loc: "2. How bad is equally spaced polynomial interpolation?, p.8–9"
    checked: original
    note: "출처는 Definition 2.1 다음의 부등식에서 inf ‖f − q‖_∞ 를 쓰고 이것을 'best minimax polynomial approximation' 과 견주는 데 쓴다."
  - ref: dionne-numerical-analysis
    loc: "Stone-Weierstrass Theorem, approx_funct_B.tex:39–58; How to reduce the Degree of an Interpolating Polynomial, approx_funct_B.tex:297–318"
    checked: original
    note: "39–58행은 닫힌구간 위의 연속함수를 다항식으로 고르게 어림할 수 있다는 정리를 증명 없이 적고, (2)의 (iv)가 이것에서 나온다. 297–318행은 다항식의 차수를 하나 낮추어 어림할 때의 오차를 체비쇼프 다항식으로 누른다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
다항함수와 $\mathcal{P}_n$은 [[polynomial-function|다항함수]]의 것이다. $a < b$는 실수이고, $C([a, b], \mathbb{R})$는 $[a, b]$ 위의 연속함수 전체의 벡터공간, $\lVert \cdot \rVert_\infty$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간은 바나흐 공간이다]]의 고른 노름이다. $[a, b]$ 위의 실함수 $f$와 다항함수 $p$에 대하여 $f - p$는 $x \in [a, b]$에서의 값이 $f(x) - p(x)$인 함수를 뜻한다. $f$가 연속이면 $f - p$도 연속이고, $\lVert f - p \rVert_\infty$는 $[a, b]$에서 $|f(x) - p(x)|$의 최댓값이다.

**최량 근사.** $f \in C([a, b], \mathbb{R})$이고 $n \ge 0$이 정수라 하자. $0$ 이상인 수들의 하한
$$
\begin{aligned}
&E_n(f) \\
&\quad = \inf\{\lVert f - p \rVert_\infty : p \in \mathcal{P}_n\}
\end{aligned}
$$
을 $f$의 **$n$차 최량 근사 오차**(error of best approximation)라 한다. $p \in \mathcal{P}_n$이고 $\lVert f - p \rVert_\infty = E_n(f)$이면 $p$를 $\mathcal{P}_n$에서의 $f$의 **최량 근사**(best uniform approximation)라 한다. 구간은 $f$의 정의역으로 정해진다. $E_n$은 확률론의 기댓값 $\mathbb{E}$와 다른 기호이고, 유리수로 실수를 어림하는 최선 근사와도 다른 말이다.

다음이 성립한다. 아래에서 $f$, $g \in C([a, b], \mathbb{R})$이고 $n$은 $0$ 이상인 정수이다.

1. (존재) $\mathcal{P}_n$에서의 $f$의 최량 근사가 있다.
2. (오차의 성질)
   - (i) $0 \le E_{n+1}(f) \le E_n(f) \le \lVert f \rVert_\infty$이다.
   - (ii) $E_n(f) = 0$인 것은 정확히 $f$가 $\mathcal{P}_n$의 어떤 원소의 $[a, b]$로의 제한일 때이다.
   - (iii) $p \in \mathcal{P}_n$이고 $\alpha$가 실수이면 $E_n(\alpha f + p) = |\alpha|\,E_n(f)$이다. 또 $E_n(f + g) \le E_n(f) + E_n(g)$이고 $|E_n(f) - E_n(g)| \le \lVert f - g \rVert_\infty$이다.
   - (iv) $m$번째 항이 $E_m(f)$인 수열은 $0$으로 수렴한다.
3. (**드라발레푸생의 정리**, de la Vallée-Poussin) $p \in \mathcal{P}_n$이고 $a \le x_0 < x_1 < \cdots < x_{n+1} \le b$라 하자. $e = f - p$로 두고, $0 \le j \le n + 1$인 모든 $j$에서 $e(x_j) \ne 0$이며 $1 \le j \le n + 1$인 모든 $j$에서 $e(x_{j-1})$과 $e(x_j)$의 부호가 다르다고 하자. 그러면
   $$
   \min_{0 \le j \le n+1} |e(x_j)| \le E_n(f)
   $$
   이다.
4. (대칭) $a = -b$라 하자. $f$가 모든 $x \in [a, b]$에서 $f(-x) = f(x)$이면, $\mathcal{P}_n$에서의 $f$의 최량 근사 $p$ 가운데 모든 실수 $x$에서 $p(-x) = p(x)$인 것이 있다. 모든 $x \in [a, b]$에서 $f(-x) = -f(x)$이면 $p(-x) = -p(x)$인 것이 있다.
5. (구간 옮기기) $\alpha \ne 0$과 $\beta$가 실수이고 $\varphi(y) = \alpha y + \beta$가 $[c, d]$를 $[a, b]$로 옮기는 전단사라 하자. $y \in [c, d]$에서의 값이 $f(\varphi(y))$인 함수를 $h$라 하면 $E_n(h) = E_n(f)$이다. $p$가 $\mathcal{P}_n$에서의 $f$의 최량 근사이면 $y$에서의 값이 $p(\varphi(y))$인 함수는 $\mathcal{P}_n$에서의 $h$의 최량 근사이다.
6. (상수로 어림하기) $M$과 $m$이 $[a, b]$에서 $f$의 최댓값과 최솟값이면 $E_0(f) = \tfrac{1}{2}(M - m)$이고, $\mathcal{P}_0$에서의 $f$의 최량 근사는 값이 $\tfrac{1}{2}(M + m)$인 상수함수 하나뿐이다.
:::

:::english
Polynomial functions and $\mathcal{P}_n$ are those of the entry on polynomial functions. Let $a < b$ be real numbers, let $C([a, b], \mathbb{R})$ be the vector space of continuous functions on $[a, b]$, and let $\lVert \cdot \rVert_\infty$ be the uniform norm of the entry stating that the space of bounded functions is a Banach space. For a real function $f$ on $[a, b]$ and a polynomial function $p$, $f - p$ denotes the function whose value at $x \in [a, b]$ is $f(x) - p(x)$. If $f$ is continuous, so is $f - p$, and $\lVert f - p \rVert_\infty$ is the maximum of $|f(x) - p(x)|$ on $[a, b]$.

**Best approximation.** Let $f \in C([a, b], \mathbb{R})$ and let $n \ge 0$ be an integer. The infimum of nonnegative numbers
$$
\begin{aligned}
&E_n(f) \\
&\quad = \inf\{\lVert f - p \rVert_\infty : p \in \mathcal{P}_n\}
\end{aligned}
$$
is called the **error of best approximation** of $f$ of degree $n$. If $p \in \mathcal{P}_n$ and $\lVert f - p \rVert_\infty = E_n(f)$, then $p$ is called a **best uniform approximation** of $f$ in $\mathcal{P}_n$. The interval is determined by the domain of $f$. The symbol $E_n$ differs from the expectation $\mathbb{E}$ of probability theory, and the notion differs from best rational approximation of real numbers.

The following hold. Below, $f$, $g \in C([a, b], \mathbb{R})$ and $n$ is a nonnegative integer.

1. (Existence) There is a best approximation of $f$ in $\mathcal{P}_n$.
2. (Properties of the error)
   - (i) $0 \le E_{n+1}(f) \le E_n(f) \le \lVert f \rVert_\infty$.
   - (ii) $E_n(f) = 0$ exactly when $f$ is the restriction to $[a, b]$ of some element of $\mathcal{P}_n$.
   - (iii) If $p \in \mathcal{P}_n$ and $\alpha$ is real, then $E_n(\alpha f + p) = |\alpha|\,E_n(f)$. Also $E_n(f + g) \le E_n(f) + E_n(g)$ and $|E_n(f) - E_n(g)| \le \lVert f - g \rVert_\infty$.
   - (iv) The sequence whose $m$th term is $E_m(f)$ converges to $0$.
3. (**de la Vallée-Poussin's theorem**) Let $p \in \mathcal{P}_n$ and $a \le x_0 < x_1 < \cdots < x_{n+1} \le b$. Put $e = f - p$, and suppose that $e(x_j) \ne 0$ for all $0 \le j \le n + 1$ and that $e(x_{j-1})$ and $e(x_j)$ have different signs for all $1 \le j \le n + 1$. Then
   $$
   \min_{0 \le j \le n+1} |e(x_j)| \le E_n(f).
   $$
4. (Symmetry) Let $a = -b$. If $f(-x) = f(x)$ for all $x \in [a, b]$, then among the best approximations $p$ of $f$ in $\mathcal{P}_n$ there is one with $p(-x) = p(x)$ for all real $x$. If $f(-x) = -f(x)$ for all $x \in [a, b]$, there is one with $p(-x) = -p(x)$.
5. (Moving the interval) Let $\alpha \ne 0$ and $\beta$ be real numbers such that $\varphi(y) = \alpha y + \beta$ is a bijection of $[c, d]$ onto $[a, b]$. If $h$ is the function whose value at $y \in [c, d]$ is $f(\varphi(y))$, then $E_n(h) = E_n(f)$. If $p$ is a best approximation of $f$ in $\mathcal{P}_n$, then the function whose value at $y$ is $p(\varphi(y))$ is a best approximation of $h$ in $\mathcal{P}_n$.
6. (Approximation by constants) If $M$ and $m$ are the maximum and the minimum of $f$ on $[a, b]$, then $E_0(f) = \tfrac{1}{2}(M - m)$, and the constant function with value $\tfrac{1}{2}(M + m)$ is the only best approximation of $f$ in $\mathcal{P}_0$.
:::

## 직관

보간은 몇 점에서 값을 정확히 맞추는 대신 그 사이에서 얼마나 벗어나는지는 정하지 않습니다. 여기서는 거꾸로 묻습니다. 어느 점에서도 $\varepsilon$보다 많이 벗어나지 않게 하려면, 차수 $n$ 이하의 다항함수로 $\varepsilon$을 얼마까지 줄일 수 있을까요? 그 한계가 $E_n(f)$입니다. 그래프로 보면, $f$의 그래프를 위아래로 $\varepsilon$만큼 부풀린 띠 가운데 $\mathcal{P}_n$의 원소의 그래프가 통째로 들어갈 수 있는 가장 얇은 띠를 찾는 것입니다.

그 한계에 닿는 다항함수가 정말 있다는 것이 (1)입니다. $\mathcal{P}_n$은 차원이 $n + 1$인 공간이어서, 후보를 유계인 닫힌집합 안에서만 찾아도 됩니다. 다항함수의 차수를 묶지 않으면 이 논법은 통하지 않습니다.

$E_n(f)$의 위쪽 어림은 쉽습니다. 다항함수를 하나 들고 와서 오차를 재면 됩니다. 아래쪽 어림은 모든 다항함수에 대한 말이라 어려워 보이는데, (3)은 다항함수 **하나**로 그것을 해 줍니다. 오차가 $n + 2$개의 점에서 부호를 번갈아 $\mu$ 이상이면 어떤 $q \in \mathcal{P}_n$도 오차를 $\mu$보다 작게 할 수 없습니다. $q$가 더 나으려면 그 점들에서 $p$를 번갈아 위아래로 고쳐야 하고, 고친 양 $q - p$는 근을 $n + 1$개 갖게 되기 때문입니다.

## 증명

:::idea
(1)은 노름공간의 유한차원 부분공간에 가장 가까운 점이 있다는 것이고, (2)의 (iv)는 바이어슈트라스 근사 정리이다. (3)은 더 나은 $q$가 있다고 하고 $q - p$의 근을 센다. (4)는 최량 근사와 그것을 뒤집은 것의 평균을 낸다.
:::

:::hint
$\mathcal{P}_n$의 원소를 $[a, b]$로 제한한 함수 전체는 $C([a, b], \mathbb{R})$의 어떤 부분공간인가? 차원은 유한한가?
:::

:::hint
(3)에서 $\lVert f - q \rVert_\infty$가 모든 $|e(x_j)|$보다 작으면 $q - p = (f - p) - (f - q)$의 $x_j$에서의 부호는 무엇인가?
:::

:::hint
(4)에서 $p$가 최량 근사이면 $x$에서의 값이 $p(-x)$인 함수의 오차는 얼마인가? 두 함수의 평균의 오차는?
:::

:::proof
다항함수는 연속함수이므로([[finite-sums-of-functions|함수의 유한 합]]의 (7)(i)) $f - p$는 $C([a, b], \mathbb{R})$의 원소이고, 유계 함수의 공간은 바나흐 공간이다의 (5)(i)에 의해 $\lVert f - p \rVert_\infty$는 $|f - p|$의 최댓값이다. $\mathcal{P}_n$의 원소의 $[a, b]$로의 제한 전체의 집합을 $V_n$이라 하자.

**(1).** $V_n$은 $t^0, \dots, t^n$의 제한이 생성하는 $C([a, b], \mathbb{R})$의 부분공간이고 유한차원이다. [[norms-on-finite-dimensional-spaces|유한차원 공간의 노름]]의 (6)에 의해 $\lVert f - v \rVert_\infty$가 $f$와 $V_n$ 사이의 [[distance-to-a-set|거리]], 곧 $E_n(f)$와 같은 $v \in V_n$이 있다. $v$는 어떤 $p \in \mathcal{P}_n$의 제한이다.

**(2).** (i) $\mathcal{P}_n \subseteq \mathcal{P}_{n+1}$이므로([[polynomial-function|다항함수]]의 (2)) 더 큰 집합의 하한이 크지 않다. 영함수가 $\mathcal{P}_n$에 들므로 $E_n(f) \le \lVert f \rVert_\infty$이다.

(ii) $E_n(f) = 0$이면 (1)의 최량 근사 $p$에서 $\lVert f - p \rVert_\infty = 0$이므로 $[a, b]$에서 $f = p$이다. 거꾸로 $f$가 $p \in \mathcal{P}_n$의 제한이면 $E_n(f) \le \lVert f - p \rVert_\infty = 0$이다.

(iii) $\alpha = 0$이면 양쪽이 $0$이다. $\alpha \ne 0$이면 $q \in \mathcal{P}_n$마다 $\alpha f + p - (\alpha q + p) = \alpha(f - q)$이고, $\mathcal{P}_n$의 모든 원소 $r$은 $q = \alpha^{-1}(r - p) \in \mathcal{P}_n$으로 $r = \alpha q + p$라 쓸 수 있다. 그러므로 $E_n(\alpha f + p)$는 수 $|\alpha|\,\lVert f - q \rVert_\infty$ 전체의 하한이고 $|\alpha|\,E_n(f)$와 같다. $p$, $q$가 각각 $f$, $g$의 최량 근사이면 $E_n(f + g) \le \lVert f + g - (p + q) \rVert_\infty \le E_n(f) + E_n(g)$이다. 여기에 (i)을 쓰면 $E_n(f) \le E_n(g) + E_n(f - g) \le E_n(g) + \lVert f - g \rVert_\infty$이고, $f$와 $g$를 바꾸어도 같다. $E_n(g - f) = E_n(f - g)$이므로 마지막 부등식을 얻는다.

(iv) $\varepsilon > 0$이라 하자. [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)에 의해 $[a, b]$의 모든 $x$에서 $|f(x) - p(x)| < \varepsilon$인 다항함수 $p$가 있고, $p \in \mathcal{P}_N$인 자연수 $N$이 있다. (i)을 되풀이하면 $m \ge N$인 모든 $m$에서 $0 \le E_m(f) \le E_N(f) < \varepsilon$이다. 마지막 부등식은 $\lVert f - p \rVert_\infty$가 최댓값이기 때문이다.

**(3).** $\mu = \min_j |e(x_j)|$로 두자. $\mu > 0$이다. $\lVert f - q \rVert_\infty < \mu$인 $q \in \mathcal{P}_n$이 있다고 가정하고 $r = q - p \in \mathcal{P}_n$으로 두자. $[a, b]$에서 $r = e - (f - q)$이고 $|f(x_j) - q(x_j)| < \mu \le |e(x_j)|$이므로, $r(x_j)$는 $0$이 아니고 $e(x_j)$와 부호가 같다. 따라서 $1 \le j \le n + 1$인 $j$마다 $r(x_{j-1})$과 $r(x_j)$의 부호가 다르고, [[intermediate-value-theorem|사잇값 정리]]의 (3)에 의해 열린구간 $(x_{j-1}, x_j)$에 $r$의 근이 있다. 이 열린구간 $n + 1$개는 서로 겹치지 않으므로 $r$은 서로 다른 근을 $n + 1$개 갖고, [[roots-of-polynomial-function|다항함수의 근의 개수]]의 (2)에 의해 영함수이다. 이것은 $r(x_0) \ne 0$과 어긋난다. 그러므로 모든 $q \in \mathcal{P}_n$에서 $\mu \le \lVert f - q \rVert_\infty$이고, $\mu$는 $E_n(f)$를 정하는 집합의 하계이므로 $\mu \le E_n(f)$이다.

**(5).** $p = a_0t^0 + \cdots + a_nt^n \in \mathcal{P}_n$이면 $y$에서의 값이 $p(\alpha y + \beta)$인 함수는 $a_0(\alpha t + \beta t^0)^0 + \cdots + a_n(\alpha t + \beta t^0)^n$이고, [[product-of-polynomial-functions|다항함수의 곱]]의 (6)에 의해 $\mathcal{P}_n$에 든다. 이 함수를 $\hat p$이라 하자. $\varphi$의 역함수도 $x$에서의 값이 $\alpha^{-1}x - \alpha^{-1}\beta$인 같은 꼴이므로, $p$를 $\hat p$으로 보내는 대응은 $\mathcal{P}_n$에서 $\mathcal{P}_n$으로의 전단사이다. $\varphi$가 $[c, d]$를 $[a, b]$로 옮기는 전단사이므로 $\lVert h - \hat p \rVert_\infty = \lVert f - p \rVert_\infty$이다. 두 결론이 여기서 나온다.

**(4).** $p$를 $\mathcal{P}_n$에서의 $f$의 최량 근사라 하고, 짝의 경우 $\sigma = 1$, 홀의 경우 $\sigma = -1$로 두자. $x$에서의 값이 $\sigma p(-x)$인 함수를 $\hat p$이라 하면 (5)의 증명에서 본 것처럼 $\hat p \in \mathcal{P}_n$이고, $x \in [-b, b]$에서 $f(x) - \hat p(x) = \sigma\bigl(f(-x) - p(-x)\bigr)$이므로 $\lVert f - \hat p \rVert_\infty = E_n(f)$이다. $r = \tfrac{1}{2}(p + \hat p) \in \mathcal{P}_n$은 $r(-x) = \sigma r(x)$를 만족하고
$$
\begin{aligned}
&\lVert f - r \rVert_\infty \\
&\quad \le \tfrac{1}{2}\lVert f - p \rVert_\infty + \tfrac{1}{2}\lVert f - \hat p \rVert_\infty \\
&\quad = E_n(f)
\end{aligned}
$$
이다. 따라서 $r$은 최량 근사이다.

**(6).** [[extreme-value-theorem|최대·최소 정리]]에 의해 $M$과 $m$이 있다. $\mathcal{P}_0$의 원소는 상수함수이다. 값이 $c$인 상수함수의 오차는 $f(x) - c$의 최댓값 $M - c$와 $c - f(x)$의 최댓값 $c - m$ 가운데 큰 수이다. 두 수의 합이 $M - m$이므로 큰 쪽은 $\tfrac{1}{2}(M - m)$ 이상이고, 같은 것은 정확히 $M - c = c - m$, 곧 $c = \tfrac{1}{2}(M + m)$일 때이다.
:::

## 예시와 반례

:::example[점 세 개로 아래쪽을 어림하기]
$[0, 1]$에서 $f(x) = x^2$을 $\mathcal{P}_1$로 어림합시다. $p(x) = x - \tfrac{1}{10}$으로 두면 $e(x) = x^2 - x + \tfrac{1}{10}$이고 $e(0) = \tfrac{1}{10}$, $e(\tfrac{1}{2}) = -\tfrac{3}{20}$, $e(1) = \tfrac{1}{10}$입니다. (3)에 의해 $E_1(f) \ge \tfrac{1}{10}$이고, $\lVert e \rVert_\infty = \tfrac{3}{20}$이므로 $E_1(f) \le \tfrac{3}{20}$입니다. $\tfrac{1}{10}$을 $\tfrac{1}{8}$로 바꾸면 세 값의 절댓값이 모두 $\tfrac{1}{8}$이 되고 위아래 어림이 만나 $E_1(f) = \tfrac{1}{8}$입니다.
:::

:::example[차수를 올려도 오차가 그대로인 경우]
$[-1, 1]$에서 $f(x) = x^2$이라 합시다. (6)에 의해 $E_0(f) = \tfrac{1}{2}$입니다. $f$는 짝함수이므로 (4)에 의해 $\mathcal{P}_1$에 짝함수인 최량 근사가 있고, $\mathcal{P}_1$의 짝함수는 상수함수뿐입니다. 따라서 $E_1(f) = \tfrac{1}{2}$입니다. (2)의 (i)에서 등호가 성립하는 경우입니다.
:::

:::counterexample[부호가 번갈지 않는 점들]
(3)에서 부호의 가정을 빼 봅시다. $[0, 1]$에서 $f(x) = x$, $n = 1$, $p = o$이고 점이 $\tfrac{1}{4}$, $\tfrac{1}{2}$, $1$이면 $e(x_j)$는 모두 양수이고 $\min_j|e(x_j)| = \tfrac{1}{4}$입니다. 그런데 $f$는 $\mathcal{P}_1$의 원소의 제한이므로 $E_1(f) = 0$입니다.
:::

:::counterexample[차수를 묶지 않으면 최솟값이 없는 함수]
$[-1, 1]$에서 $f(x) = |x|$라 합시다. (2)의 (iv)에 의해 다항함수의 오차는 얼마든지 $0$에 가까워집니다. 그러나 오차가 $0$인 다항함수는 없습니다. 다항함수는 $0$에서 미분가능하지만 $f$는 그렇지 않기 때문입니다. (1)은 $n$을 정해 두었을 때의 말입니다.
:::

## 확인 질문

:::check[값이 두 점에서만 크게 어긋날 때]
$[0, 1]$에서 $p \in \mathcal{P}_1$의 오차 $e = f - p$가 $e(0) = 1$, $e(1) = -1$입니다. (3)으로 $E_1(f)$에 대해 무엇을 알 수 있나요?

이 두 점만으로는 아무것도 알 수 없습니다. $n = 1$이면 부호가 번갈아 나는 점이 세 개 필요합니다. 실제로 $f(x) = 1 - 2x$이고 $p = o$이면 두 값이 위와 같지만 $E_1(f) = 0$입니다. 두 점으로 (3)을 쓸 수 있는 것은 $n = 0$이고, 이때 $E_0(f) \ge 1$입니다.
:::

:::check[함수를 조금 바꾸면]
$\lVert f - g \rVert_\infty \le 10^{-3}$이고 $E_5(f) = 0.02$이면 $E_5(g)$는 어느 범위에 있나요?

(2)의 (iii)에 의해 $|E_5(f) - E_5(g)| \le 10^{-3}$이므로 $0.019 \le E_5(g) \le 0.021$입니다.
:::
