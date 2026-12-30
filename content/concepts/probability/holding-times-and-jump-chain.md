---
title: 머무는 시간과 뜀의 연쇄
title_en: Holding Times and the Jump Chain
aliases: [머무는 시간, 뜀의 연쇄, 뜀의 전이함수, 내장된 연쇄, holding time, sojourn time, jump chain, embedded chain]
kind: theorem
field: probability
msc: ["60J27", "60G55"]
level: undergrad
summary: "연속시간 마르코프 연쇄가 상태마다 그 상태를 떠나는 비율의 지수분포만큼 머물고, 떠날 때에는 옮기는 비율에 비례하는 확률로 다음 상태를 고른다는 것을 증명한다. 차례로 들르는 상태의 열은 이산시간의 마르코프 연쇄이고, 들른 상태를 알면 머무는 시간들은 서로 독립이다."
requires: [continuous-time-markov-chain, uniformized-transition-semigroup, markov-chain-on-countable-states, expectation-on-a-path-space, events-with-determined-probability, independent-coordinates-and-transfer, poisson-distribution, poisson-process, arrival-times-of-a-poisson-process, exponential-waiting-times, poisson-counts-from-waiting-times, sum-of-nonnegative-terms-over-a-set, geometric-series, exponential-power-series]
proof: full
sources:
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.2절, 뜀의 연쇄와 뜀 사이의 시간으로 하는 구성 (pp.72–73)"
    checked: original
    note: "방향이 반대이다. 출처는 비율의 비를 전이확률로 하는 이산시간 연쇄와, 들른 상태가 주어지면 지수분포를 따르는 시간을 이어 붙여 과정을 만들고, 짧은 시간의 전이확률을 O(s^2)까지 어림해 정의와 맞는지 살핀다. 이 항목은 전이 반군으로 정한 연쇄에서 출발해 머무는 시간과 다음 상태의 결합 확률을 구한다."
  - ref: berglund-processus-aleatoires
    loc: "6.1절의 구성, 식 (6.1.10)–(6.1.12) (pp.85–86)"
    checked: original
    note: "상태마다 떠나는 비율의 지수분포로 머무는 시간을 주고 다음 상태를 비율의 비로 골라 과정을 만든다. 이 과정이 처음에 준 비율을 갖는다는 증명은 적지 않는다. 이 항목의 (1)이 그 구성의 뜻에 해당하는 등식이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
비율행렬 $q$, 떠나는 비율 $q_i = -q(i, i)$는 [[uniformized-transition-semigroup|비율행렬과 전이 반군]]의 것이고, 연속시간 마르코프 연쇄의 확률 $P^q_\nu$, 계단 경로, $\overline{X}_t$, 뛰는 시각 $J_n$은 [[continuous-time-markov-chain|연속시간 마르코프 연쇄와 그 경로]]의 것이다. 이산시간의 마르코프 연쇄와 전이함수는 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], 급수 표현의 족은 [[expectation-on-a-path-space|경로 공간 위의 기댓값]], 확률이 정해지는 사건은 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. $S$는 공집합이 아닌 가산집합, $q$는 $S$ 위의 비율행렬, $\nu$는 $S$ 위의 분포이고, $\mathcal{T}$는 이진 시각을 모두 원소로 갖는, $0$ 이상인 실수로 된 가산집합이다. $P = P^q_\nu$이다.

**뜀의 전이함수.** $S$ 위의 전이함수 $\widehat{q}$를 다음과 같이 정한다.

- $q_i > 0$이면 $\widehat{q}(i, i) = 0$이고, $j \ne i$에서 $\widehat{q}(i, j) = \dfrac{q(i, j)}{q_i}$이다.
- $q_i = 0$이면 $\widehat{q}(i, i) = 1$이고, $j \ne i$에서 $\widehat{q}(i, j) = 0$이다.

**들르는 상태와 머무는 시간.** $x$가 계단 경로이면 $J_n(x)$는 위의 것이고, $J_n(x) < \infty$인 $n \ge 0$에서 $Z_n(x) = \overline{X}_{J_n(x)}(x)$, $J_n(x) = \infty$인 $n$에서 $Z_n(x) = Z_{n-1}(x)$로 정한다. $x$가 계단 경로가 아니면 $J_0(x) = 0$, $n \ge 1$에서 $J_n(x) = \infty$, 모든 $n$에서 $Z_n(x) = x(0)$으로 둔다. $n \ge 1$이고 $J_n < \infty$일 때 $H_n = J_n - J_{n-1}$을 $n$번째 **머무는 시간**(holding time)이라 한다. $Z_0, Z_1, \dots$은 차례로 들르는 상태이고, $H_n$은 $Z_{n-1}$에 머문 시간이다. $J_{n-1} < \infty$이고 $J_n = \infty$이면 $Z_{n-1}$에 끝없이 머문다.

다음이 성립한다. $n \ge 0$이고 $i_0, \dots, i_n \in S$이며 $t, t_1, \dots, t_n$은 $0$ 이상인 실수이다. $\exp(-x)$를 $e^{-x}$로도 쓴다.

1. (처음 $n$번) $1 \le l \le n$이면 $i_{l-1} \ne i_l$이라 하고
   $$
   \begin{aligned}
   &E = \{J_n < \infty,\ Z_0 = i_0, \dots, \\
   &\quad Z_n = i_n,\ H_1 > t_1, \dots, H_n > t_n\}
   \end{aligned}
   $$
   이라 하자. $E$의 확률이 정해지고
   $$
   \begin{aligned}
   &P(E) \\
   &= \nu(i_0) \prod_{l=1}^{n} \widehat{q}(i_{l-1}, i_l)\,e^{-q_{i_{l-1}}t_l}
   \end{aligned}
   $$
   이다. $(n, i_0, \dots, i_n, t_1, \dots, t_n)$의 가산집합이 정해져 있으면 이 사건들의 급수 표현의 족이 정해진다.
2. (다음 뜀까지) (1)의 $E$에 대하여 $E \cap \{J_{n+1} > J_n + t\}$의 확률이 정해지고
   $$
   \begin{aligned}
   &P(E \cap \{J_{n+1} > J_n + t\}) \\
   &\quad = P(E)\,e^{-q_{i_n}t}
   \end{aligned}
   $$
   이다. $J_{n+1} = \infty$이면 $J_{n+1} > J_n + t$로 읽는다. 특히 $P^q_i(J_1 > t) = e^{-q_i t}$이다.
3. (뜀의 연쇄) $(Z_n)_{n \ge 0}$은 처음 분포가 $\nu$이고 전이함수가 $\widehat{q}$인 마르코프 연쇄이다. 이것을 **뜀의 연쇄**(jump chain)라 한다.
4. (비율이 모두 같을 때) $\lambda > 0$이고 모든 $i \in S$에서 $q_i = \lambda$라 하자. 거의 확실히 모든 $J_n$이 유한하다. 유한하지 않은 $J_n$이 있는 $x$에서는 모든 $H_n(x) = 0$으로 두면, $H_1, H_2, \dots$는 서로 독립이고 모두 비율이 $\lambda$인 [[exponential-waiting-times|지수분포를 따른다]]. 또 (1)에서 $P(E) = P(Z_0 = i_0, \dots, Z_n = i_n) \prod_{l=1}^{n} e^{-\lambda t_l}$이다.
:::

:::english
Rate matrices $q$ and the rates of leaving $q_i = -q(i, i)$ are as in the entry on rate matrices and transition semigroups; the probability $P^q_\nu$ of the continuous-time Markov chain, step paths, $\overline{X}_t$ and the jump times $J_n$ are as in the entry on continuous-time Markov chains and their paths. Discrete-time Markov chains and transition functions are as in the entry on Markov chains on countably many states, families of series representations as in the entry on expectation on a path space, and events whose probability is determined as in the entry of that name. $S$ is a nonempty countable set, $q$ is a rate matrix on $S$, $\nu$ is a distribution on $S$, and $\mathcal{T}$ is a countable set of nonnegative real numbers containing all dyadic times. We write $P = P^q_\nu$.

**The jump transition function.** Define a transition function $\widehat{q}$ on $S$ as follows.

- If $q_i > 0$, then $\widehat{q}(i, i) = 0$ and $\widehat{q}(i, j) = \dfrac{q(i, j)}{q_i}$ for $j \ne i$.
- If $q_i = 0$, then $\widehat{q}(i, i) = 1$ and $\widehat{q}(i, j) = 0$ for $j \ne i$.

**Visited states and holding times.** If $x$ is a step path, let $J_n(x)$ be as above, and put $Z_n(x) = \overline{X}_{J_n(x)}(x)$ for $n \ge 0$ with $J_n(x) < \infty$ and $Z_n(x) = Z_{n-1}(x)$ for $n$ with $J_n(x) = \infty$. If $x$ is not a step path, put $J_0(x) = 0$, $J_n(x) = \infty$ for $n \ge 1$ and $Z_n(x) = x(0)$ for all $n$. For $n \ge 1$ with $J_n < \infty$ we call $H_n = J_n - J_{n-1}$ the $n$th **holding time**. $Z_0, Z_1, \dots$ are the states visited in order, and $H_n$ is the time spent in $Z_{n-1}$. If $J_{n-1} < \infty$ and $J_n = \infty$, the path stays in $Z_{n-1}$ forever.

The following hold. Here $n \ge 0$, $i_0, \dots, i_n \in S$, and $t, t_1, \dots, t_n$ are nonnegative real numbers. We also write $e^{-x}$ for $\exp(-x)$.

1. (The first $n$ jumps) Suppose $i_{l-1} \ne i_l$ for $1 \le l \le n$, and let
   $$
   \begin{aligned}
   &E = \{J_n < \infty,\ Z_0 = i_0, \dots, \\
   &\quad Z_n = i_n,\ H_1 > t_1, \dots, H_n > t_n\}.
   \end{aligned}
   $$
   The probability of $E$ is determined and
   $$
   \begin{aligned}
   &P(E) \\
   &= \nu(i_0) \prod_{l=1}^{n} \widehat{q}(i_{l-1}, i_l)\,e^{-q_{i_{l-1}}t_l}.
   \end{aligned}
   $$
   If a countable set of tuples $(n, i_0, \dots, i_n, t_1, \dots, t_n)$ is given, a family of series representations of these events is determined.
2. (Until the next jump) For $E$ as in (1), the probability of $E \cap \{J_{n+1} > J_n + t\}$ is determined and
   $$
   \begin{aligned}
   &P(E \cap \{J_{n+1} > J_n + t\}) \\
   &\quad = P(E)\,e^{-q_{i_n}t}.
   \end{aligned}
   $$
   If $J_{n+1} = \infty$, we read $J_{n+1} > J_n + t$ as true. In particular $P^q_i(J_1 > t) = e^{-q_i t}$.
3. (The jump chain) $(Z_n)_{n \ge 0}$ is a Markov chain with initial distribution $\nu$ and transition function $\widehat{q}$. It is called the **jump chain**.
4. (When all rates are equal) Let $\lambda > 0$ and suppose $q_i = \lambda$ for all $i \in S$. Almost surely all $J_n$ are finite. If we put $H_n(x) = 0$ for all $n$ at those $x$ for which some $J_n$ is not finite, then $H_1, H_2, \dots$ are independent and all exponentially distributed with rate $\lambda$. Moreover, in (1), $P(E) = P(Z_0 = i_0, \dots, Z_n = i_n) \prod_{l=1}^{n} e^{-\lambda t_l}$.
:::

## 직관

상태 $i$에 막 들어왔다고 합시다. 갈 수 있는 상태 $j$마다 비율 $q(i, j)$로 울리는 시계가 하나씩 있고, 먼저 울린 시계의 상태로 옮긴다고 생각하면 두 가지를 짐작할 수 있습니다. 첫 울림까지의 시간은 비율을 모두 더한 $q_i$의 지수분포를 따르고, 먼저 울린 것이 $j$의 시계일 확률은 비율의 몫 $q(i, j)/q_i$입니다. 그리고 얼마나 기다렸는지는 누가 먼저 울렸는지와 상관이 없습니다. (1)의 곱의 꼴이 이 세 가지를 한꺼번에 말합니다.

머무는 시간이 지수분포인 까닭은 마르코프 성질에 있습니다. 앞으로의 확률이 그 순간의 상태만으로 정해지려면, $i$에 이미 얼마나 머물렀는지가 앞으로 더 머물 시간에 영향을 주지 않아야 합니다. 이런 무기억성을 가진 기다림이 지수분포였습니다.

연쇄를 두 부분으로 나누어 볼 수 있다는 것이 이 정리의 쓸모입니다. 시간을 지우고 들르는 상태만 적으면 이산시간의 연쇄 $\widehat{q}$가 되고, 각 상태에 붙은 머무는 시간은 그 상태의 비율만 알면 정해집니다. 연쇄를 종이 위에서 흉내 내려면 주사위로 다음 상태를 고르고 지수분포로 머무는 시간을 정하는 일을 번갈아 하면 됩니다. $q_i = 0$인 상태에 들어가면 다음 울림이 없으므로 거기서 끝납니다.

## 증명

:::idea
포아송 시계로 만든 연쇄에서는 뛰는 시각이 종소리 가운데 상태가 실제로 바뀐 것이다. 머무는 동안 울린 종의 수는 기하분포처럼 정해지고, 독립인 지수분포를 그만큼 더한 것의 꼬리를 섞으면 다시 지수분포의 꼬리가 된다. 이 계산을 $P^q_\nu$로 옮기려면 사건의 확률이 정해진다는 것을 이진 눈금으로 먼저 보인다.
:::

:::hint
폭이 $2^{-m}$인 눈금에서 처음 $n$번의 변화가 일어난 자리를 보면, $m$이 클 때 $J_1, \dots, J_n$과 $2^{-m}$보다 적게 차이 난다.
:::

:::hint
$\rho = 1 - q_i/c < 1$이면 $\sum_{k \ge 1} \rho^{k-1} \sum_{j < k} \psi_{ct}(j)$의 차례를 바꾸어 $\sum_j \psi_{ct}(j) \frac{\rho^j}{1 - \rho}$로 쓴다.
:::

:::proof
[[events-with-determined-probability|확률이 정해지는 사건]], [[independent-coordinates-and-transfer|독립인 좌표와 확률을 옮기는 함수]], [[continuous-time-markov-chain|연속시간 마르코프 연쇄와 그 경로]], [[arrival-times-of-a-poisson-process|포아송 과정의 뜀과 도착 시각]], [[exponential-waiting-times|대기시간은 독립인 지수분포를 따른다]]의 번호를 "사건의 (n)", "옮기기의 (n)", "연쇄의 (n)", "도착의 (n)", "대기의 (n)"으로 인용한다. $\overline{X}_t(x)$를 $\overline{X}_t$로 줄여 쓴다. $\widehat{q}$가 전이함수인 것은 $q_i = \sum_{j \ne i} q(i, j)$이기 때문이다.

**눈금으로 읽기.** $m \ge 0$과 경로 $x$에 대하여 $g^m_0 = 0$이라 하고, $k \ge 1$이며 $x(k2^{-m}) \ne x((k-1)2^{-m})$인 $k2^{-m}$ 가운데 $l$번째로 작은 것을(없으면 $\infty$를) $g^m_l$이라 하자. (1)의 $n$, $i_l$, $t_l$과 $r \in \mathbb{N}$에 대하여
$$
\begin{aligned}
&G_{r,m} = \{g^m_n < \infty, \\
&\quad x(g^m_l) = i_l\ (0 \le l \le n), \\
&\quad g^m_l - g^m_{l-1} \ge t_l + 2^{-r} \\
&\qquad (1 \le l \le n)\}
\end{aligned}
$$
이라 하자. $g^m_l - g^m_{l-1} = k_l2^{-m}$의 값 $(k_1, \dots, k_n) \in \mathbb{N}^n$으로 나누면 $G_{r,m}$은 유한 개의 시각으로 정해지는 집합의 가산 합집합이다. 따라서
$$
E' = \bigcup_{r \ge 1} \bigcup_{M \ge 0} \bigcap_{m \ge M} G_{r,m}
$$
의 확률이 정해지고, (1)의 가산집합에 걸친 급수 표현의 족도 정해진다(사건의 (4)의 (iv)). 계단 경로 $x$에서 $x \in E$인 것은 정확히 $x \in E'$일 때임을 보이자.

$x$가 계단 경로이고 $J_n < \infty$이며, $2^{-m}$이 $1 \le l \le n$인 $J_l - J_{l-1}$과 $J_{n+1} - J_n$보다 작다고 하자. $J_l$ 이상인 가장 작은 $2^{-m}$의 정수배를 $G_l$이라 하면 $J_l \le G_l < J_l + 2^{-m} < J_{l+1}$이다. 연쇄의 (6)에 의해 눈금에서의 값은 $\overline{X}$의 값이고, $J_l \le s < J_{l+1}$에서 $\overline{X}_s = Z_l$이며, $l \ge 1$이면 $G_l$의 바로 앞 눈금은 $J_{l-1}$과 $J_l$ 사이에 있다. 따라서 처음 $n$번의 변화는 $G_1, \dots, G_n$에서 일어난다. 곧 $0 \le l \le n$에서
$$
J_l \le g^m_l < J_l + 2^{-m}, \quad x(g^m_l) = Z_l \quad (*)
$$
이다. $x \in E$이면 모든 $l$에서 $J_l - J_{l-1} \ge t_l + 2 \cdot 2^{-r}$인 $r$이 있고, 충분히 큰 $m$에서 $(*)$에 의해 $g^m_l - g^m_{l-1} > J_l - J_{l-1} - 2^{-m} \ge t_l + 2^{-r}$이므로 $x \in E'$이다. 거꾸로 $x \in E'$이고 $r$, $M$이 그 정의의 것이라 하자. $g^M_n < \infty$이면 눈금에서의 값, 곧 $\overline{X}$의 값이 적어도 $n$번 바뀌므로 $J_n < \infty$이다. 충분히 큰 모든 $m$에서 $(*)$에 의해 $Z_l = i_l$이고 $J_l - J_{l-1} > g^m_l - g^m_{l-1} - 2^{-m} \ge t_l + 2^{-r} - 2^{-m}$이므로 $J_l - J_{l-1} \ge t_l + 2^{-r} > t_l$이다. 따라서 $x \in E$이다.

연쇄의 (5)에 의해 거의 모든 $x$는 계단 경로이므로 $E$의 확률이 정해지고, $E'$들의 급수 표현의 족은 $E$들의 족이다.

**대기시간의 덩이.** $c$를 $q$의 균등화 상수라 하고, [[poisson-process|포아송 과정]]의 확률 $P_{c,\mathcal{T}}$에서 도착 시각 $T_n$과 대기시간 $W_n = T_n - T_{n-1}$을 생각하자. 정수 $0 = s_0 < s_1 < \dots < s_n$에 대하여
$$
\begin{aligned}
&P_{c,\mathcal{T}}\Bigl(\bigcap_{l=1}^{n} \{T_{s_l} - T_{s_{l-1}} > t_l\}\Bigr) \\
&\quad = \prod_{l=1}^{n} \sum_{j=0}^{s_l - s_{l-1} - 1} \psi_{ct_l}(j)
\end{aligned} \quad (**)
$$
임을 보이자. $\psi_a$는 [[poisson-distribution|포아송분포]]이다. 대기의 (5)에 의해 $W_1, W_2, \dots$는 서로 독립이고 비율이 $c$인 지수분포를 따른다. $b_{i,m}$을 $k \ge 1$이고 $k2^{-m} < W_i$인 정수 $k$의 개수라 하고
$$
A_{l,m} = \Bigl\{2^{-m} \sum_{i=s_{l-1}+1}^{s_l} b_{i,m} > t_l\Bigr\}
$$
이라 하자. $m$이 커지면 $2^{-m}b_{i,m}$은 줄지 않고 $W_i > 0$이면 $W_i$로 수렴하면서 $W_i$보다 작으므로, $A_{l,m}$은 $m$에 대해 증가하고 그 합집합은 거의 확실히 $\{T_{s_l} - T_{s_{l-1}} > t_l\}$이다. 대기의 (1)과 (2)에 의해 $\{b_{i,m} = a_i\ (1 \le i \le s_n)\}$의 확률은 $e^{-ca_i2^{-m}} - e^{-c(a_i+1)2^{-m}}$들의 곱이고, 이 사건들의 급수 표현의 족도 정해진다. $a = (a_1, \dots, a_{s_n})$에 대해 더하면 합이 덩이마다의 합의 곱이 되므로([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)) $\bigcap_l A_{l,m}$의 확률은 $A_{l,m}$의 확률들의 곱이다. $m$이 커질 때의 극한을 취하면(사건의 (4)의 (i)) $(**)$의 왼쪽은 $P_{c,\mathcal{T}}(T_{s_l} - T_{s_{l-1}} > t_l)$들의 곱이다. $W_{s_{l-1}+1}, W_{s_{l-1}+2}, \dots$도 서로 독립이고 비율이 $c$인 지수분포를 따르므로 [[poisson-counts-from-waiting-times|지수 대기시간에서 세는 횟수]]의 (2)에 의해 그 값은 $(**)$의 오른쪽의 인수이다. 사건의 (4)의 (iv)에 의해 $(s_1, \dots, s_n)$에 걸친 $(**)$의 사건들의 급수 표현의 족도 정해진다.

**(1)** 연쇄의 (4)의 $Q$, $Y_n$, $N_t$를 쓰고 $\Phi(y)(t) = Y_{N_t(y)}(y)$라 하자. $E$의 확률이 $P$에 대하여 정해지므로 옮기기의 (3)의 (iii)에 의해 $P(E) = Q(\Phi^{-1}(E))$이다. $Q$에 대하여 거의 확실히 $N$은 셈 경로이고 $\Phi(y)$는 계단 경로이다(도착의 (1)과 (6), 연쇄의 (5)와 옮기기의 (3)의 (ii)). 이런 $y$에서 도착 시각을 $T_s$라 하면, 도착의 (2)의 (iii)에 의해 $T_s \le t < T_{s+1}$인 모든 실수 $t$에서 $\overline{X}_t(\Phi(y)) = Y_s$이다. $Y_{s-1} \ne Y_s$인 자연수 $s$를 차례로 $s_1 < s_2 < \cdots$라 하면 $J_l = T_{s_l}$이고 $Z_l = Y_{s_l}$이며, 그런 $s$가 $n$개보다 적으면 $J_n = \infty$이다. 따라서 $k = (k_1, \dots, k_n) \in \mathbb{N}^n$에 대하여 $s_l = k_1 + \dots + k_l$, $s_0 = 0$으로 두고
$$
\begin{aligned}
&D_k = \{Y_{s_n} = i_n,\ Y_s = i_{l-1} \\
&\quad (1 \le l \le n,\ s_{l-1} \le s < s_l)\}
\end{aligned}
$$
라 하면, $\Phi^{-1}(E)$는 거의 확실히 서로소인 사건 $D_k \cap \bigcap_l \{T_{s_l} - T_{s_{l-1}} > t_l\}$들의 합집합과 같다. $R = R^{(c)}$, $\rho_i = R(i, i) = 1 - \frac{q_i}{c}$로 쓰면 $i_{l-1} \ne i_l$이므로
$$
\begin{aligned}
Q(D_k) &= \nu(i_0) \prod_{l=1}^{n} \rho_{i_{l-1}}^{k_l - 1} \\
&\quad \cdot R(i_{l-1}, i_l)
\end{aligned}
$$
이다. $D_k$는 $Y$만의, 나머지는 $N$만의 사건이므로 옮기기의 (2)의 (iii), $(**)$, 사건의 (4)의 (ii)에 의해
$$
\begin{aligned}
&P(E) = \nu(i_0) \prod_{l=1}^{n} R(i_{l-1}, i_l) \\
&\quad \cdot \sum_{k=1}^{\infty} \rho_{i_{l-1}}^{k-1} \sum_{j=0}^{k-1} \psi_{ct_l}(j)
\end{aligned}
$$
이다. 여기서 쓴 급수 표현의 족은 $(**)$의 사건들의 족과 $D_k$의 지시함수의 곱에서 정해진다([[expectation-on-a-path-space|경로 공간 위의 기댓값]]의 (5)의 (iv), 옮기기의 (3)의 (iii)을 사영에 쓴다).

$l$번째 인수를 $i = i_{l-1}$, $j' = i_l$, $t = t_l$, $\rho = \rho_i$로 쓰고 계산하자. $q_i = 0$이면 $R(i, j') = 0 = \widehat{q}(i, j')$이다. $q_i > 0$이면 $0 \le \rho < 1$이고, 합의 차례를 바꾸면 [[geometric-series|등비급수]]와 [[exponential-power-series|지수함수의 멱급수]]의 (1)에 의해
$$
\begin{aligned}
&\sum_{k=1}^{\infty} \rho^{k-1} \sum_{j=0}^{k-1} \psi_{ct}(j) \\
&= \sum_{j=0}^{\infty} \psi_{ct}(j)\,\frac{\rho^j}{1 - \rho} \\
&= \frac{e^{-ct(1 - \rho)}}{1 - \rho} = \frac{c}{q_i}\,e^{-q_it}
\end{aligned}
$$
이다. $R(i, j') = \frac{q(i, j')}{c}$를 곱하면 $\widehat{q}(i, j')\,e^{-q_it}$이다.

**(2)** $J_n < \infty$이면 언제나 $J_{n+1} > J_n$이다. $E$에서 $\{J_{n+1} > J_n + t\}$의 여집합은 $j \ne i_n$인 $j$에 걸친 서로소인 사건 $E_j(0) - E_j(t)$들의 합집합이다. 여기서 $E_j(t)$는 $n + 1$, $(i_0, \dots, i_n, j)$, $(t_1, \dots, t_n, t)$에 대한 (1)의 사건이다. (1)에 의해 이 여집합의 확률은
$$
\begin{aligned}
&P(E) \sum_{j \ne i_n} \widehat{q}(i_n, j)\,(1 - e^{-q_{i_n}t}) \\
&\quad = P(E)\,(1 - e^{-q_{i_n}t})
\end{aligned}
$$
이다. $q_{i_n} > 0$이면 $\widehat{q}(i_n, j)$의 합이 $1$이고, $q_{i_n} = 0$이면 두 쪽이 모두 $0$이다. $n = 0$, $\nu(i) = 1$인 경우가 마지막 문장이다.

**(3)** $u : \{0, \dots, n\} \to S$라 하자. $1 \le l \le n$인 모든 $l$에서 $u(l-1) \ne u(l)$이면 $\{Z_0 = u(0), \dots, Z_n = u(n)\}$은 $i_l = u(l)$, $t_l = 0$인 (1)의 사건이다. $J_l = \infty$이면 $Z_l = Z_{l-1}$이기 때문이다. 확률은 $\nu(u(0))\prod_l \widehat{q}(u(l-1), u(l))$이다. 아니면 $u(l-1) = u(l)$인 가장 작은 $l$을 $a$라 하자. $Z_a = Z_{a-1}$인 것은 $J_a = \infty$일 때뿐이고 이때 그 뒤의 $Z$는 모두 $Z_{a-1}$이다. 따라서 $u$가 $a - 1$부터 상수가 아니면 이 사건은 공집합이다. 이때 $u(b) \ne u(a-1)$인 가장 작은 $b > a$에서 $u(b-1) = u(a-1)$이고 $\widehat{q}(u(a-1), u(a-1))\,\widehat{q}(u(a-1), u(b)) = 0$이므로 곱도 $0$이다. $u$가 $a - 1$부터 상수이면 이 사건은 $n$ 대신 $a - 1$로 한 (1)의 사건 $E$와 $\{J_a = \infty\}$의 교집합이고, (2)에서 $t$를 자연수로 하여 키우면(사건의 (4)의 (i)) 그 확률은 $q_{u(a-1)} = 0$일 때 $P(E)$, 아니면 $0$이다. 이것은 $P(E)\,\widehat{q}(u(a-1), u(a-1))^{n-a+1}$이다. 모든 경우에 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (7)의 등식이 성립하고, $\{Z_n = a\}$들의 급수 표현의 족은 가산 개의 $u$에 걸친 합집합으로 정해진다.

**(4)** 모든 $i$에서 $\widehat{q}(i, i) = 0$이다. (1)에서 $t_l = 0$으로 두고 $i_{l-1} \ne i_l$인 $(i_0, \dots, i_n)$에 대해 더하면 $P(J_n < \infty) = 1$이고, $P(E)$의 식은 (1)의 곱에서 $q_{i_{l-1}} = \lambda$로 둔 것이다. 이진 시각 $r_1, \dots, r_n$에 대하여 $t_l = r_l$로 두고 $(i_0, \dots, i_n)$에 대해 더하면 $P(H_1 > r_1, \dots, H_n > r_n) = \prod_l e^{-\lambda r_l}$이다. $\{H_n > r\}$들의 급수 표현의 족은 (1)의 족에서 가산 합집합으로 정해진다.
:::

## 예시와 반례

:::example[세 상태의 연쇄를 흉내 내기]
$S = \{1, 2, 3\}$에서 $q(1, 2) = 2$, $q(1, 3) = 1$, $q(2, 1) = 4$, $q(3, 1) = 1$이고 다른 비율은 $0$이라 합시다. $1$에서는 비율 $3$의 지수분포만큼 머물므로 평균 $\tfrac{1}{3}$이고, 떠날 때 $2$로 갈 확률은 $\tfrac{2}{3}$입니다. $2$에서는 평균 $\tfrac{1}{4}$, $3$에서는 평균 $1$만큼 머문 뒤 언제나 $1$로 돌아옵니다. $1$에서 출발해 처음에 $\tfrac{1}{2}$보다 오래 머물다가 $2$로 가고, $2$에서 $\tfrac{1}{4}$보다 오래 머문 뒤 $1$로 돌아올 확률은 (1)에 의해
$$
\tfrac{2}{3}e^{-3/2} \cdot e^{-1} = \tfrac{2}{3}e^{-5/2} \approx 0.055
$$
입니다.
:::

:::example[포아송 과정]
$S = \mathbb{Z}_{\ge 0}$에서 $n$에서 $n + 1$로만 비율 $\lambda > 0$으로 옮기면 모든 상태를 떠나는 비율이 $\lambda$입니다. $0$에서 출발한 뜀의 연쇄는 $0, 1, 2, \dots$이고, 머무는 시간은 (4)에 의해 서로 독립이며 비율이 $\lambda$인 지수분포를 따릅니다. 포아송 과정의 대기시간과 같은 결과입니다.
:::

:::counterexample[머무는 시간들은 일반적으로 서로 독립이 아니다]
$q_i$가 상태마다 다르면 (4)의 결론은 거짓일 수 있습니다. $S = \{0, 1, 2, 3, 4\}$에서 $q(0, 1) = q(0, 2) = 1$, $q(1, 3) = 1$, $q(2, 4) = 100$이고 $0$에서 출발한다고 합시다. 두 번째 머무는 시간 $H_2$는 $1$에 들렀으면 비율 $1$, $2$에 들렀으면 비율 $100$의 지수분포를 따릅니다. $3$과 $4$에서는 각각 비율 $1$, $100$으로 $0$에 돌아온다고 합시다. 그러면 $H_3$도 같은 성질을 갖습니다. $H_2$가 길면 $1$에 들렀을 것이므로 $H_3$도 길 가능성이 커집니다. $P(H_2 > 1, H_3 > 1) = \tfrac{1}{2}(e^{-2} + e^{-200}) \approx 0.068$이지만 $P(H_2 > 1)P(H_3 > 1) = \tfrac{1}{4}(e^{-1} + e^{-100})^2 \approx 0.034$입니다. 들른 상태를 정해 두어야 곱의 꼴이 됩니다.
:::

:::counterexample[뜀의 연쇄가 같아도 다른 연쇄이다]
$S = \{0, 1\}$에서 $q(0, 1) = q(1, 0) = 1$인 연쇄와 $q(0, 1) = 1$, $q(1, 0) = 100$인 연쇄는 뜀의 연쇄가 같습니다. 둘 다 $0$과 $1$을 번갈아 들릅니다. 그러나 앞의 것은 두 상태에 비슷하게 머물고 뒤의 것은 거의 언제나 $0$에 있습니다. 뜀의 연쇄는 얼마나 머무는지를 말해 주지 않습니다.
:::

## 확인 질문

:::check[$i$에 이미 시간 $s$만큼 머물렀다. 앞으로 $t$보다 더 머물 확률은?]
$q_i$가 떠나는 비율이면 $e^{-q_i t}$입니다. $P^q_i(J_1 > s + t) = e^{-q_i s}e^{-q_i t}$이므로 $s$가 얼마든 같습니다.
:::

:::check[$q_i = 0$인 상태에서 뜀의 연쇄는 왜 제자리에 머무는가?]
$J_1 = \infty$일 확률이 $1$이어서 더 들르는 상태가 없습니다. 없는 상태 대신 마지막 상태를 되풀이해 적기로 했으므로, 뜀의 연쇄에서는 확률 $1$로 $i$에서 $i$로 옮기는 것으로 나타납니다.
:::
