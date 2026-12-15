---
title: 오레 정리
title_en: Ore's Theorem
aliases: [오레의 정리, 오레 조건, 가장 긴 경로, 경로를 사이클로 닫기, Ore's theorem, Ore condition, Ore property, longest path]
kind: theorem
field: combinatorics
msc: ["05C45", "05C38"]
level: undergrad
summary: 꼭짓점이 n개(n ≥ 3)인 그래프에서 인접하지 않는 서로 다른 두 꼭짓점의 차수의 합이 언제나 n 이상이면 해밀턴 사이클이 있다. 증명은 가장 긴 경로를 잡고, 두 끝의 이웃이 많으면 그 경로가 지나는 꼭짓점들로 사이클을 만들 수 있다는 것과, 연결 그래프에서 모든 꼭짓점을 지나지 않는 사이클이 있으면 그 사이클과 길이가 같은 경로가 생긴다는 것을 쓴다. 차수의 합이 n 이상인 인접하지 않는 두 꼭짓점을 잇는 변을 더한 그래프에 해밀턴 사이클이 있으면 원래 그래프에도 있다는 것도 보인다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, hamiltonian-cycle, hamiltonian-necessary-conditions]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.3 Hamilton Cycles and Paths, Theorem 5.3.2 와 그 앞 문단과 증명, p.101–102; 4.4 Introduction to Graph Theory, path 와 cycle 의 길이, p.83"
    checked: original
    note: "Theorem 5.3.2 (Ore) 는 꼭짓점이 n ≥ 3 개인 단순 그래프에서 'v 와 w 가 인접하지 않을 때마다'(whenever v and w are not adjacent) d(v) + d(w) ≥ n 이면 Hamilton cycle 이 있다고 진술한다. 출처는 v ≠ w 를 적지 않고, 이 사이트의 (6)은 Grinberg 처럼 서로 다르고 인접하지 않는 두 꼭짓점에 대해서만 가정한다. 앞 문단은 Hamilton cycle 을 보장하는 조건의 열쇠가 많은 꼭짓점에 많은 변을 요구하는 것이라고 적는다. 증명은 먼저 G 가 연결임을 두 연결 성분의 꼭짓점 수 n_1, n_2 로 d(v) + d(w) ≤ n_1 + n_2 − 2 < n 을 얻어 보이고((1)), 가장 긴 path v_1, …, v_k 를 잡는다. k < n 이면 path 밖의 꼭짓점 w 가 path 위의 꼭짓점과 인접하므로, v_1 과 v_k 가 인접할 때와 인접하지 않을 때(W = {v_{l+1} : v_l 은 v_k 의 이웃} 과 N(v_1) 의 공통 원소 v_j 로 같은 꼭짓점들의 cycle v_1, v_j, …, v_k, v_{j−1}, …, v_1 을 만든다) 모두 더 긴 path 가 생겨 어긋난다고 보이고, k = n 이 된 Hamilton path 에 같은 셈을 다시 써서 Hamilton cycle 을 만든다. 이 사이트의 (2)–(5)는 이 단계들을 진술로 나눈 것이고, (3)의 번호 집합 I_0, I_1 은 출처의 N(v_1) 과 W 의 번호이다. 출처는 꼭짓점 w 를 붙인 꼭짓점 k + 1 개의 path 를 'path of length k + 1' 이라 적는데, 4.4 절은 path 의 길이를 변의 개수로 정의한다(p.83). 어느 쪽으로 세든 원래 path 보다 길다는 결론은 같다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.14.2 Sufficient criteria: Ore and Dirac, Theorem 2.14.4 와 그 증명, p.67–69 (g.txt:3047–3161); Exercise 2.22, p.69 (3179–3189); 2.11 The longest path trick, Proposition 2.11.1 의 증명, p.51–52 (2377–2434)"
    checked: original
    note: "Theorem 2.14.4 는 꼭짓점이 n ≥ 3 개이고 서로 다르고 인접하지 않는 두 꼭짓점 x, y 마다 deg x + deg y ≥ n 이면 hamc 가 있다고 진술한다. (6)이 이것이다. 출처는 이 증명이 Ore 의 원래 증명을 고쳐 쓴 것이라 적고, V 의 원소를 한 번씩 늘어놓은 listing 과 그 hamness(이웃한 두 원소가 인접하는 자리의 개수. 마지막과 처음도 이웃으로 본다)를 정의한 뒤, hamness 가 n 보다 작으면 인접하지 않는 v_i, v_{i+1} 에 대하여 v_i v_j 와 v_{i+1} v_{j+1} 이 모두 변인 j 를 두 집합의 크기의 합으로 찾고 한 구간을 뒤집어 hamness 를 늘린다(Claim 1). 이 사이트는 listing 대신 가장 긴 경로를 쓰지만, 번호의 두 집합이 겹치는 자리를 찾아 한쪽 구간을 뒤집는 (3)은 같은 발상이다. Claim 1 의 증명 끝 문장은 새 hamness 가 'm 보다' 1 이나 2 크다고 적는데, 이 증명에서 원래 hamness 의 이름은 k 이다. Exercise 2.22 (a)는 (7)과 같은 진술을 증명하라고 하고, (b)는 hamc 를 hamp 로 바꾸어도 되는지 묻는다. 2.11절(The longest path trick)의 Proposition 2.11.1 의 증명은 가장 긴 경로가 있다는 것을 경로의 길이가 |V| − 1 이하라는 것으로 보이고, 끝점의 이웃이 경로 밖에 있으면 경로를 늘일 수 있다는 논법을 쓴다. (2)는 같은 논법이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계값 반례, 출처 인용 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 생성 부분그래프와 $G + e$는 [[subgraph|부분그래프]]의 것이다. $\{0, \dots, k\}$, 걸음, 길이, 지나는 꼭짓점과 변, 경로, 거꾸로 간 걸음, 이은 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다, $[v]_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 사이클과 시작점을 옮긴 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이고, 해밀턴 경로와 해밀턴 사이클은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 것이다.

**가장 긴 경로.** $G$의 길이 $l$인 경로 $p$가 $G$의 **가장 긴 경로**(longest path)인 것은 정확히 $G$의 모든 경로의 길이가 $l$ 이하일 때이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이며, 길이 $l$인 경로 $p$에 대하여 $p$가 지나는 꼭짓점 전체의 집합 $p(\{0, \dots, l\})$을 $P$로 쓴다.

1. (이어져 있지 않은 두 꼭짓점)
   - (i) $u, v \in V$가 $G$에서 이어져 있지 않으면 $u \ne v$이고 $\{u, v\} \notin E$이며 $\deg_G(u) + \deg_G(v) \le n - 2$이다.
   - (ii) 따라서 서로 다르고 인접하지 않는 모든 두 꼭짓점 $u$, $v$에서 $\deg_G(u) + \deg_G(v) \ge n - 1$이면 $G$는 연결 그래프이다.
2. (가장 긴 경로) $G$에는 가장 긴 경로가 있다. $p$가 길이 $l$인 가장 긴 경로이면 $\Gamma_G(p(0)) \subseteq P$이고 $\Gamma_G(p(l)) \subseteq P$이다.
3. (경로를 사이클로 닫기) $p$가 길이 $k \ge 2$인 경로이고
   $$
   \begin{aligned}
   &|\Gamma_G(p(0)) \cap P| \\
   &\quad + |\Gamma_G(p(k)) \cap P| \ge k + 1
   \end{aligned}
   $$
   이면, $G$에 길이 $k + 1$인 사이클로서 지나는 꼭짓점 전체의 집합이 $P$인 것이 있다.
4. (빠져나가는 변) $G$가 연결 그래프라 하자.
   - (i) $Q$가 $V$의 공집합이 아닌 부분집합이고 $Q \ne V$이면 $x \in Q$, $y \in V - Q$, $\{x, y\} \in E$인 꼭짓점 $x$, $y$가 있다.
   - (ii) $G$에 길이 $k$인 사이클 $c$가 있고 $c$가 지나는 꼭짓점 전체의 집합이 $V$와 다르면, $G$에 길이 $k$인 경로가 있다.
5. (가장 긴 경로로 해밀턴 사이클 얻기) $G$가 연결 그래프이고 $n \ge 3$이며, $p$가 길이 $l$인 $G$의 가장 긴 경로이고, $\{p(0), p(l)\} \in E$이거나 $\deg_G(p(0)) + \deg_G(p(l)) \ge l + 1$이라 하자. 그러면 $l = n - 1$이고, 지나는 꼭짓점 전체의 집합이 $P = V$인 길이 $n$인 사이클, 곧 해밀턴 사이클이 $G$에 있다.
6. (오레 정리) $n \ge 3$이고, 서로 다르고 인접하지 않는 모든 두 꼭짓점 $u$, $v$에서
   $$
   \deg_G(u) + \deg_G(v) \ge n
   $$
   이면 $G$에 해밀턴 사이클이 있다.
7. (변 하나 더하기) $n \ge 3$이고, $u$, $v$가 서로 다르고 인접하지 않는 $G$의 꼭짓점이며 $\deg_G(u) + \deg_G(v) \ge n$이라 하자. $e = \{u, v\}$를 더한 그래프 $G + e$에 해밀턴 사이클이 있으면 $G$에도 해밀턴 사이클이 있다.

(6)의 가정을 **오레 조건**(Ore condition)이라 한다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 3, 4(아래로 유계인 정수의 집합의 최소 원소, 위로 유계인 정수의 집합의 최대 원소)를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency and the neighbourhood $\Gamma_G(v)$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; spanning subgraphs and $G + e$ are as in the entry on subgraphs. $\{0, \dots, k\}$, walks, lengths, the vertices and edges a walk passes through, paths, reverses, concatenations and parts of walks are as in the entry on walks and paths in a graph; being joined, $[v]_G$ and connected graphs are as in the entry on connected graphs and components; cycles and cycles with a shifted starting point are as in the entry on cycles in a graph; Hamiltonian paths and cycles are as in the entry on Hamiltonian cycles and paths.

**Longest paths.** A path $p$ of $G$ of length $l$ is a **longest path** of $G$ if every path of $G$ has length at most $l$.

The following hold. Below, $G = (V, E)$ is a graph, $n = |V|$, and for a path $p$ of length $l$ we write $P$ for the set $p(\{0, \dots, l\})$ of vertices it passes through.

1. (Two vertices that are not joined)
   - (i) If $u, v \in V$ are not joined in $G$, then $u \ne v$, $\{u, v\} \notin E$ and $\deg_G(u) + \deg_G(v) \le n - 2$.
   - (ii) Hence if $\deg_G(u) + \deg_G(v) \ge n - 1$ for any two distinct non-adjacent vertices $u$, $v$, then $G$ is connected.
2. (Longest paths) $G$ has a longest path. If $p$ is a longest path of length $l$, then $\Gamma_G(p(0)) \subseteq P$ and $\Gamma_G(p(l)) \subseteq P$.
3. (Closing a path into a cycle) If $p$ is a path of length $k \ge 2$ and
   $$
   \begin{aligned}
   &|\Gamma_G(p(0)) \cap P| \\
   &\quad + |\Gamma_G(p(k)) \cap P| \ge k + 1,
   \end{aligned}
   $$
   then $G$ has a cycle of length $k + 1$ whose set of vertices is $P$.
4. (Leaving edges) Let $G$ be connected.
   - (i) If $Q$ is a nonempty subset of $V$ with $Q \ne V$, then there are vertices $x \in Q$ and $y \in V - Q$ with $\{x, y\} \in E$.
   - (ii) If $G$ has a cycle $c$ of length $k$ whose set of vertices differs from $V$, then $G$ has a path of length $k$.
5. (Hamiltonian cycles from longest paths) Let $G$ be connected with $n \ge 3$, let $p$ be a longest path of $G$ of length $l$, and suppose $\{p(0), p(l)\} \in E$ or $\deg_G(p(0)) + \deg_G(p(l)) \ge l + 1$. Then $l = n - 1$, and $G$ has a cycle of length $n$ whose set of vertices is $P = V$, that is, a Hamiltonian cycle.
6. (Ore's theorem) If $n \ge 3$ and
   $$
   \deg_G(u) + \deg_G(v) \ge n
   $$
   for any two distinct non-adjacent vertices $u$, $v$, then $G$ has a Hamiltonian cycle.
7. (Adding one edge) Let $n \ge 3$, let $u$, $v$ be distinct non-adjacent vertices of $G$ with $\deg_G(u) + \deg_G(v) \ge n$, and let $e = \{u, v\}$. If $G + e$ has a Hamiltonian cycle, then so does $G$.

The hypothesis of (6) is called the **Ore condition**. In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statements 3 and 4 (least elements of sets of integers bounded below, greatest elements of sets of integers bounded above) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

해밀턴 사이클이 있는지 판정하기는 어렵지만, 변이 아주 많으면 있을 것 같습니다. 오레 정리는 "변이 많다"를 "인접하지 않는 두 꼭짓점은 둘이 합쳐 이웃이 $n$개 이상"으로 재서 해밀턴 사이클을 보장합니다.

증명의 중심은 가장 긴 경로입니다. 가장 긴 경로의 끝에서는 더 나아갈 수 없으므로 두 끝의 이웃은 모두 경로 위에 있습니다((2)). 두 끝이 경로 위에 이웃을 충분히 많이 가지면, 경로 위의 어떤 자리 $i$에서 "앞 끝이 $p(i)$와 인접하고 뒤 끝이 바로 앞 꼭짓점 $p(i - 1)$과 인접하는" 일이 생깁니다. 그러면 경로를 $p(i - 1)$과 $p(i)$ 사이에서 끊고 앞부분을 뒤집어 붙여 두 끝이 인접한 경로를 만들고, 그것을 닫아 같은 꼭짓점들을 지나는 사이클을 얻습니다((3)). 이 사이클이 모든 꼭짓점을 지나지 않으면, 연결 그래프이므로 사이클에서 밖으로 나가는 변이 있고, 사이클을 그 앞에서 끊어 그 변을 붙이면 원래 경로보다 긴 경로가 생겨 가장 길다는 것에 어긋납니다((4), (5)).

"서로 다르고 인접하지 않는 두 꼭짓점"만 따지는 것은, 증명에서 조건을 쓰는 두 곳((1)의 (ii)의 이어져 있지 않은 두 꼭짓점과 (6)의 증명에서 인접하지 않는 가장 긴 경로의 두 끝)이 모두 서로 다르고 인접하지 않는 두 꼭짓점이기 때문입니다. 완전그래프처럼 인접하지 않는 두 꼭짓점이 없으면 조건은 저절로 성립합니다. $n \ge 3$은 빼면 안 됩니다. 꼭짓점이 $2$개인 $K_2$에서는 조건이 저절로 성립하지만 사이클이 없습니다.

## 증명

:::idea
가장 긴 경로 $p$를 잡는다. 두 끝의 이웃이 모두 $p$ 위에 있으므로 차수의 합이 $l + 1$ 이상이면 번호의 두 집합 $\{i : p(i) \sim p(0)\}$과 $\{i : p(i - 1) \sim p(l)\}$이 $\{1, \dots, l\}$ 안에서 겹치고, 겹치는 $i$에서 앞부분을 뒤집어 사이클을 만든다. 연결 그래프에서 이 길이 $l + 1$인 사이클이 $V$ 전체를 지나지 않으면 길이 $l + 1$인 경로가 생기므로, 사이클은 해밀턴 사이클이다. (7)은 $G + e$의 해밀턴 사이클에서 $e$를 떼어 낸 $G$의 해밀턴 경로에 (3)을 쓴다.
:::

:::hint
(3)에서 $i$가 두 집합에 모두 들어 있으면 $p(i - 1), p(i - 2), \dots, p(0), p(i), p(i + 1), \dots, p(k)$가 경로이고, 그 두 끝 $p(i - 1)$과 $p(k)$가 인접합니다.
:::

:::hint
(4)의 (i)에서는 $Q$의 꼭짓점에서 $V - Q$의 꼭짓점으로 가는 경로를 잡고, 처음으로 $Q$를 벗어나는 자리를 봅니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "사이클의 (n)"은 [[cycle-in-a-graph|그래프의 사이클]]의 (n)을, "해밀턴의 (n)"은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 (n)을 뜻한다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 모든 $v$에서 $\deg_G(v) = |\Gamma_G(v)|$이다.

**(1)의 증명.** (i) 걸음의 (1)의 (ii)에 의해 $u$는 $u$와 이어져 있으므로 $u \ne v$이다. $\{u, v\} \in E$이면 걸음의 (1)의 (iii)에 의해 $u$에서 $v$로 가는 걸음이 있으므로 $\{u, v\} \notin E$이다. 성분의 (2)에 의해 $[u]_G$와 $[v]_G$는 분할 $\mathcal{C}_G$의 원소이고, $u$와 $v$가 이어져 있지 않으므로 서로 다르며 따라서 서로소이다. 성분의 (3)의 (i)과 [[graph|그래프]]의 (2)의 (i)에 의해 $\Gamma_G(u) \subseteq [u]_G - \{u\}$이고 $\Gamma_G(v) \subseteq [v]_G - \{v\}$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 2와 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해
$$
\begin{aligned}
\deg_G(u) &\le |[u]_G| - 1, \\
\deg_G(v) &\le |[v]_G| - 1
\end{aligned}
$$
이고, 서로소인 합집합의 원소의 개수의 1과 유한집합의 부분집합의 1에 의해 $|[u]_G| + |[v]_G| = |[u]_G \cup [v]_G| \le n$이다. 더하면 $\deg_G(u) + \deg_G(v) \le n - 2$이다.

(ii) $G$가 연결 그래프가 아니면 이어져 있지 않은 두 꼭짓점 $u$, $v$가 있고, (i)에 의해 그 둘은 서로 다르고 인접하지 않으며 $\deg_G(u) + \deg_G(v) \le n - 2 < n - 1$((L3))이어서 가정에 어긋난다((L1)).

**(2)의 증명.** $L$을 $G$에 길이 $l$인 경로가 있는 정수 $l \ge 0$ 전체의 집합이라 하자. $V$의 꼭짓점 하나를 잡으면 걸음의 (1)의 (ii)에 의해 길이 $0$인 경로가 있으므로 $0 \in L$이고, 걸음의 (4)에 의해 $L$은 $n - 1$로 위로 유계이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 $L$에는 최대 원소 $l$이 있고, 길이 $l$인 경로는 가장 긴 경로이다.

$p$가 길이 $l$인 가장 긴 경로이고 $x = p(l)$, $y \in \Gamma_G(x)$라 하자. $y \notin P$라 가정하자. 걸음의 (1)의 (iii)에 의해 $x$에서 $y$로 가는 길이 $1$인 걸음이 있고, 걸음의 (2)의 (ii)에 의해 $p$와 그것을 이은 걸음은 $0 \le i \le l$에서 값이 $p(i)$이고 $l + 1$에서 값이 $y$인 길이 $l + 1$인 걸음이다. $p$는 단사이고 $y$는 $p$의 값이 아니므로 이 걸음은 단사, 곧 길이 $l + 1$인 경로이다. $l + 1 > l$((L3))이므로 $p$가 가장 긴 경로라는 것에 어긋난다. 따라서 $\Gamma_G(p(l)) \subseteq P$이다. 걸음의 (2)의 (i)에 의해 $p$를 거꾸로 간 걸음 $\bar p$($\bar p(i) = p(l - i)$)는 길이 $l$인 경로이므로 가장 긴 경로이고, 지나는 꼭짓점 전체의 집합이 $P$이다. 앞의 논증을 $\bar p$에 쓰면 $\Gamma_G(p(0)) = \Gamma_G(\bar p(l)) \subseteq P$이다.

**(3)의 증명.** 
$$
\begin{aligned}
I_0 &= \{i \in \{1, \dots, k\} : p(i) \in \Gamma_G(p(0))\}, \\
I_1 &= \{i \in \{1, \dots, k\} : p(i - 1) \in \Gamma_G(p(k))\}
\end{aligned}
$$
로 두자. $p$는 $\{0, \dots, k\}$에서 $P$로의 전단사이다. [[graph|그래프]]의 (2)의 (i)에 의해 $p(0) \notin \Gamma_G(p(0))$이므로 $\Gamma_G(p(0)) \cap P$의 원소는 $i \in \{1, \dots, k\}$인 $p(i)$이고, $i$에 $p(i)$를 대응시키는 함수는 $I_0$에서 $\Gamma_G(p(0)) \cap P$로의 전단사이다. 같은 이유로 $\Gamma_G(p(k)) \cap P$의 원소는 $j \in \{0, \dots, k - 1\}$인 $p(j)$이고, $i$에 $p(i - 1)$을 대응시키는 함수는 $I_1$에서 $\Gamma_G(p(k)) \cap P$로의 전단사이다. 따라서 [[number-of-elements-is-unique]]에 의해 $|I_0| + |I_1| \ge k + 1$이다. $I_0$, $I_1$은 원소를 $k$개 갖는 집합 $\{1, \dots, k\}$의 부분집합이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3과 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해
$$
\begin{aligned}
|I_0 \cap I_1| &= |I_0| + |I_1| - |I_0 \cup I_1| \\
&\ge (k + 1) - k = 1
\end{aligned}
$$
이다. $i \in I_0 \cap I_1$을 잡으면 $\{p(0), p(i)\} \in E$이고 $\{p(i - 1), p(k)\} \in E$이다.

함수 $q : \{0, \dots, k\} \to V$를 $0 \le j \le i - 1$에서 $q(j) = p(i - 1 - j)$, $i \le j \le k$에서 $q(j) = p(j)$로 정한다. 곧 $q = p \circ \sigma$이고, $\sigma : \{0, \dots, k\} \to \{0, \dots, k\}$는 $0 \le j \le i - 1$에서 $\sigma(j) = i - 1 - j$, $i \le j \le k$에서 $\sigma(j) = j$인 함수이다. $\sigma$는 $\{0, \dots, i - 1\}$을 자기 자신으로 보내고 $\sigma \circ \sigma$가 항등함수이므로 전단사이고, 따라서 $q$는 단사이며 $q$의 상은 $P$이다. $q$가 걸음임을 보이자. $1 \le j \le i - 1$이면 $\{q(j - 1), q(j)\} = \{p(i - j), p(i - j - 1)\}$은 $p$가 지나는 변이다. $j = i$이면 $\{q(i - 1), q(i)\} = \{p(0), p(i)\} \in E$이다. $i + 1 \le j \le k$이면 $\{q(j - 1), q(j)\} = \{p(j - 1), p(j)\}$는 $p$가 지나는 변이다. 따라서 $q$는 $p(i - 1)$에서 $p(k)$로 가는 길이 $k$인 경로이고, $\{p(k), p(i - 1)\} \in E$이며 $k \ge 2$이므로, 사이클의 (4)의 (ii)에 의해 $0 \le j \le k$에서 값이 $q(j)$이고 $k + 1$에서 값이 $q(0)$인 함수는 길이 $k + 1$인 사이클이다. 그 지나는 꼭짓점 전체의 집합은 $q$의 상 $P$이다.

**(4)의 증명.** (i) $a \in Q$와 $b \in V - Q$를 잡는다. $G$는 연결 그래프이므로 걸음의 (3)에 의해 $a$에서 $b$로 가는 경로 $r$이 있다. 그 길이를 $m$이라 하자. $J = \{j \in \{0, \dots, m\} : r(j) \notin Q\}$는 $m$을 원소로 가지므로 공집합이 아니고, [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소 $j_0$이 있다. $r(0) = a \in Q$이므로 $j_0 \ne 0$이고 (Z1)에 의해 $j_0 \ge 1$이다. $j_0 - 1 < j_0$((L3))이므로 $j_0 - 1 \notin J$, 곧 $r(j_0 - 1) \in Q$이다. $x = r(j_0 - 1)$, $y = r(j_0)$으로 두면 $x \in Q$, $y \in V - Q$이고 $\{x, y\} \in E$이다.

(ii) $C$를 $c$가 지나는 꼭짓점 전체의 집합이라 하면 $C$는 공집합이 아니고 $C \ne V$이므로, (i)에 의해 $x \in C$, $y \notin C$, $\{x, y\} \in E$인 $x$, $y$가 있다. 사이클의 (1)에 의해 $x = c(s)$인 $s \in \{0, \dots, k - 1\}$이 있고, 사이클의 (3)의 (i), (iii)에 의해 시작점을 $x$로 옮긴 사이클 $c'$은 길이 $k$이고 지나는 꼭짓점 전체의 집합이 $C$이다. 사이클의 (4)의 (i)에 의해 $c'$의 $0$부터 $k - 1$까지의 부분은 $x$에서 $c'(k - 1)$로 가는 길이 $k - 1$인 경로이고, 그 지나는 꼭짓점 전체의 집합은 사이클의 (1)에 의해 $C$이다. 걸음의 (2)의 (i)에 의해 이것을 거꾸로 간 걸음은 $c'(k - 1)$에서 $x$로 가는 길이 $k - 1$인 경로이고, 걸음의 (1)의 (iii)과 (2)의 (ii)에 의해 그것과 $x$에서 $y$로 가는 길이 $1$인 걸음을 이은 걸음은 길이 $k$인 걸음이다. 앞의 경로는 단사이고 $y \notin C$이므로 이 걸음은 단사, 곧 길이 $k$인 경로이다.

**(5)의 증명.** 꼭짓점 $u$를 하나 잡으면 [[graph|그래프]]의 (2)의 (iv)에 의해 $V - \{u\}$는 원소를 $n - 1 \ge 2$개 가지므로 공집합이 아니고, 그 원소 $v$는 $u$와 다른 꼭짓점이다. $G$는 연결 그래프이므로 $u$에서 $v$로 가는 경로가 있고, $u \ne v$이므로 그 길이는 $1$ 이상이다. $p$가 가장 긴 경로이므로 $l \ge 1$이다.

$l = 1$이라 가정하자. $P = \{p(0), p(1)\}$은 원소를 $2$개 가지므로 $P \ne V$이다($n \ge 3$). (4)의 (i)에 의해 $x \in P$, $y \notin P$, $\{x, y\} \in E$인 $x$, $y$가 있는데, $x$는 $p(0)$이거나 $p(1) = p(l)$이므로 (2)에 의해 $y \in \Gamma_G(x) \subseteq P$가 되어 어긋난다. 따라서 $l \ne 1$이고 (Z5)와 (Z1)에 의해 $l \ge 2$이다.

(2)에 의해 $\Gamma_G(p(0)) \cap P = \Gamma_G(p(0))$이고 $\Gamma_G(p(l)) \cap P = \Gamma_G(p(l))$이다. $\{p(0), p(l)\} \in E$이면 사이클의 (4)의 (ii)에 의해 $0 \le i \le l$에서 값이 $p(i)$이고 $l + 1$에서 값이 $p(0)$인 함수는 길이 $l + 1$인 사이클이고, 지나는 꼭짓점 전체의 집합은 $P$이다. $\deg_G(p(0)) + \deg_G(p(l)) \ge l + 1$이면 (3)에 의해 길이 $l + 1$인 사이클로서 지나는 꼭짓점 전체의 집합이 $P$인 것이 있다. 어느 경우든 이런 사이클 $c$가 있다.

$P \ne V$라 가정하면 (4)의 (ii)에 의해 길이 $l + 1$인 경로가 있어 $p$가 가장 긴 경로라는 것에 어긋난다. 따라서 $P = V$이다. 걸음의 (4)에 의해 $P$는 원소를 $l + 1$개 가지므로 $l + 1 = n$, 곧 $l = n - 1$이다. $c$는 길이 $n$이고 지나는 꼭짓점 전체의 집합이 $V$인 사이클, 곧 해밀턴 사이클이다.

**(6)의 증명.** (6)의 가정에서 $n \ge n - 1$이므로 (1)의 (ii)에 의해 $G$는 연결 그래프이다. (2)에 의해 가장 긴 경로 $p$가 있고, 그 길이를 $l$이라 하자. (5)의 증명의 첫 문단에 의해 $l \ge 1$이므로 $p(0) \ne p(l)$이다. $\{p(0), p(l)\} \in E$이면 (5)에 의해 해밀턴 사이클이 있다. 그렇지 않으면 $p(0)$과 $p(l)$은 서로 다르고 인접하지 않으므로 가정에 의해 $\deg_G(p(0)) + \deg_G(p(l)) \ge n$이고, 걸음의 (4)에 의해 $l \le n - 1$이므로 $n \ge l + 1$이다. (5)에 의해 해밀턴 사이클이 있다.

**(7)의 증명.** [[subgraph|부분그래프]]의 (2)의 (ii)에 의해 $G + e$는 그래프이고 $G$는 그 생성 부분그래프이다. $c$를 $G + e$의 해밀턴 사이클이라 하면 해밀턴의 (2)에 의해 그 길이는 $n$이다.

$c$가 $e$를 지나지 않으면 $c$가 지나는 변은 모두 $E$에 있으므로, 걸음의 (5)의 (i)에 의해 $c$는 $G$의 걸음이고, 따라서 $G$의 사이클이며 지나는 꼭짓점 전체의 집합이 $V$이다. 곧 $G$의 해밀턴 사이클이다.

$c$가 $e$를 지나면, 해밀턴의 (3)의 (iii)에 의해 마지막 변 $\{c'(n - 1), c'(n)\}$이 $e$인 $G + e$의 해밀턴 사이클 $c'$이 있다. 사이클의 (1)에 의해 $i$에 $\{c'(i - 1), c'(i)\}$를 대응시키는 함수는 $\{1, \dots, n\}$에서 $c'$이 지나는 변 전체의 집합으로의 전단사이므로, $1 \le i \le n - 1$이면 $\{c'(i - 1), c'(i)\} \ne e$이고 따라서 이 변은 $E$에 있다. 해밀턴의 (3)의 (i)에 의해 $c'$의 $0$부터 $n - 1$까지의 부분 $p$는 $G + e$의 해밀턴 경로이고, 그 지나는 변은 모두 $E$에 있으므로 걸음의 (5)의 (i)에 의해 $p$는 $G$의 해밀턴 경로이다. $c'(0) = c'(n)$이므로 그 두 끝은 $\{p(0), p(n - 1)\} = \{c'(n - 1), c'(n)\} = e = \{u, v\}$를 이룬다. 따라서 $\deg_G(p(0)) + \deg_G(p(n - 1)) = \deg_G(u) + \deg_G(v) \ge n$이다. $p$가 지나는 꼭짓점 전체의 집합은 $V$이므로 $\Gamma_G(p(0)) \cap V = \Gamma_G(p(0))$이고 $p(n - 1)$에서도 그렇다. $p$의 길이 $n - 1$은 $2$ 이상이므로 (3)에 의해 $G$에 길이 $n$인 사이클로서 지나는 꼭짓점 전체의 집합이 $V$인 것, 곧 해밀턴 사이클이 있다.
:::

## 예시와 반례

:::example[꼭짓점 다섯인 그래프에 오레 정리 쓰기]
$V = \{1, 2, 3, 4, 5\}$이고 $E$가 $\{1, 2, 3, 4\}$의 원소를 $2$개 갖는 부분집합 $6$개와 $\{1, 5\}$, $\{2, 5\}$로 이루어진 그래프 $G$를 생각합시다. 차수는 $\deg_G(1) = \deg_G(2) = 4$, $\deg_G(3) = \deg_G(4) = 3$, $\deg_G(5) = 2$입니다. 서로 다르고 인접하지 않는 두 꼭짓점은 $\{3, 5\}$와 $\{4, 5\}$뿐이고, 차수의 합은 둘 다 $3 + 2 = 5 = n$입니다. 오레 조건이 성립하므로 (6)에 의해 해밀턴 사이클이 있습니다. 실제로 $5, 1, 3, 4, 2, 5$가 해밀턴 사이클입니다.
:::

:::example[변 하나를 지워도 남는 해밀턴 사이클]
위 그래프에 (7)을 써 봅시다. $u = 3$, $v = 5$는 인접하지 않고 차수의 합이 $5 = n$입니다. $G + \{3, 5\}$에는 $\{3, 5\}$를 지나는 해밀턴 사이클 $5, 1, 2, 4, 3, 5$가 있고, 그 마지막 변이 $\{3, 5\}$입니다. (7)의 증명대로 이 변을 떼면 $G$의 해밀턴 경로 $5, 1, 2, 4, 3$이 남습니다. 이것을 $p$라 합시다. 앞 끝 $p(0) = 5$의 이웃은 $p(1) = 1$, $p(2) = 2$이고, 뒤 끝 $p(4) = 3$의 이웃은 $p(1) = 1$, $p(2) = 2$, $p(3) = 4$이므로 (3)의 증명의 두 번호 집합은 $I_0 = \{1, 2\}$, $I_1 = \{2, 3, 4\}$입니다. 공통 원소 $i = 2$에서 앞부분을 뒤집으면 경로 $p(1), p(0), p(2), p(3), p(4)$, 곧 $1, 5, 2, 4, 3$이 되고, 두 끝 $1$과 $3$이 인접하므로 $G$의 해밀턴 사이클 $1, 5, 2, 4, 3, 1$을 얻습니다.
:::

:::counterexample[n ≥ 3 을 뺄 수 없다]
$K_2$에는 서로 다르고 인접하지 않는 두 꼭짓점이 없으므로 오레 조건이 저절로 성립하지만, [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 (5)의 (ii)에 의해 해밀턴 사이클이 없습니다. $K_1$도 같습니다. 그래서 (6)에는 $n \ge 3$이 있습니다. 증명에서는 (5)에서 가장 긴 경로의 길이가 $2$ 이상임을 보이는 곳(길이 $1$인 경로는 꼭짓점을 $2$개만 지나므로 $V$ 전체를 지나지 않는다)에 이 가정이 쓰입니다.
:::

:::counterexample[차수의 합 n 을 n − 1 로 줄일 수 없다]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$인 그래프에서 서로 다르고 인접하지 않는 두 꼭짓점은 $1$과 $3$뿐이고 차수의 합은 $2 = n - 1$입니다. 꼭짓점 $1$의 차수가 $1$이므로 [[hamiltonian-necessary-conditions|해밀턴 사이클의 필요조건]]의 (3)의 (i)에 의해 해밀턴 사이클이 없습니다. 꼭짓점이 더 많은 같은 종류의 예는 [[hamiltonian-cycle-examples|해밀턴 사이클의 예]]의 (4)에 있습니다.
:::

## 확인 질문

:::check[완전그래프 Kₙ (n ≥ 3)에 오레 정리를 쓸 수 있는가?]
쓸 수 있습니다. $K_n$에는 서로 다르고 인접하지 않는 두 꼭짓점이 없으므로 오레 조건이 저절로 성립하고, (6)에 의해 해밀턴 사이클이 있습니다. 직접 만든 해밀턴 사이클은 [[hamiltonian-cycle-examples|해밀턴 사이클의 예]]의 (1)에 있습니다.
:::

:::check[(2)의 가장 긴 경로는 하나뿐인가?]
아닐 수 있습니다. 첫 예시의 그래프에서는 해밀턴 경로가 모두 길이 $4$인 가장 긴 경로이고, $5, 1, 3, 4, 2$와 $5, 2, 4, 3, 1$처럼 서로 다른 것이 여럿 있습니다. 같은 경로를 거꾸로 간 것도 다른 함수입니다. (2)는 가장 긴 경로가 있다는 것만 말하고, 증명에서는 그 가운데 하나를 잡아 씁니다.
:::
