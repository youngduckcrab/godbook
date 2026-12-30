---
title: 기약 연쇄의 되돌아옴
title_en: Recurrence of Irreducible Chains
aliases: [되돌아오는 연쇄, 되돌아오지 않는 연쇄, 재귀적 연쇄, 일시적 연쇄, 기약 연쇄의 이분법, recurrent chain, transient chain, recurrence dichotomy for irreducible chains]
kind: theorem
field: probability
msc: ["60J10"]
level: undergrad
summary: "모든 상태가 서로 오가는 연쇄는 둘 가운데 하나이다. 어디서 출발하든 거의 확실히 모든 상태를 무한히 자주 찾거나, 어디서 출발하든 거의 확실히 유한집합마다 언젠가 영영 떠난다. 상태 하나만 보고 어느 쪽인지 알 수 있고, 유한집합 하나로 언제나 돌아오는지로도 판정할 수 있다."
requires: [communicating-classes, number-of-visits-to-a-state, recurrent-and-transient-states, strong-markov-property, markov-chain-on-countable-states, events-with-determined-probability, sum-of-nonnegative-terms-over-a-set, mathematical-induction, weighted-network, recurrent-network, examples-of-countable-markov-chains]
proof: full
sources:
  - ref: moshayedi-lectures-on-probability-theory
    loc: "5장 3절, Corollary 3.9 (p.135–136)"
    checked: original
    note: "출처는 기약 연쇄에서 모든 상태가 되돌아오고 어느 x 에서 출발하든 거의 확실히 모든 y 를 무한히 자주 찾거나, 모든 상태가 되돌아오지 않고 거의 확실히 모든 y 를 유한 번 찾는다는 것, 상태가 유한 개이면 앞의 경우만 일어난다는 것을 증명한다. (1)의 (i)과 (ii), (2), (3)의 (i), (5)의 (i)에 해당한다."
  - ref: berglund-processus-aleatoires
    loc: "2.3절, Proposition 2.3.7 (p.41)"
    checked: original
    note: "출처는 i 와 j 가 같은 되돌아오는 류에 들면 서로에게 닿을 확률이 모두 1 이라는 것을, j 에서 i 로 갈 수 있는 가장 짧은 단계의 수 n_0 을 잡아 증명한다. (1)의 (iii)에 해당한다. 되돌아오는지가 류마다 같다는 것은 그 앞 문단에서 증명 없이 적는다."
  - ref: afp-markov-chains-and-martingales
    loc: "Markov_Models/Classifying_Markov_Chain_States.thy:736 (recurrent_acc)"
    checked: original
    note: "보조정리는 x 가 되돌아오고 x 에서 y 로 갈 수 있으면 y 에서 x 에 닿을 확률과 무한히 자주 찾을 확률이 1 이고 y 도 되돌아온다는 것이다. (1)과 (2)의 한 상태에 대한 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
전이함수 $p$, $p_n$, $P_\nu$, $P_i$, $X_n$은 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 것이고, 첫 도달 시각 $T_D$, $T_j$는 [[strong-markov-property|강한 마르코프 성질]], $F(i, j)$, $G(i, j)$와 되돌아오는 상태는 [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]], 방문 횟수 $V_j$는 [[number-of-visits-to-a-state|상태를 방문하는 횟수]], 기약과 $i \to j$는 [[communicating-classes|서로 오가는 상태의 류]]의 것이다. 거의 확실히는 [[events-with-determined-probability|확률이 정해지는 사건]]의 것이다. 아래에서 $S$는 공집합이 아닌 가산집합, $p$는 $S$ 위의 **기약인** 전이함수, $\nu$는 $S$ 위의 분포이다.

다음이 성립한다.

1. (하나로 모두를 안다) 다음 다섯은 서로 동치이다.
   - (i) 되돌아오는 상태가 있다.
   - (ii) 모든 상태가 되돌아온다.
   - (iii) 모든 $i, j \in S$에서 $F(i, j) = 1$이다.
   - (iv) $G(i, j) = \infty$인 $i, j \in S$가 있다.
   - (v) 모든 $i, j \in S$에서 $G(i, j) = \infty$이다.

   이 다섯이 성립하는 기약 연쇄를 **되돌아오는 연쇄**(recurrent chain), 성립하지 않는 기약 연쇄를 **되돌아오지 않는 연쇄**(transient chain)라 한다.
2. (되돌아오는 연쇄) $p$가 되돌아오는 연쇄이면 $P_\nu$에 대하여 거의 확실히 모든 $j \in S$에서 $V_j = \infty$이다. 곧 어디서 출발하든 모든 상태를 무한히 자주 찾는다. 특히 공집합이 아닌 모든 $D \subseteq S$에서 $P_\nu(T_D < \infty) = 1$이다.
3. (되돌아오지 않는 연쇄) $p$가 되돌아오지 않는 연쇄라 하자.
   - (i) $P_\nu$에 대하여 거의 확실히 모든 $j \in S$에서 $V_j < \infty$이고, 모든 유한집합 $D \subseteq S$에 대하여 $N$이 있어 $n \ge N$이면 $X_n \notin D$이다.
   - (ii) 모든 $i, j \in S$에서 $G(i, j) < \infty$이고 $\lim_{n \to \infty} p_n(i, j) = 0$이다.
4. (유한집합 하나로 하는 판정) $D$가 $S$의 공집합이 아닌 유한 부분집합이라 하자. $p$가 되돌아오는 연쇄인 것은 정확히 모든 $a \in D$에서 $P_a(T_D < \infty) = 1$일 때이다.
5. (보기)
   - (i) $S$가 유한집합이면 $p$는 되돌아오는 연쇄이다.
   - (ii) $(V, c)$가 $V$가 가산집합인 연결 [[weighted-network|회로망]]이고 $p$가 그 위의 걷기의 전이함수이면, $p$가 되돌아오는 연쇄인 것은 정확히 $(V, c)$가 [[recurrent-network|되돌아오는 회로망]]일 때이다.
:::

:::english
The transition function $p$, $p_n$, $P_\nu$, $P_i$ and $X_n$ are as in the entry on Markov chains on countably many states, the first hitting times $T_D$, $T_j$ as in the entry on the strong Markov property, $F(i, j)$, $G(i, j)$ and recurrent states as in the entry on recurrent and transient states, the number of visits $V_j$ as in the entry on the number of visits to a state, and irreducibility and $i \to j$ as in the entry on communicating classes. Almost surely is as in the entry on events with determined probability. Below, $S$ is a nonempty countable set, $p$ is an **irreducible** transition function on $S$, and $\nu$ is a distribution on $S$.

The following hold.

1. (One state decides for all) The following five conditions are equivalent.
   - (i) There is a recurrent state.
   - (ii) All states are recurrent.
   - (iii) $F(i, j) = 1$ for all $i, j \in S$.
   - (iv) $G(i, j) = \infty$ for some $i, j \in S$.
   - (v) $G(i, j) = \infty$ for all $i, j \in S$.

   An irreducible chain satisfying these conditions is called a **recurrent chain**, and one that does not is called a **transient chain**.
2. (Recurrent chains) If $p$ is a recurrent chain, then with respect to $P_\nu$ almost surely $V_j = \infty$ for all $j \in S$; that is, wherever it starts, the chain visits every state infinitely often. In particular $P_\nu(T_D < \infty) = 1$ for every nonempty $D \subseteq S$.
3. (Transient chains) Let $p$ be a transient chain.
   - (i) With respect to $P_\nu$, almost surely $V_j < \infty$ for all $j \in S$, and for every finite set $D \subseteq S$ there is an $N$ such that $X_n \notin D$ for $n \ge N$.
   - (ii) $G(i, j) < \infty$ and $\lim_{n \to \infty} p_n(i, j) = 0$ for all $i, j \in S$.
4. (Criterion by one finite set) Let $D$ be a nonempty finite subset of $S$. Then $p$ is a recurrent chain if and only if $P_a(T_D < \infty) = 1$ for all $a \in D$.
5. (Examples)
   - (i) If $S$ is finite, $p$ is a recurrent chain.
   - (ii) If $(V, c)$ is a connected network with $V$ countable and $p$ is the transition function of the walk on it, then $p$ is a recurrent chain if and only if $(V, c)$ is a recurrent network.
:::

## 직관

모든 상태가 서로 오가는 연쇄에서는 한 상태의 운명이 모든 상태의 운명입니다. 한 상태로 끝없이 돌아온다면, 돌아올 때마다 다른 상태 $j$에 들를 기회가 새로 생깁니다. 그 기회마다 성공할 확률이 같은 양수이므로 언젠가는 $j$에 들르고, 끝없이 많은 기회에서 끝없이 들릅니다. 반대로 한 상태를 유한 번만 찾는 연쇄는 모든 상태를 유한 번만 찾습니다. 유한집합을 하나 그려 두면 연쇄는 언젠가 그 밖으로 나가 다시 들어오지 않습니다. 상태가 무한히 많을 때 "멀리 떠난다"는 말의 뜻이 이것입니다.

(4)는 판정을 쉽게 해 줍니다. 상태 하나로 돌아온다는 것을 보이기는 어려워도, 유한한 몇 개의 상태 가운데 어디로든 돌아온다는 것은 보이기 쉬울 때가 많습니다. 유한집합으로 끝없이 돌아온다면 그 가운데 적어도 한 상태를 끝없이 찾아야 하므로, 되돌아오지 않는 연쇄일 수 없습니다.

## 증명

:::idea
한 상태에서 모든 상태로 옮기는 일은 앞 항목들이 한다. (4)는 유한집합으로 돌아오는 일을 강한 마르코프 성질로 되풀이해 그 집합을 무한히 자주 찾는다는 것을 보이고, (3)과 견준다.
:::

:::hint
(4)에서 $T_D^{(r)}$이 유한할 때 멈춘 자리는 $D$의 원소이다. 멈춘 자리로 나누어 $P_a(T_D^{(r+1)} < \infty)$를 셈한다.
:::

:::proof
[[communicating-classes|서로 오가는 상태의 류]]의 번호를 "류의 (n)", [[recurrent-and-transient-states|되돌아오는 상태와 그 판정]]의 번호를 "판정의 (n)", [[number-of-visits-to-a-state|상태를 방문하는 횟수]]의 번호를 "방문의 (n)", [[strong-markov-property|강한 마르코프 성질]]의 번호를 "멈춤의 (n)"으로 인용한다.

**(1)** (i)이면 (iii): $k$가 되돌아오는 상태이면 모든 $i$에서 $k \to i$이므로 류의 (3)에 의해 모든 $i$가 되돌아오는 상태이다. $i \to j$이므로 다시 류의 (3)에 의해 $F(i, j) = 1$이다. (iii)이면 (ii): $i = j$로 둔다. (iii)이면 (v): $i = j$일 때 판정의 (3)의 (ii)에 의해 $G(j, j) = \infty$이고, $i \ne j$이면 $G(i, j) = F(i, j)\,G(j, j) = \infty$이다. (v)이면 (iv)는 분명하다. (iv)이면 (i): $G(j, j) \ge G(i, j) = \infty$이므로 판정의 (4)에 의해 $j$는 되돌아오는 상태이다. (ii)이면 (i)은 $S$가 공집합이 아니라는 것이다.

**(2)** 모든 $j$가 되돌아오는 상태이므로 방문의 (4)에 의해 거의 확실히 모든 $j$에서 $V_j$는 $0$이거나 $\infty$이다. 또 [[markov-chain-on-countable-states|가산 상태의 마르코프 연쇄]]의 (5)의 (i)에 의해 모든 자연수 $k$에서 $P_\nu(T_j = k) = \sum_{i \in S} \nu(i)\,P_i(T_j = k)$이다. $k$에 걸쳐 더하고 $0$ 이상인 항의 합의 차례를 바꾸면([[sum-of-nonnegative-terms-over-a-set|집합 위의 0 이상인 항의 합]]의 (9)) (1)의 (iii)에 의해 $P_\nu(T_j < \infty) = \sum_{i \in S} \nu(i)\,F(i, j) = 1$이다. 방문의 (1)의 급수 표현의 족에서 $r = 1$인 것을 쓰면 [[events-with-determined-probability|확률이 정해지는 사건]]의 (4)의 (ii)에 의해 거의 확실히 모든 $j$에서 $V_j \ge 1$이다. 두 가지를 합치면 앞의 결론이 나온다. $d \in D$이면 $T_D \le T_d$이므로 뒤의 결론이 나온다.

**(3)** 모든 상태가 되돌아오지 않는 상태이다. (i)은 방문의 (4)와 (5), (ii)는 판정의 (5)이다.

**(4)** 되돌아오는 연쇄이면 (2)에서 나온다. 거꾸로 모든 $a \in D$에서 $P_a(T_D < \infty) = 1$이라 하고 $a \in D$를 하나 잡자. $T_D^{(r)}$이 유한하면 멈춘 자리는 $D$의 원소이고, $T_D^{(r+1)} < \infty$인 것은 $T_D^{(r)} < \infty$이고 그 뒤의 경로에서 $T_D < \infty$인 것이다. 멈춤의 (3)의 (iii)을 $\tau = T_D^{(r)}$, $A = \Omega$, $E = \{T_D < \infty\}$로 쓰면
$$
\begin{aligned}
&P_a(T_D^{(r+1)} < \infty) \\
&\ = \sum_{b \in D} P_a(T_D^{(r)} < \infty, X_{T_D^{(r)}} = b) \\
&\qquad\quad \cdot P_b(T_D < \infty) \\
&\ = P_a(T_D^{(r)} < \infty)
\end{aligned}
$$
이다. 귀납법으로 모든 $r$에서 이 확률은 $1$이다. 멈춤의 (2)의 (iii)의 급수 표현의 족이 있으므로 거의 확실히 모든 $T_D^{(r)}$이 유한하고, 이때 $X_n \in D$인 $n$은 무한히 많다. $p$가 되돌아오지 않는 연쇄이면 (3)의 (i)에 의해 거의 확실히 그런 $n$은 유한 개이다. 두 조건이 함께 참인 경로는 없으므로 $p$는 되돌아오는 연쇄이다.

**(5)** (i)은 류의 (5)의 (i)이다. (ii)는 류의 (6)의 (ii)에 의해 $p$가 기약이라는 것과 판정의 (7)의 (i)이다.
:::

## 예시와 반례

:::example[성공의 이어짐의 판정]
[[examples-of-countable-markov-chains|가산 상태의 연쇄의 예]]의 (4)에서 모든 $n$에 대해 $0 < a_n < 1$이면 연쇄는 기약입니다. $n$에서 $0$으로 바로 갈 수 있고, $0$에서 $n$까지 올라갈 수 있기 때문입니다. $P_0(T_0 > n) = a_0 \cdots a_{n-1}$이므로 $F(0, 0) = 1 - q$이고, 그 항목의 (4)의 (ii)에 의해 이 연쇄는 $\sum_{n=0}^{\infty} (1 - a_n) = \infty$일 때 되돌아오는 연쇄, 합이 유한할 때 되돌아오지 않는 연쇄입니다. 상태 $0$ 하나만 보고 모든 상태를 알았습니다.
:::

:::example[기록이 끝없이 깨진다]
위의 연쇄가 되돌아오는 연쇄이면 (2)에 의해 거의 확실히 모든 $n$을 무한히 자주 찾습니다. 성공할 확률이 매번 $\tfrac{1}{2}$인 놀이를 끝없이 하면, 백 번 이어서 성공하는 일도 거의 확실히 무한히 자주 일어납니다. 다음에 그 일이 일어날 때까지 얼마나 걸리는지는 이 정리가 말해 주지 않습니다.
:::

:::counterexample[무한집합으로는 판정할 수 없다]
(4)에서 $D$가 유한집합이라는 가정을 빼면 결론이 깨질 수 있습니다. $D = S$이면 어떤 연쇄에서도 $T_D = 1$이므로 $P_a(T_D < \infty) = 1$입니다. 그런데 위의 성공의 이어짐에서 $a_n = 1 - \tfrac{1}{(n+2)^2}$이면 되돌아오지 않는 연쇄입니다.
:::

:::counterexample[기약이 아닌 연쇄]
$p$가 기약이 아니면 (1)의 동치가 깨질 수 있습니다. $S = \{0, 1\}$이고 $p(0, 0) = p(0, 1) = \tfrac{1}{2}$, $p(1, 1) = 1$이면 $1$은 되돌아오는 상태이지만 $0$은 아닙니다. 또 두 상태가 모두 움직이지 않는 연쇄에서는 두 상태가 모두 되돌아오지만 $F(0, 1) = 0$입니다.
:::

## 확인 질문

:::check[되돌아오는 연쇄에서 $\lim_{n \to \infty} p_n(i, j)$는 $0$이 될 수 없는가?]
될 수 있습니다. (3)의 (ii)의 역은 성립하지 않습니다. 정수 위에서 양쪽으로 $\tfrac{1}{2}$씩 가는 걷기에서 $p_n(0, 0)$은 $0$으로 수렴하지만 그 합은 무한합니다. 되돌아오는 연쇄라는 것은 $p_n(i, j)$의 합이 무한하다는 뜻이지, 항이 $0$에서 떨어져 있다는 뜻이 아닙니다.
:::

:::check[되돌아오지 않는 기약 연쇄에서 $F(i, j) = 1$인 $i$, $j$가 있을 수 있는가?]
있을 수 있습니다. (1)의 (iii)은 모든 $i$, $j$에 대한 조건입니다. 정수 위에서 오른쪽으로 $\tfrac{2}{3}$, 왼쪽으로 $\tfrac{1}{3}$의 확률로 가는 걷기는 오른쪽으로 떠나 버리지만, $0$에서 출발해 $1$에 닿을 확률은 $1$입니다. 다만 $F(i, i) = 1$인 $i$는 없습니다.
:::
