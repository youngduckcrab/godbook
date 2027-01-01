---
title: 라게르 다항식과 에르미트 다항식의 완비성
title_en: Completeness of the Laguerre and Hermite Polynomials
aliases: ["completeness of Laguerre polynomials", "completeness of Hermite polynomials", "라게르 전개", "에르미트 전개", "Laguerre expansion", "Hermite expansion"]
kind: theorem
field: special-functions
msc: ["33C45", "42C05", "41A10"]
level: undergrad
summary: "제곱에 가중치를 곱한 적분이 수렴하는 연속함수를 라게르 다항식이나 에르미트 다항식으로 전개한 부분합이 가중 평균제곱의 뜻으로 그 함수에 수렴한다는 것을 증명한다. 유계가 아닌 구간에서 다항함수로 근사할 수 있다는 것을 생성함수에서 얻고, 파스발 등식과 모든 계수가 0 인 함수는 영함수뿐이라는 것을 끌어낸다."
requires: [interval, unbounded-interval-notation, absolute-value, continuous-function, continuity-of-sum-and-product, composition-of-continuous-functions, extreme-value-theorem, uniform-convergence, exponential-function, natural-logarithm, real-power, limits-of-exponential-logarithm-and-powers, factorial-from-zero, series-indexed-from-zero, mathematical-induction, polynomial-function, coefficients-of-polynomial-function, linear-combination-and-span, inner-product-space, norm-in-inner-product-space, cauchy-schwarz-inequality, triangle-inequality-for-norm, orthogonal-vectors, orthonormal-list, orthogonal-projection, weierstrass-approximation-theorem, trigonometric-approximation-in-several-variables, rn-identifications-and-concatenation, cosine-and-sine, periodicity-of-trigonometric-functions, complex-number, modulus-of-complex-number, power-of-a-complex-number, improper-integral-on-open-interval, properties-of-improper-integrals, absolute-convergence-of-improper-integrals, improper-integral-of-nonnegative-function, change-of-variables-in-improper-integrals, gamma-function, laguerre-polynomials, hermite-polynomials, generating-functions-of-laguerre-and-hermite-polynomials]
proof: full
sources:
  - ref: koornwinder-orthogonal-polynomials
    loc: "3.1절의 5번 항목, p.4; 3.2절 Moments, 예 3.2, p.4–5; 8.3절, 예 8.5, 8.6, p.17–18"
    checked: original
    note: "출처는 직교측도가 유일하면 다항식이 L² 에서 조밀하다는 일반 사실을 적고 증명은 문헌으로 미루며, 예 8.5 와 예 8.6 에서 에르미트 다항식과 라게르 다항식의 직교측도가 유일하다는 것을 보인다. 이 항목은 측도와 L² 공간 대신 연속함수의 공간 C_w(J) 에서 진술하고, 생성함수와 고른 근사 정리로 직접 증명한다. 반례 '다항함수로 근사할 수 없는 가중치'는 예 3.2 의 스틸체스의 적분과 같은 치환을 쓴다."
  - ref: petronilho-orthogonal-polynomials
    loc: "4장 식 (4.31), (4.32), p.47; 8장 3.1절 Hermite functional, 3.2절 Laguerre functional, p.101–103"
    checked: original
    note: "반례 '다항함수로 근사할 수 없는 가중치'의 가중치는 출처의 가중치 모임에서 α = 0, c = 1 로 둔 것이고, 반례의 함수에는 출처의 사인 인수에 x 를 더 곱했다. 8장의 두 절은 지수함수의 적분이 수렴한다는 것으로 에르미트와 라게르의 직교측도가 유일하다는 것을 얻는다."
status: reviewed
review_note: "2027-01-01 자기 검토(docs/self-review.md)와 지휘자의 확인을 거쳤다. 독립 검토는 거치지 않았다."
updated: 2027-01-01
added: 2027-01-01
---

:::statement
가중 내적의 공간 $C_w(J)$와 구간 $J^\circ$, 내적 $\langle \cdot, \cdot \rangle_w$, 노름 $\lVert \cdot \rVert_w$, 가중치 $w_\alpha$, 라게르 다항식 $\operatorname{Lag}^{(\alpha)}_n$은 [[laguerre-polynomials|라게르 다항식]], 에르미트 다항식 $\operatorname{Hr}_n$은 [[hermite-polynomials|에르미트 다항식]]의 것이다. 다항함수는 [[polynomial-function|다항함수]], 차수는 [[coefficients-of-polynomial-function|다항함수의 계수와 차수]], $0$부터의 유한 합과 급수는 [[series-indexed-from-zero|0부터 번호가 붙은 수열의 합]], 고른 수렴은 [[uniform-convergence|고른 수렴]]의 것이다.

**두 경우.** 아래에서는 다음 두 경우 가운데 하나를 고정한다.

- 라게르의 경우: $\alpha$는 $-1$보다 큰 실수이고, $J = [0, \infty)$, $w = w_\alpha$이며, $n \ge 0$인 정수마다 $q_n = \operatorname{Lag}^{(\alpha)}_n$이다.
- 에르미트의 경우: $J = \mathbb{R}$, $w(x) = \exp(-x^2)$이며, $n \ge 0$인 정수마다 $q_n = \operatorname{Hr}_n$이다.

다항함수를 $J$로 제한한 것도 같은 기호로 쓰고 다항함수라 부른다. 다항함수는 모두 $C_w(J)$에 들고 $\lVert q_n \rVert_w > 0$이다.

**전개의 계수와 부분합.** $f \in C_w(J)$와 $0$ 이상인 정수 $n$, $N$에 대하여
$$
\begin{aligned}
c_n(f) &= \frac{\langle f, q_n \rangle_w}{\lVert q_n \rVert_w^2}, \\
S_N f &= \sum_{n=0}^{N} c_n(f)\,q_n
\end{aligned}
$$
으로 둔다.

$f, g \in C_w(J)$이면 다음이 성립한다.

1. (가장 좋은 근사) $N \ge 0$이고 $p$가 영함수이거나 차수가 $N$ 이하인 다항함수이면 $\lVert f - S_N f \rVert_w \le \lVert f - p \rVert_w$이다. 또 $\lVert f - S_{N+1} f \rVert_w \le \lVert f - S_N f \rVert_w$이다.
2. (**다항함수에 의한 근사**) 모든 양의 실수 $\varepsilon$에 대하여 $\lVert f - p \rVert_w < \varepsilon$인 다항함수 $p$가 있다.
3. (**가중 평균제곱 수렴**) $N$이 커질 때 $\lVert f - S_N f \rVert_w$는 $0$으로 수렴한다. 거꾸로 실수열 $(a_n)_{n \ge 0}$에 대하여 $\bigl\lVert f - \sum_{n=0}^{N} a_n q_n \bigr\rVert_w$가 $0$으로 수렴하면 모든 $n$에서 $a_n = c_n(f)$이다.
4. (**파스발 등식**) 다음 두 급수는 수렴하고
   $$
   \begin{aligned}
   \lVert f \rVert_w^2 &= \sum_{n=0}^{\infty} c_n(f)^2\,\lVert q_n \rVert_w^2, \\
   \langle f, g \rangle_w &= \sum_{n=0}^{\infty} c_n(f)\,c_n(g)\,\lVert q_n \rVert_w^2
   \end{aligned}
   $$
   이다.
5. (**완비성**) 모든 $n \ge 0$에서 $\langle f, q_n \rangle_w = 0$이면 $f$는 영함수이다. 또 모든 $n \ge 0$에서 $J^\circ$에서의 이상적분 $\int x^n f(x)\,w(x)\,dx$가 $0$이면 $f$는 영함수이다.
6. (고른 수렴과의 관계)
   - (i) 실수열 $(a_n)_{n \ge 0}$에 대하여 $\sum_{n=0}^{\infty} |a_n|\,\lVert q_n \rVert_w$가 수렴하고, $c < d$이며 $[c, d] \subseteq J^\circ$인 모든 $c$, $d$에 대하여 $\sum_{n=0}^{N} a_n q_n$이 $[c, d]$에서 $f$로 고르게 수렴하면, 모든 $n$에서 $a_n = c_n(f)$이다.
   - (ii) $h : J^\circ \to \mathbb{R}$가 함수이고, $c < d$이며 $[c, d] \subseteq J^\circ$인 모든 $c$, $d$에 대하여 $S_N f$가 $[c, d]$에서 $h$로 고르게 수렴하면, $J^\circ$의 모든 $x$에서 $h(x) = f(x)$이다.
:::

:::english
The space $C_w(J)$ of a weighted inner product and the interval $J^\circ$, the inner product $\langle \cdot, \cdot \rangle_w$, the norm $\lVert \cdot \rVert_w$, the weight $w_\alpha$ and the Laguerre polynomials $\operatorname{Lag}^{(\alpha)}_n$ are those of the entry on Laguerre polynomials, and the Hermite polynomials $\operatorname{Hr}_n$ those of the entry on Hermite polynomials. Polynomial functions are those of the entry on polynomial functions, degree that of the entry on coefficients and degree, finite sums and series from $0$ those of the entry on series indexed from zero, and uniform convergence that of the entry with that name.

**The two cases.** In what follows we fix one of the following two cases.

- The Laguerre case: $\alpha$ is a real number greater than $-1$, $J = [0, \infty)$, $w = w_\alpha$, and $q_n = \operatorname{Lag}^{(\alpha)}_n$ for every integer $n \ge 0$.
- The Hermite case: $J = \mathbb{R}$, $w(x) = \exp(-x^2)$, and $q_n = \operatorname{Hr}_n$ for every integer $n \ge 0$.

The restriction of a polynomial function to $J$ is written with the same symbol and is also called a polynomial function. All polynomial functions belong to $C_w(J)$, and $\lVert q_n \rVert_w > 0$.

**Coefficients and partial sums of the expansion.** For $f \in C_w(J)$ and integers $n$, $N$ at least $0$ we put
$$
\begin{aligned}
c_n(f) &= \frac{\langle f, q_n \rangle_w}{\lVert q_n \rVert_w^2}, \\
S_N f &= \sum_{n=0}^{N} c_n(f)\,q_n .
\end{aligned}
$$

If $f, g \in C_w(J)$, the following hold.

1. (Best approximation) If $N \ge 0$ and $p$ is the zero function or a polynomial function of degree at most $N$, then $\lVert f - S_N f \rVert_w \le \lVert f - p \rVert_w$. Moreover $\lVert f - S_{N+1} f \rVert_w \le \lVert f - S_N f \rVert_w$.
2. (Approximation by polynomial functions) For every positive real number $\varepsilon$ there is a polynomial function $p$ with $\lVert f - p \rVert_w < \varepsilon$.
3. (Convergence in weighted mean square) As $N$ grows, $\lVert f - S_N f \rVert_w$ converges to $0$. Conversely, if for a real sequence $(a_n)_{n \ge 0}$ the norm $\bigl\lVert f - \sum_{n=0}^{N} a_n q_n \bigr\rVert_w$ converges to $0$, then $a_n = c_n(f)$ for every $n$.
4. (Parseval's identity) The following two series converge, and
   $$
   \begin{aligned}
   \lVert f \rVert_w^2 &= \sum_{n=0}^{\infty} c_n(f)^2\,\lVert q_n \rVert_w^2, \\
   \langle f, g \rangle_w &= \sum_{n=0}^{\infty} c_n(f)\,c_n(g)\,\lVert q_n \rVert_w^2 .
   \end{aligned}
   $$
5. (Completeness) If $\langle f, q_n \rangle_w = 0$ for every $n \ge 0$, then $f$ is the zero function. Also, if the improper integral $\int x^n f(x)\,w(x)\,dx$ over $J^\circ$ is $0$ for every $n \ge 0$, then $f$ is the zero function.
6. (Relation with uniform convergence)
   - (i) Suppose that for a real sequence $(a_n)_{n \ge 0}$ the series $\sum_{n=0}^{\infty} |a_n|\,\lVert q_n \rVert_w$ converges, and that for all $c < d$ with $[c, d] \subseteq J^\circ$ the sums $\sum_{n=0}^{N} a_n q_n$ converge uniformly to $f$ on $[c, d]$. Then $a_n = c_n(f)$ for every $n$.
   - (ii) If $h : J^\circ \to \mathbb{R}$ is a function and for all $c < d$ with $[c, d] \subseteq J^\circ$ the sums $S_N f$ converge uniformly to $h$ on $[c, d]$, then $h(x) = f(x)$ for every $x$ in $J^\circ$.
:::

## 직관

유계인 닫힌구간에서는 연속함수를 다항함수로 얼마든지 고르게 가까이할 수 있습니다. 반직선이나 직선 전체에서는 그럴 수 없습니다. 상수가 아닌 다항함수는 멀리서 한없이 커지므로, 유계인 함수와의 차이가 구간 전체에서는 유계조차 아닙니다. 하지만 멀리서 빠르게 줄어드는 가중치를 곱해 차이를 재면 이야기가 달라집니다. 먼 곳의 큰 차이를 가중치가 눌러 주기 때문입니다.

그렇다고 가중치가 무엇이든 되는 것은 아닙니다. 아래 반례의 가중치는 어떤 거듭제곱을 곱해도 적분이 수렴할 만큼 빨리 줄지만, 다항함수로는 가까이할 수 없는 함수가 남습니다. 라게르와 에르미트의 가중치에서 근사가 되는 까닭은 생성함수에 있습니다. 생성함수의 등식은 $\exp(-mx)$나 $\cos ax$, $\sin ax$ 같은 함수를 직교다항식의 급수로 적어 주고, 그 급수는 노름으로도 수렴합니다.

그러면 일은 둘로 나뉩니다. 먼저 $f$를 멀리서 $0$인 함수로 바꿉니다. 꼬리의 적분이 작으므로 잃는 것이 적습니다. 다음으로 그 함수를 $\exp(-mx)$들이나 코사인과 사인의 일차결합으로 고르게 가까이합니다. 반직선에서는 $y = \exp(-x)$로 두면 구간이 $(0, 1]$로 바뀌어 바이어슈트라스 근사 정리를 쓸 수 있습니다. 직선에서는 넉넉히 긴 주기를 잡아 삼각다항식으로 가까이하고, 한 주기 바깥은 가중치의 꼬리에 맡깁니다.

## 증명

:::idea
다항함수로 노름을 기준으로 얼마든지 가까이할 수 있는 함수 전체는 일차결합과 극한에 대하여 닫혀 있다. 생성함수의 급수에서 지수함수나 코사인과 사인이 여기에 드는 것을 보고, 이 함수들의 일차결합으로 멀리서 $0$인 연속함수를, 다시 그것으로 $C_w(J)$의 모든 함수를 가까이한다. 나머지는 직교사영의 성질에서 나온다.
:::

:::hint
$S_N f$는 차수가 $N$ 이하인 다항함수의 공간으로의 직교사영이다. 그러므로 좋은 다항함수를 하나만 찾으면 $S_N f$는 그보다 나쁘지 않다.
:::

:::hint
라게르의 생성함수에서 $\frac{t}{1 - t} = m$이 되게 하는 $t$를 찾아보라. 에르미트의 생성함수에서는 $2xt = iax$가 되게 해 보라.
:::

:::hint
부분합이 $J^\circ$의 유계인 닫힌구간마다 고르게 수렴한다는 것만으로는 노름으로 수렴한다고 할 수 없다. 노름의 급수가 수렴한다는 것을 함께 써서 먼저 $[c, d]$에서의 적분을 어림한 다음 $[c, d]$를 넓혀 보라.
:::

:::proof
$\lVert \cdot \rVert_w$와 $\langle \cdot, \cdot \rangle_w$를 $\lVert \cdot \rVert$와 $\langle \cdot, \cdot \rangle$로 줄여 쓰고, $J^\circ$에서의 이상적분을 $\int_{J^\circ}$로 쓴다.

**1단계: 준비와 (1).** 다항함수가 모두 $C_w(J)$에 드는 것은 라게르의 경우 [[laguerre-polynomials|라게르 다항식]]의 (1), 에르미트의 경우 [[hermite-polynomials|에르미트 다항식]]의 (4)이다. 라게르 다항식의 (2)와 (6), 에르미트 다항식의 (1)과 (5)에 의해 $q_n$은 차수가 $n$이고, 서로 다른 $q_n$은 직교하며, $\lVert q_n \rVert > 0$이다($\Gamma$의 값은 양수이다. [[gamma-function|감마함수]]의 (1)).

$E_N$을 영함수와 차수가 $N$ 이하인 다항함수 전체의 공간이라 하자. $q_0, \dots, q_N$은 $E_N$에 든다. 거꾸로 차수가 $m \le N$인 다항함수에서 $q_m$의 알맞은 실수배를 빼면 영함수이거나 차수가 $m$보다 작은 다항함수가 되므로, 차수에 대한 귀납법으로 $E_N$은 $q_0, \dots, q_N$의 생성이다. 따라서 [[orthogonal-projection|직교사영]]의 (3)에 의해 $S_N f$는 $f$의 $E_N$으로의 직교사영이고, 직교사영의 (2)가 (1)의 첫 부등식이다. $S_N f \in E_{N+1}$이므로 $N + 1$에서의 첫 부등식에 $p = S_N f$를 넣으면 둘째 부등식을 얻는다.

상수함수 $1$은 다항함수이므로
$$
W = \int_{J^\circ} w
$$
는 수렴한다. $h : J \to \mathbb{R}$가 연속이고 모든 값에서 $|h| \le B$이면 $h^2 w \le B^2 w$이므로, [[absolute-convergence-of-improper-integrals|이상적분의 절대수렴과 조건수렴]]의 (4)와 이상적분의 단조성에 의해 $h \in C_w(J)$이고
$$
\lVert h \rVert \le B\sqrt{W} \qquad (\ast)
$$
이다.

**2단계: 노름의 급수로 어림하기.** $u_0, u_1, \dots$가 다항함수이고 $\sum_{n=0}^{\infty} \lVert u_n \rVert$가 수렴하며, $\sigma_M = \sum_{n=0}^{M} u_n$이 $J^\circ$에 드는 모든 $[c, d]$에서 $h \in C_w(J)$로 고르게 수렴한다고 하자. 그러면 $0$ 이상인 모든 정수 $N$에서
$$
\lVert h - \sigma_N \rVert \le \sum_{n=N+1}^{\infty} \lVert u_n \rVert \qquad (\ast\ast)
$$
임을 보인다. 오른쪽을 $T$라 하자. $c < d$이고 $[c, d] \subseteq J^\circ$라 하자. $[c, d]$에서 $|h - \sigma_N|$의 최댓값을 $K$, $|h - \sigma_M|$의 최댓값을 $\delta_M$이라 하면([[extreme-value-theorem|최대·최소 정리]]의 (2)) $\delta_M$은 $M$이 커질 때 $0$으로 수렴한다. $A = h - \sigma_N$과 $B = \sigma_M - \sigma_N$으로 두면 $[c, d]$에서 $|A - B| \le \delta_M$이므로
$$
\begin{aligned}
A^2 - B^2 &= (A - B)(2A - (A - B)) \\
&\le \delta_M(2K + \delta_M)
\end{aligned}
$$
이다. $M > N$이면 [[triangle-inequality-for-norm|노름의 삼각부등식]]의 (5)에 의해 $\lVert \sigma_M - \sigma_N \rVert \le T$이고, $0$ 이상인 함수의 $[c, d]$에서의 적분은 $J^\circ$에서의 이상적분 이하이므로([[improper-integral-of-nonnegative-function|0 이상인 함수의 이상적분]]의 (6))
$$
\begin{aligned}
&\int_c^d (h - \sigma_N)^2\,w \\
&\quad \le \int_c^d (\sigma_M - \sigma_N)^2\,w \\
&\qquad + \delta_M(2K + \delta_M)\,W \\
&\quad \le T^2 + \delta_M(2K + \delta_M)\,W
\end{aligned}
$$
이다. $M$을 키우면 왼쪽은 $T^2$ 이하이다. $c$, $d$는 임의이므로 같은 (6)에 의해 $\lVert h - \sigma_N \rVert^2 \le T^2$이다.

**3단계: 다항함수로 가까이할 수 있는 함수.** $h \in C_w(J)$ 가운데 모든 양의 실수 $\varepsilon$에 대하여 $\lVert h - p \rVert < \varepsilon$인 다항함수 $p$가 있는 것 전체의 집합을 $\mathcal{D}$라 하자. 삼각부등식에 의해 $\mathcal{D}$의 원소의 일차결합은 $\mathcal{D}$에 든다. 또 $f \in C_w(J)$이고 모든 양의 실수 $\varepsilon$에 대하여 $\lVert f - h \rVert < \varepsilon$인 $h \in \mathcal{D}$가 있으면 $f \in \mathcal{D}$이다. 2단계의 $h$는 $\mathcal{D}$에 든다. $(\ast\ast)$의 오른쪽이 $N$이 커질 때 $0$으로 수렴하기 때문이다.

*라게르의 경우.* $m$이 $0$ 이상인 정수이면 $x$에서의 값이 $\exp(-mx)$인 함수가 $\mathcal{D}$에 든다. $t = \frac{m}{1 + m}$으로 두면 $0 \le t < 1$이고 $1 - t = \frac{1}{1 + m}$, $\frac{t}{1 - t} = m$이므로, [[generating-functions-of-laguerre-and-hermite-polynomials|라게르 다항식과 에르미트 다항식의 생성함수]]의 (3)에 의해 모든 $x \ge 0$에서
$$
\begin{aligned}
&\exp(-mx) \\
&\quad = (1 + m)^{-\alpha-1} \sum_{n=0}^{\infty} t^n \operatorname{Lag}^{(\alpha)}_n(x)
\end{aligned}
$$
이다. 같은 항목의 (5)에 의해 부분합은 유계인 닫힌구간마다 고르게 수렴한다. $u_n = (1 + m)^{-\alpha-1}\,t^n \operatorname{Lag}^{(\alpha)}_n$으로 두면 라게르 다항식의 (8)에 의해 $\sum_n \lVert u_n \rVert$가 수렴한다. $\exp(-mx)$는 $[0, \infty)$에서 유계인 연속함수라 $(\ast)$에 의해 $C_w(J)$에 들고, 2단계를 쓸 수 있다.

*에르미트의 경우.* $a$가 실수이면 $x$에서의 값이 $\cos ax$인 함수와 $\sin ax$인 함수가 $\mathcal{D}$에 든다. 생성함수의 (1)에 $z = x$, $t = \frac{ia}{2}$를 넣으면 $2xt - t^2 = iax + \frac{a^2}{4}$이므로 [[cosine-and-sine|코사인과 사인]]의 (5)에 의해
$$
\begin{aligned}
&\cos ax + i \sin ax \\
&\quad = \exp\Bigl(-\frac{a^2}{4}\Bigr) \sum_{n=0}^{\infty} \operatorname{Hr}_n(x)\,\frac{i^n}{n!}\Bigl(\frac{a}{2}\Bigr)^n
\end{aligned}
$$
이다. 실수부를 보면
$$
u_n = \exp\Bigl(-\frac{a^2}{4}\Bigr)\,\frac{\operatorname{Re}(i^n)}{n!}\,\Bigl(\frac{a}{2}\Bigr)^n \operatorname{Hr}_n
$$
의 부분합이 $\cos ax$로 수렴한다. 복소수의 실수부의 절댓값은 그 복소수의 절댓값 이하이므로, 생성함수의 (5)를 $r = \frac{|a|}{2}$로 쓰면 수렴은 유계인 닫힌구간마다 고르다. $|\operatorname{Re}(i^n)| \le 1$이므로 에르미트 다항식의 (6)과 급수의 비교에 의해 $\sum_n \lVert u_n \rVert$가 수렴한다. $\cos ax$는 $(\ast)$에 의해 $C_w(J)$에 드므로 2단계를 쓸 수 있다. 실수부를 허수부로 바꾸면 $\sin ax$의 경우이다.

**4단계: 멀리서 $0$인 함수로 바꾸기.** $f \in C_w(J)$이고 $\varepsilon > 0$이라 하자. 양의 실수 $R$에 대하여
$$
\begin{aligned}
\chi_R(x) &= \min\{1, \max\{0, R + 1 - |x|\}\}, \\
g(x) &= f(x)\,\chi_R(x)
\end{aligned}
$$
로 둔다. $g : J \to \mathbb{R}$는 연속이고, $|x| \ge R + 1$이면 $g(x) = 0$이다. $0 \le \chi_R \le 1$이고 $|x| \le R$이면 $\chi_R(x) = 1$이므로 $(f - g)^2 \le f^2$이고 $|x| \le R$에서 $f - g = 0$이다. 따라서 라게르의 경우
$$
\lVert f - g \rVert^2 \le \int_R^\infty f^2 w
$$
이고, 에르미트의 경우
$$
\lVert f - g \rVert^2 \le \int_{-\infty}^{-R} f^2 w + \int_R^\infty f^2 w
$$
이다. [[properties-of-improper-integrals|이상적분의 성질]]의 (2)와 (5)에 의해 $R$이 커질 때 오른쪽은 $0$으로 수렴하므로, $\lVert f - g \rVert < \varepsilon$인 $R$이 있다. 라게르의 경우 $-1 < \alpha < 0$이면 $w$는 $0$ 가까이에서 유계가 아니지만, $f - g$가 $[0, R]$에서 $0$이므로 여기서는 문제가 되지 않는다.

따라서 3단계에 의해, 어떤 $R > 0$에 대하여 $|x| \ge R + 1$인 $J$의 모든 $x$에서 $g(x) = 0$인 연속함수 $g$가 모두 $\mathcal{D}$에 드는 것을 보이면 (2)가 증명된다. 이런 $g$와 $0 < \varepsilon \le 1$인 $\varepsilon$을 고정하자.

**5단계: 라게르의 경우.** $\varphi : [0, 1] \to \mathbb{R}$를 $\varphi(0) = 0$, $0 < y \le 1$에서 $\varphi(y) = g(-\ln y)$로 정한다. $0 < y \le 1$이면 $-\ln y \ge 0$이므로 뜻이 있다. $\varphi$는 $(0, 1]$의 각 점에서 연속함수의 합성이라 연속이다. $0 < y \le \exp(-R - 1)$이면 $-\ln y \ge R + 1$이라 $\varphi(y) = 0$이므로 $\varphi$는 $0$에서도 연속이다. [[weierstrass-approximation-theorem|바이어슈트라스 근사 정리]]의 (1)에 의해 $[0, 1]$에서 $|\varphi(y) - \sum_{m=0}^{k} b_m y^m| < \varepsilon$인 실수 $b_0, \dots, b_k$가 있다. $x \ge 0$이면 $y = \exp(-x)$를 넣어
$$
\Bigl|g(x) - \sum_{m=0}^{k} b_m \exp(-mx)\Bigr| < \varepsilon
$$
을 얻는다. $(\ast)$에 의해 왼쪽의 함수의 노름은 $\varepsilon\sqrt{W}$ 이하이다. 합은 3단계에 의해 $\mathcal{D}$에 들고 $\varepsilon$은 얼마든지 작게 잡을 수 있으므로 $g \in \mathcal{D}$이다.

**6단계: 에르미트의 경우.** $A = R + 1$이라 하고 $|g|$의 최댓값을 $H$라 하자. 이상적분의 성질의 (2)와 (5)에 의해
$$
(H + 1)^2 \Bigl(\int_{-\infty}^{-L} w + \int_L^\infty w\Bigr) \le \varepsilon^2
$$
인 $L > A$가 있다. [[rn-identifications-and-concatenation|ℝ¹, ℝ² 와의 대응과 벡터 이어 붙이기]]의 (2)로 $\mathbb{R}$과 $\mathbb{R}^1$을 같은 것으로 보고, 이 $L$로 [[trigonometric-approximation-in-several-variables|여러 변수의 삼각다항식에 의한 고른 근사]]의 (3)을 변수가 하나일 때 쓴다. 그러면 $0$ 이상인 정수 $m$에 대한 $\cos(\pi m x/L)$과 $\sin(\pi m x/L)$의 일차결합 $P$가 있어, $|x| \le L$이면 $|g(x) - P(x)| < \varepsilon$이고 $|x| > L$이면 $|g(x) - P(x)| \le H + \varepsilon \le H + 1$이다. 적분을 $-L$과 $L$에서 나누면
$$
\begin{aligned}
\lVert g - P \rVert^2 &\le \varepsilon^2 \int_{-L}^{L} w \\
&\quad + (H + 1)^2 \int_{-\infty}^{-L} w \\
&\quad + (H + 1)^2 \int_L^\infty w \\
&\le \varepsilon^2(W + 1)
\end{aligned}
$$
이다. 3단계에 의해 $P \in \mathcal{D}$이므로 $g \in \mathcal{D}$이다. 이로써 (2)가 증명되었다.

**7단계: (3).** $\varepsilon > 0$이라 하자. (2)에서 $\lVert f - p \rVert < \varepsilon$인 다항함수 $p$를 잡고, $p$가 영함수이거나 차수가 $N_0$ 이하이게 $N_0$을 잡으면, (1)에 의해 $N \ge N_0$인 모든 $N$에서 $\lVert f - S_N f \rVert \le \lVert f - p \rVert < \varepsilon$이다. 거꾸로 $\lVert f - \sum_{n=0}^{N} a_n q_n \rVert$이 $0$으로 수렴한다고 하자. $n$을 고정하면 $N \ge n$인 모든 $N$에서 직교와 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (2)에 의해
$$
\begin{aligned}
&\bigl|\langle f, q_n \rangle - a_n \lVert q_n \rVert^2\bigr| \\
&\quad = \Bigl|\Bigl\langle f - \sum_{k=0}^{N} a_k q_k,\ q_n \Bigr\rangle\Bigr| \\
&\quad \le \Bigl\lVert f - \sum_{k=0}^{N} a_k q_k \Bigr\rVert\,\lVert q_n \rVert
\end{aligned}
$$
이다. 왼쪽은 $N$과 상관없고 오른쪽은 $0$으로 수렴하므로 왼쪽은 $0$이고 $a_n = c_n(f)$이다.

**8단계: (4)와 (5).** 직교사영의 (5)와 [[orthonormal-list|직교하는 열과 정규직교 열]]의 (3)에 의해
$$
\begin{aligned}
\lVert f \rVert^2 &= \sum_{n=0}^{N} c_n(f)^2\,\lVert q_n \rVert^2 \\
&\quad + \lVert f - S_N f \rVert^2
\end{aligned}
$$
이다. $N$을 키우면 (3)에 의해 (4)의 첫 식을 얻는다. $c_n(f + g) = c_n(f) + c_n(g)$이고 $c_n(f - g) = c_n(f) - c_n(g)$이므로, $f + g$와 $f - g$의 첫 식을 빼고 $4$로 나누면 [[norm-in-inner-product-space|내적공간의 노름]]의 (6)에 의해 둘째 식을 얻는다.

모든 $n$에서 $\langle f, q_n \rangle = 0$이면 (4)에 의해 $\lVert f \rVert = 0$이고 $f$는 영함수이다. 모든 $n \ge 0$에서 $\int_{J^\circ} x^n f(x)\,w(x)\,dx = 0$이면 적분의 선형성에 의해 모든 다항함수 $p$에서 $\langle f, p \rangle = 0$이므로 앞의 경우이다.

**9단계: (6).** (i)의 가정에서 $u_n = a_n q_n$으로 두면 $\lVert u_n \rVert = |a_n|\,\lVert q_n \rVert$이므로 2단계에 의해 $\lVert f - \sum_{n=0}^{N} a_n q_n \rVert$은 $0$으로 수렴하고, (3)에 의해 $a_n = c_n(f)$이다.

(ii)를 보인다. $[c, d] \subseteq J^\circ$이고 $c < d$라 하자. 어떤 $x_0 \in [c, d]$에서 $\eta = |f(x_0) - h(x_0)| > 0$이라 하자. 고른 수렴에 의해 $N_1$이 있어 $N \ge N_1$인 모든 $N$과 $[c, d]$의 모든 점에서 $|S_N f - h| \le \frac{\eta}{8}$이다. 그러면 $|f(x_0) - S_{N_1} f(x_0)| \ge \frac{7\eta}{8}$이고 $f - S_{N_1} f$는 연속이므로, $x_0$을 품고 $[c, d]$에 드는 닫힌구간 $[c', d']$($c' < d'$)이 있어 그 위에서 $|f - S_{N_1} f| \ge \frac{3\eta}{4}$이다. $N \ge N_1$이면 $[c, d]$에서 $|S_N f - S_{N_1} f| \le \frac{\eta}{8} + \frac{\eta}{8} = \frac{\eta}{4}$이므로 $[c', d']$에서 $|f - S_N f| \ge \frac{\eta}{2}$이다. 따라서 그런 모든 $N$에서
$$
\begin{aligned}
\lVert f - S_N f \rVert^2 &\ge \int_{c'}^{d'} (f - S_N f)^2\,w \\
&\ge \frac{\eta^2}{4} \int_{c'}^{d'} w > 0
\end{aligned}
$$
이다. 이것은 (3)과 모순이다. 따라서 $[c, d]$에서 $h = f$이고, $[c, d]$는 임의이므로 $J^\circ$에서 $h = f$이다.
:::

## 예시와 반례

:::example[지수함수의 라게르 전개]
$\alpha = 0$이고 $f(x) = \exp(-x)$라 합시다. 증명의 3단계에서 $m = 1$로 두면 $t = \frac{1}{2}$이고
$$
\exp(-x) = \sum_{n=0}^{\infty} \frac{1}{2^{n+1}} \operatorname{Lag}^{(0)}_n(x)
$$
입니다. $\lVert \operatorname{Lag}^{(0)}_n \rVert_w = 1$이므로 (6)의 (i)에 의해 $c_n(f) = 2^{-(n+1)}$입니다. 파스발 등식의 두 쪽을 따로 계산하면
$$
\begin{aligned}
\int_0^\infty \exp(-2x)\exp(-x)\,dx &= \frac{1}{3}, \\
\sum_{n=0}^{\infty} \frac{1}{4^{n+1}} &= \frac{1}{3}
\end{aligned}
$$
로 같습니다. 남은 오차는 $\lVert f - S_N f \rVert_w^2 = \frac{1}{3} \cdot 4^{-(N+1)}$입니다.
:::

:::example[꺾인 함수의 에르미트 전개]
에르미트의 경우에 $f(x) = |x|$라 합시다. $f$는 $0$에서 미분가능하지 않지만 (3)을 쓸 수 있습니다. $\int_{-\infty}^{\infty} |x|\,w = 1$이고 $\int_{-\infty}^{\infty} |x|^3\,w = 1$이므로
$$
\begin{aligned}
c_0(f) &= \frac{1}{\sqrt{\pi}}, \\
c_1(f) &= 0, \\
c_2(f) &= \frac{4 - 2}{8\sqrt{\pi}} = \frac{1}{4\sqrt{\pi}}
\end{aligned}
$$
이고
$$
S_2 f(x) = \frac{1}{\sqrt{\pi}}\Bigl(x^2 + \frac{1}{2}\Bigr)
$$
입니다. $\lVert f \rVert_w^2 = \frac{\sqrt{\pi}}{2} = 0.8862\ldots$이고 파스발 등식의 처음 세 항의 합은 $\frac{3}{2\sqrt{\pi}} = 0.8462\ldots$입니다. 세 항만으로 $\lVert f \rVert_w^2$의 $95$퍼센트쯤을 얻습니다.
:::

:::counterexample[다항함수로 근사할 수 없는 가중치]
$C_w(J)$의 가중치를 아무것으로나 바꾸면 (2)와 (5)가 깨질 수 있습니다. $J = [0, \infty)$이고 $(0, \infty)$에서 $w(x) = \exp(-(\ln x)^2)$이라 합시다. $k$가 $0$ 이상인 정수일 때 $x = \exp(s)$로 치환하면
$$
\begin{aligned}
&\int_0^\infty x^k\,w(x)\,dx \\
&\quad = \int_{-\infty}^{\infty} \exp((k + 1)s - s^2)\,ds
\end{aligned}
$$
가 수렴하므로 다항함수는 모두 $C_w(J)$에 듭니다. 이제
$$
f(x) = x \sin(2\pi \ln x), \quad f(0) = 0
$$
으로 둡니다. $|f(x)| \le x$이므로 $f$는 $0$에서도 연속이고 $C_w(J)$에 듭니다. $n$이 $0$ 이상인 정수일 때 $x = \exp(s)$로, 이어서 $s = u + \frac{n + 2}{2}$로 치환하면 $(n + 2)s - s^2 = \frac{(n + 2)^2}{4} - u^2$이고 $\sin(2\pi u + (n + 2)\pi) = (-1)^n \sin(2\pi u)$이므로
$$
\begin{aligned}
&\int_0^\infty x^n f(x)\,w(x)\,dx \\
&\quad = (-1)^n \exp\Bigl(\frac{(n + 2)^2}{4}\Bigr) \\
&\qquad \cdot \int_{-\infty}^{\infty} \exp(-u^2)\sin(2\pi u)\,du
\end{aligned}
$$
입니다. 피적분함수가 홀함수이므로 이 값은 $0$입니다. 따라서 $f$는 영함수가 아닌데도 모든 다항함수와 직교합니다. 다항함수 $p$마다
$$
\begin{aligned}
\lVert f - p \rVert_w^2 &= \lVert f \rVert_w^2 + \lVert p \rVert_w^2 \\
&\ge \lVert f \rVert_w^2 > 0
\end{aligned}
$$
이므로 어떤 다항함수도 $f$에 $\lVert f \rVert_w$보다 가까이 가지 못합니다.
:::

## 확인 질문

:::check[x² 의 라게르 전개]
$\alpha = 0$인 라게르의 경우에 $f(x) = x^2$의 계수를 모두 구하고 파스발 등식을 확인하십시오.

**답.** $\operatorname{Lag}^{(0)}_0 = 1$, $\operatorname{Lag}^{(0)}_1(x) = 1 - x$, $\operatorname{Lag}^{(0)}_2(x) = 1 - 2x + \frac{x^2}{2}$이므로
$$
\begin{aligned}
x^2 &= 2\operatorname{Lag}^{(0)}_0(x) - 4\operatorname{Lag}^{(0)}_1(x) \\
&\quad + 2\operatorname{Lag}^{(0)}_2(x)
\end{aligned}
$$
입니다. 따라서 $c_0 = 2$, $c_1 = -4$, $c_2 = 2$이고 나머지는 $0$입니다. 세 다항식의 노름은 모두 $1$이므로 파스발 등식의 오른쪽은 $4 + 16 + 4 = 24$이고, 왼쪽은 $\int_0^\infty x^4 \exp(-x)\,dx = 4! = 24$입니다.
:::

:::check[어떤 번호부터 모두 직교하는 함수]
$f \in C_w(J)$이고 $5$ 이상인 모든 $n$에서 $f$와 $q_n$이 직교합니다. $f$는 어떤 함수입니까?

**답.** 차수가 $4$ 이하인 다항함수이거나 영함수입니다. $n \ge 5$이면 $c_n(f) = 0$이므로 $N \ge 4$인 모든 $N$에서 $S_N f = S_4 f$입니다. (3)에 의해 $\lVert f - S_4 f \rVert_w = 0$이고, 내적의 성질에 의해 $f = S_4 f$입니다.
:::

:::check[짝함수의 에르미트 전개]
에르미트의 경우에 $f \in C_w(\mathbb{R})$가 짝함수이면 어떤 계수가 반드시 $0$입니까?

**답.** $n$이 홀수인 $c_n(f)$입니다. 에르미트 다항식의 (1)에 의해 $\operatorname{Hr}_n(-x) = (-1)^n \operatorname{Hr}_n(x)$이고 $w$는 짝함수이므로, $n$이 홀수이면 $f \operatorname{Hr}_n w$는 홀함수이고 그 이상적분은 $0$입니다. 위의 예에서 $|x|$의 계수 $c_1$이 $0$인 것이 그 경우입니다.
:::
