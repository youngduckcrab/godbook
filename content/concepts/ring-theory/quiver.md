---
title: 퀴버
title_en: Quiver
aliases: [유향 다중그래프, 화살표, 고리, 겹화살표, 반대 퀴버, 부분 퀴버, 연결 퀴버, 단순 퀴버, 이음 그래프, 크로네커 퀴버, 한 줄 퀴버, 부분공간 퀴버, quiver, arrow, loop, opposite quiver, subquiver, connected quiver, underlying graph, Kronecker quiver, subspace quiver]
kind: definition
field: ring-theory
msc: ["16G20"]
level: undergrad
summary: 퀴버는 유한 개의 꼭짓점과 그 사이의 유한 개의 화살표이다. 고리와 겹화살표를 허락한다. 반대 퀴버, 부분 퀴버, 동형을 정의하고, 방향과 고리를 잊은 그래프로 연결 퀴버를 정한다. 퀴버는 연결 성분으로 나뉘고, 그래프의 변마다 방향을 정하면 단순 퀴버가 된다. 두 퀴버가 동형인지는 꼭짓점의 순서쌍마다 화살표의 개수를 세어 안다.
requires: [set, subset, set-operations, function, function-composition, inverse-function, injective-surjective-bijective, bijective-iff-inverse-is-a-function, composition-preserves-injectivity-and-surjectivity, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, number-of-functions, graph, graph-isomorphism, subgraph, walk-and-path-in-a-graph, components-of-a-graph]
sources:
  - ref: krause-quivers-reflection-functors
    loc: "1.1 Quivers, p.2; 1.4, p.3; 1.5, p.3; 4절의 머리말, p.12; 4.1 Finite graphs 와 Remark 4.1.1, p.13"
    checked: original
    note: "출처는 퀴버를 유한 유향 그래프, 곧 유한집합 Q_0, Q_1 과 두 함수 s, t : Q_1 → Q_0 의 네 쌍으로 정의한다. 이 항목은 Q_0 이 공집합이 아니라는 조건을 더했다. 반대 퀴버는 1.5 의 것이다. 1.4 는 고리 하나인 퀴버, 크로네커 퀴버, 부분공간 퀴버를 든다. 4.1 은 두 꼭짓점을 잇는 변의 개수 d_ij 와 고리의 개수 d_ii 를 갖는 유한 그래프를 쓰고, 4절의 머리말은 퀴버에서 화살표의 방향을 잊으면 이런 그래프가 된다고 적고, Remark 4.1.1 은 그것을 퀴버의 underlying graph 라 부른다. 이 항목의 이음 그래프는 고리를 버리고 겹화살표를 변 하나로 센 것이므로, 겹화살표나 고리가 있으면 그것과 다르다."
  - ref: etingof-introduction-to-representation-theory
    loc: "Definition 1.28, p.13; Example 5.9, p.81"
    checked: original
    note: "출처는 퀴버를 유향 그래프로 정의하고 자기 자신으로 가는 화살표와 두 꼭짓점 사이의 여러 화살표를 허락한다. Example 5.9 는 꼭짓점이 셋인 한 줄의 방향을 두 가지로 나누어 든다. 예시 '꼭짓점이 셋인 한 줄 퀴버의 방향'은 같은 줄의 네 방향을 모두 적고 어느 것끼리 동형인지 말한다."
status: reviewed
review_note: "2026-12-30 자기 검토와 지휘자의 확인. 직합의 셋째 관계식과 유한차원 조건, 쌍대의 직합 사상을 보완했다."
updated: 2026-12-30
added: 2026-12-30
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 부분그래프와 $G[S]$는 [[subgraph|부분그래프]]의 것, 그래프의 동형사상은 [[graph-isomorphism|그래프의 동형]]의 것, 연결 그래프와 연결 성분, $\mathcal{C}_G$, $[v]_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**퀴버.** 두 집합 $Q_0$, $Q_1$과 두 함수 $\mathsf{s}, \mathsf{t} : Q_1 \to Q_0$의 묶음 $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$가 **퀴버**(quiver)인 것은 정확히 $Q_0$이 공집합이 아닌 [[finite-set|유한집합]]이고 $Q_1$이 유한집합일 때이다. $Q_1 = \emptyset$이어도 된다. $Q_0$의 원소를 $Q$의 **꼭짓점**(vertex), $Q_1$의 원소를 $Q$의 **화살표**(arrow)라 한다. 두 퀴버가 같다는 것은 네 항이 각각 같다는 뜻이다.

**화살표의 말.** $a \in Q_1$이면 $\mathsf{s}(a)$를 $a$의 **시작점**(source), $\mathsf{t}(a)$를 $a$의 **끝점**(target)이라 하고, 둘을 $a$의 양 끝이라 한다. $\mathsf{s}(a) = i$, $\mathsf{t}(a) = j$인 것을 $a : i \to j$로 쓴다. 이때 $a$는 $i$에서 나가고 $j$로 들어간다고 한다. $\mathsf{s}(a) = \mathsf{t}(a)$인 화살표를 **고리**(loop)라 한다. 서로 다른 두 화살표의 시작점이 같고 끝점도 같을 때 그 둘을 **겹화살표**라 한다.

**방향 바꾸기.** $Q^{\mathrm{op}} = (Q_0, Q_1, \mathsf{t}, \mathsf{s})$를 $Q$의 **반대 퀴버**(opposite quiver)라 한다. 퀴버 $Q' = (Q_0, Q_1, \mathsf{s}', \mathsf{t}')$이 $Q$에서 **화살표의 방향만 바꾼 퀴버**인 것은 정확히 모든 $a \in Q_1$에서 $\{\mathsf{s}'(a), \mathsf{t}'(a)\} = \{\mathsf{s}(a), \mathsf{t}(a)\}$일 때이다.

**부분 퀴버.** 퀴버 $Q' = (Q'_0, Q'_1, \mathsf{s}', \mathsf{t}')$이 $Q$의 **부분 퀴버**(subquiver)인 것은 정확히 $Q'_0 \subseteq Q_0$, $Q'_1 \subseteq Q_1$이고 모든 $a \in Q'_1$에서 $\mathsf{s}'(a) = \mathsf{s}(a)$, $\mathsf{t}'(a) = \mathsf{t}(a)$일 때이다. $S$가 $Q_0$의 공집합이 아닌 부분집합일 때, 꼭짓점 집합이 $S$이고 화살표 집합이 양 끝이 모두 $S$에 속하는 $Q$의 화살표 전체인 부분 퀴버를 $S$가 **유도하는 부분 퀴버**라 하고 $Q[S]$로 쓴다.

**동형.** $Q$, $Q'$이 퀴버일 때, 전단사 $\pi_0 : Q_0 \to Q'_0$과 $\pi_1 : Q_1 \to Q'_1$의 쌍 $\pi = (\pi_0, \pi_1)$이 $Q$에서 $Q'$으로의 **동형사상**인 것은 정확히 모든 $a \in Q_1$에서 $\mathsf{s}'(\pi_1(a)) = \pi_0(\mathsf{s}(a))$이고 $\mathsf{t}'(\pi_1(a)) = \pi_0(\mathsf{t}(a))$일 때이다. 이런 쌍이 있을 때 $Q$와 $Q'$이 **동형**이라 하고 $Q \cong Q'$으로 쓴다.

**이음 그래프와 연결 퀴버.** 꼭짓점 집합이 $Q_0$이고 변 집합이 $\{\{\mathsf{s}(a), \mathsf{t}(a)\} : a \in Q_1,\ \mathsf{s}(a) \ne \mathsf{t}(a)\}$인 그래프를 $Q$의 **이음 그래프**라 하고 $G_Q$로 쓴다. $G_Q$가 연결 그래프일 때 $Q$를 **연결 퀴버**(connected quiver)라 한다.

**단순 퀴버.** $Q$에 고리가 없고, 서로 다른 모든 $a, b \in Q_1$에서 $\{\mathsf{s}(a), \mathsf{t}(a)\} \ne \{\mathsf{s}(b), \mathsf{t}(b)\}$일 때 $Q$를 **단순 퀴버**라 한다. 곧 서로 다른 두 꼭짓점 사이의 화살표가 두 방향을 합쳐 많아야 하나이다. 단순 퀴버 $Q$의 $G_Q$는 $Q$의 **바탕 그래프**(underlying graph)라고도 한다.

다음이 성립한다. $Q$는 퀴버이다.

1. (방향) $Q^{\mathrm{op}}$는 $Q$에서 화살표의 방향만 바꾼 퀴버이고 $(Q^{\mathrm{op}})^{\mathrm{op}} = Q$이다. $Q'$이 $Q$에서 화살표의 방향만 바꾼 퀴버이면 $G_{Q'} = G_Q$이고, $Q$와 $Q'$의 고리는 같으며, $Q'$이 연결 퀴버인 것은 정확히 $Q$가 연결 퀴버일 때이고, $Q'$이 단순 퀴버인 것은 정확히 $Q$가 단순 퀴버일 때이다.
2. (부분 퀴버)
   - (i) $Q'_0$이 $Q_0$의 공집합이 아닌 부분집합이고 $Q'_1 \subseteq Q_1$이며 $Q'_1$의 모든 화살표의 양 끝이 $Q'_0$에 속하면, 꼭짓점 집합이 $Q'_0$이고 화살표 집합이 $Q'_1$인 $Q$의 부분 퀴버가 정확히 하나 있다. 부분 퀴버의 부분 퀴버는 부분 퀴버이다.
   - (ii) $Q'$이 $Q$의 부분 퀴버이면 $G_{Q'}$은 $G_Q$의 부분그래프이고, $Q$가 단순 퀴버이면 $Q'$도 단순 퀴버이다. $S$가 $Q_0$의 공집합이 아닌 부분집합이면 $G_{Q[S]} = G_Q[S]$이다.
   - (iii) $H$가 $G_Q$의 부분그래프이면 $G_{Q'} = H$이고 고리가 없는 $Q$의 부분 퀴버 $Q'$이 있다.
3. (연결 성분) $G = G_Q$라 하자.
   - (i) $C \in \mathcal{C}_G$이면 $Q[C]$는 연결 퀴버이다. 꼭짓점마다 그것이 속하는 $C \in \mathcal{C}_G$가 정확히 하나 있고, $Q$의 화살표마다 그것을 화살표로 갖는 $Q[C]$($C \in \mathcal{C}_G$)가 정확히 하나 있다.
   - (ii) $Q$가 연결 퀴버인 것은 정확히, 공집합도 $Q_0$도 아닌 $Q_0$의 모든 부분집합 $S$에 대하여 한 끝은 $S$에, 다른 끝은 $Q_0 - S$에 속하는 화살표가 있을 때이다.
4. (그래프에 방향 정하기) $G = (V, E)$가 그래프라 하자. 모든 $e \in E$에서 $\{\mathsf{s}(e), \mathsf{t}(e)\} = e$인 두 함수 $\mathsf{s}, \mathsf{t} : E \to V$가 있으면 $(V, E, \mathsf{s}, \mathsf{t})$는 단순 퀴버이고 그 이음 그래프는 $G$이다. 이런 쌍 $(\mathsf{s}, \mathsf{t})$는 정확히 $2^{|E|}$개 있다. 모든 단순 퀴버 $Q$는 $G_Q$에서 이렇게 얻은 퀴버와 동형이다.
5. (동형)
   - (i) 항등함수의 쌍, 동형사상의 역함수의 쌍, 동형사상의 합성의 쌍은 동형사상이다. 따라서 $Q \cong Q$이고, $Q \cong Q'$이면 $Q' \cong Q$이며, $Q \cong Q'$이고 $Q' \cong Q''$이면 $Q \cong Q''$이다.
   - (ii) $\pi_0 : Q_0 \to Q'_0$이 전단사라 하자. $(\pi_0, \pi_1)$이 동형사상인 $\pi_1$이 있는 것은 정확히 모든 $i, j \in Q_0$에서 $i$에서 $j$로 가는 $Q$의 화살표의 개수와 $\pi_0(i)$에서 $\pi_0(j)$로 가는 $Q'$의 화살표의 개수가 같을 때이다.
   - (iii) $(\pi_0, \pi_1)$이 $Q$에서 $Q'$으로의 동형사상이면 $\pi_0$은 $G_Q$에서 $G_{Q'}$으로의 그래프의 동형사상이다. $Q$가 연결 퀴버인 것은 정확히 $Q'$이 연결 퀴버일 때이다.
6. (이름을 붙이는 퀴버) 다음은 모두 연결 퀴버이다. $n$은 자연수이고, 화살표로 적은 $a$, $b$, $a_1, a_2, \dots$는 서로 다른 대상이다.
   - (i) **고리 퀴버**: 꼭짓점은 $1$ 하나, 화살표는 고리 $a : 1 \to 1$ 하나이다.
   - (ii) **크로네커 퀴버**(Kronecker quiver): 꼭짓점은 $1$, $2$, 화살표는 $a : 1 \to 2$와 $b : 1 \to 2$이다.
   - (iii) **한 줄 퀴버**: 꼭짓점은 $1, \dots, n$, 화살표는 $a_1, \dots, a_{n-1}$이고, $1 \le k \le n - 1$인 $k$마다 $a_k$는 $k \to k + 1$이거나 $k + 1 \to k$이다. 모든 $k$에서 $a_k : k \to k + 1$이면 **한 방향인** 한 줄 퀴버라 한다.
   - (iv) **$n$-부분공간 퀴버**: 꼭짓점은 $1, \dots, n + 1$, 화살표는 $a_1, \dots, a_n$이고 $a_k : k \to n + 1$이다.

   한 줄 퀴버와 $n$-부분공간 퀴버는 단순 퀴버이고, 고리 퀴버와 크로네커 퀴버는 단순 퀴버가 아니다.
:::

:::english
Graphs, vertices and edges are those of the item on graphs; subgraphs and $G[S]$ are those of the item on subgraphs, isomorphisms of graphs those of the item on graph isomorphism, and connected graphs, connected components, $\mathcal{C}_G$ and $[v]_G$ those of the item on connected components of graphs. The number of elements $|A|$ is that of the item on the number of elements of a finite set.

**Quiver.** A tuple $Q = (Q_0, Q_1, \mathsf{s}, \mathsf{t})$ of two sets $Q_0$, $Q_1$ and two functions $\mathsf{s}, \mathsf{t} : Q_1 \to Q_0$ is a **quiver** exactly when $Q_0$ is a nonempty finite set and $Q_1$ is a finite set. $Q_1 = \emptyset$ is allowed. The elements of $Q_0$ are the **vertices** of $Q$, and the elements of $Q_1$ are the **arrows** of $Q$. Two quivers are equal when their four entries are respectively equal.

**Words for arrows.** For $a \in Q_1$, $\mathsf{s}(a)$ is the **source** of $a$ and $\mathsf{t}(a)$ is the **target** of $a$; the two are the ends of $a$. We write $a : i \to j$ when $\mathsf{s}(a) = i$ and $\mathsf{t}(a) = j$. We then say that $a$ leaves $i$ and enters $j$. An arrow with $\mathsf{s}(a) = \mathsf{t}(a)$ is a **loop**. Two distinct arrows with the same source and the same target are called **multiple arrows**.

**Changing directions.** $Q^{\mathrm{op}} = (Q_0, Q_1, \mathsf{t}, \mathsf{s})$ is the **opposite quiver** of $Q$. A quiver $Q' = (Q_0, Q_1, \mathsf{s}', \mathsf{t}')$ is obtained from $Q$ by **changing only the directions of arrows** exactly when $\{\mathsf{s}'(a), \mathsf{t}'(a)\} = \{\mathsf{s}(a), \mathsf{t}(a)\}$ for all $a \in Q_1$.

**Subquiver.** A quiver $Q' = (Q'_0, Q'_1, \mathsf{s}', \mathsf{t}')$ is a **subquiver** of $Q$ exactly when $Q'_0 \subseteq Q_0$, $Q'_1 \subseteq Q_1$ and $\mathsf{s}'(a) = \mathsf{s}(a)$, $\mathsf{t}'(a) = \mathsf{t}(a)$ for all $a \in Q'_1$. For a nonempty subset $S$ of $Q_0$, the subquiver whose vertex set is $S$ and whose arrows are all arrows of $Q$ with both ends in $S$ is the subquiver **induced** by $S$, written $Q[S]$.

**Isomorphism.** For quivers $Q$, $Q'$, a pair $\pi = (\pi_0, \pi_1)$ of bijections $\pi_0 : Q_0 \to Q'_0$ and $\pi_1 : Q_1 \to Q'_1$ is an **isomorphism** from $Q$ to $Q'$ exactly when $\mathsf{s}'(\pi_1(a)) = \pi_0(\mathsf{s}(a))$ and $\mathsf{t}'(\pi_1(a)) = \pi_0(\mathsf{t}(a))$ for all $a \in Q_1$. When such a pair exists, $Q$ and $Q'$ are **isomorphic**, written $Q \cong Q'$.

**Joining graph and connected quivers.** The graph with vertex set $Q_0$ and edge set $\{\{\mathsf{s}(a), \mathsf{t}(a)\} : a \in Q_1,\ \mathsf{s}(a) \ne \mathsf{t}(a)\}$ is called the **joining graph** of $Q$ and written $G_Q$. $Q$ is a **connected quiver** when $G_Q$ is a connected graph.

**Simple quiver.** $Q$ is a **simple quiver** when it has no loops and $\{\mathsf{s}(a), \mathsf{t}(a)\} \ne \{\mathsf{s}(b), \mathsf{t}(b)\}$ for all distinct $a, b \in Q_1$. In other words, between two distinct vertices there is at most one arrow, counting both directions together. For a simple quiver $Q$, $G_Q$ is also called the **underlying graph** of $Q$.

The following hold. $Q$ is a quiver.

1. (Directions) $Q^{\mathrm{op}}$ is obtained from $Q$ by changing only the directions of arrows, and $(Q^{\mathrm{op}})^{\mathrm{op}} = Q$. If $Q'$ is obtained from $Q$ by changing only the directions of arrows, then $G_{Q'} = G_Q$, $Q$ and $Q'$ have the same loops, $Q'$ is connected exactly when $Q$ is, and $Q'$ is simple exactly when $Q$ is.
2. (Subquivers)
   - (i) If $Q'_0$ is a nonempty subset of $Q_0$, $Q'_1 \subseteq Q_1$, and both ends of every arrow in $Q'_1$ belong to $Q'_0$, then there is exactly one subquiver of $Q$ with vertex set $Q'_0$ and arrow set $Q'_1$. A subquiver of a subquiver is a subquiver.
   - (ii) If $Q'$ is a subquiver of $Q$, then $G_{Q'}$ is a subgraph of $G_Q$, and if $Q$ is simple then so is $Q'$. If $S$ is a nonempty subset of $Q_0$, then $G_{Q[S]} = G_Q[S]$.
   - (iii) If $H$ is a subgraph of $G_Q$, then there is a subquiver $Q'$ of $Q$ without loops such that $G_{Q'} = H$.
3. (Connected components) Let $G = G_Q$.
   - (i) If $C \in \mathcal{C}_G$, then $Q[C]$ is a connected quiver. For each vertex there is exactly one $C \in \mathcal{C}_G$ to which it belongs, and for each arrow of $Q$ there is exactly one $Q[C]$ ($C \in \mathcal{C}_G$) having it as an arrow.
   - (ii) $Q$ is connected exactly when, for every subset $S$ of $Q_0$ other than $\emptyset$ and $Q_0$, there is an arrow with one end in $S$ and the other end in $Q_0 - S$.
4. (Orienting a graph) Let $G = (V, E)$ be a graph. If two functions $\mathsf{s}, \mathsf{t} : E \to V$ satisfy $\{\mathsf{s}(e), \mathsf{t}(e)\} = e$ for all $e \in E$, then $(V, E, \mathsf{s}, \mathsf{t})$ is a simple quiver whose joining graph is $G$. There are exactly $2^{|E|}$ such pairs $(\mathsf{s}, \mathsf{t})$. Every simple quiver $Q$ is isomorphic to a quiver obtained in this way from $G_Q$.
5. (Isomorphism)
   - (i) The pair of identity functions, the pair of inverse functions of an isomorphism, and the pair of composites of isomorphisms are isomorphisms. Hence $Q \cong Q$; if $Q \cong Q'$ then $Q' \cong Q$; and if $Q \cong Q'$ and $Q' \cong Q''$ then $Q \cong Q''$.
   - (ii) Let $\pi_0 : Q_0 \to Q'_0$ be a bijection. There is a $\pi_1$ such that $(\pi_0, \pi_1)$ is an isomorphism exactly when, for all $i, j \in Q_0$, the number of arrows of $Q$ from $i$ to $j$ equals the number of arrows of $Q'$ from $\pi_0(i)$ to $\pi_0(j)$.
   - (iii) If $(\pi_0, \pi_1)$ is an isomorphism from $Q$ to $Q'$, then $\pi_0$ is a graph isomorphism from $G_Q$ to $G_{Q'}$. $Q$ is connected exactly when $Q'$ is connected.
6. (Named quivers) The following are all connected quivers. Here $n$ is a natural number, and the arrows written $a$, $b$, $a_1, a_2, \dots$ are distinct objects.
   - (i) The **loop quiver**: one vertex $1$ and one arrow, the loop $a : 1 \to 1$.
   - (ii) The **Kronecker quiver**: vertices $1$, $2$ and arrows $a : 1 \to 2$ and $b : 1 \to 2$.
   - (iii) A **linear quiver**: vertices $1, \dots, n$ and arrows $a_1, \dots, a_{n-1}$, where for each $k$ with $1 \le k \le n - 1$ the arrow $a_k$ is either $k \to k + 1$ or $k + 1 \to k$. If $a_k : k \to k + 1$ for all $k$, it is the **linearly oriented** linear quiver.
   - (iv) The **$n$-subspace quiver**: vertices $1, \dots, n + 1$ and arrows $a_1, \dots, a_n$ with $a_k : k \to n + 1$.

   Linear quivers and $n$-subspace quivers are simple; the loop quiver and the Kronecker quiver are not simple.
:::

## 직관

선형사상 하나를 연구할 때는 벡터공간 둘과 그 사이의 화살표 하나를 그립니다. 선형사상이 여럿이고 출발하는 공간과 도착하는 공간이 서로 얽혀 있으면 어떨까요? 공간의 자리를 점으로, 사상의 자리를 화살표로 그린 그림이 퀴버입니다. 퀴버에는 아직 벡터공간도 사상도 없습니다. 무엇을 어디에 놓을지 정한 빈 도면입니다. 이름은 화살통이라는 뜻의 영어 낱말입니다.

앞에서 다룬 그래프와 다른 점은 셋입니다. 화살표에는 방향이 있고, 자기 자신으로 돌아가는 고리가 있을 수 있고, 같은 두 점 사이에 화살표가 여럿 있을 수 있습니다. 그래서 화살표를 "두 점의 집합"으로 적을 수 없고, 화살표의 집합을 따로 두고 시작점과 끝점을 함수로 줍니다.

그래도 몇 가지 물음은 방향을 보지 않습니다. 그림이 한 덩어리인지가 그렇습니다. 이음 그래프 $G_Q$는 그런 물음을 앞에서 배운 그래프의 정리로 옮기는 장치입니다. 고리는 두 점을 잇는 데에 아무 구실도 하지 않으므로 버리고, 겹화살표는 변 하나로 셉니다. 정보를 버린 것이므로 $G_Q$에서 $Q$를 되찾을 수는 없습니다. 단순 퀴버라면 잃는 것이 방향뿐입니다.

## 증명

:::idea
(1)–(3)은 이음 그래프의 정의를 풀고 그래프의 연결 성분에 관한 정리를 쓴 것이다. (4)의 개수는 변마다 두 끝 가운데 어느 것이 시작점인지 고르는 방법의 수이다. (5)의 (ii)에서는 화살표 전체를 한 줄로 늘어놓고, 같은 두 점을 잇는 화살표끼리 순위를 매겨 순위가 같은 것끼리 짝짓는다.
:::

:::hint
(3)의 (ii)에서 $Q$가 연결 퀴버가 아니면, $S$로 연결 성분 하나를 잡아 본다. 고리는 두 끝이 같으므로 한 끝만 $S$에 속하는 일이 없다.
:::

:::hint
(5)의 (ii)에서 화살표 전체의 나열을 하나 정하고, $a$의 순위를 "$a$와 시작점과 끝점이 같은 화살표 가운데 $a$ 또는 그 앞에 있는 것의 개수"로 둔다.
:::

:::proof
**(1)의 증명.** $\{\mathsf{t}(a), \mathsf{s}(a)\} = \{\mathsf{s}(a), \mathsf{t}(a)\}$이므로 $Q^{\mathrm{op}}$는 $Q$에서 화살표의 방향만 바꾼 퀴버이다. $\mathsf{s}$와 $\mathsf{t}$의 자리를 두 번 바꾸면 처음과 같으므로 $(Q^{\mathrm{op}})^{\mathrm{op}} = Q$이다. $Q'$이 $Q$에서 화살표의 방향만 바꾼 퀴버라 하자. $a$가 고리인 것은 정확히 집합 $\{\mathsf{s}(a), \mathsf{t}(a)\}$의 원소가 하나일 때이고, 이 집합은 $Q'$에서도 같다. 그러므로 고리가 같다. $G_Q$의 정의와 단순 퀴버의 정의는 집합 $\{\mathsf{s}(a), \mathsf{t}(a)\}$만 쓰므로 $G_{Q'} = G_Q$이고 단순 퀴버인 것도 서로 같다. $G_{Q'} = G_Q$이므로 연결 퀴버인 것도 서로 같다.

**(2)의 증명.** (i) 부분 퀴버의 시작점 함수와 끝점 함수는 $\mathsf{s}$, $\mathsf{t}$의 $Q'_1$로의 제한일 수밖에 없으므로 많아야 하나이다. 가정에 의해 제한의 값은 $Q'_0$에 속하고, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $Q'_0$, $Q'_1$은 유한집합이므로 실제로 퀴버이다. 부분집합의 부분집합은 부분집합이고 제한의 제한은 제한이므로 부분 퀴버의 부분 퀴버는 부분 퀴버이다.

(ii) $G_{Q'}$의 변은 고리가 아닌 $a \in Q'_1 \subseteq Q_1$의 $\{\mathsf{s}(a), \mathsf{t}(a)\}$이므로 $G_Q$의 변이다. $Q'$의 화살표는 $Q$의 화살표이고 양 끝이 같으므로, $Q$에 고리가 없으면 $Q'$에도 없고 $Q$의 서로 다른 두 화살표의 조건은 $Q'$에서도 성립한다. $G_{Q[S]}$의 변은 양 끝이 $S$에 속하고 고리가 아닌 $a$의 $\{\mathsf{s}(a), \mathsf{t}(a)\}$이고, 이것은 정확히 $S$에 포함되는 $G_Q$의 변이다. 따라서 $G_{Q[S]} = G_Q[S]$이다.

(iii) $H = (V', E')$이라 하자. $V'$은 $Q_0$의 공집합이 아닌 부분집합이다. $Q'_0 = V'$으로, $Q'_1$을 고리가 아니고 $\{\mathsf{s}(a), \mathsf{t}(a)\} \in E'$인 $a \in Q_1$ 전체로 두자. $E'$의 변은 $V'$의 부분집합이므로 (i)에 의해 부분 퀴버가 정해지고 고리가 없다. $G_{Q'}$의 변은 $E'$에 속한다. 거꾸로 $E'$의 변은 $G_Q$의 변이므로 고리가 아닌 어떤 $a$의 $\{\mathsf{s}(a), \mathsf{t}(a)\}$이고, 이 $a$는 $Q'_1$에 속한다. 따라서 $G_{Q'} = H$이다.

**(3)의 증명.** (i) [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (ii)에 의해 $G[C]$는 연결 그래프이고, (2)의 (ii)에 의해 $G_{Q[C]} = G[C]$이므로 $Q[C]$는 연결 퀴버이다. 같은 항목의 (2)에 의해 $\mathcal{C}_G$는 $Q_0$의 분할이므로 꼭짓점마다 그것이 속하는 $C$가 정확히 하나 있다. $a$가 화살표라 하자. $a$가 $Q[C]$의 화살표인 것은 정확히 $\mathsf{s}(a), \mathsf{t}(a) \in C$일 때이다. $a$가 고리이면 $\mathsf{s}(a)$가 속하는 $C$가 정확히 하나 있다. $a$가 고리가 아니면 $\{\mathsf{s}(a), \mathsf{t}(a)\}$는 $G$의 변이고, 같은 항목의 (3)의 (ii)에 의해 이 변을 포함하는 $C$가 정확히 하나 있다.

(ii) $Q$가 연결 퀴버이고 $S$가 공집합도 $Q_0$도 아닌 부분집합이라 하자. 한 끝은 $S$에, 다른 끝은 $Q_0 - S$에 속하는 화살표가 없다고 하자. 그러면 $v \in S$이고 $\{u, v\}$가 $G$의 변일 때 $u \in S$이다. 연결 그래프와 그래프의 연결 성분의 (4)의 (i)에 의해 $v \in S$이면 $[v]_G \subseteq S$이다. $G$가 연결 그래프이므로 $[v]_G = Q_0$이고 $S = Q_0$이 되어 모순이다. 거꾸로 $Q$가 연결 퀴버가 아니라 하자. $v \in Q_0$을 하나 잡고 $S = [v]_G$로 두면 $v \in S$이고, 같은 항목의 (5)에 의해 $S \ne Q_0$이다. (i)에 의해 모든 화살표는 양 끝이 한 연결 성분에 속하고 서로 다른 연결 성분은 서로소이므로, 한 끝만 $S$에 속하는 화살표는 없다.

**(4)의 증명.** [[graph|그래프]]의 정의에 의해 $V$는 공집합이 아닌 유한집합이고 그 항목의 (2)의 (iv)에 의해 $E$는 유한집합이므로 $(V, E, \mathsf{s}, \mathsf{t})$는 퀴버이다. $e \in E$는 원소를 $2$개 가지므로 $\mathsf{s}(e) \ne \mathsf{t}(e)$이고 고리가 없다. $\{\mathsf{s}(e), \mathsf{t}(e)\} = e$이므로 서로 다른 화살표는 이 집합이 다르다. 따라서 단순 퀴버이고, 이음 그래프의 변은 정확히 $E$의 원소이다.

개수를 세자. 그래프의 (2)의 (iii)에 의해 $e \in E$이고 $v \in e$이면 $e = \{v, w\}$인 $w$가 하나로 정해지고 $w \ne v$이다. 그러므로 $\mathsf{t}(e)$는 $\mathsf{s}(e)$로 정해지고, 조건을 만족하는 쌍은 모든 $e$에서 $\mathsf{s}(e) \in e$인 함수 $\mathsf{s} : E \to V$와 하나씩 짝지어진다. 전단사 $h : \{1, \dots, |V|\} \to V$를 하나 정하고, $e \in E$의 두 원소 가운데 $h^{-1}$의 값이 작은 것을 $m(e)$로 쓰자. $\mathsf{s}$에 "$\mathsf{s}(e) = m(e)$이면 $1$, 아니면 $0$"인 함수 $E \to \{0, 1\}$을 대응시키면, $e$의 원소가 $m(e)$와 다른 하나뿐이므로 이것은 전단사이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (3)에 의해 그 개수는 $2^{|E|}$이다.

$Q$가 단순 퀴버이고 $E$가 $G_Q$의 변 집합이라 하자. $a$를 $\{\mathsf{s}(a), \mathsf{t}(a)\}$로 보내는 함수 $\pi_1 : Q_1 \to E$는 고리가 없으므로 잘 정해지고, $E$의 정의에 의해 전사이며, 단순 퀴버의 정의에 의해 단사이다. $E$ 위에 $\mathsf{s}'(e) = \mathsf{s}(\pi_1^{-1}(e))$, $\mathsf{t}'(e) = \mathsf{t}(\pi_1^{-1}(e))$로 정하면 $\{\mathsf{s}'(e), \mathsf{t}'(e)\} = e$이고, $Q_0$의 항등함수와 $\pi_1$의 쌍은 $Q$에서 $(Q_0, E, \mathsf{s}', \mathsf{t}')$으로의 동형사상이다.

**(5)의 증명.** (i) 항등함수의 쌍은 조건을 만족한다. $\pi$가 $Q$에서 $Q'$으로의 동형사상이면 [[bijective-iff-inverse-is-a-function|전단사일 조건]]에 의해 역함수 $\pi_0^{-1}$, $\pi_1^{-1}$이 있고, 그 역함수가 $\pi_0$, $\pi_1$이므로 이들도 전단사이다. $b \in Q'_1$이고 $a = \pi_1^{-1}(b)$이면 $\mathsf{s}'(b) = \pi_0(\mathsf{s}(a))$이므로 $\pi_0^{-1}(\mathsf{s}'(b)) = \mathsf{s}(\pi_1^{-1}(b))$이고, 같은 계산으로 $\pi_0^{-1}(\mathsf{t}'(b)) = \mathsf{t}(\pi_1^{-1}(b))$이다. $\rho$가 $Q'$에서 $Q''$으로의 동형사상이면 [[composition-preserves-injectivity-and-surjectivity|합성은 단사와 전사를 보존한다]]의 3에 의해 $\rho_0 \circ \pi_0$, $\rho_1 \circ \pi_1$은 전단사이고, $\mathsf{s}''(\rho_1(\pi_1(a))) = \rho_0(\mathsf{s}'(\pi_1(a))) = \rho_0(\pi_0(\mathsf{s}(a)))$이며 $\mathsf{t}$에서도 $\mathsf{t}''(\rho_1(\pi_1(a))) = \rho_0(\pi_0(\mathsf{t}(a)))$이다.

(ii) $i$에서 $j$로 가는 $Q$의 화살표 전체의 집합을 $A_{i,j}$, $\pi_0(i)$에서 $\pi_0(j)$로 가는 $Q'$의 화살표 전체의 집합을 $A'_{i,j}$로 쓰자. $(\pi_0, \pi_1)$이 동형사상이면 $\pi_1(A_{i,j}) \subseteq A'_{i,j}$이고, (i)에 의해 $\pi_1^{-1}(A'_{i,j}) \subseteq A_{i,j}$이므로 $\pi_1$은 $A_{i,j}$에서 $A'_{i,j}$로의 전단사를 준다. 따라서 개수가 같다.

거꾸로 모든 $i, j$에서 개수가 같다고 하자. 전단사 $h : \{1, \dots, |Q_1|\} \to Q_1$을 하나 정하고, $a \in A_{i,j}$의 순위 $r(a)$를 $h^{-1}(b) \le h^{-1}(a)$인 $b \in A_{i,j}$의 개수로 정하자. $a$ 자신이 세어지므로 $1 \le r(a) \le |A_{i,j}|$이다. $a, a' \in A_{i,j}$이고 $h^{-1}(a) < h^{-1}(a')$이면 $r(a)$에서 센 것은 모두 $r(a')$에서도 세고 $a'$은 $r(a')$에서만 세므로 유한집합의 부분집합의 2에 의해 $r(a) < r(a')$이다. 따라서 $r$은 $A_{i,j}$에서 단사이고, [[image-of-finite-set|유한집합의 상]]의 2에 의해 그 상은 원소를 $|A_{i,j}|$개 갖는 $\{1, \dots, |A_{i,j}|\}$의 부분집합이므로 유한집합의 부분집합의 2에 의해 전체이다. 곧 $r$은 $A_{i,j}$에서 $\{1, \dots, |A_{i,j}|\}$로의 전단사이다. $Q'_1$의 나열을 하나 정해 $A'_{i,j}$에서도 순위 $r'$을 정한다. $a \in Q_1$에 대하여 $i = \mathsf{s}(a)$, $j = \mathsf{t}(a)$라 하고, $\pi_1(a)$를 $r'(b) = r(a)$인 하나뿐인 $b \in A'_{i,j}$로 정한다. $\pi_1$은 $A_{i,j}$에서 $A'_{i,j}$로의 전단사를 준다. $Q_1$은 서로소인 $A_{i,j}$들의 합집합이고, $\pi_0$이 전단사이므로 $Q'_1$은 서로소인 $A'_{i,j}$들의 합집합이다. 따라서 $\pi_1$은 전단사이고, 만든 방법에 의해 $(\pi_0, \pi_1)$은 동형사상이다.

(iii) $u, v \in Q_0$이라 하자. $\{u, v\}$가 $G_Q$의 변인 것은 정확히 $u \ne v$이고 $u$에서 $v$로 가거나 $v$에서 $u$로 가는 $Q$의 화살표가 있을 때이다. (ii)에 의해 이것은 $\pi_0(u) \ne \pi_0(v)$이고 $\pi_0(u)$에서 $\pi_0(v)$로 가거나 $\pi_0(v)$에서 $\pi_0(u)$로 가는 $Q'$의 화살표가 있다는 것과 같다. 곧 $\{\pi_0(u), \pi_0(v)\}$가 $G_{Q'}$의 변이라는 것이다. 연결 그래프와 그래프의 연결 성분의 (6)에 의해 $G_Q$가 연결 그래프인 것은 정확히 $G_{Q'}$이 연결 그래프일 때이다.

**(6)의 증명.** 고리 퀴버의 이음 그래프는 꼭짓점이 하나이므로 연결 그래프와 그래프의 연결 성분의 (5)에 의해 연결 그래프이다. 크로네커 퀴버의 이음 그래프는 변 $\{1, 2\}$를 가지므로 연결 그래프이다. 한 줄 퀴버에서 $1 \le l \le n$이면, $k$에서의 값이 $k + 1$인 함수 $\{0, \dots, l - 1\} \to \{1, \dots, n\}$은 이음 그래프의 $1$에서 $l$로 가는 [[walk-and-path-in-a-graph|걸음]]이므로 $1$은 모든 $l$과 이어져 있고, 같은 항목의 (5)에 의해 이음 그래프는 연결 그래프이다. $n$-부분공간 퀴버에서는 $k \le n$인 모든 $k$가 $n + 1$과 인접하므로 역시 연결 그래프이다. 한 줄 퀴버의 $a_k$의 양 끝은 $\{k, k + 1\}$이고 $n$-부분공간 퀴버의 $a_k$의 양 끝은 $\{k, n + 1\}$이다. 이 집합들은 원소가 둘이고 $k$마다 다르므로 두 퀴버는 단순 퀴버이다. 고리 퀴버에는 고리가 있고, 크로네커 퀴버의 $a$, $b$는 양 끝의 집합이 같으므로 둘은 단순 퀴버가 아니다.
:::

## 예시와 반례

:::example[꼭짓점이 셋인 한 줄 퀴버의 방향]
꼭짓점이 $1, 2, 3$이고 바탕 그래프의 변이 $\{1, 2\}$, $\{2, 3\}$이면 (4)에 의해 방향은 $2^2 = 4$가지입니다.
$$
\begin{gathered}
1 \to 2 \to 3, \qquad 1 \leftarrow 2 \leftarrow 3, \\
1 \to 2 \leftarrow 3, \qquad 1 \leftarrow 2 \to 3
\end{gathered}
$$
첫째와 둘째는 $1$과 $3$을 맞바꾸는 전단사로 동형입니다. 셋째와 넷째는 서로 반대 퀴버이지만 동형이 아닙니다. 셋째에는 화살표가 둘 들어가는 꼭짓점이 있고 넷째에는 없기 때문입니다. 첫째는 자기의 반대 퀴버와 동형입니다.
:::

:::example[연결되지 않은 퀴버]
꼭짓점이 $1, 2, 3$이고 화살표가 $a : 1 \to 2$와 고리 $b : 3 \to 3$인 퀴버의 이음 그래프에는 변이 $\{1, 2\}$ 하나뿐입니다. 연결 성분은 $\{1, 2\}$와 $\{3\}$이고, 이 퀴버는 화살표 $1 \to 2$ 하나인 부분 퀴버와 고리 하나인 부분 퀴버로 나뉩니다. 고리도 (3)의 (i)이 말하는 대로 어느 한쪽에 들어갑니다.
:::

:::counterexample[같은 이음 그래프, 다른 퀴버]
화살표가 $a : 1 \to 2$ 하나인 퀴버와 크로네커 퀴버는 이음 그래프가 같습니다. 두 퀴버 모두 변이 $\{1, 2\}$ 하나입니다. 그러나 화살표의 개수가 $1$과 $2$로 다르므로 동형이 아닙니다. (5)의 (iii)의 역은 거짓입니다. 서로 반대 방향인 두 화살표 $1 \to 2$, $2 \to 1$을 갖는 퀴버도 이음 그래프가 같습니다. 이것은 겹화살표를 갖지 않지만 단순 퀴버가 아닙니다.
:::

## 확인 질문

:::check[꼭짓점이 하나인 퀴버는 모두 연결 퀴버일까요?]
그렇습니다. 이음 그래프의 꼭짓점이 하나이므로 연결 그래프입니다. 고리가 몇 개이든 상관없습니다. 이 퀴버들은 고리의 개수로 동형인지가 정해집니다. 화살표가 없는 것만 단순 퀴버입니다.
:::

:::check[퀴버 Q 와 그 반대 퀴버가 동형이 아닌 예가 있을까요?]
있습니다. $2$-부분공간 퀴버 $1 \to 3 \leftarrow 2$에는 화살표가 둘 들어가는 꼭짓점이 있지만, 그 반대 퀴버에는 화살표가 둘 들어가는 꼭짓점이 없습니다. (5)의 (ii)에 의해 동형사상은 꼭짓점의 순서쌍마다의 화살표의 개수를 보존하므로, 들어가는 화살표의 개수도 보존합니다.
:::
