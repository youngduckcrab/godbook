---
title: 구점원
title_en: The Nine-Point Circle
aliases: [오일러 원, 포이어바흐 원, 아홉 점 원, 구점원의 중심, nine-point circle, Euler circle, Feuerbach circle, nine-point center, medial triangle]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 세 변의 중점, 세 높이선의 발, 꼭짓점과 수심의 중점 셋은 모두 한 원 위에 있다. 이 원의 중심은 외심과 수심의 중점이고 반지름은 외접원의 반지름의 절반이다. 외접원을 수심을 중심으로 절반으로 줄이면 이 원이 된다는 것으로 증명하고, 아홉 점이 겹치는 경우를 따진다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, modulus-of-complex-number, lines-and-circles-through-points, segments-and-rays-in-the-plane, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, reflection-in-a-line, triangle-congruence, isosceles-triangle, similarity-of-the-plane, line-and-circle, circumcircle-of-a-triangle, euler-line]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "nine-point circle, 51-00-NinepointCircle.tex:44–66; Euler line, 51-00-EulerLine.tex:43; medial triangle, 51-00-MedialTriangle.tex:31–41"
    checked: original
    note: "첫째 항목은 세 높이의 발을 지나는 원이 변의 중점과 꼭짓점과 수심의 중점을 지난다는 것, 반지름이 R/2 이고 중심이 수심과 외심의 중점이라는 것을 증명 없이 적는다. (1)이다. 성질 5 는 한 원에 내접하고 수심이 같은 삼각형들의 구점원이 같다는 것으로 확인 질문 '외접원과 수심이 같은 두 삼각형의 구점원은 같은가?'의 내용이다. 같은 항목은 변의 중점에 관한 부분을 오일러가, 꼭짓점과 수심의 중점에 관한 부분을 포이어바흐가 보였다고 적는다. 둘째 항목은 구점원의 중심이 오일러 직선 위에 있고 수심과 외심의 중점이라고 적는다. (5)이다. 셋째 항목은 변의 중점으로 만든 삼각형의 외접원을 medial circle 이라 부르며, (3)에 의해 이 원이 구점원이다."
  - ref: mathlib4-euclidean-geometry
    loc: "ninePointCircle, faceOppositeCentroid_mem_ninePointCircle, ninePointCircle_eq_circumsphere_medial, isDiameter_ninePointCircle, eulerPoint_mem_ninePointCircle, altitudeFoot_mem_ninePointCircle, dist_ninePointCircle_center_sq, Mathlib/Geometry/Euclidean/NinePointCircle.lean:54, 107, 118, 208, 214, 234, 248"
    checked: original
    note: "단체에 대하여 정의하는데, 삼각형이면 중심은 외심에서 무게중심 쪽으로 3/2 배 간 점이고 반지름은 R/2 이다. 아홉 점이 그 위에 있음을 증명한다. 넷째는 변의 중점과, 맞은편 꼭짓점과 수심의 중점이 지름의 두 끝이라는 것으로 (2)에 해당한다. 높이의 발은 지름을 본 각이 직각이라는 것으로 다룬다. 마지막은 꼭짓점과 구점원의 중심의 거리의 제곱이 (R² + b² + c² − a²)/4 라는 식이다."
  - ref: hol-light-plane-geometry
    loc: "NINE_POINT_CIRCLE_1, NINE_POINT_CIRCLE_2, 100/feuerbach.ml:160, 187"
    checked: original
    note: "세 변의 중점에서 같은 거리에 있는 점을 중심으로 잡고, 나머지 여섯 점까지의 거리도 같음을 좌표의 다항식 계산으로 확인한다."
  - ref: hofbauer-feuerbach
    loc: "p.1"
    checked: original
    note: "외심을 원점으로 한 벡터로 구점원의 중심이 세 꼭짓점의 합의 절반이고 반지름이 R/2 임을 세 변의 중점까지의 거리로 확인한다."
  - ref: scheer-feuerbach
    loc: "1 Notation and Background, p.1; 3 Distances from N to the Vertices, Theorem 3, p.4"
    checked: original
    note: "배경 지식에서 구점원의 중심을 수심과 외심의 중점으로 두고, 이 원이 세 변의 중점과 세 높이의 발을 지난다고 적는다. (1)이다. Theorem 3 은 꼭짓점 A 와 이 중심의 거리의 네 배 한 제곱이 R² − a² + b² + c² 라는 식이다."
  - ref: petrunin-euclidean-plane
    loc: "Hints, 8.8, p.183"
    checked: original
    note: "무게중심을 중심으로 하고 배율이 −1/2 인 중심 닮음이 삼각형을 변의 중점으로 만든 삼각형으로 옮긴다는 것으로 오일러 직선을 얻는다. (4)의 둘째 중심 닮음이 이것이고, 이 항목은 외접원의 상을 본다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
평면의 점, 중점, 끝점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 직각은 [[angle-in-the-plane|평면의 각]], 수선의 발은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 중심 닮음 $\operatorname{dil}_{P,k}$는 [[similarity-of-the-plane|평면의 닮음사상]], 접선과 지름은 [[line-and-circle|직선과 원, 접선]], 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]]의 것이다.

$ABC$는 삼각형이고 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$이며, $\alpha$는 $A$에서의 각이다([[triangle-congruence|삼각형의 합동]]). $O$는 외심, $R$은 외접원의 반지름이고([[circumcircle-of-a-triangle|삼각형의 외접원]]), $G$는 무게중심, $H$는 수심이다([[euler-line|무게중심과 수심, 오일러 직선]]). 다음 아홉 점을 생각한다.

- $M_A$, $M_B$, $M_C$는 차례로 $B$와 $C$, $C$와 $A$, $A$와 $B$의 중점이다.
- $F_A$는 $A$에서 직선 $BC$에, $F_B$는 $B$에서 직선 $CA$에, $F_C$는 $C$에서 직선 $AB$에 내린 수선의 발이다.
- $H_A$, $H_B$, $H_C$는 차례로 $A$와 $H$, $B$와 $H$, $C$와 $H$의 중점이다. $A = H$이면 $H_A = A$이다.

다음이 성립한다.

1. (**구점원**) 중심이
   $$
   N = \frac{O + H}{2} = \frac{A + B + C - O}{2}
   $$
   이고 반지름이 $\dfrac{R}{2}$인 원은 위의 아홉 점을 모두 지난다. 이 원을 삼각형 $ABC$의 **구점원**(nine-point circle)이라 한다.
2. (**지름의 두 끝**) $H_A - M_A = A - O$이고, $M_A$와 $H_A$는 구점원의 한 지름의 두 끝점이다. $B$와 $C$에서도 같다.
3. (**변의 중점으로 만든 삼각형**) $M_AM_BM_C$는 삼각형이고 구점원은 그 외접원이다. 특히 세 변의 중점을 모두 지나는 원은 구점원 하나뿐이다.
4. (**외접원에서 얻기**) 두 중심 닮음 $\operatorname{dil}_{H,1/2}$과 $\operatorname{dil}_{G,-1/2}$은 저마다 외접원을 구점원으로 옮긴다. 따라서 $Z$가 외접원 위의 점이면 $H$와 $Z$의 중점은 구점원 위에 있고, 구점원의 모든 점은 이렇게 얻는다.
5. (**오일러 직선 위의 네 점**) $ABC$가 정삼각형이 아니면 $N$은 오일러 직선 위에 있고, $N - O = \frac{3}{2}(G - O)$이며 $G$는 $O$와 $N$ 사이에 있다. $ABC$가 정삼각형이면 $N = O$이다.
6. (**겹치는 점**) 직선 $BC$가 구점원과 만나는 점은 $M_A$와 $F_A$뿐이다. $M_A = F_A$인 것은 정확히 $b = c$일 때이고, 이때 직선 $BC$는 구점원의 접선이다. $\alpha$가 직각이면
   $$
   \begin{gathered}
   F_B = F_C = H_A = A, \\
   H_B = M_C, \quad H_C = M_B
   \end{gathered}
   $$
   이므로 아홉 점 가운데 서로 다른 것은 많아야 다섯 개이다.
7. (**서로 수심이 되는 네 점의 구점원**) $ABC$에 직각이 없으면 네 삼각형 $ABC$, $HBC$, $HCA$, $HAB$의 구점원은 모두 같다.
:::

:::english
Points of the plane, midpoints and endpoints are as in "Segments and Rays in the Plane", circles, centers and radii as in "Lines and Circles Determined by Two Points", triangles as in "Barycentric Coordinates with Respect to a Triangle", right angles as in "Angles in the Plane", feet of perpendiculars as in "Perpendicular Lines and Feet of Perpendiculars", homotheties $\operatorname{dil}_{P,k}$ as in "Similarities of the Plane", tangents and diameters as in "Lines, Circles and Tangents", and equilateral triangles as in "Isosceles and Equilateral Triangles".

Let $ABC$ be a triangle, $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, and let $\alpha$ be the angle at $A$. Let $O$ be the circumcenter and $R$ the circumradius ("The Circumcircle of a Triangle"), $G$ the centroid and $H$ the orthocenter ("Centroid, Orthocenter and the Euler Line"). Consider the following nine points.

- $M_A$, $M_B$, $M_C$ are the midpoints of $B$ and $C$, of $C$ and $A$, and of $A$ and $B$.
- $F_A$ is the foot of the perpendicular from $A$ to the line $BC$, $F_B$ from $B$ to the line $CA$, and $F_C$ from $C$ to the line $AB$.
- $H_A$, $H_B$, $H_C$ are the midpoints of $A$ and $H$, of $B$ and $H$, and of $C$ and $H$. If $A = H$, then $H_A = A$.

The following hold.

1. (**The nine-point circle**) The circle with center
   $$
   N = \frac{O + H}{2} = \frac{A + B + C - O}{2}
   $$
   and radius $\dfrac{R}{2}$ passes through all nine points above. It is called the **nine-point circle** of the triangle $ABC$.
2. (**Endpoints of a diameter**) $H_A - M_A = A - O$, and $M_A$ and $H_A$ are the endpoints of a diameter of the nine-point circle. The same holds at $B$ and $C$.
3. (**The triangle of the midpoints of the sides**) $M_AM_BM_C$ is a triangle and the nine-point circle is its circumcircle. In particular, the nine-point circle is the only circle through the midpoints of the three sides.
4. (**From the circumcircle**) Each of the two homotheties $\operatorname{dil}_{H,1/2}$ and $\operatorname{dil}_{G,-1/2}$ maps the circumcircle onto the nine-point circle. Hence, if $Z$ is a point of the circumcircle, the midpoint of $H$ and $Z$ is on the nine-point circle, and every point of the nine-point circle is obtained in this way.
5. (**Four points on the Euler line**) If $ABC$ is not equilateral, then $N$ is on the Euler line, $N - O = \frac{3}{2}(G - O)$, and $G$ is between $O$ and $N$. If $ABC$ is equilateral, then $N = O$.
6. (**Coinciding points**) The line $BC$ meets the nine-point circle only at $M_A$ and $F_A$. We have $M_A = F_A$ if and only if $b = c$, and then the line $BC$ is a tangent of the nine-point circle. If $\alpha$ is a right angle, then
   $$
   \begin{gathered}
   F_B = F_C = H_A = A, \\
   H_B = M_C, \quad H_C = M_B,
   \end{gathered}
   $$
   so there are at most five distinct points among the nine.
7. (**The nine-point circle of four points each the orthocenter of the others**) If $ABC$ has no right angle, the four triangles $ABC$, $HBC$, $HCA$, $HAB$ have the same nine-point circle.
:::

## 직관

서로 다른 세 점이면, 한 직선 위에 있지만 않다면 원이 하나 지나갑니다. 네 점만 되어도 한 원 위에 놓이는 것은 드문 일입니다. 그런데 어떤 삼각형에서든 만드는 방법이 제각각인 아홉 점이 한 원 위에 놓입니다.

비밀은 "절반으로 줄이기"입니다. 수심 $H$에 못을 박고 모든 것을 $H$ 쪽으로 절반만 당긴다고 합시다. 외접원은 반지름이 절반인 원이 되고, 외접원 위의 점 $Z$는 $H$와 $Z$의 중점으로 갑니다. 그러니 외접원 위에서 $H$와 짝이 맞는 점 아홉 개를 찾으면 됩니다. 꼭짓점 셋이 있습니다. 수심을 변에 대하여 접어 넘긴 점 셋이 있고, 수심을 변의 중점에 대하여 돌려 놓은 점 셋이 있습니다. 앞 항목에서 이 여섯 점이 모두 외접원 위에 있다는 것을 보았습니다. 절반으로 당기면 차례로 꼭짓점과 수심의 중점, 수선의 발, 변의 중점이 됩니다.

원의 중심도 같이 당겨지므로 구점원의 중심은 $H$와 $O$의 한가운데입니다. 오일러 직선 위에 이름 붙은 점이 하나 늘어난 셈입니다.

"아홉 점"이라고 하지만 늘 아홉 개인 것은 아닙니다. 이등변삼각형에서는 밑변의 중점이 곧 수선의 발이고, 직각삼각형에서는 직각인 꼭짓점에 여러 점이 몰립니다. 이름은 만드는 방법이 아홉 가지라는 뜻으로 읽으면 됩니다.

:::figure{name="nine-point-circle" alt="꼭짓점이 A, B, C인 예각삼각형과 그 구점원. 변의 중점 셋은 동그라미, 수선의 발 셋은 네모, 수심 H와 꼭짓점의 중점 셋은 세모로 찍혀 있고 아홉 점이 모두 중심이 N인 원 위에 있다."}
$A = 0$, $B = 14$, $C = t + hi$인 삼각형에서 $C$를 좌우와 위아래로 옮겨도 아홉 점이 한 원 위에 있는 것을 볼 수 있습니다. $t = 0$이나 $t = 14$이면 직각삼각형, $t = 7$이면 이등변삼각형이 되어 몇 점이 겹칩니다. 처음 값 $t = 5$, $h = 12$가 아래 첫 예시입니다.
:::

## 증명

:::idea
수심의 대칭점들이 외접원 위에 있다는 것을 $\operatorname{dil}_{H,1/2}$로 옮긴다. 아홉 점은 모두 $H$와 외접원 위의 한 점의 중점이다.
:::

:::hint[(1)]
$M_A$는 $H$와 $2M_A - H$의 중점이다. 이 뒤의 점은 어디에 있는가?
:::

:::hint[(6)]
$N$에서 직선 $BC$에 내린 수선의 발은 $O$와 $H$에서 내린 두 발의 중점이다.
:::

:::proof
아래에서 "오일러 (5)" 등은 [[euler-line|무게중심과 수심, 오일러 직선]], "닮음사상 (3)" 등은 [[similarity-of-the-plane|평면의 닮음사상]], "외접원 (1)" 등은 [[circumcircle-of-a-triangle|삼각형의 외접원]]의 번호이다. $\operatorname{dil}_{H,1/2}(Z) = H + \frac{1}{2}(Z - H) = \frac{H + Z}{2}$이므로, 이 사상은 점 $Z$를 $H$와 $Z$의 중점으로 옮긴다.

**1과 4의 증명.** 닮음사상 (3)의 (iii)과 (7)의 (i)에 의해 $\operatorname{dil}_{H,1/2}$은 외접원을 중심이 $\frac{H + O}{2} = N$이고 반지름이 $\frac{R}{2}$인 원으로 옮긴다. $H = A + B + C - 2O$이므로 $N = \frac{A + B + C - O}{2}$이다. 아홉 점이 외접원 위의 점의 상인지 본다.

$H_A$는 외접원 위의 점 $A$의 상이다. $M_A$는 $H$와 $2M_A - H$의 중점이고, 오일러 (5)에 의해 $2M_A - H$는 외접원 위에 있다. $H$를 지나고 직선 $BC$에 수직인 직선은 $A$에서의 높이선이므로(오일러 (2)) $H$에서 직선 $BC$에 내린 수선의 발은 $F_A$이다. 직선 $BC$에 대한 $H$의 대칭점을 $H'$이라 하면 $F_A$는 $H$와 $H'$의 중점이고([[reflection-in-a-line|직선에 대한 반사]]의 (3)의 (i)), 오일러 (5)에 의해 $H'$은 외접원 위에 있다. 따라서 $H_A$, $M_A$, $F_A$는 모두 외접원 위의 점의 상이다. $B$와 $C$에서도 같으므로 (1)을 얻는다.

$\operatorname{dil}_{G,-1/2}$은 닮음비가 $\frac{1}{2}$이고 외심을 $G - \frac{1}{2}(O - G) = \frac{3G - O}{2} = N$으로 옮기므로 외접원을 구점원으로 옮긴다. 이것과 첫 문단이 (4)이다.

**2의 증명.** $H = A + B + C - 2O$이므로
$$
\begin{aligned}
H_A - M_A &= \frac{A + H - B - C}{2} \\
&= \frac{2A - 2O}{2} = A - O
\end{aligned}
$$
이다. 이 수의 절댓값은 $R$이고 두 점은 구점원 위에 있다. 거리가 반지름의 두 배인 두 점을 끝점으로 하는 현은 지름이다([[line-and-circle|직선과 원, 접선]]의 (3)의 (iii)).

**3의 증명.** $\operatorname{dil}_{G,-1/2}(A) = \frac{3G - A}{2} = \frac{B + C}{2} = M_A$이고, 같은 식으로 $B$는 $M_B$로, $C$는 $M_C$로 간다. 닮음사상 (3)의 (vi)에 의해 $M_AM_BM_C$는 삼각형이다. 구점원은 세 점을 지나고 그런 원은 하나이므로 구점원이 이 삼각형의 외접원이다.

**5의 증명.** 오일러 (3)에 의해 $N - O = \frac{1}{2}(H - O) = \frac{3}{2}(G - O)$이다. 정삼각형이 아니면 $O \ne G$이고 $G = O + \frac{2}{3}(N - O)$이므로 $G$는 $O$와 $N$ 사이에 있고, $N$은 직선 $OG$, 곧 오일러 직선 위에 있다. 정삼각형이면 $O = H$이므로 $N = O$이다.

**6의 증명.** [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (2)의 식에서 $\frac{1}{2}(P + Q)$에서 내린 발은 $P$와 $Q$에서 내린 두 발의 중점이다. $O$는 $B$와 $C$의 수직이등분선 위에 있으므로 $O$에서 직선 $BC$에 내린 발은 $M_A$이고, $H$에서 내린 발은 $F_A$이다. 따라서 $N$에서 내린 발은 $\frac{1}{2}(M_A + F_A)$이다. 직선과 원은 많아야 두 점에서 만나므로, $M_A \ne F_A$이면 만나는 점은 이 둘이다. $M_A = F_A$이면 $N$에서 내린 발이 $M_A$이고 $M_A$가 구점원 위에 있으므로 $N$과 직선 $BC$의 거리는 반지름과 같다. [[line-and-circle|직선과 원, 접선]]의 (1)에 의해 직선 $BC$는 $M_A$에서 접하는 접선이다.

$M_A = F_A$인 것은 $A$가 $M_A$를 지나고 직선 $BC$에 수직인 직선, 곧 $B$와 $C$의 수직이등분선 위에 있는 것이고, 이것은 $b = c$라는 말이다([[perpendicular-lines-and-feet|수직과 수선의 발]]의 (4)의 (i)).

$\alpha$가 직각이면 오일러 (4)의 (ii)에 의해 $H = A$이다. 따라서 $H_A = A$이고 $H_B = \frac{A + B}{2} = M_C$, $H_C = \frac{A + C}{2} = M_B$이다. 직선 $AB$와 직선 $AC$는 수직이므로 $B$에서 직선 $CA$에 내린 발과 $C$에서 직선 $AB$에 내린 발은 모두 $A$이다. 서로 다를 수 있는 것은 $A$, $F_A$, $M_A$, $M_B$, $M_C$뿐이다.

**7의 증명.** 오일러 (6)에 의해 $HBC$는 삼각형이다. 그 세 변의 중점은 $M_A$, $H_B$, $H_C$이고, 이 점들은 모두 $ABC$의 구점원 위에 있다. (3)을 삼각형 $HBC$에 쓰면 세 변의 중점을 지나는 원은 $HBC$의 구점원 하나뿐이므로 두 구점원은 같다. $HCA$와 $HAB$에서도 같다.
:::

## 예시와 반례

:::example[점 0, 14, 5 + 12i 의 삼각형의 구점원]
$A = 0$, $B = 14$, $C = 5 + 12i$에서 $O = 7 + \frac{33}{8}i$이고 $H = 5 + \frac{15}{4}i$이므로 중심은 $N = 6 + \frac{63}{16}i$이고, $R = \frac{65}{8}$이므로 반지름은 $\frac{65}{16}$입니다. 직선 $AB$는 실수축이고 이 원과 $M_C = 7$과 $F_C = 5$에서 만납니다. 실제로 두 점과 $N$의 거리의 제곱은 모두
$$
1 + \Bigl(\frac{63}{16}\Bigr)^2 = \Bigl(\frac{65}{16}\Bigr)^2
$$
입니다. $H_C = 5 + \frac{63}{8}i$는 $N$에 대하여 $M_C$의 맞은편에 있습니다. 이 삼각형에서는 아홉 점이 모두 다릅니다. 나머지 점은 $M_A = \frac{19}{2} + 6i$, $M_B = \frac{5}{2} + 6i$, $H_A = \frac{5}{2} + \frac{15}{8}i$, $H_B = \frac{19}{2} + \frac{15}{8}i$, $F_A = \frac{224 + 168i}{25}$, $F_B = \frac{350 + 840i}{169}$입니다.
:::

:::example[서로 다른 점의 개수가 아홉보다 적은 삼각형]
꼭짓점이 $0$, $4$, $3i$인 직각삼각형에서 서로 다른 점은 $0$, $2$, $\frac{3}{2}i$, $2 + \frac{3}{2}i$, $\frac{36 + 48i}{25}$의 다섯입니다. 꼭짓점이 $0$, $1$, $i$인 직각이등변삼각형에서는 빗변의 중점이 수선의 발이기도 해서 $0$, $\frac{1}{2}$, $\frac{1}{2}i$, $\frac{1 + i}{2}$의 넷입니다. 정삼각형에서는 세 중점이 세 발과 같아서 여섯입니다. 꼭짓점이 $0$, $6$, $3 + 4i$인 이등변삼각형에서는 $M_C = F_C = 3$만 겹쳐서 여덟입니다.
:::

:::counterexample[이등분선이 변과 만나는 점]
변 위의 점이라고 다 구점원 위에 있는 것은 아닙니다. $A = 0$, $B = 14$, $C = 5 + 12i$에서 $C$에서의 이등분선은 변 $AB$와 $\frac{13}{2}$에서 만납니다. 이 점과 $N$의 거리의 제곱은 $\frac{1}{4} + \bigl(\frac{63}{16}\bigr)^2 = \frac{4033}{256}$으로, 반지름의 제곱 $\frac{4225}{256}$보다 작습니다. 이 점은 $F_C = 5$와 $M_C = 7$ 사이에 있으므로 구점원의 안쪽에 있습니다.
:::

## 확인 질문

:::check[외접원과 수심이 같은 두 삼각형의 구점원은 같은가?]
같습니다. (1)에서 구점원의 중심은 $O$와 $H$의 중점이고 반지름은 $\frac{R}{2}$이므로, 외접원과 수심만으로 정해집니다.
:::

:::check[구점원과 외접원이 중심이 같은 원일 수 있는가?]
$N = O$인 것은 $O = H$인 것이므로 정확히 정삼각형일 때입니다. 이때도 반지름은 $\frac{R}{2}$과 $R$로 다르므로 두 원은 만나지 않습니다.
:::
