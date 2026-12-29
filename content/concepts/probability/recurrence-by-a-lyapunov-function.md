---
title: 함수 하나로 하는 되돌아옴의 판정
title_en: Recurrence Criteria by a Single Function
aliases: [포스터의 판정, 연쇄의 랴푸노프 함수, 평균이 줄어드는 함수, Foster's criterion, Foster–Lyapunov criterion, Lyapunov function of a Markov chain, drift condition, superharmonic function]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: "기약 연쇄가 되돌아오는지를 상태마다 높이를 매기는 함수 하나로 판정한다. 유한집합 밖에서 높이의 평균이 한 걸음에 늘지 않고 낮은 상태가 유한 개뿐이면 되돌아오고, 일정한 양 이상 줄어들면 돌아오는 시간의 평균이 유한하며, 상수가 아니면서 어디서나 평균이 늘지 않는 함수가 있으면 되돌아오지 않는다."
requires: [recurrence-of-irreducible-chains, communicating-classes, number-of-visits-to-a-state, recurrent-and-transient-states, strong-markov-property, markov-chain-on-countable-states, events-with-determined-probability, sum-of-nonnegative-terms-over-a-set, extended-nonnegative-reals, recurrence-of-integer-walks, mathematical-induction]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 3절, Corollary 3.9 (p.135–136); 5장 2절, Theorem 2.10 (p.132)"
    checked: original
    note: "이 항목의 증명이 기대는 두 사실, 곧 기약 연쇄가 모든 상태를 무한히 자주 찾거나 모든 상태를 유한 번만 찾는다는 것과 강한 마르코프 성질의 출처이다. 함수로 하는 판정의 증명은 이 항목에서 시각 N 에 대한 귀납법으로 쓴 것이다."
  - ref: zitkovic-introduction-to-stochastic-processes
    loc: "source/06-Classification.Rmd:303–345 (Transience and recurrence)"
    checked: original
    note: "출처는 돌아오는 시간의 기댓값이 유한한 상태를 positive recurrent, 되돌아오지만 유한하지 않은 상태를 null recurrent 라 한다. (2)와 (3)은 앞의 것을 함수 하나로 판정하는 정리이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $(ph)(i) = \sum_{j \in S} p(i, j)\,h(j)$, $P_i$, $X_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]], 첫 도달 시각 $T_D$, $T_j$는 [[strong-markov-property|강한 마르코프 성질]], 멈춤 시각의 평균 $m_i(\tau)$, 평균 귀환 시각 $m_i = m_i(T_i)$와 양으로 되돌아온다는 것은 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]], 기약은 [[communicating-classes|서로 오가는 상태의 류]], 되돌아오는 연쇄와 되돌아오지 않는 연쇄는 [[recurrence-of-irreducible-chains|기약 연쇄의 되돌아옴]]의 것이다. $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 기약인 전이함수, $D$는 $S$의 공집합이 아닌 유한 부분집합이다. $h : S \to [0, \infty)$는 함수이고 $(ph)(i)$는 $[0, \infty]$의 원소로 읽는다. $(ph)(i)$는 $i$에서 한 걸음 옮긴 뒤의 $h$의 평균이다.

다음이 성립한다.

1. (되돌아오는 판정) 모든 실수 $c$에서 $\{i \in S : h(i) \le c\}$가 유한집합이고, 모든 $i \in S - D$에서 $(ph)(i) \le h(i)$이면 $p$는 되돌아오는 연쇄이다. $D$에서는 $ph$에 조건이 없다.
2. (유한집합으로 돌아오는 시간) 모든 $a \in D$에서 $m_a(T_D) < \infty$이면, 모든 $i, j \in S$에서 $m_i(T_j) < \infty$이다. 특히 모든 상태가 양으로 되돌아온다. $D$의 원소가 하나인 경우로서, 어떤 한 상태가 양으로 되돌아오면 모든 상태가 양으로 되돌아온다.
3. (돌아오는 시간의 평균의 판정) $\varepsilon$이 양의 실수이고, 모든 $i \in S - D$에서 $(ph)(i) \le h(i) - \varepsilon$이며, 모든 $a \in D$에서 $(ph)(a) < \infty$라 하자. 그러면
   $$
   \begin{aligned}
   m_i(T_D) &\le \frac{h(i)}{\varepsilon} \ \ (i \in S - D), \\
   m_a(T_D) &\le 1 + \frac{(ph)(a)}{\varepsilon} \ \ (a \in D)
   \end{aligned}
   $$
   이다. 따라서 (2)에 의해 모든 상태가 양으로 되돌아온다.
4. (되돌아오지 않는 판정) $p$가 되돌아오는 연쇄인 것은 정확히, 모든 $i \in S$에서 $(ph)(i) \le h(i)$인 $h : S \to [0, \infty)$가 상수함수뿐일 때이다. 곧 이런 $h$ 가운데 상수함수가 아닌 것이 하나라도 있으면 $p$는 되돌아오지 않는 연쇄이고, 되돌아오지 않는 연쇄에는 그런 $h$가 있다.
:::

:::english
The transition function $p$, $(ph)(i) = \sum_{j \in S} p(i, j)\,h(j)$, $P_i$ and $X_n$ are as in the entry on Markov chains on countably many states, the first hitting times $T_D$, $T_j$ as in the entry on the strong Markov property, the mean $m_i(\tau)$ of a stopping time, the mean recurrence time $m_i = m_i(T_i)$ and positive recurrence as in the entry on recurrent and transient states, irreducibility as in the entry on communicating classes, and recurrent and transient chains as in the entry on recurrence of irreducible chains. $S$ is a nonempty countable set, $p$ is an irreducible transition function on $S$, and $D$ is a nonempty finite subset of $S$. $h : S \to [0, \infty)$ is a function, and $(ph)(i)$ is read as an element of $[0, \infty]$. It is the mean of $h$ after one step from $i$.

The following hold.

1. (Criterion for recurrence) If $\{i \in S : h(i) \le c\}$ is finite for every real number $c$ and $(ph)(i) \le h(i)$ for all $i \in S - D$, then $p$ is a recurrent chain. Nothing is assumed about $ph$ on $D$.
2. (Time to return to a finite set) If $m_a(T_D) < \infty$ for all $a \in D$, then $m_i(T_j) < \infty$ for all $i, j \in S$. In particular all states are positive recurrent. As the case where $D$ has one element, if some state is positive recurrent, then all states are.
3. (Criterion for finite mean return times) Let $\varepsilon$ be a positive real number, $(ph)(i) \le h(i) - \varepsilon$ for all $i \in S - D$, and $(ph)(a) < \infty$ for all $a \in D$. Then
   $$
   \begin{aligned}
   m_i(T_D) &\le \frac{h(i)}{\varepsilon} \ \ (i \in S - D), \\
   m_a(T_D) &\le 1 + \frac{(ph)(a)}{\varepsilon} \ \ (a \in D).
   \end{aligned}
   $$
   Hence by (2) all states are positive recurrent.
4. (Criterion for transience) $p$ is a recurrent chain if and only if the only functions $h : S \to [0, \infty)$ with $(ph)(i) \le h(i)$ for all $i \in S$ are the constant functions. That is, if some such $h$ is not constant, then $p$ is a transient chain, and for a transient chain such an $h$ exists.
:::

## 직관

연쇄가 되돌아오는지를 정의대로 확인하려면 끝없이 많은 시각의 확률을 알아야 합니다. 이 항목은 한 걸음만 보고 판정합니다. 상태마다 높이 $h(i)$를 매기고, 한 걸음 뒤의 높이의 평균 $(ph)(i)$를 지금의 높이와 견줍니다.

유한집합 $D$ 밖에서 높이가 평균으로 늘지 않는다고 합시다. 높이가 $h(i)$인 곳에서 출발해 $D$에 닿기 전에 높이 $c$까지 올라갈 확률은 $\tfrac{h(i)}{c}$를 넘지 못합니다. 넘는다면 그때의 평균 높이가 처음보다 커지기 때문입니다. 높이가 $c$ 이하인 상태가 유한 개뿐이면, 멀리 떠나는 연쇄는 아무리 큰 $c$도 넘어야 합니다. 그럴 확률은 얼마든지 작으므로 연쇄는 $D$로 돌아옵니다.

한 걸음마다 높이가 평균으로 $\varepsilon$ 이상 줄면 더 많은 것을 압니다. 높이는 $0$ 아래로 내려갈 수 없으므로, 처음 높이가 $h(i)$일 때 $D$ 밖에서 보내는 걸음의 수는 평균으로 $\tfrac{h(i)}{\varepsilon}$를 넘지 못합니다. 창구 앞의 줄로 말하면, 한 사람을 맞는 동안 새로 오는 사람이 평균으로 한 사람보다 적으면 줄은 언젠가 비고, 빌 때까지 걸리는 시간의 평균도 유한합니다.

(4)는 반대쪽입니다. 되돌아오는 연쇄는 모든 상태를 끝없이 찾으므로, 평균으로 늘지 않는 높이는 어디서나 같아야 합니다. 높이가 다른 두 상태가 있는데도 어디서나 평균이 늘지 않는다면, 연쇄는 그 두 상태를 끝없이 오갈 수 없습니다.

$h$를 연쇄의 랴푸노프 함수라 부르기도 합니다. 상미분방정식의 [[lyapunov-stability-theorem|랴푸노프의 안정 정리]]에서 해를 따라 줄어드는 함수로 평형점의 안정을 판정하던 생각을, 평균으로 줄어드는 함수로 바꾼 것입니다.

## 증명

:::idea
시각 $N$까지의 확률이나 평균을 $h$로 누르는 부등식을 $N$에 대한 귀납법으로 얻는다. 귀납 단계는 첫걸음으로 나누는 등식에 $ph \le h$를 넣는 것이다. (2)는 $D$를 찾을 때마다 $j$에 들를 확률이 어떤 양수 이상이라는 것으로 증명한다.
:::

:::hint
(1)에서 $i \notin D$에서 출발해 $D$에 닿기 전에, 시각 $N$ 안에 높이 $c$ 이상인 곳에 있을 확률을 $w_N(i)$라 하고 $c\,w_N(i) \le h(i)$를 보인다.
:::

:::hint
(2)에서 $j \in D$라 해도 된다. $T_j > n$인 시각 $n$을, $n$이 $D$의 몇 번째 방문과 다음 방문 사이에 있는지로 나눈다.
:::

:::proof
[[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 번호를 "연쇄의 (n)", [[strong-markov-property|강한 마르코프 성질]]의 번호를 "멈춤의 (n)", [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 번호를 "판정의 (n)", [[recurrence-of-irreducible-chains|기약 연쇄의 되돌아옴]]의 번호를 "기약의 (n)"으로 인용한다.

**(1)** $p$가 되돌아오지 않는 연쇄라 하고 모순을 얻는다. 양의 실수 $c$와 $N \ge 0$, $i \in S$에 대하여 "$h(X_t) \ge c$이고 $0 \le s \le t$이면 $X_s \notin D$인 $0 \le t \le N$이 있다"의 $P_i$에 대한 확률을 $w_N(i)$라 하자. 모든 $i$에서
$$
c\,w_N(i) \le h(i)
$$
임을 $N$에 대한 귀납법으로 보인다. $i \in D$이면 $w_N(i) = 0$이다. $i \notin D$이고 $h(i) \ge c$이면 $c\,w_N(i) \le c \le h(i)$이다. $i \notin D$이고 $h(i) < c$이면 $w_0(i) = 0$이고, $N$에서 성립할 때 연쇄의 (4)의 (v)를 $m = 1$로 써서
$$
\begin{aligned}
c\,w_{N+1}(i) &= \sum_{k \in S} p(i, k)\,c\,w_N(k) \\
&\le (ph)(i) \le h(i)
\end{aligned}
$$
이다.

$i \notin D$라 하자. 기약의 (3)의 (i)에 의해 $P_i$에 대하여 거의 확실히 연쇄는 유한집합 $\{k : h(k) \le c\}$를 언젠가 떠난다. 그러므로 $T_D = \infty$인 경로에서는 거의 확실히 $h(X_t) > c$인 $t$가 있고, $X_0 = i \notin D$이므로 그때까지 $D$에 들지 않는다. 앞의 사건은 $N$에 대하여 증가하므로 [[events-with-determined-probability|확률이 정해지는 사건]]의 (3)의 (ii)에 의해
$$
P_i(T_D = \infty) \le \lim_{N \to \infty} w_N(i) \le \frac{h(i)}{c}
$$
이다. $c$는 아무 양의 실수이므로 $P_i(T_D = \infty) = 0$이다. 이것이 모든 $i \notin D$에서 성립하므로 판정의 (1)의 (ii)에 의해 $a \in D$에서도 $P_a(T_D < \infty) = \sum_{k \in S} p(a, k) = 1$이다. 기약의 (4)에 의해 $p$는 되돌아오는 연쇄이고, 이것은 가정과 모순이다.

**(2)** 먼저 모든 $i \in S$에서 $m_i(T_D) < \infty$임을 보인다. $i \in D$이면 가정이다. $i \notin D$이면 $D$의 한 원소에서 $i$로 가는, 걸음마다 전이확률이 양수인 경로를 잡고 $D$에 드는 마지막 시각 뒤만 남긴다. 그러면 $v(0) \in D$, $v(\ell) = i$이고 $1 \le t \le \ell$이면 $v(t) \notin D$이며 전이확률의 곱 $\alpha$가 양수인 $v : \{0, \dots, \ell\} \to S$를 얻는다. $a = v(0)$이라 하면 연쇄의 (4)의 (i)에 의해 모든 $n \ge 0$에서 $P_a(T_D > \ell + n) \ge \alpha\,P_i(T_D > n)$이고, $n$에 걸쳐 더하면 $\alpha\,m_i(T_D) \le m_a(T_D) < \infty$이다.

$j \in S$를 정하고 $D' = D \cup \{j\}$라 하자. $T_{D'} \le T_D$이므로 모든 $i$에서 $m_i(T_{D'}) \le m_i(T_D) < \infty$이다. 따라서 $D$를 $D'$으로 바꾸어 $j \in D$라 해도 된다. $K$를 $m_a(T_D)$($a \in D$) 가운데 가장 큰 수라 하고, $\tau_0 = 0$, $r \ge 1$이면 $\tau_r = T_D^{(r)}$로 쓰자. 판정의 (6)의 (i)에 의해 모든 $i$에서 $P_i(T_D < \infty) = 1$이므로, 멈춤의 (3)의 (iii)에 의해 $P_i(\tau_{r+1} < \infty) = P_i(\tau_r < \infty)$이고 귀납법으로 모두 $1$이다.

**$j$에 들를 기회.** $a \in D$이면 $a$에서 $j$로 가고 걸음이 하나 이상이며 전이확률의 곱이 양수인 경로가 있다. $a \ne j$이면 기약이라는 것에서 나오고, $a = j$이면 $p(j, k) > 0$인 $k$로 한 걸음 간 뒤 $j$로 돌아온다. 그 경로가 시각 $1$ 이후에 $D$에 드는 횟수를 $r_a$, 곱을 $\delta_a$라 하면 $r_a \ge 1$이고 $P_a(T_j \le \tau_{r_a}) \ge \delta_a$이다. $D$는 유한집합이므로 $r_a$ 가운데 가장 큰 것 $L$과 $\delta_a$ 가운데 가장 작은 것 $\delta > 0$이 있고, 모든 $a \in D$에서
$$
P_a(T_j > \tau_L) \le 1 - \delta
$$
이다. $r \ge 1$에 대하여 $q_r = P_i(T_j > \tau_r, \tau_r < \infty)$로 두자. $\{T_j > \tau_r\}$은 시각 $\tau_r$까지로 정해진다. $\{\tau_r = n\}$과의 교집합이 $\{\tau_r = n\} \cap \{T_j > n\}$이기 때문이다. $T_j > \tau_{r+L}$이면 $T_j > \tau_r$이고 $\tau_r$ 뒤의 경로에서 $T_j > \tau_L$이므로, 멈춤의 (3)의 (i)을 멈춘 자리 $a \in D$마다 쓰고 더하면 $q_{r+L} \le (1 - \delta)\,q_r$이다. $q_r$은 $r$에 대하여 커지지 않고 $1$ 이하이므로
$$
\sum_{r=1}^{\infty} q_r \le L \sum_{s=0}^{\infty} (1 - \delta)^s = \frac{L}{\delta}
$$
이다.

**시각을 방문 사이로 나누기.** 모든 $\tau_r$이 유한한 경로에서 $n \ge 0$마다 $\tau_r \le n < \tau_{r+1}$인 $r \ge 0$이 하나 있다. $T_j > n$이면 $T_j > \tau_r$이므로
$$
\begin{aligned}
&m_i(T_j) = \sum_{n=0}^{\infty} P_i(T_j > n) \\
&\ \le \sum_{r=0}^{\infty} \sum_{n=0}^{\infty} P_i(T_j > \tau_r, \\
&\qquad\qquad\quad \tau_r \le n < \tau_{r+1})
\end{aligned}
$$
이다. $r = 0$인 안쪽 합은 $\sum_{n=0}^{\infty} P_i(T_D > n) = m_i(T_D)$ 이하이다. $r \ge 1$이면 $\tau_r$의 값 $k$와 멈춘 자리 $a$로 나누고 $n = k + l$로 쓴다. 연쇄의 (4)의 (i)에 의해 안쪽 합은
$$
\begin{aligned}
&\sum_{k=1}^{\infty} \sum_{a \in D} P_i(T_j > k, \tau_r = k, X_k = a) \\
&\qquad \cdot \sum_{l=0}^{\infty} P_a(T_D > l) \le K q_r
\end{aligned}
$$
이다. 따라서 $m_i(T_j) \le m_i(T_D) + \frac{K L}{\delta} < \infty$이다. $i = j$로 두면 $m_j < \infty$이고 판정의 (6)의 (ii)에 의해 $j$는 되돌아오는 상태이다.

**(3)** $M_N(i) = \sum_{n=0}^{N} P_i(T_D > n)$으로 두고, 모든 $i \in S - D$에서 $\varepsilon\,M_N(i) \le h(i)$임을 $N$에 대한 귀납법으로 보인다. $M_0(i) = 1$이고 $0 \le (ph)(i) \le h(i) - \varepsilon$이므로 $N = 0$일 때 성립한다. 판정의 (1)의 (i)에 의해 모든 $i \in S$에서
$$
M_{N+1}(i) = 1 + \sum_{k \in S - D} p(i, k)\,M_N(k)
$$
이다. $N$에서 성립하면 $\varepsilon\,M_{N+1}(i) \le \varepsilon + (ph)(i)$이고, $i \in S - D$이면 이것은 $h(i)$ 이하이다. $N$에 대한 상한을 취하면 $S - D$에서의 부등식이 나온다. $a \in D$이면 $\varepsilon\,M_{N+1}(a) \le \varepsilon + (ph)(a)$에서 둘째 부등식이 나온다. 두 경우 모두 유한하므로 (2)를 쓸 수 있다.

**(4)** $p$가 되돌아오는 연쇄이고 모든 $i$에서 $(ph)(i) \le h(i)$라 하자. $j \in S$를 정하고, $X_t = j$인 $0 \le t \le N$이 있을 $P_i$에 대한 확률을 $v_N(i)$라 하자. 모든 $i$에서 $h(j)\,v_N(i) \le h(i)$임을 귀납법으로 보인다. $i = j$이면 $v_N(j) = 1$이다. $i \ne j$이면 $v_0(i) = 0$이고
$$
\begin{aligned}
h(j)\,v_{N+1}(i) &= \sum_{k \in S} p(i, k)\,h(j)\,v_N(k) \\
&\le (ph)(i) \le h(i)
\end{aligned}
$$
이다. $i \ne j$이면 $v_N(i) = P_i(T_j \le N)$이고 이것은 $F(i, j)$로 수렴한다. 기약의 (1)의 (iii)에 의해 $F(i, j) = 1$이므로 $h(j) \le h(i)$이다. $i$와 $j$는 아무 두 상태이므로 $h$는 상수함수이다.

거꾸로 $p$가 되돌아오지 않는 연쇄라 하자. $o \in S$를 하나 잡고 $h(o) = 1$, $i \ne o$이면 $h(i) = F(i, o)$로 정한다. 판정의 (1)의 (ii)를 $D = \{o\}$로 쓰면 모든 $i$에서 $(ph)(i) = F(i, o)$이다. 이것은 $i \ne o$이면 $h(i)$이고, $i = o$이면 $F(o, o) < 1 = h(o)$이다. 따라서 어디서나 $ph \le h$이다. $h$가 상수함수이면 값은 $1$이고 $(ph)(o) = 1$인데, $(ph)(o) = F(o, o) < 1$이므로 $h$는 상수함수가 아니다.
:::

## 예시와 반례

:::example[벽에서 되튀는 걷기]
$S = \mathbb{Z}_{\ge 0}$이고 $0 < a < 1$, $b = 1 - a$라 합시다. $p(0, 1) = 1$이고 $n \ge 1$이면 $p(n, n + 1) = a$, $p(n, n - 1) = b$입니다. 이 연쇄는 기약입니다. $D = \{0\}$으로 두고 $a$의 값에 따라 함수를 고릅니다.

- $a \le \tfrac{1}{2}$이면 $h(n) = n$으로 둡니다. $n \ge 1$에서 $(ph)(n) = n + a - b \le n$이므로 (1)에 의해 되돌아옵니다.
- $a < \tfrac{1}{2}$이면 같은 함수로 $\varepsilon = b - a = 1 - 2a$를 쓸 수 있습니다. (3)에 의해 $m_0 \le 1 + \tfrac{1}{1 - 2a}$입니다. $a = \tfrac{1}{4}$이면 $m_0 \le 3$입니다.
- $a > \tfrac{1}{2}$이면 $h(n) = (b/a)^n$으로 둡니다. $n \ge 1$에서 $(ph)(n) = h(n)$이고 $(ph)(0) = \tfrac{b}{a} < 1 = h(0)$입니다. $h$는 상수함수가 아니므로 (4)에 의해 되돌아오지 않습니다.
:::

:::example[두 사람씩 떠나는 줄]
$S = \mathbb{Z}_{\ge 0}$이고, $n \ge 2$에서 $n - 2$, $n$, $n + 1$로 갈 확률이 저마다 $\tfrac{1}{3}$이라 합시다. $p(0, 1) = 1$, $p(1, 0) = p(1, 2) = \tfrac{1}{2}$로 둡니다. $h(n) = n$, $D = \{0, 1\}$로 두면 $n \ge 2$에서 $(ph)(n) = n - \tfrac{1}{3}$이고 $(ph)(0) = (ph)(1) = 1$이므로, (3)에 의해 $n \ge 2$에서 $D$에 닿을 때까지의 평균은 $3n$ 이하이고 모든 상태가 양으로 되돌아옵니다. 돌아올 확률을 식으로 구하지 않고도 결론을 얻었습니다.
:::

:::counterexample[낮은 상태가 무한히 많을 때]
(1)에서 $\{h \le c\}$가 유한집합이라는 가정을 빼면 결론이 깨질 수 있습니다. 상수함수 $h = 1$은 어떤 연쇄에서도 $ph = h$를 만족하지만, 정수 위에서 오른쪽으로 갈 확률이 $\tfrac{2}{3}$, 왼쪽으로 갈 확률이 $\tfrac{1}{3}$인 걷기는 기약이면서 되돌아오지 않습니다. 멀리 떠나도 높이가 그대로이면 높이는 떠나는 것을 막지 못합니다.
:::

:::counterexample[$D$에서 $ph$가 무한할 때]
(3)에서 $D$ 위의 가정 $(ph)(a) < \infty$를 빼면 결론이 깨질 수 있습니다. $S = \mathbb{Z}_{\ge 0}$이고 $n \ge 1$이면 $p(0, n) = \tfrac{1}{n(n+1)}$, $p(n, n - 1) = 1$이라 합시다. $h(n) = n$이고 $D = \{0\}$이면 $n \ge 1$에서 $(ph)(n) = h(n) - 1$입니다. 그러나 $0$에서 $n$으로 뛰면 돌아오는 데 $n + 1$걸음이 걸리므로 $m_0 = \sum_{n=1}^{\infty} \tfrac{n+1}{n(n+1)} = \sum_{n=1}^{\infty} \tfrac{1}{n} = \infty$입니다. 돌아오기는 언제나 돌아오지만 멀리 뛰는 일이 너무 잦습니다.
:::

## 확인 질문

:::check[벽에서 되튀는 걷기에서 $a = \tfrac{1}{2}$이면 $m_0$은 유한한가?]
유한하지 않습니다. $1$에서 출발해 $0$에 닿을 때까지의 경로와 그 확률은 [[recurrence-of-integer-walks|정수 위의 걷기]]와 같습니다. 그 걷기의 $m_0$은 첫걸음과 좌우 대칭에 의해 $1 + m_1(T_0)$이고 무한하므로, 여기서도 $m_0 = 1 + m_1(T_0) = \infty$입니다. $h(n) = n$에서 $(ph)(n) = h(n)$이어서 (3)의 $\varepsilon$을 잡을 수 없는 경우입니다.
:::

:::check[(4)에서 $h$의 값이 $0$ 이상이라는 가정은 필요한가?]
필요합니다. 정수 위의 공정한 걷기에서 $h(n) = n$은 $n$마다 이웃한 두 값의 평균이 자기 자신이고 상수함수가 아니지만, 그 걷기는 되돌아옵니다. 이 함수는 아래로 끝없이 내려가므로 (4)의 함수가 아닙니다.
:::
