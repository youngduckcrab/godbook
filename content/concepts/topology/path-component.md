---
title: 경로 성분
title_en: Path Components
aliases: [경로성분, 경로연결 성분, path component, path-connected component, 극대 경로연결 부분집합]
kind: definition
field: topology
msc: ["54D05"]
level: undergrad
summary: 위상공간의 점 x 에서 연속 경로로 갈 수 있는 점 전체의 집합을 x 를 포함하는 경로 성분이라 한다. 경로 성분은 "연속 경로로 이어진다"는 동치관계의 동치류이고, 공간의 분할을 이루며, x 를 포함하는 가장 큰 경로연결 부분집합이고, x 를 포함하는 연결 성분에 들어간다. 부분공간의 경로 성분, 연속함수와 경로 성분, 이산위상·밀착위상·완전 비연결 공간·실수의 부분집합의 경로 성분을 다룬다.
requires: [set, subset, set-operations, power-set, cartesian-product, function, image-and-preimage, inverse-function, relation, equivalence-relation, equivalence-class, partition, equivalence-classes-form-a-partition, family-of-sets, real-number-arithmetic, order-properties-of-reals, archimedean-property, interval, lower-limit-topology, topological-space, topology-examples, subspace-topology, continuous-map, homeomorphism, product-topology, maps-into-a-product, standard-topology-on-reals, metric-subspace-topology, max-metric-and-product-topology, connected-space, connected-subsets-of-reals, connected-component, connected-components-examples, totally-disconnected-space, continuous-path, path-connected-space, continuous-image-of-path-connected, path-connected-subsets-of-reals, product-of-path-connected-spaces]
sources:
  - ref: fuglede-basic-topology
    loc: "Connected components and path-connected components 절: ℚ 의 예 (content/connectedness.tex:235–241), 연속 경로의 두 연산 (content/connectedness.tex:246–251), 관계 ∼_path 의 문장 (252), Lemma 와 증명 (253–259), Proposition prop-path-connected-components 와 그 앞 문장 (261–265), Remark π₀ (282–284)"
    checked: original
    note: "출처는 'x 에서 y 로 가는 경로가 있다'는 관계 ∼_path 가 동치관계임을 보이고(Lemma, 253–259) 그 동치류를 path-connected components 라 부른다. 이 항목은 x 에서 연속 경로로 갈 수 있는 점 전체의 집합을 경로 성분으로 정의하고, 그것이 출처의 동치류와 같다는 것을 (1)로 증명한다. 반사성에 상수 경로를 쓰는 것은 출처(258)와 같고, 출처는 대칭성과 추이성을 '위에서 도입한 경로의 연산으로 얻는다'고만 적는다(258). 이 항목은 거꾸로 가는 연속 경로와 이은 연속 경로로 그 둘을 적는다. 출처 Proposition prop-path-connected-components(264: 경로 성분은 경로연결이고 서로소이며 합집합이 X 이고, 경로연결 부분공간은 어떤 경로 성분에 든다)는 이 항목의 (3), (4), (5)이고, 출처는 그 증명이 연결 성분의 경우와 비슷하다며 생략한다(261). 이 항목은 (4)의 '경로 성분은 경로연결이다'를 x 에서 출발하는 연속 경로의 상이 경로 성분에 든다는 것(부분 연속 경로)으로 증명한다. 출처의 경로 절은 공집합인 공간을 따로 말하지 않는다. 이 항목의 (5)는 x ∈ A 인 경로연결 부분집합에 대해 진술한다(공집합은 모든 경로 성분에 포함된다). 출처 Remark(282–284)는 경로 성분 전체의 집합을 π₀(X) 로 쓰고 그 원소의 개수가 위상 불변량이라고 증명 없이 적는다. 이 항목은 기호 π₀ 를 쓰지 않으며, (10)에서 위상동형사상이 경로 성분을 경로 성분으로 옮긴다는 데까지 진술한다. 반례 '열린집합이 아닌 경로 성분'의 ℚ 와 한 점 집합은 출처의 예(235–241: ℚ 의 연결 성분은 한 점 집합이고 열려 있지 않다)와 같은 대상이다."
status: reviewed
review_note: "2026-11-28 자기 검토와 지휘자 확인(사인곡선이 경로연결이 아니라는 증명 통독 — 선분을 마지막으로 떠나는 시각과 ε = 1/2, 경로 성분의 열림·닫힘). 독립 검토 없음."
added: 2026-11-28
---

:::statement
위상공간과 열린집합은 [[topological-space]]의 것이고, 이산위상과 밀착위상은 [[topology-examples]]의 것이며, 부분공간 위상 $\mathcal{T}|_Y$는 [[subspace-topology]]의 것이다. 연속 경로와 그 시작점, 끝점, 상, 상수 연속 경로, 거꾸로 가는 연속 경로 $\gamma^-$, 이은 연속 경로 $\gamma \ast \delta$, 부분 연속 경로는 [[continuous-path|연속 경로]]의 것이고, 경로연결 공간과 경로연결 부분집합은 [[path-connected-space|경로연결 공간]]의 것이다. 연결 부분집합은 [[connected-space|연결공간]]의 것이고, 연결 성분은 [[connected-component|연결 성분]]의 것이며, 완전 비연결은 [[totally-disconnected-space|완전 비연결 공간]]의 것이다. 연속과 위상동형사상은 [[continuous-map|위상공간 사이의 연속함수]]와 [[homeomorphism|위상동형사상]]의 것이다. 조건으로 정한 부분집합과 식으로 정한 집합족은 [[family-of-sets]]의 것이고, 동치관계, 동치류 $[x]$, 분할은 [[equivalence-relation]], [[equivalence-class]], [[partition]]의 것이다. 아래에서 $(X, \mathcal{T})$는 위상공간이다.

**경로 성분.** $x$가 $X$의 점일 때, 조건으로 정한 $X$의 부분집합
$$
\begin{aligned} & \{y \in X : x \text{에서 } y \text{로 가는} \\ & \quad X \text{의 연속 경로가 있다}\} \end{aligned}
$$
를 **$x$를 포함하는 경로 성분**(path component containing $x$)이라 한다. $X$의 부분집합 $P$가 $X$의 **경로 성분**(path component)인 것은 정확히 $P$가 $x$를 포함하는 경로 성분인 점 $x \in X$가 있을 때이다. 점 $x$마다 $x$를 포함하는 경로 성분이 하나로 정해지므로, **$X$의 경로 성분 전체의 집합**은 $x \in X$마다 그 경로 성분을 둔 식으로 정한 $X$의 집합족이다. 공간을 밝혀야 할 때는 "$X$에서 $x$를 포함하는 경로 성분"이라 쓴다.

다음이 성립한다.

1. (동치관계) $X$ 위의 관계
   $$
   \begin{aligned} & R = \{(x, y) \in X \times X : \\ & \quad x \text{에서 } y \text{로 가는} \\ & \quad X \text{의 연속 경로가 있다}\} \end{aligned}
   $$
   는 동치관계이고, $x \in X$의 $R$에 대한 동치류 $[x]$는 $x$를 포함하는 경로 성분이다.
2. (같은 경로 성분에 드는 두 점) $x$, $y$가 $X$의 점이고 $P$, $Q$가 각각 $x$, $y$를 포함하는 경로 성분이면 다음 넷은 서로 같은 말이다.
   - (a) $y \in P$이다.
   - (b) $P = Q$이다.
   - (c) $x$에서 $y$로 가는 $X$의 연속 경로가 있다.
   - (d) $x$와 $y$를 둘 다 원소로 갖는 $X$의 경로연결 부분집합이 있다.
3. (분할) $X$의 경로 성분 전체의 집합은 $X$의 분할이다. 곧 경로 성분은 공집합이 아니고, $X$의 모든 점은 어떤 경로 성분에 속하며, 서로 다른 두 경로 성분은 만나지 않는다. 따라서 점 $x \in X$를 원소로 갖는 경로 성분은 $x$를 포함하는 경로 성분 하나뿐이다. $X = \emptyset$이면 경로 성분 전체의 집합은 $\emptyset$이다.
4. (경로연결이다) $x \in X$이고 $P$가 $x$를 포함하는 경로 성분이면, $x \in P$이고 $P$는 $X$의 경로연결 부분집합이다. 또 $\gamma$가 $x$에서 출발하는 $X$의 연속 경로, 곧 $\gamma(0) = x$인 연속 경로이면 $\gamma$의 상은 $P$의 부분집합이다.
5. (가장 큰 경로연결 부분집합) $x \in X$이고 $P$가 $x$를 포함하는 경로 성분이면, $x$를 원소로 갖는 $X$의 경로연결 부분집합 $A$는 모두 $A \subseteq P$를 만족한다. 또 $P$가 $X$의 경로 성분이고 $A$가 $X$의 경로연결 부분집합이며 $A \cap P \ne \emptyset$이면 $A \subseteq P$이다.
6. (극대 경로연결 부분집합) $P \subseteq X$가 $X$의 경로 성분인 것은 정확히 다음 세 조건이 모두 성립할 때이다.
   - (i) $P \ne \emptyset$이다.
   - (ii) $P$는 $X$의 경로연결 부분집합이다.
   - (iii) $B$가 $X$의 경로연결 부분집합이고 $P \subseteq B$이면 $B = P$이다.
7. (경로연결 공간) $X$가 경로연결 공간인 것은 정확히 $X = \emptyset$이거나 $X$ 자신이 $X$의 경로 성분일 때이다. $X \ne \emptyset$이면 이것은 $X$의 경로 성분 전체의 집합이 $\{X\}$라는 것과 같다.
8. (부분공간의 경로 성분) $Y \subseteq X$에 부분공간 위상 $\mathcal{T}|_Y$를 주고 $y \in Y$라 하자. 위상공간 $(Y, \mathcal{T}|_Y)$에서 $y$를 포함하는 경로 성분을 "**$Y$에서 $y$를 포함하는 경로 성분**"이라 한다. 그것은 $y$에서 $z$로 가는 $X$의 연속 경로 가운데 상이 $Y$의 부분집합인 것이 있는 점 $z \in Y$ 전체의 집합이고, $X$에서 $y$를 포함하는 경로 성분에 포함된다.
9. (연결 성분 안에 든다) $x \in X$이면 $x$를 포함하는 경로 성분은 $x$를 포함하는 연결 성분에 포함된다. 따라서 $C$가 $X$의 연결 성분이면
   $$
   \begin{aligned} & C = \bigcup \{P \in \mathscr{P}(X) : P \text{는 } X \text{의} \\ & \quad \text{경로 성분이고 } P \subseteq C\} \end{aligned}
   $$
   이다. 곧 연결 성분은 그 안에 든 경로 성분들의 합집합이다.
10. (연속함수) $(Y, \mathcal{T}_Y)$가 위상공간이고 $f : X \to Y$가 연속이며, $x \in X$이고 $P$가 $x$를 포함하는 $X$의 경로 성분이라 하자. 그러면 $f(P)$는 $f(x)$를 포함하는 $Y$의 경로 성분에 포함된다. $f$가 위상동형사상이면 $f(P)$는 $f(x)$를 포함하는 $Y$의 경로 성분이다.
11. (예)
    - (i) $\mathcal{T}$가 이산위상이면 모든 $x \in X$에서 $x$를 포함하는 경로 성분은 $\{x\}$이다. $X \ne \emptyset$이고 $\mathcal{T}$가 밀착위상이면 모든 $x \in X$에서 $x$를 포함하는 경로 성분은 $X$이다.
    - (ii) $X$가 완전 비연결이면 모든 $x \in X$에서 $x$를 포함하는 경로 성분은 $\{x\}$이다. 특히 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$와 $\mathbb{R} - \mathbb{Q}$, 그리고 아래끝 위상의 $\mathbb{R}_l$이 그렇다.
    - (iii) $S$가 $\mathbb{R}$의 부분집합이고 보통 위상의 부분공간 위상을 주면, 모든 $x \in S$에서 $S$에서 $x$를 포함하는 경로 성분은 $S$에서 $x$를 포함하는 연결 성분과 같다. 예컨대 모든 실수 $p$에 대하여 $\mathbb{R} - \{p\}$의 경로 성분은 정확히 $\{x \in \mathbb{R} : x < p\}$와 $\{x \in \mathbb{R} : p < x\}$ 둘이다.
:::

:::english
Topological spaces and open sets are as in the entry on topological spaces, the discrete and indiscrete topologies are as in the entry on examples of topologies, and the subspace topology $\mathcal{T}|_Y$ is as in the entry on the subspace topology. Paths with their initial points, terminal points and images, constant paths, the reverse path $\gamma^-$, the concatenated path $\gamma \ast \delta$ and subpaths are as in the entry on paths, and path-connected spaces and path-connected subsets are as in the entry on path-connected spaces. Connected subsets are as in the entry on connected spaces, connected components are as in the entry on connected components, and total disconnectedness is as in the entry on totally disconnected spaces. Continuity and homeomorphisms are as in the entries on continuous maps between topological spaces and on homeomorphisms. Subsets defined by a condition and families defined by a formula are as in the entry on families of sets, and equivalence relations, equivalence classes $[x]$ and partitions are as in the corresponding entries. Below, $(X, \mathcal{T})$ is a topological space.

**Path components.** For a point $x$ of $X$, the subset of $X$ defined by the condition
$$
\begin{aligned} & \{y \in X : \text{there is a path in } X \\ & \quad \text{from } x \text{ to } y\} \end{aligned}
$$
is called the **path component containing $x$**. A subset $P$ of $X$ is a **path component** of $X$ exactly when there is a point $x \in X$ such that $P$ is the path component containing $x$. Since each point $x$ determines the path component containing it, **the set of all path components of $X$** is the family of subsets of $X$ defined by the formula assigning to each $x \in X$ its path component. When the space must be specified, we write "the path component of $X$ containing $x$".

The following hold.

1. (Equivalence relation) The relation
   $$
   \begin{aligned} & R = \{(x, y) \in X \times X : \\ & \quad \text{there is a path in } X \\ & \quad \text{from } x \text{ to } y\} \end{aligned}
   $$
   on $X$ is an equivalence relation, and the equivalence class $[x]$ of $x \in X$ under $R$ is the path component containing $x$.
2. (Two points in the same path component) If $x$, $y$ are points of $X$ and $P$, $Q$ are the path components containing $x$, $y$ respectively, then the following four are equivalent.
   - (a) $y \in P$.
   - (b) $P = Q$.
   - (c) There is a path in $X$ from $x$ to $y$.
   - (d) There is a path-connected subset of $X$ having both $x$ and $y$ as elements.
3. (Partition) The set of all path components of $X$ is a partition of $X$. That is, path components are nonempty, every point of $X$ belongs to some path component, and two distinct path components do not meet. Hence the only path component having a point $x \in X$ as an element is the path component containing $x$. If $X = \emptyset$, the set of all path components is $\emptyset$.
4. (Path-connected) If $x \in X$ and $P$ is the path component containing $x$, then $x \in P$ and $P$ is a path-connected subset of $X$. Moreover, if $\gamma$ is a path in $X$ starting at $x$, that is, a path with $\gamma(0) = x$, then the image of $\gamma$ is a subset of $P$.
5. (The largest path-connected subset) If $x \in X$ and $P$ is the path component containing $x$, then every path-connected subset $A$ of $X$ having $x$ as an element satisfies $A \subseteq P$. Moreover, if $P$ is a path component of $X$, $A$ is a path-connected subset of $X$ and $A \cap P \ne \emptyset$, then $A \subseteq P$.
6. (Maximal path-connected subsets) A subset $P \subseteq X$ is a path component of $X$ exactly when all three of the following hold.
   - (i) $P \ne \emptyset$.
   - (ii) $P$ is a path-connected subset of $X$.
   - (iii) If $B$ is a path-connected subset of $X$ and $P \subseteq B$, then $B = P$.
7. (Path-connected spaces) $X$ is a path-connected space exactly when $X = \emptyset$ or $X$ itself is a path component of $X$. If $X \ne \emptyset$, this is the same as saying that the set of all path components of $X$ is $\{X\}$.
8. (Path components of a subspace) Give $Y \subseteq X$ the subspace topology $\mathcal{T}|_Y$ and let $y \in Y$. The path component of the topological space $(Y, \mathcal{T}|_Y)$ containing $y$ is called "**the path component of $Y$ containing $y$**". It is the set of all points $z \in Y$ for which some path in $X$ from $y$ to $z$ has image contained in $Y$, and it is contained in the path component of $X$ containing $y$.
9. (Inside a connected component) If $x \in X$, then the path component containing $x$ is contained in the connected component containing $x$. Hence, if $C$ is a connected component of $X$, then
   $$
   \begin{aligned} & C = \bigcup \{P \in \mathscr{P}(X) : P \text{ is a path} \\ & \quad \text{component of } X \text{ and } P \subseteq C\}. \end{aligned}
   $$
   That is, a connected component is the union of the path components contained in it.
10. (Continuous maps) Let $(Y, \mathcal{T}_Y)$ be a topological space, $f : X \to Y$ continuous, $x \in X$, and $P$ the path component of $X$ containing $x$. Then $f(P)$ is contained in the path component of $Y$ containing $f(x)$. If $f$ is a homeomorphism, then $f(P)$ is the path component of $Y$ containing $f(x)$.
11. (Examples)
    - (i) If $\mathcal{T}$ is the discrete topology, then for every $x \in X$ the path component containing $x$ is $\{x\}$. If $X \ne \emptyset$ and $\mathcal{T}$ is the indiscrete topology, then for every $x \in X$ the path component containing $x$ is $X$.
    - (ii) If $X$ is totally disconnected, then for every $x \in X$ the path component containing $x$ is $\{x\}$. In particular this holds for $\mathbb{Q}$ and $\mathbb{R} - \mathbb{Q}$ with the subspace topology of the standard topology, and for $\mathbb{R}_l$ with the lower limit topology.
    - (iii) If $S$ is a subset of $\mathbb{R}$ with the subspace topology of the standard topology, then for every $x \in S$ the path component of $S$ containing $x$ equals the connected component of $S$ containing $x$. For example, for every real number $p$, the path components of $\mathbb{R} - \{p\}$ are exactly the two sets $\{x \in \mathbb{R} : x < p\}$ and $\{x \in \mathbb{R} : p < x\}$.
:::

## 직관

[[connected-component|연결 성분]]이 "점 $x$와 함께 한 덩어리를 이루는 것 전체"라면, 경로 성분은 "점 $x$에서 걸어서 갈 수 있는 곳 전체"입니다. 비유하자면 다리로 이어진 섬들에서, 어느 마을에서 출발해 걸어서 닿을 수 있는 마을 전체가 그 마을의 경로 성분입니다. "출발하는 마을"이 점 $x$에, "걸어서 닿는다"가 $x$에서 그 점으로 가는 연속 경로가 있다는 것에 맞습니다. 정의가 조건으로 정한 집합 하나여서, 점마다 무엇을 고르지 않습니다.

(4)의 둘째 문장이 경로 성분이 경로연결이라는 것의 핵심입니다. $x$에서 $y$로 걷는 길 위의 점 $\gamma(t)$는, 그 길을 $t$까지만 걸으면([[continuous-path|연속 경로]]의 부분 연속 경로) $x$에서 닿는 점이므로 경로 성분에 듭니다. 그래서 경로 성분의 두 점 $y$, $z$는 $x$를 거쳐 경로 성분 안에서 이어집니다. 길이 경로 성분 밖으로 나가지 않는다는 이 사실이 없으면, 두 점을 바깥 공간에서 잇는 길은 있어도 경로 성분 안에서 잇는다는 것은 보이지 못합니다.

(9)는 걸어서 갈 수 있는 곳은 한 덩어리 안에 있다는 것입니다. 경로연결이면 연결이므로 경로 성분은 연결 성분 안에 들고, 연결 성분은 경로 성분들로 나뉩니다. (11)의 (iii)처럼 실수의 부분집합에서는 둘이 같습니다.

## 성질의 증명

:::proof
아래에서 "경로 (8)"처럼 쓴 것은 [[continuous-path]]의 번호이고, "경로연결 (1)"처럼 쓴 것은 [[path-connected-space]]의 번호이며, "성분 (1)"처럼 쓴 것은 [[connected-component]]의 번호이다. $x \in X$를 포함하는 경로 성분을 이 증명에서만 $P_x$로 쓴다.

**(1).** 반사성. $x \in X$이면 경로 (1)에 의해 $x$의 상수 연속 경로는 $x$에서 $x$로 가므로 $(x, x) \in R$이다. 대칭성. $(x, y) \in R$이면 $x$에서 $y$로 가는 연속 경로 $\gamma$가 있고, 경로 (2)에 의해 $\gamma^-$는 $y$에서 $x$로 가므로 $(y, x) \in R$이다. 추이성. $(x, y) \in R$이고 $(y, z) \in R$이면 $x$에서 $y$로 가는 연속 경로 $\gamma$와 $y$에서 $z$로 가는 연속 경로 $\delta$가 있다. $\gamma(1) = y = \delta(0)$이므로 경로 (3)에 의해 $\gamma \ast \delta$는 $x$에서 $z$로 가는 연속 경로이고 $(x, z) \in R$이다. 따라서 $R$은 동치관계이다.

[[equivalence-class]]의 정의에 의해 $[x] = \{y \in X : (y, x) \in R\}$이다. 대칭성에 의해 $(y, x) \in R$인 것은 정확히 $(x, y) \in R$일 때이므로 $[x] = \{y \in X : (x, y) \in R\} = P_x$이다.

**(2).** $P = P_x$, $Q = P_y$이다. (a)와 (c)는 $P_x$의 정의에 의해 같은 말이다. (1)에 의해 $P_x = [x]$, $P_y = [y]$이다. (c)이면 $(x, y) \in R$이고, 대칭성과 추이성에 의해 $z \in X$에 대하여 $(z, x) \in R$인 것과 $(z, y) \in R$인 것이 같은 말이므로 $[x] = [y]$, 곧 (b)이다. (b)이면 (1)의 반사성에 의해 $y \in [y] = [x]$이므로 $(y, x) \in R$이고, 대칭성에 의해 $(x, y) \in R$, 곧 (c)이다.

(c)이면 (d). $\gamma$가 $x$에서 $y$로 가는 연속 경로이면 경로연결 (5)에 의해 그 상은 $X$의 경로연결 부분집합이고, $x = \gamma(0)$과 $y = \gamma(1)$을 원소로 갖는다. (d)이면 (c). $A$가 $x$, $y$를 원소로 갖는 경로연결 부분집합이면, 경로연결 (1)의 첫 문장에 의해 $x$에서 $y$로 가는 $X$의 연속 경로가 있다.

**(3).** 식으로 정한 집합족 $\{P_x : x \in X\}$는 (1)에 의해 $\{[x] : x \in X\}$이고, [[equivalence-classes-form-a-partition|동치류가 이루는 분할]]에 의해 $X$의 분할이다. 따라서 경로 성분은 공집합이 아니고, $X$의 모든 점은 어떤 경로 성분에 속하며, 서로 다른 두 경로 성분은 만나지 않는다. $x$가 경로 성분 $Q$의 원소이면, $Q = P_w$인 $w \in X$가 있고 $x \in P_w$이므로 (2)를 점 $w$, $x$에 쓰면 ((a)이면 (b)) $P_w = P_x$이다. $X = \emptyset$이면 그 정리의 마지막 문장에 의해 경로 성분 전체의 집합은 $\emptyset$이다.

**(4).** 둘째 문장부터 보인다. $\gamma(0) = x$이고 $t \in [0, 1]$이라 하자. 경로 (8)에 의해 $\gamma$의 $0$에서 $t$까지의 부분 연속 경로는 $\gamma(0) = x$에서 $\gamma(t)$로 가는 연속 경로이므로 $\gamma(t) \in P_x$이다. 따라서 $\gamma$의 상은 $P_x$의 부분집합이다.

$x$의 상수 연속 경로(경로 (1))가 $x$에서 $x$로 가므로 $x \in P_x$이다. $y$, $z \in P_x$라 하자. $x$에서 $y$로 가는 연속 경로 $\alpha$와 $x$에서 $z$로 가는 연속 경로 $\beta$가 있고, 둘째 문장에 의해 두 상은 $P_x$의 부분집합이다. 경로 (2)에 의해 $\alpha^-$는 $y$에서 $x$로 가고 그 상은 $\alpha$의 상과 같다. $\alpha^-(1) = x = \beta(0)$이므로 경로 (3)에 의해 $\alpha^- \ast \beta$는 $y$에서 $z$로 가는 연속 경로이고, 그 상은 $\alpha$의 상과 $\beta$의 상의 합집합이므로 $P_x$의 부분집합이다. 경로연결 (1)의 첫 문장에 의해 $P_x$는 $X$의 경로연결 부분집합이다.

**(5).** $A$가 경로연결 부분집합이고 $x \in A$이며 $y \in A$라 하자. 경로연결 (1)의 첫 문장에 의해 $x$에서 $y$로 가는 $X$의 연속 경로가 있으므로 $y \in P_x$이다. 따라서 $A \subseteq P_x$이다. 둘째 문장. $a \in A \cap P$라 하자. 첫 문장에 의해 $A \subseteq P_a$이고, (3)에 의해 $a$를 원소로 갖는 경로 성분은 $P_a$뿐이므로 $P = P_a$이다. 따라서 $A \subseteq P$이다.

**(6).** $P = P_x$라 하자. (4)에 의해 $x \in P$이므로 (i)이고, (ii)도 (4)이다. $B$가 경로연결 부분집합이고 $P \subseteq B$이면 $x \in B$이므로 (5)에 의해 $B \subseteq P_x = P$이고 $B = P$이다. 거꾸로 $P$가 (i)–(iii)을 만족한다고 하자. (i)에 의해 $x \in P$인 $x$가 있다. (ii)와 (5)에 의해 $P \subseteq P_x$이고, (4)에 의해 $P_x$는 경로연결 부분집합이므로 (iii)에 의해 $P_x = P$이다. 따라서 $P$는 $X$의 경로 성분이다.

**(7).** $X = \emptyset$이면 경로연결 공간의 정의에 의해 $X$는 경로연결 공간이다. $X \ne \emptyset$이고 $X$가 경로연결 공간이라 하자. 점 $x \in X$를 하나 잡으면, 경로연결 (1)의 셋째 문장에 의해 $X$는 $X$의 경로연결 부분집합이므로 (5)에 의해 $X \subseteq P_x \subseteq X$, 곧 $X = P_x$이다. 거꾸로 $X = P_x$이면 (4)에 의해 $X$는 $X$의 경로연결 부분집합이고, 경로연결 (1)의 셋째 문장에 의해 $X$는 경로연결 공간이다. 마지막 문장. $X = P_x$이면 모든 $y \in X$에서 $y \in P_x$이므로 (2)에 의해 $P_y = P_x = X$이고, 경로 성분 전체의 집합은 $\{X\}$이다. 거꾸로 그 집합이 $\{X\}$이면 $X$는 경로 성분이다.

**(8).** $(Y, \mathcal{T}|_Y)$에서 $y$를 포함하는 경로 성분은 정의에 의해 $y$에서 $z$로 가는 $Y$의 연속 경로가 있는 점 $z \in Y$ 전체의 집합이다. 경로 (5)에 의해 $Y$의 연속 경로는 정확히 상이 $Y$의 부분집합인 $X$의 연속 경로이고 시작점과 끝점이 같으므로, 이 집합은 진술의 집합과 같다. 그런 $z$에는 $y$에서 $z$로 가는 $X$의 연속 경로가 있으므로 $z \in P_y$이다.

**(9).** $P_x$는 (4)에 의해 경로연결 부분집합이므로 경로연결 (3)에 의해 $X$의 연결 부분집합이고 $x \in P_x$이다. 성분 (1)에 의해 $P_x$는 $x$를 포함하는 연결 성분에 포함된다. 둘째 문장. 등식의 오른쪽을 $D$라 하자. $D$의 정의에 쓴 집합족은 원소가 모두 $C$의 부분집합이므로 $D \subseteq C$이다. $y \in C$이면 성분 (4)에 의해 $y$를 원소로 갖는 연결 성분은 $y$를 포함하는 연결 성분뿐이므로 $C$가 $y$를 포함하는 연결 성분이다. 첫 문장에 의해 $P_y \subseteq C$이므로 $P_y$는 $D$의 정의에 쓴 집합족의 원소이고, (4)에 의해 $y \in P_y \subseteq D$이다. 따라서 $C = D$이다.

**(10).** (4)에 의해 $P$는 경로연결 부분집합이므로 [[continuous-image-of-path-connected]]의 (2)에 의해 $f(P)$는 $Y$의 경로연결 부분집합이고, $x \in P$이므로 $f(x) \in f(P)$이다. (5)를 공간 $Y$에 쓰면 $f(P)$는 $f(x)$를 포함하는 $Y$의 경로 성분 $Q$에 포함된다.

$f$가 위상동형사상이라 하자. [[homeomorphism|위상동형사상]]의 정의에 의해 역함수 $g = f^{-1} : Y \to X$가 있고 연속이다. [[inverse-function]]에 의해 $g(f(x)) = x$이므로, 앞 문단을 $g$와 점 $f(x)$에 쓰면 $g(Q)$는 $x$를 포함하는 $X$의 경로 성분 $P$에 포함된다. $y \in Q$이면 $g(y) \in g(Q) \subseteq P$이고 [[inverse-function]]에 의해 $y = f(g(y))$이므로 $y \in f(P)$이다. 따라서 $Q \subseteq f(P)$이고, 앞 문단과 합쳐 $f(P) = Q$이다.

**(11).** (i) 이산위상이면 [[connected-components-examples]]의 (1)에 의해 $x$를 포함하는 연결 성분은 $\{x\}$이고, (9)에 의해 $P_x \subseteq \{x\}$이며, (4)에 의해 $x \in P_x$이므로 $P_x = \{x\}$이다. 밀착위상이면 경로연결 (4)의 (ii)에 의해 $X$는 경로연결 공간이고, $X \ne \emptyset$이므로 (7)에 의해 $X$는 경로 성분이다. (3)에 의해 $x$를 원소로 갖는 경로 성분은 $P_x$뿐이므로 $P_x = X$이다.

(ii) 완전 비연결의 정의에 의해 $x$를 포함하는 연결 성분은 $\{x\}$이므로, (i)과 같이 (9)와 (4)에 의해 $P_x = \{x\}$이다. 세 공간이 완전 비연결이라는 것은 [[totally-disconnected-space]]의 (5)이다.

(iii) $x \in S$이고 $C$가 $S$에서 $x$를 포함하는 연결 성분, $P$가 $S$에서 $x$를 포함하는 경로 성분이라 하자. (9)를 공간 $S$에 쓰면 $P \subseteq C$이다. 성분 (1)에 의해 $x \in C$이고 $C$는 $S$의 연결 부분집합이므로, [[connected-space]]의 (3)에 의해 $\mathbb{R}$의 연결 부분집합이다. [[path-connected-subsets-of-reals]]의 (1)에 의해 $C$는 $\mathbb{R}$의 경로연결 부분집합이고, 경로연결 (1)의 둘째 문장에 의해 $S$의 경로연결 부분집합이다. (5)를 공간 $S$에 쓰면 $C \subseteq P$이다. 따라서 $P = C$이다. 마지막 문장은 이것과 [[connected-components-examples]]의 (3)의 (iii)이다.
:::

## 예시와 반례

:::example[평행한 두 직선]
평면 $\mathbb{R} \times \mathbb{R}$(보통 위상)에서 $L_0 = \mathbb{R} \times \{0\}$, $L_1 = \mathbb{R} \times \{1\}$로 두고 $X = L_0 \cup L_1$에 부분공간 위상을 줍시다. $X$의 경로 성분은 정확히 $L_0$과 $L_1$입니다.

[[path-connected-subsets-of-reals]]의 (2)에 의해 $\mathbb{R}$은 경로연결이고, [[path-connected-space]]의 (4)의 (i)에 의해 $\{0\}$도 경로연결이므로, [[product-of-path-connected-spaces]]의 (3)에 의해 $L_0$은 $\mathbb{R} \times \mathbb{R}$의 경로연결 부분집합이고 [[path-connected-space]]의 (1)의 둘째 문장에 의해 $X$의 경로연결 부분집합입니다. 그래서 실수 $a$마다 (5)에 의해 $L_0$은 $(a, 0)$을 포함하는 경로 성분 $P$에 들어갑니다.

$P$가 $L_1$과 만나지 않는다는 것을 봅니다. $(b, 1) \in P$라면 $(a, 0)$에서 $(b, 1)$로 가는 $X$의 연속 경로 $\gamma$가 있고, [[continuous-path]]의 (5)에 의해 $\gamma$는 $\mathbb{R} \times \mathbb{R}$의 연속 경로입니다. 사영 $\pi_2$는 연속이므로([[maps-into-a-product]]의 (1)의 (i)) [[continuous-path]]의 (4)에 의해 $\pi_2 \circ \gamma$는 $0$에서 $1$로 가는 $\mathbb{R}$의 연속 경로이고, [[path-connected-subsets-of-reals]]의 (4)에 의해 $\pi_2(\gamma(t)) = \tfrac{1}{2}$인 $t$가 있습니다. 그런데 $\gamma(t) \in X$의 둘째 좌표는 $0$이거나 $1$이므로 모순입니다. 따라서 $P \subseteq X - L_1 = L_0$이고 $P = L_0$입니다. 같은 논법으로 $(b, 1)$을 포함하는 경로 성분은 $L_1$입니다.
:::

:::counterexample[열린집합이 아닌 경로 성분]
경로 성분은 늘 열린집합일 것 같지만 그렇지 않을 수 있습니다. 보통 위상의 부분공간 위상을 준 $\mathbb{Q}$에서 (11)의 (ii)에 의해 $0$을 포함하는 경로 성분은 $\{0\}$입니다. [[metric-subspace-topology]]의 (4)의 (ii)에 의해 $\{0\}$은 $\mathbb{Q}$에서 열려 있지 않습니다.
:::

## 확인 질문

:::check[보통 위상의 부분공간 위상을 준 $\mathbb{R} - \mathbb{Z}$에서 $\tfrac{5}{2}$를 포함하는 경로 성분은 무엇인가?]
열린구간 $(2, 3)$입니다. $(2, 3)$의 점 $y$가 정수 $m$이라면, $m \le y < m + 1$이고 $2 < y < 3$이므로 [[archimedean-property]]의 (4)의 "정확히 하나"에 의해 $m + 1 = 3$, 곧 $y = 2$가 되어 $2 < y$에 어긋납니다. 그래서 $(2, 3) \subseteq \mathbb{R} - \mathbb{Z}$이고, $(2, 3)$은 구간이므로 [[path-connected-subsets-of-reals]]의 (2)와 [[path-connected-space]]의 (1)의 둘째 문장에 의해 $\mathbb{R} - \mathbb{Z}$의 경로연결 부분집합입니다. $\tfrac{5}{2}$를 포함하는 경로 성분을 $P$라 하면, $\tfrac{5}{2} \in (2, 3)$이므로 (5)에 의해 $(2, 3) \subseteq P$입니다. 거꾸로 $P$는 (4)에 의해 경로연결이고 $\mathbb{R}$의 경로연결 부분집합이므로 [[path-connected-subsets-of-reals]]의 (1)에 의해 사이의 점을 모두 갖습니다. $y \in P$이고 $3 \le y$라면 $y \ne 3$($3$은 정수)이므로 $\tfrac{5}{2} < 3 < y$이고 $3 \in P \subseteq \mathbb{R} - \mathbb{Z}$가 되어 모순입니다. $y \le 2$인 경우도 같습니다. 따라서 $P = (2, 3)$입니다.
:::

:::check[두 점 $x$, $y$가 서로 다른 연결 성분에 있으면 같은 경로 성분에 있을 수 있는가?]
있을 수 없습니다. $x$와 $y$가 같은 경로 성분 $P$에 있으면 (4)에 의해 $P$는 경로연결이고, [[path-connected-space]]의 (3)에 의해 $x$와 $y$를 둘 다 원소로 갖는 연결 부분집합입니다. [[connected-component]]의 (3)에 의해 $x$와 $y$는 같은 연결 성분에 있습니다. (9)가 말하듯 연결 성분은 그 안에 든 경로 성분들로 나뉩니다.
:::
