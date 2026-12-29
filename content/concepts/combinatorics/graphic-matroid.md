---
title: 그래프 매트로이드
title_en: Graphic Matroid
aliases: [그래프 매트로이드, 사이클 매트로이드, 그래프의 매트로이드, graphic matroid, cycle matroid, matroid of a graph, graphical matroid]
kind: definition
field: combinatorics
msc: ["05B35", "05C05"]
level: undergrad
summary: 그래프의 변의 집합에서 사이클을 품지 않는 부분집합을 독립집합으로 하면 매트로이드가 된다. 변의 집합 F 의 랭크는 꼭짓점의 개수에서 F 만 남긴 그래프의 연결 성분의 개수를 뺀 수이다. 회로는 사이클의 변의 집합이고 기저는 생성 숲의 변의 집합이며, 플랫과 쌍대고리도 연결 성분으로 적힌다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, image-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, graph, graph-isomorphism, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, edges-of-a-tree, spanning-tree, matroid, bases-of-a-matroid, circuits-of-a-matroid, rank-function-of-a-matroid, closure-in-a-matroid, loops-and-parallel-elements]
proof: full
sources:
  - ref: katz-matroid-theory-for-algebraic-geometers
    loc: "Section 4, Example 4.7, p.12"
    checked: original
    note: "그래프 매트로이드를 생성 숲을 기저로 하는 매트로이드로 정하고, 플랫의 조건((3)의 뒷부분), 쌍대고리가 'bridges' 라는 것((4)), 랭크가 꼭짓점의 개수에서 연결 성분의 개수를 뺀 수라는 것((1))을 적는다. 랭크는 벡터의 배치의 차원으로 구한다. 여기서는 숲의 변의 개수로 구한다. 이 문헌의 그래프는 고리를 허락하고 이 사이트의 그래프는 허락하지 않으므로, (2)의 단순하다는 것은 이 사이트의 그래프에 관한 말이다. 같은 예에서 휘트니의 정리를 인용하여, 연결 그래프는 두 가지 변형으로 옮겨 가는 것을 빼면 매트로이드에서 되찾을 수 있다고 적는다. 반례 '매트로이드에서 그래프를 되찾을 수는 없다'와 같은 주제이다."
  - ref: ardila-algebraic-and-geometric-methods
    loc: "7.3 Examples 의 2 (Graphs), p.113"
    checked: original
    note: "연결 그래프의 사이클의 변의 집합이 매트로이드의 회로가 되고 기저가 생성나무라는 것을 증명 없이 적는다. (2)의 회로와 연결 그래프의 경우이다."
  - ref: afp-posets-and-matroids
    loc: "Matroids/Kruskal.thy:93 (union_eqclass_decreases_components), 110 (forest_CCs), 141 (pigeonhole_CCs), 156 (늘리기)"
    checked: original
    note: "숲의 연결 성분의 개수와 변의 개수의 합이 꼭짓점의 개수라는 것에서, 변이 적은 숲을 변이 많은 숲의 변으로 늘릴 수 있음을 보이는 형식 증명이다. (1)의 (ㄷ)의 증명과 같은 생각이다."
  - ref: nelson-matroid-lean
    loc: "Matroid/Graphic.lean:26 (cycleMatroid), 66 (회로), 70 (독립), 75 (기저), 143 (쌍대고리), 338 (랭크와 연결 성분의 개수), 512 (단순), 554 (플랫의 충분조건)"
    checked: original
    note: "겹친 변과 고리를 허락하는 그래프에서 사이클의 변의 집합을 회로로 하는 매트로이드를 정하고 (1), (2), (4)에 해당하는 사실을 형식 증명한다. 512번 줄은 매트로이드가 단순한 것과 그래프가 단순한 것이 같다는 것이다. 554번 줄은 변의 집합이 플랫이 되는 충분조건으로 (3)과 겹친다."
  - ref: ardila-geometry-of-geometries
    loc: "2. Matroids, p.3 (Graphical matroids)"
    checked: original
    note: "사이클이 없는 변의 집합을 독립집합으로 하는 매트로이드를 두 가지 대표적인 예의 하나로 든다. 여기의 정의와 같다. 매트로이드가 된다는 것의 증명은 없다."
  - ref: grinberg-broken-circuits-and-matroids
    loc: "8.1 Example 8.5, p.72"
    checked: original
    note: "그래프의 사이클을 포함하지 않는 변의 집합으로 같은 매트로이드를 정하고, 고리가 없다는 것, 랭크가 꼭짓점의 개수에서 연결 성분의 개수를 뺀 수라는 것((1)), 회로가 그래프의 사이클이라는 것((2))을 증명 없이 적는다. 플랫은 색칠에서 두 끝의 색이 같은 변의 집합으로 설명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인(독립 검토 없음). 두 단원을 끝까지 읽고 증명과 예의 수를 따졌다. 횡단 매트로이드의 마이너에 관한 출처의 문장이 뒤바뀐 것을 원문에서 확인했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
매트로이드, 바탕 집합, 독립과 종속, 자유 매트로이드, 매트로이드의 동형은 [[matroid]]의 것이고, 기저와 $r(M)$은 [[bases-of-a-matroid|매트로이드의 기저]], 회로는 [[circuits-of-a-matroid|매트로이드의 회로]], 랭크 $r_M$은 [[rank-function-of-a-matroid|매트로이드의 랭크 함수]], 폐포 $\operatorname{cl}_M$과 플랫은 [[closure-in-a-matroid|매트로이드의 폐포와 플랫]], 고리, 쌍대고리, 단순은 [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 것이다. 그래프, 꼭짓점, 변은 [[graph|그래프]], $G - e$와 생성 부분그래프는 [[subgraph|부분그래프]], 이어져 있다, 연결 성분 $[v]_G$, 연결 성분 전체의 집합 $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 사이클은 [[cycle-in-a-graph|그래프의 사이클]], 숲은 [[tree|나무와 숲]], 생성나무와 생성 숲은 [[spanning-tree|생성나무]]의 것이다. [[finite-set|유한집합]] $A$의 원소의 개수를 $|A|$로 쓴다.

아래에서 $G = (V, E)$는 그래프이다. $F \subseteq E$이면 $(V, F)$는 $G$의 생성 부분그래프이다.

**그래프 매트로이드.** $E$와, $(V, F)$가 숲인 $F \subseteq E$ 전체의 모임의 쌍을 $M(G)$로 쓴다. 아래 (1)에 의해 $M(G)$는 매트로이드이다. 이것을 $G$의 **그래프 매트로이드**(graphic matroid)라 한다. 바탕 집합은 꼭짓점의 집합이 아니라 변의 집합이다.

다음이 성립한다. 아래에서 $F \subseteq E$이다.

1. (매트로이드와 랭크) $M(G)$는 $E$ 위의 매트로이드이고
   $$
   r_{M(G)}(F) = |V| - |\mathcal{C}_{(V, F)}|
   $$
   이다. 특히 $r(M(G)) = |V| - |\mathcal{C}_G|$이다.
2. (기저와 회로)
   - (i) $F$가 $M(G)$의 기저인 것은 정확히 $(V, F)$가 $G$의 생성 숲일 때이다. $G$가 연결 그래프이면, 이것은 $(V, F)$가 $G$의 생성나무인 것과 같다.
   - (ii) $F$가 $M(G)$의 회로인 것은 정확히 $F$가 $G$의 어떤 사이클이 지나는 변 전체의 집합일 때이다.
   - (iii) $M(G)$는 단순하다.
3. (폐포와 플랫) $e = \{x, y\} \in E$에 대하여, $e \in \operatorname{cl}_{M(G)}(F)$인 것은 정확히 $x$와 $y$가 $(V, F)$에서 이어져 있을 때이다. 따라서 $F$가 $M(G)$의 플랫인 것은 정확히, $e \subseteq C$인 $C \in \mathcal{C}_{(V, F)}$가 있는 $e \in E$가 모두 $F$에 속할 때이다.
4. (쌍대고리) $e \in E$에 대하여 다음 조건은 서로 같다: $e$가 $M(G)$의 쌍대고리이다. $e$를 지나는 $G$의 사이클이 없다. $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$이다.
5. (그래프와 매트로이드)
   - (i) $V'$이 $V$를 부분집합으로 품는 유한집합이면 $(V', E)$는 그래프이고 $M((V', E)) = M(G)$이다.
   - (ii) $f$가 $G$에서 그래프 $G'$으로의 [[graph-isomorphism|동형사상]]이면, $e$를 상 $f(e)$로 보내는 함수는 $M(G)$에서 $M(G')$으로의 동형이다.
   - (iii) 꼭짓점이 $1$, $2$, $3$, $4$인 두 그래프 가운데 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$인 것을 $G$, 변이 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$인 것을 $G'$이라 하자. $G$와 $G'$은 동형이 아닌 두 나무이지만 $M(G)$와 $M(G')$은 동형이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Matroids, ground sets, independent and dependent sets, free matroids and isomorphisms of matroids are as in the entry on matroids; bases and $r(M)$, circuits, the rank $r_M$, the closure $\operatorname{cl}_M$ and flats, loops, coloops and simple matroids are as in their entries. Graphs, vertices, edges, $G - e$, spanning subgraphs, connected vertices, the connected component $[v]_G$, the set $\mathcal{C}_G$ of all connected components, connected graphs, cycles, forests, spanning trees and spanning forests are as in the entries on graphs. The number of elements of a finite set $A$ is written $|A|$.

Below, $G = (V, E)$ is a graph. If $F \subseteq E$, then $(V, F)$ is a spanning subgraph of $G$.

**Graphic matroid.** The pair of $E$ and the collection of all $F \subseteq E$ for which $(V, F)$ is a forest is written $M(G)$. By (1) below, $M(G)$ is a matroid. It is called the **graphic matroid** of $G$. Its ground set is the set of edges, not the set of vertices.

The following hold. Below, $F \subseteq E$.

1. (Matroid and rank) $M(G)$ is a matroid on $E$, and
   $$
   r_{M(G)}(F) = |V| - |\mathcal{C}_{(V, F)}|.
   $$
   In particular, $r(M(G)) = |V| - |\mathcal{C}_G|$.
2. (Bases and circuits)
   - (i) $F$ is a basis of $M(G)$ exactly when $(V, F)$ is a spanning forest of $G$. If $G$ is connected, this is the same as $(V, F)$ being a spanning tree of $G$.
   - (ii) $F$ is a circuit of $M(G)$ exactly when $F$ is the set of all edges traversed by some cycle of $G$.
   - (iii) $M(G)$ is simple.
3. (Closure and flats) For $e = \{x, y\} \in E$, we have $e \in \operatorname{cl}_{M(G)}(F)$ exactly when $x$ and $y$ are connected in $(V, F)$. Hence $F$ is a flat of $M(G)$ exactly when every $e \in E$ for which there is $C \in \mathcal{C}_{(V, F)}$ with $e \subseteq C$ belongs to $F$.
4. (Coloops) For $e \in E$ the following conditions are equivalent: $e$ is a coloop of $M(G)$. No cycle of $G$ traverses $e$. $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$.
5. (Graphs and matroids)
   - (i) If $V'$ is a finite set containing $V$ as a subset, then $(V', E)$ is a graph and $M((V', E)) = M(G)$.
   - (ii) If $f$ is an isomorphism from $G$ to a graph $G'$, then the function sending $e$ to its image $f(e)$ is an isomorphism from $M(G)$ to $M(G')$.
   - (iii) On the vertices $1$, $2$, $3$, $4$, let $G$ be the graph with edges $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, and let $G'$ be the graph with edges $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$. Then $G$ and $G'$ are two trees that are not isomorphic, but $M(G)$ and $M(G')$ are isomorphic.

In the proofs, for the arithmetic and order of the integers we use (Z1) from the entry on prime numbers, and from the entry on the well-ordering principle the rules of calculation accepted in its statement, (Z5)–(Z7) and (L1)–(L3).
:::

## 직관

그래프에서 변을 하나씩 고르며 "이 변이 이미 이어진 두 꼭짓점을 또 잇는가"를 묻습니다. 그렇다면 그 변은 새로운 연결을 만들지 못하는 군더더기이고, 사이클이 하나 생깁니다. 사이클이 없는 변의 모임은 군더더기가 없는 모임이고, 그것이 여기서의 독립입니다.

변을 하나도 고르지 않으면 연결 성분은 꼭짓점의 개수만큼 있습니다. 군더더기가 아닌 변을 하나 더할 때마다 연결 성분이 하나씩 줄어듭니다. 그래서 $F$에서 고를 수 있는 군더더기 없는 변의 최대 개수는, 처음의 연결 성분의 개수 $|V|$에서 $F$를 모두 넣은 뒤의 연결 성분의 개수를 뺀 것입니다. 랭크의 식이 이것입니다.

매트로이드의 말은 이렇게 옮겨집니다. 회로는 사이클의 변의 집합, 기저는 생성 숲의 변의 집합, 폐포는 "이미 이어진 두 꼭짓점을 잇는 변을 모두 더하기", 쌍대고리는 지우면 그래프가 끊어지는 변입니다. 꼭짓점은 이 말에 직접 나타나지 않습니다. 그래서 (5)처럼 서로 다른 그래프가 같은 매트로이드를 줄 수 있습니다.

## 증명

:::idea
변이 $F$인 숲의 연결 성분은 $|V| - |F|$개이다. 그래서 $|I| < |J|$인 두 숲에서는 $I$ 쪽의 연결 성분이 더 많고, $J$의 어떤 변은 $I$의 서로 다른 두 연결 성분을 이어야 한다. 그 변을 $I$에 더해도 숲이다. 회로는 사이클에서 변을 하나 뺀 그래프의 연결 성분을 세어 숲임을 확인한다.
:::

:::hint
$J$의 모든 변의 두 끝이 $(V, I)$에서 이어져 있다면, $(V, J)$에서 이어져 있는 두 꼭짓점은 $(V, I)$에서 어떻습니까?
:::

:::hint
길이 $k$인 사이클의 변만 남긴 그래프의 연결 성분은 몇 개입니까? 변을 하나 지우면 몇 개가 됩니까?
:::

:::proof
먼저 다음을 보인다.

- $F_1, F_2 \subseteq E$이고 모든 $\{x, y\} \in F_2$에서 $x$와 $y$가 $(V, F_1)$에서 이어져 있으면, 모든 $v \in V$에서 $[v]_{(V, F_2)} \subseteq [v]_{(V, F_1)}$이고 $|\mathcal{C}_{(V, F_1)}| \le |\mathcal{C}_{(V, F_2)}|$이다. ($*$)

$S = [v]_{(V, F_1)}$이라 하자. $u \in S$이고 $\{u, z\} \in F_2$이면 $u$와 $z$가 $(V, F_1)$에서 이어져 있으므로 $z \in S$이다. 곧 $S$는 $(V, F_2)$의 이웃으로 닫혀 있고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 $[v]_{(V, F_2)} \subseteq S$이다. 그러므로 $[u]_{(V, F_2)} = [v]_{(V, F_2)}$이면 $u \in [v]_{(V, F_1)}$이고 $[u]_{(V, F_1)} = [v]_{(V, F_1)}$이다. 따라서 $[v]_{(V, F_2)}$를 $[v]_{(V, F_1)}$로 보내는 함수 $\mathcal{C}_{(V, F_2)} \to \mathcal{C}_{(V, F_1)}$이 정해지고, 이것은 전사이다. [[image-of-finite-set|유한집합의 상]]의 (4)에 의해 개수의 부등식이 성립한다.

**(1)의 증명.** (ㄱ): $(V, \emptyset)$은 숲이다([[tree|나무와 숲]]의 (4)). (ㄴ): $I \subseteq J$이면 $(V, I)$는 $(V, J)$의 부분그래프이므로 $(V, J)$가 숲이면 $(V, I)$도 숲이다(같은 항목의 (2)).

(ㄷ): $(V, I)$와 $(V, J)$가 숲이고 $|I| < |J|$라 하자. [[edges-of-a-tree|나무의 변의 개수]]의 (2)에 의해
$$
\begin{aligned}
|\mathcal{C}_{(V, I)}| &= |V| - |I| \\
&> |V| - |J| = |\mathcal{C}_{(V, J)}|
\end{aligned}
$$
이다. 모든 $\{x, y\} \in J$에서 $x$와 $y$가 $(V, I)$에서 이어져 있다면 ($*$)에 의해 $|\mathcal{C}_{(V, I)}| \le |\mathcal{C}_{(V, J)}|$이므로 모순이다. 따라서 $x$와 $y$가 $(V, I)$에서 이어져 있지 않은 $e = \{x, y\} \in J$가 있다. $I$의 변의 두 끝은 $(V, I)$에서 이어져 있으므로 $e \notin I$이다. [[tree|나무와 숲]]의 (6)에 의해 $(V, I \cup \{e\})$는 숲이다. 그러므로 $M(G)$는 매트로이드이다.

랭크: $F \subseteq E$라 하자. [[spanning-tree|생성나무]]의 (4)를 그래프 $(V, F)$에 쓰면, $(V, F)$의 생성 숲 $(V, F')$이 있고 $|F'| = |V| - |\mathcal{C}_{(V, F)}|$이다. $F'$은 $F$의 부분집합인 독립집합이므로 $r_{M(G)}(F) \ge |V| - |\mathcal{C}_{(V, F)}|$이다. 거꾸로 $I \subseteq F$가 독립이면 $|I| = |V| - |\mathcal{C}_{(V, I)}|$이고, $(V, I)$는 $(V, F)$의 생성 부분그래프이므로 $|\mathcal{C}_{(V, F)}| \le |\mathcal{C}_{(V, I)}|$이다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (7)의 (i)). 따라서 $|I| \le |V| - |\mathcal{C}_{(V, F)}|$이다. $F = E$로 두면 마지막 문장이 나온다([[rank-function-of-a-matroid|매트로이드의 랭크 함수]]의 (1)의 (iii)).

**(2)의 증명.** (i): [[bases-of-a-matroid|매트로이드의 기저]]의 (1)의 (ii)에 의해 $F$가 기저인 것은 $(V, F)$가 숲이고 $|F| = |V| - |\mathcal{C}_G|$인 것이다. $(V, F)$가 $G$의 생성 숲이면 [[spanning-tree|생성나무]]의 (4)에 의해 그렇다. 거꾸로 $F$가 기저이면 숲의 공식에 의해 $|\mathcal{C}_{(V, F)}| = |V| - |F| = |\mathcal{C}_G|$이다. ($*$)를 $F_1 = E$, $F_2 = F$로 쓰면 그 증명의 전사 $\mathcal{C}_{(V, F)} \to \mathcal{C}_G$가 있고, 두 집합의 원소의 개수가 같으므로 단사이다([[image-of-finite-set|유한집합의 상]]의 (2)). 따라서 $[u]_G = [v]_G$이면 $[u]_{(V, F)} = [v]_{(V, F)}$이고, 두 그래프의 연결 성분은 같다. 곧 $(V, F)$는 생성 숲이다. $G$가 연결 그래프이면 $\mathcal{C}_G = \{V\}$이므로, 숲 $(V, F)$에 대하여 $\mathcal{C}_{(V, F)} = \mathcal{C}_G$인 것은 $(V, F)$가 연결 그래프인 것, 곧 나무인 것과 같다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)).

(ii): $w$가 $G$의 길이 $k$인 사이클이고 $D$가 $w$가 지나는 변 전체의 집합이라 하자. $w$는 $(V, D)$의 걸음이므로([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (5)의 (i)) $(V, D)$의 사이클이고, $D$는 종속이다. $e \in D$라 하고 $(V, D - \{e\})$가 숲임을 보인다. [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 $w$가 지나는 꼭짓점의 집합 $S$와 $D$는 모두 원소를 $k$개 갖는다. $S$의 꼭짓점은 $w$로 서로 이어져 있고 $D$의 변의 두 끝은 $S$에 있으므로, $S$는 $(V, D)$의 연결 성분이다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)). $v \in V - S$에 붙은 $D$의 변은 없으므로 같은 까닭으로 $\{v\}$도 연결 성분이다. 따라서 $|\mathcal{C}_{(V, D)}| = 1 + (|V| - k)$이다. $e$는 $(V, D)$의 사이클 $w$가 지나는 변이므로 [[tree|나무와 숲]]의 (1)의 (ii)에 의해
$$
\begin{aligned}
|\mathcal{C}_{(V, D - \{e\})}| &= |\mathcal{C}_{(V, D)}| \\
&= |V| - (k - 1) \\
&= |V| - |D - \{e\}|
\end{aligned}
$$
이고, 숲의 공식에 의해 $(V, D - \{e\})$는 숲이다. $D$와 다른 $D$의 부분집합은 어떤 $D - \{e\}$의 부분집합이므로 독립이다. 곧 $D$는 회로이다.

거꾸로 $F$가 회로이면 $(V, F)$는 숲이 아니므로 사이클이 있고, 그 사이클은 $G$의 사이클이다([[cycle-in-a-graph|그래프의 사이클]]의 (7)). 그것이 지나는 변 전체의 집합 $D \subseteq F$는 종속이므로 $F = D$이다.

(iii): 사이클은 변을 $3$개 이상 지나므로 $M(G)$의 회로의 크기는 모두 $3$ 이상이다. [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (4)에 의해 $M(G)$는 단순하다.

**(3)의 증명.** $e = \{x, y\} \in F$이면 $e \in \operatorname{cl}_{M(G)}(F)$이고 $x$와 $y$는 $(V, F)$에서 이어져 있다. $e \notin F$라 하자. (1)에 의해 $e \in \operatorname{cl}_{M(G)}(F)$인 것은 $|\mathcal{C}_{(V, F \cup \{e\})}| = |\mathcal{C}_{(V, F)}|$인 것과 같고, [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (7)의 (iii)에 의해 이것은 $x$와 $y$가 $(V, F)$에서 이어져 있는 것과 같다. $x$와 $y$가 $(V, F)$에서 이어져 있는 것은 $e \subseteq C$인 $C \in \mathcal{C}_{(V, F)}$가 있는 것과 같고, 플랫은 $\operatorname{cl}_{M(G)}(F) \subseteq F$인 $F$이므로 둘째 문장이 나온다.

**(4)의 증명.** [[loops-and-parallel-elements|매트로이드의 고리와 평행한 원소]]의 (2)에 의해 $e$가 쌍대고리인 것은 $e$가 어느 회로에도 속하지 않는 것과 같고, (2)의 (ii)에 의해 이것은 $e$를 지나는 사이클이 없는 것과 같다. [[tree|나무와 숲]]의 (1)의 (ii)에 의해, $e$를 지나는 사이클이 없으면 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G| + 1$이고 있으면 $|\mathcal{C}_{G - e}| = |\mathcal{C}_G|$이다.

**(5)의 증명.** (i): $E$의 원소는 원소를 $2$개 갖는 $V'$의 부분집합이므로 $(V', E)$는 그래프이다. $F \subseteq E$라 하자. $(V, F)$는 $(V', F)$의 부분그래프이므로 $(V, F)$의 사이클은 $(V', F)$의 사이클이다. 거꾸로 $(V', F)$의 사이클이 지나는 꼭짓점은 $F$의 어떤 변에 속하므로 $V$에 속하고, 따라서 그 사이클은 $(V, F)$의 사이클이다([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (5)의 (i)). 그러므로 $(V, F)$가 숲인 것과 $(V', F)$가 숲인 것은 같다.

(ii): $e$를 $f(e)$로 보내는 함수는 $G$의 변의 집합에서 $G'$의 변의 집합으로의 전단사이다([[graph-isomorphism|그래프의 동형]]의 (1)). $F \subseteq E$이면 $f$는 $(V, F)$에서, $G'$과 꼭짓점 집합이 같고 변의 집합이 $\{f(e) : e \in F\}$인 그래프로의 동형사상이다([[subgraph|부분그래프]]의 (7)). 따라서 한쪽이 숲인 것과 다른 쪽이 숲인 것은 같다([[tree|나무와 숲]]의 (2)).

(iii): 두 그래프는 연결 그래프이고 $|V| - |E| = 1 = |\mathcal{C}_G|$이므로 숲의 공식에 의해 나무이다. $G'$에는 차수가 $3$인 꼭짓점 $1$이 있고 $G$에는 없으므로 두 그래프는 동형이 아니다([[graph-isomorphism|그래프의 동형]]의 (4)). $G$와 $G'$이 숲이므로 $M(G)$와 $M(G')$은 원소가 $3$개인 집합 위의 자유 매트로이드이고, 바탕 집합 사이의 전단사는 모두 동형이다.
:::

## 예시와 반례

:::example[삼각형과 네모]
$K_3$의 변은 셋이고 어느 둘을 골라도 숲이지만 셋을 모두 고르면 사이클입니다. $M(K_3)$은 $U_{2,3}$과 동형입니다. 꼭짓점 $1, 2, 3, 4$를 차례로 이은 네모에서는 변 셋까지가 숲이므로 $M(G)$는 $U_{3,4}$와 동형입니다.
:::

:::example[꼭짓점이 넷인 완전그래프]
$K_4$의 변은 여섯이고 랭크는 $4 - 1 = 3$입니다. 변 셋을 고르는 방법 $20$가지 가운데 사이클인 것은 삼각형 $4$개뿐이므로 기저는 $16$개입니다. 회로는 길이 $3$인 사이클의 변의 집합 $4$개와 길이 $4$인 사이클의 변의 집합 $3$개입니다. 플랫 $F$의 예로 $\{\{1, 2\}, \{3, 4\}\}$가 있습니다. 연결 성분이 $\{1, 2\}$와 $\{3, 4\}$이고, 그 안의 변은 이미 다 들어 있기 때문입니다.
:::

:::counterexample[독립집합과 플랫은 다르다]
$K_3$에서 $F = \{\{1, 2\}, \{2, 3\}\}$은 독립이지만 플랫이 아닙니다. $1$과 $3$이 $(V, F)$에서 이어져 있는데 $\{1, 3\}$이 $F$에 없습니다. $\operatorname{cl}_{M(K_3)}(F)$는 변 셋 전체이고, 이것은 플랫이지만 독립이 아닙니다.
:::

:::counterexample[매트로이드에서 그래프를 되찾을 수는 없다]
변이 하나인 그래프에 변이 붙지 않은 꼭짓점을 몇 개 더해도 매트로이드는 그대로입니다. 그런 꼭짓점이 없는 경우에도 (5)의 (iii)의 두 나무처럼 서로 동형이 아닌 그래프가 동형인 매트로이드를 줍니다.
:::

## 확인 질문

:::check[변이 없는 그래프의 매트로이드는 무엇인가?]
바탕 집합이 $\emptyset$이고 독립집합이 $\emptyset$ 하나인 매트로이드입니다. 랭크는 $|V| - |V| = 0$입니다.
:::

:::check[$M(G)$가 자유 매트로이드인 것은 $G$가 어떤 그래프일 때인가?]
$G$가 숲일 때입니다. $E$가 독립인 것이 바로 $(V, E) = G$가 숲이라는 뜻이기 때문입니다. 이때 모든 변이 쌍대고리입니다.
:::
