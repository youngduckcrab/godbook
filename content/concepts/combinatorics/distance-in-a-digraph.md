---
title: 유향그래프의 거리
title_en: Distance in a Directed Graph
aliases: [걸음의 최소 길이, 꼭짓점 사이의 거리, 층, 가장 짧은 걸음, distance in a digraph, shortest walk, layer, distance layers]
kind: theorem
field: combinatorics
msc: ["05C12", "05C20"]
level: undergrad
summary: 유향그래프에서 s 에서 v 까지의 거리는 s 에서 v 로 가는 걸음의 길이 가운데 가장 작은 것이다. 거리는 이어 붙이기의 부등식을 만족하고, 거리가 k 인 꼭짓점의 층은 바로 앞 층에서 화살표 하나로 정해지며, 가장 짧은 걸음의 i 번째 꼭짓점의 거리는 i 이다.
requires: [codes-of-graphs-and-reachability, adjacency-list, well-ordering-principle, mathematical-induction, number-of-elements-is-unique]
proof: full
sources:
  - ref: erickson-algorithms
    loc: "8.4절 Unweighted Graphs: Breadth-First Search, p.278 (모든 변의 무게가 1 인 경우의 최단 경로), Theorem 8.2, p.281–282; 8.3절 The Only SSSP Algorithm, p.276–277 (dist 와 ∞)"
    checked: original
    note: "출처는 모든 변의 무게가 1 인 최단 경로의 길이로 거리를 다루고, 알고리즘이 적는 값 dist 는 도달할 수 없는 꼭짓점에서 ∞ 로 남는다. 이 항목은 거리를 걸음의 길이의 최솟값으로 따로 정하고, 도달할 수 없으면 정하지 않는다. 층과 가장 짧은 걸음의 성질을 너비 우선 탐색과 떼어 먼저 증명한다."
  - ref: doerr-levasseur-applied-discrete-structures
    loc: "소절 Breadth-First Search, 알고리즘 Breadth-first Search, src/S93.xml:125–157; Maximal Path Theorem, src/S93.xml:25–28; 소절 Graph Measurements, src/S93.xml:196–226"
    checked: original
    note: "출처는 깊이 집합(depth sets) D_r 을 두고, 그 원소까지의 가장 짧은 경로의 길이가 r 이라고 적는다. (3)의 층이 그것이다. Graph Measurements 는 가장 짧은 경로의 변의 수를 거리 d(v, w) 로 쓰고, 그것이 깊이 집합의 번호와 같다고 적는다. Maximal Path Theorem 은 도달할 수 있으면 길이가 n 이하인 경로가 있다는 것을 비둘기집 원리로 보인다. (1)은 n − 1 이하이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.4 Bipartite Graphs, Definition 5.4.1, p.103"
    checked: original
    note: "그래프의 두 꼭짓점의 거리를 가장 짧은 걸음의 길이로 정하고, 걸음이 없으면 정하지 않는다. 이 항목은 같은 정의를 유향그래프에서 쓴다."
status: reviewed
review_note: "2027-01-02 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-02
added: 2027-01-02
---

:::statement
유향그래프, 화살표, 걸음과 그 길이, 도달할 수 있다는 것, $D_G$는 [[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 것이다. $D = (V, E)$는 유향그래프이고 $n = |V|$이며 $s, u, v \in V$이다.

**거리.** $s$에서 $v$에 도달할 수 있을 때, $s$에서 $v$로 가는 걸음의 길이 가운데 가장 작은 정수를 $s$에서 $v$까지의 **거리**(distance)라 하고 $d(s, v)$로 쓴다. 유향그래프를 밝힐 때는 $d_D(s, v)$로 쓴다. 도달할 수 없으면 $d(s, v)$를 정하지 않는다.

**층.** 정수 $k \ge 0$에 대하여 $s$에서 도달할 수 있고 $d(s, v) = k$인 꼭짓점 $v$ 전체의 집합을 $s$에서 본 **$k$번째 층**(layer)이라 하고 $V_k(s)$로 쓴다.

다음이 성립한다.

1. (크기) $d(s, v)$가 정해지면 $0 \le d(s, v) \le n - 1$이다. $d(s, v) = 0$인 것은 정확히 $v = s$일 때이다.
2. (이어 붙이기) $s$에서 $u$에, $u$에서 $v$에 도달할 수 있으면 $s$에서 $v$에 도달할 수 있고
   $$
   d(s, v) \le d(s, u) + d(u, v)
   $$
   이다. 특히 $s$에서 $u$에 도달할 수 있고 $(u, v) \in E$이면 $d(s, v) \le d(s, u) + 1$이다.
3. (층) $V_0(s) = \{s\}$이다. $k \ge 1$일 때 $v \in V_k(s)$인 것은 정확히 다음 둘이 모두 성립할 때이다.
   - (i) $v$는 $V_0(s), \dots, V_{k-1}(s)$의 어디에도 속하지 않는다.
   - (ii) $(u, v) \in E$인 $u \in V_{k-1}(s)$가 있다.

   따라서 $V_k(s) = \emptyset$이면 $k$보다 큰 모든 $l$에서 $V_l(s) = \emptyset$이다.
4. (가장 짧은 걸음) $w$가 $s$에서 $v$로 가는 길이 $k = d(s, v)$인 걸음이라 하자. $0 \le i \le j \le k$이면 $d(s, w(i)) = i$이고 $d(w(i), w(j)) = j - i$이다. 따라서 $w$는 단사이다.
5. (거꾸로 가기) $D^r$이 [[adjacency-list|거꾸로 한 유향그래프]]이고 $s$에서 $v$에 도달할 수 있으면 $d_{D^r}(v, s) = d_D(s, v)$이다. 특히 $G$가 그래프이면 $D_G$에서 $d(s, v) = d(v, s)$이다.
:::

:::english
Directed graphs, arcs, walks and their lengths, reachability and $D_G$ are those of "codes of graphs and the reachability problem". Let $D = (V, E)$ be a directed graph, $n = |V|$, and $s, u, v \in V$.

**Distance.** If $v$ is reachable from $s$, the smallest integer among the lengths of walks from $s$ to $v$ is called the **distance** from $s$ to $v$ and is written $d(s, v)$, or $d_D(s, v)$ when the directed graph is to be indicated. If $v$ is not reachable from $s$, then $d(s, v)$ is not defined.

**Layers.** For an integer $k \ge 0$, the set of all vertices $v$ that are reachable from $s$ and satisfy $d(s, v) = k$ is called the **$k$-th layer** seen from $s$ and is written $V_k(s)$.

The following hold.

1. (Size) If $d(s, v)$ is defined, then $0 \le d(s, v) \le n - 1$. We have $d(s, v) = 0$ if and only if $v = s$.
2. (Concatenation) If $u$ is reachable from $s$ and $v$ is reachable from $u$, then $v$ is reachable from $s$ and
   $$
   d(s, v) \le d(s, u) + d(u, v).
   $$
   In particular, if $u$ is reachable from $s$ and $(u, v) \in E$, then $d(s, v) \le d(s, u) + 1$.
3. (Layers) $V_0(s) = \{s\}$. For $k \ge 1$, $v \in V_k(s)$ if and only if both of the following hold.
   - (i) $v$ belongs to none of $V_0(s), \dots, V_{k-1}(s)$.
   - (ii) There is $u \in V_{k-1}(s)$ with $(u, v) \in E$.

   Hence if $V_k(s) = \emptyset$, then $V_l(s) = \emptyset$ for every $l$ greater than $k$.
4. (Shortest walks) Let $w$ be a walk from $s$ to $v$ of length $k = d(s, v)$. If $0 \le i \le j \le k$, then $d(s, w(i)) = i$ and $d(w(i), w(j)) = j - i$. Hence $w$ is injective.
5. (Going backwards) If $D^r$ is the reversal of $D$ and $v$ is reachable from $s$, then $d_{D^r}(v, s) = d_D(s, v)$. In particular, if $G$ is a graph, then $d(s, v) = d(v, s)$ in $D_G$.
:::

## 직관

일방통행 도로만 있는 도시에서 교차로 $s$를 떠나 교차로 $v$까지 가려고 합니다. 지나는 도로의 개수를 가장 적게 하면 몇 개일까요? 그 수가 거리입니다. 일방통행이므로 가는 거리와 돌아오는 거리는 다를 수 있고, 아예 돌아올 수 없을 수도 있습니다. 화살표가 $1 \to 2$ 하나뿐이면 $d(1, 2) = 1$이지만 $d(2, 1)$은 정해지지 않습니다.

거리는 층으로 보면 알기 쉽습니다. $s$ 혼자 $0$번째 층입니다. $s$에서 도로 하나로 가는 교차로가 첫째 층이고, 첫째 층에서 도로 하나로 가는 교차로 가운데 처음 보는 것이 둘째 층입니다. (3)은 이렇게 한 층씩 넓혀 가면 거리가 빠짐없이 바르게 나온다고 말합니다. 어떤 층이 비면 그 뒤로는 새로 나올 것이 없습니다.

가장 짧은 걸음은 층을 하나씩 내려갑니다. 도중에 같은 층에 머물거나 위로 올라가면 그만큼 길어지기 때문입니다. (4)가 이것입니다. 가장 짧은 걸음의 가운데 토막도 그 두 끝 사이의 가장 짧은 걸음입니다.

## 증명

:::idea
걸음을 이으면 길이가 더해진다. 가장 짧은 걸음의 앞부분보다 더 짧은 걸음이 있으면 바꿔 이어서 전체를 줄일 수 있다.
:::

:::hint
(3)에서 $v \in V_k(s)$이면 길이 $k$인 걸음의 마지막 바로 앞 꼭짓점을 보라.
:::

:::hint
(4)에서 $d(s, w(i)) < i$라고 하고, $s$에서 $w(i)$로 가는 더 짧은 걸음에 $w$의 뒷부분을 이어 보라.
:::

:::proof
[[codes-of-graphs-and-reachability|그래프의 부호와 도달 문제]]의 (1)의 (i)과 (ii)를 "걸음 (i)", "걸음 (ii)"로 인용한다. $s$에서 $v$에 도달할 수 있으면 $s$에서 $v$로 가는 걸음의 길이 전체는 공집합이 아닌 $0$ 이상인 정수의 집합이므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소가 있고, 거리는 그것이다. 걸음 $w$의 길이가 $k$이고 $0 \le i \le j \le k$이면 $w(i), \dots, w(j)$는 길이 $j - i$인 걸음이다. 이웃한 두 값의 쌍이 모두 $w$의 것이기 때문이다.

**(1)** 길이는 $0$ 이상이므로 $0 \le d(s, v)$이고, 걸음 (ii)에 의해 길이가 $n - 1$ 이하인 걸음이 있으므로 $d(s, v) \le n - 1$이다. 걸음 (i)에 의해 길이 $0$인 걸음은 꼭짓점 하나이므로 $d(s, v) = 0$이면 $v = s$이고, $d(s, s) = 0$이다.

**(2)** 길이가 $d(s, u)$인 걸음과 $d(u, v)$인 걸음을 걸음 (i)에 의해 이으면 $s$에서 $v$로 가는 길이 $d(s, u) + d(u, v)$인 걸음이 된다. $(u, v) \in E$이면 $u$에서 $v$로 가는 길이 $1$인 걸음이 있으므로 $d(u, v) \le 1$이다.

**(3)** $V_0(s) = \{s\}$는 (1)이다. $k \ge 1$이고 $v \in V_k(s)$라 하자. 거리는 하나로 정해지므로 (i)이 성립한다. $w$가 $s$에서 $v$로 가는 길이 $k$인 걸음이고 $u = w(k - 1)$이라 하자. $(u, v) \in E$이고, $w$의 앞부분이 길이 $k - 1$인 걸음이므로 $d(s, u) \le k - 1$이다. (2)에 의해 $k = d(s, v) \le d(s, u) + 1$이므로 $d(s, u) \ge k - 1$이다. 따라서 $u \in V_{k-1}(s)$이고 (ii)가 성립한다.

거꾸로 (i), (ii)가 성립하면 (2)에 의해 $v$에 도달할 수 있고 $d(s, v) \le (k - 1) + 1 = k$이다. (i)에 의해 $d(s, v)$는 $0, \dots, k - 1$이 아니므로 $d(s, v) = k$이다.

$V_k(s) = \emptyset$이라 하자. $l > k$이고 $V_{l-1}(s) = \emptyset$이면 (ii)에 맞는 $u$가 없으므로 $V_l(s) = \emptyset$이다. $l$에 대한 [[mathematical-induction|귀납법]]으로 $k$보다 큰 모든 $l$에서 $V_l(s) = \emptyset$이다.

**(4)** $w$의 앞부분이 $s$에서 $w(i)$로 가는 길이 $i$인 걸음이므로 $d(s, w(i)) \le i$이고, 뒷부분이 $w(i)$에서 $v$로 가는 길이 $k - i$인 걸음이므로 $d(w(i), v) \le k - i$이다. (2)에 의해
$$
\begin{aligned}
k = d(s, v) &\le d(s, w(i)) + d(w(i), v) \\
&\le d(s, w(i)) + (k - i)
\end{aligned}
$$
이므로 $d(s, w(i)) \ge i$이다. 따라서 $d(s, w(i)) = i$이다. $i \le j$이면 가운데 토막이 길이 $j - i$인 걸음이므로 $d(w(i), w(j)) \le j - i$이다. (2)에 의해 $j = d(s, w(j)) \le i + d(w(i), w(j))$이므로 등호가 성립한다. $w(i) = w(j)$이면 $i = d(s, w(i)) = d(s, w(j)) = j$이므로 $w$는 단사이다.

**(5)** [[adjacency-list|인접 목록]]의 (3)에 의해 $D$에서 $s$에서 $v$로 가는 길이 $k$인 걸음이 있으면 $D^r$에서 $v$에서 $s$로 가는 길이 $k$인 걸음이 있고, $(D^r)^r = D$이므로 거꾸로도 그렇다. 두 쪽의 길이 전체의 집합이 같으므로 최소 원소도 같다. 그래프이면 같은 항목의 (5)에 의해 $(D_G)^r = D_G$이다.
:::

## 예시와 반례

:::example[일곱 꼭짓점의 유향그래프의 층]
화살표가 $(1,2)$, $(1,3)$, $(2,4)$, $(3,2)$, $(3,5)$, $(4,3)$, $(4,6)$, $(5,6)$, $(7,5)$인 유향그래프 $D_0$에서 $s = 1$로 둡시다. (3)을 차례로 씁니다.

| $k$ | $V_k(1)$ | 까닭 |
|---|---|---|
| $0$ | $\{1\}$ | 시작 |
| $1$ | $\{2, 3\}$ | $1$에서 $2$, $3$으로 |
| $2$ | $\{4, 5\}$ | $2$에서 $4$로, $3$에서 $5$로 |
| $3$ | $\{6\}$ | $4$와 $5$에서 $6$으로 |
| $4$ | $\emptyset$ | $6$에서 나가는 것이 없음 |

$3$에서 $2$로 가는 화살표도 있지만 $2$는 이미 첫째 층에 있으므로 둘째 층에 들지 않습니다. 꼭짓점 $7$은 어느 층에도 없습니다. $7$로 들어오는 화살표가 없기 때문에 $1$에서 도달할 수 없습니다.

$1$에서 $6$으로 가는 길이 $3$인 걸음은 $1, 2, 4, 6$과 $1, 3, 5, 6$ 둘입니다. 둘 다 층을 하나씩 내려갑니다. 걸음 $1, 3, 2, 4, 6$은 길이가 $4$이고, $3$에서 $2$로 갈 때 같은 층에 머뭅니다.
:::

:::counterexample[가는 거리와 돌아오는 거리가 다른 예]
화살표가 $(1, 2)$, $(2, 3)$, $(3, 1)$이면 $d(1, 2) = 1$이지만 $d(2, 1) = 2$입니다. $2$에서 $1$로 가려면 $3$을 지나야 합니다. (5)는 같은 유향그래프에서 두 거리가 같다는 말이 아니라, 화살표를 모두 뒤집은 유향그래프와 견주는 말입니다.
:::

:::counterexample[i 번째 꼭짓점의 거리가 i 이지 않은 걸음]
(4)는 가장 짧은 걸음에 대한 것입니다. 화살표가 $(1, 2)$, $(2, 3)$, $(1, 3)$일 때 걸음 $1, 2, 3$은 단사이지만 $d(1, 3) = 1$이므로 둘째 꼭짓점 $w(2) = 3$의 거리는 $2$가 아닙니다.
:::

## 확인 질문

:::check[꼭짓점이 $n$개인 유향그래프에서 거리가 꼭 $n - 1$인 두 꼭짓점이 있을 수 있나요?]
있습니다. 화살표가 $(1, 2), (2, 3), \dots, (n-1, n)$뿐이면 $1$에서 $n$으로 가는 걸음은 $1, 2, \dots, n$ 하나이므로 $d(1, n) = n - 1$입니다. $n = 1$이면 $d(1, 1) = 0$입니다.
:::

:::check[$(u, v) \in E$이고 $s$에서 $u$에 도달할 수 있으면 $d(s, v)$는 $d(s, u) + 1$이거나 $d(s, u)$인가요?]
아닙니다. 더 작을 수도 있습니다. (2)는 $d(s, v) \le d(s, u) + 1$만 말합니다. 위의 $D_0$에서 화살표 $(4, 3)$을 보면 $d(1, 4) = 2$인데 $d(1, 3) = 1$입니다. 그래프에서 온 $D_G$라면 $(v, u)$도 화살표이므로 두 거리의 차는 $1$ 이하입니다.
:::
