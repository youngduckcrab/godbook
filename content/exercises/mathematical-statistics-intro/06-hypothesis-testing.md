---
written_by: Claude
status: reviewed
sources:
  - ref: guney-theory-of-statistics
    loc: "Example 15.8 (p.124) — 문제 '포아송 관측 하나의 우도비 검정'과 겹친다(포아송 평균의 양쪽 가설에서 우도비 통계량의 로그를 적은 식). 이 문제는 관측이 하나일 때 기각역과 크기를 셈하고, 관측이 0 일 때를 따로 다룬다"
added: 2026-12-29
---

:::exercise[표로 주어진 두 분포]
$\{1, 2, 3, 4, 5\}$ 위의 두 분포 $p_0$, $p_1$이 다음과 같다.

| $x$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $20\,p_0(x)$ | 1 | 2 | 3 | 4 | 10 |
| $20\,p_1(x)$ | 4 | 4 | 3 | 6 | 3 |

$H_0 : j = 0$ 대 $H_1 : j = 1$을 생각한다.

1. 다섯 점의 우도비를 구하여라.
2. 유의수준 $\tfrac{1}{10}$인 최강력검정을 하나 구하고 검정력을 셈하여라.
3. 유의수준 $\tfrac{1}{10}$인 임의화하지 않은 검정 가운데 검정력이 가장 큰 것을 모두 구하여라.
:::

:::solution
1. $\operatorname{LR}$의 값은 $x = 1, 2, 3, 4, 5$에서 차례로 $4$, $2$, $1$, $\tfrac32$, $\tfrac{3}{10}$이다.

2. 우도비가 큰 순서는 $1, 2, 4, 3, 5$이다. $p_0(1) = \tfrac{1}{20} < \tfrac{1}{10} < \tfrac{3}{20} = p_0(1) + p_0(2)$이므로 문턱을 $k = 2$로 두고 $x = 2$에서 임의화한다. $\tfrac{1}{20} + \gamma \cdot \tfrac{2}{20} = \tfrac{1}{10}$에서 $\gamma = \tfrac12$이다. $\tau(1) = 1$, $\tau(2) = \tfrac12$이고 나머지 점에서 $0$인 검정은 문턱이 $2$인 네이만–피어슨 꼴이고 크기가 $\tfrac{1}{10}$이므로, [[neyman-pearson-lemma|네이만–피어슨 보조정리]]의 (2)의 (i)에 의해 유의수준 $\tfrac{1}{10}$인 최강력검정이다. 검정력은 $\tfrac{4}{20} + \tfrac12 \cdot \tfrac{4}{20} = \tfrac{3}{10}$이다.

3. 기각역 $R$는 $20\,p_0$의 값의 합이 $2$ 이하여야 하므로 $\emptyset$, $\{1\}$, $\{2\}$뿐이다. 검정력은 차례로 $0$, $\tfrac15$, $\tfrac15$이므로 기각역이 $\{1\}$인 것과 $\{2\}$인 것 둘이다. 임의화를 허락한 2의 $\tfrac{3}{10}$보다 작다.
:::

:::exercise[두 오류의 확률의 합]
$(p_0, p_1)$은 표본공간이 $\mathcal{X}$인 이산형 통계모형이고, $H_0 : j = 0$ 대 $H_1 : j = 1$의 검정 $\tau$에 대하여 두 오류의 확률의 합을 $e(\tau) = \mathbb{E}_0(\tau) + 1 - \mathbb{E}_1(\tau)$로 쓴다.

1. 모든 검정 $\tau$에서
   $$
   e(\tau) \ge \sum_{x \in \mathcal{X}} \min\{p_0(x), p_1(x)\}
   $$
   임을 보이고, 등호가 성립하는 검정을 하나 찾아라.
2. 앞 문제의 두 분포에서 이 최솟값을 구하여라.
3. $\rho$가 $p_0$과 $p_1$의 바타차리야 계수이면, 크기 $n$인 표본의 모형에서 $e(\tau) \le \rho^n$인 검정 $\tau$가 있음을 보여라.
:::

:::solution
1. $R = \{p_1 > p_0\}$이라 하고 $\tau_R = \chi_R$로 두자. $\tau_R$는 문턱이 $1$인 네이만–피어슨 꼴이므로 [[neyman-pearson-lemma|네이만–피어슨 보조정리]]의 (1)에서 $k = 1$로 두면 모든 검정 $\tau$에서 $\mathbb{E}_1(\tau) - \mathbb{E}_0(\tau) \le \mathbb{E}_1(\tau_R) - \mathbb{E}_0(\tau_R)$, 곧 $e(\tau) \ge e(\tau_R)$이다. $R$ 위에서 $\min\{p_0, p_1\} = p_0$이고 $R$ 밖에서 $\min\{p_0, p_1\} = p_1$이므로
   $$
   \begin{aligned}
   e(\tau_R) &= P_0(R) + P_1(\mathcal{X} - R) \\
   &= \sum_{x \in \mathcal{X}} \min\{p_0(x), p_1(x)\}
   \end{aligned}
   $$
   이다. 기각역이 $\{p_1 > p_0\}$인 검정에서 등호가 성립한다.

2. 작은 쪽의 값은 차례로 $1, 2, 3, 4, 3$을 $20$으로 나눈 것이므로 합은 $\tfrac{13}{20}$이다.

3. $a, b \ge 0$이면 $\min\{a, b\} \le \sqrt{ab}$이다. 표본의 모형에 1을 쓰면, 두 함수 $p_0^{(n)}$, $p_1^{(n)}$에 대한 1의 검정 $\tau$에서
   $$
   \begin{aligned}
   &e(\tau) \\
   &\ = \sum_{x \in \mathcal{X}^n} \min\{p_0^{(n)}(x), p_1^{(n)}(x)\} \\
   &\ \le \sum_{x \in \mathcal{X}^n} \sqrt{p_0^{(n)}(x)\,p_1^{(n)}(x)}
   \end{aligned}
   $$
   이다. 오른쪽은 표본의 모형의 바타차리야 계수이고 [[consistency-of-maximum-likelihood|최대우도추정의 일치성]]의 (1)의 (ii)에 의해 $\rho^n$이다. $P_0 \ne P_1$이면 (1)의 (i)에 의해 $\rho < 1$이므로, 표본을 늘리면 두 오류의 확률을 한꺼번에 얼마든지 작게 할 수 있다.
:::

:::exercise[유의수준에 따른 검정력의 모양]
$(p_0, p_1)$은 이산형 통계모형이다. $0 \le \alpha \le 1$인 $\alpha$마다 $H_0 : j = 0$ 대 $H_1 : j = 1$의 유의수준 $\alpha$인 최강력검정의 검정력을 $\beta(\alpha)$로 쓴다.

1. 모든 $\alpha \in [0, 1]$에서 $\beta(\alpha)$가 정해지고, $\beta$가 단조증가임을 보여라.
2. $\beta$가 $[0, 1]$에서 오목함을 보여라.
3. $0 < \alpha < \alpha' \le 1$이면 $\dfrac{\beta(\alpha')}{\alpha'} \le \dfrac{\beta(\alpha)}{\alpha}$임을 보여라.
:::

:::solution
1. 최강력검정은 $\alpha > 0$이면 [[neyman-pearson-lemma|네이만–피어슨 보조정리]]의 (3)의 (i)에 의해, $\alpha = 0$이면 (3)의 (iv)에 의해 있다. 최강력검정의 정의에 의해 $\beta(\alpha)$는 유의수준 $\alpha$인 모든 검정의 검정력 가운데 가장 큰 수이므로 어느 최강력검정으로 셈해도 같다. $\alpha \le \alpha'$이면 유의수준 $\alpha$인 검정은 유의수준 $\alpha'$인 검정이기도 하므로 $\beta(\alpha) \le \beta(\alpha')$이다.

2. $\alpha, \alpha' \in [0, 1]$이고 $0 \le s \le 1$이라 하자. $\tau$와 $\tau'$이 각각 유의수준 $\alpha$, $\alpha'$인 최강력검정이라 하고 $\tau'' = s\tau + (1 - s)\tau'$으로 두자. [[statistical-test|가설과 검정]]의 (1)의 (iii)에 의해 $\tau''$은 검정이고
   $$
   \begin{aligned}
   &\mathbb{E}_0(\tau'') \\
   &\ = s\,\mathbb{E}_0(\tau) + (1 - s)\,\mathbb{E}_0(\tau') \\
   &\ \le s\alpha + (1 - s)\alpha', \\
   &\mathbb{E}_1(\tau'') \\
   &\ = s\,\beta(\alpha) + (1 - s)\,\beta(\alpha')
   \end{aligned}
   $$
   이다. $\tau''$은 유의수준 $s\alpha + (1-s)\alpha'$인 검정이므로 $\beta(s\alpha + (1 - s)\alpha') \ge s\,\beta(\alpha) + (1 - s)\,\beta(\alpha')$이다. 곧 $\beta$는 [[convex-function|오목]]하다.

3. $s = \alpha/\alpha'$으로 두면 $0 < s < 1$이고 $\alpha = s\alpha' + (1 - s) \cdot 0$이다. 2와 $\beta(0) \ge 0$에 의해
   $$
   \begin{aligned}
   \beta(\alpha) &\ge s\,\beta(\alpha') + (1 - s)\,\beta(0) \\
   &\ge \frac{\alpha}{\alpha'}\,\beta(\alpha')
   \end{aligned}
   $$
   이고, 양변을 $\alpha$로 나누면 된다. 유의수준을 두 배로 늘려도 검정력은 두 배를 넘지 못한다.
:::

:::exercise[처음 성공할 때까지의 횟수로 하는 검정]
$\Theta = (0, 1)$이고 $p_\theta$는 $\mathbb{N}$ 위의 기하분포 $g_\theta$이며 관측은 $x$ 하나이다. $0 < \theta_0 < 1$이라 하자.

1. $m$이 자연수일 때 기각역이 $\{x \in \mathbb{N} : x > m\}$인 검정이 $H_0 : \theta \ge \theta_0$ 대 $H_1 : \theta < \theta_0$의 유의수준 $(1 - \theta_0)^m$인 균일최강력검정임을 보여라.
2. $\theta_0 = \tfrac{1}{10}$일 때 1의 검정의 크기가 $\tfrac{1}{20}$ 이하인 가장 작은 $m$을 구하고, 그 검정의 $\theta = \tfrac{1}{50}$에서의 검정력을 어림하여라.
3. $T(x) = x$가 클 때 기각하기로 한, $\{\theta \in \Theta : \theta \ge \theta_0\}$에 대한 $x$의 p값을 구하여라.
4. $0 < \alpha < 1$이라 하자. $\theta_0$마다 3의 p값이 $\alpha$ 이하일 때 기각하는 검정을 두고, 기각되지 않는 $\theta_0$ 전체의 집합 $C(x)$를 구하여라. $\alpha = \tfrac{1}{20}$, $x = 10$일 때의 값도 어림하여라.
:::

:::solution
1. $p_\theta(x) = \tfrac{\theta}{1 - \theta}\exp\bigl(x\ln(1 - \theta)\bigr)$이고, $w(\theta) = -\ln(1 - \theta)$는 순증가하며 $x\ln(1 - \theta) = w(\theta) \cdot (-x)$이다. [[karlin-rubin-theorem|카를린–루빈 정리]]의 (1)의 (ii)에 의해 모형은 $T'(x) = -x$에 관한 단조 우도비를 갖는다. $x > m$인 것은 정확히 $T'(x) < -m$일 때이므로, 이 검정은 (3)의 (ii)의 $\tau'$에서 $c = -m$, $\gamma = 0$으로 둔 것이다. $\theta_0$에서 기각할 확률은 [[geometric-distribution|기하분포]]의 (3)의 (i)에 의해 $(1 - \theta_0)^m > 0$이므로, (3)의 (ii)에 의해 크기가 $(1 - \theta_0)^m$이고 그 유의수준의 균일최강력검정이다.

2. $\bigl(\tfrac{9}{10}\bigr)^{28} \approx 0.0523$이고 $\bigl(\tfrac{9}{10}\bigr)^{29} \approx 0.0471$이므로 $m = 29$이다. $\tfrac{1}{50}$에서의 검정력은 $\bigl(\tfrac{49}{50}\bigr)^{29} \approx 0.557$이다.

3. $\theta$에서 관측이 $x$ 이상일 확률은 $(1 - \theta)^{x-1}$이고 이것은 $\theta \ge \theta_0$에서 $\theta = \theta_0$일 때 가장 크다. ($x = 1$이면 언제나 $1$이다.) [[p-value|p값]]의 정의에 의해 p값은 $(1 - \theta_0)^{x-1}$이다.

4. 기각되지 않는 것은 정확히 $(1 - \theta_0)^{x-1} > \alpha$일 때이다. $x = 1$이면 왼쪽이 $1$이므로 $C(1) = (0, 1)$이고, $x \ge 2$이면
   $$
   C(x) = \bigl(0,\ 1 - \alpha^{1/(x-1)}\bigr)
   $$
   이다. p값의 (2)에 의해 이 검정들은 모두 유의수준 $\alpha$이고 특히 $\{\theta_0\}$에 대해서도 그러므로, [[tests-and-confidence-sets|검정과 신뢰집합]]의 (3)에 의해 $C$는 $\theta$에 대한 신뢰수준 $1 - \alpha$인 신뢰집합이다. 오래 기다렸을수록 성공 확률의 상한이 작아진다. $\alpha = \tfrac{1}{20}$, $x = 10$이면 $1 - 20^{-1/9} \approx 0.283$이므로 $C(10)$은 약 $(0, 0.283)$이다.
:::

:::exercise[두 p값을 함께 쓰기]
이산형 통계모형 $(p_\theta)$에서 $\Theta'$과 $\Theta''$은 $\Theta$의 공집합이 아닌 부분집합이고, $\operatorname{pv}'$과 $\operatorname{pv}''$은 각각 두 통계량 $T'$, $T''$이 클 때 기각하기로 한 $\Theta'$과 $\Theta''$에 대한 p값이다. $0 < \alpha < 1$이다.

1. 두 p값이 모두 $\alpha$ 이하일 때 기각하는 검정이 $\Theta' \cup \Theta''$에 대한 유의수준 $\alpha$인 검정임을 보여라.
2. $\Theta' \cap \Theta'' \ne \emptyset$이고, $\Theta' \cap \Theta''$의 모든 $\theta$에서 $T'$과 $T''$이 $P_\theta$에 관해 독립이라 하자. 두 p값이 모두 $\sqrt{\alpha}$ 이하일 때 기각하는 검정이 $\Theta' \cap \Theta''$에 대한 유의수준 $\alpha$인 검정임을 보여라.
3. 2에서 독립이라는 가정을 빼면 거짓임을, $\{1, 2, \dots, 100\}$ 위의 균등 분포와 $\alpha = \tfrac{1}{25}$로 보여라.
:::

:::solution
1. $\theta \in \Theta' \cup \Theta''$이라 하자. $\theta \in \Theta'$이면 두 p값이 모두 $\alpha$ 이하일 확률은 $P_\theta(\operatorname{pv}' \le \alpha)$ 이하이고, [[p-value|p값]]의 (2)에 의해 이것은 $\alpha$ 이하이다. $\theta \in \Theta''$이면 $\operatorname{pv}''$으로 같은 말을 할 수 있다. 여기에는 독립이 필요 없다.

2. $\theta \in \Theta' \cap \Theta''$이라 하자. $\operatorname{pv}'$은 $T'$의 함수이고 $\operatorname{pv}''$은 $T''$의 함수이므로 [[independent-random-variables|독립인 확률변수]]의 (2)의 (ii)에 의해 독립이다. 같은 항목의 (2)의 (i)과 p값의 (2)에 의해
   $$
   \begin{aligned}
   &P_\theta(\operatorname{pv}' \le \sqrt{\alpha},\ \operatorname{pv}'' \le \sqrt{\alpha}) \\
   &\quad = P_\theta(\operatorname{pv}' \le \sqrt{\alpha}) \\
   &\qquad \cdot P_\theta(\operatorname{pv}'' \le \sqrt{\alpha}) \\
   &\quad \le \sqrt{\alpha}\,\sqrt{\alpha} = \alpha
   \end{aligned}
   $$
   이다.

3. $\Theta$의 원소가 $\theta_0$ 하나이고 $p_{\theta_0}$이 균등 분포라 하자. $\Theta' = \Theta'' = \{\theta_0\}$이고 $T'(x) = T''(x) = -x$로 두면 $\operatorname{pv}'(x) = \operatorname{pv}''(x) = P_{\theta_0}(X \le x) = \tfrac{x}{100}$이다. 여기서 $X(x) = x$이다. 두 p값이 모두 $\sqrt{\alpha} = \tfrac15$ 이하일 확률은 $x \le 20$일 확률 $\tfrac15$이고, 이것은 $\tfrac{1}{25}$보다 크다. 같은 자료를 두 번 센 것은 증거가 두 배가 된 것이 아니다.
:::

:::exercise[포아송 관측 하나의 우도비 검정]
$\Theta = (0, \infty)$이고 포아송분포 $\psi_\lambda$를 따르는 관측 $x$ 하나로 $H_0 : \lambda = 4$ 대 $H_1 : \lambda \ne 4$를 살핀다.

1. 모든 $x \in \mathbb{Z}_{\ge 0}$에서 우도비 통계량 $\Lambda(x)$를 구하여라. $x = 0$을 따로 다루어라.
2. $\Lambda$가 $0 \le x \le 4$에서는 순증가하고 $x \ge 4$에서는 순감소함을 보여라.
3. $\Lambda(x) < \tfrac15$일 때 기각하는 검정의 기각역을 구하고, 크기를 어림하여라. $2.718 < e < 2.719$를 써도 된다.
:::

:::solution
1. $x \ge 1$이면 [[likelihood-in-an-exponential-family|한 모수 지수족의 최대우도추정]]의 (4)의 (i)에 의해 $\lambda = x$에서 우도가 가장 크므로 $M_\Theta(x) = e^{-x}x^x/x!$이고
   $$
   \Lambda(x) = \frac{\psi_4(x)}{\psi_x(x)} = e^{x-4}\Bigl(\frac{4}{x}\Bigr)^x
   $$
   이다. $x = 0$이면 우도는 $e^{-\lambda}$이다. 최대우도추정값은 없지만 [[likelihood-ratio-test|우도비 통계량]]은 상한으로 정하고, $\lambda > 0$에서 $e^{-\lambda}$의 상한은 $1$이다. 따라서 $\Lambda(0) = e^{-4}$이다.

2. 양의 실수 $t$에서 $f(t) = t - 4 + t\ln 4 - t\ln t$로 두면 $x \ge 1$에서 $\ln\Lambda(x) = f(x)$이고 $f'(t) = \ln 4 - \ln t$이다. $f$는 $(0, 4]$에서 순증가하고 $[4, \infty)$에서 순감소한다. 남은 것은 $\Lambda(0) < \Lambda(1)$이고, $e^{-4} < 4e^{-3}$이므로 옳다.

3. 2에 의해 양쪽에서 경계만 찾으면 된다. 작은 쪽에서 $\Lambda(1) = 4e^{-3}$이고 $e^3 > 2.718^3 > 20$이므로 $\Lambda(1) < \tfrac15$이다. $\Lambda(2) = 4e^{-2} > \tfrac15$이다. 큰 쪽에서 $\Lambda(8) = e^4/2^8 \approx 0.213 > \tfrac15$이고 $\Lambda(9) = e^5(4/9)^9 \approx 0.100 < \tfrac15$이다. 기각역은 $\{0, 1\} \cup \{x : x \ge 9\}$이다.

   귀무가설의 모수가 하나이므로 크기는 $\lambda = 4$에서의 확률이다. $\psi_4(0) + \psi_4(1) = 5e^{-4} \approx 0.0916$이고 $9$ 이상일 확률은 약 $0.0214$이므로 크기는 약 $0.113$이다. 기각역은 $4$를 중심으로 대칭이 아니다.
:::

:::exercise[세 쌍의 차로 하는 t검정]
세 사람에게서 약을 먹기 전과 먹은 뒤의 값의 차를 재어 $2$, $3$, $7$을 얻었다. 차가 정규밀도 $\varphi_{\mu,\sigma^2}$에서 뽑은 크기 $3$인 표본이고 $\mu \in \mathbb{R}$와 $\sigma > 0$을 모두 모른다고 하자. $H_0 : \mu = 0$ 대 $H_1 : \mu \ne 0$을 생각한다.

1. [[likelihood-ratio-test|우도비 검정과 t검정]]의 (5)의 $t$와 $\Lambda$의 값을 구하여라.
2. 일반의 관측에서 $V_3 > 0$이라 하자. 크기 $\alpha$인 양쪽 t검정이 귀무가설을 기각하는 것은 정확히 $\alpha > 1 - \dfrac{|t|}{\sqrt{2 + t^2}}$일 때임을 보여라.
3. 이 자료에서 유의수준 $\tfrac15$과 $\tfrac{1}{10}$의 양쪽 t검정의 결론을 말하여라.
:::

:::solution
1. 표본평균은 $4$이고 표본분산은 $\tfrac12(4 + 1 + 9) = 7$이다. $t = 4/\sqrt{7/3}$이므로 $t^2 = \tfrac{48}{7}$이다. 우도비 검정과 t검정의 (5)의 (i)에서 $n = 3$이므로
   $$
   \begin{aligned}
   \Lambda &= \Bigl(1 + \frac{t^2}{2}\Bigr)^{-3/2} \\
   &= \Bigl(\frac{31}{7}\Bigr)^{-3/2} \approx 0.107
   \end{aligned}
   $$
   이다.

2. $U$가 $t_2$를 따르는 통계량이면 [[student-t-and-f-distributions|t분포와 F분포]]의 (6)에 의해 $c \ge 0$에서 $U$가 $c$ 이하일 확률은 $\tfrac12 + \tfrac{c}{2\sqrt{2 + c^2}}$이다. (1)에 의해 밀도가 짝함수이므로 $|U| > c$일 확률은
   $$
   g(c) = 1 - \frac{c}{\sqrt{2 + c^2}}
   $$
   이다. $c^2/(2 + c^2) = 1 - 2/(2 + c^2)$이므로 $g$는 $[0, \infty)$에서 순감소한다. [[quantiles-and-exact-confidence-intervals|분위수와 정확한 신뢰구간]]의 (2)의 (i)에 의해 $g(t_{2,\alpha/2}) = \alpha$이다. 우도비 검정과 t검정의 (5)의 (ii)의 검정이 기각하는 것은 정확히 $|t| > t_{2,\alpha/2}$일 때이고, $g$가 순감소하므로 이것은 정확히 $g(|t|) < g(t_{2,\alpha/2}) = \alpha$일 때이다.

3. $\dfrac{t^2}{2 + t^2} = \dfrac{48/7}{62/7} = \dfrac{24}{31}$이므로 $g(|t|) = 1 - \sqrt{24/31} \approx 0.120$이다. 유의수준 $\tfrac15$에서는 기각하고 $\tfrac{1}{10}$에서는 기각하지 않는다. 세 값이 모두 양수인데도 그렇다. 관측이 셋뿐이면 $\sigma$를 어림하는 데서 오는 불확실함이 크다.
:::

:::exercise[두 번 던진 동전의 양쪽 가설]
앞면이 나올 확률이 $\theta \in (0, 1)$인 동전을 두 번 던져 나온 앞면의 수를 $x$라 하자. 곧 $p_\theta = b_{2,\theta}$이다.

1. $\theta_1 > \tfrac12$이면 $H_0 : \theta = \tfrac12$ 대 $H_1 : \theta = \theta_1$의 유의수준 $\tfrac14$인 최강력검정은 $x = 2$일 때만 기각하는 검정 하나뿐임을 보여라.
2. $H_0 : \theta = \tfrac12$ 대 $H_1 : \theta \ne \tfrac12$의 유의수준 $\tfrac14$인 균일최강력검정이 없음을 보여라.
3. $x \in \{0, 2\}$이면 $\tfrac12$, $x = 1$이면 $0$을 값으로 하는 검정 $\tau$의 크기를 구하고, 모든 $\theta \ne \tfrac12$에서 검정력이 $\tfrac14$보다 큼을 보여라. 1의 검정에도 이 성질이 있는가?
:::

:::solution
1. $p_{1/2}$에 대한 $p_{\theta_1}$의 우도비는 $x$에서 $4\theta_1^x(1 - \theta_1)^{2-x}$이고, $\theta_1 > 1 - \theta_1 > 0$이므로 $x$에 대해 순증가한다. $x = 1$과 $x = 2$에서의 우도비 사이의 수 $k$를 하나 고르면, $\chi_{\{2\}}$는 문턱이 $k$인 네이만–피어슨 꼴이고 크기는 $\tfrac14$이다. [[neyman-pearson-lemma|네이만–피어슨 보조정리]]의 (2)의 (i)에 의해 유의수준 $\tfrac14$인 최강력검정이다. 우도비가 $k$인 점이 없으므로 (4)의 (i)에 의해 유의수준 $\tfrac14$인 최강력검정은 모든 점에서 $\chi_{\{2\}}$와 같다.

2. $\theta_1 < \tfrac12$이면 앞면과 뒷면을 바꾸어 1을 쓴다. 최강력검정은 $\chi_{\{0\}}$ 하나뿐이다. 균일최강력검정이 있다면 [[statistical-test|가설과 검정]]의 (6)의 (ii)에 의해 $\theta_1 = \tfrac34$에서도 $\theta_1 = \tfrac14$에서도 최강력검정이므로 $\chi_{\{2\}}$이면서 $\chi_{\{0\}}$이어야 한다. 두 검정은 다르므로 모순이다.

3. $\theta$에서 $\tau$가 기각할 확률은
   $$
   \begin{aligned}
   &\tfrac12\bigl(\theta^2 + (1 - \theta)^2\bigr) \\
   &\quad = \tfrac14 + \bigl(\theta - \tfrac12\bigr)^2
   \end{aligned}
   $$
   이다. 크기는 $\theta = \tfrac12$에서의 값 $\tfrac14$이고, $\theta \ne \tfrac12$이면 검정력은 $\tfrac14$보다 크다. 1의 검정 $\chi_{\{2\}}$의 검정력은 $\theta^2$이므로 $\theta < \tfrac12$에서 $\tfrac14$보다 작고, 이 성질이 없다. 다만 $\theta = \tfrac34$에서는 $\theta^2 = \tfrac{9}{16}$으로 $\tau$의 검정력 $\tfrac{5}{16}$보다 크다.
:::
