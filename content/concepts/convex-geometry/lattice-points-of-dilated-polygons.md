---
title: 늘린 다각형의 격자점
title_en: Lattice Points of Dilated Polygons
aliases: [볼록 격자다각형의 에르하르트 다항식, 늘린 격자다각형, dilated lattice polygon, Ehrhart polynomial of a lattice polygon]
kind: theorem
field: convex-geometry
msc: ["52C07", "52B20"]
level: undergrad
summary: "볼록 격자다각형을 자연수 n 배로 늘리면 넓이는 n² 배, 경계의 격자점의 수는 n 배가 된다. 따라서 격자점의 수는 넓이와 경계의 격자점의 수를 계수로 하는 n 의 이차식이고, 내부의 격자점의 수는 같은 이차식에 −n 을 넣은 값이다."
proof: full
requires: [function, finite-set, number-of-elements-is-unique, disjoint-union-count, sum-over-a-finite-set, double-counting, real-number-arithmetic, linear-map, matrix-of-a-linear-map, determinant-of-product, extreme-point, jordan-measurable-set, volume-under-linear-map, polytope, face-of-a-polytope, relative-interior-of-a-polytope, polytopes-in-the-plane, lattice-points-on-a-segment, pick-theorem]
sources:
  - ref: ardila-algebraic-and-geometric-methods
    loc: "5.4절 Counting lattice points: Ehrhart theory, 예 1 (Polygon) (p.91)"
    checked: original
    note: "출처는 격자다각형 P 의 격자점을 세는 다항식을 (I + B/2 − 1)n² + (B/2)n + 1 로 적고 픽의 공식과 같은 말이라고 한다. 픽의 정리로 I + B/2 − 1 을 넓이로 바꾸면 (2)의 첫 식이다. 출처의 예는 증명을 적지 않으며, 이 항목은 볼록다각형에서 변마다 격자점을 세어 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
볼록 격자다각형과 $I(P)$, $B(P)$는 [[pick-theorem|픽의 정리]]의 것이고, 꼭짓점, 모서리, $\operatorname{relint}$, $\operatorname{bd}$는 [[polytopes-in-the-plane|볼록다각형]]의 것이다. $\operatorname{vol}$은 [[jordan-measurable-set|조르당 가측 집합과 부피]]의 것이다. $P \subseteq \mathbb{R}^2$는 볼록 격자다각형이다. 자연수 $n$과 $X \subseteq \mathbb{R}^2$에 대하여 $nX = \{nx : x \in X\}$로 둔다. $P$의 모서리 $E$의 두 꼭짓점을 $x$, $y$라 할 때, $y - x$의 좌표 전체의 최대공약수([[lattice-points-on-a-segment|선분 위의 격자점]])를 $g_E$로 쓴다. $x$와 $y$를 바꾸어도 $g_E$는 같다.

다음이 성립한다.

1. (경계의 격자점) $n$이 자연수이면 다음이 성립한다.
   - (i) $nP$는 볼록 격자다각형이고 $\operatorname{relint}(nP) = n \operatorname{relint} P$, $\operatorname{bd}(nP) = n \operatorname{bd} P$이다. $nP$의 모서리는 정확히 $P$의 모서리 $E$에 대한 $nE$이다.
   - (ii) $B(P)$는 $P$의 모서리 $E$ 전체에 걸친 $g_E$의 합이고, $B(nP) = n B(P)$이다.
2. (격자점의 수) $A = \operatorname{vol}(P)$, $B = B(P)$로 두면 모든 자연수 $n$에서
   $$
   \begin{aligned}
   |\mathbb{Z}^2 \cap nP| &= An^2 + \frac{B}{2}n + 1, \\
   |\mathbb{Z}^2 \cap \operatorname{relint}(nP)| &= An^2 - \frac{B}{2}n + 1
   \end{aligned}
   $$
   이다.
3. (하나의 이차식) 실수 $t$에 대하여 $q(t) = At^2 + \frac{B}{2}t + 1$로 두면, 모든 자연수 $n$에서 $nP$의 격자점은 $q(n)$개이고 $\operatorname{relint}(nP)$의 격자점은 $q(-n)$개이다.
:::

:::english
Convex lattice polygons and $I(P)$, $B(P)$ are as in the entry on Pick's theorem, and vertices, edges, $\operatorname{relint}$ and $\operatorname{bd}$ are as in the entry on convex polygons. $\operatorname{vol}$ is as in the entry on Jordan measurable sets. $P \subseteq \mathbb{R}^2$ is a convex lattice polygon. For a natural number $n$ and $X \subseteq \mathbb{R}^2$ put $nX = \{nx : x \in X\}$. If $x$, $y$ are the two vertices of an edge $E$ of $P$, the greatest common divisor of all coordinates of $y - x$ (see the entry on lattice points on a segment) is written $g_E$. Interchanging $x$ and $y$ does not change $g_E$.

The following hold.

1. (Lattice points on the boundary) If $n$ is a natural number, the following hold.
   - (i) $nP$ is a convex lattice polygon, $\operatorname{relint}(nP) = n \operatorname{relint} P$ and $\operatorname{bd}(nP) = n \operatorname{bd} P$. The edges of $nP$ are exactly the sets $nE$ for the edges $E$ of $P$.
   - (ii) $B(P)$ is the sum of $g_E$ over all edges $E$ of $P$, and $B(nP) = n B(P)$.
2. (The number of lattice points) Put $A = \operatorname{vol}(P)$ and $B = B(P)$. For every natural number $n$,
   $$
   \begin{aligned}
   |\mathbb{Z}^2 \cap nP| &= An^2 + \frac{B}{2}n + 1, \\
   |\mathbb{Z}^2 \cap \operatorname{relint}(nP)| &= An^2 - \frac{B}{2}n + 1.
   \end{aligned}
   $$
3. (One quadratic expression) For a real number $t$ put $q(t) = At^2 + \frac{B}{2}t + 1$. For every natural number $n$, $nP$ contains $q(n)$ lattice points and $\operatorname{relint}(nP)$ contains $q(-n)$ lattice points.
:::

## 직관

모눈종이에 그린 다각형을 $n$배로 확대하면 안에 드는 교점은 몇 개가 될까요? 넓이가 $n^2$배가 되므로 교점의 수도 대략 $n^2$배로 늘 것입니다. 이 정리는 "대략"을 정확한 식으로 바꿉니다. 가장 큰 항 $An^2$은 넓이이고, 다음 항 $\frac{B}{2}n$은 변 위의 교점을 반쯤 더 센 몫입니다.

변 위의 교점이 정확히 $n$배가 되는 까닭은 이렇습니다. 변 하나를 교점들이 $g$등분하고 있으면, $n$배로 늘린 변은 같은 걸음으로 $ng$등분됩니다. 변마다 한쪽 끝만 세기로 하면 둘레의 교점의 수는 걸음의 수의 합이 되고, 이것이 $n$배가 됩니다.

(3)은 신기한 사실입니다. 식에 $-n$을 넣으면 $n$배로 늘린 다각형의 안쪽 교점만 센 수가 나옵니다. 첫 식에서 경계의 $nB$개를 빼면 가운데 항의 부호만 바뀌기 때문입니다.

## 증명

:::idea
$nP$에 픽의 정리를 쓴다. 넓이는 $n^2$배이다. 경계의 격자점은 모서리마다 $g_E + 1$개이고, 꼭짓점만 두 번 세어진다. 꼭짓점과 모서리의 수가 같으므로 $B(P)$는 $g_E$의 합이고, $g_E$는 $n$배가 된다.
:::

:::hint
경계의 격자점 $x$와 $x$를 품는 모서리 $E$의 쌍을 두 가지로 세어 보십시오.
:::

:::proof
$x$를 $nx$로 보내는 함수 $S_n : \mathbb{R}^2 \to \mathbb{R}^2$는 단사인 선형사상이고 $nX = S_n(X)$이다.

**1의 증명.** (i) [[polytope|다포체]]의 (4)의 (i)과 (ii)에 의해 $nP$는 차원이 $2$인 다포체, 곧 볼록다각형이고 꼭짓점은 정확히 $P$의 꼭짓점 $v$에 대한 $nv$이다. $v \in \mathbb{Z}^2$이면 $nv \in \mathbb{Z}^2$이므로 $nP$는 볼록 격자다각형이다. [[relative-interior-of-a-polytope|다포체의 상대 내부]]의 (6)에 의해 $\operatorname{relint}(nP) = n \operatorname{relint} P$이고, $S_n$이 단사이므로 차집합을 차집합으로 옮겨 $\operatorname{bd}(nP) = n \operatorname{bd} P$이다. [[face-of-a-polytope|다포체의 면]]의 (4)에 의해 $nP$의 면은 정확히 $P$의 면 $F$에 대한 $nF$이고 차원이 같으므로, 모서리에 대한 주장이 나온다.

(ii) $\operatorname{bd} P$의 격자점 $x$와 $x$를 품는 $P$의 모서리 $E$의 순서쌍 $(x, E)$ 전체를 두 가지로 센다. 모서리는 유한 개이고(볼록다각형의 (1)의 (ii)), $\operatorname{bd} P$는 모서리 전부의 합집합이다. $E = \operatorname{conv}\{x, y\}$의 격자점은 선분 위의 격자점의 (2)에 의해 $g_E + 1$개이고 모두 $\operatorname{bd} P$에 든다. $\operatorname{bd} P$의 격자점이 꼭짓점이면 그것을 품는 모서리는 둘이고, 꼭짓점이 아니면 하나이다. 꼭짓점이 아닌 점은 볼록다각형의 (1)의 (iii)에 의해 서로 다른 두 모서리에 함께 들 수 없기 때문이다. 꼭짓점의 수를 $k$라 하면 볼록다각형의 (1)의 (ii)에 의해 모서리의 수도 $k$이다. 꼭짓점은 모두 $\operatorname{bd} P$의 격자점이므로 [[double-counting|두 가지로 세기]]의 (3)에 의해
$$
B(P) + k = \sum_E (g_E + 1) = \sum_E g_E + k
$$
이다. 합은 $P$의 모서리 $E$ 전체에 걸친 것이다. 따라서 $B(P) = \sum_E g_E$이다.

이것을 $nP$에 쓰자. $nP$의 모서리는 $nE$이고, $E$의 두 꼭짓점이 $x$, $y$이면 $nE$의 두 꼭짓점은 $nx$, $ny$이다. $ny - nx = n(y - x)$이므로 선분 위의 격자점의 (1)의 (iii)에 의해 $g_{nE} = n g_E$이다. 서로 다른 $E$의 $nE$는 서로 다르므로 $B(nP) = \sum_E n g_E = n B(P)$이다.

**2의 증명.** $S_n$의 행렬은 단위행렬의 $n$배이므로 [[determinant-of-product|곱의 행렬식]]의 (4)에 의해 행렬식은 $n^2$이고, [[volume-under-linear-map|선형사상이 바꾸는 부피]]의 (3)에 의해 $\operatorname{vol}(nP) = n^2 A$이다. 픽의 정리의 (2)를 볼록 격자다각형 $nP$에 쓰면
$$
\begin{aligned}
|\mathbb{Z}^2 \cap nP| &= \operatorname{vol}(nP) + \frac{B(nP)}{2} + 1 \\
&= An^2 + \frac{B}{2}n + 1
\end{aligned}
$$
이다. 픽의 정리의 (1)에서 $I(nP) = \operatorname{vol}(nP) - \frac{B(nP)}{2} + 1$이므로 둘째 식도 같은 방법으로 나온다.

**3의 증명.** $q(-n) = An^2 - \frac{B}{2}n + 1$이므로 (2)를 다시 적은 것이다.
:::

## 예시와 반례

:::example[내부의 격자점이 하나인 삼각형]
$P$가 $(0, 0)$, $(2, 1)$, $(1, 2)$가 꼭짓점인 삼각형이면 $I(P) = 1$, $B(P) = 3$이고 넓이는 $1 + \frac{3}{2} - 1 = \frac{3}{2}$입니다. 따라서 $nP$의 격자점은 $\frac{3n^2 + 3n + 2}{2}$개, 내부의 격자점은 $\frac{3n^2 - 3n + 2}{2}$개입니다. $n = 1, 2, 3$이면 전체는 $4, 10, 19$개이고 내부는 $1, 4, 10$개입니다.
:::

:::example[직사각형]
$a$, $b$가 자연수이고 $P = \{x : 0 \le x_1 \le a,\ 0 \le x_2 \le b\}$이면 $A = ab$이고 $B = 2(a + b)$입니다. $q(n) = abn^2 + (a + b)n + 1 = (an + 1)(bn + 1)$이고 $q(-n) = (an - 1)(bn - 1)$입니다. 두 식은 가로줄과 세로줄로 바로 센 수와 같습니다.
:::

:::counterexample[꼭짓점이 격자점이 아니면 이차식이 아닐 수 있다]
$P = \left\{x : 0 \le x_1 \le \frac{1}{2},\ 0 \le x_2 \le \frac{1}{2}\right\}$이면 $nP$의 격자점은 $\left(\left\lfloor \frac{n}{2} \right\rfloor + 1\right)^2$개입니다. $n = 1, 2, 3, 4, 5$에서 $1, 4, 4, 9, 9$입니다. $n$의 이차식이라면 잇달은 값의 차 $3, 0, 5, 0$이 일정한 간격으로 변해야 하는데 그렇지 않습니다.
:::

## 확인 질문

:::check[$P$와 $2P$의 격자점이 각각 $8$개와 $21$개인 볼록 격자다각형 $P$의 넓이는 얼마인가요?]
(2)에서 $A + \frac{B}{2} + 1 = 8$이고 $4A + B + 1 = 21$입니다. 첫 식의 두 배 $2A + B + 2 = 16$을 둘째 식에서 빼면 $2A - 1 = 5$이므로 $A = 3$이고 $B = 8$입니다. $I(P) = 0$이고, $(0, 0)$, $(3, 0)$, $(3, 1)$, $(0, 1)$이 꼭짓점인 직사각형이 그런 예입니다.
:::

:::check[$P$의 내부에 격자점이 없어도 $3P$의 내부에는 격자점이 있나요?]
있습니다. $I(P) = 0$이면 픽의 정리에 의해 $A = \frac{B}{2} - 1$이므로 $3P$의 내부의 격자점은 $9A - \frac{3B}{2} + 1 = 3B - 8$개이고, $B \ge 3$이므로 $1$개 이상입니다. $2P$에서는 $4A - B + 1 = B - 3$개이므로 $B = 3$이면 하나도 없습니다.
:::
