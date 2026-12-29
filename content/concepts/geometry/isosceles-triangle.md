---
title: 이등변삼각형과 정삼각형
title_en: Isosceles and Equilateral Triangles
aliases: [이등변삼각형, 정삼각형, 밑각, 밑변, 이등변삼각형의 밑각은 같다, 당나귀의 다리, isosceles triangle, equilateral triangle, base angles, pons asinorum]
kind: theorem
field: geometry
msc: ["51M04"]
level: undergrad
summary: "삼각형의 두 변의 길이가 같은 것은 마주 보는 두 각이 같은 것과 같은 말이다. 세 변이 같은 것은 세 각이 모두 π/3 인 것과 같다. 이등변삼각형에서는 꼭짓점에서 밑변에 그은 중선, 높이, 각을 반으로 나누는 선분이 모두 같고, 거꾸로 셋 가운데 둘이 같으면 이등변삼각형이다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, angle-sum-of-a-triangle, isometries-of-the-plane, reflection-in-a-line, rotations-and-translations-of-the-plane, triangle-congruence]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, C Isosceles triangles, 4.2 Theorem, 4.3 Exercise, p.32"
    checked: original
    note: "4.2 는 (1)과 같은 정리이고, 삼각형 CAB 와 CBA 를 견주는 같은 증명을 알렉산드리아의 파푸스의 것이라고 적는다. 4.3 은 정삼각형의 세 각이 같음을 보이라는 연습문제로 (2)의 한 방향이다."
  - ref: planetmath-geometry
    loc: "isosceles triangle theorem, 51-00-IsoscelesTriangleTheorem.tex:36–91; converse of isosceles triangle theorem, 51-00-ConverseOfIsoscelesTriangleTheorem.tex:37–133; determining from angles that a triangle is isosceles, 51M04-DeterminingFromAnglesThatATriangleIsIsosceles.tex:33–60; pons asinorum, 51M04-PonsAsinorum.tex:36–54"
    checked: original
    note: "첫 항목은 (3)에, 둘째 항목은 (4)에 해당한다. 둘째 항목은 중선이면서 각을 반으로 나누는 경우를, 중점에서 두 변에 수선을 내려 합동인 직각삼각형을 만들어 증명한다. 이 항목은 중점에 대한 점대칭으로 증명한다. 셋째 항목은 두 각이 같으면 이등변삼각형이라는 것을 ASA 로 증명하고, (1)의 한 방향과 같다. 넷째 항목은 밑각이 같다는 유클리드의 명제가 중세에 pons asinorum(당나귀의 다리)이라 불렸다고 적는다."
  - ref: hol-light-plane-geometry
    loc: "ISOSCELES_TRIANGLE_THEOREM, ISOSCELES_TRIANGLE_CONVERSE, 100/isosceles.ml:11–24; ISOSCELES_TRIANGLE_1–6, 100/isosceles.ml:57–237"
    checked: original
    note: "(1)의 두 방향을 각각 SSS 와 ASA 로 증명한다. 역에서는 세 점이 한 직선 위에 있지 않다고 가정한다. 이어지는 1–3 은 두 변이 같을 때 중점, 각의 이등분, 수직을 차례로 이은 것으로 (3)에, 4–6 은 셋 가운데 둘에서 두 변이 같다는 것을 얻는 (4)에 해당한다."
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, D Angle bisectors, 8.10 Exercise, p.61, 8.13 Exercise, p.62; 7 Parallel lines, C Angles of triangles, 7.15 Exercise, p.54"
    checked: original
    note: "8.10 은 한 꼭짓점에서 각의 이등분선과 높이가 겹치면 이등변삼각형이라는 것, 8.13 은 각의 이등분선이 맞은편 변을 이등분하면 이등변삼각형이라는 것을 보이라는 연습문제이다. (4)의 세 경우 가운데 둘이다. 8.13 의 힌트는 각의 이등분선이 맞은편 변을 나누는 비(8.11)를 쓰고, 이 항목은 중점에 대한 점대칭을 쓴다. 7.15 는 꼭짓점과 맞은편 변의 한 점을 이어 이등변삼각형 둘로 나뉘는 삼각형을 다룬다. 그 삼각형의 각을 셈하면 2π/5, 2π/5, π/5 이고, 둘째 확인 질문에서 밑각이 2π/5 인 경우와 같은 세 각이다."
  - ref: planetmath-geometry
    loc: "angles of an isosceles triangle, 51-00-AnglesOfAnIsoscelesTriangle.tex:36–63; isosceles triangle, 51-00-IsoscelesTriangle.tex:36–47; equivalent conditions for triangles, 51-00-EquivalentConditionsForTriangles.tex:39–86"
    checked: original
    note: "첫 항목은 밑각이 같다는 것을, 삼각형 ABC 와 ACB 의 합동(SAS)으로 증명한다. (1)의 나머지 방향이고, 같은 세 점을 차례를 바꾸어 견주는 것이 이 항목과 같다. 둘째 항목은 밑각과 꼭지각의 이름을 정하고, 셋째 항목은 세 변이 같은 것과 세 각이 같은 것이 동치라고 증명한다. (2)의 첫 문장의 앞부분이다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.angle_eq_angle_of_dist_eq, dist_eq_of_angle_eq_angle_of_angle_ne_pi, Mathlib/Geometry/Euclidean/Triangle.lean:281, 290"
    checked: original
    note: "(1)의 두 방향이다. 각에서 변으로 가는 정리는 꼭지각이 π 가 아니라는 것만 가정한다. 반례 '한 직선 위의 세 점에서는 밑각이 같아도 거리가 다를 수 있다'는 꼭지각이 π 인 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 중점, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]], 수선의 발과 수직이등분선은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 반사 $\operatorname{Ref}_\ell$은 [[reflection-in-a-line|직선에 대한 반사]]의 것이다. $ABC$는 [[barycentric-coordinates-of-a-triangle|삼각형]]이고, 삼각형의 각 $\alpha$, $\beta$, $\gamma$는 차례로 꼭짓점 $A$, $B$, $C$에서의 각이다([[angle-sum-of-a-triangle|삼각형의 각의 합]]).

$|C - A| = |C - B|$이면 $ABC$를 선분 $AB$를 **밑변**(base)으로 하는 **이등변삼각형**(isosceles triangle)이라 하고, $\gamma$를 그 **꼭지각**(apex angle), $\alpha$와 $\beta$를 **밑각**(base angles)이라 한다. 세 변의 길이가 모두 같은 삼각형을 **정삼각형**(equilateral triangle)이라 한다. 정삼각형은 세 변 가운데 어느 것을 밑변으로 보아도 이등변삼각형이다.

다음이 성립한다.

1. (**밑각**) $|C - A| = |C - B|$인 것은 정확히 $\alpha = \beta$일 때이다.
2. (**정삼각형**) $ABC$가 정삼각형인 것은 정확히 $\alpha = \beta = \gamma$일 때이고, 정확히 세 각이 모두 $\pi/3$일 때이다. 이등변삼각형의 세 각 가운데 하나가 $\pi/3$이면 그 삼각형은 정삼각형이다.
3. (**밑변에 그은 한 선분**) $|C - A| = |C - B|$이고 $D$가 $A$와 $B$의 중점이면 다음이 성립한다.
   - (i) 직선 $CD$는 $A$와 $B$의 수직이등분선이고, $D$는 $C$에서 직선 $AB$에 내린 수선의 발이다.
   - (ii) $\angle_C(A, D) = \angle_C(D, B) = \gamma/2$이다.
   - (iii) $\operatorname{Ref}_{CD}$는 $C$를 그대로 두고 $A$와 $B$를 맞바꾼다. 여기서 $CD$는 직선 $CD$이다.
4. (**거꾸로**) $D$가 $A$와 $B$ 사이에 있는 점이라 하자. 다음 셋 가운데 적어도 둘이 성립하면 $|C - A| = |C - B|$이고, 따라서 셋이 모두 성립한다.
   - (i) $D$는 $A$와 $B$의 중점이다.
   - (ii) $D$는 $C$에서 직선 $AB$에 내린 수선의 발이다.
   - (iii) $\angle_C(A, D) = \angle_C(D, B)$이다.
:::

:::english
Points of the plane, midpoints and "between" are as in "Segments and Rays in the Plane", angles $\angle$ as in "Angles in the Plane", feet of perpendiculars and perpendicular bisectors as in "Perpendicular Lines and Feet", and reflections $\operatorname{Ref}_\ell$ as in "Reflection in a Line". Let $ABC$ be a triangle; its angles $\alpha$, $\beta$, $\gamma$ are those at the vertices $A$, $B$, $C$ in this order.

If $|C - A| = |C - B|$, then $ABC$ is called an **isosceles triangle** with **base** $AB$; $\gamma$ is its **apex angle**, and $\alpha$ and $\beta$ are its **base angles**. A triangle whose three sides have equal lengths is called an **equilateral triangle**. An equilateral triangle is isosceles with any of its three sides as base.

The following hold.

1. (**Base angles**) $|C - A| = |C - B|$ precisely when $\alpha = \beta$.
2. (**Equilateral triangles**) $ABC$ is equilateral precisely when $\alpha = \beta = \gamma$, and precisely when all three angles are $\pi/3$. If one of the three angles of an isosceles triangle is $\pi/3$, the triangle is equilateral.
3. (**One segment drawn to the base**) If $|C - A| = |C - B|$ and $D$ is the midpoint of $A$ and $B$, then:
   - (i) The line $CD$ is the perpendicular bisector of $A$ and $B$, and $D$ is the foot of the perpendicular from $C$ to the line $AB$.
   - (ii) $\angle_C(A, D) = \angle_C(D, B) = \gamma/2$.
   - (iii) $\operatorname{Ref}_{CD}$ fixes $C$ and interchanges $A$ and $B$. Here $CD$ is the line $CD$.
4. (**Conversely**) Let $D$ be a point between $A$ and $B$. If at least two of the following three hold, then $|C - A| = |C - B|$, and hence all three hold.
   - (i) $D$ is the midpoint of $A$ and $B$.
   - (ii) $D$ is the foot of the perpendicular from $C$ to the line $AB$.
   - (iii) $\angle_C(A, D) = \angle_C(D, B)$.
:::

## 직관

이등변삼각형을 종이에서 오려 가운데를 접으면 양쪽이 꼭 포개집니다. 접은 금이 거울이고, 거울은 두 밑각을 맞바꿉니다. 그래서 두 밑각이 같습니다.

증명은 이보다 더 짧습니다. 삼각형을 오려 낸 뒤, 접지 않고 통째로 뒤집어 제자리에 도로 끼웁니다. $C$에서 나가는 두 변의 길이가 같으므로 뒤집은 삼각형은 구멍에 꼭 맞고, $A$의 각이 $B$의 자리에 들어갑니다. 합동을 꼭짓점의 차례까지 정한 관계로 정의했기 때문에, "삼각형 $ABC$와 삼각형 $BAC$가 합동이다"라는 말이 빈말이 아니라 바로 이 뒤집기를 뜻합니다.

일반 삼각형에서는 한 꼭짓점에서 맞은편 변에 긋는 세 선분, 곧 중점에 긋는 것, 직각으로 긋는 것, 각을 반으로 나누게 긋는 것이 서로 다릅니다. (3)은 이등변삼각형에서 셋이 하나로 모인다는 말이고, (4)는 둘만 모여도 이등변이라는 말입니다.

## 증명

:::idea
(1)은 순서 있는 세 점 $(A, B, C)$와 $(B, A, C)$의 합동이다. 한 방향은 SSS, 다른 방향은 ASA이다. (4)에서 중점과 각의 조건이 함께 있는 경우에는, 중점에 대한 점대칭으로 $C$를 옮겨 변 $AC$를 $B$ 옆으로 가져온다.
:::

:::hint[(1)]
$(A, B, C)$와 $(B, A, C)$의 변의 길이를 차례로 적어 보라.
:::

:::hint[(4)의 (i)과 (iii)]
$C' = 2D - C$라 하자. 삼각형 $CBC'$은 어떤 삼각형인가?
:::

:::proof
아래에서 "합동 (2)" 등은 [[triangle-congruence|삼각형의 합동]], "각 (3)" 등은 [[angle-in-the-plane|평면의 각]], "수직 (4)" 등은 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 번호이다.

**1의 증명.** 순서 있는 세 점 $(A, B, C)$와 $(B, A, C)$를 견준다. 앞의 세 변의 길이 $|B - C|$, $|C - A|$, $|A - B|$에 대응하는 뒤의 길이는 $|A - C|$, $|C - B|$, $|B - A|$이다.

$|C - A| = |C - B|$이면 세 길이가 차례로 같으므로 합동 (2)에 의해 두 세 점은 합동이고, 합동 (1)에 의해 $A$에서의 각 $\alpha$는 대응하는 $B$에서의 각 $\beta$와 같다. 거꾸로 $\alpha = \beta$이면 $A$와 $B$에서의 각이 차례로 같고 그 사이의 변의 길이는 $|A - B|$로 같다. $ABC$와 $BAC$는 삼각형이므로 합동 (4)에 의해 합동이고, 합동 (1)에 의해 $|C - A| = |C - B|$이다.

**2의 증명.** (1)을 꼭짓점의 짝마다 쓰면 세 변의 길이가 같은 것은 세 각이 같은 것과 같다. 세 각의 합이 $\pi$이므로([[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1)) 세 각이 같은 것은 모두 $\pi/3$인 것과 같다. $|C - A| = |C - B|$이면 $\alpha = \beta$이므로 $2\alpha + \gamma = \pi$이다. $\alpha = \pi/3$이거나 $\gamma = \pi/3$이면 어느 쪽이든 세 각이 모두 $\pi/3$이다. 밑변이 $BC$나 $CA$일 때는 글자를 바꾸면 된다.

**3의 증명.** (i) $C$와 $D$는 모두 $A$와 $B$에서 같은 거리에 있으므로 수직 (4)의 (i)에 의해 $A$와 $B$의 수직이등분선 위에 있다. $C$는 직선 $AB$ 위에 있지 않으므로 $C \ne D$이고, 직선 $CD$가 그 수직이등분선이다. 이 직선은 $C$를 지나 직선 $AB$에 수직이며 $D$에서 만나므로 $D$는 수선의 발이다.

(iii) 반사 $\operatorname{Ref}_{CD}$는 $C$를 고정하고([[reflection-in-a-line|직선에 대한 반사]]의 (2)), (i)과 같은 항목의 (3)의 (iii)에 의해 $A$와 $B$를 맞바꾼다.

(ii) $\operatorname{Ref}_{CD}$는 등거리사상이고 $C$와 $D$를 고정하며 $A$를 $B$로 옮기므로 $\angle_C(A, D) = \angle_C(B, D)$이다([[isometries-of-the-plane|평면의 등거리사상]]의 (3)의 (vii)). $D$는 선분 $AB$의 점이므로 각 (6)에 의해 두 각의 합은 $\gamma$이다.

**4의 증명.** $D$는 $A$, $B$와 다르고, $C$는 직선 $AB$ 위에 있지 않으므로 $C \ne D$이다. $A$와 $B$는 직선 $CD$ 위에 있지 않다. 한 점이라도 그 위에 있으면 그 점과 $D$를 지나는 직선 $AB$가 직선 $CD$와 같아져 $C$를 지나기 때문이다. 따라서 $CDA$와 $CDB$는 삼각형이다.

*(i)과 (ii)가 성립할 때.* 직선 $CD$는 중점 $D$를 지나고 직선 $AB$에 수직이므로 $A$와 $B$의 수직이등분선이다. 수직 (4)의 (i)에 의해 $|C - A| = |C - B|$이다.

*(ii)와 (iii)이 성립할 때.* 삼각형 $CDA$와 $CDB$에서 변 $CD$는 함께 쓰고, $C$에서의 각은 (iii)에 의해 같으며, $D$에서의 각은 수직 (1)의 (iii)에 의해 모두 직각이다. 합동 (4)에 의해 두 삼각형은 합동이고 $|C - A| = |C - B|$이다.

*(i)과 (iii)이 성립할 때.* $C' = 2D - C$라 하자. $D$에 대한 점대칭은 $C$를 $C'$으로, $A$를 $B$로 옮기고 $D$를 고정하는 등거리사상이다([[rotations-and-translations-of-the-plane|회전과 평행이동]]의 (1), (5)). 따라서 $|C' - B| = |C - A|$이고
$$
\begin{aligned}
\angle_{C'}(B, D) &= \angle_C(A, D) \\
&= \angle_C(D, B)
\end{aligned}
$$
이다. $D$는 $C$와 $C'$의 중점이므로 반직선 $C'D$는 $C$를, 반직선 $CD$는 $C'$을 품는다. 각 (3)의 (i)에 의해 $\angle_{C'}(B, C) = \angle_C(C', B)$이다. $B$가 직선 $CD$ 위에 있지 않으므로 $CC'B$는 삼각형이고, 두 꼭짓점 $C$와 $C'$에서의 각이 같다. (1)에 의해 $|B - C| = |B - C'| = |C - A|$이다.

어느 경우든 $|C - A| = |C - B|$이다. (i)이 성립하면 (3)에 의해 셋이 모두 성립한다. (ii)와 (iii)이 성립하면, (3)의 (i)에 의해 $A$와 $B$의 중점도 $C$에서 직선 $AB$에 내린 수선의 발이므로 $D$는 그 중점이고, 역시 셋이 모두 성립한다.
:::

## 예시와 반례

:::example[점 0, 6, 3 + 4i 의 삼각형]
$A = 0$, $B = 6$, $C = 3 + 4i$이면 $|C - A| = |C - B| = 5$이므로 이등변삼각형입니다. 밑변의 중점 $3$은 $C$에서 가로축에 내린 수선의 발이기도 합니다. 두 밑각의 코사인은 $\operatorname{dot}(6, 3 + 4i)/(6 \cdot 5) = 3/5$과 $\operatorname{dot}(-6, -3 + 4i)/(6 \cdot 5) = 3/5$으로 같습니다.
:::

:::example[정삼각형의 좌표]
$A = 0$, $B = 2$, $C = 1 + \sqrt{3}\,i$이면 $|C - A| = |C - B| = \sqrt{1 + 3} = 2$이므로 정삼각형입니다. (2)에 의해 세 각은 모두 $\pi/3$이고, $\cos\alpha = \operatorname{dot}(2, 1 + \sqrt{3}\,i)/4 = 1/2$과 맞습니다.
:::

:::counterexample[중선, 높이, 각을 반으로 나누는 선분이 모두 다른 삼각형]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 밑변의 중점은 $7$이고 $C$에서 내린 수선의 발은 $5$입니다. $D = 6.5$로 두면
$$
\begin{aligned}
\frac{\operatorname{dot}(A - C, D - C)}{|A - C|} &= \frac{136.5}{13} \\
&= 10.5, \\
\frac{\operatorname{dot}(B - C, D - C)}{|B - C|} &= \frac{157.5}{15} \\
&= 10.5
\end{aligned}
$$
입니다. 두 값을 $|D - C|$로 나눈 것이 두 각의 코사인이므로 $\angle_C(A, D) = \angle_C(D, B)$입니다. 세 점 $5$, $6.5$, $7$이 모두 다릅니다. 셋 가운데 하나만 성립하는 점 $D$로는 이등변이라는 결론을 얻을 수 없습니다.
:::

:::counterexample[한 직선 위의 세 점에서는 밑각이 같아도 거리가 다를 수 있다]
$A = 0$, $B = 14$, $C = 5$이면 $\angle_A(B, C) = \angle_B(C, A) = 0$이지만 $|C - A| = 5$, $|C - B| = 9$입니다. (1)에서 $ABC$가 삼각형이라는 가정은 각에서 변으로 가는 방향에 필요합니다.
:::

## 확인 질문

:::check[이등변삼각형의 한 각이 직각이면 나머지 두 각은 얼마인가?]
모두 $\pi/4$입니다. 직각인 각은 많아야 하나이므로 밑각일 수 없고, 꼭지각이 직각입니다. 밑각을 $\alpha$라 하면 $2\alpha + \pi/2 = \pi$입니다.
:::

:::check[이등변삼각형의 한 각이 $2\pi/5$이면 세 각은 정해지는가?]
정해지지 않습니다. 꼭지각이 $2\pi/5$이면 밑각은 $3\pi/10$씩이고, 밑각이 $2\pi/5$이면 꼭지각은 $\pi/5$입니다. 어느 각인지를 알아야 합니다. $\pi/3$일 때만은 두 경우의 답이 같습니다.
:::
