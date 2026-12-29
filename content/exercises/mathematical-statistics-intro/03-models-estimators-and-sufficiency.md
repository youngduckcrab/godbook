---
written_by: Claude
status: reviewed
sources:
  - ref: guney-theory-of-statistics
    loc: "p.178–179 의 프로그램 — 문제 '성공과 실패를 하나씩 더한 비율'과 같은 추정량 (x+1)/(n+2) 의 평균제곱오차를 다른 두 추정량의 것과 수치로 견준다. 이 문제는 n 과 θ 의 어느 범위에서 더 나은지 식으로 구한다"
added: 2026-12-29
---

:::exercise[성공과 실패를 하나씩 더한 비율]
$\Theta = (0, 1)$이고 $p_\theta$는 성공 확률이 $\theta$인 베르누이 분포이다. 크기 $n$인 표본의 모형에서 $k(x) = x(1) + \cdots + x(n)$이라 하고, $\theta$의 두 추정량
$$
W = \frac{k}{n}, \qquad W' = \frac{k + 1}{n + 2}
$$
을 견주자.

1. $W'$의 편향과 분산을 구하고
   $$
   \begin{aligned}
   &\operatorname{MSE}_\theta(W') \\
   &\quad = \frac{n\theta(1 - \theta) + (1 - 2\theta)^2}{(n + 2)^2}
   \end{aligned}
   $$
   임을 보여라.
2. $\operatorname{MSE}_\theta(W') < \operatorname{MSE}_\theta(W)$인 것은 정확히 $\theta(1 - \theta) > \dfrac{n}{8n + 4}$일 때임을 보여라.
3. 모든 $n$에서 $\theta = \tfrac12$이면 $W'$의 평균제곱오차가 더 작고, $0$에 충분히 가까운 $\theta$에서는 $W$의 평균제곱오차가 더 작음을 보여라.
:::

:::solution
1. 표본의 좌표 $X_1, \dots, X_n$은 서로 독립이고 성공 확률이 $\theta$인 베르누이 분포를 따르므로 [[binomial-distribution|베르누이 분포와 이항분포]]의 (4)에 의해 $k$는 이항분포 $b_{n,\theta}$를 따른다. $\mathbb{E}_\theta(k) = n\theta$이고 [[variances-of-standard-distributions|여러 분포의 분산]]의 (1)의 (i)에 의해 $\operatorname{Var}_\theta(k) = n\theta(1 - \theta)$이다. 따라서
   $$
   \begin{aligned}
   \operatorname{Bias}_\theta(W') &= \frac{n\theta + 1}{n + 2} - \theta \\
   &= \frac{1 - 2\theta}{n + 2}, \\
   \operatorname{Var}_\theta(W') &= \frac{n\theta(1 - \theta)}{(n + 2)^2}
   \end{aligned}
   $$
   이고, [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (1)에 의해 구하는 식을 얻는다.

2. $W$는 불편추정량이므로 $\operatorname{MSE}_\theta(W) = \theta(1 - \theta)/n$이다. $s = \theta(1 - \theta)$로 두면 $(1 - 2\theta)^2 = 1 - 4s$이다. $n(n + 2)^2 > 0$을 곱하면 부등식 $\operatorname{MSE}_\theta(W') < \operatorname{MSE}_\theta(W)$는
   $$
   n^2s + n(1 - 4s) < (n + 2)^2s
   $$
   와 같고, 정리하면 $n < (8n + 4)s$이다.

3. $\theta = \tfrac12$이면 $s = \tfrac14$이고, $4n < 8n + 4$이므로 $\tfrac14 > \tfrac{n}{8n+4}$이다. 한편 $0 < \theta < \tfrac{n}{8n+4}$이면 $s < \theta < \tfrac{n}{8n+4}$이므로 2의 부등식의 방향이 바뀌어 $W$의 평균제곱오차가 더 작다. 두 추정량 가운데 모든 $\theta$에서 더 나은 것은 없다.
:::

:::exercise[기하표본의 합]
$\Theta = (0, 1)$이고 $p_\theta$는 $\mathbb{N}$ 위의 기하분포 $g_\theta$, 곧 $p_\theta(j) = (1 - \theta)^{j-1}\theta$이다. 크기 $n$인 표본의 모형에서 $T(x) = x(1) + \cdots + x(n)$이라 하자.

1. $T$가 충분통계량임을 보여라.
2. $t \ge n$인 정수 $t$와 $T(x) = t$인 모든 $x$에서 $q_T(x \mid t) = \dfrac{1}{C(t - 1, n - 1)}$임을 보여라.
3. $T$가 최소충분통계량임을 보여라.
:::

:::solution
1. $p_\theta^{(n)}(x) = \theta^n(1 - \theta)^{T(x) - n}$이다. $T(x) \ge n$이므로 $t \ge n$이면 $g(\theta, t) = \theta^n(1 - \theta)^{t-n}$, $t < n$이면 $g(\theta, t) = 0$으로 두고 $h(x) = 1$로 두면 [[factorization-theorem|인수분해 정리]]의 (1)에 의해 $T$는 충분통계량이다.

2. 표본의 좌표는 서로 독립이고 기하분포 $g_\theta$를 따르므로 [[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 (4)의 (ii)에 의해
   $$
   \begin{aligned}
   &P_\theta(T = t) \\
   &\ = C(t - 1, n - 1)\,\theta^n(1 - \theta)^{t-n}
   \end{aligned}
   $$
   이고 이것은 양수이다. [[sufficient-statistic|충분통계량]]의 (2)의 (iii)에 의해 $q_T(x \mid t) = p_\theta^{(n)}(x)/P_\theta(T = t)$이므로 구하는 값을 얻는다. $T = t$를 알면 가능한 표본은 모두 같은 확률을 갖는다.

3. $p_\theta^{(n)}$의 값은 모두 양수이므로 $\mathcal{X}_+ = \mathbb{N}^n$이다. $x, y \in \mathbb{N}^n$이고 실수 $c > 0$이 있어 모든 $\theta$에서 $p_\theta^{(n)}(y) = c\,p_\theta^{(n)}(x)$라 하자. 그러면 모든 $\theta \in (0, 1)$에서
   $$
   (1 - \theta)^{T(y) - T(x)} = c
   $$
   이다. 왼쪽이 $\theta$에 따르지 않으려면 $T(y) = T(x)$이어야 한다. 거꾸로 $T(x) = T(y)$이면 두 확률은 같으므로 $x \sim y$이다. [[minimal-sufficient-statistic|최소충분통계량]]의 (4)에 의해 $T$는 최소충분통계량이다.
:::

:::exercise[첫 관측이 1인지만 보는 추정량 고치기]
앞 문제의 모형에서 $x(1) = 1$이면 $W(x) = 1$, 아니면 $W(x) = 0$이라 하자.

1. $W$가 $\theta$의 불편추정량임을 보이고 분산을 구하여라.
2. $n \ge 2$일 때, $W$를 충분통계량 $T$로 고친 추정량이
   $$
   \delta(T) = \frac{n - 1}{T - 1}
   $$
   임을 보여라. $n = 1$이면 어떻게 되는가?
3. $n \ge 2$이면 모든 $\theta \in (0, 1)$에서 $\operatorname{Var}_\theta(\delta(T)) < \operatorname{Var}_\theta(W)$임을 보여라.
:::

:::solution
1. $W$는 확률이 $p_\theta(1) = \theta$인 사건의 지시확률변수이므로 $\mathbb{E}_\theta(W) = \theta$이고, 성공 확률이 $\theta$인 베르누이 분포를 따르므로 $\operatorname{Var}_\theta(W) = \theta(1 - \theta)$이다.

2. $n \ge 2$이고 $t \ge n$이라 하자. [[rao-blackwell-theorem|라오–블랙웰 정리]]의 $\delta(t)$는 $T(x) = t$이고 $x(1) = 1$인 $x$에서의 $q_T(x \mid t)$의 합이다. 그런 $x$에서 $(x(2), \dots, x(n))$은 합이 $t - 1$인 자연수 $n - 1$개의 열이다. 앞 문제의 2에서 $q_T$의 합이 $1$이므로 합이 $t$인 자연수 $n$개의 열은 $C(t - 1, n - 1)$개이고, 같은 까닭으로 합이 $t - 1$인 자연수 $n - 1$개의 열은 $C(t - 2, n - 2)$개이다. [[binomial-coefficient|이항계수]]의 (4)에 의해 $(n - 1)\,C(t - 1, n - 1) = (t - 1)\,C(t - 2, n - 2)$이므로
   $$
   \delta(t) = \frac{C(t - 2, n - 2)}{C(t - 1, n - 1)} = \frac{n - 1}{t - 1}
   $$
   이다. $t \ge n \ge 2$이므로 분모는 $0$이 아니다.

   $n = 1$이면 $T(x) = x(1)$이고 $q_T(x \mid t)$는 $x(1) = t$인 $x$에서 $1$이므로 $\delta(T) = W$이다. 이때는 고쳐도 바뀌지 않는다.

3. 라오–블랙웰 정리의 (3)에 의해 $P_\theta(W = \delta(T)) < 1$임을 보이면 된다. $T(x) = n + 1$인 $x$가 있고 그런 $x$의 확률은 양수이다. 거기에서 $\delta(T(x)) = \tfrac{n-1}{n}$은 $0$과 $1$ 사이의 수이므로 $W(x)$와 다르다.
:::

:::exercise[대칭인 정수 구간에서 뽑은 표본]
$\Theta$는 $0$ 이상인 정수로 이루어진 집합이고, $p_\theta$는 $\mathcal{X} = \mathbb{Z}$에서 $|j| \le \theta$이면 $\tfrac{1}{2\theta + 1}$, 아니면 $0$이라 하자. 크기 $n$인 표본의 모형에서 $M(x)$를 $|x(1)|, \dots, |x(n)|$ 가운데 가장 큰 수라 하자.

1. $M$이 충분통계량임을 보여라.
2. $\Theta$가 $0$ 이상인 정수 전체의 집합이면 $M$이 최소충분통계량임을 보여라.
3. $\Theta = \mathbb{N}$이면 $M$이 최소충분통계량이 아님을 보이고, 최소충분통계량을 하나 찾아라.
:::

:::solution
1. $\theta \ge M(x)$이면 $p_\theta^{(n)}(x) = (2\theta + 1)^{-n}$이고, $\theta < M(x)$이면 $p_\theta^{(n)}(x) = 0$이다. 곧 $p_\theta^{(n)}(x)$는 $\theta$와 $M(x)$만으로 정해지므로, $h(x) = 1$로 두고 [[factorization-theorem|인수분해 정리]]의 (1)을 쓰면 $M$은 충분통계량이다.

2. $\theta = M(x)$에서 $p_\theta^{(n)}(x) > 0$이므로 $\mathcal{X}_+$는 표본공간 전체이다. $M$이 충분통계량이므로 [[minimal-sufficient-statistic|최소충분통계량]]의 (3)에 의해 $M(x) = M(y)$이면 $x \sim y$이다. 거꾸로 $x \sim y$라 하자. 비례하는 두 점에서는 확률이 양수인 $\theta$ 전체의 집합이 같으므로
   $$
   \begin{aligned}
   &\{\theta \in \Theta : \theta \ge M(x)\} \\
   &\quad = \{\theta \in \Theta : \theta \ge M(y)\}
   \end{aligned}
   $$
   이다. 두 집합의 가장 작은 원소를 견주면 $M(x) = M(y)$이다. 최소충분통계량의 (4)에 의해 $M$은 최소충분통계량이다.

3. 모든 성분이 $0$인 점을 $x$라 하고, $y(1) = 1$이고 나머지 성분이 $0$인 점을 $y$라 하자. $M(x) = 0$, $M(y) = 1$이다. 그런데 모든 $\theta \in \mathbb{N}$에서 $\theta \ge 1$이므로 $p_\theta^{(n)}(x) = p_\theta^{(n)}(y) = (2\theta + 1)^{-n}$이고 $x \sim y$이다. 최소충분통계량의 (4)에 의해 $M$은 최소충분통계량이 아니다.

   $M'(x) = \max\{M(x), 1\}$로 두자. $\theta \in \mathbb{N}$에서는 $\theta \ge M(x)$와 $\theta \ge M'(x)$가 같은 말이므로, $p_\theta^{(n)}(x)$는 $\theta$와 $M'(x)$만으로 정해지고 $M'$은 충분통계량이다. 이제 $M'(x)$는 $\{\theta \in \mathbb{N} : \theta \ge M(x)\}$의 가장 작은 원소이므로 2의 논증이 그대로 통하고, $M'$은 최소충분통계량이다. 같은 통계량이라도 모수 집합에 따라 최소충분통계량이기도 하고 아니기도 하다.
:::

:::exercise[모수가 둘인 모형의 확률의 비]
$\Theta = \{0, 1\}$이고 $\mathcal{X}$가 가산집합인 이산형 통계모형에서 $p_0$과 $p_1$의 값이 모두 양수라 하자. $r(x) = p_1(x)/p_0(x)$로 두자.

1. $r$가 최소충분통계량임을 보여라.
2. $\mathcal{X} = \{1, 2, 3, 4\}$이고 두 분포가 다음과 같을 때, 최소충분통계량이 같은 값을 갖는 점들을 찾아라.

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $p_0(x)$ | $\tfrac12$ | $\tfrac14$ | $\tfrac18$ | $\tfrac18$ |
| $p_1(x)$ | $\tfrac14$ | $\tfrac18$ | $\tfrac12$ | $\tfrac18$ |

3. 2의 모형에서 $x = 1$이면 $1$, 아니면 $0$인 통계량이 충분하지 않음을 보여라.
:::

:::solution
1. 모든 값이 양수이므로 $\mathcal{X}_+ = \mathcal{X}$이다. [[minimal-sufficient-statistic|최소충분통계량]]의 (2)에 의해 $x \sim y$인 것은 정확히 모든 $\theta, \theta' \in \{0, 1\}$에서 $p_\theta(x)\,p_{\theta'}(y) = p_{\theta'}(x)\,p_\theta(y)$일 때이다. $\theta = \theta'$이면 이 식은 저절로 성립하고, $\theta \ne \theta'$인 두 경우는 같은 식 $p_1(x)\,p_0(y) = p_0(x)\,p_1(y)$이다. 양수 $p_0(x)\,p_0(y)$로 나누면 이것은 $r(x) = r(y)$와 같은 말이다. 최소충분통계량의 (4)에 의해 $r$는 최소충분통계량이다.

2. $r(1) = \tfrac12$, $r(2) = \tfrac12$, $r(3) = 4$, $r(4) = 1$이다. 따라서 $1$과 $2$에서만 같은 값을 갖고, 최소충분통계량의 (6)에 의해 다른 최소충분통계량에서도 그렇다. 두 모수 가운데 어느 것인지 알아내는 데에 결과가 $1$인지 $2$인지는 쓸모가 없다.

3. 이 통계량은 $3$과 $4$에서 같은 값 $0$을 갖지만 $r(3) \ne r(4)$이므로 $3 \sim 4$가 아니다. 최소충분통계량의 (3)에 의해 충분하지 않다.
:::

:::exercise[정규 관측 두 개의 합으로 제곱을 고치기]
$\Theta = \mathbb{R}$이고 $p_\mu$는 정규밀도 $\varphi_{\mu,1}$이다. 크기 $2$인 표본의 모형에서 $T(x) = x_1 + x_2$, $Y(x) = x_1 - x_2$라 하자.

1. $Y$가 $T$의 보충 좌표이고, $T$가 충분하며
   $$
   \kappa(t \frown y) = \frac{1}{\sqrt{4\pi}}\,e^{-y^2/4}
   $$
   이 $(T, Y)$의 공통 조건부 밀도임을 보여라.
2. $W(x) = x_1^2$이 $\mu^2 + 1$의 불편추정량임을 보이고, $W$를 $T$로 고친 추정량을 구하여라.
3. 두 추정량의 분산을 구하고 견주어라.
:::

:::solution
1. $G(x) = (x_1 + x_2, x_1 - x_2)$는 $\mathbb{R}^2$에서 $\mathbb{R}^2$로의 가역인 선형사상이고 그 행렬식의 절댓값은 $2$이다. 따라서 $Y$는 $T$의 보충 좌표이고 $J = \tfrac12$이다. 역사상은 $x_1 = \tfrac{t+y}{2}$, $x_2 = \tfrac{t-y}{2}$이고 $x_1^2 + x_2^2 = \tfrac{t^2+y^2}{2}$이다.
   $$
   \begin{aligned}
   p_\mu^{(2)}(x) &= g(\mu, T(x))\,h(x), \\
   g(\mu, t) &= e^{\mu t - \mu^2}, \\
   h(x) &= \frac{1}{2\pi}\,e^{-(x_1^2 + x_2^2)/2}
   \end{aligned}
   $$
   로 인수분해되고, [[sufficiency-with-densities|연속형의 충분통계량]]의 (2)의 $\tilde{h}$와 $c$는
   $$
   \begin{aligned}
   \tilde{h}(t \frown y) &= \frac{1}{4\pi}\,e^{-t^2/4}\,e^{-y^2/4}, \\
   c(t) &= \frac{1}{\sqrt{4\pi}}\,e^{-t^2/4}
   \end{aligned}
   $$
   이다. $\tilde{h}$는 연속이고 $\tfrac{1}{4\pi}e^{-y^2/4}$ 이하이므로 [[iterated-integrals-on-open-sets|열린집합 위의 반복적분]]의 (3)에 의해 단면 조건을 만족하고, $c$는 연속이고 값이 양수이다. 따라서 $\kappa = \tilde{h}/c$는 공통 조건부 밀도이고 $T$는 충분하다. $\kappa$는 $y$만의 함수로 보면 정규밀도 $\varphi_{0,2}$이다.

2. $X_1$이 $N(\mu, 1)$을 따르므로 $\mathbb{E}_\mu(W) = \operatorname{Var}_\mu(X_1) + \mu^2 = \mu^2 + 1$이다. $z = t \frown y$에서 $W(G^{-1}(z))\,\kappa(z) = \tfrac{(t+y)^2}{4}\kappa(z)$이고, $|t| \le B$이면 이것은 $\tfrac{(B + |y|)^2}{4}\varphi_{0,2}(y)$ 이하이다. 정규밀도의 적률은 유한하므로 반복적분의 (3)에 의해 단면 조건이 성립하고, [[rao-blackwell-theorem|라오–블랙웰 정리]]의 (5)를 쓸 수 있다. $\varphi_{0,2}$의 평균은 $0$, 분산은 $2$이므로
   $$
   \begin{aligned}
   &\delta(t) \\
   &\ = \int_{\mathbb{R}} \frac{t^2 + 2ty + y^2}{4}\,\varphi_{0,2}(y)\,dy \\
   &\ = \frac{t^2 + 2}{4}
   \end{aligned}
   $$
   이다. 곧 고친 추정량은 $\overline{X}_2^{\,2} + \tfrac12$이다.

3. $Z$가 $N(0, 1)$을 따르면 [[normal-distribution|정규분포]]의 (1)에 의해 $\mathbb{E}(Z^3) = 0$, $\operatorname{Var}(Z^2) = 2$이므로 $\operatorname{Cov}(Z, Z^2) = 0$이고, 실수 $a$, $b$에서 $\operatorname{Var}(aZ + bZ^2) = a^2 + 2b^2$이다. $X_1 = \mu + Z$로 쓰면 $W = \mu^2 + 2\mu Z + Z^2$이므로
   $$
   \operatorname{Var}_\mu(W) = 4\mu^2 + 2
   $$
   이다. $T$는 $N(2\mu, 2)$를 따르므로 $T = 2\mu + \sqrt2\,Z'$으로 쓰면 $Z'$은 $N(0, 1)$을 따르고 $\delta(T) = \mu^2 + \sqrt2\,\mu Z' + \tfrac12Z'^2 + \tfrac12$이다. 따라서
   $$
   \operatorname{Var}_\mu(\delta(T)) = 2\mu^2 + \frac12
   $$
   이다. 모든 $\mu$에서 분산이 $2\mu^2 + \tfrac32$만큼 줄어든다.
:::

:::exercise[평균제곱오차가 무한대인 일치하는 추정량]
$\Theta = (0, 1)$이고 $p_\theta$는 $\mathbb{N}$ 위의 기하분포 $g_\theta$이다. 크기 $n$인 표본의 모형에서 $\overline{X}_n$을 관측의 평균이라 하고
$$
W_n(x) = \overline{X}_n(x) + \frac{2^{x(1)}}{n}
$$
으로 두자. 추정할 양은 $u(\theta) = 1/\theta$이다.

1. $(W_n)$이 $u$에 일치함을 보여라.
2. $\theta \le \tfrac34$이면 모든 $n$에서 $\operatorname{MSE}_\theta(W_n) = \infty$임을 보여라.
3. [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (4)의 (ii)의 거꾸로는 성립하는가?
:::

:::solution
$q = 1 - \theta$로 쓴다.

1. [[variances-of-standard-distributions|여러 분포의 분산]]의 (2)에 의해 기하분포의 분산이 있고 평균은 $1/\theta$이므로, 추정량의 편향과 평균제곱오차의 (4)의 (iii)에 의해 $(\overline{X}_n)$은 $u$에 일치한다. $\theta \in \Theta$와 양수 $\varepsilon$, $\delta$를 정하자. $q^M \le \delta/2$인 자연수 $M$을 하나 정하면 [[geometric-distribution|기하분포]]의 (3)의 (i)에 의해 $P_\theta(X_1 > M) = q^M \le \delta/2$이다. $n > 2^{M+1}/\varepsilon$이면, $X_1 \le M$인 점에서 $2^{X_1}/n \le 2^M/n < \varepsilon/2$이다. 따라서 이런 $n$에서
   $$
   \begin{aligned}
   &\{|W_n - 1/\theta| \ge \varepsilon\} \\
   &\quad \subseteq \{|\overline{X}_n - 1/\theta| \ge \varepsilon/2\} \\
   &\qquad \cup \{X_1 > M\}
   \end{aligned}
   $$
   이다. $n$이 더 크면 오른쪽의 첫 사건의 확률도 $\delta/2$ 이하이므로 왼쪽의 확률은 $\delta$ 이하이다.

2. $\theta \le \tfrac34$이면 $4q \ge 1$이므로
   $$
   \begin{aligned}
   \mathbb{E}_\theta(4^{X_1}) &= \sum_{j=1}^{\infty} 4^jq^{j-1}\theta \\
   &= \sum_{j=1}^{\infty} 4\theta\,(4q)^{j-1} = \infty
   \end{aligned}
   $$
   이다. 곧 $2^{X_1}$의 분산이 없다. $\operatorname{MSE}_\theta(W_n) < \infty$라면 추정량의 편향과 평균제곱오차의 (1)에 의해 $W_n$의 분산이 있고, $\overline{X}_n$의 분산도 있으므로 [[covariance-and-correlation|공분산과 상관계수]]의 (1)의 (ii)에 의해 $W_n - \overline{X}_n = 2^{X_1}/n$의 분산이 있다. [[variance|분산]]의 (1)의 (iii)에 의해 $2^{X_1}$의 분산도 있어야 하므로 모순이다.

3. 성립하지 않는다. 1과 2에 의해 $(W_n)$은 일치하지만 $\theta \le \tfrac34$에서 평균제곱오차는 $0$으로 수렴하지 않는다. 일치성은 크게 벗어날 확률만 보고, 평균제곱오차는 벗어나는 크기까지 본다. 확률이 아주 작은 곳에서 $2^{X_1}$이 매우 크기 때문에 둘이 갈라진다.
:::
