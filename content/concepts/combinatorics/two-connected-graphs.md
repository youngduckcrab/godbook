---
title: 2-연결 그래프
title_en: 2-Connected Graphs
aliases: [2-연결 그래프, 휘트니 정리, 휘트니의 정리, 절단점, 2-connected graph, Whitney's theorem, cut vertex, cutpoint]
kind: theorem
field: combinatorics
msc: ["05C40"]
level: undergrad
summary: 지우면 남은 그래프가 연결 그래프가 아니게 되는 꼭짓점을 절단점이라 한다. 꼭짓점이 셋 이상인 그래프에서 다음은 서로 같다. 2-연결이다; 연결 그래프이고 절단점이 없다; 서로 다른 세 꼭짓점 u, v, x 마다 x 를 지나지 않는 u 에서 v 로 가는 경로가 있다; 서로 다른 두 꼭짓점마다 내부 서로소인 경로가 둘 있다; 서로 다른 두 꼭짓점이 늘 한 사이클 위에 있다. 내부 서로소인 두 경로를 이으면 사이클이 되고 사이클을 두 꼭짓점에서 자르면 두 경로가 된다는 것과 멩거 정리로 증명한다.
requires: [set, subset, set-operations, function, finite-set, number-of-elements-is-unique, subset-of-finite-set, disjoint-union-count, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, hamiltonian-cycle, spanning-tree-count-examples, hamiltonian-cycle-examples, vertex-connectivity, edge-connectivity, local-menger-theorem, menger-theorem]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.5 Trees, Definition 5.5.11, p.107 (cgt.txt:4981–4982); 5.7 Connectivity, 첫 문단, p.110 (cgt.txt:5103–5105); Theorem 5.7.4 와 그 증명, p.111–112 (cgt.txt:5160–5176); Theorem 5.7.5 와 그 증명, Corollary 5.7.6, p.112 (cgt.txt:5178–5204); Exercises 5.7 의 5번, p.117 (cgt.txt:5390–5391); Definition 5.7.11 과 그 뒤 문단, Theorem 5.7.12 뒤 문단, p.116 (cgt.txt:5345–5350, 5366–5367)"
    checked: original
    note: "Definition 5.5.11 은 연결 그래프에서 지우면 연결이 끊기는 꼭짓점을 cutpoint 라 하고, 5.7절 첫 문단도 같은 말을 쓴다. 이 사이트의 절단점과 같은 뜻이다(이 사이트는 연결 그래프가 아닐 때도 정의하고, 꼭짓점이 하나인 그래프에서는 G − v 를 정의하지 않으므로 절단점이 없다). Theorem 5.7.4 는 꼭짓점이 셋 이상인 그래프에서 2-connected, 연결이고 cutpoint 가 없다, 서로 다른 u, v, w 마다 w 를 지나지 않는 u 에서 v 로 가는 경로가 있다는 세 조건이 같다고 진술한다. (2)의 (i), (ii), (iii)과 같고, 증명도 1 ⇒ 3 ⇒ 2 ⇒ 1 의 순서로 같은 논법이다. Theorem 5.7.5 는 꼭짓점이 셋 이상이면 2-connected 인 것과 모든 두 꼭짓점이 한 사이클 위에 있는 것이 같다고 진술하고, '이면' 쪽은 꼭짓점 w 를 지워도 사이클의 남은 부분으로 이어진다는 것으로, '만' 쪽은 u 와 사이클을 같이하는 꼭짓점의 집합 U 에서 v 까지의 거리 d(w, v) 가 가장 작은 w 를 잡는 귀류법으로 증명한다. (2)의 (i)과 (v)가 같다는 것과 같은 진술이고, 이 항목은 거리 대신 멩거 정리와 (1)로 증명한다. Corollary 5.7.6 은 꼭짓점이 셋 이상이면 2-connected 인 것과 모든 두 꼭짓점 사이에 u 와 v 만 공유하는 경로가 둘 있는 것이 같다고 적는다. (2)의 (iv)와 같고, 출처는 이것을 Theorem 5.7.5 를 바꿔 말한 것이라 적는다. (1)은 그 바꿔 말하기의 내용이다. Exercises 5.7 의 5번은 변이 있는 그래프가 2-connected 인 것과 모든 꼭짓점 v 와 변 e 마다 v 와 e 를 함께 품는 사이클이 있는 것이 같음을 보이라는 문제이다. Definition 5.7.11 은 꼭짓점이 둘 이상이고 cutpoint 가 없는 극대 유도 부분그래프를 block 이라 하고, 뒤 문단은 block 이 2-connected 인 유도 부분그래프이거나 변 하나와 그 끝점이라고 적는다. Theorem 5.7.12 뒤 문단도 block 이 하나뿐인 그래프는 K2 이거나 2-connected 라고 적는다. 반례 '$K_2$에서는 (i)과 (ii)가 다르다'가 다루는 K_2 와 같은 경우를 출처가 따로 적은 것이다."
  - ref: grinberg-introduction-to-graph-theory
    loc: "5.4.5 Applications, Definition 5.4.9, Remark 5.4.11, p.179 (g.txt:8352–8354, 8363–8368)"
    checked: original
    note: "Definition 5.4.9 는 연결 다중그래프의 꼭짓점 v 로서 G \\ v 가 연결이 아닌 것을 cut-vertex 라 한다. Remark 5.4.11 은 cut-vertex 가 없는 그래프가 많다며 n ≥ 2 인 완전그래프 K_n 을 예로 들고, 이런 그래프를 2-connected 라 부른다고 적는다. 이 사이트와 Guichard 의 정의로는 K_2 가 2-연결이 아니다(꼭짓점이 셋 이상이어야 한다). 반례 '$K_2$에서는 (i)과 (ii)가 다르다'가 이 차이를 다룬다."
status: reviewed
review_note: "2026-12-15 자기 검토(docs/self-review.md)와 지휘자의 확인. 국소 멩거 경우 (B) 통독, Guichard Case 2 와 Grinberg 검색 대조."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, $G[S]$와 $G - v$는 [[subgraph|부분그래프]]의 것이다. 걸음, 경로, 지나는 꼭짓점, 거꾸로 간 걸음, 이은 걸음, 걸음의 부분은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이며, 사이클과 시작점을 옮긴 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이다. $k$-연결, 꼭짓점 절단 집합, $\kappa(G)$는 [[vertex-connectivity|꼭짓점 연결도]]의 것이고, 안쪽 꼭짓점과 내부 서로소는 [[local-menger-theorem|국소 멩거 정리]]의 것이다. 아래에서 $G = (V, E)$는 그래프이다.

**절단점.** $v \in V$가 $G$의 **절단점**(cut vertex)인 것은 정확히 $V \ne \{v\}$이고 $G - v$가 연결 그래프가 아닐 때, 곧 $\{v\}$가 꼭짓점 절단 집합일 때이다.

다음이 성립한다.

1. (두 경로와 사이클) $u$, $w$가 서로 다른 꼭짓점이라 하자. $u$에서 $w$로 가는 경로들의 내부 서로소인 집합으로서 원소를 $2$개 갖는 것이 있는 것은 정확히 $u$와 $w$를 둘 다 지나는 $G$의 사이클이 있을 때이다.
2. (휘트니의 정리) $|V| \ge 3$이라 하자. 다음 다섯은 서로 같은 조건이다.
   - (i) $G$는 $2$-연결이다.
   - (ii) $G$는 연결 그래프이고 절단점이 없다.
   - (iii) 서로 다른 세 꼭짓점 $u$, $v$, $x$마다 $u$에서 $v$로 가는 경로로서 $x$를 지나지 않는 것이 있다.
   - (iv) 서로 다른 두 꼭짓점 $u$, $w$마다 $u$에서 $w$로 가는 경로들의 내부 서로소인 집합으로서 원소를 $2$개 갖는 것이 있다.
   - (v) 서로 다른 두 꼭짓점 $u$, $w$마다 $u$와 $w$를 둘 다 지나는 $G$의 사이클이 있다.
3. (차수) $G$가 $2$-연결이면 모든 꼭짓점의 차수가 $2$ 이상이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs; degrees are as in the entry on degrees and the handshake lemma; $G[S]$ and $G - v$ are as in the entry on subgraphs. Walks, paths, vertices visited, reversed walks, joined walks and parts of walks are as in the entry on walks and paths in a graph; connected graphs are as in the entry on connected graphs and components; cycles and cycles with a shifted starting point are as in the entry on cycles in a graph. $k$-connected, vertex cuts and $\kappa(G)$ are as in the entry on vertex connectivity; internal vertices and internally disjoint are as in the entry on the local Menger theorem. Below, $G = (V, E)$ is a graph.

**Cut vertex.** A vertex $v \in V$ is a **cut vertex** of $G$ exactly when $V \ne \{v\}$ and $G - v$ is not connected, that is, when $\{v\}$ is a vertex cut.

The following hold.

1. (Two paths and a cycle) Let $u$, $w$ be distinct vertices. There is an internally disjoint set of paths from $u$ to $w$ with $2$ elements exactly when there is a cycle of $G$ passing through both $u$ and $w$.
2. (Whitney's theorem) Suppose $|V| \ge 3$. The following five conditions are equivalent.
   - (i) $G$ is $2$-connected.
   - (ii) $G$ is connected and has no cut vertex.
   - (iii) For any three distinct vertices $u$, $v$, $x$ there is a path from $u$ to $v$ not passing through $x$.
   - (iv) For any two distinct vertices $u$, $w$ there is an internally disjoint set of paths from $u$ to $w$ with $2$ elements.
   - (v) For any two distinct vertices $u$, $w$ there is a cycle of $G$ passing through both $u$ and $w$.
3. (Degrees) If $G$ is $2$-connected, every vertex has degree at least $2$.

In the proofs we use, for integer arithmetic and order, (Z1) of the entry on prime numbers, the accepted laws of arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the fact accepted in the entry on even and odd numbers that sums and differences of integers are integers.
:::

## 직관

$2$-연결 그래프는 꼭짓점 하나를 지워서는 끊을 수 없는 그래프입니다. 꼭짓점 하나가 고장 나도 나머지가 서로 연락할 수 있는 연결망을 떠올리면 됩니다. 연결이 끊기는 꼭짓점이 절단점이므로 꼭짓점이 셋 이상이면 (i)과 (ii)는 같은 말이고, (iii)은 "고장 난 꼭짓점 $x$를 피해 돌아가는 길이 있다"는 말입니다.

(iv)와 (v)는 같은 사실을 경로와 사이클로 말한 것입니다. $u$에서 $w$로 가는 두 경로가 중간에서 만나지 않으면, 하나로 가서 다른 하나로 돌아오는 것이 사이클입니다. 거꾸로 사이클을 $u$와 $w$에서 끊으면 두 경로가 됩니다((1)). 두 경로가 모두 변 하나로 된 경로일 수는 없습니다. 그런 경로는 하나뿐이기 때문입니다. 그래서 이어 붙인 것의 길이는 $3$ 이상이고 사이클의 조건을 만족합니다. (i)과 (iv)가 같다는 것은 $k = 2$인 [[menger-theorem|멩거 정리]]입니다.

꼭짓점의 개수 조건 $|V| \ge 3$은 빠질 수 없습니다. $K_2$는 연결 그래프이고 절단점이 없지만 $2$-연결이 아닙니다(반례 '$K_2$에서는 (i)과 (ii)가 다르다').

## 증명

:::idea
(1)의 한 방향은 내부 서로소인 두 경로 $p$, $q$를 이어 $p$로 갔다가 $q$를 거꾸로 돌아오는 걸음이 사이클이라는 것이다. 다른 방향은 사이클의 시작점을 $u$로 옮긴 뒤 $w$에서 둘로 자르는 것이다. (2)는 (i) ⇒ (iii) ⇒ (ii) ⇒ (i)을 정의로 보이고, (i) ⇔ (iv)는 [[menger-theorem|멩거 정리]]의 (1), (iv) ⇔ (v)는 (1)이다. (3)은 [[edge-connectivity|변 연결도]]의 (4)이다.
:::

:::proof
이 증명에서 "부분그래프의 (n)"은 [[subgraph|부분그래프]]의 (n)을, "걸음의 (n)"은 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (n)을, "사이클의 (n)"은 [[cycle-in-a-graph|그래프의 사이클]]의 (n)을, "국소 멩거의 (n)"은 [[local-menger-theorem|국소 멩거 정리]]의 (n)을 뜻한다.

**(1)의 증명.** "$\Rightarrow$": $\{p, q\}$가 원소를 $2$개 갖는 내부 서로소인 집합이고 $p$, $q$의 길이가 $l$, $l'$이라 하자. 국소 멩거의 (1)의 (i)에 의해 $l, l' \ge 1$이다. $l = l' = 1$이라면 같은 (1)의 (i)에 의해 $p$와 $q$는 둘 다 하나뿐인 길이 $1$인 경로이므로 $p = q$가 되어 어긋난다. 따라서 $l$, $l'$ 가운데 하나는 $2$ 이상이고 $L = l + l' \ge 3$이다. $q$를 거꾸로 간 경로를 $\bar{q}$라 하고 $c$를 $p$와 $\bar{q}$를 이은 걸음이라 하자(걸음의 (2)의 (i), (ii)). $c$는 $u$에서 $u$로 가는 길이 $L$인 걸음이고, $0 \le i \le l$에서 $c(i) = p(i)$, $l \le i \le L$에서 $c(i) = q(L - i)$이다. $c(0) = u = c(L)$이다.

$c$의 $\{0, \dots, L - 1\}$로의 제한이 단사임을 보이자. $0 \le i \le l$에서는 $p$가 단사이다. $l < i \le L - 1$이면 $1 \le L - i \le l' - 1$이므로 $c(i)$는 $q$의 안쪽 꼭짓점이고, 이 범위에서는 $q$가 단사이므로 $c$가 단사이다. $q$의 안쪽 꼭짓점은 국소 멩거의 (1)의 (i)에 의해 $u$도 $w$도 아니고, 내부 서로소의 정의에 의해 $p$의 안쪽 꼭짓점도 아니므로, $p$가 지나는 꼭짓점이 아니다. 따라서 두 범위의 값도 겹치지 않는다. 그러므로 $c$는 길이 $L \ge 3$인 사이클이고 $u = c(0)$과 $w = c(l)$을 지난다.

"$\Leftarrow$": $c$가 $u$와 $w$를 지나는 길이 $k \ge 3$인 사이클이라 하자. $c(k) = c(0)$이므로 $u = c(s)$인 $0 \le s \le k - 1$이 있고, 사이클의 (3)의 (i)과 (iii)에 의해 시작점을 $u$로 옮긴 사이클 $c'$은 $c'(0) = u = c'(k)$이고 $u$와 $w$를 지난다. $c'(k) = u \ne w$이므로 $w = c'(t)$인 $0 \le t \le k - 1$이 있고, $u \ne w$이므로 $t \ge 1$이다.

$p$를 $c'$의 $0$부터 $t$까지의 부분이라 하자(걸음의 (2)의 (iii)). $c'$은 $\{0, \dots, k - 1\}$ 위에서 단사이므로 $p$는 $u$에서 $w$로 가는 길이 $t$인 경로이고, 그 안쪽 꼭짓점 집합은 $c'(\{1, \dots, t - 1\})$이다. $r$을 $c'$의 $t$부터 $k$까지의 부분이라 하자. $r$은 $w$에서 $u$로 가는 길이 $k - t$인 걸음이다. $t \le i \le k - 1$에서 $c'$은 단사이고, $c'(k) = u = c'(0)$은 $1 \le t \le i$이므로 이 범위의 $c'(i)$와 다르다. 따라서 $r$은 경로이고, 국소 멩거의 (1)의 (iii)에 의해 $r$을 거꾸로 간 $q$는 $u$에서 $w$로 가는 경로이며 그 안쪽 꼭짓점 집합은 $c'(\{t + 1, \dots, k - 1\})$이다. $c'$이 $\{0, \dots, k - 1\}$ 위에서 단사이므로 두 안쪽 꼭짓점 집합은 서로소이다. $p = q$라면 두 안쪽 꼭짓점 집합이 같고 서로소이므로 공집합이 되어, 국소 멩거의 (1)의 (i)에 의해 $t = 1$이고 $k - t = 1$, 곧 $k = 2$가 되어 $k \ge 3$에 어긋난다. 따라서 $\{p, q\}$는 원소를 $2$개 갖는 내부 서로소인 집합이다.

**(2)의 증명.** (i) ⇔ (iv): $|V| \ge 3 = 2 + 1$이므로 [[menger-theorem|멩거 정리]]의 (1)을 $k = 2$에 쓴 것이다. (iv) ⇔ (v): 서로 다른 두 꼭짓점마다 (1)을 쓴 것이다.

(i) ⇒ (iii): $u$, $v$, $x$가 서로 다르면 $\{x\}$는 원소가 $1 = 2 - 1$개이므로 $G[V - \{x\}]$는 연결 그래프이다. $u, v \in V - \{x\}$이므로 걸음의 (3)에 의해 $G[V - \{x\}]$에 $u$에서 $v$로 가는 경로가 있고, 걸음의 (5)의 (i)에 의해 그것은 $G$의 경로이며 $x$를 지나지 않는다.

(iii) ⇒ (ii): $u \ne v$이면 [[disjoint-union-count]]의 2에 의해 $|V - \{u, v\}| = |V| - 2 \ge 1$이므로 $V - \{u, v\}$의 원소 $x$가 있고, (iii)에 의해 $u$에서 $v$로 가는 경로가 있다. $u = v$이면 걸음의 (1)의 (ii)의 길이 $0$인 경로가 있다. 따라서 $G$는 연결 그래프이다. $x \in V$이면 $|V| \ge 3$이므로 $V \ne \{x\}$이다. $u$, $v$가 $V - \{x\}$의 서로 다른 꼭짓점이면 (iii)의 경로는 지나는 꼭짓점이 모두 $V - \{x\}$에 있으므로 걸음의 (5)의 (i)에 의해 $G - x = G[V - \{x\}]$의 걸음이다. 따라서 $G - x$는 연결 그래프이고 $x$는 절단점이 아니다.

(ii) ⇒ (i): $|V| \ge 3 = 2 + 1$이다. $S \subseteq V$이고 $|S| \le 1$이라 하자. $|S| = 0$이면 $S = \emptyset$이고([[finite-set|유한집합]]의 (F2)) $G[V] = G$는 연결 그래프이다(부분그래프의 (3)). $|S| = 1$이면 $S = \{x\}$인 $x$가 있고, $V \ne \{x\}$이며 $x$는 절단점이 아니므로 $G[V - \{x\}] = G - x$는 연결 그래프이다. 따라서 $G$는 $2$-연결이다.

**(3)의 증명.** $G$가 $2$-연결이면 [[vertex-connectivity|꼭짓점 연결도]]의 (1)의 (i)에 의해 $\kappa(G) \ge 2$이고, [[edge-connectivity|변 연결도]]의 (4)에 의해 최소 차수가 $2$ 이상이므로 모든 꼭짓점의 차수가 $2$ 이상이다.
:::

## 예시와 반례

:::example[사이클 그래프는 2-연결이다]
$n \ge 3$이고 $G$가 [[spanning-tree-count-examples|생성나무 개수의 예]]의 꼭짓점 $n$개인 사이클 그래프라 합시다. [[hamiltonian-cycle-examples|해밀턴 사이클의 예]]의 (2)에 의해 $G$에는 해밀턴 사이클 $c$가 있고, [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 정의에 의해 $c$는 모든 꼭짓점을 지납니다. 따라서 서로 다른 두 꼭짓점은 늘 $c$ 위에 있고, $|V| = n \ge 3$이므로 (2)의 (v) ⇒ (i)에 의해 $G$는 $2$-연결입니다. 해밀턴 사이클의 예의 (2)에 의해 모든 꼭짓점의 차수가 $2$이므로, [[edge-connectivity|변 연결도]]의 (4)에 의해 $\kappa(G) \le 2$이고, 결국 $\kappa(G) = 2$입니다.
:::

:::counterexample[나비넥타이 그래프에는 절단점이 있다]
꼭짓점이 $1, \dots, 5$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$, $\{3, 4\}$, $\{3, 5\}$, $\{4, 5\}$인 그래프(삼각형 둘이 꼭짓점 $3$을 공유한다)는 연결 그래프이고 모든 꼭짓점의 차수가 $2$ 이상이며, 모든 변이 삼각형 위에 있습니다. 그런데 $3$을 지우면 변 $\{1, 2\}$와 $\{4, 5\}$만 남아 연결 그래프가 아니므로 $3$은 절단점이고, (2)에 의해 $2$-연결이 아닙니다. 실제로 $1$과 $5$를 둘 다 지나는 사이클은 없습니다. 그런 사이클이 있다면 (1)에 의해 $1$에서 $5$로 가는 내부 서로소인 경로가 둘 있어야 하는데, $\{3\}$이 $1$과 $5$를 가르므로 [[local-menger-theorem|국소 멩거 정리]]의 (3)에 의해 하나뿐입니다. (3)의 역은 성립하지 않습니다.
:::

:::counterexample[$K_2$에서는 (i)과 (ii)가 다르다]
$K_2$는 연결 그래프이고, 어느 꼭짓점을 지워도 꼭짓점 하나인 그래프가 남아 연결 그래프이므로 절단점이 없습니다. 그러나 꼭짓점이 $2$개뿐이어서 $2$-연결의 조건 $|V| \ge 3$을 만족하지 않습니다. 그래서 (2)는 $|V| \ge 3$을 가정합니다. $K_2$에는 사이클이 없으므로 (v)도 성립하지 않고, (iii)은 서로 다른 세 꼭짓점이 없어 저절로 성립합니다.
:::

## 확인 질문

:::check[해밀턴 사이클이 있는 그래프는 2-연결인가?]
그렇습니다. 해밀턴 사이클은 모든 꼭짓점을 지나므로 서로 다른 두 꼭짓점은 늘 그 위에 있습니다. [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 (2)에 의해 해밀턴 사이클이 있으면 꼭짓점이 $3$개 이상이므로, (2)의 (v) ⇒ (i)에 의해 $2$-연결입니다.
:::

:::check[꼭짓점이 셋 이상인 나무는 2-연결인가?]
아닙니다. [[tree|나무]]는 사이클이 없는 연결 그래프이므로 (2)의 (v)가 성립하지 않습니다. 꼭짓점이 셋 이상이므로 (2)에 의해 $2$-연결이 아닙니다.
:::
