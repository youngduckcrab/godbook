---
title: 삼각형의 합동
title_en: Congruence of Triangles
aliases: [삼각형의 합동 조건, 세 변의 길이가 같은 두 삼각형, 두 변과 끼인각, 한 변과 양 끝 각, SSS, SAS, ASA, SAA, congruent triangles, side-side-side, side-angle-side, angle-side-angle]
kind: theorem
field: geometry
msc: ["51M04", "51M05"]
level: undergrad
summary: "순서 있는 세 점이 다른 순서 있는 세 점과 합동이라는 것은 꼭짓점을 차례로 옮기는 평면의 등거리사상이 있다는 뜻이다. 세 변의 길이가 같으면 합동이고(SSS), 두 변과 끼인각(SAS), 한 변과 그 양 끝 각(ASA), 한 변과 두 각(SAA), 직각삼각형의 빗변과 다른 한 변으로도 합동이 정해진다."
requires: [real-number-arithmetic, order-properties-of-reals, equivalence-relation, function-composition, inverse-function, complex-field, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, angle-sum-of-a-triangle, isometries-of-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "1 Preliminaries, J Congruent triangles, p.16–17; 2 Axioms, A The axioms, Axiom IV, p.19; 4 Congruent triangles, B Angle-side-angle, 4.1 ASA condition, p.31–32; D Side-side-side, 4.4 SSS condition, 4.6 Advanced exercise, p.33; E On side-side-angle and side-angle-angle, p.34"
    checked: original
    note: "출처는 합동을 꼭짓점을 차례로 옮기는 motion 이 있는 것으로 정의하고, motion 의 역과 합성이 motion 이라는 것에서 합동이 동치관계임을 얻는다. (1)의 끝 문장이다. 삼각형 ABC 와 ACB 를 다른 삼각형으로 보는 것도 이 항목과 같다. SAS 는 공리(Axiom IV)로 둔다. ASA 는 SAS 와 반직선의 유일성으로, SSS 는 이등변삼각형의 밑각으로 증명한다. 이 항목은 SSS 를 좌표 계산으로 먼저 증명하고 SAS 를 거기에서 얻는다. 출처는 SSS 가 'valid for degenerate triangles as well' 라고 적고, ASA 가 한 직선 위의 세 점에서 성립하지 않는 예로 세 변이 1, 4, 5 인 것과 2, 3, 5 인 것을 든다. SSA 가 합동 조건이 아니라는 것은 그림과 함께 증명 없이 적는다. SAA 는 ASA 와 각의 합으로 얻을 수 있다고 적는다. 확인 질문 '두 변의 길이와, 그 두 변이 만나는 꼭짓점에서 그은 중선의 길이가 같으면 합동인가?'는 4.6 과 같은 문제이다."
  - ref: mathlib4-euclidean-geometry
    loc: "side_side_side, side_angle_side, angle_side_angle, angle_angle_side, Mathlib/Geometry/Euclidean/Congruence.lean:48–103"
    checked: original
    note: "세 점의 합동을 대응하는 거리가 모두 같은 것으로 다루고, SAS 를 코사인 법칙과 SSS 로 증명한다. (3)의 증명과 같은 길이다. ASA 와 SAA 에서는 두 세 점 가운데 하나만 한 직선 위에 있지 않다고 가정한다."
  - ref: planetmath-geometry
    loc: "geometric congruence, 51M99-GeometricCongruence.tex:51–64; SSA, 51M99-SSA.tex:41–51"
    checked: original
    note: "앞의 항목은 평행이동, 회전, 반사를 이어서 한 것으로 서로 옮겨지는 것을 합동이라 하고, 삼각형의 합동 조건 SSS, SAS, ASA, AAS 를 증명 없이 적는다. (2)–(5)에 해당한다. 뒤의 항목은 두 변과 끼이지 않은 각이 같은데 합동이 아닌 경우를 직각삼각형의 빗변이 아닌 변을 품는 직선 위에 직각 꼭짓점에서 같은 거리의 두 점을 잡아 만든다. 반례 '끼이지 않은 각과 두 변'에서도 두 점 2 와 4 는 수선의 발 3 에서 같은 거리에 있다. 같은 각이 직각이거나 둔각이면 합동이라고 증명 없이 적으며, 직각인 경우가 (6)이다."
  - ref: planetmath-geometry
    loc: "lengths of triangle medians, 51M04-LengthsOfTriangleMedians.tex:49–52; AAA, 51M10-AAA.tex:31–37; comparison of common geometries, 51M10-ComparisonOfCommonGeometries.tex:119–137"
    checked: original
    note: "첫 항목은 중선의 길이를 세 변의 길이로 적은 식이다. 확인 질문 '두 변의 길이와, 그 두 변이 만나는 꼭짓점에서 그은 중선의 길이가 같으면 합동인가?'의 답에 나오는 4m² 의 식에서 dot(x, y)를 없앤 것과 같다. 뒤의 두 항목은 세 각이 같으면 합동이라는 말이 쌍곡기하와 구면기하에서는 성립하고 유클리드 평면에서는 성립하지 않는다고 적는다. 반례 '세 각만 같은 두 삼각형'의 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 거리, "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]], 평면의 등거리사상은 [[isometries-of-the-plane|평면의 등거리사상]]의 것이다.

**합동.** $(A, B, C)$와 $(A', B', C')$이 순서 있는 세 점이라 하자. 같은 점이 있어도 된다.
$$
\begin{gathered}
f(A) = A', \\
f(B) = B', \\
f(C) = C'
\end{gathered}
$$
인 평면의 등거리사상 $f$가 있으면 $(A, B, C)$와 $(A', B', C')$이 **합동**(congruent)이라고 한다. 두 세 점이 삼각형이면 삼각형 $ABC$와 삼각형 $A'B'C'$이 합동이라고 한다. 꼭짓점을 적은 차례가 대응을 정한다.

$$
\begin{gathered}
a = |B - C|, \quad b = |C - A|, \\
c = |A - B|
\end{gathered}
$$
로 쓴다. 이 세 수가 **변의 길이**이다. $A$, $B$, $C$가 서로 다르면 [[angle-sum-of-a-triangle|삼각형의 각의 합]]에서처럼 $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$로 쓴다. $A'$, $B'$, $C'$에서 같은 식으로 정한 수를 $a'$, $b'$, $c'$, $\alpha'$, $\beta'$, $\gamma'$이라 한다.

다음이 성립한다.

1. (합동이면) $(A, B, C)$와 $(A', B', C')$이 합동이면 $a = a'$, $b = b'$, $c = c'$이고 $|\operatorname{sa}(A, B, C)| = |\operatorname{sa}(A', B', C')|$이다. $A$, $B$, $C$가 서로 다르면 $A'$, $B'$, $C'$도 서로 다르고 $\alpha = \alpha'$, $\beta = \beta'$, $\gamma = \gamma'$이다. $ABC$가 삼각형이면 $A'B'C'$도 삼각형이고, 꼭짓점을 차례로 옮기는 등거리사상은 하나뿐이다. 합동은 순서 있는 세 점 전체의 집합 위의 [[equivalence-relation|동치관계]]이다.
2. (**세 변, SSS**) $a = a'$, $b = b'$, $c = c'$이면 $(A, B, C)$와 $(A', B', C')$은 합동이다. 세 점이 한 직선 위에 있거나 겹쳐도 성립한다.
3. (**두 변과 끼인각, SAS**) $A$가 $B$, $C$와 다르고 $A'$이 $B'$, $C'$과 다르다고 하자. $b = b'$, $c = c'$이고 $\angle_A(B, C) = \angle_{A'}(B', C')$이면 $(A, B, C)$와 $(A', B', C')$은 합동이다.

   아래의 (4)–(6)에서는 $ABC$와 $A'B'C'$이 삼각형이다.
4. (**한 변과 양 끝 각, ASA**) $c = c'$, $\alpha = \alpha'$, $\beta = \beta'$이면 두 삼각형은 합동이다.
5. (**한 변과 두 각, SAA**) $a = a'$, $\alpha = \alpha'$, $\beta = \beta'$이면 두 삼각형은 합동이다.
6. (**직각과 빗변과 한 변**) $\gamma$와 $\gamma'$이 직각이고 $c = c'$, $a = a'$이면 두 삼각형은 합동이다.
:::

:::english
Points of the plane, distances and "collinear" are as in "Segments and Rays in the Plane", triangles as in "Barycentric Coordinates with Respect to a Triangle", $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", angles $\angle$ as in "Angles in the Plane", and isometries as in "Isometries of the Plane".

**Congruence.** Let $(A, B, C)$ and $(A', B', C')$ be ordered triples of points; repeated points are allowed. If there is an isometry $f$ of the plane with
$$
\begin{gathered}
f(A) = A', \\
f(B) = B', \\
f(C) = C',
\end{gathered}
$$
then $(A, B, C)$ and $(A', B', C')$ are called **congruent**. If both triples are triangles, we say that the triangles $ABC$ and $A'B'C'$ are congruent. The order in which the vertices are written determines the correspondence.

We write
$$
\begin{gathered}
a = |B - C|, \quad b = |C - A|, \\
c = |A - B|
\end{gathered}
$$
for the **side lengths**. If $A$, $B$, $C$ are distinct, we write $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$ as in "The Angle Sum of a Triangle". The numbers defined in the same way from $A'$, $B'$, $C'$ are $a'$, $b'$, $c'$, $\alpha'$, $\beta'$, $\gamma'$.

The following hold.

1. (Consequences of congruence) If $(A, B, C)$ and $(A', B', C')$ are congruent, then $a = a'$, $b = b'$, $c = c'$ and $|\operatorname{sa}(A, B, C)| = |\operatorname{sa}(A', B', C')|$. If $A$, $B$, $C$ are distinct, so are $A'$, $B'$, $C'$, and $\alpha = \alpha'$, $\beta = \beta'$, $\gamma = \gamma'$. If $ABC$ is a triangle, so is $A'B'C'$, and there is only one isometry carrying the vertices in order. Congruence is an equivalence relation on the set of all ordered triples of points.
2. (**Side-side-side, SSS**) If $a = a'$, $b = b'$, $c = c'$, then $(A, B, C)$ and $(A', B', C')$ are congruent. This holds even if the points are collinear or coincide.
3. (**Side-angle-side, SAS**) Let $A$ be different from $B$ and $C$, and $A'$ from $B'$ and $C'$. If $b = b'$, $c = c'$ and $\angle_A(B, C) = \angle_{A'}(B', C')$, then $(A, B, C)$ and $(A', B', C')$ are congruent.

   In (4)–(6) below, $ABC$ and $A'B'C'$ are triangles.
4. (**Angle-side-angle, ASA**) If $c = c'$, $\alpha = \alpha'$, $\beta = \beta'$, the two triangles are congruent.
5. (**Side-angle-angle, SAA**) If $a = a'$, $\alpha = \alpha'$, $\beta = \beta'$, the two triangles are congruent.
6. (**Right angle, hypotenuse and side**) If $\gamma$ and $\gamma'$ are right angles and $c = c'$, $a = a'$, the two triangles are congruent.
:::

## 직관

종이에서 삼각형을 오려 내어 다른 삼각형 위에 포갤 수 있으면 둘은 합동입니다. 필요하면 종이를 뒤집어도 됩니다. 등거리사상이 바로 그 옮기기입니다.

합동 조건은 "삼각형을 다시 그리게 하려면 무엇을 알려 주면 되는가"라는 물음의 답으로 읽을 수 있습니다. 막대 세 개의 길이를 알려 주면 충분합니다. 막대 네 개로 만든 사각형은 찌그러뜨릴 수 있지만, 막대 세 개로 만든 삼각형은 흔들리지 않습니다. 이것이 SSS입니다. 두 막대와 그 사이의 벌어진 각을 알려 주어도 되고(SAS), 막대 하나와 양 끝에서 눈길을 줄 방향 둘을 알려 주어도 됩니다(ASA). ASA에서는 두 눈길이 만나는 자리가 셋째 꼭짓점입니다.

증명의 생각은 모두 같습니다. 먼저 한 변을 포갭니다. 그렇게 포개는 방법은 종이를 뒤집지 않는 것과 뒤집는 것, 꼭 두 가지입니다. 둘 가운데 셋째 꼭짓점이 올바른 쪽에 오는 것을 고르면, 남은 자료가 그 점의 자리를 하나로 정합니다.

## 증명

:::idea
SSS를 먼저 증명한다. $|C - A|$, $|C - B|$, $|A - B|$를 알면 $\operatorname{dot}(B - A, C - A)$를 알고, $\operatorname{crs}(B - A, C - A)$는 부호만 빼고 안다. 그 부호는 두 점을 옮기는 두 등거리사상 가운데 하나를 고르는 것으로 맞춘다. 나머지 조건은 SSS로 돌리거나, 각을 주어진 쪽에 옮기는 방법이 하나라는 것을 쓴다.
:::

:::hint[(2)]
$p = B' - A'$이라 하자. 두 벡터 $q$, $q_1$이 $|q| = |q_1|$이고 $\operatorname{dot}(p, q) = \operatorname{dot}(p, q_1)$이면 $\operatorname{crs}$끼리는 어떤 관계인가?
:::

:::hint[(3)]
$|B - C|^2$을 $b$, $c$와 내적 꼴로 적어 보라.
:::

:::hint[(4)]
$A$, $B$를 $A'$, $B'$으로 옮기고 $C$를 직선 $A'B'$의 $C'$과 같은 쪽으로 옮기는 등거리사상을 잡아라. $C$가 간 곳은 어느 두 반직선 위에 있는가?
:::

:::proof
아래에서 "꼴 (5)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "등거리 (4)" 등은 [[isometries-of-the-plane|평면의 등거리사상]], "각 (8)" 등은 [[angle-in-the-plane|평면의 각]]의 번호이다. 실수를 복소수 자리에 쓰면 허수부가 $0$인 복소수로 읽는다.

**1의 증명.** 길이는 등거리사상의 정의이고, $\operatorname{sa}$와 각은 등거리 (3)의 (iv)와 (vii)이다. 거리가 $0$인지가 그대로이므로 서로 다른 점은 서로 다른 점으로 간다. 삼각형이 삼각형으로 가는 것은 등거리 (3)의 (vi), $f$가 하나뿐인 것은 등거리 (5)이다. 항등함수는 등거리사상이고, 등거리 (2)에 의해 역함수와 합성도 등거리사상이므로 합동은 동치관계이다.

**2의 증명.** *$A \ne B$인 경우.* $c' = c > 0$이다. 등거리 (4)에 의해 $A$를 $A'$으로, $B$를 $B'$으로 옮기는 등거리사상 $f$, $g$가 있고, $f$는 도는 방향을 지키며 $g$는 뒤집는다. $p = B' - A'$, $q = C' - A'$, $q_1 = f(C) - A'$, $q_2 = g(C) - A'$이라 하자. $|q_1| = |q_2| = b = |q|$이고 $|q_1 - p| = |q_2 - p| = a = |q - p|$이다. 꼴 (6)에 의해
$$
\begin{aligned}
\operatorname{dot}(p, q) &= \tfrac{1}{2}\bigl(c^2 + b^2 - a^2\bigr) \\
&= \operatorname{dot}(p, q_1) \\
&= \operatorname{dot}(p, q_2)
\end{aligned}
$$
이다. 꼴 (3)에 의해 $\operatorname{crs}(p, q)$, $\operatorname{crs}(p, q_1)$, $\operatorname{crs}(p, q_2)$의 제곱은 모두 같다. 또 등거리 (3)의 (iv)에 의해 $\operatorname{crs}(p, q_1) = -\operatorname{crs}(p, q_2)$이다. 따라서 $\operatorname{crs}(p, q)$는 두 수 가운데 적어도 하나와 같다. 그것이 $\operatorname{crs}(p, q_j)$이면 꼴 (5)의 첫 식에 의해 $q = q_j$이고, $f$와 $g$ 가운데 해당하는 것이 $C$를 $C'$으로 옮긴다.

*$A = B$인 경우.* $c' = c = 0$이므로 $A' = B'$이다. $C \ne A$이면 $|C' - A'| = b' = b = |C - A|$이므로 등거리 (4)에 의해 $A$를 $A'$으로, $C$를 $C'$으로 옮기는 등거리사상이 있고, 그것은 $B$를 $B'$으로 옮긴다. $C = A$이면 $C' = A'$이고, $Z$에서의 값이 $Z + A' - A$인 함수가 세 점을 옮긴다.

**3의 증명.** 꼴 (6)과 각 (2)에 의해
$$
\begin{aligned}
a^2 &= |(B - A) - (C - A)|^2 \\
&= c^2 + b^2 \\
&\qquad - 2bc\cos\angle_A(B, C)
\end{aligned}
$$
이다. $a'$에 대해서도 같은 식이 성립하므로 $a^2 = a'^2$이고 $a = a'$이다. (2)를 쓴다.

**4의 증명.** 등거리 (4)의 두 등거리사상 $f$, $g$를 $A$, $B$, $A'$, $B'$에 대하여 잡는다. 등거리 (3)의 (iv)에 의해 $\operatorname{sa}(A', B', f(C))$와 $\operatorname{sa}(A', B', g(C))$는 부호가 반대이고 $0$이 아니다. 따라서 $f(C)$와 $g(C)$는 직선 $A'B'$의 서로 다른 쪽에 있다([[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 "직선의 두 쪽"). 둘 가운데 $C'$과 같은 쪽에 있는 것을 $D$라 하자. 등거리 (3)의 (vii)에 의해
$$
\begin{aligned}
\angle_{A'}(B', D) &= \alpha = \angle_{A'}(B', C'), \\
\angle_{B'}(A', D) &= \beta = \angle_{B'}(A', C')
\end{aligned}
$$
이고, 이 두 각은 $0$보다 크고 $\pi$보다 작다. 각 (8)을 $A'$과 $B'$에서 쓰면 $D$는 반직선 $A'C'$ 위에 있고 반직선 $B'C'$ 위에도 있다. $A'B'C'$이 삼각형이므로 직선 $A'C'$과 직선 $B'C'$은 서로 다르고 $C'$에서만 만난다([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (4)). 따라서 $D = C'$이고, $D$를 만든 등거리사상이 세 꼭짓점을 차례로 옮긴다.

**5의 증명.** 각의 합은 $\pi$이므로([[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1)) $\gamma = \pi - \alpha - \beta = \gamma'$이다. 변 $BC$와 그 양 끝의 각 $\beta$, $\gamma$에 (4)를 쓰면, $B$, $C$, $A$를 $B'$, $C'$, $A'$으로 옮기는 등거리사상이 있다.

**6의 증명.** $\gamma$가 직각이므로 각 (5)에 의해 $\operatorname{dot}(A - C, B - C) = 0$이고, 꼴 (6)에 의해 $c^2 = |(A - C) - (B - C)|^2 = b^2 + a^2$이다. 같은 식이 $A'B'C'$에서도 성립하므로 $b^2 = c^2 - a^2 = b'^2$, 곧 $b = b'$이다. (2)를 쓴다.
:::

## 예시와 반례

:::example[뒤집어서 포개지는 두 삼각형]
$A = 0$, $B = 14$, $C = 5 + 12i$와 $A' = 0$, $B' = 14i$, $C' = 12 + 5i$를 봅시다. 두 삼각형 모두 $a$, $b$, $c$가 $15$, $13$, $14$이므로 (2)에 의해 합동입니다. 실제로 $Z$에서의 값이 $i\overline{Z}$인 함수가 $14$를 $14i$로, $5 + 12i$를 $i(5 - 12i) = 12 + 5i$로 옮깁니다. 이 함수는 도는 방향을 뒤집습니다. $\operatorname{sa}$의 값은 $84$와 $-84$이므로, 도는 방향을 지키면서 꼭짓점을 차례로 옮기는 등거리사상은 없습니다.
:::

:::counterexample[꼭짓점의 차례를 바꾸면 합동이 아닐 수 있다]
$A = 0$, $B = 14$, $C = 5 + 12i$일 때 $(A, B, C)$와 $(B, A, C)$는 합동이 아닙니다. 앞의 $b$는 $13$인데 뒤의 $b$는 $|C - B| = 15$이기 때문입니다. 종이로는 같은 삼각형이지만 합동은 대응까지 정해 놓은 말입니다.
:::

:::counterexample[끼이지 않은 각과 두 변]
$A = 0$, $C = 3 + 4i$로 두고 $B$를 $2$와 $4$로 두 번 잡습니다. 두 삼각형에서 $b = 5$이고 $a = \sqrt{17}$이며, $2$와 $4$가 같은 반직선 위에 있으므로 $\alpha$도 같습니다. 그런데 $c$는 $2$와 $4$로 다르므로 합동이 아닙니다. 각이 두 변 사이에 끼어 있지 않으면 (3)을 쓸 수 없습니다.
:::

:::counterexample[세 각만 같은 두 삼각형]
$0$, $14$, $5 + 12i$와 $0$, $28$, $10 + 24i$는 세 각이 차례로 같습니다. 한 삼각형의 꼭짓점에서 뻗은 벡터가 다른 삼각형의 것의 $2$배이기 때문입니다. 그러나 변의 길이가 다르므로 합동이 아닙니다.
:::

:::counterexample[한 직선 위의 세 점과 ASA]
$A = 0$, $B = 5$로 두고 $C$를 $1$과 $2$로 두 번 잡으면 두 경우 모두 $c = 5$, $\alpha = \beta = 0$입니다. $b$는 $1$과 $2$로 다르므로 합동이 아닙니다. (4)에서 세 점이 삼각형이라는 가정을 뺄 수 없습니다.
:::

## 확인 질문

:::check[두 변의 길이 $b$, $c$와 넓이 $|\operatorname{sa}(A, B, C)|$가 같은 두 삼각형은 합동인가?]
아닙니다. $A = 0$, $B = 14$로 두고 $C$를 $5 + 12i$와 $-5 + 12i$로 잡으면 $b = 13$, $c = 14$이고 넓이는 모두 $84$입니다. 그러나 $a^2$은 $225$와 $19^2 + 12^2 = 505$로 다릅니다. 넓이는 $\operatorname{crs}$의 크기만 정하고 $\operatorname{dot}$의 부호는 정하지 못합니다.
:::

:::check[두 변의 길이와, 그 두 변이 만나는 꼭짓점에서 그은 중선의 길이가 같으면 합동인가?]
합동입니다. $C$에서 그은 중선이라 하고 $x = A - C$, $y = B - C$로 두면 중선의 길이 $m$은 $4m^2 = |x + y|^2 = b^2 + a^2 + 2\operatorname{dot}(x, y)$를 만족합니다. $a$, $b$, $m$이 같으면 $\operatorname{dot}(x, y)$가 같고, $c^2 = b^2 + a^2 - 2\operatorname{dot}(x, y)$도 같습니다. (2)를 쓰면 됩니다.
:::
