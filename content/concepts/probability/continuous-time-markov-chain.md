---
title: 연속시간 마르코프 연쇄와 그 경로
title_en: Continuous-Time Markov Chains and Their Paths
aliases: [연속시간 마르코프 연쇄, 마르코프 도약 과정, 계단 경로, 뛰는 시각, continuous-time Markov chain, Markov jump process, step path, jump time]
kind: theorem
field: probability
msc: ["60J27"]
level: undergrad
summary: "비율행렬과 처음 분포에서 가산 개의 시각 위의 연속시간 마르코프 연쇄를 만들고 마르코프 성질을 보인다. 이산시간 연쇄를 독립인 포아송 과정의 횟수만큼 진행시키면 이 연쇄가 되고, 거의 모든 경로가 유계인 시간 동안 유한 번만 변하는 계단 모양임을 증명한다."
requires: [uniformized-transition-semigroup, markov-chain-on-countable-states, path-space-over-countable-times, expectation-on-a-path-space, events-with-determined-probability, independent-coordinates-and-transfer, poisson-distribution, poisson-process, arrival-times-of-a-poisson-process, sum-of-nonnegative-terms-over-a-set, laws-of-exponential-function]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "6장 첫머리의 식 (6.0.2)와 Exemple 6.0.1 (p.83), 6.1절의 구성 (pp.85–86)"
    checked: original
    note: "(6.0.2)는 모든 음이 아닌 실수 시각에 대한 마르코프 성질로 과정을 정한다. Exemple 6.0.1 은 이산시간 연쇄를 포아송 과정의 횟수만큼 진행시킨 과정이고, 마르코프 성질은 이산시간 연쇄의 마르코프 성질과 지수분포의 마르코프 성질에서 나온다고만 적는다. 이 항목은 시각의 집합을 가산으로 두고, 유한한 시각의 확률을 전이 반군으로 정한 뒤 (4)에서 그 과정과 같은 확률임을 계산한다. (5), (6)의 경로의 모양은 6.1절에서 머무는 시간을 이어 붙여 과정을 만들 때 전제된다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.2절, Definition 5.2.1, Definition 5.2.2 (p.69), Definition 5.2.4 (pp.69–70)"
    checked: original
    note: "모든 음이 아닌 실수 시각과 σ-대수의 틀에서 과정을 정한다. 이 항목의 (1), (2)는 가산 개의 시각에서의 대응하는 진술이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
비율행렬 $q$, 균등화 상수 $c$, $R^{(c)}$, 전이 반군 $\Pi_t$는 [[uniformized-transition-semigroup|비율행렬과 전이 반군]]의 것이다. 경로 공간 $S^{\mathcal{T}}$, 좌표, $[u]$, $\mathcal{C}_{\mathcal{T},S}$는 [[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 확률이 정해지는 사건과 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]], 분포와 이산시간의 연쇄는 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], $P_{\lambda,\mathcal{T}}$는 [[poisson-process|포아송 과정]]의 것이다. $S$는 공집합이 아닌 가산집합, $q$는 $S$ 위의 비율행렬, $\nu$는 $S$ 위의 분포이다. $\mathcal{T}$는 $0$ 이상인 실수로 된 가산집합이고 $0 \in \mathcal{T}$이다. 시각 $t \in \mathcal{T}$의 좌표를 $X_t$로 쓴다.

**연쇄의 확률.** $F = \{t_0, t_1, \dots, t_n\} \subseteq \mathcal{T}$이고 $0 = t_0 < t_1 < \dots < t_n$이라 하자($n \ge 0$). $u : F \to S$에 대하여
$$
\begin{aligned}
&\pi^{\nu,q}_F(u) = \nu(u(t_0)) \\
&\quad \cdot \prod_{l=1}^{n} \Pi_{t_l - t_{l-1}}\bigl(u(t_{l-1}), u(t_l)\bigr)
\end{aligned}
$$
로 둔다. 아래 (1)에 의해 $0$을 원소로 갖는 $\mathcal{T}$의 모든 유한 부분집합 $F$와 모든 $u$에서 $P([u]) = \pi^{\nu,q}_F(u)$인 $\mathcal{C}_{\mathcal{T},S}$ 위의 확률 $P$가 정확히 하나 있다. 이것을 처음 분포가 $\nu$이고 비율행렬이 $q$인 **연속시간 마르코프 연쇄**(continuous-time Markov chain)**의 확률**이라 하고 $P^q_\nu$로 쓴다. 상태 $i$에서 값이 $1$인 분포이면 $P^q_i$로 쓴다.

**다른 경로 공간에서 나타난 연쇄.** $P$가 $\mathcal{C}_{T_0,S_0}$ 위의 확률이고($T_0$은 가산집합, $S_0$은 공집합이 아닌 가산집합) 함수 $X'_t : S_0^{T_0} \to S$($t \in \mathcal{T}$)에 대하여 사건 $\{X'_t = a\}$들($t \in \mathcal{T}$, $a \in S$)의 급수 표현의 족이 주어져 있으며, 위와 같은 모든 $F$, $u$에서 $P\bigl(\bigcap_{t \in F}\{X'_t = u(t)\}\bigr) = \pi^{\nu,q}_F(u)$이면, $(X'_t)_{t \in \mathcal{T}}$를 처음 분포가 $\nu$이고 비율행렬이 $q$인 **연속시간 마르코프 연쇄**라 한다. 이때 $\Phi(y)(t) = X'_t(y)$로 정한 $\Phi$는 $P' = P^q_\nu$로 [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (3)의 가정을 만족하므로, $P^q_\nu$에 대한 확률, 기댓값, 거의 확실히 성립하는 조건은 $\Phi$로 $P$에 옮겨진다.

**계단 경로.** 이진 시각의 집합 $D$와 $t < t^{+}_m \le t + 2^{-m}$인 $t^{+}_m \in D$는 [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]]의 것이다. $D \subseteq \mathcal{T}$라 하자. 경로 $x : \mathcal{T} \to S$가 다음을 만족할 때 **계단 경로**(step path)라 한다.

- (a) 자연수 $K$마다 정수 $N \ge 0$이 있어, $\mathcal{T}$의 원소 $t_0 < t_1 < \dots < t_n \le K$가 무엇이든 $x(t_l) \ne x(t_{l-1})$인 $l$($1 \le l \le n$)은 $N$개 이하이다.
- (b) $t \in \mathcal{T}$마다 $m_0$이 있어, $m \ge m_0$인 모든 $m$에서 $x(t^{+}_m) = x(t)$이다.

다음이 성립한다.

1. (정해진다) $P^q_\nu$는 위와 같이 정확히 하나 있고, $P^q_\nu(X_t = j) = (\nu\Pi_t)(j)$이다. $\mathcal{T}' \subseteq \mathcal{T}$이고 $0 \in \mathcal{T}'$이면 $(X_t)_{t \in \mathcal{T}'}$도 처음 분포가 $\nu$이고 비율행렬이 $q$인 연쇄이다.
2. (마르코프 성질) $s \in \mathcal{T}$이고, $\mathcal{T}'$도 $0$ 이상인 실수로 된 가산집합이고 $0 \in \mathcal{T}'$이며 모든 $t \in \mathcal{T}'$에서 $s + t \in \mathcal{T}$라 하자. $\Phi(x)(t) = x(s + t)$로 $\Phi : S^{\mathcal{T}} \to S^{\mathcal{T}'}$을 정한다. $A$가 $s$ 이하인 유한 개의 시각으로 정해지는 집합이고 $A \subseteq \{X_s = i\}$이면, 모든 $B \in \mathcal{C}_{\mathcal{T}',S}$에서
   $$
   P^q_\nu(A \cap \Phi^{-1}(B)) = P^q_\nu(A)\,P^q_i(B)
   $$
   이다. 오른쪽의 $P^q_i$는 시각의 집합이 $\mathcal{T}'$인 것이다.
3. (같은 간격으로 보기) $h > 0$이고 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $nh \in \mathcal{T}$이면, $(X_{nh})_{n \ge 0}$은 처음 분포가 $\nu$이고 전이함수가 $\Pi_h$인 마르코프 연쇄이다.
4. (포아송 시계) $c$를 $q$의 균등화 상수라 하고, 처음 분포가 $\nu$이고 전이함수가 $R^{(c)}$인 이산시간 연쇄의 확률 $P$와 $P_{c,\mathcal{T}}$의 독립인 결합을 $Q$라 하자([[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]]의 (2)의 (i)). $Q$에서 앞의 연쇄의 좌표를 $Y_n$, 뒤의 과정의 좌표를 $N_t$라 하면,
   $$
   X'_t = Y_{N_t} \quad (t \in \mathcal{T})
   $$
   는 처음 분포가 $\nu$이고 비율행렬이 $q$인 연속시간 마르코프 연쇄이다.
5. (거의 모든 경로) $D \subseteq \mathcal{T}$이면, $P^q_\nu$에 대하여 거의 확실히 $x$는 계단 경로이다.
6. (계단 경로의 모양) $D \subseteq \mathcal{T}$이고 $x$가 계단 경로라 하자.
   - (i) 모든 실수 $t \ge 0$에 대하여 $a \in S$가 정확히 하나 있어, 충분히 큰 모든 $m$에서 $x(t^{+}_m) = a$이다. 이 $a$를 $\overline{X}_t(x)$로 쓴다. $t \in \mathcal{T}$이면 $\overline{X}_t(x) = x(t)$이다.
   - (ii) $J_0(x) = 0$으로 두고, $J_n(x)$가 정해진 실수일 때 $s > J_n(x)$이고 $\overline{X}_s(x) \ne \overline{X}_{J_n(x)}(x)$인 실수 $s$의 하한을, 그런 $s$가 없으면 $\infty$를 $J_{n+1}(x)$라 하자. $J_n(x) = \infty$이면 $J_{n+1}(x) = \infty$이다. $J_n(x) < \infty$이면 $J_n(x) < J_{n+1}(x)$이고, $J_n(x) \le s < J_{n+1}(x)$인 모든 실수 $s$에서 $\overline{X}_s(x) = \overline{X}_{J_n(x)}(x)$이다. $J_{n+1}(x) < \infty$이면 $\overline{X}_{J_{n+1}(x)}(x) \ne \overline{X}_{J_n(x)}(x)$이다. 실수 $K$가 무엇이든 $J_n(x) \le K$인 $n$은 유한 개이다.

   $J_n(x)$를 $n$번째 **뛰는 시각**(jump time)이라 한다.
:::

:::english
Rate matrices $q$, uniformization constants $c$, $R^{(c)}$ and the transition semigroup $\Pi_t$ are as in the entry on rate matrices and transition semigroups. The path space $S^{\mathcal{T}}$, coordinates, $[u]$ and $\mathcal{C}_{\mathcal{T},S}$ are as in the entry on the path space over countable times, families of series representations as in the entry on expectation on a path space, events whose probability is determined and "almost surely" as in the entry of that name, distributions and discrete-time chains as in the entry on Markov chains on countably many states, and $P_{\lambda,\mathcal{T}}$ as in the entry on the Poisson process. $S$ is a nonempty countable set, $q$ is a rate matrix on $S$ and $\nu$ is a distribution on $S$. $\mathcal{T}$ is a countable set of nonnegative real numbers with $0 \in \mathcal{T}$. The coordinate at time $t \in \mathcal{T}$ is written $X_t$.

**The probability of the chain.** Let $F = \{t_0, t_1, \dots, t_n\} \subseteq \mathcal{T}$ with $0 = t_0 < t_1 < \dots < t_n$ ($n \ge 0$). For $u : F \to S$ put
$$
\begin{aligned}
&\pi^{\nu,q}_F(u) = \nu(u(t_0)) \\
&\quad \cdot \prod_{l=1}^{n} \Pi_{t_l - t_{l-1}}\bigl(u(t_{l-1}), u(t_l)\bigr).
\end{aligned}
$$
By (1) below there is exactly one probability $P$ on $\mathcal{C}_{\mathcal{T},S}$ with $P([u]) = \pi^{\nu,q}_F(u)$ for all finite subsets $F$ of $\mathcal{T}$ containing $0$ and all $u$. It is called the probability of the **continuous-time Markov chain** with initial distribution $\nu$ and rate matrix $q$, and written $P^q_\nu$. If $\nu$ is the distribution with value $1$ at the state $i$, we write $P^q_i$.

**Chains appearing on another path space.** Let $P$ be a probability on $\mathcal{C}_{T_0,S_0}$ ($T_0$ a countable set, $S_0$ a nonempty countable set), and suppose that for functions $X'_t : S_0^{T_0} \to S$ ($t \in \mathcal{T}$) a family of series representations of the events $\{X'_t = a\}$ ($t \in \mathcal{T}$, $a \in S$) is given and that $P\bigl(\bigcap_{t \in F}\{X'_t = u(t)\}\bigr) = \pi^{\nu,q}_F(u)$ for all $F$, $u$ as above. Then $(X'_t)_{t \in \mathcal{T}}$ is called a **continuous-time Markov chain** with initial distribution $\nu$ and rate matrix $q$. The function $\Phi$ defined by $\Phi(y)(t) = X'_t(y)$ then satisfies, with $P' = P^q_\nu$, the assumptions of (3) of the entry on independent coordinates and transfer, so probabilities, expectations and conditions holding almost surely with respect to $P^q_\nu$ are carried over to $P$ by $\Phi$.

**Step paths.** The set $D$ of dyadic times and $t^{+}_m \in D$ with $t < t^{+}_m \le t + 2^{-m}$ are as in the entry on the arrival times of a Poisson process. Let $D \subseteq \mathcal{T}$. A path $x : \mathcal{T} \to S$ is called a **step path** if it satisfies the following.

- (a) For every natural number $K$ there is an integer $N \ge 0$ such that, for all elements $t_0 < t_1 < \dots < t_n \le K$ of $\mathcal{T}$, there are at most $N$ indices $l$ ($1 \le l \le n$) with $x(t_l) \ne x(t_{l-1})$.
- (b) For every $t \in \mathcal{T}$ there is $m_0$ with $x(t^{+}_m) = x(t)$ for all $m \ge m_0$.

The following hold.

1. (Well defined) $P^q_\nu$ exists as above and is unique, and $P^q_\nu(X_t = j) = (\nu\Pi_t)(j)$. If $\mathcal{T}' \subseteq \mathcal{T}$ and $0 \in \mathcal{T}'$, then $(X_t)_{t \in \mathcal{T}'}$ is also a chain with initial distribution $\nu$ and rate matrix $q$.
2. (Markov property) Let $s \in \mathcal{T}$, and let $\mathcal{T}'$ also be a countable set of nonnegative real numbers with $0 \in \mathcal{T}'$ and $s + t \in \mathcal{T}$ for all $t \in \mathcal{T}'$. Define $\Phi : S^{\mathcal{T}} \to S^{\mathcal{T}'}$ by $\Phi(x)(t) = x(s + t)$. If $A$ is a set determined by finitely many times not exceeding $s$ and $A \subseteq \{X_s = i\}$, then for all $B \in \mathcal{C}_{\mathcal{T}',S}$
   $$
   P^q_\nu(A \cap \Phi^{-1}(B)) = P^q_\nu(A)\,P^q_i(B).
   $$
   On the right, $P^q_i$ is the one with set of times $\mathcal{T}'$.
3. (Observing at equal intervals) If $h > 0$ and $nh \in \mathcal{T}$ for all $n \in \mathbb{Z}_{\ge 0}$, then $(X_{nh})_{n \ge 0}$ is a Markov chain with initial distribution $\nu$ and transition function $\Pi_h$.
4. (The Poisson clock) Let $c$ be a uniformization constant of $q$, and let $Q$ be the independent coupling of $P_{c,\mathcal{T}}$ and the probability $P$ of the discrete-time chain with initial distribution $\nu$ and transition function $R^{(c)}$ ((i) of (2) of the entry on independent coordinates and transfer). Writing $Y_n$ for the coordinates of the former chain and $N_t$ for those of the latter process under $Q$, the functions
   $$
   X'_t = Y_{N_t} \quad (t \in \mathcal{T})
   $$
   form a continuous-time Markov chain with initial distribution $\nu$ and rate matrix $q$.
5. (Almost all paths) If $D \subseteq \mathcal{T}$, then almost surely with respect to $P^q_\nu$ the path $x$ is a step path.
6. (The shape of a step path) Let $D \subseteq \mathcal{T}$ and let $x$ be a step path.
   - (i) For every real $t \ge 0$ there is exactly one $a \in S$ with $x(t^{+}_m) = a$ for all sufficiently large $m$. We write $\overline{X}_t(x)$ for this $a$. If $t \in \mathcal{T}$, then $\overline{X}_t(x) = x(t)$.
   - (ii) Put $J_0(x) = 0$. When $J_n(x)$ is a real number already defined, let $J_{n+1}(x)$ be the infimum of the real numbers $s > J_n(x)$ with $\overline{X}_s(x) \ne \overline{X}_{J_n(x)}(x)$, or $\infty$ if there is no such $s$. If $J_n(x) = \infty$, then $J_{n+1}(x) = \infty$. If $J_n(x) < \infty$, then $J_n(x) < J_{n+1}(x)$ and $\overline{X}_s(x) = \overline{X}_{J_n(x)}(x)$ for all real $s$ with $J_n(x) \le s < J_{n+1}(x)$. If $J_{n+1}(x) < \infty$, then $\overline{X}_{J_{n+1}(x)}(x) \ne \overline{X}_{J_n(x)}(x)$. For every real $K$ there are only finitely many $n$ with $J_n(x) \le K$.

   We call $J_n(x)$ the $n$th **jump time**.
:::

## 직관

연쇄를 연속으로 흐르는 시간 위에 놓으려면 모든 실수 시각의 상태를 한꺼번에 담아야 할 것 같습니다. 포아송 과정에서처럼 여기서도 가산 개의 시각에서만 상태를 읽습니다. 시각을 $0 = t_0 < t_1 < \dots < t_n$으로 골라 읽은 상태가 차례로 $u(t_0), \dots, u(t_n)$일 확률은, 처음 상태의 확률에 이웃한 시각 사이의 전이확률을 곱한 것입니다. 중간에 시각 하나를 끼워 넣어도 확률이 맞는 까닭은 $\Pi_s$와 $\Pi_t$를 이으면 $\Pi_{s+t}$가 되기 때문입니다.

(4)는 이 연쇄를 눈에 보이게 만드는 방법입니다. 비율 $c$로 울리는 종이 있고, 종이 울릴 때마다 이산시간의 연쇄가 한 걸음 나아갑니다. 종과 걸음은 서로 독립입니다. 시각 $t$의 상태는 그때까지 울린 횟수만큼 나아간 자리입니다. 컴퓨터로 연속시간의 연쇄를 흉내 낼 때에도 이 방법을 쓸 수 있습니다.

종이 유계인 시간 동안 유한 번만 울리므로 상태도 유한 번만 바뀝니다. 그래서 경로를 그리면 평평한 조각들이 이어진 계단이 됩니다. 처음에는 가산 개의 시각에서만 상태를 읽었지만, 계단이라는 것을 알고 나면 읽지 않은 시각의 상태도 바로 뒤의 눈금에서 알 수 있습니다. $\overline{X}_t$가 그것이고, 상태가 바뀌는 순간 $J_n$도 말할 수 있게 됩니다. 뛰는 순간의 상태는 뛴 뒤의 상태로 읽습니다.

## 증명

:::idea
일관됨은 반군의 등식 하나에서 나온다. 포아송 시계로 만든 과정의 유한한 시각의 확률은 종이 울린 횟수로 나누어 더하면 $\Pi_t$의 정의가 된다. 경로의 모양은 "변화가 $k$번 이상 있다"는 사건의 확률을 종이 $k$번 이상 울릴 확률로 눌러 얻는다.
:::

:::hint
(5)의 (a)에서 유한집합 $F$ 위에서 이웃한 값이 다른 횟수는 $F$가 커질 때 줄지 않는다.
:::

:::hint
(6)의 (ii)는 "$t$의 바로 오른쪽에서 $\overline{X}$는 상수이다"를 먼저 보인다. 아니면 $t$의 오른쪽에서 변화가 얼마든지 많이 생긴다.
:::

:::proof
[[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]], [[events-with-determined-probability|확률이 정해지는 사건]], [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]], [[uniformized-transition-semigroup|비율행렬과 전이 반군]], [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "경로 공간의 (n)", "사건의 (n)", "옮기기의 (n)", "반군의 (n)", "연쇄의 (n)"으로 인용한다.

**(1)** $0 \notin F$이면 $\pi^{\nu,q}_F(u) = \sum_{a \in S} \pi^{\nu,q}_{F \cup \{0\}}(u_{0,a})$로 두고($u_{0,a}$는 $0$에서의 값이 $a$이고 $F$에서 $u$와 같은 함수이다. $F = \emptyset$이면 $\nu$의 값의 합 $1$이다) 경로 공간의 (3)의 (i)을 확인한다. $0 \in F$이고 $t \in \mathcal{T} - F$라 하자. $t > t_n$이면 $\sum_a \Pi_{t - t_n}(u(t_n), a) = 1$이고, $t_{l-1} < t < t_l$이면 반군의 (2)에 의해
$$
\begin{aligned}
&\sum_{a \in S} \Pi_{t - t_{l-1}}(u(t_{l-1}), a)\,\Pi_{t_l - t}(a, u(t_l)) \\
&\quad = \Pi_{t_l - t_{l-1}}(u(t_{l-1}), u(t_l))
\end{aligned}
$$
이므로 등식이 성립한다. $0 \notin F$이면 $t = 0$일 때에는 정의이고, $t \ne 0$일 때에는 $F \cup \{0\}$에서의 등식을 $0$에서의 값에 대해 더하고 합의 차례를 바꾸면 된다. 따라서 일관된 족이고 $P^q_\nu$가 있다. $0 \notin F$인 $F$에서의 값은 $F \cup \{0\}$에서의 값으로 정해지므로 하나뿐이다. $F = \{0, t\}$로 두고 $u(0)$에 대해 더하면 $P^q_\nu(X_t = j) = (\nu\Pi_t)(j)$이다. $t = 0$이면 $\Pi_0 = \delta$이다. 마지막 문장은 $\pi^{\nu,q}_F$가 $\mathcal{T}$에 관계없다는 것과 경로 공간의 (4)에서 나온다.

**(2)** $A$를 정하는 유한집합 $G$에 $0$과 $s$를, $B$를 정하는 유한집합 $F'$에 $0$을 더해 둔다. $w \in S^G$가 $w(s) = i$이고 $v \in S^{F'}$이면, $v(0) \ne i$일 때 $[w] \cap \Phi^{-1}([v]) = \emptyset$이고 $P^q_i([v]) = 0$이다. $v(0) = i$이면 $[w] \cap \Phi^{-1}([v])$는 $G \cup \{s + t : t \in F'\}$에서의 값이 정해진 집합이고, 그 확률의 곱의 꼴을 $s$에서 끊으면 $P^q_\nu([w])\,P^q_i([v])$이다. $A$를 이루는 $w$와 $B$를 이루는 $v$에 대해 더하면(경로 공간의 (2)) 구하는 등식이다.

**(3)** 정의에 의해 $P^q_\nu(X_0 = a_0, X_h = a_1, \dots, X_{nh} = a_n) = \nu(a_0)\Pi_h(a_0, a_1) \cdots \Pi_h(a_{n-1}, a_n)$이다. 이것이 연쇄의 (7)의 조건이다.

**(4)** $\{X'_t = a\} = \bigcup_{n \ge 0} \bigl(\{N_t = n\} \cap \{Y_n = a\}\bigr)$은 유한 개의 시각으로 정해지는 집합의 가산 합집합이므로 $(t, a)$에 걸친 급수 표현의 족이 정해진다(사건의 (4)의 (iv)). $F = \{t_0, \dots, t_r\}$($0 = t_0 < \dots < t_r$)와 $u$를 정하고 $N_{t_l}$의 값 $n_l$로 나눈다. [[poisson-process|포아송 과정]]의 정의에 의해 $0 = n_0 \le n_1 \le \dots \le n_r$이 아닌 경우의 확률은 $0$이다. 연쇄의 (4)의 (i)을 되풀이해 쓰면
$$
\begin{aligned}
&P(Y_{n_0} = u(t_0), \dots, Y_{n_r} = u(t_r)) \\
&= \nu(u(t_0)) \prod_{l=1}^{r} \\
&\quad R^{(c)}_{n_l - n_{l-1}}(u(t_{l-1}), u(t_l))
\end{aligned}
$$
이다. $Q$에서 두 부분은 독립이므로, $k_l = n_l - n_{l-1}$로 두고 [[poisson-distribution|포아송분포]] $\psi_a$로 증분의 확률을 적으면
$$
\begin{aligned}
&Q\Bigl(\bigcap_{t \in F} \{X'_t = u(t)\}\Bigr) \\
&= \nu(u(t_0)) \sum_{k_1, \dots, k_r \ge 0}\ \prod_{l=1}^{r} \\
&\quad \psi_{c(t_l - t_{l-1})}(k_l) \\
&\quad \cdot R^{(c)}_{k_l}(u(t_{l-1}), u(t_l))
\end{aligned}
$$
이다. 이 합은 $l$마다의 합의 곱이고([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)) 그 $l$번째 인수가 $\Pi_{t_l - t_{l-1}}(u(t_{l-1}), u(t_l))$이다.

**(5)** $P = P^q_\nu$라 하고 (4)의 $Q$를 쓴다.

(a) $K$를 자연수라 하자. $\mathcal{T} \cap [0, K]$의 유한 부분집합 $F_1 \subseteq F_2 \subseteq \cdots$를 합집합이 $\mathcal{T} \cap [0, K]$이고 모두 $0$과 $K$를 원소로 갖게 하나 정한다($\mathcal{T}$를 번호로 늘어놓은 것에서 앞의 $r$개까지를 모은다). $F_r$를 크기순으로 늘어놓았을 때 이웃한 두 시각에서 $x$의 값이 다른 횟수를 $V_r(x)$라 하자. 두 시각의 값이 다르면 그 사이에 시각을 더 넣어도 이웃한 어느 두 시각에서 값이 다르므로 $V_r \le V_{r+1}$이다. $k$를 자연수라 하자. (4)에 의해
$$
P(V_r \ge k) = Q(V_r(X') \ge k)
$$
이고, $s \le t$일 때 $N_s = N_t$이면 $X'_s = X'_t$이며 거의 확실히 $N_0 = 0$이고 $N$은 줄지 않으므로([[poisson-process|포아송 과정]]의 (4)), 오른쪽은 $Q(N_K \ge k) = 1 - \sum_{j<k} \psi_{cK}(j)$ 이하이다. $\{V_r \ge k\}$는 $r$에 대해 증가하는 $\mathcal{C}_{\mathcal{T},S}$의 원소이므로 사건의 (3)의 (ii)에 의해 $\bigcup_r \{V_r \ge k\}$의 확률도 이 값 이하이다. 이 값은 $k$가 커질 때 $0$으로 수렴하므로 $E_K = \bigcap_{k \ge 1} \bigcup_{r \ge 1} \{V_r \ge k\}$의 확률은 $0$이다(사건의 (3)의 (iii)). $x \notin E_K$이면 모든 $r$에서 $V_r(x) < k$인 $k$가 있고, $\mathcal{T} \cap [0, K]$의 유한 부분집합은 어떤 $F_r$에 포함되므로 $K$에 대한 (a)가 성립한다. $(E_K)_K$의 급수 표현의 족은 사건의 (4)의 (iv)를 두 번 써서 정해지므로, 사건의 (4)의 (ii)에 의해 거의 확실히 모든 $K$에서 $x \notin E_K$이다.

(b) $t \in \mathcal{T}$, $d = t^{+}_m - t \le 2^{-m}$이면 반군의 (3)에 의해
$$
\begin{aligned}
&P(X_{t^{+}_m} \ne X_t) \\
&= \sum_{i \in S} P(X_t = i)\,(1 - \Pi_d(i, i)) \\
&\le 1 - \exp(-c2^{-m}) \le c\,2^{-m}
\end{aligned}
$$
이다([[laws-of-exponential-function|지수함수의 덧셈 법칙]]의 (4)). 이 확률의 $m$에 걸친 합이 유한하므로, $B_t = \bigcap_{M \ge 0} \bigcup_{m \ge M} \{X_{t^{+}_m} \ne X_t\}$의 확률은 $0$이다(사건의 (3)의 (i), (iii)). (a)에서와 같이 $t \in \mathcal{T}$에 걸친 합집합도 $P$-영집합이고, 그 밖의 $x$에서 (b)가 성립한다.

**(6)** (i) $t \ge 0$이라 하자. $t^{+}_m$은 $m$이 커질 때 늘지 않고 $t + 1$ 이하이다. $x(t^{+}_m) \ne x(t^{+}_{m+1})$인 $m$이 끝없이 많으면 이들 가운데 $N + 1$개를 골라 (a)에 어긋난다($t + 1 \le K$인 $K$의 $N$). 따라서 $m$이 충분히 크면 $x(t^{+}_m)$은 상수이다. $t \in \mathcal{T}$이면 (b)에 의해 그 값이 $x(t)$이다.

(ii) 실수 $0 \le s_0 < \dots < s_n \le K$에 대하여 $m$을 크게 잡으면 $s_0 < (s_0)^{+}_m < s_1 < (s_1)^{+}_m < \dots$이고 $\overline{X}_{s_l}(x) = x((s_l)^{+}_m)$이므로, $\overline{X}(x)$에 대해서도 (a)의 상계가 성립한다($K$ 대신 $K + 1$의 $N$을 쓴다).

실수 $t \ge 0$에 대하여 $\delta > 0$이 있어 $t \le s < t + \delta$인 모든 실수 $s$에서 $\overline{X}_s(x) = \overline{X}_t(x)$임을 보이자. 그런 $\delta$가 없다고 하자. $s_1 \in (t, t+1)$을 $\overline{X}_{s_1}(x) \ne \overline{X}_t(x)$가 되게 잡고, $r_1 = t^{+}_m < s_1$을 $\overline{X}_{r_1}(x) = x(r_1) = \overline{X}_t(x)$가 되게 잡고, 다시 $s_2 \in (t, r_1)$을 $\overline{X}_{s_2}(x) \ne \overline{X}_t(x)$가 되게 잡는다. 이것을 되풀이하면 $(t, t+1)$ 안에 이웃한 값이 다른 시각을 원하는 개수만큼 얻으므로 위의 상계에 어긋난다.

$J_n = J_n(x) < \infty$라 하자. $t = J_n$에 방금 보인 것을 쓰면 $J_n < J_{n+1}$이고, $J_n \le s < J_{n+1}$에서 $\overline{X}_s(x) = \overline{X}_{J_n}(x)$인 것은 하한의 정의이다. $J_{n+1} < \infty$이고 $\overline{X}_{J_{n+1}}(x) = \overline{X}_{J_n}(x)$이면, $t = J_{n+1}$에 쓴 $\delta$에 대하여 $J_n < s < J_{n+1} + \delta$인 모든 $s$에서 값이 $\overline{X}_{J_n}(x)$이므로 $J_{n+1}$이 하한이라는 것에 어긋난다. 마지막으로 $J_n \le K$이면 $J_0 < J_1 < \dots < J_n$에서 이웃한 값이 모두 다르므로 $n$은 위의 상계 이하이다.
:::

## 예시와 반례

:::example[전등을 두 번 보기]
꺼진 상태 $0$에서 비율 $1$로 켜지고 켜진 상태 $1$에서 비율 $3$으로 꺼지는 전등이 꺼진 채로 출발합니다. 시각 $\tfrac{1}{4}$에 켜져 있고 시각 $\tfrac{1}{2}$에 꺼져 있을 확률은
$$
\begin{aligned}
&\Pi_{1/4}(0, 1)\,\Pi_{1/4}(1, 0) \\
&= \tfrac{1}{4}(1 - e^{-1}) \cdot \tfrac{3}{4}(1 - e^{-1}) \\
&= \tfrac{3}{16}(1 - e^{-1})^2 \approx 0.075
\end{aligned}
$$
입니다. 시각 $\tfrac{1}{4}$ 이전에 몇 번 켜졌다 꺼졌는지는 식에 나타나지 않습니다.
:::

:::example[종소리로 만든 전등]
같은 전등을 (4)로 만들어 봅시다. $c = 4$이면 종이 울릴 때마다 전등은 앞의 상태와 관계없이 확률 $\tfrac{1}{4}$로 켜진 상태, 확률 $\tfrac{3}{4}$으로 꺼진 상태가 됩니다. 시각 $t$까지 종이 한 번도 울리지 않을 확률이 $e^{-4t}$이고, 한 번이라도 울렸으면 마지막 종이 상태를 정합니다. 그래서 꺼진 채로 출발해 시각 $t$에 켜져 있을 확률은 $\tfrac{1}{4}(1 - e^{-4t})$입니다.
:::

:::counterexample[종이 울려도 뛰지 않을 수 있다]
(4)에서 포아송 과정의 도착 시각이 모두 뛰는 시각인 것은 아닙니다. 위의 전등에서 꺼진 상태일 때 종이 울려도 확률 $\tfrac{3}{4}$으로 꺼진 채입니다. 그래서 $X'$의 뛰는 시각은 종소리 가운데 상태가 실제로 바뀐 것만 골라낸 것이고, 이웃한 뛰는 시각 사이의 시간은 비율 $4$의 지수분포를 따르지 않습니다.
:::

:::counterexample[계단이 아닌 경로]
$\mathcal{T} = D$, $S = \{0, 1\}$에서 $t = \tfrac{1}{2}$이면 $x(t) = 1$, 다른 $t$에서는 $x(t) = 0$인 경로를 봅시다. 변화는 두 번뿐이어서 (a)는 성립하지만, $\tfrac{1}{2}$의 바로 뒤의 눈금에서는 언제나 $0$이므로 (b)가 성립하지 않습니다. 이런 경로는 경로 공간의 원소입니다. (5)는 이런 경로가 없다는 말이 아니라 모두 모아도 영집합이라는 말입니다.
:::

## 확인 질문

:::check[시각 $s$에 상태가 $i$라는 것을 알 때, $s$ 전의 경로는 $s$ 뒤의 확률에 영향을 주는가?]
주지 않습니다. (2)에서 $A$는 $s$ 이하의 시각에 관한 아무 사건이고, 오른쪽에서 $B$의 확률은 $i$만으로 정해집니다.
:::

:::check[$q$의 균등화 상수를 바꾸면 (4)의 $X'$은 달라지는가?]
함수로서는 다른 공간의 다른 함수이지만, 유한한 시각에서의 확률은 모두 $\pi^{\nu,q}_F$로 같습니다. $\Pi_t$가 균등화 상수에 관계없기 때문입니다.
:::
