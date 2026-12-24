---
title: 우정 정리
title_en: The Friendship Theorem
aliases: [에르되시–레니–쇼시 정리, 바람개비 그래프, friendship theorem, windmill graph, friendship graph]
kind: theorem
field: combinatorics
msc: ["05C50", "05C75", "05E30"]
level: undergrad
summary: 서로 다른 어느 두 꼭짓점도 공통 이웃을 정확히 하나 갖는 그래프에는 다른 모든 꼭짓점과 인접한 꼭짓점이 있다는 것을 증명한다. 이런 그래프는 한 꼭짓점을 나누어 갖는 삼각형들로 된 바람개비 그래프뿐이다. 그런 꼭짓점이 없다면 그래프가 강한 정칙이 되고, 고윳값의 겹침이 정수라는 것에 어긋난다.
requires: [set-operations, function, injective-surjective-bijective, finite-set, number-of-elements-is-unique, partition, real-number-arithmetic, order-properties-of-reals, square-root-exists, divisibility, sum-over-a-finite-set, graph, degree-and-handshake-lemma, adjacency-matrix-and-walks, strongly-regular-graph, eigenvalues-of-strongly-regular-graphs]
proof: full
sources:
  - ref: sason-strongly-regular-friendship
    loc: "3.1절 The friendship theorem, Theorem 3.1 과 Remark 3.1, p.8, Figure 1, p.9; 3.2절의 정칙이라는 것의 증명, pp.9–10; 3.3절, pp.11–12; 3.4절 Remark 3.2, p.12"
    checked: original
    note: "Theorem 3.1 이 이 항목의 (1)과 (2)이다. 그래프가 정칙이라는 이 항목의 증명은 pp.9–10 의 것과 같은 길이고, 정칙인 경우의 모순은 3.3절처럼 겹침이 정수라는 조건에서 얻는다. 출처는 그 뒤의 3.2절에서 로바스의 세타 수로도 모순을 얻는다. 출처는 k = 2 이면 그래프가 꼭짓점 셋의 완전그래프라고 적고, 이 항목은 매개변수의 관계에서 n = 3 을 얻는다. 꼭짓점의 수가 홀수라는 것과 변의 수가 꼭짓점의 수에서 1 을 뺀 것의 3/2 배라는 것은 Remark 3.2 에 있고, 이 항목의 (3)이다. 무한 그래프에 관한 말은 Remark 3.1 에 있다. 3.3절은 매개변수의 관계만으로는 아직 모순이 아니라고 적고, 예시 '세기만으로는 막히지 않는 차수'와 같은 말이다. Remark 3.2 는 이 그래프들을 길이 4인 사이클이 없는 그래프와 견주며, 그것이 반례 '공통 이웃이 많아야 하나라고만 하면'의 조건이다."
  - ref: nica-spectral-graph-theory
    loc: "9절 가운데 Two applications, Theorem 9.16, p.56, 그 증명과 Notes, p.57; 1절의 바람개비 그래프의 그림, p.5"
    checked: original
    note: "Theorem 9.16 이 이 항목의 (2)의 한 방향이다. 출처는 정칙인 경우를 강한 정칙 그래프의 고윳값으로 먼저 다루고, 정칙이 아닌 경우에 차수가 다른 인접한 두 꼭짓점에서 출발해 모두와 인접한 꼭짓점을 얻는다. 인접하지 않은 두 꼭짓점의 차수가 같다는 것은 이 항목과 같은 단사로 보인다. Notes 는 이 정리를 에르되시, 레니, 쇼시의 1966년 논문에 돌린다. 증명은 꼭짓점 셋의 완전그래프를 날개가 하나인 바람개비 그래프라 부르고, 예시 '날개가 0개, 1개, 2개인 바람개비'에 있는 경우이다. 증명은 고윳값의 조건에서 차수 2 만 남기고 그 경우를 사이클로 따로 물리친다. 확인 질문 '증명에서 차수가 모두 $2$인 경우를 따로 볼 까닭은 무엇인가?'와 같은 대목이다."
  - ref: mathlib4-spectral-graphs
    loc: "Friendship, FriendshipGraphs.lean:62; degree_eq_of_not_adj, FriendshipGraphs.lean:115; isRegularOf_not_existsPolitician, FriendshipGraphs.lean:151; card_of_regular, FriendshipGraphs.lean:187; false_of_three_le_degree, FriendshipGraphs.lean:250; friendship_theorem, FriendshipGraphs.lean:332"
    checked: original
    note: "(1)의 형식 증명과 그 단계들이다. 차례로 가정, 인접하지 않은 두 꼭짓점의 차수, 정칙이라는 것, 꼭짓점의 수의 식, 차수가 3 이상일 때의 모순, 정리이다. 차수가 3 이상일 때는 고윳값 대신 차수에서 1 을 뺀 수의 소인수 p 를 잡아 인접행렬의 p 제곱의 대각합을 법 p 로 셈한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프, 인접, 이웃 집합 $\Gamma_G(x)$는 [[graph|그래프]], 차수는 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 것이다. 두 꼭짓점 $x$, $y$의 공통 이웃은 $\Gamma_G(x) \cap \Gamma_G(y)$의 원소이다. 여기서 그래프의 꼭짓점 집합은 유한집합이다.

**바람개비 그래프.** $G = (V, E)$가 그래프이고 $v \in V$이며 $m \ge 0$이 정수라 하자. $G$가 **중심이 $v$이고 날개가 $m$개인 바람개비 그래프**(windmill graph)인 것은 정확히, $V - \{v\}$가 원소가 둘인 집합 $m$개 $e_1, \dots, e_m$으로 나뉘고(서로소이고 합집합이 $V - \{v\}$이다)
$$
\begin{aligned}
E = {} & \bigl\{\{v, x\} : x \in V - \{v\}\bigr\} \\
& \cup \{e_1, \dots, e_m\}
\end{aligned}
$$
일 때이다. $m = 0$이면 꼭짓점이 $v$ 하나이고 변이 없는 그래프이다.

$G = (V, E)$가 그래프라 하자. 다음이 성립한다.

1. (**우정 정리**, friendship theorem) 서로 다른 모든 $x, y \in V$가 $G$에서 공통 이웃을 정확히 하나 가지면, 다른 모든 꼭짓점과 인접한 $v \in V$가 있다.
2. (바람개비 그래프) 서로 다른 모든 $x, y \in V$가 $G$에서 공통 이웃을 정확히 하나 갖는 것은 정확히 $G$가 어떤 $v \in V$와 정수 $m \ge 0$에 대하여 중심이 $v$이고 날개가 $m$개인 바람개비 그래프일 때이다.
3. (개수) $G$가 중심이 $v$이고 날개가 $m$개인 바람개비 그래프이면 $|V| = 2m + 1$, $|E| = 3m$, $\deg_G(v) = 2m$이고 $x \in V - \{v\}$이면 $\deg_G(x) = 2$이다. $m \ge 2$이면 다른 모든 꼭짓점과 인접한 꼭짓점은 $v$뿐이다.
:::

:::english
Graphs, adjacency, neighbourhoods $\Gamma_G(x)$ and degrees are as defined in the corresponding entries. A common neighbour of two vertices $x$, $y$ is an element of $\Gamma_G(x) \cap \Gamma_G(y)$. The vertex set of a graph is finite here.

**Windmill graphs.** Let $G = (V, E)$ be a graph, $v \in V$, and $m \ge 0$ an integer. The graph $G$ is a **windmill graph with centre $v$ and $m$ blades** if and only if $V - \{v\}$ is divided into $m$ two-element sets $e_1, \dots, e_m$ (pairwise disjoint with union $V - \{v\}$) and $E = \{\{v, x\} : x \in V - \{v\}\} \cup \{e_1, \dots, e_m\}$. If $m = 0$, this is the graph with the single vertex $v$ and no edges.

Let $G = (V, E)$ be a graph. The following hold.

1. (Friendship theorem) If any two distinct $x, y \in V$ have exactly one common neighbour in $G$, then there is a $v \in V$ adjacent to all other vertices.
2. (Windmill graphs) Any two distinct $x, y \in V$ have exactly one common neighbour in $G$ if and only if $G$ is a windmill graph with centre $v$ and $m$ blades for some $v \in V$ and some integer $m \ge 0$.
3. (Counts) If $G$ is a windmill graph with centre $v$ and $m$ blades, then $|V| = 2m + 1$, $|E| = 3m$, $\deg_G(v) = 2m$, and $\deg_G(x) = 2$ for $x \in V - \{v\}$. If $m \ge 2$, then $v$ is the only vertex adjacent to all other vertices.
:::

## 직관

모임의 어느 두 사람에게도 둘 모두와 친구인 사람이 꼭 한 명 있다면, 모두와 친구인 사람이 있다는 정리입니다. 그런 사람 $v$가 있기만 하면 나머지는 쉽습니다. $v$와 다른 사람 $x$의 공통 친구가 한 명이니 $x$에게는 $v$ 말고 친구가 꼭 한 명이고, 나머지 사람들은 둘씩 짝지어집니다. 삼각형들이 $v$에서만 만나는 바람개비 모양입니다.

어려운 것은 $v$가 있다는 것입니다. 없다고 가정하면 그래프가 고르게 됩니다. 인접하지 않은 두 사람은 친구의 수가 같고, 모두와 친구인 사람이 없으니 이 같음이 온 그래프로 번져 모두의 친구의 수가 $k$로 같아집니다. 그러면 공통 이웃의 수까지 늘 $1$이라 매개변수 $(n, k, 1, 1)$인 [[strongly-regular-graph|강한 정칙 그래프]]가 됩니다.

여기까지는 세기로 충분하지만, 이런 매개변수를 막는 데에는 세기로 부족한 경우가 있습니다. 이를테면 $n = 13$, $k = 4$는 꼭짓점과 변을 세는 식을 모두 만족합니다. 막는 것은 고윳값입니다. $k$ 말고 고윳값은 $\sqrt{k - 1}$과 $-\sqrt{k - 1}$이고, 모두 더해 $0$이 되려면 이 두 수가 나오는 횟수의 차에 $\sqrt{k - 1}$을 곱한 것이 $k$여야 합니다. $k$와 $k - 1$ 사이에 이런 관계가 있을 수 있는 것은 $k = 2$뿐입니다.

"정확히 하나"라는 가정은 두 번 다르게 쓰입니다. 인접하지 않은 두 점의 차수를 견줄 때에는 공통 이웃이 있다는 것으로 짝을 만들고, 둘은 없다는 것으로 짝이 겹치지 않음을 봅니다.

## 증명

:::idea
모두와 인접한 꼭짓점이 없다고 가정한다. 인접하지 않은 두 꼭짓점의 차수가 같다는 것에서 $G$가 $k$-정칙([[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]])임을 얻고, 매개변수 $(n, k, 1, 1)$에 강한 정칙 그래프의 고윳값의 정수 조건을 쓴다.
:::

:::hint
$x$와 $y$가 인접하지 않을 때, $x$의 이웃 $u$에 "$u$와 $y$의 공통 이웃"을 대응시켜 보십시오. 두 $u$가 같은 값을 가지면 무엇이 두 개가 됩니까?
:::

:::hint
인접하지 않은 $x$, $y$의 공통 이웃 $w$ 말고는 어느 꼭짓점도 $x$와 $y$ 가운데 적어도 하나와 인접하지 않습니다. $w$의 차수는 따로 봅니다.
:::

:::hint
$q^2 = k - 1$인 자연수 $q$가 $k$를 나누면 $q$는 무엇입니까?
:::

:::proof
$n = |V|$라 하자. "가정"은 서로 다른 모든 $x, y \in V$가 공통 이웃을 정확히 하나 갖는다는 것이다.

**(1).** $G$가 가정을 만족하지만 다른 모든 꼭짓점과 인접한 꼭짓점은 없다고 가정하자. 그러면 모든 $x \in V$에 $x$와 다르고 $x$와 인접하지 않은 꼭짓점이 있다.

*인접하지 않은 두 꼭짓점의 차수.* $x \ne y$이고 $\{x, y\} \notin E$라 하자. $u \in \Gamma_G(x)$이면 $u \ne y$이므로 $u$와 $y$의 공통 이웃이 정확히 하나 있다. 그것을 $\varphi(u)$라 하면 $\varphi(u) \in \Gamma_G(y)$이고, $x \notin \Gamma_G(y)$이므로 $\varphi(u) \ne x$이다. 함수 $\varphi : \Gamma_G(x) \to \Gamma_G(y)$는 단사이다. $u \ne u'$이고 $\varphi(u) = \varphi(u') = z$라면 $x$와 $z$는 서로 다른 두 꼭짓점이고 둘 다 $u$와 $u'$의 공통 이웃이어서 가정에 어긋나기 때문이다. 그러므로 $\deg_G(x) \le \deg_G(y)$이다. $x$와 $y$를 바꾸면 거꾸로의 부등식을 얻으므로 $\deg_G(x) = \deg_G(y)$이다.

*$G$는 정칙이다.* $V \ne \emptyset$이므로 서로 다르고 인접하지 않은 $x, y \in V$가 있다. $k = \deg_G(x) = \deg_G(y)$라 하고 $w$를 $x$와 $y$의 공통 이웃이라 하자. $z \in V - \{x, y, w\}$이면 $z$는 $x$와 $y$의 공통 이웃이 아니므로 둘 가운데 적어도 하나와 인접하지 않고, 앞에서 보인 것에 의해 $\deg_G(z) = k$이다. $w$에는 $w$와 다르고 인접하지 않은 꼭짓점 $w'$이 있다. $w$는 $x$, $y$와 인접하므로 $w' \in V - \{x, y, w\}$이고 $\deg_G(w) = \deg_G(w') = k$이다. 그러므로 모든 꼭짓점의 차수가 $k$이고, $G$는 $k$-정칙 그래프이다.

*강한 정칙 그래프이다.* $w \in \Gamma_G(x)$이므로 $k \ge 1$이고, $x$와 다르고 인접하지 않은 $y$가 있으므로 $k \le n - 2$이다. 인접한 두 꼭짓점도, 서로 다르고 인접하지 않은 두 꼭짓점도 공통 이웃이 정확히 하나이다. 따라서 $G$는 매개변수 $(n, k, 1, 1)$인 강한 정칙 그래프이다. 강한 정칙 그래프의 (1)에 의해 $1 \le k - 1$이고
$$
k(k - 2) = n - k - 1
$$
이다.

*모순.* [[eigenvalues-of-strongly-regular-graphs|강한 정칙 그래프의 고윳값]]의 기호로 $D = 4(k - 1)$, $N = 2k$이고 $r = \frac{\sqrt{D}}{2} = \sqrt{k - 1}$이다. $N \ne 0$이므로 그 항목의 (4)의 (i)에 의해 $r$은 정수이고 $\sqrt{D} = 2r$은 $2k$를 나눈다. $r^2 = k - 1 \ge 1$이고 $r \ge 0$이므로 $r$은 자연수이다. $2k = 2r \cdot l$인 정수 $l$이 있으므로 $k = rl$이고
$$
1 = k - r^2 = r(l - r)
$$
이다. 그러므로 자연수 $r$은 $1$의 약수이고 $r = 1$이다. $k = r^2 + 1 = 2$이고, 위의 식에서 $0 = n - 3$이다. 이것은 $k \le n - 2$에 어긋난다. 따라서 다른 모든 꼭짓점과 인접한 꼭짓점이 있다.

**(2).** $G$가 가정을 만족한다고 하자. (1)에 의해 다른 모든 꼭짓점과 인접한 $v$가 있고, $\Gamma_G(v) = V - \{v\}$이다. $x \in V - \{v\}$이면 $x$와 $v$의 공통 이웃 전체는 $\Gamma_G(x) \cap (V - \{v\}) = \Gamma_G(x) - \{v\}$이고, 이것은 원소가 정확히 하나이다. 그러므로 $x$에 붙은 변 가운데 $v$를 품지 않는 것이 정확히 하나이다. $v$를 품지 않는 $G$의 변 전체를 $e_1, \dots, e_m$이라 하면($m \ge 0$), 이들은 $V - \{v\}$의 원소가 둘인 부분집합이고 $V - \{v\}$의 모든 원소는 이 가운데 정확히 하나에 든다. 곧 이들은 서로소이고 합집합이 $V - \{v\}$이다. $v$를 품는 변 전체는 $\{v, x\}$($x \in V - \{v\}$) 전체이므로 $G$는 중심이 $v$이고 날개가 $m$개인 바람개비 그래프이다.

거꾸로 $G$가 중심이 $v$이고 날개가 $e_1, \dots, e_m$인 바람개비 그래프라 하자. $x \in V - \{v\}$이면 $x$를 품는 $e_j$가 정확히 하나 있고, 그 다른 원소를 $x'$이라 하면 $\Gamma_G(x) = \{v, x'\}$이다. $\Gamma_G(v) = V - \{v\}$이다. $x \in V - \{v\}$와 $v$의 공통 이웃은 $x'$ 하나이다. $x, y \in V - \{v\}$이고 $x \ne y$이면 $x' \ne y'$이다($x' = y'$이면 이 원소를 품는 하나뿐인 날개의 다른 원소가 $x$이면서 $y$이다). 그러므로 $x$와 $y$의 공통 이웃 전체 $\{v, x'\} \cap \{v, y'\}$은 $\{v\}$이다.

**(3).** 서로소인 $e_1, \dots, e_m$이 원소를 둘씩 가지므로 $|V| - 1 = 2m$이다. $v$를 품는 변이 $2m$개, 품지 않는 변이 $m$개이므로 $|E| = 3m$이다. 차수는 (2)의 증명의 둘째 문단에서 적은 이웃 집합의 원소의 개수이다. $m \ge 2$이면 $x \in V - \{v\}$의 차수는 $2$이고 다른 꼭짓점은 $2m \ge 4$개이므로 $x$는 다른 모든 꼭짓점과 인접할 수 없다.
:::

## 예시와 반례

:::example[날개가 0개, 1개, 2개인 바람개비]
꼭짓점이 하나뿐이면 서로 다른 두 꼭짓점이 없으므로 가정이 성립하고, 날개가 $0$개인 바람개비 그래프입니다. 날개가 하나이면 꼭짓점 셋의 완전그래프이고, 이때는 세 꼭짓점이 모두 다른 모든 꼭짓점과 인접해 어느 것을 중심으로 보아도 됩니다. 날개가 둘이면 $V = \{0, 1, 2, 3, 4\}$, 변은 $\{0, 1\}$, $\{0, 2\}$, $\{0, 3\}$, $\{0, 4\}$, $\{1, 2\}$, $\{3, 4\}$입니다. $1$과 $2$의 공통 이웃은 $0$, $0$과 $1$의 공통 이웃은 $2$, $1$과 $3$의 공통 이웃은 $0$입니다.
:::

:::example[세기만으로는 막히지 않는 차수]
모든 차수가 $k$라면 증명의 식에서 $n = k^2 - k + 1$입니다. $k = 4$이면 $n = 13$이고, 꼭짓점의 수와 차수의 곱 $52$가 짝수라 악수 보조정리에도 어긋나지 않습니다. $\sqrt{k - 1} = \sqrt{3}$이 무리수라는 것이 이 경우를 막습니다. $k = 10$이면 $n = 91$이고 $910$은 짝수입니다. $\sqrt{k - 1} = 3$은 정수이지만 $10$을 나누지 않아서 막힙니다.
:::

:::counterexample[공통 이웃이 하나 이상이라고만 하면]
$V = \{1, 2, 3, 4, 5, 6\}$에서 $\{1, 2\}$, $\{3, 4\}$, $\{5, 6\}$만 빼고 모든 쌍을 변으로 둔 그래프를 봅니다. $1$과 $2$의 공통 이웃은 $3, 4, 5, 6$이고 $1$과 $3$의 공통 이웃은 $5, 6$이라, 어느 두 꼭짓점도 공통 이웃을 둘 이상 갖습니다. 그러나 모든 꼭짓점에 인접하지 않은 짝이 있어서 (1)의 결론은 거짓입니다.
:::

:::counterexample[공통 이웃이 많아야 하나라고만 하면]
변이 $\{0, 1\}$, $\{1, 2\}$, $\{2, 3\}$, $\{3, 4\}$, $\{4, 0\}$인 그래프에서는 인접한 두 점의 공통 이웃이 없고 인접하지 않은 서로 다른 두 점의 공통 이웃이 하나입니다. 다른 모든 꼭짓점과 인접한 꼭짓점은 없습니다. 인접하지 않은 두 점에 대해서만 가정이 성립하는 것으로도 모자랍니다.
:::

## 역사와 맥락

이 정리는 에르되시, 레니, 쇼시의 1966년 논문의 것입니다. Sason 의 글은 꼭짓점이 무한히 많은 그래프에서는 정리가 성립하지 않는다고 적습니다. 꼭짓점 다섯의 사이클에서 시작해 공통 이웃이 없는 두 꼭짓점마다 새 공통 이웃을 붙이는 일을 되풀이하는 구성을 듭니다.

## 확인 질문

:::check[여덟 사람의 모임에서 어느 두 사람에게도 공통 친구가 정확히 한 명일 수 있는가?]
없습니다. (2)와 (3)에 의해 사람의 수는 $2m + 1$이라 홀수여야 합니다. 아홉 사람이면 날개가 넷인 바람개비로 할 수 있습니다.
:::

:::check[증명에서 차수가 모두 $2$인 경우를 따로 볼 까닭은 무엇인가?]
$k = 2$이면 $\sqrt{k - 1} = 1$이라 정수 조건에 걸리지 않기 때문입니다. 그때는 $n = 3$이 되어 $G$가 꼭짓점 셋의 완전그래프이고, 모두와 인접한 꼭짓점이 있으므로 귀류의 가정에 어긋납니다.
:::
