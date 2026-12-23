---
title: 가우스 구적의 오차와 수렴
title_en: Error and Convergence of Gaussian Quadrature
aliases: [가우스 구적의 오차, 가우스 구적의 수렴, 가우스 구적의 오차 상수, error of Gaussian quadrature, convergence of Gaussian quadrature]
kind: theorem
field: numerical-analysis
msc: ["65D32", "41A55", "65G99"]
level: undergrad
summary: 2n번 미분가능한 함수에서 n점 가우스 구적의 오차를 2n계 도함수의 값으로 적고, 아무 연속함수에서는 다항함수로 어림한 오차로 구적의 오차를 누른다. 이것과 바이어슈트라스 근사 정리에서 모든 연속함수에서 가우스 구적이 적분으로 수렴한다는 것을 증명한다.
requires: [gauss-quadrature, legendre-polynomials, orthogonal-polynomials, weight-function, hermite-interpolation, polynomial-interpolation, polynomial-function, higher-derivative, extreme-value-theorem, intermediate-value-theorem, weierstrass-approximation-theorem, linearity-and-order-of-finite-sums, limit-of-sequence, factorial-from-zero, space-of-bounded-functions-is-banach]
proof: full
sources:
  - ref: dionne-numerical-analysis
    loc: "Convergence and accuracy, diff_int.tex:1902–2011; Gaussian Quadrature, diff_int.tex:1660–1681; Exercises, diff_int.tex:4156–4224, 4496–4564"
    checked: original
    note: "1904–1940행의 정리와 증명이 (3)이다. 다항식 p 를 하나 잡고 정확도와 무게의 합으로 누르는 길이 (2)와 같다. 1942–2011행의 정리가 (1)(ii)이다. 출처는 겹친 마디의 나눗셈 차에 적분의 평균값 정리를 쓰고, 이 항목은 에르미트 보간의 오차를 적분한 뒤 사잇값 정리를 쓴다. 1950–1956행의 진술에는 g 의 도함수가 f 의 도함수로 적혀 있다. 1660–1681행은 가중치 1, n = 1 인 경우이다. 거기의 1678행은 x² 의 오차를 음수로 적었는데, [0, 1] 에서 셈하면 1/3 − 1/4 로 양수이다. 4156–4224행의 연습문제는 정해진 차수까지 정확한 공식의 오차를 그다음 계 도함수의 상계와 구간의 길이의 거듭제곱으로 누르고, 4496–4564행은 체비쇼프 다항식의 근을 마디로 한 공식의 오차를 누른다."
  - ref: vaes-numerical-analysis
    loc: "Methods with non-equidistant nodes, notes/mainmatter/numerical_integration.typ:878–916"
    checked: original
    note: "882–916행의 정리와 증명이 [−1, 1], 가중치 1 에서의 (3)이다. 무게가 양수라는 것이 증명에 꼭 필요하다고 적는다. 878–879행은 무게가 모두 양수라 반올림 오차의 영향을 덜 받는다고 말로만 적고, (6)은 그 내용을 부등식으로 적은 것이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$a < b$는 실수이고 $w$는 $(a, b)$ 위의 [[weight-function|가중치 함수]], $W = \int_a^b w$이다. $C([a, b], \mathbb{R})$과 고른 노름 $\lVert \cdot \rVert_\infty$는 [[space-of-bounded-functions-is-banach|유계 함수의 공간]]의 것이고, $(p_k)_{k \ge 0}$은 $w$의 최고차계수가 $1$인 [[orthogonal-polynomials|직교다항식]]의 열이다. $n \ge 1$은 정수이고, $G_n(f) = \sum_{j=1}^{n} \omega_jf(x_j)$는 $w$의 $n$점 [[gauss-quadrature|가우스 구적]]이다. $f^{(k)}$는 [[higher-derivative|고계 도함수]]의 것이다. $f \in C([a, b], \mathbb{R})$이면
$$
R_n(f) = \int_a^b f\,w - G_n(f)
$$
로 두고 $n$점 가우스 구적의 **오차**라 한다. 기호 $R_n$은 이 항목에서만 쓴다. 다항함수 $p$에 대하여 $\lVert f - p \rVert_\infty$는 $[a, b]$에서의 $|f(x) - p(x)|$의 최댓값이다.

1. (매끄러운 함수의 오차) $f : [a, b] \to \mathbb{R}$가 $2n$번 미분가능하다고 하자.
   - (i) $[a, b]$의 모든 $x$에서 $|f^{(2n)}(x)| \le K$이면
     $$
     |R_n(f)| \le \frac{K}{(2n)!}\,\lVert p_n \rVert_w^2
     $$
     이다.
   - (ii) $f^{(2n)}$이 연속함수이면
     $$
     R_n(f) = \frac{f^{(2n)}(\xi)}{(2n)!}\,\lVert p_n \rVert_w^2
     $$
     인 $\xi \in [a, b]$가 있다.
   - (iii) $[a, b]$의 모든 $x$에서 $f^{(2n)}(x) \ge 0$이면 $G_n(f) \le \int_a^b f\,w$이다.
2. (다항함수로 누르기) $f \in C([a, b], \mathbb{R})$이면 모든 $p \in \mathcal{P}_{2n-1}$에서
   $$
   |R_n(f)| \le 2W\lVert f - p \rVert_\infty
   $$
   이다.
3. (**수렴**) $f \in C([a, b], \mathbb{R})$이면 수열 $(G_n(f))_{n \ge 1}$은 $\int_a^b f\,w$로 수렴한다.
4. (가중치 $1$의 상수) $w$가 값이 $1$인 상수함수이면
   $$
   \begin{aligned}
   &\frac{1}{(2n)!}\,\lVert p_n \rVert_w^2 \\
   &\quad = \frac{(b - a)^{2n+1}(n!)^4}{(2n + 1)\,((2n)!)^3}
   \end{aligned}
   $$
   이다. $n = 1, 2, 3$일 때 이 수는 차례로
   $$
   \begin{gathered}
   \frac{(b - a)^3}{24}, \quad \frac{(b - a)^5}{4320}, \\
   \frac{(b - a)^7}{2016000}
   \end{gathered}
   $$
   이다.
5. (체비쇼프 가중치의 상수) $(a, b) = (-1, 1)$이고 $w(x) = 1/\sqrt{1 - x^2}$이면
   $$
   \frac{1}{(2n)!}\,\lVert p_n \rVert_w^2 = \frac{\pi}{2^{2n-1}\,(2n)!}
   $$
   이다.
6. (값에 오차가 있을 때) $f \in C([a, b], \mathbb{R})$이고 $\delta \ge 0$, $v_1, \dots, v_n$이 실수이며 모든 $j$에서 $|v_j - f(x_j)| \le \delta$이면
   $$
   \Bigl|\sum_{j=1}^{n} \omega_jv_j - G_n(f)\Bigr| \le W\delta
   $$
   이다. $n$이 커져도 이 상계는 커지지 않는다.
:::

:::english
$a < b$ are real numbers, $w$ is a weight function on $(a, b)$, and $W = \int_a^b w$. $C([a, b], \mathbb{R})$ and the uniform norm $\lVert \cdot \rVert_\infty$ are those of the entry on the space of bounded functions, and $(p_k)_{k \ge 0}$ is the sequence of monic orthogonal polynomials of $w$. $n \ge 1$ is an integer, and $G_n(f) = \sum_{j=1}^{n} \omega_jf(x_j)$ is the $n$-point Gaussian quadrature of $w$. $f^{(k)}$ is that of the entry on higher derivatives. For $f \in C([a, b], \mathbb{R})$ put
$$
R_n(f) = \int_a^b f\,w - G_n(f)
$$
and call it the **error** of the $n$-point Gaussian quadrature. The symbol $R_n$ is used only in this entry. For a polynomial function $p$, $\lVert f - p \rVert_\infty$ is the maximum of $|f(x) - p(x)|$ on $[a, b]$.

1. (Error for smooth functions) Suppose that $f : [a, b] \to \mathbb{R}$ is $2n$ times differentiable.
   - (i) If $|f^{(2n)}(x)| \le K$ for every $x$ in $[a, b]$, then
     $$
     |R_n(f)| \le \frac{K}{(2n)!}\,\lVert p_n \rVert_w^2.
     $$
   - (ii) If $f^{(2n)}$ is continuous, then there is $\xi \in [a, b]$ with
     $$
     R_n(f) = \frac{f^{(2n)}(\xi)}{(2n)!}\,\lVert p_n \rVert_w^2.
     $$
   - (iii) If $f^{(2n)}(x) \ge 0$ for every $x$ in $[a, b]$, then $G_n(f) \le \int_a^b f\,w$.
2. (Bound by polynomial functions) If $f \in C([a, b], \mathbb{R})$, then for every $p \in \mathcal{P}_{2n-1}$
   $$
   |R_n(f)| \le 2W\lVert f - p \rVert_\infty.
   $$
3. (**Convergence**) If $f \in C([a, b], \mathbb{R})$, then the sequence $(G_n(f))_{n \ge 1}$ converges to $\int_a^b f\,w$.
4. (The constant for the weight $1$) If $w$ is constantly $1$, then
   $$
   \begin{aligned}
   &\frac{1}{(2n)!}\,\lVert p_n \rVert_w^2 \\
   &\quad = \frac{(b - a)^{2n+1}(n!)^4}{(2n + 1)\,((2n)!)^3}.
   \end{aligned}
   $$
   For $n = 1, 2, 3$ this number is
   $$
   \begin{gathered}
   \frac{(b - a)^3}{24}, \quad \frac{(b - a)^5}{4320}, \\
   \frac{(b - a)^7}{2016000}
   \end{gathered}
   $$
   respectively.
5. (The constant for the Chebyshev weight) If $(a, b) = (-1, 1)$ and $w(x) = 1/\sqrt{1 - x^2}$, then
   $$
   \frac{1}{(2n)!}\,\lVert p_n \rVert_w^2 = \frac{\pi}{2^{2n-1}\,(2n)!}.
   $$
6. (Errors in the values) If $f \in C([a, b], \mathbb{R})$, $\delta \ge 0$, and $v_1, \dots, v_n$ are real numbers with $|v_j - f(x_j)| \le \delta$ for every $j$, then
   $$
   \Bigl|\sum_{j=1}^{n} \omega_jv_j - G_n(f)\Bigr| \le W\delta.
   $$
   This bound does not grow with $n$.
:::

## 직관

$n$점 가우스 구적은 차수가 $2n - 1$ 이하인 다항함수를 틀리지 않습니다. 그러니 $f$ 가까이에 그런 다항함수 $p$가 있으면, 구적은 $p$에서 정확하고 남은 차 $f - p$에서만 틀립니다. 무게가 양수이고 합이 $W$이므로 구적도 적분도 $f - p$의 크기를 $W$배보다 크게 키우지 않습니다. 두 몫을 더한 것이 (2)의 $2W$입니다.

연속함수라면 차수를 올려 $p$를 얼마든지 가까이 잡을 수 있습니다. 그것이 바이어슈트라스 근사 정리이고, (3)은 여기서 바로 나옵니다. 대신 $f$에 관해 연속이라는 것밖에 모르면 (3)은 $n$을 얼마로 잡아야 오차가 정한 수보다 작아지는지를 알려 주지 않습니다.

$f$가 여러 번 미분가능하면 오차의 크기를 셈할 수 있습니다. (1)의 상수에는 $(2n)!$과 $\lVert p_n \rVert_w^2$이 들어 있습니다. $p$로는 마디마다 값과 미분계수를 함께 맞춘 [[hermite-interpolation|에르미트 보간]]의 다항함수를 씁니다. 그러면 차 $f - p$에 $p_n(x)^2$이 인수로 나타나고, 이것은 부호가 바뀌지 않아 적분하기 좋습니다.

## 증명

:::idea
마디마다 값과 미분계수가 같은 $H \in \mathcal{P}_{2n-1}$을 잡으면 $G_n(f) = G_n(H) = \int_a^b Hw$이므로, $R_n(f)$는 $f - H$의 적분이다. (2)와 (3)은 $f = p + (f - p)$로 나누어 정확도와 무게의 합을 쓴다.
:::

:::hint
$H$의 차수는 $2n - 1$ 이하이고 마디에서의 값은 $f$와 같다. $G_n(f)$를 $H$의 적분으로 바꾸어 보라.
:::

:::hint
(1)(ii)에서는 $f^{(2n)}$의 최솟값과 최댓값 사이에 $(2n)!\,R_n(f)/\lVert p_n \rVert_w^2$이 있음을 보여라.
:::

:::proof
**(1).** 마디 $x_1, \dots, x_n$은 $(a, b)$에 드는 서로 다른 수이고 $f$는 미분가능하다. 에르미트 보간의 (4)를 마디의 열 $(x_1, \dots, x_n)$에 쓰면, 모든 $j$에서 $H(x_j) = f(x_j)$이고 $H'(x_j) = f'(x_j)$인 $H \in \mathcal{P}_{2n-1}$이 있다. 이 열의 마디 다항식은 $p_n$이므로, $[a, b]$의 점 $x$마다 $\xi_x \in [a, b]$가 있어
$$
f(x) - H(x) = \frac{f^{(2n)}(\xi_x)}{(2n)!}\,p_n(x)^2
$$
이다. $x$마다 이 등식에서 나오는 부등식만 쓰고, $\xi_x$를 고르지는 않는다. [[gauss-quadrature|가우스 구적]]의 (1)에 의해 $G_n(f) = G_n(H) = \int_a^b H\,w$이므로
$$
R_n(f) = \int_a^b (f - H)\,w
$$
이다.

(iii) 모든 $x$에서 $f(x) - H(x) \ge 0$이므로 가중치 함수의 (2)(ii)에 의해 $R_n(f) \ge 0$이다.

(i) $[a, b]$의 모든 $x$에서 $-Kp_n(x)^2 \le (2n)!\,(f(x) - H(x)) \le Kp_n(x)^2$이다. 가중치 함수의 (2)에 의해 적분하면 $|(2n)!\,R_n(f)| \le K\lVert p_n \rVert_w^2$이다.

(ii) [[extreme-value-theorem|최대·최소 정리]]에 의해 $f^{(2n)}$은 $[a, b]$에서 최솟값 $m$과 최댓값 $M$을 갖는다. (i)에서와 같이 $mp_n(x)^2 \le (2n)!\,(f(x) - H(x)) \le Mp_n(x)^2$을 적분하면
$$
m \le \frac{(2n)!\,R_n(f)}{\lVert p_n \rVert_w^2} \le M
$$
이다. $p_n$은 영함수가 아니므로 분모는 양수이다. [[intermediate-value-theorem|사잇값 정리]]의 (4)에 의해 가운데 수는 $f^{(2n)}$의 값 $f^{(2n)}(\xi)$이다.

**(2).** $g$를 $f - p$를 $[a, b]$로 제한한 것이라 하자. 가우스 구적의 (1)에 의해 $R_n(p) = 0$이므로 $R_n(f) = \int_a^b g\,w - G_n(g)$이다. 가중치 함수의 (1)과 가우스 구적의 (2)(iii)에 의해 두 항의 절댓값은 모두 $W\lVert g \rVert_\infty$ 이하이다.

**(3).** $\varepsilon$을 양의 실수라 하자. $W > 0$이므로 [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)에 의해 $\lVert f - p \rVert_\infty < \varepsilon/(2W)$인 다항함수 $p$가 있다. $p \in \mathcal{P}_m$인 자연수 $m$을 잡으면, $n \ge m$일 때 $m \le 2n - 1$이므로 $p \in \mathcal{P}_{2n-1}$이고 (2)에 의해 $|R_n(f)| < \varepsilon$이다.

**(4).** [[legendre-polynomials|르장드르 다항식]]의 (6)의 노름의 제곱을 $(2n)!$로 나눈 것이다. $n = 1$이면 분모는 $3\cdot 2^3 = 24$이고 분자의 계수는 $1$이다. $n = 2$이면 $\dfrac{2^4}{5\cdot 24^3} = \dfrac{1}{4320}$, $n = 3$이면 $\dfrac{6^4}{7\cdot 720^3} = \dfrac{1}{2016000}$이다.

**(5).** 직교다항식의 (8)에 의해 $p_n = 2^{-(n-1)}\operatorname{Cheb}_n$이고 $\lVert \operatorname{Cheb}_n \rVert_w^2 = \pi/2$이므로 $\lVert p_n \rVert_w^2 = \dfrac{1}{2^{2n-2}}\cdot\dfrac{\pi}{2} = \dfrac{\pi}{2^{2n-1}}$이다.

**(6).** 왼쪽의 합은 $\sum_{j=1}^{n} \omega_j(v_j - f(x_j))$이다. $\omega_j > 0$이고 무게의 합이 $W$이므로(가우스 구적의 (2)) [[linearity-and-order-of-finite-sums|유한 합의 선형성과 부등식]]의 (5)와 (3)에 의해 절댓값은 $\sum_{j=1}^{n} \omega_j\delta = W\delta$ 이하이다.
:::

## 예시와 반례

:::example[오차의 식이 그대로 맞는 거듭제곱]
$f(x) = x^{2n}$이면 $f^{(2n)}$은 값이 $(2n)!$인 상수함수이므로 (1)(ii)에 의해 오차는 꼭 $\lVert p_n \rVert_w^2$입니다. $[-1, 1]$, $w = 1$, $n = 2$에서 마디는 $\pm 1/\sqrt{3}$이고 무게는 모두 $1$이므로 $G_2(f) = 2/9$이고, 적분 $2/5$와의 차는 $8/45$입니다. (4)의 $2^5/4320$에 $4! = 24$를 곱한 값과 같습니다.
:::

:::example[지수함수의 세 점 구적]
$[-1, 1]$, $w = 1$에서 $f = \exp$이면 $f^{(6)}$도 $\exp$이고 값은 $e^{-1}$과 $e$ 사이입니다. (4)의 상수는 $2^7/2016000 = 1/15750$이므로 (1)(ii)에 의해
$$
\frac{e^{-1}}{15750} \le R_3(\exp) \le \frac{e}{15750}
$$
입니다. 두 끝은 약 $0.0000234$와 $0.000173$입니다. 실제로 $G_3(\exp)$는 약 $2.350337$이고 적분 $e - e^{-1}$은 약 $2.350402$여서 오차는 약 $0.0000655$입니다.
:::

:::counterexample[미분가능하지 않은 절댓값 함수]
$[-1, 1]$, $w = 1$에서 $f(x) = |x|$는 $0$에서 미분가능하지 않으므로 (1)을 쓸 수 없습니다. 적분은 $1$이고 $G_2(f) = 2/\sqrt{3}$은 약 $1.155$, $G_3(f) = \tfrac{10}{9}\sqrt{3/5}$는 약 $0.861$입니다. 오차의 부호가 $n$에 따라 바뀝니다. 그래도 (3)에 의해 $G_n(f)$는 $1$로 수렴합니다.
:::

:::counterexample[연속이 아닌 함수에서의 다항함수 어림]
(2)를 되풀이해 쓰려면 $\lVert f - p \rVert_\infty$를 작게 할 수 있어야 합니다. $[-1, 1]$에서 $x < 0$이면 $0$, $x \ge 0$이면 $1$인 함수는 어떤 다항함수 $p$로도 모든 점에서 $\tfrac{1}{2}$보다 가까이 어림할 수 없습니다. $p$는 $0$에서 연속인데 $0$의 왼쪽과 오른쪽에서 값이 $1$만큼 다르기 때문입니다. (3)의 증명은 이런 함수에 쓸 수 없습니다.
:::

## 확인 질문

:::check[참값을 양쪽에서 가두기]
$f$가 $2n$번 미분가능하고 $[a, b]$의 모든 $x$에서 $0 \le f^{(2n)}(x) \le K$이면, 적분은 어떤 구간에 드나요?

(1)(iii)과 (i)에 의해 $G_n(f)$ 이상이고 $G_n(f) + K\lVert p_n \rVert_w^2/(2n)!$ 이하입니다. 유한 번의 셈으로 적분을 양쪽에서 가둔 것입니다.
:::

:::check[점의 개수를 미리 정하기]
$[0, 1]$, $w = 1$이고 $f$가 무한 번 미분가능하며 모든 $k$에서 $|f^{(k)}| \le k!$이라 합시다. $n$점 가우스 구적의 오차가 $4^{-n}$보다 작다는 것을 보일 수 있나요?

(1)(i)과 (4)에서 $K = (2n)!$로 두면
$$
|R_n(f)| \le \frac{1}{2n + 1}\Bigl(\frac{(n!)^2}{(2n)!}\Bigr)^2
$$
입니다. $(2n)!/(n!)^2$은 $1 \le i \le n$에 대한 $(n + i)/i$의 곱이고, 이 인수는 모두 $2$ 이상이므로 곱은 $2^n$ 이상입니다. 따라서 $|R_n(f)| \le 4^{-n}/(2n + 1)$입니다. $x$에서의 값이 $1/(1 + x)$인 함수가 이 조건을 만족합니다.
:::

:::check[적분과 구적의 오차가 0이 되는 함수]
$R_n(f) = 0$이면 $f$는 차수가 $2n - 1$ 이하인 다항함수인가요?

아닙니다. $a = -b$이고 $w$가 $0$에 대해 대칭이면 연속인 홀함수는 모두 $R_n(f) = 0$입니다. $\sin$이 그 예입니다. (1)은 $f \in \mathcal{P}_{2n-1}$이면 오차가 $0$이라는 한쪽 방향의 말입니다.
:::
