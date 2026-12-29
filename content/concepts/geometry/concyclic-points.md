---
title: 한 원 위의 점
title_en: Concyclic Points
aliases: [세 점을 지나는 원, 공원점, 한 원 위의 네 점, 원에 내접하는 사각형, concyclic points, cyclic quadrilateral, circle through three points]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "한 직선 위에 있지 않은 세 점을 지나는 원은 정확히 하나이고, 중심과 반지름을 식으로 쓸 수 있다. 네 점이 한 원이나 한 직선 위에 있는 것은 네 점으로 만든 비 하나가 실수일 때이다. 두 점을 같은 쪽에서 본 각으로 점이 원 위인지 안쪽인지 바깥쪽인지 가리고, 볼록 사각형이 한 원 위에 있는 것은 마주 보는 두 각의 합이 π 일 때임을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, complex-conjugate, modulus-of-complex-number, trigonometric-addition-formulas, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, angle-in-the-plane, perpendicular-lines-and-feet, barycentric-coordinates-of-a-triangle, convex-quadrilateral, line-and-circle, two-circles, inscribed-angle-theorem]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, A Circumcircle and circumcenter, 8.1 Theorem, p.58, 8.2 Exercise, p.59"
    checked: original
    note: "8.1 은 세 변의 수직이등분선이 한 점에서 만난다는 정리이고, 8.2 는 세 꼭짓점을 지나는 원이 하나뿐이라는 연습문제이다. (1)의 앞 두 문장에 해당한다. 중심과 반지름의 식은 이 항목이 두 일차식을 풀어 얻는다."
  - ref: petrunin-euclidean-plane
    loc: "9 Inscribed angles, C Points on a circle, 9.14 Corollary, p.68, 9.15 Exercise, p.68; E Arcs of circlines, 9.26 Proposition, p.71; 18 Complex coordinates, 18.5 Theorem, p.150"
    checked: original
    note: "9.14 는 부호 있는 각의 두 배로 쓴 네 점의 판정이고, 9.26 은 각의 합이 π 인 경우가 네 점이 원 위에 이 순서로 놓인 경우라는 명제이다. (5)와 (6)에 해당한다. 18.5 는 교차비가 실수라는 판정으로 (3)과 같은 내용이다. 9.15 는 두 수선의 발과 두 꼭짓점이 한 원 위에 있다는 연습문제로 예시 '꼭짓점 둘과 수선의 발 둘'의 내용이다."
  - ref: planetmath-geometry
    loc: "concyclic, 51-00-Concyclic.tex:36–44; circumcircle, 51-00-Circumcircle.tex:40–66; circle, 51-00-Circle.tex:113–194"
    checked: original
    note: "첫 항목은 네 점의 판정을 ∠CAD = ∠CBD 라는 조건 하나로 적는데 A 와 B 가 직선 CD 의 어느 쪽에 있는지를 말하지 않는다. (4)는 쪽을 나누어 진술한다. 둘째 항목은 세 수직이등분선으로 세 꼭짓점을 지나는 원을 만들고, 직사각형이 아닌 평행사변형의 네 꼭짓점을 지나는 원은 없다고 적는다. 셋째 항목은 세 점의 좌표를 원의 식에 넣은 세 일차방정식을 크라메르 공식으로 풀어 세 점을 지나는 원의 식을 얻는다. (1)의 중심의 식과 같은 목적의 셈이다."
  - ref: planetmath-geometry
    loc: "opposing angles in a cyclic quadrilateral are supplementary, 51M04-OpposingAnglesInACyclicQuadrilateralAreSupplementary.tex:43–84; cyclic quadrilateral, 51-00-CyclicQuadrilateral.tex:35–41; angle of view of a line segment, 51M04-AngleOfViewOfALineSegment.tex:53–80"
    checked: original
    note: "첫 항목은 유클리드 원론 3권 명제 22 라고 적고 중심각으로 증명한다. (5)의 한 방향이다. 둘째 항목은 (5)의 동치를 증명 없이 적는다. 셋째 항목은 선분을 주어진 각으로 보는 점 전체가 두 원호라는 말로, (4)에서 나온다."
  - ref: mathlib4-euclidean-geometry
    loc: "cospherical_or_collinear_of_two_zsmul_oangle_eq, Mathlib/Geometry/Euclidean/Angle/Sphere.lean:586"
    checked: original
    note: "방향각의 두 배가 같으면 네 점이 한 원 위에 있거나 한 직선 위에 있다는 정리로, (3)의 한 방향에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 선분, "사이에 있다", "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], $\operatorname{sa}$와 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 수직이등분선은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 각 $\angle_O(A, B)$는 [[angle-in-the-plane|평면의 각]], 삼각형 $ABC$는 한 직선 위에 있지 않은 순서 있는 세 점이고 그 안쪽과 변은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 것이다. 볼록 사각형 $ABCD$와 그 각 $\omega_A$, $\omega_B$, $\omega_C$, $\omega_D$는 [[convex-quadrilateral|볼록 사각형과 평행사변형]], 원의 안쪽과 바깥쪽은 [[line-and-circle|직선과 원, 접선]]의 것이다.

몇 개의 점이 **한 원 위에 있다**(concyclic)는 것은 그 점들을 모두 지나는 원이 있다는 뜻이다. 직선과 원은 많아야 두 점에서 만나므로, 서로 다른 세 점이 한 원 위에 있으면 한 직선 위에 있지 않다.

다음이 성립한다.

1. (**세 점을 지나는 원**) $ABC$가 삼각형이면 $A$, $B$, $C$를 모두 지나는 원은 정확히 하나이다. 그 중심 $O$는 $A$와 $B$, $B$와 $C$, $C$와 $A$의 세 수직이등분선에 모두 속하는 하나뿐인 점이다. $b = B - A$, $c = C - A$로 두면 $\overline{b}c - b\overline{c} \ne 0$이고, 중심과 반지름 $R$은
   $$
   \begin{aligned}
   O &= A + \frac{bc(\overline{b} - \overline{c})}{\overline{b}c - b\overline{c}}, \\
   R &= \frac{|A - B|\,|B - C|\,|C - A|}{4|\operatorname{sa}(A, B, C)|}
   \end{aligned}
   $$
   이다. 삼각형 $ABC$의 안쪽의 점과, 변의 점 가운데 꼭짓점이 아닌 점은 모두 이 원의 안쪽에 있다.
2. (**원 위에 있는지의 판정**) $ABC$가 삼각형이고 $\Gamma$가 (1)의 원이며 $D$가 $A$, $B$와 다른 점이라 하자. $D$가 $\Gamma$ 위에 있는 것은 정확히
   $$
   \frac{B - D}{A - D} \Big/ \frac{B - C}{A - C}
   $$
   가 실수일 때이다.
3. (**네 점의 판정**) 서로 다른 네 점 $A$, $B$, $C$, $D$가 한 원 위에 있거나 한 직선 위에 있는 것은 정확히
   $$
   \frac{(A - C)(B - D)}{(B - C)(A - D)}
   $$
   가 실수일 때이다. 이 조건은 네 점을 적는 순서와 상관없다.
4. (**같은 현을 본 각으로 자리 가리기**) $ABC$가 삼각형이고 $\Gamma$가 (1)의 원이며, $D$가 직선 $AB$ 위에 있지 않다고 하자. $\gamma = \angle_C(A, B)$, $\eta = \angle_D(A, B)$라 하자.
   - (i) $C$와 $D$가 직선 $AB$의 같은 쪽에 있으면, $D$가 $\Gamma$ 위에 있는 것은 정확히 $\eta = \gamma$일 때, 안쪽에 있는 것은 정확히 $\eta > \gamma$일 때, 바깥쪽에 있는 것은 정확히 $\eta < \gamma$일 때이다.
   - (ii) $C$와 $D$가 직선 $AB$의 다른 쪽에 있으면, $D$가 $\Gamma$ 위에 있는 것은 정확히 $\gamma + \eta = \pi$일 때, 안쪽에 있는 것은 정확히 $\gamma + \eta > \pi$일 때, 바깥쪽에 있는 것은 정확히 $\gamma + \eta < \pi$일 때이다.
5. (**한 원 위의 볼록 사각형**) $ABCD$가 볼록 사각형일 때, 네 꼭짓점이 한 원 위에 있는 것은 정확히 $\omega_A + \omega_C = \pi$일 때이고, 정확히 $\omega_B + \omega_D = \pi$일 때이다.
6. (**한 원 위의 네 점과 순서**) 서로 다른 네 점 $A$, $B$, $C$, $D$가 한 원 위에 있다고 하자. $ABCD$가 볼록 사각형인 것은 정확히 $A$와 $C$가 직선 $BD$의 다른 쪽에 있을 때이고, 정확히 $B$와 $D$가 직선 $AC$의 다른 쪽에 있을 때이다. 세 사각형 $ABCD$, $ACBD$, $ABDC$ 가운데 정확히 하나가 볼록 사각형이다.
:::

:::english
Points of the plane, segments, "between" and "collinear" are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", the conjugate $\overline{z}$ as in "Complex Conjugate", $\operatorname{sa}$ and the two sides of a line as in "Signed Area and the Two Sides of a Line", perpendicular bisectors as in "Perpendicular Lines and Feet of Perpendiculars", the angle $\angle_O(A, B)$ as in "Angles in the Plane", a triangle $ABC$, that is, three noncollinear points in order, with its interior and its sides as in "Barycentric Coordinates with Respect to a Triangle", a convex quadrilateral $ABCD$ and its angles $\omega_A$, $\omega_B$, $\omega_C$, $\omega_D$ as in "Convex Quadrilaterals and Parallelograms", and the interior and exterior of a circle as in "Lines, Circles and Tangents".

Some points are said to be **concyclic** if there is a circle through all of them. Since a line and a circle meet in at most two points, three distinct concyclic points are not collinear.

The following hold.

1. (**The circle through three points**) If $ABC$ is a triangle, there is exactly one circle through $A$, $B$ and $C$. Its centre $O$ is the only point belonging to all three perpendicular bisectors, of $A$ and $B$, of $B$ and $C$, and of $C$ and $A$. With $b = B - A$ and $c = C - A$ we have $\overline{b}c - b\overline{c} \ne 0$, and the centre and the radius $R$ are
   $$
   \begin{aligned}
   O &= A + \frac{bc(\overline{b} - \overline{c})}{\overline{b}c - b\overline{c}}, \\
   R &= \frac{|A - B|\,|B - C|\,|C - A|}{4|\operatorname{sa}(A, B, C)|}.
   \end{aligned}
   $$
   All points in the interior of the triangle $ABC$, and all points of its sides other than the vertices, are in the interior of this circle.
2. (**A test for being on the circle**) Let $ABC$ be a triangle, $\Gamma$ the circle of (1), and $D$ a point different from $A$ and $B$. The point $D$ is on $\Gamma$ exactly when
   $$
   \frac{B - D}{A - D} \Big/ \frac{B - C}{A - C}
   $$
   is real.
3. (**A test for four points**) Four distinct points $A$, $B$, $C$, $D$ are concyclic or collinear exactly when
   $$
   \frac{(A - C)(B - D)}{(B - C)(A - D)}
   $$
   is real. This condition does not depend on the order in which the four points are written.
4. (**Locating a point by the angle of a chord**) Let $ABC$ be a triangle, $\Gamma$ the circle of (1), and $D$ a point not on the line $AB$. Put $\gamma = \angle_C(A, B)$ and $\eta = \angle_D(A, B)$.
   - (i) If $C$ and $D$ are on the same side of the line $AB$, then $D$ is on $\Gamma$ exactly when $\eta = \gamma$, in the interior exactly when $\eta > \gamma$, and in the exterior exactly when $\eta < \gamma$.
   - (ii) If $C$ and $D$ are on different sides of the line $AB$, then $D$ is on $\Gamma$ exactly when $\gamma + \eta = \pi$, in the interior exactly when $\gamma + \eta > \pi$, and in the exterior exactly when $\gamma + \eta < \pi$.
5. (**Convex quadrilaterals on a circle**) The four vertices of a convex quadrilateral $ABCD$ are concyclic exactly when $\omega_A + \omega_C = \pi$, and exactly when $\omega_B + \omega_D = \pi$.
6. (**The order of four points on a circle**) Let $A$, $B$, $C$, $D$ be four distinct concyclic points. Then $ABCD$ is a convex quadrilateral exactly when $A$ and $C$ are on different sides of the line $BD$, and exactly when $B$ and $D$ are on different sides of the line $AC$. Exactly one of $ABCD$, $ACBD$, $ABDC$ is a convex quadrilateral.
:::

## 직관

우물을 세 집에서 똑같이 먼 곳에 파고 싶다고 합시다. 두 집에서 똑같이 먼 곳은 두 집의 수직이등분선 위이고, 셋째 집까지 맞추려면 수직이등분선 둘이 만나는 곳으로 가면 됩니다. 세 집이 한 직선 위에 있지만 않으면 그런 곳이 꼭 하나 있다는 것이 (1)입니다.

네 점부터는 사정이 다릅니다. 세 점이 원을 이미 정해 버리므로 넷째 점은 보통 그 원을 비껴갑니다. (4)는 각도기 하나로 넷째 점의 자리를 가리는 방법입니다. 선분 $AB$의 같은 쪽에 서 있을 때, $AB$가 원 둘레에서 볼 때보다 크게 벌어져 보이면 원의 안쪽에 있는 것이고, 작게 보이면 바깥쪽에 있는 것입니다.

사각형의 말로 하면 (5)입니다. $B$와 $D$가 대각선 $AC$를 양쪽에서 보면 한 원 위일 때 두 각이 합쳐 $\pi$입니다. 직사각형은 네 각이 모두 직각이니 늘 한 원 위에 있고, 기울어진 평행사변형은 마주 보는 두 각이 같은데 직각이 아니므로 한 원 위에 있을 수 없습니다.

(3)은 이 모든 경우를 하나로 묶습니다. 네 점으로 만든 비 하나가 실수인지만 보면 되고, 네 점이 한 직선 위에 있는 경우까지 들어갑니다.

## 증명

:::idea
원주각의 두 배 식에서 $x/\overline{x}$는 원 위의 점에서 모두 같다. 거꾸로 이 값이 같다는 식을 펼치면 $(b - a)(1 - |z|^2) = 0$이 된다. (4)에서는 $|Z - O|^2 - R^2$을 $\operatorname{dot}(A - Z, B - Z)$와 $\operatorname{sa}(A, B, Z)$로 나타낸다.
:::

:::hint[(1)]
$|Z - A| = |Z - B|$와 $|Z - A| = |Z - C|$를 $z = Z - A$의 식으로 펼치면 두 일차식이 된다.
:::

:::hint[(4)]
$|Z - O|^2 - R^2 - \operatorname{dot}(A - Z, B - Z)$에는 $|Z|^2$이 없고, $Z = A$와 $Z = B$에서 $0$이다.
:::

:::hint[(6)]
$D$의 삼각형 $ABC$에 대한 무게중심좌표의 부호를 본다.
:::

:::proof
아래에서 "꼴 (6)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "직선 (4)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "각 (2)" 등은 [[angle-in-the-plane|평면의 각]], "원 (3)" 등은 [[line-and-circle|직선과 원, 접선]], "원주각 (1)" 등은 [[inscribed-angle-theorem|원주각과 중심각]], "볼록 (1)" 등은 [[convex-quadrilateral|볼록 사각형과 평행사변형]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

**1의 증명.** $\overline{b}c - b\overline{c} = 2i\operatorname{crs}(b, c) = 4i\operatorname{sa}(A, B, C) \ne 0$이다. $A$와 $B$의 수직이등분선의 방향은 $ib$, $A$와 $C$의 수직이등분선의 방향은 $ic$이고 $\operatorname{crs}(ib, ic) = \operatorname{crs}(b, c) \ne 0$이므로, 직선 (4)의 (i)에 의해 두 직선은 정확히 한 점 $O$에서 만난다. [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (4)의 (i)에 의해 $|O - A| = |O - B|$이고 $|O - A| = |O - C|$이므로 $O$는 $B$와 $C$의 수직이등분선에도 속한다. $R = |O - A|$로 두면, $O = A$일 때는 $|O - B| = 0$이 되어 $A = B$이므로 $R > 0$이다. 중심이 $O$이고 반지름이 $R$인 원은 세 점을 모두 지난다. 서로 다른 세 점을 지나는 원은 [[two-circles|두 원의 위치 관계]]의 (3)에 의해 많아야 하나이다.

$z = O - A$로 두면 $|z|^2 = |z - b|^2 = |z - c|^2$이고, 꼴 (6)에 의해 $2\operatorname{dot}(b, z) = |b|^2$, $2\operatorname{dot}(c, z) = |c|^2$이다. 곧
$$
\begin{aligned}
\overline{b}z + b\overline{z} &= b\overline{b}, \\
\overline{c}z + c\overline{z} &= c\overline{c}
\end{aligned}
$$
이다. 첫 식에 $c$를, 둘째 식에 $b$를 곱해 빼면 $(\overline{b}c - b\overline{c})z = bc(\overline{b} - \overline{c})$이다. 이것이 중심의 식이고, 절댓값을 취하면 $R = \frac{|b||c||b - c|}{4|\operatorname{sa}(A, B, C)|}$이다.

원 (5)에 의해, 원 위의 두 꼭짓점 사이에 있는 점은 원의 안쪽에 있다. $P$가 삼각형의 안쪽의 점이면 무게중심좌표 $(x, y, z)$가 모두 양수이다. $E = \frac{yB + zC}{y + z}$는 $B$와 $C$ 사이에 있으므로 원의 안쪽에 있고, $x + y + z = 1$이므로 $P = xA + (1 - x)E$는 $A$와 $E$ 사이에 있다. 다시 원 (5)에 의해 $P$는 원의 안쪽에 있다.

**2의 증명.** $\Gamma$의 중심을 $M$, 반지름을 $r$이라 하고
$$
\begin{gathered}
a = \frac{A - M}{r}, \quad b = \frac{B - M}{r}, \\
z = \frac{D - M}{r}
\end{gathered}
$$
로 두자. $x = \frac{B - C}{A - C}$, $x' = \frac{B - D}{A - D} = \frac{b - z}{a - z}$이면 $x \ne 0$, $x' \ne 0$이다. [[complex-conjugate|켤레복소수]]의 (4)에 의해 $x'/x$가 실수인 것은 정확히 $x'/\overline{x'} = x/\overline{x}$일 때이고, 원주각 (1)의 (i)에 의해 오른쪽은 $b/a$이다. $\overline{a} = 1/a$, $\overline{b} = 1/b$이므로 이 조건은
$$
\begin{aligned}
&(b - z)\bigl(\tfrac{1}{a} - \overline{z}\bigr)a \\
&\quad = (a - z)\bigl(\tfrac{1}{b} - \overline{z}\bigr)b
\end{aligned}
$$
이다. 왼쪽은 $b - z - ab\overline{z} + az\overline{z}$이고 오른쪽은 $a - z - ab\overline{z} + bz\overline{z}$이므로, 이 등식은 $(b - a)(1 - z\overline{z}) = 0$과 같다. $a \ne b$이므로 이것은 $|z| = 1$, 곧 $D$가 $\Gamma$ 위에 있다는 말이다.

**3의 증명.** 진술의 비는 $x = \frac{B - C}{A - C}$, $x' = \frac{B - D}{A - D}$로 두면 $x'/x$이다. $A$, $B$, $C$가 한 직선 위에 있지 않으면, 네 점이 한 직선 위에 있을 수 없고, (1)에 의해 네 점이 한 원 위에 있는 것은 $D$가 (1)의 원 위에 있다는 말이므로 (2)와 같다. $A$, $B$, $C$가 한 직선 위에 있으면 네 점은 한 원 위에 있을 수 없다. 이때 꼴 (8)에 의해 $\operatorname{Im} x = 0$이므로 $x$는 $0$이 아닌 실수이고, $x'/x$가 실수인 것은 $\operatorname{Im} x' = 0$, 곧 $\operatorname{sa}(D, A, B) = 0$이라는 말이다. 이것은 $D$가 직선 $AB$ 위에 있다는 말이다. "한 원 위에 있거나 한 직선 위에 있다"는 조건은 순서와 상관없으므로 비가 실수라는 조건도 그렇다.

**4의 증명.** $s(Z) = 2\operatorname{sa}(A, B, Z) = \operatorname{crs}(B - A, Z - A)$, $g(Z) = |Z - O|^2 - R^2 - \operatorname{dot}(A - Z, B - Z)$로 두자. 두 항의 $|Z|^2$이 지워지므로 $g(Z) = \operatorname{dot}(n, Z) + k$인 복소수 $n$과 실수 $k$가 있다. $g(A) = g(B) = 0$이므로 $g(Z) = \operatorname{dot}(n, Z - A)$이고 $\operatorname{dot}(n, B - A) = 0$이다. 꼴 (5)의 (ii)에 의해 $n = \lambda i(B - A)$인 실수 $\lambda$가 있고, 꼴 (4)의 (iii)에 의해 $g(Z) = \lambda s(Z)$이다. $|C - O| = R$이고 $s(C) \ne 0$이므로 $\lambda = -\frac{\operatorname{dot}(A - C, B - C)}{s(C)}$이다. 따라서 모든 점 $Z$에서
$$
\begin{aligned}
&|Z - O|^2 - R^2 \\
&\quad = \operatorname{dot}(A - Z, B - Z) \\
&\qquad - \frac{\operatorname{dot}(A - C, B - C)}{s(C)}\,s(Z)
\end{aligned}
$$
이다. $A$와 $B$를 맞바꾸면 $s$의 부호만 바뀌고 진술은 그대로이므로 $s(C) > 0$이라 해도 된다. $C$, $D$는 직선 $AB$ 위에 있지 않으므로 $0 < \gamma < \pi$, $0 < \eta < \pi$이고 두 사인은 양수이다. $\operatorname{crs}(A - C, B - C) = s(C)$이고 $\operatorname{crs}(A - D, B - D) = s(D)$이므로 각 (2)에 의해
$$
\begin{aligned}
\operatorname{dot}(A - C, B - C) &= s(C)\frac{\cos\gamma}{\sin\gamma}, \\
\operatorname{dot}(A - D, B - D) &= |s(D)|\frac{\cos\eta}{\sin\eta}
\end{aligned}
$$
이다. 위의 식에 $Z = D$를 넣고 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]를 쓰면, $s(D) > 0$, 곧 (i)의 경우에는
$$
|D - O|^2 - R^2 = s(D)\frac{\sin(\gamma - \eta)}{\sin\gamma\sin\eta}
$$
이고, $s(D) < 0$, 곧 (ii)의 경우에는
$$
\begin{aligned}
&|D - O|^2 - R^2 \\
&\quad = |s(D)|\frac{\sin(\gamma + \eta)}{\sin\gamma\sin\eta}
\end{aligned}
$$
이다. $-\pi < \gamma - \eta < \pi$이므로 $\sin(\gamma - \eta)$의 부호는 $\gamma - \eta$의 부호와 같고, $0 < \gamma + \eta < 2\pi$이므로 $\sin(\gamma + \eta)$의 부호는 $\pi - (\gamma + \eta)$의 부호와 같다. $D$가 $\Gamma$ 위, 안쪽, 바깥쪽에 있는 것은 왼쪽이 $0$, 음수, 양수라는 말이다.

**5의 증명.** $ABCD$가 볼록 사각형이면 $A$, $B$, $D$는 한 직선 위에 있지 않고, 볼록 (1)에 의해 $A$와 $C$는 직선 $BD$의 다른 쪽에 있다. $\omega_A = \angle_A(D, B)$이고 $\omega_C = \angle_C(B, D)$이므로, 두 점 $B$, $D$를 $A$와 $C$에서 본 것으로 (4)의 (ii)를 쓰면 네 점이 한 원 위에 있는 것은 정확히 $\omega_A + \omega_C = \pi$일 때이다. 볼록 (2)에 의해 네 각의 합은 $2\pi$이므로 이것은 $\omega_B + \omega_D = \pi$와 같다.

**6의 증명.** 네 점이 원 $\Gamma$ 위에 있다고 하자. $A$와 $C$가 직선 $BD$의 다른 쪽에 있으면 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (6)에 의해 $A$와 $C$ 사이에 직선 $BD$의 점 $P$가 있다. 원 (3)의 (ii)에 의해 $P$는 $\Gamma$의 안쪽에 있고, 다시 원 (3)의 (ii)에 의해 $P$는 $B$와 $D$ 사이에 있다. 볼록 (1)에 의해 $ABCD$는 볼록 사각형이다. $B$와 $D$가 직선 $AC$의 다른 쪽에 있을 때도 같다. 거꾸로는 볼록 (1)이다.

$D$의 삼각형 $ABC$에 대한 무게중심좌표를 $(x, y, z)$라 하자. $D$는 $A$, $B$, $C$와 다른 $\Gamma$의 점이므로 세 직선 $BC$, $CA$, $AB$ 위에 있지 않고, $x$, $y$, $z$는 모두 $0$이 아니다. 셋이 모두 양수라면 $D$는 삼각형의 안쪽에 있으므로 (1)에 의해 $\Gamma$의 안쪽에 있게 되어 어긋난다. 그러므로 $x$, $y$, $z$ 가운데 음수가 있다. [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 (2)에 의해 $y < 0$인 것은 $B$와 $D$가 직선 $AC$의 다른 쪽에 있다는 말, 곧 $ABCD$가 볼록 사각형이라는 말이다. 같은 까닭으로 $z < 0$은 $ACBD$가, $x < 0$은 $ABDC$가 볼록 사각형이라는 말이다. 이로써 적어도 하나는 볼록 사각형이다.

$ABCD$가 볼록 사각형이면 정의에 의해 $\operatorname{sa}(A, B, C)$, $\operatorname{sa}(D, A, B) = \operatorname{sa}(A, B, D)$, $\operatorname{sa}(B, C, D)$의 부호가 같다. 앞의 둘에서 $C$와 $D$는 직선 $AB$의 같은 쪽에 있으므로 $z > 0$이고, $\operatorname{sa}(B, C, A) = \operatorname{sa}(A, B, C)$와 $\operatorname{sa}(B, C, D)$의 부호가 같으므로 $A$와 $D$는 직선 $BC$의 같은 쪽에 있어 $x > 0$이다. 곧 $y < 0$이면 $x > 0$이고 $z > 0$이다. $A$, $B$, $C$의 이름을 바꾸어 같은 말을 쓰면 $x$, $y$, $z$ 가운데 음수는 많아야 하나이다.
:::

## 예시와 반례

:::example[삼각형 0, 14, 5 + 12i 를 지나는 원]
$A = 0$, $B = 14$, $C = 5 + 12i$라 합시다. $\overline{b}c - b\overline{c} = 14 \cdot 24i = 336i$이고 $bc(\overline{b} - \overline{c}) = 14(5 + 12i)(9 + 12i) = 14(-99 + 168i)$이므로 중심은 $\tfrac{14(-99 + 168i)}{336i} = 7 + \tfrac{33}{8}i$입니다. 반지름은 $\tfrac{14 \cdot 15 \cdot 13}{4 \cdot 84} = \tfrac{65}{8}$입니다. 실제로 $7^2 + (\tfrac{33}{8})^2 = \tfrac{3136 + 1089}{64} = \tfrac{4225}{64} = (\tfrac{65}{8})^2$입니다.
:::

:::example[꼭짓점 둘과 수선의 발 둘]
같은 삼각형에서 $A$에서 직선 $BC$에 내린 수선의 발은 $E = \tfrac{56}{25}(4 + 3i)$이고, $C$에서 직선 $AB$에 내린 수선의 발은 $F = 5$입니다. $\angle_E(A, C)$와 $\angle_F(A, C)$는 모두 직각이므로 [[inscribed-angle-theorem|원주각과 중심각]]의 (4)에 의해 네 점 $A$, $C$, $E$, $F$는 $AC$를 지름으로 하는 원, 곧 중심이 $\tfrac{5 + 12i}{2}$이고 반지름이 $\tfrac{13}{2}$인 원 위에 있습니다.
:::

:::counterexample[쪽을 말하지 않은 각의 조건]
두 점에서 선분 $AB$를 본 각이 같다는 것만으로는 네 점이 한 원 위에 있지 않습니다. $A = 1$, $B = -1$, $C = 2i$라 하고 $D = -2i$를 $C$의 켤레라 합시다. $\cos\angle_C(A, B) = \tfrac{-1 + 4}{5} = \tfrac{3}{5}$이고 $D$에서 본 각도 같습니다. 그러나 $C$와 $D$는 직선 $AB$의 다른 쪽에 있고 두 각의 합은 $\pi$가 아닙니다. (3)의 비는 $\tfrac{(1 - 2i)(-1 + 2i)}{(-1 - 2i)(1 + 2i)} = \tfrac{(1 - 2i)^2}{(1 + 2i)^2}$이고, 그 값 $\tfrac{-7 + 24i}{25}$는 실수가 아닙니다.
:::

## 확인 질문

:::check[(2)에서 $D = C$이거나 $D$가 직선 $AB$ 위에 있으면 어떻게 되는가?]
$D = C$이면 비가 $1$로 실수이고 $C$는 $\Gamma$ 위에 있으므로 맞습니다. $D$가 직선 $AB$ 위의 $A$, $B$가 아닌 점이면 $\tfrac{B - D}{A - D}$는 $0$이 아닌 실수이고 $\tfrac{B - C}{A - C}$는 실수가 아니므로 비는 실수가 아닙니다. 직선 $AB$는 원과 $A$, $B$에서만 만나므로 역시 맞습니다.
:::

:::check[평행사변형의 네 꼭짓점이 한 원 위에 있으면 어떤 사각형인가?]
직사각형입니다. 평행사변형에서는 $\omega_A = \omega_C$이고 $\omega_B = \omega_D$인데, (5)에 의해 $\omega_A + \omega_C = \pi$이고 $\omega_B + \omega_D = \pi$이므로 네 각이 모두 $\pi/2$입니다.
:::
