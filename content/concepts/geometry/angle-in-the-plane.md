---
title: 평면의 각
title_en: Angles in the Plane
aliases: [각의 크기, 두 반직선이 이루는 각, 직각, 예각, 둔각, 평각, 맞꼭지각, 각의 덧셈, unoriented angle, right angle, acute angle, obtuse angle, straight angle, vertical angles]
kind: definition
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "점 O 에서 두 점 A, B 를 볼 때의 각 ∠_O(A, B)를 0 부터 π 까지의 수 하나로 정의한다. θ 와 −θ 가운데 하나가 방향각에 드는 수이고, 코사인은 dot 으로, 사인은 crs 의 절댓값으로 셈한다. crs 의 부호가 각과 방향각을 잇는 다리이고, 이것으로 각의 덧셈과 주어진 쪽에 각을 옮기는 일을 그림 없이 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, cosine-and-sine, definition-of-pi, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, polar-form, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, directed-angle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "1 Preliminaries, G Angles, p.13–14; 2 Axioms, D A straight angle, 2.7 Theorem, p.20–21, E Vertical angles, 2.12 Proposition, p.22; 5 Perpendicular lines, A Right, acute and obtuse angles, p.37, 5.1 Exercise, p.37"
    checked: original
    note: "출처의 각의 크기는 부호가 있는 (−π, π] 안의 수이고, 이 항목의 ∠_O(A, B)는 그 절댓값에 해당한다. 직각, 예각, 둔각의 뜻은 출처와 같아서 0 은 예각으로, π 는 둔각으로 센다. 2.7 은 (3)의 (ii), 2.12 는 (7)의 맞꼭지각이고, 5.1 은 (7)의 앞 문장에서 나온다."
  - ref: petrunin-euclidean-plane
    loc: "3 Half-planes, C Same sign lemmas, 3.8 Classroom exercise, p.26; 1 Preliminaries, G Angles, p.14"
    checked: original
    note: "3.8 은 B 가 A 와 C 사이에 있고 P 가 직선 AC 위에 있지 않을 때 절댓값을 취한 두 각의 합이 전체 각이라는 연습문제이다. (6)에서 가운데 점이 선분 위에 있는 경우이다. p.14 에는 주어진 부호 있는 각을 갖는 반직선이 하나라는 문장이 있고, (8)은 부호 대신 직선의 한 쪽을 준 꼴이다."
  - ref: planetmath-geometry
    loc: "convex angle, 51M04-ConvexAngle.tex:54–63; supplementary angles, 51M04-SupplementaryAngles.tex:50–56"
    checked: original
    note: "앞의 항목은 평각, 둔각, 직각, 예각을 도로 정의한다. 그 정의에서 예각은 0도보다 크고 둔각은 180도보다 작아, 0 과 π 를 세는 방법이 이 항목과 다르다. 뒤의 항목은 합이 π 인 두 각의 사인은 같고 코사인은 부호가 반대라고 적는다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.angle_add_angle_eq_pi_of_angle_eq_pi, angle_eq_angle_of_angle_eq_pi_of_angle_eq_pi, angle_eq_pi_iff_sbtw, Mathlib/Geometry/Euclidean/Angle/Unoriented/Affine.lean:186, 195, 290; angle_add_angle_eq_of_sbtw, Mathlib/Geometry/Euclidean/Triangle.lean:358; oangle_eq_angle_or_eq_neg_angle, oangle_eq_angle_of_sign_eq_one, Mathlib/Geometry/Euclidean/Angle/Oriented/Affine.lean:390, 486"
    checked: original
    note: "앞의 둘은 (7)의 두 문장이고, angle_eq_pi_iff_sbtw 는 (3)의 (ii)의 둘째 문장이다. angle_add_angle_eq_of_sbtw 는 가운데 점이 두 점 사이에 있을 때의 (6)이다. 끝의 둘은 방향각이 각이거나 그 음수라는 것과 부호가 양수이면 각이라는 것으로, 이 항목의 정의와 (4)에 해당한다."
  - ref: petrunin-euclidean-plane
    loc: "16 Spherical insights, F The Pythagorean theorem, 식 ➍, p.137; 1 Preliminaries, H Reals modulo 2·π, 1.14 Exercise, p.15; 3 Half-planes, E Triangle with given sides, 3.19 Proposition, p.29"
    checked: original
    note: "16장의 식 ➍는 scalar product 가 두 길이와 사잇각의 코사인의 곱이라는 것으로, (2)의 첫 식을 공간에서 적은 것이다. 1.14 는 수의 범위를 써서 2π 의 배수를 무시한 등식을 보통의 등식으로 바꾸는 연습문제이고, 3.8 의 힌트(p.180)가 이것을 쓴다. 3.19 는 거리와 0 부터 π 까지의 각을 주면 점이 하나로 정해진다는 명제로 (8)과 견줄 수 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 선분, 반직선, "사이에 있다", "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 방향각 $\operatorname{dang}_O(A, B)$는 [[directed-angle|방향각]], 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 코사인과 사인은 [[cosine-and-sine|코사인과 사인]], $\pi$는 [[definition-of-pi|원주율]]의 것이다.

먼저 $0$부터 $\pi$까지의 수에 대하여 다음이 성립한다.

1. ($0$부터 $\pi$까지의 코사인과 사인)
   - (i) $0 < x < \pi$이면 $\sin x > 0$이다. $\sin 0 = \sin\pi = 0$이다.
   - (ii) $0 \le x < y \le \pi$이면 $\cos y < \cos x$이다. 따라서 $0$부터 $\pi$까지의 두 수는 코사인이 같으면 같다.

**각.** $O$, $A$, $B$가 평면의 점이고 $A \ne O$, $B \ne O$라 하자. $0 \le \theta \le \pi$이고 $\theta$와 $-\theta$ 가운데 적어도 하나가 $\operatorname{dang}_O(A, B)$에 속하는 실수 $\theta$는 정확히 하나 있다. 이 $\theta$를 $\angle_O(A, B)$로 쓰고, 꼭짓점이 $O$인 $A$와 $B$ 사이의 **각**(angle)이라 한다. 각은 $\pi/2$이면 **직각**(right angle), $\pi/2$보다 작으면 **예각**(acute angle), $\pi/2$보다 크면 **둔각**(obtuse angle)이라 한다. $0$은 예각으로, $\pi$는 둔각으로 센다. 쌍곡기하 입문 강의의 쌍곡 각은 같은 모양의 기호로 쓰지만 정의가 다르다. 이 강의의 $\angle$은 늘 여기서 정의한 각이다.

다음이 성립한다. $A$, $B$, $C$, $A'$, $B'$은 모두 $O$와 다른 점이다.

2. (**셈하는 식**)
   $$
   \begin{aligned}
   &\cos\angle_O(A, B) \\
   &\quad = \frac{\operatorname{dot}(A - O, B - O)}{|A - O|\,|B - O|}, \\
   &\sin\angle_O(A, B) \\
   &\quad = \frac{|\operatorname{crs}(A - O, B - O)|}{|A - O|\,|B - O|}
   \end{aligned}
   $$
   이다. $\theta \in \operatorname{dang}_O(A, B)$이면 $\cos\angle_O(A, B) = \cos\theta$이다. 두 각이 같은 것은 정확히 코사인이 같을 때이고, 한 각이 다른 각보다 작은 것은 정확히 그 코사인이 더 클 때이다.
3. (순서, 반직선, 양 끝값)
   - (i) $\angle_O(B, A) = \angle_O(A, B)$이다. $A'$이 반직선 $OA$ 위에, $B'$이 반직선 $OB$ 위에 있으면 $\angle_O(A', B') = \angle_O(A, B)$이다.
   - (ii) $\angle_O(A, B) = 0$인 것은 정확히 반직선 $OA$와 반직선 $OB$가 같을 때이다. $\angle_O(A, B) = \pi$인 것은 정확히 $O$가 $A$와 $B$ 사이에 있을 때이다. $0 < \angle_O(A, B) < \pi$인 것은 정확히 $O$, $A$, $B$가 한 직선 위에 있지 않을 때이다.
4. (**각과 방향각을 잇는 부호**) $\theta = \angle_O(A, B)$, $\kappa = \operatorname{crs}(A - O, B - O)$라 하자.
   - (i) $\kappa \ge 0$이면 $\theta \in \operatorname{dang}_O(A, B)$이고, $\kappa \le 0$이면 $-\theta \in \operatorname{dang}_O(A, B)$이다.
   - (ii) $\kappa > 0$인 것은 정확히 $0 < \theta < \pi$이고 $\theta \in \operatorname{dang}_O(A, B)$일 때이다. $\kappa < 0$인 것은 정확히 $0 < \theta < \pi$이고 $-\theta \in \operatorname{dang}_O(A, B)$일 때이다.
5. (직각, 예각, 둔각) $\angle_O(A, B)$가 직각인 것은 정확히 $\operatorname{dot}(A - O, B - O) = 0$일 때, 예각인 것은 정확히 이 값이 양수일 때, 둔각인 것은 정확히 음수일 때이다.
6. (**각의 덧셈**) $O$, $A$, $B$가 한 직선 위에 있지 않다고 하자. $s \ge 0$, $t \ge 0$이고 $s$와 $t$가 함께 $0$은 아니며 $C = O + s(A - O) + t(B - O)$이면
   $$
   \begin{aligned}
   &\angle_O(A, C) + \angle_O(C, B) \\
   &\quad = \angle_O(A, B)
   \end{aligned}
   $$
   이다. 특히 $C$가 선분 $AB$의 점이면 이 등식이 성립한다. $s > 0$이고 $t > 0$이면 왼쪽의 두 각은 모두 양수이다.
7. (평각과 맞꼭지각) $O$가 $A$와 $A'$ 사이에 있으면 $\angle_O(A, B) + \angle_O(B, A') = \pi$이다. $O$가 $B$와 $B'$ 사이에도 있으면 $\angle_O(A', B') = \angle_O(A, B)$이다.
8. (**주어진 쪽에 각 옮기기**) $0 < \theta < \pi$이고 $H$가 직선 $OA$의 한 쪽이라 하자. $O$를 시작점으로 하는 반직선 가운데, $O$가 아닌 모든 점 $B$가 $H$에 속하고 $\angle_O(A, B) = \theta$를 만족하는 것은 정확히 하나이다. $B \in H$이고 $\angle_O(A, B) = \theta$인 점 $B$는 모두 이 반직선 위에 있다.
9. (더 작은 각은 안쪽에) $O$, $A$, $B$가 한 직선 위에 있지 않고 $C$가 직선 $OA$에 대하여 $B$와 같은 쪽에 있다고 하자. 다음 세 말은 서로 동치이다.
   - (i) $\angle_O(A, C) < \angle_O(A, B)$이다.
   - (ii) $C = O + s(A - O) + t(B - O)$인 양의 실수 $s$, $t$가 있다.
   - (iii) $A$와 $B$ 사이에 있는 점 가운데 반직선 $OC$ 위에 있는 것이 있다.
:::

:::english
Points of the plane, segments, rays, "between" and "collinear" are as in "Segments and Rays in the Plane", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", the directed angle $\operatorname{dang}_O(A, B)$ as in "Directed Angles", the two sides of a line as in "Signed Area and the Two Sides of a Line", cosine and sine as in "Cosine and Sine", and $\pi$ as in "The Number π".

First, the following holds for numbers from $0$ to $\pi$.

1. (Cosine and sine from $0$ to $\pi$)
   - (i) If $0 < x < \pi$, then $\sin x > 0$. Also $\sin 0 = \sin\pi = 0$.
   - (ii) If $0 \le x < y \le \pi$, then $\cos y < \cos x$. Hence two numbers from $0$ to $\pi$ with equal cosines are equal.

**Angle.** Let $O$, $A$, $B$ be points of the plane with $A \ne O$ and $B \ne O$. There is exactly one real number $\theta$ such that $0 \le \theta \le \pi$ and at least one of $\theta$ and $-\theta$ belongs to $\operatorname{dang}_O(A, B)$. This $\theta$ is written $\angle_O(A, B)$ and called the **angle** between $A$ and $B$ with vertex $O$. An angle is a **right angle** if it is $\pi/2$, an **acute angle** if it is less than $\pi/2$, and an **obtuse angle** if it is greater than $\pi/2$. Here $0$ counts as acute and $\pi$ as obtuse. The hyperbolic angle of the introductory course on hyperbolic geometry is written with a symbol of the same shape but is defined differently. In this course $\angle$ always means the angle defined here.

The following hold, where $A$, $B$, $C$, $A'$, $B'$ are points different from $O$.

2. (**Formulas**)
   $$
   \begin{aligned}
   &\cos\angle_O(A, B) \\
   &\quad = \frac{\operatorname{dot}(A - O, B - O)}{|A - O|\,|B - O|}, \\
   &\sin\angle_O(A, B) \\
   &\quad = \frac{|\operatorname{crs}(A - O, B - O)|}{|A - O|\,|B - O|}.
   \end{aligned}
   $$
   If $\theta \in \operatorname{dang}_O(A, B)$, then $\cos\angle_O(A, B) = \cos\theta$. Two angles are equal exactly when their cosines are equal, and one angle is smaller than another exactly when its cosine is larger.
3. (Order, rays, extreme values)
   - (i) $\angle_O(B, A) = \angle_O(A, B)$. If $A'$ is on the ray $OA$ and $B'$ is on the ray $OB$, then $\angle_O(A', B') = \angle_O(A, B)$.
   - (ii) $\angle_O(A, B) = 0$ exactly when the rays $OA$ and $OB$ are equal. $\angle_O(A, B) = \pi$ exactly when $O$ is between $A$ and $B$. $0 < \angle_O(A, B) < \pi$ exactly when $O$, $A$, $B$ are not collinear.
4. (**The sign linking angles and directed angles**) Let $\theta = \angle_O(A, B)$ and $\kappa = \operatorname{crs}(A - O, B - O)$.
   - (i) If $\kappa \ge 0$, then $\theta \in \operatorname{dang}_O(A, B)$. If $\kappa \le 0$, then $-\theta \in \operatorname{dang}_O(A, B)$.
   - (ii) $\kappa > 0$ exactly when $0 < \theta < \pi$ and $\theta \in \operatorname{dang}_O(A, B)$. $\kappa < 0$ exactly when $0 < \theta < \pi$ and $-\theta \in \operatorname{dang}_O(A, B)$.
5. (Right, acute, obtuse) $\angle_O(A, B)$ is a right angle exactly when $\operatorname{dot}(A - O, B - O) = 0$, acute exactly when this value is positive, and obtuse exactly when it is negative.
6. (**Addition of angles**) Suppose $O$, $A$, $B$ are not collinear. If $s \ge 0$, $t \ge 0$, $s$ and $t$ are not both $0$, and $C = O + s(A - O) + t(B - O)$, then
   $$
   \begin{aligned}
   &\angle_O(A, C) + \angle_O(C, B) \\
   &\quad = \angle_O(A, B).
   \end{aligned}
   $$
   In particular the equation holds if $C$ is a point of the segment $AB$. If $s > 0$ and $t > 0$, both angles on the left are positive.
7. (Straight and vertical angles) If $O$ is between $A$ and $A'$, then $\angle_O(A, B) + \angle_O(B, A') = \pi$. If $O$ is also between $B$ and $B'$, then $\angle_O(A', B') = \angle_O(A, B)$.
8. (**Copying an angle to a given side**) Let $0 < \theta < \pi$ and let $H$ be a side of the line $OA$. Among the rays starting at $O$ there is exactly one all of whose points $B$ other than $O$ belong to $H$ and satisfy $\angle_O(A, B) = \theta$. Every point $B \in H$ with $\angle_O(A, B) = \theta$ is on this ray.
9. (Smaller angles lie inside) Suppose $O$, $A$, $B$ are not collinear and $C$ is on the same side of the line $OA$ as $B$. The following three statements are equivalent.
   - (i) $\angle_O(A, C) < \angle_O(A, B)$.
   - (ii) $C = O + s(A - O) + t(B - O)$ for some positive real numbers $s$, $t$.
   - (iii) Some point between $A$ and $B$ is on the ray $OC$.
:::

## 직관

방향각은 어느 쪽으로 도는지까지 적은 것이어서 수 여럿의 모임이었습니다. 학교에서 각도기로 재는 각은 도는 방향을 따지지 않습니다. 왼쪽으로 60도든 오른쪽으로 60도든 그냥 60도이고, 300도로 돌아가지 않고 짧은 쪽을 택합니다. $\angle_O(A, B)$가 이 각입니다. 방향각에 든 수 가운데 $-\pi$부터 $\pi$까지의 것을 찾아 부호를 떼면 됩니다.

각도기 대신 (2)의 식으로 잽니다. 코사인은 $0$부터 $\pi$까지 가는 동안 $1$에서 $-1$까지 계속 줄어들기만 하므로, 코사인을 알면 각이 하나로 정해집니다. 그래서 "두 각이 같다"를 보이려면 코사인이 같다는 것만 보이면 됩니다. 사인은 그렇지 않습니다. $\sin\tfrac{\pi}{6}$과 $\sin\tfrac{5\pi}{6}$이 같으므로 사인만으로는 두 각을 가려낼 수 없습니다.

방향을 떼어 버리면 편하지만 잃는 것도 있습니다. 각을 더할 때입니다. $A$에서 $C$까지가 30도, $C$에서 $B$까지가 50도라고 해서 $A$에서 $B$까지가 늘 80도는 아닙니다. $C$에서 되돌아오면 20도입니다. (6)은 $C$가 두 반직선 사이에 끼어 있으면 더해도 된다는 말이고, "끼어 있다"를 $s \ge 0$, $t \ge 0$이라는 부호로 적었습니다. 증명에서는 (4)로 잠시 방향각으로 건너가 더하고 다시 돌아옵니다. $\operatorname{crs}$의 부호가 그 다리입니다.

## 증명

:::idea
$0$부터 $\pi$까지에서 코사인이 줄어들기만 한다는 (1)이 정의를 떠받친다. 각의 덧셈은 $\operatorname{crs}$의 부호로 두 각이 같은 방향으로 도는 것을 확인한 뒤 방향각을 더하는 것이다. 그러면 양쪽이 $2\pi$의 배수만큼만 다를 수 있고, 크기를 어림하면 그 배수가 $0$이다.
:::

:::hint[(1)의 (ii)]
$u = \frac{x + y}{2}$, $v = \frac{y - x}{2}$로 두고 $\cos(u - v) - \cos(u + v)$를 덧셈정리로 셈한다.
:::

:::hint[(6)]
$\operatorname{crs}(A - O, C - O)$와 $\operatorname{crs}(C - O, B - O)$를 $\operatorname{crs}(A - O, B - O)$로 나타낸다.
:::

:::hint[(8)]
$H$의 점에서는 $\operatorname{crs}(A - O, B - O)$의 부호가 정해져 있다. (4)를 써서 조건을 방향각의 말로 바꾼다.
:::

:::proof
아래에서 "꼴 (5)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "방향각 (1)" 등은 [[directed-angle|방향각]]의 번호이다. $a = A - O$, $b = B - O$, $c = C - O$로 둔다.

**1의 증명.** (i) $0 < x \le \pi/2$이면 [[definition-of-pi|원주율]]의 (3)에 의해 $\sin x > 0$이다. $\pi/2 < x < \pi$이면 $0 < \pi - x < \pi/2$이고, [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)와 $\sin\pi = 0$, $\cos\pi = -1$에 의해
$$
\begin{aligned}
\sin(\pi - x) &= \sin\pi\cos x \\
&\quad - \cos\pi\sin x \\
&= \sin x
\end{aligned}
$$
이므로 $\sin x > 0$이다. $\sin 0 = \sin\pi = 0$은 [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)이다.

(ii) $u = \frac{x + y}{2}$, $v = \frac{y - x}{2}$로 두면 $x = u - v$, $y = u + v$이고, 덧셈정리에 의해
$$
\cos x - \cos y = 2\sin u\sin v
$$
이다. $0 \le x < y \le \pi$이므로 $0 < u < \pi$이고 $0 < v \le \pi/2$이다. (i)에 의해 오른쪽은 양수이다. 두 수가 다르면 코사인이 다르므로 뒤의 문장도 나온다.

**정의의 $\theta$가 정확히 하나라는 것.** [[polar-form|극형식과 편각]]의 (1)에 의해 $-\pi \le \varphi < \pi$인 $\varphi \in \operatorname{dang}_O(A, B)$가 있다. $\theta = |\varphi|$로 두면 $0 \le \theta \le \pi$이고, $\theta$와 $-\theta$ 가운데 하나는 $\varphi$이다. $\theta$와 $\theta'$이 모두 정의의 조건을 만족한다고 하자. 방향각 (1)의 (ii)에 의해 $\operatorname{dang}_O(A, B)$에 속하는 수의 코사인은 모두 같고, 코사인은 부호를 바꾸어도 같으므로 $\cos\theta = \cos\theta'$이다. (1)에 의해 $\theta = \theta'$이다.

**2의 증명.** $\theta = \angle_O(A, B)$라 하면 $\varepsilon\theta \in \operatorname{dang}_O(A, B)$인 $\varepsilon \in \{1, -1\}$이 있다. $\cos(\varepsilon\theta) = \cos\theta$이고 $\sin(\varepsilon\theta) = \varepsilon\sin\theta$이므로 방향각 (1)의 (ii)에 의해
$$
\begin{aligned}
\cos\theta &= \frac{\operatorname{dot}(a, b)}{|a|\,|b|}, \\
\varepsilon\sin\theta &= \frac{\operatorname{crs}(a, b)}{|a|\,|b|}
\end{aligned}
$$
이다. (1)에 의해 $\sin\theta \ge 0$이므로 둘째 식에서 절댓값을 취하면 사인의 식이 된다. 방향각에 속하는 수의 코사인도 첫째 식의 오른쪽과 같다. 마지막 문장은 (1)의 (ii)이다.

**3의 증명.** (i) $\operatorname{dot}(b, a) = \operatorname{dot}(a, b)$이므로 (2)에 의해 두 각의 코사인이 같다. $A'$, $B'$이 두 반직선 위에 있으면 방향각 (4)에 의해 방향각이 같은 집합이므로 각도 같다.

(ii) $\angle_O(A, B) = 0$인 것은 정확히 $0 \in \operatorname{dang}_O(A, B)$일 때이고, 방향각 (5)가 첫 문장이다. $\pi$와 $-\pi$의 차는 $2\pi$이므로 $\angle_O(A, B) = \pi$인 것은 정확히 $\pi \in \operatorname{dang}_O(A, B)$일 때이고, 다시 방향각 (5)를 쓴다. $\sin\theta = 0$이고 $0 \le \theta \le \pi$인 $\theta$는 (1)에 의해 $0$과 $\pi$뿐이므로, (2)에 의해 $0 < \angle_O(A, B) < \pi$인 것은 정확히 $\operatorname{crs}(a, b) \ne 0$일 때이다. 이것은 $B$가 직선 $OA$ 위에 있지 않다는 말이고([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (2)), 세 점이 한 직선 위에 있지 않다는 말과 같다.

**4의 증명.** (2)의 증명의 $\varepsilon$을 쓰면 $\varepsilon\sin\theta$와 $\kappa$는 부호가 같다. $\kappa > 0$이면 $\sin\theta \ge 0$이므로 $\sin\theta > 0$이고 $\varepsilon = 1$이다. 따라서 $\theta \in \operatorname{dang}_O(A, B)$이고 $0 < \theta < \pi$이다. $\kappa < 0$이면 같은 방법으로 $\varepsilon = -1$이고 $0 < \theta < \pi$이다. $\kappa = 0$이면 $\theta$는 $0$이거나 $\pi$이고, 어느 쪽이든 $\theta$와 $-\theta$의 차가 $2\pi\mathbb{Z}$에 속하므로 둘 다 방향각에 속한다. 이로써 (i)과, (ii)의 "$\kappa$의 부호에서 각으로" 가는 쪽이 나온다. 거꾸로 $0 < \theta < \pi$이고 $\theta \in \operatorname{dang}_O(A, B)$이면 방향각 (1)의 (ii)에 의해 $\kappa = |a|\,|b|\sin\theta > 0$이고, $-\theta \in \operatorname{dang}_O(A, B)$이면 $\kappa = |a|\,|b|\sin(-\theta) < 0$이다.

**5의 증명.** $\cos(\pi/2) = 0$이므로 (1)의 (ii)에 의해 $\theta = \angle_O(A, B)$가 $\pi/2$인 것, 작은 것, 큰 것은 차례로 $\cos\theta$가 $0$인 것, 양수인 것, 음수인 것과 같다. (2)에 의해 $\cos\theta$와 $\operatorname{dot}(a, b)$는 부호가 같다.

**6의 증명.** $\kappa = \operatorname{crs}(a, b)$로 두면 (3)의 증명에서 본 것처럼 $\kappa \ne 0$이다. $c = sa + tb$이므로 꼴 (2)에 의해
$$
\begin{aligned}
\operatorname{crs}(a, c) &= t\kappa, \\
\operatorname{crs}(c, b) &= s\kappa
\end{aligned}
$$
이다. $s$와 $t$ 가운데 하나는 $0$이 아니므로 두 값이 함께 $0$은 아니고, 따라서 $c \ne 0$이다. 곧 $C \ne O$이다. $\alpha = \angle_O(A, C)$, $\beta = \angle_O(C, B)$, $\theta = \angle_O(A, B)$라 하자.

$\kappa > 0$이면 두 값이 모두 $0$ 이상이므로 (4)의 (i)에 의해 $\alpha \in \operatorname{dang}_O(A, C)$, $\beta \in \operatorname{dang}_O(C, B)$, $\theta \in \operatorname{dang}_O(A, B)$이다. 방향각 (2)에 의해 $\alpha + \beta \in \operatorname{dang}_O(A, B)$이므로 $\alpha + \beta - \theta \in 2\pi\mathbb{Z}$이다. $\kappa < 0$이면 $-\alpha$, $-\beta$, $-\theta$가 방향각에 속하고 같은 결론을 얻는다. 한편 $0 \le \alpha + \beta \le 2\pi$이고 (3)에 의해 $0 < \theta < \pi$이므로
$$
-\pi < \alpha + \beta - \theta < 2\pi
$$
이다. 이 범위에 있는 $2\pi$의 배수는 $0$뿐이다.

$C$가 선분 $AB$의 점이면 $C = A + t(B - A)$, $0 \le t \le 1$이고 $c = (1 - t)a + tb$이므로 앞의 경우이다. $s > 0$이고 $t > 0$이면 $\operatorname{crs}(a, c)$와 $\operatorname{crs}(c, b)$가 $0$이 아니므로 (4)에 의해 $\alpha$, $\beta$는 $0$과 $\pi$ 사이에 있다.

**7의 증명.** [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (7)에 의해 $A' - O = -\lambda a$인 양의 실수 $\lambda$가 있다. (2)에 의해 $\cos\angle_O(B, A') = -\cos\angle_O(A, B)$이고, 덧셈정리에 의해 $-\cos\theta = \cos(\pi - \theta)$이다. $\angle_O(B, A')$과 $\pi - \angle_O(A, B)$는 모두 $0$부터 $\pi$까지의 수이고 코사인이 같으므로 (1)에 의해 같다. $O$가 $B$와 $B'$ 사이에도 있으면 방향각 (7)에 의해 두 방향각이 같은 집합이므로 두 각이 같다.

**8의 증명.** 두 쪽은 $\operatorname{crs}(a, B - O)$가 양수인 점 $B$ 전체와 음수인 점 $B$ 전체이다([[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (5)). $H$가 앞의 것이라 하자. $O$가 아닌 점 $B$에 대하여, $B \in H$이고 $\angle_O(A, B) = \theta$이면 (4)에 의해 $\theta \in \operatorname{dang}_O(A, B)$이다. 거꾸로 $\theta \in \operatorname{dang}_O(A, B)$이면, $0 < \theta < \pi$이므로 정의에 의해 $\angle_O(A, B) = \theta$이고 (4)의 (ii)에 의해 $B \in H$이다. 따라서 조건을 만족하는 점 $B$ 전체는 $\theta \in \operatorname{dang}_O(A, B)$인 점 전체이고, 방향각 (6)에 의해 이것은 $O$를 시작점으로 하는 한 반직선에서 $O$를 뺀 것이다. $H$가 뒤의 것이면 $\theta$ 대신 $-\theta$로 같은 말을 한다.

**9의 증명.** $\kappa = \operatorname{crs}(a, b) \ne 0$이므로 꼴 (7)에 의해 $c = sa + tb$인 실수 $s$, $t$가 정확히 한 쌍 있고 $s\kappa = \operatorname{crs}(c, b)$, $t\kappa = \operatorname{crs}(a, c)$이다. $C$와 $B$가 직선 $OA$의 같은 쪽에 있으므로 $\operatorname{crs}(a, c)$와 $\kappa$는 부호가 같고 $t > 0$이다. 그 부호를 $\varepsilon \in \{1, -1\}$이라 하고 $\alpha = \angle_O(A, C)$, $\theta = \angle_O(A, B)$라 하면, (4)에 의해 $\varepsilon\alpha \in \operatorname{dang}_O(A, C)$이고 $\varepsilon\theta \in \operatorname{dang}_O(A, B)$이며 $\alpha$와 $\theta$는 $0$과 $\pi$ 사이에 있다. 방향각 (3)과 (2)에 의해 $\varepsilon(\theta - \alpha) \in \operatorname{dang}_O(C, B)$이므로 방향각 (1)의 (ii)에 의해
$$
\operatorname{crs}(c, b) = \varepsilon|c|\,|b|\sin(\theta - \alpha)
$$
이다. $-\pi < \theta - \alpha < \pi$이므로 (1)과 $\sin(-x) = -\sin x$에 의해 $\sin(\theta - \alpha)$는 $\theta - \alpha$와 부호가 같다. 따라서 $s$는 $\theta - \alpha$와 부호가 같고, (i)과 (ii)는 동치이다.

(ii)가 성립하면 $r = \frac{1}{s + t}$로 두었을 때 $O + rc = O + rsa + rtb$는 반직선 $OC$의 점이고, $rs + rt = 1$, $0 < rt < 1$이므로 $A + rt(B - A)$와 같아 $A$와 $B$ 사이에 있다. 거꾸로 $A$와 $B$ 사이의 점 $A + q(B - A)$, $0 < q < 1$이 반직선 $OC$ 위에 있으면, 이 점은 직선 $OA$ 위에 있지 않으므로 $O$가 아니고, $rc = (1 - q)a + qb$인 $r > 0$이 있다. $r$로 나누면 (ii)이다.
:::

## 예시와 반례

:::example[점 0 에서 14 와 5 + 12i 사이의 각]
$O = 0$, $A = 14$, $B = 5 + 12i$이면 $\operatorname{dot}(A, B) = 70$, $\operatorname{crs}(A, B) = 168$이고 $|A||B| = 14 \cdot 13 = 182$입니다. (2)에 의해 $\cos\angle_O(A, B) = \tfrac{70}{182} = \tfrac{5}{13}$이고 $\sin\angle_O(A, B) = \tfrac{168}{182} = \tfrac{12}{13}$입니다. $\operatorname{dot}$이 양수이므로 예각이고, $\operatorname{crs}$가 양수이므로 이 각은 방향각 $\operatorname{dang}_O(A, B)$에 속합니다. $\cos\tfrac{\pi}{3} = \tfrac{1}{2} > \tfrac{5}{13}$이므로 (2)의 마지막 문장에 의해 이 각은 $\tfrac{\pi}{3}$보다 큽니다.
:::

:::example[각의 덧셈을 수로 확인하기]
$O = 0$, $A = 1$, $B = i$, $C = 1 + i$이면 $C = 1 \cdot A + 1 \cdot B$이므로 (6)을 쓸 수 있습니다. $\cos\angle_O(A, C) = \tfrac{1}{\sqrt{2}}$이고 $\cos\angle_O(C, B) = \tfrac{1}{\sqrt{2}}$이므로 두 각은 모두 $\tfrac{\pi}{4}$이고, 합은 $\angle_O(A, B) = \tfrac{\pi}{2}$입니다.
:::

:::counterexample[가운데 점이 두 반직선 사이에 없을 때의 덧셈]
$O = 0$, $A = 1$, $B = i$에서 $C = 1 - i$로 잡으면 $C = 1 \cdot A + (-1) \cdot B$이므로 $t < 0$이고 (6)의 가정이 깨집니다. $\angle_O(A, C) = \tfrac{\pi}{4}$이고 $\operatorname{dot}(1 - i, i) = -1$에서 $\angle_O(C, B) = \tfrac{3\pi}{4}$이므로 합은 $\pi$입니다. $\angle_O(A, B) = \tfrac{\pi}{2}$와 다릅니다.
:::

:::counterexample[사인만 같은 두 각]
$O = 0$, $A = 1$에서 $B = 1 + i$와 $B' = -1 + i$를 봅니다. $\sin\angle_O(A, B)$와 $\sin\angle_O(A, B')$은 모두 $\tfrac{1}{\sqrt{2}}$이지만 코사인은 $\tfrac{1}{\sqrt{2}}$과 $-\tfrac{1}{\sqrt{2}}$이고, 두 각은 $\tfrac{\pi}{4}$와 $\tfrac{3\pi}{4}$입니다. (2)의 마지막 문장에서 코사인을 사인으로 바꿀 수 없습니다.
:::

## 확인 질문

:::check[$\angle_O(A, B) = \frac{2\pi}{3}$이고 $\operatorname{crs}(A - O, B - O) < 0$이면 $\frac{4\pi}{3}$는 $\operatorname{dang}_O(A, B)$에 속하는가?]
속합니다. (4)에 의해 $-\tfrac{2\pi}{3} \in \operatorname{dang}_O(A, B)$이고, 여기에 $2\pi$를 더하면 $\tfrac{4\pi}{3}$입니다. 오른쪽으로 120도 도는 것은 왼쪽으로 240도 도는 것과 같은 곳에서 끝납니다.
:::

:::check[$O$, $A$, $B$가 한 직선 위에 있지 않고 $C$가 $A$와 $B$ 사이에 있으면 $\angle_O(A, C)$와 $\angle_O(A, B)$ 가운데 어느 쪽이 큰가?]
$\angle_O(A, B)$가 큽니다. $C = O + (1 - t)(A - O) + t(B - O)$이고 $0 < t < 1$이므로 (6)에 의해 $\angle_O(A, B) = \angle_O(A, C) + \angle_O(C, B)$이고, 두 계수가 모두 양수이므로 $\angle_O(C, B) > 0$입니다.
:::
