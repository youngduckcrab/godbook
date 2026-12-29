---
title: 각의 이등분선
title_en: Angle Bisectors
aliases: [각의 이등분선 정리, 내각의 이등분선, 외각의 이등분선, 두 직선에서 같은 거리에 있는 점, 이등분선의 길이, angle bisector theorem, internal bisector, external bisector, equidistant from two lines, length of an angle bisector]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 한 꼭짓점에서의 각의 이등분선과 외각의 이등분선을 두 변의 단위 벡터의 합과 차로 정의한다. 이등분선이 맞은편 변을 나누는 비는 이웃한 두 변의 비와 같다. 두 직선에서 같은 거리에 있는 점 전체는 두 이등분선의 합집합이다. 이등분선의 길이를 세 변으로 적는 식도 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-field, modulus-of-complex-number, trigonometric-addition-formulas, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, parallel-lines-and-transversals, angle-sum-of-a-triangle, law-of-cosines]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, D Angle bisectors, 8.9 Classroom exercise, 8.11 Lemma, p.61–62, 8.12, 8.13 Exercise, p.62; E The equidistant property, 8.15 Proposition, p.62–63; 7 Parallel lines, F Apollonian circles, 7.28 Exercise, p.57; 20 Area, H The area method, p.175"
    checked: original
    note: "8.9 는 (1)의 (i), 8.11 은 (2)의 비, 8.12 는 외각의 이등분선에서 (2)에 짝이 되는 정리를 만들어 증명하라는 문제로 (3)에 해당하고, 8.15 는 (4)이다. 8.13 은 이등분선이 맞은편 변을 이등분하면 이등변삼각형임을 보이라는 문제로, 확인 질문 '이등분선이 맞은편 변의 중점을 지나면 삼각형은 어떤 모양인가?'와 같다. 출처는 8.11 을 꼭짓점 C 를 지나고 AB 와 평행한 직선이 이등분선과 만나는 점을 잡아 닮은 삼각형으로, 8.15 를 점을 두 직선에 대하여 반사하여 증명한다. 이 항목은 두 변의 단위 벡터의 합과 차로 계산한다. 20장 H 절은 8.11 을 넓이의 비로 다시 증명한다. 7.28 은 두 점까지의 거리의 비가 1 이 아닌 일정한 수인 점 전체가 원이라는 연습문제로, 반례 '거리의 비가 같지만 이등분선 위에 있지 않은 점'과 이어진다."
  - ref: planetmath-geometry
    loc: "bisectors theorem, 51A05-BisectorsTheorem.tex:34–38; proof of bisectors theorem, 51A05-ProofOfBisectorsTheorem.tex:30–44; proof of bisectors theorem, 51A05-ProofOfBisectorsTheorem1.tex:30–48; lengths of angle bisectors, 51M05-LengthsOfAngleBisectors.tex:47–71; angle bisector as locus, 51N20-AngleBisectorAsLocus.tex:50–67; harmonic division, 51N20-HarmonicDivision.tex:57–59"
    checked: original
    note: "앞의 두 항목은 (2)의 비를 두 삼각형의 넓이의 비로 증명한다. 51A05-ProofOfBisectorsTheorem1.tex 는 두 삼각형에 사인 법칙을 쓴다. 51M05-LengthsOfAngleBisectors.tex 의 식 w_a = √(bc[(b + c)² − a²])/(b + c) 는 (5)의 첫 식에서 제곱근을 취한 것이고, 출처는 나뉜 두 삼각형에 코사인 법칙을 써서 얻는다. 51N20-AngleBisectorAsLocus.tex 는 두 직선에서 같은 거리에 있는 점의 식을 부호 둘로 적고 두 이등분선이 수직이라고 덧붙인다. 51N20-HarmonicDivision.tex 는 각과 그 외각의 이등분선이 맞은편 변을 이웃한 두 변의 비로 안과 밖에서 나눈다는 것을 정리로 적고 증명은 적지 않는다. (2)와 (3)의 비이다."
  - ref: mathlib4-euclidean-geometry
    loc: "dist_orthogonalProjection_eq_iff_angle_eq, dist_orthogonalProjection_line_eq_iff_two_zsmul_oangle_eq, Mathlib/Geometry/Euclidean/Angle/Bisector.lean:72, 335"
    checked: original
    note: "두 직선(앞의 것은 두 아핀 부분공간)에 내린 수선의 발까지의 거리가 같은 것을 각의 등식과 동치로 진술한다. (4)와 같은 내용을 각의 말로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 직선, 선분, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 직선의 같은 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 무게중심좌표와 안쪽은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]], 수직과 점과 직선의 거리는 [[perpendicular-lines-and-feet|수직과 수선의 발]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]]의 것이다.

$ABC$는 삼각형이고 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, $\alpha = \angle_A(B, C)$이다.
$$
u = \frac{B - A}{c}, \qquad v = \frac{C - A}{b}
$$
라 하면 $|u| = |v| = 1$이고, $A$, $B$, $C$가 한 직선 위에 있지 않으므로 $u + v \ne 0$, $u - v \ne 0$이다. $A$를 지나고 방향이 $u + v$인 직선을 삼각형 $ABC$의 $A$에서의 **이등분선**(angle bisector), $A$를 지나고 방향이 $u - v$인 직선을 $A$에서의 **외각의 이등분선**(external bisector)이라 한다. $B$와 $C$에서도 글자를 바꾸어 같은 식으로 정한다. $B$와 $C$를 맞바꾸어도 두 직선은 그대로이다.

다음이 성립한다. $X$, $P$는 평면의 점이다.

1. (**각을 반으로 나눈다**)
   - (i) 두 이등분선은 $A$에서 수직으로 만난다.
   - (ii) $t > 0$이고 $X = A + t(u + v)$이면 $\angle_A(B, X) = \angle_A(X, C) = \alpha/2$이다. 거꾸로 $X$가 직선 $AB$의 $C$와 같은 쪽에 있고 $\angle_A(B, X) = \alpha/2$이면 $X = A + t(u + v)$인 $t > 0$이 있다.
   - (iii) $A$가 $C$와 $C^{*}$ 사이에 있다고 하자. $A$에서의 외각의 이등분선은 삼각형 $ABC^{*}$의 $A$에서의 이등분선이다. 따라서 $t > 0$이고 $X = A + t(u - v)$이면 $\angle_A(B, X) = \angle_A(X, C^{*}) = (\pi - \alpha)/2$이다.
2. (**각의 이등분선 정리**) $A$에서의 이등분선은 직선 $BC$와
   $$
   D = \frac{bB + cC}{b + c}
   $$
   에서만 만난다. $D$는 $B$와 $C$ 사이에 있고
   $$
   \begin{gathered}
   \frac{|D - B|}{|D - C|} = \frac{c}{b}, \\
   |D - B| = \frac{ac}{b + c}, \\
   |D - C| = \frac{ab}{b + c}
   \end{gathered}
   $$
   이다. $B$와 $C$ 사이에 있는 점 $X$에 대하여, $X = D$라는 것, $b|X - B| = c|X - C|$라는 것, $\angle_A(B, X) = \angle_A(X, C)$라는 것은 서로 동치이다.
3. (**외각의 이등분선**) $b \ne c$이면 $A$에서의 외각의 이등분선은 직선 $BC$와
   $$
   E = \frac{bB - cC}{b - c}
   $$
   에서만 만나고, $E$는 선분 $BC$에 속하지 않으며 $\dfrac{|E - B|}{|E - C|} = \dfrac{c}{b}$이다. $b = c$이면 외각의 이등분선은 직선 $BC$와 평행하고 만나지 않는다. 따라서 직선 $BC$의 점 $X$ 가운데 $b|X - B| = c|X - C|$인 것은 $b \ne c$이면 $D$와 $E$ 둘이고, $b = c$이면 $D$ 하나이다.
4. (**두 직선에서 같은 거리에 있는 점**) $P$의 무게중심좌표를 $(x, y, z)$라 하자. $A$에서의 이등분선은 $cy = bz$인 점 전체이고, 외각의 이등분선은 $cy = -bz$인 점 전체이다. $P$와 직선 $AB$의 거리가 $P$와 직선 $AC$의 거리와 같은 것은 정확히 $P$가 두 이등분선 가운데 하나 위에 있을 때이다. $P$가 삼각형 $ABC$의 안쪽에 있으면, 두 거리가 같은 것은 정확히 $P$가 $A$에서의 이등분선 위에 있을 때이다.
5. (**이등분선의 길이**) (2)의 $D$에 대하여
   $$
   \begin{aligned}
   &|A - D|^2 \\
   &\quad = bc\Bigl(1 - \frac{a^2}{(b + c)^2}\Bigr) \\
   &\quad = bc - |D - B|\,|D - C|
   \end{aligned}
   $$
   이고 $|A - D| = \dfrac{2bc}{b + c}\cos\dfrac{\alpha}{2}$이다.
:::

:::english
Points of the plane, lines, segments and "between" are as in "Segments and Rays in the Plane", directions of lines as in "Three Equations of a Line in the Plane", the same side of a line as in "Signed Area and the Two Sides of a Line", barycentric coordinates and the interior as in "Barycentric Coordinates with Respect to a Triangle", angles $\angle$ as in "Angles in the Plane", perpendicular lines and the distance from a point to a line as in "Perpendicular Lines and Feet of Perpendiculars", and parallel lines as in "Parallel Lines and Alternate Angles".

Let $ABC$ be a triangle with $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, $\alpha = \angle_A(B, C)$. Put
$$
u = \frac{B - A}{c}, \qquad v = \frac{C - A}{b}.
$$
Then $|u| = |v| = 1$, and since $A$, $B$, $C$ are not collinear, $u + v \ne 0$ and $u - v \ne 0$. The line through $A$ with direction $u + v$ is called the **bisector** of the triangle $ABC$ at $A$, and the line through $A$ with direction $u - v$ the **external bisector** at $A$. The bisectors at $B$ and $C$ are defined in the same way with the letters changed. Interchanging $B$ and $C$ does not change the two lines.

The following hold. Here $X$, $P$ are points of the plane.

1. (**They halve the angle**)
   - (i) The two bisectors meet at $A$ at a right angle.
   - (ii) If $t > 0$ and $X = A + t(u + v)$, then $\angle_A(B, X) = \angle_A(X, C) = \alpha/2$. Conversely, if $X$ is on the same side of the line $AB$ as $C$ and $\angle_A(B, X) = \alpha/2$, then $X = A + t(u + v)$ for some $t > 0$.
   - (iii) Let $A$ lie between $C$ and $C^{*}$. The external bisector at $A$ is the bisector of the triangle $ABC^{*}$ at $A$. Hence, if $t > 0$ and $X = A + t(u - v)$, then $\angle_A(B, X) = \angle_A(X, C^{*}) = (\pi - \alpha)/2$.
2. (**Angle bisector theorem**) The bisector at $A$ meets the line $BC$ only at
   $$
   D = \frac{bB + cC}{b + c}.
   $$
   The point $D$ lies between $B$ and $C$, and
   $$
   \begin{gathered}
   \frac{|D - B|}{|D - C|} = \frac{c}{b}, \\
   |D - B| = \frac{ac}{b + c}, \\
   |D - C| = \frac{ab}{b + c}.
   \end{gathered}
   $$
   For a point $X$ between $B$ and $C$, the statements $X = D$, $b|X - B| = c|X - C|$ and $\angle_A(B, X) = \angle_A(X, C)$ are equivalent.
3. (**The external bisector**) If $b \ne c$, the external bisector at $A$ meets the line $BC$ only at
   $$
   E = \frac{bB - cC}{b - c};
   $$
   the point $E$ does not belong to the segment $BC$, and $\dfrac{|E - B|}{|E - C|} = \dfrac{c}{b}$. If $b = c$, the external bisector is parallel to the line $BC$ and does not meet it. Hence the points $X$ of the line $BC$ with $b|X - B| = c|X - C|$ are the two points $D$ and $E$ if $b \ne c$, and only $D$ if $b = c$.
4. (**Points equidistant from two lines**) Let $(x, y, z)$ be the barycentric coordinates of $P$. The bisector at $A$ is the set of all points with $cy = bz$, and the external bisector is the set of all points with $cy = -bz$. The distance from $P$ to the line $AB$ equals the distance from $P$ to the line $AC$ if and only if $P$ is on one of the two bisectors. If $P$ is in the interior of the triangle $ABC$, the two distances are equal if and only if $P$ is on the bisector at $A$.
5. (**The length of the bisector**) For the point $D$ of (2),
   $$
   \begin{aligned}
   &|A - D|^2 \\
   &\quad = bc\Bigl(1 - \frac{a^2}{(b + c)^2}\Bigr) \\
   &\quad = bc - |D - B|\,|D - C|,
   \end{aligned}
   $$
   and $|A - D| = \dfrac{2bc}{b + c}\cos\dfrac{\alpha}{2}$.
:::

## 직관

길이가 같은 두 막대를 한 점 $A$에 묶고 벌려 봅시다. 두 막대를 두 변으로 하는 마름모를 그리면 대각선 하나가 두 막대 사이의 각을 똑같이 둘로 나눕니다. 벡터로 말하면 길이가 같은 두 벡터의 합이 그 대각선입니다. 그래서 변의 벡터를 먼저 길이 $1$로 맞춘 다음 더한 $u + v$를 이등분선의 방향으로 삼았습니다. 두 변의 길이가 다른데 맞추지 않고 더하면, 긴 변 쪽으로 기운 중선이 나옵니다.

마름모의 다른 대각선은 차 $u - v$입니다. 마름모의 두 대각선은 수직이므로 이등분선과 외각의 이등분선도 수직입니다.

(4)는 이등분선을 다른 눈으로 본 것입니다. 두 벽 사이의 모퉁이에서 양쪽 벽과 같은 거리를 지키며 걸어 나오면, 모퉁이의 각을 반으로 나누는 길을 걷게 됩니다. 종이로 접어 확인할 수도 있습니다. 두 변이 포개지도록 접으면 접힌 금이 이등분선이고, 금 위의 점에서 두 변까지의 거리는 포개져서 같습니다.

(2)의 비가 $c : b$인 까닭은 넓이로 보면 쉽습니다. 이등분선 위의 점 $D$는 두 변에서 같은 거리에 있으므로, 잘린 두 삼각형은 높이가 같고 밑변이 $c$와 $b$입니다. 한편 두 삼각형은 꼭짓점 $A$를 함께 쓰므로 넓이의 비는 $|D - B| : |D - C|$이기도 합니다.

## 증명

:::idea
$D - A$와 $E - A$를 $u$, $v$로 적으면 저마다 $u + v$와 $u - v$의 배수이다. 거리는 무게중심좌표의 크기에 비례하므로 같은 거리라는 조건은 $c|y| = b|z|$가 된다.
:::

:::hint[(1)의 (ii)]
$\operatorname{dot}(u, u + v)$와 $\operatorname{dot}(v, u + v)$를 견주어라.
:::

:::hint[(4)]
$P - A = ycu + zbv$이다. 이 벡터와 $u + v$의 행렬식 꼴을 계산하라.
:::

:::proof
아래에서 "각 (6)" 등은 [[angle-in-the-plane|평면의 각]], "꼴 (2)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "거리"는 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (3)이다. $\operatorname{crs}(u, v) = \operatorname{crs}(B - A, C - A)/(bc) \ne 0$이다.

**1의 증명.** (i) $\operatorname{dot}(u + v, u - v) = |u|^2 - |v|^2 = 0$이다.

(ii) $w = u + v$라 하자. $\operatorname{dot}(u, w) = 1 + \operatorname{dot}(u, v) = \operatorname{dot}(v, w)$이고 $|u| = |v|$이므로 각 (2)에 의해 $\angle_A(A + u, X)$와 $\angle_A(X, A + v)$는 코사인이 같아 서로 같다. 각 (3)의 (i)에 의해 이 둘은 $\angle_A(B, X)$와 $\angle_A(X, C)$이다. $X = A + \frac{t}{c}(B - A) + \frac{t}{b}(C - A)$이므로 각 (6)에 의해 두 각의 합은 $\alpha$이고, 저마다 $\alpha/2$이다. 이 식에서 $\operatorname{crs}(B - A, X - A)$는 $\operatorname{crs}(B - A, C - A)$의 양수배이므로 $X$는 직선 $AB$의 $C$와 같은 쪽에 있다. $0 < \alpha/2 < \pi$이므로 각 (8)에 의해, $C$와 같은 쪽에 있고 각이 $\alpha/2$인 점은 모두 $A$에서 시작하고 $A + w$를 지나는 반직선 위에 있다.

(iii) $C^{*} - A = -\lambda(C - A)$인 $\lambda > 0$이 있으므로 $\frac{C^{*} - A}{|C^{*} - A|} = -v$이다. 따라서 삼각형 $ABC^{*}$의 $A$에서의 이등분선의 방향은 $u - v$이다. 각 (7)에 의해 $\angle_A(B, C^{*}) = \pi - \alpha$이고 (ii)를 쓴다.

**2의 증명.**
$$
\begin{aligned}
D - A &= \frac{b(B - A) + c(C - A)}{b + c} \\
&= \frac{bc}{b + c}(u + v)
\end{aligned}
$$
이므로 $D$는 이등분선 위에 있다. $D = B + t(C - B)$이고 $t = \frac{c}{b + c}$이므로 $0 < t < 1$이고, $|D - B| = ta$, $|D - C| = (1 - t)a$이다. 직선 $BC$는 $A$를 지나지 않으므로 이등분선과 다른 직선이고 $D$에서만 만난다.

$X = B + t(C - B)$이고 $0 < t < 1$이라 하자. $b|X - B| = c|X - C|$는 $bt = c(1 - t)$, 곧 $t = \frac{c}{b + c}$와 같다. $X = D$이면 (1)의 (ii)에 의해 두 각이 같다. 거꾸로 두 각이 같으면 각 (6)에 의해 합이 $\alpha$이므로 저마다 $\alpha/2$이다. $X$는 직선 $AB$의 $C$와 같은 쪽에 있으므로([[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (7)) (1)의 (ii)에 의해 이등분선 위에 있고, 직선 $BC$ 위에도 있으므로 $X = D$이다.

**3의 증명.** $b \ne c$이면
$$
\begin{aligned}
E - A &= \frac{b(B - A) - c(C - A)}{b - c} \\
&= \frac{bc}{b - c}(u - v)
\end{aligned}
$$
이므로 $E$는 외각의 이등분선 위에 있다. $E = B + t(C - B)$이고 $t = \frac{-c}{b - c}$, $1 - t = \frac{b}{b - c}$이다. $t$와 $1 - t$의 부호가 반대이므로 $E$는 선분 $BC$에 속하지 않고, 거리의 비는 $|t|/|1 - t| = c/b$이다. 직선 $BC$는 $A$를 지나지 않으므로 두 직선은 $E$에서만 만난다. $b = c$이면 $u - v = \frac{B - C}{b}$이므로 두 직선은 평행하고, 서로 다르므로 만나지 않는다([[parallel-lines-and-transversals|평행선과 엇각]]의 (1)).

$X = B + t(C - B)$에서 $b|t| = c|1 - t|$인 것은 $bt = c(1 - t)$이거나 $bt = -c(1 - t)$인 것이다. 앞의 것은 $t = \frac{c}{b + c}$, 곧 $X = D$이다. 뒤의 것은 $(b - c)t = -c$이고, $b \ne c$이면 $X = E$, $b = c$이면 해가 없다.

**4의 증명.** $x = 1 - y - z$이므로 $P - A = y(B - A) + z(C - A) = ycu + zbv$이다. 꼴 (2)에 의해
$$
\begin{aligned}
&\operatorname{crs}(u + v, P - A) \\
&\quad = (bz - cy)\operatorname{crs}(u, v), \\
&\operatorname{crs}(u - v, P - A) \\
&\quad = (bz + cy)\operatorname{crs}(u, v)
\end{aligned}
$$
이므로 두 이등분선의 식을 얻는다([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (2)). $s_0 = |\operatorname{sa}(A, B, C)|$라 하자. [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 (1)에 의해 $|\operatorname{sa}(A, B, P)| = |z|s_0$이고 $|\operatorname{sa}(A, P, C)| = |y|s_0$이므로, 두 거리는
$$
\frac{2|z|s_0}{c}, \qquad \frac{2|y|s_0}{b}
$$
이다. 같은 것은 정확히 $b|z| = c|y|$, 곧 $cy = bz$이거나 $cy = -bz$일 때이다. $P$가 안쪽에 있으면 $y > 0$, $z > 0$이므로 뒤의 것은 성립하지 않는다.

**5의 증명.** (2)의 증명에서 $|A - D| = \frac{bc}{b + c}|u + v|$이고
$$
\begin{aligned}
|u + v|^2 &= 2 + 2\operatorname{dot}(u, v) \\
&= 2 + 2\cos\alpha
\end{aligned}
$$
이다. 코사인 법칙([[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (1))에 의해 이 값은 $\frac{(b + c)^2 - a^2}{bc}$이므로 첫 등식을 얻고, (2)에서 $|D - B|\,|D - C| = \frac{a^2bc}{(b + c)^2}$이므로 둘째 등식을 얻는다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $2 + 2\cos\alpha = 4(\cos\frac{\alpha}{2})^2$이고 $0 < \frac{\alpha}{2} < \frac{\pi}{2}$이므로 각 (1)에 의해 $\cos\frac{\alpha}{2} > \cos\frac{\pi}{2} = 0$이다. 따라서 $|u + v| = 2\cos\frac{\alpha}{2}$이다.
:::

## 예시와 반례

:::example[점 0, 14, 5 + 12i 의 삼각형의 꼭짓점 C 에서의 이등분선]
$A = 0$, $B = 14$, $C = 5 + 12i$이고 $a = 15$, $b = 13$입니다. $C$에서의 이등분선은 변 $AB$를 $b : a = 13 : 15$로 나누므로 $A$에서 $14 \cdot \frac{13}{28} = \frac{13}{2}$만큼 떨어진 점 $\frac{13}{2}$에서 만납니다. 길이의 제곱은 $13 \cdot 15 - \frac{13}{2} \cdot \frac{15}{2} = \frac{585}{4}$입니다. 좌표로 셈해도 $\bigl(\frac{3}{2}\bigr)^2 + 12^2 = \frac{585}{4}$로 같습니다. 외각의 이등분선은 직선 $AB$와 $\frac{aA - bB}{a - b} = -91$에서 만납니다. $91 : 105$는 다시 $13 : 15$입니다.
:::

:::example[두 좌표축의 이등분선]
$A = 0$, $B = 1$, $C = i$이면 $u + v = 1 + i$이고 $u - v = 1 - i$입니다. 가로축과 세로축에서 같은 거리에 있는 점 $x + yi$ ($x$, $y$는 실수)는 $|x| = |y|$인 점이고, 이것은 두 직선 $y = x$와 $y = -x$의 합집합입니다. $b = c$이므로 외각의 이등분선은 직선 $BC$와 평행합니다.
:::

:::counterexample[변의 벡터를 그대로 더한 방향]
$A = 0$, $B = 4$, $C = 3i$에서 $(B - A) + (C - A) = 4 + 3i$입니다. 이 방향의 직선은 $BC$의 중점 $2 + \frac{3}{2}i$를 지나는 중선이고, 각을 반으로 나누지 않습니다. 가로축과 이루는 각의 코사인이 $\frac{4}{5}$로 $\cos\frac{\pi}{4} = \frac{\sqrt{2}}{2}$와 다릅니다. 이등분선이 $BC$와 만나는 점은 $\frac{3 \cdot 4 + 4 \cdot 3i}{7} = \frac{12 + 12i}{7}$입니다.
:::

:::counterexample[거리의 비가 같지만 이등분선 위에 있지 않은 점]
위와 같이 $A = 0$, $B = 4$, $C = 3i$라 합시다. $b = 3$, $c = 4$이고 외각의 이등분선은 직선 $BC$와 $E = \frac{3 \cdot 4 - 4 \cdot 3i}{-1} = -12 + 12i$에서 만납니다. $|E - B| = 20$, $|E - C| = 15$이므로 비는 $4 : 3$입니다. (2)의 마지막 문장에서 $X$가 $B$와 $C$ 사이에 있다는 조건을 빼면 이런 점이 끼어듭니다.
:::

## 확인 질문

:::check[이등분선이 맞은편 변의 중점을 지나면 삼각형은 어떤 모양인가?]
$A$에서의 이등분선이라 하면 $|D - B| = |D - C|$이므로 (2)에서 $b = c$, 곧 이등변삼각형입니다.
:::

:::check[이등분선의 길이 $|A - D|$는 $b$와 $c$ 가운데 큰 쪽보다 길 수 있는가?]
없습니다. (5)에서 $|A - D|^2 < bc$이므로 $|A - D|$는 $b$와 $c$ 가운데 큰 쪽보다 짧습니다. 작은 쪽보다는 길 수 있습니다. $a = 6$, $b = 4$, $c = 7$이면 $|A - D|^2 = 28\bigl(1 - \frac{36}{121}\bigr)$은 약 $19.7$로 $16$보다 큽니다.
:::
