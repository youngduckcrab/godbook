---
title: 둘째 라플라스 고윳값과 연결도
title_en: The Second Laplacian Eigenvalue and Connectivity
aliases: [대수적 연결도, 대수적 연결도와 꼭짓점 연결도, 둘째로 작은 라플라스 고윳값의 어림, algebraic connectivity, Fiedler's inequality]
kind: theorem
field: combinatorics
msc: ["05C50", "05C40"]
level: undergrad
summary: 완전그래프가 아닌 그래프에서 라플라스 사상의 둘째로 작은 고윳값이 꼭짓점 연결도 이하라는 것을 증명한다. 그보다 적은 수의 꼭짓점을 지우면 그래프가 연결로 남는다는 꼴과, 완전그래프에서의 값도 함께 진술한다.
requires: [set-operations, finite-set, number-of-elements-is-unique, disjoint-union-count, real-number-arithmetic, order-properties-of-reals, sum-over-a-finite-set, inner-product-space, norm-in-inner-product-space, graph, subgraph, degree-and-handshake-lemma, components-of-a-graph, weighted-network, vertex-connectivity, edge-connectivity, symmetric-weight-operators, ordered-eigenvalues, laplacian-eigenvalues-of-a-graph]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "11절 More eigenvalues, Exercise 11.2, p.75; Theorem 11.12 의 식 (12)와 그 증명, p.79; Exercise 11.16, p.81; 12절 Spectral bounds 의 Isoperimetric constant, 첫 문단, p.83, Notes, p.87"
    checked: original
    note: "12절의 문단은 둘째로 작은 라플라스 고윳값이 그래프가 얼마나 잘 연결되어 있는지를 알려 주는 수라고 말하고, Notes 는 피들러가 이 고윳값을 'algebraic connectivity' 라 불렀다고 적는다. 꼭짓점 하나를 지우면 k 번째로 작은 라플라스 고윳값이 1 넘게 줄지 않는다는 식 (12)를 절단 집합의 꼭짓점마다 한 번씩 쓰면 이 항목의 (1)의 부등식이 된다. 이 항목은 지운 그래프의 고윳값을 거치지 않고 함수 하나를 이차식에 넣으며, 그 계산에서 등호의 필요조건도 읽는다. Exercise 11.2 는 완전그래프가 아닌 그래프에서 λ_2 가 가장 큰 차수 d 이하라는 것이고, (2)는 d 자리에 최소 차수를 둔 어림을 준다. 예시 '꼭짓점 넷의 사이클'의 고윳값은 Example 8.8(p.50)의 n = 4 인 경우이다. 확인 질문 '꼭짓점이 셋 이상인 나무에서 $\\lambda$는 얼마 이하인가?'의 답은 Exercise 11.16 의 λ_2 ≤ 1 과 같다. 출처는 더 강한 어림에서 이것을 끌어내고 등호인 나무가 별 그래프뿐이라는 것도 보이게 한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프 $G = (V, E)$, 인접과 완전그래프는 [[graph|그래프]], $G[S]$는 [[subgraph|부분그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 꼭짓점 절단 집합과 꼭짓점 연결도 $\kappa(G)$는 [[vertex-connectivity|꼭짓점 연결도]], 변 연결도와 최소 차수는 [[edge-connectivity|변 연결도]]의 것이다. $a^G$와 $\mathrm{L}_a$는 [[symmetric-weight-operators|대칭 무게가 정하는 두 사상]], $\lambda^\uparrow_k$는 [[ordered-eigenvalues|크기순 고윳값]]의 것이다.

$G = (V, E)$는 그래프이고 $|V| \ge 2$라 하자. $\lambda = \lambda^\uparrow_2(\mathrm{L}_{a^G})$로 쓴다. 다음이 성립한다.

1. (꼭짓점 절단 집합) $S$가 $G$의 꼭짓점 절단 집합이면 $\lambda \le |S|$이다. 등호이면 $V - S$의 모든 꼭짓점이 $S$의 모든 꼭짓점과 인접한다.
2. (연결도) $G$가 $V$ 위의 완전그래프가 아니면
   $$
   \begin{aligned}
   \lambda \le \kappa(G) &\le (\text{변 연결도}) \\
   &\le (\text{최소 차수})
   \end{aligned}
   $$
   이다.
3. (완전그래프) $G$가 $V$ 위의 완전그래프이면 $\lambda = |V| = \kappa(G) + 1$이다. 따라서 (2)의 첫 부등식은 완전그래프에서 거짓이고, 모든 $G$에서 $\lambda \le \kappa(G) + 1$이다.
4. (꼭짓점을 지워도 연결) $S \subseteq V$, $S \ne V$이고 $|S| < \lambda$이면 $G[V - S]$는 연결 그래프이다.
:::

:::english
Graphs $G = (V, E)$, adjacency and complete graphs are as in the entry on graphs, $G[S]$ as in the entry on subgraphs, degrees as in the entry on degree and the handshake lemma, and connected graphs as in the entry on connected graphs and components. Vertex cuts and the vertex connectivity $\kappa(G)$ are as in the entry on vertex connectivity, and edge connectivity and minimum degree as in the entry on edge connectivity. The weight $a^G$, the operator $\mathrm{L}_a$ and the ordered eigenvalues $\lambda^\uparrow_k$ are as in the entries on those notions.

Let $G = (V, E)$ be a graph with $|V| \ge 2$ and write $\lambda = \lambda^\uparrow_2(\mathrm{L}_{a^G})$. The following hold.

1. (Vertex cuts) If $S$ is a vertex cut of $G$, then $\lambda \le |S|$. If equality holds, then every vertex of $V - S$ is adjacent to every vertex of $S$.
2. (Connectivity) If $G$ is not the complete graph on $V$, then
   $$
   \begin{aligned}
   \lambda \le \kappa(G) &\le (\text{edge connectivity}) \\
   &\le (\text{minimum degree}) .
   \end{aligned}
   $$
3. (Complete graphs) If $G$ is the complete graph on $V$, then $\lambda = |V| = \kappa(G) + 1$. Hence the first inequality of (2) fails for complete graphs, and $\lambda \le \kappa(G) + 1$ for every $G$.
4. (Still connected after deleting vertices) If $S \subseteq V$, $S \ne V$ and $|S| < \lambda$, then $G[V - S]$ is a connected graph.
:::

## 직관

변 확장 상수는 변을 끊어 그래프를 나눌 때의 값이었습니다. 이번에는 꼭짓점을 지웁니다. 꼭짓점 $S$를 지웠더니 나머지가 두 쪽으로 갈라졌다고 합시다. 한쪽에는 양수를, 다른 쪽에는 음수를, 지운 자리에는 $0$을 적되 합이 $0$이 되게 합니다. 이 함수의 값이 달라지는 변은 지운 꼭짓점에 닿은 변뿐입니다. 갈라진 두 쪽 사이에는 변이 없기 때문입니다.

남은 꼭짓점 하나에서 지운 꼭짓점으로 가는 변은 많아야 $|S|$개입니다. 그래서 이차식은 노름의 제곱의 $|S|$배를 넘지 못하고, 둘째로 작은 고윳값도 $|S|$를 넘지 못합니다. 거꾸로 읽으면, 이 고윳값이 큰 그래프는 꼭짓점을 그만큼 지우기 전에는 갈라지지 않습니다. 이것이 (4)입니다.

완전그래프는 꼭짓점을 아무리 지워도 갈라지지 않으므로 이 논법에 넣을 $S$가 없습니다. 그래서 (2)에서 빠지고, 실제로 부등식이 $1$만큼 어긋납니다.

(2)의 부등식은 한쪽 방향뿐입니다. 연결도가 고윳값을 아래에서 어림해 주지는 않습니다. 긴 사이클은 꼭짓점 하나를 지워서는 갈라지지 않지만 $\lambda$는 $0$에 가깝습니다.

## 증명

:::idea
절단 집합을 지워 갈라진 두 쪽에 서로 다른 부호의 상수를 주고 절단 집합에서 $0$인 함수를 둘째 고윳값의 이차식에 넣는다.
:::

:::hint
$W = V - S$이고 $C$가 $G[W]$의 연결 성분일 때, $C$에서 $|W - C|$, $W - C$에서 $-|C|$인 함수의 이차식에 남는 변이 무엇인지 보십시오.
:::

:::proof
**(1).** $W = V - S$라 하자. $G[W]$는 연결 그래프가 아니므로, 그 연결 성분 $C$를 하나 잡으면 $C \ne \emptyset$이고 $C \ne W$이다([[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)). 같은 항목의 (4)의 (ii)에 의해 $C$의 꼭짓점과 $W - C$의 꼭짓점은 인접하지 않는다. $p = |C|$, $q = |W - C|$라 하고 $f \in \mathbb{R}^V$를
$$
f(x) = \begin{cases} q & (x \in C) \\ -p & (x \in W - C) \\ 0 & (x \in S) \end{cases}
$$
로 정한다. $p, q \ge 1$이므로 $W$의 모든 꼭짓점에서 $f(x) \ne 0$이고, $\langle f, e_V \rangle = pq - qp = 0$이다.

$x \in W$에 대하여 $x$와 인접하는 $S$의 꼭짓점의 개수를 $s_x$라 하자. $s_x \le |S|$이다. 대칭 무게가 정하는 두 사상의 (4)의 (i)에 의해 $\langle \mathrm{L}_{a^G} f, f \rangle$는 변 $\{x, y\}$마다 $(f(x) - f(y))^2$을 더한 것이다. 두 끝이 모두 $S$에 있거나 모두 $C$에 있거나 모두 $W - C$에 있는 변의 항은 $0$이고, $C$와 $W - C$를 잇는 변은 없다. 남는 것은 $W$의 꼭짓점 $x$와 $S$의 꼭짓점 하나를 잇는 변이고 그 항은 $f(x)^2$이다. 따라서
$$
\begin{aligned}
\langle \mathrm{L}_{a^G} f, f \rangle &= \sum_{x \in W} s_x f(x)^2 \\
&\le |S| \sum_{x \in W} f(x)^2 \\
&= |S|\, \lVert f \rVert^2
\end{aligned}
$$
이다. [[laplacian-eigenvalues-of-a-graph|라플라스 고윳값과 연결 성분]]의 (4)의 (i)에 의해 왼쪽은 $\lambda \lVert f \rVert^2$ 이상이고 $\lVert f \rVert^2 > 0$이므로 $\lambda \le |S|$이다.

$\lambda = |S|$이면 위의 부등식이 등호이므로 $\sum_{x \in W} (|S| - s_x) f(x)^2 = 0$이다. 항이 모두 $0$ 이상이고 $f(x)^2 > 0$이므로 모든 $x \in W$에서 $s_x = |S|$이다. 곧 $x$는 $S$의 모든 꼭짓점과 인접한다.

**(2).** $G$가 완전그래프가 아니므로 꼭짓점 연결도의 (3)에 의해 꼭짓점 절단 집합이 있고, 같은 항목의 (2)의 (ii)에 의해 원소의 개수가 $\kappa(G)$인 꼭짓점 절단 집합이 있다. 여기에 (1)을 쓰면 $\lambda \le \kappa(G)$이다. 나머지 두 부등식은 변 연결도의 (4)이다.

**(3).** $\langle f, e_V \rangle = 0$이면 모든 $x$에서 $\mathrm{L}_{a^G} f(x) = \sum_{y \in V} (f(x) - f(y)) = |V|\, f(x)$이다($y = x$인 항은 $0$이다). 라플라스 고윳값과 연결 성분의 (4)의 (i)에 의해 $\lambda$는 이런 단위벡터에서 이차식의 최솟값이므로 $\lambda = |V|$이다. 꼭짓점 연결도의 (3)에 의해 $\kappa(G) = |V| - 1$이다. 마지막 말은 이것과 (2)를 합친 것이다.

**(4).** $G[V - S]$가 연결 그래프가 아니면 $S$는 꼭짓점 절단 집합이고, (1)에 의해 $\lambda \le |S|$이다.
:::

## 예시와 반례

:::example[꼭짓점 넷의 사이클]
꼭짓점 $1, 2, 3, 4$를 둥글게 이은 그래프에서 $e_V$, $(1, 0, -1, 0)$, $(0, 1, 0, -1)$, $(1, -1, 1, -1)$은 서로 직교하고 차례로 고윳값 $0, 2, 2, 4$에 속합니다. 그래서 $\lambda = 2$입니다. 꼭짓점 하나를 지우면 셋이 한 줄로 남아 연결이고, $S = \{1, 3\}$을 지우면 $2$와 $4$가 떨어지므로 $\kappa(G) = 2$입니다. (2)의 첫 부등식이 등호이고, (1)이 말하는 대로 $2$와 $4$는 모두 $1$과 $3$에 인접합니다.
:::

:::example[꼭짓점 열둘의 사이클]
꼭짓점 $1, \dots, 12$를 둥글게 이은 그래프도 $\kappa(G) = 2$입니다. $f(k) = |k - 6| - 3$이라 하면 이웃한 두 값의 차가 늘 $1$이므로 이차식은 $12$이고, 값의 합은 $0$이며 $\lVert f \rVert^2 = 4(1^2 + 2^2) + 2 \cdot 3^2 = 38$입니다. 따라서 $\lambda \le \frac{12}{38} < \frac{1}{3}$이어서 연결도 $2$보다 훨씬 작습니다. (4)는 이 그래프에서 $S = \emptyset$일 때, 곧 $G$가 연결이라는 것만 말해 줍니다.
:::

:::counterexample[등호인 절단 집합과 등호가 아닌 절단 집합]
꼭짓점 $0$에 $1, 2, 3$을 잇고 $\{2, 3\}$도 이은 그래프에서 $S = \{0\}$을 지우면 $1$이 떨어집니다. $(0, 2, -1, -1)$은 고윳값 $1$의 고유함수이고 $\lambda = 1 = |S|$입니다. 여기에 꼭짓점 $4$를 $3$에만 이어 붙이면 $\{0\}$은 여전히 절단 집합이지만 $4$는 $0$과 인접하지 않습니다. (1)의 끝 문장에 의해 이번에는 $\lambda < 1$입니다.
:::

:::counterexample[무게가 1보다 큰 회로망]
점 $1, 2, 3$에서 $c(1, 2) = c(2, 3) = 5$이고 다른 무게가 $0$인 [[weighted-network|회로망]]에서는 $e_V$, $(1, 0, -1)$, $(1, -2, 1)$이 차례로 고윳값 $0, 5, 15$에 속합니다. 점 $2$ 하나를 지우면 $1$과 $3$이 떨어지지만 둘째로 작은 고윳값은 $5$입니다. (1)의 증명에서 $x$와 $S$ 사이의 무게가 $|S|$를 넘지 않는다는 것은 그래프의 변의 무게가 $1$이라는 데서 나왔습니다.
:::

## 확인 질문

:::check[꼭짓점이 셋 이상인 나무에서 $\lambda$는 얼마 이하인가?]
$1$ 이하입니다. 꼭짓점이 셋 이상인 나무는 완전그래프가 아니고, 잎이 있으므로 최소 차수가 $1$입니다. (2)에 의해 $\lambda \le \kappa(G) \le 1$입니다. 꼭짓점이 둘인 나무는 완전그래프이고 $\lambda = 2$입니다.
:::

:::check[$\lambda = 2.5$인 그래프에서 꼭짓점 둘을 지우면 연결 그래프가 아니게 될 수 있는가?]
될 수 없습니다. $2 < 2.5$이므로 (4)에 의해 어느 둘을 지워도 연결 그래프로 남습니다. $\lambda = 2.5$이면 $|V| \ge 3$이라는 것은 $\lambda \le |V|$에서 나옵니다. 셋을 지웠을 때에 대해서는 이 수만으로 말할 수 없습니다.
:::
