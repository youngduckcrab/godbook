---
written_by: Claude
status: reviewed
sources:
  - ref: guney-theory-of-statistics
    loc: "Example 12.23 (p.97) — 문제 '포아송 평균의 제곱근'의 1과 겹친다(제곱근으로 바꾸면 극한의 분산이 모수에 따르지 않는다는 것). 이 문제는 점근 정규성 항목에서 1을 끌어내고, 2와 3에서 신뢰구간을 만들어 견준다"
added: 2026-12-29
---

:::exercise[0 인지 아닌지만 적은 포아송 관측]
$\Theta = (0, \infty)$이다. 포아송분포 $\psi_\lambda$를 따르는 관측에서 값이 $0$인지 아닌지만 적어, $0$이면 $0$으로, $1$ 이상이면 $1$로 남긴다. 곧 $q_\lambda$는 $\{0, 1\}$ 위의 함수이고 $q_\lambda(0) = e^{-\lambda}$, $q_\lambda(1) = 1 - e^{-\lambda}$이다.

1. $(q_\lambda)$가 정칙 통계모형임을 보이고 피셔 정보량을 구하여라.
2. 모든 $\lambda$에서 1의 정보량이 $(\psi_\lambda)$의 정보량보다 작음을 보여라.
3. $(q_\lambda)$의 크기 $n$인 표본에서 $0$이 $k$번 나왔고 $0 < k < n$이라 하자. $\lambda$의 최대우도추정값을 구하여라. $k = 0$이거나 $k = n$이면 어떻게 되는가?
:::

:::solution
$\phi(\lambda) = 1 - e^{-\lambda}$로 두자. $\phi : (0, \infty) \to (0, 1)$은 미분가능한 전단사이고 $\phi'(\lambda) = e^{-\lambda}$이다. $q_\lambda$는 성공 확률이 $\phi(\lambda)$인 베르누이 분포이다.

1. [[fisher-information|점수와 피셔 정보량]]의 (5)의 (i)에서 $m = 1$로 두면 베르누이 분포의 모형은 정칙이고 정보량은 $\tfrac{1}{\theta(1-\theta)}$이다. 같은 항목의 (4)에 의해 $(q_\lambda)$는 정칙이고 그 정보량은
   $$
   \frac{e^{-2\lambda}}{(1 - e^{-\lambda})\,e^{-\lambda}} = \frac{1}{e^\lambda - 1}
   $$
   이다.

2. 점수와 피셔 정보량의 (5)의 (ii)에 의해 $(\psi_\lambda)$의 정보량은 $1/\lambda$이다. $\lambda > 0$이면 $e^\lambda > 1 + \lambda$이므로 $\tfrac{1}{e^\lambda - 1} < \tfrac1\lambda$이다. 자세한 값을 버리면 정보량이 준다.

3. $1$이 나온 횟수는 $n - k$이다. [[maximum-likelihood-estimator|최대우도추정량]]의 (5)에 의해, 모수를 성공 확률 $\theta \in (0, 1)$로 적으면 $0 < k < n$일 때 최대우도추정값은 $(n-k)/n$ 하나뿐이고, $k = 0$이거나 $k = n$이면 없다. 같은 항목의 (2)의 (i)에 의해 $\lambda$의 최대우도추정값 전체의 집합은 $\phi(\lambda)$가 이 값인 $\lambda$ 전체의 집합이다. $1 - e^{-\lambda} = 1 - k/n$을 풀면
   $$
   \hat\lambda = -\ln\frac{k}{n} = \ln\frac{n}{k}
   $$
   하나뿐이다. $k = 0$이거나 $k = n$이면 최대우도추정값이 없다.
:::

:::exercise[정한 모수에서만 하한에 이르는 추정량]
$\Theta = (-1, 1)$이고 $p_\theta$는 $\{0, 1, 2\}$ 위의 함수로
$$
\begin{gathered}
p_\theta(0) = \frac{1 - \theta}{3}, \quad p_\theta(1) = \frac13, \\
p_\theta(2) = \frac{1 + \theta}{3}
\end{gathered}
$$
이다.

1. $(p_\theta)$가 정칙 통계모형임을 보이고 피셔 정보량을 구하여라.
2. $\theta_0 \in \Theta$를 하나 정하자. $\theta$의 불편추정량이고 $\theta_0$에서 분산이 $1/I(\theta_0)$인 추정량이 정확히 하나 있음을 보이고 그 값을 구하여라.
3. $\theta$의 최소분산 불편추정량이 없음을 보여라.
:::

:::solution
1. 세 값은 모두 양수이고 더하면 $1$이며 $\theta$의 일차식이다. 표본공간이 유한집합이므로 [[fisher-information|점수와 피셔 정보량]]의 (2)의 (ii)에 의해 정칙이다. 같은 항목의 (1)의 (i)에 의해 점수의 값은
   $$
   \begin{gathered}
   s_\theta(0) = -\frac{1}{1 - \theta}, \quad s_\theta(1) = 0, \\
   s_\theta(2) = \frac{1}{1 + \theta}
   \end{gathered}
   $$
   이고
   $$
   \begin{aligned}
   I(\theta) &= \frac{1}{3(1 - \theta)} + \frac{1}{3(1 + \theta)} \\
   &= \frac{2}{3(1 - \theta^2)}
   \end{aligned}
   $$
   이다.

2. $W$가 $\theta$의 불편추정량이고 $\theta_0$에서 분산이 $1/I(\theta_0)$이라 하자. 표본공간이 유한하므로 [[cramer-rao-inequality|크라메르–라오 부등식]]의 (4)의 (i)에 의해 그 항목의 두 가정이 성립하고, $W$는 $\theta_0$에서 하한에 이른다. $p_{\theta_0}$의 값이 모두 양수이므로 [[equality-in-cramer-rao|크라메르–라오 부등식의 등호와 지수족]]의 (1)의 (ii)에 의해 $W$는 모든 점에서 $L = \theta_0 + s_{\theta_0}/I(\theta_0)$과 같다. 곧
   $$
   \begin{aligned}
   L(0) &= \theta_0 - \tfrac32(1 + \theta_0), \\
   L(1) &= \theta_0, \\
   L(2) &= \theta_0 + \tfrac32(1 - \theta_0)
   \end{aligned}
   $$
   이다. 거꾸로 이 $L$은 불편추정량이다. $L(0) + L(1) + L(2) = 0$이고 $L(2) - L(0) = 3$이어서, 모든 $\theta$에서
   $$
   \begin{aligned}
   &\mathbb{E}_\theta(L) \\
   &\ = \tfrac13\bigl(L(0) + L(1) + L(2)\bigr) \\
   &\quad + \tfrac\theta3\bigl(L(2) - L(0)\bigr) \\
   &\ = \theta
   \end{aligned}
   $$
   이기 때문이다. $\theta_0$에서 $L$의 분산은 $\mathbb{E}_{\theta_0}(s_{\theta_0}^2)/I(\theta_0)^2 = 1/I(\theta_0)$이다.

3. [[lehmann-scheffe-theorem|최소분산 불편추정량]] $W_0$이 있다고 하자. $\theta_0 \in \Theta$가 무엇이든 2의 $L$이 불편추정량이므로 $\theta_0$에서 $W_0$의 분산은 $1/I(\theta_0)$ 이하이고, 크라메르–라오 부등식의 (2)에 의해 그 이상이기도 하다. 2에 의해 $W_0(1) = \theta_0$이다. $\theta_0 = 0$과 $\theta_0 = \tfrac12$에서 $W_0(1)$의 값이 달라야 하므로 모순이다. 모수마다 가장 좋은 불편추정량은 있지만 그것이 모수에 따라 바뀐다.
:::

:::exercise[정밀도가 다른 두 저울]
$\sigma$, $\tau$는 정해진 양수이다. 무게 $\mu \in \mathbb{R}$를 두 저울로 한 번씩 재어, $\mathbb{R}^2$ 위의 밀도가
$$
p_\mu(x, y) = \varphi_{\mu,\sigma^2}(x)\,\varphi_{\mu,\tau^2}(y)
$$
인 모형을 얻었다. $w = \dfrac{1}{\sigma^2} + \dfrac{1}{\tau^2}$로 쓴다.

1. $(p_\mu)$가 $T(x, y) = \dfrac{x}{\sigma^2} + \dfrac{y}{\tau^2}$를 자연통계량으로 하는 자연 꼴의 한 모수 지수족임을 보이고 피셔 정보량을 구하여라.
2. $\mu$의 최대우도추정량을 구하고, 이것이 불편추정량이며 모든 $\mu$에서 크라메르–라오 부등식의 하한에 이름을 보여라.
3. 두 값의 평균 $\tfrac12(x + y)$의 분산에서 2의 추정량의 분산을 뺀 것을 구하고, 언제 $0$인지 말하여라.
:::

:::solution
1. 지수를 전개하면
   $$
   \begin{aligned}
   &-\frac{(x - \mu)^2}{2\sigma^2} - \frac{(y - \mu)^2}{2\tau^2} \\
   &\quad = -\frac{x^2}{2\sigma^2} - \frac{y^2}{2\tau^2} \\
   &\qquad + \mu\,T(x, y) - \frac{w\mu^2}{2}
   \end{aligned}
   $$
   이다. $h(x, y) = \varphi_{0,\sigma^2}(x)\,\varphi_{0,\tau^2}(y)$로 두면 $p_\mu = h\,e^{\mu T - w\mu^2/2}$이고, $h$와 $T$는 연속이다. $p_\mu$는 두 밀도의 곱밀도이므로 [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (1)의 (ii)에 의해 밀도이다. [[exponential-family|지수족]]의 (1)의 (ii)에 의해 $(p_\mu)$는 자연모수가 $\mu$인 지수족이고 $K(\mu) = w\mu^2/2$이다. [[equality-in-cramer-rao|크라메르–라오 부등식의 등호와 지수족]]의 (2)의 (i)에 의해 정보량은 $K''(\mu) = w$이다.

2. $K'(\mu) = w\mu$는 $\mathbb{R}$에서 $\mathbb{R}$로의 전단사이고 $h$의 값은 모두 양수이다. [[likelihood-in-an-exponential-family|한 모수 지수족의 최대우도추정]]의 (1)의 (i)에서 $n = 1$로 두면 최대우도추정값은 $w\mu = T(x, y)$인 $\mu$, 곧
   $$
   \hat\mu(x, y) = \frac{T(x, y)}{w} = \frac{\tau^2x + \sigma^2y}{\sigma^2 + \tau^2}
   $$
   하나뿐이다. 기댓값은 $K'(\mu)/w = \mu$이고, 분산은 $K''(\mu)/w^2 = 1/w$이다. 하한도 $1/w$이므로 모든 $\mu$에서 하한에 이른다.

3. 두 관측은 밀도의 뜻으로 독립이므로 평균의 분산은 $(\sigma^2 + \tau^2)/4$이다. $1/w = \sigma^2\tau^2/(\sigma^2 + \tau^2)$이므로 차는
   $$
   \begin{aligned}
   &\frac{(\sigma^2 + \tau^2)^2 - 4\sigma^2\tau^2}{4(\sigma^2 + \tau^2)} \\
   &\quad = \frac{(\sigma^2 - \tau^2)^2}{4(\sigma^2 + \tau^2)}
   \end{aligned}
   $$
   이다. 이것은 $0$ 이상이고, $0$인 것은 정확히 $\sigma = \tau$일 때이다. 예를 들어 $\sigma^2 = 1$, $\tau^2 = 3$이면 평균의 분산은 $1$이고 $\hat\mu = \tfrac14(3x + y)$의 분산은 $\tfrac34$이다.
:::

:::exercise[모양을 아는 감마표본]
$a$는 정해진 양의 실수이고 $\Theta = (0, \infty)$이며 $p_\lambda$는 $(0, \infty)$ 위의 감마밀도 $\gamma_{a,\lambda}$이다. 크기 $n$인 표본의 모형에서 $S_n = X_1 + \cdots + X_n$이라 하자.

1. $\lambda$의 최대우도추정량과 한 관측의 피셔 정보량을 구하여라.
2. $1/\lambda$의 불편추정량 가운데 모든 $\lambda$에서 크라메르–라오 부등식의 하한에 이르는 것을 하나 찾아라.
3. $\lambda$의 최대우도추정량의 기댓값을 구하고, $\lambda$의 불편추정량 가운데 분산이 모든 $\lambda$에서 있고 하한에 이르는 것은 없음을 보여라.
:::

:::solution
$h(x) = x^{a-1}/\Gamma(a)$, $T(x) = -x$로 두면 $\gamma_{a,\lambda}(x) = h(x)\,e^{\lambda T(x) + a\ln\lambda}$이다. [[exponential-family|지수족]]의 (1)의 (ii)에 의해 이것은 자연모수가 $\lambda$인 자연 꼴의 한 모수 지수족이고 $K(\lambda) = -a\ln\lambda$이다. $K'(\lambda) = -a/\lambda$이고 $K''(\lambda) = a/\lambda^2 > 0$이다.

1. $K'$의 값 전체는 $(-\infty, 0)$이고 $\overline{T}_n(x) = -S_n(x)/n$은 언제나 여기에 든다. [[likelihood-in-an-exponential-family|한 모수 지수족의 최대우도추정]]의 (1)의 (i)에 의해 최대우도추정값은 $-a/\lambda = -S_n/n$인 $\lambda$ 하나뿐이다. 곧
   $$
   \hat\lambda = \frac{na}{S_n}
   $$
   이다. [[equality-in-cramer-rao|크라메르–라오 부등식의 등호와 지수족]]의 (2)의 (i)에 의해 $I(\lambda) = K''(\lambda) = a/\lambda^2$이다.

2. $W = S_n/(na)$로 두자. [[gamma-and-beta-densities|감마밀도와 베타밀도]]의 (7)의 (ii)에 의해 $S_n$은 $\gamma_{na,\lambda}$를 밀도로 가지고, (4)에 의해 기댓값은 $na/\lambda$, 분산은 $na/\lambda^2$이다. 따라서 $W$는 $1/\lambda$의 불편추정량이고 분산은 $\tfrac{1}{na\lambda^2}$이다. $W$는 $T_n = -S_n$의 일차식이므로 등호와 지수족의 (2)의 (iii)에 의해 모든 $\lambda$에서 하한에 이른다. 실제로 하한은 $\bigl(-\tfrac{1}{\lambda^2}\bigr)^2 \cdot \tfrac{\lambda^2}{na} = \tfrac{1}{na\lambda^2}$이다.

3. 감마밀도와 베타밀도의 (4)에 의해 $na > 1$이면
   $$
   \begin{aligned}
   \mathbb{E}_\lambda(\hat\lambda) &= na \cdot \frac{\lambda}{na - 1} \\
   &= \frac{na}{na - 1}\,\lambda
   \end{aligned}
   $$
   이고, $na \le 1$이면 기댓값은 $\infty$이다. 어느 쪽이든 $\hat\lambda$는 불편추정량이 아니다.

   $W'$이 모든 $\lambda$에서 분산이 있는 $\lambda$의 불편추정량이고 어떤 모수에서 하한에 이른다고 하자. 등호와 지수족의 (2)의 (ii)와 (iii)에 의해 실수 $c$, $b$가 있어 모든 $\lambda$에서 $\mathbb{E}_\lambda(W') = c\,nK'(\lambda) + b = -\tfrac{cna}{\lambda} + b$이다. 이것이 모든 $\lambda > 0$에서 $\lambda$와 같으면 $\lambda^2 - b\lambda + cna = 0$이 모든 $\lambda > 0$에서 성립해야 하는데, 이차방정식의 근은 두 개 이하이므로 모순이다.
:::

:::exercise[시도한 횟수의 최대우도추정]
성공 확률 $p$는 $0 < p < 1$인 정해진 실수이고, 시도한 횟수 $m$을 모른다. $\Theta = \mathbb{N}$, $\mathcal{X} = \mathbb{Z}_{\ge 0}$이고, $x \le m$이면 $p_m(x) = C(m, x)\,p^x(1 - p)^{m-x}$, $x > m$이면 $p_m(x) = 0$이라 하자.

1. $x \ge 1$이고 $m \ge x$일 때 $p_{m+1}(x)/p_m(x)$를 구하고, 이것이 $1$보다 큰지, 같은지, 작은지를 $x/p$로 말하여라.
2. 모든 $x \in \mathcal{X}$에서 $m$의 최대우도추정값을 모두 구하여라.
3. $p = \tfrac13$, $x = 4$일 때와 $p = \tfrac25$, $x = 3$일 때의 값을 구하여라.
:::

:::solution
1. $C(m+1, x)/C(m, x) = (m+1)/(m+1-x)$이므로
   $$
   \frac{p_{m+1}(x)}{p_m(x)} = \frac{(m + 1)(1 - p)}{m + 1 - x}
   $$
   이다. 분모가 양수이므로 이 비가 $1$보다 큰 것은 정확히 $(m+1)(1-p) > m + 1 - x$, 곧 $m + 1 < x/p$일 때이다. 같은 것은 정확히 $m + 1 = x/p$일 때이고, 작은 것은 정확히 $m + 1 > x/p$일 때이다.

2. $\Theta$가 구간이 아니므로 우도를 미분하지 않고 이웃한 값을 견준다.

   $x = 0$이면 $p_m(0) = (1 - p)^m$이고 $m$이 커질수록 작아지므로 [[maximum-likelihood-estimator|최대우도추정값]]은 $1$ 하나뿐이다.

   $x \ge 1$이라 하자. $m < x$이면 우도가 $0$이고 $m \ge x$이면 양수이므로 $m \ge x$만 보면 된다. $x/p > x$이다. 1에 의해 우도는 $m + 1 < x/p$인 동안 커지고 $m + 1 > x/p$이면 작아진다.
   - $x/p$가 정수가 아니면, $x/p$보다 작은 가장 큰 정수 하나뿐이다. $x/p > x$이므로 이 정수는 $x$ 이상이다.
   - $x/p$가 정수이면 $x/p \ge x + 1$이고, $m + 1 = x/p$에서 우도가 같으므로 $x/p - 1$과 $x/p$ 둘이다.

3. $p = \tfrac13$, $x = 4$이면 $x/p = 12$이므로 $11$과 $12$이다. $p = \tfrac25$, $x = 3$이면 $x/p = 7.5$이므로 $7$이다.
:::

:::exercise[두 번 던진 동전이 다른지만 볼 때]
앞면이 나올 확률이 $\theta \in \Theta = (0, 1)$인 동전을 두 번 던져, 두 결과가 다르면 $1$, 같으면 $0$을 적는다. $p_\theta(1) = 2\theta(1 - \theta)$, $p_\theta(0) = 1 - 2\theta(1 - \theta)$이다.

1. 피셔 정보량을 구하고, 정보량이 $0$인 모수를 모두 찾아라.
2. 크기 $n$인 표본에서 $1$이 $k$번 나왔을 때 $\theta$의 최대우도추정값을 모두 구하여라.
3. $n = 1$이고 $0$이 나왔을 때, 우도함수의 도함수가 $0$인 모수를 찾고 그것이 최대우도추정값인지 말하여라.
4. $u(\theta) = \theta$에 일치하는 추정량의 열이 없음을 보여라.
:::

:::solution
$\phi(\theta) = 2\theta(1 - \theta)$로 두자. $\phi'(\theta) = 2(1 - 2\theta)$이고, $\phi$는 $(0, \tfrac12]$에서 순증가, $[\tfrac12, 1)$에서 순감소하며 값 전체는 $(0, \tfrac12]$이다. $\phi(\theta) = \phi(1 - \theta)$이다.

1. $p_\theta$는 성공 확률이 $\phi(\theta)$인 베르누이 분포이다. [[fisher-information|점수와 피셔 정보량]]의 (5)의 (i)과 (4)에 의해 정칙이고
   $$
   \begin{aligned}
   I(\theta) &= \frac{\phi'(\theta)^2}{\phi(\theta)(1 - \phi(\theta))} \\
   &= \frac{2(1 - 2\theta)^2}{\theta(1 - \theta)\bigl(\theta^2 + (1 - \theta)^2\bigr)}
   \end{aligned}
   $$
   이다. $1 - \phi(\theta) = \theta^2 + (1 - \theta)^2$을 썼다. $0$인 모수는 $\tfrac12$ 하나뿐이다.

2. 우도는 $\phi(\theta)^k(1 - \phi(\theta))^{n-k}$이다. $0 < t \le \tfrac12$에서 $g(t) = t^k(1 - t)^{n-k}$의 로그의 도함수는
   $$
   \frac{k}{t} - \frac{n - k}{1 - t} = \frac{k - nt}{t(1 - t)}
   $$
   이다.
   - $k = 0$이면 $g$는 순감소하고 $t$는 얼마든지 $0$에 가까울 수 있으므로 최댓값이 없다. 최대우도추정값은 없다.
   - $0 < k < n/2$이면 $g$는 $t = k/n$에서만 가장 크다. $2\theta(1 - \theta) = k/n$을 풀면 최대우도추정값은
     $$
     \frac12\Bigl(1 \pm \sqrt{1 - \frac{2k}{n}}\Bigr)
     $$
     두 개이다.
   - $k \ge n/2$이면 $t < \tfrac12$에서 $k - nt > 0$이므로 $g$는 $(0, \tfrac12]$에서 순증가하고 $t = \tfrac12$에서만 가장 크다. 최대우도추정값은 $\tfrac12$ 하나뿐이다.

3. 우도는 $1 - 2\theta + 2\theta^2$이고 도함수 $4\theta - 2$는 $\theta = \tfrac12$에서만 $0$이다. 그 값 $\tfrac12$은 우도의 가장 작은 값이다. 2의 $k = 0$인 경우이므로 최대우도추정값은 없다. [[maximum-likelihood-estimator|최대우도추정량]]의 (1)의 (v)는 최대우도추정값이면 도함수가 $0$이라는 말이고, 그 역은 말하지 않는다.

4. $(W_n)$이 $\theta$에 [[estimator-bias-and-mean-squared-error|일치한다]]고 하자. $\phi(\tfrac14) = \phi(\tfrac34)$이므로 모수 $\tfrac14$과 $\tfrac34$에서 표본의 확률은 모든 $n$에서 같다. 이 확률을 $P_n$으로 쓴다. 표본의 점마다 $|W_n - \tfrac14| \ge \tfrac14$이거나 $|W_n - \tfrac34| \ge \tfrac14$이다. 둘 다 아니면 $W_n < \tfrac12$이면서 $W_n > \tfrac12$이어야 하기 때문이다. 따라서 두 사건의 확률의 합은 $1$ 이상이다. 그런데 두 모수에서 일치하므로 $n$이 크면 두 확률이 모두 $\tfrac14$ 이하이고, 합은 $\tfrac12$ 이하여야 한다. 모순이다.

   이 모형은 [[statistical-model|식별가능]]하지 않으므로 표본을 늘려도 $\theta$와 $1 - \theta$를 가려낼 수 없다.
:::

:::exercise[기하분포의 두 후보 가리기]
$\Theta = \{\tfrac12, \tfrac{1}{50}\}$이고 $p_\theta$는 $\mathbb{N}$ 위의 기하분포 $g_\theta$이다. 크기 $n$인 표본의 모형에서 $x$에서의 최대우도추정값 전체의 집합을 $M_n(x)$로 쓴다.

1. $\tfrac12$과 $\tfrac{1}{50}$의 바타차리야 계수를 구하여라.
2. 두 모수 $\theta_0$ 가운데 어느 것이 참이어도 $P_{\theta_0}^{(n)}(M_n \ne \{\theta_0\}) \le \tfrac{1}{100}$임을 [[consistency-of-maximum-likelihood|최대우도추정의 일치성]]의 (2)로 보장할 수 있는 가장 작은 $n$을 구하여라.
3. $n = 1$일 때 두 모수에서 $P_{\theta_0}(M_1 \ne \{\theta_0\})$를 구하고 (2)의 어림과 견주어라.
:::

:::solution
1. $\sqrt{\tfrac12 \cdot \tfrac{1}{50}} = \tfrac{1}{10}$이고 $\sqrt{\tfrac12 \cdot \tfrac{49}{50}} = \tfrac{7}{10}$이므로
   $$
   \begin{aligned}
   \rho &= \sum_{x=1}^{\infty} \frac{1}{10}\Bigl(\frac{7}{10}\Bigr)^{x-1} \\
   &= \frac{1/10}{1 - 7/10} = \frac13
   \end{aligned}
   $$
   이다.

2. 두 분포가 다르므로 모형은 식별가능하고, 최대우도추정의 일치성의 (2)의 (i)에 의해 두 확률은 모두 $\rho^n = 3^{-n}$ 이하이다. $3^4 = 81 < 100 < 243 = 3^5$이므로 가장 작은 $n$은 $5$이다.

3. $x$에서 $\tfrac{1}{50}$의 우도를 $\tfrac12$의 우도로 나눈 값은 $\tfrac{1}{25}\bigl(\tfrac{49}{25}\bigr)^{x-1}$이다. $\bigl(\tfrac{49}{25}\bigr)^4 < 15$이고 $\bigl(\tfrac{49}{25}\bigr)^5 > 28$이므로 이 값은 $x \le 5$이면 $1$보다 작고 $x \ge 6$이면 $1$보다 크다. 따라서 $M_1(x)$는 $x \le 5$이면 $\{\tfrac12\}$, $x \ge 6$이면 $\{\tfrac{1}{50}\}$이다. [[geometric-distribution|기하분포]]의 (3)의 (i)에 의해 틀릴 확률은
   - $\theta_0 = \tfrac12$에서 $\bigl(\tfrac12\bigr)^5 = \tfrac{1}{32}$,
   - $\theta_0 = \tfrac{1}{50}$에서 $1 - \bigl(\tfrac{49}{50}\bigr)^5 \approx 0.096$

   이다. 둘 다 어림 $\tfrac13$보다 훨씬 작다. 2의 $n = 5$는 충분한 크기일 뿐이고, 실제로는 더 작은 $n$으로도 될 수 있다.
:::

:::exercise[포아송 평균의 제곱근]
$\Theta = (0, \infty)$이고 $\lambda_0 \in \Theta$라 하자. 자연수 $n$마다 포아송분포 $\psi_{\lambda_0}$에서 뽑은 크기 $n$인 표본을 생각하고 그 확률을 $P_n$, 표본평균을 $\overline{X}_n$으로 쓴다. $z$는 양의 실수이다.

1. $2\sqrt{n}\,\bigl(\sqrt{\overline{X}_n} - \sqrt{\lambda_0}\bigr)$이 $\Phi$로 분포수렴함을 보여라.
2. $\bigl|\sqrt{\overline{X}_n} - \sqrt{\lambda_0}\bigr| \le \tfrac{z}{2\sqrt{n}}$일 확률의 극한을 구하고, $\sqrt{\bar x} \ge \tfrac{z}{2\sqrt n}$일 때 이 부등식을 만족하는 $\lambda_0$의 구간을 적어라.
3. $n = 25$, $\bar{x} = 4$, $z = 2$일 때 2의 구간을 구하여라. 또 [[asymptotic-normality-in-an-exponential-family|최대우도추정의 점근 정규성]]의 (3)의 (ii)에서 $\eta = \ln\lambda$로 얻는 구간을 $\lambda$로 적어 견주어라.
:::

:::solution
[[exponential-family|지수족]]의 (5)의 (ii)에 의해 포아송분포의 자연모수는 $\eta = \ln\lambda$이고 $K(\eta) = e^\eta$이다. $\eta_0 = \ln\lambda_0$이면 $K''(\eta_0) = \lambda_0$이다. $K'(\eta) = e^\eta$의 값 전체는 $(0, \infty)$이고, $\overline{X}_n > 0$이면 $\hat\eta_n = \ln\overline{X}_n$이다.

1. $u(\eta) = e^{\eta/2}$으로 두면 $u'(\eta_0) = \tfrac12\sqrt{\lambda_0} \ne 0$이다. 최대우도추정의 점근 정규성의 (2)의 (i)에 의해
   $$
   \begin{aligned}
   &\frac{\sqrt{n\lambda_0}}{\tfrac12\sqrt{\lambda_0}}\bigl(u(\hat\eta_n) - u(\eta_0)\bigr) \\
   &\quad = 2\sqrt{n}\,\bigl(u(\hat\eta_n) - \sqrt{\lambda_0}\bigr)
   \end{aligned}
   $$
   은 $\Phi$로 분포수렴한다. $\overline{X}_n > 0$이면 $u(\hat\eta_n) = \sqrt{\overline{X}_n}$이고, $\overline{X}_n = 0$인 점에서의 값은 무엇이어도 되므로 $\sqrt{0} = 0$으로 두어도 된다.

2. [[convergence-in-distribution|연속인 누적분포함수로의 분포수렴]]의 (3)의 (ii)에 의해 극한은 $\Phi(z) - \Phi(-z)$이다. $\sqrt{\bar x} \ge \tfrac{z}{2\sqrt n}$이면 부등식의 양 끝이 $0$ 이상이므로 제곱하여
   $$
   \begin{aligned}
   &\Bigl(\sqrt{\bar{x}} - \frac{z}{2\sqrt{n}}\Bigr)^2 \le \lambda_0 \\
   &\quad \le \Bigl(\sqrt{\bar{x}} + \frac{z}{2\sqrt{n}}\Bigr)^2
   \end{aligned}
   $$
   을 얻는다. $\lambda_0 > 0$인 것만 본다. 구간의 두 끝을 정하는 데 $\sqrt{\lambda_0}$의 폭 $z/\sqrt{n}$이 $\bar x$에 따르지 않는다.

3. $\sqrt{\bar{x}} = 2$이고 $\tfrac{z}{2\sqrt{n}} = \tfrac15$이므로 구간은 $[1.8^2, 2.2^2] = [3.24, 4.84]$이다. 점근 정규성의 (3)의 (ii)의 부등식은 $|\ln\bar{x} - \eta_0| \le \tfrac{z}{\sqrt{n\bar{x}}} = \tfrac{2}{10}$이므로 $\lambda_0$의 구간은 $[4e^{-1/5}, 4e^{1/5}]$, 약 $[3.27, 4.89]$이다. 두 구간은 조금 다르지만 포함할 확률의 극한은 같다.
:::
