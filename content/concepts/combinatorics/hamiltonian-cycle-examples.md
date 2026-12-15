---
title: 해밀턴 사이클의 예
title_en: Examples of Hamiltonian Cycles
aliases: [완전그래프의 해밀턴 사이클, 사이클 그래프의 해밀턴 사이클, 완전 이분 그래프의 해밀턴 사이클, 변이 많은 그래프의 해밀턴 사이클, Hamiltonian cycles of complete graphs, Hamiltonian cycles of complete bipartite graphs]
kind: proposition
field: combinatorics
msc: ["05C45"]
level: undergrad
summary: 완전그래프 Kₙ 에는 해밀턴 경로가 있고, 해밀턴 사이클은 n ≥ 3 일 때만 있다. 사이클 그래프는 해밀턴 사이클이 있지만 꼭짓점이 5개 이상이면 오레 조건을 만족하지 않는다. 완전 이분 그래프 K_{m,n} 에 해밀턴 사이클이 있는 것은 m = n ≥ 2 일 때이고, 해밀턴 경로가 있는 것은 m 과 n 의 차가 1 이하일 때이다. 꼭짓점이 n개이고 변의 개수의 2배가 (n − 1)(n − 2) + 4 이상이면 해밀턴 사이클이 있고, 완전그래프 K_{n−1} 에 꼭짓점 하나를 변 하나로 매단 그래프가 그 수를 줄일 수 없음을 보여 준다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, bipartite-graph, spanning-tree-count-examples, hamiltonian-cycle, hamiltonian-necessary-conditions, ore-theorem, dirac-theorem, ore-condition-for-hamiltonian-path]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.3 Hamilton Cycles and Paths, Definition 5.3.1 뒤의 문단들과 Figure 5.3.1, 5.3.2, p.100–101; Exercises 5.3 의 1번, p.103; 5.4 Bipartite Graphs, Corollary 5.4.3 의 증명 뒤 세 문단, p.104"
    checked: original
    note: "Definition 5.3.1 뒤 문단들은 K_n 이 꼭짓점 n 개인 단순 그래프가 가질 수 있는 가장 많은 변을 갖고 Hamilton cycle 이 많다고 적고, cycle C_n 은 변이 n 개뿐이지만 Hamilton cycle 을 갖는다고 적는다. (1)과 (2)의 첫 부분이 이것이고, 반례 '해밀턴 사이클이 있어도 오레 조건이 성립하지 않는 그래프'의 꼭짓점 5개인 사이클 그래프는 이 C_n 의 n = 5 경우이다. Figure 5.3.1 은 cycle 보다 변이 조금 많지만 Hamilton cycle 이 없는 그래프 둘을 보이고, Figure 5.3.2 는 K_{n−1} 에 꼭짓점 하나를 변 하나로 이은 그래프가 C(n − 1, 2) + 1 개의 변을 갖지만 Hamilton cycle 이 없다고 보인다. (4)가 이 그래프이고, (4)의 (i)은 그 변의 개수의 2배이다. Exercises 5.3 의 1번은 변이 (n − 1)(n − 2)/2 + 2 개 이상인 꼭짓점 n 개의 단순 그래프에 Hamilton cycle 이 있음을 증명하고, n ≥ 2 마다 변이 (n − 1)(n − 2)/2 + 1 개이고 Hamilton cycle 이 없는 단순 그래프를 찾으라고 한다. (5)와 (4)가 이것이다. 이 사이트는 꼭짓점이 3 개 이상인 경우에 진술하고, n = 2 이면 K_2 가 뒤 물음의 예이다. 5.4 의 세 문단은 Ore 조건을 만족하는 단순 이분 그래프는 K_{n/2,n/2} 뿐이라고 적고, 완전 이분 그래프 K_{m,n} 가운데 Hamilton cycle 이 있는 것은 m = n 인 것뿐이라고 적고, 짝수 길이의 cycle 은 변이 적지만 Hamilton cycle 을 갖는 이분 그래프라고 적는다. (3)은 꼭짓점이 2 개인 K_{1,1} 을 빼서 m = n ≥ 2 로 진술한다."
  - ref: levin-discrete-mathematics
    loc: "2.4 Euler Trails and Circuits, Additional Exercises 6번 (source/exercises/gt-paths.ptx:170–179), 7번 (181–195)"
    checked: original
    note: "Additional Exercises 6번은 K_n 에 Hamilton path 와 Hamilton cycle 이 있는 n 을 묻고, 7번은 K_{m,n} 에 그것이 있는 m 과 n 을 묻는다. 7번의 힌트는 Hamilton path 가 한 걸음 걸러 그래프의 어느 쪽에 있어야 하는지 생각하라고 한다. (1)과 (3)이 두 물음의 답이고, (3)의 필요한 방향은 해밀턴 사이클의 필요조건의 (4)로, 충분한 방향은 디랙 정리와 해밀턴 경로의 오레 조건으로 보인다. 예시 'K₃,₄ 의 해밀턴 경로'와 확인 질문 'K₁,₁ 과 K₁,₂ 에는 해밀턴 경로와 해밀턴 사이클이 있는가?'는 7번의 경우들이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.6.2 Path and cycle graphs, Definition 2.6.3, p.29 (g.txt:1365–1374)"
    checked: original
    note: "Definition 2.6.3 은 n > 1 에 대하여 cycle graph C_n 을 꼭짓점 집합 {1, 2, …, n} 과 변 {i, i + 1}(1 ≤ i < n), {n, 1} 의 단순 그래프로 정의한다. (2)의 사이클 그래프는 '생성나무 개수의 예' 항목에서 n ≥ 3 인 이 그래프로 정의한 것이고, (2)의 해밀턴 사이클 c 는 이 꼭짓점들을 번호 순서로 도는 것이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계값 반례, 출처 인용 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 완전그래프, $K_n$은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, $G[S]$는 [[subgraph|부분그래프]]의 것이다. 이분할, 완전 이분 그래프, $K_{m,n}$은 [[bipartite-graph|이분 그래프]]의 것이고, 꼭짓점 $n$개인 사이클 그래프는 [[spanning-tree-count-examples|생성나무 개수의 예]]의 것이다. 해밀턴 경로와 해밀턴 사이클은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 것이고, 오레 조건은 [[ore-theorem|오레 정리]]의 것이며, 디랙 조건은 [[dirac-theorem|디랙 정리]]의 것이다.

다음이 성립한다. $m$, $n$은 자연수이다.

1. (완전그래프) $0 \le t \le n - 1$에서 $p(t) = t + 1$인 함수 $p : \{0, \dots, n - 1\} \to \{1, \dots, n\}$은 $K_n$의 해밀턴 경로이다. $K_n$에 해밀턴 사이클이 있는 것은 정확히 $n \ge 3$일 때이고, 그때 $0 \le t \le n - 1$에서 $c(t) = t + 1$이고 $c(n) = 1$인 함수 $c$가 해밀턴 사이클이다.
2. (사이클 그래프) $n \ge 3$이고 $G$가 꼭짓점 $n$개인 사이클 그래프이면, (1)의 $c$는 $G$의 해밀턴 사이클이고 $c$가 지나는 변 전체의 집합은 $G$의 변 집합이며, $G$의 모든 꼭짓점의 차수는 $2$이다. $n = 3$이나 $n = 4$이면 $G$는 디랙 조건을 만족한다. $n \ge 5$이면 꼭짓점 $1$과 $3$은 서로 다르고 인접하지 않으며 차수의 합이 $4 < n$이므로, $G$는 오레 조건도 디랙 조건도 만족하지 않는다.
3. (완전 이분 그래프) $K_{m,n}$에 해밀턴 사이클이 있는 것은 정확히 $m = n \ge 2$일 때이다. $K_{m,n}$에 해밀턴 경로가 있는 것은 정확히 $m \le n + 1$이고 $n \le m + 1$일 때이다.
4. ($K_{n-1}$에 꼭짓점 하나를 매단 그래프) $n \ge 3$이고, $E_{n-1}$이 $K_{n-1}$의 변 집합이며,
   $$
   \begin{aligned}
   V &= \{1, \dots, n\}, \\
   E &= E_{n-1} \cup \bigl\{\{n - 1, n\}\bigr\}
   \end{aligned}
   $$
   이라 하자. 그러면 $G = (V, E)$는 그래프이고 다음이 성립한다.
   - (i) $2|E| = (n - 1)(n - 2) + 2$이다.
   - (ii) $\deg_G(n) = 1$이고, $1 \le i \le n - 2$이면 $\deg_G(i) = n - 2$이며, $\deg_G(n - 1) = n - 1$이다.
   - (iii) 서로 다르고 인접하지 않는 두 꼭짓점은 $1 \le i \le n - 2$인 $i$와 $n$의 쌍뿐이고, 그 차수의 합은 $n - 1$이다. 따라서 $G$는 [[ore-condition-for-hamiltonian-path|해밀턴 경로의 오레 조건]]의 (1)의 조건을 만족하고 오레 조건은 만족하지 않는다.
   - (iv) (1)의 $p$는 $G$의 해밀턴 경로이고, $G$에는 해밀턴 사이클이 없다.
5. (변의 개수로 보는 판정) $G = (V, E)$가 그래프이고 $N = |V| \ge 3$이며
   $$
   2|E| \ge (N - 1)(N - 2) + 4
   $$
   이면 $G$는 오레 조건을 만족하고, 따라서 $G$에 해밀턴 사이클이 있다. (4)의 그래프는 $+4$를 $+2$로 바꾸면 이것이 거짓임을 보여 준다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, the neighbourhood $\Gamma_G(v)$, complete graphs and $K_n$ are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; $G[S]$ is as in the entry on subgraphs. Bipartitions, complete bipartite graphs and $K_{m,n}$ are as in the entry on bipartite graphs, and the cycle graph on $n$ vertices is as in the entry on examples of counting spanning trees. Hamiltonian paths and cycles are as in the entry on Hamiltonian cycles and paths, the Ore condition is as in the entry on Ore's theorem, and the Dirac condition is as in the entry on Dirac's theorem.

The following hold, where $m$ and $n$ are natural numbers.

1. (Complete graphs) The function $p : \{0, \dots, n - 1\} \to \{1, \dots, n\}$ with $p(t) = t + 1$ for $0 \le t \le n - 1$ is a Hamiltonian path of $K_n$. $K_n$ has a Hamiltonian cycle if and only if $n \ge 3$, and then the function $c$ with $c(t) = t + 1$ for $0 \le t \le n - 1$ and $c(n) = 1$ is a Hamiltonian cycle.
2. (Cycle graphs) If $n \ge 3$ and $G$ is the cycle graph on $n$ vertices, then the $c$ of (1) is a Hamiltonian cycle of $G$, the set of edges $c$ passes through is the edge set of $G$, and every vertex of $G$ has degree $2$. If $n = 3$ or $n = 4$, then $G$ satisfies the Dirac condition. If $n \ge 5$, then the vertices $1$ and $3$ are distinct and non-adjacent with degree sum $4 < n$, so $G$ satisfies neither the Ore condition nor the Dirac condition.
3. (Complete bipartite graphs) $K_{m,n}$ has a Hamiltonian cycle if and only if $m = n \ge 2$. $K_{m,n}$ has a Hamiltonian path if and only if $m \le n + 1$ and $n \le m + 1$.
4. ($K_{n-1}$ with one pendant vertex) Let $n \ge 3$, let $E_{n-1}$ be the edge set of $K_{n-1}$, and let
   $$
   \begin{aligned}
   V &= \{1, \dots, n\}, \\
   E &= E_{n-1} \cup \bigl\{\{n - 1, n\}\bigr\}.
   \end{aligned}
   $$
   Then $G = (V, E)$ is a graph and the following hold.
   - (i) $2|E| = (n - 1)(n - 2) + 2$.
   - (ii) $\deg_G(n) = 1$, $\deg_G(i) = n - 2$ for $1 \le i \le n - 2$, and $\deg_G(n - 1) = n - 1$.
   - (iii) The pairs of distinct non-adjacent vertices are exactly the pairs of $n$ with some $i$, $1 \le i \le n - 2$, and their degree sum is $n - 1$. Hence $G$ satisfies the condition of (1) of the entry on the Ore-type condition for Hamiltonian paths but not the Ore condition.
   - (iv) The $p$ of (1) is a Hamiltonian path of $G$, and $G$ has no Hamiltonian cycle.
5. (A criterion by the number of edges) If $G = (V, E)$ is a graph with $N = |V| \ge 3$ and
   $$
   2|E| \ge (N - 1)(N - 2) + 4,
   $$
   then $G$ satisfies the Ore condition, and hence $G$ has a Hamiltonian cycle. The graph of (4) shows that this becomes false if $+4$ is replaced by $+2$.

In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the accepted fact that sums, differences and products of integers are integers.
:::

## 직관

해밀턴 사이클이 있으려면 변이 많아야 할 것 같지만, 변의 개수만으로는 판정이 안 됩니다. 사이클 그래프는 변이 꼭짓점 수만큼밖에 없는데도, 그 변 전체가 하나의 해밀턴 사이클이 지나는 변입니다. 거꾸로 완전그래프 $K_{n-1}$에 꼭짓점 하나를 변 하나로 매단 그래프는 변이 $K_n$보다 $n - 2$개 적을 뿐인데도 매달린 꼭짓점의 차수가 $1$이어서 해밀턴 사이클이 없습니다. 오레 정리는 변의 개수가 아니라 "인접하지 않는 두 꼭짓점의 차수의 합"을 봅니다.

그래도 변이 충분히 많으면 오레 조건이 저절로 성립합니다. 인접하지 않는 두 꼭짓점 $u$, $v$를 빼고 남은 꼭짓점 $N - 2$개 사이의 변은 많아야 $(N - 2)(N - 3)/2$개이므로, 나머지 변은 모두 $u$나 $v$에 붙어 있어야 하기 때문입니다((5)).

완전 이분 그래프에서는 해밀턴 사이클이 두 쪽을 번갈아 지나므로 두 쪽의 꼭짓점 수가 같아야 하고, 해밀턴 경로이면 한 쪽이 하나 더 많아도 됩니다.

## 증명

:::idea
(1)과 (2)는 주어진 함수가 걸음이고 단사임을 직접 확인한다. (3)의 "정확히"의 한 방향은 [[hamiltonian-necessary-conditions|해밀턴 사이클의 필요조건]]의 (4)이고, 다른 방향은 [[dirac-theorem|디랙 정리]]와 [[ore-condition-for-hamiltonian-path|해밀턴 경로의 오레 조건]]의 (2)이다. (5)는 변을 $u$에 붙은 것, $v$에 붙은 것, 둘 다에 붙지 않은 것으로 나누어 센다.
:::

:::hint
(2)에서 $\{1, 3\}$이 사이클 그래프의 변이라면 $\{i, i + 1\}$ 꼴이거나 $\{n, 1\}$이어야 합니다. 앞의 꼴에서는 두 원소의 차가 $1$이고, 뒤의 꼴이면 $n = 3$입니다.
:::

:::hint
(5)에서 $u$, $v$를 지운 그래프 $G[V - \{u, v\}]$에 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)를 쓰면 그 변의 개수의 $2$배는 $(N - 2)(N - 3)$ 이하입니다.
:::

:::proof
이 증명에서 "해밀턴의 (n)"은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 (n)을, "필요조건의 (n)"은 [[hamiltonian-necessary-conditions|해밀턴 사이클의 필요조건]]의 (n)을 뜻한다.

**(1)의 증명.** $K_n$의 변은 원소를 $2$개 갖는 $\{1, \dots, n\}$의 부분집합 전체이다. $1 \le t \le n - 1$이면 (L3)에 의해 $t \ne t + 1$이므로 $\{p(t - 1), p(t)\} = \{t, t + 1\}$은 원소를 $2$개 갖고([[graph|그래프]]의 (1)의 (i)) $K_n$의 변이다. 따라서 $p$는 길이 $n - 1$인 걸음이다. $p(s) = p(t)$이면 $s + 1 = t + 1$이므로 $s = t$이고, $p$는 단사이다. 따라서 $p$는 길이 $n - 1$인 경로이고 해밀턴의 (1)에 의해 해밀턴 경로이다.

$n \ge 3$이면 $n \ne 1$이므로 $\{n, 1\}$은 $K_n$의 변이고, $p$는 $1$에서 $n$으로 가는 해밀턴 경로이므로 해밀턴의 (3)의 (ii)에 의해 $c$는 해밀턴 사이클이다. $n \le 2$이면 해밀턴의 (2)에 의해 해밀턴 사이클이 없다.

**(2)의 증명.** [[spanning-tree-count-examples|생성나무 개수의 예]]의 정의에 의해 $G$의 꼭짓점 집합은 $V = \{1, \dots, n\}$이고 변 집합 $E$의 원소는 $1 \le i \le n - 1$인 $\{i, i + 1\}$과 $\{n, 1\}$이다. $1 \le t \le n - 1$이면 $\{c(t - 1), c(t)\} = \{t, t + 1\} \in E$이고, $\{c(n - 1), c(n)\} = \{n, 1\} \in E$이므로 $c$는 길이 $n$인 걸음이다. $c(0) = 1 = c(n)$이고, $c$의 $\{0, \dots, n - 1\}$로의 제한은 (1)의 $p$와 같아서 단사이다. $n \ge 3$이므로 $c$는 길이 $n$인 사이클이고, 지나는 꼭짓점 전체의 집합이 $\{1, \dots, n\} = V$이므로 해밀턴 사이클이다. $c$가 지나는 변은 $\{t, t + 1\}$($1 \le t \le n - 1$)과 $\{n, 1\}$, 곧 $E$의 원소 전체이다. [[cycle-in-a-graph|그래프의 사이클]]의 (2)를 $F = E$로 쓰면 $(V, F) = G$이고 모든 꼭짓점의 차수가 $2$이다.

$n = 3$이나 $n = 4$이면 모든 꼭짓점에서 $2 \cdot 2 = 4 \ge n$이므로 디랙 조건이 성립한다.

$n \ge 5$라 하자. $1 \ne 3$이므로 $\{1, 3\}$은 원소를 $2$개 갖는다. $\{1, 3\} = \{i, i + 1\}$($1 \le i \le n - 1$)이면 $i$와 $i + 1$이 모두 $\{1, 3\}$의 원소인데, $i = 1$이면 $i + 1 = 2$이고 $i = 3$이면 $i + 1 = 4$이어서 어느 쪽이든 어긋난다. $\{1, 3\} = \{n, 1\}$이면 [[graph|그래프]]의 (1)의 (iii)에 의해 $n = 3$이 되어 $n \ge 5$에 어긋난다. 따라서 $\{1, 3\} \notin E$이고, $1$과 $3$은 서로 다르고 인접하지 않으며 차수의 합은 $2 + 2 = 4 < 5 \le n$이다. 따라서 오레 조건이 성립하지 않고, [[dirac-theorem|디랙 정리]]의 (1)에 의해 디랙 조건도 성립하지 않는다.

**(3)의 증명.** $A = \{1, \dots, m\}$, $B = \{i \in \mathbb{Z} : m + 1 \le i \le m + n\}$이라 하면 [[bipartite-graph|이분 그래프]]의 (5)의 (ii)에 의해 $(A, B)$는 $K_{m,n}$의 이분할이고, $|A| = m$, $|B| = n$이며, $K_{m,n}$의 꼭짓점은 $m + n$개이고, $A$의 꼭짓점의 차수는 $n$, $B$의 꼭짓점의 차수는 $m$이다.

해밀턴 사이클. $K_{m,n}$에 해밀턴 사이클이 있으면 필요조건의 (4)의 (i)에 의해 $m = n$이고, 해밀턴의 (2)에 의해 $m + n = 2m \ge 3$이므로 $m \ge 2$이다($m = 1$이면 $2m = 2 < 3$). 거꾸로 $m = n \ge 2$이면 꼭짓점은 $2m \ge 4$개이고 모든 꼭짓점의 차수가 $m$이며 $2m \ge 2m$이므로 디랙 조건이 성립하고, [[dirac-theorem|디랙 정리]]의 (2)에 의해 해밀턴 사이클이 있다.

해밀턴 경로. $K_{m,n}$에 해밀턴 경로가 있으면 필요조건의 (4)의 (ii)에 의해 $m \le n + 1$이고 $n \le m + 1$이다. 거꾸로 이 두 부등식이 성립하면, $n + 1 \ge m$의 양변에 $n - 1$을 더해 (Z7)에 의해 $2n \ge m + n - 1$이고, 같은 방법으로 $2m \ge m + n - 1$이다. 곧 모든 꼭짓점 $v$에서 $2\deg(v) \ge (m + n) - 1$이므로 [[ore-condition-for-hamiltonian-path|해밀턴 경로의 오레 조건]]의 (2)에 의해 해밀턴 경로가 있다.

**(4)의 증명.** $E_{n-1}$의 원소는 원소를 $2$개 갖는 $\{1, \dots, n - 1\}$의 부분집합이고, $n - 1 \ne n$이므로 $\{n - 1, n\}$도 원소를 $2$개 갖는 $V$의 부분집합이다. 따라서 $G$는 그래프이다.

(i) $n \notin \{1, \dots, n - 1\}$이므로 $\{n - 1, n\} \notin E_{n-1}$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1에 의해 $|E| = |E_{n-1}| + 1$이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)에 의해 $2|E_{n-1}| = (n - 1)(n - 2)$이므로 $2|E| = (n - 1)(n - 2) + 2$이다.

(ii) $n$을 원소로 갖는 변은 $\{n - 1, n\}$뿐이므로 $\Gamma_G(n) = \{n - 1\}$이고 $\deg_G(n) = 1$이다. $1 \le i \le n - 2$이면 $i$를 원소로 갖는 변은 $E_{n-1}$의 원소뿐이므로 $\Gamma_G(i) = \{1, \dots, n - 1\} - \{i\}$이고 $\deg_G(i) = n - 2$이다. $\Gamma_G(n - 1) = (\{1, \dots, n - 1\} - \{n - 1\}) \cup \{n\}$이고 두 집합은 서로소이므로 $\deg_G(n - 1) = (n - 2) + 1 = n - 1$이다. 원소의 개수는 [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1, 2로 센다.

(iii) $\{1, \dots, n - 1\}$의 서로 다른 두 꼭짓점은 $E_{n-1}$의 변으로 인접하고, $n - 1$과 $n$도 인접한다. 남은 쌍은 $1 \le i \le n - 2$인 $i$와 $n$이고, (ii)에 의해 $\Gamma_G(n) = \{n - 1\}$이므로 둘은 인접하지 않으며 차수의 합은 $(n - 2) + 1 = n - 1 < n$이다. 따라서 해밀턴 경로의 오레 조건의 (1)의 조건은 성립하고 오레 조건은 성립하지 않는다($n \ge 3$이므로 $i = 1$인 쌍이 있다).

(iv) $1 \le t \le n - 2$이면 $\{p(t - 1), p(t)\} = \{t, t + 1\}$은 $E_{n-1}$의 원소이고, $\{p(n - 2), p(n - 1)\} = \{n - 1, n\} \in E$이다. (1)의 증명과 같이 $p$는 단사이므로 길이 $n - 1$인 $G$의 경로이고, 해밀턴의 (1)에 의해 해밀턴 경로이다. $\deg_G(n) = 1$이므로 필요조건의 (3)의 (i)에 의해 $G$에는 해밀턴 사이클이 없다.

**(5)의 증명.** $u$, $v$가 서로 다르고 인접하지 않는 $G$의 꼭짓점이라 하자.
$$
\begin{aligned}
E_u &= \{e \in E : u \in e\}, \\
E_v &= \{e \in E : v \in e\}, \\
E' &= \{e \in E : u \notin e,\ v \notin e\}
\end{aligned}
$$
로 두면 $|E_u| = \deg_G(u)$, $|E_v| = \deg_G(v)$이다. 변 $e$가 $u$와 $v$를 모두 원소로 가지면, $e$는 원소를 $2$개 가지므로 [[graph|그래프]]의 (1)의 (ii)에 의해 $e = \{u, v\}$인데 $\{u, v\} \notin E$이므로, $E_u$와 $E_v$는 서로소이다. $E'$은 둘과 서로소이고 $E = E_u \cup E_v \cup E'$이다. [[disjoint-union-count|서로소인 합집합의 원소의 개수]]의 1을 두 번 쓰면
$$
|E| = \deg_G(u) + \deg_G(v) + |E'|
$$
이다. 서로소인 합집합의 원소의 개수의 2에 의해 $W = V - \{u, v\}$는 원소를 $N - 2 \ge 1$개 가지므로 공집합이 아니고, $E'$은 $G[W]$의 변 집합 $\{e \in E : e \subseteq W\}$이다(원소를 $2$개 갖는 $V$의 부분집합이 $u$도 $v$도 원소로 갖지 않는 것은 정확히 $W$의 부분집합일 때이다). [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)를 $G[W]$에 쓰면 $2|E'| \le (N - 2)(N - 3)$이다. 따라서
$$
\begin{aligned}
&2\deg_G(u) + 2\deg_G(v) \\
&\quad = 2|E| - 2|E'| \\
&\quad \ge (N - 1)(N - 2) + 4 - (N - 2)(N - 3) \\
&\quad = 2(N - 2) + 4 = N + N
\end{aligned}
$$
이다. $x = \deg_G(u) + \deg_G(v)$라 하면 $x + x \ge N + N$이고, [[dirac-theorem|디랙 정리]]의 (1)의 증명과 같이 $x < N$이면 $x + x < N + N$이 되어 (L1)에 어긋나므로 (Z5)에 의해 $x \ge N$이다. 곧 $G$는 오레 조건을 만족하고, $N \ge 3$이므로 [[ore-theorem|오레 정리]]의 (6)에 의해 해밀턴 사이클이 있다.

(4)의 그래프는 꼭짓점이 $n \ge 3$개이고 $2|E| = (n - 1)(n - 2) + 2$이지만 해밀턴 사이클이 없다.
:::

## 예시와 반례

:::example[K₃,₄ 의 해밀턴 경로]
$K_{3,4}$는 $A = \{1, 2, 3\}$, $B = \{4, 5, 6, 7\}$이고 $3 \le 4 + 1$, $4 \le 3 + 1$이므로 (3)에 의해 해밀턴 경로가 있습니다. 실제로 $4, 1, 5, 2, 6, 3, 7$은 $B$와 $A$를 번갈아 지나는 해밀턴 경로이고, 꼭짓점이 더 많은 쪽 $B$에서 시작하고 끝납니다. $3 \ne 4$이므로 해밀턴 사이클은 없습니다.
:::

:::example[변 하나를 뺀 K₄]
$V = \{1, 2, 3, 4\}$이고 $E$가 $K_4$의 변 가운데 $\{1, 3\}$을 뺀 $5$개인 그래프는 $2|E| = 10 = (4 - 1)(4 - 2) + 4$이므로 (5)에 의해 해밀턴 사이클이 있습니다. $1, 2, 3, 4, 1$이 그 하나입니다. 꼭짓점이 $4$개이고 변이 $4$개인 (4)의 그래프($K_3$에 꼭짓점 $4$를 꼭짓점 $3$에 매단 것)에는 해밀턴 사이클이 없습니다.
:::

:::counterexample[해밀턴 사이클이 있어도 오레 조건이 성립하지 않는 그래프]
꼭짓점 $5$개인 사이클 그래프는 (2)에 의해 해밀턴 사이클이 있지만, 꼭짓점 $1$과 $3$의 차수의 합이 $4 < 5$이어서 오레 조건이 성립하지 않습니다. [[ore-theorem|오레 정리]]의 (6)과 [[dirac-theorem|디랙 정리]]의 (2)의 역은 성립하지 않습니다. 두 정리의 조건은 해밀턴 사이클이 있기 위한 충분조건일 뿐입니다.
:::

## 확인 질문

:::check[K₁,₁ 과 K₁,₂ 에는 해밀턴 경로와 해밀턴 사이클이 있는가?]
둘 다 해밀턴 경로는 있고 해밀턴 사이클은 없습니다. $K_{1,1}$에서는 $1 \le 1 + 1$이므로 (3)에 의해 해밀턴 경로 $1, 2$가 있고, $K_{1,2}$에서는 $1 \le 2 + 1$, $2 \le 1 + 1$이므로 해밀턴 경로 $2, 1, 3$이 있습니다. 해밀턴 사이클은 $m = n \ge 2$일 때만 있으므로 둘 다 없습니다.
:::

:::check[(5)의 조건을 만족하는 꼭짓점 3개인 그래프는?]
$K_3$뿐입니다. $N = 3$이면 조건은 $2|E| \ge 2 \cdot 1 + 4 = 6$, 곧 $|E| \ge 3$이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)에 의해 $2|E| \le 6$이므로 등호가 성립해 $V$ 위의 완전그래프입니다.
:::
