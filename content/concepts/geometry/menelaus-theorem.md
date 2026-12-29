---
title: 메넬라오스 정리
title_en: Menelaus's Theorem
aliases: [메넬라우스 정리, 세 변의 직선과 만나는 직선, Menelaus theorem, Menelaus' theorem, transversal of a triangle]
kind: theorem
field: geometry
msc: ["51M04", "51N10"]
level: undergrad
summary: "삼각형 ABC 의 세 변을 늘인 직선 위에 A′ = (1 − x)B + xC, B′ = (1 − y)C + yA, C′ = (1 − z)A + zB 를 잡으면 삼각형 A′B′C′ 의 부호 있는 넓이는 ABC 의 것의 xyz + (1 − x)(1 − y)(1 − z)배이다. 따라서 세 점이 한 직선 위에 있는 것은 이 수가 0 일 때이고, 꼭짓점이 아닌 점에서는 부호 있는 세 비의 곱이 −1 일 때이다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, complex-field, modulus-of-complex-number, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, line-meets-triangle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "14 Affine geometry, E Three theorems, 14.19 Menelaus's theorem, p.119–120"
    checked: original
    note: "출처는 직선 ℓ 이 세 직선 (BC), (CA), (AB)와 서로 다른 세 점 A′, B′, C′ 에서 만나면 거리의 비 AC′/BC′, BA′/CA′, CB′/AB′ 의 곱이 1 이라고 진술하고, 세 꼭짓점에서 ℓ 에 내린 수선과 닮은 삼각형으로 증명한다. p.120 의 'Signed versions' 에서 비에 부호를 붙이면 곱이 1 이고 그 역도 성립한다고 적는다. 출처의 부호 있는 비 AX/BX 는 X 가 A 와 B 사이에 있을 때 음수이고, 이 항목의 비 (C′ − A)/(B − C′)은 그때 양수이다. 그래서 곱이 출처에서는 1, 여기서는 −1 이다. 이 항목은 무게중심좌표로 부호 있는 넓이를 계산해 증명한다."
  - ref: planetmath-geometry
    loc: "Menelaus' theorem, 51A05-MenelausTheorem.tex:38–40; proof of Menelaus' theorem, 51A05-ProofOfMenelausTheorem.tex:40–63"
    checked: original
    note: "꼭짓점이 아닌 세 점이 한 직선 위에 있으면 방향 있는 선분의 비의 곱이 −1 이고 역도 성립한다고 진술한다. (3)과 부호까지 같은 꼴이다. 증명은 세 꼭짓점에서 직선까지의 수선의 길이를 견준다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 직선 $AB$, "한 직선 위에 있다", "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 부호 있는 넓이 $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 것이다.

$ABC$가 삼각형이라 하자. 세 직선 $BC$, $CA$, $AB$ 위에 점을 하나씩 잡아
$$
\begin{aligned}
A' &= (1 - x)B + xC, \\
B' &= (1 - y)C + yA, \\
C' &= (1 - z)A + zB
\end{aligned}
$$
라 하자. $x$, $y$, $z$는 아무 실수이고, 직선 위의 점마다 이런 실수는 하나뿐이다. 다음이 성립한다.

1. (**세 점의 부호 있는 넓이**)
   $$
   \begin{aligned}
   &\operatorname{sa}(A', B', C') \\
   &\quad = \bigl(xyz \\
   &\qquad\quad + (1 - x)(1 - y)(1 - z)\bigr) \\
   &\qquad \cdot \operatorname{sa}(A, B, C)
   \end{aligned}
   $$
   이다.
2. (**메넬라오스 정리**) $A'$, $B'$, $C'$이 한 직선 위에 있는 것은 정확히
   $$
   xyz = -(1 - x)(1 - y)(1 - z)
   $$
   일 때이다. $A'$, $B'$, $C'$ 가운데 꼭짓점이 있거나 같은 점이 있어도 된다.
3. (**비로 쓴 꼴**) $A'$이 $B$도 $C$도 아니고, $B'$이 $C$도 $A$도 아니고, $C'$이 $A$도 $B$도 아니라고 하자. 이때 세 복소수
   $$
   \begin{gathered}
   \frac{A' - B}{C - A'} = \frac{x}{1 - x}, \\
   \frac{B' - C}{A - B'} = \frac{y}{1 - y}, \\
   \frac{C' - A}{B - C'} = \frac{z}{1 - z}
   \end{gathered}
   $$
   는 $0$이 아닌 실수이다. 첫째 수가 양수인 것은 정확히 $A'$이 $B$와 $C$ 사이에 있을 때이고, 둘째와 셋째도 저마다 $C$와 $A$, $A$와 $B$에 대하여 그렇다. $A'$, $B'$, $C'$이 한 직선 위에 있는 것은 정확히 세 수의 곱이 $-1$일 때, 곧
   $$
   \begin{aligned}
   &\frac{A' - B}{C - A'} \cdot \frac{B' - C}{A - B'} \\
   &\quad \cdot \frac{C' - A}{B - C'} = -1
   \end{aligned}
   $$
   일 때이다.
4. (거리로 쓴 꼴) (3)의 가정 아래에서, $A'$, $B'$, $C'$이 한 직선 위에 있는 것은 정확히 다음 두 조건이 함께 성립할 때이다.
   - (i) 거리의 곱이 같다.
     $$
     \begin{aligned}
     &|A' - B|\,|B' - C| \\
     &\qquad \cdot |C' - A| \\
     &\quad = |C - A'|\,|A - B'| \\
     &\qquad \cdot |B - C'|
     \end{aligned}
     $$
   - (ii) $A'$, $B'$, $C'$ 가운데 저마다의 두 꼭짓점 사이에 있는 것의 개수가 $0$이거나 $2$이다. 두 꼭짓점은 차례로 $B$와 $C$, $C$와 $A$, $A$와 $B$이다.
:::

:::english
Points of the plane, the line $AB$, "collinear" and "between" are as in "Segments and Rays in the Plane", the signed area $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", and triangles as in "Barycentric Coordinates with Respect to a Triangle".

Let $ABC$ be a triangle. Take one point on each of the lines $BC$, $CA$, $AB$, and write
$$
\begin{aligned}
A' &= (1 - x)B + xC, \\
B' &= (1 - y)C + yA, \\
C' &= (1 - z)A + zB.
\end{aligned}
$$
Here $x$, $y$, $z$ are arbitrary real numbers, and each point of the line has only one such number. The following hold.

1. (**Signed area of the three points**)
   $$
   \begin{aligned}
   &\operatorname{sa}(A', B', C') \\
   &\quad = \bigl(xyz \\
   &\qquad\quad + (1 - x)(1 - y)(1 - z)\bigr) \\
   &\qquad \cdot \operatorname{sa}(A, B, C).
   \end{aligned}
   $$
2. (**Menelaus's theorem**) $A'$, $B'$, $C'$ are collinear precisely when
   $$
   xyz = -(1 - x)(1 - y)(1 - z).
   $$
   Some of $A'$, $B'$, $C'$ may be vertices, and some of them may coincide.
3. (**In terms of ratios**) Suppose $A'$ is neither $B$ nor $C$, $B'$ is neither $C$ nor $A$, and $C'$ is neither $A$ nor $B$. Then the three complex numbers
   $$
   \begin{gathered}
   \frac{A' - B}{C - A'} = \frac{x}{1 - x}, \\
   \frac{B' - C}{A - B'} = \frac{y}{1 - y}, \\
   \frac{C' - A}{B - C'} = \frac{z}{1 - z}
   \end{gathered}
   $$
   are nonzero real numbers. The first is positive precisely when $A'$ is between $B$ and $C$; the same holds for the second with $C$ and $A$, and for the third with $A$ and $B$. The points $A'$, $B'$, $C'$ are collinear precisely when the product of the three numbers is $-1$, that is,
   $$
   \begin{aligned}
   &\frac{A' - B}{C - A'} \cdot \frac{B' - C}{A - B'} \\
   &\quad \cdot \frac{C' - A}{B - C'} = -1.
   \end{aligned}
   $$
4. (In terms of distances) Under the assumption of (3), $A'$, $B'$, $C'$ are collinear precisely when the following two conditions hold together.
   - (i) The products of distances are equal:
     $$
     \begin{aligned}
     &|A' - B|\,|B' - C| \\
     &\qquad \cdot |C' - A| \\
     &\quad = |C - A'|\,|A - B'| \\
     &\qquad \cdot |B - C'|.
     \end{aligned}
     $$
   - (ii) The number of points among $A'$, $B'$, $C'$ lying between their respective two vertices is $0$ or $2$. The two vertices are $B$ and $C$, $C$ and $A$, $A$ and $B$, in this order.
:::

## 직관

직선 하나가 삼각형의 세 변, 또는 그 변을 늘인 직선과 만납니다. 만나는 세 점은 세 변을 저마다 어떤 비로 나눕니다. 메넬라오스 정리는 이 세 비가 제멋대로일 수 없고, 둘을 알면 나머지 하나가 정해진다고 말합니다. 거꾸로 세 점이 한 직선 위에 있는지도 비만 보고 알 수 있습니다.

왜 곱이 일정할까요? 비탈진 땅에 삼각형을 그렸다고 생각해 봅시다. 직선 $\ell$을 물가로 삼고, 점마다 물가에서 얼마나 높은지를 재되 물에 잠긴 쪽은 음수로 셉니다. 세 꼭짓점의 높이를 $h_A$, $h_B$, $h_C$라 하면, $B$에서 $C$로 가는 길이 물가를 지나는 점 $A'$은 두 높이의 크기의 비로 길을 나눕니다. 부호까지 셈하면 첫째 비는 $-h_B/h_C$입니다. 나머지 둘은 $-h_C/h_A$, $-h_A/h_B$입니다. 셋을 곱하면 높이는 모두 지워지고 $(-1)^3 = -1$만 남습니다.

부호가 중요합니다. 직선은 꼭짓점을 지나지 않는 한 삼각형의 변 셋과 모두 만날 수 없으므로([[line-meets-triangle|직선과 삼각형]]), 적어도 한 점은 변을 늘인 곳에 있습니다. 그런 점에서는 비가 음수입니다. 거리의 비만 곱하면 $1$이 되는데, 세 변의 중점도 거리의 비의 곱은 $1$이지만 한 직선 위에 있지 않습니다. 그래서 (4)에는 점들이 어디에 있는지를 말하는 조건이 하나 더 붙습니다.

## 증명

:::idea
세 점을 무게중심좌표로 적고 세 점의 부호 있는 넓이를 구하는 식에 넣는다. 좌표마다 $0$이 하나씩 있어 식이 두 항으로 줄어든다.
:::

:::hint[(1)]
$A'$, $B'$, $C'$의 무게중심좌표는 무엇인가? $B'$에서 $y$가 어느 꼭짓점의 계수인지 조심하라.
:::

:::hint[(4)]
$0$이 아닌 실수가 $-1$과 같은 것은 절댓값이 $1$이고 음수라는 말과 같다.
:::

:::proof
아래에서 "좌표 (5)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 번호이다.

**1의 증명.** 직선 $BC$의 점을 $B + x(C - B)$로 쓰는 실수 $x$는 하나뿐이고, 다른 두 직선에서도 같다. $A'$, $B'$, $C'$의 무게중심좌표는 차례로
$$
\begin{gathered}
(0,\ 1 - x,\ x), \\
(y,\ 0,\ 1 - y), \\
(1 - z,\ z,\ 0)
\end{gathered}
$$
이다. 좌표 (5)의 오른쪽에 넣으면 첫 항은 $0$이고 나머지는
$$
\begin{aligned}
&-(1 - x)\bigl(y \cdot 0 - (1 - y)(1 - z)\bigr) \\
&\qquad + x\bigl(yz - 0 \cdot (1 - z)\bigr) \\
&\quad = (1 - x)(1 - y)(1 - z) + xyz
\end{aligned}
$$
이다.

**2의 증명.** $\operatorname{sa}(A, B, C) \ne 0$이므로 (1)에 의해 $\operatorname{sa}(A', B', C') = 0$인 것은 $xyz + (1 - x)(1 - y)(1 - z) = 0$인 것과 같다. 부호 있는 넓이가 $0$인 것은 정확히 세 점이 한 직선 위에 있을 때이고, 이때 같은 점이 있어도 된다([[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (3)).

**3의 증명.** $A' - B = x(C - B)$이고 $C - A' = (1 - x)(C - B)$이다. $A' \ne B$이고 $A' \ne C$이므로 $x \ne 0$이고 $x \ne 1$이며, 몫은 $0$이 아닌 실수 $x/(1 - x)$이다. $1 - x \ne 0$이므로 이 수가 양수인 것은 $x$와 $1 - x$의 부호가 같을 때이다. 두 수의 합이 $1$이므로 둘 다 음수일 수는 없고, 따라서 그것은 $0 < x < 1$, 곧 $A'$이 $B$와 $C$ 사이에 있다는 말과 같다. 다른 두 수에서도 글자만 바꾸면 같은 계산이다.

$(1 - x)(1 - y)(1 - z) \ne 0$이므로 (2)의 식의 양변을 이 수로 나누면
$$
\frac{x}{1 - x} \cdot \frac{y}{1 - y} \cdot \frac{z}{1 - z} = -1
$$
이고, 이것은 (2)의 식과 동치이다.

**4의 증명.** (3)의 세 수의 곱을 $r$이라 하자. $r$은 $0$이 아닌 실수이므로, $r = -1$인 것은 $|r| = 1$이고 $r < 0$인 것과 같다. 몫과 곱의 절댓값은 절댓값의 몫과 곱이므로([[modulus-of-complex-number|복소수의 절댓값]]의 (3), (4)) $|r| = 1$은 (i)과 같다. $r < 0$인 것은 세 수 가운데 음수의 개수가 $1$이거나 $3$, 곧 양수의 개수가 $2$이거나 $0$인 것과 같고, (3)에 의해 이것이 (ii)이다.
:::

## 예시와 반례

:::example[세 점이 한 직선 위에 놓이는 경우]
$A = 0$, $B = 14$, $C = 5 + 12i$에서 $x = \tfrac{1}{3}$, $y = \tfrac{1}{2}$로 두면 $A' = 11 + 4i$, $B' = \tfrac{5}{2} + 6i$이고 두 비는 $\tfrac{1}{2}$와 $1$입니다. 세 점이 한 직선 위에 있으려면 셋째 비가 $-2$여야 합니다. $\tfrac{z}{1 - z} = -2$를 풀면 $z = 2$이고 $C' = 28$입니다. 확인해 봅시다. $A' - B' = \tfrac{17}{2} - 2i$이고 $C' - A' = 17 - 4i$는 그 $2$배이므로 세 점은 한 직선 위에 있습니다. $C'$은 변 $AB$를 $B$ 쪽으로 늘인 곳에 있습니다.
:::

:::example[꼭짓점을 지나는 직선]
$x = 0$, 곧 $A' = B$라 합시다. (2)의 식은 $(1 - y)(1 - z) = 0$이 되므로 $y = 1$이거나 $z = 1$입니다. $y = 1$이면 $B' = A$이고 세 점 $B$, $A$, $C'$은 모두 직선 $AB$ 위에 있습니다. $z = 1$이면 $C' = B$이므로 $A'$과 $C'$이 같은 점입니다. 이 두 경우가 아니면 $B$, $B'$, $C'$은 한 직선 위에 있지 않습니다. 비로 쓴 꼴은 분모가 $0$이 될 수 있어 이런 경우를 말하지 못하지만, (2)는 말해 줍니다.
:::

:::counterexample[거리의 비의 곱은 1 이지만 한 직선 위에 있지 않은 세 점]
세 변의 중점은 $x = y = z = \tfrac{1}{2}$입니다. (4)의 (i)은 성립하지만 세 점이 모두 두 꼭짓점 사이에 있으므로 (ii)가 성립하지 않습니다. (1)에 의해 세 중점의 부호 있는 넓이는 원래 삼각형의 $\tfrac{1}{8} + \tfrac{1}{8} = \tfrac{1}{4}$배입니다. 위의 삼각형에서는 $84$의 $\tfrac{1}{4}$인 $21$이고, $0$이 아니므로 세 점은 한 직선 위에 있지 않습니다.
:::

## 확인 질문

:::check[$x = \tfrac{1}{3}$, $y = \tfrac{1}{4}$일 때 $A'$, $B'$, $C'$이 한 직선 위에 있게 하는 $z$는 얼마인가?]
두 비는 $\tfrac{1}{2}$와 $\tfrac{1}{3}$이므로 셋째 비는 $-6$이어야 합니다. $\tfrac{z}{1 - z} = -6$에서 $z = \tfrac{6}{5}$입니다. (2)에 넣으면 왼쪽은 $\tfrac{1}{3} \cdot \tfrac{1}{4} \cdot \tfrac{6}{5} = \tfrac{1}{10}$이고 오른쪽은 $-\tfrac{2}{3} \cdot \tfrac{3}{4} \cdot \bigl(-\tfrac{1}{5}\bigr) = \tfrac{1}{10}$입니다.
:::

:::check[$A'$, $B'$, $C'$이 저마다 변 $BC$, $CA$, $AB$의 끝점이 아닌 점이면 세 점이 한 직선 위에 있을 수 있는가?]
없습니다. 이때 $x$, $y$, $z$는 모두 $0$보다 크고 $1$보다 작으므로 $xyz$와 $(1 - x)(1 - y)(1 - z)$가 모두 양수이고, (1)의 배수가 $0$이 될 수 없습니다.
:::
