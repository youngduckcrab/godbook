---
title: 포이어바흐 정리
title_en: Feuerbach's Theorem
aliases: [포이어바흐 점, 외심과 내심의 거리, 구점원과 내접원, Feuerbach's theorem, Feuerbach point, Euler's theorem in geometry]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "구점원은 세 방접원과 언제나 바깥에서 접하고, 정삼각형이 아니면 내접원과 안에서 접한다. 정삼각형에서는 구점원과 내접원이 같은 원이다. 외접원 위의 세 꼭짓점을 제곱수로 적으면 내심이 세 제곱근의 짧은 식이 되고, 외심과 내심의 거리와 함께 이 정리가 인수분해 하나에서 나온다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, complex-conjugate, modulus-of-complex-number, unit-circle-parametrization, periodicity-of-trigonometric-functions, lines-and-circles-through-points, segments-and-rays-in-the-plane, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, perpendicular-lines-and-feet, isosceles-triangle, similarity-of-the-plane, angle-bisector-theorem, line-and-circle, two-circles, concyclic-points, circumcircle-of-a-triangle, euler-line, nine-point-circle, incircle-and-excircles]
proof: full
sources:
  - ref: hofbauer-feuerbach
    loc: "Theorem 1, Theorem 2, Theorem 3, p.2–3"
    checked: original
    note: "Theorem 1 은 외심과 내심의 거리의 식으로 (2)의 첫 식이고, 오일러의 이름을 붙인다. Theorem 2 와 3 은 구점원의 중심과 내심, 방심의 거리로 (3)의 두 식이다. 외심을 원점으로 한 벡터의 길이를 변의 길이로 적고 헤론의 공식을 쓴다. 이 항목의 증명은 꼭짓점의 제곱근을 쓰는 복소수 계산으로, 출처와 길이 다르다."
  - ref: scheer-feuerbach
    loc: "4 Proof of Feuerbach's Theorem, Theorem 5, p.5–6"
    checked: original
    note: "정삼각형이 아닌 삼각형에서 구점원이 내접원과 안에서, 세 방접원과 바깥에서 접한다는 정리이다. 내심의 무게중심좌표와 구점원의 중심에서 꼭짓점까지의 거리로 두 중심의 거리를 셈한다."
  - ref: hol-light-plane-geometry
    loc: "CIRCLES_TANGENT, FEUERBACH, 100/feuerbach.ml:11, 97–130"
    checked: original
    note: "세 변의 중점을 지나는 원과, 세 직선에 모두 접하는 원은 같은 원이거나 정확히 한 점에서 만난다는 꼴로 진술한다. 내접원과 방접원, 안과 밖을 나누지 않는다. (3)은 같은 원이 되는 때가 정삼각형의 내접원뿐이라는 것까지 적는다."
  - ref: mathlib4-euclidean-geometry
    loc: "dist_nsPole_point_eq_dist_nsPole_excenter, dist_southPole_point_eq_dist_southPole_incenter, dist_southPole_point_eq_dist_southPole_excenter, Mathlib/Geometry/Euclidean/Angle/Incenter.lean:545, 560, 567"
    checked: original
    note: "꼭짓점 A 에서의 이등분선이 외접원과 다시 만나는 점에서 B, C, 내심, A 의 맞은편 방심까지의 거리가 같다는 정리들이다. (1)의 거리의 등식이고, 설명은 incenter-excenter lemma, trillium theorem 같은 이름을 든다. 첫째는 외각의 이등분선과 다른 두 방심까지 함께 다룬다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2027-01-01
added: 2026-12-29
---

:::statement
평면의 점, 중점은 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]], 원은 [[lines-and-circles-through-points|두 점으로 정하는 직선과 원]], 두 원이 안에서 접한다, 바깥에서 접한다는 말은 [[two-circles|두 원의 위치 관계]], 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]]의 것이다.

$ABC$는 [[barycentric-coordinates-of-a-triangle|삼각형]]이다. $O$는 외심, $R$은 외접원의 반지름이고, $J_A$, $J_B$, $J_C$는 $A$, $B$, $C$에서의 이등분선이 외접원과 다시 만나는 점이다([[circumcircle-of-a-triangle|삼각형의 외접원]]). $N$은 [[nine-point-circle|구점원]]의 중심이다. $I$는 내심, $r$은 내접원의 반지름이고, $I_A$, $I_B$, $I_C$는 세 방심, $r_A$, $r_B$, $r_C$는 방접원의 반지름이다([[incircle-and-excircles|내접원과 방접원]]).

다음이 성립한다.

1. (**내심과 방심의 중점**) $J_A$는 $I$와 $I_A$의 중점이고
   $$
   \begin{aligned}
   |J_A - I| &= |J_A - I_A| \\
   &= |J_A - B| = |J_A - C|
   \end{aligned}
   $$
   이다. 곧 네 점 $I$, $B$, $I_A$, $C$는 중심이 $J_A$인 한 원 위에 있다. $B$와 $C$에서도 같다. 또 $J_AJ_BJ_C$는 삼각형이고 $I$는 그 수심이다([[euler-line|무게중심과 수심, 오일러 직선]]).
2. (**외심과 내심, 방심의 거리**)
   $$
   \begin{aligned}
   |O - I|^2 &= R^2 - 2Rr, \\
   |O - I_A|^2 &= R^2 + 2Rr_A
   \end{aligned}
   $$
   이고 $I_B$, $I_C$에서도 둘째 식과 같은 꼴이다. 따라서 $R \ge 2r$이고, 등호는 정확히 $ABC$가 정삼각형일 때 성립한다.
3. (**포이어바흐 정리**)
   $$
   \begin{aligned}
   |N - I| &= \frac{R}{2} - r, \\
   |N - I_A| &= \frac{R}{2} + r_A
   \end{aligned}
   $$
   이고 $I_B$, $I_C$에서도 둘째 식과 같은 꼴이다. 따라서 다음이 성립한다.
   - (i) $ABC$가 정삼각형이 아니면 구점원과 내접원은 안에서 접한다. 접점은
     $$
     N + \frac{R}{R - 2r}(I - N)
     $$
     이고, 접점이 아닌 내접원의 점은 모두 구점원의 안쪽에 있다. 이 접점을 삼각형 $ABC$의 **포이어바흐 점**(Feuerbach point)이라 한다.
   - (ii) $ABC$가 정삼각형이면 구점원과 내접원은 같은 원이다.
   - (iii) 구점원은 세 방접원과 저마다 바깥에서 접한다. $ABC$가 정삼각형일 때도 그렇다.
:::

:::english
Points of the plane and midpoints are as in "Segments and Rays in the Plane", circles as in "Lines and Circles Determined by Two Points", internal and external tangency of two circles as in "The Relative Position of Two Circles", and equilateral triangles as in "Isosceles and Equilateral Triangles".

Let $ABC$ be a triangle ("Barycentric Coordinates with Respect to a Triangle"). Let $O$ be the circumcenter, $R$ the circumradius, and $J_A$, $J_B$, $J_C$ the points where the bisectors at $A$, $B$, $C$ meet the circumcircle again ("The Circumcircle of a Triangle"). Let $N$ be the center of the nine-point circle ("The Nine-Point Circle"). Let $I$ be the incenter, $r$ the radius of the incircle, $I_A$, $I_B$, $I_C$ the excenters and $r_A$, $r_B$, $r_C$ the radii of the excircles ("The Incircle and the Excircles").

The following hold.

1. (**The midpoint of the incenter and an excenter**) The point $J_A$ is the midpoint of $I$ and $I_A$, and
   $$
   \begin{aligned}
   |J_A - I| &= |J_A - I_A| \\
   &= |J_A - B| = |J_A - C|.
   \end{aligned}
   $$
   That is, the four points $I$, $B$, $I_A$, $C$ are on one circle with center $J_A$. The same holds at $B$ and $C$. Moreover $J_AJ_BJ_C$ is a triangle and $I$ is its orthocenter ("Centroid, Orthocenter and the Euler Line").
2. (**Distances from the circumcenter to the incenter and the excenters**)
   $$
   \begin{aligned}
   |O - I|^2 &= R^2 - 2Rr, \\
   |O - I_A|^2 &= R^2 + 2Rr_A,
   \end{aligned}
   $$
   and the analogues of the second equality hold for $I_B$ and $I_C$. Hence $R \ge 2r$, with equality if and only if $ABC$ is equilateral.
3. (**Feuerbach's theorem**)
   $$
   \begin{aligned}
   |N - I| &= \frac{R}{2} - r, \\
   |N - I_A| &= \frac{R}{2} + r_A,
   \end{aligned}
   $$
   and the analogues of the second equality hold for $I_B$ and $I_C$. Hence the following hold.
   - (i) If $ABC$ is not equilateral, the nine-point circle and the incircle are internally tangent. The point of tangency is
     $$
     N + \frac{R}{R - 2r}(I - N),
     $$
     and every other point of the incircle is inside the nine-point circle. This point of tangency is called the **Feuerbach point** of the triangle $ABC$.
   - (ii) If $ABC$ is equilateral, the nine-point circle and the incircle are the same circle.
   - (iii) The nine-point circle is externally tangent to each of the three excircles, also when $ABC$ is equilateral.
:::

## 직관

구점원은 세 변의 중점을 지나고, 내접원은 세 변에 닿습니다. 이등변삼각형에서는 밑변의 중점이 내접원의 접점이기도 하니 두 원이 거기서 만나는 것은 이상하지 않습니다. 그런데 세 변의 길이가 모두 다르면 내접원이 변에 닿는 점은 중점과 어긋납니다. 그래도 두 원은 어딘가 다른 한 점에서 꼭 스치듯 닿습니다. 세 변이 $13$, $14$, $15$인 삼각형에서는 그 점이 어느 변 위에도 있지 않습니다. 게다가 바깥에 있는 세 방접원에도 닿습니다.

두 원이 닿는지는 중심 사이의 거리만 재면 압니다. 안에서 닿으려면 거리가 반지름의 차, 밖에서 닿으려면 합이어야 합니다. 그래서 정리 전체가 거리 두 개의 계산입니다.

그 계산이 어려운 까닭은 외심과 수심은 꼭짓점의 합처럼 쉽게 적히는데 내심의 식에는 변의 길이, 곧 제곱근이 들어가기 때문입니다. 풀이는 처음부터 제곱근을 이름으로 부르는 것입니다. 외접원을 중심이 $0$이고 반지름이 $1$인 원으로 놓고 꼭짓점을 $u^2$, $v^2$, $w^2$으로 적습니다. 호 $BC$의 가운데 점은 편각이 $B$와 $C$의 편각의 평균이므로 $vw$나 $-vw$입니다. 제곱근의 부호를 잘 고르면 세 호의 가운데 점이 $-vw$, $-wu$, $-uv$가 되고, 내심은 이 세 점의 합입니다. 그 뒤로는 $(u + v + w)^2$을 펼치는 일만 남습니다.

그 식에서 구점원의 중심과 내심의 차는 $\frac{1}{2}(u + v + w)^2$이고, 외심과 내심의 거리는 $|u + v + w|$입니다. 그래서 한쪽 거리가 다른 쪽 거리의 제곱의 절반이 되고, 두 식 (2)와 (3)이 함께 풀립니다.

:::figure{name="feuerbach-theorem" alt="삼각형 ABC의 구점원 안쪽에 내접원이 있고 두 원은 네모로 표시한 포이어바흐 점에서 접한다. 점선으로 그린 세 방접원은 구점원과 저마다 바깥의 한 점에서 접한다."}
$A$와 $B$에서의 각을 바꾸어도 구점원은 내접원과 안에서, 세 방접원과 바깥에서 접합니다. 두 각이 모두 $60^\circ$이면 정삼각형이고, 구점원과 내접원이 같은 원이 되어 포이어바흐 점이 없어집니다. 방접원은 일부만 보입니다.
:::

## 증명

:::idea
외심을 $0$, 외접원을 $\mathbb{T}$로 옮기고 $A = u^2$, $B = v^2$, $C = w^2$으로 쓴다. 부호를 알맞게 고르면 $I = -(uv + vw + wu)$이고 $N - I = \frac{1}{2}(u + v + w)^2$이다. 거리의 식은 $(u + v)(v + w)(w + u)$의 절댓값으로 모두 이어진다.
:::

:::hint[내심의 식]
이등분선이 $A = u^2$과 $J_A = -vw$를 지난다. $\mathbb{T}$의 두 점을 지나는 직선의 식에 $-(uv + vw + wu)$를 넣어 보라.
:::

:::hint[방심의 식]
$2J_A - I$에서 $B$를 뺀 것과 $I$에서 $B$를 뺀 것의 비를 셈하고, 그 켤레를 구하라.
:::

:::hint[정삼각형]
$R = 2r$이면 $O = I$이다. 그러면 내접원의 접점은 변의 어디에 있는가?
:::

:::proof
이 증명에서 실수 $x$는 복소수 $x + 0i$로도 읽는다. "외접원 (5)" 등은 [[circumcircle-of-a-triangle|삼각형의 외접원]], "내접원 (2)" 등은 [[incircle-and-excircles|내접원과 방접원]], "닮음사상 (3)" 등은 [[similarity-of-the-plane|평면의 닮음사상]]의 번호이다.

**1단계: 표준 위치로 옮긴다.** 외접원 (5)의 닮음사상 $f$로 삼각형을 옮긴다. 닮음비는 $1/R$이다. 옮긴 뒤에도 세 변의 길이의 비와 무게중심좌표가 그대로이므로(닮음사상 (3)의 (vi)) 내접원 (1)의 식에 의해 $f$는 내심을 내심으로, 방심을 방심으로 옮긴다. $f$는 외심과 수심을 옮기고([[euler-line|무게중심과 수심, 오일러 직선]]의 (8)) 중점을 옮기므로 구점원의 중심 $N$도 옮긴다. 이등분선은 꼭짓점과 내심을 지나는 직선이므로(내접원 (2)) $f$는 $J_A$, $J_B$, $J_C$도 옮긴다. $f$에 의해 모든 거리와 $R$, $r$, $r_A$, $r_B$, $r_C$는 똑같이 $1/R$배가 되고, 진술의 등식은 양변이 같은 배수로 바뀌는 것뿐이다. 접점의 식의 $\frac{R}{R - 2r}$은 바뀌지 않는다. 따라서 $O = 0$, $R = 1$이고 $\operatorname{sa}(A, B, C) > 0$이라 해도 된다.

이때 외접원 (7)에 의해 $A = \exp(ip)$, $B = \exp(iq)$, $C = \exp(ir')$이고 $p < q < r' < p + 2\pi$인 실수 $p$, $q$, $r'$이 있다.
$$
\begin{gathered}
u = \exp\frac{ip}{2}, \quad v = -\exp\frac{iq}{2}, \\
w = \exp\frac{ir'}{2}
\end{gathered}
$$
로 두면 $|u| = |v| = |w| = 1$이고 $u^2 = A$, $v^2 = B$, $w^2 = C$이다([[unit-circle-parametrization|원 𝕋 의 매개화]]의 (6)). $A$, $B$, $C$가 서로 다르므로 $u$, $v$, $w$ 가운데 어느 둘도 합이나 차가 $0$이 아니다. 절댓값이 $1$인 수의 켤레는 역수이다.

**2단계: 이등분선이 외접원과 다시 만나는 점.** $\exp(i\pi) = -1$이므로([[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (1))
$$
\begin{aligned}
-vw &= \exp\frac{i(q + r')}{2}, \\
-wu &= \exp\frac{i(r' + p + 2\pi)}{2}, \\
-uv &= \exp\frac{i(p + q)}{2}
\end{aligned}
$$
이다. $J_A = -vw$임을 보이자. $J = -vw$로 두면
$$
\begin{aligned}
|J - B| &= |v||v + w| = |v + w|, \\
|J - C| &= |w||v + w| = |v + w|
\end{aligned}
$$
로 같다. 또 $q < \frac{q + r'}{2} < r' < q + 2\pi$이므로 외접원 (7)의 식에서 세 사인이 모두 양수이고 $\operatorname{sa}(B, J, C) > 0$이다. 따라서 $\operatorname{sa}(B, C, J) < 0 < \operatorname{sa}(B, C, A)$이고 $J$는 직선 $BC$의 $A$와 다른 쪽에 있다([[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]]). 외접원 (4)에 의해 $J = J_A$이다.

$r' < \frac{r' + p + 2\pi}{2} < p + 2\pi < r' + 2\pi$이고 $A = \exp(i(p + 2\pi))$이므로 같은 논법을 $C$와 $A$에 쓰면 $J_B = -wu$이다. $p < \frac{p + q}{2} < q < p + 2\pi$이므로 $J_C = -uv$이다.

**3단계: 내심.**
$$
K = -(uv + vw + wu)
$$
로 두자. 켤레를 취하고 통분하면 $\overline{K} = -\dfrac{u + v + w}{uvw}$이다. 직선 $AJ_A$는 $\mathbb{T}$의 두 점 $u^2$과 $-vw$를 지나므로 외접원 (6)에 의해 $Z - u^2vw\overline{Z} = u^2 - vw$인 점 $Z$ 전체이다. $K$를 넣으면
$$
\begin{aligned}
K - u^2vw\overline{K} &= -(uv + vw + wu) \\
&\quad + u(u + v + w) \\
&= u^2 - vw
\end{aligned}
$$
이므로 $K$는 $A$에서의 이등분선 위에 있다. 이 계산은 세 글자를 $u \to v \to w \to u$로 바꾸어도 그대로이므로 $K$는 직선 $BJ_B$와 $CJ_C$, 곧 $B$와 $C$에서의 이등분선 위에도 있다. 내접원 (2)에 의해 $K = I$이다.

$J_A$, $J_B$, $J_C$의 편각은 차례로 $\frac{q + r'}{2}$, $\frac{r' + p + 2\pi}{2}$, $\frac{p + q + 4\pi}{2}$로 잡을 수 있다. 이 세 수는 이 순서로 커지고 마지막 수와 첫 수의 차 $2\pi - \frac{r' - p}{2}$는 $2\pi$보다 작으므로 세 점은 서로 다르다. 직선은 원과 많아야 두 점에서 만나므로 $J_AJ_BJ_C$는 삼각형이다. 그 외심은 $0$이므로 수심은 $J_A + J_B + J_C = I$이다.

**4단계: 방심.**
$$
\begin{aligned}
K_A &= 2J_A - I \\
&= uv + wu - vw
\end{aligned}
$$
로 두자. $K_A$는 $I$와 $J_A$를 지나는 직선, 곧 $A$에서의 이등분선 위에 있다. 여기서 $I$는 삼각형의 안쪽에, $J_A$는 직선 $BC$의 $A$와 다른 쪽에 있으므로 $I \ne J_A$이다. 또
$$
\begin{aligned}
I - B &= -(u + v)(v + w), \\
K_A - B &= (u - v)(v + w)
\end{aligned}
$$
이고, 둘의 비는
$$
\frac{K_A - B}{I - B} = -\frac{u - v}{u + v}
$$
이다. $\overline{\Bigl(\dfrac{u - v}{u + v}\Bigr)} = \dfrac{1/u - 1/v}{1/u + 1/v} = -\dfrac{u - v}{u + v}$이므로 이 비는 켤레를 취하면 부호가 바뀌는 수, 곧 실수부가 $0$인 수이다. 분자가 $0$이 아니므로 비는 $0$이 아니다. 따라서 $K_A \ne B$이고 직선 $BK_A$는 직선 $BI$에 수직이다([[perpendicular-lines-and-feet|수직과 수선의 발]]의 (1)의 (i)). 직선 $BI$는 $B$에서의 이등분선이므로 직선 $BK_A$는 $B$에서의 외각의 이등분선이다([[angle-bisector-theorem|각의 이등분선]]의 (1)의 (i)). $A$에서의 이등분선과 $B$에서의 외각의 이등분선은 $I_A$에서만 만나므로(내접원 (2)) $K_A = I_A$이다.

**1의 증명.** 4단계에 의해 $J_A = \frac{1}{2}(I + I_A)$이다. 그리고 $J_A - I = uv + wu = u(v + w)$이므로 $|J_A - I| = |v + w|$이고, 2단계의 두 거리와 같다. $J_A$가 중점이므로 $|J_A - I_A|$도 같다. 수심에 관한 말은 3단계에서 보였다. $B$와 $C$에서의 말은 삼각형 $BCA$와 $CAB$에 같은 논법을 쓴 것이다. 두 삼각형에서도 $\operatorname{sa}(B, C, A) = \operatorname{sa}(C, A, B) = \operatorname{sa}(A, B, C) > 0$이다.

**5단계: 반지름과 거리.** $P = (u + v)(v + w)(w + u)$로 두자. 전개하면
$$
\begin{aligned}
P &= (u + v + w)(uv + vw + wu) \\
&\quad - uvw
\end{aligned}
$$
이다. 이 식을 $uvw$로 나누면
$$
\frac{P}{uvw} = I\overline{I} - 1 = |I|^2 - 1
$$
이다. 한편 외접원 (6)에 의해 $I$와 직선 $BC$의 거리는 $\frac{1}{2}|I + v^2w^2\overline{I} - v^2 - w^2|$이고, 절댓값 안의 수에 $-u$를 곱하면
$$
\begin{aligned}
&u(uv + vw + wu) \\
&\quad + vw(u + v + w) \\
&\quad + uv^2 + uw^2 = P
\end{aligned}
$$
이다. 이 거리가 $r$이므로 $r = \frac{1}{2}|P|$이다. $I$는 삼각형의 안쪽에 있으므로 외접원의 안쪽에 있고([[concyclic-points|한 원 위의 점]]의 (1)) $|I| < 1$이다. 따라서
$$
2r = |P| = 1 - |I|^2 \qquad (*)
$$
이다.

$O = 0$이므로 $N = \frac{1}{2}(A + B + C) = \frac{1}{2}(u^2 + v^2 + w^2)$이고([[nine-point-circle|구점원]]의 (1))
$$
N - I = \frac{1}{2}(u + v + w)^2
$$
이다. $|u + v + w| = |uvw|\,|\overline{I}| = |I|$이므로 $(*)$에 의해 $|N - I| = \frac{1}{2}|I|^2 = \frac{1}{2} - r$이다.

방심에서는 $u$를 $-u$로 바꾼다. $I_A = -\bigl((-u)v + vw + w(-u)\bigr)$이고 $A = (-u)^2$이다. $I$에서 한 전개는 $|u| = |v| = |w| = 1$과 $A = u^2$, $B = v^2$, $C = w^2$만 썼으므로, $P_A = (v - u)(v + w)(w - u)$로 두면 같은 계산으로
$$
\begin{gathered}
r_A = \tfrac{1}{2}|P_A|, \\
\bigl||I_A|^2 - 1\bigr| = |P_A|, \\
|N - I_A| = \tfrac{1}{2}|v + w - u|^2 \\
= \tfrac{1}{2}|I_A|^2
\end{gathered}
$$
을 얻는다. $|I_A| \le 1$이라면 $|I| < 1$이므로 $|J_A| \le \frac{1}{2}(|I| + |I_A|) < 1$이 되어 $J_A$가 외접원 위에 있다는 것과 어긋난다. 따라서 $|I_A| > 1$이고, $2r_A = |I_A|^2 - 1$이며 $|N - I_A| = \frac{1}{2} + r_A$이다. $I_B$와 $I_C$는 삼각형 $BCA$와 $CAB$에서 $A$의 자리에 오는 꼭짓점의 맞은편 방심이므로 같은 결과를 얻는다.

**2의 증명.** 5단계에서 $R = 1$, $O = 0$일 때 $|O - I|^2 = 1 - 2r$이고 $|O - I_A|^2 = 1 + 2r_A$이다. 처음 삼각형으로 돌아가면 두 식의 양변에 $R^2$을 곱하고 $r$, $r_A$를 $\frac{r}{R}$, $\frac{r_A}{R}$로 읽은 것이므로 진술의 식이다. $|O - I|^2 \ge 0$이므로 $R \ge 2r$이고, 등호는 $O = I$일 때이다.

$O = I$라 하자. 내접원이 직선 $BC$에 접하는 점 $X$는 $I$에서 내린 수선의 발이고, $O$에서 내린 수선의 발은 $B$와 $C$의 중점이다([[line-and-circle|직선과 원, 접선]]의 (1)과 (3)의 (i)). 따라서 $X$는 중점이고 내접원 (4)에 의해 $s - b = s - c$, 곧 $b = c$이다. 여기서 $a$, $b$, $c$는 $|B - C|$, $|C - A|$, $|A - B|$이고 $s$는 그 합의 절반이다. 직선 $CA$에서도 같은 까닭으로 $c = a$이므로 $ABC$는 정삼각형이다. 거꾸로 정삼각형이면 내접원 (1)의 식에서 $I = \frac{1}{3}(A + B + C)$이고, 이 점은 무게중심이며 $O$와 같다([[euler-line|무게중심과 수심, 오일러 직선]]의 (3)).

**3의 증명.** 두 거리의 식은 5단계의 결과에 $R$을 곱한 것이다. 구점원의 반지름은 $\frac{R}{2}$이다.

(i) 정삼각형이 아니면 (2)에 의해 $\frac{R}{2} > r$이고, $|N - I| = \frac{R}{2} - r > 0$이다. 중심이 다르고 중심 사이의 거리가 반지름의 차이므로 두 원은 정확히 한 점에서 만난다([[two-circles|두 원의 위치 관계]]의 (1)의 (ii)). 같은 항목의 (5)의 (ii)에 의해 안에서 접하고, 접점이 아닌 내접원의 점은 구점원의 안쪽에 있다. 또 $I$는 $N$과 접점 사이에 있고 접점은 $N$에서 거리 $\frac{R}{2}$인 곳에 있으므로 접점은
$$
N + \frac{R/2}{R/2 - r}(I - N)
$$
이다.

(ii) 정삼각형이면 $\frac{R}{2} = r$이고 $|N - I| = 0$이므로 두 원은 중심과 반지름이 같다.

(iii) $|N - I_A| = \frac{R}{2} + r_A > 0$이므로 같은 항목의 (1)의 (ii)와 (5)의 (i)에 의해 두 원은 바깥에서 접한다. $B$와 $C$의 맞은편 방접원에서도 같다.
:::

## 예시와 반례

:::example[점 0, 14, 5 + 12i 의 삼각형의 포이어바흐 점]
$A = 0$, $B = 14$, $C = 5 + 12i$에서 $R = \frac{65}{8}$, $r = 4$이고 $N = 6 + \frac{63}{16}i$, $I = 6 + 4i$입니다. 두 중심의 거리는 $\frac{1}{16}$이고, $\frac{R}{2} - r = \frac{65}{16} - \frac{64}{16}$과 같습니다. $\frac{R}{R - 2r} = 65$이므로 포이어바흐 점은
$$
\begin{aligned}
&6 + \tfrac{63}{16}i + 65 \cdot \tfrac{1}{16}i \\
&\quad = 6 + 8i
\end{aligned}
$$
입니다. 이 점은 어느 변 위에도 있지 않습니다. $|O - I|^2 = 1 + \frac{1}{64} = \frac{65}{64}$이고 $R^2 - 2Rr = \frac{65}{8}\bigl(\frac{65}{8} - 8\bigr) = \frac{65}{64}$입니다. 방심 $I_A = 21 + 14i$와 $N$의 차는 $15 + \frac{161}{16}i$이고 그 절댓값은 $\frac{289}{16} = \frac{65}{16} + 14$입니다.
:::

:::example[세 변이 3, 4, 5 인 직각삼각형]
$A = 0$, $B = 4$, $C = 3i$에서 $R = \frac{5}{2}$, $r = 1$, $N = 1 + \frac{3}{4}i$, $I = 1 + i$입니다. 두 중심의 거리는 $\frac{1}{4} = \frac{5}{4} - 1$이고 포이어바흐 점은 $1 + \frac{3}{4}i + 5 \cdot \frac{1}{4}i = 1 + 2i$입니다. 내접원의 가장 위에 있는 점입니다.
:::

:::counterexample[정삼각형의 구점원과 내접원]
꼭짓점이 $0$, $2$, $1 + \sqrt{3}\,i$인 정삼각형에서는 $R = \frac{2}{\sqrt{3}}$, $r = \frac{1}{\sqrt{3}}$이고 $N = I = 1 + \frac{1}{\sqrt{3}}i$입니다. 두 원은 모든 점을 함께 가지므로 정확히 한 점에서 만난다는 뜻의 "접한다"는 말이 맞지 않습니다. (3)의 (i)에서 정삼각형을 뺀 까닭입니다. 방접원의 반지름은 $3r = \sqrt{3}$이고, 구점원의 중심에서 방심까지의 거리는 $\frac{1}{\sqrt{3}} + \sqrt{3} = \frac{4}{\sqrt{3}}$입니다.
:::

## 확인 질문

:::check[외접원의 반지름이 $5$이고 내접원의 반지름이 $3$인 삼각형이 있는가?]
없습니다. (2)에 의해 $R \ge 2r$이어야 하는데 $5 < 6$입니다.
:::

:::check[정삼각형이 아닌 이등변삼각형에서 포이어바흐 점은 어디인가?]
밑변의 중점입니다. 밑변이 $BC$이면 $b = c$이므로 접점 $X$는 $B$에서 $s - b = s - c$만큼 떨어진 점, 곧 $B$와 $C$의 중점입니다. 이 점은 구점원 위에도 있습니다. 두 원이 만나는 점은 하나뿐이므로 이 점이 포이어바흐 점입니다.
:::
