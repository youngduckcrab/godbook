---
title: 베주 정리의 예
title_en: Examples for Bézout's Theorem
aliases: [베주 정리로 교점 세기, 두 원의 교점, 두 원이 지나는 무한원점, examples of Bezout theorem, circles meet at infinity]
kind: proposition
field: algebraic-geometry
msc: ["14H50", "14N05"]
level: undergrad
summary: 베주 정리와 베주 부등식을 여러 쌍의 곡선에서 확인한다. 서로 다른 mn 개의 점에서 만나는 두 곡선을 아무 차수로 만들고, 두 원이 늘 두 무한원점에서 만나므로 좌표평면에서는 두 번만 만난다는 것을 보이고, 실수와 유한체에서 합이 모자라는 예와 모자라지 않는 예를 든다.
requires: [field, complex-field, finite-integral-domain-is-a-field, plane-algebraic-curve, lines-in-the-projective-plane, projective-plane-over-a-field, intersection-multiplicity, properties-of-intersection-multiplicity, line-and-plane-curve, binary-forms, intersection-multiplicity-examples, bezout-inequality, bezout-theorem, consequences-of-bezout-theorem]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "2.1절 The Power of Projective Space, p.9"
    checked: original
    note: "출처는 실사영평면에서 직선 y − 2z = 0 이 원 x² + y² − z² = 0 과 만나지 않는다는 예와, 중심이 같은 두 원 x² + y² − z² = 0, x² + y² − 4z² 이 두 점에서 중복도 2 로 만난다는 예를 든다. (3)의 c = 2 인 경우와 (2)의 (ii)의 한 경우이다."
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "3.4절 Examples, p.7–8, Example 1"
    checked: original
    note: "출처는 두 삼차곡선 y²z = x³ 과 y²z = x²(x + z) 이 두 점에서 4 번과 5 번 만나고 4 + 5 = 3 × 3 임을 확인한다. (4)의 첫째 쌍이다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
곡선과 직선의 식은 [[plane-algebraic-curve|사영평면의 대수곡선]]의 것이고, $\mathsf{i}_P(F, G)$는 [[intersection-multiplicity|교점의 중복도]], 공통점은 [[bezout-inequality|베주 부등식]]의 것이다. (1), (2)의 (i)과 (ii), (3)–(5)에서 두 곡선에는 공통인수가 없다.

1. (서로 다른 $mn$개의 점) $k$가 [[field|체]]이고 $m, n \ge 1$이며 $a_1, \dots, a_m$과 $b_1, \dots, b_n$이 각각 $k$의 서로 다른 원소의 열이라 하자.
   $$
   \begin{aligned}
   F &= (X - a_1Z) \cdots (X - a_mZ), \\
   G &= (Y - b_1Z) \cdots (Y - b_nZ)
   \end{aligned}
   $$
   의 공통점은 $mn$개의 점 $[a_i : b_j : 1]$이 전부이고, 이 점들에서 교점의 중복도는 모두 $1$이다.
2. (두 원) $a, b, c, a', b', c' \in \mathbb{C}$이고 $c \ne 0$, $c' \ne 0$이며
   $$
   \begin{aligned}
   F &= (X - aZ)^2 + (Y - bZ)^2 \\
   &\quad - cZ^2, \\
   F' &= (X - a'Z)^2 + (Y - b'Z)^2 \\
   &\quad - c'Z^2
   \end{aligned}
   $$
   이라 하자. $J_1 = [1 : i : 0]$과 $J_2 = [1 : -i : 0]$은 $F$와 $F'$의 공통점이다.
   - (i) $(a' - a)^2 + (b' - b)^2 \ne 0$이면 $\mathsf{i}_{J_1}(F, F') = \mathsf{i}_{J_2}(F, F') = 1$이고, 무한원점이 아닌 공통점에서의 교점의 중복도의 합은 $2$이다. 따라서 무한원점이 아닌 공통점은 하나나 둘이다.
   - (ii) $a = a'$, $b = b'$이고 $c \ne c'$이면 공통점은 $J_1$과 $J_2$뿐이고 $\mathsf{i}_{J_1}(F, F') = \mathsf{i}_{J_2}(F, F') = 2$이다.
3. (직선과 원) $c$가 실수이고 $F = X^2 + Y^2 - Z^2$, $L = Y - cZ$라 하자. $\mathbb{C}$ 위에서 공통점은 $w^2 = 1 - c^2$인 $w \in \mathbb{C}$로 만든 $[w : c : 1]$이 전부이다. $c^2 \ne 1$이면 공통점은 둘이고 교점의 중복도는 각각 $1$이며, $c^2 = 1$이면 공통점은 $[0 : c : 1]$ 하나이고 교점의 중복도는 $2$이다. $\mathbb{P}^2(\mathbb{R})$의 공통점은 $c^2 < 1$이면 둘, $c^2 = 1$이면 하나이고, $c^2 > 1$이면 없다.
4. (아무 체에서나 합이 다 차는 두 쌍) $k$가 아무 체이고 $O = [0 : 0 : 1]$, $E_2 = [0 : 1 : 0]$이라 하자. 두 삼차곡선 $Y^2Z - X^3$과 $Y^2Z - X^3 - X^2Z$의 공통점은 $O$와 $E_2$이고 교점의 중복도의 합은 $4 + 5 = 9$이다. 두 이차곡선 $X^2 + Y^2 - YZ$와 $YZ - X^2$의 공통점은 $O$ 하나이고 거기서의 교점의 중복도는 $4$이다.
5. (원소가 둘인 체) $k$가 원소가 둘인 [[finite-integral-domain-is-a-field|체]] $\mathbb{Z}_2$이고 $F = X^2 + XY + Y^2$이라 하자. $F$와 $Z$의 공통점은 없고, 교점의 중복도의 합은 $0$으로 $mn = 2$보다 작다. $F$와 $X$의 공통점은 $[0 : 0 : 1]$ 하나이고 거기서의 교점의 중복도는 $2$이다.
:::

:::english
Curves and equations of lines are those of the entry on plane algebraic curves, $\mathsf{i}_P(F, G)$ is the intersection multiplicity, and common points are those of the entry on Bézout's inequality. The two curves in (1), in (2)(i) and (2)(ii), and in (3)–(5) have no common factor.

1. ($mn$ distinct points) Let $k$ be a field, $m, n \ge 1$, and let $a_1, \dots, a_m$ and $b_1, \dots, b_n$ each be a list of distinct elements of $k$. The common points of $F = (X - a_1Z) \cdots (X - a_mZ)$ and $G = (Y - b_1Z) \cdots (Y - b_nZ)$ are exactly the $mn$ points $[a_i : b_j : 1]$, and the intersection multiplicity at each of them is $1$.
2. (Two circles) Let $a, b, c, a', b', c' \in \mathbb{C}$ with $c \ne 0$ and $c' \ne 0$, and let $F = (X - aZ)^2 + (Y - bZ)^2 - cZ^2$ and $F' = (X - a'Z)^2 + (Y - b'Z)^2 - c'Z^2$. The points $J_1 = [1 : i : 0]$ and $J_2 = [1 : -i : 0]$ are common points of $F$ and $F'$.
   - (i) If $(a' - a)^2 + (b' - b)^2 \ne 0$, then $\mathsf{i}_{J_1}(F, F') = \mathsf{i}_{J_2}(F, F') = 1$, and the sum of the intersection multiplicities over the common points that are not at infinity is $2$. Hence there are one or two common points not at infinity.
   - (ii) If $a = a'$, $b = b'$ and $c \ne c'$, then $J_1$ and $J_2$ are the only common points, and $\mathsf{i}_{J_1}(F, F') = \mathsf{i}_{J_2}(F, F') = 2$.
3. (A line and a circle) Let $c$ be a real number, $F = X^2 + Y^2 - Z^2$ and $L = Y - cZ$. Over $\mathbb{C}$ the common points are exactly the points $[w : c : 1]$ with $w \in \mathbb{C}$, $w^2 = 1 - c^2$. If $c^2 \ne 1$ there are two, each with intersection multiplicity $1$; if $c^2 = 1$ the only one is $[0 : c : 1]$, with intersection multiplicity $2$. In $\mathbb{P}^2(\mathbb{R})$ there are two common points if $c^2 < 1$, one if $c^2 = 1$, and none if $c^2 > 1$.
4. (Two pairs with full sum over any field) Let $k$ be any field, $O = [0 : 0 : 1]$ and $E_2 = [0 : 1 : 0]$. The common points of the cubics $Y^2Z - X^3$ and $Y^2Z - X^3 - X^2Z$ are $O$ and $E_2$, and the sum of the intersection multiplicities is $4 + 5 = 9$. The only common point of the conics $X^2 + Y^2 - YZ$ and $YZ - X^2$ is $O$, where the intersection multiplicity is $4$.
5. (The field with two elements) Let $k = \mathbb{Z}_2$ and $F = X^2 + XY + Y^2$. There is no common point of $F$ and $Z$, and the sum of the intersection multiplicities is $0$, less than $mn = 2$. The only common point of $F$ and $X$ is $[0 : 0 : 1]$, where the intersection multiplicity is $2$.
:::

## 직관

두 이차곡선은 네 번 만나야 하는데, 두 원은 그림에서 많아야 두 점에서 만납니다. 나머지 두 번은 어디로 갔을까요. 원의 식의 가장 높은 차수의 부분은 언제나 $X^2 + Y^2$이므로, 무한원점을 보면 중심과 반지름은 사라지고 $X^2 + Y^2 = 0$만 남습니다. 이 식의 해 $[1 : i : 0]$과 $[1 : -i : 0]$을 모든 원이 지나갑니다. 네 번 가운데 두 번은 늘 여기서 쓰입니다.

중심이 같은 두 원은 좌표평면에서 만나지 않으므로 네 번이 모두 이 두 점에 모입니다. 그래서 두 점에서 두 번씩 만납니다.

합이 $mn$을 채우는지는 체에 따라 다릅니다. 직선을 위로 옮겨 원과 떨어뜨리면 실수에서는 교점이 사라지지만 복소수에서는 두 점이 그대로 있습니다. 유한체에서도 모자랄 수 있습니다. 반대로 (1)과 (4)처럼 공통점이 모두 그 체 안에 있으면 어느 체에서나 다 찹니다.

## 증명

:::idea
(1)은 점의 개수가 이미 $mn$이라는 것에서 나온다. (2)는 $F' - F$가 $Z$의 배수라는 것을 써서 이차곡선 하나를 두 직선으로 바꾼다. (3)과 (5)는 직선 위의 중복도이다.
:::

:::hint
두 원의 식을 빼면 $X^2$과 $Y^2$이 사라집니다. 남은 식은 어떤 두 일차식의 곱입니까?
:::

:::hint
$F$와 $F'$의 교점의 중복도를 $F$와 $F' - F$의 교점의 중복도로 바꾸고, 뒤의 것을 두 직선으로 나누어 구해 보세요.
:::

:::proof
"성질 항목"은 [[properties-of-intersection-multiplicity|교점의 중복도의 성질]]을 뜻한다. 그 항목의 (6)의 (i)에 의해 직선의 식 $L$과 곡선 $F$의 교점의 중복도는 그 직선 위에서의 $F$의 [[line-and-plane-curve|중복도]]이다.

**(1)** $F$의 기약인수는 $X - a_iZ$의 상수배이고 $G$의 기약인수는 $Y - b_jZ$의 상수배이므로 공통인수가 없다. $P = [x : y : z]$가 공통점이면 $x = a_iz$이고 $y = b_jz$인 $i$, $j$가 있다. $z = 0$이면 $x = y = 0$이 되므로 $z \ne 0$이고 $P = [a_i : b_j : 1]$이다. 거꾸로 이 점들은 공통점이고, [[projective-plane-over-a-field|체 위의 사영평면]]의 (3)의 (i)에 의해 서로 다른 $mn$개의 점이다. [[consequences-of-bezout-theorem|베주 정리의 따름정리]]의 (3)의 (i)에 의해 교점의 중복도는 모두 $1$이다.

**(2)** $F$와 $F'$에 $Z = 0$을 대입하면 모두 $X^2 + Y^2$이므로 $J_1$과 $J_2$는 공통점이고, 무한원점인 공통점은 이 둘뿐이다. 특히 $Z \nmid F$이다. 전개하면
$$
\begin{aligned}
F' - F &= ZL, \\
L &= -2(a' - a)X \\
&\quad - 2(b' - b)Y + \gamma Z
\end{aligned}
$$
이고 $\gamma = a'^2 + b'^2 - c' - a^2 - b^2 + c$이다. $X^2 + Y^2 = (X + iY)(X - iY)$의 $J_1$과 $J_2$에서의 [[binary-forms|중복도]]가 $1$이므로, 직선 $z = 0$ 위에서 $J_1$과 $J_2$에서의 $F$의 중복도는 $1$이다. 곧 $\mathsf{i}_{J_1}(Z, F) = \mathsf{i}_{J_2}(Z, F) = 1$이다.

(i) $J_1$과 $J_2$에서 $L$의 값은 각각 $-2((a' - a) + i(b' - b))$와 $-2((a' - a) - i(b' - b))$이고, 두 수의 곱은 $4((a' - a)^2 + (b' - b)^2) \ne 0$이다. 따라서 $L \ne 0$이고 $L(J_1) \ne 0$, $L(J_2) \ne 0$이다.

$F$와 $F'$에 공통인수가 없음을 보이자. 있으면 둘을 모두 나누는 기약원 $D$가 $F' - F = ZL$을 나누므로 $D$는 $Z$나 $L$의 상수배이다. $Z \nmid F$이므로 $D$는 $L$의 상수배이고 $L \mid F$이다. 직선 $L$은 직선 $z = 0$과 다르므로($L(J_1) \ne 0$이다) [[lines-in-the-projective-plane|사영평면의 직선]]의 (8)의 (i)에 의해 한 무한원점 $Q$를 지난다. $L \mid F$이므로 $Q$는 $F$ 위에 있고 $Q$는 $J_1$이거나 $J_2$이다. 이것은 $L(J_1) \ne 0$, $L(J_2) \ne 0$과 어긋난다.

$J$가 $J_1$이거나 $J_2$라 하자. 성질 항목의 (3), (4), (1)에 의해
$$
\begin{aligned}
&\mathsf{i}_J(F, F') \\
&\quad = \mathsf{i}_J(F, F' - F) \\
&\quad = \mathsf{i}_J(F, Z) + \mathsf{i}_J(F, L) \\
&\quad = 1 + 0
\end{aligned}
$$
이다. [[bezout-theorem|베주 정리]]의 (1)에 의해 모든 공통점에서의 합이 $4$이므로 나머지 공통점에서의 합은 $2$이다. 공통점에서의 교점의 중복도는 $1$ 이상이므로 나머지 공통점은 하나나 둘이다.

(ii) 이때 $F' - F = (c - c')Z^2$이다. $F$와 $F'$을 모두 나누는 기약원은 $Z$의 상수배일 수밖에 없는데 $Z \nmid F$이므로 공통인수가 없다. 공통점에서는 $Z = 0$이므로 공통점은 $J_1$과 $J_2$뿐이다. 성질 항목의 (3), (2), (4)에 의해 두 점에서 $\mathsf{i}_J(F, F') = \mathsf{i}_J(F, Z^2) = 2\,\mathsf{i}_J(F, Z) = 2$이다.

**(3)** $F$에 $Y = cZ$를 대입하면 $X^2 - (1 - c^2)Z^2 \ne 0$이므로 $L \nmid F$이고, $L$은 기약이므로 공통인수가 없다. 공통점 $[x : cz : z]$에서 $z = 0$이면 $x = 0$이 되므로 $z = 1$로 둘 수 있고, $x^2 = 1 - c^2$이다. $c^2 \ne 1$이면 $w^2 = 1 - c^2$인 $w \in \mathbb{C}$가 서로 다른 둘 있어 공통점이 $2 = mn$개이므로, 베주 정리의 따름정리의 (3)의 (i)에 의해 교점의 중복도는 각각 $1$이다. $c^2 = 1$이면 공통점은 $[0 : c : 1]$ 하나이고 베주 정리의 (1)에 의해 교점의 중복도는 $2$이다. $\mathbb{P}^2(\mathbb{R})$의 공통점은 같은 셈에서 $w$가 실수인 것이다. $w^2 = 1 - c^2$인 실수 $w$는 $c^2 < 1$이면 둘, $c^2 = 1$이면 하나이고, $c^2 > 1$이면 없다.

**(4)** [[intersection-multiplicity-examples|교점의 중복도 계산]]의 (3)과 (4)이다. 두 쌍에 공통인수가 없음을 확인하면 된다. $F = Y^2Z - X^3$과 $F - X^2Z$를 모두 나누는 기약원은 $X^2Z$를 나누므로 $X$나 $Z$의 상수배이고, $X \nmid F$, $Z \nmid F$이다. $YZ - X^2$과 $X^2 + Y^2 - YZ$를 모두 나누는 기약원은 두 식의 합 $Y^2$을 나누므로 $Y$의 상수배이고, $Y \nmid YZ - X^2$이다.

**(5)** $\mathbb{Z}_2$에서 $x^2 + xy + y^2$의 값은 $(x, y) = (1, 0)$, $(0, 1)$, $(1, 1)$에서 모두 $1$이고 $(0, 0)$에서만 $0$이다. 따라서 $F$ 위의 점은 $[0 : 0 : 1]$ 하나이다. 이 점은 직선 $z = 0$ 위에 없으므로 $F$와 $Z$의 공통점은 없다. $Z \nmid F$이므로 공통인수가 없다. $F$에 $X = 0$을 대입하면 $Y^2$이므로 $X \nmid F$이고 공통인수가 없다. 공통점은 $[0 : 0 : 1]$ 하나이며, 직선 $x = 0$ 위에서 이 점에서의 $F$의 중복도는 $Y^2$의 중복도 $2$이다.
:::

## 예시와 반례

:::example[두 원의 네 교점 모두 찾기]
$F = X^2 + Y^2 - Z^2$과 $F' = (X - Z)^2 + Y^2 - Z^2$이라 합시다. $F' - F = Z(Z - 2X)$입니다. 무한원점 $J_1$, $J_2$를 빼면 공통점은 $x = \frac{1}{2}$인 점이고 $y^2 = \frac{3}{4}$입니다. 네 점 모두에서 교점의 중복도가 $1$이고 합은 $4$입니다.

중심을 더 멀리 옮겨 $F' = (X - 3Z)^2 + Y^2 - Z^2$으로 두면 $x = \frac{3}{2}$이고 $y^2 = -\frac{5}{4}$입니다. 실수에서는 두 원이 떨어져 있어 만나지 않지만 복소수에서는 여전히 두 점이 있습니다. $F' = (X - 2Z)^2 + Y^2 - Z^2$이면 $x = 1$, $y = 0$인 한 점에서 두 번 만납니다. 두 원이 접하는 경우입니다.
:::

:::counterexample[중심의 차의 제곱의 합이 $0$인 두 복소 원]
(2)의 (i)에서 가정을 빼면 결론이 깨집니다. $F = X^2 + Y^2 - Z^2$과 $F' = (X - Z)^2 + (Y - iZ)^2 - Z^2$이라 합시다. $1^2 + i^2 = 0$이고 $F' - F = -2Z(X + iY)$입니다. $J_1 = [1 : i : 0]$에서는 $1 + i \cdot i = 0$이라서 $X + iY$도 $0$이 되고, 교점의 중복도가 $\mathsf{i}_{J_1}(F, Z) + \mathsf{i}_{J_1}(F, X + iY) \ge 2$입니다. 실제로 $X + iY = 0$이면 $F = -Z^2$이므로 둘째 항은 $2$이고 $\mathsf{i}_{J_1}(F, F') = 3$입니다. $\mathsf{i}_{J_2}(F, F') = 1$이므로 합 $4$가 모두 무한원점에서 쓰이고, 좌표평면에는 공통점이 없습니다. 중심이 실수 좌표를 가지면 이런 일은 중심이 같을 때만 일어납니다.
:::

## 확인 질문

:::check[서로 다른 세 원이 좌표평면의 세 점을 함께 지날 수 있습니까?]
지날 수 없습니다. 두 원만 보아도 됩니다. 중심이 다른 두 실수 원은 (2)의 (i)에 의해 좌표평면에서 많아야 두 점에서 만나고, 중심이 같고 반지름이 다른 두 원은 (2)의 (ii)에 의해 좌표평면에서 만나지 않습니다.
:::

:::check[(1)에서 $k$가 원소가 $q$개인 유한집합이면 어떤 $m$, $n$에서 이런 예를 만들 수 있습니까?]
$k$의 서로 다른 원소를 $m$개, $n$개 골라야 하므로 $m \le q$이고 $n \le q$일 때입니다. $m = n = q$이면 $F$와 $G$의 공통점은 무한원점이 아닌 점 $q^2$개 전부입니다.
:::
