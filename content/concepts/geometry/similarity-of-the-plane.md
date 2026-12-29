---
title: 평면의 닮음사상
title_en: Similarities of the Plane
aliases: [닮음 변환, 닮음비, 중심 닮음, 닮음의 중심, 확대와 축소, 평면 닮음, similarity transformation, similitude, homothety, dilation, homothetic center, ratio of similarity]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "두 점의 거리를 언제나 같은 양수 k 배로 만드는 평면의 사상을 평면의 닮음사상이라 한다. 닮음사상의 식은 두 꼴뿐이고, 각과 평행과 무게중심좌표를 그대로 두며 부호 있는 넓이의 크기를 k 의 제곱 배로 만든다. 등거리사상이 아닌 닮음사상에는 고정점이 정확히 하나 있다. 한 점을 중심으로 늘이거나 줄이는 중심 닮음의 성질과 합성도 다룬다."
requires: [real-number-arithmetic, order-properties-of-reals, function-composition, inverse-function, injective-surjective-bijective, complex-field, complex-conjugate, modulus-of-complex-number, lines-and-circles-through-points, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, directed-angle, angle-in-the-plane, perpendicular-lines-and-feet, parallel-lines-and-transversals, isometries-of-the-plane, rotations-and-translations-of-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "6 Similar triangles, A Similarity conditions, 6.4 Exercise, p.45, 6.5 Exercise, p.46; 18 Complex coordinates, H Elementary transformations, The geometric interpretations, p.152"
    checked: original
    note: "6.4 는 한 점 O 에서 뻗은 반직선 위에서 거리를 k 배 한 세 점의 삼각형이 처음 삼각형과 닮았다는 것으로, k 가 양수인 중심 닮음의 경우이다. 6.5 는 각을 보존하는 전단사(출처의 이름은 angle-preserving transformation)가 거리를 일정한 배로 만든다는 연습문제이다. 이 항목은 거꾸로 거리의 비가 일정하다는 것을 정의로 삼고 각이 보존된다는 것을 증명한다. 18장 H 절은 0 이 아닌 복소수 w 를 곱하는 함수를 원점을 중심으로 하는 rotational homothety 라 하고, OZ′ = |w|·OZ 이고 각 ZOZ′ 이 w 의 편각이라고 적는다. (1)의 (i)에서 v = 0 인 경우이고, 예시 '돌리면서 늘이는 사상의 고정점'의 사상이 다른 점을 중심으로 이렇게 움직인다."
  - ref: planetmath-geometry
    loc: "similarity in geometry, 51F99-SimilarityInGeometry.tex:55–59, 85–87; homothetic, 51Axx-Homothetic.tex:27–57"
    checked: original
    note: "평면이나 공간의 두 도형 사이에 거리의 비가 늘 같은 수 k 인 전단사가 있으면 두 도형이 닮았다고 정의하고, k 를 닮음비(ratio of similarity)라 한다. 대응하는 각이 같고 넓이가 k² 배가 된다는 것을 성질로 증명 없이 적는다. 이 항목의 닮음사상은 평면 전체에서 정의된 함수이다. homothetic 항목은 대응하는 꼭짓점을 이은 직선이 모두 한 점에서 만나는 닮은 두 다각형을 homothetic 이라 하고, 방향 있는 선분으로 잰 비를 homothety ratio 라 하여 음수도 허락한다. 비가 음수이면 대응하는 직선이 여전히 평행하고 그림이 거꾸로 보인다고, 방향이 같은 합동인 두 도형에서는 중심이 무한히 먼 점이라고 적는다. (7)의 (i)–(iii)과 이어진다. 증명은 적지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점은 복소수이고, 선분, 반직선, 직선, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], $\operatorname{sa}$와 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형과 무게중심좌표는 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 원은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이다. $\operatorname{dang}$은 [[directed-angle|방향각]], $\angle$은 [[angle-in-the-plane|평면의 각]], 수선의 발과 점과 직선의 거리는 [[perpendicular-lines-and-feet|수직과 수선의 발]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]], 등거리사상은 [[isometries-of-the-plane|평면의 등거리사상]], $\operatorname{trs}_v$와 점대칭은 [[rotations-and-translations-of-the-plane|회전과 평행이동]]의 것이다. 합성 $f \circ g$는 $g$를 먼저 한다.

**닮음사상.** $f : \mathbb{C} \to \mathbb{C}$가 함수이고 $k$가 양의 실수라 하자. 모든 점 $Z$, $W$에서
$$
|f(Z) - f(W)| = k|Z - W|
$$
이면 $f$를 **닮음비**(ratio)가 $k$인 **평면의 닮음사상**(similarity of the plane)이라 한다. $k = |f(1) - f(0)|$이므로 닮음비는 $f$에서 하나로 정해진다. 닮음비가 $1$인 닮음사상은 바로 평면의 등거리사상이다.

**중심 닮음.** $P$가 평면의 점이고 $k$가 $0$이 아닌 실수일 때
$$
\operatorname{dil}_{P,k}(Z) = P + k(Z - P)
$$
로 두고, 함수 $\operatorname{dil}_{P,k} : \mathbb{C} \to \mathbb{C}$를 $P$를 **중심**, $k$를 **배율**(scale factor)로 하는 **중심 닮음**(homothety)이라 한다. 배율은 음수일 수 있다.

다음이 성립한다. $A$, $B$, $C$, $D$, $O$, $P$, $Q$, $Z$, $W$는 평면의 점이다.

1. (**닮음사상의 식**) 함수 $f : \mathbb{C} \to \mathbb{C}$가 닮음비가 $k$인 닮음사상인 것은 정확히 다음 두 꼴 가운데 하나일 때이다. 여기서 $u$, $v$는 복소수이고 $|u| = k > 0$이다.
   - (i) 모든 $Z$에서 $f(Z) = uZ + v$. 이런 $f$는 **도는 방향을 지킨다**고 한다.
   - (ii) 모든 $Z$에서 $f(Z) = u\overline{Z} + v$. 이런 $f$는 **도는 방향을 뒤집는다**고 한다.

   한 함수가 두 꼴에 함께 들지는 않는다. $k = 1$이면 이 말은 등거리사상에서 쓰던 말과 같다.
2. (합성과 역함수) 닮음비가 $k$인 닮음사상은 [[injective-surjective-bijective|전단사]]이고, 그 [[inverse-function|역함수]]는 닮음비가 $1/k$인 닮음사상이다. 닮음비가 $k$, $k'$인 두 닮음사상의 합성은 닮음비가 $kk'$인 닮음사상이다. 역함수는 $f$와 함께 도는 방향을 지키거나 함께 뒤집는다. 두 사상이 함께 지키거나 함께 뒤집으면 합성은 지키고, 아니면 뒤집는다.
3. (**옮겨지는 것**) $f$가 닮음비가 $k$인 닮음사상이라 하자. $f$가 도는 방향을 지키면 $\varepsilon = 1$, 뒤집으면 $\varepsilon = -1$로 둔다.
   - (i) 실수 $t$에 대하여 $f(A + t(B - A)) = f(A) + t(f(B) - f(A))$이다. 따라서 $f$는 직선, 선분, 반직선을 직선, 선분, 반직선으로, 중점을 중점으로 옮긴다.
   - (ii) $f$는 평행한 두 직선을 평행한 두 직선으로, 수직인 두 직선을 수직인 두 직선으로 옮긴다. $P$에서 직선 $\ell$에 내린 수선의 발은 $f(P)$에서 $f(\ell)$에 내린 수선의 발로 가고, $f(P)$와 $f(\ell)$의 거리는 $P$와 $\ell$의 거리의 $k$배이다.
   - (iii) 중심이 $A$이고 반지름이 $r$인 원은 중심이 $f(A)$이고 반지름이 $kr$인 원으로 간다.
   - (iv) $p = B - A$, $q = D - C$, $p' = f(B) - f(A)$, $q' = f(D) - f(C)$이면
     $$
     \begin{aligned}
     \operatorname{dot}(p', q') &= k^2\operatorname{dot}(p, q), \\
     \operatorname{crs}(p', q') &= \varepsilon k^2\operatorname{crs}(p, q)
     \end{aligned}
     $$
     이다. 특히 $\operatorname{sa}(f(A), f(B), f(C)) = \varepsilon k^2\operatorname{sa}(A, B, C)$이다.
   - (v) $Z$, $W$가 직선 $\ell$ 위에 있지 않으면 $f(Z)$, $f(W)$는 $f(\ell)$ 위에 있지 않고, 이 두 점이 $f(\ell)$의 같은 쪽에 있는 것은 정확히 $Z$, $W$가 $\ell$의 같은 쪽에 있을 때이다.
   - (vi) $ABC$가 삼각형이면 $f(A)f(B)f(C)$도 삼각형이고, 이 삼각형에 대한 $f(Z)$의 무게중심좌표는 $ABC$에 대한 $Z$의 무게중심좌표와 같다.
   - (vii) (**각**) $O$가 $A$, $B$와 다르면 $\angle_{f(O)}(f(A), f(B)) = \angle_O(A, B)$이다. $\theta \in \operatorname{dang}_O(A, B)$이면 $\varepsilon\theta \in \operatorname{dang}_{f(O)}(f(A), f(B))$이다.
4. (**두 점을 옮기기**) $A \ne B$이고 $A' \ne B'$이면, $f(A) = A'$이고 $f(B) = B'$인 닮음사상 $f$는 정확히 둘 있다. 하나는 도는 방향을 지키고 하나는 뒤집으며, 닮음비는 둘 다 $|A' - B'|/|A - B|$이다.
5. (**세 점이 정한다**) $ABC$가 삼각형이고 두 닮음사상 $f$, $g$가 $A$, $B$, $C$에서 같은 값을 가지면 $f = g$이다.
6. (**고정점**) 닮음비가 $1$이 아닌 닮음사상에는 고정점이 정확히 하나 있다. 그것은 $f(Z) = uZ + v$이면 $\dfrac{v}{1 - u}$이고, $f(Z) = u\overline{Z} + v$이면 $\dfrac{v + u\overline{v}}{1 - |u|^2}$이다.
7. (**중심 닮음**) $k$, $m$이 $0$이 아닌 실수라 하자.
   - (i) $\operatorname{dil}_{P,k}$는 닮음비가 $|k|$이고 도는 방향을 지키는 닮음사상이다. $\operatorname{dil}_{P,1}$은 항등함수이고 $\operatorname{dil}_{P,-1}$은 $P$에 대한 점대칭이다. $\operatorname{dil}_{P,k} \circ \operatorname{dil}_{P,m} = \operatorname{dil}_{P,km}$이고, $\operatorname{dil}_{P,k}$의 역함수는 $\operatorname{dil}_{P,1/k}$이다.
   - (ii) $\operatorname{dil}_{P,k}$는 직선 $\ell$을 $\ell$과 평행한 직선으로 옮긴다. 이 직선이 $\ell$과 같은 것은 정확히 $k = 1$이거나 $P$가 $\ell$ 위에 있을 때이다.
   - (iii) 모든 $Z$에서 $f(Z) = kZ + v$인 함수 $f$는 $k = 1$이면 $\operatorname{trs}_v$이고, $k \ne 1$이면 중심이 $v/(1 - k)$이고 배율이 $k$인 중심 닮음이다. 따라서 $A \ne B$이고 $B' - A' = k(B - A)$이면, $A$를 $A'$으로, $B$를 $B'$으로 옮기는 평행이동이나 중심 닮음이 정확히 하나 있다.
   - (iv) $km \ne 1$이면 $\operatorname{dil}_{P,k} \circ \operatorname{dil}_{Q,m}$은 배율이 $km$이고 중심이
     $$
     \frac{(1 - k)P + k(1 - m)Q}{1 - km}
     $$
     인 중심 닮음이다. $P \ne Q$이면 이 중심은 직선 $PQ$ 위에 있다. $km = 1$이면 이 합성은 $(1 - k)(P - Q)$만큼의 평행이동이다.
   - (v) $f$가 닮음사상이면 $f \circ \operatorname{dil}_{P,k} \circ f^{-1} = \operatorname{dil}_{f(P),k}$이다.
:::

:::english
Points of the plane are complex numbers; segments, rays, lines and midpoints are as in "Segments and Rays in the Plane", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", directions of lines as in "Three Equations of a Line in the Plane", $\operatorname{sa}$ and the two sides of a line as in "Signed Area and the Two Sides of a Line", triangles and barycentric coordinates as in "Barycentric Coordinates with Respect to a Triangle", and circles as in "Lines and Circles Through Two Points". The symbol $\operatorname{dang}$ is as in "Directed Angles", $\angle$ as in "Angles in the Plane", feet of perpendiculars and the distance from a point to a line as in "Perpendicular Lines and Feet of Perpendiculars", parallel lines as in "Parallel Lines and Alternate Angles", isometries as in "Isometries of the Plane", and $\operatorname{trs}_v$ and point reflections as in "Rotations and Translations of the Plane". In a composition $f \circ g$ the map $g$ is applied first.

**Similarities.** Let $f : \mathbb{C} \to \mathbb{C}$ be a function and $k$ a positive real number. If
$$
|f(Z) - f(W)| = k|Z - W|
$$
for all points $Z$, $W$, then $f$ is called a **similarity of the plane** with **ratio** $k$. Since $k = |f(1) - f(0)|$, the ratio is determined by $f$. The similarities with ratio $1$ are exactly the isometries of the plane.

**Homotheties.** For a point $P$ and a nonzero real number $k$ we put
$$
\operatorname{dil}_{P,k}(Z) = P + k(Z - P)
$$
and call the function $\operatorname{dil}_{P,k} : \mathbb{C} \to \mathbb{C}$ the **homothety** with **center** $P$ and **scale factor** $k$. The scale factor may be negative.

The following hold. Here $A$, $B$, $C$, $D$, $O$, $P$, $Q$, $Z$, $W$ are points of the plane.

1. (**The form of a similarity**) A function $f : \mathbb{C} \to \mathbb{C}$ is a similarity with ratio $k$ if and only if it has one of the following two forms, where $u$, $v$ are complex numbers and $|u| = k > 0$.
   - (i) $f(Z) = uZ + v$ for all $Z$. Such an $f$ is said to **preserve orientation**.
   - (ii) $f(Z) = u\overline{Z} + v$ for all $Z$. Such an $f$ is said to **reverse orientation**.

   No function has both forms. For $k = 1$ these words agree with those used for isometries.
2. (Composition and inverse) A similarity with ratio $k$ is a bijection, and its inverse function is a similarity with ratio $1/k$. The composition of two similarities with ratios $k$, $k'$ is a similarity with ratio $kk'$. The inverse preserves or reverses orientation together with $f$. The composition preserves orientation if both maps preserve it or both reverse it, and reverses orientation otherwise.
3. (**What is carried along**) Let $f$ be a similarity with ratio $k$. Put $\varepsilon = 1$ if $f$ preserves orientation and $\varepsilon = -1$ if it reverses orientation.
   - (i) For real $t$ we have $f(A + t(B - A)) = f(A) + t(f(B) - f(A))$. Hence $f$ carries lines, segments and rays to lines, segments and rays, and midpoints to midpoints.
   - (ii) $f$ carries two parallel lines to two parallel lines and two perpendicular lines to two perpendicular lines. The foot of the perpendicular from $P$ to a line $\ell$ goes to the foot of the perpendicular from $f(P)$ to $f(\ell)$, and the distance from $f(P)$ to $f(\ell)$ is $k$ times the distance from $P$ to $\ell$.
   - (iii) The circle with center $A$ and radius $r$ goes to the circle with center $f(A)$ and radius $kr$.
   - (iv) If $p = B - A$, $q = D - C$, $p' = f(B) - f(A)$, $q' = f(D) - f(C)$, then
     $$
     \begin{aligned}
     \operatorname{dot}(p', q') &= k^2\operatorname{dot}(p, q), \\
     \operatorname{crs}(p', q') &= \varepsilon k^2\operatorname{crs}(p, q).
     \end{aligned}
     $$
     In particular $\operatorname{sa}(f(A), f(B), f(C)) = \varepsilon k^2\operatorname{sa}(A, B, C)$.
   - (v) If $Z$, $W$ are not on the line $\ell$, then $f(Z)$, $f(W)$ are not on $f(\ell)$, and they lie on the same side of $f(\ell)$ if and only if $Z$, $W$ lie on the same side of $\ell$.
   - (vi) If $ABC$ is a triangle, so is $f(A)f(B)f(C)$, and the barycentric coordinates of $f(Z)$ with respect to it are those of $Z$ with respect to $ABC$.
   - (vii) (**Angles**) If $O$ is different from $A$ and $B$, then $\angle_{f(O)}(f(A), f(B)) = \angle_O(A, B)$. If $\theta \in \operatorname{dang}_O(A, B)$, then $\varepsilon\theta \in \operatorname{dang}_{f(O)}(f(A), f(B))$.
4. (**Moving two points**) If $A \ne B$ and $A' \ne B'$, there are exactly two similarities $f$ with $f(A) = A'$ and $f(B) = B'$. One preserves and one reverses orientation, and both have ratio $|A' - B'|/|A - B|$.
5. (**Three points determine a similarity**) If $ABC$ is a triangle and two similarities $f$, $g$ take the same values at $A$, $B$, $C$, then $f = g$.
6. (**Fixed points**) A similarity whose ratio is not $1$ has exactly one fixed point. It is $\dfrac{v}{1 - u}$ if $f(Z) = uZ + v$, and $\dfrac{v + u\overline{v}}{1 - |u|^2}$ if $f(Z) = u\overline{Z} + v$.
7. (**Homotheties**) Let $k$, $m$ be nonzero real numbers.
   - (i) $\operatorname{dil}_{P,k}$ is an orientation-preserving similarity with ratio $|k|$. $\operatorname{dil}_{P,1}$ is the identity function and $\operatorname{dil}_{P,-1}$ is the point reflection in $P$. We have $\operatorname{dil}_{P,k} \circ \operatorname{dil}_{P,m} = \operatorname{dil}_{P,km}$, and the inverse function of $\operatorname{dil}_{P,k}$ is $\operatorname{dil}_{P,1/k}$.
   - (ii) $\operatorname{dil}_{P,k}$ carries a line $\ell$ to a line parallel to $\ell$. The image equals $\ell$ if and only if $k = 1$ or $P$ is on $\ell$.
   - (iii) A function $f$ with $f(Z) = kZ + v$ for all $Z$ is $\operatorname{trs}_v$ if $k = 1$, and the homothety with center $v/(1 - k)$ and scale factor $k$ if $k \ne 1$. Hence, if $A \ne B$ and $B' - A' = k(B - A)$, there is exactly one translation or homothety carrying $A$ to $A'$ and $B$ to $B'$.
   - (iv) If $km \ne 1$, then $\operatorname{dil}_{P,k} \circ \operatorname{dil}_{Q,m}$ is the homothety with scale factor $km$ and center
     $$
     \frac{(1 - k)P + k(1 - m)Q}{1 - km}.
     $$
     If $P \ne Q$, this center lies on the line $PQ$. If $km = 1$, the composition is the translation by $(1 - k)(P - Q)$.
   - (v) If $f$ is a similarity, then $f \circ \operatorname{dil}_{P,k} \circ f^{-1} = \operatorname{dil}_{f(P),k}$.
:::

## 직관

사진을 두 배로 확대하면 두 점 사이의 거리는 모두 두 배가 됩니다. 그래도 얼굴은 그대로 알아볼 수 있습니다. 각이 변하지 않고 모든 길이가 같은 비율로 늘었기 때문입니다. 닮음사상은 이런 확대와 축소에, 사진을 밀고 돌리고 뒤집는 일을 더한 것입니다.

확대 가운데 가장 단순한 것이 중심 닮음입니다. 손전등 불빛에 종이 인형을 비추면 벽에 큰 그림자가 생깁니다. 전구가 중심이고, 전구에서 본 방향은 그대로인 채 거리만 늘어납니다. 배율이 음수이면 중심을 지나 반대편으로 넘어갑니다. 바늘구멍 사진기 안에 맺힌 거꾸로 선 상이 그 모습입니다.

지도를 떠올리면 고정점도 보입니다. 우리 동네 지도를 우리 동네 땅바닥에 아무렇게나 펼쳐 놓으면, 지도의 한 점은 정확히 자기가 가리키는 땅 위에 놓입니다. 땅에서 지도로 가는 사상이 닮음비가 $1$보다 작은 닮음사상이고, 그 점이 (6)의 고정점입니다. 그런 점은 하나뿐입니다.

넓이는 조심해야 합니다. 길이가 $k$배가 되면 $\operatorname{sa}$의 크기는 $k$배가 아니라 $k^2$배가 됩니다. 가로와 세로가 함께 $k$배가 되기 때문입니다.

## 증명

:::idea
닮음사상을 닮음비로 나누면 등거리사상이 된다. 그래서 등거리사상에 대하여 아는 것이 모두 그대로 옮겨지고, 길이에는 $k$가, 내적 꼴과 행렬식 꼴에는 $k^2$이 붙는다.
:::

:::hint[(1)]
$g(Z) = k^{-1}f(Z)$는 어떤 사상인가?
:::

:::hint[(6)]
뒤집는 사상이면 $P = u\overline{P} + v$의 양쪽에 켤레를 취해 $\overline{P}$를 없애라.
:::

:::hint[(7)의 (iv)]
합성을 펼쳐 $kmZ + v$ 꼴로 적고 (iii)을 써라.
:::

:::proof
아래에서 "등거리 (1)" 등은 [[isometries-of-the-plane|평면의 등거리사상]], "꼴 (4)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 번호이다. 실수를 복소수 자리에 쓰면 허수부가 $0$인 복소수로 읽는다.

**1의 증명.** $f$가 닮음비가 $k$인 닮음사상인 것은 정확히 $Z$에서의 값이 $k^{-1}f(Z)$인 함수 $g$가 등거리사상일 때이다. 등거리 (1)에 의해 이것은 $|u_1| = 1$인 $u_1$과 $v_1$이 있어 $g(Z) = u_1Z + v_1$이거나 $g(Z) = u_1\overline{Z} + v_1$이라는 것이고, $u = ku_1$, $v = kv_1$로 두면 진술의 두 꼴이다. $f$가 두 꼴에 함께 들면 $g$도 등거리사상의 두 꼴에 함께 들게 되어 등거리 (1)과 어긋난다. $k = 1$이면 $g = f$이다.

**2의 증명.** (1)의 $g$는 전단사이고(등거리 (2)) $0$이 아닌 수를 곱하는 함수도 전단사이므로 $f$는 전단사이다. $Z = f^{-1}(X)$, $W = f^{-1}(Y)$를 정의의 식에 넣으면 $|X - Y| = k|f^{-1}(X) - f^{-1}(Y)|$이므로 $f^{-1}$는 닮음비가 $1/k$인 닮음사상이다. 합성의 닮음비는 정의에서 바로 나온다. 합성의 방향은 식으로 본다. $f(Z) = uZ + v$이거나 $u\overline{Z} + v$이고 $f'(Z) = u'Z + v'$이거나 $u'\overline{Z} + v'$일 때, $f(f'(Z))$는 켤레가 두 사상 가운데 정확히 하나에만 있으면 $\overline{Z}$의 식이고 아니면 $Z$의 식이다. $f \circ f^{-1}$는 항등함수이고 도는 방향을 지키므로 $f$와 $f^{-1}$는 함께 지키거나 함께 뒤집는다.

**3의 증명.** (1)의 $g$를 잡으면 $f(Z) = kg(Z)$이고 $g$는 $f$와 함께 도는 방향을 지키거나 뒤집는다.

(iv) 등거리 (3)의 (iv)에 의해 $g$로 옮긴 두 차는 $\operatorname{dot}$이 그대로이고 $\operatorname{crs}$에 $\varepsilon$이 붙는다. $f$의 차는 $g$의 차의 $k$배이므로 꼴 (2)에 의해 두 값에 $k^2$이 더 붙는다. $C$ 자리에 $A$를, $D$ 자리에 $C$를 넣고 $2$로 나누면 $\operatorname{sa}$의 식이다.

(i) 등거리 (3)의 (i)의 식에 $k$를 곱한다. $f$가 전단사이고 $A \ne B$이면 $f(A) \ne f(B)$이므로, $t$가 실수 전체, $0$ 이상 $1$ 이하인 실수, $0$ 이상인 실수를 지날 때 직선, 선분, 반직선이 저마다 직선 $f(A)f(B)$, 선분 $f(A)f(B)$, 반직선 $f(A)f(B)$로 간다. $t = \frac{1}{2}$이면 중점이다.

(ii) 직선 $\ell$의 방향은 $\ell$의 두 점의 차의 실수배이므로, 평행과 수직은 방향의 $\operatorname{crs}$와 $\operatorname{dot}$이 $0$이라는 말이고 (iv)에 의해 보존된다. $F$가 $P$에서 $\ell$에 내린 수선의 발이면 $f(F)$는 $f(\ell)$의 점이고, $f(P) - f(F)$와 $f(\ell)$의 방향의 $\operatorname{dot}$은 $0$이다. [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (2)에 의해 $f(F)$가 수선의 발이다. 거리는 $|f(P) - f(F)| = k|P - F|$이다.

(iii) $|Z - A| = r$인 것은 $|f(Z) - f(A)| = kr$인 것과 같고, $f$는 전사이다.

(v) $\ell$이 서로 다른 두 점 $A$, $B$를 지나면 $f(\ell)$은 $f(A)$, $f(B)$를 지난다. (iv)에 의해 $\operatorname{sa}(f(A), f(B), f(Z)) = \varepsilon k^2\operatorname{sa}(A, B, Z)$이고 $W$에서도 같으므로, 두 값의 부호가 같다는 것과 $0$이 아니라는 것이 보존된다.

(vi) (iv)에 의해 $\operatorname{sa}(f(A), f(B), f(C)) \ne 0$이다. 무게중심좌표는 $\operatorname{sa}$의 값 둘의 몫이므로([[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 (1)) $\varepsilon k^2$이 약분된다.

(vii) 두 각의 코사인은 $\operatorname{dot}$을 두 길이의 곱으로 나눈 것이므로([[angle-in-the-plane|평면의 각]]의 (2)) $k^2$이 약분되어 같고, 두 각이 같다. 방향각에서는 $\cos$의 값은 그대로이고 $\sin$의 값에 $\varepsilon$이 붙는다. $\cos(\varepsilon\theta) = \cos\theta$, $\sin(\varepsilon\theta) = \varepsilon\sin\theta$이므로 [[directed-angle|방향각]]의 (1)의 (ii)에 의해 $\varepsilon\theta$가 옮긴 점들의 방향각에 속한다.

**4의 증명.** $f(Z) = uZ + v$가 두 점을 옮기는 것은 $u(B - A) = B' - A'$이고 $v = A' - uA$인 것이다. 이런 $u$, $v$는 하나씩이고 $|u| = |A' - B'|/|A - B| > 0$이다. $f(Z) = u\overline{Z} + v$일 때는 $u\,\overline{(B - A)} = B' - A'$, $v = A' - u\overline{A}$로 같다. (1)에 의해 닮음사상은 이 두 꼴뿐이다.

**5의 증명.** 점 $Z$의 $ABC$에 대한 무게중심좌표를 $(x, y, z)$라 하자. (3)의 (vi)에 의해
$$
f(Z) = xf(A) + yf(B) + zf(C)
$$
이고 $g$에서도 같다.

**6의 증명.** $|u| \ne 1$이다. $P = uP + v$인 것은 $P = v/(1 - u)$인 것이다. 뒤집는 경우에 $P = u\overline{P} + v$이면 켤레를 취해 $\overline{P} = \overline{u}P + \overline{v}$이고, 이것을 넣으면 $P = |u|^2P + u\overline{v} + v$이므로 $P$는 진술의 값이다. 거꾸로 그 값이 고정점인 것은
$$
\begin{aligned}
u\overline{P} + v &= \frac{u\overline{v} + |u|^2v}{1 - |u|^2} + v \\
&= \frac{u\overline{v} + v}{1 - |u|^2} = P
\end{aligned}
$$
로 확인된다.

**7의 증명.** (i) $\operatorname{dil}_{P,k}(Z) = kZ + (1 - k)P$는 (1)의 첫 꼴이고 $u = k$이다. $k = -1$이면 값이 $2P - Z$이고 이것이 점대칭이다([[rotations-and-translations-of-the-plane|회전과 평행이동]]의 (5)). 나머지는 $P + k(P + m(Z - P) - P) = P + km(Z - P)$에서 나온다.

(ii) $\ell$이 $A$를 지나고 방향이 $d$이면 상은 $\operatorname{dil}_{P,k}(A)$를 지나고 방향이 $kd$인 직선이므로 $\ell$과 평행하다. 두 평행한 직선이 같은 것은 정확히 $\operatorname{dil}_{P,k}(A)$가 $\ell$ 위에 있을 때이고, 이것은
$$
\begin{aligned}
&\operatorname{crs}\bigl(d, \operatorname{dil}_{P,k}(A) - A\bigr) \\
&\quad = (1 - k)\operatorname{crs}(d, P - A)
\end{aligned}
$$
가 $0$이라는 것이다([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (2)). 곧 $k = 1$이거나 $P$가 $\ell$ 위에 있다는 것이다.

(iii) $k = 1$이면 정의이다. $k \ne 1$이면 $X = v/(1 - k)$에서 $kZ + v = kZ + (1 - k)X = \operatorname{dil}_{X,k}(Z)$이다. 평행이동과 중심 닮음은 모두 $cZ + v$ ($c$는 $0$이 아닌 실수) 꼴이고, $A$를 $A'$으로, $B$를 $B'$으로 옮기면 $c(B - A) = B' - A' = k(B - A)$이므로 $c = k$이고 $v = A' - kA$이다.

(iv) 펼치면
$$
\begin{aligned}
&P + k\bigl(Q + m(Z - Q) - P\bigr) \\
&\quad = kmZ + (1 - k)P \\
&\qquad + k(1 - m)Q
\end{aligned}
$$
이다. $km \ne 1$이면 (iii)에 의해 중심이 진술의 점이다. $P$와 $Q$에 곱해진 두 수의 합은 $(1 - k + k - km)/(1 - km) = 1$이므로, $P \ne Q$이면 중심은 직선 $PQ$ 위에 있다. $km = 1$이면 $k(1 - m) = k - 1$이므로 상수항은 $(1 - k)(P - Q)$이다.

(v) (3)의 (i)에 의해 $f(P + k(Y - P)) = f(P) + k(f(Y) - f(P))$이다. $Y = f^{-1}(Z)$를 넣는다.
:::

## 예시와 반례

:::example[점 0, 14, 5 + 12i 의 삼각형을 줄이기]
$P = 0$, $k = \frac{1}{2}$이면 $\operatorname{dil}_{P,k}$는 $14$를 $7$로, $5 + 12i$를 $\frac{5}{2} + 6i$로 옮깁니다. 변의 길이 $13$, $14$, $15$는 $\frac{13}{2}$, $7$, $\frac{15}{2}$가 되고, 부호 있는 넓이는 $84$에서 $\frac{1}{2} \cdot 7 \cdot 6 = 21$로 $\frac{1}{4}$배가 됩니다. $k = -\frac{1}{2}$이면 꼭짓점은 $-7$과 $-\frac{5}{2} - 6i$로 가고, 길이는 앞과 같습니다. 부호 있는 넓이는 이때도 $21$입니다. 배율이 음수여도 도는 방향은 뒤집히지 않습니다.
:::

:::example[돌리면서 늘이는 사상의 고정점]
모든 $Z$에서 $f(Z) = (1 + i)Z + 2$라 합시다. $|1 + i| = \sqrt{2}$이므로 닮음비는 $\sqrt{2}$입니다. 고정점은 $\frac{2}{1 - (1 + i)} = \frac{2}{-i} = 2i$입니다. 실제로 $(1 + i) \cdot 2i + 2 = 2i - 2 + 2 = 2i$입니다. 이 사상은 $2i$ 둘레로 $\pi/4$만큼 돌리면서 거리를 $\sqrt{2}$배로 늘입니다.
:::

:::example[뒤집으면서 늘이는 사상의 고정점]
모든 $Z$에서 $f(Z) = 2\overline{Z} + 3 + 3i$이면 닮음비는 $2$이고, 고정점은
$$
\begin{aligned}
&\frac{(3 + 3i) + 2(3 - 3i)}{1 - 4} \\
&\quad = \frac{9 - 3i}{-3} = -3 + i
\end{aligned}
$$
입니다. 넣어 보면 $2(-3 - i) + 3 + 3i = -3 + i$로 맞습니다.
:::

:::counterexample[가로로만 두 배 늘이는 사상]
$x + yi$ ($x$, $y$는 실수)를 $2x + yi$로 옮기는 함수는 직선을 직선으로 옮기지만 닮음사상이 아닙니다. $0$과 $1$의 거리는 $2$배가 되는데 $0$과 $i$의 거리는 그대로입니다. 각도 달라집니다. $\angle_0(1, 1 + i) = \pi/4$인데, 옮긴 뒤의 각 $\angle_0(2, 2 + i)$의 코사인은 $\frac{2}{\sqrt{5}}$입니다.
:::

:::counterexample[중심 닮음을 이어서 한 평행이동]
$\operatorname{dil}_{0,2}$를 하고 $\operatorname{dil}_{1,1/2}$을 하면 $Z$가 $1 + \frac{1}{2}(2Z - 1) = Z + \frac{1}{2}$로 갑니다. 중심 닮음 둘을 이어서 했는데 중심 닮음이 아니라 평행이동입니다. 두 배율의 곱이 $1$이기 때문입니다.
:::

## 확인 질문

:::check[닮음비가 $1$이 아닌 닮음사상이 서로 다른 두 점을 고정할 수 있는가?]
없습니다. 두 점 $P$, $Q$를 고정하면 $|P - Q| = k|P - Q|$이고 $P \ne Q$이면 $k = 1$입니다. (6)은 이런 점이 많아야 하나일 뿐 아니라 꼭 하나 있다는 것까지 말합니다.
:::

:::check[배율이 $2$인 중심 닮음 뒤에 배율이 $3$인 중심 닮음을 이어서 하면 중심은 어디인가?]
앞의 중심을 $Q$, 뒤의 중심을 $P$라 하면 배율은 $6$이고 중심은 (7)의 (iv)에서 $\frac{-2P - 3Q}{-5} = \frac{2P + 3Q}{5}$입니다. $P \ne Q$이면 두 중심 사이에 있습니다. $P = 0$, $Q = 5$이면 $3$이고, 실제로 $3$은 먼저 $1$로 갔다가 $3$으로 돌아옵니다.
:::
