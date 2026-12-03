---
title: 그래프의 사이클
title_en: Cycles in a Graph
aliases: [사이클, 회로, 닫힌 경로, cycle in a graph, cycle, closed path]
kind: definition
field: combinatorics
msc: ["05C38"]
level: undergrad
summary: 길이 3 이상인 걸음으로서 처음과 끝이 같고 그 밖에는 같은 꼭짓점을 두 번 지나지 않는 것을 사이클이라 한다. 길이 k 인 사이클은 꼭짓점 k 개와 변 k 개를 지나고 그 꼭짓점마다 사이클의 변 두 개가 붙는다. 시작점을 옮기거나 거꾸로 가도 사이클이고, 사이클 위의 변을 지워도 연결 성분은 그대로이며, 모든 꼭짓점의 차수가 2 이상인 그래프에는 사이클이 있다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, function-composition, composition-preserves-injectivity-and-surjectivity, recursion-theorem, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, walk-and-path-in-a-graph, components-of-a-graph]
sources:
  - ref: levin-discrete-mathematics
    loc: "2.1 Problems and Definitions, 미리보기 활동 'Paths and cycles' 의 머리글 source/sec_gt-intro.ptx:348–352, 용어집 Graph Theory Definitions 의 Cycle(1492–1506)과 Path(1561–1577), Named Graphs 의 C_n (1296–1308); 2.1 Additional Exercises 의 8번 (source/exercises/gt-intro.ptx:327–339); 2.2 Trees, Definition 2.2.2 (source/sec_gt-trees.ptx:85–101), Proposition 2.2.5 와 그 증명 (326–349), 소절 Spanning Trees 의 문단 446; 2.4, 소절 Hamilton Paths, source/sec_gt-paths.ptx:473–482; 2.5 Coloring, 소절 Coloring Vertices 의 Brooks' Theorem 앞 문단, source/sec_gt-coloring.ptx:594–602; 2.8 Chapter Summary, Chapter Review 의 23번 (source/exercises/gt-conc.ptx:1048–1063)"
    checked: original
    note: "출처는 cycle 을 두 곳에서 정의한다. 용어집 Cycle(1503–1504)은 '같은 꼭짓점에서 시작하고 끝나지만 그 밖에는 되풀이하는 꼭짓점이 없는 path' 이고, 용어집 Path(1574–1576)는 '같은 꼭짓점에서 시작하고 끝나는 path' 를 cycle 이라 한다. 미리보기 머리글 348–352 는 '한 꼭짓점에서 시작해 결국 자기 자신으로 돌아오는 path' 라고 적는다. 세 곳 모두 길이의 조건이 없다. 이 사이트는 처음과 끝이 같고 그 밖에는 꼭짓점을 되풀이하지 않는 걸음 가운데 길이가 3 이상인 것을 사이클로 정의한다. 길이 2 인 u, v, u 는 같은 변을 두 번 지나고, 길이가 1 이하인 것은 꼭짓점 하나에 머물거나 처음과 끝이 다르다. 출처의 Named Graphs 1296–1308 은 C_n 을 'n 개의 꼭짓점 위의 사이클, 큰 고리 하나' 라고 부른다. 이 사이트는 C_n 이라는 기호를 쓰지 않는다(르베그 강의의 칸토어 집합의 단계 C_n 과 겹친다). 2.2절 446 은 사이클 위의 변 e 를 지운 G − e 가 연결로 남는다는 것을 '그 변의 두 끝 사이에 path 가 둘 있었기 때문' 이라고 설명한다. (5)는 이것을 진술한 것이다. 2.2절 Proposition 2.2.5(나무의 잎)의 증명 338–349 는 가장 긴 path 를 잡고 그 끝 꼭짓점의 이웃이 path 밖에 있으면 더 긴 path 가, path 위에 있으면 사이클이 생긴다고 논한다. (6)의 증명은 이와 같은 발상이다. 2.5절 599 는 '사이클의 모든 꼭짓점의 차수는 2' 라고 적는다. (2)는 이것을 사이클의 변만으로 된 생성 부분그래프에서 진술한 것이다. Chapter Review 23번은 사이클이 정확히 하나인 연결 그래프에서 꼭짓점과 변의 개수가 같다는 것을 귀납법으로 보이라고 한다. (1), (3), (4), (6)은 출처에 명제로 없다. 검색어: 'cycle', 'closed', 'loop', 'longest'(원본 전체; 'closed' 는 그래프 장에서 0 건), 2.1, 2.2, 2.4 절의 Additional Exercises 와 2.8 Chapter Review 를 처음부터 읽었다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(K_n 의 이분 판정 경계, 성분 수의 변화). 자기 검토에서 증명 속 이름을 근거로 쓴 곳 2건, 근거 없던 예시 문장, 예고 2건, 부정 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 동형사상, 부분그래프, 생성 부분그래프, $G - e$는 [[graph-isomorphism|그래프의 동형]]과 [[subgraph|부분그래프]]의 것이다. $\{0, \dots, k\}$, 걸음, 길이, 지나는 꼭짓점과 변, 경로, 거꾸로 간 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다, 연결 그래프, $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다.

**사이클.** $G = (V, E)$가 그래프이고 $k \ge 3$이 정수라 하자. $G$의 길이 $k$인 걸음 $w$가 $G$의 **길이 $k$인 사이클**(cycle of length $k$)인 것은 정확히 $w(0) = w(k)$이고 $w$의 $\{0, \dots, k - 1\}$로의 제한이 단사일 때이다. 지나는 꼭짓점과 지나는 변은 걸음의 것이다. "$G$에 사이클이 있다"는 어떤 $k \ge 3$에서 $G$에 길이 $k$인 사이클이 있다는 뜻이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고, $w$가 길이 $k$인 사이클일 때 $1 \le i \le k$인 정수 $i$에 대하여 $d_i = \{w(i - 1), w(i)\}$로 쓴다($d_i$는 이 항목 안에서 쓰는 이름이다).

1. (꼭짓점과 변의 개수) $w$가 길이 $k$인 사이클이면 $w$가 지나는 꼭짓점은 $w(0), \dots, w(k - 1)$의 $k$개이고, $i$에 $d_i$를 대응시키는 함수는 $\{1, \dots, k\}$에서 $w$가 지나는 변 전체의 집합으로의 전단사이다. 따라서 $w$는 변을 $k$개 지나고, $k \le |V|$이다.
2. (사이클의 변으로 된 그래프의 차수) $w$가 사이클이고 $F$가 $w$가 지나는 변 전체의 집합이면 $(V, F)$는 $G$의 생성 부분그래프이고, $x \in V$에 대하여 $x$가 $w$가 지나는 꼭짓점이면 $\deg_{(V, F)}(x) = 2$, 아니면 $\deg_{(V, F)}(x) = 0$이다.
3. (시작점 옮기기와 거꾸로 가기) $w$가 길이 $k$인 사이클이라 하자.
   - (i) $s$가 $0 \le s \le k - 1$인 정수이면, $0 \le i \le k - s$에서 값이 $w(s + i)$이고 $k - s \le i \le k$에서 값이 $w(s + i - k)$인 함수 $\{0, \dots, k\} \to V$가 있고(두 범위가 겹치는 $i = k - s$에서 $w(k) = w(0)$), 이것은 시작점이 $w(s)$인 길이 $k$인 사이클이다. 이것을 $w$의 **시작점을 $w(s)$로 옮긴 사이클**이라 한다.
   - (ii) $w$를 거꾸로 간 걸음은 길이 $k$인 사이클이다.
   - (iii) (i)과 (ii)의 사이클이 지나는 꼭짓점과 변은 $w$의 것과 같다. $w$가 지나는 변 $d$마다, 지나는 꼭짓점과 변이 $w$의 것과 같은 길이 $k$인 사이클 $c$로서 마지막 변 $\{c(k - 1), c(k)\}$가 $d$인 것이 있다.
4. (경로와 사이클)
   - (i) $w$가 길이 $k$인 사이클이면 $w$의 $0$부터 $k - 1$까지의 부분은 $w(0)$에서 $w(k - 1)$로 가는 길이 $k - 1$인 경로이고, $\{w(k - 1), w(0)\} \in E$이다.
   - (ii) 거꾸로 $p$가 $u$에서 $v$로 가는 길이 $l \ge 2$인 경로이고 $\{v, u\} \in E$이면, $0 \le i \le l$에서 값이 $p(i)$이고 $l + 1$에서 값이 $u$인 함수 $\{0, \dots, l + 1\} \to V$는 길이 $l + 1$인 사이클이다.
5. (사이클 위의 변) $d = \{x, y\}$가 $G$의 어떤 사이클이 지나는 변이면 $x$와 $y$는 $G - d$에서 이어져 있다. 따라서 $\mathcal{C}_{G - d} = \mathcal{C}_G$이고, $G$가 연결 그래프이면 $G - d$도 연결 그래프이다.
6. (차수가 모두 $2$ 이상이면 사이클이 있다) $G$의 모든 꼭짓점의 차수가 $2$ 이상이면 $G$에 사이클이 있다.
7. (부분그래프와 동형사상) $H$가 $G$의 부분그래프이면 $H$의 사이클은 $G$의 사이클이다. $f : V \to V'$이 $G$에서 그래프 $G' = (V', E')$으로의 동형사상이고 $w$가 $G$의 길이 $k$인 사이클이면 $f \circ w$는 $G'$의 길이 $k$인 사이클이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)과 그 항목의 4(위로 유계인 정수의 집합의 최대 원소)를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; isomorphisms, subgraphs, spanning subgraphs and $G - e$ are as in the entries on isomorphisms of graphs and on subgraphs. $\{0, \dots, k\}$, walks, lengths, visited vertices and traversed edges, paths, reverses and parts of walks are as in the entry on walks and paths in a graph, and being joined, connected graphs and $\mathcal{C}_G$ are as in the entry on connected graphs and components of a graph.

**Cycles.** Let $G = (V, E)$ be a graph and $k \ge 3$ an integer. A walk $w$ of length $k$ in $G$ is a **cycle of length $k$** in $G$ exactly when $w(0) = w(k)$ and the restriction of $w$ to $\{0, \dots, k - 1\}$ is injective. Visited vertices and traversed edges are those of the walk. "$G$ has a cycle" means that $G$ has a cycle of length $k$ for some $k \ge 3$.

The following hold. Below, $G = (V, E)$ is a graph, and when $w$ is a cycle of length $k$ we write $d_i = \{w(i - 1), w(i)\}$ for integers $i$ with $1 \le i \le k$ ($d_i$ is a name used only in this entry).

1. (Numbers of vertices and edges) If $w$ is a cycle of length $k$, then the vertices visited by $w$ are the $k$ vertices $w(0), \dots, w(k - 1)$, and the function sending $i$ to $d_i$ is a bijection from $\{1, \dots, k\}$ to the set of edges traversed by $w$. Hence $w$ traverses $k$ edges, and $k \le |V|$.
2. (Degrees in the graph of the edges of a cycle) If $w$ is a cycle and $F$ is the set of edges traversed by $w$, then $(V, F)$ is a spanning subgraph of $G$, and for $x \in V$ we have $\deg_{(V, F)}(x) = 2$ if $x$ is visited by $w$, and $\deg_{(V, F)}(x) = 0$ otherwise.
3. (Moving the start and reversing) Let $w$ be a cycle of length $k$.
   - (i) If $s$ is an integer with $0 \le s \le k - 1$, then there is a function $\{0, \dots, k\} \to V$ with value $w(s + i)$ for $0 \le i \le k - s$ and value $w(s + i - k)$ for $k - s \le i \le k$ (at $i = k - s$, where the ranges overlap, $w(k) = w(0)$), and it is a cycle of length $k$ starting at $w(s)$. It is called the cycle obtained from $w$ by **moving the start to $w(s)$**.
   - (ii) The reverse of $w$ is a cycle of length $k$.
   - (iii) The cycles in (i) and (ii) visit the same vertices and traverse the same edges as $w$. For every edge $d$ traversed by $w$ there is a cycle $c$ of length $k$, visiting the same vertices and traversing the same edges as $w$, whose last edge $\{c(k - 1), c(k)\}$ is $d$.
4. (Paths and cycles)
   - (i) If $w$ is a cycle of length $k$, then the part of $w$ from $0$ to $k - 1$ is a path of length $k - 1$ from $w(0)$ to $w(k - 1)$, and $\{w(k - 1), w(0)\} \in E$.
   - (ii) Conversely, if $p$ is a path of length $l \ge 2$ from $u$ to $v$ and $\{v, u\} \in E$, then the function $\{0, \dots, l + 1\} \to V$ with value $p(i)$ for $0 \le i \le l$ and value $u$ at $l + 1$ is a cycle of length $l + 1$.
5. (Edges on a cycle) If $d = \{x, y\}$ is an edge traversed by some cycle of $G$, then $x$ and $y$ are joined in $G - d$. Hence $\mathcal{C}_{G - d} = \mathcal{C}_G$, and if $G$ is connected, so is $G - d$.
6. (Minimum degree at least $2$ gives a cycle) If every vertex of $G$ has degree at least $2$, then $G$ has a cycle.
7. (Subgraphs and isomorphisms) If $H$ is a subgraph of $G$, then cycles in $H$ are cycles in $G$. If $f : V \to V'$ is an isomorphism from $G$ to a graph $G' = (V', E')$ and $w$ is a cycle of length $k$ in $G$, then $f \circ w$ is a cycle of length $k$ in $G'$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1) and statement 4 (greatest elements of sets of integers bounded above) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

사이클은 한 꼭짓점에서 출발해 변을 따라 돌다가, 도중에 같은 꼭짓점을 다시 밟지 않고 출발점으로 돌아오는 고리입니다. 끝값 $w(k)$만 출발점 $w(0)$과 같고 나머지 $w(0), \dots, w(k - 1)$은 모두 다릅니다. 길이를 $3$ 이상으로 두는 까닭은 길이 $2$의 $u, v, u$가 같은 변 $\{u, v\}$를 갔다가 되돌아오는 것일 뿐 고리를 이루지 않기 때문입니다. 실제로 (1)의 증명에서 변 $k$개가 서로 다르다는 것을 보일 때 $k \ne 2$가 쓰입니다.

고리에는 처음이 따로 없으므로 어느 꼭짓점에서 출발해도, 어느 방향으로 돌아도 같은 고리입니다((3)). 고리 위의 꼭짓점은 들어오는 변 하나와 나가는 변 하나에 붙어 있고((2)), 고리 위의 변 하나를 끊어도 그 두 끝은 고리의 나머지를 돌아 이어져 있습니다((5)).

모든 꼭짓점에 변이 두 개 이상 붙어 있으면, 지난 꼭짓점을 다시 밟지 않고 걷다가 더는 새 꼭짓점이 없을 때 마지막 꼭짓점의 다른 변이 이미 지난 꼭짓점으로 이어져 고리가 생깁니다((6)). 증명은 이것을 가장 긴 경로로 적습니다.

## 증명

:::idea
(1), (2)는 $w$가 $\{0, \dots, k - 1\}$ 위에서 단사이고 $w(k) = w(0)$이라는 것으로 번호를 비교한다. (3)은 번호를 $s$만큼 돌린 것이고, (5)는 (3)으로 지울 변을 마지막에 둔 뒤 (4)의 경로를 쓴다. (6)은 가장 긴 경로의 끝 꼭짓점의 이웃을 본다.
:::

:::hint
(1)에서 $d_i = d_k$($i < k$)이면 $w(i - 1) \in \{w(k - 1), w(0)\}$입니다. $i - 1$과 $k - 1$, $0$은 모두 $\{0, \dots, k - 1\}$에 있습니다.
:::

:::hint
(6)에서 길이가 가장 긴 경로 $p$의 끝 $x = p(l)$의 이웃은 모두 $p$가 지나는 꼭짓점입니다. 그렇지 않으면 경로를 늘일 수 있습니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을 뜻한다. $w$의 $\{0, \dots, k - 1\}$로의 제한이 단사라는 것을 "(단)"이라 부른다. $k \ge 3$이므로 $k - 1 \ge 2$이다.

**(1)의 증명.** $w(k) = w(0)$이므로 $w$의 상은 $w(\{0, \dots, k - 1\})$이고, (단)과 걸음의 (1)의 (i), [[image-of-finite-set|유한집합의 상]]의 2에 의해 원소를 $k$개 갖는다. 그것은 $V$의 부분집합이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $k \le |V|$이다.

$i$에 $d_i$를 대응시키는 함수는 정의에 의해 지나는 변 전체로의 전사이다. 단사임을 보이자. $1 \le i < j \le k$이고 $d_i = d_j$라 하자. $j \le k - 1$이면 네 번호 $i - 1, i, j - 1, j$가 모두 $\{0, \dots, k - 1\}$에 있다. $w(i - 1) \in d_j = \{w(j - 1), w(j)\}$이므로 (단)에 의해 $i - 1 = j - 1$이거나 $i - 1 = j$인데, 이것은 $i - 1 < i < j$, $i - 1 < j - 1$((Z7))과 (Z5)에 어긋난다. $j = k$이면 $d_k = \{w(k - 1), w(0)\}$이고 $w(i - 1) \in d_k$이므로 (단)에 의해 $i - 1 = k - 1$이거나 $i - 1 = 0$이다. $i \le k - 1$이므로 앞의 것은 아니고 $i = 1$이다. 그러면 $w(1) \in \{w(k - 1), w(0)\}$이고 (단)에 의해 $1 = k - 1$이거나 $1 = 0$이다. $1 \ne 0$이고 $k - 1 \ge 2$이므로 어느 것도 아니다. 따라서 함수는 전단사이고 [[finite-set]]의 (F2), (F4)에 의해 지나는 변은 $k$개이다.

**(2)의 증명.** $F$의 원소는 $E$의 원소이므로 [[subgraph|부분그래프]]의 (5)의 (i)에 의해 $(V, F)$는 생성 부분그래프이다. $x$가 $w$가 지나는 꼭짓점이 아니면 $F$의 변은 지나는 꼭짓점 둘로 이루어지므로 $x$를 포함하지 않고 차수는 $0$이다.

$x = w(s)$, $0 \le s \le k - 1$이라 하자((1)에 의해 이런 $s$가 있고 (단)에 의해 하나뿐이다). $x \in d_i$인 $i \in \{1, \dots, k\}$를 찾자. $i - 1 \in \{0, \dots, k - 1\}$이므로 (단)에 의해 $w(i - 1) = x$인 것은 정확히 $i = s + 1$일 때이다. $w(i) = x$인 것은, $i \le k - 1$이면 (단)에 의해 정확히 $i = s$일 때이고, $i = k$이면 $w(k) = w(0)$이므로 정확히 $s = 0$일 때이다. 따라서 $x \in d_i$인 $i$의 집합은 $s \ge 1$이면 $\{s, s + 1\}$, $s = 0$이면 $\{1, k\}$이다. 두 경우 모두 원소가 $2$개이다($s \ne s + 1$이고, $k \ge 3$이므로 $1 \ne k$, [[graph|그래프]]의 (1)의 (i)). (1)의 함수($i$에 $d_i$를 대응시키는 것)는 단사이므로 유한집합의 상의 2에 의해 $x$를 포함하는 $F$의 변은 정확히 $2$개이다. 곧 $\deg_{(V, F)}(x) = 2$이다.

**(3)의 증명.** (i) 두 범위의 값은 (Z7)에 의해 각각 $\{s, \dots, k\}$와 $\{0, \dots, s\}$의 번호에서 $w$의 값이고, 겹치는 $i = k - s$에서 $w(k) = w(0)$이므로 [[recursion-theorem|재귀 정리]]의 (1)에 의해 함수 $c$가 있다. $c(0) = w(s)$이고 $c(k) = w(s)$이다. $1 \le i \le k$이면, $i \le k - s$일 때 $\{c(i - 1), c(i)\} = d_{s + i}$이고($1 \le s + i \le k$), $i \ge k - s + 1$일 때 $\{c(i - 1), c(i)\} = d_{s + i - k}$이다($1 \le s + i - k \le s$; $i - 1 = k - s$이면 $c(i - 1) = w(0)$). 따라서 $c$는 걸음이고, 지나는 변은 $d_{s + 1}, \dots, d_k$와 $d_1, \dots, d_s$, 곧 $w$의 것과 같다. $0 \le i \le k - 1$이면 $c(i) = w(t(i))$이고 $t(i)$는 $i \le k - s - 1$이면 $s + i \in \{s, \dots, k - 1\}$, $k - s \le i$이면 $s + i - k \in \{0, \dots, s - 1\}$이다. 두 범위는 서로소이고 각 범위에서 $t$는 단사이므로 $t$는 $\{0, \dots, k - 1\}$에서 $\{0, \dots, k - 1\}$로의 단사이고, (단)에 의해 $c$는 $\{0, \dots, k - 1\}$ 위에서 단사이다. 지나는 꼭짓점도 $w(0), \dots, w(k - 1)$로 같다.

(ii) 걸음의 (2)의 (i)에 의해 $r(i) = w(k - i)$는 길이 $k$인 걸음이고 지나는 꼭짓점과 변이 $w$의 것과 같다. $r(0) = w(k) = w(0) = r(k)$이다. $0 \le i \le k - 1$에서 $r(0) = w(0)$이고 $1 \le i \le k - 1$이면 $r(i) = w(k - i)$, $k - i \in \{1, \dots, k - 1\}$이므로, 번호 $0$과 $k - i$들이 서로 다르고 (단)에 의해 $r$은 $\{0, \dots, k - 1\}$ 위에서 단사이다.

(iii) 첫 문장은 (i), (ii)의 증명에 있다. $d = d_t$($1 \le t \le k$)라 하자. $t = k$이면 $c = w$로 둔다. $t \le k - 1$이면 (i)을 $s = t$에 쓴 $c$의 마지막 변은 $i = k \ge k - t + 1$이므로 $d_{t + k - k} = d_t$이다.

**(4)의 증명.** (i) 걸음의 (2)의 (iii)에 의해 $w$의 $0$부터 $k - 1$까지의 부분은 $w(0)$에서 $w(k - 1)$로 가는 길이 $k - 1$인 걸음이고 (단)에 의해 단사이다. $\{w(k - 1), w(k)\} \in E$이고 $w(k) = w(0)$이다.

(ii) 함수 $c$는 $1 \le i \le l$에서 $\{c(i - 1), c(i)\} = \{p(i - 1), p(i)\} \in E$이고 $\{c(l), c(l + 1)\} = \{v, u\} \in E$이므로 길이 $l + 1 \ge 3$인 걸음이다. $c(0) = u = c(l + 1)$이고, $c$의 $\{0, \dots, l\}$로의 제한은 $p$이므로 단사이다.

**(5)의 증명.** $d$를 지나는 사이클을 $w$, 그 길이를 $k$라 하자. (3)의 (iii)에 의해 마지막 변이 $d$이고 지나는 변이 $w$의 것과 같은 길이 $k$인 사이클 $c$가 있다. $d = \{c(k - 1), c(0)\}$이다. (4)의 (i)에 의해 $c$의 $0$부터 $k - 1$까지의 부분 $q$는 $c(0)$에서 $c(k - 1)$로 가는 걸음이고 그것이 지나는 변은 $c$의 변 $\{c(i - 1), c(i)\}$($1 \le i \le k - 1$)이다. (1)을 $c$에 쓰면 이 변들은 마지막 변 $d$와 다르므로 $E - \{d\}$의 원소이다. 걸음의 (5)의 (i)에 의해 $q$는 $G - d$의 걸음이므로 $d$의 두 끝은 $G - d$에서 이어져 있다. 성분의 (7)의 (ii)에 의해 나머지가 성립한다.

**(6)의 증명.** $L$을 $G$에 길이 $l$인 경로가 있는 정수 $l \ge 0$ 전체의 집합이라 하자. $V \ne \emptyset$이므로 걸음의 (1)의 (ii)에 의해 $0 \in L$이고, 걸음의 (4)에 의해 $L$은 $|V| - 1$로 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소 $l$이 있다. 길이 $l$인 경로 $p$를 하나 잡고 $x = p(l)$, $P = p(\{0, \dots, l\})$이라 하자.

$y \in \Gamma_G(x)$이면 $y \in P$이다. 그렇지 않다면 $0 \le i \le l$에서 $p(i)$, $l + 1$에서 $y$인 함수는 $\{x, y\} \in E$이므로 걸음이고, $y \notin P$이므로 단사이어서 길이 $l + 1$인 경로가 되어 $l$이 최대라는 것에 어긋난다. 따라서 [[graph|그래프]]의 (2)의 (i)과 함께 $\Gamma_G(x) \subseteq P - \{x\} = p(\{0, \dots, l - 1\})$이다($p$는 단사이다). $l = 0$이면 오른쪽은 공집합인데 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $|\Gamma_G(x)| = \deg_G(x) \ge 2$이므로 어긋난다. 따라서 $l \ge 1$이다. $\Gamma_G(x) \subseteq \{p(l - 1)\}$이면 유한집합의 부분집합의 1에 의해 $|\Gamma_G(x)| \le 1$이어서 어긋나므로, $p(l - 1)$이 아닌 이웃 $y = p(j)$, $0 \le j \le l - 1$이 있고 $j \ne l - 1$이므로 (Z5), (Z1)에 의해 $j \le l - 2$이다. 걸음의 (2)의 (iii)에 의해 $p$의 $j$부터 $l$까지의 부분은 $y$에서 $x$로 가는 길이 $l - j \ge 2$인 경로이고 $\{x, y\} \in E$이므로, (4)의 (ii)에 의해 길이 $l - j + 1$인 사이클이 있다.

**(7)의 증명.** 걸음의 (5)의 (i)에 의해 $H$의 걸음은 $G$의 걸음이고, $w(0) = w(k)$와 (단)은 공역과 상관없다. 걸음의 (5)의 (ii)에 의해 $f \circ w$는 길이 $k$인 걸음이고, $(f \circ w)(0) = f(w(0)) = f(w(k)) = (f \circ w)(k)$이며, $f$와 $w$의 제한이 단사이므로 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 1에 의해 $f \circ w$의 제한도 단사이다.
:::

## 예시와 반례

:::example[$K_4$의 사이클]
$K_4$에서 $1, 2, 3, 1$은 길이 $3$인 사이클이고 $1, 2, 3, 4, 1$은 길이 $4$인 사이클입니다. 뒤의 것이 지나는 변은 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 1\}$의 넷이고((1)), 그 변만으로 된 생성 부분그래프에서 네 꼭짓점의 차수는 모두 $2$입니다((2)). 시작점을 $3$으로 옮기면 $3, 4, 1, 2, 3$이고, 거꾸로 가면 $1, 4, 3, 2, 1$입니다. 변 $\{4, 1\}$을 지워도 (5)에 의해 $4$와 $1$은 $4, 3, 2, 1$로 이어져 있습니다. 한편 $1, 2, 1$은 처음과 끝이 같은 길이 $2$인 걸음이지만 사이클이 아닙니다.
:::

:::counterexample[꼭짓점 1 을 두 번 지나는 닫힌 걸음]
$V = \{1, 2, 3, 4, 5\}$,
$$
\begin{aligned}
E = \{&\{1, 2\}, \{2, 3\}, \{3, 1\}, \\
&\{1, 4\}, \{4, 5\}, \{5, 1\}\}
\end{aligned}
$$
인 그래프에서 $1, 2, 3, 1, 4, 5, 1$은 처음과 끝이 같은 길이 $6$인 걸음입니다. 그러나 $w(0) = w(3) = 1$이어서 $\{0, \dots, 5\}$ 위에서 단사가 아니므로 사이클이 아닙니다. 실제로 이 걸음이 지나는 변 여섯 개만으로 된 그래프에서 꼭짓점 $1$의 차수는 $4$여서, (2)는 이런 닫힌 걸음에서는 성립하지 않습니다. 이 걸음은 길이 $3$인 두 사이클 $1, 2, 3, 1$과 $1, 4, 5, 1$을 이은 것입니다.
:::

## 확인 질문

:::check[모든 꼭짓점의 차수가 1 인 그래프에 사이클이 있을 수 있는가?]
없습니다. 사이클 $w$가 있다면 그것이 지나는 꼭짓점 $x$는 (2)에 의해 $w$의 변만으로 된 생성 부분그래프에서 차수가 $2$이고, [[subgraph|부분그래프]]의 (4)의 (i)에 의해 $2 \le \deg_G(x) = 1$이 되어 어긋납니다.
:::

:::check[꼭짓점이 3개인 그래프에 사이클이 있으면 그 그래프는 무엇인가?]
$K_3$처럼 세 꼭짓점 위의 완전그래프입니다. (1)에 의해 사이클의 길이 $k$는 $3 \le k \le 3$, 곧 $3$이고 사이클은 세 꼭짓점을 모두 지나며 서로 다른 변 $3$개를 지납니다. 꼭짓점 셋 위의 변은 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)에 의해 많아야 $3$개이므로 변 집합은 그 세 변이고, 같은 (5)의 등호 조건에 의해 완전그래프입니다.
:::
