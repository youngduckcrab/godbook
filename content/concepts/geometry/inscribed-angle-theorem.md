---
title: 원주각과 중심각
title_en: The Inscribed Angle Theorem
aliases: [원주각 정리, 원주각, 중심각, 지름의 원주각, 접선과 현이 이루는 각, inscribed angle, central angle, tangent-chord angle]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "원 위의 점에서 현을 본 각은 중심에서 본 각의 절반이다. 방향각의 두 배로 쓰면 자리에 상관없이 성립하고, 보통 각으로 쓰면 점과 중심이 현의 같은 쪽에 있는지에 따라 두 가지 식이 된다. 같은 쪽에서 본 각은 모두 같고 다른 쪽에서 본 각과 더하면 π 이다. 지름을 본 각은 직각이고, 접선과 현이 이루는 각은 맞은편 원주각과 같다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, complex-conjugate, modulus-of-complex-number, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, directed-angle, angle-in-the-plane, line-and-circle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "9 Inscribed angles, A Angle between a tangent line and a chord, 9.1 Theorem, p.65, B Inscribed angles, 9.2 Theorem, p.66, C Points on a circle, 9.8 Corollary, p.67, 9.10 Exercise, p.68, E Arcs of circlines, 9.23 Proposition, p.71"
    checked: original
    note: "출처의 각은 부호가 있고 2π 의 정수배만큼의 차이를 무시한다. 9.2 는 (1)의 (ii)와 그 역으로, 출처는 접선과 현의 각 9.1 을 두 번 쓴 두 식을 빼서 증명한다. 9.1 은 (5)에 해당하고, 출처는 중심각의 절반이라는 꼴로 적는다. 9.8 은 (4)에서 점이 원 위에 있는 경우이고, 9.10 은 지름의 끝과 원의 다른 점을 이은 두 직선이 수직이라는 같은 내용의 연습문제이다. 9.23 은 점이 놓인 호에 따라 원주각이 같거나 π 만큼 다르다는 명제로 (3)에 해당한다. 이 항목은 단위원에서 켤레가 역수라는 것으로 (1)과 (5)를 한 번에 셈한다."
  - ref: planetmath-geometry
    loc: "circumferential angle is half the corresponding central angle, 51M04-CircumferentialAngleIsHalfTheCorrespondingCentralAngle.tex:49–162"
    checked: original
    note: "출처는 유클리드 원론 3권 명제 20 이라고 적고, 중심이 각의 두 변 사이에 있는 경우, 두 변의 한쪽에 있는 경우, 한 변 위에 있는 경우로 나누어 이등변삼각형의 외각으로 증명한다. 직관의 설명이 이 길이다."
  - ref: planetmath-geometry
    loc: "Thales' theorem, 51-00-ThalesTheorem.tex:43; proof of Thales' theorem, 51-00-ProofOfThalesTheorem.tex:40–48; proving Thales' theorem with vectors, 51F20-ProvingThalesTheoremWithVectors.tex:71–76"
    checked: original
    note: "지름을 본 각이 직각이라는 정리이고, 셋째 항목은 두 벡터의 내적을 펼쳐 증명한다. (4)의 식은 그 계산을 원 위에 있지 않은 점까지 한 것이다."
  - ref: mathlib4-euclidean-geometry
    loc: "oangle_center_eq_two_zsmul_oangle, Mathlib/Geometry/Euclidean/Angle/Sphere.lean:195; angle_center_eq_two_mul_angle_of_two_mul_angle_le_pi, Mathlib/Geometry/Euclidean/Angle/Sphere.lean:207; angle_center_eq_two_pi_sub_two_mul_angle_of_pi_le_two_mul_angle, Mathlib/Geometry/Euclidean/Angle/Sphere.lean:220; two_zsmul_oangle_tangent_eq, Mathlib/Geometry/Euclidean/Angle/Sphere.lean:305; two_zsmul_oangle_eq, Mathlib/Geometry/Euclidean/Angle/Sphere.lean:245; angle_eq_pi_div_two_iff_mem_sphere_ofDiameter, Mathlib/Geometry/Euclidean/Angle/Sphere.lean:99"
    checked: original
    note: "앞의 넷은 차례로 (1)의 (ii), (2)의 두 식, (5)의 두 배 꼴에 해당한다. (2)의 두 식인 정리는 점이 놓인 쪽 대신 각의 두 배가 π 이하인지 이상인지로 경우를 나눈다. two_zsmul_oangle_eq 는 (3)을 방향각의 두 배로 적은 것이고, 마지막 정리는 (4)에서 직각인 경우의 동치이다."
  - ref: hol-light-plane-geometry
    loc: "THALES, 100/thales.ml:71"
    checked: original
    note: "지름을 본 각이 직각이라는 정리의 형식 증명이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
평면의 점, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 방향각 $\operatorname{dang}_O(A, B)$는 [[directed-angle|방향각]], 각 $\angle_O(A, B)$와 직각, 예각, 둔각은 [[angle-in-the-plane|평면의 각]], 원의 안쪽과 바깥쪽, 접선, 현, 지름은 [[line-and-circle|직선과 원, 접선]]의 것이다.

$\Gamma$는 중심이 $M$이고 반지름이 $r$인 원이고, $A$, $B$는 $\Gamma$의 서로 다른 두 점이다. $C$가 $\Gamma$의 점이고 $A$, $B$와 다를 때 $\angle_C(A, B)$를 현 $AB$를 $C$에서 본 **원주각**(inscribed angle), $\angle_M(A, B)$를 현 $AB$의 **중심각**(central angle)이라 한다. 직선은 원과 많아야 두 점에서 만나므로 $C$는 직선 $AB$ 위에 있지 않다.

다음이 성립한다.

1. (**두 배 한 방향각**) $C$가 $\Gamma$의 점이고 $A$, $B$와 다르다고 하자.
   - (i) $x = \dfrac{B - C}{A - C}$이면 $\dfrac{x}{\overline{x}} = \dfrac{B - M}{A - M}$이다. 특히 $x/\overline{x}$는 $C$를 어디에 잡아도 같다.
   - (ii) $\theta \in \operatorname{dang}_C(A, B)$이면 $2\theta \in \operatorname{dang}_M(A, B)$이다.
2. (**원주각과 중심각**) $C$가 $\Gamma$의 점이고 $A$, $B$와 다르다고 하자.
   - (i) $M$이 직선 $AB$ 위에 있지 않고 $C$와 $M$이 직선 $AB$의 같은 쪽에 있으면 $\angle_M(A, B) = 2\angle_C(A, B)$이고, $\angle_C(A, B)$는 예각이다.
   - (ii) $M$이 직선 $AB$ 위에 있으면 $\angle_C(A, B) = \pi/2$이다.
   - (iii) $M$이 직선 $AB$ 위에 있지 않고 $C$와 $M$이 직선 $AB$의 다른 쪽에 있으면 $\angle_M(A, B) = 2\pi - 2\angle_C(A, B)$이고, $\angle_C(A, B)$는 둔각이다.
3. (**같은 현을 본 원주각**) $C$, $D$가 $\Gamma$의 점이고 둘 다 $A$, $B$와 다르다고 하자. $C$와 $D$가 직선 $AB$의 같은 쪽에 있으면 $\angle_C(A, B) = \angle_D(A, B)$이고, 다른 쪽에 있으면 $\angle_C(A, B) + \angle_D(A, B) = \pi$이다.
4. (**지름을 본 각**) $M$이 $A$와 $B$의 중점이라 하자. 모든 점 $P$에 대하여
   $$
   \begin{aligned}
   &\operatorname{dot}(A - P, B - P) \\
   &\quad = |P - M|^2 - r^2
   \end{aligned}
   $$
   이다. 따라서 $P$가 $A$, $B$와 다를 때, $\angle_P(A, B)$가 직각인 것은 정확히 $P$가 $\Gamma$ 위에 있을 때, 예각인 것은 정확히 $P$가 $\Gamma$의 바깥쪽에 있을 때, 둔각인 것은 정확히 $P$가 $\Gamma$의 안쪽에 있을 때이다.
5. (**접선과 현이 이루는 각**) $T$가 $A$에서의 $\Gamma$의 접선 위에 있고 $T \ne A$라 하자. $C$는 $\Gamma$의 점이고 $A$, $B$와 다르다. 그러면 $T$는 직선 $AB$ 위에 있지 않다.
   - (i) $y = \dfrac{B - A}{T - A}$이면 $\dfrac{y}{\overline{y}} = \dfrac{B - M}{A - M}$이다.
   - (ii) $T$와 $C$가 직선 $AB$의 다른 쪽에 있으면 $\angle_A(T, B) = \angle_C(A, B)$이고, 같은 쪽에 있으면 $\angle_A(T, B) + \angle_C(A, B) = \pi$이다.
:::

:::english
Points of the plane and midpoints are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", the conjugate $\overline{z}$ as in "Complex Conjugate", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", the two sides of a line as in "Signed Area and the Two Sides of a Line", the directed angle $\operatorname{dang}_O(A, B)$ as in "Directed Angles", the angle $\angle_O(A, B)$ and right, acute and obtuse angles as in "Angles in the Plane", and the interior and exterior of a circle, tangents, chords and diameters as in "Lines, Circles and Tangents".

$\Gamma$ is the circle with centre $M$ and radius $r$, and $A$, $B$ are two distinct points of $\Gamma$. If $C$ is a point of $\Gamma$ different from $A$ and $B$, then $\angle_C(A, B)$ is called the **inscribed angle** of the chord $AB$ at $C$, and $\angle_M(A, B)$ is called the **central angle** of the chord $AB$. Since a line meets a circle in at most two points, $C$ is not on the line $AB$.

The following hold.

1. (**Doubled directed angles**) Let $C$ be a point of $\Gamma$ different from $A$ and $B$.
   - (i) If $x = \dfrac{B - C}{A - C}$, then $\dfrac{x}{\overline{x}} = \dfrac{B - M}{A - M}$. In particular $x/\overline{x}$ is the same for all choices of $C$.
   - (ii) If $\theta \in \operatorname{dang}_C(A, B)$, then $2\theta \in \operatorname{dang}_M(A, B)$.
2. (**Inscribed and central angles**) Let $C$ be a point of $\Gamma$ different from $A$ and $B$.
   - (i) If $M$ is not on the line $AB$, and $C$ and $M$ are on the same side of the line $AB$, then $\angle_M(A, B) = 2\angle_C(A, B)$ and $\angle_C(A, B)$ is acute.
   - (ii) If $M$ is on the line $AB$, then $\angle_C(A, B) = \pi/2$.
   - (iii) If $M$ is not on the line $AB$, and $C$ and $M$ are on different sides of the line $AB$, then $\angle_M(A, B) = 2\pi - 2\angle_C(A, B)$ and $\angle_C(A, B)$ is obtuse.
3. (**Inscribed angles of one chord**) Let $C$, $D$ be points of $\Gamma$, both different from $A$ and $B$. If $C$ and $D$ are on the same side of the line $AB$, then $\angle_C(A, B) = \angle_D(A, B)$; if they are on different sides, then $\angle_C(A, B) + \angle_D(A, B) = \pi$.
4. (**The angle of a diameter**) Suppose $M$ is the midpoint of $A$ and $B$. For every point $P$,
   $$
   \begin{aligned}
   &\operatorname{dot}(A - P, B - P) \\
   &\quad = |P - M|^2 - r^2.
   \end{aligned}
   $$
   Hence, if $P$ is different from $A$ and $B$, the angle $\angle_P(A, B)$ is right exactly when $P$ is on $\Gamma$, acute exactly when $P$ is in the exterior of $\Gamma$, and obtuse exactly when $P$ is in the interior of $\Gamma$.
5. (**The angle between a tangent and a chord**) Let $T$ be on the tangent of $\Gamma$ at $A$ with $T \ne A$, and let $C$ be a point of $\Gamma$ different from $A$ and $B$. Then $T$ is not on the line $AB$.
   - (i) If $y = \dfrac{B - A}{T - A}$, then $\dfrac{y}{\overline{y}} = \dfrac{B - M}{A - M}$.
   - (ii) If $T$ and $C$ are on different sides of the line $AB$, then $\angle_A(T, B) = \angle_C(A, B)$; if they are on the same side, then $\angle_A(T, B) + \angle_C(A, B) = \pi$.
:::

## 직관

둥근 극장의 둘레에 무대가 있고, 맞은편 둘레의 자리에서 무대의 양 끝 $A$, $B$를 바라본다고 합시다. 극장 한가운데와 관객은 무대에 대해 같은 쪽에 있습니다. 관객이 둘레를 따라 옮겨 앉아도 무대가 벌어져 보이는 각은 달라지지 않습니다. 이것이 (3)이고, 그 각이 한가운데에서 본 각의 꼭 절반이라는 것이 (2)의 (i)입니다.

학교에서 배우는 증명은 이등변삼각형을 씁니다. $C$에서 중심 $M$을 지나는 지름 $CF$를 그으면 $MA$와 $MC$는 모두 반지름이므로 삼각형 $AMC$의 두 밑각이 같고, 외각 $\angle_M(A, F)$는 그 두 배입니다. $B$ 쪽도 똑같습니다. 중심이 각의 두 변 사이에 있으면 두 외각을 더하고, 밖에 있으면 뺍니다. 여기서는 그림마다 더할지 뺄지를 따지지 않으려고, 각을 두 배 한 방향각으로 먼저 셈합니다. 복소수로는 $x/\overline{x}$ 하나를 셈하면 끝나고, 보통 각은 $C$와 중심이 현의 어느 쪽에 있는지에 따라 나중에 한 번만 나눕니다.

접선과 현의 각은 원주각의 마지막 장면입니다. 자리 $C$가 둘레를 따라 $A$로 다가가면 $C$에서 $A$를 보는 눈길은 점점 $A$에서의 접선을 닮아 갑니다. 그동안 원주각은 변하지 않으므로, 접선과 현이 이루는 각도 같은 값이라고 짐작할 수 있습니다. 증명은 이 짐작을 쓰지 않고 (5)의 (i)을 바로 셈합니다.

:::figure{name="inscribed-angle-theorem" alt="중심이 M이고 반지름이 5인 원과 현 AB. 원 아래쪽의 점 C에서 A, B를 본 원주각은 약 36.87도이고, M에서 본 중심각은 약 73.74도이다."}
중심이 $M$인 원 위에서 현 $AB$를 고정하고 $C$만 움직입니다($A$, $B$는 아래 첫 예시의 점입니다). $C$가 현의 같은 쪽에 있는 동안 원주각은 변하지 않습니다. 현을 넘어가면 값이 바뀌고, 앞의 값과 더하면 $180^\circ$입니다. 적힌 각은 반올림한 값입니다.
:::

## 증명

:::idea
중심을 $0$, 반지름을 $1$로 옮기면 원 위의 점은 $\overline{z} = 1/z$를 만족한다. 그러면 $\dfrac{b - c}{\overline{b - c}} = -bc$이고, $A$ 쪽과 나누면 $c$가 없어진다.
:::

:::hint[(3)]
(1)의 (i)을 $C$와 $D$에서 쓰면 두 몫 $x$의 비가 실수이다.
:::

:::hint[(5)]
$A$에서의 접선의 방향은 $i(A - M)$이다.
:::

:::proof
아래에서 "꼴 (3)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "두 쪽 (1)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], "각 (2)" 등은 [[angle-in-the-plane|평면의 각]], "원 (2)" 등은 [[line-and-circle|직선과 원, 접선]]의 번호이다. $\operatorname{sa}$는 두 쪽 항목의 부호 있는 넓이이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

$$
\begin{gathered}
a = \frac{A - M}{r}, \quad b = \frac{B - M}{r}, \\
c = \frac{C - M}{r}
\end{gathered}
$$
로 두면 $|a| = |b| = |c| = 1$이다. 절댓값이 $1$인 복소수 $z$는 $z\overline{z} = 1$이므로 $\overline{z} = 1/z$이다. $\frac{B - M}{A - M} = \frac{b}{a}$이다.

**1의 증명.** (i) $b \ne c$이고
$$
\overline{b - c} = \frac{1}{b} - \frac{1}{c} = -\frac{b - c}{bc}
$$
이므로 $\frac{b - c}{\overline{b - c}} = -bc$이다. 같은 까닭으로 $\frac{a - c}{\overline{a - c}} = -ac$이다. $x = \frac{b - c}{a - c}$이므로 $\frac{x}{\overline{x}} = \frac{-bc}{-ac} = \frac{b}{a}$이다.

(ii) [[directed-angle|방향각]]의 (8)의 (i)에 의해 $x/\overline{x} = \exp(2i\theta)$이다. 따라서 $B - M = \exp(2i\theta)(A - M)$이고, 방향각의 (1)의 (i)에 의해 $2\theta \in \operatorname{dang}_M(A, B)$이다.

**2의 증명.** $\gamma = \angle_C(A, B)$, $\mu = \angle_M(A, B)$라 하자. $A$, $B$, $C$는 한 직선 위에 있지 않으므로 각 (3)의 (ii)에 의해 $0 < \gamma < \pi$이다. $A$와 $B$를 맞바꾸어도 두 각은 그대로이고 진술도 그대로이며 $\operatorname{sa}(A, B, C)$의 부호는 바뀐다. 그러므로 $\operatorname{sa}(A, B, C) > 0$이라 해도 된다. 이때 $\operatorname{crs}(A - C, B - C) = 2\operatorname{sa}(C, A, B) = 2\operatorname{sa}(A, B, C) > 0$이므로 각 (4)의 (i)에 의해 $\gamma \in \operatorname{dang}_C(A, B)$이고, (1)의 (ii)에 의해 $2\gamma \in \operatorname{dang}_M(A, B)$이다. $0 < 2\gamma < 2\pi$이다. 방향각의 (1)의 (ii)에 의해 $\sin 2\gamma$의 부호는 $\operatorname{crs}(A - M, B - M) = 2\operatorname{sa}(A, B, M)$의 부호와 같다.

각 (1)의 (i)에 의해 $\pi$보다 작은 양수의 사인은 양수이고, $\pi < x < 2\pi$이면 $\sin x = -\sin(2\pi - x) < 0$이며, $\sin\pi = 0$이다. 따라서 $\operatorname{sa}(A, B, M)$이 양수, $0$, 음수인 것에 따라 $2\gamma$는 $\pi$보다 작거나, 같거나, 크다. 이 세 경우가 차례로 (i), (ii), (iii)의 가정이고, 차례로 $\gamma$는 예각, 직각, 둔각이다. 각 (2)에 의해 $\cos\mu = \cos 2\gamma = \cos(2\pi - 2\gamma)$이고 $0 \le \mu \le \pi$이다. (i)에서는 $2\gamma$가, (iii)에서는 $2\pi - 2\gamma$가 $0$과 $\pi$ 사이에 있으므로, 각 (1)의 (ii)에 의해 $\mu$는 차례로 $2\gamma$, $2\pi - 2\gamma$이다.

**3의 증명.** $x = \frac{B - C}{A - C}$, $x' = \frac{B - D}{A - D}$이고 $q = x'/x$라 하자. (1)의 (i)에 의해 $x/\overline{x} = x'/\overline{x'}$이므로 $q = \overline{q}$이고, [[complex-conjugate|켤레복소수]]의 (4)에 의해 $q$는 $0$이 아닌 실수이다. 꼴 (8)에 의해 $\operatorname{Im} x$의 부호는 $\operatorname{crs}(A - C, B - C) = 2\operatorname{sa}(A, B, C)$의 부호와 같고, $\operatorname{Im} x'$의 부호는 $\operatorname{sa}(A, B, D)$의 부호와 같다. $x' = qx$이므로 $C$와 $D$가 같은 쪽에 있으면 $q > 0$이고 다른 쪽에 있으면 $q < 0$이다.

꼴 (8)과 각 (2)에 의해 $\cos\angle_C(A, B) = \operatorname{Re} x/|x|$이고 $\cos\angle_D(A, B) = \operatorname{Re} x'/|x'|$이다. $q > 0$이면 두 코사인이 같으므로 두 각이 같다. $q < 0$이면 $\cos\angle_D(A, B) = -\cos\angle_C(A, B) = \cos(\pi - \angle_C(A, B))$이고, $0$부터 $\pi$까지의 두 수는 코사인이 같으면 같으므로 $\angle_D(A, B) = \pi - \angle_C(A, B)$이다.

**4의 증명.** $v = B - M$으로 두면 $A - M = -v$이고 $|v| = r$이다. $w = M - P$로 두면
$$
\begin{aligned}
&\operatorname{dot}(A - P, B - P) \\
&\quad = \operatorname{dot}(w - v, w + v) \\
&\quad = |w|^2 - |v|^2
\end{aligned}
$$
이다. 뒤의 문장은 각 (5)에서 나온다.

**5의 증명.** 접선이 $\Gamma$와 만나는 점은 $A$뿐이므로 직선 $AT$는 $B$를 지나지 않고, $T$는 직선 $AB$ 위에 있지 않다. 원 (2)에 의해 $\operatorname{dot}(A - M, T - A) = 0$이므로 꼴 (5)의 (ii)에 의해 $T - A = s \cdot ia$인 $0$이 아닌 실수 $s$가 있다.

(i) $\frac{T - A}{\overline{T - A}} = \frac{ia}{-i/a} = -a^2$이고, (1)의 증명과 같은 셈으로 $\frac{B - A}{\overline{B - A}} = -ab$이다. 나누면 $\frac{y}{\overline{y}} = \frac{b}{a}$이다.

(ii) $x$를 (1)의 것이라 하면 (3)의 증명과 같이 $y = qx$인 $0$이 아닌 실수 $q$가 있다. $\operatorname{Im} y$의 부호는 $\operatorname{crs}(T - A, B - A) = -\operatorname{crs}(B - A, T - A) = -2\operatorname{sa}(A, B, T)$의 부호와 같고, $\operatorname{Im} x$의 부호는 $\operatorname{sa}(A, B, C)$의 부호와 같다. 그러므로 $T$와 $C$가 다른 쪽에 있으면 $q > 0$이고 같은 쪽에 있으면 $q < 0$이다. $\cos\angle_A(T, B) = \operatorname{Re} y/|y|$이므로 (3)의 증명의 마지막 문단과 같은 셈으로 결론을 얻는다.
:::

## 예시와 반례

:::example[원 |Z| = 5 와 현 −3 + 4i, 3 + 4i]
$A = 3 + 4i$, $B = -3 + 4i$라 합시다. $C = -5i$는 중심 $0$과 함께 현의 아래쪽에 있습니다. $A - C = 3 + 9i$, $B - C = -3 + 9i$이므로 $\cos\angle_C(A, B) = \tfrac{-9 + 81}{90} = \tfrac{4}{5}$이고, $\cos\angle_M(A, B) = \tfrac{-9 + 16}{25} = \tfrac{7}{25}$입니다. $2 \cdot (\tfrac{4}{5})^2 - 1 = \tfrac{7}{25}$이므로 (2)의 (i)과 맞습니다. $D = 5i$는 위쪽에 있고 $A - D = 3 - i$, $B - D = -3 - i$이므로 $\cos\angle_D(A, B) = \tfrac{-9 + 1}{10} = -\tfrac{4}{5}$입니다. 두 원주각의 합이 $\pi$라는 (3)과 맞습니다.
:::

:::example[접선 y = 5 와 현이 이루는 각]
같은 원에서 $A = 5i$, $B = 3 + 4i$라 하면 $A$에서의 접선은 직선 $y = 5$입니다. $T = 1 + 5i$, $C = -5i$로 두면 직선 $AB$는 $x + 3y = 15$이고, $T$에서는 $16 > 15$, $C$에서는 $-15 < 15$이므로 두 점은 다른 쪽에 있습니다. $T - A = 1$, $B - A = 3 - i$이므로 $\cos\angle_A(T, B) = \tfrac{3}{\sqrt{10}}$입니다. $A - C = 10i$, $B - C = 3 + 9i$이므로 $\cos\angle_C(A, B) = \tfrac{90}{10\sqrt{90}} = \tfrac{3}{\sqrt{10}}$으로 같습니다.
:::

:::counterexample[현의 어느 쪽인지 말하지 않은 원주각]
"같은 현을 본 원주각은 같다"는 말에서 쪽을 빠뜨리면 거짓이 됩니다. 첫 예의 $C = -5i$와 $D = 5i$는 같은 원 위에서 같은 현을 보지만 두 각의 코사인은 $\tfrac{4}{5}$와 $-\tfrac{4}{5}$입니다. 방향각을 두 배 한 (1)의 (ii)에서는 이런 구별이 필요 없습니다. $\theta$와 $\theta + \pi$가 두 배 하면 $2\pi$만큼만 다르기 때문입니다.
:::

## 확인 질문

:::check[$C$가 둘레를 따라 $A$를 지나 현의 반대쪽으로 넘어가면 원주각은 어떻게 되는가?]
$\gamma$이던 각이 $\pi - \gamma$로 바뀝니다. $C = A$에서는 $\angle_C(A, B)$가 정의되지 않습니다. $C - A = 0$이어서 $A$를 보는 방향이 없기 때문입니다. $\gamma = \pi/2$, 곧 $AB$가 지름일 때만 양쪽의 각이 같습니다.
:::

:::check[삼각형의 가장 긴 변의 중점이 세 꼭짓점에서 같은 거리에 있으면 그 삼각형은 어떤 삼각형인가?]
직각삼각형입니다. 가장 긴 변을 $AB$, 중점을 $M$이라 하면 세 꼭짓점은 $M$을 중심으로 하는 원 위에 있고 $AB$는 그 지름입니다. (4)에 의해 $\angle_C(A, B)$는 직각입니다.
:::
