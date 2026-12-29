---
title: 3차원 다포체의 꼭짓점, 모서리, 면의 개수
title_en: Counting Vertices, Edges and Facets of 3-Polytopes
aliases: [3차원 다포체의 패싯의 수, 볼록다면체의 모서리의 수의 위 한계, "E ≤ 3V − 6", "F ≤ 2V − 4", 꼭짓점이 다섯 이하인 면, numbers of faces of a 3-polytope, upper bounds for 3-polytopes]
kind: theorem
field: convex-geometry
msc: ["52B10", "52B05"]
level: undergrad
summary: "3차원 다포체의 꼭짓점, 모서리, 패싯의 수를 V, E, F라 하면 E는 3V − 6 이하이고 F는 2V − 4 이하이며, 등호는 정확히 모든 패싯이 삼각형일 때 성립한다. 꼭짓점과 패싯을 바꾼 부등식도 성립한다. 꼭짓점이 다섯 이하인 패싯이 언제나 있다."
requires: [sum-over-a-finite-set, double-counting, polytope, face-of-a-polytope, faces-by-active-inequalities, facets-of-a-polytope, polytopes-in-the-plane, polytope-face-examples, five-regular-polyhedra, regular-polyhedron, vertex-figure-of-a-polytope, polar-of-a-polytope, simple-and-simplicial-polytopes, face-lattice-examples, euler-relation-for-polytopes]
proof: full
sources:
  - ref: gallier-convex-sets
    loc: "7.3 절, Theorem 7.8 앞의 문단, p.127; 7.4 절 첫머리, p.130"
    checked: original
    note: "p.127 은 3차원 단체 다포체에서 두 가지로 세기와 오일러 관계로 2f₁ = 3f₂, f₁ = 3f₀ − 6, f₂ = 2f₀ − 4 를 얻는다. (4)의 (i)의 등식들이다. p.130 은 d = 3 인 경우에 모서리마다 패싯이 둘이라는 것과 패싯마다 변이 셋 이상이라는 것에서 2f₁ ≥ 3f₂ 를 얻고 오일러 관계로 위 한계를 끌어낸다. (1)과 (3)의 한쪽이 이 논증이다. p.130 은 단체 다포체에서 등호가 성립한다는 것도 적는다. 모서리의 수의 위 한계가 f₁ ≤ 6n − 3 으로 인쇄되어 있는데, 이 논증에서 나오는 것은 (3)의 3n − 6 이다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "1.1 절, p.5–6; Lecture 1 의 Exercises 1.1, 1.3, 1.6, p.24"
    checked: original
    note: "출처는 f₂ ≤ 2f₀ − 4 의 등호가 단체 다포체에서, f₀ ≤ 2f₂ − 4 의 등호가 단순 다포체에서 꼭 성립한다고 본문에 적고, 두 부등식의 증명을 Exercise 1.3 에 둔다. Exercise 1.1 은 삼각형인 패싯이나 단순 꼭짓점이 있다는 것으로, (5)와 이웃한 다른 결과이다. Exercise 1.6 은 모든 2차원 면이 사각형인 경우, 오각형인 경우, 육각형인 경우를 차례로 물으며, 확인 질문 '모든 패싯이 사각형인 다포체'와 이웃한 문제이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $P \subseteq \mathbb{R}^n$은 $\dim P = 3$인 [[polytope|다포체]]이다. $n > 3$이어도 된다. 면과 꼭짓점과 모서리와 패싯은 [[face-of-a-polytope|다포체의 면]]의 것이고, 패싯은 $2$차원 면이다. $P$의 꼭짓점, 모서리, 패싯의 개수를 $V$, $E$, $F$로 쓴다. 패싯 $G$에 드는 $P$의 꼭짓점의 개수를 $p(G)$, 꼭짓점 $v$를 품는 패싯의 개수를 $q(v)$로 쓴다. [[simple-and-simplicial-polytopes|단체 다포체와 단순 다포체]]는 그 항목의 것이고, 합은 [[sum-over-a-finite-set|유한집합 위의 합]]이다.

1. (두 가지로 세기) 모서리마다 꼭짓점이 정확히 둘 들고, 모서리마다 그것을 품는 패싯이 정확히 둘 있다. 패싯 $G$에 포함되는 모서리는 $p(G)$개이고 $p(G) \ge 3$이다. 꼭짓점 $v$를 품는 모서리는 $q(v)$개이고 $q(v) \ge 3$이다. $G$가 패싯 전체를, $v$가 꼭짓점 전체를 돌 때
   $$
   \sum_{G} p(G) = 2E = \sum_{v} q(v)
   $$
   이다.
2. (오일러 관계와 작은 값) $V - E + F = 2$이다. $V \ge 4$, $F \ge 4$, $E \ge 6$이다.
3. (위 한계) 다음이 성립한다.
   - (i) $3F \le 2E$, $E \le 3V - 6$, $F \le 2V - 4$이다.
   - (ii) $3V \le 2E$, $E \le 3F - 6$, $V \le 2F - 4$이다.
4. (등호)
   - (i) 다음 다섯은 서로 같은 조건이다: $P$는 단체 다포체이다. 모든 패싯 $G$에서 $p(G) = 3$이다. $3F = 2E$이다. $E = 3V - 6$이다. $F = 2V - 4$이다.
   - (ii) 다음 다섯은 서로 같은 조건이다: $P$는 단순 다포체이다. 모든 꼭짓점 $v$에서 $q(v) = 3$이다. $3V = 2E$이다. $E = 3F - 6$이다. $V = 2F - 4$이다.
5. (작은 패싯과 작은 꼭짓점) $p(G) \le 5$인 패싯 $G$가 있다. $q(v) \le 5$인 꼭짓점 $v$가 있다.
:::

:::english
$n$ is a natural number and $P \subseteq \mathbb{R}^n$ is a polytope with $\dim P = 3$; $n > 3$ is allowed. Faces, vertices, edges and facets are those of the entry on faces of a polytope; a facet is a $2$-dimensional face. $V$, $E$, $F$ denote the numbers of vertices, edges and facets of $P$. $p(G)$ denotes the number of vertices of $P$ in a facet $G$, and $q(v)$ the number of facets containing a vertex $v$. Simplicial and simple polytopes are those of their entry, and sums are sums over finite sets.

1. (Double counting) Every edge contains exactly two vertices, and every edge is contained in exactly two facets. A facet $G$ contains $p(G)$ edges, and $p(G) \ge 3$. A vertex $v$ is contained in $q(v)$ edges, and $q(v) \ge 3$. With $G$ running over all facets and $v$ over all vertices,
   $$
   \sum_{G} p(G) = 2E = \sum_{v} q(v).
   $$
2. (Euler's relation and small values) $V - E + F = 2$. Moreover $V \ge 4$, $F \ge 4$ and $E \ge 6$.
3. (Upper bounds) The following hold.
   - (i) $3F \le 2E$, $E \le 3V - 6$ and $F \le 2V - 4$.
   - (ii) $3V \le 2E$, $E \le 3F - 6$ and $V \le 2F - 4$.
4. (Equality)
   - (i) The following five conditions are equivalent: $P$ is a simplicial polytope; $p(G) = 3$ for every facet $G$; $3F = 2E$; $E = 3V - 6$; $F = 2V - 4$.
   - (ii) The following five conditions are equivalent: $P$ is a simple polytope; $q(v) = 3$ for every vertex $v$; $3V = 2E$; $E = 3F - 6$; $V = 2F - 4$.
5. (A small facet and a small vertex) There is a facet $G$ with $p(G) \le 5$. There is a vertex $v$ with $q(v) \le 5$.
:::

## 직관

종이로 볼록한 입체를 만든다고 합시다. 다각형 조각을 오려 변끼리 맞붙이면, 모서리 하나에 변이 둘씩 쓰입니다. 그래서 조각의 변을 모두 세면 모서리의 수의 두 배입니다. 조각마다 변이 적어도 셋이므로 조각이 너무 많으면 모서리도 많아야 하고, 오일러 관계가 이 둘을 꼭짓점의 수에 묶어 둡니다.

한 꼭짓점에 모이는 모서리와 패싯을 세면 똑같은 셈이 꼭짓점과 패싯의 자리를 바꾸어 되풀이됩니다. 그래서 (3)의 (i)과 (ii)는 $V$와 $F$를 바꾼 것이고, 등호가 뜻하는 것도 "패싯이 모두 삼각형"과 "꼭짓점마다 패싯이 셋"으로 짝이 됩니다.

(5)는 큰 다각형만으로는 볼록한 입체를 만들 수 없다는 말입니다. 모든 패싯에 꼭짓점이 여섯 개 이상이면 꼭짓점이 모자라 $V - E + F$가 $2$에 미치지 못합니다.

같은 꼴의 부등식이 그래프에도 있습니다. [[edge-bound-for-planar-rotation-systems|평면 회전계를 갖는 그래프의 변의 개수]]와 [[low-degree-vertex-in-planar-rotation-system|차수가 작은 꼭짓점]]은 그래프를 다루고, 그 "면"은 회전계에서 나온 것입니다. 이 항목은 다포체의 패싯을 바로 세며, 다포체의 꼭짓점과 모서리가 평면에 그려진다는 사실은 쓰지도 않고 증명하지도 않습니다. 그래프에서는 변의 수가 위 한계보다 훨씬 적을 수 있지만, 다포체에서는 꼭짓점마다 모서리가 셋 이상이라 (ii)의 부등식이 함께 성립합니다.

## 증명

:::idea
패싯과 모서리의 포함 관계, 꼭짓점과 모서리의 포함 관계를 각각 두 가지로 센다. 오일러 관계를 넣으면 $2E - 3F$와 $3V - 6 - E$와 $2V - 4 - F$는 같은 수이고, 이 수는 $p(G) - 3$을 모두 더한 것이다.
:::

:::hint
$2E - 3F$를 패싯에 걸친 합으로 적어 보십시오. 더하는 수가 모두 $0$ 이상이면 합이 $0$인 것은 언제입니까?
:::

:::hint
(5)에서는 모든 패싯에 꼭짓점이 $6$개 이상이라 두고 $3F \le E$를 얻은 뒤 $V - E + F$를 어림해 보십시오.
:::

:::proof
**(1)의 증명.** 모서리는 $1$차원 다포체이므로 다포체의 (2)에 의해 극점이 정확히 둘이고, 다포체의 면의 (1)의 (ii)에 의해 그것이 모서리에 드는 $P$의 꼭짓점 전부이다. 모서리의 차원은 $\dim P - 2$이므로 [[facets-of-a-polytope|패싯]]의 (4)의 (i)에 의해 모서리를 품는 패싯은 정확히 둘이다.

$G$를 패싯이라 하자. $G$는 볼록다각형이다. 다포체의 면의 (1)의 (ii)에 의해 $G$의 꼭짓점은 $G$에 드는 $P$의 꼭짓점이고, [[faces-by-active-inequalities|등호로 정하는 면]]의 (4)에 의해 $G$의 모서리는 $G$에 포함되는 $P$의 모서리이다. [[polytopes-in-the-plane|볼록다각형]]의 (1)의 (ii)에 의해 두 수는 같고 $3$ 이상이다.

$v$를 꼭짓점이라 하고 $Q$를 $v$에서의 [[vertex-figure-of-a-polytope|꼭짓점 도형]]이라 하자. 그 항목의 (1)에 의해 이런 $Q$가 있고 $\dim Q = 2$이다. 그 항목의 (2)의 (i)에 의해 $v$를 품는 모서리는 $Q$의 꼭짓점과, $v$를 품는 패싯은 $Q$의 모서리와 하나씩 짝이 된다. 볼록다각형의 (1)의 (ii)에 의해 두 수는 같고 $3$ 이상이다.

패싯 $G$와 모서리 $K$의 순서쌍 가운데 $K \subseteq G$인 것을 센다. [[double-counting|두 가지로 세기]]의 (3)에 의해 그 개수는 $\sum_G p(G)$이고, 모서리마다 패싯이 둘이므로 $2E$이다. 꼭짓점 $v$와 모서리 $K$의 순서쌍 가운데 $v \in K$인 것을 같은 방법으로 세면 $\sum_v q(v) = 2E$이다.

**네 등식.** $V - E + F = 2$는 [[euler-relation-for-polytopes|다포체의 오일러 관계]]의 (4)의 (iii)이다. $F = E - V + 2$와 $E = V + F - 2$를 넣어 계산하면
$$
\begin{aligned}
2E - 3F &= 3V - 6 - E \\
&= 2V - 4 - F
\end{aligned}
$$
이다. 실제로 $2E - 3(E - V + 2) = 3V - 6 - E$이고 $2(V + F - 2) - 3F = 2V - 4 - F$이다. $V$와 $F$를 바꾸어도 오일러 관계는 그대로이므로
$$
\begin{aligned}
2E - 3V &= 3F - 6 - E \\
&= 2F - 4 - V
\end{aligned}
$$
이다. 한편 (1)에 의해
$$
\begin{aligned}
2E - 3F &= \sum_{G} \bigl(p(G) - 3\bigr), \\
2E - 3V &= \sum_{v} \bigl(q(v) - 3\bigr)
\end{aligned}
$$
이고 더하는 수는 모두 $0$ 이상이다.

**(3)의 증명.** 마지막 두 식의 왼쪽은 $0$ 이상이다. 앞의 두 줄의 등식에 의해 (i)과 (ii)의 여섯 부등식이 모두 나온다.

**(2)의 증명.** 등식은 이미 보았다. 다포체의 (3)의 (ii)에 의해 $V \ge \dim P + 1 = 4$이고, [[polar-of-a-polytope|극쌍대]]의 (5)의 (ii)에 의해 $F \ge \dim P + 1 = 4$이다. (3)에 의해 $2E \ge 3V \ge 12$이므로 $E \ge 6$이다.

**(4)의 증명.** (i) 뒤의 세 조건은 저마다 $2E - 3F$, $3V - 6 - E$, $2V - 4 - F$가 $0$이라는 말이고, 세 수는 같으므로 서로 같은 조건이다. $0$ 이상인 수 $p(G) - 3$들의 합이 $0$인 것은 정확히 그 수가 모두 $0$일 때이므로 둘째 조건과도 같다. 단순 다포체와 단체 다포체의 (4)의 (i)에 의해 $P$가 단체 다포체인 것은 모든 패싯에 꼭짓점이 정확히 $\dim P = 3$개 드는 것과 같다.

(ii) 뒤의 네 조건이 서로 같은 것은 $2E - 3V$, $3F - 6 - E$, $2F - 4 - V$와 $q(v) - 3$들의 합에 같은 논증을 쓰면 된다. 단순 다포체의 정의에 의해 $P$가 단순 다포체인 것은 꼭짓점마다 그것을 품는 패싯이 정확히 $\dim P = 3$개인 것이다.

**(5)의 증명.** 모든 패싯 $G$에서 $p(G) \ge 6$이라 하자. (1)에 의해 $2E \ge 6F$, 곧 $3F \le E$이다. (3)에 의해 $3V \le 2E$이므로
$$
\begin{aligned}
6 &= 3V - 3E + 3F \\
&\le 2E - 3E + E = 0
\end{aligned}
$$
이 되어 모순이다. 모든 꼭짓점 $v$에서 $q(v) \ge 6$이라 하면 (1)에 의해 $3V \le E$이고 (3)에 의해 $3F \le 2E$이므로, 같은 식의 오른쪽이 $E - 3E + 2E = 0$ 이하가 되어 역시 모순이다.
:::

## 예시와 반례

:::example[정육면체와 정팔면체]
[[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (2)와 (3)에 의해 두 다포체의 개수는 다음과 같습니다.

| | $V$ | $E$ | $F$ | $3V - 6$ | $3F - 6$ |
|---|---|---|---|---|---|
| $[0, 1]^3$ | $8$ | $12$ | $6$ | $18$ | $12$ |
| $3$차원 교차다포체 | $6$ | $12$ | $8$ | $12$ | $18$ |

정육면체는 단순 다포체이므로 $E = 3F - 6$이고, 교차다포체는 단체 다포체이므로 $E = 3V - 6$입니다. 어느 쪽도 다른 등식은 만족하지 않습니다. 네 등식을 모두 만족하려면 $3F = 2E = 3V$와 오일러 관계에서 $V = F = 4$, $E = 6$이어야 합니다.
:::

:::example[5를 4로 줄일 수 없다]
[[five-regular-polyhedra|다섯 정다면체의 존재]]의 (2)에 의해 유형이 $\{5, 3\}$인 정다면체가 있습니다. 유형의 뜻([[regular-polyhedron|정다면체]]의 (4))에 따라 모든 패싯의 꼭짓점이 $5$개입니다. 또 유형이 $\{3, 5\}$인 정다면체에서는 꼭짓점마다 그것을 품는 패싯이 $5$개입니다. 따라서 (5)의 두 문장에서 $5$를 $4$로 바꾸면 둘 다 거짓입니다.
:::

:::counterexample[4차원 다포체의 모서리]
$E \le 3V - 6$은 $4$차원에서는 성립하지 않을 수 있습니다. [[face-lattice-examples|면 순서격자의 예]]의 (4)에 의해 꼭짓점이 $6$개인 $4$차원 순환 다포체의 모서리는 $15$개입니다. $3 \cdot 6 - 6 = 12$보다 많습니다. $4$차원의 오일러 관계에는 $2$차원 면과 $3$차원 면의 수가 함께 나오므로, 두 가지로 세기 하나로 모서리의 수를 꼭짓점의 수에 묶을 수 없습니다.
:::

:::counterexample[위 한계보다 작다는 것만으로는 부족하다]
$V = 7$, $E = 9$이면 $E \le 3V - 6 = 15$입니다. 그러나 이런 $3$차원 다포체는 없습니다. (3)의 (ii)에 의해 $3V \le 2E$여야 하는데 $21 > 18$이기 때문입니다.
:::

## 확인 질문

:::check[모든 패싯이 사각형인 다포체]
$3$차원 다포체 $P$의 모든 패싯에 꼭짓점이 정확히 $4$개씩 듭니다. $V$와 $F$ 사이에는 어떤 관계가 있습니까?

---

$V = F + 2$입니다. (1)에 의해 $4F = 2E$이므로 $E = 2F$이고, 오일러 관계에 넣으면 $V - 2F + F = 2$입니다.
:::

:::check[오각형과 육각형으로 된 단순 다포체]
$3$차원 단순 다포체의 패싯이 모두 오각형이거나 육각형입니다. 오각형인 패싯은 몇 개입니까?

---

$12$개입니다. 오각형이 $a$개, 육각형이 $b$개이면 (1)에 의해 $2E = 5a + 6b$입니다. (4)의 (ii)에 의해 $E = 3F - 6 = 3a + 3b - 6$이므로 $5a + 6b = 6a + 6b - 12$이고 $a = 12$입니다. $b$는 이 식으로 정해지지 않습니다.
:::
