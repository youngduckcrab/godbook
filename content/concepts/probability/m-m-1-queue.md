---
title: M/M/1 대기행렬
title_en: The M/M/1 Queue
aliases: [대기행렬, 대기행렬 이론, 창구가 하나인 대기행렬, 이용률, 체류 시간, M/M/1, queue, queueing theory, single-server queue, utilization, traffic intensity, sojourn time]
kind: theorem
field: probability
msc: ["60K25", "60J27"]
level: undergrad
summary: "손님이 포아송 과정으로 오고 창구 하나가 지수분포의 시간으로 일을 처리하는 줄을 출생–사망 과정으로 놓는다. 이용률이 1보다 작을 때 줄의 길이의 정상분포가 기하분포임을 보이고, 정상분포인 줄 뒤에 선 손님의 체류 시간이 지수분포를 따름을 증명한다."
requires: [birth-death-process, stationary-distribution-in-continuous-time, continuous-time-markov-chain, uniformized-transition-semigroup, events-with-determined-probability, expectation-on-a-path-space, independent-coordinates-and-transfer, poisson-distribution, exponential-waiting-times, poisson-counts-from-waiting-times, geometric-distribution, geometric-series, expectations-of-standard-distributions, variances-of-standard-distributions, exponential-power-series, sum-of-nonnegative-terms-over-a-set]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "7.2절, Exemple 7.2.1, 식 (7.2.1)–(7.2.9) (pp.98–99); 7.3절, Théorème 7.3.5 (p.105); 7.4절, Exercice 7.1 (p.105), Exercice 7.7 (p.106)"
    checked: original
    note: "(1)의 정상분포, (2)의 바쁠 확률과 평균, (3)의 기다리는 시간의 분포와 두 평균이 이 예에 있다. 출처는 도착한 손님이 정상분포의 줄을 본다고 놓고, 감마분포의 밀도를 섞어 기다리는 시간의 밀도를 구한다. 이 항목은 그 가정을 독립인 결합으로 적고, 밀도 대신 꼬리의 확률을 포아송분포의 합으로 계산한다. 출처는 λ ≥ µ 이면 정상분포가 없고 줄이 한없이 길어진다고 적으며, (1)의 영으로 되돌아오는 경우와 되돌아오지 않는 경우의 구별은 이 예에서 다루지 않는다. Théorème 7.3.5 는 도착한 손님이 보는 줄의 길이의 비율이 시간의 비율과 같다는 것을 증명 없이 적고, 이것이 비고 '(3)이 가정하는 것'의 물음이다. 예시 '주유소'는 Exercice 7.1 과 비율이 같은 문제이고, '두 배로 빠른 창구 하나와 보통 창구 둘'은 두 줄에서 창구가 바쁠 확률을 견주는 Exercice 7.7 과 같은 짝을 다룬다."
  - ref: grinstead-snell-introduction-to-probability
    loc: "5.2절, Example 5.7 (pp.208–209), 6.3절, Example 6.29 (pp.275–277)"
    checked: original
    note: "Example 5.7 은 모의실험에서 체류 시간이 지수분포로, Example 6.29 는 줄의 길이가 기하분포로 보인다는 것을 말하고 증명은 적지 않는다. Example 6.29 는 이용률을 traffic intensity 라 하고, 그것이 1 일 때에는 줄이 커지지만 비는 때가 언제나 있다고 적는다. (1)의 r = 1 의 경우가 이것에 해당한다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.4절, Exercise 5.1 (pp.80–81)"
    checked: original
    note: "응급실에 환자가 포아송 과정으로 오고 치료 시간이 지수분포를 따를 때, 정상분포가 있는 것이 λ < μ 일 때뿐임을 보이고 정상분포와 체류 시간의 평균을 구하게 하는 문제이다. (1), (2), (3)과 대응한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
출생–사망 과정은 [[birth-death-process|출생–사망 과정]], 비율행렬의 정상분포와 되돌아옴의 종류는 [[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]], 연속시간 마르코프 연쇄의 확률 $P^q_\nu$와 좌표 $X_t$는 [[continuous-time-markov-chain|연속시간 마르코프 연쇄와 그 경로]], 전이 반군 $\Pi_t$는 [[uniformized-transition-semigroup|비율행렬과 전이 반군]]의 것이다. $0$부터 센 기하분포 $g^0_p(n) = (1-p)^n\,p$는 [[geometric-distribution|기하분포]], 서로 독립인 지수분포는 [[exponential-waiting-times|대기시간은 독립인 지수분포를 따른다]]의 것이다.

**M/M/1 대기행렬.** $\lambda$와 $\mu$를 양의 실수라 하자. 상태의 집합이 $\mathbb{Z}_{\ge 0}$이고
$$
\begin{gathered}
q(n, n+1) = \lambda \ (n \ge 0), \\
q(n, n-1) = \mu \ (n \ge 1)
\end{gathered}
$$
인 출생–사망 과정을 도착 비율이 $\lambda$이고 서비스 비율이 $\mu$인 **M/M/1 대기행렬**(M/M/1 queue)이라 한다. 상태 $n$은 창구에서 일을 보고 있는 사람까지 센 손님의 수이다. $r = \dfrac{\lambda}{\mu}$를 **이용률**(utilization)이라 한다. $\mathcal{T}$는 $0$ 이상인 실수로 된 가산집합이고 $0 \in \mathcal{T}$이다.

다음이 성립한다. $\nu$는 $\mathbb{Z}_{\ge 0}$ 위의 분포이다.

1. (세 경우) $r < 1$이면 $q$는 양으로 되돌아오고 하나뿐인 정상분포는 $\pi(n) = (1 - r)\,r^n$이다. $r = 1$이면 영으로 되돌아오고, $r > 1$이면 되돌아오지 않는다. $r \ge 1$이면 정상분포가 없고, 모든 $n$에서 $\lim_{t \to \infty} (\nu\Pi_t)(n) = 0$이다.
2. (줄의 길이) $r < 1$이라 하자. 정상분포 $\pi$는 $g^0_{1-r}$이다. $P^q_\pi$에 대하여 모든 $t \in \mathcal{T}$와 $n \ge 0$에서 $P^q_\pi(X_t \ge n) = r^n$이고, 특히 창구가 바쁠 확률은 $P^q_\pi(X_t \ge 1) = r$이다. 줄의 길이의 평균과 분산은
   $$
   \begin{gathered}
   \sum_{n=0}^{\infty} n\,\pi(n) = \frac{r}{1 - r}, \\
   \sum_{n=0}^{\infty} \Bigl(n - \frac{r}{1 - r}\Bigr)^2\pi(n) = \frac{r}{(1 - r)^2}
   \end{gathered}
   $$
   이다. 일을 보고 있는 사람을 뺀, 기다리는 사람의 수의 평균은 $\sum_{n \ge 1} (n - 1)\,\pi(n) = \dfrac{r^2}{1 - r}$이다. 처음 분포 $\nu$가 무엇이든 $\lim_{t \to \infty} \sum_{n} |(\nu\Pi_t)(n) - \pi(n)| = 0$이다.
3. (정상분포인 줄 뒤에 선 손님) $r < 1$이라 하고, $s \in \mathcal{T}$라 하자. $Y_1, Y_2, \dots$를 어떤 확률 $P'$에 대하여 서로 독립이고 모두 비율이 $\mu$인 지수분포를 따르는 열이라 하고, $P^q_\pi$와 $P'$의 독립인 결합을 $Q$라 하자([[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (2)의 (i)). $Q$에 대하여
   $$
   \begin{aligned}
   W &= Y_1 + \dots + Y_{X_s}, \\
   V &= Y_1 + \dots + Y_{X_s + 1}
   \end{aligned}
   $$
   로 둔다. $X_s = 0$이면 $W = 0$이다. 시각 $s$에 줄 뒤에 선 손님의 앞에 $X_s$명이 있고 손님마다 일을 보는 시간이 $Y_i$일 때, $W$는 그 손님이 **기다리는 시간**, $V$는 일을 마치고 떠날 때까지의 **체류 시간**이다.
   - (i) $V$는 비율이 $\mu - \lambda$인 지수분포를 따르고 $\mathbb{E}(V) = \dfrac{1}{\mu - \lambda}$이다.
   - (ii) $Q(W = 0) = 1 - r$이고, 모든 실수 $t \ge 0$에서 $Q(W > t) = r\exp(-(\mu - \lambda)t)$이며 $\mathbb{E}(W) = \dfrac{r}{\mu - \lambda}$이다.
:::

:::english
Birth–death processes are as in the entry of that name; stationary distributions and types of recurrence of a rate matrix are as in the entry on stationary distributions and convergence in continuous time, the probability $P^q_\nu$ of the continuous-time Markov chain and the coordinates $X_t$ as in the entry on continuous-time Markov chains and their paths, and the transition semigroup $\Pi_t$ as in the entry on rate matrices and transition semigroups. The geometric distribution counted from $0$, $g^0_p(n) = (1-p)^n\,p$, is as in the entry on the geometric distribution, and independent exponential distributions are as in the entry on waiting times being independent and exponential.

**The M/M/1 queue.** Let $\lambda$ and $\mu$ be positive real numbers. The birth–death process with state set $\mathbb{Z}_{\ge 0}$ and
$$
\begin{gathered}
q(n, n+1) = \lambda \ (n \ge 0), \\
q(n, n-1) = \mu \ (n \ge 1)
\end{gathered}
$$
is called the **M/M/1 queue** with arrival rate $\lambda$ and service rate $\mu$. The state $n$ is the number of customers, including the one being served. We call $r = \dfrac{\lambda}{\mu}$ the **utilization**. $\mathcal{T}$ is a countable set of nonnegative real numbers with $0 \in \mathcal{T}$.

The following hold. Here $\nu$ is a distribution on $\mathbb{Z}_{\ge 0}$.

1. (Three cases) If $r < 1$, then $q$ is positive recurrent and its only stationary distribution is $\pi(n) = (1 - r)\,r^n$. If $r = 1$ it is null recurrent, and if $r > 1$ it is transient. If $r \ge 1$, there is no stationary distribution, and $\lim_{t \to \infty} (\nu\Pi_t)(n) = 0$ for all $n$.
2. (The length of the line) Let $r < 1$. The stationary distribution $\pi$ is $g^0_{1-r}$. With respect to $P^q_\pi$ we have $P^q_\pi(X_t \ge n) = r^n$ for all $t \in \mathcal{T}$ and $n \ge 0$; in particular the probability that the server is busy is $P^q_\pi(X_t \ge 1) = r$. The mean and variance of the length of the line are
   $$
   \begin{gathered}
   \sum_{n=0}^{\infty} n\,\pi(n) = \frac{r}{1 - r}, \\
   \sum_{n=0}^{\infty} \Bigl(n - \frac{r}{1 - r}\Bigr)^2\pi(n) = \frac{r}{(1 - r)^2}.
   \end{gathered}
   $$
   The mean number of people waiting, not counting the one being served, is $\sum_{n \ge 1} (n - 1)\,\pi(n) = \dfrac{r^2}{1 - r}$. For every initial distribution $\nu$ we have $\lim_{t \to \infty} \sum_{n} |(\nu\Pi_t)(n) - \pi(n)| = 0$.
3. (A customer joining a line in its stationary distribution) Let $r < 1$ and $s \in \mathcal{T}$. Let $Y_1, Y_2, \dots$ be a sequence that is independent and exponentially distributed with rate $\mu$ with respect to some probability $P'$, and let $Q$ be the independent coupling of $P^q_\pi$ and $P'$ ((i) of (2) of the entry on independent coordinates and transfer). With respect to $Q$ put
   $$
   \begin{aligned}
   W &= Y_1 + \dots + Y_{X_s}, \\
   V &= Y_1 + \dots + Y_{X_s + 1}.
   \end{aligned}
   $$
   If $X_s = 0$, then $W = 0$. When a customer joins the line at time $s$ with $X_s$ people ahead and the service times are the $Y_i$, $W$ is the **waiting time** of that customer and $V$ is the **sojourn time** until the customer has been served and leaves.
   - (i) $V$ is exponentially distributed with rate $\mu - \lambda$ and $\mathbb{E}(V) = \dfrac{1}{\mu - \lambda}$.
   - (ii) $Q(W = 0) = 1 - r$, $Q(W > t) = r\exp(-(\mu - \lambda)t)$ for all real $t \ge 0$, and $\mathbb{E}(W) = \dfrac{r}{\mu - \lambda}$.
:::

## 직관

창구가 하나인 우체국을 생각합시다. 손님은 비율 $\lambda$의 포아송 과정으로 오고, 한 사람의 일은 평균 $\tfrac{1}{\mu}$만큼 걸리는 지수분포의 시간이 걸립니다. 이름의 두 M 은 도착과 서비스가 모두 기억이 없다는 뜻이고 $1$은 창구의 수입니다. 기억이 없으므로 앞 손님이 언제 왔는지, 지금 손님이 얼마나 오래 일을 보고 있는지를 적어 두지 않아도 됩니다. 줄의 길이만 알면 앞일의 확률이 정해집니다.

이용률 $r$은 단위 시간에 새로 들어오는 일의 양입니다. $r < 1$이면 창구가 일을 따라잡고, 바쁜 시간의 몫이 꼭 $r$입니다. $r$이 $1$에 가까워지면 줄이 얼마나 길어지는지에 놀라게 됩니다. $r = 0.9$이면 평균 $9$명이지만 $r = 0.99$이면 평균 $99$명입니다. 창구가 노는 시간을 $10\%$에서 $1\%$로 줄인 값으로 줄이 열한 배가 됩니다. 도착과 서비스의 우연한 흔들림을 흡수할 여유가 노는 시간이기 때문입니다.

$r = 1$은 꼭 맞는 것이 아니라 경계입니다. 줄은 언젠가 비지만 비는 때가 드물어지고, 시각 $t$에 줄의 길이가 정해진 수일 확률은 $0$으로 갑니다.

체류 시간의 계산은 지수분포를 우연한 개수만큼 더하는 일입니다. 정상분포인 줄 뒤에 서면 앞에 있는 사람의 수가 기하분포이고, 거기에 자기 자신을 더합니다. 비율 $\mu$의 종이 울릴 때마다 확률 $1 - r$의 동전을 던져 앞면이 나오면 끝난다고 보면, 끝나는 시각은 솎아낸 과정의 첫 도착이므로 비율 $\mu(1 - r) = \mu - \lambda$의 지수분포입니다.

## 증명

:::idea
줄의 길이는 비율이 모두 같은 출생–사망 과정이므로 (1), (2)는 그 정리에 넣어 계산한다. 체류 시간은 앞에 선 사람의 수로 나누어, 지수분포의 합의 꼬리가 포아송분포의 부분합이라는 것을 쓴다.
:::

:::hint
앞에 $n$명이 있을 때 $V > t$일 확률은 $\sum_{j=0}^{n} \psi_{\mu t}(j)$이다. $\pi(n)$을 곱해 더한 뒤 합의 차례를 바꾼다.
:::

:::proof
**(1)** [[birth-death-process|출생–사망 과정]]의 기호로 $\gamma(n) = r^n$이고 $\rho_n = r^{-n}$이다. $r < 1$이면 $\sum \gamma(n) = \frac{1}{1 - r}$이고([[geometric-series|등비급수]]), $r = 1$이면 $\sum \gamma(n) = \sum \rho_n = \infty$이며, $r > 1$이면 $\sum \rho_n < \infty$이다. 같은 항목의 (2)와 (4)에서 결론이 나온다. 마지막 문장은 [[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]]의 (5)이다.

**(2)** $\pi(n) = r^n(1 - r) = g^0_{1-r}(n)$이다. 정상분포에서 출발하면 $P^q_\pi(X_t = k) = \pi(k)$이므로([[stationary-distribution-in-continuous-time|연속시간의 정상분포와 수렴]]의 (2)) $P^q_\pi(X_t \ge n) = \sum_{k \ge n} (1 - r)r^k = r^n$이다. $g^0_p$의 평균은 $\frac{1-p}{p}$이고([[expectations-of-standard-distributions|표준 분포의 기댓값]]의 (2)), 분산은 $\frac{1-p}{p^2}$이다([[variances-of-standard-distributions|여러 분포의 분산]]의 (2)). $p = 1 - r$로 둔다. 기다리는 사람의 수의 평균은 $\sum_{n \ge 1} n\pi(n) - \sum_{n \ge 1} \pi(n) = \frac{r}{1 - r} - r = \frac{r^2}{1 - r}$이다. 마지막 문장은 같은 항목의 (5)이다.

**(3)** $U_0 = 0$, $U_n = Y_1 + \dots + Y_n$이라 하고, [[poisson-distribution|포아송분포]]를 $\psi_a$로 쓰자. 실수 $t \ge 0$에서 [[poisson-counts-from-waiting-times|지수 대기시간에서 세는 횟수]]의 (2)에 의해 $P'(U_n > t) = \sum_{j=0}^{n-1} \psi_{\mu t}(j)$이다. $\{V > t\}$는 서로소인 사건 $\{X_s = n\} \cap \{U_{n+1} > t\}$($n \ge 0$)들의 합집합이고, $\{W > t\}$는 $\{X_s = n\} \cap \{U_n > t\}$($n \ge 1$)들의 합집합이다. $\{U_n > t\}$는 $Y_i > 2^{-m}k_i$($k_i \ge 0$)이고 $2^{-m}(k_1 + \dots + k_n) \ge t$인 $m$, $k_1, \dots, k_n$에 걸친 $\bigcap_i \{Y_i > 2^{-m}k_i\}$들의 합집합과 거의 확실히 같으므로, $n$과 $t$의 가산집합에 걸친 급수 표현의 족이 주어진 족에서 정해진다([[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (iv), [[exponential-waiting-times|대기시간은 독립인 지수분포를 따른다]]의 (1)). 따라서 $\{V > t\}$와 $\{W > t\}$의 확률이 정해지고, 독립인 결합의 성질([[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (2)의 (iii))과 [[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (ii)에 의해
$$
\begin{aligned}
&Q(V > t) = \sum_{n=0}^{\infty} \pi(n) \sum_{j=0}^{n} \psi_{\mu t}(j) \\
&= \sum_{j=0}^{\infty} \psi_{\mu t}(j) \sum_{n=j}^{\infty} (1 - r)r^n \\
&= \sum_{j=0}^{\infty} \psi_{\mu t}(j)\,r^j \\
&= \exp(-\mu t)\exp(\mu t r) \\
&= \exp(-(\mu - \lambda)t)
\end{aligned}
$$
이다. 합의 차례는 [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)로 바꾸고, 끝에서 둘째 줄은 [[exponential-power-series|지수함수의 멱급수]]의 (1)이다. 이진 시각 $t$에 걸친 급수 표현의 족이 정해지므로 $V$는 비율이 $\mu - \lambda > 0$인 지수분포를 따르고, 평균은 [[exponential-waiting-times|대기시간은 독립인 지수분포를 따른다]]의 (4)이다.

같은 계산에서
$$
\begin{aligned}
&Q(W > t) = \sum_{n=1}^{\infty} \pi(n) \sum_{j=0}^{n-1} \psi_{\mu t}(j) \\
&= \sum_{j=0}^{\infty} \psi_{\mu t}(j)\,r^{j+1} \\
&= r\exp(-(\mu - \lambda)t)
\end{aligned}
$$
이다. $W \ge 0$이므로 $t = 0$으로 두면 $Q(W = 0) = 1 - r$이다. $W = \sum_{i=1}^{\infty} Y_i\,\chi_{\{X_s \ge i\}}$이고 $Y_i$와 $\{X_s \ge i\}$는 독립인 결합의 두 부분의 것이므로 $\mathbb{E}(Y_i\,\chi_{\{X_s \ge i\}}) = \frac{1}{\mu}\,r^i$이다. 이 값들의 합이 유한하고 이 함수들의 급수 표현의 족은 $Y_i$들의 족에서 정해지므로, [[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (5)의 (iii)에 의해 $\mathbb{E}(W) = \frac{1}{\mu} \cdot \frac{r}{1 - r} = \frac{r}{\mu - \lambda}$이다.
:::

## 예시와 반례

:::example[주유소]
주유기가 하나인 주유소에 차가 한 시간에 평균 $20$대 오고, 한 대를 채우는 데 평균 $2$분이 걸린다고 합시다. $\lambda = 20$, $\mu = 30$이므로 $r = \tfrac{2}{3}$입니다. 정상분포에서 주유소에 있는 차는 평균 $2$대이고, 기다리지 않고 바로 넣을 확률은 $\tfrac{1}{3}$입니다. 체류 시간의 평균은 $\tfrac{1}{10}$시간, 곧 $6$분이고 그 가운데 기다리는 시간의 평균이 $4$분입니다. $2$분보다 오래 기다릴 확률은 $\tfrac{2}{3}e^{-10/30} \approx 0.478$입니다.
:::

:::example[두 배로 빠른 창구 하나와 보통 창구 둘]
손님이 비율 $\lambda = 1$로 온다고 합시다. 비율 $2$로 일하는 창구 하나이면 $r = \tfrac{1}{2}$이고 줄의 길이의 평균은 $1$입니다. 비율 $1$로 일하는 창구가 둘이면 [[birth-death-process|출생–사망 과정]]의 (6)의 (ii)에서 $\gamma(0) = 1$, $\gamma(n) = 2^{-(n-1)}$($n \ge 1$)이므로 합은 $3$이고 평균은 $\tfrac{1}{3}\sum_{n \ge 1} n2^{-(n-1)} = \tfrac{4}{3}$입니다. 일을 처리하는 힘을 모두 합치면 같지만, 손님이 한 명일 때 둘째 창구가 노는 만큼 창구 둘이 느립니다.
:::

:::counterexample[도착 비율과 서비스 비율이 같으면 정상분포가 없다]
$\lambda = \mu$이면 도착과 서비스가 평균으로는 꼭 맞습니다. 그래도 정상분포는 없습니다. 모든 $n$에서 $\gamma(n) = 1$이어서 합이 무한하기 때문입니다. 줄이 짧은 채로 유지되기는커녕, $K$가 무엇이든 시각 $t$의 줄의 길이가 $K$ 이하일 확률이 $0$으로 갑니다.
:::

:::counterexample[기다리는 시간은 지수분포를 따르지 않는다]
(3)의 $W$는 줄이 비어 있을 수 있으므로 지수분포를 따르지 않습니다. $Q(W = 0) = 1 - r > 0$인데 지수분포를 따르는 함수가 $0$일 확률은 $0$입니다. 기다리게 되었다는 조건을 붙이면 $\tfrac{Q(W > t)}{Q(W > 0)} = \exp(-(\mu - \lambda)t)$이므로 다시 지수분포의 꼬리입니다.
:::

:::remark[(3)이 가정하는 것]
(3)에서 앞에 있는 사람의 수가 정상분포를 따르고, 일을 보는 시간이 줄의 길이와 독립이라는 것은 결론이 아니라 모형의 가정입니다. 맨 앞의 손님은 이미 일을 보고 있었지만, 지수분포가 무기억성을 가지므로 남은 시간도 비율 $\mu$의 지수분포로 놓았습니다. $n$번째로 도착하는 손님이 실제로 정상분포의 줄을 보게 되는지는 이 항목이 말하지 않습니다.
:::

## 확인 질문

:::check[도착 비율과 서비스 비율을 모두 두 배로 하면 줄의 길이와 체류 시간의 평균은 어떻게 되는가?]
$r$이 그대로이므로 줄의 길이의 평균은 같습니다. 체류 시간의 평균 $\tfrac{1}{\mu - \lambda}$은 절반이 됩니다.
:::

:::check[체류 시간의 평균에서 기다리는 시간의 평균을 빼면 무엇인가?]
$\tfrac{1}{\mu - \lambda} - \tfrac{r}{\mu - \lambda} = \tfrac{1 - r}{\mu(1 - r)} = \tfrac{1}{\mu}$로, 자기 일을 보는 시간의 평균입니다.
:::
