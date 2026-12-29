---
title: 부호 있는 넓이와 직선의 두 쪽
title_en: Signed Area and the Two Sides of a Line
aliases: [세 점의 부호 있는 넓이, sa(A B C), 직선의 두 쪽, 같은 쪽, 다른 쪽, 열린 반평면, 닫힌 반평면, signed area of three points, sides of a line, half-plane, opposite sides]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "순서 있는 세 점의 부호 있는 넓이 sa(A, B, C) = ½ crs(B − A, C − A)를 정의하고 그 계산 법칙을 증명한다. 이 값의 부호로 직선의 두 쪽을 정의하면, 직선 위에 있지 않은 두 점이 같은 쪽에 있는 것은 두 점을 잇는 선분이 직선과 만나지 않는 것과 같고, 다른 쪽에 있으면 정확히 한 점에서 만난다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-number, complex-field, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "3 Half-planes, A Sign of an angle, 3.2 Lemma, p.24, C Same sign lemmas, 3.6 Lemma, p.25–26, 3.7 Signs of angles of a triangle, p.26, D Half-planes, 3.10 Proposition, 3.11 Corollary, p.26–27"
    checked: original
    note: "출처는 각의 부호로 직선의 여집합을 두 half-plane 으로 나누고, 두 점이 같은 half-plane 에 있는 것이 두 점을 잇는 선분이 직선과 만나지 않는 것과 같다는 것을 증명한다. (5)와 (6)의 내용이고, 3.6 은 반직선 위의 점에 관한 (7)의 앞부분에 해당한다. 3.2 는 평각의 두 변에서 본 각의 부호가 반대라는 보조정리로 (7)의 뒷부분에, 3.7 은 삼각형의 세 각의 부호가 같다는 명제로 (1)의 (i)의 순환하는 등식과 첫째 확인 질문에 해당한다. 출처의 증명은 각의 연속성과 사잇값 정리를 쓴다. 이 항목은 각 대신 부호 있는 넓이의 부호를 쓰고, 증명은 일차식의 계산뿐이다."
  - ref: petrunin-euclidean-plane
    loc: "20 Area, G Triangles, 20.14 Theorem, p.172"
    checked: original
    note: "삼각형의 넓이가 밑변과 높이의 곱의 반이라는 정리이다. 예시 '세 점 0, 14, 5 + 12i'의 84 를 부호 없이 이 식으로 셈할 수 있다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 선분, 반직선, 맞은편 반직선, "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 것이다.

**부호 있는 넓이.** 평면의 점 $A$, $B$, $C$에 대하여
$$
\operatorname{sa}(A, B, C) = \tfrac{1}{2}\operatorname{crs}(B - A, C - A)
$$
로 두고, 이 실수를 순서 있는 세 점 $A$, $B$, $C$의 **부호 있는 넓이**(signed area)라 한다. 곡선의 미분기하 강의가 주기 곡선에 대하여 말하는 부호 있는 넓이와는 다른 정의이다.

다음이 성립한다. $A$, $B$, $C$, $P$, $Z$, $W$는 평면의 점이고 $t$는 실수이다.

1. (순서와 좌표)
   - (i) $\operatorname{sa}(A, B, C) = \operatorname{sa}(B, C, A) = \operatorname{sa}(C, A, B)$이고, 두 점을 맞바꾼 $\operatorname{sa}(B, A, C)$, $\operatorname{sa}(A, C, B)$, $\operatorname{sa}(C, B, A)$는 모두 $-\operatorname{sa}(A, B, C)$이다.
   - (ii) $2\operatorname{sa}(A, B, C) = \operatorname{crs}(A, B) + \operatorname{crs}(B, C) + \operatorname{crs}(C, A)$이다. $A = x_1 + y_1i$, $B = x_2 + y_2i$, $C = x_3 + y_3i$이고 $x_1, \dots, y_3$이 실수이면
     $$
     \begin{aligned}
     &2\operatorname{sa}(A, B, C) \\
     &\quad = x_1(y_2 - y_3) \\
     &\qquad + x_2(y_3 - y_1) \\
     &\qquad + x_3(y_1 - y_2)
     \end{aligned}
     $$
     이다.
2. (점 하나로 나누기) 모든 점 $P$에 대하여
   $$
   \begin{aligned}
   \operatorname{sa}(A, B, C) &= \operatorname{sa}(P, A, B) \\
   &\quad + \operatorname{sa}(P, B, C) \\
   &\quad + \operatorname{sa}(P, C, A)
   \end{aligned}
   $$
   이다.
3. ($0$이 되는 경우) $\operatorname{sa}(A, B, C) = 0$인 것은 정확히 $A$, $B$, $C$가 한 직선 위에 있을 때이다. 세 점 가운데 같은 것이 있어도 된다.
4. (일차식) $\operatorname{sa}(A, B, (1 - t)Z + tW) = (1 - t)\operatorname{sa}(A, B, Z) + t\operatorname{sa}(A, B, W)$이다. 첫째 자리와 둘째 자리에서도 같은 꼴의 식이 성립한다. 특히 $P = A + t(B - A)$이면 $\operatorname{sa}(A, P, C) = t\operatorname{sa}(A, B, C)$이고 $\operatorname{sa}(P, B, C) = (1 - t)\operatorname{sa}(A, B, C)$이다.

**두 쪽.** $\ell$이 직선이라 하자. $\ell$의 서로 다른 두 점 $A$, $B$를 잡고, 두 집합
$$
\begin{aligned}
&\{Z \in \mathbb{C} : \operatorname{sa}(A, B, Z) > 0\}, \\
&\{Z \in \mathbb{C} : \operatorname{sa}(A, B, Z) < 0\}
\end{aligned}
$$
을 $\ell$의 **두 쪽**(sides) 또는 $\ell$이 정하는 **열린 반평면**(open half-plane)이라 한다. 열린 반평면에 $\ell$을 더한 집합을 **닫힌 반평면**(closed half-plane)이라 한다. $\ell$ 위에 있지 않은 두 점이 두 쪽 가운데 하나에 함께 속하면 $\ell$의 **같은 쪽**에 있다고 하고, 아니면 **다른 쪽**에 있다고 한다. 이 두 말은 $\ell$ 위에 있지 않은 점에만 쓴다.

$\ell$이 직선일 때 다음이 성립한다.

5. (두 쪽은 직선만으로 정해진다)
   - (i) 두 쪽은 공집합이 아니고, 두 쪽과 $\ell$은 서로 만나지 않으며, 셋의 합집합은 $\mathbb{C}$이다. $\ell$의 다른 두 점을 잡아도 같은 두 집합을 얻는다.
   - (ii) $\ell$이 점 $A$를 지나고 방향이 $d$이면, 두 쪽은 $\operatorname{crs}(d, Z - A)$가 양수인 점 $Z$ 전체와 음수인 점 $Z$ 전체이다. $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$ ($n \ne 0$, $k$는 실수)이면, 두 쪽은 $\operatorname{dot}(n, Z) > k$인 점 전체와 $\operatorname{dot}(n, Z) < k$인 점 전체이다.
6. (**선분과 두 쪽**) $Z$와 $W$가 $\ell$ 위에 있지 않다고 하자. $Z$와 $W$가 같은 쪽에 있는 것은 정확히 선분 $ZW$가 $\ell$과 만나지 않을 때이다. 다른 쪽에 있으면 선분 $ZW$는 $\ell$과 정확히 한 점에서 만나고, 그 점은 $Z$와 $W$ 사이에 있다. $A$, $B$가 $\ell$의 서로 다른 점이고 $p = \operatorname{sa}(A, B, Z)$, $q = \operatorname{sa}(A, B, W)$이면 그 점은 $Z + \dfrac{p}{p - q}(W - Z)$이다.
7. (반직선과 두 쪽) $A$가 $\ell$ 위에 있고 $Z$가 $\ell$ 위에 있지 않으면, 반직선 $AZ$의 $A$가 아닌 점은 모두 $Z$와 같은 쪽에 있고, 맞은편 반직선의 $A$가 아닌 점은 모두 $Z$와 다른 쪽에 있다.
8. (반평면과 선분) $H$가 $\ell$의 한 쪽이라 하자. $Z$, $W$가 $H$의 점이면 선분 $ZW$는 $H$에 포함된다. $Z$가 $H$의 점이고 $W$가 $\ell$의 점이면 선분 $ZW$의 $W$가 아닌 점은 모두 $H$에 속한다. $Z$, $W$가 닫힌 반평면의 점이면 선분 $ZW$는 그 닫힌 반평면에 포함된다.
:::

:::english
Points of the plane, segments, rays, opposite rays and "collinear" are as in "Segments and Rays in the Plane", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", and directions of a line as in "Three Equations of a Line in the Plane".

**Signed area.** For points $A$, $B$, $C$ of the plane put
$$
\operatorname{sa}(A, B, C) = \tfrac{1}{2}\operatorname{crs}(B - A, C - A).
$$
This real number is called the **signed area** of the ordered points $A$, $B$, $C$. The definition is different from the signed area that the course on the differential geometry of curves assigns to a periodic curve.

The following hold, where $A$, $B$, $C$, $P$, $Z$, $W$ are points of the plane and $t$ is a real number.

1. (Order and coordinates)
   - (i) $\operatorname{sa}(A, B, C) = \operatorname{sa}(B, C, A) = \operatorname{sa}(C, A, B)$, and the values $\operatorname{sa}(B, A, C)$, $\operatorname{sa}(A, C, B)$, $\operatorname{sa}(C, B, A)$ obtained by exchanging two points are all $-\operatorname{sa}(A, B, C)$.
   - (ii) $2\operatorname{sa}(A, B, C) = \operatorname{crs}(A, B) + \operatorname{crs}(B, C) + \operatorname{crs}(C, A)$. If $A = x_1 + y_1i$, $B = x_2 + y_2i$, $C = x_3 + y_3i$ with $x_1, \dots, y_3$ real, then
     $$
     \begin{aligned}
     &2\operatorname{sa}(A, B, C) \\
     &\quad = x_1(y_2 - y_3) \\
     &\qquad + x_2(y_3 - y_1) \\
     &\qquad + x_3(y_1 - y_2).
     \end{aligned}
     $$
2. (Splitting at a point) For every point $P$,
   $$
   \begin{aligned}
   \operatorname{sa}(A, B, C) &= \operatorname{sa}(P, A, B) \\
   &\quad + \operatorname{sa}(P, B, C) \\
   &\quad + \operatorname{sa}(P, C, A).
   \end{aligned}
   $$
3. (When it is zero) $\operatorname{sa}(A, B, C) = 0$ exactly when $A$, $B$, $C$ are collinear. Some of the three points may be equal.
4. (Affine in each place) $\operatorname{sa}(A, B, (1 - t)Z + tW) = (1 - t)\operatorname{sa}(A, B, Z) + t\operatorname{sa}(A, B, W)$. Formulas of the same shape hold in the first and second places. In particular, if $P = A + t(B - A)$, then $\operatorname{sa}(A, P, C) = t\operatorname{sa}(A, B, C)$ and $\operatorname{sa}(P, B, C) = (1 - t)\operatorname{sa}(A, B, C)$.

**Two sides.** Let $\ell$ be a line. Choose distinct points $A$, $B$ of $\ell$. The two sets
$$
\begin{aligned}
&\{Z \in \mathbb{C} : \operatorname{sa}(A, B, Z) > 0\}, \\
&\{Z \in \mathbb{C} : \operatorname{sa}(A, B, Z) < 0\}
\end{aligned}
$$
are called the two **sides** of $\ell$, or the **open half-planes** determined by $\ell$. An open half-plane together with $\ell$ is called a **closed half-plane**. Two points not on $\ell$ are said to be **on the same side** of $\ell$ if they both belong to one of the two sides, and **on different sides** otherwise. These two phrases are used only for points not on $\ell$.

For a line $\ell$ the following hold.

5. (The sides depend only on the line)
   - (i) The two sides are nonempty, the two sides and $\ell$ are pairwise disjoint, and the union of the three sets is $\mathbb{C}$. Any other choice of two points of $\ell$ gives the same two sets.
   - (ii) If $\ell$ passes through $A$ with direction $d$, the two sides are the set of all points $Z$ with $\operatorname{crs}(d, Z - A)$ positive and the set of all $Z$ with it negative. If $\ell = \{Z : \operatorname{dot}(n, Z) = k\}$ ($n \ne 0$, $k$ real), the two sides are the set of all points with $\operatorname{dot}(n, Z) > k$ and the set of all points with $\operatorname{dot}(n, Z) < k$.
6. (**Segments and sides**) Let $Z$ and $W$ be points not on $\ell$. They are on the same side exactly when the segment $ZW$ does not meet $\ell$. If they are on different sides, the segment $ZW$ meets $\ell$ in exactly one point, and this point is between $Z$ and $W$. If $A$, $B$ are distinct points of $\ell$ and $p = \operatorname{sa}(A, B, Z)$, $q = \operatorname{sa}(A, B, W)$, the point is $Z + \dfrac{p}{p - q}(W - Z)$.
7. (Rays and sides) If $A$ is on $\ell$ and $Z$ is not, every point of the ray $AZ$ other than $A$ is on the same side as $Z$, and every point of the opposite ray other than $A$ is on the side different from that of $Z$.
8. (Half-planes and segments) Let $H$ be a side of $\ell$. If $Z$, $W$ are points of $H$, the segment $ZW$ is contained in $H$. If $Z$ is a point of $H$ and $W$ is a point of $\ell$, every point of the segment $ZW$ other than $W$ belongs to $H$. If $Z$, $W$ are points of a closed half-plane, the segment $ZW$ is contained in that closed half-plane.
:::

## 직관

세 점 $A$, $B$, $C$를 차례로 도는 모습을 떠올려 봅시다. 시계 반대 방향으로 돌면 $\operatorname{sa}$는 양수이고, 시계 방향으로 돌면 음수이며, 세 점이 한 직선 위에 있으면 돌지 못하므로 $0$입니다. 부호를 떼면 학교에서 배우는 삼각형의 넓이입니다. $A = 0$, $B = 14$, $C = 5 + 12i$이면 밑변이 $14$, 높이가 $12$이고 $\operatorname{sa}(A, B, C) = \tfrac{1}{2} \cdot 14 \cdot 12 = 84$입니다.

부호를 남겨 두면 좋은 일이 둘 있습니다. 하나는 (2)입니다. 부호가 없으면 "$P$가 삼각형 안에 있을 때"라는 조건이 붙어야 하는 식이, 부호가 있으면 $P$가 어디에 있어도 성립합니다. $P$가 바깥에 있을 때 넘치는 넓이를 음수인 항이 지워 주기 때문입니다.

다른 하나는 쪽입니다. $A$에서 $B$를 바라볼 때 $Z$가 왼쪽에 있으면 $\operatorname{sa}(A, B, Z) > 0$이고 오른쪽에 있으면 음수입니다. $Z$를 선분을 따라 $W$까지 움직이면 이 값은 (4)에 의해 고르게 변합니다. 양수에서 시작해 음수로 끝나려면 도중에 정확히 한 번 $0$이 되어야 하고, 그 순간 직선을 건넙니다. (6)이 이 말입니다. 직선을 건너는지를 그림으로 보지 않고 두 끝값의 부호로 압니다.

## 증명

:::idea
$A$와 $B$를 고정하면 $\operatorname{sa}(A, B, Z)$는 $Z$의 일차식이다. 선분 위에서 일차식의 값은 두 끝값 사이를 고르게 움직이므로, 직선과 만나는지는 두 끝값의 부호만 보면 된다.
:::

:::hint[(1)의 (ii)]
$\operatorname{crs}(B - A, C - A)$를 펼치고 $\operatorname{crs}(A, A) = 0$과 자리를 바꾸면 부호가 바뀐다는 것을 쓴다.
:::

:::hint[(6)]
$0 \le t \le 1$일 때 $(1 - t)p + tq$가 $0$이 되는 $t$가 있는가? $p$와 $q$의 부호가 같을 때와 다를 때를 나눈다.
:::

:::proof
아래에서 "꼴 (2)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], "직선 (1)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 번호이다.

**1의 증명.** 꼴 (2)로 펼치면
$$
\begin{aligned}
&2\operatorname{sa}(A, B, C) \\
&\quad = \operatorname{crs}(B, C) - \operatorname{crs}(B, A) \\
&\qquad - \operatorname{crs}(A, C) \\
&\quad = \operatorname{crs}(A, B) + \operatorname{crs}(B, C) \\
&\qquad + \operatorname{crs}(C, A)
\end{aligned}
$$
이다. 이 합은 $A$, $B$, $C$를 $B$, $C$, $A$로 돌려도 그대로이다. $A$와 $B$를 맞바꾸면 $\operatorname{crs}(B, A) + \operatorname{crs}(A, C) + \operatorname{crs}(C, B)$가 되어 부호가 바뀐다. 나머지 두 맞바꾸기는 이것을 돌린 것이다. 좌표의 식은 $\operatorname{crs}(A, B) = x_1y_2 - y_1x_2$ 등을 넣고 $x_1$, $x_2$, $x_3$으로 묶은 것이다.

**2의 증명.** (1)의 (ii)에 의해 오른쪽의 두 배는
$$
\begin{aligned}
&\operatorname{crs}(P, A) + \operatorname{crs}(A, B) \\
&+ \operatorname{crs}(B, P) + \operatorname{crs}(P, B) \\
&+ \operatorname{crs}(B, C) + \operatorname{crs}(C, P) \\
&+ \operatorname{crs}(P, C) + \operatorname{crs}(C, A) \\
&+ \operatorname{crs}(A, P)
\end{aligned}
$$
이다. $P$가 든 여섯 항은 둘씩 짝지어 지워지고 $2\operatorname{sa}(A, B, C)$가 남는다.

**3의 증명.** $A = B$이면 $\operatorname{sa}(A, B, C) = 0$이고, $A$와 $C$를 지나는 직선($C = A$이면 $A$를 지나는 아무 직선)이 세 점을 모두 지난다. $A \ne B$라 하자. 직선 (2)에 의해 $\operatorname{sa}(A, B, C) = 0$인 것은 정확히 $C$가 직선 $AB$ 위에 있을 때이다. 세 점을 모두 지나는 직선이 있으면 그것은 직선 $AB$이므로(직선 (1)의 (i)), 이것은 세 점이 한 직선 위에 있다는 것과 같다.

**4의 증명.** $(1 - t)Z + tW - A = (1 - t)(Z - A) + t(W - A)$이므로 꼴 (2)에서 셋째 자리의 식이 나온다. (1)의 (i)로 자리를 돌리면 다른 두 자리의 식도 나온다. $P = (1 - t)A + tB$이면 $\operatorname{sa}(A, P, C) = (1 - t)\operatorname{sa}(A, A, C) + t\operatorname{sa}(A, B, C)$이고 앞의 항은 (3)에 의해 $0$이다. $\operatorname{sa}(P, B, C)$에서는 $\operatorname{sa}(B, B, C) = 0$이다.

**5의 증명.** (ii)를 먼저 보인다. $P$, $Q$가 $\ell$의 서로 다른 두 점이면 직선 (1)에 의해 $Q - P = cd$이고 $A - P = bd$인 실수 $c \ne 0$, $b$가 있다. 그러면 모든 점 $Z$에 대하여
$$
\begin{aligned}
&2\operatorname{sa}(P, Q, Z) \\
&\quad = \operatorname{crs}(cd, (Z - A) + bd) \\
&\quad = c\operatorname{crs}(d, Z - A)
\end{aligned}
$$
이다. $c > 0$이면 두 부호가 같고 $c < 0$이면 반대이므로, 두 점 $P$, $Q$가 정하는 두 집합은 $\operatorname{crs}(d, Z - A)$의 부호가 정하는 두 집합과 같다. 이 두 집합에는 $P$, $Q$가 나오지 않으므로 두 쪽은 두 점을 어떻게 잡아도 같다.

$\ell = \{Z : \operatorname{dot}(n, Z) = k\}$이면 $\ell$의 점 $A$에서 $\operatorname{dot}(n, A) = k$이고, 직선 (3)에 의해 $d = in$은 $\ell$의 방향이다. 꼴 (4)의 (iii)에 의해 $\operatorname{crs}(in, Z - A) = -\operatorname{dot}(n, Z - A) = k - \operatorname{dot}(n, Z)$이므로 뒤의 문장이 나온다.

(i) 실수는 양수이거나 음수이거나 $0$이고 둘이 함께 성립하지 않으며, $\operatorname{sa}(A, B, Z) = 0$인 점 $Z$ 전체는 (3)의 증명에서 보았듯 직선 $AB$, 곧 $\ell$이다. 꼴 (5)의 증명에서처럼 $\operatorname{crs}(d, id) = -\operatorname{crs}(id, d) = \operatorname{dot}(d, d) = |d|^2 > 0$이므로 $A + id$는 한 쪽에, $A - id$는 다른 쪽에 있다.

**6의 증명.** $\ell$의 서로 다른 두 점 $A$, $B$를 잡고 $p$, $q$를 진술과 같이 둔다. 둘 다 $0$이 아니다. 선분 $ZW$의 점은 $X = Z + t(W - Z)$, $0 \le t \le 1$이고, (4)에 의해
$$
\operatorname{sa}(A, B, X) = (1 - t)p + tq
$$
이다. $p$와 $q$의 부호가 같으면, $1 - t$와 $t$는 $0$ 이상이고 함께 $0$이 되지 않으므로 이 값도 같은 부호이고 $0$이 아니다. 곧 선분 $ZW$는 $\ell$과 만나지 않는다. $p$와 $q$의 부호가 다르면 $p - q$는 $0$이 아니고 $p$와 부호가 같으며 $|p - q| = |p| + |q| > |p|$이다. 식의 값이 $0$인 것은 $t = p/(p - q)$일 때뿐이고 이 $t$는 $0 < t < 1$을 만족한다. 곧 만나는 점은 정확히 하나이고 $Z$와 $W$ 사이에 있다($Z \ne W$이므로). 두 경우를 합치면 첫 문장도 나온다. $Z = W$이면 $p = q$이므로 같은 쪽이고, 선분은 $\ell$ 밖의 점 하나이다.

**7의 증명.** 방향이 $d$이면 $X = A + t(Z - A)$에서 $\operatorname{crs}(d, X - A) = t\operatorname{crs}(d, Z - A)$이다. 반직선 $AZ$의 $A$가 아닌 점은 $t > 0$일 때의 점이고 맞은편 반직선의 $A$가 아닌 점은 $t < 0$일 때의 점이다. (5)의 (ii)를 쓴다.

**8의 증명.** $\ell$의 서로 다른 두 점 $A$, $B$를 $H = \{Z : \operatorname{sa}(A, B, Z) > 0\}$이 되도록 잡는다(아니면 둘을 맞바꾼다). (6)의 증명과 같이 선분 $ZW$의 점에서 값은 $(1 - t)p + tq$이다. $p > 0$이고 $q > 0$이면 모든 $t$에서 양수이다. $p > 0$이고 $q = 0$이면 $t < 1$에서 양수이다. $p \ge 0$이고 $q \ge 0$이면 모든 $t$에서 $0$ 이상이다.
:::

## 예시와 반례

:::example[세 점 0, 14, 5 + 12i]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $\operatorname{sa}(A, B, C) = \tfrac{1}{2}\operatorname{crs}(14, 5 + 12i) = 84$이고, 두 점을 맞바꾼 $\operatorname{sa}(B, A, C)$는 $-84$입니다. $P = 6 + 4i$로 (2)를 확인해 봅시다. $2\operatorname{sa}(P, A, B)$, $2\operatorname{sa}(P, B, C)$, $2\operatorname{sa}(P, C, A)$는 차례로
$$
\begin{aligned}
&\operatorname{crs}(-6 - 4i,\ 8 - 4i) \\
&\quad = 24 + 32 = 56, \\
&\operatorname{crs}(8 - 4i,\ -1 + 8i) \\
&\quad = 64 - 4 = 60, \\
&\operatorname{crs}(-1 + 8i,\ -6 - 4i) \\
&\quad = 4 + 48 = 52
\end{aligned}
$$
이고 $56 + 60 + 52 = 168 = 2 \cdot 84$입니다.
:::

:::example[점 P 가 바깥에 있을 때]
같은 $A$, $B$, $C$에서 $P = -4i$로 잡으면 $\operatorname{sa}(P, A, B) = \tfrac{1}{2}\operatorname{crs}(4i, 14 + 4i) = -28$입니다. 나머지 둘은 $\operatorname{sa}(P, B, C) = \tfrac{1}{2}\operatorname{crs}(14 + 4i, 5 + 16i) = 102$, $\operatorname{sa}(P, C, A) = \tfrac{1}{2}\operatorname{crs}(5 + 16i, 4i) = 10$입니다. 합은 $-28 + 102 + 10 = 84$로 역시 맞습니다.
:::

:::example[선분이 직선을 건너는 점]
$\ell$을 직선 $4x + 3y = 56$, 곧 $14$와 $5 + 12i$를 지나는 직선이라 합시다. $Z = 0$에서 $4x + 3y = 0 < 56$이고 $W = 14 + 12i$에서 $4x + 3y = 92 > 56$이므로 (5)의 (ii)에 의해 두 점은 다른 쪽에 있습니다. 선분 $ZW$의 점 $t(14 + 12i)$에서 $92t = 56$인 것은 $t = \tfrac{14}{23}$일 때이고, 만나는 점은 $\tfrac{14}{23}(14 + 12i)$입니다.
:::

:::counterexample[직선 위의 점에는 쪽이 없다]
$\ell$이 가로축 $\{Z : \operatorname{Im} Z = 0\}$이면 $Z = i$와 $W = 0$을 잇는 선분은 $\ell$과 $0$에서 만나지만 둘은 "다른 쪽"이 아닙니다. $W$가 직선 위에 있어 어느 쪽에도 속하지 않기 때문입니다. (6)에서 $Z$와 $W$가 모두 직선 위에 있지 않다는 가정을 확인하지 않으면 잘못된 결론을 얻습니다.
:::

:::counterexample[선분 대신 직선으로 읽은 (6)]
(6)은 선분에 관한 말입니다. 가로축의 같은 쪽에 있는 두 점 $i$와 $1 + 2i$를 잇는 선분은 가로축과 만나지 않지만, 두 점을 지나는 직선은 $-1$에서 가로축과 만납니다.
:::

## 확인 질문

:::check[$\operatorname{sa}(A, B, C) > 0$이면 $C$는 직선 $AB$에 대하여, $A$는 직선 $BC$에 대하여 어떤 부호의 쪽에 있는가?]
$\operatorname{sa}(A, B, C) > 0$이고 (1)에 의해 $\operatorname{sa}(B, C, A)$도 같은 양수입니다. 그러므로 $C$는 $\operatorname{sa}(A, B, Z) > 0$인 쪽에, $A$는 $\operatorname{sa}(B, C, Z) > 0$인 쪽에 있습니다. 이때 세 점을 순서대로 돌면 나머지 한 점이 늘 왼쪽에 보인다는 말입니다.
:::

:::check[점 $D$가 $A$와 $B$ 사이에 있고 $C$가 직선 $AB$ 위에 있지 않으면, $A$와 $B$는 직선 $CD$의 같은 쪽에 있는가?]
다른 쪽에 있습니다. $D = A + t(B - A)$, $0 < t < 1$이면 (4)에 의해 $\operatorname{sa}(A, D, C)$와 $\operatorname{sa}(D, B, C)$는 $\operatorname{sa}(A, B, C)$와 부호가 같습니다. (1)로 자리를 돌리면 $\operatorname{sa}(D, C, A)$와 $\operatorname{sa}(D, C, B)$의 부호는 서로 반대입니다. 선분 $AB$가 직선 $CD$와 $D$에서 만난다는 것과 (6)으로도 알 수 있습니다.
:::
