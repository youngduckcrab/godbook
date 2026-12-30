---
title: 연속시간의 정상분포와 수렴
title_en: Stationary Distributions and Convergence in Continuous Time
aliases: [비율행렬의 정상분포, 비율행렬의 정상측도, 균형 방정식, 연속시간 연쇄의 수렴, stationary distribution of a continuous-time chain, balance equation, convergence to equilibrium]
kind: theorem
field: probability
msc: ["60J27", "37A50"]
level: undergrad
summary: "비율행렬의 정상측도와 정상분포를 들어오는 양과 나가는 양이 같다는 식으로 정하고, 정상분포에서 출발한 연속시간 연쇄의 분포가 시간에 관계없음을 보인다. 기약이면 되돌아옴이 균등화 상수와 무관하고, 정상분포가 있을 때 주기의 조건 없이 분포가 정상분포로 수렴함을 증명한다."
requires: [continuous-time-markov-chain, uniformized-transition-semigroup, kolmogorov-equations, holding-times-and-jump-chain, markov-chain-on-countable-states, path-space-over-countable-times, stationary-distribution, recurrence-of-irreducible-chains, recurrence-by-a-lyapunov-function, positive-recurrence-theorem, period-of-a-state, convergence-to-the-stationary-distribution, long-run-frequencies-of-a-chain, poisson-distribution, sum-of-nonnegative-terms-over-a-set, exponential-power-series]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "6.3절, Définition 6.3.1, Théorème 6.3.2 (pp.89–90), Exemple 6.3.3, Exemple 6.3.4, Exemple 6.3.5, Théorème 6.3.6 (pp.90–91), Théorème 6.3.7 (p.91)"
    checked: original
    note: "(1)은 Théorème 6.3.2 와 Exemple 6.3.3, (3)의 앞부분은 Théorème 6.3.7 과 대응한다. (5)의 점마다의 수렴은 Théorème 6.3.6 의 (6.3.11)이고, 출처는 이 정리를 'Nous admettrons ce résultat'라 하며 증명하지 않는다. 이 항목은 균등화한 연쇄의 수렴에서 전변동의 수렴을 증명한다. 같은 정리의 시간 평균 (6.3.12)는 적분으로 말하고, (6)은 같은 간격의 시각에서 센 비율로 말한다. 예시 '전등의 정상분포'는 Exemple 6.3.5 와 같은 두 상태의 연쇄이다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "5.2절, Theorem 5.2.7 (p.73), Example 5.2.8 (pp.73–74), 식 (5.13) (p.74), 5.3절, Theorem 5.3.5 (p.77)"
    checked: original
    note: "Theorem 5.2.7 은 상태가 유한할 때 (1)의 (i)과 (iii)이 같음을 행렬의 지수함수로 보인다. (5.13)은 모든 두 상태 사이의 전이확률이 어떤 시각에 양수일 때를 기약이라 한다. Theorem 5.3.5 는 상세 균형을 이루는 분포가 정상분포라는 것이고 (3)과 대응한다. 예시 '전등의 정상분포'는 Example 5.2.8 과 같은 두 상태의 연쇄이다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-30
added: 2026-12-29
---

:::statement
비율행렬 $q$, 떠나는 비율 $q_i$, 균등화 상수 $c$, $R^{(c)}$, 전이 반군 $\Pi_t$, 비율행렬의 기약은 [[uniformized-transition-semigroup|비율행렬과 전이 반군]]의 것이고, 연속시간 마르코프 연쇄의 확률 $P^q_\nu$와 좌표 $X_t$는 [[continuous-time-markov-chain|연속시간 마르코프 연쇄와 그 경로]], 뜀의 전이함수 $\widehat{q}$는 [[holding-times-and-jump-chain|머무는 시간과 뜀의 연쇄]]의 것이다. 전이함수의 정상측도와 정상분포는 [[stationary-distribution|정상분포와 정상측도]], 되돌아오는 연쇄는 [[recurrence-of-irreducible-chains|기약 연쇄의 되돌아옴]], 양으로·영으로 되돌아오는 연쇄는 [[positive-recurrence-theorem|양으로 되돌아오는 연쇄와 정상분포]]의 것이다. $S$는 공집합이 아닌 가산집합, $q$는 $S$ 위의 비율행렬, $c$는 $q$의 균등화 상수, $\nu$는 $S$ 위의 분포이다. $\mathcal{T}$는 $0$ 이상인 실수로 된 가산집합이고 $0 \in \mathcal{T}$이다.

**비율행렬의 정상측도.** 값이 모두 $0$은 아닌 함수 $\gamma : S \to [0, \infty)$가 모든 $j \in S$에서
$$
\sum_{i \in S - \{j\}} \gamma(i)\,q(i, j) = \gamma(j)\,q_j
$$
일 때 $\gamma$를 $q$의 **정상측도**라 하고, 이에 더해 값의 합이 $1$이면 $q$의 **정상분포**라 한다. 왼쪽은 $j$로 들어오는 양, 오른쪽은 $j$에서 나가는 양이고, 이 식을 **균형 방정식**(balance equation)이라 한다. 함수 $\gamma : S \to [0, \infty)$가 모든 $i, j \in S$에서 $\gamma(i)\,q(i, j) = \gamma(j)\,q(j, i)$이면 $\gamma$가 $q$에 대하여 **상세 균형**을 이룬다고 한다.

다음이 성립한다. (4)–(6)에서 $q$는 **기약**이다.

1. (같은 말) $\gamma$가 $q$의 정상측도인 것은 정확히 $\gamma$가 $R^{(c)}$의 정상측도일 때이고, 이때 모든 $t \ge 0$과 $j$에서 $\sum_{i \in S} \gamma(i)\,\Pi_t(i, j) = \gamma(j)$이다. $S$ 위의 분포 $\pi$에 대하여 다음 셋은 서로 동치이다.
   - (i) $\pi$는 $q$의 정상분포이다. 곧 모든 $j$에서 $\sum_{i \in S} \pi(i)\,q(i, j) = 0$이다.
   - (ii) $\pi R^{(c)} = \pi$이다.
   - (iii) 모든 $t \ge 0$에서 $\pi\Pi_t = \pi$이다.
2. (정상분포에서 출발한 연쇄) $\pi$가 $q$의 정상분포이면 모든 $t \in \mathcal{T}$에서 $P^q_\pi(X_t = j) = \pi(j)$이다. $s \in \mathcal{T}$이고 $\mathcal{T}'$, $\Phi(x)(t) = x(s + t)$가 [[continuous-time-markov-chain|연속시간 마르코프 연쇄와 그 경로]]의 (2)의 것이면 모든 $B \in \mathcal{C}_{\mathcal{T}',S}$에서 $P^q_\pi(\Phi^{-1}(B)) = P^q_\pi(B)$이다.
3. (상세 균형) 값이 모두 $0$은 아닌 $\gamma : S \to [0, \infty)$가 $q$에 대하여 상세 균형을 이루면 $\gamma$는 $q$의 정상측도이고, 모든 $t \ge 0$과 $i, j \in S$에서 $\gamma(i)\,\Pi_t(i, j) = \gamma(j)\,\Pi_t(j, i)$이다.
4. (되돌아옴의 종류)
   - (i) $R^{(c)}$가 되돌아오는 연쇄인지는 균등화 상수 $c$를 고르는 방법에 관계없고, $\widehat{q}$가 되돌아오는 연쇄인지와도 같다. 그러할 때 $q$가 **되돌아온다**고 하고, 아니면 **되돌아오지 않는다**고 한다.
   - (ii) $q$의 정상분포는 많아야 하나이고, 있으면 그 값은 모두 양수이며 $q$는 되돌아온다. $q$가 되돌아올 때, 정상분포가 있으면 **양으로 되돌아온다**고 하고 없으면 **영으로 되돌아온다**고 한다. 이것은 $R^{(c)}$가 양으로, 영으로 되돌아오는 연쇄인 것과 같다.
   - (iii) $\gamma$가 $q$의 정상측도이고 $s = \sum_{j \in S} \gamma(j) < \infty$이면 $\frac{1}{s}\gamma$가 정상분포이고, $s = \infty$이면 $q$의 정상분포는 없다.
5. (수렴) $q$의 정상분포 $\pi$가 있으면
   $$
   \lim_{t \to \infty} \sum_{j \in S} |(\nu\Pi_t)(j) - \pi(j)| = 0
   $$
   이고, 특히 모든 $i, j \in S$에서 $\lim_{t \to \infty} \Pi_t(i, j) = \pi(j)$이다. 정상분포가 없으면 모든 $j \in S$에서 $\lim_{t \to \infty} (\nu\Pi_t)(j) = 0$이다. 주기에 관한 조건은 없다.
6. (같은 간격으로 센 비율) $h > 0$이고 모든 $n \in \mathbb{Z}_{\ge 0}$에서 $nh \in \mathcal{T}$라 하자. $q$의 정상분포 $\pi$가 있으면, $P^q_\nu$에 대하여 거의 확실히 모든 $j \in S$에서
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n}\,\bigl|\{k : 0 \le k < n, \\
   &\qquad X_{kh} = j\}\bigr| = \pi(j)
   \end{aligned}
   $$
   이다. 정상분포가 없으면 이 극한은 모든 $j$에서 $0$이다.
:::

:::english
Rate matrices $q$, the rates of leaving $q_i$, uniformization constants $c$, $R^{(c)}$, the transition semigroup $\Pi_t$ and irreducibility of a rate matrix are as in the entry on rate matrices and transition semigroups; the probability $P^q_\nu$ of the continuous-time Markov chain and the coordinates $X_t$ are as in the entry on continuous-time Markov chains and their paths, and the jump transition function $\widehat{q}$ as in the entry on holding times and the jump chain. Stationary measures and stationary distributions of a transition function are as in the entry on stationary distributions, recurrent chains as in the entry on recurrence of irreducible chains, and positive and null recurrent chains as in the entry on positive recurrence and stationary distributions. $S$ is a nonempty countable set, $q$ is a rate matrix on $S$, $c$ is a uniformization constant of $q$ and $\nu$ is a distribution on $S$. $\mathcal{T}$ is a countable set of nonnegative real numbers with $0 \in \mathcal{T}$.

**Stationary measures of a rate matrix.** A function $\gamma : S \to [0, \infty)$, not identically $0$, is called a **stationary measure** of $q$ if
$$
\sum_{i \in S - \{j\}} \gamma(i)\,q(i, j) = \gamma(j)\,q_j
$$
for all $j \in S$; if in addition the sum of its values is $1$, it is called a **stationary distribution** of $q$. The left side is the amount entering $j$ and the right side the amount leaving $j$, and this equation is called the **balance equation**. A function $\gamma : S \to [0, \infty)$ is said to satisfy **detailed balance** with respect to $q$ if $\gamma(i)\,q(i, j) = \gamma(j)\,q(j, i)$ for all $i, j \in S$.

The following hold. In (4)–(6), $q$ is **irreducible**.

1. (Equivalent statements) $\gamma$ is a stationary measure of $q$ if and only if it is a stationary measure of $R^{(c)}$, and then $\sum_{i \in S} \gamma(i)\,\Pi_t(i, j) = \gamma(j)$ for all $t \ge 0$ and $j$. For a distribution $\pi$ on $S$ the following three are equivalent.
   - (i) $\pi$ is a stationary distribution of $q$, that is, $\sum_{i \in S} \pi(i)\,q(i, j) = 0$ for all $j$.
   - (ii) $\pi R^{(c)} = \pi$.
   - (iii) $\pi\Pi_t = \pi$ for all $t \ge 0$.
2. (The chain started from a stationary distribution) If $\pi$ is a stationary distribution of $q$, then $P^q_\pi(X_t = j) = \pi(j)$ for all $t \in \mathcal{T}$. If $s \in \mathcal{T}$ and $\mathcal{T}'$ and $\Phi(x)(t) = x(s + t)$ are as in (2) of the entry on continuous-time Markov chains and their paths, then $P^q_\pi(\Phi^{-1}(B)) = P^q_\pi(B)$ for all $B \in \mathcal{C}_{\mathcal{T}',S}$.
3. (Detailed balance) If $\gamma : S \to [0, \infty)$, not identically $0$, satisfies detailed balance with respect to $q$, then $\gamma$ is a stationary measure of $q$, and $\gamma(i)\,\Pi_t(i, j) = \gamma(j)\,\Pi_t(j, i)$ for all $t \ge 0$ and $i, j \in S$.
4. (Types of recurrence)
   - (i) Whether $R^{(c)}$ is a recurrent chain does not depend on the choice of the uniformization constant $c$, and it is the same as whether $\widehat{q}$ is a recurrent chain. If so, $q$ is called **recurrent**, and otherwise **transient**.
   - (ii) $q$ has at most one stationary distribution; if there is one, all its values are positive and $q$ is recurrent. A recurrent $q$ is called **positive recurrent** if it has a stationary distribution and **null recurrent** if it has none. This is the same as $R^{(c)}$ being a positive or null recurrent chain.
   - (iii) If $\gamma$ is a stationary measure of $q$ and $s = \sum_{j \in S} \gamma(j) < \infty$, then $\frac{1}{s}\gamma$ is the stationary distribution; if $s = \infty$, then $q$ has no stationary distribution.
5. (Convergence) If $q$ has a stationary distribution $\pi$, then
   $$
   \lim_{t \to \infty} \sum_{j \in S} |(\nu\Pi_t)(j) - \pi(j)| = 0,
   $$
   and in particular $\lim_{t \to \infty} \Pi_t(i, j) = \pi(j)$ for all $i, j \in S$. If there is no stationary distribution, then $\lim_{t \to \infty} (\nu\Pi_t)(j) = 0$ for all $j \in S$. There is no condition on periods.
6. (Frequencies counted at equal intervals) Let $h > 0$ and $nh \in \mathcal{T}$ for all $n \in \mathbb{Z}_{\ge 0}$. If $q$ has a stationary distribution $\pi$, then almost surely with respect to $P^q_\nu$, for all $j \in S$,
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \frac{1}{n}\,\bigl|\{k : 0 \le k < n, \\
   &\qquad X_{kh} = j\}\bigr| = \pi(j).
   \end{aligned}
   $$
   If there is no stationary distribution, this limit is $0$ for all $j$.
:::

## 직관

방마다 사람이 $\gamma(i)$만큼 있고 방 $i$의 사람은 비율 $q(i, j)$로 방 $j$로 옮긴다고 합시다. 단위 시간에 방 $j$로 들어오는 양은 $\sum_{i \ne j} \gamma(i)\,q(i, j)$이고 나가는 양은 $\gamma(j)\,q_j$입니다. 두 양이 방마다 같으면 사람은 계속 움직여도 방마다의 인원은 변하지 않습니다. 이산시간에서 한 걸음 옮긴 뒤의 분포가 그대로라고 한 것을, 연속시간에서는 순간의 드나듦이 맞먹는다고 말합니다.

연속시간의 물음은 포아송 시계를 빌리면 모두 이산시간의 물음이 됩니다. 종이 울릴 때마다 $R^{(c)}$로 한 걸음 가는 연쇄에서, 한 걸음이 $\pi$를 바꾸지 않으면 몇 걸음을 가도 바뀌지 않으므로 종이 몇 번 울렸는지 몰라도 분포는 $\pi$입니다. 수렴도 그렇습니다. 시간이 오래 지나면 종이 많이 울렸을 것이고, 많은 걸음 뒤의 분포는 $\pi$에 가깝습니다.

이산시간의 수렴 정리에는 주기가 $1$이라는 조건이 있었습니다. 두 상태를 번갈아 오가는 연쇄는 짝수 시각인지 홀수 시각인지를 끝까지 기억하기 때문입니다. 연속시간에서는 이 조건이 사라집니다. 뛰는 순간이 우연히 정해지므로, 시각 $t$까지 짝수 번 뛰었는지 홀수 번 뛰었는지가 점점 반반에 가까워집니다. 식으로는 종을 조금 더 자주 울리게 해서 제자리걸음이 언제나 가능하게 만들면 $R^{(c)}$의 주기가 $1$이 됩니다.

되돌아오는지는 어디를 들르는지에만 달려 있고 얼마나 머무는지에는 달려 있지 않습니다. 그래서 $c$를 바꾸거나 뜀의 연쇄만 보아도 답이 같습니다. 정상분포가 있는지는 다릅니다. 상태에 얼마나 머무는지가 여기에는 영향을 줍니다.

## 증명

:::idea
균형 방정식에 $\gamma(j)(1 - q_j/c)$를 더하면 $\gamma R^{(c)} = \gamma$가 된다. 되돌아옴이 $c$와 무관하다는 것은 "$R^{(c)}h \le h$인 $0$ 이상의 $h$가 상수뿐이다"라는 판정에 $c$가 나타나지 않기 때문이다.
:::

:::hint
(4)의 (i)에서 $(R^{(c)}h)(i) \le h(i)$를 $\sum_{j \ne i} q(i, j)h(j) \le q_ih(i)$로 고쳐 쓴다.
:::

:::hint
(5)에서는 모든 $q_i$보다 큰 균등화 상수를 고른다. $\nu\Pi_t - \pi$를 $\nu R^{(c)}_n - \pi$의 포아송 평균으로 쓴다.
:::

:::proof
$R = R^{(c)}$로 쓰고, $\psi_a$는 [[poisson-distribution|포아송분포]]이다. $\Pi_t$는 $c$에 관계없으므로 필요하면 $c$를 다시 고른다.

**(1)** $\gamma : S \to [0, \infty)$에 대하여
$$
\begin{aligned}
&\sum_{i \in S} \gamma(i)\,R(i, j) \\
&= \frac{1}{c}\sum_{i \ne j} \gamma(i)\,q(i, j) + \gamma(j)\Bigl(1 - \frac{q_j}{c}\Bigr)
\end{aligned}
$$
이고 $\gamma(j)(1 - q_j/c)$는 실수이므로, 이 값이 $\gamma(j)$인 것은 정확히 균형 방정식이 성립할 때이다. 이때 [[stationary-distribution|정상분포와 정상측도]]의 (1)의 (i)에 의해 모든 $n$에서 $\gamma R_n = \gamma$이고, 합의 차례를 바꾸면([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)) $\sum_i \gamma(i)\Pi_t(i, j) = \sum_n \psi_{ct}(n)\gamma(j) = \gamma(j)$이다.

분포 $\pi$에서는 $\sum_i \pi(i)|q(i, j)| \le 2c$이므로 균형 방정식은 (i)의 뒤쪽 식과 같다. 따라서 (i)과 (ii)는 동치이고 (ii)이면 (iii)이다. (iii)이면 $t$에서의 값이 $(\pi\Pi_t)(j)$인 함수가 상수이므로, [[kolmogorov-equations|콜모고로프 방정식]]의 (2)에서 $t = 0$으로 두면 $0 = \sum_k \pi(k)q(k, j)$이다.

**(2)** 첫 문장은 [[continuous-time-markov-chain|연속시간 마르코프 연쇄와 그 경로]]의 (1)과 (1)의 (iii)이다. 같은 항목의 (2)를 $A = \{X_s = i\}$에 쓰고 $i$에 대해 더하면 $P^q_\pi(\Phi^{-1}(B)) = \sum_i \pi(i)\,P^q_i(B)$이다. 이 값은 $P^q_\pi(B)$이다. $P^q_\pi$의 정의의 곱이 $\pi(u(0))$과 $P^q_{u(0)}$의 곱의 곱이기 때문이다([[path-space-over-countable-times|가산 시각의 경로 공간과 그 확률]]의 (2)).

**(3)** 상세 균형의 등식을 $j$가 아닌 $i$에 대해 더하면 $\sum_{i \ne j} \gamma(i)q(i, j) = \gamma(j)\sum_{i \ne j} q(j, i) = \gamma(j)q_j$이다. 또 $R$에 대해서도 $\gamma(i)R(i, j) = \gamma(j)R(j, i)$이고, $n$에 대한 귀납법으로
$$
\begin{aligned}
&\gamma(i)R_{n+1}(i, j) \\
&= \sum_k \gamma(i)R_n(i, k)R(k, j) \\
&= \sum_k R_n(k, i)\,\gamma(k)R(k, j) \\
&= \sum_k R_n(k, i)R(j, k)\,\gamma(j) \\
&= \gamma(j)R_{n+1}(j, i)
\end{aligned}
$$
이다. $\psi_{ct}(n)$을 곱해 더한다.

**(4)** $q$가 기약이므로 $R$은 기약이다([[uniformized-transition-semigroup|비율행렬과 전이 반군]]의 (4)). (i) $h : S \to [0, \infty)$에 대하여 $[0, \infty]$에서
$$
\begin{aligned}
&(Rh)(i) = \frac{1}{c}\sum_{j \ne i} q(i, j)\,h(j) \\
&\quad + \Bigl(1 - \frac{q_i}{c}\Bigr)h(i)
\end{aligned}
$$
이므로, $(Rh)(i) \le h(i)$인 것은 정확히 $\sum_{j \ne i} q(i, j)h(j) \le q_ih(i)$일 때이다. 이 조건에는 $c$가 없다. [[recurrence-by-a-lyapunov-function|함수 하나로 하는 되돌아옴의 판정]]의 (4)에 의해 $R$이 되돌아오는 연쇄인 것은 정확히 모든 $i$에서 이 조건을 만족하는 $h$가 상수함수뿐일 때이다. $S$의 원소가 둘 이상이면 기약이므로 모든 $q_i > 0$이고, 이 조건은 $(\widehat{q}h)(i) \le h(i)$와 같다. $k \ne l$일 때 $\widehat{q}(k, l) > 0$인 것은 정확히 $q(k, l) > 0$일 때이므로 $\widehat{q}$도 기약이고, 같은 판정을 쓸 수 있다. $S$의 원소가 하나이면 $R$과 $\widehat{q}$는 같은 전이함수이다.

(ii), (iii)은 (1)에 의해 $q$의 정상측도와 정상분포가 $R$의 것과 같으므로 [[positive-recurrence-theorem|양으로 되돌아오는 연쇄와 정상분포]]의 (2)와 (3)이다.

**(5)** $c$를 모든 $q_i$보다 크게 고른다. 균등화 상수에 $1$을 더하면 된다. 그러면 모든 $i$에서 $R(i, i) = 1 - \frac{q_i}{c} > 0$이므로 $R$은 주기가 $1$인 기약 연쇄이다([[period-of-a-state|상태의 주기]]의 (3)의 (ii)). $\pi$가 있을 때 $a_n = \sum_j |(\nu R_n)(j) - \pi(j)|$로 두면 $0 \le a_n \le 2$이고, [[convergence-to-the-stationary-distribution|정상분포로의 수렴]]의 (1)에 의해 $a_n$은 $0$으로 수렴한다. $(\nu\Pi_t)(j) - \pi(j) = \sum_n \psi_{ct}(n)\bigl((\nu R_n)(j) - \pi(j)\bigr)$이므로, 자연수 $M$이 무엇이든
$$
\begin{aligned}
&\sum_{j \in S} |(\nu\Pi_t)(j) - \pi(j)| \\
&\le \sum_{n=0}^{\infty} \psi_{ct}(n)\,a_n \\
&\le 2\sum_{n=0}^{M-1} \psi_{ct}(n) + \sup_{n \ge M} a_n
\end{aligned}
$$
이다. $a = ct > 0$이면 $\exp(a) \ge \frac{a^{n+1}}{(n+1)!}$이므로([[exponential-power-series|지수함수의 멱급수]]의 (3)) $\psi_a(n) \le \frac{n+1}{a}$이고, $n$을 정하면 $\psi_{ct}(n)$은 $t$가 커질 때 $0$으로 수렴한다. $\varepsilon > 0$에 대하여 먼저 뒤의 항이 $\varepsilon$ 이하인 $M$을 잡고 $t$를 키우면 전체가 $2\varepsilon$ 이하가 된다. 정상분포가 없으면 $a_n = (\nu R_n)(j)$로 두고 같은 항목의 (2)를 써서 똑같이 한다.

**(6)** [[continuous-time-markov-chain|연속시간 마르코프 연쇄와 그 경로]]의 (3)에 의해 $(X_{nh})_{n \ge 0}$은 전이함수가 $\Pi_h$인 마르코프 연쇄이고, $\Pi_h$의 값은 모두 양수이므로 기약이다. $\pi$가 있으면 (1)에 의해 $\pi$는 $\Pi_h$의 정상분포이므로 [[long-run-frequencies-of-a-chain|연쇄의 장기 평균]]의 (1)과 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (7)에서 결론이 나온다. $q$의 정상분포가 없으면 (5)에 의해 모든 $i$, $j$에서 $\Pi_{nh}(i, j)$가 $n$이 커질 때 $0$으로 수렴한다. $\Pi_h$의 정상분포 $\pi'$이 있다면 $\pi'\Pi_{nh} = \pi'$인데 (5)에서 $\nu = \pi'$으로 두면 왼쪽의 값이 모두 $0$으로 수렴하므로 $\pi' = 0$이 되어 모순이다. 따라서 $\Pi_h$의 정상분포도 없고, 같은 항목의 (1)에 의해 극한은 $0$이다.
:::

## 예시와 반례

:::example[전등의 정상분포]
$q(0, 1) = 1$, $q(1, 0) = 3$이면 균형 방정식은 $\pi(0) \cdot 1 = \pi(1) \cdot 3$이고 합이 $1$이므로 $\pi = (\tfrac{3}{4}, \tfrac{1}{4})$입니다. 앞에서 구한 $\Pi_t(0, 1) = \tfrac{1}{4}(1 - e^{-4t})$의 극한과 같습니다. 한 시간마다 전등을 들여다보면 거의 확실히 그 가운데 $\tfrac{1}{4}$이 켜져 있습니다.
:::

:::example[번갈아 뛰는데도 수렴한다]
$S = \{0, 1\}$에서 $q(0, 1) = q(1, 0) = 1$이면 뜀의 연쇄는 두 상태를 번갈아 들르므로 주기가 $2$이고 $n$단계 전이확률은 수렴하지 않습니다. 연속시간에서는 $\Pi_t(0, 0) = \tfrac{1}{2}(1 + e^{-2t})$이고 $\tfrac{1}{2}$로 수렴합니다. 이것은 비율 $1$인 포아송 과정이 시각 $t$까지 짝수 번 울릴 확률입니다.
:::

:::counterexample[뜀의 연쇄의 정상분포와 다르다]
위의 첫 전등에서 뜀의 연쇄 $\widehat{q}$는 $0$과 $1$을 번갈아 들르므로 정상분포가 $(\tfrac{1}{2}, \tfrac{1}{2})$입니다. 들른 횟수는 같지만 $0$에는 평균 $1$, $1$에는 평균 $\tfrac{1}{3}$만큼 머무르므로 시간의 몫은 $3 : 1$입니다. $q$의 정상분포를 구할 때 뜀의 전이함수만 쓰면 틀립니다.
:::

:::counterexample[뜀의 연쇄는 양으로, 비율행렬은 영으로]
되돌아오는지는 $q$와 $\widehat{q}$에서 같지만, 양으로 되돌아오는지는 다를 수 있습니다. 떠나는 비율은 위로 유계이기만 하면 $0$에 얼마든지 가까워도 되기 때문입니다. $S = \mathbb{Z}_{\ge 0}$에서 $\widehat{q}(0, 1) = 1$이고 $n \ge 1$에서 $\widehat{q}(n, n+1) = \tfrac{1}{3}$, $\widehat{q}(n, n-1) = \tfrac{2}{3}$, $q_n = 2^{-n}$이라 합시다. $\gamma(0) = \tfrac{1}{3}$, $n \ge 1$에서 $\gamma(n) = 2^{-n}$은 $\widehat{q}$에 대하여 상세 균형을 이루고 합이 유한합니다. 그런데 $\gamma(n)/q_n$은 $q$에 대하여 상세 균형을 이루고 $n \ge 1$에서 값이 $1$이므로 합이 무한합니다. (4)의 (iii)에 의해 $q$의 정상분포는 없고 $q$는 영으로 되돌아옵니다. 멀리 있는 상태를 찾는 일은 드물지만, 한번 가면 그만큼 오래 머뭅니다.
:::

## 확인 질문

:::check[상태의 집합이 유한하고 $q$가 기약이면 정상분포가 있는가?]
있습니다. $R^{(c)}$가 유한한 상태의 기약 연쇄이므로 양으로 되돌아오고([[positive-recurrence-theorem|양으로 되돌아오는 연쇄와 정상분포]]의 (5)), 그 정상분포가 $q$의 정상분포입니다.
:::

:::check[$q$에 양수 $a$를 곱해 $aq$로 바꾸면 정상분포는 달라지는가?]
달라지지 않습니다. 균형 방정식의 양쪽에 $a$가 곱해질 뿐입니다. 시간이 $a$배 빨리 흐르는 것과 같아서, 수렴이 빨라질 수는 있어도 도착하는 곳은 같습니다.
:::
