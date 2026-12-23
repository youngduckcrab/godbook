---
title: 에르되시–세케레시의 볼록 다각형 정리
title_en: The Erdős–Szekeres Convex Polygon Theorem
aliases: [볼록 다각형 정리, 해피 엔딩 정리, 볼록 n각형 정리, happy ending theorem, Erdős–Szekeres theorem on convex polygons]
kind: theorem
field: combinatorics
msc: ["52C10", "05D10"]
level: undergrad
summary: "일반 위치에 있는 평면의 점이 C(2n − 4, n − 2) + 1 개 이상이면 그 가운데 볼록 위치에 있는 n 점이 있다. 그런 점을 보장하는 가장 작은 개수를 ES(n) 이라 하면 ES(3) = 3 이고 ES(4) = 5 이다."
requires: [number-of-elements-is-unique, subset-of-finite-set, well-ordering-principle, linear-map, binomial-coefficient, number-of-subsets-of-given-size, convex-position, five-points-and-convex-quadrilateral, cups-and-caps]
proof: full
sources:
  - ref: suk-erdos-szekeres-convex-polygon
    loc: "Abstract 와 1 Introduction, p.1"
    checked: original
    note: "모든 정수 n ≥ 3 에 대하여 ES(n) 을 (2)와 같은 뜻으로 정한다. ES(n) ≤ C(2n − 4, n − 2) + 1 은 1935년 논문의 둘째 증명에서 나온다고 적고 2절의 컵–캡 정리(Theorem 2.2)를 가리킨다. (1)이 이 상한이다. 첫째 좌표가 같은 점이 있을 때 옆으로 미는 단계와 (3)의 증명은 이 사이트가 썼다. 하한과 추측, Suk 의 상한은 역사 절에 출처의 말로만 적었다."
  - ref: moshkovitz-shapira-erdos-szekeres
    loc: "1.1 Some historical background, p.2"
    checked: original
    note: "첫째 좌표가 모두 다른 점에 대한 컵–캡 정리에서 볼록 위치에 있는 n 점을 보장하는 개수 N(n) ≤ C(2n − 4, n − 2) + 1 이 나온다고 적고, N(n) 이 유한하다는 것이 'Happy Ending Theorem' 이라 불린다고 적는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
일반 위치와 볼록 위치는 [[convex-position|일반 위치와 볼록 위치]]의 것이고, 이항계수 $C(n, k)$는 [[binomial-coefficient|이항계수]]의 것이며, 원소의 개수 $|P|$는 [[number-of-elements-is-unique]]의 것이다. $n$은 $3$ 이상인 정수이다.

1. (볼록 다각형 정리) $P$가 $\mathbb{R}^2$의 유한 부분집합이고 일반 위치에 있으며
   $$
   |P| \ge C(2n - 4, n - 2) + 1
   $$
   이면, 볼록 위치에 있고 $|Q| = n$인 $Q \subseteq P$가 있다.
2. (가장 작은 개수) 자연수 $N$에 대한 다음 조건을 생각하자. "일반 위치에 있고 원소가 $N$개인 $\mathbb{R}^2$의 모든 부분집합 $P$에, 볼록 위치에 있고 $|Q| = n$인 $Q \subseteq P$가 있다." 이 조건을 만족하는 자연수가 있고, 그 가운데 가장 작은 것을 $\operatorname{ES}(n)$이라 한다. $N$이 이 조건을 만족하는 것은 정확히 $N \ge \operatorname{ES}(n)$일 때이고,
   $$
   \begin{aligned}
   n &\le \operatorname{ES}(n) \\
   &\le C(2n - 4, n - 2) + 1
   \end{aligned}
   $$
   이다.
3. (작은 값) $\operatorname{ES}(3) = 3$이고 $\operatorname{ES}(4) = 5$이다.
:::

:::english
General position and convex position are as in the entry on general position and convex position, the binomial coefficient $C(n, k)$ is as in the entry on binomial coefficients, and the number of elements $|P|$ is as in the entry on the uniqueness of the number of elements. Let $n$ be an integer $\ge 3$.

1. (Convex polygon theorem) If $P$ is a finite subset of $\mathbb{R}^2$ in general position and
   $$
   |P| \ge C(2n - 4, n - 2) + 1,
   $$
   then there is $Q \subseteq P$ in convex position with $|Q| = n$.
2. (The least number) Consider the following condition on a natural number $N$: "every subset $P$ of $\mathbb{R}^2$ in general position with $N$ elements has a subset $Q \subseteq P$ in convex position with $|Q| = n$." There is a natural number satisfying this condition, and the least one is written $\operatorname{ES}(n)$. $N$ satisfies the condition exactly when $N \ge \operatorname{ES}(n)$, and
   $$
   \begin{aligned}
   n &\le \operatorname{ES}(n) \\
   &\le C(2n - 4, n - 2) + 1.
   \end{aligned}
   $$
3. (Small values) $\operatorname{ES}(3) = 3$ and $\operatorname{ES}(4) = 5$.
:::

## 직관

점을 아무렇게나 많이 찍되 셋이 한 줄로 서지만 않게 합니다. 점이 충분히 많으면 그 가운데 볼록 $n$각형의 꼭짓점이 되는 $n$점이 반드시 있다는 정리입니다. 얼마나 많아야 하는지는 $n$만으로 정해집니다.

증명은 앞의 결과를 이어 붙입니다. 볼록 위치에 있는 점들을 바로 찾는 대신 더 까다로운 모양인 컵이나 캡을 찾습니다. 컵과 캡은 볼록 위치에 있고, 컵–캡 정리가 둘 가운데 하나를 줍니다. 컵과 캡을 말하려면 점들의 좌우 순서가 있어야 하므로, 위아래로 나란한 두 점이 있으면 먼저 옆으로 조금 밀어 둡니다.

더 까다로운 모양을 찾았기 때문에 개수가 넉넉하게 나옵니다. $n = 4$이면 컵–캡 정리는 $7$점을 요구하지만 실제로는 $5$점이면 됩니다. $\operatorname{ES}(n)$은 꼭 필요한 개수에 붙인 이름이고, 이 항목이 정확한 값을 구하는 것은 $n = 3$과 $n = 4$뿐입니다.

| $n$ | $3$ | $4$ | $5$ | $6$ | $7$ |
|---|---|---|---|---|---|
| $C(2n - 4, n - 2) + 1$ | $3$ | $7$ | $21$ | $71$ | $253$ |

## 증명

:::idea
단사인 선형사상으로 첫째 좌표를 모두 다르게 만든 뒤 $k = l = n$인 컵–캡 정리를 쓴다. (3)의 $\operatorname{ES}(4)$는 다섯 점에 관한 정리와 그 항목의 네 점 예에서 나온다.
:::

:::hint
첫째 좌표가 같은 두 점이 있으면 컵–캡 정리를 바로 쓸 수 없습니다. 일반 위치와 볼록 위치를 바꾸지 않으면서 좌표를 바꾸는 방법이 [[convex-position|일반 위치와 볼록 위치]]에 있습니다.
:::

:::hint
(2)의 $n \le \operatorname{ES}(n)$을 보이려면 $N < n$마다 일반 위치에 있고 원소가 $N$개인 집합이 실제로 있어야 합니다.
:::

:::proof
"볼록 위치의 (n)"은 [[convex-position|일반 위치와 볼록 위치]]의 번호이고 "컵과 캡의 (n)"은 [[cups-and-caps|컵과 캡]]의 번호이다.

**(1)의 증명.** 볼록 위치의 (7)에 의해, $T(x) = (x_1 + \tau x_2, x_2)$로 정한 단사인 [[linear-map|선형사상]] $T : \mathbb{R}^2 \to \mathbb{R}^2$가 $P$의 서로 다른 두 점을 언제나 첫째 좌표가 다른 두 점으로 보내게 하는 정수 $\tau$가 있다. $P' = T(P)$로 두자. 볼록 위치의 (6)에 의해 $|P'| = |P|$이고 $P'$은 일반 위치에 있다. $P'$의 서로 다른 두 점의 첫째 좌표는 언제나 다르다. $n + n - 4 = 2n - 4$이므로 컵과 캡의 (5)를 $k = l = n$으로 쓰면 $P'$에 $n$-컵이나 $n$-캡이 있다. 그 점들의 집합 $Q'$은 컵과 캡의 (4)에 의해 원소를 $n$개 갖고 볼록 위치에 있다.

$Q = \{x \in P : Tx \in Q'\}$으로 두자. $Q' \subseteq T(P)$이므로 $T(Q) = Q'$이고, 볼록 위치의 (6)을 $Q$에 쓰면 $|Q| = |Q'| = n$이며 $Q$는 볼록 위치에 있다.

**(2)의 증명.** $M = C(2n - 4, n - 2) + 1$은 (1)에 의해 조건을 만족하는 자연수이다. [[well-ordering-principle|정렬 원리]]에 의해 조건을 만족하는 가장 작은 자연수 $\operatorname{ES}(n)$이 있고 $\operatorname{ES}(n) \le M$이다.

$N$이 조건을 만족하고 $N' \ge N$이면 $N'$도 조건을 만족한다. 일반 위치에 있고 원소가 $N'$개인 $P$를 잡으면, [[number-of-subsets-of-given-size|원소의 개수가 정해진 부분집합의 개수]]의 (1)과 이항계수의 (2)에 의해 원소가 $N$개인 $P_0 \subseteq P$가 있고, 볼록 위치의 (3)에 의해 $P_0$은 일반 위치에 있으므로 볼록 위치에 있고 $|Q| = n$인 $Q \subseteq P_0 \subseteq P$가 있기 때문이다. 따라서 $N \ge \operatorname{ES}(n)$이면 $N$은 조건을 만족하고, $N < \operatorname{ES}(n)$이면 $\operatorname{ES}(n)$이 가장 작으므로 만족하지 않는다.

$N$이 $N < n$인 자연수라 하자. 볼록 위치의 (5)에 의해 일반 위치에 있고 원소가 $N$개인 집합 $P$가 있다. [[subset-of-finite-set|유한집합의 부분집합]]의 1에 의해 $P$에는 원소가 $n$개인 부분집합이 없으므로 $N$은 조건을 만족하지 않는다. 따라서 $\operatorname{ES}(n) \ge n$이다.

**(3)의 증명.** $n = 3$이면 $C(2, 1) + 1 = 3$이므로 (2)에 의해 $\operatorname{ES}(3) = 3$이다.

$n = 4$라 하자. [[five-points-and-convex-quadrilateral|다섯 점과 볼록 사각형]]의 (1)에 의해 $5$는 조건을 만족하므로 $\operatorname{ES}(4) \le 5$이다. 그 항목의 (2)에 의해 $4$는 조건을 만족하지 않으므로 (2)에 의해 $4 < \operatorname{ES}(4)$이다. 따라서 $\operatorname{ES}(4) = 5$이다.
:::

## 예시와 반례

:::example[볼록 오각형을 보장하는 개수]
$n = 5$이면 (1)의 개수는 $C(6, 3) + 1 = 21$입니다. 어느 세 점도 한 직선 위에 있지 않은 점 $21$개를 어떻게 찍어도 볼록 오각형의 꼭짓점이 되는 다섯 점이 있습니다. 이 항목이 증명한 것은 $5 \le \operatorname{ES}(5) \le 21$까지입니다.
:::

:::counterexample[일반 위치에 있지 않은 많은 점]
한 직선 위에 점을 $100$개 찍으면 볼록 위치에 있는 세 점도 없습니다. 볼록 위치에 있는 집합은 일반 위치에 있기 때문입니다([[convex-position|일반 위치와 볼록 위치]]의 (4)의 (ii)). 점의 개수를 아무리 늘려도 일반 위치라는 가정을 대신하지 못합니다.
:::

## 역사와 맥락

Suk 에 따르면 Erdős 와 Szekeres 는 1935년 논문에서 $\operatorname{ES}(n)$이 있다는 것을 두 가지로 증명했습니다. 하나는 램지 정리를 정량적으로 쓰는 것이고, 기하적인 다른 하나가 (1)의 상한을 줍니다. 두 사람은 뒤에 $\operatorname{ES}(n) \ge 2^{n-2} + 1$을 보이고 이 하한이 정확한 값이라고 추측했습니다. Suk 은 $n$이 충분히 크면 $\operatorname{ES}(n) \le 2^{n + 6n^{2/3}\log n}$임을 증명했습니다(로그의 밑은 $2$입니다). 이 하한과 Suk 의 상한은 이 사이트에서 증명하지 않습니다.

이 정리는 Happy Ending Theorem 이라고도 불립니다.

## 확인 질문

:::check[n = 3 일 때 (1)이 말하는 것은 정의에서 바로 나오는가?]
그렇습니다. 세 점이 일반 위치에 있으면 볼록 위치에 있으므로([[convex-position|일반 위치와 볼록 위치]]의 (4)의 (iii)), 일반 위치에 있는 $P$의 아무 세 점이나 고르면 됩니다.
:::

:::check[일반 위치에 있는 점 100 개에는 볼록 위치에 있는 점이 적어도 몇 개 있다고 말할 수 있는가?]
(1)만으로는 $6$개입니다. $n = 6$이면 $C(8, 4) + 1 = 71 \le 100$이고, $n = 7$이면 $C(10, 5) + 1 = 253 > 100$입니다. $7$개가 없는 배치가 있다는 뜻은 아닙니다.
:::

:::check[(1)의 상한이 ES(n) 과 다른 n 이 있는가?]
있습니다. $n = 4$이면 상한은 $7$이고 (3)에 의해 $\operatorname{ES}(4) = 5$입니다. $n = 3$에서는 둘 다 $3$입니다.
:::
