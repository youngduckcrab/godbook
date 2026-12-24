---
title: 쌍곡 다각형의 넓이
title_en: Area of Hyperbolic Polygons
aliases: [쌍곡 볼록 다각형의 넓이, 이상 다각형, 이상 다각형의 넓이, 볼록한 이상점 열, area of a hyperbolic polygon, ideal polygon, area of an ideal polygon]
kind: theorem
field: geometry
msc: ["51M25", "51M10"]
level: undergrad
summary: "꼭짓점이 m개인 쌍곡 볼록 다각형의 쌍곡 넓이가 원주율의 m − 2 배에서 각의 합을 뺀 값, 곧 각의 결손임을 증명한다. 쌍곡 삼각형의 영역은 채운 쌍곡 삼각형과 같은 집합이고, 한 꼭짓점에서 부채꼴로 나눈 삼각형의 넓이를 더하면 식이 나온다. 각이 모두 같은 다각형으로 가능한 값이 모두 나오고, 꼭짓점이 모두 이상점인 다각형의 넓이는 원주율의 m − 2 배이다."
requires: [real-number-arithmetic, order-properties-of-reals, mathematical-induction, set-operations, complex-number, cosine-and-sine, definition-of-pi, inverse-cosine, trigonometric-addition-formulas, standard-inner-product, extended-complex-plane, interior-and-closure, hyperbolic-tangent-and-inverses, isometries-of-the-half-plane, hyperbolic-circles-and-topology, hyperbolic-line, hyperbolic-segments-and-rays, hyperbolic-angle, hyperbolic-law-of-cosines, angle-sum-of-a-hyperbolic-triangle, hyperbolic-triangle-examples, sides-of-a-hyperbolic-line, klein-model, hyperbolically-convex-set, hyperbolic-polygon, angles-of-a-hyperbolic-polygon, inscribed-circle-of-a-hyperbolic-triangle, hyperbolic-area, invariance-of-hyperbolic-area, area-and-circumference-of-a-hyperbolic-circle, area-of-a-hyperbolic-triangle]
proof: full
sources:
  - ref: martelli-geometric-topology
    loc: "3.2.3 Polygons, Proposition 3.2.9 와 그 증명, p.80; 그 뒤의 문단과 Corollary 3.2.10, p.81; 6.2.6 Gauss–Bonnet formula, Proposition 6.2.13 의 증명, p.166"
    checked: original
    note: "Proposition 3.2.9 는 각이 α₁, …, αₙ 인 다각형의 넓이가 (n − 2)π − Σαᵢ 라는 것이다. 출처의 다각형은 이상 꼭짓점을 허락하고 그 각을 0 으로 정하므로, (2)와 (6)은 저마다 꼭짓점이 모두 𝔥 의 점인 경우와 모두 이상점인 경우이다. 증명은 'Every polygon decomposes into triangles' 라고 쓰고 삼각형에서 식을 보인다. 이 항목은 나누는 방법으로 한 꼭짓점에서 그은 대각선을 쓰고, 조각이 겹치는 부분의 넓이가 0 임을 확인한다. 그 뒤의 문단은 각의 합이 변의 개수가 같은 유클리드 다각형의 것보다 작고 그 차가 넓이라고 적는다. Proposition 6.2.13 의 증명은 이 식을 2n각형에 써서 닫힌 쌍곡 곡면의 넓이를 셈한다."
  - ref: shifrin-differential-geometry
    loc: "3.2 An Introduction to Hyperbolic Geometry, p.96–97"
    checked: original
    note: "출처는 가우스–보네 공식에서 n각형의 넓이가 (n − 2)π 에서 각의 합을 뺀 값이라고 적는다. 이어 한 점에 꼭지각이 2π/n 인 이등변삼각형 n개를 모아, 각의 합이 2π 인 정 n각형(n ≥ 5)을 만든다. 이등변삼각형의 밑각이 변의 길이에 따라 움직이는 범위를 쓰는 것이 (5)의 증명의 생각과 같다. 이 항목은 가우스–보네 공식을 쓰지 않고, 모은 삼각형들이 볼록 다각형이 되는 것을 클라인 모형에서 확인한다. '각이 모두 π/4 인 팔각형' 예시는 출처의 n = 8 인 경우이다."
  - ref: martelli-coxeter-polyhedra
    loc: "3.1 Polygons, Exercise 23, p.15; 5.13. Right-angled hyperbolic polyhedra, Theorem 58, p.46"
    checked: original
    note: "Exercise 23 은 k ≥ 4 이고 0 이상 π/2 이하인 k개의 수의 합이 (k − 2)π 보다 작으면 그것을 차례로 각으로 갖는 다각형이 있다는 문제이다. (5)는 각이 모두 같은 경우만 다루고, 각이 π/2 보다 커도 된다. Theorem 58 의 (1)은 각이 모두 직각인 정 k각형(k ≥ 5)과 이상적인 정 h각형(h ≥ 3)을 든다. '각이 모두 π/2 인 오각형과 육각형' 예시가 앞의 것의 k = 5, 6 이다."
  - ref: petrunin-euclidean-plane
    loc: "20 Area, G Triangles, 20.19 Exercise, p.173; 20.19 의 풀이, p.195; 11 Neutral plane, C The defect, 11.12 Classroom exercise, p.87"
    checked: original
    note: "20.19 의 풀이는 유클리드 평면에서 볼록 다각형을 한 꼭짓점에서 그은 대각선으로 잘라 solid triangle 로 나눈다. (2)의 증명도 이렇게 나눈다. 11.12 는 삼각형을 나누면 각의 결손이 더해진다는 문제로, (3)의 (i)이 대각선으로 자른 다각형의 넓이에서 같은 꼴의 등식이다."
status: reviewed
review_note: "2026-12-24 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-24
added: 2026-12-23
---

:::statement
볼록한 꼭짓점 열과 첨자의 약속, $\overline{A_i}$, 쌍곡 볼록 다각형과 그 꼭짓점·대각선, 쌍곡 삼각형의 영역은 [[hyperbolic-polygon|쌍곡 볼록 다각형]], 다각형의 각과 각의 결손은 [[angles-of-a-hyperbolic-polygon|쌍곡 볼록 다각형의 각]], 쌍곡 삼각형은 [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]], 삼각형의 "안"은 [[inscribed-circle-of-a-hyperbolic-triangle|쌍곡 삼각형의 내접원]]의 것이다. $\operatorname{area}_{\mathfrak{H}}$는 [[hyperbolic-area|쌍곡 넓이]], 채운 쌍곡 삼각형 $\operatorname{Fill}(X, Y, Z)$, 직선 $L_{XY}$, 직선의 $X$ 쪽과 닫힌 $X$ 쪽, 이상 삼각형, 이상점 $X$에 대한 $f(X)$는 [[area-of-a-hyperbolic-triangle|쌍곡 삼각형의 넓이]], 이상점은 [[hyperbolic-line|쌍곡 직선]]의 것이다. 내부는 [[interior-and-closure]]의 것이고 $\mathfrak{H}$에서 말한다. $m$은 $3$ 이상인 정수이고, 꼭짓점이 $m$개인 쌍곡 볼록 다각형을 **쌍곡 볼록 $m$각형**이라 부른다.

**이상 다각형.** $X_1, \dots, X_m$이 서로 다른 이상점의 열이고 첨자는 법 $m$으로 읽는다. $X_i$, $X_{i+1}$이 아닌 나머지 $m - 2$개의 이상점은 직선 $L_{X_iX_{i+1}}$에 놓이지 않는다. 모든 $i$에서 나머지 이상점의 쪽이 모두 $L_{X_iX_{i+1}}$의 같은 쪽일 때 이 열을 **볼록한 이상점 열**이라 하고, 그 쪽에 $L_{X_iX_{i+1}}$을 더한 닫힌 쌍곡 반평면을 $\overline{B_i}$로 쓴다. 이때
$$
\mathcal{I} = \overline{B_1} \cap \overline{B_2} \cap \dots \cap \overline{B_m}
$$
을 이 열을 꼭짓점으로 하는 **이상 $m$각형**(ideal $m$-gon)이라 한다. $\mathcal{I}$는 $\mathfrak{H}$의 부분집합이고 꼭짓점을 원소로 갖지 않는다.

다음이 성립한다. (2)와 (3)에서 $\mathcal{P}$는 볼록한 꼭짓점 열 $P_1, \dots, P_m$을 꼭짓점으로 하는 쌍곡 볼록 다각형이고, $\alpha_i$는 꼭짓점 $P_i$의 각이다.

1. (**영역과 채운 삼각형**) $PQR$가 쌍곡 삼각형이면 그 영역은 $\operatorname{Fill}(P, Q, R)$와 같은 집합이다. 이 집합의 내부는 $PQR$의 안에 있는 점 전체의 집합이다.
2. (**넓이는 각의 결손이다**) $\mathcal{P}$는 쌍곡 넓이를 갖고
   $$
   \begin{aligned}
   \operatorname{area}_{\mathfrak{H}}(\mathcal{P}) &= (m - 2)\pi \\
   &\quad - (\alpha_1 + \dots + \alpha_m)
   \end{aligned}
   $$
   이다. 이 값은 $0$보다 크고 $(m - 2)\pi$보다 작다. $m = 3$이면 쌍곡 삼각형의 넓이의 (5)의 식과 같은 식이다.
3. (**자르기와 포함**)
   - (i) $\mathcal{P}$를 대각선으로 자른 두 다각형의 쌍곡 넓이의 합은 $\operatorname{area}_{\mathfrak{H}}(\mathcal{P})$이다.
   - (ii) $\mathcal{Q}$가 쌍곡 볼록 다각형이고 $\mathcal{Q} \subseteq \mathcal{P}$이며 $\mathcal{Q} \ne \mathcal{P}$이면 $\operatorname{area}_{\mathfrak{H}}(\mathcal{Q}) < \operatorname{area}_{\mathfrak{H}}(\mathcal{P})$이다. 두 다각형의 꼭짓점의 개수는 달라도 된다.
4. (**각이 주어졌을 때의 값**) 쌍곡 볼록 $m$각형에 대하여 다음이 성립한다.
   - (i) 각이 모두 $\theta$이면 넓이는 $(m - 2)\pi - m\theta$이고 $\theta < \dfrac{(m - 2)\pi}{m}$이다.
   - (ii) $k$가 정수이고 각이 모두 $\dfrac{2\pi}{k}$이면 $k \ge 3$이고 $(m - 2)(k - 2) > 4$이며, 넓이는
     $$
     \frac{(m - 2)(k - 2) - 4}{k}\,\pi
     $$
     이다.
   - (iii) $k_1, \dots, k_m$이 정수이고 모든 $i$에서 $P_i$의 각이 $\dfrac{\pi}{k_i}$이면, 모든 $i$에서 $k_i \ge 2$이고 넓이는
     $$
     \Bigl(m - 2 - \frac{1}{k_1} - \dots - \frac{1}{k_m}\Bigr)\pi
     $$
     이다. 이 값은 양수이다. 특히 각이 모두 $\dfrac{\pi}{2}$이면 $m \ge 5$이고 넓이는 $\dfrac{(m - 4)\pi}{2}$이다.
5. (**가능한 값**)
   - (i) $0 < \theta < \dfrac{(m - 2)\pi}{m}$이면, 각이 모두 $\theta$이고 변의 길이가 모두 같은 쌍곡 볼록 $m$각형이 있다.
   - (ii) $0 < t < (m - 2)\pi$이면 쌍곡 넓이가 $t$인 쌍곡 볼록 $m$각형이 있다.
6. (**이상 다각형의 넓이**) $\mathcal{I}$가 볼록한 이상점 열 $X_1, \dots, X_m$을 꼭짓점으로 하는 이상 $m$각형이라 하자. $\mathcal{I}$는 쌍곡 볼록이고
   $$
   \begin{aligned}
   \mathcal{I} = {}&\operatorname{Fill}(X_1, X_2, X_3) \\
   &\cup \operatorname{Fill}(X_1, X_3, X_4) \cup \cdots \\
   &\cup \operatorname{Fill}(X_1, X_{m-1}, X_m)
   \end{aligned}
   $$
   이며, 서로 다른 두 조각의 교집합의 쌍곡 넓이는 $0$이다. 그리고
   $$
   \operatorname{area}_{\mathfrak{H}}(\mathcal{I}) = (m - 2)\pi
   $$
   이다. $m = 3$이면 서로 다른 세 이상점은 언제나 볼록한 이상점 열이고 $\mathcal{I}$는 이상 삼각형이다.

이상 꼭짓점의 각을 $0$으로 세면 (2)와 (6)은 같은 식이다. $m \ge 4$이고 꼭짓점에 $\mathfrak{H}$의 점과 이상점이 섞인 다각형은 이 항목에서 정의하지 않는다. $m = 3$이면서 섞인 경우는 쌍곡 삼각형의 넓이의 (4)이다.
:::

:::english
Convex vertex sequences with their index convention, $\overline{A_i}$, convex hyperbolic polygons with their vertices and diagonals, and the region of a hyperbolic triangle are those of the entry on convex hyperbolic polygons; the angles and the angular defect of a polygon, hyperbolic triangles and the points inside a triangle $PQR$ are those of their entries. $\operatorname{area}_{\mathfrak{H}}$, the filled triangle $\operatorname{Fill}(X, Y, Z)$, the line $L_{XY}$, the (closed) $X$ side of a line, ideal triangles, ideal points and $f(X)$ for an ideal point $X$ are also as before. Interiors are taken in $\mathfrak{H}$. Let $m \ge 3$ be an integer. A convex hyperbolic polygon with $m$ vertices is called a **convex hyperbolic $m$-gon**.

**Ideal polygons.** Let $X_1, \dots, X_m$ be distinct ideal points, with indices read modulo $m$. The $m - 2$ ideal points other than $X_i$, $X_{i+1}$ do not lie on $L_{X_iX_{i+1}}$. If for every $i$ the sides of $L_{X_iX_{i+1}}$ given by these points are all the same side, the sequence is called a **convex sequence of ideal points**, and that side together with $L_{X_iX_{i+1}}$ is written $\overline{B_i}$. Then
$$
\mathcal{I} = \overline{B_1} \cap \overline{B_2} \cap \dots \cap \overline{B_m}
$$
is called the **ideal $m$-gon** with these vertices. It is a subset of $\mathfrak{H}$ and does not contain its vertices.

The following hold. In (2) and (3), $\mathcal{P}$ is the convex hyperbolic polygon with vertices $P_1, \dots, P_m$, and $\alpha_i$ is its angle at $P_i$.

1. (**Region and filled triangle**) If $PQR$ is a hyperbolic triangle, its region is the same set as $\operatorname{Fill}(P, Q, R)$. The interior of this set is the set of all points inside $PQR$.
2. (**The area is the defect**) $\mathcal{P}$ has a hyperbolic area, and
   $$
   \begin{aligned}
   \operatorname{area}_{\mathfrak{H}}(\mathcal{P}) &= (m - 2)\pi \\
   &\quad - (\alpha_1 + \dots + \alpha_m).
   \end{aligned}
   $$
   This is greater than $0$ and less than $(m - 2)\pi$. For $m = 3$ it is the formula in (5) of the entry on the area of a hyperbolic triangle.
3. (**Cutting and inclusion**)
   - (i) The hyperbolic areas of the two polygons into which a diagonal cuts $\mathcal{P}$ add up to $\operatorname{area}_{\mathfrak{H}}(\mathcal{P})$.
   - (ii) If $\mathcal{Q}$ is a convex hyperbolic polygon with $\mathcal{Q} \subseteq \mathcal{P}$ and $\mathcal{Q} \ne \mathcal{P}$, then $\operatorname{area}_{\mathfrak{H}}(\mathcal{Q}) < \operatorname{area}_{\mathfrak{H}}(\mathcal{P})$. The two polygons may have different numbers of vertices.
4. (**Values for given angles**) For a convex hyperbolic $m$-gon the following hold.
   - (i) If all angles are $\theta$, the area is $(m - 2)\pi - m\theta$, and $\theta < \dfrac{(m - 2)\pi}{m}$.
   - (ii) If $k$ is an integer and all angles are $\dfrac{2\pi}{k}$, then $k \ge 3$, $(m - 2)(k - 2) > 4$, and the area is
     $$
     \frac{(m - 2)(k - 2) - 4}{k}\,\pi.
     $$
   - (iii) If $k_1, \dots, k_m$ are integers and the angle at $P_i$ is $\dfrac{\pi}{k_i}$ for every $i$, then $k_i \ge 2$ for every $i$ and the area is
     $$
     \Bigl(m - 2 - \frac{1}{k_1} - \dots - \frac{1}{k_m}\Bigr)\pi,
     $$
     which is positive. In particular, if all angles are $\dfrac{\pi}{2}$, then $m \ge 5$ and the area is $\dfrac{(m - 4)\pi}{2}$.
5. (**Possible values**)
   - (i) If $0 < \theta < \dfrac{(m - 2)\pi}{m}$, there is a convex hyperbolic $m$-gon all of whose angles are $\theta$ and all of whose sides have the same length.
   - (ii) If $0 < t < (m - 2)\pi$, there is a convex hyperbolic $m$-gon of hyperbolic area $t$.
6. (**Area of an ideal polygon**) Let $\mathcal{I}$ be the ideal $m$-gon whose vertices are the convex sequence of ideal points $X_1, \dots, X_m$. Then $\mathcal{I}$ is hyperbolically convex,
   $$
   \begin{aligned}
   \mathcal{I} = {}&\operatorname{Fill}(X_1, X_2, X_3) \\
   &\cup \operatorname{Fill}(X_1, X_3, X_4) \cup \cdots \\
   &\cup \operatorname{Fill}(X_1, X_{m-1}, X_m),
   \end{aligned}
   $$
   the intersection of any two different pieces has hyperbolic area $0$, and
   $$
   \operatorname{area}_{\mathfrak{H}}(\mathcal{I}) = (m - 2)\pi.
   $$
   For $m = 3$, any three distinct ideal points form a convex sequence and $\mathcal{I}$ is an ideal triangle.

If the angle at an ideal vertex is counted as $0$, then (2) and (6) are the same formula. Polygons with $m \ge 4$ whose vertices include both points of $\mathfrak{H}$ and ideal points are not defined here. The mixed case with $m = 3$ is (4) of the entry on the area of a hyperbolic triangle.
:::

## 직관

삼각형의 넓이가 각의 결손이라는 것을 알면 다각형은 잘라서 더하면 됩니다. 한 꼭짓점에서 다른 꼭짓점들로 대각선을 그으면 삼각형이 $m - 2$개 나옵니다. 넓이도 더해지고 각의 결손도 더해지므로, 삼각형에서 같은 두 수는 다각형에서도 같습니다. 식의 $(m - 2)\pi$는 조각마다 $\pi$를 하나씩 센 것입니다.

유클리드 평면의 볼록 $m$각형은 각의 합이 $(m - 2)\pi$입니다. 쌍곡 거리에서는 각의 합이 이보다 모자라고, 모자란 만큼이 넓이입니다. 그래서 각을 모두 알면 변의 길이를 몰라도 넓이를 압니다. 각이 $\pi$의 유리수 배이면 넓이도 $\pi$의 유리수 배입니다.

(5)의 다각형은 한 점 둘레에 꼭지각이 $2\pi/m$인 이등변삼각형 $m$개를 모아 만듭니다. 다리가 아주 짧으면 유클리드 정다각형과 거의 같아 각이 $(m - 2)\pi/m$에 가깝습니다. 다리를 늘이면 각이 줄어 $0$에 가까워지고, 그동안 넓이는 $0$ 근처에서 $(m - 2)\pi$ 근처까지 커집니다. 그 끝값 $(m - 2)\pi$는 꼭짓점이 모두 이상점일 때의 넓이입니다.

증명에서 넓이를 새로 적분하는 곳은 없습니다. 확인할 것은 자른 조각이 정말 삼각형의 넓이에서 다룬 집합과 같은지와, 조각이 겹치는 부분의 넓이가 $0$인지입니다. (1)이 앞의 것을 맡습니다. 이상 다각형에서는 꼭짓점 하나를 $[1 : 0]$으로 옮기면 나머지 꼭짓점이 실수축에 크기순으로 늘어서고, 대각선이 세로 직선이 되어 조각이 눈에 보입니다.

## 증명

:::idea
(2)는 다각형을 한 꼭짓점에서 부채꼴로 나누고, 조각마다 삼각형의 넓이가 각의 결손임을 쓴 뒤 결손을 더한다. (5)는 클라인 모형에서 원점이 중심인 유클리드 정다각형의 꼭짓점을 잡고, 이등변삼각형의 밑각이 움직이는 범위를 쓴다. (6)은 꼭짓점 하나를 $[1 : 0]$으로 옮겨 나머지 꼭짓점의 순서를 읽는다.
:::

:::hint
$P_1$에서 그은 대각선이 나눈 두 삼각형의 교집합은 어떤 집합이고, 그 넓이는 얼마인가?
:::

:::hint
중심이 $i$이고 $i$에서의 각이 $2\pi/m$인 이등변삼각형을 $m$개 모으면, 다각형의 한 각은 밑각 몇 개로 이루어지는가?
:::

:::hint
$x$, $u$, $v$가 실수일 때 계수가 $(1, -(u + v), uv)$인 쌍곡 직선에 대하여 이상점 $[x : 1]$의 쪽을 정하는 수는 $(x - u)(x - v)$이다. 이 수가 모두 양수라는 것은 꼭짓점들의 순서에 대해 무엇을 말하는가?
:::

:::proof
**(1)** $P_1 = P$, $P_2 = Q$, $P_3 = R$로 두면 [[hyperbolic-polygon|쌍곡 볼록 다각형]]의 (5)에 의해 볼록한 꼭짓점 열이다. $\overline{A_1}$은 $L_{PQ}$에 $L_{PQ}$의 두 쪽 가운데 $R$가 드는 쪽을 더한 것이므로 $L_{PQ}$의 닫힌 $R$ 쪽이다. 같은 까닭으로 $\overline{A_2}$는 $L_{QR}$의 닫힌 $P$ 쪽, $\overline{A_3}$은 $L_{RP}$의 닫힌 $Q$ 쪽이다. 영역은 이 셋의 교집합이고, 그것은 $\operatorname{Fill}(P, Q, R)$의 정의이다. 같은 항목의 (2)에 의해 내부는 $A_1 \cap A_2 \cap A_3$이다. 어떤 점이 여기에 든다는 것은 $L_{PQ}$에 대하여 $R$와, $L_{QR}$에 대하여 $P$와, $L_{RP}$에 대하여 $Q$와 같은 쪽에 있다는 것이고, 이것이 $PQR$의 안에 있다는 말의 정의이다.

**(2)** $2 \le k \le m - 1$일 때 쌍곡 삼각형 $P_1P_kP_{k+1}$의 영역을 $\mathcal{T}_k$라 하자. [[hyperbolic-polygon|쌍곡 볼록 다각형]]의 (7)에 의해 $\mathcal{P}$는 이 $m - 2$개의 집합의 합집합이고, 서로 다른 둘의 교집합은 쌍곡 선분이거나 한 점 집합이다. 이런 교집합의 쌍곡 넓이는 [[hyperbolic-area|쌍곡 넓이]]의 (4)에 의해 $0$이다. (1)과 [[area-of-a-hyperbolic-triangle|쌍곡 삼각형의 넓이]]의 (2)와 (5)에 의해 $\mathcal{T}_k$는 닫힌집합이고 쌍곡 넓이를 가지며, 그 값은 삼각형 $P_1P_kP_{k+1}$의 각의 결손이다. 따라서 [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (2)에 의해 $\mathcal{P}$는 쌍곡 넓이를 갖고, 그 값은 이 결손들의 합이다. [[angles-of-a-hyperbolic-polygon|쌍곡 볼록 다각형의 각]]의 (4)의 (ii)에 의해 그 합은 $\mathcal{P}$의 각의 결손이다. 결손은 같은 (4)의 (i)에 의해 양수이고, 같은 항목의 (1)에 의해 $\alpha_i$가 모두 양수이므로 $(m - 2)\pi$보다 작다. $m = 3$이면 조각은 $\mathcal{T}_2 = \mathcal{P}$ 하나이고 식은 쌍곡 삼각형의 넓이의 (5)의 (i)이다.

**(3)** (i) 자른 두 다각형의 넓이는 (2)에 의해 저마다 각의 결손이고, [[angles-of-a-hyperbolic-polygon|쌍곡 볼록 다각형의 각]]의 (4)의 (ii)에 의해 두 결손의 합은 $\mathcal{P}$의 각의 결손이다. 이것은 (2)에 의해 $\operatorname{area}_{\mathfrak{H}}(\mathcal{P})$이다.

(ii) $\mathcal{P}$의 내부를 $U$라 하자. $U \subseteq \mathcal{Q}$라면 $\mathcal{Q}$는 콤팩트이므로 닫힌집합이고([[hyperbolic-polygon|쌍곡 볼록 다각형]]의 (1)), $\mathcal{P}$가 $U$의 폐포이므로(같은 항목의 (2)) $\mathcal{P} \subseteq \mathcal{Q}$가 되어 $\mathcal{Q} \ne \mathcal{P}$에 어긋난다. 따라서 $U - \mathcal{Q}$는 공집합이 아니다. 이것은 열린집합이므로 그 점 하나를 중심으로 하는 열린 쌍곡 원판을 포함하고, 반지름을 반으로 줄인 닫힌 쌍곡 원판 $D$도 포함한다. [[area-and-circumference-of-a-hyperbolic-circle|쌍곡원판의 넓이와 둘레]]의 (1)에 의해 $D$는 쌍곡 넓이를 갖고 $\operatorname{area}_{\mathfrak{H}}(D) > 0$이다. $D \cap \mathcal{Q} = \emptyset$이므로 [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (2)에 의해 $D \cup \mathcal{Q}$는 쌍곡 넓이를 갖고 그 값은 $\operatorname{area}_{\mathfrak{H}}(D) + \operatorname{area}_{\mathfrak{H}}(\mathcal{Q})$이다. $D \cup \mathcal{Q} \subseteq \mathcal{P}$이므로 같은 항목의 (3)의 (i)에 의해 이 값은 $\operatorname{area}_{\mathfrak{H}}(\mathcal{P})$ 이하이다. 따라서 $\operatorname{area}_{\mathfrak{H}}(\mathcal{Q}) < \operatorname{area}_{\mathfrak{H}}(\mathcal{P})$이다.

**(4)** (i)의 식은 (2)에서 바로 나오고, 넓이가 양수이므로 $m\theta < (m - 2)\pi$이다.

(ii) 다각형의 각은 $0$보다 크고 $\pi$보다 작으므로 $0 < \dfrac{2\pi}{k} < \pi$이고, $k$는 $2$보다 큰 정수이다. (i)에 의해 넓이는
$$
\begin{aligned}
&(m - 2)\pi - \frac{2m\pi}{k} \\
&\quad = \frac{(m - 2)k - 2m}{k}\,\pi \\
&\quad = \frac{(m - 2)(k - 2) - 4}{k}\,\pi
\end{aligned}
$$
이다. 이 값과 $k$가 양수이므로 $(m - 2)(k - 2) > 4$이다.

(iii) $0 < \dfrac{\pi}{k_i} < \pi$이므로 $k_i$는 $1$보다 큰 정수이다. 식과 양수라는 것은 (2)이다. $k_i$가 모두 $2$이면 넓이는 $\Bigl(m - 2 - \dfrac{m}{2}\Bigr)\pi = \dfrac{(m - 4)\pi}{2}$이고, 이것이 양수이므로 $m \ge 5$이다.

**(5)** (i) $r$가 양의 실수일 때 $\rho = \tanh r$로 두면 $0 < \rho < 1$이다([[hyperbolic-tangent-and-inverses|쌍곡탄젠트와 역쌍곡함수]]의 (3)). 정수 $k$에 대하여
$$
x_k = \Bigl(\rho\cos\frac{2\pi k}{m},\ \rho\sin\frac{2\pi k}{m}\Bigr)
$$
라 하면 $\lVert x_k \rVert = \rho$이고 $x_{k+m} = x_k$이다. [[klein-model|클라인 모형]]의 (1)에 의해 $\operatorname{Kl}(P_k) = x_k$인 $P_k \in \mathfrak{H}$가 하나씩 있다.

*볼록한 꼭짓점 열이다.* 정수 $k$마다
$$
\begin{aligned}
u_k = \Bigl(&\cos\frac{(2k + 1)\pi}{m}, \\
&\sin\frac{(2k + 1)\pi}{m}\Bigr)
\end{aligned}
$$
로 두면 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)에 의해
$$
\begin{aligned}
&\langle x_{k+s}, u_k \rangle \\
&\quad = \rho\cos\frac{(2s - 1)\pi}{m}
\end{aligned}
$$
이다. $s = 0$과 $s = 1$에서 이 값은 $\rho\cos\dfrac{\pi}{m}$이다. $2 \le s \le m - 1$이면 $\varphi = \dfrac{(2s - 1)\pi}{m}$는 $\dfrac{3\pi}{m} \le \varphi \le 2\pi - \dfrac{3\pi}{m}$를 만족한다. $\varphi$와 $2\pi - \varphi$ 가운데 $\pi$ 이하인 것을 $\varphi'$이라 하면 $\cos\varphi = \cos\varphi'$이고 $\dfrac{\pi}{m} < \dfrac{3\pi}{m} \le \varphi' \le \pi$이다. $\cos$는 $[0, \pi]$에서 순감소이므로([[inverse-cosine|아크코사인]]의 (1)) 이때
$$
\langle x_{k+s}, u_k \rangle < \rho\cos\frac{\pi}{m}
$$
이다. 특히 $x_1, \dots, x_m$은 서로 다르고, 따라서 $P_1, \dots, P_m$도 서로 다르다.

$\mathbb{R}^2$의 직선 $\{x : \langle x, u_k \rangle = \rho\cos\frac{\pi}{m}\}$은 $x_k$와 $x_{k+1}$을 지나고, 이 두 점은 $B(0_{\mathbb{R}^2}, 1)$의 점이다. 클라인 모형의 (2)의 (ii)에 의해 이 직선과 $B(0_{\mathbb{R}^2}, 1)$의 교집합은 어떤 쌍곡 직선의 $\operatorname{Kl}$에 의한 상이고, 그 쌍곡 직선은 $P_k$와 $P_{k+1}$을 지난다. 두 점을 지나는 쌍곡 직선은 하나이므로([[hyperbolic-line|쌍곡 직선]]의 (3)) 그것은 $L_k$이다. 클라인 모형의 (2)의 (iii)에 의해 $\langle \operatorname{Kl}(z), u_k \rangle < \rho\cos\frac{\pi}{m}$인 점 $z$ 전체가 $L_k$의 한 열린 쪽이고, $P_k$, $P_{k+1}$이 아닌 꼭짓점은 모두 거기에 든다. 따라서 $P_1, \dots, P_m$은 볼록한 꼭짓점 열이고 그 쪽이 $A_k$이다. $\operatorname{Kl}(i) = 0_{\mathbb{R}^2}$이고 $m \ge 3$에서 $0 < \rho\cos\frac{\pi}{m}$이므로 $i$는 모든 $A_k$에 든다.

*각과 변의 길이.* 클라인 모형의 (4)에 의해 모든 $k$에서 $\tanh d_{\mathfrak{H}}(i, P_k) = \rho$이므로 $d_{\mathfrak{H}}(i, P_k) = r$이고,
$$
\cos\angle_i(P_k, P_{k+1}) = \cos\frac{2\pi}{m}
$$
이다. $0 < \dfrac{2\pi}{m} < \pi$이므로 이 각은 $\dfrac{2\pi}{m}$이다. 그러므로 [[hyperbolic-angle|쌍곡 각]]의 (2)의 (iii)에 의해 $i$, $P_k$, $P_{k+1}$은 쌍곡 삼각형을 이룬다. 이 삼각형들은 두 변의 길이가 $r$이고 그 사이의 각이 $\dfrac{2\pi}{m}$이다. [[hyperbolic-law-of-cosines|쌍곡 코사인 법칙]]의 (1)에 의해 셋째 변의 길이 $d_{\mathfrak{H}}(P_k, P_{k+1})$이 $k$와 무관하고, 같은 항목의 (2)에 의해 나머지 두 각도 $k$와 무관하다. [[hyperbolic-triangle-examples|쌍곡 삼각형의 예]]의 (2)를 꼭지각 $\dfrac{2\pi}{m}$에 쓰면 이 두 각은 서로 같고, 그 값 $\beta(r)$를 정하는 함수 $\beta$는 양의 실수 전체에서 $\Bigl(0, \dfrac{(m - 2)\pi}{2m}\Bigr)$로의 전단사이다. $i$는 다각형의 내부에 들고 $P_k$와 다르므로 [[angles-of-a-hyperbolic-polygon|쌍곡 볼록 다각형의 각]]의 (3)의 (i)에 의해
$$
\begin{aligned}
\alpha_k &= \angle_{P_k}(P_{k-1}, i) \\
&\quad + \angle_{P_k}(i, P_{k+1}) \\
&= 2\beta(r)
\end{aligned}
$$
이다. $0 < \theta < \dfrac{(m - 2)\pi}{m}$이면 $\beta(r) = \dfrac{\theta}{2}$인 양의 실수 $r$가 있고, 이 $r$로 만든 다각형이 구하는 것이다.

(ii) $\theta = \dfrac{(m - 2)\pi - t}{m}$로 두면 $0 < \theta < \dfrac{(m - 2)\pi}{m}$이다. (i)의 다각형의 넓이는 (4)의 (i)에 의해 $(m - 2)\pi - m\theta = t$이다.

**(6)** $X_1, \dots, X_m$이 볼록한 이상점 열이라 하자. 나머지 이상점이 $L_{X_iX_{i+1}}$에 놓이지 않는 것은 쌍곡 직선의 이상점이 정확히 둘이기 때문이다([[hyperbolic-line|쌍곡 직선]]의 (5)). $m = 3$이면 나머지 점이 하나뿐이므로 조건은 언제나 성립하고, $\mathcal{I}$는 $\operatorname{Fill}(X_1, X_2, X_3)$의 정의와 같은 집합이다. $\mathcal{I}$는 닫힌 쌍곡 반평면의 교집합이므로 [[hyperbolically-convex-set|쌍곡 볼록집합]]의 (3)에 의해 쌍곡 볼록이다.

*옮기기.* $f$가 쌍곡 등거리사상이면 [[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (6)과 쌍곡 삼각형의 넓이의 (1)에 의해 $f$는 직선 $L_{X_iX_{i+1}}$을 $L_{f(X_i)f(X_{i+1})}$로, 그 $X_j$ 쪽을 $f(X_j)$ 쪽으로 보낸다. 그래서 $f(X_1), \dots, f(X_m)$도 볼록한 이상점 열이고 그 이상 다각형은 $f(\mathcal{I})$이다. 조각도 $f(\operatorname{Fill}(X, Y, Z)) = \operatorname{Fill}(f(X), f(Y), f(Z))$로 옮겨지고(쌍곡 삼각형의 넓이의 (2)의 (i)), 쌍곡 넓이는 바뀌지 않는다([[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (4)). 쌍곡 삼각형의 넓이의 (6)에 의해 $X_1$, $X_2$, $X_3$을 차례로 $[1 : 0]$, $\jmath(0)$, $\jmath(1)$로 보내는 쌍곡 등거리사상이 있다. 그러므로 $X_1 = [1 : 0]$, $X_2 = \jmath(0)$, $X_3 = \jmath(1)$이라 해도 된다. 여기서 $\jmath(z) = [z : 1]$은 [[extended-complex-plane|확장된 복소평면]]의 것이다. $2 \le k \le m$이면 $X_k = \jmath(x_k)$인 실수 $x_k$가 있고, 이 수들은 서로 다르며 $x_2 = 0$, $x_3 = 1$이다.

*순서.* $2 \le i \le m - 1$이라 하자. 계수가 $(1, -(x_i + x_{i+1}), x_ix_{i+1})$인 쌍곡 직선은 $\jmath(x_i)$와 $\jmath(x_{i+1})$을 이상점으로 가지므로 $L_{X_iX_{i+1}}$이다. $[s : t]$의 쪽을 정하는 수 $s^2 - (x_i + x_{i+1})st + x_ix_{i+1}t^2$은 $[1 : 0]$에서 $1$이고 $\jmath(x)$에서 $(x - x_i)(x - x_{i+1})$이다. $X_1 = [1 : 0]$의 쪽과 다른 나머지 꼭짓점의 쪽이 같으므로, $2 \le j \le m$이고 $j$가 $i$도 $i + 1$도 아니면
$$
(x_j - x_i)(x_j - x_{i+1}) > 0
$$
이다. 곧 $x_j$는 $x_i$와 $x_{i+1}$ 사이에 있지 않다.

이것으로 $2 \le k \le m - 1$인 모든 $k$에서 $x_k < x_{k+1}$임을 $k$에 대한 귀납으로 보인다. $k = 2$이면 $0 < 1$이다. $3 \le k \le m - 1$이고 $x_{k-1} < x_k$라 하자. $x_{k+1} < x_k$라면, $x_{k+1}$이 $x_{k-1}$과 $x_k$ 사이에 있지 않으므로 $x_{k+1} < x_{k-1}$이다. 그러면 $x_{k-1}$이 $x_{k+1}$과 $x_k$ 사이에 있게 되어 어긋난다. 따라서 $x_k < x_{k+1}$이다.

*나누기.* $z \in \mathfrak{H}$와 $2 \le i \le m - 1$에 대하여
$$
\begin{aligned}
g_i(z) &= |z|^2 - (x_i + x_{i+1})\operatorname{Re} z \\
&\quad + x_ix_{i+1} \\
&= (\operatorname{Re} z - x_i)(\operatorname{Re} z - x_{i+1}) \\
&\quad + (\operatorname{Im} z)^2
\end{aligned}
$$
로 둔다. 위에서 본 대로 $\overline{B_i}$는 $L_{X_iX_{i+1}}$의 닫힌 $[1 : 0]$ 쪽이므로 $g_i(z) \ge 0$인 점 전체이다. $L_{X_1X_2}$는 계수가 $(0, 1, -x_2)$인 세로 쌍곡 직선이고 $\jmath(x)$에서의 수는 $x - x_2$이다. 다른 꼭짓점에서 이 수는 양수이므로 $\overline{B_1}$은 $x_2 \le \operatorname{Re} z$인 점 전체이다. 마찬가지로 $\overline{B_m}$은 $\operatorname{Re} z \le x_m$인 점 전체이다. 따라서 $\mathcal{I}$는 $x_2 \le \operatorname{Re} z \le x_m$이고 모든 $i$에서 $g_i(z) \ge 0$인 $z \in \mathfrak{H}$ 전체이다.

$2 \le i \le m - 1$일 때 $F_i = \operatorname{Fill}(X_1, X_i, X_{i+1})$이라 하자. $x_i < x_{i+1}$이므로 정의에 의해 $F_i$는 $x_i \le \operatorname{Re} z \le x_{i+1}$이고 $g_i(z) \ge 0$인 $z \in \mathfrak{H}$ 전체이다. $x_i \le \operatorname{Re} z \le x_{i+1}$이고 $j \ne i$이면 $\operatorname{Re} z - x_j$와 $\operatorname{Re} z - x_{j+1}$은 둘 다 $0$ 이상이거나 둘 다 $0$ 이하이므로 $g_j(z) \ge (\operatorname{Im} z)^2 > 0$이다. 그러므로 $\mathcal{I}$의 점 가운데 $x_i \le \operatorname{Re} z \le x_{i+1}$인 것 전체는 $F_i$이다. $x_2 \le \operatorname{Re} z \le x_m$인 점은 이런 띠 가운데 하나에 들므로 $\mathcal{I} = F_2 \cup \dots \cup F_{m-1}$이다.

*넓이.* $i < l$이면 $F_i \cap F_l$의 점 $z$는 $x_l \le \operatorname{Re} z \le x_{i+1} \le x_l$을 만족하므로 세로 쌍곡 직선 하나에 포함된다. $F_i \cap F_l$은 닫힌집합이므로 [[hyperbolic-area|쌍곡 넓이]]의 (4)에 의해 그 쌍곡 넓이는 $0$이다. $F_i$는 이상 삼각형이고 쌍곡 넓이는 $\pi$이다(쌍곡 삼각형의 넓이의 (6)). 조각이 $m - 2$개이므로 [[invariance-of-hyperbolic-area|쌍곡 넓이의 가법성과 불변]]의 (2)에 의해 $\operatorname{area}_{\mathfrak{H}}(\mathcal{I}) = (m - 2)\pi$이다.
:::

## 예시와 반례

:::example[각이 모두 π/2 인 오각형과 육각형]
$\tfrac{\pi}{2} < \tfrac{3\pi}{5}$이므로 (5)에 의해 각이 모두 직각인 쌍곡 볼록 오각형이 있고, 넓이는 (4)의 (iii)에 의해 $\tfrac{\pi}{2}$입니다. 각이 모두 직각인 육각형의 넓이는 $\pi$입니다. 각이 모두 직각인 사각형은 없습니다. 식에 $m = 4$를 넣으면 넓이가 $0$이 되기 때문입니다.
:::

:::example[각이 모두 π/4 인 팔각형]
$m = k = 8$이면 (4)의 (ii)의 식은 $\tfrac{6 \cdot 6 - 4}{8}\pi = 4\pi$입니다. 각의 합은 $8 \cdot \tfrac{\pi}{4} = 2\pi$이고 $6\pi - 2\pi$도 $4\pi$입니다. 한 점에 팔각형 여덟 개의 꼭짓점을 모으면 각이 꼭 $2\pi$가 됩니다.
:::

:::example[꼭짓점의 좌표로 구한 사각형의 넓이]
(5)의 증명에서 $m = 4$, $\rho = \tfrac{1}{2}$로 두면 $\operatorname{Kl}$에 의한 상이 $(\pm\tfrac{1}{2}, 0)$, $(0, \pm\tfrac{1}{2})$인 네 점이 나옵니다. 상반평면에서는
$$
\begin{aligned}
&\tfrac{1 + \sqrt{3}\,i}{2},\quad \sqrt{3}\,i, \\
&\tfrac{-1 + \sqrt{3}\,i}{2},\quad \tfrac{\sqrt{3}}{3}\,i
\end{aligned}
$$
입니다. $\tanh r = \tfrac{1}{2}$이므로 $\cosh r = \tfrac{2}{\sqrt{3}}$이고, 꼭지각이 $\tfrac{\pi}{2}$인 이등변삼각형의 밑각 $\beta$는 [[hyperbolic-triangle-examples|쌍곡 삼각형의 예]]의 (2)의 식에서 $\tfrac{\cos\beta}{\sin\beta} = \tfrac{2}{\sqrt{3}}$을 만족합니다. 그래서 사각형의 각의 코사인은
$$
\begin{aligned}
&(\cos\beta)^2 - (\sin\beta)^2 \\
&\quad = \tfrac{4}{7} - \tfrac{3}{7} = \tfrac{1}{7}
\end{aligned}
$$
이고, 넓이는 $2\pi - 4\arccos\tfrac{1}{7}$입니다. 약 $0.573$입니다.
:::

:::example[이상점 네 개를 꼭짓점으로 하는 사각형]
$[1 : 0]$, $\jmath(0)$, $\jmath(1)$, $\jmath(2)$는 볼록한 이상점 열이고, 이상 사각형은
$$
\begin{aligned}
\{z \in \mathfrak{H} :\ &0 \le \operatorname{Re} z \le 2, \\
&|z - \tfrac{1}{2}| \ge \tfrac{1}{2}, \\
&|z - \tfrac{3}{2}| \ge \tfrac{1}{2}\}
\end{aligned}
$$
입니다. 세로 직선 $\operatorname{Re} z = 1$이 이것을 이상 삼각형 두 개로 나누고 쌍곡 넓이는 $2\pi$입니다. 쌍곡 볼록 사각형의 넓이는 모두 이 값보다 작습니다.
:::

:::counterexample[차례를 바꾼 네 이상점]
같은 네 점을 $[1 : 0]$, $\jmath(0)$, $\jmath(2)$, $\jmath(1)$의 차례로 늘어놓으면 볼록한 이상점 열이 아닙니다. $\jmath(0)$과 $\jmath(2)$를 이상점으로 갖는 직선의 계수는 $(1, -2, 0)$이고, 쪽을 정하는 수는 $[1 : 0]$에서 $1$, $\jmath(1)$에서 $1 - 2 = -1$입니다. 두 점의 쪽이 다릅니다.
:::

:::counterexample[안으로 들어간 꼭짓점이 있는 사각형]
$P = \sqrt{3}\,i$, $Q = \tfrac{1 + \sqrt{3}\,i}{2}$, $R = \tfrac{-1 + \sqrt{3}\,i}{2}$이고 $1 < s < \sqrt{3}$인 실수 $s$에 대하여 $S = si$라 합시다. $G = \operatorname{Fill}(P, Q, S) \cup \operatorname{Fill}(P, S, R)$는 네 점 $P$, $Q$, $S$, $R$를 차례로 이은 변으로 둘러싸인 모양이고 $S$에서 안으로 들어가 있습니다. $Q$와 $R$를 잇는 쌍곡 선분의 점 $i$가 $G$에 들지 않으므로 $G$는 쌍곡 볼록 다각형이 아닙니다.

$\omega = \angle_S(Q, i)$라 하면 허수축에 대한 대칭과 [[hyperbolic-angle|쌍곡 각]]의 (7)에 의해 $\angle_S(Q, R) = 2\omega$이고, $\angle_S(P, Q) = \angle_S(P, R) = \pi - \omega$입니다. $P$에서의 각 $\angle_P(Q, S)$를 $a$, $Q$에서의 각 $\angle_Q(P, S)$를 $q$라 하면 두 조각의 넓이를 더해
$$
\operatorname{area}_{\mathfrak{H}}(G) = 2\omega - 2a - 2q
$$
입니다. 한편 (2)의 식에 네 쌍곡 각 $2a$, $q$, $2\omega$, $q$를 넣은 값은 $2\pi - 2a - 2q - 2\omega$입니다. 두 값의 차는 $2\pi - 4\omega$입니다. $S$, $i$, $Q$가 이루는 삼각형은 $i$에서 직각이라 $\omega < \tfrac{\pi}{2}$이므로 차는 $0$이 아닙니다. 식이 맞으려면 $S$의 각으로 $2\omega$가 아니라 $G$ 안쪽에서 잰 $2\pi - 2\omega$를 써야 하는데, 쌍곡 각은 $\pi$를 넘지 않습니다.
:::

## 확인 질문

:::check[넓이가 7 인 쌍곡 볼록 사각형이 있는가? 오각형은 어떤가?]
사각형은 없습니다. (2)에 의해 쌍곡 볼록 사각형의 넓이는 $2\pi$보다 작고 $2\pi < 7$입니다. 오각형은 있습니다. $7 < 3\pi$이므로 (5)의 (ii)를 쓸 수 있습니다.
:::

:::check[각이 모두 $\tfrac{2\pi}{3}$인 쌍곡 볼록 $m$각형이 있는 가장 작은 $m$은 얼마이고, 그 넓이는 얼마인가?]
$m = 7$입니다. (4)의 (ii)에 $k = 3$을 넣으면 $m - 2 > 4$여야 하므로 $m \ge 7$입니다. $m = 7$이면 $\tfrac{2\pi}{3} < \tfrac{5\pi}{7}$이므로 (5)의 (i)에 의해 있고, 넓이는 $\tfrac{5 \cdot 1 - 4}{3}\pi = \tfrac{\pi}{3}$입니다. 유클리드 평면에서는 정육각형의 각이 $\tfrac{2\pi}{3}$입니다. (4)의 (ii)의 식은 $m = 6$에서 $0$입니다.
:::

:::check[(6)의 증명에서 $\overline{B_i}$ 가운데 하나를 반대쪽 닫힌 반평면으로 바꾸면 교집합은 어떻게 되는가?]
$X_1 = [1 : 0]$으로 옮긴 그림에서 $2 \le i \le m - 1$인 $\overline{B_i}$를 반대쪽으로 바꾼다고 합시다. $g_i(z) \le 0$인 점은 $x_i < \operatorname{Re} z < x_{i+1}$을 만족하는 반원판의 점입니다. 여기서는 다른 조건이 모두 성립하므로 교집합은 $L_{X_iX_{i+1}}$의 다른 쪽 닫힌 반평면 전체입니다. 이상 다각형이 아니라 반평면 하나만 남습니다. 그래서 정의에서 어느 쪽을 고르는지를 나머지 꼭짓점으로 정해 둡니다.
:::
