---
written_by: Claude
status: reviewed
sources:
  - ref: guney-theory-of-statistics
    loc: "Theorem 10.9 (p.78, 증명 p.79) — 문제 '0 의 불편추정량과 상관없는 추정량'의 1, 2와 발상이 겹친다(불편추정량에 0 의 불편추정량의 상수배를 더해 보는 것). 이 문제는 0 의 불편추정량의 분산이 일부 모수에서만 있는 경우까지 다루고, 3에서 합에 쓴다"
  - ref: guney-theory-of-statistics
    loc: "Remark 10.10 (p.79) — 문제 '완비 충분통계량과 최소충분통계량'의 2의 주장과 겹치고, 거꾸로는 성립하지 않는다는 말도 있다. 이 문제는 이산형에서 지시함수를 고쳐 2를 증명하고, 3의 예로 모수가 둘인 포아송 모형을 쓴다"
added: 2026-12-29
---

:::exercise[구간 위의 거듭제곱 밀도]
$\Theta = (0, \infty)$이고 $x \in (0, 1)$에서 $p_\theta(x) = \theta x^{\theta - 1}$이라 하자.

1. $(p_\theta)$가 $h(x) = 1/x$, $T(x) = \ln x$, $\eta(\theta) = \theta$인 자연 꼴의 한 모수 지수족임을 보이고, 자연모수 집합과 정규화 함수를 구하여라.
2. $\mathbb{E}_\theta(\ln X)$와 $\operatorname{Var}_\theta(\ln X)$를 구하여라. 여기서 $X(x) = x$이다.
3. 크기 $n$인 표본의 모형에서 $1/\theta$의 최소분산 불편추정량을 구하고 그 분산을 구하여라.
:::

:::solution
1. $h$와 $T$는 $(0, 1)$에서 연속이고 $h > 0$이다. 실수 $\eta$에서 $h(x)\,e^{\eta T(x)} = x^{\eta - 1}$이므로 [[p-integrals|p-적분]]의 (2)에 의해
   $$
   Z(\eta) = \int_{(0,1)} x^{\eta - 1}\,dx
   $$
   는 $\eta > 0$이면 $1/\eta$이고 $\eta \le 0$이면 $\infty$이다. 따라서 자연모수 집합은 $(0, \infty)$이고 $K(\eta) = -\ln \eta$이다. $h(x)\,e^{\theta\ln x - K(\theta)} = x^{-1}x^\theta\,\theta = p_\theta(x)$이므로 [[exponential-family|지수족]]의 (1)의 (i)에 의해 $(p_\theta)$는 통계모형이고 자연 꼴의 지수족이다.

2. 지수족의 (4)의 (i)에 의해
   $$
   \begin{aligned}
   \mathbb{E}_\theta(\ln X) &= K'(\theta) = -\frac1\theta, \\
   \operatorname{Var}_\theta(\ln X) &= K''(\theta) = \frac{1}{\theta^2}
   \end{aligned}
   $$
   이다.

3. 지수족의 (2)에 의해 표본의 모형은 $T_n(x) = \ln x_1 + \cdots + \ln x_n$을 자연통계량으로 하는 지수족이고, 자연모수 전체의 집합 $(0, \infty)$는 열린집합이다. $\delta(t) = -t/n$은 $\mathbb{R}$에서 연속이다. 2와 [[estimator-bias-and-mean-squared-error|추정량의 편향과 평균제곱오차]]의 (3)의 (i)에 의해
   $$
   \delta(T_n) = -\frac1n\sum_{i=1}^{n} \ln x_i
   $$
   는 $1/\theta$의 불편추정량이고 분산은 $1/(n\theta^2)$이다. [[lehmann-scheffe-theorem|레만–셰페 정리]]의 (4)의 (ii)를 $S = \mathbb{R}$에 쓰면 이것이 최소분산 불편추정량이다.
:::

:::exercise[로그 급수로 만든 분포]
$\Theta = (0, 1)$이고 자연수 $x$에서
$$
p_\theta(x) = \frac{1}{-\ln(1 - \theta)} \cdot \frac{\theta^x}{x}
$$
이라 하자. $L = -\ln(1 - \theta)$로 쓰면 $L > 0$이다.

1. $(p_\theta)$가 $\mathbb{N}$ 위의 이산형 통계모형이고, $h(x) = 1/x$, $T(x) = x$, $\eta(\theta) = \ln \theta$인 한 모수 지수족임을 보여라. 자연모수 집합과 정규화 함수를 구하여라.
2. $\mathbb{E}_\theta(T) = \dfrac{\theta}{(1 - \theta)L}$이고 $\operatorname{Var}_\theta(T) = \dfrac{\theta(L - \theta)}{(1 - \theta)^2L^2}$임을 보여라.
3. $\theta = \tfrac12$일 때의 두 값을 구하여라.
:::

:::solution
1. $\eta < 0$이면 $0 < e^\eta < 1$이고 [[logarithm-power-series|로그함수의 멱급수]]의 (1)에 $-e^\eta$을 넣으면
   $$
   Z(\eta) = \sum_{x=1}^{\infty} \frac{e^{\eta x}}{x} = -\ln(1 - e^\eta)
   $$
   이고 이것은 양의 실수이다. $\eta \ge 0$이면 각 항이 $1/x$ 이상이므로 $Z(\eta) = \infty$이다. 따라서 자연모수 집합은 $(-\infty, 0)$이고 $K(\eta) = \ln\bigl(-\ln(1 - e^\eta)\bigr)$이다. $\eta = \ln\theta$를 넣으면 $Z(\ln\theta) = L$이고 $h(x)\,e^{x\ln\theta - K(\ln\theta)} = \tfrac{\theta^x}{xL} = p_\theta(x)$이다. [[exponential-family|지수족]]의 (1)의 (i)에 의해 $(p_\theta)$는 통계모형이고 지수족이다.

2. 모수를 $\eta \in (-\infty, 0)$으로 바꾼 자연 꼴에 지수족의 (4)의 (i)을 쓴다. $\ell(\eta) = -\ln(1 - e^\eta)$로 두면 $K = \ln \ell$이고
   $$
   \begin{aligned}
   \ell'(\eta) &= \frac{e^\eta}{1 - e^\eta}, \\
   \ell''(\eta) &= \frac{e^\eta}{(1 - e^\eta)^2}
   \end{aligned}
   $$
   이다. $K' = \ell'/\ell$, $K'' = \ell''/\ell - (\ell'/\ell)^2$이므로 $e^\eta = \theta$, $\ell = L$을 넣으면
   $$
   \begin{aligned}
   \mathbb{E}_\theta(T) &= \frac{\theta}{(1 - \theta)L}, \\
   \operatorname{Var}_\theta(T) &= \frac{\theta}{(1 - \theta)^2L} \\
   &\quad - \frac{\theta^2}{(1 - \theta)^2L^2} \\
   &= \frac{\theta(L - \theta)}{(1 - \theta)^2L^2}
   \end{aligned}
   $$
   이다.

3. $L = \ln 2$이므로 기댓값은 $\dfrac{1}{\ln 2}$이고 분산은 $\dfrac{2\ln 2 - 1}{(\ln 2)^2}$이다.
:::

:::exercise[모수가 유한 개인 포아송 모형]
$m$은 자연수이고 $\Theta = \{\lambda_1, \dots, \lambda_m\}$은 서로 다른 양의 실수 $m$개로 이루어진 집합이다. $T$는 모든 $\lambda \in \Theta$에서 포아송분포 $\psi_\lambda$를 따르고 값이 $\mathbb{Z}_{\ge 0}$에 있는 이산형 통계모형의 통계량이라 하자.

1. $\Theta = \{1, 3\}$일 때, 모든 $\lambda \in \Theta$에서 $\mathbb{E}_\lambda(g(T)) = 0$이고 $g(2) = 2$이며 $j \ge 3$에서 $g(j) = 0$인 $g : \mathbb{Z}_{\ge 0} \to \mathbb{R}$를 구하여라.
2. 일반의 $m$에서 $T$가 완비가 아님을 보여라.
3. $p_\lambda = \psi_\lambda$인 모형의 크기 $n$인 표본의 모형에서 $R(x) = x(1) + \cdots + x(n)$도 이 $\Theta$에 대하여 완비가 아님을 보여라.
:::

:::solution
1. 기댓값은 $e^{-\lambda}\bigl(g(0) + g(1)\lambda + g(2)\tfrac{\lambda^2}{2}\bigr)$이므로, 괄호 안이 $(\lambda - 1)(\lambda - 3) = \lambda^2 - 4\lambda + 3$이 되게 하면 된다. $g(0) = 3$, $g(1) = -4$, $g(2) = 2$이다. $\lambda = 1$에서 $3 - 4 + 1 = 0$이고 $\lambda = 3$에서 $3 - 12 + 9 = 0$이다.

2. 다항식 $(\lambda - \lambda_1) \cdots (\lambda - \lambda_m)$을 전개한 것을 $c_0 + c_1\lambda + \cdots + c_m\lambda^m$이라 하자. $c_m = 1$이다. $0 \le j \le m$이면 $g(j) = j!\,c_j$, $j > m$이면 $g(j) = 0$으로 두자. $g$는 유계이므로 $g(T)$의 기댓값이 있고, 모든 $\lambda \in \Theta$에서
   $$
   \begin{aligned}
   \mathbb{E}_\lambda(g(T)) &= \sum_{j=0}^{m} j!\,c_j \cdot \frac{e^{-\lambda}\lambda^j}{j!} \\
   &= e^{-\lambda}\sum_{j=0}^{m} c_j\lambda^j = 0
   \end{aligned}
   $$
   이다. 그러나 $g(m) = m! \ne 0$이고 $P_\lambda(T = m) > 0$이므로 [[complete-statistic|완비 통계량]]의 (1)의 (i)에 의해 $T$는 완비가 아니다.

3. [[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 (2)에 의해 $R$는 $\psi_{n\lambda}$를 따른다. $n\lambda_1, \dots, n\lambda_m$도 서로 다른 양의 실수 $m$개이므로, 이 수들로 2처럼 만든 $g$에 대하여 모든 $\lambda \in \Theta$에서 $\mathbb{E}_\lambda(g(R)) = 0$이고 $g(m) \ne 0$이다. $P_\lambda(R = m) > 0$이므로 $R$는 완비가 아니다. 관측을 늘려도 모수가 유한 개이면 완비가 되지 않는다.
:::

:::exercise[기하표본에서 꼬리확률의 추정]
$\Theta = (0, 1)$이고 $p_\theta$는 $\mathbb{N}$ 위의 기하분포 $g_\theta$이다. $m$은 자연수이고, 추정할 양은 관측 하나가 $m$보다 클 확률 $u(\theta) = (1 - \theta)^m$이다. 크기 $n$인 표본의 모형에서 $T(x) = x(1) + \cdots + x(n)$이라 하자. $t < n + m$인 자연수 $t$에서는 $\delta(t) = 0$으로, $t \ge n + m$인 자연수 $t$에서는
$$
\delta(t) = \frac{C(t - m - 1, n - 1)}{C(t - 1, n - 1)}
$$
로 두자.

1. $T$가 완비 충분통계량임을 보여라.
2. $\delta(T)$가 $u$의 최소분산 불편추정량임을 보여라.
3. $n = 1$일 때와, $n \ge 2$이고 $m = 1$일 때 $\delta(T)$를 간단히 하여라.
:::

:::solution
$q = 1 - \theta$로 쓴다.

1. [[exponential-family|지수족]]의 (5)의 (iii)에 의해 기하분포는 $T(x) = x$를 자연통계량으로 하는 지수족이고 자연모수 전체의 집합은 열린구간 $(-\infty, 0)$이다. [[completeness-of-exponential-families|지수족의 완비성]]의 (3)에 의해 $T$는 완비 충분통계량이다.

2. $t \ge n$이면 [[sums-of-binomial-poisson-geometric|이항·포아송·기하 확률변수의 합]]의 (4)의 (ii)에 의해 $P_\theta(T = t) = C(t - 1, n - 1)\,\theta^nq^{t-n}$이다. $\delta \ge 0$이므로 $s = t - m$으로 바꾸어 더하면
   $$
   \begin{aligned}
   &\mathbb{E}_\theta(\delta(T)) \\
   &\ = \sum_{t \ge n + m} C(t - m - 1, n - 1) \\
   &\qquad \cdot \theta^nq^{t-n} \\
   &\ = q^m\sum_{s \ge n} C(s - 1, n - 1) \\
   &\qquad \cdot \theta^nq^{s-n} \\
   &\ = q^m
   \end{aligned}
   $$
   이다. 마지막 합은 $T$의 값의 확률을 모두 더한 것이므로 $1$이다. 곧 $\delta(T)$는 $u$의 불편추정량이다. 파스칼 규칙에 의해 $C(j, n - 1) \le C(j + 1, n - 1)$이므로 $0 \le \delta \le 1$이고, 모든 $\theta$에서 $\delta(T)$의 분산이 있다. [[lehmann-scheffe-theorem|레만–셰페 정리]]의 (2)의 (iii)에 의해 $\delta(T)$는 최소분산 불편추정량이다.

3. $n = 1$이면 두 이항계수가 모두 $1$이므로 $\delta(T)$는 $x(1) > m$이면 $1$, 아니면 $0$이다. 관측이 하나이면 $m$보다 큰지 보는 것이 가장 좋은 불편추정량이다.

   $n \ge 2$이고 $m = 1$이라 하자. [[binomial-coefficient|이항계수]]의 (4)에 의해 $(n - 1)\,C(t - 1, n - 1) = (t - 1)\,C(t - 2, n - 2)$이고, 파스칼 규칙에 의해 $C(t - 2, n - 1) = C(t - 1, n - 1) - C(t - 2, n - 2)$이다. 따라서 $t \ge n + 1$에서
   $$
   \delta(t) = 1 - \frac{n - 1}{t - 1} = \frac{t - n}{t - 1}
   $$
   이고, $t = n$에서도 이 식의 값은 $\delta(n) = 0$과 같다. 곧 $\delta(T) = \tfrac{T - n}{T - 1}$이다.
:::

:::exercise[정규표본에서 표준편차의 추정]
$n \ge 2$이고 $\Theta = \mathbb{R} \times (0, \infty)$, $p_{\mu,\sigma} = \varphi_{\mu,\sigma^2}$이다. 크기 $n$인 표본의 모형에서 $\overline{X}_n$과 $V_n$은 표본평균과 표본분산이고
$$
c_n = \sqrt{\frac{n - 1}{2}} \cdot \frac{\Gamma((n-1)/2)}{\Gamma(n/2)}
$$
이라 하자. $b$는 실수이다.

1. $\overline{X}_n + b\,c_n\sqrt{V_n}$이 $\mu + b\sigma$의 최소분산 불편추정량임을 보여라.
2. 그 분산이 $\sigma^2\Bigl(\dfrac1n + b^2(c_n^2 - 1)\Bigr)$임을 보여라.
3. $n = 2$일 때 $\sigma$의 최소분산 불편추정량과 그 분산을 구하여라.
:::

:::solution
1. [[normal-sample-theorem|정규표본의 표본평균과 표본분산]]의 (1)과 (5)의 (ii)에 의해 $\mathbb{E}(\overline{X}_n) = \mu$이고 $\mathbb{E}(\sqrt{V_n}) = \sigma/c_n$이다. 따라서 주어진 통계량은 $\mu + b\sigma$의 불편추정량이다. $\overline{X}_n$과 $\sqrt{V_n}$의 분산이 있으므로 이 추정량의 분산도 있다.

   [[exponential-family|지수족]]의 (6)의 (i)과 (2)에 의해 표본의 모형은
   $$
   T_n(x) = \Bigl(\sum_{i=1}^{n} x_i,\ \sum_{i=1}^{n} x_i^2\Bigr)
   $$
   을 자연통계량으로 하는 지수족이고, 자연모수 전체의 집합 $\{\eta \in \mathbb{R}^2 : \eta_2 < 0\}$은 열린집합이다. $\sum_{i=1}^{n} (x_i - \overline{X}_n)^2 = \sum_{i=1}^{n} x_i^2 - \tfrac1n\bigl(\sum_{i=1}^{n} x_i\bigr)^2$이므로, $t \in \mathbb{R}^2$에서
   $$
   \begin{aligned}
   v(t) &= \frac{\max(t_2 - t_1^2/n,\ 0)}{n - 1}, \\
   \delta(t) &= \frac{t_1}{n} + b\,c_n\sqrt{v(t)}
   \end{aligned}
   $$
   으로 두면 $\delta(T_n) = \overline{X}_n + b\,c_n\sqrt{V_n}$이다. $\delta$는 $\mathbb{R}^2$에서 연속이므로 [[lehmann-scheffe-theorem|레만–셰페 정리]]의 (4)의 (ii)를 $S = \mathbb{R}^2$에 쓰면 이것이 최소분산 불편추정량이다.

2. $\mathbb{E}(V_n) = \sigma^2$이므로
   $$
   \begin{aligned}
   \operatorname{Var}(c_n\sqrt{V_n}) &= c_n^2\Bigl(\sigma^2 - \frac{\sigma^2}{c_n^2}\Bigr) \\
   &= \sigma^2(c_n^2 - 1)
   \end{aligned}
   $$
   이다. $V_n = 0$인 점들은 뺄 수 있는 집합이고, 그 밖에서 정규표본의 표본평균과 표본분산의 (3)에 의해 $\overline{X}_n$과 $V_n$은 독립이다. [[independence-and-samples-with-densities|밀도의 뜻으로 독립인 통계량과 표본]]의 (4)의 (ii)에 의해 합의 분산은 분산의 합이고, $\operatorname{Var}(\overline{X}_n) = \sigma^2/n$이므로 구하는 식을 얻는다.

3. $b = 1$로 두고 1의 $\delta$에서 $t_1/n$을 뺀 연속함수에 레만–셰페 정리의 (4)의 (ii)를 쓰면, 모든 $n \ge 2$에서 $c_n\sqrt{V_n}$은 $\sigma$의 최소분산 불편추정량이고 분산은 $\sigma^2(c_n^2 - 1)$이다. $n = 2$이면 [[gamma-of-one-half|감마함수의 1/2 에서의 값]]의 (1)에 의해 $c_2 = \sqrt{\tfrac12} \cdot \sqrt\pi = \sqrt{\pi/2}$이고 $V_2 = \tfrac12(x_1 - x_2)^2$이므로
   $$
   c_2\sqrt{V_2} = \frac{\sqrt\pi}{2}\,|x_1 - x_2|
   $$
   이고 분산은 $\bigl(\tfrac\pi2 - 1\bigr)\sigma^2$이다.
:::

:::exercise[0 의 불편추정량과 상관없는 추정량]
이산형 통계모형 $(p_\theta)$에서 $W$를 $u$의 불편추정량이라 하고, 모든 $\theta$에서 $W$의 분산이 있다고 하자. 다음 조건을 (가)라 하자.

(가) 상수 $0$의 모든 불편추정량 $D$와, $D$의 분산이 있는 모든 $\theta$에서 $\operatorname{Cov}_\theta(W, D) = 0$이다.

1. $W$가 $u$의 최소분산 불편추정량이면 (가)가 성립함을 보여라.
2. (가)가 성립하면 $W$가 $u$의 최소분산 불편추정량임을 보여라.
3. $W_1$, $W_2$가 각각 $u_1$, $u_2$의 최소분산 불편추정량이면 $W_1 + W_2$가 $u_1 + u_2$의 최소분산 불편추정량임을 보여라.
:::

:::solution
1. $D$가 $0$의 불편추정량이고 $\theta$에서 $D$의 분산이 있다고 하자. 실수 $c$마다 $W + cD$는 $u$의 불편추정량이고 $\theta$에서 분산이 있으므로, [[covariance-and-correlation|공분산과 상관계수]]의 (3)에 의해
   $$
   \begin{aligned}
   0 &\le \operatorname{Var}_\theta(W + cD) - \operatorname{Var}_\theta(W) \\
   &= 2c\operatorname{Cov}_\theta(W, D) \\
   &\quad + c^2\operatorname{Var}_\theta(D)
   \end{aligned}
   $$
   이다. $C = \operatorname{Cov}_\theta(W, D)$, $v = \operatorname{Var}_\theta(D)$로 두자. $c = -C/(v + 1)$을 넣으면 오른쪽은
   $$
   \begin{aligned}
   &\frac{-2C^2(v + 1) + C^2v}{(v + 1)^2} \\
   &\quad = -\frac{C^2(v + 2)}{(v + 1)^2}
   \end{aligned}
   $$
   이다. 이것이 $0$ 이상이므로 $C = 0$이다.

2. $W'$이 $u$의 불편추정량이고 $\theta$에서 $W'$의 분산이 있다고 하자. $D = W' - W$는 $0$의 불편추정량이고 $\theta$에서 분산이 있으므로 (가)에 의해
   $$
   \begin{aligned}
   &\operatorname{Var}_\theta(W') = \operatorname{Var}_\theta(W + D) \\
   &\quad = \operatorname{Var}_\theta(W) + \operatorname{Var}_\theta(D) \\
   &\quad \ge \operatorname{Var}_\theta(W)
   \end{aligned}
   $$
   이다. 이 $D$는 다른 모수에서는 분산이 없을 수도 있다. 그래서 (가)에서 $D$의 분산이 모든 모수에서 있다고 요구하지 않았다.

3. $W_1 + W_2$는 $u_1 + u_2$의 불편추정량이고 모든 $\theta$에서 분산이 있다. $D$가 $0$의 불편추정량이고 $\theta$에서 $D$의 분산이 있으면 1에 의해
   $$
   \begin{aligned}
   &\operatorname{Cov}_\theta(W_1 + W_2, D) \\
   &\quad = \operatorname{Cov}_\theta(W_1, D) \\
   &\qquad + \operatorname{Cov}_\theta(W_2, D) \\
   &\quad = 0
   \end{aligned}
   $$
   이다. 2에 의해 $W_1 + W_2$는 최소분산 불편추정량이다. 완비 충분통계량이 없는 모형에서도 성립한다.
:::

:::exercise[완비 충분통계량과 최소충분통계량]
$(p_\theta)$를 이산형 통계모형, $T : \mathcal{X} \to S$를 완비 충분통계량, $T_*$를 최소충분통계량이라 하자. $\mathcal{X}_+$는 확률이 양수인 모수가 있는 점 전체의 집합이다.

1. $s \in S$라 하고, $T(x) = s$이면 $W(x) = 1$, 아니면 $W(x) = 0$이라 하자. $W$를 $T_*$로 고친 추정량 $\delta(T_*)$가 $\mathcal{X}_+$의 모든 점에서 $W$와 같음을 보여라.
2. $T$가 최소충분통계량임을 보여라.
3. 최소충분통계량이지만 완비가 아닌 통계량의 예를 들어라.
:::

:::solution
1. $W$의 값이 $0$ 이상 $1$ 이하이므로 $\delta$의 값도 그렇다. [[minimal-sufficient-statistic|최소충분통계량]]의 (1)에 의해 $\mathcal{X}_+$의 모든 점 $x$에서 $T_*(x) = r(T(x))$인 함수 $r : T(\mathcal{X}_+) \to T_*(\mathcal{X}_+)$가 있다. $t \in T(\mathcal{X}_+)$에서 $\chi(t)$를 $t = s$이면 $1$, 아니면 $0$이라 하고
   $$
   g(t) = \chi(t) - \delta(r(t))
   $$
   로, $T(\mathcal{X}_+)$에 속하지 않는 $t \in S$에서는 $g(t) = 0$으로 두자. $\mathcal{X}_+$ 위에서 $g(T) = W - \delta(T_*)$이고, $\mathcal{X}_+$에 속하지 않는 점의 확률은 모든 모수에서 $0$이다. [[rao-blackwell-theorem|라오–블랙웰 정리]]의 (2)에 의해 모든 $\theta$에서
   $$
   \begin{aligned}
   \mathbb{E}_\theta(g(T)) &= \mathbb{E}_\theta(W) - \mathbb{E}_\theta(\delta(T_*)) \\
   &= 0
   \end{aligned}
   $$
   이다. $g$는 유계이고 $T$는 완비이므로 [[complete-statistic|완비 통계량]]의 (1)의 (i)에 의해, $P_\theta(T = t) > 0$인 $\theta$가 있는 모든 $t$에서 $g(t) = 0$이다. $x \in \mathcal{X}_+$이면 $T(x)$는 그런 $t$이므로 $W(x) = \delta(T_*(x))$이다.

2. $T$는 충분통계량이다. $U$가 충분통계량이고 $x, y \in \mathcal{X}_+$에서 $U(x) = U(y)$라 하자. $T_*$가 최소충분통계량이므로 $T_*(x) = T_*(y)$이다. 1을 $s = T(x)$에 쓰면
   $$
   \begin{aligned}
   W(y) &= \delta(T_*(y)) = \delta(T_*(x)) \\
   &= W(x) = 1
   \end{aligned}
   $$
   이므로 $T(y) = s = T(x)$이다. 따라서 $T$는 최소충분통계량이다.

3. $\Theta = \{1, 3\}$이고 $p_\lambda$가 포아송분포 $\psi_\lambda$인 모형에서 $T(x) = x$라 하자. 관측이 하나인 표본으로 보면 최소충분통계량의 (7)의 (ii)에 의해 $T$는 최소충분통계량이다. 그러나 $g(0) = 3$, $g(1) = -4$, $g(2) = 2$이고 $j \ge 3$에서 $g(j) = 0$이면 두 모수에서 모두 $\mathbb{E}_\lambda(g(T)) = e^{-\lambda}(\lambda - 1)(\lambda - 3) = 0$인데 $g$는 확률이 양수인 점에서 $0$이 아니다. 따라서 $T$는 완비가 아니다. 이 모형에는 완비 충분통계량이 아예 없다. $T'$이 완비 충분통계량이라면 2에 의해 $T'$은 최소충분통계량이고, 최소충분통계량의 (6)에 의해 $T$는 $T'$의 함수이므로 완비 통계량의 (4)의 (i)에 의해 $T$도 완비여야 하기 때문이다.
:::
