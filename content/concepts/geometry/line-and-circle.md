---
title: 직선과 원, 접선
title_en: Lines, Circles and Tangents
aliases: [원의 안쪽, 원의 바깥쪽, 원의 접선, 접점, 할선, 현, 지름, 접선의 길이, tangent line to a circle, chord, secant, interior of a circle]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "직선과 원이 만나는 점의 개수는 중심에서 직선까지의 거리와 반지름의 비교로 정해진다. 원의 점마다 접선이 정확히 하나 있고 반지름에 수직이며, 바깥쪽의 점을 지나는 접선은 정확히 둘이고 두 접점까지의 거리가 같다. 현의 수직이등분선은 중심을 지나고, 직선이 원과 두 점에서 만날 때 원의 안쪽에 있는 점은 두 점 사이의 점들이다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-field, modulus-of-complex-number, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, angle-in-the-plane, perpendicular-lines-and-feet]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, G Circles, p.42, 5.17 Exercise, p.42, 5.20 Lemma, p.42–43, 5.22 Lemma, p.43, 5.25 Exercise, p.43"
    checked: original
    note: "원의 안쪽과 바깥쪽, 현, 지름은 p.42 의 정의이고, 할선과 접선은 p.43 이 만나는 점이 둘인지 하나인지로 정의한다. 5.17 은 (3)의 (ii)의 앞 문장이고, 5.20 은 직선과 원이 많아야 두 점에서 만난다는 보조정리이다. 출처는 세 점 A, B, C 에서 만난다면 두 현 AB, BC 의 수직이등분선이 서로 다르면서 모두 중심을 지나므로, 한 점에서 직선에 그은 수선이 하나라는 정리에 어긋난다는 것으로 증명한다. 5.22 는 접선과 반지름의 수직인 (2)이다. 5.25 는 주어진 점을 지나는 접선의 작도 문제로 (6)과 이어진다. 이 항목은 이 사실들을 만나는 점의 식 (1)에서 얻는다."
  - ref: petrunin-euclidean-plane
    loc: "9 Inscribed angles, C Points on a circle, 9.9 Exercise, p.68, 9.13 Exercise, p.68"
    checked: original
    note: "9.9 는 선분 OP 를 지름으로 하는 원이 처음 원과 만나는 점 X 에서 직선 PX 가 접선이라는 연습문제로, 확인 질문 '$P$가 바깥쪽의 점일 때, $P$와 $M$의 중점을 중심으로 하고 $M$을 지나는 원은 $\\Gamma$와 어디에서 만나는가?'의 내용이다. 9.13 은 두 접선과 할선 하나에서 접점 둘과 현의 중점, 바깥의 점이 한 원 위에 있다는 연습문제이다."
  - ref: planetmath-geometry
    loc: "tangent of circle, 51-00-TangentOfCircle.tex:51–58; equation of tangent of circle, 51M20-EquationOfTangentOfCircle.tex:48–65; construction of tangent, 51M15-ConstructionOfTangent.tex:53–55; construct the center of a given circle, 51M15-ConstructTheCenterOfAGivenCircle.tex:46–108"
    checked: original
    note: "첫 항목은 접선의 세 가지 특징(거리가 반지름, 접점에서 반지름에 수직, 만나는 점이 하나)을 증명 없이 나란히 적는다. (1)과 (2)가 이 셋이 같은 말임을 보인다. 둘째 항목은 중심이 원점일 때의 접선의 식과, 같은 식이 두 접점을 지나는 직선의 식도 된다는 것을 적는다. (2)와 (6)의 (iii)의 식이다. 셋째 항목은 선분 OP 를 지름으로 하는 원으로 접선을 작도한다. 넷째 항목은 유클리드 원론 3권 명제 1 이라고 적고, 현의 수직이등분선이 중심을 지난다는 것을 합동으로 증명하여 원의 중심을 작도한다. (3)의 (i)이 이 사실이다."
  - ref: mathlib4-euclidean-geometry
    loc: "IsTangentAt.dist_eq_of_mem_of_mem, Mathlib/Geometry/Euclidean/Sphere/Tangent.lean:109; dist_orthogonalProjection_eq_radius_iff_isTangent, Mathlib/Geometry/Euclidean/Sphere/Tangent.lean:193"
    checked: original
    note: "앞의 것은 한 점에서 그은 두 접선의 접점까지의 거리가 같다는 정리이고, 뒤의 것은 수선의 발까지의 거리가 반지름이라는 것과 접한다는 것의 동치이다. 형식 증명에서 접한다는 말은 접점에서 반지름에 수직인 것으로 정의한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 선분, 반직선, 중점, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 그 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 수직, 수선의 발, 점과 직선의 거리, 수직이등분선은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 각 $\angle_O(A, B)$는 [[angle-in-the-plane|평면의 각]]의 것이다.

$\Gamma$는 중심이 $M$이고 반지름이 $r$인 원이다. 곧 $r > 0$이고 $\Gamma = \{Z : |Z - M| = r\}$이다.

**안쪽과 바깥쪽.** 점 $P$가 $|P - M| < r$이면 $\Gamma$의 **안쪽**(interior), $|P - M| > r$이면 $\Gamma$의 **바깥쪽**(exterior)에 있다고 한다. 모든 점은 $\Gamma$ 위, 안쪽, 바깥쪽 가운데 정확히 한 곳에 있다.

**접선, 할선, 현.** 직선 $\ell$이 $\Gamma$와 정확히 한 점에서 만나면 $\ell$이 $\Gamma$에 그 점에서 **접한다**(tangent)고 하고, $\ell$을 $\Gamma$의 **접선**, 그 점을 **접점**이라 한다. 정확히 두 점에서 만나면 $\ell$을 $\Gamma$의 **할선**(secant)이라 한다. $\Gamma$의 서로 다른 두 점 $X$, $Y$를 끝점으로 하는 선분 $XY$를 $\Gamma$의 **현**(chord)이라 하고, $M$을 지나는 현을 **지름**(diameter)이라 한다. 지름의 길이 $2r$도 지름이라 부른다.

다음이 성립한다. $\ell$은 직선, $d$는 $\ell$의 방향, $Q$는 $M$에서 $\ell$에 내린 수선의 발, $h = |M - Q|$는 $M$과 $\ell$의 거리이다.

1. (**만나는 점**) $\ell$과 $\Gamma$가 만나는 점은 $h < r$이면 정확히 두 점
   $$
   \begin{gathered}
   Q + \frac{\sqrt{r^2 - h^2}}{|d|}\,d, \\
   Q - \frac{\sqrt{r^2 - h^2}}{|d|}\,d
   \end{gathered}
   $$
   이고, $h = r$이면 $Q$ 하나이며, $h > r$이면 없다. 따라서 직선과 원은 많아야 두 점에서 만난다. $\ell$이 $\Gamma$의 접선인 것은 정확히 $h = r$일 때이고, 이때 접점은 $Q$이며 $\ell$의 다른 점은 모두 $\Gamma$의 바깥쪽에 있다.
2. (**한 점에서의 접선**) $T$가 $\Gamma$의 점이면 $T$를 지나는 $\Gamma$의 접선은 정확히 하나이다. 그것은 $T$를 지나고 직선 $MT$에 수직인 직선이고, 접점은 $T$이며, 식으로 쓰면
   $$
   \{Z : \operatorname{dot}(T - M, Z - M) = r^2\}
   $$
   이다.
3. (**현**) $X$, $Y$가 $\Gamma$의 서로 다른 두 점이고 $\ell$이 직선 $XY$라 하자.
   - (i) $M$은 $X$와 $Y$의 수직이등분선 위에 있고, $Q$는 $X$와 $Y$의 중점이다.
   - (ii) $\ell$의 점 $P$가 $\Gamma$의 안쪽에 있는 것은 정확히 $P$가 $X$와 $Y$ 사이에 있을 때이고, 바깥쪽에 있는 것은 정확히 $P$가 선분 $XY$에 속하지 않을 때이다.
   - (iii) $|X - Y| = 2\sqrt{r^2 - h^2} \le 2r$이고, 등호는 정확히 현 $XY$가 지름일 때 성립한다. 이때 $M$은 $X$와 $Y$의 중점이다.
4. (**안쪽의 점을 지나는 직선**) $P$가 $\Gamma$의 안쪽에 있으면, $P$를 지나는 모든 직선은 $\Gamma$와 정확히 두 점에서 만나고 $P$는 그 두 점 사이에 있다. $P$를 시작점으로 하는 모든 반직선은 $\Gamma$와 정확히 한 점에서 만난다.
5. (안쪽은 볼록하다) $P \ne P'$이고 두 점이 각각 $\Gamma$ 위나 안쪽에 있으면, $P$와 $P'$ 사이에 있는 점은 모두 $\Gamma$의 안쪽에 있다.
6. (**바깥쪽의 점에서 그은 두 접선**) $P$가 $\Gamma$의 바깥쪽에 있다고 하고 $w = P - M$, $t = \sqrt{|w|^2 - r^2}$으로 두자.
   - (i) $P$를 지나는 $\Gamma$의 접선은 정확히 둘이고, 그 접점은
     $$
     \begin{aligned}
     T_1 &= M + \frac{r}{|w|^2}(rw + t\,iw), \\
     T_2 &= M + \frac{r}{|w|^2}(rw - t\,iw)
     \end{aligned}
     $$
     이다.
   - (ii) $|P - T_1| = |P - T_2| = t$이다. $t$를 $P$에서 $\Gamma$에 그은 **접선의 길이**라 한다.
   - (iii) 직선 $T_1T_2$는 $\{Z : \operatorname{dot}(P - M, Z - M) = r^2\}$이고, 직선 $MP$는 $T_1$과 $T_2$의 수직이등분선이며, 두 직선은 점 $M + \dfrac{r^2}{|w|^2}\,w$에서 만난다. 또 $\angle_P(M, T_1) = \angle_P(M, T_2)$이다.
:::

:::english
Points of the plane, segments, rays, midpoints and "between" are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", directions of a line as in "Three Equations of a Line in the Plane", $\operatorname{dot}$ as in "The Dot and Cross Forms of Two Complex Numbers", perpendicularity, feet of perpendiculars, the distance between a point and a line, and perpendicular bisectors as in "Perpendicular Lines and Feet of Perpendiculars", and the angle $\angle_O(A, B)$ as in "Angles in the Plane".

$\Gamma$ is the circle with centre $M$ and radius $r$. That is, $r > 0$ and $\Gamma = \{Z : |Z - M| = r\}$.

**Interior and exterior.** A point $P$ is in the **interior** of $\Gamma$ if $|P - M| < r$, and in the **exterior** of $\Gamma$ if $|P - M| > r$. Every point is on $\Gamma$, in the interior or in the exterior, and only one of these holds.

**Tangents, secants, chords.** If a line $\ell$ meets $\Gamma$ in exactly one point, $\ell$ is said to be **tangent** to $\Gamma$ at that point; $\ell$ is a **tangent** of $\Gamma$ and the point is the **point of tangency**. If it meets $\Gamma$ in exactly two points, $\ell$ is a **secant** of $\Gamma$. A segment $XY$ whose endpoints are distinct points $X$, $Y$ of $\Gamma$ is a **chord** of $\Gamma$, and a chord through $M$ is a **diameter**. The length $2r$ of a diameter is also called the diameter.

The following hold, where $\ell$ is a line, $d$ is a direction of $\ell$, $Q$ is the foot of the perpendicular from $M$ to $\ell$, and $h = |M - Q|$ is the distance between $M$ and $\ell$.

1. (**Common points**) If $h < r$, the common points of $\ell$ and $\Gamma$ are exactly the two points
   $$
   \begin{gathered}
   Q + \frac{\sqrt{r^2 - h^2}}{|d|}\,d, \\
   Q - \frac{\sqrt{r^2 - h^2}}{|d|}\,d;
   \end{gathered}
   $$
   if $h = r$, the only common point is $Q$; if $h > r$, there is none. Hence a line and a circle meet in at most two points. The line $\ell$ is a tangent of $\Gamma$ exactly when $h = r$; then the point of tangency is $Q$ and all other points of $\ell$ are in the exterior of $\Gamma$.
2. (**The tangent at a point**) If $T$ is a point of $\Gamma$, there is exactly one tangent of $\Gamma$ through $T$. It is the line through $T$ perpendicular to the line $MT$, its point of tangency is $T$, and its equation is
   $$
   \{Z : \operatorname{dot}(T - M, Z - M) = r^2\}.
   $$
3. (**Chords**) Let $X$, $Y$ be distinct points of $\Gamma$ and let $\ell$ be the line $XY$.
   - (i) $M$ is on the perpendicular bisector of $X$ and $Y$, and $Q$ is the midpoint of $X$ and $Y$.
   - (ii) A point $P$ of $\ell$ is in the interior of $\Gamma$ exactly when $P$ is between $X$ and $Y$, and in the exterior exactly when $P$ does not belong to the segment $XY$.
   - (iii) $|X - Y| = 2\sqrt{r^2 - h^2} \le 2r$, with equality exactly when the chord $XY$ is a diameter. In that case $M$ is the midpoint of $X$ and $Y$.
4. (**Lines through an interior point**) If $P$ is in the interior of $\Gamma$, every line through $P$ meets $\Gamma$ in exactly two points and $P$ is between them. Every ray starting at $P$ meets $\Gamma$ in exactly one point.
5. (The interior is convex) If $P \ne P'$ and each of the two points is on $\Gamma$ or in its interior, all points between $P$ and $P'$ are in the interior of $\Gamma$.
6. (**The two tangents from an exterior point**) Let $P$ be in the exterior of $\Gamma$ and put $w = P - M$, $t = \sqrt{|w|^2 - r^2}$.
   - (i) There are exactly two tangents of $\Gamma$ through $P$, and their points of tangency are
     $$
     \begin{aligned}
     T_1 &= M + \frac{r}{|w|^2}(rw + t\,iw), \\
     T_2 &= M + \frac{r}{|w|^2}(rw - t\,iw).
     \end{aligned}
     $$
   - (ii) $|P - T_1| = |P - T_2| = t$. The number $t$ is called the **length of the tangent** from $P$ to $\Gamma$.
   - (iii) The line $T_1T_2$ is $\{Z : \operatorname{dot}(P - M, Z - M) = r^2\}$, the line $MP$ is the perpendicular bisector of $T_1$ and $T_2$, and the two lines meet at $M + \dfrac{r^2}{|w|^2}\,w$. Moreover $\angle_P(M, T_1) = \angle_P(M, T_2)$.
:::

## 직관

동그란 연못 옆으로 곧은 길이 지나갑니다. 연못 한가운데에서 길까지의 거리가 연못의 반지름보다 크면 길은 물에 닿지 않고, 작으면 물을 두 번 가로지르고, 꼭 같으면 물가를 한 번 스칩니다. (1)이 이 말이고, 중심에서 내린 수선의 발에서 좌우로 얼마나 가면 물가인지는 피타고라스 정리가 알려 줍니다.

스치는 길, 곧 접선에서는 만나는 점이 바로 수선의 발입니다. 그래서 접선은 접점에서 반지름에 수직입니다. 자전거 바퀴가 땅에 닿은 점에서 바퀴 축까지 이은 바큇살이 땅에 수직인 것과 같습니다.

연못 밖에 서서 연못의 왼쪽 가장자리와 오른쪽 가장자리를 바라보면 두 눈길이 두 접선입니다. 연못 가운데를 향한 눈길을 기준으로 좌우가 똑같으므로 두 접점까지의 거리도, 가운데와 이루는 각도 같습니다. (6)이 이 말입니다.

(4)와 (5)는 "원의 안쪽에서는 어느 쪽으로 걸어도 정확히 한 번 원을 지나 나간다", "안쪽의 두 점을 곧게 이으면 밖으로 나가지 않는다"는 말입니다. 그림에서는 당연해 보이지만 뒤의 증명에서 자리를 따질 때마다 쓰므로 부등식으로 증명해 둡니다.

## 증명

:::idea
$\ell$의 점을 $Q + sd$로 쓰면 $|Q + sd - M|^2 = h^2 + s^2|d|^2$이다. 만나는 점, 안쪽인지 바깥쪽인지가 모두 $s^2|d|^2$과 $r^2 - h^2$의 비교가 된다.
:::

:::hint[(2)]
접선이면 (1)에 의해 접점이 $M$에서 내린 수선의 발이다.
:::

:::hint[(6)]
$T$가 원의 점일 때 $T$에서의 접선이 $P$를 지난다는 말을 (2)의 식으로 쓰면 $T$에 대한 일차식이 된다.
:::

:::proof
아래에서 "꼴 (6)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "직선 (3)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "수직 (3)" 등은 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)). $0$ 이상인 두 실수의 크기 비교는 제곱의 크기 비교와 같다는 것을 그때마다 말하지 않고 쓴다.

**1의 증명.** $Q$는 $\ell$의 점이므로 직선 (1)의 (iii)에 의해 $\ell$의 점은 $Z = Q + sd$ ($s$는 실수)이고, 점마다 $s$는 하나이다. 수직 (3)에 의해
$$
\begin{aligned}
|Z - M|^2 &= |M - Q|^2 + |Z - Q|^2 \\
&= h^2 + s^2|d|^2
\end{aligned}
$$
이다. 따라서 $Z$가 $\Gamma$ 위에 있는 것은 정확히 $s^2|d|^2 = r^2 - h^2$일 때이다. $h < r$이면 오른쪽이 양수이므로 이것은 $s = \pm\sqrt{r^2 - h^2}/|d|$라는 말이고, 두 값은 서로 다르다. $h = r$이면 $s = 0$, 곧 $Z = Q$이고, $h > r$이면 그런 $s$가 없다. 그러므로 만나는 점이 정확히 하나인 것은 정확히 $h = r$일 때이다. 이때 $Z \ne Q$이면 $|Z - M|^2 = r^2 + s^2|d|^2 > r^2$이다.

**2의 증명.** $|T - M| = r > 0$이므로 $T \ne M$이다. $\ell$이 $T$를 지나는 접선이면 (1)에 의해 만나는 점은 $Q$뿐이므로 $T = Q$이고, 직선 $MT$는 $M$에서 $\ell$에 내린 수선이다. 곧 $\ell$은 $T$를 지나고 직선 $MT$에 수직인 직선이며, 이런 직선은 수직 (2)에 의해 하나뿐이다. 거꾸로 $\ell$이 $T$를 지나고 직선 $MT$에 수직이면 $\operatorname{dot}(d, M - T) = 0$이므로 수직 (2)에 의해 $Q = T$이고, $h = |M - T| = r$이므로 $\ell$은 $T$에서 접하는 접선이다.

$n = T - M$으로 두면 직선 (3)에 의해 $\{Z : \operatorname{dot}(n, Z - M) = r^2\}$은 $in$을 방향으로 갖는 직선이다. $\operatorname{dot}(n, T - M) = |n|^2 = r^2$이므로 이 직선은 $T$를 지난다. $n$은 직선 $MT$의 방향이므로 수직 (1)의 (i)에 의해 이 직선은 직선 $MT$에 수직이다. 그러므로 이것이 그 접선이다.

**3의 증명.** (i) $|M - X| = r = |M - Y|$이므로 수직 (4)의 (i)에 의해 $M$은 $X$와 $Y$의 수직이등분선 $m$ 위에 있다. $N$이 $X$와 $Y$의 중점이면 $M$과 $N$은 모두 $m$ 위에 있고 $m$은 $\ell$에 수직이므로 $\operatorname{dot}(d, M - N) = 0$이다. $N$은 $\ell$의 점이므로 수직 (2)에 의해 $N = Q$이다.

(ii) $v = (Y - X)/2$로 두면 $\ell$의 점은 $P = Q + sv$ ($s$는 실수)이고, $X$는 $s = -1$, $Y$는 $s = 1$일 때이다. (1)의 증명의 식에서 $d = v$로 두면 $|P - M|^2 = h^2 + s^2|v|^2$이고, $P = Y$로 두면 $r^2 = h^2 + |v|^2$이다. 따라서 $P$가 안쪽에 있는 것은 정확히 $-1 < s < 1$일 때이고, 바깥쪽에 있는 것은 정확히 $s < -1$이거나 $s > 1$일 때이다. $P = X + \frac{s + 1}{2}(Y - X)$이므로 앞의 조건은 $0 < \frac{s + 1}{2} < 1$, 곧 $P$가 $X$와 $Y$ 사이에 있다는 말이고, 뒤의 조건은 $P$가 선분 $XY$에 속하지 않는다는 말이다.

(iii) $|X - Y| = 2|v|$이고 $|v|^2 = r^2 - h^2 \le r^2$이다. 등호는 정확히 $h = 0$, 곧 $M = Q$일 때이고, 이것은 $M$이 $\ell$ 위에 있다는 말이다. 이때 (i)에 의해 $M$은 $X$와 $Y$의 중점이므로 현 $XY$의 점이고, 현 $XY$는 지름이다. 거꾸로 현 $XY$가 지름이면 $M$은 $\ell$의 점이다.

**4의 증명.** $\ell$이 $P$를 지나면 수직 (3)에 의해 $h \le |P - M| < r$이다. (1)에 의해 $\ell$은 $\Gamma$와 정확히 두 점 $X$, $Y$에서 만나고, (3)의 (ii)에 의해 $P$는 $X$와 $Y$ 사이에 있다. $P = X + u(Y - X)$, $0 < u < 1$로 쓰면 $X - P = -u(Y - X)$이고 $Y - P = (1 - u)(Y - X)$이다. $P$를 시작점으로 하고 $\ell$에 포함되는 반직선은 $\{P + se : s \ge 0\}$ 꼴이고 $e$는 $Y - X$의 $0$이 아닌 실수배이다. 그러므로 $X$와 $Y$ 가운데 정확히 하나가 그 반직선에 속한다.

**5의 증명.** $p = P - M$, $p' = P' - M$이고 $W = (1 - u)P + uP'$, $0 < u < 1$이라 하자. $W - M = (1 - u)p + up'$이므로 꼴 (6)을 두 번 쓰면
$$
\begin{aligned}
&|W - M|^2 \\
&\quad = (1 - u)^2|p|^2 + u^2|p'|^2 \\
&\qquad + 2u(1 - u)\operatorname{dot}(p, p') \\
&\quad = (1 - u)|p|^2 + u|p'|^2 \\
&\qquad - u(1 - u)|p - p'|^2
\end{aligned}
$$
이다. $|p| \le r$, $|p'| \le r$이고 $p \ne p'$이므로 이 값은 $r^2$보다 작다.

**6의 증명.** $|w| > r > 0$이므로 $t > 0$이다. $T$가 $\Gamma$의 점이면 $T$에서의 접선이 $P$를 지나는 것은 (2)에 의해 정확히 $\operatorname{dot}(T - M, w) = r^2$일 때이다. 접선마다 접점은 하나이고 접점마다 접선은 하나이므로, $P$를 지나는 접선은 $\Gamma$와 직선 $k = \{Z : \operatorname{dot}(w, Z - M) = r^2\}$이 만나는 점과 하나씩 짝지어진다.

직선 (3)에 의해 $k$의 방향은 $iw$이다. $Q' = M + \frac{r^2}{|w|^2}w$는 $\operatorname{dot}(w, Q' - M) = r^2$이므로 $k$의 점이고, $\operatorname{dot}(iw, M - Q') = 0$이므로 $M$에서 $k$에 내린 수선의 발이다. $M$과 $k$의 거리는 $r^2/|w| < r$이고
$$
\begin{aligned}
\sqrt{r^2 - \frac{r^4}{|w|^2}} &= \frac{r\sqrt{|w|^2 - r^2}}{|w|} \\
&= \frac{rt}{|w|}
\end{aligned}
$$
이다. $|iw| = |w|$이므로 (1)에 의해 $k$와 $\Gamma$가 만나는 점은 정확히 진술의 두 점 $T_1$, $T_2$이다. 이것이 (i)이고, $k$가 직선 $T_1T_2$라는 것도 나온다.

$T$가 $T_1$이나 $T_2$이면 $P - T = w - (T - M)$이므로 꼴 (6)에 의해
$$
\begin{aligned}
|P - T|^2 &= |w|^2 + r^2 - 2r^2 \\
&= |w|^2 - r^2 = t^2
\end{aligned}
$$
이다. 이것이 (ii)이다. $M$과 $P$는 모두 $T_1$과 $T_2$에서 같은 거리에 있으므로 수직 (4)의 (i)에 의해 $T_1$과 $T_2$의 수직이등분선 위에 있고, $M \ne P$이므로 그 수직이등분선은 직선 $MP$이다. $Q' = M + \frac{r^2}{|w|^2}w$는 두 직선 위에 모두 있다. 끝으로 $M - P = -w$, $T - P = (T - M) - w$이므로
$$
\begin{aligned}
&\operatorname{dot}(M - P, T - P) \\
&\quad = -\operatorname{dot}(w, T - M) + |w|^2 \\
&\quad = |w|^2 - r^2 = t^2
\end{aligned}
$$
이고, [[angle-in-the-plane|평면의 각]]의 (2)에 의해 $\cos\angle_P(M, T) = \frac{t^2}{|w|t} = \frac{t}{|w|}$이다. 이 값은 $T_1$에서와 $T_2$에서 같으므로 두 각은 같다.
:::

## 예시와 반례

:::example[원 |Z| = 5 와 세 직선]
$M = 0$, $r = 5$라 합시다. 직선 $x = 3$은 $Q = 3$, $h = 3$이고 방향이 $i$이므로 $\sqrt{25 - 9} = 4$에서 $3 + 4i$와 $3 - 4i$에서 만납니다. 직선 $x = 5$는 $h = 5$이므로 $5$에서 접합니다. 직선 $x = 6$은 $h = 6$이므로 만나지 않습니다. $3 + 4i$에서의 접선은 (2)에 의해 $\operatorname{dot}(3 + 4i, Z) = 25$, 곧 $3x + 4y = 25$입니다.
:::

:::example[점 13 에서 원 |Z| = 5 에 그은 접선]
$w = 13$, $t = \sqrt{169 - 25} = 12$입니다. (6)에 의해 접점은 $\tfrac{25 \pm 60i}{13}$입니다. 실제로 $\tfrac{25^2 + 60^2}{169} = \tfrac{4225}{169} = 25$이고, $13 - \tfrac{25}{13} = \tfrac{144}{13}$이므로 $|P - T_1|^2 = \tfrac{144^2 + 60^2}{169} = \tfrac{24336}{169} = 144$입니다. 변의 길이가 $5$, $12$, $13$인 직각삼각형이 위아래로 하나씩 생깁니다.
:::

:::counterexample[원과 한 점에서만 만나는 선분 하나]
접선은 직선에 대한 말이고, 선분이나 반직선이 원과 한 점에서만 만난다고 해서 그 점에서 접하는 것은 아닙니다. 원 $|Z| = 5$의 중심 $0$과 점 $10$을 잇는 선분은 원과 $5$에서만 만납니다. 그러나 이 선분을 품는 직선은 $-5$에서도 원과 만나므로 접선이 아닙니다. (4)에 의해 안쪽의 점에서 나가는 반직선은 늘 이렇게 한 번만 만납니다.
:::

## 확인 질문

:::check[원의 안쪽의 점을 지나는 접선이 있는가?]
없습니다. (4)에 의해 안쪽의 점을 지나는 직선은 모두 원과 두 점에서 만납니다. (1)로도 알 수 있습니다. 접선의 점은 접점이거나 바깥쪽의 점입니다. 특히 중심을 지나는 직선은 $h = 0 < r$이므로 접선이 아니고, 두 점 사이의 거리가 $2r$인 지름을 잘라 냅니다.
:::

:::check[$P$가 바깥쪽의 점일 때, $P$와 $M$의 중점을 중심으로 하고 $M$을 지나는 원은 $\Gamma$와 어디에서 만나는가?]
두 접점 $T_1$, $T_2$에서 만납니다. 그 원의 점 $Z$는 $|Z - M - \tfrac{w}{2}|^2 = \tfrac{|w|^2}{4}$, 곧 $|Z - M|^2 = \operatorname{dot}(w, Z - M)$을 만족하는 점입니다. $Z$가 $\Gamma$의 점이기도 하면 왼쪽이 $r^2$이므로 $\operatorname{dot}(w, Z - M) = r^2$이고, 이것은 (6)의 증명에서 접점을 정한 식입니다. 자와 컴퍼스로 접선을 그릴 때 이 원을 씁니다.
:::
