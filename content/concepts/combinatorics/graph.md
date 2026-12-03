---
title: 그래프
title_en: Graph
aliases: [단순 그래프, 꼭짓점, 변, 인접, 이웃, 완전그래프, 변이 없는 그래프, graph, simple graph, vertex, edge, adjacent, neighbour, complete graph, edgeless graph]
kind: definition
field: combinatorics
msc: ["05C99"]
level: undergrad
summary: 그래프는 공집합이 아닌 유한집합 V 와, V 의 원소를 2개 갖는 부분집합들의 집합 E 의 순서쌍 (V, E) 이다. 꼭짓점, 변, 인접, 이웃, 변이 없는 그래프, 완전그래프를 정의하고, 변은 서로 다른 두 꼭짓점으로 정해지며 한 끝을 알면 다른 끝이 하나로 정해진다는 것을 보인다.
requires: [set, subset, empty-set-is-subset, set-operations, power-set, cartesian-product, function, injective-surjective-bijective, finite-set, adding-or-removing-an-element, number-of-elements-is-unique, subset-of-finite-set, number-of-functions, prime-number, well-ordering-principle, even-and-odd]
sources:
  - ref: levin-discrete-mathematics
    loc: "2.1 Problems and Definitions, 소절 What is a Graph?, Definition 2.1.2, source/sec_gt-intro.ptx:473–491 과 앞 문단 459–463; 그래프의 같음 문단 567–570 과 Example 2.1.3 (572–591); 단순 그래프와 다중그래프 문단 1030–1055; 완전그래프와 K_n 문단 1082–1102; 용어집 Graph Theory Definitions 의 Graph(1394–1406), Adjacent(1408–1420), Complete graph(1451–1464); 2.1 Additional Exercises 의 11번, source/exercises/gt-intro.ptx:502–560, 12번, 562–596; 2.6 Relations and Graphs, 소절 Properties of Relations, 618–620 과 Example 2.6.12 (626–667), source/sec_gt-relations.ptx; 1.5 Proofs about Discrete Structures, 소절 Proofs about Graphs, source/sec_logic-structures.ptx:615–617 과 Example 1.5.17 (635–658); 2.2 Trees, source/sec_gt-trees.ptx:223, 450"
    checked: original
    note: "출처의 Definition 2.1.2 는 그래프를 공집합이 아닌 집합 V 와 V 의 원소 2개인 부분집합들의 집합 E 의 순서쌍 G = (V, E) 로 정의하고 V 가 유한하다는 것은 요구하지 않는다. 이 사이트는 V 를 유한집합으로 둔다(이 강의의 그래프는 모두 유한하다). 567–570 은 두 그래프가 같다는 것을 꼭짓점 집합과 변 집합이 각각 같다는 것으로 읽고, Example 2.1.3 은 꼭짓점 집합이 같고 변 집합이 다른 두 그래프가 같지 않음을 보인다. 1030–1055 는 이 정의에서 같은 두 꼭짓점을 잇는 변이 둘일 수 없고 한 꼭짓점을 자기 자신과 잇는 변이 없다는 것(simple)을 설명하고 그런 것을 허락하는 대상을 multigraph 라 부른다. 이 사이트는 다중그래프를 다루지 않는다. 1082–1102 는 모든 두 꼭짓점이 변으로 이어진 그래프를 complete 라 하고 n 개의 꼭짓점 위의 완전그래프를 K_n 으로 쓴다. 출처의 K_n 은 꼭짓점의 이름을 정하지 않은 것이고(839 의 isomorphism class 문단), 이 사이트의 K_n 은 꼭짓점 집합이 {1, …, n} 인 완전그래프 하나이다. 용어집 Adjacent 는 변으로 이어진 두 꼭짓점을 adjacent 라 한다. 이웃의 집합은 출처 Additional Exercises 11번이 N(v) = {u ∈ V : {v, u} ∈ E} 로 정의하고 N 이 neighborhood 를 뜻한다고 힌트에 적는다. 이 사이트는 군의 정규화 부분군 N_G(H) 와 겹치지 않도록 Γ_G(v) 로 쓴다. 출처 462–463 은 변이 없는 그래프가 있는지는 정의를 보고 판단해야 한다고 묻고, 2.2 Trees 의 미리보기 활동(source/sec_gt-trees.ptx:223)과 450 은 변이 없는 그래프를 empty graph 라 부른다. 1039–1042 는 변이 두 꼭짓점을 원소로 갖는 집합이므로 한 꼭짓점을 자기 자신과 잇는 변이 없다고 적는다. (2)의 (i), (ii) — 변으로 이어지는 관계가 대칭적이고 꼭짓점이 자기 자신과 이어지지 않는다는 것 — 는 2.6절 618–620 의 irreflexive 문단과 Example 2.6.12 의 'For any graph, the edge relation is symmetric' 에 있고, (ii)의 대칭성은 2.1절 Additional Exercises 12번의 힌트(그래프에서 a 가 b 와 인접하면 b 가 a 와 인접한다)에도 있다. 1.5절 616 은 그래프를 꼭짓점의 집합과 변의 집합으로 소개하고 변이 꼭짓점의 원소 2개인 부분집합이라고 적는다. 확인 질문 '꼭짓점 집합이 $\\{1, 2, 3, 4\\}$인 완전그래프의 변을 모두 적으면?'의 K_4 는 2.1절의 그림 img-gt-intro-k4(863–873)와 img-gt-intro-k4-in-k6(884–897)의 K_4 와 같은 대상이다. 예시 '삼각형 하나에 꼭짓점 둘을 더한 그래프'에서 꼭짓점 5 를 뺀 그래프는 1.5절 Example 1.5.17 의 그래프(꼭짓점 1, 2, 3 의 삼각형과 1 에만 이어진 4)와 Example 2.1.6 의 G_1 과 같은 모양이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(동형의 성질이 출처에 명제로 없다는 메모를 원본 검색으로 대조). 자기 검토에서 틀린 부정 주장 2건과 경계 경우에서 틀리거나 모호한 설명 문장 6건을 고쳤다."
added: 2026-12-02
---

:::statement
집합, 부분집합, 합집합과 차집합, 멱집합 $\mathscr{P}(V)$, 순서쌍과 그 같음, 함수와 전단사는 [[set]], [[subset]], [[set-operations|집합 연산]], [[power-set|멱집합]], [[cartesian-product|곱집합]], [[function]], [[injective-surjective-bijective|단사, 전사, 전단사]]의 것이다. 유한집합, "원소를 $n$개 갖는다", $\{1, \dots, n\}$은 [[finite-set]]의 것이고 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**그래프.** 순서쌍 $G = (V, E)$가 **그래프**(graph)인 것은 정확히 다음 세 조건이 성립할 때이다.

- (i) $V$는 공집합이 아닌 유한집합이다.
- (ii) $E \subseteq \mathscr{P}(V)$이다. 곧 $E$의 원소는 모두 $V$의 부분집합이다.
- (iii) $E$의 모든 원소는 원소를 $2$개 갖는다.

이때 $V$의 원소를 $G$의 **꼭짓점**(vertex), $E$의 원소를 $G$의 **변**(edge)이라 하고, $V$를 $G$의 **꼭짓점 집합**, $E$를 $G$의 **변 집합**이라 한다. $E = \emptyset$이어도 된다. 두 그래프 $(V, E)$와 $(V', E')$이 같은 것은 순서쌍의 같음에 의해 정확히 $V = V'$이고 $E = E'$일 때이다.

**인접과 이웃.** $G = (V, E)$가 그래프이고 $u, v \in V$일 때, $u$와 $v$가 $G$에서 **인접한다**(adjacent)는 것은 정확히 $\{u, v\} \in E$일 때이고, 이때 변 $\{u, v\}$가 $u$와 $v$를 **잇는다**고 한다. $v \in V$, $e \in E$이고 $v \in e$일 때 $e$를 $v$에 **붙은 변**(edge incident to $v$)이라 한다. $v \in V$에 대하여
$$
\Gamma_G(v) = \{u \in V : \{u, v\} \in E\}
$$
를 $v$의 $G$에서의 **이웃 집합**이라 하고, 그 원소를 $v$의 **이웃**(neighbour)이라 한다.

**변이 없는 그래프와 완전그래프.** $V$가 공집합이 아닌 유한집합일 때, 그래프 $(V, \emptyset)$을 $V$ 위의 **변이 없는 그래프**(edgeless graph)라 하고, 그래프
$$
\begin{aligned}
\Bigl(V,\ \bigl\{e \in \mathscr{P}(V) :{} & e\text{는 원소를} \\
& 2\text{개 갖는다}\bigr\}\Bigr)
\end{aligned}
$$
를 $V$ 위의 **완전그래프**(complete graph)라 한다(둘이 그래프라는 것은 아래 (4)). 자연수 $n$에 대하여 $\{1, \dots, n\}$ 위의 완전그래프를 $K_n$으로 쓴다.

다음이 성립한다.

1. (원소를 $2$개 갖는 집합) $u$, $v$, $w$는 대상이다.
   - (i) $\{u, v\}$가 원소를 $2$개 갖는 것은 정확히 $u \ne v$일 때이다. $u = v$이면 $\{u, v\} = \{u\}$는 원소를 $1$개 갖는다.
   - (ii) 집합 $e$가 원소를 $2$개 갖고 $u \in e$이면 $e - \{u\}$는 원소를 $1$개 갖는다. 그 하나뿐인 원소를 $w$라 하면 $e - \{u\} = \{w\}$, $w \ne u$이고 $e = \{u, w\}$이다. 또 원소를 $2$개 갖는 집합은 공집합이 아니므로, 서로 다른 두 대상 $u$, $w$에 대하여 $\{u, w\}$로 쓸 수 있다.
   - (iii) $u \ne v$, $u \ne w$이고 $\{u, v\} = \{u, w\}$이면 $v = w$이다.
2. (변과 이웃) $G = (V, E)$가 그래프이고 $u, v \in V$라 하자.
   - (i) $\{u, v\} \in E$이면 $u \ne v$이다. 따라서 $v \notin \Gamma_G(v)$이다.
   - (ii) $u \in \Gamma_G(v)$인 것은 정확히 $v \in \Gamma_G(u)$일 때이다.
   - (iii) $e$가 $v$에 붙은 변이면 $e - \{v\}$는 원소를 $1$개 갖고, 그 하나뿐인 원소 $w$는 $v$의 이웃이며 $e = \{v, w\}$이다. 거꾸로 $w \in \Gamma_G(v)$이면 $\{v, w\}$는 $v$에 붙은 변이다.
   - (iv) $E$와 $\Gamma_G(v)$는 유한집합이다. $\Gamma_G(v) \subseteq V - \{v\}$이고, $V - \{v\}$는 원소를 $|V| - 1$개 가지며 $|\Gamma_G(v)| \le |V| - 1$이다.
3. (꼭짓점이 하나인 그래프) $a$가 대상이고 $(\{a\}, E)$가 그래프이면 $E = \emptyset$이다. 따라서 꼭짓점 집합이 $\{a\}$인 그래프는 $(\{a\}, \emptyset)$ 하나뿐이고, 이것은 $\{a\}$ 위의 변이 없는 그래프이면서 $\{a\}$ 위의 완전그래프이다. 특히 $K_1 = (\{1\}, \emptyset)$이다.
4. (변이 없는 그래프와 완전그래프) $V$가 공집합이 아닌 유한집합이라 하자.
   - (i) $V$ 위의 변이 없는 그래프와 $V$ 위의 완전그래프는 그래프이다. 변이 없는 그래프에서는 모든 $v \in V$에서 $\Gamma_G(v) = \emptyset$이다.
   - (ii) $(V, E)$가 그래프이면 $E \subseteq \{e \in \mathscr{P}(V) : e\text{는 원소를 } 2\text{개 갖는다}\}$이다.
   - (iii) 그래프 $G = (V, E)$가 $V$ 위의 완전그래프인 것은 정확히 $V$의 서로 다른 두 꼭짓점이 모두 $G$에서 인접할 때이고, 또 정확히 모든 $v \in V$에서 $\Gamma_G(v) = V - \{v\}$일 때이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술의 $\le$의 정의를, 구체적인 정수 사이의 "같지 않다"($1 \ne 2$)는 [[well-ordering-principle]]에서 계산으로 받아들인 것을, 정수끼리의 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Sets, subsets, unions and differences, the power set $\mathscr{P}(V)$, ordered pairs and their equality, functions and bijections are as in the entries on sets, subsets, set operations, power sets, Cartesian products, functions and injections, surjections and bijections. Finite sets, "has $n$ elements" and $\{1, \dots, n\}$ are as in the entry on finite sets, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

**Graphs.** An ordered pair $G = (V, E)$ is a **graph** exactly when the following three conditions hold.

- (i) $V$ is a nonempty finite set.
- (ii) $E \subseteq \mathscr{P}(V)$; that is, every element of $E$ is a subset of $V$.
- (iii) Every element of $E$ has $2$ elements.

The elements of $V$ are then called the **vertices** of $G$ and the elements of $E$ the **edges** of $G$; $V$ is the **vertex set** and $E$ the **edge set** of $G$. $E = \emptyset$ is allowed. By the equality of ordered pairs, two graphs $(V, E)$ and $(V', E')$ are equal exactly when $V = V'$ and $E = E'$.

**Adjacency and neighbours.** Let $G = (V, E)$ be a graph and $u, v \in V$. The vertices $u$ and $v$ are **adjacent** in $G$ exactly when $\{u, v\} \in E$, and then the edge $\{u, v\}$ is said to **join** $u$ and $v$. If $v \in V$, $e \in E$ and $v \in e$, then $e$ is called an **edge incident to** $v$. For $v \in V$ the set
$$
\Gamma_G(v) = \{u \in V : \{u, v\} \in E\}
$$
is called the **neighbourhood** of $v$ in $G$, and its elements are called the **neighbours** of $v$.

**Edgeless and complete graphs.** For a nonempty finite set $V$, the graph $(V, \emptyset)$ is called the **edgeless graph** on $V$, and the graph
$$
\begin{aligned}
\Bigl(V,\ \bigl\{e \in \mathscr{P}(V) :{} & e\text{ has} \\
& 2\text{ elements}\bigr\}\Bigr)
\end{aligned}
$$
is called the **complete graph** on $V$ (that both are graphs is (4) below). For a natural number $n$, the complete graph on $\{1, \dots, n\}$ is written $K_n$.

The following hold.

1. (Sets with $2$ elements) Let $u$, $v$, $w$ be objects.
   - (i) $\{u, v\}$ has $2$ elements exactly when $u \ne v$. If $u = v$, then $\{u, v\} = \{u\}$ has $1$ element.
   - (ii) If a set $e$ has $2$ elements and $u \in e$, then $e - \{u\}$ has $1$ element. If $w$ denotes its only element, then $e - \{u\} = \{w\}$, $w \ne u$ and $e = \{u, w\}$. Moreover, a set with $2$ elements is nonempty, so it can be written as $\{u, w\}$ for two distinct objects $u$ and $w$.
   - (iii) If $u \ne v$, $u \ne w$ and $\{u, v\} = \{u, w\}$, then $v = w$.
2. (Edges and neighbours) Let $G = (V, E)$ be a graph and $u, v \in V$.
   - (i) If $\{u, v\} \in E$, then $u \ne v$. Hence $v \notin \Gamma_G(v)$.
   - (ii) $u \in \Gamma_G(v)$ exactly when $v \in \Gamma_G(u)$.
   - (iii) If $e$ is an edge incident to $v$, then $e - \{v\}$ has $1$ element, its only element $w$ is a neighbour of $v$, and $e = \{v, w\}$. Conversely, if $w \in \Gamma_G(v)$, then $\{v, w\}$ is an edge incident to $v$.
   - (iv) $E$ and $\Gamma_G(v)$ are finite sets. $\Gamma_G(v) \subseteq V - \{v\}$, the set $V - \{v\}$ has $|V| - 1$ elements, and $|\Gamma_G(v)| \le |V| - 1$.
3. (Graphs with one vertex) If $a$ is an object and $(\{a\}, E)$ is a graph, then $E = \emptyset$. Hence $(\{a\}, \emptyset)$ is the only graph with vertex set $\{a\}$, and it is both the edgeless graph and the complete graph on $\{a\}$. In particular $K_1 = (\{1\}, \emptyset)$.
4. (Edgeless and complete graphs) Let $V$ be a nonempty finite set.
   - (i) The edgeless graph on $V$ and the complete graph on $V$ are graphs. In the edgeless graph, $\Gamma_G(v) = \emptyset$ for every $v \in V$.
   - (ii) If $(V, E)$ is a graph, then $E \subseteq \{e \in \mathscr{P}(V) : e\text{ has } 2\text{ elements}\}$.
   - (iii) A graph $G = (V, E)$ is the complete graph on $V$ exactly when any two distinct vertices of $V$ are adjacent in $G$, and also exactly when $\Gamma_G(v) = V - \{v\}$ for every $v \in V$.

In the proofs we use (Z1) of the entry on prime numbers and the definition of $\le$ in the entry on the well-ordering principle for the order of the integers, the concrete inequation $1 \ne 2$ between integers accepted there as a computation, and the accepted fact that differences of integers are integers.
:::

## 직관

그래프는 점 몇 개와, 그 가운데 몇 쌍을 잇는 선으로 이루어진 그림을 집합으로 옮긴 것입니다. 점이 꼭짓점이고, 선 하나는 그 선이 잇는 두 점의 집합 $\{u, v\}$로 기록합니다. 그림을 어떻게 그리든 점들의 이름이 같고 어느 두 점이 이어져 있는지가 같으면 같은 그래프입니다.

비유로 모임에 온 사람들과 그들 사이의 친구 관계를 생각해 봅시다. 사람이 꼭짓점이고, 서로 친구인 두 사람의 집합이 변입니다. 변을 순서쌍이 아니라 집합 $\{u, v\}$로 적으므로 "$u$가 $v$의 친구"와 "$v$가 $u$의 친구"는 같은 변이고, 이것이 (2)의 (ii)입니다. 변은 원소를 $2$개 가져야 하므로 자기 자신과 친구인 사람은 없고((2)의 (i)), $E$는 집합이므로 같은 두 사람 사이의 친구 관계를 두 번 셀 수 없습니다. 비유가 맞지 않는 곳도 있습니다. 실제 모임에는 사람이 한 명도 없을 수 있지만, 이 정의는 꼭짓점이 하나 이상이기를 요구합니다.

변 $e$와 그 한 끝 $v$를 알면 다른 끝은 $e - \{v\}$의 하나뿐인 원소로 정해집니다((2)의 (iii)). 뒤 항목들은 이 사실로 변과 이웃을 짝짓습니다. "그래프"라는 말은 함수의 그래프를 가리킬 때도 쓰이지만 이 강의의 그래프는 위에서 정의한 순서쌍이고, 꼭짓점과 변도 [[dihedral-group-and-polygon|정다각형]]의 꼭짓점·변과는 다른 대상입니다.

## 증명

:::idea
(1)은 원소의 개수의 정의와 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]에서 나온다. (2)–(4)는 그래프의 조건 (ii), (iii)에 (1)을 쓴 것이다.
:::

:::hint
$\{u\}$는 원소를 $1$개 갖고, $v \notin \{u\}$이면 원소 하나를 더해 $\{u\} \cup \{v\}$가 원소를 $2$개 갖습니다.
:::

:::hint
(4)의 (iii)에서 "서로 다른 두 꼭짓점이 모두 인접하면 완전그래프"는, 완전그래프의 변 $\{u, w\}$($u \ne w$)가 가정에 의해 $E$에 속한다는 것과 (ii)를 합치면 됩니다.
:::

:::proof
**(1)의 증명.** (i) 먼저 $\{u\}$는 원소를 $1$개 갖는다. [[finite-set]]의 (F1)에 의해 $\{1, \dots, 1\} = \{1, \dots, 0\} \cup \{1\} = \emptyset \cup \{1\} = \{1\}$이고, $\{(1, u)\}$는 $\{1\}$에서 $\{u\}$로의 함수이며 정의역의 원소가 하나뿐이므로 단사이고 $\{u\}$의 유일한 원소 $u$를 값으로 가지므로 전사이다.

$u \ne v$라 하자. 그러면 $v \notin \{u\}$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (a)에 의해 $\{u\} \cup \{v\} = \{u, v\}$는 원소를 $2$개 갖는다. 거꾸로 $u = v$라 하자. 그러면 $\{u, v\}$와 $\{u\}$는 같은 원소를 가지므로 같은 집합이고, 위에서 본 것처럼 원소를 $1$개 갖는다. 이 집합이 원소를 $2$개도 가진다면 [[number-of-elements-is-unique]]의 1에 의해 $1 = 2$이어야 하는데 $1 \ne 2$이다. 따라서 $\{u, v\}$는 원소를 $2$개 갖지 않는다. 두 경우를 합치면 $\{u, v\}$가 원소를 $2$개 갖는 것은 정확히 $u \ne v$일 때이다.

(ii) $e$는 원소를 $1 + 1$개 갖고 $u \in e$이므로, 원소 하나를 더하거나 빼기의 (b)에 의해 $e - \{u\}$는 원소를 $1$개 갖는다. 곧 전단사 $g : \{1\} \to e - \{u\}$가 있다. $w = g(1)$로 두면 $g$가 전사이므로 $e - \{u\}$의 모든 원소는 $g(1) = w$이고, $w \in e - \{u\}$이므로 $e - \{u\} = \{w\}$이다. 그러므로 $e - \{u\}$의 원소는 $w$ 하나뿐이다. $w \in e$이고 $w \notin \{u\}$이므로 $w \ne u$이다. 또 $e$의 원소 $x$는 $x = u$이거나 $x \in e - \{u\} = \{w\}$이므로 $x \in \{u, w\}$이고, 거꾸로 $u \in e$, $w \in e$이므로 $e = \{u, w\}$이다.

원소를 $2$개 갖는 집합 $e$에는 전단사 $h : \{1, 2\} \to e$가 있고((F1)에 의해 $1 \in \{1, 2\}$), $h(1) \in e$이므로 $e \ne \emptyset$이다. $u = h(1)$로 두고 위의 것을 쓰면 $e = \{u, w\}$, $w \ne u$이다.

(iii) $v \in \{u, v\} = \{u, w\}$이므로 $v = u$이거나 $v = w$이다. $v \ne u$이므로 $v = w$이다.

**(2)의 증명.** (i) $\{u, v\} \in E$이면 그래프의 조건 (iii)에 의해 $\{u, v\}$는 원소를 $2$개 가지므로, (1)의 (i)에 의해 $u \ne v$이다. 만약 $v \in \Gamma_G(v)$이면 $\{v, v\} \in E$이므로 방금 것에 의해 $v \ne v$가 되어 모순이다.

(ii) $\{u, v\}$와 $\{v, u\}$는 같은 원소를 가지므로 같은 집합이다. 따라서 $\{u, v\} \in E$인 것은 정확히 $\{v, u\} \in E$일 때이고, $\Gamma_G$의 정의에 의해 이것이 (ii)이다.

(iii) $e \in E$이고 $v \in e$라 하자. 조건 (iii)에 의해 $e$는 원소를 $2$개 가지므로, (1)의 (ii)에 의해 $e - \{v\}$는 원소를 $1$개 갖고 그 원소 $w$는 $w \ne v$, $e = \{v, w\}$를 만족한다. 조건 (ii)에 의해 $e \subseteq V$이므로 $w \in V$이고, $\{w, v\} = e \in E$이므로 $w \in \Gamma_G(v)$이다. 거꾸로 $w \in \Gamma_G(v)$이면 $\{v, w\} = \{w, v\} \in E$이고 $v \in \{v, w\}$이다.

(iv) [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (ii)에 의해 $\mathscr{P}(V)$는 유한집합이고, 조건 (ii)에 의해 $E \subseteq \mathscr{P}(V)$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $E$는 유한집합이다. $\Gamma_G(v) \subseteq V$이므로 같은 이유로 $\Gamma_G(v)$도 유한집합이다. $u \in \Gamma_G(v)$이면 (i)에 의해 $u \ne v$이므로 $u \in V - \{v\}$이다.

$n = |V|$로 두자. $V \ne \emptyset$이므로 (F2)에 의해 $n \ne 0$이고, $n \ge 0$이므로 $\ge$의 정의에 의해 $n > 0$, (Z1)에 의해 $n \ge 1$이다. $n - 1$은 $0$ 이상인 정수이고 $V$는 원소를 $(n - 1) + 1$개 가지며 $v \in V$이므로, 원소 하나를 더하거나 빼기의 (b)에 의해 $V - \{v\}$는 원소를 $n - 1$개 갖는다. 유한집합의 부분집합의 1에 의해 $|\Gamma_G(v)| \le n - 1$이다.

**(3)의 증명.** $e \in E$가 있다고 하자. 조건 (iii)과 (1)의 (ii)에 의해 서로 다른 대상 $u$, $w$로 $e = \{u, w\}$이고, 조건 (ii)에 의해 $u, w \in \{a\}$이므로 $u = a = w$가 되어 모순이다. 따라서 $E = \emptyset$이다. 같은 논법으로 $\{a\}$의 부분집합 가운데 원소를 $2$개 갖는 것은 없으므로 $\{a\}$ 위의 완전그래프의 변 집합도 공집합이다. $(\{a\}, \emptyset)$이 그래프라는 것은 (4)의 (i)이다. $K_1$은 $\{1, \dots, 1\} = \{1\}$ 위의 완전그래프이다.

**(4)의 증명.** (i) 두 순서쌍의 첫째 성분 $V$는 조건 (i)을 만족한다. $\emptyset \subseteq \mathscr{P}(V)$이고([[empty-set-is-subset|공집합은 모든 집합의 부분집합]]) $\emptyset$에는 원소가 없으므로 조건 (iii)은 저절로 성립한다. $C = \{e \in \mathscr{P}(V) : e\text{는 원소를 } 2\text{개 갖는다}\}$로 두면 $C \subseteq \mathscr{P}(V)$이고 $C$의 원소는 정의에 의해 원소를 $2$개 갖는다. 변이 없는 그래프에서는 $\{u, v\} \in \emptyset$인 $u$가 없으므로 $\Gamma_G(v) = \emptyset$이다.

(ii) $e \in E$이면 조건 (ii)에 의해 $e \in \mathscr{P}(V)$이고 조건 (iii)에 의해 $e$는 원소를 $2$개 가지므로 $e \in C$이다.

(iii) $G$가 완전그래프이면, $u, v \in V$이고 $u \ne v$일 때 $\{u, v\} \subseteq V$이고 (1)의 (i)에 의해 원소를 $2$개 가지므로 $\{u, v\} \in C = E$이다. 거꾸로 $V$의 서로 다른 두 꼭짓점이 모두 인접한다고 하자. (ii)에 의해 $E \subseteq C$이다. $e \in C$이면 (1)의 (ii)에 의해 서로 다른 $u$, $w$로 $e = \{u, w\}$이고 $e \subseteq V$이므로 $u, w \in V$이며, 가정에 의해 $e \in E$이다. 따라서 $E = C$이다. 마지막으로, (2)의 (iv)에 의해 늘 $\Gamma_G(v) \subseteq V - \{v\}$이므로 "모든 $v$에서 $\Gamma_G(v) = V - \{v\}$"는 모든 $v$에서 $V - \{v\} \subseteq \Gamma_G(v)$라는 것, 곧 $u \in V$, $u \ne v$이면 $\{u, v\} \in E$라는 것이고, 이것은 서로 다른 두 꼭짓점이 모두 인접한다는 것과 같다.
:::

## 예시와 반례

:::example[삼각형 하나에 꼭짓점 둘을 더한 그래프]
$V = \{1, 2, 3, 4, 5\}$, $E = \{\{1, 2\}, \{2, 3\}, \{1, 3\}, \{3, 4\}\}$로 두면 $E$의 네 원소는 모두 $V$의 부분집합이고 (1)의 (i)에 의해 원소를 $2$개 가지므로 $G = (V, E)$는 그래프입니다. 이웃 집합을 정의대로 적으면
$\Gamma_G(1) = \{2, 3\}$, $\Gamma_G(2) = \{1, 3\}$, $\Gamma_G(3) = \{1, 2, 4\}$, $\Gamma_G(4) = \{3\}$, $\Gamma_G(5) = \emptyset$입니다. 예를 들어 $4 \in \Gamma_G(3)$이고 $3 \in \Gamma_G(4)$인 것이 (2)의 (ii)입니다. 꼭짓점 $5$는 어느 변에도 들어 있지 않지만 꼭짓점이고, 이웃이 없을 뿐입니다. 변 $e = \{3, 4\}$와 그 끝 $3$에 대해 $e - \{3\} = \{4\}$이므로 (2)의 (iii)이 말하는 다른 끝은 $4$입니다.
:::

:::counterexample[그래프가 되지 못하는 세 순서쌍]
$(\emptyset, \emptyset)$은 꼭짓점 집합이 공집합이어서 조건 (i)을 어깁니다. $(\{1, 2\}, \{\{1, 3\}\})$은 $\{1, 3\} \not\subseteq \{1, 2\}$여서 조건 (ii)를 어깁니다. $(\{1, 2\}, \{\{1, 1\}, \{1, 2\}\})$은 $\{1, 1\} = \{1\}$이 (1)의 (i)에 의해 원소를 $1$개만 가져서 조건 (iii)을 어깁니다. 마지막 것은 그림으로 그리면 꼭짓점 $1$에서 나와 $1$로 돌아오는 고리가 되는데, 이 사이트의 그래프에는 그런 변이 없습니다.
:::

## 확인 질문

:::check[꼭짓점 집합이 $\{1, 2\}$인 그래프는 몇 개인가?]
$2$개입니다. (4)의 (ii)에 의해 변 집합 $E$는 $\{1, 2\}$의 부분집합 가운데 원소를 $2$개 갖는 것들의 집합의 부분집합입니다. $\{1, 2\}$의 부분집합은 $\emptyset$, $\{1\}$, $\{2\}$, $\{1, 2\}$이고 이 가운데 원소를 $2$개 갖는 것은 (1)의 (i)에 의해 $\{1, 2\}$뿐이므로 $E = \emptyset$이거나 $E = \{\{1, 2\}\}$입니다. 두 순서쌍은 모두 그래프이고(앞의 것은 변이 없는 그래프, 뒤의 것은 완전그래프 $K_2$) 변 집합이 달라서 서로 다릅니다.
:::

:::check[꼭짓점 집합이 $\{1, 2, 3, 4\}$인 완전그래프의 변을 모두 적으면?]
$\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$, $\{3, 4\}$의 여섯 개입니다. (1)의 (ii)에 의해 원소를 $2$개 갖는 부분집합은 서로 다른 두 수 $u$, $w$로 $\{u, w\}$이고, $\{u, w\} = \{w, u\}$이므로 작은 수를 앞에 적어 빠짐없이 늘어놓으면 이 여섯 개입니다. 이 그래프가 $K_4$입니다.
:::
