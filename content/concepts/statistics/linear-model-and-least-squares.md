---
title: 선형모형과 최소제곱추정량
title_en: Linear Models and the Least Squares Estimator
aliases: [선형모형, 선형 모형, 설계행렬, 적합값, 잔차제곱합, 최소제곱추정량, 추정가능, 단순회귀, linear model, design matrix, fitted value, residual sum of squares, least squares estimator, estimable, simple linear regression]
kind: theorem
field: statistics
msc: ["62J05"]
level: undergrad
summary: 관측의 평균벡터가 설계행렬의 열공간에 있고 관측끼리 상관없으며 분산이 모두 같다는 모형을 선형모형으로 정의한다. 관측을 열공간에 직교사영한 적합값과 잔차, 최소제곱추정량의 평균과 공분산행렬을 셈하고, 잔차제곱합을 관측의 수에서 계수를 뺀 수로 나누면 분산의 불편추정량이 됨을 증명한다. 계수가 가득하지 않은 설계행렬에서 추정할 수 있는 양을 정하고, 단순회귀의 식을 얻는다.
requires: [statistical-model, estimator-bias-and-mean-squared-error, linearity-of-expectation, variance, covariance-and-correlation, sample-variance, expectation-with-respect-to-a-density, independence-and-samples-with-densities, integral-on-an-open-set, matrix, transpose, trace, trace-of-product, rank-of-a-matrix, linear-independence, standard-inner-product, norm-in-inner-product-space, orthogonal-projection, properties-of-orthogonal-projection, orthogonal-complement, kernel-of-transpose-product, least-squares-solution]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "17.1절, Definition 17.1 (p.139); 17.2절, Theorem 17.6 과 Theorem 17.7 과 그 증명 (p.140), Remark 17.8 (p.141); 17.5절, Example 17.22 (p.144)"
    checked: original
    note: "출처의 설계행렬은 X 이고 계수가 가득하다고 둔다. Theorem 17.6 이 (2)의, Theorem 17.7 이 (4)와 (5)의 계수가 가득한 경우이다. 잔차제곱합의 기댓값을 대각합으로 셈하는 방법도 출처의 것이다. 이 항목은 계수를 r 로 두고 (3), (5), (6)을 적었다. Example 17.22 가 (7)의 단순회귀이다."
  - ref: ding-linear-model-and-extensions
    loc: "4.1절, Assumption 4.1 (p.25); 4.2절, Theorem 4.1 (p.26), Lemma 4.1 (p.26), Theorem 4.2 (p.27); 4.3절, Theorem 4.3 (p.28); 4.5절, 연습문제 4.2 (p.31)"
    checked: original
    note: "Assumption 4.1 은 설계행렬의 열이 일차독립이고 오차의 평균이 0, 공분산행렬이 단위행렬의 상수배라고 둔다. Theorem 4.1, 4.2, 4.3 이 최소제곱추정량의 평균과 공분산행렬, 적합값과 잔차의 평균과 공분산행렬, 분산의 불편추정량이다. 연습문제 4.2 는 단순회귀의 기울기의 분산을 묻는다."
  - ref: guney-theory-of-statistics
    loc: "17.1절 Definition 17.2, 17.3 (p.139); 17.9절 Exercise 17.1, 17.2 (p.148, 풀이 p.232)"
    checked: original
    note: "Definition 17.2 와 17.3 이 최소제곱추정량, 잔차, 사영행렬이다. Remark 17.8 은 열이 1 하나뿐인 경우가 표본평균과 표본분산이라고 적고, (7)의 (i)이 이것이다. Exercise 17.1 은 단순회귀의 두 추정량의 공분산을 구하고 언제 상관없는지를 묻는다. (7)의 (ii)와 확인 질문 '단순회귀에서 t 의 평균을 빼고 다시 맞추면 무엇이 달라지나요?'가 이것이다. Exercise 17.2 는 사영행렬의 대각합과 잔차의 분산을 다루고, (3), (5)와 같은 식을 쓴다."
  - ref: ding-linear-model-and-extensions
    loc: "4.2절 (p.28); 4.5절, 연습문제 4.3 (p.31), 4.4 (p.31–32)"
    checked: original
    note: "p.28 의 첫머리는 관측과 오차가 서로 상관없어도 적합값끼리, 잔차끼리는 상관있다고 적고 그 공분산을 준다. 확인 질문 '오차가 서로 상관없으면 잔차도 서로 상관없나요?'가 이와 같은 내용이다. 연습문제 4.3 은 평균만 있는 모형을, 연습문제 4.4 는 잔차의 이차식으로 된 분산의 다른 불편추정량을 다룬다."
  - ref: statproofbook
    loc: "P/mlr-ols (Ordinary least squares for multiple linear regression); P/slr-ols (Ordinary least squares for simple linear regression); P/slr-olsdist (Distribution of parameter estimates for simple linear regression); P/slr-meancent (Effects of mean-centering on parameter estimates for simple linear regression); P/slr-olscorr (Parameter estimates for simple linear regression are uncorrelated after mean-centering)"
    checked: original
    note: "P/mlr-ols 는 잔차가 설계행렬의 열과 직교한다는 것에서 최소제곱추정량의 식을 얻고, (2)와 같은 방법이다. P/slr-ols 와 P/slr-olsdist 는 (7)의 (ii)의 추정량과 공분산행렬이며, 오차에 정규분포를 가정한다. P/slr-meancent 와 P/slr-olscorr 는 확인 질문 '단순회귀에서 t 의 평균을 빼고 다시 맞추면 무엇이 달라지나요?'의 답인 두 사실, 곧 기울기의 추정량은 그대로이고 두 추정량이 상관없게 된다는 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
통계모형 $(p_\theta)$, 이산형, 연속형, 모수 집합 $\Theta$, 표본공간 $\mathcal{X}$, 통계량, $\mathbb{E}_\theta$, $\operatorname{Var}_\theta$는 [[statistical-model|통계모형과 통계량]]의 것이고, 추정량과 불편추정량은 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 것이다. 공분산 $\operatorname{Cov}_\theta(W, W')$은 이산형에서 [[covariance-and-correlation|공분산과 상관계수]]의 것이고 연속형에서 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 것이다. $\mathbb{R}^n$에는 [[standard-inner-product|표준내적]]과 그 [[norm-in-inner-product-space|노름]]을 준다. 행렬 $A$의 열공간 $\operatorname{Col} A$와 계수 $\operatorname{rank} A$는 [[rank-of-a-matrix|행렬의 계수]]의 것이고, 직교사영 $\operatorname{proj}_E$는 [[orthogonal-projection|직교사영]]의 것이며, 그 행렬 $[\operatorname{proj}_E]$는 [[properties-of-orthogonal-projection|직교사영의 성질과 행렬]]의 것이다. $\operatorname{tr}$은 [[trace|대각합]]이고 $A^T$는 [[transpose|전치행렬]]이다. $n$, $d$, $m$, $q$는 자연수이고, $A$는 $n \times d$ [[matrix|행렬]]이며, $r = \operatorname{rank} A$, $P = [\operatorname{proj}_{\operatorname{Col} A}]$로 쓴다. $r$는 $0$이어도 되고 $d$보다 작아도 된다.

**평균벡터와 공분산행렬.** $\theta \in \Theta$이고 $W = (W_1, \dots, W_q) : \mathcal{X} \to \mathbb{R}^q$는 모든 성분이 $\theta$에서 분산을 가지는 통계량이라 하자. 연속형에서는 성분이 [[integral-on-an-open-set|상자마다 적분가능]]한 것만 다룬다. $j$번째 성분이 $\mathbb{E}_\theta(W_j)$인 $\mathbb{R}^q$의 원소를 $W$의 **평균벡터**(mean vector) $\mathbb{E}_\theta(W)$라 하고, $(j, k)$ 성분이 $\operatorname{Cov}_\theta(W_j, W_k)$인 $q \times q$ 행렬을 $W$의 **공분산행렬**(covariance matrix) $\operatorname{Cov}_\theta(W)$라 한다.

**선형모형.** $Y : \mathcal{X} \to \mathbb{R}^n$이 위와 같은 통계량이고 $\beta : \Theta \to \mathbb{R}^d$, $\sigma : \Theta \to [0, \infty)$가 함수라 하자. 모든 $\theta \in \Theta$에서
$$
\begin{aligned}
\mathbb{E}_\theta(Y) &= A\beta(\theta), \\
\operatorname{Cov}_\theta(Y) &= \sigma(\theta)^2 I_n
\end{aligned}
$$
일 때 $(Y, A, \beta, \sigma)$를 $(p_\theta)$ 위의 **선형모형**(linear model)이라 하고 $A$를 **설계행렬**(design matrix)이라 한다. 둘째 조건은 $Y_1, \dots, Y_n$이 쌍마다 상관없고 분산이 모두 $\sigma(\theta)^2$이라는 뜻이다. 통계모형은 이산형이어도 연속형이어도 되고, 평균과 공분산 말고는 분포에 관해 아무것도 가정하지 않는다. $Y - A\beta(\theta)$를 **오차**라 한다. 오차는 $\theta$를 써서 정하므로 통계량이 아니다.

**적합값, 잔차, 최소제곱추정량.** $x \in \mathcal{X}$에서의 값이 차례로
$$
\begin{aligned}
\hat{Y}(x) &= \operatorname{proj}_{\operatorname{Col} A} Y(x), \\
e(x) &= Y(x) - \hat{Y}(x), \\
\mathrm{RSS}(x) &= \lVert e(x) \rVert^2
\end{aligned}
$$
인 통계량을 **적합값**(fitted values) $\hat{Y}$, **잔차**(residuals) $e$, **잔차제곱합**(residual sum of squares) $\mathrm{RSS}$라 한다. $r = d$일 때만 $\hat{\beta} = (A^TA)^{-1}A^TY$로 두고 **최소제곱추정량**(least squares estimator)이라 한다. $r < n$일 때만 $s^2 = \mathrm{RSS}/(n - r)$로 둔다.

**추정가능.** $c \in \mathbb{R}^d$가 ($A$에 관해) **추정가능**(estimable)한 것은 정확히 $c \in \operatorname{Col} A^T$일 때이다.

다음이 성립한다. (3)–(5)와 (7)에서 $(Y, A, \beta, \sigma)$는 선형모형이고, $\theta$는 $\Theta$의 임의의 원소이다.

1. (일차변환) $W : \mathcal{X} \to \mathbb{R}^q$의 모든 성분이 $\theta$에서 분산을 가지고, $B$가 $m \times q$ 행렬이고 $a \in \mathbb{R}^m$이면 $BW + a$의 모든 성분도 분산을 가지며
   $$
   \begin{aligned}
   &\mathbb{E}_\theta(BW + a) = B\,\mathbb{E}_\theta(W) + a, \\
   &\operatorname{Cov}_\theta(BW + a) \\
   &\quad = B\operatorname{Cov}_\theta(W)B^T
   \end{aligned}
   $$
   이다. $b, b' \in \mathbb{R}^q$이면 $\langle b, W \rangle$와 $\langle b', W \rangle$의 공분산은 $\langle \operatorname{Cov}_\theta(W)b, b' \rangle$이다. 또
   $$
   \begin{aligned}
   &\mathbb{E}_\theta(\lVert W \rVert^2) \\
   &\quad = \operatorname{tr}(\operatorname{Cov}_\theta(W)) + \lVert \mathbb{E}_\theta(W) \rVert^2
   \end{aligned}
   $$
   이다.
2. (최소제곱) $\hat{Y} = PY$, $e = (I_n - P)Y$이고 $A^Te = 0$이다. $\mathcal{X}$의 모든 점에서
   $$
   \mathrm{RSS} = \min_{b \in \mathbb{R}^d} \lVert Y - Ab \rVert^2
   $$
   이고, 최솟값에 이르는 $b$는 정확히 $Ab = \hat{Y}$인 $b$이다. $r = d$이면 그런 $b$는 $\hat{\beta}$ 하나뿐이다. $\hat{Y}$, $e$, $\hat{\beta}$의 성분과 $\mathrm{RSS}$, $s^2$은 추정량이다.
3. (적합값과 잔차) $r$가 무엇이든
   $$
   \begin{aligned}
   \mathbb{E}_\theta(\hat{Y}) &= A\beta(\theta), \\
   \operatorname{Cov}_\theta(\hat{Y}) &= \sigma(\theta)^2P, \\
   \mathbb{E}_\theta(e) &= 0, \\
   \operatorname{Cov}_\theta(e) &= \sigma(\theta)^2(I_n - P)
   \end{aligned}
   $$
   이고, 모든 $i$, $j$에서 $\hat{Y}_i$와 $e_j$는 상관없다. $b, b' \in \mathbb{R}^n$이면 $\langle b, Y \rangle$의 기댓값은 $\langle b, A\beta(\theta) \rangle$이고, $\langle b, Y \rangle$와 $\langle b', Y \rangle$의 공분산은 $\sigma(\theta)^2\langle b, b' \rangle$이다.
4. (최소제곱추정량) $r = d$이면
   $$
   \begin{aligned}
   \mathbb{E}_\theta(\hat{\beta}) &= \beta(\theta), \\
   \operatorname{Cov}_\theta(\hat{\beta}) &= \sigma(\theta)^2(A^TA)^{-1}
   \end{aligned}
   $$
   이다. 곧 $\hat{\beta}_j$는 $\beta_j$의 불편추정량이다.
5. (분산의 추정) $\mathbb{R}^n$의 모든 부분공간 $E$에서 $\operatorname{tr}[\operatorname{proj}_E] = \dim E$이다. 따라서
   $$
   \mathbb{E}_\theta(\mathrm{RSS}) = (n - r)\,\sigma(\theta)^2
   $$
   이고, $r < n$이면 $s^2$은 $\sigma^2$의 불편추정량이다. $r = n$이면 $\mathcal{X}$의 모든 점에서 $\mathrm{RSS} = 0$이다.
6. (추정가능한 양) $c \in \mathbb{R}^d$에 대하여 다음 셋은 서로 같다.
   - (가) $c$는 추정가능하다.
   - (나) $Ab = Ab'$인 모든 $b, b' \in \mathbb{R}^d$에서 $\langle c, b \rangle = \langle c, b' \rangle$이다.
   - (다) $A^Tw = c$인 $w \in \operatorname{Col} A$가 있다.

   이때 (다)의 $w$는 하나뿐이다. 이것을 $w_c$로 쓴다. $\mathcal{X}$의 모든 점에서, $\lVert Y - Ab \rVert$를 가장 작게 하는 모든 $b$에 대하여 $\langle c, b \rangle = \langle w_c, Y \rangle$이다. $(Y, A, \beta, \sigma)$가 선형모형이면 $\langle w_c, Y \rangle$는 $\langle c, \beta(\theta) \rangle$의 불편추정량이고 그 분산은 $\sigma(\theta)^2\lVert w_c \rVert^2$이다. $r = d$이면 모든 $c$가 추정가능하고 $w_c = A(A^TA)^{-1}c$, $\langle w_c, Y \rangle = \langle c, \hat{\beta} \rangle$, $\lVert w_c \rVert^2 = \langle (A^TA)^{-1}c, c \rangle$이다.
7. (평균만 있는 모형과 단순회귀) $\mathbf{1} = (1, \dots, 1) \in \mathbb{R}^n$이고 $\overline{Y} = \tfrac1n(Y_1 + \cdots + Y_n)$이라 하자.
   - (i) $d = 1$이고 $A$의 열이 $\mathbf{1}$이면 $\hat{\beta} = \overline{Y}$, $\mathrm{RSS} = \sum_{i=1}^{n}(Y_i - \overline{Y})^2$이고, $\overline{Y}$의 분산은 $\sigma(\theta)^2/n$이다. $n \ge 2$이면 $s^2 = \tfrac{1}{n-1}\sum_{i=1}^{n}(Y_i - \overline{Y})^2$이다.
   - (ii) $d = 2$이고 $A$의 두 열이 차례로 $\mathbf{1}$과 $t = (t_1, \dots, t_n)$이라 하고, $\bar{t} = \tfrac1n\sum_{i=1}^{n} t_i$, $S_t = \sum_{i=1}^{n}(t_i - \bar{t})^2$으로 두자. $r = 2$인 것은 정확히 $t_1, \dots, t_n$이 모두 같지는 않을 때이고, 이때 $S_t > 0$이며
     $$
     \begin{aligned}
     \hat{\beta}_2 &= \frac{1}{S_t}\sum_{i=1}^{n}(t_i - \bar{t})\,Y_i, \\
     \hat{\beta}_1 &= \overline{Y} - \bar{t}\,\hat{\beta}_2
     \end{aligned}
     $$
     이다. 공분산행렬의 성분은
     $$
     \begin{aligned}
     &\operatorname{Var}_\theta(\hat{\beta}_2) = \frac{\sigma(\theta)^2}{S_t}, \\
     &\operatorname{Var}_\theta(\hat{\beta}_1) \\
     &\quad = \sigma(\theta)^2\Bigl(\frac1n + \frac{\bar{t}^2}{S_t}\Bigr), \\
     &\operatorname{Cov}_\theta(\hat{\beta}_1, \hat{\beta}_2) \\
     &\quad = -\frac{\sigma(\theta)^2\,\bar{t}}{S_t}
     \end{aligned}
     $$
     이다.
:::

:::english
Statistical models $(p_\theta)$, discrete type, continuous type, the parameter space $\Theta$, the sample space $\mathcal{X}$, statistics, $\mathbb{E}_\theta$ and $\operatorname{Var}_\theta$ are those of the entry on statistical models, and estimators and unbiased estimators are those of the entry on bias and mean squared error. The covariance $\operatorname{Cov}_\theta(W, W')$ is that of the entry on covariance for discrete type and that of the entry on expectation with respect to a density for continuous type. We give $\mathbb{R}^n$ the standard inner product and its norm. The column space $\operatorname{Col} A$ and the rank $\operatorname{rank} A$ of a matrix $A$ are those of the entry on rank, the orthogonal projection $\operatorname{proj}_E$ is that of the entry on orthogonal projection, and its matrix $[\operatorname{proj}_E]$ is that of the entry on its properties and matrix. $\operatorname{tr}$ is the trace and $A^T$ is the transpose. Here $n$, $d$, $m$, $q$ are natural numbers, $A$ is an $n \times d$ matrix, and we write $r = \operatorname{rank} A$ and $P = [\operatorname{proj}_{\operatorname{Col} A}]$. The rank $r$ may be $0$ and may be smaller than $d$.

**Mean vector and covariance matrix.** Let $\theta \in \Theta$ and let $W = (W_1, \dots, W_q) : \mathcal{X} \to \mathbb{R}^q$ be a statistic all of whose components have a variance at $\theta$. For continuous type we consider only components that are integrable on every box. The element of $\mathbb{R}^q$ whose $j$th component is $\mathbb{E}_\theta(W_j)$ is the **mean vector** $\mathbb{E}_\theta(W)$ of $W$, and the $q \times q$ matrix whose $(j, k)$ entry is $\operatorname{Cov}_\theta(W_j, W_k)$ is the **covariance matrix** $\operatorname{Cov}_\theta(W)$ of $W$.

**Linear models.** Let $Y : \mathcal{X} \to \mathbb{R}^n$ be a statistic as above and let $\beta : \Theta \to \mathbb{R}^d$ and $\sigma : \Theta \to [0, \infty)$ be functions. If for every $\theta \in \Theta$
$$
\begin{aligned}
\mathbb{E}_\theta(Y) &= A\beta(\theta), \\
\operatorname{Cov}_\theta(Y) &= \sigma(\theta)^2 I_n,
\end{aligned}
$$
then $(Y, A, \beta, \sigma)$ is called a **linear model** on $(p_\theta)$, and $A$ is called the **design matrix**. The second condition means that $Y_1, \dots, Y_n$ are pairwise uncorrelated and all have variance $\sigma(\theta)^2$. The statistical model may be of discrete or of continuous type, and nothing is assumed about the distribution beyond the mean and the covariance. We call $Y - A\beta(\theta)$ the **error**. The error is defined by means of $\theta$, so it is not a statistic.

**Fitted values, residuals, the least squares estimator.** The statistics whose values at $x \in \mathcal{X}$ are, in turn,
$$
\begin{aligned}
\hat{Y}(x) &= \operatorname{proj}_{\operatorname{Col} A} Y(x), \\
e(x) &= Y(x) - \hat{Y}(x), \\
\mathrm{RSS}(x) &= \lVert e(x) \rVert^2
\end{aligned}
$$
are called the **fitted values** $\hat{Y}$, the **residuals** $e$ and the **residual sum of squares** $\mathrm{RSS}$. Only when $r = d$ do we put $\hat{\beta} = (A^TA)^{-1}A^TY$, called the **least squares estimator**. Only when $r < n$ do we put $s^2 = \mathrm{RSS}/(n - r)$.

**Estimability.** A vector $c \in \mathbb{R}^d$ is **estimable** (with respect to $A$) exactly when $c \in \operatorname{Col} A^T$.

The following hold. In (3)–(5) and (7), $(Y, A, \beta, \sigma)$ is a linear model and $\theta$ is an arbitrary element of $\Theta$.

1. (Linear transformations) If all components of $W : \mathcal{X} \to \mathbb{R}^q$ have a variance at $\theta$, $B$ is an $m \times q$ matrix and $a \in \mathbb{R}^m$, then all components of $BW + a$ also have a variance and
   $$
   \begin{aligned}
   &\mathbb{E}_\theta(BW + a) = B\,\mathbb{E}_\theta(W) + a, \\
   &\operatorname{Cov}_\theta(BW + a) \\
   &\quad = B\operatorname{Cov}_\theta(W)B^T.
   \end{aligned}
   $$
   If $b, b' \in \mathbb{R}^q$, the covariance of $\langle b, W \rangle$ and $\langle b', W \rangle$ is $\langle \operatorname{Cov}_\theta(W)b, b' \rangle$. Moreover
   $$
   \begin{aligned}
   &\mathbb{E}_\theta(\lVert W \rVert^2) \\
   &\quad = \operatorname{tr}(\operatorname{Cov}_\theta(W)) + \lVert \mathbb{E}_\theta(W) \rVert^2.
   \end{aligned}
   $$
2. (Least squares) We have $\hat{Y} = PY$, $e = (I_n - P)Y$ and $A^Te = 0$. At every point of $\mathcal{X}$
   $$
   \mathrm{RSS} = \min_{b \in \mathbb{R}^d} \lVert Y - Ab \rVert^2,
   $$
   and the $b$ attaining the minimum are exactly those with $Ab = \hat{Y}$. If $r = d$, the only such $b$ is $\hat{\beta}$. The components of $\hat{Y}$, $e$, $\hat{\beta}$, and $\mathrm{RSS}$, $s^2$ are estimators.
3. (Fitted values and residuals) Whatever $r$ is,
   $$
   \begin{aligned}
   \mathbb{E}_\theta(\hat{Y}) &= A\beta(\theta), \\
   \operatorname{Cov}_\theta(\hat{Y}) &= \sigma(\theta)^2P, \\
   \mathbb{E}_\theta(e) &= 0, \\
   \operatorname{Cov}_\theta(e) &= \sigma(\theta)^2(I_n - P),
   \end{aligned}
   $$
   and $\hat{Y}_i$ and $e_j$ are uncorrelated for all $i$, $j$. If $b, b' \in \mathbb{R}^n$, the expectation of $\langle b, Y \rangle$ is $\langle b, A\beta(\theta) \rangle$, and the covariance of $\langle b, Y \rangle$ and $\langle b', Y \rangle$ is $\sigma(\theta)^2\langle b, b' \rangle$.
4. (The least squares estimator) If $r = d$, then
   $$
   \begin{aligned}
   \mathbb{E}_\theta(\hat{\beta}) &= \beta(\theta), \\
   \operatorname{Cov}_\theta(\hat{\beta}) &= \sigma(\theta)^2(A^TA)^{-1}.
   \end{aligned}
   $$
   That is, $\hat{\beta}_j$ is an unbiased estimator of $\beta_j$.
5. (Estimating the variance) For every subspace $E$ of $\mathbb{R}^n$ we have $\operatorname{tr}[\operatorname{proj}_E] = \dim E$. Hence
   $$
   \mathbb{E}_\theta(\mathrm{RSS}) = (n - r)\,\sigma(\theta)^2,
   $$
   and if $r < n$, then $s^2$ is an unbiased estimator of $\sigma^2$. If $r = n$, then $\mathrm{RSS} = 0$ at every point of $\mathcal{X}$.
6. (Estimable quantities) For $c \in \mathbb{R}^d$ the following three are equivalent.
   - (a) $c$ is estimable.
   - (b) For all $b, b' \in \mathbb{R}^d$ with $Ab = Ab'$ we have $\langle c, b \rangle = \langle c, b' \rangle$.
   - (c) There is $w \in \operatorname{Col} A$ with $A^Tw = c$.

   In this case the $w$ in (c) is unique. We write it as $w_c$. At every point of $\mathcal{X}$, every $b$ that minimizes $\lVert Y - Ab \rVert$ satisfies $\langle c, b \rangle = \langle w_c, Y \rangle$. If $(Y, A, \beta, \sigma)$ is a linear model, $\langle w_c, Y \rangle$ is an unbiased estimator of $\langle c, \beta(\theta) \rangle$ and its variance is $\sigma(\theta)^2\lVert w_c \rVert^2$. If $r = d$, every $c$ is estimable, and $w_c = A(A^TA)^{-1}c$, $\langle w_c, Y \rangle = \langle c, \hat{\beta} \rangle$, $\lVert w_c \rVert^2 = \langle (A^TA)^{-1}c, c \rangle$.
7. (The model with only a mean, and simple regression) Let $\mathbf{1} = (1, \dots, 1) \in \mathbb{R}^n$ and $\overline{Y} = \tfrac1n(Y_1 + \cdots + Y_n)$.
   - (i) If $d = 1$ and the column of $A$ is $\mathbf{1}$, then $\hat{\beta} = \overline{Y}$ and $\mathrm{RSS} = \sum_{i=1}^{n}(Y_i - \overline{Y})^2$, and the variance of $\overline{Y}$ is $\sigma(\theta)^2/n$. If $n \ge 2$, then $s^2 = \tfrac{1}{n-1}\sum_{i=1}^{n}(Y_i - \overline{Y})^2$.
   - (ii) Let $d = 2$, let the two columns of $A$ be $\mathbf{1}$ and $t = (t_1, \dots, t_n)$ in this order, and put $\bar{t} = \tfrac1n\sum_{i=1}^{n} t_i$ and $S_t = \sum_{i=1}^{n}(t_i - \bar{t})^2$. We have $r = 2$ exactly when $t_1, \dots, t_n$ are not all equal, and then $S_t > 0$ and
     $$
     \begin{aligned}
     \hat{\beta}_2 &= \frac{1}{S_t}\sum_{i=1}^{n}(t_i - \bar{t})\,Y_i, \\
     \hat{\beta}_1 &= \overline{Y} - \bar{t}\,\hat{\beta}_2.
     \end{aligned}
     $$
     The entries of the covariance matrix are
     $$
     \begin{aligned}
     &\operatorname{Var}_\theta(\hat{\beta}_2) = \frac{\sigma(\theta)^2}{S_t}, \\
     &\operatorname{Var}_\theta(\hat{\beta}_1) \\
     &\quad = \sigma(\theta)^2\Bigl(\frac1n + \frac{\bar{t}^2}{S_t}\Bigr), \\
     &\operatorname{Cov}_\theta(\hat{\beta}_1, \hat{\beta}_2) \\
     &\quad = -\frac{\sigma(\theta)^2\,\bar{t}}{S_t}.
     \end{aligned}
     $$
:::

## 직관

방바닥 위 어딘가에 전등이 놓여 있어야 하는데, 손이 떨려서 바닥에서 조금 뜬 곳을 짚었다고 합시다. 바닥의 어느 점을 뜻했는지 알아맞히려면 짚은 곳에서 바닥으로 수직으로 내린 발을 고르는 것이 자연스럽습니다. 짚은 곳이 관측 $Y$, 바닥이 설계행렬의 열공간, 수직으로 내린 발이 적합값 $\hat{Y}$, 바닥에서 뜬 높이의 제곱이 $\mathrm{RSS}$입니다.

모형은 참인 평균이 바닥 위에 있다고만 말합니다. 바닥 위의 어느 점인지는 $\beta(\theta)$가 정하는데 우리는 그것을 모릅니다. 떨림은 어느 방향으로나 크기가 같습니다. 이것이 공분산행렬이 $\sigma(\theta)^2I_n$이라는 가정입니다.

떨림이 $n$개의 방향으로 고르게 나뉘므로, 바닥과 수직인 $n - r$개의 방향에는 떨림의 제곱이 평균해서 $(n - r)\sigma(\theta)^2$만큼 들어갑니다. 참인 평균은 바닥 위에 있어서 이 방향에는 아무것도 보태지 않습니다. 그래서 높이의 제곱을 $n - r$로 나누면 $\sigma(\theta)^2$을 치우침 없이 어림합니다. $n$으로 나누면 바닥 방향으로 사라진 몫을 세지 않은 셈이 되어 작게 어림합니다.

설계행렬의 열이 일차종속이면 바닥의 한 점을 나타내는 $b$가 여럿입니다. 이때도 바닥 위의 점은 알 수 있지만 $b$ 자체는 알 수 없습니다. 바닥 위의 점만 보고 값을 알 수 있는 $\langle c, b \rangle$가 추정가능한 양입니다.

## 증명

:::idea
평균과 공분산에 관한 모든 말은 일차변환의 식 (1) 하나에서 나옵니다. $\hat{Y}$, $e$, $\hat{\beta}$가 모두 $Y$에 행렬을 곱한 것이기 때문입니다. 남는 것은 직교사영의 행렬 $P$가 $P^T = P$, $PP = P$, $PA = A$를 만족한다는 선형대수입니다.
:::

:::hint[힌트 1]
$\langle b, W \rangle$와 $\langle b', W \rangle$의 공분산을 $W$의 성분의 공분산으로 펼쳐 보세요.
:::

:::hint[힌트 2]
$\operatorname{proj}_E$의 행렬을 정규직교 열을 세워 만든 행렬 $U$로 $UU^T$라 쓰면 대각합은 얼마인가요?
:::

:::hint[힌트 3]
(6)에서 $T_A$의 핵과 직교하는 벡터 전체는 어떤 공간인가요?
:::

:::proof
**1의 증명.** $W_1, \dots, W_q$의 일차결합과 상수의 합은 분산을 가진다. 이산형에서는 [[covariance-and-correlation|공분산과 상관계수]]의 (1)의 (ii)를, 연속형에서는 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (5)의 (i)을 항의 수만큼 되풀이하면 된다. 연속형에서 일차결합이 상자마다 적분가능하다는 것은 [[integral-on-an-open-set|열린집합 위의 적분]]의 (2)의 (iv)이다. $B$의 $(j, k)$ 성분을 $b_{j,k}$라 하면 $BW + a$의 $j$번째 성분은 $\sum_{k=1}^{q} b_{j,k}W_k + a_j$이다. 이산형에서는 [[linearity-of-expectation|기댓값의 선형성]]의 (2)와 (5)의 (ii)에 의해, 연속형에서는 밀도에 관한 기댓값과 분산의 (1)의 (iii)에 의해 그 기댓값은 $\sum_{k=1}^{q} b_{j,k}\mathbb{E}_\theta(W_k) + a_j$이다. 이것이 첫째 식이다.

공분산은 두 자리에서 모두 일차이고 상수를 더해도 바뀌지 않는다(이산형에서 공분산과 상관계수의 (3)의 (i)과 (ii), 연속형에서 밀도에 관한 기댓값과 분산의 (5)의 (ii)를 되풀이한다). 따라서 $BW + a$의 $j$번째 성분과 $k$번째 성분의 공분산은
$$
\sum_{l=1}^{q}\sum_{l'=1}^{q} b_{j,l}\operatorname{Cov}_\theta(W_l, W_{l'})\,b_{k,l'}
$$
이고, 이것은 $B\operatorname{Cov}_\theta(W)B^T$의 $(j, k)$ 성분이다. 같은 계산을 $\langle b, W \rangle = \sum_l b_lW_l$과 $\langle b', W \rangle = \sum_{l'} b'_{l'}W_{l'}$에 하면
$$
\sum_{l=1}^{q}\sum_{l'=1}^{q} b_l\operatorname{Cov}_\theta(W_l, W_{l'})\,b'_{l'}
$$
이고, 공분산행렬이 대칭이므로 이것은 $\langle \operatorname{Cov}_\theta(W)b, b' \rangle$이다. 끝으로 $\mathbb{E}_\theta(W_j^2) = \operatorname{Var}_\theta(W_j) + \mathbb{E}_\theta(W_j)^2$이다(이산형에서 [[variance|분산]]의 (2), 연속형에서 밀도에 관한 기댓값과 분산의 (3)의 (i)). $j$에 관해 더하면 마지막 식이다.

**2의 증명.** $P$의 정의에 의해 $\hat{Y} = PY$이고 $e = Y - PY$이다. $x \in \mathcal{X}$를 잡고 $y = Y(x)$라 하자. $\operatorname{proj}_{\operatorname{Col} A}$의 정의에 의해 $e(x)$는 $\operatorname{Col} A$와 직교하므로 [[kernel-of-transpose-product|AᵀA 의 핵과 가역성]]의 (5)에 의해 $A^Te(x) = 0$이다. $\{Ab : b \in \mathbb{R}^d\} = \operatorname{Col} A$이므로, [[least-squares-solution|최소제곱 해와 정규방정식]]의 (2)와 (1)에 의해 $\lVert y - Ab \rVert$의 최솟값은 $\lVert e(x) \rVert$이고, 거기에 이르는 $b$는 정확히 $Ab = \hat{Y}(x)$인 $b$이다. $r = d$이면 [[rank-of-a-matrix|행렬의 계수]]의 (2)에 의해 $A$의 열이 [[linear-independence|일차독립]]이고, 최소제곱 해와 정규방정식의 (4)에 의해 $A^TA$는 가역이며 그런 $b$는 $\hat{\beta}(x)$ 하나뿐이다. $\hat{Y}$, $e$, $\hat{\beta}$의 성분은 $Y$의 성분의 일차결합이고 $\mathrm{RSS}$와 $s^2$은 거기에서 곱과 합으로 만든 것이므로, 연속형에서도 열린집합 위의 적분의 (2)의 (iv)에 의해 상자마다 적분가능하다. 모두 $\theta$를 쓰지 않으므로 추정량이다.

**3의 증명.** $\mu = A\beta(\theta)$로 두자. $\mu \in \operatorname{Col} A$이므로 $P\mu = \mu$이다. (1)에 의해 $\mathbb{E}_\theta(\hat{Y}) = P\mu = \mu$, $\mathbb{E}_\theta(e) = \mu - P\mu = 0$이다. [[properties-of-orthogonal-projection|직교사영의 성질과 행렬]]의 (5)에 의해 $P^T = P$이고 $PP = P$이므로
$$
\begin{aligned}
\operatorname{Cov}_\theta(\hat{Y}) &= P\bigl(\sigma(\theta)^2I_n\bigr)P^T \\
&= \sigma(\theta)^2P
\end{aligned}
$$
이다. $(I_n - P)(I_n - P) = I_n - 2P + PP = I_n - P$이고 $I_n - P$의 전치행렬은 자신이므로 $e$의 공분산행렬도 같은 계산으로 얻는다. $\operatorname{Cov}_\theta(Y)b = \sigma(\theta)^2b$이므로 (1)에 의해 $\langle b, Y \rangle$와 $\langle b', Y \rangle$의 공분산은 $\sigma(\theta)^2\langle b, b' \rangle$이다. 표준기저의 $i$번째 벡터를 $u$, $j$번째 벡터를 $u'$이라 하면, 직교사영의 성질과 행렬의 (2)에 의해 $\hat{Y}_i = \langle Pu, Y \rangle$이고 $e_j = \langle u' - Pu', Y \rangle$이다. $Pu \in \operatorname{Col} A$이고 $u' - Pu'$은 $\operatorname{Col} A$와 직교하므로 두 통계량의 공분산은 $0$이다.

**4의 증명.** $B_0 = (A^TA)^{-1}A^T$로 두면 $\hat{\beta} = B_0Y$이고 $B_0A = I_d$이다. (1)에 의해 $\mathbb{E}_\theta(\hat{\beta}) = B_0A\beta(\theta) = \beta(\theta)$이다. $A^TA$는 대칭이고, $(A^TA)^{-1}$도 대칭이다. $(A^TA)^{-1}A^TA = I_d$의 두 변을 전치하면 $A^TA\bigl((A^TA)^{-1}\bigr)^T = I_d$이고, 왼쪽에 $(A^TA)^{-1}$을 곱하면 $\bigl((A^TA)^{-1}\bigr)^T = (A^TA)^{-1}$이기 때문이다. 따라서
$$
\begin{aligned}
B_0B_0^T &= (A^TA)^{-1}A^TA(A^TA)^{-1} \\
&= (A^TA)^{-1}
\end{aligned}
$$
이고, (1)에 의해 $\operatorname{Cov}_\theta(\hat{\beta}) = \sigma(\theta)^2B_0B_0^T$이다.

**5의 증명.** $k = \dim E$라 하자. $k = 0$이면 $[\operatorname{proj}_E]$는 영행렬이고 대각합은 $0$이다. $k \ge 1$이면 직교사영의 성질과 행렬의 (4)에 의해 $U^TU = I_k$이고 $[\operatorname{proj}_E] = UU^T$인 $n \times k$ 행렬 $U$가 있다. [[trace-of-product|곱의 대각합]]의 (1)과 [[trace|대각합]]의 (4)에 의해 $\operatorname{tr}(UU^T) = \operatorname{tr}(U^TU) = k$이다.

$\operatorname{tr}(I_n - P) = n - r$이고 $\mathbb{E}_\theta(e) = 0$이므로 (3)과 (1)의 마지막 식에 의해 $\mathbb{E}_\theta(\mathrm{RSS}) = \sigma(\theta)^2(n - r)$이다. $r < n$이면 $n - r$로 나눈다. $r = n$이면 $\operatorname{Col} A$는 $\mathbb{R}^n$의 $n$차원 부분공간이므로 $\mathbb{R}^n$이고, $P = I_n$, $e = 0$이다.

**6의 증명.** (가)이면 (다)이다. $c = A^Tb$인 $b \in \mathbb{R}^n$을 잡고 $w = Pb$로 두면 $w \in \operatorname{Col} A$이다. $b - Pb$는 $\operatorname{Col} A$와 직교하므로 AᵀA 의 핵과 가역성의 (5)에 의해 $A^T(b - Pb) = 0$이고, $A^Tw = A^Tb = c$이다.

(다)이면 (나)이다. [[standard-inner-product|ℝⁿ 의 표준내적]]의 (4)에 의해 $\langle c, b \rangle = \langle A^Tw, b \rangle = \langle w, Ab \rangle$이다. 오른쪽은 $Ab$에만 따른다.

(나)이면 (가)이다. $Av = 0$이면 $Av = A0$이므로 (나)에 의해 $\langle c, v \rangle = 0$이다. 곧 $c \in (\operatorname{Ker} T_A)^\perp$이다. AᵀA 의 핵과 가역성의 (5)를 $A^T$에 쓰면 $\operatorname{Ker} T_A = (\operatorname{Col} A^T)^\perp$이고, [[orthogonal-complement|직교 여공간]]의 (5)에 의해 $(\operatorname{Ker} T_A)^\perp = \operatorname{Col} A^T$이다.

$w, w' \in \operatorname{Col} A$이고 $A^Tw = A^Tw'$이면 $w - w'$은 $\operatorname{Col} A$에 속하면서 $\operatorname{Col} A$와 직교하므로 직교 여공간의 (2)에 의해 $0$이다. 따라서 $w_c$는 하나뿐이다.

$b$가 $\lVert Y - Ab \rVert$를 가장 작게 하면 (2)에 의해 $Ab = PY$이고, $Pw_c = w_c$이므로
$$
\begin{aligned}
\langle c, b \rangle &= \langle w_c, Ab \rangle = \langle w_c, PY \rangle \\
&= \langle Pw_c, Y \rangle = \langle w_c, Y \rangle
\end{aligned}
$$
이다. 선형모형에서는 (3)에 의해 $\langle w_c, Y \rangle$의 기댓값이 $\langle w_c, A\beta(\theta) \rangle = \langle c, \beta(\theta) \rangle$이고 분산이 $\sigma(\theta)^2\lVert w_c \rVert^2$이다.

$r = d$라 하자. $w = A(A^TA)^{-1}c$는 $\operatorname{Col} A$에 속하고 $A^Tw = c$이므로 $c$는 추정가능하고 $w_c = w$이다. $\hat{\beta}$는 (2)의 $b$이므로 $\langle w_c, Y \rangle = \langle c, \hat{\beta} \rangle$이고, $\lVert w_c \rVert^2 = \langle A(A^TA)^{-1}c, w_c \rangle = \langle (A^TA)^{-1}c, A^Tw_c \rangle = \langle (A^TA)^{-1}c, c \rangle$이다.

**7의 증명.** (i): $\mathbf{1} \ne 0$이므로 $r = 1 = d$이고, $A^TA$의 하나뿐인 성분은 $n$, $A^TY$의 하나뿐인 성분은 $\sum_i Y_i$이다. 따라서 $\hat{\beta} = \overline{Y}$이고 $\hat{Y} = \overline{Y}\,\mathbf{1}$이다. 분산은 (4)이다.

(ii): $t_1, \dots, t_n$이 모두 같으면 $t$는 $\mathbf{1}$의 배수이고 두 열은 일차종속이다. 거꾸로 두 열이 일차종속이면 $\mathbf{1} \ne 0$이므로 $t$는 $\mathbf{1}$의 배수이고 $t_i$는 모두 같다. $t_i$가 모두 같지는 않으면 $t_i \ne \bar{t}$인 $i$가 있으므로 $S_t > 0$이다. 이때
$$
\begin{aligned}
w &= \frac{1}{S_t}(t - \bar{t}\,\mathbf{1}), \\
w' &= \frac1n\mathbf{1} - \bar{t}\,w
\end{aligned}
$$
로 두면 둘 다 $\operatorname{Col} A$에 속한다. $\langle \mathbf{1}, t - \bar{t}\,\mathbf{1} \rangle = \sum_i t_i - n\bar{t} = 0$이므로 $\langle \mathbf{1}, w \rangle = 0$이고, $\langle t, w \rangle = \langle t - \bar{t}\,\mathbf{1}, w \rangle = 1$이다. 이로부터 $\langle \mathbf{1}, w' \rangle = 1$, $\langle t, w' \rangle = \bar{t} - \bar{t} = 0$이다. 곧 $A^Tw = (0, 1)$, $A^Tw' = (1, 0)$이고, (6)에 의해 $\hat{\beta}_2 = \langle w, Y \rangle$, $\hat{\beta}_1 = \langle w', Y \rangle$이다. 이것이 두 식이다. $\lVert w \rVert^2 = 1/S_t$이고 $\langle \mathbf{1}, w \rangle = 0$이므로 $\lVert w' \rVert^2 = 1/n + \bar{t}^2/S_t$, $\langle w', w \rangle = -\bar{t}/S_t$이다. (3)에 넣으면 분산과 공분산이다.
:::

## 예시와 반례

:::example[같은 분포의 표본]
통계모형 $(p_\theta)$의 추정량 $h$가 모든 $\theta$에서 분산 $v(\theta)$를 가지면, 크기 $n$인 표본의 모형에서 $Y_i = h \circ X_i$로 둔 $Y$는 설계행렬의 열이 $\mathbf{1}$ 하나인 선형모형입니다. $\beta(\theta)$는 $h$의 기댓값이고 $\sigma(\theta) = \sqrt{v(\theta)}$입니다. 독립인 관측은 상관없기 때문입니다(이산형에서 [[covariance-and-correlation|공분산과 상관계수]]의 (4), 연속형에서 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (4)의 (ii)). 이때 $r = 1$이고, (7)의 (i)의 $s^2$은 [[sample-variance|표본분산]]의 식입니다. $n - 1$로 나누는 까닭은 $n - r$로 나누는 까닭의 한 경우입니다.
:::

:::example[동전으로 만든 오차]
이산형 선형모형을 하나 만들어 봅시다. $A$의 성분이 모두 정수이고 $\Theta = \mathbb{Z}^d$, $\mathcal{X} = \mathbb{Z}^n$이라 하고, 모든 $i$에서 $|y_i - (A\theta)_i| = 1$인 $2^n$개의 $y$에 $p_\theta(y) = 2^{-n}$을, 나머지 $y$에 $0$을 줍니다. 관측마다 동전을 던져 참값에 $1$을 더하거나 뺀 것입니다. $Y(y) = y$로 두면 $\beta(\theta) = \theta$, $\sigma(\theta) = 1$인 선형모형입니다. 정규분포와 닮은 데가 없지만 (2)–(6)이 모두 성립합니다.
:::

:::example[다섯 점에 직선 맞추기]
$t = (0, 1, 3, 4, 7)$에서 $Y = (1, 2, 2, 5, 6)$을 얻었다고 합시다. $\bar{t} = 3$, $S_t = 30$, $\overline{Y} = 16/5$이고 $\sum_i (t_i - 3)Y_i = -3 - 4 + 0 + 5 + 24 = 22$이므로
$$
\begin{aligned}
\hat{\beta}_2 &= \tfrac{22}{30} = \tfrac{11}{15}, \\
\hat{\beta}_1 &= \tfrac{16}{5} - 3 \cdot \tfrac{11}{15} = 1
\end{aligned}
$$
입니다. 잔차는 $\tfrac{1}{15}(0, 4, -18, 16, -2)$입니다. 합이 $0$이고 $t$와의 내적도 $\tfrac{1}{15}(4 - 54 + 64 - 14) = 0$이어서 $A^Te = 0$과 맞습니다. $\mathrm{RSS} = 600/225 = 8/3$이고 $s^2 = (8/3)/3 = 8/9$입니다.
:::

:::example[열이 일차종속인 설계]
세 관측 가운데 앞의 둘은 첫째 집단, 마지막은 둘째 집단에서 얻었고, 평균을 공통 부분 $\beta_1$과 집단의 효과 $\beta_2$, $\beta_3$의 합으로 적으면
$$
A = \begin{pmatrix} 1 & 1 & 0 \\ 1 & 1 & 0 \\ 1 & 0 & 1 \end{pmatrix}
$$
입니다. 첫 열이 나머지 두 열의 합이므로 계수는 $2$입니다. $A(1, -1, -1) = 0$이므로 $(1, -1, -1)$과 직교하지 않는 $c$는 (6)의 (나)를 만족하지 않습니다. $\beta_2$만 뽑는 $c = (0, 1, 0)$이 그렇습니다. 두 효과의 차를 뽑는 $c = (0, 1, -1)$은 $w = (1/2, 1/2, -1)$에서 $A^Tw = c$이므로 추정가능하고, $w \in \operatorname{Col} A$이므로 추정량은 $\tfrac12(Y_1 + Y_2) - Y_3$입니다.
:::

:::counterexample[한 번 잰 값을 두 번 적기]
상관없다는 가정을 빼 봅시다. 평균이 $\beta$이고 분산이 $1$인 관측 하나를 $Y_1$과 $Y_2$에 똑같이 적으면 $\mathbb{E}_\theta(Y) = \beta\,\mathbf{1}$이고 두 분산도 같지만, $\operatorname{Cov}_\theta(Y_1, Y_2) = 1$입니다. $\overline{Y} = Y_1$의 분산은 $1/2$이 아니라 $1$이고, $\mathrm{RSS} = 0$이므로 $s^2 = 0$입니다. $s^2$의 기댓값은 분산 $1$과 다릅니다.
:::

## 확인 질문

:::check[오차가 서로 상관없으면 잔차도 서로 상관없나요?]
그렇지 않습니다. $\operatorname{Cov}_\theta(e) = \sigma(\theta)^2(I_n - P)$이고 $P$는 대각행렬이 아닐 수 있습니다. $n = 2$이고 설계행렬의 열이 $\mathbf{1}$이면 $e_1 = (Y_1 - Y_2)/2 = -e_2$입니다.
:::

:::check[단순회귀에서 t 의 평균을 빼고 다시 맞추면 무엇이 달라지나요?]
$t_i$를 $t_i - \bar{t}$로 바꾸면 기울기의 추정량과 $S_t$는 그대로이고 새 평균이 $0$이 됩니다. (7)의 (ii)에 의해 절편의 추정량은 $\overline{Y}$가 되고 기울기의 추정량과 상관없습니다. 두 열이 직교하게 된 것입니다.
:::

:::check[r = n 이면 왜 s² 을 정하지 않나요?]
열공간이 $\mathbb{R}^n$ 전체여서 어떤 $Y$도 오차 없이 맞춥니다. $\mathrm{RSS}$가 언제나 $0$이고 나눌 수 $n - r$도 $0$입니다. 흩어짐을 잴 방향이 남아 있지 않은 것입니다. 점 두 개에 직선을 맞출 때가 그렇습니다.
:::
