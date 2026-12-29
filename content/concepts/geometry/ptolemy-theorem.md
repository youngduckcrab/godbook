---
title: 프톨레마이오스 정리
title_en: Ptolemy's Theorem
aliases: [톨레미 정리, 프톨레마이오스 부등식, 톨레미 부등식, 정오각형의 대각선, Ptolemy's theorem, Ptolemy's inequality]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "아무 네 점에서나 두 대각선의 길이의 곱은 마주 보는 변의 길이의 곱 두 개를 더한 것 이하이다. 서로 다른 네 점에서 등호는 네 점이 한 원 위에서 볼록 사각형을 이루거나, 한 직선 위에서 두 쌍이 엇갈려 놓일 때에만 성립한다. 정삼각형의 꼭짓점까지의 거리와 정오각형의 대각선과 변의 비를 이것으로 구한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, cosine-and-sine, definition-of-pi, roots-of-unity, plane-dot-and-cross, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, convex-quadrilateral, isosceles-triangle, concyclic-points]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, C Conjugation and absolute value, 18.2 Exercise, p.148"
    checked: original
    note: "세 복소수의 등식 u(v − w) + v(w − u) + w(u − v) = 0 과 삼각부등식으로 부등식을 증명하라는 연습문제이다. 한 점을 0 으로 옮기면 (1)의 증명에 쓰는 등식과 같다."
  - ref: petrunin-euclidean-plane
    loc: "6 Similar triangles, D Ptolemy's inequality, 6.12, p.48; 10 Inversion, C The method of inversion, 10.12 Ptolemy's identity, p.77–78; 9 Inscribed angles, E Arcs of circlines, 9.25 Exercise, p.71; 19 Geometric constructions, C Constructible numbers, 19.9 Exercise (a), p.160"
    checked: original
    note: "6.12 는 (1)을 닮은 삼각형으로 증명하고, 등호는 네 점이 한 직선이나 원 위에 이 순서로 놓일 때만 성립한다고 증명 없이 적는다. 10.12 는 (2)의 (iii)에서 (i)로 가는 방향으로, 한 직선 위의 경우는 항등식으로, 원의 경우는 반전으로 증명한다. 9.25 는 P 가 정삼각형의 외접원 위에 있을 때 가장 먼 꼭짓점까지의 거리가 나머지 두 거리의 합이라는 연습문제로, (3)의 등호의 경우이다. 19.9 (a)는 정오각형의 대각선이 변의 (1 + √5)/2 배임을 보이라는 연습문제이고 (4)의 값이다."
  - ref: planetmath-geometry
    loc: "Ptolemy's theorem, 51-00-PtolemysTheorem.tex:39–49; proof of Ptolemy's theorem, 51-00-ProofOfPtolemysTheorem.tex:29–45; proof of Ptolemy's inequality, 51-00-ProofOfPtolemysInequality.tex:40–71; Schooten theorem, 51-00-SchootenTheorem.tex:26–35"
    checked: original
    note: "둘째 항목은 닮은 삼각형 두 쌍으로 등식을, 셋째 항목은 점 하나를 더해 부등식과 등호의 조건을 증명한다. 셋째 항목은 등호가 정확히 원에 내접할 때라고 적는데, 네 점이 한 직선 위에 있는 경우는 말하지 않는다. 첫째 항목은 두 대각선이 모두 지름일 때 피타고라스 정리가 나온다고 적는다. 예시 '직사각형과 피타고라스 정리'와 같은 내용이다. 넷째 항목은 정삼각형의 외접원 위의 점에서 한 꼭짓점까지의 거리가 나머지 두 거리의 합이라는 정리로, 합동인 삼각형을 만들어 증명한다. (3)의 등호의 경우이다."
  - ref: planetmath-geometry
    loc: "pentagon, 51-00-Pentagon.tex:32–35"
    checked: original
    note: "정오각형의 대각선과 변의 비를 증명 없이 적는다. (4)의 값이다."
  - ref: mathlib4-euclidean-geometry
    loc: "mul_dist_add_mul_dist_eq_mul_dist_of_cospherical, Mathlib/Geometry/Euclidean/Sphere/Ptolemy.lean:57; mul_dist_le_mul_dist_add_mul_dist, Mathlib/Geometry/Euclidean/Inversion/Basic.lean:178"
    checked: original
    note: "앞의 것은 두 대각선이 만나는 네 점이 한 원 위에 있을 때의 등식이고, 뒤의 것은 반전과 삼각부등식으로 얻는 부등식이다."
  - ref: hol-light-plane-geometry
    loc: "PTOLEMY, 100/ptolemy.ml:45"
    checked: original
    note: "원 위의 네 점을 편각의 순서로 놓고 사인의 식으로 등식을 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, "사이에 있다", "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 볼록 사각형은 [[convex-quadrilateral|볼록 사각형과 평행사변형]], 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]], "한 원 위에 있다"는 [[concyclic-points|한 원 위의 점]]의 것이다. $\omega_5 = \exp(2\pi i/5)$는 [[roots-of-unity|1 의 n제곱근]]의 것이다.

다음이 성립한다. $A$, $B$, $C$, $D$, $P$는 평면의 점이다.

1. (**프톨레마이오스 부등식**) 점이 겹치더라도 언제나
   $$
   \begin{aligned}
   &|A - C|\,|B - D| \\
   &\quad \le |A - B|\,|C - D| \\
   &\qquad + |B - C|\,|A - D|
   \end{aligned}
   $$
   이다.
2. (**등호**) $A$, $B$, $C$, $D$가 서로 다르면 다음 세 말은 서로 동치이다.
   - (i) (1)에서 등호가 성립한다.
   - (ii) $\dfrac{(A - B)(C - D)}{(B - C)(A - D)}$가 양의 실수이다.
   - (iii) $ABCD$가 네 꼭짓점이 한 원 위에 있는 볼록 사각형이거나, 네 점이 한 직선 위에 있고 $A$와 $C$ 가운데 정확히 하나가 $B$와 $D$ 사이에 있다.

   특히 네 꼭짓점이 한 원 위에 있는 볼록 사각형에서 두 대각선의 길이의 곱은 마주 보는 두 변의 길이의 곱을 두 쌍에서 더한 것과 같다. 이것이 **프톨레마이오스 정리**(Ptolemy's theorem)이다.
3. (**정삼각형의 세 꼭짓점까지의 거리**) $ABC$가 정삼각형이면
   $$
   |P - C| \le |P - A| + |P - B|
   $$
   이다. 등호는 정확히 $P = A$이거나 $P = B$이거나, $P$가 $A$, $B$, $C$를 지나는 원 위에 있으면서 직선 $AB$의 $C$와 다른 쪽에 있을 때 성립한다.
4. (**정오각형의 대각선**) 정수 $j$, $k$에 대하여, $j - k$를 $5$로 나눈 나머지가 $1$이나 $4$이면 $|\omega_5^j - \omega_5^k| = |1 - \omega_5|$이고, $2$나 $3$이면 $|\omega_5^j - \omega_5^k| = |1 - \omega_5^2|$이다. 두 길이의 비는
   $$
   \frac{|1 - \omega_5^2|}{|1 - \omega_5|} = \frac{1 + \sqrt{5}}{2}
   $$
   이다.
:::

:::english
Points of the plane, "between" and "collinear" are as in "Segments and Rays in the Plane", the two sides of a line as in "Signed Area and the Two Sides of a Line", triangles as in "Barycentric Coordinates with Respect to a Triangle", convex quadrilaterals as in "Convex Quadrilaterals and Parallelograms", equilateral triangles as in "Isosceles and Equilateral Triangles", and "concyclic" as in "Concyclic Points". The number $\omega_5 = \exp(2\pi i/5)$ is as in "Roots of Unity".

The following hold, where $A$, $B$, $C$, $D$, $P$ are points of the plane.

1. (**Ptolemy's inequality**) Even if some of the points coincide,
   $$
   \begin{aligned}
   &|A - C|\,|B - D| \\
   &\quad \le |A - B|\,|C - D| \\
   &\qquad + |B - C|\,|A - D|.
   \end{aligned}
   $$
2. (**Equality**) If $A$, $B$, $C$, $D$ are distinct, the following three statements are equivalent.
   - (i) Equality holds in (1).
   - (ii) $\dfrac{(A - B)(C - D)}{(B - C)(A - D)}$ is a positive real number.
   - (iii) $ABCD$ is a convex quadrilateral whose four vertices are concyclic, or the four points are collinear and exactly one of $A$ and $C$ is between $B$ and $D$.

   In particular, in a convex quadrilateral whose four vertices are concyclic, the product of the lengths of the two diagonals equals the sum of the products of the lengths of opposite sides over the two pairs. This is **Ptolemy's theorem**.
3. (**Distances to the vertices of an equilateral triangle**) If $ABC$ is an equilateral triangle, then
   $$
   |P - C| \le |P - A| + |P - B|.
   $$
   Equality holds exactly when $P = A$, or $P = B$, or $P$ is on the circle through $A$, $B$, $C$ and on the side of the line $AB$ not containing $C$.
4. (**Diagonals of a regular pentagon**) For integers $j$, $k$, if the remainder of $j - k$ on division by $5$ is $1$ or $4$, then $|\omega_5^j - \omega_5^k| = |1 - \omega_5|$, and if it is $2$ or $3$, then $|\omega_5^j - \omega_5^k| = |1 - \omega_5^2|$. The ratio of the two lengths is
   $$
   \frac{|1 - \omega_5^2|}{|1 - \omega_5|} = \frac{1 + \sqrt{5}}{2}.
   $$
:::

## 직관

네 점을 잇는 여섯 선분을 둘씩 짝지으면 마주 보는 짝이 세 쌍 나옵니다. 쌍마다 길이를 곱해 세 수를 만들면, 이 세 수는 삼각형의 세 변처럼 어느 하나도 나머지 둘의 합보다 클 수 없습니다. 실제로 증명도 그렇게 합니다. 세 곱은 더해서 맞아떨어지는 세 복소수의 절댓값이고, (1)은 그 세 복소수에 쓴 삼각부등식입니다.

삼각부등식에서 등호는 두 복소수가 같은 방향일 때 성립합니다. 여기서 "같은 방향"은 네 점으로 만든 비가 양의 실수라는 말이고, 비가 실수라는 것은 네 점이 한 원이나 한 직선 위에 있다는 말입니다. 부호가 양수라는 것까지 더하면 네 점이 $A$, $B$, $C$, $D$의 차례로 놓인다는 말이 됩니다.

한 원 위의 네 점을 잇는 여섯 현 가운데 다섯의 길이를 알면 이 정리로 나머지 하나의 길이가 나옵니다. (4)가 그런 셈입니다. 정오각형의 변과 대각선만으로 된 사각형에 정리를 쓰면 이차방정식 하나가 나오고, 그 근이 황금비입니다.

## 증명

:::idea
전개하면 $(A - B)(C - D) + (B - C)(A - D) = (A - C)(B - D)$이다. 여기에 삼각부등식을 쓴다.
:::

:::hint[(2)]
$x = \dfrac{B - A}{D - A}$, $y = \dfrac{D - C}{B - C}$로 두면 (ii)의 비는 $-xy$이다. 비가 실수일 때 두 수의 허수부의 부호를 견준다.
:::

:::hint[(4)]
네 점 $1$, $\omega_5$, $\omega_5^2$, $\omega_5^3$에 (2)를 쓴다. 변이 셋, 대각선이 셋이다.
:::

:::proof
아래에서 "삼각부등식 (3)" 등은 [[complex-triangle-inequality|복소수의 삼각부등식]], "원 위 (3)" 등은 [[concyclic-points|한 원 위의 점]], "꼴 (8)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

**1의 증명.** $p = (A - B)(C - D)$, $q = (B - C)(A - D)$로 두자. 전개하면(아래에서 $AC$ 등은 두 복소수의 곱이다)
$$
\begin{aligned}
p &= AC - AD - BC + BD, \\
q &= AB - BD - AC + CD
\end{aligned}
$$
이므로 $p + q = AB - AD - BC + CD = (A - C)(B - D)$이다. 삼각부등식 (2)에 의해 $|p + q| \le |p| + |q|$이고, 곱의 절댓값은 절댓값의 곱이다.

**2의 증명.** ((i)과 (ii)) 네 점이 서로 다르므로 $p \ne 0$, $q \ne 0$이다. 삼각부등식 (3)에 의해 $|p + q| = |p| + |q|$인 것은 정확히 $p = cq$인 $0$ 이상인 실수 $c$가 있을 때이고, $p \ne 0$이므로 $c > 0$이다. 이것은 $r = p/q$가 양의 실수라는 말이다.

((ii)와 (iii)) 원 위 (3)을 네 점 $A$, $C$, $B$, $D$에 이 차례로 쓰면 거기 나오는 비는 $\frac{(A - B)(C - D)}{(C - B)(A - D)} = -r$이다. 따라서 $r$이 실수인 것은 정확히 네 점이 한 원 위에 있거나 한 직선 위에 있을 때이다. (ii)와 (iii)은 모두 이것을 포함하므로, $r$이 실수라고 하고 $r > 0$이라는 조건을 (iii)과 견주면 된다.

$x = \frac{B - A}{D - A}$, $y = \frac{D - C}{B - C}$로 두면
$$
r = \frac{A - B}{A - D} \cdot \frac{C - D}{B - C} = -xy
$$
이다.

네 점이 한 직선 위에 있으면 꼴 (8)에 의해 $x$와 $y$는 $0$이 아닌 실수이다. [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (7)의 (ii)에 의해 $x < 0$인 것은 정확히 $A$가 $B$와 $D$ 사이에 있을 때이고, $y < 0$인 것은 정확히 $C$가 $B$와 $D$ 사이에 있을 때이다. $r > 0$인 것은 정확히 $x$와 $y$ 가운데 하나만 음수일 때이다.

네 점이 한 원 위에 있으면 어느 세 점도 한 직선 위에 있지 않으므로 $x$는 실수가 아니다. $y = -\frac{r}{x} = -\frac{r\overline{x}}{|x|^2}$이므로 $\operatorname{Im} y = \frac{r}{|x|^2}\operatorname{Im} x$이고, $r > 0$인 것은 정확히 $\operatorname{Im} x$와 $\operatorname{Im} y$의 부호가 같을 때이다. 꼴 (8)에 의해 $\operatorname{Im} x$의 부호는 $\operatorname{crs}(D - A, B - A) = 2\operatorname{sa}(A, D, B) = -2\operatorname{sa}(B, D, A)$의 부호와 같고, $\operatorname{Im} y$의 부호는 $\operatorname{crs}(B - C, D - C) = 2\operatorname{sa}(C, B, D) = 2\operatorname{sa}(B, D, C)$의 부호와 같다. 그러므로 $r > 0$인 것은 정확히 $A$와 $C$가 직선 $BD$의 다른 쪽에 있을 때이고, 원 위 (6)에 의해 이것은 $ABCD$가 볼록 사각형이라는 말이다.

**3의 증명.** 정삼각형의 한 변의 길이를 $s$라 하고, (1)을 네 점 $A$, $P$, $B$, $C$에 이 차례로 쓰면
$$
\begin{aligned}
&|A - B|\,|P - C| \\
&\quad \le |A - P|\,|B - C| \\
&\qquad + |P - B|\,|A - C|
\end{aligned}
$$
이다. $s$로 나누면 부등식이 나온다. $P = A$이거나 $P = B$이면 양쪽이 모두 $s$이고, $P = C$이면 $0 < 2s$이다. $P$가 세 꼭짓점과 다르면, $A$, $B$, $C$가 한 직선 위에 있지 않으므로 (2)에 의해 등호는 정확히 네 점이 한 원 위에 있고 $APBC$가 볼록 사각형일 때 성립한다. 원 위 (6)에 의해 이것은 $P$가 세 꼭짓점을 지나는 원 위에 있고 $P$와 $C$가 직선 $AB$의 다른 쪽에 있다는 말이다.

**4의 증명.** $\zeta = \omega_5$로 쓴다. $|\zeta| = 1$이고 $\zeta^5 = 1$이므로 $|\zeta^j - \zeta^k| = |\zeta^{j - k} - 1|$이고 이 값은 $j - k$를 $5$로 나눈 나머지로 정해진다. $\zeta^4 = \overline{\zeta}$, $\zeta^3 = \overline{\zeta^2}$이므로 $|1 - \zeta^4| = |1 - \zeta|$이고 $|1 - \zeta^3| = |1 - \zeta^2|$이다. $s = |1 - \zeta|$, $e = |1 - \zeta^2|$으로 두면 [[roots-of-unity|1 의 n제곱근]]의 (1)에 의해 둘 다 $0$이 아니다.

$A = 1$, $B = \zeta$, $C = \zeta^2$, $D = \zeta^3$에서 (2)의 비를 셈하면, $1 - \zeta^3 = -\zeta^3(1 - \zeta^2) = -\zeta^3(1 - \zeta)(1 + \zeta)$이므로
$$
\begin{aligned}
&\frac{(1 - \zeta)(\zeta^2 - \zeta^3)}{(\zeta - \zeta^2)(1 - \zeta^3)} \\
&\quad = \frac{\zeta(1 - \zeta)}{1 - \zeta^3} \\
&\quad = -\frac{1}{\zeta^2 + \zeta^3}
\end{aligned}
$$
이다. $\zeta^2 + \zeta^3 = \zeta^2 + \overline{\zeta^2} = 2\cos\frac{4\pi}{5}$이고, $\frac{\pi}{2} < \frac{4\pi}{5} < \pi$이므로 [[angle-in-the-plane|평면의 각]]의 (1)의 (ii)와 $\cos\frac{\pi}{2} = 0$([[definition-of-pi|원주율]])에 의해 이 값은 음수이다. 그러므로 비는 양의 실수이고 (2)에 의해 (1)에서 등호가 성립한다. $|A - C| = |B - D| = |A - D| = e$이고 $|A - B| = |B - C| = |C - D| = s$이므로 $e^2 = s^2 + se$이다. $t = e/s > 0$은 $t^2 - t - 1 = 0$을 만족하고, 이 방정식의 양수인 근은 $\frac{1 + \sqrt{5}}{2}$ 하나이다.
:::

## 예시와 반례

:::example[직사각형과 피타고라스 정리]
원 $|Z| = 5$ 위의 네 점 $3 + 4i$, $-3 + 4i$, $-3 - 4i$, $3 - 4i$는 변의 길이가 $6$과 $8$인 직사각형의 꼭짓점입니다. 두 대각선은 모두 지름이어서 길이가 $10$이고, 정리는 $10 \cdot 10 = 6 \cdot 6 + 8 \cdot 8$입니다. 직사각형에서 이 정리는 피타고라스 정리와 같은 말입니다.
:::

:::example[한 직선 위의 네 점]
$A = 0$, $B = 1$, $C = 3$, $D = 7$이면 왼쪽은 $3 \cdot 6 = 18$이고 오른쪽은 $1 \cdot 4 + 2 \cdot 7 = 18$로 등호가 성립합니다. $C$는 $B$와 $D$ 사이에 있고 $A$는 그렇지 않으므로 (2)의 (iii)과 맞습니다. $B$와 $C$의 이름을 맞바꾸어 $B = 3$, $C = 1$로 하면 $A$와 $C$가 모두 $B$와 $D$ 사이에 있지 않습니다. 이때 왼쪽은 $1 \cdot 4 = 4$, 오른쪽은 $3 \cdot 6 + 2 \cdot 7 = 32$입니다.
:::

:::counterexample[원 위에 있지만 차례가 다른 네 점]
네 점이 한 원 위에 있기만 해서는 등호가 성립하지 않습니다. 첫 예의 네 점을 $A = 3 + 4i$, $B = -3 - 4i$, $C = -3 + 4i$, $D = 3 - 4i$의 차례로 적으면 $|A - C||B - D| = 6 \cdot 6 = 36$이고 오른쪽은 $10 \cdot 10 + 8 \cdot 8 = 164$입니다. $ABCD$가 볼록 사각형이 아니기 때문입니다.
:::

## 확인 질문

:::check[네 점 가운데 겹치는 것이 있으면 (1)에서 등호는 언제 성립하는가?]
$A = B$이면 양쪽이 모두 $|A - C||A - D|$로 등호가 성립합니다. $B = C$, $C = D$, $D = A$일 때도 같습니다. $A = C$이면 왼쪽은 $0$이고 오른쪽은 $2|A - B||A - D|$이므로, $B$나 $D$가 $A$와 겹칠 때만 등호가 성립합니다. $B = D$일 때도 같은 꼴입니다.
:::

:::check[한 변의 길이가 $1$인 정사각형의 꼭짓점을 차례로 $A$, $B$, $C$, $D$라 할 때, 네 점을 지나는 원의 점 가운데 직선 $AB$의 $C$와 다른 쪽에 있는 $P$에 대하여 $|P - C| + |P - D|$와 $|P - A| + |P - B|$의 비는 얼마인가?]
$1 + \sqrt{2}$입니다. 볼록 사각형 $APBC$와 $APBD$에 정리를 씁니다. 대각선 $AB$의 길이는 $1$, $|A - C| = |B - D| = \sqrt{2}$이므로 앞의 것에서 $|P - C| = |P - A| + \sqrt{2}|P - B|$, 뒤의 것에서 $|P - D| = \sqrt{2}|P - A| + |P - B|$입니다. 더하면 $(1 + \sqrt{2})(|P - A| + |P - B|)$입니다.
:::
