---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-euclidean-plane
    loc: "4 Congruent triangles, D Side-side-side, 4.7 Exercise, p.34 — 문제 '이등변삼각형의 두 변에 같은 비로 잡은 점'과 같은 발상(두 변에 꼭짓점에서 같은 거리에 있는 점을 잡고 밑각의 꼭짓점과 잇는다)"
  - ref: petrunin-euclidean-plane
    loc: "5 Perpendicular lines, F The perpendicular is shortest, 5.16 Exercise, p.42 — 문제 '비스듬한 직선에 들렀다 가는 길'과 같은 발상(대칭점과 이은 직선이 직선과 만나는 점)"
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, A Reflection across a point, 7.7 Exercise, p.51 — 문제 '점대칭 뒤의 반사'와 관련된다(수직인 두 직선에 대한 반사의 합성을 점대칭으로 본다)"
added: 2026-12-29
---

:::exercise[두 점의 자리로 식 찾기]
평면의 등거리사상 $f$가 $f(1) = 3 + i$, $f(1 + 2i) = 5 + i$를 만족한다.
1. 이런 $f$는 몇 개인가? 모두 식으로 나타내라.
2. 1의 사상이 저마다 평행이동, 회전, 반사, 미끄럼 반사 가운데 무엇인지 말하라. 회전이면 중심과 회전각을, 반사나 미끄럼 반사이면 그 직선이나 축을 구하라.
:::

:::solution
**1.** $|1 - (1 + 2i)| = 2 = |(3 + i) - (5 + i)|$이므로 [[isometries-of-the-plane|평면의 등거리사상]]의 (4)에 의해 정확히 둘이고, 하나는 도는 방향을 지키고 하나는 뒤집는다.

도는 방향을 지키는 것은 같은 항목의 (1)에 의해 $f(Z) = uZ + v$ 꼴이다. 두 식을 빼면 $u \cdot 2i = 2$이므로 $u = -i$이고, $v = 3 + i - (-i) = 3 + 2i$이다. 곧 $f_1(Z) = -iZ + 3 + 2i$이다.

뒤집는 것은 $f(Z) = u\overline{Z} + v$ 꼴이다. 두 식을 빼면 $u \cdot (-2i) = 2$이므로 $u = i$이고, $v = 3 + i - i = 3$이다. 곧 $f_2(Z) = i\overline{Z} + 3$이다.

**2.** $f_1$에서 $u = -i \ne 1$이므로 [[rotations-and-translations-of-the-plane|회전과 평행이동]]의 (1)에 의해 $f_1$은 회전이고, 중심은
$$
\begin{aligned}
\frac{3 + 2i}{1 + i} &= \frac{(3 + 2i)(1 - i)}{2} \\
&= \frac{5 - i}{2}
\end{aligned}
$$
이다. $-i = \exp\bigl(-\tfrac{\pi}{2}i\bigr)$이므로 회전각은 $-\dfrac{\pi}{2}$이다($2\pi$의 정수배를 더해도 같은 회전이다).

$f_2$에는 [[classification-of-plane-isometries|평면의 등거리사상의 분류]]의 (1)을 쓴다. $u = i$, $v = 3$이면
$$
t = \tfrac{1}{2}(3 + 3i), \qquad c = \tfrac{3}{2}
$$
이고 $t \ne 0$이므로 $f_2$는 미끄럼 반사이다. $t$가 축의 방향이므로 축은 $\tfrac{3}{2}$을 지나고 방향이 $1 + i$인 직선이고, 축을 따라 $\tfrac{3 + 3i}{2}$만큼 민다.
:::

:::exercise[좌표로 확인하는 합동]
$A = 0$, $B = 5$, $C = 1 + 2i$이고 $A' = 1 + i$, $B' = 4 + 5i$, $C' = 3i$라 하자.
1. 삼각형 $ABC$와 삼각형 $A'B'C'$이 합동임을 보여라.
2. $f(A) = A'$, $f(B) = B'$, $f(C) = C'$인 평면의 등거리사상 $f$의 식을 구하고, $f$가 어떤 사상인지 말하라.
3. 삼각형 $ABC$와 삼각형 $B'A'C'$은 합동인가?
:::

:::solution
**1.** $\operatorname{sa}(A, B, C) = \tfrac{1}{2} \cdot 5 \cdot 2 = 5 \ne 0$이므로 $ABC$는 삼각형이다. 변의 길이는
$$
\begin{aligned}
|B - C| &= |4 - 2i| = 2\sqrt{5}, \\
|C - A| &= |1 + 2i| = \sqrt{5}, \\
|A - B| &= 5
\end{aligned}
$$
이고
$$
\begin{aligned}
|B' - C'| &= |4 + 2i| = 2\sqrt{5}, \\
|C' - A'| &= |-1 + 2i| = \sqrt{5}, \\
|A' - B'| &= |3 + 4i| = 5
\end{aligned}
$$
이다. [[triangle-congruence|삼각형의 합동]]의 (2)에 의해 두 세 점은 합동이고, 같은 항목의 (1)에 의해 $A'B'C'$도 삼각형이다.

**2.** 그런 $f$는 삼각형의 합동의 (1)에 의해 하나뿐이다. $f(A) = A'$, $f(B) = B'$이고 도는 방향을 지키는 등거리사상은 $u = \dfrac{B' - A'}{B - A} = \dfrac{3 + 4i}{5}$에서 $f(Z) = \dfrac{3 + 4i}{5}Z + 1 + i$이다. $C$에서의 값은
$$
\begin{aligned}
&\frac{(3 + 4i)(1 + 2i)}{5} + 1 + i \\
&\quad = \frac{-5 + 10i}{5} + 1 + i = 3i = C'
\end{aligned}
$$
이므로 이것이 찾는 $f$이다. $u \ne 1$이므로 [[rotations-and-translations-of-the-plane|회전과 평행이동]]의 (1)에 의해 $f$는 회전이고 중심은
$$
\begin{aligned}
\frac{1 + i}{1 - u} &= \frac{5(1 + i)}{2 - 4i} \\
&= \frac{5(1 + i)(2 + 4i)}{20} \\
&= \frac{-1 + 3i}{2}
\end{aligned}
$$
이다. 회전각은 $\dfrac{3 + 4i}{5}$의 편각이다.

**3.** 합동이 아니다. 합동이면 $|C - A| = |C' - B'|$이어야 하는데(삼각형의 합동의 (1)) $|C - A| = \sqrt{5}$이고 $|C' - B'| = 2\sqrt{5}$이다. 꼭짓점을 적은 차례가 대응을 정한다.
:::

:::exercise[비스듬한 직선에 들렀다 가는 길]
$\ell$을 $x + 2y = 5$인 점 $x + yi$ ($x$, $y$는 실수) 전체인 직선, $P = 0$, $Q = 2 - 6i$라 하자.
1. $\operatorname{Ref}_\ell(P)$를 구하고, 모든 점 $Z$에서의 $\operatorname{Ref}_\ell(Z)$의 식을 $u\overline{Z} + v$ 꼴로 나타내라.
2. $M$이 $\ell$의 점일 때 $|P - M| + |M - Q|$의 가장 작은 값과, 그 값을 주는 $M$을 구하라.
:::

:::solution
$n = 1 + 2i$로 두면 $\ell = \{Z : \operatorname{dot}(n, Z) = 5\}$이고 $|n|^2 = 5$이다.

**1.** [[reflection-in-a-line|직선에 대한 반사]]의 (1)에서 $s = \dfrac{0 - 5}{5} = -1$이므로 $\operatorname{Ref}_\ell(0) = 0 + 2n = 2 + 4i$이다. $\ell$의 방향은 $in = -2 + i$이고
$$
\begin{aligned}
\operatorname{dn}(\ell) &= \frac{-2 + i}{-2 - i} \\
&= \frac{(-2 + i)^2}{5} = \frac{3 - 4i}{5}
\end{aligned}
$$
이다. 반사의 정의에서 $\operatorname{Ref}_\ell(Z)$는 $\operatorname{dn}(\ell)\,\overline{Z}$에 $Z$와 상관없는 수를 더한 것이고, 그 수는 $\operatorname{Ref}_\ell(0)$이다. 따라서
$$
\operatorname{Ref}_\ell(Z) = \frac{3 - 4i}{5}\,\overline{Z} + 2 + 4i
$$
이다.

**2.** $\operatorname{dot}(n, P) = 0 < 5$이고 $\operatorname{dot}(n, Q) = 2 - 12 = -10 < 5$이므로 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]의 (5)의 (ii)에 의해 $P$와 $Q$는 $\ell$의 같은 쪽에 있다. $P' = 2 + 4i$로 두면 직선에 대한 반사의 (6)에 의해 가장 작은 값은 $|P' - Q| = |10i| = 10$이고, 그 값을 주는 점은 선분 $P'Q$가 $\ell$과 만나는 점 하나이다. 선분 $P'Q$의 점은 실수부가 $2$이므로 $2 + 2y = 5$에서 $y = \tfrac{3}{2}$이고, $M = 2 + \tfrac{3}{2}i$이다.

실제로 $|P - M| = \sqrt{4 + \tfrac{9}{4}} = \tfrac{5}{2}$, $|M - Q| = \tfrac{15}{2}$이고 합은 $10$이다.
:::

:::exercise[이등변삼각형의 두 변에 같은 비로 잡은 점]
$ABC$가 $|C - A| = |C - B|$인 이등변삼각형이고 $0 < s < 1$이라 하자. $P = C + s(A - C)$, $Q = C + s(B - C)$이고 $D$는 $A$와 $B$의 중점이다.
1. $|A - Q| = |B - P|$이고 $\angle_A(C, Q) = \angle_B(C, P)$임을 보여라.
2. 선분 $AQ$와 선분 $BP$는 정확히 한 점에서 만나고, 그 점은 직선 $CD$ 위에 있음을 보여라.
:::

:::solution
$g = \operatorname{Ref}_{CD}$라 하자. [[isosceles-triangle|이등변삼각형과 정삼각형]]의 (3)의 (iii)에 의해 $g(C) = C$, $g(A) = B$, $g(B) = A$이다. [[isometries-of-the-plane|평면의 등거리사상]]의 (3)의 (i)에 의해
$$
\begin{aligned}
g(P) &= g(C) + s(g(A) - g(C)) \\
&= C + s(B - C) = Q
\end{aligned}
$$
이고, 같은 식으로 $g(Q) = P$이다.

**1.** $g$는 등거리사상이므로 $|A - Q| = |g(A) - g(Q)| = |B - P|$이다. 평면의 등거리사상의 (3)의 (vii)에 의해 $\angle_A(C, Q) = \angle_{g(A)}(g(C), g(Q)) = \angle_B(C, P)$이다.

**2.** $Q$는 $B$와 $C$ 사이에, $P$는 $C$와 $A$ 사이에 있으므로 [[line-meets-triangle|직선과 삼각형]]의 (3)에 의해 선분 $AQ$와 $BP$는 정확히 한 점 $X$에서 만난다. 평면의 등거리사상의 (3)의 (i)에 의해 $g$는 선분 $AQ$를 선분 $BP$로, 선분 $BP$를 선분 $AQ$로 옮긴다. 따라서 $g(X)$도 두 선분에 모두 속하고, 그런 점은 하나뿐이므로 $g(X) = X$이다. [[reflection-in-a-line|직선에 대한 반사]]의 (2)에 의해 $X$는 직선 $CD$ 위에 있다.
:::

:::exercise[빗변이 한 변의 두 배인 직각삼각형]
$ABC$가 $\angle_C(A, B)$가 직각인 삼각형이라 하자. $|A - B| = 2|A - C|$인 것은 정확히 $\angle_A(B, C) = \dfrac{\pi}{3}$일 때임을, 직선 $BC$에 대한 반사로 정삼각형을 만들어 보여라. 이때 $\angle_B(C, A)$는 얼마인가?
:::

:::solution
$\ell$을 직선 $BC$, $A' = \operatorname{Ref}_\ell(A)$라 하자. $\angle_C(A, B)$가 직각이므로 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (1)의 (iii)과 (2)에 의해 $C$는 $A$에서 $\ell$에 내린 수선의 발이다. [[reflection-in-a-line|직선에 대한 반사]]의 (3)의 (i)에 의해 $C$는 $A$와 $A'$의 중점이다. 따라서 $|A - A'| = 2|A - C|$이고, $C$는 반직선 $AA'$ 위에 있다.

$A$는 $\ell$ 위에 있지 않으므로 $A' \ne A$이고, 직선 $AA'$은 직선 $AC$이다. $B$는 이 직선 위에 있지 않으므로 $AA'B$는 삼각형이다. $B$는 $\ell$ 위에 있으므로 직선에 대한 반사의 (3)의 (ii)에 의해 $|B - A| = |B - A'|$이다. 곧 $AA'B$는 선분 $AA'$을 밑변으로 하는 이등변삼각형이다. 또 [[angle-in-the-plane|평면의 각]]의 (3)의 (i)에 의해 $\angle_A(B, A') = \angle_A(B, C)$이다.

*$|A - B| = 2|A - C|$일 때.* $|A - B| = |A - A'|$이므로 $AA'B$는 정삼각형이다. [[isosceles-triangle|이등변삼각형과 정삼각형]]의 (2)에 의해 $\angle_A(B, A') = \dfrac{\pi}{3}$이고, 따라서 $\angle_A(B, C) = \dfrac{\pi}{3}$이다.

*$\angle_A(B, C) = \dfrac{\pi}{3}$일 때.* 이등변삼각형 $AA'B$의 한 각 $\angle_A(B, A')$이 $\dfrac{\pi}{3}$이므로 이등변삼각형과 정삼각형의 (2)의 마지막 문장에 의해 $AA'B$는 정삼각형이다. 따라서 $|A - B| = |A - A'| = 2|A - C|$이다.

이때 [[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (3)에 의해 $\angle_B(C, A) = \dfrac{\pi}{2} - \dfrac{\pi}{3} = \dfrac{\pi}{6}$이다.
:::

:::exercise[정사각형의 이웃한 두 변 위의 점]
$ABCD$가 정사각형이고 $0 \le s \le 1$이라 하자. $P = B + s(C - B)$, $Q = C + s(D - C)$이다.
1. $u = i$이거나 $u = -i$이고, $C - B = u(B - A)$, $D - C = u(C - B)$임을 보여라.
2. $f(Z) = B + u(Z - A)$로 정한 $f$가 $A$, $B$, $C$, $P$를 저마다 어디로 옮기는지 구하라.
3. $|A - P| = |B - Q|$이고 직선 $AP$와 직선 $BQ$가 수직임을 보여라.
:::

:::solution
**1.** 정사각형은 직사각형이므로 $B$에서의 각이 직각이고 $\operatorname{dot}(B - A, C - B) = 0$이다([[angle-in-the-plane|평면의 각]]의 (5)). [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (5)의 (ii)에 의해 $C - B = t \cdot i(B - A)$인 실수 $t$가 있다. 정사각형은 마름모이므로 $|C - B| = |B - A|$이고 $|t| = 1$이다. 따라서 $u = ti$로 두면 $u$는 $i$이거나 $-i$이고 $C - B = u(B - A)$이다. $ABCD$는 평행사변형이므로([[convex-quadrilateral|볼록 사각형과 평행사변형]]의 (5)) $D - C = A - B = -(B - A)$이다. $u^2 = -1$이므로 이것은 $u \cdot u(B - A) = u(C - B)$와 같다.

**2.** $f(A) = B$이다. $f(B) = B + u(B - A) = B + (C - B) = C$이고, $f(C) = f(B) + u(C - B) = C + (D - C) = D$이다. $f$는 [[isometries-of-the-plane|평면의 등거리사상]]의 (1)의 (i) 꼴이므로 등거리사상이고, 같은 항목의 (3)의 (i)에 의해
$$
\begin{aligned}
f(P) &= f(B) + s(f(C) - f(B)) \\
&= C + s(D - C) = Q
\end{aligned}
$$
이다.

**3.** 2에 의해 $Q - B = f(P) - f(A) = u(P - A)$이다. $|u| = 1$이므로 $|B - Q| = |A - P|$이다. $A$는 직선 $BC$ 위에 있지 않으므로 $P \ne A$이고, $Q - B$도 $0$이 아니다. $u$는 $i$이거나 $-i$이므로 내적 꼴과 행렬식 꼴의 (5)의 (ii)에 의해 $\operatorname{dot}(P - A, Q - B) = 0$이다. 곧 직선 $AP$와 $BQ$는 수직이다([[perpendicular-lines-and-feet|수직과 수선의 발]]의 정의).
:::

:::exercise[세 직선에 대한 반사를 이어서 하기]
$\ell_1$, $\ell_2$, $\ell_3$이 직선이고 $g = \operatorname{Ref}_{\ell_3} \circ \operatorname{Ref}_{\ell_2} \circ \operatorname{Ref}_{\ell_1}$이라 하자.
1. 세 직선이 모두 한 점 $P$를 지나면 $g$는 반사임을 보여라.
2. $\ell_1$과 $\ell_2$가 한 점 $P$에서만 만나고 $\ell_3$이 $P$를 지나지 않으면 $g$는 미끄럼 반사임을 보여라.
3. $\ell_1$이 허수부가 $0$인 점 전체, $\ell_2$가 실수부가 $0$인 점 전체이고 $\ell_3$이 $1$과 $i$를 지나는 직선일 때, $g$의 축과 축을 따라 미는 벡터를 구하라.
:::

:::solution
$g$는 반사 세 개의 합성이므로 [[classification-of-plane-isometries|평면의 등거리사상의 분류]]의 (3)에 의해 도는 방향을 뒤집고, 같은 항목의 (2)에 의해 반사이거나 미끄럼 반사이다.

**1.** 세 반사가 모두 $P$를 고정하므로([[reflection-in-a-line|직선에 대한 반사]]의 (2)) $g(P) = P$이다. 미끄럼 반사에는 고정점이 없으므로(분류의 (2)) $g$는 반사이다.

**2.** $g$가 반사 $\operatorname{Ref}_m$이라고 가정하고 모순을 이끈다. $\operatorname{Ref}_{\ell_3} \circ \operatorname{Ref}_{\ell_3}$은 항등함수이므로(직선에 대한 반사의 (1))
$$
\operatorname{Ref}_{\ell_2} \circ \operatorname{Ref}_{\ell_1} = \operatorname{Ref}_{\ell_3} \circ \operatorname{Ref}_m
$$
이다. 왼쪽 사상을 $h$라 하자. $P$가 $\ell_1$과 $\ell_2$ 위에 있으므로 $h(P) = P$이다. $h$는 항등함수가 아니다. 항등함수라면 $\operatorname{Ref}_{\ell_1} = \operatorname{Ref}_{\ell_2}$이고 $\ell_1 = \ell_2$가 되기 때문이다(직선에 대한 반사의 (5)). $h$는 도는 방향을 지키고 고정점이 있는, 항등함수가 아닌 등거리사상이므로 분류의 (2)에 의해 $P$ 둘레의 회전이고 고정점은 $P$ 하나뿐이다.

오른쪽을 보자. $m$과 $\ell_3$이 평행하면 [[rotations-and-translations-of-the-plane|회전과 평행이동]]의 (3)의 (ii)에 의해 $h$가 평행이동이 되어, 고정점이 정확히 하나라는 것과 어긋난다. 따라서 $m$과 $\ell_3$은 한 점 $Q$에서 만나고([[parallel-lines-and-transversals|평행선과 엇각]]의 (1)), $h(Q) = Q$이다. $h$의 고정점은 $P$뿐이므로 $Q = P$이고 $\ell_3$은 $P$를 지난다. 이것은 가정과 어긋난다. 그러므로 $g$는 미끄럼 반사이다.

**3.** $\ell_1$, $\ell_2$의 방향은 $1$, $i$이고 방향수는 $1$, $-1$이므로 $\operatorname{Ref}_{\ell_1}(Z) = \overline{Z}$, $\operatorname{Ref}_{\ell_2}(Z) = -\overline{Z}$이다. $\ell_3$의 방향은 $1 - i$이고 방향수는 $\dfrac{1 - i}{1 + i} = -i$이므로
$$
\begin{aligned}
\operatorname{Ref}_{\ell_3}(Z) &= 1 - i(\overline{Z} - 1) \\
&= -i\overline{Z} + 1 + i
\end{aligned}
$$
이다. $\operatorname{Ref}_{\ell_2}(\operatorname{Ref}_{\ell_1}(Z)) = -Z$이므로
$$
\begin{aligned}
g(Z) &= -i \cdot \overline{(-Z)} + 1 + i \\
&= i\overline{Z} + 1 + i
\end{aligned}
$$
이다. 분류의 (1)에서 $u = i$, $v = 1 + i$이면
$$
\begin{aligned}
t &= \tfrac{1}{2}\bigl(1 + i + i(1 - i)\bigr) = 1 + i, \\
c &= \tfrac{1}{2}(1 + i)
\end{aligned}
$$
이다. 따라서 $g$는 미끄럼 반사이고, 축은 $\tfrac{1 + i}{2}$를 지나고 방향이 $1 + i$인 직선, 곧 $0$과 $1 + i$를 지나는 직선이며, 축을 따라 $1 + i$만큼 민다. $\ell_1$과 $\ell_2$가 만나는 점 $0$이 $\ell_3$ 위에 있지 않으므로 2의 결론과 맞는다.
:::

:::exercise[점대칭 뒤의 반사]
$\ell$이 직선이고 $P$가 평면의 점이라 하자. $F$를 $P$에서 $\ell$에 내린 수선의 발, $m$을 $P$를 지나고 $\ell$에 수직인 직선이라 하고 $g = \operatorname{Ref}_\ell \circ \operatorname{turn}_{P,\pi}$라 하자.
1. $P$가 $\ell$ 위에 있으면 $g = \operatorname{Ref}_m$임을 보여라.
2. $P$가 $\ell$ 위에 있지 않으면 $g$는 축이 $m$인 미끄럼 반사이고, 축을 따라 $2(F - P)$만큼 민다는 것을 보여라.
3. $\ell$이 허수부가 $0$인 점 전체이고 $P = 1 + 2i$일 때 $g$의 식을 구하여 2를 확인하라.
:::

:::solution
$k$를 $P$를 지나고 $\ell$과 평행한 직선이라 하자. $m$은 $\ell$에 수직이므로 $k$에도 수직이고, $m$과 $k$는 $P$에서 만난다. [[rotations-and-translations-of-the-plane|회전과 평행이동]]의 (5)의 (ii)에 의해 $\operatorname{turn}_{P,\pi} = \operatorname{Ref}_k \circ \operatorname{Ref}_m$이다. $P$는 $k$의 점이고 $F$는 $P$에서 $\ell$에 내린 수선의 발이므로 같은 항목의 (3)의 (ii)에 의해 $\operatorname{Ref}_\ell \circ \operatorname{Ref}_k = \operatorname{trs}_{2(F - P)}$이다. 따라서
$$
\begin{aligned}
g &= \operatorname{Ref}_\ell \circ \operatorname{Ref}_k \circ \operatorname{Ref}_m \\
&= \operatorname{trs}_{2(F - P)} \circ \operatorname{Ref}_m
\end{aligned}
$$
이다.

**1.** $P$가 $\ell$ 위에 있으면 $F = P$이고 $\operatorname{trs}_0$은 항등함수이므로 $g = \operatorname{Ref}_m$이다.

**2.** $P$가 $\ell$ 위에 있지 않으면 $F \ne P$이고 두 점은 모두 $m$ 위에 있다. 따라서 $2(F - P)$는 $m$의 방향이고, [[classification-of-plane-isometries|평면의 등거리사상의 분류]]의 정의에 의해 $g$는 축이 $m$인 미끄럼 반사이다.

**3.** 회전과 평행이동의 (5)에 의해 $\operatorname{turn}_{P,\pi}(Z) = 2 + 4i - Z$이고 $\operatorname{Ref}_\ell(Z) = \overline{Z}$이므로 $g(Z) = -\overline{Z} + 2 - 4i$이다. 분류의 (1)에서 $u = -1$, $v = 2 - 4i$이면
$$
\begin{aligned}
t &= \tfrac{1}{2}\bigl(2 - 4i - (2 + 4i)\bigr) = -4i, \\
c &= 1 - 2i
\end{aligned}
$$
이다. 축은 $1 - 2i$를 지나고 방향이 $i$인 직선, 곧 실수부가 $1$인 점 전체이고, 이것은 $P$를 지나고 $\ell$에 수직인 직선이다. $F = 1$이므로 $2(F - P) = -4i = t$이다.
:::
