---
title: 무게중심과 수심, 오일러 직선
title_en: Centroid, Orthocenter and the Euler Line
aliases: [무게중심, 수심, 오일러 직선, 높이선, 수심계, 수심의 대칭점, 라이프니츠의 등식, centroid, orthocenter, Euler line, altitude, orthocentric system]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 세 중선이 만나는 무게중심과 세 높이선이 만나는 수심을 식 하나로 적는다. 외심을 0으로 두면 수심은 세 꼭짓점의 합이고 무게중심은 그 합의 3분의 1이므로 세 점은 한 직선 위에 있다. 수심의 자리와 대칭점, 네 점이 서로의 수심이 되는 성질, 세 꼭짓점까지의 거리의 제곱의 합을 다룬다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, complex-conjugate, modulus-of-complex-number, trigonometric-addition-formulas, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, angle-sum-of-a-triangle, perpendicular-lines-and-feet, reflection-in-a-line, triangle-congruence, isosceles-triangle, similarity-of-the-plane, stewart-theorem, circumcircle-of-a-triangle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, B Altitudes and orthocenter, 8.3 Theorem, 8.4 Exercise, p.59; C Medians and centroid, 8.6 Theorem, 8.8 Advanced exercise, p.60; Hints, 8.4, 8.8, p.183"
    checked: original
    note: "8.3 은 세 높이선, 8.6 은 세 중선이 한 점에서 만난다는 정리이고 (2)와 (1)에 해당한다. 8.4 는 수심이 꼭짓점과 다를 때 A 가 삼각형 HBC 의 수심임을 보이라는 문제로 (6)이다. 힌트는 이런 네 점을 orthocentric system 이라 부른다. 8.8 은 세 점이 한 직선 위에 있고 무게중심이 수심과 외심을 2 : 1 로 나눈다는 문제로 (3)이다. 출처는 무게중심을 M 으로 쓴다. 8.3 은 꼭짓점을 지나 맞은편 변에 평행한 세 직선으로 큰 삼각형을 만들고 그 외심으로, 8.8 의 힌트는 무게중심을 중심으로 하고 배율이 −1/2 인 중심 닮음으로 증명한다. 앞의 것은 직관에 적었다. 이 항목의 증명은 외심을 기준으로 한 식의 계산이다."
  - ref: petrunin-euclidean-plane
    loc: "9 Inscribed angles, B Inscribed angle, 9.5 Exercise, p.67"
    checked: original
    note: "예각삼각형의 A 와 B 에서의 높이선이 외접원과 다시 만나는 점이 C 에서 같은 거리에 있음을 보이라는 문제이다. (5)에서 두 거리는 모두 C 와 수심의 거리이다."
  - ref: planetmath-geometry
    loc: "Euler line, 51-00-EulerLine.tex:40–43; Euler line proof, 51M99-EulerLineProof.tex:37–44; centroid, 51-00-Centroid.tex:36–45; orthocenter, 51-00-Orthocenter.tex:36–55; common point of triangle medians, 51M04-CommonPointOfTriangleMedians.tex:53–91; height, 51-00-Height.tex:32–33; Carnot circles, 51-00-CarnotCircles.tex:25–28"
    checked: original
    note: "첫째 항목은 모든 삼각형에서 외심, 무게중심, 수심이 한 직선 위에 있고 비가 1 : 2 라고 적으며 정삼각형을 따로 말하지 않는다. 둘째 항목은 직선 OG 위에 비를 맞춘 점을 잡고 닮은 삼각형으로 그 점이 수심임을 보인다. 넷째 항목은 예각, 직각, 둔각에 따라 수심이 안쪽, 꼭짓점, 바깥에 있다는 것과 (6)의 사실을 증명 없이 적고 네 점을 orthocentric tetrad 라 부른다. 다섯째 항목은 (1)을 벡터로 증명한다. 여섯째 항목은 세 높이가 언제나 한 점에서 만난다고 적고, 마지막 항목은 두 꼭짓점과 수심을 지나는 세 원에 이름을 붙인다. 직각이 없을 때 이 세 원이 (6)의 세 삼각형 HBC, HCA, HAB 의 외접원이다."
  - ref: scheer-feuerbach
    loc: "3 Distances from N to the Vertices, Lemma 1, Lemma 2, p.3–4"
    checked: original
    note: "Lemma 2 는 수심에서 외심을 뺀 벡터가 무게중심에서 외심을 뺀 벡터의 세 배라는 것으로 (3)의 식이다. 외심을 기준으로 한 벡터의 내적으로 (2)를 보이는 길이 이 항목과 같다."
  - ref: mathlib4-euclidean-geometry
    loc: "orthocenter_vsub_circumcenter_eq_sum_vsub, orthocenter_mem_altitude, eq_orthocenter_of_forall_mem_altitude, dist_circumcenter_reflection_orthocenter, orthocenter_replace_orthocenter_eq_point, exists_dist_eq_circumradius_of_subset_insert_orthocenter, Mathlib/Geometry/Euclidean/MongePoint.lean:383, 409, 418, 464, 537, 608"
    checked: original
    note: "첫째는 수심에서 외심을 뺀 것이 세 꼭짓점에서 외심을 뺀 것의 합이라는 식으로, 이 항목이 수심을 정하는 식과 같다. 둘째와 셋째는 (2), 넷째는 (5), 마지막 둘은 (6)에 해당한다."
  - ref: hofbauer-feuerbach
    loc: "Theorem 4, p.3"
    checked: original
    note: "수심과 외심의 거리의 제곱이 9R² − (a² + b² + c²) 라는 정리이다. (7)의 둘째 식이다."
  - ref: mathlib4-euclidean-geometry
    loc: "centroid_mem_median, eq_centroid_of_forall_mem_median, Mathlib/LinearAlgebra/AffineSpace/Simplex/Centroid.lean:457, 491; Affine.Triangle.dist_point_centroid, Mathlib/Geometry/Euclidean/Simplex.lean:102"
    checked: original
    note: "앞의 둘은 단체의 무게중심이 모든 중선 위에 있고 모든 중선 위에 있는 점은 무게중심뿐이라는 정리이다. 셋째는 삼각형에서 꼭짓점과 무게중심의 거리가 무게중심과 맞은편 변의 중점의 거리의 두 배라는 것이다. (1)에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
평면의 점, 중점, "사이에 있다", "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형과 그 안쪽, 무게중심좌표는 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 예각과 직각, 둔각은 [[angle-in-the-plane|평면의 각]], 수직은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 직선에 대한 대칭점은 [[reflection-in-a-line|직선에 대한 반사]], 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]], 중선은 [[stewart-theorem|스튜어트 정리와 중선의 길이]], 닮음사상은 [[similarity-of-the-plane|평면의 닮음사상]]의 것이다.

$ABC$는 삼각형이고 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$이며, $\alpha$, $\beta$, $\gamma$는 $A$, $B$, $C$에서의 각이다([[triangle-congruence|삼각형의 합동]]). $O$는 외심, $R$은 외접원의 반지름이다([[circumcircle-of-a-triangle|삼각형의 외접원]]). $M_A$, $M_B$, $M_C$는 차례로 $B$와 $C$, $C$와 $A$, $A$와 $B$의 중점이다. $A$를 지나고 직선 $BC$에 수직인 직선을 $A$에서의 **높이선**(altitude)이라 하고, $B$와 $C$에서도 같은 식으로 정한다. 높이선은 직선이고, 길이를 뜻하는 높이와 다른 말이다.

$$
\begin{aligned}
G &= \frac{A + B + C}{3}, \\
H &= A + B + C - 2O
\end{aligned}
$$
로 두고, $G$를 삼각형 $ABC$의 **무게중심**(centroid), $H$를 **수심**(orthocenter)이라 한다. 꼭짓점의 순서를 바꾸어도 두 점은 그대로이다.

다음이 성립한다.

1. (**무게중심**) 세 직선 $AM_A$, $BM_B$, $CM_C$ 가운데 어느 두 직선도 $G$에서만 만난다. $G$는 삼각형의 안쪽에 있고 세 중선 모두에 속하며, $G - A = 2(M_A - G)$이다. 곧 $G$는 중선 $AM_A$를 꼭짓점 쪽부터 $2 : 1$로 나눈다. $B$와 $C$에서도 같다.
2. (**수심**) 세 높이선 가운데 어느 두 직선도 $H$에서만 만난다. 또 $H - A = 2(M_A - O)$이고 $|H - A| = 2R|\cos\alpha|$이다. $B$와 $C$에서도 같다.
3. (**오일러 직선**)
   $$
   \begin{gathered}
   H - O = 3(G - O), \\
   H - G = 2(G - O)
   \end{gathered}
   $$
   이다. $O = G$, $G = H$, $O = H$는 서로 동치이고, $ABC$가 정삼각형이라는 것과도 동치이다. $ABC$가 정삼각형이 아니면 세 점은 서로 다르고 한 직선 위에 있으며, $G$는 $O$와 $H$ 사이에 있고 $|H - G| = 2|G - O|$이다. 이 직선을 삼각형 $ABC$의 **오일러 직선**(Euler line)이라 한다. 정삼각형에는 오일러 직선을 정하지 않는다.
4. (**수심의 자리**) $H$의 무게중심좌표의 첫째 수는
   $$
   \frac{\cos\beta\cos\gamma}{\sin\beta\sin\gamma}
   $$
   이다. 둘째, 셋째 수는 글자를 $\alpha \to \beta \to \gamma \to \alpha$로 바꾼 것이다. 따라서 다음이 성립한다.
   - (i) $H$가 삼각형의 안쪽에 있는 것은 정확히 세 각이 모두 예각일 때이다.
   - (ii) $H$가 세 직선 $BC$, $CA$, $AB$ 가운데 하나 위에 있는 것은 정확히 한 각이 직각일 때이다. $\alpha$가 직각이면 $H = A$이다.
   - (iii) $\alpha$가 둔각이면 $H$는 직선 $BC$의 $A$와 같은 쪽, 직선 $CA$의 $B$와 다른 쪽, 직선 $AB$의 $C$와 다른 쪽에 있다.
5. (**수심의 대칭점**) 직선 $BC$에 대한 $H$의 대칭점은 외접원 위에 있고 $A$에서의 높이선 위에 있다. 점 $M_A$에 대한 $H$의 대칭점 $2M_A - H$는 $2O - A$와 같고, 이 점도 외접원 위에 있다. $B$와 $C$에서도 같다.
6. (**서로 수심이 되는 네 점**) $\alpha$, $\beta$, $\gamma$가 모두 직각이 아니라 하자. 그러면 $HBC$는 삼각형이고, 그 수심은 $A$, 외심은 $B + C - O$, 외접원의 반지름은 $R$이다. $HCA$와 $HAB$도 삼각형이고 수심은 차례로 $B$와 $C$이며 외접원의 반지름은 $R$이다.
7. (**세 꼭짓점까지의 거리**) 모든 점 $P$에 대하여
   $$
   \begin{aligned}
   &|P - A|^2 + |P - B|^2 \\
   &\qquad + |P - C|^2 \\
   &\quad = 3|P - G|^2 \\
   &\qquad + \tfrac{1}{3}(a^2 + b^2 + c^2)
   \end{aligned}
   $$
   이다. 따라서 세 거리의 제곱의 합은 $P = G$일 때 가장 작고 그때뿐이다. 또
   $$
   \begin{aligned}
   |O - H|^2 &= 9R^2 \\
   &\quad - (a^2 + b^2 + c^2)
   \end{aligned}
   $$
   이다. 따라서 $a^2 + b^2 + c^2 \le 9R^2$이고, 등호는 정확히 $ABC$가 정삼각형일 때 성립한다.
8. (**닮음사상으로 옮기기**) $f$가 평면의 닮음사상이면 $f(O)$, $f(G)$, $f(H)$는 차례로 삼각형 $f(A)f(B)f(C)$의 외심, 무게중심, 수심이다. 특히 [[circumcircle-of-a-triangle|삼각형의 외접원]]의 (5)의 $f$로 옮기면 세 꼭짓점은 절댓값이 $1$인 복소수이고, 옮긴 삼각형의 외심은 $0$, 수심은 $f(A) + f(B) + f(C)$, 무게중심은 그 $\frac{1}{3}$이다.
:::

:::english
Points of the plane, midpoints, "between" and "collinear" are as in "Segments and Rays in the Plane", the two sides of a line as in "Signed Area and the Two Sides of a Line", triangles with their interior and barycentric coordinates as in "Barycentric Coordinates with Respect to a Triangle", acute, right and obtuse angles as in "Angles in the Plane", perpendicular lines as in "Perpendicular Lines and Feet of Perpendiculars", the reflection of a point in a line as in "Reflection in a Line", equilateral triangles as in "Isosceles and Equilateral Triangles", medians as in "Stewart's Theorem and the Lengths of Medians", and similarities as in "Similarities of the Plane".

Let $ABC$ be a triangle, $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, and let $\alpha$, $\beta$, $\gamma$ be the angles at $A$, $B$, $C$. Let $O$ be the circumcenter and $R$ the circumradius ("The Circumcircle of a Triangle"). Let $M_A$, $M_B$, $M_C$ be the midpoints of $B$ and $C$, of $C$ and $A$, and of $A$ and $B$. The line through $A$ perpendicular to the line $BC$ is called the **altitude** at $A$; the altitudes at $B$ and $C$ are defined in the same way. An altitude is a line, not a length.

Put
$$
\begin{aligned}
G &= \frac{A + B + C}{3}, \\
H &= A + B + C - 2O.
\end{aligned}
$$
The point $G$ is called the **centroid** and $H$ the **orthocenter** of the triangle $ABC$. Changing the order of the vertices does not change these two points.

The following hold.

1. (**The centroid**) Any two of the three lines $AM_A$, $BM_B$, $CM_C$ meet only at $G$. The point $G$ is in the interior of the triangle and belongs to all three medians, and $G - A = 2(M_A - G)$. That is, $G$ divides the median $AM_A$ in the ratio $2 : 1$ from the vertex. The same holds at $B$ and $C$.
2. (**The orthocenter**) Any two of the three altitudes meet only at $H$. Moreover $H - A = 2(M_A - O)$ and $|H - A| = 2R|\cos\alpha|$. The same holds at $B$ and $C$.
3. (**The Euler line**)
   $$
   \begin{gathered}
   H - O = 3(G - O), \\
   H - G = 2(G - O).
   \end{gathered}
   $$
   The equalities $O = G$, $G = H$, $O = H$ are equivalent to each other and to $ABC$ being equilateral. If $ABC$ is not equilateral, the three points are distinct and collinear, $G$ is between $O$ and $H$, and $|H - G| = 2|G - O|$. This line is called the **Euler line** of the triangle $ABC$. No Euler line is defined for an equilateral triangle.
4. (**The position of the orthocenter**) The first barycentric coordinate of $H$ is
   $$
   \frac{\cos\beta\cos\gamma}{\sin\beta\sin\gamma}.
   $$
   The second and the third are obtained by replacing the letters $\alpha \to \beta \to \gamma \to \alpha$. Hence the following hold.
   - (i) $H$ is in the interior of the triangle if and only if all three angles are acute.
   - (ii) $H$ is on one of the three lines $BC$, $CA$, $AB$ if and only if one angle is a right angle. If $\alpha$ is a right angle, then $H = A$.
   - (iii) If $\alpha$ is obtuse, then $H$ is on the same side of the line $BC$ as $A$, on the other side of the line $CA$ from $B$, and on the other side of the line $AB$ from $C$.
5. (**Reflections of the orthocenter**) The reflection of $H$ in the line $BC$ is on the circumcircle and on the altitude at $A$. The reflection $2M_A - H$ of $H$ in the point $M_A$ equals $2O - A$, and it is on the circumcircle as well. The same holds at $B$ and $C$.
6. (**Four points, each the orthocenter of the others**) Suppose that none of $\alpha$, $\beta$, $\gamma$ is a right angle. Then $HBC$ is a triangle with orthocenter $A$, circumcenter $B + C - O$ and circumradius $R$. Also $HCA$ and $HAB$ are triangles, with orthocenters $B$ and $C$ respectively and circumradius $R$.
7. (**Distances to the three vertices**) For every point $P$,
   $$
   \begin{aligned}
   &|P - A|^2 + |P - B|^2 \\
   &\qquad + |P - C|^2 \\
   &\quad = 3|P - G|^2 \\
   &\qquad + \tfrac{1}{3}(a^2 + b^2 + c^2).
   \end{aligned}
   $$
   Hence the sum of the squares of the three distances is smallest for $P = G$ and only there. Moreover
   $$
   \begin{aligned}
   |O - H|^2 &= 9R^2 \\
   &\quad - (a^2 + b^2 + c^2).
   \end{aligned}
   $$
   Hence $a^2 + b^2 + c^2 \le 9R^2$, with equality if and only if $ABC$ is equilateral.
8. (**Similarities**) If $f$ is a similarity of the plane, then $f(O)$, $f(G)$, $f(H)$ are the circumcenter, the centroid and the orthocenter of the triangle $f(A)f(B)f(C)$. In particular, under the map $f$ of (5) of "The Circumcircle of a Triangle", the three vertices become complex numbers of absolute value $1$, and the new triangle has circumcenter $0$, orthocenter $f(A) + f(B) + f(C)$ and centroid $\frac{1}{3}$ of that sum.
:::

## 직관

두꺼운 종이로 삼각형을 오려 연필 끝에 올려 봅시다. 기울지 않고 멈추는 자리가 무게중심입니다. 세 꼭짓점의 평균이라는 식이 이 이름과 잘 맞습니다. $B$와 $C$를 먼저 평균하면 중점 $M_A$이고, 거기에는 두 점 몫의 무게가 실려 있으니 $A$와 $M_A$를 $1 : 2$의 무게로 평균합니다. 그래서 $G$는 $M_A$ 쪽에 두 배 가깝습니다.

세 높이선이 한 점에서 만난다는 것은 덜 당연해 보입니다. 이렇게 볼 수 있습니다. 각 꼭짓점을 지나 맞은편 변에 평행한 직선을 그으면 네 배 넓은 큰 삼각형이 생기고, 원래 꼭짓점들은 큰 삼각형의 세 변의 중점이 됩니다. 그러면 원래 삼각형의 높이선은 큰 삼각형의 변의 수직이등분선이고, 세 수직이등분선은 큰 삼각형의 외심에서 만납니다. 원래 삼각형의 수심은 큰 삼각형의 외심입니다.

증명은 더 짧은 길로 갑니다. 외심에서 세 꼭짓점으로 길이가 같은 화살표를 그리고 셋을 이어 붙이면 그 끝이 수심입니다. 까닭은 마름모에 있습니다. $B$와 $C$로 가는 두 화살표의 합은 마름모의 대각선이고, 다른 대각선 방향인 $BC$와 수직입니다. $A$에서 그 합만큼 가면 높이선 위를 걷는 셈입니다. $A$의 각이 직각이면 두 화살표가 서로 반대여서 합이 $0$이고, 수심은 $A$에 그대로 있습니다. 세 꼭짓점이 식에 똑같이 들어 있으므로 같은 점이 세 높이선 모두에 놓입니다.

세 화살표의 합을 다 가면 수심, 3분의 1만 가면 무게중심입니다. 외심에서 같은 방향으로 가다 만나는 점들이니 세 점이 한 직선 위에 있습니다. 정삼각형에서는 세 화살표가 서로 지워져 한 걸음도 나아가지 않고, 그래서 직선도 정해지지 않습니다.

:::figure{name="euler-line" alt="원에 내접하는 예각삼각형 ABC와 그 중선 셋, 점선으로 그린 높이선 셋. 외심 O, 무게중심 G, 수심 H가 굵은 직선 위에 차례로 놓여 있다."}
중선(실선)은 $G$에서, 높이선(점선)은 $H$에서 만납니다. 각을 바꾸면 $H$가 안쪽에서 꼭짓점으로, 다시 바깥으로 옮겨 가지만 $O$, $G$, $H$는 굵은 직선 위에 $1 : 2$의 비로 남습니다. $\alpha = \beta = 60^\circ$이면 세 점이 한 점에 모여 오일러 직선을 정하지 않습니다.
:::

## 증명

:::idea
$p = A - O$, $q = B - O$, $r = C - O$로 두면 $|p| = |q| = |r| = R$이고 $H - O = p + q + r$이다. $H - A = q + r$는 $B - C = q - r$과 수직이다.
:::

:::hint[(3)의 정삼각형]
$p + q + r = 0$이면 $|q + r|$는 얼마인가? $|q + r|^2 + |q - r|^2$도 셈하라.
:::

:::hint[(4)]
$H = A + B + C - 2O$이므로 $H$의 무게중심좌표는 $O$의 것에서 바로 나온다. $\cos\alpha = -\cos(\beta + \gamma)$를 쓰라.
:::

:::hint[(7)]
$A - G$, $B - G$, $C - G$의 합은 $0$이다. $P$ 자리에 $A$, $B$, $C$를 넣어 상수를 정하라.
:::

:::proof
아래에서 "꼴 (6)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "좌표 (2)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], "외접원 (3)" 등은 [[circumcircle-of-a-triangle|삼각형의 외접원]], "닮음사상 (1)" 등은 [[similarity-of-the-plane|평면의 닮음사상]]의 번호이다. $p = A - O$, $q = B - O$, $r = C - O$로 두면 $|p| = |q| = |r| = R$이고
$$
\begin{gathered}
H - O = p + q + r, \\
H - A = q + r
\end{gathered}
$$
이다.

**1의 증명.** $G$는 좌표 (7)에서 $u = v = w = 1$로 둔 점이고 무게중심좌표는 $\bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$이다. 셋 다 양수이므로 $G$는 안쪽에 있다. 좌표 (7)의 (i)에 의해 $G \ne A$이고 직선 $AG$는 직선 $BC$와 $\frac{B + C}{2} = M_A$에서 만난다. 따라서 직선 $AG$는 직선 $AM_A$이다. $B$와 $C$에서도 같고, (7)의 (ii)에 의해 세 직선 가운데 어느 두 직선도 $G$에서만 만난다. 또
$$
\begin{aligned}
G - A &= \frac{B + C - 2A}{3} \\
&= 2\Bigl(\frac{B + C}{2} - G\Bigr)
\end{aligned}
$$
이다. 따라서 $G = A + \frac{2}{3}(M_A - A)$이고 $G$는 $A$와 $M_A$ 사이에 있다.

**2의 증명.** $\operatorname{dot}(q + r, q - r) = |q|^2 - |r|^2 = 0$이므로 $\operatorname{dot}(H - A, B - C) = 0$이다. $H \ne A$이면 직선 $AH$는 $A$를 지나고 직선 $BC$에 수직이므로 $A$에서의 높이선이다. $H = A$이면 $H$는 물론 $A$에서의 높이선 위에 있다. $q$와 $r$ 대신 다른 두 벡터로 같은 셈을 하면 $H$는 $B$와 $C$에서의 높이선 위에도 있다. $A$와 $B$에서의 높이선은 방향이 $i(C - B)$와 $i(C - A)$이고, 꼴 (4)의 (i)에 의해 $\operatorname{crs}(i(C - B), i(C - A)) = \operatorname{crs}(C - B, C - A) \ne 0$이므로 정확히 한 점에서 만난다([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (4)의 (i)). 그 점이 $H$이다. 다른 두 쌍에서도 같다.

$q + r = 2\bigl(\frac{B + C}{2} - O\bigr) = 2(M_A - O)$이다. $O$는 $B$와 $C$의 수직이등분선 위에 있으므로 $M_A$는 $O$에서 직선 $BC$에 내린 수선의 발이고, 외접원 (3)에 의해 $|M_A - O| = R|\cos\alpha|$이다.

**3의 증명.** $G - O = \frac{1}{3}(p + q + r)$이므로 $H - O = 3(G - O)$이고, 양변에서 $G - O$를 빼면 $H - G = 2(G - O)$이다. 따라서 $O = G$, $G = H$, $O = H$는 모두 $p + q + r = 0$과 동치이다. $p + q + r \ne 0$이면 세 점은 서로 다르고 $G = O + \frac{1}{3}(H - O)$이므로 $G$는 $O$와 $H$ 사이에 있다.

$p + q + r = 0$이라 하자. $|q + r| = |-p| = R$이고 꼴 (6)에 의해 $|q + r|^2 + |q - r|^2 = 2|q|^2 + 2|r|^2 = 4R^2$이므로 $a^2 = |q - r|^2 = 3R^2$이다. 같은 방법으로 $b^2 = c^2 = 3R^2$이고, $ABC$는 정삼각형이다.

거꾸로 $ABC$가 정삼각형이라 하자. $|A - B| = |A - C|$이므로 $A$는 $B$와 $C$의 수직이등분선 위에 있다. $M_A$와 $O$도 이 직선 위에 있고 $A \ne M_A$이므로 $O$는 직선 $AM_A$ 위에 있다. 같은 까닭으로 $O$는 직선 $BM_B$ 위에도 있다. (1)에 의해 $O = G$이다.

**4의 증명.** $O$의 무게중심좌표의 첫째 수를 $x_0$이라 하면, $H = A + B + C - 2O$이고 $1 + 1 + 1 - 2 = 1$이므로 $H$의 무게중심좌표의 첫째 수 $x$는 $1 - 2x_0$이다. 외접원 (3)에 의해 $x_0 = \frac{\cos\alpha}{2\sin\beta\sin\gamma}$이다. $\alpha = \pi - (\beta + \gamma)$이므로([[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1))
$$
\begin{aligned}
\cos\alpha &= -\cos(\beta + \gamma) \\
&= \sin\beta\sin\gamma - \cos\beta\cos\gamma
\end{aligned}
$$
이고([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)), $x = 1 - 2x_0 = \frac{\cos\beta\cos\gamma}{\sin\beta\sin\gamma}$이다. 둘째 수 $y$와 셋째 수 $z$도 같은 방법으로 얻는다. 세 분모는 모두 양수이다.

(i) 세 각이 모두 예각이면 세 코사인이 양수이므로 $x$, $y$, $z$가 모두 양수이고 $H$는 안쪽에 있다. (ii) $H$가 세 직선 가운데 하나 위에 있는 것은 좌표 (2)에 의해 $xyz = 0$인 것, 곧 세 코사인 가운데 하나가 $0$인 것이고, 이것은 한 각이 직각이라는 말이다. $\alpha$가 직각이면 $y = z = 0$이고 $x = 1$이므로 $H = A$이다. (iii) $\alpha$가 둔각이면 $\beta$와 $\gamma$는 예각이므로([[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (3)) $x > 0$, $y < 0$, $z < 0$이다. 좌표 (2)로 옮기면 진술의 말이다. (ii)와 (iii)에 의해 예각이 아닌 각이 있으면 $H$는 안쪽에 있지 않으므로 (i)의 역도 성립한다.

**5의 증명.** $M_A$는 $O$에서 직선 $BC$에 내린 수선의 발이므로 직선 $BC$에 대한 $O$의 대칭점은 $2M_A - O = B + C - O$이다([[reflection-in-a-line|직선에 대한 반사]]의 (3)의 (i)). $H$의 대칭점을 $H'$이라 하자. 반사는 거리를 보존하고 두 번 하면 처음으로 돌아오므로
$$
\begin{aligned}
|H' - O| &= |H - (B + C - O)| \\
&= |A - O| = R
\end{aligned}
$$
이다. $H'$은 $H$에서 직선 $BC$에 수직으로 움직인 점이거나 $H$ 자신이고, $H$를 지나고 직선 $BC$에 수직인 직선은 $A$에서의 높이선이므로 $H'$은 그 위에 있다. 또 $2M_A - H = B + C - H = 2O - A$이고 $|(2O - A) - O| = |O - A| = R$이다.

**6의 증명.** (4)의 (ii)에 의해 $H$는 직선 $BC$ 위에 있지 않으므로 $HBC$는 삼각형이다. $O' = B + C - O$로 두면
$$
\begin{gathered}
|B - O'| = |O - C| = R, \\
|C - O'| = |O - B| = R, \\
|H - O'| = |A - O| = R
\end{gathered}
$$
이므로 $O'$은 삼각형 $HBC$의 외심이고 외접원의 반지름은 $R$이다(외접원 (1)). 수심은
$$
\begin{aligned}
&H + B + C - 2O' \\
&\quad = H - (B + C) + 2O = A
\end{aligned}
$$
이다. 다른 두 삼각형에서도 같다.

**7의 증명.** $x_1 = A - G$, $x_2 = B - G$, $x_3 = C - G$로 두면 $x_1 + x_2 + x_3 = 0$이다. $k = |x_1|^2 + |x_2|^2 + |x_3|^2$이라 하자. 꼴 (6)과 (2)에 의해
$$
\begin{aligned}
&|P - A|^2 + |P - B|^2 \\
&\qquad + |P - C|^2 \\
&\quad = 3|P - G|^2 + k \\
&\qquad - 2\operatorname{dot}(P - G, x_1 + x_2 + x_3) \\
&\quad = 3|P - G|^2 + k
\end{aligned}
$$
이다. $P$에 $A$, $B$, $C$를 차례로 넣어 더하면 왼쪽은 $2(a^2 + b^2 + c^2)$이고 오른쪽은 $3k + 3k$이므로 $k = \frac{1}{3}(a^2 + b^2 + c^2)$이다. $|P - G|^2 \ge 0$이고 $P = G$일 때만 $0$이므로 가장 작은 값에 관한 말이 나온다. $P = O$를 넣고 $3$을 곱하면 $9R^2 = 9|O - G|^2 + (a^2 + b^2 + c^2)$이고, (3)에 의해 $9|O - G|^2 = |O - H|^2$이다. 왼쪽 $|O - H|^2$은 $0$ 이상이고 $O = H$일 때만 $0$이므로 부등식과 등호 조건은 (3)에서 나온다.

**8의 증명.** 닮음사상 (3)의 (iii)과 (vi)에 의해 $f(A)f(B)f(C)$는 삼각형이고, $f$는 외접원을 중심이 $f(O)$인 원으로 옮기며 이 원은 $f(A)$, $f(B)$, $f(C)$를 지난다. 따라서 $f(O)$는 옮긴 삼각형의 외심이다. $f(Z) = uZ + v$이면 $1 + 1 + 1 - 2 = 1$이므로
$$
\begin{aligned}
&f(A) + f(B) + f(C) - 2f(O) \\
&\quad = u(A + B + C - 2O) + v \\
&\quad = f(H)
\end{aligned}
$$
이고, $\frac{1}{3}(f(A) + f(B) + f(C)) = f(G)$이다. $f(Z) = u\overline{Z} + v$일 때도 켤레가 합과 실수배를 지키므로 같다. 외접원 (5)의 $f$에서는 $f(O) = 0$이다.
:::

## 예시와 반례

:::example[점 0, 14, 5 + 12i 의 삼각형의 세 점]
$A = 0$, $B = 14$, $C = 5 + 12i$의 외심은 $O = 7 + \frac{33}{8}i$입니다. 세 꼭짓점의 합은 $19 + 12i$이므로
$$
\begin{aligned}
G &= \tfrac{19}{3} + 4i, \\
H &= 19 + 12i - 2O \\
&= 5 + \tfrac{15}{4}i
\end{aligned}
$$
입니다. $C$에서의 높이선은 세로선 $\operatorname{Re} Z = 5$이고 $H$가 그 위에 있습니다. $A$에서의 높이선도 확인해 봅시다. $C - B = -9 + 12i$이고 $5 \cdot (-9) + \frac{15}{4} \cdot 12 = 0$입니다. $H - O = -2 - \frac{3}{8}i$는 $G - O = -\frac{2}{3} - \frac{1}{8}i$의 세 배입니다.

이 삼각형은 예각삼각형이고 $H$는 안쪽에 있습니다. $AB$에 대한 $H$의 대칭점 $5 - \frac{15}{4}i$와 $O$의 거리의 제곱은 $4 + \bigl(\frac{63}{8}\bigr)^2 = \bigl(\frac{65}{8}\bigr)^2 = R^2$입니다.
:::

:::example[직각삼각형]
$A = 0$, $B = 4$, $C = 3i$이면 $O$는 빗변의 중점 $2 + \frac{3}{2}i$이고 $H = 4 + 3i - 2O = 0 = A$입니다. $G = \frac{4}{3} + i$입니다. 오일러 직선은 $A$와 빗변의 중점을 지나는 직선, 곧 $A$에서의 중선을 품는 직선입니다.
:::

:::example[둔각이 있는 삼각형]
$A = 4 + 2i$, $B = 0$, $C = 8$이면 $O = 4 - 3i$이고 $H = 12 + 2i - 8 + 6i = 4 + 8i$입니다. $G = 4 + \frac{2}{3}i$입니다. 수심은 $A$보다 더 위쪽, 삼각형의 바깥에 있고 외심은 직선 $BC$ 아래쪽에 있습니다. $|H - A| = 6 = 2 \cdot 5 \cdot \frac{3}{5}$입니다. 이제 $H$, $B$, $C$를 꼭짓점으로 보면 세 각이 모두 예각인 삼각형이고 그 수심은 안쪽에 있는 $A$입니다.
:::

:::counterexample[오일러 직선을 정할 수 없는 삼각형]
$A = 0$, $B = 2$, $C = 1 + \sqrt{3}\,i$는 한 변의 길이가 $2$인 정삼각형입니다. $G = 1 + \frac{\sqrt{3}}{3}i$이고, 이 점에서 세 꼭짓점까지의 거리의 제곱은 모두 $\frac{4}{3}$이므로 $O = G$입니다. $H = 3G - 2O = G$이므로 세 점이 한 점에 모입니다. 한 점을 지나는 직선은 많으므로 "세 점을 지나는 직선"이라는 말이 직선 하나를 가리키지 못합니다.
:::

## 확인 질문

:::check[$O = 0$이고 $H = A$인 삼각형은 어떤 삼각형인가?]
$H = A + B + C$이므로 $B + C = 0$입니다. $BC$의 중점이 외심이므로 $BC$는 외접원의 지름이고, $A$에서의 각이 직각인 직각삼각형입니다.
:::

:::check[이등변삼각형이면 오일러 직선은 밑변의 수직이등분선인가?]
정삼각형이 아니면 그렇습니다. $|A - B| = |A - C|$이면 $A$와 $M_A$가 $B$와 $C$의 수직이등분선 위에 있으므로 $G$도 그 위에 있고, $O$도 그 위에 있습니다. 정삼각형이 아니면 $O \ne G$이므로 두 점을 지나는 직선은 이 수직이등분선 하나입니다.
:::
