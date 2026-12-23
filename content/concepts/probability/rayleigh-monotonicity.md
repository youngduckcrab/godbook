---
title: 레일리의 단조성
title_en: Rayleigh's Monotonicity Law
aliases: [레일리의 단조성 법칙, 유효저항의 단조성, 단락 법칙, 절단 법칙, Rayleigh's monotonicity law, Rayleigh monotonicity, shorting law, cutting law]
kind: theorem
field: probability
msc: ["31C20", "94C05", "60J45"]
level: undergrad
summary: 회로망의 전도도를 키우거나 두 집합을 키우거나 점들을 하나로 묶으면 유효 전도도가 줄지 않고, 점과 변을 덜어 내면 늘지 않는다는 것을 디리클레 원리로 증명한다. 각각에서 등호가 성립하는 조건을 전압으로 적는다. 벗어날 확률에는 같은 단조성이 성립하지 않는다.
requires: [weighted-network, effective-conductance, escape-probability-and-effective-conductance, effective-resistance-examples, energy-on-a-network, dirichlet-principle-on-a-network, function, set-operations, injective-surjective-bijective, subset-of-finite-set, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set]
proof: full
sources:
  - ref: doyle-snell-random-walks-and-electric-networks
    loc: "1.4.1 Rayleigh's Monotonicity Law (p.51–53), Exercise 1.4.1 (p.53), Exercise 1.4.3 (p.54); 1.4.2 A probabilistic explanation of the Monotonicity Law (p.54–60), Exercise 1.4.4, 1.4.6 (p.60); 1.4.3 A Markov chain proof of the Monotonicity Law (p.61–63); 2.2.1–2.2.2 (p.74–75); 2.2.5 (p.79)"
    checked: original
    note: "출처 p.53 의 Rayleigh's Monotonicity Law 는 저항을 키우면 두 점 사이의 유효저항이 커지기만 한다는 것이고, 증명은 저항이 큰 회로의 단위 전류를 저항이 작은 회로의 단위 흐름으로 보고 Thomson's Principle 을 쓴다. 이 항목은 Dirichlet Principle 쪽으로 증명한다. p.74–75 는 몇 점을 묶으면 유효저항이 줄기만 하고(Shorting Law) 변을 끊으면 늘기만 한다(Cutting Law)고 적고, 둘이 단조성과 같은 말이라는 것을 Exercise 2.2.1(p.75)로 둔다. (1)의 부분회로망은 Cutting Law, (4)는 Shorting Law 에 해당한다. 출처는 끊은 변의 저항을 무한대로 보지만(p.52) 이 항목은 전도도 0 으로 적는다. Exercise 1.4.6(p.60)은 전압이 같은 두 점 사이의 전도도를 바꾸어도 벗어날 확률이 그대로라는 것이고, (2)의 등호 조건과 겹친다. Exercise 1.4.4(p.60)는 a 에 닿는 변의 전도도를 키우면 C_a p_esc 는 커지지만 p_esc 는 줄 수 있음을 예로 보이라는 문제이고, 반례 '벗어날 확률이 줄어드는 경우'가 그런 예이다. 출처에는 단조성의 다른 증명이 둘 더 있다. 1.4.2(p.56–60)는 r 과 s 사이에 전도도 ε 인 다리를 더했을 때 벗어날 확률의 증가를 다리를 건너는 횟수로 적고, 1.4.3(p.61–63)은 흡수 연쇄의 근본 행렬로 p_esc 의 증가가 (εc/C_a)(B_sb − B_rb)² 임을 셈한다. B_xb 는 x 에서 출발해 a 보다 b 에 먼저 닿을 확률이고 c 는 양수이므로, 이 식에서도 (2)의 등호 조건이 보인다. Exercise 1.4.3(p.54)은 점을 넷만 남겨 단조성을 휘트스톤 다리의 경우로 줄이게 하고, Exercise 1.4.1(p.53)은 유효저항이 저항 하나하나의 오목함수라는 것을 묻는다. p.79 는 전위가 같은 점들을 묶어도 달라지는 것이 없다고 적는데, (4)의 등호 조건의 한 방향이다."
  - ref: cibulka-et-al-rayleigh-monotonicity
    loc: "p.1–2, Theorem 1 (p.2)"
    checked: original
    note: "변 하나의 전도도를 키울 때 유효 전도도가 줄지 않는다는 것을 생성나무마다 변의 전도도를 곱해 모두 더한 다항식에 관한 항등식(Theorem 1)으로 증명한다. 출처의 유효 전도도는 변 e 를 뺀 나머지 그래프를 e 의 두 끝 사이에서 잰 것이다. 이 항목의 증명과 다른 길이다."
  - ref: markowsky-palacios-adding-or-removing-an-edge
    loc: "3 Networks which are nearly symmetric (p.5)"
    checked: original
    note: "출처 p.5 는 단조성에 의해 그래프에서 변 하나를 지워도 어느 두 점 사이의 유효저항이든 줄지 않는다고 적는다. (1)에서 V_1 = V 이고 전도도 하나를 0 으로 바꾼 경우이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
회로망, 연결 회로망, 고리는 [[weighted-network|회로망과 전도도]]의 것이고, 가정 (F), 전압 $u_{A,B}$, $\operatorname{Ceff}$, $\operatorname{Reff}$는 [[effective-conductance|유효 전도도와 유효저항]]의 것이다. $(V, c)$, $A$, $B$가 (F)를 만족한다고 하고 $u = u_{A,B}$로 쓴다. $\operatorname{Ceff}(A, B)$와 $\operatorname{Reff}(A, B)$는 $(V, c)$에서의 값이다.

1. (부분회로망) $V_1 \subseteq V$이고 $(V_1, c_1)$이 연결 회로망이며, 모든 $x, y \in V_1$에서 $c_1(x, y) \le c(x, y)$라 하자. $A \subseteq V_1$이고 $B_1 = B \cap V_1 \ne \emptyset$이면 $(V_1, c_1)$, $A$, $B_1$은 (F)를 만족하고, 그 유효 전도도 $\operatorname{Ceff}_1(A, B_1)$과 유효저항 $\operatorname{Reff}_1(A, B_1)$에 대하여
   $$
   \begin{aligned}
   \operatorname{Ceff}_1(A, B_1) &\le \operatorname{Ceff}(A, B), \\
   \operatorname{Reff}_1(A, B_1) &\ge \operatorname{Reff}(A, B)
   \end{aligned}
   $$
   이다.
2. (전도도 키우기) $(V, \tilde{c})$가 회로망이고 모든 $x, y \in V$에서 $c(x, y) \le \tilde{c}(x, y)$라 하자. 그러면 $(V, \tilde{c})$는 연결 회로망이고 $(V, \tilde{c})$, $A$, $B$는 (F)를 만족하며, 그 유효 전도도 $\widetilde{\operatorname{Ceff}}(A, B)$에 대하여
   $$
   \operatorname{Ceff}(A, B) \le \widetilde{\operatorname{Ceff}}(A, B)
   $$
   이다. 등호가 성립하는 것은 정확히 $u(x) \ne u(y)$인 모든 $x, y \in V$에서 $\tilde{c}(x, y) = c(x, y)$일 때이다. 유효저항으로 적으면 부등호의 방향이 반대이다.
3. (두 집합 키우기) $A \subseteq A' \subseteq V$, $B \subseteq B' \subseteq V$이고 $A' \cap B' = \emptyset$이면 $(V, c)$, $A'$, $B'$은 (F)를 만족하고
   $$
   \operatorname{Ceff}(A, B) \le \operatorname{Ceff}(A', B')
   $$
   이다. 곧 $\operatorname{Reff}(A, B) \ge \operatorname{Reff}(A', B')$이다. 등호가 성립하는 것은 정확히 $u$가 $A'$에서 $1$이고 $B'$에서 $0$일 때이다.
4. (단락) $V$가 유한집합이고 $W$가 집합이며 $\pi : V \to W$가 전사이고 $\pi(A) \cap \pi(B) = \emptyset$이라 하자. $s, t \in W$에 대하여 $\pi(x) = s$, $\pi(y) = t$인 $(x, y) \in V \times V$ 전체에서 더한 $c(x, y)$의 합을 $c^\pi(s, t)$라 하자. 그러면 $(W, c^\pi)$는 연결 회로망이고 $(W, c^\pi)$, $\pi(A)$, $\pi(B)$는 (F)를 만족하며, 그 유효 전도도 $\operatorname{Ceff}^\pi(\pi(A), \pi(B))$에 대하여
   $$
   \operatorname{Ceff}(A, B) \le \operatorname{Ceff}^\pi(\pi(A), \pi(B))
   $$
   이다. 등호가 성립하는 것은 정확히 $\pi(x) = \pi(y)$인 모든 $x, y \in V$에서 $u(x) = u(y)$일 때이다. $(W, c^\pi)$를 $\pi$로 점들을 묶은 회로망, 또는 **단락**(short)한 회로망이라 한다.
:::

:::english
Networks, connected networks and loops are as in the entry on networks and conductances; assumption (F), the voltage $u_{A,B}$, $\operatorname{Ceff}$ and $\operatorname{Reff}$ are as in the entry on effective conductance. Let $(V, c)$, $A$, $B$ satisfy (F) and write $u = u_{A,B}$. The numbers $\operatorname{Ceff}(A, B)$ and $\operatorname{Reff}(A, B)$ are those in $(V, c)$.

1. (Subnetworks) Let $V_1 \subseteq V$, let $(V_1, c_1)$ be a connected network, and suppose $c_1(x, y) \le c(x, y)$ for all $x, y \in V_1$. If $A \subseteq V_1$ and $B_1 = B \cap V_1 \ne \emptyset$, then $(V_1, c_1)$, $A$, $B_1$ satisfy (F), and their effective conductance $\operatorname{Ceff}_1(A, B_1)$ and effective resistance $\operatorname{Reff}_1(A, B_1)$ satisfy
   $$
   \begin{aligned}
   \operatorname{Ceff}_1(A, B_1) &\le \operatorname{Ceff}(A, B), \\
   \operatorname{Reff}_1(A, B_1) &\ge \operatorname{Reff}(A, B).
   \end{aligned}
   $$
2. (Increasing conductances) Let $(V, \tilde{c})$ be a network with $c(x, y) \le \tilde{c}(x, y)$ for all $x, y \in V$. Then $(V, \tilde{c})$ is connected, $(V, \tilde{c})$, $A$, $B$ satisfy (F), and their effective conductance $\widetilde{\operatorname{Ceff}}(A, B)$ satisfies
   $$
   \operatorname{Ceff}(A, B) \le \widetilde{\operatorname{Ceff}}(A, B).
   $$
   Equality holds exactly when $\tilde{c}(x, y) = c(x, y)$ for all $x, y \in V$ with $u(x) \ne u(y)$. For effective resistances the inequality is reversed.
3. (Enlarging the two sets) If $A \subseteq A' \subseteq V$, $B \subseteq B' \subseteq V$ and $A' \cap B' = \emptyset$, then $(V, c)$, $A'$, $B'$ satisfy (F) and
   $$
   \operatorname{Ceff}(A, B) \le \operatorname{Ceff}(A', B'),
   $$
   that is, $\operatorname{Reff}(A, B) \ge \operatorname{Reff}(A', B')$. Equality holds exactly when $u$ is $1$ on $A'$ and $0$ on $B'$.
4. (Shorting) Let $V$ be finite, let $W$ be a set, and let $\pi : V \to W$ be surjective with $\pi(A) \cap \pi(B) = \emptyset$. For $s, t \in W$ let $c^\pi(s, t)$ be the sum of $c(x, y)$ over all $(x, y) \in V \times V$ with $\pi(x) = s$ and $\pi(y) = t$. Then $(W, c^\pi)$ is a connected network, $(W, c^\pi)$, $\pi(A)$, $\pi(B)$ satisfy (F), and their effective conductance $\operatorname{Ceff}^\pi(\pi(A), \pi(B))$ satisfies
   $$
   \operatorname{Ceff}(A, B) \le \operatorname{Ceff}^\pi(\pi(A), \pi(B)).
   $$
   Equality holds exactly when $u(x) = u(y)$ for all $x, y \in V$ with $\pi(x) = \pi(y)$. The network $(W, c^\pi)$ is said to be obtained by joining points along $\pi$, or by **shorting**.
:::

## 직관

길을 하나 더 내면 $A$에서 $B$로 가기가 어려워질 수 있을까요? 걷는 사람을 떠올리면 답이 바로 나오지 않습니다. 새 길은 $B$ 쪽으로도 이어지지만 되돌아가는 데도 쓰이기 때문입니다. 유효 전도도로 물으면 답은 "줄지 않는다"입니다.

까닭은 유효 전도도가 에너지의 최솟값이라는 데 있습니다. 전도도를 키우면 같은 함수의 에너지가 변마다 커지거나 그대로이므로, 가장 작은 값도 줄지 않습니다. 두 집합을 키우는 것과 점들을 묶는 것은 견줄 함수의 범위를 좁히는 일입니다. 더 많은 점에서 값을 묶어 두거나, 묶은 점들에서 값이 같아야 하기 때문입니다. 적은 수의 함수 가운데서 고른 최솟값은 더 작아질 수 없습니다.

쓸 때는 셈하기 쉬운 회로망으로 바꾸어 견줍니다. 점과 변을 덜어 내면 유효저항의 위쪽 어림을, 점들을 묶으면 아래쪽 어림을 얻습니다. (1)과 (3)은 $V$가 무한집합이어도 성립하므로, $B$를 점점 먼 점들의 집합으로 바꾸어 가며 견줄 때도 쓸 수 있습니다.

등호의 조건은 전류로 읽을 수 있습니다. 전압이 같은 두 점 사이에는 전류가 흐르지 않으므로 거기에 전도도를 더하거나 그 두 점을 묶어도 달라지는 것이 없습니다. 거꾸로 전압이 다른 두 점 사이의 전도도를 키우면 유효 전도도는 반드시 커집니다.

## 증명

:::idea
견줄 회로망의 전압을 다른 회로망의 함수로 보고 에너지를 견준다. 디리클레 원리는 그 에너지가 유효 전도도 이상이라는 것과, 같으면 그 함수가 전압이라는 것을 함께 준다.
:::

:::hint
(1)에서는 $u$를 $V_1$로 제한한 함수, (3)에서는 $u_{A',B'}$, (4)에서는 묶은 회로망의 전압과 $\pi$의 합성을 씁니다. 각각이 어느 회로망에서 $A$에서 $1$, $B$에서 $0$인 함수인지 확인합니다.
:::

:::proof
에너지는 [[energy-on-a-network|함수의 에너지와 흐름의 에너지]]의 것이고, [[dirichlet-principle-on-a-network|회로망의 디리클레 원리]]를 디리클레 원리로 줄여 부른다. $\mathbf{E}(K)$는 회로망마다 다르므로 아래첨자로 어느 회로망의 것인지 밝힌다. 유효저항에 관한 말은 양수인 유효 전도도의 부등식에서 역수를 잡은 것이다.

**(1)의 증명.** $A$와 $B_1$은 공집합이 아니고 서로소이며 $A$는 유한집합이다. $V_1 - (A \cup B_1) \subseteq V - (A \cup B)$이므로 이 집합도 유한하다([[subset-of-finite-set|유한집합의 부분집합]]). 그래서 (F)가 성립한다. $f$를 $u$의 $V_1$로의 제한이라 하면 $f$는 $A$에서 $1$, $B_1$에서 $0$이다. $(x, y) \in \mathbf{E}_{c_1}(V_1 - B_1)$이면 $c(x, y) \ge c_1(x, y) > 0$이고 $x$, $y$ 가운데 하나는 $V_1 - B_1 \subseteq V - B$에 드므로 $(x, y) \in \mathbf{E}_c(V - B)$이다. 따라서 디리클레 원리의 (3)과 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (ii), (5)의 (iii)에 의해
$$
\begin{aligned}
&\operatorname{Ceff}_1(A, B_1) \\
&\ \le \frac{1}{2} \sum_{(x, y) \in \mathbf{E}_{c_1}(V_1 - B_1)} c_1(x, y) \\
&\qquad\qquad \cdot \bigl(u(x) - u(y)\bigr)^2 \\
&\ \le \frac{1}{2} \sum_{(x, y) \in \mathbf{E}_c(V - B)} c(x, y) \\
&\qquad\qquad \cdot \bigl(u(x) - u(y)\bigr)^2
\end{aligned}
$$
이고, 마지막 수는 $\operatorname{En}(u) = \operatorname{Ceff}(A, B)$이다.

**(2)의 증명.** $(V, c)$의 $n$걸음 경로는 $(V, \tilde{c})$의 $n$걸음 경로이므로 $(V, \tilde{c})$는 연결 회로망이고, $A$와 $B$가 같으므로 (F)가 성립한다. 부등식은 (1)을 회로망 $(V, \tilde{c})$와 $V_1 = V$, $c_1 = c$에 쓴 것이다. $\tilde{u}$를 $(V, \tilde{c})$에서 $A$와 $B$ 사이의 전압, $\operatorname{En}$과 $\widetilde{\operatorname{En}}$을 두 회로망에서의 에너지라 하자. $V$ 위의 $B$에서 상수인 함수 $f$에서 $\mathbf{E}_c(V - B) \subseteq \mathbf{E}_{\tilde{c}}(V - B)$이고, $\operatorname{En}(f)$는 뒤의 집합에서 더해도 같다. 더해지는 순서쌍에서는 $c(x, y) = 0$이기 때문이다. 그래서
$$
\begin{aligned}
&\widetilde{\operatorname{En}}(f) - \operatorname{En}(f) \\
&\ = \frac{1}{2} \sum_{(x, y) \in \mathbf{E}_{\tilde{c}}(V - B)} \bigl(\tilde{c}(x, y) - c(x, y)\bigr) \\
&\qquad\qquad \cdot \bigl(f(x) - f(y)\bigr)^2
\end{aligned}
$$
이고 항은 모두 $0$ 이상이다. 이 등식을 에너지 차의 식이라 부르자.

$u(x) \ne u(y)$인 모든 $x$, $y$에서 $\tilde{c}(x, y) = c(x, y)$이면 에너지 차의 식에 의해 $\widetilde{\operatorname{En}}(u) = \operatorname{En}(u) = \operatorname{Ceff}(A, B)$이고, 디리클레 원리에 의해 $\widetilde{\operatorname{Ceff}}(A, B) \le \widetilde{\operatorname{En}}(u)$이므로 등호가 성립한다. 거꾸로 등호가 성립한다고 하자. $\widetilde{\operatorname{Ceff}}(A, B) = \widetilde{\operatorname{En}}(\tilde{u}) \ge \operatorname{En}(\tilde{u}) \ge \operatorname{Ceff}(A, B)$이므로 네 수가 모두 같다. $\operatorname{En}(\tilde{u}) = \operatorname{Ceff}(A, B)$이므로 디리클레 원리의 (3)에 의해 $\tilde{u} = u$이고, $\widetilde{\operatorname{En}}(u) = \operatorname{En}(u)$이다. 에너지 차의 식에 의해 $\mathbf{E}_{\tilde{c}}(V - B)$의 순서쌍 가운데 $u(x) \ne u(y)$인 것에서 $\tilde{c}(x, y) = c(x, y)$이다. $u(x) \ne u(y)$이면 $x$, $y$가 함께 $B$에 들지 않으므로, 이 집합에 들지 않는 그런 순서쌍에서는 $\tilde{c}(x, y) = 0 = c(x, y)$이다.

**(3)의 증명.** $A' \cap B = \emptyset$이므로 $A' \subseteq V - B$이고, $V - B$가 유한집합이므로 $A'$은 유한집합이다. $V - (A' \cup B') \subseteq V - (A \cup B)$도 유한집합이다. 그래서 (F)가 성립한다. $u' = u_{A',B'}$은 $A$에서 $1$, $B$에서 $0$이고 $B$와 $B'$에서 모두 상수이므로, 함수의 에너지와 흐름의 에너지의 (1)에 의해 $B$에 대한 에너지와 $B'$에 대한 에너지가 같고 그 값은 $\operatorname{Ceff}(A', B')$이다. 디리클레 원리의 (3)에 의해 $\operatorname{Ceff}(A, B) \le \operatorname{Ceff}(A', B')$이고, 등호는 정확히 $u' = u$일 때 성립한다. $u' = u$이면 $u$는 $A'$에서 $1$, $B'$에서 $0$이다. 거꾸로 $u$가 그런 함수이면, $u$는 $V - (A \cup B)$에서 조화이므로 그 부분집합 $V - (A' \cup B')$에서도 조화이고, 전압이 하나뿐이므로 $u = u'$이다.

**(4)의 증명.** $c^\pi$는 $0$ 이상이고 대칭이다. $W$는 유한집합 $V$의 상이라 유한하고 공집합이 아니다. $x, y \in V$에서
$$
c^\pi(\pi(x), \pi(y)) \ge c(x, y)
$$
이다. $s \in W$이면 $s = \pi(x)$인 $x$와 $y \in \operatorname{nb}(x)$가 있으므로 $s$에는 이웃 $\pi(y)$가 있다. 따라서 $(W, c^\pi)$는 회로망이고, $(V, c)$의 경로를 $\pi$로 옮기면 $(W, c^\pi)$의 경로이므로 연결 회로망이다. $\pi(A)$와 $\pi(B)$는 공집합이 아니고 서로소이므로 (F)가 성립한다.

$h : W \to \mathbb{R}$가 $\pi(B)$에서 상수인 함수이면 $h \circ \pi$는 $B$에서 상수이다. 함수의 에너지와 흐름의 에너지의 (1)에서 $L = V$로 두고 $c(x, y) = 0$인 순서쌍의 항 $0$을 더하면 $\operatorname{En}(h \circ \pi)$는 $V \times V$ 전체에서 더한 것이고, $(\pi(x), \pi(y))$의 값에 따라 나누어 더하면(유한집합 위의 합의 (6))
$$
\begin{aligned}
&\operatorname{En}(h \circ \pi) \\
&\ = \frac{1}{2} \sum_{(s, t) \in W \times W} c^\pi(s, t) \\
&\qquad\qquad \cdot \bigl(h(s) - h(t)\bigr)^2
\end{aligned}
$$
이다. 오른쪽은 같은 까닭으로 $(W, c^\pi)$에서의 $h$의 에너지이다. $h$가 $\pi(A)$와 $\pi(B)$ 사이의 전압이면 $h \circ \pi$는 $A$에서 $1$, $B$에서 $0$이므로 디리클레 원리에 의해 $\operatorname{Ceff}(A, B) \le \operatorname{En}(h \circ \pi) = \operatorname{Ceff}^\pi(\pi(A), \pi(B))$이다. 등호가 성립하면 $h \circ \pi = u$이고, 이때 $\pi(x) = \pi(y)$이면 $u(x) = u(y)$이다. 거꾸로 $\pi(x) = \pi(y)$인 모든 $x$, $y$에서 $u(x) = u(y)$이면 $u = g \circ \pi$인 $g : W \to \mathbb{R}$가 정해진다. $g$는 $\pi(A)$에서 $1$, $\pi(B)$에서 $0$이므로 $\operatorname{Ceff}^\pi(\pi(A), \pi(B))$는 $g$의 에너지 $\operatorname{En}(u) = \operatorname{Ceff}(A, B)$ 이하이고, 등호가 성립한다.
:::

## 예시와 반례

:::example[변 하나를 끊고, 더하고, 묶기]
$c(1, 2) = 2$, $c(2, 3) = 1$, $c(3, 4) = 3$, $c(1, 4) = 1$이고 대칭이며 나머지가 $0$인 회로망에서 $\operatorname{Ceff}(1, 3) = \frac{17}{12}$이고 $1$과 $3$ 사이의 전압은 $2$에서 $\frac{2}{3}$, $4$에서 $\frac{1}{4}$입니다. $2$와 $3$ 사이를 끊으면 $2$는 매달린 점이 되고 유효 전도도는 $\frac{3}{4}$입니다. $2$와 $4$를 전도도 $1$로 이으면 $\frac{29}{19}$입니다. $2$와 $4$를 하나로 묶으면 전도도 $3$과 $4$를 이은 줄이 되어 $\frac{12}{7}$입니다. $\frac{3}{4} < \frac{17}{12} < \frac{29}{19} < \frac{12}{7}$로, 이은 것은 그대로 둔 것과 묶은 것 사이에 있습니다.
:::

:::example[균형 잡힌 다리의 가운데 변]
$c(a, x) = 1$, $c(a, y) = 2$, $c(x, b) = 3$, $c(y, b) = 6$이고 $c(x, y) = \varepsilon \ge 0$인 다리에서는 $1 \cdot 6 = 2 \cdot 3$이므로 [[effective-resistance-examples|유효저항의 계산 예]]의 (5)의 (i)에 의해 $x$와 $y$의 전압이 모두 $\frac{1}{4}$이고 $\operatorname{Ceff}(a, b) = \frac{3}{4} + \frac{12}{8} = \frac{9}{4}$입니다. $\varepsilon$을 키워도 이 값은 변하지 않습니다. (2)의 부등식은 같은 값이 될 수 있습니다.
:::

:::counterexample[벗어날 확률이 줄어드는 경우]
$c(a, m) = t$, $c(m, b) = 1$인 줄에서 $\operatorname{Ceff}(a, b) = \frac{t}{1 + t}$입니다. [[escape-probability-and-effective-conductance|벗어날 확률과 유효 전도도]]의 (2)에 의해 $a$로 돌아오기 전에 $b$에 닿을 확률은 이것을 $c_a = t$로 나눈 $\frac{1}{1 + t}$입니다. $t$를 $1$에서 $3$으로 키우면 유효 전도도는 $\frac{1}{2}$에서 $\frac{3}{4}$으로 커지지만 벗어날 확률은 $\frac{1}{2}$에서 $\frac{1}{4}$로 줄어듭니다. 단조성은 유효 전도도에 관한 것이고, 확률로 옮길 때는 $c_a$의 변화를 함께 보아야 합니다.
:::

## 확인 질문

:::check[$a$ 에 닿지 않는 변의 전도도를 키우면 $a$ 에서 $B$ 로 벗어날 확률은 어떻게 되는가?]
줄지 않습니다. $c_a$가 그대로이고 (2)에 의해 유효 전도도가 줄지 않으므로, 둘의 비인 벗어날 확률도 줄지 않습니다. 앞의 반례에서는 키운 변이 $a$에 닿아 있었습니다.
:::

:::check[(1)에서 $B_1 = \emptyset$ 이면 왜 말할 것이 없는가?]
남은 회로망에 $B$의 점이 없으면 $B_1$에서 값을 $0$으로 묶을 자리가 없고, (F)가 성립하지 않아 유효 전도도를 정하지 않습니다. $V_1$의 점들이 $A$와는 이어져 있지만 $B$와는 끊어진 경우입니다.
:::
