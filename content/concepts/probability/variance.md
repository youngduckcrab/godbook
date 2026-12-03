---
title: 분산
title_en: Variance
aliases: [분산이 있다, 표준편차, variance, standard deviation, Var]
kind: definition
field: probability
msc: ["60A05"]
level: undergrad
summary: 이산 확률공간 위의 확률변수 X 의 제곱의 기댓값 𝔼(X²) 가 유한할 때 X 의 분산이 있다고 하고, μ = 𝔼(X) 에 대한 (X − μ)² 의 기댓값을 분산 Var(X) 로, 그 제곱근을 표준편차로 정의한다. 분산이 있으면 기댓값이 있다는 것, Var(X) = 𝔼(X²) − 𝔼(X)², Var(aX + b) = a²Var(X), 분산이 0 인 것과 확률 1 로 상수인 것이 같다는 것, 분산이 분포로 정해진다는 것을 다룬다.
requires: [function, natural-numbers-are-infinite, real-number-arithmetic, order-properties-of-reals, absolute-value, power-of-a-real-number, square-root-exists, extended-nonnegative-reals, geometric-series, sum-of-nonnegative-terms-over-a-set, absolutely-summable-function, discrete-probability-space, discrete-probability-space-examples, random-variable-and-its-distribution, joint-distribution, expectation, expectation-from-distribution, linearity-of-expectation]
sources:
  - ref: grinstead-snell-introduction-to-probability
    loc: 6.2절 Variance of Discrete Random Variables, Definition 6.3 과 식 (6.1), 소절 Standard Deviation (p.257), Example 6.17 (p.257–258), 소절 Calculation of Variance 의 Theorem 6.6 (p.258), 소절 Properties of Variance 의 Theorem 6.7 (p.259); 6.2절 연습문제 2, 4 (p.263), 5 (p.263–264), 10, 12 (p.264), 22 (p.267); 6.1절 Example 6.3 (p.227)
    checked: original
    note: "출처 Definition 6.3(p.257)은 기댓값 µ = E(X) 를 갖는 수치 확률변수 X 의 분산을 V(X) = E((X − µ)²) 로 정하고, 그 뒤의 식 (6.1)에서 Theorem 6.1 에 의해 V(X) = Σ_x (x − µ)² m(x) 라고 적는다. 출처는 E((X − µ)²) 가 유한한지를 말하지 않는다. 이 항목은 𝔼(X²) < ∞ 일 때만 분산을 정의하고('분산이 있다'), 그때 X 의 기댓값이 있다는 것과 분산이 실수라는 것을 (1), (2)로 보인다. 출처는 표준편차를 D(X) = √V(X) 로 쓰고 σ 로도 쓴다. 이 항목은 표준편차에 기호를 두지 않는다. 기호 V(X) 대신 Var(X) 를 쓴다. 출처 Theorem 6.6(p.258)은 V(X) = E(X²) − µ² 를 E(X² − 2µX + µ²) 를 항마다 나누어 증명하는데, 각 항의 기댓값이 있다는 것은 적지 않는다. 이 항목의 (2)는 (1)로 그것을 보이고 같은 계산을 한다. 출처 Theorem 6.7(p.259)은 V(cX) = c²V(X), V(X + c) = V(X) 를 진술하고, 이 항목의 (3)은 둘을 Var(aX + b) = a²Var(X) 하나로 합쳤다. 6.2절 연습문제 10(p.264)은 D(X + c) = D(X), D(cX) = |c|D(X) 를 보이라고 하며, (3)의 표준편차에 관한 문장이 그것이다. 연습문제 12(p.264)는 (X − µ)/σ 의 기댓값이 0, 분산이 1 임을 보이라고 한다. (4)(분산이 0 인 것)는 출처에 명제로 없다('variance 0' 과 'has variance 0' 으로 책 전체를 찾으면 p.259 의 Y = −X 의 문장 하나뿐이고, 'zero variance', 'variance zero', 'V (X) = 0', 'D(X) = 0' 은 0건이며, 6.2절 연습문제 1–29 에도 그런 문장이 없다). 가장 가까운 것은 6.2절 연습문제 22(p.267)로, 유한 표본공간 위의 X, Y 에서 X, Y, X + Y, X − Y 가 모두 같은 분포이면 P(X = Y = 0) = 1 임을 보이라고 한다. 예시 '세 결과 위의 분산'은 주어진 분포의 기댓값과 분산을 구하라는 6.2절 연습문제 2(p.263)와 같은 종류의 계산이고, 그 안의 Var(3 − 2X) 는 연습문제 4 (d)(p.263)의 V(−X)와 연습문제 5 (c)(p.264)의 일차식으로 바꾼 온도의 분산과 같은 발상이다. 예시 '분산이 없는 확률변수'의 X² 은 출처 6.1절 Example 6.3(p.227)의 상트페테르부르크 놀이의 지불액 2ⁿ 과 같은 함수이고, 확률 질량 함수도 같은 (1/2)ⁿ 이다. 확인 질문 '$\\mathbb{E}(X) = 2$이고 $\\mathbb{E}(X^2) = 3$인 확률변수가 있는가?'는 연습문제 4 (a)(p.263)가 E(X) 와 V(X) 에서 E(X²) 를 구하라는 것과 같은 식 (2)를 거꾸로 쓴다."
status: reviewed
review_note: "2026-12-03 자기 검토와 지휘자 확인(코시–슈바르츠 등호 조건의 경계 경우 𝔼X² = 0, 출처의 'Schwarz' 0건을 다시 검색). 독립 검토 없음."
added: 2026-12-03
---

:::statement
이산 확률공간, 확률 $P$, 확률 질량 함수는 [[discrete-probability-space|이산 확률공간]]의 것이고, 함수가 정하는 사건 $\{X = c\}$, 분포 $m_X$, 분포를 따른다, 같은 분포를 갖는다는 [[random-variable-and-its-distribution|확률변수와 그 분포]]의 것이다. 기댓값, $0$ 이상인 확률변수, 기댓값이 있다는 것, $|X|$, 사건 $\{X = Y\}$와 $P(X = Y)$는 [[expectation|기댓값]]의 것이고, 확률변수의 곱 $XY$는 [[joint-distribution|결합분포와 주변분포]]의 (4)의 것이며, $cX$, $X + c$는 [[linearity-of-expectation|기댓값의 선형성]]의 것이다. 제곱근 $\sqrt{a}$는 [[square-root-exists|제곱근의 존재]]의 것이다. 아래에서 $(\Omega, m)$은 이산 확률공간이고 $P$는 그 확률, $\mathbb{E}$는 그 위의 기댓값이며 $X$는 그 위의 확률변수이다.

확률변수 $X$와 실수 $a$, $b$에 대하여 $\omega$에서의 값이 $aX(\omega) + b$인 확률변수를 $aX + b$로 쓰고, 곱 $XX$, 곧 $\omega$에서의 값이 $X(\omega)^2$인 확률변수를 $X^2$으로 쓴다. 실수 $\mu$에 대하여 $X - \mu$는 $X + (-\mu)$이고, $(X - \mu)^2$은 $\omega$에서의 값이 $(X(\omega) - \mu)^2$인 확률변수이다. $X^2$과 $(X - \mu)^2$은 $0$ 이상인 확률변수이다.

**분산이 있다.** $X$의 **분산이 있다**는 것은 정확히 $\mathbb{E}(X^2) < \infty$일 때이다.

**분산과 표준편차.** $X$의 분산이 있다고 하자. 아래 (1)의 (i)에 의해 $X$의 기댓값이 있다. $\mu = \mathbb{E}(X)$로 두고
$$
\operatorname{Var}(X) = \mathbb{E}\bigl((X - \mu)^2\bigr)
$$
를 $X$의 **분산**(variance)이라 한다. 아래 (2)에 의해 이것은 $0$ 이상인 실수이다. 그 제곱근 $\sqrt{\operatorname{Var}(X)}$를 $X$의 **표준편차**(standard deviation)라 한다. 분산이 없는 확률변수에는 $\operatorname{Var}(X)$라는 기호를 쓰지 않는다. 여러 이산 확률공간을 함께 다룰 때는 $\mathbb{E}$처럼 $\operatorname{Var}$에도 첨자를 붙여 구별한다.

다음이 성립한다.

1. (분산이 있는 확률변수)
   - (i) $X$의 분산이 있으면 $X$의 기댓값이 있다.
   - (ii) $\Omega$가 유한집합이거나, 실수 $M$이 있어 모든 $\omega \in \Omega$에서 $|X(\omega)| \le M$이면 $X$의 분산이 있다.
   - (iii) $X$의 분산이 있으면, 모든 실수 $a$, $b$에서 $aX + b$의 분산이 있다.
2. (계산 공식) $X$의 분산이 있으면 $X^2$의 기댓값이 있고
   $$
   \operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2
   $$
   이며, $\operatorname{Var}(X)$는 $0$ 이상인 실수이다. 따라서 $\mathbb{E}(X)^2 \le \mathbb{E}(X^2)$이다.
3. (일차식) $X$의 분산이 있고 $a$, $b$가 실수이면
   $$
   \operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X)
   $$
   이고, 표준편차는 $\sqrt{\operatorname{Var}(aX + b)} = |a| \sqrt{\operatorname{Var}(X)}$이다.
4. (분산이 $0$인 확률변수)
   - (i) $X$의 분산이 있으면 다음 셋은 서로 같다: $\operatorname{Var}(X) = 0$이다; $P(X = \mathbb{E}(X)) = 1$이다; $m(\omega) > 0$인 모든 $\omega \in \Omega$에서 $X(\omega) = \mathbb{E}(X)$이다.
   - (ii) 실수 $c$가 있어 $P(X = c) = 1$이면 $X$의 분산이 있고 $\mathbb{E}(X) = c$, $\operatorname{Var}(X) = 0$이다. 특히 모든 $\omega$에서 $X(\omega) = c$이면 $\operatorname{Var}(X) = 0$이다.
5. (분포로 구하는 분산) $(T, \nu)$가 이산 확률공간이고 $T \subseteq \mathbb{R}$이며 $X$가 $(T, \nu)$를 따른다고 하자.
   - (i) $X$의 분산이 있는 것은 정확히 $\sum_{t \in T} t^2\,\nu(t) < \infty$일 때이다.
   - (ii) 이때 $x \in T$에서의 값이 $x\,\nu(x)$인 함수는 $T$ 위에서 절대합가능하고, $\mu = \sum_{t \in T} t\,\nu(t)$로 두면 $\mathbb{E}(X) = \mu$이며
     $$
     \begin{aligned}
     \operatorname{Var}(X) &= \sum_{t \in T} (t - \mu)^2\,\nu(t) \\
     &= \sum_{t \in T} t^2\,\nu(t) - \mu^2
     \end{aligned}
     $$
     이다.
   - (iii) 특히 $X$는 $(X(\Omega), m_X)$를 따르므로 (i), (ii)는 $T = X(\Omega)$, $\nu = m_X$로 두어도 성립한다. $(\Omega', m')$이 이산 확률공간이고 $Y$가 그 위의 확률변수이며 $X$와 $Y$가 같은 분포를 가지면, $Y$의 분산이 있는 것은 정확히 $X$의 분산이 있을 때이고, 그때 $\operatorname{Var}(Y) = \operatorname{Var}(X)$이다. 여기서 $\operatorname{Var}(Y)$는 $(\Omega', m')$ 위의 분산이다.
6. (확률 $1$로 같은 확률변수) $Y$가 $(\Omega, m)$ 위의 확률변수이고 $P(X = Y) = 1$이라 하자. $X$의 분산이 있는 것은 정확히 $Y$의 분산이 있을 때이고, 그때 $\mathbb{E}(X) = \mathbb{E}(Y)$이고 $\operatorname{Var}(X) = \operatorname{Var}(Y)$이다.
:::

:::english
Discrete probability spaces, the probability $P$, and probability mass functions are as in the entry on discrete probability spaces; the events $\{X = c\}$ determined by a function, the distribution $m_X$, following a distribution, and being identically distributed are as in the entry on random variables and their distributions. The expected value, nonnegative random variables, having an expected value, $|X|$, the event $\{X = Y\}$, and $P(X = Y)$ are as in the entry on expected value; the product $XY$ of random variables is as in (4) of the entry on joint and marginal distributions; and $cX$, $X + c$ are as in the entry on linearity of expectation. The square root $\sqrt{a}$ is as in the entry on the existence of square roots. Below, $(\Omega, m)$ is a discrete probability space, $P$ its probability, $\mathbb{E}$ the expected value on it, and $X$ a random variable on it.

For a random variable $X$ and real numbers $a$, $b$, we write $aX + b$ for the random variable with value $aX(\omega) + b$ at $\omega$, and $X^2$ for the product $XX$, that is, the random variable with value $X(\omega)^2$ at $\omega$. For a real $\mu$, $X - \mu$ is $X + (-\mu)$, and $(X - \mu)^2$ is the random variable with value $(X(\omega) - \mu)^2$ at $\omega$. $X^2$ and $(X - \mu)^2$ are nonnegative random variables.

**Having a variance.** $X$ **has a variance** exactly when $\mathbb{E}(X^2) < \infty$.

**Variance and standard deviation.** Suppose $X$ has a variance. By (1)(i) below, $X$ has an expected value. Put $\mu = \mathbb{E}(X)$; then
$$
\operatorname{Var}(X) = \mathbb{E}\bigl((X - \mu)^2\bigr)
$$
is called the **variance** of $X$. By (2) below, it is a nonnegative real number. Its square root $\sqrt{\operatorname{Var}(X)}$ is called the **standard deviation** of $X$. The symbol $\operatorname{Var}(X)$ is not used for a random variable without a variance. When several discrete probability spaces are considered together, $\operatorname{Var}$ carries a subscript, as $\mathbb{E}$ does.

The following hold.

1. (Random variables with a variance)
   - (i) If $X$ has a variance, then $X$ has an expected value.
   - (ii) If $\Omega$ is finite, or if there is a real $M$ with $|X(\omega)| \le M$ for all $\omega \in \Omega$, then $X$ has a variance.
   - (iii) If $X$ has a variance, then $aX + b$ has a variance for all real $a$, $b$.
2. (Computing formula) If $X$ has a variance, then $X^2$ has an expected value,
   $$
   \operatorname{Var}(X) = \mathbb{E}(X^2) - \mathbb{E}(X)^2,
   $$
   and $\operatorname{Var}(X)$ is a nonnegative real number. Hence $\mathbb{E}(X)^2 \le \mathbb{E}(X^2)$.
3. (Affine functions) If $X$ has a variance and $a$, $b$ are real, then
   $$
   \operatorname{Var}(aX + b) = a^2 \operatorname{Var}(X),
   $$
   and the standard deviation is $\sqrt{\operatorname{Var}(aX + b)} = |a| \sqrt{\operatorname{Var}(X)}$.
4. (Random variables with variance $0$)
   - (i) If $X$ has a variance, the following three are equivalent: $\operatorname{Var}(X) = 0$; $P(X = \mathbb{E}(X)) = 1$; $X(\omega) = \mathbb{E}(X)$ for every $\omega \in \Omega$ with $m(\omega) > 0$.
   - (ii) If there is a real $c$ with $P(X = c) = 1$, then $X$ has a variance, $\mathbb{E}(X) = c$, and $\operatorname{Var}(X) = 0$. In particular, if $X(\omega) = c$ for all $\omega$, then $\operatorname{Var}(X) = 0$.
5. (Variance from a distribution) Let $(T, \nu)$ be a discrete probability space with $T \subseteq \mathbb{R}$, and suppose $X$ follows $(T, \nu)$.
   - (i) $X$ has a variance exactly when $\sum_{t \in T} t^2\,\nu(t) < \infty$.
   - (ii) In that case the function with value $x\,\nu(x)$ at $x \in T$ is absolutely summable on $T$, and with $\mu = \sum_{t \in T} t\,\nu(t)$ we have $\mathbb{E}(X) = \mu$ and
     $$
     \begin{aligned}
     \operatorname{Var}(X) &= \sum_{t \in T} (t - \mu)^2\,\nu(t) \\
     &= \sum_{t \in T} t^2\,\nu(t) - \mu^2 .
     \end{aligned}
     $$
   - (iii) In particular, since $X$ follows $(X(\Omega), m_X)$, (i) and (ii) hold with $T = X(\Omega)$ and $\nu = m_X$. If $(\Omega', m')$ is a discrete probability space, $Y$ is a random variable on it, and $X$ and $Y$ are identically distributed, then $Y$ has a variance exactly when $X$ does, and then $\operatorname{Var}(Y) = \operatorname{Var}(X)$, where $\operatorname{Var}(Y)$ is the variance on $(\Omega', m')$.
6. (Random variables equal with probability $1$) Let $Y$ be a random variable on $(\Omega, m)$ with $P(X = Y) = 1$. Then $X$ has a variance exactly when $Y$ does, and in that case $\mathbb{E}(X) = \mathbb{E}(Y)$ and $\operatorname{Var}(X) = \operatorname{Var}(Y)$.
:::

## 직관

기댓값은 확률변수가 "평균적으로" 얼마인지를 말하지만, 값이 그 평균 둘레에 얼마나 퍼져 있는지는 말하지 않습니다. 늘 $0$인 확률변수와, 확률 $1/2$씩 $-100$과 $100$인 확률변수는 기댓값이 둘 다 $0$입니다. 분산은 평균에서 벗어난 거리를 제곱해 확률을 무게로 평균한 것이어서, 앞의 것은 $0$이고 뒤의 것은 $10000$입니다. 과녁에 쏜 화살이 과녁 중심 둘레에 얼마나 흩어져 있는지를 재는 것과 같습니다. 화살 하나가 결과 $\omega$이고 화살이 꽂힌 자리가 $X(\omega)$이며, 과녁 중심이 평균 $\mathbb{E}(X)$, 중심에서 떨어진 거리의 제곱의 평균이 분산입니다.

거리를 제곱하므로 단위도 제곱이 됩니다. 값이 센티미터이면 분산은 제곱센티미터입니다. 그 제곱근인 표준편차는 값과 같은 단위로 퍼짐을 나타냅니다. (3)에서 확률변수를 $a$배 하면 분산은 $a^2$배, 표준편차는 $|a|$배가 되고, 모든 값에 $b$를 더해 옮겨도 퍼짐은 그대로입니다.

이 강의는 기댓값을 합으로 정의하므로, 분산을 말하려면 $(X - \mu)^2$의 합이 유한해야 합니다. 이것은 $X^2$의 기댓값이 유한한 것과 같아서((2)), 그것을 "분산이 있다"의 정의로 삼았습니다. $X^2$의 기댓값이 유한하면 $X$ 자신의 기댓값도 유한합니다((1)의 (i)). 값이 $1$보다 크면 $|X(\omega)| \le X(\omega)^2$이고, 그렇지 않으면 $|X(\omega)| \le 1$이기 때문입니다. 거꾸로 기댓값이 있어도 분산이 없을 수 있습니다(아래 예시).

분산이 $0$이라는 것은 확률이 양수인 결과에서 값이 모두 평균과 같다는 것입니다((4)). 확률이 $0$인 결과에서는 값이 달라도 됩니다.

## 성질의 증명

:::proof
[[expectation|기댓값]]의 번호를 "기댓값의 (1)"처럼, [[linearity-of-expectation|기댓값의 선형성]]의 번호를 "선형성의 (2)"처럼, [[expectation-from-distribution|분포로 구하는 기댓값]]의 번호를 "분포의 (4)"처럼 쓴다. 실수의 계산과 순서는 [[real-number-arithmetic]], [[order-properties-of-reals]]의 것이고("순서의 (5)"처럼 쓴다), 절댓값은 [[absolute-value]]의 것, 거듭제곱은 [[power-of-a-real-number]]의 것이다. 실수 $x$에서 $x^2 = xx$이다(거듭제곱의 (1)). 순서의 (5)의 (iii)에 의해 $X^2$과 $(X - \mu)^2$의 값은 $0$ 이상이다.

이 증명에서 여러 번 쓰는 사실 하나를 먼저 보인다.

(가) $W$가 $0$ 이상인 확률변수이고 $Z$가 기댓값이 있는 확률변수이며 모든 $\omega$에서 $W(\omega) = Z(\omega)$이면, $W$와 $Z$는 같은 함수이므로 $W$의 기댓값이 있고, 기댓값의 (1)의 (i)에 의해 첫 정의의 $\mathbb{E}(W)$는 실수 $\mathbb{E}(Z)$와 같다.

**1의 증명.** (i) 먼저 모든 실수 $x$에서 $2|x| \le 1 + x^2$임을 보인다. 순서의 (5)의 (iii)에 의해 $0 \le (|x| - 1)(|x| - 1)$이고, 오른쪽을 전개하면 $|x|\,|x| - 2|x| + 1$이며 절댓값의 (5)에 의해 $|x|\,|x| = xx = x^2$이다. 따라서 $0 \le x^2 - 2|x| + 1$이고, 순서의 (3)의 (i)에 의해 $2|x| \le 1 + x^2$이다. $\tfrac{1}{2} > 0$이므로 순서의 (6)의 (iv)에 의해 $|x| \le \tfrac{1}{2} + \tfrac{1}{2} x^2$이다.

$\omega$에서의 값이 $\tfrac{1}{2} + \tfrac{1}{2} X(\omega)^2$인 확률변수를 $Z$라 하자. $Z$는 상수 $\tfrac{1}{2}$인 확률변수와 $\tfrac{1}{2} X^2$의 합이고 둘 다 $0$ 이상이므로, 선형성의 (1)과 기댓값의 (4)에 의해 $[0, \infty]$에서 $\mathbb{E}(Z) = \tfrac{1}{2} + \tfrac{1}{2}\,\mathbb{E}(X^2)$이다. $\mathbb{E}(X^2) < \infty$이므로 [[extended-nonnegative-reals]]의 (2)의 (iv)에 의해 $\mathbb{E}(X^2)$는 실수이고, 같은 항목의 덧셈과 곱셈의 정의에 의해 실수끼리의 합과 곱은 실수이므로 $\mathbb{E}(Z)$도 실수, 곧 $\infty$가 아니다. 위의 부등식에 의해 모든 $\omega$에서 $|X(\omega)| \le Z(\omega)$이므로, 선형성의 (4)에 의해 $X$의 기댓값이 있다.

(ii) $\Omega$가 유한집합이면 기댓값의 (3)의 (iii)에 의해 $X^2$의 기댓값이 있고, $X^2$이 $0$ 이상이므로 기댓값의 (1)의 (i)에 의해 $\mathbb{E}(X^2) < \infty$이다. 모든 $\omega$에서 $|X(\omega)| \le M$이면, 절댓값의 (2)에 의해 $0 \le |X(\omega)|$이므로 순서의 (11)의 (i)에 의해 $|X(\omega)|\,|X(\omega)| \le MM$이고, 절댓값의 (4), (5)에 의해 $|X(\omega)^2| = |X(\omega)|\,|X(\omega)|$이다. 곧 모든 $\omega$에서 $|X^2(\omega)| \le MM$이므로 선형성의 (4)의 "특히"에 의해 $X^2$의 기댓값이 있고, 앞에서와 같이 $\mathbb{E}(X^2) < \infty$이다.

(iii) (i)에 의해 $X$의 기댓값이 있고, $X^2$은 $0$ 이상이고 $\mathbb{E}(X^2) < \infty$이므로 기댓값의 (1)의 (i)에 의해 $X^2$의 기댓값이 있다. 모든 $\omega$에서
$$
\begin{aligned}
(aX(\omega) + b)^2 &= a^2 X(\omega)^2 \\
&\quad + 2ab\,X(\omega) + b^2
\end{aligned}
$$
이다. 오른쪽을 값으로 갖는 확률변수는 $a^2 X^2 + 2abX$에 상수 $b^2$을 더한 것이므로 선형성의 (2)에 의해 기댓값이 있다. $(aX + b)^2$은 $0$ 이상이므로 (가)에 의해 $\mathbb{E}((aX + b)^2)$은 실수이고, 곧 $aX + b$의 분산이 있다.

**2의 증명.** $\mu = \mathbb{E}(X)$라 하자. (1)의 (i)에 의해 $X$의 기댓값이 있고, $X^2$은 $0$ 이상이고 $\mathbb{E}(X^2) < \infty$이므로 기댓값의 (1)의 (i)에 의해 $X^2$의 기댓값이 있다. 모든 $\omega$에서 $(X(\omega) - \mu)^2 = X(\omega)^2 - 2\mu X(\omega) + \mu^2$이고, 오른쪽을 값으로 갖는 확률변수 $X^2 + (-2\mu)X + \mu^2$은 선형성의 (2)에 의해 기댓값이 있으며 그 기댓값은
$$
\begin{aligned}
&\mathbb{E}(X^2) - 2\mu\,\mathbb{E}(X) + \mu^2 \\
&= \mathbb{E}(X^2) - 2\mu^2 + \mu^2 = \mathbb{E}(X^2) - \mu^2
\end{aligned}
$$
이다. (가)에 의해 $\operatorname{Var}(X) = \mathbb{E}((X - \mu)^2)$는 이 실수와 같다. $(X - \mu)^2$의 값은 $0$ 이상이므로 선형성의 (3)의 (i)에 의해 $\operatorname{Var}(X) \ge 0$이고, 따라서 순서의 (3)의 (i)에 의해 $\mu^2 \le \mathbb{E}(X^2)$이다.

**3의 증명.** (1)의 (iii)에 의해 $aX + b$의 분산이 있다. 선형성의 (2)에 의해 $\mathbb{E}(aX + b) = a\mu + b$이다. 모든 $\omega$에서
$$
\begin{aligned}
&\bigl(aX(\omega) + b - (a\mu + b)\bigr)^2 \\
&\quad = a^2 (X(\omega) - \mu)^2
\end{aligned}
$$
이고 $a^2 \ge 0$이므로(순서의 (5)의 (iii)), 선형성의 (1)에 의해 $\operatorname{Var}(aX + b) = \mathbb{E}(a^2 (X - \mu)^2) = a^2\,\mathbb{E}((X - \mu)^2) = a^2 \operatorname{Var}(X)$이다. 제곱근의 존재의 (2)에 의해 $\sqrt{a^2 \operatorname{Var}(X)} = \sqrt{a^2}\,\sqrt{\operatorname{Var}(X)}$이고, 절댓값의 (5)에 의해 $a^2 = |a|\,|a|$이며 $|a| \ge 0$이므로 같은 (2)에 의해 $\sqrt{|a|\,|a|} = |a|$이다.

**4의 증명.** (i) $\mu = \mathbb{E}(X)$라 하자. $\mu$를 값으로 갖는 상수 확률변수를 $Y$라 하면 $\{X = Y\} = \{X = \mu\}$이다. 기댓값의 (1)의 (ii)를 $0$ 이상인 확률변수 $(X - \mu)^2$에 쓰면, $\operatorname{Var}(X) = 0$인 것은 정확히 $m(\omega) > 0$인 모든 $\omega$에서 $(X(\omega) - \mu)^2 = 0$일 때이다. 순서의 (5)의 (i)에 의해 $X(\omega) - \mu \ne 0$이면 $(X(\omega) - \mu)^2 > 0$이고, $X(\omega) - \mu = 0$이면 $(X(\omega) - \mu)^2 = 0$이므로, 이 조건은 $m(\omega) > 0$인 모든 $\omega$에서 $X(\omega) = \mu$인 것과 같다. 기댓값의 (5)의 첫 문장에 의해 이것은 $P(X = Y) = 1$, 곧 $P(X = \mu) = 1$과 같다.

(ii) $c$를 값으로 갖는 상수 확률변수를 $Y$라 하자. 기댓값의 (5)의 첫 문장에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $X(\omega) = c$이고, 따라서 그런 $\omega$에서 $X(\omega)^2 = c^2$이다. 다시 기댓값의 (5)에 의해 $X^2$과 상수 $c^2$인 확률변수는 확률 $1$로 같고 둘 다 $0$ 이상이므로, 기댓값의 (4)와 (5)에 의해 $\mathbb{E}(X^2) = c^2 < \infty$이다. 곧 $X$의 분산이 있다. 또 기댓값의 (4)에 의해 $Y$의 기댓값은 $c$이므로 기댓값의 (5)에 의해 $\mathbb{E}(X) = c$이다. 그러면 $P(X = \mathbb{E}(X)) = 1$이므로 (i)에 의해 $\operatorname{Var}(X) = 0$이다. 모든 $\omega$에서 $X(\omega) = c$이면 $\{X = c\} = \Omega$이므로 $P(X = c) = 1$이다.

**5의 증명.** (i) $\varphi(x) = x^2$으로 두면 $\varphi$의 값은 모두 $0$ 이상이고 $\varphi(X) = X^2$이다. 분포의 (4)의 (i)에 의해 $\mathbb{E}(X^2) = \sum_{t \in T} t^2\,\nu(t)$이므로, 분산이 있는 것은 정확히 이 합이 $\infty$가 아닐 때이다.

(ii) (1)의 (i)에 의해 $X$의 기댓값이 있으므로, 분포의 (4)의 (ii)를 항등함수 $\varphi(x) = x$에 쓰면 $\sum_{t \in T} |t|\,\nu(t) < \infty$이고 $\mathbb{E}(X) = \sum_{t \in T} t\,\nu(t) = \mu$이다. $\nu(t) \ge 0$이므로 절댓값의 (1), (4)에 의해 $|t\,\nu(t)| = |t|\,\nu(t)$이고, 따라서 앞의 조건은 [[absolutely-summable-function|절대합가능한 함수와 그 합]]의 뜻에서 $x\,\nu(x)$인 함수가 $T$ 위에서 절대합가능하다는 것이다. $\psi(x) = (x - \mu)^2$으로 두면 $\psi$의 값은 모두 $0$ 이상이고 $\psi(X) = (X - \mu)^2$이므로, 분포의 (4)의 (i)에 의해 $\operatorname{Var}(X) = \sum_{t \in T} (t - \mu)^2\,\nu(t)$이다. 둘째 등식은 (2)와 (i)의 계산 $\mathbb{E}(X^2) = \sum_{t \in T} t^2\,\nu(t)$에서 나온다.

(iii) [[random-variable-and-its-distribution|확률변수와 그 분포]]의 (3)의 (i)에 의해 $X$는 $(X(\Omega), m_X)$를 따른다. 같은 항목의 (5)의 (ii)에 의해, $X$와 $Y$가 같은 분포를 가지면 $Y$도 $(X(\Omega), m_X)$를 따른다. 그러면 (i)을 $X$와 $Y$에 각각 쓴 조건이 같은 합 $\sum_{t \in X(\Omega)} t^2\,m_X(t) < \infty$이고, (ii)에 의해 두 분산이 같은 합 $\sum_{t \in X(\Omega)} (t - \mu)^2\,m_X(t)$이다. (i), (ii)는 $(\Omega', m')$ 위의 확률변수 $Y$에도 같은 증명으로 성립한다.

**6의 증명.** 기댓값의 (5)의 첫 문장에 의해 $m(\omega) > 0$인 모든 $\omega$에서 $X(\omega) = Y(\omega)$이고, 따라서 그런 $\omega$에서 $X(\omega)^2 = Y(\omega)^2$이다. 다시 기댓값의 (5)에 의해 $X^2$과 $Y^2$은 확률 $1$로 같고 둘 다 $0$ 이상이므로 $\mathbb{E}(X^2) = \mathbb{E}(Y^2)$이다. 따라서 둘 중 하나의 분산이 있으면 다른 것도 있다. 그때 (1)의 (i)에 의해 둘 다 기댓값이 있고 기댓값의 (5)에 의해 $\mathbb{E}(X) = \mathbb{E}(Y)$이며, 이 값을 $\mu$라 하면 $m(\omega) > 0$인 $\omega$에서 $(X(\omega) - \mu)^2 = (Y(\omega) - \mu)^2$이므로 같은 방법으로 $\operatorname{Var}(X) = \operatorname{Var}(Y)$이다.
:::

## 예시와 반례

:::example[세 결과 위의 분산]
$\Omega = \{1, 2, 3\}$, $m(1) = \tfrac{1}{2}$, $m(2) = m(3) = \tfrac{1}{4}$인 이산 확률공간에서 $X(1) = 0$, $X(2) = 2$, $X(3) = 4$인 확률변수를 생각합시다. $\Omega$가 유한하므로 (1)의 (ii)에 의해 분산이 있습니다. 기댓값의 (3)의 (iii)으로 계산하면
$$
\begin{aligned}
\mathbb{E}(X) &= 0 \cdot \tfrac{1}{2} + 2 \cdot \tfrac{1}{4} + 4 \cdot \tfrac{1}{4} = \tfrac{3}{2}, \\
\mathbb{E}(X^2) &= 0 \cdot \tfrac{1}{2} + 4 \cdot \tfrac{1}{4} + 16 \cdot \tfrac{1}{4} = 5
\end{aligned}
$$
이므로 (2)에 의해 $\operatorname{Var}(X) = 5 - \tfrac{9}{4} = \tfrac{11}{4}$입니다. 정의대로 더해도
$$
\begin{aligned}
&\tfrac{9}{4} \cdot \tfrac{1}{2} + \tfrac{1}{4} \cdot \tfrac{1}{4} + \tfrac{25}{4} \cdot \tfrac{1}{4} \\
&= \tfrac{18}{16} + \tfrac{1}{16} + \tfrac{25}{16} = \tfrac{11}{4}
\end{aligned}
$$
입니다. 표준편차는 $\sqrt{11/4} = \sqrt{11}/2$입니다. (3)에 의해 $3 - 2X$의 분산은 $(-2)^2 \cdot \tfrac{11}{4} = 11$이고 표준편차는 $|-2| \cdot \sqrt{11}/2 = \sqrt{11}$입니다.
:::

:::example[분산이 없는 확률변수]
[[discrete-probability-space-examples|이산 확률공간의 예]]의 (2)에서 $r = \tfrac{1}{2}$로 두면 $m(n) = \tfrac{1}{2}(\tfrac{1}{2})^{n-1} = (\tfrac{1}{2})^n$(거듭제곱의 (1))인 이산 확률공간 $(\mathbb{N}, m)$을 얻습니다. $s = \sqrt{2}$로 두고 $X(n) = s^n$인 확률변수를 생각합시다. 거듭제곱의 (2)의 (iii)과 $ss = 2$에 의해 $X(n)^2 = (ss)^n = 2^n$이고, $X(n)^2\,m(n) = (2 \cdot \tfrac{1}{2})^n = 1$입니다. $\mathbb{N}$은 무한집합이므로([[natural-numbers-are-infinite|자연수의 집합에 관한 정리]]의 (1)) [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (11)에 의해 $\mathbb{E}(X^2) = \sum_{n \in \mathbb{N}} 1 = \infty$이고, $X$의 분산은 없습니다.

그러나 $X$의 기댓값은 있습니다. $X(n)\,m(n) = (s/2)^n$이고, $2 \cdot 2 = 4$이므로 [[square-root-exists|제곱근의 존재]]의 (1)에 의해 $\sqrt{4} = 2$이고, $2 < 4$이므로 같은 항목의 (2)에 의해 $s < 2$이며 (1)에 의해 $0 < s$입니다. 곧 $0 < s/2 < 1$입니다. [[geometric-series|등비급수]]의 (2)에 의해 첫째 항이 $s/2$이고 공비가 $s/2$인 등비급수는 수렴하므로, 합의 (10)의 (ii)에 의해 $\mathbb{E}(X) = \sum_{n \in \mathbb{N}} (s/2)^n < \infty$입니다. (1)의 (i)의 거꾸로는 성립하지 않습니다.
:::

:::counterexample[분산이 0 이지만 상수함수가 아닌 확률변수]
$\Omega = \{1, 2\}$, $m(1) = 1$, $m(2) = 0$인 이산 확률공간에서 $X(1) = 3$, $X(2) = 7$이라 합시다. $\mathbb{E}(X) = 3 \cdot 1 + 7 \cdot 0 = 3$이고 $\mathbb{E}(X^2) = 9$이므로 $\operatorname{Var}(X) = 9 - 9 = 0$입니다. 그런데 $X$는 상수함수가 아닙니다. (4)의 (i)이 말하는 것은 확률이 양수인 결과에서만 값이 평균과 같다는 것이고, 여기서 그런 결과는 $1$뿐입니다.
:::

## 확인 질문

:::check[$X$의 분산이 $4$이면 $5 - \tfrac{1}{2}X$의 분산과 표준편차는 얼마인가?]
(3)에 의해 분산은 $(-\tfrac{1}{2})^2 \cdot 4 = 1$이고 표준편차는 $|-\tfrac{1}{2}| \cdot \sqrt{4} = \tfrac{1}{2} \cdot 2 = 1$입니다. 더한 상수 $5$는 분산에 영향을 주지 않습니다.
:::

:::check[$\mathbb{E}(X) = 2$이고 $\mathbb{E}(X^2) = 3$인 확률변수가 있는가?]
없습니다. 그런 $X$가 있으면 분산이 있고 (2)에 의해 $\operatorname{Var}(X) = 3 - 4 = -1$인데, (2)에 의해 분산은 $0$ 이상이어야 합니다. 곧 $\mathbb{E}(X)^2 \le \mathbb{E}(X^2)$가 깨집니다.
:::
