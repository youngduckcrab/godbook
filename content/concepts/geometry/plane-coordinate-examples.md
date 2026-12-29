---
title: 좌표로 하는 계산의 예
title_en: Examples of Computation with Coordinates
aliases: [삼각형 0 14 5+12i, 변의 길이가 13 14 15 인 삼각형, 13-14-15 triangle, coordinate computation in the plane]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "꼭짓점이 0, 14, 5 + 12i 이고 변의 길이가 15, 13, 14 인 삼각형에서 부호 있는 넓이, 세 변의 직선의 식, 무게중심좌표의 식, 안쪽을 가리는 부등식을 계산한다. 세 식으로 주어진 직선이 이루는 삼각형과, 꼭짓점에서 그은 두 직선의 교점도 구한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, modulus-of-complex-number, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, line-meets-triangle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, E The method of coordinates, p.56, 7.25 Exercise, p.56(힌트 p.182)"
    checked: original
    note: "출처는 평면의 문제를 좌표의 계산으로 푸는 방법을 소개하고 직선을 일차방정식으로 적는 연습문제 7.26 을 둔다. 이 항목은 그 방법을 삼각형 하나에 쓴 것이다. 7.25 는 세 변의 길이가 주어진 삼각형이 있음을 좌표로 보이라는 연습문제이고, 힌트는 A = (0, 0), B = (c, 0), C = (x, y)로 놓는다. 한 변을 가로축에 놓은 이 항목의 A, B, C 와 같은 배치이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
거리, 선분, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 삼각형과 안쪽, 무게중심좌표는 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 것이다.

$$
A = 0, \qquad B = 14, \qquad C = 5 + 12i
$$
라 하고, 점 $P$를 $P = X + Yi$ ($X$, $Y$는 실수)로 쓴다. 다음이 성립한다.

1. (변의 길이와 부호 있는 넓이) $|B - C| = 15$, $|C - A| = 13$, $|A - B| = 14$이고 $\operatorname{sa}(A, B, C) = 84$이다. 따라서 $ABC$는 삼각형이다.
2. (세 직선의 식) 직선 $AB$는 $Y = 0$인 점 전체, 직선 $CA$는 $12X - 5Y = 0$인 점 전체, 직선 $BC$는 $4X + 3Y = 56$인 점 전체이다.
3. (무게중심좌표와 안쪽) $P$의 무게중심좌표 $(x, y, z)$는
   $$
   \begin{gathered}
   x = \frac{56 - 4X - 3Y}{56}, \\
   y = \frac{12X - 5Y}{168}, \\
   z = \frac{Y}{12}
   \end{gathered}
   $$
   이다. $P$가 안쪽에 있는 것은 정확히 $Y > 0$, $12X > 5Y$, $4X + 3Y < 56$일 때이다.
4. (점 $5$) 점 $5$는 $A$와 $B$ 사이에 있고, $A$까지의 거리는 $5$, $B$까지의 거리는 $9$이다. $\operatorname{dot}(B - A, C - 5) = 0$이다.
5. (교점) $A' = 11 + 4i$는 $B$와 $C$ 사이에 있고 $|A' - B| = 5$, $|A' - C| = 10$이다. $C$와 $5$를 지나는 직선은 직선 $AA'$과 $5 + \tfrac{20}{11}i$에서만 만나고, 이 점은 안쪽에 있다.
6. (**세 직선이 이루는 삼각형**) 세 직선
   $$
   \begin{aligned}
   \ell_1 &= \{P : X + Y = 14\}, \\
   \ell_2 &= \{P : 2X - Y = 4\}, \\
   \ell_3 &= \{P : X - 5Y = -16\}
   \end{aligned}
   $$
   은 둘씩 정확히 한 점에서 만난다. $\ell_1$과 $\ell_2$는 $6 + 8i$에서, $\ell_2$와 $\ell_3$은 $4 + 4i$에서, $\ell_3$과 $\ell_1$은 $9 + 5i$에서 만난다. 세 점은 삼각형을 이루고, $\operatorname{sa}(4 + 4i,\ 9 + 5i,\ 6 + 8i) = 9$이다.
:::

:::english
Distances, segments and "between" are as in "Segments and Rays in the Plane", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", and triangles, interiors and barycentric coordinates as in "Barycentric Coordinates with Respect to a Triangle".

Let
$$
A = 0, \qquad B = 14, \qquad C = 5 + 12i,
$$
and write a point $P$ as $P = X + Yi$ with $X$, $Y$ real. The following hold.

1. (Side lengths and signed area) $|B - C| = 15$, $|C - A| = 13$, $|A - B| = 14$ and $\operatorname{sa}(A, B, C) = 84$. Hence $ABC$ is a triangle.
2. (Equations of the three lines) The line $AB$ is the set of all points with $Y = 0$, the line $CA$ the set of all points with $12X - 5Y = 0$, and the line $BC$ the set of all points with $4X + 3Y = 56$.
3. (Barycentric coordinates and interior) The barycentric coordinates $(x, y, z)$ of $P$ are
   $$
   \begin{gathered}
   x = \frac{56 - 4X - 3Y}{56}, \\
   y = \frac{12X - 5Y}{168}, \\
   z = \frac{Y}{12}.
   \end{gathered}
   $$
   The point $P$ is in the interior exactly when $Y > 0$, $12X > 5Y$ and $4X + 3Y < 56$.
4. (The point $5$) The point $5$ is between $A$ and $B$, at distance $5$ from $A$ and $9$ from $B$. Moreover $\operatorname{dot}(B - A, C - 5) = 0$.
5. (An intersection) The point $A' = 11 + 4i$ is between $B$ and $C$, and $|A' - B| = 5$, $|A' - C| = 10$. The line through $C$ and $5$ meets the line $AA'$ only in $5 + \tfrac{20}{11}i$, and this point is in the interior.
6. (**A triangle formed by three lines**) The three lines
   $$
   \begin{aligned}
   \ell_1 &= \{P : X + Y = 14\}, \\
   \ell_2 &= \{P : 2X - Y = 4\}, \\
   \ell_3 &= \{P : X - 5Y = -16\}
   \end{aligned}
   $$
   meet in pairs in exactly one point: $\ell_1$ and $\ell_2$ in $6 + 8i$, $\ell_2$ and $\ell_3$ in $4 + 4i$, $\ell_3$ and $\ell_1$ in $9 + 5i$. The three points form a triangle, and $\operatorname{sa}(4 + 4i,\ 9 + 5i,\ 6 + 8i) = 9$.
:::

## 직관

앞의 항목들은 자리와 방향에 관한 말을 모두 식으로 바꾸었습니다. 이제 그 식들이 실제로 어떻게 쓰이는지 삼각형 하나를 놓고 끝까지 계산해 봅니다. $A$를 원점에, $B$를 가로축 위에 놓으면 변 $AB$는 가로로 눕고 높이는 $C$의 허수부 $12$입니다.

수를 $14$와 $5 + 12i$로 고른 까닭은 계산이 깨끗하게 떨어지기 때문입니다. 점 $5$는 $C$의 바로 아래에 있고, 이 점과 $C$를 잇는 선분은 삼각형을 두 조각으로 나눕니다. 왼쪽 조각의 변의 길이는 $5$, $12$, $13$이고 오른쪽 조각의 변의 길이는 $9$, $12$, $15$입니다. 세 변의 길이와 높이가 모두 자연수가 됩니다. 이 삼각형은 강의 내내 다시 나옵니다.

(3)은 좌표로 점의 자리를 가리는 법입니다. 부등식 셋만 확인하면 점이 안쪽에 있는지 알 수 있습니다. 세 부등식은 각각 "변 $AB$보다 위", "변 $CA$의 오른쪽", "변 $BC$의 왼쪽"이라는 말입니다.

## 증명

:::idea
모두 앞 항목들의 식에 수를 넣는 계산이다. 순서는 직선의 식을 먼저 구하고, 그 왼쪽의 값을 무게중심좌표로 읽는 것이다.
:::

:::hint[(3)]
$z = Y/12$를 먼저 구하고, 실수부 $X = 14y + 5z$에서 $y$를 구한 뒤 $x = 1 - y - z$를 셈한다.
:::

:::proof
**1의 증명.** $B - C = 9 - 12i$이고 $\sqrt{81 + 144} = 15$, $|5 + 12i| = \sqrt{25 + 144} = 13$이다. $\operatorname{sa}(A, B, C) = \tfrac{1}{2}\operatorname{crs}(14, 5 + 12i) = \tfrac{1}{2} \cdot 14 \cdot 12 = 84$는 $0$이 아니므로 세 점은 한 직선 위에 있지 않다([[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (3)).

**2의 증명.** 세 식은 모두 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (3)의 꼴이므로 직선의 식이다. 서로 다른 두 점을 지나는 직선은 하나이므로 두 꼭짓점이 식을 만족하는지만 보면 된다. $0$과 $14$는 $Y = 0$을 만족한다. $C$에서 $12 \cdot 5 - 5 \cdot 12 = 0$이고 $A$에서 $0$이다. $B$에서 $4 \cdot 14 = 56$이고 $C$에서 $4 \cdot 5 + 3 \cdot 12 = 56$이다.

**3의 증명.** $P = 0x + 14y + (5 + 12i)z$의 허수부는 $12z$, 실수부는 $14y + 5z$이다. 따라서 $z = Y/12$이고
$$
y = \frac{1}{14}\Bigl(X - \frac{5Y}{12}\Bigr) = \frac{12X - 5Y}{168}
$$
이며
$$
\begin{aligned}
x &= 1 - y - z \\
&= \frac{168 - 12X + 5Y - 14Y}{168} \\
&= \frac{56 - 4X - 3Y}{56}
\end{aligned}
$$
이다. 안쪽은 세 좌표가 모두 양수인 점 전체이므로 뒤의 문장이 나온다.

**4의 증명.** $5 = A + \tfrac{5}{14}(B - A)$이고 $0 < \tfrac{5}{14} < 1$이다. $\operatorname{dot}(14, 12i) = 14 \cdot 0 + 0 \cdot 12 = 0$이다.

**5의 증명.** $B + \tfrac{1}{3}(C - B) = 14 + (-3 + 4i) = 11 + 4i$이다. $|C - B| = 15$이므로 두 거리는 $5$와 $10$이다([[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)). $C$와 $5$를 지나는 직선의 점은 $5 + Yi$($Y$는 실수)이고, 직선 $AA'$의 점은 $t(11 + 4i)$($t$는 실수)이다. 둘이 같은 것은 $11t = 5$, $Y = 4t$일 때이므로 $Y = \tfrac{20}{11}$ 하나뿐이다. 이 점에서 $Y > 0$이고, $12X = 60 > \tfrac{100}{11} = 5Y$이며, $4X + 3Y = 20 + \tfrac{60}{11} < 56$이므로 (3)에 의해 안쪽에 있다. $A'$은 $B$와 $C$ 사이에, $5$는 $A$와 $B$ 사이에 있으므로 [[line-meets-triangle|직선과 삼각형]]의 (3)으로도 두 선분은 안쪽에서 만난다.

**6의 증명.** 세 직선은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (3)의 꼴이고 $n$은 차례로 $1 + i$, $2 - i$, $1 - 5i$이다. 직선의 방향은 $in$이고 $\operatorname{crs}(in, in') = \operatorname{crs}(n, n')$이다([[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (4)의 (i)). 둘씩 셈하면
$$
\begin{aligned}
\operatorname{crs}(1 + i, 2 - i) &= -3, \\
\operatorname{crs}(2 - i, 1 - 5i) &= -9, \\
\operatorname{crs}(1 - 5i, 1 + i) &= 6
\end{aligned}
$$
으로 모두 $0$이 아니므로, 둘씩 정확히 한 점에서 만난다([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (4)). 만나는 점은 두 식을 만족하는지 보면 된다. $6 + 8 = 14$이고 $2 \cdot 6 - 8 = 4$이다. $2 \cdot 4 - 4 = 4$이고 $4 - 5 \cdot 4 = -16$이다. $9 - 5 \cdot 5 = -16$이고 $9 + 5 = 14$이다. 끝으로
$$
\begin{aligned}
&\operatorname{sa}(4 + 4i,\ 9 + 5i,\ 6 + 8i) \\
&\quad = \tfrac{1}{2}\operatorname{crs}(5 + i,\ 2 + 4i) \\
&\quad = \tfrac{1}{2}(20 - 2) = 9
\end{aligned}
$$
이므로 세 점은 한 직선 위에 있지 않다.
:::

## 예시와 반례

:::example[점의 자리 가리기]
(3)의 세 수로 점의 자리를 알아봅시다. $P = 6 + 4i$이면 $56 - 24 - 12 = 20$, $72 - 20 = 52$, $Y = 4$이므로 셋 다 양수이고 안쪽입니다. $P = 2 + 6i$이면 $12X - 5Y = 24 - 30 = -6$이므로 직선 $CA$를 건너간 바깥의 점입니다. $P = 8 + 8i$이면 $4X + 3Y = 56$이고 나머지 두 수는 양수이므로 변 $BC$ 위의 점입니다.
:::

:::example[넓이로 확인하기]
점 $5$는 삼각형을 꼭짓점이 $0$, $5$, $C$인 것과 $5$, $14$, $C$인 것으로 나눕니다. 부호 있는 넓이는 $\tfrac{1}{2} \cdot 5 \cdot 12 = 30$과 $\tfrac{1}{2} \cdot 9 \cdot 12 = 54$이고 합은 $84$입니다. 비 $30 : 54$는 거리의 비 $5 : 9$와 같습니다.
:::

:::counterexample[삼각형을 이루지 않는 세 직선]
식 셋을 아무렇게나 잡으면 삼각형이 되지 않을 수 있습니다. $X + Y = 14$, $2X - Y = 4$, $X - Y = -2$는 둘씩 만나지만 세 직선이 모두 $6 + 8i$를 지납니다. $X + Y = 14$, $X + Y = 4$, $2X - Y = 4$에서는 앞의 두 직선이 만나지 않습니다.
:::

## 확인 질문

:::check[점 $7 + 7i$는 삼각형 $ABC$의 안쪽에 있는가?]
있습니다. $Y = 7 > 0$이고 $12 \cdot 7 = 84 > 35 = 5 \cdot 7$이며 $4 \cdot 7 + 3 \cdot 7 = 49 < 56$입니다. 무게중심좌표는 $\bigl(\tfrac{1}{8}, \tfrac{7}{24}, \tfrac{7}{12}\bigr)$이고 합은 $1$입니다.
:::

:::check[안쪽의 점 가운데 실수부가 $5$인 점의 허수부는 어느 범위에 있는가?]
$Y > 0$, $60 > 5Y$, $20 + 3Y < 56$이므로 $0 < Y < 12$입니다. 점 $5$와 $C$ 사이에 있는 점 전체입니다.
:::
