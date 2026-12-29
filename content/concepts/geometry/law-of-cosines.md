---
title: 피타고라스 정리와 코사인 법칙
title_en: The Pythagorean Theorem and the Law of Cosines
aliases: [피타고라스의 정리, 피타고라스 정리의 역, 코사인 정리, 제2코사인 법칙, 제1코사인 법칙, 사영 공식, 빗변, 평행사변형 등식, Pythagorean theorem, law of cosines, cosine rule, projection formula, hypotenuse, leg, geometric mean theorem, parallelogram law]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 한 변의 제곱을 나머지 두 변과 그 사이의 각의 코사인으로 적는다. 각이 직각인 경우가 피타고라스 정리이고, 역도 성립한다. 세 변의 길이만 알면 각이 직각인지 예각인지 둔각인지, 어느 각이 더 큰지가 정해진다."
requires: [real-number-arithmetic, order-properties-of-reals, modulus-of-complex-number, segments-and-rays-in-the-plane, plane-dot-and-cross, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, cosine-and-sine, angle-in-the-plane, perpendicular-lines-and-feet, complex-triangle-inequality, angle-sum-of-a-triangle, triangle-congruence]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "6 Similar triangles, B The Pythagorean theorem, 6.6 Theorem, p.46, 6.7, 6.8 Exercise, p.47; 20 Area, H The area method, p.174"
    checked: original
    note: "피타고라스 정리 6.6 은 직각인 꼭짓점에서 빗변에 수선의 발을 내리고, 생긴 두 작은 삼각형이 처음 삼각형과 닮았다는 것으로 증명한다. 직관의 첫 문단이 이 생각이다. 6.7 은 (4)의 끝 등식 CD² = AD·BD 이고, 6.8 은 피타고라스 정리의 역을 보이라는 연습문제이다. 이 항목은 내적 꼴의 계산으로 코사인 법칙을 먼저 증명하고 두 방향을 거기에서 얻는다. 20장 H 절은 피타고라스 정리를 넓이로 다시 증명한다."
  - ref: planetmath-geometry
    loc: "cosines law, 51M04-CosinesLaw.tex:40–47; proof of cosines law, 51M04-ProofOfCosinesLaw.tex:45–65; projection formula, 51N99-ProjectionFormula.tex:48–52; Pythagorean theorem, 51-00-PythagoreanTheorem.tex:48–60; parallelogram law, 51-00-ParallelogramLaw.tex:28–29; derivation of cosines law, 51-00-DerivationOfCosinesLaw.tex:64–93; proof of Pythagorean theorem, 51-00-ProofOfPythagoreanTheorem1.tex:29–44; construction of central proportional, 51M15-ConstructionOfCentralProportional.tex:77–79; alternate proof of parallelogram law, 51-00-AlternateProofOfParallelogramLaw.tex:49–66; proof of parallelogram law, 51-00-ProofOfParallelogramLaw.tex:32–39"
    checked: original
    note: "51M04-ProofOfCosinesLaw.tex 는 (3)의 식 셋에 a, −b, −c 를 곱해 더하는 것으로 코사인 법칙을 증명한다. 이 항목은 거꾸로 코사인 법칙 둘을 더해 (3)을 얻는다. projection formula 항목은 (3)을 두 각이 예각이든 직각이든 둔각이든 성립하는 정리로 진술하고 그림으로 설명한다. Pythagorean theorem 항목은 코사인 법칙에서 역이 나온다고 적으며, (2)의 증명과 같은 길이다. (7)은 parallelogram law 항목의 식을 네 점이 한 직선 위에 있는 경우까지 넓힌 것이다. 51-00-DerivationOfCosinesLaw.tex 는 높이를 내려 피타고라스 정리를 두 번 써서 코사인 법칙을 얻는다. 51-00-ProofOfPythagoreanTheorem1.tex 는 직각인 꼭짓점에서 내린 높이가 만드는 닮은 삼각형으로 피타고라스 정리를 증명하며, 직관의 첫 문단과 같은 길이고 도중의 두 식이 (4)의 |A − H|, |B − H| 이다. 51M15-ConstructionOfCentralProportional.tex 의 비례식 p : CD = CD : q 는 (4)의 끝 등식이다. (7)의 식을 51-00-AlternateProofOfParallelogramLaw.tex 는 코사인 법칙 둘을 더해, 51-00-ProofOfParallelogramLaw.tex 는 아폴로니우스 정리로 증명한다."
  - ref: mathlib4-euclidean-geometry
    loc: "law_cos, angle_lt_iff_dist_lt, angle_le_iff_dist_le, Mathlib/Geometry/Euclidean/Triangle.lean:240–251, 462, 480; dist_sq_eq_dist_sq_add_dist_sq_iff_angle_eq_pi_div_two, dist_sq_add_dist_sq_le_dist_sq_iff_pi_div_two_le_angle, Mathlib/Geometry/Euclidean/Angle/Unoriented/RightAngle.lean:332, 341"
    checked: original
    note: "law_cos 는 (1)과 같은 식이고 세 점이 한 직선 위에 있거나 겹쳐도 된다고 진술한다. 뒤의 둘은 (2)에서 직각인 경우의 동치와, 각이 직각 이상인 것과 a² + b² ≤ c² 의 동치이다. angle_lt_iff_dist_lt 는 (6)이고, angle_le_iff_dist_le 는 그것을 ≤ 로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 거리, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 각 $\angle$과 직각, 예각, 둔각은 [[angle-in-the-plane|평면의 각]], 수선의 발은 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 것이다.

$A$, $B$, $C$가 서로 다른 세 점이라 하자. [[triangle-congruence|삼각형의 합동]]에서처럼 변의 길이를 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$로, 각을 $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$로 쓴다. $a$는 $\alpha$의, $b$는 $\beta$의, $c$는 $\gamma$의 **맞은편 변**의 길이이다. $ABC$가 삼각형이고 $\gamma$가 직각이면 $ABC$를 **직각삼각형**(right triangle)이라 하고, 변 $AB$를 **빗변**(hypotenuse)이라 한다.

다음이 성립한다. (1)–(3)에서 세 점은 서로 다르기만 하면 되고 한 직선 위에 있어도 된다.

1. (**코사인 법칙**)
   $$
   c^2 = a^2 + b^2 - 2ab\cos\gamma
   $$
   이고, 따라서 $\cos\gamma = \dfrac{a^2 + b^2 - c^2}{2ab}$이다. $\alpha$, $\beta$에 대해서도 같다. 곧 $a^2 = b^2 + c^2 - 2bc\cos\alpha$이고 $b^2 = c^2 + a^2 - 2ca\cos\beta$이다.
2. (**피타고라스 정리와 역**) $\gamma$가 직각인 것은 정확히 $a^2 + b^2 = c^2$일 때, 예각인 것은 정확히 $a^2 + b^2 > c^2$일 때, 둔각인 것은 정확히 $a^2 + b^2 < c^2$일 때이다.
3. (사영 공식) $c = a\cos\beta + b\cos\alpha$이다.
4. (**직각삼각형**) $ABC$가 삼각형이고 $\gamma$가 직각이라 하자. $a < c$이고 $b < c$이며
   $$
   \begin{gathered}
   \cos\alpha = \sin\beta = \frac{b}{c}, \\
   \sin\alpha = \cos\beta = \frac{a}{c}
   \end{gathered}
   $$
   이다. $C$에서 직선 $AB$에 내린 수선의 발 $H$는 $A$와 $B$ 사이에 있고
   $$
   \begin{gathered}
   |A - H| = \frac{b^2}{c}, \quad |B - H| = \frac{a^2}{c}, \\
   |C - H| = \frac{ab}{c}
   \end{gathered}
   $$
   이다. 따라서 $|C - H|^2 = |A - H|\,|B - H|$이다.
5. (**두 변이 같을 때**) 서로 다른 세 점 $A'$, $B'$, $C'$에서 같은 식으로 $a'$, $b'$, $c'$, $\gamma'$을 정하자. $a = a'$이고 $b = b'$이면, $c < c'$인 것은 정확히 $\gamma < \gamma'$일 때이다.
6. (**큰 변과 큰 각**) $ABC$가 삼각형이면
   $$
   \begin{aligned}
   &\cos\alpha - \cos\beta \\
   &\quad = \frac{b - a}{2abc}(a + b - c) \\
   &\qquad \cdot (a + b + c)
   \end{aligned}
   $$
   이다. 따라서 $a < b$인 것은 정확히 $\alpha < \beta$일 때이다. 다른 두 변과 두 각에 대해서도 같다.
7. (평행사변형 등식) $A$, $B$, $C$, $D$가 $B - A = C - D$인 평면의 점이면
   $$
   \begin{aligned}
   &|A - C|^2 + |B - D|^2 \\
   &\quad = 2|A - B|^2 + 2|B - C|^2
   \end{aligned}
   $$
   이다. 네 점이 한 직선 위에 있거나 겹쳐도 된다.
:::

:::english
Points of the plane, distances and "between" are as in "Segments and Rays in the Plane", triangles as in "Barycentric Coordinates with Respect to a Triangle", angles $\angle$ and right, acute and obtuse angles as in "Angles in the Plane", and feet of perpendiculars as in "Perpendicular Lines and Feet of Perpendiculars".

Let $A$, $B$, $C$ be three distinct points. As in "Congruence of Triangles" we write $a = |B - C|$, $b = |C - A|$, $c = |A - B|$ for the side lengths and $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$ for the angles. Here $a$, $b$, $c$ are the lengths of the sides **opposite** to $\alpha$, $\beta$, $\gamma$. If $ABC$ is a triangle and $\gamma$ is a right angle, then $ABC$ is called a **right triangle** and the side $AB$ its **hypotenuse**.

The following hold. In (1)–(3) the three points only have to be distinct; they may be collinear.

1. (**Law of cosines**)
   $$
   c^2 = a^2 + b^2 - 2ab\cos\gamma,
   $$
   and hence $\cos\gamma = \dfrac{a^2 + b^2 - c^2}{2ab}$. The same holds for $\alpha$ and $\beta$, that is, $a^2 = b^2 + c^2 - 2bc\cos\alpha$ and $b^2 = c^2 + a^2 - 2ca\cos\beta$.
2. (**The Pythagorean theorem and its converse**) The angle $\gamma$ is right if and only if $a^2 + b^2 = c^2$, acute if and only if $a^2 + b^2 > c^2$, and obtuse if and only if $a^2 + b^2 < c^2$.
3. (Projection formula) $c = a\cos\beta + b\cos\alpha$.
4. (**Right triangles**) Let $ABC$ be a triangle with $\gamma$ a right angle. Then $a < c$, $b < c$ and
   $$
   \begin{gathered}
   \cos\alpha = \sin\beta = \frac{b}{c}, \\
   \sin\alpha = \cos\beta = \frac{a}{c}.
   \end{gathered}
   $$
   The foot $H$ of the perpendicular from $C$ to the line $AB$ lies between $A$ and $B$, and
   $$
   \begin{gathered}
   |A - H| = \frac{b^2}{c}, \quad |B - H| = \frac{a^2}{c}, \\
   |C - H| = \frac{ab}{c}.
   \end{gathered}
   $$
   Hence $|C - H|^2 = |A - H|\,|B - H|$.
5. (**Two equal sides**) Define $a'$, $b'$, $c'$, $\gamma'$ in the same way from three distinct points $A'$, $B'$, $C'$. If $a = a'$ and $b = b'$, then $c < c'$ if and only if $\gamma < \gamma'$.
6. (**Larger side, larger angle**) If $ABC$ is a triangle, then
   $$
   \begin{aligned}
   &\cos\alpha - \cos\beta \\
   &\quad = \frac{b - a}{2abc}(a + b - c) \\
   &\qquad \cdot (a + b + c).
   \end{aligned}
   $$
   Hence $a < b$ if and only if $\alpha < \beta$. The same holds for any other two sides and the two corresponding angles.
7. (Parallelogram law) If $A$, $B$, $C$, $D$ are points of the plane with $B - A = C - D$, then
   $$
   \begin{aligned}
   &|A - C|^2 + |B - D|^2 \\
   &\quad = 2|A - B|^2 + 2|B - C|^2.
   \end{aligned}
   $$
   The four points may be collinear or coincide.
:::

## 직관

피타고라스 정리에는 이름난 도형 증명이 많습니다. 그 가운데 하나는 직각인 꼭짓점에서 빗변에 수선을 내리는 것입니다. 큰 직각삼각형이 작은 직각삼각형 둘로 잘리는데, 셋은 크기만 다르고 모양이 같습니다. 모양이 같으니 변의 비가 같고, 그 비례식에서 빗변의 두 조각이 $b^2/c$와 $a^2/c$라는 것이 나옵니다. 두 조각을 더하면 빗변 $c$ 전체이므로 $a^2 + b^2 = c^2$입니다. (4)가 이 그림의 길이들을 모두 적은 것입니다.

이 항목의 증명은 계산 한 줄에서 출발합니다. 꼭짓점 $C$에서 뻗은 두 벡터의 차가 맞은편 변이고, 차의 길이의 제곱을 펼치면 두 길이의 제곱의 합에서 내적 꼴의 두 배를 뺀 것이 됩니다. 각의 코사인은 바로 그 내적 꼴로 셈했습니다.

식을 문이라고 생각해 봅시다. 경첩이 $C$에 있고 문짝의 폭이 $a$, 문틀까지의 길이가 $b$입니다. 문을 조금 열면 문짝 끝과 문틀 사이가 좁고, 활짝 열면 넓습니다. (5)가 이 말이고, 딱 직각으로 열었을 때가 피타고라스 정리입니다. 직각보다 덜 열면 $c^2$은 $a^2 + b^2$보다 작고, 더 열면 큽니다.

## 증명

:::idea
$A - B = (A - C) - (B - C)$의 길이의 제곱을 펼친다. 나머지는 모두 이 식을 다시 정리한 것이다.
:::

:::hint[(1)]
두 벡터의 차의 길이의 제곱에 나오는 내적 꼴을 각의 코사인으로 바꾸어라.
:::

:::hint[(4)]
수선의 발의 식에 $\operatorname{dot}(B - A, C - A) = bc\cos\alpha$를 넣어라.
:::

:::hint[(6)]
두 코사인을 (1)로 적고 통분한 뒤, 분자에서 $b - a$를 묶어 내라.
:::

:::proof
아래에서 "꼴 (6)"은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "각 (2)" 등은 [[angle-in-the-plane|평면의 각]], "수직 (2)" 등은 [[perpendicular-lines-and-feet|수직과 수선의 발]], "순서 (7)" 등은 [[order-properties-of-reals|실수의 순서의 성질]]의 번호이다. 세 점이 서로 다르므로 $a$, $b$, $c$는 모두 양수이다.

**1의 증명.** $x = A - C$, $y = B - C$라 하면 $|x| = b$, $|y| = a$, $|x - y| = c$이다. 각 (2)에 의해 $\operatorname{dot}(x, y) = ab\cos\gamma$이고, 꼴 (6)에 의해
$$
\begin{aligned}
c^2 &= |x|^2 + |y|^2 - 2\operatorname{dot}(x, y) \\
&= a^2 + b^2 - 2ab\cos\gamma
\end{aligned}
$$
이다. $2ab > 0$으로 나누면 둘째 식을 얻는다. 나머지는 글자를 차례로 바꾼 것이다.

**2의 증명.** 각 (5)와 각 (2)에 의해 $\gamma$가 직각, 예각, 둔각인 것은 저마다 정확히 $\cos\gamma$가 $0$, 양수, 음수일 때이다. (1)에 의해 $\cos\gamma$는 $a^2 + b^2 - c^2$과 부호가 같다.

**3의 증명.** (1)의 두 식 $2ca\cos\beta = c^2 + a^2 - b^2$과 $2bc\cos\alpha = b^2 + c^2 - a^2$을 더하면 $2c(a\cos\beta + b\cos\alpha) = 2c^2$이다. $2c$로 나눈다.

**4의 증명.** (2)에 의해 $c^2 = a^2 + b^2$이다. $a^2 < c^2$이고 $b^2 < c^2$이므로 순서 (7)에 의해 $a < c$, $b < c$이다. (1)에 의해
$$
\begin{aligned}
\cos\alpha &= \frac{b^2 + c^2 - a^2}{2bc} \\
&= \frac{2b^2}{2bc} = \frac{b}{c}
\end{aligned}
$$
이고, 같은 계산으로 $\cos\beta = a/c$이다. $(\sin\alpha)^2 = 1 - b^2/c^2 = a^2/c^2$이고([[cosine-and-sine|코사인과 사인]]의 (4)) 각 (2)에 의해 $\sin\alpha \ge 0$이므로 $\sin\alpha = a/c$이다. 같은 까닭으로 $\sin\beta = b/c$이다.

$\operatorname{dot}(B - A, C - A) = bc\cos\alpha = b^2$이므로 수직 (2)의 식에서 $H = A + t(B - A)$이고 $t = b^2/c^2$이다. $0 < t < 1$이므로 $H$는 $A$와 $B$ 사이에 있다. [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)에 의해 $|A - H| = tc = b^2/c$이고
$$
\begin{aligned}
|B - H| &= (1 - t)c \\
&= \frac{c^2 - b^2}{c} = \frac{a^2}{c}
\end{aligned}
$$
이다. 수직 (3)에 의해
$$
\begin{aligned}
|C - H|^2 &= |C - A|^2 - |A - H|^2 \\
&= b^2 - \frac{b^4}{c^2} \\
&= \frac{b^2(c^2 - b^2)}{c^2} = \frac{a^2b^2}{c^2}
\end{aligned}
$$
이므로 $|C - H| = ab/c$이다. 마지막 등식은 세 값을 넣으면 나온다.

**5의 증명.** $c$, $c'$은 양수이므로 순서 (7)에 의해 $c < c'$은 $c^2 < c'^2$과 같다. (1)에 의해 이것은 $-2ab\cos\gamma < -2ab\cos\gamma'$, 곧 $\cos\gamma > \cos\gamma'$과 같고, 각 (2)에 의해 $\gamma < \gamma'$과 같다.

**6의 증명.** (1)에 의해
$$
\begin{aligned}
&2abc(\cos\alpha - \cos\beta) \\
&\quad = a(b^2 + c^2 - a^2) \\
&\qquad - b(c^2 + a^2 - b^2) \\
&\quad = (b^3 - a^3) + ab(b - a) \\
&\qquad - c^2(b - a) \\
&\quad = (b - a)\bigl((a + b)^2 - c^2\bigr)
\end{aligned}
$$
이고 $(a + b)^2 - c^2 = (a + b - c)(a + b + c)$이다. [[complex-triangle-inequality|복소수의 삼각부등식]]의 (5)에 의해 $c \le a + b$이다. 등호이면 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)에 의해 $C$가 선분 $AB$에 속하는데, 이것은 $ABC$가 삼각형이라는 것과 어긋난다. 따라서 $a + b - c > 0$이고, $\cos\alpha - \cos\beta$는 $b - a$와 부호가 같다. 각 (2)에 의해 $\alpha < \beta$는 $\cos\alpha > \cos\beta$와 같으므로 $a < b$와 같다. 다른 두 변에 대해서는 글자를 바꾼다.

**7의 증명.** $u = B - A = C - D$, $v = C - B$라 하자. $C - A = u + v$이고 $D - B = (C - u) - B = v - u$이다. 꼴 (6)의 두 식을 더하면
$$
|u + v|^2 + |v - u|^2 = 2|u|^2 + 2|v|^2
$$
이다.
:::

## 예시와 반례

:::example[변이 13, 14, 15인 삼각형]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $a = 15$, $b = 13$, $c = 14$입니다. (1)에 의해
$$
\begin{aligned}
\cos\gamma &= \frac{225 + 169 - 196}{2 \cdot 15 \cdot 13} \\
&= \frac{198}{390} = \frac{33}{65}
\end{aligned}
$$
이므로 $\gamma$는 예각입니다. $b < c < a$이므로 (6)에 의해 $\beta < \gamma < \alpha$입니다. 좌표를 몰라도 세 변의 길이만으로 알 수 있습니다.
:::

:::example[변이 3, 4, 5인 삼각형]
$C = 0$, $A = 4$, $B = 3i$이면 $a = 3$, $b = 4$, $c = 5$이고 $9 + 16 = 25$입니다. 직각인 꼭짓점에서 빗변에 내린 수선의 발 $H$에서
$$
\begin{gathered}
|A - H| = \tfrac{16}{5}, \quad |B - H| = \tfrac{9}{5}, \\
|C - H| = \tfrac{12}{5}
\end{gathered}
$$
입니다. 두 조각의 합은 $5$이고, 두 조각의 곱 $\frac{144}{25}$는 $\frac{12}{5}$의 제곱입니다.
:::

:::counterexample[한 직선 위의 세 점과 큰 각]
$A = 0$, $B = 3$, $C = 1$이면 $a = 2$, $b = 1$, $c = 3$이고 $\alpha = \beta = 0$, $\gamma = \pi$입니다. 코사인 법칙은 $9 = 4 + 1 - 2 \cdot 2 \cdot 1 \cdot (-1)$로 맞습니다. 그러나 $b < a$인데 $\beta < \alpha$는 아닙니다. (6)의 증명에서 양수여야 하는 $a + b - c$가 여기서는 $0$입니다.
:::

:::counterexample[두 변의 제곱의 합이 더 커도 둔각이 있는 삼각형]
$a = 4$, $b = 2$, $c = 3$인 삼각형을 봅시다. $a^2 + b^2 = 20 > 9 = c^2$이므로 $\gamma$는 예각입니다. 하지만 $b^2 + c^2 = 13 < 16 = a^2$이므로 $\alpha$는 둔각입니다. 세 각이 모두 예각인지 보려면 가장 긴 변을 다른 두 변과 견주어야 합니다. 이런 삼각형은 $A = 0$, $B = 3$, $C = -\frac{1}{2} + \frac{\sqrt{15}}{2}i$로 만들 수 있습니다.
:::

## 확인 질문

:::check[변의 길이가 $5$, $6$, $8$인 삼각형의 가장 큰 각은 예각인가, 둔각인가?]
둔각입니다. (6)에 의해 가장 큰 각은 길이가 $8$인 변의 맞은편에 있고, $25 + 36 = 61 < 64$이므로 (2)에 의해 둔각입니다. 코사인은 $-\frac{3}{60} = -\frac{1}{20}$이라 직각에 아주 가깝습니다.
:::

:::check[삼각형의 두 변의 길이가 $a$, $b$로 정해져 있을 때 셋째 변의 길이 $c$는 어떤 두 수 사이에 있는가?]
$|a - b| < c < a + b$입니다. $\gamma$는 $0$과 $\pi$ 사이의 수이므로 $-1 < \cos\gamma < 1$이고, (1)에 의해 $c^2$은 $(a - b)^2$보다 크고 $(a + b)^2$보다 작습니다. 각이 커질수록 $c$도 커집니다.
:::
