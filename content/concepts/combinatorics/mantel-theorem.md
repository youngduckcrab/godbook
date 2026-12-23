---
title: 만텔 정리
title_en: Mantel's Theorem
aliases: [삼각형이 없는 그래프의 변의 개수, 그래프의 삼각형, Mantel's theorem, triangle-free graph, triangle in a graph]
kind: theorem
field: combinatorics
msc: ["05C35"]
level: undergrad
summary: 서로 인접한 세 꼭짓점(삼각형)이 없는 그래프는 꼭짓점이 n 개일 때 변이 n²/4 개 이하이다. n = 2m 이면 많아야 m² 개, n = 2m + 1 이면 많아야 m(m + 1) 개이고, 꼭짓점을 되도록 똑같이 둘로 나눈 완전 이분 그래프가 이 수에 닿는다. 한 변의 두 끝을 지우는 강한 귀납으로 증명한다.
requires: [set, subset, set-operations, even-and-odd, prime-number, well-ordering-principle, strong-induction, number-of-elements-is-unique, subset-of-finite-set, sum-over-a-finite-set, graph, degree-and-handshake-lemma, subgraph, bipartite-graph]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.3 A first fact: The Ramsey number R(3, 3) = 6, Definition 2.3.2, p. 15, Example 2.3.3 (c), p. 16; 2.4.2 Mantel's theorem, Theorem 2.4.6 과 Example 2.4.7, p. 22, 증명 pp. 22–23, 증명 뒤의 문단 pp. 23–24; Theorem 2.4.8 과 Exercise 2.3, p. 24; Remark 2.4.9, Exercise 2.4, Remark 2.4.10, p. 25"
    checked: original
    note: "Definition 2.3.2 (a)는 삼각형을 서로 인접한 세 꼭짓점의 집합으로 정의하고, 이 항목의 정의도 같다. Example 2.3.3 (c)는 예시 '꼭짓점 다섯을 차례로 이은 그래프'와 같은 그래프이고, 출처는 삼각형도 서로 인접하지 않은 세 꼭짓점도 없다는 것을 말하려고 든다. Theorem 2.4.6 은 변이 n²/4 개보다 많으면 삼각형이 있다는 대우 꼴이다. 출처의 증명도 꼭짓점의 개수에 대한 강한 귀납이고, 변 vw 를 잡아 변을 세 색으로 나눈다: vw 하나, v 와 w 가운데 하나만 품는 변 많아야 n − 2 개, 나머지 변. 이 항목은 같은 셈을 두 끝의 차수의 합이 n 이하라는 (1)과 꼭짓점을 지운 그래프의 변의 개수로 적는다. 출처의 귀납 단계는 꼭짓점이 n − 2 개인 그래프를 쓰는데 n = 2 인 경우를 따로 말하지 않는다. 이 항목은 n = 1 과 n = 2 를 기초 단계로 둔다. pp. 23–24 는 n 이 짝수이면 홀짝이 다른 두 수를 이은 그래프가 등호를 만족하고, 홀수이면 변이 (n² − 1)/4 개라고 적는다((3)). Example 2.4.7 은 꼭짓점 여섯, 변 아홉인 그래프이고, 홀짝이 다른 두 수를 이은 것이라 (3)에서 m = 3 인 경우이다. Exercise 2.4 의 힌트는 변 vw 를 품는 삼각형이 deg v + deg w − n 개 이상이라는 것이고, 삼각형이 없으면 (1)의 부등식이 된다. Exercise 2.3 은 모든 변을 변이나 삼각형 n²/4 개 이하로 덮을 수 있다는 것이고, Remark 2.4.9 는 그것이 만텔 정리를 품는다고 적는다. Remark 2.4.10 은 Exercise 2.4 를 문–모저 부등식(Moon–Moser inequality)이라 부르고 그것에서도 만텔 정리가 나온다고 적는다."
  - ref: mathlib4-ramsey-and-extremal
    loc: "turanNumber_two, Turan.lean:406–410"
    checked: original
    note: "투란 그래프의 변의 개수의 r = 2 인 경우가 n² 을 4 로 나눈 몫과 같다는 보조정리이다. (2)의 두 수 m² 과 m(m + 1) 이 그 몫이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 인접, 이웃 집합 $\Gamma_G(v)$, 완전그래프는 [[graph|그래프]]의 것이고, 차수 $\deg_G(v)$는 [[degree-and-handshake-lemma|차수와 악수 보조정리]], 완전 이분 그래프는 [[bipartite-graph|이분 그래프]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

**그래프의 삼각형.** $G = (V, E)$가 그래프라 하자. $V$의 부분집합 $T$가 $G$의 **삼각형**(triangle)인 것은 정확히 $T$가 원소를 $3$개 갖고 $T$의 서로 다른 두 원소가 모두 $G$에서 인접할 때이다. 여기서 삼각형은 꼭짓점의 집합이고 평면의 도형이 아니다.

아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이다.

1. (변의 두 끝의 차수) $G$에 삼각형이 없고 $\{u, v\} \in E$이면 $\Gamma_G(u) \cap \Gamma_G(v) = \emptyset$이고 $\deg_G(u) + \deg_G(v) \le n$이다.
2. (**만텔 정리**, Mantel's theorem) $G$에 삼각형이 없으면 $4|E| \le n^2$이다. 따라서 $4|E| > n^2$인 그래프에는 삼각형이 있다. 또 $m$이 $0$ 이상인 정수이고 $G$에 삼각형이 없으면 다음이 성립한다.
   - (i) $n = 2m$이면 $|E| \le m^2$이다.
   - (ii) $n = 2m + 1$이면 $|E| \le m(m + 1)$이다.
3. (수가 닿는 그래프) 완전 이분 그래프에는 삼각형이 없다. $m \ge 1$이고 $|A| = |B| = m$인 서로소인 두 집합 $A$, $B$ 위의 완전 이분 그래프는 꼭짓점이 $2m$개, 변이 $m^2$개이다. $m \ge 0$이고 $|A| = m$, $|B| = m + 1$이면 꼭짓점이 $2m + 1$개, 변이 $m(m + 1)$개이다. 곧 (2)의 (i), (ii)의 수는 더 작은 수로 바꿀 수 없다.

증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1), (Z3)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)을, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. $n^2$은 $n \cdot n$이다.
:::

:::english
Graphs, adjacency, neighbourhoods $\Gamma_G(v)$ and complete graphs are as in the entry on graphs; the degree $\deg_G(v)$ is as in the entry on degree and the handshake lemma, and complete bipartite graphs are as in the entry on bipartite graphs. The number of elements $|A|$ is as in the entry on its uniqueness.

**Triangles in a graph.** Let $G = (V, E)$ be a graph. A subset $T$ of $V$ is a **triangle** of $G$ if and only if $T$ has $3$ elements and any two distinct elements of $T$ are adjacent in $G$. Here a triangle is a set of vertices, not a figure in the plane.

Below, $G = (V, E)$ is a graph and $n = |V|$.

1. (Degrees of the two ends of an edge) If $G$ has no triangle and $\{u, v\} \in E$, then $\Gamma_G(u) \cap \Gamma_G(v) = \emptyset$ and $\deg_G(u) + \deg_G(v) \le n$.
2. (**Mantel's theorem**) If $G$ has no triangle, then $4|E| \le n^2$. Hence a graph with $4|E| > n^2$ has a triangle. Moreover, if $m$ is an integer with $m \ge 0$ and $G$ has no triangle, the following hold.
   - (i) If $n = 2m$, then $|E| \le m^2$.
   - (ii) If $n = 2m + 1$, then $|E| \le m(m + 1)$.
3. (Graphs attaining the numbers) A complete bipartite graph has no triangle. If $m \ge 1$, the complete bipartite graph on two disjoint sets $A$, $B$ with $|A| = |B| = m$ has $2m$ vertices and $m^2$ edges. If $m \ge 0$, $|A| = m$ and $|B| = m + 1$, it has $2m + 1$ vertices and $m(m + 1)$ edges. That is, the numbers in (i) and (ii) of (2) cannot be replaced by smaller ones.

In the proofs we use, for the arithmetic and order of integers, (Z1) and (Z3) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L1) accepted in the statement of the well-ordering principle; that sums, differences and products of integers are integers is the fact accepted in the entry on even and odd numbers. We write $n^2$ for $n \cdot n$.
:::

## 직관

삼각형을 만들지 않으면서 변을 되도록 많이 그리고 싶다고 합시다. 꼭짓점을 두 편으로 나누고 다른 편끼리만 모두 이으면 삼각형이 생기지 않습니다. 세 꼭짓점 가운데 둘은 같은 편이기 때문입니다. 두 편의 크기를 되도록 같게 하면 변이 약 $n^2/4$개입니다. 만텔 정리는 어떤 방법을 써도 이보다 많은 변을 그릴 수 없다고 말합니다.

증명의 핵심은 변 하나를 보는 것입니다. $u$와 $v$가 인접하면 공통의 이웃이 없어야 합니다. 그래서 두 꼭짓점의 이웃을 더해도 전체 꼭짓점의 수를 넘지 않습니다. 두 꼭짓점을 지우면 변은 많아야 $n - 1$개 사라지고, 꼭짓점이 $n - 2$개인 더 작은 문제가 남습니다. $n^2/4$에서 $(n - 2)^2/4$를 빼면 꼭 $n - 1$입니다.

## 증명

:::idea
(1)은 두 이웃 집합이 서로소이므로 크기의 합이 $n$ 이하라는 것이다. (2)는 $n$에 대한 강한 귀납이다. 변 $\{u, v\}$의 두 끝을 차례로 지우고 (1)로 지워진 변의 개수를 어림한다. (3)은 완전 이분 그래프의 이분할로 확인한다.
:::

:::hint
$u$를 지우면 변이 $\deg_G(u)$개 줄고, 그다음 $v$를 지울 때는 변 $\{u, v\}$가 이미 지워졌으므로 $\deg_G(v) - 1$개 줄어듭니다.
:::

:::proof
**(1)의 증명.** $w \in \Gamma_G(u) \cap \Gamma_G(v)$라 하자. [[graph|그래프]]의 (2)의 (i)에 의해 인접한 두 꼭짓점은 서로 다르므로 $u$, $v$, $w$는 서로 다르고, $\{u, v, w\}$는 서로 인접한 세 꼭짓점의 집합, 곧 삼각형이다. $G$에 삼각형이 없으므로 그런 $w$는 없다. 따라서 $\Gamma_G(u)$와 $\Gamma_G(v)$는 $V$의 서로소인 두 부분집합이고, [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i), [[subset-of-finite-set|유한집합의 부분집합]]의 1, [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (1)에 의해
$$
\begin{aligned}
&\deg_G(u) + \deg_G(v) \\
&\quad = |\Gamma_G(u) \cup \Gamma_G(v)| \le n
\end{aligned}
$$
이다.

**(2)의 증명.** 자연수 $n$에 대한 명제 $Q_n$을 "꼭짓점이 $n$개이고 삼각형이 없는 모든 그래프 $(V, E)$에서 $4|E| \le n^2$이다"로 두고 [[strong-induction|강한 귀납법]]으로 증명한다. 기초 단계는 $n = 1$과 $n = 2$이다.

$n = 1$이면 [[graph|그래프]]의 (3)에 의해 $E = \emptyset$이고 $0 \le 1$이다. $n = 2$이면 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (5)에 의해 $2|E| \le 2$이므로 $4|E| \le 4 = n^2$이다.

$n \ge 3$이고 $n$보다 작은 모든 자연수에서 명제가 참이라 하자. $G = (V, E)$가 꼭짓점이 $n$개이고 삼각형이 없는 그래프라 하자. $E = \emptyset$이면 $0 \le n^2$이다. $E \ne \emptyset$이면 변 $\{u, v\} \in E$를 하나 잡는다. $n \ge 3$이므로 $V \ne \{u\}$이고, [[subgraph|부분그래프]]의 (6)에 의해 $G_1 = G - u$는 꼭짓점이 $n - 1$개, 변이 $|E| - \deg_G(u)$개이고, $v \in \Gamma_G(u)$이므로 $\deg_{G_1}(v) = \deg_G(v) - 1$이다. $n - 1 \ge 2$이므로 $G_1$의 꼭짓점 집합은 $\{v\}$가 아니고, 같은 (6)에 의해 $G_2 = G_1 - v$는 꼭짓점이 $n - 2$개이고 그 변의 개수는
$$
\begin{aligned}
e_2 = {} &|E| - \deg_G(u) \\
&- \bigl(\deg_G(v) - 1\bigr)
\end{aligned}
$$
이다. 부분그래프의 (2)의 (i), (iv)에 의해 $G_2$는 $G$의 부분그래프이므로 $G_2$에서 인접한 두 꼭짓점은 $G$에서도 인접하고, 따라서 $G_2$에도 삼각형이 없다. $1 \le n - 2 < n$이므로 귀납 가정에 의해 $4 e_2 \le (n - 2)^2$이다. (1)과 함께
$$
\begin{aligned}
4|E| = {} &4 e_2 - 4 \\
&+ 4\bigl(\deg_G(u) + \deg_G(v)\bigr) \\
\le {} &(n - 2)^2 + 4n - 4 = n^2
\end{aligned}
$$
이다. 이로써 $Q_n$이 모든 자연수 $n$에서 참이다. 둘째 문장은 그 대우이다.

(i) $n = 2m$이라 하자. $|E| > m^2$이면 (Z1)에 의해 $|E| \ge m^2 + 1$이고 $4|E| \ge 4m^2 + 4 > n^2$이 되어 어긋난다.

(ii) $n = 2m + 1$이라 하자. $n^2 = 4m(m + 1) + 1$이다. $|E| > m(m + 1)$이면 $4|E| \ge 4m(m + 1) + 4 > n^2$이 되어 어긋난다.

**(3)의 증명.** $A$, $B$가 서로소인 유한집합이고 $A \cup B \ne \emptyset$이라 하자. [[bipartite-graph|이분 그래프]]의 (5)의 (ii)에 의해 $(A, B)$는 $A$와 $B$ 위의 완전 이분 그래프의 이분할이고 변은 $|A| \cdot |B|$개이다. $T$가 원소를 $3$개 갖는 $A \cup B$의 부분집합이라 하자. $T \cap A$와 $T \cap B$는 서로소이고 합집합이 $T$이므로 유한집합 위의 합의 (5)의 (i)에 의해 원소의 개수의 합이 $3$이고, 둘 다 원소가 $1$개 이하일 수는 없다. 따라서 둘 가운데 하나는 서로 다른 두 원소 $x$, $y$를 갖고, $\{x, y\}$는 $A$나 $B$의 부분집합이므로 이분 그래프의 (1)에 의해 변이 아니다. 곧 $T$는 삼각형이 아니다. 꼭짓점의 개수는 $|A \cup B| = |A| + |B|$이므로, $|A| = |B| = m \ge 1$이면 $2m$이고 $|A| = m$, $|B| = m + 1$이면 $2m + 1$이다. 변의 개수는 각각 $m^2$과 $m(m + 1)$이다.
:::

## 예시와 반례

:::example[꼭짓점 다섯을 차례로 이은 그래프]
$V = \{1, 2, 3, 4, 5\}$이고 변이 $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 5\}$, $\{5, 1\}$인 그래프에는 삼각형이 없습니다. $1$의 이웃 $2$와 $5$가 인접하지 않고, 다른 꼭짓점에서도 마찬가지이기 때문입니다. 변은 $5$개이고, $n = 2 \cdot 2 + 1$이므로 (2)의 (ii)가 주는 수는 $2 \cdot 3 = 6$입니다. 이 그래프는 상한에 닿지 않지만, 변을 하나 더하면 삼각형이 생깁니다. 예를 들어 $\{1, 3\}$을 더하면 $\{1, 2, 3\}$이 삼각형입니다. 변을 더할 수 없다는 것과 변이 가장 많다는 것은 다른 말입니다. 변이 $6$개인 그래프는 $\{1, 2\}$와 $\{3, 4, 5\}$ 위의 완전 이분 그래프입니다.
:::

:::counterexample[변이 셋뿐인데 삼각형이 있는 그래프]
(2)의 역은 성립하지 않습니다. $V = \{1, 2, 3, 4\}$이고 변이 $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$인 그래프는 $4|E| = 12 \le 16 = n^2$이지만 $\{1, 2, 3\}$이 삼각형입니다. 변이 적다고 삼각형이 없는 것은 아닙니다.
:::

## 확인 질문

:::check[꼭짓점이 7 개이고 변이 13 개인 그래프에는 삼각형이 있는가?]
있습니다. $4 \cdot 13 = 52 > 49 = 7^2$이므로 (2)에 의해 삼각형이 있습니다. 변이 $12$개이면 그렇게 말할 수 없습니다. 원소가 $3$개, $4$개인 두 집합 위의 완전 이분 그래프는 변이 $12$개이고 삼각형이 없습니다.
:::

:::check[(2)의 증명에서 삼각형이 없다는 가정은 어디에 쓰였는가?]
두 곳입니다. 변 $\{u, v\}$의 두 끝의 차수의 합이 $n$ 이하라는 (1)에 쓰였고, 꼭짓점 둘을 지운 그래프에도 삼각형이 없어서 귀납 가정을 쓸 수 있다는 데에 쓰였습니다. 꼭짓점이 $4$개인 완전그래프에서는 $n = 4$이고 두 꼭짓점의 차수의 합이 $6$이어서 (1)의 결론이 성립하지 않습니다.
:::
