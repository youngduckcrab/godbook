---
title: 점의 원에 대한 방멱
title_en: The Power of a Point
aliases: [방멱, 방멱 정리, 방멱의 정리, 두 현 정리, 할선과 접선, power of a point, intersecting chords theorem, tangent-secant theorem]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "점과 원의 중심 사이의 거리의 제곱에서 반지름의 제곱을 뺀 수를 그 점의 원에 대한 방멱이라 한다. 점을 지나는 직선이 원과 두 점에서 만나면, 직선을 어떻게 잡아도 점에서 두 교점까지의 부호 있는 곱이 방멱과 같고, 접선이면 접점까지의 거리의 제곱이 방멱이다. 거꾸로 이 곱이 같으면 네 점이 한 원 위에 있음을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, modulus-of-complex-number, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, perpendicular-lines-and-feet, line-and-circle, concyclic-points]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "power of point, 51M99-PowerOfPoint.tex:48–88"
    checked: original
    note: "출처는 할선 위의 두 선분의 길이의 곱이 할선의 방향과 상관없다는 정리로 시작해 원주각과 닮은 삼각형으로 증명하고, 그 곱을 방멱이라 부른다. 이어서 점이 안쪽에 있을 때 음수로 바꾸면 안과 밖에서 같은 식이 된다고 적는다. 이 항목은 그 식을 정의로 삼는다."
  - ref: petrunin-euclidean-plane
    loc: "9 Inscribed angles, B Inscribed angles, 9.3 Exercise, p.67"
    checked: original
    note: "(b)는 두 할선이 만드는 두 삼각형이 닮았다는 것이고, (c)는 할선 위의 두 거리의 곱이 |OP² − r²| 이라는 연습문제이다. 출처는 OP² − r² 을 power 라 부른다고 적는다."
  - ref: planetmath-geometry
    loc: "orthogonal circles, 51N20-OrthogonalCircles.tex:68"
    checked: original
    note: "바깥쪽의 점에서 그은 접선의 길이의 제곱이 방멱과 같다고 적는다. (3)의 뒤 문장이다."
  - ref: mathlib4-euclidean-geometry
    loc: "mul_dist_eq_mul_dist_of_cospherical, Mathlib/Geometry/Euclidean/Sphere/Power.lean:106; cospherical_of_mul_dist_eq_mul_dist_of_angle_eq_pi, Mathlib/Geometry/Euclidean/Sphere/Power.lean:165; Sphere.power, Mathlib/Geometry/Euclidean/Sphere/Power.lean:221; mul_dist_eq_abs_power, Mathlib/Geometry/Euclidean/Sphere/Power.lean:252; dist_sq_eq_mul_dist_of_tangent_and_secant, Mathlib/Geometry/Euclidean/Sphere/Power.lean:297; isTangentAt_iff_dist_sq_eq_power, Mathlib/Geometry/Euclidean/Sphere/Power.lean:317"
    checked: original
    note: "정의가 이 항목과 같다. 차례로 두 할선의 곱이 같다는 정리, 점이 두 선분의 사이에 있을 때의 역, 정의, 곱이 방멱의 절댓값이라는 정리, 접선과 할선의 정리, 접한다는 것과 거리의 제곱이 방멱이라는 것의 동치이다. (2), (3), (4)에 해당하고, (4)는 점이 바깥에 있는 경우까지 진술한다."
  - ref: hol-light-plane-geometry
    loc: "SEGMENT_CHORDS, 100/chords.ml:46"
    checked: original
    note: "원 안에서 만나는 두 현에 대한 형식 증명이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
평면의 점, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 원의 안쪽과 바깥쪽, 접선, 접점, 접선의 길이는 [[line-and-circle|직선과 원, 접선]], "한 원 위에 있다"는 [[concyclic-points|한 원 위의 점]]의 것이다.

**방멱.** $\Gamma$가 중심이 $M$이고 반지름이 $r$인 원이고 $P$가 평면의 점일 때, 실수
$$
\operatorname{pw}_\Gamma(P) = |P - M|^2 - r^2
$$
을 점 $P$의 원 $\Gamma$에 대한 **방멱**(power)이라 한다.

다음이 성립한다. $\Gamma$는 중심이 $M$이고 반지름이 $r$인 원이고 $P$는 평면의 점이다.

1. (부호와 펼친 식) $\operatorname{pw}_\Gamma(P)$는 $P$가 $\Gamma$ 위에 있으면 $0$, 바깥쪽에 있으면 양수, 안쪽에 있으면 음수이다. $\operatorname{pw}_\Gamma(P) \ge -r^2$이고 등호는 정확히 $P = M$일 때 성립한다. 또
   $$
   \begin{aligned}
   \operatorname{pw}_\Gamma(P) &= |P|^2 - 2\operatorname{dot}(M, P) \\
   &\quad + |M|^2 - r^2
   \end{aligned}
   $$
   이다.
2. (**할선**) $P$를 지나는 직선이 $\Gamma$와 서로 다른 두 점 $X$, $Y$에서 만나면
   $$
   \operatorname{dot}(X - P, Y - P) = \operatorname{pw}_\Gamma(P)
   $$
   이다. 따라서 $|P - X|\,|P - Y| = |\operatorname{pw}_\Gamma(P)|$이고, 이 곱은 $P$를 지나는 할선을 어떻게 잡아도 같다.
3. (**접선**) $T$가 $\Gamma$의 점이고 $T \ne P$라 하자. 직선 $PT$가 $\Gamma$의 접선인 것은 정확히 $|P - T|^2 = \operatorname{pw}_\Gamma(P)$일 때이다. 따라서 $P$가 $\Gamma$의 바깥쪽에 있으면 $P$에서 $\Gamma$에 그은 접선의 길이는 $\sqrt{\operatorname{pw}_\Gamma(P)}$이다.
4. (**한 원 위에 있는지의 판정**) 서로 다른 두 직선 $\ell$, $\ell'$이 $P$에서 만나고, $A$, $B$는 $\ell$의 서로 다른 두 점, $C$는 $\ell'$의 점이며, $A$, $B$, $C$가 모두 $P$와 다르다고 하자.
   - (i) $D$가 $\ell'$의 점이고 $D \ne C$, $D \ne P$이면, 네 점 $A$, $B$, $C$, $D$가 한 원 위에 있는 것은 정확히
     $$
     \begin{aligned}
     &\operatorname{dot}(A - P, B - P) \\
     &\quad = \operatorname{dot}(C - P, D - P)
     \end{aligned}
     $$
     일 때이다.
   - (ii) $A$, $B$, $C$를 지나는 원이 정확히 하나 있고, 이 원이 $\ell'$에 $C$에서 접하는 것은 정확히 $|C - P|^2 = \operatorname{dot}(A - P, B - P)$일 때이다.
:::

:::english
Points of the plane and "between" are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", $\operatorname{dot}$ as in "The Dot and Cross Forms of Two Complex Numbers", the interior and exterior of a circle, tangents, points of tangency and lengths of tangents as in "Lines, Circles and Tangents", and "concyclic" as in "Concyclic Points".

**Power.** Let $\Gamma$ be the circle with centre $M$ and radius $r$, and let $P$ be a point of the plane. The real number
$$
\operatorname{pw}_\Gamma(P) = |P - M|^2 - r^2
$$
is called the **power** of the point $P$ with respect to the circle $\Gamma$.

The following hold, where $\Gamma$ is the circle with centre $M$ and radius $r$ and $P$ is a point of the plane.

1. (Sign and expanded form) $\operatorname{pw}_\Gamma(P)$ is $0$ if $P$ is on $\Gamma$, positive if $P$ is in the exterior, and negative if $P$ is in the interior. We have $\operatorname{pw}_\Gamma(P) \ge -r^2$, with equality exactly when $P = M$. Moreover
   $$
   \begin{aligned}
   \operatorname{pw}_\Gamma(P) &= |P|^2 - 2\operatorname{dot}(M, P) \\
   &\quad + |M|^2 - r^2.
   \end{aligned}
   $$
2. (**Secants**) If a line through $P$ meets $\Gamma$ in two distinct points $X$, $Y$, then
   $$
   \operatorname{dot}(X - P, Y - P) = \operatorname{pw}_\Gamma(P).
   $$
   Hence $|P - X|\,|P - Y| = |\operatorname{pw}_\Gamma(P)|$, and this product is the same for all secants through $P$.
3. (**Tangents**) Let $T$ be a point of $\Gamma$ with $T \ne P$. The line $PT$ is a tangent of $\Gamma$ exactly when $|P - T|^2 = \operatorname{pw}_\Gamma(P)$. Hence, if $P$ is in the exterior of $\Gamma$, the length of the tangent from $P$ to $\Gamma$ is $\sqrt{\operatorname{pw}_\Gamma(P)}$.
4. (**A test for concyclic points**) Suppose two different lines $\ell$, $\ell'$ meet at $P$, let $A$, $B$ be two distinct points of $\ell$ and $C$ a point of $\ell'$, and suppose $A$, $B$, $C$ are all different from $P$.
   - (i) If $D$ is a point of $\ell'$ with $D \ne C$ and $D \ne P$, then $A$, $B$, $C$, $D$ are concyclic exactly when
     $$
     \begin{aligned}
     &\operatorname{dot}(A - P, B - P) \\
     &\quad = \operatorname{dot}(C - P, D - P).
     \end{aligned}
     $$
   - (ii) There is exactly one circle through $A$, $B$ and $C$, and it is tangent to $\ell'$ at $C$ exactly when $|C - P|^2 = \operatorname{dot}(A - P, B - P)$.
:::

## 직관

원 안의 한 점 $P$를 지나는 현을 하나 긋고, $P$가 현을 나눈 두 토막의 길이를 곱해 봅시다. 현을 돌려 한 토막이 길어지면 다른 토막은 짧아지는데, 곱은 조금도 변하지 않습니다. 이 변하지 않는 수가 $P$와 원의 관계를 말해 주는 방멱입니다. 원 밖의 점에서도 가까운 교점까지의 거리와 먼 교점까지의 거리의 곱이 일정합니다.

학교에서는 닮은 삼각형으로 증명합니다. 두 현 $XY$, $X'Y'$이 $P$에서 만나면 같은 호를 본 원주각이 같아서 삼각형 $PXX'$과 $PY'Y$가 닮고, 변의 비에서 $|PX||PY| = |PX'||PY'|$이 나옵니다. 여기서는 현의 중점을 기준으로 두 거리를 쓰고 피타고라스 정리를 두 번 쓰는 계산으로 증명합니다. $P$가 안에 있든 밖에 있든 같은 계산입니다.

곱에 부호를 붙인 것이 $\operatorname{dot}(X - P, Y - P)$입니다. $P$가 두 점 사이에 있으면 두 벡터가 반대 방향이라 음수이고, 밖에 있으면 양수입니다. 바깥쪽의 점에서 할선을 원 가장자리 쪽으로 돌리면 두 교점이 점점 가까워지다가 접점 하나로 합쳐집니다. 그때의 곱이 접선의 길이의 제곱인 것이 (3)입니다.

:::figure{name="power-of-a-point" alt="중심이 M이고 반지름이 5인 원의 안쪽에 점 P가 있다. P를 지나는 가로 할선과, 60도 기울어 원과 X, Y에서 만나는 할선이 그려져 있다."}
원 $|Z| = 5$와 점 $P = p$입니다. 할선을 돌리면 두 거리는 달라지지만 그 곱은 가로 할선의 곱과 같습니다. $P$를 바깥쪽으로 옮기면 접선 $PT$도 나타나고, 그 길이의 제곱이 같은 수입니다. $p = 3$과 $p = 13$이 아래 두 예시입니다.
:::

## 증명

:::idea
현의 중점 $N$을 기준으로 $X = N - v$, $Y = N + v$로 쓰면 $\operatorname{dot}(X - P, Y - P) = |P - N|^2 - |v|^2$이고, 중심에서 현에 내린 수선의 발이 $N$이다.
:::

:::hint[(2)]
$|P - M|^2$과 $r^2 = |Y - M|^2$에 각각 피타고라스 정리를 쓴다.
:::

:::hint[(4)]
$A$, $B$, $C$를 지나는 원이 $\ell'$과 $C$ 말고 또 만나는 점을 찾고 (2)와 견준다.
:::

:::proof
아래에서 "원 (3)" 등은 [[line-and-circle|직선과 원, 접선]], "꼴 (6)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

**1의 증명.** $|P - M|$과 $r$은 $0$ 이상이므로 크기 비교는 제곱의 크기 비교와 같다. $|P - M|^2 \ge 0$이고 등호는 정확히 $P = M$일 때이다. 펼친 식은 꼴 (6)이다.

**2의 증명.** $N$이 $X$와 $Y$의 중점이고 $v = (Y - X)/2$라 하자. $X - P = (N - P) - v$, $Y - P = (N - P) + v$이므로
$$
\begin{aligned}
&\operatorname{dot}(X - P, Y - P) \\
&\quad = |P - N|^2 - |v|^2
\end{aligned}
$$
이다. 원 (3)의 (i)에 의해 $N$은 $M$에서 직선 $XY$에 내린 수선의 발이고 $P$와 $Y$는 이 직선의 점이므로, [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (3)에 의해 $|P - M|^2 = |M - N|^2 + |P - N|^2$이고 $r^2 = |M - N|^2 + |v|^2$이다. 두 식을 빼면 결론이다. $P$, $X$, $Y$는 한 직선 위에 있으므로 $\operatorname{crs}(X - P, Y - P) = 0$이고, 꼴 (3)에 의해 $|\operatorname{dot}(X - P, Y - P)| = |P - X||P - Y|$이다.

**3의 증명.** $P - T = (P - M) - (T - M)$이므로 꼴 (6)에 의해
$$
\begin{aligned}
&|P - T|^2 \\
&\quad = |P - M|^2 + r^2 \\
&\qquad - 2\operatorname{dot}(T - M, P - M)
\end{aligned}
$$
이다. 이 값이 $|P - M|^2 - r^2$인 것은 정확히 $\operatorname{dot}(T - M, P - M) = r^2$일 때이고, 원 (2)에 의해 이것은 $P$가 $T$에서의 접선 위에 있다는 말이다. $T$를 지나는 접선은 $T$에서의 접선뿐이고 $P \ne T$이므로, 이것은 직선 $PT$가 접선이라는 말과 같다. 뒤의 문장은 원 (6)의 (ii)에서도 나온다.

**4의 증명.** $\ell$과 $\ell'$은 $P$에서만 만나고 $C \ne P$이므로 $C$는 $\ell$ 위에 있지 않다. 따라서 $A$, $B$, $C$는 한 직선 위에 있지 않고, [[concyclic-points|한 원 위의 점]]의 (1)에 의해 이 세 점을 지나는 원 $\Gamma$가 정확히 하나 있다. (2)에 의해 $\operatorname{pw}_\Gamma(P) = \operatorname{dot}(A - P, B - P)$이다. 이 수를 $p$라 하자.

(ii) $\ell'$은 직선 $PC$이다. $\ell'$이 $\Gamma$에 접하면 $C$가 만나는 점이므로 접점은 $C$이다. (3)에 의해 $\ell'$이 접선인 것은 정확히 $|C - P|^2 = p$일 때이다.

(i) $D - P = s(C - P)$인 실수 $s$가 있다. $D \ne C$이므로 $s \ne 1$이고, $\operatorname{dot}(C - P, D - P) = s|C - P|^2$이다. 네 점이 한 원 위에 있으면 그 원은 $\Gamma$이고, (2)에 의해 $\operatorname{dot}(C - P, D - P) = p$이다. 거꾸로 이 등식이 성립한다고 하자. $\ell'$이 $\Gamma$의 접선이면 (ii)에 의해 $|C - P|^2 = p = s|C - P|^2$이 되어 $s = 1$이므로 어긋난다. 그러므로 $\ell'$은 $\Gamma$와 $C$가 아닌 점 $C'$에서도 만난다. $C' - P = s'(C - P)$로 쓰면 (2)에 의해 $s'|C - P|^2 = p = s|C - P|^2$이므로 $s' = s$이고 $D = C'$은 $\Gamma$의 점이다.
:::

## 예시와 반례

:::example[점 3 과 원 |Z| = 5]
$\operatorname{pw}_\Gamma(3) = 9 - 25 = -16$입니다. 가로축은 원과 $5$, $-5$에서 만나고 $(5 - 3)(-5 - 3) = -16$입니다. $3$을 지나는 세로 방향의 직선은 $3 \pm 4i$에서 만나고 $\operatorname{dot}(4i, -4i) = -16$입니다. 현의 두 토막은 $2$와 $8$, $4$와 $4$로 다르지만 곱은 모두 $16$입니다.
:::

:::example[점 13 과 원 |Z| = 5]
$\operatorname{pw}_\Gamma(13) = 169 - 25 = 144$입니다. 가로축에서는 $(5 - 13)(-5 - 13) = (-8)(-18) = 144$이고, 접선의 길이는 $12$이므로 제곱이 $144$입니다.
:::

:::counterexample[거리의 곱만 같고 부호가 다른 네 점]
(4)의 조건을 길이의 곱 $|A - P||B - P| = |C - P||D - P|$로 바꾸면 안 됩니다. $P = 0$, $A = 1$, $B = 4$, $C = 2i$, $D = -2i$이면 두 곱이 모두 $4$입니다. 그러나 $\operatorname{dot}(A, B) = 4$이고 $\operatorname{dot}(C, D) = -4$이므로 네 점은 한 원 위에 있지 않습니다. $P$가 $C$와 $D$ 사이에는 있지만 $A$와 $B$ 사이에는 없기 때문입니다. $A = -1$로 바꾸면 $\operatorname{dot}(-1, 4) = -4$가 되어 네 점이 한 원 위에 있습니다.
:::

## 확인 질문

:::check[$P$가 원 위에 있을 때 (2)는 무엇을 말하는가?]
$P$를 지나는 할선의 두 교점 가운데 하나가 $P$ 자신이므로 $X - P$나 $Y - P$가 $0$이고 곱도 $0$입니다. $\operatorname{pw}_\Gamma(P) = 0$과 맞습니다. (3)에서는 $T \ne P$인 원의 점 $T$에 대하여 $|P - T|^2 > 0$이므로 직선 $PT$가 접선일 수 없다는 말이 됩니다.
:::

:::check[원의 안쪽의 점 $P$를 지나는 현 가운데 가장 짧은 것은 무엇인가?]
$P$를 중점으로 하는 현입니다. 두 토막의 길이를 $x$, $y$라 하면 $xy = -\operatorname{pw}_\Gamma(P)$로 일정하고 $(x + y)^2 = (x - y)^2 + 4xy$이므로 $x = y$일 때 가장 짧습니다. $P \ne M$이면 직선 $MP$에 수직인 현이 그것이고, 길이는 $2\sqrt{r^2 - |P - M|^2}$입니다. $P = M$이면 모든 지름의 길이가 같습니다.
:::
