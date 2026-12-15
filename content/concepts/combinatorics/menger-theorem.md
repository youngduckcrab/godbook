---
title: 멩거 정리
title_en: Menger's Theorem
aliases: [멩거 정리, 멩거의 정리, 멩거 정리의 전역형, Menger's theorem, global Menger theorem]
kind: theorem
field: combinatorics
msc: ["05C40"]
level: undergrad
summary: 꼭짓점이 k + 1 개 이상인 그래프가 k-연결인 것은 정확히 서로 다른 두 꼭짓점마다 그 둘을 잇는 내부 서로소인 경로가 k 개 있을 때이다. 인접하지 않는 두 꼭짓점에는 국소 멩거 정리를 쓰고, 인접한 두 꼭짓점에는 그 변을 지운 그래프에서 경로 k − 1 개를 찾아 변 하나로 된 경로를 더한다. 따라서 꼭짓점이 둘 이상이면 꼭짓점 연결도는 모든 두 꼭짓점 사이에 놓을 수 있는 내부 서로소인 경로의 개수 가운데 가장 큰 것이다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, tree, bipartite-graph, vertex-connectivity, local-menger-theorem]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.7 Connectivity, Theorem 5.7.7, p.113 (cgt.txt:5220–5222); Proof of Menger's Theorem (5.7.7), p.115 (cgt.txt:5292–5311)"
    checked: original
    note: "Theorem 5.7.7 은 꼭짓점이 k + 1 개 이상인 그래프가 k-connected 인 것은 정확히 모든 두 꼭짓점 사이에 서로 internally disjoint 인 경로가 k 개 있을 때라고 진술한다. (1)과 같은 진술이다. 증명의 앞 절반은 크기 k − 1 이하인 cutset 으로 끊어진 두 꼭짓점의 경로가 모두 그 cutset 을 지나야 한다는 것으로, 이 항목의 (1)의 '⇐' 쪽 증명과 같다. 뒤 절반은 인접하지 않는 두 꼭짓점에 Theorem 5.7.9 를 쓰고, 변 e 로 이어진 두 꼭짓점에서는 G − e 에서 크기 k − 2 이하인 separating set S 가 있다고 하여 G − e − S 의 성분이 정확히 둘이고 꼭짓점이 k + 1 − (k − 2) = 3 개 이상이므로 한 성분에 꼭짓점이 둘 이상 있다는 것으로 모순을 끌어낸다. 이 항목의 증명이 같은 길을 가며, '성분이 정확히 둘' 은 나무의 (1)로, '일반성을 잃지 않고 u 와 w 가 한 성분에 있다' 는 꼭짓점이 둘 이상인 성분의 원래 끝점 b 와 다른 끝점 c 로 나누어 적는다. 출처는 Theorem 5.7.7 을 k ≥ 0 의 범위를 밝히지 않고 적는다. 이 사이트는 k = 0 을 (1)에서 함께 다룬다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "10.1.4 The vertex-Menger theorem for undirected graphs, Theorem 10.1.42, p.426 (g.txt:20726–20730)"
    checked: original
    note: "Theorem 10.1.42 는 s 와 t 를 잇는 변이 없다는 가정 아래의 국소형이다. 전역형인 (1)과 (2)는 이 절에 진술로 나오지 않는다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 국소 멩거 경우 (B) 통독, Guichard Case 2 와 Grinberg 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접은 [[graph|그래프]]의 것이고, $G[S]$와 $G - e$는 [[subgraph|부분그래프]]의 것이다. 경로는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, $k$-연결, 꼭짓점 절단 집합, 가르는 집합, $\kappa(G)$는 [[vertex-connectivity|꼭짓점 연결도]]의 것이며, 안쪽 꼭짓점, 내부 서로소, $\kappa_G(v, w)$는 [[local-menger-theorem|국소 멩거 정리]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

다음이 성립한다.

1. (멩거 정리) $k \ge 0$이 정수이고 $|V| \ge k + 1$이라 하자. $G$가 $k$-연결인 것은 정확히 서로 다른 모든 두 꼭짓점 $u$, $w$에 대하여, $u$에서 $w$로 가는 경로들의 내부 서로소인 집합으로서 원소를 정확히 $k$개 갖는 것이 있을 때이다.
2. (인접한 두 꼭짓점) $k \ge 1$이고 $G$가 $k$-연결이며 $e = \{u, w\} \in E$이면, $G - e$에서 $u$와 $w$는 인접하지 않고, $G - e$에서 $u$와 $w$를 가르는 집합은 모두 원소를 $k - 1$개 이상 갖는다.
3. (꼭짓점 연결도) $|V| \ge 2$이면 $\kappa(G)$는 다음 조건을 만족하는 $0$ 이상인 정수 $k$ 가운데 가장 큰 것이다: 서로 다른 모든 두 꼭짓점 $u$, $w$에 대하여, $u$에서 $w$로 가는 경로들의 내부 서로소인 집합으로서 원소를 정확히 $k$개 갖는 것이 있다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 4를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and adjacency are as in the entry on graphs; $G[S]$ and $G - e$ are as in the entry on subgraphs. Paths are as in the entry on walks and paths in a graph; $k$-connected, vertex cuts, separating sets and $\kappa(G)$ are as in the entry on vertex connectivity; internal vertices, internally disjoint and $\kappa_G(v, w)$ are as in the entry on the local Menger theorem. Below, $G = (V, E)$ is a graph.

The following hold.

1. (Menger's theorem) Let $k \ge 0$ be an integer and $|V| \ge k + 1$. $G$ is $k$-connected exactly when, for any two distinct vertices $u$, $w$, there is an internally disjoint set of paths from $u$ to $w$ with exactly $k$ elements.
2. (Two adjacent vertices) If $k \ge 1$, $G$ is $k$-connected and $e = \{u, w\} \in E$, then $u$ and $w$ are not adjacent in $G - e$, and every separating set for $u$ and $w$ in $G - e$ has at least $k - 1$ elements.
3. (Vertex connectivity) If $|V| \ge 2$, then $\kappa(G)$ is the largest integer $k \ge 0$ satisfying: for any two distinct vertices $u$, $w$ there is an internally disjoint set of paths from $u$ to $w$ with exactly $k$ elements.

In the proofs we use, for integer arithmetic and order, (Z1) of the entry on prime numbers, the accepted laws of arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 4 of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

[[local-menger-theorem|국소 멩거 정리]]는 인접하지 않는 두 꼭짓점 사이의 경로를 가르는 집합으로 셉니다. 그래프 전체가 $k$-연결이라는 것은 꼭짓점을 $k - 1$개 이하로 지워서는 끊어지지 않는다는 것이므로, 인접하지 않는 두 꼭짓점을 가르는 집합은 원소가 $k$개 이상이고, 국소 멩거 정리에 의해 그 둘 사이에 내부 서로소인 경로가 $k$개 있습니다.

인접한 두 꼭짓점 $u$, $w$는 가를 수 없으므로 국소 멩거 정리를 바로 쓸 수 없습니다. 그 사이의 변 $e$ 자체가 안쪽 꼭짓점이 없는 경로 하나이므로, $e$를 지운 그래프에서 경로를 $k - 1$개 찾으면 됩니다. $e$를 지운 그래프에서 $u$와 $w$를 꼭짓점 $k - 2$개 이하로 가를 수 있다면, 그 꼭짓점들을 지운 원래 그래프에서 $e$는 두 덩어리를 잇는 유일한 다리이고, 꼭짓점이 둘 이상인 덩어리에서 $e$의 끝점을 하나 더 지우면 원래 그래프를 꼭짓점 $k - 1$개 이하로 끊을 수 있게 됩니다((2)). 거꾸로 경로가 $k$개씩 있으면 꼭짓점을 $k - 1$개 이하로 지워서는 어느 두 꼭짓점도 떼어 놓을 수 없습니다.

## 증명

:::idea
(1)의 "$\Leftarrow$"는 [[local-menger-theorem|국소 멩거 정리]]의 (3)이다. 꼭짓점 절단 집합 $S$가 있으면 $S$가 가르는 두 꼭짓점을 잡고 경로의 개수를 $|S|$로 누른다. "$\Rightarrow$"에서 인접하지 않는 두 꼭짓점에는 국소 멩거 정리의 (4)를 쓰고, 인접한 두 꼭짓점에는 (2)를 보인 뒤 $G - e$에서 국소 멩거 정리를 쓴다. (2)는 [[tree|나무]]의 (1)로 $e$가 다리라는 것과 성분이 둘이라는 것을 얻는다.
:::

:::proof
이 증명에서 "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "연결도의 (n)"은 [[vertex-connectivity|꼭짓점 연결도]]의 (n)을, "국소 멩거의 (n)"은 [[local-menger-theorem|국소 멩거 정리]]의 (n)을 뜻한다.

**(2)의 증명.** $G' = G - e = (V, E - \{e\})$라 하자. $\{u, w\} = e \notin E - \{e\}$이므로 $u$와 $w$는 $G'$에서 인접하지 않는다. $T$가 $G'$에서 $u$와 $w$를 가르는 집합이고 $|T| \le k - 2$라 하고 어긋남을 이끌어 내자. $T \subseteq V - \{u, w\}$이고 $|T| \le k - 1$이므로 $G$가 $k$-연결이라는 것에 의해 $L = G[V - T]$는 연결 그래프이다. $e \subseteq V - T$이므로 $e$는 $L$의 변이고, $L - e$의 변 집합은 $\{f \in E : f \subseteq V - T\} - \{e\} = \{f \in E - \{e\} : f \subseteq V - T\}$, 곧 $G'[V - T]$의 변 집합이다. 따라서 $L - e = G'[V - T]$이고, $u$와 $w$는 $L - e$에서 이어져 있지 않다.

[[tree|나무]]의 (1)의 (i)에 의해 $e$는 $L$의 어떤 사이클도 지나지 않는 변이고, 같은 (1)의 (ii)에 의해 $|\mathcal{C}_{L - e}| = |\mathcal{C}_L| + 1 = 2$이다($L$이 연결 그래프이므로 성분의 (5)에 의해 $|\mathcal{C}_L| = 1$). $[u]_{L - e} \ne [w]_{L - e}$이므로 $\mathcal{C}_{L - e} = \{[u]_{L - e}, [w]_{L - e}\}$이고, 성분의 (2)에 의해 이 둘은 서로소이고 합집합이 $V - T$이다. [[disjoint-union-count]]의 2에 의해 $|V - T| = |V| - |T| \ge (k + 1) - (k - 2) = 3$이므로, disjoint-union-count 의 1에 의해 두 성분 가운데 원소가 $2$개 이상인 것이 있다. 그것을 $[b]_{L - e}$($b \in \{u, w\}$)라 하고, $c$를 $u$, $w$ 가운데 $b$가 아닌 것이라 하자. $[b]_{L - e}$의 원소 가운데 $b$가 아닌 것 $z$가 있다.

$T' = T \cup \{b\}$라 하면 $|T'| \le k - 1$이고 $z, c \in V - T'$이다. $z$와 $c$가 $G[V - T']$에서 이어져 있다고 하자. 걸음의 (3)에 의해 $G[V - T']$에 $z$에서 $c$로 가는 걸음 $r$이 있다. $r$이 지나는 꼭짓점은 모두 $V - T'$에 있어 $b$가 아니므로, $r$이 지나는 변은 $b$를 품는 $e$가 아니고 $E - \{e\}$의 원소로서 $V - T$의 부분집합이다. 걸음의 (5)의 (i)에 의해 $r$은 $G'[V - T] = L - e$의 걸음이므로 $z \in [c]_{L - e}$가 되어, $z \in [b]_{L - e}$와 두 성분이 서로소라는 것에 어긋난다. 따라서 $G[V - T']$는 연결 그래프가 아니고, $T'$은 원소가 $k - 1$개 이하인 꼭짓점 절단 집합이 되어 연결도의 (2)의 (i)에 어긋난다. 그러므로 $|T| \ge k - 1$이다.

**(1)의 증명.** $k = 0$이면 연결도의 (1)의 (i)에 의해 $G$는 $0$-연결이고, 국소 멩거의 (2)의 (i)에 의해 공집합이 원소가 $0$개인 내부 서로소인 집합이므로 두 조건이 모두 성립한다. 아래에서 $k \ge 1$이다.

"$\Rightarrow$": $G$가 $k$-연결이고 $u \ne w$라 하자. $u$와 $w$가 인접하지 않으면 연결도의 (4)의 (iii)에 의해 가르는 집합은 모두 원소를 $k$개 이상 가지므로, 국소 멩거의 (4)에 의해 원소가 정확히 $k$개인 내부 서로소인 집합이 있다. $e = \{u, w\} \in E$이면 (2)와 국소 멩거의 (4)($k - 1 \ge 0$)에 의해 $G - e$에서 $u$에서 $w$로 가는 경로들의 내부 서로소인 집합 $\mathcal{P}'$으로서 원소가 정확히 $k - 1$개인 것이 있다. 걸음의 (5)의 (i)에 의해 그 경로들은 $G$의 경로이고 안쪽 꼭짓점은 그대로이다. $G - e$에서 $u$와 $w$가 인접하지 않으므로 국소 멩거의 (1)의 (ii)에 의해 $\mathcal{P}'$의 경로는 길이가 $2$ 이상이다. $r$을 $u$에서 $w$로 가는 길이 $1$인 $G$의 경로라 하면(국소 멩거의 (1)의 (i)) $r \notin \mathcal{P}'$이고 $r$에는 안쪽 꼭짓점이 없다. 따라서 $\mathcal{P}' \cup \{r\}$은 내부 서로소이고 disjoint-union-count 의 1에 의해 원소를 $k$개 갖는다.

"$\Leftarrow$": 조건이 성립하는데 $G$가 $k$-연결이 아니라고 하자. $|V| \ge k + 1$이므로 연결도의 (2)의 (i)에 의해 원소가 $k - 1$개 이하인 꼭짓점 절단 집합 $S$가 있다. 연결도의 (4)의 (ii)에 의해 서로 다르고 인접하지 않는 $x, y \in V - S$로서 $S$가 $x$와 $y$를 가르는 것이 있다. 조건에 의해 $x$에서 $y$로 가는 경로들의 내부 서로소인 집합 $\mathcal{P}$로서 원소가 $k$개인 것이 있는데, 국소 멩거의 (3)에 의해 $k = |\mathcal{P}| \le |S| \le k - 1$이 되어 어긋난다.

**(3)의 증명.** $|V| \ge 2$라 하고, 조건을 만족하는 $0$ 이상인 정수 $k$ 전체의 집합을 $K'$이라 하자. 공집합 덕분에 $0 \in K'$이다. 서로 다른 두 꼭짓점이 있으므로, $k \in K'$이면 그 두 꼭짓점 사이의 내부 서로소인 집합의 원소의 개수 $k$는 국소 멩거의 (2)의 (ii)에 의해 $|V| - 1$ 이하이다. 따라서 $k \in K'$이면 $|V| \ge k + 1$이고, (1)에 의해 $k \in K'$인 것은 정확히 $G$가 $k$-연결일 때이다($G$가 $k$-연결이면 $|V| \ge k + 1$이다). 연결도의 (1)의 (i)에 의해 $G$가 $k$-연결인 $k$ 가운데 가장 큰 것은 $\kappa(G)$이므로 $K'$의 최대 원소도 $\kappa(G)$이다.
:::

## 예시와 반례

:::example[완전그래프에서 두 꼭짓점을 잇는 경로]
$n \ge 2$이고 $u$, $w$가 $K_n$의 서로 다른 꼭짓점이라 합시다. 길이 $1$인 경로 $u, w$와, $V - \{u, w\}$의 꼭짓점 $x$마다 경로 $u, x, w$를 모으면 안쪽 꼭짓점 집합이 $\emptyset$과 $\{x\}$들이므로 내부 서로소이고, 원소는 $1 + (n - 2) = n - 1$개입니다. [[local-menger-theorem|국소 멩거 정리]]의 (2)의 (ii)에 의해 이보다 많을 수는 없습니다. (1)과 [[vertex-connectivity|꼭짓점 연결도]]의 (3)의 $\kappa(K_n) = n - 1$이 이와 맞습니다.
:::

:::counterexample[꼭짓점이 하나인 그래프]
꼭짓점이 하나인 그래프에는 서로 다른 두 꼭짓점이 없으므로, 모든 $k$에서 (1)의 경로 조건이 저절로 성립합니다. 그런데 이 그래프는 $\kappa(G) = 0$이어서 $1$-연결이 아닙니다. (1)의 가정 $|V| \ge k + 1$은 이런 경우를 빼기 위한 것이고, (3)의 가정 $|V| \ge 2$도 같습니다.
:::

## 확인 질문

:::check[$K_{2,3}$에서 같은 쪽의 두 꼭짓점 $3$과 $4$ 사이에 내부 서로소인 경로가 몇 개 있는가?]
[[bipartite-graph|이분 그래프]]의 $K_{2,3}$은 꼭짓점이 $1, \dots, 5$이고 $\{1, 2\}$의 꼭짓점과 $\{3, 4, 5\}$의 꼭짓점이 모두 이어진 그래프입니다. $3$과 $4$는 인접하지 않고, 경로 $3, 1, 4$와 $3, 2, 4$의 집합은 내부 서로소입니다. $\{1, 2\}$가 $3$과 $4$를 가르므로 [[local-menger-theorem|국소 멩거 정리]]의 (3)에 의해 $2$개가 가장 많습니다. 꼭짓점이 $5 \ge 3 + 1$개이므로 (1)에 의해 $K_{2,3}$은 $3$-연결이 아닙니다.
:::

:::check[인접한 두 꼭짓점에서 왜 변 $e$를 지운 그래프로 가는가?]
인접한 두 꼭짓점에는 가르는 집합이 없어서 국소 멩거 정리를 바로 쓸 수 없기 때문입니다. $e$를 지우면 두 꼭짓점이 인접하지 않게 되고, (2)에 의해 가르는 집합의 원소가 $k - 1$개 이상이므로 경로를 $k - 1$개 얻습니다. 여기에 $e$ 하나로 된 경로를 더하면 $k$개입니다.
:::
