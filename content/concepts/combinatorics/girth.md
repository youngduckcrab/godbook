---
title: 그래프의 안둘레
title_en: The Girth of a Graph
aliases: [안둘레, 가장 짧은 사이클의 길이, 짧은 사이클의 개수, girth, shortest cycle, number of short cycles]
kind: definition
field: combinatorics
msc: ["05C38", "05C80"]
level: undergrad
summary: "사이클이 있는 그래프의 안둘레는 가장 짧은 사이클의 길이이다. 짧은 사이클마다 꼭짓점을 하나씩 지우면 짧은 사이클이 없는 그래프가 남는다는 것과, 변의 확률이 p 인 무작위 그래프에서 길이 g 이하인 사이클의 개수의 기댓값을 증명한다."
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, image-of-finite-set, well-ordering-principle, even-and-odd, real-number-arithmetic, order-properties-of-reals, power-of-a-real-number, sum-over-a-finite-set, number-of-functions, number-of-injections, graph, degree-and-handshake-lemma, graph-isomorphism, subgraph, walk-and-path-in-a-graph, cycle-in-a-graph, bipartite-graph, bipartite-iff-no-odd-cycle, graph-homogeneous-set, random-variable-and-its-distribution, expectation, linearity-of-expectation, expectation-by-indicators, random-graph]
sources:
  - ref: keller-trotter-applied-combinatorics
    loc: "The Probabilistic Method, source/s_ramsey_girth.ptx:9, 25, 35–42; Exercises, source/s_graphs_exercises.ptx:333–337"
    checked: original
    note: "s_ramsey_girth.ptx:9 는 안둘레를 그래프가 갖는 사이클의 꼭짓점 수의 최솟값으로 정의하고, 숲의 안둘레는 무한대로 둔다. 이 항목은 사이클이 없는 그래프의 안둘레를 정하지 않고, 그 대신 '길이 g 이하인 사이클이 없다'는 말을 쓴다. 안둘레가 3 인 것은 삼각형이 있을 때이고 그때뿐이라는 (2)도 같은 줄에 있다. 35–39 는 길이 g 이하인 사이클의 개수의 기댓값을 Σ n(n−1)⋯(n−i+1)pⁱ 으로, 이것을 다시 g(pn)^g 로 누른다. (6)이 그 어림이다. 출처의 g(pn)^g 은 pn ≥ 1 일 때 맞는 어림이고, 출처가 고르는 p 에서는 n 이 10^g 이상이면 pn ≥ 1 이다. 25 와 42 는 짧은 사이클마다 꼭짓점을 하나 지우는 것이고, (4)가 그 일이다. s_graphs_exercises.ptx:335 는 가장 짧은 사이클의 꼭짓점 수라는 같은 정의를 주고 삼각형이 없는 어떤 그래프의 안둘레를 묻는다."
  - ref: afp-ramsey-and-random-graphs
    loc: "thys/Girth_Chromatic/Girth_Chromatic.thy:171–283, 446–522, 559–599; thys/Girth_Chromatic/Ugraphs.thy:186–187"
    checked: original
    note: "Ugraphs.thy:186 은 안둘레를 사이클의 길이의 하한으로 정하고 값이 무한대일 수 있는 수로 둔다. Girth_Chromatic.thy:446 의 mean_k_cycles 가 길이 k 인 사이클의 개수의 기댓값이고, 사이클을 꼭짓점의 열로 세므로 (5)와 같은 셈이다. 559–599 는 그것을 더해 (k − 2) 배의 거듭제곱으로 누르고, 238–283 은 짧은 사이클의 꼭짓점을 하나씩 거듭 지운 그래프에서 안둘레(238–247), 꼭짓점의 수(250–271), 안정집합(274–283)을 차례로 따진다. (4)는 거듭 지우지 않고 한꺼번에 지운다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Planar Graphs, 소절 Non-planar Graphs, source/sec_gt-planar.ptx:678–685"
    checked: original
    note: "평면 그래프의 변의 개수를 어림하는 자리에서 가장 작은 사이클의 크기를 'girth' 라 부르고, 각주에서 사이클이 없는 그래프의 것은 무한대로 정한다고 적는다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.6.3. Kneser graphs, Example 2.6.4 와 그 뒤의 그림, p. 30–31"
    checked: original
    note: "원소가 k 개인 부분집합을 꼭짓점으로 하고 서로소인 둘을 잇는 그래프를 정의하고, 원소가 다섯인 집합에서 k = 2 인 것을 페테르센 그래프라 부른다. 예시 '페테르센 그래프'의 그래프이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.8 Graph Coloring, p. 119"
    checked: original
    note: "채색수를 다루는 자리에서 괄호 안에 'the girth is the size of the smallest cycle in a graph' 라고 뜻을 적는다. 사이클이 없는 그래프의 경우는 이 문장이 따로 말하지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 완전그래프는 [[graph|그래프]]의 것이고, 부분그래프와 유도 부분그래프 $G[S]$는 [[subgraph|부분그래프]]의 것이며, 걸음과 지나는 꼭짓점은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 길이 $k$인 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이다. $\omega(G)$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 것이고, 순열의 수 $P(n, k)$는 [[number-of-injections|단사의 개수]]의 것이다. 변의 확률이 $p$인 무작위 그래프, $G_E$와 $\Omega$는 [[random-graph|변의 확률이 p 인 무작위 그래프]]의 것이고, $\mathbb{E}$는 [[expectation|기댓값]]의 것이다.

**안둘레.** 그래프 $G$에 사이클이 있다고 하자. $G$의 사이클의 길이 전체의 집합은 $3$ 이상인 정수의 집합이고 공집합이 아니므로 최소 원소가 있다. 그것을 $G$의 **안둘레**(girth)라 한다. 사이클이 없는 그래프의 안둘레는 정하지 않는다.

**사이클의 개수.** 사이클은 $w(0) = w(k)$인 걸음 $w : \{0, \dots, k\} \to V$이고, 사이클의 개수는 이런 함수의 개수로 센다. 시작점이나 도는 방향이 다르면 다른 사이클이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이며, $g$는 정수이다.

1. (범위) $G$에 사이클이 있으면 안둘레는 $3$ 이상 $n$ 이하인 정수이다. $G$에 길이가 $g$ 이하인 사이클이 없는 것은 정확히 $G$에 사이클이 없거나 $G$의 안둘레가 $g$보다 클 때이다.
2. (길이가 $3$인 사이클) $G$에 길이가 $3$인 사이클이 있는 것은 정확히 $\omega(G) \ge 3$일 때이다. 따라서 사이클이 있는 그래프의 안둘레가 $3$인 것은 정확히 서로 인접한 세 꼭짓점이 있을 때이다.
3. (부분그래프) $H$가 $G$의 부분그래프이고 $H$에 사이클이 있으면, $G$에도 사이클이 있고 $G$의 안둘레는 $H$의 안둘레 이하이다. 서로 동형인 두 그래프에서는 사이클의 길이 전체의 집합이 같고, 사이클이 있으면 안둘레가 같다.
4. (짧은 사이클 없애기)
   - (i) $D \subseteq V$이고 $D \ne V$라 하자. $G$의 길이가 $g$ 이하인 사이클이 모두 $D$의 꼭짓점을 하나 이상 지나면, $G[V - D]$에는 길이가 $g$ 이하인 사이클이 없다.
   - (ii) $G$의 길이가 $g$ 이하인 사이클이 모두 $N$개이고 $N < n$이면, $|D| \le N$이고 (i)의 가정을 만족하는 $D \subseteq V$가 있다. 이때 $G[V - D]$는 꼭짓점이 $n - N$개 이상이고 길이가 $g$ 이하인 사이클이 없는 그래프이다.
5. (사이클의 개수) $k \ge 3$인 정수 $k$에 대하여 $G$의 길이 $k$인 사이클은 많아야 $P(n, k)$개이고 $P(n, k) \le n^k$이다. $G$가 완전그래프이면 정확히 $P(n, k)$개이다.
6. (무작위 그래프의 짧은 사이클) $n$이 자연수, $g \ge 3$, $0 \le p \le 1$이라 하자. 꼭짓점이 $n$개이고 변의 확률이 $p$인 무작위 그래프에서, $E \in \Omega$에서의 값이 $G_E$의 길이가 $g$ 이하인 사이클의 개수인 확률변수를 $X$라 하면
   $$
   \begin{aligned}
   \mathbb{E}(X) &= \sum_{k=3}^{g} P(n, k)\,p^k \\
   &\le \sum_{k=3}^{g} (np)^k
   \end{aligned}
   $$
   이다. $np \ge 1$이면 $\mathbb{E}(X) \le (g - 2)(np)^g$이다.
:::

:::english
Graphs and complete graphs are as in the entry on graphs, subgraphs and induced subgraphs $G[S]$ as in the entry on subgraphs, walks and the vertices they pass through as in the entry on walks and paths, and cycles of length $k$ as in the entry on cycles in a graph. The number $\omega(G)$ is as in the entry on homogeneous sets, and the number of permutations $P(n, k)$ as in the entry on the number of injections. The random graph with edge probability $p$, $G_E$ and $\Omega$ are as in their entry, and $\mathbb{E}$ is as in the entry on expectation.

**Girth.** Let $G$ be a graph that has a cycle. The set of all lengths of cycles of $G$ is a nonempty set of integers at least $3$, so it has a least element. It is called the **girth** of $G$. The girth of a graph without cycles is not defined.

**The number of cycles.** A cycle is a walk $w : \{0, \dots, k\} \to V$ with $w(0) = w(k)$, and the number of cycles is counted as the number of such functions. Cycles with different starting points or directions are different.

The following hold. Below, $G = (V, E)$ is a graph, $n = |V|$, and $g$ is an integer.

1. (Range) If $G$ has a cycle, its girth is an integer from $3$ to $n$. The graph $G$ has no cycle of length at most $g$ exactly when $G$ has no cycle or the girth of $G$ is greater than $g$.
2. (Cycles of length $3$) The graph $G$ has a cycle of length $3$ exactly when $\omega(G) \ge 3$. Hence the girth of a graph with a cycle is $3$ exactly when there are three pairwise adjacent vertices.
3. (Subgraphs) If $H$ is a subgraph of $G$ and $H$ has a cycle, then $G$ has a cycle and the girth of $G$ is at most the girth of $H$. For two isomorphic graphs the sets of all lengths of cycles are equal, and so are the girths if the graphs have cycles.
4. (Destroying short cycles)
   - (i) Let $D \subseteq V$ and $D \ne V$. If every cycle of $G$ of length at most $g$ passes through at least one vertex of $D$, then $G[V - D]$ has no cycle of length at most $g$.
   - (ii) If $G$ has exactly $N$ cycles of length at most $g$ and $N < n$, there is a set $D \subseteq V$ with $|D| \le N$ satisfying the hypothesis of (i). Then $G[V - D]$ is a graph with at least $n - N$ vertices and no cycle of length at most $g$.
5. (The number of cycles) For every integer $k \ge 3$, $G$ has at most $P(n, k)$ cycles of length $k$, and $P(n, k) \le n^k$. If $G$ is a complete graph, there are exactly $P(n, k)$.
6. (Short cycles of the random graph) Let $n$ be a natural number, $g \ge 3$ and $0 \le p \le 1$. In the random graph on $n$ vertices with edge probability $p$, let $X$ be the random variable whose value at $E \in \Omega$ is the number of cycles of $G_E$ of length at most $g$. Then
   $$
   \begin{aligned}
   \mathbb{E}(X) &= \sum_{k=3}^{g} P(n, k)\,p^k \\
   &\le \sum_{k=3}^{g} (np)^k.
   \end{aligned}
   $$
   If $np \ge 1$, then $\mathbb{E}(X) \le (g - 2)(np)^g$.
:::

## 직관

안둘레는 그래프에서 출발해 온 길을 되밟지 않고 제자리로 돌아오는 가장 짧은 여행의 길이입니다. 안둘레가 크면 어느 꼭짓점의 가까운 둘레만 보아서는 사이클이 있는지 알 수 없습니다. 가까이에서는 나무처럼 보입니다.

사이클이 없는 그래프에는 최솟값을 잡을 길이가 없습니다. 이 사이트는 그런 그래프의 안둘레를 정하지 않습니다. 그래서 "안둘레가 $g$보다 크다"고 하는 대신 "길이가 $g$ 이하인 사이클이 없다"고 말합니다. 뒤의 말은 사이클이 없는 그래프에도 뜻이 있습니다.

삼각형 하나는 이 항목의 셈으로 사이클 여섯 개입니다. 시작점이 셋이고 도는 방향이 둘이기 때문입니다. 겹쳐 세는 대신 셈이 쉬워집니다. 서로 다른 꼭짓점을 $k$개 늘어놓는 일마다 사이클의 후보가 정확히 하나 있고, 무작위 그래프에서 그 후보가 실제로 사이클일 확률은 변 $k$개가 모두 있을 확률 $p^k$입니다. 우리가 쓸 것은 개수의 위쪽 어림이므로 여러 번 세어도 해가 없습니다.

## 증명

:::idea
길이 $k$인 사이클은 처음 $k$개의 꼭짓점을 차례로 적은 단사로 정해진다. (5)와 (6)은 이 단사를 센다. (4)는 유도 부분그래프의 사이클이 본래 그래프의 사이클이라는 것에서 나온다.
:::

:::hint
(4)에서 $G[V - D]$에 짧은 사이클이 있다면 그것은 $G$의 어떤 사이클인가요? 어떤 꼭짓점을 지나나요?
:::

:::hint
(6)에서 단사 $u : \{0, \dots, k - 1\} \to V$마다 $u$를 따라 도는 것이 $G_E$의 사이클일 사건을 생각하고, 그 사건이 요구하는 변의 개수를 세세요.
:::

:::proof
정의에서 쓴 최소 원소가 있다는 것은 [[well-ordering-principle]]의 2이다.

**(1)의 증명.** 사이클의 길이는 $3$ 이상이고, [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 $n$ 이하이다. 사이클이 있을 때, 길이가 $g$ 이하인 사이클이 있는 것은 정확히 길이의 최솟값이 $g$ 이하일 때이다. 사이클이 없으면 길이가 $g$ 이하인 사이클도 없다.

**(2)의 증명.** $w$가 길이 $3$인 사이클이면 $w(0), w(1), w(2)$는 서로 다르고, $w(3) = w(0)$이므로 $\{w(0), w(1)\}$, $\{w(1), w(2)\}$, $\{w(2), w(0)\}$이 모두 변이다. 따라서 $\omega(G) \ge 3$이다. 거꾸로 $\omega(G) \ge 3$이면 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iii)에 의해 서로 인접한 서로 다른 세 꼭짓점 $a, b, c$가 있고, 값이 차례로 $a, b, c, a$인 함수 $\{0, 1, 2, 3\} \to V$는 길이 $3$인 사이클이다. 안둘레는 $3$ 이상이므로 둘째 문장이 나온다.

**(3)의 증명.** $H$의 사이클은 $G$의 사이클이다(그래프의 사이클의 (7)). 따라서 $H$의 사이클의 길이 전체의 집합은 $G$의 것의 부분집합이고, 최솟값은 $G$ 쪽이 작거나 같다. 동형사상은 길이 $k$인 사이클을 길이 $k$인 사이클로 옮기고(같은 (7)) 그 역함수도 동형사상이므로([[graph-isomorphism|그래프의 동형]]의 (3)), 두 그래프의 사이클의 길이 전체의 집합이 같다.

**(4)의 증명.** (i) $w$가 $G[V - D]$의 길이 $k \le g$인 사이클이라고 하자. $G[V - D]$는 $G$의 부분그래프이므로 $w$는 $G$의 길이 $k$인 사이클이고, 가정에 의해 $D$의 꼭짓점을 지난다. 그러나 $w$가 지나는 꼭짓점은 모두 $V - D$에 있으므로 모순이다.

(ii) $\mathcal{W}$를 $G$의 길이가 $g$ 이하인 사이클 전체의 집합이라 하고 $D = \{w(0) : w \in \mathcal{W}\}$로 두자. $D$는 $\mathcal{W}$ 위의 함수의 상이므로 [[image-of-finite-set|유한집합의 상]]의 1에 의해 $|D| \le |\mathcal{W}| = N < n$이고, 따라서 $D \ne V$이다. $w \in \mathcal{W}$는 $w(0) \in D$를 지나므로 (i)의 가정이 성립한다. $|V - D| = n - |D| \ge n - N$이다.

**(5)의 증명.** $w$가 $G$의 길이 $k$인 사이클이면 $w$의 $\{0, \dots, k - 1\}$로의 제한은 단사이고, $w(k) = w(0)$이므로 $w$는 이 제한으로 정해진다. 따라서 $w$를 그 제한으로 보내는 함수는 단사이고, 사이클의 개수는 원소가 $k$개인 집합 $\{0, \dots, k - 1\}$에서 $V$로의 단사의 개수 $P(n, k)$ 이하이다([[number-of-injections|단사의 개수]]의 (7)). 단사는 함수이므로 [[number-of-functions|함수의 개수]]의 (3)에 의해 $P(n, k) \le n^k$이다.

$G$가 $V$ 위의 완전그래프이고 $u : \{0, \dots, k - 1\} \to V$가 단사이면, $0 \le i \le k - 1$에서 값이 $u(i)$이고 $k$에서 값이 $u(0)$인 함수 $w$를 생각한다. $1 \le i \le k - 1$이면 $w(i - 1) \ne w(i)$이고, $k \ge 3$이므로 $w(k - 1) = u(k - 1) \ne u(0) = w(k)$이다. 완전그래프에서는 서로 다른 두 꼭짓점이 인접하므로 $w$는 길이 $k$인 사이클이고 그 제한은 $u$이다. 따라서 위의 단사는 전단사이고 개수는 $P(n, k)$이다.

**(6)의 증명.** $V = \{1, \dots, n\}$이다. $3 \le k \le g$인 정수 $k$와 단사 $u : \{0, \dots, k - 1\} \to V$에 대하여, (5)의 증명처럼 $u$로 정해지는 $V$ 위의 완전그래프의 사이클을 $w_u$라 하고 $w_u$가 지나는 변 전체의 집합을 $F_u$라 하자. 그래프의 사이클의 (1)에 의해 $|F_u| = k$이다. $w_u$가 $G_E$의 사이클인 것은 정확히 $w_u$의 이웃한 두 값이 모두 $G_E$에서 인접할 때, 곧 $F_u \subseteq E$일 때이다. [[random-graph|무작위 그래프]]의 (3)에 의해 그 확률은 $p^k$이다. $G_E$의 길이 $k$인 사이클은 모두 단 하나의 $u$에서 $w_u$ 꼴로 나오므로((5)의 증명), 길이 $k$인 사이클의 개수의 기댓값은 [[expectation-by-indicators|지시확률변수로 구하는 기댓값]]의 (1)에 의해 $P(n, k)\,p^k$이다. $X$는 이 개수들을 $k = 3, \dots, g$에서 더한 것이므로 [[linearity-of-expectation|기댓값의 선형성]]의 (5)의 (ii)에 의해 첫 등식이 성립한다.

$P(n, k) \le n^k$이고 $p^k \ge 0$이므로 $P(n, k)\,p^k \le n^k p^k = (np)^k$이다. $np \ge 1$이면 $3 \le k \le g$일 때 $(np)^k \le (np)^k (np)^{g - k} = (np)^g$이고 항이 $g - 2$개이므로 마지막 어림이 나온다.
:::

## 예시와 반례

:::example[한 바퀴 도는 그래프]
$n \ge 3$이고 꼭짓점 $1, \dots, n$에 변 $\{1, 2\}, \{2, 3\}, \dots, \{n - 1, n\}, \{n, 1\}$이 있는 그래프의 안둘레는 $n$입니다. 값이 차례로 $1, 2, \dots, n, 1$인 걸음이 길이 $n$인 사이클입니다. 더 짧은 것은 없습니다. 모든 꼭짓점의 차수가 $2$이고, 사이클이 지나는 꼭짓점에서는 붙은 변 둘을 모두 지납니다([[cycle-in-a-graph|그래프의 사이클]]의 (2)). 그래서 한 꼭짓점을 지나면 그 이웃을 지나고, 결국 $n$개를 모두 지납니다.
:::

:::example[페테르센 그래프]
$\{1, 2, 3, 4, 5\}$의 원소가 둘인 부분집합 열 개를 꼭짓점으로 하고 서로소인 둘을 변으로 이은 그래프의 안둘레는 $5$입니다. 서로소인 세 집합에는 원소가 여섯 필요하므로 길이 $3$인 사이클이 없습니다. 길이 $4$인 사이클이 있다면 마주 보는 두 꼭짓점 $a \ne c$에 공통인 이웃이 둘 있습니다. $a \cup c$의 원소는 $3$개 이상이어서 남는 원소가 $2$개 이하이므로, $a$와 $c$ 모두와 서로소인 꼭짓점은 많아야 하나입니다. 값이 차례로 $\{1, 2\}$, $\{3, 4\}$, $\{1, 5\}$, $\{2, 3\}$, $\{4, 5\}$, $\{1, 2\}$인 걸음은 길이 $5$인 사이클입니다.
:::

:::example[꼭짓점이 다섯인 무작위 그래프]
$n = 5$, $p = 1/2$, $g = 4$이면 $P(5, 3) = 60$, $P(5, 4) = 120$이므로
$$
\mathbb{E}(X) = \frac{60}{8} + \frac{120}{16} = 15
$$
입니다. 삼각형 하나를 여섯 번, 꼭짓점 넷을 한 바퀴 도는 모양 하나를 여덟 번 세었다는 것을 생각하면, 삼각형은 평균 $7.5/6 = 1.25$개, 꼭짓점 넷을 한 바퀴 도는 모양은 평균 $7.5/8 = 0.9375$개입니다.
:::

:::counterexample[변을 하나 더해 안둘레가 줄어드는 경우]
위의 한 바퀴 도는 그래프에서 $n = 6$이면 안둘레가 $6$입니다. 여기에 변 $\{1, 4\}$를 더하면 $1, 2, 3, 4, 1$이 길이 $4$인 사이클이 되어 안둘레는 $4$입니다. 길이 $3$인 사이클은 없습니다. (3)이 말하는 방향은 큰 그래프의 안둘레가 작거나 같다는 것이고, 거꾸로 부분그래프의 안둘레가 작거나 같다는 말은 이 예에서 성립하지 않습니다.
:::

## 확인 질문

:::check[이분 그래프의 안둘레]
사이클이 있는 이분 그래프의 안둘레에 대해 무엇을 알 수 있나요?

---

짝수이고 $4$ 이상입니다. 이분 그래프에는 길이가 홀수인 사이클이 없으므로([[bipartite-iff-no-odd-cycle|홀수 사이클과 이분 그래프]]의 (2)) 모든 사이클의 길이가 짝수이고, 최솟값도 짝수입니다. 사이클의 길이는 $3$ 이상이므로 $4$ 이상입니다.
:::

:::check[꼭짓점을 지운 집합이 전체가 되는 경우]
(4)의 (ii)에서 가정 $N < n$을 빼면 어디가 막히나요?

---

$|D| \le N$만으로는 $D \ne V$를 알 수 없습니다. 예를 들어 꼭짓점이 셋인 완전그래프에서 $g = 3$이면 $N = 6$이고, 세 꼭짓점이 모두 어떤 사이클의 시작점이므로 증명의 $D$는 $V$ 전체입니다. 그러면 $V - D = \emptyset$이어서 유도 부분그래프를 말할 수 없습니다.
:::

:::check[숲에서의 말]
사이클이 없는 그래프에서 "길이가 $10$ 이하인 사이클이 없다"는 참인가요? "안둘레가 $10$보다 크다"는 어떤가요?

---

앞의 말은 참입니다. 사이클이 하나도 없으므로 길이가 $10$ 이하인 것도 없습니다. 뒤의 말은 이 사이트의 정의로는 뜻이 없습니다. 사이클이 없는 그래프의 안둘레를 정하지 않았기 때문입니다.
:::
