---
title: 직선에 대한 반사
title_en: Reflection in a Line
aliases: [반사, 선대칭, 대칭점, 직선에 대한 대칭, 헤론의 원리, reflection in a line, mirror image, reflection across a line, Heron's principle]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "직선 ℓ 위의 점 A 와 ℓ 의 방향수 dn(ℓ)로 Ref_ℓ(Z) = A + dn(ℓ)·conj(Z − A)를 정한다. 이 사상은 두 번 하면 제자리로 돌아오는 등거리사상이고 고정점은 ℓ 의 점들이다. ℓ 밖의 점 Z 에서 ℓ 은 Z 와 Ref_ℓ(Z)의 수직이등분선이고 두 점은 ℓ 의 다른 쪽에 있다. 직선을 거쳐 가는 가장 짧은 꺾은 길을 이것으로 찾는다."
requires: [real-number-arithmetic, order-properties-of-reals, function-composition, inverse-function, complex-number, complex-field, complex-conjugate, modulus-of-complex-number, complex-triangle-inequality, unit-circle-parametrization, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, perpendicular-lines-and-feet, isometries-of-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, D Reflection across a line, 5.8 Proposition, p.39, 5.10 Corollary, p.40; 18 Complex coordinates, C Conjugation and absolute value, p.147"
    checked: original
    note: "출처는 점 P 에서 직선에 수선을 내리고 다른 쪽으로 같은 거리만큼 이어 간 점을 P 의 reflection 이라 한다. 이 항목은 식으로 정의하고, 출처의 정의에 해당하는 성질을 (3)의 (i)로 증명한다. 5.10 Corollary 는 반사가 motion 이고 각의 부호를 뒤집는다는 것으로 (1)의 앞부분에 해당한다. 출처의 증명은 두 변과 끼인각이 같은 삼각형의 합동을 쓴다. P 와 P′ 이 같은 것은 P 가 직선 위에 있을 때뿐이라는 말도 이 절에 있다. 18장 C절은 켤레를 취하는 것이 실수축에 대한 반사라고 적는다. 정의의 식에서 ℓ 이 실수축인 경우이다."
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, B Perpendicular bisector, 5.3 Exercise, 5.5 Exercise, p.38, F The perpendicular is shortest, 5.16 Exercise, p.42"
    checked: original
    note: "5.3 은 [AB]의 수직이등분선에 대하여 AX < BX 인 것이 X 와 A 가 같은 쪽에 있을 때라는 것이고 (4)의 뒷부분에 해당한다. 5.5 는 고정점 F 가 있는 motion 이 X 를 Y 로 옮기면 F 가 [XY]의 수직이등분선 위에 있다는 것이다. X 와 Y 가 다르고 motion 이 반사이면 이것은 (3)의 (ii)에서 나온다. 5.16 은 P, Q 가 직선의 한쪽에 있을 때 PM + MQ 를 가장 작게 하는 M 이 직선 P′Q 위에 있음을 보이라는 것으로 (6)에 해당한다."
  - ref: planetmath-geometry
    loc: "Heron's principle, 51M04-HeronsPrinciple.tex:53–113"
    checked: original
    note: "직선 위의 점 X 에서 AX + XB 가 가장 작을 때 두 직선 AX, BX 가 직선과 같은 각을 이룬다는 정리이다. 끝부분(112–113줄)에서 A 를 반사한 점 A′ 으로 꺾은 길의 길이를 견준다. (6)의 증명은 이 견주기와 같다. 각에 관한 결론은 이 항목이 다루지 않는다. 두 점이 직선의 다른 쪽에 있으면 X 가 직선 AB 위에 있다는 말(62줄)은 반례 '두 점이 다른 쪽에 있을 때'의 경우이다."
  - ref: planetmath-geometry
    loc: "determining rotations and reflections in ℝ², 51A15-DeterminingRotationsAndReflectionsInmathbbR2.tex:51–85; Euclidean transformation, 51A10-EuclideanTransformation.tex:85–96"
    checked: original
    note: "직선 y = mx + b 와 x = c 에 대한 반사의 좌표 식을, 직선을 원점을 지나는 직선으로 옮겼다가 되돌리는 방법으로 구한다. 두 항목 모두 원점을 지나는 직선의 기울어진 각의 두 배를 θ 로 두고 반사의 식을 적는다. 직관의 2θ 와 같은 두 배이다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.reflection, reflection_reflection, reflection_eq_self_iff, le_perpBisector_self_reflection, reflection_perpBisector_left, Mathlib/Geometry/Euclidean/Projection.lean:417, 454, 472, 584, 600"
    checked: original
    note: "아핀 부분공간에 대한 반사를 정의한다. reflection_reflection 은 두 번 하면 항등함수라는 (1)의 일부이고, le_perpBisector_self_reflection 은 부분공간이 점과 그 대칭점의 수직이등분선에 들어 있다는 것으로 (3)의 (ii)에 해당한다. reflection_eq_self_iff 는 (2)에, 수직이등분선에 대한 반사가 한 끝점을 다른 끝점으로 옮긴다는 reflection_perpBisector_left 는 (3)의 (iii)의 일부에 해당한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 선분, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선의 방향과 방향수 $\operatorname{dn}(\ell)$은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 직선의 같은 쪽과 다른 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 수선의 발과 수직이등분선은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 등거리사상과 도는 방향을 뒤집는다는 말은 [[isometries-of-the-plane|평면의 등거리사상]]의 것이다. $d$가 $\ell$의 방향이면 $\operatorname{dn}(\ell) = d/\overline{d}$이고 그 절댓값은 $1$이다.

**반사.** $\ell$이 직선이고 $A$가 $\ell$의 점이라 하자. 평면의 점 $Z$에 대하여
$$
\operatorname{Ref}_\ell(Z) = A + \operatorname{dn}(\ell)\,\overline{(Z - A)}
$$
로 둔다. 이 값은 $\ell$의 점 $A$를 어떻게 잡아도 같다. 함수 $\operatorname{Ref}_\ell : \mathbb{C} \to \mathbb{C}$를 **직선 $\ell$에 대한 반사**(reflection in $\ell$)라 하고, $\operatorname{Ref}_\ell(Z)$를 $\ell$에 대한 $Z$의 **대칭점**이라 한다.

다음이 성립한다. $\ell$, $\ell'$은 직선이고 $A$, $B$, $P$, $Q$, $X$, $Z$, $W$는 평면의 점이다.

1. (등거리사상) $\operatorname{Ref}_\ell$은 도는 방향을 뒤집는 등거리사상이고, $\operatorname{Ref}_\ell \circ \operatorname{Ref}_\ell$은 항등함수이다. $n \ne 0$, $k$가 실수이고 $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$이면
   $$
   \begin{gathered}
   \operatorname{Ref}_\ell(Z) = Z - 2sn, \\
   s = \frac{\operatorname{dot}(n, Z) - k}{|n|^2}
   \end{gathered}
   $$
   이다.
2. (고정점) $\operatorname{Ref}_\ell(Z) = Z$인 것은 정확히 $Z$가 $\ell$ 위에 있을 때이다.
3. (**수직이등분선**)
   - (i) $F$가 $Z$에서 $\ell$에 내린 수선의 발이면 $\operatorname{Ref}_\ell(Z) = 2F - Z$이다. 곧 $F$는 $Z$와 $\operatorname{Ref}_\ell(Z)$의 중점이다.
   - (ii) $Z$가 $\ell$ 위에 있지 않으면 $\ell$은 $Z$와 $\operatorname{Ref}_\ell(Z)$의 수직이등분선이다. 따라서 $\ell$은 $|X - Z| = |X - \operatorname{Ref}_\ell(Z)|$인 점 $X$ 전체이다.
   - (iii) $A \ne B$이면 $\operatorname{Ref}_\ell(A) = B$인 직선 $\ell$은 정확히 하나 있고, 그것은 $A$와 $B$의 수직이등분선이다. 이때 $\operatorname{Ref}_\ell(B) = A$이다.
4. (**두 쪽**) $Z$가 $\ell$ 위에 있지 않으면 $Z$와 $\operatorname{Ref}_\ell(Z)$는 $\ell$의 다른 쪽에 있다. 이때 $|X - Z| < |X - \operatorname{Ref}_\ell(Z)|$인 것은 정확히 $X$가 $\ell$의 $Z$와 같은 쪽에 있을 때이다.
5. (직선이 정하고, 직선을 정한다) $\ell$의 서로 다른 두 점을 고정하는 평면의 등거리사상은 항등함수와 $\operatorname{Ref}_\ell$ 둘뿐이다. $\operatorname{Ref}_\ell = \operatorname{Ref}_{\ell'}$인 것은 정확히 $\ell = \ell'$일 때이다. $f$가 평면의 등거리사상이면 $f \circ \operatorname{Ref}_\ell \circ f^{-1} = \operatorname{Ref}_{f(\ell)}$이다.
6. (**가장 짧은 꺾은 길**) $P$와 $Q$가 $\ell$의 같은 쪽에 있고 $P' = \operatorname{Ref}_\ell(P)$라 하자. 선분 $P'Q$는 $\ell$과 정확히 한 점 $M_0$에서 만난다. $\ell$의 모든 점 $M$에 대하여
   $$
   |P - M| + |M - Q| \ge |P' - Q|
   $$
   이고, 등호가 성립하는 것은 정확히 $M = M_0$일 때이다.
:::

:::english
Points of the plane, segments and midpoints are as in "Segments and Rays in the Plane", feet of perpendiculars and perpendicular bisectors as in "Perpendicular Lines and Feet", $\operatorname{dot}$ as in "The Dot and Cross Forms of Two Complex Numbers", directions of a line and the direction number $\operatorname{dn}(\ell)$ as in "Three Equations of a Line", the same side and different sides of a line as in "Signed Area and the Two Sides of a Line", and isometries and "indirect" as in "Isometries of the Plane". If $d$ is a direction of $\ell$, then $\operatorname{dn}(\ell) = d/\overline{d}$, which has modulus $1$.

**Reflection.** Let $\ell$ be a line and $A$ a point of $\ell$. For a point $Z$ of the plane put
$$
\operatorname{Ref}_\ell(Z) = A + \operatorname{dn}(\ell)\,\overline{(Z - A)}.
$$
This value does not depend on the choice of the point $A$ of $\ell$. The function $\operatorname{Ref}_\ell : \mathbb{C} \to \mathbb{C}$ is called the **reflection in the line $\ell$**, and $\operatorname{Ref}_\ell(Z)$ the **mirror image** of $Z$ in $\ell$.

The following hold. $\ell$, $\ell'$ are lines and $A$, $B$, $P$, $Q$, $X$, $Z$, $W$ are points of the plane.

1. (Isometry) $\operatorname{Ref}_\ell$ is an indirect isometry, and $\operatorname{Ref}_\ell \circ \operatorname{Ref}_\ell$ is the identity function. If $n \ne 0$, $k$ is real and $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$, then
   $$
   \begin{gathered}
   \operatorname{Ref}_\ell(Z) = Z - 2sn, \\
   s = \frac{\operatorname{dot}(n, Z) - k}{|n|^2}.
   \end{gathered}
   $$
2. (Fixed points) $\operatorname{Ref}_\ell(Z) = Z$ precisely when $Z$ is on $\ell$.
3. (**Perpendicular bisectors**)
   - (i) If $F$ is the foot of the perpendicular from $Z$ to $\ell$, then $\operatorname{Ref}_\ell(Z) = 2F - Z$; that is, $F$ is the midpoint of $Z$ and $\operatorname{Ref}_\ell(Z)$.
   - (ii) If $Z$ is not on $\ell$, then $\ell$ is the perpendicular bisector of $Z$ and $\operatorname{Ref}_\ell(Z)$. Hence $\ell$ is the set of all points $X$ with $|X - Z| = |X - \operatorname{Ref}_\ell(Z)|$.
   - (iii) If $A \ne B$, there is exactly one line $\ell$ with $\operatorname{Ref}_\ell(A) = B$, namely the perpendicular bisector of $A$ and $B$. In this case $\operatorname{Ref}_\ell(B) = A$.
4. (**The two sides**) If $Z$ is not on $\ell$, then $Z$ and $\operatorname{Ref}_\ell(Z)$ are on different sides of $\ell$. In this case $|X - Z| < |X - \operatorname{Ref}_\ell(Z)|$ precisely when $X$ is on the same side of $\ell$ as $Z$.
5. (The line determines the reflection and conversely) The only isometries of the plane fixing two given different points of $\ell$ are the identity function and $\operatorname{Ref}_\ell$. We have $\operatorname{Ref}_\ell = \operatorname{Ref}_{\ell'}$ precisely when $\ell = \ell'$. If $f$ is an isometry of the plane, then $f \circ \operatorname{Ref}_\ell \circ f^{-1} = \operatorname{Ref}_{f(\ell)}$.
6. (**The shortest broken path**) Let $P$ and $Q$ be on the same side of $\ell$ and $P' = \operatorname{Ref}_\ell(P)$. The segment $P'Q$ meets $\ell$ in exactly one point $M_0$. For every point $M$ of $\ell$
   $$
   |P - M| + |M - Q| \ge |P' - Q|,
   $$
   with equality precisely when $M = M_0$.
:::

## 직관

직선 $\ell$을 거울로 여기면 $\operatorname{Ref}_\ell(Z)$는 거울에 비친 $Z$의 자리입니다. 또는 종이를 $\ell$을 따라 접었을 때 $Z$와 맞닿는 자리라고 해도 됩니다. 학교에서는 "$Z$에서 $\ell$에 직각으로 가서 같은 거리만큼 더 간 점"이라고 배웁니다. (3)의 (i)이 그 말입니다.

식이 왜 이렇게 생겼는지는 두 단계로 보면 쉽습니다. $\ell$이 실수축이면 뒤집는 일은 켤레 $\overline{Z}$를 취하는 것입니다. 이때 $1$이 방향이므로 방향수도 $1$이고, $A = 0$으로 두면 식은 $\overline{Z}$가 됩니다. $\ell$이 $0$을 지나고 실수축에서 $\theta$만큼 기울었다면, 점의 방향이 실수축에서 $\alpha$만큼 돌아간 자리일 때 대칭점은 $2\theta - \alpha$만큼 돌아간 자리입니다. 켤레를 취해 $-\alpha$로 만들고 $2\theta$만큼 돌리면 됩니다. 절댓값이 $1$인 수 $d$가 $\theta$만큼 돌아간 방향이면 $d/\overline{d} = d^2$은 $2\theta$만큼 돌아간 수이고, 이것이 방향수입니다. $\ell$이 $0$을 지나지 않으면 $A$를 원점처럼 여겨 같은 일을 합니다.

(6)은 오래된 문제의 답입니다. 강가의 집 $P$에서 나와 강 $\ell$에서 물을 긷고 강의 같은 쪽에 있는 집 $Q$로 갈 때, 어디서 물을 길어야 가장 덜 걸을까요? 강을 거울로 삼아 $P$를 강 건너 $P'$으로 옮기면, 강가의 점 $M$까지의 거리는 $P$에서 재나 $P'$에서 재나 같습니다. 그러니 $P'$에서 $Q$까지 가는 길을 찾는 문제가 되고, 가장 짧은 길은 곧은 길입니다.

## 증명

:::idea
정의의 식에서 두 번 한 결과와 고정점을 계산한다. 직선을 $\operatorname{dot}(n, Z) = k$로 적으면 반사는 $n$ 방향으로 $\operatorname{dot}(n, Z) - k$를 부호만 바꾸는 일이 되고, $sn$만큼 옮긴 점이 수선의 발이므로 직선은 두 점의 수직이등분선이 된다. (6)은 (3)의 (ii)와 선분의 거리 성질을 합친 것이다.
:::

:::hint[(1)의 식]
$\ell$의 방향으로 $d = in$을 쓰면 $\operatorname{dn}(\ell) = -n/\overline{n}$이다. $w = Z - A$라 두고 $2\operatorname{dot}(n, w) = \overline{n}w + n\overline{w}$를 써 보라.
:::

:::hint[(3)의 (i)]
수선의 발을 $n$과 $k$로 적은 식은 무엇인가? (1)의 $s$와 견주어 보라.
:::

:::hint[(6)]
$|P - M|$을 $P'$이 들어간 거리로 바꾸어 보라. $|P' - M| + |M - Q|$가 $|P' - Q|$와 같은 것은 언제인가?
:::

:::proof
실수를 복소수 자리에 쓰면 허수부가 $0$인 복소수로 읽는다. 아래에서 "꼴 (5)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "직선 (5)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "쪽 (5)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], "등거리 (4)" 등은 [[isometries-of-the-plane|평면의 등거리사상]]의 번호이다.

**점을 어떻게 잡아도 같다.** $A$, $A_1$이 $\ell$의 점이라 하자. 직선 (5)의 (ii)에 의해 $A_1 - A = \operatorname{dn}(\ell)\,\overline{(A_1 - A)}$이다. 따라서
$$
\begin{aligned}
&A_1 + \operatorname{dn}(\ell)\,\overline{(Z - A_1)} \\
&\quad = A_1 + \operatorname{dn}(\ell)\,\overline{(Z - A)} \\
&\qquad - \operatorname{dn}(\ell)\,\overline{(A_1 - A)} \\
&\quad = A + \operatorname{dn}(\ell)\,\overline{(Z - A)}
\end{aligned}
$$
이다.

**1의 증명.** $\operatorname{Ref}_\ell(Z) = \operatorname{dn}(\ell)\overline{Z} + (A - \operatorname{dn}(\ell)\overline{A})$이고 $|\operatorname{dn}(\ell)| = 1$이므로 등거리 (1)의 (ii)의 꼴이다. $Z' = \operatorname{Ref}_\ell(Z)$이면 $Z' - A = \operatorname{dn}(\ell)\,\overline{(Z - A)}$이므로
$$
\begin{aligned}
&\operatorname{Ref}_\ell(Z') \\
&\quad = A + \operatorname{dn}(\ell)\,\overline{\operatorname{dn}(\ell)}\,(Z - A) \\
&\quad = A + (Z - A) = Z
\end{aligned}
$$
이다.

이제 $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$라 하자. 직선 (3)에 의해 $in$은 $\ell$의 방향이고
$$
\operatorname{dn}(\ell) = \frac{in}{-i\,\overline{n}} = -\frac{n}{\overline{n}}
$$
이다. $w = Z - A$라 하자. $\operatorname{dot}(n, A) = k$이므로 $\operatorname{dot}(n, Z) - k = \operatorname{dot}(n, w)$이고, 이것은 $\overline{n}w$의 실수부이므로 $2\operatorname{dot}(n, w) = \overline{n}w + n\overline{w}$이다([[complex-conjugate|켤레복소수]]의 (3)). $|n|^2 = n\overline{n}$으로 나누고 $n$을 곱하면
$$
2sn = \frac{\overline{n}w + n\overline{w}}{\overline{n}} = w + \frac{n}{\overline{n}}\,\overline{w}
$$
이다. 따라서
$$
\begin{aligned}
Z - 2sn &= A + w - 2sn \\
&= A - \frac{n}{\overline{n}}\,\overline{w} \\
&= \operatorname{Ref}_\ell(Z)
\end{aligned}
$$
이다.

모든 직선은 $\operatorname{dot}(n, Z) = k$ 꼴이므로(직선 (3)), 아래에서는 $\ell$을 이 꼴로 적고 $s$를 (1)의 수로 쓴다.

**2의 증명.** (1)에 의해 $\operatorname{Ref}_\ell(Z) = Z$인 것은 $2sn = 0$인 것과 같고, $n \ne 0$이므로 $s = 0$, 곧 $\operatorname{dot}(n, Z) = k$인 것과 같다.

**3의 증명.** (i) [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (2)에 의해 $F = Z - sn$이다. (1)에 의해 $\operatorname{Ref}_\ell(Z) = Z - 2sn = 2F - Z$이다.

(ii) $Z' = \operatorname{Ref}_\ell(Z)$라 하자. $Z$가 $\ell$ 위에 있지 않으므로 $F \ne Z$이고, $Z' - Z = 2(F - Z)$이므로 $Z' \ne Z$이다. 직선 $ZZ'$은 직선 $ZF$, 곧 $Z$를 지나는 $\ell$의 수선이다. (i)에 의해 $\ell$은 $Z$와 $Z'$의 중점 $F$를 지나므로 $\ell$은 $Z$와 $Z'$의 수직이등분선이다. 뒷말은 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (4)의 (i)이다.

(iii) $A$와 $B$의 수직이등분선을 $m$, 중점을 $M$이라 하자. 직선 $AB$는 $A$를 지나고 $m$에 수직이며 $m$과 $M$에서 만나므로 $M$은 $A$에서 $m$에 내린 수선의 발이다. (i)에 의해 $\operatorname{Ref}_m(A) = 2M - A = B$이고, (1)에 의해 $\operatorname{Ref}_m(B) = A$이다. 거꾸로 $\operatorname{Ref}_\ell(A) = B$이면 $A \ne B$이므로 (2)에 의해 $A$는 $\ell$ 위에 있지 않고, (ii)에 의해 $\ell = m$이다.

**4의 증명.** $Z$가 $\ell$ 위에 있지 않으면 (3)의 (ii)에 의해 $\ell$은 $Z$와 $\operatorname{Ref}_\ell(Z)$의 수직이등분선이다. 이제 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (4)의 (ii)를 $A = Z$, $B = \operatorname{Ref}_\ell(Z)$에 쓰면 된다.

**5의 증명.** $A$, $B$가 $\ell$의 서로 다른 점이라 하자. 등거리 (4)에 의해 $A$와 $B$를 고정하는 등거리사상은 도는 방향을 지키는 것 하나와 뒤집는 것 하나이다. 항등함수는 앞의 것이고, (1)과 (2)에 의해 $\operatorname{Ref}_\ell$은 뒤의 것이다.

$\operatorname{Ref}_\ell = \operatorname{Ref}_{\ell'}$이면 두 사상의 고정점 전체가 같으므로 (2)에 의해 $\ell = \ell'$이다. 거꾸로는 정의에서 나온다.

$g = f \circ \operatorname{Ref}_\ell \circ f^{-1}$이라 하자. 등거리 (2)에 의해 $f$와 $f^{-1}$은 종류가 같으므로 $g$는 도는 방향을 뒤집는 등거리사상이다. $X$가 $\ell$ 위에 있으면 $g(f(X)) = f(\operatorname{Ref}_\ell(X)) = f(X)$이다. $f(\ell)$은 직선이므로(등거리 (3)의 (ii)) $g$는 직선 $f(\ell)$의 모든 점을 고정한다. 항등함수는 도는 방향을 지키므로 $g$는 항등함수가 아니고(등거리 (1)), 앞에서 보인 것을 $f(\ell)$에 쓰면 $g = \operatorname{Ref}_{f(\ell)}$이다.

**6의 증명.** (4)에 의해 $P'$은 $P$와 다른 쪽에 있으므로 $Q$와도 다른 쪽에 있다. 쪽 (6)에 의해 선분 $P'Q$는 $\ell$과 정확히 한 점 $M_0$에서 만난다. $M$이 $\ell$의 점이면 (3)의 (ii)에 의해 $|P - M| = |P' - M|$이므로
$$
\begin{aligned}
&|P - M| + |M - Q| \\
&\quad = |P' - M| + |M - Q| \\
&\quad \ge |P' - Q|
\end{aligned}
$$
이다([[complex-triangle-inequality|복소수의 삼각부등식]]의 (5)). 등호가 성립하는 것은 정확히 $M$이 선분 $P'Q$에 속할 때이고([[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)), $\ell$의 점 가운데 그런 것은 $M_0$뿐이다.
:::

## 예시와 반례

:::example[두 축과 대각선]
실수축은 $1$을 방향으로 가지므로 방향수가 $1$이고 반사는 $\overline{Z}$입니다. 허수축은 $i$를 방향으로 가지므로 방향수가 $i/(-i) = -1$이고 반사는 $-\overline{Z}$입니다. 점 $5 + 12i$는 저마다 $5 - 12i$와 $-5 + 12i$로 갑니다. $0$과 $1 + i$를 지나는 직선의 방향수는 $\tfrac{1 + i}{1 - i} = i$이고 반사는 $i\overline{Z}$입니다. $5 + 12i$는 $i(5 - 12i) = 12 + 5i$로 갑니다. 두 좌표를 맞바꾸는 것입니다.
:::

:::example[꼭짓점의 대칭점]
$B = 14$, $C = 5 + 12i$를 지나는 직선을 $\ell$이라 하고 $0$의 대칭점을 구해 봅시다. $B - C = 3(3 - 4i)$이므로 $3 - 4i$가 $\ell$의 방향이고
$$
\begin{aligned}
\operatorname{dn}(\ell) &= \frac{3 - 4i}{3 + 4i} \\
&= \frac{-7 - 24i}{25}
\end{aligned}
$$
입니다. $A$ 자리에 $\ell$의 점 $14$를 쓰면
$$
\begin{aligned}
\operatorname{Ref}_\ell(0) &= 14 + \frac{-7 - 24i}{25}\cdot(-14) \\
&= \frac{448 + 336i}{25}
\end{aligned}
$$
입니다. $0$과 이 점의 중점은 $\tfrac{224 + 168i}{25} = 8.96 + 6.72i$이고 그 절댓값은 $11.2$입니다. (3)의 (i)에 의해 이 중점은 꼭짓점 $0$에서 직선 $BC$에 내린 수선의 발이고, $\tfrac{1}{2} \cdot 15 \cdot 11.2 = 84$는 이 삼각형의 부호 있는 넓이와 같습니다.
:::

:::example[강가에서 물을 긷는 길]
$\ell$이 실수축이고 $P = 4i$, $Q = 5 + 8i$라 합시다. $P' = -4i$이고 $|P' - Q| = |5 + 12i| = 13$이므로 가장 짧은 길의 길이는 $13$입니다. 선분 $P'Q$의 점 $-4i + t(5 + 12i)$의 허수부가 $0$인 것은 $t = \tfrac{1}{3}$일 때이므로 $M_0 = \tfrac{5}{3}$입니다. 직접 재면
$$
\begin{gathered}
|4i - \tfrac{5}{3}| = \tfrac{13}{3}, \\
|\tfrac{5}{3} - (5 + 8i)| = \tfrac{26}{3}
\end{gathered}
$$
이고 합은 $13$입니다. $M = 0$으로 가면 $4 + \sqrt{89}$로 $13$보다 깁니다.
:::

:::counterexample[도는 방향을 뒤집지만 반사가 아닌 사상]
$f(Z) = \overline{Z} + 1$은 도는 방향을 뒤집는 등거리사상이지만 어떤 직선에 대한 반사도 아닙니다. 반사에는 고정점이 있는데, $x + yi$가 $f$의 고정점이면 실수부에서 $x + 1 = x$가 되어야 합니다. 두 번 하면 항등함수가 되지도 않습니다. $f(f(Z)) = Z + 2$입니다.
:::

:::counterexample[두 점이 다른 쪽에 있을 때]
(6)에서 $P$와 $Q$가 같은 쪽에 있다는 가정을 빼면 $|P' - Q|$는 가장 작은 값이 아닙니다. 실수축과 $P = 4i$, $Q = 5 - 8i$에서 $P' = -4i$이고 $|P' - Q| = |5 - 4i| = \sqrt{41}$인데, 어떤 $M$을 잡아도 $|P - M| + |M - Q|$는 $|P - Q| = 13$ 이상입니다. 이때는 선분 $PQ$가 이미 $\ell$을 지나므로 곧게 가면 됩니다.
:::

## 확인 질문

:::check[$\operatorname{Ref}_\ell(2 + i) = 6 + i$이면 $\ell$은 어떤 직선인가?]
(3)의 (iii)에 의해 $\ell$은 $2 + i$와 $6 + i$의 수직이등분선입니다. 중점 $4 + i$를 지나고 실수축과 평행한 직선에 수직이므로, 실수부가 $4$인 점 전체입니다.
:::

:::check[두 반사의 합성이 다시 반사일 수 있는가?]
없습니다. 두 반사는 모두 도는 방향을 뒤집으므로 [[isometries-of-the-plane|평면의 등거리사상]]의 (2)에 의해 합성은 도는 방향을 지킵니다. 반사는 도는 방향을 뒤집고, 한 등거리사상이 두 종류에 함께 들지는 않습니다. 이를테면 실수축에 대한 반사 뒤에 허수축에 대한 반사를 하면 $-Z$입니다.
:::
