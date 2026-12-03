---
title: 연결 그래프와 그래프의 연결 성분
title_en: Connected Graphs and Components of a Graph
aliases: [연결 그래프, 그래프의 연결 성분, 이어져 있다, 연결 성분의 개수, connected graph, component of a graph, connected components of a graph]
kind: theorem
field: combinatorics
msc: ["05C40"]
level: undergrad
summary: 그래프의 두 꼭짓점 사이에 걸음이 있으면 둘이 이어져 있다고 하고, 이 관계는 동치관계이다. 그 동치류가 그래프의 연결 성분이고, 연결 성분이 하나뿐인 그래프가 연결 그래프이다. 변과 이웃은 한 연결 성분 안에 있고, 연결 성분이 유도하는 부분그래프는 연결 그래프이며, 변을 지우거나 더할 때 연결 성분이 어떻게 바뀌는지를 보인다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, inverse-function, bijective-iff-inverse-is-a-function, recursion-theorem, mathematical-induction, relation, equivalence-relation, equivalence-class, equivalence-classes-equal-iff-related, equivalence-classes-form-a-partition, partition, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, sum-over-a-finite-set, counting-by-fibres, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, walk-and-path-in-a-graph]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.1 Problems and Definitions, 미리보기 활동 'Paths and cycles' 의 머리글 source/sec_gt-intro.ptx:348–352, 연결 그래프 문단 1057–1065, 용어집 Graph Theory Definitions 의 Connected(1466–1475); 2.4 Euler Trails and Circuits, 소절 Section Preview, source/sec_gt-paths.ptx:75–95; 2.2 Trees, 소절 Spanning Trees 의 문단 source/sec_gt-trees.ptx:446; 2.3 Planar Graphs, Additional Exercises 의 10번, source/exercises/gt-planar.ptx:184–195, Practice Problems 의 5번, source/practice/gt-planar.ptx:117–133; 2.2 Trees, Additional Exercises 의 5번, source/exercises/gt-trees.ptx:203–215, Practice Problems 의 1, 2번(웹판의 WeBWorK 문제 ww-gt-treeTF, ww-gt-forest-components — 원본 source/practice/gt-trees.ptx:7–12 에는 문제 파일 이름만 있다)"
    checked: original
    note: "출처는 연결 그래프를 '모든 두 꼭짓점 사이에 path 가 있는 그래프'로 설명하고(348–352, 1057–1065, 용어집 1466–1475), 연결이 아닌 그래프를 '가까이 그린 두 개의 따로 떨어진 그래프'로 생각하라고 적는다(1062–1065). 이 사이트는 걸음으로 '이어져 있다'를 정의하고 그래프의 걸음과 경로의 (3)으로 경로의 뜻과 같음을 보인다. 출처는 연결 성분을 정의하는 문장 없이 components 를 2.3절 Additional Exercises 10번(source/exercises/gt-planar.ptx:190, 192)과 Practice Problems 5번(source/practice/gt-planar.ptx:126), 2.2절 Practice Problems 2번(꼭짓점 50 개, 변 44 개인 숲의 connected components 의 개수)에서 쓴다. 검색어: 'component', 'separate graphs', 'connected' 를 원본 전체에서 찾았다. 이 사이트는 '이어져 있다'의 동치류를 그래프의 연결 성분으로 정의하고 연결 성분을 꼭짓점의 집합으로 둔다. 위상수학 2 의 연결 성분은 위상공간의 연결 부분집합으로 정의한 것이어서 다른 대상이다. 2.4절 92–95 는 연결이 아닌 그래프에는 오일러 trail 이나 circuit 을 찾을 희망이 없다고 적고 그 절의 그래프는 모두 연결이라고 가정한다. 2.2절 446 은 사이클 위의 변 e 를 지운 그래프 G − e 가 여전히 연결이라고 적고 그 까닭을 그 변의 두 끝 사이에 path 가 둘 있기 때문이라고 한다. (7)의 (ii)는 이 문장의 '변의 두 끝이 G − e 에서 이어져 있으면 연결 성분이 바뀌지 않는다'는 꼴이다. 확인 질문 '꼭짓점이 4개이고 변이 2개인 그래프의 연결 성분은 적어도 몇 개인가?'는 2.2절 Additional Exercises 5번(꼭짓점 v 개, 변 e 개이고 v > e + 1 인 그래프는 연결이 아님을 보이라는 물음)과 2.2절 Practice Problems 1번의 둘째 문장(꼭짓점이 변보다 둘 많으면 연결이 아니다)과 같은 발상이다. (2)–(7)의 나머지 진술은 출처에 명제로 없다. 검색어: 'component', 'connected', 'disconnect'(원본 전체), 2.1, 2.2, 2.4 절의 Additional Exercises 와 2.8 Chapter Review 를 처음부터 읽었다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(K_n 의 이분 판정 경계, 성분 수의 변화). 자기 검토에서 증명 속 이름을 근거로 쓴 곳 2건, 근거 없던 예시 문장, 예고 2건, 부정 문장 1건을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$, 완전그래프, 변이 없는 그래프는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 동형사상은 [[graph-isomorphism|그래프의 동형]]의 것이고, 부분그래프, 생성 부분그래프, $G[S]$, $G - e$, $G + e$는 [[subgraph|부분그래프]]의 것이다. 걸음, 경로, 거꾸로 간 걸음, 이은 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이다. 동치관계, 동치류, 분할은 [[equivalence-relation]], [[equivalence-class]], [[partition]]의 것이고, 유한집합 위의 합 $\sum_{x \in A}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다.

**이어져 있다.** $G = (V, E)$가 그래프이고 $u, v \in V$라 하자. $u$와 $v$가 $G$에서 **이어져 있다**는 것은 정확히 $G$에 $u$에서 $v$로 가는 걸음이 있을 때이다. [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (3)에 의해 이것은 $u$에서 $v$로 가는 경로가 있을 때와 같다. $G$에서 이어져 있는 두 꼭짓점의 순서쌍 전체의 집합을 $G$의 **이음 관계**라 한다. 이것은 $V$ 위의 관계이다.

**연결 성분.** 아래 (1)에 의해 이음 관계는 $V$ 위의 동치관계이다. 그 동치류를 $G$의 **연결 성분**(connected component)이라 한다. $v$를 포함하는 연결 성분을 $[v]_G$로 쓴다. 곧
$$
\begin{aligned}
[v]_G = \{u \in V :{} & u\text{와 } v\text{가 } G\text{에서} \\
& \text{이어져 있다}\}
\end{aligned}
$$
이다. $G$의 연결 성분 전체의 집합을 $\mathcal{C}_G$로 쓴다. 이 연결 성분은 꼭짓점의 집합이고, 위상수학 2 의 위상공간의 연결 성분과 다른 대상이다.

**연결 그래프.** $G$가 **연결 그래프**(connected graph)인 것은 정확히 $V$의 모든 두 꼭짓점이 $G$에서 이어져 있을 때이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (동치관계) $G$의 이음 관계는 $V$ 위의 동치관계이다.
2. (분할과 개수) $\mathcal{C}_G$는 $V$의 분할이다. $v \in [v]_G$이고, $[u]_G = [v]_G$인 것은 정확히 $u$와 $v$가 $G$에서 이어져 있을 때이다. $\mathcal{C}_G$는 유한집합이고 $1 \le |\mathcal{C}_G| \le |V|$이다.
3. (변과 이웃은 한 연결 성분 안에)
   - (i) $v \in V$이고 $C = [v]_G$이면 $\Gamma_G(v) \subseteq C$이고 $\deg_{G[C]}(v) = \deg_G(v)$이다.
   - (ii) $e \in E$이면 $e \subseteq C$인 $C \in \mathcal{C}_G$가 정확히 하나 있다.
   - (iii) $C \in \mathcal{C}_G$마다 $G[C]$의 변 집합 $\{e \in E : e \subseteq C\}$를 생각하면, $E$는 이 집합들의 합집합이고 서로 다른 $C$의 것끼리는 서로소이며
     $$
     \begin{aligned}
     |E| = \sum_{C \in \mathcal{C}_G} \bigl|\{&e \in E : \\
     &e \subseteq C\}\bigr|
     \end{aligned}
     $$
     이다.
4. (이웃으로 닫힌 집합과 연결 성분)
   - (i) $S$가 $V$의 공집합이 아닌 부분집합이고 모든 $v \in S$에서 $\Gamma_G(v) \subseteq S$이면, 시작점이 $S$에 있는 $G$의 걸음은 지나는 꼭짓점이 모두 $S$에 있고, 따라서 $v \in S$이면 $[v]_G \subseteq S$이다. 이 $S$에 대하여 $G[S]$가 연결 그래프이기도 하면 $S \in \mathcal{C}_G$이다.
   - (ii) $C \in \mathcal{C}_G$이면 모든 $v \in C$에서 $\Gamma_G(v) \subseteq C$이고, $G[C]$는 연결 그래프이다.
5. (연결 그래프의 판정) 다음 넷은 서로 같은 조건이다: $G$가 연결 그래프이다; $\mathcal{C}_G = \{V\}$이다; $|\mathcal{C}_G| = 1$이다; 어떤 $v \in V$에서 $[v]_G = V$이다. 꼭짓점이 하나인 그래프와 완전그래프는 연결 그래프이다. 변이 없는 그래프에서는 모든 $v$에서 $[v]_G = \{v\}$이고, 따라서 꼭짓점이 $2$개 이상인 변이 없는 그래프는 연결 그래프가 아니다.
6. (동형사상) $f : V \to V'$이 $G$에서 그래프 $G' = (V', E')$으로의 동형사상이면, $u, v \in V$가 $G$에서 이어져 있는 것은 정확히 $f(u)$, $f(v)$가 $G'$에서 이어져 있을 때이고, $f([v]_G) = [f(v)]_{G'}$이다. $C$에 $f(C)$를 대응시키는 함수 $\mathcal{C}_G \to \mathcal{C}_{G'}$은 전단사이므로 $|\mathcal{C}_G| = |\mathcal{C}_{G'}|$이고, $G$가 연결 그래프인 것은 정확히 $G'$이 연결 그래프일 때이다.
7. (부분그래프, 변 지우기와 더하기)
   - (i) $H$가 $G$의 생성 부분그래프이면, $H$에서 이어져 있는 두 꼭짓점은 $G$에서 이어져 있고 모든 $v$에서 $[v]_H \subseteq [v]_G$이다. $|\mathcal{C}_G| \le |\mathcal{C}_H|$이고, $H$가 연결 그래프이면 $G$도 연결 그래프이다.
   - (ii) $e = \{x, y\} \in E$이고 $x$와 $y$가 $G - e$에서 이어져 있으면, $G - e$의 이음 관계는 $G$의 이음 관계와 같고 $\mathcal{C}_{G - e} = \mathcal{C}_G$이다. 특히 $G$가 연결 그래프이면 $G - e$도 연결 그래프이다.
   - (iii) $e = \{x, y\}$가 원소를 $2$개 갖는 $V$의 부분집합이고 $e \notin E$라 하자. $x$와 $y$가 $G$에서 이어져 있으면 $\mathcal{C}_{G + e} = \mathcal{C}_G$이다. 이어져 있지 않으면 $[x]_G \ne [y]_G$이고
     $$
     \begin{aligned}
     \mathcal{C}_{G + e} = {} & (\mathcal{C}_G - \{[x]_G, [y]_G\}) \\
     & \cup \{[x]_G \cup [y]_G\}
     \end{aligned}
     $$
     이며 $|\mathcal{C}_{G + e}| = |\mathcal{C}_G| - 1$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5), (Z7)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. [[real-number-arithmetic]]의 (K7)에 의해 원소의 개수를 합의 항으로 쓴다.
:::

:::english
Graphs, vertices, edges, the neighbourhood $\Gamma_G(v)$, complete graphs and edgeless graphs are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; isomorphisms are as in the entry on isomorphisms of graphs; and subgraphs, spanning subgraphs, $G[S]$, $G - e$ and $G + e$ are as in the entry on subgraphs. Walks, paths, reverses, concatenations and parts of walks are as in the entry on walks and paths in a graph. Equivalence relations, equivalence classes and partitions are as in the corresponding entries, and the sum $\sum_{x \in A}$ over a finite set is that of the entry on sums over finite sets.

**Being joined.** Let $G = (V, E)$ be a graph and $u, v \in V$. The vertices $u$ and $v$ are **joined** in $G$ exactly when there is a walk in $G$ from $u$ to $v$. By (3) of the entry on walks and paths in a graph, this is the same as the existence of a path from $u$ to $v$. The set of all ordered pairs of vertices joined in $G$ is called the **joining relation** of $G$; it is a relation on $V$.

**Components.** By (1) below, the joining relation is an equivalence relation on $V$. Its equivalence classes are called the **connected components** of $G$. The component containing $v$ is written $[v]_G$; that is,
$$
\begin{aligned}
[v]_G = \{u \in V :{} & u\text{ and } v\text{ are} \\
& \text{joined in } G\}.
\end{aligned}
$$
The set of all components of $G$ is written $\mathcal{C}_G$. A component here is a set of vertices, and it is a different object from a connected component of a topological space in the course Topology 2.

**Connected graphs.** $G$ is a **connected graph** exactly when any two vertices of $V$ are joined in $G$.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Equivalence relation) The joining relation of $G$ is an equivalence relation on $V$.
2. (Partition and number) $\mathcal{C}_G$ is a partition of $V$. We have $v \in [v]_G$, and $[u]_G = [v]_G$ exactly when $u$ and $v$ are joined in $G$. $\mathcal{C}_G$ is a finite set and $1 \le |\mathcal{C}_G| \le |V|$.
3. (Edges and neighbours lie in one component)
   - (i) If $v \in V$ and $C = [v]_G$, then $\Gamma_G(v) \subseteq C$ and $\deg_{G[C]}(v) = \deg_G(v)$.
   - (ii) If $e \in E$, then there is exactly one $C \in \mathcal{C}_G$ with $e \subseteq C$.
   - (iii) For each $C \in \mathcal{C}_G$ consider the edge set $\{e \in E : e \subseteq C\}$ of $G[C]$. Then $E$ is the union of these sets, the sets for different $C$ are disjoint, and
     $$
     \begin{aligned}
     |E| = \sum_{C \in \mathcal{C}_G} \bigl|\{&e \in E : \\
     &e \subseteq C\}\bigr|.
     \end{aligned}
     $$
4. (Sets closed under neighbours, and components)
   - (i) If $S$ is a nonempty subset of $V$ and $\Gamma_G(v) \subseteq S$ for every $v \in S$, then every walk in $G$ whose start lies in $S$ visits only vertices in $S$; hence $[v]_G \subseteq S$ for $v \in S$. If moreover $G[S]$ is a connected graph, then $S \in \mathcal{C}_G$.
   - (ii) If $C \in \mathcal{C}_G$, then $\Gamma_G(v) \subseteq C$ for every $v \in C$, and $G[C]$ is a connected graph.
5. (Criterion for connectedness) The following four conditions are equivalent: $G$ is a connected graph; $\mathcal{C}_G = \{V\}$; $|\mathcal{C}_G| = 1$; $[v]_G = V$ for some $v \in V$. Graphs with one vertex and complete graphs are connected. In an edgeless graph $[v]_G = \{v\}$ for every $v$, so an edgeless graph with at least $2$ vertices is not connected.
6. (Isomorphisms) If $f : V \to V'$ is an isomorphism from $G$ to a graph $G' = (V', E')$, then $u, v \in V$ are joined in $G$ exactly when $f(u)$, $f(v)$ are joined in $G'$, and $f([v]_G) = [f(v)]_{G'}$. The function $\mathcal{C}_G \to \mathcal{C}_{G'}$ sending $C$ to $f(C)$ is a bijection, so $|\mathcal{C}_G| = |\mathcal{C}_{G'}|$, and $G$ is connected exactly when $G'$ is connected.
7. (Subgraphs, deleting and adding edges)
   - (i) If $H$ is a spanning subgraph of $G$, then two vertices joined in $H$ are joined in $G$, and $[v]_H \subseteq [v]_G$ for every $v$. Moreover $|\mathcal{C}_G| \le |\mathcal{C}_H|$, and if $H$ is connected, so is $G$.
   - (ii) If $e = \{x, y\} \in E$ and $x$ and $y$ are joined in $G - e$, then the joining relation of $G - e$ equals that of $G$ and $\mathcal{C}_{G - e} = \mathcal{C}_G$. In particular, if $G$ is connected, so is $G - e$.
   - (iii) Let $e = \{x, y\}$ be a subset of $V$ with $2$ elements and $e \notin E$. If $x$ and $y$ are joined in $G$, then $\mathcal{C}_{G + e} = \mathcal{C}_G$. If they are not, then $[x]_G \ne [y]_G$,
     $$
     \begin{aligned}
     \mathcal{C}_{G + e} = {} & (\mathcal{C}_G - \{[x]_G, [y]_G\}) \\
     & \cup \{[x]_G \cup [y]_G\},
     \end{aligned}
     $$
     and $|\mathcal{C}_{G + e}| = |\mathcal{C}_G| - 1$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic and (Z5), (Z7) from the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers. By (K7) of the entry on real-number arithmetic we use numbers of elements as terms of sums.
:::

## 직관

그래프의 그림에서 연필을 떼지 않고 변을 따라 갈 수 있는 두 꼭짓점을 같은 덩어리로 묶으면, 그림은 서로 떨어진 몇 개의 덩어리로 나뉩니다. 그 덩어리 하나하나가 연결 성분이고, 덩어리가 하나뿐인 그림이 연결 그래프입니다. 덩어리로 나뉜다는 것은 "이어져 있다"가 동치관계라는 것입니다. 제자리에 머무는 길이 $0$인 걸음이 반사성을, 걸음을 거꾸로 가는 것이 대칭성을, 두 걸음을 잇는 것이 추이성을 줍니다.

변은 두 덩어리를 잇지 않습니다. 변의 두 끝은 길이 $1$인 걸음으로 이어져 있으므로 같은 덩어리에 있기 때문입니다((3)). 그래서 변의 개수는 덩어리마다 세어 더할 수 있고, 덩어리 안에서 차수를 세어도 차수가 그대로입니다.

변 하나를 지울 때, 그 변의 두 끝이 다른 길로 여전히 이어져 있으면 덩어리는 그대로입니다. 반대로 서로 다른 두 덩어리의 꼭짓점을 잇는 변을 더하면 두 덩어리가 하나로 합쳐져 덩어리가 하나 줄어듭니다((7)).

## 증명

:::idea
(1)은 길이 $0$인 걸음, 거꾸로 간 걸음, 이은 걸음이다. (3)은 변이 길이 $1$인 걸음이라는 것과 [[counting-by-fibres|섬유로 나누어 세기]]이다. (7)의 (ii), (iii)은 걸음의 길이에 대한 귀납법으로, 걸음의 마지막 변이 $e$인지 아닌지로 나누어 본다.
:::

:::hint
(4)의 (i)에서는 걸음이 $w(i)$에서 $w(i + 1)$로 건너갈 때 $w(i + 1)$이 $w(i)$의 이웃이라는 것을 씁니다.
:::

:::hint
(7)의 (iii)에서 $T = [x]_G \cup [y]_G$로 두고, $G + e$의 걸음이 $T$에서 출발하면 $T$에 머물고 $T$ 밖에서 출발하면 출발점의 $G$의 연결 성분에 머문다는 것을 길이에 대한 귀납법으로 보입니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을 뜻한다.

**(1)의 증명.** 반사성: $v \in V$이면 걸음의 (1)의 (ii)에 의해 $v$에서 $v$로 가는 길이 $0$인 걸음이 있다. 대칭성: $u$에서 $v$로 가는 걸음이 있으면 걸음의 (2)의 (i)에 의해 그것을 거꾸로 간 걸음은 $v$에서 $u$로 간다. 추이성: $u$에서 $v$로, $v$에서 $x$로 가는 걸음이 있으면 걸음의 (2)의 (ii)에 의해 둘을 이은 걸음은 $u$에서 $x$로 간다. 이음 관계는 $V \times V$의 부분집합이므로 [[relation]]의 뜻의 $V$ 위의 관계이고, [[equivalence-relation]]의 세 조건이 성립한다.

**(2)의 증명.** [[equivalence-class]]의 정의에 의해 $[v]_G$는 이음 관계의 동치류이고 $v \in [v]_G$는 반사성이다. [[equivalence-classes-form-a-partition|동치류 전체는 분할을 이룬다]]에 의해 $\mathcal{C}_G$는 $V$의 분할이고, [[equivalence-classes-equal-iff-related|두 동치류가 같을 조건]]이 둘째 문장이다. $v$에 $[v]_G$를 대응시키는 함수 $V \to \mathcal{C}_G$([[recursion-theorem|재귀 정리]]의 (1))는 $\mathcal{C}_G$의 정의에 의해 전사이므로, [[image-of-finite-set|유한집합의 상]]의 4에 의해 $\mathcal{C}_G$는 유한집합이고 $|\mathcal{C}_G| \le |V|$이다. $V \ne \emptyset$이므로 $\mathcal{C}_G \ne \emptyset$이고 [[finite-set]]의 (F2)와 $\ge$의 정의, (Z1)에 의해 $|\mathcal{C}_G| \ge 1$이다.

**(3)의 증명.** (i) $u \in \Gamma_G(v)$이면 $\{u, v\} \in E$이므로 걸음의 (1)의 (iii)에 의해 $u$에서 $v$로 가는 길이 $1$인 걸음이 있어 $u \in [v]_G$이다. 따라서 $C = [v]_G$로 두면 $\Gamma_G(v) \subseteq C$이고, [[subgraph|부분그래프]]의 (4)의 (ii)에 의해 $\deg_{G[C]}(v) = \deg_G(v)$이다.

(ii) [[graph|그래프]]의 (1)의 (ii)에 의해 $e = \{x, y\}$, $x \ne y$로 쓸 수 있다. (i)에 의해 $y \in [x]_G$이고 $x \in [x]_G$이므로 $e \subseteq [x]_G$이다. $e \subseteq C$이고 $e \subseteq C'$인 $C, C' \in \mathcal{C}_G$이면 $x \in C \cap C'$이므로 분할의 조건 3에 의해 $C = C'$이다.

(iii) (ii)에 의해 $e \in E$마다 $e \subseteq C$인 $C \in \mathcal{C}_G$가 하나로 정해지므로, 재귀 정리의 (1)에 의해 $e$에 그 $C$를 대응시키는 함수 $p : E \to \mathcal{C}_G$가 있다. $C$ 위의 섬유는 $p^{-1}(\{C\}) = \{e \in E : e \subseteq C\}$이다. $E$와 $\mathcal{C}_G$는 유한집합이므로([[graph|그래프]]의 (2)의 (iv), (2)) [[counting-by-fibres|섬유로 나누어 세기]]의 (1)의 (i), (ii)와 (2)에 의해 나머지가 성립한다.

**(4)의 증명.** (i) $w$가 $G$의 길이 $k$인 걸음이고 $w(0) \in S$라 하자. $0 \le i \le k$인 $i$에 대한 귀납법(시작점 $0$, [[mathematical-induction|수학적 귀납법]])으로 $w(i) \in S$를 보인다. $i = 0$이면 가정이다. $i < k$이고 $w(i) \in S$이면 $\{w(i), w(i + 1)\} \in E$이므로 $w(i + 1) \in \Gamma_G(w(i)) \subseteq S$이다. $v \in S$이고 $u \in [v]_G$이면 $v$에서 $u$로 가는 걸음(대칭성)이 있으므로 $u \in S$이다. $G[S]$가 연결 그래프이면, $u \in S$일 때 $u$에서 $v$로 가는 $G[S]$의 걸음이 있고 걸음의 (5)의 (i)에 의해 그것은 $G$의 걸음이므로 $u \in [v]_G$이다. 따라서 $S = [v]_G \in \mathcal{C}_G$이다.

(ii) $v \in C$이면 (2)에 의해 $C = [v]_G$이고 (3)의 (i)에 의해 $\Gamma_G(v) \subseteq C$이다. $u, v \in C$라 하자. $u$와 $v$는 $G$에서 이어져 있으므로 $u$에서 $v$로 가는 $G$의 걸음 $w$가 있고, (i)에 의해 $w$가 지나는 꼭짓점은 모두 $C$에 있다. 걸음의 (5)의 (i)에 의해 $w$는 $G[C]$의 걸음이다. 따라서 $G[C]$는 연결 그래프이다.

**(5)의 증명.** $G$가 연결 그래프이면 모든 $v$에서 $[v]_G = V$이므로 $\mathcal{C}_G = \{V\}$이고, 그러면 $|\mathcal{C}_G| = 1$이다. $|\mathcal{C}_G| = 1$이면 $\mathcal{C}_G = \{X\}$이고, 분할의 조건 2에 의해 $V$의 모든 원소가 $X$에 있으므로 $X = V$이다. $V \ne \emptyset$이므로 $v \in V$를 잡으면 $[v]_G \in \mathcal{C}_G$이어서 $[v]_G = V$이다. 어떤 $v$에서 $[v]_G = V$이면 $u, u' \in V$가 둘 다 $v$와 이어져 있으므로 대칭성과 추이성에 의해 $u$와 $u'$이 이어져 있다.

꼭짓점이 $a$ 하나이면 $[a]_G = \{a\} = V$이다. 완전그래프에서는 서로 다른 두 꼭짓점이 인접하므로([[graph|그래프]]의 (4)의 (iii)) 길이 $1$인 걸음으로 이어져 있고, 같은 꼭짓점은 길이 $0$인 걸음으로 이어져 있다. 변이 없는 그래프에서는 걸음의 정의에 의해 길이가 $1$ 이상인 걸음이 없으므로(첫 변 $\{w(0), w(1)\}$이 $\emptyset$의 원소여야 한다) 걸음은 길이 $0$인 것뿐이고, 걸음의 (1)의 (ii)에 의해 $u$와 $v$가 이어져 있는 것은 $u = v$일 때뿐이다. 따라서 $[v]_G = \{v\}$이다. $|V| \ge 2$이면 서로 다른 두 꼭짓점이 있고(전단사 $\{1, \dots, |V|\} \to V$의 $1$과 $2$에서의 값) 그 둘은 이어져 있지 않다.

**(6)의 증명.** 걸음의 (5)의 (ii)에 의해 $u$에서 $v$로 가는 $G$의 걸음이 있으면 $f(u)$에서 $f(v)$로 가는 $G'$의 걸음이 있다. [[graph-isomorphism|그래프의 동형]]의 (3)의 (ii)에 의해 $f^{-1}$은 $G'$에서 $G$로의 동형사상이므로, 거꾸로 $f(u)$에서 $f(v)$로 가는 $G'$의 걸음이 있으면 $u = f^{-1}(f(u))$에서 $v$로 가는 $G$의 걸음이 있다. 따라서 첫 문장이 성립한다. $u \in [v]_G$이면 $f(u) \in [f(v)]_{G'}$이고, $u' \in [f(v)]_{G'}$이면 $u = f^{-1}(u')$는 $f(u) = u'$이므로 $u \in [v]_G$이고 $u' \in f([v]_G)$이다. 따라서 $f([v]_G) = [f(v)]_{G'}$이다.

$C \in \mathcal{C}_G$이면 $C = [v]_G$($v \in C$)이므로 $f(C) = [f(v)]_{G'} \in \mathcal{C}_{G'}$이고, 재귀 정리의 (1)에 의해 함수 $\Phi : \mathcal{C}_G \to \mathcal{C}_{G'}$, $\Phi(C) = f(C)$가 있다. 단사: $f(C) = f(D)$이고 $x \in C$이면 $f(x) \in f(D)$이므로 $f(x) = f(y)$인 $y \in D$가 있고 $f$가 단사이므로 $x = y \in D$이다. 같은 논법으로 $D \subseteq C$이다. 전사: $[v']_{G'} \in \mathcal{C}_{G'}$이면 $v = f^{-1}(v')$에서 $\Phi([v]_G) = [f(v)]_{G'} = [v']_{G'}$이다. [[number-of-elements-is-unique]]의 2에 의해 $|\mathcal{C}_G| = |\mathcal{C}_{G'}|$이고, (5)에 의해 마지막 문장이 나온다.

**(7)의 증명.** (i) 걸음의 (5)의 (i)에 의해 $H$의 걸음은 $G$의 걸음이므로 첫 문장이 성립한다. 그러면 $D \in \mathcal{C}_H$와 $v \in D$에 대하여 $D = [v]_H \subseteq [v]_G$이고, $D$에 포함된 두 원소 $v$, $v'$은 $H$에서 이어져 있어 $G$에서도 이어져 있으므로 $[v]_G = [v']_G$이다. 따라서 $D$에 "$D$를 포함하는 $G$의 연결 성분"을 대응시키는 함수 $\mathcal{C}_H \to \mathcal{C}_G$가 있고(그 연결 성분은 $D$의 아무 원소 $v$로 $[v]_G$이며, 분할의 조건 3에 의해 하나뿐이다), $[v]_G$는 $[v]_H$에서의 값이므로 전사이다. 유한집합의 상의 4에 의해 $|\mathcal{C}_G| \le |\mathcal{C}_H|$이다. $H$가 연결 그래프이면 (5)에 의해 $|\mathcal{C}_H| = 1$이고 $1 \le |\mathcal{C}_G| \le 1$이므로 [[well-ordering-principle]]의 (L2)에 의해 $|\mathcal{C}_G| = 1$, 곧 $G$는 연결 그래프이다.

(ii) $G - e$는 $G$의 생성 부분그래프이므로([[subgraph|부분그래프]]의 (2)의 (i)) (i)에 의해 $G - e$에서 이어져 있으면 $G$에서 이어져 있다. 거꾸로 $0$ 이상인 정수 $k$마다 명제 $S_k$를 "$G$의 길이 $k$인 걸음의 시작점과 끝점은 $G - e$에서 이어져 있다"로 두고 시작점이 $0$인 [[mathematical-induction|수학적 귀납법]]으로 보인다. $S_0$은 $G - e$의 길이 $0$인 걸음(걸음의 (1)의 (ii))으로 참이다. $S_k$가 참이고 $w$가 $G$의 길이 $k + 1$인 걸음이라 하자. $w$의 $0$부터 $k$까지의 부분에 $S_k$를 쓰면 $w(0)$과 $w(k)$는 $G - e$에서 이어져 있다. 마지막 변 $d = \{w(k), w(k + 1)\}$이 $e$가 아니면 $d \in E - \{e\}$이므로 $w(k)$와 $w(k + 1)$은 $G - e$에서 인접하고, $d = e$이면 $\{w(k), w(k + 1)\} = \{x, y\}$이므로 가정에 의해(필요하면 대칭성으로) $G - e$에서 이어져 있다. 추이성에 의해 $w(0)$과 $w(k + 1)$은 $G - e$에서 이어져 있다. 따라서 두 이음 관계는 같고, 같은 관계의 동치류는 같으므로 $\mathcal{C}_{G - e} = \mathcal{C}_G$이다. 마지막 문장은 (5)이다.

(iii) $x$와 $y$가 $G$에서 이어져 있다고 하자. [[subgraph|부분그래프]]의 (2)의 (ii)에 의해 $G + e$는 그래프이고 $(G + e) - e = G$이므로, $G + e$와 그 변 $e$에 (ii)를 쓰면 $\mathcal{C}_{G + e} = \mathcal{C}_G$이다.

이제 $x$와 $y$가 $G$에서 이어져 있지 않다고 하자. (2)에 의해 $[x]_G \ne [y]_G$이다. $T = [x]_G \cup [y]_G$로 두자. 명제 $S_k$를 "$G + e$의 길이 $k$인 걸음 $w$에 대하여, $w(0) \in T$이면 $w(k) \in T$이고, $w(0) \notin T$이면 $w(k) \in [w(0)]_G$이다"로 두고 $k$에 대한 귀납법으로 보인다. $S_0$은 $w(k) = w(0) \in [w(0)]_G$이므로 참이다. $S_k$가 참이고 $w$가 길이 $k + 1$이라 하자. $w$의 $0$부터 $k$까지의 부분에 $S_k$를 쓴다. 마지막 변이 $e$이면 $w(k), w(k + 1) \in \{x, y\} \subseteq T$이다. 이때 $w(0) \notin T$일 수는 없다. 그렇다면 $w(k) \in [w(0)]_G$이고 $w(k) \in T$이므로 $[w(0)]_G$가 $[x]_G$나 $[y]_G$와 공통 원소를 가져 분할의 조건 3에 의해 그것과 같아지고, $w(0) \in [w(0)]_G \subseteq T$가 되기 때문이다. 따라서 $w(0) \in T$이고 $w(k + 1) \in T$이다. 마지막 변이 $e$가 아니면 그것은 $E$의 원소이므로 (3)의 (i)에 의해 $w(k + 1) \in [w(k)]_G$이다. $w(k) \in T$이면 $[w(k)]_G$는 $[x]_G$이거나 $[y]_G$이므로 $w(k + 1) \in T$이고, $w(k) \in [w(0)]_G$이면 $[w(k)]_G = [w(0)]_G$이므로 $w(k + 1) \in [w(0)]_G$이다. 어느 경우든 $S_{k + 1}$이 참이다.

$G$는 $G + e$의 생성 부분그래프이므로 (i)에 의해 모든 $v$에서 $[v]_G \subseteq [v]_{G + e}$이다. $v \notin T$이면 방금 보인 것에 의해 $[v]_{G + e} \subseteq [v]_G$이므로 $[v]_{G + e} = [v]_G$이다. $v \in T$이면 방금 것에 의해 $[v]_{G + e} \subseteq T$이다. 거꾸로 $x$와 $y$는 $G + e$에서 인접하고 $[x]_G \subseteq [x]_{G + e}$, $[y]_G \subseteq [y]_{G + e} = [x]_{G + e}$이므로 $T \subseteq [x]_{G + e}$이고, $v \in T$이면 $v$는 $x$와 $G + e$에서 이어져 있어 $[v]_{G + e} = [x]_{G + e} \supseteq T$이다. 따라서 $[v]_{G + e} = T$이다. 이로써 $\mathcal{C}_{G + e}$는 $T$와, $T$ 밖의 $v$에 대한 $[v]_G$ 전체로 이루어진다. $T$ 밖의 꼭짓점의 $G$의 연결 성분은 $[x]_G$, $[y]_G$가 아닌 $\mathcal{C}_G$의 원소 전체이므로 식이 성립한다.

개수: $\mathcal{C}_G$는 $\mathcal{C}_G - \{[x]_G, [y]_G\}$와 원소를 $2$개 갖는 $\{[x]_G, [y]_G\}$의 서로소인 합집합이므로 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 앞의 것은 원소를 $|\mathcal{C}_G| - 2$개 갖는다. $T$는 $[x]_G$를 진부분집합으로 포함하므로($y \in T - [x]_G$) $\mathcal{C}_G$의 원소가 아니고(분할의 조건 3에 의해 $\mathcal{C}_G$의 원소가 $[x]_G$와 공통 원소를 가지면 $[x]_G$와 같다), 따라서 $T \notin \mathcal{C}_G - \{[x]_G, [y]_G\}$이다. [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $|\mathcal{C}_{G + e}| = (|\mathcal{C}_G| - 2) + 1 = |\mathcal{C}_G| - 1$이다.
:::

## 예시와 반례

:::example[변 다섯 개, 연결 성분 셋]
$V = \{1, \dots, 7\}$, $E = \{\{1, 2\}, \{2, 3\}, \{1, 3\}, \{4, 5\}, \{5, 6\}\}$인 그래프 $G$를 봅시다. $S = \{1, 2, 3\}$에서 $\Gamma_G(1) = \{2, 3\}$, $\Gamma_G(2) = \{1, 3\}$, $\Gamma_G(3) = \{1, 2\}$는 모두 $S$의 부분집합이고 $G[S]$는 $S$ 위의 완전그래프이므로 연결 그래프입니다((5)). (4)의 (i)에 의해 $S$는 연결 성분입니다. 같은 방법으로 $\{4, 5, 6\}$($\Gamma_G(4) = \{5\}$, $\Gamma_G(5) = \{4, 6\}$, $\Gamma_G(6) = \{5\}$, $G[\{4, 5, 6\}]$에서 $4$와 $6$은 $5$를 거쳐 이어져 있다)과 $\{7\}$($\Gamma_G(7) = \emptyset$)도 연결 성분입니다. 따라서
$$
\mathcal{C}_G = \bigl\{\{1, 2, 3\}, \{4, 5, 6\}, \{7\}\bigr\}
$$
이고 $|\mathcal{C}_G| = 3$입니다. (3)의 (iii)에 맞게 변은 성분마다 $3$, $2$, $0$개로 합이 $5$입니다. 변 $\{1, 3\}$을 지워도 $1$과 $3$은 $2$를 거쳐 이어져 있으므로 (7)의 (ii)에 의해 연결 성분은 그대로이고, $\{3, 4\}$를 더하면 (7)의 (iii)에 의해 연결 성분이 $\{1, \dots, 6\}$과 $\{7\}$의 둘이 됩니다.
:::

:::counterexample[변 하나를 지워 둘로 나뉘는 그래프]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$인 연결 그래프에서 $e = \{2, 3\}$을 지우면 $G - e$의 변은 $\{1, 2\}$뿐이고, $\Gamma_{G - e}(3) = \emptyset$이므로 (4)의 (i)을 $S = \{3\}$에 쓰면 $[3]_{G - e} = \{3\}$입니다. 연결 성분은 $\{1, 2\}$와 $\{3\}$의 둘로 늘어납니다. (7)의 (ii)의 가정, 곧 $e$의 두 끝이 $G - e$에서 이어져 있다는 것이 여기서는 성립하지 않습니다.
:::

## 확인 질문

:::check[꼭짓점이 4개이고 변이 2개인 그래프의 연결 성분은 적어도 몇 개인가?]
$2$개입니다. 변이 없는 그래프의 연결 성분은 (5)에 의해 $4$개이고, (7)의 (iii)에 의해 변을 하나 더할 때마다 연결 성분은 많아야 하나 줄어듭니다. 변 둘을 차례로 더하면 $4 - 2 = 2$개 이상이 남습니다. 예를 들어 변이 $\{1, 2\}$, $\{3, 4\}$이면 정확히 $2$개입니다.
:::

:::check[$K_4$에서 변 하나를 지운 그래프는 연결 그래프인가?]
그렇습니다. 지운 변을 $\{x, y\}$라 하면 $K_4$의 나머지 두 꼭짓점 가운데 하나 $z$에 대해 $\{x, z\}$, $\{z, y\}$가 지운 그래프의 변이므로 $x$와 $y$는 길이 $2$인 걸음으로 이어져 있고, (5)에 의해 $K_4$는 연결 그래프이므로 (7)의 (ii)에 의해 지운 그래프도 연결 그래프입니다.
:::
