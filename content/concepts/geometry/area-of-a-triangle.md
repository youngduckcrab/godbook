---
title: 삼각형의 넓이
title_en: The Area of a Triangle
aliases: [삼각형의 넓이, 볼록 사각형의 넓이, 밑변과 높이, 평행사변형의 넓이, 사다리꼴의 넓이, 넓이의 비, area of a triangle, area of a convex quadrilateral, base and height, area of a parallelogram, area of a trapezoid]
kind: definition
field: geometry
msc: ["51M04", "51M25"]
level: undergrad
summary: "삼각형 ABC 의 넓이를 부호 있는 넓이의 크기 |sa(A, B, C)| 로 정한다. 이것은 밑변과 높이의 곱의 절반이고, 닮음비가 k 이면 k² 배가 된다. 한 점으로 나눈 세 넓이의 합이 전체와 같은 것은 정확히 그 점이 삼각형의 안쪽이나 변 위에 있을 때이다. 볼록 사각형의 넓이는 어느 대각선으로 나누어 더해도 같다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, complex-field, modulus-of-complex-number, plane-dot-and-cross, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, parallel-lines-and-transversals, convex-quadrilateral, triangle-congruence, similar-triangles, parallel-lines-and-ratios]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "20 Area, C The definition of area, p.167–168; F Parallelograms, 20.12 Proposition, p.171–172; G Triangles, 20.14 Theorem, p.172–173"
    checked: original
    note: "출처는 다각형 집합마다 수를 주는 함수를 정규화, 합동에서의 불변성, 단조성, 가법성으로 정하고, 그런 함수가 있다는 것은 증명 없이 쓴다. 삼각형의 넓이가 밑변과 높이의 곱의 절반이라는 20.14 는 그 성질들에서 평행사변형을 거쳐 증명한다. 이 항목은 삼각형의 넓이를 세 점의 식으로 바로 정하므로 (1)이 점과 직선의 거리의 식에서 나온다. 볼록 사각형에서는 두 대각선으로 나눈 합이 같다는 (6)이 가법성을 대신한다."
  - ref: petrunin-euclidean-plane
    loc: "20 Area, G Triangles, 20.15, 20.17 Exercise, p.173; H The area method, 20.21 Exercise, 20.22 Claim, p.174–175, 20.25 Exercise, p.175; Hints, p.195"
    checked: original
    note: "20.15 는 밑변과 높이의 곱이 세 변에서 같다는 연습문제로 (1)의 첫 식과 같다. 20.17 은 두 대각선이 M 에서 만나는 사각형에서 마주 보는 두 조각의 넓이의 곱이 같다는 연습문제이고, (5)의 (i)을 두 번 쓰면 나온다. 20.22 는 높이가 같은 두 삼각형의 넓이의 비가 밑변의 비라는 주장이고 (5)의 (i)이 그 가운데 꼭짓점이 같고 밑변이 한 직선 위에 있는 경우이다. 20.21 은 확인 질문 '정삼각형 안쪽의 점에서 세 변을 품는 직선까지의 거리의 합은 점에 따라 달라지는가?'와 같은 문제이다. 20.25 는 세 체비안이 만나는 점에서 넓이의 비가 변을 나누는 비와 같음을 보이는 연습문제이고, (5)의 (iii)은 그 비를 분수 없이 적은 식이다."
  - ref: planetmath-geometry
    loc: "base and height of triangle, 51M25-BaseAndHeightOfTriangle.tex:77–84; area, 51M25-Area.tex:52, 68; triangle, 51-00-Triangle.tex:85–105; trapezoid, 51-00-Trapezoid.tex:75–77; rhombus, 51-00-Rhombus.tex:45–49; kite, 51-00-Kite.tex:39–41"
    checked: original
    note: "밑변과 높이의 식, 두 변과 끼인각의 식, 좌표의 행렬식으로 쓴 식, 평행사변형과 사다리꼴의 넓이의 식을 적는다. 첫 항목은 평행사변형을 대각선으로 나눈 두 삼각형이 합동이라는 것으로 밑변과 높이의 식을 설명한다. 마지막 두 항목은 마름모와 연꼴의 넓이가 두 대각선의 길이의 곱의 절반이라고 적고, 이것은 (6)의 셋째 수에서 두 대각선이 이루는 각이 직각인 경우이다."
  - ref: planetmath-geometry
    loc: "area of a polygonal region, 51M25-AreaOfAPolygonalRegion.tex:64–72, 131–147; similarity in geometry, 51F99-SimilarityInGeometry.tex:87"
    checked: original
    note: "앞의 항목은 다각형 영역의 넓이가 만족할 다섯 성질을 적은 뒤, 삼각형의 넓이를 밑변과 높이의 곱의 절반으로 정하고 다각형 영역은 삼각형으로 나누어 더하는 길을 설명하며, 어느 변을 밑변으로 잡아도 같다는 것과 나누는 방법에 달리지 않는다는 것을 보여야 한다고 적는다. 닮은 삼각형의 넓이의 비가 닮음비의 제곱이라는 정리도 증명 없이 적는다. 뒤의 항목도 같은 비를 적는다. (2)가 이것이다."
  - ref: planetmath-geometry
    loc: "intercept theorem, 51-01-InterceptTheorem.tex:65–67; proof of bisectors theorem, 51A05-ProofOfBisectorsTheorem.tex:30"
    checked: original
    note: "높이가 같은 삼각형의 넓이의 비가 밑변의 비라는 사실을 증명 없이 쓴다. 앞의 항목은 한 변과 평행한 직선이 다른 두 변을 같은 비로 나눈다는 정리를, 뒤의 항목은 각의 이등분선 정리를 이 사실로 증명한다. (5)의 (i)이 이 사실의 한 경우이다."
  - ref: mathlib4-euclidean-geometry
    loc: "Affine.Triangle.volume_eq_height_mul, volume_eq_mul_sin, Mathlib/Geometry/Euclidean/Volume/Triangle.lean:37–48"
    checked: original
    note: "삼각형의 넓이가 밑변과 높이의 곱의 절반이라는 정리와, 두 변과 끼인각의 사인으로 쓴 정리이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 부호 있는 넓이 $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 삼각형과 그 변, 안쪽, 무게중심좌표는 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 점과 직선의 거리는 [[perpendicular-lines-and-feet|수직과 수선의 발]], 볼록 사각형과 평행사변형은 [[convex-quadrilateral|볼록 사각형과 평행사변형]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]], 사다리꼴은 [[parallel-lines-and-ratios|평행선과 선분의 비]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]]의 것이다.

**삼각형의 넓이.** 삼각형 $ABC$의 **넓이**(area)는 양수
$$
S = |\operatorname{sa}(A, B, C)|
$$
이다. 꼭짓점의 순서를 바꾸면 $\operatorname{sa}$는 부호만 바뀔 수 있으므로 넓이는 그대로이다.

**볼록 사각형의 넓이.** 볼록 사각형 $ABCD$의 **넓이**는 대각선 $AC$로 나눈 두 삼각형 $ABC$, $CDA$의 넓이의 합
$$
|\operatorname{sa}(A, B, C)| + |\operatorname{sa}(C, D, A)|
$$
이다.

아래에서 $ABC$는 삼각형, $S$는 그 넓이이고 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$이다. 다음이 성립한다.

1. (**밑변과 높이**) $A$와 직선 $BC$의 거리를 $h_A$, $B$와 직선 $CA$의 거리를 $h_B$, $C$와 직선 $AB$의 거리를 $h_C$라 하면
   $$
   S = \tfrac{1}{2}ah_A = \tfrac{1}{2}bh_B = \tfrac{1}{2}ch_C
   $$
   이다. 한 변을 **밑변**(base)으로 볼 때, 맞은편 꼭짓점과 그 변을 품는 직선의 거리를 **높이**(height)라 한다.
2. (**합동과 닮음**) 합동인 두 삼각형의 넓이는 같다. $ABC$에서 $A'B'C'$으로의 닮음비가 $k$이면 $A'B'C'$의 넓이는 $k^2S$이다.
3. (**점 하나로 나누기**) 모든 점 $P$에 대하여
   $$
   \begin{aligned}
   S &\le |\operatorname{sa}(P, B, C)| \\
   &\quad + |\operatorname{sa}(P, C, A)| \\
   &\quad + |\operatorname{sa}(P, A, B)|
   \end{aligned}
   $$
   이고, 등호는 정확히 $P$가 삼각형 $ABC$의 안쪽에 있거나 변에 속할 때 성립한다.
4. (**무게중심좌표와 거리**) $P$의 무게중심좌표가 $(x, y, z)$이면 $|\operatorname{sa}(P, B, C)| = |x|S$이고, $P$와 직선 $BC$의 거리는 $\dfrac{2S|x|}{a}$이다. 마찬가지로 $P$와 직선 $CA$, $AB$의 거리는 차례로 $\dfrac{2S|y|}{b}$, $\dfrac{2S|z|}{c}$이다.
5. (**넓이의 비와 선분의 비**)
   - (i) $D$, $E$가 직선 $BC$의 점이면 $|\operatorname{sa}(A, D, E)| = \dfrac{|D - E|}{a}S$이다.
   - (ii) $t$가 실수이고 $A' = A + t(C - B)$이면 $A'BC$는 삼각형이고 넓이는 $S$이다.
   - (iii) $D$가 직선 $BC$의 점이고 $K$가 직선 $AD$의 점이면
     $$
     \begin{aligned}
     &|D - C|\,|\operatorname{sa}(A, B, K)| \\
     &\quad = |D - B|\,|\operatorname{sa}(A, C, K)|
     \end{aligned}
     $$
     이다.
6. (**볼록 사각형의 넓이**) $ABCD$가 볼록 사각형이고 $X$가 $A$와 $C$ 사이에 있으면서 $B$와 $D$ 사이에도 있는 점이면, $ABCD$의 넓이는 다음 세 수와 모두 같다.
   $$
   \begin{gathered}
   |\operatorname{sa}(B, C, D)| + |\operatorname{sa}(D, A, B)|, \\
   \tfrac{1}{2}|\operatorname{crs}(C - A, D - B)|, \\
   \tfrac{1}{2}|A - C|\,|B - D|\sin\angle_X(A, B)
   \end{gathered}
   $$
7. (사다리꼴과 평행사변형) $ABCD$가 직선 $AB$와 $CD$가 평행한 사다리꼴이고 $h$가 $D$와 직선 $AB$의 거리이면, $ABCD$의 넓이는
   $$
   \tfrac{1}{2}\bigl(|A - B| + |C - D|\bigr)h
   $$
   이다. $ABCD$가 평행사변형이면 이 값은 $|A - B|h$이고 삼각형 $ABC$의 넓이의 두 배이며, 직사각형이면 $|A - B|\,|B - C|$이다.
:::

:::english
Points of the plane are as in "Segments and Rays in the Plane", the signed area $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", triangles, their sides, interiors and barycentric coordinates as in "Barycentric Coordinates with Respect to a Triangle", the distance from a point to a line as in "Perpendicular Lines and Feet of Perpendiculars", convex quadrilaterals and parallelograms as in "Convex Quadrilaterals and Parallelograms", parallel lines as in "Parallel Lines and Transversals", trapezoids as in "Parallel Lines and Ratios of Segments", and angles $\angle$ as in "Angles in the Plane".

**Area of a triangle.** The **area** of a triangle $ABC$ is the positive number
$$
S = |\operatorname{sa}(A, B, C)|.
$$
Reordering the vertices can change only the sign of $\operatorname{sa}$, so the area stays the same.

**Area of a convex quadrilateral.** The **area** of a convex quadrilateral $ABCD$ is the sum
$$
|\operatorname{sa}(A, B, C)| + |\operatorname{sa}(C, D, A)|
$$
of the areas of the two triangles $ABC$, $CDA$ into which the diagonal $AC$ divides it.

Below, $ABC$ is a triangle, $S$ is its area and $a = |B - C|$, $b = |C - A|$, $c = |A - B|$. The following hold.

1. (**Base and height**) If $h_A$ is the distance from $A$ to the line $BC$, $h_B$ the distance from $B$ to the line $CA$ and $h_C$ the distance from $C$ to the line $AB$, then
   $$
   S = \tfrac{1}{2}ah_A = \tfrac{1}{2}bh_B = \tfrac{1}{2}ch_C.
   $$
   When one side is regarded as the **base**, the distance from the opposite vertex to the line containing that side is called the **height**.
2. (**Congruence and similarity**) Congruent triangles have equal areas. If the ratio of similarity from $ABC$ to $A'B'C'$ is $k$, then the area of $A'B'C'$ is $k^2S$.
3. (**Dividing by a point**) For every point $P$
   $$
   \begin{aligned}
   S &\le |\operatorname{sa}(P, B, C)| \\
   &\quad + |\operatorname{sa}(P, C, A)| \\
   &\quad + |\operatorname{sa}(P, A, B)|,
   \end{aligned}
   $$
   with equality precisely when $P$ is in the interior of the triangle $ABC$ or belongs to a side.
4. (**Barycentric coordinates and distances**) If $P$ has barycentric coordinates $(x, y, z)$, then $|\operatorname{sa}(P, B, C)| = |x|S$ and the distance from $P$ to the line $BC$ is $\dfrac{2S|x|}{a}$. Likewise the distances from $P$ to the lines $CA$, $AB$ are $\dfrac{2S|y|}{b}$, $\dfrac{2S|z|}{c}$ respectively.
5. (**Ratios of areas and ratios of segments**)
   - (i) If $D$, $E$ are points of the line $BC$, then $|\operatorname{sa}(A, D, E)| = \dfrac{|D - E|}{a}S$.
   - (ii) If $t$ is a real number and $A' = A + t(C - B)$, then $A'BC$ is a triangle with area $S$.
   - (iii) If $D$ is a point of the line $BC$ and $K$ is a point of the line $AD$, then
     $$
     \begin{aligned}
     &|D - C|\,|\operatorname{sa}(A, B, K)| \\
     &\quad = |D - B|\,|\operatorname{sa}(A, C, K)|.
     \end{aligned}
     $$
6. (**Area of a convex quadrilateral**) If $ABCD$ is a convex quadrilateral and $X$ is the point that is both between $A$ and $C$ and between $B$ and $D$, then the area of $ABCD$ equals each of the following three numbers.
   $$
   \begin{gathered}
   |\operatorname{sa}(B, C, D)| + |\operatorname{sa}(D, A, B)|, \\
   \tfrac{1}{2}|\operatorname{crs}(C - A, D - B)|, \\
   \tfrac{1}{2}|A - C|\,|B - D|\sin\angle_X(A, B)
   \end{gathered}
   $$
7. (Trapezoids and parallelograms) If $ABCD$ is a trapezoid whose lines $AB$ and $CD$ are parallel and $h$ is the distance from $D$ to the line $AB$, then the area of $ABCD$ is
   $$
   \tfrac{1}{2}\bigl(|A - B| + |C - D|\bigr)h.
   $$
   If $ABCD$ is a parallelogram, this equals $|A - B|h$ and is twice the area of the triangle $ABC$; if it is a rectangle, it equals $|A - B|\,|B - C|$.
:::

## 직관

학교에서 삼각형의 넓이는 "밑변 곱하기 높이 나누기 2"로 배웁니다. 이 식을 정의로 삼으려면 먼저 답할 것이 있습니다. 세 변 가운데 어느 것을 밑변으로 잡아도 같은 값이 나올까요? 이 강의에서는 순서를 뒤집어, 좌표만 알면 바로 셈할 수 있는 부호 있는 넓이에서 부호를 뗀 것을 넓이로 정합니다. 그러면 세 변에서 셈한 값이 같다는 것은 (1)에서 저절로 나옵니다.

부호 있는 넓이는 꼭짓점을 시계 반대 방향으로 도는지에 따라 양수나 음수가 됩니다. 종이 위의 땅의 크기를 말할 때는 도는 방향이 필요 없으므로 절댓값을 씁니다. 대신 잃는 것도 있습니다. 부호 있는 넓이는 점 $P$가 어디에 있든 세 조각의 합이 전체와 같지만, 부호를 뗀 넓이는 $P$가 삼각형 밖으로 나가면 합이 전체보다 커집니다. (3)은 이 차이를 거꾸로 이용합니다. 세 조각을 더해 보면 $P$가 밖에 있는지 알 수 있습니다.

(5)의 (i)은 케이크를 자르는 일과 같습니다. 꼭짓점 $A$에서 밑변으로 칼질을 하면 조각들의 높이가 모두 같으니, 조각의 크기는 밑변의 길이에만 비례합니다. (ii)는 밑변을 그대로 두고 꼭짓점을 밑변과 평행하게 밀어도 넓이가 변하지 않는다는 말입니다.

볼록 사각형은 대각선으로 잘라 두 삼각형의 넓이를 더합니다. 자르는 방법이 두 가지이므로 두 답이 같은지 확인해야 하고, 그것이 (6)입니다.

## 증명

:::idea
모든 식을 부호 있는 넓이로 적고 절댓값을 취한다. 부호 있는 넓이는 점의 자리마다 일차식이어서 비와 나누기가 바로 읽힌다. 절댓값의 합이 합의 절댓값과 같은 것은 부호가 섞이지 않을 때이고, (3)과 (6)에서 이것을 쓴다.
:::

:::hint[(3)]
세 넓이를 $P$의 무게중심좌표로 적어라. $x + y + z = 1$일 때 $|x| + |y| + |z|$는 얼마 이상인가?
:::

:::hint[(6)]
볼록 사각형에서는 이웃한 세 점의 부호 있는 넓이 넷의 부호가 모두 같다.
:::

:::proof
아래에서 "넓이 (1)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], "좌표 (1)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], "꼴 (2)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "거리 (3)"은 [[perpendicular-lines-and-feet|수직과 수선의 발]], "사각형 (1)" 등은 [[convex-quadrilateral|볼록 사각형과 평행사변형]]의 번호이다. $\sigma = \operatorname{sa}(A, B, C)$라 하자. $ABC$가 삼각형이므로 $\sigma \ne 0$이고 $S = |\sigma| > 0$이다. 꼭짓점의 순서에 관한 말은 넓이 (1)이다.

**1의 증명.** 거리 (3)에 의해 $h_A = 2|\operatorname{sa}(B, C, A)|/a$이고, 넓이 (1)에 의해 $|\operatorname{sa}(B, C, A)| = S$이다. $h_B$, $h_C$도 같은 식으로 $2S/b$, $2S/c$이다.

**2의 증명.** 첫 문장은 [[triangle-congruence|삼각형의 합동]]의 (1), 둘째 문장은 [[similar-triangles|삼각형의 닮음 조건]]의 (1)이다.

**4의 증명.** 좌표 (1)과 넓이 (1)에 의해
$$
\begin{aligned}
\operatorname{sa}(P, B, C) &= x\sigma, \\
\operatorname{sa}(P, C, A) &= y\sigma, \\
\operatorname{sa}(P, A, B) &= z\sigma
\end{aligned}
$$
이다. 절댓값을 취하면 첫 식을 얻는다. 거리 (3)에 의해 $P$와 직선 $BC$의 거리는 $2|\operatorname{sa}(B, C, P)|/a = 2|x|S/a$이다. 다른 두 직선에서도 같다.

**3의 증명.** $P$의 무게중심좌표를 $(x, y, z)$라 하자. 4의 증명에 의해 오른쪽은 $(|x| + |y| + |z|)S$이다. $x \le |x|$, $y \le |y|$, $z \le |z|$이고 $x + y + z = 1$이므로 $|x| + |y| + |z| \ge 1$이다. 등호는 세 부등식이 모두 등식일 때, 곧 $x$, $y$, $z$가 모두 $0$ 이상일 때에만 성립한다. 좌표 (4)에 의해 이것은 $P$가 안쪽에 있거나 변에 속한다는 말과 같다.

**5의 증명.** (i) $D = B + d(C - B)$, $E = B + e(C - B)$인 실수 $d$, $e$가 있고 $|D - E| = |d - e|a$이다. $E - A = (D - A) + (e - d)(C - B)$이므로 꼴 (2)에 의해
$$
\begin{aligned}
&2\operatorname{sa}(A, D, E) \\
&\quad = (e - d)\operatorname{crs}(D - A, C - B)
\end{aligned}
$$
이다. $D - A = (B - A) + d(C - B)$이고 $C - B = (C - A) - (B - A)$이므로
$$
\begin{aligned}
&\operatorname{crs}(D - A, C - B) \\
&\quad = \operatorname{crs}(B - A, C - B) \\
&\quad = \operatorname{crs}(B - A, C - A) = 2\sigma
\end{aligned}
$$
이다. 따라서 $|\operatorname{sa}(A, D, E)| = |e - d|S$이다.

(ii) $B - A' = (B - A) - t(C - B)$이고 $C - A' = (B - A') + (C - B)$이므로 $2\operatorname{sa}(A', B, C) = \operatorname{crs}(B - A', C - B) = \operatorname{crs}(B - A, C - B) = 2\sigma$이다. $0$이 아니므로 넓이 (3)에 의해 $A'BC$는 삼각형이고 넓이는 $S$이다.

(iii) $D = B + d(C - B)$로 두면 $|D - B| = |d|a$, $|D - C| = |1 - d|a$이다. $A$는 직선 $BC$ 위에 있지 않으므로 $D \ne A$이고 $K = A + k(D - A)$인 실수 $k$가 있다. 넓이 (4)와 $\operatorname{sa}(A, B, A) = \operatorname{sa}(A, B, B) = 0$에 의해 $\operatorname{sa}(A, B, K) = k\operatorname{sa}(A, B, D) = kd\sigma$이다. 마찬가지로 $\operatorname{sa}(A, C, K) = k\operatorname{sa}(A, C, D) = k(1 - d)\operatorname{sa}(A, C, B) = -k(1 - d)\sigma$이다. 따라서 양쪽은 모두 $|k|\,|d|\,|1 - d|aS$이다.

**6의 증명.** 정의에 의해 $\operatorname{sa}(A, B, C)$, $\operatorname{sa}(C, D, A)$, $\operatorname{sa}(B, C, D)$, $\operatorname{sa}(D, A, B)$의 부호는 모두 같다. 부호가 같은 두 수의 절댓값의 합은 합의 절댓값이므로, 사각형 (3)의 두 등식에 절댓값을 취하면 넓이가 첫째 수, 둘째 수와 같음을 얻는다. 점 $X$는 사각형 (1)의 점이고, $C - A = -\lambda(A - X)$, $D - B = -\mu(B - X)$인 실수 $\lambda > 0$, $\mu > 0$이 있다. 절댓값을 취하면 $|A - C| = \lambda|A - X|$, $|B - D| = \mu|B - X|$이다. [[angle-in-the-plane|평면의 각]]의 (2)에 의해
$$
\begin{aligned}
&|\operatorname{crs}(C - A, D - B)| \\
&\quad = \lambda\mu\,|\operatorname{crs}(A - X, B - X)| \\
&\quad = \lambda\mu\,|A - X|\,|B - X| \\
&\qquad \cdot \sin\angle_X(A, B) \\
&\quad = |A - C|\,|B - D|\sin\angle_X(A, B)
\end{aligned}
$$
이므로 셋째 수와도 같다.

**7의 증명.** [[parallel-lines-and-ratios|평행선과 선분의 비]]의 (5)에 의해 $C - D = \lambda(B - A)$이고 $\lambda = |C - D|/|A - B|$인 $\lambda > 0$이 있다. $\operatorname{sa}(B, C, D) = \operatorname{sa}(D, B, C)$이므로 꼴 (2)에 의해
$$
\begin{aligned}
&2\operatorname{sa}(B, C, D) \\
&\quad = \operatorname{crs}(B - D, C - D) \\
&\quad = \lambda\operatorname{crs}(B - D, B - A)
\end{aligned}
$$
이다. $B - D = (B - A) - (D - A)$이므로 오른쪽은 $\lambda\operatorname{crs}(B - A, D - A) = 2\lambda\operatorname{sa}(D, A, B)$이다. 따라서 (6)의 첫째 수는 $(1 + \lambda)|\operatorname{sa}(D, A, B)|$이고, 거리 (3)에 의해 $|\operatorname{sa}(D, A, B)| = \frac{1}{2}|A - B|h$이다. 곱하면 첫 식이다.

평행사변형은 사각형 (4)에 의해 마주 보는 변을 품는 직선이 평행하고 마주 보는 변의 길이가 같은 볼록 사각형이므로 첫 식에서 넓이는 $|A - B|h$이다. $B - A = C - D$이므로 $\operatorname{crs}(B - A, C - A) = \operatorname{crs}(B - A, C - D) + \operatorname{crs}(B - A, D - A) = \operatorname{crs}(B - A, D - A)$이고, 삼각형 $ABC$의 넓이도 $\frac{1}{2}|A - B|h$이다. 직사각형은 사각형 (5)에 의해 평행사변형이고, 두 변 $AB$와 $BC$가 이루는 각이 직각이므로 [[angle-in-the-plane|평면의 각]]의 (2)에 의해 $|\operatorname{crs}(A - B, C - B)| = |A - B|\,|B - C|$이다. 이것은 삼각형 $ABC$의 넓이의 두 배이다.
:::

## 예시와 반례

:::example[세 변에서 셈한 밑변과 높이의 곱]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $\operatorname{sa}(A, B, C) = \frac{1}{2}(14 \cdot 12) = 84$이므로 넓이는 $84$입니다. 세 변의 길이는 $a = 15$, $b = 13$, $c = 14$이고, 높이는 (1)에서 차례로 $\frac{168}{15} = \frac{56}{5}$, $\frac{168}{13}$, $\frac{168}{14} = 12$입니다. 밑변과 높이의 곱은 어느 변에서나 $168$입니다.
:::

:::example[안쪽의 점과 바깥의 점]
같은 삼각형에서 $P = 4 + 4i$의 무게중심좌표는 $\bigl(\frac{1}{2}, \frac{1}{6}, \frac{1}{3}\bigr)$입니다. 모두 양수이므로 $P$는 안쪽에 있고, 세 넓이 $42$, $14$, $28$의 합은 $84$입니다. $P$와 직선 $BC$의 거리는 (4)에서 $\frac{2 \cdot 84}{15} \cdot \frac{1}{2} = \frac{28}{5}$입니다.

$P = 14 + 12i$의 무게중심좌표는 $\bigl(-\frac{9}{14}, \frac{9}{14}, 1\bigr)$입니다. 부호 있는 넓이는 $-54$, $54$, $84$이고 합이 $84$이지만, 부호를 뗀 넓이의 합은 $54 + 54 + 84 = 192$입니다. $84$보다 크므로 $P$는 밖에 있습니다.
:::

:::example[볼록 사각형을 두 가지로 자르기]
$A = 0$, $B = 4$, $C = 5 + 3i$, $D = 1 + 4i$는 볼록 사각형입니다. 대각선 $AC$로 자르면 $6 + \frac{17}{2} = \frac{29}{2}$이고, 대각선 $BD$로 자르면 $\frac{13}{2} + 8 = \frac{29}{2}$입니다. $\frac{1}{2}\operatorname{crs}(5 + 3i, -3 + 4i) = \frac{1}{2}(20 + 9)$로도 같은 값이 나옵니다.
:::

:::counterexample[화살촉 모양의 네 점]
$A = 0$, $B = 4$, $C = 1 + i$, $D = 4i$는 $C$에서 움푹 들어간 모양이고 볼록 사각형이 아닙니다. $|\operatorname{sa}(A, B, C)| + |\operatorname{sa}(C, D, A)| = 2 + 2 = 4$이지만 $|\operatorname{sa}(B, C, D)| + |\operatorname{sa}(D, A, B)| = 4 + 8 = 12$입니다. 두 합이 다르므로 이 네 점에서는 (6)이 성립하지 않습니다.
:::

:::counterexample[넓이가 같고 합동이 아닌 두 삼각형]
$A = 0$, $B = 14$로 두고 $C = 5 + 12i$와 $C' = 12i$를 비교해 봅시다. $C' - C = -5$는 $B - A$의 실수배이므로 (5)의 (ii)에서 두 삼각형의 넓이는 모두 $84$입니다. 그러나 $|A - C| = 13$이고 $|A - C'| = 12$, $|B - C'| = \sqrt{340}$이어서 세 변의 길이가 다르고, 두 삼각형은 합동이 아닙니다.
:::

## 확인 질문

:::check[$|\operatorname{sa}(P, B, C)|$, $|\operatorname{sa}(P, C, A)|$, $|\operatorname{sa}(P, A, B)|$가 모두 같은 점 $P$는 몇 개인가?]
넷입니다. (4)에 의해 조건은 $|x| = |y| = |z|$이고, $x + y + z = 1$입니다. 부호가 모두 같으면 $x = y = z = \frac{1}{3}$입니다. 하나만 부호가 다르면 합이 나머지 두 수 가운데 하나와 같으므로 $(-1, 1, 1)$, $(1, -1, 1)$, $(1, 1, -1)$입니다. 첫째 점은 안쪽에 있고, 나머지 셋은 $B + C - A$, $C + A - B$, $A + B - C$로 모두 밖에 있습니다.
:::

:::check[정삼각형 안쪽의 점에서 세 변을 품는 직선까지의 거리의 합은 점에 따라 달라지는가?]
달라지지 않습니다. 한 변의 길이를 $a$라 하면 (4)에 의해 합은 $\frac{2S}{a}(x + y + z) = \frac{2S}{a}$이고, (1)에 의해 이것은 정삼각형의 높이입니다. 안쪽이라는 조건은 $|x| = x$ 등에 썼습니다. 밖에 있는 점에서는 $|x| + |y| + |z| > 1$이므로 합이 높이보다 큽니다.
:::
