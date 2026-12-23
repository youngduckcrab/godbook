---
title: 동질 부분집합과 ω(G), α(G)
title_en: Homogeneous Sets and the Numbers ω(G) and α(G)
aliases: [쌍의 색칠, 동질 부분집합, 안정집합, 서로 인접한 꼭짓점의 집합, 여그래프, homogeneous set, monochromatic set, stable set, independent set, clique, clique number, independence number, complement graph]
kind: definition
field: combinatorics
msc: ["05D10", "05C69"]
level: undergrad
summary: "유한집합 V 의 원소 2개인 부분집합마다 색을 주는 함수에서, 안의 모든 쌍의 색이 같은 V 의 부분집합을 동질이라 한다. 그래프에서는 어느 두 꼭짓점도 인접하지 않은 집합을 안정집합이라 하고, 서로 인접한 꼭짓점의 집합과 안정집합의 가장 큰 크기를 ω(G), α(G) 로 쓴다. 두 색의 색칠과 그래프의 대응, 여그래프에서 두 수가 바뀌는 것, 부등식 ω(G) ≤ χ(G) 와 |V| ≤ χ(G)·α(G) 를 증명한다."
requires: [set, subset, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, even-and-odd, prime-number, well-ordering-principle, adding-or-removing-an-element, subset-of-finite-set, image-of-finite-set, disjoint-union-count, number-of-functions, binomial-coefficient, number-of-subsets-of-given-size, generalized-pigeonhole-principle, pigeonhole-examples, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, graph-coloring, bounds-for-chromatic-number]
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Graph Coloring, 소절 Cliques and Chromatic Number, source/s_graphs_color.ptx:150–170; A First Taste of Ramsey Theory, source/ch_probmeth.ptx:19–20, 37–38; Combinatorics and Graph Theory, source/s_intro_graph.ptx:45–47"
    checked: original
    note: "s_graphs_color.ptx:152–168 은 유도하는 부분그래프가 완전그래프와 동형인 꼭짓점의 집합을 clique 라 하고 'every pair of vertices in K are adjacent' 와 같은 말이라고 적으며, 가장 큰 clique 의 크기를 clique number, 기호 ω(G) 로 쓴다. 이 항목은 clique 라는 이름 대신 '서로 인접한 꼭짓점의 집합'이라 풀어 쓴다. 170 은 χ(G) ≥ ω(G) 가 'it is obvious' 라고 적는다((5)의 첫 부등식). s_ramsey_exercises.ptx:7 은 같은 부등식을 'basic inequality' 라 부른다. ch_probmeth.ptx:19 는 유도 부분그래프가 완전그래프이거나 independent set 이면 안의 모든 쌍이 같은 방식으로 행동한다고 말한다. 이 항목의 '동질'을 두 색으로 본 것이다. 예시 '꼭짓점 다섯인 사이클 모양 그래프'의 그래프는 같은 파일 37–38 이 크기 3 인 두 종류의 집합이 모두 없는 예로 드는 것이다. s_intro_graph.ptx:45–47 은 그림의 그래프에서 clique 와 independent set 을 하나씩 든다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.8 Graph Coloring, Definition 5.8.5, p.118; Definition 5.8.6 과 뒤 문단, Definition 5.8.8, p.119; Theorem 5.8.9, p.120; Exercises 5.1 의 1번, p.95"
    checked: original
    note: "Definition 5.8.5 는 어느 두 꼭짓점도 인접하지 않은 집합을 independent 라 하고, Definition 5.8.6 은 가장 큰 그런 집합의 크기를 independence number, 기호 α(G) 로 쓴다. 이 사이트에서 '독립'은 사건과 벡터에 쓰는 말이므로 '안정집합'이라 부른다. 5.8.6 뒤 문단은 1 ≤ α(G) ≤ n 이고, 변이 없는 그래프에서 α 가 n, 완전그래프에서 1 이라고 적는다((1)의 (iii), (iv)의 일부). Definition 5.8.8 은 K_m 이 G 의 부분그래프인 가장 큰 m 을 clique number 라 한다. Theorem 5.8.9 는 n/α ≤ χ 를 색마다의 꼭짓점 집합이 independent 라는 것으로 증명한다. (5)의 둘째 부등식이 그것이고, 이 항목은 나눗셈 없이 곱으로 적는다. Exercises 5.1 의 1번은 여그래프를 정의하고, 여그래프와 동형인 그래프를 묻는다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "Definition 2.3.2, p.15; Example 2.3.3 (c), p.16; Exercise 2.13, p.46; Definition 7.1.1 과 Remark 7.1.3, p.320"
    checked: original
    note: "Definition 7.1.1 은 다중그래프에서 어느 두 원소도 인접하지 않은 집합을 independent set 이라 하고, 뒤 문장은 'two elements' 가 서로 다른 두 원소만을 뜻하지 않는다고 적는다(출처의 그래프에는 고리가 있을 수 있다). 이 사이트의 그래프에서는 한 꼭짓점이 자신과 인접하지 않으므로 두 읽기가 같다. Definition 2.3.2 는 크기 3 인 두 집합을 triangle 과 anti-triangle 이라 부른다. Exercise 2.13 은 여그래프를 (V, P_2(V) ∖ E) 로 정의한다. Remark 7.1.3 은 올바른 색칠이라는 것이 색마다의 꼭짓점 집합이 independent set 이라는 것과 같다고 적는다. (5)의 증명이 쓰는 사실이다."
  - ref: gasarch-termination-and-ramsey
    loc: "부록 C.1, p.35; C.2 Notation, Definition C.2, p.36; Notation C.7, p.36–37"
    checked: original
    note: "출처는 변을 색칠한 완전그래프에서 안의 모든 변의 색이 같은 꼭짓점 집합을 homogeneous 라 부른다. 이름 '동질'은 이 말을 옮긴 것이다. Notation C.7 은 색칠을 원소 2개인 부분집합 전체의 집합 위의 함수로 적는데, 이 항목의 '쌍의 색칠'과 같다. C.1 은 다섯 사람 A, B, C, D, E 가운데 (A, B), (B, C), (C, D), (D, E), (E, A) 만 서로 아는 경우에 세 사람짜리 homogenous set 이 없다는 확인을 독자에게 맡긴다. 예시 '꼭짓점 다섯인 사이클 모양 그래프'와 같은 그래프이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
집합, 함수, 상과 역상은 [[set]], [[function]], [[image-and-preimage|상과 역상]]의 것이고, 유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다. 유한집합 $A$의 원소가 $2$개인 부분집합 전체의 집합 $\mathscr{P}_2(A)$는 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 것이다. 그래프, 인접, 이웃 집합 $\Gamma_G(v)$, 변이 없는 그래프, 완전그래프는 [[graph|그래프]]의 것이고, 동형사상은 [[graph-isomorphism|그래프의 동형]], 유도 부분그래프 $G[S]$는 [[subgraph|부분그래프]], 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이다.

**쌍의 색칠과 동질 부분집합.** $V$가 유한집합이고 $C$가 집합일 때 함수 $c : \mathscr{P}_2(V) \to C$를 $C$의 원소를 색으로 하는 $V$의 **쌍의 색칠**이라 한다. $A \subseteq V$이고 $j \in C$일 때 $A$가 $c$에 대하여 **색 $j$로 동질**(homogeneous)인 것은 정확히 모든 $e \in \mathscr{P}_2(A)$에서 $c(e) = j$일 때이다. 이것은 이웃한 두 변의 색이 다르기를 요구하는 올바른 변 색칠과 다른 말이다.

**서로 인접한 꼭짓점의 집합과 안정집합.** $G = (V, E)$가 그래프이고 $S \subseteq V$라 하자. $S$의 서로 다른 두 원소가 모두 $G$에서 인접하면 $S$를 $G$의 **서로 인접한 꼭짓점의 집합**(clique)이라 하고, $S$의 어느 서로 다른 두 원소도 $G$에서 인접하지 않으면 $S$를 $G$의 **안정집합**(stable set)이라 한다. 앞의 조건은 $\mathscr{P}_2(S) \subseteq E$와 같고, 뒤의 조건은 $\mathscr{P}_2(S) \cap E = \emptyset$과 같다. $G$의 서로 인접한 꼭짓점의 집합의 원소의 개수 가운데 가장 큰 것을 $\omega(G)$로, $G$의 안정집합의 원소의 개수 가운데 가장 큰 것을 $\alpha(G)$로 쓴다(둘이 정해진다는 것은 아래 (1)의 (ii)). 괄호 안에 그래프를 쓰는 $\omega(G)$는 확률공간의 표본점 $\omega$와 다른 기호이다.

**여그래프.** 그래프 $G = (V, E)$에 대하여 $\overline{G} = (V, \mathscr{P}_2(V) - E)$를 $G$의 **여그래프**(complement)라 한다. $\mathscr{P}_2(V) - E$의 원소는 모두 원소가 $2$개인 $V$의 부분집합이므로 $\overline{G}$는 그래프이고, 서로 다른 두 꼭짓점이 $\overline{G}$에서 인접하는 것은 정확히 $G$에서 인접하지 않을 때이다.

다음이 성립한다. 아래에서 $V$는 유한집합이고, (1)의 (ii)–(iv)와 (3)–(5)에서 $G = (V, E)$는 그래프이다.

1. (작은 집합과 두 수의 범위)
   - (i) $c : \mathscr{P}_2(V) \to C$가 쌍의 색칠이고 $A \subseteq V$라 하자. $|A| \le 1$이면 $A$는 모든 $j \in C$에 대하여 색 $j$로 동질이고, $|A| = 2$이면 $A$는 색 $c(A)$로 동질이다. $|A| \ge 2$이면 $A$가 색 $j$로 동질인 $j$는 많아야 하나이다. $A$가 색 $j$로 동질이고 $B \subseteq A$이면 $B$도 색 $j$로 동질이다.
   - (ii) $\omega(G)$와 $\alpha(G)$는 정해지고, $1 \le \omega(G) \le |V|$, $1 \le \alpha(G) \le |V|$이다.
   - (iii) $k$가 $0$ 이상인 정수일 때, 원소가 $k$개인 서로 인접한 꼭짓점의 집합이 있는 것은 정확히 $k \le \omega(G)$일 때이고, 원소가 $k$개인 안정집합이 있는 것은 정확히 $k \le \alpha(G)$일 때이다.
   - (iv) $\omega(G) = |V|$인 것과 $\alpha(G) = 1$인 것은 각각 정확히 $G$가 $V$ 위의 완전그래프일 때이고, $\alpha(G) = |V|$인 것과 $\omega(G) = 1$인 것은 각각 정확히 $E = \emptyset$일 때이다.
2. (두 색의 색칠과 그래프) $V \ne \emptyset$이라 하자. 쌍의 색칠 $c : \mathscr{P}_2(V) \to \{0, 1\}$에 대하여 $G_c = (V, c^{-1}(\{1\}))$은 그래프이다. $c$를 $G_c$로 보내는 것은 $V$의 쌍을 $0$과 $1$로 칠한 색칠 전체의 집합에서 꼭짓점 집합이 $V$인 그래프 전체의 집합으로의 전단사이다. $A \subseteq V$가 $c$에 대하여 색 $1$로 동질인 것은 정확히 $A$가 $G_c$의 서로 인접한 꼭짓점의 집합일 때이고, 색 $0$으로 동질인 것은 정확히 $A$가 $G_c$의 안정집합일 때이다.
3. (여그래프) $\overline{\overline{G}} = G$이다. $S \subseteq V$가 $\overline{G}$의 서로 인접한 꼭짓점의 집합인 것은 정확히 $G$의 안정집합일 때이고, $\overline{G}$의 안정집합인 것은 정확히 $G$의 서로 인접한 꼭짓점의 집합일 때이다. 따라서 $\omega(\overline{G}) = \alpha(G)$이고 $\alpha(\overline{G}) = \omega(G)$이다.
4. (동형과 유도 부분그래프)
   - (i) $G \cong G'$이면 $\omega(G) = \omega(G')$이고 $\alpha(G) = \alpha(G')$이다.
   - (ii) $S$가 $V$의 공집합이 아닌 부분집합이라 하자. $A \subseteq S$가 $G[S]$의 서로 인접한 꼭짓점의 집합인 것은 정확히 $G$의 서로 인접한 꼭짓점의 집합일 때이고, 안정집합도 같다. 따라서 $\omega(G[S]) \le \omega(G)$이고 $\alpha(G[S]) \le \alpha(G)$이다.
   - (iii) $v \in V$라 하자. $A \subseteq \Gamma_G(v)$가 서로 인접한 꼭짓점의 집합이면 $A \cup \{v\}$도 그렇고, $A \subseteq (V - \{v\}) - \Gamma_G(v)$가 안정집합이면 $A \cup \{v\}$도 안정집합이다. 두 경우 모두 $|A \cup \{v\}| = |A| + 1$이다. 따라서 $S \subseteq \Gamma_G(v)$이고 $S \ne \emptyset$이면 $\omega(G[S]) + 1 \le \omega(G)$이고, $S \subseteq (V - \{v\}) - \Gamma_G(v)$이고 $S \ne \emptyset$이면 $\alpha(G[S]) + 1 \le \alpha(G)$이다.
5. (채색수와의 관계) $\omega(G) \le \chi(G)$이고 $|V| \le \chi(G) \cdot \alpha(G)$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을 쓴다.
:::

:::english
Sets, functions, images and preimages are as in the entries on sets, functions, and images and preimages; finite sets and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements. The set $\mathscr{P}_2(A)$ of all $2$-element subsets of a finite set $A$ is as in the entry on the number of subsets of a given size. Graphs, adjacency, the neighbourhood $\Gamma_G(v)$, edgeless graphs and complete graphs are as in the entry on graphs; isomorphisms are as in the entry on isomorphism of graphs, the induced subgraph $G[S]$ as in the entry on subgraphs, and the chromatic number $\chi(G)$ as in the entry on vertex coloring and chromatic number.

**Colorings of pairs and homogeneous sets.** For a finite set $V$ and a set $C$, a function $c : \mathscr{P}_2(V) \to C$ is called a **coloring of the pairs** of $V$ with the elements of $C$ as colors. For $A \subseteq V$ and $j \in C$, the set $A$ is **homogeneous of color $j$** for $c$ exactly when $c(e) = j$ for every $e \in \mathscr{P}_2(A)$. This is different from a proper edge coloring, which requires adjacent edges to have different colors.

**Sets of pairwise adjacent vertices and stable sets.** Let $G = (V, E)$ be a graph and $S \subseteq V$. If any two different elements of $S$ are adjacent in $G$, then $S$ is called a **set of pairwise adjacent vertices** (clique) of $G$; if no two different elements of $S$ are adjacent in $G$, then $S$ is called a **stable set** of $G$. The former condition is the same as $\mathscr{P}_2(S) \subseteq E$ and the latter is the same as $\mathscr{P}_2(S) \cap E = \emptyset$. The greatest number of elements of a set of pairwise adjacent vertices of $G$ is denoted $\omega(G)$, and the greatest number of elements of a stable set of $G$ is denoted $\alpha(G)$ (they are defined by (1)(ii) below). The symbol $\omega(G)$, with a graph in the parentheses, is different from a sample point $\omega$ of a probability space.

**Complement.** For a graph $G = (V, E)$, the graph $\overline{G} = (V, \mathscr{P}_2(V) - E)$ is called the **complement** of $G$. All elements of $\mathscr{P}_2(V) - E$ are $2$-element subsets of $V$, so $\overline{G}$ is a graph, and two different vertices are adjacent in $\overline{G}$ exactly when they are not adjacent in $G$.

The following hold. Below, $V$ is a finite set, and in (1)(ii)–(iv) and (3)–(5) $G = (V, E)$ is a graph.

1. (Small sets and the range of the two numbers)
   - (i) Let $c : \mathscr{P}_2(V) \to C$ be a coloring of the pairs and $A \subseteq V$. If $|A| \le 1$, then $A$ is homogeneous of color $j$ for every $j \in C$; if $|A| = 2$, then $A$ is homogeneous of color $c(A)$. If $|A| \ge 2$, there is at most one $j$ for which $A$ is homogeneous of color $j$. If $A$ is homogeneous of color $j$ and $B \subseteq A$, then $B$ is homogeneous of color $j$.
   - (ii) $\omega(G)$ and $\alpha(G)$ are defined, and $1 \le \omega(G) \le |V|$, $1 \le \alpha(G) \le |V|$.
   - (iii) For an integer $k \ge 0$, there is a set of $k$ pairwise adjacent vertices exactly when $k \le \omega(G)$, and there is a stable set with $k$ elements exactly when $k \le \alpha(G)$.
   - (iv) Each of $\omega(G) = |V|$ and $\alpha(G) = 1$ holds exactly when $G$ is the complete graph on $V$, and each of $\alpha(G) = |V|$ and $\omega(G) = 1$ holds exactly when $E = \emptyset$.
2. (Two-colorings and graphs) Let $V \ne \emptyset$. For a coloring of the pairs $c : \mathscr{P}_2(V) \to \{0, 1\}$, $G_c = (V, c^{-1}(\{1\}))$ is a graph. Sending $c$ to $G_c$ is a bijection from the set of all colorings of the pairs of $V$ with $0$ and $1$ to the set of all graphs with vertex set $V$. A set $A \subseteq V$ is homogeneous of color $1$ for $c$ exactly when it is a set of pairwise adjacent vertices of $G_c$, and homogeneous of color $0$ exactly when it is a stable set of $G_c$.
3. (Complement) $\overline{\overline{G}} = G$. A set $S \subseteq V$ is a set of pairwise adjacent vertices of $\overline{G}$ exactly when it is a stable set of $G$, and it is a stable set of $\overline{G}$ exactly when it is a set of pairwise adjacent vertices of $G$. Hence $\omega(\overline{G}) = \alpha(G)$ and $\alpha(\overline{G}) = \omega(G)$.
4. (Isomorphisms and induced subgraphs)
   - (i) If $G \cong G'$, then $\omega(G) = \omega(G')$ and $\alpha(G) = \alpha(G')$.
   - (ii) Let $S$ be a nonempty subset of $V$. A set $A \subseteq S$ is a set of pairwise adjacent vertices of $G[S]$ exactly when it is one of $G$, and the same holds for stable sets. Hence $\omega(G[S]) \le \omega(G)$ and $\alpha(G[S]) \le \alpha(G)$.
   - (iii) Let $v \in V$. If $A \subseteq \Gamma_G(v)$ is a set of pairwise adjacent vertices, then so is $A \cup \{v\}$; if $A \subseteq (V - \{v\}) - \Gamma_G(v)$ is a stable set, then so is $A \cup \{v\}$. In both cases $|A \cup \{v\}| = |A| + 1$. Hence $\omega(G[S]) + 1 \le \omega(G)$ if $S \subseteq \Gamma_G(v)$ and $S \ne \emptyset$, and $\alpha(G[S]) + 1 \le \alpha(G)$ if $S \subseteq (V - \{v\}) - \Gamma_G(v)$ and $S \ne \emptyset$.
5. (Relation to the chromatic number) $\omega(G) \le \chi(G)$ and $|V| \le \chi(G) \cdot \alpha(G)$.

In the proofs we use, for the arithmetic and the order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L1)–(L3) of the statement of the well-ordering principle.
:::

## 직관

사람들이 모인 자리에서 두 사람씩 짝을 지어 "안다"와 "모른다"를 적는다고 합시다. 모든 쌍에 두 가지 표시 가운데 하나가 붙습니다. 이 표를 보는 방법이 두 가지 있습니다. 하나는 쌍마다 색을 주는 함수로 보는 것이고, 다른 하나는 "안다"가 붙은 쌍만 변으로 그린 그래프로 보는 것입니다. (2)는 두 방법이 같은 정보를 담는다는 것이고, 한 색으로만 이루어진 무리가 그래프에서는 서로 인접한 꼭짓점의 집합이거나 안정집합이라는 것입니다.

색으로 보면 두 색이 대등합니다. 그래프로 보면 변이 있는 쪽이 눈에 띄지만, 여그래프로 옮기면 두 쪽이 자리를 바꿉니다((3)). 그래서 한쪽에 대해 증명한 것은 다른 쪽에서도 성립합니다. 색이 셋 이상이면 그래프 하나로는 나타낼 수 없으므로 색칠로 말합니다.

원소가 하나이거나 없는 집합에는 쌍이 없어서 어떤 색으로든 동질입니다. 그래서 $\omega(G)$와 $\alpha(G)$는 늘 $1$ 이상이고, 그래프에 변이 하나도 없어도 $\omega(G) = 1$입니다.

(5)는 두 수가 채색수를 아래에서 받친다는 말입니다. 서로 인접한 꼭짓점은 모두 다른 색을 받아야 하고, 한 색을 받은 꼭짓점들은 안정집합이므로 $\alpha(G)$개를 넘지 못합니다. 색마다 많아야 $\alpha(G)$개를 맡으니 $\chi(G)$가지 색으로는 $\chi(G) \cdot \alpha(G)$개까지만 칠할 수 있습니다.

## 증명

:::idea
서로 인접한다는 것과 안정하다는 것을 $\mathscr{P}_2(S)$와 $E$의 포함 관계로 적으면, 부분집합으로 줄이기와 여그래프, 유도 부분그래프는 집합의 계산이 된다. 최댓값은 위로 유계인 정수의 집합의 최대 원소이고, (5)는 색마다의 꼭짓점 집합이 안정집합이라는 것에 비둘기집 원리를 쓴다.
:::

:::hint
(1)의 (iii)에서 원소가 $m$개인 집합에서 원소를 하나씩 빼면 $m$ 이하의 모든 크기가 나옵니다. 서로 인접한 꼭짓점의 집합과 안정집합은 원소를 빼도 그 성질을 잃지 않습니다.
:::

:::proof
이 증명에서 "부분집합의 개수의 (1)"은 [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)이다. $S \subseteq V$의 서로 다른 두 원소 $u$, $v$에 대하여 $\{u, v\} \in \mathscr{P}_2(S)$이고, [[graph|그래프]]의 (1)의 (i)과 (ii)에 의해 $\mathscr{P}_2(S)$의 원소는 모두 이 꼴이다. 인접의 정의에 의해 정의에서 말한 두 조건의 같음이 따른다. 또

(가) $B \subseteq A \subseteq V$이면 $\mathscr{P}_2(B) \subseteq \mathscr{P}_2(A)$이다. 따라서 서로 인접한 꼭짓점의 집합의 부분집합은 서로 인접한 꼭짓점의 집합이고, 안정집합의 부분집합은 안정집합이다.

**(1)의 증명.** (i) $|A| \le 1$이면 부분집합의 개수의 (1)에 의해 $\mathscr{P}_2(A) = \emptyset$이므로 확인할 $e$가 없다. $|A| = 2$라 하자. $e \in \mathscr{P}_2(A)$이면 $e \subseteq A$이고 $|e| = |A|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $e = A$이다. 곧 $\mathscr{P}_2(A) = \{A\}$이고, $A$는 색 $c(A)$로 동질이다. $|A| \ge 2$이면 단사 $\{1, 2\} \to A$가 있으므로([[number-of-elements-is-unique]]의 3) $A$에는 서로 다른 두 원소 $u$, $v$가 있고, $A$가 색 $j$로 동질이면 $j = c(\{u, v\})$이므로 $j$는 많아야 하나이다. 마지막 문장은 (가)이다.

(ii) $V \ne \emptyset$이므로 $v \in V$가 있고, $\mathscr{P}_2(\{v\}) = \emptyset$이므로 $\{v\}$는 서로 인접한 꼭짓점의 집합이면서 안정집합이다. 따라서 $G$의 서로 인접한 꼭짓점의 집합의 원소의 개수 전체의 집합은 $1$을 원소로 갖고, 유한집합의 부분집합의 1에 의해 그 원소는 모두 $|V|$ 이하이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소 $\omega(G)$가 있고 $1 \le \omega(G) \le |V|$이다. $\alpha(G)$도 같다.

(iii) 원소가 $k$개인 서로 인접한 꼭짓점의 집합이 있으면 최댓값의 정의에 의해 $k \le \omega(G)$이다. 거꾸로 $0 \le k \le \omega(G)$라 하고, $S$를 원소가 $\omega(G)$개인 서로 인접한 꼭짓점의 집합이라 하자. 부분집합의 개수의 (1)에 의해 $|\mathscr{P}_k(S)| = C(\omega(G), k)$이고, [[binomial-coefficient|이항계수]]의 (2)에 의해 이 수는 자연수이므로 원소가 $k$개인 $B \subseteq S$가 있다. (가)에 의해 $B$는 서로 인접한 꼭짓점의 집합이다. 안정집합도 같다.

(iv) $\omega(G) = |V|$이면 원소가 $|V|$개인 서로 인접한 꼭짓점의 집합 $S \subseteq V$가 있고, 유한집합의 부분집합의 2에 의해 $S = V$이다. 곧 $V$의 서로 다른 두 꼭짓점이 모두 인접하고, 그래프의 (4)의 (iii)에 의해 $G$는 $V$ 위의 완전그래프이다. 거꾸로 $G$가 완전그래프이면 같은 (iii)에 의해 $V$가 서로 인접한 꼭짓점의 집합이므로 $\omega(G) \ge |V|$이고, (ii)와 (L2)에 의해 같다. $\alpha(G) = |V|$인 것도 같은 방법으로 $V$가 안정집합인 것, 곧 $\mathscr{P}_2(V) \cap E = \emptyset$과 같다. $E \subseteq \mathscr{P}_2(V)$이므로 이것은 $E = \emptyset$과 같다.

(ii)와 (Z5), (Z1)에 의해 $\omega(G) \ne 1$인 것은 정확히 $2 \le \omega(G)$일 때이고, (iii)에 의해 이것은 정확히 원소가 $2$개인 서로 인접한 꼭짓점의 집합이 있을 때이다. $\mathscr{P}_2(S) = \{S\}$이므로 원소가 $2$개인 $S \subseteq V$가 그런 집합인 것은 정확히 $S \in E$일 때이다. 따라서 $\omega(G) = 1$인 것은 정확히 $E = \emptyset$일 때이다. 마찬가지로 $\alpha(G) = 1$인 것은 정확히 $E$에 속하지 않는 $S \in \mathscr{P}_2(V)$가 없을 때, 곧 $V$의 서로 다른 두 꼭짓점이 모두 인접할 때이고, 이것은 $G$가 $V$ 위의 완전그래프인 것과 같다.

**(2)의 증명.** $c^{-1}(\{1\}) \subseteq \mathscr{P}_2(V)$이므로 $G_c$는 그래프이다. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (5)의 (i)에 의해 $g$를 $g^{-1}(\{1\})$로 보내는 것은 $\{0, 1\}^{\mathscr{P}_2(V)}$에서 $\mathscr{P}(\mathscr{P}_2(V))$로의 전단사이다. 그래프의 (4)의 (ii)에 의해 꼭짓점 집합이 $V$인 그래프는 정확히 $E \subseteq \mathscr{P}_2(V)$인 $(V, E)$이므로 둘째 문장이 따른다. $A$가 색 $1$로 동질이라는 것은 $\mathscr{P}_2(A) \subseteq c^{-1}(\{1\})$이라는 것이고, $c$의 값은 $0$이나 $1$이므로 색 $0$으로 동질이라는 것은 $\mathscr{P}_2(A) \cap c^{-1}(\{1\}) = \emptyset$이라는 것이다.

**(3)의 증명.** $E \subseteq \mathscr{P}_2(V)$이므로 $\mathscr{P}_2(V) - (\mathscr{P}_2(V) - E) = E$이고, $\overline{\overline{G}} = G$이다. $\mathscr{P}_2(S) \subseteq \mathscr{P}_2(V)$이므로 $\mathscr{P}_2(S) \subseteq \mathscr{P}_2(V) - E$인 것은 정확히 $\mathscr{P}_2(S) \cap E = \emptyset$일 때이다. 이것이 첫째 같음이고, 이것을 $\overline{G}$에 쓰면 둘째 같음이다. 최댓값을 견주면 마지막 두 등식이 나온다.

**(4)의 증명.** (i) $f : V \to V'$을 $G$에서 $G' = (V', E')$으로의 동형사상이라 하자. $S \subseteq V$가 서로 인접한 꼭짓점의 집합이면, $f(S)$의 서로 다른 두 원소는 $S$의 서로 다른 두 원소 $u$, $v$로 $f(u)$, $f(v)$로 쓸 수 있고, $\{u, v\} \in E$이므로 $\{f(u), f(v)\} \in E'$이다. $f$가 단사이므로 [[image-of-finite-set|유한집합의 상]]의 2에 의해 $|f(S)| = |S|$이다. 따라서 $\omega(G) \le \omega(G')$이다. 동형사상에서는 $\{u, v\} \notin E$이면 $\{f(u), f(v)\} \notin E'$이므로 같은 방법으로 $\alpha(G) \le \alpha(G')$이다. [[graph-isomorphism|그래프의 동형]]의 (3)의 (ii)에 의해 $f^{-1}$은 $G'$에서 $G$로의 동형사상이므로 거꾸로 된 부등식도 성립하고, (L2)에 의해 등호이다.

(ii) $G[S]$의 변 집합은 $E_S = \{e \in E : e \subseteq S\}$이다. $A \subseteq S$이면 $\mathscr{P}_2(A)$의 원소는 모두 $S$의 부분집합이므로 $\mathscr{P}_2(A) \cap E_S = \mathscr{P}_2(A) \cap E$이고, $\mathscr{P}_2(A) \subseteq E_S$인 것은 정확히 $\mathscr{P}_2(A) \subseteq E$일 때이다. 두 부등식은 최댓값의 정의에서 나온다.

(iii) 두 경우 모두 $v \notin A$이다. 앞의 경우는 그래프의 (2)의 (i)에 의한 것이다. 따라서 [[adding-or-removing-an-element]]의 (a)에 의해 $|A \cup \{v\}| = |A| + 1$이다. $A \cup \{v\}$의 서로 다른 두 원소는 둘 다 $A$에 속하거나, $v$와 어떤 $a \in A$이다. 첫째 경우에 앞의 두 원소는 가정에 의해 인접하고 $v$와 $a$는 $a \in \Gamma_G(v)$이므로 인접한다. 둘째 경우에 앞의 두 원소는 인접하지 않고 $v$와 $a$는 $a \notin \Gamma_G(v)$이므로 인접하지 않는다. $S \subseteq \Gamma_G(v)$이고 $S \ne \emptyset$이면 $A$를 원소가 $\omega(G[S])$개인 $G[S]$의 서로 인접한 꼭짓점의 집합으로 잡는다. (ii)에 의해 $A$는 $G$에서도 그런 집합이므로 $\omega(G) \ge |A \cup \{v\}| = \omega(G[S]) + 1$이다. $\alpha$도 같다.

**(5)의 증명.** $S$를 원소가 $\omega(G)$개인 서로 인접한 꼭짓점의 집합이라 하자. (1)의 (ii)에 의해 $S \ne \emptyset$이므로 [[bounds-for-chromatic-number|채색수의 어림]]의 (2)에 의해 $\chi(G) \ge |S| = \omega(G)$이다.

$k = \chi(G)$라 하고 $c : V \to \{1, \dots, k\}$를 $G$의 올바른 $k$-색칠이라 하자. [[graph-coloring|꼭짓점 색칠과 채색수]]의 (3)에 의해 모든 $j \in \{1, \dots, k\}$에서 $c^{-1}(\{j\})$는 안정집합이므로 $|c^{-1}(\{j\})| \le \alpha(G)$이다. $\{1, \dots, k\}$는 원소를 $k$개 가지므로 [[generalized-pigeonhole-principle|일반화한 비둘기집 원리]]의 (2)에 의해 $|V| \le \alpha(G) \cdot k$이다.
:::

## 예시와 반례

:::example[꼭짓점 다섯인 사이클 모양 그래프]
$V = \{1, 2, 3, 4, 5\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 5\}, \{5, 1\}\}$인 그래프 $G$를 봅시다. [[pigeonhole-examples|비둘기집 원리의 예]]의 (4)의 색칠은 $V$의 쌍 $\{x, y\}$($x < y$)에 $y - x$가 $1$이나 $4$이면 $1$을, 아니면 $0$을 주므로 (2)의 $G_c$가 바로 $G$입니다. 그 (4)는 세 쌍의 색이 모두 같은 세 원소가 없다는 것이므로, 원소가 $3$개인 서로 인접한 꼭짓점의 집합도 원소가 $3$개인 안정집합도 없습니다. $\{1, 2\} \in E$이고 $\{1, 3\} \notin E$이므로 (1)의 (iii)에 의해 $\omega(G) = \alpha(G) = 2$입니다.

(5)에 넣으면 $5 \le \chi(G) \cdot 2$이므로 $\chi(G) \ge 3$입니다. $\omega(G) = 2$만으로는 얻지 못하는 어림입니다.
:::

:::example[떨어진 두 조각으로 된 그래프]
$V = \{1, 2, 3, 4, 5\}$, $E = \{\{1, 2\}, \{2, 3\}, \{1, 3\}, \{4, 5\}\}$인 그래프 $G$에서 $\{1, 2, 3\}$은 서로 인접한 꼭짓점의 집합입니다. $4$와 $5$는 $1, 2, 3$ 가운데 어느 것과도 인접하지 않으므로 원소가 $4$개인 그런 집합은 없고, $\omega(G) = 3$입니다. 안정집합은 $\{1, 2, 3\}$에서 많아야 하나, $\{4, 5\}$에서 많아야 하나를 가지므로 $\alpha(G) = 2$이고, $\{1, 4\}$가 그 크기의 안정집합입니다. 여그래프 $\overline{G}$의 변은 $\{1, 2, 3\}$의 꼭짓점과 $\{4, 5\}$의 꼭짓점을 잇는 여섯 개이고, (3)에 의해 $\omega(\overline{G}) = 2$, $\alpha(\overline{G}) = 3$입니다.
:::

:::counterexample[ω 와 채색수가 다른 그래프]
(5)의 $\omega(G) \le \chi(G)$에서 등호는 성립하지 않을 수 있습니다. 위의 꼭짓점 다섯인 사이클 모양 그래프에서는 $\omega(G) = 2$이지만 $\chi(G) \ge 3$입니다. 둘째 부등식도 이 그래프에서 등호가 아닙니다. $\chi(G) \cdot \alpha(G) \ge 6$이고 $|V| = 5$이기 때문입니다.
:::

## 확인 질문

:::check[꼭짓점이 1개인 그래프의 두 수는 얼마인가?]
$\omega(G) = \alpha(G) = 1$입니다. (1)의 (ii)에 의해 두 수는 $1$ 이상 $|V| = 1$ 이하입니다. 이 그래프는 변이 없는 그래프이면서 완전그래프이므로 (1)의 (iv)의 네 경우에 모두 들어맞습니다.
:::

:::check[두 수의 합이 꼭짓점의 개수보다 2 이상 클 수 있는가?]
없습니다. $S$를 서로 인접한 꼭짓점의 집합, $T$를 안정집합이라 합시다. $S \cap T$에 서로 다른 두 원소가 있으면 그 둘은 인접하면서 인접하지 않으므로 $|S \cap T| \le 1$입니다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 3에 의해 $|S| + |T| = |S \cup T| + |S \cap T| \le |V| + 1$입니다. $|S| = \omega(G)$, $|T| = \alpha(G)$로 잡으면 $\omega(G) + \alpha(G) \le |V| + 1$입니다. 완전그래프와 변이 없는 그래프에서는 등호가 성립합니다.
:::

:::check[부분그래프로 줄이면 α 도 줄어드는가?]
그렇지 않을 수 있습니다. (4)의 (ii)는 유도 부분그래프에 대한 것입니다. $K_2 = (\{1, 2\}, \{\{1, 2\}\})$에서 변을 지운 $(\{1, 2\}, \emptyset)$은 $K_2$의 부분그래프이지만, $\alpha(K_2) = 1$이고 지운 그래프에서는 $2$입니다. 반면 $\omega$는 아무 부분그래프로 옮겨도 커지지 않습니다. 부분그래프에서 인접한 두 꼭짓점은 원래 그래프에서도 인접하기 때문입니다.
:::
