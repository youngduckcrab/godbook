---
title: 수직인 원과 반전이 지키는 각
title_en: Orthogonal Circles and the Angle Preserved by Inversion
aliases: [수직인 두 원, 직교하는 두 원, 직교원, 두 원의 반전 불변량, iv(Γ₁ Γ₂), 두 원이 이루는 각, orthogonal circles, perpendicular circles, inversive invariant of two circles]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "중심 사이의 거리의 제곱이 두 반지름의 제곱의 합과 같은 두 원을 수직이라고 한다. 이것은 만나는 점에서 두 접선이 수직이라는 말이고, 한 원에 대한 반전이 다른 원을 자기 자신으로 옮긴다는 말이기도 하다. 두 원에 수 하나를 붙여 만나는 자리와 각을 모두 읽어 내고, 그 수의 절댓값이 반전으로 바뀌지 않음을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, periodicity-of-trigonometric-functions, trigonometric-addition-formulas, modulus-of-complex-number, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, angle-in-the-plane, perpendicular-lines-and-feet, line-and-circle, two-circles, concyclic-points, power-of-a-point, inversion-in-a-circle, inversion-of-lines-and-circles]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, D Perpendicular circles, 정의, p.78–79, 10.15 Theorem, p.79, 10.16 Corollary, p.79–80, 10.17, 10.18 Corollary, 10.19 Exercise, p.80"
    checked: original
    note: "출처는 만나는 두 원의 만나는 점에서의 접선이 수직인 것으로 정의한다. 원과 직선의 수직도 같은 식으로 정의하고, 직선이 원의 중심을 지날 때뿐이라고 적는다. 10.15 는 (2)이고 10.16 은 직선까지 넣은 꼴이다. 10.17 은 (3)의 (i), 10.18 은 (4)의 (i)이며 증명의 흐름도 같다. 10.19 는 두 점과 그 반전점이 한 원 위에 있음을 보이라는 문제로 (4)의 (ii)이다. 10.15 의 증명은 접선과 만나는 점으로 하고, 이 항목은 반전한 원의 중심과 반지름의 식으로 한다."
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, D Perpendicular circles, 10.20, 10.21 Exercise, p.80, 10.22 Exercise, 10.23 Advanced exercise, p.81, E Angles after inversion, 10.25 Theorem, p.81–82; Hints, 10.20–10.23, p.185–186"
    checked: original
    note: "10.20 은 수직인 두 원에서 서로 상대 원의 중심을 반전한 두 점이 같다는 문제로 확인 질문에 있다. 10.21 은 두 점에서 함께 만나는 세 원 가운데 둘과 수직인 원이 셋째와도 수직임을 보이라는 문제이고, 10.22 와 10.23 은 주어진 두 원, 세 원과 모두 수직인 원을 작도하라는 문제이다. 10.21 과 10.22 의 힌트는 (2)와 (3)에 해당하는 정리를 쓴다. 10.25 는 한 점에서 갈라지는 두 호 사이의 각이 반전으로 부호만 바뀐다는 정리이다. (6)은 호 대신 중심에서 만나는 점으로 그은 두 반지름이 이루는 각으로 말하고, 만나지 않는 두 원도 함께 다룬다."
  - ref: planetmath-geometry
    loc: "orthogonal circles, 51N20-OrthogonalCircles.tex:48–71"
    checked: original
    note: "반지름의 제곱의 합이 중심 사이의 거리의 제곱과 같다는 식을 피타고라스 정리로 얻고, 중심이 언제나 상대 원의 바깥에 있다는 것과, 바깥의 점을 중심으로 접선의 길이를 반지름으로 하는 원이 수직인 원이라는 것을 적는다. (1)이다. 마지막 문장은 수직인 두 원에서 한 원이 다른 원의 지름을 조화롭게 나눈다는 것으로, 중심을 지나는 직선에 (3)의 (ii)를 쓴 경우에 해당한다."
  - ref: kurnosenko-apollonius
    loc: "식 (6)과 그 뒤의 문장, p.3–5; Appendix, p.11; Figure 8, p.17"
    checked: original
    note: "방향을 준 두 원에 수 Q 를 붙이고 'inversive invariant' 라 부른다. 두 원의 곡률이 모두 양수일 때 출처의 식을 셈하면 이 항목의 반전 불변량은 1 − 2Q 이다. p.4 는 만나는 두 원에서 이 값이 각의 코사인이고 만나지 않는 두 원에서는 Q < 0 이거나 Q > 1 이라고 적으며, 0 < Q < 1 일 때 만나고 Q = 0, Q = 1 일 때 접한다고 적는다. (5)와 같다. p.5 에 따르면 한 원의 방향을 뒤집으면 Q 가 1 − Q 로 바뀌고, 이때 1 − 2Q 는 부호만 바뀐다. p.11 은 반전이 Q 를 바꾸지 않는다고 적는다. (6)에서 부호가 바뀌는 경우는 방향을 주지 않은 원으로 말한 데서 생긴다. Figure 8 은 둘씩 수직인 세 원(Q = 1/2)을 그린다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 직선 $AB$, "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 각 $\angle_O(A, B)$는 [[angle-in-the-plane|평면의 각]], 두 직선의 수직은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 원의 안쪽과 바깥쪽, 접선은 [[line-and-circle|직선과 원, 접선]], 두 원이 바깥에서, 안에서 접한다는 말은 [[two-circles|두 원의 위치 관계]], 방멱 $\operatorname{pw}$는 [[power-of-a-point|점의 원에 대한 방멱]], $\operatorname{Inv}_{M,R}$과 반전점은 [[inversion-in-a-circle|원에 대한 반전]], 반전한 도형은 [[inversion-of-lines-and-circles|반전과 직선, 원]]의 (5)의 것이다.

$j = 1, 2$에 대하여 $\Gamma_j$는 중심이 $M_j$이고 반지름이 $r_j$인 원이고, $\delta = |M_1 - M_2|$이다.

**수직인 원.** $\delta^2 = r_1^2 + r_2^2$이면 두 원 $\Gamma_1$, $\Gamma_2$가 **수직**(orthogonal)이라 한다. 직선 $\ell$이 원 $\Gamma$의 중심을 지나면 $\ell$과 $\Gamma$가 **수직**이라 한다.

**두 원의 반전 불변량.** 실수
$$
\operatorname{iv}(\Gamma_1, \Gamma_2) = \frac{r_1^2 + r_2^2 - \delta^2}{2r_1r_2}
$$
을 두 원의 **반전 불변량**(inversive invariant)이라 한다. 두 원이 같아도 된다. 두 원의 차례를 바꾸어도 값이 같고, 두 원이 수직인 것은 정확히 이 값이 $0$일 때이다.

다음이 성립한다.

1. (**수직의 뜻**) 다음 네 말은 서로 동치이다.
   - (i) $\Gamma_1$과 $\Gamma_2$는 수직이다.
   - (ii) 두 원은 정확히 두 점에서 만나고, 만나는 점마다 그 점에서의 두 원의 접선이 수직이다.
   - (iii) 두 원이 함께 지나는 점 $X$가 있어, $X$에서의 두 원의 접선이 수직이다.
   - (iv) $\operatorname{pw}_{\Gamma_1}(M_2) = r_2^2$이다.

   이때 $M_2$는 $\Gamma_1$의 바깥쪽에, $M_1$은 $\Gamma_2$의 바깥쪽에 있고, 두 원이 만나는 점에서의 $\Gamma_1$의 접선은 $M_2$를, $\Gamma_2$의 접선은 $M_1$을 지난다.
2. (**자기 자신으로 가는 원**) $\Omega$가 중심이 $M$이고 반지름이 $R$인 원이고, $\Gamma$가 $\Omega$와 다른 원이라 하자. $\Gamma$와 $\Omega$가 수직인 것은 정확히 $\Gamma$가 $M$을 지나지 않고 $\operatorname{Inv}_{M,R}$에 의한 $\Gamma$의 상이 $\Gamma$일 때이다. 직선 $\ell$과 $\Omega$가 수직인 것은 정확히 $\ell - \{M\}$의 상이 $\ell - \{M\}$일 때이다.
3. (**반전점을 지나는 원**) $\Omega$는 (2)와 같고, $P$는 $M$이 아니고 $\Omega$ 위에 있지 않은 점이며, $P' = \operatorname{Inv}_{M,R}(P)$라 하자. $P' \ne P$이다.
   - (i) $P$와 $P'$을 지나는 모든 원과 직선은 $\Omega$와 수직이다.
   - (ii) $P$를 지나고 $\Omega$와 수직인 모든 원과 직선은 $P'$을 지난다.
4. (**두 점을 지나는 수직인 원**) $\Omega$는 (2)와 같다.
   - (i) $P$와 $Q$가 $\Omega$의 안쪽에 있는 서로 다른 두 점이면, $P$와 $Q$를 지나고 $\Omega$와 수직인 원이나 직선은 정확히 하나 있다. 이것이 직선인 것은 정확히 $M$, $P$, $Q$가 한 직선 위에 있을 때이다.
   - (ii) $P$, $Q$가 $M$이 아닌 점이고 $P'$, $Q'$이 그 $\Omega$에 대한 반전점이면, $P$, $P'$, $Q$, $Q'$을 모두 지나는 원이나 직선이 있다.
5. (**반전 불변량과 자리**) $v = \operatorname{iv}(\Gamma_1, \Gamma_2)$라 하면
   $$
   \begin{aligned}
   (r_1 + r_2)^2 - \delta^2 &= 2r_1r_2(1 + v), \\
   \delta^2 - (r_1 - r_2)^2 &= 2r_1r_2(1 - v)
   \end{aligned}
   $$
   이고 다음이 성립한다.
   - (i) $v < -1$인 것은 정확히 $\Gamma_1$의 모든 점이 $\Gamma_2$의 바깥쪽에, $\Gamma_2$의 모든 점이 $\Gamma_1$의 바깥쪽에 있을 때이다.
   - (ii) $v = -1$인 것은 정확히 두 원이 바깥에서 접할 때이다.
   - (iii) $-1 < v < 1$인 것은 정확히 두 원이 서로 다른 두 점에서만 만날 때이다.
   - (iv) $v = 1$인 것은 정확히 두 원이 안에서 접하거나 두 원이 같을 때이다.
   - (v) $v > 1$인 것은 정확히 한 원의 모든 점이 다른 원의 안쪽에 있을 때이다.

   또 $X$가 두 원이 함께 지나는 점이면 $v = \cos\angle_X(M_1, M_2)$이다.
6. (**반전과 반전 불변량**) $\Gamma_1$과 $\Gamma_2$가 모두 점 $M$을 지나지 않는다고 하고, $R > 0$이라 하자. $p_j = \operatorname{pw}_{\Gamma_j}(M)$이고 $\Gamma_j'$이 $\operatorname{Inv}_{M,R}$로 $\Gamma_j$를 반전한 원이면
   $$
   \begin{aligned}
   &\operatorname{iv}(\Gamma_1', \Gamma_2') \\
   &\ = \begin{cases} \operatorname{iv}(\Gamma_1, \Gamma_2) & (p_1p_2 > 0) \\ -\operatorname{iv}(\Gamma_1, \Gamma_2) & (p_1p_2 < 0) \end{cases}
   \end{aligned}
   $$
   이다. 따라서 반전 불변량의 절댓값은 반전으로 바뀌지 않고, $\Gamma_1$과 $\Gamma_2$가 수직인 것은 정확히 $\Gamma_1'$과 $\Gamma_2'$이 수직일 때이다. 두 원이 점 $X$를 함께 지나고 $\theta = \angle_X(M_1, M_2)$이며 $N_1$, $N_2$가 $\Gamma_1'$, $\Gamma_2'$의 중심이고 $X' = \operatorname{Inv}_{M,R}(X)$이면, $\angle_{X'}(N_1, N_2)$는 $p_1p_2 > 0$일 때 $\theta$이고 $p_1p_2 < 0$일 때 $\pi - \theta$이다.
:::

:::english
Points of the plane, the line $AB$ and collinearity are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", the angle $\angle_O(A, B)$ as in "Angles in the Plane", perpendicular lines as in "Perpendicular Lines and Feet of Perpendiculars", the interior and exterior of a circle and tangents as in "Lines, Circles and Tangents", external and internal tangency of circles as in "The Relative Position of Two Circles", the power $\operatorname{pw}$ as in "The Power of a Point", $\operatorname{Inv}_{M,R}$ and inverse points as in "Inversion in a Circle", and inverted figures as in (5) of "Inversion of Lines and Circles".

For $j = 1, 2$ let $\Gamma_j$ be the circle with centre $M_j$ and radius $r_j$, and let $\delta = |M_1 - M_2|$.

**Orthogonal circles.** If $\delta^2 = r_1^2 + r_2^2$, the circles $\Gamma_1$, $\Gamma_2$ are called **orthogonal**. If a line $\ell$ passes through the centre of a circle $\Gamma$, then $\ell$ and $\Gamma$ are called **orthogonal**.

**The inversive invariant of two circles.** The real number
$$
\operatorname{iv}(\Gamma_1, \Gamma_2) = \frac{r_1^2 + r_2^2 - \delta^2}{2r_1r_2}
$$
is called the **inversive invariant** of the two circles. The circles may be equal. The value does not change when the two circles are interchanged, and the circles are orthogonal exactly when it is $0$.

The following hold.

1. (**The meaning of orthogonality**) The following four statements are equivalent.
   - (i) $\Gamma_1$ and $\Gamma_2$ are orthogonal.
   - (ii) The circles meet in exactly two points, and at each common point the tangents of the two circles there are perpendicular.
   - (iii) There is a point $X$ on both circles such that the tangents of the two circles at $X$ are perpendicular.
   - (iv) $\operatorname{pw}_{\Gamma_1}(M_2) = r_2^2$.

   In this case $M_2$ is in the exterior of $\Gamma_1$ and $M_1$ in the exterior of $\Gamma_2$, and at a common point the tangent of $\Gamma_1$ passes through $M_2$ and the tangent of $\Gamma_2$ passes through $M_1$.
2. (**Circles that go to themselves**) Let $\Omega$ be the circle with centre $M$ and radius $R$, and let $\Gamma$ be a circle different from $\Omega$. Then $\Gamma$ and $\Omega$ are orthogonal exactly when $\Gamma$ does not pass through $M$ and the image of $\Gamma$ under $\operatorname{Inv}_{M,R}$ is $\Gamma$. A line $\ell$ and $\Omega$ are orthogonal exactly when the image of $\ell - \{M\}$ is $\ell - \{M\}$.
3. (**Circles through inverse points**) Let $\Omega$ be as in (2), let $P$ be a point other than $M$ that is not on $\Omega$, and let $P' = \operatorname{Inv}_{M,R}(P)$. Then $P' \ne P$.
   - (i) Every circle and every line through $P$ and $P'$ is orthogonal to $\Omega$.
   - (ii) Every circle and every line that passes through $P$ and is orthogonal to $\Omega$ passes through $P'$.
4. (**Orthogonal circles through two points**) Let $\Omega$ be as in (2).
   - (i) If $P$ and $Q$ are two distinct points in the interior of $\Omega$, there is exactly one circle or line that passes through $P$ and $Q$ and is orthogonal to $\Omega$. It is a line exactly when $M$, $P$, $Q$ are collinear.
   - (ii) If $P$, $Q$ are points other than $M$ and $P'$, $Q'$ are their inverse points with respect to $\Omega$, there is a circle or a line passing through all of $P$, $P'$, $Q$, $Q'$.
5. (**The inversive invariant and the position**) Let $v = \operatorname{iv}(\Gamma_1, \Gamma_2)$. Then
   $$
   \begin{aligned}
   (r_1 + r_2)^2 - \delta^2 &= 2r_1r_2(1 + v), \\
   \delta^2 - (r_1 - r_2)^2 &= 2r_1r_2(1 - v),
   \end{aligned}
   $$
   and the following hold.
   - (i) $v < -1$ exactly when all points of $\Gamma_1$ are in the exterior of $\Gamma_2$ and all points of $\Gamma_2$ are in the exterior of $\Gamma_1$.
   - (ii) $v = -1$ exactly when the circles are externally tangent.
   - (iii) $-1 < v < 1$ exactly when the circles meet in exactly two distinct points.
   - (iv) $v = 1$ exactly when the circles are internally tangent or equal.
   - (v) $v > 1$ exactly when all points of one of the circles are in the interior of the other.

   Moreover, if $X$ is a point on both circles, then $v = \cos\angle_X(M_1, M_2)$.
6. (**Inversion and the inversive invariant**) Suppose neither $\Gamma_1$ nor $\Gamma_2$ passes through the point $M$, and let $R > 0$. Put $p_j = \operatorname{pw}_{\Gamma_j}(M)$, and let $\Gamma_j'$ be the circle obtained by inverting $\Gamma_j$ with $\operatorname{Inv}_{M,R}$. Then
   $$
   \begin{aligned}
   &\operatorname{iv}(\Gamma_1', \Gamma_2') \\
   &\ = \begin{cases} \operatorname{iv}(\Gamma_1, \Gamma_2) & (p_1p_2 > 0) \\ -\operatorname{iv}(\Gamma_1, \Gamma_2) & (p_1p_2 < 0). \end{cases}
   \end{aligned}
   $$
   Hence the absolute value of the inversive invariant is unchanged by inversion, and $\Gamma_1$ and $\Gamma_2$ are orthogonal exactly when $\Gamma_1'$ and $\Gamma_2'$ are orthogonal. If the circles both pass through a point $X$, $\theta = \angle_X(M_1, M_2)$, the points $N_1$, $N_2$ are the centres of $\Gamma_1'$, $\Gamma_2'$ and $X' = \operatorname{Inv}_{M,R}(X)$, then $\angle_{X'}(N_1, N_2)$ is $\theta$ when $p_1p_2 > 0$ and $\pi - \theta$ when $p_1p_2 < 0$.
:::

## 직관

두 원이 만나는 점에서 각 원의 접선을 그어 두 접선이 이루는 각을 두 원이 이루는 각이라고 생각할 수 있습니다. 그 각이 직각이면 두 원은 바둑판의 가로줄과 세로줄처럼 똑바로 가로지릅니다. 접선은 반지름과 수직이므로 접선끼리 수직이라는 말은 반지름끼리 수직이라는 말이고, 그러면 두 중심과 만나는 점이 직각삼각형을 이룹니다. 피타고라스 정리의 식 $\delta^2 = r_1^2 + r_2^2$이 정의가 된 까닭입니다.

원 $\Omega$에 대한 반전은 원 모양의 거울입니다. 똑바로 선 거울에 수직으로 들어가는 선은 거울 속에서 곧게 이어져 보입니다. 원 거울에서도 마찬가지여서, $\Omega$를 수직으로 가로지르는 원은 안쪽 토막과 바깥쪽 토막이 서로 상대의 상이 됩니다. 전체로는 자기 자신으로 갑니다.

수직이 아닌 각은 어떨까요? 만나는 점 $X$에서 두 반지름이 이루는 각 $\theta$의 코사인은 코사인 법칙에 의해 $\frac{r_1^2 + r_2^2 - \delta^2}{2r_1r_2}$입니다. 이 식은 두 원이 만나지 않을 때에도 셈할 수 있습니다. 그때는 코사인이 될 수 없는 수, 곧 $1$보다 크거나 $-1$보다 작은 수가 나옵니다. 이 수 하나가 두 원이 놓인 모양을 다섯 가지로 갈라 주고, 반전을 해도 부호를 빼고 그대로입니다. 부호가 뒤집힐 수 있는 까닭은 반전의 중심이 원의 안쪽에 있으면 그 원의 안팎이 뒤집히기 때문입니다.

## 증명

:::idea
만나는 점 $X$에서 $\delta^2 = |(X - M_1) - (X - M_2)|^2$을 펼치면 수직과 각이 나온다. 자기 자신으로 가는지는 반전한 원의 중심과 반지름의 식을 처음 것과 견주어 안다. (6)은 $\delta^2$과 $r_j^2$을 $M$에서 본 방멱으로 고쳐 쓰면 셈이 된다.
:::

:::hint[(3)과 (4)]
$M$에서 본 할선 $PP'$에 방멱의 식을 쓴다. 두 점을 지나는 수직인 원은 세 점 $P$, $P'$, $Q$를 지나는 원과 같다.
:::

:::hint[(6)]
$k_j = M_j - M$이면 $r_1^2 + r_2^2 - \delta^2 = 2\operatorname{dot}(k_1, k_2) - p_1 - p_2$이다.
:::

:::proof
아래에서 "꼴 (6)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "원 (2)" 등은 [[line-and-circle|직선과 원, 접선]], "두 원 (1)" 등은 [[two-circles|두 원의 위치 관계]], "방멱 (2)" 등은 [[power-of-a-point|점의 원에 대한 방멱]], "반전 (1)" 등은 [[inversion-in-a-circle|원에 대한 반전]], "도형 (4)" 등은 [[inversion-of-lines-and-circles|반전과 직선, 원]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

$X$가 두 원이 함께 지나는 점이면 $M_2 - M_1 = (X - M_1) - (X - M_2)$이므로 꼴 (6)에 의해
$$
\begin{aligned}
&r_1^2 + r_2^2 - \delta^2 \\
&\quad = 2\operatorname{dot}(X - M_1, X - M_2)
\end{aligned}
$$
이다. 이 식을 (가)라 하자.

**1의 증명.** 원 (2)에 의해 $X$에서의 $\Gamma_j$의 접선은 직선 $M_jX$에 수직이므로 방향이 $i(X - M_j)$이다([[perpendicular-lines-and-feet|수직과 수선의 발]]의 (1)). $\operatorname{dot}(iz, iw) = \operatorname{dot}(z, w)$이므로(꼴 (4)) 두 접선이 수직인 것은 정확히 $\operatorname{dot}(X - M_1, X - M_2) = 0$일 때이고, (가)에 의해 정확히 $\delta^2 = r_1^2 + r_2^2$일 때이다. 그러므로 (iii)이면 (i)이다.

(i)이라 하자. $2r_1r_2 > 0$이므로 $(r_1 - r_2)^2 < \delta^2 < (r_1 + r_2)^2$이고, $|r_1 - r_2| < \delta < r_1 + r_2$이다. 두 원 (1)과 (3)에 의해 두 원은 정확히 두 점에서 만나고, 앞 문단에 의해 두 점에서 모두 접선이 수직이다. 곧 (ii)이다. (ii)이면 (iii)이다. $\operatorname{pw}_{\Gamma_1}(M_2) = \delta^2 - r_1^2$이므로 (i)과 (iv)는 같은 말이다.

이때 $\operatorname{pw}_{\Gamma_1}(M_2) = r_2^2 > 0$이므로 $M_2$는 $\Gamma_1$의 바깥쪽에 있고(방멱 (1)), 자리를 바꾸어도 같다. $X$가 두 원이 만나는 점이면 $\operatorname{dot}(X - M_1, X - M_2) = 0$이므로
$$
\begin{aligned}
&\operatorname{dot}(X - M_1, M_2 - M_1) \\
&\quad = |X - M_1|^2 = r_1^2
\end{aligned}
$$
이다. 원 (2)의 식에 의해 $M_2$는 $X$에서의 $\Gamma_1$의 접선 위에 있다. 자리를 바꾸어도 같다.

**2의 증명.** $\Gamma$의 중심을 $K$, 반지름을 $r$, $k = K - M$, $p = \operatorname{pw}_\Gamma(M) = |k|^2 - r^2$이라 하자. (1)의 (iv)에 의해 $\Gamma$와 $\Omega$가 수직인 것은 $p = R^2$이라는 말이다.

$p = R^2$이면 $p \ne 0$이므로 $\Gamma$는 $M$을 지나지 않고, 도형 (4)에 의해 상은 중심이 $M + k = K$이고 반지름이 $r$인 원, 곧 $\Gamma$이다. 거꾸로 $\Gamma$가 $M$을 지나지 않고 상이 $\Gamma$라 하자. 원은 중심과 반지름을 정하므로([[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 (5)) 도형 (4)에 의해 $\frac{R^2r}{|p|} = r$이고 $\frac{R^2}{p}k = k$이다. 앞의 식에서 $p = R^2$이거나 $p = -R^2$이다. $p = -R^2$이면 뒤의 식에서 $-k = k$, 곧 $k = 0$이고, $-r^2 = p = -R^2$이므로 $r = R$이 되어 $\Gamma = \Omega$이다. 이것은 가정에 어긋나므로 $p = R^2$이다.

직선 $\ell$이 $M$을 지나면 도형 (1)에 의해 $\ell - \{M\}$의 상은 자기 자신이다. $\ell$이 $M$을 지나지 않으면 도형 (5)에 의해 $\ell$을 반전한 도형은 $M$을 지나므로 $\ell$이 아니다. $\ell$과 $\ell$을 반전한 도형에서 $M$을 뺀 두 집합이 같다면 도형 (5)의 유일성에 어긋나므로, $\ell - \{M\}$의 상은 $\ell - \{M\}$이 아니다.

**3의 증명.** $P$가 $\Omega$ 위에 있지 않으므로 $P' \ne P$이고(반전 (2)), $P'$은 반직선 $MP$ 위에 있으므로 직선 $PP'$은 $M$을 지난다.

(i) $P$와 $P'$을 지나는 직선은 직선 $PP'$ 하나이고 $M$을 지난다. $\Gamma$가 $P$와 $P'$을 지나는 원이면, $M$을 지나는 직선 $PP'$이 $\Gamma$와 서로 다른 두 점 $P$, $P'$에서 만나므로 방멱 (2)와 반전 (1)에 의해
$$
\begin{aligned}
&\operatorname{pw}_\Gamma(M) \\
&\quad = \operatorname{dot}(P - M, P' - M) = R^2
\end{aligned}
$$
이다. (1)의 (iv)에 의해 $\Gamma$는 $\Omega$와 수직이다.

(ii) $\Omega$와 수직인 원은 $\Omega$와 다르다. 이때 $\delta = 0$일 수 없기 때문이다. 그러므로 (2)에 의해 $P$를 지나는 수직인 원과 직선은 $P$의 반전점 $P'$도 지난다.

**4의 증명.** (i) $P$와 $Q$ 가운데 적어도 하나는 $M$이 아니다. 조건은 두 점에 대하여 대칭이므로 $P \ne M$이라 하자. $P'$은 $\Omega$의 바깥쪽에 있으므로(반전 (2)) $P$, $Q$, $P'$은 서로 다르다. (3)에 의해 $P$와 $Q$를 지나고 $\Omega$와 수직인 원과 직선은 바로 세 점 $P$, $P'$, $Q$를 모두 지나는 원과 직선이다. 세 점이 한 직선 위에 있으면 그런 직선은 하나이고, 직선은 원과 많아야 두 점에서 만나므로(원 (1)) 그런 원은 없다. 세 점이 한 직선 위에 있지 않으면 그런 직선은 없고 그런 원은 정확히 하나이다([[concyclic-points|한 원 위의 점]]의 (1)). 직선 $PP'$은 직선 $MP$이므로, 세 점이 한 직선 위에 있는 것은 정확히 $M$, $P$, $Q$가 한 직선 위에 있을 때이다.

(ii) $M$, $P$, $Q$가 한 직선 위에 있으면 네 점은 모두 그 직선 위에 있다. 한 직선 위에 있지 않다고 하자. $P$와 $Q$가 모두 $\Omega$ 위에 있으면 $P' = P$, $Q' = Q$이므로 직선 $PQ$를 잡으면 된다. 아니면 $\Omega$ 위에 있지 않은 점을 $P$라 하자. $Q$는 직선 $PP'$ 위에 있지 않으므로 $P$, $P'$, $Q$를 지나는 원 $\Gamma$가 있다. (3)의 (i)에 의해 $\Gamma$는 $\Omega$와 수직이고, (2)에 의해 $Q$의 반전점 $Q'$도 $\Gamma$ 위에 있다.

**5의 증명.** 두 식은 $\pm 2r_1r_2 + r_1^2 + r_2^2 - \delta^2$을 $2r_1r_2v = r_1^2 + r_2^2 - \delta^2$으로 고쳐 쓴 것이다. $\delta \ge 0$이고 $r_1 + r_2 > 0$이므로 $v$를 $-1$과 견주는 것은 $r_1 + r_2$를 $\delta$와, $v$를 $1$과 견주는 것은 $|r_1 - r_2|$를 $\delta$와 견주는 것이다.

- $v < -1$은 $\delta > r_1 + r_2$라는 말이고, 두 원 (6)의 (ii)에 의해 (i)이다.
- $v = -1$은 $\delta = r_1 + r_2$라는 말이다. 이때 $M_1 \ne M_2$이고 두 원 (1)의 (ii)에 의해 두 원은 접하며, 두 원 (5)에 의해 바깥에서 접한다. 거꾸로 바깥에서 접하면 $\delta = r_1 + r_2$이다.
- $-1 < v < 1$은 $|r_1 - r_2| < \delta < r_1 + r_2$라는 말이다. 이때 $\delta > 0$이고 두 원은 두 점에서 만난다. 거꾸로 두 원이 정확히 두 점에서 만나면 두 원 (2)에 의해 $M_1 \ne M_2$이고, 두 원 (1)에 의해 이 부등식이 성립한다.
- $v = 1$은 $\delta = |r_1 - r_2|$라는 말이다. $\delta = 0$이면 두 원은 같고, $\delta > 0$이면 두 원 (1)과 (5)에 의해 안에서 접한다. 거꾸로 두 원이 같거나 안에서 접하면 이 등식이 성립한다.
- $v > 1$은 $\delta < |r_1 - r_2|$, 곧 $\delta < r_1 - r_2$이거나 $\delta < r_2 - r_1$이라는 말이고, 두 원 (6)의 (i)에 의해 (v)이다.

$X$가 두 원이 함께 지나는 점이면 (가)와 [[angle-in-the-plane|평면의 각]]의 (2)에 의해
$$
\begin{aligned}
v &= \frac{\operatorname{dot}(X - M_1, X - M_2)}{r_1r_2} \\
&= \cos\angle_X(M_1, M_2)
\end{aligned}
$$
이다.

**6의 증명.** $k_j = M_j - M$이면 $|k_j|^2 = p_j + r_j^2$이고 $\delta^2 = |k_1 - k_2|^2 = |k_1|^2 + |k_2|^2 - 2\operatorname{dot}(k_1, k_2)$이므로
$$
\begin{aligned}
&r_1^2 + r_2^2 - \delta^2 \\
&\quad = 2\operatorname{dot}(k_1, k_2) - p_1 - p_2
\end{aligned}
$$
이다. 도형 (4)에 의해 $\Gamma_j'$의 중심은 $M + \frac{R^2}{p_j}k_j$, 반지름은 $r_j' = \frac{R^2r_j}{|p_j|}$, $M$의 방멱은 $\frac{R^4}{p_j}$이다. 방금의 식을 $\Gamma_1'$, $\Gamma_2'$에 쓰면, 두 중심 사이의 거리를 $\delta'$이라 할 때
$$
\begin{aligned}
&(r_1')^2 + (r_2')^2 - (\delta')^2 \\
&\ = \frac{2R^4\operatorname{dot}(k_1, k_2)}{p_1p_2} - \frac{R^4}{p_1} - \frac{R^4}{p_2} \\
&\ = \frac{R^4}{p_1p_2}\bigl(r_1^2 + r_2^2 - \delta^2\bigr)
\end{aligned}
$$
이다. $2r_1'r_2' = \frac{R^4}{|p_1p_2|} \cdot 2r_1r_2$로 나누면 $\operatorname{iv}(\Gamma_1', \Gamma_2') = \frac{|p_1p_2|}{p_1p_2}\operatorname{iv}(\Gamma_1, \Gamma_2)$이다. 이것이 첫 주장이고, 절댓값과 수직에 관한 말이 따라 나온다.

두 원이 $X$를 함께 지나면 $X \ne M$이고 $X'$은 $\Gamma_1'$과 $\Gamma_2'$에 함께 속한다. (5)의 마지막 말에 의해 $\cos\angle_{X'}(N_1, N_2)$는 $\cos\theta$이거나 $-\cos\theta = \cos(\pi - \theta)$이다. 뒤의 등식은 [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (2)와 $\cos\pi = -1$, $\sin\pi = 0$에서 나온다([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1)). 두 원이 만나는 각은 $0$부터 $\pi$까지의 수이고 이 범위의 두 수는 코사인이 같으면 같으므로([[angle-in-the-plane|평면의 각]]의 (1)) 마지막 주장이 성립한다.
:::

## 예시와 반례

:::example[반지름이 3 과 4 이고 중심 사이의 거리가 5 인 두 원]
중심이 $0$이고 반지름이 $3$인 원과 중심이 $5$이고 반지름이 $4$인 원은 $3^2 + 4^2 = 5^2$이므로 수직입니다. 두 원은 $\frac{9}{5} \pm \frac{12}{5}i$에서 만나고, 두 중심과 만나는 점은 세 변의 길이가 $3$, $4$, $5$인 직각삼각형을 이룹니다. $\operatorname{Inv}_{0,3}$은 둘째 원을 자기 자신으로 옮깁니다. 실제로 둘째 원의 지름의 양 끝 $1$과 $9$가 서로 맞바뀝니다.
:::

:::example[세 변의 길이가 13, 14, 15 인 삼각형에서]
중심이 $0$이고 반지름이 $13$인 원과 중심이 $14$이고 반지름이 $15$인 원은 $5 + 12i$를 함께 지납니다. 반전 불변량은
$$
\frac{169 + 225 - 196}{2 \cdot 13 \cdot 15} = \frac{198}{390} = \frac{33}{65}
$$
입니다. 이것은 삼각형 $0$, $14$, $5 + 12i$의 꼭짓점 $5 + 12i$에서의 각의 코사인입니다.
:::

:::example[바깥에서 접하는 두 원이 안에서 접하는 두 원으로]
중심이 $3$이고 반지름이 $1$인 원과 중심이 $\frac{1}{2}$이고 반지름이 $\frac{3}{2}$인 원은 $2$에서 바깥에서 접하므로 반전 불변량이 $-1$입니다. $0$은 첫째 원의 바깥쪽, 둘째 원의 안쪽에 있습니다. $0$에 대한 방멱은 $8$과 $-2$이므로 $\operatorname{Inv}_{0,2}$로 옮긴 두 원은 중심이 $\frac{3}{2}$이고 반지름이 $\frac{1}{2}$인 원과, 중심이 $-1$이고 반지름이 $3$인 원입니다. 이 두 원은 $2$에서 안에서 접하고 반전 불변량은 $1$입니다. (6)에서 부호가 바뀌는 경우입니다.
:::

:::counterexample[서로 상대의 중심을 지나는 두 원]
중심이 $0$과 $1$이고 반지름이 모두 $1$인 두 원은 서로 상대의 중심을 지나지만 수직이 아닙니다. 수직인 두 원에서는 중심이 상대 원의 바깥쪽에 있어야 합니다. 두 원의 반전 불변량은 $\frac{1 + 1 - 1}{2} = \frac{1}{2}$이므로, 만나는 점에서 두 반지름이 이루는 각은 $\frac{\pi}{3}$입니다.
:::

## 확인 질문

:::check[(4)의 (i)에서 두 점이 안쪽에 있다는 가정을 빼면 어떻게 되는가?]
원이나 직선이 여럿일 수 있습니다. $P$가 $\Omega$의 안쪽에 있는 $M$이 아닌 점이고 $Q = P'$이면, (3)의 (i)에 의해 $P$와 $Q$를 지나는 모든 원이 $\Omega$와 수직입니다. 그런 원은 $P$와 $P'$의 수직이등분선 위의 점마다 하나씩 있습니다.
:::

:::check[두 원이 수직이면, $M_1$의 $\Gamma_2$에 대한 반전점과 $M_2$의 $\Gamma_1$에 대한 반전점은 어떤 관계인가?]
같은 점입니다. $M_2$의 $\Gamma_1$에 대한 반전점은 $M_1 + \frac{r_1^2}{\delta^2}(M_2 - M_1)$이고, $M_1$의 $\Gamma_2$에 대한 반전점은
$$
\begin{aligned}
&M_2 + \frac{r_2^2}{\delta^2}(M_1 - M_2) \\
&\ = M_1 + \Bigl(1 - \frac{r_2^2}{\delta^2}\Bigr)(M_2 - M_1)
\end{aligned}
$$
입니다. $r_1^2 + r_2^2 = \delta^2$이므로 두 계수가 같습니다. 반지름이 $3$, $4$이고 중심이 $0$, $5$인 두 원에서는 이 점이 $\frac{9}{5}$입니다.
:::
