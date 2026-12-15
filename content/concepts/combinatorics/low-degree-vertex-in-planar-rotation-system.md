---
title: 평면 회전계를 갖는 그래프의 차수가 작은 꼭짓점
title_en: A Vertex of Small Degree in a Graph with a Planar Rotation System
aliases: [평면 그래프에는 차수 5 이하인 꼭짓점이 있다, 차수가 5 이하인 꼭짓점, every planar graph has a vertex of degree at most 5]
kind: proposition
field: combinatorics
msc: ["05C10"]
level: undergrad
summary: 평면 회전계를 갖는 그래프에는 차수가 5 이하인 꼭짓점이 있고, 꼭짓점이 3개 이상이면 모든 꼭짓점에서 6 − (차수)를 더한 값이 12 이상이다. 이분 그래프이기도 하면 차수가 3 이하인 꼭짓점이 있다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, graph, degree-and-handshake-lemma, bipartite-graph, rotation-system, faces-of-a-rotation-system, planar-rotation-system, edge-bound-for-planar-rotation-systems, k5-and-k33-have-no-planar-rotation-system]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.10 Coloring Planar Graphs, Lemma 5.10.5 와 그 증명, p.127 (cgt.txt:5852–5857)"
    checked: original
    note: "Lemma 5.10.5 는 평면 그래프에 차수가 5 이하인 꼭짓점이 있다고 진술한다. 증명은 연결이 아니면 연결 성분 하나에서 하면 된다고 하고, 모든 꼭짓점의 차수가 5 보다 크다고 하면 2m ≥ 6n 이고 Lemma 5.10.3 에서 6n − 12 ≥ 2m 이므로 어긋난다고 한다. Lemma 5.10.3 은 n ≥ 3 을 가정하는데, 이 증명은 고른 연결 성분의 꼭짓점이 2 개 이하인 경우를 따로 말하지 않는다(그때는 차수가 1 이하이다). 이 항목의 (1)의 증명은 연결 성분으로 줄이지 않고 '평면 회전계를 갖는 그래프의 변의 개수'의 (3)을 써서 |V| ≥ 3 인 경우와 |V| ≤ 2 인 경우로 나눈다."
  - ref: levin-discrete-mathematics
    loc: "2.3 Additional Exercises 의 13번 (source/exercises/gt-planar.ptx:265–271); 2.5 Additional Exercises 의 8번 (source/exercises/gt-coloring.ptx:354–364); 2.8 Chapter Summary 의 Chapter Review 7번 (source/exercises/gt-conc.ptx:307–363); 2.3 Planar Graphs, 소절 Polyhedra 의 정다면체 정리의 증명 Case 1 (source/sec_gt-planar.ptx:825–865)"
    checked: original
    note: "2.3절 연습문제 13번은 모든 평면 그래프에 차수가 5 이하인 꼭짓점이 있음을 증명하라고 하고 풀이는 싣지 않는다. 이 항목의 (1)이 그것이다. 2.5절 연습문제 8번은 육색 정리를 증명하라고 하면서 '모든 평면 그래프에 차수가 5 이하인 꼭짓점이 있다'는 사실은 받아들여도 된다고 적는다. 이 사이트는 그 사실을 이 항목에서 증명한다. Chapter Review 7번은 모든 꼭짓점의 차수가 5 인 그래프가 평면 그래프일 수 있는 가장 작은 꼭짓점의 개수를 묻고, 풀이는 변이 5n/2 개, 면이 (4 + 3n)/2 개라 하고 3f ≤ 2e 에서 n ≥ 12 를 얻어 12 라 답한다(350–357). 정다면체 정리의 증명 Case 1 은 차수 k = 5 일 때 면 20 개의 정이십면체를 얻으며 그 식에서 꼭짓점은 2 + f/2 = 12 개, 변은 3f/2 = 30 개이다(831–865). 확인 질문 '꼭짓점이 $12$개이고 모든 꼭짓점의 차수가 $5$인 그래프가 평면 회전계를 가지면 변은 몇 개인가?'와 같은 수와 같은 등호의 경우이다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 끼어드는 경로 보조정리 (1)의 증명 통독, Levin·Guichard 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이고, 평면 회전계를 갖는 그래프는 [[planar-rotation-system|평면 회전계]]의 것이다. 유한집합 위의 합 $\sum_{v \in V}$는 [[sum-over-a-finite-set|유한집합 위의 합]]의 것이다. 아래에서 $G = (V, E)$는 평면 회전계를 갖는 그래프이다.

다음이 성립한다.

1. (차수가 $5$ 이하인 꼭짓점) $\deg_G(v) \le 5$인 $v \in V$가 있다.
2. (차수의 모자람의 합) $|V| \ge 3$이면
   $$
   \begin{aligned}
   \sum_{v \in V} \bigl(6 - \deg_G(v)\bigr) &= 6|V| - 2|E| \\
   &\ge 12
   \end{aligned}
   $$
   이다.
3. (이분 그래프) $G$가 이분 그래프이기도 하면 $\deg_G(v) \le 3$인 $v \in V$가 있다. 또 $|V| \ge 3$이면
   $$
   \begin{aligned}
   \sum_{v \in V} \bigl(4 - \deg_G(v)\bigr) &= 4|V| - 2|E| \\
   &\ge 8
   \end{aligned}
   $$
   이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7), (L1)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓰고, [[real-number-arithmetic]]의 (K7)과 [[order-properties-of-reals|부등식의 기본 성질]]의 (10)에 의해 원소의 개수와 차수를 합의 항으로 쓰고 합의 부등식을 정수의 부등식으로 읽는다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs, the degree $\deg_G(v)$ is as in the entry on degrees, bipartite graphs are as in the entry on bipartite graphs, and graphs with a planar rotation system are as in the entry on planar rotation systems. Sums $\sum_{v \in V}$ over a finite set are as before. Below, $G = (V, E)$ is a graph with a planar rotation system.

The following hold.

1. (A vertex of degree at most $5$) There is $v \in V$ with $\deg_G(v) \le 5$.
2. (Sum of the deficits) If $|V| \ge 3$, then
   $$
   \begin{aligned}
   \sum_{v \in V} \bigl(6 - \deg_G(v)\bigr) &= 6|V| - 2|E| \\
   &\ge 12.
   \end{aligned}
   $$
3. (Bipartite graphs) If moreover $G$ is bipartite, then there is $v \in V$ with $\deg_G(v) \le 3$. Moreover, if $|V| \ge 3$, then
   $$
   \begin{aligned}
   \sum_{v \in V} \bigl(4 - \deg_G(v)\bigr) &= 4|V| - 2|E| \\
   &\ge 8.
   \end{aligned}
   $$

The proof uses, for the arithmetic and order of integers, (Z1) and the arithmetic laws, (Z5)–(Z7) and (L1) accepted in the well-ordering principle entry, and the fact that sums and differences of integers are integers, and reads numbers of elements and degrees as terms of sums and inequalities of sums as inequalities of integers.
:::

## 직관

차수를 모두 더하면 변의 개수의 $2$배이고, 꼭짓점이 $3$개 이상인 평면 회전계를 갖는 그래프에서는 변의 개수가 $3|V| - 6$ 이하이므로 차수의 평균은 $6 - \tfrac{12}{|V|}$ 이하, 곧 $6$보다 작습니다. 평균이 $6$보다 작으면 차수가 $5$ 이하인 꼭짓점이 적어도 하나 있습니다. (2)는 이것을 더 자세히 적은 것으로, 꼭짓점마다 $6$에 모자라는 양을 더하면 적어도 $12$라는 것입니다.

이 꼭짓점이 이 단원 뒤의 육색 정리와 오색 정리에서 귀납의 발판이 됩니다. 그 꼭짓점을 지운 그래프를 먼저 칠하고, 이웃이 다섯 이하이므로 남는 색으로 그 꼭짓점을 칠합니다.

## 증명

:::idea
악수 보조정리 $\sum \deg = 2|E|$에 변의 개수의 상한 $|E| \le 3|V| - 6$을 넣는다. 꼭짓점이 둘 이하이면 차수가 $1$ 이하이다.
:::

:::hint
모든 꼭짓점의 차수가 $6$ 이상이라면 $\sum_{v \in V} \deg_G(v)$는 적어도 얼마인가요?
:::

:::proof
**(2)** [[sum-over-a-finite-set|유한집합 위의 합]]의 (4)의 (i), (iv)와 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (2)에 의해
$$
\begin{aligned}
&\sum_{v \in V} \bigl(6 - \deg_G(v)\bigr) \\
&\quad = 6|V| - \sum_{v \in V} \deg_G(v) \\
&\quad = 6|V| - 2|E|
\end{aligned}
$$
이다. $|V| \ge 3$이므로 [[edge-bound-for-planar-rotation-systems|평면 회전계를 갖는 그래프의 변의 개수]]의 (3)에 의해 $|E| \le 3|V| - 6$이고, 따라서 $6|V| - 2|E| \ge 6|V| - (6|V| - 12) = 12$이다.

**(1)** $|V| \le 2$이면 아무 $v \in V$나 잡으면 차수와 악수 보조정리의 (1)에 의해 $\deg_G(v) \le |V| - 1 \le 1 \le 5$이다. $|V| \ge 3$이라 하자. 모든 $v \in V$에서 $\deg_G(v) \ge 6$이라면 모든 $v$에서 $6 - \deg_G(v) \le 0$이므로 유한집합 위의 합의 (4)의 (ii), (iv)에 의해 $\sum_{v \in V} (6 - \deg_G(v)) \le 0$이고, 이것은 (2)와 어긋난다. 따라서 $\deg_G(v) \le 5$인 $v$가 있다.

**(3)** 위와 같이 $\sum_{v \in V} (4 - \deg_G(v)) = 4|V| - 2|E|$이다. $|V| \ge 3$이면 평면 회전계를 갖는 그래프의 변의 개수의 (3)에 의해 $|E| \le 2|V| - 4$이므로 $4|V| - 2|E| \ge 8$이다. $|V| \le 2$이면 아무 꼭짓점의 차수도 $1$ 이하이다. $|V| \ge 3$이고 모든 꼭짓점의 차수가 $4$ 이상이라면 합이 $0$ 이하가 되어 $8$ 이상이라는 것과 어긋난다. 따라서 $\deg_G(v) \le 3$인 $v$가 있다.
:::

## 예시와 반례

:::example[$K_4$와 꼭짓점 $0$을 사이클에 이은 그래프]
$K_4$는 평면 회전계를 갖고([[k5-and-k33-have-no-planar-rotation-system|K₅와 K₃,₃은 평면 회전계를 갖지 않는다]]의 (2)) 모든 차수가 $3$이므로 $\sum (6 - 3) = 12$로 (2)가 등호입니다.

꼭짓점 $0$을 사이클 $1, 2, 3, 4, 5, 1$의 다섯 꼭짓점과 모두 이은 그래프(꼭짓점 $6$개, 변 $10$개)를 생각합니다. 다트 위에서 $\rho$를, 꼭짓점 $0$에서는
$$
\begin{aligned}
&(0, 1) \to (0, 2) \to (0, 3) \\
&\quad \to (0, 4) \to (0, 5) \to (0, 1)
\end{aligned}
$$
로 돌리고, $i = 1, \dots, 5$마다 사이클의 다음 꼭짓점을 $i^+$, 앞 꼭짓점을 $i^-$로 써서 $(i, i^+) \to (i, 0) \to (i, i^-) \to (i, i^+)$로 돌리면 면은 삼각형 다섯 $\{(0, i), (i, i^-), (i^-, 0)\}$과 길이 $5$인 면 $\{(1, 2), (2, 3), (3, 4), (4, 5), (5, 1)\}$의 여섯이고, $6 - 10 + 6 = 2$이므로 평면 회전계입니다. 차수는 꼭짓점 $0$이 $5$, 나머지가 $3$이고 $\sum (6 - \deg) = 1 + 5 \cdot 3 = 16 = 6 \cdot 6 - 2 \cdot 10$입니다.
:::

:::counterexample[$K_6$]
$K_6$은 모든 꼭짓점의 차수가 $5$이므로 차수가 $5$ 이하인 꼭짓점이 있지만, [[k5-and-k33-have-no-planar-rotation-system|K₅와 K₃,₃은 평면 회전계를 갖지 않는다]]의 (2)에 의해 평면 회전계를 갖지 않습니다. (1)의 역은 성립하지 않습니다. (2)로 보면 $\sum (6 - 5) = 6 < 12$여서, $K_6$이 평면 회전계를 갖지 않는다는 것은 (2)로도 알 수 있습니다.
:::

## 확인 질문

:::check[모든 꼭짓점의 차수가 $4$ 이상인 이분 그래프는 평면 회전계를 가질 수 있는가?]
가질 수 없습니다. 평면 회전계를 가지면 (3)에 의해 차수가 $3$ 이하인 꼭짓점이 있어야 합니다. 예를 들어 $K_{4,4}$는 모든 차수가 $4$이므로 평면 회전계를 갖지 않습니다.
:::

:::check[꼭짓점이 $12$개이고 모든 꼭짓점의 차수가 $5$인 그래프가 평면 회전계를 가지면 변은 몇 개인가?]
악수 보조정리에 의해 $2|E| = 12 \cdot 5 = 60$이므로 변은 $30$개이고, $\sum (6 - 5) = 12$로 (2)의 부등식이 등호입니다. 그런 그래프가 실제로 있는지는 이 항목이 말하지 않습니다.
:::
