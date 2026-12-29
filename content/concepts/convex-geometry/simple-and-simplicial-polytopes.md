---
title: 단순 다포체와 단체 다포체
title_en: Simple and Simplicial Polytopes
aliases: [단순 다포체, 단체 다포체, 단순 꼭짓점, simple polytope, simplicial polytope, simple vertex]
kind: definition
field: convex-geometry
msc: ["52B05", "52B11"]
level: undergrad
summary: "진면이 모두 단체인 다포체를 단체 다포체, 모든 꼭짓점이 꼭 차원만큼의 패싯에 드는 다포체를 단순 다포체라 한다. 단순 꼭짓점에서는 그 꼭짓점을 품는 모서리를 몇 개 고르든 고른 모서리만으로 면 하나가 정해진다. 두 성질은 면 순서격자를 뒤집으면 서로 바뀐다."
requires: [geometric-simplex, polytope, face-of-a-polytope, faces-by-active-inequalities, facets-of-a-polytope, polytope-face-examples, covering-relation-and-hasse-diagram, face-lattice-of-a-polytope, vertex-figure-of-a-polytope, two-step-intervals-of-the-face-lattice, polar-of-a-polytope]
proof: full
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.1 절, 'The face lattice' 의 끝 문단, p.84"
    checked: original
    note: "출처는 모든 면이 단체인 다포체를 simplicial, 꼭짓점마다 정확히 d개의 패싯에(또는 같은 말로 d개의 모서리에) 드는 다포체를 simple 이라 하고, P 가 simplicial 인 것이 극쌍대가 simple 인 것과 같다고 증명 없이 적는다. 출처의 모든 면은 다포체 자신을 뺀 면으로 읽어야 하므로 이 항목은 진면이라고 적는다. 패싯의 수와 모서리의 수로 말한 두 조건이 같다는 것이 (1), 극쌍대에 대한 문장이 (5)이다."
  - ref: gallier-convex-sets
    loc: "7.3 절의 첫 문단, p.123"
    checked: original
    note: "출처는 단체 다포체를 먼저 정하고 그 극쌍대를 단순 다포체라 하며, 단순 다포체의 꼭짓점이 d개의 패싯에 든다고 적는다. 이 항목은 이 성질을 정의로 삼는다. 패싯이 모두 단체이면 단체 다포체이고 이때 패싯의 꼭짓점이 d개라는 것도 이 문단에 증명 없이 있으며, (4)의 (i)이 그 내용이다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 2 의 첫머리, p.25; Lecture 3 의 Example 3.1, p.36; 3.2 절, Definition 3.4 뒤의 문단, p.39"
    checked: original
    note: "p.25 는 d차원 다포체의 꼭짓점마다 모서리가 d개 이상이라는 것을 적으며, (1)의 앞부분이다. p.36 은 4차원 정육면체가 단순 다포체이고 교차다포체가 단체 다포체라고 적으며, 예시 '정육면체와 교차다포체'의 4차원인 경우이다. p.39 는 4차원 단체 다포체를, 공집합에서 패싯까지의 구간이 모두 boolean 인 것으로 적는다. (4)의 (i)과 이어진다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$, $m$은 자연수이다. [[polytope|다포체]], 면과 진면과 꼭짓점과 모서리와 패싯([[face-of-a-polytope|다포체의 면]]), 면 순서격자 $\mathscr{F}(P)$와 "조합적으로 같다"([[face-lattice-of-a-polytope|면 순서격자]]), [[vertex-figure-of-a-polytope|꼭짓점 도형]], [[geometric-simplex|기하적 단체]]는 각 항목의 것이다. $\operatorname{ext} P$는 $P$의 꼭짓점 전체의 집합이고 $\emptyset$은 차원이 $-1$인 면이다. $P \subseteq \mathbb{R}^n$은 $\dim P = d$인 다포체이다. $d < n$이어도 되고 $d = 0$이어도 된다.

**단체 다포체.** $P$의 모든 진면이 기하적 단체이면 $P$를 **단체 다포체**(simplicial polytope)라 한다.

**단순 꼭짓점과 단순 다포체.** $P$의 꼭짓점 $v$를 품는 패싯이 정확히 $d$개이면 $v$를 $P$의 **단순 꼭짓점**(simple vertex)이라 한다. $P$의 모든 꼭짓점이 단순 꼭짓점이면 $P$를 **단순 다포체**(simple polytope)라 한다.

$v$가 $P$의 꼭짓점이고 $F$가 $v$를 품는 $P$의 면일 때, $v$를 품고 $F$에 포함되는 $P$의 모서리 전체의 집합을 $\mathscr{E}_v(F)$로 쓴다. $\mathscr{E}_v(P)$는 $v$를 품는 모서리 전체의 집합이고 $\mathscr{E}_v(\{v\}) = \emptyset$이다.

다음이 성립한다.

1. (꼭짓점을 품는 패싯과 모서리) $d \ge 1$이고 $v$가 $P$의 꼭짓점이면, $v$를 품는 패싯과 $v$를 품는 모서리는 각각 $d$개 이상이다. 다음 셋은 서로 같은 조건이다.
   - (a) $v$는 단순 꼭짓점이다.
   - (b) $v$를 품는 모서리는 정확히 $d$개이다.
   - (c) $v$에서의 꼭짓점 도형은 기하적 단체이다.
2. (단순 꼭짓점의 둘레) $d \ge 1$이고 $v$가 $P$의 단순 꼭짓점이라 하자. $P$의 다른 꼭짓점은 단순 꼭짓점이 아니어도 된다.
   - (i) $F$를 $\mathscr{E}_v(F)$로 보내는 함수는 $v$를 품는 $P$의 면 전체의 집합에서 $\mathscr{E}_v(P)$의 부분집합 전체의 집합으로의 전단사이다. $F$, $G$가 $v$를 품는 면이면 $F \subseteq G$인 것은 정확히 $\mathscr{E}_v(F) \subseteq \mathscr{E}_v(G)$일 때이고, $\dim F = |\mathscr{E}_v(F)|$이다. 따라서 $v$를 품는 모서리를 $k$개($0 \le k \le d$) 고르면, $v$를 품고 $v$를 품는 모서리 가운데 고른 것만을 포함하는 면이 정확히 하나 있다. 그 면은 $k$차원이고, $v$와 고른 모서리를 모두 품는 가장 작은 면이다.
   - (ii) $G$가 $v$를 품는 패싯이면 $v$를 품는 모서리 가운데 $G$에 포함되지 않는 것이 정확히 하나 있다. $G$를 이 모서리로 보내는 함수는 $v$를 품는 패싯 전체의 집합에서 $\mathscr{E}_v(P)$로의 전단사이다.
   - (iii) $F$가 $v$를 품는 $k$차원 면이면 $F$를 품는 패싯은 정확히 $d - k$개이다. $F$를 $F$를 품는 패싯 전체의 집합으로 보내는 함수는, $v$를 품는 면 전체의 집합에서 $v$를 품는 패싯 전체의 집합의 부분집합 전체로의 전단사이다.
   - (iv) $F$가 $v$를 품는 면이면 $v$는 다포체 $F$의 단순 꼭짓점이다.
3. (단순 다포체의 면) $P$가 단순 다포체이고 $F$가 $P$의 공집합이 아닌 $k$차원 면이면, $F$도 단순 다포체이고 $F$를 품는 $P$의 패싯은 정확히 $d - k$개이다.
4. (단체 다포체의 면)
   - (i) $d \ge 1$이면 다음 셋은 서로 같은 조건이다: $P$는 단체 다포체이다. $P$의 모든 패싯이 기하적 단체이다. $P$의 모든 패싯에 $P$의 꼭짓점이 정확히 $d$개 든다.
   - (ii) $P$가 단체 다포체이고 $F$가 $P$의 진면이면 $F$에 드는 $P$의 꼭짓점은 $\dim F + 1$개이다. $B \subseteq F \cap \operatorname{ext} P$이면 $\operatorname{conv} B$는 $P$의 면이고 $\dim \operatorname{conv} B = |B| - 1$이다.
5. (순서를 뒤집기) $P' \subseteq \mathbb{R}^m$도 다포체라 하자.
   - (i) $d \ge 1$이고, 전단사 $\delta : \mathscr{F}(P) \to \mathscr{F}(P')$이 있어 $P$의 면 $F$, $G$에 대하여 $F \subseteq G$인 것이 정확히 $\delta(G) \subseteq \delta(F)$일 때라 하자. 그러면 $\dim P' = d$이고 $\dim \delta(F) = d - 1 - \dim F$이다. $P$가 단순 다포체인 것은 정확히 $P'$이 단체 다포체일 때이고, $P$가 단체 다포체인 것은 정확히 $P'$이 단순 다포체일 때이다. 특히 $d = n$이고 $0 \in \operatorname{Int} P$이면 [[polar-of-a-polytope|극쌍대]] $P^{\triangle}$를 $P'$으로 잡을 수 있다.
   - (ii) $P$와 $P'$이 조합적으로 같으면, $P$가 단순 다포체인 것은 정확히 $P'$이 단순 다포체일 때이고, $P$가 단체 다포체인 것은 정확히 $P'$이 단체 다포체일 때이다.
6. (둘 다인 다포체) 기하적 단체는 단순 다포체이면서 단체 다포체이다. $d \le 2$이면 $P$는 단순 다포체이면서 단체 다포체이다.
:::

:::english
$n$ and $m$ are natural numbers. Polytopes, faces, proper faces, vertices, edges and facets, the face lattice $\mathscr{F}(P)$ and "combinatorially isomorphic", vertex figures, and geometric simplices are those of the respective entries. $\operatorname{ext} P$ is the set of all vertices of $P$, and $\emptyset$ is a face of dimension $-1$. $P \subseteq \mathbb{R}^n$ is a polytope with $\dim P = d$; $d < n$ and $d = 0$ are allowed.

**Simplicial polytope.** $P$ is a **simplicial polytope** if every proper face of $P$ is a geometric simplex.

**Simple vertex and simple polytope.** A vertex $v$ of $P$ is a **simple vertex** of $P$ if exactly $d$ facets contain $v$. $P$ is a **simple polytope** if every vertex of $P$ is a simple vertex.

When $v$ is a vertex of $P$ and $F$ is a face of $P$ containing $v$, $\mathscr{E}_v(F)$ denotes the set of all edges of $P$ that contain $v$ and are contained in $F$. $\mathscr{E}_v(P)$ is the set of all edges containing $v$, and $\mathscr{E}_v(\{v\}) = \emptyset$.

The following hold.

1. (Facets and edges containing a vertex) If $d \ge 1$ and $v$ is a vertex of $P$, there are at least $d$ facets containing $v$ and at least $d$ edges containing $v$. The following three conditions are equivalent.
   - (a) $v$ is a simple vertex.
   - (b) Exactly $d$ edges contain $v$.
   - (c) A vertex figure at $v$ is a geometric simplex.
2. (Around a simple vertex) Let $d \ge 1$ and let $v$ be a simple vertex of $P$. The other vertices of $P$ need not be simple.
   - (i) The function sending $F$ to $\mathscr{E}_v(F)$ is a bijection from the set of all faces of $P$ containing $v$ to the set of all subsets of $\mathscr{E}_v(P)$. For faces $F$, $G$ containing $v$, $F \subseteq G$ if and only if $\mathscr{E}_v(F) \subseteq \mathscr{E}_v(G)$, and $\dim F = |\mathscr{E}_v(F)|$. Hence, if $k$ of the edges containing $v$ are chosen ($0 \le k \le d$), there is exactly one face that contains $v$ and, among the edges containing $v$, contains precisely the chosen ones. That face has dimension $k$ and is the smallest face containing $v$ and all chosen edges.
   - (ii) If $G$ is a facet containing $v$, exactly one of the edges containing $v$ is not contained in $G$. The function sending $G$ to this edge is a bijection from the set of all facets containing $v$ to $\mathscr{E}_v(P)$.
   - (iii) If $F$ is a $k$-dimensional face containing $v$, exactly $d - k$ facets contain $F$. The function sending $F$ to the set of all facets containing $F$ is a bijection from the set of all faces containing $v$ to the set of all subsets of the set of facets containing $v$.
   - (iv) If $F$ is a face containing $v$, then $v$ is a simple vertex of the polytope $F$.
3. (Faces of a simple polytope) If $P$ is a simple polytope and $F$ is a nonempty $k$-dimensional face of $P$, then $F$ is a simple polytope as well, and exactly $d - k$ facets of $P$ contain $F$.
4. (Faces of a simplicial polytope)
   - (i) If $d \ge 1$, the following three conditions are equivalent: $P$ is a simplicial polytope. Every facet of $P$ is a geometric simplex. Every facet of $P$ contains exactly $d$ vertices of $P$.
   - (ii) If $P$ is a simplicial polytope and $F$ is a proper face of $P$, then $F$ contains $\dim F + 1$ vertices of $P$. If $B \subseteq F \cap \operatorname{ext} P$, then $\operatorname{conv} B$ is a face of $P$ and $\dim \operatorname{conv} B = |B| - 1$.
5. (Reversing the order) Let $P' \subseteq \mathbb{R}^m$ be a polytope as well.
   - (i) Let $d \ge 1$ and suppose there is a bijection $\delta : \mathscr{F}(P) \to \mathscr{F}(P')$ such that, for faces $F$, $G$ of $P$, $F \subseteq G$ if and only if $\delta(G) \subseteq \delta(F)$. Then $\dim P' = d$ and $\dim \delta(F) = d - 1 - \dim F$. $P$ is a simple polytope if and only if $P'$ is a simplicial polytope, and $P$ is a simplicial polytope if and only if $P'$ is a simple polytope. In particular, if $d = n$ and $0 \in \operatorname{Int} P$, the polar $P^{\triangle}$ can be taken as $P'$.
   - (ii) If $P$ and $P'$ are combinatorially isomorphic, then $P$ is a simple polytope if and only if $P'$ is, and $P$ is a simplicial polytope if and only if $P'$ is.
6. (Polytopes that are both) A geometric simplex is both a simple polytope and a simplicial polytope. If $d \le 2$, then $P$ is both a simple polytope and a simplicial polytope.
:::

## 직관

방의 구석을 떠올려 봅시다. 벽 둘과 바닥, 이렇게 셋이 만나고, 구석에서 뻗어 나가는 모서리도 셋입니다. 모서리 둘을 고르면 그 둘이 놓인 벽이나 바닥이 꼭 하나 정해지고, 모서리 하나를 고르면 그것을 품지 않는 벽이나 바닥이 꼭 하나 있습니다. 단순 꼭짓점은 $d$차원의 이런 구석입니다. 피라미드의 꼭대기는 그렇지 않습니다. 모서리 넷이 모이고, 마주 보는 두 모서리가 함께 놓인 옆면은 없습니다.

단체 다포체는 패싯이 모두 단체인 다포체입니다. $3$차원에서는 면이 모두 삼각형이라는 말입니다. 이때는 진면의 꼭짓점 몇 개를 고르든 그것들이 다시 면을 이룹니다.

둘은 같은 이야기의 앞뒤입니다. 순서를 뒤집으면 "패싯 하나에 꼭짓점이 $d$개"가 "꼭짓점 하나에 패싯이 $d$개"로 바뀝니다. 그래서 한쪽에서 증명한 것은 극쌍대를 거쳐 다른 쪽으로 옮길 수 있습니다.

이름이 비슷하므로 조심해야 합니다. "단체"는 삼각형과 사면체를 넓힌 도형의 이름이고, "단순"은 꼭짓점에서 면이 모이는 방식에 대한 말입니다.

## 증명

:::idea
꼭짓점 도형의 꼭짓점은 $v$를 품는 모서리, 꼭짓점 도형의 패싯은 $v$를 품는 패싯에 대응한다. 차원이 $d - 1$인 다포체는 꼭짓점과 패싯이 각각 $d$개 이상이고 어느 쪽이든 꼭 $d$개이면 단체이다. 단체의 면은 꼭짓점의 부분집합과 같으므로 (2)가 나온다.
:::

:::hint
$v$에서의 꼭짓점 도형이 단체이면 그 면은 꼭짓점을 고르는 것으로 정해집니다. 고른 꼭짓점은 $P$에서 무엇입니까?
:::

:::hint
(5)에서는 꼭짓점 $v$를 품는 패싯이 패싯 $\delta(\{v\})$에 드는 꼭짓점과 하나씩 짝이 됩니다.
:::

:::proof
$v$가 $P$의 꼭짓점이고 $d \ge 1$일 때, 꼭짓점 도형의 (1)에 의해 $v$에서의 꼭짓점 도형을 정하는 초평면 $H$를 하나 잡고 $Q = P \cap H$라 하자. $\dim Q = d - 1$이다. 그 항목의 (2)의 (i)에 의해 $F$를 $F \cap H$로 보내는 함수는 $[\{v\}, P]$에서 $\mathscr{F}(Q)$로의 순서동형사상이고 $\dim(F \cap H) = \dim F - 1$이다.

**(1)의 증명.** 꼭짓점 도형의 (3)의 (i)에 의해 $v$를 품는 모서리의 수는 $|\operatorname{ext} Q|$이다. 다포체의 (3)의 (ii)에 의해 이 수는 $\dim Q + 1 = d$ 이상이고, 정확히 $d$인 것은 정확히 $Q$가 기하적 단체일 때이다. 이것이 모서리에 대한 문장과 (b)와 (c)가 같다는 것이다.

$d \ge 2$이면 $v$를 품는 $P$의 패싯은 $Q$의 $d - 2$차원 면, 곧 $Q$의 패싯에 대응한다. $\dim Q = d - 1 \ge 1$이므로 극쌍대의 (5)의 (ii)에 의해 그 수는 $d$ 이상이고, 정확히 $d$인 것은 정확히 $Q$가 기하적 단체일 때이다. $d = 1$이면 $v$를 품는 패싯은 $v$를 품는 $0$차원 면 $\{v\}$ 하나이고, $Q$는 한 점이므로 기하적 단체이다. 어느 경우에나 패싯에 대한 문장과 (a)와 (c)가 같다는 것이 성립한다. (a)와 (b)는 $H$와 상관없는 말이므로 (c)도 꼭짓점 도형을 어떻게 잡는지와 상관없다.

**(2)의 증명.** (1)에 의해 $Q$는 기하적 단체이다. $A = \operatorname{ext} Q$라 하면 $A$는 기하적으로 독립이고 $|A| = d$, $Q = \operatorname{conv} A$이다. $E$가 $v$를 품는 모서리이면 $\dim(E \cap H) = 0$이므로 $E \cap H = \{z_E\}$인 점 $z_E$가 있고, 위의 순서동형사상에 의해 $E$를 $z_E$로 보내는 함수는 $\mathscr{E}_v(P)$에서 $A$로의 전단사이다.

(i) [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (1)에 의해 $B$를 $\operatorname{conv} B$로 보내는 함수는 $A$의 부분집합 전체에서 $\mathscr{F}(Q)$로의 전단사이고, 두 방향으로 포함 관계를 지키며, $\dim \operatorname{conv} B = |B| - 1$이다. 따라서 $v$를 품는 면 $F$마다 $F \cap H = \operatorname{conv} B_F$인 $B_F \subseteq A$가 정확히 하나 있고, $F$를 $B_F$로 보내는 함수는 $v$를 품는 면 전체에서 $A$의 부분집합 전체로의 전단사이며 두 방향으로 포함 관계를 지킨다. $E \in \mathscr{E}_v(P)$라 하자. $E \subseteq F$는 $E \cap H \subseteq F \cap H$와 같은 말이고, 이것은 $\operatorname{conv}\{z_E\} \subseteq \operatorname{conv} B_F$, 곧 $z_E \in B_F$와 같은 말이다. 따라서 $B_F = \{z_E : E \in \mathscr{E}_v(F)\}$이다. $E$를 $z_E$로 보내는 것이 전단사이므로 $F$를 $\mathscr{E}_v(F)$로 보내는 함수도 전단사이고 두 방향으로 포함 관계를 지킨다. 또 $\dim F = \dim(F \cap H) + 1 = |B_F| = |\mathscr{E}_v(F)|$이다.

$\mathscr{A} \subseteq \mathscr{E}_v(P)$가 $k$개의 모서리의 집합이면 $\mathscr{E}_v(F) = \mathscr{A}$인 $v$를 품는 면 $F$가 정확히 하나 있고 $\dim F = k$이다. $v$를 품는 면 $G$가 $\mathscr{A}$의 모서리를 모두 품는 것은 $\mathscr{E}_v(F) \subseteq \mathscr{E}_v(G)$, 곧 $F \subseteq G$와 같은 말이므로 $F$는 그런 면 가운데 가장 작다.

(ii) $v$를 품는 면 $G$가 패싯인 것은 (i)에 의해 $|\mathscr{E}_v(G)| = d - 1$인 것과 같은 말이다. $\mathscr{E}_v(P)$의 원소는 $d$개이므로, 원소가 $d - 1$개인 부분집합은 정확히 원소 하나를 뺀 것이고 뺀 원소로 정해진다. 따라서 (i)에서 (ii)가 나온다.

(iii) $v$를 품는 패싯 $G$에 포함되지 않는 $\mathscr{E}_v(P)$의 원소를 $\varepsilon(G)$라 하자. (i)에 의해 $F \subseteq G$인 것은 $\mathscr{E}_v(F) \subseteq \mathscr{E}_v(P) - \{\varepsilon(G)\}$, 곧 $\varepsilon(G) \notin \mathscr{E}_v(F)$와 같은 말이다. $F$를 품는 패싯은 $v$도 품으므로, (ii)의 전단사 $\varepsilon$은 $F$를 품는 패싯 전체를 $\mathscr{E}_v(P) - \mathscr{E}_v(F)$로 옮긴다. 이 집합의 원소는 $d - k$개이다. $F$를 $\mathscr{E}_v(F)$로, 이것을 여집합 $\mathscr{E}_v(P) - \mathscr{E}_v(F)$로, 다시 그것을 $\varepsilon$으로 되돌린 패싯의 집합으로 보내는 세 함수가 모두 전단사이므로 뒤 문장이 성립한다.

(iv) $k = \dim F$라 하자. [[faces-by-active-inequalities|등호로 정하는 면]]의 (4)에 의해 다포체 $F$의 면은 $F$에 포함되는 $P$의 면이다. $k = 0$이면 $F = \{v\}$이고 그 패싯은 $\emptyset$뿐이므로 $v$를 품는 패싯은 $0$개이다. $k \ge 1$이면 $v$를 품는 $F$의 모서리는 $\mathscr{E}_v(F)$의 원소이므로 (i)에 의해 $k$개이고, $F$에 (1)을 쓰면 $v$는 $F$의 단순 꼭짓점이다.

**(3)의 증명.** $d = 0$이면 $F = P$이고 패싯은 $\emptyset$뿐이므로 $F$를 품는 패싯은 $0$개이다. $d \ge 1$이라 하자. 다포체의 면의 (1)의 (ii)에 의해 $F$의 꼭짓점은 $P$의 꼭짓점이므로 $P$의 단순 꼭짓점이다. (2)의 (iv)에 의해 이것은 $F$의 단순 꼭짓점이다. 따라서 $F$는 단순 다포체이다. $F$의 꼭짓점 하나에 (2)의 (iii)을 쓰면 뒤 문장이 나온다.

**(4)의 증명.** (i) $d \ge 1$이므로 패싯은 공집합도 $P$도 아닌 면, 곧 진면이다. 따라서 첫째 조건에서 둘째 조건이 나온다. 거꾸로 모든 패싯이 기하적 단체라 하고 $F$를 진면이라 하자. [[facets-of-a-polytope|패싯]]의 (4)의 (i)에 의해 $F$를 품는 패싯 $G$가 있다. $F$는 $G$의 공집합이 아닌 면이므로, 단체, 정육면체, 교차다포체의 면의 (1)에 의해 $F = \operatorname{conv} B$인 $G$의 꼭짓점의 공집합이 아닌 집합 $B$가 있다. 기하적 단체의 (2)의 (ii)에 의해 $B$는 기하적으로 독립이므로 $F$는 기하적 단체이다. 둘째와 셋째 조건이 같은 것은, 패싯 $G$에 대하여 $\operatorname{ext} G = G \cap \operatorname{ext} P$이고 $\dim G + 1 = d$이므로 다포체의 (3)의 (ii)에서 나온다.

(ii) $F$는 기하적 단체이고 $\operatorname{ext} F = F \cap \operatorname{ext} P$이므로 다포체의 (3)의 (ii)에 의해 앞 문장이 성립한다. 단체, 정육면체, 교차다포체의 면의 (1)에 의해 $\operatorname{conv} B$는 $F$의 $|B| - 1$차원 면이고, 등호로 정하는 면의 (4)에 의해 $P$의 면이다.

**(5)의 증명.** (i) $\emptyset$은 $\mathscr{F}(P)$의 최소 원소, $P$는 최대 원소이므로 $\delta(P) = \emptyset$, $\delta(\emptyset) = P'$이다. $F$를 $P$의 면이라 하자. 면 순서격자의 (2)의 (ii)에 의해 $F$에서 $P$까지 $\lessdot$로 이은 길이 $d - \dim F$인 열이 있다. $\delta$는 $\mathscr{F}(P)$에서 거꾸로 된 순서를 준 $\mathscr{F}(P')$으로의 순서동형사상이므로, [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (5)의 (i)과 (ii)에 의해 이 열을 옮겨 거꾸로 적으면 $\emptyset$에서 $\delta(F)$까지 $\lessdot$로 이은 열이다. $P'$에 면 순서격자의 (2)의 (ii)를 쓰면 $\dim \delta(F) + 1 = d - \dim F$이다. $F = \emptyset$이면 $\dim P' = d$이다.

따라서 $\delta$는 $P$의 꼭짓점을 $P'$의 패싯으로, $P$의 패싯을 $P'$의 꼭짓점으로 일대일로 옮긴다. $v$가 $P$의 꼭짓점이고 $G$가 패싯이면 $\{v\} \subseteq G$인 것은 $\delta(G) \subseteq \delta(\{v\})$와 같은 말이다. 곧 $v$를 품는 $P$의 패싯의 수는 $P'$의 패싯 $\delta(\{v\})$에 드는 $P'$의 꼭짓점의 수와 같다. $P'$의 모든 패싯이 $\delta(\{v\})$ 꼴이므로, $P$가 단순 다포체인 것은 $P'$의 모든 패싯에 꼭짓점이 정확히 $d$개 드는 것과 같고, (4)의 (i)에 의해 $P'$이 단체 다포체인 것과 같다. $P'$과 $\delta$의 역함수에 이것을 쓰면 나머지 문장이 나온다. 끝 문장은 극쌍대의 (3)이다.

(ii) $\varphi : \mathscr{F}(P) \to \mathscr{F}(P')$이 순서동형사상이면 면 순서격자의 (4)의 (i)에 의해 $\varphi$는 차원을 지킨다. 따라서 $\varphi$는 꼭짓점을 꼭짓점으로, 패싯을 패싯으로 일대일로 옮기고 포함 관계를 지키므로, 꼭짓점 하나를 품는 패싯의 수와 패싯 하나에 드는 꼭짓점의 수를 지킨다. $d \ge 1$이면 (4)의 (i)에 의해 결론이 나온다. $d = 0$이면 두 다포체는 모두 한 점이고, 한 점은 진면이 없고 꼭짓점을 품는 패싯이 $0$개이므로 단체 다포체이면서 단순 다포체이다.

**(6)의 증명.** $P = \operatorname{conv} A$이고 $A$가 기하적으로 독립이며 $|A| = d + 1$이라 하자. 단체, 정육면체, 교차다포체의 면의 (1)에 의해 $P$의 면은 $B \subseteq A$에 대한 $\operatorname{conv} B$이다. $B \ne \emptyset$이면 이것은 기하적 단체이므로 $P$는 단체 다포체이다. 패싯은 $a \in A$에 대한 $\operatorname{conv}(A - \{a\})$이고, 이것이 $v \in A$를 품는 것은 $a \ne v$일 때이다. 그런 $a$는 $d$개이므로 $P$는 단순 다포체이다.

$d \le 1$이면 다포체의 (2)에 의해 $P$는 한 점이거나 두 점의 볼록 껍질이고, 기하적 단체의 (3)에 의해 기하적 단체이다. $d = 2$라 하자. 패싯은 $1$차원 다포체이므로 역시 기하적 단체이고, (4)의 (i)에 의해 $P$는 단체 다포체이다. $v$가 꼭짓점이면 [[two-step-intervals-of-the-face-lattice|두 단 구간의 네 원소]]의 (1)을 $\{v\}$와 $P$에 써서 $v$를 품는 패싯이 정확히 $2$개이다. 따라서 $P$는 단순 다포체이다.
:::

## 예시와 반례

:::example[정육면체와 교차다포체]
$d \ge 1$이라 합시다. [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (2)에 의해 $[0, 1]^d$의 패싯은 $x_i = 0$이나 $x_i = 1$로 정해지는 $2d$개입니다. 꼭짓점 $v$를 품는 것은 $i$마다 $x_i = v_i$인 하나씩, 모두 $d$개이므로 $[0, 1]^d$는 단순 다포체입니다. 그 항목의 (3)에 의해 $d$차원 교차다포체의 진면은 모두 기하적 단체이므로 교차다포체는 단체 다포체입니다.

$d \ge 3$이면 어느 쪽도 다른 성질을 갖지 않습니다. $[0, 1]^d$의 패싯에는 꼭짓점이 $2^{d-1}$개 들고 $2^{d-1} > d$입니다. 교차다포체의 꼭짓점 $e_1$을 품는 패싯은 나머지 좌표축의 부호를 고르는 $2^{d-1}$개입니다.
:::

:::example[한 꼭짓점만 단순하지 않은 각뿔]
$o = (0, 0, 1)$과 정사각형 $[0, 1]^2 \times \{0\}$의 볼록 껍질인 사각뿔은 $3$차원입니다. 밑면의 꼭짓점은 밑면 하나와 옆면 둘에 들므로 단순 꼭짓점입니다. 꼭대기 $o$는 옆면 넷에 들므로 단순 꼭짓점이 아닙니다. 이 각뿔은 단순 다포체가 아니고, 밑면이 삼각형이 아니므로 단체 다포체도 아닙니다. 그래도 밑면의 꼭짓점에서는 (2)를 그대로 쓸 수 있습니다.
:::

:::counterexample[단순하지 않은 꼭짓점에서 고른 두 모서리]
(2)의 (i)은 단순 꼭짓점이 아니면 성립하지 않을 수 있습니다. 예시 '한 꼭짓점만 단순하지 않은 각뿔'의 $o$에서 $(0, 0, 0)$과 $(1, 1, 0)$으로 가는 두 모서리를 고르면, 둘을 함께 품는 옆면이 없으므로 둘을 품는 면은 각뿔 전체뿐입니다. 고른 모서리는 $2$개인데 가장 작은 면은 $3$차원이고, 고르지 않은 두 모서리도 품습니다.
:::

:::counterexample[꼭짓점을 고른 것이 면이 아닌 경우]
(4)의 (ii)에서 $B$는 한 진면의 꼭짓점들이어야 합니다. 정팔면체 $\operatorname{conv}\{\pm e_1, \pm e_2, \pm e_3\}$은 단체 다포체이지만 $\operatorname{conv}\{e_1, -e_1\}$은 면이 아닙니다. 이 선분은 원점을 품고, 원점은 어떤 진면에도 들지 않기 때문입니다.
:::

## 확인 질문

:::check[4차원 단순 다포체의 꼭짓점을 품는 면]
$P$가 $4$차원 단순 다포체이고 $v$가 꼭짓점입니다. $v$를 품는 모서리, $2$차원 면, 패싯은 각각 몇 개입니까?

---

$4$개, $6$개, $4$개입니다. (2)의 (i)에 의해 $v$를 품는 $k$차원 면은 $v$를 품는 모서리 $4$개 가운데 $k$개를 고르는 방법과 하나씩 짝이 됩니다. $4$개에서 $1$개, $2$개, $3$개를 고르는 방법의 수가 $4$, $6$, $4$입니다.
:::

:::check[모서리와 패싯의 관계]
$P$가 $3$차원 단순 다포체이고 $E$가 모서리입니다. $E$의 한쪽 끝점 $v$를 품지만 $E$를 포함하지 않는 패싯은 몇 개입니까?

---

$1$개입니다. $v$를 품는 패싯은 $3$개이고, (2)의 (iii)에 의해 $E$를 품는 패싯은 $3 - 1 = 2$개입니다. (2)의 (ii)로도 같은 답이 나옵니다. $v$를 품는 패싯 가운데 $E$를 빠뜨리는 것은 꼭 하나입니다.
:::
