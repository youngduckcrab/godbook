---
title: 각의 예
title_en: Examples of Angles
aliases: [특수각, 직각이등변삼각형의 각, 30도 60도 90도 삼각형, 정사각형 셋의 각의 합, 움푹 들어간 사각형의 각, special angles, three squares problem, angles of the 13-14-15 triangle]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "각을 실제로 셈해 본다. 45도, 60도, 30도가 나오는 세 삼각형, 변의 길이가 13, 14, 15 인 삼각형의 세 각의 코사인과 사인, 나란히 놓은 정사각형 셋의 세 각의 합이 직각이라는 문제, 그리고 볼록하지 않은 네 점에서 각의 합이 2π 보다 작아지는 예를 복소수의 계산으로 푼다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, polar-form, trigonometric-values-and-pi-estimates, trigonometric-addition-formulas, plane-dot-and-cross, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, directed-angle, angle-in-the-plane, angle-sum-of-a-triangle, convex-quadrilateral]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, F The method of complex coordinates, 18.8 Exercise, p.151(힌트 p.192)"
    checked: original
    note: "나란히 놓은 정사각형 셋에서 세 각의 합이 직각임을 복소좌표로 보이라는 연습문제로 (3)이다. 힌트도 (1 + i)(2 + i)(3 + i) = 10i 를 셈하고 세 각이 예각임을 써서 합을 정한다."
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, C Angles of triangles, 7.17 Exercise, p.54"
    checked: original
    note: "출처는 아무 네 점에서나 부호 있는 네 각의 합이 2π 의 배수임을 보이게 한다. (4)는 부호를 떼고 0 부터 π 까지로 잰 각의 합이 2π 가 아닌 네 점의 예이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
각 $\angle_O(A, B)$는 [[angle-in-the-plane|평면의 각]], 방향각은 [[directed-angle|방향각]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 삼각형의 각 $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$는 [[angle-sum-of-a-triangle|삼각형의 각의 합]], 볼록 사각형은 [[convex-quadrilateral|볼록 사각형과 평행사변형]]의 것이고, $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 것이다. 다음이 성립한다.

1. (**세 삼각형**) $A = 0$, $B = 1$이라 하자.
   - (i) $C = i$이면 $\alpha = \pi/2$, $\beta = \gamma = \pi/4$이다.
   - (ii) $C = \frac{1}{2} + \frac{\sqrt{3}}{2}i$이면 $\alpha = \beta = \gamma = \pi/3$이다.
   - (iii) $C = \sqrt{3}\,i$이면 $\alpha = \pi/2$, $\beta = \pi/3$, $\gamma = \pi/6$이다.
2. (**변이 13, 14, 15인 삼각형**) $A = 0$, $B = 14$, $C = 5 + 12i$이면
   $$
   \begin{aligned}
   \cos\alpha &= \tfrac{5}{13}, & \sin\alpha &= \tfrac{12}{13}, \\
   \cos\beta &= \tfrac{3}{5}, & \sin\beta &= \tfrac{4}{5}, \\
   \cos\gamma &= \tfrac{33}{65}, & \sin\gamma &= \tfrac{56}{65}
   \end{aligned}
   $$
   이다. 세 각은 모두 예각이고 $\beta < \gamma < \alpha$이다.
3. (**정사각형 셋**) $O = 0$, $E = 1$이면
   $$
   \begin{aligned}
   &\angle_O(E, 1 + i) + \angle_O(E, 2 + i) \\
   &\quad + \angle_O(E, 3 + i) = \frac{\pi}{2}
   \end{aligned}
   $$
   이다. 또 $\angle_O(E, 2 + i) + \angle_O(E, 3 + i) = \pi/4$이다.
4. (볼록하지 않은 네 점) $A = 0$, $B = 4$, $C = 1 + i$, $D = 4i$이면 $ABCD$는 볼록 사각형이 아니고, 이웃한 세 점은 어느 것도 한 직선 위에 있지 않으며,
   $$
   \begin{aligned}
   &\angle_A(D, B) + \angle_B(A, C) \\
   &\quad + \angle_C(B, D) + \angle_D(C, A) \\
   &= 2\angle_C(B, D) < 2\pi
   \end{aligned}
   $$
   이다. 이때 $\cos\angle_C(B, D) = -\frac{3}{5}$이다.
:::

:::english
The angle $\angle_O(A, B)$ is as in "Angles in the Plane", directed angles as in "Directed Angles", triangles as in "Barycentric Coordinates with Respect to a Triangle", the angles $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$ of a triangle as in "The Angle Sum of a Triangle", convex quadrilaterals as in "Convex Quadrilaterals and Parallelograms", and $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line". The following hold.

1. (**Three triangles**) Let $A = 0$ and $B = 1$.
   - (i) If $C = i$, then $\alpha = \pi/2$ and $\beta = \gamma = \pi/4$.
   - (ii) If $C = \frac{1}{2} + \frac{\sqrt{3}}{2}i$, then $\alpha = \beta = \gamma = \pi/3$.
   - (iii) If $C = \sqrt{3}\,i$, then $\alpha = \pi/2$, $\beta = \pi/3$, $\gamma = \pi/6$.
2. (**The triangle with sides 13, 14, 15**) If $A = 0$, $B = 14$, $C = 5 + 12i$, then
   $$
   \begin{aligned}
   \cos\alpha &= \tfrac{5}{13}, & \sin\alpha &= \tfrac{12}{13}, \\
   \cos\beta &= \tfrac{3}{5}, & \sin\beta &= \tfrac{4}{5}, \\
   \cos\gamma &= \tfrac{33}{65}, & \sin\gamma &= \tfrac{56}{65}.
   \end{aligned}
   $$
   All three angles are acute and $\beta < \gamma < \alpha$.
3. (**Three squares**) If $O = 0$ and $E = 1$, then
   $$
   \begin{aligned}
   &\angle_O(E, 1 + i) + \angle_O(E, 2 + i) \\
   &\quad + \angle_O(E, 3 + i) = \frac{\pi}{2}.
   \end{aligned}
   $$
   Moreover $\angle_O(E, 2 + i) + \angle_O(E, 3 + i) = \pi/4$.
4. (Four points that are not convex) If $A = 0$, $B = 4$, $C = 1 + i$, $D = 4i$, then $ABCD$ is not a convex quadrilateral, no three consecutive points are collinear, and
   $$
   \begin{aligned}
   &\angle_A(D, B) + \angle_B(A, C) \\
   &\quad + \angle_C(B, D) + \angle_D(C, A) \\
   &= 2\angle_C(B, D) < 2\pi.
   \end{aligned}
   $$
   Here $\cos\angle_C(B, D) = -\frac{3}{5}$.
:::

## 직관

각을 재는 길은 둘입니다. 하나는 코사인의 식입니다. 꼭짓점에서 두 점까지의 벡터를 구하고, $\operatorname{dot}$을 두 길이의 곱으로 나눕니다. (1)과 (2)는 이 계산을 되풀이한 것이고, 값이 아는 코사인과 같으면 각을 $\pi$의 분수로 적을 수 있습니다. (2)처럼 $\tfrac{5}{13}$이 나오면 각을 더 간단히 적으려 애쓰지 않고 코사인을 그대로 답으로 둡니다.

다른 하나는 곱셈입니다. (3)은 정사각형 셋을 나란히 붙이고 왼쪽 아래 귀퉁이에서 세 정사각형의 오른쪽 위 귀퉁이를 바라보는 세 각의 합을 묻습니다. 둘째와 셋째 각은 코사인이 $\tfrac{2}{\sqrt{5}}$와 $\tfrac{3}{\sqrt{10}}$이어서 아는 특수각이 아닙니다. 그러나 각의 합은 복소수의 곱의 편각이므로, 세 점을 곱해 $10i$를 얻으면 답이 바로 보입니다.

(4)는 각을 $0$부터 $\pi$까지로만 재는 데서 오는 일입니다. 움푹 들어간 꼭짓점 $C$에서 도형의 안쪽을 따라 재면 $\pi$보다 큰 각이지만, $\angle_C(B, D)$는 언제나 짧은 쪽을 잽니다. 그래서 네 각을 더하면 $2\pi$에 모자랍니다. 합이 $2\pi$라는 진술에 볼록하다는 가정이 붙은 까닭입니다.

## 증명

:::idea
(1)과 (2)는 코사인의 식에 수를 넣는 계산이다. (3)은 세 각이 $\operatorname{crs} > 0$이어서 모두 방향각에 속한다는 것을 확인한 뒤 복소수를 곱한다. (4)는 두 삼각형 $ABC$와 $ACD$의 각의 합을 쓴다.
:::

:::hint[(3)]
$(1 + i)(2 + i)(3 + i)$를 셈한다. 세 각이 모두 예각이면 합은 어느 범위에 있는가?
:::

:::hint[(4)]
$A$에서 $C$를 지나 뻗은 반직선 위에 점을 하나 잡고, 두 삼각형에서 꼭짓점 $C$의 외각을 본다.
:::

:::proof
아래에서 "각 (2)" 등은 [[angle-in-the-plane|평면의 각]]의 번호이다.

**1의 증명.** 각 (2)와 [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1), (2)를 쓴다. $0$부터 $\pi$까지의 각은 코사인으로 정해진다.

(i) $\operatorname{dot}(1, i) = 0$이므로 $\alpha = \pi/2$이다. $\cos\beta = \frac{\operatorname{dot}(-1 + i, -1)}{\sqrt{2}} = \frac{\sqrt{2}}{2}$이고 $\cos\gamma = \frac{\operatorname{dot}(-i, 1 - i)}{\sqrt{2}} = \frac{\sqrt{2}}{2}$이므로 $\beta = \gamma = \pi/4$이다.

(ii) $|C| = |C - 1| = 1$이다. $\cos\alpha = \operatorname{dot}(1, C) = \frac{1}{2}$, $\cos\beta = \operatorname{dot}(C - 1, -1) = \frac{1}{2}$이고, $\cos\gamma = \operatorname{dot}(-C, 1 - C) = -\frac{1}{2} + 1 = \frac{1}{2}$이다.

(iii) $\operatorname{dot}(1, \sqrt{3}\,i) = 0$이므로 $\alpha = \pi/2$이다. $|C - B| = 2$이므로 $\cos\beta = \frac{\operatorname{dot}(-1 + \sqrt{3}\,i, -1)}{2} = \frac{1}{2}$이고 $\cos\gamma = \frac{\operatorname{dot}(-\sqrt{3}\,i, 1 - \sqrt{3}\,i)}{2\sqrt{3}} = \frac{3}{2\sqrt{3}} = \frac{\sqrt{3}}{2}$이다.

**2의 증명.** 세 변의 길이는 $|A - B| = 14$, $|C - A| = 13$, $|B - C| = |9 - 12i| = 15$이다. $\operatorname{dot}$의 값은
$$
\begin{aligned}
&\operatorname{dot}(14, 5 + 12i) = 70, \\
&\operatorname{dot}(-9 + 12i, -14) = 126, \\
&\operatorname{dot}(-5 - 12i, 9 - 12i) \\
&\quad = -45 + 144 = 99
\end{aligned}
$$
이고, 세 꼭짓점에서의 $\operatorname{crs}$의 값은 모두 $2\operatorname{sa}(A, B, C) = 168$이다. 각 (2)에 의해 $\cos\alpha = \frac{70}{182}$, $\cos\beta = \frac{126}{210}$, $\cos\gamma = \frac{99}{195}$이고 $\sin\alpha = \frac{168}{182}$, $\sin\beta = \frac{168}{210}$, $\sin\gamma = \frac{168}{195}$이다. 약분하면 진술의 값이다. 코사인이 모두 양수이므로 세 각은 예각이다. $\frac{3}{5} = \frac{39}{65} > \frac{33}{65} > \frac{25}{65} = \frac{5}{13}$이고 코사인이 큰 각이 작으므로 $\beta < \gamma < \alpha$이다.

**3의 증명.** 세 각을 차례로 $\theta_1$, $\theta_2$, $\theta_3$이라 하자. $n$이 $1$, $2$, $3$일 때 $\operatorname{crs}(1, n + i) = 1 > 0$이고 $\operatorname{dot}(1, n + i) = n > 0$이므로, 각 (4)와 (5)에 의해 $\theta_n \in \operatorname{dang}_O(E, n + i) = \arg(n + i)$이고 $0 < \theta_n < \pi/2$이다. $(2 + i)(3 + i) = 5 + 5i$이고 $(1 + i)(5 + 5i) = 10i$이다. [[polar-form|극형식과 편각]]의 (5)와 (6)에 의해
$$
\theta_1 + \theta_2 + \theta_3 \in \arg(10i) = \frac{\pi}{2} + 2\pi\mathbb{Z}
$$
이고, $0 < \theta_1 + \theta_2 + \theta_3 < \frac{3\pi}{2}$이므로 합은 $\pi/2$이다. $\cos\theta_1 = \frac{1}{\sqrt{2}}$이므로 $\theta_1 = \pi/4$이고, 나머지 둘의 합은 $\pi/4$이다.

**4의 증명.** 이웃한 세 점의 부호 있는 넓이를 셈하면
$$
\begin{aligned}
\operatorname{sa}(A, B, C) &= 2, \\
\operatorname{sa}(B, C, D) &= -4, \\
\operatorname{sa}(C, D, A) &= 2, \\
\operatorname{sa}(D, A, B) &= 8
\end{aligned}
$$
이다. 부호가 섞여 있으므로 볼록 사각형이 아니고, $0$이 없으므로 이웃한 세 점은 한 직선 위에 있지 않다.

$C - A = \frac{1}{4}(B - A) + \frac{1}{4}(D - A)$이므로 각 (6)에 의해 $\angle_A(D, B) = \angle_A(D, C) + \angle_A(C, B)$이다. 삼각형 $ABC$와 $ACD$의 각의 합이 $\pi$이므로([[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1))
$$
\begin{aligned}
&\angle_A(D, B) + \angle_B(A, C) + \angle_D(C, A) \\
&\quad = \bigl(\pi - \angle_C(A, B)\bigr) \\
&\qquad + \bigl(\pi - \angle_C(D, A)\bigr)
\end{aligned}
$$
이다. $F = 2 + 2i$라 하면 $C$는 $A$와 $F$의 중점이므로 각 (7)에 의해 오른쪽은 $\angle_C(B, F) + \angle_C(F, D)$이다. $F$는 $B$와 $D$의 중점이고 $C$, $B$, $D$는 한 직선 위에 있지 않으므로 각 (6)에 의해 이 합은 $\angle_C(B, D)$이다. 여기에 $\angle_C(B, D)$를 더하면 진술의 등식이고, $\angle_C(B, D) < \pi$이므로 부등식도 나온다. 끝으로 $\operatorname{dot}(3 - i, -1 + 3i) = -6$이고 $|3 - i| = |-1 + 3i| = \sqrt{10}$이므로 $\cos\angle_C(B, D) = -\frac{6}{10} = -\frac{3}{5}$이다.
:::

## 예시와 반례

:::example[13, 14, 15 의 각을 특수각과 견주기]
(2)의 세 코사인 $\tfrac{5}{13} \approx 0.385$, $\tfrac{33}{65} \approx 0.508$, $\tfrac{3}{5} = 0.6$을 $\cos\tfrac{\pi}{3} = 0.5$와 견주면 $\alpha > \tfrac{\pi}{3}$이고 $\beta < \gamma < \tfrac{\pi}{3}$입니다. 세 각의 합이 $\pi$이므로 $\tfrac{\pi}{3}$보다 큰 각이 있으면 작은 각도 있어야 하는데, 그 말과 맞습니다.
:::

:::example[같은 방법으로 얻는 다른 각의 합]
$(2 + i)^2 = 3 + 4i$이므로 $\theta = \angle_0(1, 2 + i)$이면 $2\theta \in \arg(3 + 4i)$입니다. $0 < 2\theta < \pi$이고 $\operatorname{crs}(1, 3 + 4i) > 0$이므로 $\angle_0(1, 3 + 4i) = 2\theta$입니다. 밑변이 $3$이고 높이가 $4$인 직각삼각형의 큰 예각은 밑변이 $2$이고 높이가 $1$인 직각삼각형의 작은 예각의 두 배라는 말입니다. 코사인으로 확인하면 $2 \cdot \bigl(\tfrac{2}{\sqrt{5}}\bigr)^2 - 1 = \tfrac{3}{5}$입니다.
:::

:::counterexample[범위를 확인하지 않은 각의 합]
$(-1 + i)(-1 + i) = -2i$이고 $\angle_0(1, -1 + i) = \tfrac{3\pi}{4}$입니다. 두 배는 $\tfrac{3\pi}{2}$이고 이것은 $\arg(-2i)$에 속하지만, $\angle_0(1, -2i)$는 $\tfrac{\pi}{2}$입니다. 곱의 편각은 각의 합을 $2\pi$의 배수를 무시하고만 알려 주므로, (3)처럼 합의 범위를 따로 확인해야 합니다.
:::

## 확인 질문

:::check[$\angle_0(1, 3 + 2i) + \angle_0(1, 5 + i)$는 얼마인가?]
$(3 + 2i)(5 + i) = 13 + 13i$이므로 합은 $\arg(13 + 13i) = \tfrac{\pi}{4} + 2\pi\mathbb{Z}$에 속합니다. 두 각은 모두 예각이므로 합은 $0$과 $\pi$ 사이에 있고, 따라서 $\tfrac{\pi}{4}$입니다.
:::

:::check[(2)의 삼각형에서 꼭짓점 $C$에서의 외각의 코사인은 얼마인가?]
외각은 $\pi - \gamma$이므로 코사인은 $-\cos\gamma = -\tfrac{33}{65}$입니다. 외각은 $\alpha + \beta$이기도 하므로 덧셈정리로 $\tfrac{5}{13} \cdot \tfrac{3}{5} - \tfrac{12}{13} \cdot \tfrac{4}{5}$를 셈해도 같은 수입니다.
:::
