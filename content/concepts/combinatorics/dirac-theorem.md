---
title: 디랙 정리
title_en: Dirac's Theorem
aliases: [디랙의 정리, 디랙 조건, Dirac's theorem, Dirac condition]
kind: theorem
field: combinatorics
msc: ["05C45"]
level: undergrad
summary: 꼭짓점이 n개(n ≥ 3)인 그래프에서 모든 꼭짓점의 차수의 2배가 n 이상이면 해밀턴 사이클이 있다. 이 조건이면 아무 두 꼭짓점의 차수의 합이 n 이상이므로 오레 정리에서 바로 나온다. 꼭짓점이 2개인 완전그래프와 완전 이분 그래프 K₂,₃ 은 n ≥ 3 과 n 을 뺄 수 없음을 보여 준다.
requires: [set, subset, function, finite-set, number-of-elements-is-unique, prime-number, well-ordering-principle, even-and-odd, graph, degree-and-handshake-lemma, subgraph, walk-and-path-in-a-graph, components-of-a-graph, cycle-in-a-graph, bipartite-graph, hamiltonian-cycle, hamiltonian-necessary-conditions, ore-theorem]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.14.2 Sufficient criteria: Ore and Dirac, Corollary 2.14.5 와 그 증명, p.69 (g.txt:3165–3178); 3.3.11 Hamiltonian paths and cycles, p.92 (4235–4247)"
    checked: original
    note: "Corollary 2.14.5 는 꼭짓점이 n ≥ 3 개이고 모든 꼭짓점 x 에서 deg x ≥ n/2 이면 hamc 가 있다고 진술하고, 증명은 아무 두 꼭짓점에서 deg x + deg y ≥ n/2 + n/2 = n 이므로 Ore 정리에서 나온다고 적는다. 이 사이트는 n/2 대신 2 deg_G(v) ≥ n 으로 적고, 양변의 2 를 약분하는 단계를 (1)로 둔다. 3.3.11 은 Ore 정리와 Dirac 정리가 다중그래프에서는 성립하지 않는다고 적는다. 변을 겹쳐 차수를 얼마든지 키워도 hamc 가 생기지 않을 수 있기 때문이다."
  - ref: guichard-combinatorics-and-graph-theory
    loc: "5.4 Bipartite Graphs, Corollary 5.4.3 의 증명 뒤 문단, p.104"
    checked: original
    note: "이 문단은 Hamilton cycle 이 있는 이분 그래프에서는 두 쪽의 꼭짓점 수가 같아 모든 차수가 n/2 이하이므로, Ore 조건이 모든 꼭짓점에서 d(v) = n/2 인 것과 같고 그런 이분 그래프는 완전 이분 그래프 K_{n/2,n/2} 뿐이라고 적는다. 확인 질문 '완전 이분 그래프 K₃,₃ 은 디랙 조건을 만족하는가?'는 그 n = 6 경우이다. 반례 '2deg ≥ n 을 2deg ≥ n − 1 로 줄일 수 없다'의 K_{2,3} 은 두 쪽의 꼭짓점 수가 달라 Hamilton cycle 이 없는 이분 그래프이다."
status: reviewed
review_note: "2026-12-15 자기 검토와 지휘자의 확인(경계값 반례, 출처 인용 대조). 독립 검토를 거치지 않았다."
added: 2026-12-15
---

:::statement
그래프, 꼭짓점, 인접은 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이며, 해밀턴 사이클은 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 것이고, 오레 조건은 [[ore-theorem|오레 정리]]의 것이다. 르베그 적분 강의의 디랙 측도와는 관계가 없는 이름이다.

$G = (V, E)$가 그래프이고 $n = |V|$라 하자. 모든 $v \in V$에서
$$
2 \deg_G(v) \ge n
$$
인 것을 **디랙 조건**(Dirac condition)이라 한다. 다음이 성립한다.

1. (디랙 조건이면 오레 조건) $G$가 디랙 조건을 만족하면, 서로 다르고 인접하지 않는 모든 두 꼭짓점 $u$, $v$에서 $\deg_G(u) + \deg_G(v) \ge n$이다.
2. (디랙 정리) $n \ge 3$이고 $G$가 디랙 조건을 만족하면 $G$에 해밀턴 사이클이 있다.

증명에서 정수의 계산과 순서에 관하여 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)을, 정수끼리의 합과 곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다.
:::

:::english
Graphs, vertices and adjacency are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degrees and the handshake lemma; Hamiltonian cycles are as in the entry on Hamiltonian cycles and paths; the Ore condition is as in the entry on Ore's theorem. The name has nothing to do with the Dirac measure of the Lebesgue integration course.

Let $G = (V, E)$ be a graph and $n = |V|$. The condition that
$$
2 \deg_G(v) \ge n
$$
for every $v \in V$ is called the **Dirac condition**. The following hold.

1. (The Dirac condition implies the Ore condition) If $G$ satisfies the Dirac condition, then $\deg_G(u) + \deg_G(v) \ge n$ for any two distinct non-adjacent vertices $u$, $v$.
2. (Dirac's theorem) If $n \ge 3$ and $G$ satisfies the Dirac condition, then $G$ has a Hamiltonian cycle.

In the proofs we use the accepted laws of integer arithmetic, (Z5)–(Z7) and (L1) of the entry on the well-ordering principle, and the accepted fact that sums and products of integers are integers.
:::

## 직관

오레 조건은 인접하지 않는 꼭짓점의 쌍마다 차수의 합을 따져야 하지만, 디랙 조건은 꼭짓점마다 차수 하나만 봅니다. 모든 꼭짓점의 차수가 꼭짓점 수의 절반 이상이면, 어느 두 꼭짓점을 골라도 차수의 합이 $n$ 이상이므로 오레 조건이 성립합니다. 그래서 디랙 정리는 오레 정리의 한 경우입니다. 차수를 하나씩 보는 대가로 조건은 더 강해집니다. 오레 조건은 만족하지만 디랙 조건은 만족하지 않는 그래프가 있습니다(아래 예시).

조건을 $\deg_G(v) \ge n/2$ 대신 $2\deg_G(v) \ge n$으로 쓴 것은 정수만으로 말하기 위해서입니다. 두 꼴은 같은 뜻입니다.

## 증명

:::idea
디랙 조건의 두 부등식을 더해 $2(\deg_G(u) + \deg_G(v)) \ge 2n$을 얻고, 양변의 $2$를 약분해 오레 조건을 얻는다. 그 뒤는 [[ore-theorem|오레 정리]]의 (6)이다.
:::

:::proof
**(1)의 증명.** $u$, $v$가 서로 다르고 인접하지 않는 꼭짓점이고 $x = \deg_G(u) + \deg_G(v)$라 하자. 디랙 조건의 두 부등식을 더하면 (Z7)과 (Z6)에 의해
$$
x + x = 2\deg_G(u) + 2\deg_G(v) \ge n + n
$$
이다. $x < n$이라 가정하자. (Z7)에 의해 $x + x < n + x$이고 $x + n < n + n$이므로 (Z6)에 의해 $x + x < n + n$이다. 이것은 앞의 부등식과 (L1)에 어긋난다. 따라서 $x < n$이 아니고, (Z5)에 의해 $x \ge n$이다.

**(2)의 증명.** (1)에 의해 $G$는 오레 조건을 만족하고 $n \ge 3$이므로 [[ore-theorem|오레 정리]]의 (6)에 의해 해밀턴 사이클이 있다.
:::

## 예시와 반례

:::example[가운데 꼭짓점이 있는 사각형]
$V = \{1, 2, 3, 4, 5\}$이고
$$
\begin{aligned}
E = \bigl\{ & \{1, 2\}, \{2, 3\}, \{3, 4\}, \{4, 1\}, \\
& \{1, 5\}, \{2, 5\}, \{3, 5\}, \{4, 5\} \bigr\}
\end{aligned}
$$
인 그래프는 꼭짓점 $1, 2, 3, 4$의 차수가 $3$이고 꼭짓점 $5$의 차수가 $4$입니다. $2 \cdot 3 = 6 \ge 5$이므로 디랙 조건이 성립하고, (2)에 의해 해밀턴 사이클이 있습니다. 실제로 $1, 2, 3, 5, 4, 1$이 해밀턴 사이클입니다.
:::

:::example[오레 조건은 만족하지만 디랙 조건은 만족하지 않는 그래프]
[[ore-theorem|오레 정리]]의 예시 '꼭짓점 다섯인 그래프에 오레 정리 쓰기'의 그래프는 꼭짓점 $5$의 차수가 $2$이고 $2 \cdot 2 = 4 < 5$이므로 디랙 조건을 만족하지 않습니다. 그래도 오레 조건을 만족하므로 해밀턴 사이클이 있습니다. (1)의 역은 성립하지 않습니다.
:::

:::counterexample[n ≥ 3 을 뺄 수 없다]
$K_2$는 꼭짓점이 $2$개이고 두 꼭짓점의 차수가 $1$이므로 $2 \cdot 1 \ge 2$, 곧 디랙 조건을 만족합니다. 그러나 [[hamiltonian-cycle|해밀턴 사이클과 해밀턴 경로]]의 (5)의 (ii)에 의해 해밀턴 사이클이 없습니다.
:::

:::counterexample[2deg ≥ n 을 2deg ≥ n − 1 로 줄일 수 없다]
완전 이분 그래프 $K_{2,3}$은 꼭짓점이 $5$개이고, [[bipartite-graph|이분 그래프]]의 (5)의 (ii)에 의해 꼭짓점의 차수는 $3$이거나 $2$입니다. 모든 꼭짓점에서 $2\deg_G(v) \ge 4 = n - 1$이지만, 두 쪽의 꼭짓점 수가 $2$와 $3$으로 달라서 [[hamiltonian-necessary-conditions|해밀턴 사이클의 필요조건]]의 (4)의 (i)에 의해 해밀턴 사이클이 없습니다.
:::

## 확인 질문

:::check[완전 이분 그래프 K₃,₃ 은 디랙 조건을 만족하는가?]
만족합니다. 꼭짓점이 $6$개이고 모든 꼭짓점의 차수가 $3$이므로 $2 \cdot 3 \ge 6$입니다. (2)에 의해 해밀턴 사이클이 있고, 예를 들어 $1, 4, 2, 5, 3, 6, 1$이 해밀턴 사이클입니다.
:::

:::check[디랙 조건을 만족하고 n ≥ 3 인 그래프에서 가장 작은 차수는 얼마 이상인가?]
$2$ 이상입니다. $n \ge 3$이면 $2\deg_G(v) \ge 3$이므로 $\deg_G(v) \le 1$일 수 없습니다. 이것은 해밀턴 사이클이 있을 때의 [[hamiltonian-necessary-conditions|해밀턴 사이클의 필요조건]]의 (3)의 (i)과 맞습니다.
:::
