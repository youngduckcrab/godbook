---
title: 쾨니그의 변 색칠 정리
title_en: König's Edge Coloring Theorem
aliases: [쾨니그의 변 색칠 정리, 이분 그래프의 변 채색수, 쾨니그 정리 (변 색칠), König's edge coloring theorem, König's line coloring theorem, edge chromatic number of bipartite graphs]
kind: theorem
field: combinatorics
msc: ["05C15", "05C70"]
level: undergrad
summary: 이분 그래프는 최대 차수 이상의 아무 개수의 색으로 올바르게 변 색칠할 수 있고, 따라서 변 채색수가 최대 차수와 같다. 증명은 변의 개수에 대한 귀납이며, 마지막 변의 두 끝에 공통으로 빠진 색이 없으면 두 색으로 칠한 변들의 연결 성분 하나에서 두 색을 맞바꾼다. 모든 꼭짓점의 차수가 k 인 이분 그래프의 변은 서로소인 완전 매칭 k 개로 나뉜다.
requires: [set, subset, set-operations, power-set, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, number-of-functions, counting-by-fibres, prime-number, well-ordering-principle, even-and-odd, mathematical-induction, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, bipartite-graph, bounds-for-chromatic-number, matching-and-hall-theorem, edge-coloring, spanning-tree-count-examples]
proof: full
sources:
  - ref: levin-discrete-mathematics
    loc: "2.5 Coloring, 소절 Coloring Edges 의 Theorem 2.5.9 뒤 문단 source/sec_gt-coloring.ptx:720–733"
    checked: original
    note: "출처 725–727 은 이분 그래프가 늘 χ′(G) = Δ(G) 를 만족한다고 적고, 이것을 König 가 1916년에, Vizing 이 그의 정리를 1964년에 증명했다고 적는다. 증명은 출처에 없다. 이 항목의 (2)가 그 진술이고, 출처의 χ′(G) 는 이 사이트의 변 채색수이다. 증명(변의 개수에 대한 귀납과 두 색의 맞바꿈)과 (1)의 '최대 차수 이상의 아무 k' 꼴, (3)은 이 사이트가 적은 것이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "6.6 Vizing's theorem, Theorem 6.6.2 뒤 첫 remark, p.317 (g.txt:15260–15261); 8.6 Regular bipartite graphs, Theorem 8.6.7 (Frobenius matching theorem), p.356 (g.txt:17176–17178)"
    checked: original
    note: "6.6절의 첫 remark 는 비징 정리의 α + 1 을 일반적으로 줄일 수 없다는 예로 홀수 길이의 사이클 그래프 C_n 을 든다. 반례 '꼭짓점 5개인 사이클 그래프'는 그 n = 5 경우이고, 이 사이트는 C_n 이라는 기호를 쓰지 않는다. Theorem 8.6.7 은 k > 0 일 때 k-정칙 이분 그래프에 완전 매칭이 있다고 진술한다. 이 항목의 (3)은 변 전체가 서로소인 완전 매칭 k 개로 나뉜다는 것으로, 완전 매칭 하나가 있다는 것보다 많은 것을 말한다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.4 Bipartite Graphs 의 연습문제 3, 4, p.105 (cgt.txt:4865–4870)"
    checked: original
    note: "연습문제 4 는 공통 차수가 1 이상인 정칙 이분 그래프에 완전 매칭이 있음을 보이라고 한다(연습문제 3 은 두 쪽의 크기가 같음). (3)에서 c⁻¹({1}) 이 그런 완전 매칭이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(출처 주장 검색, 경계값). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 이분할과 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이며, 최대 차수 $\Delta(G)$는 [[bounds-for-chromatic-number|채색수의 어림]]의 것이다. $k$-변 색칠, 올바른 변 색칠, 빠진 색, 변 채색수는 [[edge-coloring|변 색칠과 변 채색수]]의 것이고, 매칭과 완전 매칭은 [[matching-and-hall-theorem|매칭과 홀의 정리]]의 것이다.

$G = (V, E)$가 이분 그래프라 하자. 다음이 성립한다.

1. (색이 충분하면 칠할 수 있다) $k \ge \Delta(G)$인 모든 정수 $k$에 대하여 $G$의 올바른 $k$-변 색칠이 있다.
2. (쾨니그의 변 색칠 정리) $G$의 변 채색수는 $\Delta(G)$이다.
3. (정칙 이분 그래프) $k \ge 1$이 정수이고 모든 $v \in V$에서 $\deg_G(v) = k$이면 $G$의 올바른 $k$-변 색칠 $c$가 있다. 그런 $c$마다 $c^{-1}(\{1\}), \dots, c^{-1}(\{k\})$는 모두 $G$의 완전 매칭이고, 서로 다른 $i$, $j$에서 $c^{-1}(\{i\}) \cap c^{-1}(\{j\}) = \emptyset$이며, 모든 $e \in E$가 그 가운데 하나(곧 $c^{-1}(\{c(e)\})$)에 속한다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다는 아니라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs, bipartitions and bipartite graphs are as in the entry on bipartite graphs, and the maximum degree $\Delta(G)$ is as in the entry on bounds for the chromatic number. $k$-edge-colorings, proper edge colorings, missing colors and the edge chromatic number are as in the entry on edge coloring and the edge chromatic number, and matchings and perfect matchings are as in the entry on matchings and Hall's theorem.

Let $G = (V, E)$ be a bipartite graph. Then the following hold.

1. (Enough colors suffice) For every integer $k \ge \Delta(G)$, $G$ has a proper $k$-edge-coloring.
2. (König's edge coloring theorem) The edge chromatic number of $G$ is $\Delta(G)$.
3. (Regular bipartite graphs) If $k \ge 1$ is an integer and $\deg_G(v) = k$ for all $v \in V$, then $G$ has a proper $k$-edge-coloring $c$. For every such $c$, the sets $c^{-1}(\{1\}), \dots, c^{-1}(\{k\})$ are perfect matchings of $G$, $c^{-1}(\{i\}) \cap c^{-1}(\{j\}) = \emptyset$ for distinct $i$, $j$, and every $e \in E$ belongs to one of them (namely $c^{-1}(\{c(e)\})$).

In the proof we use, for the arithmetic and order of integers, (Z1) of the entry on prime numbers and the arithmetic laws, (Z5)–(Z7), (L1)–(L3) of the statement of the well-ordering principle; that sums and differences of integers are integers and that every integer is even or odd but not both are the facts accepted in the entry on even and odd integers.
:::

## 직관

변을 하나씩 칠해 나간다고 생각합시다. 이미 칠한 변들은 올바르게 칠해져 있고, 이제 변 $e = \{u, w\}$를 칠할 차례입니다. $u$와 $w$에는 $e$ 말고 붙은 변이 많아야 $\Delta(G) - 1$개이므로, 색이 $\Delta(G)$개 이상 있으면 $u$에 빠진 색 $\alpha$와 $w$에 빠진 색 $\beta$가 있습니다. 두 끝에 함께 빠진 색이 있으면 그 색을 $e$에 주면 됩니다.

곤란한 것은 $\alpha$가 $w$에서 이미 쓰인 경우입니다. 이때 색이 $\alpha$나 $\beta$인 변만 남긴 그래프를 보면, 한 꼭짓점에 각 색의 변이 많아야 하나씩 붙으므로 $w$에서 출발한 경로는 색이 $\alpha, \beta, \alpha, \beta, \dots$로 번갈아 나옵니다. $w$를 품는 연결 성분에서 $\alpha$와 $\beta$를 맞바꾸면 여전히 올바르고, $w$에 붙은 $\alpha$ 변이 $\beta$ 변이 되어 $\alpha$가 $w$에도 빠집니다.

이 맞바꿈이 $u$를 건드리면 곤란합니다. 이분 그래프라는 가정은 여기서 쓰입니다. $w$에서 $u$로 가는 번갈은 경로가 있었다면, $u$에는 $\alpha$가 빠졌으므로 그 경로의 마지막 변은 $\beta$이고 경로의 길이는 짝수입니다. 그런데 $u$와 $w$는 변 $e$로 이어져 이분할의 서로 다른 쪽에 있으므로, 둘 사이의 걸음의 길이는 홀수여야 합니다. 그래서 $u$는 그 연결 성분 밖에 있고, 맞바꾼 뒤에 $\alpha$가 $u$와 $w$ 둘 다에 빠집니다.

## 증명

:::idea
(1)을 변의 개수에 대한 귀납으로 보인다. 변 $e = \{u, w\}$를 지운 그래프의 올바른 색칠에서 $u$에 빠진 색 $\alpha$와 $w$에 빠진 색 $\beta$를 잡는다. 공통으로 빠진 색이 있으면 그것을 $e$에 준다. 없으면 색이 $\alpha$나 $\beta$인 변들의 그래프에서 $w$의 연결 성분 $Q$를 잡고, $Q$ 안의 그런 변에서 두 색을 맞바꾼다. 번갈은 경로의 길이의 홀짝과 이분할로 $u \notin Q$를 보이면, 맞바꾼 뒤 $\alpha$가 두 끝에 함께 빠진다. (2)는 (1)과 [[edge-coloring|변 색칠과 변 채색수]]의 (4)의 (i), (3)은 (1)과 그 항목의 (6)이다.
:::

:::hint
귀납의 명제를 "$|E| = m$인 모든 이분 그래프와 $k \ge \Delta(G)$인 모든 정수 $k$에 대하여 올바른 $k$-변 색칠이 있다"로 둡니다. 변을 지운 그래프도 이분 그래프이고 최대 차수가 줄지 않으므로 귀납 가정을 쓸 수 있습니다.
:::

:::hint
$w$에서 $u$로 가는 경로 $p$가 색 $\alpha$, $\beta$의 변으로만 이루어졌다면, $p$의 $i$번째 변의 색을 $i$에 대한 귀납으로 정합니다. 첫 변은 $w$에 붙었으므로 $\beta$가 아니고, 이웃한 두 변은 꼭짓점을 공유하므로 색이 다릅니다.
:::

:::hint
맞바꾼 색칠이 올바르다는 것은 꼭짓점을 공유하는 두 변이 둘 다 맞바뀌었는지, 하나만 맞바뀌었는지, 둘 다 그대로인지로 나눕니다. 하나만 맞바뀌었다면 다른 하나는 색이 $\alpha$, $\beta$가 아닙니다.
:::

:::proof
**(1)의 증명.** $m \ge 0$인 정수 $m$에 대한 명제 $P(m)$을 "변이 $m$개인 모든 이분 그래프 $G$와 $k \ge \Delta(G)$인 모든 정수 $k$에 대하여 $G$의 올바른 $k$-변 색칠이 있다"로 두고, [[mathematical-induction|수학적 귀납법]]으로 모든 $m \ge 0$에서 보인다.

*$P(0)$.* $E = \emptyset$이면 [[edge-coloring|변 색칠과 변 채색수]]의 (5)에 의해 모든 정수 $k \ge 0$에서 빈 함수가 올바른 $k$-변 색칠이다. $k \ge \Delta(G) \ge 0$이므로 성립한다.

*$P(m)$이면 $P(m + 1)$.* $G = (V, E)$가 변이 $m + 1$개인 이분 그래프이고 $k \ge \Delta(G)$인 정수라 하자. $E \ne \emptyset$이므로 $e \in E$가 있다. [[graph|그래프]]의 정의 (iii)에 의해 $e$는 원소를 $2$개 가지므로 $u \in e$를 잡을 수 있고, 그래프의 (1)의 (ii)에 의해 $e = \{u, w\}$이고 $u \ne w$인 $w$가 있다. $G' = G - e = (V, E - \{e\})$로 두자. [[subgraph|부분그래프]]의 (2)의 (i)에 의해 $G'$은 $G$의 부분그래프이고, (5)의 (ii)에 의해 $|E - \{e\}| = m$이며 $\deg_{G'}(u) = \deg_G(u) - 1$, $\deg_{G'}(w) = \deg_G(w) - 1$이다. [[bipartite-graph|이분 그래프]]의 (4)의 (i)에 의해 $G'$은 이분 그래프이고, [[bounds-for-chromatic-number|채색수의 어림]]의 (1)에 의해 $\Delta(G') \le \Delta(G) \le k$이다. 귀납 가정 $P(m)$에 의해 $G'$의 올바른 $k$-변 색칠 $c : E - \{e\} \to \{1, \dots, k\}$가 있다.

$\deg_G(u) \le \Delta(G) \le k$이므로 $\deg_{G'}(u) = \deg_G(u) - 1 < k$이고, 마찬가지로 $\deg_{G'}(w) < k$이다. 변 색칠과 변 채색수의 (4)의 (ii)에 의해 $c$에서 $u$에 빠진 색 $\alpha$와 $w$에 빠진 색 $\beta$가 있다.

(가) *먼저 다음을 보인다: $c$가 $G'$의 올바른 $k$-변 색칠이고 $j \in \{1, \dots, k\}$가 $c$에서 $u$와 $w$ 둘 다에 빠진 색이면, $c^+ = c \cup \{(e, j)\}$는 $G$의 올바른 $k$-변 색칠이다.* $e \notin E - \{e\}$이고 $(E - \{e\}) \cup \{e\} = E$이므로, [[number-of-functions|함수의 개수와 멱집합의 원소의 개수]]의 (2)에서 쓰는 대로 $c^+$는 $E$에서 $\{1, \dots, k\}$로의 함수이고 $E - \{e\}$에서 $c$와 같으며 $c^+(e) = j$이다. $f, f' \in E$, $f \ne f'$, $f \cap f' \ne \emptyset$이라 하자. 둘 다 $e$가 아니면 $f, f' \in E - \{e\}$이고 $c$가 올바르므로 $c^+(f) = c(f) \ne c(f') = c^+(f')$이다. 하나가 $e$이면, 대칭이므로 $f = e$, $f' \ne e$라 하자. $f' \cap \{u, w\} \ne \emptyset$이므로 $u \in f'$이거나 $w \in f'$이고, $f'$은 $G'$에서 $u$나 $w$에 붙은 변이다. $j$는 $c$에서 $u$와 $w$에 빠진 색이므로 $c^+(f') = c(f') \ne j = c^+(e)$이다. 따라서 $c^+$는 올바르다.

$\alpha$가 $c$에서 $w$에도 빠진 색이면 (가)에 의해 $c \cup \{(e, \alpha)\}$가 $G$의 올바른 $k$-변 색칠이고 끝난다. 이제 $\alpha$가 $c$에서 $w$에 빠진 색이 아니라 하자. 곧 $w$에 붙은 $G'$의 변 가운데 색이 $\alpha$인 것이 있다. $\beta$는 $w$에 빠진 색이므로 $\alpha \ne \beta$이다.

(나) *두 색의 그래프와 그 연결 성분.* $F = \{f \in E - \{e\} : c(f) = \alpha \text{ 또는 } c(f) = \beta\}$, $H = (V, F)$로 두자. $F \subseteq E - \{e\}$이므로 부분그래프의 (1)에 의해 $H$는 $G'$의 부분그래프이고, (2)의 (iv)에 의해 $G$의 부분그래프이다. $Q = [w]_H$를 $H$에서 $w$를 포함하는 연결 성분이라 하자. [[components-of-a-graph|그래프의 연결 성분]]의 (2)에 의해 $w \in Q$이다. 다음 두 가지를 보인다.

- (나-1) $f \in F$이고 $f \cap Q \ne \emptyset$이면 $f \subseteq Q$이다. $x \in f \cap Q$를 잡고 $f = \{x, y\}$로 쓰자(그래프의 (1)의 (ii)). 그래프의 (2)의 (iii)에 의해 $y \in \Gamma_H(x)$이고, 연결 성분의 (3)의 (i)에 의해 $\Gamma_H(x) \subseteq [x]_H$이다. $x \in Q$이므로 $x$와 $w$는 $H$에서 이어져 있고, 연결 성분의 (2)에 의해 $[x]_H = [w]_H = Q$이다. 따라서 $y \in Q$이고 $f = \{x, y\} \subseteq Q$이다.
- (나-2) $u \notin Q$이다. $u \in Q$라 하자. 그러면 연결 성분의 정의에 의해 $u$와 $w$는 $H$에서 이어져 있고, 연결 성분의 (1)(이음 관계는 동치관계이므로 대칭이다)에 의해 $w$와 $u$도 이어져 있다. 따라서 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (3)에 의해 $H$에 $w$에서 $u$로 가는 경로 $p$가 있다. 그 길이를 $\ell$이라 하자. $u \ne w$이므로 걸음과 경로의 (1)의 (ii)에 의해 $\ell \ge 1$이다. $1 \le i \le \ell$인 정수 $i$에 대하여 $f_i = \{p(i - 1), p(i)\} \in F$로 두자. 이제 $1 \le i \le \ell$인 모든 $i$에서 "$i$가 홀수이면 $c(f_i) = \alpha$이고 $i$가 짝수이면 $c(f_i) = \beta$"임을 $i$에 대한 귀납으로 보인다. $i = 1$일 때, $f_1$은 $w = p(0)$을 품는 $G'$의 변이고 $\beta$는 $w$에 빠진 색이므로 $c(f_1) \ne \beta$이며, $f_1 \in F$이므로 $c(f_1) = \alpha$이다. $1 \le i$이고 $i + 1 \le \ell$이며 $i$에서 성립한다고 하자. $f_i$와 $f_{i+1}$은 모두 $p(i)$를 품는다. $f_i = f_{i+1}$이라면 $\{p(i), p(i - 1)\} = \{p(i), p(i + 1)\}$이고, 걸음과 경로의 (1)의 (iv)에 의해 $p(i) \ne p(i - 1)$, $p(i) \ne p(i + 1)$이므로 그래프의 (1)의 (iii)에 의해 $p(i - 1) = p(i + 1)$이 되는데, $i - 1 \ne i + 1$이고 경로 $p$는 단사이므로 어긋난다. 따라서 $f_i \ne f_{i+1}$이고 $f_i \cap f_{i+1} \ne \emptyset$이므로, $c$가 올바르다는 것에서 $c(f_{i+1}) \ne c(f_i)$이다. $c(f_{i+1}) \in \{\alpha, \beta\}$이므로 $c(f_{i+1})$은 $\{\alpha, \beta\}$에서 $c(f_i)$가 아닌 것이다. [[even-and-odd]]에서 받아들인 사실에 의해 $i$가 홀수인 것은 정확히 $i + 1$이 짝수일 때이므로 $i + 1$에서도 성립한다. 이제 $f_\ell$은 $u = p(\ell)$을 품는 $G'$의 변이고 $\alpha$는 $u$에 빠진 색이므로 $c(f_\ell) \ne \alpha$이다. 따라서 $\ell$은 홀수가 아니고, 짝수이다.

  한편 $p$는 걸음과 경로의 (5)의 (i)에 의해 $G$의 걸음이다. $(A, B)$를 $G$의 이분할이라 하자. $A \cup B = V$이므로 $w \in A$이거나 $w \in B$이고, $w \in B$이면 이분 그래프의 (1)에 의해 $(B, A)$도 이분할이다. 그래서 $w \in A'$인 $G$의 이분할 $(A', B')$이 있다. $\{w, u\} = e \in E$이고 $w \in A'$이므로 이분 그래프의 (1)에 의해 $u \in B'$이다. 이분 그래프의 (3)에 의해 $A'$의 꼭짓점 $w$에서 $B'$의 꼭짓점 $u$로 가는 걸음 $p$의 길이 $\ell$은 홀수이다. $\ell$이 짝수이면서 홀수일 수는 없으므로 어긋난다. 따라서 $u \notin Q$이다.

(다) *두 색의 맞바꿈.* $\sigma : \{1, \dots, k\} \to \{1, \dots, k\}$를 $\sigma(\alpha) = \beta$, $\sigma(\beta) = \alpha$, 그 밖의 $j$에서 $\sigma(j) = j$인 함수로 두자. 모든 $j$에서 $\sigma(\sigma(j)) = j$이므로 $\sigma$는 단사이고, $j \in \{\alpha, \beta\}$이면 $\sigma(j) \in \{\alpha, \beta\}$이다. $S = \{f \in F : f \subseteq Q\}$로 두고 $d : E - \{e\} \to \{1, \dots, k\}$를
$$
d(f) =
\begin{cases}
\sigma(c(f)) & (f \in S) \\
c(f) & (f \notin S)
\end{cases}
$$
로 정하자.

*$d$는 $G'$의 올바른 $k$-변 색칠이다.* $f, f' \in E - \{e\}$, $f \ne f'$이고 $x \in f \cap f'$이라 하자. 둘 다 $S$에 있지 않으면 $d(f) = c(f) \ne c(f') = d(f')$이다. 둘 다 $S$에 있으면 $c(f) \ne c(f')$이고 $\sigma$가 단사이므로 $d(f) \ne d(f')$이다. 하나만 $S$에 있다 하자. 대칭이므로 $f \in S$, $f' \notin S$라 하자. $x \in f \subseteq Q$이므로 $x \in f' \cap Q$이다. $f' \in F$라면 (나-1)에 의해 $f' \subseteq Q$가 되어 $f' \in S$이므로 어긋난다. 따라서 $f' \notin F$이고 $d(f') = c(f') \notin \{\alpha, \beta\}$인데, $c(f) \in \{\alpha, \beta\}$이므로 $d(f) = \sigma(c(f)) \in \{\alpha, \beta\}$이다. 그러므로 $d(f) \ne d(f')$이다.

*$\alpha$는 $d$에서 $u$와 $w$ 둘 다에 빠진 색이다.* $f$가 $u$에 붙은 $G'$의 변이라 하자. $u \notin Q$(나-2)이므로 $f \not\subseteq Q$이고 $f \notin S$이다. 따라서 $d(f) = c(f) \ne \alpha$이다($\alpha$는 $c$에서 $u$에 빠진 색). $f$가 $w$에 붙은 $G'$의 변이라 하자. $f \in F$이면 $w \in f \cap Q$이므로 (나-1)에 의해 $f \subseteq Q$이고 $f \in S$이다. $\beta$는 $c$에서 $w$에 빠진 색이므로 $c(f) \ne \beta$이고, $c(f) \in \{\alpha, \beta\}$이므로 $c(f) = \alpha$이다. 따라서 $d(f) = \sigma(\alpha) = \beta \ne \alpha$이다. $f \notin F$이면 $f \notin S$이고 $d(f) = c(f) \notin \{\alpha, \beta\}$이므로 $d(f) \ne \alpha$이다.

이제 $d$와 $j = \alpha$에 (가)를 쓰면 $d \cup \{(e, \alpha)\}$가 $G$의 올바른 $k$-변 색칠이다. 이로써 $P(m + 1)$이 성립하고, 귀납이 끝난다.

**(2)의 증명.** (1)에 $k = \Delta(G)$를 쓰면 $G$의 올바른 $\Delta(G)$-변 색칠이 있으므로, 변 색칠과 변 채색수의 (2)에 의해 변 채색수는 $\Delta(G)$ 이하이다. 그 항목의 (4)의 (i)에 의해 $\Delta(G)$는 변 채색수 이하이다. (L2)에 의해 변 채색수는 $\Delta(G)$이다.

**(3)의 증명.** $V \ne \emptyset$이므로 [[bounds-for-chromatic-number|채색수의 어림]]의 정의에 의해 $\Delta(G)$는 어떤 꼭짓점의 차수이고, 모든 차수가 $k$이므로 $\Delta(G) = k$이다. (1)에 의해 $G$의 올바른 $k$-변 색칠 $c$가 있다. 그런 $c$를 아무것이나 잡으면, 변 색칠과 변 채색수의 (6)에 의해 $1 \le j \le k$인 모든 $j$에서 $c^{-1}(\{j\})$는 완전 매칭이다. [[counting-by-fibres|섬유로 나누어 세기]]의 (1)의 (i)에 의해 서로 다른 $i$, $j$의 $c^{-1}(\{i\})$와 $c^{-1}(\{j\})$는 서로소이고, (1)의 (ii)에 의해 모든 $e \in E$는 $c^{-1}(\{c(e)\})$에 속한다.
:::

## 예시와 반례

:::example[K₂,₃ 을 세 색으로 칠하기]
[[bipartite-graph|이분 그래프]]의 $K_{2,3}$은 $A = \{1, 2\}$, $B = \{3, 4, 5\}$ 위의 완전 이분 그래프이고, 변이 $6$개이며 $1$, $2$의 차수는 $3$, $3$, $4$, $5$의 차수는 $2$입니다(그 항목의 (5)의 (ii)). 그래서 $\Delta(K_{2,3}) = 3$이고 (2)에 의해 변 채색수는 $3$입니다.

실제로 다음은 올바른 $3$-변 색칠입니다.

| 변 | 색 |
|---|---|
| $\{1, 3\}$ | $1$ |
| $\{1, 4\}$ | $2$ |
| $\{1, 5\}$ | $3$ |
| $\{2, 3\}$ | $2$ |
| $\{2, 4\}$ | $3$ |
| $\{2, 5\}$ | $1$ |

꼭짓점 $1$에 붙은 변의 색은 $1, 2, 3$, 꼭짓점 $2$는 $2, 3, 1$이고, $3$은 $1, 2$, $4$는 $2, 3$, $5$는 $3, 1$입니다. 어느 꼭짓점에서도 같은 색이 두 번 나오지 않습니다.
:::

:::example[경로에서 두 색을 맞바꾸기]
증명의 (다)가 실제로 하는 일을 가장 작은 경우에서 봅시다. $V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{2, 3\}, \{3, 4\}\}$인 그래프는 $(\{1, 3\}, \{2, 4\})$를 이분할로 갖는 이분 그래프이고 $\Delta = 2$입니다. $k = 2$로 두고 마지막 변 $e = \{2, 3\}$을 칠한다고 합시다. $u = 2$, $w = 3$입니다.

$G - e$의 올바른 $2$-변 색칠로 $c(\{1, 2\}) = 1$, $c(\{3, 4\}) = 2$를 잡으면, $u = 2$에 빠진 색은 $\alpha = 2$이고 $w = 3$에 빠진 색은 $\beta = 1$입니다. 두 끝에 함께 빠진 색은 없습니다. 색이 $1$이나 $2$인 변은 두 변 모두이므로 $H$의 변은 $\{1, 2\}$, $\{3, 4\}$이고, $w = 3$의 연결 성분은 $Q = \{3, 4\}$입니다. (나-2)대로 $u = 2 \notin Q$입니다.

$Q$ 안의 변 $\{3, 4\}$의 색을 $2$에서 $1$로 바꾸면 $\alpha = 2$가 $2$와 $3$ 둘 다에 빠지므로, $e = \{2, 3\}$에 색 $2$를 줍니다. 결과는 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$의 차례로 색 $1, 2, 1$인 올바른 $2$-변 색칠입니다.
:::

:::counterexample[꼭짓점 5개인 사이클 그래프]
이분이라는 가정을 빼면 (2)는 성립하지 않습니다. [[spanning-tree-count-examples|생성나무 개수의 예]]의 꼭짓점 $5$개인 사이클 그래프 $G$의 변은 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$이고, 모든 꼭짓점의 차수가 $2$이므로 $\Delta(G) = 2$입니다.

$G$의 올바른 $2$-변 색칠이 있다면 [[edge-coloring|변 색칠과 변 채색수]]의 (6)에 의해 꼭짓점의 개수 $5$가 짝수여야 하므로, 그런 색칠은 없습니다. 위 다섯 변에 차례로 색 $1, 2, 1, 2, 3$을 주면 올바른 $3$-변 색칠이므로 $G$의 변 채색수는 $3$이고, $\Delta(G) = 2$보다 큽니다. (2)의 대우로 이 그래프는 이분 그래프가 아닙니다.
:::

## 역사와 맥락

Levin 은 이분 그래프의 변 채색수가 늘 최대 차수와 같다는 것을 König 가 1916년에 증명했고, 이는 Vizing 이 모든 그래프의 변 채색수가 최대 차수이거나 최대 차수에 $1$을 더한 것이라는 정리를 1964년에 증명하기 수십 년 전이라고 적습니다. 비징 정리는 이 사이트가 증명하지 않습니다.

## 확인 질문

:::check[K₃,₄ 의 변 채색수는?]
$4$입니다. [[bipartite-graph|이분 그래프]]의 (5)의 (ii)에 의해 $K_{3,4}$에서 $A = \{1, 2, 3\}$의 꼭짓점의 차수는 $4$, $B$의 꼭짓점의 차수는 $3$이므로 $\Delta(K_{3,4}) = 4$이고, (2)에 의해 변 채색수는 $4$입니다.
:::

:::check[꼭짓점 6개인 사이클 그래프를 두 색으로 올바르게 칠하면 색마다 변이 몇 개인가?]
$3$개입니다. 모든 꼭짓점의 차수가 $2$이므로 (3)에 의해 두 색의 변들은 각각 완전 매칭이고, [[edge-coloring|변 색칠과 변 채색수]]의 (3)의 (ii)에 의해 완전 매칭 $M$은 $6 = 2|M|$, 곧 $|M| = 3$입니다. 이 그래프는 $(\{1, 3, 5\}, \{2, 4, 6\})$을 이분할로 갖는 이분 그래프이므로 (3)을 쓸 수 있습니다. 실제로 $\{1, 2\}$, $\{3, 4\}$, $\{5, 6\}$에 색 $1$을, $\{2, 3\}$, $\{4, 5\}$, $\{6, 1\}$에 색 $2$를 주면 올바릅니다.
:::
