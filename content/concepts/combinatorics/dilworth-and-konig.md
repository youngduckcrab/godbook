---
title: 딜워스의 정리와 쾨니그의 정리
title_en: Dilworth's Theorem and Kőnig's Theorem
aliases: [딜워스와 쾨니그, 이분 그래프의 순서, 사슬 분할과 매칭, Dilworth and König, chain partitions from matchings]
kind: theorem
field: combinatorics
msc: ["06A07", "05C70"]
level: undergrad
summary: 이분 그래프의 한쪽을 아래, 다른 쪽을 위로 보면 부분순서집합이 되고, 그 사슬 분할은 매칭과, 반사슬은 꼭짓점 덮개의 여집합과 짝지어진다. 이것으로 딜워스의 정리에서 쾨니그의 정리가 나온다. 거꾸로 부분순서집합의 원소를 둘씩 복사한 이분 그래프에 쾨니그의 정리를 쓰면 딜워스의 정리가 나온다.
requires: [set, subset, set-operations, cartesian-product, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, adding-or-removing-an-element, disjoint-union-count, mathematical-induction, prime-number, well-ordering-principle, even-and-odd, partition, partial-order, bounds-in-a-partially-ordered-set, chain-and-initial-segment, lym-inequality, graph, bipartite-graph, matching-and-hall-theorem, maximum-matching-and-augmenting-path, vertex-cover, konig-matching-theorem, graph-homogeneous-set, covering-relation-and-hasse-diagram, mirsky-theorem, dilworth-theorem]
proof: full
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "Chain partitioning, source/s_flowapplications_chain-partition.ptx:1–102"
    checked: original
    note: "부분순서집합의 점 x 마다 점 둘 x′, x″ 를 두고 x_i < x_j 일 때 x_i′ 에서 x_j″ 로 가는 변을 둔 네트워크를 만들어, 최대 흐름에서 사슬 분할을 읽고 이름표가 붙은 점에서 같은 크기의 반사슬을 읽는다. (3)의 그래프 G_P 는 이 네트워크에서 시작점과 끝점을 뺀 것이고, 흐름이 지나는 변의 모임이 매칭이다. 이 책은 흐름의 이름표로 반사슬을 얻지만, 이 항목은 꼭짓점 덮개로 얻는다. 이 책은 사슬을 만드는 것을 원소에서 시작해 흐름을 앞뒤로 따라가는 과정으로 설명하고, 이 항목은 매칭의 변의 개수에 대한 귀납법으로 증명한다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "8.4 König and Hall–König, Example 8.4.2, p. 348"
    checked: original
    note: "완전 그래프 K_n 의 꼭짓점 n − 1 개의 집합은 vertex cover 이고 n − 1 개보다 적은 집합은 아니라고 적는다. 반례 '이분 그래프가 아니면 두 수가 다를 수 있다'에서 K_3 의 최소 꼭짓점 덮개의 원소가 2개라는 것은 n = 3 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토(docs/self-review.md)와 지휘자의 확인. 경계 경우(공집합, 원소 하나)와 출처에 적히지 않은 단계를 보완했다."
updated: 2026-12-29
added: 2026-12-29
---

:::statement
유한집합과 원소의 개수 $|A|$는 [[finite-set|유한집합]]과 [[number-of-elements-is-unique]]의 것이고, 곱집합은 [[cartesian-product|곱집합]]의 것이다. 엄격한 부분순서와 그것으로 만든 부분순서 $R^{+}$는 [[partial-order|부분순서와 전순서]], 사슬은 [[chain-and-initial-segment|사슬과 시작 마디]], 반사슬은 [[lym-inequality|반사슬과 LYM 부등식]], 사슬 분할은 [[mirsky-theorem|높이와 미르스키의 정리]], 너비 $w(P)$는 [[dilworth-theorem|너비와 딜워스의 정리]]의 것이다. 그래프는 [[graph|그래프]], 이분할은 [[bipartite-graph|이분 그래프]], 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]], 최대 매칭과 매칭이 덮는 꼭짓점의 집합 $V_M$은 [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]], 꼭짓점 덮개와 최소 꼭짓점 덮개는 [[vertex-cover|꼭짓점 덮개]], 안정집합은 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이다.

1. (이분 그래프의 순서) $G = (V, E)$가 그래프이고 $(A, B)$가 $G$의 이분할이라 하자. $V$ 위의 관계 $R$을 "$x \in A$이고 $y \in B$이며 $\{x, y\} \in E$일 때 $x R y$"로 정한다.
   - (i) $R$은 $V$ 위의 엄격한 부분순서이다. 따라서 $(V, R^{+})$는 유한 부분순서집합이다. $V$의 서로 다른 두 원소가 비교 가능한 것은 정확히 $G$에서 인접할 때이다.
   - (ii) $S \subseteq V$에 대하여 다음 셋은 서로 같은 조건이다: $S$가 $(V, R^{+})$의 반사슬이다; $S$가 $G$의 안정집합이다; $V - S$가 $G$의 꼭짓점 덮개이다.
   - (iii) $(V, R^{+})$의 사슬의 원소는 $2$개 이하이다. $V$의 부분집합이 원소가 $2$개인 사슬인 것은 정확히 $G$의 변일 때이다.
   - (iv) $\mathcal{S}$가 $(V, R^{+})$의 사슬 분할이면 $M = \mathcal{S} \cap E$는 $G$의 매칭이고 $|\mathcal{S}| = |V| - |M|$이다. $\mathcal{S}$에 $\mathcal{S} \cap E$를 대응시키는 함수는 사슬 분할 전체의 집합에서 매칭 전체의 집합으로의 전단사이고, 그 역함수는 매칭 $M$을 $M \cup \{\{v\} : v \in V - V_M\}$으로 보낸다.
2. (딜워스의 정리에서 쾨니그의 정리로) (1)의 상황에서 $w$를 $(V, R^{+})$의 너비라 하면, $G$의 최대 매칭의 크기와 최소 꼭짓점 덮개의 원소의 개수는 둘 다 $|V| - w$이다. 이로써 [[konig-matching-theorem|쾨니그의 정리]]의 (1)이 딜워스의 정리에서 나온다.
3. (쾨니그의 정리에서 딜워스의 정리로) $(P, \preceq)$가 공집합이 아닌 유한 부분순서집합이라 하자. 꼭짓점이 $P \times \{0, 1\}$이고 변이 $x \prec y$인 $x, y \in P$에 대한 $\{(x, 0), (y, 1)\}$ 전체인 그래프를 $G_P$라 하자. $(P \times \{0\}, P \times \{1\})$은 $G_P$의 이분할이다.
   - (i) $M$이 $G_P$의 매칭이면 원소가 $|P| - |M|$개인 $P$의 사슬 분할이 있다.
   - (ii) $C$가 $G_P$의 꼭짓점 덮개이면 $\{x \in P : (x, 0) \notin C \text{이고 } (x, 1) \notin C\}$는 $P$의 반사슬이고 원소를 $|P| - |C|$개 이상 갖는다.
   - (iii) $M$이 $G_P$의 최대 매칭이면 $w(P) = |P| - |M|$이고, 원소가 $w(P)$개인 $P$의 사슬 분할이 있다. 이로써 너비와 딜워스의 정리의 (2)가 쾨니그의 정리에서 나온다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Finite sets and the number of elements $|A|$ are as in the entries on finite sets and on the uniqueness of the number of elements, and Cartesian products are as in the entry on them. Strict partial orders and the partial order $R^{+}$ made from one are as in the entry on partial orders, chains as in the entry on chains and initial segments, antichains as in the entry on antichains and the LYM inequality, chain partitions as in the entry on height and Mirsky's theorem, and the width $w(P)$ as in the entry on width and Dilworth's theorem. Graphs, bipartitions and matchings are as in the entries on them; maximum matchings and the set $V_M$ of vertices covered by a matching are as in the entry on maximum matchings and augmenting paths; vertex covers and minimum vertex covers are as in the entry on vertex covers, and stable sets as in the entry on homogeneous subsets, $\omega(G)$ and $\alpha(G)$.

1. (The order of a bipartite graph) Let $G = (V, E)$ be a graph and $(A, B)$ a bipartition of $G$. Define a relation $R$ on $V$ by "$x R y$ when $x \in A$, $y \in B$ and $\{x, y\} \in E$".
   - (i) $R$ is a strict partial order on $V$. Hence $(V, R^{+})$ is a finite partially ordered set. Two distinct elements of $V$ are comparable exactly when they are adjacent in $G$.
   - (ii) For $S \subseteq V$ the following three conditions are equivalent: $S$ is an antichain of $(V, R^{+})$; $S$ is a stable set of $G$; $V - S$ is a vertex cover of $G$.
   - (iii) A chain of $(V, R^{+})$ has at most $2$ elements. A subset of $V$ is a chain with $2$ elements exactly when it is an edge of $G$.
   - (iv) If $\mathcal{S}$ is a chain partition of $(V, R^{+})$, then $M = \mathcal{S} \cap E$ is a matching of $G$ and $|\mathcal{S}| = |V| - |M|$. The function sending $\mathcal{S}$ to $\mathcal{S} \cap E$ is a bijection from the set of all chain partitions to the set of all matchings, and its inverse sends a matching $M$ to $M \cup \{\{v\} : v \in V - V_M\}$.
2. (From Dilworth's theorem to Kőnig's theorem) In the situation of (1), let $w$ be the width of $(V, R^{+})$. Then the size of a maximum matching of $G$ and the number of elements of a minimum vertex cover of $G$ are both $|V| - w$. Thus (1) of the entry on Kőnig's theorem follows from Dilworth's theorem.
3. (From Kőnig's theorem to Dilworth's theorem) Let $(P, \preceq)$ be a nonempty finite partially ordered set. Let $G_P$ be the graph whose vertices form $P \times \{0, 1\}$ and whose edges are all $\{(x, 0), (y, 1)\}$ for $x, y \in P$ with $x \prec y$. Then $(P \times \{0\}, P \times \{1\})$ is a bipartition of $G_P$.
   - (i) If $M$ is a matching of $G_P$, there is a chain partition of $P$ with $|P| - |M|$ members.
   - (ii) If $C$ is a vertex cover of $G_P$, then $\{x \in P : (x, 0) \notin C \text{ and } (x, 1) \notin C\}$ is an antichain of $P$ and has at least $|P| - |C|$ elements.
   - (iii) If $M$ is a maximum matching of $G_P$, then $w(P) = |P| - |M|$, and there is a chain partition of $P$ with $w(P)$ members. Thus (2) of the entry on width and Dilworth's theorem follows from Kőnig's theorem.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

딜워스의 정리와 쾨니그의 정리는 모양이 같습니다. 둘 다 "가장 큰 무엇의 크기가 가장 작은 무엇의 크기와 같다"고 말합니다. 한쪽 부등식은 쉽고 다른 쪽이 어려운 것도 같습니다. 이 항목은 이 닮음이 우연이 아니라, 문제 하나를 두 말로 적은 것임을 보입니다.

이분 그래프에서 시작하면 한쪽 꼭짓점을 아래층, 다른 쪽을 위층에 놓고 변을 "아래가 위보다 작다"로 읽습니다. 층이 둘뿐이므로 사슬은 점 하나이거나 변 하나입니다. 꼭짓점을 사슬로 나누는 것은 변 몇 개를 골라 짝을 짓고 나머지를 혼자 두는 것, 곧 매칭입니다. 짝을 많이 지을수록 사슬의 개수가 줄어듭니다.

부분순서집합에서 시작하면 원소가 사슬의 한가운데에 있을 수 있습니다. 그런 원소는 위쪽 이웃과도 아래쪽 이웃과도 이어져야 하므로 원소마다 복사본을 둘 만듭니다. $(x, 0)$은 "$x$에서 위로 나가는 고리", $(x, 1)$은 "$x$로 들어오는 고리"입니다. 매칭은 고리마다 줄을 하나만 매게 하므로, 줄을 따라가면 사슬이 됩니다. 줄을 하나 맬 때마다 사슬 둘이 하나로 합쳐져 개수가 하나씩 줄어듭니다.

## 증명

:::idea
(1)은 정의를 옮겨 적는 일이다. (2)는 (1)로 매칭을 사슬 분할로, 덮개를 반사슬로 바꾸어 딜워스의 정리를 읽는다. (3)의 (i)은 매칭의 변을 하나씩 더하는 귀납법이고, "사슬의 최대 원소는 위로 나가는 변이 없는 원소, 최소 원소는 들어오는 변이 없는 원소"라는 것을 함께 유지한다.
:::

:::hint
(3)의 (i)에서 변 $\{(x, 0), (y, 1)\}$을 더할 때, $x$를 최대 원소로 갖는 사슬과 $y$를 최소 원소로 갖는 사슬이 같은 사슬일 수 있는가?
:::

:::proof
**(1)의 증명.** (i): $x R y$이면 $x \in A$이고 $y \in B$이다. $A \cap B = \emptyset$이므로 $x R x$는 성립하지 않고, $x R y$와 $y R z$는 $y \in A \cap B$를 뜻하게 되므로 함께 성립하지 않는다. 따라서 $R$은 비반사적이고 추이적이다. [[partial-order|부분순서와 전순서]]의 (2)에 의해 $R^{+}$는 부분순서이고 그 엄격한 부분은 $R$이며, [[graph|그래프]]의 정의에 의해 $V$는 유한집합이다. $u, v \in V$가 서로 다르다고 하자. $u$와 $v$가 비교 가능하면 $u R v$이거나 $v R u$이므로 $\{u, v\} \in E$이다. 거꾸로 $\{u, v\} \in E$이면 [[bipartite-graph|이분 그래프]]의 (1)에 의해 둘 가운데 하나는 $A$에, 다른 하나는 $B$에 속하므로 $u R v$이거나 $v R u$이다.

(ii): 처음 두 조건은 (i)의 마지막 문장에 의해 같다. $S$가 안정집합인 것은 정확히 두 꼭짓점이 모두 $S$에 속하는 변이 없을 때이고, $S = V - (V - S)$이므로 [[vertex-cover|꼭짓점 덮개]]의 (1)의 (ii)에 의해 이것은 정확히 $V - S$가 꼭짓점 덮개일 때이다.

(iii): $K$가 사슬이고 $u, v \in K \cap A$라 하자. $u \ne v$이면 (i)에 의해 $\{u, v\} \in E$인데, 두 꼭짓점이 모두 $A$에 속하는 변은 이분 그래프의 (1)에 의해 없다. 따라서 $|K \cap A| \le 1$이고 마찬가지로 $|K \cap B| \le 1$이다. $K = (K \cap A) \cup (K \cap B)$이므로 $K$의 원소는 $2$개 이하이다. 원소가 $2$개인 부분집합 $\{u, v\}$가 사슬인 것은 정확히 $u$와 $v$가 비교 가능할 때이고, (i)에 의해 정확히 $\{u, v\} \in E$일 때이다.

(iv): $\mathcal{S}$의 서로 다른 두 원소는 서로소이므로 $M = \mathcal{S} \cap E$는 매칭이다. (iii)에 의해 $\mathcal{S}$의 원소는 원소가 $2$개이면 $M$에 속하고, 아니면 어떤 $v \in V$에 대한 $\{v\}$이다. $\mathcal{S}$가 $V$의 분할이므로 $\{v\} \in \mathcal{S}$인 것은 정확히 $v$가 $M$의 어느 변에도 속하지 않을 때, 곧 $v \in V - V_M$일 때이다. 따라서
$$
\mathcal{S} = M \cup \{\{v\} : v \in V - V_M\}
$$
이다. [[maximum-matching-and-augmenting-path|최대 매칭과 증가 경로]]의 (2)에 의해 $|V_M| = 2|M|$이고, 오른쪽의 두 집합은 서로소이며 $v$를 $\{v\}$로 보내는 함수는 단사이므로 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1과 2에 의해
$$
\begin{aligned}
|\mathcal{S}| &= |M| + (|V| - 2|M|) \\
&= |V| - |M|
\end{aligned}
$$
이다. 위 식은 $\mathcal{S}$가 $M$으로 정해진다는 것도 말하므로 $\mathcal{S}$를 $\mathcal{S} \cap E$로 보내는 함수는 단사이다. 거꾸로 $M$이 매칭이면 $M \cup \{\{v\} : v \in V - V_M\}$의 원소는 공집합이 아닌 사슬이고, $V$의 모든 원소는 $V_M$에 속하면 $M$의 변에, 아니면 $\{v\}$에 속하며, 서로 다른 두 원소는 서로소이다. 따라서 이것은 사슬 분할이고, $E$와의 교집합은 $M$이다.

**(2)의 증명.** 딜워스의 정리, 곧 [[dilworth-theorem|너비와 딜워스의 정리]]의 (2)에 의해 원소가 $w$개인 사슬 분할 $\mathcal{S}$가 있고, (1)의 (iv)에 의해 $M_0 = \mathcal{S} \cap E$는 $|M_0| = |V| - w$인 매칭이다. $M$이 $G$의 매칭이면 (1)의 (iv)에 의해 원소가 $|V| - |M|$개인 사슬 분할이 있고, 딜워스의 정리의 둘째 문장에 의해 $|V| - |M| \ge w$, 곧 $|M| \le |V| - w$이다. 따라서 최대 매칭의 크기는 $|V| - w$이다.

$S$를 원소가 $w$개인 반사슬이라 하면 (1)의 (ii)에 의해 $V - S$는 원소가 $|V| - w$개인 꼭짓점 덮개이다. $C$가 꼭짓점 덮개이면 $V - C$는 $C = V - (V - C)$이므로 (1)의 (ii)에 의해 반사슬이고, $|V| - |C| \le w$이므로 $|C| \ge |V| - w$이다. 따라서 최소 꼭짓점 덮개의 원소의 개수도 $|V| - w$이다. $M$이 $G$의 최대 매칭이면 $|M| = |V| - w$이고 $C = V - S$는 $|C| = |M|$인 최소 꼭짓점 덮개이므로, 쾨니그의 정리의 (1)이 나왔다.

**(3)의 증명.** $P \ne \emptyset$이므로 $P \times \{0, 1\}$은 공집합이 아닌 유한집합이고, $(x, 0) \ne (y, 1)$이므로 $\{(x, 0), (y, 1)\}$은 원소를 $2$개 갖는다. 따라서 $G_P$는 그래프이다. $P \times \{0\}$과 $P \times \{1\}$은 서로소이고 합집합이 $P \times \{0, 1\}$이며, 모든 변은 각각의 원소를 하나씩 가지므로 이 둘은 $G_P$의 이분할이다.

(i): $0$ 이상인 정수 $m$에 대한 [[mathematical-induction|수학적 귀납법]]으로 다음 명제 $T_m$을 보인다. "$M$이 $G_P$의 매칭이고 $|M| = m$이면, 원소가 $|P| - m$개인 $P$의 사슬 분할 $\mathcal{S}$로서 다음을 만족하는 것이 있다: $\mathcal{S}$의 원소의 최대 원소 전체의 집합은 $\{x \in P : (x, 0) \notin V_M\}$이고, 최소 원소 전체의 집합은 $\{x \in P : (x, 1) \notin V_M\}$이다." $\mathcal{S}$의 원소는 공집합이 아닌 유한 사슬이므로, [[covering-relation-and-hasse-diagram|바로 위에서 덮는 관계와 하세 도형]]의 (1)의 (i)과 [[bounds-in-a-partially-ordered-set|부분순서집합의 상계와 최대·극대 원소]]의 (3)의 (ii)에 의해 최대 원소와 최소 원소를 갖는다.

$m = 0$이면 $M = \emptyset$이고 $V_M = \emptyset$이다. $\mathcal{S} = \{\{x\} : x \in P\}$가 조건을 만족한다.

$T_m$이 참이고 $M$이 $|M| = m + 1$인 매칭이라 하자. $e = \{(x, 0), (y, 1)\} \in M$을 하나 잡으면 $x \prec y$이다. $M' = M - \{e\}$는 크기가 $m$인 매칭이고, $e$는 $M'$의 변들과 서로소이므로 $(x, 0) \notin V_{M'}$이고 $(y, 1) \notin V_{M'}$이다. $M'$에 대한 $T_m$의 사슬 분할을 $\mathcal{S}'$이라 하자. $x$를 최대 원소로 갖는 $K \in \mathcal{S}'$과 $y$를 최소 원소로 갖는 $L \in \mathcal{S}'$이 있다. $K = L$이면 $y \preceq x$가 되어 $x \prec y$에 어긋나므로 $K \ne L$이고 $K \cap L = \emptyset$이다. $s \in K$, $t \in L$이면 $s \preceq x \prec y \preceq t$이므로 $K \cup L$은 사슬이고, 그 최소 원소는 $K$의 최소 원소, 최대 원소는 $L$의 최대 원소이다. $\mathcal{S}'$에서 $K$와 $L$을 빼고 $K \cup L$을 넣은 것을 $\mathcal{S}$라 하면, $\mathcal{S}$는 $P$의 사슬 분할이고 원소의 개수는 $(|P| - m) - 2 + 1 = |P| - (m + 1)$이다. 최대 원소 전체의 집합에서는 $x$만, 최소 원소 전체의 집합에서는 $y$만 빠진다. $V_M = V_{M'} \cup \{(x, 0), (y, 1)\}$이므로 $T_{m+1}$의 조건이 성립한다.

(ii): $S = \{x \in P : (x, 0) \notin C \text{이고 } (x, 1) \notin C\}$라 하자. $x, y \in S$이고 $x \prec y$이면 변 $\{(x, 0), (y, 1)\}$이 $C$의 원소를 갖지 않아 $C$가 꼭짓점 덮개라는 것에 어긋난다. 따라서 $S$는 반사슬이다. $P - S$는 $(x, 0) \in C$이거나 $(x, 1) \in C$인 $x$ 전체의 집합, 곧 $C$의 원소를 첫째 성분으로 보내는 함수의 치역이므로 [[image-of-finite-set|유한집합의 상]]의 1에 의해 $|P - S| \le |C|$이다. 따라서 $|S| = |P| - |P - S| \ge |P| - |C|$이다.

(iii): 쾨니그의 정리의 (1)에 의해 $|C| = |M|$인 $G_P$의 꼭짓점 덮개 $C$가 있다. (i)에 의해 원소가 $|P| - |M|$개인 사슬 분할 $\mathcal{S}$가 있고, (ii)에 의해 원소가 $|P| - |M|$개 이상인 반사슬 $S$가 있다. $A$가 $P$의 반사슬이면 [[mirsky-theorem|높이와 미르스키의 정리]]의 (1)에 의해 $|A| \le |\mathcal{S}| = |P| - |M|$이다. 따라서 $w(P) = |P| - |M|$이고, 모든 사슬 분할은 $S$에 같은 (1)을 써서 원소를 $w(P)$개 이상 갖는다. 여기서는 딜워스의 정리를 쓰지 않았다.
:::

## 예시와 반례

:::example[경로 모양의 이분 그래프]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$인 그래프에서 $A = \{1, 3, 5\}$, $B = \{2, 4\}$로 두면 $1 \prec 2$, $3 \prec 2$, $3 \prec 4$, $5 \prec 4$인 부분순서집합이 됩니다. $A$는 원소가 $3$개인 반사슬이고, $\{1, 2\}$, $\{3, 4\}$, $\{5\}$는 원소가 $3$개인 사슬 분할이므로 너비는 $3$입니다. 따라서 최대 매칭의 크기와 최소 꼭짓점 덮개의 원소의 개수는 모두 $5 - 3 = 2$이고, 매칭 $\{\{1, 2\}, \{3, 4\}\}$와 덮개 $B = \{2, 4\}$가 그것입니다.
:::

:::example[$12$의 약수에서 매칭으로 사슬 만들기]
$P$가 $12$의 양의 약수에 "나눈다"로 순서를 준 것이면 $G_P$의 꼭짓점은 $12$개입니다. 매칭
$$
\begin{aligned}
M = \bigl\{&\{(1, 0), (2, 1)\}, \\
&\{(2, 0), (4, 1)\}, \\
&\{(4, 0), (12, 1)\}, \\
&\{(3, 0), (6, 1)\}\bigr\}
\end{aligned}
$$
을 따라가면 $1$, $2$, $4$, $12$가 이어지고 $3$, $6$이 이어져 사슬이 $6 - 4 = 2$개입니다. $C = \{(1, 0), (2, 0), (3, 0), (12, 1)\}$은 꼭짓점 덮개입니다. $(4, 0)$과 $(6, 0)$에 붙은 변은 $(12, 1)$로 가는 것뿐이기 때문입니다. $C$에 두 복사본이 모두 빠진 원소는 $4$와 $6$이고, 이것이 원소가 $2$개인 반사슬입니다.
:::

:::counterexample[이분 그래프가 아니면 두 수가 다를 수 있다]
꼭짓점이 셋이고 모두 서로 인접한 그래프 $K_3$에서는 최대 매칭의 크기가 $1$이고 최소 꼭짓점 덮개의 원소는 $2$개입니다. 변마다 작은 쪽을 정해 $1 \prec 2 \prec 3$으로 순서를 주면 비교 가능한 쌍이 변과 같기는 하지만, $\{1, 2, 3\}$이 원소 $3$개인 사슬이 되어 (1)의 (iii)이 깨지고 사슬 분할이 매칭에 대응하지 않습니다.
:::

## 확인 질문

:::check[변이 없는 그래프에서 (1)과 (2)는 무엇을 말하는가?]
$R$이 비어 있어 서로 다른 두 원소가 비교 가능하지 않으므로 $V$ 자신이 반사슬이고 너비는 $|V|$입니다. 사슬 분할은 $\{\{v\} : v \in V\}$ 하나이고, 이것이 매칭 $\emptyset$에 대응합니다. 최대 매칭의 크기와 최소 꼭짓점 덮개의 원소의 개수는 $|V| - |V| = 0$입니다.
:::

:::check[(3)에서 $x \prec y$인 쌍 대신 $x \lessdot y$인 쌍만 변으로 두어도 되는가?]
안 됩니다. $\{a, b, c, d, e\}$에서 $a \prec c$, $b \prec c$, $c \prec d$, $c \prec e$이고 그 밖에는 추이성으로 나오는 것뿐이라 합시다. 너비는 $2$이고 $\{a, c, d\}$, $\{b, e\}$가 사슬 분할입니다. $b \prec e$이지만 $c$가 사이에 있어 $b \lessdot e$가 아닙니다. $\lessdot$인 변만 쓰면 $a$와 $b$에서 나가는 변은 모두 $(c, 1)$로, $d$와 $e$로 들어오는 변은 모두 $(c, 0)$에서 나오므로 매칭의 변은 $2$개 이하이고 사슬은 $3$개 이상이 됩니다.
:::
