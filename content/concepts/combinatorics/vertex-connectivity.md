---
title: 꼭짓점 연결도
title_en: Vertex Connectivity
aliases: [꼭짓점 연결도, 연결도, k-연결, k-연결 그래프, 꼭짓점 절단 집합, 가르는 집합, vertex connectivity, connectivity, k-connected, vertex cut, cutset, separating set]
kind: definition
field: combinatorics
msc: ["05C40"]
level: undergrad
summary: 지우면 남은 그래프가 연결 그래프가 아니게 되는 꼭짓점의 집합을 꼭짓점 절단 집합이라 하고, 꼭짓점이 k + 1 개 이상이며 꼭짓점을 k − 1 개 이하로 지워서는 연결이 끊기지 않는 그래프를 k-연결이라 한다. 그래프가 k-연결인 가장 큰 k 가 꼭짓점 연결도 κ(G) 이다. 꼭짓점 절단 집합이 있으면 κ(G) 는 그 원소의 개수의 최솟값이고, 절단 집합이 없는 것은 정확히 완전그래프일 때이며 그때 κ(G) 는 꼭짓점의 개수보다 1 작다. 인접하지 않는 두 꼭짓점을 가르는 집합도 정의한다.
requires: [set, subset, set-operations, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, bipartite-graph]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.7 Connectivity, 첫 문단, Definition 5.7.1 과 그다음 문단, p.110 (cgt.txt:5098–5119); Definition 5.7.8, p.113 (cgt.txt:5225–5229)"
    checked: original
    note: "5.7절 첫 문단은 단순 그래프만 다룬다고 밝히고, 꼭짓점 하나를 지워 연결을 끊을 수 있으면 그 꼭짓점을 cutpoint 라 하며 그 그래프의 connectivity 가 1 이라고 적는다. Definition 5.7.1 은 연결 그래프에서 지우면 연결이 끊기는 꼭짓점의 집합을 cutset 이라 하고, 크기 k 인 cutset 이 있고 더 작은 것이 없으면 connectivity 가 k 라 한다. cutset 이 없고 꼭짓점이 둘 이상이면 connectivity 를 n − 1 로, 꼭짓점이 하나이면 정의하지 않으며, 연결 그래프가 아니면 0 으로 정하고, connectivity 가 k 이상인 것을 k-connected, connectivity 를 κ(G) 로 쓴다. 이 사이트는 κ(G) 를 'k-연결인 가장 큰 k' 로 정하고 꼭짓점 절단 집합을 연결 그래프가 아닐 때도 정의한다(그때 ∅ 이 절단 집합이다). 꼭짓점이 둘 이상이면 두 정의의 값이 같다는 것이 (1)의 (ii), (2)의 (ii), (3)이고, 꼭짓점이 하나인 그래프에서는 출처가 정하지 않은 값을 이 사이트는 κ(G) = 0 으로 둔다. 정의 다음 문단은 완전그래프에는 cutset 이 없고, 연결이고 완전그래프가 아니면 인접하지 않는 두 꼭짓점 밖의 n − 2 개를 지워 연결을 끊을 수 있어 connectivity 가 n − 2 이하이며, 그래서 connectivity 가 n − 1 인 것은 완전그래프뿐이라고 적는다. (3)과 (2)의 (ii)의 마지막 부등식이 같은 내용이다. 예시 '완전그래프의 꼭짓점 연결도'는 그 첫 문장의 경우이다. Definition 5.7.8 은 인접하지 않는 두 꼭짓점 v, w 에 대하여 지우면 v 와 w 가 다른 성분에 남는 cutset 을 v 와 w 의 separating set 이라 한다. (4)의 가르는 집합과 같은 뜻이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "10.1.4 The vertex-Menger theorem for undirected graphs, Definition 10.1.41, p.426 (g.txt:20718–20724); 10.1.3 The vertex-Menger theorem for directed graphs, Example 10.1.31, p.413 (g.txt:20039–20051)"
    checked: original
    note: "Definition 10.1.41 은 다중그래프의 두 꼭짓점 s, t 에 대하여 V \\ {s, t} 의 부분집합 W 로서 s 에서 t 로 가는 모든 경로가 W 의 꼭짓점을 지나는 것, 곧 V \\ W 위의 유도 부분그래프에 s 에서 t 로 가는 경로가 없는 것을 internal s-t-vertex-separator 라 한다. s 와 t 가 인접하지 않는 단순 그래프에서는 (4)의 가르는 집합과 같은 뜻이다. Example 10.1.31 은 유향 다중그래프에서 (a) ∅ 이 internal s-t-vertex-separator 인 것은 s 에서 t 로 가는 경로가 없을 때이고, (b) s 에서 t 로 가는 arc 가 없으면 V \\ {s, t} 가 internal s-t-vertex-separator 라고 적는다. (b)는 (4)의 (i)의 첫 문장과 같은 내용이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 국소 멩거 경우 (B) 통독, Guichard Case 2 와 Grinberg 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, $G[S]$와 $G - v$는 [[subgraph|부분그래프]]의 것이며, 걸음과 경로는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, "이어져 있다"와 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

**꼭짓점을 지운 그래프.** $S \subseteq V$이고 $S \ne V$이면 $V - S$는 $V$의 공집합이 아닌 부분집합이므로 $G[V - S]$가 정의된다. 이것을 $G$에서 $S$의 꼭짓점을 지운 그래프라 한다. $V \ne \{v\}$인 $v \in V$에 대하여 $G[V - \{v\}]$는 $G - v$이다.

**꼭짓점 절단 집합.** $V$의 부분집합 $S$가 $G$의 **꼭짓점 절단 집합**(vertex cut)인 것은 정확히 $S \ne V$이고 $G[V - S]$가 연결 그래프가 아닐 때이다. $G$가 연결 그래프가 아니면 $\emptyset$이 꼭짓점 절단 집합이다.

**$k$-연결.** $k \ge 0$이 정수라 하자. $G$가 **$k$-연결**($k$-connected)인 것은 정확히 $|V| \ge k + 1$이고, 원소의 개수가 $k - 1$ 이하인 $V$의 모든 부분집합 $S$에서 $G[V - S]$가 연결 그래프일 때이다. 이런 $S$는 $|S| \le k - 1 < |V|$이므로 $S \ne V$이다.

**꼭짓점 연결도.** $G$가 $k$-연결인 $0$ 이상인 정수 $k$ 가운데 가장 큰 것을 $G$의 **꼭짓점 연결도**(vertex connectivity)라 하고 $\kappa(G)$로 쓴다. 그런 $k$ 가운데 가장 큰 것이 있다는 것은 아래 (1)의 (i)이다.

**가르는 집합.** $v$, $w$가 서로 다르고 인접하지 않는 $G$의 꼭짓점이라 하자. $V - \{v, w\}$의 부분집합 $S$가 $v$와 $w$를 **가르는 집합**(separating set)인 것은 정확히 $v$와 $w$가 $G[V - S]$에서 이어져 있지 않을 때이다. ($v \in V - S$이므로 $G[V - S]$가 정의된다.)

다음이 성립한다.

1. (기본 성질)
   - (i) 모든 그래프는 $0$-연결이다. $0 \le j \le k$인 정수 $j$, $k$에 대하여 $G$가 $k$-연결이면 $j$-연결이다. $G$가 $k$-연결이면 $k \le |V| - 1$이다. 따라서 $\kappa(G)$가 있고 $0 \le \kappa(G) \le |V| - 1$이며, $0$ 이상인 정수 $k$에 대하여 $G$가 $k$-연결인 것은 정확히 $k \le \kappa(G)$일 때이다.
   - (ii) $G$가 $1$-연결인 것은 정확히 $|V| \ge 2$이고 $G$가 연결 그래프일 때이다. 따라서 $\kappa(G) = 0$인 것은 정확히 $|V| = 1$이거나 $G$가 연결 그래프가 아닐 때이다.
2. (꼭짓점 절단 집합과 꼭짓점 연결도)
   - (i) $S$가 $G$의 꼭짓점 절단 집합이면 $|S| \le |V| - 2$이다. $k \ge 0$인 정수 $k$에 대하여 $G$가 $k$-연결인 것은 정확히 $|V| \ge k + 1$이고 $G$의 모든 꼭짓점 절단 집합이 원소를 $k$개 이상 가질 때이다.
   - (ii) $G$에 꼭짓점 절단 집합이 있으면, 원소의 개수가 가장 작은 꼭짓점 절단 집합이 있고 $\kappa(G)$는 그 원소의 개수와 같다. 이때 $\kappa(G) \le |V| - 2$이다.
3. (완전그래프) $u$, $w$가 서로 다르고 인접하지 않는 $G$의 꼭짓점이면 $V - \{u, w\}$는 꼭짓점 절단 집합이다. $G$에 꼭짓점 절단 집합이 없는 것은 정확히 $G$가 $V$ 위의 완전그래프일 때이다. $\kappa(G) = |V| - 1$인 것도 정확히 $G$가 $V$ 위의 완전그래프일 때이다. 특히 자연수 $n$에 대하여 $\kappa(K_n) = n - 1$이다.
4. (가르는 집합) $v$, $w$가 서로 다르고 인접하지 않는 $G$의 꼭짓점이라 하자.
   - (i) $V - \{v, w\}$는 $v$와 $w$를 가르는 집합이다. $v$와 $w$를 가르는 집합은 꼭짓점 절단 집합이다.
   - (ii) 거꾸로 $S$가 꼭짓점 절단 집합이면, 서로 다르고 인접하지 않는 꼭짓점 $x, y \in V - S$로서 $S$가 $x$와 $y$를 가르는 집합인 것이 있다.
   - (iii) $G$가 $k$-연결이면 $v$와 $w$를 가르는 집합은 모두 원소를 $k$개 이상 갖는다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 3, 4(아래로 유계인 정수의 집합의 최소 원소, 위로 유계인 정수의 집합의 최대 원소)를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, complete graphs and $K_n$ are as in the entry on graphs; $G[S]$ and $G - v$ are as in the entry on subgraphs; walks and paths are as in the entry on walks and paths in a graph; "joined" and connected graphs are as in the entry on connected graphs and components. The number of elements $|A|$ is as in the entry on the uniqueness of the number of elements. Below, $G = (V, E)$ is a graph.

**Deleting vertices.** If $S \subseteq V$ and $S \ne V$, then $V - S$ is a nonempty subset of $V$, so $G[V - S]$ is defined. We call it the graph obtained from $G$ by deleting the vertices of $S$. For $v \in V$ with $V \ne \{v\}$, $G[V - \{v\}]$ is $G - v$.

**Vertex cut.** A subset $S$ of $V$ is a **vertex cut** of $G$ exactly when $S \ne V$ and $G[V - S]$ is not connected. If $G$ is not connected, then $\emptyset$ is a vertex cut.

**$k$-connected.** Let $k \ge 0$ be an integer. $G$ is **$k$-connected** exactly when $|V| \ge k + 1$ and $G[V - S]$ is connected for every subset $S$ of $V$ with at most $k - 1$ elements. Such an $S$ satisfies $|S| \le k - 1 < |V|$, so $S \ne V$.

**Vertex connectivity.** The largest integer $k \ge 0$ for which $G$ is $k$-connected is called the **vertex connectivity** of $G$ and is written $\kappa(G)$. That a largest such $k$ exists is (1)(i) below.

**Separating set.** Let $v$, $w$ be distinct non-adjacent vertices of $G$. A subset $S$ of $V - \{v, w\}$ is a **separating set** for $v$ and $w$ exactly when $v$ and $w$ are not joined in $G[V - S]$. (Since $v \in V - S$, $G[V - S]$ is defined.)

The following hold.

1. (Basic properties)
   - (i) Every graph is $0$-connected. For integers $0 \le j \le k$, if $G$ is $k$-connected then it is $j$-connected. If $G$ is $k$-connected then $k \le |V| - 1$. Hence $\kappa(G)$ exists, $0 \le \kappa(G) \le |V| - 1$, and for an integer $k \ge 0$, $G$ is $k$-connected exactly when $k \le \kappa(G)$.
   - (ii) $G$ is $1$-connected exactly when $|V| \ge 2$ and $G$ is connected. Hence $\kappa(G) = 0$ exactly when $|V| = 1$ or $G$ is not connected.
2. (Vertex cuts and vertex connectivity)
   - (i) If $S$ is a vertex cut of $G$, then $|S| \le |V| - 2$. For an integer $k \ge 0$, $G$ is $k$-connected exactly when $|V| \ge k + 1$ and every vertex cut of $G$ has at least $k$ elements.
   - (ii) If $G$ has a vertex cut, then there is a vertex cut with the fewest elements, and $\kappa(G)$ equals its number of elements. In that case $\kappa(G) \le |V| - 2$.
3. (Complete graphs) If $u$, $w$ are distinct non-adjacent vertices of $G$, then $V - \{u, w\}$ is a vertex cut. $G$ has no vertex cut exactly when $G$ is the complete graph on $V$. Also $\kappa(G) = |V| - 1$ exactly when $G$ is the complete graph on $V$. In particular $\kappa(K_n) = n - 1$ for every natural number $n$.
4. (Separating sets) Let $v$, $w$ be distinct non-adjacent vertices of $G$.
   - (i) $V - \{v, w\}$ is a separating set for $v$ and $w$. Every separating set for $v$ and $w$ is a vertex cut.
   - (ii) Conversely, if $S$ is a vertex cut, there are distinct non-adjacent vertices $x, y \in V - S$ such that $S$ is a separating set for $x$ and $y$.
   - (iii) If $G$ is $k$-connected, every separating set for $v$ and $w$ has at least $k$ elements.

In the proofs we use, for integer arithmetic and order, (Z1) of the entry on prime numbers, the accepted laws of arithmetic, (Z5)–(Z7), (L1)–(L3) and statements 3 and 4 (least elements of sets of integers bounded below, greatest elements of sets bounded above) of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

연결 그래프가 얼마나 "튼튼하게" 이어져 있는지를 재는 한 가지 방법은 꼭짓점을 몇 개 지워야 끊어지는지 보는 것입니다. 꼭짓점을 $k - 1$개 이하로 어떻게 지워도 남은 그래프가 연결 그래프이면 $k$-연결이라 하고, 그런 $k$ 가운데 가장 큰 것이 꼭짓점 연결도입니다. 연결 그래프가 아니면 하나도 지우지 않아도 이미 끊어져 있으므로 꼭짓점 연결도가 $0$입니다.

완전그래프는 어떤 꼭짓점을 지워도 남은 것이 완전그래프이므로 끊을 수 없습니다. 그래서 "끊기는 데 필요한 꼭짓점의 최소 개수"라는 말만으로는 완전그래프의 값을 정할 수 없고, 정의에 꼭짓점의 개수 조건 $|V| \ge k + 1$을 넣어 $\kappa(K_n) = n - 1$이 되게 합니다((3)). 이 조건이 없으면 완전그래프는 모든 $k$에서 $k$-연결이 되어 가장 큰 $k$가 없습니다. 완전그래프가 아니면 인접하지 않는 두 꼭짓점 밖을 모두 지워 끊을 수 있으므로, 꼭짓점 연결도는 원소의 개수가 가장 작은 절단 집합의 크기와 같습니다((2)의 (ii)).

## 증명

:::idea
모든 진술은 정의를 풀어 쓴 것이다. 꼭짓점 연결도가 있다는 것은 "$k$-연결인 $k$"의 집합이 $0$을 품고 $|V| - 1$ 이하라는 것과 정렬 원리의 최대 원소로 얻는다. 절단 집합이 있을 때의 값은 절단 집합의 원소의 개수 전체에서 정렬 원리의 최소 원소를 잡아 얻는다. 꼭짓점을 하나씩 고르지 않는다.
:::

:::proof
이 증명에서 "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을 뜻한다. [[graph|그래프]]의 정의에 의해 $V$는 공집합이 아닌 유한집합이고, $V$의 부분집합은 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. $S \subseteq V$이면 [[disjoint-union-count]]의 2에 의해 $|V - S| = |V| - |S|$이다.

**(1)의 증명.** (i): $V$는 공집합이 아니므로 [[finite-set|유한집합]]의 (F2)에 의해 $|V| \ne 0$이고, $|V| \ge 0$이므로 (Z5)와 (Z1)에 의해 $|V| \ge 1 = 0 + 1$이다. 원소의 개수는 $0$ 이상이므로 원소의 개수가 $-1$ 이하인 부분집합은 없다. 따라서 $G$는 $0$-연결이다. $0 \le j \le k$이고 $G$가 $k$-연결이면 $|V| \ge k + 1 \ge j + 1$이고, $|S| \le j - 1$이면 $|S| \le k - 1$이므로 $G[V - S]$는 연결 그래프이다. 따라서 $G$는 $j$-연결이다. $G$가 $k$-연결이면 $|V| \ge k + 1$이므로 (Z7)에 의해 $k \le |V| - 1$이다.

$G$가 $k$-연결인 $0$ 이상인 정수 $k$ 전체의 집합을 $K$라 하자. $0 \in K$이므로 $K$는 공집합이 아니고, $K$의 원소는 모두 $|V| - 1$ 이하이므로 $K$는 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 $K$에는 최대 원소가 있고, 그것이 $\kappa(G)$이다. $0 \le \kappa(G) \le |V| - 1$이다. $k \ge 0$이 정수이고 $G$가 $k$-연결이면 $k \in K$이므로 $k \le \kappa(G)$이다. 거꾸로 $0 \le k \le \kappa(G)$이면 $G$는 $\kappa(G)$-연결이므로 위의 둘째 문장에 의해 $k$-연결이다.

(ii): 원소의 개수가 $0$ 이하인 $V$의 부분집합 $S$는 (L2)에 의해 $|S| = 0$이고 (F2)에 의해 $S = \emptyset$이다. $G[V - \emptyset] = G[V] = G$이다(부분그래프의 (3)). 따라서 $G$가 $1$-연결인 것은 정확히 $|V| \ge 2$이고 $G$가 연결 그래프일 때이다. (i)에 의해 $\kappa(G) \ge 1$인 것은 정확히 $G$가 $1$-연결일 때이므로, $\kappa(G) = 0$인 것은 정확히 $|V| \ge 2$가 아니거나 $G$가 연결 그래프가 아닐 때이고, $|V| \ge 1$이므로 $|V| \ge 2$가 아닌 것은 (Z1)에 의해 $|V| = 1$일 때이다.

**(2)의 증명.** (i): $S$가 꼭짓점 절단 집합이면 $V - S$는 공집합이 아니므로 $|V - S| \ge 1$이다. $|V - S| = 1$이면 $G[V - S]$는 꼭짓점이 하나인 그래프이고 성분의 (5)에 의해 연결 그래프이므로, $S$가 절단 집합이라는 것에 어긋난다. 따라서 (Z1)에 의해 $|V| - |S| = |V - S| \ge 2$이고 $|S| \le |V| - 2$이다.

$G$가 $k$-연결이고 $S$가 꼭짓점 절단 집합이며 $|S| \le k - 1$이면, 정의에 의해 $G[V - S]$는 연결 그래프여야 하므로 어긋난다. 따라서 모든 꼭짓점 절단 집합은 원소를 $k$개 이상 갖는다. 거꾸로 $|V| \ge k + 1$이고 모든 꼭짓점 절단 집합이 원소를 $k$개 이상 갖는다고 하자. $|S| \le k - 1$이면 $S \ne V$이고($|S| < |V|$), $G[V - S]$가 연결 그래프가 아니라면 $S$는 원소가 $k - 1$개 이하인 꼭짓점 절단 집합이 되어 어긋난다. 따라서 $G$는 $k$-연결이다.

(ii): 꼭짓점 절단 집합의 원소의 개수 전체의 집합을 $L$이라 하자. $L$은 공집합이 아니고 원소는 모두 $0$ 이상이므로 정렬 원리의 3에 의해 최소 원소 $m$이 있고, $|S_0| = m$인 꼭짓점 절단 집합 $S_0$이 있다. (i)에 의해 $m \le |V| - 2$이므로 $|V| \ge m + 2 \ge m + 1$이고, 모든 꼭짓점 절단 집합은 원소를 $m$개 이상 가지므로 (i)에 의해 $G$는 $m$-연결이다. 한편 $|S_0| = m = (m + 1) - 1$이므로 (i)에 의해 $G$는 $(m + 1)$-연결이 아니다. (1)의 (i)에 의해 $m \le \kappa(G)$이고 $m + 1 \le \kappa(G)$가 아니므로, (Z5)와 (Z1)에 의해 $\kappa(G) = m$이다. $m \le |V| - 2$이다.

**(3)의 증명.** $u \ne w$이고 $\{u, w\} \notin E$라 하자. $S = V - \{u, w\}$이면 $u \notin S$이므로 $S \ne V$이고, $V - S = \{u, w\}$이다. $G[\{u, w\}]$의 변은 원소를 $2$개 갖는 $\{u, w\}$의 부분집합으로서 $E$에 속하는 것인데 그런 집합은 $\{u, w\}$뿐이고 $\{u, w\} \notin E$이므로, $G[\{u, w\}]$는 꼭짓점이 둘인 변이 없는 그래프이다. 성분의 (5)에 의해 이것은 연결 그래프가 아니므로 $S$는 꼭짓점 절단 집합이다.

$G$가 $V$ 위의 완전그래프이고 $S \ne V$라 하자. $V - S$의 서로 다른 두 꼭짓점 $x$, $y$는 [[graph|그래프]]의 (4)의 (iii)에 의해 $G$에서 인접하고 $\{x, y\} \subseteq V - S$이므로 $\{x, y\}$는 $G[V - S]$의 변이다. 같은 (4)의 (iii)에 의해 $G[V - S]$는 $V - S$ 위의 완전그래프이고, 성분의 (5)에 의해 연결 그래프이다. 따라서 꼭짓점 절단 집합이 없다. 거꾸로 $G$가 $V$ 위의 완전그래프가 아니면 그래프의 (4)의 (iii)에 의해 서로 다르고 인접하지 않는 두 꼭짓점이 있고, 첫 문장에 의해 꼭짓점 절단 집합이 있다.

$G$가 완전그래프이면 꼭짓점 절단 집합이 없으므로 $k = |V| - 1$에서 (2)의 (i)의 조건이 성립하고($|V| \ge k + 1$이며 모든 꼭짓점 절단 집합에 대한 조건은 저절로 참이다), $G$는 $(|V| - 1)$-연결이다. (1)의 (i)에 의해 $|V| - 1 \le \kappa(G) \le |V| - 1$이므로 (L2)에 의해 $\kappa(G) = |V| - 1$이다. $G$가 완전그래프가 아니면 꼭짓점 절단 집합이 있으므로 (2)의 (ii)에 의해 $\kappa(G) \le |V| - 2 < |V| - 1$이다((L3)). $K_n$은 $\{1, \dots, n\}$ 위의 완전그래프이고 (F2)에 의해 꼭짓점이 $n$개이므로 $\kappa(K_n) = n - 1$이다.

**(4)의 증명.** (i): $V - \{v, w\}$가 $v$와 $w$를 가르는 집합이라는 것은 (3)의 증명의 첫 문단에서 본 것처럼 $G[\{v, w\}]$가 변이 없는 그래프이고, 성분의 (5)에 의해 그 연결 성분이 $\{v\}$와 $\{w\}$이기 때문이다. $S$가 $v$와 $w$를 가르면 $v \notin S$이므로 $S \ne V$이고, $G[V - S]$의 두 꼭짓점 $v$, $w$가 이어져 있지 않으므로 $G[V - S]$는 연결 그래프가 아니다.

(ii): $S$가 꼭짓점 절단 집합이면 $G[V - S]$가 연결 그래프가 아니므로, $G[V - S]$에서 이어져 있지 않은 $x, y \in V - S$가 있다. 걸음의 (1)의 (ii)에 의해 $x$는 $x$ 자신과 이어져 있으므로 $x \ne y$이다. $\{x, y\} \in E$라면 $\{x, y\} \subseteq V - S$이므로 $\{x, y\}$는 $G[V - S]$의 변이고 걸음의 (1)의 (iii)에 의해 $x$와 $y$가 $G[V - S]$에서 이어져 있게 되어 어긋난다. 따라서 $x$와 $y$는 인접하지 않는다. $S \subseteq V - \{x, y\}$이므로 $S$는 $x$와 $y$를 가르는 집합이다.

(iii): $S$가 $v$와 $w$를 가르면 (i)에 의해 꼭짓점 절단 집합이고, $G$가 $k$-연결이므로 (2)의 (i)에 의해 $|S| \ge k$이다.
:::

## 예시와 반례

:::example[완전그래프의 꼭짓점 연결도]
(3)에 의해 $\kappa(K_1) = 0$, $\kappa(K_2) = 1$, $\kappa(K_3) = 2$입니다. $K_1$은 꼭짓점이 하나이므로 (1)의 (ii)에서도 $\kappa(K_1) = 0$이 나옵니다. $K_2$는 연결 그래프이고 꼭짓점이 둘이므로 $1$-연결이지만, $2$-연결이려면 꼭짓점이 $3$개 이상이어야 하므로 $2$-연결이 아닙니다. $K_2$에서 꼭짓점 하나를 지우면 꼭짓점 하나인 그래프가 남아 연결 그래프이므로, $K_2$를 끊는 꼭짓점의 집합은 없습니다.
:::

:::example[완전 이분 그래프 $K_{2,3}$]
[[bipartite-graph|이분 그래프]]의 $K_{2,3}$은 꼭짓점이 $1, 2, 3, 4, 5$이고 $\{1, 2\}$의 꼭짓점과 $\{3, 4, 5\}$의 꼭짓점이 모두 변으로 이어진 그래프입니다. $\{1, 2\}$를 지우면 $3, 4, 5$만 남고 그 사이에는 변이 없으므로 연결 그래프가 아닙니다. 따라서 $\{1, 2\}$는 꼭짓점 절단 집합입니다. 원소가 $1$개 이하인 집합으로는 끊을 수 없습니다. 아무것도 지우지 않으면 $3$, $4$, $5$는 모두 $1$과 인접하고 $2$는 $3$과 인접하므로 연결 그래프입니다. $1$을 지우면 남은 꼭짓점이 모두 $2$와 인접하거나 $2$ 자신이고, $2$를 지울 때도 같습니다. $3$을 지우면 $1, 4, 2, 5, 1$로 모두 이어집니다. $4$나 $5$를 지울 때도 같습니다. 따라서 원소의 개수가 가장 작은 꼭짓점 절단 집합은 원소가 $2$개이고, (2)의 (ii)에 의해 $\kappa(K_{2,3}) = 2$입니다.
:::

:::counterexample[극소인 절단 집합이 가장 작은 것은 아닐 수 있다]
꼭짓점이 $1, 2, 3, 4, 5$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{2, 4\}$, $\{3, 5\}$, $\{4, 5\}$인 그래프를 봅시다. $\{3, 4\}$를 지우면 남은 변은 $\{1, 2\}$뿐이어서 $5$가 떨어지므로 $\{3, 4\}$는 꼭짓점 절단 집합입니다. 그 진부분집합 $\emptyset$, $\{3\}$, $\{4\}$는 절단 집합이 아닙니다. 원래 그래프는 $1, 2, 3, 5, 4$가 경로이므로 연결 그래프이고, $3$을 지우면 $1, 2, 4, 5$가, $4$를 지우면 $1, 2, 3, 5$가 경로로 이어집니다. 그런데 $\{2\}$를 지우면 $1$이 떨어지므로 $\{2\}$도 절단 집합이고, 꼭짓점 연결도는 $1$입니다. 더 줄일 수 없는 절단 집합이라고 해서 원소의 개수가 가장 작은 것은 아닙니다. (2)의 (ii)의 최소는 포함 관계가 아니라 원소의 개수에 관한 것입니다.
:::

## 확인 질문

:::check[변이 없는 그래프의 꼭짓점 연결도는 얼마인가?]
꼭짓점이 하나이면 (1)의 (ii)에 의해 $0$입니다. 꼭짓점이 둘 이상이면 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 연결 그래프가 아니므로 역시 $0$이고, $\emptyset$이 꼭짓점 절단 집합입니다.
:::

:::check[$\kappa(G) \ge 1$인 그래프는 어떤 그래프인가?]
(1)의 (i)과 (ii)에 의해 꼭짓점이 둘 이상인 연결 그래프입니다. 꼭짓점이 하나인 그래프는 연결 그래프이지만 $\kappa(G) = 0$입니다.
:::
