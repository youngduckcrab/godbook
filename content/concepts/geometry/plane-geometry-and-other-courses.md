---
title: 평면기하의 말과 다른 강의의 말
title_en: Plane Geometry and Its Counterparts in Other Courses
aliases: [평면기하와 ℝ², 평면의 등거리사상과 강체 운동, 삼각형의 넓이와 조르당 부피, 반전과 뫼비우스 변환, 두 정의의 일치, comparison of definitions, inversion and Möbius transformations]
kind: proposition
field: geometry
msc: ["51M04", "51M05", "51B10"]
level: undergrad
summary: "이 강의가 복소평면에서 정의한 선분, 삼각형, 넓이, 각, 등거리사상이 다른 강의가 ℝ² 나 ℂ 에서 따로 정의한 것과 어떻게 같은지 하나씩 증명한다. 원에 대한 반전은 켤레를 취한 다음 뫼비우스 변환을 한 것이고, 직선과 원은 확장된 복소평면의 원에서 무한원점을 뺀 것임을 보인다."
requires: [real-number-arithmetic, complex-field, complex-conjugate, modulus-of-complex-number, lines-and-circles-through-points, segments-and-rays-in-the-plane, plane-dot-and-cross, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, area-of-a-triangle, isometries-of-the-plane, rotations-and-translations-of-the-plane, line-and-circle, inversion-in-a-circle, inversion-of-lines-and-circles, standard-inner-product, convex-set, closed-triangle, plane-and-complex-plane, jordan-measurable-set, area-between-polygonal-graphs, inverse-cosine, angle-and-orthogonal-parametrization, matrix-vector-product, orthogonal-matrix, rigid-motion-of-rn, extended-complex-plane, moebius-transformation, generalized-circle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, G Fractional linear transformations, p.152; H Elementary transformations, p.152–153, 18.13 Corollary, 18.16 Exercise, p.154; Hints, p.193"
    checked: original
    note: "18.16 은 모든 반전이 켤레를 취하는 것과 일차분수변환의 합성임을 보이라는 문제로 (6)의 (i)이다. 힌트는 반전점의 좌표의 식을 정의에서 셈하는데, 식의 계수가 N 의 성분을 켤레로 바꾼 것이다. 일차분수변환의 정의(p.152)는 분모가 0 이 되는 점의 값을 ∞, ∞ 의 값을 a/c 로 정하고, (6)의 (i)의 마지막 두 식이 같은 약속을 적은 것이다. 18.13 은 일차분수변환이 직선과 원을 직선이나 원으로 옮긴다는 것을 반전에 관한 정리에서 얻는다. 확인 질문 '뫼비우스 변환이 직선과 원을 직선이나 원으로 옮긴다는 것을 이 강의의 말로 다시 얻을 수 있는가?'와 같은 방향이다. p.152–153 은 z ↦ 1/z 이 단위원에 대한 반전과 실수축에 대한 반사의 합성이라고 설명한다. 반례 '단위원에 대한 반전은 뫼비우스 변환이 아니다'의 반전이 여기에 나온다."
  - ref: petrunin-euclidean-plane
    loc: "10 Inversion, B Inversive plane and circlines, 10.7 Theorem, p.76"
    checked: original
    note: "평면에 점 ∞ 를 하나 더하고, 반전이 중심과 ∞ 를 맞바꾸며, 모든 직선이 ∞ 를 지난다고 정한다. (6)의 (ii)는 이 약속을 확장된 복소평면의 무한원점으로 적은 것이다. 10.7 은 직선이나 원을 반전한 것이 직선이나 원이라는 정리로, (ii)의 마지막 등식에서 쓰는 사실이다."
  - ref: petrunin-euclidean-plane
    loc: "18 Complex coordinates, B Complex coordinates, p.146–147, C Conjugation and absolute value, 식 ➍, p.148, E Argument and polar coordinates, 식 ➏, p.149"
    checked: original
    note: "평면을 실수의 순서쌍 전체로 보고, 점 (x, y) 에 복소수 x + iy 를 대응시켜 그 점의 complex coordinate 라 부른다. 이 항목의 ϖ 이다. ➍ 는 두 점의 거리가 복소수의 차의 절댓값이라는 것이고, ➏ 은 부호 있는 각을 복소수의 몫의 편각으로 적는다. (4)는 부호 없는 각을 내적으로 정한 각과 잇는다."
  - ref: martelli-geometric-topology
    loc: "2.3.1 Möbius transformations, Proposition 2.3.2, p.65"
    checked: original
    note: "원에 대한 반전과 직선에 대한 반사가 모두 z̄ 의 일차분수식인 'Möbius anti-transformation' 이라는 명제이다. 증명은 평행이동과 복소수배로 단위원과 실수축의 경우로 옮긴다. 반전에 관한 부분이 (6)의 (i)이고, 이 항목은 행렬 N 을 곧바로 적는다."
  - ref: lebl-guide-complex-analysis
    loc: "1.4절 Linear fractional transformations, Figure 1.6 (p.22)"
    checked: original
    note: "z ↦ 1/z 을 단위원에 대한 유클리드 평면기하의 반전과 켤레의 합성으로 설명하고, 반전 자체는 1/z̄ 이라고 적는다. (6)의 (i)에서 M = 0, R = 1 인 경우이고, 반례 '단위원에 대한 반전은 뫼비우스 변환이 아니다'의 함수와 같다."
  - ref: planetmath-geometry
    loc: "inversion of plane, 51K99-InversionOfPlane.tex:93–97; Euclidean transformation, 51A10-EuclideanTransformation.tex:73–94; geometry as the study of invariants under certain transformations, 51-01-GeometryAsTheStudyOfInvariantsUnderCertainTransformations.tex:107–121"
    checked: original
    note: "첫째 항목은 원에 대한 반전이 언제나 뫼비우스 변환이라 하고 단위원의 경우를 f(z) = 1/z 로 적는다. 정의대로 셈하면 1/z̄ 이고, 켤레가 든다는 것이 (6)과 반례 '단위원에 대한 반전은 뫼비우스 변환이 아니다'이다. 둘째 항목은 평면의 회전과 반사를 2 × 2 행렬로 적는다. 회전의 행렬이 (5)의 것이다. 셋째 항목은 ℝⁿ 의 거리를 지키는 전단사가 직교행렬 U 와 벡터 c 로 Ux + c 꼴이라고 증명 없이 적는다. n = 2 이면 (5)의 강체 운동이다."
  - ref: mathlib4-euclidean-geometry
    loc: "InnerProductGeometry.angle, Mathlib/Geometry/Euclidean/Angle/Unoriented/Basic.lean:40; Complex.oangle, angle_eq_abs_oangle_toReal, Mathlib/Geometry/Euclidean/Angle/Oriented/Basic.lean:581, 629; Complex.rotation, rotation_map_complex, Mathlib/Geometry/Euclidean/Angle/Oriented/Rotation.lean:350, 357; volume_eq_volume_real_closedInterior, Mathlib/Geometry/Euclidean/Volume/MeasureSimplex.lean:133"
    checked: original
    note: "두 벡터의 각을 내적을 노름의 곱으로 나눈 값의 아크코사인으로 정의하고, ℂ 에서 부호 있는 각이 켤레를 곱한 수의 편각이라는 것과, 부호 없는 각이 그 절댓값이라는 것을 증명한다. (4)의 두 각의 관계이다. 회전에 관한 두 정리는 ℂ 의 회전이 절댓값 1 인 복소수를 곱하는 것이고, 2차원 내적공간의 회전을 복소수로 옮겨 셈할 수 있다는 것이다. (5)의 마지막 문장에 견줄 수 있다. 마지막 정리는 식으로 정한 단체의 부피가 닫힌 안쪽의 르베그 측도와 같다는 것이고, (3)은 삼각형의 경우를 조르당 가측 집합의 부피로 말한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
이 항목은 이 강의의 말과 다른 강의의 말을 잇는다. 이 강의의 말은 다음 항목의 것이다. 선분과 직선은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 부호 있는 넓이 $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형과 그 안쪽, 변은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 삼각형의 넓이는 [[area-of-a-triangle|삼각형의 넓이]], 각 $\angle_O(A, B)$는 [[angle-in-the-plane|평면의 각]], 평면의 등거리사상과 도는 방향을 지킨다는 말은 [[isometries-of-the-plane|평면의 등거리사상]], 회전 $\operatorname{turn}_{P,\theta}$는 [[rotations-and-translations-of-the-plane|회전과 평행이동]], $\operatorname{Inv}_{M,R}$은 [[inversion-in-a-circle|원에 대한 반전]], 반전한 도형은 [[inversion-of-lines-and-circles|반전과 직선, 원]]의 (5)의 것이다.

$\varpi : \mathbb{R}^2 \to \mathbb{C}$는 $\varpi(x) = x_1 + x_2i$인 전단사이다([[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]). $\varpi^{-1}$은 그 역함수이다. $p$, $q$, $r$은 $\mathbb{R}^2$의 원소이고 $A = \varpi(p)$, $B = \varpi(q)$, $C = \varpi(r)$이다. $\mathbb{R}^2$에는 [[standard-inner-product|표준내적]] $\langle \cdot, \cdot \rangle$과 그 노름 $\lVert \cdot \rVert$를 준다.

다음이 성립한다.

1. (**선분과 볼록집합**) $p$와 $q$를 잇는 선분([[convex-set|볼록집합]])의 $\varpi$에 의한 상은 선분 $AB$이다. 따라서 $D \subseteq \mathbb{R}^2$가 볼록집합인 것은 정확히 $\varpi(D)$의 모든 두 점 $X$, $Y$에서 선분 $XY$가 $\varpi(D)$에 포함될 때이다.
2. (**삼각형**) $ABC$가 삼각형이면 [[closed-triangle|닫힌 삼각형]] $\Delta(A, B, C)$는 삼각형 $ABC$의 안쪽과 세 변의 합집합이다.
3. (**넓이**) $S \subseteq \mathbb{R}^2$가 [[area-between-polygonal-graphs|꺾은선으로 둘러싸인 넓이]]의 (4)에서 말하는, 꼭짓점이 $p$, $q$, $r$인 삼각형이라 하자. $\varpi(S) = \Delta(A, B, C)$이고, $S$는 [[jordan-measurable-set|조르당 가측]]이며
   $$
   \operatorname{vol}(S) = |\operatorname{sa}(A, B, C)|
   $$
   이다. $ABC$가 삼각형이면 이것은 이 강의의 삼각형 $ABC$의 넓이이다.
4. (**각**) $p \ne r$이고 $q \ne r$이면
   $$
   \angle_C(A, B) = \angle(p - r,\ q - r)
   $$
   이다. 오른쪽은 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]에서 정의한 두 벡터 사이의 각이다.
5. (**등거리사상과 강체 운동**) $f : \mathbb{C} \to \mathbb{C}$가 함수이고 $g = \varpi^{-1} \circ f \circ \varpi$라 하자. $f$가 평면의 등거리사상인 것은 정확히 $g : \mathbb{R}^2 \to \mathbb{R}^2$가 [[rigid-motion-of-rn|강체 운동]]일 때이다. 이때 $f$가 도는 방향을 지키는 것은 정확히 $g$가 고유 강체 운동일 때이다. $f = \operatorname{turn}_{P,\theta}$이면 $g$의 직교행렬 부분은
   $$
   \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}
   $$
   이다.
6. (**반전과 뫼비우스 변환**) $M$이 평면의 점이고 $R > 0$이라 하자. 함수 $\jmath(z) = [z : 1]$과 무한원점 $[1 : 0]$은 [[extended-complex-plane|확장된 복소평면]] $\mathbb{P}^1(\mathbb{C})$의 것이고
   $$
   N = \begin{pmatrix} M & R^2 - |M|^2 \\ 1 & -\overline{M} \end{pmatrix}
   $$
   이라 하자. $\det N = -R^2 \ne 0$이므로 $N$은 [[moebius-transformation|뫼비우스 변환]]을 정한다.
   - (i) $Z \ne M$이면
     $$
     \jmath(\operatorname{Inv}_{M,R}(Z)) = N\,\jmath(\overline{Z})
     $$
     이다. 또 $N\,\jmath(\overline{M}) = [1 : 0]$이고 $N[1 : 0] = \jmath(M)$이다.
   - (ii) $T$가 원이면 $\widehat{T} = \jmath(T)$로, 직선이면 $\widehat{T} = \jmath(T) \cup \{[1 : 0]\}$으로 두자. $\mathbb{P}^1(\mathbb{C})$의 원([[generalized-circle|ℙ¹(ℂ) 의 원]])은 바로 이런 $\widehat{T}$들이다. $J(\jmath(Z)) = N\,\jmath(\overline{Z})$이고 $J([1 : 0]) = N[1 : 0]$인 함수 $J : \mathbb{P}^1(\mathbb{C}) \to \mathbb{P}^1(\mathbb{C})$는 $J(J(X)) = X$를 만족하고, $T$가 직선이나 원이고 $T'$이 $\operatorname{Inv}_{M,R}$로 $T$를 반전한 도형이면 $J(\widehat{T}) = \widehat{T'}$이다.

기호 $\widehat{T}$와 $J$는 이 항목에서만 쓴다. 다른 강의의 직각 회전 $J$와는 다른 것이다.
:::

:::english
Let $\varpi : \mathbb{R}^2 \to \mathbb{C}$ be the bijection $\varpi(x) = x_1 + x_2i$, let $p, q, r \in \mathbb{R}^2$, and put $A = \varpi(p)$, $B = \varpi(q)$, $C = \varpi(r)$.

1. (**Segments and convex sets**) The image under $\varpi$ of the line segment joining $p$ and $q$ is the segment $AB$. Hence $D \subseteq \mathbb{R}^2$ is convex exactly when the segment $XY$ is contained in $\varpi(D)$ for all $X, Y \in \varpi(D)$.
2. (**Triangles**) If $ABC$ is a triangle, the closed triangle $\Delta(A, B, C)$ is the union of the interior and the three sides of $ABC$.
3. (**Area**) Let $S \subseteq \mathbb{R}^2$ be the triangle with vertices $p, q, r$, that is, the set of all $t_1p + t_2q + t_3r$ with $t_1, t_2, t_3 \ge 0$ and $t_1 + t_2 + t_3 = 1$. Then $\varpi(S) = \Delta(A, B, C)$, $S$ is Jordan measurable, and $\operatorname{vol}(S) = |\operatorname{sa}(A, B, C)|$. If $ABC$ is a triangle, this is its area in the sense of this course.
4. (**Angles**) If $p \ne r$ and $q \ne r$, then $\angle_C(A, B) = \angle(p - r, q - r)$, where the right side is the angle between two vectors defined by the inverse cosine.
5. (**Isometries and rigid motions**) Let $f : \mathbb{C} \to \mathbb{C}$ and $g = \varpi^{-1} \circ f \circ \varpi$. Then $f$ is an isometry of the plane exactly when $g$ is a rigid motion of $\mathbb{R}^2$, and in that case $f$ is direct exactly when $g$ is proper. If $f = \operatorname{turn}_{P,\theta}$, the orthogonal matrix of $g$ is $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$.
6. (**Inversion and Möbius transformations**) Let $M$ be a point, $R > 0$, $\jmath(z) = [z : 1]$, and
   $$
   N = \begin{pmatrix} M & R^2 - |M|^2 \\ 1 & -\overline{M} \end{pmatrix},
   $$
   so that $\det N = -R^2 \ne 0$. (i) If $Z \ne M$, then $\jmath(\operatorname{Inv}_{M,R}(Z)) = N\,\jmath(\overline{Z})$; moreover $N\,\jmath(\overline{M}) = [1 : 0]$ and $N[1 : 0] = \jmath(M)$. (ii) Put $\widehat{T} = \jmath(T)$ for a circle $T$ and $\widehat{T} = \jmath(T) \cup \{[1 : 0]\}$ for a line $T$. The circles of $\mathbb{P}^1(\mathbb{C})$ are exactly these sets. Define $J$ on $\mathbb{P}^1(\mathbb{C})$ by $J(\jmath(Z)) = N\,\jmath(\overline{Z})$ and $J([1 : 0]) = N[1 : 0]$. Then $J(J(X)) = X$, and if $T'$ is the line or circle into which $\operatorname{Inv}_{M,R}$ turns a line or circle $T$, then $J(\widehat{T}) = \widehat{T'}$.
:::

## 직관

이 항목은 건너뛰어도 됩니다. 이 강의는 평면의 점을 복소수로 두고 필요한 말을 처음부터 정의했습니다. 다른 강의도 선분, 삼각형, 넓이, 각을 말하지만 저마다의 목적에 맞게 따로 정의했습니다. 볼록집합은 아무 벡터공간에서, 넓이는 적분으로, 각은 아크코사인으로 정의합니다. 같은 이름으로 부르는 두 가지가 정말 같은지는 따져 보아야 압니다.

평면을 적는 방법부터 다릅니다. 여기서는 점이 복소수 $x + yi$이고, 다른 강의에서는 $\mathbb{R}^2$의 원소 $(x, y)$입니다. 두 집합을 같은 것으로 보지 않고 함수 $\varpi$로 옮겨 놓고 견줍니다. $\varpi$는 거리와 덧셈과 실수배를 지키므로, 거리와 덧셈과 실수배로만 말한 것은 그대로 옮겨집니다.

반전의 경우는 조금 더 재미있습니다. 반전점의 식 $M + \dfrac{R^2}{\overline{Z} - \overline{M}}$을 통분하면 $\overline{Z}$에 대한 일차식을 일차식으로 나눈 것이 됩니다. 켤레만 아니라면 뫼비우스 변환의 꼴입니다. 그리고 이 강의에서 늘 따로 다룬 반전의 중심도 갈 곳이 생깁니다. 무한원점 하나를 더해 놓으면 중심은 무한원점으로, 무한원점은 중심으로 갑니다. "반전의 중심을 지나는 원은 직선이 된다"는 말은 "그 점을 지나는 원이 무한원점을 지나는 원이 된다"는 말로 바뀌고, 직선과 원을 나누어 말할 까닭이 없어집니다.

## 증명

:::idea
(1)–(5)는 $\varpi$가 덧셈, 실수배, 거리, 내적을 지킨다는 것으로 옮긴다. 각은 두 정의의 코사인이 같다는 것을, 등거리사상은 복소수를 곱하는 것이 어떤 행렬인지를 본다. (6)은 반전점의 식을 통분한다.
:::

:::hint[(5)]
$u = a + bi$이면 $u\varpi(x) = \varpi(Qx)$인 $2 \times 2$ 행렬 $Q$를 찾는다.
:::

:::proof
아래에서 "사상 (1)" 등은 [[plane-and-complex-plane|ℝ² 와 ℂ, 직각 회전]]의 번호이다. 사상 (4)와 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 정의에 의해 $x$, $y \in \mathbb{R}^2$이면
$$
\begin{aligned}
\operatorname{dot}(\varpi(x), \varpi(y)) &= \langle x, y \rangle, \\
\operatorname{crs}(\varpi(x), \varpi(y)) &= x_1y_2 - x_2y_1
\end{aligned}
$$
이다. 이 두 식을 (가)라 하자.

**1의 증명.** 사상 (2)에 의해 $0 \le t \le 1$이면
$$
\begin{aligned}
&\varpi((1 - t)p + tq) \\
&\quad = (1 - t)A + tB \\
&\quad = A + t(B - A)
\end{aligned}
$$
이다. 왼쪽 괄호 안은 $p$와 $q$를 잇는 선분의 원소이고 오른쪽은 선분 $AB$의 원소이므로 첫 주장이 성립한다. $\varpi$는 전단사이므로 $p$, $q$를 잇는 선분이 $D$에 포함되는 것은 정확히 선분 $AB$가 $\varpi(D)$에 포함될 때이다. 볼록집합의 정의에서 둘째 주장이 나온다.

**2의 증명.** [[closed-triangle|닫힌 삼각형]]의 (1)에 의해 $\Delta(A, B, C)$는 $x$, $y$, $z \ge 0$이고 $x + y + z = 1$인 실수로 $xA + yB + zC$라고 쓸 수 있는 점 전체이다. 이것은 무게중심좌표가 모두 $0$ 이상인 점 전체이고, [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 (4)에 의해 안쪽과 세 변의 합집합이다.

**3의 증명.** $S$는 $t_1$, $t_2$, $t_3 \ge 0$이고 합이 $1$인 $t_1p + t_2q + t_3r$ 전체이다. 사상 (2)에 의해 $\varpi$는 이 원소를 $t_1A + t_2B + t_3C$로 옮기므로 닫힌 삼각형의 (1)에 의해 $\varpi(S) = \Delta(A, B, C)$이다. 꺾은선으로 둘러싸인 넓이의 (4)에 의해 $S$는 조르당 가측이고 $\operatorname{vol}(S) = \frac{1}{2}|D|$이다. 여기서
$$
\begin{aligned}
D &= (q_1 - p_1)(r_2 - p_2) \\
&\quad - (r_1 - p_1)(q_2 - p_2)
\end{aligned}
$$
이다. (가)를 $x = q - p$, $y = r - p$에 쓰면 $D = \operatorname{crs}(B - A, C - A) = 2\operatorname{sa}(A, B, C)$이다. [[area-of-a-triangle|삼각형의 넓이]]는 $|\operatorname{sa}(A, B, C)|$로 정의했다.

**4의 증명.** $v = p - r$, $w = q - r$은 영벡터가 아니다. (가)와 사상 (3)에 의해 $\operatorname{dot}(A - C, B - C) = \langle v, w \rangle$, $|A - C| = \lVert v \rVert$, $|B - C| = \lVert w \rVert$이다. [[angle-in-the-plane|평면의 각]]의 (2)와 [[angle-and-orthogonal-parametrization|각과 직교 매개화]]의 (1)의 (i)에 의해 두 각의 코사인은 모두 $\dfrac{\langle v, w \rangle}{\lVert v \rVert\,\lVert w \rVert}$이다. 두 각은 모두 $0$부터 $\pi$까지의 수이므로 평면의 각의 (1)에 의해 같다.

**5의 증명.** $x$, $y \in \mathbb{R}^2$이면 $\varpi(g(x)) = f(\varpi(x))$이므로 사상 (3)에 의해
$$
\begin{aligned}
&\lVert g(x) - g(y) \rVert \\
&\quad = |f(\varpi(x)) - f(\varpi(y))|, \\
&\lVert x - y \rVert = |\varpi(x) - \varpi(y)|
\end{aligned}
$$
이다. $\varpi$는 전사이므로, $f$가 평면의 등거리사상인 것은 정확히 $g$가 거리를 지킬 때이고, [[rigid-motion-of-rn|ℝⁿ 의 강체 운동]]의 (2)에 의해 정확히 $g$가 강체 운동일 때이다.

$f$가 평면의 등거리사상이라 하자. [[isometries-of-the-plane|평면의 등거리사상]]의 (1)에 의해 $|u| = 1$인 $u = a + bi$ ($a$, $b$는 실수)와 $v \in \mathbb{C}$가 있어 $f(Z) = uZ + v$이거나 $f(Z) = u\overline{Z} + v$이다. $c = \varpi^{-1}(v)$라 하자. 행렬
$$
\begin{gathered}
Q_1 = \begin{pmatrix} a & -b \\ b & a \end{pmatrix}, \\
Q_2 = \begin{pmatrix} a & b \\ b & -a \end{pmatrix}
\end{gathered}
$$
을 두면 $(a + bi)(x_1 + x_2i) = (ax_1 - bx_2) + (bx_1 + ax_2)i$이고 $(a + bi)(x_1 - x_2i) = (ax_1 + bx_2) + (bx_1 - ax_2)i$이므로 $u\varpi(x) = \varpi(Q_1x)$, $u\,\overline{\varpi(x)} = \varpi(Q_2x)$이다. 그러므로 앞의 꼴이면 $g(x) = Q_1x + c$, 뒤의 꼴이면 $g(x) = Q_2x + c$이다. $g$의 직교행렬 부분은 하나로 정해지므로(ℝⁿ 의 강체 운동의 (1)) 이 행렬이 직교행렬 부분이다. $\det Q_1 = a^2 + b^2 = 1$이고 $\det Q_2 = -(a^2 + b^2) = -1$이므로, $f$가 도는 방향을 지키는 것은 정확히 $g$가 고유 강체 운동일 때이다. $f = \operatorname{turn}_{P,\theta}$이면 $u = \exp(i\theta) = \cos\theta + i\sin\theta$이므로 $Q_1$이 진술의 행렬이다.

**6의 증명.** $\det N = -M\overline{M} - (R^2 - |M|^2) = -R^2$이다.

(i) $Z \ne M$이면 $\overline{Z} - \overline{M} \ne 0$이고
$$
\begin{aligned}
&\operatorname{Inv}_{M,R}(Z) \\
&\quad = M + \frac{R^2}{\overline{Z} - \overline{M}} \\
&\quad = \frac{M\overline{Z} + R^2 - |M|^2}{\overline{Z} - \overline{M}}
\end{aligned}
$$
이다. 뫼비우스 변환의 (1)의 (i)에 의해 $\jmath$로 옮긴 값은 $N\,\jmath(\overline{Z})$이다. 같은 항목의 (1)의 (ii)와 (iii)에 의해 $N\,\jmath(\overline{M}) = [1 : 0]$이고 $N[1 : 0] = \jmath(M)$이다.

(ii) $\mathbb{P}^1(\mathbb{C})$의 원이 바로 $\widehat{T}$들이라는 것은 [[generalized-circle|ℙ¹(ℂ) 의 원]]의 (2)이다. (i)에 의해 $J$는 $Z \ne M$이면 $\jmath(Z)$를 $\jmath(\operatorname{Inv}_{M,R}(Z))$로 옮기고, $\jmath(M)$과 $[1 : 0]$을 맞바꾼다. 반전을 두 번 하면 제자리이므로([[inversion-in-a-circle|원에 대한 반전]]의 (2)) 모든 $X$에서 $J(J(X)) = X$이다.

$T$가 직선이나 원이라 하자. [[inversion-of-lines-and-circles|반전과 직선, 원]]의 (5)에 의해 $T' - \{M\}$은 $T - \{M\}$의 상이므로, $J$는 $\jmath(T - \{M\})$을 $\jmath(T' - \{M\})$으로 옮긴다. 남은 두 점을 보자. $[1 : 0] \in \widehat{T}$는 $T$가 직선이라는 말이고, 같은 (5)에 의해 $T'$이 $M$을 지난다는 말, 곧 $J([1 : 0]) = \jmath(M) \in \widehat{T'}$이라는 말이다. $\jmath(M) \in \widehat{T}$는 $T$가 $M$을 지난다는 말이고, $T'$이 직선이라는 말, 곧 $J(\jmath(M)) = [1 : 0] \in \widehat{T'}$이라는 말이다. 그러므로 $X \in \widehat{T}$인 것은 정확히 $J(X) \in \widehat{T'}$일 때이다. $J$는 전사이므로 $J(\widehat{T}) = \widehat{T'}$이다.
:::

## 예시와 반례

:::example[꼭짓점이 0, 14, 5+12i 인 삼각형]
$p = (0, 0)$, $q = (14, 0)$, $r = (5, 12)$로 둡니다. $D = 14 \cdot 12 - 5 \cdot 0 = 168$이므로 적분으로 정의한 넓이는 $84$이고, $\operatorname{sa}(0, 14, 5 + 12i) = 84$와 같습니다. 꼭짓점 $0$에서의 각은 어느 쪽으로 셈해도 코사인이 $\frac{14 \cdot 5}{14 \cdot 13} = \frac{5}{13}$인 수입니다. [[inverse-cosine|아크코사인]]으로 쓰면 $\arccos\frac{5}{13}$입니다.
:::

:::example[직각만큼 도는 회전과 실수축에 대한 반사]
$f(Z) = iZ$이면 $g$의 행렬은 $\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$이고 행렬식은 $1$입니다. $f(Z) = \overline{Z}$이면 $u = 1$이고 행렬은 $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$, 행렬식은 $-1$입니다. 앞의 것은 도는 방향을 지키고 뒤의 것은 뒤집습니다.
:::

:::example[중심이 1 이고 반지름이 2 인 원에 대한 반전]
$M = 1$, $R = 2$이면 $N = \begin{pmatrix} 1 & 3 \\ 1 & -1 \end{pmatrix}$이고, 반전점의 식은 $\dfrac{\overline{Z} + 3}{\overline{Z} - 1}$입니다. $Z = 3$을 넣으면 $3$이고, $3$은 원 위의 점이므로 제자리입니다. $Z = i$를 넣으면 $\dfrac{3 - i}{-1 - i} = -1 + 2i$입니다. 직접 셈해도 $1 + \dfrac{4}{\overline{i - 1}} = 1 + \dfrac{4}{-1 - i} = -1 + 2i$입니다.
:::

:::counterexample[단위원에 대한 반전은 뫼비우스 변환이 아니다]
$\operatorname{Inv}_{0,1}(Z) = 1/\overline{Z}$는 단위원 위의 세 점 $1$, $i$, $-1$을 제자리에 둡니다. 항등함수가 아닌 뫼비우스 변환의 고정점은 많아야 둘이므로([[moebius-transformation|뫼비우스 변환]]의 (5)), 이 반전이 뫼비우스 변환과 일치한다면 항등함수여야 합니다. 그러나 $2$는 $\frac{1}{2}$로 갑니다. (6)에서 켤레를 빼놓을 수 없습니다.
:::

:::counterexample[꼭짓점과 겹친 점으로 각을 말하려 할 때]
(4)에서 $p = r$이면 $p - r$이 영벡터입니다. 영벡터와 다른 벡터 사이의 각은 정의하지 않고, 이 강의도 $A = C$이면 $\angle_C(A, B)$를 정의하지 않습니다. 두 정의가 모두 빠뜨리는 경우가 같습니다. 넓이는 다릅니다. $p = r$이어도 (3)은 성립하고 두 쪽이 모두 $0$입니다.
:::

## 확인 질문

:::check[원의 안쪽은 볼록집합과 어떤 관계인가?]
중심이 $\varpi(x)$이고 반지름이 $r$인 원의 안쪽은 $x$를 중심으로 하고 반지름이 $r$인 $\mathbb{R}^2$의 열린 공의 상입니다. $\varpi$가 거리를 지키기 때문입니다. 열린 공은 [[convex-set|볼록집합]]의 (3)에 의해 볼록이므로, (1)에 의해 원의 안쪽의 두 점을 잇는 선분은 안쪽에 포함됩니다. [[line-and-circle|직선과 원, 접선]]의 (5)와 맞습니다.
:::

:::check[뫼비우스 변환이 직선과 원을 직선이나 원으로 옮긴다는 것을 이 강의의 말로 다시 얻을 수 있는가?]
반전에서 나오는 것은 얻을 수 있습니다. (6)의 $J$를 두 반전에 대하여 차례로 하면 켤레가 두 번 들어가 없어지고 뫼비우스 변환이 됩니다. $J$마다 $\widehat{T}$를 $\widehat{T'}$으로 옮기므로 합성도 $\mathbb{P}^1(\mathbb{C})$의 원을 $\mathbb{P}^1(\mathbb{C})$의 원으로 옮깁니다. 예를 들어 중심이 같은 두 반전을 합성하면 중심 닮음입니다. 모든 뫼비우스 변환이 이렇게 나온다는 것은 여기서 증명하지 않았습니다.
:::

:::check[(5)에서 $f$가 전단사라고 가정해야 하는가?]
아닙니다. 두 강의 모두 거리를 지킨다는 것만 가정합니다. 평면의 등거리사상은 저절로 전단사이고([[isometries-of-the-plane|평면의 등거리사상]]의 (2)), 강체 운동도 전단사입니다.
:::
