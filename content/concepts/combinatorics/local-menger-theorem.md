---
title: 국소 멩거 정리
title_en: Local Menger Theorem
aliases: [국소 멩거 정리, 멩거 정리의 국소형, 내부 서로소, 내부 서로소인 경로, 안쪽 꼭짓점, local Menger theorem, internally disjoint paths, internal vertex]
kind: theorem
field: combinatorics
msc: ["05C40"]
level: undergrad
summary: 서로 다르고 인접하지 않는 두 꼭짓점 v, w 에 대하여, v 에서 w 로 가는 경로들로서 두 끝을 뺀 꼭짓점을 서로 공유하지 않는 것의 최대 개수는 v 와 w 를 가르는 꼭짓점 집합의 원소의 개수의 최솟값 κ_G(v, w) 와 같다. 경로의 개수가 가르는 집합보다 클 수 없다는 쪽은 경로마다 가르는 집합의 꼭짓점을 지난다는 것에서 나오고, 그만큼의 경로가 있다는 쪽은 꼭짓점의 개수에 대한 강한 귀납법과 쾨니그의 정리로 증명한다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, prime-number, well-ordering-principle, even-and-odd, strong-induction, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, bipartite-graph, matching-and-hall-theorem, vertex-cover, konig-matching-theorem, vertex-connectivity]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.7 Connectivity, Definition 5.7.8, Theorem 5.7.9 와 그 증명, p.113–114 (cgt.txt:5225–5289)"
    checked: original
    note: "Definition 5.7.8 은 인접하지 않는 꼭짓점 v, w 에 대하여 v 와 w 를 다른 성분에 남기도록 지워야 하는 꼭짓점의 최소 개수를 κ_G(v, w), 그런 cutset 을 separating set, v 와 w 사이의 internally disjoint 경로의 최대 개수를 p_G(v, w) 라 한다. 이 사이트는 κ_G(v, w) 를 같은 뜻으로 쓰고 p_G(v, w) 에는 기호를 두지 않는다(경로를 p 로 쓰기 때문이다). Theorem 5.7.9 는 κ_G(v, w) = p_G(v, w) 이고 (3)과 (4)를 합친 것과 같은 진술이다. 증명은 쉬운 부등식을 먼저 보이고(3), 꼭짓점의 개수에 대한 귀납법으로 κ_G(v, w) 개의 경로를 만든다. Case 1 은 N(v) 와 N(w) 에 들지 않는 꼭짓점을 품는 크기 k 의 가르는 집합 S 가 있는 경우로, G − S 에서 v 의 성분 쪽에 새 꼭짓점 y 를, w 의 성분 쪽에 새 꼭짓점 x 를 더해 두 그래프 H_X, H_Y 를 만든다. 이 항목의 증명 (B)는 새 꼭짓점 대신 w(또는 v) 자신을 남은 쪽을 줄인 점으로 쓰고, 가정을 'S 가 N(v) 와도 N(w) 와도 다르다' 로 둔다. Case 2 의 첫 문장 'any set S separating v and w is a subset of N(v) ∪ N(w)' 는 크기 k 인 가르는 집합에 대한 것으로 읽어야 한다. 모든 가르는 집합으로 읽으면 V − {v, w} 도 가르는 집합이므로, N(v) ∪ N(w) ∪ {v, w} 밖에 꼭짓점이 있는 그래프에서는 거짓이다. 예를 들어 꼭짓점이 v, x, w, z 이고 변이 {v, x}, {x, w}, {x, z} 인 그래프에서 {x, z} 는 v 와 w 를 가르지만 z 는 N(v) ∪ N(w) = {x} 에 없다. 출처는 이어서 바깥 꼭짓점 u 가 있으면 G − u, 공통 이웃 u 가 있으면 G − u, 둘 다 없으면 N(v) 와 N(w) 사이의 이분 그래프와 Theorem 4.5.6(쾨니그)으로 마친다. 이 항목의 (A), (C), (D)가 같은 세 경우이고 순서만 다르다. 출처의 기초 단계는 꼭짓점이 둘인 그래프이며, 이 항목은 κ_G(v, w) = 0 인 경우를 따로 두어 (D)의 이분 그래프의 꼭짓점 집합이 공집합이 아니게 한다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "10.1.3 The vertex-Menger theorem for directed graphs, Definition 10.1.26, Definition 10.1.27, Example 10.1.28 과 그 뒤 문단, p.412 (g.txt:19991–20012); Example 10.1.31, p.413 (g.txt:20039–20051); 10.1.4 The vertex-Menger theorem for undirected graphs, Definition 10.1.41, Theorem 10.1.42 와 그 뒤 문단, p.426–427 (g.txt:20717–20730, 20763–20766)"
    checked: original
    note: "Definition 10.1.26 은 경로의 시작점도 끝점도 아닌 꼭짓점을 intermediate vertex 라 하고, Definition 10.1.27 은 공통인 intermediate vertex 가 없는 두 경로를 internally vertex-disjoint 라 한다. 이 사이트의 안쪽 꼭짓점과 같은 뜻이다. 뒤 문단은 길이 1 이하인 경로가 자기 자신을 포함한 모든 경로와 internally vertex-disjoint 라고 적는다. 이 사이트는 내부 서로소를 경로의 '집합' 에 대하여 서로 다른 두 원소의 안쪽 꼭짓점이 서로소인 것으로 정하므로, 같은 경로를 두 번 세는 일이 없고 (2)의 (ii)에 의해 안쪽 꼭짓점이 없는 경로는 한 집합에 많아야 하나이다. 반례 '변이 겹치지 않아도 내부 서로소가 아닐 수 있다'는 Example 10.1.28 의 '변(arc)은 겹치지 않지만 internally vertex-disjoint 는 아닌 두 경로' 와 같은 종류의 예이다. Definition 10.1.41 의 internal s-t-vertex-separator 는 이 사이트의 가르는 집합과 같은 뜻이다. Theorem 10.1.42 는 s 와 t 를 잇는 변이 없는 다중그래프에서 서로 internally vertex-disjoint 인 s–t 경로의 최대 개수가 internal s-t-vertex-separator 의 최소 크기와 같다고 진술하고, (4)와 같은 내용이다. 뒤 문단은 이것을 유향그래프의 Theorem 10.1.32 를 양방향 유향그래프 G^bidir 에 써서 얻는다고 적는다. Example 10.1.31 은 유향 다중그래프에서 (a) ∅ 이 internal s-t-vertex-separator 인 것은 s 에서 t 로 가는 경로가 없을 때이고, (c) s 에서 t 로 가는 arc 가 있으면 internal s-t-vertex-separator 가 없다고 적는다(길이 1 인 경로에는 s, t 밖의 꼭짓점이 없기 때문이다). (c)는 반례 '인접한 두 꼭짓점은 가를 수 없다'와 같은 내용이고, (a)는 확인 질문 '$k = 0$이면 (4)는 무엇을 말하는가?'가 다루는 경우와 같은 내용이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 국소 멩거 경우 (B) 통독, Guichard Case 2 와 Grinberg 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, $G[S]$는 [[subgraph|부분그래프]]의 것이다. $\{0, \dots, k\}$, 걸음, 길이, 지나는 꼭짓점, 경로, 거꾸로 간 걸음은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, "이어져 있다"는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 가르는 집합은 [[vertex-connectivity|꼭짓점 연결도]]의 것이다. 원소의 개수 $|A|$와 $\{1, \dots, n\}$은 [[number-of-elements-is-unique]]와 [[finite-set|유한집합]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

**안쪽 꼭짓점.** $u$, $w$가 $G$의 서로 다른 꼭짓점이고 $p$가 $u$에서 $w$로 가는 길이 $l$인 경로이면 $l \ge 1$이다(아래 (1)의 (i)). $1 \le i \le l - 1$인 정수 $i$에 대한 $p(i)$를 $p$의 **안쪽 꼭짓점**(internal vertex)이라 한다. 안쪽 꼭짓점 전체의 집합은 $p(\{1, \dots, l - 1\})$이고, $l = 1$이면 공집합이다.

**내부 서로소.** $u$, $w$가 서로 다른 꼭짓점이고 $\mathcal{P}$가 $u$에서 $w$로 가는 $G$의 경로들의 집합이라 하자. $\mathcal{P}$가 **내부 서로소**(internally disjoint)인 것은 정확히 $\mathcal{P}$의 서로 다른 두 원소 $p$, $q$마다 $p$의 안쪽 꼭짓점 전체의 집합과 $q$의 안쪽 꼭짓점 전체의 집합이 서로소일 때이다. 이것은 경로의 집합에 관한 말이고, 해석학 쪽의 "내부가 서로소인 상자"(위상수학의 내부)와 다른 뜻이다.

**$\kappa_G(v, w)$.** $v$, $w$가 서로 다르고 인접하지 않는 꼭짓점이면, $v$와 $w$를 가르는 집합 가운데 원소의 개수가 가장 작은 것의 원소의 개수를 $\kappa_G(v, w)$로 쓴다. [[vertex-connectivity|꼭짓점 연결도]]의 (4)의 (i)에 의해 $V - \{v, w\}$가 가르는 집합이므로, [[well-ordering-principle|정렬 원리]]의 3에 의해 이 수가 정해진다.

다음이 성립한다.

1. (안쪽 꼭짓점) $u$, $w$가 서로 다른 꼭짓점이고 $p$가 $u$에서 $w$로 가는 길이 $l$인 경로라 하자.
   - (i) $l \ge 1$이고, $p$의 안쪽 꼭짓점 전체의 집합은 원소를 $l - 1$개 가지며 $u$도 $w$도 품지 않는다. 이 집합이 공집합인 것은 정확히 $l = 1$일 때이다. $u$에서 $w$로 가는 길이 $1$인 경로가 있는 것은 정확히 $\{u, w\} \in E$일 때이고, 그런 경로는 $0$에서의 값이 $u$, $1$에서의 값이 $w$인 함수 하나뿐이다.
   - (ii) $u$와 $w$가 인접하지 않으면 $l \ge 2$이고 $p$에는 안쪽 꼭짓점이 있다.
   - (iii) $p$를 거꾸로 간 걸음은 $w$에서 $u$로 가는 경로이고, 그 안쪽 꼭짓점 전체의 집합은 $p$의 것과 같다.
2. (내부 서로소인 집합) $u$, $w$가 서로 다른 꼭짓점이고 $\mathcal{P}$가 $u$에서 $w$로 가는 경로들의 내부 서로소인 집합이라 하자.
   - (i) $\mathcal{P}$의 부분집합은 내부 서로소이다. 공집합과, 경로 하나로 된 집합은 내부 서로소이다.
   - (ii) $\mathcal{P}$의 원소 가운데 안쪽 꼭짓점이 없는 것은 많아야 하나이다. $\mathcal{P}$는 유한집합이고 $|\mathcal{P}| \le |V| - 1$이다. $u$와 $w$가 인접하지 않으면 $|\mathcal{P}| \le |V| - 2$이다.
   - (iii) $0 \le j \le |\mathcal{P}|$인 정수 $j$마다, 원소를 $j$개 갖는 $\mathcal{P}$의 부분집합이 있다.
   - (iv) $\mathcal{P}$의 원소를 거꾸로 간 경로 전체의 집합은 $w$에서 $u$로 가는 경로들의 내부 서로소인 집합이고, 원소를 $|\mathcal{P}|$개 갖는다.
3. (쉬운 부등식) $v$, $w$가 서로 다르고 인접하지 않는 꼭짓점이라 하자. $v$와 $w$를 가르는 집합은 $w$와 $v$를 가르는 집합이기도 하므로 $\kappa_G(v, w) = \kappa_G(w, v)$이다. $S$가 $v$와 $w$를 가르는 집합이고 $\mathcal{P}$가 $v$에서 $w$로 가는 경로들의 내부 서로소인 집합이면, $\mathcal{P}$의 모든 경로는 $S$의 원소를 안쪽 꼭짓점으로 갖고 $|\mathcal{P}| \le |S|$이다. 따라서 $|\mathcal{P}| \le \kappa_G(v, w)$이다.
4. (국소 멩거 정리) $v$, $w$가 서로 다르고 인접하지 않는 꼭짓점이고 $k \ge 0$이 정수라 하자. $k = 0$이면 공집합은 원소가 $0$개인 내부 서로소인 집합이다. $k \ge 1$이고 $v$와 $w$를 가르는 집합이 모두 원소를 $k$개 이상 가지면, $v$에서 $w$로 가는 경로들의 내부 서로소인 집합으로서 원소를 정확히 $k$개 갖는 것이 있다. 특히 원소를 정확히 $\kappa_G(v, w)$개 갖는 것이 있고, (3)과 함께 $\kappa_G(v, w)$는 $v$에서 $w$로 가는 경로들의 내부 서로소인 집합의 원소의 개수 가운데 가장 큰 것이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 3을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs; $G[S]$ is as in the entry on subgraphs. $\{0, \dots, k\}$, walks, length, vertices visited, paths and reversed walks are as in the entry on walks and paths in a graph; "joined" is as in the entry on connected graphs and components; separating sets are as in the entry on vertex connectivity. The number of elements $|A|$ and $\{1, \dots, n\}$ are as in the entries on the uniqueness of the number of elements and on finite sets. Below, $G = (V, E)$ is a graph.

**Internal vertices.** If $u$, $w$ are distinct vertices of $G$ and $p$ is a path of length $l$ from $u$ to $w$, then $l \ge 1$ ((1)(i) below). For integers $1 \le i \le l - 1$, $p(i)$ is called an **internal vertex** of $p$. The set of all internal vertices is $p(\{1, \dots, l - 1\})$; it is empty if $l = 1$.

**Internally disjoint.** Let $u$, $w$ be distinct vertices and $\mathcal{P}$ a set of paths of $G$ from $u$ to $w$. $\mathcal{P}$ is **internally disjoint** exactly when, for any two distinct elements $p$, $q$ of $\mathcal{P}$, the set of internal vertices of $p$ and the set of internal vertices of $q$ are disjoint. This is a statement about a set of paths, different from "boxes with disjoint interiors" (the topological interior) in analysis.

**$\kappa_G(v, w)$.** If $v$, $w$ are distinct non-adjacent vertices, we write $\kappa_G(v, w)$ for the smallest number of elements of a separating set for $v$ and $w$. By (4)(i) of the entry on vertex connectivity, $V - \{v, w\}$ is a separating set, so by statement 3 of the well-ordering principle this number is determined.

The following hold.

1. (Internal vertices) Let $u$, $w$ be distinct vertices and $p$ a path of length $l$ from $u$ to $w$.
   - (i) $l \ge 1$, the set of internal vertices of $p$ has $l - 1$ elements and contains neither $u$ nor $w$. This set is empty exactly when $l = 1$. A path of length $1$ from $u$ to $w$ exists exactly when $\{u, w\} \in E$, and it is the unique function with value $u$ at $0$ and $w$ at $1$.
   - (ii) If $u$ and $w$ are not adjacent, then $l \ge 2$ and $p$ has an internal vertex.
   - (iii) The reversed walk of $p$ is a path from $w$ to $u$ with the same set of internal vertices as $p$.
2. (Internally disjoint sets) Let $u$, $w$ be distinct vertices and $\mathcal{P}$ an internally disjoint set of paths from $u$ to $w$.
   - (i) Every subset of $\mathcal{P}$ is internally disjoint. The empty set and a set consisting of one path are internally disjoint.
   - (ii) At most one element of $\mathcal{P}$ has no internal vertex. $\mathcal{P}$ is finite and $|\mathcal{P}| \le |V| - 1$. If $u$ and $w$ are not adjacent, then $|\mathcal{P}| \le |V| - 2$.
   - (iii) For each integer $0 \le j \le |\mathcal{P}|$ there is a subset of $\mathcal{P}$ with $j$ elements.
   - (iv) The set of reversals of the elements of $\mathcal{P}$ is an internally disjoint set of paths from $w$ to $u$ with $|\mathcal{P}|$ elements.
3. (The easy inequality) Let $v$, $w$ be distinct non-adjacent vertices. A separating set for $v$ and $w$ is also one for $w$ and $v$, so $\kappa_G(v, w) = \kappa_G(w, v)$. If $S$ is a separating set for $v$ and $w$ and $\mathcal{P}$ is an internally disjoint set of paths from $v$ to $w$, then every path in $\mathcal{P}$ has an element of $S$ as an internal vertex, and $|\mathcal{P}| \le |S|$. Hence $|\mathcal{P}| \le \kappa_G(v, w)$.
4. (Local Menger theorem) Let $v$, $w$ be distinct non-adjacent vertices and $k \ge 0$ an integer. If $k = 0$, the empty set is an internally disjoint set with $0$ elements. If $k \ge 1$ and every separating set for $v$ and $w$ has at least $k$ elements, then there is an internally disjoint set of paths from $v$ to $w$ with exactly $k$ elements. In particular there is one with exactly $\kappa_G(v, w)$ elements, and together with (3), $\kappa_G(v, w)$ is the largest number of elements of an internally disjoint set of paths from $v$ to $w$.

In the proofs we use, for integer arithmetic and order, (Z1) of the entry on prime numbers, the accepted laws of arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 3 of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

$v$에서 $w$로 가는 길을 여러 개 놓되 두 길이 중간에서 같은 꼭짓점을 지나지 않게 하고 싶다고 합시다. 꼭짓점 집합 $S$를 지우면 $v$와 $w$가 끊어진다면, 모든 길이 $S$를 지나야 하고 길마다 지나는 $S$의 꼭짓점이 다르므로 길은 $|S|$개를 넘지 못합니다((3)). 국소 멩거 정리는 이 장애가 유일한 장애라는 정리입니다. 가장 작은 가르는 집합의 크기만큼 길을 실제로 놓을 수 있습니다((4)).

증명은 그래프를 줄여 가며 길을 만듭니다. 두 꼭짓점의 공통 이웃 $u$가 있으면 길 $v, u, w$ 하나를 놓고 $u$를 지운 그래프에서 나머지를 찾습니다(경우 (A)). $v$의 이웃 전체나 $w$의 이웃 전체가 아닌 가장 작은 가르는 집합 $S$가 있으면, $S$를 사이에 두고 $v$ 쪽 그래프와 $w$ 쪽 그래프로 나누어 각각에서 $S$까지 가는 길을 찾고 $S$에서 이어 붙입니다(경우 (B)). 이때 $w$ 쪽 전체를 $w$ 하나로 줄인 그래프를 쓰므로, 새 꼭짓점을 만들 필요가 없습니다. 둘 다 아니면 쓸모없는 꼭짓점을 지우거나(경우 (C)), 그래프가 $v$, $w$와 두 이웃 집합뿐이어서 두 이웃 집합 사이의 이분 그래프에서 쾨니그의 정리로 매칭을 찾습니다(경우 (D)). 매칭의 변 $\{x, y\}$마다 길 $v, x, y, w$가 하나씩 생깁니다.

$v$와 $w$가 인접하면 가르는 집합이 없으므로 이 정리는 인접하지 않는 두 꼭짓점에 대한 것입니다(반례 '인접한 두 꼭짓점은 가를 수 없다'). 인접한 경우는 [[menger-theorem|멩거 정리]]에서 다룹니다.

## 증명

:::idea
(1)–(3)은 정의를 풀어 쓴 것이다. (3)의 부등식은 가르는 집합 안의 안쪽 꼭짓점을 그것을 품는 경로로 보내는 전사 함수로 센다. (4)는 꼭짓점의 개수에 대한 강한 귀납법으로 "원소를 정확히 $\kappa_G(v, w)$개 갖는 내부 서로소인 집합이 있다"를 모든 그래프와 모든 두 꼭짓점에 대하여 한꺼번에 보인다. 경우는 (A) 공통 이웃이 있다, (B) 이웃 집합과 다른 가장 작은 가르는 집합이 있다, (C) 이웃 밖의 꼭짓점이 있다, (D) 나머지이다. 가장 작은 가르는 집합은 정렬 원리로 얻고, 꼭짓점이나 경로를 고르는 곳은 모두 "있으면 하나를 잡는다"이다.
:::

:::proof
이 증명에서 "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "연결도의 (n)"은 [[vertex-connectivity|꼭짓점 연결도]]의 (n)을 뜻한다. $V$의 부분집합은 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1).

**(1)의 증명.** (i): $p(0) = u \ne w = p(l)$이므로 $l \ne 0$이고 $l \ge 1$이다. $p$는 단사이므로 $p$의 $\{1, \dots, l - 1\}$로의 제한은 단사이고, [[image-of-finite-set|유한집합의 상]]의 2와 [[finite-set|유한집합]]의 (F2)에 의해 $p(\{1, \dots, l - 1\})$은 원소를 $l - 1$개 갖는다. $1 \le i \le l - 1$이면 $i \ne 0$, $i \ne l$이므로 단사성에 의해 $p(i) \ne u$, $p(i) \ne w$이다. 원소의 개수가 $0$인 것은 (F2)에 의해 공집합일 때이므로 안쪽 꼭짓점이 없는 것은 정확히 $l = 1$일 때이다. 길이 $1$인 걸음에 관한 주장은 걸음의 (1)의 (iii)이고, 길이 $1$인 걸음은 정의역 $\{0, 1\}$에서 $0$, $1$에서의 값으로 정해지는 함수이다. 그 걸음은 $u \ne w$이므로 단사, 곧 경로이다.

(ii): $l = 1$이면 (i)에 의해 $\{u, w\} \in E$이므로, $u$와 $w$가 인접하지 않으면 $l \ge 2$이고 (i)에 의해 안쪽 꼭짓점이 있다.

(iii): 걸음의 (2)의 (i)에 의해 거꾸로 간 걸음 $\bar{p}$는 $w$에서 $u$로 가는 길이 $l$인 경로이다. $\bar{p}(i) = p(l - i)$이고 $1 \le i \le l - 1$인 것은 정확히 $1 \le l - i \le l - 1$일 때이므로 두 안쪽 꼭짓점 집합은 같다.

**(2)의 증명.** (i): 정의의 조건은 서로 다른 두 원소에 관한 것이므로 부분집합에서도 성립하고, 원소가 하나 이하인 집합에서는 따질 두 원소가 없다.

(ii): 안쪽 꼭짓점이 없는 경로는 (1)의 (i)에 의해 길이 $1$인 경로이고 그런 경로는 하나뿐이므로, $\mathcal{P}$에 많아야 하나이다. $\mathcal{P}'$을 안쪽 꼭짓점이 있는 $\mathcal{P}$의 원소 전체의 집합이라 하고, $W$를 어떤 $p \in \mathcal{P}'$의 안쪽 꼭짓점인 꼭짓점 전체의 집합이라 하자. $W \subseteq V - \{u, w\}$이고, $\{u, w\}$는 원소를 $2$개 가지므로([[graph|그래프]]의 (1)의 (i)) [[disjoint-union-count]]의 2에 의해 $|W| \le |V| - 2$이다. $x \in W$이면 $x$를 안쪽 꼭짓점으로 갖는 $\mathcal{P}'$의 원소는 내부 서로소의 정의에 의해 하나뿐이다. $x$에 그 원소를 대응시키는 함수 $\pi : W \to \mathcal{P}'$은 전사이다($\mathcal{P}'$의 원소마다 안쪽 꼭짓점이 있다). 유한집합의 상의 4에 의해 $\mathcal{P}'$은 유한집합이고 $|\mathcal{P}'| \le |W| \le |V| - 2$이다. $\mathcal{P} - \mathcal{P}'$은 공집합이거나 원소가 하나이므로, disjoint-union-count 의 1에 의해 $\mathcal{P}$는 유한집합이고 $|\mathcal{P}| \le |V| - 2 + 1 = |V| - 1$이다. $u$와 $w$가 인접하지 않으면 (1)의 (ii)에 의해 $\mathcal{P} = \mathcal{P}'$이므로 $|\mathcal{P}| \le |V| - 2$이다.

(iii): $n = |\mathcal{P}|$라 하면 전단사 $h : \{1, \dots, n\} \to \mathcal{P}$가 있다. $0 \le j \le n$이면 $h$의 $\{1, \dots, j\}$로의 제한은 단사이므로 유한집합의 상의 2와 (F2)에 의해 $h(\{1, \dots, j\})$는 원소를 $j$개 갖는 $\mathcal{P}$의 부분집합이다.

(iv): 거꾸로 간 걸음을 다시 거꾸로 가면 처음 걸음이므로, $p$에 거꾸로 간 경로를 대응시키는 함수는 단사이고, 유한집합의 상의 2에 의해 그 상은 원소를 $|\mathcal{P}|$개 갖는다. (1)의 (iii)에 의해 안쪽 꼭짓점 집합이 그대로이므로 상은 내부 서로소이다.

**(3)의 증명.** "$v$와 $w$가 $G[V - S]$에서 이어져 있지 않다"는 성분의 (1)(이음 관계의 대칭성)에 의해 "$w$와 $v$가 이어져 있지 않다"와 같고, $V - \{v, w\} = V - \{w, v\}$이므로 두 쌍의 가르는 집합은 같고 $\kappa_G(v, w) = \kappa_G(w, v)$이다.

$p \in \mathcal{P}$가 길이 $l$인 경로이고 $p$가 지나는 꼭짓점이 모두 $V - S$에 있다면, 걸음의 (5)의 (i)에 의해 $p$는 $G[V - S]$의 $v$에서 $w$로 가는 걸음이 되어 $S$가 가르는 집합이라는 것에 어긋난다. 따라서 $p(i) \in S$인 $i$가 있고, $v, w \notin S$이므로 $1 \le i \le l - 1$, 곧 $p(i)$는 안쪽 꼭짓점이다. $W_S$를 어떤 $p \in \mathcal{P}$의 안쪽 꼭짓점인 $S$의 원소 전체의 집합이라 하면, (2)의 (ii)의 증명과 같이 $x \in W_S$에 $x$를 안쪽 꼭짓점으로 갖는 하나뿐인 $\mathcal{P}$의 원소를 대응시키는 함수 $W_S \to \mathcal{P}$는 전사이다. 유한집합의 상의 4에 의해 $|\mathcal{P}| \le |W_S| \le |S|$이다. $|S| = \kappa_G(v, w)$인 $S$에 쓰면 마지막 부등식이 나온다.

**(4)의 증명.** $k = 0$인 경우는 (2)의 (i)이다. 다음 주장 (★)을 보이면 나머지가 따라 나온다.

(★) 모든 그래프 $G = (V, E)$와 서로 다르고 인접하지 않는 모든 $v, w \in V$에 대하여, $v$에서 $w$로 가는 경로들의 내부 서로소인 집합으로서 원소를 정확히 $\kappa_G(v, w)$개 갖는 것이 있다.

실제로 $k \ge 1$이고 가르는 집합이 모두 원소를 $k$개 이상 가지면 $\kappa_G(v, w) \ge k$이므로, (★)의 집합에 (2)의 (iii)을 써서 원소가 정확히 $k$개인 부분집합을 얻고 (2)의 (i)에 의해 그것은 내부 서로소이다. 마지막 문장은 (★)과 (3)이다.

(★)을 꼭짓점의 개수 $n = |V|$에 대한 [[strong-induction|강한 귀납법]]으로 보인다. 명제 $S_n$은 "꼭짓점이 $n$개인 모든 그래프에서 (★)이 성립한다"이다. $n = 1$이면 서로 다른 두 꼭짓점이 없으므로 $S_1$은 참이다. $n \ge 2$이고 $S_1, \dots, S_{n-1}$이 참이라 하고, $|V| = n$인 그래프 $G$와 서로 다르고 인접하지 않는 $v, w$를 잡자. $m = \kappa_G(v, w)$, $N_v = \Gamma_G(v)$, $N_w = \Gamma_G(w)$라 하자. $m = 0$이면 공집합이 (★)의 집합이므로, 아래에서는 $m \ge 1$이라 한다.

*(가) $N_v$와 $N_w$는 가르는 집합이다.* [[graph|그래프]]의 (2)의 (i)에 의해 $v \notin N_v$이고 $v$와 $w$가 인접하지 않으므로 $w \notin N_v$, 곧 $N_v \subseteq V - \{v, w\}$이다. 부분그래프의 (4)의 (ii)에 의해 $\Gamma_{G[V - N_v]}(v) = N_v \cap (V - N_v) = \emptyset$이므로, 성분의 (4)의 (i)을 $\{v\}$에 쓰면 $[v]_{G[V - N_v]} \subseteq \{v\}$이고 $w$는 $v$와 이어져 있지 않다. $N_w$도 같다((3)의 대칭성). 따라서 $|N_v| \ge m$, $|N_w| \ge m$이다.

*(나) 꼭짓점 하나를 지운 그래프.* $u \in V - \{v, w\}$이고 $G' = G[V - \{u\}]$라 하자. $G'$은 꼭짓점이 $n - 1$개인 그래프이고([[disjoint-union-count]]의 2), $v$, $w$는 $G'$의 서로 다르고 인접하지 않는 꼭짓점이다($G'$의 변은 $E$의 원소이다). $T$가 $G'$에서 $v$와 $w$를 가르는 집합이면, $(V - \{u\}) - T = V - (T \cup \{u\})$이고 부분그래프의 (3)에 의해 $G'[V - (T \cup \{u\})] = G[V - (T \cup \{u\})]$이므로, $T \cup \{u\}$는 $G$에서 $v$와 $w$를 가르는 집합이고 $|T| + 1 = |T \cup \{u\}| \ge m$이다. 또 걸음의 (5)의 (i)에 의해 $G'$의 경로는 $G$의 경로이고, $G'$에서 내부 서로소인 집합은 $G$에서도 내부 서로소이며, 그 경로들은 $u$를 지나지 않는다.

*(A) $N_v \cap N_w$에 원소 $u$가 있는 경우.* (나)의 $G'$에서 가르는 집합은 모두 원소를 $m - 1$개 이상 가지므로 $\kappa_{G'}(v, w) \ge m - 1$이다. $S_{n-1}$과 (2)의 (iii)에 의해 $G'$에서 $v$에서 $w$로 가는 경로들의 내부 서로소인 집합 $\mathcal{P}'$으로서 원소가 정확히 $m - 1$개인 것이 있다. $r$을 $r(0) = v$, $r(1) = u$, $r(2) = w$인 함수라 하자. $\{v, u\}, \{u, w\} \in E$이고 $v$, $u$, $w$는 서로 다르므로 $r$은 $G$의 경로이고 그 안쪽 꼭짓점 집합은 $\{u\}$이다. $\mathcal{P}'$의 경로는 $u$를 지나지 않으므로 $r \notin \mathcal{P}'$이고, $\mathcal{P} = \mathcal{P}' \cup \{r\}$은 내부 서로소이며 disjoint-union-count 의 1에 의해 원소를 $m$개 갖는다.

*(B) 원소가 $m$개이고 $N_v$와도 $N_w$와도 다른, $v$와 $w$를 가르는 집합 $S$가 있는 경우.* $H = G[V - S]$라 하자. $a$가 $v$, $w$ 가운데 하나이고 $b$가 다른 하나일 때 $Z_a = [a]_H$라 하자.

(B1) $x \in Z_a$, $z \in V - S$이고 $\{x, z\} \in E$이면 $\{x, z\}$는 $H$의 변이므로 $z \in \Gamma_H(x) \subseteq [x]_H = Z_a$이다(성분의 (3)의 (i)과 (2)).

(B2) $v$와 $w$는 $H$에서 이어져 있지 않으므로 성분의 (2)에 의해 $Z_v \cap Z_w = \emptyset$이고 $b \notin Z_a$이다. $Z_v$, $Z_w$, $S$는 서로소이다.

(B3) $z \in V - S$, $z \notin Z_a$, $z \ne b$인 꼭짓점 $z$가 있다. 없다고 하자. $y \in N_b$이고 $y \notin S$라면 $y \in V - S$이다. $y \in Z_a$이면 (B1)에 의해 $b \in Z_a$가 되어 (B2)에 어긋나므로 $y \notin Z_a$이고, 가정에 의해 $y = b$인데 $b \notin N_b$이므로 어긋난다. 따라서 $N_b \subseteq S$이다. (가)에 의해 $|N_b| \ge m = |S|$이므로 유한집합의 부분집합의 2에 의해 $N_b = S$가 되어 $S$의 가정에 어긋난다.

(B4) $U_a = Z_a \cup S \cup \{b\}$와
$$
\begin{aligned}
E_a = {} & \{e \in E : e \subseteq Z_a \cup S\} \\
& \cup \{\{s, b\} : s \in S\}
\end{aligned}
$$
로 두고 $H_a = (U_a, E_a)$라 하자. $b \notin S$이므로 $\{s, b\}$는 원소를 $2$개 갖고, $E_a$의 원소는 모두 원소를 $2$개 갖는 $U_a$의 부분집합이다. 따라서 $H_a$는 그래프이다. (B3)의 $z$는 $U_a$에 없으므로 $U_a \ne V$이고, 유한집합의 부분집합의 2에 의해 $|U_a| \le n - 1$이다. $a$와 $b$는 $H_a$에서 인접하지 않는다. $\{a, b\} \subseteq Z_a \cup S$라면 $b \in Z_a \cup S$인데 (B2)와 $b \notin S$에 어긋나고, $\{a, b\} = \{s, b\}$($s \in S$)라면 그래프의 (1)의 (iii)에 의해 $a = s \in S$가 되어 $a \notin S$에 어긋난다. 마지막으로 $\Gamma_{H_a}(b) = S$이다. $s \in S$이면 $\{s, b\} \in E_a$이고, 거꾸로 $b$를 품는 $E_a$의 원소는 $Z_a \cup S$의 부분집합이 아니므로 어떤 $s \in S$에 대한 $\{s, b\}$이다.

(B5) $H_a$에서 $a$와 $b$를 가르는 집합 $T$는 $G$에서 $a$와 $b$를 가르는 집합이고, 따라서 $\kappa_{H_a}(a, b) \ge m$이다. $T \subseteq U_a - \{a, b\} \subseteq V - \{a, b\}$이다. $a$와 $b$가 $G[V - T]$에서 이어져 있다고 하자. 걸음의 (3)에 의해 $G[V - T]$에 $a$에서 $b$로 가는 경로 $p$가 있고, 그 길이를 $l$이라 하자. $p(i) \notin Z_a$인 $i$ 전체의 집합은 $l$을 품으므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소 $j$가 있고, $p(0) = a \in Z_a$이므로 $j \ge 1$, $p(j - 1) \in Z_a$이다. $\{p(j - 1), p(j)\} \in E$이고 $p(j) \notin Z_a$이므로 (B1)에 의해 $p(j) \notin V - S$, 곧 $p(j) \in S$이다. $0 \le i \le j$에서 값이 $p(i)$이고 $j + 1$에서 값이 $b$인 함수 $r$을 생각하자. $p(0), \dots, p(j - 1) \in Z_a$이고 $p(j) \in S$이므로 $1 \le i \le j$에서 $\{r(i - 1), r(i)\}$는 $Z_a \cup S$의 부분집합인 $E$의 원소이고, $\{r(j), r(j + 1)\} = \{p(j), b\} \in E_a$이다. 따라서 $r$은 $H_a$의 $a$에서 $b$로 가는 걸음이다. $r$이 지나는 꼭짓점은 $p$의 꼭짓점과 $b$이므로 $T$에 없고, 걸음의 (5)의 (i)에 의해 $r$은 $H_a[U_a - T]$의 걸음이다. 이것은 $T$가 $H_a$에서 가르는 집합이라는 것에 어긋난다. 따라서 $T$는 $G$에서 가르는 집합이고 $|T| \ge m$이다.

(B6) $S_{|U_a|}$와 (2)의 (iii)에 의해, $H_a$에서 $a$에서 $b$로 가는 경로들의 내부 서로소인 집합 $\mathcal{Q}_a$로서 원소가 정확히 $m$개인 것이 있다. $q \in \mathcal{Q}_a$의 길이를 $l_q$라 하면 (1)의 (ii)에 의해 $l_q \ge 2$이고, $\{q(l_q - 1), b\} \in E_a$이므로 $q(l_q - 1) \in \Gamma_{H_a}(b) = S$이다. $q(l_q - 1)$은 $q$의 안쪽 꼭짓점이다. $q$에 $q(l_q - 1)$을 대응시키는 함수 $\psi_a : \mathcal{Q}_a \to S$는 내부 서로소의 정의에 의해 단사이고, 유한집합의 상의 2에 의해 그 상은 원소를 $m = |S|$개 가지므로 유한집합의 부분집합의 2에 의해 상은 $S$이다. 따라서 $\psi_a$는 전단사이다.

(B7) $q \in \mathcal{Q}_a$이고 $0 \le i \le l_q - 2$이면 $q(i) \in Z_a$이다. $q(0) = a \in Z_a$이다. $1 \le i \le l_q - 2$이면 $q$의 단사성에 의해 $q(i) \notin \{a, b\}$이므로 $q(i) \in Z_a \cup S$이다. $q(i) \in S$라면 $\psi_a$가 전사이므로 $q(i) = \psi_a(q')$인 $q' \in \mathcal{Q}_a$가 있고, $q(i)$는 $q$와 $q'$ 둘 다의 안쪽 꼭짓점이므로 $q' = q$이다. 그러면 $q(i) = q(l_q - 1)$이고 단사성에 의해 $i = l_q - 1$이 되어 $i \le l_q - 2$에 어긋난다.

(B8) $s \in S$에 대하여 $q_{a,s} = \psi_a^{-1}(s)$라 하고, $\alpha_{a,s}$를 $q_{a,s}$의 $0$부터 $l - 1$까지의 부분이라 하자($l$은 $q_{a,s}$의 길이). 걸음의 (2)의 (iii)에 의해 $\alpha_{a,s}$는 $H_a$의 $a$에서 $s$로 가는 길이 $l - 1 \ge 1$인 경로이다. 그 변은 $b$를 품지 않으므로 $\{s', b\}$ 꼴이 아니고, 따라서 $E$의 원소이다. 곧 $\alpha_{a,s}$는 $G$의 경로이다. (B7)에 의해 $\alpha_{a,s}$가 지나는 꼭짓점 가운데 $s$ 말고는 모두 $Z_a$에 있고, $a$와 $s$가 아닌 것은 $q_{a,s}$의 안쪽 꼭짓점이다.

(B9) $s \in S$마다 $\alpha_{v,s}$와 $\alpha_{w,s}$를 거꾸로 간 경로를 이은 걸음을 $\gamma_s$라 하자(걸음의 (2)의 (i), (ii)). $\gamma_s$는 $G$의 $v$에서 $w$로 가는 걸음이다. $l_1$, $l_2$를 $\alpha_{v,s}$, $\alpha_{w,s}$의 길이라 하면, $\gamma_s(i)$는 $i < l_1$이면 $Z_v$에, $i = l_1$이면 $s$이고, $i > l_1$이면 $Z_w$에 있으며, 각 범위 안에서 $\gamma_s$는 단사인 $\alpha_{v,s}$나 $\alpha_{w,s}$의 값이다. (B2)에 의해 $Z_v$, $\{s\}$, $Z_w$는 서로소이므로 $\gamma_s$는 단사, 곧 경로이다. $\gamma_s$의 안쪽 꼭짓점 집합은 $\alpha_{v,s}$가 지나는 꼭짓점 가운데 $v$가 아닌 것과 $\alpha_{w,s}$가 지나는 꼭짓점 가운데 $w$가 아닌 것의 합집합이다. 그 가운데 $S$의 원소는 $s$뿐이고, $Z_v$의 원소는 $q_{v,s}$의 안쪽 꼭짓점이며, $Z_w$의 원소는 $q_{w,s}$의 안쪽 꼭짓점이다. $s \ne s'$이면 $\psi_v$, $\psi_w$가 단사이므로 $q_{v,s} \ne q_{v,s'}$, $q_{w,s} \ne q_{w,s'}$이고, 내부 서로소의 정의와 $Z_v$, $S$, $Z_w$가 서로소라는 것에 의해 $\gamma_s$와 $\gamma_{s'}$의 안쪽 꼭짓점 집합은 서로소이다. 특히 $\gamma_s \ne \gamma_{s'}$이므로 $s$에 $\gamma_s$를 대응시키는 함수는 단사이고, 유한집합의 상의 2에 의해 $\{\gamma_s : s \in S\}$는 원소를 $m$개 갖는 내부 서로소인 집합이다.

*(C) (A)도 (B)도 아니고, $u \notin \{v, w\} \cup N_v \cup N_w$인 꼭짓점 $u$가 있는 경우.* (B)가 아니므로 원소가 $m$개인 가르는 집합은 $N_v$나 $N_w$이다. (나)의 $G'$에서 $T$가 가르는 집합이고 $|T| \le m - 1$이라 하자. (나)에 의해 $T \cup \{u\}$는 $G$에서 가르는 집합이고 $m \le |T \cup \{u\}| = |T| + 1 \le m$이므로 원소가 $m$개이다. 따라서 $T \cup \{u\}$는 $N_v$나 $N_w$인데, $u \notin N_v \cup N_w$이므로 어긋난다. 그러므로 $\kappa_{G'}(v, w) \ge m$이고, $S_{n-1}$, (2)의 (iii), (나)에 의해 $G$에서 원소가 $m$개인 내부 서로소인 집합이 있다.

*(D) (A)도 (C)도 아닌 경우.* $N_v \cap N_w = \emptyset$이고 $V = \{v, w\} \cup N_v \cup N_w$이다. $A = N_v$, $C = N_w$라 하자. (가)에 의해 $|A| \ge m \ge 1$이므로 $A \cup C$는 공집합이 아니다. $v, w \notin A \cup C$이다((가)의 첫 문장). 
$$
F = \{e \in E : e \cap A \ne \emptyset,\ e \cap C \ne \emptyset\}
$$
로 두고 $D = (A \cup C, F)$라 하자. $e \in F$이면 $e$는 원소를 $2$개 갖고 $A \cap C = \emptyset$이므로 $e \cap A$와 $e \cap C$는 각각 원소를 하나 갖고 $e \subseteq A \cup C$이다. 따라서 $D$는 그래프이고, $(A, C)$는 [[bipartite-graph|이분 그래프]]의 정의의 세 조건을 만족하는 $D$의 이분할이다.

$K$가 $D$의 [[vertex-cover|꼭짓점 덮개]]이면 $K$는 $G$에서 $v$와 $w$를 가르는 집합이다. $K \subseteq A \cup C \subseteq V - \{v, w\}$이다. $v$와 $w$가 $G[V - K]$에서 이어져 있다고 하자. 걸음의 (3)에 의해 $G[V - K]$에 $v$에서 $w$로 가는 경로 $p$가 있고, 그 길이를 $l$이라 하자. $p(i) \in C \cup \{w\}$인 $i$ 전체의 집합은 $l$을 품으므로 최소 원소 $j$가 있고, $v \notin C \cup \{w\}$이므로 $j \ge 1$이다. $p(j - 1) \in V - (C \cup \{w\}) = \{v\} \cup A$이다. $p(j - 1) = v$라면 $p(j) \in N_v = A$인데 $A \cap (C \cup \{w\}) = \emptyset$이므로 어긋난다. 따라서 $p(j - 1) \in A$이다. $p(j) = w$라면 $p(j - 1) \in N_w = C$가 되어 $A \cap C = \emptyset$에 어긋나므로 $p(j) \in C$이다. 그러면 $e = \{p(j - 1), p(j)\}$는 $F$의 원소이고, $p$가 $G[V - K]$의 경로이므로 $e \subseteq (A \cup C) - K$이다. 이것은 꼭짓점 덮개의 (1)의 (ii)에 어긋난다. 따라서 $|K| \ge m$이다.

[[konig-matching-theorem|쾨니그의 정리]]의 (2)를 $D$, 이분할 $(A, C)$, $k = m$에 쓰면, 원소가 정확히 $m$개인 $D$의 [[matching-and-hall-theorem|매칭]] $M$이 있다. $f \in M$이면 $f \cap A$와 $f \cap C$의 하나뿐인 원소를 $x_f$, $y_f$라 하자. $f = \{x_f, y_f\}$이다. $r_f(0) = v$, $r_f(1) = x_f$, $r_f(2) = y_f$, $r_f(3) = w$인 함수 $r_f$는 $\{v, x_f\} \in E$($x_f \in N_v$), $f \in E$, $\{y_f, w\} \in E$($y_f \in N_w$)이므로 $G$의 걸음이다. $v$, $x_f$, $y_f$, $w$는 서로 다르므로($v, w \notin A \cup C$, $x_f \in A$, $y_f \in C$, $A \cap C = \emptyset$, $v \ne w$) $r_f$는 경로이고, 그 안쪽 꼭짓점 집합은 $f$이다. 매칭의 서로 다른 두 변은 서로소이므로 $\{r_f : f \in M\}$은 내부 서로소이고, $f$에 $r_f$를 대응시키는 함수는 단사이므로 원소를 $m$개 갖는다.

네 경우 가운데 하나가 늘 일어난다. (A)가 아니면 $N_v \cap N_w = \emptyset$이고, (B)도 (C)도 아니면 $V \subseteq \{v, w\} \cup N_v \cup N_w$이므로 (D)이다. 따라서 $S_n$이 참이고, 강한 귀납법에 의해 (★)이 성립한다.
:::

## 예시와 반례

:::example[세 경로와 세 꼭짓점]
꼭짓점이 $1, \dots, 6$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{3, 6\}$, $\{4, 6\}$, $\{5, 6\}$, $\{2, 5\}$인 그래프에서 $v = 1$, $w = 6$은 인접하지 않습니다. 세 경로 $1, 2, 5, 6$과 $1, 3, 6$과 $1, 4, 6$의 안쪽 꼭짓점 집합은 $\{2, 5\}$, $\{3\}$, $\{4\}$로 서로소이므로, 이 셋의 집합은 내부 서로소입니다. 한편 $\{3, 4, 5\}$를 지우면 꼭짓점 $1, 2, 6$과 변 $\{1, 2\}$만 남으므로 $\{3, 4, 5\}$는 $1$과 $6$을 가르는 집합입니다. (3)에 의해 내부 서로소인 집합은 원소가 $3$개 이하이고 가르는 집합은 원소가 $3$개 이상이므로 $\kappa_G(1, 6) = 3$이고, 위의 세 경로가 (4)의 집합입니다. 이 그래프에서 $3$과 $4$는 $1$과 $6$의 공통 이웃이어서 증명의 경우 (A)가 먼저 쓰입니다.
:::

:::counterexample[변이 겹치지 않아도 내부 서로소가 아닐 수 있다]
꼭짓점이 $1, \dots, 5$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{3, 4\}$, $\{3, 5\}$, $\{4, 5\}$인 그래프(삼각형 둘이 꼭짓점 $3$을 공유한다)에서 경로 $1, 2, 3, 5$와 $1, 3, 4, 5$는 같은 변을 지나지 않지만 둘 다 $3$을 안쪽 꼭짓점으로 가지므로 이 둘의 집합은 내부 서로소가 아닙니다. 실제로 $\{3\}$을 지우면 변 $\{1, 2\}$와 $\{4, 5\}$만 남아 $1$과 $5$가 이어져 있지 않으므로 $\kappa_G(1, 5) = 1$이고, (3)에 의해 원소가 $2$개인 내부 서로소인 집합은 없습니다. 변을 공유하지 않는 경로의 개수와 안쪽 꼭짓점을 공유하지 않는 경로의 개수는 다를 수 있습니다.
:::

:::counterexample[인접한 두 꼭짓점은 가를 수 없다]
$v$와 $w$가 인접하면 $V - \{v, w\}$의 어떤 부분집합 $S$를 지워도 변 $\{v, w\}$는 $G[V - S]$에 남으므로 $v$와 $w$는 이어져 있습니다. 그래서 가르는 집합과 $\kappa_G(v, w)$는 인접하지 않는 두 꼭짓점에서만 정의합니다. 예를 들어 $K_3$에서 $1$과 $2$는 인접하고, 경로 $1, 2$와 $1, 3, 2$의 집합은 원소가 $2$개인 내부 서로소인 집합입니다.
:::

## 확인 질문

:::check[$k = 0$이면 (4)는 무엇을 말하는가?]
공집합이 원소가 $0$개인 내부 서로소인 집합이라는 것뿐입니다. 이 경우에는 가르는 집합에 관한 가정이 필요 없습니다. $\kappa_G(v, w) = 0$인 것은 $\emptyset$이 가르는 집합일 때, 곧 $v$와 $w$가 $G$에서 이어져 있지 않을 때입니다.
:::

:::check[경로 하나로 된 집합은 내부 서로소인가?]
그렇습니다. 내부 서로소는 집합의 서로 다른 두 원소에 관한 조건이므로 원소가 하나인 집합에서는 따질 것이 없습니다((2)의 (i)). 같은 경로를 두 번 넣는 일은 집합에서는 일어나지 않으므로, 안쪽 꼭짓점이 있는 경로를 "두 개"로 세는 일도 없습니다.
:::
