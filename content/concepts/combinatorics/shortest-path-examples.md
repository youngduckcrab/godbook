---
title: 최단 걸음과 생성나무의 예
title_en: Examples of Shortest Walks and Spanning Trees
aliases: [무게 고쳐 쓰기, 최단 경로의 예, 최단 걸음 나무와 가장 가벼운 생성나무, reweighting, shortest path examples]
kind: proposition
field: combinatorics
msc: ["05C12", "05C05", "05C85"]
level: undergrad
summary: 모든 무게에 같은 수를 더하면 최단 걸음은 바뀔 수 있지만, 꼭짓점마다 정한 수의 차이를 더하면 바뀌지 않는다. 이것으로 음수인 무게를 없애는 법을 보인다. 또 최단 걸음 나무와 가장 가벼운 생성나무가 서로 다른 예를 손으로 계산한다.
requires: [codes-of-graphs-and-reachability, adjacency-list, graph, weighted-digraph-and-shortest-walks, dijkstra-algorithm, bellman-ford-algorithm, prim-algorithm, spanning-tree, sum-over-a-finite-set, order-properties-of-reals]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "9.3절 Reweighting, p.311–312 (Figure 9.1, p.311); 9.4절 Johnson's Algorithm, p.312; 8.1절 Shortest Path Trees, p.274–275 (Figure 8.2)"
    checked: original
    note: "모든 무게를 똑같이 늘리면 최단 경로가 바뀔 수 있다는 예가 Figure 9.1 이고, (1)의 예와 발상이 같고 수는 다르다. 꼭짓점의 값 π 로 무게를 고쳐 쓰는 것과 그 뜻(나갈 때 세금, 들어갈 때 선물)은 p.311–312, π(v) = dist(s, v) 로 두는 것은 p.312 에 있다. 최단 경로 나무와 최소 생성나무가 다르다는 것은 p.274–275 에 있고, (4)와 (5)가 그런 예이다. 반례 '도달할 수 없는 꼭짓점이 있으면 (3)을 바로 쓸 수 없다'는 그런 꼭짓점의 값이 무한이 되므로 모든 꼭짓점으로 무게 0 인 화살표가 나가는 새 꼭짓점을 더한다는 p.312 의 말과 같은 발상이다."
  - ref: keller-trotter-applied-combinatorics
    loc: "Exercises, source/s_graphalgorithms_exercises.ptx:265–275"
    checked: original
    note: "연습문제의 (b)는 음의 무게를 없애려고 모든 화살표에 같은 수를 더하는 방법이 통하지 않는 예를 묻는다. (1)과 같은 발상이다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
$D = (V, E)$는 [[codes-of-graphs-and-reachability|유향그래프]], $w : E \to \mathbb{R}$이고, 걸음의 무게와 음수 순환, 최단 걸음, $\delta(s, v)$는 [[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 것이다. 무게를 $w'$으로 바꾼 것의 최단 무게는 $\delta'(s, v)$로 쓴다. [[graph|그래프]] $G = (V, F)$의 변에 무게 $w$가 있으면, 유향그래프 $D_G$에는 $(u, v)$의 무게를 $w(\{u, v\})$로 준다. $n \ge 1$이고 $V = \{1, \dots, n\}$일 때, $D_G$에서 [[dijkstra-algorithm|데이크스트라의 알고리즘]]이 주는 최단 걸음 나무의 화살표에서 방향을 지운 변의 집합을 $s$에서 시작한 최단 걸음 나무의 변이라 한다.

1. (모든 무게에 같은 수 더하기) $c$가 실수이고 모든 화살표에서 $w'(u, v) = w(u, v) + c$이면 길이 $k$인 걸음 $\gamma$에서 $w'(\gamma) = w(\gamma) + kc$이다. 그래서 최단 걸음이 바뀔 수 있다. $V = \{1, 2, 3, 4\}$이고 화살표와 무게가 $(1,2) : 1$, $(2,3) : 1$, $(3,4) : 1$, $(1,4) : 4$이면 $1$에서 $4$로 가는 최단 걸음은 $1, 2, 3, 4$ 하나이지만, $c = 2$를 더한 뒤에는 $1, 4$ 하나이다.
2. (꼭짓점마다 정한 수의 차이 더하기) $\pi : V \to \mathbb{R}$가 함수이고 모든 화살표에서
   $$
   w'(u, v) = w(u, v) + \pi(u) - \pi(v)
   $$
   이면, $u$에서 $v$로 가는 걸음 $\gamma$마다 $w'(\gamma) = w(\gamma) + \pi(u) - \pi(v)$이다. 따라서 순환의 무게는 바뀌지 않는다. $\delta(u, v)$가 정해지는 것은 정확히 $\delta'(u, v)$가 정해질 때이고, 그때 두 무게의 최단 걸음은 같으며 $\delta'(u, v) = \delta(u, v) + \pi(u) - \pi(v)$이다.
3. (음수인 무게 없애기) $s \in V$에서 모든 꼭짓점에 도달할 수 있고 음수 순환이 없다고 하자. (2)에서 $\pi(v) = \delta(s, v)$로 두면 모든 화살표에서 $w'(u, v) \ge 0$이다.
4. (세 꼭짓점의 그래프) $V = \{1, 2, 3\}$이고 변과 무게가 $\{1,2\} : 2$, $\{2,3\} : 2$, $\{1,3\} : 3$인 그래프의 가장 가벼운 생성나무는 $\{\{1,2\}, \{2,3\}\}$ 하나이고 무게는 $4$이다. $1$에서 시작한 최단 걸음 나무의 변은 $\{1,2\}, \{1,3\}$이고 무게의 합은 $5$이다.
5. (여섯 꼭짓점의 그래프) $V = \{1, \dots, 6\}$이고 변과 무게가
   $$
   \begin{gathered}
   \{1,2\} : 4,\ \{1,3\} : 2,\ \{1,4\} : 7, \\
   \{2,3\} : 1,\ \{2,4\} : 5,\ \{3,4\} : 8, \\
   \{3,5\} : 10,\ \{4,5\} : 2, \\
   \{4,6\} : 6,\ \{5,6\} : 3
   \end{gathered}
   $$
   인 그래프 $G$에서, $v = 1, \dots, 6$에서의 $\delta(1, v)$는 차례로 $0, 3, 2, 7, 9, 12$이다. $1$에서 시작한 최단 걸음 나무의 변의 무게의 합은 $15$이고, [[prim-algorithm|프림의 알고리즘]]이 주는 가장 가벼운 생성나무의 무게는 $13$이다.
:::

:::english
Let $D = (V, E)$ be a directed graph and $w : E \to \mathbb{R}$; weights of walks, negative cycles, shortest walks and $\delta(s, v)$ are those of "weighted directed graphs and shortest walks". The least weight after replacing the weights by $w'$ is written $\delta'(s, v)$. If the edges of a graph $G = (V, F)$ have weights $w$, the arc $(u, v)$ of the directed graph $D_G$ is given the weight $w(\{u, v\})$. For $n \ge 1$ and $V = \{1, \dots, n\}$, the set of edges obtained by forgetting the directions of the arcs of the shortest-path tree that Dijkstra's algorithm gives in $D_G$ is called the edges of the shortest-path tree starting at $s$.

1. (Adding the same number to all weights) If $c$ is a real number and $w'(u, v) = w(u, v) + c$ for all arcs, then $w'(\gamma) = w(\gamma) + kc$ for a walk $\gamma$ of length $k$. Hence shortest walks may change. If $V = \{1, 2, 3, 4\}$ and the arcs and weights are $(1,2) : 1$, $(2,3) : 1$, $(3,4) : 1$, $(1,4) : 4$, the only shortest walk from $1$ to $4$ is $1, 2, 3, 4$, but after adding $c = 2$ it is $1, 4$ only.
2. (Adding differences of numbers chosen at the vertices) If $\pi : V \to \mathbb{R}$ is a function and
   $$
   w'(u, v) = w(u, v) + \pi(u) - \pi(v)
   $$
   for all arcs, then $w'(\gamma) = w(\gamma) + \pi(u) - \pi(v)$ for every walk $\gamma$ from $u$ to $v$. Hence the weights of cycles do not change. $\delta(u, v)$ is defined if and only if $\delta'(u, v)$ is, and in that case the shortest walks for the two weights are the same and $\delta'(u, v) = \delta(u, v) + \pi(u) - \pi(v)$.
3. (Removing negative weights) Suppose that all vertices are reachable from $s \in V$ and that there is no negative cycle. If we put $\pi(v) = \delta(s, v)$ in (2), then $w'(u, v) \ge 0$ for all arcs.
4. (A graph on three vertices) The graph with $V = \{1, 2, 3\}$ and edges and weights $\{1,2\} : 2$, $\{2,3\} : 2$, $\{1,3\} : 3$ has exactly one minimum spanning tree, $\{\{1,2\}, \{2,3\}\}$, of weight $4$. The edges of the shortest-path tree starting at $1$ are $\{1,2\}, \{1,3\}$, with total weight $5$.
5. (A graph on six vertices) In the graph $G$ with $V = \{1, \dots, 6\}$ and edges and weights
   $$
   \begin{gathered}
   \{1,2\} : 4,\ \{1,3\} : 2,\ \{1,4\} : 7, \\
   \{2,3\} : 1,\ \{2,4\} : 5,\ \{3,4\} : 8, \\
   \{3,5\} : 10,\ \{4,5\} : 2, \\
   \{4,6\} : 6,\ \{5,6\} : 3,
   \end{gathered}
   $$
   the values $\delta(1, v)$ for $v = 1, \dots, 6$ are $0, 3, 2, 7, 9, 12$ in order. The total weight of the edges of the shortest-path tree starting at $1$ is $15$, and the weight of the minimum spanning tree given by Prim's algorithm is $13$.
:::

## 직관

음수인 무게가 성가시면 모든 무게에 큰 수를 더해 양수로 만들면 되지 않을까요? 그러면 화살표를 많이 지나는 걸음이 더 많이 비싸집니다. 세 번 건너는 걸음은 더한 수를 세 번 물고, 한 번에 가는 걸음은 한 번만 뭅니다. 공정하지 않은 셈법이라 순위가 뒤집힐 수 있습니다.

(2)는 공정한 셈법입니다. 도시 $u$를 떠날 때 $\pi(u)$를 내고 도시 $v$에 들어갈 때 $\pi(v)$를 받는다고 합시다. 중간에 들르는 도시에서는 받은 것을 그대로 내므로 남는 것이 없고, 출발지에서 낸 것과 도착지에서 받은 것만 남습니다. 어떤 길로 가든 이 차이는 같으므로 순위가 바뀌지 않습니다.

(4)와 (5)는 두 가지 "가장 싼 연결"이 서로 다른 물음의 답임을 보여 줍니다. 최단 걸음 나무는 시작점에 사는 사람에게 가장 좋고, 가장 가벼운 생성나무는 공사비를 내는 사람에게 가장 좋습니다.

:::figure{name="shortest-path-examples" alt="위에는 1, 2, 3, 4를 차례로 지나는 걸음과 1에서 4로 바로 가는 화살표가 있고, 모든 무게에 2를 더해 바로 가는 쪽이 굵다. 아래에는 더한 수 c에 대한 두 걸음의 무게가 기울기 3과 1인 두 직선으로 그려져 있다."}
(1)의 유향그래프에서 모든 무게에 $c$를 더한 것입니다. 화살표를 셋 지나는 걸음의 무게는 $3 + 3c$(파랑 실선), 하나만 지나는 걸음의 무게는 $4 + c$(주황 점선)입니다. 굵은 화살표가 최단 걸음입니다. $c$를 바꾸면 두 직선이 만나는 $c = \frac{1}{2}$에서 최단 걸음이 바뀝니다.
:::

## 증명

:::idea
(2)는 걸음을 따라 $\pi(\gamma(i-1)) - \pi(\gamma(i))$를 더하면 양 끝만 남는다는 것이다. (3)은 마지막 화살표의 부등식을 옮겨 적은 것이다.
:::

:::hint
(4)의 생성나무는 모두 몇 개인가?
:::

:::proof
[[weighted-digraph-and-shortest-walks|무게가 있는 유향그래프와 최단 걸음]]의 번호는 "SW"를 붙여 인용한다.

**(1)** 합의 항마다 $c$를 더한 것이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)에 의해 $w'(\gamma) = w(\gamma) + kc$이다. 예에서 $1$에서 $4$로 가는 걸음은 $1, 2, 3, 4$와 $1, 4$ 둘뿐이다. 처음의 무게는 $3$과 $4$이고, $2$를 더한 뒤에는 $3 + 3 \cdot 2 = 9$와 $4 + 2 = 6$이다.

**(2)** $\gamma$의 길이를 $k$라 하자. 더해지는 것은
$$
\begin{aligned}
&\sum_{i=1}^{k} \bigl(\pi(\gamma(i-1)) - \pi(\gamma(i))\bigr) \\
&\quad = \pi(\gamma(0)) - \pi(\gamma(k))
\end{aligned}
$$
이고, 이것은 $\pi(u) - \pi(v)$이다($k = 0$이면 $u = v$이고 양쪽이 $0$이다). 순환에서는 $u = v$이므로 $0$이다. $u$와 $v$를 정하면 $u$에서 $v$로 가는 모든 걸음의 무게에 같은 수가 더해지므로, 최솟값이 있는지와 어느 걸음에서 이루어지는지는 그대로이고 최솟값에는 그 수가 더해진다.

**(3)** SW (3)에 의해 모든 $v$에서 $\delta(s, v)$가 정해진다. $(u, v) \in E$이면 SW (5)에 의해 $\delta(s, v) \le \delta(s, u) + w(u, v)$이므로 $w'(u, v) = w(u, v) + \delta(s, u) - \delta(s, v) \ge 0$이다([[order-properties-of-reals|실수의 순서의 성질]]의 (3)).

**(4)** [[spanning-tree|생성나무]]의 (3)에 의해 생성나무의 변은 $2$개이다. 세 변 가운데 두 개를 고르면 무게의 합은 $2 + 2 = 4$, $2 + 3 = 5$, $2 + 3 = 5$이고, 첫째인 $\{\{1,2\}, \{2,3\}\}$은 세 꼭짓점을 이으므로 생성나무이다. 따라서 이것만이 가장 가볍다. $1$에서 시작한 데이크스트라의 알고리즘은 $1$을 확정하며 $t(2) = 2$, $t(3) = 3$을 적는다. $2$를 확정할 때 $2 + 2 = 4$는 $3$보다 작지 않으므로 $t(3)$은 그대로이다. 그래서 $p(2) = p(3) = 1$이다.

**(5)** 무게가 모두 $0$ 이상이므로 [[dijkstra-algorithm|데이크스트라의 알고리즘]]의 (1)에 의해 그 알고리즘이 $\delta(1, v)$를 준다. 걸음마다 확정한 꼭짓점 $u$와 그때 새로 적거나 고친 값은 다음과 같다.

| $u$ | $t(u)$ | 적거나 고친 값 |
|---|---|---|
| $1$ | $0$ | $2 : 4$, $3 : 2$, $4 : 7$ |
| $3$ | $2$ | $2 : 3$, $5 : 12$ |
| $2$ | $3$ | 없음 |
| $4$ | $7$ | $5 : 9$, $6 : 13$ |
| $5$ | $9$ | $6 : 12$ |
| $6$ | $12$ | 없음 |

$3$을 확정할 때 $2 + 8 = 10$, $2$를 확정할 때 $3 + 5 = 8$은 $t(4) = 7$보다 작지 않으므로 $4$는 고치지 않는다. 끝의 $p$는 $p(3) = 1$, $p(2) = 3$, $p(4) = 1$, $p(5) = 4$, $p(6) = 5$이고, 변의 무게의 합은 $2 + 1 + 7 + 2 + 3 = 15$이다.

[[prim-algorithm|프림의 알고리즘]]은 $S = \{1\}$에서 시작해 차례로 $\{1,3\}$, $\{2,3\}$, $\{2,4\}$, $\{4,5\}$, $\{5,6\}$을 고른다. 걸음마다 가로지르는 변의 무게는 $4, 2, 7$; $4, 7, 1, 8, 10$; $7, 5, 8, 10$; $10, 2, 6$; $6, 3$이고 고른 것은 그 가운데 가장 작은 $2, 1, 5, 2, 3$이다. 그 항목의 (3)에 의해 이것이 가장 가벼운 생성나무이고 무게는 $13$이다.
:::

## 예시와 반례

:::example[무게를 고쳐 써서 다른 시작점에서 데이크스트라 쓰기]
화살표와 무게가 $(1, 2) : 4$, $(1, 3) : 5$, $(3, 2) : -3$, $(2, 4) : 2$, $(4, 3) : 2$라 합시다. 순환은 $3, 2, 4, 3$과 시작점을 바꾼 것뿐이고 무게가 $1$이므로 음수 순환이 없습니다. $\delta(1, \cdot)$은 $1, 2, 3, 4$에서 차례로 $0, 2, 5, 4$입니다. 이것을 $\pi$로 두고 무게를 고쳐 씁니다.

| 화살표 | $w$ | $w'$ |
|---|---|---|
| $(1, 2)$ | $4$ | $4 + 0 - 2 = 2$ |
| $(1, 3)$ | $5$ | $5 + 0 - 5 = 0$ |
| $(3, 2)$ | $-3$ | $-3 + 5 - 2 = 0$ |
| $(2, 4)$ | $2$ | $2 + 2 - 4 = 0$ |
| $(4, 3)$ | $2$ | $2 + 4 - 5 = 1$ |

모두 $0$ 이상이고, 순환의 무게는 $0 + 0 + 1 = 1$로 그대로입니다. 이제 $4$에서 시작하는 최단 무게를 데이크스트라의 알고리즘으로 구할 수 있습니다. $4$, $3$, $2$를 확정하며 $\delta'(4, 3) = 1$, $\delta'(4, 2) = 1$을 얻습니다. (2)로 되돌리면 $\delta(4, 2) = 1 - \pi(4) + \pi(2) = 1 - 4 + 2 = -1$입니다. 실제로 걸음 $4, 3, 2$의 무게는 $2 - 3 = -1$입니다.

이렇게 [[bellman-ford-algorithm|벨만–포드 알고리즘]]을 한 번만 쓰고 나머지 시작점은 모두 데이크스트라의 알고리즘으로 처리하는 것이 존슨의 알고리즘입니다.
:::

:::example[시작점을 바꾸면 두 나무가 같아질 수 있다]
(4)의 그래프에서 $2$에서 시작하면 $1$과 $3$까지의 최단 걸음이 모두 변 하나짜리이므로 최단 걸음 나무의 변은 $\{1, 2\}$와 $\{2, 3\}$입니다. 이번에는 가장 가벼운 생성나무와 같습니다. 최단 걸음 나무는 시작점에 따라 달라지지만 가장 가벼운 생성나무를 정하는 데에는 시작점이 없습니다.
:::

:::counterexample[도달할 수 없는 꼭짓점이 있으면 (3)을 바로 쓸 수 없다]
$V = \{1, 2, 3\}$이고 화살표와 무게가 $(1, 2) : 1$, $(3, 2) : -1$이라 합시다. $1$에서 $3$에 도달할 수 없어서 $\pi(3) = \delta(1, 3)$을 정할 수 없습니다. 이럴 때는 새 꼭짓점 $s'$을 더하고 모든 꼭짓점으로 무게 $0$인 화살표를 그은 뒤 $\pi(v) = \delta(s', v)$로 둡니다. 여기서는 $\pi(1) = 0$, $\pi(2) = -1$, $\pi(3) = 0$이고, 고쳐 쓴 무게는 $(1, 2) : 1 + 0 + 1 = 2$와 $(3, 2) : -1 + 0 + 1 = 0$입니다.
:::

## 확인 질문

:::check[모든 무게에 같은 양수를 **곱하면** 최단 걸음과 가장 가벼운 생성나무가 바뀌나요?]
둘 다 바뀌지 않습니다. 모든 걸음의 무게와 모든 생성나무의 무게에 같은 양수가 곱해지므로 크기의 순서가 그대로입니다.
:::

:::check[같은 수를 더할 때 최단 걸음은 바뀔 수 있는데 가장 가벼운 생성나무는 왜 바뀌지 않나요?]
생성나무는 변의 개수가 모두 $n - 1$로 같아서 더해지는 양이 똑같기 때문입니다([[prim-algorithm|프림의 알고리즘]]의 (1)). 걸음은 길이가 저마다 달라서 더해지는 양이 다릅니다.
:::
