---
title: 삼각형의 중심의 예
title_en: Examples of Triangle Centers
aliases: [삼각형의 중심, 13-14-15 삼각형, 3-4-5 삼각형, 내심과 오일러 직선, triangle centers, 13-14-15 triangle]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "세 변이 13, 14, 15인 삼각형과 3, 4, 5인 직각삼각형에서 외심, 무게중심, 수심, 구점원의 중심, 내심과 방심을 모두 셈하고 원들의 반지름과 접점을 구한다. 이 중심들 가운데 둘이 같은 점이면 정삼각형이라는 것과, 내심이 오일러 직선 위에 있는 것은 이등변삼각형일 때뿐이라는 것을 증명한다."
requires: [real-number-arithmetic, order-properties-of-reals, complex-field, modulus-of-complex-number, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, isosceles-triangle, law-of-cosines, angle-bisector-theorem, line-and-circle, circumcircle-of-a-triangle, euler-line, nine-point-circle, incircle-and-excircles, feuerbach-theorem]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "Euler line, 51-00-EulerLine.tex:40–43; orthocenter, 51-00-Orthocenter.tex:36–55; triangle center, 51-00-TriangleCenter.tex:36–38; regular triangle, 51-00-RegularTriangle.tex:51"
    checked: original
    note: "외심, 무게중심, 수심이 한 직선 위에 있다는 것과 직각삼각형의 수심이 꼭짓점이라는 것을 적는다. (1)과 (2)의 값이 그 예이다. 셋째 항목은 이런 점들을 triangle center 라 부르며 내심, 수심, 무게중심, 외심, 방심, 포이어바흐 점을 든다. 마지막 항목은 정삼각형에서 각의 이등분선, 높이, 중선, 변의 수직이등분선이 같다고 적는데, (3)의 거꾸로 방향에 해당한다."
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, C Medians and centroid, 8.8 Advanced exercise, p.60; F The incenter, 8.17 Exercise, p.64"
    checked: original
    note: "앞의 것은 세 점이 한 직선 위에 있다는 문제, 뒤의 것은 꼭짓점에서 내접원의 접점까지의 거리의 문제이다. (1)과 (2)에서 두 진술을 수로 확인한다."
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, D Angle bisectors, 8.10 Exercise, p.61, 8.13 Exercise, p.62"
    checked: original
    note: "한 꼭짓점에서의 이등분선이 높이선과 같거나 맞은편 변을 이등분하면 이등변삼각형임을 보이라는 문제들이다. 내심이 수심이나 무게중심과 같은 점일 때 (3)의 결론을 주는 사실이다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
외심 $O$와 외접원의 반지름 $R$은 [[circumcircle-of-a-triangle|삼각형의 외접원]], 무게중심 $G$, 수심 $H$, 오일러 직선은 [[euler-line|무게중심과 수심, 오일러 직선]], 구점원의 중심 $N$은 [[nine-point-circle|구점원]], 내심 $I$, 방심 $I_A$, $I_B$, $I_C$와 반지름 $r$, $r_A$, $r_B$, $r_C$는 [[incircle-and-excircles|내접원과 방접원]], 포이어바흐 점은 [[feuerbach-theorem|포이어바흐 정리]], 이등변삼각형과 정삼각형은 [[isosceles-triangle|이등변삼각형과 정삼각형]]의 것이다. $ABC$는 [[barycentric-coordinates-of-a-triangle|삼각형]]이고 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$이다.

다음이 성립한다.

1. (**세 변이 13, 14, 15 인 삼각형**) $A = 0$, $B = 14$, $C = 5 + 12i$이면 $a = 15$, $b = 13$, $c = 14$이고
   $$
   \begin{gathered}
   O = 7 + \tfrac{33}{8}i, \quad G = \tfrac{19}{3} + 4i, \\
   H = 5 + \tfrac{15}{4}i, \quad N = 6 + \tfrac{63}{16}i, \\
   I = 6 + 4i, \quad I_A = 21 + 14i, \\
   I_B = -7 + \tfrac{21}{2}i, \quad I_C = 8 - 12i, \\
   R = \tfrac{65}{8}, \quad r = 4, \\
   r_A = 14, \quad r_B = \tfrac{21}{2}, \quad r_C = 12
   \end{gathered}
   $$
   이다. 내접원이 직선 $BC$, $CA$, $AB$에 접하는 점은 차례로 $\frac{46 + 32i}{5}$, $\frac{30 + 72i}{13}$, $6$이고, 포이어바흐 점은 $6 + 8i$이다.
2. (**세 변이 3, 4, 5 인 직각삼각형**) $A = 0$, $B = 4$, $C = 3i$이면 $a = 5$, $b = 3$, $c = 4$이고
   $$
   \begin{gathered}
   O = 2 + \tfrac{3}{2}i, \quad G = \tfrac{4}{3} + i, \\
   H = 0, \quad N = 1 + \tfrac{3}{4}i, \\
   I = 1 + i, \quad I_A = 6 + 6i, \\
   I_B = -2 + 2i, \quad I_C = 3 - 3i, \\
   R = \tfrac{5}{2}, \quad r = 1, \\
   r_A = 6, \quad r_B = 2, \quad r_C = 3
   \end{gathered}
   $$
   이다. 내접원이 직선 $BC$, $CA$, $AB$에 접하는 점은 차례로 $\frac{8 + 9i}{5}$, $i$, $1$이고, 포이어바흐 점은 $1 + 2i$이다.
3. (**같은 점이 되는 중심**) 다섯 점 $O$, $G$, $H$, $N$, $I$ 가운데 어느 둘이 같은 점이면 $ABC$는 정삼각형이다. 거꾸로 $ABC$가 정삼각형이면 다섯 점은 모두 같다.
4. (**내심과 오일러 직선**) $ABC$가 정삼각형이 아니라 하자. 내심 $I$가 오일러 직선 위에 있는 것은 정확히 $ABC$가 이등변삼각형일 때이다. 곧 $a = b$이거나 $b = c$이거나 $c = a$일 때이다.
:::

:::english
The circumcenter $O$ and the circumradius $R$ are as in "The Circumcircle of a Triangle", the centroid $G$, the orthocenter $H$ and the Euler line as in "Centroid, Orthocenter and the Euler Line", the center $N$ of the nine-point circle as in "The Nine-Point Circle", the incenter $I$, the excenters $I_A$, $I_B$, $I_C$ and the radii $r$, $r_A$, $r_B$, $r_C$ as in "The Incircle and the Excircles", the Feuerbach point as in "Feuerbach's Theorem", and isosceles and equilateral triangles as in "Isosceles and Equilateral Triangles". Let $ABC$ be a triangle ("Barycentric Coordinates with Respect to a Triangle") and $a = |B - C|$, $b = |C - A|$, $c = |A - B|$.

The following hold.

1. (**The triangle with sides 13, 14, 15**) If $A = 0$, $B = 14$, $C = 5 + 12i$, then $a = 15$, $b = 13$, $c = 14$ and
   $$
   \begin{gathered}
   O = 7 + \tfrac{33}{8}i, \quad G = \tfrac{19}{3} + 4i, \\
   H = 5 + \tfrac{15}{4}i, \quad N = 6 + \tfrac{63}{16}i, \\
   I = 6 + 4i, \quad I_A = 21 + 14i, \\
   I_B = -7 + \tfrac{21}{2}i, \quad I_C = 8 - 12i, \\
   R = \tfrac{65}{8}, \quad r = 4, \\
   r_A = 14, \quad r_B = \tfrac{21}{2}, \quad r_C = 12.
   \end{gathered}
   $$
   The incircle is tangent to the lines $BC$, $CA$, $AB$ at $\frac{46 + 32i}{5}$, $\frac{30 + 72i}{13}$, $6$ respectively, and the Feuerbach point is $6 + 8i$.
2. (**The right triangle with sides 3, 4, 5**) If $A = 0$, $B = 4$, $C = 3i$, then $a = 5$, $b = 3$, $c = 4$ and
   $$
   \begin{gathered}
   O = 2 + \tfrac{3}{2}i, \quad G = \tfrac{4}{3} + i, \\
   H = 0, \quad N = 1 + \tfrac{3}{4}i, \\
   I = 1 + i, \quad I_A = 6 + 6i, \\
   I_B = -2 + 2i, \quad I_C = 3 - 3i, \\
   R = \tfrac{5}{2}, \quad r = 1, \\
   r_A = 6, \quad r_B = 2, \quad r_C = 3.
   \end{gathered}
   $$
   The incircle is tangent to the lines $BC$, $CA$, $AB$ at $\frac{8 + 9i}{5}$, $i$, $1$ respectively, and the Feuerbach point is $1 + 2i$.
3. (**Coinciding centers**) If two of the five points $O$, $G$, $H$, $N$, $I$ coincide, then $ABC$ is equilateral. Conversely, if $ABC$ is equilateral, then all five points coincide.
4. (**The incenter and the Euler line**) Suppose that $ABC$ is not equilateral. The incenter $I$ is on the Euler line if and only if $ABC$ is isosceles, that is, if and only if $a = b$ or $b = c$ or $c = a$.
:::

## 직관

이 단원에서 이름을 붙인 점을 한 삼각형에서 모두 찍어 봅시다. 세 변이 $13$, $14$, $15$인 삼각형은 두 직각삼각형 $5$-$12$-$13$과 $9$-$12$-$15$를 붙인 것이어서 꼭짓점의 좌표가 정수이고 넓이도 $84$로 정수입니다. 정삼각형과 별로 다르지 않아서 중심들이 서로 가까이 모여 있습니다. 외심부터 수심까지의 거리가 $2$를 조금 넘는데, 그 사이에 $O$, $G$, $N$, $H$가 차례로 한 줄로 서 있습니다.

내심은 그 줄에 끼지 않습니다. $I = 6 + 4i$는 구점원의 중심 바로 위 $\frac{1}{16}$만큼 떨어진 곳에 있지만 직선 위는 아닙니다. 외심, 무게중심, 수심은 꼭짓점의 합으로 묶이고, 내심은 변의 길이라는 다른 재료로 만들기 때문에 줄이 어긋납니다. 이등변삼각형에서는 접었을 때 겹치는 대칭축이 있어서 모든 중심이 어쩔 수 없이 그 축 위에 놓입니다. (4)는 내심이 줄에 끼는 까닭이 그것뿐이라고 말합니다.

직각삼각형 $3$-$4$-$5$에서는 외심이 빗변의 중점, 수심이 직각의 꼭짓점으로 가서 계산이 거의 필요 없습니다. 식을 외우기 전에 이런 삼각형 하나로 맞추어 보면 어느 글자가 어느 점인지 헷갈리지 않습니다.

## 증명

:::idea
(1)과 (2)는 앞 항목들의 식에 수를 넣는 계산이다. (3)은 네 점 $O$, $G$, $N$, $H$가 한 직선 위에 정해진 비로 놓인다는 것과 $|O - I|$, $|N - I|$의 식을 쓴다. (4)는 $O$, $G$, $I$의 무게중심좌표로 세 점이 한 직선 위에 있을 조건을 적고 인수분해한다.
:::

:::hint[(3)의 I = H]
$I$는 삼각형의 안쪽에 있으므로 이등분선이 높이선이 된다.
:::

:::hint[(4)]
$O$의 무게중심좌표의 비를 세 변의 길이로 적어라. $a^2 + b^2 + c^2$을 $\sigma$로 묶으면 식이 짧아진다.
:::

:::proof
아래에서 "좌표 (5)" 등은 [[barycentric-coordinates-of-a-triangle|삼각형의 무게중심좌표]], "내접원 (4)" 등은 [[incircle-and-excircles|내접원과 방접원]]의 번호이다.

**1의 증명.** $|14 - (5 + 12i)|^2 = 81 + 144 = 225$, $|5 + 12i|^2 = 169$이므로 $a = 15$, $b = 13$, $c = 14$이다. $O = 7 + \frac{33}{8}i$에서 $A$와 $B$까지의 거리의 제곱은 모두 $49 + \bigl(\frac{33}{8}\bigr)^2 = \frac{4225}{64}$이고, $C$까지의 거리의 제곱은 $4 + \bigl(\frac{63}{8}\bigr)^2 = \frac{4225}{64}$이다. 따라서 $O$는 외심이고 $R = \frac{65}{8}$이다. $A + B + C = 19 + 12i$이므로 $G = \frac{19}{3} + 4i$, $H = 19 + 12i - 2O = 5 + \frac{15}{4}i$이고, $N = \frac{1}{2}(O + H) = 6 + \frac{63}{16}i$이다.

$aA + bB + cC = 13 \cdot 14 + 14(5 + 12i) = 252 + 168i$이고 $a + b + c = 42$이므로 $I = 6 + 4i$이다. 같은 방법으로
$$
\begin{aligned}
I_A &= \frac{252 + 168i}{-15 + 13 + 14} \\
&= 21 + 14i, \\
I_B &= \frac{-182 + 70 + 168i}{15 - 13 + 14} \\
&= -7 + \tfrac{21}{2}i, \\
I_C &= \frac{182 - 70 - 168i}{15 + 13 - 14} \\
&= 8 - 12i
\end{aligned}
$$
이다. 직선 $AB$는 실수축이므로 네 반지름은 네 중심의 허수부의 절댓값 $4$, $14$, $\frac{21}{2}$, $12$이다.

$s = 21$이므로 $s - a = 6$, $s - b = 8$, $s - c = 7$이다. 내접원 (4)에 의해 접점은 $B$에서 $C$ 쪽으로 $8$, $A$에서 $C$ 쪽으로 $6$, $A$에서 $B$ 쪽으로 $6$만큼 간 점이다. 곧
$$
\begin{gathered}
14 + \tfrac{8}{15}(-9 + 12i) = \tfrac{46 + 32i}{5}, \\
\tfrac{6}{13}(5 + 12i) = \tfrac{30 + 72i}{13}, \quad 6
\end{gathered}
$$
이다. 포이어바흐 점은 $\frac{R}{R - 2r} = 65$이므로 $N + 65(I - N) = 6 + \frac{63}{16}i + \frac{65}{16}i = 6 + 8i$이다.

**2의 증명.** $|4 - 3i| = 5$이므로 $a = 5$, $b = 3$, $c = 4$이다. $A$에서의 각이 직각이므로 $O$는 $B$와 $C$의 중점 $2 + \frac{3}{2}i$이고 $R = \frac{5}{2}$이다([[circumcircle-of-a-triangle|삼각형의 외접원]]의 (3)의 (ii)). $A + B + C = 4 + 3i = 2O$이므로 $H = 0$, $G = \frac{4}{3} + i$, $N = \frac{1}{2}O = 1 + \frac{3}{4}i$이다. $bB = 12$, $cC = 12i$이므로
$$
\begin{gathered}
I = \tfrac{12 + 12i}{12}, \quad I_A = \tfrac{12 + 12i}{2}, \\
I_B = \tfrac{-12 + 12i}{6}, \quad I_C = \tfrac{12 - 12i}{4}
\end{gathered}
$$
이고, 허수부의 절댓값이 반지름 $1$, $6$, $2$, $3$이다. $s = 6$이므로 $s - a = 1$, $s - b = 3$이고 접점은 $4 + \frac{3}{5}(-4 + 3i) = \frac{8 + 9i}{5}$, $i$, $1$이다. 포이어바흐 점은 $\frac{R}{R - 2r} = 5$이므로 $N + 5(I - N) = 1 + \frac{3}{4}i + \frac{5}{4}i = 1 + 2i$이다.

**3의 증명.** $h = H - O$로 두면 $G = O + \frac{1}{3}h$, $N = O + \frac{1}{2}h$, $H = O + h$이다([[euler-line|무게중심과 수심, 오일러 직선]]의 (3)과 [[nine-point-circle|구점원]]의 (1)). 따라서 $O$, $G$, $N$, $H$ 가운데 둘이 같으면 $h = 0$이고, $O = H$이므로 $ABC$는 정삼각형이다.

$I = O$이면 $R^2 - 2Rr = 0$이므로 $R = 2r$이고, $I = N$이면 $\frac{R}{2} - r = 0$이므로 역시 $R = 2r$이다. [[feuerbach-theorem|포이어바흐 정리]]의 (2)에 의해 $ABC$는 정삼각형이다. $I = G$이면 두 점의 무게중심좌표가 같으므로 $a = b = c$이다.

$I = H$라 하자. $I$가 안쪽에 있으므로 $H \ne A$이고, 직선 $AH$는 $A$에서의 높이선이면서 $A$에서의 이등분선이다. 이 직선이 직선 $BC$와 만나는 점 $D$는 $B$와 $C$ 사이에 있고 $\angle_A(B, D) = \angle_A(D, C)$이며([[angle-bisector-theorem|각의 이등분선]]의 (2)), $A$에서 직선 $BC$에 내린 수선의 발이다. [[isosceles-triangle|이등변삼각형과 정삼각형]]의 (4)에 의해 $b = c$이다. $B$에서도 같은 논법으로 $c = a$이므로 $ABC$는 정삼각형이다.

거꾸로 $ABC$가 정삼각형이면 $O = G = H$이고, $N$은 $O$와 $H$의 중점이므로 같은 점이며, $a = b = c$이므로 $I = \frac{1}{3}(A + B + C) = G$이다.

**4의 증명.** 정삼각형이 아니므로 $O \ne G$이고 오일러 직선은 직선 $OG$이다. 따라서 $I$, $G$, $O$가 한 직선 위에 있을 조건을 찾으면 된다.

$\alpha$, $\beta$, $\gamma$가 $A$, $B$, $C$에서의 각이라 하자. [[circumcircle-of-a-triangle|삼각형의 외접원]]의 (3)에 의해 $O$의 무게중심좌표의 첫째 수는 $\frac{\cos\alpha}{2\sin\beta\sin\gamma}$이다. 이것은 $\sin\alpha\cos\alpha$에 $\alpha$, $\beta$, $\gamma$에 똑같이 의존하는 양수를 곱한 것이고, 같은 항목의 (2)에 의해 $\sin\alpha = \frac{a}{2R}$, [[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (1)에 의해 $\cos\alpha = \frac{b^2 + c^2 - a^2}{2bc}$이므로
$$
\sin\alpha\cos\alpha = \frac{a^2(b^2 + c^2 - a^2)}{4Rabc}
$$
이다. $\sigma = a^2 + b^2 + c^2$으로 두면 $a^2(b^2 + c^2 - a^2) = \sigma a^2 - 2a^4$이다. 따라서 $O$의 무게중심좌표는 $0$이 아닌 같은 수를 곱하면
$$
\begin{gathered}
\bigl(\sigma a^2 - 2a^4,\ \sigma b^2 - 2b^4, \\
\sigma c^2 - 2c^4\bigr)
\end{gathered}
$$
이다. $G$의 것은 $(1, 1, 1)$, $I$의 것은 $(a, b, c)$이다. 실수의 세쌍 $(x, y, z)$에 대하여
$$
\begin{aligned}
D(x, y, z) &= x(c - b) + y(a - c) \\
&\quad + z(b - a)
\end{aligned}
$$
로 두면, 좌표 (5)에 의해 $G$, $I$, $O$가 한 직선 위에 있는 것은 정확히 $D(\sigma a^2 - 2a^4, \sigma b^2 - 2b^4, \sigma c^2 - 2c^4) = 0$일 때이다. 한 세쌍에 $0$이 아닌 수를 곱해도 이 조건은 바뀌지 않는다. $V = (b - a)(c - a)(c - b)$로 두면, 전개하여
$$
\begin{aligned}
D(a^2, b^2, c^2) &= V, \\
D(a^4, b^4, c^4) &= V(\sigma + ab \\
&\qquad + bc + ca)
\end{aligned}
$$
임을 확인할 수 있다. $D$는 세 수에 대하여 합과 실수배를 지키므로 구하는 값은
$$
\begin{aligned}
&\sigma V - 2V(\sigma + ab + bc + ca) \\
&\quad = -V(a + b + c)^2
\end{aligned}
$$
이다. $a + b + c > 0$이므로 이 값이 $0$인 것은 정확히 $V = 0$일 때, 곧 $a$, $b$, $c$ 가운데 둘이 같을 때이다.
:::

## 예시와 반례

:::example[세 변이 5, 5, 6 인 이등변삼각형]
$A = 0$, $B = 6$, $C = 3 + 4i$이면 $a = b = 5$, $c = 6$입니다. 대칭축은 $\operatorname{Re} Z = 3$이고 중심들은
$$
\begin{gathered}
O = 3 + \tfrac{7}{8}i, \quad G = 3 + \tfrac{4}{3}i, \\
I = 3 + \tfrac{3}{2}i, \quad N = 3 + \tfrac{25}{16}i, \\
H = 3 + \tfrac{9}{4}i
\end{gathered}
$$
로 모두 이 직선 위에 있습니다. $R = \frac{25}{8}$, $r = \frac{3}{2}$이고 $|N - I| = \frac{1}{16} = \frac{25}{16} - \frac{3}{2}$입니다. 포이어바흐 점은 밑변의 중점 $3$입니다.
:::

:::example[둔각이 있는 이등변삼각형]
$A = 4 + 2i$, $B = 0$, $C = 8$이면 $O = 4 - 3i$, $G = 4 + \frac{2}{3}i$, $N = 4 + \frac{5}{2}i$, $H = 4 + 8i$이고 $R = 5$입니다. $b = c = 2\sqrt{5}$, $a = 8$이므로 내심은
$$
\begin{aligned}
I &= \frac{8(4 + 2i) + 2\sqrt{5} \cdot 8}{8 + 4\sqrt{5}} \\
&= 4 + (4\sqrt{5} - 8)i
\end{aligned}
$$
입니다. 허수부는 약 $0.94$입니다. 외심과 수심이 서로 반대쪽으로 멀리 나가도 $G$와 $I$는 안쪽에 있습니다.
:::

:::counterexample[13-14-15 의 내심과 오일러 직선]
세 변의 길이가 모두 다르므로 (4)에 의해 내심은 오일러 직선 위에 있지 않습니다. 직접 확인하면 $H - O = -2 - \frac{3}{8}i$이고 $I - O = -1 - \frac{1}{8}i$입니다. 앞의 것의 절반은 $-1 - \frac{3}{16}i$이므로 $I - O$는 $H - O$의 실수배가 아닙니다. 두 중심 $N$과 $I$의 거리가 $\frac{1}{16}$뿐이라 그림만 보면 한 직선 위에 있는 것처럼 보이기 쉽습니다.
:::

## 확인 질문

:::check[직각삼각형에서 $r = s - a$가 $3$-$4$-$5$에서 맞는가? 여기서 $a$는 빗변이다.]
$s = 6$이고 $a = 5$이므로 $s - a = 1 = r$입니다. 두 접점 $1$과 $i$가 $A = 0$에서 $1$만큼 떨어져 있는 것과 같은 말입니다.
:::

:::check[오일러 직선이 어떤 꼭짓점을 지나면 어떤 삼각형인가?]
정삼각형이 아니고 오일러 직선이 $A$를 지난다고 합시다. $G$와 $A$를 지나므로 이 직선은 $A$에서의 중선을 품고, $A = H$이거나 이 직선이 높이선입니다. 앞의 경우 $H$가 직선 $CA$ 위에 있으므로 직각삼각형이고 직각은 $A$에 있습니다. 뒤의 경우 중점이 수선의 발이므로 $b = c$인 이등변삼각형입니다.
:::
