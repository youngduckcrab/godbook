---
title: 넓이와 비의 예
title_en: Examples on Areas and Ratios
aliases: [변의 삼등분점이 만드는 삼각형, 7분의 1 삼각형, 중선이 나누는 여섯 삼각형, 삼각함수 꼴의 체바 정리, one-seventh area triangle, trigonometric form of Ceva's theorem, six triangles cut by the medians]
kind: theorem
field: geometry
msc: ["51M04", "51N10"]
level: undergrad
summary: "앞의 정리들을 함께 쓰는 다섯 결과이다. 세 중선은 삼각형을 넓이가 같은 여섯 삼각형으로 나눈다. 세 변의 삼등분점으로 그은 세 직선이 이루는 삼각형의 넓이는 처음의 7분의 1 이다. 꼭짓점마다 두 변을 따라 같은 거리에 있는 세 점은 하나로 정해지고, 맞은편 꼭짓점과 이은 세 직선은 한 점에서 만난다. 체바 정리를 각의 사인으로 적는다."
requires: [real-number-arithmetic, order-properties-of-reals, absolute-value, complex-field, modulus-of-complex-number, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, plane-coordinate-examples, angle-in-the-plane, perpendicular-lines-and-feet, triangle-from-given-parts, law-of-sines, angle-bisector-theorem, area-of-a-triangle, menelaus-theorem, ceva-theorem]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "20 Area, H The area method, 20.23 Exercise, p.175, Hints, 20.23, p.195"
    checked: original
    note: "중선이 삼각형을 넓이가 같은 여섯 삼각형으로 나눈다는 연습문제이고 (1)의 (i)이다. 힌트는 세 중선이 한 점에서 만난다는 정리와 높이가 같은 삼각형의 넓이의 비를 여러 번 쓰라고 한다. 이 항목은 무게중심좌표로 셈한다."
  - ref: planetmath-geometry
    loc: "trigonometric version of Ceva's theorem, 51A05-TrigonometricVersionOfCevasTheorem.tex:43–52; proof of trigonometric version of Ceva's theorem, 51A05-ProofOfTrigonometricVersionOfCevasTheorem.tex:34–50"
    checked: original
    note: "세 사인의 비의 곱이 1 인 것과 세 직선이 한 점에서 만나는 것이 같다고 진술하고, 덧붙인 말에서 방향 있는 각을 쓰면 점이 변을 늘인 곳에 있어도 된다고 한다. 증명은 변을 나누는 비를 사인의 비로 적어 셋을 곱하는 것이고 (4)의 증명과 같다. (4)는 세 점이 변의 끝점이 아닌 점일 때만 말한다."
  - ref: planetmath-geometry
    loc: "some proofs for triangle theorems, 51-00-SomeProofsForTriangleTheorems.tex:52–69; incircle, 51M99-Incircle.tex:43–44"
    checked: original
    note: "내접원의 중심에서 삼각형을 셋으로 나누어 넓이를 rc/2 + ra/2 + rb/2 로 더하는 증명이다. (5)는 r = 4 인 삼각형에서 이 덧셈을 수로 한 것이다. incircle 항목은 r = 2A/(x + y + z) 를 세 변의 식으로도 적는다."
  - ref: planetmath-geometry
    loc: "Gergonne point, 51-00-GergonnePoint.tex:37; medial triangle, 51-00-MedialTriangle.tex:31–41"
    checked: original
    note: "앞의 항목은 내접원이 세 변과 접하는 점을 맞은편 꼭짓점과 이은 세 직선이 한 점에서 만난다고 적고 그 점을 Gergonne point 라 한다. (3)은 세 점을 원 없이 꼭짓점까지의 거리로 정한다. 뒤의 항목은 세 변의 중점이 이루는 삼각형을 medial triangle 이라 하고, (1)의 (ii)의 삼각형이 이것이다."
  - ref: petrunin-euclidean-plane
    loc: "20 Area, G Triangles, 20.18 Exercise, p.173, Hints, 20.18, p.195; 8 Triangle geometry, C Medians and centroid, 8.6 Theorem, p.60; F The incenter, 8.17 Exercise, p.64"
    checked: original
    note: "넓이가 반둘레와 내접원의 반지름의 곱임을 보이라는 연습문제이고, 힌트는 내접원의 중심에서 삼각형을 셋으로 나눈다. (5)는 세 거리가 모두 4 인 점에서 이 셈을 수로 한 것이다. 8.6 은 세 중선이 한 점에서 만난다는 정리로, 그 점이 (1)의 G 이다. 8.17 은 내접원이 AC, AB 와 접하는 점 Y, Z 에 대하여 AY = AZ = ½(AB + AC − BC) 임을 보이라는 연습문제이고, 이 값이 (3)의 s − a 이다."
  - ref: mathlib4-euclidean-geometry
    loc: "Affine.Simplex.volume_eq_inradius_mul, Mathlib/Geometry/Euclidean/Volume/Incenter.lean:104"
    checked: original
    note: "n 차원 단체의 부피가 내접구의 반지름과 면들의 부피의 합의 곱을 n 으로 나눈 것이라는 정리이다. n = 2 이면 (5)에서 수로 한 덧셈의 일반 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 중점, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 부호 있는 넓이 $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형과 그 안쪽은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 삼각형의 넓이는 [[area-of-a-triangle|삼각형의 넓이]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]], 점과 직선의 거리는 [[perpendicular-lines-and-feet|수직과 수선의 발]], 반둘레는 [[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 것이다.

$ABC$는 삼각형이고 $S$는 그 넓이, $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, $s = \frac{a + b + c}{2}$이다. 다음이 성립한다.

1. (**중선으로 나누기**) $L$, $M$, $N$이 차례로 $B$와 $C$, $C$와 $A$, $A$와 $B$의 중점이고 $G = \frac{A + B + C}{3}$이라 하자.
   - (i) 여섯 삼각형 $GBL$, $GLC$, $GCM$, $GMA$, $GAN$, $GNB$의 넓이는 모두 $\frac{1}{6}S$이다.
   - (ii) 삼각형 $LMN$의 넓이는 $\frac{1}{4}S$이다.
2. (**같은 비로 나눈 세 점**) $t$가 실수이고
   $$
   \begin{aligned}
   A' &= (1 - t)B + tC, \\
   B' &= (1 - t)C + tA, \\
   C' &= (1 - t)A + tB
   \end{aligned}
   $$
   라 하자. 또 $\delta = 1 - t + t^2$으로 둔다. $\delta > 0$이고, 세 직선 $AA'$, $BB'$, $CC'$ 가운데 어느 둘도 정확히 한 점에서 만난다. $AA'$과 $BB'$이 만나는 점을 $X$, $BB'$과 $CC'$이 만나는 점을 $Y$, $CC'$과 $AA'$이 만나는 점을 $Z$라 하면
   $$
   \begin{aligned}
   &|\operatorname{sa}(X, Y, Z)| \\
   &\quad = \frac{(1 - 2t)^2}{\delta}\,S, \\
   &|\operatorname{sa}(A', B', C')| \\
   &\quad = (1 - 3t + 3t^2)\,S
   \end{aligned}
   $$
   이다. 특히 $t = \frac{1}{3}$이면 삼각형 $XYZ$의 넓이는 $\frac{1}{7}S$이고 삼각형 $A'B'C'$의 넓이는 $\frac{1}{3}S$이다. $X = Y = Z$인 것은 정확히 $t = \frac{1}{2}$일 때이다.
3. (**꼭짓점마다 같은 거리에 있는 세 점**) $A'$은 $B$와 $C$, $B'$은 $C$와 $A$, $C'$은 $A$와 $B$ 사이에 있고
   $$
   \begin{gathered}
   |A - B'| = |A - C'|, \\
   |B - C'| = |B - A'|, \\
   |C - A'| = |C - B'|
   \end{gathered}
   $$
   인 세 점 $A'$, $B'$, $C'$은 정확히 한 벌 있다. 세 거리는 차례로 $s - a$, $s - b$, $s - c$이다. 세 직선 $AA'$, $BB'$, $CC'$은 한 점에서 만나고, 그 점은 삼각형 $ABC$의 안쪽에 있으며, 그 무게중심좌표는
   $$
   \begin{gathered}
   (s - b)(s - c), \\
   (s - c)(s - a), \\
   (s - a)(s - b)
   \end{gathered}
   $$
   를 세 수의 합으로 나눈 것이다.
4. (**사인으로 쓴 체바 정리**) $A'$이 $B$와 $C$, $B'$이 $C$와 $A$, $C'$이 $A$와 $B$ 사이에 있다고 하자. 세 직선 $AA'$, $BB'$, $CC'$이 한 점을 함께 지나는 것은 정확히
   $$
   \begin{aligned}
   &\sin\angle_A(B, A') \\
   &\qquad \cdot \sin\angle_B(C, B') \\
   &\qquad \cdot \sin\angle_C(A, C') \\
   &\quad = \sin\angle_A(A', C) \\
   &\qquad \cdot \sin\angle_B(B', A) \\
   &\qquad \cdot \sin\angle_C(C', B)
   \end{aligned}
   $$
   일 때이다.
5. (**변이 13, 14, 15인 삼각형의 한 점**) $A = 0$, $B = 14$, $C = 5 + 12i$이고 $P = 6 + 4i$이면 $P$는 삼각형 $ABC$의 안쪽에 있고, 세 직선 $BC$, $CA$, $AB$까지의 거리는 모두 $4$이다. 삼각형 $PBC$, $PCA$, $PAB$의 넓이는 차례로 $30$, $26$, $28$이고 합은 $84$이다.
:::

:::english
Points of the plane, midpoints and "between" are as in "Segments and Rays in the Plane", the signed area $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", triangles and their interiors as in "Barycentric Coordinates with Respect to a Triangle", the area of a triangle as in "The Area of a Triangle", angles $\angle$ as in "Angles in the Plane", the distance from a point to a line as in "Perpendicular Lines and Feet of Perpendiculars", and the semiperimeter as in "Triangles with Given Sides and Angles".

Let $ABC$ be a triangle, $S$ its area, $a = |B - C|$, $b = |C - A|$, $c = |A - B|$ and $s = \frac{a + b + c}{2}$. The following hold.

1. (**Division by the medians**) Let $L$, $M$, $N$ be the midpoints of $B$ and $C$, of $C$ and $A$, and of $A$ and $B$ respectively, and let $G = \frac{A + B + C}{3}$.
   - (i) The six triangles $GBL$, $GLC$, $GCM$, $GMA$, $GAN$, $GNB$ all have area $\frac{1}{6}S$.
   - (ii) The triangle $LMN$ has area $\frac{1}{4}S$.
2. (**Three points dividing the sides in the same ratio**) Let $t$ be a real number,
   $$
   \begin{aligned}
   A' &= (1 - t)B + tC, \\
   B' &= (1 - t)C + tA, \\
   C' &= (1 - t)A + tB,
   \end{aligned}
   $$
   and put $\delta = 1 - t + t^2$. Then $\delta > 0$, and any two of the three lines $AA'$, $BB'$, $CC'$ meet in exactly one point. If $X$ is the common point of $AA'$ and $BB'$, $Y$ that of $BB'$ and $CC'$, and $Z$ that of $CC'$ and $AA'$, then
   $$
   \begin{aligned}
   &|\operatorname{sa}(X, Y, Z)| \\
   &\quad = \frac{(1 - 2t)^2}{\delta}\,S, \\
   &|\operatorname{sa}(A', B', C')| \\
   &\quad = (1 - 3t + 3t^2)\,S.
   \end{aligned}
   $$
   In particular, if $t = \frac{1}{3}$, then the triangle $XYZ$ has area $\frac{1}{7}S$ and the triangle $A'B'C'$ has area $\frac{1}{3}S$. We have $X = Y = Z$ precisely when $t = \frac{1}{2}$.
3. (**Three points at equal distances from the vertices**) There is exactly one triple of points $A'$, $B'$, $C'$ such that $A'$ is between $B$ and $C$, $B'$ is between $C$ and $A$, $C'$ is between $A$ and $B$, and
   $$
   \begin{gathered}
   |A - B'| = |A - C'|, \\
   |B - C'| = |B - A'|, \\
   |C - A'| = |C - B'|.
   \end{gathered}
   $$
   The three distances are $s - a$, $s - b$, $s - c$ respectively. The three lines $AA'$, $BB'$, $CC'$ meet in one point, which lies in the interior of the triangle $ABC$, and its barycentric coordinates are
   $$
   \begin{gathered}
   (s - b)(s - c), \\
   (s - c)(s - a), \\
   (s - a)(s - b)
   \end{gathered}
   $$
   divided by the sum of these three numbers.
4. (**Ceva's theorem in terms of sines**) Suppose $A'$ is between $B$ and $C$, $B'$ is between $C$ and $A$, and $C'$ is between $A$ and $B$. The three lines $AA'$, $BB'$, $CC'$ pass through a common point precisely when
   $$
   \begin{aligned}
   &\sin\angle_A(B, A') \\
   &\qquad \cdot \sin\angle_B(C, B') \\
   &\qquad \cdot \sin\angle_C(A, C') \\
   &\quad = \sin\angle_A(A', C) \\
   &\qquad \cdot \sin\angle_B(B', A) \\
   &\qquad \cdot \sin\angle_C(C', B).
   \end{aligned}
   $$
5. (**A point of the triangle with sides 13, 14, 15**) If $A = 0$, $B = 14$, $C = 5 + 12i$ and $P = 6 + 4i$, then $P$ is in the interior of the triangle $ABC$, and its distances to the three lines $BC$, $CA$, $AB$ are all $4$. The areas of the triangles $PBC$, $PCA$, $PAB$ are $30$, $26$, $28$ respectively, with sum $84$.
:::

## 직관

피자를 자르는 일로 생각해 봅시다. 삼각형 모양의 피자를 여섯 사람이 똑같이 나누려면 세 꼭짓점에서 맞은편 변의 한가운데로 칼질을 세 번 하면 됩니다. 조각들의 모양은 대개 서로 다르지만 넓이는 모두 같습니다. 이것이 (1)입니다.

이번에는 칼질을 한가운데가 아니라 변의 삼분의 일 되는 자리로 해 봅시다. 세 칼자국은 이제 한 점에서 만나지 않고 가운데에 작은 삼각형을 남깁니다. 어떤 삼각형에서 시작해도 가운데 조각은 정확히 전체의 7분의 1입니다. (2)의 식에서 $t$를 $\frac{1}{2}$로 가까이 옮기면 $(1 - 2t)^2$이 작아지면서 가운데 조각이 줄어들고, $t = \frac{1}{2}$에서 한 점이 됩니다.

(3)은 끈으로 해 볼 수 있습니다. $A$에서 두 변을 따라 같은 길이를 재고, $B$와 $C$에서도 그렇게 하여, 이웃한 두 표시가 변마다 꼭 맞닿게 합니다. 맞닿게 하는 길이는 한 가지뿐이고 그것이 $s - a$, $s - b$, $s - c$입니다. 이 세 자리를 맞은편 꼭짓점과 이은 직선도 한 점에서 만납니다.

(4)는 자 대신 각도기를 쓰는 체바 정리입니다. 꼭짓점마다 직선이 각을 어떻게 나누는지만 재면 세 직선이 한 점에서 만나는지 알 수 있습니다.

## 증명

:::idea
점들의 무게중심좌표를 구하면 넓이의 비는 좌표의 식으로 셈해진다. (3)과 (4)는 [[ceva-theorem|체바 정리]]의 거리로 쓴 꼴에 값을 넣는다.
:::

:::hint[(2)]
$X$의 무게중심좌표 $(p, q, r)$은 $tq = (1 - t)r$과 $tr = (1 - t)p$, $p + q + r = 1$을 만족한다. $Y$와 $Z$는 글자를 돌려서 얻는다.
:::

:::hint[(4)]
[[law-of-sines|사인 법칙]]의 (5)로 변을 나누는 세 비를 적어 모두 곱하라.
:::

:::proof
아래에서 "좌표 (1)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], "체바 (1)" 등은 [[ceva-theorem|체바 정리]], "넓이 (4)"는 [[area-of-a-triangle|삼각형의 넓이]]의 번호이다.

**1의 증명.** (i) $G$의 무게중심좌표는 $\bigl(\frac{1}{3}, \frac{1}{3}, \frac{1}{3}\bigr)$이므로 넓이 (4)에 의해 $\operatorname{sa}(G, B, C)$, $\operatorname{sa}(G, C, A)$, $\operatorname{sa}(G, A, B)$의 크기는 모두 $\frac{1}{3}S$이다. $L$은 $B$와 $C$의 중점이므로 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (4)와 $\operatorname{sa}(G, B, B) = \operatorname{sa}(G, C, C) = 0$에 의해 $\operatorname{sa}(G, B, L) = \operatorname{sa}(G, L, C) = \frac{1}{2}\operatorname{sa}(G, B, C)$이다. 따라서 $GBL$과 $GLC$의 넓이는 $\frac{1}{6}S$이다. 다른 네 삼각형도 같다.

(ii) $L$, $M$, $N$은 [[menelaus-theorem|메넬라오스 정리]]의 (1)에서 $x = y = z = \frac{1}{2}$인 세 점이므로 $\operatorname{sa}(L, M, N) = \bigl(\frac{1}{8} + \frac{1}{8}\bigr)\operatorname{sa}(A, B, C)$이다.

**2의 증명.** $\delta = \bigl(t - \frac{1}{2}\bigr)^2 + \frac{3}{4} > 0$이다. $u = 1 - t$로 두면 $\delta = t + u^2 = u + t^2 = t^2 + tu + u^2$이다. 점의 무게중심좌표를 $(p, q, r)$로 쓰면, 체바 (1)에 의해 세 직선 $AA'$, $BB'$, $CC'$은 저마다 $tq = ur$, $tr = up$, $tp = uq$인 점 전체이다.

$tq = ur$이고 $tr = up$이면 $p + q + r = 1$이므로
$$
\begin{aligned}
t^2 &= t^2p + t \cdot tq + t \cdot tr \\
&= t^2p + u \cdot tr + tup \\
&= (t^2 + u^2 + tu)p = \delta p, \\
u^2 &= u \cdot up + u^2q + u \cdot ur \\
&= t \cdot ur + u^2q + utq \\
&= (t^2 + u^2 + tu)q = \delta q
\end{aligned}
$$
이고, 따라서 $r = 1 - p - q = \dfrac{tu}{\delta}$이다. 거꾸로 $(p, q, r) = \frac{1}{\delta}(t^2, u^2, tu)$는 합이 $1$이고 두 식을 만족한다. 그러므로 $AA'$과 $BB'$은 정확히 한 점
$$
X = \frac{1}{\delta}(t^2A + u^2B + tuC)
$$
에서 만난다. 삼각형 $BCA$와 세 점 $B'$, $C'$, $A'$에 같은 말을 쓰면 $BB'$과 $CC'$은 $Y = \frac{1}{\delta}(t^2B + u^2C + tuA)$에서만, 한 번 더 돌리면 $CC'$과 $AA'$은 $Z = \frac{1}{\delta}(t^2C + u^2A + tuB)$에서만 만난다. 삼각형 $ABC$에 대한 $Y$, $Z$의 무게중심좌표는 $\frac{1}{\delta}(tu, t^2, u^2)$, $\frac{1}{\delta}(u^2, tu, t^2)$이다. 좌표 (5)에 의해 $\operatorname{sa}(X, Y, Z)/\operatorname{sa}(A, B, C)$는 $\dfrac{1}{\delta^3}$과
$$
\begin{aligned}
&t^2(t^4 - tu^3) - u^2(t^3u - u^4) \\
&\qquad + tu(t^2u^2 - t^2u^2) \\
&\quad = t^6 - 2t^3u^3 + u^6 \\
&\quad = (t^3 - u^3)^2
\end{aligned}
$$
의 곱이다. $t^3 - u^3 = (t - u)(t^2 + tu + u^2) = (2t - 1)\delta$이므로 비는 $\dfrac{(1 - 2t)^2}{\delta}$이고, 이것은 $0$ 이상이다.

메넬라오스 정리의 (1)에 의해 $\operatorname{sa}(A', B', C')/\operatorname{sa}(A, B, C) = t^3 + u^3 = 1 - 3tu = 1 - 3t + 3t^2$이고, 이것은 $3\bigl(t - \frac{1}{2}\bigr)^2 + \frac{1}{4} > 0$이다. $t = \frac{1}{3}$이면 $\delta = \frac{7}{9}$이므로 두 비는 $\frac{1}{9} \cdot \frac{9}{7} = \frac{1}{7}$과 $1 - 1 + \frac{1}{3} = \frac{1}{3}$이다. $t = \frac{1}{2}$이면 $t = u$이므로 세 점의 좌표가 같고 $X = Y = Z$이다. $X = Y = Z$이면 $\operatorname{sa}(X, Y, Z) = 0$이므로 $t = \frac{1}{2}$이다.

**3의 증명.** 그런 세 점이 있다고 하고 세 거리를 차례로 $u$, $v$, $w$라 하자. $A'$이 $B$와 $C$ 사이에 있으므로 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)에 의해 $v + w = a$이고, 마찬가지로 $w + u = b$, $u + v = c$이다. 셋을 더하면 $u + v + w = s$이므로 $u = s - a$, $v = s - b$, $w = s - c$이다. 점 $A'$은 $B$와 $C$ 사이에 있으면서 $B$까지의 거리가 $s - b$인 점이므로 하나로 정해진다. $B'$, $C'$도 같다.

거꾸로 [[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (5)에 의해 $s - a$, $s - b$, $s - c$는 양수이고 $(s - b) + (s - c) = a$ 등이 성립한다. 그러므로
$$
\begin{aligned}
x &= \frac{s - b}{a}, \quad y = \frac{s - c}{b}, \\
z &= \frac{s - a}{c}
\end{aligned}
$$
는 $0$과 $1$ 사이의 수이고, $A' = (1 - x)B + xC$, $B' = (1 - y)C + yA$, $C' = (1 - z)A + zB$가 조건을 만족한다. 이때 $1 - x = \frac{s - c}{a}$, $1 - y = \frac{s - a}{b}$, $1 - z = \frac{s - b}{c}$이므로 $xyz$와 $(1 - x)(1 - y)(1 - z)$는 모두 $\dfrac{(s - a)(s - b)(s - c)}{abc}$이다. 체바 (4)에 의해 세 직선은 한 점을 함께 지나고 그 점은 안쪽에 있으며, 체바 (2)에 의해 그런 점은 하나뿐이다. 그 점의 무게중심좌표를 $(p, q, r)$이라 하면 체바 (1)에 의해 $(s - b)q = (s - c)r$이고 $(s - c)r = (s - a)p$이다. 이 같은 값을 $k$라 하면 $p = \frac{k}{s - a}$, $q = \frac{k}{s - b}$, $r = \frac{k}{s - c}$이고, 세 수는 $(s - b)(s - c)$, $(s - c)(s - a)$, $(s - a)(s - b)$에 같은 수를 곱한 것이다. 합이 $1$이므로 진술의 값이 된다.

**4의 증명.** [[law-of-sines|사인 법칙]]의 (5)를 세 꼭짓점에서 쓰면
$$
\begin{aligned}
\frac{|A' - B|}{|A' - C|} &= \frac{c\sin\angle_A(B, A')}{b\sin\angle_A(A', C)}, \\
\frac{|B' - C|}{|B' - A|} &= \frac{a\sin\angle_B(C, B')}{c\sin\angle_B(B', A)}, \\
\frac{|C' - A|}{|C' - B|} &= \frac{b\sin\angle_C(A, C')}{a\sin\angle_C(C', B)}
\end{aligned}
$$
이다. 세 점이 변의 끝점이 아니므로 분모와 분자는 모두 양수이다. 셋을 곱하면 $a$, $b$, $c$가 지워진다. 따라서 왼쪽의 곱이 $1$인 것은 정확히 진술의 사인의 식이 성립할 때이다. 왼쪽의 곱이 $1$이라는 것은 체바 (4)의 (iii)이고, 그것은 세 직선이 한 점을 함께 지난다는 말과 같다.

**5의 증명.** [[plane-coordinate-examples|좌표로 하는 계산의 예]]의 (1)에 의해 $a = 15$, $b = 13$, $c = 14$이고 $S = 84$이다. 그 항목의 (3)은 $P$의 무게중심좌표를 실수부와 허수부로 적은 식이다. 실수부 $6$과 허수부 $4$를 넣으면 $P$의 무게중심좌표는
$$
\begin{gathered}
\frac{56 - 24 - 12}{56} = \frac{5}{14}, \\
\frac{72 - 20}{168} = \frac{13}{42}, \\
\frac{4}{12} = \frac{1}{3}
\end{gathered}
$$
이다. 모두 양수이므로 $P$는 안쪽에 있다. 넓이 (4)에 의해 세 넓이는 $84$에 이 수들을 곱한 $30$, $26$, $28$이고, 세 거리는 $\frac{60}{15}$, $\frac{52}{13}$, $\frac{56}{14}$로 모두 $4$이다.
:::

## 예시와 반례

:::example[7분의 1을 좌표로 확인하기]
$A = 0$, $B = 3$, $C = 3i$이면 넓이는 $\frac{9}{2}$입니다. $t = \frac{1}{3}$일 때 $A' = 2 + i$, $B' = 2i$, $C' = 1$이고, (2)의 식에서
$$
\begin{gathered}
X = \frac{12 + 6i}{7}, \quad Y = \frac{3 + 12i}{7}, \\
Z = \frac{6 + 3i}{7}
\end{gathered}
$$
입니다. $X - Z = \frac{1}{7}(6 + 3i)$, $Y - Z = \frac{1}{7}(-3 + 9i)$이므로 넓이는 $\frac{1}{2} \cdot \frac{54 + 9}{49} = \frac{9}{14}$이고, $\frac{9}{2}$의 7분의 1입니다.
:::

:::example[변이 13, 14, 15인 삼각형의 세 점]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $s = 21$이고 $s - a = 6$, $s - b = 8$, $s - c = 7$입니다. (3)의 세 점은 $A$에서 $6$, $B$에서 $8$, $C$에서 $7$만큼 떨어져 있습니다. 변 $AB$의 점은 $C' = 6$입니다. 세 직선이 만나는 점의 좌표는 $56$, $42$, $48$의 비, 곧 $28 : 21 : 24$이고 그 점은 $\frac{21 \cdot 14 + 24(5 + 12i)}{73} = \frac{414 + 288i}{73}$입니다. (5)의 점 $6 + 4i$는 이 점이 아닙니다.
:::

:::counterexample[각을 삼등분한 세 직선]
정삼각형의 꼭짓점마다 직선이 각 $\frac{\pi}{3}$을 $\frac{\pi}{9}$와 $\frac{2\pi}{9}$로 나누되, $\angle_A(B, A') = \angle_B(C, B') = \angle_C(A, C') = \frac{\pi}{9}$라 합시다. (4)의 식의 왼쪽은 $\bigl(\sin\frac{\pi}{9}\bigr)^3$, 오른쪽은 $\bigl(\sin\frac{2\pi}{9}\bigr)^3$이고 두 값은 다릅니다. 세 직선은 한 점에서 만나지 않습니다. 직선마다 같은 방법으로 그었다고 해서 한 점에서 만나는 것은 아닙니다.
:::

## 확인 질문

:::check[(2)에서 $t = 0$이거나 $t = 1$이면 삼각형 $XYZ$는 무엇인가?]
삼각형 $ABC$와 꼭짓점이 같습니다. $t = 0$이면 $A' = B$, $B' = C$, $C' = A$이므로 세 직선은 세 변을 품는 직선 $AB$, $BC$, $CA$이고, $X = B$, $Y = C$, $Z = A$입니다. $\delta = 1$이므로 (2)의 식에서도 넓이는 $S$입니다. $t = 1$이면 $X = A$, $Y = B$, $Z = C$입니다.
:::

:::check[(4)로 세 이등분선이 한 점에서 만난다는 것을 보일 수 있는가?]
그렇습니다. [[angle-bisector-theorem|각의 이등분선]]의 (2)에 의해 꼭짓점마다 이등분선은 맞은편 변과 끝점이 아닌 점에서 만나고, 그 점은 각을 반으로 나눕니다. 그러면 (4)의 식에서 꼭짓점마다 왼쪽과 오른쪽의 사인이 같으므로 두 곱이 같습니다.
:::
