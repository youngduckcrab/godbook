---
title: 단체 복합체의 그래프와 연결
title_en: The Graph of a Simplicial Complex and Connectedness
aliases: [1-뼈대 그래프, 복합체의 그래프, 연결된 복합체, 복합체의 연결 성분, 성분의 부분 복합체, graph of a simplicial complex, 1-skeleton graph, connected simplicial complex, components of a simplicial complex]
kind: definition
field: algebraic-topology
msc: ["55U10"]
level: undergrad
summary: 빈 복합체가 아닌 단체 복합체 K 의 꼭짓점과 1-단체로 그래프 G_K 를 만들고, K 가 빈 복합체가 아니고 G_K 가 연결 그래프일 때 K 를 연결된 복합체라 한다. 한 단체의 꼭짓점은 모두 G_K 의 한 연결 성분에 들고, 연결 성분 C 마다 유도된 부분 복합체 K[C] 가 연결된 복합체이며, K 의 단체는 정확히 하나의 K[C] 에 든다는 것을 보인다. 단체 사상은 이어져 있는 꼭짓점을 이어져 있는 꼭짓점으로 보낸다.
requires: [set, subset, set-operations, function, image-and-preimage, finite-set, number-of-elements-is-unique, equivalence-relation, partition, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, abstract-simplicial-complex, subcomplex-and-skeleton, simplicial-complex-examples, simplicial-map]
sources:
  - ref: postol-algebraic-topology-for-data-scientists
    loc: "4.1절, Definition 4.1.5 와 그 뒤 문단, p.53; Theorem 4.1.9 와 그 증명의 개요, p.58"
    checked: original
    note: "출처는 꼭짓점과 변만 남긴 복합체를 1-뼈대라 부르고(Definition 4.1.5 와 그 뒤 문단), Theorem 4.1.9 의 증명 개요에서 실현 |K| 의 같은 연결 성분에 있는 두 꼭짓점은 1-단체 [v, a_1], [a_1, a_2], …, [a_{n−1}, w] 의 길로 이어진다는 것과 한 단체는 한 성분에만 놓인다는 것을 쓴다. 이 항목은 실현 없이 1-단체로 만든 그래프 G_K 의 연결 성분으로 복합체의 성분을 정의하고, 한 단체가 한 성분에만 든다는 것을 (2)에서 증명한다."
  - ref: robins-algebraic-topology
    loc: "Computational topology 절, The fundamental group of a simplicial complex 소절, arxiv_version.tex:814–819"
    checked: original
    note: "출처는 연결된 유한 단체 복합체의 1-뼈대를 그래프로 보아 그 생성나무를 'a connected, contractible subgraph of the 1-skeleton that contains every vertex' 로 적는다(819). 이 항목의 G_K 가 그 그래프이다."
  - ref: joswig-computing-invariants
    loc: "Homology 절, Definitions 소절, invariants-body.tex:54–56; Fundamental Group 절, :556–557"
    checked: original
    note: "출처는 ∂_0 = 0 으로 두면 H_0(Δ; R) ≅ R 인 것은 정확히 Δ 가 연결일 때라고 적고, 연결인 복합체에 대하여 R-비순환을 정의한다. 연결이라는 낱말을 따로 정의하지 않는다. 이 항목의 연결된 복합체가 그 낱말의 이 사이트에서의 뜻이다. Fundamental Group 절(556–557)은 1-뼈대 Δ^{(1)} 의 생성나무 S 를 잡아 기본군의 생성원을 정하며, 1-뼈대를 그래프로 보는 것은 이 항목의 G_K 와 같다."
status: reviewed
added: 2026-12-17
review_note: "2026-12-17 자기 검토와 지휘자 확인. 출처의 부정 주장과 오류 지적을 원문으로 대조"
updated: 2026-12-17
---

:::statement
단체 복합체, $V(K)$, $K^{(p)}$는 [[abstract-simplicial-complex|단체 복합체]]의 것이고, 부분 복합체와 유도된 부분 복합체 $K[W]$는 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 것이며, 꽉 찬 단체, 단체의 둘레, 그래프의 복합체 $K(G)$, 뿔 $\operatorname{Cone}_w(K)$는 [[simplicial-complex-examples|단체 복합체의 예]]의 것이고, 단체 사상은 [[simplicial-map|단체 사상]]의 것이다. 그래프, 인접은 [[graph|그래프]]의 것, 부분그래프와 $G[S]$는 [[subgraph|부분그래프]]의 것, 걸음은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것, "이어져 있다", 연결 성분 $[v]_G$, $\mathcal{C}_G$, 연결 그래프는 [[components-of-a-graph|그래프의 연결 성분]]의 것이다.

**복합체의 그래프.** $K$가 단체 복합체이고 $V(K) \ne \emptyset$일 때 $G_K = (V(K), K^{(1)})$로 쓰고 $K$의 **그래프**(1-뼈대 그래프)라 한다. 빈 복합체에는 그래프를 두지 않는다.

**연결된 복합체.** 단체 복합체 $K$가 **연결된 복합체**(connected complex)인 것은 정확히 $K$가 빈 복합체가 아니고 $G_K$가 연결 그래프일 때이다. 빈 복합체는 연결된 복합체가 아니다.

다음이 성립한다. 아래에서 $K$는 단체 복합체이다.

1. (그래프) $V(K) \ne \emptyset$이면 $G_K$는 그래프이고, $u, v \in V(K)$가 $G_K$에서 인접하는 것은 정확히 $u \ne v$이고 $\{u, v\} \in K$일 때이다. $V(K) \ne \emptyset$인 것은 정확히 $K \ne \emptyset$일 때이다. $L$이 $K$의 부분 복합체이고 $L \ne \emptyset$이면 $G_L$은 $G_K$의 부분그래프이다. $G = (V, E)$가 그래프이고 $V \subseteq \mathbb{Z}$이면 $G_{K(G)} = G$이다.
2. (단체의 꼭짓점은 한 성분에) $K \ne \emptyset$이고 $\sigma \in K$이면 $\sigma$의 두 꼭짓점은 같거나 $G_K$에서 인접하고, $\sigma \subseteq C$인 $C \in \mathcal{C}_{G_K}$가 정확히 하나 있다. 그 $C$는 $v \in \sigma$이면 $[v]_{G_K}$이다.
3. (성분의 부분 복합체) $K \ne \emptyset$이고 $C \in \mathcal{C}_{G_K}$라 하자.
   - (i) $K[C]$는 $K$의 부분 복합체이고 $V(K[C]) = C$이며 $G_{K[C]} = G_K[C]$이다. $K[C]$는 연결된 복합체이다.
   - (ii) $K$의 모든 단체 $\sigma$에 대하여 $\sigma \in K[C]$인 $C \in \mathcal{C}_{G_K}$가 정확히 하나 있다. 따라서 모든 정수 $p$에서 $K^{(p)}$의 원소는 정확히 하나의 $C$에서 $K[C]^{(p)}$의 원소이고, 서로 다른 $C$, $C'$에서 $K[C] \cap K[C'] = \emptyset$이다.
   - (iii) $L$이 $K$의 부분 복합체이고 연결된 복합체이면 $V(L) \subseteq C$이고 $L \subseteq K[C]$인 $C \in \mathcal{C}_{G_K}$가 정확히 하나 있다.
4. (연결의 판정과 예)
   - (i) $K$가 연결된 복합체인 것은 정확히 $K \ne \emptyset$이고 $|\mathcal{C}_{G_K}| = 1$일 때이고, 또 정확히 $K \ne \emptyset$이고 어떤 $v \in V(K)$에서 $[v]_{G_K} = V(K)$일 때이다. 이때 $\mathcal{C}_{G_K} = \{V(K)\}$이고 $K[V(K)] = K$이다.
   - (ii) 점 복합체와 꽉 찬 단체는 연결된 복합체이다. $|V| \ge 3$이면 $V$ 위의 단체의 둘레는 연결된 복합체이고, $|V| = 2$이면 연결된 복합체가 아니다.
   - (iii) $w \in \mathbb{Z} - V(K)$이면 $\operatorname{Cone}_w(K)$는 연결된 복합체이다.
5. (단체 사상) $f : K \to L$이 단체 사상이고 $K \ne \emptyset$이라 하자. 그러면 $L \ne \emptyset$이다. $u, v \in V(K)$가 $G_K$에서 인접하면 $f(u) = f(v)$이거나 $f(u)$와 $f(v)$가 $G_L$에서 인접한다. $u, v$가 $G_K$에서 이어져 있으면 $f(u)$, $f(v)$는 $G_L$에서 이어져 있다. 따라서 모든 $v \in V(K)$에서 $f([v]_{G_K}) \subseteq [f(v)]_{G_L}$이고, $K$가 연결된 복합체이면 $f(V(K))$는 $G_L$의 한 연결 성분에 든다.
:::

:::english
Simplicial complexes, $V(K)$ and $K^{(p)}$ are as in the entry on simplicial complexes; subcomplexes and induced subcomplexes $K[W]$ are as in the entry on subcomplexes and skeleta; full simplices, boundaries of simplices, the complex $K(G)$ of a graph and cones $\operatorname{Cone}_w(K)$ are as in the entry on examples of simplicial complexes; simplicial maps are as in the entry on simplicial maps. Graphs and adjacency are as in the entry on graphs, subgraphs and $G[S]$ as in the entry on subgraphs, walks as in the entry on walks and paths, and "joined", components $[v]_G$, $\mathcal{C}_G$ and connected graphs as in the entry on components of a graph.

**The graph of a complex.** For a simplicial complex $K$ with $V(K) \ne \emptyset$ we write $G_K = (V(K), K^{(1)})$ and call it the **graph** (1-skeleton graph) of $K$. The empty complex has no graph.

**Connected complexes.** A simplicial complex $K$ is a **connected complex** exactly when $K$ is not the empty complex and $G_K$ is a connected graph. The empty complex is not a connected complex.

The following hold, where $K$ is a simplicial complex.

1. (The graph) If $V(K) \ne \emptyset$, then $G_K$ is a graph, and $u, v \in V(K)$ are adjacent in $G_K$ exactly when $u \ne v$ and $\{u, v\} \in K$. We have $V(K) \ne \emptyset$ exactly when $K \ne \emptyset$. If $L$ is a subcomplex of $K$ with $L \ne \emptyset$, then $G_L$ is a subgraph of $G_K$. If $G = (V, E)$ is a graph with $V \subseteq \mathbb{Z}$, then $G_{K(G)} = G$.
2. (The vertices of a simplex lie in one component) If $K \ne \emptyset$ and $\sigma \in K$, then any two vertices of $\sigma$ are equal or adjacent in $G_K$, and there is exactly one $C \in \mathcal{C}_{G_K}$ with $\sigma \subseteq C$. For $v \in \sigma$, this $C$ is $[v]_{G_K}$.
3. (The subcomplexes of the components) Let $K \ne \emptyset$ and $C \in \mathcal{C}_{G_K}$.
   - (i) $K[C]$ is a subcomplex of $K$, $V(K[C]) = C$ and $G_{K[C]} = G_K[C]$. $K[C]$ is a connected complex.
   - (ii) For every simplex $\sigma$ of $K$ there is exactly one $C \in \mathcal{C}_{G_K}$ with $\sigma \in K[C]$. Hence for every integer $p$, each element of $K^{(p)}$ is an element of $K[C]^{(p)}$ for exactly one $C$, and $K[C] \cap K[C'] = \emptyset$ for distinct $C$, $C'$.
   - (iii) If $L$ is a subcomplex of $K$ that is a connected complex, then there is exactly one $C \in \mathcal{C}_{G_K}$ with $V(L) \subseteq C$ and $L \subseteq K[C]$.
4. (Criteria and examples of connectedness)
   - (i) $K$ is a connected complex exactly when $K \ne \emptyset$ and $|\mathcal{C}_{G_K}| = 1$, and also exactly when $K \ne \emptyset$ and $[v]_{G_K} = V(K)$ for some $v \in V(K)$. In that case $\mathcal{C}_{G_K} = \{V(K)\}$ and $K[V(K)] = K$.
   - (ii) Point complexes and full simplices are connected complexes. If $|V| \ge 3$, the boundary of the simplex on $V$ is a connected complex, and if $|V| = 2$ it is not.
   - (iii) If $w \in \mathbb{Z} - V(K)$, then $\operatorname{Cone}_w(K)$ is a connected complex.
5. (Simplicial maps) Let $f : K \to L$ be a simplicial map with $K \ne \emptyset$. Then $L \ne \emptyset$. If $u, v \in V(K)$ are adjacent in $G_K$, then $f(u) = f(v)$ or $f(u)$ and $f(v)$ are adjacent in $G_L$. If $u, v$ are joined in $G_K$, then $f(u)$, $f(v)$ are joined in $G_L$. Hence $f([v]_{G_K}) \subseteq [f(v)]_{G_L}$ for every $v \in V(K)$, and if $K$ is a connected complex, then $f(V(K))$ lies in one component of $G_L$.
:::

## 직관

복합체가 한 덩어리인지는 꼭짓점과 변만 보면 알 수 있습니다. 삼각형이나 사면체 같은 높은 차원의 조각은 이미 그 변으로 꼭짓점들을 묶어 두고 있기 때문입니다((2)). 그래서 복합체의 연결은 그 그래프 $G_K$의 연결로 정의하고, 복합체는 그래프의 연결 성분마다 하나씩 조각 $K[C]$로 나뉩니다((3)). 이 조각들은 단체를 하나도 나눠 갖지 않습니다.

빈 복합체를 연결된 복합체로 치지 않는 것은 그래프가 꼭짓점을 하나 이상 가져야 하는 것과 맞춘 것입니다. 위상수학 입문의 연결공간은 공집합을 연결공간으로 보므로, 이 점에서 두 낱말의 약속이 다릅니다.

## 증명

:::idea
(2)가 중심이다. 한 단체의 두 꼭짓점 $u \ne v$는 원소가 $2$개인 부분집합 $\{u, v\}$를 이루고, 이것은 단체의 공집합이 아닌 부분집합이므로 $K$의 $1$-단체, 곧 $G_K$의 변이다. 나머지는 [[components-of-a-graph|그래프의 연결 성분]]의 진술을 $G_K$에 쓴 것이다.
:::

:::hint
(5)의 둘째 문장은 걸음의 길이에 대한 귀납으로 봅니다. 걸음의 한 걸음 $\{x, y\}$는 $f$로 옮기면 한 점이 되거나 변이 됩니다.
:::

:::proof
[[abstract-simplicial-complex|단체 복합체]]의 번호를 "복합체의 (1)" 등으로, [[components-of-a-graph|그래프의 연결 성분]]의 번호를 "성분의 (1)" 등으로 부른다.

**(1)의 증명.** 복합체의 (1)에 의해 $V(K)$는 $\mathbb{Z}$의 유한 부분집합이고 $K = \emptyset$인 것은 정확히 $V(K) = \emptyset$일 때이다. $K^{(1)}$의 원소는 $V(K)$의 부분집합이고(복합체의 (1)) 원소를 $2$개 가지므로 $V(K) \ne \emptyset$이면 $G_K$는 [[graph|그래프]]이다. 인접의 정의에 의해 $u$, $v$가 인접하는 것은 $\{u, v\} \in K^{(1)}$일 때이고, [[graph|그래프]]의 (1)의 (i)에 의해 이것은 $u \ne v$이고 $\{u, v\} \in K$일 때와 같다. $L$이 $K$의 부분 복합체이고 $L \ne \emptyset$이면 [[subcomplex-and-skeleton|부분 복합체와 뼈대]]의 (1)의 (ii)에 의해 $V(L) \subseteq V(K)$이고 $L^{(1)} \subseteq K^{(1)}$이므로 [[subgraph|부분그래프]]의 정의에 의해 $G_L$은 $G_K$의 부분그래프이다. 마지막 문장은 [[simplicial-complex-examples|단체 복합체의 예]]의 (3)의 (i)에서 $V(K(G)) = V$, $K(G)^{(1)} = E$인 것이다.

**(2)의 증명.** $u, v \in \sigma$이고 $u \ne v$이면 $\{u, v\}$는 $\sigma$의 공집합이 아닌 부분집합이므로 단체 복합체의 정의의 조건 (ii)에 의해 $\{u, v\} \in K$이고, (1)에 의해 $u$와 $v$는 $G_K$에서 인접한다. $v \in \sigma$를 하나 잡고 $C = [v]_{G_K}$로 두자. $x \in \sigma$이면 $x = v$이거나 $x$와 $v$가 인접하고, 어느 경우든 길이 $0$이나 $1$인 걸음([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (1)의 (ii), (iii))이 있어 $x$와 $v$는 이어져 있다. 따라서 $\sigma \subseteq C$이다. $\sigma \subseteq C'$인 $C' \in \mathcal{C}_{G_K}$가 또 있으면 $v \in C \cap C'$이고, 성분의 (2)에 의해 $\mathcal{C}_{G_K}$는 $V(K)$의 분할이므로 $C = C'$이다. $v$ 대신 $\sigma$의 다른 원소를 잡아도 같은 유일성에 의해 같은 $C$가 나온다.

**(3)의 증명.** (i) 부분 복합체와 뼈대의 (4)의 (i)에 의해 $K[C]$는 $K$의 부분 복합체이고 $V(K[C]) = V(K) \cap C = C$이며 $K[C]^{(1)} = \{e \in K^{(1)} : e \subseteq C\}$이다. $C \ne \emptyset$(분할의 원소)이므로 [[subgraph|부분그래프]]의 정의에 의해 $G_{K[C]} = (C, K[C]^{(1)}) = G_K[C]$이다. 성분의 (4)의 (ii)에 의해 $G_K[C]$는 연결 그래프이고, $K[C] \ne \emptyset$이므로 $K[C]$는 연결된 복합체이다.

(ii) $\sigma \in K[C]$인 것은 $K[W]$의 정의에 의해 정확히 $\sigma \subseteq C$일 때이므로 (2)에서 나온다. $K[C]^{(p)} = K[C] \cap K^{(p)}$(부분 복합체와 뼈대의 (1)의 (ii))이므로 둘째 문장이 나오고, 셋째 문장은 첫 문장의 "정확히 하나"이다.

(iii) $L \ne \emptyset$이므로 $v \in V(L)$을 잡고 $C = [v]_{G_K}$로 두자. $G_L$은 연결 그래프이므로 $x \in V(L)$이면 $G_L$에 $v$에서 $x$로 가는 걸음이 있고, (1)과 그래프의 걸음과 경로의 (5)의 (i)에 의해 이것은 $G_K$의 걸음이다. 따라서 $V(L) \subseteq C$이다. $\sigma \in L$이면 복합체의 (1)에 의해 $\sigma \subseteq V(L) \subseteq C$이고 $\sigma \in K$이므로 $\sigma \in K[C]$이다. $V(L) \subseteq C'$인 $C'$이 또 있으면 $v \in C \cap C'$이므로 $C = C'$이다.

**(4)의 증명.** (i) 성분의 (5)를 $G_K$에 쓴 것이다. 이때 $C = V(K)$이고 부분 복합체와 뼈대의 (4)의 (ii)에 의해 $K[V(K)] = K$이다.

(ii) $V$ 위의 꽉 찬 단체에서 $V$의 서로 다른 두 원소 $u$, $v$는 $\{u, v\} \in \mathscr{P}(V) - \{\emptyset\}$이므로 인접한다. $v \in V$를 잡으면 모든 $x \in V$가 $v$와 같거나 인접하므로 $[v] = V$이고, (i)에 의해 연결된 복합체이다. 점 복합체는 $V$가 원소 하나인 꽉 찬 단체이다. $|V| \ge 3$이면 원소가 $2$개인 $V$의 부분집합은 [[number-of-elements-is-unique]]에 의해 $V$와 다르므로 단체의 둘레의 원소이고, 같은 논법으로 연결된 복합체이다. $|V| = 2$이면 단체의 둘레는 [[simplicial-complex-examples|단체 복합체의 예]]의 (2)에 의해 $1$-단체가 없으므로 $G$는 꼭짓점이 $2$개인 변이 없는 그래프이고, 성분의 (5)에 의해 연결 그래프가 아니다.

(iii) $C = \operatorname{Cone}_w(K)$로 두면 단체 복합체의 예의 (4)의 (i)에 의해 $V(C) = V(K) \cup \{w\}$이다. $v \in V(K)$이면 $\{v\} \in K$이므로 $\{v\} \cup \{w\} = \{v, w\} \in C$이고, $v \ne w$이므로 $v$와 $w$는 $G_C$에서 인접한다. 따라서 $[w]_{G_C} = V(C)$이고 (i)에 의해 $C$는 연결된 복합체이다.

**(5)의 증명.** $V(K) \ne \emptyset$이고 $f : V(K) \to V(L)$이 함수이므로 $V(L) \ne \emptyset$이고 (1)에 의해 $L \ne \emptyset$이다. $u$, $v$가 인접하면 $\{u, v\} \in K$이므로 $f(\{u, v\}) = \{f(u), f(v)\} \in L$이고, $f(u) \ne f(v)$이면 (1)에 의해 둘은 $G_L$에서 인접한다.

정수 $k \ge 0$에 대한 귀납으로 "$G_K$에서 $u$에서 $v$로 가는 길이 $k$인 걸음이 있으면 $f(u)$와 $f(v)$는 $G_L$에서 이어져 있다"를 보인다. $k = 0$이면 $u = v$이고, 성분의 (1)에 의해 이음 관계는 반사적이다. $k \ge 1$이고 $x$가 길이 $k$인 걸음이면 $x$의 $0$부터 $k - 1$까지의 부분(그래프의 걸음과 경로의 (2)의 (iii))은 $u$에서 $x(k - 1)$로 가는 길이 $k - 1$인 걸음이므로 귀납 가정에 의해 $f(u)$와 $f(x(k - 1))$은 이어져 있다. $x(k - 1)$과 $v = x(k)$는 인접하므로 앞 문단에 의해 $f(x(k - 1)) = f(v)$이거나 둘이 인접하고, 어느 경우든 이어져 있다. 성분의 (1)에 의해 이음 관계는 추이적이므로 $f(u)$와 $f(v)$는 이어져 있다. 따라서 $f([v]_{G_K}) \subseteq [f(v)]_{G_L}$이다. $K$가 연결된 복합체이면 $v \in V(K)$를 잡을 때 $[v]_{G_K} = V(K)$이므로 $f(V(K)) \subseteq [f(v)]_{G_L}$이다.
:::

## 예시와 반례

:::example[두 덩어리로 된 복합체]
$K$를 $\{\{0, 1, 2\}, \{5, 6\}\}$이 생성하는 단체 복합체라 하자. $G_K$의 꼭짓점은 $0, 1, 2, 5, 6$이고 변은 $\{0, 1\}$, $\{0, 2\}$, $\{1, 2\}$, $\{5, 6\}$이므로 연결 성분은 $\{0, 1, 2\}$와 $\{5, 6\}$입니다. $K[\{0, 1, 2\}]$는 $\{0, 1, 2\}$ 위의 꽉 찬 단체이고 $K[\{5, 6\}]$은 $\{5, 6\}$ 위의 꽉 찬 단체이며, $K$의 단체 $10$개 가운데 $7$개가 앞의 것에, $3$개가 뒤의 것에 듭니다.
:::

:::counterexample[삼각형에서 변을 다 빼면 연결이 끊긴다]
$\{0, 1, 2\}$ 위의 꽉 찬 단체에서 $1$-단체와 $2$-단체를 모두 뺀 $\{\{0\}, \{1\}, \{2\}\}$는 단체 복합체이지만, 그 그래프는 변이 없어 연결 성분이 셋입니다. 한편 $2$-단체 $\{0, 1, 2\}$만 빼고 변 셋을 남긴 단체의 둘레는 연결된 복합체입니다((4)의 (ii)). 연결은 꼭짓점과 변만으로 정해지고, $2$-단체가 있는지는 연결에 영향을 주지 않습니다.
:::

## 확인 질문

:::check[빈 복합체가 아닌 $K$의 $1$-단체가 하나도 없으면 $G_K$의 연결 성분은 몇 개인가?]
$|V(K)|$개입니다. $G_K$가 변이 없는 그래프이므로 [[components-of-a-graph|그래프의 연결 성분]]의 (5)에 의해 모든 $v$에서 $[v]_{G_K} = \{v\}$입니다.
:::

:::check[$\{0, 1\}$ 위의 단체의 둘레에서 $\{7\}$ 위의 점 복합체로의 상수 사상은 (5)와 어긋나지 않는가?]
어긋나지 않습니다. (5)는 이어져 있는 꼭짓점이 이어져 있는 꼭짓점으로 간다는 것이고, 거꾸로 이어져 있지 않은 $0$과 $1$이 같은 성분으로 가는 것은 막지 않습니다.
:::
