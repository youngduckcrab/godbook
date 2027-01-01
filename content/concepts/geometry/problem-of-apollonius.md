---
title: 아폴로니우스 문제
title_en: The Problem of Apollonius
aliases: [세 원에 접하는 원, 아폴로니우스의 접촉 문제, problem of Apollonius, circles tangent to three given circles, Apollonius problem]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "중심이 한 직선 위에 있지 않은 세 원에 모두 접하는 원을 찾는다. 원마다 바깥에서 접하는지 안에서 접하는지를 부호로 정하면 문제가 이차방정식 하나로 바뀌고, 그래서 답은 많아야 여덟이다. 여덟 개가 모두 나오는 예와 하나도 없는 조건을 보이고, 서로 접하는 세 원의 한 예에서 답을 모두 구한다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-field, modulus-of-complex-number, lines-and-circles-through-points, plane-dot-and-cross, segments-and-rays-in-the-plane, equations-of-a-line-in-the-plane, similarity-of-the-plane, line-and-circle, two-circles]
proof: full
sources:
  - ref: kurnosenko-apollonius
    loc: "식 (1)과 그 앞뒤의 문장, p.1, Figure 1, p.2"
    checked: original
    note: "세 원에 접하는 원의 중심과 반지름을 부호 ± 가 든 세 방정식의 해로 적는다. (1)의 식과 같다. 출처는 부호를 원의 방향으로 풀이하고, 방향을 정한 세 원에 접하는 방향 있는 원이 0, 1, 2 개이며 원의 방향을 하나씩 뒤집어 나머지 답을 얻는다고 적는다. (2)와 (3)의 셈과 같은 짜임이다. 출처는 접하는 직선도 답으로 세고, 이 항목은 원만 센다. Figure 1 은 답이 여덟인 배치를 그리는데, 그 가운데 하나는 직선이다."
  - ref: petrunin-euclidean-plane
    loc: "19 Geometric constructions, A Classical problems, 19.2 Problem of Apollonius, p.157; 10 Inversion, C The method of inversion, 10.13 Exercise, p.78"
    checked: original
    note: "주어진 세 원에 접하는 원을 작도하라는 문제로 진술하고, 풀이는 다른 책을 가리킨다. 10.13 은 둘씩 접하는 네 원의 접점 여섯 가운데 넷이 한 원이나 직선 위에 있음을 보이라는 문제이다. (6)의 세 원과 답 하나가 그런 네 원이다."
  - ref: kurnosenko-apollonius
    loc: "The general case, 식 (16), p.6; The case U = 0, p.7; Descartes' three-circles theorem, 식 (19), p.8"
    checked: original
    note: "p.6 은 접하는 원의 곡률을 이차방정식의 해로 얻는다. (2)의 이차방정식과 짜임이 같다. p.7 은 세 원이 한 점을 함께 지나는 경우와 한 점에서 함께 접하는 경우를 따로 다룬다. 앞의 것은 확인 질문 '주어진 세 원이 한 점을 함께 지나면 (2)의 방정식에서 무엇을 알 수 있는가?', 뒤의 것은 반례 '0 에서 함께 접하는 세 원'과 같은 상황이다. p.8 은 둘씩 접하는 세 원에서 답의 곡률이 세 곡률의 합과, 둘씩의 곱의 합의 제곱근의 두 배로 정해진다고 적는다. (6)의 세 원에서 셈하면 반지름 6/23 과 6 이 나온다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
평면의 점, 거리, "한 직선 위에 있다"는 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원과 중심, 반지름은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], $\operatorname{dot}$과 $\operatorname{crs}$는 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]], 원의 안쪽과 바깥쪽은 [[line-and-circle|직선과 원, 접선]], 두 원이 접한다, 바깥에서 접한다, 안에서 접한다는 말은 [[two-circles|두 원의 위치 관계]]의 것이다. 접하는 두 원은 서로 다르다.

$j = 1, 2, 3$에 대하여 $\Gamma_j$는 중심이 $M_j$이고 반지름이 $r_j$인 원이다. $\Gamma_1$, $\Gamma_2$, $\Gamma_3$에 모두 접하는 원을 찾는 문제를 **아폴로니우스 문제**(problem of Apollonius)라 한다. 여기서는 원만 찾고, 세 원에 모두 접하는 직선은 답으로 세지 않는다.

(1)과 (5)를 뺀 나머지에서는 $M_1$, $M_2$, $M_3$이 한 직선 위에 있지 않다고 가정한다. 다음이 성립한다.

1. (**접한다는 말의 식**) $\Gamma$가 중심이 $Z$이고 반지름이 $r$인 원이라 하자. $\Gamma$가 $\Gamma_j$에 접하거나 $\Gamma = \Gamma_j$인 것은 정확히 $1$과 $-1$ 가운데 어떤 $\varepsilon$에 대하여
   $$
   |Z - M_j| = |r + \varepsilon r_j|
   $$
   일 때이다. $\varepsilon = 1$이면 두 원은 바깥에서 접하고, $\varepsilon = -1$이면 안에서 접하거나 같다.
2. (**부호를 정하면 이차방정식**) $\varepsilon_1$, $\varepsilon_2$, $\varepsilon_3$이 각각 $1$이나 $-1$이라 하고
   $$
   \begin{gathered}
   s_j = \varepsilon_jr_j, \quad t_j = s_j - s_1, \\
   v_j = M_j - M_1, \\
   g_j = \tfrac{1}{2}(|v_j|^2 - t_j^2), \\
   m = \operatorname{crs}(v_2, v_3)
   \end{gathered}
   $$
   로 두자. $m \ne 0$이다. 또
   $$
   \begin{aligned}
   P &= \frac{i}{m}(g_3v_2 - g_2v_3), \\
   Q &= \frac{i}{m}(t_2v_3 - t_3v_2)
   \end{aligned}
   $$
   로 두자. 점 $Z$와 실수 $T$에 대하여, 세 식
   $$
   \begin{gathered}
   |Z - M_j| = |T + s_j| \\
   (j = 1, 2, 3)
   \end{gathered}
   $$
   이 모두 성립하는 것은 정확히 $U = T + s_1$이
   $$
   \begin{aligned}
   &(|Q|^2 - 1)U^2 \\
   &\quad + 2\operatorname{dot}(P, Q)U + |P|^2 = 0
   \end{aligned}
   $$
   을 만족하고 $Z = M_1 + P + UQ$일 때이다. 이 방정식의 세 계수가 모두 $0$이지는 않으므로 이런 $T$는 많아야 둘이다.
3. (**답은 많아야 여덟**) $\Gamma_1$, $\Gamma_2$, $\Gamma_3$에 모두 접하는 원은 많아야 여덟 개이다. 그런 원의 중심 $Z$와 반지름 $r$은, $\varepsilon_1 = 1$인 네 가지 부호 가운데 어떤 것에 대하여 $T = r$이거나 $T = -r$로 (2)의 세 식을 만족한다. 거꾸로 (2)의 세 식을 만족하는 $Z$와 $T$에서 $T \ne 0$이면, 중심이 $Z$이고 반지름이 $|T|$인 원은 $j = 1, 2, 3$마다 $\Gamma_j$에 접하거나 $\Gamma_j$와 같다. $T = 0$이면 $Z$는 주어진 세 원이 함께 지나는 점이고, 이 $T$에서는 원이 나오지 않는다.
4. (**여덟 개인 예**) $M_1 = 0$, $M_2 = 4$, $M_3 = 2 + 2\sqrt{3}\,i$이고 $r_1 = r_2 = r_3 = 1$이면 세 원에 모두 접하는 원은 정확히 여덟 개이다. $f(Z) = \omega Z + 4$, $\omega = \frac{1}{2}(-1 + \sqrt{3}\,i)$라 할 때 여덟 원은 다음과 같다.
   - (i) 중심이 $2 + \frac{2}{\sqrt{3}}i$이고 반지름이 $\frac{4}{\sqrt{3}} - 1$, $\frac{4}{\sqrt{3}} + 1$인 두 원.
   - (ii) 중심이 $Z_1 = 2 + \frac{3 + \sqrt{3}}{2}i$, $f(Z_1)$, $f(f(Z_1))$이고 반지름이 $\frac{3\sqrt{3} - 1}{2}$인 세 원.
   - (iii) 중심이 $Z_2 = 2 + \frac{\sqrt{3} - 3}{2}i$, $f(Z_2)$, $f(f(Z_2))$이고 반지름이 $\frac{3\sqrt{3} + 1}{2}$인 세 원.
5. (**하나도 없는 조건**) $\Gamma_2$의 모든 점이 $\Gamma_1$의 안쪽에 있고 $\Gamma_3$의 모든 점이 $\Gamma_1$의 바깥쪽에 있으면, 세 원에 모두 접하는 원은 없다. 여기서는 세 중심이 한 직선 위에 있어도 된다.
6. (**서로 접하는 세 원의 예**) $M_1 = 0$, $M_2 = 3$, $M_3 = 4i$이고 $r_1 = 1$, $r_2 = 2$, $r_3 = 3$이면 세 원은 둘씩 바깥에서 접한다. 이 세 원에 모두 접하는 원은 정확히 둘이다. 하나는 중심이 $\frac{21 + 20i}{23}$, 반지름이 $\frac{6}{23}$이고 세 원과 모두 바깥에서 접한다. 다른 하나는 중심이 $3 + 4i$, 반지름이 $6$이고 세 원과 모두 안에서 접한다.
:::

:::english
Points of the plane, distances and collinearity are as in "Segments and Rays in the Plane", circles with their centres and radii as in "Lines and Circles Through Two Points", $\operatorname{dot}$ and $\operatorname{crs}$ as in "The Dot and Cross Forms of Two Complex Numbers", the interior and exterior of a circle as in "Lines, Circles and Tangents", and tangent, externally tangent and internally tangent circles as in "The Relative Position of Two Circles". Two tangent circles are different.

For $j = 1, 2, 3$ let $\Gamma_j$ be the circle with centre $M_j$ and radius $r_j$. Finding the circles tangent to all of $\Gamma_1$, $\Gamma_2$, $\Gamma_3$ is called the **problem of Apollonius**. Here only circles are sought, and lines tangent to all three circles are not counted as solutions.

Except in (1) and (5), assume that $M_1$, $M_2$, $M_3$ are not collinear. The following hold.

1. (**Tangency as an equation**) Let $\Gamma$ be the circle with centre $Z$ and radius $r$. Then $\Gamma$ is tangent to $\Gamma_j$ or $\Gamma = \Gamma_j$ exactly when, for some $\varepsilon$ among $1$ and $-1$,
   $$
   |Z - M_j| = |r + \varepsilon r_j|.
   $$
   If $\varepsilon = 1$ the circles are externally tangent, and if $\varepsilon = -1$ they are internally tangent or equal.
2. (**With the signs fixed, a quadratic equation**) Let each of $\varepsilon_1$, $\varepsilon_2$, $\varepsilon_3$ be $1$ or $-1$, and put
   $$
   \begin{gathered}
   s_j = \varepsilon_jr_j, \quad t_j = s_j - s_1, \\
   v_j = M_j - M_1, \\
   g_j = \tfrac{1}{2}(|v_j|^2 - t_j^2), \\
   m = \operatorname{crs}(v_2, v_3).
   \end{gathered}
   $$
   Then $m \ne 0$. Put also
   $$
   \begin{aligned}
   P &= \frac{i}{m}(g_3v_2 - g_2v_3), \\
   Q &= \frac{i}{m}(t_2v_3 - t_3v_2).
   \end{aligned}
   $$
   For a point $Z$ and a real number $T$, the three equations
   $$
   \begin{gathered}
   |Z - M_j| = |T + s_j| \\
   (j = 1, 2, 3)
   \end{gathered}
   $$
   all hold exactly when $U = T + s_1$ satisfies
   $$
   \begin{aligned}
   &(|Q|^2 - 1)U^2 \\
   &\quad + 2\operatorname{dot}(P, Q)U + |P|^2 = 0
   \end{aligned}
   $$
   and $Z = M_1 + P + UQ$. The three coefficients of this equation are not all $0$, so there are at most two such $T$.
3. (**At most eight solutions**) There are at most eight circles tangent to all of $\Gamma_1$, $\Gamma_2$, $\Gamma_3$. The centre $Z$ and the radius $r$ of such a circle satisfy the three equations of (2) with $T = r$ or $T = -r$ for some one of the four choices of signs with $\varepsilon_1 = 1$. Conversely, if $Z$ and $T$ satisfy the three equations of (2) and $T \ne 0$, then for each $j = 1, 2, 3$ the circle with centre $Z$ and radius $|T|$ is tangent to $\Gamma_j$ or equal to $\Gamma_j$. If $T = 0$, then $Z$ is a point common to the three given circles, and this $T$ gives no circle.
4. (**An example with eight**) If $M_1 = 0$, $M_2 = 4$, $M_3 = 2 + 2\sqrt{3}\,i$ and $r_1 = r_2 = r_3 = 1$, there are exactly eight circles tangent to all three circles. With $f(Z) = \omega Z + 4$, $\omega = \frac{1}{2}(-1 + \sqrt{3}\,i)$, the eight circles are the following.
   - (i) The two circles with centre $2 + \frac{2}{\sqrt{3}}i$ and radii $\frac{4}{\sqrt{3}} - 1$, $\frac{4}{\sqrt{3}} + 1$.
   - (ii) The three circles with centres $Z_1 = 2 + \frac{3 + \sqrt{3}}{2}i$, $f(Z_1)$, $f(f(Z_1))$ and radius $\frac{3\sqrt{3} - 1}{2}$.
   - (iii) The three circles with centres $Z_2 = 2 + \frac{\sqrt{3} - 3}{2}i$, $f(Z_2)$, $f(f(Z_2))$ and radius $\frac{3\sqrt{3} + 1}{2}$.
5. (**A condition for no solution**) If all points of $\Gamma_2$ are in the interior of $\Gamma_1$ and all points of $\Gamma_3$ are in the exterior of $\Gamma_1$, there is no circle tangent to all three circles. Here the three centres may be collinear.
6. (**An example of three mutually tangent circles**) If $M_1 = 0$, $M_2 = 3$, $M_3 = 4i$ and $r_1 = 1$, $r_2 = 2$, $r_3 = 3$, the three circles are pairwise externally tangent. There are exactly two circles tangent to all three. One has centre $\frac{21 + 20i}{23}$ and radius $\frac{6}{23}$ and is externally tangent to all three circles. The other has centre $3 + 4i$ and radius $6$ and is internally tangent to all three circles.
:::

## 직관

크기가 다른 동전 세 개를 책상에 놓고, 세 동전에 모두 닿는 원을 그려 봅시다. 세 동전 사이의 틈에 꼭 끼는 작은 원이 있을 수 있고, 세 동전을 모두 감싸며 닿는 큰 원도 있을 수 있습니다. 어떤 동전은 감싸고 어떤 동전은 바깥에 두면서 닿는 원도 생각할 수 있습니다. 동전마다 "바깥에서 닿는다"와 "안에서 닿는다"의 두 가지가 있으므로 모두 $2 \cdot 2 \cdot 2 = 8$가지이고, 이것이 답이 많아야 여덟인 까닭의 밑그림입니다.

밑그림대로 한 가지에 하나씩 답이 있는 것은 아닙니다. 부호를 정해 식을 세우면 이차방정식이 나오는데, 두 근의 부호에 따라 두 답이 모두 한 가지에 몰리기도 하고 없기도 합니다. 그래도 부호를 모두 뒤집은 식은 $T$의 부호만 바꾼 같은 식이므로, 이차방정식은 넷만 풀면 되고 근은 모두 합해 많아야 여덟입니다.

식을 푸는 요령은 앞에서와 같습니다. 세 식 $|Z - M_j|^2 = (T + s_j)^2$에서 두 식씩 빼면 $|Z|^2$과 $T^2$이 사라지고 일차식 둘이 남습니다. 두 일차식에서 $Z$를 $T$로 나타내어 첫 식에 넣으면 $T$의 이차방정식이 됩니다.

원 두 개가 서로 접하면 반전으로도 풀 수 있습니다. 접점을 중심으로 반전하면 두 원이 나란한 두 직선으로 바뀌고, 문제는 나란한 두 직선과 원 하나에 접하는 원을 찾는 것이 됩니다. 나란한 두 직선에 접하는 원은 크기가 정해져 있으므로 훨씬 쉽습니다.

:::figure{name="problem-of-apollonius" alt="반지름이 모두 1이고 중심이 정삼각형을 이루는 세 원을 네 칸에 똑같이 그렸다. 칸마다 세 원에 모두 접하는 원이 주황 실선으로 하나, 파랑 점선으로 하나 있어 모두 여덟 개이다."}
중심이 $0$, $4$, $2 + 2\sqrt{3}\,i$인 세 원의 반지름을 바꾸며 답을 셉니다. 처음 그림은 (4)의 예입니다. 칸 아래의 괄호는 부호 $(\varepsilon_1, \varepsilon_2, \varepsilon_3)$이고, 주황 원은 $\varepsilon_j = 1$인 $\Gamma_j$와 바깥에서, 파랑 원은 $\varepsilon_j = 1$인 $\Gamma_j$와 안에서 접합니다. $\varepsilon_j = -1$이면 반대입니다. 큰 원은 칸 밖으로 잘려 보일 수 있습니다.
:::

## 증명

:::idea
접한다는 말을 부호가 든 거리의 식으로 바꾸고, 부호 있는 수 $T$로 $r$과 $-r$을 한꺼번에 다룬다. 이차방정식이 $0 = 0$이 되면 $T = -s_j$를 넣은 세 점이 $M_1$, $M_2$, $M_3$이 되어 한 직선 위에 놓인다.
:::

:::hint[(2)]
$\operatorname{dot}(v_2, z) = a$, $\operatorname{dot}(v_3, z) = b$인 $z$는 $\frac{i}{m}(bv_2 - av_3)$ 하나뿐이다.
:::

:::hint[(5)]
접하는 두 원에서, 한 원의 접점이 아닌 점은 모두 다른 원의 한쪽에만 있다.
:::

:::proof
아래에서 "두 원 (1)" 등은 [[two-circles|두 원의 위치 관계]], "꼴 (4)" 등은 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 번호이다. 복소수가 올 자리에 쓴 실수는 허수부가 $0$인 복소수로 읽는다([[complex-field|복소수체]]의 (3)).

**1의 증명.** $\delta = |Z - M_j|$라 하자. $r + r_j > 0$이다. $\Gamma$와 $\Gamma_j$가 접하면 두 원 (5)에 의해 바깥에서 접하면서 $\delta = r + r_j$이거나, 안에서 접하면서 $\delta = |r - r_j|$이다. $\Gamma = \Gamma_j$이면 $\delta = 0 = |r - r_j|$이다. 거꾸로 $\delta = r + r_j$이면 $\delta > 0$이므로 두 원 (1)의 (ii)와 (5)에 의해 두 원은 접하고, $|r - r_j| < r + r_j$이므로 바깥에서 접한다. $\delta = |r - r_j| > 0$이면 같은 까닭으로 안에서 접한다. $\delta = |r - r_j| = 0$이면 두 원은 같다.

**2의 증명.** $M_1$, $M_2$, $M_3$이 한 직선 위에 있지 않으므로 $v_2 \ne 0$이고 $m = \operatorname{crs}(v_2, v_3) \ne 0$이다([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (2)). 먼저 다음을 보인다.

(가) 실수 $a$, $b$에 대하여 $\operatorname{dot}(v_2, z) = a$이고 $\operatorname{dot}(v_3, z) = b$인 복소수 $z$는 $\frac{i}{m}(bv_2 - av_3)$ 하나뿐이다.

꼴 (2)와 (4)에 의해 $\operatorname{dot}(v, iw) = \operatorname{dot}(iw, v) = \operatorname{crs}(w, v)$이다. 그러므로 이 $z$에서
$$
\begin{aligned}
\operatorname{dot}(v_2, z) &= \tfrac{1}{m}\operatorname{crs}(bv_2 - av_3, v_2) \\
&= \tfrac{1}{m}(-a)(-m) = a, \\
\operatorname{dot}(v_3, z) &= \tfrac{1}{m}\operatorname{crs}(bv_2 - av_3, v_3) \\
&= \tfrac{1}{m}bm = b
\end{aligned}
$$
이다. 두 식을 만족하는 $z$가 둘이면 그 차 $y$는 $\operatorname{dot}(v_2, y) = 0$이고 $\operatorname{dot}(v_3, y) = 0$이다. 꼴 (5)에 의해 $y = t \cdot iv_2$인 실수 $t$가 있고 $0 = \operatorname{dot}(v_3, y) = t\operatorname{crs}(v_2, v_3) = tm$이므로 $t = 0$, $y = 0$이다.

$z = Z - M_1$, $U = T + s_1$로 두면 $T + s_j = U + t_j$이고 $t_1 = 0$, $v_1 = 0$이다. 양쪽이 $0$ 이상이므로 세 식은
$$
\begin{aligned}
|z|^2 &= U^2, \\
|z - v_j|^2 &= (U + t_j)^2 \quad (j = 2, 3)
\end{aligned}
$$
이라는 말이다. 첫 식 아래에서 둘째 줄의 식은, 펼쳐서 첫 식을 빼면(꼴 (6))
$$
\operatorname{dot}(v_j, z) = g_j - t_jU \quad (j = 2, 3)
$$
와 같은 말이다. (가)에 의해 이것은
$$
\begin{aligned}
z &= \frac{i}{m}\bigl((g_3 - t_3U)v_2 \\
&\qquad - (g_2 - t_2U)v_3\bigr) \\
&= P + UQ
\end{aligned}
$$
라는 말이다. 그러므로 세 식은 $z = P + UQ$이고 $|P + UQ|^2 = U^2$이라는 말과 같다. 뒤의 식을 펼치면 진술의 방정식이다.

세 계수가 모두 $0$이라고 하자. 그러면 모든 실수 $T$에서 $Z(T) = M_1 + P + (T + s_1)Q$가 세 식을 만족한다. $T = -s_j$를 넣으면 $|Z(-s_j) - M_j| = 0$이므로 $M_j = Z(-s_j)$이다. $|Q| = 1$이므로 점 $Z(T)$는 모두 한 직선 위에 있고, 따라서 $M_1$, $M_2$, $M_3$이 한 직선 위에 있게 되어 가정에 어긋난다. 계수가 모두 $0$은 아닌 이차 이하의 방정식 $\alpha U^2 + \beta U + \gamma = 0$의 실근은 많아야 둘이다.

**3의 증명.** $\Gamma$가 세 원에 모두 접하고 중심이 $Z$, 반지름이 $r$이라 하자. (1)에 의해 $|Z - M_j| = |r + \varepsilon_jr_j|$인 $\varepsilon_1$, $\varepsilon_2$, $\varepsilon_3$이 있다. $\varepsilon_1 = 1$이면 $T = r$로 (2)의 세 식이 성립한다. $\varepsilon_1 = -1$이면 부호를 모두 바꾼 $-\varepsilon_1$, $-\varepsilon_2$, $-\varepsilon_3$과 $T = -r$로 세 식이 성립한다. $|-r - \varepsilon_jr_j| = |r + \varepsilon_jr_j|$이기 때문이다. $\varepsilon_1 = 1$인 부호는 네 가지이고, (2)에 의해 부호마다 $T$는 많아야 둘이며, 부호와 $T$가 정해지면 중심 $Z = M_1 + P + UQ$와 반지름 $r = |T|$가 정해진다. 그러므로 원은 많아야 $4 \cdot 2 = 8$개이다.

거꾸로 $Z$와 $T$가 (2)의 세 식을 만족하고 $T \ne 0$이라 하자. $T > 0$이면 $|Z - M_j| = \bigl||T| + \varepsilon_jr_j\bigr|$이고, $T < 0$이면 $|Z - M_j| = \bigl||T| - \varepsilon_jr_j\bigr|$이므로 (1)에 의해 주장이 성립한다. $T = 0$이면 $|Z - M_j| = r_j$이다.

**4의 증명.** $\operatorname{crs}(4, 2 + 2\sqrt{3}\,i) = 8\sqrt{3} \ne 0$이므로 세 중심은 한 직선 위에 있지 않다. (3)에 의해 서로 다른 여덟 원이 모두 접한다는 것만 보이면 된다. 적은 반지름은 모두 $1$이 아니므로 어느 원도 주어진 원과 같지 않다. 중심이 $Z = 2 + yi$ ($y$는 실수)이면
$$
\begin{gathered}
|Z|^2 = |Z - 4|^2 = 4 + y^2, \\
|Z - M_3| = |y - 2\sqrt{3}|
\end{gathered}
$$
이다.

(i) $y = \frac{2}{\sqrt{3}}$이면 $4 + y^2 = \frac{16}{3}$이고 $2\sqrt{3} - y = \frac{4}{\sqrt{3}}$이므로 세 중심까지의 거리가 모두 $\frac{4}{\sqrt{3}}$이다. $r = \frac{4}{\sqrt{3}} - 1 > 0$이면 이 거리는 $r + 1$이고, $r = \frac{4}{\sqrt{3}} + 1$이면 $r - 1$이다. (1)에 의해 두 원은 세 원에 모두 접한다.

(ii) $y = \frac{3 + \sqrt{3}}{2}$, $r = \frac{3\sqrt{3} - 1}{2}$이면
$$
\begin{aligned}
4 + y^2 &= 7 + \tfrac{3}{2}\sqrt{3} \\
&= \Bigl(\frac{3\sqrt{3} + 1}{2}\Bigr)^2 = (r + 1)^2, \\
2\sqrt{3} - y &= \frac{3\sqrt{3} - 3}{2} = r - 1 > 0
\end{aligned}
$$
이므로 (1)에 의해 이 원은 세 원에 모두 접한다.

(iii) $y = \frac{\sqrt{3} - 3}{2}$, $r = \frac{3\sqrt{3} + 1}{2}$이면
$$
\begin{aligned}
4 + y^2 &= 7 - \tfrac{3}{2}\sqrt{3} \\
&= \Bigl(\frac{3\sqrt{3} - 1}{2}\Bigr)^2 = (r - 1)^2, \\
2\sqrt{3} - y &= \frac{3\sqrt{3} + 3}{2} = r + 1
\end{aligned}
$$
이므로 (1)에 의해 이 원도 세 원에 모두 접한다.

$|\omega| = 1$이므로 $f$는 닮음비가 $1$인 닮음사상이고, 중심이 $Z$이고 반지름이 $r$인 원을 중심이 $f(Z)$이고 반지름이 $r$인 원으로 옮긴다([[similarity-of-the-plane|평면의 닮음사상]]의 (1)과 (3)의 (iii)). 셈하면 $f(M_1) = M_2$, $f(M_2) = M_3$, $f(M_3) = M_1$이고 세 반지름이 같으므로 $f$는 주어진 세 원을 서로 자리만 바꾼다. $f$는 전단사이므로 만나는 점의 개수를 바꾸지 않는다. 따라서 $f$는 세 원에 모두 접하는 원을 세 원에 모두 접하는 원으로 옮기고, (ii)와 (iii)의 원은 모두 세 원에 접한다.

여덟 원이 서로 다름을 보인다. $\omega \ne 1$이므로 $f(Z) = Z$인 점은 하나뿐이고, $Z = 2 + \frac{2}{\sqrt{3}}i$는 $M_1$, $M_2$, $M_3$에서 같은 거리에 있는 점이므로 $f(Z)$도 그렇다. 그런 점은 $\operatorname{dot}(v_j, z) = \frac{1}{2}|v_j|^2$ ($j = 2, 3$)를 만족하므로 (가)에 의해 하나뿐이다. 그러므로 $f$의 고정점은 이 점이고, $Z_1$과 $Z_2$는 고정점이 아니다. 또 $f \circ f \circ f$는 $M_1$, $M_2$, $M_3$을 제자리에 두는 $Z$의 일차식 $\omega^3Z + v$ 꼴이므로 항등함수이다. $Z_1$, $f(Z_1)$, $f(f(Z_1))$ 가운데 둘이 같으면, 바로 $f(Z_1) = Z_1$이거나 양쪽에 $f$를 한 번이나 두 번 더 하여 $f(Z_1) = Z_1$을 얻으므로 셋은 서로 다르다. $Z_2$에서도 같다. 네 반지름 $\frac{4}{\sqrt{3}} - 1$, $\frac{4}{\sqrt{3}} + 1$, $\frac{3\sqrt{3} - 1}{2}$, $\frac{3\sqrt{3} + 1}{2}$은 서로 다르다. $\sqrt{3}$을 곱하면 차례로 $4 - \sqrt{3}$, $4 + \sqrt{3}$, $\frac{9 - \sqrt{3}}{2}$, $\frac{9 + \sqrt{3}}{2}$이고, $1 < \sqrt{3} < 2$이므로 첫째는 $3$보다 작고 셋째는 $\frac{7}{2}$과 $4$ 사이, 넷째는 $5$와 $\frac{11}{2}$ 사이, 둘째는 $5$와 $6$ 사이이다. 둘째에서 넷째를 빼면 $\frac{\sqrt{3} - 1}{2} > 0$이다. 그러므로 여덟 원은 서로 다르다.

**5의 증명.** 원 $\Gamma$가 세 원에 모두 접한다고 하고, $\Gamma$와 $\Gamma_1$의 접점을 $X$라 하자. 두 원 (5)에 의해 $\Gamma$의 $X$가 아닌 점은 모두 $\Gamma_1$의 바깥쪽에 있거나 모두 $\Gamma_1$의 안쪽에 있다. 바깥에서 접하면 앞의 경우이고, 안에서 접하면 두 반지름 가운데 $\Gamma$의 것이 작을 때 뒤의 경우, 클 때 앞의 경우이다. 그런데 $\Gamma$와 $\Gamma_2$의 접점은 $\Gamma_1$의 안쪽에, $\Gamma$와 $\Gamma_3$의 접점은 $\Gamma_1$의 바깥쪽에 있고, $X$는 $\Gamma_1$ 위에 있으므로 두 접점은 $X$가 아니다. 이것은 모순이다.

**6의 증명.** $|M_1 - M_2| = 3 = 1 + 2$, $|M_1 - M_3| = 4 = 1 + 3$, $|M_2 - M_3| = 5 = 2 + 3$이므로 (1)에 의해 세 원은 둘씩 바깥에서 접한다. $v_2 = 3$, $v_3 = 4i$이고 $m = 12 \ne 0$이다. $Z = x + yi$ ($x$, $y$는 실수)로 쓰면 (2)의 증명에 의해 세 식은
$$
\begin{gathered}
3x = \tfrac{1}{2}(9 - t_2^2) - t_2U, \\
4y = \tfrac{1}{2}(16 - t_3^2) - t_3U, \\
x^2 + y^2 = U^2
\end{gathered}
$$
이라는 말이다. (3)에 의해 $\varepsilon_1 = 1$인 네 가지 부호를 보면 된다. 이때 $s_1 = 1$, $T = U - 1$이다.

- $\varepsilon_2 = \varepsilon_3 = 1$이면 $t_2 = 1$, $t_3 = 2$이고 $x = \frac{4 - U}{3}$, $y = \frac{3 - U}{2}$이다. 셋째 식에 $36$을 곱해 정리하면 $23U^2 + 86U - 145 = 0$, 곧 $(23U - 29)(U + 5) = 0$이다. $U = \frac{29}{23}$이면 $T = \frac{6}{23}$, $Z = \frac{21 + 20i}{23}$이고, $U = -5$이면 $T = -6$, $Z = 3 + 4i$이다.
- $\varepsilon_2 = 1$, $\varepsilon_3 = -1$이면 $t_2 = 1$, $t_3 = -4$이고 $x = \frac{4 - U}{3}$, $y = U$이다. 셋째 식에서 $x = 0$, $U = 4$이고 $T = 3$, $Z = 4i$이다. 이 원은 $\Gamma_3$이다.
- $\varepsilon_2 = -1$, $\varepsilon_3 = 1$이면 $t_2 = -3$, $t_3 = 2$이고 $x = U$, $y = \frac{3 - U}{2}$이다. 셋째 식에서 $y = 0$, $U = 3$이고 $T = 2$, $Z = 3$이다. 이 원은 $\Gamma_2$이다.
- $\varepsilon_2 = \varepsilon_3 = -1$이면 $t_2 = -3$, $t_3 = -4$이고 $x = U$, $y = U$이다. 셋째 식에서 $U = 0$이고 $T = -1$, $Z = 0$이다. 이 원은 $\Gamma_1$이다.

그러므로 세 원에 모두 접하는 원은 첫째 경우의 두 원 가운데 있다. 반지름이 $\frac{6}{23}$과 $6$이어서 주어진 원과 같지 않으므로 (3)에 의해 두 원은 모두 접한다. $T = \frac{6}{23}$일 때 $|Z - M_j| = \frac{6}{23} + r_j$이므로 바깥에서 접하고, $T = -6$일 때 $|Z - M_j| = |6 - r_j|$이므로 안에서 접한다.
:::

## 예시와 반례

:::example[(6)의 두 원을 거리로 확인하기]
중심이 $3 + 4i$이고 반지름이 $6$인 원에서 $0$, $3$, $4i$까지의 거리는 $5$, $4$, $3$이고, 이것은 $6 - 1$, $6 - 2$, $6 - 3$입니다. 그래서 이 원은 세 원을 모두 안에 품으며 접합니다. 중심이 $\frac{21 + 20i}{23}$인 원에서는 세 거리가 $\frac{29}{23}$, $\frac{52}{23}$, $\frac{75}{23}$이고, 여기서 반지름 $\frac{6}{23}$을 빼면 $1$, $2$, $3$입니다. 셋 가운데 첫째는 $21^2 + 20^2 = 29^2$에서 나옵니다.
:::

:::example[답이 하나도 없는 세 원]
중심이 $0$, $1$, $10i$이고 반지름이 $5$, $1$, $1$인 세 원을 봅시다. 둘째 원의 점은 $0$에서 거리가 $2$ 이하이므로 모두 첫째 원의 안쪽에 있고, 셋째 원의 점은 $0$에서 거리가 $9$ 이상이므로 모두 바깥쪽에 있습니다. 둘째와 셋째에 모두 닿으려면 첫째 원을 가로질러야 하는데, 접하는 원은 그럴 수 없습니다. (5)에 의해 답이 없습니다.
:::

:::counterexample[0 에서 함께 접하는 세 원]
중심이 $1$, $2$, $3$이고 반지름이 차례로 $1$, $2$, $3$인 세 원은 모두 $0$을 지나고 $0$에서의 접선이 세로축입니다. $t > 0$이고 $t$가 $1$, $2$, $3$이 아니면, 중심이 $t$이고 반지름이 $t$인 원과 주어진 세 원은 중심 사이의 거리가 반지름의 차와 같으므로 모두 접합니다. 이런 $t$는 무한히 많습니다. (2)와 (3)에서 세 중심이 한 직선 위에 있지 않다고 가정한 까닭입니다.
:::

## 확인 질문

:::check[(2)의 세 식을 만족하는 $T$를 찾았는데 그 원이 답이 아닌 경우는 언제인가?]
$T = 0$이거나, 중심이 $Z$이고 반지름이 $|T|$인 원이 주어진 세 원 가운데 하나와 같을 때입니다. 뒤의 경우는 (6)에서 세 번 일어났습니다. 서로 접하는 세 원에서는 한 원이 나머지 두 원에 접하고 자기 자신과는 $|Z - M_j| = 0 = |r_j - r_j|$를 만족하기 때문입니다.
:::

:::check[주어진 세 원이 한 점을 함께 지나면 (2)의 방정식에서 무엇을 알 수 있는가?]
세 원이 함께 지나는 점을 $Z$라 하면 $|Z - M_j| = r_j = |0 + s_j|$이므로, 부호를 어떻게 잡아도 $T = 0$이 세 식을 만족합니다. 네 이차방정식마다 근 하나가 $T = 0$에 쓰이므로 원을 주는 근은 많아야 하나씩이고, 세 원에 모두 접하는 원은 많아야 넷입니다.
:::
