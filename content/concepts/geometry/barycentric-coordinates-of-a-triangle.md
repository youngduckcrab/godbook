---
title: 삼각형의 무게중심좌표
title_en: Barycentric Coordinates with Respect to a Triangle
aliases: [삼각형, 꼭짓점, 삼각형의 변, 삼각형의 안쪽, 무게중심좌표, triangle, vertex, side of a triangle, interior of a triangle, barycentric coordinates]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "한 직선 위에 있지 않은 세 점 A, B, C 를 삼각형이라 하면, 평면의 모든 점은 xA + yB + zC, x + y + z = 1 의 꼴로 하나씩 쓰인다. 이 세 수는 부호 있는 넓이의 비이고, 그 부호로 삼각형의 안쪽과 변을 가려낸다. 평면의 직선은 세 수의 일차식이 0 인 점 전체이고, 세 점의 부호 있는 넓이도 세 수로 셈한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, complex-field, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line]
proof: full
sources:
  - ref: scheer-feuerbach
    loc: "2 Vector Formalism, p.1–2, Theorem 1, p.2; 3 Distances from N to the Vertices, Lemma 1, p.3"
    checked: original
    note: "출처는 두 벡터 A − C, B − C 의 일차독립에서 X = αA + βB + γC, α + β + γ = 1 인 표현의 존재와 유일성을 얻고 (α, β, γ)를 barycentric coordinates 라 한다. (1)의 (i)이다. Theorem 1 은 변 BC 위의 점의 좌표를 두 끝점까지의 거리의 비로 적는다. (4)의 내용이다. 3절의 Lemma 1 은 세 중선이 만나는 점의 좌표가 모두 1/3 이라는 것으로, 예시 '비 1 : 1 : 1 이 정하는 점'과 같은 점이다."
  - ref: petrunin-euclidean-plane
    loc: "20 Area, A Solid triangles, 20.1 Exercise, p.165; 3 Half-planes, D Half-planes, p.27"
    checked: original
    note: "출처는 A 와 X 가 직선 BC 의 같은 쪽, B 와 X 가 직선 CA 의 같은 쪽, C 와 X 가 직선 AB 의 같은 쪽에 있을 때 X 가 삼각형 안에 있다고 정의한다. 이 항목은 세 좌표가 양수인 것으로 정의하고 (3)에서 두 말이 같음을 보인다. 20.1 은 안쪽과 변의 합집합이 볼록하다는 연습문제이고 (8)의 내용이다. 변을 선분으로 정한 것은 3장 D절과 같다. 출처의 삼각형은 한 직선 위에 있어도 되는 서로 다른 세 점이고(1장 J절, p.16), 이 항목의 삼각형은 출처의 nondegenerate triangle 이다."
  - ref: petrunin-euclidean-plane
    loc: "6 Similar triangles, A Similarity conditions, 6.3 Exercise, p.45; 8 Triangle geometry, C Medians and centroid, 8.6 Theorem, p.60"
    checked: original
    note: "8.6 은 세 중선이 한 점에서 만난다는 정리이다. '비 1 : 1 : 1 이 정하는 점'이 직선으로 말한 것과 같은 내용이다. 6.3 은 세 변의 중점이 이루는 삼각형의 닮음비를 묻는 연습문제이고, '세 중점의 부호 있는 넓이'와 같은 대상이다."
  - ref: planetmath-geometry
    loc: "when is a point inside a triangle, 51-00-WhenIsAPointInsideATriangle.tex:69–76; barycentric coordinates, 51N10-BarycentricCoordinates.tex:37–46; common point of triangle medians, 51M04-CommonPointOfTriangleMedians.tex:53, 75–91; proof of when is a point inside a triangle, 51-00-ProofOfWhenIsAPointInsideATriangle.tex:41–60; triangle mid-segment theorem, 51M04-TriangleMidsegmentTheorem.tex:55–77"
    checked: original
    note: "앞의 항목은 꼭짓점이 0, u, v 인 삼각형에 점 su + tv 가 속하는 것이 s, t ≥ 0, s + t ≤ 1 과 같다고 적는다. 변까지 넣은 삼각형이고, (4)의 끝 문장에서 A = u, B = v, C = 0 으로 둔 것이다. 뒤의 항목은 아핀공간의 아핀 독립인 유한 개의 점에 대하여 좌표를 정의하고, 좌표가 모두 양수인 점을 interior point 라 한다. 끝 항목은 세 중선이 한 점에서 만나는 것을 벡터의 계산으로 증명한다. '비 1 : 1 : 1 이 정하는 점'과 같은 점이다. 이 밖에 앞의 항목의 증명은 변까지 넣은 삼각형이 세 꼭짓점의 볼록 결합 전체라는 것을 쓰고, triangle mid-segment theorem 은 두 변의 중점을 이은 선분이 셋째 변의 절반이라는 정리로 예시 '세 중점의 부호 있는 넓이'의 삼각형의 변에 관한 것이다."
  - ref: petrunin-euclidean-plane
    loc: "20 Area, H The area method, 20.23 Exercise, 20.25 Exercise, p.175"
    checked: original
    note: "20.25 는 세 선분 [AA′], [BB′], [CC′]가 한 점 X 에서 만날 때 삼각형 ABX 와 BCX 의 넓이의 비가 AB′ 과 B′C 의 비라는 연습문제이다. X 의 좌표를 넓이의 비로 적은 (1)의 (i)과, 직선 BX 가 변 CA 와 만나는 점을 적은 (7)의 (i)에서 나온다. 20.23 은 세 중선이 삼각형을 넓이가 같은 여섯 삼각형으로 나눈다는 연습문제이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 선분, "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{crs}$와 $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 부호 있는 넓이 $\operatorname{sa}$와 직선의 두 쪽, 같은 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 것이다.

**삼각형.** 한 직선 위에 있지 않은 평면의 세 점을 순서대로 적은 $ABC$를 **삼각형**(triangle)이라 하고, $A$, $B$, $C$를 그 **꼭짓점**, 세 선분 $BC$, $CA$, $AB$를 그 **변**이라 한다. 이때 $A$, $B$, $C$는 서로 다르고 $\operatorname{sa}(A, B, C) \ne 0$이다.

아래에서 $ABC$는 삼각형이고, $P$, $Q$는 평면의 점이며, 다른 소문자는 실수이다. 실수 $x$, $y$, $z$의 합이 $1$일 때 $xA + yB + zC$ 꼴을 생각한다.

1. (**무게중심좌표**)
   - (i) 모든 점 $P$에 대하여 $x + y + z = 1$이고 $P = xA + yB + zC$인 실수의 세쌍 $(x, y, z)$가 정확히 하나 있다. 이 세쌍을 삼각형 $ABC$에 대한 $P$의 **무게중심좌표**(barycentric coordinates)라 한다. 그 값은
     $$
     \begin{gathered}
     x = \frac{\operatorname{sa}(P, B, C)}{\operatorname{sa}(A, B, C)}, \\
     y = \frac{\operatorname{sa}(A, P, C)}{\operatorname{sa}(A, B, C)}, \\
     z = \frac{\operatorname{sa}(A, B, P)}{\operatorname{sa}(A, B, C)}
     \end{gathered}
     $$
     이다.
   - (ii) $P$, $Q$의 무게중심좌표가 $(x, y, z)$, $(x', y', z')$이면, $(1 - t)P + tQ$의 무게중심좌표는 $\bigl((1 - t)x + tx',\ (1 - t)y + ty',\ (1 - t)z + tz'\bigr)$이다.
2. (좌표 하나의 부호) $P$의 무게중심좌표가 $(x, y, z)$라 하자. $x = 0$인 것은 정확히 $P$가 직선 $BC$ 위에 있을 때이다. $x > 0$인 것은 정확히 $P$가 직선 $BC$의 $A$와 같은 쪽에 있을 때이고, $x < 0$인 것은 정확히 $P$가 직선 $BC$의 $A$와 다른 쪽에 있을 때이다. $y$와 직선 $CA$, 점 $B$에 대해서도, $z$와 직선 $AB$, 점 $C$에 대해서도 같다.
3. (**안쪽**) 무게중심좌표가 모두 양수인 점 전체를 삼각형 $ABC$의 **안쪽**(interior)이라 한다. $P$가 안쪽에 있는 것은 정확히, $P$가 직선 $BC$의 $A$와 같은 쪽, 직선 $CA$의 $B$와 같은 쪽, 직선 $AB$의 $C$와 같은 쪽에 있을 때이다. 안쪽의 점은 어느 변에도 속하지 않는다.
4. (꼭짓점과 변) $A$, $B$, $C$의 무게중심좌표는 $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$이다. 직선 $BC$의 점 $B + t(C - B)$의 무게중심좌표는 $(0, 1 - t, t)$이다. $P$가 변 $BC$에 속하는 것은 정확히 $x = 0$, $y \ge 0$, $z \ge 0$일 때이고, 이때 $y = |P - C|/|B - C|$, $z = |P - B|/|B - C|$이다. 변 $CA$와 $AB$에서도 같은 꼴로 성립한다. 안쪽과 세 변의 합집합은 $x$, $y$, $z$가 모두 $0$ 이상인 점 전체이다.
5. (**세 점의 부호 있는 넓이**) $j = 1, 2, 3$에 대하여 점 $P_j$의 무게중심좌표가 $(x_j, y_j, z_j)$이면
   $$
   \begin{aligned}
   &\frac{\operatorname{sa}(P_1, P_2, P_3)}{\operatorname{sa}(A, B, C)} \\
   &\quad = x_1(y_2z_3 - z_2y_3) \\
   &\qquad - y_1(x_2z_3 - z_2x_3) \\
   &\qquad + z_1(x_2y_3 - y_2x_3)
   \end{aligned}
   $$
   이다. 따라서 $P_1$, $P_2$, $P_3$이 한 직선 위에 있는 것은 정확히 오른쪽이 $0$일 때이다.
6. (**직선의 식**) 점의 무게중심좌표를 $(x, y, z)$로 쓴다.
   - (i) 실수 $p$, $q$, $r$이 모두 같지는 않으면, $px + qy + rz = 0$인 점 전체는 직선이다. 모든 직선은 이 꼴이고, 두 세쌍 $(p, q, r)$, $(p', q', r')$이 같은 직선을 주는 것은 정확히 $p' = cp$, $q' = cq$, $r' = cr$인 $0$이 아닌 실수 $c$가 있을 때이다.
   - (ii) $u + v + w = 0$이고 $u$, $v$, $w$가 모두 $0$은 아니면 $uA + vB + wC \ne 0$이다. 이 복소수가 (i)의 직선의 방향인 것은 정확히 $pu + qv + rw = 0$일 때이다.
7. (**비로 정한 점**) $u$, $v$, $w$가 실수이고 $u + v + w \ne 0$이라 하자.
   $$
   K = \frac{uA + vB + wC}{u + v + w}
   $$
   로 두면 $K$의 무게중심좌표는 $u$, $v$, $w$를 $u + v + w$로 나눈 것이다.
   - (i) $v \ne 0$이거나 $w \ne 0$이면 $K \ne A$이고, 직선 $AK$는 $wy = vz$인 점 전체이다. 이때 $v + w \ne 0$이면 직선 $AK$는 직선 $BC$와 점 $(vB + wC)/(v + w)$에서만 만나고, $v + w = 0$이면 직선 $BC$와 만나지 않는다. $B$와 $C$에서도 같은 꼴로 성립한다.
   - (ii) $u$, $v$, $w$가 모두 $0$이 아니면, 세 직선 $AK$, $BK$, $CK$는 서로 다르고, 그 가운데 어느 두 직선도 $K$에서만 만난다.
8. (순서와 선분)
   - (i) $A$, $B$, $C$의 순서를 바꾸어 삼각형을 다시 적으면 무게중심좌표도 같은 순서로 바뀔 뿐이고, 안쪽과 변은 그대로이다.
   - (ii) $P$와 $Q$가 안쪽과 세 변의 합집합에 속하면 선분 $PQ$도 그 합집합에 포함된다. 이때 $P$가 안쪽의 점이면 선분 $PQ$의 $Q$가 아닌 점은 모두 안쪽에 있다.

단체 호몰로지 강의의 "무게중심 좌표"는 단체에 속하는 점에만 쓰는 $0$ 이상인 수들이다. 이 항목의 무게중심좌표는 평면의 모든 점에서 정해지고 음수일 수 있다.
:::

:::english
Points of the plane, segments and "collinear" are as in "Segments and Rays in the Plane", $\operatorname{crs}$ and $\operatorname{dot}$ as in "The Dot and Cross Forms of Two Complex Numbers", directions of a line as in "Three Equations of a Line in the Plane", and the signed area $\operatorname{sa}$, the two sides of a line and "on the same side" as in "Signed Area and the Two Sides of a Line".

**Triangles.** Three points of the plane that are not collinear, written in order as $ABC$, form a **triangle**; $A$, $B$, $C$ are its **vertices** and the three segments $BC$, $CA$, $AB$ its **sides**. Then $A$, $B$, $C$ are distinct and $\operatorname{sa}(A, B, C) \ne 0$.

Below, $ABC$ is a triangle, $P$ and $Q$ are points of the plane, and the other lower-case letters are real numbers. We consider expressions $xA + yB + zC$ with real numbers $x$, $y$, $z$ whose sum is $1$.

1. (**Barycentric coordinates**)
   - (i) For every point $P$ there is exactly one triple of real numbers $x$, $y$, $z$ with $x + y + z = 1$ and $P = xA + yB + zC$. The triple $(x, y, z)$ is called the **barycentric coordinates** of $P$ with respect to the triangle $ABC$. Its values are
     $$
     \begin{gathered}
     x = \frac{\operatorname{sa}(P, B, C)}{\operatorname{sa}(A, B, C)}, \\
     y = \frac{\operatorname{sa}(A, P, C)}{\operatorname{sa}(A, B, C)}, \\
     z = \frac{\operatorname{sa}(A, B, P)}{\operatorname{sa}(A, B, C)}.
     \end{gathered}
     $$
   - (ii) If $P$, $Q$ have barycentric coordinates $(x, y, z)$, $(x', y', z')$, then $(1 - t)P + tQ$ has barycentric coordinates $\bigl((1 - t)x + tx',\ (1 - t)y + ty',\ (1 - t)z + tz'\bigr)$.
2. (The sign of one coordinate) Let $P$ have barycentric coordinates $(x, y, z)$. Then $x = 0$ exactly when $P$ is on the line $BC$; $x > 0$ exactly when $P$ is on the same side of the line $BC$ as $A$; and $x < 0$ exactly when $P$ and $A$ are on different sides of the line $BC$. The same holds for $y$, the line $CA$ and the point $B$, and for $z$, the line $AB$ and the point $C$.
3. (**Interior**) The set of all points whose barycentric coordinates are all positive is called the **interior** of the triangle $ABC$. A point $P$ is in the interior exactly when $P$ is on the same side of the line $BC$ as $A$, on the same side of the line $CA$ as $B$, and on the same side of the line $AB$ as $C$. A point of the interior belongs to no side.
4. (Vertices and sides) The barycentric coordinates of $A$, $B$, $C$ are $(1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$. The point $B + t(C - B)$ of the line $BC$ has barycentric coordinates $(0, 1 - t, t)$. A point $P$ belongs to the side $BC$ exactly when $x = 0$, $y \ge 0$ and $z \ge 0$, and then $y = |P - C|/|B - C|$ and $z = |P - B|/|B - C|$. The same holds in the same form for the sides $CA$ and $AB$. The union of the interior and the three sides is the set of all points for which $x$, $y$, $z$ are all at least $0$.
5. (**Signed area of three points**) If the point $P_j$ has barycentric coordinates $(x_j, y_j, z_j)$ for $j = 1, 2, 3$, then
   $$
   \begin{aligned}
   &\frac{\operatorname{sa}(P_1, P_2, P_3)}{\operatorname{sa}(A, B, C)} \\
   &\quad = x_1(y_2z_3 - z_2y_3) \\
   &\qquad - y_1(x_2z_3 - z_2x_3) \\
   &\qquad + z_1(x_2y_3 - y_2x_3).
   \end{aligned}
   $$
   Hence $P_1$, $P_2$, $P_3$ are collinear exactly when the right-hand side is $0$.
6. (**Equations of lines**) Write $(x, y, z)$ for the barycentric coordinates of a point.
   - (i) If the real numbers $p$, $q$, $r$ are not all equal, the set of all points with $px + qy + rz = 0$ is a line. Every line is of this form, and two triples $(p, q, r)$, $(p', q', r')$ give the same line exactly when there is a nonzero real number $c$ with $p' = cp$, $q' = cq$, $r' = cr$.
   - (ii) If $u + v + w = 0$ and $u$, $v$, $w$ are not all $0$, then $uA + vB + wC \ne 0$. This complex number is a direction of the line in (i) exactly when $pu + qv + rw = 0$.
7. (**Points given by ratios**) Let $u$, $v$, $w$ be real numbers with $u + v + w \ne 0$, and put
   $$
   K = \frac{uA + vB + wC}{u + v + w}.
   $$
   The barycentric coordinates of $K$ are $u$, $v$, $w$ divided by $u + v + w$.
   - (i) If $v \ne 0$ or $w \ne 0$, then $K \ne A$ and the line $AK$ is the set of all points with $wy = vz$. If moreover $v + w \ne 0$, the line $AK$ meets the line $BC$ only in the point $(vB + wC)/(v + w)$, and if $v + w = 0$, it does not meet the line $BC$. The same holds in the same form for $B$ and $C$.
   - (ii) If $u$, $v$, $w$ are all nonzero, the three lines $AK$, $BK$, $CK$ are different, and any two of them meet only in $K$.
8. (Order and segments)
   - (i) If the triangle is rewritten with $A$, $B$, $C$ in another order, the barycentric coordinates are merely put in the same new order, and the interior and the sides do not change.
   - (ii) If $P$ and $Q$ belong to the union of the interior and the three sides, the segment $PQ$ is contained in that union. If moreover $P$ is a point of the interior, every point of the segment $PQ$ other than $Q$ is in the interior.

The "barycentric coordinates" of the course on simplicial homology are nonnegative numbers used only for points of a simplex. The barycentric coordinates of this entry are defined for every point of the plane and may be negative.
:::

## 직관

세 꼭짓점 $A$, $B$, $C$에 무게가 $x$, $y$, $z$인 추를 하나씩 놓고, 무게의 합을 $1$로 맞춘다고 합시다. 세 추가 균형을 이루는 점이 $xA + yB + zC$입니다. $A$의 추가 무거우면 균형점은 $A$ 가까이로 옮겨 갑니다. 무게를 $A$에만 놓으면 균형점은 $A$이고, 셋을 똑같이 놓으면 삼각형의 한가운데입니다. 이름에 "무게중심"이 들어간 까닭입니다. 음수인 무게도 허락하면 삼각형 바깥의 점까지 모두 나타낼 수 있습니다.

좌표는 넓이의 비로도 읽습니다. $P$가 안쪽에 있으면 $P$와 두 꼭짓점을 이은 세 삼각형이 원래 삼각형을 나눕니다. 그 가운데 변 $BC$를 끼고 $A$를 마주 보는 조각이 차지하는 몫이 $x$입니다. $P$가 변 $BC$에 다가가면 이 조각이 납작해지고 $x$는 $0$에 가까워집니다. 변을 건너 바깥으로 나가면 부호 있는 넓이가 음수로 바뀌고 $x$도 음수가 됩니다. (2)가 이 말입니다.

그래서 "삼각형 안에 있다"는 말을 그림 없이 쓸 수 있습니다. 세 수가 모두 양수인지만 보면 됩니다. (6)과 (7)은 같은 생각을 직선에 씁니다. 꼭짓점 $A$에서 시작해 $K$를 지나는 직선을 따라가면 $B$와 $C$의 무게의 비 $y : z$가 변하지 않으므로, 그 직선이 변 $BC$를 어떤 비로 나누는지 바로 읽을 수 있습니다.

## 증명

:::idea
$C$를 기준으로 두 화살표 $A - C$와 $B - C$를 잡으면 평면의 모든 화살표는 둘의 실수배의 합으로 한 가지로만 쓰인다. 좌표가 부호 있는 넓이의 비라는 것은 그때의 공식이고, 나머지는 부호 있는 넓이의 부호와 일차식에 관한 사실을 옮긴 것이다.
:::

:::hint[(1)]
$x + y + z = 1$이면 $xA + yB + zC = C + x(A - C) + y(B - C)$이다.
:::

:::hint[(6)]
$n \ne 0$이고 $f(P) = \operatorname{dot}(n, P) - k$이면 $f(xA + yB + zC)$를 $f(A)$, $f(B)$, $f(C)$로 나타낼 수 있는가? 여기서 $x + y + z = 1$을 어떻게 쓰는가?
:::

:::proof
아래에서 "꼴 (7)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "직선 (3)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "쪽 (4)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 번호이다. $S = \operatorname{sa}(A, B, C)$로 쓴다. 쪽 (3)에 의해 $S \ne 0$이고, 두 꼭짓점이 같으면 $S = 0$이 되므로 세 꼭짓점은 서로 다르다.

**1의 증명.** (i) $a = A - C$, $b = B - C$로 두면 쪽 (1)에 의해 $\operatorname{crs}(a, b) = 2\operatorname{sa}(C, A, B) = 2S \ne 0$이다. $x + y + z = 1$일 때 $P = xA + yB + zC$인 것은 $P - C = xa + yb$인 것과 같다. 꼴 (7)에 의해 이런 $x$, $y$는 정확히 한 쌍 있고
$$
\begin{aligned}
x &= \frac{\operatorname{crs}(P - C, B - C)}{2S} \\
&= \frac{\operatorname{sa}(C, P, B)}{S}, \\
y &= \frac{\operatorname{crs}(A - C, P - C)}{2S} \\
&= \frac{\operatorname{sa}(C, A, P)}{S}
\end{aligned}
$$
이다. 자리를 돌리면 진술의 식이다. $z = 1 - x - y$이고, 쪽 (2)와 (1)에 의해
$$
\begin{aligned}
S &= \operatorname{sa}(P, B, C) + \operatorname{sa}(A, P, C) \\
&\qquad + \operatorname{sa}(A, B, P)
\end{aligned}
$$
이므로 $z$는 진술의 값이다.

(ii) $(1 - t)P + tQ$를 $A$, $B$, $C$로 묶으면 계수가 진술의 세 수이고, 그 합은 $(1 - t) + t = 1$이다. (i)의 유일성을 쓴다.

**2의 증명.** $x = \operatorname{sa}(B, C, P)/\operatorname{sa}(B, C, A)$이다. 분자가 $0$인 것은 $P$가 직선 $BC$ 위에 있는 것과 같다(쪽 (3)과 직선 (1)의 (i)). $x > 0$인 것은 분자와 분모의 부호가 같다는 것이고, 두 쪽의 정의에 의해 $P$와 $A$가 직선 $BC$의 같은 쪽에 있다는 것이다. $x < 0$이면 부호가 다르다. $y = \operatorname{sa}(C, A, P)/\operatorname{sa}(C, A, B)$와 $z = \operatorname{sa}(A, B, P)/\operatorname{sa}(A, B, C)$에서도 같다.

**3의 증명.** 앞 문장은 (2)를 세 번 쓴 것이다. 변의 점은 세 직선 $BC$, $CA$, $AB$ 가운데 하나 위에 있으므로 (2)에 의해 좌표 하나가 $0$이다.

**4의 증명.** 꼭짓점과 직선 $BC$의 점은 $B + t(C - B) = 0A + (1 - t)B + tC$처럼 바로 쓴 식이고, (1)의 유일성에 의해 그 계수가 좌표이다. $P$의 좌표에서 $x = 0$이면 (2)에 의해 $P = B + t(C - B)$이고 $y = 1 - t$, $z = t$이다. $P$가 선분 $BC$에 속하는 것은 $0 \le t \le 1$인 것, 곧 $y \ge 0$이고 $z \ge 0$인 것과 같다. 이때 $|P - B| = t|B - C|$이고 $|P - C| = (1 - t)|B - C|$이다. 다른 두 변도 같다. $x$, $y$, $z$가 모두 $0$ 이상이면, 모두 양수여서 안쪽이거나, 하나가 $0$이고 나머지 둘이 $0$ 이상이어서 변의 점이다. 거꾸로는 앞에서 보았다.

**5의 증명.** $a = A - C$, $b = B - C$로 쓰면 $P_j = C + x_ja + y_jb$이므로
$$
\begin{aligned}
P_2 - P_1 &= (x_2 - x_1)a + (y_2 - y_1)b, \\
P_3 - P_1 &= (x_3 - x_1)a + (y_3 - y_1)b
\end{aligned}
$$
이다. 꼴 (2)로 펼치고 $\operatorname{crs}(a, b) = 2S$로 나누면
$$
\begin{aligned}
&\frac{\operatorname{sa}(P_1, P_2, P_3)}{S} \\
&\quad = (x_2 - x_1)(y_3 - y_1) \\
&\qquad - (y_2 - y_1)(x_3 - x_1) \\
&\quad = x_1(y_2 - y_3) - y_1(x_2 - x_3) \\
&\qquad + m
\end{aligned}
$$
이고, 여기서 $m = x_2y_3 - y_2x_3$이다. 한편 $z_2 = 1 - x_2 - y_2$, $z_3 = 1 - x_3 - y_3$을 넣으면
$$
\begin{aligned}
y_2z_3 - z_2y_3 &= y_2 - y_3 + m, \\
x_2z_3 - z_2x_3 &= x_2 - x_3 - m
\end{aligned}
$$
이다. 진술의 오른쪽은
$$
\begin{aligned}
&x_1(y_2 - y_3 + m) \\
&- y_1(x_2 - x_3 - m) + z_1m \\
&\quad = x_1(y_2 - y_3) - y_1(x_2 - x_3) \\
&\qquad + (x_1 + y_1 + z_1)m
\end{aligned}
$$
이고 $x_1 + y_1 + z_1 = 1$이므로 두 값은 같다. 뒤의 문장은 쪽 (3)이다.

**6의 증명.** $n$이 복소수, $k$가 실수이고 점 $P$에서의 값이 $f(P) = \operatorname{dot}(n, P) - k$인 함수를 생각하자. $x + y + z = 1$이면 꼴 (2)에 의해
$$
\begin{aligned}
&f(xA + yB + zC) \\
&\quad = x\operatorname{dot}(n, A) + y\operatorname{dot}(n, B) \\
&\qquad + z\operatorname{dot}(n, C) - (x + y + z)k \\
&\quad = xf(A) + yf(B) + zf(C)
\end{aligned}
$$
이다. 이것을 (가)라 하자.

실수 $p$, $q$, $r$을 어떻게 잡아도 $f(A) = p$, $f(B) = q$, $f(C) = r$인 $n$, $k$가 있다. $n = s\,ia + t\,ib$($a = A - C$, $b = B - C$)로 두면 꼴 (4)의 (iii)에 의해 $\operatorname{dot}(n, a) = t\operatorname{crs}(b, a) = -2tS$이고 $\operatorname{dot}(n, b) = s\operatorname{crs}(a, b) = 2sS$이므로, $s$와 $t$를 이 두 값이 $p - r$과 $q - r$이 되도록 잡을 수 있다. $k = \operatorname{dot}(n, C) - r$로 두면 된다.

(i) $p$, $q$, $r$이 모두 같지는 않다고 하자. $f(A) = p$, $f(B) = q$, $f(C) = r$인 $n$, $k$를 잡으면 $n \ne 0$이다($n = 0$이면 $f$의 값이 모두 $-k$이다). (가)에 의해 $px + qy + rz = 0$인 점 전체는 $\operatorname{dot}(n, P) = k$인 점 전체이고, 직선 (3)에 의해 직선이다.

거꾸로 직선은 직선 (3)에 의해 $\operatorname{dot}(n, P) = k$, $n \ne 0$인 점 전체이다. $p = f(A)$, $q = f(B)$, $r = f(C)$로 두면 (가)에 의해 이것은 $px + qy + rz = 0$인 점 전체이다. $p = q = r$이면 $\operatorname{dot}(n, a) = \operatorname{dot}(n, b) = 0$이므로 꼴 (5)의 (ii)에 의해 $a$와 $b$가 모두 $in$의 실수배이고 $\operatorname{crs}(a, b) = 0$이 된다. 이것은 $S \ne 0$에 어긋난다. 따라서 $p$, $q$, $r$은 모두 같지는 않다.

두 세쌍에서 얻은 $f(P) = \operatorname{dot}(n, P) - k$, $f'(P) = \operatorname{dot}(n', P) - k'$이 같은 직선을 주면 직선 (3)에 의해 $n' = cn$, $k' = ck$이고 $c \ne 0$이다. $A$, $B$, $C$에서의 값을 견주면 $p' = cp$, $q' = cq$, $r' = cr$이다. 거꾸로 이 관계가 있으면 두 식은 같은 점들이 만족한다.

(ii) $D = uA + vB + wC$라 하자. $w = -u - v$이므로 $D = ua + vb$이다. $D = 0$이면 꼴 (7)의 유일성에 의해 $u = v = 0$이고 $w = 0$이 되어 가정에 어긋난다. 따라서 $D \ne 0$이다. 직선 위의 점 $P$를 잡고 좌표를 $(x, y, z)$라 하면 $P + D$의 좌표는 $(x + u, y + v, z + w)$이다. $D$가 이 직선의 방향인 것은 $P + D$가 이 직선 위에 있는 것과 같고(직선 (1)), $px + qy + rz = 0$이므로 이것은 $pu + qv + rw = 0$과 같다.

**7의 증명.** $K$의 계수 셋의 합이 $1$이므로 첫 문장은 (1)이다.

(i) $v \ne 0$이거나 $w \ne 0$이면 $K$의 좌표는 $(1, 0, 0)$이 아니므로 $K \ne A$이다. 세쌍 $(0, w, -v)$는 모두 같지는 않다(모두 같으면 모두 $0$이다). (6)에 의해 $wy - vz = 0$인 점 전체는 직선이고, 이 직선은 $A$와 $K$를 지나므로 직선 $AK$이다. 직선 $BC$의 점은 $x = 0$, $y + z = 1$인 점이다. 거기서 $wy = vz$는 $wy = v(1 - y)$, 곧 $(v + w)y = v$이다. $v + w \ne 0$이면 $y = v/(v + w)$, $z = w/(v + w)$ 하나뿐이다. $v + w = 0$이면 $v \ne 0$이므로 그런 $y$는 없다. $B$와 $C$에서는 글자를 바꾼다.

(ii) $B$의 좌표를 $wy = vz$에 넣으면 $w = 0$이 되므로 직선 $AK$는 $B$를 지나지 않는다. 따라서 직선 $AK$와 $BK$는 다르다. 두 직선은 $K$에서 만나므로 직선 (4)에 의해 $K$에서만 만난다. 다른 두 쌍도 글자를 바꾸면 된다.

**8의 증명.** (i) $P = xA + yB + zC$를 순서만 바꾸어 적은 것이므로 (1)의 유일성에서 나온다. 안쪽은 좌표가 모두 양수라는 조건이고 변은 두 꼭짓점을 잇는 선분이므로 순서와 상관없다.

(ii) (4)에 의해 합집합은 세 좌표가 $0$ 이상인 점 전체이다. $0 \le t \le 1$이면 (1)의 (ii)의 세 수는 $0$ 이상인 두 수의 합이므로 $0$ 이상이다. $P$의 좌표가 모두 양수이고 $t < 1$이면 앞의 항이 양수이므로 합도 양수이다.
:::

## 예시와 반례

:::example[삼각형 0, 14, 5 + 12i 와 점 6 + 4i]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $\operatorname{sa}(A, B, C) = 84 \ne 0$이므로 $ABC$는 삼각형입니다. $P = 6 + 4i$에서
$$
\begin{aligned}
\operatorname{sa}(P, B, C) &= 30, \\
\operatorname{sa}(A, P, C) &= 26, \\
\operatorname{sa}(A, B, P) &= 28
\end{aligned}
$$
이므로 무게중심좌표는 $\bigl(\tfrac{30}{84}, \tfrac{26}{84}, \tfrac{28}{84}\bigr) = \bigl(\tfrac{15}{42}, \tfrac{13}{42}, \tfrac{14}{42}\bigr)$입니다. 셋 다 양수이므로 $P$는 안쪽에 있습니다. 실제로 $\tfrac{13}{42} \cdot 14 + \tfrac{14}{42}(5 + 12i) = \tfrac{13}{3} + \tfrac{5}{3} + 4i = 6 + 4i$입니다.
:::

:::example[바깥의 점]
같은 삼각형에서 $P = -4i$이면 $\operatorname{sa}(A, B, P) = -28$이므로 $z = -\tfrac{1}{3}$입니다. $\operatorname{sa}(P, B, C) = 102$, $\operatorname{sa}(A, P, C) = 10$이므로 $x = \tfrac{17}{14}$, $y = \tfrac{5}{42}$입니다. $z$만 음수이므로 $P$는 직선 $AB$를 건너간 점이고, 나머지 두 직선에서는 마주 보는 꼭짓점과 같은 쪽에 있습니다.
:::

:::example[비 1 : 1 : 1 이 정하는 점]
$u = v = w = 1$이면 $K = (A + B + C)/3$이고, 앞의 삼각형에서는 $K = \tfrac{19}{3} + 4i$입니다. (7)에 의해 직선 $AK$는 $y = z$인 점 전체이고 변 $BC$와 중점 $(B + C)/2$에서 만납니다. 직선 $BK$와 $CK$도 같은 계산으로 맞은편 변의 중점을 지나므로, 꼭짓점과 맞은편 변의 중점을 잇는 세 직선은 모두 $K$를 지납니다.
:::

:::example[세 중점의 부호 있는 넓이]
변 $BC$, $CA$, $AB$의 중점의 좌표는 $\bigl(0, \tfrac{1}{2}, \tfrac{1}{2}\bigr)$, $\bigl(\tfrac{1}{2}, 0, \tfrac{1}{2}\bigr)$, $\bigl(\tfrac{1}{2}, \tfrac{1}{2}, 0\bigr)$입니다. (5)의 오른쪽은
$$
0 - \tfrac{1}{2}\bigl(0 - \tfrac{1}{4}\bigr) + \tfrac{1}{2}\bigl(\tfrac{1}{4} - 0\bigr) = \tfrac{1}{4}
$$
입니다. 세 중점이 이루는 삼각형의 부호 있는 넓이는 원래의 $\tfrac{1}{4}$이고, 앞의 삼각형에서는 $21$입니다.
:::

:::counterexample[한 직선 위에 있는 세 점 0, 1, 2]
$A = 0$, $B = 1$, $C = 2$이면 $xA + yB + zC = y + 2z$는 언제나 실수이므로 $i$를 나타낼 수 없습니다. 게다가 $1 = 0A + 1B + 0C = \tfrac{1}{2}A + 0B + \tfrac{1}{2}C$처럼 한 점을 두 가지로 쓸 수 있습니다. (1)의 존재와 유일성에는 세 점이 한 직선 위에 있지 않다는 가정이 모두 필요합니다.
:::

:::counterexample[비의 합이 0 인 1 : 1 : −2]
$u = v = 1$, $w = -2$이면 $u + v + w = 0$이므로 (7)의 $K$는 정해지지 않습니다. 이때 $A + B - 2C$는 점이 아니라 방향으로 읽습니다. 직선 $y = x$($C$와 변 $AB$의 중점을 지나는 직선)는 $(p, q, r) = (1, -1, 0)$일 때의 직선이고 $pu + qv + rw = 0$이므로, (6)의 (ii)에 의해 $A + B - 2C$는 이 직선의 방향입니다.
:::

## 확인 질문

:::check[무게중심좌표가 $(2, -1, 0)$인 점은 어디에 있는가?]
$z = 0$이므로 직선 $AB$ 위에 있고 $2A - B = A - (B - A)$입니다. 반직선 $AB$의 맞은편 반직선에서 $A$까지의 거리가 $|A - B|$인 점입니다. $y < 0$이므로 직선 $CA$에 대해서는 $B$와 다른 쪽에 있습니다.
:::

:::check[세 좌표가 모두 음수인 점이 있는가?]
없습니다. 세 수의 합이 $1$이기 때문입니다. 그러므로 어떤 점도 세 직선 $BC$, $CA$, $AB$ 모두에서 마주 보는 꼭짓점과 다른 쪽에 있을 수는 없습니다.
:::
