---
title: 평면의 등거리사상
title_en: Isometries of the Plane
aliases: [거리를 보존하는 사상, 도는 방향을 지키는 등거리사상, 도는 방향을 뒤집는 등거리사상, 강체 운동, plane isometry, rigid motion, distance-preserving map, direct and indirect motions]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "두 점의 거리를 바꾸지 않는 평면의 사상은 uZ + v 꼴이거나 uZ̄ + v 꼴이고, 여기서 u 는 절댓값이 1 인 복소수이다. 이런 사상은 전단사이고 직선을 직선으로, 원을 원으로 옮기며 각과 무게중심좌표를 지킨다. 거리가 같은 두 점의 쌍을 옮기는 것은 꼴마다 하나씩 정확히 둘이고, 한 직선 위에 있지 않은 세 점에서의 값이 등거리사상을 정한다."
requires: [real-number-arithmetic, order-properties-of-reals, function-composition, inverse-function, injective-surjective-bijective, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, unit-circle-parametrization, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, directed-angle, angle-in-the-plane, perpendicular-lines-and-feet, parallel-lines-and-transversals, polar-form]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "1 Preliminaries, E Isometries, motions, and lines, 1.5 Exercise, 1.6 Exercise, p.12, F Half-lines and segments, 1.11 Exercise, p.13"
    checked: original
    note: "출처는 거리공간 사이의 사상이 모든 두 점의 거리를 지키면 'distance-preserving', 거기에 전단사이면 'isometry', 한 공간에서 자신으로 가는 isometry 를 'motion' 이라 부른다. 이 항목의 정의는 앞의 것이고, 평면에서는 전단사가 따라 나온다는 것이 (2)이다. 1.5 Exercise 는 거리를 지키는 사상이 단사임을 보이라는 것이고, 1.11 Exercise 는 motion 이 직선을 직선으로 옮긴다는 것을 보이라는 것으로 (3)의 (i)의 일부이다. 1.6 Exercise 는 실수 직선의 motion 이 f(0) + x 이거나 f(0) − x 라는 것으로 (1)의 직선판이다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, E Direct and indirect motions, p.41"
    checked: original
    note: "출처는 모든 motion 이 세 개 이하의 반사의 합성이라는 5.11 Exercise 에서, 모든 motion 이 'direct' 이거나 'indirect' 라는 5.12 Proposition 을 끌어낸다. direct 는 모든 삼각형의 각을 부호까지 지킨다는 뜻이고 indirect 는 부호를 뒤집는다는 뜻이다. 합성에서 두 종류가 어떻게 되는지도 같은 대목에 있다. 출처의 두 정의는 (3)의 (vii)에 해당한다. 이 항목은 두 종류를 식의 꼴로 정의하고, 반사를 쓰지 않고 0, 1, i 에서의 값으로 (1)을 증명한다."
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, D Side-side-side, 4.8 Exercise, p.34"
    checked: original
    note: "nondegenerate 인 삼각형의 세 꼭짓점을 고정하는 motion 은 항등함수라는 것을 보이라는 연습문제이다. (5)에서 g 가 항등함수인 경우이다."
  - ref: planetmath-geometry
    loc: "geometry as the study of invariants under certain transformations, 51-01-GeometryAsTheStudyOfInvariantsUnderCertainTransformations.tex:107–121"
    checked: original
    note: "ℝⁿ 의 거리를 지키는 전단사를 isometry 라 하고, n × n 직교행렬 U 와 벡터 c 로 Ux + c 꼴이라고 증명 없이 적는다. 각을 지킨다는 말도 있다. (1)은 n = 2 인 경우를 복소수로 적은 것이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점은 복소수이고, 직선, 선분, 반직선, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 것이다. $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선의 방향과 방향수 $\operatorname{dn}$은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 부호 있는 넓이 $\operatorname{sa}$와 직선의 두 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형과 무게중심좌표는 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 원과 그 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]]의 것이다. $\mathbb{T}$는 절댓값이 $1$인 복소수 전체의 집합이다([[unit-circle-parametrization|원 𝕋 의 매개화]]). 방향각 $\operatorname{dang}$은 [[directed-angle|방향각]], 각 $\angle$은 [[angle-in-the-plane|평면의 각]], 수직은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]]의 것이다. 합성과 [[inverse-function|역함수]]는 [[function-composition|함수의 합성]]의 기호로 쓴다.

**정의.** 함수 $f : \mathbb{C} \to \mathbb{C}$가 모든 점 $Z$, $W$에서
$$
|f(Z) - f(W)| = |Z - W|
$$
이면 $f$를 **평면의 등거리사상**(isometry of the plane)이라 한다. 전사일 것은 요구하지 않는다.

다음이 성립한다. $A$, $B$, $C$, $D$, $Z$는 평면의 점이다.

1. (**등거리사상의 식**) 함수 $f : \mathbb{C} \to \mathbb{C}$가 평면의 등거리사상인 것은 정확히 다음 두 꼴 가운데 하나일 때이다. 여기서 $u \in \mathbb{T}$이고 $v \in \mathbb{C}$이며, 식은 모든 점 $Z$에서 성립한다.
   - (i) $f(Z) = uZ + v$. 이런 $f$를 **도는 방향을 지키는** 등거리사상(direct isometry)이라 한다.
   - (ii) $f(Z) = u\overline{Z} + v$. 이런 $f$를 **도는 방향을 뒤집는** 등거리사상(indirect isometry)이라 한다.

   어느 꼴이든 $v = f(0)$, $u = f(1) - f(0)$이고, 한 함수가 두 꼴에 함께 들지는 않는다.
2. (합성과 역함수) 평면의 등거리사상은 [[injective-surjective-bijective|전단사]]이고 그 역함수도 평면의 등거리사상이며, 두 사상의 도는 방향에 관한 종류는 같다. 두 등거리사상의 합성은 등거리사상이다. 두 사상의 종류가 같으면 합성은 도는 방향을 지키고, 다르면 뒤집는다.
3. (**옮겨지는 것**) $f$가 평면의 등거리사상이라 하자. $f$가 도는 방향을 지키면 $\varepsilon = 1$, 뒤집으면 $\varepsilon = -1$로 둔다.
   - (i) 실수 $t$에 대하여 $f(A + t(B - A)) = f(A) + t(f(B) - f(A))$이다. 따라서 $A \ne B$이면 $f$는 직선 $AB$, 선분 $AB$, 반직선 $AB$를 저마다 직선 $f(A)f(B)$, 선분 $f(A)f(B)$, 반직선 $f(A)f(B)$로 옮긴다. $A$와 $B$의 중점은 $f(A)$와 $f(B)$의 중점으로 간다.
   - (ii) $\ell$이 직선이고 방향이 $d$이면 $f(\ell)$은 직선이다. $u$가 (1)의 수일 때 $\varepsilon = 1$이면 $f(\ell)$의 방향은 $ud$이고 $\operatorname{dn}(f(\ell)) = u^2\operatorname{dn}(\ell)$이다. $\varepsilon = -1$이면 방향은 $u\overline{d}$이고 $\operatorname{dn}(f(\ell)) = u^2/\operatorname{dn}(\ell)$이다. $f$는 평행한 두 직선을 평행한 두 직선으로, 수직인 두 직선을 수직인 두 직선으로 옮긴다.
   - (iii) 중심이 $A$이고 반지름이 $r$인 원은 중심이 $f(A)$이고 반지름이 $r$인 원으로 간다.
   - (iv) $p = B - A$, $q = D - C$, $p' = f(B) - f(A)$, $q' = f(D) - f(C)$라 하면
     $$
     \begin{aligned}
     \operatorname{dot}(p', q') &= \operatorname{dot}(p, q), \\
     \operatorname{crs}(p', q') &= \varepsilon\operatorname{crs}(p, q)
     \end{aligned}
     $$
     이다. 특히 $\operatorname{sa}(f(A), f(B), f(C)) = \varepsilon\operatorname{sa}(A, B, C)$이다.
   - (v) $\ell$이 직선이고 $Z$, $W$가 $\ell$ 위에 있지 않은 점이라 하자. $f(Z)$, $f(W)$는 $f(\ell)$ 위에 있지 않고, $f(Z)$와 $f(W)$가 $f(\ell)$의 같은 쪽에 있는 것은 정확히 $Z$와 $W$가 $\ell$의 같은 쪽에 있을 때이다.
   - (vi) $ABC$가 삼각형이면 $f(A)f(B)f(C)$도 삼각형이고, $f(A)f(B)f(C)$에 대한 $f(Z)$의 무게중심좌표는 $ABC$에 대한 $Z$의 무게중심좌표와 같다. 따라서 $f$는 $ABC$의 안쪽을 $f(A)f(B)f(C)$의 안쪽으로 옮긴다.
   - (vii) (각) $O$가 $A$, $B$와 다르면 $\angle_{f(O)}(f(A), f(B)) = \angle_O(A, B)$이다. $\theta \in \operatorname{dang}_O(A, B)$이면 $\varepsilon\theta \in \operatorname{dang}_{f(O)}(f(A), f(B))$이다.
4. (**두 점을 옮기기**) $A \ne B$이고 $|A' - B'| = |A - B|$이면, $f(A) = A'$이고 $f(B) = B'$인 평면의 등거리사상 $f$는 정확히 둘 있다. 하나는 도는 방향을 지키고 하나는 뒤집는다.
5. (**세 점이 정한다**) $ABC$가 삼각형이고 $f$, $g$가 평면의 등거리사상이라 하자. $f(A) = g(A)$, $f(B) = g(B)$, $f(C) = g(C)$이면 $f = g$이다.

"도는 방향"은 세 점을 시계 반대 방향으로 도는지 시계 방향으로 도는지, 곧 $\operatorname{sa}$의 부호를 가리키는 말이다. 직선의 방향과는 다른 말이다.
:::

:::english
Points of the plane are complex numbers; lines, segments, rays and midpoints are as in "Segments and Rays in the Plane". The forms $\operatorname{dot}$ and $\operatorname{crs}$ are those of "The Dot and Cross Forms of Two Complex Numbers", directions of a line and the direction number $\operatorname{dn}$ those of "Three Equations of a Line", the signed area $\operatorname{sa}$ and the sides of a line those of "Signed Area and the Two Sides of a Line", triangles and barycentric coordinates those of "Barycentric Coordinates with Respect to a Triangle", and circles and radii those of "Lines and Circles Through Points". $\mathbb{T}$ is the set of complex numbers of modulus $1$. Directed angles $\operatorname{dang}$, angles $\angle$, perpendicular lines and parallel lines are those of "Directed Angles", "Angles in the Plane", "Perpendicular Lines and Feet" and "Parallel Lines and Transversals".

**Definition.** A function $f : \mathbb{C} \to \mathbb{C}$ is an **isometry of the plane** if
$$
|f(Z) - f(W)| = |Z - W|
$$
for all points $Z$, $W$. Surjectivity is not required.

The following hold. $A$, $B$, $C$, $D$, $Z$ are points of the plane.

1. (**Formula for isometries**) A function $f : \mathbb{C} \to \mathbb{C}$ is an isometry of the plane precisely when it has one of the following two forms, where $u \in \mathbb{T}$, $v \in \mathbb{C}$ and the formula holds at every point $Z$.
   - (i) $f(Z) = uZ + v$. Such an $f$ is called a **direct** isometry.
   - (ii) $f(Z) = u\overline{Z} + v$. Such an $f$ is called an **indirect** isometry.

   In either form $v = f(0)$ and $u = f(1) - f(0)$, and no function has both forms.
2. (Composition and inverse) An isometry of the plane is a bijection, its inverse is an isometry of the plane, and the two are both direct or both indirect. The composite of two isometries is an isometry; it is direct if the two are of the same kind and indirect if they are of different kinds.
3. (**What is carried over**) Let $f$ be an isometry of the plane. Put $\varepsilon = 1$ if $f$ is direct and $\varepsilon = -1$ if $f$ is indirect.
   - (i) For real $t$ we have $f(A + t(B - A)) = f(A) + t(f(B) - f(A))$. Hence, if $A \ne B$, $f$ carries the line $AB$, the segment $AB$ and the ray $AB$ to the line $f(A)f(B)$, the segment $f(A)f(B)$ and the ray $f(A)f(B)$ respectively. The midpoint of $A$ and $B$ goes to the midpoint of $f(A)$ and $f(B)$.
   - (ii) If $\ell$ is a line with direction $d$, then $f(\ell)$ is a line. With $u$ as in (1), if $\varepsilon = 1$ then $ud$ is a direction of $f(\ell)$ and $\operatorname{dn}(f(\ell)) = u^2\operatorname{dn}(\ell)$; if $\varepsilon = -1$ then $u\overline{d}$ is a direction and $\operatorname{dn}(f(\ell)) = u^2/\operatorname{dn}(\ell)$. Parallel lines go to parallel lines and perpendicular lines to perpendicular lines.
   - (iii) The circle with centre $A$ and radius $r$ goes to the circle with centre $f(A)$ and radius $r$.
   - (iv) Put $p = B - A$, $q = D - C$, $p' = f(B) - f(A)$ and $q' = f(D) - f(C)$. Then
     $$
     \begin{aligned}
     \operatorname{dot}(p', q') &= \operatorname{dot}(p, q), \\
     \operatorname{crs}(p', q') &= \varepsilon\operatorname{crs}(p, q).
     \end{aligned}
     $$
     In particular $\operatorname{sa}(f(A), f(B), f(C)) = \varepsilon\operatorname{sa}(A, B, C)$.
   - (v) Let $\ell$ be a line and $Z$, $W$ points not on $\ell$. Then $f(Z)$, $f(W)$ are not on $f(\ell)$, and they are on the same side of $f(\ell)$ precisely when $Z$ and $W$ are on the same side of $\ell$.
   - (vi) If $ABC$ is a triangle, so is $f(A)f(B)f(C)$, and the barycentric coordinates of $f(Z)$ with respect to $f(A)f(B)f(C)$ equal those of $Z$ with respect to $ABC$. Hence $f$ carries the interior of $ABC$ to the interior of $f(A)f(B)f(C)$.
   - (vii) (Angles) If $O$ is different from $A$ and $B$, then $\angle_{f(O)}(f(A), f(B)) = \angle_O(A, B)$. If $\theta \in \operatorname{dang}_O(A, B)$, then $\varepsilon\theta \in \operatorname{dang}_{f(O)}(f(A), f(B))$.
4. (**Moving two points**) If $A \ne B$ and $|A' - B'| = |A - B|$, there are exactly two isometries $f$ of the plane with $f(A) = A'$ and $f(B) = B'$, one direct and one indirect.
5. (**Three points determine it**) Let $ABC$ be a triangle and let $f$, $g$ be isometries of the plane. If $f(A) = g(A)$, $f(B) = g(B)$ and $f(C) = g(C)$, then $f = g$.

"Direct" and "indirect" refer to the sense, counterclockwise or clockwise, in which three points are passed, that is, to the sign of $\operatorname{sa}$; this is different from a direction of a line.
:::

## 직관

책상 위에 종이 한 장을 놓고 도형을 그린 뒤, 종이를 밀고 돌려 다른 자리에 놓습니다. 도형의 자리는 바뀌었지만 점과 점 사이의 거리는 하나도 바뀌지 않았습니다. 종이를 뒤집어 놓아도 거리는 그대로입니다. 학교에서 "포개어진다"고 하는 말이 바로 이런 옮기기입니다. 이 항목은 그 옮기기를 "거리를 바꾸지 않는 함수"라고 정의하고, 그런 함수가 어떤 것들인지 모두 찾습니다.

답은 놀랄 만큼 적습니다. 절댓값이 $1$인 복소수 $u$를 곱하는 것은 원점을 두고 돌리는 일이고, $v$를 더하는 것은 미는 일이며, 켤레 $\overline{Z}$를 취하는 것은 실수축을 따라 접어 뒤집는 일입니다. 등거리사상은 돌리고 미는 것이거나, 먼저 한 번 뒤집고 나서 돌리고 미는 것뿐입니다. 정의에는 거리만 있고 직선이나 넓이 이야기가 없는데도, 식을 알고 나면 직선, 원, 삼각형의 안쪽이 모두 제 모양대로 옮겨진다는 것이 계산으로 나옵니다.

까닭은 거리 세 개가 점 하나를 정하기 때문입니다. $0$과 $1$에서의 거리를 알면 점은 실수축에 대해 서로 뒤집힌 두 자리 가운데 하나이고, $i$에서의 거리까지 알면 하나로 정해집니다. 그래서 $0$, $1$, $i$가 어디로 가는지만 보면 다른 모든 점이 갈 곳이 정해집니다. (4)와 (5)는 같은 말을 아무 삼각형으로 한 것입니다. 종이 위의 두 점을 정해진 자리에 맞추어 놓는 방법은 앞면으로 하나, 뒷면으로 하나입니다.

## 증명

:::idea
$f$를 밀고 돌려 $0$과 $1$을 고정하는 사상 $g$로 바꾼다. $0$과 $1$에서의 거리가 $g(Z)$의 실수부와 허수부의 크기를 정하고, $g(i)$가 $i$인지 $-i$인지가 두 꼴을 가른다. 나머지는 모두 식에서 계산한다.
:::

:::hint[1단계]
$g(0) = 0$, $g(1) = 1$인 등거리사상 $g$에서 $|g(Z)|$와 $|g(Z) - 1|$은 무엇인가? 두 수를 제곱해 빼 보라.
:::

:::hint[2단계]
$g(i)$가 될 수 있는 값은 무엇인가? $g(i) = i$일 때 $|g(Z) - i|^2$을 펼쳐 보라.
:::

:::hint[(5)]
삼각형 $ABC$가 있으면 모든 점은 $xA + yB + zC$, $x + y + z = 1$로 적힌다. (3)의 (vi)이 말하는 것을 식으로 적어 보라.
:::

:::proof
실수를 복소수 자리에 쓰면 허수부가 $0$인 복소수로 읽는다. 아래에서 "꼴 (4)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "직선 (5)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "쪽 (5)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], "좌표 (1)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 번호이다.

**1의 증명.** *두 꼴은 등거리사상이다.* $u \in \mathbb{T}$이면 [[modulus-of-complex-number|복소수의 절댓값]]의 (3)에 의해
$$
\begin{aligned}
&|(uZ + v) - (uW + v)| \\
&\quad = |u||Z - W| \\
&\quad = |Z - W|
\end{aligned}
$$
이다. 둘째 꼴에서는 $|u||\overline{Z - W}|$가 되고, 켤레의 절댓값은 원래의 절댓값과 같으므로(같은 항목의 (2)) 역시 $|Z - W|$이다.

*등거리사상은 두 꼴 가운데 하나이다.* $f$가 등거리사상이라 하자. $v = f(0)$, $u = f(1) - f(0)$으로 두면 $|u| = |1 - 0| = 1$이므로 $u \in \mathbb{T}$이고 $\overline{u}u = 1$이다.
$$
g(Z) = \overline{u}(f(Z) - v)
$$
로 두면 $|\overline{u}| = 1$이므로 $g$도 등거리사상이고 $g(0) = 0$, $g(1) = \overline{u}u = 1$이다. 또 $f(Z) = ug(Z) + v$이다. 따라서 모든 $Z$에서 $g(Z) = Z$이거나, 모든 $Z$에서 $g(Z) = \overline{Z}$임을 보이면 된다.

$Z = x + yi$, $g(Z) = x' + y'i$이고 $x$, $y$, $x'$, $y'$이 실수라 하자. $0$과 $1$에서의 거리에서
$$
\begin{aligned}
|g(Z)|^2 &= |Z|^2, \\
|g(Z) - 1|^2 &= |Z - 1|^2
\end{aligned}
$$
이다. 좌표로 쓰면 $x'^2 + y'^2 = x^2 + y^2$이고 $(x' - 1)^2 + y'^2 = (x - 1)^2 + y^2$이다. 첫 식에서 둘째 식을 빼면 $2x' - 1 = 2x - 1$이므로 $x' = x$이고, 따라서 $y'^2 = y^2$이다. $Z = i$에 쓰면 $g(i) = i$이거나 $g(i) = -i$이다.

$g(i) = i$라 하자. $|g(Z) - i|^2 = |Z - i|^2$이므로 $x'^2 + (y' - 1)^2 = x^2 + (y - 1)^2$이고, $x'^2 + y'^2 = x^2 + y^2$에서 빼면 $2y' - 1 = 2y - 1$이다. 곧 $y' = y$이고 $g(Z) = Z$이다.

$g(i) = -i$라 하자. $h(Z) = \overline{g(Z)}$로 두면, 켤레를 취해도 절댓값은 같으므로 $h$는 등거리사상이고 $h(0) = 0$, $h(1) = 1$, $h(i) = i$이다. 방금 보인 것을 $h$에 쓰면 모든 $Z$에서 $h(Z) = Z$이고, $g(Z) = \overline{Z}$이다.

*$u$와 $v$, 두 꼴의 구별.* 어느 꼴이든 $Z = 0$과 $Z = 1$을 넣으면 $f(0) = v$, $f(1) = u + v$이므로 $u$와 $v$는 $f$로 정해진다. 한 함수가 두 꼴에 함께 들면 $u$와 $v$가 두 꼴에서 같고, $Z = i$를 넣으면 $ui + v = -ui + v$이다. 그러면 $2ui = 0$이고 $u = 0$이 되어 $|u| = 1$에 어긋난다.

**2의 증명.** $u, u' \in \mathbb{T}$이고 $g$가 $u'Z + v'$ 또는 $u'\overline{Z} + v'$으로 정해지는 등거리사상이라 하자. $f(Z) = uZ + v$이면 $f(g(Z))$는 저마다
$$
\begin{gathered}
uu'Z + (uv' + v), \\
uu'\overline{Z} + (uv' + v)
\end{gathered}
$$
이고, $f(Z) = u\overline{Z} + v$이면 저마다
$$
\begin{gathered}
u\overline{u'}\,\overline{Z} + (u\overline{v'} + v), \\
u\overline{u'}Z + (u\overline{v'} + v)
\end{gathered}
$$
이다. $uu'$과 $u\overline{u'}$의 절댓값은 $1$이다. 곧 합성은 두 꼴 가운데 하나이고, $Z$가 켤레 없이 나오는 것은 정확히 $f$와 $g$의 종류가 같을 때이다.

$f(Z) = uZ + v$이면 $f(Z) = W$인 것은 정확히 $Z = \overline{u}W - \overline{u}v$일 때이고, $f(Z) = u\overline{Z} + v$이면 $f(Z) = W$인 것은 정확히 $\overline{Z} = \overline{u}(W - v)$, 곧 $Z = u\overline{W} - u\overline{v}$일 때이다. 어느 경우든 $W$마다 $Z$가 정확히 하나 있으므로 $f$는 전단사이고, 역함수는 $f$와 같은 종류의 등거리사상이다.

**3의 증명.** (1)에 의해 두 점 $P$, $Q$에 대하여
$$
\begin{aligned}
&f(Q) - f(P) \\
&\quad = \begin{cases} u(Q - P) & (\varepsilon = 1) \\ u\,\overline{Q - P} & (\varepsilon = -1) \end{cases}
\end{aligned}
$$
이다. 이것을 (*)라 하자.

(i) $P = A$, $Q = A + t(B - A)$로 두면 $Q - P = t(B - A)$이고, 실수의 켤레는 자신이므로 (*)의 오른쪽은 두 경우 모두 $t(f(B) - f(A))$이다. $A \ne B$이면 $|f(A) - f(B)| = |A - B| > 0$이므로 $f(A) \ne f(B)$이고, $t$가 실수 전체, $0 \le t \le 1$인 실수 전체, $0 \le t$인 실수 전체를 지날 때의 점들이 저마다 직선, 선분, 반직선으로 간다. 중점은 $t = \tfrac{1}{2}$일 때이고, $A = B$이면 $f(A) = f(B)$이므로 성립한다.

(ii) $\ell$의 점 $A$를 잡으면 $\ell$은 직선 $AB$, $B = A + d$이고, (i)에 의해 $f(\ell)$은 직선 $f(A)f(B)$이다. (*)에 의해 $f(B) - f(A)$는 $ud$이거나 $u\overline{d}$이므로 이것이 $f(\ell)$의 방향이다. $u \in \mathbb{T}$이므로 $1/\overline{u} = u$이고, 방향수는
$$
\begin{gathered}
\frac{ud}{\overline{u}\,\overline{d}} = u^2\,\frac{d}{\overline{d}}, \\
\frac{u\overline{d}}{\overline{u}d} = u^2\,\frac{\overline{d}}{d}
\end{gathered}
$$
이다. 두 직선이 평행한 것은 방향수가 같은 것과, 수직인 것은 한 방향수가 다른 것의 $-1$배인 것과 같으므로([[parallel-lines-and-transversals|평행선과 엇각]]의 정의, [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (1)의 (i)), 두 관계는 $f$로 옮겨도 그대로이다.

(iii) $|Z - A| = r$이면 $|f(Z) - f(A)| = r$이다. 거꾸로 $|W - f(A)| = r$이면 (2)에 의해 $W = f(Z)$인 $Z$가 있고 $|Z - A| = |f(Z) - f(A)| = r$이다.

(iv) (*)를 넣으면 $\varepsilon = 1$일 때는 꼴 (4)의 (i)에서, $\varepsilon = -1$일 때는 꼴 (4)의 (ii)와 (i)에서 나온다($|u|^2 = 1$). $\operatorname{sa}$의 식은 정의 $\operatorname{sa}(A, B, C) = \tfrac{1}{2}\operatorname{crs}(B - A, C - A)$에 쓴 것이다.

(v) $\ell$의 서로 다른 두 점 $A$, $B$를 잡는다. $f(A)$, $f(B)$는 $f(\ell)$의 서로 다른 두 점이다. (iv)에 의해 $\operatorname{sa}(f(A), f(B), f(Z)) = \varepsilon\operatorname{sa}(A, B, Z)$이고 $W$에서도 같다. $Z$가 $\ell$ 위에 있지 않으면 이 수는 $0$이 아니므로 $f(Z)$는 $f(\ell)$ 위에 있지 않다(쪽 (3)). $\operatorname{sa}(A, B, Z)$와 $\operatorname{sa}(A, B, W)$의 부호가 같은 것은 둘에 $\varepsilon$을 곱한 두 수의 부호가 같은 것과 같다.

(vi) (iv)에 의해 $\operatorname{sa}(f(A), f(B), f(C)) = \varepsilon\operatorname{sa}(A, B, C) \ne 0$이므로 $f(A)f(B)f(C)$는 삼각형이다(쪽 (3)). 좌표 (1)의 (i)의 식은 $\operatorname{sa}$의 비이고, $f$로 옮기면 분자와 분모에 모두 $\varepsilon$이 곱해지므로 비는 그대로이다. 안쪽은 세 좌표가 모두 양수인 점 전체이고 $f$는 전단사이므로 마지막 말이 따라 나온다.

(vii) $\theta \in \operatorname{dang}_O(A, B)$라 하자. [[directed-angle|방향각]]의 (1)의 (i)에 의해 $B - O = r\exp(i\theta)(A - O)$인 양의 실수 $r$이 있다. (*)를 쓰면 $f(B) - f(O)$는 $\varepsilon = 1$일 때 $r\exp(i\theta)(f(A) - f(O))$이고, $\varepsilon = -1$일 때 $r\,\overline{\exp(i\theta)}\,(f(A) - f(O))$이다. $\overline{\exp(i\theta)} = \exp(-i\theta)$이므로([[polar-form|극형식과 편각]]의 (5)) 두 경우 모두 $\varepsilon\theta \in \operatorname{dang}_{f(O)}(f(A), f(B))$이다. 각의 코사인은 $\operatorname{dot}$과 두 거리로 적히므로([[angle-in-the-plane|평면의 각]]의 (2)) (iv)에 의해 두 각의 코사인이 같고, 따라서 두 각이 같다.

**4의 증명.** $f(Z) = uZ + v$ 꼴이 조건을 만족하면 $B' - A' = u(B - A)$이므로
$$
\begin{gathered}
u = \frac{B' - A'}{B - A}, \\
v = A' - uA
\end{gathered}
$$
이어야 한다. 거꾸로 이렇게 두면 $|u| = |B' - A'|/|B - A| = 1$이고 $f(A) = A'$, $f(B) = A' + u(B - A) = B'$이다. $f(Z) = u\overline{Z} + v$ 꼴에서도 같은 계산으로
$$
\begin{gathered}
u = \frac{B' - A'}{\overline{B - A}}, \\
v = A' - u\overline{A}
\end{gathered}
$$
하나뿐이고, 이것은 조건을 만족한다. (1)에 의해 두 꼴은 겹치지 않고 다른 꼴은 없으므로 정확히 둘이다.

**5의 증명.** $Z$가 평면의 점이고 $ABC$에 대한 무게중심좌표가 $(x, y, z)$라 하자. (3)의 (vi)에 의해
$$
f(Z) = xf(A) + yf(B) + zf(C)
$$
이고 $g$에서도 같은 식이 성립한다. 두 식의 오른쪽이 같으므로 $f(Z) = g(Z)$이다.
:::

## 예시와 반례

:::example[90도 돌려 옮긴 삼각형]
$f(Z) = iZ + 14$라 합시다. $|i| = 1$이므로 (1)의 첫째 꼴입니다. $A = 0$, $B = 14$, $C = 5 + 12i$는 저마다 $14$, $14 + 14i$, $2 + 5i$로 갑니다. 변의 길이를 다시 재면 $14$, $|12 + 9i| = 15$, $|12 - 5i| = 13$으로 그대로입니다. 부호 있는 넓이도 $84$ 그대로입니다. 옮기기 전에 $A$, $B$, $C$의 차례로 도는 것이 시계 반대 방향이었고, 옮긴 뒤에도 그렇습니다.
:::

:::example[켤레를 취한 삼각형]
$f(Z) = \overline{Z}$는 $u = 1$, $v = 0$인 둘째 꼴입니다. 같은 삼각형은 $0$, $14$, $5 - 12i$로 가고 변의 길이는 그대로이지만 부호 있는 넓이는 $-84$입니다. 실수축 위의 점 $0$과 $14$는 움직이지 않습니다. 곧 $0$을 $0$으로, $14$를 $14$로 옮기는 등거리사상 둘은 항등함수와 켤레를 취하는 함수입니다. $C$가 가는 곳을 보면 둘이 구별됩니다.
:::

:::example[두 점에서 식 찾기]
$0$을 $2$로, $5$를 $5 + 4i$로 옮기는 등거리사상을 찾아봅시다. $|5 - 0| = 5$이고 $|(5 + 4i) - 2| = |3 + 4i| = 5$이므로 (4)에 의해 정확히 둘 있습니다. $u = \tfrac{3 + 4i}{5}$, $v = 2$이고, $0$과 $5$는 실수이므로 두 꼴에서 $u$와 $v$가 같습니다. 두 사상은
$$
\begin{gathered}
\tfrac{3 + 4i}{5}Z + 2, \\
\tfrac{3 + 4i}{5}\overline{Z} + 2
\end{gathered}
$$
이고, 점 $5i$를 저마다 $-2 + 3i$와 $6 - 3i$로 옮깁니다.
:::

:::counterexample[한 점까지의 거리만 지키는 함수]
$f(Z) = |Z|$는 모든 점에서 $|f(Z) - f(0)| = |Z - 0|$이지만 등거리사상이 아닙니다. $1$과 $-1$은 거리가 $2$인데 둘 다 $1$로 갑니다. 거리를 지킨다는 조건은 모든 두 점에 대한 것입니다.
:::

:::counterexample[한 직선 위의 세 점]
(5)에서 $A$, $B$, $C$가 삼각형이라는 가정은 뺄 수 없습니다. 항등함수와 켤레를 취하는 함수는 세 점 $0$, $1$, $2$에서 값이 같지만 $i$에서는 다릅니다.
:::

## 확인 질문

:::check[$f(0) = 3$, $f(1) = 3 + i$, $f(i) = 4$인 평면의 등거리사상 $f$의 식은 무엇인가?]
$v = 3$이고 $u = f(1) - f(0) = i$입니다. 첫째 꼴이면 $f(i) = i \cdot i + 3 = 2$여야 하는데 $4$이므로 둘째 꼴입니다. 실제로 $f(Z) = i\overline{Z} + 3$으로 두면 $f(i) = i \cdot (-i) + 3 = 4$입니다.
:::

:::check[변의 길이가 $3$, $4$, $5$인 삼각형의 꼭짓점을 변의 길이가 $3$, $4$, $6$인 삼각형의 꼭짓점으로 옮기는 등거리사상이 있는가?]
없습니다. 등거리사상은 두 꼭짓점의 거리를 바꾸지 않으므로 옮긴 세 꼭짓점의 거리도 $3$, $4$, $5$입니다. 거리 $6$은 나올 수 없습니다.
:::
