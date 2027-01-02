---
title: 이항 모형의 모수와 로그가격의 극한
title_en: Binomial Parameters and the Limit of the Log-Price
aliases: [이항 모형의 보정, 로그가격의 정규근사, CRR parametrization, calibration of the binomial model]
kind: theorem
field: mathematical-finance
msc: ["91G20", "60F05"]
level: undergrad
summary: 만기를 정해 두고 시기를 잘게 나누면서 오르내리는 비율과 한 시기의 이율을 함께 1 에 가깝게 하는 이항 모형을 정한다. 위험중립 확률이 2 분의 1 에서 벗어나는 크기를 구하고, 마지막 가격의 로그가 정규분포의 누적함수로 분포수렴함을 증명한다.
requires: [binomial-model, central-limit-theorem-for-bounded-summands, convergence-in-distribution, lindeberg-condition, standard-normal-cumulative-function, weighted-reflection-principle, independent-random-variables, expectation, linearity-of-expectation, variance, variance-of-a-sum, limit-of-sequence, limit-of-sum-and-product, basic-limits, sequence-diverges-to-infinity, sequences-and-continuity, derivative, exponential-function, laws-of-exponential-function, natural-logarithm, square-root-exists, archimedean-property, absolute-value, finite-sum-of-reals]
proof: full
sources:
  - ref: lorig-introduction-to-financial-derivatives
    loc: "Section 3.2.4, 식 (3.20)과 그 뒤의 글 (p.59–61)"
    checked: original
    note: "출처는 오르내리는 비율을 exp(±σ√δt)로 두고 평균과 분산이 맞는지를 δt 의 차수로 살피며, δt < (σ/r)² 이면 차익거래가 없다는 조건을 만족한다고 적는다. (1)이 이 조건이다. 가격의 분포의 극한은 이 절에 없다."
  - ref: haugh-foundations-of-financial-engineering
    loc: "for_swap_fut-options.pdf, 식 (15)와 그 뒤의 글 (p.16)"
    checked: original
    note: "출처는 기하 브라운 운동에 맞추어 같은 u, d, R 을 고른다. 이 항목은 브라운 운동을 쓰지 않는다."
  - ref: coelho-mathfinlib
    loc: "MathFinLib/Models/Binomial/CRRConvergence.lean, binomialNoArb_crr (93행), crrProb_tendsto_half (234행); CRRCharFun.lean, crr_tendsto_gaussian_inDistribution (308행)"
    checked: original
    note: "출처는 특성함수로 분포의 수렴을 증명하고, 이 항목은 고르게 유계인 항의 중심극한정리로 증명한다. 확률 p̃ 에 대한 결과도 함께 적은 것은 블랙–숄스 공식의 첫째 항에 쓰기 위한 것이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$T$와 $\sigma$, $S_0$은 양의 실수이고 $r$는 실수이다. $T$는 만기까지의 시간, $\sigma$는 **변동성**(volatility), $r$는 연속이율로 읽는다. 자연수 $n$마다
$$
\begin{aligned}
\eta_n &= \sqrt{T/n}, & u_n &= e^{\sigma\eta_n}, \\
R_n &= e^{rT/n}
\end{aligned}
$$
으로 둔다. $n$시기의 [[binomial-model|이항 모형]]에서 처음 가격을 $S_0$, 한 시기에 오르는 비율을 $u_n$, 내리는 비율을 $u_n^{-1}$, 한 시기의 이자를 붙인 비율을 $R_n$으로 놓는다.

다음이 성립한다.

1. (차익거래가 없을 조건) $u_n^{-1} < R_n < u_n$인 것은 정확히 $|r|\,\eta_n < \sigma$, 곧 $n > r^2T/\sigma^2$일 때이다. 이런 $n$에서
   $$
   \begin{aligned}
   \hat p_n &= \frac{R_n - u_n^{-1}}{u_n - u_n^{-1}}, \\
   \tilde p_n &= \frac{\hat p_nu_n}{R_n}
   \end{aligned}
   $$
   로 두면 $0 < \hat p_n < 1$이고 $0 < \tilde p_n < 1$이다.
2. ($\frac12$에서 벗어나는 크기) $n$이 커질 때 $\hat p_n$과 $\tilde p_n$은 $\frac12$로 수렴하고
   $$
   \begin{aligned}
   \frac{2\hat p_n - 1}{\eta_n} &\to \frac{r - \sigma^2/2}{\sigma}, \\
   \frac{2\tilde p_n - 1}{\eta_n} &\to \frac{r + \sigma^2/2}{\sigma}
   \end{aligned}
   $$
   이다.
3. (**로그가격의 극한**) $\mu$가 실수이고, 어떤 자연수 이상인 $n$마다 $0 < p_n < 1$인 $p_n$이 정해져 있으며, 그 $n$에서 $\frac{2p_n - 1}{\eta_n}$이 $\frac\mu\sigma$로 수렴한다고 하자. 걸음의 열의 집합 $\mathsf{W}_n = \{1, -1\}^{\{1, \dots, n\}}$에 오른쪽으로 갈 확률이 $p_n$인 [[weighted-reflection-principle|무게를 단 걷기]]의 확률을 주고 $P_n$으로 쓴다. 곧 $\omega(1), \dots, \omega(n)$은 서로 독립이고 각각 확률 $p_n$으로 $1$, $1 - p_n$으로 $-1$이다. $\omega \in \mathsf{W}_n$에서
   $$
   X_n(\omega) = \sigma\eta_n\sum_{k=1}^{n} \omega(k)
   $$
   로 두면, 모든 실수 $x$에서
   $$
   P_n(X_n \le x) \to \Phi\Bigl(\frac{x - \mu T}{\sigma\sqrt T}\Bigr)
   $$
   이고 $P_n(X_n < x)$도 같은 수로 수렴한다.
4. (위험중립 확률에서) $S_0e^{X_n}$은 위의 이항 모형의 시각 $n$의 주식 가격이다. (3)은 $p_n = \hat p_n$, $\mu = r - \frac{\sigma^2}{2}$일 때와 $p_n = \tilde p_n$, $\mu = r + \frac{\sigma^2}{2}$일 때 성립한다.
:::

:::english
$T$, $\sigma$, $S_0$ are positive real numbers and $r$ is a real number. We read $T$ as the time to maturity, $\sigma$ as the **volatility**, and $r$ as the continuously compounded rate. For each natural number $n$ put
$$
\begin{aligned}
\eta_n &= \sqrt{T/n}, & u_n &= e^{\sigma\eta_n}, \\
R_n &= e^{rT/n}.
\end{aligned}
$$
In the binomial model with $n$ periods, take the initial price to be $S_0$, the up ratio in one period $u_n$, the down ratio $u_n^{-1}$, and the one-period gross interest ratio $R_n$.

The following hold.

1. (Condition for no arbitrage) $u_n^{-1} < R_n < u_n$ exactly when $|r|\,\eta_n < \sigma$, that is, when $n > r^2T/\sigma^2$. For such $n$ put
   $$
   \begin{aligned}
   \hat p_n &= \frac{R_n - u_n^{-1}}{u_n - u_n^{-1}}, \\
   \tilde p_n &= \frac{\hat p_nu_n}{R_n}.
   \end{aligned}
   $$
   Then $0 < \hat p_n < 1$ and $0 < \tilde p_n < 1$.
2. (Size of the deviation from $\frac12$) As $n$ grows, $\hat p_n$ and $\tilde p_n$ converge to $\frac12$, and
   $$
   \begin{aligned}
   \frac{2\hat p_n - 1}{\eta_n} &\to \frac{r - \sigma^2/2}{\sigma}, \\
   \frac{2\tilde p_n - 1}{\eta_n} &\to \frac{r + \sigma^2/2}{\sigma}.
   \end{aligned}
   $$
3. (**The limit of the log-price**) Let $\mu$ be a real number, let $p_n$ with $0 < p_n < 1$ be given for every $n$ from some natural number on, and suppose that $\frac{2p_n - 1}{\eta_n}$ converges to $\frac\mu\sigma$. Give the set of step sequences $\mathsf{W}_n = \{1, -1\}^{\{1, \dots, n\}}$ the probability of the weighted walk whose probability of a step to the right is $p_n$, and write $P_n$ for it. That is, $\omega(1), \dots, \omega(n)$ are mutually independent and each is $1$ with probability $p_n$ and $-1$ with probability $1 - p_n$. For $\omega \in \mathsf{W}_n$ put
   $$
   X_n(\omega) = \sigma\eta_n\sum_{k=1}^{n} \omega(k).
   $$
   Then for all real numbers $x$,
   $$
   P_n(X_n \le x) \to \Phi\Bigl(\frac{x - \mu T}{\sigma\sqrt T}\Bigr),
   $$
   and $P_n(X_n < x)$ converges to the same number.
4. (Under the risk-neutral probability) $S_0e^{X_n}$ is the stock price at time $n$ in the binomial model above. (3) holds with $p_n = \hat p_n$, $\mu = r - \frac{\sigma^2}{2}$ and with $p_n = \tilde p_n$, $\mu = r + \frac{\sigma^2}{2}$.
:::

## 직관

만기까지의 시간 $T$를 $n$칸으로 나누면 한 칸의 길이는 $\eta_n^2 = T/n$입니다. 한 칸에서 로그가격은 $\sigma\eta_n$만큼 오르거나 내립니다. 길이가 아니라 그 제곱근에 맞추는 까닭은 분산에 있습니다. 한 칸의 분산이 약 $\sigma^2\eta_n^2 = \sigma^2T/n$이므로 $n$칸을 모으면 약 $\sigma^2T$가 되어 $n$이 커져도 사라지거나 터지지 않습니다.

확률이 정확히 $\frac12$이면 로그가격의 평균은 $0$입니다. 위험중립 확률은 $\frac12$에서 $\eta_n$에 비례하는 만큼 벗어나고, 한 칸에서 생기는 평균은 $\sigma\eta_n(2\hat p_n - 1)$이라 $n$칸을 모으면 $\bigl(r - \frac{\sigma^2}{2}\bigr)T$가 됩니다. $rT$가 아니라 $\frac{\sigma^2}{2}T$를 뺀 값인 것은, 평균이 이율에 맞추어진 것이 로그가격이 아니라 가격 자체이기 때문입니다. $e^{\sigma\eta}$와 $e^{-\sigma\eta}$의 평균은 $1$보다 조금 크고, 그 몫을 확률이 깎아 내야 합니다.

$\sigma$와 $r$는 모형을 정하는 수입니다. 실제 자료에서 이 수를 어떻게 고르는지는 이 항목의 물음이 아닙니다.

## 증명

:::idea
(2)는 $\frac{e^x - 1}{x} \to 1$만으로 계산합니다. (3)은 항이 $\pm1$인 합에 중심극한정리를 쓴 다음, $n$에 따라 움직이는 문턱을 고정된 두 문턱 사이에 끼웁니다.
:::

:::hint
$e^x + e^{-x} - 2 = (e^{x/2} - e^{-x/2})^2$입니다.
:::

:::hint
$u_n^{-1}$이 내리는 비율이므로 $1 - \tilde p_n$은 $\hat p_n$의 식에서 $R_n$을 $R_n^{-1}$로 바꾼 것입니다.
:::

:::proof
**1의 증명.** 지수함수가 순증가이므로 $u_n^{-1} < R_n < u_n$은 $-\sigma\eta_n < r\eta_n^2 < \sigma\eta_n$과 같고, $\eta_n > 0$으로 나누면 $|r|\,\eta_n < \sigma$이다. 양변을 제곱하면 $r^2T/n < \sigma^2$이다. 이때 $0 < \hat p_n < 1$은 바로 나온다. $\hat p_nu_n + (1 - \hat p_n)u_n^{-1} = R_n$이고 왼쪽의 두 항이 양수이므로 $0 < \tilde p_n < 1$이다.

**2의 증명.** $\eta_n \to 0$이고 $\eta_n \ne 0$이다. 지수함수의 $0$에서의 미분계수가 $1$이므로, $0$으로 수렴하고 항이 $0$이 아닌 수열 $(x_n)$에서 $\frac{e^{x_n} - 1}{x_n} \to 1$이다. $x_n$과 $-x_n$에 써서 더하면
$$
\frac{e^{x_n} - e^{-x_n}}{2x_n} \to 1
$$
이고, 이것을 $\frac{x_n}{2}$에 쓰고 제곱하면
$$
\begin{aligned}
\frac{e^{x_n} + e^{-x_n} - 2}{x_n^2} &= \Bigl(\frac{e^{x_n/2} - e^{-x_n/2}}{x_n}\Bigr)^2 \\
&\to 1
\end{aligned}
$$
이다. 또 $r$가 $0$이든 아니든 $\frac{R_n - 1}{\eta_n^2} \to r$이다. $x_n = \sigma\eta_n$으로 두면
$$
\begin{aligned}
&\frac{2\hat p_n - 1}{\eta_n} = \frac{2R_n - u_n - u_n^{-1}}{\eta_n(u_n - u_n^{-1})} \\
&\quad = \frac{2\dfrac{R_n - 1}{\eta_n^2} - \sigma^2\,\dfrac{u_n + u_n^{-1} - 2}{x_n^2}}{2\sigma\,\dfrac{u_n - u_n^{-1}}{2x_n}} \\
&\quad \to \frac{2r - \sigma^2}{2\sigma} = \frac{r - \sigma^2/2}{\sigma}
\end{aligned}
$$
이다. 여기에 $\eta_n$을 곱하면 $2\hat p_n - 1 \to 0$이므로 $\hat p_n \to \frac12$이다.

$1 - \tilde p_n = \frac{(1 - \hat p_n)u_n^{-1}}{R_n}$이고 $1 - \hat p_n = \frac{u_n - R_n}{u_n - u_n^{-1}}$이므로
$$
1 - \tilde p_n = \frac{R_n^{-1} - u_n^{-1}}{u_n - u_n^{-1}}
$$
이다. 이것은 $r$를 $-r$로 바꾼 $\hat p_n$이므로, 방금 구한 극한에서 $\frac{2(1 - \tilde p_n) - 1}{\eta_n} \to \frac{-r - \sigma^2/2}{\sigma}$이다. 부호를 바꾸면 원하는 극한이고, $\tilde p_n \to \frac12$이다.

**3의 증명.** $B_n(\omega) = \sum_{k=1}^{n} \omega(k)$로 두자. 좌표 하나의 기댓값은 $2p_n - 1$이고 분산은 $1 - (2p_n - 1)^2 = 4p_n(1 - p_n)$이다. 좌표가 서로 독립이므로 $B_n$의 기댓값은 $n(2p_n - 1)$이고 분산은 $4np_n(1 - p_n)$이다. 가정에 의해 $2p_n - 1 = \eta_n \cdot \frac{2p_n - 1}{\eta_n} \to 0$이므로 $4p_n(1 - p_n) \to 1$이고 분산은 $\infty$로 발산한다. 좌표의 절댓값은 $1$이므로 [[central-limit-theorem-for-bounded-summands|고르게 유계인 항의 중심극한정리]]의 (1)에 의해
$$
W_n = \frac{B_n - n(2p_n - 1)}{\sqrt{4np_n(1 - p_n)}}
$$
은 $\Phi$로 분포수렴한다. 그 정리의 삼각배열은 어떤 자연수 이상인 $n$에서만 정해져 있어도 된다([[lindeberg-condition|삼각배열과 린데베르그 조건]]).

실수 $x$를 고정하자. $X_n = \sigma\eta_nB_n$이므로 $X_n \le x$는 $W_n \le t_n$과 같다. 여기서 분자와 분모에 $\eta_n$을 곱하고 $n\eta_n^2 = T$를 쓰면
$$
\begin{aligned}
t_n &= \frac{\dfrac{x}{\sigma\eta_n} - n(2p_n - 1)}{\sqrt{4np_n(1 - p_n)}} \\
&= \frac{\dfrac x\sigma - T\,\dfrac{2p_n - 1}{\eta_n}}{\sqrt T\,\sqrt{4p_n(1 - p_n)}} \\
&\to \frac{x - \mu T}{\sigma\sqrt T}
\end{aligned}
$$
이다. 극한을 $t$라 하고 $\varepsilon > 0$이라 하자. 충분히 큰 $n$에서 $t - \varepsilon < t_n < t + \varepsilon$이므로
$$
\begin{aligned}
P_n(W_n \le t - \varepsilon) &\le P_n(W_n < t_n) \\
&\le P_n(W_n \le t_n) \\
&\le P_n(W_n \le t + \varepsilon)
\end{aligned}
$$
이다. 양 끝은 $\Phi(t - \varepsilon)$과 $\Phi(t + \varepsilon)$으로 수렴한다. 그래서 충분히 큰 $n$에서 가운데 두 수는 $\Phi(t - \varepsilon) - \varepsilon$과 $\Phi(t + \varepsilon) + \varepsilon$ 사이에 있다. [[standard-normal-cumulative-function|표준정규 누적함수]]의 (4)에 의해 $|\Phi(t \pm \varepsilon) - \Phi(t)| \le \varepsilon$이므로 두 수와 $\Phi(t)$의 차는 $2\varepsilon$ 이하이다. $\varepsilon$은 아무 양수였으므로 둘 다 $\Phi(t)$로 수렴한다.

**4의 증명.** $\omega$의 좌표 가운데 $1$이 $k$개이면 $\sum_j \omega(j) = k - (n - k)$이고, 시각 $n$의 주식 가격은 $S_0u_n^ku_n^{-(n-k)} = S_0e^{\sigma\eta_n(2k - n)} = S_0e^{X_n(\omega)}$이다. (2)에 의해 두 경우 모두 (3)의 가정을 만족한다.
:::

## 예시와 반례

:::example[한 해를 나누어 보기]
$T = 1$, $r = 0.05$, $\sigma = 0.2$라 합시다. $r^2T/\sigma^2 = 0.0625$이므로 모든 $n \ge 1$에서 (1)의 조건이 성립합니다. 극한값은 $\frac{r - \sigma^2/2}{\sigma} = 0.15$, $\frac{r + \sigma^2/2}{\sigma} = 0.35$입니다. 반올림한 계산으로 $n = 100$이면 $\hat p_n \approx 0.5075$이고 $\frac{2\hat p_n - 1}{\eta_n} \approx 0.1500$입니다.
:::

:::counterexample[시기가 적어서 차익거래가 생기는 경우]
$T = 1$, $r = 0.5$, $\sigma = 0.2$이면 $r^2T/\sigma^2 = 6.25$입니다. $n = 1$이면 $R_1 = e^{0.5} > e^{0.2} = u_1$이므로 주식은 어느 갈래에서나 이자보다 덜 오르고 차익거래가 있습니다. $n \ge 7$이면 조건이 성립합니다. 극한을 말할 때 처음 몇 개의 $n$은 상관없습니다.
:::

:::counterexample[확률을 2분의 1로 고정하기]
모든 $n$에서 $p_n = \frac12$로 두면 (3)의 $\mu$는 $0$입니다. 극한의 중심이 $0$이 되어 $r \ne \frac{\sigma^2}{2}$이면 위험중립 확률에서의 극한과 다릅니다. $\hat p_n \to \frac12$라는 것만으로는 극한의 분포가 정해지지 않고, 벗어나는 크기까지 알아야 합니다.
:::

## 확인 질문

:::check[변동성을 그대로 두고 칸의 수만 늘리면 오르는 비율은 어떻게 되는가?]
$u_n = e^{\sigma\sqrt{T/n}}$이므로 $1$로 수렴합니다. 한 칸의 움직임은 작아지지만 칸의 수가 늘어 마지막 로그가격의 분산은 $\sigma^2T$에 가까워집니다.
:::

:::check[위험중립 확률이 모든 n 에서 2분의 1보다 클 수 있는가?]
그렇습니다. $r$가 $\frac{\sigma^2}{2}$보다 크면 (2)에 의해 충분히 큰 $n$에서 $\hat p_n > \frac12$이고, $2\hat p_n - 1$의 부호는 $2R_n - u_n - u_n^{-1}$의 부호입니다. $T = 1$, $r = 0.05$, $\sigma = 0.2$일 때 $n = 1$에서도 $2e^{0.05} > 2.10 > e^{0.2} + e^{-0.2}$입니다.
:::
