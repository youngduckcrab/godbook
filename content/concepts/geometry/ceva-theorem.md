---
title: 체바 정리
title_en: Ceva's Theorem
aliases: [체바의 정리, 체비안, 판아우벨 정리, 꼭짓점에서 맞은편 변으로 그은 세 직선, Ceva theorem, cevian, concurrent cevians, van Aubel's theorem]
kind: theorem
field: geometry
msc: ["51M04", "51N10"]
level: undergrad
summary: "삼각형 ABC 의 세 변을 늘인 직선 위에 A′ = (1 − x)B + xC, B′ = (1 − y)C + yA, C′ = (1 − z)A + zB 를 잡는다. 세 직선 AA′, BB′, CC′ 이 한 점을 함께 지나거나 서로 평행한 것은 정확히 xyz = (1 − x)(1 − y)(1 − z)일 때이다. 세 점이 변의 끝점이 아닌 점이면 만나는 점은 하나이고 삼각형의 안쪽에 있다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, complex-field, modulus-of-complex-number, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, barycentric-coordinates-of-a-triangle, line-meets-triangle, parallel-lines-and-transversals, menelaus-theorem]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "14 Affine geometry, E Three theorems, 14.20 Exercise, p.120, Hints, 14.20, p.189"
    checked: original
    note: "출처는 세 직선 (AA′), (BB′), (CC′)이 한 점 X 에서 만날 때의 체바 정리 (a)와 판아우벨 정리 (b)를 메넬라오스 정리로 증명하라는 연습문제로 싣고, 힌트에서 삼각형 AA′B 와 AA′C 에 메넬라오스 정리를 쓰라고 한다. p.120 의 'Signed versions' 는 비에 부호를 붙인 식과 역을 말한다. 출처의 부호 있는 비 AX/BX 는 X 가 A 와 B 사이에 있을 때 음수여서 체바 정리의 곱이 −1 이고, 이 항목의 비는 그때 양수여서 곱이 1 이다. 이 항목은 무게중심좌표로 증명하고, 세 직선이 서로 평행한 경우를 함께 다룬다."
  - ref: petrunin-euclidean-plane
    loc: "20 Area, H The area method, 20.25 Exercise, p.175, Hints, 20.25, p.195; 8 Triangle geometry, C Medians and centroid, 8.6 Theorem, p.60"
    checked: original
    note: "세 점이 변의 끝점이 아니고 세 선분이 한 점 X 에서 만날 때, 삼각형 ABX, BCX, CAX 의 넓이의 비로 거리의 비를 적어 거리의 비의 곱이 1 임을 끌어내는 연습문제이다. 직관 글의 넓이 설명이 이 생각과 같다. 8.6 은 세 중선이 한 점에서 만난다는 정리로 예시 '세 중선'과 같은 사실이다."
  - ref: planetmath-geometry
    loc: "Ceva's theorem, 51A05-CevasTheorem.tex:44–51; proof of Ceva's theorem, 51A05-ProofOfCevasTheorem.tex:32–58; cevian, 51M99-Cevian.tex:33; Van Aubel theorem, 51N20-VanAubelTheorem.tex:34–37; proof of Van Aubel theorem, 51N20-ProofOfVanAubelTheorem.tex:35–61; proof of Van Aubel's theorem, 51N20-ProofOfVanAubelsTheorem.tex:67–114"
    checked: original
    note: "방향 있는 선분의 비의 곱이 1 인 것과 세 직선이 한 점에서 만나는 것이 같다고 진술하고, 덧붙인 말에서 점이 변을 늘인 곳에 있거나 무한히 먼 곳에 있어도 된다고 한다. 세 직선이 서로 평행한 경우가 만나는 점이 무한히 먼 곳에 있는 경우에 해당한다. 증명은 닮은 삼각형을 쓴다. 'cevian' 항목은 꼭짓점과 맞은편 변의 점을 잇는 선분을 cevian 이라 한다. Van Aubel theorem 항목은 (6)의 식을 거리의 비로 진술한다. 증명은 둘로, 하나는 각의 이등분선 정리의 일반화와 체바 정리를, 하나는 여섯 조각의 넓이를 쓴다."
  - ref: mathlib4-euclidean-geometry
    loc: "Affine.Triangle.prod_eq_prod_one_sub_of_mem_line_point_lineMap, prod_div_one_sub_eq_one_of_mem_line_point_lineMap, Mathlib/LinearAlgebra/AffineSpace/Ceva.lean:133, 202"
    checked: original
    note: "앞의 것은 세 직선이 한 점 p′ 을 함께 지나면 매개변수의 곱 ∏ r_i 와 ∏ (1 − r_i)가 같다는 정리이다. 비 대신 xyz 와 (1 − x)(1 − y)(1 − z)를 쓰는 (2)의 한 방향과 같은 꼴이다. 뒤의 것은 r_i 가 모두 0 이 아닐 때 r_i/(1 − r_i)의 곱이 1 이라고 적으며, (5)의 식에 해당한다."
  - ref: hol-light-plane-geometry
    loc: "CEVA, 100/ceva.ml:95–101"
    checked: original
    note: "세 점이 변 위에 있을 때(끝점이어도 된다), 거리의 곱 둘이 같은 것과 세 선분이 한 점을 함께 지나는 것이 동치라고 진술한다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 직선 $AB$, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]], 삼각형과 그 안쪽, 무게중심좌표는 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 것이다.

$ABC$가 삼각형이고
$$
\begin{aligned}
A' &= (1 - x)B + xC, \\
B' &= (1 - y)C + yA, \\
C' &= (1 - z)A + zB
\end{aligned}
$$
라 하자. $x$, $y$, $z$는 아무 실수이다. $A$는 직선 $BC$ 위에 있지 않으므로 $A \ne A'$이고, 같은 까닭으로 $B \ne B'$, $C \ne C'$이다. 따라서 세 직선 $AA'$, $BB'$, $CC'$은 언제나 정해진다. 세 직선이 **서로 평행하다**는 것은 그 가운데 어느 두 직선도 평행하다는 뜻이고, 이것은 어떤 $0$이 아닌 복소수 $d$가 세 직선 모두의 방향이라는 말과 같다.

다음이 성립한다.

1. (세 직선의 식) 점의 무게중심좌표를 $(p, q, r)$로 쓰면, 세 직선 $AA'$, $BB'$, $CC'$은 저마다
   $$
   \begin{aligned}
   xq &= (1 - x)r, \\
   yr &= (1 - y)p, \\
   zp &= (1 - z)q
   \end{aligned}
   $$
   인 점 전체이다.
2. (**체바 정리**) 식
   $$
   xyz = (1 - x)(1 - y)(1 - z)
   $$
   가 성립하는 것은 정확히 세 직선 $AA'$, $BB'$, $CC'$이 한 점을 함께 지나거나 서로 평행할 때이다. 두 경우가 함께 일어나지는 않고, 한 점을 함께 지날 때 그런 점은 하나뿐이다.
3. (만나는 점) (2)의 식이 성립한다고 하고 $\sigma = xy + 1 - y$로 두자. $(x, y) \ne (0, 1)$이면, 세 직선이 한 점을 함께 지나는 것은 정확히 $\sigma \ne 0$일 때이고 그 점은
   $$
   \begin{aligned}
   &\frac{1}{\sigma}\bigl(xyA + (1 - x)(1 - y)B \\
   &\qquad + x(1 - y)C\bigr)
   \end{aligned}
   $$
   이다. $(x, y) = (0, 1)$이면 $A' = B$, $B' = A$이고 세 직선이 함께 지나는 점은 $C'$이다.
4. (**변 위의 점일 때**) $x$, $y$, $z$가 모두 $0$보다 크고 $1$보다 작다고 하자. 곧 $A'$, $B'$, $C'$이 저마다 $B$와 $C$, $C$와 $A$, $A$와 $B$ 사이에 있다고 하자. 다음 세 말은 서로 동치이다.
   - (i) $xyz = (1 - x)(1 - y)(1 - z)$이다.
   - (ii) 세 직선 $AA'$, $BB'$, $CC'$이 한 점을 함께 지난다.
   - (iii) 거리의 곱이 같다.
     $$
     \begin{aligned}
     &|A' - B|\,|B' - C| \\
     &\qquad \cdot |C' - A| \\
     &\quad = |C - A'|\,|A - B'| \\
     &\qquad \cdot |B - C'|
     \end{aligned}
     $$

   이때 함께 지나는 점은 삼각형 $ABC$의 안쪽에 있고, 세 선분 $AA'$, $BB'$, $CC'$ 모두에 속한다.
5. (**비로 쓴 꼴**) $A'$이 $B$도 $C$도 아니고, $B'$이 $C$도 $A$도 아니고, $C'$이 $A$도 $B$도 아니면, (2)의 식은
   $$
   \begin{aligned}
   &\frac{A' - B}{C - A'} \cdot \frac{B' - C}{A - B'} \\
   &\quad \cdot \frac{C' - A}{B - C'} = 1
   \end{aligned}
   $$
   과 동치이다. 세 몫은 $0$이 아닌 실수이다.
6. (**판아우벨 정리**) 세 직선이 한 점 $K$를 함께 지나고 $K \ne A'$이면, $C' \ne B$, $B' \ne C$이고
   $$
   \begin{aligned}
   \frac{K - A}{A' - K} &= \frac{C' - A}{B - C'} \\
   &\quad + \frac{B' - A}{C - B'}
   \end{aligned}
   $$
   이다. 세 몫은 실수이다.
:::

:::english
Points of the plane, the line $AB$ and "between" are as in "Segments and Rays in the Plane", directions of a line as in "Three Equations of a Line", parallel lines as in "Parallel Lines and Transversals", and triangles, their interiors and barycentric coordinates as in "Barycentric Coordinates with Respect to a Triangle".

Let $ABC$ be a triangle and
$$
\begin{aligned}
A' &= (1 - x)B + xC, \\
B' &= (1 - y)C + yA, \\
C' &= (1 - z)A + zB,
\end{aligned}
$$
where $x$, $y$, $z$ are arbitrary real numbers. Since $A$ is not on the line $BC$, we have $A \ne A'$, and for the same reason $B \ne B'$ and $C \ne C'$. Hence the three lines $AA'$, $BB'$, $CC'$ are always defined. We say the three lines are **mutually parallel** if any two of them are parallel; equivalently, some nonzero complex number $d$ is a direction of all three.

The following hold.

1. (Equations of the three lines) Writing $(p, q, r)$ for the barycentric coordinates of a point, the lines $AA'$, $BB'$, $CC'$ are respectively the sets of all points with
   $$
   \begin{aligned}
   xq &= (1 - x)r, \\
   yr &= (1 - y)p, \\
   zp &= (1 - z)q.
   \end{aligned}
   $$
2. (**Ceva's theorem**) The equation
   $$
   xyz = (1 - x)(1 - y)(1 - z)
   $$
   holds precisely when the three lines $AA'$, $BB'$, $CC'$ pass through a common point or are mutually parallel. The two cases do not occur together, and in the first case the common point is unique.
3. (The common point) Suppose the equation of (2) holds and put $\sigma = xy + 1 - y$. If $(x, y) \ne (0, 1)$, the three lines pass through a common point precisely when $\sigma \ne 0$, and the point is
   $$
   \begin{aligned}
   &\frac{1}{\sigma}\bigl(xyA + (1 - x)(1 - y)B \\
   &\qquad + x(1 - y)C\bigr).
   \end{aligned}
   $$
   If $(x, y) = (0, 1)$, then $A' = B$, $B' = A$ and the common point of the three lines is $C'$.
4. (**Points on the sides**) Suppose $x$, $y$, $z$ are all greater than $0$ and less than $1$; that is, $A'$, $B'$, $C'$ are between $B$ and $C$, $C$ and $A$, $A$ and $B$ respectively. The following three statements are equivalent.
   - (i) $xyz = (1 - x)(1 - y)(1 - z)$.
   - (ii) The three lines $AA'$, $BB'$, $CC'$ pass through a common point.
   - (iii) The products of distances are equal:
     $$
     \begin{aligned}
     &|A' - B|\,|B' - C| \\
     &\qquad \cdot |C' - A| \\
     &\quad = |C - A'|\,|A - B'| \\
     &\qquad \cdot |B - C'|.
     \end{aligned}
     $$

   In this case the common point is in the interior of the triangle $ABC$ and belongs to all three segments $AA'$, $BB'$, $CC'$.
5. (**In terms of ratios**) If $A'$ is neither $B$ nor $C$, $B'$ is neither $C$ nor $A$, and $C'$ is neither $A$ nor $B$, then the equation of (2) is equivalent to
   $$
   \begin{aligned}
   &\frac{A' - B}{C - A'} \cdot \frac{B' - C}{A - B'} \\
   &\quad \cdot \frac{C' - A}{B - C'} = 1.
   \end{aligned}
   $$
   The three quotients are nonzero real numbers.
6. (**Van Aubel's theorem**) If the three lines pass through a common point $K$ and $K \ne A'$, then $C' \ne B$, $B' \ne C$ and
   $$
   \begin{aligned}
   \frac{K - A}{A' - K} &= \frac{C' - A}{B - C'} \\
   &\quad + \frac{B' - A}{C - B'}.
   \end{aligned}
   $$
   The three quotients are real numbers.
:::

## 직관

삼각형의 꼭짓점마다 맞은편 변으로 직선을 하나씩 긋습니다. 두 직선은 대개 한 점에서 만나지만, 셋째 직선까지 그 점을 지나는 것은 특별한 일입니다. 체바 정리는 그 특별한 일이 언제 일어나는지를 세 변이 나뉘는 비로 말해 줍니다. 세 중선이 한 점에서 만난다는 것도, 비가 모두 $1$이라 곱이 $1$이라는 말 한마디로 끝납니다.

왜 비의 곱일까요? 세 직선이 안쪽의 한 점 $K$에서 만난다고 하고 삼각형을 $K$에서 세 조각 $KAB$, $KBC$, $KCA$로 나누어 봅시다. $C'$이 변 $AB$를 나누는 비 $|C' - A| : |B - C'|$은 조각 $KCA$와 $KBC$의 넓이의 비와 같습니다. 두 조각은 변 $KC$를 함께 갖고, 직선 $CC'$에서 $A$와 $B$가 떨어진 정도의 비가 바로 그 비이기 때문입니다. 세 변에서 이런 비를 하나씩 적으면 세 넓이가 분자와 분모에 한 번씩 나와 곱하면 $1$이 됩니다. 증명은 이 생각을 무게중심좌표로 적은 것입니다. $K$의 좌표 $p$, $q$, $r$이 바로 세 조각의 넓이가 전체에서 차지하는 몫입니다.

점들이 변을 늘인 곳에 있어도 식은 그대로 맞습니다. 다만 그때는 세 직선이 한 점에서 만나는 대신 평행해질 수도 있습니다. 만나는 점이 끝없이 멀어진 경우라고 생각하면 됩니다. 비를 쓰지 않고 $xyz = (1 - x)(1 - y)(1 - z)$로 쓰면, 점이 꼭짓점과 겹쳐 분모가 $0$이 되는 경우까지 한 식으로 말할 수 있습니다.

메넬라오스 정리와 견주어 보면 식이 부호 하나만 다릅니다. 세 점이 한 직선 위에 있으면 비의 곱이 $-1$이고, 꼭짓점과 잇는 세 직선이 한 점에서 만나면 $1$입니다.

## 증명

:::idea
세 직선은 무게중심좌표 $(p, q, r)$의 일차식 셋이다. 세 식을 함께 만족하고 모두 $0$은 아닌 세 수가 있는지를 묻는다. 있으면, 합이 $0$이 아닐 때는 점을 주고 합이 $0$일 때는 방향을 준다.
:::

:::hint[(2)의 한 방향]
세 식을 모두 곱해 보라. $pqr \ne 0$이면 무엇이 남는가? $p$, $q$, $r$ 가운데 $0$이 있으면 따로 본다.
:::

:::hint[(2)의 다른 방향]
앞의 두 식 $xq = (1 - x)r$, $yr = (1 - y)p$를 만족하는 세 수를 $x$, $y$로 적어 보라. 분수를 없애면 $xy$, $(1 - x)(1 - y)$, $x(1 - y)$가 나온다.
:::

:::hint[(6)]
$K$의 좌표가 $(p, q, r)$이면 $K = pA + (1 - p)A'$이다. 왼쪽의 비를 $p$로, 오른쪽의 두 비를 $p$, $q$, $r$로 적어 보라.
:::

:::proof
아래에서 "좌표 (6)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], "직선 (4)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 번호이다.

**1의 증명.** $x$와 $1 - x$가 함께 $0$일 수는 없으므로 $xq - (1 - x)r = 0$의 세 계수 $0$, $x$, $-(1 - x)$는 모두 같지는 않다(모두 같으면 셋 다 $0$이다). 좌표 (6)의 (i)에 의해 이 식을 만족하는 점 전체는 직선이다. $A$의 좌표 $(1, 0, 0)$과 $A'$의 좌표 $(0, 1 - x, x)$는 이 식을 만족하고 $A \ne A'$이므로 이 직선은 $AA'$이다. $B$의 좌표 $(0, 1, 0)$과 $B'$의 좌표 $(y, 0, 1 - y)$는 둘째 식을, $C$의 좌표 $(0, 0, 1)$과 $C'$의 좌표 $(1 - z, z, 0)$은 셋째 식을 만족하므로 나머지 둘도 같은 방법으로 얻는다.

**세 식의 공통해.** 모두 $0$은 아닌 실수 $p$, $q$, $r$이 (1)의 세 식을 모두 만족할 때 $(p, q, r)$을 *공통해*라 하자. 이 말은 이 증명에서만 쓴다. 다음 두 가지를 먼저 본다.

*(가) 합이 $0$이 아닌 공통해가 있는 것은 정확히 세 직선이 한 점을 함께 지날 때이고, 합이 $0$인 공통해가 있는 것은 정확히 세 직선이 서로 평행할 때이다.* $(p, q, r)$이 공통해이고 $\sigma_0 = p + q + r \ne 0$이면, 세 수를 $\sigma_0$으로 나눈 것도 세 식을 만족하고 합이 $1$이다. (1)에 의해 이것을 좌표로 갖는 점은 세 직선에 모두 속한다. 거꾸로 세 직선이 함께 지나는 점의 좌표는 합이 $1$인 공통해이다. $(p, q, r)$이 공통해이고 합이 $0$이면, 좌표 (6)의 (ii)에 의해 $d = pA + qB + rC$는 $0$이 아니고 세 직선 모두의 방향이다. 거꾸로 $0$이 아닌 복소수 $d$가 세 직선 모두의 방향이라 하자. 점 $d$와 점 $0$의 무게중심좌표의 차를 $(p, q, r)$이라 하면 $p + q + r = 0$이고 $d = pA + qB + rC$이다. $d \ne 0$이므로 세 수가 모두 $0$은 아니고, 좌표 (6)의 (ii)에 의해 $(p, q, r)$은 세 식을 만족한다.

*(나) 공통해가 있는 것은 정확히 $xyz = (1 - x)(1 - y)(1 - z)$일 때이다.* $(p, q, r)$이 공통해라 하자. 세 식을 변끼리 곱하면
$$
\begin{aligned}
&xyz \cdot pqr \\
&\quad = (1 - x)(1 - y)(1 - z) \cdot pqr
\end{aligned}
$$
이다. $pqr \ne 0$이면 $pqr$로 나누면 된다. $p = 0$이라 하자. 세 식은 $xq = (1 - x)r$, $yr = 0$, $(1 - z)q = 0$이 된다.

- $q \ne 0$이고 $r \ne 0$이면 $y = 0$이고 $z = 1$이므로 증명할 식의 양변이 모두 $0$이다.
- $q \ne 0$이고 $r = 0$이면 $z = 1$이고 $x = 0$이므로 양변이 모두 $0$이다.
- $q = 0$이고 $r \ne 0$이면 $y = 0$이고 $x = 1$이므로 양변이 모두 $0$이다.

$q = 0$이거나 $r = 0$일 때는 글자를 차례로 돌려 읽으면 된다. 곧 $A$, $B$, $C$와 $x$, $y$, $z$와 $p$, $q$, $r$을 저마다 한 칸씩 돌리면 세 식은 서로 바뀔 뿐이고 증명할 식은 그대로이다.

거꾸로 $xyz = (1 - x)(1 - y)(1 - z)$라 하자. 세 수
$$
\begin{gathered}
p_0 = xy, \\
q_0 = (1 - x)(1 - y), \\
r_0 = x(1 - y)
\end{gathered}
$$
는 $xq_0 = (1 - x)r_0$과 $yr_0 = (1 - y)p_0$을 만족하고, $zp_0 = xyz$이고 $(1 - z)q_0 = (1 - x)(1 - y)(1 - z)$이므로 셋째 식도 만족한다. 세 수가 모두 $0$이면 $xy = 0$이고 $x(1 - y) = 0$이므로 둘을 더해 $x = 0$이고, $q_0 = 1 - y = 0$에서 $y = 1$이다. 따라서 $(x, y) \ne (0, 1)$이면 $(p_0, q_0, r_0)$이 공통해이다. $(x, y) = (0, 1)$이면 앞의 두 식은 $r = 0$이라는 말이 되므로 $C'$의 좌표 $(1 - z, z, 0)$이 공통해이다.

**2의 증명.** 앞부분은 (가)와 (나)를 합친 것이다. 세 직선이 서로 다른 두 점을 함께 지나거나, 한 점을 함께 지나면서 서로 평행하면 세 직선은 모두 같은 직선이다(직선 (1)의 (i)과 (iii)). 그 직선은 $A$, $B$, $C$를 모두 지나게 되어 $ABC$가 삼각형이라는 것에 어긋난다. 따라서 두 경우는 함께 일어나지 않고, 함께 지나는 점은 많아야 하나이다.

**3의 증명.** $p_0 + q_0 + r_0 = xy + (1 - y)(1 - x + x) = \sigma$이다. $(x, y) \ne (0, 1)$이면 (나)에서 보인 대로 $(p_0, q_0, r_0)$은 공통해이다. $\sigma \ne 0$이면 (가)에 의해 세 직선은 진술의 점을 함께 지난다. $\sigma = 0$이면 (가)에 의해 세 직선은 서로 평행하고, (2)에 의해 함께 지나는 점은 없다. $(x, y) = (0, 1)$이면 $A' = B$, $B' = A$이고, $C'$은 직선 $AB$와 직선 $CC'$ 위에 있으므로 세 직선이 함께 지난다. (2)에 의해 그런 점은 하나뿐이다.

**4의 증명.** $p_0$, $q_0$, $r_0$이 모두 양수이므로 $\sigma > 0$이다. 따라서 (i)이면 (3)에 의해 (ii)이고, (ii)이면 (2)에 의해 (i)이다. $0 < x < 1$이므로
$$
\begin{gathered}
|A' - B| = x|C - B|, \\
|C - A'| = (1 - x)|C - B|
\end{gathered}
$$
이고 다른 두 변에서도 같다. (iii)의 양변을 세 변의 길이의 곱으로 나누면 (i)이다. 함께 지나는 점은 무게중심좌표 $p_0/\sigma$, $q_0/\sigma$, $r_0/\sigma$가 모두 양수이므로 안쪽에 있다. [[line-meets-triangle|직선과 삼각형]]의 (2)에 의해 이 점과 $A$를 지나는 직선은 직선 $BC$와 한 점에서만 만나고 그 점은 $A'$이며, 안쪽의 점은 $A$와 $A'$ 사이에 있다. $B$와 $C$에서도 같다.

**5의 증명.** [[menelaus-theorem|메넬라오스 정리]]의 (3)에 의해 세 몫은 $0$이 아닌 실수 $x/(1 - x)$, $y/(1 - y)$, $z/(1 - z)$이다. $(1 - x)(1 - y)(1 - z) \ne 0$이므로 (2)의 식의 양변을 이 수로 나누면 된다.

**6의 증명.** $K$의 무게중심좌표를 $(p, q, r)$이라 하자. $K$는 직선 $AA'$ 위에 있으므로 $K = (1 - t)A + tA'$인 실수 $t$가 있고, $A'$의 첫째 좌표는 $0$이므로 $p = 1 - t$이다(좌표 (1)의 (ii)). 곧 $K = pA + (1 - p)A'$이고
$$
\begin{aligned}
K - A &= (1 - p)(A' - A), \\
A' - K &= p(A' - A)
\end{aligned}
$$
이다. $K \ne A'$이므로 $p \ne 0$이고, 왼쪽의 몫은 $(1 - p)/p = q/p + r/p$이다.

$zp = (1 - z)q$에서 $z = 1$이면 $p = 0$이 되므로 $z \ne 1$, 곧 $C' \ne B$이고 $q/p = z/(1 - z)$이다. $C' - A = z(B - A)$이고 $B - C' = (1 - z)(B - A)$이므로 이것은 $(C' - A)/(B - C')$이다. $yr = (1 - y)p$에서 $y = 0$이면 $p = 0$이 되므로 $y \ne 0$, 곧 $B' \ne C$이고 $r/p = (1 - y)/y$이다. $B' - A = (1 - y)(C - A)$이고 $C - B' = y(C - A)$이므로 이것은 $(B' - A)/(C - B')$이다.
:::

## 예시와 반례

:::example[세 중선]
$x = y = z = \tfrac{1}{2}$이면 $A'$, $B'$, $C'$은 세 변의 중점이고 (2)의 식은 $\tfrac{1}{8} = \tfrac{1}{8}$입니다. $\sigma = \tfrac{3}{4}$이고 만나는 점은 $\tfrac{1}{3}(A + B + C)$입니다. $A = 0$, $B = 14$, $C = 5 + 12i$이면 $\tfrac{19}{3} + 4i$입니다. (6)의 오른쪽은 $1 + 1 = 2$이므로 이 점은 꼭짓점에서 맞은편 변의 중점까지 가는 길의 $\tfrac{2}{3}$ 되는 곳에 있습니다. 실제로 $A' = \tfrac{19}{2} + 6i$이고 그 $\tfrac{2}{3}$가 $\tfrac{19}{3} + 4i$입니다.
:::

:::example[셋째 점 찾기]
같은 삼각형에서 $x = \tfrac{1}{3}$, $y = \tfrac{1}{2}$이면 $A' = 11 + 4i$, $B' = \tfrac{5}{2} + 6i$입니다. 두 비가 $\tfrac{1}{2}$와 $1$이므로 세 직선이 한 점에서 만나려면 셋째 비가 $2$, 곧 $z = \tfrac{2}{3}$여야 하고 $C' = \tfrac{28}{3}$입니다. $xy$, $(1 - x)(1 - y)$, $x(1 - y)$는 $\tfrac{1}{6}$, $\tfrac{1}{3}$, $\tfrac{1}{6}$이고 $\sigma = \tfrac{2}{3}$이므로 만나는 점은
$$
\tfrac{1}{4}(A + 2B + C) = \tfrac{33}{4} + 3i
$$
입니다. 이 점은 $C + \tfrac{3}{4}(C' - C)$이므로 직선 $CC'$ 위에도 있습니다.
:::

:::example[세 직선이 평행한 경우]
같은 삼각형에서 $x = 2$, $y = -1$, $z = \tfrac{1}{2}$이라 합시다. (2)의 식의 왼쪽은 $-1$이고 오른쪽은 $(-1) \cdot 2 \cdot \tfrac{1}{2} = -1$입니다. $\sigma = -2 + 1 + 1 = 0$이므로 세 직선은 한 점에서 만나지 않고 서로 평행합니다. 직접 구하면 $A' = -4 + 24i$, $B' = 10 + 24i$, $C' = 7$이고
$$
\begin{aligned}
A' - A &= -4 + 24i, \\
B' - B &= -4 + 24i, \\
C' - C &= 2 - 12i
\end{aligned}
$$
로 모두 $1 - 6i$의 실수배입니다.
:::

:::counterexample[비가 맞지 않는 세 직선]
$x = y = z = \tfrac{1}{3}$이면 $xyz = \tfrac{1}{27}$이고 $(1 - x)(1 - y)(1 - z) = \tfrac{8}{27}$이므로 세 직선 $AA'$, $BB'$, $CC'$은 한 점을 함께 지나지 않습니다. 세 변을 같은 비로 나누었다고 해서 세 직선이 한 점에서 만나는 것은 아닙니다. 도는 차례를 따라 잰 비 셋이 모두 $\tfrac{1}{2}$이어서 곱이 $\tfrac{1}{8}$입니다.
:::

:::counterexample[거리만 볼 때]
(4)의 (iii)이 세 직선이 만난다는 말과 같은 것은 세 점이 모두 두 꼭짓점 사이에 있을 때입니다. $x = \tfrac{1}{3}$, $y = \tfrac{1}{2}$, $z = 2$이면 거리의 비는 $\tfrac{1}{2}$, $1$, $2$이므로 (iii)의 식은 성립하지만, $xyz = \tfrac{1}{3}$이고 $(1 - x)(1 - y)(1 - z) = -\tfrac{1}{3}$이므로 세 직선은 한 점을 함께 지나지도 않고 서로 평행하지도 않습니다. 이때는 오히려 세 점 $A'$, $B'$, $C'$이 한 직선 위에 있습니다([[menelaus-theorem|메넬라오스 정리]]).
:::

## 확인 질문

:::check[세 직선 $AA'$, $BB'$, $CC'$이 삼각형의 안쪽이 아닌 점에서 만날 수 있는가?]
있습니다. $x = \tfrac{1}{2}$, $y = 3$, $z = -2$이면 $xyz = -3$이고 $(1 - x)(1 - y)(1 - z) = \tfrac{1}{2} \cdot (-2) \cdot 3 = -3$입니다. $\sigma = \tfrac{3}{2} + 1 - 3 = -\tfrac{1}{2}$이므로 세 직선은 한 점에서 만나고, 그 점의 무게중심좌표는 $(-3, 2, 2)$입니다. 첫째 좌표가 음수이므로 안쪽의 점이 아닙니다.
:::

:::check[$A'$, $B'$, $C'$이 한 직선 위에 있으면서 $AA'$, $BB'$, $CC'$이 한 점을 함께 지날 수 있는가?]
세 점이 모두 꼭짓점이 아니면 그럴 수 없습니다. 비의 곱이 $-1$이면서 $1$이어야 하기 때문입니다. 꼭짓점을 허락하면 있을 수 있습니다. $A' = B$, $B' = A$이면 $C'$이 직선 $AB$의 어느 점이든 세 점은 직선 $AB$ 위에 있고, 세 직선은 $C'$을 함께 지납니다.
:::
