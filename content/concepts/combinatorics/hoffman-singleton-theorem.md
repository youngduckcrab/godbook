---
title: 호프만–싱글턴 정리
title_en: The Hoffman–Singleton Theorem
aliases: [안둘레가 5인 정칙 그래프, 무어 그래프, Hoffman–Singleton theorem, Moore graph of girth five, Moore bound]
kind: theorem
field: combinatorics
msc: ["05E30", "05C35", "05C50"]
level: undergrad
summary: 길이가 4 이하인 사이클이 없는 k-정칙 그래프의 꼭짓점은 k의 제곱보다 하나 많은 수 이상임을 보이고, 등호가 성립하면 k가 2, 3, 7, 57 가운데 하나임을 증명한다. k가 2이면 꼭짓점 다섯의 사이클, 3이면 페테르센 그래프뿐이다.
requires: [real-number-arithmetic, order-properties-of-reals, graph, graph-isomorphism, cycle-in-a-graph, girth, components-of-a-graph, spectrum-closed-walks-and-diameter, adjacency-matrix-and-walks, strongly-regular-graph, spanning-tree-count-examples, strongly-regular-graph-examples, eigenvalues-of-strongly-regular-graphs, divisibility, degree-and-handshake-lemma, subgraph]
proof: full
sources:
  - ref: nica-spectral-graph-theory
    loc: "2절 가운데 Diameter and girth, Theorem 2.6 의 증명, p.11; 4절 Proposition 4.6 과 4.7, p.21; 9절 가운데 Two applications, Theorem 9.15 와 그 증명, 증명 뒤의 문단, p.56, Notes, p.57"
    checked: original
    note: "Theorem 9.15 가 (3)이고 증명의 길도 같다. 출처는 지름이 2이고 안둘레가 5인 정칙 그래프로 진술하고, 이 항목은 꼭짓점의 수의 아래 어림과 그 등호로 진술한다. 출처의 꼭짓점 수와 차수의 네 쌍이 (3)의 네 경우이다. (4)의 두 경우에 그래프가 하나뿐이라는 것은 증명 뒤의 문단에 있다. 역사와 맥락의 꼭짓점 50개와 3250개의 경우도 이 문단의 것이다. 꼭짓점의 수가 차수의 제곱에 1을 더한 것이라는 것은 Proposition 4.6 에서 나오고, 지름이 2 라는 (2)의 (iii)은 Proposition 4.7 에 해당한다. (2)의 아래 어림은 Theorem 2.6 의 증명에서 한 꼭짓점 둘레의 공의 크기를 세는 식의 반지름 2 인 경우이다. 반례 '$k = 4$와 꼭짓점 $17$개'는 Theorem 9.15 가 빼는 경우의 하나이다."
  - ref: sason-strongly-regular-friendship
    loc: "Example 2.1 의 (1), p.7"
    checked: original
    note: "매개변수가 (10, 3, 0, 1)인 강한 정칙 그래프가 페테르센 그래프 하나라는 것이 (4)의 (ii)이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
그래프와 이웃 집합 $\Gamma_G(x)$는 [[graph|그래프]], 그래프의 동형은 [[graph-isomorphism|그래프의 동형]], 사이클과 그 길이는 [[cycle-in-a-graph|그래프의 사이클]], 안둘레는 [[girth|그래프의 안둘레]], 연결 그래프는 [[components-of-a-graph|연결 그래프와 그래프의 연결 성분]], 지름은 [[spectrum-closed-walks-and-diameter|닫힌 걸음, 지름과 스펙트럼]]의 것이다. $k$-정칙 그래프는 [[adjacency-matrix-and-walks|인접행렬과 걸음의 개수]], 강한 정칙 그래프와 공통 이웃은 [[strongly-regular-graph|강한 정칙 그래프]], 꼭짓점 $5$개인 사이클 그래프는 [[spanning-tree-count-examples|생성나무 개수의 예]], 페테르센 그래프는 [[strongly-regular-graph-examples|강한 정칙 그래프의 예]]의 것이다.

$k \ge 2$가 정수이고 $G = (V, E)$가 $k$-정칙 그래프라 하자. $G$에는 사이클이 있다. 다음이 성립한다.

1. (짧은 사이클과 공통 이웃) 다음 세 조건은 서로 동치이다.
   - (i) $G$에 길이가 $4$ 이하인 사이클이 없다.
   - (ii) $G$의 안둘레가 $5$ 이상이다.
   - (iii) 인접한 두 꼭짓점은 공통 이웃이 없고, 서로 다르고 인접하지 않은 두 꼭짓점은 공통 이웃이 많아야 하나이다.
2. (꼭짓점의 수) $G$에 길이가 $4$ 이하인 사이클이 없으면
   $$
   |V| \ge k^2 + 1
   $$
   이다. 이때 다음 세 조건은 서로 동치이다.
   - (i) $|V| = k^2 + 1$이다.
   - (ii) $G$는 매개변수 $(k^2 + 1, k, 0, 1)$인 강한 정칙 그래프이다.
   - (iii) $G$는 연결 그래프이고 $\operatorname{diam}(G) = 2$이다.
3. (**호프만–싱글턴 정리**, Hoffman–Singleton theorem) $G$에 길이가 $4$ 이하인 사이클이 없고 $|V| = k^2 + 1$이면
   $$
   k \in \{2, 3, 7, 57\}
   $$
   이다. 곧 $|V|$는 $5$, $10$, $50$, $3250$ 가운데 하나이다.
4. (작은 두 경우) $G$에 길이가 $4$ 이하인 사이클이 없고 $|V| = k^2 + 1$이라 하자.
   - (i) $k = 2$이면 $G$는 꼭짓점 $5$개인 사이클 그래프와 동형이다.
   - (ii) $k = 3$이면 $G$는 페테르센 그래프와 동형이다.

   이 두 그래프는 실제로 (3)의 조건을 만족한다.
:::

:::english
Graphs, neighbourhoods, isomorphism, cycles and their lengths, girth, connected graphs, diameter, $k$-regular graphs, strongly regular graphs, common neighbours, the cycle graph on $5$ vertices, and the Petersen graph are as defined in the corresponding entries.

Let $k \ge 2$ be an integer and let $G = (V, E)$ be a $k$-regular graph. Then $G$ has a cycle. The following hold.

1. (Short cycles and common neighbours) The following three conditions are equivalent.
   - (i) $G$ has no cycle of length at most $4$.
   - (ii) The girth of $G$ is at least $5$.
   - (iii) Two adjacent vertices have no common neighbour, and two distinct nonadjacent vertices have at most one common neighbour.
2. (Number of vertices) If $G$ has no cycle of length at most $4$, then $|V| \ge k^2 + 1$. In that case the following three conditions are equivalent.
   - (i) $|V| = k^2 + 1$.
   - (ii) $G$ is strongly regular with parameters $(k^2 + 1, k, 0, 1)$.
   - (iii) $G$ is connected and $\operatorname{diam}(G) = 2$.
3. (**Hoffman–Singleton theorem**) If $G$ has no cycle of length at most $4$ and $|V| = k^2 + 1$, then $k \in \{2, 3, 7, 57\}$. That is, $|V|$ is one of $5$, $10$, $50$, $3250$.
4. (The two small cases) Suppose that $G$ has no cycle of length at most $4$ and that $|V| = k^2 + 1$.
   - (i) If $k = 2$, then $G$ is isomorphic to the cycle graph on $5$ vertices.
   - (ii) If $k = 3$, then $G$ is isomorphic to the Petersen graph.

   These two graphs do satisfy the condition in (3).
:::

## 직관

한 꼭짓점에서 출발해 봅시다. 이웃이 $k$개 있고, 이웃마다 출발점 말고 다른 이웃이 $k - 1$개씩 있습니다. 짧은 사이클이 없으면 이 꼭짓점들은 하나도 겹치지 않으므로 적어도 $1 + k + k(k - 1) = k^2 + 1$개가 필요합니다. 등호는 두 걸음 안에 모든 꼭짓점에 닿는다는 뜻이고, 어느 꼭짓점에서 출발해도 그래야 합니다.

$k = 2$와 $k = 3$에서는 그런 그래프를 그릴 수 있습니다. 그런데 $k = 4$에서 꼭짓점 $17$개로 같은 일을 하려고 하면 되지 않습니다. 이웃을 세는 것만으로는 모순이 드러나지 않습니다. 그러나 그런 그래프는 [[strongly-regular-graph|강한 정칙 그래프]]가 되고 그 고윳값이 나오는 횟수가 정수가 아니게 됩니다. 횟수가 정수라는 조건을 풀면 $\sqrt{4k - 3}$이 $15$의 약수여야 한다는 것만 남아, $k$가 넷으로 줄어듭니다.

## 증명

:::idea
(2)는 한 꼭짓점에서 거리 $2$까지 세는 것이다. (3)은 강한 정칙 그래프의 고윳값이 나오는 횟수가 정수라는 조건을 $(k^2 + 1, k, 0, 1)$에 쓴다. (4)의 $k = 3$인 경우는 한 꼭짓점과 그 이웃을 뺀 여섯 꼭짓점이 길이 $6$인 사이클을 이룬다는 것에서 그래프가 하나로 정해진다.
:::

:::hint
$q^2 = 4k - 3$이라 하고 $16k(k - 2)$를 $q$의 식으로 써 보십시오. $q$가 이 수를 나누면 상수항에 대하여 무엇을 알 수 있습니까?
:::

:::hint
$k = 3$일 때 $x$의 이웃 $y_1$, $y_2$, $y_3$ 말고 남은 여섯 꼭짓점은 저마다 $y_i$ 가운데 몇 개와 인접합니까?
:::

:::proof
$k \ge 2$이므로 [[cycle-in-a-graph|그래프의 사이클]]의 (6)에 의해 $G$에 사이클이 있고 안둘레가 정해진다.

**(1).** (i)과 (ii)의 동치는 [[girth|그래프의 안둘레]]의 (1)이다. (i)을 가정하자. 인접한 $x$, $y$에 공통 이웃 $z$가 있으면 $x, y, z, x$는 길이 $3$인 사이클이고, 서로 다르고 인접하지 않은 $x$, $y$에 서로 다른 공통 이웃 $z$, $z'$이 있으면 $x, z, y, z', x$는 길이 $4$인 사이클이므로 (iii)이 성립한다. 거꾸로 (iii)을 가정하자. $w$가 길이 $3$인 사이클이면 $w(2)$는 인접한 $w(0)$, $w(1)$의 공통 이웃이므로 모순이다. $w$가 길이 $4$인 사이클이면 $w(1) \ne w(3)$이 모두 서로 다른 $w(0)$, $w(2)$의 공통 이웃이므로, $w(0)$과 $w(2)$가 인접하든 아니든 모순이다.

**(2).** $x \in V$라 하자. $y \in \Gamma_G(x)$마다 $B_y = \Gamma_G(y) - \{x\}$라 하면 $|B_y| = k - 1$이다. (1)의 (iii)에 의해 $B_y$의 원소는 $x$와 인접하지 않는다($x$와 $y$의 공통 이웃이 없다). 또 $x$의 서로 다른 두 이웃 $y$, $y'$에서 $B_y \cap B_{y'} = \emptyset$이다. $B_y$와 $B_{y'}$에 함께 드는 $z$가 있으면 $y$와 $y'$은 모두 서로 다르고 인접하지 않은 $x$, $z$의 공통 이웃이기 때문이다. 그러므로 $\{x\}$, $\Gamma_G(x)$와 $k$개의 $B_y$는 어느 둘도 만나지 않고, 그 합집합 $U_x$는 원소를
$$
1 + k + k(k - 1) = k^2 + 1
$$
개 갖는다. 따라서 $|V| \ge k^2 + 1$이고, 등호는 $U_x = V$라는 것과 같다. $U_x$는 $x$와 같거나 $x$와 인접하거나 $x$와 공통 이웃을 갖는 꼭짓점 전체의 집합이다.

(i)이면 모든 $x$에서 $U_x = V$이므로 서로 다르고 인접하지 않은 두 꼭짓점은 공통 이웃을 갖고, (1)의 (iii)에 의해 정확히 하나 갖는다. $k \ge 2$이면 $k^2 - 1 - k = k(k - 1) - 1 \ge 1$이므로 $1 \le k \le |V| - 2$이고, (ii)가 성립한다. (ii)이면 강한 정칙 그래프의 (4)의 (i)에 의해 (iii)이 성립한다. (iii)이면 서로 다르고 인접하지 않은 두 꼭짓점의 거리는 $2$이므로 공통 이웃이 있고, 모든 $x$에서 $U_x = V$이므로 (i)이 성립한다.

**(3).** (2)에 의해 $G$는 매개변수 $(k^2 + 1, k, 0, 1)$인 강한 정칙 그래프이다. [[eigenvalues-of-strongly-regular-graphs|강한 정칙 그래프의 고윳값]]의 기호로
$$
\begin{aligned}
D &= 1 + 4(k - 1) = 4k - 3, \\
N &= 2k - k^2 = -k(k - 2)
\end{aligned}
$$
이다. $k = 2$이면 증명할 것이 없으므로 $k \ge 3$이라 하자. $N \ne 0$이므로 그 항목의 (4)의 (i)에 의해 $q = \sqrt{D}$는 자연수이고 $q$는 $N$을 나눈다. $4k = q^2 + 3$, $4(k - 2) = q^2 - 5$이므로
$$
\begin{aligned}
16k(k - 2) &= (q^2 + 3)(q^2 - 5) \\
&= q^4 - 2q^2 - 15
\end{aligned}
$$
이다. $q$는 왼쪽과 $q^4 - 2q^2$을 나누므로 $15$를 나누고([[divisibility|나누어떨어짐]]), $q$는 $1$, $3$, $5$, $15$ 가운데 하나이다. $k = \frac{q^2 + 3}{4}$은 차례로 $1$, $3$, $7$, $57$이고 $k \ge 3$이므로 $k$는 $3$, $7$, $57$ 가운데 하나이다.

**(4).** (i) $G$는 꼭짓점이 $5$개인 $2$-정칙 그래프이므로 [[degree-and-handshake-lemma|차수와 악수 보조정리]]의 (4)에 의해 변이 $5$개이다. $G$에 사이클 $w$가 있고, 그 길이는 $5$ 이상이면서 $|V| = 5$ 이하이므로(그래프의 사이클의 (1)) $5$이다. $1 \le j \le 5$인 $j$를 $w(j)$로 보내는 함수는 전단사이고 꼭짓점 $5$개인 사이클 그래프의 변을 $G$의 변으로 보내며, 두 그래프의 변의 개수가 같다. [[graph-isomorphism|그래프의 동형]]의 (2)에 의해 이 함수는 동형사상이다.

(ii) $x \in V$를 잡고 $\Gamma_G(x) = \{y_1, y_2, y_3\}$, $W = V - \{x, y_1, y_2, y_3\}$이라 하자. $|W| = 6$이다. $W$의 꼭짓점은 $x$와 인접하지 않으므로 (2)의 (ii)에 의해 $x$와 공통 이웃이 정확히 하나이고, 곧 $y_1$, $y_2$, $y_3$ 가운데 정확히 하나와 인접한다. 그러므로 유도 부분그래프 $G[W]$는 $2$-정칙이다([[subgraph|부분그래프]]의 (4)의 (ii)).

$G[W]$에 사이클이 있고 그것은 $G$의 사이클이므로 길이가 $5$나 $6$이다. 길이가 $5$라 하자. 사이클의 꼭짓점은 사이클 위의 두 꼭짓점을 이미 이웃으로 가지므로 $W$ 안에 다른 이웃이 없다. 그러면 $W$의 나머지 한 꼭짓점은 $W$ 안에 이웃이 없어 차수가 $2$라는 것에 어긋난다. 그러므로 $G[W]$에 길이 $6$인 사이클 $w$가 있다. $w$는 $W$의 모든 꼭짓점을 지나고 변을 $6$개 지나며, $G[W]$의 변은 $6$개이므로 $G[W]$의 변은 정확히 $w$가 지나는 변이다. $w(6) = w(0)$이고 $w_j = w(j)$로 쓴다.

$A_i = \Gamma_G(y_i) \cap W$라 하자. $y_i$는 $x$와 인접하고 $y_j$들과는 인접하지 않으므로((1)의 (iii)) $|A_i| = 2$이다. $A_1$, $A_2$, $A_3$은 서로 만나지 않고 합집합이 $W$이다. $A_i$의 두 원소는 공통 이웃 $y_i$를 가지므로 인접하지 않고, $W$ 안에 공통 이웃이 없다. 사이클 $w$에서 $w_0$과 $w_1$, $w_5$는 인접하고, $w_0$과 $w_2$는 $w_1$을, $w_0$과 $w_4$는 $w_5$를 공통 이웃으로 갖는다. 그러므로 $w_0$과 같은 $A_i$에 드는 다른 원소는 $w_3$이다. 시작점을 옮겨 같은 말을 하면, $A_1$, $A_2$, $A_3$은 차례를 무시하면 $\{w_0, w_3\}$, $\{w_1, w_4\}$, $\{w_2, w_5\}$이다. $y_1$, $y_2$, $y_3$의 번호를 다시 매겨 $A_1 = \{w_0, w_3\}$, $A_2 = \{w_1, w_4\}$, $A_3 = \{w_2, w_5\}$라 하자. 그러면 $G$의 변은 정확히 다음 $15$개이다.

- $\{x, y_1\}$, $\{x, y_2\}$, $\{x, y_3\}$
- $\{y_1, w_0\}$, $\{y_1, w_3\}$, $\{y_2, w_1\}$, $\{y_2, w_4\}$, $\{y_3, w_2\}$, $\{y_3, w_5\}$
- $0 \le j \le 5$인 $j$에 대한 $\{w_j, w_{j+1}\}$

강한 정칙 그래프의 예의 (2)의 (i)과 (iii)에 의해 페테르센 그래프도 $3$-정칙이고 꼭짓점이 $10$개이며 길이가 $4$ 이하인 사이클이 없다. 그러므로 페테르센 그래프의 꼭짓점에도 같은 방법으로 $x'$, $y'_i$, $w'_j$라는 이름을 붙일 수 있고, 변은 같은 목록이다. 이름이 같은 꼭짓점끼리 짝지으면 $G$에서 페테르센 그래프로의 동형사상이다.

꼭짓점 $5$개인 사이클 그래프는 강한 정칙 그래프의 예의 (1)의 (i)에 의해 매개변수가 $(5, 2, 0, 1)$이므로 (1)의 (iii)과 $|V| = 2^2 + 1$을 만족한다. 페테르센 그래프는 위에서 보았다.
:::

## 예시와 반례

:::example[$k = 7$과 $k = 57$에서 나오는 횟수]
$k = 7$이면 매개변수가 $(50, 7, 0, 1)$이고 $D = 25$, $N = -35$입니다. [[eigenvalues-of-strongly-regular-graphs|강한 정칙 그래프의 고윳값]]의 (3)에 의해 고윳값은 $7$이 한 번, $2$가 $28$번, $-3$이 $21$번 나와야 합니다. 합은 $7 + 56 - 63 = 0$입니다. $k = 57$이면 $D = 225$, $N = -57 \cdot 55$이고, 고윳값 $7$이 $1729$번, $-8$이 $1520$번 나와야 합니다. 합은 $57 + 12103 - 12160 = 0$입니다. 이 셈은 그런 그래프가 있을 때 만족해야 하는 조건일 뿐이고, 그래프가 있다는 증명이 아닙니다.
:::

:::counterexample[$k = 4$와 꼭짓점 $17$개]
$D = 13$은 제곱수가 아니고 $N = -8 \ne 0$입니다. 그래서 차수가 모두 $4$이고 길이가 $4$ 이하인 사이클이 없는 그래프는 꼭짓점이 $17$개일 수 없습니다. (2)와 함께 그런 그래프의 꼭짓점은 $18$개 이상입니다.
:::

:::counterexample[차수가 $3$이고 짧은 사이클이 있는 꼭짓점 $10$개의 그래프]
꼭짓점 $10$개인 사이클 그래프에 마주 보는 꼭짓점을 잇는 변 $\{j, j + 5\}$($1 \le j \le 5$)를 더합시다. 이 그래프는 $3$-정칙이고 꼭짓점이 $3^2 + 1$개이지만, $1, 2, 7, 6, 1$이 길이 $4$인 사이클입니다. $1$과 $7$의 공통 이웃이 $2$와 $6$의 둘이므로 매개변수 $(10, 3, 0, 1)$인 강한 정칙 그래프가 아닙니다.
:::

## 역사와 맥락

Nica 의 강의록은 $k = 7$, $|V| = 50$인 경우를 이루는 그래프가 하나 있고 그것뿐이라고 적으며, 이 그래프를 호프만–싱글턴 그래프라 부릅니다. $k = 57$, $|V| = 3250$인 경우의 그래프가 있는지는 알려져 있지 않다고 적습니다. 이 항목은 두 말을 증명하지 않습니다.

## 확인 질문

:::check[$5$-정칙이고 길이가 $4$ 이하인 사이클이 없는 그래프의 꼭짓점은 적어도 몇 개라고 말할 수 있는가?]
(2)에서 $26$개 이상이고, $5$는 $2$, $3$, $7$, $57$에 들지 않으므로 (3)에 의해 $26$개는 아닙니다. 차수의 합 $5|V|$가 짝수여야 하므로 $27$개도 아닙니다. 그래서 $28$개 이상이라고 말할 수 있습니다.
:::

:::check[$k = 1$일 때 $|V| = k^2 + 1$인 $1$-정칙 그래프는 있는가?]
있습니다. 꼭짓점 두 개를 이은 $K_2$입니다. 사이클이 없고 $|V| = 2$입니다. 완전그래프라 강한 정칙 그래프가 아니고 지름도 $1$이므로, (2)의 동치는 $k \ge 2$라는 가정이 있어야 합니다.
:::
