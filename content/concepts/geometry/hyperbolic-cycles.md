---
title: 원과 호로사이클과 등거리곡선
title_en: Circles, Horocycles and Equidistant Curves
aliases: [등거리곡선, 둥근 집합, equidistant curve, hypercycle, cycles in the hyperbolic half-plane]
kind: theorem
field: geometry
msc: ["51M10", "51M09"]
level: undergrad
summary: "쌍곡 직선에서 같은 쪽으로 같은 거리에 있는 점들의 등거리곡선을 정의한다. 유클리드 원이나 직선이 상반평면과 만나는 부분은 쌍곡원, 호로사이클, 쌍곡 직선, 등거리곡선 가운데 하나이고, 계수에서 셈한 판별식의 부호가 종류를 정한다는 것과, 서로 다른 세 점이 그런 집합 하나를 정한다는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, real-function-space, linear-independence, matrix, rank-of-a-matrix, row-rank-equals-column-rank, rank-nullity-theorem, complex-number, modulus-of-complex-number, extended-complex-plane, special-linear-group, hyperbolic-cosine-and-sine, hyperbolic-tangent-and-inverses, distance-to-a-set, hyperbolic-distance, hyperbolic-isometry, hyperbolic-circles-and-topology, hyperbolic-line, isometries-of-the-half-plane, hyperbolic-reflection, axis-and-translation-length, sides-of-a-hyperbolic-line, perpendicular-to-a-hyperbolic-line, horocycle]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, C Circles, horocycles, and equidistants, p.106–107"
    checked: original
    note: "출처는 원판 모형에서 유클리드 원이 원판과 만나는 부분을 단위원과 만나는 점의 수로 나누어, 만나지 않으면 쌍곡원, 접하면 horocycle, 두 점에서 만나면 그 두 점을 이상점으로 갖는 쌍곡 직선의 equidistant 라고 설명한다. (1)의 분류이다. 출처는 직선에 수직인 원에서의 반전으로 거리가 일정함을 보이고, 이 항목은 상반평면에서 계수의 부호로 나눈다. 비퇴화 쌍곡 삼각형이 쌍곡원, horocycle, equidistant 가운데 하나에 내접한다는 말도 p.107 에 있고, (2)에서 나온다."
  - ref: petrunin-euclidean-plane
    loc: "13 Geometry of the h-plane, C Circles, horocycles, and equidistants, 13.8 Exercise, p.107"
    checked: original
    note: "출처의 연습은 점 P 를 쌍곡 직선 m 의 점들에서 뒤집은 점 전체가 m 의 equidistant 임을 보이라는 것이다. 이 항목은 다루지 않는다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
쌍곡 거리 $d_{\mathfrak{H}}$는 [[hyperbolic-distance|상반평면의 쌍곡 거리]], 쌍곡원은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]], 쌍곡 직선과 그 계수는 [[hyperbolic-line|쌍곡 직선]], 쌍곡 반사 $\operatorname{Ref}_L$은 [[hyperbolic-reflection|쌍곡 반사와 수직이등분선]], 정규화된 계수 $n$과 $f_n$, $L_n$, 직선의 두 쪽은 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], 호로사이클은 [[horocycle|호로사이클]]의 것이다. $\operatorname{dist}(z, L)$은 쌍곡 거리를 준 $\mathfrak{H}$에서의 [[distance-to-a-set|점과 집합 사이의 거리]]이다.

**등거리곡선.** $L$이 쌍곡 직선이고 $\rho$가 양의 실수일 때, $L$의 한 쪽에 들고 $\operatorname{dist}(z, L) = \rho$인 점 $z$ 전체의 집합을 $L$에서 거리가 $\rho$인 **등거리곡선**(equidistant curve)이라 한다. $L$과 $\rho$마다 쪽을 고르는 데 따라 둘이 있다.

**둥근 집합.** $A$, $B$, $E$, $C$가 실수이고 $A$, $B$, $C$ 가운데 적어도 하나가 $0$이 아니며, 집합
$$
\begin{aligned}
S = \{&z \in \mathfrak{H} : A|z|^2 + B\operatorname{Re} z \\
&+ E\operatorname{Im} z + C = 0\}
\end{aligned}
$$
가 점을 둘 이상 가질 때 $S$를 **계수가 $(A, B, E, C)$인 둥근 집합**이라 한다. $S$는 유클리드 원이나 직선에서 $\mathfrak{H}$에 드는 부분이다. $\Delta = B^2 - 4AC$를 이 계수의 판별식이라 한다.

다음이 성립한다.

1. (**네 종류**) $S$가 계수가 $(A, B, E, C)$인 둥근 집합이면 다음이 성립한다.
   - (i) $\Delta < 0$이면 $S$는 쌍곡원이다.
   - (ii) $\Delta = 0$이면 $S$는 호로사이클이다.
   - (iii) $\Delta > 0$이고 $E = 0$이면 $S$는 계수가 $(A, B, C)$인 쌍곡 직선이다.
   - (iv) $\Delta > 0$이고 $E \ne 0$이면 $S$는 계수가 $(A, B, C)$인 쌍곡 직선에서 거리가 $\operatorname{arsinh}(|E|/\sqrt{\Delta})$인 등거리곡선이다.

   거꾸로 쌍곡원, 호로사이클, 쌍곡 직선, 등거리곡선은 모두 둥근 집합이고, 그 계수는 차례로 (i), (ii), (iii), (iv)의 조건을 만족한다. 둥근 집합은 모두 무한집합이다.
2. (**세 점이 정한다**) $z_1$, $z_2$, $z_3$이 $\mathfrak{H}$의 서로 다른 세 점이면 셋을 모두 원소로 갖는 둥근 집합은 정확히 하나이고, 그 계수는 $0$이 아닌 실수배를 빼고 하나로 정해진다.
3. (계수와 종류) 계수가 $(A, B, E, C)$인 둥근 집합과 계수가 $(A', B', E', C')$인 둥근 집합이 같은 것은 정확히 한쪽 계수가 다른 쪽 계수의 $0$이 아닌 실수배일 때이다. 따라서 둥근 집합은 (1)의 네 종류 가운데 정확히 하나에 들고, 서로 다른 두 둥근 집합은 많아야 두 점에서 만난다. 특히 쌍곡원, 호로사이클, 등거리곡선은 쌍곡 직선이 아니고, 쌍곡 직선과 많아야 두 점에서 만난다.
4. (**등거리곡선의 두 갈래**) $n$이 정규화된 계수이고 $\rho > 0$이면
   $$
   \{z \in \mathfrak{H} : \operatorname{dist}(z, L_n) = \rho\}
   $$
   은 서로소인 두 등거리곡선 $\{f_n = \sinh\rho\}$와 $\{f_n = -\sinh\rho\}$의 합집합이고, $\operatorname{Ref}_{L_n}$은 둘을 맞바꾼다. 등거리곡선은 그 직선과 거리와 쪽을 정한다. 허수축에서 거리가 $\rho$인 두 등거리곡선은
   $$
   \begin{aligned}
   &\{z \in \mathfrak{H} : \operatorname{Re} z = \operatorname{Im} z\sinh\rho\}, \\
   &\{z \in \mathfrak{H} : \operatorname{Re} z = -\operatorname{Im} z\sinh\rho\}
   \end{aligned}
   $$
   이다.
5. (옮기기) 쌍곡 등거리사상은 둥근 집합을 같은 종류의 둥근 집합으로 보낸다. 쌍곡원의 반지름과 등거리곡선의 거리는 그대로이다.
:::

:::english
The hyperbolic distance $d_{\mathfrak{H}}$, hyperbolic circles, hyperbolic lines and their coefficients, reflections $\operatorname{Ref}_L$, normalized coefficients $n$ with $f_n$ and $L_n$, the two sides of a line, and horocycles are those of their entries. $\operatorname{dist}(z, L)$ is the distance from a point to a set in $\mathfrak{H}$ with the hyperbolic distance.

**Equidistant curves.** Let $L$ be a hyperbolic line and $\rho$ a positive real number. The set of all points $z$ on one side of $L$ with $\operatorname{dist}(z, L) = \rho$ is called an **equidistant curve** at distance $\rho$ from $L$. For each $L$ and $\rho$ there are two, according to the choice of side.

**Round sets.** Let $A$, $B$, $E$, $C$ be real numbers with at least one of $A$, $B$, $C$ nonzero. If
$$
\begin{aligned}
S = \{&z \in \mathfrak{H} : A|z|^2 + B\operatorname{Re} z \\
&+ E\operatorname{Im} z + C = 0\}
\end{aligned}
$$
has at least two points, $S$ is called the **round set with coefficients $(A, B, E, C)$**. It is the part in $\mathfrak{H}$ of a Euclidean circle or line. The number $\Delta = B^2 - 4AC$ is called the discriminant of these coefficients.

The following hold.

1. (**Four kinds**) Let $S$ be the round set with coefficients $(A, B, E, C)$.
   - (i) If $\Delta < 0$, then $S$ is a hyperbolic circle.
   - (ii) If $\Delta = 0$, then $S$ is a horocycle.
   - (iii) If $\Delta > 0$ and $E = 0$, then $S$ is the hyperbolic line with coefficients $(A, B, C)$.
   - (iv) If $\Delta > 0$ and $E \ne 0$, then $S$ is an equidistant curve at distance $\operatorname{arsinh}(|E|/\sqrt{\Delta})$ from the hyperbolic line with coefficients $(A, B, C)$.

   Conversely, hyperbolic circles, horocycles, hyperbolic lines and equidistant curves are all round sets, and their coefficients satisfy the conditions of (i), (ii), (iii), (iv) respectively. Every round set is infinite.
2. (**Three points determine one**) If $z_1$, $z_2$, $z_3$ are three distinct points of $\mathfrak{H}$, there is exactly one round set containing all three, and its coefficients are determined up to a nonzero real multiple.
3. (Coefficients and kinds) The round sets with coefficients $(A, B, E, C)$ and $(A', B', E', C')$ are equal if and only if the coefficients of one are a nonzero real multiple of those of the other. Hence a round set is of exactly one of the four kinds of (1), and two distinct round sets meet in at most two points. In particular hyperbolic circles, horocycles and equidistant curves are not hyperbolic lines, and they meet a hyperbolic line in at most two points.
4. (**The two branches**) If $n$ are normalized coefficients and $\rho > 0$, then
   $$
   \{z \in \mathfrak{H} : \operatorname{dist}(z, L_n) = \rho\}
   $$
   is the union of the two disjoint equidistant curves $\{f_n = \sinh\rho\}$ and $\{f_n = -\sinh\rho\}$, and $\operatorname{Ref}_{L_n}$ exchanges them. An equidistant curve determines its line, its distance and its side. The two equidistant curves at distance $\rho$ from the imaginary axis are
   $$
   \begin{aligned}
   &\{z \in \mathfrak{H} : \operatorname{Re} z = \operatorname{Im} z\sinh\rho\}, \\
   &\{z \in \mathfrak{H} : \operatorname{Re} z = -\operatorname{Im} z\sinh\rho\}.
   \end{aligned}
   $$
5. (Moving) A hyperbolic isometry sends round sets to round sets of the same kind. The radius of a hyperbolic circle and the distance of an equidistant curve do not change.
:::

## 직관

상반평면에 유클리드 원을 하나 그려 봅시다. 실수축에 닿지 않으면 쌍곡원입니다. 원을 점점 내려 실수축에 접하는 순간 호로사이클이 되고, 더 내려 실수축과 두 점에서 만나면 등거리곡선이 됩니다. 그 가운데 중심이 실수축에 온 것만이 쌍곡 직선입니다. 판별식 $\Delta$의 부호는 원이 실수축과 몇 점에서 만나는지를 알려 줍니다. 식에 $\operatorname{Im} z = 0$을 넣으면 $Ax^2 + Bx + C = 0$이 남기 때문입니다.

유클리드 평면에서는 직선과 일정한 거리를 두고 한 쪽에 있는 점들이 다시 직선을 이룹니다. 여기서는 그렇지 않습니다. 허수축에서 같은 거리에 있는 점들은 원점에서 비스듬히 뻗은 유클리드 반직선 위에 있는데, 이것은 쌍곡 직선이 아닙니다.

## 증명

:::idea
$A = 1$로 나누어 완전제곱으로 고치면 유클리드 원의 중심의 허수부 $Y$와 반지름 $R$에 대하여 $\Delta = 4(R^2 - Y^2)$이다. $\Delta > 0$이면 $\sqrt{\Delta}$로 나눈 $(A, B, C)$가 정규화된 계수이고, $S$는 $f_n$이 일정한 값을 갖는 집합이다. (2)는 세 점이 주는 연립일차방정식의 계수를 세는 문제이다.
:::

:::hint
$z$에 $\mathbb{R}^4$의 벡터 $(|z|^2, \operatorname{Re} z, \operatorname{Im} z, 1)$을 대응시키고, 서로 다른 세 점의 벡터가 일차독립인지 보라.
:::

:::hint
세 벡터의 일차관계가 있으면 $w_j = z_j - z_3$으로 옮겨서 $c_1w_1 + c_2w_2 = 0$과 $c_1|w_1|^2 + c_2|w_2|^2 = 0$을 얻는다.
:::

:::proof
"원 (1)"은 [[hyperbolic-circles-and-topology|쌍곡원과 쌍곡 거리의 위상]], "두 쪽 (5)"는 [[sides-of-a-hyperbolic-line|쌍곡 직선의 두 쪽]], "호로 (1)"은 [[horocycle|호로사이클]]의 번호이다. $z = x + yi$($x$, $y$는 실수)로 쓴다.

**등거리곡선의 식.** $n$이 정규화된 계수이고 $\rho > 0$이면 두 쪽 (5)에 의해 $\operatorname{dist}(z, L_n) = \rho$는 $|f_n(z)| = \sinh\rho$와 같은 말이다. $\sinh\rho > 0$이므로 $L_n$에서 거리가 $\rho$인 두 등거리곡선은 $\{f_n = \sinh\rho\}$와 $\{f_n = -\sinh\rho\}$이다. 모든 쌍곡 직선은 $L_n$의 꼴이고, $k \ne 0$이면 $\{f_n = k\}$는 $L_n$에서 거리가 $\operatorname{arsinh}|k|$인 등거리곡선이다. $n = (a, b, c)$이면 $f_n(z) = k$는
$$
a|z|^2 + bx - ky + c = 0
$$
과 같은 말이다.

**1의 증명.** *$\Delta > 0$인 경우.* $n = \tfrac{1}{\sqrt{\Delta}}(A, B, C)$는 정규화된 계수이고 $S = \{f_n = -E/\sqrt{\Delta}\}$이다. $E = 0$이면 $S = L_n$이고, $E \ne 0$이면 위에 의해 (iv)이다.

*$\Delta \le 0$이고 $A \ne 0$인 경우.* 계수를 $A$로 나누어도 $S$와 $\Delta$의 부호는 그대로이므로 $A = 1$이라 하자. $x_0 = -B/2$, $Y = -E/2$, $D = x_0^2 + Y^2 - C$로 두면
$$
S = \{z \in \mathfrak{H} : |z - (x_0 + iY)|^2 = D\}
$$
이고 $\Delta = 4(D - Y^2)$이다. $S$의 점이 둘 이상이므로 $D > 0$이다. $R = \sqrt{D}$로 두면 $\Delta \le 0$에서 $R \le |Y|$이다. $Y < 0$이면 $S$의 점 $z$에서 $y \le Y + R \le 0$이 되어 $z \in \mathfrak{H}$에 어긋난다. $R > 0$이므로 $Y \ne 0$이고, 따라서 $Y > 0$이고 $R \le Y$이다. $\Delta < 0$이면 $R < Y$이므로 원 (2)에 의해 $S$는 쌍곡원이다. $\Delta = 0$이면 $R = Y$이므로 호로 (1)에 의해 $S$는 $\jmath(x_0)$을 중심으로 하는 호로사이클이다.

*$\Delta \le 0$이고 $A = 0$인 경우.* $B^2 = \Delta \le 0$이므로 $B = 0$, $\Delta = 0$이고 $C \ne 0$이다. $S$가 공집합이 아니므로 $E \ne 0$이고 $S$는 $y = -C/E$인 점 전체이며 $-C/E > 0$이다. 호로 (1)에 의해 호로사이클이다.

*거꾸로.* 원 (1)에 의해 쌍곡원은 $0 < R < Y$인 $|z - (x_0 + iY)| = R$이고, 이것은 계수가 $(1, -2x_0, -2Y, x_0^2 + Y^2 - R^2)$인 집합이며 $\Delta = 4(R^2 - Y^2) < 0$이다. 호로사이클은 계수가 $(0, 0, 1, -c)$이거나 $(1, -2t, -2R, t^2)$인 집합이고 둘 다 $\Delta = 0$이다. 쌍곡 직선은 계수가 $(a, b, 0, c)$이고 $\Delta > 0$인 집합이며, 등거리곡선은 위의 식에 의해 계수가 $(a, b, -k, c)$이고 $\Delta = 1$, $-k \ne 0$인 집합이다. 이 집합들이 모두 무한집합임을 보이면 모두 둥근 집합이고 마지막 문장도 나온다. $\mathfrak{H}$에 포함되는 유클리드 원과 수평선, 유클리드 원에서 한 점을 뺀 것은 무한집합이고, 쌍곡 직선은 [[hyperbolic-line|쌍곡 직선]]의 (1)에 의해 무한집합이다. 허수축에서는 $f_{(0, 1, 0)}(z) = x/y$이므로 $\{f_{(0, 1, 0)} = k\}$는 $t > 0$인 $t(k + i)$ 전체이고 무한집합이다. 다른 직선의 등거리곡선은 등거리사상으로 여기에서 옮겨 온다(두 쪽 (6)의 (ii)).

여기까지에서 "그 계수는 …의 조건을 만족한다"는 위에 적은 계수에 대한 말이고, 모든 계수에 대해서는 (3)에서 나온다.

**2의 증명.** $z \in \mathfrak{H}$에 $v(z) = (|z|^2, x, y, 1) \in \mathbb{R}^4$([[real-function-space]])를 대응시키자. $v(z_1)$, $v(z_2)$, $v(z_3)$은 [[linear-independence|일차독립]]이다. 실수 $c_1$, $c_2$, $c_3$에 대하여 $c_1v(z_1) + c_2v(z_2) + c_3v(z_3) = 0$, 곧
$$
\begin{aligned}
c_1 + c_2 + c_3 &= 0, \\
c_1z_1 + c_2z_2 + c_3z_3 &= 0, \\
c_1|z_1|^2 + c_2|z_2|^2 + c_3|z_3|^2 &= 0
\end{aligned}
$$
이라 하자. $w_1 = z_1 - z_3$, $w_2 = z_2 - z_3$으로 두면 둘은 $0$이 아니고 서로 다르다. 둘째 식에서 첫째 식의 $z_3$배를 빼면 $c_1w_1 + c_2w_2 = 0$이다. $|z_j - z_3|^2 = |z_j|^2 - 2\operatorname{Re}(\overline{z_3}z_j) + |z_3|^2$이므로 세 식에서 $c_1|w_1|^2 + c_2|w_2|^2 = 0$이다. $c_1 = 0$이면 $c_2w_2 = 0$에서 $c_2 = 0$이고 $c_3 = 0$이다. $c_1 \ne 0$이면 $\lambda = -c_2/c_1$로 둘 때 $w_1 = \lambda w_2$이고 $|w_1|^2 = \lambda|w_2|^2$이다. 앞의 것에서 $|w_1|^2 = \lambda^2|w_2|^2$이므로 $\lambda^2 = \lambda$이고, $w_1 \ne 0$이므로 $\lambda = 1$이다. 그러면 $w_1 = w_2$가 되어 어긋난다.

$j$번째 행이 $v(z_j)$인 $3 \times 4$ 행렬을 $M$이라 하자. 행이 일차독립이므로 $\operatorname{rank} M = 3$이고([[row-rank-equals-column-rank|행 계수와 열 계수]]의 (1), (2)), [[rank-nullity-theorem|차원 정리]]에 의해 $Mu = 0$인 $u \in \mathbb{R}^4$ 전체는 $1$차원 부분공간이다. $u = (A, B, E, C)$에서 $Mu = 0$은 세 점이 모두 $A|z|^2 + Bx + Ey + C = 0$을 만족한다는 말이다. $u \ne 0$이면 $A$, $B$, $C$ 가운데 하나는 $0$이 아니다. 그렇지 않으면 $Ey = 0$이고 $E \ne 0$이 되어 $y > 0$에 어긋난다. 따라서 $u \ne 0$인 해는 모두 세 점을 원소로 갖는 둥근 집합의 계수이고, 서로 실수배이므로 같은 집합을 준다.

**3의 증명.** 실수배이면 같은 집합이다. 같은 집합이면 (1)에 의해 무한집합이므로 서로 다른 세 점을 갖고, (2)에 의해 두 계수는 실수배이다. $0$이 아닌 실수배는 $\Delta$의 부호와 $E$가 $0$인지를 바꾸지 않으므로 종류가 겹치지 않고, (1)의 "거꾸로"의 조건은 모든 계수에서 성립한다. 서로 다른 세 점을 함께 가지면 (2)에 의해 같은 집합이다.

**4의 증명.** 첫 문장은 등거리곡선의 식이고, 맞바꾼다는 것은 [[perpendicular-to-a-hyperbolic-line|수선과 직선까지의 거리]]의 (3)이다. $n = (a, b, c)$, $n' = (a', b', c')$이 정규화된 계수이고 $k$, $k' \ne 0$이며 $\{f_n = k\} = \{f_{n'} = k'\}$이면 (3)에 의해 $(a', b', -k', c') = \lambda(a, b, -k, c)$이고, $1 = \lambda^2$이므로 $\lambda$는 $1$이거나 $-1$이다. 따라서 $L_n = L_{n'}$이고 $|k| = |k'|$이다. 쪽은 집합의 점 하나가 정한다. 허수축에서는 $f_{(0, 1, 0)}(z) = x/y$를 넣는다.

**5의 증명.** 쌍곡원은 중심까지의 거리로 정해지므로 같은 반지름의 쌍곡원으로 간다. 쌍곡 직선은 쌍곡 직선으로([[isometries-of-the-half-plane|쌍곡 등거리사상 전체]]의 (6)), 호로사이클은 호로사이클로 간다(호로 (2)). 등거리사상 $f$는 $\operatorname{dist}(f(z), f(L)) = \operatorname{dist}(z, L)$이고([[axis-and-translation-length|쌍곡형 등거리사상의 축과 이동 길이]]의 (2)) 전단사이며 쪽을 쪽으로 보내므로(두 쪽 (6)의 (i)) 등거리곡선은 같은 거리의 등거리곡선으로 간다.
:::

## 예시와 반례

:::example[반지름이 같은 네 유클리드 원]
$|z - iY| = 1$, 곧 계수가 $(1, 0, -2Y, Y^2 - 1)$인 집합에서 $\Delta = 4(1 - Y^2)$입니다. $Y = 2$이면 쌍곡원, $Y = 1$이면 호로사이클, $Y = \tfrac{1}{2}$이면 등거리곡선, $Y = 0$이면 쌍곡 직선입니다. $Y = \tfrac{1}{2}$일 때 $\Delta = 3$이고, 이 곡선은 $|z| = \tfrac{\sqrt{3}}{2}$에서 거리가 $\operatorname{arsinh}\tfrac{1}{\sqrt{3}} = \tfrac{1}{2}\ln 3$입니다.
:::

:::example[기운 유클리드 직선]
$\operatorname{Im} z = \operatorname{Re} z + 1$은 계수가 $(0, 1, -1, 1)$이고 $\Delta = 1$입니다. 계수가 $(0, 1, 1)$인 쌍곡 직선 $\operatorname{Re} z = -1$에서 거리가 $\operatorname{arsinh} 1 = \ln(1 + \sqrt{2})$인 등거리곡선입니다. 상반평면의 유클리드 직선 가운데 세로인 것만 쌍곡 직선입니다.
:::

:::counterexample[점이 하나뿐인 집합]
계수를 $(1, 0, -2, 1)$로 잡으면 식은 $|z - i|^2 = 0$이고 집합은 $\{i\}$입니다. $\Delta = -4 < 0$이지만 쌍곡원이 아닙니다. 둥근 집합의 정의에서 점이 둘 이상이라고 한 것은 이런 경우를 빼기 위해서입니다.
:::

## 확인 질문

:::check[$1 + i$, $2i$, $-1 + 3i$를 지나는 둥근 집합은 어떤 종류인가?]
세 점은 모두 $\operatorname{Re} z + \operatorname{Im} z - 2 = 0$을 만족합니다. 계수는 $(0, 1, 1, -2)$이고 $\Delta = 1$, $E = 1$이므로 $\operatorname{Re} z = 2$에서 거리가 $\operatorname{arsinh} 1$인 등거리곡선입니다.
:::

:::check[두 등거리곡선이 같은 이상점 둘을 향한다면 둘은 같은가?]
그렇지 않을 수 있습니다. 허수축에서 거리가 $1$인 것과 $2$인 것은 모두 원점과 위쪽 끝을 향해 뻗지만 서로 다른 집합입니다. (4)에 의해 등거리곡선이 같으려면 직선뿐 아니라 거리와 쪽도 같아야 합니다.
:::
