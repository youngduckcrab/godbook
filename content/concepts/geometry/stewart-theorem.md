---
title: 스튜어트 정리와 중선의 길이
title_en: Stewart's Theorem and the Lengths of Medians
aliases: [스튜어트의 정리, 중선, 중선의 길이, 중선 정리, 아폴로니우스 정리, 파푸스의 중선 정리, Stewart's theorem, median of a triangle, length of a median, Apollonius's theorem]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "직선 BC 위의 점 D = (1 − t)B + tC 까지의 거리는 |A − D|² = (1 − t)|A − B|² + t|A − C|² − t(1 − t)|B − C|² 이다. t 는 아무 실수여도 된다. D 가 변 위에 있을 때 거리로 적으면 스튜어트 정리이고, D 가 중점이면 중선의 길이를 세 변으로 구하는 식 4m² = 2b² + 2c² − a² 이다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, modulus-of-complex-number, plane-dot-and-cross, segments-and-rays-in-the-plane, barycentric-coordinates-of-a-triangle, triangle-congruence, law-of-cosines, angle-bisector-theorem]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "Stewart's theorem, 51-00-StewartsTheorem.tex:36–38; proof of Stewart's theorem, 51-00-ProofOfStewartsTheorem.tex:33–49"
    checked: original
    note: "출처는 변 BC 위의 점 X 에 대하여 BX = m, XC = n, AX = p 로 두고 a(p² + mn) = b²m + c²n 이라 진술한다. (2)의 첫 식이다. 증명은 X 로 나뉜 두 삼각형에 코사인 법칙을 쓰고 두 각의 합이 π 라는 것으로 코사인을 지운다. 이 항목은 A 를 원점으로 옮겨 길이의 제곱을 펼치므로 각을 쓰지 않고, D 가 변을 늘인 곳에 있거나 A 가 직선 BC 위에 있어도 성립한다."
  - ref: planetmath-geometry
    loc: "median, 51-00-Median.tex:39–47; lengths of triangle medians, 51M04-LengthsOfTriangleMedians.tex:48–52; Apollonius theorem, 51-00-ApolloniusTheorem.tex:38–48; proof of Apollonius theorem, 51-00-ProofOfApolloniusTheorem.tex:42–45, 51-00-ProofOfApolloniusTheorem1.tex:38–44; centroid, 51-00-Centroid.tex:43–45; common point of triangle medians, 51M04-CommonPointOfTriangleMedians.tex:53–91"
    checked: original
    note: "앞의 네 항목은 중선의 정의와 세 중선의 길이의 식, 그 바탕인 b² + c² = 2m² + a²/2 를 적는다. 마지막 식의 증명은 둘이고, 하나는 코사인 법칙을, 하나는 스튜어트 정리를 쓴다. (3)의 증명은 뒤의 것과 같은 길이다. 출처는 b = c 이면 이 식이 피타고라스 정리가 된다고 적는다. centroid 항목은 세 중선이 만나는 점이 중선을 2 : 1 로 나눈다고 적고, 마지막 항목은 그것을 벡터로 증명한다. (4)의 점 G 에 관한 사실이다."
  - ref: mathlib4-euclidean-geometry
    loc: "EuclideanGeometry.dist_sq_mul_dist_add_dist_sq_mul_dist, dist_sq_add_dist_sq_eq_two_mul_dist_midpoint_sq_add_half_dist_sq, Mathlib/Geometry/Euclidean/Triangle.lean:382–403"
    checked: original
    note: "앞의 것은 각 BPC 가 π 라는 가정으로 진술한 스튜어트 정리이고, 뒤의 것은 아무 세 점에서 진술한 아폴로니우스 정리이다."
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, C Medians and centroid, 8.6 Theorem, p.60"
    checked: original
    note: "중선을 꼭짓점과 맞은편 변의 중점을 잇는 선분으로 정하고, 세 중선이 한 점에서 만나며 그 점이 중선을 2 : 1 로 나눈다는 8.6 을 증명한다. (4)의 점 G 가 그 점이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, 거리, 선분, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 삼각형은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]]의 것이다. 평면의 점 $A$, $B$, $C$에 대하여 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$라 하자. 세 점은 한 직선 위에 있거나 겹쳐도 된다.

다음이 성립한다.

1. (**직선 위의 점까지의 거리**) $t$가 실수이고 $D = (1 - t)B + tC$이면
   $$
   \begin{aligned}
   |A - D|^2 &= (1 - t)c^2 + tb^2 \\
   &\quad - t(1 - t)a^2
   \end{aligned}
   $$
   이다.
2. (**스튜어트 정리**) $D$가 선분 $BC$의 점이고 $m = |D - B|$, $n = |D - C|$, $p = |A - D|$이면
   $$
   a(p^2 + mn) = b^2m + c^2n
   $$
   이다. 특히 $b = c$이면
   $$
   p^2 = b^2 - mn
   $$
   이다.
3. (**중선의 길이**) $M_A$가 $B$와 $C$의 중점, $M_B$가 $C$와 $A$의 중점, $M_C$가 $A$와 $B$의 중점이고 $m_A = |A - M_A|$, $m_B = |B - M_B|$, $m_C = |C - M_C|$라 하자. $ABC$가 삼각형일 때 선분 $AM_A$, $BM_B$, $CM_C$를 그 **중선**(median)이라 한다.
   - (i) $4m_A^2 = 2b^2 + 2c^2 - a^2$이다. 마찬가지로 $4m_B^2 = 2c^2 + 2a^2 - b^2$이고 $4m_C^2 = 2a^2 + 2b^2 - c^2$이다.
   - (ii) $4(m_A^2 + m_B^2 + m_C^2) = 3(a^2 + b^2 + c^2)$이다.
   - (iii) $m_A < m_B$인 것은 정확히 $a > b$일 때이고, $m_A = m_B$인 것은 정확히 $a = b$일 때이다. 다른 두 쌍에서도 같다.
   - (iv) $9a^2 = 4(2m_B^2 + 2m_C^2 - m_A^2)$이고, $b$, $c$에 대해서도 같은 꼴의 식이 성립한다. 따라서 세 중선의 길이가 차례로 같은 두 삼각형은 합동이다.
4. (세 꼭짓점과 무게중심의 거리) $G = \dfrac{A + B + C}{3}$이면
   $$
   \begin{gathered}
   |A - G| = \tfrac{2}{3}m_A, \\
   |A - G|^2 = \tfrac{1}{9}(2b^2 + 2c^2 - a^2)
   \end{gathered}
   $$
   이고, $B$와 $C$에서도 같은 꼴이다. 세 제곱의 합은
   $$
   \begin{aligned}
   &|A - G|^2 + |B - G|^2 + |C - G|^2 \\
   &\quad = \tfrac{1}{3}(a^2 + b^2 + c^2)
   \end{aligned}
   $$
   이다.
:::

:::english
Points of the plane, distances, segments and midpoints are as in "Segments and Rays in the Plane", and triangles as in "Barycentric Coordinates with Respect to a Triangle". For points $A$, $B$, $C$ of the plane let $a = |B - C|$, $b = |C - A|$, $c = |A - B|$. The three points may be collinear or coincide.

The following hold.

1. (**Distance to a point of a line**) If $t$ is a real number and $D = (1 - t)B + tC$, then
   $$
   \begin{aligned}
   |A - D|^2 &= (1 - t)c^2 + tb^2 \\
   &\quad - t(1 - t)a^2.
   \end{aligned}
   $$
2. (**Stewart's theorem**) If $D$ is a point of the segment $BC$ and $m = |D - B|$, $n = |D - C|$, $p = |A - D|$, then
   $$
   a(p^2 + mn) = b^2m + c^2n.
   $$
   In particular, if $b = c$, then
   $$
   p^2 = b^2 - mn.
   $$
3. (**Lengths of medians**) Let $M_A$ be the midpoint of $B$ and $C$, $M_B$ the midpoint of $C$ and $A$, $M_C$ the midpoint of $A$ and $B$, and let $m_A = |A - M_A|$, $m_B = |B - M_B|$, $m_C = |C - M_C|$. When $ABC$ is a triangle, the segments $AM_A$, $BM_B$, $CM_C$ are called its **medians**.
   - (i) $4m_A^2 = 2b^2 + 2c^2 - a^2$. Likewise $4m_B^2 = 2c^2 + 2a^2 - b^2$ and $4m_C^2 = 2a^2 + 2b^2 - c^2$.
   - (ii) $4(m_A^2 + m_B^2 + m_C^2) = 3(a^2 + b^2 + c^2)$.
   - (iii) $m_A < m_B$ precisely when $a > b$, and $m_A = m_B$ precisely when $a = b$. The same holds for the other two pairs.
   - (iv) $9a^2 = 4(2m_B^2 + 2m_C^2 - m_A^2)$, and formulas of the same form hold for $b$ and $c$. Hence two triangles whose medians have respectively equal lengths are congruent.
4. (Distances from the vertices to the centroid) If $G = \dfrac{A + B + C}{3}$, then
   $$
   \begin{gathered}
   |A - G| = \tfrac{2}{3}m_A, \\
   |A - G|^2 = \tfrac{1}{9}(2b^2 + 2c^2 - a^2),
   \end{gathered}
   $$
   and similarly for $B$ and $C$. The sum of the three squares is
   $$
   \begin{aligned}
   &|A - G|^2 + |B - G|^2 + |C - G|^2 \\
   &\quad = \tfrac{1}{3}(a^2 + b^2 + c^2).
   \end{aligned}
   $$
:::

## 직관

삼각형 모양의 텐트 천막이 있고, 꼭대기 $A$에서 바닥 $BC$의 어떤 자리 $D$까지 줄을 내린다고 합시다. 세 변의 길이를 알고 $D$가 바닥을 어떻게 나누는지 알면 줄의 길이는 정해져 있습니다. 스튜어트 정리가 그 길이를 알려 줍니다.

(1)의 식은 이렇게 읽습니다. $D$가 $B$에서 $C$로 옮겨 가는 동안 $|A - D|^2$은 $c^2$에서 $b^2$으로 바뀝니다. 고르게 바뀐다면 $(1 - t)c^2 + tb^2$이겠지만, 실제로는 가운데에서 그보다 짧습니다. 줄어드는 양이 $t(1 - t)a^2$이고, 한가운데인 $t = \frac{1}{2}$에서 가장 큽니다. $t$가 $0$보다 작거나 $1$보다 크면 $t(1 - t)$가 음수가 되어 거꾸로 더 길어집니다.

중선은 $t = \frac{1}{2}$인 경우입니다. (3)의 (iii)은 긴 변으로 그은 중선일수록 짧다는 말입니다. 높이도 마찬가지입니다. 넓이는 하나인데 밑변과 높이의 곱이 늘 넓이의 두 배이므로, 긴 변을 밑변으로 볼수록 높이가 낮습니다.

## 증명

:::idea
$A$에서 본 두 벡터 $u = B - A$, $v = C - A$로 $D - A = (1 - t)u + tv$라고 적고 길이의 제곱을 펼친다. 섞인 항 $2\operatorname{dot}(u, v)$는 세 변의 길이로 적힌다. 나머지는 $t$에 값을 넣는 일이다.
:::

:::hint[(2)]
$a \ne 0$이면 $t = m/a$, $1 - t = n/a$이다. $a = 0$인 경우는 따로 보라.
:::

:::hint[(3)의 (iv)]
(i)의 세 식을 $2$, $2$, $-1$의 비로 더하라.
:::

:::proof
아래에서 "꼴 (2)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 번호이다.

**1의 증명.** $u = B - A$, $v = C - A$로 두면 $|u| = c$, $|v| = b$, $|u - v| = a$이고 $D - A = (1 - t)u + tv$이다. 꼴 (6)에 의해 $2\operatorname{dot}(u, v) = b^2 + c^2 - a^2$이다. 꼴 (2)에 의해
$$
\begin{aligned}
|D - A|^2 &= (1 - t)^2c^2 + t^2b^2 \\
&\quad + t(1 - t)(b^2 + c^2 - a^2) \\
&= (1 - t)c^2 + tb^2 \\
&\quad - t(1 - t)a^2
\end{aligned}
$$
이다. 둘째 등식에서 $(1 - t)^2 + t(1 - t) = 1 - t$와 $t^2 + t(1 - t) = t$를 썼다.

**2의 증명.** $a = 0$이면 $D = B = C$이므로 $m = n = 0$이고 첫 식의 양쪽은 모두 $0$이다. $a \ne 0$이면 $D = (1 - t)B + tC$, $0 \le t \le 1$이고 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)에 의해 $m = ta$, $n = (1 - t)a$이다. (1)의 양쪽에 $a$를 곱하면 $ap^2 = nc^2 + mb^2 - mna$이고, 이것이 첫 식이다.

$b = c$라 하자. $a \ne 0$이면 $m + n = a$이므로 첫 식의 오른쪽은 $ab^2$이고, $a$로 나누면 둘째 식이다. $a = 0$이면 $D = B$이므로 $p = c = b$이고 $mn = 0$이어서 둘째 식이 성립한다.

**3의 증명.** (i) (1)에 $t = \frac{1}{2}$을 넣으면 $m_A^2 = \frac{1}{2}c^2 + \frac{1}{2}b^2 - \frac{1}{4}a^2$이다. (1)은 아무 세 점에서 성립하므로 $B$, $C$, $A$와 $C$, $A$, $B$의 순서로 쓰면 다른 두 식을 얻는다.

(ii) 세 식을 더한다.

(iii) (i)에서 $4(m_B^2 - m_A^2) = 3(a^2 - b^2)$이다. $a$, $b$, $m_A$, $m_B$는 $0$ 이상이므로, 제곱의 대소는 수의 대소와 같다([[order-properties-of-reals|실수의 순서의 성질]]의 (7)).

(iv) (i)에서
$$
\begin{aligned}
&4(2m_B^2 + 2m_C^2 - m_A^2) \\
&\quad = 2(2c^2 + 2a^2 - b^2) \\
&\qquad + 2(2a^2 + 2b^2 - c^2) \\
&\qquad - (2b^2 + 2c^2 - a^2) \\
&\quad = 9a^2
\end{aligned}
$$
이다. 글자를 돌리면 $b$, $c$의 식이다. 두 삼각형의 세 중선의 길이가 차례로 같으면 이 식에 의해 세 변의 길이도 차례로 같고, [[triangle-congruence|삼각형의 합동]]의 (2)에 의해 합동이다.

**4의 증명.** $M_A = \frac{B + C}{2}$이므로 $G - A = \frac{1}{3}(B + C - 2A) = \frac{2}{3}(M_A - A)$이다. 절댓값을 취하면 첫 식이고, 제곱하여 (3)의 (i)을 넣으면 둘째 식이다. 다른 두 꼭짓점에서도 같다. 세 제곱의 합은 $\frac{4}{9}(m_A^2 + m_B^2 + m_C^2)$이고, (3)의 (ii)를 넣는다.
:::

## 예시와 반례

:::example[변이 13, 14, 15인 삼각형의 중선]
$A = 0$, $B = 14$, $C = 5 + 12i$이면 $a = 15$, $b = 13$, $c = 14$입니다. (3)의 (i)에서
$$
\begin{gathered}
4m_A^2 = 338 + 392 - 225 = 505, \\
4m_B^2 = 392 + 450 - 169 = 673, \\
4m_C^2 = 450 + 338 - 196 = 592
\end{gathered}
$$
입니다. 직접 셈해도 $BC$의 중점은 $\frac{19}{2} + 6i$이고 $|19 + 12i|^2 = 361 + 144 = 505$입니다. 가장 긴 변 $BC$로 그은 중선 $AM_A$가 가장 짧고, 가장 짧은 변 $CA$로 그은 중선 $BM_B$가 가장 깁니다.
:::

:::example[변을 1 : 2로 나눈 점]
같은 삼각형에서 $D = 11 + 4i$는 변 $BC$의 점이고 $m = |D - B| = 5$, $n = |D - C| = 10$입니다. 스튜어트 정리의 오른쪽은 $13^2 \cdot 5 + 14^2 \cdot 10 = 845 + 1960 = 2805$이므로 $p^2 + 50 = \frac{2805}{15} = 187$이고 $p^2 = 137$입니다. 실제로 $|11 + 4i|^2 = 121 + 16 = 137$입니다.
:::

:::counterexample[변을 늘인 곳의 점에서 스튜어트의 식]
같은 삼각형에서 $D = 2 + 16i$는 $D = (1 - t)B + tC$, $t = \frac{4}{3}$인 점이고 변 $BC$에 속하지 않습니다. $m = 20$, $n = 5$, $p^2 = 260$이므로 $a(p^2 + mn) = 15 \cdot 360 = 5400$이지만 $b^2m + c^2n = 3380 + 980 = 4360$입니다. (2)의 식은 선분의 점에만 씁니다. (1)의 식은 그대로 성립합니다. $t(1 - t) = -\frac{4}{9}$이므로 $-\frac{1}{3} \cdot 196 + \frac{4}{3} \cdot 169 + \frac{4}{9} \cdot 225 = 160 + 100 = 260$입니다.
:::

## 확인 질문

:::check[각의 이등분선의 길이를 스튜어트 정리로 구할 수 있는가?]
그렇습니다. 삼각형 $ABC$에서 $A$의 이등분선이 변 $BC$와 만나는 점을 $D$라 하면 [[angle-bisector-theorem|각의 이등분선]]의 (2)에 의해 $m = \frac{ac}{b + c}$, $n = \frac{ab}{b + c}$입니다. 그러면 $\frac{1}{a}(b^2m + c^2n) = \frac{b^2c + c^2b}{b + c} = bc$이므로 (2)에서 $p^2 = bc - mn$입니다. 같은 항목의 (5)와 같은 식입니다.
:::

:::check[중선의 길이가 맞은편 변의 절반과 같은 삼각형은 어떤 삼각형인가?]
그 꼭짓점의 각이 직각인 삼각형입니다. $m_A = \frac{a}{2}$이면 (3)의 (i)에서 $a^2 = 2b^2 + 2c^2 - a^2$, 곧 $a^2 = b^2 + c^2$이고, 거꾸로도 셈할 수 있습니다. [[law-of-cosines|코사인 법칙]]의 (2)에 의해 이것은 $A$에서의 각이 직각이라는 말입니다.
:::

:::check[이등변삼각형의 밑변 위의 점 $D$에서 $|A - D|^2 + |D - B|\,|D - C|$는 $D$에 따라 달라지는가?]
달라지지 않습니다. $b = c$이면 (2)의 둘째 식에서 이 값은 언제나 $b^2$입니다. $D$가 밑변의 중점이면 $\frac{a}{2}$를 한 변으로 하는 피타고라스 정리이고, $D = B$이면 $c^2$입니다.
:::
