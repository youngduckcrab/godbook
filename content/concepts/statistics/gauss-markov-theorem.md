---
title: 가우스–마르코프 정리
title_en: Gauss–Markov Theorem
aliases: [가우스-마르코프 정리, 가우스–마르코프, 선형추정량, 최소분산 선형 불편추정량, Gauss-Markov theorem, linear estimator, best linear unbiased estimator, BLUE]
kind: theorem
field: statistics
msc: ["62J05"]
level: undergrad
summary: 선형모형에서 관측의 일차결합으로 만든 불편추정량 가운데 분산이 가장 작은 것이 최소제곱으로 얻은 추정량임을 증명한다. 다른 선형 불편추정량의 분산이 그보다 얼마나 큰지를 무게의 차의 길이로 적고, 등호가 성립하는 경우를 정한다. 관측의 분포는 평균과 공분산 말고는 가정하지 않는다. 설계행렬의 계수가 가득하지 않은 경우도 다룬다.
requires: [statistical-model, estimator-bias-and-mean-squared-error, linear-model-and-least-squares, linear-combination-and-span, inner-product-space, standard-inner-product, norm-in-inner-product-space, orthogonal-vectors, kernel-of-transpose-product, transpose, matrix-product-properties, self-adjoint-map, positive-definite-matrix]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "17.2절, Theorem 17.9 와 그 증명, Remark 17.10 (p.141)"
    checked: original
    note: "Theorem 17.9 는 계수가 가득한 설계행렬에서 모든 c 에 대한 진술과 공분산행렬의 차에 대한 진술을 함께 적는다. 이 항목의 (2)의 증명은 무게의 차가 설계행렬의 열과 직교한다는 출처의 증명을 추정가능한 c 로 옮긴 것이다. Remark 17.10 은 결론이 선형이고 불편인 추정량 안에서만 가장 좋다는 말임을 적는다."
  - ref: ding-linear-model-and-extensions
    loc: "4.4절, Theorem 4.4 와 그 증명 (p.29–30); 4.5절, 연습문제 4.8 (p.32)"
    checked: original
    note: "Theorem 4.4 는 공분산행렬의 차가 양의 준정부호라는 꼴이고, 증명은 두 추정량의 차와 최소제곱추정량의 공분산이 0 임을 보인다. (3)이 이것이다. 연습문제 4.8 은 관측의 이차식으로 된 불편추정량을 다룬다. 반례 '선형이 아닌 더 좋은 추정량'은 최댓값과 최솟값의 평균을 쓴다."
  - ref: statproofbook
    loc: "Best linear unbiased estimator for multiple linear regression (P/mlr-blue)"
    checked: original
    note: "무게의 행렬을 최소제곱추정량의 것과 나머지로 나누고, 공분산행렬의 차를 나머지와 그 전치행렬의 곱으로 적는다. (3)의 등식이 이 꼴이다."
  - ref: guney-theory-of-statistics
    loc: "17.1절 Definition 17.4 (p.139); 17.4절 Remark 17.21 (p.143); 17.5절 Example 17.23 (p.144); 17.9절 Exercise 17.3 (p.148, 풀이 p.232)"
    checked: original
    note: "Definition 17.4 가 BLUE 의 정의이다. Example 17.23 은 단순회귀의 기울기를 양 끝의 두 관측만으로 추정하는 선형 불편추정량의 분산을 최소제곱추정량과 견준다. 예시 '두 물건을 세 번 달기'가 이처럼 두 선형 불편추정량의 분산을 견준다. Remark 17.21 은 오차의 공분산행렬이 단위행렬의 상수배가 아닐 때 변환한 모형에서 분산이 가장 작은 추정량을 얻는다고 적고, 대각행렬이면 무게를 준 최소제곱이라고 적는다. 반례 '분산이 같지 않은 관측'이 이 경우이다. Remark 17.10 의 끝과 Exercise 17.3 은 편향을 허락하면 능형추정량의 평균제곱오차가 더 작을 수 있음을 다루고, 확인 질문 '편향을 허락하면 평균제곱오차가 더 작을 수 있나요?'가 이와 같은 물음이다."
  - ref: ding-linear-model-and-extensions
    loc: "4.4절 (p.29–30); 4.5절, 연습문제 4.3 (p.31)"
    checked: original
    note: "p.29 의 정리 뒤의 설명은 공분산행렬의 차가 양의 준정부호이면 모든 일차결합의 분산이 견주어진다고 적는다. (3)의 (i)과 (ii)의 관계이다. 같은 쪽은 편향이 있는 추정량이 더 나을 수 있다고 적는다. p.30 의 끝은 무게를 준 최소제곱추정량이 선형 불편추정량임을 보인다. 연습문제 4.3 은 평균만 있는 모형에서 분산이 가장 작은 선형 불편추정량을 구하게 한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
선형모형 $(Y, A, \beta, \sigma)$, 공분산행렬 $\operatorname{Cov}_\theta$, 추정가능, 최소제곱추정량 $\hat{\beta}$, 추정가능한 $c$에 대한 벡터 $w_c$는 [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 것이다. 통계모형, $\Theta$, $\mathcal{X}$, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$는 [[statistical-model|통계모형과 통계량]]의 것이고, 불편추정량은 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다. $\mathbb{R}^n$과 $\mathbb{R}^d$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. 양의 준정부호는 [[positive-definite-matrix|양의 정부호 행렬]]의 것이다.

$n$, $d$는 자연수이고, $A$는 $n \times d$ 행렬이며, $(Y, A, \beta, \sigma)$는 통계모형 $(p_\theta)$ 위의 선형모형이다. 통계모형은 이산형이어도 연속형이어도 되고, 선형모형의 정의에 있는 평균과 공분산의 조건 말고는 $Y$의 분포에 관해 아무것도 가정하지 않는다. $\beta$의 값에 관해서는 다음을 가정한다. $\Theta$의 원소 $\theta_1, \dots, \theta_k$가 있어 $\beta(\theta_1), \dots, \beta(\theta_k)$가 $\mathbb{R}^d$를 [[linear-combination-and-span|생성]]한다. $\beta(\Theta) = \mathbb{R}^d$이면 이 가정은 성립한다.

**선형추정량.** $b \in \mathbb{R}^n$에 대하여 $\langle b, Y \rangle = b_1Y_1 + \cdots + b_nY_n$ 꼴의 추정량을 **선형추정량**(linear estimator)이라 하고, $b$를 그 **무게**라 한다. 상수항은 두지 않는다. $c \in \mathbb{R}^d$에 대하여 $\theta$에서의 값이 $\langle c, \beta(\theta) \rangle$인 함수를 $\langle c, \beta \rangle$로 쓴다.

다음이 성립한다. $b \in \mathbb{R}^n$이고 $c \in \mathbb{R}^d$이며 $\theta$는 $\Theta$의 임의의 원소이다.

1. (선형 불편추정량) $\langle b, Y \rangle$가 $\langle c, \beta \rangle$의 불편추정량인 것은 정확히 $A^Tb = c$일 때이다. 따라서 $\langle c, \beta \rangle$의 불편추정량인 선형추정량이 있는 것은 정확히 $c$가 추정가능할 때이다.
2. (분산이 가장 작은 것) $c$가 추정가능하고 $\langle b, Y \rangle$가 $\langle c, \beta \rangle$의 불편추정량이면
   $$
   \begin{aligned}
   &\operatorname{Var}_\theta(\langle b, Y \rangle) \\
   &\quad = \operatorname{Var}_\theta(\langle w_c, Y \rangle) \\
   &\qquad + \sigma(\theta)^2\lVert b - w_c \rVert^2
   \end{aligned}
   $$
   이다. 따라서 $\langle w_c, Y \rangle$는 $\langle c, \beta \rangle$의 불편추정량인 선형추정량 가운데 모든 $\theta$에서 분산이 가장 작다. $\sigma(\theta) > 0$이면 $\theta$에서 두 분산이 같은 것은 정확히 $b = w_c$일 때이다. $\sigma(\theta) = 0$이면 두 분산은 모두 $0$이다.
3. (계수가 가득할 때) $\operatorname{rank} A = d$라 하자.
   - (i) 모든 $c$에서 $\langle c, \hat{\beta} \rangle$는 $\langle c, \beta \rangle$의 불편추정량인 선형추정량 가운데 모든 $\theta$에서 분산이 가장 작다.
   - (ii) $B$가 $d \times n$ 행렬이라 하자. 모든 $j$에서 $BY$의 $j$번째 성분이 $\beta_j$의 불편추정량인 것은 정확히 $BA = I_d$일 때이다. 이때 $B_0 = (A^TA)^{-1}A^T$, $D = B - B_0$으로 두면
     $$
     \begin{aligned}
     &\operatorname{Cov}_\theta(BY) \\
     &\quad = \operatorname{Cov}_\theta(\hat{\beta}) \\
     &\qquad + \sigma(\theta)^2DD^T
     \end{aligned}
     $$
     이다. 두 공분산행렬의 차 $\sigma(\theta)^2DD^T$는 대칭이고 양의 준정부호이다.

분산이 가장 작은 선형 불편추정량을 줄여서 BLUE(best linear unbiased estimator)라 하기도 한다.
:::

:::english
Linear models $(Y, A, \beta, \sigma)$, the covariance matrix $\operatorname{Cov}_\theta$, estimability, the least squares estimator $\hat{\beta}$ and the vector $w_c$ for an estimable $c$ are those of the entry on linear models and the least squares estimator. Statistical models, $\Theta$, $\mathcal{X}$, $\mathbb{E}_\theta$ and $\operatorname{Var}_\theta$ are those of the entry on statistical models, and unbiased estimators are those of the entry on bias and mean squared error. We give $\mathbb{R}^n$ and $\mathbb{R}^d$ the standard inner product and its norm. Positive semidefinite is meant as in the entry on positive definite matrices.

Here $n$, $d$ are natural numbers, $A$ is an $n \times d$ matrix, and $(Y, A, \beta, \sigma)$ is a linear model on a statistical model $(p_\theta)$. The statistical model may be of discrete or of continuous type, and nothing is assumed about the distribution of $Y$ beyond the conditions on the mean and the covariance in the definition of a linear model. About the values of $\beta$ we assume the following. There are elements $\theta_1, \dots, \theta_k$ of $\Theta$ such that $\beta(\theta_1), \dots, \beta(\theta_k)$ span $\mathbb{R}^d$. This holds if $\beta(\Theta) = \mathbb{R}^d$.

**Linear estimators.** For $b \in \mathbb{R}^n$, an estimator of the form $\langle b, Y \rangle = b_1Y_1 + \cdots + b_nY_n$ is called a **linear estimator**, and $b$ is called its **weight**. No constant term is allowed. For $c \in \mathbb{R}^d$ we write $\langle c, \beta \rangle$ for the function whose value at $\theta$ is $\langle c, \beta(\theta) \rangle$.

The following hold. Here $b \in \mathbb{R}^n$, $c \in \mathbb{R}^d$, and $\theta$ is an arbitrary element of $\Theta$.

1. (Linear unbiased estimators) $\langle b, Y \rangle$ is an unbiased estimator of $\langle c, \beta \rangle$ exactly when $A^Tb = c$. Hence there is a linear estimator that is unbiased for $\langle c, \beta \rangle$ exactly when $c$ is estimable.
2. (The one with the smallest variance) If $c$ is estimable and $\langle b, Y \rangle$ is an unbiased estimator of $\langle c, \beta \rangle$, then
   $$
   \begin{aligned}
   &\operatorname{Var}_\theta(\langle b, Y \rangle) \\
   &\quad = \operatorname{Var}_\theta(\langle w_c, Y \rangle) \\
   &\qquad + \sigma(\theta)^2\lVert b - w_c \rVert^2.
   \end{aligned}
   $$
   Hence $\langle w_c, Y \rangle$ has, at every $\theta$, the smallest variance among the linear estimators that are unbiased for $\langle c, \beta \rangle$. If $\sigma(\theta) > 0$, the two variances at $\theta$ are equal exactly when $b = w_c$. If $\sigma(\theta) = 0$, both variances are $0$.
3. (Full rank) Let $\operatorname{rank} A = d$.
   - (i) For every $c$, $\langle c, \hat{\beta} \rangle$ has, at every $\theta$, the smallest variance among the linear estimators that are unbiased for $\langle c, \beta \rangle$.
   - (ii) Let $B$ be a $d \times n$ matrix. The $j$th component of $BY$ is an unbiased estimator of $\beta_j$ for every $j$ exactly when $BA = I_d$. In this case, with $B_0 = (A^TA)^{-1}A^T$ and $D = B - B_0$,
     $$
     \begin{aligned}
     &\operatorname{Cov}_\theta(BY) \\
     &\quad = \operatorname{Cov}_\theta(\hat{\beta}) \\
     &\qquad + \sigma(\theta)^2DD^T.
     \end{aligned}
     $$
     The difference $\sigma(\theta)^2DD^T$ of the two covariance matrices is symmetric and positive semidefinite.

The linear unbiased estimator with the smallest variance is also called the BLUE (best linear unbiased estimator).
:::

## 직관

여러 사람이 같은 물건의 값을 어림해 주었고, 그 말들을 섞어 값 하나를 정해야 한다고 합시다. 누구의 말을 얼마나 무겁게 들을지가 무게 $b$입니다. 평균해서 맞는 값이 나오게 하려면 무게가 $A^Tb = c$라는 조건을 지켜야 합니다. 이 조건을 지키는 무게는 보통 여럿이고, 그 전체는 한 점을 지나 $\operatorname{Col} A$와 수직으로 뻗은 평평한 집합입니다.

모든 관측의 흔들림이 같은 크기이고 서로 상관없으므로, 섞은 값의 분산은 무게의 길이의 제곱에 비례합니다. 그러니 조건을 지키는 무게 가운데 원점에서 가장 가까운 것을 고르면 됩니다. 원점에서 그 평평한 집합에 내린 수선의 발이 $\operatorname{Col} A$에 있는 무게 $w_c$입니다. 다른 무게로 옮겨 가면 옮긴 거리의 제곱만큼 분산이 늡니다. 이것이 (2)의 등식이고, 직각삼각형의 피타고라스 정리입니다.

정리가 말하지 않는 것도 있습니다. 무게를 곱해 더하는 꼴만 견주었으므로, 최댓값이나 가운데 값처럼 다른 방법으로 만든 추정량과는 견주지 않았습니다. 또 치우치지 않는 것끼리만 견주었습니다.

## 증명

:::idea
두 불편추정량의 무게의 차 $b - w_c$는 $A^T$를 곱하면 $0$이 됩니다. 곧 $\operatorname{Col} A$와 직교합니다. $w_c$는 $\operatorname{Col} A$에 있으므로 $b = w_c + (b - w_c)$는 직교하는 두 벡터의 합이고, 길이의 제곱이 갈라집니다.
:::

:::hint[힌트 1]
$\langle b, Y \rangle$의 기댓값을 $\langle A^Tb, \beta(\theta) \rangle$로 고쳐 써 보세요. 이것이 모든 $\theta$에서 $\langle c, \beta(\theta) \rangle$와 같으면 $A^Tb - c$는 어떤 벡터들과 직교하나요?
:::

:::hint[힌트 2]
$A^T(b - w_c) = 0$이면 $\langle b - w_c, w_c \rangle$는 얼마인가요?
:::

:::proof
**1의 증명.** [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 (3)과 [[standard-inner-product|ℝⁿ 의 표준내적]]의 (4)에 의해
$$
\begin{aligned}
\mathbb{E}_\theta(\langle b, Y \rangle) &= \langle b, A\beta(\theta) \rangle \\
&= \langle A^Tb, \beta(\theta) \rangle
\end{aligned}
$$
이다. 따라서 $\langle b, Y \rangle$가 $\langle c, \beta \rangle$의 불편추정량인 것은 정확히 모든 $\theta$에서 $\langle A^Tb - c, \beta(\theta) \rangle = 0$일 때이다. $A^Tb = c$이면 이것이 성립한다. 거꾸로 이것이 성립하면 $A^Tb - c$는 $\mathbb{R}^d$를 생성하는 $\beta(\theta_1), \dots, \beta(\theta_k)$와 모두 내적이 $0$이므로 [[inner-product-space|내적과 내적공간]]의 (5)에 의해 $0$이다. $A^Tb = c$인 $b$가 있는 것은 정확히 $c \in \operatorname{Col} A^T$일 때이고, 이것이 추정가능의 정의이다.

**2의 증명.** $v = b - w_c$라 하자. (1)과 $w_c$의 정의에 의해 $A^Tv = c - c = 0$이므로 [[kernel-of-transpose-product|AᵀA 의 핵과 가역성]]의 (5)에 의해 $v$는 $\operatorname{Col} A$와 직교한다. $w_c \in \operatorname{Col} A$이므로 $\langle w_c, v \rangle = 0$이고, [[orthogonal-vectors|직교]]의 (5)에 의해
$$
\lVert b \rVert^2 = \lVert w_c \rVert^2 + \lVert v \rVert^2
$$
이다. 선형모형과 최소제곱추정량의 (3)에 의해 $\langle b, Y \rangle$와 $\langle w_c, Y \rangle$의 분산은 $\sigma(\theta)^2\lVert b \rVert^2$과 $\sigma(\theta)^2\lVert w_c \rVert^2$이다. 위의 등식에 $\sigma(\theta)^2$을 곱하면 결론의 등식이다. $\langle w_c, Y \rangle$ 자신이 불편추정량이라는 것은 같은 항목의 (6)이다. $\sigma(\theta) > 0$이면 두 분산이 같은 것은 정확히 $\lVert v \rVert = 0$, 곧 $b = w_c$일 때이다.

**3의 증명.** (i): 선형모형과 최소제곱추정량의 (6)에 의해 모든 $c$가 추정가능하고 $\langle w_c, Y \rangle = \langle c, \hat{\beta} \rangle$이다. (2)를 쓴다.

(ii): $B$의 $j$번째 행을 $\mathbb{R}^n$의 원소로 본 것을 $b_j$, $\mathbb{R}^d$의 표준기저의 $j$번째 벡터를 $u_j$라 하자. $BY$의 $j$번째 성분은 $\langle b_j, Y \rangle$이고 $\beta_j(\theta) = \langle u_j, \beta(\theta) \rangle$이므로, (1)에 의해 앞의 것이 모든 $j$에서 불편추정량인 것은 정확히 모든 $j$에서 $A^Tb_j = u_j$일 때이다. $A^Tb_j$는 $A^TB^T$의 $j$번째 열이므로 이것은 $A^TB^T = I_d$와 같고, 전치하면 $BA = I_d$이다.

$BA = I_d$라 하자. $B_0A = I_d$이므로 $DA = 0$이고, $(A^TA)^{-1}$을 $G$로 쓰면
$$
B_0D^T = GA^TD^T = G(DA)^T = 0
$$
이다([[transpose|전치행렬]]의 (4)와 [[matrix-product-properties|행렬 곱의 성질]]의 (1)). 전치하면 $DB_0^T = 0$이다. 따라서
$$
\begin{aligned}
BB^T &= (B_0 + D)(B_0 + D)^T \\
&= B_0B_0^T + DD^T
\end{aligned}
$$
이다. 선형모형과 최소제곱추정량의 (1)에 의해 $BY$와 $\hat{\beta} = B_0Y$의 공분산행렬은 $\sigma(\theta)^2BB^T$와 $\sigma(\theta)^2B_0B_0^T$이므로 등식을 얻는다. $DD^T$는 대칭이고([[self-adjoint-map|자기수반사상과 대칭행렬]]의 (6)), 모든 $x \in \mathbb{R}^d$에서 $\langle DD^Tx, x \rangle = \lVert D^Tx \rVert^2 \ge 0$이므로 양의 준정부호이다.
:::

## 예시와 반례

:::example[두 물건을 세 번 달기]
무게를 모르는 물건 둘을 저울에 답니다. 첫째만, 둘째만, 둘을 함께 달아 $Y_1$, $Y_2$, $Y_3$을 얻고, 저울의 오차는 평균이 $0$이고 분산이 $\sigma^2$이며 서로 상관없다고 합시다.
$$
A = \begin{pmatrix} 1 & 0 \\ 0 & 1 \\ 1 & 1 \end{pmatrix}
$$
이고
$$
(A^TA)^{-1} = \frac13\begin{pmatrix} 2 & -1 \\ -1 & 2 \end{pmatrix}
$$
이고, 첫째 물건의 무게의 최소제곱추정량은 $\hat{\beta}_1 = \tfrac13(2Y_1 - Y_2 + Y_3)$입니다. 그 분산은 $\tfrac23\sigma^2$입니다.

$Y_1$도 불편추정량이고 분산은 $\sigma^2$입니다. 무게의 차 $(1, 0, 0) - \tfrac13(2, -1, 1) = \tfrac13(1, 1, -1)$의 길이의 제곱이 $1/3$이어서 $1 = 2/3 + 1/3$과 맞습니다. $Y_3 - Y_2$도 불편추정량이고, 무게의 차 $\tfrac13(-2, -2, 2)$의 길이의 제곱이 $4/3$이므로 분산은 $\tfrac23\sigma^2 + \tfrac43\sigma^2 = 2\sigma^2$입니다. 둘째 물건만 단 결과도 첫째 물건의 무게를 아는 데 쓸모가 있습니다.
:::

:::counterexample[선형이 아닌 더 좋은 추정량]
$\Theta = \mathbb{Z}$이고 관측 셋이 저마다 동전을 던져 $\theta$에 $1$을 더하거나 뺀 값이라 합시다. $\mathcal{X} = \mathbb{Z}^3$이고, 모든 $i$에서 $|y_i - \theta| = 1$인 여덟 점에 확률 $1/8$을 줍니다. $\beta(\theta) = \theta$, $\sigma(\theta) = 1$이고 설계행렬의 열이 $(1, 1, 1)$인 선형모형입니다. 선형 불편추정량 가운데 분산이 가장 작은 것은 $\overline{Y}$이고 그 분산은 $1/3$입니다.

이제 $W = \tfrac12(\max_i Y_i + \min_i Y_i)$를 봅시다. 세 동전이 모두 같게 나오면 $W$는 $\theta + 1$이나 $\theta - 1$이고, 저마다 확률이 $1/8$입니다. 그렇지 않으면 $W = \theta$입니다. 따라서 $W$는 불편추정량이고 분산은 $1/4$입니다. $1/3$보다 작습니다. 정리와 어긋나지 않습니다. $W$는 $Y$의 일차결합이 아니기 때문입니다.
:::

:::counterexample[분산이 같지 않은 관측]
상관없는 두 관측의 기댓값이 모두 $\beta$이고 분산이 $1$과 $4$라 합시다. 분산이 같다는 가정이 깨졌으므로 선형모형이 아닙니다. 설계행렬의 열을 $(1, 1)$로 두고 최소제곱을 하면 $\overline{Y}$이고 그 분산은 $(1 + 4)/4 = 5/4$입니다. $Y_1$만 써도 불편추정량이고 분산은 $1$입니다. $\tfrac15(4Y_1 + Y_2)$의 분산은 $(16 + 4)/25 = 4/5$로 더 작습니다. 정확한 관측을 더 무겁게 들어야 합니다.
:::

## 확인 질문

:::check[β 의 값에 관한 가정을 빼면 (1)의 어느 쪽이 깨지나요?]
불편추정량이면 $A^Tb = c$라는 쪽입니다. 모든 $\theta$에서 $\beta(\theta) = 0$이면 모든 선형추정량이 $\langle c, \beta \rangle = 0$의 불편추정량이고, $b = 0$으로 두면 분산이 $0$입니다. 견줄 대상이 늘어나서 $w_c$가 가장 좋지 않게 됩니다. $A^Tb = c$이면 불편추정량이라는 쪽은 그대로입니다.
:::

:::check[편향을 허락하면 평균제곱오차가 더 작을 수 있나요?]
있습니다. $\langle w_c, Y \rangle$의 분산을 $v$, $a = \langle c, \beta(\theta) \rangle$라 하고 $v > 0$이라 합시다. [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (2)의 (i)에 의해 $a^2/(a^2 + v)$를 곱한 것은 $\theta$에서 평균제곱오차가 $a^2v/(a^2 + v)$이고, 이것은 $v$보다 작습니다. 다만 곱하는 수가 $\theta$에 따라 다르므로 그대로는 추정량이 아닙니다.
:::

:::check[A 의 열이 일차종속이면 정리는 쓸모가 없나요?]
그렇지 않습니다. (1)과 (2)는 계수에 관해 아무것도 가정하지 않습니다. 추정가능한 $c$에서는 분산이 가장 작은 선형 불편추정량이 그대로 있고, 추정가능하지 않은 $c$에서는 선형 불편추정량이 하나도 없습니다.
:::
