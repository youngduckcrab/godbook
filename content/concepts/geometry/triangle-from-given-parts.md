---
title: 주어진 변과 각으로 삼각형 정하기
title_en: Triangles with Given Sides and Angles
aliases: [세 변의 길이가 주어진 삼각형, 삼각형의 결정 조건, 삼각부등식과 삼각형의 존재, 두 변과 끼이지 않은 각, 반각 공식, 삼각형 풀기, 반둘레, solving triangles, existence of a triangle with given sides, ambiguous case, SSA, half-angle formulas, semiperimeter]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "양수 셋이 삼각형의 세 변의 길이인 것은 정확히 어느 수도 나머지 두 수의 합보다 작을 때이고, 그런 삼각형은 합동을 빼고 하나이다. 두 변과 끼인각, 한 변과 양 끝 각에 대해서도 언제 삼각형이 있는지를 정하고, 두 변과 끼이지 않은 각에서는 삼각형이 없거나 하나이거나 둘인 경우를 모두 가른다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-number, complex-field, modulus-of-complex-number, complex-triangle-inequality, segments-and-rays-in-the-plane, plane-dot-and-cross, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, cosine-and-sine, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, periodicity-of-trigonometric-functions, directed-angle, angle-in-the-plane, angle-sum-of-a-triangle, triangle-congruence, law-of-cosines, law-of-sines]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "3 Half-planes, E Triangle with given sides, 3.18 Theorem, p.29; 7 Parallel lines, E The method of coordinates, 7.25 Exercise, p.56"
    checked: original
    note: "출처의 3.18 은 0 < a ⩽ b ⩽ c ⩽ a + b 이면 세 변의 길이가 a, b, c 인 삼각형이 있다고 진술하고, 각에 따라 맞은편 변의 길이가 연속으로 변한다는 것과 사잇값 정리로 증명한다. 출처의 삼각형은 한 직선 위의 세 점도 포함한다. (1)의 마지막 문장이 그 꼴이다. 7.25 는 같은 정리를 좌표로 다시 증명하라는 연습문제이고, 이 항목의 증명이 그 길이다."
  - ref: planetmath-geometry
    loc: "triangle solving, 51-00-TriangleSolving.tex:46–100; SSA, 51M99-SSA.tex:41–51"
    checked: original
    note: "주어진 것을 ASA, SSS, SAS, SSA 의 네 경우로 나누어 나머지를 셈하는 식을 적는다. SSA 에서는 sin β = b sin α/a 가 1 보다 크면 삼각형이 없고, 1 보다 작으면 β 의 두 값 β₁ < β₂ = 180° − β₁ 가운데 β₁ > α 이면 삼각형이 둘이고 β₁ ⩽ α 이면 하나라고 적는다. 이 항목은 β 대신 c 의 이차방정식의 양의 근을 세고, 근이 없거나 겹치는 경우까지 함께 가른다. SSA 항목은 끼이지 않은 각이 직각이거나 둔각이면 합동이 정해진다고 증명 없이 적는다."
  - ref: planetmath-geometry
    loc: "sine of angle of triangle, 51M04-SineOfAngleOfTriangle.tex:45–65; proof of Mollweide's equations, 51-00-ProofOfMollweidesEquations.tex:47–52"
    checked: original
    note: "앞의 항목은 코사인 법칙과 반각 공식으로 sin(α/2) 를 세 변의 길이로 적는다. (5)의 둘째 식을 s 없이 적은 것이다. 같은 자리에서 sin α 를 네 인수의 곱의 제곱근으로 적으며, (1)의 y 의 식과 같은 계산이다. 뒤의 항목은 반둘레 s 로 쓴 반각의 식 둘을 증명 없이 쓴다. sin(α/2) 의 식은 (5)의 둘째 식이고, cos(β/2) 로 적힌 √(s(s − a)/(bc)) 는 (5)의 첫 식의 cos(α/2) 의 값이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 거리는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{sa}$와 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 각은 [[angle-in-the-plane|평면의 각]], 합동과 삼각형의 변의 길이 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, 각 $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$는 [[triangle-congruence|삼각형의 합동]]의 것이다. "합동을 빼고 하나 있다"는 말은 그런 삼각형이 있고 그런 두 삼각형은 언제나 합동이라는 뜻이다.

다음이 성립한다.

1. (**세 변**) $a$, $b$, $c$가 양의 실수라 하자. 세 변의 길이가 차례로 $a$, $b$, $c$인 삼각형 $ABC$가 있는 것은 정확히
   $$
   \begin{gathered}
   a < b + c, \quad b < c + a, \\
   c < a + b
   \end{gathered}
   $$
   일 때이고, 이때 그런 삼각형은 합동을 빼고 하나이다. $A = 0$, $B = c$로 두면 $C = x + yi$ ($x$, $y$는 실수)가 이 조건을 만족하는 것은 정확히
   $$
   \begin{aligned}
   x &= \frac{b^2 + c^2 - a^2}{2c}, \\
   4c^2y^2 &= (a + b + c) \\
   &\qquad \cdot (-a + b + c) \\
   &\qquad \cdot (a - b + c) \\
   &\qquad \cdot (a + b - c)
   \end{aligned}
   $$
   일 때이다. 따라서 그런 점 $C$는 직선 $AB$의 두 쪽에 하나씩 있다. 세 부등식의 $<$를 $\le$로 바꾸면, 그것은 $|B - C| = a$, $|C - A| = b$, $|A - B| = c$인 세 점이 있다는 것과 동치이다. 이때는 세 점이 한 직선 위에 있을 수도 있다.
2. (**두 변과 끼인각**) $b > 0$, $c > 0$이고 $0 < \alpha < \pi$이면, 두 변의 길이가 $b$, $c$이고 그 끼인각이 $\alpha$인 삼각형이 합동을 빼고 하나 있다. $A = 0$, $B = c$, $C = b\exp(i\alpha)$가 그런 삼각형이다.
3. (**한 변과 양 끝 각**) $c > 0$, $\alpha > 0$, $\beta > 0$이라 하자. 한 변의 길이가 $c$이고 $A$와 $B$에서의 각이 $\alpha$, $\beta$인 삼각형이 있는 것은 정확히 $\alpha + \beta < \pi$일 때이고, 이때 그런 삼각형은 합동을 빼고 하나이다. 따라서 $\alpha$, $\beta$, $\gamma$가 양수이고 합이 $\pi$이면 세 각이 $\alpha$, $\beta$, $\gamma$인 삼각형이 있다.
4. (**두 변과 끼이지 않은 각**) $a > 0$, $b > 0$이고 $0 < \alpha < \pi$라 하자. 두 변의 길이가 $a$, $b$이고 $A$에서의 각이 $\alpha$인 삼각형의 $c$는 정확히 이차방정식
   $$
   c^2 - 2(b\cos\alpha)c + b^2 - a^2 = 0
   $$
   의 양의 근이고, 양의 근 하나마다 그런 삼각형이 합동을 빼고 하나씩 있다. 양의 근의 개수는 다음과 같다.
   - (i) $a > b$이면 하나이다.
   - (ii) $a = b$이면, $\alpha$가 예각일 때 하나이고 아니면 없다.
   - (iii) $a < b$이고 $\alpha$가 예각이면, $a < b\sin\alpha$일 때 없고, $a = b\sin\alpha$일 때 하나이고 이때 $\beta$는 직각이며, $b\sin\alpha < a$일 때 둘이다. 둘일 때 두 삼각형의 $\beta$는 서로 다르고 합이 $\pi$이다.
   - (iv) $a < b$이고 $\alpha$가 예각이 아니면 없다.
5. (**반각의 식**) $ABC$가 삼각형이고 $s = \dfrac{a + b + c}{2}$이면
   $$
   \begin{aligned}
   \Bigl(\cos\frac{\alpha}{2}\Bigr)^2 &= \frac{s(s - a)}{bc}, \\
   \Bigl(\sin\frac{\alpha}{2}\Bigr)^2 &= \frac{(s - b)(s - c)}{bc}
   \end{aligned}
   $$
   이다. $s$를 삼각형의 **반둘레**(semiperimeter)라 한다. $s$, $s - a$, $s - b$, $s - c$는 모두 양수이다.
:::

:::english
Points of the plane and distances are as in "Segments and Rays in the Plane", $\operatorname{sa}$ and the two sides of a line as in "Signed Area and the Two Sides of a Line", triangles as in "Barycentric Coordinates with Respect to a Triangle", angles as in "Angles in the Plane", and congruence, the side lengths $a = |B - C|$, $b = |C - A|$, $c = |A - B|$ and the angles $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$ of a triangle as in "Congruence of Triangles". "Exactly one up to congruence" means that such a triangle exists and any two such triangles are congruent.

The following hold.

1. (**Three sides**) Let $a$, $b$, $c$ be positive real numbers. A triangle $ABC$ whose side lengths are $a$, $b$, $c$ in this order exists if and only if
   $$
   \begin{gathered}
   a < b + c, \quad b < c + a, \\
   c < a + b,
   \end{gathered}
   $$
   and then there is exactly one up to congruence. With $A = 0$ and $B = c$, the point $C = x + yi$ ($x$, $y$ real) satisfies the condition if and only if
   $$
   \begin{aligned}
   x &= \frac{b^2 + c^2 - a^2}{2c}, \\
   4c^2y^2 &= (a + b + c) \\
   &\qquad \cdot (-a + b + c) \\
   &\qquad \cdot (a - b + c) \\
   &\qquad \cdot (a + b - c).
   \end{aligned}
   $$
   Hence there is one such point $C$ on each side of the line $AB$. If $<$ is replaced by $\le$ in the three inequalities, they are equivalent to the existence of three points with $|B - C| = a$, $|C - A| = b$, $|A - B| = c$; these points may then be collinear.
2. (**Two sides and the included angle**) If $b > 0$, $c > 0$ and $0 < \alpha < \pi$, there is exactly one triangle up to congruence with two sides of lengths $b$, $c$ and included angle $\alpha$. The points $A = 0$, $B = c$, $C = b\exp(i\alpha)$ form such a triangle.
3. (**One side and the two adjacent angles**) Let $c > 0$, $\alpha > 0$, $\beta > 0$. A triangle with one side of length $c$ and angles $\alpha$, $\beta$ at $A$ and $B$ exists if and only if $\alpha + \beta < \pi$, and then there is exactly one up to congruence. Hence, if $\alpha$, $\beta$, $\gamma$ are positive with sum $\pi$, there is a triangle with angles $\alpha$, $\beta$, $\gamma$.
4. (**Two sides and an angle not included**) Let $a > 0$, $b > 0$ and $0 < \alpha < \pi$. For triangles with two sides of lengths $a$, $b$ and angle $\alpha$ at $A$, the possible values of $c$ are exactly the positive roots of the quadratic equation
   $$
   c^2 - 2(b\cos\alpha)c + b^2 - a^2 = 0,
   $$
   and for each positive root there is exactly one such triangle up to congruence. The number of positive roots is as follows.
   - (i) If $a > b$, it is one.
   - (ii) If $a = b$, it is one when $\alpha$ is acute and zero otherwise.
   - (iii) If $a < b$ and $\alpha$ is acute, it is zero when $a < b\sin\alpha$; it is one when $a = b\sin\alpha$, and then $\beta$ is a right angle; it is two when $b\sin\alpha < a$. When there are two, the angles $\beta$ of the two triangles are different and have sum $\pi$.
   - (iv) If $a < b$ and $\alpha$ is not acute, it is zero.
5. (**Half-angle formulas**) If $ABC$ is a triangle and $s = \dfrac{a + b + c}{2}$, then
   $$
   \begin{aligned}
   \Bigl(\cos\frac{\alpha}{2}\Bigr)^2 &= \frac{s(s - a)}{bc}, \\
   \Bigl(\sin\frac{\alpha}{2}\Bigr)^2 &= \frac{(s - b)(s - c)}{bc}.
   \end{aligned}
   $$
   The number $s$ is called the **semiperimeter** of the triangle. The numbers $s$, $s - a$, $s - b$, $s - c$ are all positive.
:::

## 직관

합동 조건은 "이만큼 알려 주면 삼각형은 많아야 하나"라는 말이었습니다. 이 항목은 남은 물음, "그런 삼각형이 정말 있는가"에 답합니다.

막대 세 개로 삼각형을 만들어 봅시다. 가장 긴 막대를 바닥에 놓고 나머지 둘을 양 끝에 세워 안쪽으로 눕히면, 두 막대의 길이의 합이 바닥보다 길 때만 끝이 바닥 위에서 만납니다. 합이 바닥과 똑같으면 두 막대가 바닥에 납작하게 붙습니다. (1)이 이 말입니다.

두 변과 끼이지 않은 각을 알려 주면 일이 복잡해집니다. $A$에서 바닥과 각 $\alpha$를 이루는 길이 $b$의 막대를 세우고, 그 끝 $C$에 길이 $a$의 줄을 매답니다. 줄 끝이 바닥 반직선에 닿는 자리가 $B$입니다. $C$의 높이가 $b\sin\alpha$이므로, 줄이 이보다 짧으면 닿지 않고, 똑같으면 바로 아래 한 곳에 닿습니다. 줄이 조금 더 길면 앞뒤 두 곳에 닿고, $b$보다 길어지면 뒤쪽 자리는 $A$의 뒤로 넘어가 버려 앞쪽 하나만 남습니다. (4)의 표는 $\alpha$가 예각일 때 이 네 장면을 차례로 적고, $\alpha$가 직각이거나 둔각인 때를 더한 것입니다.

## 증명

:::idea
$A = 0$, $B = c$로 두고 $C$의 좌표를 직접 푼다. 끼이지 않은 각의 경우는 코사인 법칙을 $c$에 대한 이차방정식으로 읽고 양의 근을 센다.
:::

:::hint[(1)]
$x^2 + y^2 = b^2$과 $(x - c)^2 + y^2 = a^2$을 풀어라. $4c^2y^2 = (2bc)^2 - (b^2 + c^2 - a^2)^2$을 인수분해하라.
:::

:::hint[(3)]
$b = c\sin\beta/\sin(\alpha + \beta)$일 수밖에 없다. $C = b\exp(i\alpha)$로 두고 $C - B$를 계산해 보라.
:::

:::hint[(4)]
이차방정식을 $(c - b\cos\alpha)^2 = a^2 - (b\sin\alpha)^2$으로 고쳐 써라.
:::

:::proof
아래에서 "합동 (2)" 등은 [[triangle-congruence|삼각형의 합동]], "각 (2)" 등은 [[angle-in-the-plane|평면의 각]], "코사인 법칙"은 [[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (1)이다. 실수를 복소수 자리에 쓰면 허수부가 $0$인 복소수로 읽는다.

**1의 증명.** *필요한 조건.* 세 점의 거리가 $a$, $b$, $c$이면 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (5)에 의해 $c \le a + b$이고 나머지 둘도 $\le$로 성립한다. $c = a + b$이면 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)에 의해 $C$가 선분 $AB$에 속하므로 세 점은 한 직선 위에 있다. 따라서 삼각형이면 세 부등식은 모두 $<$로 성립한다.

*점 $C$의 식.* $A = 0$, $B = c$, $C = x + yi$라 하자. $|C - A| = b$이고 $|C - B| = a$인 것은 $x^2 + y^2 = b^2$이고 $(x - c)^2 + y^2 = a^2$인 것이다. 둘째 식을 첫째 식에서 빼면 $2cx - c^2 = b^2 - a^2$이므로, 두 식은 함께
$$
\begin{gathered}
x = \frac{b^2 + c^2 - a^2}{2c}, \\
y^2 = b^2 - x^2
\end{gathered}
$$
인 것과 동치이다. $4c^2$을 곱하면
$$
\begin{aligned}
4c^2y^2 &= (2bc)^2 - (b^2 + c^2 - a^2)^2 \\
&= \bigl((b + c)^2 - a^2\bigr) \\
&\qquad \cdot \bigl(a^2 - (b - c)^2\bigr)
\end{aligned}
$$
이고, 두 인수를 다시 제곱의 차로 나누면 진술의 식이다.

*충분하다는 것.* 세 부등식이 $\le$로 성립하면 네 인수가 모두 $0$ 이상이므로 식을 만족하는 실수 $y$가 있고([[square-root-exists|제곱근의 존재]]의 (1)), 세 점이 있다. 세 부등식이 $<$로 성립하면 네 인수가 모두 양수이므로 $y$는 부호가 반대인 두 값을 갖는다. $\operatorname{sa}(A, B, C) = \frac{1}{2}cy$이므로 두 점 $C$는 직선 $AB$의 서로 다른 쪽에 있고, 어느 것이든 $ABC$는 삼각형이다. 그런 두 삼각형이 합동인 것은 합동 (2)이다.

**2의 증명.** $C = b\exp(i\alpha)$이면 $|C| = b$이고 $C/B = (b/c)\exp(i\alpha)$이므로 [[directed-angle|방향각]]의 (1)의 (i)에 의해 $\alpha \in \operatorname{dang}_A(B, C)$이다. $0 < \alpha < \pi$이므로 각의 정의에 의해 $\angle_A(B, C) = \alpha$이고, 각 (3)의 (ii)에 의해 세 점은 한 직선 위에 있지 않다. 그런 두 삼각형이 합동인 것은 합동 (3)이다.

**3의 증명.** 그런 삼각형이 있으면 $\alpha + \beta = \pi - \gamma < \pi$이다([[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1), (5)). 거꾸로 $\alpha + \beta < \pi$라 하자. 각 (1)에 의해 $\sin\alpha$, $\sin\beta$, $\sin(\alpha + \beta)$는 모두 양수이다.
$$
\begin{gathered}
p = \frac{c\sin\alpha}{\sin(\alpha + \beta)}, \quad q = \frac{c\sin\beta}{\sin(\alpha + \beta)}, \\
A = 0, \quad B = c, \quad C = q\exp(i\alpha)
\end{gathered}
$$
로 둔다. (2)에 의해 $ABC$는 삼각형이고 $\angle_A(B, C) = \alpha$이다. 또
$$
q\exp(i\alpha) + p\exp(-i\beta) = c
$$
이다. 왼쪽의 실수부는
$$
\begin{aligned}
&\frac{c(\sin\beta\cos\alpha + \sin\alpha\cos\beta)}{\sin(\alpha + \beta)} = c
\end{aligned}
$$
이고([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1)) 허수부는 $\sin\beta\sin\alpha - \sin\alpha\sin\beta$의 실수배로 $0$이기 때문이다. 따라서 $C - B = -p\exp(-i\beta)$이고 $A - B = -c$이므로
$$
A - B = \frac{c}{p}\exp(i\beta)(C - B)
$$
이다. 방향각의 (1)의 (i)에 의해 $\beta \in \operatorname{dang}_B(C, A)$이고 $0 < \beta < \pi$이므로 $\angle_B(C, A) = \beta$이다. 그런 두 삼각형이 합동인 것은 합동 (4)이다. 마지막 문장은 $c = 1$로 두고 각의 합을 쓰면 나온다.

**4의 증명.** 그런 삼각형이 있으면 코사인 법칙 $a^2 = b^2 + c^2 - 2bc\cos\alpha$에 의해 $c$는 방정식의 양의 근이다. 거꾸로 $c$가 양의 근이면 (2)에 의해 두 변의 길이가 $b$, $c$이고 끼인각이 $\alpha$인 삼각형이 있고, 코사인 법칙에 의해 그 삼각형에서 $|B - C|^2 = b^2 + c^2 - 2bc\cos\alpha = a^2$이다. $c$가 같은 두 삼각형은 합동 (2)에 의해 합동이고, $c$가 다르면 합동 (1)에 의해 합동이 아니다.

이제 양의 근을 센다. $e = b\cos\alpha$, $h = b\sin\alpha$라 하면 $h > 0$이고 $e^2 + h^2 = b^2$이며, 방정식은 $(c - e)^2 = a^2 - h^2$이다. $\alpha$가 예각인 것은 정확히 $e > 0$일 때이다.

*$a < h$인 경우.* 근이 없다. $h \le b$이므로 이때 $a < b$이다.

*$a = h$인 경우.* 근은 $e$ 하나이다. 양수인 것은 정확히 $\alpha$가 예각일 때이고, 그때 $h^2 = b^2 - e^2 < b^2$이므로 $a < b$이다. 또 $c = e$이고 $a^2 + c^2 = h^2 + e^2 = b^2$이므로 $\beta$는 직각이다([[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (2)). $\alpha$가 직각이면 $a = h = b$이고 근은 $0$이며, 둔각이면 $a < b$이고 근은 음수이다.

*$a > h$인 경우.* $r = \sqrt{a^2 - h^2} > 0$이라 하면 근은 $e - r$과 $e + r$이고, $r^2 - e^2 = a^2 - b^2$이다.

- $a > b$이면 $r > |e|$이므로 $e + r > 0 > e - r$이다. 양의 근은 하나이다.
- $a = b$이면 $r = |e|$이므로 두 근은 $0$과 $2e$이다. 양의 근은 $\alpha$가 예각일 때 하나이고 아니면 없다.
- $a < b$이면 $r < |e|$이므로 두 근은 모두 $e$와 부호가 같다. 양의 근은 $\alpha$가 예각이면 둘이고, 둔각이면 없다. $\alpha$가 직각이면 $h = b > a$이므로 이 경우가 아니다.

세 경우를 모으면 (i)–(iv)이다. $a > b$이거나 $a = b$이면 $a \ge b \ge h$이므로 첫 경우는 일어나지 않는다. $a = b = h$이면 $e = 0$이라 $\alpha$가 직각이고 양의 근이 없으므로 (ii)와 맞는다.

(iii)에서 삼각형이 둘일 때, [[law-of-sines|사인 법칙]]의 (2)에 의해 두 삼각형에서 $\sin\beta = b\sin\alpha/a$는 같은 값이다. 두 $\beta$가 같으면 합동 (5)에 의해 두 삼각형이 합동이 되어 $c$가 다르다는 것과 어긋난다. 따라서 두 $\beta$는 다르고, 각 (1)에 의해 코사인도 다르다. 사인이 같으므로 코사인의 제곱이 같고, 한 코사인은 다른 코사인에 $-1$을 곱한 것이다. $\cos(\pi - \beta) = -\cos\beta$이므로(삼각함수의 덧셈정리의 (2)와 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)) 각 (1)에 의해 두 $\beta$의 합은 $\pi$이다.

**5의 증명.** (1)에 의해 $2(s - a) = -a + b + c$, $2(s - b) = a - b + c$, $2(s - c) = a + b - c$는 모두 양수이다. 삼각함수의 덧셈정리의 (3)에 의해 $2(\cos\frac{\alpha}{2})^2 = 1 + \cos\alpha$이고 $2(\sin\frac{\alpha}{2})^2 = 1 - \cos\alpha$이다. 코사인 법칙을 넣으면
$$
\begin{aligned}
1 + \cos\alpha &= \frac{(b + c)^2 - a^2}{2bc} \\
&= \frac{2s \cdot 2(s - a)}{2bc}, \\
1 - \cos\alpha &= \frac{a^2 - (b - c)^2}{2bc} \\
&= \frac{2(s - b) \cdot 2(s - c)}{2bc}
\end{aligned}
$$
이다. 양쪽을 $2$로 나눈다.
:::

## 예시와 반례

:::example[세 변이 13, 14, 15인 삼각형 만들기]
$a = 15$, $b = 13$, $c = 14$이면 (1)의 식에서
$$
\begin{aligned}
x &= \frac{169 + 196 - 225}{28} = 5, \\
4 \cdot 14^2y^2 &= 42 \cdot 12 \cdot 16 \cdot 14
\end{aligned}
$$
입니다. $y^2 = 144$이므로 $C$는 $5 + 12i$이거나 $5 - 12i$입니다. 반각의 식도 써 봅시다. $s = 21$이므로 $(\cos\frac{\alpha}{2})^2 = \frac{21 \cdot 6}{13 \cdot 14} = \frac{9}{13}$이고, $2 \cdot \frac{9}{13} - 1 = \frac{5}{13}$은 $\cos\alpha$입니다.
:::

:::example[각이 $\pi/6$이고 $b = 2$일 때]
$b\cos\alpha = \sqrt{3}$, $b\sin\alpha = 1$이므로 (4)의 방정식은 $(c - \sqrt{3})^2 = a^2 - 1$입니다. $a$를 바꾸어 봅시다.

- $a = \frac{1}{2}$이면 삼각형이 없습니다.
- $a = 1$이면 $c = \sqrt{3}$ 하나이고 $\beta$는 직각입니다.
- $a = \sqrt{3}$이면 $c = \sqrt{3} + \sqrt{2}$와 $c = \sqrt{3} - \sqrt{2}$, 삼각형이 둘입니다.
- $a = 2$이면 근은 $0$과 $2\sqrt{3}$이고 삼각형은 하나입니다.
- $a = 3$이면 근은 $\sqrt{3} + 2\sqrt{2}$와 $\sqrt{3} - 2\sqrt{2}$인데 뒤의 것은 음수이므로 삼각형은 하나입니다.
:::

:::counterexample[길이가 1, 2, 3인 세 막대]
$1 + 2 = 3$이므로 세 변의 길이가 $1$, $2$, $3$인 삼각형은 없습니다. (1)의 마지막 문장대로 세 점은 있습니다. $A = 0$, $B = 3$, $C = 2$이면 $a = 1$, $b = 2$, $c = 3$이고 세 점은 한 직선 위에 있습니다. 길이가 $1$, $2$, $4$이면 그런 세 점조차 없습니다.
:::

## 확인 질문

:::check[양수 셋 가운데 가장 큰 수가 $c$이면 세 부등식을 모두 확인해야 하는가?]
$c < a + b$ 하나만 확인하면 됩니다. $a \le c < c + b$이고 $b \le c < c + a$이므로 나머지 둘은 저절로 성립합니다.
:::

:::check[$\alpha = 2\pi/3$, $b = 3$, $a = 7$인 삼각형은 몇 개이고 $c$는 얼마인가?]
$a > b$이므로 합동을 빼고 하나입니다. $\cos\alpha = -\frac{1}{2}$이므로 방정식은 $c^2 + 3c - 40 = 0$, 곧 $(c - 5)(c + 8) = 0$이고 $c = 5$입니다.
:::
