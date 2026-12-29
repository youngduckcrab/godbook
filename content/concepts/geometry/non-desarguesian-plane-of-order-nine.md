---
title: 위수 9인 비데자르그 평면
title_en: A Non-Desarguesian Plane of Order Nine
aliases: [데자르그 정리가 성립하지 않는 평면, 체에서 오지 않는 사영평면, non-desarguesian plane, non-Desarguesian plane of order 9, plane not coming from a field]
kind: theorem
field: geometry
msc: ["51E15", "51A35"]
level: undergrad
summary: 원소가 9개인 체의 곱셈을 조금 바꾸어 위수 9인 아핀평면과 사영평면을 만든다. 이 평면에서는 데자르그 정리가 성립하지 않으므로, 체 위의 평면에서 점의 이름을 바꾸어 얻을 수 없다.
proof: full
requires: [set-operations, number-of-elements-is-unique, injective-surjective-bijective, finite-field-examples, field, frobenius-map, squares-in-a-finite-field, order-of-a-finite-field, vector-space-over-a-field, span-and-independence-over-a-field, finite-projective-plane, projective-plane-over-a-field, lines-in-the-projective-plane, desargues-theorem, finite-affine-plane, affine-and-projective-planes]
sources:
  - ref: browne-dougherty-o-cathain-segre-theorem
    loc: "머리말의 Definition 2와 그 뒤의 문단, p.3; 2절의 첫 문단, p.7"
    checked: original
    note: "체나 나눗셈환 위의 3차원 벡터공간에서 얻는 사영평면을 데자르그 평면이라 하고, 그렇지 않은 유한 사영평면이 있으며 가장 작은 것은 점이 91 = 9² + 9 + 1 개라고 적는다. 그런 평면 가운데 일부는 quasi-field 에서 만든다고 적지만 구성은 적지 않는다. 2절은 그런 평면에서 데자르그 정리의 결론이 보통 성립하지 않는다고 적는다. (3)과 (5)는 한 평면에서 그것을 확인한 것이다. 이 항목의 곱 x∘m 과 (3)의 여섯 점은 이 글에 나오지 않는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
$K$가 원소가 $9$개인 [[field|체]]이고 $i \in K$가 $i^2 = -1$을 만족한다고 하자. [[finite-field-examples|유한체의 예]]의 (1)에 의해 이런 $K$와 $i$가 있고, $K$의 원소는 $a, b \in \{0, 1, 2\}$인 $a + bi$로 정확히 한 가지로 쓰이며, $K$에서 $3 = 0$이고 $2 = -1$이다. $Q = \{0, 1, -1, i, -i\}$라 하자.

**바꾼 곱.** $x, m \in K$에 대하여
$$
x \circ m =
\begin{cases}
xm & (m \in Q) \\
x^3m & (m \notin Q)
\end{cases}
$$
으로 정한다. 유한 아핀평면, 평행, 평행류는 [[finite-affine-plane|유한 아핀평면]]의 것이다. $X = K^2$이라 하고, $c \in K$마다 $\{(c, y) : y \in K\}$를, $m, b \in K$마다
$$
\ell_{m,b} = \{(x, x \circ m + b) : x \in K\}
$$
를 원소로 하는 집합을 $\mathcal{L}$이라 하자. 다음이 성립한다.

1. (바꾼 곱의 성질) $Q$는 $K$의 제곱인 원소 전체의 집합이다. 모든 $x, y, m \in K$에서 $(x + y) \circ m = x \circ m + y \circ m$이고 $(-x) \circ m = -(x \circ m)$이다. $u \in K$이고 $u \ne 0$이면 $m$을 $u \circ m$으로 보내는 함수 $K \to K$는 전단사이다.
2. (아핀평면) $(X, \mathcal{L})$은 위수 $9$인 유한 아핀평면이다. 평행류는 $\{(c, y) : y \in K\}$ 꼴의 직선 전체와, $m \in K$마다 $\ell_{m,b}$($b \in K$) 전체이다.
3. (세 쌍 가운데 둘만 평행한 두 삼각형) $(X, \mathcal{L})$에서
   $$
   \begin{aligned}
   A &= (1, 0), & A' &= (i, 0), \\
   B &= (0, 2), & B' &= (0, 2i), \\
   C &= (i, i), & C' &= (1 + i, 1 + i)
   \end{aligned}
   $$
   와 $O = (0, 0)$을 잡자. 직선 $AA'$, $BB'$, $CC'$은 서로 다르고 모두 $O$를 지난다. 직선 $AB$와 $A'B'$은 평행하고 직선 $AC$와 $A'C'$은 평행하지만, 직선 $BC$와 $B'C'$은 평행하지 않다.
4. (체 위의 평면에서는 셋 다 평행하다) $F$가 유한체이고 $F^2$을 유한 아핀평면의 (5)의 아핀평면으로 보자. $O, A, B, C, A', B', C' \in F^2$이고, 서로 다른 세 직선이 $O$를 지나며 차례로 $A$와 $A'$, $B$와 $B'$, $C$와 $C'$을 지나고, $A, B, C, A', B', C'$이 모두 $O$와 다르다고 하자. 직선 $AB$와 $A'B'$이 평행하고 직선 $AC$와 $A'C'$이 평행하면 직선 $BC$와 $B'C'$도 평행하다. 따라서 직선 전체를 직선 전체로 옮기는 전단사 $X \to F^2$은 어떤 유한체 $F$에 대해서도 없다.
5. (사영평면) $(X, \mathcal{L})$의 평행류마다 무한원점을 하나씩 더해 [[affine-and-projective-planes|아핀평면과 사영평면]]의 (2)로 얻은 $(Y, \mathcal{M})$은 위수 $9$인 [[finite-projective-plane|유한 사영평면]]이다. 어떤 체 $F$에 대해서도, $\mathcal{M}$의 원소를 $\mathbb{P}^2(F)$의 직선으로 옮기는 전단사 $Y \to \mathbb{P}^2(F)$는 없다.
:::

:::english
Let $K$ be a field with $9$ elements and let $i \in K$ satisfy $i^2 = -1$. Every element of $K$ is $a + bi$ for exactly one choice of $a, b \in \{0, 1, 2\}$, and $3 = 0$ and $2 = -1$ in $K$. Let $Q = \{0, 1, -1, i, -i\}$.

**The modified product.** For $x, m \in K$ let $x \circ m = xm$ if $m \in Q$ and $x \circ m = x^3m$ if $m \notin Q$. Let $X = K^2$, and let $\mathcal{L}$ be the set whose elements are the sets $\{(c, y) : y \in K\}$ for $c \in K$ and the sets $\ell_{m,b} = \{(x, x \circ m + b) : x \in K\}$ for $m, b \in K$. The following hold.

1. (Properties of the modified product) $Q$ is the set of all squares in $K$. For all $x, y, m \in K$ we have $(x + y) \circ m = x \circ m + y \circ m$ and $(-x) \circ m = -(x \circ m)$. If $u \in K$ and $u \ne 0$, the map $K \to K$ sending $m$ to $u \circ m$ is bijective.
2. (An affine plane) $(X, \mathcal{L})$ is a finite affine plane of order $9$. Its parallel classes are the set of all lines of the form $\{(c, y) : y \in K\}$ and, for each $m \in K$, the set of all $\ell_{m,b}$ with $b \in K$.
3. (Two triangles with only two of three pairs parallel) In $(X, \mathcal{L})$ take $O = (0, 0)$, $A = (1, 0)$, $B = (0, 2)$, $C = (i, i)$, $A' = (i, 0)$, $B' = (0, 2i)$ and $C' = (1 + i, 1 + i)$. The lines $AA'$, $BB'$, $CC'$ are distinct and all pass through $O$. The lines $AB$ and $A'B'$ are parallel and the lines $AC$ and $A'C'$ are parallel, but the lines $BC$ and $B'C'$ are not parallel.
4. (Over a field all three pairs are parallel) Let $F$ be a finite field and regard $F^2$ as the affine plane of (5) of the item on finite affine planes. Let $O, A, B, C, A', B', C' \in F^2$, and suppose that three distinct lines through $O$ contain $A$ and $A'$, $B$ and $B'$, $C$ and $C'$ respectively, and that $A, B, C, A', B', C'$ are all different from $O$. If the lines $AB$ and $A'B'$ are parallel and the lines $AC$ and $A'C'$ are parallel, then the lines $BC$ and $B'C'$ are parallel. Hence for no finite field $F$ is there a bijection $X \to F^2$ carrying the set of all lines onto the set of all lines.
5. (A projective plane) The pair $(Y, \mathcal{M})$ obtained from $(X, \mathcal{L})$ by adding one point at infinity to each parallel class is a finite projective plane of order $9$. For no field $F$ is there a bijection $Y \to \mathbb{P}^2(F)$ carrying every element of $\mathcal{M}$ to a line of $\mathbb{P}^2(F)$.
:::

## 직관

체 위의 평면에서 기울기 $m$인 직선은 $y = mx + b$입니다. 이 식으로 아핀평면을 만들 때 곱셈에 관해 실제로 쓴 것은 많지 않습니다. $x$에 관한 분배법칙과, 첫 좌표의 차 $u$가 $0$이 아니고 둘째 좌표의 차 $w$가 주어졌을 때 $u$에 곱해 $w$가 되는 기울기가 꼭 하나 있다는 것이 전부입니다. 그러니 이 두 성질을 지키면서 곱셈을 바꾸면 새로운 평면을 얻을 수 있습니다.

여기서는 기울기가 제곱이 아닐 때 $x$를 $x^3$으로 바꾸어 곱합니다. $3 = 0$인 체에서는 $(x + y)^3 = x^3 + y^3$이므로 좌표의 차로 계산하는 방법이 그대로 통합니다. 직선 $90$개 가운데 $54$개는 원래의 직선이고, 나머지 $36$개는 같은 점들을 다르게 꿴 것입니다.

그 대가로 닮음이 깨집니다. 체 위의 평면에서는 원점을 중심으로 모든 점을 같은 비율로 늘이면 직선이 평행한 직선으로 갑니다. 두 삼각형이 원점을 중심으로 마주 보고 두 쌍의 변이 평행하면, 한 삼각형은 다른 삼각형을 늘인 것이라 셋째 쌍도 평행합니다. 이것이 [[desargues-theorem|데자르그 정리]]의 세 교점이 무한원직선에 놓인 경우입니다. 바꾼 곱으로 만든 평면에서는 늘이는 비율이 기울기에 따라 다르게 작용해 셋째 쌍이 어긋납니다.

## 증명

:::idea
두 점을 지나는 직선은 $u \circ m = w$를 $m$에 대해 푸는 것으로 정해진다. 데자르그 정리의 결론이 깨지는 것은 여섯 점의 좌표를 식에 넣어 확인하고, 체 위의 평면에서는 벡터의 일차독립으로 셋째 평행을 증명한다.
:::

:::hint
$m \in Q$, $m' \notin Q$이고 $um = u^3m'$이면 $m = u^2m'$입니다. $u^2m'$은 제곱인 원소일 수 있습니까?
:::

:::hint
(4)에서 $a = A - O$, $b = B - O$는 일차독립이고 $A' - O = \alpha a$, $B' - O = \beta b$입니다. $AB$와 $A'B'$이 평행하면 $\alpha$와 $\beta$는 어떤 관계입니까?
:::

:::proof
$i^2 = -1$이므로 $i^3 = -i$이고, $(1 + i)(1 - i) = 1 - i^2 = 2 = -1$이다.

**(1)의 증명.** $1 = 1^2$, $-1 = i^2$이고
$$
\begin{aligned}
(1 + i)^2 &= 2i = -i, \\
(1 - i)^2 &= -2i = i
\end{aligned}
$$
이므로 $Q$의 원소는 모두 제곱인 원소이다. $K$의 표수는 $3$이고 $9 = 2 \cdot 4 + 1$이므로 [[squares-in-a-finite-field|유한체의 제곱인 원소]]의 (1)에 의해 $0$이 아닌 제곱인 원소는 $4$개이다. 따라서 $Q$는 제곱인 원소 전체의 집합이다.

$m \in Q$이면 분배법칙에서, $m \notin Q$이면 [[frobenius-map|프로베니우스 사상]]의 (1)의 $(x + y)^3 = x^3 + y^3$에서 $(x + y) \circ m = x \circ m + y \circ m$이다. $(-x)^3 = -x^3$이므로 $(-x) \circ m = -(x \circ m)$이다.

$u \ne 0$이고 $u \circ m = u \circ m'$이라 하자. $m$과 $m'$이 둘 다 $Q$에 속하면 $um = um'$이고, 둘 다 속하지 않으면 $u^3m = u^3m'$이므로 $m = m'$이다. 하나만 속한다고 하고, 자리를 바꾸어 $m \in Q$, $m' \notin Q$라 하자. $um = u^3m'$이므로 $m = u^2m'$이다. $m' \ne 0$이고, 유한체의 제곱인 원소의 (3)에 의해 $m'$에 $0$이 아닌 원소의 제곱을 곱해도 제곱인 원소가 되지 않는다. 이것은 $m \in Q$에 어긋난다. 따라서 이 함수는 단사이고, 원소가 $9$개인 집합에서 자신으로 가는 단사이므로 전단사이다.

**(2)의 증명.** $|X| = 81 = 9^2$이고 직선마다 점이 $9$개이다. $(x_1, y_1)$과 $(x_2, y_2)$가 서로 다른 두 점이라 하자. $x_1 = x_2$이면 $y_1 \ne y_2$이고, $\ell_{m,b}$는 첫 좌표가 $x_1$인 점을 하나만 가지므로 두 점을 함께 지나는 직선은 $c = x_1$인 것 하나이다. $x_1 \ne x_2$이면 $\{(c, y) : y \in K\}$는 두 점을 함께 지나지 않는다. $\ell_{m,b}$가 두 점을 지나는 것은 정확히 $y_1 = x_1 \circ m + b$이고 $y_2 = x_2 \circ m + b$일 때이고, (1)에 의해 이것은
$$
\begin{aligned}
(x_1 - x_2) \circ m &= y_1 - y_2, \\
b &= y_1 - x_1 \circ m
\end{aligned}
$$
과 같다. (1)에 의해 첫 식을 만족하는 $m$이 하나 있고, 그 $m$에 대하여 $b$가 하나로 정해진다. 따라서 $(X, \mathcal{L})$은 위수 $9$인 유한 아핀평면이다.

$c$가 다른 두 직선 $\{(c, y) : y \in K\}$는 만나지 않고, $m$이 같고 $b$가 다른 두 직선 $\ell_{m,b}$도 만나지 않는다. 그러므로 진술에 적은 $1 + 9$개의 집합은 저마다 서로 평행한 직선 $9$개로 되어 있고, 합하면 $\mathcal{L}$ 전체이다. 유한 아핀평면의 (4)에 의해 평행류의 직선은 $9$개이므로 이 집합들이 저마다 하나의 평행류이고, 평행류는 $10$개이므로 이것이 전부이며 서로 다르다.

**(3)의 증명.** $1, 2i \in Q$이고 $1 + i$, $2 + i$는 $Q$에 속하지 않는다. $x \circ 0 = 0$, $x \circ 1 = x$이므로 $A$, $A'$, $O$는 $\ell_{0,0}$ 위에, $C$, $C'$, $O$는 $\ell_{1,0}$ 위에 있다. $B$, $B'$, $O$는 첫 좌표가 $0$인 직선 위에 있다. 이 세 직선은 평행류가 다르므로 서로 다르다. 나머지 여섯 직선은 다음 표와 같다. 두 점의 첫 좌표를 $x \circ m + b$에 넣은 값이 둘째 좌표와 같음을 확인하면 된다.

| 직선 | $m$ | $b$ | 확인 |
|---|---|---|---|
| $AB$ | $1$ | $2$ | $1 + 2 = 0$, $0 + 2 = 2$ |
| $A'B'$ | $1$ | $2i$ | $i + 2i = 0$, $0 + 2i = 2i$ |
| $AC$ | $1 + i$ | $2 + 2i$ | $(1 + i) + (2 + 2i) = 0$, $i^3(1 + i) + (2 + 2i) = (1 - i) + (2 + 2i) = i$ |
| $A'C'$ | $1 + i$ | $2 + i$ | $(1 - i) + (2 + i) = 0$, $(1 + i)^3(1 + i) + (2 + i) = 2 + (2 + i) = 1 + i$ |
| $BC$ | $2 + i$ | $2$ | $0 + 2 = 2$, $i^3(2 + i) + 2 = (1 - 2i) + 2 = i$ |
| $B'C'$ | $2i$ | $2i$ | $0 + 2i = 2i$, $(1 + i) \cdot 2i + 2i = (2i - 2) + 2i = 1 + i$ |

여기서 $(1 + i)^3(1 + i) = \bigl((1 + i)^2\bigr)^2 = (-i)^2 = -1 = 2$를 썼다. (2)에 의해 직선이 평행한 것은 $m$이 같은 것과 같으므로 $AB$와 $A'B'$, $AC$와 $A'C'$은 평행하고, $2 + i \ne 2i$이므로 $BC$와 $B'C'$은 평행하지 않다.

**(4)의 증명.** $F^2$의 직선 $\{(c, y) : y \in F\}$ 위의 서로 다른 두 점의 차는 $(0, 1)$의 $0$이 아닌 상수배이고, 기울기가 $m$인 직선 위의 서로 다른 두 점의 차는 $(1, m)$의 $0$이 아닌 상수배이다. 벡터 $(0, 1)$과 $(1, m)$($m \in F$)은 어느 둘도 서로의 상수배가 아니므로, 유한 아핀평면의 (5)에 의해 $P \ne Q$, $P' \ne Q'$일 때 직선 $PQ$와 $P'Q'$이 평행한 것은 정확히 $Q' - P'$이 $Q - P$의 $0$이 아닌 상수배일 때이다.

$a = A - O$, $b = B - O$, $c = C - O$라 하자. 세 직선 $OA$, $OB$, $OC$는 $O$를 함께 지나고 서로 다르므로 평행하지 않고, 따라서 $a$, $b$, $c$는 모두 $0$이 아니며 어느 둘도 서로의 상수배가 아니다. 곧 어느 둘도 일차독립이다. $A'$은 직선 $OA$ 위에 있고 $O$와 다르므로 $A' - O = \alpha a$인 $\alpha \ne 0$이 있고, 마찬가지로 $B' - O = \beta b$, $C' - O = \gamma c$인 $\beta, \gamma \ne 0$이 있다. $AB$와 $A'B'$이 평행하므로 $\beta b - \alpha a = t(b - a)$인 $t \in F$가 있고, $a$, $b$가 일차독립이므로 $\alpha = t = \beta$이다. 직선 $AC$와 $A'C'$에 $a$, $c$로 같은 계산을 하면 $\alpha = \gamma$이다. 그러므로 $C' - B' = \gamma c - \beta b = \alpha(c - b)$이고 $BC$와 $B'C'$은 평행하다.

직선 전체를 직선 전체로 옮기는 전단사 $\psi : X \to F^2$이 있다고 하자. $\psi$는 만나지 않는 직선을 만나지 않는 직선으로 옮기고 만나는 직선을 만나는 직선으로 옮기므로 평행한지 아닌지를 바꾸지 않는다. (3)의 일곱 점을 $\psi$로 옮기면 방금 증명한 것의 가정을 만족하지만 결론을 만족하지 않으므로 모순이다.

**(5)의 증명.** $(Y, \mathcal{M})$이 위수 $9$인 유한 사영평면이라는 것은 아핀평면과 사영평면의 (2)이다. $\psi : Y \to \mathbb{P}^2(F)$가 $\mathcal{M}$의 원소를 직선으로 옮기는 전단사라 하자. (3)의 일곱 점의 $\psi$에 의한 상에 데자르그 정리의 (1)을 쓰자. $A$, $B$, $C$의 상을 차례로 $A_1$, $A_2$, $A_3$으로, $A'$, $B'$, $C'$의 상을 $B_1$, $B_2$, $B_3$으로, $O$의 상을 그 정리의 $O$로 둔다. $Y$에서 세 점이 $\mathcal{M}$의 한 원소에 속하면 상도 한 직선 위에 있다. 거꾸로 서로 다른 두 점의 상을 지나는 직선은 그 두 점을 지나는 $\mathcal{M}$의 원소의 상 하나뿐이므로, 세 점의 상이 한 직선 위에 있으면 세 점은 $\mathcal{M}$의 한 원소에 속한다. $\psi$가 전단사이므로 $\mathcal{M}$의 서로 다른 원소의 상은 서로 다른 직선이고, 두 원소의 교점은 두 직선의 교점으로 간다.

가정을 확인하자. $AB$의 식에 $x = i$를 넣으면 $i + 2 \ne i$이므로 $A$, $B$, $C$는 한 직선 위에 있지 않다. $A'$, $B'$, $C'$은 서로 다르고, $A \ne A'$, $B \ne B'$, $C \ne C'$이며, $O$는 여섯 점과 다르다. 표에서 $m$이나 $b$가 다르므로 $AB$와 $A'B'$, $AC$와 $A'C'$, $BC$와 $B'C'$은 서로 다른 직선이고, 무한원점을 더한 뒤에도 그렇다. 세 직선 $AA'$, $BB'$, $CC'$은 $O$를 지난다. 따라서 데자르그 정리의 (1)에 의해 세 쌍의 교점의 상은 서로 다르고 한 직선 위에 있으며, 세 교점은 $\mathcal{M}$의 한 원소에 속한다. $AB$와 $A'B'$은 평행하므로 교점이 무한원점이고, $AC$와 $A'C'$의 교점도 무한원점이다. 두 교점은 서로 다르므로 둘을 지나는 $\mathcal{M}$의 원소는 무한원직선이다. 그런데 $BC$와 $B'C'$은 평행하지 않아 $X$의 점에서 만나므로 그 교점은 무한원직선에 속하지 않는다. 이것은 모순이다.
:::

## 예시와 반례

:::example[어긋난 셋째 쌍의 교점]
(3)의 직선 $BC$와 $B'C'$은 $(2 + i, 1)$에서 만납니다. $BC$의 식에 $x = 2 + i$를 넣으면 $(2 + i)^3(2 + i) + 2$입니다. $(2 + i)^2 = 4 + 4i + i^2 = 3 + 4i = i$이므로 $(2 + i)^4 = i^2 = 2$이고 값은 $2 + 2 = 1$입니다. $B'C'$의 식에 넣으면 $(2 + i) \cdot 2i + 2i = 4i - 2 + 2i = 6i - 2 = 1$입니다.
:::

:::example[바꾼 곱에서 순서를 바꾸면]
$m = 1 + i$와 $x = i$에서 $i \circ (1 + i) = i^3(1 + i) = 1 - i$이고 $(1 + i) \circ i = (1 + i)i = -1 + i$입니다. 두 값이 다르므로 바꾼 곱은 교환법칙을 만족하지 않습니다. $m$에 관한 분배법칙도 성립하지 않습니다. $i \circ 1 + i \circ i = i - 1$이고 $i \circ (1 + i) = 1 - i$이기 때문입니다. (1)의 분배법칙은 $x$ 쪽에서만 성립합니다.
:::

:::counterexample[체의 곱을 그대로 쓰면]
같은 일곱 점을 $K$의 곱으로 만든 평면 $K^2$에서 봅시다. $AB$와 $A'B'$의 기울기는 모두 $1$입니다. 그러나 $C - A = (i - 1, i)$이고 $C' - A' = (1, 1 + i)$입니다. $AC$의 기울기는 $i(i - 1)^{-1}$이고, $(i - 1)(1 + i) = i^2 - 1 = -2 = 1$이므로 이것은 $i(1 + i) = i - 1$입니다. $A'C'$의 기울기는 $1 + i$이므로 두 직선은 평행하지 않습니다. (4)의 가정이 깨지므로 이 점들은 (4)의 반례가 되지 않습니다.
:::

## 확인 질문

:::check[두 점 $(0, 0)$과 $(1 + i, 1)$을 지나는 $\mathcal{L}$의 직선을 구하세요.]
$b = 0$이고 $(1 + i) \circ m = 1$인 $m$을 찾습니다. $m \in Q$이면 $m = (1 + i)^{-1}$입니다. $(1 + i)(1 - i) = -1$이므로 이 값은 $-(1 - i) = i - 1$이고 $Q$에 속하지 않습니다. $m \notin Q$이면 $(1 + i)^3m = 1$입니다. $(1 + i)^4 = -1$이므로 $m = -(1 + i)$이고, 이것은 $Q$에 속하지 않습니다. 따라서 직선은 $\ell_{m,0}$, $m = -1 - i$입니다.
:::

:::check[(1)의 전단사의 증명에서 $Q$가 제곱인 원소의 집합이라는 것은 어디에 쓰였습니까?]
$m \in Q$와 $m' \notin Q$가 $m = u^2m'$일 수 없다는 데 쓰였습니다. $0$이 아닌 제곱 $u^2$을 곱해도 제곱인지 아닌지가 바뀌지 않기 때문입니다. $Q$ 대신 이 성질이 없는 집합을 쓰면, 두 점을 지나는 직선이 없거나 둘 이상인 경우가 생길 수 있습니다.
:::
