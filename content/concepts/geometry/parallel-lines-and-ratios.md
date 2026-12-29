---
title: 평행선과 선분의 비
title_en: Parallel Lines and Ratios of Segments
aliases: [평행선과 비례, 탈레스의 비례 정리, 중점연결정리, 삼각형의 중점연결정리, 평행선 사이의 선분의 비, 사다리꼴, 사다리꼴의 중점연결정리, intercept theorem, basic proportionality theorem, midsegment theorem, midline theorem, trapezoid, trapezium]
kind: theorem
field: geometry
msc: ["51M04", "51N10"]
level: undergrad
summary: "삼각형의 두 변을 늘인 직선 위에서 같은 비로 잡은 두 점을 이으면 셋째 변과 평행하고, 역도 성립한다. 평행한 세 직선이 두 직선을 자르는 선분의 비는 서로 같다. 삼각형의 두 변의 중점을 잇는 선분은 셋째 변과 평행하고 길이가 절반이다. 사다리꼴의 대각선과 옆변이 만나는 점도 비로 정해진다."
requires: [real-number-arithmetic, order-properties-of-reals, modulus-of-complex-number, segments-and-rays-in-the-plane, plane-dot-and-cross, equations-of-a-line-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, parallel-lines-and-transversals, convex-quadrilateral, similarity-of-the-plane, similar-triangles]
proof: full
sources:
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, B The transversal property, 7.11, 7.12 Exercise, p.53; 6 Similar triangles, A Similarity conditions, 6.3 Exercise, p.45; 8 Triangle geometry, C Medians and centroid, 8.7 Exercise, p.60"
    checked: original
    note: "7.11 은 두 꼭짓점 A, B 사이의 점 P 를 지나고 AC 와 평행한 직선이 변 BC 와 만나며 생긴 작은 삼각형이 처음 삼각형과 닮았다는 것, 따라서 AB/PB = CB/QB 라는 것을 보이라는 연습문제이다. (2)와 같은 내용이다. 7.12 는 자와 컴퍼스로 선분을 삼등분하라는 문제이고, 예시 '선분을 셋으로 똑같이 나누기'의 계산이 그 바탕이다. 6.3 은 세 변의 중점이 이루는 삼각형에 관한 문제로 (4)와 이어진다. 8.7 은 네 변의 중점이 평행사변형을 이룬다는 연습문제이고, (4)의 앞 문장을 대각선으로 나뉜 두 삼각형에 쓰면 나온다."
  - ref: planetmath-geometry
    loc: "intercept theorem, 51-01-InterceptTheorem.tex:51–67; triangle mid-segment theorem, 51M04-TriangleMidsegmentTheorem.tex:55–79"
    checked: original
    note: "앞의 항목은 만나는 두 직선을 평행선들이 자를 때 대응하는 선분의 비가 같다고 진술하고, 높이가 같은 삼각형의 넓이의 비가 밑변의 비라는 것으로 증명한다. 뒤의 항목은 (4)의 앞 문장을 벡터 계산으로 증명하며, 이 항목의 계산과 같다. 덧붙인 말에서 볼록 사각형의 네 변의 중점이 평행사변형을 이룬다는 따름을 적는다."
  - ref: planetmath-geometry
    loc: "trapezoid, 51-00-Trapezoid.tex:38–81; median of trapezoid, 51M04-MedianOfTrapezoid.tex:52–65; n-section of line segment with compass and straightedge, 51F99-NsectionOfLineSegmentWithCompassAndStraightedge.tex:48–77; construction of fourth proportional, 51M15-ConstructionOfFourthProportional.tex:50–54"
    checked: original
    note: "첫 항목은 적어도 한 쌍의 마주 보는 변이 평행한 사각형을 사다리꼴이라 하고, 정확히 한 쌍이어야 한다는 관례도 있다고 적는다. 둘째 항목은 두 옆변의 중점을 잇는 선분이 밑변과 평행하고 길이가 평균이라는 것, 곧 (5)의 (i)을 벡터로 증명하며 이 항목의 계산과 같다. 출처의 진술은 두 legs 의 평균이라고 적지만 증명은 평행한 두 밑변의 평균을 얻는다. 셋째 항목은 선분을 n 등분하는 작도를 적고 n = 3 인 경우를 닮은 삼각형으로 증명한다. 예시 '선분을 셋으로 똑같이 나누기'와 같은 그림이다. 넷째 항목은 a : b = c : x 인 x 를 평행선으로 작도하고 근거로 intercept theorem 을 든다. (2)의 비를 쓰는 작도이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 직선, 중점, "사이에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], 평행은 [[parallel-lines-and-transversals|평행선과 엇각]], 볼록 사각형과 대각선은 [[convex-quadrilateral|볼록 사각형과 평행사변형]], 닮음은 [[similar-triangles|삼각형의 닮음 조건]], 중심 닮음 $\operatorname{dil}_{P,k}$는 [[similarity-of-the-plane|평면의 닮음사상]]의 것이다.

다음이 성립한다.

1. (**같은 비로 잡은 두 점**) $ABC$가 삼각형이고 $s$, $t$가 $0$이 아닌 실수이며
   $$
   \begin{aligned}
   B' &= A + s(B - A), \\
   C' &= A + t(C - A)
   \end{aligned}
   $$
   라 하자. 직선 $B'C'$이 직선 $BC$와 평행한 것은 정확히 $s = t$일 때이다. 이때 $B' = \operatorname{dil}_{A,s}(B)$, $C' = \operatorname{dil}_{A,s}(C)$이고 $C' - B' = s(C - B)$이며, 삼각형 $AB'C'$은 삼각형 $ABC$와 닮았고 닮음비는 $|s|$이다.
2. (**한 변과 평행한 직선**) $ABC$가 삼각형이고 $P$가 $A$와 $B$ 사이에 있다고 하자. $P$를 지나고 직선 $BC$와 평행한 직선은 직선 $AC$와 정확히 한 점 $Q$에서 만난다. $Q$는 $A$와 $C$ 사이에 있고
   $$
   \begin{gathered}
   \frac{|A - P|}{|P - B|} = \frac{|A - Q|}{|Q - C|}, \\
   \frac{|P - Q|}{|B - C|} = \frac{|A - P|}{|A - B|}
   \end{gathered}
   $$
   이다.
3. (**평행한 세 직선**) $\ell_1$, $\ell_2$, $\ell_3$이 서로 평행하고 서로 다른 세 직선이며, 직선 $m$, $m'$이 이들과 평행하지 않다고 하자. $j = 1, 2, 3$에 대하여 $m$과 $\ell_j$가 만나는 점을 $P_j$, $m'$과 $\ell_j$가 만나는 점을 $Q_j$라 하자. $P_3 - P_1 = \lambda(P_2 - P_1)$인 실수 $\lambda$가 정확히 하나 있고, 같은 $\lambda$에 대하여 $Q_3 - Q_1 = \lambda(Q_2 - Q_1)$이다. 따라서
   $$
   \frac{|P_1 - P_2|}{|P_2 - P_3|} = \frac{|Q_1 - Q_2|}{|Q_2 - Q_3|}
   $$
   이고, $P_2$가 $P_1$과 $P_3$ 사이에 있는 것은 정확히 $Q_2$가 $Q_1$과 $Q_3$ 사이에 있을 때이다.
4. (**중점을 잇는 선분**) $M$이 $A$와 $B$의 중점, $N$이 $A$와 $C$의 중점이면 $N - M = \frac{1}{2}(C - B)$이다. $ABC$가 삼각형이면 직선 $MN$은 직선 $BC$와 평행하고 $|M - N| = \frac{1}{2}|B - C|$이다. 또 $M$을 지나고 직선 $BC$와 평행한 직선은 $N$을 지난다.
5. (**사다리꼴**) 볼록 사각형 $ABCD$에서 직선 $AB$와 직선 $CD$가 평행하면 $ABCD$를 **사다리꼴**(trapezoid)이라 한다. 행렬의 사다리꼴과는 다른 말이고, 평행사변형도 사다리꼴로 센다. 이때 $C - D = \lambda(B - A)$인 양의 실수 $\lambda$가 있고 $\lambda = |C - D|/|A - B|$이다.
   - (i) $A$와 $D$의 중점을 $K$, $B$와 $C$의 중점을 $L$이라 하면 $L - K = \frac{1 + \lambda}{2}(B - A)$이다. 따라서 직선 $KL$은 직선 $AB$와 평행하고 $|K - L| = \frac{1}{2}(|A - B| + |C - D|)$이다.
   - (ii) 두 대각선은 $X = \dfrac{\lambda A + C}{1 + \lambda}$에서 만난다. $\operatorname{dil}_{X,-\lambda}$는 $A$를 $C$로, $B$를 $D$로 옮긴다. 따라서
     $$
     \frac{|X - C|}{|X - A|} = \frac{|X - D|}{|X - B|} = \lambda
     $$
     이다.
   - (iii) $\lambda \ne 1$이면 직선 $AD$와 직선 $BC$는 $E = \dfrac{D - \lambda A}{1 - \lambda}$에서만 만나고, $\operatorname{dil}_{E,\lambda}$는 $A$를 $D$로, $B$를 $C$로 옮긴다. $\lambda = 1$이면 $ABCD$는 평행사변형이고 두 직선은 평행하다.
:::

:::english
Points of the plane, lines, midpoints and "between" are as in "Segments and Rays in the Plane", triangles as in "Barycentric Coordinates with Respect to a Triangle", parallel lines as in "Parallel Lines and Alternate Angles", convex quadrilaterals and diagonals as in "Convex Quadrilaterals and Parallelograms", similar triangles as in "Similar Triangles", and homotheties $\operatorname{dil}_{P,k}$ as in "Similarities of the Plane".

The following hold.

1. (**Two points chosen with ratios**) Let $ABC$ be a triangle, let $s$, $t$ be nonzero real numbers, and put
   $$
   \begin{aligned}
   B' &= A + s(B - A), \\
   C' &= A + t(C - A).
   \end{aligned}
   $$
   The line $B'C'$ is parallel to the line $BC$ if and only if $s = t$. In that case $B' = \operatorname{dil}_{A,s}(B)$, $C' = \operatorname{dil}_{A,s}(C)$, $C' - B' = s(C - B)$, and the triangle $AB'C'$ is similar to the triangle $ABC$ with ratio $|s|$.
2. (**A line parallel to one side**) Let $ABC$ be a triangle and let $P$ lie between $A$ and $B$. The line through $P$ parallel to the line $BC$ meets the line $AC$ in exactly one point $Q$. The point $Q$ lies between $A$ and $C$, and
   $$
   \begin{gathered}
   \frac{|A - P|}{|P - B|} = \frac{|A - Q|}{|Q - C|}, \\
   \frac{|P - Q|}{|B - C|} = \frac{|A - P|}{|A - B|}.
   \end{gathered}
   $$
3. (**Three parallel lines**) Let $\ell_1$, $\ell_2$, $\ell_3$ be three distinct lines parallel to each other, and let $m$, $m'$ be lines not parallel to them. For $j = 1, 2, 3$ let $P_j$ be the point where $m$ meets $\ell_j$ and $Q_j$ the point where $m'$ meets $\ell_j$. There is exactly one real number $\lambda$ with $P_3 - P_1 = \lambda(P_2 - P_1)$, and for the same $\lambda$ we have $Q_3 - Q_1 = \lambda(Q_2 - Q_1)$. Hence
   $$
   \frac{|P_1 - P_2|}{|P_2 - P_3|} = \frac{|Q_1 - Q_2|}{|Q_2 - Q_3|},
   $$
   and $P_2$ lies between $P_1$ and $P_3$ if and only if $Q_2$ lies between $Q_1$ and $Q_3$.
4. (**The segment joining two midpoints**) If $M$ is the midpoint of $A$ and $B$ and $N$ the midpoint of $A$ and $C$, then $N - M = \frac{1}{2}(C - B)$. If $ABC$ is a triangle, the line $MN$ is parallel to the line $BC$ and $|M - N| = \frac{1}{2}|B - C|$. Moreover, the line through $M$ parallel to the line $BC$ passes through $N$.
5. (**Trapezoids**) A convex quadrilateral $ABCD$ in which the lines $AB$ and $CD$ are parallel is called a **trapezoid**. Parallelograms count as trapezoids. (The Korean word is also used for the echelon form of a matrix, which is unrelated.) In a trapezoid there is a positive real number $\lambda$ with $C - D = \lambda(B - A)$, and $\lambda = |C - D|/|A - B|$.
   - (i) If $K$ is the midpoint of $A$ and $D$ and $L$ the midpoint of $B$ and $C$, then $L - K = \frac{1 + \lambda}{2}(B - A)$. Hence the line $KL$ is parallel to the line $AB$ and $|K - L| = \frac{1}{2}(|A - B| + |C - D|)$.
   - (ii) The two diagonals meet at $X = \dfrac{\lambda A + C}{1 + \lambda}$. The homothety $\operatorname{dil}_{X,-\lambda}$ carries $A$ to $C$ and $B$ to $D$. Hence
     $$
     \frac{|X - C|}{|X - A|} = \frac{|X - D|}{|X - B|} = \lambda.
     $$
   - (iii) If $\lambda \ne 1$, the lines $AD$ and $BC$ meet only at $E = \dfrac{D - \lambda A}{1 - \lambda}$, and $\operatorname{dil}_{E,\lambda}$ carries $A$ to $D$ and $B$ to $C$. If $\lambda = 1$, then $ABCD$ is a parallelogram and the two lines are parallel.
:::

## 직관

줄이 그어진 공책 위에 자를 비스듬히 올려놓아 봅시다. 공책의 줄 간격이 모두 같으면, 자가 어떤 각도로 놓이든 줄과 줄 사이에 낀 자의 눈금 길이도 모두 같습니다. 각도에 따라 그 길이 자체는 달라지지만 서로 같다는 것은 변하지 않습니다. (3)은 줄 간격이 고르지 않아도 "비"는 변하지 않는다고 말합니다. 종이띠를 똑같이 다섯 등분하고 싶을 때, 띠를 공책 위에 비스듬히 대어 양 끝을 첫 줄과 여섯째 줄에 맞추고 줄이 지나는 곳마다 표시하면 되는 까닭이 이것입니다.

사다리의 발판을 떠올리면 (1)과 (2)가 보입니다. 꼭대기에서 두 다리를 따라 같은 비율만큼 내려온 두 자리에 발판을 달면 발판은 바닥과 나란합니다. 절반쯤 내려온 곳의 발판은 길이가 바닥 폭의 절반입니다. 이것이 중점을 잇는 선분에 관한 (4)입니다.

사다리꼴은 이런 삼각형의 윗부분을 잘라 낸 것입니다. 옆변을 늘이면 잘려 나간 꼭대기 $E$가 다시 나타나고, 거기서 보면 윗변은 아랫변의 축소판입니다. 대각선이 만나는 점에서 보아도 축소판인데, 이번에는 뒤집혀 있습니다. 그래서 배율이 음수입니다.

## 증명

:::idea
모든 것이 벡터의 실수배를 견주는 계산이다. 평행은 두 방향의 행렬식 꼴이 $0$이라는 말이고, 사다리꼴에서는 $C$를 $D + \lambda(B - A)$로 적으면 나머지가 모두 정해진다.
:::

:::hint[(1)]
$p = B - A$, $q = C - A$로 두고 $\operatorname{crs}(q - p,\ tq - sp)$를 펼쳐라.
:::

:::hint[(3)]
세 직선을 같은 $n$으로 $\operatorname{dot}(n, Z) = k_j$라고 적어라.
:::

:::proof
아래에서 "직선 (4)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "평행 (1)" 등은 [[parallel-lines-and-transversals|평행선과 엇각]], "꼴 (2)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 번호이다.

**1의 증명.** $p = B - A$, $q = C - A$라 하자. $ABC$가 삼각형이므로 $\operatorname{crs}(p, q) \ne 0$이다. $C' - B' = tq - sp$는 $0$이 아니다. $0$이면 $q = (s/t)p$가 되어 $\operatorname{crs}(p, q) = 0$이기 때문이다. 꼴 (2)에 의해
$$
\begin{aligned}
&\operatorname{crs}(q - p,\ tq - sp) \\
&\quad = -s\operatorname{crs}(q, p) - t\operatorname{crs}(p, q) \\
&\quad = (s - t)\operatorname{crs}(p, q)
\end{aligned}
$$
이므로 두 직선이 평행한 것은 정확히 $s = t$일 때이다. $s = t$이면 $B' = \operatorname{dil}_{A,s}(B)$이고 $C' = \operatorname{dil}_{A,s}(C)$이며 $C' - B' = s(q - p) = s(C - B)$이다. $\operatorname{dil}_{A,s}$는 $A$를 고정하고 닮음비가 $|s|$인 닮음사상이므로([[similarity-of-the-plane|평면의 닮음사상]]의 (7)의 (i)) 마지막 말이 성립한다.

**2의 증명.** $P = A + s(B - A)$이고 $0 < s < 1$이다. $Q = A + s(C - A)$라 하면 (1)에 의해 직선 $PQ$는 직선 $BC$와 평행하고, 평행 (2)에 의해 $P$를 지나고 직선 $BC$와 평행한 직선은 이것뿐이다. 이 직선은 직선 $BC$와 평행한데 직선 $AC$는 직선 $BC$와 평행하지 않으므로, 평행 (3)과 (1)에 의해 두 직선은 한 점에서만 만나고 그 점이 $Q$이다. $0 < s < 1$이므로 $Q$는 $A$와 $C$ 사이에 있다. [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)에 의해 첫 식의 양쪽은 모두 $s/(1 - s)$이고, 둘째 식의 양쪽은 모두 $s$이다.

**3의 증명.** 세 직선의 방향 전체가 같으므로 세 직선 모두의 방향인 복소수를 하나 잡아 $in$ 꼴로 적는다. $\ell_j$가 $A_j$를 지나면 직선 (2)와 꼴 (4)의 (iii)에 의해 $\ell_j$는 $\operatorname{dot}(n, Z - A_j) = 0$인 점 $Z$ 전체이므로, $k_j = \operatorname{dot}(n, A_j)$로 두면 $\ell_j = \{Z : \operatorname{dot}(n, Z) = k_j\}$이다. 세 직선이 서로 다르므로 $k_1$, $k_2$, $k_3$은 서로 다르다. $m$의 방향을 $d$라 하자. 역시 꼴 (4)의 (iii)에 의해 $\operatorname{crs}(in, d) = -\operatorname{dot}(n, d)$이므로 $m$이 $\ell_j$와 평행하지 않다는 것은 $\operatorname{dot}(n, d) \ne 0$이라는 것이다. $P_j - P_1$은 $d$의 실수배이고 $\operatorname{dot}(n, P_j - P_1) = k_j - k_1$이므로
$$
P_j - P_1 = \frac{k_j - k_1}{\operatorname{dot}(n, d)}\,d
$$
이다. 따라서 $P_2 \ne P_1$이고 $\lambda = \dfrac{k_3 - k_1}{k_2 - k_1}$에서만 $P_3 - P_1 = \lambda(P_2 - P_1)$이다. 이 값에는 $m$이 나오지 않으므로 $m'$에서도 같다.

$P_3 - P_2 = (\lambda - 1)(P_2 - P_1)$이고 $\lambda \ne 1$이므로 두 비는 모두 $1/|\lambda - 1|$이다. $P_2 = P_1 + \frac{1}{\lambda}(P_3 - P_1)$이므로($\lambda \ne 0$이다) $P_2$가 $P_1$과 $P_3$ 사이에 있는 것은 정확히 $0 < 1/\lambda < 1$일 때이고, $Q_2$에서도 같다.

**4의 증명.** $N - M = \frac{A + C}{2} - \frac{A + B}{2} = \frac{C - B}{2}$이다. $B \ne C$이면 직선 $MN$의 방향은 $C - B$의 실수배이고 길이는 절반이다. $M$을 지나고 직선 $BC$와 평행한 직선은 하나이므로(평행 (2)) 직선 $MN$이다.

**5의 증명.** $p = B - A$, $q = D - A$라 하자. 볼록 사각형에서 이웃한 세 점은 한 직선 위에 있지 않으므로 $C \ne D$이고, 평행하다는 것에서 $C - D = \lambda p$인 $0$이 아닌 실수 $\lambda$가 있다. $C - A = q + \lambda p$이므로
$$
\begin{aligned}
2\operatorname{sa}(D, A, B) &= 2\operatorname{sa}(A, B, D) \\
&= \operatorname{crs}(p, q), \\
2\operatorname{sa}(C, D, A) &= \operatorname{crs}(-\lambda p,\ -q - \lambda p) \\
&= \lambda\operatorname{crs}(p, q)
\end{aligned}
$$
이다. 볼록 사각형의 정의에 의해 두 값의 부호가 같으므로 $\lambda > 0$이고, 절댓값을 취하면 $\lambda = |C - D|/|A - B|$이다.

(i) $L - K = \frac{B + C}{2} - \frac{A + D}{2} = \frac{(B - A) + (C - D)}{2} = \frac{1 + \lambda}{2}(B - A)$이다. 길이는 $\frac{1 + \lambda}{2}|A - B| = \frac{1}{2}(|A - B| + |C - D|)$이다.

(ii) $C = D + \lambda(B - A)$이므로 $\lambda A + C = \lambda B + D$이다. 따라서 $X = \frac{\lambda A + C}{1 + \lambda} = \frac{\lambda B + D}{1 + \lambda}$는 $A$와 $C$ 사이에 있고 $B$와 $D$ 사이에도 있다. $X$의 첫 식에서 $C = X - \lambda(A - X)$, 둘째 식에서 $D = X - \lambda(B - X)$이다. 이것이 $\operatorname{dil}_{X,-\lambda}$의 값이고, 거리의 비는 $\lambda$이다. 대각선이 만나는 점이 하나뿐이라는 것은 [[convex-quadrilateral|볼록 사각형과 평행사변형]]의 (1)이다.

(iii) $\lambda \ne 1$이라 하자. (ii)의 등식에서 $D - \lambda A = C - \lambda B$이므로 $E = \frac{D - \lambda A}{1 - \lambda} = \frac{C - \lambda B}{1 - \lambda}$이고, 두 수 $1/(1 - \lambda)$, $-\lambda/(1 - \lambda)$의 합이 $1$이므로 $E$는 직선 $AD$ 위에도 직선 $BC$ 위에도 있다. $D = E + \lambda(A - E)$이고 $C = E + \lambda(B - E)$이다. 두 직선의 방향은 $q$와 $C - B = q + (\lambda - 1)p$이고 $\operatorname{crs}(q, C - B) = (\lambda - 1)\operatorname{crs}(q, p) \ne 0$이므로 직선 (4)에 의해 $E$에서만 만난다. $\lambda = 1$이면 $C - D = B - A$이고 $A$, $B$, $C$가 한 직선 위에 있지 않으므로 평행사변형이고, 같은 식에서 두 직선은 평행하다.
:::

## 예시와 반례

:::example[점 0, 14, 5 + 12i 의 삼각형을 평행선으로 자르기]
$A = 5 + 12i$, $B = 0$, $C = 14$로 이름을 붙이고 높이 $8$에서 바닥과 평행한 직선으로 자릅니다. $A$에서 바닥까지의 높이 $12$ 가운데 $4$만큼 내려온 곳이므로 $s = \frac{1}{3}$이고, 두 점은
$$
\begin{aligned}
P &= A + \tfrac{1}{3}(B - A) = \tfrac{10}{3} + 8i, \\
Q &= A + \tfrac{1}{3}(C - A) = 8 + 8i
\end{aligned}
$$
입니다. $|P - Q| = \frac{14}{3}$으로 바닥의 $\frac{1}{3}$이고, 잘린 조각의 비는 양쪽 모두 $1 : 2$입니다. 왼쪽 변 $13$은 $\frac{13}{3}$과 $\frac{26}{3}$으로, 오른쪽 변 $15$는 $5$와 $10$으로 나뉩니다.
:::

:::example[선분을 셋으로 똑같이 나누기]
$A = 0$, $B = 7$을 셋으로 나누려고 비스듬한 반직선 위에 같은 간격으로 $1 + i$, $2 + 2i$, $3 + 3i$를 찍습니다. $3 + 3i$와 $7$을 잇는 직선과 평행하게 다른 두 점에서 직선을 그으면 (1)에 의해 가로축과 $\frac{14}{3}$와 $\frac{7}{3}$에서 만납니다. $7$을 $3$으로 나눈 자리를 자의 눈금 없이 얻었습니다.
:::

:::example[사다리꼴의 두 닮음 중심]
$A = 0$, $B = 6$, $C = 5 + 4i$, $D = 2 + 4i$이면 $C - D = 3$이고 $\lambda = \frac{1}{2}$입니다. 대각선은 $X = \frac{0 + 5 + 4i}{3/2} = \frac{10}{3} + \frac{8}{3}i$에서 만나고, 옆변을 늘인 직선은 $E = \frac{2 + 4i}{1/2} = 4 + 8i$에서 만납니다. 옆변의 중점 $1 + 2i$와 $\frac{11}{2} + 2i$의 거리 $\frac{9}{2}$는 $6$과 $3$의 평균입니다.
:::

:::counterexample[비가 같아도 평행하지 않은 경우]
$A = 0$, $B = 2$, $C = 2i$에서 $B' = 1$, $C' = -i$를 잡으면 $|A - B'| = \frac{1}{2}|A - B|$이고 $|A - C'| = \frac{1}{2}|A - C|$입니다. 그러나 직선 $B'C'$의 방향은 $1 + i$이고 직선 $BC$의 방향은 $1 - i$라서 평행하지 않습니다. $s = \frac{1}{2}$이지만 $t = -\frac{1}{2}$입니다. 거리의 비만 볼 때는 두 점이 같은 쪽으로 잡혔는지도 확인해야 합니다.
:::

## 확인 질문

:::check[(1)에서 $s = t = -1$이면 어떤 그림인가?]
$B'$과 $C'$은 $B$와 $C$를 $A$에 대하여 점대칭으로 옮긴 점입니다. 직선 $B'C'$은 직선 $BC$와 평행하고 길이도 같습니다. $BCB'C'$은 두 대각선 $BB'$과 $CC'$의 중점이 모두 $A$인 평행사변형입니다.
:::

:::check[볼록 사각형의 한 쌍의 마주 보는 변의 중점을 이은 선분의 길이가 나머지 두 변의 길이의 평균보다 클 수 있는가?]
없습니다. $AD$의 중점과 $BC$의 중점을 이은 벡터는 $\frac{1}{2}\bigl((B - A) + (C - D)\bigr)$이므로 삼각부등식에 의해 길이는 $\frac{1}{2}(|A - B| + |C - D|)$ 이하입니다. 등호는 두 벡터가 같은 쪽을 볼 때, 곧 사다리꼴이고 평행한 두 변이 $AB$와 $CD$일 때 성립합니다.
:::
