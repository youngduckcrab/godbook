---
title: 변 연결도
title_en: Edge Connectivity
aliases: [변 연결도, k-변-연결, 변 절단 집합, 최소 차수, 꼭짓점 연결도와 변 연결도, edge connectivity, k-edge-connected, edge cut, minimum degree]
kind: theorem
field: combinatorics
msc: ["05C40"]
level: undergrad
summary: 지우면 그래프가 연결 그래프가 아니게 되는 변의 집합을 변 절단 집합이라 하고, 꼭짓점이 k + 1 개 이상이며 변을 k − 1 개 이하로 지워서는 연결이 끊기지 않는 그래프를 k-변-연결이라 한다. k-변-연결인 가장 큰 k 가 변 연결도이고, 꼭짓점이 둘 이상이면 변 절단 집합의 원소의 개수의 최솟값과 같다. 꼭짓점 연결도는 변 연결도 이하이고, 변 연결도는 꼭짓점의 차수의 최솟값인 최소 차수 이하이다.
requires: [set, subset, set-operations, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, image-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, vertex-connectivity]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.7 Connectivity, Definition 5.7.2 와 그다음 문단, p.110–111 (cgt.txt:5121–5136); Theorem 5.7.3 과 그 증명, p.111 (cgt.txt:5138–5155); Exercises 5.7 의 4번, 6번과 8번, p.117 (cgt.txt:5386–5389, 5392, 5396–5398); 5.5 Trees, Theorem 5.5.8 뒤 문단, p.106 (cgt.txt:4941–4944); Exercises 5.5 의 2번, p.107 (cgt.txt:4990)"
    checked: original
    note: "Definition 5.7.2 는 연결 그래프에서 지우면 연결이 끊기는 변의 집합을 cut 이라 하고, 크기 k 인 cut 이 있고 더 작은 것이 없으면 edge connectivity 가 k 라 하며, 꼭짓점이 하나인 그래프의 edge connectivity 는 정하지 않는다. edge connectivity 가 k 이상인 그래프를 k-edge-connected 라 하고, edge connectivity 를 λ(G) 로 쓴다. 이 사이트는 변 연결도를 'k-변-연결인 가장 큰 k' 로 정하고(꼭짓점이 하나이면 0), 꼭짓점이 둘 이상이면 출처의 값과 같다는 것이 (2)이다. 기호는 두지 않는다. 다음 문단은 꼭짓점 하나에 붙은 변을 모두 지우면 연결이 끊기므로 λ(G) ≤ δ(G) 라 적으며 δ(G) 를 꼭짓점의 차수의 최솟값으로 지나가며 정의하고, 이어서 δ(G) ≤ n − 1 이라 적는다. (3)과 같은 내용이다. Theorem 5.7.3 은 κ(G) ≤ λ(G) 이고 (4)와 같은 진술이다. 그 증명은 λ 에 대한 귀납법으로, 변 e_k 를 지운 그래프 G₁ 에 대하여 λ(G₁) = k − 1 이라고 증명 없이 적는다. G₁ 에서는 e₁, …, e_{k−1} 이 연결을 끊으므로 λ(G₁) ≤ k − 1 이지만, 같음은 따로 보여야 하고 귀납 가정을 쓰는 데에도 필요하다. 이 항목의 (4)의 증명은 귀납법 없이, 변 절단 집합의 각 변에서 꼭짓점 하나를 식으로 정해 모은 집합이 두 꼭짓점을 가른다는 것으로 한다. 예시 '세 수가 모두 다른 그래프'는 Exercises 5.7 의 6번이 찾으라는 κ(G) < λ(G) < δ(G) 인 그래프의 하나이다. 8번은 K_{m,n} 의 λ 를 묻는다. 증명의 첫 부분은 특수한 경우로 λ = n − 1 이면 δ = n − 1 이어서 G 가 K_n 이고 κ = n − 1 이라고 적는다. (3)의 부등식과 꼭짓점 연결도의 (3)을 함께 쓴 것이고, 이 항목의 (5)는 그 거꾸로인 완전그래프에서 세 수가 모두 |V| − 1 이라는 것이다. Exercises 5.7 의 4번은 m-정칙인 단순 그래프가 연결이 되게 하는 가장 작은 m 을 묻는다. 반례 '최소 차수가 커도 변 연결도가 0일 수 있다'의 두 삼각형처럼 모든 차수가 같아도 연결이 아닐 수 있다는 것이 그 문제의 바탕이다. 5.5절의 Theorem 5.5.8 뒤 문단은 지우면 연결이 끊기는 변을 bridge 라 하고, Exercises 5.5 의 2번은 나무의 모든 변이 bridge 임을 보이라는 문제이다. 확인 질문 '꼭짓점이 둘 이상인 나무의 변 연결도는 얼마인가?'가 쓰는 사실과 같다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 국소 멩거 경우 (B) 통독, Guichard Case 2 와 Grinberg 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변, 인접, 이웃 집합 $\Gamma_G(v)$, 완전그래프는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, $G[S]$와 $G - F$는 [[subgraph|부분그래프]]의 것이다. 걸음과 경로는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, "이어져 있다", $[v]_G$, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, $k$-연결, 꼭짓점 절단 집합, $\kappa(G)$는 [[vertex-connectivity|꼭짓점 연결도]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

**변 절단 집합.** $E$의 부분집합 $F$가 $G$의 **변 절단 집합**(edge cut)인 것은 정확히 $G - F$가 연결 그래프가 아닐 때이다.

**$k$-변-연결.** $k \ge 0$이 정수라 하자. $G$가 **$k$-변-연결**($k$-edge-connected)인 것은 정확히 $|V| \ge k + 1$이고, 원소의 개수가 $k - 1$ 이하인 $E$의 모든 부분집합 $F$에서 $G - F$가 연결 그래프일 때이다.

**변 연결도.** $G$가 $k$-변-연결인 $0$ 이상인 정수 $k$ 가운데 가장 큰 것을 $G$의 **변 연결도**(edge connectivity)라 한다. 그런 $k$ 가운데 가장 큰 것이 있다는 것은 아래 (1)의 (i)이다. 변 연결도에는 기호를 두지 않는다.

**최소 차수.** $V$의 꼭짓점의 차수 전체의 집합 $\{\deg_G(v) : v \in V\}$는 공집합이 아니고 원소가 모두 $0$ 이상인 정수의 집합이므로 최소 원소를 갖는다([[well-ordering-principle|정렬 원리]]의 3). 이 최소 원소를 $G$의 **최소 차수**(minimum degree)라 한다. 최소 차수에도 기호를 두지 않는다.

다음이 성립한다.

1. (기본 성질)
   - (i) 모든 그래프는 $0$-변-연결이다. $0 \le j \le k$인 정수 $j$, $k$에 대하여 $G$가 $k$-변-연결이면 $j$-변-연결이다. $G$가 $k$-변-연결이면 $k \le |V| - 1$이다. 따라서 변 연결도가 있고, 그것을 $\ell$이라 하면 $0 \le \ell \le |V| - 1$이며, $0$ 이상인 정수 $k$에 대하여 $G$가 $k$-변-연결인 것은 정확히 $k \le \ell$일 때이다.
   - (ii) $G$가 $1$-변-연결인 것은 정확히 $|V| \ge 2$이고 $G$가 연결 그래프일 때, 곧 $G$가 $1$-연결일 때이다. 따라서 변 연결도가 $0$인 것은 정확히 $\kappa(G) = 0$일 때이다.
2. (변 절단 집합과 변 연결도) $|V| \ge 2$라 하자. 그러면 $E$ 자신이 변 절단 집합이다. 원소의 개수가 가장 작은 변 절단 집합이 있고, 변 연결도는 그 원소의 개수와 같다. $k \ge 1$인 정수 $k$에 대하여 $G$가 $k$-변-연결인 것은 정확히 $G$의 모든 변 절단 집합이 원소를 $k$개 이상 가질 때이다.
3. (최소 차수) $|V| \ge 2$이고 $v \in V$이면 $v$에 붙은 변 전체의 집합 $\{e \in E : v \in e\}$는 원소를 $\deg_G(v)$개 갖는 변 절단 집합이다. 변 연결도는 최소 차수 이하이고, 최소 차수는 $|V| - 1$ 이하이다. ($|V| = 1$이면 변 연결도와 최소 차수가 둘 다 $0$이다.)
4. (꼭짓점 연결도는 변 연결도 이하이다) $k \ge 0$인 정수 $k$에 대하여 $G$가 $k$-연결이면 $G$는 $k$-변-연결이다. 따라서 $\kappa(G)$는 변 연결도 이하이다. 곧
   $$
   \begin{aligned}
   \kappa(G) &\le (\text{변 연결도}) \\
   &\le (\text{최소 차수})
   \end{aligned}
   $$
   이다.
5. (완전그래프) $G$가 $V$ 위의 완전그래프이면 $\kappa(G)$, 변 연결도, 최소 차수가 모두 $|V| - 1$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)과 그 항목의 3, 4를, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices, edges, adjacency, the neighbourhood $\Gamma_G(v)$ and complete graphs are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; $G[S]$ and $G - F$ are as in the entry on subgraphs. Walks and paths are as in the entry on walks and paths in a graph; "joined", $[v]_G$ and connected graphs are as in the entry on connected graphs and components; $k$-connected, vertex cuts and $\kappa(G)$ are as in the entry on vertex connectivity. Below, $G = (V, E)$ is a graph.

**Edge cut.** A subset $F$ of $E$ is an **edge cut** of $G$ exactly when $G - F$ is not connected.

**$k$-edge-connected.** Let $k \ge 0$ be an integer. $G$ is **$k$-edge-connected** exactly when $|V| \ge k + 1$ and $G - F$ is connected for every subset $F$ of $E$ with at most $k - 1$ elements.

**Edge connectivity.** The largest integer $k \ge 0$ for which $G$ is $k$-edge-connected is called the **edge connectivity** of $G$. That a largest such $k$ exists is (1)(i) below. We introduce no symbol for the edge connectivity.

**Minimum degree.** The set $\{\deg_G(v) : v \in V\}$ of degrees of the vertices is a nonempty set of integers $\ge 0$, so it has a least element (statement 3 of the well-ordering principle). This least element is called the **minimum degree** of $G$. We introduce no symbol for it either.

The following hold.

1. (Basic properties)
   - (i) Every graph is $0$-edge-connected. For integers $0 \le j \le k$, if $G$ is $k$-edge-connected then it is $j$-edge-connected. If $G$ is $k$-edge-connected then $k \le |V| - 1$. Hence the edge connectivity exists; calling it $\ell$, we have $0 \le \ell \le |V| - 1$, and for an integer $k \ge 0$, $G$ is $k$-edge-connected exactly when $k \le \ell$.
   - (ii) $G$ is $1$-edge-connected exactly when $|V| \ge 2$ and $G$ is connected, that is, exactly when $G$ is $1$-connected. Hence the edge connectivity is $0$ exactly when $\kappa(G) = 0$.
2. (Edge cuts and edge connectivity) Suppose $|V| \ge 2$. Then $E$ itself is an edge cut. There is an edge cut with the fewest elements, and the edge connectivity equals its number of elements. For an integer $k \ge 1$, $G$ is $k$-edge-connected exactly when every edge cut of $G$ has at least $k$ elements.
3. (Minimum degree) If $|V| \ge 2$ and $v \in V$, the set $\{e \in E : v \in e\}$ of edges incident to $v$ is an edge cut with $\deg_G(v)$ elements. The edge connectivity is at most the minimum degree, and the minimum degree is at most $|V| - 1$. (If $|V| = 1$, the edge connectivity and the minimum degree are both $0$.)
4. (Vertex connectivity is at most edge connectivity) For an integer $k \ge 0$, if $G$ is $k$-connected then $G$ is $k$-edge-connected. Hence $\kappa(G)$ is at most the edge connectivity; that is,
   $$
   \begin{aligned}
   \kappa(G) &\le (\text{edge connectivity}) \\
   &\le (\text{minimum degree}).
   \end{aligned}
   $$
5. (Complete graphs) If $G$ is the complete graph on $V$, then $\kappa(G)$, the edge connectivity and the minimum degree are all $|V| - 1$.

In the proofs we use, for integer arithmetic and order, (Z1) of the entry on prime numbers, the accepted laws of arithmetic, (Z5)–(Z7), (L1)–(L3) and statements 3 and 4 of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

꼭짓점 대신 변을 지워서 끊어 보는 것이 변 연결도입니다. 꼭짓점이 둘 이상이면, 꼭짓점 $v$에 붙은 변을 모두 지울 때 $v$가 홀로 떨어지므로 차수가 가장 작은 꼭짓점의 변만 지워도 끊어집니다. 그래서 변 연결도는 최소 차수를 넘지 못합니다((3)). 꼭짓점이 하나이면 둘 다 $0$입니다.

꼭짓점을 지우면 그 꼭짓점에 붙은 변도 함께 없어집니다. 그렇다면 꼭짓점으로 끊는 데 필요한 개수가 변으로 끊는 데 필요한 개수보다 크지 않을 것 같고, 실제로 그렇습니다((4)). 다만 "변 절단 집합의 변마다 한 끝을 지운다"는 생각을 그대로 쓰면 지운 꼭짓점 집합이 그래프의 거의 전부가 되어 끊는다는 말이 뜻을 잃을 수 있습니다. 그래서 증명은 끊어진 두 쪽 사이에 인접하지 않는 두 꼭짓점이 있는 경우와, 두 쪽 사이의 꼭짓점 쌍이 모두 인접해 절단 집합이 이미 큰 경우로 나눕니다.

세 수는 모두 다를 수 있습니다(예시 '세 수가 모두 다른 그래프'). 연결 그래프가 아니면 최소 차수가 커도 변 연결도와 꼭짓점 연결도는 $0$입니다(반례 '최소 차수가 커도 변 연결도가 0일 수 있다').

## 증명

:::idea
(1)과 (2)는 [[vertex-connectivity|꼭짓점 연결도]]의 (1), (2)와 같은 논법이다. (3)은 꼭짓점 하나에 붙은 변을 지우면 그 꼭짓점의 이웃이 없어진다는 것이다. (4)에서는 $G - F$가 끊어졌다고 하고 연결 성분 하나 $X$와 나머지 $Y$를 둔다. $X$와 $Y$ 사이의 꼭짓점 쌍이 모두 인접하면 $F$의 원소가 $|V| - 1$개 이상이다. 인접하지 않는 $x \in X$, $y \in Y$가 있으면, $F$의 변 가운데 $X$와 $Y$를 잇는 것마다 "$x$를 품으면 $Y$ 쪽 끝, 아니면 $X$ 쪽 끝"을 모은 집합 $S$가 $x$와 $y$를 가른다. 꼭짓점을 고르지 않고 식으로 정한다.
:::

:::proof
이 증명에서 "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "성분의 (n)"은 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (n)을, "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "연결도의 (n)"은 [[vertex-connectivity|꼭짓점 연결도]]의 (n)을 뜻한다. $E$와 그 부분집합은 [[graph|그래프]]의 (2)의 (iv)와 [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 유한집합이다. $F \subseteq E$이면 부분그래프의 (2)의 (i)에 의해 $G - F = (V, E - F)$는 그래프이다.

**(1)의 증명.** (i): 연결도의 (1)의 (i)의 증명에서 "$V$의 부분집합 $S$"와 "$G[V - S]$"를 "$E$의 부분집합 $F$"와 "$G - F$"로 바꾸면 그대로 증명된다. $G$가 $k$-변-연결인 $0$ 이상인 정수 $k$ 전체의 집합은 $0$을 품고 $|V| - 1$ 이하인 정수의 집합이므로 [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소 $\ell$이 있다.

(ii): 원소의 개수가 $0$ 이하인 $E$의 부분집합은 $\emptyset$뿐이고([[finite-set|유한집합]]의 (F2)와 (L2)) $G - \emptyset = G$이다. 따라서 $G$가 $1$-변-연결인 것은 정확히 $|V| \ge 2$이고 $G$가 연결 그래프일 때이고, 연결도의 (1)의 (ii)에 의해 이것은 $G$가 $1$-연결일 때이다. (i)과 연결도의 (1)의 (i)에 의해 변 연결도가 $1$ 이상인 것과 $\kappa(G)$가 $1$ 이상인 것은 둘 다 이 조건과 같으므로, 변 연결도가 $0$인 것은 정확히 $\kappa(G) = 0$일 때이다.

**(3)의 증명.** $|V| \ge 2$이고 $v \in V$이며 $F_v = \{e \in E : v \in e\}$라 하자. [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 차수의 정의에 의해 $|F_v| = \deg_G(v)$이다. $G - F_v$에서 $v$에 붙은 변은 없으므로 $\Gamma_{G - F_v}(v) = \emptyset$이다. 성분의 (4)의 (i)을 $G - F_v$와 $S = \{v\}$에 쓰면 $[v]_{G - F_v} \subseteq \{v\}$이다. $|V| \ge 2$이므로 $V \ne \{v\}$이고, $[v]_{G - F_v} \ne V$이므로 성분의 (5)에 의해 $G - F_v$는 연결 그래프가 아니다. 따라서 $F_v$는 변 절단 집합이다.

**(2)의 증명.** $|V| \ge 2$라 하자. $G - E = (V, \emptyset)$은 꼭짓점이 둘 이상인 변이 없는 그래프이므로 성분의 (5)에 의해 연결 그래프가 아니고, $E$는 변 절단 집합이다. 변 절단 집합의 원소의 개수 전체의 집합은 공집합이 아니고 원소가 $0$ 이상이므로 정렬 원리의 3에 의해 최소 원소 $m$이 있다. 최소 차수가 $\deg_G(v)$인 $v$를 잡으면 (3)에 의해 $F_v$는 변 절단 집합이므로 $m \le \deg_G(v)$이고, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(v) \le |V| - 1$이다. 따라서 $|V| \ge m + 1$이다. 원소가 $m - 1$개 이하인 $F$는 변 절단 집합이 아니므로 $G$는 $m$-변-연결이고, 원소가 $m$개인 변 절단 집합이 있으므로 $(m + 1)$-변-연결이 아니다. (1)의 (i)에 의해 변 연결도는 $m$이다.

마지막 문장: $k \ge 1$이라 하자. $G$가 $k$-변-연결이면 정의에 의해 원소가 $k - 1$개 이하인 변 절단 집합은 없다. 거꾸로 모든 변 절단 집합이 원소를 $k$개 이상 가지면 $m \ge k$이고, 변 연결도가 $m$이므로 (1)의 (i)에 의해 $G$는 $k$-변-연결이다.

(3)의 나머지: $|V| \ge 2$이면 최소 차수가 $\deg_G(v)$인 $v$에 대하여 (2)의 증명에서 본 것처럼 변 연결도 $m$은 $\deg_G(v)$ 이하이고, 최소 차수는 $|V| - 1$ 이하이다. $|V| = 1$이면 (1)의 (i)에 의해 변 연결도는 $0 \le \ell \le 0$이므로 $0$이고, [[graph|그래프]]의 (3)에 의해 변이 없으므로 그 꼭짓점의 차수, 곧 최소 차수도 $0$이다.

**(4)의 증명.** $k = 0$이면 (1)의 (i)에 의해 성립한다. $k \ge 1$이고 $G$가 $k$-연결이라 하자. $|V| \ge k + 1$이다. $F \subseteq E$이고 $|F| \le k - 1$이며 $G - F$가 연결 그래프가 아니라고 하고 어긋남을 이끌어 내자. $H = G - F$라 하자. $V$의 원소 $a$를 하나 잡고 $X = [a]_H$, $Y = V - X$라 하자. $H$가 연결 그래프가 아니므로 성분의 (5)에 의해 $X \ne V$이고, $Y$는 공집합이 아니다. $X$는 $a$를 품으므로 공집합이 아니다.

*$X$와 $Y$를 잇는 변은 $F$에 있다.* $x \in X$, $y \in Y$이고 $\{x, y\} \in E$라 하자. $\{x, y\} \notin F$라면 $\{x, y\} \in E - F$이므로 $y \in \Gamma_H(x)$이고, 성분의 (3)의 (i)과 (2)에 의해 $y \in [x]_H = [a]_H = X$가 되어 $y \in Y$에 어긋난다. 따라서 $\{x, y\} \in F$이다.

*$X$의 모든 꼭짓점과 $Y$의 모든 꼭짓점이 인접하는 경우.* $Y$의 원소 $b$를 하나 잡자. $V - \{a\}$의 원소 $z$에 대하여, $z \in Y$이면 $\{a, z\}$를, $z \in X$이면 $\{z, b\}$를 대응시키는 함수 $g : V - \{a\} \to F$를 생각하자. 가정에 의해 이 집합들은 $X$와 $Y$를 잇는 $E$의 원소이므로 위에서 본 것처럼 $F$에 속한다. $g$는 단사이다. $z, z' \in Y$이고 $\{a, z\} = \{a, z'\}$이면 [[graph|그래프]]의 (1)의 (iii)에 의해 $z = z'$이고, $z, z' \in X - \{a\}$일 때도 같다. $z \in Y$, $z' \in X - \{a\}$이고 $\{a, z\} = \{z', b\}$라면 $a \in \{z', b\}$인데 $a \ne z'$이고 $a \in X$, $b \in Y$이므로 $a \ne b$이어서 어긋난다. [[number-of-elements-is-unique]]의 3과 [[disjoint-union-count]]의 2에 의해 $|V| - 1 = |V - \{a\}| \le |F| \le k - 1$이므로 $|V| \le k$가 되어 $|V| \ge k + 1$에 어긋난다.

*인접하지 않는 $x \in X$, $y \in Y$가 있는 경우.* $X$와 $Y$를 잇는 $F$의 변 전체의 집합을
$$
\begin{aligned}
F_c = \{f \in F :{} & f \cap X \ne \emptyset, \\
& f \cap Y \ne \emptyset\}
\end{aligned}
$$
이라 하자. $f \in F_c$이면 $f$는 원소를 $2$개 갖고 $X \cap Y = \emptyset$이므로 $f \cap X$와 $f \cap Y$는 각각 원소를 $1$개 갖는다. $f \in F_c$에 대하여 $x \in f$이면 $f \cap Y$의 원소를, $x \notin f$이면 $f \cap X$의 원소를 대응시키는 함수를 $\varphi : F_c \to V$라 하고 $S = \varphi(F_c)$라 하자. [[image-of-finite-set|유한집합의 상]]의 1에 의해 $|S| \le |F_c| \le |F| \le k - 1$이다.

$x \notin S$이다. $\varphi(f) = x$라면, $x \in f$일 때 $\varphi(f) \in Y$인데 $x \in X$이고, $x \notin f$일 때 $\varphi(f) \in f$인데 $x \notin f$이므로 어긋난다. $y \notin S$이다. $\varphi(f) = y$라면 $y \in Y$이므로 $x \in f$인 경우이고, $f = \{x, y\}$가 되어 $x$와 $y$가 인접하지 않는다는 것에 어긋난다.

$|S| \le k - 1$이고 $G$가 $k$-연결이므로 $G[V - S]$는 연결 그래프이고, $x, y \in V - S$이므로 걸음의 (3)에 의해 $G[V - S]$에 $x$에서 $y$로 가는 경로 $p$가 있다. 그 길이를 $l$이라 하자. $p(i) \in Y$인 $\{0, \dots, l\}$의 원소 $i$ 전체의 집합은 $l$을 품으므로 정렬 원리의 3에 의해 최소 원소 $j$가 있고, $p(0) = x \in X$이므로 $j \ge 1$이며 $p(j - 1) \in X$이다. 변 $f = \{p(j - 1), p(j)\}$는 $G[V - S]$의 변이므로 $E$의 원소이고 $f \subseteq V - S$이다. $f$는 $X$와 $Y$를 잇으므로 위에서 본 것처럼 $f \in F$이고, $f \in F_c$이다. 그런데 $\varphi(f) \in f$이고 $\varphi(f) \in S$이므로 $f \subseteq V - S$에 어긋난다.

두 경우 모두 어긋나므로 원소가 $k - 1$개 이하인 변 절단 집합은 없고, $G$는 $k$-변-연결이다. 연결도의 (1)의 (i)에 의해 $G$는 $\kappa(G)$-연결이므로 $\kappa(G)$-변-연결이고, (1)의 (i)에 의해 $\kappa(G)$는 변 연결도 이하이다. (3)과 함께 마지막 부등식이 나온다.

**(5)의 증명.** 연결도의 (3)에 의해 $\kappa(G) = |V| - 1$이다. [[graph|그래프]]의 (4)의 (iii)에 의해 모든 $v$에서 $\Gamma_G(v) = V - \{v\}$이므로 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해 $\deg_G(v) = |V| - 1$이고 최소 차수는 $|V| - 1$이다. (4)에 의해 $|V| - 1 \le (\text{변 연결도}) \le |V| - 1$이므로 (L2)에 의해 변 연결도도 $|V| - 1$이다.
:::

## 예시와 반례

:::example[세 수가 모두 다른 그래프]
꼭짓점이 $1, \dots, 8$이고, $\{1, 2, 3, 4\}$의 서로 다른 두 꼭짓점과 $\{5, 6, 7, 8\}$의 서로 다른 두 꼭짓점을 모두 변으로 잇고, 변 $\{1, 5\}$와 $\{2, 5\}$를 더한 그래프 $G$를 봅시다. 꼭짓점 $3$, $4$, $6$, $7$, $8$의 차수는 $3$이고 $1$, $2$의 차수는 $4$, $5$의 차수는 $5$이므로 최소 차수는 $3$입니다.

$G$는 연결 그래프입니다($1, 2, 3, 4$는 서로 인접하고, $6, 7, 8$은 $5$와 인접하며, $5$는 $1$과 인접합니다). 따라서 $\emptyset$은 꼭짓점 절단 집합이 아닙니다. $\{5\}$를 지우면 $\{1, 2, 3, 4\}$와 $\{6, 7, 8\}$ 사이에 변이 없으므로 $\{5\}$는 꼭짓점 절단 집합이고, 원소의 개수가 가장 작은 꼭짓점 절단 집합은 원소가 $1$개입니다. [[vertex-connectivity|꼭짓점 연결도]]의 (2)의 (ii)에 의해 $\kappa(G) = 1$입니다. 변 $\{1, 5\}$와 $\{2, 5\}$를 지우면 같은 두 쪽으로 끊어지므로 변 연결도는 $2$ 이하입니다. 한편 모든 변은 길이 $3$인 사이클 위에 있습니다. $\{1, 2, 3, 4\}$ 안의 변 $\{a, b\}$는 그 안의 다른 꼭짓점 $c$와 함께 $a, b, c, a$ 위에 있고, $\{5, 6, 7, 8\}$ 안도 같으며, $\{1, 5\}$와 $\{2, 5\}$는 $1, 5, 2, 1$ 위에 있습니다. [[cycle-in-a-graph|그래프의 사이클]]의 (5)에 의해 변 하나를 지워도 연결 그래프이므로 원소가 $1$개 이하인 변 절단 집합은 없고, (2)에 의해 변 연결도는 $2$입니다. 따라서
$$
\kappa(G) = 1 < 2 < 3
$$
입니다.
:::

:::counterexample[최소 차수가 커도 변 연결도가 0일 수 있다]
꼭짓점이 $1, \dots, 6$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{1, 3\}$, $\{4, 5\}$, $\{5, 6\}$, $\{4, 6\}$인 그래프는 두 삼각형이 떨어져 있는 그래프입니다. 모든 꼭짓점의 차수가 $2$이므로 최소 차수는 $2$이지만, 연결 그래프가 아니므로 $\emptyset$이 변 절단 집합이고 (1)의 (ii)에 의해 변 연결도와 $\kappa(G)$는 $0$입니다. (3)의 부등식은 한 방향뿐이고, 최소 차수가 크다고 해서 연결도가 커지지는 않습니다.
:::

## 확인 질문

:::check[꼭짓점이 둘 이상인 나무의 변 연결도는 얼마인가?]
나무는 연결 그래프이므로 (1)의 (ii)에 의해 변 연결도가 $1$ 이상입니다. [[tree|나무]]의 (5)에 의해 아무 변 $e$를 지워도 $G - e$는 연결 그래프가 아니므로 $\{e\}$가 변 절단 집합이고, (2)에 의해 변 연결도는 $1$입니다. 꼭짓점이 둘 이상인 나무에는 변이 있습니다. 변이 없으면 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 연결 그래프가 아니기 때문입니다.
:::

:::check[꼭짓점이 하나인 그래프에서 세 수는 무엇인가?]
(3)의 괄호와 [[vertex-connectivity|꼭짓점 연결도]]의 (1)의 (ii)에 의해 $\kappa(G)$, 변 연결도, 최소 차수가 모두 $0$입니다. 이 그래프는 완전그래프이기도 하므로 (5)의 $|V| - 1 = 0$과도 맞습니다.
:::
