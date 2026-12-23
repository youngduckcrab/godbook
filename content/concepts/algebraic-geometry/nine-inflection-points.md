---
title: 아홉 변곡점
title_en: The Nine Inflection Points of a Plane Cubic
aliases: [삼차곡선의 변곡점, 아홉 개의 변곡점, 변곡점의 개수, nine inflection points, nine flexes, inflection points of a cubic curve]
kind: theorem
field: algebraic-geometry
msc: ["14H52", "14H50"]
level: undergrad
proof: full
summary: 기약 삼차곡선의 두 변곡점을 지나는 직선은 셋째 변곡점을 지난다. 복소수 위에서 특이점이 없고 차수가 3 이상인 곡선에는 변곡점이 있고, 삼차곡선이면 정확히 아홉 개이며 둘씩 이은 직선은 열두 개이다. 실수 계수이고 복소수 위에서 특이점이 없는 삼차곡선의 실수 변곡점은 정확히 셋이고 한 직선 위에 있다.
requires: [field, characteristic-of-a-ring, ring-homomorphism, polynomial-ring-in-several-variables, total-degree-and-homogeneous-polynomials, projective-plane-over-a-field, lines-in-the-projective-plane, plane-algebraic-curve, points-of-a-plane-curve, line-and-plane-curve, multiplicity-of-a-point-on-a-curve, inflection-point, hessian-curve, weierstrass-form-of-a-cubic, intersection-multiplicity, bezout-inequality, bezout-theorem, consequences-of-bezout-theorem, group-law-on-a-plane-cubic, plane-cubic-and-elliptic-curve, elliptic-curve, points-of-an-elliptic-curve, group-law-on-elliptic-curve, points-of-order-three, torsion-subsets-of-abelian-groups, group-isomorphism, order-of-an-element, groups-of-order-p-squared-classification, external-direct-product, number-groups, complex-field, complex-conjugate, nth-roots-of-complex-numbers, formal-derivative, polynomials-and-polynomial-functions, finite-set, number-of-elements-is-unique, partition-into-equal-blocks, double-counting]
sources:
  - ref: borisov-adventures-algebraic-geometry
    loc: "10절 Cubic curves in CP². Group law., p.42의 첫 문단; p.44의 첫 문단; Remark 10.2, p.40"
    checked: original
    note: "출처는 y²z = (x − α₁z)(x − α₂z)(x − α₃z) 에서 (0 : 1 : 0) 이 변곡점임을 계산으로 보이고, 일반의 특이점이 없는 삼차곡선에 변곡점이 있다는 것은 증명해야 할 일이라고 하면서('one would have to prove that such point exists') 증명하지 않는다. (3)이 그 존재를 증명한다. (3)의 증명이 쓰는, 특이점이 없는 곡선은 기약이라는 사실은 출처의 Remark 10.2 에 있다."
  - ref: katz-curves-in-cages
    loc: "p.4, 첫 문단"
    checked: original
    note: "출처는 특이점이 없는 삼차곡선의 군에서 항등원으로 변곡점 하나를 고르는 것이 관례라고 적는다. (2)는 그렇게 골랐을 때 나머지 변곡점이 군의 어떤 원소인지를 말한다."
  - ref: traves-converse-pascal
    loc: "p.16, Theorem 11 의 증명과 각주 4"
    checked: original
    note: "출처는 특이점이 없는 삼차곡선에서 세 점의 합이 항등원인 것과 세 점이 한 직선 위에 있는 것이 같다고 하고, 세 점이 같은 경우는 접선이 중복도 3 으로 만나는 것이라고 각주에 적는다. (2)의 (i)은 이것을 P + P + P 에 쓴 것이다."
  - ref: hilmar-smyth-euclid-meets-bezout
    loc: "3.4절 Examples, Example 1 의 Figure 2, p.9"
    checked: original
    note: "출처는 곡선 y²z − x³ 을 y = 1 로 자르면 z = x³ 이 된다고 적고 점 (0, 1, 0) 둘레를 그린다. 반례 '특이점이 있는 $Y^2Z - X^3$'의 곡선이다. 출처는 이 곡선과 다른 삼차곡선의 교점의 중복도를 구한다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]이고 $S = k[X, Y, Z]$가 부정원이 셋인 [[polynomial-ring-in-several-variables|여러 변수의 다항식환]]이라 하자. 곡선, 기약, $\mathbf{Z}_{\mathbb{P}}(F)$는 [[plane-algebraic-curve|사영평면의 대수곡선]], 단순점, 접선, "특이점이 없다"는 [[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]], 변곡점은 [[inflection-point|변곡점]], 헤세 행렬식 $\mathscr{H}_F$는 [[hessian-curve|헤세 곡선과 변곡점]], $\mathsf{i}_P(F, G)$는 [[intersection-multiplicity|교점의 중복도]]의 것이다. 셋째 교점 $\mathsf{t}(P, Q)$와 군 $(\mathsf{Sm}(F), +_O)$는 [[group-law-on-a-plane-cubic|삼차곡선 위의 군]]의 것이고, $T_3$은 [[torsion-subsets-of-abelian-groups|아벨군의 m-꼬임 부분군]]의 것이다. $F$의 $\mathbb{P}^2(k)$에 있는 변곡점 전체의 집합을 $\mathsf{Fl}(F)$로 쓴다.

1. (두 변곡점을 지나는 직선) $F \in S$가 기약인 $3$차 곡선이고 $P, Q \in \mathsf{Fl}(F)$, $P \ne Q$이면, $R = \mathsf{t}(P, Q)$도 $F$의 변곡점이고 $P$, $Q$와 다르다. 직선 $PQ$ 위에 있는 $F$의 점은 $P$, $Q$, $R$ 셋이 전부이다.
2. (군으로 보기)
   - (i) $F \in S$가 기약인 $3$차 곡선이고 $O \in \mathsf{Fl}(F)$이면 $\mathsf{Fl}(F) = T_3(\mathsf{Sm}(F), +_O)$이다. 곧 $\mathsf{Fl}(F)$는 $(\mathsf{Sm}(F), +_O)$의 부분군이다.
   - (ii) $k$의 [[characteristic-of-a-ring|표수]]가 $2$도 $3$도 아니고, $F \in S$가 특이점이 없는 $3$차 곡선이며 변곡점을 가지면, $|\mathsf{Fl}(F)|$는 $1$, $3$, $9$ 가운데 하나이다.
3. (변곡점의 존재) $F$가 [[complex-field|복소수체]] $\mathbb{C}$ 위의 특이점이 없는 $d$차 곡선이고 $d \ge 3$이라 하자. $F$는 변곡점을 갖는다. $\mathsf{Fl}(F)$가 [[finite-set|유한집합]]이면 $|\mathsf{Fl}(F)| \le 3d(d - 2)$이다.

(4)와 (5)에서 $F$는 $\mathbb{C}$ 위의 특이점이 없는 $3$차 곡선이다.

4. (아홉 개)
   - (i) $|\mathsf{Fl}(F)| = 9$이다.
   - (ii) $\mathscr{H}_F$는 $3$차 곡선이고 $F$와 공통인수가 없으며, $F$와 $\mathscr{H}_F$의 [[bezout-inequality|공통점]]은 $F$의 변곡점 아홉 개가 전부이다. 각 변곡점 $P$에서 $\mathsf{i}_P(F, \mathscr{H}_F) = 1$이고, $P$는 $\mathscr{H}_F$의 단순점이며 거기서 $F$와 $\mathscr{H}_F$의 접선은 서로 다르다.
   - (iii) $O \in \mathsf{Fl}(F)$이면 $(\mathsf{Sm}(F), +_O)$의 부분군 $\mathsf{Fl}(F)$는 $\mathbb{Z}_3 \times \mathbb{Z}_3$과 동형이다.
5. (직선 열두 개) $F$의 변곡점을 둘 이상 지나는 직선은 정확히 $12$개이고, 그 직선마다 변곡점이 정확히 셋 있으며, 변곡점마다 그런 직선이 정확히 넷 지난다.
6. (실수에서) $F$가 $\mathbb{R}$ 위의 $3$차 곡선이고, 계수를 $\iota : \mathbb{R} \to \mathbb{C}$로 옮긴 $F^\iota$가 $\mathbb{C}$ 위에서 특이점이 없다고 하자. 그러면 $F$의 $\mathbb{R}$ 위의 변곡점은 정확히 셋이고 한 직선 위에 있다.
:::

:::english
Let $k$ be a field and $S = k[X, Y, Z]$. Curves, irreducibility and $\mathbf{Z}_{\mathbb{P}}(F)$ are those of the entry on plane algebraic curves; simple points, tangent lines and "has no singular point" those of the entry on the multiplicity of a point on a curve; inflection points those of the entry on inflection points; the Hessian determinant $\mathscr{H}_F$ that of the entry on the Hessian curve; and $\mathsf{i}_P(F, G)$ the intersection multiplicity. The third intersection point $\mathsf{t}(P, Q)$ and the group $(\mathsf{Sm}(F), +_O)$ are those of the entry on the group law on a plane cubic, and $T_3$ denotes the $3$-torsion subgroup of an abelian group. We write $\mathsf{Fl}(F)$ for the set of all inflection points of $F$ in $\mathbb{P}^2(k)$.

1. (Line through two inflection points) Let $F \in S$ be an irreducible curve of degree $3$ and let $P, Q \in \mathsf{Fl}(F)$ with $P \ne Q$. Then $R = \mathsf{t}(P, Q)$ is also an inflection point of $F$ and differs from $P$ and $Q$. The points of $F$ on the line $PQ$ are exactly $P$, $Q$, $R$.
2. (In terms of the group)
   - (i) If $F \in S$ is an irreducible curve of degree $3$ and $O \in \mathsf{Fl}(F)$, then $\mathsf{Fl}(F) = T_3(\mathsf{Sm}(F), +_O)$. In particular $\mathsf{Fl}(F)$ is a subgroup of $(\mathsf{Sm}(F), +_O)$.
   - (ii) If the characteristic of $k$ is neither $2$ nor $3$ and $F \in S$ is a curve of degree $3$ that has no singular point and has an inflection point, then $|\mathsf{Fl}(F)|$ is one of $1$, $3$, $9$.
3. (Existence of inflection points) Let $F$ be a curve of degree $d \ge 3$ over the field $\mathbb{C}$ of complex numbers that has no singular point. Then $F$ has an inflection point. If $\mathsf{Fl}(F)$ is finite, then $|\mathsf{Fl}(F)| \le 3d(d - 2)$.

In (4) and (5), $F$ is a curve of degree $3$ over $\mathbb{C}$ that has no singular point.

4. (Nine points)
   - (i) $|\mathsf{Fl}(F)| = 9$.
   - (ii) $\mathscr{H}_F$ is a curve of degree $3$ without a common factor with $F$, and the common points of $F$ and $\mathscr{H}_F$ are exactly the nine inflection points of $F$. At each inflection point $P$ we have $\mathsf{i}_P(F, \mathscr{H}_F) = 1$, the point $P$ is a simple point of $\mathscr{H}_F$, and the tangent lines of $F$ and $\mathscr{H}_F$ at $P$ are different.
   - (iii) If $O \in \mathsf{Fl}(F)$, the subgroup $\mathsf{Fl}(F)$ of $(\mathsf{Sm}(F), +_O)$ is isomorphic to $\mathbb{Z}_3 \times \mathbb{Z}_3$.
5. (Twelve lines) There are exactly $12$ lines passing through at least two inflection points of $F$. Each of them contains exactly three inflection points, and exactly four of them pass through each inflection point.
6. (Over the reals) Let $F$ be a curve of degree $3$ over $\mathbb{R}$ such that $F^\iota$, obtained by applying $\iota : \mathbb{R} \to \mathbb{C}$ to the coefficients, has no singular point over $\mathbb{C}$. Then $F$ has exactly three inflection points over $\mathbb{R}$, and they lie on one line.
:::

## 직관

변곡점 $O$를 항등원으로 잡으면, 한 직선과 만나는 세 점의 합이 $O$입니다. 변곡점은 접선과 세 번 겹쳐 만나는 점이므로 "세 배가 $O$인 점"입니다. 세 배가 $O$인 점 둘을 더하고 부호를 바꾸어도 세 배가 $O$입니다. 두 변곡점을 지나는 직선이 셋째 변곡점을 지난다는 것은 이 말을 기하로 옮긴 것입니다.

개수가 $9$인 것은 두 가지로 볼 수 있습니다. 하나는 $F$와 $\mathscr{H}_F$가 모두 $3$차라서 베주 정리가 주는 $3 \cdot 3 = 9$입니다. 다만 베주 정리는 중복도의 합이 $9$라고만 말합니다. 변곡점이 실제로 아홉 개인지는 겹치는 교점이 없다는 것을 따로 보여야 합니다. 다른 하나는 [[weierstrass-form-of-a-cubic|변곡점이 있는 삼차곡선의 꼴]] $Y^2Z = X^3 + aXZ^2 + bZ^3$에서 직접 세는 것입니다. 무한원점 하나와, $x$좌표 넷마다 $y$좌표 둘로 $1 + 4 \cdot 2 = 9$입니다. 증명은 뒤의 방법으로 세고, 거기서 중복도가 모두 $1$이라는 것을 얻습니다.

실수에서는 아홉 개 가운데 셋만 남습니다. 켤레를 취하면 복소수 변곡점끼리 자리를 바꾸는데, 아홉은 홀수이므로 제자리에 남는 점이 있고 그것이 실수 변곡점입니다. 그 하나를 무한원점으로 옮기면 나머지는 $x^3 + ax + b$의 부호로 정해집니다. 그 점들의 $x$좌표는 어떤 사차식의 근인데, 네 근이 모두 실수라고 해도 가장 작은 근에서는 $x^3 + ax + b$가 음수이고 가장 큰 근에서는 양수라서, 모두 실수점이 되거나 하나도 되지 않는 일이 없습니다.

## 증명

:::idea
(1)과 (2)는 삼차곡선 위의 군에서 변곡점이 $3 \cdot P = O$인 점이라는 것이다. (3)은 헤세 곡선과 베주 정리에서 나온다. (4)는 변곡점 하나를 $[0 : 1 : 0]$으로 옮겨 타원곡선의 위수가 $3$인 점을 센 뒤, 서로 다른 공통점이 $9$개라는 것에서 중복도를 얻는다. (6)은 켤레가 아홉 점을 옮기는 것과 $x$좌표를 근으로 갖는 사차식의 도함수의 부호를 쓴다.
:::

:::hint
변곡점이 하나 있으면 그 점을 무한원점으로 옮겨 타원곡선의 문제로 바꿀 수 있습니다. 위수가 $3$인 점의 $x$좌표는 어떤 사차식의 근입니까? 그 사차식에 중근이 있습니까?
:::

:::hint
실수의 경우에는 서로 다른 실근 $r_1 < r_2 < r_3 < r_4$를 갖는 사차식의 도함수가 $r_1$과 $r_4$에서 어떤 부호인지 보십시오.
:::

:::proof
"군 항목"은 삼차곡선 위의 군, "일치 항목"은 [[plane-cubic-and-elliptic-curve|타원곡선의 덧셈과의 일치]], "위수 항목"은 [[points-of-order-three|위수가 3인 점]]을 뜻한다.

**(1)** $P$와 $Q$는 단순점이므로 $R = \mathsf{t}(P, Q)$가 있다. $R = P$이면 군 항목의 (1)의 (ii)에 의해 $Q = \mathsf{t}(P, R) = \mathsf{t}(P, P)$이고, $P$가 변곡점이므로 그 (iii)에 의해 이것은 $P$이다. $P \ne Q$에 어긋난다. $P$와 $Q$를 바꾸면 $R = Q$도 안 된다. $P, Q, R$이 직선 $PQ$와 $F$의 세 교점이므로 직선 $PQ$ 위에 있는 $F$의 점은 이 셋이 전부이다([[line-and-plane-curve|직선과 곡선의 교점]]의 (4)의 (i)). $P$를 항등원으로 하는 군에서 $P$는 변곡점이므로 군 항목의 (5)의 (ii)에 의해 $P + Q + R = P$, 곧 $R = -Q$이다. $Q$가 변곡점이므로 그 (5)에 의해 $3 \cdot Q = P$이고, 따라서 $3 \cdot R = -(3 \cdot Q) = P$이다. 다시 (5)에 의해 $R$은 변곡점이다.

**(2)** (i) $O$가 변곡점이므로 $\mathsf{t}(O, O) = O$이고, 군 항목의 (5)의 (i)에 의해 $P \in \mathsf{Sm}(F)$가 변곡점인 것은 정확히 $3 \cdot P = O$일 때이다. 변곡점은 모두 단순점이므로 $\mathsf{Fl}(F) = T_3(\mathsf{Sm}(F), +_O)$이고, 이것은 부분군이다(꼬임 부분군 항목의 (1)).

(ii) $O \in \mathsf{Fl}(F)$라 하자. 일치 항목의 (5)에 의해 $F$는 기약이고, $k$ 위의 어떤 타원곡선 $(a, b)$에 대하여 군 $E_{a,b}(k)$에서 $(\mathsf{Sm}(F), +_O)$로의 동형사상이 있다. 동형사상은 $T_3$을 $T_3$으로 옮기므로(꼬임 부분군 항목의 (4)) (i)에 의해

$$
\begin{aligned}
|\mathsf{Fl}(F)| &= |T_3(\mathsf{Sm}(F), +_O)| \\
&= |T_3(E_{a,b}(k))|
\end{aligned}
$$

이다. 위수 항목의 (4)에 의해 이 수는 $1$, $3$, $9$ 가운데 하나이다.

**(3)** [[consequences-of-bezout-theorem|베주 정리의 따름정리]]의 (1)의 (ii)에 의해 $F$는 기약이고, $\mathbb{C}$에서 $2(d - 1) \cdot 1 \ne 0$이다. 그러므로 헤세 곡선과 변곡점의 (7)에 의해

$$
\mathsf{Fl}(F) = \mathbf{Z}_{\mathbb{P}}(F) \cap \mathbf{Z}_{\mathbb{P}}(\mathscr{H}_F)
$$

이다. $\mathscr{H}_F = 0$이면 오른쪽은 $\mathbf{Z}_{\mathbb{P}}(F)$이고, 이것은 유한집합이 아니다([[points-of-a-plane-curve|곡선의 점의 집합과 다항식]]의 (1)). 따라서 변곡점이 있고, $\mathsf{Fl}(F)$는 유한집합이 아니다. $\mathscr{H}_F \ne 0$이면 헤세 곡선과 변곡점의 (1)의 (i)에 의해 $\mathscr{H}_F$는 $3(d - 2)$차 곡선이고 $3(d - 2) \ge 3$이므로, [[bezout-theorem|베주 정리]]의 (3)에 의해 $F$와 $\mathscr{H}_F$의 공통점, 곧 변곡점이 있다.

$\mathsf{Fl}(F)$가 유한집합이면 위에서 본 대로 $\mathscr{H}_F \ne 0$이고, 베주 정리의 (3)에 의해 $F$와 $\mathscr{H}_F$에 공통인수가 없다. 그 (2)에 의해 공통점은 $d \cdot 3(d - 2)$개 이하이다.

**(4)** (i) (3)에 의해 $O \in \mathsf{Fl}(F)$가 있다. (2)의 (ii)의 증명에서처럼 $\mathbb{C}$ 위의 타원곡선 $(a, b)$가 있어 $|\mathsf{Fl}(F)| = |T_3(E_{a,b}(\mathbb{C}))|$이다. $f = X^3 + aX + b$와 $\delta = 3X^4 + 6aX^2 + 12bX - a^2$을 위수 항목의 것이라 하자. $\mathbb{C}[X]$에서 $\delta$는 $3$과 일차식 넷의 곱이고([[polynomials-and-polynomial-functions|다항식과 다항함수]]의 (4)의 (i)), 위수 항목의 (3)에 의해 중근이 없으므로 서로 다른 근이 정확히 넷이다. 그 (1)에 의해 $T_3(E_{a,b}(\mathbb{C}))$는 $\mathbf{o}$와, $\delta(x) = 0$이고 $y^2 = f(x)$인 $(x, y)$로 이루어진다. 네 근 $x$마다 $f(x) \ne 0$이므로(그 (3)) $y^2 = f(x)$인 $y$는 정확히 둘이다([[nth-roots-of-complex-numbers|복소수의 n제곱근]]의 (1)). 따라서 $|\mathsf{Fl}(F)| = 1 + 4 \cdot 2 = 9$이다.

(ii) $\mathsf{Fl}(F)$가 유한집합이므로 (3)의 증명에 의해 $\mathscr{H}_F \ne 0$이고, $\mathscr{H}_F$는 $3$차 곡선이며 $F$와 공통인수가 없고, 두 곡선의 공통점은 $\mathsf{Fl}(F)$의 아홉 점이 전부이다. 공통점이 서로 다른 $3 \cdot 3$개이므로 베주 정리의 따름정리의 (3)의 (i)이 나머지를 준다.

(iii) (2)의 (i)에 의해 $\mathsf{Fl}(F)$는 원소가 $9 = 3^2$개인 군이고 모든 원소 $P$에서 $3 \cdot P = O$이다. 그러므로 위수가 $9$인 원소가 없고 $\mathsf{Fl}(F)$는 순환군이 아니다. [[groups-of-order-p-squared-classification|위수 p²인 군의 분류]]의 (1)에 의해 $\mathbb{Z}_3 \times \mathbb{Z}_3$과 동형이다.

**(5)** $\mathcal{L}$이 $\mathsf{Fl}(F)$의 점을 둘 이상 지나는 직선 전체의 집합이라 하자. (3)의 증명에서 본 대로 $F$는 기약이다. (1)에 의해 $\mathcal{L}$의 직선마다 $\mathsf{Fl}(F)$의 점이 정확히 셋 있다. [[lines-in-the-projective-plane|서로 다른 두 점을 지나는 직선]]은 하나이므로 $\mathcal{L}$은 유한집합이다. $P \in \mathsf{Fl}(F)$를 정하자. $\mathsf{Fl}(F)$의 다른 점 $8$개는 저마다 $P$를 지나는 $\mathcal{L}$의 직선 정확히 하나 위에 있고, 그런 직선마다 $P$가 아닌 점이 둘 있다. 그러므로 $P$를 지나는 $\mathcal{L}$의 직선은 $4$개이다([[partition-into-equal-blocks|크기가 같은 조각으로 나눈 유한집합]]의 (3)). 점 $P$와 $P$를 지나는 $\mathcal{L}$의 직선의 쌍을 두 가지로 세면 $9 \cdot 4 = |\mathcal{L}| \cdot 3$이고([[double-counting|두 가지로 세기]]의 (5)), $|\mathcal{L}| = 12$이다.

**(6)** *변곡점이 있다.* $\sigma : \mathbb{C} \to \mathbb{C}$가 [[complex-conjugate|켤레]]를 취하는 함수라 하자. $\sigma$는 $1$을 $1$로 보내는 [[ring-homomorphism|환 준동형]]이고 실수를 옮긴 $\iota(x)$를 그대로 두므로 $(F^\iota)^\sigma = F^\iota$이다. 변곡점의 (2)의 (iii)에 의해 $P \in \mathsf{Fl}(F^\iota)$이면 $\sigma(P) \in \mathsf{Fl}(F^\iota)$이다. $\sigma(\sigma(P)) = P$이므로, $\sigma(P) = P$인 점을 뺀 나머지는 $\{P, \sigma(P)\}$ 꼴의 원소가 둘인 집합들로 나뉘고 개수가 짝수이다. (4)에 의해 $|\mathsf{Fl}(F^\iota)| = 9$는 홀수이므로 $\sigma(P) = P$인 변곡점 $P$가 있다. $P$의 $0$이 아닌 좌표 하나를 $1$로 만든 대표를 $v$라 하면, $[\sigma(v)] = [v]$이고 두 대표의 그 좌표가 모두 $1$이므로 $\sigma(v) = v$이다. 따라서 $v$의 좌표는 모두 실수인 복소수이고(켤레복소수의 (4)), $P = \iota(P_0)$인 $P_0 \in \mathbb{P}^2(\mathbb{R})$이 있다. 변곡점의 (2)의 (iii)에 의해 $P_0$은 $F$의 변곡점이다.

*타원곡선으로 옮기기.* $F^\iota$에 특이점이 없으므로 $F$에도 $\mathbb{R}$ 위에서 특이점이 없다(점에서 곡선의 중복도, 특이점과 접선의 (3)의 (ii)). (2)의 (ii)의 증명에 의해 $\mathbb{R}$ 위의 타원곡선 $(a, b)$가 있어 $|\mathsf{Fl}(F)| = |T_3(E_{a,b}(\mathbb{R}))|$이고 이 수는 $1$, $3$, $9$ 가운데 하나이다. $f$와 $\delta$를 $(a, b)$에 대한 위수 항목의 다항식이라 하자.

*네 실근의 부호.* $\delta$가 서로 다른 실근 $r_1 < r_2 < r_3 < r_4$를 갖는다고 하자. $\delta$는 차수가 $4$이고 최고차계수가 $3$이므로 $\delta = 3(X - r_1)(X - r_2)(X - r_3)(X - r_4)$이다. 위수 항목의 (3)에 의해 $\delta' = 12f$이고, 곱의 법칙([[formal-derivative|형식적 도함수]]의 (3))에 의해

$$
\begin{aligned}
12f(r_1) &= 3(r_1 - r_2)(r_1 - r_3) \\
&\qquad \cdot (r_1 - r_4) < 0, \\
12f(r_4) &= 3(r_4 - r_1)(r_4 - r_2) \\
&\qquad \cdot (r_4 - r_3) > 0
\end{aligned}
$$

이다.

*$9$가 아니다.* $|T_3(E_{a,b}(\mathbb{R}))| = 9$라 하자. $\mathbf{o}$가 아닌 점 $8$개의 $x$좌표는 $\delta$의 근이고 $x$좌표가 같은 점은 많아야 둘이므로([[points-of-an-elliptic-curve|타원곡선의 점과 무한원점]]의 (2)), $\delta$의 서로 다른 실근이 넷이고 네 근 $r$ 모두에서 $f(r) = y^2 \ge 0$인 실수 $y$가 있다. $f(r_1) < 0$에 어긋난다.

*$1$이 아니다.* $T_3(E_{a,b}(\mathbb{R})) = \{\mathbf{o}\}$라 하자. $E = E_{\iota(a),\iota(b)}(\mathbb{C})$로 쓴다. $\sigma$는 $\iota(a)$와 $\iota(b)$를 그대로 두므로 [[group-law-on-elliptic-curve|타원곡선의 점은 아벨군을 이룬다]]의 (4)의 $\sigma_* : E \to E$는 군 준동형이고 $\sigma_*(\sigma_*(P)) = P$이다. $P \in T_3(E)$라 하고 $R = P + \sigma_*(P)$라 하자. $\sigma_*(R) = R$이고 $3 \cdot R = \mathbf{o}$이다. $R \ne \mathbf{o}$이면 $R$의 두 좌표는 켤레가 자기 자신이므로 실수를 옮긴 것이고, $R = \iota_*(R_0)$인 $R_0 \in E_{a,b}(\mathbb{R})$이 있어 $3 \cdot R_0 = \mathbf{o}$, $R_0 \ne \mathbf{o}$이다. 가정에 어긋나므로 $R = \mathbf{o}$, 곧 $\sigma_*(P) = -P$이다. $P = (x, y)$로 쓰면 $\overline{x} = x$이고 $\overline{y} = -y$이다.

(4)의 (i)의 증명에서 본 대로 $\delta^\iota$의 서로 다른 네 근은 모두 $T_3(E)$의 점의 $x$좌표이다. 그러므로 네 근은 모두 실수를 옮긴 것이고 $\delta$는 서로 다른 실근 $r_1 < r_2 < r_3 < r_4$를 갖는다. $x = \iota(r_4)$인 점 $(x, y) \in T_3(E)$에서 $\overline{y} = -y$이므로 $y = \iota(s)i$인 실수 $s$가 있고(켤레복소수의 (4)), $\iota(f(r_4)) = y^2 = \iota(-s^2)$이다. 따라서 $f(r_4) = -s^2 \le 0$이고, 이것은 $f(r_4) > 0$에 어긋난다.

그러므로 $|\mathsf{Fl}(F)| = 3$이다. (2)의 (ii)의 증명에서처럼 $F$는 기약이므로, (1)에 의해 두 변곡점을 지나는 직선이 셋째 변곡점을 지난다. 세 변곡점은 한 직선 위에 있다.
:::

## 예시와 반례

:::example[복소수 위의 $X^3 + Y^3 + Z^3$과 직선 열두 개]
$F = X^3 + Y^3 + Z^3$이고 $\omega \in \mathbb{C}$가 $\omega^2 + \omega + 1 = 0$을 만족한다고 합시다. $\omega^3 = 1$입니다. [[hessian-curve|헤세 곡선과 변곡점]]의 예에서 본 대로 $\mathscr{H}_F = 216XYZ$이고, 변곡점은 $j = 0, 1, 2$에 대한 다음 아홉 점입니다.

$$
\begin{aligned}
&[0 : 1 : -\omega^j], \\
&[-\omega^j : 0 : 1], \\
&[1 : -\omega^j : 0]
\end{aligned}
$$

$\mathscr{H}_F$는 직선 셋의 식의 곱이고, 직선 $x = 0$, $y = 0$, $z = 0$ 위에 변곡점이 셋씩 있습니다. 나머지 아홉 직선은 $l, m = 0, 1, 2$에 대한 $x + \omega^ly + \omega^mz = 0$입니다. 이 직선 위에는 $xyz = 0$인 점이 $[0 : 1 : -\omega^{l-m}]$, $[-\omega^m : 0 : 1]$, $[1 : -\omega^{-l} : 0]$ 셋이고, $\omega$의 거듭제곱은 $1$, $\omega$, $\omega^2$ 가운데 하나이므로 모두 변곡점입니다. $3 + 9 = 12$로 (5)와 맞습니다.
:::

:::example[원소가 일곱인 체에서 점이 모두 변곡점인 곡선]
$k = \mathbb{Z}_7$이고 $F = X^3 + Y^3 + Z^3$이라 합시다. $\mathbb{Z}_7$에서 세제곱은 $0$, $1$, $-1$뿐이므로, 세 좌표가 모두 $0$이 아니면 $x^3 + y^3 + z^3$은 $\pm 1$이나 $\pm 3$이고 $0$이 아닙니다. $x = 0$이면 $(yz^{-1})^3 = -1$이고 이런 원소는 $3$, $5$, $6$ 셋입니다. 다른 좌표에서도 같으므로 $F$ 위의 점은 $9$개입니다. 모두 $xyz = 0$인 점이므로 앞의 예와 같은 헤세 행렬식 $216XYZ$에 의해 모두 변곡점입니다. $O$를 하나 정하면 $\mathsf{Sm}(F) = \mathsf{Fl}(F)$이고, 이 군은 모든 원소가 $3 \cdot P = O$를 만족하는 원소 $9$개의 군입니다. 복소수가 아닌 체에서도 (2)의 (ii)의 $9$가 나옵니다.
:::

:::example[$Y^2Z = X^3 + XZ^2$의 실수 변곡점]
$k = \mathbb{R}$, $(a, b) = (1, 0)$이라 합시다. $\delta = 3X^4 + 6X^2 - 1$이고, $\delta(x) = 0$인 실수는 $x^2 = \frac{2\sqrt{3} - 3}{3}$인 두 수 $\pm x_0$입니다. $x_0$은 약 $0.393$입니다. $f = X^3 + X$는 $x_0$에서 양수이고 $-x_0$에서 음수이므로, 좌표평면의 변곡점은 $(x_0, \pm\sqrt{x_0^3 + x_0})$ 둘입니다. 무한원점까지 셋이고, 모두 직선 $x = x_0z$ 위에 있습니다. $\delta$의 나머지 두 근은 실수가 아닙니다.
:::

:::counterexample[특이점이 있는 $Y^2Z - X^3$]
$\mathbb{C}$ 위의 $F = Y^2Z - X^3$은 $[0 : 0 : 1]$이 특이점입니다. $\mathscr{H}_F = 24XY^2$이고, $F$와의 공통점은 $[0 : 1 : 0]$과 $[0 : 0 : 1]$ 둘입니다. 특이점은 변곡점이라 하지 않으므로 변곡점은 $[0 : 1 : 0]$ 하나뿐입니다. (4)에서 특이점이 없다는 가정을 뺄 수 없습니다. 두 곡선에 공통인수가 없으므로 베주 정리의 $9$는 그대로 맞는데, 한 점에서 단순하게 만나는 대신 두 점에 몰려 있습니다.
:::

:::counterexample[실수에서만 특이점이 없는 삼차곡선]
$\mathbb{R}$ 위의 $F = Z(X^2 + Y^2 - Z^2)$은 원과 무한원직선입니다. 실수점에서는 두 인수가 함께 $0$이 되지 않고 각 인수에 특이점이 없으므로 $F$는 $\mathbb{R}$ 위에서 특이점이 없습니다. 그러나 [[inflection-point|변곡점]]의 (5)와 (4)의 (i)에 의해 변곡점은 하나도 없습니다. $\mathbb{C}$ 위에서는 두 인수가 $[1 : i : 0]$과 $[1 : -i : 0]$에서 만나 특이점이 됩니다. (6)의 가정은 $F$가 아니라 $F^\iota$에 특이점이 없다는 것입니다.
:::

## 확인 질문

:::check[변곡점에서의 접선이 다른 변곡점을 지날 수 있습니까?]
기약인 삼차곡선에서는 지날 수 없습니다. 변곡점 $P$에서의 접선 위에 있는 $F$의 점은 $P$뿐이기 때문입니다(변곡점의 (4)의 (ii)). 그래서 (5)의 직선 열두 개는 아홉 접선과 모두 다릅니다.
:::

:::check[변곡점이 아닌 점 $O$를 항등원으로 하면 $\mathsf{Fl}(F)$는 부분군입니까?]
아닙니다. 부분군이면 항등원 $O$를 품어야 하는데 $O$가 변곡점이 아닙니다. 이때 변곡점은 $3 \cdot P = N$인 점이고 $N = \mathsf{t}(O, O) \ne O$입니다. 변곡점 $P_1$이 하나 있으면 나머지는 $3 \cdot T = O$인 $T$를 $P_1$에 더해 얻습니다.
:::

:::check[(4)의 (i)에서 $\delta$에 중근이 없다는 것을 쓰지 않으면 무엇이 빠집니까?]
$\delta$의 서로 다른 근이 넷이라는 것이 빠집니다. 근이 겹치면 $x$좌표가 셋 이하가 되고 점은 $7$개 이하입니다. $(a, b)$가 타원곡선이라는 가정, 곧 $F$에 특이점이 없다는 가정이 여기서 쓰입니다. 실제로 $a = b = 0$이면 $\delta = 3X^4$입니다.
:::
