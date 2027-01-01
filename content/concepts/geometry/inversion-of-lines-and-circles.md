---
title: 반전과 직선, 원
title_en: Inversion of Lines and Circles
aliases: [직선의 반전, 원의 반전, 반전한 도형, 반전으로 옮긴 원의 중심, 반전과 접하는 원, image of a circle under inversion, inversion of tangent circles]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "원에 대한 반전은 직선과 원을 직선이나 원으로 옮긴다. 반전의 중심을 지나면 직선이 되고, 지나지 않으면 원이 된다. 옮긴 원의 중심과 반지름을 식으로 정하며, 그 중심이 처음 원의 중심을 옮긴 점이 아님을 보인다. 만나는 점의 개수를 견주어 접하는 도형이 접하는 도형이나 평행한 두 직선으로 가는 경우를 모두 가른다."
requires: [real-number-arithmetic, order-properties-of-reals, injective-surjective-bijective, complex-field, modulus-of-complex-number, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, perpendicular-lines-and-feet, parallel-lines-and-transversals, similarity-of-the-plane, line-and-circle, two-circles, power-of-a-point, inversion-in-a-circle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, B Inversive plane and circlines, 10.7 Theorem, p.76, 10.11 Theorem (a)–(c), p.77"
    checked: original
    note: "출처는 평면에 점 ∞ 를 하나 더하고, 직선과 원을 함께 circline 이라 불러 반전이 circline 을 circline 으로 옮긴다고 진술한다. 증명은 네 점이 한 원 위에 있다는 것이 반전으로 지켜진다는 것과, 원 위에 중심에서 얼마든지 가까운 점이 있다는 것을 쓴다. 이 항목은 ∞ 를 두지 않고 중심을 뺀 집합의 상을 방정식으로 셈한다. 10.11 의 (a), (b), (c)가 (1), (2)와 (3), (4)에 해당한다."
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, B Inversive plane and circlines, 10.8 Exercise, p.76–77, 10.10 Exercise, p.77, 10.13, 10.14 Exercise, p.78; Hints, 10.8, 10.10, 10.13, 10.14, p.185"
    checked: original
    note: "10.8 은 원의 중심의 반전점이 옮긴 원의 중심이 아님을 보이라는 문제로 (4)의 (iii)이다. 힌트는 두 역수의 평균과 평균의 역수를 견준다. 10.10 은 접하는 두 원을 평행한 두 직선으로 옮기는 반전이 있음을 보이라는 문제이고, 힌트는 접점을 중심으로 반전하라고 한다. (6)의 (ii)이다. 10.13 과 10.14 는 서로 접하는 원들의 문제이고, 힌트는 두 원의 접점을 중심으로 반전해 평행한 두 직선으로 옮긴다."
  - ref: planetmath-geometry
    loc: "inversion of plane, Properties of inversion, 51K99-InversionOfPlane.tex:99–107"
    checked: original
    note: "중심을 지나는 직선과 지나지 않는 직선, 중심을 지나는 원과 지나지 않는 원의 네 경우를 증명 없이 적는다. 중심을 지나지 않는 원이 반전의 중심에 대한 중심 닮음으로 옮긴 원으로 간다는 것이 (4)의 (i)이다."
  - ref: mathlib4-euclidean-geometry
    loc: "image_inversion_perpBisector, image_inversion_sphere_dist_center, image_inversion_affineSubspace_of_mem, Mathlib/Geometry/Euclidean/Inversion/ImageHyperplane.lean:65, 77, 87"
    checked: original
    note: "중심 c 와 점 y 의 수직이등분선의 상이 y 의 반전점을 중심으로 하고 c 를 지나는 구면에서 c 를 뺀 것이라는 정리와 그 역, 중심을 지나는 부분공간의 상이 자기 자신이라는 정리이다. 차례로 (2), (3), (1)에 해당한다. (2)의 원의 중심을 점 2Q − M 의 반전점으로 적은 것이 이 꼴이다."
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, E Angles after inversion, 10.26 Corollary, p.82"
    checked: original
    note: "P 와 Q 가 원 Γ 에 대하여 서로 반전점이면, 다른 원에 대하여 반전한 점들도 반전한 도형에 대하여 서로 반전점이라는 따름정리이다. (4)의 (iii)에서 옮긴 원의 중심을 두 번 반전한 점으로 적은 식과 관련된다. 출처의 평면에서는 중심의 반전점이 ∞ 이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
원에 대한 반전 $\operatorname{Inv}_{M,R}$과 반전점은 [[inversion-in-a-circle|원에 대한 반전]], 직선, 원, 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 수직과 수선의 발은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]], 중심 닮음 $\operatorname{dil}$은 [[similarity-of-the-plane|평면의 닮음사상]], 접선과 원의 안쪽, 바깥쪽은 [[line-and-circle|직선과 원, 접선]], 접하는 두 원은 [[two-circles|두 원의 위치 관계]], 방멱 $\operatorname{pw}$는 [[power-of-a-point|점의 원에 대한 방멱]]의 것이다. 같은 직선도 자기 자신과 평행하다고 한다.

반전의 중심 $M$과 반지름 $R$을 정해 두고, $M$이 아닌 점 $Z$의 반전점을 $Z' = \operatorname{Inv}_{M,R}(Z)$로 쓴다. $\mathbb{C} - \{M\}$의 부분집합 $A$의 **상**은 $A$의 점의 반전점 전체의 집합이다.

다음이 성립한다. $\ell$은 직선이고, $\Gamma$는 중심이 $K$이고 반지름이 $r$인 원이다.

1. ($M$을 지나는 직선) $\ell$이 $M$을 지나면 $\ell - \{M\}$의 상은 $\ell - \{M\}$이다.
2. (**$M$을 지나지 않는 직선**) $\ell$이 $M$을 지나지 않는다고 하고, $Q$를 $M$에서 $\ell$에 내린 수선의 발이라 하자. $\ell$의 상은 중심이 $\frac{1}{2}(M + Q')$이고 반지름이 $\frac{1}{2}|Q' - M| = \dfrac{R^2}{2|Q - M|}$인 원에서 $M$을 뺀 것이다. 이 원은 $M$과 $Q'$을 지름의 양 끝으로 하고, 중심은 $2Q - M$의 반전점이며, $M$에서의 접선은 $\ell$과 평행하다.
3. (**$M$을 지나는 원**) $\Gamma$가 $M$을 지나면 $\Gamma - \{M\}$의 상은 직선
   $$
   \begin{aligned}
   \Bigl\{Z :\ &\operatorname{dot}(K - M, Z - M) \\
   &= \frac{R^2}{2}\Bigr\}
   \end{aligned}
   $$
   이다. 이 직선은 $M$을 지나지 않고, 직선 $MK$에 수직이며, 지름의 $M$이 아닌 끝 $2K - M$의 반전점을 지난다. 또 $M$에서의 $\Gamma$의 접선과 평행하다.
4. (**$M$을 지나지 않는 원**) $\Gamma$가 $M$을 지나지 않는다고 하고 $p = \operatorname{pw}_\Gamma(M) = |K - M|^2 - r^2$으로 두자. $p \ne 0$이다.
   - (i) $\Gamma$의 상은 원 $\Gamma' = \operatorname{dil}_{M,R^2/p}(\Gamma)$이다. $\Gamma'$의 중심은 $M + \dfrac{R^2}{p}(K - M)$, 반지름은 $\dfrac{R^2r}{|p|}$이다. $\Gamma'$도 $M$을 지나지 않고 $\operatorname{pw}_{\Gamma'}(M) = R^4/p$이다.
   - (ii) (안쪽과 바깥쪽) $Z \ne M$이면
     $$
     \begin{aligned}
     &\operatorname{pw}_{\Gamma'}(Z') \\
     &\quad = \frac{R^4}{p\,|Z - M|^2}\operatorname{pw}_\Gamma(Z)
     \end{aligned}
     $$
     이다. 따라서 $M$이 $\Gamma$의 바깥쪽에 있으면 $\Gamma$의 안쪽의 점은 $\Gamma'$의 안쪽으로, 바깥쪽의 $M$이 아닌 점은 바깥쪽으로 간다. $M$이 $\Gamma$의 안쪽에 있으면 안쪽의 $M$이 아닌 점은 $\Gamma'$의 바깥쪽으로, 바깥쪽의 점은 안쪽으로 간다.
   - (iii) (**중심은 중심으로 가지 않는다**) $K = M$이면 $\Gamma'$은 중심이 $M$이고 반지름이 $R^2/r$인 원이다. $K \ne M$이면 $\Gamma'$의 중심은 $M$을 먼저 $\Gamma$에 대하여 반전한 점의 반전점, 곧 $\operatorname{Inv}_{M,R}(\operatorname{Inv}_{K,r}(M))$이고, $K$의 반전점 $K'$과 다르다.
5. (**반전한 도형과 만나는 점**) $S$가 직선이거나 원이면, $S' - \{M\}$이 $S - \{M\}$의 상인 직선이나 원 $S'$이 정확히 하나 있다. $S'$을 $S$를 **반전한 도형**이라 하자. $S'$을 반전한 도형은 $S$이다. $S'$이 직선인 것은 정확히 $S$가 $M$을 지날 때이고, $S'$이 $M$을 지나는 것은 정확히 $S$가 직선일 때이다. $S$, $T$가 각각 직선이거나 원이면, $M$이 아닌 점 $X$가 $S$와 $T$에 함께 속하는 것은 정확히 $X'$이 $S'$과 $T'$에 함께 속할 때이다.
6. (**접하는 도형**) $S$, $T$가 각각 직선이거나 원이고 $S \ne T$라 하자. 원과 직선, 또는 두 원이 접한다는 것은 정확히 한 점에서 만난다는 뜻이다.
   - (i) $S$와 $T$가 $M$을 함께 지나지 않고 둘 다 직선은 아니라고 하자. 이때 $S'$과 $T'$도 $M$을 함께 지나지 않고 둘 다 직선은 아니다. $S$와 $T$가 점 $X$에서 접하는 것은 정확히 $S'$과 $T'$이 점 $X'$에서 접할 때이다.
   - (ii) $S$와 $T$가 $M$을 함께 지나고 둘 다 직선은 아니라고 하자. $S$와 $T$가 $M$에서 접하는 것은 정확히 $S'$과 $T'$이 서로 다른 평행한 두 직선일 때이다.
   - (iii) $S$와 $T$가 직선이고 $M$을 함께 지나지 않는다고 하자. $S$와 $T$가 평행한 것은 정확히 $S'$과 $T'$이 $M$에서 접할 때이다.
:::

:::english
Inversion in a circle $\operatorname{Inv}_{M,R}$ and inverse points are as in "Inversion in a Circle", lines and circles with their centres and radii as in "Lines and Circles Through Two Points", $\operatorname{dot}$ as in "The Dot and Cross Forms of Two Complex Numbers", perpendicular lines and feet as in "Perpendicular Lines and Feet of Perpendiculars", parallel lines as in "Parallel Lines and Alternate Angles", the homotheties $\operatorname{dil}$ as in "Similarities of the Plane", tangents and the interior and exterior of a circle as in "Lines, Circles and Tangents", tangent circles as in "The Relative Position of Two Circles", and the power $\operatorname{pw}$ as in "The Power of a Point". A line is also called parallel to itself.

Fix the centre $M$ and the radius $R$ of the inversion, and write $Z' = \operatorname{Inv}_{M,R}(Z)$ for the inverse point of a point $Z$ other than $M$. The **image** of a subset $A$ of $\mathbb{C} - \{M\}$ is the set of all inverse points of points of $A$.

The following hold. Here $\ell$ is a line, and $\Gamma$ is the circle with centre $K$ and radius $r$.

1. (Lines through $M$) If $\ell$ passes through $M$, the image of $\ell - \{M\}$ is $\ell - \{M\}$.
2. (**Lines not through $M$**) Suppose $\ell$ does not pass through $M$, and let $Q$ be the foot of the perpendicular from $M$ to $\ell$. The image of $\ell$ is the circle with centre $\frac{1}{2}(M + Q')$ and radius $\frac{1}{2}|Q' - M| = \dfrac{R^2}{2|Q - M|}$ with $M$ removed. The points $M$ and $Q'$ are the ends of a diameter of this circle, its centre is the inverse point of $2Q - M$, and its tangent at $M$ is parallel to $\ell$.
3. (**Circles through $M$**) If $\Gamma$ passes through $M$, the image of $\Gamma - \{M\}$ is the line
   $$
   \begin{aligned}
   \Bigl\{Z :\ &\operatorname{dot}(K - M, Z - M) \\
   &= \frac{R^2}{2}\Bigr\}
   \end{aligned}.
   $$
   This line does not pass through $M$, is perpendicular to the line $MK$, and passes through the inverse point of $2K - M$, the end other than $M$ of the diameter. It is parallel to the tangent of $\Gamma$ at $M$.
4. (**Circles not through $M$**) Suppose $\Gamma$ does not pass through $M$, and put $p = \operatorname{pw}_\Gamma(M) = |K - M|^2 - r^2$. Then $p \ne 0$.
   - (i) The image of $\Gamma$ is the circle $\Gamma' = \operatorname{dil}_{M,R^2/p}(\Gamma)$. The centre of $\Gamma'$ is $M + \dfrac{R^2}{p}(K - M)$ and its radius is $\dfrac{R^2r}{|p|}$. The circle $\Gamma'$ does not pass through $M$ either, and $\operatorname{pw}_{\Gamma'}(M) = R^4/p$.
   - (ii) (Interior and exterior) If $Z \ne M$, then
     $$
     \begin{aligned}
     &\operatorname{pw}_{\Gamma'}(Z') \\
     &\quad = \frac{R^4}{p\,|Z - M|^2}\operatorname{pw}_\Gamma(Z)
     \end{aligned}.
     $$
     Hence if $M$ is in the exterior of $\Gamma$, points in the interior of $\Gamma$ go to the interior of $\Gamma'$ and points of the exterior other than $M$ go to the exterior. If $M$ is in the interior of $\Gamma$, points of the interior other than $M$ go to the exterior of $\Gamma'$ and points of the exterior go to the interior.
   - (iii) (**The centre does not go to the centre**) If $K = M$, then $\Gamma'$ is the circle with centre $M$ and radius $R^2/r$. If $K \ne M$, the centre of $\Gamma'$ is obtained by inverting $M$ first in $\Gamma$ and then taking the inverse point, that is, it is $\operatorname{Inv}_{M,R}(\operatorname{Inv}_{K,r}(M))$, and it is different from the inverse point $K'$ of $K$.
5. (**The inverted figure and common points**) If $S$ is a line or a circle, there is exactly one line or circle $S'$ such that $S' - \{M\}$ is the image of $S - \{M\}$. Call $S'$ the **inverted figure** of $S$. The inverted figure of $S'$ is $S$. The figure $S'$ is a line exactly when $S$ passes through $M$, and $S'$ passes through $M$ exactly when $S$ is a line. If each of $S$, $T$ is a line or a circle, a point $X$ other than $M$ belongs to both $S$ and $T$ exactly when $X'$ belongs to both $S'$ and $T'$.
6. (**Tangent figures**) Let each of $S$, $T$ be a line or a circle, and let $S \ne T$. That a circle and a line, or two circles, are tangent means that they meet in exactly one point.
   - (i) Suppose $S$ and $T$ do not both pass through $M$ and are not both lines. Then $S'$ and $T'$ also do not both pass through $M$ and are not both lines. The figures $S$ and $T$ are tangent at a point $X$ exactly when $S'$ and $T'$ are tangent at the point $X'$.
   - (ii) Suppose $S$ and $T$ both pass through $M$ and are not both lines. They are tangent at $M$ exactly when $S'$ and $T'$ are two different parallel lines.
   - (iii) Suppose $S$ and $T$ are lines that do not both pass through $M$. They are parallel exactly when $S'$ and $T'$ are tangent at $M$.
:::

## 직관

직선 하나를 멀찍이 두고 반전해 봅시다. 직선의 점 가운데 중심 $M$에 가장 가까운 점은 수선의 발 $Q$이므로, 반전점 가운데 $M$에서 가장 먼 점은 $Q'$입니다. 직선을 따라 양쪽으로 멀리 갈수록 반전점은 $M$으로 다가오지만 $M$에 닿지는 않습니다. 그 자취가 $M$과 $Q'$을 지름의 양 끝으로 하는 원에서 $M$ 하나를 뺀 것입니다. 반전을 두 번 하면 제자리이므로, 거꾸로 $M$을 지나는 원은 직선으로 펴집니다.

$M$을 지나지 않는 원은 원으로 갑니다. 게다가 그 원은 처음 원을 $M$을 중심으로 늘이거나 줄인 것입니다($M$이 원의 안쪽에 있으면 $M$에 대하여 반대쪽으로 뒤집기도 합니다). 이상하게 들릴 수 있습니다. 반전은 점마다 다른 배율로 옮기는데 어떻게 한 배율로 늘인 원이 나올까요? $M$에서 그은 직선이 원과 두 점 $X$, $Y$에서 만나면 두 거리의 곱은 직선과 관계없이 일정합니다(방멱). 그래서 $X$의 반전점은 $X$를 늘인 점이 아니라 상대편 $Y$를 일정한 배율로 늘인 점입니다. 원 전체로 보면 같은 원이지만 점은 앞뒤가 바뀌어 옮겨집니다. 원의 중심이 새 원의 중심으로 가지 않는 것도 이 때문입니다.

이 정리가 쓸모 있는 까닭은 어려운 원을 쉬운 직선으로 바꾸어 주기 때문입니다. 두 원이 한 점에서 접하면 그 점을 중심으로 반전해 보세요. 두 원은 나란한 두 직선이 됩니다. 나란한 두 직선에 함께 접하는 원은 모두 크기가 같고 가운데에 한 줄로 늘어서므로 다루기가 훨씬 쉽습니다.

:::figure{name="inversion-of-lines-and-circles" alt="반지름이 2인 점선 원이 반전의 원이다. 위에서는 직선 x = 1이 M을 지나는 중심 2, 반지름 2인 원으로 간다. 아래에서는 중심 3, 반지름 1인 파랑 원이 중심 1.5, 반지름 0.5인 주황 원으로 간다."}
$M = 0$, $R = 2$인 반전입니다. 위에서는 $q$를 바꾸어 직선 $x = q$를, 아래에서는 중심 $k$와 반지름 $r$을 바꾸어 원 $\Gamma$를 옮깁니다. $k = r$이면 $\Gamma$가 $M$을 지나 상이 직선이 됩니다. 옅은 주황은 $\Gamma$의 안쪽이 가는 곳이고, $M$이 $\Gamma$의 안쪽에 들어오면 $\Gamma'$의 바깥쪽으로 바뀝니다. 적은 값은 소수 둘째 자리까지 반올림했습니다.
:::

## 증명

:::idea
$z = Z - M$으로 두면 직선과 원의 식은 모두 $|z|^2$, $\operatorname{dot}(k, z)$, 상수로 되어 있다. 반전점 $z' = \frac{R^2}{|z|^2}z$에서는 $|z'|^2 = \frac{R^4}{|z|^2}$, $\operatorname{dot}(k, z') = \frac{R^2}{|z|^2}\operatorname{dot}(k, z)$이므로, 식에 $\frac{1}{|z|^2}$을 곱하면 $|z|^2$의 계수와 상수가 자리를 바꾼다.
:::

:::hint[(2)]
$\ell$의 식은 $\operatorname{dot}(q, z) = |q|^2$이다. 여기서 $q = Q - M$이다.
:::

:::hint[(6)]
(5)에 의해 $M$이 아닌 공통점의 개수는 바뀌지 않는다. $M$이 공통점인지만 따로 본다.
:::

:::proof
아래에서 "반전 (1)" 등은 [[inversion-in-a-circle|원에 대한 반전]], "꼴 (6)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "직선 (3)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "원 (1)" 등은 [[line-and-circle|직선과 원, 접선]], "두 원 (3)" 등은 [[two-circles|두 원의 위치 관계]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

$Z \ne M$일 때 $z = Z - M$, $z' = Z' - M$으로 두면 $z' = \frac{R^2}{|z|^2}z$이고, 모든 복소수 $c$에서
$$
\begin{aligned}
|z'|^2 &= \frac{R^4}{|z|^2}, \\
\operatorname{dot}(c, z') &= \frac{R^2}{|z|^2}\operatorname{dot}(c, z)
\end{aligned}
$$
이다. 이 두 식을 (가)라 하자. 또 $A$와 $B$가 $\mathbb{C} - \{M\}$의 부분집합이고, $M$이 아닌 모든 점 $Z$에 대하여 $Z \in A$인 것이 정확히 $Z' \in B$일 때라면 $A$의 상은 $B$이다. 반전이 $\mathbb{C} - \{M\}$에서 자기 자신으로 가는 전단사이기 때문이다(반전 (2)). 이 말을 (나)라 하자.

**1의 증명.** $Z$가 $\ell$의 $M$이 아닌 점이면 $Z'$은 반직선 $MZ$ 위에 있고 $M$이 아니므로 $\ell - \{M\}$에 속한다. $Z'$이 $\ell - \{M\}$에 속하면 같은 까닭으로 $Z = (Z')'$도 그렇다. (나)를 쓴다.

**2의 증명.** $q = Q - M$이라 하자. $\ell$이 $M$을 지나지 않으므로 $q \ne 0$이다. $d$를 $\ell$의 방향이라 하면 $\operatorname{dot}(d, q) = 0$이므로 $d$는 $iq$의 $0$이 아닌 실수배이다(꼴 (5)). $\{Z : \operatorname{dot}(q, Z - M) = |q|^2\}$은 $Q$를 지나고 방향이 $iq$인 직선이므로(직선 (3)) $\ell$이다. $q' = Q' - M = \frac{R^2}{|q|^2}q$라 하자. $Z \ne M$일 때 (가)에 의해 다음 말들은 서로 동치이다.
$$
\begin{gathered}
\operatorname{dot}(q, z) = |q|^2, \\
\frac{|z|^2}{R^2}\operatorname{dot}(q, z') = |q|^2, \\
\operatorname{dot}(q', z') = |z'|^2, \\
\bigl|z' - \tfrac{1}{2}q'\bigr|^2 = \tfrac{1}{4}|q'|^2
\end{gathered}
$$
셋째 줄은 둘째 줄에 $\frac{R^4}{|z|^2|q|^2}$을 곱한 것이고, 넷째 줄은 꼴 (6)으로 펼친 것이다. (나)에 의해 $\ell$의 상은 중심이 $M + \frac{1}{2}q' = \frac{1}{2}(M + Q')$이고 반지름이 $\frac{1}{2}|q'| = \frac{R^2}{2|q|}$인 원에서 $M$을 뺀 것이다. $M$과 $Q'$은 이 원의 점이고 중심은 두 점의 중점이므로 두 점은 지름의 양 끝이다. $2Q - M = M + 2q$의 반전점은 $M + \frac{R^2}{4|q|^2} \cdot 2q = M + \frac{1}{2}q'$으로 중심이다. $M$에서의 접선은 $M$과 중심을 지나는 직선에 수직이므로(원 (2)) $iq$를 방향으로 갖고, $\ell$과 평행하다.

**3의 증명.** $k = K - M$이라 하자. $M$이 $\Gamma$ 위에 있으므로 $|k| = r > 0$이다. $Z \ne M$이 $\Gamma$ 위에 있는 것은 $|z - k|^2 = |k|^2$, 곧 $|z|^2 = 2\operatorname{dot}(k, z)$라는 말이고, (가)에 의해 $\operatorname{dot}(k, z') = \frac{R^2}{2}$이라는 말이다. $z' = 0$은 이 식을 만족하지 않으므로 $\{Z : \operatorname{dot}(k, Z - M) = \frac{R^2}{2}\}$은 $M$을 지나지 않는다. (나)에 의해 이것이 $\Gamma - \{M\}$의 상이다. 이것은 방향이 $ik$인 직선이므로(직선 (3)) 직선 $MK$에 수직이다. $M$에서의 접선도 직선 $MK$에 수직이므로 방향이 $ik$이고, 두 직선은 평행하다. $2K - M = M + 2k$는 $\Gamma$의 $M$이 아닌 점이므로 그 반전점은 이 직선 위에 있다.

**4의 증명.** $k = K - M$이라 하자. $M$이 $\Gamma$ 위에 있지 않으므로 $|k| \ne r$이고 $p \ne 0$이다. $c = \frac{R^2}{p}k$, $s = \frac{R^2r}{|p|}$로 두고 중심이 $M + c$이고 반지름이 $s$인 원을 $\Gamma'$이라 하자. [[similarity-of-the-plane|평면의 닮음사상]]의 (3)의 (iii)과 (7)의 (i)에 의해 $\Gamma' = \operatorname{dil}_{M,R^2/p}(\Gamma)$이다. 또
$$
\begin{aligned}
\operatorname{pw}_{\Gamma'}(M) &= |c|^2 - s^2 \\
&= \frac{R^4(|k|^2 - r^2)}{p^2} = \frac{R^4}{p}
\end{aligned}
$$
이다. 이 수는 $0$이 아니므로 $\Gamma'$은 $M$을 지나지 않는다. $Z \ne M$이면 꼴 (6)에 의해 $\operatorname{pw}_\Gamma(Z) = |z - k|^2 - r^2 = |z|^2 - 2\operatorname{dot}(k, z) + p$이고, 같은 식을 $\Gamma'$에 쓰면 (가)에 의해
$$
\begin{aligned}
&\operatorname{pw}_{\Gamma'}(Z') \\
&\ = |z'|^2 - 2\operatorname{dot}(c, z') + \frac{R^4}{p} \\
&\ = \frac{R^4}{|z|^2} - \frac{2R^4\operatorname{dot}(k, z)}{p\,|z|^2} + \frac{R^4}{p} \\
&\ = \frac{R^4}{p\,|z|^2}\bigl(p - 2\operatorname{dot}(k, z) + |z|^2\bigr) \\
&\ = \frac{R^4}{p\,|z|^2}\operatorname{pw}_\Gamma(Z)
\end{aligned}
$$
이다. 이것이 (ii)의 식이다. 방멱이 $0$인 것은 정확히 원 위에 있을 때이므로 $Z \in \Gamma$인 것은 정확히 $Z' \in \Gamma'$일 때이고, (나)에 의해 (i)이 성립한다. $M$이 $\Gamma$의 바깥쪽에 있으면 $p > 0$이어서 두 방멱의 부호가 같고, 안쪽에 있으면 $p < 0$이어서 부호가 반대이다. 방멱은 안쪽에서 음수, 바깥쪽에서 양수이므로([[power-of-a-point|점의 원에 대한 방멱]]의 (1)) (ii)가 성립한다.

(iii) $K = M$이면 $k = 0$, $p = -r^2$이므로 중심은 $M$, 반지름은 $R^2r/r^2 = R^2/r$이다. $K \ne M$이라 하자. $M - K = -k$이므로
$$
\begin{aligned}
\operatorname{Inv}_{K,r}(M) &= K - \frac{r^2}{|k|^2}k \\
&= M + \frac{p}{|k|^2}k
\end{aligned}
$$
이다. $p \ne 0$이므로 이 점은 $M$이 아니다. $y = \frac{p}{|k|^2}k$라 하면 $|y|^2 = \frac{p^2}{|k|^2}$이므로 이 점의 반전점은 $M + \frac{R^2|k|^2}{p^2} \cdot \frac{p}{|k|^2}k = M + \frac{R^2}{p}k$, 곧 $\Gamma'$의 중심이다. 한편 $K' = M + \frac{R^2}{|k|^2}k$이고, $r > 0$이어서 $p = |k|^2 - r^2 \ne |k|^2$이므로 두 점은 다르다.

**5의 증명.** 그런 $S'$이 있다는 것은 (1)–(4)이다. 서로 다른 두 직선은 많아야 한 점, 직선과 원, 서로 다른 두 원은 많아야 두 점에서 만나고(직선 (4), 원 (1), 두 원 (3)), 직선과 원은 $M$을 빼도 점을 셋 이상 가지므로 $S'$은 하나뿐이다. 반전을 두 번 하면 제자리이므로 $S' - \{M\}$의 상은 $S - \{M\}$이고, 따라서 $S'$을 반전한 도형은 $S$이다. (1)–(4)에서 $S'$이 직선인 것은 $S$가 $M$을 지나는 (1)과 (3)의 경우이고, $S'$이 $M$을 지나는 것은 $S$가 직선인 (1)과 (2)의 경우이다. 직선은 원이 아니므로([[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 (4)) 네 경우는 겹치지 않는다. $X \ne M$이면 $X \in S$인 것은 정확히 $X' \in S'$일 때이고 $T$에서도 그러므로 마지막 말이 성립한다.

**6의 증명.** $S \ne T$이므로 (5)에 의해 $S' \ne T'$이다.

(i) (5)에 의해 $S'$과 $T'$이 $M$을 함께 지나는 것은 $S$와 $T$가 둘 다 직선이라는 말이고, $S'$과 $T'$이 둘 다 직선인 것은 $S$와 $T$가 $M$을 함께 지난다는 말이다. 그러므로 $S'$과 $T'$도 가정을 만족하고, $M$은 $S$와 $T$의 공통점도 $S'$과 $T'$의 공통점도 아니다. (5)에 의해 $S$와 $T$의 공통점 전체는 반전으로 $S'$과 $T'$의 공통점 전체와 하나씩 짝지어진다. 한쪽의 공통점이 $X$ 하나뿐인 것은 정확히 다른 쪽의 공통점이 $X'$ 하나뿐일 때이다.

(ii) $S'$과 $T'$은 (5)에 의해 서로 다른 두 직선이고, 둘 다 $M$을 지나지는 않는다. $S$와 $T$가 $M$에서 접하는 것은 $M$이 아닌 공통점이 없다는 말이고, (5)에 의해 $S'$과 $T'$에 $M$이 아닌 공통점이 없다는 말이다. $M$은 $S'$과 $T'$의 공통점이 아니므로 이것은 두 직선이 만나지 않는다는 말이고, 서로 다른 두 직선에서는 평행하다는 말이다([[parallel-lines-and-transversals|평행선과 엇각]]의 (1)).

(iii) (5)에 의해 $S'$과 $T'$은 $M$을 함께 지나고, $S$와 $T$가 $M$을 함께 지나지 않으므로 둘 다 직선은 아니다. $S'$과 $T'$에 (ii)를 쓴다. 이 둘을 반전한 도형은 $S$와 $T$이다.
:::

## 예시와 반례

:::example[원 |Z| = 2 에 대하여 직선 x = 1 을 반전하기]
$M = 0$, $R = 2$이고 $M$에서 직선 $x = 1$에 내린 수선의 발은 $Q = 1$입니다. $Q' = 4$이므로 직선은 $0$과 $4$를 지름의 양 끝으로 하는 원, 곧 중심이 $2$이고 반지름이 $2$인 원에서 $0$을 뺀 것으로 갑니다. 직선의 점 $1 + i$의 반전점은 $2 + 2i$이고, 중심 $2$에서 거리가 $2$이므로 실제로 이 원 위에 있습니다.
:::

:::example[원 |Z| = 2 에 대하여 두 원을 반전하기]
중심이 $3$이고 반지름이 $1$인 원은 $0$을 바깥쪽에 둡니다. $p = 9 - 1 = 8$이므로 상은 중심이 $\frac{4}{8} \cdot 3 = \frac{3}{2}$, 반지름이 $\frac{4}{8} = \frac{1}{2}$인 원입니다. 처음 원의 지름의 양 끝 $2$, $4$가 $2$, $1$로 가는 것과 맞습니다. 처음 원의 중심 $3$은 $\frac{4}{3}$으로 가는데, 이것은 새 중심 $\frac{3}{2}$이 아닙니다.

중심이 $1$이고 반지름이 $2$인 원은 $0$을 안쪽에 둡니다. $p = 1 - 4 = -3$이므로 상은 중심이 $-\frac{4}{3}$, 반지름이 $\frac{8}{3}$인 원입니다. 지름의 양 끝 $-1$, $3$은 $-4$, $\frac{4}{3}$로 갑니다.
:::

:::example[삼각형 0, 14, 5 + 12i 의 세 꼭짓점을 지나는 원]
세 꼭짓점을 지나는 원의 중심은 $7 + \frac{33}{8}i$입니다. 세 점까지의 거리가 모두 $\frac{65}{8}$이기 때문입니다. 이 원은 $0$을 지나므로 $\operatorname{Inv}_{0,13}$으로 옮기면 직선이 됩니다. (3)의 식은 $7x + \frac{33}{8}y = \frac{169}{2}$입니다. $14$의 반전점 $\frac{169}{14}$에서는 $7 \cdot \frac{169}{14} = \frac{169}{2}$이고, 제자리에 있는 $5 + 12i$에서는 $35 + \frac{99}{2} = \frac{169}{2}$여서 두 점이 모두 이 직선 위에 있습니다.
:::

:::example[0 에서 접하는 두 원]
중심이 $1$, $-1$이고 반지름이 모두 $1$인 두 원은 $0$에서 접합니다. $\operatorname{Inv}_{0,2}$로 옮기면 (3)에 의해 직선 $x = 2$와 직선 $x = -2$가 되고, 두 직선은 평행합니다. 두 원의 $0$에서의 접선인 세로축은 $0$을 지나는 직선이므로 제자리에 있고, 역시 두 직선과 평행합니다.
:::

:::counterexample[접하는 두 원이 접하지 않는 두 도형으로 가는 예]
접하는 두 원의 상이 늘 접한다고 할 수는 없습니다. 바로 앞의 예에서 두 원은 접하지만 상은 만나지 않는 두 직선입니다. 접점이 반전의 중심이어서 만나는 점이 사라졌기 때문이고, (6)의 (i)은 이 경우를 가정에서 뺍니다.
:::

## 확인 질문

:::check[평행한 두 직선 $x = 1$과 $x = 2$를 $\operatorname{Inv}_{0,2}$로 옮기면 무엇이 되는가?]
$x = 1$은 중심이 $2$이고 반지름이 $2$인 원으로, $x = 2$는 중심이 $1$이고 반지름이 $1$인 원으로 갑니다(두 원에서 모두 $0$은 뺍니다). 두 원은 $0$에서 안에서 접합니다. 중심 사이의 거리 $1$이 반지름의 차 $2 - 1$과 같습니다. (6)의 (iii)의 경우입니다.
:::

:::check[중심이 같은 두 원을 반전하면 늘 중심이 같은 두 원이 되는가?]
그렇지 않습니다. 중심이 $3$이고 반지름이 $1$, $2$인 두 원을 $\operatorname{Inv}_{0,2}$로 옮기면, $p$가 차례로 $8$, $5$이므로 새 중심은 $\frac{3}{2}$과 $\frac{12}{5}$입니다. 새 중심의 식에 $p$가 들어 있고 $p$는 반지름에 따라 달라집니다. 반전의 중심이 두 원의 중심과 같을 때에는 새 원도 모두 그 점을 중심으로 합니다.
:::
