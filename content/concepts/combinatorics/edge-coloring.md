---
title: 변 색칠과 변 채색수
title_en: Edge Coloring and Edge Chromatic Number
aliases: [변 색칠, 올바른 변 색칠, k-변 색칠, 변 채색수, 빠진 색, edge coloring, proper edge coloring, k-edge-coloring, edge chromatic number, chromatic index]
kind: definition
field: combinatorics
msc: ["05C15"]
level: undergrad
summary: 그래프의 변마다 1 부터 k 까지의 정수 하나를 색으로 주는 함수를 k-변 색칠이라 하고, 꼭짓점을 공유하는 서로 다른 두 변의 색이 늘 다르면 올바르다고 한다. 올바른 k-변 색칠이 있는 가장 작은 0 이상의 정수 k 를 변 채색수라 한다. 같은 색의 변은 매칭을 이루고, 한 꼭짓점에 붙은 변의 색은 모두 달라 최대 차수가 변 채색수 이하이며, 변 채색수가 0 인 것은 정확히 변이 없을 때이다. 모든 꼭짓점의 차수가 k 인 그래프의 올바른 k-변 색칠에서는 색마다 변이 완전 매칭을 이룬다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, inverse-function, adding-or-removing-an-element, finite-set, pigeonhole-principle, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, number-of-functions, counting-by-fibres, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, bounds-for-chromatic-number, graph-coloring, matching-and-hall-theorem]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.5 Coloring, 소절 Coloring Edges 의 정의 문단 source/sec_gt-coloring.ptx:627–643, Example 2.5.8 (645–695)과 뒤 문단 696–707, Theorem 2.5.9 (Vizing's Theorem, 709–718)와 뒤 문단 720–735; 2.5 Reading Questions 의 둘째 물음 (786–794); 2.5 Additional Exercises 7번 (a) (source/exercises/gt-coloring.ptx:280–307)"
    checked: original
    note: "출처 627–643 은 한 꼭짓점에 붙은 두 변을 인접한 변으로 보고 인접한 변의 색이 다르게 변을 칠하는 데 필요한 가장 작은 색의 개수를 chromatic index 라 하며 χ′(G) 로 쓴다. 이 사이트는 이 수를 '변 채색수'라 부르고 기호를 두지 않는다. 출처 703–704 는 χ′(G) ≥ Δ(G) 가 확실하다고 적는다((4)의 (i)). Example 2.5.8 의 풀이는 차수가 5 인 꼭짓점이 있으므로 K_6 에 색이 5 개 이상 필요하다고 적는다((4)의 (i)과 같은 논법). 직관의 경기 일정 비유는 Example 2.5.8 의 체스 대회와 같은 발상이다(출처는 선수를 꼭짓점, 대국을 변, 시간을 색으로 둔다). Additional Exercises 7번 (a)는 다섯 팀이 서로 한 번씩 경기하고 한 팀은 하루에 많아야 한 경기를 치를 때 필요한 가장 적은 날수를 묻고, 힌트는 팀을 꼭짓점, 경기를 변으로 두라고 한다. 직관의 경기 일정 비유와 같은 상황이다. 출처는 색칠을 함수로 쓰지 않고, 변이 없는 그래프와 0 색을 따로 말하지 않는다. Theorem 2.5.9 는 모든 그래프의 χ′(G) 가 Δ(G) 이거나 Δ(G) + 1 이라고 진술하고 증명을 싣지 않는다. 이 사이트는 이 정리를 증명하지 않는다. Reading Questions 의 둘째 물음은 chromatic number 와 chromatic index 의 차이를 설명하라고 하고, 확인 질문 '변이 없는 그래프의 변 채색수와 채색수는 각각 얼마인가?'가 그 차이를 하나의 그래프에서 본다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "6.6 Vizing's theorem, Definition 6.6.1, Theorem 6.6.2 와 뒤의 두 remark (p.317), 각주 103 (p.317) (g.txt:15241–15276); 8.1 Introduction, Example 8.1.5 (c)와 Example 8.1.6, p.340 (g.txt:16426–16429, 16447–16451); 8.6 Regular bipartite graphs, Example 8.6.2, p.354 (g.txt:17115–17117)"
    checked: original
    note: "Definition 6.6.1 은 다중그래프 G 와 k ∈ ℕ(이 책의 ℕ 은 0 을 품는다, g.txt:360)에 대하여 함수 f : E → {1, 2, …, k} 를 k-edge-coloring 이라 하고, 끝점을 공유하는 서로 다른 두 변의 색이 같지 않을 때 proper 라 한다. 이 항목의 k-변 색칠과 올바름은 이것을 단순 그래프에 둔 것이고, k = 0 을 허락하는 것도 같다. 각주 103 은 Schrijver 의 글에서 χ′(G) 가 올바른 k-edge-coloring 이 있는 가장 작은 k ∈ ℕ 을 뜻한다고 적는다(이 항목의 변 채색수의 정의와 같은 꼴). Theorem 6.6.2(비징 정리)는 꼭짓점이 하나 이상인 단순 그래프에 올바른 (α + 1)-edge-coloring 이 있다고 진술하고(α 는 최대 차수) 증명은 다른 문헌에 맡긴다. 이 사이트는 이 정리를 증명하지 않는다. 뒤의 첫 remark 는 α + 1 을 일반적으로 줄일 수 없는 예로 길이가 홀수인 사이클 그래프 C_n 을 들고, 반례 'K₃ 의 변 채색수와 최대 차수'는 그 n = 3 인 경우이다. Example 8.1.5 (c)와 Example 8.1.6 은 매칭의 변 하나가 꼭짓점을 정확히 둘 덮으므로 매칭 M 이 덮는 꼭짓점이 2|M| 개이고, 꼭짓점의 개수가 홀수인 그래프에는 완전 매칭이 없다고 적는다. (3)의 (ii)와 같은 내용이다. Example 8.6.2 는 1-정칙 그래프의 변 전체가 완전 매칭이라고 적는다. (6)의 k = 1 인 경우이고, 확인 질문 '변이 {1, 2}, {3, 4} 둘뿐인 꼭짓점 넷의 그래프에서 변 채색수는?'의 그래프가 그런 그래프이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(출처 주장 검색, 경계값). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 붙은 변은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]]의 것이고, 부분그래프는 [[subgraph|부분그래프]]의 것이다. 매칭과 완전 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이다. 함수, 역상, 단사, 전단사, 제한 $f|_X$는 [[function]], [[image-and-preimage|상과 역상]], [[injective-surjective-bijective|단사, 전사, 전단사]], [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이고, $\{1, \dots, n\}$과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이다.

**변 색칠.** $G = (V, E)$가 그래프이고 $k \ge 0$이 정수라 하자. 함수 $c : E \to \{1, \dots, k\}$를 $G$의 **$k$-변 색칠**($k$-edge-coloring)이라 하고, $c(e)$를 변 $e$의 **색**이라 한다. $k$-변 색칠 $c$가 **올바르다**(proper)는 것은 정확히 $e \ne e'$이고 $e \cap e' \ne \emptyset$인 모든 $e, e' \in E$에서 $c(e) \ne c(e')$일 때, 곧 꼭짓점을 공유하는 서로 다른 두 변의 색이 늘 다를 때이다. $v \in V$이고 $j \in \{1, \dots, k\}$일 때, $v$에 붙은 어느 변의 색도 $j$가 아니면 $j$를 $c$에서 $v$에 **빠진 색**(missing color)이라 한다.

**변 채색수.** 아래 (1)에 의해 $G$의 올바른 $k$-변 색칠이 있는 정수 $k \ge 0$이 있다. 그런 정수 $k$ 전체의 집합의 최소 원소를 $G$의 **변 채색수**(edge chromatic number)라 한다. 이 수에는 기호를 두지 않는다. [[graph-coloring|꼭짓점 색칠과 채색수]]의 $k$-색칠과 달리 여기서는 $k = 0$을 허락한다. $\{1, \dots, 0\} = \emptyset$이므로 $0$-변 색칠은 $E$에서 $\emptyset$으로의 함수이고, 그런 함수는 정확히 $E = \emptyset$일 때 있다(아래 (5)). 따라서 $E \ne \emptyset$이면 $k$-변 색칠의 $k$는 자연수이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (존재와 범위) $m = |E|$라 하면 전단사 $h : E \to \{1, \dots, m\}$이 있고, 그런 $h$는 모두 $G$의 올바른 $m$-변 색칠이다. 따라서 변 채색수가 정해지고 $0 \le (\text{변 채색수}) \le |E|$이다.
2. (색의 개수를 늘리기) $c$가 $G$의 올바른 $k$-변 색칠이고 $k'$이 $k \le k'$인 정수이면, 공역을 $\{1, \dots, k'\}$으로 선언한 $c$는 $G$의 올바른 $k'$-변 색칠이다. 따라서 정수 $k \ge 0$에 대하여 $G$의 올바른 $k$-변 색칠이 있는 것은 정확히 $k$가 $G$의 변 채색수 이상일 때이다.
3. (같은 색의 변)
   - (i) $k$-변 색칠 $c$가 올바른 것은 정확히 모든 $j \in \{1, \dots, k\}$에서 역상 $c^{-1}(\{j\})$가 $G$의 매칭일 때이다.
   - (ii) $M$이 $G$의 매칭이면, $M$의 어떤 변에 속하는 꼭짓점 전체의 집합 $U = \{v \in V : v \in e\text{인 } e \in M\text{이 있다}\}$는 원소를 $2|M|$개 갖는다. 따라서 $2|M| \le |V|$이다. $M$이 완전 매칭이면 $U = V$이고 $|V| = 2|M|$이므로 $|V|$는 짝수이다.
4. (한 꼭짓점에 붙은 변) $c$가 $G$의 올바른 $k$-변 색칠이고 $v \in V$이며 $I = \{e \in E : v \in e\}$라 하자.
   - (i) $c$는 $I$ 위에서 단사이다. 따라서 상 $c(I)$는 원소를 $\deg_G(v)$개 갖고 $\deg_G(v) \le k$이다. 특히 $\Delta(G) \le k$이고, $\Delta(G)$는 $G$의 변 채색수 이하이다.
   - (ii) $\deg_G(v) < k$이면 $c$에서 $v$에 빠진 색이 있다.
   - (iii) $\deg_G(v) = k$이면 $c(I) = \{1, \dots, k\}$이다. 곧 $1 \le j \le k$인 모든 정수 $j$에서 $v$에 붙은 변 가운데 색이 $j$인 것이 정확히 하나 있고, $v$에 빠진 색은 없다.
5. (변이 없는 그래프) $G$의 변 채색수가 $0$인 것은 정확히 $E = \emptyset$일 때이다. $E = \emptyset$이면 모든 정수 $k \ge 0$에서 빈 함수 $\emptyset$이 $G$의 올바른 $k$-변 색칠이고, 그것이 하나뿐인 $k$-변 색칠이다.
6. (차수가 모두 같을 때) $k \ge 0$이 정수이고 모든 $v \in V$에서 $\deg_G(v) = k$이며 $c$가 $G$의 올바른 $k$-변 색칠이라 하자. 그러면 $1 \le j \le k$인 모든 정수 $j$에서 $c^{-1}(\{j\})$는 $G$의 완전 매칭이다. 특히 $k \ge 1$이면 $|V|$는 짝수이다.
7. (부분그래프) $H = (V', E')$이 $G$의 부분그래프이고 $c$가 $G$의 올바른 $k$-변 색칠이면 제한 $c|_{E'}$은 $H$의 올바른 $k$-변 색칠이다. 따라서 $H$의 변 채색수는 $G$의 변 채색수 이하이다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1), (L2)와 그 항목의 3(아래로 유계인 정수의 집합의 최소 원소)을 쓴다. 정수끼리의 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and incident edges are as in the entry on graphs, the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma, the maximum degree $\Delta(G)$ is as in the entry on bounds for the chromatic number, and subgraphs are as in the entry on subgraphs. Matchings and perfect matchings are as in the entry on matchings and Hall's theorem. Functions, preimages, injections, bijections and the restriction $f|_X$ are as in the entries on functions, images and preimages, injections, surjections and bijections, and adding or removing an element; $\{1, \dots, n\}$ and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements.

**Edge colorings.** Let $G = (V, E)$ be a graph and $k \ge 0$ an integer. A function $c : E \to \{1, \dots, k\}$ is called a **$k$-edge-coloring** of $G$, and $c(e)$ is called the **color** of the edge $e$. A $k$-edge-coloring $c$ is **proper** exactly when $c(e) \ne c(e')$ for all $e, e' \in E$ with $e \ne e'$ and $e \cap e' \ne \emptyset$, that is, exactly when two distinct edges sharing a vertex always have different colors. For $v \in V$ and $j \in \{1, \dots, k\}$, if no edge incident to $v$ has color $j$, then $j$ is called a **missing color** at $v$ in $c$.

**Edge chromatic number.** By (1) below there is an integer $k \ge 0$ for which $G$ has a proper $k$-edge-coloring. The least element of the set of all such integers $k$ is called the **edge chromatic number** of $G$. We use no symbol for this number. Unlike the $k$-colorings of the entry on vertex coloring and the chromatic number, here $k = 0$ is allowed. Since $\{1, \dots, 0\} = \emptyset$, a $0$-edge-coloring is a function from $E$ to $\emptyset$, and such a function exists exactly when $E = \emptyset$ ((5) below). Hence, if $E \ne \emptyset$, the $k$ of a $k$-edge-coloring is a natural number.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Existence and range) If $m = |E|$, then there is a bijection $h : E \to \{1, \dots, m\}$, and every such $h$ is a proper $m$-edge-coloring of $G$. Hence the edge chromatic number is defined and $0 \le (\text{edge chromatic number}) \le |E|$.
2. (Enlarging the number of colors) If $c$ is a proper $k$-edge-coloring of $G$ and $k'$ is an integer with $k \le k'$, then $c$, with codomain declared to be $\{1, \dots, k'\}$, is a proper $k'$-edge-coloring of $G$. Hence, for an integer $k \ge 0$, $G$ has a proper $k$-edge-coloring exactly when $k$ is at least the edge chromatic number of $G$.
3. (Edges of one color)
   - (i) A $k$-edge-coloring $c$ is proper exactly when for every $j \in \{1, \dots, k\}$ the preimage $c^{-1}(\{j\})$ is a matching of $G$.
   - (ii) If $M$ is a matching of $G$, then the set $U = \{v \in V : v \in e \text{ for some } e \in M\}$ of all vertices lying in some edge of $M$ has $2|M|$ elements. Hence $2|M| \le |V|$. If $M$ is a perfect matching, then $U = V$ and $|V| = 2|M|$, so $|V|$ is even.
4. (Edges at one vertex) Let $c$ be a proper $k$-edge-coloring of $G$, let $v \in V$ and let $I = \{e \in E : v \in e\}$.
   - (i) $c$ is injective on $I$. Hence the image $c(I)$ has $\deg_G(v)$ elements and $\deg_G(v) \le k$. In particular $\Delta(G) \le k$, and $\Delta(G)$ is at most the edge chromatic number of $G$.
   - (ii) If $\deg_G(v) < k$, then there is a missing color at $v$ in $c$.
   - (iii) If $\deg_G(v) = k$, then $c(I) = \{1, \dots, k\}$. That is, for every integer $j$ with $1 \le j \le k$ exactly one edge incident to $v$ has color $j$, and there is no missing color at $v$.
5. (Edgeless graphs) The edge chromatic number of $G$ is $0$ exactly when $E = \emptyset$. If $E = \emptyset$, then for every integer $k \ge 0$ the empty function $\emptyset$ is a proper $k$-edge-coloring of $G$, and it is the only $k$-edge-coloring.
6. (All degrees equal) Let $k \ge 0$ be an integer such that $\deg_G(v) = k$ for all $v \in V$, and let $c$ be a proper $k$-edge-coloring of $G$. Then for every integer $j$ with $1 \le j \le k$ the set $c^{-1}(\{j\})$ is a perfect matching of $G$. In particular, if $k \ge 1$, then $|V|$ is even.
7. (Subgraphs) If $H = (V', E')$ is a subgraph of $G$ and $c$ is a proper $k$-edge-coloring of $G$, then the restriction $c|_{E'}$ is a proper $k$-edge-coloring of $H$. Hence the edge chromatic number of $H$ is at most that of $G$.

In the proofs we use, for the order of integers, (Z1) of the entry on prime numbers and the arithmetic laws, (Z5)–(Z7), (L1), (L2) and item 3 (a least element of a nonempty set of integers bounded below) of the statement of the well-ordering principle. That a product of integers is an integer is the fact accepted in the entry on even and odd integers.
:::

## 직관

여러 팀이 서로 경기를 치르는 일정을 짜는 일을 떠올려 봅시다. 팀이 꼭짓점, 치를 경기가 변, 경기를 치르는 날이 색입니다. 한 팀이 하루에 두 경기를 치를 수 없다는 조건이 "꼭짓점을 공유하는 두 변의 색이 다르다"는 조건이고, 변 채색수는 모든 경기를 치르는 데 필요한 가장 적은 날수입니다. 같은 날 열리는 경기들은 서로 팀이 겹치지 않으므로, 한 색의 변들은 매칭을 이룹니다((3)).

한 팀이 치를 경기가 $d$개이면 그 팀의 경기는 모두 다른 날에 열려야 하므로 날이 적어도 $d$일 필요합니다. 그래서 최대 차수는 변 채색수 이하입니다((4)의 (i)). 날이 차수보다 많으면 그 팀이 쉬는 날, 곧 빠진 색이 남습니다((4)의 (ii)). 모든 팀의 경기 수가 날수와 같으면 어느 팀도 쉬는 날이 없으므로, 날마다 모든 팀이 한 경기씩 치르고 그날의 경기가 완전 매칭이 됩니다((6)).

꼭짓점 색칠과 달리 경기가 하나도 없으면 날이 하루도 필요 없습니다. 그래서 변 채색수는 $0$일 수 있고, 그것은 정확히 변이 없을 때입니다((5)). 꼭짓점 색칠에서는 꼭짓점이 늘 있으므로 채색수가 $1$ 이상이었습니다.

## 증명

:::idea
(1)은 변마다 다른 색을 주는 색칠이고, 변 채색수는 아래로 유계인 정수의 집합의 최소 원소이다. (3)은 정의를 색마다 다시 읽은 것과, 매칭의 변들이 서로소인 원소 $2$개짜리 집합이라는 것으로 하는 셈이다. (4)는 한 꼭짓점에 붙은 변들이 서로 꼭짓점을 공유한다는 것이고, (6)은 (4)의 (iii)을 모든 꼭짓점에 쓴 것이다.
:::

:::hint
(4)의 (i)에서 $I$의 서로 다른 두 변은 모두 $v$를 품으므로 교집합이 공집합이 아닙니다. 그 다음은 단사인 함수의 상의 원소의 개수입니다.
:::

:::hint
(6)에서 $c^{-1}(\{j\})$가 완전 매칭이라는 것은, 모든 꼭짓점 $v$에 색이 $j$인 변이 붙어 있다는 것과 (3)의 (i)입니다.
:::

:::proof
**(1)의 증명.** $E$는 유한집합이고([[graph|그래프]]의 (2)의 (iv)) 원소를 $m$개 가지므로 [[finite-set]]의 정의에 의해 전단사 $g : \{1, \dots, m\} \to E$가 있고, [[finite-set]]의 (F3)에 의해 $h = g^{-1} : E \to \{1, \dots, m\}$은 전단사이다. 이런 전단사 $h$를 아무것이나 잡자. $e, e' \in E$이고 $e \ne e'$이면 $h$가 단사이므로 $h(e) \ne h(e')$이다. 따라서 $h$는 올바른 $m$-변 색칠이다. 그러므로 올바른 $k$-변 색칠이 있는 정수 $k \ge 0$ 전체의 집합 $K$는 $m$을 원소로 가져 공집합이 아니고, $0$으로 아래로 유계이므로 [[well-ordering-principle|정렬 원리]]의 3에 의해 최소 원소가 있다. 그 최소 원소가 변 채색수이고, $K$의 원소이므로 $0$ 이상이며, $m \in K$이므로 $m$ 이하이다.

**(2)의 증명.** $1 \le j \le k$이면 (Z6)에 의해 $j \le k'$이므로 $\{1, \dots, k\} \subseteq \{1, \dots, k'\}$이고, $c$의 모든 값이 $\{1, \dots, k'\}$에 있다. 올바르다는 조건은 값끼리의 같지 않음이므로 공역과 상관없다. 따라서 공역을 바꾼 $c$는 올바른 $k'$-변 색칠이다. (1)의 증명의 $K$에 대하여, $k \in K$이면 최소 원소의 정의에 의해 변 채색수는 $k$ 이하이다. 거꾸로 $k$가 변 채색수 이상이면, 변 채색수는 $K$의 원소이므로 그만큼의 색을 쓰는 올바른 변 색칠이 있고, 앞 문장에 의해 올바른 $k$-변 색칠이 있다.

**(3)의 (i)의 증명.** $c$가 올바르다고 하자. $j \in \{1, \dots, k\}$이고 $e, e' \in c^{-1}(\{j\})$, $e \ne e'$이라 하자. $c(e) = j = c(e')$이므로, $e \cap e' \ne \emptyset$이라면 $c$가 올바르다는 것에 어긋난다. 따라서 $e \cap e' = \emptyset$이고 $c^{-1}(\{j\}) \subseteq E$는 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 정의에 의해 매칭이다. 거꾸로 모든 $c^{-1}(\{j\})$가 매칭이라 하자. $e, e' \in E$, $e \ne e'$, $e \cap e' \ne \emptyset$이고 $c(e) = c(e') = j$라면 $e, e' \in c^{-1}(\{j\})$이므로 매칭의 정의에 의해 $e \cap e' = \emptyset$이 되어 어긋난다. 따라서 $c(e) \ne c(e')$이다.

**(3)의 (ii)의 증명.** $M \subseteq E$는 유한집합이다([[subset-of-finite-set|유한집합의 부분집합]]의 1). $e \in M$에 $e \in \mathscr{P}(V)$를 대응시키는 함수 $M \to \mathscr{P}(V)$를 생각하자. 매칭의 정의에 의해 $M$의 서로 다른 두 변은 서로소이고, [[graph|그래프]]의 정의 (iii)에 의해 $M$의 모든 변은 원소를 $2$개 갖는다. 따라서 [[counting-by-fibres|섬유로 나누어 세기]]의 (4)에 의해 $U$는 유한집합이고 $|U| = |M| \cdot 2$이다. $U \subseteq V$이므로 유한집합의 부분집합의 1에 의해 $2|M| = |U| \le |V|$이다. $M$이 완전 매칭이면 정의에 의해 모든 $v \in V$가 $M$의 어떤 변에 속하므로 $V \subseteq U$이고, $U \subseteq V$와 함께 $U = V$이다. 따라서 $|V| = 2|M|$이고, $|M|$이 정수이므로 [[even-and-odd]]의 정의에 의해 $|V|$는 짝수이다.

**(4)의 증명.** $I \subseteq E$는 유한집합이고 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 정의에 의해 $|I| = \deg_G(v)$이다.

(i) $e, e' \in I$이고 $e \ne e'$이면 $v \in e \cap e'$이므로 $e \cap e' \ne \emptyset$이고, $c$가 올바르므로 $c(e) \ne c(e')$이다. 곧 $c$는 $I$ 위에서 단사이다. [[image-of-finite-set|유한집합의 상]]의 2에 의해 $|c(I)| = |I| = \deg_G(v)$이다. $c(I) \subseteq \{1, \dots, k\}$이고 [[finite-set]]의 (F2)에 의해 $\{1, \dots, k\}$는 원소를 $k$개 가지므로, 유한집합의 부분집합의 1에 의해 $\deg_G(v) = |c(I)| \le k$이다. [[bounds-for-chromatic-number|채색수의 어림]]의 정의에 의해 $\Delta(G)$는 어떤 꼭짓점의 차수이므로 $\Delta(G) \le k$이다. (1)에 의해 변 채색수만큼의 색을 쓰는 올바른 변 색칠이 있으므로, 그것에 앞 문장을 쓰면 $\Delta(G)$는 변 채색수 이하이다.

(ii) $c(I) = \{1, \dots, k\}$라면 $|c(I)| = k$이므로 (i)에 의해 $\deg_G(v) = k$가 되어 $\deg_G(v) < k$와 (L1)에 의해 어긋난다. 따라서 $c(I) \ne \{1, \dots, k\}$이고, $c(I) \subseteq \{1, \dots, k\}$이므로 $j \in \{1, \dots, k\}$이고 $j \notin c(I)$인 $j$가 있다. $j \notin c(I)$는 $v$에 붙은 어느 변의 색도 $j$가 아니라는 뜻이므로 $j$는 $v$에 빠진 색이다.

(iii) (i)에 의해 $c(I)$는 원소를 $k$개 갖는 $\{1, \dots, k\}$의 부분집합이므로, 유한집합의 부분집합의 2에 의해 $c(I) = \{1, \dots, k\}$이다. 따라서 $1 \le j \le k$이면 $c(e) = j$인 $e \in I$가 있고, (i)의 단사성에 의해 그런 $e$는 하나뿐이다. 모든 $j$가 $c(I)$에 있으므로 빠진 색은 없다.

**(5)의 증명.** $E = \emptyset$이라 하자. [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (1)에 의해 $\emptyset$에서 $\{1, \dots, k\}$로의 함수는 빈 함수 $\emptyset$ 하나뿐이다. $E$에 원소가 없으므로 "$e \ne e'$이고 $e \cap e' \ne \emptyset$인 모든 $e, e' \in E$에서 $c(e) \ne c(e')$"는 성립하고, 빈 함수는 올바른 $k$-변 색칠이다. 특히 $k = 0$에 쓰면 $0 \in K$이고, (1)에 의해 $K$의 원소는 모두 $0$ 이상이므로 변 채색수는 $0$이다. 거꾸로 변 채색수가 $0$이면 $0 \in K$이므로 $E$에서 $\{1, \dots, 0\} = \emptyset$([[finite-set]]의 (F1))으로의 함수가 있다. $E \ne \emptyset$이라면 함수의 개수와 멱집합의 원소의 개수의 (1)에 의해 $E$에서 $\emptyset$으로의 함수는 없으므로 어긋난다. 따라서 $E = \emptyset$이다.

**(6)의 증명.** $1 \le j \le k$이고 $v \in V$라 하자. $\deg_G(v) = k$이므로 (4)의 (iii)에 의해 $v \in e$이고 $c(e) = j$인 $e \in E$가 있다. 이 $e$는 $c^{-1}(\{j\})$의 원소이므로, $V$의 모든 꼭짓점이 $c^{-1}(\{j\})$의 어떤 변에 속한다. (3)의 (i)에 의해 $c^{-1}(\{j\})$는 매칭이므로 완전 매칭이다. $k \ge 1$이면 $j = 1$로 두어 $c^{-1}(\{1\})$이 완전 매칭이고, (3)의 (ii)에 의해 $|V|$는 짝수이다.

**(7)의 증명.** [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 함수의 제한에 의해 $c|_{E'}$은 $E'$에서 $\{1, \dots, k\}$로의 함수이고 모든 $e \in E'$에서 $c|_{E'}(e) = c(e)$이다. $e, e' \in E'$, $e \ne e'$, $e \cap e' \ne \emptyset$이면 $E' \subseteq E$이므로 $e, e' \in E$이고, $c$가 올바르므로 $c|_{E'}(e) = c(e) \ne c(e') = c|_{E'}(e')$이다. 따라서 $c|_{E'}$은 $H$의 올바른 $k$-변 색칠이다. $c$를 $G$의 변 채색수만큼의 색을 쓰는 올바른 변 색칠로 잡으면 $H$에도 그만큼의 색을 쓰는 올바른 변 색칠이 있으므로, $H$에 (2)를 쓰면 $H$의 변 채색수는 $G$의 변 채색수 이하이다.
:::

## 예시와 반례

:::example[꼬리가 달린 별의 변 채색수]
$V = \{1, 2, 3, 4, 5\}$, $E = \{\{1, 2\}, \{1, 3\}, \{1, 4\}, \{4, 5\}\}$인 그래프를 $G$라 합시다. 꼭짓점 $1$에 붙은 변은 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$의 셋이므로 $\deg_G(1) = 3$이고, 나머지 꼭짓점의 차수는 $2, 3, 4, 5$의 차례로 $1, 1, 2, 1$이므로 $\Delta(G) = 3$입니다.

$c(\{1, 2\}) = 1$, $c(\{1, 3\}) = 2$, $c(\{1, 4\}) = 3$, $c(\{4, 5\}) = 1$로 정한 $c$는 올바른 $3$-변 색칠입니다. 꼭짓점을 공유하는 서로 다른 두 변은 꼭짓점 $1$에 붙은 세 변끼리(색 $1, 2, 3$)와 꼭짓점 $4$에 붙은 $\{1, 4\}$, $\{4, 5\}$(색 $3, 1$)뿐이고, 색이 모두 다르기 때문입니다. 따라서 (2)에 의해 변 채색수는 $3$ 이하이고, (4)의 (i)에 의해 $\Delta(G) = 3$ 이상이므로 변 채색수는 $3$입니다.

색마다 변을 모으면 $c^{-1}(\{1\}) = \{\{1, 2\}, \{4, 5\}\}$, $c^{-1}(\{2\}) = \{\{1, 3\}\}$, $c^{-1}(\{3\}) = \{\{1, 4\}\}$이고, (3)의 (i)대로 모두 매칭입니다. 꼭짓점 $4$의 차수는 $2 < 3$이고, $4$에 붙은 변의 색이 $3$과 $1$이므로 $4$에 빠진 색은 $2$입니다((4)의 (ii)).
:::

:::counterexample[K₃ 의 변 채색수와 최대 차수]
(4)의 (i)의 부등식은 등호가 아닐 수 있습니다. $K_3$의 변은 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$이고 모든 꼭짓점의 차수가 $2$이므로 $\Delta(K_3) = 2$입니다. 그런데 서로 다른 두 변은 언제나 꼭짓점을 하나 공유합니다($\{1, 2\} \cap \{1, 3\} = \{1\}$, $\{1, 2\} \cap \{2, 3\} = \{2\}$, $\{1, 3\} \cap \{2, 3\} = \{3\}$). 따라서 올바른 $k$-변 색칠은 세 변에 서로 다른 색을 주는 단사 함수이고, [[pigeonhole-principle|비둘기집 원리]]의 2에 의해 $3 \le k$입니다. 세 변에 색 $1, 2, 3$을 주는 색칠은 올바르므로 $K_3$의 변 채색수는 $3$이고, $\Delta(K_3) = 2$보다 큽니다.
:::

## 역사와 맥락

Levin 과 Grinberg 는 모두 비징 정리를 진술합니다. Levin 의 진술은 모든 그래프의 변 채색수가 최대 차수이거나 최대 차수에 $1$을 더한 것이라는 것이고, Grinberg 의 진술은 최대 차수에 $1$을 더한 만큼의 색으로 올바른 변 색칠이 있다는 것입니다. 두 책 모두 이 정리의 증명을 싣지 않고, 이 사이트도 이 정리를 증명하지 않습니다. Levin 은 변 채색수가 최대 차수와 같은 그래프를 class 1, 그렇지 않은 그래프를 class 2 라 부른다고 적습니다.

## 확인 질문

:::check[변이 없는 그래프의 변 채색수와 채색수는 각각 얼마인가?]
변 채색수는 (5)에 의해 $0$이고, 채색수는 [[bounds-for-chromatic-number|채색수의 어림]]의 (3)에 의해 $1$입니다. 변이 없으면 칠할 변이 없으므로 색이 하나도 필요 없지만, 꼭짓점 색칠에서는 꼭짓점이 늘 있으므로 색이 적어도 하나 필요합니다.
:::

:::check[변이 {1, 2}, {3, 4} 둘뿐인 꼭짓점 넷의 그래프에서 변 채색수는?]
$1$입니다. 두 변은 서로소이므로 꼭짓점을 공유하는 서로 다른 두 변이 없고, 두 변에 모두 색 $1$을 주는 함수가 올바른 $1$-변 색칠입니다. 변이 있으므로 (5)에 의해 변 채색수는 $0$이 아니고, (1)에 의해 $0$ 이상인 정수이므로 (Z1)에 의해 $1$ 이상입니다.
:::
