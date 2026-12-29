---
title: 수직과 수선의 발
title_en: Perpendicular Lines and Feet of Perpendiculars
aliases: [수직인 두 직선, 수선, 수선의 발, 점과 직선의 거리, 수직이등분선, perpendicular lines, foot of a perpendicular, distance from a point to a line, perpendicular bisector]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "두 직선의 방향 d, d′ 의 dot(d, d′)이 0 이면 두 직선이 수직이라 한다. 점마다 주어진 직선에 수직인 직선이 정확히 하나 지나고, 그 발은 직선의 점 가운데 가장 가까운 점이다. 점과 직선의 거리를 셈하는 식과, 수직이등분선이 두 점에서 같은 거리에 있는 점 전체라는 사실을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, modulus-of-complex-number, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, angle-in-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, A Right, acute and obtuse angles, p.37, B Perpendicular bisector, 5.2 Theorem, p.37–38, 5.3 Exercise, p.38"
    checked: original
    note: "출처는 두 반직선 사이의 각이 직각인 것으로 수직을 정의한다. 이 항목은 방향의 dot 으로 정의하고 (1)의 (iii)에서 같은 뜻임을 보인다. 5.2 는 (4)의 (i), 5.3 은 (4)의 (ii)이다. 출처는 두 점에서 같은 거리에 있는 점이 수직이등분선 위에 있다는 방향을 세 변이 같은 두 삼각형의 합동으로, 거꾸로를 두 변과 끼인각이 같은 두 삼각형의 합동으로 증명한다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, C Uniqueness of a perpendicular, 5.6 Theorem, p.38–39, F The perpendicular is shortest, 5.13 Lemma, p.41–42, 5.15 Exercise, p.42; 7 Parallel lines, 7.1 Proposition, p.49"
    checked: original
    note: "5.6 은 수선이 정확히 하나라는 (2)이고 발을 footpoint 라 부른다. 5.13 은 발까지의 거리가 가장 짧다는 (3)이다. 출처는 직선에 대한 반사와 삼각부등식으로 증명하고, 이 항목은 길이의 제곱을 셈한다. 5.15 는 X 가 V 와 W 사이에 있으면 X 가 V 와 W 가운데 적어도 하나보다 P 에 가깝다는 연습문제이고, (5)에서 나온다. 7.1 은 한 직선에 수직인 두 직선이 평행하다는 명제로 (6)의 한 방향이다."
  - ref: planetmath-geometry
    loc: "distance from point to a line, 51N20-DistanceFromPointToALine.tex:44–68"
    checked: original
    note: "출처는 직선 ax + by + c = 0 까지의 거리의 식을 라그랑주 승수법으로 얻는다. (3)의 셋째 식에서 n = a + bi, k = −c 로 둔 것과 같은 식이다."
  - ref: planetmath-geometry
    loc: "perpendicular bisector, 51M15-PerpendicularBisector.tex:41–43; corresponding angles in transversal cutting, 51M04-CorrespondingAnglesInTransversalCutting.tex:71–77"
    checked: original
    note: "앞의 항목은 수직이등분선을 중점을 지나는 수직인 직선으로 정의하고 두 점에서 같은 거리에 있다는 성질을 연습문제로 남긴다. 뒤의 항목의 두 따름정리는 (6)의 두 방향이다."
  - ref: mathlib4-euclidean-geometry
    loc: "AffineSubspace.perpBisector, mem_perpBisector_iff_dist_eq, Mathlib/Geometry/Euclidean/PerpBisector.lean:40, 95"
    checked: original
    note: "형식 증명도 수직이등분선을 중점에서 잰 벡터와의 내적이 0 이라는 조건으로 정의하고, 두 점까지의 거리가 같다는 조건과 동치임을 보인다. (4)의 (i)과 같은 길이다."
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, 7.4 Classroom exercise, p.50, E The method of coordinates, 7.26 Exercise, p.56"
    checked: original
    note: "7.4 는 k ⊥ ℓ, ℓ ⊥ m, m ⊥ n 이면 k 와 n 이 평행하지 않다는 연습문제로 (6)에서 나온다. 7.26 은 두 점의 좌표로 수직이등분선의 방정식을 적게 한다. 예시 '두 점 0 과 5 + 12i 의 수직이등분선'의 식이 그 방정식의 한 경우이다."
  - ref: planetmath-geometry
    loc: "center normal and center normal plane as loci, 51M15-CenterNormalAndCenterNormalPlaneAsLoci.tex:53–109; angle between two lines, 51N20-AngleBetweenTwoLines.tex:67–71"
    checked: original
    note: "앞의 항목의 Theorem 1 은 선분의 수직이등분선이 두 끝점에서 같은 거리에 있는 점 전체라는 정리로 (4)의 (i)이다. 두 방향을 모두 합동인 삼각형으로 증명한다. 뒤의 항목은 두 직선의 기울기의 곱이 −1 일 때 두 직선이 수직이라고 적는다. (1)의 (i)은 세로인 직선에도 쓸 수 있는 방향수로 적은 것이다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.inter_eq_singleton_orthogonalProjection, dist_sq_eq_dist_orthogonalProjection_sq_add_dist_orthogonalProjection_sq, Mathlib/Geometry/Euclidean/Projection.lean:115, 302; dist_lt_of_sbtw_of_inner_eq_zero, Mathlib/Geometry/Euclidean/PerpBisector.lean:131"
    checked: original
    note: "앞의 둘은 아핀 부분공간에 내린 발이 하나뿐이라는 것과 (3)의 첫 식이고, 직선이 아닌 부분공간까지 넣은 꼴이다. 끝의 것은 발에서 한쪽으로 나갈 때 멀수록 멀다는 것으로 (5)의 특별한 경우이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 직선 $AB$, 중점, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 방향과 방향수 $\operatorname{dn}$은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 각 $\angle_O(A, B)$와 직각은 [[angle-in-the-plane|평면의 각]], $\operatorname{sa}$와 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 것이다.

**수직.** 직선 $\ell$의 방향이 $d$, 직선 $\ell'$의 방향이 $d'$일 때 $\operatorname{dot}(d, d') = 0$이면 $\ell$과 $\ell'$이 **수직**(perpendicular)이라 한다. 방향은 $0$이 아닌 실수를 곱한 것만큼만 다르므로 이 조건은 방향을 어떻게 잡아도 같다. $\ell$에 수직인 직선을 $\ell$의 **수선**이라고도 한다.

다음이 성립한다. $\ell$은 직선이고 $d$는 $\ell$의 방향이며, $P$, $X$, $Y$는 평면의 점이다.

1. (수직의 판정) $\ell'$이 직선이고 $d'$이 그 방향이라 하자.
   - (i) $\ell$과 $\ell'$이 수직인 것은 정확히 $id$가 $\ell'$의 방향일 때이고, 정확히 $\operatorname{dn}(\ell') = -\operatorname{dn}(\ell)$일 때이다.
   - (ii) 수직인 두 직선은 정확히 한 점에서 만난다.
   - (iii) $\ell$과 $\ell'$이 점 $O$에서 만나고, $A$는 $\ell$의, $B$는 $\ell'$의 $O$가 아닌 점이라 하자. $\ell$과 $\ell'$이 수직인 것은 정확히 $\angle_O(A, B)$가 직각일 때이다.
2. (**수선과 수선의 발**) $P$를 지나고 $\ell$에 수직인 직선은 정확히 하나이다. 이 직선이 $\ell$과 만나는 점 $F$를 $P$에서 $\ell$에 내린 **수선의 발**(foot of the perpendicular)이라 한다. $F$는 $\operatorname{dot}(d, P - F) = 0$을 만족하는 $\ell$의 하나뿐인 점이다. $A$가 $\ell$의 점이면
   $$
   F = A + \frac{\operatorname{dot}(d, P - A)}{|d|^2}\,d
   $$
   이고, $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$ ($n \ne 0$, $k$는 실수)이면
   $$
   F = P - \frac{\operatorname{dot}(n, P) - k}{|n|^2}\,n
   $$
   이다. $F = P$인 것은 정확히 $P$가 $\ell$ 위에 있을 때이다.
3. (**점과 직선의 거리**) $F$가 $P$에서 $\ell$에 내린 수선의 발이고 $X$가 $\ell$의 점이면
   $$
   \begin{aligned}
   |P - X|^2 &= |P - F|^2 \\
   &\quad + |X - F|^2
   \end{aligned}
   $$
   이다. 따라서 $|P - X| \ge |P - F|$이고, 등호는 정확히 $X = F$일 때 성립한다. $|P - F|$를 $P$와 $\ell$의 **거리**(distance)라 한다. $A$가 $\ell$의 점이면 이 거리는 $\dfrac{|\operatorname{crs}(d, P - A)|}{|d|}$이고, $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$이면 $\dfrac{|\operatorname{dot}(n, P) - k|}{|n|}$이며, $\ell$이 서로 다른 두 점 $A$, $B$를 지나면 $\dfrac{2|\operatorname{sa}(A, B, P)|}{|A - B|}$이다.
4. (**수직이등분선**) $A \ne B$이고 $M$이 $A$와 $B$의 중점이라 하자. $M$을 지나고 직선 $AB$에 수직인 직선 $m$을 $A$와 $B$의(또는 선분 $AB$의) **수직이등분선**(perpendicular bisector)이라 한다.
   - (i) $m = \{P : |P - A| = |P - B|\}$이다.
   - (ii) $A$와 $B$는 $m$의 다른 쪽에 있다. $|P - A| < |P - B|$인 점 $P$ 전체는 $m$의 두 쪽 가운데 $A$가 있는 쪽이고, $|P - A| > |P - B|$인 점 $P$ 전체는 $B$가 있는 쪽이다.
5. (발에서 멀수록 멀다) $F$가 $P$에서 $\ell$에 내린 수선의 발이고 $X$, $Y$가 $\ell$의 점이면, $|P - X| < |P - Y|$인 것은 정확히 $|X - F| < |Y - F|$일 때이고, $|P - X| = |P - Y|$인 것은 정확히 $|X - F| = |Y - F|$일 때이다.
6. (한 직선에 수직인 직선들) $m$이 직선이고 $\ell$이 $m$에 수직이라 하자. 직선 $\ell'$이 $m$에 수직인 것은 정확히 $\ell'$과 $\ell$의 방향 전체가 서로 같을 때이다.
:::

:::english
Points of the plane, the line $AB$, midpoints and "between" are as in "Segments and Rays in the Plane", directions and the direction number $\operatorname{dn}$ of a line as in "Three Equations of a Line in the Plane", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", the angle $\angle_O(A, B)$ and right angles as in "Angles in the Plane", and $\operatorname{sa}$ and the two sides of a line as in "Signed Area and the Two Sides of a Line".

**Perpendicular.** Let $\ell$ be a line with direction $d$ and $\ell'$ a line with direction $d'$. If $\operatorname{dot}(d, d') = 0$, the lines $\ell$ and $\ell'$ are said to be **perpendicular**. Directions of a line differ only by nonzero real factors, so the condition does not depend on the choice of directions. A line perpendicular to $\ell$ is also called a **perpendicular** to $\ell$.

The following hold, where $\ell$ is a line, $d$ is a direction of $\ell$, and $P$, $X$, $Y$ are points of the plane.

1. (Criteria) Let $\ell'$ be a line with direction $d'$.
   - (i) $\ell$ and $\ell'$ are perpendicular exactly when $id$ is a direction of $\ell'$, and exactly when $\operatorname{dn}(\ell') = -\operatorname{dn}(\ell)$.
   - (ii) Two perpendicular lines meet in exactly one point.
   - (iii) Suppose $\ell$ and $\ell'$ meet at a point $O$, and let $A$ be a point of $\ell$ and $B$ a point of $\ell'$, both different from $O$. Then $\ell$ and $\ell'$ are perpendicular exactly when $\angle_O(A, B)$ is a right angle.
2. (**Perpendiculars and feet**) There is exactly one line through $P$ perpendicular to $\ell$. The point $F$ where it meets $\ell$ is called the **foot of the perpendicular** from $P$ to $\ell$. It is the only point of $\ell$ with $\operatorname{dot}(d, P - F) = 0$. If $A$ is a point of $\ell$, then
   $$
   F = A + \frac{\operatorname{dot}(d, P - A)}{|d|^2}\,d,
   $$
   and if $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$ ($n \ne 0$, $k$ real), then
   $$
   F = P - \frac{\operatorname{dot}(n, P) - k}{|n|^2}\,n.
   $$
   $F = P$ exactly when $P$ is on $\ell$.
3. (**Distance from a point to a line**) If $F$ is the foot of the perpendicular from $P$ to $\ell$ and $X$ is a point of $\ell$, then
   $$
   \begin{aligned}
   |P - X|^2 &= |P - F|^2 \\
   &\quad + |X - F|^2.
   \end{aligned}
   $$
   Hence $|P - X| \ge |P - F|$, with equality exactly when $X = F$. The number $|P - F|$ is called the **distance** between $P$ and $\ell$. If $A$ is a point of $\ell$, the distance is $\dfrac{|\operatorname{crs}(d, P - A)|}{|d|}$; if $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$, it is $\dfrac{|\operatorname{dot}(n, P) - k|}{|n|}$; and if $\ell$ passes through distinct points $A$, $B$, it is $\dfrac{2|\operatorname{sa}(A, B, P)|}{|A - B|}$.
4. (**Perpendicular bisector**) Let $A \ne B$ and let $M$ be the midpoint of $A$ and $B$. The line $m$ through $M$ perpendicular to the line $AB$ is called the **perpendicular bisector** of $A$ and $B$ (or of the segment $AB$).
   - (i) $m = \{P : |P - A| = |P - B|\}$.
   - (ii) $A$ and $B$ are on different sides of $m$. The set of all points $P$ with $|P - A| < |P - B|$ is the side of $m$ containing $A$, and the set of all points $P$ with $|P - A| > |P - B|$ is the side containing $B$.
5. (Farther from the foot, farther away) If $F$ is the foot of the perpendicular from $P$ to $\ell$ and $X$, $Y$ are points of $\ell$, then $|P - X| < |P - Y|$ exactly when $|X - F| < |Y - F|$, and $|P - X| = |P - Y|$ exactly when $|X - F| = |Y - F|$.
6. (Lines perpendicular to one line) Let $m$ be a line and let $\ell$ be perpendicular to $m$. A line $\ell'$ is perpendicular to $m$ exactly when $\ell'$ and $\ell$ have the same directions.
:::

## 직관

길가에 서서 곧은 강까지 가장 빨리 가려면 강에 직각으로 걸어가면 됩니다. 도착하는 곳이 수선의 발입니다. 다른 곳 $X$를 향해 걸으면 강을 따라 옆으로 간 만큼 더 걷게 되고, 얼마나 더 걷는지는 피타고라스 정리가 알려 줍니다. (3)의 첫 식이 그 말이고, 여기서는 제곱을 펼치는 계산으로 바로 증명됩니다.

수직인지는 $\operatorname{dot}$ 하나로 압니다. $d$에 $i$를 곱하면 90도 돌아가므로, $\ell$에 수직인 직선은 $id$ 방향으로 난 직선입니다. 직선의 식 $ax + by = k$에서 계수로 만든 $n = a + bi$는 직선에 수직인 방향이고, 그래서 발의 식이 "$P$에서 $n$ 방향으로 알맞은 만큼 되돌아온 점"이라는 모양이 됩니다.

수직이등분선은 두 마을에서 똑같이 먼 곳을 이은 길입니다. 길에서 한 발이라도 $A$ 마을 쪽으로 벗어나면 $A$가 더 가깝습니다. 뒤에서 외심을 찾거나 두 점을 맞바꾸는 반사를 만들 때 이 사실을 씁니다.

## 증명

:::idea
수직인 두 벡터의 합의 길이의 제곱은 두 길이의 제곱의 합이다. (3)과 (5)는 이 사실이고, (4)는 $|P - A|^2 - |P - B|^2$이 $P$의 일차식이라는 것이다.
:::

:::hint[(2)]
$\ell$의 점을 $A + td$로 쓰면 $\operatorname{dot}(d, P - A - td) = 0$은 $t$의 일차방정식이다.
:::

:::hint[(4)]
$w = P - M$, $v = \frac{B - A}{2}$로 두면 $P - A = w + v$이고 $P - B = w - v$이다.
:::

:::proof
아래에서 "꼴 (5)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "직선 (4)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "두 쪽 (5)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 번호이다.

**1의 증명.** (i) 꼴 (5)의 (ii)에 의해 $\operatorname{dot}(d, d') = 0$인 것은 정확히 $d' = t \cdot id$인 실수 $t$가 있을 때이고, $d' \ne 0$이므로 $t \ne 0$이다. 직선 (1)에 의해 이것은 $id$가 $\ell'$의 방향이라는 말이다. $id$를 방향으로 갖는 직선의 방향수는 $\frac{id}{\overline{id}} = \frac{id}{-i\,\overline{d}} = -\frac{d}{\overline{d}}$이다. 직선 (5)의 (i)에 의해 방향수가 같은 두 직선은 방향 전체가 같으므로, $\operatorname{dn}(\ell') = -\operatorname{dn}(\ell)$인 것은 정확히 $id$가 $\ell'$의 방향일 때이다.

(ii) $\operatorname{dot}(d, d') = 0$이고 $d$, $d'$이 $0$이 아니면 꼴 (5)의 (iii)에 의해 $\operatorname{crs}(d, d') \ne 0$이다. 직선 (4)의 (i)을 쓴다.

(iii) $A - O$는 $\ell$의, $B - O$는 $\ell'$의 방향이다. [[angle-in-the-plane|평면의 각]]의 (5)에 의해 $\angle_O(A, B)$가 직각인 것은 정확히 $\operatorname{dot}(A - O, B - O) = 0$일 때이다.

**2의 증명.** (1)의 (i)에 의해 $P$를 지나고 $\ell$에 수직인 직선은 $P$를 지나고 $id$를 방향으로 갖는 직선이고, 직선 (1)의 (iii)에 의해 이것은 정확히 하나이다. (1)의 (ii)에 의해 이 직선은 $\ell$과 정확히 한 점 $F$에서 만난다. $\ell$의 점 $Q$에 대하여, 꼴 (5)의 (ii)에 의해 $\operatorname{dot}(d, P - Q) = 0$인 것은 정확히 $P - Q$가 $id$의 실수배일 때이고, 이것은 $Q$가 $P$를 지나는 그 수선 위에 있다는 말이다. 그러므로 그런 점은 $F$뿐이다.

$F = A + td$라 하면 $0 = \operatorname{dot}(d, P - A) - t|d|^2$이므로 $t$는 진술과 같다. $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$이면 직선 (3)에 의해 $d = in$으로 잡을 수 있다. $Q = P - cn$, $c = \frac{\operatorname{dot}(n, P) - k}{|n|^2}$으로 두면 $\operatorname{dot}(n, Q) = \operatorname{dot}(n, P) - c|n|^2 = k$이므로 $Q$는 $\ell$의 점이다. 또 $\operatorname{dot}(in, P - Q) = c\operatorname{dot}(in, n) = c\operatorname{crs}(n, n) = 0$이므로(꼴 (4)의 (iii)) $Q = F$이다. $P$가 $\ell$ 위에 있으면 $\operatorname{dot}(d, P - P) = 0$이므로 $F = P$이고, $F = P$이면 $P$는 $\ell$의 점이다.

**3의 증명.** $X - F$는 $d$의 실수배이므로 $\operatorname{dot}(P - F, X - F) = 0$이다. $P - X = (P - F) - (X - F)$에 꼴 (6)을 쓰면 첫 식이 나온다. $|X - F|^2 \ge 0$이고 등호는 정확히 $X = F$일 때이며, $0$ 이상인 두 실수의 크기 비교는 제곱의 크기 비교와 같다.

$P - A = (P - F) + (F - A)$이고 $F - A$는 $d$의 실수배이므로 $\operatorname{crs}(d, P - A) = \operatorname{crs}(d, P - F)$이다. $\operatorname{dot}(d, P - F) = 0$이므로 꼴 (3)에 의해 $|\operatorname{crs}(d, P - F)| = |d||P - F|$이다. 이로써 첫째 거리의 식이 나온다. 둘째 식은 (2)의 $P - F = \frac{\operatorname{dot}(n, P) - k}{|n|^2}\,n$에서 절댓값을 취한 것이다. 셋째 식은 첫째 식에서 $d = B - A$로 둔 것이다. $\operatorname{crs}(B - A, P - A) = 2\operatorname{sa}(A, B, P)$이기 때문이다.

**4의 증명.** $v = \frac{B - A}{2}$, $w = P - M$으로 두면 $P - A = w + v$, $P - B = w - v$이다. 꼴 (6)의 두 식을 빼면
$$
\begin{aligned}
&|P - A|^2 - |P - B|^2 \\
&\quad = 4\operatorname{dot}(v, w) \\
&\quad = 2\operatorname{dot}(B - A, P - M)
\end{aligned}
$$
이다. $n = B - A$, $k = \operatorname{dot}(n, M)$으로 두면 이 값은 $2(\operatorname{dot}(n, P) - k)$이다. 직선 (3)에 의해 $\{P : \operatorname{dot}(n, P) = k\}$는 $M$을 지나고 $in$을 방향으로 갖는 직선이므로 (1)과 (2)에 의해 $m$이다. 이것이 (i)이다. 두 쪽 (5)의 (ii)에 의해 $m$의 두 쪽은 $\operatorname{dot}(n, P) < k$인 점 전체와 $\operatorname{dot}(n, P) > k$인 점 전체, 곧 $|P - A| < |P - B|$인 점 전체와 $|P - A| > |P - B|$인 점 전체이다. $|A - A| = 0 < |A - B|$이므로 $A$는 앞의 집합에 속하고, 같은 까닭으로 $B$는 뒤의 집합에 속한다.

**5의 증명.** (3)에 의해 $|P - X|^2 - |P - Y|^2 = |X - F|^2 - |Y - F|^2$이다. $0$ 이상인 두 실수의 크기 비교는 제곱의 크기 비교와 같다.

**6의 증명.** $m$의 방향을 $e$라 하면 (1)의 (i)에 의해 $m$에 수직인 직선은 정확히 $ie$를 방향으로 갖는 직선이다. $\ell$이 그런 직선이고, 직선 (1)의 (ii)에 의해 $ie$를 방향으로 갖는 두 직선은 방향 전체가 같다. 거꾸로 $\ell'$과 $\ell$의 방향 전체가 같으면 $ie$는 $\ell'$의 방향이다.
:::

## 예시와 반례

:::example[점 5 + 12i 에서 가로축에 내린 수선]
$A = 0$, $B = 14$, $P = 5 + 12i$라 합시다. $d = 14$로 (2)를 쓰면 $\operatorname{dot}(14, 5 + 12i) = 70$이고 $|d|^2 = 196$이므로 $F = \tfrac{70}{196} \cdot 14 = 5$입니다. 거리는 $|P - F| = 12$이고, (3)의 셋째 식으로는 $\operatorname{sa}(A, B, P) = 84$에서 $\tfrac{2 \cdot 84}{14} = 12$입니다. $X = 0$이면 $|P - X|^2 = 169 = 12^2 + 5^2$으로 (3)의 첫 식도 맞습니다.
:::

:::example[점 0 에서 직선 4x + 3y = 56 에 내린 수선]
이 직선은 $14$와 $5 + 12i$를 지납니다. $n = 4 + 3i$, $k = 56$, $P = 0$으로 (2)의 둘째 식을 쓰면 $F = \tfrac{56}{25}(4 + 3i)$이고, 거리는 $\tfrac{56}{5}$입니다. 세 꼭짓점이 $0$, $14$, $5 + 12i$인 삼각형에서 밑변을 길이 $15$인 변으로 보면 높이가 $\tfrac{56}{5}$라는 말이고, $\tfrac{1}{2} \cdot 15 \cdot \tfrac{56}{5} = 84$로 넓이도 맞습니다.
:::

:::example[두 점 0 과 5 + 12i 의 수직이등분선]
$A = 0$, $B = 5 + 12i$이면 $n = 5 + 12i$이고 $M = \tfrac{5 + 12i}{2}$이므로 $k = \operatorname{dot}(n, M) = \tfrac{169}{2}$입니다. 수직이등분선은 $5x + 12y = \tfrac{169}{2}$입니다. $14$를 넣으면 $70 < \tfrac{169}{2}$이므로 $14$는 $0$이 있는 쪽에 있습니다. 실제로 $|14 - 0| = 14 < 15 = |14 - (5 + 12i)|$입니다.
:::

:::counterexample[선분으로 바꾼 (3)]
점과 직선의 거리는 직선의 모든 점을 놓고 잰 것입니다. $P = -3 + 4i$에서 가로축에 내린 수선의 발은 $-3$이고 거리는 $4$입니다. 그러나 선분 $AB$, $A = 0$, $B = 14$의 점 가운데 $P$에 가장 가까운 것은 $0$이고 거리는 $5$입니다. 발이 선분 밖에 있기 때문입니다. 발에서 멀수록 멀다는 (5)로 $0$이 가장 가깝다는 것을 확인할 수 있습니다.
:::

## 확인 질문

:::check[$P$가 $\ell$ 위에 있을 때 (2)와 (3)은 무엇을 말하는가?]
수선은 여전히 정확히 하나이고, 발은 $P$ 자신이며, 거리는 $0$입니다. $X$가 $\ell$의 점이면 (3)의 식은 $|P - X|^2 = 0 + |X - P|^2$이 되어 아무 정보도 주지 않지만 틀리지도 않습니다.
:::

:::check[네 점 $A$, $B$, $P$, $Q$에서 $A \ne B$, $P \ne Q$이고 $|P - A| = |P - B|$, $|Q - A| = |Q - B|$이면 직선 $PQ$와 직선 $AB$는 수직인가?]
수직입니다. (4)에 의해 $P$와 $Q$는 모두 $A$와 $B$의 수직이등분선 위에 있고, 서로 다른 두 점을 지나는 직선은 하나이므로 직선 $PQ$가 그 수직이등분선입니다.
:::
