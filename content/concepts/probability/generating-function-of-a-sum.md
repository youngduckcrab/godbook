---
title: 독립인 확률변수의 합의 생성함수
title_en: Generating Function of a Sum of Independent Random Variables
aliases: [합의 확률 생성함수, 생성함수의 곱, probability generating function of a sum, generating function of a sum of independent random variables]
kind: theorem
field: probability
msc: ["60E10"]
level: undergrad
summary: 값이 0 이상인 정수인 독립인 두 확률변수 X, Y 의 합의 확률 생성함수는 −1 이상 1 이하인 모든 z 에서 h_{X+Y}(z) = h_X(z)h_Y(z) 이고, 합의 멱급수의 계수는 두 멱급수의 계수의 코시 곱이다. 서로 독립인 n 개의 합의 확률 생성함수는 각각의 확률 생성함수의 곱이고, 모두 같은 분포를 가지면 하나의 확률 생성함수의 n제곱이다.
requires: [set, subset, function, real-valued-function, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, finite-sum-of-reals, finite-product-of-reals, series-indexed-from-zero, polynomials-and-polynomial-functions, power-series, power-series-examples, cauchy-product, absolute-convergence-of-cauchy-product, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, joint-distribution, product-probability-space, independent-random-variables, distribution-of-a-sum, probability-generating-function, uniqueness-of-probability-generating-function]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 10.1절 Generating Functions for Discrete Distributions, 소절 Properties 의 h_Z(z) = h_X(z)h_Y(z) 문단 (p.371), Example 10.5 (p.371–372), Example 10.6 (p.372); 10.1절 연습문제 6, 8, 9 (p.375–376); 10.2절 Branching Processes, k_n(z) = (k(z))^n 문단 (p.383)
    checked: original
    note: "출처 10.1절 소절 Properties(p.370–371)의 p.371 문단은 X 와 Y 가 독립이고 Z = X + Y 이면 g_Z(t) = g_X(t)g_Y(t), h_Z(z) = h_X(z)h_Y(z) 라고 진술한다. 출처의 증명은 e^{tX} 와 e^{tY} 가 독립이라는 것(연습문제 5.2.38)과 기댓값의 곱 E(e^{tX}e^{tY}) = E(e^{tX})E(e^{tY}) 로 g_Z 의 식을 얻은 뒤 'replacing t by log z' 로 h_Z 의 식을 얻는다. log z 는 양수 z 에서만 정해진다. 이 항목은 기댓값을 쓰지 않고, 출처 7.1절의 합성곱(이 사이트의 독립인 정수값 확률변수의 합의 분포 항목의 (5))과 급수와 멱급수 강의의 코시 곱으로 −1 이상 1 이하인 모든 z 에서 (1)을 증명한다. 출처 p.371 의 같은 문단은 합의 분포가 두 분포의 합성곱이라는 것을 7장에서 보았다고 적는다. (1)의 계수 식이 그것이다. 출처 Example 10.6(p.372)은 값이 0 이상인 모든 정수인 두 기하분포의 합에 같은 곱 공식을 쓴다. 출처 Example 10.5(p.371)는 Z = X + Y 를 두고 'the range of X is {0, 1, 2, . . . , 2n} and X has binomial distribution' 이라 적는데, 이어지는 식이 p_Z(j) 이므로 두 곳의 X 는 Z 여야 한다(인쇄 쪽 p.371 을 PDF 화면으로 보아도 두 곳 모두 X 이다). 출처 10.2절(p.383)은 S_n = X_1 + ⋯ + X_n 의 X_j 가 독립이고 같은 분포를 가지면 생성함수가 k_n(z) = (k(z))^n 이라 적는다. 이 항목의 (3)이 그것이다. 이 항목의 (2)의 서로 독립인 n 개의 경우는 독립인 확률변수 항목의 (5)와 귀납으로 증명한다. 예시 '네 값의 균등 분포와 두 값의 분포의 합'은 출처 10.1절 연습문제 6(p.375)(분포의 합성곱을 직접 계산하고 h_2(z) = (h(z))^2 을 확인하기)과 연습문제 9(p.375–376)(두 주사위의 합의 생성함수)와 같은 발상이다. 확인 질문 '$X_1, X_2, X_3$이 서로 독립이고 $X_i(\\Omega) \\subseteq \\{0, 2\\}$, $P(X_i = 0) = P(X_i = 2) = 1/2$이면 $P(X_1 + X_2 + X_3 = 4)$는?'은 출처 10.1절 연습문제 8(p.375)(값이 0, 1 인 독립 시행의 합 S_n 의 생성함수)과 같은 발상이다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Grinstead–Snell Example 10.5 의 X/Z 오식 원문 대조, 계수 유일성 (2) 의 점열 꼴 대조). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간과 그 확률은 [[discrete-probability-space|이산 확률공간]]의 것이고, 같은 분포를 갖는다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 두 확률변수의 합 $X + Y$는 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이고, 독립과 서로 독립은 [[independent-random-variables|독립인 확률변수]]의 것이다. $\mathbb{Z}_{\ge 0}$, $X$의 멱급수, 확률 생성함수 $h_X$는 [[probability-generating-function|확률 생성함수]]의 것이다. 0부터 번호가 붙은 수열과 그 유한 합 $\sum_{k=0}^{j}$는 [[series-indexed-from-zero]]의 것이고, 코시 곱은 [[cauchy-product]]의 것이다. 유한 합 $\sum_{i=1}^{k}$는 [[finite-sum-of-reals|실수의 유한 합]]의 것이고, 길이 $n$인 실수의 열의 곱 $c_1 \cdots c_n$은 [[finite-product-of-reals|실수의 유한 곱]]의 것이다. 거듭제곱은 [[power-of-a-real-number]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률이다.

1. (독립인 두 확률변수) $X$, $Y$가 $(\Omega, m)$ 위의 독립인 확률변수이고 $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$, $Y(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이라 하자. 그러면 $(X + Y)(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고, $0$ 이상인 모든 정수 $j$에서
   $$
   \begin{aligned}
   &P(X + Y = j) \\
   &= \sum_{k=0}^{j} P(X = k)\,P(Y = j - k)
   \end{aligned}
   $$
   이다. 곧 $X + Y$의 멱급수의 계수는 $X$의 멱급수의 계수와 $Y$의 멱급수의 계수의 코시 곱이다. 또 $z \in [-1, 1]$인 모든 $z$에서
   $$
   h_{X+Y}(z) = h_X(z)\, h_Y(z)
   $$
   이다.
2. (서로 독립인 $n$개) $n$이 자연수이고 $X_1, \dots, X_n$이 $(\Omega, m)$ 위의 서로 독립인 확률변수이며 모든 $i$에서 $X_i(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이라 하자. $1 \le k \le n$마다 $\omega$에서의 값이 $\sum_{i=1}^{k} X_i(\omega)$인 확률변수를 $S_k$라 하자. 그러면 모든 $k$에서 $S_k(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고, $z \in [-1, 1]$인 모든 $z$에서
   $$
   h_{S_n}(z) = h_{X_1}(z) \cdots h_{X_n}(z)
   $$
   이다. 오른쪽은 $i$번째 항이 $h_{X_i}(z)$인 길이 $n$인 실수의 열의 곱이다.
3. (같은 분포) (2)의 가정에 더해 모든 $i$에서 $X_i$와 $X_1$이 같은 분포를 가지면, $z \in [-1, 1]$인 모든 $z$에서 $h_{S_n}(z) = \bigl(h_{X_1}(z)\bigr)^n$이다.
:::

:::english
Discrete probability spaces and their probabilities are as in the entry on discrete probability spaces, and being identically distributed is as in the entry on random variables and their distributions. The sum $X + Y$ of two random variables is as in (4) of the entry on joint distributions and marginal distributions, and independence and mutual independence are as in the entry on independent random variables. $\mathbb{Z}_{\ge 0}$, the power series of $X$ and the probability generating function $h_X$ are as in the entry on probability generating functions. Sequences indexed from zero and their finite sums $\sum_{k=0}^{j}$ are as in the entry on sequences and series indexed from zero, and the Cauchy product is as in the entry on the Cauchy product. Finite sums $\sum_{i=1}^{k}$ are as in the entry on finite sums of real numbers, and the product $c_1 \cdots c_n$ of a sequence of real numbers of length $n$ is as in the entry on finite products of real numbers. Powers are as in the entry on powers of a real number. Below, $(\Omega, m)$ is a discrete probability space and $P$ its probability.

1. (Two independent random variables) Let $X$, $Y$ be independent random variables on $(\Omega, m)$ with $X(\Omega) \subseteq \mathbb{Z}_{\ge 0}$ and $Y(\Omega) \subseteq \mathbb{Z}_{\ge 0}$. Then $(X + Y)(\Omega) \subseteq \mathbb{Z}_{\ge 0}$, and for every integer $j \ge 0$
   $$
   \begin{aligned}
   &P(X + Y = j) \\
   &= \sum_{k=0}^{j} P(X = k)\,P(Y = j - k).
   \end{aligned}
   $$
   That is, the coefficients of the power series of $X + Y$ are the Cauchy product of the coefficients of the power series of $X$ and of $Y$. Moreover, for every $z \in [-1, 1]$
   $$
   h_{X+Y}(z) = h_X(z)\, h_Y(z).
   $$
2. ($n$ mutually independent random variables) Let $n$ be a natural number and let $X_1, \dots, X_n$ be mutually independent random variables on $(\Omega, m)$ with $X_i(\Omega) \subseteq \mathbb{Z}_{\ge 0}$ for every $i$. For $1 \le k \le n$ let $S_k$ be the random variable whose value at $\omega$ is $\sum_{i=1}^{k} X_i(\omega)$. Then $S_k(\Omega) \subseteq \mathbb{Z}_{\ge 0}$ for every $k$, and for every $z \in [-1, 1]$
   $$
   h_{S_n}(z) = h_{X_1}(z) \cdots h_{X_n}(z).
   $$
   The right-hand side is the product of the sequence of real numbers of length $n$ whose $i$th term is $h_{X_i}(z)$.
3. (Identical distributions) If, in addition to the hypotheses of (2), $X_i$ and $X_1$ are identically distributed for every $i$, then $h_{S_n}(z) = \bigl(h_{X_1}(z)\bigr)^n$ for every $z \in [-1, 1]$.
:::

## 직관

독립인 두 확률변수의 합의 분포는 합성곱 $\sum_{k=0}^{j} P(X = k)\,P(Y = j - k)$로 구합니다([[distribution-of-a-sum|독립인 정수값 확률변수의 합의 분포]]). 이 식은 두 다항식을 곱할 때 $z^j$의 계수를 모으는 식과 똑같습니다. $z^k$와 $z^{j-k}$를 곱하면 $z^j$가 되기 때문입니다. 그래서 확률 생성함수로 옮기면 번거로운 합성곱이 함수의 곱셈 한 번이 됩니다.

두 사람이 각자 주사위를 굴려 눈의 합을 내는 상황에 비유할 수 있습니다. 합이 $j$가 되는 방법을 하나하나 세는 대신, 각자의 "눈의 목록"을 다항식으로 적어 곱하면 합이 $j$인 경우의 확률이 $z^j$의 계수로 한꺼번에 나옵니다. 비유가 수학과 맞아떨어지는 곳은 두 사람이 서로 영향을 주지 않는다는 것, 곧 독립입니다. 독립이 아니면 곱의 계수가 합의 분포와 다를 수 있습니다(아래 반례).

$n$개의 합은 $X_1 + \cdots + X_{k}$와 $X_{k+1}$이 독립이라는 것을 써서 두 개씩 차례로 더합니다((2)). 값이 무한히 많아도 $[-1, 1]$의 모든 $z$에서 두 급수가 절대수렴하므로 곱셈이 그대로 통합니다.

## 증명

:::idea
합의 분포가 합성곱이라는 것으로 계수가 코시 곱임을 얻고, 절대수렴하는 두 급수의 코시 곱의 합이 두 합의 곱이라는 것을 $[-1, 1]$의 각 $z$에 쓴다. $n$개의 경우는 앞의 $k$개의 합과 다음 하나가 독립이라는 것으로 귀납한다.
:::

:::proof
**(1)의 증명.** $\omega \in \Omega$이면 $X(\omega)$와 $Y(\omega)$는 $0$ 이상인 정수이다. [[distribution-of-a-sum|독립인 정수값 확률변수의 합의 분포]]의 (2)에 의해 $X + Y$는 정수값 확률변수이므로 $(X + Y)(\omega)$는 정수이고, [[order-properties-of-reals]]의 (2)의 (iii)에 의해 $0 = 0 + 0 \le X(\omega) + Y(\omega)$이다. 따라서 $(X + Y)(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이다.

$0$ 이상인 정수 $k$마다 $x_k = P(X = k)$, $y_k = P(Y = k)$로 두고, $(x_k)_{k \ge 0}$과 $(y_k)_{k \ge 0}$의 코시 곱을 $(w_j)_{j \ge 0}$이라 하자. 곧 $w_j = \sum_{k=0}^{j} x_k y_{j-k}$이다. 같은 항목의 (5)에 의해 $0$ 이상인 정수 $j$에서 $P(X + Y = j)$는 $(\mathbb{R}, +)$에서의 유한 합 $\sum_{k=0}^{j} x_k y_{j-k}$이고, [[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (5)의 (i)에 의해 이 합은 [[series-indexed-from-zero]]의 유한 합 $\sum_{k=0}^{j} x_k y_{j-k} = w_j$와 같다. 이것이 계수에 관한 주장이다.

이제 $z \in [-1, 1]$이라 하자. [[probability-generating-function|확률 생성함수]]의 (1)에 의해 $X$의 멱급수와 $Y$의 멱급수는 $z$에서 절대수렴한다. 곧 $k$에서의 값이 $x_k z^k$인 수열과 $y_k z^k$인 수열의 급수는 절대수렴하고 그 합은 각각 $h_X(z)$, $h_Y(z)$이다. [[cauchy-product]]의 (4)를 $t = z$에 쓰면 두 수열의 코시 곱은 $j$에서의 값이 $w_j z^j$인 수열이다. [[absolute-convergence-of-cauchy-product]]의 (1)에 의해 그 급수는 수렴하고
$$
\sum_{j=0}^{\infty} w_j z^j = h_X(z)\, h_Y(z)
$$
이다. 위에서 $w_j = P(X + Y = j)$이므로 왼쪽은 $X + Y$의 멱급수의 $z$에서의 합 $h_{X+Y}(z)$이다.

**(2)의 증명.** $z \in [-1, 1]$을 하나 고정하고, $1 \le k \le n$인 정수 $k$에 대한 다음 주장을 귀납법으로 보인다: $S_k(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고 $h_{S_k}(z) = h_{X_1}(z) \cdots h_{X_k}(z)$이다. 오른쪽은 $i$번째 항이 $h_{X_i}(z)$인 길이 $k$인 열의 곱이다.

$k = 1$: [[finite-sum-of-reals|실수의 유한 합]]의 (2)에 의해 모든 $\omega$에서 $S_1(\omega) = \sum_{i=1}^{1} X_i(\omega) = X_1(\omega)$이므로 [[real-valued-function]]의 (2)에 의해 $S_1 = X_1$이다. 따라서 $S_1(\Omega) = X_1(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고, [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해 길이 $1$인 열의 곱은 $h_{X_1}(z) = h_{S_1}(z)$이다.

$k$에서 $k + 1$로($k + 1 \le n$): 실수의 유한 합의 (3)에 의해 모든 $\omega$에서
$$
S_{k+1}(\omega) = S_k(\omega) + X_{k+1}(\omega)
$$
이므로 $S_{k+1}$은 [[joint-distribution|결합분포와 주변분포]]의 (4)의 합 $S_k + X_{k+1}$이다. $1 < 2 < \cdots < k + 1$은 $\{1, \dots, n\}$ 안의 증가하는 번호의 열이므로 [[independent-random-variables|독립인 확률변수]]의 (4)의 (i)에 의해 $X_1, \dots, X_{k+1}$은 서로 독립이다. $k + 1 \ge 2$이므로 같은 항목의 (5)에 의해 $\omega$에서의 값이 $\sum_{i=1}^{k} X_i(\omega)$인 확률변수, 곧 $S_k$와 $X_{k+1}$은 독립이다. 귀납 가정에 의해 $S_k(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고 가정에 의해 $X_{k+1}(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이므로, (1)에 의해 $S_{k+1}(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이고
$$
\begin{aligned}
h_{S_{k+1}}(z) &= h_{S_k}(z)\, h_{X_{k+1}}(z) \\
&= \bigl(h_{X_1}(z) \cdots h_{X_k}(z)\bigr)\, h_{X_{k+1}}(z)
\end{aligned}
$$
이다. 실수의 유한 곱의 (1)에 의해 오른쪽은 길이 $k + 1$인 열의 곱 $h_{X_1}(z) \cdots h_{X_{k+1}}(z)$이다. 귀납법에 의해 $k = n$에서 주장이 성립한다.

**(3)의 증명.** 모든 $i$에서 $X_i$와 $X_1$이 같은 분포를 가지므로 [[probability-generating-function|확률 생성함수]]의 (3)에 의해 $h_{X_i} = h_{X_1}$이고, 특히 $h_{X_i}(z) = h_{X_1}(z)$이다. 따라서 (2)의 오른쪽은 모든 항이 $h_{X_1}(z)$인 길이 $n$인 열의 곱이고, 실수의 유한 곱의 (4)에 의해 $\bigl(h_{X_1}(z)\bigr)^n$이다.
:::

## 예시와 반례

:::example[네 값의 균등 분포와 두 값의 분포의 합]
$\Omega_1 = \{0, 1, 2, 3\}$ 위의 [[uniform-distribution|균등 분포]]를 $m_1$이라 하고, $\Omega_2 = \{0, 2\}$ 위에 $m_2(0) = 2/3$, $m_2(2) = 1/3$인 이산 확률공간 $(\Omega_2, m_2)$를 잡습니다. 두 공간의 [[product-probability-space|곱 확률공간]] 위에서 $X$, $Y$를 첫째, 둘째 좌표 함수라 하면, [[independent-random-variables|독립인 확률변수]]의 (6)의 (i)에 의해 $X$와 $Y$는 독립이고 각각 $(\Omega_1, m_1)$, $(\Omega_2, m_2)$를 따릅니다. 또 $X$의 값은 $\Omega_1$에, $Y$의 값은 $\Omega_2$에 있으므로 둘 다 값이 $0$ 이상인 정수입니다. [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (ii)에 의해 $P(X = k) = 1/4$ ($k = 0, 1, 2, 3$), $P(Y = 0) = 2/3$, $P(Y = 2) = 1/3$이고 그 밖의 $0$ 이상인 정수에서는 확률이 $0$이므로, 확률 생성함수의 (4)에 의해 $z \in [-1, 1]$에서
$$
\begin{aligned}
h_X(z) &= \frac{1 + z + z^2 + z^3}{4}, \\
h_Y(z) &= \frac{2 + z^2}{3}
\end{aligned}
$$
입니다. (1)에 의해
$$
\begin{aligned}
&h_{X+Y}(z) \\
&= \frac{(1 + z + z^2 + z^3)(2 + z^2)}{12} \\
&= \frac{2 + 2z + 3z^2 + 3z^3 + z^4 + z^5}{12}
\end{aligned}
$$
입니다. 오른쪽은 계수가 $0$부터 $\tfrac{2}{12}, \tfrac{2}{12}, \tfrac{3}{12}, \tfrac{3}{12}, \tfrac{1}{12}, \tfrac{1}{12}$이고 그 뒤로 $0$인 멱급수의 합이므로([[power-series-examples|멱급수의 예]]의 (7)), [[uniqueness-of-probability-generating-function|확률 생성함수가 분포를 정한다]]의 (2)를 $\delta = 1$에 쓰면 $P(X + Y = j)$가 차례로 이 수들입니다. 계수의 합은 $12/12 = 1$입니다.

합성곱으로도 확인할 수 있습니다. (1)의 식에 의해
$$
\begin{aligned}
&P(X + Y = 2) \\
&= \tfrac14 \cdot \tfrac13 + \tfrac14 \cdot 0 + \tfrac14 \cdot \tfrac23 \\
&= \tfrac{3}{12} = \tfrac14
\end{aligned}
$$
이고, 이것은 $z^2$의 계수 $3/12$와 같습니다.
:::

:::counterexample[같은 확률변수를 두 번 더한 경우]
$\Omega = \{0, 1\}$ 위의 [[uniform-distribution|균등 확률공간]]에서 $X(\omega) = \omega$로 두면 $P(X = 0) = P(X = 1) = 1/2$이고, 확률 생성함수의 (4)에 의해 $h_X(z) = (1 + z)/2$입니다. 합 $X + X$는 $\omega = 0$에서 $0$, $\omega = 1$에서 $2$이므로 $P(X + X = 0) = P(X + X = 2) = 1/2$이고 $1$은 그 값이 아니어서 $P(X + X = 1) = 0$입니다. 따라서 확률 생성함수의 (4)에 의해 $h_{X+X}(z) = (1 + z^2)/2$입니다.

한편 $h_X(z)\,h_X(z) = (1 + 2z + z^2)/4$이고, $z = 0$에서 $h_{X+X}(0) = 1/2 \ne 1/4 = h_X(0)\,h_X(0)$입니다. (1)의 독립 가정이 여기서 깨집니다. $P(X = 0, X = 0) = P(\{0\}) = 1/2$이지만 $P(X = 0)\,P(X = 0) = 1/4$이므로 $X$와 $X$는 독립이 아닙니다.
:::

## 확인 질문

:::check[$X$, $Y$가 독립이고 $X(\Omega), Y(\Omega) \subseteq \mathbb{Z}_{\ge 0}$이며 $P(X = 0) = 1/3$, $P(Y = 0) = 3/4$이면 $P(X + Y = 0)$은?]
$1/4$입니다. [[probability-generating-function|확률 생성함수]]의 (1)에 의해 $h(0)$은 값이 $0$일 확률이므로, (1)에 의해 $P(X + Y = 0) = h_{X+Y}(0) = h_X(0)\,h_Y(0) = \tfrac13 \cdot \tfrac34 = \tfrac14$입니다. (1)의 계수 식을 $j = 0$에 써도 $P(X = 0)\,P(Y = 0) = 1/4$입니다.
:::

:::check[$X_1, X_2, X_3$이 서로 독립이고 $X_i(\Omega) \subseteq \{0, 2\}$, $P(X_i = 0) = P(X_i = 2) = 1/2$이면 $P(X_1 + X_2 + X_3 = 4)$는?]
$3/8$입니다. 모든 실수 $x$에서 $P(X_i = x)$는 $x = 0, 2$에서 $1/2$이고 그 밖에서는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (1)에 의해 $0$이므로, 세 확률변수는 같은 분포를 갖고 $h_{X_1}(z) = (1 + z^2)/2$입니다. (3)에 의해 $z \in [-1, 1]$에서
$$
\begin{aligned}
h_{S_3}(z) &= \Bigl(\frac{1 + z^2}{2}\Bigr)^3 \\
&= \frac{1 + 3z^2 + 3z^4 + z^6}{8}
\end{aligned}
$$
입니다. 여기서 $S_3$은 (2)의 것으로 $\omega$에서의 값이 $\sum_{i=1}^{3} X_i(\omega) = X_1(\omega) + X_2(\omega) + X_3(\omega)$인 확률변수입니다. 오른쪽은 계수가 $0$부터 $\tfrac18, 0, \tfrac38, 0, \tfrac38, 0, \tfrac18$이고 그 뒤로 $0$인 멱급수의 합이므로([[power-series-examples|멱급수의 예]]의 (7)), [[uniqueness-of-probability-generating-function|확률 생성함수가 분포를 정한다]]의 (2)를 $\delta = 1$에 쓰면 $P(S_3 = 4)$는 $z^4$의 계수 $3/8$입니다.
:::
