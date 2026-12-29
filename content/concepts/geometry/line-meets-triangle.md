---
title: 직선과 삼각형
title_en: A Line and a Triangle
aliases: [파슈의 정리, 삼각형과 만나는 직선, 꼭짓점에서 변으로 그은 두 선분의 교점, Pasch's theorem, line meeting the sides of a triangle, crossbar]
kind: theorem
field: geometry
msc: ["51M04", "51G05"]
level: undergrad
summary: "삼각형의 꼭짓점을 지나지 않는 직선은 세 변 가운데 어느 것과도 만나지 않거나 정확히 둘과 만난다. 꼭짓점과 안쪽의 점을 지나는 직선은 맞은편 변과 그 사이에서 만나고, 안쪽의 점을 지나는 직선은 변의 합집합과 정확히 두 점에서 만난다. 두 꼭짓점에서 맞은편 변의 사이에 있는 점으로 그은 두 선분은 안쪽의 한 점에서 만난다."
requires: [real-number-arithmetic, order-properties-of-reals, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "3 Half-planes, D Half-planes, 3.13 Pasch's theorem, p.27–28, 3.15 Exercise, p.28(힌트 p.180)"
    checked: original
    note: "3.13 은 꼭짓점을 지나지 않는 직선이 'either two or zero sides of the triangle' 과 만난다는 정리이고 (1)의 앞부분이다. 증명은 꼭짓점들이 직선의 어느 쪽에 있는지를 나누는 것으로 이 항목과 같다. 3.15 는 A′ ∈ [BC], B′ ∈ [AC] 일 때 두 선분 [AA′], [BB′]가 만난다는 것을 보이라는 연습문제이고, 힌트는 파슈의 정리를 두 번 쓴다. (3)은 두 점이 끝점이 아닐 때 만나는 점이 하나이고 안쪽에 있다는 것까지 진술하고, 끝점인 경우를 따로 적는다."
  - ref: planetmath-geometry
    loc: "Pasch's theorem, 51G05-PaschsTheorem.tex:37–50"
    checked: original
    note: "순서 기하에서, 한 변의 두 끝점 사이에 있는 점을 지나는 직선은 나머지 두 변과 맞은편 꼭짓점 가운데 정확히 하나와 만난다고 진술한다. 꼭짓점을 지나지 않는 경우가 (1)이다. 이어지는 'companion property' 는 한 꼭짓점과 삼각형의 다른 점을 지나는 직선에 관한 말로 (2)와 견줄 수 있다."
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, B The transversal property, 7.11 Exercise, p.53(힌트 p.182)"
    checked: original
    note: "변 AB 의 안쪽 점을 지나고 AC 에 평행한 직선이 변 BC 와 만난다는 것을 보이라는 연습문제이고, 힌트는 파슈의 정리를 쓴다. 예시 '가로 직선과 삼각형 0, 14, 5 + 12i'도 한 변에 평행한 직선이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
삼각형 $ABC$와 그 꼭짓점, 변, 안쪽, 무게중심좌표는 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 선분과 "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 직선의 같은 쪽과 다른 쪽은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 것이다. 변은 두 끝점까지 넣은 선분이다.

$ABC$가 삼각형이고 $\ell$이 직선이라 하자. 다음이 성립한다.

1. (**파슈의 정리**) $\ell$이 $A$, $B$, $C$ 가운데 어느 점도 지나지 않는다고 하자.
   - (i) $A$, $B$, $C$가 모두 $\ell$의 같은 쪽에 있으면 $\ell$은 어느 변과도 만나지 않는다.
   - (ii) 그렇지 않으면 한 꼭짓점이 나머지 두 꼭짓점과 다른 쪽에 있고, 그 꼭짓점을 끝점으로 갖는 두 변은 저마다 $\ell$과 정확히 한 점에서 만나며, 나머지 한 변은 $\ell$과 만나지 않는다. 만나는 두 점은 서로 다르다.

   따라서 $\ell$과 만나는 변의 개수는 $0$이거나 $2$이다.
2. (꼭짓점에서 안쪽의 점으로) $P$가 안쪽의 점이고 무게중심좌표가 $(x, y, z)$이면, $P \ne A$이고 직선 $AP$는 직선 $BC$와 정확히 한 점
   $$
   A' = \frac{yB + zC}{y + z}
   $$
   에서 만난다. $A'$은 $B$와 $C$ 사이에 있고, $P$는 $A$와 $A'$ 사이에 있다. $B$와 $C$에서도 같은 꼴로 성립한다.
3. (두 꼭짓점에서 그은 선분) $A'$이 $B$와 $C$ 사이에 있고 $B'$이 $C$와 $A$ 사이에 있으면, 선분 $AA'$과 $BB'$은 정확히 한 점에서 만나고 그 점은 안쪽에 있다. $A' = B + s(C - B)$, $B' = C + t(A - C)$이고 $0 < s < 1$, $0 < t < 1$일 때, $u = st$, $v = (1 - s)(1 - t)$, $w = s(1 - t)$로 두면 만나는 점은
   $$
   \frac{uA + vB + wC}{u + v + w}
   $$
   이다. $A'$이 변 $BC$의 점이고 $B'$이 변 $CA$의 점이기만 하면(끝점이어도 된다) 선분 $AA'$과 $BB'$은 적어도 한 점에서 만난다.
4. (**안쪽의 점을 지나는 직선**) $\ell$이 안쪽의 점 $P$를 지나면, $\ell$은 세 변의 합집합과 정확히 두 점에서 만나고 $P$는 그 두 점 사이에 있다.
:::

:::english
The triangle $ABC$ and its vertices, sides, interior and barycentric coordinates are as in "Barycentric Coordinates with Respect to a Triangle", segments and "between" as in "Segments and Rays in the Plane", and the same side and different sides of a line as in "Signed Area and the Two Sides of a Line". A side is a segment including both endpoints.

Let $ABC$ be a triangle and $\ell$ a line. The following hold.

1. (**Pasch's theorem**) Suppose $\ell$ passes through none of $A$, $B$, $C$.
   - (i) If $A$, $B$, $C$ are all on the same side of $\ell$, then $\ell$ meets no side.
   - (ii) Otherwise one vertex is on the side of $\ell$ different from that of the other two, each of the two sides having this vertex as an endpoint meets $\ell$ in exactly one point, and the remaining side does not meet $\ell$. The two meeting points are different.

   Hence the number of sides met by $\ell$ is $0$ or $2$.
2. (From a vertex to a point of the interior) If $P$ is a point of the interior with barycentric coordinates $(x, y, z)$, then $P \ne A$ and the line $AP$ meets the line $BC$ in exactly one point
   $$
   A' = \frac{yB + zC}{y + z}.
   $$
   The point $A'$ is between $B$ and $C$, and $P$ is between $A$ and $A'$. The same holds in the same form for $B$ and $C$.
3. (Segments drawn from two vertices) If $A'$ is between $B$ and $C$, and $B'$ is between $C$ and $A$, then the segments $AA'$ and $BB'$ meet in exactly one point, and this point is in the interior. If $A' = B + s(C - B)$ and $B' = C + t(A - C)$ with $0 < s < 1$ and $0 < t < 1$, put $u = st$, $v = (1 - s)(1 - t)$ and $w = s(1 - t)$; the meeting point is
   $$
   \frac{uA + vB + wC}{u + v + w}.
   $$
   If $A'$ is merely a point of the side $BC$ and $B'$ a point of the side $CA$ (endpoints allowed), the segments $AA'$ and $BB'$ meet in at least one point.
4. (**Lines through a point of the interior**) If $\ell$ passes through a point $P$ of the interior, then $\ell$ meets the union of the three sides in exactly two points, and $P$ is between these two points.
:::

## 직관

삼각형 모양의 울타리를 두른 밭을 곧은 길이 지난다고 합시다. 길이 모퉁이를 지나지 않는다면 울타리를 아예 건너지 않거나, 한 번 들어가고 한 번 나옵니다. 한 번만 건너거나 세 번 건너는 일은 없습니다. (1)이 이 말입니다. 까닭은 단순합니다. 직선은 평면을 두 쪽으로 나누고 꼭짓점은 셋이므로, 세 꼭짓점이 모두 한쪽에 있거나 하나와 둘로 갈립니다. 변은 두 끝점이 다른 쪽에 있을 때만 직선과 만납니다.

(2)–(4)는 삼각형에 관한 증명에서 자주 당연하게 여기는 말입니다. "꼭짓점에서 안쪽의 점을 지나 그은 직선은 맞은편 변과 만난다"거나 "두 꼭짓점에서 맞은편 변으로 그은 두 선분은 안에서 만난다"는 말을 그림으로 확인하는 대신, 무게중심좌표가 양수인지를 보고 증명합니다. 한 번 증명해 두면 뒤에서는 마음 놓고 쓸 수 있습니다.

## 증명

:::idea
(1)은 세 꼭짓점이 직선의 어느 쪽에 있는지를 세는 일이다. (2)와 (3)은 만나는 점을 무게중심좌표로 적고 부호를 본다. (4)는 직선이 꼭짓점을 지나면 (2)로, 지나지 않으면 (1)로 돌린다.
:::

:::hint[(3)]
직선 $AA'$ 위에서는 $y : z$가, 직선 $BB'$ 위에서는 $z : x$가 일정하다. 두 비를 함께 만족하는 세 양수를 찾아 보라.
:::

:::hint[(4)]
$\ell$이 꼭짓점을 지나지 않으면서 안쪽의 점을 지날 때, 세 꼭짓점이 모두 $\ell$의 같은 쪽에 있을 수 있는가?
:::

:::proof
아래에서 "쪽 (6)" 등은 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], "좌표 (6)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 번호이다.

**1의 증명.** 세 꼭짓점은 저마다 $\ell$의 두 쪽 가운데 하나에 속한다. 모두 같은 쪽이면 쪽 (6)에 의해 어느 변도 $\ell$과 만나지 않는다. 그렇지 않으면 한 쪽에 하나, 다른 쪽에 둘이 있다. 쪽 (6)에 의해, 혼자 있는 꼭짓점을 끝점으로 갖는 두 변은 저마다 $\ell$과 정확히 한 점에서 만나고, 나머지 변은 만나지 않는다. 두 변에 함께 속하는 점은 그 꼭짓점뿐이다(좌표 (4)에 의해 이를테면 변 $AB$와 $CA$에 함께 속하는 점은 $z = 0$이고 $y = 0$인 점, 곧 $A$이다). $\ell$은 꼭짓점을 지나지 않으므로 만나는 두 점은 서로 다르다.

**2의 증명.** 좌표 (7)을 $u = x$, $v = y$, $w = z$에 쓴다. $K = P$이고, $y > 0$이므로 $P \ne A$이다. $y + z > 0$이므로 직선 $AP$는 직선 $BC$와 $A'$에서만 만난다. $A'$의 무게중심좌표 $\bigl(0, \tfrac{y}{y + z}, \tfrac{z}{y + z}\bigr)$에서 뒤의 두 수는 양수이므로 좌표 (4)에 의해 $A'$은 변 $BC$의 점이고 $B$도 $C$도 아니다. 또 $x + y + z = 1$이므로
$$
\begin{aligned}
P &= xA + (y + z)A' \\
&= A + (1 - x)(A' - A)
\end{aligned}
$$
이고, $y + z > 0$이고 $x > 0$이므로 $0 < 1 - x < 1$이다. $A' \ne A$이므로 $P$는 $A$와 $A'$ 사이에 있다.

**3의 증명.** $0 < s < 1$, $0 < t < 1$이라 하자. $u = st$, $v = (1 - s)(1 - t)$, $w = s(1 - t)$는 모두 양수이다. 이 세 수가 좌표 (7)에서 정하는 점을 $K$라 하면 $K$는 안쪽의 점이다. (2)에 의해 직선 $AK$는 직선 $BC$와
$$
\begin{aligned}
&\frac{vB + wC}{v + w} \\
&\quad = \frac{(1 - t)\bigl((1 - s)B + sC\bigr)}{1 - t} \\
&\quad = A'
\end{aligned}
$$
에서 만나고 $K$는 $A$와 $A'$ 사이에 있다. 또 직선 $BK$는 직선 $CA$와
$$
\begin{aligned}
\frac{wC + uA}{w + u} &= \frac{s\bigl((1 - t)C + tA\bigr)}{s} \\
&= B'
\end{aligned}
$$
에서 만나고 $K$는 $B$와 $B'$ 사이에 있다. 따라서 $K$는 두 선분에 함께 속한다. 두 선분이 놓인 직선 $AK$와 $BK$는 $K$에서만 만나므로(좌표 (7)의 (ii)) 두 선분이 만나는 점은 $K$ 하나이다.

끝점이 되는 경우를 보자. $A' = B$이면 $B$가 두 선분에 함께 속한다. $B' = A$이면 $A$가 두 선분에 함께 속한다. $A' = C$이면 선분 $AA'$은 변 $CA$이고 $B'$을 원소로 갖는다. $B' = C$이면 선분 $BB'$은 변 $BC$이고 $A'$을 원소로 갖는다.

**4의 증명.** *$\ell$이 꼭짓점을 지날 때.* 글자를 바꾸어 $A$를 지난다고 하자(좌표 (8)의 (i)). $P \ne A$이므로 $\ell$은 직선 $AP$이다. (2)에 의해 $\ell$이 변 $BC$와 만나는 점은 $A'$뿐이다. $P$는 직선 $AB$ 위에 있지 않으므로 $\ell$은 직선 $AB$와 다르고, 서로 다른 두 직선은 많아야 한 점에서 만나므로([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (4)) $\ell$이 변 $AB$와 만나는 점은 $A$뿐이다. 변 $CA$에서도 같다. 따라서 $\ell$은 세 변의 합집합과 정확히 두 점 $A$, $A'$에서 만나고, (2)에 의해 $P$는 둘 사이에 있다.

*$\ell$이 꼭짓점을 지나지 않을 때.* 좌표 (6)의 (i)에 의해 $\ell$은 $px + qy + rz = 0$인 점 전체이고, $A$, $B$, $C$가 $\ell$ 위에 있지 않으므로 $p$, $q$, $r$은 모두 $0$이 아니다. $P$의 좌표 $x$, $y$, $z$는 모두 양수이고 $px + qy + rz = 0$이므로, $p$, $q$, $r$이 모두 양수이거나 모두 음수일 수는 없다. 이를테면 $p$와 $q$의 부호가 다르다고 하자. 변 $AB$의 점 $(1 - t)A + tB$, $0 \le t \le 1$에서 $px + qy + rz$의 값은 $(1 - t)p + tq$이고, $t = p/(p - q)$일 때 $0$이다. $p$와 $q$의 부호가 다르므로 $0 < p/(p - q) < 1$이다. 곧 $\ell$은 변 $AB$와 만난다. 다른 두 글자의 부호가 다를 때도 같은 계산으로 한 변과 만난다. 따라서 (1)의 (i)은 일어나지 않고, (1)의 (ii)에 의해 $\ell$은 정확히 두 변과 저마다 한 점에서 만나며 그 두 점 $X$, $Y$는 서로 다르다.

이제 $P$가 $X$와 $Y$ 사이에 있음을 보인다. 안쪽의 점은 변에 속하지 않으므로 $P$, $X$, $Y$는 $\ell$ 위의 서로 다른 세 점이고, [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (5)에 의해 정확히 하나가 다른 두 점 사이에 있다. $X$가 $P$와 $Y$ 사이에 있으면 좌표 (8)의 (ii)에 의해 $X$는 안쪽에 있게 되어 변에 속한다는 것에 어긋난다. $Y$가 $P$와 $X$ 사이에 있을 수도 없다. 그러므로 $P$가 $X$와 $Y$ 사이에 있다.
:::

## 예시와 반례

:::example[가로 직선과 삼각형 0, 14, 5 + 12i]
$A = 0$, $B = 14$, $C = 5 + 12i$이고 $\ell$이 허수부가 $6$인 점 전체라 합시다. $A$와 $B$의 허수부는 $6$보다 작고 $C$의 허수부는 크므로 $C$만 다른 쪽에 있습니다. (1)에 의해 $\ell$은 $C$를 끝점으로 갖는 두 변 $CA$, $BC$와 만나고 변 $AB$와는 만나지 않습니다. 만나는 점은 두 변의 중점 $\tfrac{5}{2} + 6i$와 $\tfrac{19}{2} + 6i$입니다. 허수부가 $13$인 점 전체로 바꾸면 세 꼭짓점이 모두 같은 쪽에 있어 어느 변과도 만나지 않습니다.
:::

:::example[두 선분이 만나는 점]
같은 삼각형에서 $A' = B + \tfrac{1}{3}(C - B) = 11 + 4i$, $B' = C + \tfrac{1}{2}(A - C) = \tfrac{5}{2} + 6i$라 합시다. $s = \tfrac{1}{3}$, $t = \tfrac{1}{2}$이므로 (3)의 $u$, $v$, $w$는 $\tfrac{1}{6}$, $\tfrac{1}{3}$, $\tfrac{1}{6}$이고 만나는 점은
$$
\frac{A + 2B + C}{4} = \frac{33 + 12i}{4} = \tfrac{33}{4} + 3i
$$
입니다. 이 점은 $\tfrac{3}{4}A'$이므로 선분 $AA'$ 위에 있고, $B$와 $B'$의 중점이기도 합니다.
:::

:::counterexample[꼭짓점을 지나는 직선]
(1)에서 꼭짓점을 지나지 않는다는 가정을 빼면 개수가 달라집니다. 위의 삼각형에서 허수부가 $12$인 점 전체는 $C$만 지나는데, $C$는 두 변 $BC$, $CA$에 함께 속하므로 두 변과 만나지만 만나는 점은 하나입니다. $A$와 $11 + 4i$를 지나는 직선은 세 변 모두와 만납니다. 두 점에서 만나지만 그 가운데 $A$가 두 변에 속하기 때문입니다.
:::

:::counterexample[안쪽이 아닌 점을 지나는 직선]
(4)의 점 $P$가 변 위의 점이면 결론이 달라질 수 있습니다. 변 $AB$의 점 $7$을 지나는 가로축은 변 $AB$ 전체를 품으므로 세 변의 합집합과 무한히 많은 점에서 만납니다.
:::

## 확인 질문

:::check[직선이 삼각형의 세 변 모두와 만나고 꼭짓점은 하나도 지나지 않을 수 있는가?]
없습니다. (1)에 의해 만나는 변의 개수는 $0$이거나 $2$입니다. 세 변을 늘인 세 직선과는 모두 만날 수 있습니다. 이때 적어도 한 직선과는 변의 바깥에서 만납니다.
:::

:::check[$P$가 안쪽의 점일 때 반직선 $AP$는 변 $BC$와 만나는가? 그 맞은편 반직선은 어떤가?]
반직선 $AP$는 만납니다. (2)에 의해 $P$가 $A$와 $A'$ 사이에 있으므로 $A'$은 반직선 $AP$ 위에 있습니다. 직선 $AP$는 직선 $BC$와 $A'$에서만 만나고 $A' \ne A$이므로 맞은편 반직선은 변 $BC$와 만나지 않습니다.
:::
