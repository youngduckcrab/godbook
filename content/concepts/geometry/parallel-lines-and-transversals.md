---
title: 평행선과 엇각
title_en: Parallel Lines and Alternate Angles
aliases: [평행, 평행한 두 직선, 엇각, 동위각, 동측내각, 평행선 사이의 거리, parallel lines, transversal, alternate angles, corresponding angles, co-interior angles, distance between parallel lines]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "방향이 같은 두 직선을 평행하다고 한다. 같은 직선도 자기 자신과 평행하다. 두 직선이 평행한 것은 같거나 만나지 않는 것과 같고, 점마다 평행선이 정확히 하나 지난다. 두 직선이 한 직선과 만날 때 평행한 것은 다른 쪽의 두 각(엇각)이 같거나 같은 쪽의 두 각의 합이 π 인 것과 동치임을, 어느 쪽인지를 부호로 정해 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, polar-form, periodicity-of-trigonometric-functions, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, directed-angle, angle-in-the-plane, perpendicular-lines-and-feet]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, p.49–50, 7.2 Theorem, 7.3 Corollary, D Parallelograms, p.55"
    checked: original
    note: "출처도 같은 직선을 자기 자신과 평행한 것으로 센다. 출처는 만나지 않거나 같은 두 직선을 평행하다고 정의하고, 이 항목은 방향으로 정의한 뒤 (1)에서 같은 뜻임을 보인다. 7.2 는 (2), 7.3 과 그 뒤의 문장은 (3)이다. p.55 의 본문은 평행한 두 직선에서 한 직선의 모든 점이 다른 직선에서 같은 거리에 있다고 적고 그 거리에 이름을 붙인다. (4)이다."
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, B The transversal property, 7.9 Transversal property, p.52–53, 7.10 Exercise, p.53(힌트 p.181)"
    checked: original
    note: "7.9 는 부호 있는 각의 합의 두 배가 0 이라는 조건 하나로 엇각의 경우와 같은 쪽의 경우를 함께 적고, 뒤 문장에서 두 경우를 A 와 D 가 있는 쪽으로 가른다. (5)의 (i)과 (ii)이다. 출처는 점에 대한 대칭으로 증명한다. 7.10 은 두 변이 각각 평행한 두 각에 관한 (6)이다."
  - ref: planetmath-geometry
    loc: "corresponding angles in transversal cutting, 51M04-CorrespondingAnglesInTransversalCutting.tex:55–81; parallellism in Euclidean plane, 51-01-ParallellismInEuclideanPlane.tex:55–60"
    checked: original
    note: "앞의 항목은 동위각이 같은 것과 평행한 것의 두 방향을 증명 없이 적고, 동위각을 맞꼭지각인 엇각으로 바꾸어도 된다고 적는다. (5)이다. 끝의 따름정리는 두 변이 각각 평행한 두 각이 같다고 하는데, 어느 쪽 변끼리 짝짓는지를 왼쪽과 오른쪽이라는 말로 정한다. (6)은 이것을 실수배의 부호로 적는다. 뒤의 항목은 평행이 동치관계라고 적는다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.two_zsmul_oangle_iff_parallel, Mathlib/Geometry/Euclidean/Angle/Oriented/Affine.lean:309"
    checked: original
    note: "형식 증명은 방향각의 두 배로 평행을 판정한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 직선 $AB$, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 방향과 방향수 $\operatorname{dn}$은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선의 같은 쪽과 다른 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 각 $\angle_O(A, B)$는 [[angle-in-the-plane|평면의 각]], 점과 직선의 거리는 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 것이다.

**평행.** 직선 $\ell$의 방향이 $d$, 직선 $\ell'$의 방향이 $d'$일 때 $\operatorname{crs}(d, d') = 0$이면 $\ell$과 $\ell'$이 **평행**(parallel)하다고 한다. 이것은 두 직선의 방향 전체가 서로 같다는 말이고, $\operatorname{dn}(\ell) = \operatorname{dn}(\ell')$이라는 말과도 같다. 같은 직선도 자기 자신과 평행하다.

다음이 성립한다. $\ell$, $\ell'$, $\ell''$은 직선이고 나머지 대문자는 평면의 점이다.

1. (만나지 않는 직선) $\ell$과 $\ell'$이 평행한 것은 정확히 $\ell = \ell'$이거나 $\ell$과 $\ell'$이 만나지 않을 때이다. 평행하지 않은 두 직선은 정확히 한 점에서 만난다.
2. (**평행선은 하나**) 점 $P$를 지나고 $\ell$과 평행한 직선은 정확히 하나이다.
3. (동치관계) $\ell$은 $\ell$과 평행하다. $\ell$이 $\ell'$과 평행하면 $\ell'$은 $\ell$과 평행하다. $\ell$이 $\ell'$과 평행하고 $\ell'$이 $\ell''$과 평행하면 $\ell$은 $\ell''$과 평행하다. $\ell$과 $\ell'$이 평행하면, $\ell$과 정확히 한 점에서 만나는 직선은 $\ell'$과도 정확히 한 점에서 만난다.
4. (평행선 사이의 거리) $\ell$과 $\ell'$이 평행하면 $\ell'$의 모든 점은 $\ell$에서 같은 거리에 있고, $\ell \ne \ell'$이면 $\ell'$의 모든 점은 $\ell$의 같은 쪽에 있다. $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$, $\ell' = \{Z : \operatorname{dot}(n, Z) = k'\}$ ($n \ne 0$, $k$, $k'$은 실수)이면 그 거리는 $|k - k'|/|n|$이다.
5. (**엇각과 동위각**) $B \ne C$이고 $A$와 $D$가 직선 $BC$ 위에 있지 않다고 하자.
   - (i) $A$와 $D$가 직선 $BC$의 다른 쪽에 있으면, 직선 $AB$와 직선 $CD$가 평행한 것은 정확히 $\angle_B(A, C) = \angle_C(D, B)$일 때이다. 이 두 각을 **엇각**(alternate angles)이라 한다.
   - (ii) $A$와 $D$가 직선 $BC$의 같은 쪽에 있으면, 직선 $AB$와 직선 $CD$가 평행한 것은 정확히 $\angle_B(A, C) + \angle_C(D, B) = \pi$일 때이다.
   - (iii) $A$와 $D$가 직선 $BC$의 같은 쪽에 있고 $C$가 $B$와 $E$ 사이에 있으면, 직선 $AB$와 직선 $CD$가 평행한 것은 정확히 $\angle_B(A, C) = \angle_C(D, E)$일 때이다. 이 두 각을 **동위각**(corresponding angles)이라 한다.
   - (iv) 두 직선 $AB$, $CD$가 평행하면 $D - C = t(A - B)$인 $0$이 아닌 실수 $t$가 있고, $t > 0$인 것은 정확히 $A$와 $D$가 직선 $BC$의 같은 쪽에 있을 때이다.
6. (두 변이 각각 평행한 두 각) $A$, $B$는 $O$와 다르고 $A'$, $B'$은 $O'$과 다르며, $s$, $t$가 $0$이 아닌 실수이고 $A' - O' = s(A - O)$, $B' - O' = t(B - O)$라 하자. $st > 0$이면 $\angle_{O'}(A', B') = \angle_O(A, B)$이고, $st < 0$이면 $\angle_{O'}(A', B') + \angle_O(A, B) = \pi$이다. 특히 직선 $OA$와 $O'A'$이 평행하고 직선 $OB$와 $O'B'$이 평행하면 두 각은 같거나 합이 $\pi$이다.
:::

:::english
Points of the plane, the line $AB$ and "between" are as in "Segments and Rays in the Plane", directions and the direction number $\operatorname{dn}$ of a line as in "Three Equations of a Line in the Plane", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", the same side and different sides of a line as in "Signed Area and the Two Sides of a Line", the angle $\angle_O(A, B)$ as in "Angles in the Plane", and the distance from a point to a line as in "Perpendicular Lines and Feet of Perpendiculars".

**Parallel.** Let $\ell$ be a line with direction $d$ and $\ell'$ a line with direction $d'$. If $\operatorname{crs}(d, d') = 0$, the lines $\ell$ and $\ell'$ are said to be **parallel**. This means that the two lines have the same directions, and also that $\operatorname{dn}(\ell) = \operatorname{dn}(\ell')$. A line is parallel to itself.

The following hold, where $\ell$, $\ell'$, $\ell''$ are lines and the other capital letters are points of the plane.

1. (Lines that do not meet) $\ell$ and $\ell'$ are parallel exactly when $\ell = \ell'$ or $\ell$ and $\ell'$ do not meet. Two lines that are not parallel meet in exactly one point.
2. (**One parallel**) There is exactly one line through a point $P$ parallel to $\ell$.
3. (Equivalence relation) $\ell$ is parallel to $\ell$. If $\ell$ is parallel to $\ell'$, then $\ell'$ is parallel to $\ell$. If $\ell$ is parallel to $\ell'$ and $\ell'$ is parallel to $\ell''$, then $\ell$ is parallel to $\ell''$. If $\ell$ and $\ell'$ are parallel, a line that meets $\ell$ in exactly one point also meets $\ell'$ in exactly one point.
4. (Distance between parallel lines) If $\ell$ and $\ell'$ are parallel, all points of $\ell'$ are at the same distance from $\ell$, and if $\ell \ne \ell'$, all points of $\ell'$ are on the same side of $\ell$. If $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$ and $\ell' = \{Z : \operatorname{dot}(n, Z) = k'\}$ ($n \ne 0$, $k$, $k'$ real), that distance is $|k - k'|/|n|$.
5. (**Alternate and corresponding angles**) Let $B \ne C$ and suppose $A$ and $D$ are not on the line $BC$.
   - (i) If $A$ and $D$ are on different sides of the line $BC$, the lines $AB$ and $CD$ are parallel exactly when $\angle_B(A, C) = \angle_C(D, B)$. These two angles are called **alternate angles**.
   - (ii) If $A$ and $D$ are on the same side of the line $BC$, the lines $AB$ and $CD$ are parallel exactly when $\angle_B(A, C) + \angle_C(D, B) = \pi$.
   - (iii) If $A$ and $D$ are on the same side of the line $BC$ and $C$ is between $B$ and $E$, the lines $AB$ and $CD$ are parallel exactly when $\angle_B(A, C) = \angle_C(D, E)$. These two angles are called **corresponding angles**.
   - (iv) If the lines $AB$ and $CD$ are parallel, there is a nonzero real number $t$ with $D - C = t(A - B)$, and $t > 0$ exactly when $A$ and $D$ are on the same side of the line $BC$.
6. (Angles with parallel sides) Let $A$, $B$ be different from $O$ and $A'$, $B'$ different from $O'$, and suppose $A' - O' = s(A - O)$ and $B' - O' = t(B - O)$ with nonzero real numbers $s$, $t$. If $st > 0$, then $\angle_{O'}(A', B') = \angle_O(A, B)$, and if $st < 0$, then $\angle_{O'}(A', B') + \angle_O(A, B) = \pi$. In particular, if the lines $OA$ and $O'A'$ are parallel and the lines $OB$ and $O'B'$ are parallel, the two angles are equal or their sum is $\pi$.
:::

## 직관

평행한 두 직선은 같은 쪽을 바라보는 기찻길의 두 줄입니다. 방향이 같으니 아무리 가도 간격이 그대로이고, 그래서 만나지 않습니다. 방향이 조금이라도 다르면 한쪽으로 갈수록 간격이 고르게 줄다가 $0$이 됩니다. (1)이 이 말이고, 일차식의 계산으로 증명됩니다.

기찻길을 비스듬히 가로지르는 도로를 떠올려 봅시다. 도로와 첫째 줄이 이루는 각은 둘째 줄과 이루는 각과 같습니다. 두 줄의 방향이 같고 도로의 방향도 하나이니, 각을 정하는 두 방향이 모두 같기 때문입니다. 이것이 동위각입니다. 맞꼭지각으로 옮기면 엇각이 되고, 이웃한 각으로 옮기면 합이 $\pi$인 두 각이 됩니다.

학교에서는 어느 두 각이 엇각인지 그림을 보고 Z 모양을 찾습니다. 여기서는 $A$와 $D$가 직선 $BC$의 어느 쪽에 있는지로 정합니다. 다른 쪽이면 Z 모양이고 같은 쪽이면 ㄷ 모양입니다. 쪽을 확인하지 않고 "두 각이 같으니 평행하다"고 하면 틀릴 수 있습니다.

## 증명

:::idea
$D - C$를 $A - B$로 나눈 몫이 실수인지가 두 직선이 평행한지를 정한다. 그 몫의 편각은 두 각의 방향각으로 적히고, 방향각의 부호는 점이 어느 쪽에 있는지로 정해진다.
:::

:::hint[(5)]
$\frac{D - C}{A - B}$를 $\frac{C - B}{A - B}$와 $\frac{D - C}{B - C}$의 곱으로 써 본다. 부호가 하나 남고, 편각에서 $\operatorname{dang}_B(A, C)$와 $\operatorname{dang}_C(B, D)$가 나타난다.
:::

:::hint[(6)]
두 각의 코사인을 견준다.
:::

:::proof
아래에서 "꼴 (5)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "직선 (4)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "각 (4)" 등은 [[angle-in-the-plane|평면의 각]], "방향각 (2)" 등은 [[directed-angle|방향각]]의 번호이다. 정의에 적은 세 말이 같다는 것은 직선 (4)의 (ii)와 직선 (5)의 (i)이다.

**1의 증명.** $\operatorname{crs}(d, d') = 0$이면 직선 (4)의 (ii)에 의해 두 직선은 같거나 만나지 않는다. $\operatorname{crs}(d, d') \ne 0$이면 직선 (4)의 (i)에 의해 두 직선은 정확히 한 점에서 만난다. 이때 두 직선은 같지 않다. 같으면 방향 전체가 같아 $\operatorname{crs}(d, d') = 0$이기 때문이다.

**2의 증명.** $\ell$과 평행한 직선은 $d$를 방향으로 갖는 직선이고, 직선 (1)의 (iii)에 의해 $P$를 지나는 그런 직선은 정확히 하나이다.

**3의 증명.** 앞의 세 문장은 "방향 전체가 서로 같다"는 관계의 성질이다. $\ell$과 $\ell'$이 평행하고 직선 $m$이 $\ell$과 정확히 한 점에서 만난다고 하자. $m = \ell$이면 만나는 점이 여럿이므로 $m \ne \ell$이고, (1)에 의해 $m$은 $\ell$과 평행하지 않다. 앞의 문장에 의해 $m$은 $\ell'$과도 평행하지 않으므로 (1)에 의해 $\ell'$과 정확히 한 점에서 만난다.

**4의 증명.** $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$로 쓰면 직선 (3)에 의해 $in$은 $\ell$의 방향이다. $\ell'$이 $\ell$과 평행하면 $\ell'$의 점은 $\ell'$의 한 점 $A'$에서 $in$의 실수배만큼 간 점이고 $\operatorname{dot}(n, in) = \operatorname{crs}(n, n) = 0$이므로(꼴 (2)의 (ii)와 (4)의 (iii)), $k' = \operatorname{dot}(n, A')$이라 하면 $\ell'$의 모든 점 $Z$에서 $\operatorname{dot}(n, Z) = k'$이다. [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (3)에 의해 그 점과 $\ell$의 거리는 $|k' - k|/|n|$이다. $\ell \ne \ell'$이면 $k \ne k'$이고, $k' - k$의 부호는 하나이므로 $\ell'$의 점은 모두 $\ell$의 같은 쪽에 있다([[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (5)).

**5의 증명.** $u = A - B$, $v = D - C$, $w = C - B$로 두고 $\alpha = \angle_B(A, C)$, $\delta = \angle_C(D, B)$라 하자. $A$와 $D$가 직선 $BC$ 위에 있지 않으므로 각 (3)에 의해 $0 < \alpha < \pi$, $0 < \delta < \pi$이다. 직선 $BC$는 $B$를 지나고 $w$를 방향으로 갖는다. $D - B = w + v$이므로 $A$가 있는 쪽은 $\operatorname{crs}(w, u)$의 부호로, $D$가 있는 쪽은 $\operatorname{crs}(w, w + v) = \operatorname{crs}(w, v)$의 부호로 정해진다.

$\operatorname{crs}(u, w) = -\operatorname{crs}(w, u)$이고 $\operatorname{crs}(v, B - C) = \operatorname{crs}(v, -w) = \operatorname{crs}(w, v)$이다. 각 (4)에 의해, $\varepsilon$이 $\operatorname{crs}(u, w)$의 부호이고 $\eta$가 $\operatorname{crs}(w, v)$의 부호이면($\varepsilon, \eta \in \{1, -1\}$) $\varepsilon\alpha \in \operatorname{dang}_B(A, C)$이고 $\eta\delta \in \operatorname{dang}_C(D, B)$이다. $A$와 $D$가 다른 쪽에 있으면 $\varepsilon = \eta$이고, 같은 쪽에 있으면 $\varepsilon = -\eta$이다.

한편 방향각 (3)에 의해 $-\eta\delta \in \operatorname{dang}_C(B, D) = \arg\frac{v}{-w}$이고 $\varepsilon\alpha \in \arg\frac{w}{u}$이다. $\pi \in \arg(-1)$이고
$$
\frac{v}{u} = (-1) \cdot \frac{v}{-w} \cdot \frac{w}{u}
$$
이므로 [[polar-form|극형식과 편각]]의 (5)에 의해 $\pi + \varepsilon\alpha - \eta\delta \in \arg\frac{v}{u}$이다. 두 직선 $AB$, $CD$가 평행한 것은 꼴 (5)의 (i)에 의해 정확히 $v/u$가 실수일 때이고, 극형식과 편각의 (2)와 (6)에 의해 이것은 $v/u$의 편각이 $\pi\mathbb{Z}$에 속한다는 말이다. 따라서 두 직선이 평행한 것은 정확히
$$
\varepsilon\alpha - \eta\delta \in \pi\mathbb{Z}
$$
일 때이다.

(i) $\varepsilon = \eta$이면 조건은 $\alpha - \delta \in \pi\mathbb{Z}$이고, $-\pi < \alpha - \delta < \pi$이므로 $\alpha = \delta$와 같다. (ii) $\varepsilon = -\eta$이면 조건은 $\alpha + \delta \in \pi\mathbb{Z}$이고, $0 < \alpha + \delta < 2\pi$이므로 $\alpha + \delta = \pi$와 같다. (iii) 각 (7)에 의해 $\angle_C(D, E) = \pi - \delta$이므로 (ii)와 같은 말이다. (iv) 평행하면 $v = tu$인 실수 $t$가 있고 $v \ne 0$이므로 $t \ne 0$이다. $\operatorname{crs}(w, v) = t\operatorname{crs}(w, u)$이므로 $t > 0$인 것은 두 부호가 같다는 것, 곧 $A$와 $D$가 같은 쪽에 있다는 것과 같다.

**6의 증명.** 각 (2)에 의해 $\cos\angle_{O'}(A', B')$은 $\frac{st}{|st|}\cos\angle_O(A, B)$이다. $st > 0$이면 두 코사인이 같으므로 두 각이 같다. $st < 0$이면 $\theta = \angle_O(A, B)$에 대하여 $-\cos\theta = \cos(\pi - \theta)$이고 $0 \le \pi - \theta \le \pi$이므로 각 (1)에 의해 $\angle_{O'}(A', B') = \pi - \theta$이다. 직선 $OA$와 $O'A'$이 평행하면 꼴 (5)의 (i)에 의해 $A' - O' = s(A - O)$인 $0$이 아닌 실수 $s$가 있고, $B'$에서도 같다.
:::

## 예시와 반례

:::example[점 5 + 12i 를 지나고 가로축에 평행한 직선]
$A = 0$, $B = 14$, $C = 5 + 12i$라 합시다. $C$를 지나고 직선 $AB$에 평행한 직선은 허수부가 $12$인 점 전체입니다. 이 직선 위의 점 $D = 19 + 12i$를 잡으면 $D - C = 14 = B - A$입니다. 직선 $AC$에 대하여 $\operatorname{crs}(C - A, B - A) = \operatorname{crs}(5 + 12i, 14) = -168$이고 $\operatorname{crs}(C - A, D - A) = \operatorname{crs}(5 + 12i, 19 + 12i) = 60 - 228 = -168$이므로 $B$와 $D$는 같은 쪽에 있습니다. (5)의 (ii)에 의해 $\angle_A(B, C) + \angle_C(D, A) = \pi$입니다. 실제로 $\cos\angle_A(B, C) = \tfrac{5}{13}$이고 $\cos\angle_C(D, A) = \tfrac{\operatorname{dot}(14, -5 - 12i)}{14 \cdot 13} = -\tfrac{5}{13}$입니다.
:::

:::example[평행한 두 직선 사이의 거리]
$4x + 3y = 56$은 $14$와 $5 + 12i$를 지나는 직선이고, $4x + 3y = 0$은 $0$을 지나는 직선입니다. 둘은 $n = 4 + 3i$가 같으므로 평행하고, (4)에 의해 둘 사이의 거리는 $\tfrac{56}{5}$입니다. [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (3)으로 $0$과 첫째 직선의 거리를 셈해도 $\tfrac{|0 - 56|}{5}$로 같은 수입니다.
:::

:::counterexample[쪽을 확인하지 않은 엇각]
$B = 0$, $C = 2$로 두고 $A$와 $D$를 모두 점 $1 + i$로 잡아 봅시다. 두 점은 직선 $BC$의 같은 쪽에 있습니다. $\angle_B(A, C) = \tfrac{\pi}{4}$이고 $\angle_C(D, B) = \tfrac{\pi}{4}$로 두 각이 같지만, 직선 $AB$와 $CD$는 $1 + i$에서 만나므로 평행하지 않습니다. (5)의 (i)은 $A$와 $D$가 다른 쪽에 있을 때의 말입니다.
:::

:::counterexample[두 변이 각각 평행하지만 크기가 다른 각]
$O = O' = 0$, $A = A' = 1$, $B = 1 + i$, $B' = -1 - i$이면 $s = 1$, $t = -1$입니다. 직선 $OB$와 $O'B'$은 같은 직선이므로 평행하지만 $\angle_O(A, B) = \tfrac{\pi}{4}$이고 $\angle_{O'}(A', B') = \tfrac{3\pi}{4}$입니다. (6)의 둘째 경우입니다.
:::

## 확인 질문

:::check[(5)의 (ii)에서 $\angle_B(A, C) + \angle_C(D, B)$가 $\pi$보다 작으면 직선 $AB$와 $CD$는 만나는가?]
만납니다. 합이 $\pi$가 아니면 (5)의 (ii)에 의해 평행하지 않고, (1)에 의해 정확히 한 점에서 만납니다. 유클리드가 다섯째 공준으로 받아들인 말이 이 꼴인데, 거기에는 두 각이 있는 쪽에서 만난다는 말까지 들어 있습니다.
:::

:::check[$A$와 $D$가 직선 $BC$의 다른 쪽에 있고 직선 $AB$와 $CD$가 평행하며 $|A - B| = |C - D|$이면 $A + D = B + C$인가?]
그렇습니다. (5)의 (iv)에 의해 $D - C = t(A - B)$이고 $t < 0$입니다. 절댓값이 같으므로 $t = -1$이고 $D - C = B - A$, 곧 $A + D = B + C$입니다. 두 선분 $AD$와 $BC$의 중점이 같다는 말입니다.
:::
