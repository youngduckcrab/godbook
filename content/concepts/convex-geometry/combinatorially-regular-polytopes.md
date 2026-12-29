---
title: 군을 쓰지 않는 3차원 다포체의 다섯 유형
title_en: The Five Combinatorial Types of Regular 3-Polytopes
aliases: [패싯과 꼭짓점의 수가 일정한 다포체, 다섯 유형의 조합적 증명, 플라톤 입체의 오일러 관계 증명, 조합적 정다면체, combinatorially regular polytopes, Platonic solids via Euler's formula]
kind: theorem
field: convex-geometry
msc: ["52B10", "52B05"]
level: undergrad
summary: "3차원 다포체에서 모든 패싯의 꼭짓점 수가 p로 같고 모든 꼭짓점에 모이는 패싯 수가 q로 같으면 (p, q)는 다섯 가지뿐이고 꼭짓점, 모서리, 패싯의 수도 정해진다. 길이와 각도, 대칭에 대한 가정은 없고, 증명은 오일러 관계만 쓴다."
requires: [polytope, face-of-a-polytope, polytopes-in-the-plane, face-lattice-of-a-polytope, polytope-face-examples, simple-and-simplicial-polytopes, double-counting, euler-relation-for-polytopes, counts-for-three-dimensional-polytopes, regular-polyhedron, types-of-regular-polyhedra, five-regular-polyhedra, regular-polyhedra-examples]
proof: full
sources:
  - ref: hol-light-polyhedra-and-pick
    loc: "PLATONIC_SOLIDS_LIMITS, 100/platonic.ml:1626; PLATONIC_SOLIDS, 100/platonic.ml:1829"
    checked: original
    note: "PLATONIC_SOLIDS 는 ℝ³ 의 3차원 다포체에서 모든 2차원 면에 모서리가 m개 들고 꼭짓점마다 그것을 품는 모서리가 n개인 것이 있을 필요충분조건으로 다섯 쌍을 적는다. 대칭에 대한 가정은 없다. (2)의 쌍과 (3)이 그 내용이고, 이 항목은 모서리 대신 꼭짓점과 패싯으로 세며 ℝⁿ 에서 적는다. 출처의 PLATONIC_SOLIDS_LIMITS 도 두 가지로 세기와 오일러 관계를 쓴다. 존재는 출처에서는 좌표로 정한 다섯 다포체의 계산으로, 이 항목에서는 다섯 정다면체의 존재로 보인다."
  - ref: banica-invitation-to-finite-groups
    loc: "7장 Theorem 7.13, p.165"
    checked: original
    note: "출처는 정다면체에 대하여 v = 2e/m, f = 2e/n 을 오일러 관계에 넣어 1/m + 1/n = 1/e + 1/2 을 얻고 다섯 경우를 적는다. (1)과 (2)의 계산이 같다. 출처의 m 은 꼭짓점에 모이는 모서리의 수, n 은 면의 변의 수여서 이 항목의 q, p 이다."
  - ref: ziegler-extremal-constructions-f-vectors
    loc: "Lecture 1 의 Exercise 1.6, p.24"
    checked: original
    note: "모든 2차원 면이 육각형인 3차원 다포체를 묻는 부분이 확인 질문 '육각형으로만 된 다포체'와 이웃한 문제이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$n$은 자연수이고 $P \subseteq \mathbb{R}^n$은 $\dim P = 3$인 [[polytope|다포체]]이다. 꼭짓점과 모서리와 패싯은 [[face-of-a-polytope|다포체의 면]]의 것이고, 패싯은 $2$차원 면이다. $P$의 꼭짓점, 모서리, 패싯의 개수를 $V$, $E$, $F$로 쓴다.

$p$, $q$가 정수이고 $P$가 다음 두 조건을 만족한다고 하자.

- (가) 모든 패싯에 $P$의 꼭짓점이 정확히 $p$개 든다.
- (나) 모든 꼭짓점에 대하여 그것을 품는 패싯이 정확히 $q$개 있다.

패싯이 정다각형이라거나 서로 합동이라는 것, $P$에 대칭이 있다는 것은 가정하지 않는다. 다음이 성립한다.

1. (개수의 관계) $p \ge 3$, $q \ge 3$이고 $pF = 2E = qV$이며
   $$
   \frac1p + \frac1q = \frac12 + \frac1E
   $$
   이다.
2. (다섯 유형) $p$, $q$, $V$, $E$, $F$는 다음 다섯 줄 가운데 하나이다.

   | $p$ | $q$ | $V$ | $E$ | $F$ |
   |---|---|---|---|---|
   | $3$ | $3$ | $4$ | $6$ | $4$ |
   | $3$ | $4$ | $6$ | $12$ | $8$ |
   | $4$ | $3$ | $8$ | $12$ | $6$ |
   | $3$ | $5$ | $12$ | $30$ | $20$ |
   | $5$ | $3$ | $20$ | $30$ | $12$ |

3. (다섯 모두 있다) (2)의 다섯 줄마다 그 줄의 $p$, $q$로 (가)와 (나)를 만족하는 $3$차원 다포체 $P \subseteq \mathbb{R}^3$이 있다.
:::

:::english
$n$ is a natural number and $P \subseteq \mathbb{R}^n$ is a polytope with $\dim P = 3$. Vertices, edges and facets are those of the entry on faces of a polytope; a facet is a $2$-dimensional face. $V$, $E$, $F$ denote the numbers of vertices, edges and facets of $P$.

Let $p$ and $q$ be integers, and suppose that $P$ satisfies the following two conditions.

- (a) Every facet contains exactly $p$ vertices of $P$.
- (b) Every vertex is contained in exactly $q$ facets.

It is not assumed that the facets are regular polygons or congruent to each other, nor that $P$ has any symmetry. The following hold.

1. (Relations between the counts) $p \ge 3$, $q \ge 3$, $pF = 2E = qV$, and
   $$
   \frac1p + \frac1q = \frac12 + \frac1E.
   $$
2. (Five types) $p$, $q$, $V$, $E$, $F$ form one of the following five rows.

   | $p$ | $q$ | $V$ | $E$ | $F$ |
   |---|---|---|---|---|
   | $3$ | $3$ | $4$ | $6$ | $4$ |
   | $3$ | $4$ | $6$ | $12$ | $8$ |
   | $4$ | $3$ | $8$ | $12$ | $6$ |
   | $3$ | $5$ | $12$ | $30$ | $20$ |
   | $5$ | $3$ | $20$ | $30$ | $12$ |

3. (All five occur) For each of the five rows in (2) there is a $3$-dimensional polytope $P \subseteq \mathbb{R}^3$ satisfying (a) and (b) with the $p$ and $q$ of that row.
:::

## 직관

축구공을 꿰매는 사람에게 조각의 모양은 알려 주지 않고 두 가지만 일러 준다고 합시다. 조각은 모두 $p$각형이고, 꼭짓점마다 조각이 $q$개씩 모입니다. 이 두 숫자만으로 조각이 모두 몇 개 필요한지 정해집니다. 그리고 볼록한 입체로 닫히는 숫자의 쌍은 다섯뿐입니다.

강의 "평면과 공간의 대칭"의 [[types-of-regular-polyhedra|정다면체의 유형]]도 같은 표에 이릅니다. 다른 것은 가정과 도구입니다. 거기서는 대칭이 가장 많은 다면체인 정다면체를 다루고, 회전군의 원소를 세어 표를 얻습니다. 오일러 관계는 그 결과로 나옵니다. 여기서는 대칭을 전혀 가정하지 않고 개수에 대한 두 조건 (가)와 (나)만 두며, 오일러 관계에서 출발합니다. 그래서 찌그러진 상자나 아무 사면체에도 쓸 수 있습니다.

그 대신 얻는 것도 개수뿐입니다. (가)와 (나)를 만족하는 다포체가 같은 $p$, $q$의 정다면체와 조합적으로 같은지는 이 정리가 말하지 않고, 이 항목은 그것을 증명하지 않습니다.

## 증명

:::idea
$V$와 $F$를 $E$, $p$, $q$로 적어 오일러 관계에 넣으면 $\frac1p + \frac1q > \frac12$이 나온다. $p$와 $q$가 $3$ 이상이므로 이것을 만족하는 쌍은 몇 개 없다.
:::

:::hint
패싯마다의 꼭짓점 수를 모두 더한 것은 $2E$입니다. (가)를 쓰면 이 합은 얼마입니까?
:::

:::hint
$\frac1p + \frac1q > \frac12$의 양변에 $2pq$를 곱하고 $(p - 2)(q - 2)$로 묶어 보십시오.
:::

:::proof
**(1)의 증명.** [[counts-for-three-dimensional-polytopes|3차원 다포체의 꼭짓점, 모서리, 면의 개수]]의 (1)에 의해 패싯마다 꼭짓점이 $3$개 이상 들고 꼭짓점마다 패싯이 $3$개 이상 모이므로 $p \ge 3$, $q \ge 3$이다. 같은 (1)의 등식에 (가)와 (나)를 넣으면 $pF = 2E = qV$이다. 그 항목의 (2)에 의해 $E \ge 6$이고 $V + F = E + 2$이므로
$$
\begin{aligned}
\frac1p + \frac1q &= \frac{F}{2E} + \frac{V}{2E} \\
&= \frac{E + 2}{2E} = \frac12 + \frac1E
\end{aligned}
$$
이다.

**(2)의 증명.** (1)에 의해 $\frac1p + \frac1q > \frac12$이다. 양변에 $2pq$를 곱하면 $2p + 2q > pq$이고, 이것은
$$
(p - 2)(q - 2) < 4
$$
와 같다. $p - 2$와 $q - 2$는 $1$ 이상인 정수이고 곱이 $3$ 이하이므로, 순서쌍 $(p - 2, q - 2)$는 $(1, 1)$, $(1, 2)$, $(2, 1)$, $(1, 3)$, $(3, 1)$ 가운데 하나이다. 따라서 $(p, q)$는 $(3, 3)$, $(3, 4)$, $(4, 3)$, $(3, 5)$, $(5, 3)$ 가운데 하나이다.

(1)의 식을 $E$에 대해 풀면
$$
E = \frac{2pq}{2p + 2q - pq}
$$
이다. 다섯 쌍에서 차례로 $\frac{18}{3} = 6$, $\frac{24}{2} = 12$, $\frac{24}{2} = 12$, $\frac{30}{1} = 30$, $\frac{30}{1} = 30$이다. $V = \frac{2E}{q}$, $F = \frac{2E}{p}$에 넣으면 표의 값이 나온다.

**(3)의 증명.** [[five-regular-polyhedra|다섯 정다면체의 존재]]의 (2)에 의해 유형이 $\{3, 3\}$, $\{3, 4\}$, $\{4, 3\}$, $\{3, 5\}$, $\{5, 3\}$인 정다면체 $K \subseteq \mathbb{R}^3$이 저마다 있다. 유형이 $\{p, q\}$라는 것은 [[regular-polyhedron|정다면체]]의 (4)에 의해 $K$의 모든 면에 꼭짓점이 $p$개 들고 꼭짓점마다 그것을 품는 면이 $q$개라는 뜻이다. 다포체의 면의 (5)에 의해 $K$는 어떤 평면에도 포함되지 않는 다포체이고, 거기서 말하는 꼭짓점과 면은 이 항목의 꼭짓점과 패싯이다. 따라서 $K$는 $3$차원 다포체이고 (가)와 (나)를 만족한다.
:::

## 예시와 반례

:::example[세 모서리의 길이가 다른 상자]
상자 $[0, 1] \times [0, 2] \times [0, 3]$은 정육면체 $[0, 1]^3$을 단사인 선형사상으로 옮긴 것이므로 [[face-lattice-of-a-polytope|면 순서격자]]의 (4)의 (ii)에 의해 정육면체와 조합적으로 같습니다. 따라서 모든 패싯에 꼭짓점이 $4$개 들고 꼭짓점마다 패싯이 $3$개 모입니다. $p = 4$, $q = 3$이고 $V = 8$, $E = 12$, $F = 6$입니다. 그러나 이웃한 모서리의 길이가 달라 정다면체는 아닙니다. 정다면체의 면은 합동인 정다각형이기 때문입니다(정다면체의 (5)).
:::

:::example[아무 사면체]
꼭짓점이 넷인 $3$차원 다포체는 다포체의 (3)의 (ii)에 의해 기하적 단체입니다. [[polytope-face-examples|단체, 정육면체, 교차다포체의 면]]의 (1)에 의해 패싯이 꼭짓점 셋씩을 고른 것이고, 꼭짓점마다 그것을 품는 패싯이 셋입니다. 변의 길이가 어떻든 $p = q = 3$입니다.
:::

:::counterexample[모든 패싯이 정삼각형인 쌍삼각뿔]
조건 (가)만으로는 부족합니다. [[regular-polyhedra-examples|정다면체의 예]]의 (4)의 쌍삼각뿔은 여섯 패싯이 모두 합동인 정삼각형이어서 (가)를 $p = 3$으로 만족합니다. 그러나 꼭짓점에 모이는 패싯이 두 꼭짓점에서는 $3$개, 세 꼭짓점에서는 $4$개이므로 (나)를 만족하는 $q$가 없습니다. $V = 5$, $E = 9$, $F = 6$은 (2)의 표에 없습니다.
:::

:::counterexample[꼭짓점마다 같은 모양인 삼각기둥]
조건 (나)만으로도 부족합니다. $x, y \ge 0$, $x + y \le 1$, $0 \le z \le 1$인 점 $(x, y, z)$ 전체의 집합은 삼각기둥입니다. 여섯 꼭짓점마다 패싯이 $3$개 모여 (나)를 $q = 3$으로 만족하지만, 패싯은 삼각형이 둘, 사각형이 셋이어서 (가)를 만족하는 $p$가 없습니다.
:::

## 확인 질문

:::check[육각형으로만 된 다포체]
모든 패싯이 육각형이고 꼭짓점마다 패싯이 $3$개씩 모이는 $3$차원 다포체가 있습니까?

---

없습니다. $p = 6$, $q = 3$이면 $\frac16 + \frac13 = \frac12$이므로 (1)의 식에서 $\frac1E = 0$이 되어야 합니다. 사실 [[counts-for-three-dimensional-polytopes|3차원 다포체의 꼭짓점, 모서리, 면의 개수]]의 (5)에 의해 꼭짓점이 $5$개 이하인 패싯이 언제나 있으므로, (나)를 빼도 모든 패싯이 육각형일 수는 없습니다.
:::

:::check[패싯이 스무 개인 경우]
(가)와 (나)를 만족하고 패싯이 $20$개인 $3$차원 다포체의 꼭짓점은 몇 개입니까?

---

$12$개입니다. (2)의 표에서 $F = 20$인 줄은 $p = 3$, $q = 5$ 하나뿐입니다.
:::
