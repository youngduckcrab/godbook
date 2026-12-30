---
title: 정상분포로의 수렴
title_en: Convergence to the Stationary Distribution
aliases: [마르코프 연쇄의 수렴 정리, 가산 상태의 극한 정리, 되블린 결합, 두 연쇄의 결합, n단계 전이확률의 극한, convergence theorem for Markov chains, limit theorem for countable chains, Doeblin coupling, limit of transition probabilities]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: "주기가 1 이고 정상분포가 있는 기약 연쇄는 어디서 출발하든 시각 n 의 분포가 정상분포로 수렴한다. 정상분포가 없으면 상태마다 거기에 있을 확률이 0 으로 간다. 어느 쪽이든 n단계 전이확률의 극한은 돌아오는 시간의 평균의 역수이고, 주기가 있으면 그 주기에 맞추어 읽어야 한다."
requires: [positive-recurrence-theorem, period-of-a-state, stationary-distribution, recurrence-of-irreducible-chains, recurrent-and-transient-states, communicating-classes, strong-markov-property, markov-chain-on-countable-states, events-with-determined-probability, sum-of-nonnegative-terms-over-a-set, extended-nonnegative-reals, discrete-probability-space, recurrence-of-integer-walks, limit-theorem-for-regular-chains, fixed-vector-of-an-ergodic-chain, ergodic-and-regular-chains, terms-of-convergent-series-tend-to-zero, limit-of-sum-and-product, squeeze-lemma, mathematical-induction]
proof: full
sources:
  - ref: berglund-processus-aleatoires
    loc: "2.5절 Convergence vers la distribution stationnaire, Théorème 2.5.1 (p.45–46)"
    checked: original
    note: "출처는 기약이고 주기 1 이며 양으로 되돌아오는 연쇄에서 모든 처음 분포와 j 에 대해 P^ν{X_n = j} → π_j 를, 서로 독립인 두 연쇄를 나란히 놓고 처음 만나는 시각으로 어림해 증명한다. (1)의 증명은 같은 결합이고 (나)의 어림이 출처의 (2.5.6)이다. (1)은 결론을 모든 상태에 걸친 차의 합으로 적는다."
  - ref: afp-markov-chains-and-martingales
    loc: "Classifying_Markov_Chain_States.thy:2020 (stationary_distribution_imp_limit), 2296 (stationary_distribution_imp_p_limit)"
    checked: original
    note: "형식 증명의 원본이다. 앞의 것은 주기 1 인 닫힌 류의 정상분포와 n단계 전이확률의 차의 합이 0 으로 간다는 것, 뒤의 것은 상태마다의 수렴이다. (1)에 해당한다. 형식 증명을 옮기지 않았다."
  - ref: lorig-applied-probability-and-stochastic-processes
    loc: "4.2절, Theorem 4.2.8 (p.55–56); 4.4절, Example 4.4.4 (pp.59–60)"
    checked: original
    note: "출처는 되돌아오는 상태 j 가 null 인 것은 정확히 p_n(j, j) → 0 일 때이고 이때 모든 i 에서 p_n(i, j) → 0 이라는 것을 적고 증명하지 않는다. (2)와 (5)의 (i)이 이 내용을 담는다. 이 항목의 증명은 마지막으로 j 에 있던 시각으로 나누는 것과 (1)의 결합을 함께 쓴다. 예시 '막힌 걷기'의 연쇄와 정상분포는 Example 4.4.4 의 것이다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/08-Stationary-Distributions.Rmd:644–755 (Limiting distributions)"
    checked: original
    note: "출처는 유한 연쇄에서 극한 분포가 있으면 정상분포라는 것을 보이고, 두 상태를 번갈아 가는 연쇄로 주기 때문에 극한이 없는 경우를 보인 뒤 수렴 정리를 증명 없이 적는다. '번갈아 가는 두 상태'가 그 예이다. 반례 '극한이 출발점에 따라 달라지는 연쇄'는 움직이지 않는 두 상태로 극한이 출발점에 달리는 것을 보인 출처의 둘째 예와 같은 발상이고, 예시 '상태가 둘인 연쇄의 수렴'은 정리 뒤의 두 상태 연쇄의 예와 같은 대상이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $p_n$, 분포, $P_\nu$, $X_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], $F(i, j)$와 평균 귀환 시각 $m_j$는 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]], 기약은 [[communicating-classes|서로 오가는 상태의 류]], 정상분포는 [[stationary-distribution|정상분포와 정상측도]], 양으로 되돌아오는 연쇄는 [[positive-recurrence-theorem|양으로 되돌아오는 연쇄와 정상분포]], 주기와 연쇄의 주기는 [[period-of-a-state|상태의 주기]]의 것이다. $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 전이함수, $\nu$는 $S$ 위의 분포이다. $m_j = \infty$이면 $\frac{1}{m_j} = 0$으로 읽는다. (1)–(4)에서 $p$는 **기약**이다.

다음이 성립한다.

1. (정상분포로 수렴한다) $p$의 주기가 $1$이고 정상분포 $\pi$가 있으면
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \sum_{j \in S} |P_\nu(X_n = j) - \pi(j)| \\
   &\quad = 0
   \end{aligned}
   $$
   이다. 특히 모든 $j \in S$에서 $\lim_{n \to \infty} P_\nu(X_n = j) = \pi(j)$이다.
2. (정상분포가 없으면 흩어진다) $p$의 정상분포가 없으면, 주기가 무엇이든 모든 $j \in S$에서 $\lim_{n \to \infty} P_\nu(X_n = j) = 0$이다.
3. (하나로 쓰기) $p$의 주기가 $1$이면 모든 $j \in S$에서
   $$
   \lim_{n \to \infty} P_\nu(X_n = j) = \frac{1}{m_j}
   $$
   이다. 특히 모든 $i, j \in S$에서 $\lim_{n \to \infty} p_n(i, j) = \frac{1}{m_j}$이다.
4. (주기가 있을 때) $p$의 주기가 $d$이고 $D_0, \dots, D_{d-1}$이 [[period-of-a-state|상태의 주기]]의 (4)의 조각이라 하자. $i \in D_r$, $j \in D_s$이고 $t$가 $0 \le t < d$, $d \mid t - (s - r)$인 정수이면
   $$
   \lim_{m \to \infty} p_{md+t}(i, j) = \frac{d}{m_j}
   $$
   이고, $d \nmid n - (s - r)$인 $n$에서는 $p_n(i, j) = 0$이다. 따라서 $d \ge 2$이고 $p$가 양으로 되돌아오는 연쇄이면 어떤 $i$, $j$에서도 $p_n(i, j)$는 수렴하지 않는다.
5. (기약이 아닐 때) $p$가 기약이라고 하지 않는다. $j \in S$라 하자.
   - (i) $m_j = \infty$이면 모든 $i \in S$에서 $\lim_{n \to \infty} p_n(i, j) = 0$이다.
   - (ii) $m_j < \infty$이고 $j$의 주기가 $1$이면 모든 $i \in S$에서 $\lim_{n \to \infty} p_n(i, j) = \dfrac{F(i, j)}{m_j}$이다.
6. (상태가 유한 개일 때) $S = \{1, \dots, N\}$이고 $p$가 [[ergodic-and-regular-chains|정칙 연쇄]]의 전이행렬 $P$에서 나온 것이면, (1)의 $\pi$는 [[limit-theorem-for-regular-chains|정칙 연쇄의 극한 정리]]의 (4)의 $w$이고, (1)의 상태마다의 수렴은 그 항목의 (7)이다.
:::

:::english
The transition function $p$, $p_n$, distributions, $P_\nu$ and $X_n$ are as in the entry on Markov chains on countably many states, $F(i, j)$ and the mean recurrence time $m_j$ as in the entry on recurrent and transient states, irreducibility as in the entry on communicating classes, stationary distributions as in the entry on stationary distributions and stationary measures, positive recurrent chains as in the entry on positive recurrence and stationary distributions, and periods as in the entry on the period of a state. $S$ is a nonempty countable set, $p$ is a transition function on $S$ and $\nu$ is a distribution on $S$. If $m_j = \infty$, we read $\frac{1}{m_j} = 0$. In (1)–(4), $p$ is **irreducible**.

The following hold.

1. (Convergence to the stationary distribution) If $p$ has period $1$ and a stationary distribution $\pi$, then
   $$
   \begin{aligned}
   &\lim_{n \to \infty} \sum_{j \in S} |P_\nu(X_n = j) - \pi(j)| \\
   &\quad = 0 .
   \end{aligned}
   $$
   In particular $\lim_{n \to \infty} P_\nu(X_n = j) = \pi(j)$ for all $j \in S$.
2. (Without a stationary distribution the mass spreads out) If $p$ has no stationary distribution, then, whatever its period, $\lim_{n \to \infty} P_\nu(X_n = j) = 0$ for all $j \in S$.
3. (In one formula) If $p$ has period $1$, then
   $$
   \lim_{n \to \infty} P_\nu(X_n = j) = \frac{1}{m_j}
   $$
   for all $j \in S$. In particular $\lim_{n \to \infty} p_n(i, j) = \frac{1}{m_j}$ for all $i, j \in S$.
4. (With a period) Let $p$ have period $d$ and let $D_0, \dots, D_{d-1}$ be the pieces in (4) of the entry on the period of a state. If $i \in D_r$, $j \in D_s$ and $t$ is an integer with $0 \le t < d$ and $d \mid t - (s - r)$, then
   $$
   \lim_{m \to \infty} p_{md+t}(i, j) = \frac{d}{m_j} ,
   $$
   and $p_n(i, j) = 0$ for $n$ with $d \nmid n - (s - r)$. Hence if $d \ge 2$ and $p$ is a positive recurrent chain, $p_n(i, j)$ does not converge for any $i$, $j$.
5. (Without irreducibility) Here $p$ is not assumed irreducible. Let $j \in S$.
   - (i) If $m_j = \infty$, then $\lim_{n \to \infty} p_n(i, j) = 0$ for all $i \in S$.
   - (ii) If $m_j < \infty$ and $j$ has period $1$, then $\lim_{n \to \infty} p_n(i, j) = \dfrac{F(i, j)}{m_j}$ for all $i \in S$.
6. (Finitely many states) If $S = \{1, \dots, N\}$ and $p$ comes from the transition matrix $P$ of a regular chain, then the $\pi$ of (1) is the $w$ of (4) of the limit theorem for regular chains, and the convergence at each state in (1) is (7) of that entry.
:::

## 직관

같은 규칙으로 움직이는 두 연쇄를 나란히 놓고 봅시다. 하나는 아무 데서나 출발하고, 다른 하나는 정상분포에서 출발합니다. 둘은 서로 상관없이 움직이다가 언젠가 같은 순간에 같은 상태에서 만납니다. 만난 뒤로는 두 연쇄의 앞날이 확률로는 똑같습니다. 그러니 이미 만났을 만큼 오래 기다리면 첫째 연쇄의 분포는 둘째 연쇄의 분포와 거의 같고, 둘째의 분포는 언제나 $\pi$입니다. 만나기까지 걸리는 시간을 어림하면 수렴이 얼마나 빠른지도 어림할 수 있습니다.

주기가 $1$이라는 가정은 두 연쇄가 만날 수 있게 하는 데 쓰입니다. 정수 위를 한 칸씩 움직이는 걷기 둘이 이웃한 자리에서 출발하면, 하나가 짝수 자리에 있을 때 다른 하나는 늘 홀수 자리에 있어 영영 만나지 못합니다.

정상분포가 없는 연쇄에서는 가라앉을 곳이 없습니다. 상태 $j$에 있을 확률이 자꾸 크게 돌아온다고 해 봅시다. $j$를 떠나면 오래 돌아오지 않는 일이 잦으므로(돌아오는 시간의 평균이 무한합니다), 지난 얼마 동안 $j$에 있다가 떠나 아직 밖에 있을 확률들까지 모두 더하면 $1$을 넘어 버립니다. 그래서 확률은 상태마다 $0$으로 갑니다. 전체의 합은 늘 $1$이므로, 확률은 사라지는 것이 아니라 점점 더 많은 상태로 얇게 퍼집니다.

## 증명

:::idea
(1)은 독립인 두 연쇄의 짝이 $S \times S$ 위의 기약인 연쇄라는 것과, 만난 뒤에는 두 성분의 분포가 같다는 것에서 나온다. (2)는 짝의 연쇄가 되돌아오지 않으면 $\sum_n p_n(i, j)^2$이 유한하다는 것을, 되돌아오면 시각을 몇 칸 옮겨도 $p_n(i, j)$가 거의 같다는 것을 쓴다. (3)–(5)는 (1)과 (2)를 모으고 첫 귀환 등식으로 출발점을 옮긴다.
:::

:::hint
두 성분이 처음 만난 시각과 자리로 나누면, 시각 $n$까지 만나고 첫째 성분이 $j$에 있을 확률과 둘째 성분이 $j$에 있을 확률이 같다.
:::

:::hint
(2)에서 $n$보다 앞의 $N$개의 시각 가운데 마지막으로 $j$에 있던 시각으로 나눈다. 그 확률은 $p_{n-t}(i, j)\,P_j(T_j > t)$이다.
:::

:::hint
주기가 $d$이면 $p_d$를 조각 하나로 제한한 연쇄에서 $j$의 평균 귀환 시각은 $\frac{m_j}{d}$이다.
:::

:::proof
[[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "연쇄의 (n)", [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 번호를 "판정의 (n)", [[period-of-a-state|상태의 주기]]의 번호를 "주기의 (n)", [[positive-recurrence-theorem|양으로 되돌아오는 연쇄와 정상분포]]의 번호를 "정상의 (n)", [[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 번호를 "합의 (n)"으로 인용한다. $\nu p_n$은 $j$에서의 값이 $P_\nu(X_n = j)$인 분포이다.

**(가) 짝의 연쇄.** $S \times S$ 위에서 $q\bigl((i, k), (j, l)\bigr) = p(i, j)\,p(k, l)$로 정한다. 합의 (9)에 의해 $q$는 전이함수이고, $q$의 $n$단계 전이확률은 귀납법으로
$$
\begin{aligned}
&q_{n+1}\bigl((i, k), (j, l)\bigr) \\
&\ = \sum_{(a, b)} p_n(i, a)\,p_n(k, b)\,p(a, j)\,p(b, l) \\
&\ = p_{n+1}(i, j)\,p_{n+1}(k, l)
\end{aligned}
$$
이다. $\nu$, $\nu'$이 $S$ 위의 분포일 때 $(i, k)$에서의 값이 $\nu(i)\,\nu'(k)$인 분포를 처음 분포로 하는 $q$의 연쇄의 확률을 $Q$, 시각 $n$의 두 성분을 $Y_n$, $Z_n$이라 하자. 연쇄의 (3)의 (i)과 합의 (9)에 의해 $Q(Y_n = j) = (\nu p_n)(j)$이고 $Q(Z_n = j) = (\nu' p_n)(j)$이다.

**(나) 만난 뒤에는 같다.** $\Delta = \{(a, a) : a \in S\}$이고 $T = T_\Delta$는 $q$의 연쇄가 $\Delta$에 처음 닿는 시각이라 하자. 그러면 모든 $n \ge 0$에서
$$
\begin{aligned}
&\sum_{j \in S} |(\nu p_n)(j) - (\nu' p_n)(j)| \\
&\quad \le 2\,Q(T > n)
\end{aligned}
$$
이다. 증명한다. $1 \le t \le n$이고 $a \in S$이면 $\{T = t, Y_t = Z_t = a\}$는 $\{0, \dots, t\}$으로 정해지고 시각 $t$의 상태가 $(a, a)$인 집합이다. 연쇄의 (4)의 (i)과 (가)에 의해
$$
\begin{aligned}
&Q(T = t, Y_t = a, Y_n = j) \\
&\ = Q(T = t, Y_t = a)\,p_{n-t}(a, j) \\
&\ = Q(T = t, Y_t = a, Z_n = j)
\end{aligned}
$$
이다. $a$와 $1 \le t \le n$에 걸쳐 더하면 $Q(T \le n, Y_n = j) = Q(T \le n, Z_n = j)$이다. 따라서
$$
\begin{aligned}
&(\nu p_n)(j) - (\nu' p_n)(j) \\
&\ = Q(T > n, Y_n = j) \\
&\quad - Q(T > n, Z_n = j)
\end{aligned}
$$
이고, 절댓값은 두 확률의 합 이하이다. $j$에 걸쳐 더하면 결론이 나온다.

**(다) 잊어버린다.** $p$가 주기 $1$인 기약 연쇄이면 $q$는 기약이다. 주기의 (3)의 (iii)에 의해 $n$이 충분히 크면 $p_n(i, j)$와 $p_n(k, l)$이 모두 양수이기 때문이다. 이에 더해 $q$가 되돌아오는 연쇄이면, [[recurrence-of-irreducible-chains|기약 연쇄의 되돌아옴]]의 (2)에 의해 $Q(T < \infty) = 1$이다. $\{T > n\}$은 $n$이 커질 때 줄어드는 유한 시각의 사건이고 그 교집합이 $\{T = \infty\}$이므로, [[events-with-determined-probability|확률이 정해지는 사건]]의 (3)의 (ii)에 의해 $Q(T > n)$은 $0$으로 수렴한다. 따라서 (나)에 의해 모든 분포 $\nu$, $\nu'$에서
$$
\begin{aligned}
&\lim_{n \to \infty} \sum_{j \in S} |(\nu p_n)(j) - (\nu' p_n)(j)| \\
&\quad = 0
\end{aligned}
$$
이다.

**(1)** $(i, k)$에서의 값이 $\pi(i)\,\pi(k)$인 분포는 합의 (9)에 의해 $q$의 정상분포이다. $q$는 기약이므로 정상의 (2)에 의해 되돌아오는 연쇄이다. (다)를 $\nu' = \pi$로 쓴다. $\pi p_n = \pi$이다. 항 하나는 합 이하이므로 뒤의 문장도 나온다.

**(라) 주기 $1$이고 정상분포가 없으면 $p_n(i, j)$는 $0$으로 수렴한다.** (다)에 의해 $q$는 기약이다. $q$가 되돌아오지 않는 연쇄이면 판정의 (5)에 의해 $\sum_{n=0}^{\infty} p_n(i, j)^2 = \sum_{n=0}^{\infty} q_n\bigl((i, i), (j, j)\bigr) < \infty$이므로 [[terms-of-convergent-series-tend-to-zero|항이 0으로 수렴하고]] $p_n(i, j)$도 그러하다.

$q$가 되돌아오는 연쇄라 하고 $\varepsilon > 0$이라 하자. 정상의 (1)에 의해 $m_j = \sum_{t=0}^{\infty} P_j(T_j > t) = \infty$이므로 $\sum_{t=0}^{N-1} P_j(T_j > t) \ge \frac{2}{\varepsilon}$인 자연수 $N$이 있다. $n \ge N$이라 하고 $0 \le t \le N - 1$에 대하여
$$
\begin{aligned}
&A_t = \{X_{n-t} = j \text{이고} \\
&\quad n - t < l \le n \text{이면 } X_l \ne j\}
\end{aligned}
$$
라 하자. $A_t$는 시각 $n$까지 마지막으로 $j$에 있던 시각이 $n - t$라는 사건이므로 이들은 쌍마다 서로소이고, 연쇄의 (4)의 (i)에 의해 $P_i(A_t) = p_{n-t}(i, j)\,P_j(T_j > t)$이다. 따라서
$$
\sum_{t=0}^{N-1} p_{n-t}(i, j)\,P_j(T_j > t) \le 1
$$
이고, 모든 $0 \le t \le N - 1$에서 $p_{n-t}(i, j) > \frac{\varepsilon}{2}$일 수는 없다. 한편 $(\delta_i p_t) p_m = \delta_i p_{t+m}$이므로 (다)를 $\nu = \delta_i p_t$, $\nu' = \delta_i$로 쓰면, 유한 개의 $t = 0, \dots, N - 1$ 모두에 대하여 자연수 $M$이 있어 $m \ge M$이면 $|p_{m+t}(i, j) - p_m(i, j)| \le \frac{\varepsilon}{2}$이다. $n \ge M + N$이라 하고 $p_{n-t}(i, j) \le \frac{\varepsilon}{2}$인 $t$를 잡으면 $n - t \ge M$이므로 $p_n(i, j) \le p_{n-t}(i, j) + \frac{\varepsilon}{2} \le \varepsilon$이다.

**(마) 분포로 섞기.** $\mu$가 $S$ 위의 분포이고, $n \ge 0$마다 $c_n : S \to [0, 1]$이며 $\mu(i) > 0$인 모든 $i$에서 $c_n(i)$가 실수 $c$로 수렴하면, $\sum_{i \in S} \mu(i)\,c_n(i)$는 $c$로 수렴한다. $\varepsilon > 0$이면 $\sum_{i \in S - F} \mu(i) \le \varepsilon$인 유한집합 $F$가 있고($\mu(i) = 0$인 $i$는 뺀다), $|c_n(i) - c| \le 1$이므로 차는 $\sum_{i \in F} \mu(i)\,|c_n(i) - c| + \varepsilon$ 이하이다. $F$가 유한집합이므로 $n$이 크면 이것은 $2\varepsilon$ 이하이다.

**(바) 조각으로 제한한 연쇄.** $p$의 주기가 $d$이고 $j \in D_s$라 하자. 주기의 (4)의 (ii)의 $D_s$ 위의 주기 $1$인 기약 연쇄를 $q^{(s)}$, 그 연쇄에서 $j$의 평균 귀환 시각을 $m'_j$이라 하면 $m_j = d\,m'_j$이다. 증명한다. $f_n$을 $p$에 대한 $f_n(j, j)$, $f'_n$을 $q^{(s)}$에 대한 것이라 하자. $f_n \le p_n(j, j)$이므로 $d \nmid n$이면 $f_n = 0$이다. 판정의 (2)를 두 연쇄에 쓰면 자연수 $n$마다
$$
\begin{aligned}
p_{nd}(j, j) &= \sum_{k=1}^{n} f_{kd}\,p_{(n-k)d}(j, j) \\
&= \sum_{k=1}^{n} f'_k\,p_{(n-k)d}(j, j)
\end{aligned}
$$
이다. $k = n$인 항은 $f_{nd}$와 $f'_n$이므로 귀납법으로 모든 $n$에서 $f'_n = f_{nd}$이다. 따라서 $j$가 두 연쇄에서 되돌아오는지는 같고, 되돌아오면 판정의 (6)의 (ii)에 의해 $m_j = \sum_{n=1}^{\infty} nd\,f_{nd} = d\,m'_j$이며, 되돌아오지 않으면 둘 다 $\infty$이다.

**(4)** $d \nmid n - (s - r)$이면 $p_n(i, j) = 0$이라는 것은 주기의 (4)의 (i)이다. $q^{(s)}$에 정상분포가 있으면 (1)과 정상의 (2)에 의해, 없으면 (라)와 정상의 (1)에 의해, 모든 $a \in D_s$에서
$$
\lim_{m \to \infty} p_{md}(a, j) = \frac{1}{m'_j} = \frac{d}{m_j}
$$
이다. $i \in D_r$이고 $d \mid t - (s - r)$이면 $p_t(i, a) > 0$인 $a$는 모두 $D_s$에 든다. $p_{md+t}(i, j) = \sum_{a \in D_s} p_t(i, a)\,p_{md}(a, j)$에 (마)를 쓰면 결론이 나온다. $d \ge 2$이고 $m_j < \infty$이면 $p_n(i, j)$는 $0$인 $n$이 끝없이 많고 $\frac{d}{m_j} > 0$에 수렴하는 부분도 있으므로 수렴하지 않는다.

**(2), (3)** $p$의 주기를 $d$라 하자. 정상분포가 없으면 정상의 (1)에 의해 모든 $m_j$가 $\infty$이므로 (4)에 의해 유한 개의 나머지 $t$ 모두에서 $p_{md+t}(i, j)$가 $0$으로 수렴하고, 따라서 $p_n(i, j)$가 $0$으로 수렴한다. $P_\nu(X_n = j) = \sum_{i} \nu(i)\,p_n(i, j)$이므로 (마)에서 (2)가 나온다. (3)은 정상분포가 있으면 (1)과 정상의 (2), 없으면 (2)이다.

**(5)** 먼저 $c_m = p_m(j, j)$가 어떤 실수 $c$로 수렴하면 모든 $i$에서 $p_n(i, j)$가 $F(i, j)\,c$로 수렴한다는 것을 보인다. $f_k = f_k(i, j)$로 쓰면 $\sum_{k=1}^{\infty} f_k = F(i, j) \le 1$이고, 판정의 (2)에 의해 $p_n(i, j) = \sum_{k=1}^{n} f_k\,c_{n-k}$이다. $0 \le c_m \le 1$, $0 \le c \le 1$이므로 $K \le n$이면
$$
\begin{aligned}
&|p_n(i, j) - F(i, j)\,c| \\
&\ \le \sum_{k=1}^{K} f_k\,|c_{n-k} - c| \\
&\quad + \sum_{k=K+1}^{\infty} f_k
\end{aligned}
$$
이다. 뒤의 합이 $\varepsilon$ 이하가 되게 $K$를 정하고 $n$을 키우면 앞의 합도 $\varepsilon$ 이하가 된다.

이제 $j$가 되돌아오지 않는 상태이면 (i)은 판정의 (5)이다. $j$가 되돌아오는 상태이면 그 류 $C$는 닫힌 집합이고, $p$를 $C$로 제한한 전이함수는 기약이며 $p_n(j, j)$와 $m_j$, 따라서 $j$의 주기가 $p$의 것과 같다([[communicating-classes|서로 오가는 상태의 류]]의 (4)의 (ii)와 (2)의 (iii)). $m_j = \infty$이면 정상의 (1)에 의해 이 제한에는 정상분포가 없으므로 (2)에 의해 $p_n(j, j)$는 $0$으로 수렴하고, 앞의 것에서 $c = 0$으로 두어 (i)을 얻는다. $m_j < \infty$이고 주기가 $1$이면 (3)에 의해 $p_n(j, j)$는 $\frac{1}{m_j}$로 수렴하고 (ii)를 얻는다.

**(6)** 정칙 연쇄는 [[ergodic-and-regular-chains|에르고딕 연쇄]]이고, $w$는 그 하나뿐인 고정 확률벡터이다([[fixed-vector-of-an-ergodic-chain|에르고딕 연쇄의 고정 벡터]]의 (4)). [[stationary-distribution|정상분포와 정상측도]]의 (4)의 (i)에 의해 이것은 $p$의 정상분포이다. 주기의 (5)에 의해 (1)의 가정이 성립한다. $\nu$를 확률벡터 $v$로 보면 $P_\nu(X_n = j) = (vP^n)_j$이다.
:::

## 예시와 반례

:::example[상태가 둘인 연쇄의 수렴]
$p(0, 1) = \alpha$, $p(1, 0) = \beta$가 $0$과 $1$ 사이의 수이면 $p(0, 0) > 0$이므로 주기는 $1$이고 정상분포는 $\pi(0) = \frac{\beta}{\alpha+\beta}$입니다. $e_n = P_\nu(X_n = 0) - \pi(0)$으로 두면 $e_{n+1} = (1 - \alpha - \beta)\,e_n$이고 $|1 - \alpha - \beta| < 1$이므로 $e_n$은 $0$으로 갑니다. $\alpha = \tfrac{1}{4}$, $\beta = \tfrac{1}{2}$이면 차가 한 걸음마다 $\tfrac{1}{4}$배가 됩니다.
:::

:::example[막힌 걷기]
[[stationary-distribution|정상분포와 정상측도]]의 (5)의 (ii)에서 $a = \tfrac{1}{3}$이면 $p(0, 0) > 0$이라 주기가 $1$이고 정상분포가 $\pi(n) = \tfrac{1}{2^{n+1}}$입니다. 줄에 $100$명이 서 있는 채로 시작해도 오래 지나면 줄이 비어 있을 확률이 $\tfrac{1}{2}$에 가까워집니다. $a \ge \tfrac{1}{2}$이면 정상분포가 없으므로 줄의 길이가 $n$일 확률이 모든 $n$에서 $0$으로 갑니다. 줄이 길어질 확률이 $1$에 가까워진다는 뜻입니다.
:::

:::example[공정한 정수 걷기]
[[recurrence-of-integer-walks|정수 위의 공정한 걷기]]는 모든 정수를 무한히 자주 찾지만 정상분포가 없습니다. (2)에 의해 시각 $n$에 $0$에 있을 확률은 $0$으로 갑니다. 무한히 자주 돌아오는 것과 정해진 시각에 거기 있을 확률이 작아지는 것은 함께 일어날 수 있습니다.
:::

:::counterexample[번갈아 가는 두 상태]
$S = \{0, 1\}$에서 $p(0, 1) = p(1, 0) = 1$이면 정상분포는 $(\tfrac{1}{2}, \tfrac{1}{2})$이지만 $p_n(0, 0)$은 $1, 0, 1, 0, \dots$이라 수렴하지 않습니다. 주기가 $2$이기 때문입니다. (4)대로 짝수 시각만 보면 극한은 $\frac{2}{m_0} = 1$입니다.
:::

:::counterexample[극한이 출발점에 따라 달라지는 연쇄]
$S = \{0, 1, 2\}$에서 $0$과 $2$는 움직이지 않고, $1$에서는 $0$과 $2$로 $\tfrac{1}{2}$씩 간다고 합시다. $p_n(1, 0)$의 극한은 $F(1, 0)\,\frac{1}{m_0} = \tfrac{1}{2}$이고 $p_n(0, 0)$의 극한은 $1$입니다. 기약이 아니면 (5)의 (ii)의 $F(i, j)$만큼 출발점의 기억이 남습니다.
:::

## 확인 질문

:::check[(2)에서 상태마다 확률이 $0$으로 가면 전체의 합도 $0$으로 가는가?]
아닙니다. 모든 $n$에서 $\sum_{j \in S} P_\nu(X_n = j) = 1$입니다. 상태마다의 극한은 $0$이지만 합의 극한은 $1$입니다. 상태가 무한히 많아서 극한과 합의 차례를 바꿀 수 없는 경우입니다. 상태가 유한 개이면 차례를 바꿀 수 있으므로 (2)의 일이 일어날 수 없고, 유한 기약 연쇄에는 늘 정상분포가 있습니다.
:::

:::check[(1)의 결합에서 두 연쇄가 만난 뒤 함께 움직이게 바꾸어야 하는가?]
그럴 필요가 없습니다. 만난 뒤에도 따로 움직이게 두어도, 만난 자리 $a$에서부터 $n - t$걸음 뒤에 $j$에 있을 확률은 두 연쇄에서 모두 $p_{n-t}(a, j)$입니다. 증명에는 이 확률만 쓰였습니다.
:::
