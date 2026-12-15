---
title: 생성나무 개수의 예
title_en: Examples of Counting Spanning Trees
aliases: [나무의 생성나무, 사이클 그래프의 생성나무, 사이클 그래프, spanning trees of a tree, spanning trees of a cycle graph, cycle graph]
kind: proposition
field: combinatorics
msc: ["05C30", "05C05"]
level: undergrad
summary: 나무의 생성나무는 그 자신 하나뿐이고, 꼭짓점 n개(n ≥ 3)인 사이클 그래프의 생성나무는 변을 하나씩 지운 n개이다. 행렬-나무 정리로 보면 라플라스 행렬의 소행렬식이 각각 1과 n이다. K₄에서 변 하나를 뺀 그래프의 생성나무 8개도 소행렬식과 직접 센 수로 비교한다.
requires: [set, subset, set-operations, function, injective-surjective-bijective, adding-or-removing-an-element, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, real-number-arithmetic, graph, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, tree, characterizations-of-trees, edges-of-a-tree, spanning-tree, laplacian-matrix-of-a-graph, minor-matrix, determinant, matrix-tree-theorem, cayley-formula]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.6.2 Path and cycle graphs, Definition 2.6.3, p.29 (g.txt:1365–1374); 5.4.2 Spanning trees, Example 5.4.4 와 그 증명, p.167–168 (7820–7837); 5.15.2 Application: counting spanning trees of Kn,m, Exercise 5.26, p.258–259 (12301–12314)"
    checked: original
    note: "Definition 2.6.3 은 n > 1 에 대하여 cycle graph C_n 을 꼭짓점 집합 {1, 2, …, n} 과 변 {i, i + 1}(1 ≤ i < n), {n, 1} 의 단순 그래프로 정의하고, n = 2 이면 변이 하나뿐이라고 적는다. (2)의 그래프가 n ≥ 3 인 이 C_n 이다. 이 항목은 기호 C_n 을 쓰지 않는다. Example 5.4.4 는 C_n 의 생성나무가 정확히 n 개이고 변 하나를 지운 그래프가 모두 생성나무라고 적는다. 그 증명은 꼭짓점 n 개인 나무의 변이 n − 1 개이므로 생성나무는 변 하나를 지운 것뿐이고, 변 하나를 지운 그래프가 경로 그래프 P_n 과 동형이어서 생성나무라고 적는다. (2)의 증명은 앞의 셈이 같고, 뒤의 부분은 변을 지운 그래프가 연결이라는 것을 '그래프의 사이클' 항목의 (5)로 보인다. 이 예에서 출처는 C_2, C_1 을 다중그래프로 고쳐 쓴 정의(Definition 3.3.5)로 n ≥ 1 을 다룬다. 이 사이트는 다중그래프를 쓰지 않으므로 n ≥ 3 만 둔다. Exercise 5.26 은 K_{n,2}(양의 꼭짓점 1, …, n 과 음의 꼭짓점 −1, −2 를 부호가 다른 것끼리 이은 그래프)의 생성나무가 n · 2^{n−1} 개임을 행렬-나무 정리 없이 증명하라고 하고((a)), 변 {−1, −2} 를 더한 K′_{n,2} 의 생성나무의 개수를 묻는다((b)). n = 2 이면 K_{2,2} 는 꼭짓점 넷인 사이클이고 K′_{2,2} 는 K₄ 에서 변 하나를 뺀 그래프이므로, 예시 '꼭짓점 넷인 사이클 그래프'와 'K₄ 에서 변 하나를 뺀 그래프'는 (a)와 (b)의 n = 2 경우와 같은 대상이다."
  - ref: levin-discrete-mathematics
    loc: "2.2 Trees, Additional Exercises 14번 (source/exercises/gt-trees.ptx:483–496)"
    checked: original
    note: "Additional Exercises 14번은 생성나무가 정확히 7 개인 그래프의 예를 들라고 하고, 힌트에 변이 7 개인 예가 있다고 적는다. 확인 질문 '생성나무가 정확히 7개인 그래프는?'은 같은 물음이고, 답은 (2)의 n = 7 이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인. 행렬-나무 정리는 부모 함수로(코시–비네 없이)"
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 변은 [[graph|그래프]]의 것이고, 생성 부분그래프와 $G - e$는 [[subgraph|부분그래프]]의 것이며, 사이클은 [[cycle-in-a-graph|그래프의 사이클]]의 것이고, 나무는 [[tree|나무와 숲]]의 것이며, 생성나무는 [[spanning-tree|생성나무]]의 것이다. 생성나무의 개수는 [[matrix-tree-theorem|행렬-나무 정리]]의 것이고, 라플라스 행렬 $L_G$와 소행렬 $A^{(r,r)}$, 행렬식은 [[laplacian-matrix-of-a-graph|그래프의 라플라스 행렬]], [[minor-matrix|소행렬]], [[determinant|행렬식]]의 것이다.

**사이클 그래프.** $n \ge 3$이 정수이고 $V = \{1, \dots, n\}$이라 하자.
$$
\begin{aligned}
E = {} & \bigl\{ \{i, i + 1\} : 1 \le i \le n - 1 \bigr\} \\
& \cup \bigl\{ \{n, 1\} \bigr\}
\end{aligned}
$$
로 두면 $(V, E)$는 그래프이다(아래 (2)). 이것을 **꼭짓점 $n$개인 사이클 그래프**(cycle graph)라 한다. 이 이름에는 기호를 두지 않는다.

다음이 성립한다.

1. (나무) $G = (V, E)$가 나무이면 $G$의 생성나무는 $G$ 자신 하나뿐이고, $G$의 생성나무의 개수는 $1$이다. 특히 $V = \{1, \dots, n\}$($n \ge 2$)이면 모든 $r \in V$에서 $\det (L_G)^{(r,r)} = 1$이다.
2. (사이클 그래프) $n \ge 3$이고 $G = (V, E)$가 꼭짓점 $n$개인 사이클 그래프이면, $G$는 연결 그래프이고 $|E| = n$이다. 모든 $e \in E$에서 $G - e$는 $G$의 생성나무이고, $G$의 생성나무는 모두 이 꼴이며, $e$에 $G - e$를 대응시키는 함수는 $E$에서 $G$의 생성나무 전체의 집합으로의 전단사이다. 따라서 $G$의 생성나무의 개수는 $n$이고, 모든 $r \in V$에서 $\det (L_G)^{(r,r)} = n$이다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙과 (Z5)–(Z7)을 쓴다.
:::

:::english
Graphs, vertices and edges are as in the entry on graphs; spanning subgraphs and $G - e$ are as in the entry on subgraphs; cycles are as in the entry on cycles in a graph; trees are as in the entry on trees and forests; spanning trees are as in the entry on spanning trees. The number of spanning trees is as in the entry on the matrix-tree theorem, and the Laplacian matrix $L_G$, minor matrices $A^{(r,r)}$ and determinants are as in the corresponding entries.

**Cycle graphs.** Let $n \ge 3$ be an integer and $V = \{1, \dots, n\}$. With $E = \{\{i, i + 1\} : 1 \le i \le n - 1\} \cup \{\{n, 1\}\}$, the pair $(V, E)$ is a graph ((2) below), called the **cycle graph with $n$ vertices**. We use no symbol for it.

The following hold.

1. (Trees) If $G = (V, E)$ is a tree, then $G$ itself is the only spanning tree of $G$, and the number of spanning trees of $G$ is $1$. In particular, if $V = \{1, \dots, n\}$ with $n \ge 2$, then $\det (L_G)^{(r,r)} = 1$ for every $r \in V$.
2. (Cycle graphs) If $n \ge 3$ and $G = (V, E)$ is the cycle graph with $n$ vertices, then $G$ is connected and $|E| = n$. For every $e \in E$ the graph $G - e$ is a spanning tree of $G$, every spanning tree of $G$ has this form, and $e \mapsto G - e$ is a bijection from $E$ onto the set of spanning trees of $G$. Hence $G$ has exactly $n$ spanning trees, and $\det (L_G)^{(r,r)} = n$ for every $r \in V$.

In the proofs we use (Z1) of the entry on prime numbers and the accepted laws of integer arithmetic and (Z5)–(Z7) of the entry on the well-ordering principle.
:::

## 직관

생성나무는 변을 지워 사이클을 모두 없애되 연결은 남긴 것입니다. 나무에는 사이클이 없으니 지울 변이 없고, 생성나무는 자기 자신뿐입니다. 사이클 그래프에는 사이클이 하나뿐이고 변이 꼭짓점과 같은 $n$개이므로, 생성나무가 되려면 변을 정확히 하나 지워야 하고 어느 변을 지워도 한 줄로 이어진 그래프가 남습니다. 그래서 생성나무는 변의 개수만큼 있습니다.

이 두 셈은 행렬식을 거치지 않고 할 수 있으므로, [[matrix-tree-theorem|행렬-나무 정리]]가 주는 소행렬식과 맞는지 비교할 수 있습니다. 변의 개수와 생성나무의 개수가 같다는 것은 모든 그래프에서 성립하지는 않습니다(아래 반례).

## 증명

:::idea
(1)은 생성나무의 변이 $|V| - 1$개이고 나무의 변도 $|V| - 1$개여서 생성나무의 변 집합이 $E$ 전체라는 것이다. (2)는 $1, 2, \dots, n, 1$이 모든 변을 지나는 사이클이라는 것에서 시작한다. 사이클 위의 변은 지워도 연결이 남고([[cycle-in-a-graph|그래프의 사이클]]의 (5)), 변이 $n - 1$개인 연결 그래프는 나무이다. 거꾸로 생성나무는 변이 $n - 1$개이므로 $E$에서 정확히 한 변이 빠진 것이다.
:::

:::hint
(2)에서 걸음 $w$를 $w(t) = t + 1$($0 \le t \le n - 1$), $w(n) = 1$로 두십시오. $w$가 지나는 변이 정확히 $E$의 원소들입니다.
:::

:::proof
$G = (V, E)$의 생성나무는 [[subgraph|부분그래프]]의 정의에 의해 $F \subseteq E$인 $(V, F)$ 꼴이고, [[spanning-tree|생성나무]]의 (3)에 의해 $|F| = |V| - 1$이다.

**(1)의 증명.** [[subgraph|부분그래프]]의 (2)의 (iii)에 의해 $G$는 자기 자신의 생성 부분그래프이고, 나무이므로 $G$의 생성나무이다. $(V, F)$가 $G$의 생성나무이면 $F \subseteq E$이고, [[edges-of-a-tree|나무의 변의 개수]]의 (3)에 의해 $|E| = |V| - 1 = |F|$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 2에 의해 $F = E$이다. 따라서 생성나무 전체의 집합은 $\{G\}$이고 그 원소의 개수는 $1$이다. $V = \{1, \dots, n\}$이고 $n \ge 2$이면 [[matrix-tree-theorem|행렬-나무 정리]]의 (1)에 의해 모든 $r$에서 $\det (L_G)^{(r,r)} = 1$이다.

**(2)의 증명.** $1 \le i \le n - 1$이면 $i \ne i + 1$이고 $i$, $i + 1 \in V$이며, $n \ge 3$이므로 $n \ne 1$이다. 따라서 $E$의 원소는 원소를 $2$개 갖는 $V$의 부분집합이고 $G$는 [[graph|그래프]]이다.

$w : \{0, \dots, n\} \to V$를 $0 \le t \le n - 1$이면 $w(t) = t + 1$, $w(n) = 1$로 정하자. $1 \le t \le n - 1$이면 $\{w(t - 1), w(t)\} = \{t, t + 1\} \in E$이고 $\{w(n - 1), w(n)\} = \{n, 1\} \in E$이므로, $w$는 길이 $n$인 걸음이다([[walk-and-path-in-a-graph|그래프의 걸음과 경로]]). $w$의 $\{0, \dots, n - 1\}$로의 제한은 $t$에 $t + 1$을 대응시키므로 단사이고, $w(0) = 1 = w(n)$이며 $n \ge 3$이므로 $w$는 길이 $n$인 사이클이다. $w$가 지나는 변은 $1 \le t \le n - 1$에서 $\{t, t + 1\}$, $t = n$에서 $\{n, 1\}$이므로 $w$가 지나는 변 전체의 집합은 $E$이다. [[cycle-in-a-graph|그래프의 사이클]]의 (1)에 의해 $\{1, \dots, n\}$에서 $E$로의 전단사가 있으므로 [[number-of-elements-is-unique]]의 2에 의해 $|E| = n$이다.

$v \in V$이면 $t \in \{0, \dots, v - 1\}$에 $1 + t$를 대응시키는 함수는 $1$에서 $v$로 가는 길이 $v - 1$인 걸음이다($\{t, t + 1\} \in E$). 따라서 모든 꼭짓점 $v$에서 $1$과 $v$가 이어져 있고, 이음 관계가 동치관계(연결 성분의 (1))이므로 $[1]_G = V$이다. 따라서 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (5)에 의해 $G$는 연결 그래프이다.

$e \in E$라 하자. $e$는 사이클 $w$가 지나는 변이므로 그래프의 사이클의 (5)에 의해 $G - e$는 연결 그래프이다. 부분그래프의 (5)의 (i)에 의해 $G - e = (V, E - \{e\})$는 $G$의 생성 부분그래프이고 $|E - \{e\}| = |E| - |\{e\}| = n - 1$이다. [[characterizations-of-trees|나무의 판정]]의 (ii)에서 (i)로 $G - e$는 나무이고, 따라서 $G$의 생성나무이다.

거꾸로 $(V, F)$가 $G$의 생성나무이면 $F \subseteq E$이고 $|F| = n - 1$이다. 부분그래프의 (5)의 (i)에 의해 $|E - F| = |E| - |F| = 1$이므로 $E - F = \{e\}$인 $e \in E$가 있고, $F = E - \{e\}$이다. 곧 $(V, F) = G - e$이다. 따라서 $e$에 $G - e$를 대응시키는 함수는 전사이다. $e$, $e' \in E$이고 $E - \{e\} = E - \{e'\}$이면, $e \in E$이고 $e \notin E - \{e\} = E - \{e'\}$이므로 $e = e'$이다. 곧 이 함수는 단사이다. 따라서 이 함수는 전단사이고, number-of-elements-is-unique 의 2에 의해 생성나무의 개수는 $|E| = n$이다. 행렬-나무 정리의 (1)에 의해 모든 $r$에서 $\det (L_G)^{(r,r)} = n$이다.
:::

## 예시와 반례

:::example[꼭짓점 넷인 사이클 그래프]
$n = 4$이면 변은 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 1\}$이고 모든 꼭짓점의 차수가 $2$입니다. $r = 4$의 소행렬은
$$
(L_G)^{(4,4)} = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{pmatrix}
$$
이고, 행렬식의 $3 \times 3$ 공식으로 $2(4 - 1) - (-1)(-2 - 0) + 0 = 6 - 2 = 4$입니다. (2)대로 변을 하나씩 지운 네 그래프가 생성나무입니다.
:::

:::example[K₄ 에서 변 하나를 뺀 그래프]
$V = \{1, 2, 3, 4\}$이고 변이 $\{3, 4\}$를 뺀 다섯 개 $\{1, 2\}$, $\{1, 3\}$, $\{1, 4\}$, $\{2, 3\}$, $\{2, 4\}$인 그래프를 봅시다. 차수는 차례로 $3, 3, 2, 2$이고
$$
(L_G)^{(4,4)} = \begin{pmatrix} 3 & -1 & -1 \\ -1 & 3 & -1 \\ -1 & -1 & 2 \end{pmatrix}
$$
의 행렬식은 $3(6 - 1) - (-1)(-2 - 1) + (-1)(1 + 3) = 15 - 3 - 4 = 8$입니다. 직접 세면, 생성나무는 다섯 변 가운데 세 변으로 된 생성 부분그래프이고, 세 변을 고르는 $10$가지 가운데 삼각형 $\{1, 2, 3\}$과 $\{1, 2, 4\}$의 변을 고른 둘은 사이클이 있어 나무가 아닙니다. 따라서 생성나무는 많아야 $8$개이고, 행렬-나무 정리에 의해 정확히 $8$개이므로 나머지 $8$가지가 모두 생성나무입니다.
:::

:::counterexample[K₄ 의 변의 개수와 생성나무의 개수]
사이클 그래프에서는 생성나무의 개수가 변의 개수 $n$과 같지만, $K_4$는 변이 $6$개이고 생성나무는 [[cayley-formula|케일리 공식]]에 의해 $16$개입니다. 꼭짓점 셋이고 변이 $\{1, 2\}$, $\{2, 3\}$인 나무는 변이 $2$개이고 생성나무는 (1)에 의해 $1$개입니다.
:::

## 확인 질문

:::check[생성나무가 정확히 7개인 그래프는?]
꼭짓점 $7$개인 사이클 그래프가 그런 예입니다. (2)에 의해 그 생성나무는 일곱 변을 하나씩 지운 $7$개입니다.
:::

:::check[변이 {1, 2}, {2, 3}, {3, 4} 인 그래프에서 det (L_G)^{(1,1)} 은?]
$1$입니다. 이 그래프는 나무이므로 (1)에 의해 생성나무의 개수가 $1$이고 행렬-나무 정리가 이것을 소행렬식으로 줍니다. 실제로 $(L_G)^{(1,1)} = \begin{pmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{pmatrix}$의 행렬식은 $2(2 - 1) - (-1)(-1 - 0) + 0 = 2 - 1 = 1$입니다.
:::
