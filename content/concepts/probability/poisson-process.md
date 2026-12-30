---
title: 포아송 과정
title_en: The Poisson Process
aliases: [포아송 과정의 확률, 비율, 증분, 강도, Poisson process, rate, intensity, independent increments]
kind: definition
field: probability
msc: ["60G55", "60J10"]
level: undergrad
summary: "가산 개의 시각에서 센 횟수의 확률을, 겹치지 않는 시간 구간의 횟수가 서로 독립이고 포아송분포를 따르도록 정한다. 그런 확률이 하나 있음을 증명하고, 시각을 옮기거나 늘린 것도 포아송 과정이며 횟수를 시간으로 나눈 것이 비율로 거의 확실히 수렴함을 보인다."
requires: [path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, independent-coordinates-and-transfer, markov-chain-on-countable-states, sum-of-nonnegative-terms-over-a-set, operations-on-countable-sets, poisson-distribution, expectations-of-standard-distributions, exponential-function, laws-of-exponential-function, binomial-theorem, binomial-coefficient, floor-function]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.1절 The Poisson process, Definition 5.1.1 (p.65), Definition 5.1.2 (pp.65–66), Theorem 5.1.3 (p.66), 5.1절 끝의 정상 증분 (p.68), 5.4절 Exercise 5.5 (p.81)"
    checked: original
    note: "Definition 5.1.2 는 N_0 = 0, 증분의 독립, 짧은 시간에 한 번과 두 번 이상 일어날 확률의 크기로 포아송 과정을 정의하고, Theorem 5.1.3 이 미분방정식을 풀어 N_t 의 분포가 포아송분포임을 보인다. 이 항목은 증분의 분포가 포아송분포라는 것을 정의에 넣고 그런 확률이 있음을 증명한다. 시각은 모든 실수가 아니라 가산집합이다. 반례 '비율을 동전으로 고르는 과정'은 비율이 두 값 가운데 하나인 과정을 묻는 Exercise 5.5 와 같은 대상이다."
  - ref: berglund-processus-aleatoires
    loc: "4.1절, Proposition 4.1.3 (p.68); 5.1절 Construction par la fonction de comptage, Définition 5.1.1 (p.76), Théorème 5.1.3 (p.77)"
    checked: original
    note: "Définition 5.1.1 은 다섯 조건으로 과정을 정의하고 Théorème 5.1.3 이 횟수의 분포가 포아송분포임을 보인다. Proposition 4.1.3 은 독립인 두 포아송분포의 합이 포아송분포라는 것이고, (1)의 증명에서 가운데 시각을 더할 때의 등식과 같은 계산이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
경로 공간 $S^T$, 시각, 상태, 좌표, $[u]$, $\mathcal{C}_{T,S}$, 일관된 족이 정하는 확률은 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 것이고, 기댓값, 서로 독립, 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 확률이 정해지는 사건과 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. 포아송분포 $\psi_a(k) = \exp(-a)\,a^k/k!$($a \ge 0$, $k \in \mathbb{Z}_{\ge 0}$)은 [[poisson-distribution|포아송분포]]의 것이고, $\exp$는 [[exponential-function|지수함수]]이다. $\psi_0(0) = 1$이고 $k \ge 1$이면 $\psi_0(k) = 0$이다.

아래에서 $\mathcal{T}$는 $0$ 이상인 실수로 된 가산집합이고 $0 \in \mathcal{T}$이다. 상태의 집합은 $\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$이고, 시각 $t \in \mathcal{T}$의 좌표를 $N_t$로 쓴다. $\lambda$는 $0$ 이상인 실수이다. $s \le t$일 때 $N_t - N_s$를 $s$에서 $t$까지의 **증분**(increment)이라 한다.

**증분의 확률.** $F = \{t_0, t_1, \dots, t_n\} \subseteq \mathcal{T}$이고 $0 = t_0 < t_1 < \dots < t_n$이라 하자($n \ge 0$). $u : F \to \mathbb{Z}_{\ge 0}$이 $u(t_0) = 0$이고 $u(t_0) \le u(t_1) \le \dots \le u(t_n)$이면
$$
\begin{aligned}
&\pi^{\lambda}_F(u) \\
&\ = \prod_{i=1}^{n} \psi_{\lambda(t_i - t_{i-1})}\bigl(u(t_i) - u(t_{i-1})\bigr)
\end{aligned}
$$
로, 아니면 $\pi^{\lambda}_F(u) = 0$으로 둔다. $n = 0$이면 빈 곱은 $1$이다.

**포아송 과정.** 아래 (1)에 의해, $0$을 원소로 갖는 $\mathcal{T}$의 모든 유한 부분집합 $F$와 모든 $u$에서 $P([u]) = \pi^{\lambda}_F(u)$인 $\mathcal{C}_{\mathcal{T},\mathbb{Z}_{\ge 0}}$ 위의 확률 $P$가 정확히 하나 있다. 이것을 **비율**(rate)이 $\lambda$인 **포아송 과정**(Poisson process)**의 확률**이라 하고 $P_{\lambda,\mathcal{T}}$로 쓴다.

**다른 경로 공간에서 나타난 포아송 과정.** $T_0$이 가산집합, $S_0$이 공집합이 아닌 가산집합이고 $P$가 $\mathcal{C}_{T_0,S_0}$ 위의 확률이라 하자. 함수 $M_t : S_0^{T_0} \to \mathbb{Z}_{\ge 0}$($t \in \mathcal{T}$)에 대하여 사건 $\{M_t = a\}$들($t \in \mathcal{T}$, $a \in \mathbb{Z}_{\ge 0}$)의 급수 표현의 족이 주어져 있고, 위와 같은 모든 $F$와 $u$에서
$$
P\Bigl(\bigcap_{t \in F} \{M_t = u(t)\}\Bigr) = \pi^{\lambda}_F(u)
$$
이면 $(M_t)_{t \in \mathcal{T}}$를 비율이 $\lambda$인 **포아송 과정**이라 한다. 이때 $\Phi(x)(t) = M_t(x)$로 정한 $\Phi : S_0^{T_0} \to (\mathbb{Z}_{\ge 0})^{\mathcal{T}}$은 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (3)의 가정을 $P' = P_{\lambda,\mathcal{T}}$로 만족한다. 따라서 $P_{\lambda,\mathcal{T}}$에 대한 확률, 기댓값, 거의 확실히 성립하는 조건은 $\Phi$로 $P$에 옮겨진다. 특히 $P_{\lambda,\mathcal{T}}$에서 좌표의 족 $(N_t)_{t \in \mathcal{T}}$는 이런 과정이다.

다음이 성립한다. (2)–(7)에서 $P = P_{\lambda,\mathcal{T}}$이다.

1. (정해진다) $P_{\lambda,\mathcal{T}}$는 위와 같이 정확히 하나 있다.
2. (증분)
   - (i) $t_0 < t_1 < \dots < t_n$이 $\mathcal{T}$의 원소이면($n \ge 1$, $t_0 = 0$이 아니어도 된다) 증분 $N_{t_1} - N_{t_0}, \dots, N_{t_n} - N_{t_{n-1}}$은 서로 독립이고, $k \in \mathbb{Z}_{\ge 0}$에서 $P(N_{t_i} - N_{t_{i-1}} = k) = \psi_{\lambda(t_i - t_{i-1})}(k)$이다.
   - (ii) $s \le t$가 $\mathcal{T}$의 원소이고 $\mu = \lambda(t - s)$, $Y = N_t - N_s$이면
     $$
     \begin{gathered}
     \mathbb{E}(Y) = \mu, \\
     P(Y \ge 1) = 1 - \exp(-\mu), \\
     P(Y \ge 1) \le \mu, \\
     P(Y \ge 2) \le \tfrac{1}{2}\mu^2
     \end{gathered}
     $$
     이다.
   - (iii) (증분으로 알아보기) 다른 경로 공간의 함수 $M_t$($t \in \mathcal{T}$)에 대하여 사건 $\{M_t = a\}$들의 급수 표현의 족이 주어져 있다고 하자. $(M_t)_{t \in \mathcal{T}}$가 비율이 $\lambda$인 포아송 과정인 것은 정확히, $P(M_0 = 0) = 1$이고 $\mathcal{T}$의 모든 원소 $0 = t_0 < t_1 < \dots < t_n$과 모든 $k_1, \dots, k_n \in \mathbb{Z}_{\ge 0}$에서
     $$
     \begin{aligned}
     &P\Bigl(\bigcap_{i=1}^{n} \{M_{t_i} - M_{t_{i-1}} = k_i\}\Bigr) \\
     &\quad = \prod_{i=1}^{n} \psi_{\lambda(t_i - t_{i-1})}(k_i)
     \end{aligned}
     $$
     일 때이다.
3. (시각 바꾸기) $\mathcal{T}'$도 $0$ 이상인 실수로 된 가산집합이고 $0 \in \mathcal{T}'$이라 하자.
   - (i) $\mathcal{T}' \subseteq \mathcal{T}$이면 $(N_t)_{t \in \mathcal{T}'}$은 비율이 $\lambda$인 포아송 과정이다.
   - (ii) (새 출발) $s \in \mathcal{T}$이고 모든 $t \in \mathcal{T}'$에서 $s + t \in \mathcal{T}$라 하자. $M_t = \max\{N_{s+t} - N_s, 0\}$으로 정한 $(M_t)_{t \in \mathcal{T}'}$은 비율이 $\lambda$인 포아송 과정이고, 거의 확실히 모든 $t \in \mathcal{T}'$에서 $M_t = N_{s+t} - N_s$이다. 또 $\Phi(x)(t) = M_t(x)$라 하면, $s$ 이하인 유한 개의 시각으로 정해지는 모든 집합 $A$와 모든 $B \in \mathcal{C}_{\mathcal{T}',\mathbb{Z}_{\ge 0}}$에서 $P(A \cap \Phi^{-1}(B)) = P(A)\,P_{\lambda,\mathcal{T}'}(B)$이다.
   - (iii) (시간의 단위) $c > 0$이고 모든 $t \in \mathcal{T}'$에서 $ct \in \mathcal{T}$이면 $(N_{ct})_{t \in \mathcal{T}'}$은 비율이 $c\lambda$인 포아송 과정이다.
4. (단조성) 거의 확실히 $N_0 = 0$이고, $s \le t$인 모든 $s, t \in \mathcal{T}$에서 $N_s \le N_t$이다.
5. (비율이 $0$일 때) $\lambda = 0$이면 거의 확실히 모든 $t \in \mathcal{T}$에서 $N_t = 0$이다.
6. (비율은 긴 시간의 평균) $\mathbb{N} \subseteq \mathcal{T}$라 하자. 거의 모든 경로 $x$에서 다음이 성립한다. 모든 양의 실수 $\varepsilon$에 대하여, $t \ge R$인 모든 $t \in \mathcal{T}$에서 $\bigl|\tfrac{1}{t}N_t(x) - \lambda\bigr| \le \varepsilon$인 자연수 $R$이 있다.
7. (같은 간격의 시각) $h > 0$이고 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $nh \in \mathcal{T}$이면, $(N_{nh})_{n \ge 0}$은 처음 분포가 $\delta_0$이고 $j \ge i$이면 $p(i, j) = \psi_{\lambda h}(j - i)$, $j < i$이면 $p(i, j) = 0$인 전이함수 $p$의 [[markov-chain-on-countable-states|마르코프 연쇄]]이다.
:::

:::english
The path space $S^T$, times, states, coordinates, $[u]$, $\mathcal{C}_{T,S}$ and the probability determined by a consistent family are as in the entry on path space over countably many times; the expectation, mutual independence and families of series representations as in the entry on expectation on a path space; events with determined probability and "almost surely" as in the entry on events with determined probability. The Poisson distribution $\psi_a(k) = \exp(-a)\,a^k/k!$ ($a \ge 0$, $k \in \mathbb{Z}_{\ge 0}$) is that of the entry on the Poisson distribution, and $\exp$ is the exponential function. We have $\psi_0(0) = 1$ and $\psi_0(k) = 0$ for $k \ge 1$.

Below, $\mathcal{T}$ is a countable set of real numbers at least $0$, with $0 \in \mathcal{T}$. The set of states is $\mathbb{Z}_{\ge 0} = \{0, 1, 2, \dots\}$, and the coordinate at time $t \in \mathcal{T}$ is written $N_t$. $\lambda$ is a real number at least $0$. For $s \le t$ we call $N_t - N_s$ the **increment** from $s$ to $t$.

**Probabilities of increments.** Let $F = \{t_0, t_1, \dots, t_n\} \subseteq \mathcal{T}$ with $0 = t_0 < t_1 < \dots < t_n$ ($n \ge 0$). If $u : F \to \mathbb{Z}_{\ge 0}$ satisfies $u(t_0) = 0$ and $u(t_0) \le u(t_1) \le \dots \le u(t_n)$, put
$$
\begin{aligned}
&\pi^{\lambda}_F(u) \\
&\ = \prod_{i=1}^{n} \psi_{\lambda(t_i - t_{i-1})}\bigl(u(t_i) - u(t_{i-1})\bigr);
\end{aligned}
$$
otherwise put $\pi^{\lambda}_F(u) = 0$. If $n = 0$, the empty product is $1$.

**Poisson process.** By (1) below there is exactly one probability $P$ on $\mathcal{C}_{\mathcal{T},\mathbb{Z}_{\ge 0}}$ with $P([u]) = \pi^{\lambda}_F(u)$ for every finite subset $F$ of $\mathcal{T}$ containing $0$ and every $u$. It is called the **probability of the Poisson process** with **rate** $\lambda$ and is written $P_{\lambda,\mathcal{T}}$.

**Poisson processes on other path spaces.** Let $T_0$ be a countable set, $S_0$ a nonempty countable set and $P$ a probability on $\mathcal{C}_{T_0,S_0}$. For functions $M_t : S_0^{T_0} \to \mathbb{Z}_{\ge 0}$ ($t \in \mathcal{T}$) suppose a family of series representations of the events $\{M_t = a\}$ ($t \in \mathcal{T}$, $a \in \mathbb{Z}_{\ge 0}$) is given, and that
$$
P\Bigl(\bigcap_{t \in F} \{M_t = u(t)\}\Bigr) = \pi^{\lambda}_F(u)
$$
for all $F$ and $u$ as above. Then $(M_t)_{t \in \mathcal{T}}$ is called a **Poisson process** with rate $\lambda$. In this case the map $\Phi : S_0^{T_0} \to (\mathbb{Z}_{\ge 0})^{\mathcal{T}}$ defined by $\Phi(x)(t) = M_t(x)$ satisfies the hypotheses of (3) of the entry on independent coordinates and maps that transfer probability with $P' = P_{\lambda,\mathcal{T}}$. Hence probabilities, expectations and conditions holding almost surely with respect to $P_{\lambda,\mathcal{T}}$ are transferred to $P$ by $\Phi$. In particular the family of coordinates $(N_t)_{t \in \mathcal{T}}$ under $P_{\lambda,\mathcal{T}}$ is such a process.

The following hold. In (2)–(7), $P = P_{\lambda,\mathcal{T}}$.

1. (Well defined) There is exactly one $P_{\lambda,\mathcal{T}}$ as above.
2. (Increments)
   - (i) If $t_0 < t_1 < \dots < t_n$ are elements of $\mathcal{T}$ ($n \ge 1$; $t_0$ need not be $0$), the increments $N_{t_1} - N_{t_0}, \dots, N_{t_n} - N_{t_{n-1}}$ are mutually independent and $P(N_{t_i} - N_{t_{i-1}} = k) = \psi_{\lambda(t_i - t_{i-1})}(k)$ for $k \in \mathbb{Z}_{\ge 0}$.
   - (ii) If $s \le t$ are elements of $\mathcal{T}$ and $\mu = \lambda(t - s)$, $Y = N_t - N_s$, then
     $$
     \begin{gathered}
     \mathbb{E}(Y) = \mu, \\
     P(Y \ge 1) = 1 - \exp(-\mu), \\
     P(Y \ge 1) \le \mu, \\
     P(Y \ge 2) \le \tfrac{1}{2}\mu^2.
     \end{gathered}
     $$
   - (iii) (Recognition by increments) For functions $M_t$ ($t \in \mathcal{T}$) on another path space, let a family of series representations of the events $\{M_t = a\}$ be given. Then $(M_t)_{t \in \mathcal{T}}$ is a Poisson process with rate $\lambda$ exactly when $P(M_0 = 0) = 1$ and
     $$
     \begin{aligned}
     &P\Bigl(\bigcap_{i=1}^{n} \{M_{t_i} - M_{t_{i-1}} = k_i\}\Bigr) \\
     &\quad = \prod_{i=1}^{n} \psi_{\lambda(t_i - t_{i-1})}(k_i)
     \end{aligned}
     $$
     for all elements $0 = t_0 < t_1 < \dots < t_n$ of $\mathcal{T}$ and all $k_1, \dots, k_n \in \mathbb{Z}_{\ge 0}$.
3. (Change of times) Let $\mathcal{T}'$ also be a countable set of real numbers at least $0$, with $0 \in \mathcal{T}'$.
   - (i) If $\mathcal{T}' \subseteq \mathcal{T}$, then $(N_t)_{t \in \mathcal{T}'}$ is a Poisson process with rate $\lambda$.
   - (ii) (Fresh start) Let $s \in \mathcal{T}$ and $s + t \in \mathcal{T}$ for all $t \in \mathcal{T}'$. The family $(M_t)_{t \in \mathcal{T}'}$ defined by $M_t = \max\{N_{s+t} - N_s, 0\}$ is a Poisson process with rate $\lambda$, and almost surely $M_t = N_{s+t} - N_s$ for all $t \in \mathcal{T}'$. Moreover, putting $\Phi(x)(t) = M_t(x)$, we have $P(A \cap \Phi^{-1}(B)) = P(A)\,P_{\lambda,\mathcal{T}'}(B)$ for every set $A$ determined by finitely many times at most $s$ and every $B \in \mathcal{C}_{\mathcal{T}',\mathbb{Z}_{\ge 0}}$.
   - (iii) (Unit of time) If $c > 0$ and $ct \in \mathcal{T}$ for all $t \in \mathcal{T}'$, then $(N_{ct})_{t \in \mathcal{T}'}$ is a Poisson process with rate $c\lambda$.
4. (Monotonicity) Almost surely $N_0 = 0$, and $N_s \le N_t$ for all $s, t \in \mathcal{T}$ with $s \le t$.
5. (Rate zero) If $\lambda = 0$, then almost surely $N_t = 0$ for all $t \in \mathcal{T}$.
6. (The rate is the long-run average) Let $\mathbb{N} \subseteq \mathcal{T}$. For almost every path $x$ the following holds: for every positive real number $\varepsilon$ there is a natural number $R$ such that $\bigl|\tfrac{1}{t}N_t(x) - \lambda\bigr| \le \varepsilon$ for all $t \in \mathcal{T}$ with $t \ge R$.
7. (Equally spaced times) If $h > 0$ and $nh \in \mathcal{T}$ for all $n \in \mathbb{Z}_{\ge 0}$, then $(N_{nh})_{n \ge 0}$ is a Markov chain with initial distribution $\delta_0$ and transition function $p$ given by $p(i, j) = \psi_{\lambda h}(j - i)$ for $j \ge i$ and $p(i, j) = 0$ for $j < i$.
:::

## 직관

가게에 손님이 들어올 때마다 계수기를 한 번 누른다고 합시다. $N_t$는 시각 $t$에 계수기가 가리키는 수입니다. 손님들이 서로 약속하지 않고 저마다 오고, 하루 중 어느 때나 붐비는 정도가 같다면 다음 두 가지를 기대할 수 있습니다. 겹치지 않는 두 시간대에 온 손님의 수는 서로 영향을 주지 않고, 한 시간대에 온 손님의 수의 분포는 그 길이에만 달려 있습니다.

길이가 $t$인 시간을 잘게 나누면 칸마다 손님이 올 확률은 작고 칸은 많습니다. 이항분포의 극한이 포아송분포였으므로 손님의 수가 $\psi_{\lambda t}$를 따른다고 정하는 것이 자연스럽습니다. $\lambda$는 단위 시간에 오는 손님의 수의 평균입니다.

정의에서 확인할 것은 하나입니다. 시각 $s$를 적든 적지 않든 $0$에서 $t$까지의 확률이 같아야 합니다. $s$까지 $k$명, 그 뒤로 $j - k$명이 올 확률을 $k$에 대해 더한 것이 $\psi_{\lambda t}(j)$라는 뜻이고, 이항정리가 이것을 보장합니다.

시각을 가산 개만 놓은 것이 아쉬워 보일 수 있습니다. 그래도 유리수인 시각을 모두 넣으면 손님이 들어온 순간을 원하는 만큼 정밀하게 볼 수 있습니다.

## 증명

:::idea
시각을 하나 더해도 확률이 맞는지만 보면 된다. 맨 뒤에 더하면 포아송분포의 합이 $1$이라는 것이고, 가운데에 더하면 이항정리이다. 나머지는 증분의 곱에서 바로 읽거나, 자연수 시각의 증분에 큰 수의 강법칙을 쓴다.
:::

:::hint
(1)에서 $\alpha + \beta = \mu$일 때 $\sum_{k=0}^{j} \psi_{\alpha}(k)\,\psi_{\beta}(j - k)$를 계산해 보자. $\frac{j!}{k!\,(j-k)!}$은 이항계수이다.
:::

:::hint
(6)에서 $t$를 자연수 $n$과 $n + 1$ 사이에 두면 단조성에 의해 $N_n \le N_t \le N_{n+1}$이다.
:::

:::proof
[[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], [[expectation-on-a-path-space|경로 공간 위의 기댓값]], [[events-with-determined-probability|확률이 정해지는 사건]], [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 번호를 "경로 공간의 (n)", "기댓값의 (n)", "사건의 (n)", "옮기기의 (n)"으로, [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (n)"으로 인용한다. $\pi^{\lambda}_F(u)$를 정할 때 $u(t_0) = 0$이고 $u(t_0) \le \dots \le u(t_n)$인 $u$를 **알맞은** $u$라 하자. $\psi_a$의 합이 $1$이라는 것은 [[poisson-distribution|포아송분포]]의 (1)이다.

**(1)** 먼저 $a$, $b \ge 0$과 $j \in \mathbb{Z}_{\ge 0}$에 대하여
$$
\sum_{k=0}^{j} \psi_a(k)\,\psi_b(j - k) = \psi_{a+b}(j) \quad (*)
$$
임을 보인다. [[binomial-coefficient|이항계수]]의 (2)와 (6)에 의해 $0 \le k \le j$이면 $k!\,(j-k)!\,C(j, k) = j!$이고, $\exp(-a)\exp(-b) = \exp(-(a+b))$이므로([[laws-of-exponential-function]]의 (1)) 왼쪽은
$$
\frac{\exp(-(a+b))}{j!} \sum_{k=0}^{j} C(j, k)\,a^k b^{j-k}
$$
이고 [[binomial-theorem|이항정리]]의 (1)에 의해 $\psi_{a+b}(j)$이다.

$0$을 원소로 갖지 않는 유한집합 $F$에서는 $\pi^{\lambda}_F(u) = \pi^{\lambda}_{F \cup \{0\}}(u_{0,0})$으로 둔다. $u_{t,a}$는 $u$에 시각 $t$의 값 $a$를 덧붙인 함수이다. 경로 공간의 (3)의 (i)을 확인한다. 값은 $0$ 이상이고 $\pi^{\lambda}_{\emptyset}(\emptyset) = \pi^{\lambda}_{\{0\}}(0) = 1$이다. $t \notin F$에 대하여
$$
\pi^{\lambda}_F(u) = \sum_{a \in \mathbb{Z}_{\ge 0}} \pi^{\lambda}_{F \cup \{t\}}(u_{t,a})
$$
를 보인다. $t = 0$이면 오른쪽에서 $a \ne 0$인 항은 $0$이고 $a = 0$인 항이 왼쪽이다. $t > 0$이면 $F$를 $F \cup \{0\}$으로, $u$를 $u_{0,0}$으로 바꾸어 $0 \in F$라 해도 된다. $F = \{t_0, \dots, t_n\}$이라 하자. $u$가 알맞지 않으면 $u_{t,a}$도 모두 알맞지 않으므로 양쪽이 $0$이다. $u$가 알맞다고 하자.
- $t > t_n$이면 $a \ge u(t_n)$인 항만 남고, 그 합은 $\pi^{\lambda}_F(u) \sum_{k \ge 0} \psi_{\lambda(t - t_n)}(k) = \pi^{\lambda}_F(u)$이다.
- $t_{i-1} < t < t_i$이면 $u(t_{i-1}) \le a \le u(t_i)$인 항만 남는다. $j = u(t_i) - u(t_{i-1})$, $k = a - u(t_{i-1})$로 쓰면, $\pi^{\lambda}_F(u)$의 $i$번째 인수가 $\psi_{\lambda(t - t_{i-1})}(k)\,\psi_{\lambda(t_i - t)}(j - k)$로 바뀐 것을 $0 \le k \le j$에 걸쳐 더한 것이므로 $(*)$에 의해 등식이 성립한다.

따라서 $(\pi^{\lambda}_F)$는 일관된 족이고 경로 공간의 (2)가 $P$를 준다. $\mathcal{T}$의 원소를 늘어놓고 처음 $n$개와 $0$으로 된 집합을 $F_n$이라 하면 $F_n$은 늘어나고 합집합이 $\mathcal{T}$이므로, 경로 공간의 (3)의 (iii)에 의해 $P$는 하나뿐이다.

다른 경로 공간의 $(M_t)$에서는 이 $F_n$으로 옮기기의 (3)의 가정 (a), (b)가 바로 정의의 두 조건이다. $N_t$에서는 $\{N_t = a\} \in \mathcal{C}_{\mathcal{T},\mathbb{Z}_{\ge 0}}$이므로 족이 저절로 주어진다.

**(2)** (i) $k_1, \dots, k_n \in \mathbb{Z}_{\ge 0}$이라 하자. $\{N_0 \ne 0\}$의 확률은 $0$이다. $t_0 = 0$이면 모든 $i$에서 $N_{t_i} - N_{t_{i-1}} = k_i$일 확률은 $u(t_i) = k_1 + \dots + k_i$인 $[u]$의 확률이고 $\prod_{i=1}^{n} \psi_{\lambda(t_i - t_{i-1})}(k_i)$이다. $t_0 > 0$이면 $N_{t_0} - N_0 = k_0$인 경우의 같은 식을 $k_0 \in \mathbb{Z}_{\ge 0}$에 걸쳐 더하면 되고, $\psi_{\lambda t_0}$의 합이 $1$이므로 같은 곱이 나온다. 이 곱들의 $(k_1, \dots, k_n)$ 전체에 걸친 합은 $1$이므로(합의 (9)) 음수인 증분이 있을 확률은 $0$이다. $k_i$ 하나만 남기고 더하면 $P(N_{t_i} - N_{t_{i-1}} = k_i) = \psi_{\lambda(t_i - t_{i-1})}(k_i)$이고, 곱의 등식이 서로 독립임을 말한다. $k_i$ 가운데 음수가 있으면 양쪽이 $0$이다.

(ii) $s = t$이면 $\mu = 0$이고 모두 분명하다. $s < t$라 하자. 기댓값의 (3)의 (iii)을 $D = \mathbb{Z}_{\ge 0}$, 분포 $\psi_{\mu}$에 쓰면 평균은 [[expectations-of-standard-distributions|여러 분포의 기댓값]]의 (3)에 의해 $\mu$이다. $P(N_t - N_s \ge 1) = 1 - \psi_{\mu}(0)$이고 [[laws-of-exponential-function]]의 (4)에 의해 $1 - \mu \le \exp(-\mu)$이다. $k \ge 2$이면 $k! = k(k-1)\,(k-2)! \ge 2\,(k-2)!$이므로 $\psi_{\mu}(k) \le \tfrac{1}{2}\mu^2\,\psi_{\mu}(k-2)$이고, $k \ge 2$에 걸쳐 더하면 셋째 부등식이다.

(iii) $(M_t)$가 포아송 과정이면 $(N_t)$에 대한 (i)이 옮겨진다. 거꾸로 두 조건이 성립한다고 하자. $u$가 알맞으면 $\bigcap_{t \in F} \{M_t = u(t)\}$는 $M_0 = 0$이고 모든 $i$에서 $M_{t_i} - M_{t_{i-1}} = u(t_i) - u(t_{i-1})$인 집합이므로 확률이 $\pi^{\lambda}_F(u)$이다. $k_1, \dots, k_n \in \mathbb{Z}_{\ge 0}$에 걸친 곱의 합은 $1$이므로 음수인 증분이 있을 확률은 $0$이고(사건의 (4)의 (ii)), $u$가 알맞지 않으면 왼쪽도 $0$이다.

**(3)** (i) $0 \in F \subseteq \mathcal{T}'$에서의 등식은 $\mathcal{T}$에서의 등식의 일부이다. (iii) $\lambda(ct_i - ct_{i-1}) = (c\lambda)(t_i - t_{i-1})$이므로 정의에서 나온다.

(ii) $\{M_t = a\}$는 $s$와 $s + t$로 정해지므로 $\mathcal{C}_{\mathcal{T},\mathbb{Z}_{\ge 0}}$의 원소이다. $A$는 $0$과 $s$를 원소로 갖고 $s$ 이하인 시각으로 된 유한집합 $F$로 정해진다고 해도 되고(경로 공간의 (1)의 (i)), $B$도 $0$을 원소로 갖는 $\mathcal{T}'$의 유한 부분집합 $G$로 정해진다고 해도 된다. $u \in (\mathbb{Z}_{\ge 0})^F$, $v \in (\mathbb{Z}_{\ge 0})^G$에 대하여
$$
P([u] \cap \Phi^{-1}([v])) = \pi^{\lambda}_F(u)\,\pi^{\lambda}_G(v)
$$
를 보이면, 가산 개의 서로소인 집합에 걸쳐 더하여(경로 공간의 (2), 합의 (9)) $P(A \cap \Phi^{-1}(B)) = P(A)\,P_{\lambda,\mathcal{T}'}(B)$를 얻는다. $A$를 전체로 두면 $(M_t)$가 포아송 과정이라는 것도 나온다. $H = F \cup \{s + t : t \in G\}$라 하고, $H$의 시각에서 값이 줄어드는 곳이 있는 경로의 집합을 $Z$라 하면 (i)에 의해 $P(Z) = 0$이다. $Z$ 밖에서는 $M_t = N_{s+t} - N_s$($t \in G$)이다. $u$와 $v$가 모두 알맞으면, $[u] \cap \Phi^{-1}([v])$는 $Z$ 밖에서 $F$에서 $u$와 같고 $w(s + t) = u(s) + v(t)$인 $w \in (\mathbb{Z}_{\ge 0})^H$의 $[w]$와 같고, $\pi^{\lambda}_H(w)$의 인수는 $\pi^{\lambda}_F(u)$의 인수와 $\pi^{\lambda}_G(v)$의 인수를 이어 놓은 것이다. $u$가 알맞지 않으면 $P([u]) = 0$이므로 양쪽이 $0$이다. $v(0) \ne 0$이면 $M_0 = 0$이므로 왼쪽이 공집합이고, $v$의 값이 줄어드는 곳이 있으면 왼쪽은 $Z$에 든다. 끝으로 $\{N_{s+t} < N_s\}$($t \in \mathcal{T}'$)는 가산 개이고 확률이 모두 $0$이므로 사건의 (3)의 (i)에 의해 거의 확실히 모든 $t$에서 $M_t = N_{s+t} - N_s$이다.

**(4)** $s < t$이면 (2)의 (i)에 의해 $P(N_s > N_t) = 0$이고 $P(N_0 \ne 0) = 0$이다. $\mathcal{T} \times \mathcal{T}$는 가산이므로([[operations-on-countable-sets|가산집합의 연산]]의 (3)) 사건의 (3)의 (i)과 (1)의 (ii)에 의해 이 집합들의 합집합은 영집합이다.

**(5)** $P(N_t \ne 0) = 1 - \psi_0(0) = 0$이고 $\mathcal{T}$가 가산이므로 같다.

**(6)** $i \in \mathbb{N}$에 대하여 $Y_i = N_i - N_{i-1}$이라 하자. 값은 $\mathbb{Z}$에 있고, (2)의 (i)에 의해 $\mathbb{Z}_{\ge 0}$에서 $\psi_{\lambda}$이고 음의 정수에서 $0$인 분포 $\rho$에 대하여 옮기기의 (4)의 가정을 만족한다. $G(a) = a$의 기댓값은 $\lambda$이므로, 거의 확실히 $\frac{1}{n}(N_n - N_0)$은 $\lambda$로 수렴한다. 이것과 (4)의 조건이 모두 성립하는 경로 $x$를 생각하자. $t \in \mathcal{T}$, $t \ge 1$이고 $n = \lfloor t \rfloor$([[floor-function|바닥 함수]])이면 $n \le t < n + 1$이므로
$$
\begin{aligned}
&\frac{n}{n+1} \cdot \frac{x(n)}{n} \le \frac{x(t)}{t} \\
&\quad \le \frac{n+1}{n} \cdot \frac{x(n+1)}{n+1}
\end{aligned}
$$
이다. $n$이 커질 때 양 끝은 $\lambda$로 수렴하므로, 어떤 $R$ 이상인 모든 $n$에서 양 끝이 $\lambda - \varepsilon$과 $\lambda + \varepsilon$ 사이에 있다. $t \ge R$이면 $n \ge R$이다.

**(7)** $\sum_{j \ge i} \psi_{\lambda h}(j - i) = 1$이므로 $p$는 전이함수이다. $u : \{0, \dots, n\} \to \mathbb{Z}_{\ge 0}$에 대하여 $\delta_0(u(0))\,p(u(0), u(1)) \cdots p(u(n-1), u(n))$은 $F = \{0, h, \dots, nh\}$에서 $kh$의 값이 $u(k)$인 함수의 $\pi^{\lambda}_F$의 값이다. $\{N_{nh} = a\}$는 $\mathcal{C}_{\mathcal{T},\mathbb{Z}_{\ge 0}}$의 원소이므로 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (7)의 조건이 성립한다.
:::

## 예시와 반례

:::example[한 시간에 평균 두 통의 전화]
전화가 비율 $2$로 걸려 오고 시간의 단위가 한 시간이라 합시다. 처음 한 시간에 한 통도 오지 않을 확률은 $\psi_2(0) = e^{-2} \approx 0.135$이고, 꼭 한 통이 올 확률은 $\psi_2(1) = 2e^{-2} \approx 0.271$입니다. 그 한 통이 처음 반 시간에 왔을 확률까지 보면
$$
\begin{aligned}
&P(N_{1/2} = 1,\ N_1 = 1) \\
&\quad = \psi_1(1)\,\psi_1(0) = e^{-2}
\end{aligned}
$$
로, 꼭 한 통이 올 확률의 절반입니다. 시간의 단위를 분으로 바꾸면 (3)의 (iii)에 의해 비율은 $\tfrac{2}{60} = \tfrac{1}{30}$입니다.
:::

:::example[처음 두 시간을 알고 난 뒤]
비율이 $2$인 과정에서 처음 두 시간에 전화가 한 통도 오지 않았다고 합시다. 다음 한 시간에 한 통도 오지 않을 확률은 얼마일까요? (3)의 (ii)에서 $s = 2$, $A = \{N_2 = 0\}$으로 두면 $P(N_2 = 0,\ N_3 - N_2 = 0) = P(N_2 = 0)\,e^{-2}$입니다. 오래 조용했다는 사실은 다음 한 시간의 확률을 바꾸지 않습니다.
:::

:::counterexample[둘씩 짝지어 오는 손님]
$(N_t)$가 비율이 $\lambda > 0$인 포아송 과정이고 $M_t = 2N_t$라 합시다. 증분은 여전히 서로 독립이고 그 분포는 시간의 길이에만 달려 있습니다. 그러나 $t > 0$이면 $P(M_t = 1) = 0$이고 $\psi_a(1) = 0$인 것은 $a = 0$일 때뿐이므로, $M_t$가 포아송분포를 따른다면 $M_t$는 거의 확실히 $0$이어야 합니다. $P(M_t = 0) = \exp(-\lambda t) < 1$이므로 $(M_t)$는 어떤 비율의 포아송 과정도 아닙니다. (2)의 (ii)와 견주면 다른 점이 보입니다. $P(M_t \ge 2) = 1 - \exp(-\lambda t)$는 $t^2$이 아니라 $t$ 정도의 크기입니다.
:::

:::counterexample[비율을 동전으로 고르는 과정]
공정한 동전을 한 번 던져 비율을 $1$이나 $3$으로 정하고 그 비율의 포아송 과정을 따르게 합시다. 곧 $\mathcal{T} = \mathbb{Z}_{\ge 0}$에서 $P = \tfrac{1}{2}P_{1,\mathcal{T}} + \tfrac{1}{2}P_{3,\mathcal{T}}$입니다. 처음 한 시간과 다음 한 시간에 모두 손님이 없을 확률은 $\tfrac{1}{2}(e^{-2} + e^{-6}) \approx 0.069$입니다. 그런데 한 시간 동안 손님이 없을 확률은 두 시간 모두 $\tfrac{1}{2}(e^{-1} + e^{-3}) \approx 0.209$이고 그 제곱은 약 $0.044$입니다. 증분이 서로 독립이 아니므로 포아송 과정이 아닙니다. 처음 한 시간이 조용하면 비율이 $1$이었으리라고 짐작하게 되기 때문입니다.
:::

## 확인 질문

:::check[$\mathcal{T}$에 시각을 더 넣으면 $P(N_1 = 3)$이 달라지는가?]
달라지지 않습니다. $1 \in \mathcal{T}$이기만 하면 $P_{\lambda,\mathcal{T}}(N_1 = 3) = \psi_{\lambda}(3)$입니다. 정의가 뜻을 가지려면 시각을 더해도 앞의 확률이 그대로여야 하고, (1)의 증명에서 확인한 것이 바로 이것입니다.
:::

:::check[시각 $s$에서 새로 센 $(N_{s+t} - N_s)$는 $s$에 따라 다른 과정인가?]
함수로서는 다르지만 확률은 $s$에 관계없이 비율이 $\lambda$인 포아송 과정의 것입니다. 게다가 $s$까지의 일로 정해지는 사건과 독립입니다((3)의 (ii)).
:::
