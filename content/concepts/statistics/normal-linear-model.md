---
title: 정규 선형모형
title_en: Normal Linear Model
aliases: [정규선형모형, 정규 선형 모형, 정규오차 선형모형, normal linear model, Gaussian linear model]
kind: theorem
field: statistics
msc: ["62J05", "62E15"]
level: undergrad
summary: 관측이 밀도의 뜻으로 독립이고 분산이 같은 정규분포를 따르는 선형모형을 정의하고, 설계행렬의 열공간에 맞춘 좌표를 쓰면 적합값과 잔차제곱합이 갈라짐을 보인다. 잔차제곱합을 분산으로 나눈 것이 카이제곱분포를 따르고 최소제곱추정량과 독립이며, 추정가능한 양을 표준화한 비가 t분포를 따름을 증명한다. 자유도는 관측의 수에서 설계행렬의 계수를 뺀 수이다. 설계행렬의 계수가 가득하면 최소제곱추정량이 최대우도추정값이기도 함을 보인다.
requires: [statistical-model, linear-model-and-least-squares, integral-on-an-open-set, probability-density-on-an-open-set, expectation-with-respect-to-a-density, density-of-a-statistic, independence-and-samples-with-densities, independent-random-variables, gamma-and-beta-densities, normal-distribution, chi-squared-distribution, student-t-and-f-distributions, continuously-differentiable-map, invertible-linear-maps, orthonormal-list, orthonormal-basis, orthonormal-basis-exists, orthogonal-matrix, maximum-likelihood-estimator, natural-logarithm, laws-of-logarithm]
proof: full
sources:
  - ref: guney-theory-of-statistics
    loc: "17.3절, Lemma 17.11 과 Theorem 17.12 와 그 증명 (p.141), Remark 17.13 (p.142)"
    checked: original
    note: "Theorem 17.12 는 계수가 가득한 설계행렬에서 최소제곱추정량의 정규분포, 잔차제곱합의 카이제곱분포, 둘의 독립, t분포를 함께 적는다. 출처의 증명은 멱등행렬의 이차형식(Lemma 17.11)과 공분산이 0 인 정규벡터의 독립을 쓴다. 이 항목은 열공간에 맞춘 정규직교 기저의 좌표를 써서 증명하고, 계수를 r 로 둔다. Remark 17.13 은 열이 모두 1 인 하나뿐인 경우가 정규 표본의 정리임을 적는다. 첫 예가 이것이다. Theorem 17.12 의 1 은 최소제곱추정량과 잔차제곱합을 관측의 수로 나눈 것이 최대우도추정량임도 적고, 로그우도를 미분해 보인다. (5)가 이것이다. 이 항목은 로그의 부등식으로 보이고, 잔차제곱합이 0 인 자료에서는 최대우도추정값이 없음을 더해 적는다."
  - ref: ding-linear-model-and-extensions
    loc: "5.1절, Theorem 5.1 과 Theorem 5.2 (p.36); 5.2절, Theorem 5.3 (p.37); 5.5절, 연습문제 5.1 (p.47)"
    checked: original
    note: "정규분포를 가정한 선형모형에서 최소제곱추정량과 분산의 추정량의 결합분포와, 계수의 일차결합을 표준화한 비의 t분포를 적는다. (3)과 (4)의 계수가 가득한 경우이다. 연습문제 5.1 은 (5)의 두 추정량이 최대우도추정량임을 보이게 한다."
  - ref: guney-theory-of-statistics
    loc: "17.1절 Definition 17.1 (p.139); 17.3절 Corollary 17.14 (p.142); 17.5절 Example 17.22 (p.144)"
    checked: original
    note: "Definition 17.1 의 끝이 오차가 정규분포를 따르는 정규 선형모형을 정한다. Example 17.22 는 단순회귀의 기울기의 추정량과 분산을 구하고, 예시 '단순회귀의 기울기'가 같은 모형이다. Corollary 17.14 는 t분포로 평균의 신뢰구간과 새 관측의 예측구간을 만든다."
  - ref: statproofbook
    loc: "P/mlr-olsdist (Distributions of estimated parameters, fitted signal and residuals in multiple linear regression upon ordinary least squares); P/mlr-ind (Independence of estimated parameters and residuals in multiple linear regression); P/mlr-rssdist (Distribution of residual sum of squares in multiple linear regression with weighted least squares); P/mlr-t (t-test for multiple linear regression using contrast-based inference); P/mlr-mle (Maximum likelihood estimation for multiple linear regression)"
    checked: original
    note: "차례로 최소제곱추정량의 분포, 잔차와의 독립, 잔차제곱합의 카이제곱분포, 일차결합의 t분포, 최대우도추정량이다. (3), (4), (5)의 계수가 가득한 경우이고, P/mlr-olsdist 를 뺀 넷은 오차의 공분산행렬이 σ² V 인 모형에서 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
선형모형, 설계행렬, 적합값 $\hat{Y}$, 잔차 $e$, 잔차제곱합 $\mathrm{RSS}$, 최소제곱추정량 $\hat{\beta}$, $s^2$, 추정가능, $w_c$는 [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 것이고, 연속형 통계모형은 [[statistical-model|통계모형과 통계량]]의 것이다. 밀도의 뜻으로 독립은 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 것이고, 되돌림 조건은 [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 것이다. $N(\mu, \sigma^2)$를 따른다는 것과 $\varphi^{(n)}$은 [[normal-distribution|정규분포]]의 것이고, $\chi^2_k$와 $t_k$를 따른다는 것은 [[chi-squared-distribution|카이제곱분포]]와 [[student-t-and-f-distributions|t분포와 F분포]]의 것이다. 뺄 수 있는 집합은 [[integral-on-an-open-set|열린집합 위의 적분]]의 것이다. $\mathbb{R}^n$에는 표준내적을 준다. $n$, $d$는 자연수이고, $A$는 $n \times d$ 행렬이며, $r = \operatorname{rank} A$이다.

**정규 선형모형.** $(p_\theta)$가 연속형 통계모형이고 표본공간이 $\mathcal{X}$이며, $Y : \mathcal{X} \to \mathbb{R}^n$이 연속이고 되돌림 조건을 만족한다고 하자. $\beta : \Theta \to \mathbb{R}^d$와 $\sigma : \Theta \to (0, \infty)$는 함수이다. 모든 $\theta \in \Theta$에서 $Y_1, \dots, Y_n$이 $p_\theta$에 관해 밀도의 뜻으로 독립이고 $Y_i$가 $N\bigl((A\beta(\theta))_i, \sigma(\theta)^2\bigr)$를 따를 때 $(Y, A, \beta, \sigma)$를 $(p_\theta)$ 위의 **정규 선형모형**(normal linear model)이라 한다. $\sigma(\theta) = 0$은 허락하지 않는다. $\mathcal{X} = \mathbb{R}^n$이고 $Y$가 항등사상이면 연속이라는 조건과 되돌림 조건은 저절로 성립한다.

$\theta \in \Theta$에서 $x$를 $\sigma(\theta)^{-1}\bigl(Y(x) - A\beta(\theta)\bigr)$로 보내는 사상을 $Z_\theta : \mathcal{X} \to \mathbb{R}^n$으로 쓴다.

다음이 성립한다. (2)–(4)에서 $(Y, A, \beta, \sigma)$는 정규 선형모형이고 $\theta$는 $\Theta$의 임의의 원소이며, 분포와 독립은 모두 $p_\theta$에 관한 것이다.

1. (표준화) $(p_\theta)$가 연속형 통계모형이고 $Y : \mathcal{X} \to \mathbb{R}^n$이 연속이며 $\beta : \Theta \to \mathbb{R}^d$, $\sigma : \Theta \to (0, \infty)$라 하자. $(Y, A, \beta, \sigma)$가 정규 선형모형인 것은 정확히, 모든 $\theta \in \Theta$에서 $Z_\theta$가 $\varphi^{(n)}$을 밀도로 가지고 되돌림 조건을 만족할 때이다. 정규 선형모형은 선형모형이다.
2. (열공간에 맞춘 좌표) $u_1, \dots, u_n$이 $\mathbb{R}^n$의 [[orthonormal-basis|정규직교 기저]]이고 처음 $r$개가 $\operatorname{Col} A$를 생성한다고 하자. 그러면 $\langle Y, u_1 \rangle, \dots, \langle Y, u_n \rangle$은 밀도의 뜻으로 독립이고 $\langle Y, u_j \rangle$는 $N(\langle A\beta(\theta), u_j \rangle, \sigma(\theta)^2)$를 따른다. $j > r$이면 $\langle A\beta(\theta), u_j \rangle = 0$이다. 또 $c \in \mathbb{R}^d$가 추정가능하고 $c \ne 0$이면 $\langle w_c, Y \rangle$는
   $$
   N\bigl(\langle c, \beta(\theta) \rangle,\ \sigma(\theta)^2\lVert w_c \rVert^2\bigr)
   $$
   를 따른다.
3. (잔차제곱합) $r < n$이고 $N = \{x \in \mathcal{X} : \mathrm{RSS}(x) = 0\}$이라 하자. $N$은 $Y(x) \in \operatorname{Col} A$인 점 전체의 집합이고, $\mathcal{X}$에서 뺄 수 있는 집합이다. $\mathcal{X} - N$ 위에서 다음이 성립한다.
   - (i) $\mathrm{RSS}/\sigma(\theta)^2$은 $\chi^2_{n-r}$를 따른다.
   - (ii) $r \ge 1$이면 (2)의 처음 $r$개의 좌표를 묶은 $(\langle Y, u_1 \rangle, \dots, \langle Y, u_r \rangle)$와 $\mathrm{RSS}$는 밀도의 뜻으로 독립이다.
   - (iii) $r = d$이면 $\hat{\beta}$와 $\mathrm{RSS}$는 밀도의 뜻으로 독립이다.

   또 $\mathcal{X}$ 위에서 $\operatorname{Var}_\theta(s^2) = 2\sigma(\theta)^4/(n - r)$이다.
4. (표준화한 비) $r < n$이고 $c \in \mathbb{R}^d$가 추정가능하며 $c \ne 0$이라 하자. $s = \sqrt{s^2}$으로 두면 $\mathcal{X} - N$ 위에서
   $$
   T_{c,\theta} = \frac{\langle w_c, Y \rangle - \langle c, \beta(\theta) \rangle}{s\,\lVert w_c \rVert}
   $$
   는 $t_{n-r}$를 따른다. $r = d$이면
   $$
   T_{c,\theta} = \frac{\langle c, \hat{\beta} \rangle - \langle c, \beta(\theta) \rangle}{s\sqrt{\langle (A^TA)^{-1}c, c \rangle}}
   $$
   이다.
5. (최대우도추정) $r = d < n$이라 하자. $\Theta = \mathbb{R}^d \times (0, \infty)$, $\mathcal{X} = \mathbb{R}^n$이고, $\theta = (b, \tau)$에서 $p_\theta$가 $y$에서의 값이
   $$
   \prod_{i=1}^{n} \varphi_{(Ab)_i,\,\tau^2}(y_i)
   $$
   인 [[normal-distribution|정규밀도]]의 곱이라 하자. $Y$를 항등사상, $\beta(b, \tau) = b$, $\sigma(b, \tau) = \tau$로 두면 $(Y, A, \beta, \sigma)$는 정규 선형모형이다. $x \in \mathbb{R}^n$에서의 [[maximum-likelihood-estimator|최대우도추정값]]은, $\mathrm{RSS}(x) > 0$이면
   $$
   \Bigl(\hat{\beta}(x),\ \sqrt{\mathrm{RSS}(x)/n}\Bigr)
   $$
   하나뿐이고, $\mathrm{RSS}(x) = 0$이면 없다.

$r = n$이면 $\mathcal{X}$의 모든 점에서 $\mathrm{RSS} = 0$이고 (3)과 (4)에 해당하는 말은 없다.
:::

:::english
Linear models, the design matrix, the fitted values $\hat{Y}$, the residuals $e$, the residual sum of squares $\mathrm{RSS}$, the least squares estimator $\hat{\beta}$, $s^2$, estimability and $w_c$ are those of the entry on linear models and the least squares estimator, and statistical models of continuous type are those of the entry on statistical models. Independence with densities is that of the entry on independent statistics and samples with densities, and the pull-back condition is that of the entry on gamma and beta densities. Following $N(\mu, \sigma^2)$ and $\varphi^{(n)}$ are those of the entry on the normal distribution, and following $\chi^2_k$ and $t_k$ are those of the entries on the chi-squared distribution and on the t- and F-distributions. Negligible relatively closed subsets are those of the entry on the integral on an open set. We give $\mathbb{R}^n$ the standard inner product. Here $n$, $d$ are natural numbers, $A$ is an $n \times d$ matrix, and $r = \operatorname{rank} A$.

**Normal linear models.** Let $(p_\theta)$ be a statistical model of continuous type with sample space $\mathcal{X}$, and let $Y : \mathcal{X} \to \mathbb{R}^n$ be continuous and satisfy the pull-back condition. Let $\beta : \Theta \to \mathbb{R}^d$ and $\sigma : \Theta \to (0, \infty)$ be functions. If for every $\theta \in \Theta$ the components $Y_1, \dots, Y_n$ are independent with densities with respect to $p_\theta$ and $Y_i$ follows $N\bigl((A\beta(\theta))_i, \sigma(\theta)^2\bigr)$, then $(Y, A, \beta, \sigma)$ is called a **normal linear model** on $(p_\theta)$. We do not allow $\sigma(\theta) = 0$. If $\mathcal{X} = \mathbb{R}^n$ and $Y$ is the identity map, then continuity and the pull-back condition hold automatically.

For $\theta \in \Theta$ we write $Z_\theta : \mathcal{X} \to \mathbb{R}^n$ for the map sending $x$ to $\sigma(\theta)^{-1}\bigl(Y(x) - A\beta(\theta)\bigr)$.

The following hold. In (2)–(4), $(Y, A, \beta, \sigma)$ is a normal linear model, $\theta$ is an arbitrary element of $\Theta$, and all distributions and independence are with respect to $p_\theta$.

1. (Standardization) Let $(p_\theta)$ be a statistical model of continuous type, let $Y : \mathcal{X} \to \mathbb{R}^n$ be continuous, and let $\beta : \Theta \to \mathbb{R}^d$ and $\sigma : \Theta \to (0, \infty)$. Then $(Y, A, \beta, \sigma)$ is a normal linear model exactly when, for every $\theta \in \Theta$, $Z_\theta$ has density $\varphi^{(n)}$ and satisfies the pull-back condition. A normal linear model is a linear model.
2. (Coordinates fitted to the column space) Let $u_1, \dots, u_n$ be an orthonormal basis of $\mathbb{R}^n$ whose first $r$ vectors span $\operatorname{Col} A$. Then $\langle Y, u_1 \rangle, \dots, \langle Y, u_n \rangle$ are independent with densities, and $\langle Y, u_j \rangle$ follows $N(\langle A\beta(\theta), u_j \rangle, \sigma(\theta)^2)$. If $j > r$, then $\langle A\beta(\theta), u_j \rangle = 0$. Moreover, if $c \in \mathbb{R}^d$ is estimable and $c \ne 0$, then $\langle w_c, Y \rangle$ follows
   $$
   N\bigl(\langle c, \beta(\theta) \rangle,\ \sigma(\theta)^2\lVert w_c \rVert^2\bigr).
   $$
3. (The residual sum of squares) Let $r < n$ and $N = \{x \in \mathcal{X} : \mathrm{RSS}(x) = 0\}$. The set $N$ consists of all points with $Y(x) \in \operatorname{Col} A$, and it is a negligible relatively closed subset of $\mathcal{X}$. On $\mathcal{X} - N$ the following hold.
   - (i) $\mathrm{RSS}/\sigma(\theta)^2$ follows $\chi^2_{n-r}$.
   - (ii) If $r \ge 1$, the block $(\langle Y, u_1 \rangle, \dots, \langle Y, u_r \rangle)$ of the first $r$ coordinates in (2) and $\mathrm{RSS}$ are independent with densities.
   - (iii) If $r = d$, then $\hat{\beta}$ and $\mathrm{RSS}$ are independent with densities.

   Moreover, on $\mathcal{X}$ we have $\operatorname{Var}_\theta(s^2) = 2\sigma(\theta)^4/(n - r)$.
4. (The standardized ratio) Let $r < n$, and let $c \in \mathbb{R}^d$ be estimable with $c \ne 0$. With $s = \sqrt{s^2}$, on $\mathcal{X} - N$ the ratio
   $$
   T_{c,\theta} = \frac{\langle w_c, Y \rangle - \langle c, \beta(\theta) \rangle}{s\,\lVert w_c \rVert}
   $$
   follows $t_{n-r}$. If $r = d$, then
   $$
   T_{c,\theta} = \frac{\langle c, \hat{\beta} \rangle - \langle c, \beta(\theta) \rangle}{s\sqrt{\langle (A^TA)^{-1}c, c \rangle}}.
   $$
5. (Maximum likelihood) Let $r = d < n$. Let $\Theta = \mathbb{R}^d \times (0, \infty)$ and $\mathcal{X} = \mathbb{R}^n$, and for $\theta = (b, \tau)$ let $p_\theta$ be the product of normal densities whose value at $y$ is
   $$
   \prod_{i=1}^{n} \varphi_{(Ab)_i,\,\tau^2}(y_i).
   $$
   With $Y$ the identity map, $\beta(b, \tau) = b$ and $\sigma(b, \tau) = \tau$, the quadruple $(Y, A, \beta, \sigma)$ is a normal linear model. At $x \in \mathbb{R}^n$, if $\mathrm{RSS}(x) > 0$ the only maximum likelihood estimate is
   $$
   \Bigl(\hat{\beta}(x),\ \sqrt{\mathrm{RSS}(x)/n}\Bigr),
   $$
   and if $\mathrm{RSS}(x) = 0$ there is none.

If $r = n$, then $\mathrm{RSS} = 0$ at every point of $\mathcal{X}$, and there is nothing corresponding to (3) and (4).
:::

## 직관

동네의 길이 북쪽에서 비스듬히 틀어져 있으면, 동서남북으로 위치를 적는 것보다 길을 따라 몇 걸음, 길에서 벗어나 몇 걸음으로 적는 편이 알기 쉽습니다. 선형모형에서는 설계행렬의 열공간이 길입니다. 처음 $r$개의 좌표축을 길을 따라 놓고 나머지 $n - r$개를 길과 수직으로 놓으면, 앞의 좌표에는 적합값에 관한 것만, 뒤의 좌표에는 잔차에 관한 것만 남습니다.

분산이 같은 독립인 정규분포는 좌표축을 돌려도 모양이 바뀌지 않습니다. 그래서 새 좌표들도 독립이고 정규분포를 따릅니다. 뒤의 좌표들은 평균이 $0$이므로, 분산으로 나누면 표준정규분포를 따르는 것 $n - r$개의 제곱합이 되고 이것이 카이제곱분포입니다. 앞의 좌표와 뒤의 좌표가 독립이므로 $\hat{\beta}$와 $\mathrm{RSS}$도 독립입니다.

(4)의 비에서는 모르는 $\sigma(\theta)$가 위아래에서 약분됩니다. 남는 분포가 $\theta$에 따르지 않으므로, 참인 $\langle c, \beta(\theta) \rangle$가 추정량에서 얼마나 떨어져 있을 만한지를 자료만으로 말할 수 있습니다.

## 증명

:::idea
$Z_\theta$로 옮기면 모형이 하나로 줄어듭니다. $\varphi^{(n)}$은 연속이고 양수이므로 $\mathbb{R}^n$에서는 되돌림 조건을 걱정하지 않아도 됩니다. 비의 분포를 $\mathbb{R}^n$에서 구하고, 감마밀도와 베타밀도의 (2)로 $\mathcal{X}$에 옮깁니다.
:::

:::hint[힌트 1]
$\mathrm{RSS}$를 $\langle Y, u_{r+1} \rangle, \dots, \langle Y, u_n \rangle$으로 써 보세요. 이 좌표들을 $Z_\theta$의 좌표로 고치면 평균은 어디로 가나요?
:::

:::hint[힌트 2]
(4)에서는 $u_1$을 $w_c$ 방향의 단위벡터로 잡아 보세요.
:::

:::proof
$\theta$를 잡고 $\mu = A\beta(\theta)$, $\sigma = \sigma(\theta)$, $Z = Z_\theta$로 쓴다. $Y = \sigma Z + \mu$이다.

**1의 증명.** $z$를 $\sigma z + \mu$로 보내는 사상 $g : \mathbb{R}^n \to \mathbb{R}^n$은 [[continuously-differentiable-map|연속미분가능]]한 전단사이고, 모든 점에서 전미분이 $\sigma$를 곱하는 사상이어서 [[invertible-linear-maps|가역]]이다. 역사상도 그렇다. [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (1)의 (ii)와 (iv)에 의해, $Y = g \circ Z$가 되돌림 조건을 만족하는 것은 정확히 $Z = g^{-1} \circ Y$가 그럴 때이다.

정규 선형모형이라 하자. [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (2)의 (i)에 의해, $y$에서의 값이
$$
q(y) = \prod_{i=1}^{n} \frac1\sigma\,\varphi\Bigl(\frac{y_i - \mu_i}{\sigma}\Bigr)
$$
인 함수는 $Y$의 밀도이다. [[density-of-a-statistic|연속인 통계량의 밀도]]의 (6)의 (iii)에 의해 $z$에서의 값이 $\sigma^nq(\sigma z + \mu) = \varphi(z_1) \cdots \varphi(z_n)$인 함수는 $Z$의 밀도이다. 이것이 $\varphi^{(n)}$이다. 거꾸로 $Z$가 $\varphi^{(n)}$을 밀도로 가지면 같은 (6)의 (iii)에 의해 $q$는 $Y$의 밀도이다. $q$는 정규밀도의 곱밀도이므로 정의에 의해 $Y_1, \dots, Y_n$은 밀도의 뜻으로 독립이고, 밀도의 뜻으로 독립인 통계량과 표본의 (2)의 (i)에 의해 $Y_i$는 $N(\mu_i, \sigma^2)$를 따른다.

정규 선형모형에서 [[normal-distribution|정규분포]]의 (1)에 의해 $Y_i$의 평균은 $\mu_i$이고 분산은 $\sigma^2$이며, 밀도의 뜻으로 독립인 통계량과 표본의 (4)의 (ii)에 의해 $Y_1, \dots, Y_n$은 쌍마다 상관없다. $Y_i$는 연속이므로 상자마다 적분가능하다. 따라서 선형모형이다.

**2의 증명.** $j$번째 행이 $u_j$인 $n \times n$ 행렬을 $Q$라 하면 [[orthogonal-matrix|직교행렬]]의 (2)에 의해 $Q$는 직교행렬이고, $QY$의 $j$번째 성분은 $\langle Y, u_j \rangle$이다. 정규분포의 (5)가 첫 결론이다. $j > r$이면 $u_j$는 $u_1, \dots, u_r$와 직교하므로 이들이 생성하는 $\operatorname{Col} A$와 직교하고, $\mu \in \operatorname{Col} A$이므로 $\langle \mu, u_j \rangle = 0$이다. $c \ne 0$이면 $A^Tw_c = c$이므로 $w_c \ne 0$이다. 정규분포의 (4)를 $w_c$의 성분을 계수로 하여 쓰면 $\langle w_c, Y \rangle$는 평균이 $\langle w_c, \mu \rangle$이고 분산이 $\sigma^2\lVert w_c \rVert^2$인 정규분포를 따른다. [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 (6)에 의해 $\langle w_c, \mu \rangle = \langle c, \beta(\theta) \rangle$이다.

**3의 증명.** [[orthonormal-basis-exists|정규직교 기저의 존재와 확장]]의 (3)과 (2)에 의해 (2)와 같은 기저 $u_1, \dots, u_n$이 있다($r = 0$이면 $\mathbb{R}^n$의 아무 정규직교 기저이다). 정규직교 기저의 (2)와 정규직교 기저의 존재와 확장의 (4)에 의해 $e = \sum_{j=r+1}^{n} \langle Y, u_j \rangle u_j$이고, $j > r$에서 $\langle Y, u_j \rangle = \sigma\langle Z, u_j \rangle$이다. $z \in \mathbb{R}^n$에 대하여
$$
V(z) = \sum_{j=r+1}^{n} \langle z, u_j \rangle^2
$$
으로 두면 [[orthonormal-list|직교하는 열과 정규직교 열]]의 (3)에 의해
$$
\mathrm{RSS} = \sigma^2\,V(Z) \qquad (\ast)
$$
이다. $\mathrm{RSS}(x) = 0$인 것은 정확히 $Y(x) = \hat{Y}(x)$일 때, 곧 $Y(x) \in \operatorname{Col} A$일 때이다. (1)에 의해 [[chi-squared-distribution|카이제곱분포]]의 (5)를 $Z$와 $j_0 = r$, $j_1 = n$에 쓸 수 있다. $N = \{V(Z) = 0\}$은 $\mathcal{X}$에서 뺄 수 있는 집합이고, $\mathcal{X} - N$에서 $V(Z) = \mathrm{RSS}/\sigma^2$은 $\chi^2_{n-r}$를 따른다. (i)이다.

(ii)와 (iii): $r \ge 1$이라 하고 $L = (\langle Z, u_1 \rangle, \dots, \langle Z, u_r \rangle)$로 두자. 같은 (5)의 (ii)에 의해 $\mathcal{X} - N$에서 $L$과 $V(Z)$는 밀도의 뜻으로 독립이고 $L$은 $\varphi^{(r)}$을 밀도로 가진다. 가역인 $r \times r$ 행렬 $M$과 $a \in \mathbb{R}^r$에 대하여 $S_1(l) = Ml + a$, $S_2(v) = \sigma^2v$로 두자. 두 사상은 연속미분가능한 전단사이고 전미분이 모든 점에서 가역이므로 연속인 통계량의 밀도의 (4)에 의해 밀도를 가진다. $S_1 \circ L$과 $S_2 \circ V(Z)$가 닫힌 상자에 드는 점의 집합이 $\mathcal{X} - N$의 사건인지를 보자. $V(Z)$ 쪽은 닫힌구간을 $\sigma^2$으로 나눈 것이 닫힌구간이고 $V(Z)$가 밀도를 가지므로 그렇다. $L$ 쪽은, $Z$가 되돌림 조건을 만족하고, $z$를 $z$의 처음 $r$개의 새 좌표로 보내는 사상이 가역인 선형사상과 좌표의 묶음을 고르는 사상의 합성이므로, 감마밀도와 베타밀도의 (1)의 (ii), (iii), (iv)에 의해 $S_1 \circ L$은 $\mathcal{X}$에서 되돌림 조건을 만족한다($r = n$은 가정에서 빠져 있다). 따라서 $\mathcal{X}$의 사건이고, [[probability-density-on-an-open-set|열린집합 위의 확률밀도와 사건]]의 (8)의 (i)에 의해 $\mathcal{X} - N$에서도 사건이다. 이제 밀도의 뜻으로 독립인 통계량과 표본의 (3)의 (ii)에 의해 $S_1 \circ L$과 $\mathrm{RSS}$는 밀도의 뜻으로 독립이다.

(ii)는 $M = \sigma I_r$이고 $a$의 $j$번째 성분이 $\langle \mu, u_j \rangle$인 경우이다. $r = d$이면 $l$을 $(A^TA)^{-1}A^T(l_1u_1 + \cdots + l_du_d)$로 보내는 선형사상 $\mathbb{R}^d \to \mathbb{R}^d$는 단사이다. $v \in \operatorname{Col} A$이고 $A^Tv = 0$이면 $v = 0$이기 때문이다. 따라서 그 행렬 $M_0$은 가역이다. $A^Te = 0$이므로 $\hat{\beta} = (A^TA)^{-1}A^T\hat{Y}$이고, $\hat{Y} = \sum_{j=1}^{d} \langle Y, u_j \rangle u_j$이므로 $\hat{\beta} = M_0(\sigma L + a) = (\sigma M_0)L + M_0a$이다. 이것이 (iii)이다.

분산: 카이제곱분포의 (1)에 의해 $\mathcal{X} - N$에서 $\mathrm{RSS}/\sigma^2$의 분산은 $2(n - r)$이다. $\mathrm{RSS}$는 $\mathcal{X}$에서 연속이므로 [[expectation-with-respect-to-a-density|밀도에 관한 기댓값과 분산]]의 (2)의 (iii)에 의해 $\mathcal{X}$에서도 같고, 같은 항목의 (3)의 (ii)에 의해
$$
\begin{aligned}
\operatorname{Var}_\theta(s^2) &= \frac{\sigma^4}{(n-r)^2} \cdot 2(n-r) \\
&= \frac{2\sigma^4}{n-r}
\end{aligned}
$$
이다.

**4의 증명.** $c \ne 0$이므로 $w_c \ne 0$이고, $w_c \in \operatorname{Col} A$이므로 $r \ge 1$이다. $u_1 = \lVert w_c \rVert^{-1}w_c$로 두고, 이것을 정규직교 기저의 존재와 확장의 (2)에 의해 $\operatorname{Col} A$의 정규직교 기저 $u_1, \dots, u_r$로, 다시 $\mathbb{R}^n$의 정규직교 기저 $u_1, \dots, u_n$으로 늘린다. 이 기저로 위의 $V$를 정한다. $\langle w_c, Y \rangle - \langle c, \beta(\theta) \rangle = \langle w_c, Y - \mu \rangle = \sigma\lVert w_c \rVert\langle Z, u_1 \rangle$이고, $(\ast)$에 의해 $s = \sigma\sqrt{V(Z)/(n-r)}$이므로 $\mathcal{X} - N$에서
$$
T_{c,\theta} = \frac{\langle Z, u_1 \rangle}{\sqrt{V(Z)/(n - r)}}
$$
이다. 오른쪽은 $M = \{z \in \mathbb{R}^n : V(z) = 0\}$ 밖에서 $H(z) = \langle z, u_1 \rangle / \sqrt{V(z)/(n-r)}$로 정한 연속함수 $H$와 $Z$의 합성이다.

먼저 $\mathbb{R}^n$에서 밀도 $\varphi^{(n)}$과 항등사상을 본다. 항등사상은 $\varphi^{(n)}$을 밀도로 가지고 되돌림 조건을 만족한다. 카이제곱분포의 (5)에 의해 $M$은 $\mathbb{R}^n$에서 뺄 수 있는 집합이고, $\mathbb{R}^n - M$에서 $V$는 $\chi^2_{n-r}$를 따르며 $(\langle z, u_1 \rangle, \dots, \langle z, u_r \rangle)$와 밀도의 뜻으로 독립이고, 뒤의 것은 $\varphi^{(r)}$을 밀도로 가진다. $\varphi^{(r)}$에 관해 첫째 좌표의 밀도는 $\varphi$이고(밀도의 뜻으로 독립인 통계량과 표본의 (5)의 (i)), $\varphi^{(n)}$은 연속이고 양수이므로 같은 항목의 (3)의 (ii)에 의해 $\langle z, u_1 \rangle$과 $V$는 밀도의 뜻으로 독립이고 $\langle z, u_1 \rangle$은 $N(0, 1)$을 따른다. [[student-t-and-f-distributions|t분포와 F분포]]의 (2)에 의해 $H$는 $\mathbb{R}^n - M$에서 $t_{n-r}$를 따른다. 되돌림 조건은 밀도가 연속이고 양수이므로 저절로 성립한다.

이제 감마밀도와 베타밀도의 (2)를 $T = Z$, $q = \varphi^{(n)}$, 위의 $M$, $S = H$에 쓴다. $\{Z \in M\} = N$이고, $H \circ Z = T_{c,\theta}$는 $\mathcal{X} - N$에서 $t_{n-r}$의 밀도를 가진다. $r = d$일 때의 식은 선형모형과 최소제곱추정량의 (6)의 $\langle w_c, Y \rangle = \langle c, \hat{\beta} \rangle$와 $\lVert w_c \rVert^2 = \langle (A^TA)^{-1}c, c \rangle$를 넣은 것이다.

**5의 증명.** 밀도의 뜻으로 독립인 통계량과 표본의 (5)의 (i)에 의해 좌표 $Y_1, \dots, Y_n$은 밀도의 뜻으로 독립이고 $Y_i$는 $N((Ab)_i, \tau^2)$를 따른다. 따라서 정규 선형모형이다. $x \in \mathbb{R}^n$을 정하고 $R = \mathrm{RSS}(x)$, $\hat{b} = \hat{\beta}(x)$로 쓴다. $A\hat{b} = \hat{Y}(x)$이고 $A^Te(x) = 0$이므로 $e(x)$는 $A(\hat{b} - b)$와 직교하고, $D(b) = \lVert A(\hat{b} - b) \rVert^2$으로 두면
$$
\begin{aligned}
\lVert x - Ab \rVert^2 &= \lVert e(x) + A(\hat{b} - b) \rVert^2 \\
&= R + D(b)
\end{aligned}
$$
이다. $r = d$이므로 $D(b) = 0$인 것은 정확히 $b = \hat{b}$일 때이다. 우도는 모두 양수이고, [[laws-of-logarithm|로그의 성질]]의 (1), (2)에 의해
$$
\begin{aligned}
&\ln p_{(b,\tau)}(x) \\
&\quad = -n\ln\bigl(\tau\sqrt{2\pi}\bigr) - \frac{R + D(b)}{2\tau^2}
\end{aligned}
$$
이다. [[maximum-likelihood-estimator|최대우도추정량]]의 (1)의 (vi)에 의해 이 값이 가장 큰 $(b, \tau)$를 찾으면 된다.

$R > 0$이라 하고 $\hat{\tau} = \sqrt{R/n}$, $t = R/(n\tau^2)$으로 두자. $(b, \tau)$에서의 로그우도에서 $(\hat{b}, \hat{\tau})$에서의 로그우도를 뺀 것은
$$
\frac{n}{2}\bigl(\ln t - (t - 1)\bigr) - \frac{D(b)}{2\tau^2}
$$
이다. [[natural-logarithm|자연로그]]의 (6)에 의해 $\ln t \le t - 1$이고 등호는 $t = 1$에서만 성립하므로, 이 차는 $0$ 이하이고 $0$인 것은 정확히 $\tau = \hat{\tau}$이고 $b = \hat{b}$일 때이다.

$R = 0$이면 모든 $(b, \tau)$에서
$$
\begin{aligned}
\ln p_{(b,\tau)}(x) &\le -n\ln\bigl(\tau\sqrt{2\pi}\bigr) \\
&< -n\ln\Bigl(\frac{\tau}{2}\sqrt{2\pi}\Bigr) \\
&= \ln p_{(\hat{b},\tau/2)}(x)
\end{aligned}
$$
이므로 최대우도추정값은 없다.
:::

## 예시와 반례

:::example[평균만 있는 모형]
$n \ge 2$이고 설계행렬의 열이 $\mathbf{1} = (1, \dots, 1)$ 하나이면 $Y_1, \dots, Y_n$은 같은 정규분포 $N(\beta(\theta), \sigma(\theta)^2)$를 따르는 독립인 관측입니다. $\hat{\beta} = \overline{Y}$이고 $s^2$은 표본분산의 식이며, (3)의 (iii)에 의해 $\overline{Y}$와 $s^2$은 $\mathrm{RSS} = 0$인 점을 뺀 곳에서 독립입니다. $c = 1$로 두면 $\langle (A^TA)^{-1}c, c \rangle = 1/n$이므로
$$
\frac{\overline{Y} - \beta(\theta)}{s/\sqrt{n}}
$$
는 $t_{n-1}$을 따릅니다. $n - r$이 $n - 1$인 경우입니다.
:::

:::example[단순회귀의 기울기]
$n \ge 3$이고 $t_1, \dots, t_n$이 모두 같지는 않다고 합시다. 설계행렬의 두 열이 $\mathbf{1}$과 $t$이면 $r = 2$이고, [[linear-model-and-least-squares|선형모형과 최소제곱추정량]]의 (7)의 (ii)에서 $c = (0, 1)$에 대한 $\lVert w_c \rVert^2$은 $1/S_t$입니다. 따라서
$$
\frac{(\hat{\beta}_2 - \beta_2(\theta))\sqrt{S_t}}{s}
$$
는 $t_{n-2}$를 따릅니다. $S_t$가 클수록, 곧 $t_i$를 넓게 벌려 놓을수록 기울기를 더 정확하게 압니다.
:::

:::counterexample[동전으로 만든 오차에서 평균과 잔차]
관측 둘이 저마다 동전을 던져 $\beta$에 $1$을 더하거나 뺀 값이라 합시다. 이산형이고 설계행렬의 열이 $(1, 1)$인 선형모형입니다. $\overline{Y}$와 두 잔차는 상관없습니다. 그러나 $\mathrm{RSS} = \tfrac12(Y_1 - Y_2)^2$은 두 동전이 같으면 $0$, 다르면 $2$이고, $\overline{Y}$는 두 동전이 다를 때만 $\beta$입니다. $\mathrm{RSS} = 2$이면 반드시 $\overline{Y} = \beta$인데 $\overline{Y} = \beta$일 확률은 $1/2$입니다. 두 확률변수는 이산형의 뜻으로 [[independent-random-variables|독립]]이 아닙니다.
:::

:::counterexample[관측의 수가 계수와 같을 때]
$n = 2$인 단순회귀에서 $t_1 \ne t_2$이면 $r = n = 2$입니다. 직선이 두 점을 모두 지나므로 $\mathrm{RSS}$는 언제나 $0$입니다. $\hat{\beta}$의 분포는 (2)로 그대로 알 수 있지만, $\sigma(\theta)$를 어림할 자료가 남지 않아 (4)의 비를 만들 수 없습니다.
:::

## 확인 질문

:::check[N 을 빼고 말하는 까닭은 무엇인가요?]
$N$의 점에서는 $s = 0$이어서 (4)의 비가 정해지지 않고, $\mathrm{RSS}$의 값이 $(0, \infty)$에 들지 않기 때문입니다. $N$은 $\mathcal{X}$에서 뺄 수 있는 집합이므로 확률이 $0$이고, 확률과 기댓값을 셈하는 데는 영향이 없습니다. $N$이 $\theta$에 따르지 않으므로 모든 $\theta$에서 같은 집합을 뺍니다.
:::

:::check[적합값과 잔차가 상관없다는 것만으로 독립이라고 말할 수 있나요?]
없습니다. 위의 동전 예에서 $\overline{Y}$와 잔차는 상관없지만 독립이 아닙니다. (3)은 상관없다는 것에서 끌어낸 것이 아니라, 돌린 좌표들이 독립이라는 정규분포의 성질에서 나왔습니다.
:::

:::check[카이제곱분포의 자유도가 n 이 아니라 n − r 인 까닭은 무엇인가요?]
$\mathrm{RSS}$는 $n$개의 좌표 가운데 열공간과 수직인 $n - r$개의 제곱합이기 때문입니다. $e$의 성분은 $n$개이지만 $A^Te = 0$이라는 조건에 묶여 있어서 자유롭게 움직이는 방향은 $n - r$개뿐입니다.
:::
