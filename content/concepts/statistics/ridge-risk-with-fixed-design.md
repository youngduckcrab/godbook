---
title: 고정 설계에서 리지의 위험
title_en: Risk of Ridge Regression with Fixed Design
aliases: [리지 추정량의 위험, 리지와 최소제곱의 비교, ridge regression risk, fixed design ridge regression, shrinkage]
kind: theorem
field: statistics
msc: ["62J07", "62J05"]
level: undergrad
summary: 선형모형에서 리지 추정량의 적합값의 제곱 오차의 기댓값을 설계행렬의 특잇값으로 적는다. 오차의 분산이 양수이면, 벌의 크기를 정해진 범위에서 작게 잡은 리지는 언제나 최소제곱보다 위험이 작다.
requires: [linear-model-and-least-squares, cauchy-schwarz-inequality, lasso-and-ridge-regression, singular-value-decomposition, orthonormal-list, orthonormal-basis, orthogonal-projection, norm-in-inner-product-space, standard-inner-product, variance, linearity-of-expectation, finite-sum-of-reals, statistical-model, estimator-bias-and-mean-squared-error]
proof: full
sources:
  - ref: liang-statistical-learning-theory
    loc: "2.9절 Regularized fixed design linear regression, 식 (109)–(113) (p.41), 식 (116)–(129) (p.42), 식 (130)–(133) (p.43)"
    checked: original
    note: "(1)의 두 합은 출처의 편향의 제곱 (123)과 분산 (129)에 자료의 개수를 곱한 것이다. 출처는 설계행렬을 돌려 공분산을 대각행렬로 만든 뒤 좌표마다 계산하고, 여기서는 특잇값 분해의 벡터로 바로 쓴다. 출처는 두 항을 각각 위에서 어림한 합을 벌의 크기에 관해 최소화한다. 여기의 (2)는 어림하지 않고 항마다 비교한다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
선형모형 $(Y, A, \beta, \sigma)$, 적합값 $\hat{Y}$와 $\mathbb{E}_\theta$는 [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 것이고, 특잇값 분해는 [[singular-value-decomposition|특잇값 분해]]의 것이다. $I_d$는 $d \times d$ 단위행렬이고, $\mathbb{R}^n$과 $\mathbb{R}^d$에는 표준내적과 그 노름을 준다.

$n$, $d$는 자연수, $A$는 $n \times d$ 행렬이고 $(Y, A, \beta, \sigma)$는 선형모형이다. $(W, \Sigma, V)$는 $A$의 특잇값 분해이고 그 $r$과 $\sigma$는 $r$과 $s_1, \dots, s_r$이며, $\mathbf{w}_k$와 $\mathbf{v}_k$는 $W$와 $V$의 $k$번째 열이다. $g$가 양수일 때
$$
b_g = (A^T A + g I_d)^{-1} A^T Y
$$
를 벌의 크기가 $g$인 **리지 추정량**(ridge estimator)이라 한다. [[lasso-and-ridge-regression|리지와 라쏘]]의 (1)의 (i)에 의해 이것은 $\lVert Y - Ab \rVert^2 + g \lVert b \rVert^2$을 가장 작게 하는 하나뿐인 $b$이다.

$\theta$가 모수이고 $\beta = \beta(\theta)$, $\sigma = \sigma(\theta)$로 쓰자. 다음이 성립한다.

1. (위험의 식)
   $$
   \begin{aligned}
   &\mathbb{E}_\theta\bigl(\lVert A b_g - A\beta \rVert^2\bigr) \\
   &\quad = \sum_{k=1}^{r} \Bigl(\frac{g}{s_k^2 + g}\Bigr)^2 s_k^2 \langle \beta, \mathbf{v}_k \rangle^2 \\
   &\qquad + \sigma^2 \sum_{k=1}^{r} \Bigl(\frac{s_k^2}{s_k^2 + g}\Bigr)^2
   \end{aligned}
   $$
   이다.
2. (최소제곱과의 비교) $\mathbb{E}_\theta(\lVert \hat{Y} - A\beta \rVert^2) = r\sigma^2$이다. $r \ge 1$이고 $\sigma > 0$이며 $g \lVert \beta \rVert^2 \le 2\sigma^2$이면
   $$
   \begin{aligned}
   &\mathbb{E}_\theta\bigl(\lVert A b_g - A\beta \rVert^2\bigr) \\
   &\quad < \mathbb{E}_\theta\bigl(\lVert \hat{Y} - A\beta \rVert^2\bigr)
   \end{aligned}
   $$
   이다.

(1)의 첫 합은 적합값 $A b_g$의 평균벡터가 $A\beta$에서 벗어난 거리의 제곱이고, 둘째 항은 $A b_g$의 성분의 분산의 합이다.
:::

:::english
The linear model $(Y, A, \beta, \sigma)$, the fitted values $\hat{Y}$ and $\mathbb{E}_\theta$ are as in the entry on linear models and least squares, and singular value decompositions are as in the entry on them. $I_d$ is the $d \times d$ identity matrix, and $\mathbb{R}^n$ and $\mathbb{R}^d$ carry the standard inner product and its norm.

$n$, $d$ are natural numbers, $A$ is an $n \times d$ matrix and $(Y, A, \beta, \sigma)$ is a linear model. $(W, \Sigma, V)$ is a singular value decomposition of $A$ whose $r$ and $\sigma$ are $r$ and $s_1, \dots, s_r$, and $\mathbf{w}_k$ and $\mathbf{v}_k$ are the $k$th columns of $W$ and $V$. For positive $g$,
$$
b_g = (A^T A + g I_d)^{-1} A^T Y
$$
is called the **ridge estimator** with penalty $g$. By (1)(i) of the entry on ridge and lasso it is the only $b$ minimising $\lVert Y - Ab \rVert^2 + g \lVert b \rVert^2$.

Let $\theta$ be a parameter and write $\beta = \beta(\theta)$, $\sigma = \sigma(\theta)$. The following hold.

1. (Formula for the risk)
   $$
   \begin{aligned}
   &\mathbb{E}_\theta\bigl(\lVert A b_g - A\beta \rVert^2\bigr) \\
   &\quad = \sum_{k=1}^{r} \Bigl(\frac{g}{s_k^2 + g}\Bigr)^2 s_k^2 \langle \beta, \mathbf{v}_k \rangle^2 \\
   &\qquad + \sigma^2 \sum_{k=1}^{r} \Bigl(\frac{s_k^2}{s_k^2 + g}\Bigr)^2.
   \end{aligned}
   $$
2. (Comparison with least squares) $\mathbb{E}_\theta(\lVert \hat{Y} - A\beta \rVert^2) = r\sigma^2$. If $r \ge 1$, $\sigma > 0$ and $g \lVert \beta \rVert^2 \le 2\sigma^2$, then
   $$
   \begin{aligned}
   &\mathbb{E}_\theta\bigl(\lVert A b_g - A\beta \rVert^2\bigr) \\
   &\quad < \mathbb{E}_\theta\bigl(\lVert \hat{Y} - A\beta \rVert^2\bigr).
   \end{aligned}
   $$

The first sum in (1) is the squared distance from the mean vector of the fitted values $A b_g$ to $A\beta$, and the second term is the sum of the variances of the components of $A b_g$.
:::

## 직관

최소제곱은 편향이 없지만, 설계행렬의 계수만큼의 방향에서 오차의 흔들림을 그대로 받아들입니다. 리지는 방향마다 본 값을 $\frac{s_k^2}{s_k^2 + g}$배로 줄입니다. 특잇값이 큰 방향은 거의 그대로 두고, 자료가 거의 알려 주지 않는 방향은 많이 줄입니다.

줄이면 진짜 값에서 벗어나므로 편향이 생깁니다. 그런데 $g$가 작을 때 편향의 제곱은 거의 $g^2$에 비례하고, 분산이 줄어드는 양은 거의 $g$에 비례합니다. $g$가 충분히 작으면 둘째가 이기므로, 오차의 분산이 양수일 때에는 조금 줄이는 것이 언제나 이득입니다. (2)는 얼마나 작으면 되는지를 정확한 수로 말합니다.

여기서 재는 것은 표본에 쓴 입력, 곧 $A$의 행에서의 예측이 얼마나 맞는지입니다. 새 입력에서의 위험은 다른 문제입니다.

## 증명

:::idea
특잇값 분해의 정규직교 열 $\mathbf{w}_1, \dots, \mathbf{w}_r$로 쓰면 적합값과 $A\beta$의 좌표가 따로따로 계산된다. 좌표마다 기댓값이 $\mu$, 분산이 $\sigma^2$인 수를 $c$배로 줄인 것의 제곱 오차를 구하면 된다.
:::

:::hint
$\langle Y, \mathbf{w}_k \rangle$의 기댓값과 분산은 무엇인가?
:::

:::hint
(2)에서는 $k$마다 (1)의 두 항의 합을 $\sigma^2$과 비교하고 분모를 곱해 정리하라.
:::

:::proof
$k \in \{1, \dots, r\}$에 대하여 $\xi_k = \langle Y, \mathbf{w}_k \rangle$, $\mu_k = s_k \langle \beta, \mathbf{v}_k \rangle$라 하자. 특잇값 분해의 (5)에 의해
$$
A\beta = \sum_{k=1}^{r} \mu_k \mathbf{w}_k
$$
이고, $\mathbf{w}_1, \dots, \mathbf{w}_r$는 정규직교 열이므로 $\langle A\beta, \mathbf{w}_k \rangle = \mu_k$이다. 선형모형과 최소제곱추정량의 (3)에 의해 $\xi_k$의 기댓값은 $\langle \mathbf{w}_k, A\beta \rangle = \mu_k$이고 분산은 $\sigma^2 \lVert \mathbf{w}_k \rVert^2 = \sigma^2$이다.

**(1).** $c_k = \frac{s_k^2}{s_k^2 + g}$라 하자. 리지와 라쏘의 (1)의 (ii)에 의해 $b_g = \sum_{k=1}^{r} \frac{s_k}{s_k^2 + g} \xi_k \mathbf{v}_k$이고, 특잇값 분해의 (4)의 (ii)에 의해 $A\mathbf{v}_k = s_k \mathbf{w}_k$이므로
$$
A b_g - A\beta = \sum_{k=1}^{r} (c_k \xi_k - \mu_k) \mathbf{w}_k
$$
이다. $\mathbf{w}_1, \dots, \mathbf{w}_r$가 정규직교이므로 노름의 제곱은 $\sum_{k=1}^{r} (c_k \xi_k - \mu_k)^2$이다. $c_k \xi_k - \mu_k = c_k(\xi_k - \mu_k) - (1 - c_k)\mu_k$이고 $\xi_k - \mu_k$의 기댓값은 $0$이므로
$$
\begin{aligned}
&\mathbb{E}_\theta\bigl((c_k \xi_k - \mu_k)^2\bigr) \\
&\quad = c_k^2 \sigma^2 + (1 - c_k)^2 \mu_k^2
\end{aligned}
$$
이다. $1 - c_k = \frac{g}{s_k^2 + g}$이므로 $k$에 걸쳐 더하면 (1)이다. $A b_g$의 평균벡터는 $\sum_{k=1}^{r} c_k \mu_k \mathbf{w}_k$이므로 첫 합은 그것과 $A\beta$의 거리의 제곱이다. $A b_g$와 그 평균벡터의 차의 노름의 제곱의 기댓값은 둘째 항이고, 이것은 성분의 분산의 합이다.

**(2).** $\hat{Y}$는 $Y$의 $\operatorname{Col} A$로의 직교사영이고, 특잇값 분해의 (4)의 (iv)에 의해 $\mathbf{w}_1, \dots, \mathbf{w}_r$는 $\operatorname{Col} A$의 정규직교 기저이므로 $\hat{Y} = \sum_{k=1}^{r} \xi_k \mathbf{w}_k$이다. 따라서 $\lVert \hat{Y} - A\beta \rVert^2 = \sum_{k=1}^{r} (\xi_k - \mu_k)^2$이고 그 기댓값은 $r\sigma^2$이다.

$r \ge 1$, $\sigma > 0$, $g \lVert \beta \rVert^2 \le 2\sigma^2$이라 하자. $k$마다 $c_k^2 \sigma^2 + (1 - c_k)^2 \mu_k^2 < \sigma^2$임을 보이면 된다. $(s_k^2 + g)^2$을 곱하고 $(s_k^2 + g)^2 - s_k^4 = g(2s_k^2 + g)$를 쓰면 이것은
$$
g^2 \mu_k^2 < g(2s_k^2 + g)\sigma^2
$$
과 같은 말이다. $\lVert \mathbf{v}_k \rVert = 1$이므로 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]에 의해 $\mu_k^2 = s_k^2 \langle \beta, \mathbf{v}_k \rangle^2 \le s_k^2 \lVert \beta \rVert^2$이고, 따라서
$$
\begin{aligned}
g \mu_k^2 &\le s_k^2\, g \lVert \beta \rVert^2 \le 2 s_k^2 \sigma^2 \\
&< (2s_k^2 + g)\sigma^2
\end{aligned}
$$
이다. $g$를 곱하면 된다.
:::

## 예시와 반례

:::example[같은 양을 네 번 잰 경우]
$d = 1$, $n = 4$이고 $A$의 성분이 모두 $1$이라 합시다. 곧 $\beta$를 오차와 함께 네 번 잰 것입니다. $r = 1$, $s_1 = 2$이고 $b_g = \frac{1}{4 + g}(Y_1 + \cdots + Y_4)$입니다. $\beta = 1$, $\sigma = 1$이면 (1)은
$$
\frac{4g^2 + 16}{(4 + g)^2}
$$
입니다. 최소제곱의 위험은 $1$이고, $g = 1$이면 $\frac{20}{25} = 0.8$, $g = 2$이면 $\frac{32}{36}$으로 약 $0.89$입니다. 둘 다 (2)의 조건 $g \le 2$를 만족합니다.
:::

:::counterexample[벌이 너무 큰 리지]
앞의 예에서 $g = 100$이면 위험은 $\frac{40016}{10816}$으로 약 $3.7$이고 최소제곱의 위험 $1$보다 큽니다. 거의 $0$으로 줄인 추정은 분산이 거의 없는 대신 편향의 제곱이 $\lVert A\beta \rVert^2 = 4$에 가까워집니다.
:::

:::counterexample[오차가 없는 모형]
$\sigma = 0$이면 확률 $1$로 $Y = A\beta$이고 최소제곱의 위험은 $0$입니다. $A\beta \ne 0$이면 모든 $g > 0$에서 (1)의 첫 합이 양수이므로 리지가 더 나쁩니다. (2)에서 $\sigma > 0$은 꼭 필요합니다.
:::

## 확인 질문

:::check[(2)가 말하는 좋은 $g$를 자료만 보고 정할 수 있는가?]
(2)의 조건에는 모르는 $\beta$와 $\sigma$가 들어 있으므로 이 정리만으로는 정할 수 없습니다. $\lVert \beta \rVert$의 위쪽 한계와 $\sigma$의 아래쪽 한계를 미리 알고 있으면, 그것으로 조건을 만족하는 $g$를 고를 수 있습니다.
:::

:::check[$\beta = 0$이면 어떤 $g$가 좋은가?]
$\sigma > 0$이고 $r \ge 1$이면 모든 $g > 0$에서 (2)의 조건이 성립하므로 모든 리지가 최소제곱보다 낫습니다. (1)의 첫 합이 $0$이고 둘째 항은 $g$가 커질수록 작아지므로, $g$가 클수록 좋습니다.
:::
