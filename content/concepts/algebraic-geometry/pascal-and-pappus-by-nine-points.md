---
title: 아홉 점의 정리로 다시 보는 파스칼과 파포스
title_en: Pascal and Pappus Revisited via the Nine-Point Theorem
aliases: [파스칼 정리의 다른 증명, 파포스 정리의 다른 증명, 육각형의 아홉 점, 아홉 점 조건, Pascal theorem by Cayley–Bacharach, Pappus theorem by Cayley–Bacharach, eight implies nine]
kind: corollary
field: algebraic-geometry
msc: ["14H50", "51N15"]
level: undergrad
summary: 육각형의 변을 번갈아 두 묶음으로 나누면 직선 셋씩이 아홉 점에서 만난다. 이 아홉 점이 서로 다를 때, 마주 보는 변의 세 교점이 한 직선 위에 있는 것은 정확히 여섯 꼭짓점을 지나는 이차곡선이 있을 때임을 케일리–바카라크 정리로 증명한다. 파스칼 정리와 파포스 정리가 함께 따라온다.
requires: [field, projective-plane-over-a-field, lines-in-the-projective-plane, plane-algebraic-curve, line-and-plane-curve, parametrization-of-a-conic, five-points-determine-a-conic, pascal-theorem, pappus-theorem, multiplicity-of-a-point-on-a-curve, intersection-multiplicity, intersection-multiplicity-lower-bound, bezout-inequality, cayley-bacharach-theorem]
proof: full
sources:
  - ref: traves-converse-pascal
    loc: "3절 A Generalization of the Braikenridge–Maclaurin Theorem, Theorem 8 앞의 두 문단, p.12"
    checked: original
    note: "출처는 변 셋씩으로 만든 두 삼차곡선에 '8 ⇒ 9 Theorem' 을 써서 파스칼 정리와 그 역을 이끌어 낸다. 앞의 것은 이차곡선과 두 교점을 지나는 직선을 합친 삼차곡선이 여덟 점을 지난다는 것으로, 뒤의 것은 직선 L 과 다섯 점을 지나는 이차곡선을 합친 삼차곡선이 여덟 점을 지난다는 것으로 얻는다. (2)의 (i)의 두 방향이 이 두 길이다. 출처가 'The point cannot lie on Q' 라고만 적은 곳은 (2)의 (ii)에서, 아홉째 점이 L 위에 있을 수 없다는 곳은 (2)의 증명에서 보인다."
  - ref: traves-converse-pascal
    loc: "1절 Introduction, Theorem 1, Theorem 2, p.2, Theorem 3, p.4"
    checked: original
    note: "Theorem 3 은 세 직선이 다른 세 직선과 아홉 점에서 만나고 그 가운데 셋이 한 직선 위에 있으면 나머지 여섯 점이 이차곡선 위에 있다는 진술이다. (2)의 (i)에서 이차곡선이 있다는 쪽과 가정이 같다. Theorem 1 은 파포스 정리, Theorem 2 는 파스칼 정리이다."
  - ref: katz-curves-in-cages
    loc: "2절 Pascal's Mystic Hexagram, Theorem 2.1, p.2, Theorem 2.2, Theorem 2.3 (Cage Theorem for Cubics), p.3"
    checked: original
    note: "출처는 육각형의 변을 두 색으로 번갈아 칠해 얻은 아홉 점을 (3 × 3)-cage 의 점이라 하고, Theorem 2.2 에서 이차곡선에 내접하는 육각형이면 아홉 점이 모두 이차곡선과 직선을 합친 삼차곡선 위에 있다고 진술한다. 그 삼차식이 (2)의 (ii)의 CL 이다."
  - ref: chen-napkin
    loc: "Bonus: Bézout's theorem 장의 Applications 절, tex/alg-geom/bezout.tex:452–521"
    checked: original
    note: "출처는 파스칼 정리를 베주 정리로 증명한 뒤 그것이 케일리–바카라크 정리의 특별한 경우라고 적는다. 세 교점이 이차곡선 위에 있지 않다는 것도 증명의 마지막에 쓴다. (2)의 (ii)가 그것을 증명한다."
  - ref: ciliberto-miranda-pascal
    loc: "1.1절 The case d = 2, Theorem 1, p.2, 그 증명과 뒤의 문단, p.3"
    checked: original
    note: "출처는 여섯 점이 이차곡선 위에 있을 조건과 세 교점이 한 직선 위에 있을 조건을 나타내는 두 행렬식이 같은 다항식임을 컴퓨터 대수로 확인하고, 점이 두 직선 위에 셋씩 놓이는 파포스 정리도 여기서 나온다고 적는다. 두 정리를 한 진술로 다룬다는 점이 이 항목과 같고 증명은 다르다."
status: reviewed
review_note: "2026-12-23 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-23
added: 2026-12-23
---

:::statement
$k$가 [[field|체]]라 하자. $\mathbb{P}^2(k)$는 [[projective-plane-over-a-field|체 위의 사영평면]], 직선, 직선 $PQ$, "한 직선 위에 있다"는 [[lines-in-the-projective-plane|사영평면의 직선]], 기약, 공통인수, 직선의 식, "지난다"는 [[plane-algebraic-curve|사영평면의 대수곡선]], 이차곡선은 [[parametrization-of-a-conic|기약 이차곡선의 매개화]]의 것이다. 이차곡선은 기약이 아니어도 된다. 공통점은 [[bezout-inequality|베주 부등식]], $\mathsf{i}_P$는 [[intersection-multiplicity|교점의 중복도]]의 것이다.

$P_1, \dots, P_6$이 $\mathbb{P}^2(k)$의 서로 다른 여섯 점이라 하자. 번호와 변은 [[pascal-theorem|파스칼 정리와 그 역]]에서처럼 쓴다. 곧 번호에 수를 더해 $6$을 넘으면 $6$을 빼고, $\ell_i$는 직선 $P_iP_{i+1}$이며, $j \in \{1, 2, 3\}$이고 $\ell_j \ne \ell_{j+3}$일 때 두 직선의 교점이 $Q_j$이다. $\ell_i$의 식을 $L_i$라 하고
$$
F = L_1L_3L_5, \qquad G = L_2L_4L_6
$$
이라 하자. 다음 두 조건이 모두 성립할 때 $P_1, \dots, P_6$이 **아홉 점 조건**을 만족한다고 한다.

- (가) $\ell_1, \ell_3, \ell_5$는 어느 것도 $\ell_2, \ell_4, \ell_6$ 가운데 하나와 같지 않다.
- (나) 아홉 점 $P_1, \dots, P_6, Q_1, Q_2, Q_3$이 서로 다르다.

(가)에 의해 $Q_1, Q_2, Q_3$이 정해지므로 (나)는 뜻이 있다.

1. (아홉 공통점) 아홉 점 조건을 만족하면 $F$와 $G$에는 공통인수가 없고, $F$와 $G$의 공통점은 정확히 이 아홉 점이며, 아홉 점 모두에서 $\mathsf{i}_P(F, G) = 1$이다.
2. (여섯 점과 세 점) 아홉 점 조건을 만족한다고 하자.
   - (i) $Q_1, Q_2, Q_3$이 한 직선 위에 있는 것은 정확히 $P_1, \dots, P_6$을 모두 지나는 이차곡선이 있을 때이다.
   - (ii) (i)이 성립하면 그 이차곡선 $C$는 하나뿐이고, $Q_1, Q_2, Q_3$은 $C$ 위에 있지 않다. $Q_1, Q_2, Q_3$을 지나는 직선의 식을 $L$이라 하면 $CL = aF + bG$인 $a, b \in k$가 있다.
   - (iii) (ii)의 $C$가 기약인 것은 정확히 $P_1, \dots, P_6$ 가운데 어느 셋도 한 직선 위에 있지 않을 때이다. $C$가 기약이 아니면 $C$는 서로 다른 두 직선의 식의 곱이고, 한 직선 위에 $P_1, P_3, P_5$가, 다른 직선 위에 $P_2, P_4, P_6$이 있다.
3. (파스칼 정리) $P_1, \dots, P_6$이 기약 이차곡선 위에 있으면 아홉 점 조건을 만족한다. 따라서 $Q_1, Q_2, Q_3$은 한 직선 위에 있다.
4. (파포스 정리) $\ell$, $m$, $I$와 $A_1, A_2, A_3$, $B_1, B_2, B_3$이 [[pappus-theorem|파포스 정리]]의 (1)의 가정을 만족한다고 하자. $P_1, \dots, P_6$을 차례로 $A_1, B_2, A_3, B_1, A_2, B_3$이라 하면 아홉 점 조건을 만족하고, $Q_1, Q_2, Q_3$은 차례로 그 항목의 $C_3, C_1, C_2$이다. 따라서 $C_1, C_2, C_3$은 한 직선 위에 있다.

**앞 항목과의 비교.** (3)과 (4)는 아무 체에서나 성립하고, 가정은 파스칼 정리와 그 역의 (1), 파포스 정리의 (1)과 같다. 증명만 다르다. (2)의 (i)에서 이차곡선이 있다는 쪽은 파스칼 정리와 그 역의 (3)과 가정이 다르다. 그 항목은 어느 셋도 한 직선 위에 있지 않다고 가정하고 기약 이차곡선을 얻는다. 여기서는 아홉 점 조건을 가정하고, 이차곡선은 (iii)처럼 두 직선일 수도 있다. $\ell_j = \ell_{j+3}$인 $j$가 있는 육각형, $\ell_i = \ell_{i+1}$인 $i$가 있는 육각형, 아홉 점 가운데 같은 점이 있는 육각형은 (1)과 (2)가 다루지 않는다.
:::

:::english
Let $k$ be a field. $\mathbb{P}^2(k)$ is that of the entry on the projective plane over a field; lines, the line $PQ$ and "lie on one line" are those of the entry on lines in the projective plane; irreducible curves, common factors, the equation of a line and "passes through" are those of the entry on algebraic curves in the projective plane; conics are those of the entry on the parametrization of an irreducible conic, and need not be irreducible. Common points are those of the entry on Bézout's inequality, and $\mathsf{i}_P$ is the intersection multiplicity.

Let $P_1, \dots, P_6$ be six distinct points of $\mathbb{P}^2(k)$. Indices and sides are as in the entry on Pascal's theorem and its converse: when a number is added to an index and the result exceeds $6$ we subtract $6$, $\ell_i$ is the line $P_iP_{i+1}$, and for $j \in \{1, 2, 3\}$ with $\ell_j \ne \ell_{j+3}$ the intersection point of these two lines is $Q_j$. Let $L_i$ be an equation of $\ell_i$ and put
$$
F = L_1L_3L_5, \qquad G = L_2L_4L_6.
$$
We say that $P_1, \dots, P_6$ satisfy the **nine-point condition** if both of the following hold.

- (a) None of $\ell_1, \ell_3, \ell_5$ equals one of $\ell_2, \ell_4, \ell_6$.
- (b) The nine points $P_1, \dots, P_6, Q_1, Q_2, Q_3$ are distinct.

By (a) the points $Q_1, Q_2, Q_3$ are defined, so (b) makes sense.

1. (Nine common points) Under the nine-point condition, $F$ and $G$ have no common factor, their common points are exactly these nine points, and $\mathsf{i}_P(F, G) = 1$ at each of them.
2. (Six points and three points) Assume the nine-point condition.
   - (i) $Q_1, Q_2, Q_3$ lie on one line if and only if there is a conic passing through all of $P_1, \dots, P_6$.
   - (ii) If (i) holds, that conic $C$ is unique, and $Q_1, Q_2, Q_3$ do not lie on $C$. If $L$ is an equation of the line through $Q_1, Q_2, Q_3$, there are $a, b \in k$ with $CL = aF + bG$.
   - (iii) The conic $C$ of (ii) is irreducible if and only if no three of $P_1, \dots, P_6$ lie on one line. If $C$ is not irreducible, it is the product of equations of two distinct lines, one containing $P_1, P_3, P_5$ and the other containing $P_2, P_4, P_6$.
3. (Pascal's theorem) If $P_1, \dots, P_6$ lie on an irreducible conic, they satisfy the nine-point condition. Hence $Q_1, Q_2, Q_3$ lie on one line.
4. (Pappus's theorem) Let $\ell$, $m$, $I$ and $A_1, A_2, A_3$, $B_1, B_2, B_3$ satisfy the assumptions of (1) of the entry on Pappus's theorem. If $P_1, \dots, P_6$ are $A_1, B_2, A_3, B_1, A_2, B_3$ in this order, they satisfy the nine-point condition, and $Q_1, Q_2, Q_3$ are the points $C_3, C_1, C_2$ of that entry, in this order. Hence $C_1, C_2, C_3$ lie on one line.

**Comparison with the earlier entries.** (3) and (4) hold over any field, with the same assumptions as (1) of the entry on Pascal's theorem and its converse and (1) of the entry on Pappus's theorem; only the proofs differ. The part of (2)(i) that produces a conic has a different assumption from (3) of the entry on Pascal's theorem and its converse. That entry assumes that no three points lie on one line and obtains an irreducible conic. Here we assume the nine-point condition, and the conic may be a pair of lines as in (iii). Hexagons with $\ell_j = \ell_{j+3}$ for some $j$, hexagons with $\ell_i = \ell_{i+1}$ for some $i$, and hexagons for which two of the nine points coincide are not covered by (1) and (2).
:::

## 직관

육각형의 변을 번갈아 빨강과 파랑으로 칠해 봅시다. 빨간 직선 셋과 파란 직선 셋은 짝을 지으면 아홉 번 만납니다. 그 가운데 여섯은 이웃한 두 변이 만나는 꼭짓점이고, 나머지 셋이 마주 보는 변의 교점 $Q_1, Q_2, Q_3$입니다. 빨간 직선 셋을 곱한 $F$와 파란 직선 셋을 곱한 $G$는 두 삼차곡선이고, 아홉 점은 이 두 삼차곡선의 공통점입니다.

아홉 점의 정리는 여덟 점을 지나는 삼차곡선이 아홉째 점도 지난다고 말합니다. 여기에 넣을 삼차곡선은 이차곡선과 직선을 합친 것입니다. 이차곡선이 꼭짓점 여섯을 맡고 직선이 $Q_1, Q_2$를 맡으면 여덟 점이 채워지고, 아홉째 점 $Q_3$은 이차곡선 위에 있을 수 없으니 직선 위에 있습니다. 거꾸로 직선이 $Q_1, Q_2, Q_3$을 맡고 이차곡선이 꼭짓점 다섯을 맡으면, 아홉째 점인 여섯째 꼭짓점은 직선 위에 있을 수 없으니 이차곡선 위에 있습니다. 두 방향은 여덟 점을 나누어 맡기는 방법만 다릅니다.

이 증명은 이차곡선이 기약인지 묻지 않습니다. 매개식을 쓰지 않기 때문입니다. 그래서 파스칼 정리와 파포스 정리가 한 진술에 들어갑니다. 아홉 점 조건 아래에서 세 교점이 한 직선 위에 있는 경우는 둘뿐이라는 것이 (2)의 (iii)입니다. 여섯 점이 기약 이차곡선 위에 있거나, 두 직선에 번갈아 놓입니다.

## 증명

:::idea
$F$와 $G$에 케일리–바카라크 정리를 쓴다. $m = n = 3$이므로 삼차식 $H$를 넣을 수 있다. $H$는 이차곡선의 식과 직선의 식의 곱으로 잡고, 여덟 점에서 $0$임을 확인한 뒤, 아홉째 점이 두 인수 가운데 어느 쪽의 영점인지 가린다. (3)과 (4)는 아홉 점 조건을 확인하면 된다.
:::

:::hint
$\ell_i$와 $\ell_{i+1}$의 교점은 무엇입니까? 그것을 써서 $Q_1$이 이차곡선 $C$ 위에 있을 때 $\ell_1$ 위에 있는 $C$의 점을 세어 보세요.
:::

:::hint
$Q_1, Q_2, Q_3$이 직선 $\ell$ 위에 있고 $P_6$도 $\ell$ 위에 있다면, $\ell$은 어느 변과 같습니까?
:::

:::proof
"대수곡선 항목"은 [[plane-algebraic-curve|사영평면의 대수곡선]]을, "아홉 점의 정리"는 [[cayley-bacharach-theorem|케일리–바카라크 정리]]의 (3)을 뜻한다. 점 $P_i$는 $\ell_{i-1}$과 $\ell_i$ 위에 있다($\ell_0 = \ell_6$으로 쓴다). 두 번호는 홀짝이 다르다.

**(1)의 증명.** 대수곡선 항목의 (2)와 (3)의 (ii)에 의해 $F$의 기약인수는 $L_1, L_3, L_5$의 상수배이고 $G$의 기약인수는 $L_2, L_4, L_6$의 상수배이다. (가)에 의해 $F$와 $G$에 공통인 기약인수가 없으므로 그 항목의 (5)에 의해 공통인수가 없다. $P_i$는 홀수 번호의 변 하나와 짝수 번호의 변 하나 위에 있고, $Q_j$는 $\ell_j$와 $\ell_{j+3}$ 위에 있다. 따라서 아홉 점은 모두 $F$와 $G$의 공통점이다. [[bezout-inequality|베주 부등식]]의 (1)에 의해 공통점은 $9$개 이하이므로 이 아홉 점이 전부이다. 공통점에서는 두 곡선의 점의 중복도가 모두 $1$ 이상이므로([[multiplicity-of-a-point-on-a-curve|점에서 곡선의 중복도, 특이점과 접선]]의 (2)의 (i)) [[intersection-multiplicity-lower-bound|교점의 중복도와 점의 중복도]]의 (1)에 의해 교점의 중복도도 $1$ 이상이다. 베주 부등식의 (2)에 의해 그 합이 $9$ 이하이므로 모두 $1$이다.

그러므로 $F$와 $G$는 $m = n = 3$으로 아홉 점의 정리의 가정을 만족한다. $3 \le m + n - 3$이므로 이 정리의 $H$로 $3$차 동차다항식을 쓸 수 있다.

**(2)의 증명.** 아홉 점 조건을 만족한다고 하자. (가)에 의해 $\ell_i \ne \ell_{i+1}$이고 $\ell_i \ne \ell_{i+3}$이다. $\ell_i$와 $\ell_{i+1}$의 교점은 $P_{i+1}$이다.

*(a) $C$가 $P_1, \dots, P_6$을 지나는 이차곡선이면 $Q_1, Q_2, Q_3$은 $C$ 위에 있지 않다.* $Q_j$가 $C$ 위에 있다고 하자. (나)에 의해 $\ell_j$ 위에는 $C$의 서로 다른 세 점 $P_j, P_{j+1}, Q_j$가 있으므로 [[line-and-plane-curve|직선과 곡선의 교점]]의 (3)에 의해 $L_j \mid C$이다. $\ell_{j+3}$ 위의 $P_{j+3}, P_{j+4}, Q_j$에서 같은 까닭으로 $L_{j+3} \mid C$이다. $\ell_j \ne \ell_{j+3}$이므로 $C$는 $L_jL_{j+3}$의 상수배이고, $P_{j+2}$는 $\ell_j$나 $\ell_{j+3}$ 위에 있다. 앞의 경우 $\ell_j$는 $P_{j+1}$과 $P_{j+2}$를 지나므로 $\ell_{j+1}$과 같고, 뒤의 경우 $\ell_{j+3}$은 $P_{j+2}$와 $P_{j+3}$을 지나므로 $\ell_{j+2}$와 같다. 둘 다 (가)와 어긋난다.

*(b) 한 직선 위에 $P_1, \dots, P_6$ 가운데 넷 이상이 있는 일은 없다.* 그런 직선이 있으면 그 직선 위의 네 점에서 $F$와 $G$가 모두 $0$이고 두 식의 차수는 $3$이므로, 직선과 곡선의 교점의 (3)에 의해 그 직선의 식이 $F$와 $G$를 모두 나눈다. (1)과 어긋난다.

*(i)의 증명.* $P_1, \dots, P_6$을 지나는 이차곡선 $C$가 있다고 하자. $Q_1 \ne Q_2$이므로 직선 $Q_1Q_2$의 식 $L$이 있다. $H = CL$은 $3$차 동차다항식이고, $Q_3$이 아닌 여덟 공통점에서 $0$이다. 아홉 점의 정리에 의해 $H(Q_3) = 0$이다. (a)에 의해 $C(Q_3) \ne 0$이므로 $L(Q_3) = 0$이다. 곧 $Q_1, Q_2, Q_3$은 한 직선 위에 있다.

거꾸로 $Q_1, Q_2, Q_3$이 직선 $\ell$ 위에 있다고 하고 $\ell$의 식을 $L$이라 하자. $P_6$은 $\ell$ 위에 있지 않다. $P_6$이 $\ell$ 위에 있다고 하면, $\ell$과 $\ell_5$는 서로 다른 두 점 $P_6$과 $Q_2$를 모두 지나므로 $\ell = \ell_5$이다. 그러면 $Q_1$은 $\ell_4$와 $\ell_5$ 위에 있으므로 $P_5$이고, 이것은 (나)와 어긋난다. [[five-points-determine-a-conic|다섯 점을 지나는 이차곡선]]의 (1)에 의해 $P_1, \dots, P_5$를 지나는 이차곡선 $C$가 있다. $H = CL$은 $P_6$이 아닌 여덟 공통점에서 $0$이므로 아홉 점의 정리에 의해 $H(P_6) = 0$이다. $L(P_6) \ne 0$이므로 $C(P_6) = 0$이다. 따라서 $C$는 $P_1, \dots, P_6$을 모두 지난다.

*(ii)의 증명.* (b)에 의해 $P_1, \dots, P_5$ 가운데 어느 넷도 한 직선 위에 있지 않으므로, 다섯 점을 지나는 이차곡선의 (2)에 의해 $C$는 하나뿐이다. $Q_1, Q_2, Q_3$이 $C$ 위에 있지 않다는 것은 (a)이다. $CL$은 아홉 점에서 모두 $0$인 $3$차 동차다항식이므로, 아홉 점의 정리에 의해 $CL = aF + bG$이고 $a$와 $b$는 $0$차 동차다항식이거나 $0$, 곧 $k$의 원소이다.

*(iii)의 증명.* $P_1, \dots, P_6$ 가운데 셋을 지나는 직선이 있으면 그 직선의 식이 $C$를 나누므로(직선과 곡선의 교점의 (3)) $C$는 기약이 아니다. 거꾸로 $C$가 기약이 아니면 대수곡선 항목의 (3)의 (ii)에 의해 $C$는 두 직선의 식의 곱이고, 여섯 점은 저마다 두 직선 가운데 하나 위에 있다. (b)에 의해 직선마다 많아야 세 점이 있으므로, 두 직선은 서로 다르고 여섯 점을 셋씩 나누어 품는다. 이제 직선 $n$이 여섯 점 가운데 꼭 셋을 품는다고 하자. $n$이 번호가 이웃한 두 점 $P_i, P_{i+1}$을 품으면 $n = \ell_i$이고, 셋째 점은 $P_{i+2}, P_{i+3}, P_{i+4}, P_{i+5}$ 가운데 하나이다.

- $P_{i+2}$이면 $\ell_i = \ell_{i+1}$이고, $P_{i+5}$이면 $\ell_{i+5} = \ell_i$이다. 둘 다 (가)와 어긋난다.
- $P_{i+3}$이나 $P_{i+4}$이면 이 점은 $\ell_i$와 $\ell_{i+3}$의 교점이므로 $Q_1, Q_2, Q_3$ 가운데 하나와 같다. (나)와 어긋난다.

따라서 $n$ 위의 세 점은 어느 둘도 번호가 이웃하지 않으므로 $P_1, P_3, P_5$이거나 $P_2, P_4, P_6$이다.

**(3)과 (4)에 공통인 사실.** *(c) $\ell_1, \dots, \ell_6$이 서로 다르고, $C$가 $P_1, \dots, P_6$을 지나는 이차곡선이며 $Q_1, Q_2, Q_3$이 $C$ 위에 있지 않으면, 아홉 점 조건을 만족한다.* (가)는 분명하다. $Q_j$는 $C$ 위에 있지 않으므로 어느 $P_i$와도 다르다. $1 \le i < j \le 3$이고 $Q_i = Q_j$라 하자. 이 점은 네 직선 $\ell_i, \ell_{i+3}, \ell_j, \ell_{j+3}$ 위에 있다. $j = i + 1$이면 이 점은 $\ell_i$와 $\ell_{i+1}$의 교점 $P_{i+1}$이고, $i = 1$, $j = 3$이면 $\ell_3$과 $\ell_4$의 교점 $P_4$이다. 어느 경우에나 $C$ 위의 점이므로 가정과 어긋난다.

**(3)의 증명.** $P_1, \dots, P_6$이 기약 이차곡선 $C$ 위에 있다고 하자. $C$의 서로 다른 세 점을 품는 직선이 있으면 그 직선의 식이 $C$를 나누어 $C$가 기약이라는 것과 어긋난다. 따라서 $\ell_i$ 위에 있는 $C$의 점은 $P_i$와 $P_{i+1}$뿐이다. 두 점의 집합 $\{P_i, P_{i+1}\}$은 $i$마다 다르므로 $\ell_1, \dots, \ell_6$은 서로 다르다. $\{P_j, P_{j+1}\}$과 $\{P_{j+3}, P_{j+4}\}$에 공통인 점이 없으므로 $Q_j$는 $C$ 위에 있지 않다. (c)에 의해 아홉 점 조건을 만족하고, (2)의 (i)에 의해 $Q_1, Q_2, Q_3$은 한 직선 위에 있다.

**(4)의 증명.** $A_i$와 $B_j$는 $I$와 다르므로 $A_i$는 $m$ 위에 있지 않고 $B_j$는 $\ell$ 위에 있지 않다. 따라서 여섯 점 $P_1, \dots, P_6$은 서로 다르고, 직선 $A_iB_j$는 $\ell$, $m$과 다르며 $\ell$과는 $A_i$에서만, $m$과는 $B_j$에서만 만난다. 여섯 변은 차례로 $A_1B_2$, $A_3B_2$, $A_3B_1$, $A_2B_1$, $A_2B_3$, $A_1B_3$이다. $\ell$, $m$과 만나는 점의 쌍이 서로 다르므로 여섯 변은 서로 다르다. 마주 보는 변은 $A_1B_2$와 $A_2B_1$, $A_3B_2$와 $A_2B_3$, $A_3B_1$과 $A_1B_3$이므로 $Q_1, Q_2, Q_3$은 차례로 $C_3, C_1, C_2$이다.

$\ell$의 식과 $m$의 식의 곱을 $C$라 하면 $C$는 $P_1, \dots, P_6$을 지나는 이차곡선이다. 마주 보는 두 변은 $\ell$과 서로 다른 점에서 만나고 $m$과도 서로 다른 점에서 만나므로, $Q_j$는 $\ell$ 위에도 $m$ 위에도 있지 않다. 곧 $C$ 위에 있지 않다. (c)에 의해 아홉 점 조건을 만족하고, (2)의 (i)에 의해 $Q_1, Q_2, Q_3$은 한 직선 위에 있다.
:::

## 예시와 반례

:::example[쌍곡선 위의 육각형과 세 삼차식]
$k = \mathbb{Q}$이고 $C = XY - Z^2$이라 합시다. 좌표평면의 점 $(a, \tfrac{1}{a})$은 $C$ 위에 있고, $a$, $b$에 해당하는 두 점을 지나는 직선은 $x + aby = a + b$입니다. $a$가 차례로 $1, 2, 3, -1, -2, -3$인 여섯 점을 잡으면
$$
\begin{aligned}
F &= (X + 2Y - 3Z) \\
&\quad \cdot (X - 3Y - 2Z) \\
&\quad \cdot (X + 6Y + 5Z), \\
G &= (X + 6Y - 5Z) \\
&\quad \cdot (X + 2Y + 3Z) \\
&\quad \cdot (X - 3Y + 2Z)
\end{aligned}
$$
입니다. 마주 보는 변은 서로 평행하고 $Q_1 = [-2 : 1 : 0]$, $Q_2 = [-6 : 1 : 0]$, $Q_3 = [3 : 1 : 0]$입니다. 세 점을 지나는 직선은 무한원직선이고 그 식은 $Z$입니다. 두 곱을 펼쳐 빼면
$$
F - G = -60\,Z(XY - Z^2)
$$
입니다. (2)의 (ii)의 등식 $CL = aF + bG$가 $a = -\tfrac{1}{60}$, $b = \tfrac{1}{60}$으로 성립합니다.
:::

:::example[원소가 셋인 체의 파포스 육각형]
$k = \mathbb{Z}_3$에서 $\ell$을 $y = 0$, $m$을 $x = 0$이라 하고 원소를 $0, 1, 2$로 줄여 씁시다. 직선마다 점이 넷이므로 $I = [0 : 0 : 1]$이 아닌 점은 직선마다 꼭 셋입니다. $A_1 = [1 : 0 : 0]$, $A_2 = [1 : 0 : 1]$, $A_3 = [2 : 0 : 1]$, $B_1 = [0 : 1 : 0]$, $B_2 = [0 : 1 : 1]$, $B_3 = [0 : 2 : 1]$이라 합시다.

- $A_1B_2$는 $y = z$, $A_2B_1$은 $x = z$이고 $C_3 = [1 : 1 : 1]$입니다.
- $A_3B_2$는 $x + 2y + z = 0$, $A_2B_3$은 $x + 2y + 2z = 0$이고 $C_1 = [1 : 1 : 0]$입니다.
- $A_3B_1$은 $x = 2z$, $A_1B_3$은 $y = 2z$이고 $C_2 = [2 : 2 : 1]$입니다.

아홉 점은 서로 다르고 세 교점은 직선 $x = y$ 위에 있습니다. 이 직선은 $I$도 지납니다.
:::

:::counterexample[꼭짓점이 마주 보는 변 위에 놓인 육각형]
$k = \mathbb{Q}$이고 좌표평면에서 $P_1, \dots, P_6$이 차례로 $(0, 0)$, $(1, 0)$, $(1, 1)$, $(2, 0)$, $(3, 2)$, $(0, 1)$이라 합시다. $\ell_1$은 $y = 0$이고 $P_4$를 지납니다. 그래서 $\ell_1$과 $\ell_4$의 교점은 $Q_1 = P_4$입니다. $F$와 $G$의 공통점은 여섯 꼭짓점과 $Q_2 = (1, \tfrac{4}{3})$, $Q_3 = (0, 2)$의 여덟 개뿐입니다. 서로 다른 아홉 공통점이 없으므로 아홉 점의 정리를 이 꼴로 쓸 수 없습니다. (2)의 가정 (나)는 이런 육각형을 뺍니다.
:::

## 확인 질문

:::check[(2)의 (i)에서 $Q_1, Q_2$를 지나는 직선 대신 $Q_1$만 지나고 $Q_2$를 지나지 않는 직선을 쓰면 증명의 어디가 막힙니까?]
$H = CL$이 $Q_2$에서 $0$이 아닙니다. $Q_2$는 $C$ 위에 있지 않고 $L$의 직선 위에도 있지 않기 때문입니다. 그러면 $H$는 아홉 공통점 가운데 일곱에서만 $0$이라는 것이 보장되어 아홉 점의 정리를 쓸 수 없습니다. 이 정리는 한 점을 뺀 나머지 여덟 점 모두에서 $0$일 것을 요구합니다.
:::

:::check[원소가 셋인 체에서 아홉 점 조건을 만족하고 $Q_1, Q_2, Q_3$이 한 직선 위에 있는 육각형의 꼭짓점은 어떻게 놓입니까?]
두 직선에 번갈아 셋씩 놓입니다. (2)의 (i)에 의해 여섯 점을 지나는 이차곡선 $C$가 있습니다. $C$가 기약이면 그 위에 서로 다른 여섯 점이 있으므로 파스칼 정리와 그 역의 (2)에 의해 체의 원소가 다섯 이상이어야 합니다. 원소가 셋이므로 $C$는 기약이 아니고, (2)의 (iii)에 의해 $P_1, P_3, P_5$가 한 직선 위에, $P_2, P_4, P_6$이 다른 직선 위에 있습니다.
:::
