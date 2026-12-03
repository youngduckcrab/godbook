---
title: 홀수 사이클과 이분 그래프
title_en: Bipartite Graphs and Odd Cycles
aliases: [이분 그래프의 판정, 닫힌 걸음, 홀수 사이클, bipartite iff no odd cycle, closed walk, odd cycle]
kind: theorem
field: combinatorics
msc: ["05C38"]
level: undergrad
summary: 처음과 끝이 같은 걸음을 닫힌 걸음이라 한다. 길이가 홀수인 닫힌 걸음은 길이가 홀수인 사이클을 품고, 그래프가 이분 그래프인 것은 정확히 길이가 홀수인 닫힌 걸음이 없을 때이며 또 정확히 길이가 홀수인 사이클이 없을 때이다. 연결 이분 그래프에서는 한 꼭짓점이 속할 쪽을 정하면 이분할이 하나로 정해진다.
requires: [set, subset, set-operations, function, image-and-preimage, finite-set, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, strong-induction, prime-number, well-ordering-principle, even-and-odd, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, bipartite-graph]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.4 Bipartite Graphs, 첫 문단 (p.103), Definition 5.4.1, Theorem 5.4.2 와 그 증명 (p.103), Corollary 5.4.3 과 그 증명 (p.104), Exercises 5.4 (p.105); 5.5 Trees, Theorem 5.5.2 와 그 증명 (p.105); 4.4 Bipartite Graphs, Definition 4.4.2 (p.84)"
    checked: original
    note: "출처 5.4절 첫 문단은 이분 그래프의 닫힌 걸음은 꼭짓점이 두 쪽을 번갈아 지나므로 길이가 짝수라고 적는다. Theorem 5.4.2 는 G 가 이분 그래프인 것이 정확히 모든 닫힌 걸음의 길이가 짝수일 때라고 진술하고((2)의 (i)과 (ii)), Corollary 5.4.3 은 정확히 모든 사이클의 길이가 짝수일 때라고 진술한다((2)의 (i)과 (iii)). 출처는 G 가 연결이라고 가정하고 '연결이 아니면 연결 성분마다 따로 다룬다'고 적은 뒤, 한 꼭짓점 v 에서의 거리(가장 짧은 걸음의 길이, Definition 5.4.1)가 짝수인 꼭짓점과 홀수인 꼭짓점으로 두 쪽을 나눈다. 이 사이트는 거리를 쓰지 않고 'v 에서 가는 길이 짝수(홀수)인 걸음이 있는 꼭짓점'으로 나누며, 연결 성분마다 꼭짓점을 고르는 대신 꼭짓점의 개수에 대한 강한 귀납법으로 연결 성분 하나를 떼어 내고 나머지에 귀납 가정을 쓴다. 출처는 Corollary 5.4.3 의 증명에서 길이가 홀수인 닫힌 걸음이 길이가 홀수인 사이클을 품는다는 것을 닫힌 걸음의 길이에 대한 귀납법으로 보이는데, 되풀이되는 꼭짓점을 시작점 v 로 적고(v = v₁, …, vᵢ = v, …, v_k = v) 그 자리에서 둘로 나눈다. 이 사이트의 (1)은 같은 발상으로, 되풀이되는 두 번호 i < j 가 어디에 있든 i 부터 j 까지의 부분과 나머지를 이은 걸음으로 나눈다. (3)은 출처의 증명에서 만든 두 쪽이 이분할의 하나뿐인 꼴이라는 것을 진술로 올린 것이다. 5.5절 Theorem 5.5.2 는 나무에는 사이클이 없으므로 Corollary 5.4.3 에 의해 모든 나무가 이분 그래프라고 증명한다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, source/sec_gt-planar.ptx:645–650; 2.1 Problems and Definitions, Additional Exercises 7, 8번 (source/exercises/gt-intro.ptx:232–339); 2.2 Trees, 소절 Rooted Trees, Example 2.2.11 과 뒤 문단 (source/sec_gt-trees.ptx:614–645), Additional Exercises 9번 (source/exercises/gt-trees.ptx:285–298); 2.8 Chapter Summary, Chapter Review 20번 (source/exercises/gt-conc.ptx:786–872)"
    checked: original
    note: "출처 2.3절 645–650 은 K_{3,3} 이 이분 그래프이므로 변 3 개인 사이클을 품지 않는다고 적는다. 2.1절 Additional Exercises 8번은 어떤 n ≥ 3 에서 C_n 이 이분 그래프인지 묻고 힌트에서 C_4 는 이분 그래프이고 C_5 는 아니라고 적는다. 7번은 그림의 네 그래프 가운데 어느 것이 이분 그래프인지 묻는데, 그 가운데 하나는 꼭짓점 일곱의 칠각형이다. Chapter Review 20번의 풀이는 한 그래프가 '홀수 사이클이 있으므로' 이분 그래프가 아니라고 적는다. 2.2절의 예와 Additional Exercises 9번은 모든 나무가 이분 그래프임을 설명하거나(뿌리에서 세대를 번갈아 두 쪽에 넣는다) 최소 반례로 증명하라고 한다. 사이클이 없는 그래프에 (2)의 (iii)을 쓰면 바로 나오는 사실이다."
status: reviewed
review_note: "2026-12-02 자기 검토와 지휘자의 확인(고립점이 있는 그래프의 오일러 조건, 다중변을 피한 열린 트레일). 자기 검토에서 연결 조건 없던 직관 문장, 출처에 없는 별칭, 근거 빠진 문장 등 9건과 loc 4곳을 고쳤다."
added: 2026-12-02
---

:::statement
그래프, 꼭짓점, 변, 이웃 집합 $\Gamma_G(v)$는 [[graph|그래프]]의 것이고, 부분그래프와 $G[S]$는 [[subgraph|부분그래프]]의 것이다. $\{0, \dots, k\}$, 걸음, 길이, 시작점과 끝점, 지나는 꼭짓점과 지나는 변, 거꾸로 간 걸음, 이은 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 이어져 있다, 연결 그래프, $[v]_G$, $\mathcal{C}_G$는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이고, 이분할과 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이다. 짝수와 홀수는 [[even-and-odd]]의 것이다.

**닫힌 걸음.** $G = (V, E)$가 그래프일 때, $w(0) = w(k)$인 $G$의 길이 $k$인 걸음 $w$를 $G$의 **닫힌 걸음**(closed walk)이라 한다. 사이클은 닫힌 걸음이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이다.

1. (홀수 길이의 닫힌 걸음은 홀수 길이의 사이클을 품는다) $w$가 $G$의 길이 $k$인 닫힌 걸음이고 $k$가 홀수이면, $G$의 사이클 $c$로서 길이가 홀수이고 $k$ 이하이며 $c$가 지나는 꼭짓점과 변이 모두 $w$가 지나는 꼭짓점과 변인 것이 있다. 길이가 $1$인 닫힌 걸음은 없다.
2. (이분 그래프의 판정) 다음 세 조건은 서로 같다.
   - (i) $G$가 이분 그래프이다.
   - (ii) $G$에 길이가 홀수인 닫힌 걸음이 없다.
   - (iii) $G$에 길이가 홀수인 사이클이 없다.
3. (연결 이분 그래프의 이분할) $G$가 연결 그래프이고 이분 그래프이며 $v \in V$라 하자. 그러면 $v \in A$인 $G$의 이분할 $(A, B)$는 하나뿐이고, 그것은
   $$
   \begin{aligned}
   A &= \{u \in V : v\text{에서 } u\text{로} \\
   &\qquad \text{가는 길이가 짝수인} \\
   &\qquad \text{걸음이 있다}\}, \\
   B &= \{u \in V : v\text{에서 } u\text{로} \\
   &\qquad \text{가는 길이가 홀수인} \\
   &\qquad \text{걸음이 있다}\}
   \end{aligned}
   $$
   이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5), (Z7)을, 정수끼리의 합과 차가 정수라는 것과 모든 정수가 짝수이거나 홀수이고 둘 다는 아니라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges and neighbourhoods $\Gamma_G(v)$ are as in the entry on graphs, and subgraphs and $G[S]$ are as in the entry on subgraphs. $\{0, \dots, k\}$, walks, length, start and end, visited vertices and traversed edges, reversed walks, concatenated walks and parts of a walk are as in the entry on walks and paths in a graph; being joined, connected graphs, $[v]_G$ and $\mathcal{C}_G$ are as in the entry on connected graphs and components; cycles are as in the entry on cycles in a graph; bipartitions and bipartite graphs are as in the entry on bipartite graphs. Even and odd integers are as in the entry on even and odd integers.

**Closed walks.** For a graph $G = (V, E)$, a walk $w$ of length $k$ in $G$ with $w(0) = w(k)$ is called a **closed walk** in $G$. Cycles are closed walks.

The following hold. Below, $G = (V, E)$ is a graph.

1. (A closed walk of odd length contains a cycle of odd length) If $w$ is a closed walk of length $k$ in $G$ and $k$ is odd, then there is a cycle $c$ in $G$ of odd length at most $k$ such that every vertex and every edge of $c$ is a vertex and an edge of $w$. There is no closed walk of length $1$.
2. (Characterization of bipartite graphs) The following three conditions are equivalent.
   - (i) $G$ is bipartite.
   - (ii) $G$ has no closed walk of odd length.
   - (iii) $G$ has no cycle of odd length.
3. (The bipartition of a connected bipartite graph) Let $G$ be connected and bipartite, and let $v \in V$. Then there is exactly one bipartition $(A, B)$ of $G$ with $v \in A$, namely
   $$
   \begin{aligned}
   A &= \{u \in V : \text{there is a walk} \\
   &\qquad \text{of even length} \\
   &\qquad \text{from } v \text{ to } u\}, \\
   B &= \{u \in V : \text{there is a walk} \\
   &\qquad \text{of odd length} \\
   &\qquad \text{from } v \text{ to } u\}.
   \end{aligned}
   $$

In the proofs we use, for the arithmetic and order of integers, (Z1) of the entry on prime numbers and the arithmetic rules and (Z5), (Z7) accepted in the statement of the well-ordering principle, and the facts accepted in the entry on even and odd integers that sums and differences of integers are integers and that every integer is even or odd but not both.
:::

## 직관

이분 그래프의 꼭짓점을 두 편으로 나누면 변은 언제나 편을 바꿉니다. 그래서 출발점으로 돌아오는 걸음은 편을 짝수 번 바꾸어야 하고, 길이가 홀수인 닫힌 걸음은 있을 수 없습니다. 이 정리는 그 거꾸로도 참이라고 말합니다. 길이가 홀수인 닫힌 걸음이 없으면 편을 실제로 나눌 수 있습니다.

나누는 방법은 한 꼭짓점 $v$를 왼편에 두고, $v$에서 짝수 걸음으로 갈 수 있는 꼭짓점을 왼편, 홀수 걸음으로 갈 수 있는 꼭짓점을 오른편에 두는 것입니다. 어떤 꼭짓점이 양쪽에 다 들어가면, 짝수 걸음으로 가서 홀수 걸음을 거꾸로 따라 돌아오는 길이가 홀수인 닫힌 걸음이 생깁니다. 이렇게 나누면 $v$와 이어져 있는 꼭짓점만 나뉘므로, 나머지 연결 성분은 꼭짓점이 더 적은 그래프로 보고 같은 일을 되풀이합니다.

길이가 홀수인 닫힌 걸음은 같은 꼭짓점을 여러 번 지날 수 있지만, 되풀이되는 자리에서 둘로 자르면 길이의 합이 홀수이므로 한쪽은 길이가 홀수입니다. 더 자를 수 없을 때까지 자르면 길이가 홀수인 사이클이 남습니다((1)). 그래서 홀수 사이클만 없어도 이분 그래프입니다.

## 증명

:::idea
(1)은 닫힌 걸음의 길이에 대한 강한 귀납법이다. 되풀이되는 꼭짓점에서 닫힌 걸음을 두 개로 자르면 그 가운데 하나는 길이가 더 짧고 홀수이다. (2)에서 이분 그래프의 닫힌 걸음이 짝수인 것은 걸음이 두 쪽을 번갈아 지나기 때문이고, 거꾸로는 한 꼭짓점에서 짝수·홀수 걸음으로 갈 수 있는 꼭짓점으로 연결 성분 하나를 나누고, 나머지에 꼭짓점의 개수에 대한 강한 귀납 가정을 쓴다.
:::

:::hint
$w(i) = w(j)$($i < j$)이면 $w$의 $i$부터 $j$까지의 부분은 닫힌 걸음이고, $w$의 $0$부터 $i$까지의 부분과 $j$부터 $k$까지의 부분을 이은 걸음도 닫힌 걸음입니다. 두 길이의 합은 $k$입니다.
:::

:::hint
$v$에서 $u$로 가는 길이가 짝수인 걸음과 홀수인 걸음이 둘 다 있으면, 앞의 것과 뒤의 것을 거꾸로 간 걸음을 이은 걸음은 길이가 홀수인 닫힌 걸음입니다.
:::

:::proof
이 증명에서 "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "이분의 (n)"은 [[bipartite-graph|이분 그래프]]의 (n)을 뜻한다. 다음 사실 (가)를 쓴다: 정수 $m$, $m'$ 가운데 하나가 짝수이고 다른 하나가 홀수이면 $m + m'$은 홀수이고, 둘 다 짝수이면 $m + m'$은 짝수이다. 실제로 $2a + (2b + 1) = 2(a + b) + 1$, $2a + 2b = 2(a + b)$이고, [[even-and-odd]]에서 받아들인 사실에 의해 홀수이면서 짝수인 정수는 없다.

**(1)의 증명.** 마지막 문장부터 보인다. 길이 $1$인 걸음 $w$는 걸음의 (1)의 (iv)에 의해 $w(0) \ne w(1)$이므로 닫힌 걸음이 아니다.

$k \ge 1$인 정수 $k$에 대한 강한 귀납법([[strong-induction|강한 귀납법]], 시작점 $1$, $r = 0$)으로 다음 명제 $P_k$를 보인다: "$G$의 길이 $k$인 닫힌 걸음 $w$에 대하여 $k$가 홀수이면 결론이 성립한다." $P_1$은 길이 $1$인 닫힌 걸음이 없으므로 참이다. $k \ge 1$이고 $P_1, \dots, P_k$가 참이라 하고, $w$가 길이 $n = k + 1$인 닫힌 걸음이며 $n$이 홀수라 하자. $n \ge 2$이고 $2 = 2 \cdot 1$은 짝수이므로 $n \ne 2$이고, (Z5)와 (Z1)에 의해 $n \ge 3$이다.

$w$의 $\{0, \dots, n - 1\}$로의 제한이 단사이면, $w(0) = w(n)$이고 $n \ge 3$이므로 [[cycle-in-a-graph|그래프의 사이클]]의 정의에 의해 $w$는 길이 $n$인 사이클이고, $c = w$가 결론을 만족한다.

단사가 아니면 $0 \le i < j \le n - 1$이고 $w(i) = w(j)$인 정수 $i$, $j$가 있다. 걸음의 (2)의 (iii)에 의해 $w$의 $i$부터 $j$까지의 부분 $w_1$은 $w(i)$에서 $w(j) = w(i)$로 가는 길이 $j - i$인 걸음, 곧 닫힌 걸음이다. 또 $w$의 $0$부터 $i$까지의 부분은 $w(0)$에서 $w(i)$로, $j$부터 $n$까지의 부분은 $w(j) = w(i)$에서 $w(n) = w(0)$으로 가는 걸음이므로, 걸음의 (2)의 (ii)에 의해 둘을 이은 걸음 $w_2$는 $w(0)$에서 $w(0)$으로 가는 길이 $i + (n - j)$인 닫힌 걸음이다. 두 길이는 $1 \le j - i \le n - 1$, $1 \le n - (j - i) \le n - 1$((Z7))을 만족하고 합이 $n$이다. $n$이 홀수이므로 (가)에 의해 두 길이가 모두 짝수일 수는 없고, 둘 가운데 길이가 홀수인 것을 $w'$, 그 길이를 $k'$이라 하면 $1 \le k' \le n - 1 = k$이다. 귀납 가정 $P_{k'}$에 의해 길이가 홀수이고 $k'$ 이하인 사이클 $c$로서 그 꼭짓점과 변이 $w'$의 것인 것이 있다. 걸음의 (2)의 (ii), (iii)에 의해 $w_1$과 $w_2$가 지나는 꼭짓점과 변은 $w$가 지나는 꼭짓점과 변이므로 $c$가 결론을 만족한다. 따라서 $P_{k + 1}$이 참이다.

**(2)의 증명.** (i)에서 (ii): $(A, B)$가 $G$의 이분할이고 $w$가 길이 $k$인 닫힌 걸음이라 하자. $V = A \cup B$이므로 $w(0) \in A$이거나 $w(0) \in B$이다. $w(0) \in A$이면 $w$는 $A$의 꼭짓점에서 $A$의 꼭짓점으로 가는 걸음이므로 이분의 (3)에 의해 $k$는 짝수이다. $w(0) \in B$이면 이분의 (1)에 의해 $(B, A)$도 이분할이므로 같은 방법으로 $k$는 짝수이다. 짝수인 정수는 홀수가 아니다.

(ii)에서 (iii): 사이클은 닫힌 걸음이므로 길이가 홀수인 사이클은 길이가 홀수인 닫힌 걸음이다.

(iii)에서 (ii): 길이가 홀수인 닫힌 걸음이 있으면 (1)에 의해 길이가 홀수인 사이클이 있다.

(ii)에서 (i): 먼저 다음 (나)를 보인다.

(나) $G$에 길이가 홀수인 닫힌 걸음이 없고 $v \in V$, $C = [v]_G$라 하자. $A_v$를 $v$에서 가는 길이가 짝수인 걸음이 있는 꼭짓점 전체의 집합, $B_v$를 $v$에서 가는 길이가 홀수인 걸음이 있는 꼭짓점 전체의 집합이라 하자. 그러면 $A_v \cup B_v = C$, $A_v \cap B_v = \emptyset$이고, $e \subseteq C$인 모든 $e \in E$에서 $e \cap A_v$와 $e \cap B_v$는 각각 원소를 $1$개 갖는다. 따라서 $(A_v, B_v)$는 $G[C]$의 이분할이다.

(나)의 증명: $u \in C$인 것은 정확히 $u$에서 $v$로 가는 걸음이 있을 때, 곧 걸음의 (2)의 (i)에 의해 $v$에서 $u$로 가는 걸음이 있을 때이고, 그 길이는 짝수이거나 홀수이므로 $A_v \cup B_v = C$이다. $u \in A_v \cap B_v$라면 $v$에서 $u$로 가는 길이 $2a$인 걸음 $p$와 길이 $2b + 1$인 걸음 $q$가 있고, 걸음의 (2)의 (i), (ii)에 의해 $p$와 $q$를 거꾸로 간 걸음을 이은 걸음은 $v$에서 $v$로 가는 길이 $2(a + b) + 1$인 닫힌 걸음이 되어 가정에 어긋난다. 이제 $e \in E$이고 $e \subseteq C$라 하자. [[graph|그래프]]의 (1)의 (ii)에 의해 $e = \{x, y\}$, $x \ne y$로 쓸 수 있다. $x \in A_v$이면 $v$에서 $x$로 가는 길이 $2a$인 걸음과 $x$에서 $y$로 가는 길이 $1$인 걸음(걸음의 (1)의 (iii))을 이으면 길이 $2a + 1$인 걸음이 되므로 $y \in B_v$이다. 같은 방법으로 $x \in B_v$이면 길이 $(2b + 1) + 1 = 2(b + 1)$인 걸음이 생겨 $y \in A_v$이다. 따라서 $x \in A_v$이면 $y \in B_v$이고, $x \notin A_v$이면 $x \in B_v$이므로 $y \in A_v$이어서 $y \notin B_v$이다. 곧 $x \in A_v$인 것은 정확히 $y \in B_v$일 때이다. $C$는 공집합이 아니고(성분의 (2)에 의해 $v \in C$), [[subgraph|부분그래프]]의 정의에 의해 $G[C]$의 변은 $e \subseteq C$인 $e \in E$이므로, 이분의 (1)을 $G[C]$에 쓰면 $(A_v, B_v)$는 $G[C]$의 이분할이다. 이분할의 정의 (ii), (iii)이 $e \cap A_v$와 $e \cap B_v$에 대한 문장이다.

이제 $n \ge 1$인 정수 $n$에 대한 강한 귀납법(시작점 $1$, $r = 0$)으로 다음 명제 $Q_n$을 보인다: "꼭짓점이 $n$개이고 길이가 홀수인 닫힌 걸음이 없는 그래프는 이분 그래프이다." $Q_1$: 꼭짓점이 $1$개인 그래프는 [[graph|그래프]]의 (3)에 의해 변이 없는 그래프이므로 이분의 (5)의 (i)에 의해 이분 그래프이다.

$n \ge 1$이고 $Q_1, \dots, Q_n$이 참이라 하자. $G = (V, E)$가 꼭짓점이 $n + 1$개이고 길이가 홀수인 닫힌 걸음이 없는 그래프라 하자. $v \in V$를 잡고 $C = [v]_G$, $A_v$, $B_v$를 (나)와 같이 두자. $C = V$이면 부분그래프의 (3)에 의해 $G[C] = G$이므로 (나)에 의해 $(A_v, B_v)$가 $G$의 이분할이다.

$C \ne V$라 하자. $W = V - C$는 공집합이 아니고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $|V| = |C| + |W|$이며 $|C| \ge 1$이므로 $1 \le |W| \le n$이다. $G[W]$의 닫힌 걸음은 걸음의 (5)의 (i)에 의해 $G$의 닫힌 걸음(길이가 같다)이므로 $G[W]$에도 길이가 홀수인 닫힌 걸음이 없다. 귀납 가정 $Q_{|W|}$에 의해 $G[W]$의 이분할 $(A', B')$이 있다. $A = A_v \cup A'$, $B = B_v \cup B'$으로 두고 $(A, B)$가 $G$의 이분할임을 보이자.

- $A \cup B = (A_v \cup B_v) \cup (A' \cup B') = C \cup W = V$이다. $A_v \cap B_v = \emptyset$, $A' \cap B' = \emptyset$이고, $A_v, B_v \subseteq C$와 $A', B' \subseteq W$는 서로소이므로 $A \cap B = \emptyset$이다.
- $e \in E$라 하자. 성분의 (3)의 (ii)에 의해 $e \subseteq C'$인 연결 성분 $C'$이 있다. $C' = C$이면 $e \cap A' \subseteq C \cap W = \emptyset$이므로 $e \cap A = e \cap A_v$이고, (나)에 의해 원소를 $1$개 갖는다. 같은 방법으로 $e \cap B = e \cap B_v$도 원소를 $1$개 갖는다. $C' \ne C$이면 성분의 (2)에 의해 $\mathcal{C}_G$는 분할이므로 $C' \cap C = \emptyset$이고 $e \subseteq W$이다. 그러면 $e$는 $G[W]$의 변이고 $e \cap A_v \subseteq W \cap C = \emptyset$이므로 $e \cap A = e \cap A'$은 이분할 $(A', B')$의 정의에 의해 원소를 $1$개 갖는다. $e \cap B$도 같다.

따라서 $G$는 이분 그래프이고 $Q_{n + 1}$이 참이다. 꼭짓점의 개수는 [[graph|그래프]]의 정의에 의해 $1$ 이상이므로, (ii)를 만족하는 모든 그래프는 이분 그래프이다.

**(3)의 증명.** (2)에 의해 $G$에 길이가 홀수인 닫힌 걸음이 없다. $G$가 연결 그래프이므로 성분의 (5)에 의해 $[v]_G = V$이고, (나)와 부분그래프의 (3)($G[V] = G$)에 의해 $(A_v, B_v)$는 $G$의 이분할이며, $v$에서 $v$로 가는 길이 $0$인 걸음(걸음의 (1)의 (ii))이 있으므로 $v \in A_v$이다. 여기서 $A_v$, $B_v$는 진술의 $A$, $B$이다.

$(A, B)$가 $v \in A$인 $G$의 이분할이라 하자. $u \in V$이면 $G$가 연결 그래프이므로 $v$에서 $u$로 가는 걸음 $p$가 있다. $u \in A$이면 이분의 (3)에 의해 $p$의 길이는 짝수이므로 $u \in A_v$이다. $u \in B$이면 같은 이유로 $p$의 길이는 홀수이므로 $u \in B_v$이다. 따라서 $A \subseteq A_v$, $B \subseteq B_v$이다. $u \in A_v$인데 $u \notin A$이면 $u \in B \subseteq B_v$가 되어 $A_v \cap B_v = \emptyset$에 어긋나므로 $A_v \subseteq A$이고, 같은 방법으로 $B_v \subseteq B$이다. 곧 $(A, B) = (A_v, B_v)$이다.
:::

## 예시와 반례

:::example[삼각형과 사각형이 꼭짓점 하나를 나눈 그래프]
$V = \{1, \dots, 6\}$,
$$
\begin{aligned}
E = \{&\{1, 2\}, \{2, 3\}, \{3, 1\}, \{3, 4\}, \\
&\{4, 5\}, \{5, 6\}, \{6, 3\}\}
\end{aligned}
$$
인 그래프에서
$$
3,\ 4,\ 5,\ 6,\ 3,\ 1,\ 2,\ 3
$$
은 길이 $7$인 닫힌 걸음입니다. 번호 $0$과 $4$에서 꼭짓점 $3$이 되풀이되므로 (1)의 증명처럼 자르면, $0$부터 $4$까지의 부분 $3, 4, 5, 6, 3$은 길이 $4$이고, $0$부터 $0$까지의 부분과 $4$부터 $7$까지의 부분을 이은 걸음 $3, 1, 2, 3$은 길이 $3$입니다. 길이가 홀수인 쪽 $3, 1, 2, 3$은 사이클이므로 (2)에 의해 이 그래프는 이분 그래프가 아닙니다.
:::

:::counterexample[연결이 아닌 그래프의 두 이분할]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{3, 4\}\}$인 그래프에서 $(\{1, 3\}, \{2, 4\})$와 $(\{1, 4\}, \{2, 3\})$은 둘 다 꼭짓점 $1$을 첫째 집합에 둔 이분할입니다. 두 변이 각각 두 집합에 꼭짓점을 하나씩 갖기 때문입니다. 이 그래프는 연결 그래프가 아니어서((3)의 가정이 깨진다) $1$이 속할 쪽을 정해도 이분할이 하나로 정해지지 않습니다. $1$에서 가는 걸음으로 정해지는 것은 $1$이 있는 연결 성분 $\{1, 2\}$의 나눔뿐입니다.
:::

## 확인 질문

:::check[길이 9 인 닫힌 걸음이 있는 그래프는 이분 그래프일 수 있는가?]
없습니다. $9 = 2 \cdot 4 + 1$은 홀수이므로 (2)의 (ii)가 깨지고, (2)에 의해 (i)도 성립하지 않습니다. (1)에 의해 그 그래프에는 길이가 $9$ 이하인 홀수 사이클도 있습니다.
:::

:::check[꼭짓점이 4개이고 이분 그래프가 아닌 그래프에는 어떤 길이의 사이클이 반드시 있는가?]
길이 $3$인 사이클입니다. (2)에 의해 길이 $k$가 홀수인 사이클이 있고, [[cycle-in-a-graph|그래프의 사이클]]의 정의와 그 항목의 (1)에 의해 $3 \le k \le 4$입니다. 이 범위의 홀수는 $3$뿐입니다.
:::
