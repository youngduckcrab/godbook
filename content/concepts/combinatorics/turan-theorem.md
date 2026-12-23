---
title: 투란 정리
title_en: Turán's Theorem
aliases: [투란의 정리, 서로 인접한 꼭짓점이 많지 않은 그래프의 변의 개수, Turán's theorem, extremal number of complete graphs]
kind: theorem
field: combinatorics
msc: ["05C35"]
level: undergrad
summary: 꼭짓점이 n 개이고 서로 인접한 꼭짓점 r + 1 개가 없는 그래프의 변은 투란 그래프의 변의 개수 t_r(n) 이하이고, 따라서 (r − 1)n²/(2r) 이하이다. 변이 가장 많은 그래프에서 서로 인접한 r 개의 꼭짓점을 떼는 강한 귀납으로 증명한다. 여그래프로 옮기면 n² ≤ α(G)(n + 2|E|) 가 된다.
requires: [set, subset, set-operations, even-and-odd, prime-number, well-ordering-principle, strong-induction, number-of-elements-is-unique, adding-or-removing-an-element, subset-of-finite-set, binomial-coefficient, sum-over-a-finite-set, double-counting, number-of-subsets-of-given-size, graph, subgraph, bipartite-graph, graph-homogeneous-set, mantel-theorem, turan-graph]
proof: full
sources:
  - ref: grinberg-introduction-to-graph-theory
    loc: "2.4.2 Mantel's theorem, Theorem 2.4.8, p. 24; 7.2 A weaker (but simpler) lower bound, Corollary 7.2.1, p. 326 과 증명, p. 328; 7.3 A proof of Turan's theorem, Theorem 7.3.1, pp. 329–330"
    checked: original
    note: "Theorem 2.4.8 과 7.3.1 은 (2)의 대우 꼴이고, (1)의 t_r(n) 꼴이 아니다. 출처는 카로–웨이 정리에서 얻은 Corollary 7.2.1(여기의 (4)와 같은 어림)을 여그래프에 써서 정리를 얻는다. 이 항목은 거꾸로 (2)를 여그래프에 써서 (4)를 얻는다. p. 24 는 r = 2 인 경우가 만텔 정리라고 적는다((5)). 같은 쪽의 Exercise 2.2 는 변이 적으면 서로 인접하지 않은 세 꼭짓점이 있다는 것으로, (4)처럼 여그래프로 옮긴 꼴이다."
  - ref: afp-ramsey-and-random-graphs
    loc: "turan, thys/Turans_Graph_Theorem/Turan.thy:671–738; clique_add_edges_max, thys/Turans_Graph_Theorem/Turan.thy:611–648; turan', thys/Turans_Graph_Theorem/Turan.thy:740–821"
    checked: original
    note: "서로 인접한 꼭짓점이 p 개 미만일 때의 (2)의 부등식(r = p − 1)이다. 671 은 Aigner 와 Ziegler 의 책에 실린 투란의 증명을 옮긴 것이라고 적는다. 증명은 서로 인접한 꼭짓점의 집합이 꼭 p − 1 개짜리까지 생기도록 변을 더하고, 그 집합 안의 변, 밖의 변, 둘을 잇는 변으로 나누는 강한 귀납이다. 이 항목의 (1)도 같은 나누기이고, 변을 하나씩 더하는 대신 변이 가장 많은 그래프를 잡으며, 어림의 끝을 t_r(n) 으로 둔다. turan' 은 같은 부등식의 줄인 증명으로, 변을 더하지 않고 그래프에 이미 있는 가장 큰 서로 인접한 꼭짓점의 집합으로 나눈 뒤 어림이 그 크기에 대하여 커진다는 것을 쓴다."
  - ref: mathlib4-ramsey-and-extremal
    loc: "not_cliqueFree_of_isTuranMaximal, Turan.lean:93–103; isTuranMaximal_iff_nonempty_iso_turanGraph, Turan.lean:290–294; CliqueFree.card_edgeFinset_le, Turan.lean:432–439"
    checked: original
    note: "card_edgeFinset_le 가 (1)이다. 출처는 변이 가장 많은 그래프가 투란 그래프와 동형이라는 유일성까지 증명하고, 인접하지 않은 꼭짓점의 관계가 동치관계라는 길로 간다. 이 항목은 유일성을 싣지 않는다. not_cliqueFree_of_isTuranMaximal 은 변이 가장 많은 그래프에 서로 인접한 r 개의 꼭짓점이 있다는 것이고, 이 항목의 증명의 첫 단계와 같은 논법(변 하나를 더한다)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프는 [[graph|그래프]]의 것이고, 서로 인접한 꼭짓점의 집합, $\omega(G)$, $\alpha(G)$, 여그래프 $\overline{G}$는 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]], 투란 그래프 $T_r(n)$과 그 변의 개수 $t_r(n)$은 [[turan-graph|투란 그래프]], 그래프의 삼각형은 [[mantel-theorem|만텔 정리]]의 것이다. 원소의 개수 $|A|$는 [[number-of-elements-is-unique]]의 것이다.

아래에서 $G = (V, E)$는 그래프이고 $n = |V|$이며 $r$은 자연수이다. 다음이 성립한다.

1. (**투란 정리**, Turán's theorem) $\omega(G) \le r$이면 $|E| \le t_r(n)$이다. 곧 $|E| > t_r(n)$이면 $G$에는 원소가 $r + 1$개인 서로 인접한 꼭짓점의 집합이 있다.
2. (나눗셈 없는 어림) $\omega(G) \le r$이면 $2r \cdot |E| \le (r - 1)n^2$이다. 곧 $2r \cdot |E| > (r - 1)n^2$이면 $G$에는 원소가 $r + 1$개인 서로 인접한 꼭짓점의 집합이 있다.
3. (가장 큰 수) 꼭짓점이 $n$개이고 $\omega \le r$인 그래프의 변의 개수 가운데 가장 큰 것은 정확히 $t_r(n)$이고, $T_r(n)$이 이 수에 닿는다.
4. (안정집합의 꼴) $n^2 \le \alpha(G) \cdot (n + 2|E|)$이다.
5. (만텔 정리와의 관계) $\omega(G) \le 2$인 것은 정확히 $G$에 삼각형이 없을 때이다. $r = 2$이면 (1)과 (2)는 [[mantel-theorem|만텔 정리]]의 (2)와 같은 말이다.

이 항목은 (3)의 수에 닿는 그래프가 $T_r(n)$과 동형인 것뿐인지는 다루지 않는다. 증명에서 정수의 계산과 순서에 관하여 [[prime-number]]의 (Z1)과 [[well-ordering-principle]]의 진술에서 받아들인 계산 법칙, (Z5)–(Z7), (L1)–(L3)을, 정수끼리의 합·차·곱이 정수라는 것은 [[even-and-odd]]에서 받아들인 사실을 쓴다. $n^2$은 $n \cdot n$이다.
:::

:::english
Graphs are as in the entry on graphs; sets of mutually adjacent vertices, $\omega(G)$, $\alpha(G)$ and the complement $\overline{G}$ are as in the entry on homogeneous sets and the numbers $\omega(G)$ and $\alpha(G)$, Turán graphs $T_r(n)$ and their numbers of edges $t_r(n)$ are as in the entry on Turán graphs, and triangles in a graph are as in the entry on Mantel's theorem. The number of elements $|A|$ is as in the entry on its uniqueness.

Below, $G = (V, E)$ is a graph, $n = |V|$ and $r$ is a natural number. The following hold.

1. (**Turán's theorem**) If $\omega(G) \le r$, then $|E| \le t_r(n)$. That is, if $|E| > t_r(n)$, then $G$ has a set of $r + 1$ mutually adjacent vertices.
2. (A bound without division) If $\omega(G) \le r$, then $2r \cdot |E| \le (r - 1)n^2$. That is, if $2r \cdot |E| > (r - 1)n^2$, then $G$ has a set of $r + 1$ mutually adjacent vertices.
3. (The largest number) The largest number of edges of a graph with $n$ vertices and $\omega \le r$ is exactly $t_r(n)$, and $T_r(n)$ attains it.
4. (The form for stable sets) $n^2 \le \alpha(G) \cdot (n + 2|E|)$.
5. (Relation to Mantel's theorem) $\omega(G) \le 2$ if and only if $G$ has no triangle. If $r = 2$, (1) and (2) say the same as (2) of the entry on Mantel's theorem.

This entry does not treat the question whether the graphs attaining the number in (3) are only those isomorphic to $T_r(n)$. In the proofs we use, for the arithmetic and order of integers, (Z1) of the entry on prime numbers and the arithmetic rules, (Z5)–(Z7) and (L1)–(L3) accepted in the statement of the well-ordering principle; that sums, differences and products of integers are integers is the fact accepted in the entry on even and odd numbers. We write $n^2$ for $n \cdot n$.
:::

## 직관

만텔 정리는 서로 인접한 세 꼭짓점을 피할 때 변이 몇 개까지 되는지 답했습니다. 투란 정리는 서로 인접한 $r + 1$개를 피할 때의 답입니다. 꼭짓점을 $r$편으로 고르게 나누고 다른 편끼리 모두 잇는 것이 가장 좋습니다.

증명은 투란 그래프의 점화식을 그대로 따라갑니다. $T_r(n)$에서 처음 $r$개의 꼭짓점을 떼면 그 안의 변 $C(r, 2)$개, 나머지 꼭짓점마다 $r - 1$개, 그리고 $T_r(n - r)$의 변이 남았습니다. 일반 그래프에서도 서로 인접한 $r$개의 꼭짓점 $A$를 떼어 봅니다. $A$ 밖의 꼭짓점이 $A$의 $r$개 모두와 인접하면 서로 인접한 $r + 1$개가 생기므로 많아야 $r - 1$개와 인접합니다. 나머지 꼭짓점들 안의 변은 귀납 가정이 어림해 줍니다. 세 수가 모두 점화식의 항 이하입니다.

그런 $A$가 없는 그래프도 있습니다. 변이 하나도 없는 그래프가 그렇습니다. 그래서 처음부터 변이 가장 많은 그래프를 잡습니다. 변을 하나 더하면 서로 인접한 꼭짓점의 수는 많아야 $1$ 늘어나므로, 꼭짓점이 $r$개보다 많을 때 변이 가장 많은 그래프에는 서로 인접한 $r$개가 반드시 있습니다.

## 증명

:::idea
(1)은 $r$을 정하고 $n$에 대한 강한 귀납으로 증명한다. $n \le r$이면 변이 $C(n, 2)$개 이하이다. $n > r$이면 $V$ 위의 $\omega \le r$인 그래프 가운데 변이 가장 많은 $H$를 잡아 $\omega(H) = r$임을 보이고, 서로 인접한 $r$개의 꼭짓점을 떼어 투란 그래프의 점화식과 견준다. (4)는 (2)를 여그래프에 쓴다.
:::

:::hint
$\omega(H) < r < n$이면 $H$는 완전그래프가 아닙니다. 인접하지 않은 두 꼭짓점을 이으면 $\omega$는 얼마까지 커질까요?
:::

:::proof
$|\mathscr{P}_2(V)| = C(n, 2)$이다([[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)).

**(1)의 증명.** $r$을 정한다. 자연수 $n$에 대한 명제 $Q_n$을 "꼭짓점이 $n$개이고 $\omega(G) \le r$인 모든 그래프 $G = (V, E)$에서 $|E| \le t_r(n)$이다"로 두고 [[strong-induction|강한 귀납법]]의 두 단계를 $n \le r$인 경우와 $n > r$인 경우로 나누어 보인다.

$n \le r$이면 $E \subseteq \mathscr{P}_2(V)$이므로 [[subset-of-finite-set|유한집합의 부분집합]]의 1과 [[turan-graph|투란 그래프]]의 (4)의 (i)에 의해 $|E| \le C(n, 2) = t_r(n)$이다.

$n > r$이고 $n$보다 작은 모든 자연수에서 명제가 참이라 하자. $G = (V, E)$가 꼭짓점이 $n$개이고 $\omega(G) \le r$인 그래프라 하자. 꼭짓점 집합이 $V$이고 $\omega \le r$인 그래프의 변의 개수 전체의 집합은 $|E|$를 원소로 갖고 $C(n, 2)$로 위로 유계이므로, [[well-ordering-principle|정렬 원리]]의 4에 의해 최대 원소 $M$을 갖는다. 변이 $M$개인 그런 그래프 $H = (V, E_H)$를 하나 잡는다. $|E| \le M$이므로 $M \le t_r(n)$을 보이면 된다.

(가) $\omega(H) = r$이다. $\omega(H) \le r - 1$이라 하자. $\omega(H) < n$이므로 [[graph-homogeneous-set|동질 부분집합과 ω(G), α(G)]]의 (1)의 (iv)에 의해 $H$는 완전그래프가 아니고, $H$에서 인접하지 않은 서로 다른 두 꼭짓점 $u$, $v$가 있다. $e = \{u, v\}$라 하고 $H + e$를 보자. $S$가 $H + e$의 서로 인접한 꼭짓점의 집합이면 $S - \{u\}$의 서로 다른 두 원소를 잇는 $H + e$의 변은 $e$가 아니므로 $S - \{u\}$는 $H$의 서로 인접한 꼭짓점의 집합이고, [[adding-or-removing-an-element|원소 하나를 더하거나 빼기]]의 (b)에 의해 $|S| \le |S - \{u\}| + 1 \le \omega(H) + 1 \le r$이다. 따라서 $\omega(H + e) \le r$인데, [[subgraph|부분그래프]]의 (5)의 (iii)에 의해 $H + e$의 변은 $M + 1$개이므로 $M$이 최대라는 것에 어긋난다.

(가)에 의해 원소가 $r$개인 $H$의 서로 인접한 꼭짓점의 집합 $A$가 있다. $B = V - A$라 하면 [[sum-over-a-finite-set|유한집합 위의 합]]의 (5)의 (i)에 의해 $|B| = n - r \ge 1$이다. $H$의 변은 $A$의 부분집합인 것, $B$의 부분집합인 것, $A$와 $B$에서 한 원소씩 갖는 것의 서로소인 세 종류로 나뉜다.

- $A$의 부분집합인 변은 $|\mathscr{P}_2(A)| = C(r, 2)$개이다.
- $y \in B$라 하자. $y$가 $A$의 원소 모두와 인접하면 $A \cup \{y\}$는 원소가 $r + 1$개인 서로 인접한 꼭짓점의 집합이 되어 $\omega(H) \le r$에 어긋난다. 따라서 $y$와 인접한 $A$의 원소는 유한집합의 부분집합의 2에 의해 $r - 1$개 이하이다. 셋째 종류의 변은 $\{x, y\} \in E_H$인 쌍 $(x, y) \in A \times B$와 하나씩 짝지어지므로, [[double-counting|두 가지로 세기]]의 (2)와 유한집합 위의 합의 (4)의 (ii), (iv)에 의해 $(r - 1)(n - r)$개 이하이다.
- $B$의 부분집합인 변은 유도 부분그래프 $H[B]$의 변이다. 동질 부분집합과 ω(G), α(G)의 (4)의 (ii)에 의해 $\omega(H[B]) \le \omega(H) \le r$이고 $1 \le n - r < n$이므로, 귀납 가정에 의해 $t_r(n - r)$개 이하이다.

투란 그래프의 (4)의 (ii)에 의해
$$
\begin{aligned}
M \le {} &C(r, 2) + (r - 1)(n - r) \\
&+ t_r(n - r) = t_r(n)
\end{aligned}
$$
이다. 둘째 문장은 동질 부분집합과 ω(G), α(G)의 (1)의 (iii)에 의해 첫 문장의 대우이다.

**(2)의 증명.** (1)과 투란 그래프의 (5)에 의해 $2r \cdot |E| \le 2r \cdot t_r(n) \le (r - 1)n^2$이다. 둘째 문장은 그 대우이다.

**(3)의 증명.** 투란 그래프의 (1)과 (3)에 의해 $T_r(n)$은 꼭짓점이 $n$개이고 $\omega(T_r(n)) \le r$이며 변이 $t_r(n)$개이다. (1)과 함께 얻는다.

**(4)의 증명.** $a = \alpha(G)$라 하면 동질 부분집합과 ω(G), α(G)의 (1)의 (ii)에 의해 $a \ge 1$이고, (3)에 의해 $\omega(\overline{G}) = a$이다. $\overline{G}$의 변 집합은 $\mathscr{P}_2(V) - E$이므로 변은 $C(n, 2) - |E|$개이고(유한집합 위의 합의 (5)의 (i)), [[binomial-coefficient|이항계수]]의 (4)와 (2)에 의해 $2 \cdot C(n, 2) = n(n - 1)$이다. $r = a$로 하여 (2)를 $\overline{G}$에 쓰면
$$
\begin{aligned}
&a \bigl(n(n - 1) - 2|E|\bigr) \\
&\quad \le (a - 1)n^2 = an^2 - n^2
\end{aligned}
$$
이다. 왼쪽은 $an^2 - a(n + 2|E|)$이므로 $n^2 \le a(n + 2|E|)$이다.

**(5)의 증명.** 삼각형은 원소가 $3$개인 서로 인접한 꼭짓점의 집합이므로, 동질 부분집합과 ω(G), α(G)의 (1)의 (iii)에 의해 삼각형이 있는 것은 $3 \le \omega(G)$인 것과 같다. $r = 2$이면 (2)는 $4|E| \le n^2$이고, 투란 그래프의 (6)에 의해 (1)의 수는 $n = 2m$일 때 $m^2$, $n = 2m + 1$일 때 $m(m + 1)$이다.
:::

## 예시와 반례

:::example[꼭짓점 다섯인 그래프]
꼭짓점이 $5$개인 그래프를 봅시다. 삼각형이 없으면 변은 $t_2(5) = 6$개 이하이고, 서로 인접한 네 꼭짓점이 없으면 $t_3(5)$개 이하입니다. $T_3(5)$의 편은 $\{1, 4\}$, $\{2, 5\}$, $\{3\}$이고, 두 꼭짓점의 쌍 $10$개 가운데 같은 편인 $\{1, 4\}$와 $\{2, 5\}$만 빠지므로 $t_3(5) = 8$입니다. 따라서 꼭짓점이 $5$개이고 변이 $9$개인 그래프에는 서로 인접한 네 꼭짓점이 있습니다.
:::

:::counterexample[나눗셈 없는 어림이 한 개 더 허락하는 경우]
(2)의 어림을 만족하는 가장 큰 정수가 늘 $t_r(n)$인 것은 아닙니다. $r = 8$, $n = 12$이면 (2)는 $16|E| \le 7 \cdot 144 = 1008$, 곧 $|E| \le 63$입니다. 그런데 [[turan-graph|투란 그래프]]의 (5)에서 $12$를 $8$로 나눈 나머지가 $4$이므로 $16 \cdot t_8(12) = 1008 - 16$이고 $t_8(12) = 62$입니다. 변이 $63$개이면 (1)에 의해 서로 인접한 아홉 꼭짓점이 있습니다.
:::

## 확인 질문

:::check[변이 없는 그래프에서 (4)는 무엇을 말하는가?]
$\alpha(G) = n$이고 $|E| = 0$이므로 $n^2 \le n \cdot n$이고 등호가 성립합니다. 완전그래프에서도 $\alpha(G) = 1$이고 $2|E| = n(n - 1)$이므로 $n^2 \le 1 \cdot n^2$이고 등호가 성립합니다.
:::

:::check[(1)의 증명에서 G 에서 바로 서로 인접한 r 개의 꼭짓점을 떼지 않고 변이 가장 많은 H 를 잡은 까닭은 무엇인가?]
$G$에는 서로 인접한 $r$개의 꼭짓점이 없을 수 있기 때문입니다. 예를 들어 $r = 3$이고 $G$가 $\{1, 2\}$와 $\{3, 4\}$ 위의 [[bipartite-graph|완전 이분 그래프]]이면 $\omega(G) = 2$입니다. 이때 $H$는 꼭짓점이 $4$개이고 $\omega(H) = 3$, 변이 $5$개인 그래프입니다.
:::
