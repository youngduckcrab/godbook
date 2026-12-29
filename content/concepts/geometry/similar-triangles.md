---
title: 삼각형의 닮음 조건
title_en: Similar Triangles
aliases: [삼각형의 닮음, 닮은 삼각형, 닮음 조건, 두 각이 같은 삼각형, 정삼각형의 판정, 복소수로 적은 정삼각형, similar triangles, similarity conditions, AA similarity, SAS similarity, SSS similarity, equilateral triangle criterion]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "꼭짓점을 차례로 옮기는 평면의 닮음사상이 있으면 두 삼각형이 닮았다고 한다. 세 변의 비가 같거나, 두 변의 비와 끼인각이 같거나, 두 각이 같으면 닮았다. 도는 방향까지 같게 닮은 것을 두 변의 벡터의 몫으로 판정하고, 세 점이 정삼각형인지를 하나의 일차식으로 판정한다."
requires: [real-number-arithmetic, order-properties-of-reals, equivalence-relation, function-composition, inverse-function, complex-field, complex-conjugate, modulus-of-complex-number, cosine-and-sine, trigonometric-values-and-pi-estimates, trigonometric-addition-formulas, roots-of-unity, segments-and-rays-in-the-plane, plane-dot-and-cross, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, rotations-and-translations-of-the-plane, triangle-congruence, isosceles-triangle, plane-isometry-examples, similarity-of-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "6 Similar triangles, 닮은 삼각형의 정의, p.44, A Similarity conditions, 6.2 Similarity conditions, 6.3, 6.4 Exercise, p.45"
    checked: original
    note: "출처는 두 삼각형이 닮았다는 것을 대응하는 변의 비가 같고 대응하는 각이 부호를 빼고 같은 것으로 정의하고, SAS, AA, SSS 를 합동 조건과 공리 하나(Axiom V)로 증명한다. (2)–(4)가 이 세 조건이다. 한 삼각형을 다른 삼각형의 크기로 늘여 놓고 합동 조건을 쓰는 순서는 이 항목의 증명과 같다. 6.3 은 세 변의 중점이 이루는 삼각형이 처음 삼각형과 닮았음을 보이고 비를 구하라는 문제이며, 예시 '세 변의 중점이 이루는 삼각형'과 같다. 6.4 는 한 점에서 뻗은 세 반직선 위에서 거리를 k 배 한 세 점의 삼각형이 처음 삼각형과 닮았음을 보이라는 문제로, 변마다 (3)을 쓴 다음 (2)를 쓰면 나온다."
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, 18.4 Exercise, p.150, 18.10 Exercise, p.151"
    checked: original
    note: "18.4 는 z = vw 일 때 0, 1, v 의 삼각형과 0, w, z 의 삼각형이 닮았다는 것으로 (5)의 특별한 경우이다. 18.10 은 닮은 삼각형 셋을 복소수의 몫이 같다는 식으로 옮겨 넷째 삼각형도 닮았음을 보이라는 문제이다."
  - ref: planetmath-geometry
    loc: "similarity of triangles, 51F99-SimilarityOfTriangles.tex:55–63; similarity in geometry, 51F99-SimilarityInGeometry.tex:55–59, 77–94"
    checked: original
    note: "AA, SAS, SSS 의 세 정리를 진술하고, 뒤의 둘은 코사인 법칙으로 나머지 변과 각을 정하여 증명할 수 있다고 적는다. similarity in geometry 항목은 거리의 비가 일정한 전단사로 두 도형의 닮음을 정의하고, 대응하는 각이 같고 넓이가 k² 배라는 것과 대응하는 선분 한 쌍의 길이가 같으면 합동이라는 것을 증명 없이 적는다. (1)의 내용이다. 정삼각형이 모두 닮았다는 것을 예로 든다."
  - ref: mathlib4-euclidean-geometry
    loc: "similar_of_angle_angle, similar_of_side_angle_side, Similar.angle_eq, Mathlib/Geometry/Euclidean/Similarity.lean:36, 77, 113; dist_mul_of_eq_angle_of_dist_mul, Mathlib/Geometry/Euclidean/Triangle.lean:407"
    checked: original
    note: "세 점의 닮음을 대응하는 거리가 모두 같은 양수배인 것으로 다룬다. (2)에 의해 이 항목의 정의와 같은 말이다. AA 에서는 처음 세 점이, SAS 에서는 두 세 점이 모두 한 직선 위에 있지 않다고 가정하는데, (3)은 한 직선 위에 있는 경우도 포함한다. dist_mul_of_eq_angle_of_dist_mul 은 한 각이 같고 그 각을 끼는 두 변이 같은 수배이면 나머지 변도 같은 수배라는 정리로, 한 직선 위의 세 점도 허락한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점과 거리는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]], 닮음사상과 닮음비, 도는 방향을 지키거나 뒤집는다는 말은 [[similarity-of-the-plane|평면의 닮음사상]], 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]]의 것이다.

**삼각형의 닮음.** $A$, $B$, $C$가 서로 다른 세 점이고 $A'$, $B'$, $C'$도 서로 다른 세 점이라 하자. $f(A) = A'$, $f(B) = B'$, $f(C) = C'$인 평면의 닮음사상 $f$가 있으면 $(A, B, C)$와 $(A', B', C')$이 **닮았다**(similar)고 하고, $f$의 닮음비를 $(A, B, C)$에서 $(A', B', C')$으로의 **닮음비**라 한다. 두 세 점이 삼각형이면 삼각형 $ABC$와 삼각형 $A'B'C'$이 닮았다고 한다. 합동에서처럼 꼭짓점을 적은 차례가 대응을 정한다.

$a$, $b$, $c$, $\alpha$, $\beta$, $\gamma$는 [[triangle-congruence|삼각형의 합동]]에서처럼 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$이고, $A'$, $B'$, $C'$에서 같은 식으로 정한 수가 $a'$, $b'$, $c'$, $\alpha'$, $\beta'$, $\gamma'$이다.

다음이 성립한다. (4)에서만 두 세 점이 삼각형이라고 가정한다.

1. (닮으면) $(A, B, C)$와 $(A', B', C')$이 닮았고 닮음비가 $k$이면
   $$
   \begin{gathered}
   a' = ka, \quad b' = kb, \\
   c' = kc, \quad \alpha' = \alpha, \\
   \beta' = \beta, \quad \gamma' = \gamma, \\
   |\operatorname{sa}(A', B', C')| \\
   = k^2|\operatorname{sa}(A, B, C)|
   \end{gathered}
   $$
   이다. 둘레 $a + b + c$와, 꼭짓점에서 맞은편 변을 품는 직선까지의 거리도 $k$배가 된다. $ABC$가 삼각형이면 $A'B'C'$도 삼각형이고, 꼭짓점을 차례로 옮기는 닮음사상은 하나뿐이다. 닮음비가 $1$인 것은 합동인 것과 같다. 닮음은 서로 다른 세 점을 순서 있게 적은 것 전체의 집합 위의 [[equivalence-relation|동치관계]]이다.
2. (**세 변의 비, SSS**) 양수 $k$가 있어 $a' = ka$, $b' = kb$, $c' = kc$이면 $(A, B, C)$와 $(A', B', C')$은 닮았고 닮음비는 $k$이다.
3. (**두 변의 비와 끼인각, SAS**) $\dfrac{b'}{b} = \dfrac{c'}{c}$이고 $\alpha' = \alpha$이면 $(A, B, C)$와 $(A', B', C')$은 닮았고 닮음비는 $c'/c$이다.
4. (**두 각, AA**) $ABC$와 $A'B'C'$이 삼각형이고 $\alpha' = \alpha$, $\beta' = \beta$이면 두 삼각형은 닮았고 닮음비는 $c'/c$이다.
5. (**도는 방향까지 보는 판정**) 꼭짓점을 차례로 옮기는 닮음사상 가운데 도는 방향을 지키는 것이 있는 것은 정확히
   $$
   \frac{C' - A'}{B' - A'} = \frac{C - A}{B - A}
   $$
   일 때이고, 도는 방향을 뒤집는 것이 있는 것은 정확히 왼쪽이 오른쪽의 켤레복소수와 같을 때이다.
6. (**정삼각형의 판정**) $\omega = \exp\bigl(\frac{2\pi i}{3}\bigr)$라 하자. 여기서는 $A$, $B$, $C$가 겹쳐도 된다. $A + \omega B + \omega^2C = 0$인 것은 정확히 $A = B = C$이거나, $ABC$가 $\operatorname{sa}(A, B, C) > 0$인 정삼각형일 때이다. $A + \omega^2B + \omega C = 0$인 것은 정확히 $A = B = C$이거나, $ABC$가 $\operatorname{sa}(A, B, C) < 0$인 정삼각형일 때이다.
:::

:::english
Points of the plane and distances are as in "Segments and Rays in the Plane", $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", triangles as in "Barycentric Coordinates with Respect to a Triangle", angles $\angle$ as in "Angles in the Plane", similarities, ratios and the words preserving and reversing orientation as in "Similarities of the Plane", and equilateral triangles as in "Isosceles and Equilateral Triangles".

**Similar triples.** Let $A$, $B$, $C$ be three distinct points and $A'$, $B'$, $C'$ also three distinct points. If there is a similarity $f$ of the plane with $f(A) = A'$, $f(B) = B'$, $f(C) = C'$, then $(A, B, C)$ and $(A', B', C')$ are called **similar**, and the ratio of $f$ is called the **ratio** of similarity from $(A, B, C)$ to $(A', B', C')$. If both triples are triangles, we say that the triangles $ABC$ and $A'B'C'$ are similar. As for congruence, the order in which the vertices are written determines the correspondence.

As in "Congruence of Triangles", $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$, and the numbers defined in the same way from $A'$, $B'$, $C'$ are $a'$, $b'$, $c'$, $\alpha'$, $\beta'$, $\gamma'$.

The following hold. Only in (4) are the two triples assumed to be triangles.

1. (Consequences of similarity) If $(A, B, C)$ and $(A', B', C')$ are similar with ratio $k$, then
   $$
   \begin{gathered}
   a' = ka, \quad b' = kb, \\
   c' = kc, \quad \alpha' = \alpha, \\
   \beta' = \beta, \quad \gamma' = \gamma, \\
   |\operatorname{sa}(A', B', C')| \\
   = k^2|\operatorname{sa}(A, B, C)|.
   \end{gathered}
   $$
   The perimeter $a + b + c$ and the distance from a vertex to the line containing the opposite side are also multiplied by $k$. If $ABC$ is a triangle, so is $A'B'C'$, and there is only one similarity carrying the vertices in order. Similarity with ratio $1$ is the same as congruence. Similarity is an equivalence relation on the set of all ordered triples of distinct points.
2. (**Ratios of three sides, SSS**) If there is a positive number $k$ with $a' = ka$, $b' = kb$, $c' = kc$, then $(A, B, C)$ and $(A', B', C')$ are similar with ratio $k$.
3. (**Ratios of two sides and the included angle, SAS**) If $\dfrac{b'}{b} = \dfrac{c'}{c}$ and $\alpha' = \alpha$, then $(A, B, C)$ and $(A', B', C')$ are similar with ratio $c'/c$.
4. (**Two angles, AA**) If $ABC$ and $A'B'C'$ are triangles and $\alpha' = \alpha$, $\beta' = \beta$, then the two triangles are similar with ratio $c'/c$.
5. (**The criterion with orientation**) There is an orientation-preserving similarity carrying the vertices in order if and only if
   $$
   \frac{C' - A'}{B' - A'} = \frac{C - A}{B - A},
   $$
   and there is an orientation-reversing one if and only if the left-hand side equals the complex conjugate of the right-hand side.
6. (**A criterion for equilateral triangles**) Let $\omega = \exp\bigl(\frac{2\pi i}{3}\bigr)$. Here $A$, $B$, $C$ may coincide. We have $A + \omega B + \omega^2C = 0$ if and only if $A = B = C$, or $ABC$ is an equilateral triangle with $\operatorname{sa}(A, B, C) > 0$. We have $A + \omega^2B + \omega C = 0$ if and only if $A = B = C$, or $ABC$ is an equilateral triangle with $\operatorname{sa}(A, B, C) < 0$.
:::

## 직관

같은 삼각자를 큰 것과 작은 것 두 벌 놓고 보면 크기는 달라도 모양이 같습니다. 큰 것을 축소 복사하면 작은 것과 포개집니다. 두 삼각형이 닮았다는 말은 "복사기로 확대하거나 축소하면 합동이 된다"는 뜻입니다.

닮음 조건은 합동 조건에서 "길이가 같다"를 "길이의 비가 같다"로 바꾼 것입니다. 증명도 그대로입니다. 먼저 한 삼각형을 알맞은 비율로 복사한 다음, 합동 조건을 씁니다. 각은 확대해도 변하지 않으므로, 한 변의 길이까지 알아야 했던 조건(ASA)은 두 각만 아는 조건(AA)으로 줄어듭니다. 길이를 정하는 일은 복사기의 배율이 맡습니다.

막대 하나로 나무의 높이를 재는 옛 방법이 AA입니다. 같은 때에 막대와 나무의 그림자를 재면, 햇빛이 비치는 각이 같고 둘 다 땅에 똑바로 서 있으므로 두 직각삼각형은 두 각이 같습니다. 그래서 나무의 높이와 그림자의 비는 막대의 높이와 그림자의 비와 같습니다.

(5)는 복소수로 보는 닮음입니다. 몫 $\frac{C - A}{B - A}$는 "$B$ 쪽 벡터를 몇 배로 늘이고 얼마나 돌리면 $C$ 쪽 벡터가 되는가"를 복소수 하나로 적은 것입니다. 삼각형의 모양이 이 수 하나에 담깁니다.

## 증명

:::idea
SSS는 $k$배로 늘인 다음 합동 조건을 쓰는 것이다. SAS와 AA도 같은 순서로 한다. 정삼각형의 판정은 $1 + \omega + \omega^2 = 0$으로 $A$를 없애면 "$B - A$를 $\pi/3$만큼 돌리면 $C - A$"라는 식이 된다.
:::

:::hint[(2)]
$\operatorname{dil}_{0,k}$로 옮긴 세 점과 $A'$, $B'$, $C'$을 견주어 보라.
:::

:::hint[(6)]
$A = -\omega A - \omega^2A$를 넣어라. $-\omega^2$은 어떤 수인가?
:::

:::proof
아래에서 "닮음 (3)" 등은 [[similarity-of-the-plane|평면의 닮음사상]], "합동 (2)" 등은 [[triangle-congruence|삼각형의 합동]]의 번호이다. 세 점이 서로 다르므로 변의 길이는 모두 양수이다.

**1의 증명.** 변의 길이는 닮음사상의 정의이고, 각과 $\operatorname{sa}$는 닮음 (3)의 (vii)과 (iv)이다. 둘레는 세 변의 합이고, 거리는 닮음 (3)의 (ii)이다. $ABC$가 삼각형이면 닮음 (3)의 (vi)에 의해 $A'B'C'$도 삼각형이고, 닮음 (5)에 의해 $f$는 하나뿐이다. 닮음비가 $1$인 닮음사상은 등거리사상이므로 그때의 닮음은 합동이다. 항등함수는 닮음사상이고 닮음 (2)에 의해 역함수와 합성도 닮음사상이므로 닮음은 동치관계이다.

**2의 증명.** $h = \operatorname{dil}_{0,k}$라 하자. $h$는 닮음비가 $k$인 닮음사상이고(닮음 (7)의 (i)), $h(A)$, $h(B)$, $h(C)$의 변의 길이는 차례로 $ka = a'$, $kb = b'$, $kc = c'$이다. 합동 (2)에 의해 이 세 점을 차례로 $A'$, $B'$, $C'$으로 옮기는 등거리사상 $g$가 있다. $g \circ h$는 닮음 (2)에 의해 닮음비가 $k$인 닮음사상이고 $A$, $B$, $C$를 $A'$, $B'$, $C'$으로 옮긴다.

**3의 증명.** $k = c'/c = b'/b$라 하고 (2)의 $h$를 쓴다. $h(A)$, $h(B)$, $h(C)$에서 두 변의 길이는 $kb = b'$, $kc = c'$이고 끼인각은 (1)에 의해 $\alpha = \alpha'$이다. 합동 (3)에 의해 이 세 점을 $A'$, $B'$, $C'$으로 옮기는 등거리사상이 있고, (2)에서처럼 $h$와 합성한다.

**4의 증명.** $k = c'/c$라 하고 같은 $h$를 쓴다. 삼각형 $h(A)h(B)h(C)$는 한 변의 길이가 $kc = c'$이고 그 양 끝 각이 $\alpha = \alpha'$, $\beta = \beta'$이다. 합동 (4)에 의해 삼각형 $A'B'C'$과 합동이므로 (2)에서처럼 하면 된다.

**5의 증명.** 닮음 (4)에 의해 $A$를 $A'$으로, $B$를 $B'$으로 옮기고 도는 방향을 지키는 닮음사상 $f$는 하나뿐이다. $u = \frac{B' - A'}{B - A}$라 하면 $f(Z) = A' + u(Z - A)$이다. 이것이 $C$를 $C'$으로 옮기는 것은 $C' - A' = u(C - A)$인 것이고, $B' - A' \ne 0$으로 나누면 진술의 식이다. 도는 방향을 뒤집는 것도 하나뿐이고, $u_1 = \frac{B' - A'}{\overline{B - A}}$라 하면 $Z$에서의 값이 $A' + u_1\overline{(Z - A)}$이다. $C$를 $C'$으로 옮기는 것은
$$
\begin{aligned}
\frac{C' - A'}{B' - A'} &= \frac{\overline{C - A}}{\overline{B - A}} \\
&= \overline{\left(\frac{C - A}{B - A}\right)}
\end{aligned}
$$
인 것이다.

**6의 증명.** $\omega$는 [[roots-of-unity|1 의 n제곱근]]의 $\omega_3$이므로 $\omega^3 = 1$이고, 같은 항목의 (6)에 의해 $1 + \omega + \omega^2 = 0$이다. $A = -\omega A - \omega^2A$이므로
$$
\begin{aligned}
&A + \omega B + \omega^2C \\
&\quad = \omega(B - A) + \omega^2(C - A)
\end{aligned}
$$
이다. 이 값이 $0$인 것은 양쪽에 $\omega$를 곱해 보면 $C - A = -\omega^2(B - A)$인 것이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)와 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에서
$$
\begin{aligned}
\exp\Bigl(\frac{i\pi}{3}\Bigr) &= \frac{1 + \sqrt{3}\,i}{2}, \\
\omega &= \cos\frac{2\pi}{3} + i\sin\frac{2\pi}{3} \\
&= \frac{-1 + \sqrt{3}\,i}{2}
\end{aligned}
$$
이다. 따라서 $-\omega^2 = 1 + \omega = \exp\bigl(\frac{i\pi}{3}\bigr)$이고, 첫 식은
$$
\begin{aligned}
C - A &= \exp\Bigl(\frac{i\pi}{3}\Bigr)(B - A), \\
\text{곧} \quad C &= \operatorname{turn}_{A,\pi/3}(B)
\end{aligned}
$$
와 동치이다. 여기서 $\operatorname{turn}$은 [[rotations-and-translations-of-the-plane|회전과 평행이동]]의 회전이다. $A = B$이면 이것은 $A = B = C$이다. $A \ne B$이면 [[plane-isometry-examples|등거리사상을 쓰는 예]]의 (4)에 의해 $ABC$는 정삼각형이고, [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (8)에 의해
$$
\begin{aligned}
2\operatorname{sa}(A, B, C) &= |B - A|^2\operatorname{Im}\frac{C - A}{B - A} \\
&= \frac{\sqrt{3}}{2}|B - A|^2 > 0
\end{aligned}
$$
이다. 거꾸로 $ABC$가 정삼각형이면 등거리사상을 쓰는 예의 (4)에 의해 $C$는 $\operatorname{turn}_{A,\pi/3}(B)$이거나 $\operatorname{turn}_{A,-\pi/3}(B)$이다. 뒤의 것이면 같은 계산에서 $\operatorname{sa}(A, B, C) < 0$이므로, $\operatorname{sa}(A, B, C) > 0$이면 앞의 것이다. 이것이 첫 문장이다.

둘째 식은 첫 식에서 $B$와 $C$를 맞바꾼 것이다. $\operatorname{sa}(A, C, B) = -\operatorname{sa}(A, B, C)$이고 정삼각형이라는 말은 꼭짓점의 차례와 무관하므로 둘째 문장을 얻는다.
:::

## 예시와 반례

:::example[세 변의 중점이 이루는 삼각형]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 세 변 $BC$, $CA$, $AB$의 중점은 $\frac{19}{2} + 6i$, $\frac{5}{2} + 6i$, $7$입니다. 이 세 점이 이루는 삼각형의 변의 길이는 차례로 $\frac{15}{2}$, $\frac{13}{2}$, $7$이고, 처음 삼각형의 $15$, $13$, $14$의 절반입니다. (2)에 의해 닮음비가 $\frac{1}{2}$로 닮았습니다. 실제로 $Z$를 $\frac{A + B + C - Z}{2}$로 옮기는 사상이 세 꼭짓점을 맞은편 변의 중점으로 옮깁니다. 이것은 배율이 $-\frac{1}{2}$인 중심 닮음입니다.
:::

:::example[막대와 나무]
길이 $1$인 막대의 그림자가 $\frac{3}{4}$이고 나무의 그림자가 $6$이라 합시다. $(0, \frac{3}{4}, i)$와 $(0, 6, hi)$는 직각과 햇빛의 각이 차례로 같은 두 삼각형이므로 (4)에 의해 닮았고, 닮음비는 $6 \div \frac{3}{4} = 8$입니다. 따라서 $h = 8$입니다.
:::

:::example[한 식으로 판정하는 정삼각형]
$A = 0$, $B = 2$, $C = 1 + \sqrt{3}\,i$이면 $\omega B = -1 + \sqrt{3}\,i$이고
$$
\begin{aligned}
\omega^2C &= \frac{-1 - \sqrt{3}\,i}{2} \cdot (1 + \sqrt{3}\,i) \\
&= \frac{-(1 + \sqrt{3}\,i)^2}{2} = 1 - \sqrt{3}\,i
\end{aligned}
$$
이므로 합은 $0$입니다. $C$를 $1 - \sqrt{3}\,i$로 바꾸면 합은 $-3 + \sqrt{3}\,i$로 $0$이 아니고, 대신 (6)의 둘째 식이 성립합니다.
:::

:::counterexample[두 변의 비와 끼이지 않은 각]
$A = 0$, $B = 2$, $C = 3 + 4i$와 $A' = 0$, $B' = 8$, $C' = 6 + 8i$를 봅시다. $b = 5$, $b' = 10$이고 $a = \sqrt{17}$, $a' = \sqrt{4 + 64} = 2\sqrt{17}$이므로 두 변의 비는 모두 $2$입니다. $C' = 2C$이므로 $\alpha = \alpha'$입니다. 그런데 $c = 2$, $c' = 8$의 비는 $4$이므로 닮지 않았습니다. 각이 두 변 사이에 끼어 있지 않으면 (3)을 쓸 수 없습니다.
:::

:::counterexample[한 직선 위의 세 점과 AA]
$(0, 3, 1)$과 $(0, 3, 2)$에서는 가운데 있는 점이 셋째 점이라 두 경우 모두 $\alpha = \beta = 0$, $\gamma = \pi$입니다. 그러나 $b$와 $a$의 비가 $1 : 2$와 $2 : 1$로 달라서 닮지 않았습니다. (4)에서는 삼각형이라는 가정이 필요합니다.
:::

## 확인 질문

:::check[두 이등변삼각형의 꼭지각이 같으면 닮았는가?]
닮았습니다. 꼭지각을 이루는 두 변의 길이가 $r$, $r$과 $r'$, $r'$이면 두 변의 비가 모두 $r'/r$이고 끼인각이 같으므로 (3)을 쓰면 됩니다. 특히 정삼각형은 모두 서로 닮았습니다.
:::

:::check[삼각형 $ABC$의 꼭짓점을 바꾸어 적은 $BCA$가 $ABC$와 닮았다면 $ABC$는 어떤 삼각형인가?]
정삼각형입니다. $\alpha = \beta$, $\beta = \gamma$이므로 세 각이 같습니다. 거꾸로 정삼각형이면 $ABC$와 $BCA$는 세 변의 길이가 같아 합동입니다.
:::

:::check[닮은 두 삼각형의 $|\operatorname{sa}|$가 $84$와 $21$이고 첫 삼각형의 변의 길이가 $13$, $14$, $15$이면 둘째 삼각형의 둘레는 얼마인가?]
$21$입니다. $k^2 = \frac{21}{84} = \frac{1}{4}$이므로 $k = \frac{1}{2}$이고, 둘레는 $42$의 절반입니다.
:::
