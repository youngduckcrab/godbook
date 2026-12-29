---
title: 두 원의 위치 관계
title_en: The Relative Position of Two Circles
aliases: [두 원의 교점, 접하는 두 원, 외접하는 두 원, 내접하는 두 원, 공통현, tangent circles, intersection of two circles, common chord]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "중심이 다른 두 원이 만나는 점의 개수는 중심 사이의 거리를 반지름의 합과 차에 견주어 정해진다. 서로 다른 두 원은 많아야 두 점에서 만나고, 두 점에서 만나면 두 중심을 지나는 직선이 공통현의 수직이등분선이며, 접하면 접점이 두 중심을 지나는 직선 위에 있고 그 점에서의 접선이 같다. 한 원이 다른 원의 안쪽이나 바깥쪽에 있을 조건도 정한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-field, modulus-of-complex-number, complex-triangle-inequality, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, perpendicular-lines-and-feet, line-and-circle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "3 Half-planes, E Triangle with given sides, 3.18 Theorem, p.29, 3.21 Exercise, p.30; 5 Perpendicular lines, G Circles, 5.18 Exercise, p.42, 5.21 Exercise, p.43, 5.23 Exercise, p.43, 5.24 Exercise, p.43"
    checked: original
    note: "3.21 은 두 원이 만나는 것과 |r₁ − r₂| ≤ d ≤ r₁ + r₂ 의 동치로 (1)에 들어 있다. 3.18 은 세 변의 길이가 주어진 삼각형이 있다는 정리로, 확인 질문 '양수 $a$, $b$, $c$를 세 변의 길이로 갖는 삼각형은 언제 있는가?'와 이어진다. 출처의 삼각형은 한 직선 위의 세 점도 포함한다. 5.18 은 (4), 5.21 은 많아야 두 점이라는 (3), 5.23 은 접한다는 말의 세 가지 조건으로 (1)과 (5)에 나누어 있다. 5.24 는 두 점을 함께 지나는 세 원의 중심이 한 직선 위에 있다는 연습문제로 (4)에서 나온다. 출처는 원이 자기 자신에 모든 점에서 접한다고도 친다. 이 항목에서 접하는 두 원은 정확히 한 점에서 만나는 서로 다른 두 원이다."
  - ref: mathlib4-euclidean-geometry
    loc: "eq_of_mem_sphere_of_mem_sphere_of_finrank_eq_two, Mathlib/Geometry/Euclidean/Sphere/Basic.lean:507"
    checked: original
    note: "차원이 2 일 때 서로 다른 두 원이 서로 다른 두 점을 함께 지나면 다른 공통점이 없다는 정리로, (3)과 같은 내용이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 그 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 수직이등분선은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 원의 안쪽과 바깥쪽, 접선, 현은 [[line-and-circle|직선과 원, 접선]]의 것이다.

$j = 1, 2$에 대하여 $\Gamma_j$는 중심이 $M_j$이고 반지름이 $r_j$인 원이고, $\delta = |M_1 - M_2|$는 두 중심 사이의 거리이다. 두 원이 정확히 한 점에서 만나면 두 원이 그 점에서 **접한다**(tangent)고 하고, 그 점을 **접점**이라 한다.

다음이 성립한다.

1. (**중심이 다른 두 원이 만나는 점**) $M_1 \ne M_2$라 하고
   $$
   \begin{gathered}
   u = \frac{M_2 - M_1}{\delta}, \\
   a = \frac{\delta^2 + r_1^2 - r_2^2}{2\delta}
   \end{gathered}
   $$
   로 두자. $u$는 절댓값이 $1$인 복소수이고 $a$는 실수이다. $\Gamma_1$과 $\Gamma_2$에 함께 속하는 점 전체는 $\Gamma_1$과 직선 $\{Z : \operatorname{dot}(u, Z - M_1) = a\}$가 만나는 점 전체와 같다. 만나는 점의 개수와 점은 다음과 같다.
   - (i) $|r_1 - r_2| < \delta < r_1 + r_2$이면 $|a| < r_1$이고, 만나는 점은 정확히 두 점 $M_1 + au \pm \sqrt{r_1^2 - a^2}\,iu$이다.
   - (ii) $\delta = r_1 + r_2$이거나 $\delta = |r_1 - r_2|$이면 만나는 점은 $M_1 + au$ 하나이다.
   - (iii) $\delta > r_1 + r_2$이거나 $\delta < |r_1 - r_2|$이면 만나는 점이 없다.
2. (중심이 같은 두 원) $M_1 = M_2$이면, $r_1 = r_2$일 때 두 원은 같고 $r_1 \ne r_2$일 때 두 원은 만나지 않는다.
3. (**많아야 두 점**) 서로 다른 두 원은 많아야 두 점에서 만난다. 따라서 서로 다른 세 점을 모두 지나는 원은 많아야 하나이다.
4. (**공통현**) $\Gamma_1 \ne \Gamma_2$이고 두 원이 서로 다른 두 점 $X$, $Y$에서 만나면, $M_1 \ne M_2$이고 직선 $M_1M_2$는 $X$와 $Y$의 수직이등분선이다. 현 $XY$를 두 원의 **공통현**(common chord)이라 한다.
5. (**접하는 두 원**) 두 원이 점 $T$에서 접한다고 하자. 그러면 $M_1 \ne M_2$이고 $T$는 직선 $M_1M_2$ 위에 있으며, $T$에서의 $\Gamma_1$의 접선과 $T$에서의 $\Gamma_2$의 접선은 같다. 또 다음 둘 가운데 정확히 하나가 성립한다.
   - (i) $\delta = r_1 + r_2$이다. 이때 $T$는 $M_1$과 $M_2$ 사이에 있고, 각 원의 $T$가 아닌 점은 모두 다른 원의 바깥쪽에 있다. 두 원이 **바깥에서 접한다**(외접한다, externally tangent)고 한다.
   - (ii) $\delta = |r_1 - r_2|$이다. 이때 $r_1 > r_2$이면 $M_2$는 $M_1$과 $T$ 사이에 있고, $\Gamma_2$의 $T$가 아닌 점은 모두 $\Gamma_1$의 안쪽에 있으며, $\Gamma_1$의 $T$가 아닌 점은 모두 $\Gamma_2$의 바깥쪽에 있다. $r_1 < r_2$이면 두 원의 자리를 바꾼 말이 성립한다. 두 원이 **안에서 접한다**(내접한다, internally tangent)고 한다.

   거꾸로, 서로 다른 두 원이 점 $T$를 함께 지나고 $T$에서의 접선이 같으면 두 원은 $T$에서 접한다.
6. (**한 원에서 본 다른 원의 자리**) $\Gamma_2$의 모든 점 $Z$에 대하여
   $$
   |\delta - r_2| \le |Z - M_1| \le \delta + r_2
   $$
   이고, 두 끝값은 모두 $\Gamma_2$의 어떤 점에서 나온다. 따라서 다음이 성립한다.
   - (i) $\Gamma_2$의 모든 점이 $\Gamma_1$의 안쪽에 있는 것은 정확히 $\delta < r_1 - r_2$일 때이다.
   - (ii) $\Gamma_1$의 모든 점이 $\Gamma_2$의 바깥쪽에 있고 $\Gamma_2$의 모든 점이 $\Gamma_1$의 바깥쪽에 있는 것은 정확히 $\delta > r_1 + r_2$일 때이다.
:::

:::english
Points of the plane and "between" are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", $\operatorname{dot}$ as in "The Dot and Cross Forms of Two Complex Numbers", perpendicular bisectors as in "Perpendicular Lines and Feet of Perpendiculars", and the interior and exterior of a circle, tangents and chords as in "Lines, Circles and Tangents".

For $j = 1, 2$ let $\Gamma_j$ be the circle with centre $M_j$ and radius $r_j$, and let $\delta = |M_1 - M_2|$ be the distance between the centres. If two circles meet in exactly one point, they are said to be **tangent** at that point, and the point is their **point of tangency**.

The following hold.

1. (**Common points of two circles with different centres**) Let $M_1 \ne M_2$ and put
   $$
   \begin{gathered}
   u = \frac{M_2 - M_1}{\delta}, \\
   a = \frac{\delta^2 + r_1^2 - r_2^2}{2\delta}.
   \end{gathered}
   $$
   Here $u$ is a complex number of modulus $1$ and $a$ is real. The set of points belonging to both $\Gamma_1$ and $\Gamma_2$ is the set of common points of $\Gamma_1$ and the line $\{Z : \operatorname{dot}(u, Z - M_1) = a\}$. The number of common points and the points themselves are as follows.
   - (i) If $|r_1 - r_2| < \delta < r_1 + r_2$, then $|a| < r_1$ and the common points are exactly the two points $M_1 + au \pm \sqrt{r_1^2 - a^2}\,iu$.
   - (ii) If $\delta = r_1 + r_2$ or $\delta = |r_1 - r_2|$, the only common point is $M_1 + au$.
   - (iii) If $\delta > r_1 + r_2$ or $\delta < |r_1 - r_2|$, there is no common point.
2. (Two circles with the same centre) If $M_1 = M_2$, the circles are equal when $r_1 = r_2$, and they do not meet when $r_1 \ne r_2$.
3. (**At most two points**) Two different circles meet in at most two points. Hence there is at most one circle through three distinct points.
4. (**The common chord**) If $\Gamma_1 \ne \Gamma_2$ and the circles meet in two distinct points $X$, $Y$, then $M_1 \ne M_2$ and the line $M_1M_2$ is the perpendicular bisector of $X$ and $Y$. The chord $XY$ is called the **common chord** of the two circles.
5. (**Tangent circles**) Suppose the circles are tangent at $T$. Then $M_1 \ne M_2$, the point $T$ is on the line $M_1M_2$, and the tangent of $\Gamma_1$ at $T$ and the tangent of $\Gamma_2$ at $T$ are the same line. Moreover exactly one of the following two holds.
   - (i) $\delta = r_1 + r_2$. Then $T$ is between $M_1$ and $M_2$, and all points of each circle other than $T$ are in the exterior of the other circle. The circles are said to be **externally tangent**.
   - (ii) $\delta = |r_1 - r_2|$. If $r_1 > r_2$, then $M_2$ is between $M_1$ and $T$, all points of $\Gamma_2$ other than $T$ are in the interior of $\Gamma_1$, and all points of $\Gamma_1$ other than $T$ are in the exterior of $\Gamma_2$. If $r_1 < r_2$, the same holds with the two circles interchanged. The circles are said to be **internally tangent**.

   Conversely, if two different circles both pass through a point $T$ and have the same tangent at $T$, they are tangent at $T$.
6. (**The position of one circle as seen from the other**) For every point $Z$ of $\Gamma_2$,
   $$
   |\delta - r_2| \le |Z - M_1| \le \delta + r_2,
   $$
   and both bounds are attained at some points of $\Gamma_2$. Hence the following hold.
   - (i) All points of $\Gamma_2$ are in the interior of $\Gamma_1$ exactly when $\delta < r_1 - r_2$.
   - (ii) All points of $\Gamma_1$ are in the exterior of $\Gamma_2$ and all points of $\Gamma_2$ are in the exterior of $\Gamma_1$ exactly when $\delta > r_1 + r_2$.
:::

## 직관

동전 두 개를 책상 위에서 점점 가까이 가져간다고 생각해 봅시다. 멀리 있을 때는 만나지 않다가, 중심 사이의 거리가 두 반지름의 합이 되는 순간 옆구리가 닿습니다. 종이에 그린 원이라면 더 가까이 겹칠 수 있고, 그때는 두 점에서 만납니다. 작은 원이 큰 원 속으로 완전히 들어가기 직전, 곧 중심 사이의 거리가 반지름의 차가 될 때 안에서 한 번 더 한 점만 닿고, 그보다 가까우면 큰 원 속에 떠 있게 됩니다.

증명은 두 원의 식을 빼는 것입니다. 두 식에 똑같이 들어 있는 $|Z|^2$이 사라지고 직선의 식이 남습니다. 그래서 두 원의 교점을 찾는 문제가 직선과 원의 교점을 찾는 문제로 바뀌고, 남은 일은 그 직선이 한 원의 중심에서 얼마나 떨어졌는지 셈하는 것뿐입니다.

두 중심을 잇는 직선으로 그림을 접으면 두 원은 각각 자기 자신에 포개집니다. 그래서 만나는 점 둘은 접는 선을 사이에 두고 마주 보고, 만나는 점이 하나뿐이면 접는 선 위에 있어야 합니다. (4)와 (5)가 이 말입니다.

## 증명

:::idea
$|Z - M_1|^2 = r_1^2$과 $|Z - M_2|^2 = r_2^2$을 빼면 $Z$의 일차식이 되고, 그 직선과 중심 $M_1$의 거리가 $|a|$이다. $r_1^2 - a^2$을 인수분해하면 $\delta$, $r_1$, $r_2$의 비교가 된다.
:::

:::hint[(1)]
$4\delta^2(r_1^2 - a^2)$은 제곱의 차이다. 인수 네 개로 나누어 본다.
:::

:::hint[(6)]
$|Z - M_1|$에 삼각부등식을 쓴다. 끝값은 직선 $M_1M_2$ 위의 점에서 나온다.
:::

:::proof
아래에서 "원 (1)" 등은 [[line-and-circle|직선과 원, 접선]], "꼴 (6)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "수직 (2)" 등은 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

**1의 증명.** $Z$가 $\Gamma_1$의 점이고 $z = Z - M_1$이라 하자. $Z - M_2 = z - \delta u$이므로 꼴 (6)에 의해
$$
\begin{aligned}
&|Z - M_2|^2 \\
&\quad = r_1^2 + \delta^2 - 2\delta\operatorname{dot}(u, z)
\end{aligned}
$$
이다. 이 값이 $r_2^2$인 것은 정확히 $\operatorname{dot}(u, z) = a$일 때이다. 이것이 첫 주장이다. 직선 $k = \{Z : \operatorname{dot}(u, Z - M_1) = a\}$는 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (3)에 의해 $iu$를 방향으로 갖는다. $M_1 + au$는 $k$의 점이고 $\operatorname{dot}(iu, au) = 0$이므로 $M_1$에서 $k$에 내린 수선의 발이다. 그러므로 $M_1$과 $k$의 거리는 $|a|$이다. 원 (1)에 의해 $\Gamma_1$과 $k$는 $|a| < r_1$이면 두 점 $M_1 + au \pm \sqrt{r_1^2 - a^2}\,iu$에서, $|a| = r_1$이면 $M_1 + au$에서만 만나고, $|a| > r_1$이면 만나지 않는다. 그런데
$$
\begin{aligned}
&4\delta^2(r_1^2 - a^2) \\
&\ = (2\delta r_1)^2 - (\delta^2 + r_1^2 - r_2^2)^2 \\
&\ = \bigl(r_2^2 - (\delta - r_1)^2\bigr) \\
&\qquad \cdot \bigl((\delta + r_1)^2 - r_2^2\bigr) \\
&\ = \bigl((r_1 + r_2)^2 - \delta^2\bigr) \\
&\qquad \cdot \bigl(\delta^2 - (r_1 - r_2)^2\bigr)
\end{aligned}
$$
이다. 마지막 등식은 두 곱이 모두 네 인수 $r_1 + r_2 - \delta$, $\delta + r_2 - r_1$, $\delta + r_1 - r_2$, $\delta + r_1 + r_2$의 곱이기 때문이다. $|r_1 - r_2| < r_1 + r_2$이므로 $r_1 + r_2 < \delta$와 $\delta < |r_1 - r_2|$가 함께 성립하지는 않는다. 따라서 이 값은 (i)에서 양수, (ii)에서 $0$, (iii)에서 음수이다.

**2의 증명.** $Z$가 두 원에 함께 속하면 $r_1 = |Z - M_1| = |Z - M_2| = r_2$이다. $r_1 = r_2$이면 두 원을 정하는 조건이 같다.

**3의 증명.** 중심이 다르면 (1)에 의해, 중심이 같으면 (2)에 의해 서로 다른 두 원은 많아야 두 점에서 만난다. 서로 다른 세 점을 모두 지나는 두 원은 세 점 이상에서 만나므로 같다.

**4의 증명.** 두 원이 만나므로 (2)에 의해 $M_1 \ne M_2$이다. $j = 1, 2$에서 $|M_j - X| = r_j = |M_j - Y|$이므로 $M_1$과 $M_2$는 모두 수직 (4)의 (i)에 의해 $X$와 $Y$의 수직이등분선 위에 있다. 서로 다른 두 점을 지나는 직선은 하나이다.

**5의 증명.** 두 원이 만나므로 $M_1 = M_2$이면 (2)에 의해 두 원이 같고, 이때 두 원이 함께 지나는 점은 하나가 아니다. 그러므로 $M_1 \ne M_2$이고, (1)에 의해 $\delta = r_1 + r_2$이거나 $\delta = |r_1 - r_2|$이며 $T = M_1 + au$이다. $T$는 직선 $M_1M_2$ 위에 있고 $M_1$, $M_2$와 다르므로 직선 $M_1T$와 $M_2T$는 모두 직선 $M_1M_2$이다. 원 (2)에 의해 $T$에서의 두 접선은 모두 $T$를 지나고 이 직선에 수직인 직선이므로 같다. $|r_1 - r_2| < r_1 + r_2$이므로 (i)과 (ii)는 함께 성립하지 않는다.

(i) $\delta = r_1 + r_2$이면 $r_1^2 - r_2^2 = \delta(r_1 - r_2)$이므로 $a = \frac{1}{2}(\delta + r_1 - r_2) = r_1$이다. $0 < r_1 < \delta$이므로 $T = M_1 + r_1u$는 $M_1$과 $M_2 = M_1 + \delta u$ 사이에 있다. $Z$가 $\Gamma_2$의 점이고 $Z \ne T$이면 (6)의 첫 부등식에 의해 $|Z - M_1| \ge |\delta - r_2| = r_1$이고, $Z$는 $\Gamma_1$의 점이 아니므로 $|Z - M_1| > r_1$이다. 두 원의 자리를 바꾸어도 같다.

(ii) $\delta = r_1 - r_2 > 0$이면 $r_1^2 - r_2^2 = \delta(r_1 + r_2)$이므로 $a = \frac{1}{2}(\delta + r_1 + r_2) = r_1$이다. $0 < \delta < r_1$이므로 $M_2$는 $M_1$과 $T = M_1 + r_1u$ 사이에 있다. $Z$가 $\Gamma_2$의 $T$가 아닌 점이면 (6)에 의해 $|Z - M_1| \le \delta + r_2 = r_1$이고 등호는 성립하지 않는다. $Z$가 $\Gamma_1$의 $T$가 아닌 점이면 두 원의 자리를 바꾼 (6)에 의해 $|Z - M_2| \ge |\delta - r_1| = r_2$이고 등호는 성립하지 않는다.

(거꾸로) 서로 다른 두 원이 $T$를 함께 지나고 $T$에서의 접선이 같은 직선 $\ell$이라 하자. (2)에 의해 $M_1 \ne M_2$이다. 원 (2)에 의해 $M_1$과 $M_2$는 $T$를 지나고 $\ell$에 수직인 직선 위에 있으므로 그 직선은 $M_1M_2$이고, $T$는 직선 $M_1M_2$ 위에 있다. 두 원이 $T$가 아닌 점 $X$에서도 만나면 (4)에 의해 직선 $M_1M_2$는 $T$와 $X$의 수직이등분선이고, $T$가 그 위에 있으므로 $0 = |T - T| = |T - X|$가 되어 $T \ne X$에 어긋난다. 그러므로 두 원은 $T$에서만 만난다.

**6의 증명.** (6)의 증명에는 (1)–(5)를 쓰지 않는다. $Z - M_1 = (Z - M_2) + (M_2 - M_1)$이고 오른쪽 두 수의 절댓값은 $r_2$와 $\delta$이므로, [[complex-triangle-inequality|복소수의 삼각부등식]]의 (2)와 (4)에 의해 부등식이 나온다. $\delta > 0$이면 $\Gamma_2$의 점 $M_2 + r_2u$와 $M_2 - r_2u$에서 $|Z - M_1|$은 차례로 $\delta + r_2$, $|\delta - r_2|$이다. $\delta = 0$이면 모든 점에서 $r_2$이다.

(i) $\Gamma_2$의 모든 점에서 $|Z - M_1| < r_1$인 것은 가장 큰 값 $\delta + r_2$가 $r_1$보다 작다는 말이다.

(ii) $\delta > r_1 + r_2$이면 $\Gamma_2$의 점에서 $|Z - M_1| \ge \delta - r_2 > r_1$이고, 두 원의 자리를 바꾸어도 같다. 거꾸로 두 조건이 모두 성립하면 $|\delta - r_2| > r_1$이고 $|\delta - r_1| > r_2$이다. 앞의 것에서 $\delta > r_1 + r_2$이거나 $\delta < r_2 - r_1$이고, 뒤의 것에서 $\delta > r_1 + r_2$이거나 $\delta < r_1 - r_2$이다. $\delta \ge 0$이므로 $\delta < r_2 - r_1$과 $\delta < r_1 - r_2$가 함께 성립할 수는 없다. 그러므로 $\delta > r_1 + r_2$이다.
:::

## 예시와 반례

:::example[세 변의 길이가 13, 14, 15 인 삼각형]
$M_1 = 0$, $r_1 = 13$, $M_2 = 14$, $r_2 = 15$라 합시다. $\delta = 14$는 $|13 - 15| = 2$보다 크고 $28$보다 작으므로 두 점에서 만납니다. $u = 1$이고 $a = \tfrac{196 + 169 - 225}{28} = 5$, $\sqrt{169 - 25} = 12$이므로 만나는 점은 $5 + 12i$와 $5 - 12i$입니다. 앞에서부터 써 온 삼각형 $0$, $14$, $5 + 12i$의 셋째 꼭짓점을 컴퍼스로 찾은 셈입니다.
:::

:::example[원 |Z| = 5 에 점 5 에서 접하는 두 원]
중심이 $8$이고 반지름이 $3$인 원은 $\delta = 8 = 5 + 3$이므로 바깥에서 접하고, 중심이 $2$이고 반지름이 $3$인 원은 $\delta = 2 = 5 - 3$이므로 안에서 접합니다. 두 경우 모두 $a = 5$이고 접점은 $5$이며, 접선은 직선 $x = 5$입니다. 두 작은 원은 서로 $\delta = 6 = 3 + 3$이므로 역시 $5$에서 바깥에서 접합니다.
:::

:::counterexample[중심이 다른 원의 안쪽에 있어도 만나지 않는 두 원]
중심이 다른 원의 안쪽에 있다는 것만으로는 두 원이 만난다고 할 수 없습니다. 중심이 $1$이고 반지름이 $1$인 원의 중심은 원 $|Z| = 5$의 안쪽에 있지만, $\delta = 1 < 5 - 1$이므로 (6)의 (i)에 의해 작은 원 전체가 큰 원의 안쪽에 있습니다.
:::

## 확인 질문

:::check[양수 $a$, $b$, $c$를 세 변의 길이로 갖는 삼각형은 언제 있는가?]
정확히 $|a - b| < c < a + b$일 때입니다. 길이가 $c$인 선분의 양 끝을 중심으로 반지름이 $b$와 $a$인 두 원을 그리면, 셋째 꼭짓점은 두 원이 만나는 점 가운데 그 선분을 품는 직선 위에 있지 않은 것입니다. (1)에 의해 만나는 점이 직선 위에 있지 않은 것은 정확히 (i)의 경우입니다. $c = a + b$이거나 $c = |a - b|$이면 만나는 점이 하나 있지만 세 점이 한 직선 위에 놓입니다.
:::

:::check[두 원이 같은 직선에 접하면 두 원은 접하는가?]
그렇다고 할 수 없습니다. 접선이 같아도 접점이 다를 수 있습니다. 중심이 $i$, $10 + i$이고 반지름이 $1$인 두 원은 모두 가로축에 접하지만 접점은 $0$과 $10$이고, $\delta = 10 > 2$이므로 두 원은 만나지 않습니다. (5)의 마지막 문장은 접점까지 같은 경우의 말입니다.
:::
