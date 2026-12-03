---
title: 채색수의 어림
title_en: Bounds for the Chromatic Number
aliases: [최대 차수, 채색수의 상한, 채색수의 하한, 탐욕 색칠, maximum degree, chromatic number bounds, chi at most Delta plus one, greedy coloring]
kind: theorem
field: combinatorics
msc: ["05C15"]
level: undergrad
summary: 꼭짓점의 차수의 최댓값을 최대 차수 Δ(G) 라 한다. 부분그래프의 채색수는 원래 그래프의 채색수 이하이고, 서로 인접한 m 개의 꼭짓점이 있으면 채색수는 m 이상이며, 채색수가 1 인 것은 정확히 변이 없을 때, 2 이하인 것은 정확히 이분 그래프일 때이다. 또 채색수는 최대 차수에 1 을 더한 수 이하이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, mathematical-induction, finite-set, number-of-elements-is-unique, image-of-finite-set, prime-number, well-ordering-principle, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, cycle-in-a-graph, bipartite-graph, bipartite-iff-no-odd-cycle, graph-coloring]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.8 Graph Coloring, Definition 5.8.1 뒤 문단 (p.118), Theorem 5.8.7 과 그 증명과 뒤 문단 (p.119), 이분 그래프의 문단 (p.120), Theorem 5.8.10 과 그 증명 (pp.120–121), Corollary 5.8.11 과 뒤 문단, Theorem 5.8.12 (p.121), Exercises 5.8 (pp.123–124)"
    checked: original
    note: "출처 Definition 5.8.1 뒤 문단은 따로 말하지 않으면 이 절의 그래프를 연결 그래프로 가정한다(p.118). Theorem 5.8.7 은 (1)의 첫 문장과 같고 증명도 G 의 색칠을 H 에 그대로 쓰는 것이다. 그 뒤 문단은 G 가 K_m 을 부분그래프로 가지면 χ(G) ≥ m 이라 적는다((2)). p.120 의 문단은 변이 하나 이상인 이분 그래프의 채색수가 2 이고 두 색으로 칠할 수 있는 그래프는 이분 그래프라고 적는다((4)). Theorem 5.8.10 은 χ ≤ Δ + 1 이고, 증명은 한 꼭짓점 v_n 에서 먼 꼭짓점부터 늘어놓고 차례로 이웃이 쓰지 않은 가장 작은 색을 주는 탐욕 색칠이며, 뒤 문단은 아무 순서로 늘어놓아도 Δ + 1 개의 색으로 된다고 적는다. 이 사이트의 (5)는 꼭짓점을 늘어놓지 않고 꼭짓점의 개수에 대한 귀납법으로, 꼭짓점 하나를 지운 그래프의 색칠에 그 꼭짓점의 색을 더한다. Corollary 5.8.11(정칙이 아니면 χ ≤ Δ)과 Theorem 5.8.12(브룩스)는 이 절의 연결 가정 아래의 진술이다. 연결이 아닌 그래프에서는 틀릴 수 있다(반례 '삼각형에 떨어진 꼭짓점 하나를 더한 그래프'). 이 사이트는 두 진술을 싣지 않는다. p.121 의 문단은 홀수 길이의 사이클이 Δ = 2, χ = 3 이고 K_n 이 Δ = n − 1, χ = n 이라고 적는다(예시 '꼭짓점 다섯인 사이클 모양 그래프'와 같은 대상). Exercises 5.8 의 4번은 Theorem 5.8.10 을 꼭짓점의 순서에 기대지 않고 증명하라고 한다. 이 사이트의 (5)의 증명은 순서를 쓰지 않는다. 3번은 χ(G − v) 가 χ(G) 나 χ(G) − 1 임을 보이라 하고, 그 가운데 χ(G − v) ≤ χ(G) 는 (1)에 들어 있다."
  - ref: levin-discrete-mathematics
    loc: "2.5 Coloring, 소절 Coloring Vertices, 문단 source/sec_gt-coloring.ptx:504–515, clique 문단 523–534, Theorem 2.5.6 (536–542), 최대 차수의 문단 562–602, Theorem 2.5.7 (Brooks' Theorem, 604–614)과 뒤 문단 616–621; 2.5 Practice Problems 의 2번(웹판의 WeBWorK 문제 ww-gt-chromatic-number — 원본 source/practice/gt-coloring.ptx 에는 문제 파일 이름만 있다); 2.5 Additional Exercises 1, 3, 6, 11, 12번 (source/exercises/gt-coloring.ptx:7–21, 40–119, 218–278, 432–440, 442–465); 2.8 Chapter Summary, Chapter Review 21번 (source/exercises/gt-conc.ptx:874–954)"
    checked: original
    note: "출처 523–534 는 서로 인접한 꼭짓점들의 집합을 clique, 그 가장 큰 크기를 clique number 라 하고, Theorem 2.5.6 은 χ(G) 가 clique number 이상이라고 진술한다(증명 블록은 없고 앞 문장 532–533 이 '크기 n 인 clique 는 n 보다 적은 색으로 칠할 수 없다'고 적는다). (2)는 이것을 clique 라는 말 없이 진술한 것이다. 562–590 은 Δ(G) 를 꼭짓점의 차수의 최댓값으로 정하고 χ(G) ≤ Δ(G) + 1 이 그럴듯한 까닭을 '퍼져 나가며 칠한다'(fan out)는 설명으로 적으며, 592–602 는 K_n 과 홀수 사이클에서 등호가 성립한다고 적는다(예시 '꼭짓점 다섯인 사이클 모양 그래프'와 같은 대상). Theorem 2.5.7 은 '모든 그래프 G 는 완전그래프나 홀수 사이클이 아니면 χ(G) ≤ Δ(G)' 라고 진술하고 618–620 은 증명을 싣지 않는다고 적는다. 이 절에는 연결 가정이 적혀 있지 않은데, 꼭짓점이 2 개 이상인 변이 없는 그래프는 완전그래프도 사이클도 아니면서 χ = 1 > 0 = Δ 이고, 삼각형에 떨어진 꼭짓점 하나를 더한 그래프는 χ = 3 > 2 = Δ 이다. Additional Exercises 11번은 같은 꼴의 특수한 경우를 연결 그래프에 대해 묻는다. Chapter Review 21번의 둘째 문장 '모든 이분 그래프의 채색수는 2'에 출처의 풀이는 True 라고 답하지만, 변이 없는 그래프는 이분 그래프이고 채색수가 1 이다((3), (4)와 확인 질문 '꼭짓점이 3개이고 변이 없는 그래프의 채색수는 2 인가?'). Additional Exercises 6번의 '모든 나무의 채색수는 2'도 꼭짓점이 하나인 나무(변이 없다)에서는 성립하지 않는다(채색수 1). Additional Exercises 1번은 K_{4,5} 의 채색수를 묻고 풀이는 이분 그래프이므로 2 라고 적는다. Practice Problems 2번은 P_15, C_6, C_5, K_{5,15}, K_5 의 채색수를 묻는다. 예시 '꼭짓점 다섯인 사이클 모양 그래프'는 그 가운데 C_5 와 같은 대상이고, Additional Exercises 3번도 C_7 을 포함한 그래프들의 채색수를 묻는다. Additional Exercises 12번의 풀이(461)는 최대 차수가 2 이고 완전그래프도 홀수 사이클도 아니므로 채색수가 2 이하라고 Brooks' Theorem 을 쓴다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자 확인(브룩스 정리의 출처 진술 대조, 경계 경우 변 없는 그래프). 독립 검토 없음."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 동형사상은 [[graph-isomorphism|그래프의 동형]]의 것이고, 부분그래프와 $G - v$는 [[subgraph|부분그래프]]의 것이다. 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이고, 이분할과 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이며, $k$-색칠, 올바른 색칠, 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이다. 함수의 제한 $f|_X$는 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 것이고, 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**최대 차수.** $G = (V, E)$가 그래프일 때 정수의 집합 $\{\deg_G(v) : v \in V\}$는 공집합이 아니고 $|V| - 1$로 위로 유계이므로([[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)) 최대 원소를 갖는다. 그것을 $G$의 **최대 차수**(maximum degree)라 하고 $\Delta(G)$로 쓴다. 곧 $\Delta(G)$는 어떤 꼭짓점의 차수이고, 모든 $v \in V$에서 $\deg_G(v) \le \Delta(G)$이며, $0 \le \Delta(G) \le |V| - 1$이다. 괄호 안에 그래프를 쓰는 이 기호는 복소해석 강의의 삼각형 $\Delta(a, b, c)$와 다른 것이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (부분그래프) $H = (V', E')$이 $G$의 부분그래프이고 $c$가 $G$의 올바른 $k$-색칠이면 제한 $c|_{V'}$은 $H$의 올바른 $k$-색칠이다. 따라서 $\chi(H) \le \chi(G)$이다. 또 $\Delta(H) \le \Delta(G)$이다.
2. (서로 인접한 꼭짓점들) $S$가 $V$의 공집합이 아닌 부분집합이고 $S$의 서로 다른 두 꼭짓점이 모두 $G$에서 인접하면, $G$의 올바른 색칠은 $S$ 위에서 단사이고 $\chi(G) \ge |S|$이다. 특히 $V$ 위의 완전그래프의 채색수는 $|V|$이고, 자연수 $n$에 대하여 $\chi(K_n) = n$이다. 또 $G$가 $K_m$과 동형인 부분그래프를 가지면 $\chi(G) \ge m$이다.
3. (채색수가 $1$인 그래프) $\chi(G) = 1$인 것은 정확히 $E = \emptyset$일 때이다.
4. (채색수가 $2$ 이하인 그래프) $G$의 올바른 $2$-색칠 $c$가 있으면 $(c^{-1}(\{1\}), c^{-1}(\{2\}))$는 $G$의 이분할이다. 거꾸로 $(A, B)$가 $G$의 이분할이면 $A$의 꼭짓점에 $1$을, $B$의 꼭짓점에 $2$를 주는 함수는 $G$의 올바른 $2$-색칠이다. 따라서
   - (i) $\chi(G) \le 2$인 것은 정확히 $G$가 이분 그래프일 때이다.
   - (ii) $\chi(G) = 2$인 것은 정확히 $G$가 이분 그래프이고 $E \ne \emptyset$일 때이다.
   - (iii) $G$에 길이가 홀수인 사이클이 있으면 $\chi(G) \ge 3$이다.
5. (최대 차수에 의한 상한) $\chi(G) \le \Delta(G) + 1$이다. 곧 $G$의 올바른 $(\Delta(G) + 1)$-색칠이 있다.

증명에서 정수의 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 2(자연수의 공집합이 아닌 부분집합의 최소 원소), 4(위로 유계인 정수의 집합의 최대 원소)를 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, neighbourhoods $\Gamma_G(v)$, complete graphs and $K_n$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma; isomorphisms are as in the entry on isomorphism of graphs; subgraphs and $G - v$ are as in the entry on subgraphs. Cycles are as in the entry on cycles in a graph; bipartitions and bipartite graphs are as in the entry on bipartite graphs; $k$-colorings, proper colorings and the chromatic number $\chi(G)$ are as in the entry on vertex coloring and chromatic number. The restriction $f|_X$ of a function is as in the entry on adding or removing an element, and the number of elements $|A|$ is as in the entry on the uniqueness of the number of elements.

**Maximum degree.** For a graph $G = (V, E)$ the set of integers $\{\deg_G(v) : v \in V\}$ is nonempty and bounded above by $|V| - 1$ (item (1) of the entry on degree and the handshake lemma), so it has a greatest element. It is called the **maximum degree** of $G$ and is denoted $\Delta(G)$. Thus $\Delta(G)$ is the degree of some vertex, $\deg_G(v) \le \Delta(G)$ for every $v \in V$, and $0 \le \Delta(G) \le |V| - 1$. This symbol, with a graph in the parentheses, is different from the triangle $\Delta(a, b, c)$ of the course on complex analysis.

The following hold. Below, $G = (V, E)$ is a graph.

1. (Subgraphs) If $H = (V', E')$ is a subgraph of $G$ and $c$ is a proper $k$-coloring of $G$, then the restriction $c|_{V'}$ is a proper $k$-coloring of $H$. Hence $\chi(H) \le \chi(G)$. Also $\Delta(H) \le \Delta(G)$.
2. (Pairwise adjacent vertices) If $S$ is a nonempty subset of $V$ and any two different vertices of $S$ are adjacent in $G$, then every proper coloring of $G$ is injective on $S$, and $\chi(G) \ge |S|$. In particular, the complete graph on $V$ has chromatic number $|V|$, and $\chi(K_n) = n$ for every natural number $n$. Also, if $G$ has a subgraph isomorphic to $K_m$, then $\chi(G) \ge m$.
3. (Graphs with chromatic number $1$) $\chi(G) = 1$ exactly when $E = \emptyset$.
4. (Graphs with chromatic number at most $2$) If $c$ is a proper $2$-coloring of $G$, then $(c^{-1}(\{1\}), c^{-1}(\{2\}))$ is a bipartition of $G$. Conversely, if $(A, B)$ is a bipartition of $G$, then the function giving $1$ to the vertices of $A$ and $2$ to the vertices of $B$ is a proper $2$-coloring of $G$. Hence
   - (i) $\chi(G) \le 2$ exactly when $G$ is bipartite;
   - (ii) $\chi(G) = 2$ exactly when $G$ is bipartite and $E \ne \emptyset$;
   - (iii) if $G$ has a cycle of odd length, then $\chi(G) \ge 3$.
5. (Upper bound by the maximum degree) $\chi(G) \le \Delta(G) + 1$; that is, $G$ has a proper $(\Delta(G) + 1)$-coloring.

In the proofs we use, for the order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7), (L1)–(L3), item 2 (a least element of a nonempty set of natural numbers) and item 4 (a greatest element of a set of integers bounded above) of the statement of the well-ordering principle.
:::

## 직관

채색수를 위에서 누르려면 실제로 칠해 보이면 되고, 아래에서 받치려면 어떻게 칠해도 색이 모자란다는 것을 보여야 합니다. 서로 인접한 꼭짓점 $m$개는 모두 다른 색을 받아야 하므로 색이 $m$가지 이상 필요합니다((2)). 부분그래프는 원래 그래프의 색칠을 그대로 물려받으므로 원래 그래프보다 많은 색이 필요하지 않습니다((1)).

두 가지 색으로 칠하는 것은 꼭짓점을 두 편으로 나누는 것과 같습니다. 색 $1$을 받은 꼭짓점과 색 $2$를 받은 꼭짓점이 두 편이고, 변은 늘 두 편을 잇습니다((4)). 다만 변이 하나도 없으면 한 가지 색으로 충분하므로, 이분 그래프의 채색수는 $1$일 수도 있습니다.

$\chi(G) \le \Delta(G) + 1$은 꼭짓점을 하나씩 칠해 나갈 때 막히지 않는다는 뜻입니다. 한 꼭짓점의 이웃은 많아야 $\Delta(G)$개이므로 이웃이 쓴 색도 많아야 $\Delta(G)$가지이고, $\Delta(G) + 1$가지 색 가운데 적어도 하나는 남습니다. 증명은 이것을 "꼭짓점 하나를 지운 그래프를 먼저 칠하고, 지운 꼭짓점에 남은 색을 준다"는 귀납법으로 적습니다.

## 증명

:::idea
(1)은 색칠을 부분그래프로 제한하고, (2)는 서로 인접한 꼭짓점의 색이 모두 달라 단사가 되는 것을 센다. (3), (4)는 한 색과 두 색의 색칠을 꼭짓점의 나눔으로 읽는다. (5)는 꼭짓점의 개수에 대한 귀납법으로, $G - v$의 올바른 색칠에 $v$의 이웃이 쓰지 않은 가장 작은 색을 더한다.
:::

:::hint
(5)에서 $v$의 이웃이 쓰는 색의 집합은 이웃 집합 $\Gamma_G(v)$의 상이므로 원소가 많아야 $\deg_G(v)$개입니다.
:::

:::proof
이 증명에서 "색칠의 (n)"은 [[graph-coloring|꼭짓점 색칠과 채색수]]의 (n)을, "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을 뜻한다.

**최대 차수가 정해진다는 것.** $V \ne \emptyset$이므로 집합 $\{\deg_G(v) : v \in V\}$는 공집합이 아니고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 그 원소는 $0$ 이상 $|V| - 1$ 이하이다. [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소가 있다. 그것은 이 집합의 원소이므로 $0 \le \Delta(G) \le |V| - 1$이다.

**(1)의 증명.** $c|_{V'}$은 $V'$에서 $\{1, \dots, k\}$로의 함수이다([[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 제한). $\{u, v\} \in E'$이면 $E' \subseteq E$이므로 $c|_{V'}(u) = c(u) \ne c(v) = c|_{V'}(v)$이다. 따라서 $c|_{V'}$은 $H$의 올바른 $k$-색칠이다. $c$를 $G$의 올바른 $\chi(G)$-색칠로 잡으면(색칠의 (2)) $H$의 올바른 $\chi(G)$-색칠이 생기므로 색칠의 (2)에 의해 $\chi(H) \le \chi(G)$이다. $\Delta(H) = \deg_H(v)$인 $v \in V'$을 잡으면 부분그래프의 (4)의 (i)에 의해 $\deg_H(v) \le \deg_G(v) \le \Delta(G)$이다.

**(2)의 증명.** $c$가 $G$의 올바른 $k$-색칠이고 $u, v \in S$, $u \ne v$이면 $\{u, v\} \in E$이므로 $c(u) \ne c(v)$이다. 곧 $c$는 $S$ 위에서 단사이고, 제한 $c|_S : S \to \{1, \dots, k\}$는 단사이다. [[finite-set]]의 (F2)에 의해 $\{1, \dots, k\}$는 원소를 $k$개 가지므로 [[number-of-elements-is-unique]]의 3에 의해 $|S| \le k$이다. $k = \chi(G)$로 두면 $\chi(G) \ge |S|$이다.

$V$ 위의 완전그래프에서는 [[graph|그래프]]의 (4)의 (iii)에 의해 $S = V$가 이 가정을 만족하므로 채색수는 $|V|$ 이상이고, 색칠의 (1)에 의해 $|V|$ 이하이므로 (L2)에 의해 $|V|$이다. $K_n$의 꼭짓점 집합 $\{1, \dots, n\}$은 원소를 $n$개 갖는다. $H$가 $G$의 부분그래프이고 $K_m$과 동형이면 색칠의 (4)에 의해 $\chi(H) = \chi(K_m) = m$이고, (1)에 의해 $\chi(G) \ge \chi(H) = m$이다.

**(3)의 증명.** $\{1\}$은 원소가 하나이므로 $G$의 $1$-색칠은 모든 꼭짓점에 $1$을 주는 함수 $c$ 하나뿐이고, $c^{-1}(\{1\}) = V$이다. 색칠의 (3)에 의해 $c$가 올바른 것은 정확히 $e \subseteq V$인 $e \in E$가 없을 때인데, $E$의 원소는 모두 $V$의 부분집합이므로([[graph|그래프]]의 정의의 (ii)) 이것은 $E = \emptyset$과 같다. 색칠의 (2)에 의해 올바른 $1$-색칠이 있는 것은 정확히 $1 \ge \chi(G)$일 때이고, 색칠의 (1)에 의해 $\chi(G) \ge 1$이므로 (L2)에 의해 이것은 $\chi(G) = 1$과 같다.

**(4)의 증명.** $c$를 올바른 $2$-색칠이라 하고 $A = c^{-1}(\{1\})$, $B = c^{-1}(\{2\})$라 하자. $c$의 값은 $1$이나 $2$이므로 $A \cup B = V$이고, $1 \ne 2$이므로 $A \cap B = \emptyset$이다. 색칠의 (3)에 의해 $e \subseteq A$이거나 $e \subseteq B$인 $e \in E$는 없으므로, [[bipartite-graph|이분 그래프]]의 (1)에 의해 $(A, B)$는 이분할이다.

거꾸로 $(A, B)$가 이분할이라 하자. $A \cup B = V$, $A \cap B = \emptyset$이므로 $(A \times \{1\}) \cup (B \times \{2\})$는 $V$에서 $\{1, 2\}$로의 함수 $c$이고, $A$에서 값이 $1$, $B$에서 값이 $2$이다. $\{u, v\} \in E$이면 이분 그래프의 (1)에 의해 $u \in A$인 것은 정확히 $v \in B$일 때이다. $u \in A$이면 $v \in B$이므로 $c(u) = 1 \ne 2 = c(v)$이다. $u \notin A$이면 $u \in B$이고 $v \notin B$이므로 $v \in A$이어서 $c(u) = 2 \ne 1 = c(v)$이다. 따라서 $c$는 올바르다.

(i) 색칠의 (2)에 의해 $\chi(G) \le 2$인 것은 정확히 올바른 $2$-색칠이 있을 때이고, 위의 두 문단에 의해 이것은 정확히 이분할이 있을 때이다.

(ii) $\chi(G)$는 $1$ 이상인 정수이므로 (Z5), (Z1)에 의해 $\chi(G) = 2$인 것은 정확히 $\chi(G) \le 2$이고 $\chi(G) \ne 1$일 때이다. (i)과 (3)에 의해 이것은 $G$가 이분 그래프이고 $E \ne \emptyset$일 때이다.

(iii) [[bipartite-iff-no-odd-cycle|홀수 사이클과 이분 그래프]]의 (2)에 의해 $G$는 이분 그래프가 아니므로 (i)에 의해 $\chi(G) \le 2$가 아니다. (Z5)에 의해 $2 < \chi(G)$이고 (Z1)에 의해 $3 \le \chi(G)$이다.

**(5)의 증명.** 색칠의 (2)에 의해 올바른 $(\Delta(G) + 1)$-색칠이 있다는 것을 보이면 된다. $n \ge 1$인 정수 $n$에 대한 귀납법([[mathematical-induction|수학적 귀납법]])으로 "꼭짓점이 $n$개인 모든 그래프 $G$에 올바른 $(\Delta(G) + 1)$-색칠이 있다"를 보인다.

$n = 1$이면 [[graph|그래프]]의 (3)에 의해 $E = \emptyset$이고 $\Delta(G) = 0$이며, (3)의 증명에서 본 것처럼 모든 꼭짓점에 $1$을 주는 함수가 올바른 $1$-색칠이다.

$n \ge 1$에서 성립한다고 하고 $G$를 꼭짓점이 $n + 1$개인 그래프라 하자. $v \in V$를 잡자. $n + 1 \ge 2$이므로 $V \ne \{v\}$이고(원소가 하나인 집합은 원소를 $1$개 갖고, 원소의 개수의 유일성과 $1 \ne n + 1$), 부분그래프의 (6)에 의해 $G - v$는 꼭짓점이 $n$개이고 변 집합이 $\{e \in E : v \notin e\}$인 그래프이다. 귀납 가정에 의해 $G - v$의 올바른 $(\Delta(G - v) + 1)$-색칠 $c'$이 있다. 부분그래프의 (2)의 (i)에 의해 $G - v$는 $G$의 부분그래프이므로 (1)에 의해 $\Delta(G - v) \le \Delta(G)$이고, (Z7)과 색칠의 (2)에 의해 $c'$은 $G - v$의 올바른 $(\Delta(G) + 1)$-색칠이기도 하다. $D = \{1, \dots, \Delta(G) + 1\}$이라 하자.

[[graph|그래프]]의 (2)의 (i)에 의해 $\Gamma_G(v) \subseteq V - \{v\}$이므로 상 $U = c'(\Gamma_G(v))$가 정해지고, [[image-of-finite-set|유한집합의 상]]의 1과 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해
$$
|U| \le |\Gamma_G(v)| = \deg_G(v) \le \Delta(G)
$$
이다. $U \subseteq D$이고 $D$는 원소를 $\Delta(G) + 1$개 가지므로([[finite-set]]의 (F2)), $U = D$이면 $\Delta(G) + 1 \le \Delta(G)$가 되어 (L3), (L1)에 어긋난다. 따라서 $D - U$는 공집합이 아닌 자연수의 집합이고, 정렬 원리의 2에 의해 최소 원소 $j$가 있다. $v \notin V - \{v\}$이므로 $c = c' \cup \{(v, j)\}$는 $V$에서 $D$로의 함수이고, $V - \{v\}$에서 $c'$과 같으며 $c(v) = j$이다.

$c$가 올바르다는 것을 보이자. $\{x, y\} \in E$라 하자. $v \notin \{x, y\}$이면 $\{x, y\}$는 $G - v$의 변이므로 $c(x) = c'(x) \ne c'(y) = c(y)$이다. $v \in \{x, y\}$이면 [[graph|그래프]]의 (2)의 (i)에 의해 $x \ne y$이므로 둘 가운데 하나만 $v$이다. $x = v$라 하면 $y \in \Gamma_G(v)$이므로 $c(y) = c'(y) \in U$이고 $c(v) = j \notin U$이어서 $c(x) \ne c(y)$이다. $y = v$일 때도 같다. 따라서 $c$는 $G$의 올바른 $(\Delta(G) + 1)$-색칠이다. 모든 그래프의 꼭짓점의 개수는 $1$ 이상이므로 (5)가 성립한다.
:::

## 예시와 반례

:::example[꼭짓점 다섯인 사이클 모양 그래프]
$V = \{1, 2, 3, 4, 5\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 5\}, \{5, 1\}\}$인 그래프 $G$에서 $1, 2, 3, 4, 5, 1$은 길이 $5$인 사이클이므로 (4)의 (iii)에 의해 $\chi(G) \ge 3$입니다. 모든 꼭짓점의 차수가 $2$이므로 $\Delta(G) = 2$이고 (5)에 의해 $\chi(G) \le 3$입니다. 따라서 $\chi(G) = 3 = \Delta(G) + 1$입니다. 실제로 $c(1) = 1$, $c(2) = 2$, $c(3) = 1$, $c(4) = 2$, $c(5) = 3$은 다섯 변의 두 끝에 $1 \ne 2$, $2 \ne 1$, $1 \ne 2$, $2 \ne 3$, $3 \ne 1$을 주는 올바른 $3$-색칠입니다.
:::

:::counterexample[삼각형에 떨어진 꼭짓점 하나를 더한 그래프]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 1\}\}$인 그래프 $G$는 완전그래프도 아니고 꼭짓점들을 한 바퀴로 잇는 사이클 모양 그래프도 아니며, 차수가 $2, 2, 2, 0$이어서 모든 꼭짓점의 차수가 같지도 않습니다. 그래도 $\{1, 2, 3\}$의 서로 다른 두 꼭짓점이 인접하므로 (2)에 의해 $\chi(G) \ge 3$이고, $\Delta(G) = 2$이므로 (5)에 의해 $\chi(G) = 3 = \Delta(G) + 1$입니다. 따라서 "완전그래프도 홀수 길이의 사이클 모양도 아닌 그래프는 $\chi(G) \le \Delta(G)$"라는 문장은 연결이 아닌 그래프에서 틀릴 수 있습니다.
:::

## 확인 질문

:::check[꼭짓점이 3개이고 변이 없는 그래프의 채색수는 2 인가?]
아닙니다. 변이 없으므로 (3)에 의해 채색수는 $1$입니다. 이 그래프는 [[bipartite-graph|이분 그래프]]의 (5)의 (i)에 의해 이분 그래프이므로, "이분 그래프의 채색수는 $2$"는 변이 있는 이분 그래프에서만 맞습니다((4)의 (ii)).
:::

:::check[모든 꼭짓점의 차수가 1 이하인 그래프의 채색수는 얼마일 수 있는가?]
$1$이거나 $2$입니다. $\Delta(G) \le 1$이므로 (5)와 (Z7)에 의해 $\chi(G) \le 2$이고, [[graph-coloring|꼭짓점 색칠과 채색수]]의 (1)에 의해 $\chi(G) \ge 1$입니다. (3)에 의해 변이 없으면 $1$, 변이 있으면 $2$입니다. 예를 들어 $K_2$의 채색수는 (2)에 의해 $2$입니다.
:::
