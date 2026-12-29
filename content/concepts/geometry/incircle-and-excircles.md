---
title: 내접원과 방접원
title_en: The Incircle and the Excircles
aliases: [내심, 방심, 내접원, 방접원, 내접원의 반지름, 접선의 길이, incircle, excircle, incenter, excenter, inradius, exradius]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 세 변을 품는 세 직선에서 같은 거리에 있는 점은 정확히 넷이고, 세 직선에 모두 접하는 원도 정확히 넷이다. 안쪽에 있는 것이 내접원이고 나머지 셋이 방접원이다. 네 중심의 식과 각의 이등분선과의 관계, 네 반지름, 접점의 자리를 구하고 반지름 사이의 등식을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, modulus-of-complex-number, trigonometric-addition-formulas, lines-and-circles-through-points, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, triangle-congruence, triangle-from-given-parts, angle-bisector-theorem, area-of-a-triangle, herons-formula, line-and-circle, circumcircle-of-a-triangle, euler-line, nine-point-circle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, F The incenter, 8.16 Theorem, p.63–64, 8.17 Exercise, p.64"
    checked: original
    note: "8.16 은 세 이등분선이 한 점에서 만난다는 정리이고, 그 점이 세 변에서 같은 거리에 있어 세 변에 접하는 원의 중심이라고 이어 적는다. 8.17 은 꼭짓점 A 에서 내접원의 접점까지의 거리가 (AB + AC − BC)/2 임을 보이라는 문제로 (4)이다. 출처는 두 이등분선이 만나는 점에서 셋째 각을 다룬다. 이 항목은 같은 거리라는 조건을 무게중심좌표로 풀어 네 점을 한꺼번에 얻는다."
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, F The incenter, 8.18 Exercise, 8.19 Exercise, p.64; Hints, 8.18, 8.19, p.183"
    checked: original
    note: "8.18 은 예각삼각형의 수심이 세 높이의 발로 만든 삼각형의 내심임을 보이라는 문제로, (6)은 방심으로 만든 삼각형에서 같은 관계를 말한다. 힌트는 둔각삼각형이면 수심이 그 삼각형의 방심(excenter)과 같다고 적고, 방심을 외각의 이등분선 둘과 이등분선 하나의 교점으로 설명한다. (2)이다. 8.19 는 이등분선이 변 BC 와 만나는 점 D 에서 DI/AI = a/(b + c) 를 보이고 8.16 의 다른 증명에 쓰라는 문제이다. (1)의 내심의 식에서 이 비가 나온다."
  - ref: planetmath-geometry
    loc: "incenter, 51M99-Incenter.tex:41–48; incircle, 51M99-Incircle.tex:36–44; proof of triangle incenter, 51M99-ProofOfTriangleIncenter.tex:42–79; some proofs for triangle theorems, 51-00-SomeProofsForTriangleTheorems.tex:52–69; orthic triangle, 51-00-OrthicTriangle.tex:34–36; Gergonne triangle, 51-00-GergonneTriangle.tex:36"
    checked: original
    note: "둘째 항목은 내접원의 반지름의 식 A/p = √((p − x)(p − y)(p − z)/p) 를 적는다. 셋째 항목은 두 이등분선이 만나는 점에서 세 변에 수선을 내려 합동인 삼각형으로 내심을 얻고, 넷째 항목은 삼각형을 내심에서 셋으로 나누어 넓이 = rs 를 보인다. 다섯째 항목은 수심이 세 높이의 발로 만든 삼각형의 내심이라고 적는데, 이 항목의 (6)은 방심으로 만든 삼각형에서 같은 관계를 말한다. 마지막 항목은 (4)의 내접원의 세 접점으로 만든 삼각형에 이름을 붙인다."
  - ref: hofbauer-feuerbach
    loc: "p.1–2"
    checked: original
    note: "외심을 원점으로 한 벡터로 내심과 방심의 식을 두 이등분선의 교점으로 확인하고, r = Δ/s, r_c = Δ/(s − c) 를 쓴다. (1)과 (3)의 식이다."
  - ref: scheer-feuerbach
    loc: "1 Notation and Background, p.1; 4 Proof of Feuerbach's Theorem, Theorem 4, p.4–5"
    checked: original
    note: "내심의 무게중심좌표가 (a/2s, b/2s, c/2s) 라는 정리와 넓이의 식 K = rs = r_a(s − a) 가 있다."
  - ref: mathlib4-euclidean-geometry
    loc: "incenter_mem_interior, exists_forall_dist_eq_iff_exists_excenterExists_and_eq_excenter, excenter_eq_incenter_or_excenter_singleton, Mathlib/Geometry/Euclidean/Incenter/Basic.lean:525, 829, 866"
    checked: original
    note: "모든 면에서 같은 거리에 있는 점은 부호를 붙인 무게중심좌표로 정한 점들이고, 삼각형에서는 내심이거나 세 방심 가운데 하나라는 정리들이다. (1)과 같은 내용이다."
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, E The equidistant property, 8.15 Proposition, p.62–63; 10 Inversion, 10.4 Exercise, p.74; 20 Area, G Triangles, 20.18 Exercise, p.173; Hints, 10.4, p.185, 20.18, p.195"
    checked: original
    note: "8.15 는 두 직선에서 같은 거리에 있는 점이 이등분선이나 외각의 이등분선 위의 점이라는 명제로, (1)과 (2)를 잇는 사실이다. 20.18 은 넓이가 반둘레와 내접원의 반지름의 곱임을 보이라는 문제이고, 힌트는 삼각형을 내심에서 셋으로 나눈다. (3)의 r = S/s 이다. 10.4 는 꼭짓점들의 내접원에 대한 반전점으로 만든 삼각형의 수심이 내심임을 보이라는 문제이다."
  - ref: mathlib4-euclidean-geometry
    loc: "angle_incenter_eq_angle_div_two, angle_excenter_singleton_eq_angle_div_two, angle_excenter_singleton_eq_pi_sub_angle_div_two, Mathlib/Geometry/Euclidean/Angle/Incenter.lean:281, 308, 361; isTangentAt_insphere_touchpoint, sbtw_touchpoint_empty, sbtw_touchpoint_singleton, touchpoint_singleton_sbtw, Mathlib/Geometry/Euclidean/Incenter/Touchpoint.lean:137, 560, 568, 576; volume_eq_exradius_mul, volume_eq_inradius_mul, Mathlib/Geometry/Euclidean/Volume/Incenter.lean:97, 104"
    checked: original
    note: "첫 파일의 정리들은 내심과 방심이 꼭짓점에서의 각이나 외각을 이등분한다는 것으로 (2)이다. 둘째 파일은 접점과, 삼각형에서 접점이 두 꼭짓점 사이에 있는지, 꼭짓점이 다른 꼭짓점과 접점 사이에 있는지를 다룬다. (4)의 자리에 관한 부분이다. 셋째 파일은 단체의 부피를 반지름과 면들의 부피로 적고, 평면의 삼각형이면 (3)의 반지름의 식이 된다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 중점, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형과 그 안쪽, 무게중심좌표는 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 점과 직선의 거리는 [[perpendicular-lines-and-feet|수직과 수선의 발]], 이등분선과 외각의 이등분선은 [[angle-bisector-theorem|각의 이등분선]], 접한다는 말과 접점은 [[line-and-circle|직선과 원, 접선]]의 것이다.

$ABC$는 삼각형이고 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$이며, $\alpha$, $\beta$, $\gamma$는 $A$, $B$, $C$에서의 각이다([[triangle-congruence|삼각형의 합동]]). $S$는 넓이([[area-of-a-triangle|삼각형의 넓이]]), $s = \frac{1}{2}(a + b + c)$는 반둘레이고, $s$, $s - a$, $s - b$, $s - c$는 모두 양수이다([[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (5)). $R$은 외접원의 반지름이다([[circumcircle-of-a-triangle|삼각형의 외접원]]). "세 직선"은 직선 $BC$, $CA$, $AB$를 뜻한다. 쌍곡기하 입문 강의의 내접원은 거리를 다르게 준 평면의 것이고 이 항목의 것과 다르다.

다음이 성립한다.

1. (**세 직선에서 같은 거리에 있는 점**) 세 직선까지의 거리가 모두 같은 점은 정확히 네 점
   $$
   \begin{aligned}
   I &= \frac{aA + bB + cC}{a + b + c}, \\
   I_A &= \frac{-aA + bB + cC}{-a + b + c}, \\
   I_B &= \frac{aA - bB + cC}{a - b + c}, \\
   I_C &= \frac{aA + bB - cC}{a + b - c}
   \end{aligned}
   $$
   이고, 이 네 점은 서로 다르다. $I$는 삼각형의 안쪽에 있다. $I$를 삼각형 $ABC$의 **내심**(incenter), $I_A$, $I_B$, $I_C$를 차례로 $A$, $B$, $C$의 맞은편 **방심**(excenter)이라 한다. $I_A$는 직선 $BC$의 $A$와 다른 쪽, 직선 $CA$의 $B$와 같은 쪽, 직선 $AB$의 $C$와 같은 쪽에 있다.
2. (**이등분선**) $A$, $B$, $C$에서의 세 이등분선은 $I$를 지나고, 그 가운데 어느 두 직선도 $I$에서만 만난다. $A$에서의 이등분선과 $B$, $C$에서의 외각의 이등분선은 $I_A$를 지나고, 그 가운데 어느 두 직선도 $I_A$에서만 만난다. $I_B$와 $I_C$도 글자를 바꾸어 같다.
3. (**세 직선에 모두 접하는 원**) 세 직선에 모두 접하는 원은 정확히 넷이고, 중심은 $I$, $I_A$, $I_B$, $I_C$이다. 반지름은 차례로
   $$
   \begin{gathered}
   r = \frac{S}{s}, \quad r_A = \frac{S}{s - a}, \\
   r_B = \frac{S}{s - b}, \quad r_C = \frac{S}{s - c}
   \end{gathered}
   $$
   이다. 중심이 $I$인 원을 **내접원**(incircle), 다른 셋을 차례로 $A$, $B$, $C$의 맞은편 **방접원**(excircle)이라 한다. 내접원의 점은 접점이 아니면 모두 삼각형의 안쪽에 있다. $A$의 맞은편 방접원의 점은 직선 $BC$와의 접점이 아니면 모두 직선 $BC$의 $A$와 다른 쪽에 있다.
4. (**접점**) 내접원이 직선 $BC$, $CA$, $AB$에 접하는 점을 $X$, $Y$, $Z$라 하면, 이 점들은 저마다 변의 두 끝점 사이에 있고
   $$
   \begin{gathered}
   |A - Y| = |A - Z| = s - a, \\
   |B - Z| = |B - X| = s - b, \\
   |C - X| = |C - Y| = s - c
   \end{gathered}
   $$
   이다. $A$의 맞은편 방접원이 직선 $BC$, $CA$, $AB$에 접하는 점을 $X'$, $Y'$, $Z'$이라 하면
   $$
   \begin{gathered}
   |A - Y'| = |A - Z'| = s, \\
   |B - X'| = |B - Z'| = s - c, \\
   |C - X'| = |C - Y'| = s - b
   \end{gathered}
   $$
   이다. $X'$은 $B$와 $C$ 사이에, $B$는 $A$와 $Z'$ 사이에, $C$는 $A$와 $Y'$ 사이에 있다. $X$와 $X'$의 중점은 $B$와 $C$의 중점이다.
5. (**반지름 사이의 등식**)
   $$
   \begin{gathered}
   \frac{1}{r} = \frac{1}{r_A} + \frac{1}{r_B} + \frac{1}{r_C}, \\
   S^2 = r\,r_Ar_Br_C, \\
   r_A + r_B + r_C = r + 4R, \\
   r = 4R\sin\frac{\alpha}{2}\sin\frac{\beta}{2}\sin\frac{\gamma}{2}
   \end{gathered}
   $$
   이다.
6. (**방심으로 만든 삼각형**) $I_AI_BI_C$는 삼각형이고 그 수심은 $I$이다. $A$, $B$, $C$는 차례로 $I_A$, $I_B$, $I_C$에서 맞은편 변을 품는 직선에 내린 수선의 발이고, $ABC$의 외접원은 $I_AI_BI_C$의 구점원이다. 수심은 [[euler-line|무게중심과 수심, 오일러 직선]], 구점원은 [[nine-point-circle|구점원]]의 것이다.
:::

:::english
Points of the plane, midpoints and "between" are as in "Segments and Rays in the Plane", circles as in "Lines and Circles Determined by Two Points", the two sides of a line as in "Signed Area and the Two Sides of a Line", triangles with their interior and barycentric coordinates as in "Barycentric Coordinates with Respect to a Triangle", the distance from a point to a line as in "Perpendicular Lines and Feet of Perpendiculars", bisectors and external bisectors as in "Angle Bisectors", and tangency and points of tangency as in "Lines, Circles and Tangents".

Let $ABC$ be a triangle, $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, and let $\alpha$, $\beta$, $\gamma$ be the angles at $A$, $B$, $C$. Let $S$ be the area ("The Area of a Triangle") and $s = \frac{1}{2}(a + b + c)$ the semiperimeter; the numbers $s$, $s - a$, $s - b$, $s - c$ are all positive ((5) of "Triangles with Given Sides and Angles"). Let $R$ be the circumradius ("The Circumcircle of a Triangle"). "The three lines" means the lines $BC$, $CA$, $AB$. The inscribed circles in the course on hyperbolic geometry belong to a plane with a different distance and are not the circles of this item.

The following hold.

1. (**Points equidistant from the three lines**) There are exactly four points whose distances to the three lines are all equal, namely
   $$
   \begin{aligned}
   I &= \frac{aA + bB + cC}{a + b + c}, \\
   I_A &= \frac{-aA + bB + cC}{-a + b + c}, \\
   I_B &= \frac{aA - bB + cC}{a - b + c}, \\
   I_C &= \frac{aA + bB - cC}{a + b - c},
   \end{aligned}
   $$
   and these four points are distinct. The point $I$ is in the interior of the triangle. It is called the **incenter** of the triangle $ABC$, and $I_A$, $I_B$, $I_C$ are called the **excenters** opposite $A$, $B$, $C$ respectively. The point $I_A$ is on the other side of the line $BC$ from $A$, on the same side of the line $CA$ as $B$, and on the same side of the line $AB$ as $C$.
2. (**Bisectors**) The three bisectors at $A$, $B$, $C$ pass through $I$, and any two of them meet only at $I$. The bisector at $A$ and the external bisectors at $B$ and $C$ pass through $I_A$, and any two of them meet only at $I_A$. The same holds for $I_B$ and $I_C$ with the letters changed.
3. (**Circles tangent to all three lines**) There are exactly four circles tangent to all three lines, and their centers are $I$, $I_A$, $I_B$, $I_C$. Their radii are, in this order,
   $$
   \begin{gathered}
   r = \frac{S}{s}, \quad r_A = \frac{S}{s - a}, \\
   r_B = \frac{S}{s - b}, \quad r_C = \frac{S}{s - c}.
   \end{gathered}
   $$
   The circle with center $I$ is called the **incircle**, and the other three the **excircles** opposite $A$, $B$, $C$ respectively. Every point of the incircle that is not a point of tangency is in the interior of the triangle. Every point of the excircle opposite $A$ other than its point of tangency with the line $BC$ is on the other side of the line $BC$ from $A$.
4. (**Points of tangency**) Let $X$, $Y$, $Z$ be the points where the incircle is tangent to the lines $BC$, $CA$, $AB$. Each of them is between the two endpoints of the side, and
   $$
   \begin{gathered}
   |A - Y| = |A - Z| = s - a, \\
   |B - Z| = |B - X| = s - b, \\
   |C - X| = |C - Y| = s - c.
   \end{gathered}
   $$
   Let $X'$, $Y'$, $Z'$ be the points where the excircle opposite $A$ is tangent to the lines $BC$, $CA$, $AB$. Then
   $$
   \begin{gathered}
   |A - Y'| = |A - Z'| = s, \\
   |B - X'| = |B - Z'| = s - c, \\
   |C - X'| = |C - Y'| = s - b.
   \end{gathered}
   $$
   The point $X'$ is between $B$ and $C$, $B$ is between $A$ and $Z'$, and $C$ is between $A$ and $Y'$. The midpoint of $X$ and $X'$ is the midpoint of $B$ and $C$.
5. (**Equalities between the radii**)
   $$
   \begin{gathered}
   \frac{1}{r} = \frac{1}{r_A} + \frac{1}{r_B} + \frac{1}{r_C}, \\
   S^2 = r\,r_Ar_Br_C, \\
   r_A + r_B + r_C = r + 4R, \\
   r = 4R\sin\frac{\alpha}{2}\sin\frac{\beta}{2}\sin\frac{\gamma}{2}.
   \end{gathered}
   $$
6. (**The triangle of the excenters**) $I_AI_BI_C$ is a triangle and its orthocenter is $I$. The points $A$, $B$, $C$ are the feet of the perpendiculars from $I_A$, $I_B$, $I_C$ to the lines containing the opposite sides, and the circumcircle of $ABC$ is the nine-point circle of $I_AI_BI_C$. The orthocenter is as in "Centroid, Orthocenter and the Euler Line" and the nine-point circle as in "The Nine-Point Circle".
:::

## 직관

세 길로 둘러싸인 삼각형 모양의 땅에 세 길에 모두 닿는 둥근 연못을 파려 합니다. 연못의 한가운데는 세 길에서 똑같이 멀어야 합니다. 두 길에서 똑같이 먼 자리는 그 사이 각의 이등분선 위이므로, 이등분선 둘이 만나는 곳을 찾으면 됩니다. 그곳이 내심입니다.

길을 변의 끝에서 멈추지 않고 양쪽으로 쭉 이으면 자리가 셋 더 생깁니다. 한 변의 바깥쪽에 붙어서 다른 두 길의 연장에도 닿는 원들입니다. 이것이 방접원입니다. 두 직선에서 같은 거리에 있는 점은 이등분선과 외각의 이등분선 두 직선을 이루므로 고를 길이 여러 갈래이고, 끝까지 맞는 것이 넷입니다.

내심의 식에서 꼭짓점의 무게가 맞은편 변의 길이인 까닭은 넓이로 보입니다. 내심에서 세 꼭짓점으로 선을 그으면 삼각형이 셋으로 나뉘는데, 높이가 모두 $r$이므로 넓이의 비가 $a : b : c$입니다. 세 넓이를 더하면 $S = \frac{1}{2}(a + b + c)r = sr$입니다.

접점까지의 거리는 실을 감듯 셀 수 있습니다. 한 꼭짓점에서 원에 그은 두 접선의 길이는 같습니다. 둘레 $2s$는 세 가지 길이를 두 번씩 더한 것이므로 셋을 한 번씩 더하면 $s$이고, 여기서 $B$와 $C$ 쪽의 두 길이의 합 $a$를 빼면 $A$에서의 길이 $s - a$가 남습니다. 방접원에서는 $A$에서 출발한 두 접선이 둘레를 반씩 나누어 갖기 때문에 길이가 $s$입니다.

## 증명

:::idea
점과 직선 $BC$의 거리는 무게중심좌표의 첫째 수의 크기에 $\frac{2S}{a}$를 곱한 것이다. 세 거리가 같다는 조건은 $|x| : |y| : |z| = a : b : c$이고, 남는 것은 부호의 선택이다.
:::

:::hint[(1)]
부호의 선택은 여덟 가지이다. $x + y + z = 1$이어야 한다는 조건으로 넷이 빠진다.
:::

:::hint[(4)]
$A$에서 직선 $BC$에 내린 수선의 발은 $B$에서 $C$ 쪽으로 $c\cos\beta$만큼 간 점이다. 수선의 발은 무게중심좌표와 같은 비율로 섞인다.
:::

:::hint[(5)의 셋째 등식]
$r_A + r_B$와 $r_C - r$을 따로 통분하라. 두 분자에 모두 $cS$가 나온다.
:::

:::proof
아래에서 "좌표 (2)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], "이등분선 (4)" 등은 [[angle-bisector-theorem|각의 이등분선]], "원 (1)" 등은 [[line-and-circle|직선과 원, 접선]], "반각의 식"은 [[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (5)이다.

**1의 증명.** $P$의 무게중심좌표를 $(x, y, z)$라 하자. [[area-of-a-triangle|삼각형의 넓이]]의 (4)에 의해 $P$와 직선 $BC$, $CA$, $AB$의 거리는 차례로
$$
\frac{2S|x|}{a}, \quad \frac{2S|y|}{b}, \quad \frac{2S|z|}{c}
$$
이다. 세 거리가 같은 것은 $|x| = ka$, $|y| = kb$, $|z| = kc$인 $k \ge 0$이 있다는 말이다. $x + y + z = 1$이므로 $k > 0$이고, 저마다 $1$이거나 $-1$인 $\varepsilon_1$, $\varepsilon_2$, $\varepsilon_3$으로 $x = k\varepsilon_1a$, $y = k\varepsilon_2b$, $z = k\varepsilon_3c$라 쓰면
$$
k(\varepsilon_1a + \varepsilon_2b + \varepsilon_3c) = 1
$$
이다. 괄호 안의 수는 양수여야 한다. 음의 부호가 없으면 이 수는 $2s$이고, 음의 부호가 하나이면 $2(s - a)$, $2(s - b)$, $2(s - c)$ 가운데 하나로 모두 양수이다. 음의 부호가 둘이거나 셋이면 앞의 네 수에 $-1$을 곱한 것이므로 음수이다. 따라서 가능한 부호는 정확히 네 가지이고 각각에서 $k$가 하나로 정해진다. 좌표 (7)에 의해 그 점들이 진술의 $I$, $I_A$, $I_B$, $I_C$이다. 무게중심좌표의 부호가 서로 다르므로 네 점은 서로 다르다. $I$의 좌표는 모두 양수이므로 $I$는 안쪽에 있다. $I_A$의 좌표의 부호는 차례로 음, 양, 양이고, 좌표 (2)로 옮기면 진술의 말이다.

이때 거리는 $2Sk$이므로 $I$에서 $\frac{2S}{2s} = \frac{S}{s}$, $I_A$에서 $\frac{S}{s - a}$이고 다른 둘도 같은 꼴이다.

**2의 증명.** 이등분선 (4)에 의해 $A$에서의 이등분선은 $cy = bz$인 점 전체, 외각의 이등분선은 $cy = -bz$인 점 전체이다. $B$에서는 $az = cx$와 $az = -cx$, $C$에서는 $bx = ay$와 $bx = -ay$이다. $I$의 $(x, y, z)$는 $(a, b, c)$의 실수배이므로 세 이등분선의 식을 만족한다. $I_A$의 $(x, y, z)$는 $(-a, b, c)$의 실수배이므로 $cy = bz$, $az = -cx$, $bx = -ay$를 만족한다. $I_B$와 $I_C$도 같다.

$K$가 네 점 가운데 하나라 하자. $K$는 세 직선 위에 있지 않으므로 직선 $AK$, $BK$, $CK$는 서로 다르다. 가령 직선 $AK$와 $BK$가 같으면 그것은 직선 $AB$이고 $K$가 그 위에 있게 된다. 서로 다른 두 직선은 많아야 한 점에서 만나므로 어느 두 직선도 $K$에서만 만난다.

**3의 증명.** 원 (1)에 의해 중심이 $P$이고 반지름이 $\rho$인 원이 직선에 접하는 것은 정확히 $P$와 그 직선의 거리가 $\rho$일 때이다. 따라서 세 직선에 모두 접하는 원의 중심은 (1)의 네 점이고, 거꾸로 네 점마다 그런 원이 정확히 하나 있으며 반지름은 (1)의 증명 끝에서 셈한 거리이다.

중심이 $P$이고 반지름이 $\rho$인 원이 직선 $\ell$과 점 $T$에서 접하고, $Q$가 이 원의 $T$가 아닌 점이라 하자. $Q$는 $\ell$ 위에 있지 않다. 선분 $PQ$가 $\ell$과 점 $W$에서 만난다면, $P$와 $\ell$의 거리가 $\rho$이므로 $|P - W| \ge \rho$인데 $W$는 $P$와 $Q$ 사이에 있으므로 $|P - W| < |P - Q| = \rho$가 되어 어긋난다. 따라서 $P$와 $Q$는 $\ell$의 같은 쪽에 있다([[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (6)). 내접원의 점이 접점이 아니면 세 직선 모두에 대하여 $I$와 같은 쪽에 있으므로 좌표 (3)에 의해 안쪽에 있다. $A$의 맞은편 방접원의 점이 직선 $BC$와의 접점이 아니면 직선 $BC$에 대하여 $I_A$와 같은 쪽, 곧 $A$와 다른 쪽에 있다.

**4의 증명.** $x + y + z = 1$이면 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (2)의 식에 의해, $xA + yB + zC$에서 한 직선에 내린 수선의 발은 $A$, $B$, $C$에서 내린 발 $A^{*}$, $B^{*}$, $C^{*}$으로 만든 $xA^{*} + yB^{*} + zC^{*}$이다. 원 (1)에 의해 접점은 중심에서 내린 수선의 발이다.

직선 $BC$에서는 $B^{*} = B$, $C^{*} = C$이다. $\operatorname{dot}(C - B, A - B) = ac\cos\beta$이므로([[angle-in-the-plane|평면의 각]]의 (2)) 같은 식에 의해
$$
A^{*} = B + \frac{c\cos\beta}{a}(C - B)
$$
이다. $I$의 좌표를 넣으면
$$
X = B + \frac{c(1 + \cos\beta)}{2s}(C - B)
$$
이다. $1 + \cos\beta = 2\bigl(\cos\frac{\beta}{2}\bigr)^2$이고([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)) 반각의 식에 의해 $\bigl(\cos\frac{\beta}{2}\bigr)^2 = \frac{s(s - b)}{ca}$이므로
$$
X = B + \frac{s - b}{a}(C - B)
$$
이다. $s - b > 0$이고 $a - (s - b) = s - c > 0$이므로 $X$는 $B$와 $C$ 사이에 있고 $|B - X| = s - b$, $|C - X| = s - c$이다. 다른 두 변에서도 꼭짓점의 이름을 바꾸어 같은 식을 얻는다.

$I_A$의 좌표 $\frac{1}{2(s - a)}(-a, b, c)$를 넣으면
$$
X' = B + \frac{c(1 - \cos\beta)}{2(s - a)}(C - B)
$$
이다. $1 - \cos\beta = 2\bigl(\sin\frac{\beta}{2}\bigr)^2 = \frac{2(s - c)(s - a)}{ca}$이므로 $X' = B + \frac{s - c}{a}(C - B)$이다. $a - (s - c) = s - b$이므로 $X'$은 $B$와 $C$ 사이에 있고 $|B - X'| = s - c$, $|C - X'| = s - b$이다. $X + X' = 2B + \frac{(s - b) + (s - c)}{a}(C - B) = B + C$이다.

직선 $AB$에서는 $A^{*} = A$, $B^{*} = B$, $C^{*} = A + \frac{b\cos\alpha}{c}(B - A)$이므로
$$
\begin{aligned}
Z' &= A + \frac{b(1 + \cos\alpha)}{2(s - a)}(B - A) \\
&= A + \frac{s}{c}(B - A)
\end{aligned}
$$
이다. 둘째 등호에서 $1 + \cos\alpha = \frac{2s(s - a)}{bc}$를 썼다. $s > c$이므로 $B$는 $A$와 $Z'$ 사이에 있고 $|A - Z'| = s$, $|B - Z'| = s - c$이다. $B$와 $C$의 자리를 바꾸면 $Y' = A + \frac{s}{b}(C - A)$이고 나머지 말도 나온다.

**5의 증명.** 첫 등식은
$$
\frac{(s - a) + (s - b) + (s - c)}{S} = \frac{s}{S}
$$
이다. 둘째 등식의 오른쪽은 $\frac{S^4}{s(s - a)(s - b)(s - c)}$이고, [[herons-formula|헤론의 공식]]의 (2)에 의해 분모가 $S^2$이므로 $S^2$이다. 셋째 등식은
$$
\begin{aligned}
r_A + r_B &= \frac{cS}{(s - a)(s - b)}, \\
r_C - r &= \frac{cS}{s(s - c)}
\end{aligned}
$$
를 더한 것이다. 통분하면 분모는 $S^2$이고 분자는
$$
\begin{aligned}
&cS\bigl(s(s - c) + (s - a)(s - b)\bigr) \\
&\quad = cS\bigl(2s^2 - s(a + b + c) + ab\bigr) \\
&\quad = abcS
\end{aligned}
$$
이므로 합은 $\frac{abc}{S} = 4R$이다([[circumcircle-of-a-triangle|삼각형의 외접원]]의 (2)). 넷째 등식에서 반각의 사인은 모두 양수이고, 반각의 식에 의해 세 제곱의 곱은
$$
\Bigl(\frac{(s - a)(s - b)(s - c)}{abc}\Bigr)^2
$$
이다. 따라서 오른쪽은 $\frac{abc}{S} \cdot \frac{(s - a)(s - b)(s - c)}{abc} = \frac{S^2}{sS} = r$이다.

**6의 증명.** (2)에 의해 $I_B$와 $I_C$는 $A$에서의 외각의 이등분선 위에 있고 서로 다르므로, 직선 $I_BI_C$는 $A$에서의 외각의 이등분선이고 $A$를 지난다. $I_A$와 $I$는 $A$에서의 이등분선 위에 있고, 두 이등분선은 $A$에서 수직으로 만난다(이등분선 (1)의 (i)). $I_A \ne A$이므로 $I_A$는 직선 $I_BI_C$ 위에 있지 않다. 따라서 $I_AI_BI_C$는 삼각형이고, $I_A$에서 직선 $I_BI_C$에 내린 수선의 발은 $A$이며, $I_A$에서의 높이선은 $A$에서의 이등분선이다. $B$와 $C$에서도 같으므로 세 높이선은 $I$에서 만난다. 이 점이 수심이다([[euler-line|무게중심과 수심, 오일러 직선]]의 (2)). 구점원은 세 수선의 발 $A$, $B$, $C$를 지나고([[nine-point-circle|구점원]]의 (1)), 이 세 점을 지나는 원은 $ABC$의 외접원 하나뿐이다.
:::

## 예시와 반례

:::example[점 0, 14, 5 + 12i 의 삼각형의 네 원]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $a = 15$, $b = 13$, $c = 14$이고 $s = 21$, $S = 84$입니다.
$$
\begin{aligned}
I &= \frac{13 \cdot 14 + 14(5 + 12i)}{42} \\
&= 6 + 4i
\end{aligned}
$$
이고 $r = \frac{84}{21} = 4$입니다. 직선 $AB$는 실수축이므로 거리 $4$는 바로 보입니다. $s - a = 6$, $s - b = 8$, $s - c = 7$이고, 변 $AB$ 위의 접점 $6$에서 $A$와 $B$까지의 거리가 $6$과 $8$입니다. 방심은 $I_A = 21 + 14i$, $I_B = -7 + \frac{21}{2}i$, $I_C = 8 - 12i$이고 반지름은 $r_A = 14$, $r_B = \frac{21}{2}$, $r_C = 12$입니다. $14 + \frac{21}{2} + 12 = \frac{73}{2}$은 $r + 4R = 4 + \frac{65}{2}$와 같습니다.
:::

:::example[직각삼각형의 내접원]
$A = 0$, $B = 4$, $C = 3i$이면 $a = 5$, $b = 3$, $c = 4$이고 $I = \frac{3 \cdot 4 + 4 \cdot 3i}{12} = 1 + i$, $r = 1$입니다. 직각인 꼭짓점과 내심, 두 접점 $1$과 $i$가 한 변의 길이가 $1$인 정사각형을 이룹니다. $A$의 맞은편 방심은 $6 + 6i$이고 $r_A = 6 = s$입니다.
:::

:::counterexample[세 직선에서 같은 거리에 있지만 내심이 아닌 점]
꼭짓점이 $0$, $14$, $5 + 12i$인 삼각형에서 $8 - 12i$는 세 직선까지의 거리가 모두 $12$입니다. 그러나 직선 $AB$의 아래쪽, 곧 삼각형의 바깥에 있고, 내심이 아니라 $C$의 맞은편 방심입니다. 내심을 가려내려면 안쪽에 있다는 조건이 필요합니다.
:::

:::counterexample[이등분선이 변과 만나는 점과 접점이 다른 경우]
내접원이 변에 접하는 점은 그 변으로 그은 이등분선 위의 점과 다를 수 있습니다. 같은 삼각형에서 $C$에서의 이등분선은 변 $AB$와 $\frac{13}{2}$에서 만나지만 접점은 $6$입니다. 앞의 점은 변을 $b : a = 13 : 15$로 나누고, 뒤의 점은 $(s - a) : (s - b) = 6 : 8$로 나눕니다.
:::

## 확인 질문

:::check[직각인 각이 $A$에 있으면 내접원의 반지름은 $s - a$인가?]
그렇습니다. $0 = \cos\alpha = \bigl(\cos\frac{\alpha}{2}\bigr)^2 - \bigl(\sin\frac{\alpha}{2}\bigr)^2$이므로 $\frac{\alpha}{2}$의 코사인의 제곱과 사인의 제곱이 같고, 반각의 두 식에서 $s(s - a) = (s - b)(s - c)$입니다. 헤론의 공식에 의해 $S^2 = s^2(s - a)^2$이므로 $r = \frac{S}{s} = s - a = \frac{b + c - a}{2}$입니다.
:::

:::check[세 방접원의 반지름이 모두 같은 삼각형은 어떤 삼각형인가?]
$r_A = r_B$이면 $s - a = s - b$이므로 $a = b$이고, 같은 까닭으로 $b = c$입니다. 정삼각형입니다. 이때 (5)의 첫 등식에서 $r_A = 3r$입니다.
:::
