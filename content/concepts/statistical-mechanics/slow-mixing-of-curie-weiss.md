---
title: 저온에서 느린 글라우버 연쇄
title_en: Slow Mixing of the Glauber Chain at Low Temperature
aliases: [저온에서 느린 글라우버 연쇄, 느린 섞임, 준안정성, slow mixing, torpid mixing, bottleneck, metastability of the Curie-Weiss model]
kind: theorem
field: statistical-mechanics
msc: ["60J10", "82C20", "82B20"]
level: undergrad
summary: 역온도가 1보다 큰 퀴리–바이스 모형의 글라우버 연쇄는 스핀의 합이 음수인 쪽에서 양수인 쪽으로 넘어가는 데에 스핀의 수에 대하여 지수적으로 많은 걸음이 걸린다. 넘어가려면 스핀의 합이 −1인 드문 배열을 지나야 하기 때문이다.
requires: [glauber-and-metropolis-chains, glauber-rapid-mixing, curie-weiss-model, curie-weiss-free-energy, curie-weiss-concentration, mean-field-equation, binary-entropy-function, path-space-of-a-transition-matrix, conditional-probability, natural-logarithm, exponential-function]
proof: full
sources:
  - ref: levin-luczak-peres-curie-weiss
    loc: "1.3절, Theorem 2와 Theorem 3 사이의 글, p.4, 5절의 첫머리, pp.29–30"
    checked: original
    note: "출처는 β > 1 일 때 섞이는 시간이 n 에 대하여 적어도 지수적이라는 것을 치거 부등식과 스핀의 평균의 분포로 볼 수 있다고 적는다. 5절의 첫머리는 스핀의 평균의 부호로 배열을 둘로 나누어 치거 상수가 n 에 대하여 지수적으로 작다는 것까지 적고, 자세한 증명은 다른 책으로 돌린다. 둘로 나누는 것은 여기의 A 와 같은 발상이다. 여기서는 치거 부등식 대신, 스핀의 합이 음수인 쪽에서 시작한 연쇄가 밖으로 나갈 확률을 직접 어림한다."
status: reviewed
review_note: "2026-12-31 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-31
added: 2026-12-31
---

:::statement
$\beta > 1$이고 $n$은 홀수인 자연수이다. $M$과 외부장이 $0$인 [[curie-weiss-model|퀴리–바이스 모형]]의 분포 $\mu = \mu^{\mathrm{cw}}_{n;\beta,0}$은 그 항목의 것이고, 압력 $\psi^{\mathrm{cw}}(\beta, 0)$은 [[curie-weiss-free-energy|퀴리–바이스 모형의 압력]]의 것이다. $P$는 이 모형을 모든 상호작용이 $\beta/n$인 완전그래프 위의 이징 모형으로 보았을 때의 [[glauber-and-metropolis-chains|글라우버 연쇄]]이다. $\Omega = \{-1, 1\}^{\{1, \dots, n\}}$에서
$$
\begin{aligned}
A &= \{\sigma \in \Omega : M(\sigma) < 0\}, \\
c &= \tfrac{1}{2}\bigl(\psi^{\mathrm{cw}}(\beta, 0) - \ln 2\bigr)
\end{aligned}
$$
로 둔다. $c$는 $n$에 따라 달라지지 않는다. 다음이 성립한다. $t$는 자연수이다.

1. (좁은 목) $\mu(A) = \frac{1}{2}$이다. $\sigma \in A$, $\tau \notin A$이고 $P(\sigma, \tau) > 0$이면 $M(\sigma) = -1$이고 $M(\tau) = 1$이다.
2. (나갈 확률) 처음 분포가 $A$가 주어졌을 때의 $\mu$, 곧 $\sigma \in A$에서 $2\mu(\sigma)$이고 $A$ 밖에서 $0$인 것이라 하자. 연쇄가 시각 $0$부터 $t$까지 가운데 어느 때라도 $A$ 밖에 있을 확률은 $2t\,\mu(M = -1)$ 이하이다.
3. (목의 확률) $c > 0$이다. $n^2 \ge \dfrac{\beta}{2c}$이면
   $$
   \mu(M = -1) \le (n + 1)\exp(-cn)
   $$
   이다.
4. (느린 섞임) $n^2 \ge \dfrac{\beta}{2c}$이면
   $$
   \begin{aligned}
   &P^t(\sigma, A) - \mu(A) \\
   &\quad \ge \tfrac{1}{2} - 2t(n + 1)\exp(-cn)
   \end{aligned}
   $$
   인 $\sigma \in A$가 있다. 특히 $t \le \dfrac{\exp(cn)}{8(n + 1)}$이면 $P^t(\sigma, A) - \mu(A) \ge \frac{1}{4}$인 $\sigma \in A$가 있다.
:::

:::english
Let $\beta > 1$ and let $n$ be an odd natural number. $M$ and the distribution $\mu = \mu^{\mathrm{cw}}_{n;\beta,0}$ of the Curie–Weiss model with zero external field, and the pressure $\psi^{\mathrm{cw}}(\beta, 0)$ are as defined earlier. Let $P$ be the Glauber chain of this model, regarded as the Ising model on the complete graph with all couplings $\beta/n$. In $\Omega = \{-1, 1\}^{\{1, \dots, n\}}$ put
$$
\begin{aligned}
A &= \{\sigma \in \Omega : M(\sigma) < 0\}, \\
c &= \tfrac{1}{2}\bigl(\psi^{\mathrm{cw}}(\beta, 0) - \ln 2\bigr).
\end{aligned}
$$
The number $c$ does not depend on $n$. The following hold, where $t$ is a natural number.

1. (The bottleneck) $\mu(A) = \frac{1}{2}$. If $\sigma \in A$, $\tau \notin A$ and $P(\sigma, \tau) > 0$, then $M(\sigma) = -1$ and $M(\tau) = 1$.
2. (Probability of leaving) Let the initial distribution be $\mu$ given $A$, that is, $2\mu(\sigma)$ for $\sigma \in A$ and $0$ outside $A$. The probability that the chain is outside $A$ at some time from $0$ to $t$ is at most $2t\,\mu(M = -1)$.
3. (Probability of the bottleneck) $c > 0$. If $n^2 \ge \dfrac{\beta}{2c}$, then
   $$
   \mu(M = -1) \le (n + 1)\exp(-cn).
   $$
4. (Slow mixing) If $n^2 \ge \dfrac{\beta}{2c}$, then there is $\sigma \in A$ with
   $$
   \begin{aligned}
   &P^t(\sigma, A) - \mu(A) \\
   &\quad \ge \tfrac{1}{2} - 2t(n + 1)\exp(-cn).
   \end{aligned}
   $$
   In particular, if $t \le \dfrac{\exp(cn)}{8(n + 1)}$, then there is $\sigma \in A$ with $P^t(\sigma, A) - \mu(A) \ge \frac{1}{4}$.
:::

## 직관

$\beta > 1$이면 스핀의 평균은 $m_0$ 근처와 $-m_0$ 근처의 두 골짜기에 모여 있습니다. 두 골짜기의 확률은 같습니다. 그런데 연쇄는 한 걸음에 스핀 하나만 바꾸므로, 음의 골짜기에서 양의 골짜기로 가려면 스핀의 합이 $-1$인 배열을 반드시 지나야 합니다. 이런 배열은 두 골짜기 사이의 높은 고개이고 그 확률은 $n$에 대하여 지수적으로 작습니다.

평형에 있는 연쇄가 한 걸음에 고개를 넘을 확률은 고갯마루에 있을 확률보다 클 수 없습니다. 그러니 $t$걸음 안에 넘을 확률은 그 $t$배쯤을 넘지 못하고, 이것이 $1$에 가까워지려면 $t$가 지수적으로 커야 합니다.

같은 모형에서 $\beta < 1$이면 $n\ln n$에 비례하는 걸음으로 충분합니다([[glauber-rapid-mixing|고온에서 빠르게 섞이는 글라우버 연쇄]]의 (4)). 분포의 모양이 한 봉우리에서 두 봉우리로 바뀌는 것이, 그 분포를 만들어 내는 데에 걸리는 시간에도 나타납니다. 연쇄가 $\mu$로 수렴한다는 것 자체는 $\beta$와 관계없이 참입니다.

## 증명

:::idea
시각 $s$에 처음 밖으로 나가려면 시각 $s - 1$에 $M = -1$이어야 한다. 처음 분포가 $2\mu$ 이하이므로 어느 시각의 분포도 $2\mu$ 이하이다.
:::

:::hint
$\mu P = \mu$이고 $P$의 성분은 $0$ 이상이다. $u \le 2\mu$이면 $uP^s$는 어떤가?
:::

:::proof
**(1)** $n$이 홀수이므로 $M$의 값은 홀수이고 $0$이 아니다. 퀴리–바이스 모형의 (3)에 의해 $M < 0$일 확률과 $M > 0$일 확률이 같으므로 $\mu(A) = \frac{1}{2}$이다. $P(\sigma, \tau) > 0$이면 $\sigma$와 $\tau$는 스핀 하나 이하에서만 다르므로 $|M(\tau) - M(\sigma)| \le 2$이다. $M(\sigma) \le -1$이고 $M(\tau) \ge 1$이면 $M(\sigma) = -1$, $M(\tau) = 1$이다.

**(2)** $\Omega$의 원소에 번호를 붙이고, 처음 분포를 $u$라 하자. [[path-space-of-a-transition-matrix|유한 시각의 경로 공간]]의 $t$단계 경로 공간의 확률 $P_{u,t}$로 생각한다. 모든 $\sigma$에서 $u(\sigma) \le 2\mu(\sigma)$이고 $\mu P^s = \mu$이므로(글라우버 연쇄와 메트로폴리스 연쇄의 (1)의 (i)과 (2)), $0$ 이상인 모든 정수 $s$에서 $(uP^s)(\sigma) \le 2\mu(\sigma)$이다.

처음 상태는 확률 $1$로 $A$에 든다. $A$에서 시작한 경로가 시각 $t$까지 $A$ 밖에 있은 적이 있으면, 처음으로 밖에 있는 시각 $s$에 대하여 $1 \le s \le t$이고 시각 $s - 1$의 상태는 $A$에, 시각 $s$의 상태는 $A$ 밖에 든다. 확률이 양수인 경로에서는 (1)에 의해 시각 $s - 1$에 $M = -1$이다. 시각 $s - 1$의 상태의 분포는 $uP^{s-1}$이므로(유한 시각의 경로 공간의 (3)의 (ii)와 (5)) 이 확률은 $2\mu(M = -1)$ 이하이다. $s = 1, \dots, t$에 대하여 더하면 된다.

**(3)** $I(s) = \frac{\beta s^2}{2} + \operatorname{h}\bigl(\frac{1 + s}{2}\bigr)$라 하자. 퀴리–바이스 모형의 압력의 (3)에 의해 $I$의 최댓값은 $\psi^{\mathrm{cw}}(\beta, 0)$이고, $\beta > 1$이면 [[mean-field-equation|평균장 방정식]]의 (1)과 (3)에 의해 최댓값을 갖는 점은 $m_0(\beta) > 0$과 $-m_0(\beta)$뿐이다. 따라서 $\ln 2 = I(0) < \psi^{\mathrm{cw}}(\beta, 0)$이고 $c > 0$이다.

이진 엔트로피의 값은 $\ln 2$ 이하이므로([[binary-entropy-function|이진 엔트로피 함수]]의 (6)) $n^2 \ge \frac{\beta}{2c}$이면
$$
\begin{aligned}
I\Bigl(-\frac{1}{n}\Bigr) &\le \frac{\beta}{2n^2} + \ln 2 \\
&\le c + \ln 2 = \psi^{\mathrm{cw}}(\beta, 0) - c
\end{aligned}
$$
이다. [[curie-weiss-concentration|평균 스핀의 집중]]의 (1)을 $D = \{-\frac{1}{n}\}$에 쓰면 된다.

**(4)** (2)와 (3)에 의해 처음 분포가 $u$일 때 시각 $t$에 $A$에 있을 확률은 $1 - 2t(n + 1)\exp(-cn)$ 이상이다. 이 확률은 $\sum_{\sigma \in A}u(\sigma)P^t(\sigma, A)$, 곧 $\sigma \in A$에 대한 $P^t(\sigma, A)$의 가중평균이므로, $P^t(\sigma, A)$가 이 값 이상인 $\sigma \in A$가 있다. $\mu(A) = \frac{1}{2}$을 빼면 된다. $t \le \frac{\exp(cn)}{8(n + 1)}$이면 빼는 수가 $\frac{1}{4}$ 이하이다.
:::

## 예시와 반례

:::example[역온도 2]
$\beta = 2$이면 $m_0 \approx 0.9575$이고 $\psi^{\mathrm{cw}}(2, 0) \approx 1.0197$이므로 $c \approx 0.163$입니다. $\frac{\beta}{2c} \approx 6.1$이므로 $n \ge 3$인 홀수에서 (3)과 (4)를 쓸 수 있습니다. $n = 201$이면 $\frac{\exp(cn)}{8(n + 1)}$은 $10^{11}$보다 큽니다. 스핀이 $201$개뿐인데도 천억 걸음 뒤까지 처음의 쏠림이 남는 시작 배열이 있습니다.
:::

:::example[스핀이 하나일 때]
$n = 1$이면 $A = \{-1\}$이고 $\mu(M = -1) = \frac{1}{2}$입니다. (2)의 어림은 $t$ 이상이므로 아무것도 알려 주지 않습니다. 실제로 한 걸음 뒤에 분포가 $\mu$가 됩니다. 느림은 $n$이 클 때의 현상입니다.
:::

:::counterexample[어떤 시작에서나 느린 것은 아니다]
처음 분포가 $\mu$이면 모든 시각의 분포가 $\mu$입니다. 또 처음 분포가 $\sigma$와 $-\sigma$에 $\frac{1}{2}$씩이면, 대칭에 의해 모든 시각에 $A$에 있을 확률이 정확히 $\frac{1}{2} = \mu(A)$입니다. (4)는 나쁜 시작 배열이 있다는 것이고, 모든 처음 분포가 나쁘다는 것이 아닙니다.
:::

## 확인 질문

:::check[n 이 짝수이면 증명의 어디를 고쳐야 하는가?]
$M = 0$인 배열이 있어 $\mu(A) < \frac{1}{2}$입니다. $A$에서 나가는 걸음은 $M = -2$에서 $M = 0$으로 가는 것이 됩니다. 처음 분포는 $\mu(\sigma)/\mu(A)$이고, 목의 확률은 $M = -2$일 확률로 바뀝니다. 이 확률도 지수적으로 작으므로 같은 방법이 통합니다.
:::

:::check[이 정리와 글라우버 연쇄가 언제나 μ 로 수렴한다는 것은 어긋나지 않는가?]
어긋나지 않습니다. $n$을 고정하고 $t$를 키우면 $2t(n + 1)\exp(-cn)$이 커져 (4)의 어림은 뜻을 잃고, $P^t(\sigma, A)$는 $\frac{1}{2}$로 갑니다. (4)는 수렴이 시작되기까지의 시간이 $n$과 함께 지수적으로 늘어난다는 것입니다.
:::
