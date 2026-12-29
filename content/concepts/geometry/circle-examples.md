---
title: 원에 관한 공식과 예
title_en: Formulas and Examples for Circles
aliases: [브라마굽타 공식, 원에 내접하는 사각형의 넓이, 공통 접선, 공통 접선의 길이, 수선의 발과 원, Brahmagupta's formula, common tangent of two circles]
kind: theorem
field: geometry
msc: ["51M04", "51M25"]
level: undergrad
summary: "네 변의 길이가 주어진 볼록 사각형의 넓이의 제곱은 (s − a)(s − b)(s − c)(s − d) 이하이고, 등호는 네 꼭짓점이 한 원 위에 있을 때 성립한다. 두 원에 함께 접하는 직선에서 두 접점 사이의 거리를 중심 사이의 거리와 반지름으로 셈하고, 삼각형의 두 꼭짓점과 두 수선의 발이 한 원 위에 있음을 보인다. 원 |Z| = 5 위의 사각형으로 이 단원의 식들을 확인한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, modulus-of-complex-number, trigonometric-addition-formulas, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, convex-quadrilateral, line-and-circle, two-circles, inscribed-angle-theorem, concyclic-points, power-of-a-point, ptolemy-theorem]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "Brahmagupta's formula, 51-00-BrahmaguptasFormula.tex:38–42; proof of Brahmagupta's formula, 51-00-ProofOfBrahmaguptasFormula.tex:40–67; cyclic quadrilateral, 51-00-CyclicQuadrilateral.tex:45; area of a quadrilateral, 51N20-AreaOfAQuadrilateral.tex:41–48; proof of area of a quadrilateral, 51N20-ProofOfAreaOfAQuadrilateral.tex:50–122"
    checked: original
    note: "출처는 원에 내접하는 사각형의 넓이를 대각선으로 나눈 두 삼각형의 합으로 적고, 대각선의 길이를 코사인 법칙으로 두 번 써서 공식을 얻는다. (2)의 증명은 같은 계산을 각의 합이 π 라는 가정 없이 한 것이다. 셋째 항목은 네 변이 주어진 사각형 가운데 원에 내접하는 것의 넓이가 가장 크다고 증명 없이 적는다. (2)의 부등식에서 나온다. 넷째 항목은 (2)의 넓이의 식을 마주 보는 두 각의 합의 절반의 코사인으로 적고, 한 변의 길이를 0 으로 보내면 헤론 공식이 된다고 덧붙인다. 확인 질문 '(2)의 식에서 $D$가 $A$로 다가가 $d$가 $0$에 가까워지면 어떤 공식이 보이는가?'와 같은 관찰이다. 다섯째 항목이 그 식의 증명이다."
  - ref: petrunin-euclidean-plane
    loc: "9 Inscribed angles, C Points on a circle, 9.15 Exercise, p.68"
    checked: original
    note: "두 꼭짓점과 두 수선의 발이 한 원 위에 있음을 보이고 그 중심을 묻는 연습문제이다. (4)의 (i)이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{sa}$와 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 각은 [[angle-in-the-plane|평면의 각]], 수선의 발은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 볼록 사각형 $ABCD$와 그 각 $\omega_A$, $\omega_B$, $\omega_C$, $\omega_D$는 [[convex-quadrilateral|볼록 사각형과 평행사변형]], 접선과 접점은 [[line-and-circle|직선과 원, 접선]], "한 원 위에 있다"는 [[concyclic-points|한 원 위의 점]]의 것이다.

다음이 성립한다.

1. (**원 $|Z| = 5$ 위의 사각형**) $A = 5$, $B = 3 + 4i$, $C = -5$, $D = -5i$이면 $ABCD$는 볼록 사각형이고, 네 꼭짓점은 중심이 $0$이고 반지름이 $5$인 원 위에 있다. 변의 길이는
   $$
   \begin{gathered}
   |A - B| = 2\sqrt{5}, \\
   |B - C| = 4\sqrt{5}, \\
   |C - D| = |D - A| = 5\sqrt{2}
   \end{gathered}
   $$
   이고 대각선의 길이는 $|A - C| = 10$, $|B - D| = 3\sqrt{10}$이다. 각은 $\omega_B = \omega_D = \pi/2$이고 $\cos\omega_A = -\frac{1}{\sqrt{10}}$, $\cos\omega_C = \frac{1}{\sqrt{10}}$이다.
2. (**네 변과 넓이, 브라마굽타 공식**) $ABCD$가 볼록 사각형이고
   $$
   \begin{gathered}
   a = |A - B|, \ \ b = |B - C|, \\
   c = |C - D|, \ \ d = |D - A|, \\
   s = \tfrac{1}{2}(a + b + c + d), \\
   S = |\operatorname{sa}(A, B, C)| \\
   \qquad + |\operatorname{sa}(C, D, A)|
   \end{gathered}
   $$
   라 하자. 곧 $S$는 대각선 $AC$로 나눈 두 삼각형의 넓이의 합이다. 이때
   $$
   \begin{aligned}
   S^2 &= (s - a)(s - b) \\
   &\qquad \cdot (s - c)(s - d) \\
   &\quad - \tfrac{1}{2}abcd \\
   &\qquad \cdot \bigl(1 + \cos(\omega_B + \omega_D)\bigr)
   \end{aligned}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   S^2 &\le (s - a)(s - b) \\
   &\qquad \cdot (s - c)(s - d)
   \end{aligned}
   $$
   이고, 등호는 정확히 네 꼭짓점이 한 원 위에 있을 때 성립한다. 등호의 경우를 **브라마굽타 공식**(Brahmagupta's formula)이라 한다.
3. (**두 원에 함께 접하는 직선**) $j = 1, 2$에 대하여 $\Gamma_j$는 중심이 $M_j$이고 반지름이 $r_j$인 원이고, $\delta = |M_1 - M_2|$이다. 직선 $\ell$이 $\Gamma_1$과 점 $T_1$에서, $\Gamma_2$와 점 $T_2$에서 접한다고 하자. $M_1$과 $M_2$는 $\ell$ 위에 있지 않다.
   - (i) $M_1$과 $M_2$가 $\ell$의 같은 쪽에 있으면 $|T_1 - T_2|^2 = \delta^2 - (r_1 - r_2)^2$이다.
   - (ii) $M_1$과 $M_2$가 $\ell$의 다른 쪽에 있으면 $|T_1 - T_2|^2 = \delta^2 - (r_1 + r_2)^2$이다.

   따라서 $\delta < r_1 + r_2$이면 (ii)와 같은 직선은 없고, $\delta < |r_1 - r_2|$이면 두 원에 함께 접하는 직선이 없다. 두 원이 바깥에서 접하고 (i)이 성립하면 $|T_1 - T_2| = 2\sqrt{r_1r_2}$이다.
4. (**두 꼭짓점과 두 수선의 발**) $ABC$가 삼각형이고, $E$는 $B$에서 직선 $AC$에, $F$는 $C$에서 직선 $AB$에 내린 수선의 발이라 하자. $a = |B - C|$, $\alpha = \angle_A(B, C)$로 둔다.
   - (i) $B$, $C$, $E$, $F$는 모두 $B$와 $C$의 중점을 중심으로 하고 반지름이 $a/2$인 원 위에 있다.
   - (ii) $\operatorname{dot}(B - A, F - A)$와 $\operatorname{dot}(C - A, E - A)$는 모두 $\operatorname{dot}(B - A, C - A)$와 같다.
   - (iii) $|E - F| = a|\cos\alpha|$이다.
:::

:::english
Points of the plane and midpoints are as in "Segments and Rays in the Plane", $\operatorname{sa}$ and the two sides of a line as in "Signed Area and the Two Sides of a Line", $\operatorname{dot}$ as in "The Dot and Cross Forms of Two Complex Numbers", triangles as in "Barycentric Coordinates with Respect to a Triangle", angles as in "Angles in the Plane", feet of perpendiculars as in "Perpendicular Lines and Feet of Perpendiculars", a convex quadrilateral $ABCD$ and its angles $\omega_A$, $\omega_B$, $\omega_C$, $\omega_D$ as in "Convex Quadrilaterals and Parallelograms", tangents and points of tangency as in "Lines, Circles and Tangents", and "concyclic" as in "Concyclic Points".

The following hold.

1. (**A quadrilateral on the circle $|Z| = 5$**) If $A = 5$, $B = 3 + 4i$, $C = -5$, $D = -5i$, then $ABCD$ is a convex quadrilateral whose vertices are on the circle with centre $0$ and radius $5$. The side lengths are
   $$
   \begin{gathered}
   |A - B| = 2\sqrt{5}, \\
   |B - C| = 4\sqrt{5}, \\
   |C - D| = |D - A| = 5\sqrt{2},
   \end{gathered}
   $$
   and the diagonals have lengths $|A - C| = 10$ and $|B - D| = 3\sqrt{10}$. The angles satisfy $\omega_B = \omega_D = \pi/2$, $\cos\omega_A = -\frac{1}{\sqrt{10}}$ and $\cos\omega_C = \frac{1}{\sqrt{10}}$.
2. (**Four sides and the area; Brahmagupta's formula**) Let $ABCD$ be a convex quadrilateral and put
   $$
   \begin{gathered}
   a = |A - B|, \ \ b = |B - C|, \\
   c = |C - D|, \ \ d = |D - A|, \\
   s = \tfrac{1}{2}(a + b + c + d), \\
   S = |\operatorname{sa}(A, B, C)| \\
   \qquad + |\operatorname{sa}(C, D, A)|.
   \end{gathered}
   $$
   That is, $S$ is the sum of the areas of the two triangles cut off by the diagonal $AC$. Then
   $$
   \begin{aligned}
   S^2 &= (s - a)(s - b) \\
   &\qquad \cdot (s - c)(s - d) \\
   &\quad - \tfrac{1}{2}abcd \\
   &\qquad \cdot \bigl(1 + \cos(\omega_B + \omega_D)\bigr).
   \end{aligned}
   $$
   Hence
   $$
   \begin{aligned}
   S^2 &\le (s - a)(s - b) \\
   &\qquad \cdot (s - c)(s - d),
   \end{aligned}
   $$
   with equality exactly when the four vertices are concyclic. The case of equality is called **Brahmagupta's formula**.
3. (**Lines tangent to two circles**) For $j = 1, 2$ let $\Gamma_j$ be the circle with centre $M_j$ and radius $r_j$, and let $\delta = |M_1 - M_2|$. Suppose a line $\ell$ is tangent to $\Gamma_1$ at $T_1$ and to $\Gamma_2$ at $T_2$. Neither $M_1$ nor $M_2$ is on $\ell$.
   - (i) If $M_1$ and $M_2$ are on the same side of $\ell$, then $|T_1 - T_2|^2 = \delta^2 - (r_1 - r_2)^2$.
   - (ii) If $M_1$ and $M_2$ are on different sides of $\ell$, then $|T_1 - T_2|^2 = \delta^2 - (r_1 + r_2)^2$.

   Hence, if $\delta < r_1 + r_2$, there is no line as in (ii), and if $\delta < |r_1 - r_2|$, no line is tangent to both circles. If the circles are externally tangent and (i) applies, then $|T_1 - T_2| = 2\sqrt{r_1r_2}$.
4. (**Two vertices and two feet of perpendiculars**) Let $ABC$ be a triangle, let $E$ be the foot of the perpendicular from $B$ to the line $AC$, and $F$ the foot of the perpendicular from $C$ to the line $AB$. Put $a = |B - C|$ and $\alpha = \angle_A(B, C)$.
   - (i) The points $B$, $C$, $E$, $F$ are all on the circle whose centre is the midpoint of $B$ and $C$ and whose radius is $a/2$.
   - (ii) $\operatorname{dot}(B - A, F - A)$ and $\operatorname{dot}(C - A, E - A)$ are both equal to $\operatorname{dot}(B - A, C - A)$.
   - (iii) $|E - F| = a|\cos\alpha|$.
:::

## 직관

나무 막대 네 개를 못으로 이어 사각형을 만들면, 삼각형과 달리 모양이 고정되지 않고 찌그러집니다. 변의 길이는 그대로인데 넓이는 달라집니다. (2)는 그 넓이가 넘지 못하는 값을 네 변만으로 적어 줍니다. 네 꼭짓점이 한 원 위에 놓이는 모양이 되면 넓이가 바로 그 값이고, 볼록한 모양 가운데 그보다 넓은 것은 없습니다. 막대 네 개의 길이가 모두 같으면 정사각형이 그렇습니다.

두 바퀴에 벨트를 팽팽하게 걸면 벨트의 곧은 부분이 두 원에 함께 접하는 직선 위에 놓입니다. 접점에서 반지름은 벨트에 수직이므로, 작은 반지름만큼을 큰 쪽에서 잘라 내면 빗변이 $\delta$이고 한 변이 $|r_1 - r_2|$인 직각삼각형이 나옵니다. 벨트를 엇갈려 걸면 반지름을 빼는 대신 더합니다. (3)의 두 식이 이 두 가지입니다.

(4)에서 $E$와 $F$가 $BC$를 직각으로 바라본다는 것만 알면 네 점이 한 원 위에 있다는 결론이 바로 나옵니다. 각이 직각이라는 정보를 원으로 바꾸어 읽는 이런 방법은 삼각형의 문제에서 자주 쓰입니다.

## 증명

:::idea
(2)에서는 $2S = ab\sin\omega_B + cd\sin\omega_D$와, 대각선 $AC$의 길이를 두 가지로 쓴 식을 제곱해서 더한다.
:::

:::hint[(2)]
$u = ab\cos\omega_B - cd\cos\omega_D$로 두고 $4S^2 + u^2$을 셈한다. $u$는 네 변만으로 정해진다.
:::

:::hint[(3)]
$M_j - T_j$는 모두 $\ell$에 수직이다. $M_1 - M_2$를 $\ell$을 따라가는 부분과 수직인 부분으로 나눈다.
:::

:::proof
아래에서 "꼴 (6)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "각 (2)" 등은 [[angle-in-the-plane|평면의 각]], "원주각 (4)"는 [[inscribed-angle-theorem|원주각과 중심각]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

**1의 증명.** 네 점의 절댓값은 모두 $5$이다. $B - A = -2 + 4i$, $C - B = -8 - 4i$, $D - C = 5 - 5i$, $A - D = 5 + 5i$, $C - A = -10$, $D - B = -3 - 9i$에서 길이가 나온다. $\operatorname{sa}(A, B, C) = 20$, $\operatorname{sa}(B, C, D) = 30$, $\operatorname{sa}(C, D, A) = 25$, $\operatorname{sa}(D, A, B) = 15$는 모두 양수이므로 $ABCD$는 볼록 사각형이다. $0$은 $A$와 $C$의 중점이므로 원주각 (4)에 의해 $\omega_B$와 $\omega_D$는 직각이다. $\operatorname{dot}(D - A, B - A) = \operatorname{dot}(-5 - 5i, -2 + 4i) = -10$이므로 각 (2)에 의해 $\cos\omega_A = \frac{-10}{5\sqrt{2} \cdot 2\sqrt{5}} = -\frac{1}{\sqrt{10}}$이다. $\operatorname{dot}(B - C, D - C) = \operatorname{dot}(8 + 4i, 5 - 5i) = 20$이므로 $\cos\omega_C = \frac{20}{4\sqrt{5} \cdot 5\sqrt{2}} = \frac{1}{\sqrt{10}}$이다.

**2의 증명.** $\beta = \omega_B = \angle_B(A, C)$, $\eta = \omega_D = \angle_D(C, A)$로 쓰자. 각 (2)에 의해 $|\operatorname{sa}(A, B, C)| = \frac{1}{2}ab\sin\beta$이고 $|\operatorname{sa}(C, D, A)| = \frac{1}{2}cd\sin\eta$이므로 $2S = ab\sin\beta + cd\sin\eta$이다. 또 $A - C = (A - B) - (C - B)$이고 $A - C = (A - D) - (C - D)$이므로 꼴 (6)과 각 (2)에 의해
$$
\begin{aligned}
|A - C|^2 &= a^2 + b^2 - 2ab\cos\beta \\
&= c^2 + d^2 - 2cd\cos\eta
\end{aligned}
$$
이다. $u = ab\cos\beta - cd\cos\eta$로 두면 $2u = a^2 + b^2 - c^2 - d^2$이다. 두 식을 제곱해서 더하고 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]를 쓰면
$$
\begin{aligned}
&4S^2 + u^2 \\
&\quad = a^2b^2 + c^2d^2 \\
&\qquad - 2abcd\cos(\beta + \eta) \\
&\quad = (ab + cd)^2 \\
&\qquad - 2abcd\bigl(1 + \cos(\beta + \eta)\bigr)
\end{aligned}
$$
이다. 그런데
$$
\begin{aligned}
&4(ab + cd)^2 - 4u^2 \\
&\ = \bigl(2ab + 2cd + 2u\bigr) \\
&\quad\ \cdot \bigl(2ab + 2cd - 2u\bigr) \\
&\ = \bigl((a + b)^2 - (c - d)^2\bigr) \\
&\quad\ \cdot \bigl((c + d)^2 - (a - b)^2\bigr) \\
&\ = 16(s - a)(s - b)(s - c)(s - d)
\end{aligned}
$$
이다. 둘째 등식에는 $2u = a^2 + b^2 - c^2 - d^2$을 넣었고, 마지막 등식은 $a + b + c - d = 2(s - d)$ 등에서 나온다. 앞의 식에 $4$를 곱하고 이 식을 넣어 $16$으로 나누면 첫 식이다.

$abcd > 0$이고 $1 + \cos(\beta + \eta) \ge 0$이므로 부등식이 성립한다. [[convex-quadrilateral|볼록 사각형과 평행사변형]]의 (2)에 의해 $0 < \beta + \eta < 2\pi$이다. $0 < x \le \pi$에서 $\cos x = -1$인 것은 각 (1)의 (ii)에 의해 $x = \pi$뿐이고, $\pi < x < 2\pi$이면 $\cos x = \cos(2\pi - x) > -1$이다. 그러므로 등호는 정확히 $\beta + \eta = \pi$일 때 성립하고, [[concyclic-points|한 원 위의 점]]의 (5)에 의해 이것은 네 꼭짓점이 한 원 위에 있다는 말이다.

**3의 증명.** $e$가 $\ell$의 방향이고 $|e| = 1$이라 하자. [[line-and-circle|직선과 원, 접선]]의 (2)에 의해 $M_j - T_j$는 $e$와의 $\operatorname{dot}$이 $0$이고 길이가 $r_j$이므로, 꼴 (5)의 (ii)에 의해 $M_j = T_j + \varepsilon_jr_j\,ie$이고 $\varepsilon_j$는 $1$이거나 $-1$이다. $\operatorname{crs}(e, M_j - T_j) = \varepsilon_jr_j \ne 0$이므로 $M_j$는 $\ell$ 위에 있지 않고, [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (5)의 (ii)에 의해 $M_1$과 $M_2$가 $\ell$의 같은 쪽에 있는 것은 정확히 $\varepsilon_1 = \varepsilon_2$일 때이다. $T_1 - T_2 = te$인 실수 $t$가 있으므로
$$
\begin{aligned}
&M_1 - M_2 \\
&\quad = te + (\varepsilon_1r_1 - \varepsilon_2r_2)\,ie
\end{aligned}
$$
이고 $\delta^2 = t^2 + (\varepsilon_1r_1 - \varepsilon_2r_2)^2$이다. 이것이 (i)과 (ii)이다.

$t^2 \ge 0$이므로 (i)과 같은 직선이 있으면 $\delta \ge |r_1 - r_2|$이고, (ii)와 같은 직선이 있으면 $\delta \ge r_1 + r_2 \ge |r_1 - r_2|$이다. 두 원이 바깥에서 접하면 $\delta = r_1 + r_2$이고 $(r_1 + r_2)^2 - (r_1 - r_2)^2 = 4r_1r_2$이다.

**4의 증명.** (i) $E - C$는 직선 $AC$를 따라가는 벡터이고 $E - B$는 직선 $AC$에 수직이므로 $\operatorname{dot}(B - E, C - E) = 0$이다. 원주각 (4)의 식에서 $A$, $B$, $P$의 자리에 $B$, $C$, $E$를 넣으면 $E$는 $B$와 $C$의 중점을 중심으로 하고 $B$와 $C$를 지나는 원 위에 있다. $F$도 같다.

(ii) $B - A = (F - A) + (B - F)$이고 $F - A$와 $B - F$는 모두 $B - A$의 실수배이다. $C - A = (F - A) + (C - F)$이고 $\operatorname{dot}(B - A, C - F) = 0$이므로 $\operatorname{dot}(B - A, C - A) = \operatorname{dot}(B - A, F - A)$이다. $B$와 $C$의 자리를 바꾸면 $E$에 관한 식이다.

(iii) $p = B - A$, $q = C - A$, $k = \operatorname{dot}(p, q)$로 두면 (ii)에 의해 $F - A = \frac{k}{|p|^2}p$, $E - A = \frac{k}{|q|^2}q$이다. 꼴 (6)에 의해
$$
\begin{aligned}
|F - E|^2 &= \frac{k^2}{|p|^2} + \frac{k^2}{|q|^2} \\
&\quad - \frac{2k^3}{|p|^2|q|^2} \\
&= \frac{k^2}{|p|^2|q|^2}|p - q|^2
\end{aligned}
$$
이다. $|p - q| = a$이고 각 (2)에 의해 $\frac{k}{|p||q|} = \cos\alpha$이다.
:::

## 예시와 반례

:::example[원 |Z| = 5 위의 사각형으로 한 확인]
(1)의 사각형에서 $\cos\omega_A = -\cos\omega_C$이므로 $\omega_A + \omega_C = \pi$이고, [[concyclic-points|한 원 위의 점]]의 (5)와 맞습니다. [[ptolemy-theorem|프톨레마이오스 정리]]는 $2\sqrt{5} \cdot 5\sqrt{2} + 4\sqrt{5} \cdot 5\sqrt{2} = 30\sqrt{10} = 10 \cdot 3\sqrt{10}$입니다. 넓이는 $S = 20 + 25 = 45$이고, 브라마굽타 공식은 $16S^2 = 4(ab + cd)^2 - (a^2 + b^2 - c^2 - d^2)^2 = 4 \cdot 90^2 - 0$에서 같은 값 $45$를 줍니다.
:::

:::example[삼각형 0, 14, 5 + 12i 의 두 수선의 발]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $\operatorname{dot}(B, C) = 70$입니다. $F = \tfrac{70}{196} \cdot 14 = 5$, $E = \tfrac{70}{169}(5 + 12i)$이고, $14 \cdot 5 = 70$과 $\tfrac{70}{169} \cdot 169 = 70$으로 (4)의 (ii)가 맞습니다. $\cos\alpha = \tfrac{70}{14 \cdot 13} = \tfrac{5}{13}$이고 $a = 15$이므로 $|E - F| = \tfrac{75}{13}$입니다. 점 $A$의 방멱으로 보면, $BC$를 지름으로 하는 원에 대한 $A$의 방멱이 $70$이라는 말입니다([[power-of-a-point|점의 원에 대한 방멱]]의 (2)).
:::

:::example[중심이 0과 13인 두 원의 접점 사이의 거리]
$M_1 = 0$, $r_1 = 5$, $M_2 = 13$, $r_2 = 1$이라 합시다. $\delta^2 = 169$이므로 두 중심이 같은 쪽에 있는 접선에서는 두 접점 사이의 거리가 $\sqrt{169 - 16} = \sqrt{153}$이고, 다른 쪽에 있는 접선에서는 $\sqrt{169 - 36} = \sqrt{133}$입니다.
:::

:::counterexample[네 변의 길이는 같고 넓이가 다른 두 사각형]
네 변의 길이만으로는 볼록 사각형의 넓이가 정해지지 않습니다. 네 변의 길이가 모두 $5$인 정사각형의 넓이는 $25$이고 브라마굽타 공식의 값도 $5 \cdot 5 = 25$입니다. 꼭짓점이 $0$, $5$, $8 + 4i$, $3 + 4i$인 마름모도 네 변의 길이가 모두 $5$이지만 넓이는 $20$입니다. 마름모의 $\omega_B$와 $\omega_D$는 같고 직각이 아니므로 네 꼭짓점이 한 원 위에 있지 않습니다.
:::

## 확인 질문

:::check[(2)의 식에서 $D$가 $A$로 다가가 $d$가 $0$에 가까워지면 어떤 공식이 보이는가?]
$d = 0$을 넣으면 오른쪽이 $s(s - a)(s - b)(s - c)$가 되고, 이것은 세 변의 길이가 $a$, $b$, $c$인 삼각형의 넓이의 제곱을 주는 헤론 공식의 모양입니다. 다만 $D = A$이면 $ABCD$는 볼록 사각형이 아니므로 (2)를 그대로 쓴 증명은 아닙니다. $13$, $14$, $15$를 넣으면 $s = 21$이고 $21 \cdot 8 \cdot 7 \cdot 6 = 7056 = 84^2$입니다.
:::

:::check[(4)에서 $\alpha$가 직각이면 $E$와 $F$는 어디인가?]
둘 다 $A$입니다. $B$에서 직선 $AC$에 내린 수선이 직선 $AB$이기 때문입니다. $\cos\alpha = 0$이므로 (iii)도 $|E - F| = 0$으로 맞고, (i)은 $A$가 $BC$를 지름으로 하는 원 위에 있다는 말이 됩니다.
:::
