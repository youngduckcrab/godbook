---
title: 포트폴리오의 평균과 분산
title_en: Mean and Variance of a Portfolio
aliases: [포트폴리오의 평균과 분산, 비중, 수익의 공분산행렬, portfolio weights, covariance matrix of returns]
kind: definition
field: mathematical-finance
msc: ["91G10", "60E05"]
level: undergrad
summary: 자산 여러 개의 수익을 비중을 곱해 더한 확률변수의 평균과 분산을 평균벡터와 공분산행렬로 적는다. 공분산행렬은 양의 준정부호이고, 양의 정부호인 것은 정확히 수익의 일차결합 가운데 계수가 모두 0 인 것 말고는 확률 1 로 상수인 것이 없을 때이다.
requires: [discrete-probability-space, random-variable-and-its-distribution, expectation, linearity-of-expectation, variance, covariance-and-correlation, standard-inner-product, matrix, matrix-vector-product, self-adjoint-map, positive-definite-matrix, matrix-game, one-period-market, sum-over-a-finite-set, finite-sum-of-reals]
sources:
  - ref: haugh-foundations-of-financial-engineering
    loc: "MeanVariance-CAPM.pdf, 1 Markowitz's Mean-Variance Analysis, p.1; 1.1 The Efficient Frontier without a Risk-free Asset, (1), p.1"
    checked: original
    note: "비중의 합이 1 인 포트폴리오와, 평균과 분산이 같고 서로 상관없는 자산에서 비중이 모두 1/n 이면 분산이 1/n 배가 된다는 계산이 p.1 에 있다. (3)은 분산이 다르고 상관이 있는 경우로 넓힌 식이다. 출처는 1.1 절의 (1)에서 수익이 다변량 정규분포를 따른다고 두며, 이 항목은 분산이 있다는 것만 쓴다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Choice/Portfolio/CovariancePSD.lean, dotProduct_mulVec_covariance_eq_variance 69행, variance_equal_weights_of_uncorrelated 79행, posSemidef_covariance 110행; MathFinLib/Choice/Portfolio/Equicorrelation.lean, dotProduct_mulVec_equicorrelation_equal_weights 154행"
    checked: original
    note: "69행은 (1)의 분산의 식이고 110행은 (2)의 첫 문장이다. 예시 '서로 상관없는 자산을 같은 비중으로 섞기'는 79행과 같은 대상이다. 154행은 분산이 모두 1 이고 상관계수가 모두 같은 경우의 (3)이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$n$이 자연수이고 $(\Omega, m)$이 [[discrete-probability-space|이산 확률공간]]이며 $P$가 그 확률이라 하자. $R_1, \dots, R_n$은 그 위의 [[variance|분산이 있는]] [[random-variable-and-its-distribution|확률변수]]이다. 기댓값 $\mathbb{E}$는 [[expectation|기댓값]], 공분산 $\operatorname{Cov}$는 [[covariance-and-correlation|공분산과 상관계수]]의 것이고, $\langle \cdot, \cdot \rangle$은 [[standard-inner-product|표준내적]], $\mathbf{1}_n$은 모든 성분이 $1$인 벡터([[matrix-game|행렬 게임과 혼합 전략]])이다.

**수익과 비중.** 번호 $1, \dots, n$을 **자산**이라 하고 $R_i$를 자산 $i$의 **수익**(return)이라 한다. 금액 $1$을 자산 $i$에 넣었을 때 한 시기 뒤에 받는 금액으로 읽는다. $\langle \mathbf{1}_n, w \rangle = 1$인 $w \in \mathbb{R}^n$을 **비중**(portfolio weights)이라 한다. $w_i$는 금액 $1$ 가운데 자산 $i$에 넣는 몫이고 음수여도 된다. $x \in \mathbb{R}^n$에 대하여
$$
R_x = x_1R_1 + \cdots + x_nR_n
$$
으로 쓴다. [[one-period-market|한 시기의 유한 시장]]의 포트폴리오는 자산을 갖는 **양**을 적은 벡터이고, 이 항목의 $x$와 $w$는 자산에 넣는 **금액**을 적은 벡터이다.

**평균벡터와 공분산행렬.** $\mu = (\mathbb{E}(R_1), \dots, \mathbb{E}(R_n)) \in \mathbb{R}^n$을 수익의 **평균벡터**(mean vector)라 하고, $(i, j)$ 성분이 $\operatorname{Cov}(R_i, R_j)$인 $n \times n$ [[matrix|행렬]] $\mathsf{C}$를 수익의 **공분산행렬**(covariance matrix)이라 한다. 공분산의 대칭에 의해 $\mathsf{C}$는 [[self-adjoint-map|대칭행렬]]이다.

다음이 성립한다. 아래에서 $x, y \in \mathbb{R}^n$이다.

1. (평균과 분산) $R_x$의 분산이 있고
   $$
   \begin{aligned}
   \mathbb{E}(R_x) &= \langle \mu, x \rangle, \\
   \operatorname{Var}(R_x) &= \langle \mathsf{C}x, x \rangle, \\
   \operatorname{Cov}(R_x, R_y) &= \langle \mathsf{C}x, y \rangle
   \end{aligned}
   $$
   이다.
2. (부호) $\mathsf{C}$는 [[positive-definite-matrix|양의 준정부호]]이다. $\langle \mathsf{C}x, x \rangle = 0$인 것은 정확히 $P(R_x = \langle \mu, x \rangle) = 1$일 때이다. 따라서 $\mathsf{C}$가 양의 정부호인 것은 정확히, $x \ne 0$인 어느 $x \in \mathbb{R}^n$과 어느 실수 $c$에서도 $P(R_x = c) = 1$이 아닐 때이다.
3. (같은 비중) $n \ge 2$이고 $w = \frac{1}{n}\mathbf{1}_n$이라 하자. 분산의 평균 $\bar{v}$와 서로 다른 두 자산의 공분산의 평균 $\bar{k}$를
   $$
   \begin{aligned}
   \bar{v} &= \frac{1}{n}\sum_{i=1}^{n} \operatorname{Var}(R_i), \\
   \bar{k} &= \frac{1}{n(n - 1)}\sum_{i \ne j} \operatorname{Cov}(R_i, R_j)
   \end{aligned}
   $$
   로 두면
   $$
   \operatorname{Var}(R_w) = \frac{1}{n}\bar{v} + \Bigl(1 - \frac{1}{n}\Bigr)\bar{k}
   $$
   이다. 둘째 합은 $i \ne j$인 $i, j \in \{1, \dots, n\}$의 순서쌍 $(i, j)$ 전체에서의 합이다.
:::

:::english
Let $n$ be a natural number, $(\Omega, m)$ a discrete probability space and $P$ its probability. Let $R_1, \dots, R_n$ be random variables on it that have a variance. The expectation $\mathbb{E}$, the covariance $\operatorname{Cov}$, the standard inner product $\langle \cdot, \cdot \rangle$ and the all-ones vector $\mathbf{1}_n$ are as in their own items.

**Returns and weights.** The numbers $1, \dots, n$ are called assets and $R_i$ is called the return of asset $i$; it is read as the amount received one period after putting the amount $1$ into asset $i$. A vector $w \in \mathbb{R}^n$ with $\langle \mathbf{1}_n, w \rangle = 1$ is called a vector of portfolio weights. The number $w_i$ is the share of the amount $1$ put into asset $i$, and it may be negative. For $x \in \mathbb{R}^n$ write
$$
R_x = x_1R_1 + \cdots + x_nR_n .
$$
A portfolio in a one-period finite market records the quantities of the assets held, whereas the vectors $x$ and $w$ here record the amounts of money put into the assets.

**Mean vector and covariance matrix.** The vector $\mu = (\mathbb{E}(R_1), \dots, \mathbb{E}(R_n)) \in \mathbb{R}^n$ is the mean vector of the returns, and the $n \times n$ matrix $\mathsf{C}$ whose $(i, j)$ entry is $\operatorname{Cov}(R_i, R_j)$ is their covariance matrix. It is symmetric because the covariance is.

The following hold for $x, y \in \mathbb{R}^n$.

1. (Mean and variance) $R_x$ has a variance, and
   $$
   \begin{aligned}
   \mathbb{E}(R_x) &= \langle \mu, x \rangle, \\
   \operatorname{Var}(R_x) &= \langle \mathsf{C}x, x \rangle, \\
   \operatorname{Cov}(R_x, R_y) &= \langle \mathsf{C}x, y \rangle .
   \end{aligned}
   $$
2. (Sign) $\mathsf{C}$ is positive semidefinite. One has $\langle \mathsf{C}x, x \rangle = 0$ if and only if $P(R_x = \langle \mu, x \rangle) = 1$. Hence $\mathsf{C}$ is positive definite if and only if $P(R_x = c) = 1$ holds for no $x \in \mathbb{R}^n$ with $x \ne 0$ and no real number $c$.
3. (Equal weights) Let $n \ge 2$ and $w = \frac{1}{n}\mathbf{1}_n$. If the mean variance $\bar{v}$ and the mean covariance $\bar{k}$ of two different assets are
   $$
   \begin{aligned}
   \bar{v} &= \frac{1}{n}\sum_{i=1}^{n} \operatorname{Var}(R_i), \\
   \bar{k} &= \frac{1}{n(n - 1)}\sum_{i \ne j} \operatorname{Cov}(R_i, R_j),
   \end{aligned}
   $$
   then
   $$
   \operatorname{Var}(R_w) = \frac{1}{n}\bar{v} + \Bigl(1 - \frac{1}{n}\Bigr)\bar{k} .
   $$
   The second sum runs over all ordered pairs $(i, j)$ with $i, j \in \{1, \dots, n\}$ and $i \ne j$.
:::

## 직관

금액 $1$을 여러 자산에 나누어 넣으면 한 시기 뒤에 받는 금액은 $R_w = w_1R_1 + \cdots + w_nR_n$입니다. 이 항목은 이 확률변수의 평균과 분산이 자산 하나하나의 수와 두 자산 사이의 수만으로 정해진다는 것을 적습니다. 평균은 비중의 일차식이고 분산은 비중의 이차식입니다.

(3)은 여러 물감을 같은 양씩 섞는 일과 비슷합니다. 물감마다 따로 가진 색의 치우침은 많이 섞을수록 옅어지지만, 모든 물감이 함께 가진 색조는 아무리 섞어도 남습니다. 따로 가진 치우침이 분산의 평균 $\bar{v}$이고, 함께 가진 색조가 공분산의 평균 $\bar{k}$입니다. $n$이 커지면 $\frac{1}{n}\bar{v}$의 계수는 $0$에 가까워지고 $\bar{k}$의 계수는 $1$에 가까워집니다.

분산은 평균에서 벗어나는 크기를 재는 한 가지 수입니다. 이 항목과 이어지는 항목들은 평균과 분산만으로 비중을 견주는 모형을 다루며, 실제의 선택을 그렇게 해야 한다고 권하지 않습니다.

## 성질의 증명

:::proof
**(1)의 증명.** [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (5)의 (ii)에 의해 $\mathbb{E}(R_x) = x_1\mu_1 + \cdots + x_n\mu_n = \langle \mu, x \rangle$이다.

공분산과 상관계수의 (1)의 (ii)에 의해 각 $x_iR_i$의 분산이 있고, (3)의 (iii)에 의해 그 합 $R_x$의 분산이 있다. 같은 항목의 (3)의 (i), (ii), (iii)에 의해
$$
\begin{aligned}
&\operatorname{Cov}(R_x, R_y) \\
&= \sum_{i=1}^{n} x_i\operatorname{Cov}(R_i, R_y) \\
&= \sum_{i=1}^{n} x_i \sum_{j=1}^{n} y_j\operatorname{Cov}(R_i, R_j)
\end{aligned}
$$
이다. [[matrix-vector-product|행렬과 벡터의 곱]]의 (1)에 의해 안쪽의 합은 $\mathsf{C}y$의 $i$번째 값이므로 이 값은 $\langle x, \mathsf{C}y \rangle$이고, $\mathsf{C}$가 대칭행렬이므로 표준내적의 (4)에 의해 $\langle \mathsf{C}x, y \rangle$와 같다. $y = x$로 두면 $\operatorname{Cov}(R_x, R_x) = \operatorname{Var}(R_x)$이므로 분산의 식을 얻는다.

**(2)의 증명.** 분산은 $0$ 이상이므로 (1)에 의해 모든 $x$에서 $\langle \mathsf{C}x, x \rangle \ge 0$이다. [[variance|분산]]의 (4)의 (i)에 의해 $\operatorname{Var}(R_x) = 0$인 것은 정확히 $P(R_x = \mathbb{E}(R_x)) = 1$일 때이고 $\mathbb{E}(R_x) = \langle \mu, x \rangle$이다.

$P(R_x = c) = 1$인 실수 $c$가 있으면 분산의 (4)의 (ii)에 의해 $\operatorname{Var}(R_x) = 0$이다. 따라서 $x$에 대하여 그런 $c$가 있는 것은 정확히 $\langle \mathsf{C}x, x \rangle = 0$일 때이다. $\mathsf{C}$가 양의 정부호인 것은 정확히 $x \ne 0$인 모든 $x$에서 $\langle \mathsf{C}x, x \rangle > 0$일 때이므로 마지막 문장을 얻는다.

**(3)의 증명.** (1)의 증명의 식에 $x = y = \frac{1}{n}\mathbf{1}_n$을 넣고, 순서쌍 $(i, j)$를 $i = j$인 것과 $i \ne j$인 것으로 나누어 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (ii)와 (7)을 쓰면
$$
\begin{aligned}
&\operatorname{Var}(R_w) \\
&= \frac{1}{n^2}\sum_{i=1}^{n} \operatorname{Var}(R_i) \\
&\quad + \frac{1}{n^2}\sum_{i \ne j} \operatorname{Cov}(R_i, R_j) \\
&= \frac{1}{n}\bar{v} + \frac{n(n - 1)}{n^2}\bar{k}
\end{aligned}
$$
이다.
:::

## 예시와 반례

:::example[상태가 둘인 두 자산]
확률이 $\frac{1}{2}$씩인 두 상태에서 $R_1$의 값이 $2$, $0$이고 $R_2$의 값이 $1$, $2$라 합시다. $\mu = \left(1, \frac{3}{2}\right)$이고, 평균을 뺀 값은 $(1, -1)$과 $\left(-\frac{1}{2}, \frac{1}{2}\right)$이므로
$$
\mathsf{C} = \begin{pmatrix} 1 & -\frac{1}{2} \\ -\frac{1}{2} & \frac{1}{4} \end{pmatrix}
$$
입니다. $w = \left(\frac{1}{3}, \frac{2}{3}\right)$이면 $\mathsf{C}w = (0, 0)$이므로 $\operatorname{Var}(R_w) = 0$입니다. 실제로 $R_w$는 두 상태에서 모두 $\frac{4}{3}$입니다. $\mathsf{C}$는 양의 준정부호이지만 양의 정부호가 아닙니다.
:::

:::example[서로 상관없는 자산을 같은 비중으로 섞기]
$R_1, \dots, R_n$이 쌍마다 상관없고 분산이 모두 $v$이면 $\bar{k} = 0$이므로 $\operatorname{Var}(R_w) = \frac{v}{n}$입니다. $v = 4$이고 $n = 100$이면 $\frac{1}{25}$입니다.
:::

:::counterexample[공분산이 모두 분산과 같으면 섞어도 분산이 줄지 않는다]
$R_1 = R_2 = \cdots = R_n$이고 분산이 $v$이면 모든 공분산이 $v$이므로 (3)에서 $\bar{v} = \bar{k} = v$이고 $\operatorname{Var}(R_w) = v$입니다. 자산의 수를 늘리는 것만으로는 분산이 작아지지 않습니다.
:::

## 확인 질문

:::check[모든 자산의 분산이 $1$이고 서로 다른 두 자산의 공분산이 모두 $\frac{1}{4}$이면, 같은 비중의 분산은 얼마인가요?]
$n \ge 2$이면 (3)에 의해 $\frac{1}{n} + \left(1 - \frac{1}{n}\right)\frac{1}{4} = \frac{1}{4} + \frac{3}{4n}$입니다. $n$이 커져도 $\frac{1}{4}$보다 크고 $\frac{1}{4}$에 가까워집니다.
:::

:::check[자산 하나의 수익이 확률 $1$로 상수이면 $\mathsf{C}$는 양의 정부호일 수 있나요?]
아닙니다. 그 자산을 $i$라 하면 $x = e_i \ne 0$에서 $R_x = R_i$가 확률 $1$로 상수이므로 (2)에 의해 양의 정부호가 아닙니다. 실제로 $\mathsf{C}$의 $(i, i)$ 성분이 $0$입니다.
:::
