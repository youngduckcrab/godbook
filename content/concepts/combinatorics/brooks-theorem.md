---
title: 브룩스 정리
title_en: Brooks' Theorem
aliases: [브룩스의 정리, Brooks 정리, χ ≤ Δ, Brooks' theorem]
kind: theorem
field: combinatorics
msc: ["05C15"]
level: undergrad
summary: 그래프가 최대 차수에 1을 더한 개수의 꼭짓점으로 된 완전그래프와 동형인 부분그래프를 갖지 않고, 최대 차수가 2이면서 길이가 홀수인 사이클을 갖는 경우도 아니면, 최대 차수만큼의 색으로 올바르게 칠할 수 있다. 두 경우에는 채색수가 최대 차수에 1을 더한 수이다. 연결 가정이 없는 꼴이고, 증명은 최소 반례와 켐페 사슬의 맞바꾸기로 한다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, image-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, bipartite-graph, bipartite-iff-no-odd-cycle, graph-coloring, bounds-for-chromatic-number, pendant-path-lemma, kempe-chain]
proof: full
sources:
  - ref: cranston-rabern-brooks-theorem
    loc: "번호 없는 서론, Brooks’ Theorem 과 그 뒤 두 문단, p.2 (cr.txt:55–79); 2. Kempe chains, Proof 2 of Brooks’ Theorem, pp.4–5 (cr.txt:177–205)"
    checked: original
    note: "55–56 의 진술은 '최대 차수 Δ 인 모든 그래프 G 는 (i) G 가 K_{Δ+1} 을 품거나 (ii) Δ = 2 이고 G 가 홀수 사이클을 품는 경우가 아니면 Δ-색칠을 갖는다'이고 연결 가정이 없다. 이 항목의 (3)이 이 진술이고 (ㄱ), (ㄴ)이 출처의 (i), (ii)이다. 72–79 는 꼭짓점의 개수가 가장 작은 반례 G 에서 모든 v 에 대해 G − v 가 Δ-색칠 가능하고, G − v 의 모든 Δ-색칠에서 v 의 이웃이 Δ 개의 색을 모두 쓰므로 G 가 Δ-정칙이라고 적는다. 이 항목은 Δ-정칙을 쓰지 않고 (2)의 증명의 (가), (나)에서 그 꼭짓점 v 의 차수만 Δ 임을 보인다. 또 출처는 χ ≤ max{3, ω, Δ} 꼴로 G − v 를 다루는데, 이 항목은 Δ(G − v) < Δ(G) 인 경우를 '채색수의 어림' 항목의 (5)로 따로 처리한다. Proof 2 의 Claim 1–4 는 (2)의 증명의 (라)–(사)이다. Claim 1(184–185)은 C_{i,j} = C_{j,i} 라고 적고 이 항목의 (라)는 'v^c_j 가 v^c_i 의 켐페 사슬에 든다'고 적는다. Claim 2(186–192)의 증명은 차수가 3 이상인 꼭짓점 가운데 'v_i 에 가장 가까운' 것을 하나뿐인 것으로 잡는데, 이 항목은 거리를 쓰지 않고 '매달린 경로 보조정리' 항목의 (4), (5)로 대신한다. Claim 3(193–195)과 Claim 4(196–205)에서 셋째 색이 있다는 것은 Δ ≥ 3 을 쓴다. 출처 57–59 는 Δ ≥ 3 인 경우를 주로 다룬다고 적고, 이 항목은 (2)에 Δ ≥ 3 을 가정으로 두고 Δ ≤ 2 를 (3)의 증명에서 따로 다룬다. Claim 4 의 첫 문장은 v 의 이웃이 서로 모두 인접하면 G = K_{Δ+1} 이라고 적는데, 연결 가정이 없는 이 진술에서 나오는 것은 G 가 K_{Δ+1} 과 동형인 부분그래프를 갖는다는 것이고, 이 항목의 (2)는 그것을 결론으로 둔다. Claim 4 의 'u ∈ C′_{1,2}' 는 Claim 3 을 첫 색칠에 쓴 뒤 경로의 꼭짓점이 맞바꾼 사슬 밖에 있다는 것으로 얻는데, (2)의 증명의 (사)의 (β)가 그 단계를 '켐페 사슬과 맞바꾸기' 항목의 (1)의 (iv)로 적는다. 출처의 맞바꾸기는 G − v 의 색칠 위에서 하고, 이 항목도 그렇다. 확인 질문 'K4에서 변 하나를 지운 그래프의 채색수를 브룩스 정리로 구하면?'의 그래프는 출처 p.6 (cr.txt:243) 이 diamond 라 부르는 'K_4 에서 변 하나를 뺀 그래프'와 같은 대상이다(출처는 다른 증명에서 그것을 쓴다)."
  - ref: levin-discrete-mathematics
    loc: "2.5 Coloring, 소절 Coloring Vertices 의 최대 차수 문단 source/sec_gt-coloring.ptx:562–602, Theorem 2.5.7 (Brooks' Theorem, 604–614)과 뒤 문단 616–621"
    checked: original
    note: "Theorem 2.5.7 은 '모든 그래프 G 는 완전그래프나 홀수 사이클이 아니면 χ(G) ≤ Δ(G) 이고, 그 두 경우에는 χ(G) = Δ(G) + 1' 이라고 진술하고, 616–620 은 증명을 싣지 않는다고 적는다. 이 절에는 연결 가정이 없다. 삼각형에 떨어진 꼭짓점 하나를 더한 그래프는 완전그래프도 사이클도 아니면서 χ = 3, Δ = 2 이고, 꼭짓점이 둘이고 변이 없는 그래프는 χ = 1, Δ = 0 이어서 이 진술의 결론이 성립하지 않는다. 이 항목의 (3)에서는 앞의 그래프가 (ㄴ)을, 뒤의 그래프가 (ㄱ)을 만족한다. 연결 그래프에 대한 꼴은 '연결 그래프의 브룩스 정리' 항목의 (3)이다. 592–602 는 K_n 과 홀수 사이클에서 χ = Δ + 1 이라고 적는다((1)). 반례 '최대 차수가 2인 경우의 (2)'의 그래프는 그 홀수 사이클의 길이 5 인 경우이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.8 Graph Coloring, Corollary 5.8.11 뒤 문단과 Theorem 5.8.12 (Brooks’s Theorem), p.121 (cgt.txt:5566–5573); Exercises 5.8 의 5번, p.124 (cgt.txt:5694–5709)"
    checked: original
    note: "Theorem 5.8.12 는 'G 가 K_n 이나 C_{2n+1} 이 아니면 χ ≤ Δ' 라고 진술한다. 이 절 첫머리(p.118, cgt.txt:5428)는 따로 말하지 않으면 그래프를 연결 그래프로 가정한다고 적으므로 이것은 연결 그래프에 대한 진술이다. 연결 가정을 빼고 읽으면 위의 두 그래프에서 성립하지 않는다. Corollary 5.8.11 뒤 문단(5567–5568)은 홀수 길이의 사이클이 Δ = 2, χ = 3 이고 K_n 이 Δ = n − 1, χ = n 이라고 적는다((1)). 반례 '최대 차수가 2인 경우의 (2)'의 그래프는 앞의 것의 길이 5 인 경우이다. Exercises 5.8 의 5번은 Lovász 의 증명(정칙 그래프로 줄이고, 2-연결이 아닌 경우와 2-연결인 경우로 나누어 탐욕 색칠을 쓴다)을 단계별로 증명하라고 한다. 이 항목은 그 길을 쓰지 않는다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "6.3 The Brooks theorems, Theorem 6.3.1 (Little Brooks theorem), p.305 와 Theorem 6.3.2 (Brooks theorem), p.306 (g.txt:14652–14725)"
    checked: original
    note: "Theorem 6.3.2 는 연결이고 고리가 없는 다중그래프 G 가 완전그래프도 길이가 홀수인 사이클도 아니면 최대 차수 α 만큼의 색으로 올바르게 칠할 수 있다고 진술하고, 증명은 [CraRab15] 와 교과서들을 가리킨다. Theorem 6.3.1 은 같은 다중그래프의 (α + 1)-색칠이고 '채색수의 어림' 항목의 (5)에 해당한다. 두 정리 사이의 문단(p.306, g.txt:14701–14712)은 α + 1 을 줄일 수 없는 예로 홀수 n 의 사이클 C_n(α = 2 이고 2-색칠이 없다)과 완전그래프 K_n(α = n − 1 이고 비둘기집 원리로 (n − 1)-색칠이 없다)을 든다. 이 항목의 (1)과 같은 내용이고, 반례 '최대 차수가 2인 경우의 (2)'의 그래프는 그 C_n 의 n = 5 인 경우이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(브룩스 보조정리 (2)의 (마)·(사) 통독, 출처 반례 확인). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 동형사상과 $\cong$은 [[graph-isomorphism|그래프의 동형]]의 것이고, 부분그래프, $G[S]$, $G - v$는 [[subgraph|부분그래프]]의 것이다. 사이클과 그 길이는 [[cycle-in-a-graph|그래프의 사이클]]의 것이고, $k$-색칠, 올바른 색칠, 채색수 $\chi(G)$는 [[graph-coloring|꼭짓점 색칠과 채색수]]의 것이며, 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]]의 것이다. $(i, j)$-부분그래프 $G^c_{i,j}$, 켐페 사슬, 맞바꾼 색칠은 [[kempe-chain|켐페 사슬과 맞바꾸기]]의 것이다.

$G = (V, E)$가 그래프일 때 다음 두 조건을 생각한다.

- (ㄱ) $G$가 $K_{\Delta(G) + 1}$과 동형인 부분그래프를 갖는다.
- (ㄴ) $\Delta(G) = 2$이고 $G$에 길이가 홀수인 사이클이 있다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $\Delta = \Delta(G)$이다.

1. (두 예외) $G$가 (ㄱ)이나 (ㄴ)을 만족하면 $\chi(G) = \Delta + 1$이다.
2. (한 꼭짓점만 칠할 수 없을 때) $\Delta \ge 3$이고 $v \in V$, $V \ne \{v\}$이며, $G - v$에는 올바른 $\Delta$-색칠이 있는데 $G$에는 없다고 하자. 그러면 $\deg_G(v) = \Delta$이고 $v$의 서로 다른 두 이웃은 모두 인접한다. 따라서 $S = \{v\} \cup \Gamma_G(v)$는 원소를 $\Delta + 1$개 갖고, $G[S]$는 $S$ 위의 완전그래프이며 $K_{\Delta + 1}$과 동형이다. 곧 $G$는 (ㄱ)을 만족한다.
3. (브룩스 정리) $\Delta \le 1$이면 $G$는 (ㄱ)을 만족한다. $G$가 (ㄱ)도 (ㄴ)도 만족하지 않으면 $\Delta \ge 2$이고 $G$의 올바른 $\Delta$-색칠이 있다. 곧 $\chi(G) \le \Delta$이다.
4. (판정) $\chi(G) \le \Delta$인 것은 정확히 $G$가 (ㄱ)도 (ㄴ)도 만족하지 않을 때이다. 그 밖의 경우에는 $\chi(G) = \Delta + 1$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 2(자연수의 공집합이 아닌 부분집합의 최소 원소)를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, the neighbourhood $\Gamma_G(v)$, complete graphs and $K_n$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma; isomorphisms and $\cong$ are as in the entry on graph isomorphism; subgraphs, $G[S]$ and $G - v$ are as in the entry on subgraphs. Cycles and their lengths are as in the entry on cycles in a graph; $k$-colorings, proper colorings and the chromatic number $\chi(G)$ are as in the entry on vertex coloring and the chromatic number; the maximum degree $\Delta(G)$ is as in the entry on bounds for the chromatic number. The $(i, j)$-subgraph $G^c_{i,j}$, Kempe chains and swapped colorings are as in the entry on Kempe chains and swaps.

For a graph $G = (V, E)$ we consider the following two conditions.

- (A) $G$ has a subgraph isomorphic to $K_{\Delta(G) + 1}$.
- (B) $\Delta(G) = 2$ and $G$ has a cycle of odd length.

The following hold. Below, $G = (V, E)$ is a graph and $\Delta = \Delta(G)$.

1. (The two exceptions) If $G$ satisfies (A) or (B), then $\chi(G) = \Delta + 1$.
2. (When only one vertex cannot be colored) Suppose $\Delta \ge 3$, $v \in V$, $V \ne \{v\}$, and $G - v$ has a proper $\Delta$-coloring while $G$ does not. Then $\deg_G(v) = \Delta$ and any two distinct neighbours of $v$ are adjacent. Hence $S = \{v\} \cup \Gamma_G(v)$ has $\Delta + 1$ elements, $G[S]$ is the complete graph on $S$, and $G[S]$ is isomorphic to $K_{\Delta + 1}$. That is, $G$ satisfies (A).
3. (Brooks' theorem) If $\Delta \le 1$, then $G$ satisfies (A). If $G$ satisfies neither (A) nor (B), then $\Delta \ge 2$ and $G$ has a proper $\Delta$-coloring; that is, $\chi(G) \le \Delta$.
4. (Criterion) $\chi(G) \le \Delta$ exactly when $G$ satisfies neither (A) nor (B). Otherwise $\chi(G) = \Delta + 1$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7), (L1)–(L3) and statement 2 (least elements of nonempty sets of natural numbers) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

최대 차수가 $\Delta$이면 꼭짓점마다 이웃이 $\Delta$개 이하이므로, 이웃이 쓴 색을 피해 $\Delta + 1$개의 색으로 칠할 수 있습니다([[bounds-for-chromatic-number|채색수의 어림]]의 (5)). 색 하나를 아끼려면 꼭짓점 $v$의 이웃들이 $\Delta$개의 색을 다 써 버리는 일을 피해야 합니다. 브룩스 정리는 그 일을 끝내 피할 수 없는 그래프가 $K_{\Delta + 1}$을 품는 그래프와, 최대 차수가 $2$이고 홀수 사이클을 품는 그래프뿐이라는 정리입니다.

증명의 뼈대는 (2)입니다. $v$를 뺀 그래프는 $\Delta$개의 색으로 칠했는데 $v$에 줄 색이 없다고 합시다. 그러면 $v$의 이웃 $\Delta$개가 색을 하나씩 나누어 갖고, 켐페 사슬의 맞바꾸기로 색칠을 어떻게 바꾸어도 그 상황이 유지되어야 합니다. 이 제약이 아주 강해서, 두 이웃 $v_i$, $v_j$(색 $i$와 $j$인 이웃)의 $(i, j)$-켐페 사슬은 $v_i$에서 $v_j$로 가는 경로여야 하고(그렇지 않으면 그 경로 위의 한 꼭짓점을 다시 칠해 사슬을 끊을 수 있습니다), 같은 $v_i$에서 나가는 두 경로는 $v_i$에서만 만나야 합니다. 마지막으로 인접하지 않은 두 이웃이 있으면 맞바꾸기 한 번으로 이 성질을 깨뜨릴 수 있으므로, $v$의 이웃은 서로 모두 인접하고 $v$와 함께 $K_{\Delta + 1}$을 이룹니다.

(2)의 가정 $\Delta \ge 3$은 마지막 단계에서 인접하지 않은 두 이웃의 색 말고 셋째 색을 잡는 데 쓰입니다. 같은 이웃에서 나가는 두 경로를 견주는 단계도 서로 다른 세 색에 대한 것입니다. 최대 차수가 $2$인 홀수 사이클에서는 셋째 색이 없고, (2)의 결론도 성립하지 않습니다(반례 '최대 차수가 2인 경우의 (2)'). 그래서 $\Delta \le 2$는 켐페 사슬 없이 따로 다룹니다: $\Delta \le 1$이면 늘 (ㄱ)이고, $\Delta = 2$이고 홀수 사이클이 없으면 이분 그래프여서 두 색이면 됩니다.

## 증명

:::idea
(1)은 채색수의 어림의 (2), (4), (5)를 모은 것이다. (2)는 $G - v$의 모든 올바른 $\Delta$-색칠 $c$에 대해, $v$의 이웃이 색마다 하나씩 있고, 색 $i$인 이웃 $v^c_i$는 $G - v$에서 다른 색마다 이웃을 하나씩 가지며, $v^c_i$와 $v^c_j$를 잇는 $(i, j)$-켐페 사슬이 경로이고, 두 사슬이 $v^c_i$에서만 만난다는 것을 차례로 보인다. 어느 단계에서든 어긋나면 꼭짓점 하나를 다시 칠하거나 켐페 사슬에서 맞바꾸어, $v$의 이웃에서 빠진 색이 생기게 만든다. (3)은 꼭짓점의 개수가 가장 작은 반례에 (2)를 쓴다.
:::

:::hint
(2)에서 $G - v$의 올바른 $\Delta$-색칠 $c$마다 $v$의 이웃이 $\Delta$개의 색을 모두 써야 합니다. 아니면 빠진 색을 $v$에 주면 됩니다. 이것을 $c$를 바꾼 다른 색칠에도 쓸 수 있도록 "모든 $c$에 대해" 보이십시오.
:::

:::hint
$v^c_i$와 $v^c_j$의 $(i, j)$-켐페 사슬에서 $v^c_i$의 차수는 $1$입니다. [[pendant-path-lemma|매달린 경로 보조정리]]로 $v^c_i$에서 시작하는 매달린 경로를 잡고, 그 끝의 차수가 $3$ 이상이면 그 끝 꼭짓점을 이웃이 쓰지 않은 색으로 다시 칠해 보십시오. 그 이웃 가운데 셋 이상이 같은 색입니다.
:::

:::hint
(3)은 (ㄱ)도 (ㄴ)도 만족하지 않으면서 올바른 $\Delta$-색칠이 없는 그래프 가운데 꼭짓점이 가장 적은 것 $G$를 잡습니다. $G - v$의 최대 차수가 $\Delta(G)$보다 작으면 채색수의 어림의 (5)로, 같으면 $G$의 최소성으로 $G - v$를 $\Delta(G)$개의 색으로 칠합니다.
:::

:::proof
이 증명에서 "켐페의 (n)"은 [[kempe-chain|켐페 사슬과 맞바꾸기]]의 (n)을, "어림의 (n)"은 [[bounds-for-chromatic-number|채색수의 어림]]의 (n)을, "색칠의 (n)"은 [[graph-coloring|꼭짓점 색칠과 채색수]]의 (n)을, "매달린 경로의 (n)"은 [[pendant-path-lemma|매달린 경로 보조정리]]의 (n)을, "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "상의 (n)"은 [[image-of-finite-set|유한집합의 상]]의 (n)을, "서로소의 (n)"은 [[disjoint-union-count]]의 (n)을 뜻한다. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 모든 꼭짓점 $u$에서 $\deg_G(u) = |\Gamma_G(u)|$이다.

**(1)의 증명.** 어림의 (5)에 의해 $\chi(G) \le \Delta + 1$이다. $G$가 (ㄱ)을 만족하면 어림의 (2)에 의해 $\chi(G) \ge \Delta + 1$이다. $G$가 (ㄴ)을 만족하면 어림의 (4)의 (iii)에 의해 $\chi(G) \ge 3 = \Delta + 1$이다. 어느 경우든 (L2)에 의해 $\chi(G) = \Delta + 1$이다.

**(2)의 증명.** $G_0 = G - v$로 두자. 부분그래프의 (4)의 (ii)에 의해 $u \in V - \{v\}$이면 $\Gamma_{G_0}(u) = \Gamma_G(u) - \{v\}$이다. $D = \{1, \dots, \Delta\}$로 두고, $G_0$의 올바른 $\Delta$-색칠 전체의 집합을 $\mathcal{K}$라 하자. 가정에 의해 $\mathcal{K}$는 공집합이 아니고, $G$의 올바른 $\Delta$-색칠은 없다. $c \in \mathcal{K}$이고 $i, j \in D$, $i \ne j$일 때 $c^{-1}(\{i, j\})$가 공집합이 아니면 $c$의 $(i, j)$-부분그래프 $(G_0)^c_{i,j}$를 이 증명 안에서 $H^c_{i,j}$로 쓴다. 아래 (가)–(바)는 모두 "모든 $c \in \mathcal{K}$에 대하여"의 진술이다.

**(가)** $c \in \mathcal{K}$이면 $c(\Gamma_G(v)) = D$이다. $c(\Gamma_G(v)) \subseteq D$이므로, $l \in D$이고 $l \notin c(\Gamma_G(v))$인 $l$이 있다고 하자. 켐페의 (4)에 의해 $v$에 $l$을 주고 나머지는 $c$와 같은 함수가 $G$의 올바른 $\Delta$-색칠이 되어 가정에 어긋난다.

**(나)** $c \in \mathcal{K}$이면 $\deg_G(v) = \Delta$이고 $c$는 $\Gamma_G(v)$ 위에서 단사이다. 따라서 $l \in D$마다 $\Gamma_G(v) \cap c^{-1}(\{l\})$은 원소를 정확히 $1$개 갖는다. 그 원소를 $v^c_l$로 쓴다. 증명: (가)와 상의 (1)에 의해 $\Delta = |D| = |c(\Gamma_G(v))| \le |\Gamma_G(v)| = \deg_G(v) \le \Delta$이므로 (L2)에 의해 모두 같다. 상의 (2)에 의해 $c$는 $\Gamma_G(v)$ 위에서 단사이다. $l \in D = c(\Gamma_G(v))$이므로 $\Gamma_G(v) \cap c^{-1}(\{l\})$은 공집합이 아니고, 그 두 원소는 $c$의 값이 같으므로 단사성에 의해 같다. 따라서 $\Gamma_G(v) = \{v^c_l : l \in D\}$이고, $l \ne l'$이면 $v^c_l \ne v^c_{l'}$이다.

**(다)** $c \in \mathcal{K}$, $i \in D$, $x = v^c_i$라 하자. 그러면 $c(\Gamma_{G_0}(x)) = D - \{i\}$이고 $c$는 $\Gamma_{G_0}(x)$ 위에서 단사이다. 따라서 $j \in D - \{i\}$마다 $\Gamma_{G_0}(x) \cap c^{-1}(\{j\})$는 원소를 정확히 $1$개 갖고, 켐페의 (1)의 (ii)에 의해 $\deg_{H^c_{i,j}}(v^c_i) = 1$이다. 증명: $v \in \Gamma_G(x)$이므로 [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $|\Gamma_{G_0}(x)| = \deg_G(x) - 1 \le \Delta - 1$이다. $c$가 올바르므로 $c(\Gamma_{G_0}(x)) \subseteq D - \{i\}$이다. $j \in D - \{i\}$이고 $j \notin c(\Gamma_{G_0}(x))$라 하자. 켐페의 (5)에 의해 $x$의 색만 $j$로 바꾼 함수 $c_1$은 $\mathcal{K}$의 원소이다. (나)에 의해 $\Gamma_G(v)$에서 $c$의 값이 $i$인 꼭짓점은 $x$뿐이고, $c_1(x) = j \ne i$이며 $\Gamma_G(v)$의 다른 꼭짓점에서는 $c_1 = c$이므로 $i \notin c_1(\Gamma_G(v))$이다. 이것은 $c_1$에 대한 (가)에 어긋난다. 따라서 $c(\Gamma_{G_0}(x)) = D - \{i\}$이고, 이 집합은 원소를 $\Delta - 1$개 가지므로 상의 (1)에 의해 $\Delta - 1 \le |\Gamma_{G_0}(x)| \le \Delta - 1$이다. 상의 (2)에 의해 $c$는 $\Gamma_{G_0}(x)$ 위에서 단사이고, (나)와 같은 논법으로 나머지가 나온다.

**(라)** $c \in \mathcal{K}$이고 $i, j \in D$, $i \ne j$이면 $v^c_j \in [v^c_i]_{H^c_{i,j}}$이다. 아니라고 하고 $K = [v^c_i]_{H^c_{i,j}}$에서 $i$와 $j$를 맞바꾼 색칠을 $c_2$라 하자. 켐페의 (2)의 (i)에 의해 $c_2 \in \mathcal{K}$이다. 켐페의 (2)의 (ii)에 의해 $c_2(v^c_i) = j$이고, $v^c_j \notin K$이므로 $c_2(v^c_j) = j$이며, $l \notin \{i, j\}$이면 $v^c_l \notin c^{-1}(\{i, j\}) \supseteq K$이므로 $c_2(v^c_l) = l$이다. (나)에 의해 $\Gamma_G(v) = \{v^c_l : l \in D\}$이므로 $i \notin c_2(\Gamma_G(v))$이고, 이것은 $c_2$에 대한 (가)에 어긋난다.

**(마)** $c \in \mathcal{K}$이고 $i, j \in D$, $i \ne j$이며 $H = H^c_{i,j}$라 하자. 그러면 $H$에서 $v^c_i$에서 시작하는 매달린 경로 $p$는, 그 길이를 $m$이라 할 때, $p(m) = v^c_j$이고 $\deg_H(p(m)) = 1$이며 $[v^c_i]_H = \{p(0), \dots, p(m)\}$이다. 이 $p$를 $c$의 **$(i, j)$-경로**라 부른다(이 증명 안에서 쓰는 이름이다). 증명: (다)에 의해 $\deg_H(v^c_i) = \deg_H(v^c_j) = 1$이므로 매달린 경로의 (1)에 의해 $p$가 있다. $\deg_H(p(m)) \ge 3$이라 하자(매달린 경로의 (2)의 (ii)). $u = p(m)$으로 두고 $a = c(u)$, $\{a, b\} = \{i, j\}$라 하자.

- $u \notin \Gamma_G(v)$이다. $u \in \Gamma_G(v)$라면 $c(u) \in \{i, j\}$와 (나)에 의해 $u \in \{v^c_i, v^c_j\}$인데, 이 둘의 $H$에서의 차수는 $1$이다.
- 따라서 $v \notin \Gamma_G(u)$이고 $T = \Gamma_{G_0}(u) = \Gamma_G(u)$는 원소를 $\Delta$개 이하 갖는다. 켐페의 (1)의 (ii)에 의해 $B = T \cap c^{-1}(\{b\}) = \Gamma_H(u)$는 원소를 $3$개 이상 갖는다. $c(T) \subseteq c(T - B) \cup \{b\}$이므로 상의 (1)과 서로소의 (2), (3)에 의해
  $$
  \begin{aligned}
  |c(T)| &\le |T - B| + 1 \\
  &= |T| - |B| + 1 \le \Delta - 2
  \end{aligned}
  $$
  이다. 그래서 $A = c(T) \cup \{a\}$는 원소를 $\Delta - 1$개 이하 갖고, [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $D \not\subseteq A$이다. $l \in D - A$를 잡으면 $l \ne a$이고, $b \in c(T)$이므로 $l \ne b$이다.
- 켐페의 (5)에 의해 $u$의 색만 $l$로 바꾼 함수 $c_1$은 $\mathcal{K}$의 원소이다. $u \notin \Gamma_G(v)$이므로 $c_1$은 $\Gamma_G(v)$ 위에서 $c$와 같고, $v^{c_1}_i = v^c_i$, $v^{c_1}_j = v^c_j$이다. $l \notin \{i, j\}$이므로 $c_1^{-1}(\{i, j\}) = c^{-1}(\{i, j\}) - \{u\}$이고, $H$의 꼭짓점 집합 $c^{-1}(\{i, j\})$는 $u$와 다른 $v^c_i$를 포함하므로 $H - u$가 정해지고, 부분그래프의 (3)에 의해 $H^{c_1}_{i,j} = H[c^{-1}(\{i, j\}) - \{u\}] = H - u$이다.
- 매달린 경로의 (4)를 $s = m$에 쓰면 $[v^c_i]_{H - u} = \{p(0), \dots, p(m - 1)\}$이다. $v^c_j$는 이 집합에 없다: $p(0) = v^c_i \ne v^c_j$이고, $1 \le t \le m - 1$이면 $\deg_H(p(t)) = 2$인데 $\deg_H(v^c_j) = 1$이다. 따라서 $v^{c_1}_j \notin [v^{c_1}_i]_{H^{c_1}_{i,j}}$이고, 이것은 $c_1$에 대한 (라)에 어긋난다.

그러므로 매달린 경로의 (2)의 (ii)에 의해 $\deg_H(p(m)) = 1$이고, 매달린 경로의 (5)에 의해 $[v^c_i]_H = \{p(0), \dots, p(m)\}$이며 그 가운데 $H$에서의 차수가 $1$인 꼭짓점은 정확히 $v^c_i$와 $p(m)$이다. (라)에 의해 $v^c_j \in [v^c_i]_H$이고 $\deg_H(v^c_j) = 1$, $v^c_j \ne v^c_i$이므로 $v^c_j = p(m)$이다.

**(바)** $c \in \mathcal{K}$이고 $i, j, k \in D$가 서로 다르면 $[v^c_i]_{H^c_{i,j}} \cap [v^c_i]_{H^c_{i,k}} = \{v^c_i\}$이다. $v^c_i$는 두 집합에 든다. $u \ne v^c_i$인 $u$가 두 집합에 든다고 하자. $c(u) \in \{i, j\} \cap \{i, k\} = \{i\}$이다. $p$와 $q$를 각각 $c$의 $(i, j)$-경로와 $(i, k)$-경로라 하고 길이를 $m$, $m'$이라 하자. (마)에 의해 $u = p(t)$인 $t$가 있고, $u \ne v^c_i = p(0)$이며 $c(u) = i \ne j = c(p(m))$이므로 $1 \le t \le m - 1$이다. 매달린 경로의 (2)의 (i)에 의해 $\Gamma_{H^c_{i,j}}(u) = \{p(t - 1), p(t + 1)\}$은 원소를 $2$개 갖는다. 같은 까닭으로 $u = q(t')$, $1 \le t' \le m' - 1$이고 $\Gamma_{H^c_{i,k}}(u)$는 원소를 $2$개 갖는다.

- (나)에 의해 $\Gamma_G(v)$에서 색이 $i$인 꼭짓점은 $v^c_i$뿐이므로 $u \notin \Gamma_G(v)$이고, $T = \Gamma_{G_0}(u) = \Gamma_G(u)$는 원소를 $\Delta$개 이하 갖는다.
- 켐페의 (1)의 (ii)에 의해 $B_j = T \cap c^{-1}(\{j\})$와 $B_k = T \cap c^{-1}(\{k\})$는 각각 $\Gamma_{H^c_{i,j}}(u)$, $\Gamma_{H^c_{i,k}}(u)$이므로 원소를 $2$개씩 갖고, 서로소이다. $c(T) \subseteq c(T - (B_j \cup B_k)) \cup \{j, k\}$이므로 서로소의 (1), (2), (3)과 상의 (1)에 의해 $|c(T)| \le (|T| - 4) + 2 \le \Delta - 2$이다. 그래서 $c(T) \cup \{i\}$는 원소를 $\Delta - 1$개 이하 갖고, 그것에 들지 않는 $l \in D$가 있다. $j, k \in c(T)$이므로 $l \notin \{i, j, k\}$이다.
- 켐페의 (5)에 의해 $u$의 색만 $l$로 바꾼 $c_1$은 $\mathcal{K}$의 원소이고, (마)의 증명과 같이 $v^{c_1}_i = v^c_i$, $v^{c_1}_j = v^c_j$, $H^{c_1}_{i,j} = H^c_{i,j} - u$이다. 매달린 경로의 (4)를 $s = t$에 쓰면 $[v^c_i]_{H^{c_1}_{i,j}} = \{p(0), \dots, p(t - 1)\}$이고, $p$는 단사이며 $t - 1 < m$이므로 $v^c_j = p(m)$은 이 집합에 없다. 이것은 $c_1$에 대한 (라)에 어긋난다.

**(사)** $v$의 서로 다른 두 이웃은 인접한다. $c \in \mathcal{K}$를 하나 잡는다. (나)에 의해 $v$의 서로 다른 두 이웃은 서로 다른 $a, b \in D$에 대한 $x = v^c_a$, $y = v^c_b$이다. $x$와 $y$가 인접하지 않는다고 하자. $\Delta \ge 3$이므로 $D - \{a, b\}$는 원소를 $\Delta - 2 \ge 1$개 갖고, 그 원소 $d$를 잡는다. $p$를 $c$의 $(a, b)$-경로, 그 길이를 $m$이라 하고 $u = p(1)$로 두자. 매달린 경로의 (2)의 (i)에 의해 $\Gamma_{H^c_{a,b}}(x) = \{u\}$이고, 켐페의 (1)의 (ii)에 의해 $u \in \Gamma_{G_0}(x)$, $c(u) = b$이다. $y \notin \Gamma_G(x)$이므로 $u \ne y$이다.

$K = [x]_{H^c_{a,d}}$에서 $a$와 $d$를 맞바꾼 색칠을 $c_2$라 하자. 켐페의 (2)의 (i)에 의해 $c_2 \in \mathcal{K}$이다. (라)에 의해 $v^c_d \in K$이고, (나)에 의해 $\Gamma_G(v)$에서 색이 $a$나 $d$인 꼭짓점은 $x$와 $v^c_d$뿐이다. 켐페의 (2)의 (ii)에 의해 $c_2(x) = d$, $c_2(v^c_d) = a$이고, $\Gamma_G(v)$의 나머지 꼭짓점은 $K$ 밖에 있어 색이 그대로이다. 따라서 $v^{c_2}_d = x$이고 $v^{c_2}_b = y$이다.

- (α) $u \in [y]_{H^{c_2}_{b,d}}$이다. $c(u) = b \notin \{a, d\}$이므로 $u \notin K$이고 $c_2(u) = b$이다. $c_2(x) = d$이고 $u \in \Gamma_{G_0}(x)$이므로 켐페의 (1)의 (iii)을 $c_2$에 쓰면 $u \in [x]_{H^{c_2}_{b,d}}$이다. (라)를 $c_2$와 두 색 $d$, $b$에 쓰면 $y = v^{c_2}_b \in [v^{c_2}_d]_{H^{c_2}_{d,b}} = [x]_{H^{c_2}_{b,d}}$이므로, 성분의 (2)에 의해 $[y]_{H^{c_2}_{b,d}} = [x]_{H^{c_2}_{b,d}} \ni u$이다.
- (β) $u \in [y]_{H^{c_2}_{a,b}}$이다. $1 \le t \le m$이면 $p(t) \notin K$이다: $c(p(t)) = b$이면 $K \subseteq c^{-1}(\{a, d\})$이므로 그렇고, $c(p(t)) = a$이면 $p(t) \ne p(0) = x$이고 $p(t) \in [x]_{H^c_{a,b}}$이므로 $p(t) \in K$라면 $c$와 $(i, j, k) = (a, b, d)$에 대한 (바)에 어긋난다. 따라서 $1 \le t \le m$에서 $c_2(p(t)) = c(p(t)) \in \{a, b\}$이다. [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (2)의 (iii)과 (5)의 (i)에 의해 $p$의 $1$부터 $m$까지의 부분은 $G_0$에서 $u$에서 $p(m) = y$로 가는 경로이고 지나는 꼭짓점이 모두 $c_2^{-1}(\{a, b\})$에 있으므로, 켐페의 (1)의 (iv)를 $c_2$에 쓰면 $y \in [u]_{H^{c_2}_{a,b}}$, 곧 $u \in [y]_{H^{c_2}_{a,b}}$이다.
- (γ) (α), (β)와 $u \ne y = v^{c_2}_b$에 의해 $[v^{c_2}_b]_{H^{c_2}_{b,d}} \cap [v^{c_2}_b]_{H^{c_2}_{b,a}}$는 $v^{c_2}_b$ 말고도 $u$를 원소로 갖는다. 이것은 $c_2$와 $(i, j, k) = (b, d, a)$에 대한 (바)에 어긋난다.

그러므로 $v$의 서로 다른 두 이웃은 인접한다.

**(2)의 결론.** (나)에 의해 $\deg_G(v) = \Delta$이다. [[graph|그래프]]의 (2)의 (i)에 의해 $v \notin \Gamma_G(v)$이므로 원소 하나를 더하거나 빼기의 (a)에 의해 $S = \{v\} \cup \Gamma_G(v)$는 원소를 $\Delta + 1$개 갖는다. $S$의 서로 다른 두 꼭짓점은, 하나가 $v$이면 다른 하나가 $v$의 이웃이므로 인접하고, 둘 다 $v$의 이웃이면 (사)에 의해 인접한다. 그 변은 $S$에 포함되므로 $G[S]$의 변이고, [[graph|그래프]]의 (4)의 (iii)에 의해 $G[S]$는 $S$ 위의 완전그래프이다. [[graph-isomorphism|그래프의 동형]]의 (6)에 의해 $G[S] \cong K_{\Delta + 1}$이고, 부분그래프의 (2)의 (i)에 의해 $G[S]$는 $G$의 부분그래프이다.

**(3)의 증명.** 먼저 $\Delta \le 1$이면 $G$가 (ㄱ)을 만족함을 보이자. $\Delta$는 어떤 꼭짓점 $x$의 차수이다. $\Delta = 0$이면 $S = \{x\}$로, $\Delta = 1$이면 $\Gamma_G(x) = \{y\}$인 $y$를 잡아 $S = \{x, y\}$로 두자. 어느 경우든 $S$는 원소를 $\Delta + 1$개 갖고 서로 다른 두 원소는 인접하므로(원소가 하나이면 그런 두 원소가 없다), (2)의 결론과 같은 논법으로 $G[S]$는 $G$의 부분그래프이고 $K_{\Delta + 1}$과 동형이다.

$N$을 다음 조건을 만족하는 자연수 $n$ 전체의 집합이라 하자: 꼭짓점이 $n$개인 그래프로서 (ㄱ)도 (ㄴ)도 만족하지 않고 올바른 $\Delta(G)$-색칠을 갖지 않는 것이 있다. (위에서 보인 것에 의해 (ㄱ)을 만족하지 않는 그래프는 $\Delta(G) \ge 2$이므로 $\Delta(G)$-색칠이 뜻을 갖는다.) $N$이 공집합이 아니라 하자. [[well-ordering-principle|정렬 원리]]의 2에 의해 최소 원소 $n_0$이 있고, 꼭짓점이 $n_0$개인 그런 그래프 $G$가 있다. $\Delta = \Delta(G) \ge 2$이다.

- $\Delta = 2$이면 (ㄴ)이 아니므로 $G$에 길이가 홀수인 사이클이 없고, [[bipartite-iff-no-odd-cycle|이분 그래프와 홀수 사이클]]의 (2)에 의해 $G$는 이분 그래프이다. 어림의 (4)의 (i)에 의해 $\chi(G) \le 2$이고, 색칠의 (2)에 의해 $G$의 올바른 $2$-색칠이 있어 $G$의 선택에 어긋난다.
- 따라서 (Z5)와 (Z1)에 의해 $\Delta \ge 3$이다. $|V| - 1 \ge \Delta \ge 3$이므로 $V$의 원소 $v$를 하나 잡으면 $V \ne \{v\}$이다. $G_0 = G - v$의 꼭짓점은 부분그래프의 (6)에 의해 $n_0 - 1$개이고, 어림의 (1)에 의해 $\Delta(G_0) \le \Delta$이다.
- $\Delta(G_0) < \Delta$이면 어림의 (5)에 의해 $\chi(G_0) \le \Delta(G_0) + 1 \le \Delta$이고, 색칠의 (2)에 의해 $G_0$의 올바른 $\Delta$-색칠이 있다.
- $\Delta(G_0) = \Delta$이면 $G_0$은 (ㄱ)을 만족하지 않는다: $G_0$의 부분그래프는 부분그래프의 (2)의 (iv)에 의해 $G$의 부분그래프이기 때문이다. $\Delta(G_0) = \Delta \ne 2$이므로 (ㄴ)도 만족하지 않는다. $n_0 - 1$은 자연수이고 (L3)에 의해 $n_0 - 1 < n_0$이므로, $n_0$의 최소성과 (L1)에 의해 $n_0 - 1 \notin N$이다. 따라서 $G_0$의 올바른 $\Delta(G_0)$-색칠, 곧 $\Delta$-색칠이 있다.

어느 경우든 $G - v$에는 올바른 $\Delta$-색칠이 있고 $G$에는 없으므로, (2)에 의해 $G$는 (ㄱ)을 만족한다. 이것은 $G$의 선택에 어긋나므로 $N$은 공집합이다. 그러므로 (ㄱ)도 (ㄴ)도 만족하지 않는 그래프는 $\Delta(G) \ge 2$이고 올바른 $\Delta(G)$-색칠을 가지며, 색칠의 (2)에 의해 $\chi(G) \le \Delta(G)$이다.

**(4)의 증명.** $G$가 (ㄱ)도 (ㄴ)도 만족하지 않으면 (3)에 의해 $\chi(G) \le \Delta$이다. $G$가 (ㄱ)이나 (ㄴ)을 만족하면 (1)에 의해 $\chi(G) = \Delta + 1$이고, (L3)에 의해 $\Delta < \Delta + 1$이므로 (L1)에 의해 $\chi(G) \le \Delta$가 아니다.
:::

## 예시와 반례

:::example[삼각 기둥]
$V = \{1, 2, 3, 4, 5, 6\}$이고 변이 두 삼각형의 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{4, 5\}$, $\{5, 6\}$, $\{4, 6\}$과 그 사이의 $\{1, 4\}$, $\{2, 5\}$, $\{3, 6\}$인 그래프 $G$를 봅시다. 모든 꼭짓점의 차수가 $3$이므로 $\Delta = 3$입니다.

- $K_4$와 동형인 부분그래프는 서로 인접한 꼭짓점 넷을 가져야 하는데, 그런 넷이 꼭짓점 $1$을 포함하면 $1$의 이웃 셋 $2, 3, 4$를 모두 포함해야 하고 $2$와 $4$가 인접하지 않습니다. 다른 꼭짓점도 같은 까닭으로 그런 넷에 들 수 없으므로 (ㄱ)이 아닙니다. $\Delta \ne 2$이므로 (ㄴ)도 아닙니다.
- 따라서 (3)에 의해 $\chi(G) \le 3$이고, 삼각형이 있으므로 [[bounds-for-chromatic-number|채색수의 어림]]의 (2)에 의해 $\chi(G) = 3$입니다. 실제로 꼭짓점 $1, \dots, 6$에 차례로 $1, 2, 3, 2, 3, 1$을 주면 아홉 변의 두 끝의 색이 모두 다릅니다.

홀수 사이클(삼각형)이 있어도 $\Delta \ne 2$이면 (ㄴ)이 아닙니다.
:::

:::counterexample[최대 차수가 2인 경우의 (2)]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$인 그래프(꼭짓점 다섯인 사이클 그래프) $G$는 $\Delta = 2$입니다. $v = 1$이면 $G - 1$의 꼭짓점 $2, 3, 4, 5$에 차례로 $1, 2, 1, 2$를 주는 것이 올바른 $2$-색칠이고, $G$에는 길이 $5$인 사이클이 있으므로 올바른 $2$-색칠이 없습니다. 그런데 $1$의 두 이웃 $2$와 $5$는 인접하지 않습니다. (2)의 결론은 $\Delta \ge 3$이라는 가정 없이는 성립하지 않습니다. 증명에서 이 가정은 (사)에서 셋째 색 $d$를 잡는 데 쓰였고, (사)가 쓰는 (바)는 서로 다른 세 색에 대한 진술입니다. 이 그래프는 (ㄴ)을 만족하므로 (3)과는 어긋나지 않습니다.
:::

## 확인 질문

:::check[K4에서 변 하나를 지운 그래프의 채색수를 브룩스 정리로 구하면?]
완전그래프 $K_4$에서 변 $\{3, 4\}$를 지운 그래프를 봅시다. 차수는 꼭짓점 $1, 2, 3, 4$에서 차례로 $3, 3, 2, 2$이므로 $\Delta = 3$입니다. $K_4$와 동형인 부분그래프는 네 꼭짓점이 모두 서로 인접해야 하는데 $3$과 $4$가 인접하지 않으므로 (ㄱ)이 아니고, $\Delta \ne 2$이므로 (ㄴ)도 아닙니다. (3)에 의해 $\chi \le 3$이고, 삼각형 $\{1, 2, 3\}$이 있으므로 $\chi = 3$입니다.
:::

:::check[꼭짓점이 둘이고 변이 하나인 그래프 $K_2$에서 (3)과 (4)는 무엇을 말하는가?]
$\Delta(K_2) = 1$이므로 (3)의 첫 문장에 의해 $K_2$는 (ㄱ)을 만족합니다. 실제로 $K_2$ 자신이 $K_{\Delta + 1} = K_2$와 동형인 부분그래프입니다. (4)에 의해 $\chi(K_2) = \Delta + 1 = 2$입니다. 최대 차수가 $1$ 이하인 그래프는 늘 예외 쪽에 듭니다.
:::
