---
title: 삼각형의 각의 합
title_en: The Angle Sum of a Triangle
aliases: [삼각형의 내각의 합, 외각 정리, 직각삼각형의 두 예각, 예각삼각형, 둔각삼각형, angle sum of a triangle, exterior angle theorem, sum of the interior angles]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "삼각형의 세 각의 합은 π 이다. 세 꼭짓점에서 본 몫을 곱하면 −1 이 되고, 세 몫의 허수부의 부호가 모두 부호 있는 넓이의 부호와 같다는 두 사실에서 나온다. 외각은 이웃하지 않은 두 각의 합이고, 직각이거나 둔각인 각은 많아야 하나이다. 삼각형에서 각과 방향각을 잇는 부호도 함께 적는다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, polar-form, plane-dot-and-cross, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, directed-angle, angle-in-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, C Angles of triangles, 7.13 Theorem, p.53–54, 7.14 Classroom exercise, p.54(힌트 p.182); 3 Half-planes, C Same sign lemmas, 3.7 Signs of angles of a triangle, p.26"
    checked: original
    note: "7.13 은 부호 있는 세 각의 합이 2π 의 배수를 무시하고 π 라는 정리이고, 7.14 는 절댓값을 취한 세 각의 합이 π 라는 연습문제이다. (1)은 뒤의 꼴이다. 3.7 은 세 각의 부호가 같다는 명제로 (6)에 해당한다. 출처는 7.13 을 한 변의 중점에 대한 대칭과 평행선으로, 3.7 을 연속성으로 증명한다."
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, E Argument and polar coordinates, 18.3 Exercise, p.150(힌트 p.192)"
    checked: original
    note: "세 각을 좌표의 몫의 편각으로 적어 합을 구하는 연습문제이다. 힌트는 세 몫의 곱이 −1 이라는 계산이고, 이 항목의 증명의 첫 단계가 같다. 힌트의 결론은 2π 의 배수를 무시한 등식이고, 이 항목은 이어서 부호와 크기를 따져 등식을 얻는다."
  - ref: petrunin-euclidean-plane
    loc: "2 Axioms, D A straight angle, 2.8 Corollary, p.21; 5 Perpendicular lines, F The perpendicular is shortest, 5.14 Classroom exercise, p.42"
    checked: original
    note: "2.8 은 한 직선 위에 있는 서로 다른 세 점의 각이 0, 0, π 라는 따름정리로 (4)이다. 5.14 는 한 각이 직각이거나 둔각이면 다른 두 각이 예각이라는 연습문제로 (3)의 앞 문장이다. 출처는 각의 합보다 앞에서 거리의 비교로 풀게 한다."
  - ref: planetmath-geometry
    loc: "sum of angles of triangle in Euclidean geometry, 51M05-SumOfAnglesOfTriangleInEuclideanGeometry.tex:42–46; complementary angles, 51G05-ComplementaryAngles.tex:52–54"
    checked: original
    note: "앞의 항목은 꼭짓점 A 에서 변 AB, AC 와 저마다 β, γ 를 이루는 두 직선을 긋고, 둘 다 BC 와 만나지 않으므로 평행선이 하나라는 공준에 의해 같은 직선이라고 증명한다. 이 항목의 직관에 적은 그림과 같은 그림이고, 평행선과 각 가운데 무엇을 먼저 두는지가 다르다. 뒤의 항목은 직각삼각형의 두 예각의 합이 직각이라고 적는다. (3)이다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.angle_add_angle_add_angle_eq_pi, exterior_angle_eq_angle_add_angle, oangle_add_oangle_add_oangle_eq_pi, Mathlib/Geometry/Euclidean/Triangle.lean:315, 326, 333"
    checked: original
    note: "첫 정리는 두 꼭짓점이 다르기만 하면 되는 꼴의 각의 합이고, 둘째 정리는 (2)이며, 셋째 정리는 방향각의 합이다. 첫 정리에서는 셋째 점이 두 꼭짓점 가운데 하나와 같아도 되는데, 이 항목은 꼭짓점과 같은 점의 각을 정하지 않으므로 세 점이 서로 다를 때만 말한다."
  - ref: planetmath-geometry
    loc: "exterior angles of triangle, 51M05-ExteriorAnglesOfTriangle.tex:41–47"
    checked: original
    note: "외각이 이웃하지 않은 두 각보다 크다는 정리로 (2)의 끝 문장이다. 각의 합을 쓰지 않고, 변의 중점에 대해 옮긴 삼각형의 합동으로 증명한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, "사이에 있다", "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 삼각형 $ABC$는 한 직선 위에 있지 않은 순서 있는 세 점으로 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 각 $\angle_O(A, B)$와 직각, 예각, 둔각은 [[angle-in-the-plane|평면의 각]], 방향각 $\operatorname{dang}$은 [[directed-angle|방향각]], $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 것이다.

$A$, $B$, $C$가 서로 다른 세 점일 때
$$
\begin{aligned}
\alpha &= \angle_A(B, C), \\
\beta &= \angle_B(C, A), \\
\gamma &= \angle_C(A, B)
\end{aligned}
$$
로 쓴다. $ABC$가 삼각형이면 이 세 수를 **삼각형 $ABC$의 각**이라 한다.

$ABC$가 삼각형이면 다음이 성립한다. (4)에서만 $ABC$가 삼각형이 아니다.

1. (**각의 합**) $\alpha + \beta + \gamma = \pi$이다.
2. (**외각**) $C$가 $B$와 $D$ 사이에 있으면 $\angle_C(A, D) = \alpha + \beta$이다. 이 각을 꼭짓점 $C$에서의 **외각**(exterior angle)이라 한다. 외각은 $\alpha$보다 크고 $\beta$보다 크다.
3. (직각과 둔각은 많아야 하나) $\alpha$, $\beta$, $\gamma$ 가운데 직각이거나 둔각인 것은 많아야 하나이다. $\gamma$가 직각인 것은 정확히 $\alpha + \beta = \pi/2$일 때이다.
4. (한 직선 위의 세 점) 서로 다른 세 점 $A$, $B$, $C$가 한 직선 위에 있고 $C$가 $A$와 $B$ 사이에 있으면 $\alpha = \beta = 0$이고 $\gamma = \pi$이다. 따라서 서로 다른 세 점이면 삼각형이 아니어도 $\alpha + \beta + \gamma = \pi$이다.
5. (각의 범위) $0 < \alpha < \pi$, $0 < \beta < \pi$, $0 < \gamma < \pi$이다.
6. (**삼각형의 각과 방향각**) $\operatorname{sa}(A, B, C) > 0$이면
   $$
   \begin{aligned}
   \alpha &\in \operatorname{dang}_A(B, C), \\
   \beta &\in \operatorname{dang}_B(C, A), \\
   \gamma &\in \operatorname{dang}_C(A, B)
   \end{aligned}
   $$
   이고, $\operatorname{sa}(A, B, C) < 0$이면 $-\alpha$, $-\beta$, $-\gamma$가 차례로 세 방향각에 속한다.
:::

:::english
Points of the plane, "between" and "collinear" are as in "Segments and Rays in the Plane", a triangle $ABC$ is an ordered triple of points not on one line as in "Barycentric Coordinates with Respect to a Triangle", the angle $\angle_O(A, B)$ and right, acute and obtuse angles are as in "Angles in the Plane", the directed angle $\operatorname{dang}$ as in "Directed Angles", and $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line".

For three distinct points $A$, $B$, $C$ write
$$
\begin{aligned}
\alpha &= \angle_A(B, C), \\
\beta &= \angle_B(C, A), \\
\gamma &= \angle_C(A, B).
\end{aligned}
$$
If $ABC$ is a triangle, these three numbers are called the **angles of the triangle $ABC$**.

For a triangle $ABC$ the following hold. Only in (4) is $ABC$ not a triangle.

1. (**Angle sum**) $\alpha + \beta + \gamma = \pi$.
2. (**Exterior angle**) If $C$ is between $B$ and $D$, then $\angle_C(A, D) = \alpha + \beta$. This angle is called the **exterior angle** at the vertex $C$. It is greater than $\alpha$ and greater than $\beta$.
3. (At most one right or obtuse angle) At most one of $\alpha$, $\beta$, $\gamma$ is a right or an obtuse angle. The angle $\gamma$ is a right angle exactly when $\alpha + \beta = \pi/2$.
4. (Three points on a line) If three distinct points $A$, $B$, $C$ are collinear and $C$ is between $A$ and $B$, then $\alpha = \beta = 0$ and $\gamma = \pi$. Hence $\alpha + \beta + \gamma = \pi$ for any three distinct points, even if they do not form a triangle.
5. (Range) $0 < \alpha < \pi$, $0 < \beta < \pi$, $0 < \gamma < \pi$.
6. (**Angles and directed angles of a triangle**) If $\operatorname{sa}(A, B, C) > 0$, then
   $$
   \begin{aligned}
   \alpha &\in \operatorname{dang}_A(B, C), \\
   \beta &\in \operatorname{dang}_B(C, A), \\
   \gamma &\in \operatorname{dang}_C(A, B),
   \end{aligned}
   $$
   and if $\operatorname{sa}(A, B, C) < 0$, then $-\alpha$, $-\beta$, $-\gamma$ belong to the three directed angles in this order.
:::

## 직관

학교에서는 종이 삼각형의 세 귀퉁이를 뜯어 나란히 붙이면 곧은 선이 된다고 배웁니다. 그 까닭을 그림으로 설명하면 이렇습니다. 꼭짓점 $A$를 지나고 변 $BC$에 평행한 직선을 긋습니다. $A$에는 각이 셋 모이는데, 가운데가 $\alpha$이고 양옆은 엇각으로 $\beta$, $\gamma$와 같습니다. 셋이 곧은 직선을 채우므로 합은 $\pi$입니다.

아래의 증명은 같은 말을 회전으로 합니다. 변 $AB$ 방향의 화살표를 $A$에서 $\alpha$만큼 돌리면 변 $AC$ 방향이 되고, $C$에서 $\gamma$만큼, $B$에서 $\beta$만큼 더 돌리면 처음 화살표와 정반대를 향합니다. 세 번 돌아 뒤집혔으니 돈 각의 합은 반 바퀴 $\pi$이거나 거기에 온 바퀴를 몇 번 더한 것입니다. 세 각이 모두 $\pi$보다 작으므로 합은 $3\pi$보다 작고, 남는 것은 $\pi$뿐입니다. 여기서 세 번 모두 같은 방향으로 돈다는 것이 꼭 필요한데, 그 방향을 부호 있는 넓이의 부호가 알려 줍니다.

이 정리는 평면이 어떤 평면인지에 달려 있습니다. 거리를 다르게 준 쌍곡기하 입문 강의의 평면에서는 삼각형의 세 각의 합이 언제나 $\pi$보다 작습니다([[angle-sum-of-a-hyperbolic-triangle|쌍곡 삼각형의 각의 합]]).

## 증명

:::idea
세 몫 $\frac{C - A}{B - A}$, $\frac{A - B}{C - B}$, $\frac{B - C}{A - C}$의 곱은 $-1$이다. 세 각이 모두 이 몫들의 편각이거나 모두 그 음수이므로, 합은 $\pi$와 $2\pi$의 배수만큼만 다르다.
:::

:::hint[(1)]
세 몫의 허수부의 부호를 견준다. $\operatorname{sa}(A, B, C)$와 $\operatorname{sa}(B, C, A)$는 어떤 관계인가?
:::

:::hint[(2)]
$C$에서 $B$와 $D$는 서로 반대쪽에 있다.
:::

:::proof
아래에서 "각 (4)" 등은 [[angle-in-the-plane|평면의 각]]의 번호이다.

**5의 증명.** 세 점은 한 직선 위에 있지 않으므로 각 (3)의 (ii)에 의해 세 각은 모두 $0$보다 크고 $\pi$보다 작다.

**6의 증명.** 부호 있는 넓이의 정의와 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (1)에 의해
$$
\begin{aligned}
&\operatorname{crs}(B - A, C - A), \\
&\operatorname{crs}(C - B, A - B), \\
&\operatorname{crs}(A - C, B - C)
\end{aligned}
$$
는 모두 $2\operatorname{sa}(A, B, C)$이다. 세 값의 부호가 같으므로 각 (4)를 세 각에 쓴다.

**1의 증명.** 분자와 분모를 견주면
$$
\begin{aligned}
&\frac{C - A}{B - A} \cdot \frac{A - B}{C - B} \cdot \frac{B - C}{A - C} \\
&\quad = (-1)^3 = -1
\end{aligned}
$$
이다. $ABC$는 삼각형이므로 $\operatorname{sa}(A, B, C) \ne 0$이다. $\varepsilon \in \{1, -1\}$을 그 부호라 하면 (6)에 의해 $\varepsilon\alpha$, $\varepsilon\beta$, $\varepsilon\gamma$는 차례로 세 몫의 편각이다. [[polar-form|극형식과 편각]]의 (5)에 의해 $\varepsilon(\alpha + \beta + \gamma) \in \arg(-1)$이고, 같은 항목의 (6)에 의해 $\arg(-1) = \pi + 2\pi\mathbb{Z}$이다. 따라서 $\alpha + \beta + \gamma$는 $\pi$의 홀수배이다. (5)에 의해 $0 < \alpha + \beta + \gamma < 3\pi$이고, 이 범위에 있는 $\pi$의 홀수배는 $\pi$뿐이다.

**2의 증명.** 각 (7)에 의해 $\angle_C(B, A) + \angle_C(A, D) = \pi$이므로 $\angle_C(A, D) = \pi - \gamma$이고, (1)에 의해 이것은 $\alpha + \beta$이다. (5)에 의해 $\alpha$, $\beta$는 양수이므로 뒤의 문장이 나온다.

**3의 증명.** 두 각이 $\pi/2$ 이상이면 나머지 한 각은 (1)에 의해 $0$ 이하이고, 이것은 (5)와 어긋난다. $\gamma = \pi - (\alpha + \beta)$이므로 뒤의 문장이 나온다.

**4의 증명.** 각 (3)의 (ii)에 의해 $\gamma = \pi$이다. $C$가 $A$와 $B$ 사이에 있으면 $C$는 반직선 $AB$ 위에 있고 반직선 $BA$ 위에도 있으므로, 같은 진술에 의해 $\alpha = \beta = 0$이다. 서로 다른 세 점이 한 직선 위에 있으면 정확히 하나가 다른 두 점 사이에 있고([[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (5)), 어느 것이 사이에 있든 같은 방법으로 합은 $\pi$이다.
:::

## 예시와 반례

:::example[삼각형 0, 14, 5 + 12i]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 변의 길이는 $|B - C| = 15$, $|C - A| = 13$, $|A - B| = 14$이고 각의 코사인은
$$
\begin{aligned}
\cos\alpha &= \frac{70}{14 \cdot 13} = \frac{5}{13}, \\
\cos\beta &= \frac{126}{15 \cdot 14} = \frac{3}{5}, \\
\cos\gamma &= \frac{99}{13 \cdot 15} = \frac{33}{65}
\end{aligned}
$$
입니다. 사인은 $\tfrac{12}{13}$, $\tfrac{4}{5}$, $\tfrac{56}{65}$입니다. 합이 $\pi$라면 $\cos(\alpha + \beta) = -\cos\gamma$여야 합니다. 덧셈정리로 셈하면 $\tfrac{5}{13} \cdot \tfrac{3}{5} - \tfrac{12}{13} \cdot \tfrac{4}{5} = \tfrac{15 - 48}{65} = -\tfrac{33}{65}$로 맞습니다.
:::

:::example[같은 삼각형의 외각]
위의 삼각형에서 $D = 2C - B = -4 + 24i$로 두면 $C$는 $B$와 $D$의 중점이므로 둘 사이에 있습니다. $A - C = -5 - 12i$이고 $D - C = -9 + 12i$이므로 $\cos\angle_C(A, D) = \tfrac{45 - 144}{13 \cdot 15} = -\tfrac{33}{65}$입니다. (2)대로 $\cos(\alpha + \beta)$와 같습니다.
:::

:::example[두 각만 알 때]
어떤 삼각형의 두 각이 $\tfrac{\pi}{4}$와 $\tfrac{\pi}{3}$이면 셋째 각은 $\pi - \tfrac{\pi}{4} - \tfrac{\pi}{3} = \tfrac{5\pi}{12}$입니다. 도 단위로 적으면 45도, 60도, 75도입니다.
:::

:::counterexample[방향각을 뒤섞어 더한 합]
$A = 0$, $B = 1$, $C = i$이면 $\operatorname{sa}(A, B, C) = \tfrac{1}{2} > 0$이고 $\alpha = \tfrac{\pi}{2}$, $\beta = \gamma = \tfrac{\pi}{4}$입니다. $\operatorname{dang}_A(B, C)$에서는 $\tfrac{\pi}{2}$를, $\operatorname{dang}_B(A, C)$에서는 $-\tfrac{\pi}{4}$를, $\operatorname{dang}_C(A, B)$에서는 $\tfrac{\pi}{4}$를 뽑아 더하면 $\tfrac{\pi}{2}$입니다. $\operatorname{dang}_B$에서 $A$와 $C$의 순서를 바꾸어 적었기 때문입니다. (6)의 세 방향각은 $A$, $B$, $C$를 차례로 돌리는 순서로 적은 것입니다.
:::

## 확인 질문

:::check[세 각이 모두 같은 삼각형의 각은 얼마인가?]
(1)에 의해 세 배가 $\pi$이므로 $\tfrac{\pi}{3}$입니다. 세 각이 같은 삼각형이 있다는 것은 따로 확인할 일이고, $0$, $1$, $\tfrac{1}{2} + \tfrac{\sqrt{3}}{2}i$가 그런 삼각형입니다.
:::

:::check[삼각형 $ABC$에서 $\gamma$가 둔각이면 꼭짓점 $C$에서의 외각은 예각인가?]
예각입니다. 외각은 $\pi - \gamma$이고 $\gamma > \tfrac{\pi}{2}$이므로 $\tfrac{\pi}{2}$보다 작습니다. (2)에 의해 $\alpha$와 $\beta$는 이 외각보다도 작습니다.
:::
