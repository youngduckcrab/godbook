---
title: 두 원의 근축과 세 원의 근심
title_en: The Radical Axis and the Radical Centre
aliases: [근축, 근심, 방멱이 같은 점, radical axis, radical center, power line, chordal]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "중심이 다른 두 원에 대한 방멱이 같은 점 전체는 두 중심을 지나는 직선에 수직인 직선이고, 이것을 근축이라 한다. 두 원이 두 점에서 만나면 근축은 그 두 점을 지나는 직선이고, 접하면 공통 접선이다. 중심이 한 직선 위에 있지 않은 세 원의 세 근축은 한 점에서 만난다."
requires: [real-number-arithmetic, complex-field, modulus-of-complex-number, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, perpendicular-lines-and-feet, line-and-circle, two-circles, power-of-a-point]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "chordal, 51M99-Chordal.tex:42–50"
    checked: original
    note: "출처는 두 방멱의 식을 같다고 두어 일차식을 얻고 그 자취가 중심선에 수직인 직선이라고 적으며, 이 직선을 chordal 또는 radical axis 라 부른다. 49행의 식에 있는 (x_2-x_2)x 는 (x_2-x_1)x 의 오식이다. 중심이 같은 경우는 말하지 않는다."
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, E The method of coordinates, 7.26 Exercise, p.56"
    checked: original
    note: "두 점의 수직이등분선을 좌표의 일차식으로 적으라는 연습문제이다. 두 점을 중심으로 하고 반지름이 같은 두 원에서 (1)의 식이 이 식이 된다."
  - ref: kurnosenko-apollonius
    loc: "근축의 식과 식 (11), p.4"
    checked: original
    note: "두 원의 근축(radical axis)의 식을 적고, 세 원의 근심(radical center)을 보통은 세 방멱이 같은 점으로 정의한다고 적은 뒤, 원에 직선이 섞여도 되도록 두 근축이 만나는 점으로 정하여 좌표를 행렬식의 비로 적는다. (5)의 (i)의 점이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
평면의 점, "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], $\operatorname{dot}$은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 직선의 방향은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], 수직은 [[perpendicular-lines-and-feet|수직과 수선의 발]], 원의 바깥쪽, 접선, 접선의 길이는 [[line-and-circle|직선과 원, 접선]], 두 원이 접한다는 말은 [[two-circles|두 원의 위치 관계]], 방멱 $\operatorname{pw}_\Gamma(P)$는 [[power-of-a-point|점의 원에 대한 방멱]]의 것이다.

$j = 1, 2, 3$에 대하여 $\Gamma_j$는 중심이 $M_j$이고 반지름이 $r_j$인 원이다. 다음이 성립한다.

1. (**근축**) $M_1 \ne M_2$라 하고 $v = M_2 - M_1$, $k = |M_2|^2 - |M_1|^2 + r_1^2 - r_2^2$으로 두면
   $$
   \begin{aligned}
   &\{P : \operatorname{pw}_{\Gamma_1}(P) = \operatorname{pw}_{\Gamma_2}(P)\} \\
   &\quad = \{P : 2\operatorname{dot}(v, P) = k\}
   \end{aligned}
   $$
   이다. 이 집합은 직선 $M_1M_2$에 수직인 직선이고, $\delta = |M_1 - M_2|$로 둘 때 직선 $M_1M_2$와 점
   $$
   M_1 + \frac{\delta^2 + r_1^2 - r_2^2}{2\delta^2}\,v
   $$
   에서 만난다. 이 직선을 $\Gamma_1$과 $\Gamma_2$의 **근축**(radical axis)이라 한다.
2. (중심이 같은 두 원) $M_1 = M_2$이면, $r_1 \ne r_2$일 때 두 원에 대한 방멱이 같은 점은 없고, $r_1 = r_2$일 때 두 원은 같다. 중심이 같은 두 원에는 근축을 정의하지 않는다.
3. (**근축과 두 원이 만나는 점**) $M_1 \ne M_2$이고 $m$이 두 원의 근축이면
   $$
   m \cap \Gamma_1 = m \cap \Gamma_2 = \Gamma_1 \cap \Gamma_2
   $$
   이다. 따라서 두 원이 서로 다른 두 점 $X$, $Y$에서 만나면 $m$은 직선 $XY$이고, 두 원이 $T$에서 접하면 $m$은 $T$에서의 두 원의 공통 접선이며, 두 원이 만나지 않으면 $m$은 어느 원과도 만나지 않는다.
4. (접선의 길이) $M_1 \ne M_2$이고 $P$가 두 원의 바깥쪽에 있으면, $P$가 근축 위에 있는 것은 정확히 $P$에서 두 원에 그은 접선의 길이가 같을 때이다.
5. (**근심**) $M_1$, $M_2$, $M_3$이 서로 다르다고 하고, $\Gamma_1$과 $\Gamma_2$, $\Gamma_2$와 $\Gamma_3$, $\Gamma_3$과 $\Gamma_1$의 근축을 차례로 $m_{12}$, $m_{23}$, $m_{31}$이라 하자. 이 가운데 두 직선에 속하는 점은 나머지 직선에도 속한다.
   - (i) $M_1$, $M_2$, $M_3$이 한 직선 위에 있지 않으면 세 근축은 정확히 한 점에서 만난다. 이 점을 세 원의 **근심**(radical centre)이라 한다. 근심은 세 원에 대한 방멱이 모두 같은 하나뿐인 점이다.
   - (ii) $M_1$, $M_2$, $M_3$이 한 직선 위에 있으면 세 근축은 모두 그 직선에 수직이고, 셋이 모두 같거나 어느 둘도 만나지 않는다.
:::

:::english
Points of the plane and "collinear" are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", $\operatorname{dot}$ as in "The Dot and Cross Forms of Two Complex Numbers", directions of a line as in "Three Equations of a Line in the Plane", perpendicularity as in "Perpendicular Lines and Feet of Perpendiculars", the exterior of a circle, tangents and lengths of tangents as in "Lines, Circles and Tangents", tangent circles as in "The Relative Position of Two Circles", and the power $\operatorname{pw}_\Gamma(P)$ as in "The Power of a Point".

For $j = 1, 2, 3$ let $\Gamma_j$ be the circle with centre $M_j$ and radius $r_j$. The following hold.

1. (**The radical axis**) Let $M_1 \ne M_2$ and put $v = M_2 - M_1$ and $k = |M_2|^2 - |M_1|^2 + r_1^2 - r_2^2$. Then
   $$
   \begin{aligned}
   &\{P : \operatorname{pw}_{\Gamma_1}(P) = \operatorname{pw}_{\Gamma_2}(P)\} \\
   &\quad = \{P : 2\operatorname{dot}(v, P) = k\}.
   \end{aligned}
   $$
   This set is a line perpendicular to the line $M_1M_2$, and with $\delta = |M_1 - M_2|$ it meets the line $M_1M_2$ at
   $$
   M_1 + \frac{\delta^2 + r_1^2 - r_2^2}{2\delta^2}\,v.
   $$
   The line is called the **radical axis** of $\Gamma_1$ and $\Gamma_2$.
2. (Two circles with the same centre) If $M_1 = M_2$ and $r_1 \ne r_2$, no point has the same power with respect to both circles; if $M_1 = M_2$ and $r_1 = r_2$, the circles are equal. No radical axis is defined for two circles with the same centre.
3. (**The radical axis and the common points**) If $M_1 \ne M_2$ and $m$ is the radical axis of the two circles, then
   $$
   m \cap \Gamma_1 = m \cap \Gamma_2 = \Gamma_1 \cap \Gamma_2.
   $$
   Hence, if the circles meet in two distinct points $X$, $Y$, then $m$ is the line $XY$; if the circles are tangent at $T$, then $m$ is their common tangent at $T$; and if the circles do not meet, then $m$ meets neither circle.
4. (Lengths of tangents) If $M_1 \ne M_2$ and $P$ is in the exterior of both circles, then $P$ is on the radical axis exactly when the tangents from $P$ to the two circles have equal lengths.
5. (**The radical centre**) Suppose $M_1$, $M_2$, $M_3$ are distinct, and let $m_{12}$, $m_{23}$, $m_{31}$ be the radical axes of $\Gamma_1$ and $\Gamma_2$, of $\Gamma_2$ and $\Gamma_3$, and of $\Gamma_3$ and $\Gamma_1$. A point belonging to two of these lines belongs to the remaining one.
   - (i) If $M_1$, $M_2$, $M_3$ are not collinear, the three radical axes meet in exactly one point, called the **radical centre** of the three circles. It is the only point having the same power with respect to all three circles.
   - (ii) If $M_1$, $M_2$, $M_3$ are collinear, the three radical axes are all perpendicular to that line, and either all three are equal or no two of them meet.
:::

## 직관

두 원에서 "똑같이 먼" 점을 찾는다고 합시다. 거리를 중심에서 재면 수직이등분선이 답이지만, 원이 크면 가장자리가 더 가까이 있으니 공평하지 않습니다. 대신 원까지 그은 접선의 길이로 재면, 똑같이 먼 점은 다시 모두 한 직선 위에 놓입니다. 이 직선이 근축입니다. 접선을 그을 수 없는 안쪽의 점까지 넣으려고 접선의 길이의 제곱 대신 방멱을 견줍니다. 반지름이 같으면 두 중심의 수직이등분선이 되고, 한 원이 커지면 근축은 다른 원 쪽으로 밀려납니다.

곧은 직선이 되는 까닭은 방멱의 식에 있습니다. 두 방멱에는 모두 $|P|^2$이 들어 있어서 빼면 사라지고 일차식만 남습니다.

원 셋이 둘씩 서로 두 점에서 만나고 세 중심이 한 직선 위에 있지 않을 때, 두 원씩 짝지어 공통현을 그으면, 세 현을 품는 직선이 약속한 듯 한 점을 지나는 것을 볼 수 있습니다. 첫째와 둘째 원에서 똑같이 멀고 둘째와 셋째 원에서도 똑같이 먼 점은 첫째와 셋째 원에서도 똑같이 멀다는 한 줄이 그 까닭입니다. 삼각형의 세 수직이등분선이 한 점에서 만나는 까닭과 같은 논법입니다.

## 증명

:::idea
두 방멱의 차에서 $|P|^2$이 지워지므로 방멱이 같다는 조건은 일차식이다. 세 원에서는 "같다"가 이어진다는 것만 쓴다.
:::

:::hint[(5)]
(i)에서는 두 근축의 방향을 견주어 만난다는 것부터 보인다.
:::

:::proof
아래에서 "방멱 (1)" 등은 [[power-of-a-point|점의 원에 대한 방멱]], "직선 (3)" 등은 [[equations-of-a-line-in-the-plane|직선의 세 가지 식]], "두 원 (3)" 등은 [[two-circles|두 원의 위치 관계]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

**1의 증명.** 방멱 (1)의 펼친 식을 빼면
$$
\begin{aligned}
&\operatorname{pw}_{\Gamma_1}(P) - \operatorname{pw}_{\Gamma_2}(P) \\
&\quad = 2\operatorname{dot}(v, P) - k
\end{aligned}
$$
이다. $v \ne 0$이므로 직선 (3)에 의해 이 값이 $0$인 점 전체는 $iv$를 방향으로 갖는 직선이고, [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (1)에 의해 직선 $M_1M_2$에 수직이며 그 직선과 정확히 한 점에서 만난다. $P = M_1 + tv$이면 $|P - M_1|^2 = t^2\delta^2$이고 $|P - M_2|^2 = (1 - t)^2\delta^2$이므로, 두 방멱이 같다는 조건은 $(2t - 1)\delta^2 = r_1^2 - r_2^2$이다. 이것을 풀면 $t = \frac{\delta^2 + r_1^2 - r_2^2}{2\delta^2}$이다.

**2의 증명.** $M_1 = M_2$이면 모든 점 $P$에서 $\operatorname{pw}_{\Gamma_1}(P) - \operatorname{pw}_{\Gamma_2}(P) = r_2^2 - r_1^2$이다. 반지름은 양수이므로 이 값이 $0$인 것은 정확히 $r_1 = r_2$일 때이다.

**3의 증명.** 방멱 (1)에 의해 점이 원 위에 있는 것은 그 원에 대한 방멱이 $0$이라는 말이다. $m$의 점에서는 두 방멱이 같으므로 하나가 $0$이면 다른 하나도 $0$이다. 그러므로 $m \cap \Gamma_1 = m \cap \Gamma_2$이고 이것은 $\Gamma_1 \cap \Gamma_2$에 포함된다. 거꾸로 두 원에 함께 속하는 점에서는 두 방멱이 모두 $0$이므로 그 점은 $m$에 속한다.

두 원이 서로 다른 두 점에서 만나면 $m$은 두 점을 모두 지나는 직선이다. 두 원이 $T$에서 접하면 $m$은 $\Gamma_1$과 $T$에서만, $\Gamma_2$와도 $T$에서만 만나므로 정의에 의해 두 원의 접선이다. 두 원이 만나지 않으면 $m \cap \Gamma_1$과 $m \cap \Gamma_2$는 공집합이다.

**4의 증명.** 방멱 (3)에 의해 두 접선의 길이는 두 방멱의 제곱근이고, $0$ 이상인 두 실수는 제곱이 같으면 같다.

**5의 증명.** $P$가 $m_{12}$와 $m_{23}$에 속하면 $\operatorname{pw}_{\Gamma_1}(P) = \operatorname{pw}_{\Gamma_2}(P) = \operatorname{pw}_{\Gamma_3}(P)$이므로 $P$는 $m_{31}$에도 속한다. 다른 두 직선을 잡아도 같다.

(i) $m_{12}$와 $m_{23}$의 방향은 $i(M_2 - M_1)$과 $i(M_3 - M_2)$이다. 세 중심이 한 직선 위에 있지 않으므로 $\operatorname{crs}(M_2 - M_1, M_3 - M_2) = \operatorname{crs}(M_2 - M_1, M_3 - M_1) \ne 0$이고, 두 방향의 $\operatorname{crs}$도 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (4)의 (i)에 의해 같은 값이다. 직선 (4)의 (i)에 의해 $m_{12}$와 $m_{23}$은 정확히 한 점에서 만나고, 그 점은 $m_{31}$에도 속한다. 세 원에 대한 방멱이 모두 같은 점은 $m_{12}$와 $m_{23}$에 함께 속하는 점이다.

(ii) 세 중심을 지나는 직선을 $\ell$이라 하면 (1)에 의해 세 근축은 모두 $\ell$에 수직이다. 수직과 수선의 발의 (6)에 의해 세 근축의 방향 전체는 서로 같고, 직선 (4)의 (ii)에 의해 어느 두 근축도 같거나 만나지 않는다. 어느 둘이 만나면 그 둘은 같은 직선이고, 앞의 주장에 의해 이 직선의 모든 점이 나머지 근축에도 속하므로 셋이 모두 같다.
:::

## 예시와 반례

:::example[두 원 |Z| = 13, |Z − 14| = 15]
두 원은 $5 \pm 12i$에서 만납니다. (1)의 식으로는 $28x = 196 + 169 - 225 = 140$, 곧 $x = 5$이고, 이것은 두 교점을 지나는 직선입니다. 이 직선의 점 $5$에서 두 방멱은 $25 - 169 = -144$와 $81 - 225 = -144$로 같습니다.
:::

:::example[만나지 않는 두 원]
원 $|Z| = 3$과 중심이 $10$이고 반지름이 $1$인 원은 만나지 않습니다. 근축은 $20x = 100 + 9 - 1 = 108$, 곧 $x = \tfrac{27}{5}$입니다. 두 중심의 한가운데인 $5$에서 작은 원 쪽으로 조금 밀려 있습니다. 점 $\tfrac{27}{5}$에서 두 원에 그은 접선의 길이의 제곱은 $\tfrac{729}{25} - 9 = \tfrac{504}{25}$와 $\tfrac{529}{25} - 1 = \tfrac{504}{25}$로 같습니다.
:::

:::example[세 원의 근심]
중심이 $0$, $6$, $6i$이고 반지름이 $3$, $3$, $1$인 세 원을 봅시다. 첫째와 둘째의 근축은 $x = 3$입니다. 첫째와 셋째의 근축은 $12y = 36 + 9 - 1 = 44$, 곧 $y = \tfrac{11}{3}$입니다. 근심은 $3 + \tfrac{11}{3}i$이고, 세 방멱은 모두 $9 + \tfrac{121}{9} - 9 = \tfrac{121}{9}$입니다. 셋째 원에서는 $9 + \tfrac{49}{9} - 1 = \tfrac{121}{9}$로 확인됩니다.
:::

:::counterexample[중심이 한 직선 위에 있는 세 원]
중심이 $0$, $4$, $10$이고 반지름이 모두 $1$인 세 원의 근축은 $x = 2$, $x = 7$, $x = 5$로 서로 만나지 않습니다. 중심이 한 직선 위에 있지 않다는 (5)의 (i)의 가정을 빼면 근심이 없을 수 있습니다. 반대로 $4i$와 $-4i$를 함께 지나는 세 원, 예를 들어 중심이 $-3$, $0$, $3$이고 반지름이 $5$, $4$, $5$인 세 원에서는 세 근축이 모두 세로축입니다.
:::

## 확인 질문

:::check[근축은 늘 두 중심 사이를 지나는가?]
그렇지 않습니다. $|Z| = 5$와 중심이 $1$이고 반지름이 $1$인 원에서는 $2x = 1 + 25 - 1$, 곧 $x = \tfrac{25}{2}$가 근축이고, 두 중심 $0$, $1$은 모두 이 직선의 같은 쪽에 있습니다. (1)의 식에서 $\tfrac{\delta^2 + r_1^2 - r_2^2}{2\delta^2}$이 $0$과 $1$ 사이에 있을 까닭은 없습니다.
:::

:::check[만나지 않는 두 원의 근축을 자와 컴퍼스로 어떻게 그리는가?]
두 원과 각각 두 점에서 만나는 셋째 원을, 세 중심이 한 직선 위에 있지 않게 그립니다. 셋째 원과 두 원의 공통현을 품는 두 직선은 각각 근축이므로 (5)의 (i)에 의해 그 교점은 처음 두 원의 근축 위에 있습니다. 이 점에서 두 중심을 지나는 직선에 수선을 내리면 그 수선이 근축입니다.
:::
