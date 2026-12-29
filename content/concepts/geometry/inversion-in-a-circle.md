---
title: 원에 대한 반전
title_en: Inversion in a Circle
aliases: [반전, 반전점, 반전의 중심, 반전의 반지름, 원에 대한 대칭점, 평면의 반전, inversion, inverse point, centre of inversion, circle of inversion, reflection in a circle]
kind: definition
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "원의 중심이 아닌 점을, 중심에서 그 점을 향한 반직선 위에서 중심까지의 두 거리의 곱이 반지름의 제곱이 되는 점으로 옮기는 함수를 정의한다. 원 위의 점은 그대로 있고 안쪽과 바깥쪽이 맞바뀌며, 두 번 하면 제자리로 돌아온다. 옮긴 두 점 사이의 거리의 식과 닮은 삼각형, 접선으로 점을 찾는 법, 중심이 같은 두 반전의 합성을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, injective-surjective-bijective, inverse-function, function-composition, complex-field, complex-conjugate, modulus-of-complex-number, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, angle-in-the-plane, perpendicular-lines-and-feet, similarity-of-the-plane, similar-triangles, line-and-circle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, 장 첫머리의 정의, 10.1 Exercise, p.73, 10.2 Lemma, p.73–74; Hints, 10.1, p.185"
    checked: original
    note: "정의와 (2)의 고정점, 안쪽과 바깥쪽의 맞바꿈, 두 번 하면 제자리라는 것은 정의 바로 뒤의 문장들에 있다. 출처도 중심의 상을 정하지 않는다. 10.1 은 바깥의 점에서 그은 접선의 접점에서 내린 수선의 발이 반전점이라는 (5)의 첫 문장이고, 10.2 는 닮은 삼각형 (4)이다. 출처는 10.2 를 SAS 로 증명하고, 이 항목은 거리의 식 (3)과 SSS 로 증명한다."
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, A The cross-ratio, 10.6 Theorem (a), p.74–75"
    checked: original
    note: "네 점의 거리의 비 AB·CD/(BC·DA)가 반전으로 바뀌지 않는다는 정리이다. (3)의 거리의 식을 네 번 쓰면 나온다. 둘째 확인 질문과 같은 내용이다."
  - ref: planetmath-geometry
    loc: "inversion of plane, 51K99-InversionOfPlane.tex:56–97, 101"
    checked: original
    note: "정의와, 접선으로 반전점을 찾는 그림과 닮은 삼각형으로 하는 설명이 있다. 원점이 중심일 때의 좌표식은 분자가 rx, ry 로 적혀 있는데, 앞 문단의 정의대로 셈하면 r²x, r²y 이다. 중심이 0 이고 반지름이 1 인 원에 대한 반전을 f(z) = 1/z 이라고 적은 것도 정의대로 셈하면 켤레의 역수이다."
  - ref: planetmath-geometry
    loc: "compass and straightedge construction of inverse point, 51K99-CompassAndStraightedgeConstructionOfInversePoint.tex:32–251"
    checked: original
    note: "안쪽의 점과 바깥쪽의 점으로 나누어 자와 컴퍼스로 반전점을 찾는 차례를 적는다. 바깥쪽의 점은 접점에서 수선을 내려 찾는다. 안쪽의 점은 그 점을 지나는 수선이 원과 만나는 점 T 를 잡고 T 에서의 접선을 긋는데, 수선과 접선을 모두 선분의 수직이등분선으로 그린다. 두 경우 모두 (5)와 같은 점을 찾는 차례이다."
  - ref: mathlib4-euclidean-geometry
    loc: "inversion, inversion_mul, inversion_of_mem_sphere, dist_inversion_center, inversion_inversion, dist_inversion_inversion, Mathlib/Geometry/Euclidean/Inversion/Basic.lean:45, 74, 90, 95, 110, 155; polar, mem_orthRadius_iff_mem_polar_of_mem, Mathlib/Geometry/Euclidean/Sphere/PolePolar.lean:49, 126"
    checked: original
    note: "정의와, 중심까지의 거리의 식 (1), 원 위의 점은 그대로이고 두 번 하면 제자리라는 (2), 거리의 식 (3)의 형식 증명이다. inversion_mul 은 반지름을 a 배 하면 반전이 배율 a² 인 중심 닮음만큼 달라진다는 것으로 (6)과 같은 내용이다. 형식 증명에서는 중심의 상을 중심 자신으로 둔다. 둘째 파일의 polar 는 반전점을 지나고 중심에서 그 점으로 가는 방향에 수직인 부분공간이고, 구면의 점에서의 접선이 점 P 를 지나는 것은 그 점이 P 의 polar 에 속할 때라는 정리가 있다. (5)와 같은 관계이다."
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, 10.4, 10.5 Exercise, p.74; 18 Complex coordinates, H Elementary transformations, p.152–154, 18.16 Exercise, p.154; Hints, 10.4, 10.5, p.185, 18.16, p.193"
    checked: original
    note: "10.5 는 반전점을 자와 컴퍼스로 작도하라는 문제로 (5)와 관련된다. 10.4 는 삼각형의 꼭짓점들을 내접원에 대하여 반전하는 문제이고, 힌트는 (4)의 각의 식을 쓴다. 18장은 원점이 중심이고 반지름이 1 인 원에 대한 반전이 z 를 켤레의 역수로 보낸다는 것을 보이고, 18.16 은 모든 반전이 켤레와 일차분수변환의 합성임을 보이라는 문제이다. 이 항목의 정의식이 이 꼴이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 거리, 반직선은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 켤레 $\overline{z}$는 [[complex-conjugate|켤레복소수]], $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]], 원의 안쪽과 바깥쪽, 접선, 접점은 [[line-and-circle|직선과 원, 접선]], 닮음사상과 중심 닮음 $\operatorname{dil}$은 [[similarity-of-the-plane|평면의 닮음사상]], 세 점의 닮음과 닮음비는 [[similar-triangles|삼각형의 닮음 조건]]의 것이다.

**반전.** $\Omega$가 중심이 $M$이고 반지름이 $R$인 원이라 하자. $M$이 아닌 점 $Z$에 대하여
$$
\begin{aligned}
&\operatorname{Inv}_{M,R}(Z) \\
&\quad = M + \frac{R^2}{\overline{Z - M}} \\
&\quad = M + \frac{R^2}{|Z - M|^2}(Z - M)
\end{aligned}
$$
로 둔다. 두 식의 값은 같고 $M$이 아니다. 함수 $\operatorname{Inv}_{M,R} : \mathbb{C} - \{M\} \to \mathbb{C} - \{M\}$을 **원 $\Omega$에 대한 반전**(inversion in the circle $\Omega$)이라 하고, $M$을 **반전의 중심**, $R$을 **반전의 반지름**이라 한다. $\operatorname{Inv}_{M,R}(Z)$를 $Z$의 $\Omega$에 대한 **반전점**(inverse point)이라 한다. 중심 $M$의 반전점은 정의하지 않는다.

다음이 성립한다. $Z$, $W$는 $M$이 아닌 점이고 $Z' = \operatorname{Inv}_{M,R}(Z)$, $W' = \operatorname{Inv}_{M,R}(W)$이다.

1. (**반전점의 자리**) $Z'$은 반직선 $MZ$ 위에 있고
   $$
   |Z - M|\,|Z' - M| = R^2
   $$
   이다. 반직선 $MZ$의 점 $X$ 가운데 $|Z - M|\,|X - M| = R^2$인 것은 $Z'$ 하나뿐이다. 또 $\operatorname{dot}(Z - M, Z' - M) = R^2$이다.
2. (**두 번 하면 제자리**) $\operatorname{Inv}_{M,R}(Z') = Z$이다. 따라서 반전은 $\mathbb{C} - \{M\}$에서 자기 자신으로 가는 [[injective-surjective-bijective|전단사]]이고 그 [[inverse-function|역함수]]는 자기 자신이다. $Z' = Z$인 것은 정확히 $Z$가 $\Omega$ 위에 있을 때이다. $Z$가 $\Omega$의 안쪽에 있으면 $Z'$은 바깥쪽에 있고, $Z$가 바깥쪽에 있으면 $Z'$은 안쪽에 있다.
3. (**옮긴 두 점의 거리**)
   $$
   \begin{aligned}
   &Z' - W' \\
   &\quad = \frac{-R^2\,\overline{(Z - W)}}{\overline{(Z - M)(W - M)}}, \\
   &|Z' - W'| \\
   &\quad = \frac{R^2\,|Z - W|}{|Z - M|\,|W - M|}
   \end{aligned}
   $$
   이다.
4. (**닮은 삼각형**) $Z \ne W$이면 $(M, Z, W)$와 $(M, W', Z')$은 닮았고 닮음비는 $\dfrac{R^2}{|Z - M|\,|W - M|}$이다. 따라서
   $$
   \begin{aligned}
   \angle_Z(M, W) &= \angle_{W'}(M, Z'), \\
   \angle_W(M, Z) &= \angle_{Z'}(M, W')
   \end{aligned}
   $$
   이다. 여기서 $M$, $Z$, $W$는 한 직선 위에 있어도 된다.
5. (**접선으로 찾기**) $P$가 $\Omega$의 바깥쪽에 있고 $T_1$, $T_2$가 $P$를 지나는 두 접선의 접점이면, $\operatorname{Inv}_{M,R}(P)$는 직선 $MP$와 직선 $T_1T_2$가 만나는 점이고 $T_1$에서 직선 $MP$에 내린 수선의 발이다. $P$가 $\Omega$의 안쪽에 있고 $P \ne M$이면, $P$를 지나고 직선 $MP$에 수직인 직선은 $\Omega$와 정확히 두 점에서 만나고, 그 두 점에서의 $\Omega$의 접선은 $\operatorname{Inv}_{M,R}(P)$에서만 만난다.
6. (**중심이 같은 두 반전**) $S$가 양의 실수이면
   $$
   \begin{aligned}
   &\operatorname{Inv}_{M,R}(\operatorname{Inv}_{M,S}(Z)) \\
   &\quad = \operatorname{dil}_{M,R^2/S^2}(Z)
   \end{aligned}
   $$
   이다. 따라서 $\operatorname{Inv}_{M,R}(Z) = \operatorname{dil}_{M,R^2/S^2}(\operatorname{Inv}_{M,S}(Z))$이다.
7. (**닮음사상과 반전**) $f$가 닮음비가 $k$인 평면의 닮음사상이면
   $$
   \begin{aligned}
   &f(\operatorname{Inv}_{M,R}(Z)) \\
   &\quad = \operatorname{Inv}_{f(M),kR}(f(Z))
   \end{aligned}
   $$
   이다.
:::

:::english
Points of the plane, distances and rays are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", the conjugate $\overline{z}$ as in "Complex Conjugate", $\operatorname{dot}$ as in "The Dot and Cross Forms of Two Complex Numbers", the angle $\angle$ as in "Angles in the Plane", the interior and exterior of a circle, tangents and points of tangency as in "Lines, Circles and Tangents", similarities and the homotheties $\operatorname{dil}$ as in "Similarities of the Plane", and similarity of triples with its ratio as in "Similar Triangles".

**Inversion.** Let $\Omega$ be the circle with centre $M$ and radius $R$. For a point $Z$ other than $M$ put
$$
\begin{aligned}
&\operatorname{Inv}_{M,R}(Z) \\
&\quad = M + \frac{R^2}{\overline{Z - M}} \\
&\quad = M + \frac{R^2}{|Z - M|^2}(Z - M).
\end{aligned}
$$
The two expressions are equal, and their value is not $M$. The function $\operatorname{Inv}_{M,R} : \mathbb{C} - \{M\} \to \mathbb{C} - \{M\}$ is called the **inversion in the circle $\Omega$**, $M$ is the **centre of inversion** and $R$ the **radius of inversion**. The point $\operatorname{Inv}_{M,R}(Z)$ is the **inverse point** of $Z$ with respect to $\Omega$. The inverse point of the centre $M$ is not defined.

The following hold. Here $Z$, $W$ are points other than $M$, and $Z' = \operatorname{Inv}_{M,R}(Z)$, $W' = \operatorname{Inv}_{M,R}(W)$.

1. (**The place of the inverse point**) $Z'$ is on the ray $MZ$ and
   $$
   |Z - M|\,|Z' - M| = R^2.
   $$
   Among the points $X$ of the ray $MZ$, only $Z'$ satisfies $|Z - M|\,|X - M| = R^2$. Also $\operatorname{dot}(Z - M, Z' - M) = R^2$.
2. (**Twice is the identity**) $\operatorname{Inv}_{M,R}(Z') = Z$. Hence inversion is a bijection of $\mathbb{C} - \{M\}$ onto itself and is its own inverse function. We have $Z' = Z$ exactly when $Z$ is on $\Omega$. If $Z$ is in the interior of $\Omega$ then $Z'$ is in the exterior, and if $Z$ is in the exterior then $Z'$ is in the interior.
3. (**The distance between two inverse points**)
   $$
   \begin{aligned}
   &Z' - W' \\
   &\quad = \frac{-R^2\,\overline{(Z - W)}}{\overline{(Z - M)(W - M)}}, \\
   &|Z' - W'| \\
   &\quad = \frac{R^2\,|Z - W|}{|Z - M|\,|W - M|}.
   \end{aligned}
   $$
4. (**Similar triangles**) If $Z \ne W$, then $(M, Z, W)$ and $(M, W', Z')$ are similar with ratio $\dfrac{R^2}{|Z - M|\,|W - M|}$. Hence
   $$
   \begin{aligned}
   \angle_Z(M, W) &= \angle_{W'}(M, Z'), \\
   \angle_W(M, Z) &= \angle_{Z'}(M, W').
   \end{aligned}
   $$
   Here $M$, $Z$, $W$ may be collinear.
5. (**Finding the point with tangents**) If $P$ is in the exterior of $\Omega$ and $T_1$, $T_2$ are the points of tangency of the two tangents through $P$, then $\operatorname{Inv}_{M,R}(P)$ is the point where the lines $MP$ and $T_1T_2$ meet, and it is the foot of the perpendicular from $T_1$ to the line $MP$. If $P$ is in the interior of $\Omega$ and $P \ne M$, then the line through $P$ perpendicular to the line $MP$ meets $\Omega$ in exactly two points, and the tangents of $\Omega$ at these two points meet only at $\operatorname{Inv}_{M,R}(P)$.
6. (**Two inversions with the same centre**) If $S$ is a positive real number, then
   $$
   \begin{aligned}
   &\operatorname{Inv}_{M,R}(\operatorname{Inv}_{M,S}(Z)) \\
   &\quad = \operatorname{dil}_{M,R^2/S^2}(Z).
   \end{aligned}
   $$
   Hence $\operatorname{Inv}_{M,R}(Z) = \operatorname{dil}_{M,R^2/S^2}(\operatorname{Inv}_{M,S}(Z))$.
7. (**Similarities and inversion**) If $f$ is a similarity of the plane with ratio $k$, then
   $$
   \begin{aligned}
   &f(\operatorname{Inv}_{M,R}(Z)) \\
   &\quad = \operatorname{Inv}_{f(M),kR}(f(Z)).
   \end{aligned}
   $$
:::

## 직관

거울 앞에 서면 거울에서 떨어진 만큼 거울 뒤에 상이 보입니다. 반전은 직선 거울 대신 원 거울을 쓰는 것과 비슷합니다. 원 위의 점은 제자리에 있고, 원의 바로 바깥에 있는 점은 바로 안쪽으로, 아주 먼 점은 중심 가까이로 갑니다. 다만 "떨어진 만큼"의 뜻이 다릅니다. 반지름이 $R$일 때 중심에서 $2R$ 떨어진 점은 $\frac{1}{2}R$ 떨어진 점으로, $3R$ 떨어진 점은 $\frac{1}{3}R$ 떨어진 점으로 갑니다. 곱이 늘 $R^2$입니다.

중심에 가까운 점일수록 멀리 가므로 중심 자신은 갈 곳이 없습니다. 그래서 반전은 평면에서 점 하나를 뺀 곳에서만 정의합니다.

식에 켤레가 들어 있는 까닭은 $\frac{1}{\overline{z}} = \frac{z}{|z|^2}$이기 때문입니다. 오른쪽은 $z$에 양수를 곱한 수이므로 $z$와 같은 방향을 가리키고, 길이는 $\frac{1}{|z|}$입니다. 켤레를 빼먹고 $\frac{1}{z}$로 쓰면 실수축에 대하여 뒤집힌 다른 점이 됩니다.

바깥의 점 $P$의 반전점을 자와 컴퍼스로 찾으려면 $P$에서 접선을 긋고 접점 $T$에서 $MP$에 수선을 내립니다. 발을 $P'$이라 하면 직각삼각형 $MTP$와 $MP'T$가 각 하나를 함께 가지고 있어 닮았고, $|M - P'| : |M - T| = |M - T| : |M - P|$에서 곱이 $R^2$이라는 것이 나옵니다.

## 증명

:::idea
$z = Z - M$으로 두면 반전은 $z$에 양수 $R^2/|z|^2$을 곱하는 것이다. 거리의 식은 $\frac{1}{\overline{z}} - \frac{1}{\overline{w}}$를 통분하면 나오고, 나머지는 그 식과 양수배에서 따라 나온다.
:::

:::hint[(4)]
세 거리의 비를 (3)으로 셈한다. $M$에서 멀던 점이 가까워지므로 $Z$의 짝은 $W'$이다.
:::

:::hint[(5)]
접점을 지나는 직선과 직선 $MP$가 만나는 점의 식은 [[line-and-circle|직선과 원, 접선]]의 (6)에 있다. 안쪽의 점은 (2)로 바깥쪽의 점으로 바꾼다.
:::

:::proof
아래에서 "원 (1)" 등은 [[line-and-circle|직선과 원, 접선]], "꼴 (6)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)). $z = Z - M$, $w = W - M$, $z' = Z' - M$, $w' = W' - M$으로 둔다. $z \ne 0$, $w \ne 0$이다.

**정의의 확인.** $z\overline{z} = |z|^2$이므로 $\frac{1}{\overline{z}} = \frac{z}{|z|^2}$이다([[modulus-of-complex-number|복소수의 절댓값]]의 (2)). 그래서 두 식의 값이 같고 $z' = \frac{R^2}{|z|^2}z$이다. 이 수는 $0$이 아니므로 $Z' \ne M$이다.

**1의 증명.** $z'$은 $z$에 양의 실수 $R^2/|z|^2$을 곱한 수이므로 $Z'$은 반직선 $MZ$ 위에 있다([[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (4)). $|z'| = \frac{R^2}{|z|^2}|z| = \frac{R^2}{|z|}$이므로 $|z||z'| = R^2$이다. 반직선 $MZ$의 점 가운데 $M$과의 거리가 $R^2/|z|$인 것은 하나뿐이다(같은 항목의 (2)). 또 $\operatorname{dot}(z, z') = \frac{R^2}{|z|^2}\operatorname{dot}(z, z) = R^2$이다.

**2의 증명.** $\frac{R^2}{\overline{z'}} = R^2 \cdot \frac{\overline{\overline{z}}}{R^2} = z$이므로 $\operatorname{Inv}_{M,R}(Z') = M + z = Z$이다. 합성하면 항등함수가 되는 함수가 자기 자신이므로 반전은 전단사이고 역함수는 자기 자신이다. $Z' = Z$는 $\frac{R^2}{|z|^2}z = z$라는 말이고, $z \ne 0$이므로 $|z|^2 = R^2$, 곧 $|z| = R$이라는 말이다. $|z'| = R^2/|z|$이므로 $|z| < R$이면 $|z'| > R$이고 $|z| > R$이면 $|z'| < R$이다.

**3의 증명.** 켤레는 차와 곱을 그대로 옮기므로([[complex-conjugate|켤레복소수]]의 (2))
$$
\begin{aligned}
z' - w' &= \frac{R^2}{\overline{z}} - \frac{R^2}{\overline{w}} \\
&= \frac{R^2(\overline{w} - \overline{z})}{\overline{z}\,\overline{w}} \\
&= \frac{-R^2\,\overline{(z - w)}}{\overline{zw}}
\end{aligned}
$$
이다. $Z' - W' = z' - w'$이고 $Z - W = z - w$이므로 첫 식이 나온다. 절댓값은 켤레를 취해도 바뀌지 않고 곱과 몫을 그대로 옮기므로 둘째 식이 나온다.

**4의 증명.** $Z \ne W$이면 $M$, $Z$, $W$는 서로 다른 세 점이고, (2)에 의해 $M$, $W'$, $Z'$도 서로 다르다. $\lambda = \frac{R^2}{|z||w|}$로 두면 (1)에 의해
$$
\begin{aligned}
|M - W'| &= \frac{R^2}{|w|} = \lambda|M - Z|, \\
|M - Z'| &= \frac{R^2}{|z|} = \lambda|M - W|
\end{aligned}
$$
이고, (3)에 의해 $|W' - Z'| = \lambda|Z - W|$이다. [[similar-triangles|삼각형의 닮음 조건]]의 (2)에 의해 $(M, Z, W)$와 $(M, W', Z')$은 닮았고 닮음비는 $\lambda$이다. 닮으면 대응하는 각이 같다(같은 항목의 (1)).

**5의 증명.** $P$가 바깥쪽에 있고 $p = P - M$이라 하자. 원 (6)의 (iii)에 의해 직선 $T_1T_2$와 직선 $MP$는 $M + \frac{R^2}{|p|^2}p$에서 만나고, 이 점은 $\operatorname{Inv}_{M,R}(P)$이다. 직선 $MP$는 $T_1$과 $T_2$의 수직이등분선이므로 직선 $T_1T_2$와 수직이고, 따라서 만나는 점은 $T_1$에서 직선 $MP$에 내린 수선의 발이다.

$P$가 안쪽에 있고 $P \ne M$이라 하자. $Q = \operatorname{Inv}_{M,R}(P)$는 (2)에 의해 바깥쪽에 있고 $\operatorname{Inv}_{M,R}(Q) = P$이다. $T_1$, $T_2$를 $Q$를 지나는 두 접선의 접점이라 하면, 방금 보인 것에 의해 $P$는 직선 $T_1T_2$ 위에 있고 직선 $T_1T_2$는 직선 $MQ$와 수직이다. $P$는 반직선 $MQ$ 위의 $M$이 아닌 점이므로 직선 $MQ$는 직선 $MP$이다. 그러므로 $P$를 지나고 직선 $MP$에 수직인 하나뿐인 직선은 $T_1T_2$이다([[perpendicular-lines-and-feet|수직과 수선의 발]]의 (2)). 원과 직선은 많아야 두 점에서 만나므로 이 직선은 $\Omega$와 $T_1$, $T_2$에서만 만난다. $T_1$, $T_2$에서의 접선은 $Q$를 지나는 서로 다른 두 직선이므로 $Q$에서만 만난다([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (4)).

**6의 증명.** $y = \operatorname{Inv}_{M,S}(Z) - M = \frac{S^2}{\overline{z}}$이면 $\frac{R^2}{\overline{y}} = \frac{R^2}{S^2}z$이다. 이것이 첫 식이다. 첫 식의 $Z$ 자리에 $\operatorname{Inv}_{M,S}(Z)$를 넣으면 (2)에 의해 왼쪽은 $\operatorname{Inv}_{M,R}(Z)$가 된다.

**7의 증명.** $t = R^2/|z|^2$이면 $Z' = M + t(Z - M)$이고 $t$는 실수이므로, [[similarity-of-the-plane|평면의 닮음사상]]의 (3)의 (i)에 의해 $f(Z') = f(M) + t(f(Z) - f(M))$이다. $|f(Z) - f(M)| = k|z| \ne 0$이므로
$$
t = \frac{(kR)^2}{|f(Z) - f(M)|^2}
$$
이고, 이것은 $\operatorname{Inv}_{f(M),kR}(f(Z))$의 식이다.
:::

## 예시와 반례

:::example[원 |Z| = 2 에 대한 반전]
중심이 $0$이고 반지름이 $2$이면 $\operatorname{Inv}_{0,2}(Z) = 4/\overline{Z}$입니다. 실수 $1$은 $4$로, $4$는 $1$로 갑니다. $2i$는 원 위의 점이므로 $4/\overline{2i} = 4/(-2i) = 2i$로 제자리에 있습니다. $1 + i$는
$$
\frac{4}{1 - i} = \frac{4(1 + i)}{2} = 2 + 2i
$$
로 갑니다. $1 + i$와 $2 + 2i$는 $0$에서 같은 방향에 있고, 거리의 곱은 $\sqrt{2} \cdot 2\sqrt{2} = 4$입니다.
:::

:::example[삼각형 0, 14, 5 + 12i 에서 0 을 중심으로 한 반전]
$|5 + 12i| = 13$이므로 반지름을 $13$으로 잡으면 꼭짓점 $5 + 12i$는 제자리에 있고, $14$는 $\frac{169}{14}$로 갑니다. 두 꼭짓점 사이의 거리는 $|14 - (5 + 12i)| = |9 - 12i| = 15$이므로 (3)에 의해 옮긴 두 점의 거리는
$$
\frac{169 \cdot 15}{14 \cdot 13} = \frac{195}{14}
$$
입니다. 직접 셈해도 $\frac{169}{14} - 5 - 12i = \frac{99 - 168i}{14}$이고 $99^2 + 168^2 = 38025 = 195^2$이어서 같은 값이 나옵니다.
:::

:::example[접점에서 내린 수선의 발]
원 $|Z| = 3$과 바깥의 점 $5$를 봅시다. $5$에서 그은 두 접선의 접점은 $\frac{9}{5} \pm \frac{12}{5}i$입니다. 두 접점을 잇는 직선은 $x = \frac{9}{5}$이고 가로축과 $\frac{9}{5}$에서 만납니다. 실제로 $\operatorname{Inv}_{0,3}(5) = \frac{9}{5}$입니다.
:::

:::counterexample[거리를 일정한 배로 바꾸지 않는 예]
반전은 닮음사상이 아닙니다. $\operatorname{Inv}_{0,2}$는 $1$, $2$를 $4$, $2$로 옮기므로 거리 $1$이 $2$가 되지만, $4$, $8$은 $1$, $\frac{1}{2}$로 옮기므로 거리 $4$가 $\frac{1}{2}$이 됩니다. 앞에서는 $2$배, 뒤에서는 $\frac{1}{8}$배입니다. (3)의 배수에는 두 점과 중심 사이의 거리가 들어 있어 점마다 다릅니다.
:::

## 확인 질문

:::check[반지름이 $6$인 반전을 하고 이어서 중심이 같은 반지름 $2$인 반전을 하면 점들은 어떻게 옮겨지는가?]
(6)에 의해 배율이 $2^2/6^2 = \frac{1}{9}$인 중심 닮음입니다. 차례를 바꾸어 반지름이 $2$인 반전을 먼저 하면 배율은 $9$입니다. 두 반지름이 같으면 배율이 $1$이어서 모든 점이 제자리로 돌아오고, 이것이 (2)입니다.
:::

:::check[네 점의 거리로 만든 비 $\dfrac{|A - B|\,|C - D|}{|B - C|\,|D - A|}$는 반전으로 바뀌는가?]
바뀌지 않습니다. 네 점은 서로 다르고 중심 $M$이 아니라고 합시다. (3)을 네 번 쓰면 분자에는 $R^4$이 곱해지고 네 점과 $M$ 사이의 거리가 한 번씩 나누어집니다. 분모에서도 똑같은 일이 일어나므로 모두 약분됩니다. 거리는 하나하나 바뀌지만 이 비는 그대로입니다.
:::
