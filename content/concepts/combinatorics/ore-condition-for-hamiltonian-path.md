---
title: 해밀턴 경로의 오레 조건
title_en: Ore-Type Condition for Hamiltonian Paths
aliases: [해밀턴 경로의 존재, 해밀턴 경로의 디랙 조건, Ore condition for Hamiltonian paths, Hamiltonian path theorem]
kind: theorem
field: combinatorics
msc: ["05C45"]
level: undergrad
summary: 꼭짓점이 n개인 그래프에서 인접하지 않는 서로 다른 두 꼭짓점의 차수의 합이 언제나 n − 1 이상이면 해밀턴 경로가 있다. 특히 모든 꼭짓점의 차수의 2배가 n − 1 이상이면 해밀턴 경로가 있다. 증명은 오레 정리의 증명에 쓴 가장 긴 경로의 성질을 그대로 쓴다. n − 1 을 n − 2 로 줄일 수 없고, 이 조건으로는 해밀턴 사이클을 얻지 못한다.
requires: [set, subset, function, image-and-preimage, injective-surjective-bijective, finite-set, number-of-elements-is-unique, subset-of-finite-set, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, hamiltonian-cycle, hamiltonian-necessary-conditions, ore-theorem]
proof: full
sources:
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.3 Hamilton Cycles and Paths, Theorem 5.3.2 의 증명 뒤 문단과 Theorem 5.3.3, p.102; Exercises 5.3 의 2번, p.103"
    checked: original
    note: "Theorem 5.3.2 의 증명 뒤 문단은 Ore 성질을 가진 그래프에는 Hamilton path 도 있지만 목표가 Hamilton path 이면 조건을 조금 약하게 할 수 있다고 적고, 그 증명이 앞의 증명과 거의 같다(nearly identical)고 적는다. 앞 문장의 'Ore 성질을 가진 그래프에는 Hamilton path 도 있다'는 확인 질문 '오레 조건을 만족하는 그래프는 (1)의 조건도 만족하는가?'와 같은 결론이다. Theorem 5.3.3 은 꼭짓점이 n 개인 단순 그래프에서 v 와 w 가 인접하지 않을 때마다 d(v) + d(w) ≥ n − 1 이면 Hamilton path 가 있다고 진술한다. (1)이 이것이고, 이 사이트는 서로 다르고 인접하지 않는 두 꼭짓점에 대해서만 가정한다. 출처는 증명을 Exercises 5.3 의 2번으로 남긴다. 이 사이트의 증명은 오레 정리의 (5)를 가장 긴 경로에 쓰고, n = 1, 2 를 따로 다룬다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계값 반례, 출처 인용 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 인접은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 경로와 길이는 [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 것이고, 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 것이다. 해밀턴 경로와 해밀턴 사이클은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 것이고, 가장 긴 경로는 [[ore-theorem|오레 정리]]의 것이다.

다음이 성립한다. 아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이다.

1. (해밀턴 경로의 오레 조건) 서로 다르고 인접하지 않는 모든 두 꼭짓점 $u$, $v$에서
   $$
   \deg_G(u) + \deg_G(v) \ge n - 1
   $$
   이면, $G$의 모든 가장 긴 경로는 해밀턴 경로이다. 특히 $G$에 해밀턴 경로가 있다.
2. (해밀턴 경로의 디랙 조건) 모든 $v \in V$에서 $2\deg_G(v) \ge n - 1$이면 $G$에 해밀턴 경로가 있다.

여기에는 $n \ge 3$ 같은 가정이 없다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합과 차가 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices and adjacency are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; paths and lengths are as in the entry on walks and paths in a graph; connected graphs are as in the entry on connected graphs and components. Hamiltonian paths and cycles are as in the entry on Hamiltonian cycles and paths, and longest paths are as in the entry on Ore's theorem.

The following hold. Below, $G = (V, E)$ is a graph and $n = |V|$.

1. (Ore-type condition for Hamiltonian paths) If
   $$
   \deg_G(u) + \deg_G(v) \ge n - 1
   $$
   for any two distinct non-adjacent vertices $u$, $v$, then every longest path of $G$ is a Hamiltonian path. In particular, $G$ has a Hamiltonian path.
2. (Dirac-type condition for Hamiltonian paths) If $2\deg_G(v) \ge n - 1$ for every $v \in V$, then $G$ has a Hamiltonian path.

There is no hypothesis such as $n \ge 3$ here. In the proofs we use (Z1) of the entry on prime numbers, the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1)–(L3) of the entry on the well-ordering principle, and the accepted fact that sums and differences of integers are integers.
:::

## 직관

해밀턴 경로는 해밀턴 사이클에서 변 하나를 뗀 것이므로, 해밀턴 사이클보다 적은 변으로 만들 수 있을 것 같습니다. 실제로 오레 조건의 $n$을 $n - 1$로 하나 줄여도 해밀턴 경로는 생깁니다.

증명은 오레 정리와 같은 길을 갑니다. 꼭짓점이 $3$개 이상인 그래프에서 가장 긴 경로가 모든 꼭짓점을 지나지 않는다고 해 봅시다. 그러면 경로의 길이 $l$은 $n - 2$ 이하입니다. 두 끝이 인접하면 그 변으로 바로 닫고, 인접하지 않으면 두 끝의 차수의 합이 $n - 1 \ge l + 1$이어서, 어느 쪽이든 그 경로가 지나는 꼭짓점들로 사이클을 만들 수 있습니다. 그런데 연결 그래프에서 모든 꼭짓점을 지나지 않는 길이 $l + 1$인 사이클이 있으면 길이 $l + 1$인 경로가 생기므로 어긋납니다. 오레 정리에서는 같은 논증을 길이 $l = n - 1$인 경우에도 써서 사이클로 닫았지만, 여기서는 그때 차수의 합이 $n - 1 = l$일 수 있어 오레 정리의 (3)을 쓸 수 없습니다. 실제로 아래 반례처럼 해밀턴 사이클이 없을 수 있어서, 얻는 것은 해밀턴 경로까지입니다.

## 증명

:::idea
오레 조건의 $n$을 $n - 1$로 줄여도 [[ore-theorem|오레 정리]]의 (1)의 (ii)에 의해 그래프는 연결이다. $n \ge 3$일 때 가장 긴 경로 $p$의 길이 $l$이 $n - 1$보다 작으면, 두 끝이 인접하거나 두 끝의 차수의 합이 $n - 1 \ge l + 1$이므로 오레 정리의 (5)에 의해 $l = n - 1$이 되어 어긋난다. $n = 1, 2$는 따로 본다.
:::

:::proof
**(1)의 증명.** $p$를 $G$의 가장 긴 경로라 하고 그 길이를 $l$이라 하자. [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 (1)에 의해 $l = n - 1$임을 보이면 된다. [[walk-and-path-in-a-graph|그래프의 걸음과 경로]]의 (4)에 의해 $l \le n - 1$이다.

$n = 1$이면 $0 \le l \le 0$이므로 (L2)에 의해 $l = 0 = n - 1$이다.

$n \ge 2$라 하자. [[ore-theorem|오레 정리]]의 (1)의 (ii)에 의해 $G$는 연결 그래프이다. 꼭짓점 $u$를 하나 잡으면 [[graph|그래프]]의 (2)의 (iv)에 의해 $V - \{u\}$는 원소를 $n - 1 \ge 1$개 가지므로 $u$와 다른 꼭짓점이 있고, 그 둘을 잇는 경로의 길이는 $1$ 이상이므로 $l \ge 1$이다. $n = 2$이면 $1 \le l \le 1$이므로 $l = 1 = n - 1$이다.

$n \ge 3$이라 하자. $l \ne n - 1$이라 가정하면 (Z5)와 (Z1)에 의해 $l \le n - 2$이다. $\{p(0), p(l)\} \in E$이면 오레 정리의 (5)에 의해 $l = n - 1$이 되어 어긋난다. 그렇지 않으면 $l \ge 1$이므로 $p(0) \ne p(l)$이어서 $p(0)$과 $p(l)$은 서로 다르고 인접하지 않고, 가정에 의해
$$
\deg_G(p(0)) + \deg_G(p(l)) \ge n - 1 \ge l + 1
$$
이다. 이번에도 오레 정리의 (5)에 의해 $l = n - 1$이 되어 어긋난다. 따라서 $l = n - 1$이다.

마지막으로 오레 정리의 (2)에 의해 $G$에는 가장 긴 경로가 있으므로 해밀턴 경로가 있다.

**(2)의 증명.** $u$, $v$가 서로 다르고 인접하지 않는 꼭짓점이고 $x = \deg_G(u) + \deg_G(v)$라 하자. 두 부등식을 더하면 (Z7)과 (Z6)에 의해 $x + x \ge (n - 1) + (n - 1)$이다. $x < n - 1$이면 (Z7)과 (Z6)에 의해 $x + x < (n - 1) + (n - 1)$이 되어 (L1)에 어긋나므로, (Z5)에 의해 $x \ge n - 1$이다. (1)에 의해 해밀턴 경로가 있다.
:::

## 예시와 반례

:::example[꼭짓점 하나를 나눠 가진 두 삼각형]
[[hamiltonian-necessary-conditions|해밀턴 사이클의 필요조건]]의 예시 '꼭짓점 하나를 나눠 가진 두 삼각형'의 그래프는 $n = 5$이고 꼭짓점 $1, 2, 4, 5$의 차수가 $2$, 꼭짓점 $3$의 차수가 $4$입니다. 모든 꼭짓점에서 $2\deg_G(v) \ge 4 = n - 1$이므로 (2)에 의해 해밀턴 경로가 있습니다. 해밀턴 사이클은 없으므로, (2)의 조건으로는 해밀턴 사이클을 얻을 수 없습니다.
:::

:::counterexample[n − 1 을 n − 2 로 줄일 수 없다]
$V = \{1, 2, 3, 4\}$, $E = \{\{1, 2\}, \{3, 4\}\}$인 그래프에서 모든 꼭짓점의 차수는 $1$이고, 서로 다르고 인접하지 않는 두 꼭짓점의 차수의 합은 늘 $2 = n - 2$입니다. $\{1, 2\}$의 꼭짓점의 이웃은 모두 $\{1, 2\}$에 있으므로 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]]의 (4)의 (i)에 의해 시작점이 $1$인 걸음은 $1$과 $2$만 지나고, 꼭짓점 $1$과 $3$은 이어져 있지 않습니다. 이 그래프는 연결 그래프가 아니므로 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 (4)에 의해 해밀턴 경로가 없습니다.
:::

:::counterexample[해밀턴 경로는 있지만 해밀턴 사이클은 없는 그래프]
$V = \{1, 2, 3\}$, $E = \{\{1, 2\}, \{2, 3\}\}$인 그래프에서 서로 다르고 인접하지 않는 두 꼭짓점은 $1$과 $3$뿐이고 차수의 합은 $2 = n - 1$입니다. (1)에 의해 해밀턴 경로가 있고, 실제로 $1, 2, 3$이 해밀턴 경로입니다. 그러나 꼭짓점 $1$의 차수가 $1$이므로 [[hamiltonian-necessary-conditions|해밀턴 사이클의 필요조건]]의 (3)의 (i)에 의해 해밀턴 사이클은 없습니다.
:::

## 확인 질문

:::check[변이 없는 그래프 가운데 (1)의 조건을 만족하는 것은?]
꼭짓점이 $1$개인 그래프뿐입니다. 꼭짓점이 $2$개 이상이면 서로 다른 두 꼭짓점은 인접하지 않고 차수의 합이 $0$인데, $n - 1 \ge 1$입니다. 꼭짓점이 $1$개이면 서로 다른 두 꼭짓점이 없으므로 조건이 저절로 성립하고, 길이 $0$인 경로가 해밀턴 경로입니다.
:::

:::check[오레 조건을 만족하는 그래프는 (1)의 조건도 만족하는가?]
만족합니다. 차수의 합이 $n$ 이상이면 $n - 1$ 이상이기 때문입니다. 그래서 오레 조건을 만족하는 그래프에는 꼭짓점의 개수와 관계없이 해밀턴 경로가 있습니다. $n \ge 3$이면 [[ore-theorem|오레 정리]]의 (6)에 의해 해밀턴 사이클도 있습니다.
:::
