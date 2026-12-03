---
title: 독립인 확률변수의 곱의 기댓값
title_en: Expected Value of a Product of Independent Random Variables
aliases: [곱의 기댓값, 독립인 확률변수의 곱, expectation of a product, E(XY) = E(X)E(Y)]
kind: theorem
field: probability
msc: ["60A05"]
level: undergrad
summary: 독립인 두 확률변수 X, Y 의 기댓값이 있으면 XY 의 기댓값이 있고 𝔼(XY) = 𝔼(X)𝔼(Y) 이다. 0 이상인 독립 확률변수에서는 같은 등식이 [0, ∞] 에서 늘 성립한다. 서로 독립인 n 개의 확률변수의 곱으로도 늘어나며, 독립이 아니면 등식이 깨질 수 있고 등식이 성립해도 독립이라고 할 수 없다.
requires: [set, function, cartesian-product, real-number-arithmetic, absolute-value, power-of-a-real-number, extended-nonnegative-reals, finite-product-of-reals, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, discrete-probability-space, uniform-distribution, random-variable-and-its-distribution, joint-distribution, independent-random-variables, expectation, expectation-from-distribution, linearity-of-expectation]
proof: full
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.1절 Expected Value of Discrete Random Variables, 소절 Independence, Theorem 6.4 (p.233–234), Example 6.9, Example 6.10 (p.234); 6.1절 연습문제 6 (p.247), 7 (p.248); 6.2절 연습문제 1, 23 (p.263, p.267); 6.3절 Theorem 6.12 뒤의 문단 (p.271)
    checked: original
    note: "출처 Theorem 6.4(p.233–234)는 'If X and Y are independent random variables, then E(X · Y) = E(X)E(Y)' 를 진술하고, 증명은 Theorem 6.1 로 E(X · Y) 를 이중합 Σ_j Σ_k x_j y_k P(X = x_j, Y = y_k) 로 쓴 뒤 독립으로 P(X = x_j)P(Y = y_k) 를 넣어 두 합의 곱으로 나눈다. 진술에 기댓값이 있다는 가정이 적혀 있지 않고, 증명은 이중합의 순서를 바꾸는 것을 따로 정당화하지 않는다. 이 항목은 (1)의 0 이상인 경우를 토넬리(sum-of-nonnegative-terms-over-a-set 의 (9))로 먼저 보이고, 그것을 |X|, |Y| 에 써서 XY 의 기댓값이 있다는 것을 얻은 뒤 푸비니(absolutely-summable-function 의 (8))로 (2)를 보인다. (3)의 n 개의 곱은 출처 6.3절(p.271)이 연속 확률변수의 Theorem 6.12 뒤에 'In the same way, one can show that if X₁, X₂, …, Xₙ are n mutually independent real-valued random variables, then E(X₁X₂ ⋯ Xₙ) = E(X₁)E(X₂) ⋯ E(Xₙ)' 라고 적은 것이고, 이 항목은 independent-random-variables 의 (4)의 (i)과 (5)로 한 귀납으로 증명한다. 예시 '독립인 두 주사위의 눈의 곱'은 출처 Example 6.9(p.234)가 독립인 두 동전 던지기의 X₁, X₂ 에 대하여 E(X₁ · X₂) = (1/2)(1/2) = 1/4 를 구한 것과 같은 발상이다. 반례 '독립이 아니면 곱의 기댓값이 기댓값의 곱과 다를 수 있는 예'는 출처 Example 6.10(p.234)이 동전 한 번의 X 와 Y = 1 − X 로 E(X · Y) = 0 ≠ E(X)E(Y) 를 보인 것과 같은 발상이다. 확인 질문 '$X_1, X_2, X_3$이 서로 독립이고 모두 $(\\{0, 1\\}, \\mu)$를 따르며 $\\mu(1) = p$, $\\mu(0) = 1 - p$($0 \\le p \\le 1$)이면 $\\mathbb{E}(X_1 X_2 X_3)$은 얼마인가?'는 출처 Example 6.9(p.234)의 독립인 동전 던지기 두 번을 세 번으로 늘린 것과 같은 종류다. 반례 '곱의 기댓값이 기댓값의 곱인데 독립이 아닌 예'는 6.1절 연습문제 6(p.247)이 주사위 두 번의 합 X 와 차 Y 에 대하여 E(XY) = E(X)E(Y) 를 보이고 X, Y 가 독립인지 묻는 것, 6.2절 연습문제 23(p.267)이 Cov(X, Y) = 0 이면서 독립이 아닌 예를 들라고 하는 것과 같은 발상이다. 이 반례의 X 는 6.2절 연습문제 1(p.263)의 {−1, 0, 1} 에서 무작위로 고른 수와 같은 분포를 따른다. 6.1절 연습문제 7(p.248)은 X, Y 가 각각 두 값만 가지면 E(XY) = E(X)E(Y) 에서 X, Y 가 독립이라는 것을 보이라고 하는데, 이 반례의 X 는 세 값을 갖는다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(Grinstead–Snell Thm 6.4 의 가정 원문 대조, 0·∞ = 0 경계 경우). 독립 검토 없음."
added: 2026-12-03
---

:::statement
기댓값, $0$ 이상인 확률변수, 기댓값이 있다는 것, $|X|$는 [[expectation|기댓값]]의 것이고, 확률변수의 곱 $XY$는 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이며, 두 함수의 독립과 서로 독립은 [[independent-random-variables|확률변수의 독립]]의 것이다. $[0, \infty]$와 그 곱셈은 [[extended-nonnegative-reals]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $\mathbb{E}$는 그 위의 기댓값이며 $X$, $Y$는 그 위의 확률변수이다. $n$이 자연수이고 $1 \le i \le n$인 정수 $i$마다 확률변수 $X_i$가 정해져 있으면 $\omega$에서의 값이 [[finite-product-of-reals|실수의 유한 곱]] $X_1(\omega) \cdots X_n(\omega)$인 확률변수를 $X_1 \cdots X_n$으로 쓴다.

다음이 성립한다.

1. ($0$ 이상인 확률변수) $X$, $Y$가 $0$ 이상이고 독립이면 $XY$는 $0$ 이상이고, $[0, \infty]$에서 $\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)$이다. 여기서 $0 \cdot \infty = 0$이다.
2. (기댓값이 있는 확률변수) $X$와 $Y$가 독립이고 둘 다 기댓값이 있으면 $XY$의 기댓값이 있고
   $$
   \mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)
   $$
   이다.
3. ($n$개의 곱) $X_1, \dots, X_n$이 서로 독립이고 모두 기댓값이 있으면 $X_1 \cdots X_n$의 기댓값이 있고, $\mathbb{E}(X_1 \cdots X_n)$은 $i$번째 항이 $\mathbb{E}(X_i)$인 길이 $n$인 열의 곱 $\mathbb{E}(X_1) \cdots \mathbb{E}(X_n)$이다.
:::

:::english
Expected values, nonnegative random variables, having an expected value, and $|X|$ are as in the entry on expected value; the product $XY$ of random variables is as in (4) of the entry on joint and marginal distributions; independence of two functions and mutual independence are as in the entry on independent random variables. $[0, \infty]$ and its multiplication are as in the entry on extended nonnegative reals. Below, $(\Omega, m)$ is a discrete probability space with expected value $\mathbb{E}$, and $X$, $Y$ are random variables on it. If $n$ is a natural number and a random variable $X_i$ is given for each integer $i$ with $1 \le i \le n$, we write $X_1 \cdots X_n$ for the random variable whose value at $\omega$ is the finite product $X_1(\omega) \cdots X_n(\omega)$.

The following hold.

1. (Nonnegative random variables) If $X$, $Y$ are nonnegative and independent, then $XY$ is nonnegative and $\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)$ in $[0, \infty]$, where $0 \cdot \infty = 0$.
2. (Random variables with expected values) If $X$ and $Y$ are independent and both have expected values, then $XY$ has an expected value and
   $$
   \mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y).
   $$
3. (Products of $n$ random variables) If $X_1, \dots, X_n$ are mutually independent and all have expected values, then $X_1 \cdots X_n$ has an expected value, and $\mathbb{E}(X_1 \cdots X_n)$ is the product $\mathbb{E}(X_1) \cdots \mathbb{E}(X_n)$ of the sequence of length $n$ whose $i$-th term is $\mathbb{E}(X_i)$.
:::

## 직관

$\mathbb{E}(XY)$를 결합분포로 쓰면 값의 쌍 $(x, y)$마다 $xy$에 $P(X = x, Y = y)$를 곱해 더한 것입니다. 독립이면 이 확률이 $P(X = x)\,P(Y = y)$로 쪼개지므로, 더하는 항이 "$x\,P(X = x)$ 곱하기 $y\,P(Y = y)$"가 되고, 이런 곱을 모든 쌍에 대해 더한 것은 두 합의 곱입니다. 이 계산에서 독립이 쓰이는 곳은 결합 확률을 주변 확률의 곱으로 바꾸는 한 단계입니다. 부호가 섞인 확률변수에서는 $XY$의 기댓값이 있다는 것을 보일 때도 $|X|$, $|Y|$에 같은 계산을 씁니다((2)의 증명).

이 등식은 [[linearity-of-expectation|기댓값의 선형성]]과 달리 독립을 가정합니다. 두 확률변수가 함께 커지는 경향이 있으면 곱의 기댓값이 기댓값의 곱보다 커질 수 있습니다(아래 반례). 거꾸로 등식이 성립한다고 해서 독립인 것은 아닙니다. 등식은 수 하나의 조건이지만 독립은 모든 값의 쌍에 대한 조건이기 때문입니다.

## 증명

:::proof
[[expectation-from-distribution|분포로 구하는 기댓값]]의 번호를 "분포의 (6)"처럼, [[independent-random-variables|확률변수의 독립]]의 번호를 "독립의 (2)"처럼, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (9)"처럼, [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 번호를 "절대합의 (8)"처럼 쓴다. $\psi(s, t) = st$인 $\psi : \mathbb{R} \times \mathbb{R} \to \mathbb{R}$에 대하여 $XY = \psi(X, Y)$이다([[joint-distribution|결합분포와 주변분포]]의 (4)). $X$와 $Y$가 독립이면 독립의 정의에 의해 모든 $x$, $y$에서 $P(X = x, Y = y) = m_X(x)\,m_Y(y)$이다($x \in X(\Omega)$, $y \in Y(\Omega)$이면 $P(X = x) = m_X(x)$, $P(Y = y) = m_Y(y)$).

$D = X(\Omega) \times Y(\Omega)$로 두고, $x \in X(\Omega)$, $y \in Y(\Omega)$에서 $u(x) = x\,m_X(x)$, $v(y) = y\,m_Y(y)$라 하자. 그러면 $X$와 $Y$가 독립일 때 $(x, y) \in D$에서 $xy\,P(X = x, Y = y) = u(x)\,v(y)$이다.

**1의 증명.** $D$의 원소 $(x, y)$에서 $x \ge 0$, $y \ge 0$이므로 $\psi(x, y) = xy \ge 0$이고, $u$, $v$의 값은 $0$ 이상인 실수이다. 분포의 (6)의 (i)에 의해 $XY$는 $0$ 이상이고
$$
\begin{aligned}
\mathbb{E}(XY) &= \sum_{(x, y) \in D} u(x)\,v(y) \\
&= \Bigl( \sum_{x \in X(\Omega)} u(x) \Bigr) \\
&\qquad \cdot \Bigl( \sum_{y \in Y(\Omega)} v(y) \Bigr)
\end{aligned}
$$
이다. 둘째 등호는 합의 (9)의 "특히"이다($0$ 이상인 실수의 곱은 $[0, \infty]$의 곱과 같다). 분포의 (3)에 의해 두 괄호는 $\mathbb{E}(X)$와 $\mathbb{E}(Y)$이다.

**2의 증명.** $|X|$와 $|Y|$는 $X$, $Y$에 절댓값 함수 $\mathbb{R} \to \mathbb{R}$을 합성한 것이므로 독립의 (2)의 (ii)에 의해 독립이고, $0$ 이상이다. 모든 $\omega$에서 $|X(\omega)\,Y(\omega)| = |X(\omega)|\,|Y(\omega)|$이므로 $|XY| = |X|\,|Y|$이고, (1)에 의해 $\mathbb{E}(|XY|) = \mathbb{E}(|X|)\,\mathbb{E}(|Y|)$이다. 오른쪽은 두 실수의 곱이므로([[extended-nonnegative-reals]]의 덧셈과 곱셈의 정의) $\infty$가 아니고, $XY$의 기댓값이 있다.

분포의 (3)에 의해 $u$는 $X(\Omega)$ 위에서, $v$는 $Y(\Omega)$ 위에서 절대합가능하고 그 합은 $\mathbb{E}(X)$, $\mathbb{E}(Y)$이다. 분포의 (6)의 (ii)와 절대합의 (8)의 "특히"에 의해
$$
\begin{aligned}
\mathbb{E}(XY) &= \sum_{(x, y) \in D} u(x)\,v(y) \\
&= \Bigl( \sum_{x \in X(\Omega)} u(x) \Bigr) \\
&\qquad \cdot \Bigl( \sum_{y \in Y(\Omega)} v(y) \Bigr) \\
&= \mathbb{E}(X)\,\mathbb{E}(Y)
\end{aligned}
$$
이다.

**3의 증명.** $n$에 대한 귀납법으로 보인다. [[finite-product-of-reals|실수의 유한 곱]]의 (1)에 의해 길이 $1$인 열의 곱은 그 항이므로 $n = 1$이면 $X_1 \cdots X_n = X_1$이고 양쪽이 $\mathbb{E}(X_1)$이다. $n$에서 성립한다고 하고 $X_1, \dots, X_{n+1}$이 서로 독립이며 모두 기댓값이 있다고 하자. 독립의 (4)의 (i)에 의해 $X_1, \dots, X_n$은 서로 독립이므로 귀납 가정에 의해 $Q = X_1 \cdots X_n$의 기댓값이 있고 $\mathbb{E}(Q) = \mathbb{E}(X_1) \cdots \mathbb{E}(X_n)$이다.

$X_1, \dots, X_n$의 결합 함수를 $\vec{Y}$라 하고, $\{1, \dots, n\}$에서 $\mathbb{R}$로의 함수 $g$마다 $\varphi(g) = g(1) \cdots g(n)$이라 하자. $\vec{Y}(\omega)(i) = X_i(\omega)$이므로 $\varphi(\vec{Y}) = Q$이고, $n + 1 \ge 2$이므로 독립의 (5)에 의해 $Q$와 $X_{n+1}$은 독립이다. 유한 곱의 (1)에 의해 모든 $\omega$에서 $X_1(\omega) \cdots X_{n+1}(\omega) = Q(\omega)\,X_{n+1}(\omega)$이므로 $X_1 \cdots X_{n+1} = Q X_{n+1}$이다. (2)에 의해 이것의 기댓값이 있고
$$
\begin{aligned}
&\mathbb{E}(X_1 \cdots X_{n+1}) \\
&\quad = \mathbb{E}(Q)\,\mathbb{E}(X_{n+1}) \\
&\quad = \bigl( \mathbb{E}(X_1) \cdots \mathbb{E}(X_n) \bigr)\,\mathbb{E}(X_{n+1})
\end{aligned}
$$
이며, 유한 곱의 (1)에 의해 이것은 $\mathbb{E}(X_1) \cdots \mathbb{E}(X_{n+1})$이다.
:::

## 예시와 반례

:::example[독립인 두 주사위의 눈의 곱]
$\Omega = \{1, \dots, 6\} \times \{1, \dots, 6\}$ 위의 균등 확률공간에서 $X$, $Y$를 첫째, 둘째 주사위의 눈이라 합시다. $\Omega$의 원소는 $36$개이므로 모든 $x, y \in \{1, \dots, 6\}$에서 $P(X = x, Y = y) = 1/36$이고, $\{X = x\}$와 $\{Y = y\}$의 원소는 $6$개씩이므로 $P(X = x) = P(Y = y) = 1/6$입니다. $1/36 = (1/6)(1/6)$이므로 [[independent-random-variables|확률변수의 독립]]의 (1)의 (i)에 의해 $X$와 $Y$는 독립입니다. $\mathbb{E}(X) = \mathbb{E}(Y) = 7/2$이므로 (2)에 의해
$$
\mathbb{E}(XY) = \tfrac{7}{2} \cdot \tfrac{7}{2} = \tfrac{49}{4}
$$
입니다. 직접 더하면 $36$개의 곱 $xy$의 합은 $(1 + \cdots + 6)(1 + \cdots + 6) = 441$이고 $441/36 = 49/4$입니다.
:::

:::counterexample[독립이 아니면 곱의 기댓값이 기댓값의 곱과 다를 수 있는 예]
$\Omega = \{-1, 1\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y = X$라 합시다. $\mathbb{E}(X) = \mathbb{E}(Y) = 0$이지만 $XY$는 모든 값이 $1$이므로 $\mathbb{E}(XY) = 1 \ne 0 = \mathbb{E}(X)\,\mathbb{E}(Y)$입니다. 실제로 $P(X = 1, Y = 1) = 1/2$이고 $P(X = 1)\,P(Y = 1) = 1/4$이어서 $X$와 $Y$는 독립이 아닙니다. 두 확률변수가 늘 같은 부호를 가지므로 곱이 늘 양수입니다.
:::

:::counterexample[곱의 기댓값이 기댓값의 곱인데 독립이 아닌 예]
$\Omega = \{-1, 0, 1\}$ 위의 균등 확률공간에서 $X(\omega) = \omega$, $Y = XX$(곧 $Y(\omega) = \omega^2$)라 합시다. $XY$의 값은 $\omega^3$이므로 $-1, 0, 1$이고 $\mathbb{E}(XY) = 0$입니다. $\mathbb{E}(X) = 0$이므로 $\mathbb{E}(X)\,\mathbb{E}(Y) = 0$이고 등식이 성립합니다. 그러나 $P(X = 0, Y = 0) = P(\{0\}) = 1/3$이고 $P(X = 0)\,P(Y = 0) = \tfrac{1}{3} \cdot \tfrac{1}{3} = \tfrac{1}{9}$이므로 $X$와 $Y$는 독립이 아닙니다. 곧 (2)의 역은 성립하지 않습니다.
:::

## 확인 질문

:::check[$X_1, X_2, X_3$이 서로 독립이고 모두 $(\{0, 1\}, \mu)$를 따르며 $\mu(1) = p$, $\mu(0) = 1 - p$($0 \le p \le 1$)이면 $\mathbb{E}(X_1 X_2 X_3)$은 얼마인가?]
$p^3$입니다. [[expectation-from-distribution|분포로 구하는 기댓값]]의 (4)의 (ii)에 의해 $\mathbb{E}(X_i) = 0 \cdot (1 - p) + 1 \cdot p = p$이고, (3)에 의해 $\mathbb{E}(X_1 X_2 X_3) = p \cdot p \cdot p = p^3$입니다.
:::

:::check[$X$가 $0$ 이상이고 $\mathbb{E}(X) = \infty$이며 $Y$가 모든 값이 $0$인 확률변수이면 $X$와 $Y$는 독립이고 $\mathbb{E}(XY) = \mathbb{E}(X)\,\mathbb{E}(Y)$인가?]
그렇습니다. $y \ne 0$이면 $\{Y = y\} = \emptyset$이어서 양쪽이 $0$이고, $y = 0$이면 $\{Y = 0\} = \Omega$이어서 $P(X = x, Y = 0) = P(X = x) = P(X = x) \cdot 1$이므로 독립입니다. $XY$는 모든 값이 $0$이어서 $\mathbb{E}(XY) = 0$이고, (1)의 $[0, \infty]$의 곱으로도 $\mathbb{E}(X)\,\mathbb{E}(Y) = \infty \cdot 0 = 0$입니다.
:::
