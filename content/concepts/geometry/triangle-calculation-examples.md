---
title: 삼각형 계산의 예
title_en: Worked Triangle Calculations
aliases: [변의 길이가 4 5 6인 삼각형, 변의 길이가 13 14 15인 삼각형의 이등분선, 60도와 120도인 각이 있는 삼각형, 정오각형의 삼각형, 황금비와 이등변삼각형, 36도의 코사인, golden triangle, cosine of 36 degrees, triangle with sides 4 5 6]
kind: theorem
field: geometry
msc: ["51M04", "51N20"]
level: undergrad
summary: "코사인 법칙, 사인 법칙, 이등분선 정리로 구체적인 삼각형을 셈한다. 변이 13, 14, 15인 삼각형의 높이와 이등분선, 변이 4, 5, 6인 삼각형의 한 각이 다른 각의 두 배라는 것, 한 각이 π/3 이나 2π/3 인 조건, 세 각이 2π/5, 2π/5, π/5 인 삼각형에서 얻는 cos(π/5)의 값을 다룬다."
requires: [real-number-arithmetic, order-properties-of-reals, square-root-exists, complex-number, complex-field, modulus-of-complex-number, trigonometric-addition-formulas, trigonometric-values-and-pi-estimates, periodicity-of-trigonometric-functions, segments-and-rays-in-the-plane, plane-dot-and-cross, signed-area-and-sides-of-a-line, barycentric-coordinates-of-a-triangle, angle-in-the-plane, perpendicular-lines-and-feet, angle-sum-of-a-triangle, triangle-congruence, isosceles-triangle, law-of-cosines, law-of-sines, triangle-from-given-parts, angle-bisector-theorem]
proof: full
sources:
  - ref: planetmath-geometry
    loc: "triangle solving, 51-00-TriangleSolving.tex:46–100; lengths of angle bisectors, 51M05-LengthsOfAngleBisectors.tex:47–56"
    checked: original
    note: "세 변에서 각을 셈하는 식과 이등분선의 길이의 식을 싣는다. 이 항목은 그 식들을 구체적인 수에 쓴다."
  - ref: planetmath-geometry
    loc: "regular decagon inscribed in circle, 51M04-RegularDecagonInscribedInCircle.tex:54–89"
    checked: original
    note: "원에 내접하는 정십각형의 한 변을 밑변으로 하고 중심을 꼭짓점으로 하는 이등변삼각형에서 밑각의 이등분선을 그어 생긴 작은 삼각형이 처음 것과 닮았다는 것으로 변의 비를 구한다. (4)는 같은 삼각형에 같은 이등분선을 긋고, 비는 이등분선 정리로 구한다."
  - ref: petrunin-euclidean-plane
    loc: "19 Geometric constructions, C Constructible numbers, 19.9 Exercise (a), p.160; 7 Parallel lines, C Angles of triangles, 7.15 Exercise, p.54"
    checked: original
    note: "정오각형의 대각선이 변의 (1 + √5)/2 배임을 보이라는 연습문제이다. 예시 '정오각형의 한 변과 대각선'의 결론과 같다. 7.15 는 ∠A 의 이등분선이 변 BC 와 만나는 점 D 에서 BA = AD = DC 이면 AC = BC 임을 보이라는 연습문제로, 그 그림이 (4)에서 이등분선을 그은 그림과 같다."
  - ref: planetmath-geometry
    loc: "pentagon, 51-00-Pentagon.tex:31–35; compass and straightedge construction of regular pentagon, 51-00-CompassAndStraightedgeConstructionOfRegularPentagon.tex:192"
    checked: original
    note: "정오각형의 대각선과 변의 비가 (1 + √5)/2 라는 것을 증명 없이 적는다. 예시 '정오각형의 한 변과 대각선'과 같은 사실이다. 뒤의 항목도 작도를 설명하며 같은 길이를 적는다."
status: reviewed
review_note: "2026-12-29 자기 검토와 지휘자의 확인. 독립 검토 없음"
updated: 2026-12-29
added: 2026-12-29
---

:::statement
삼각형 $ABC$의 변의 길이 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$와 각 $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$는 [[triangle-congruence|삼각형의 합동]], $\operatorname{sa}$는 [[signed-area-and-sides-of-a-line|부호 있는 넓이와 직선의 두 쪽]], 점과 직선의 거리는 [[perpendicular-lines-and-feet|수직과 수선의 발]], 이등분선은 [[angle-bisector-theorem|각의 이등분선]]의 것이다. 세 변의 길이가 주어진 삼각형이 있고 합동을 빼고 하나라는 것은 [[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (1)이다. 다음이 성립한다.

1. (**변이 13, 14, 15인 삼각형**) $a = 15$, $b = 13$, $c = 14$이면 다음이 성립한다.
   - (i) $|\operatorname{sa}(A, B, C)| = 84$이고, $A$, $B$, $C$에서 맞은편 변을 품는 직선까지의 거리는 차례로 $\frac{56}{5}$, $\frac{168}{13}$, $12$이다.
   - (ii) $\dfrac{a}{\sin\alpha} = \dfrac{b}{\sin\beta} = \dfrac{c}{\sin\gamma} = \dfrac{65}{4}$이다.
   - (iii) $A$에서의 이등분선이 변 $BC$와 만나는 점을 $D$라 하면 $|D - B| = \frac{70}{9}$, $|D - C| = \frac{65}{9}$이고 $|A - D| = \frac{28\sqrt{13}}{9}$이다.
2. (**변이 4, 5, 6인 삼각형**) $a = 4$, $b = 5$, $c = 6$이면 $\cos\alpha = \frac{3}{4}$, $\cos\beta = \frac{9}{16}$, $\cos\gamma = \frac{1}{8}$이고 $\gamma = 2\alpha$이다. $C$에서의 이등분선이 변 $AB$와 만나는 점을 $D$라 하면 $|D - A| = |D - C| = \frac{10}{3}$이다.
3. (**각이 $\pi/3$이거나 $2\pi/3$인 삼각형**) 삼각형 $ABC$에서 $\gamma = \pi/3$인 것은 정확히 $c^2 = a^2 - ab + b^2$일 때이고, $\gamma = 2\pi/3$인 것은 정확히 $c^2 = a^2 + ab + b^2$일 때이다. 예를 들어 $(a, b, c) = (5, 8, 7)$이면 $\gamma = \pi/3$이고, $(a, b, c) = (7, 8, 13)$이면 $\gamma = 2\pi/3$이다.
4. (**세 각이 $2\pi/5$, $2\pi/5$, $\pi/5$인 삼각형**) $\alpha = \beta = 2\pi/5$, $\gamma = \pi/5$이면 $a = b$이고 $a^2 = c(a + c)$이며
   $$
   \frac{a}{c} = \frac{1 + \sqrt{5}}{2}
   $$
   이다. 따라서
   $$
   \begin{aligned}
   \cos\frac{\pi}{5} &= \frac{1 + \sqrt{5}}{4}, \\
   \cos\frac{2\pi}{5} &= \frac{\sqrt{5} - 1}{4}
   \end{aligned}
   $$
   이다.
:::

:::english
The side lengths $a = |B - C|$, $b = |C - A|$, $c = |A - B|$ and the angles $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$ of a triangle $ABC$ are as in "Congruence of Triangles", $\operatorname{sa}$ as in "Signed Area and the Two Sides of a Line", the distance from a point to a line as in "Perpendicular Lines and Feet of Perpendiculars", and bisectors as in "Angle Bisectors". That a triangle with the given side lengths exists and is unique up to congruence is (1) of "Triangles with Given Sides and Angles". The following hold.

1. (**The triangle with sides 13, 14, 15**) If $a = 15$, $b = 13$, $c = 14$, then the following hold.
   - (i) $|\operatorname{sa}(A, B, C)| = 84$, and the distances from $A$, $B$, $C$ to the lines containing the opposite sides are $\frac{56}{5}$, $\frac{168}{13}$, $12$ in this order.
   - (ii) $\dfrac{a}{\sin\alpha} = \dfrac{b}{\sin\beta} = \dfrac{c}{\sin\gamma} = \dfrac{65}{4}$.
   - (iii) If $D$ is the point where the bisector at $A$ meets the side $BC$, then $|D - B| = \frac{70}{9}$, $|D - C| = \frac{65}{9}$ and $|A - D| = \frac{28\sqrt{13}}{9}$.
2. (**The triangle with sides 4, 5, 6**) If $a = 4$, $b = 5$, $c = 6$, then $\cos\alpha = \frac{3}{4}$, $\cos\beta = \frac{9}{16}$, $\cos\gamma = \frac{1}{8}$ and $\gamma = 2\alpha$. If $D$ is the point where the bisector at $C$ meets the side $AB$, then $|D - A| = |D - C| = \frac{10}{3}$.
3. (**Triangles with an angle $\pi/3$ or $2\pi/3$**) In a triangle $ABC$ we have $\gamma = \pi/3$ if and only if $c^2 = a^2 - ab + b^2$, and $\gamma = 2\pi/3$ if and only if $c^2 = a^2 + ab + b^2$. For example, $\gamma = \pi/3$ for $(a, b, c) = (5, 8, 7)$ and $\gamma = 2\pi/3$ for $(a, b, c) = (7, 8, 13)$.
4. (**The triangle with angles $2\pi/5$, $2\pi/5$, $\pi/5$**) If $\alpha = \beta = 2\pi/5$ and $\gamma = \pi/5$, then $a = b$, $a^2 = c(a + c)$ and
   $$
   \frac{a}{c} = \frac{1 + \sqrt{5}}{2}.
   $$
   Hence
   $$
   \begin{aligned}
   \cos\frac{\pi}{5} &= \frac{1 + \sqrt{5}}{4}, \\
   \cos\frac{2\pi}{5} &= \frac{\sqrt{5} - 1}{4}.
   \end{aligned}
   $$
:::

## 직관

앞의 정리들은 삼각형을 재는 도구 상자입니다. 세 변을 알면 코사인 법칙을, 한 변과 두 각을 알면 사인 법칙을 꺼냅니다. 여기서는 그 도구를 몇 번 써 봅니다.

변이 $4$, $5$, $6$인 삼각형은 한 각이 다른 각의 꼭 두 배입니다. 각을 재지 않고도 코사인 둘을 견주어 알 수 있습니다. 두 배인 각을 반으로 나누면 이등변삼각형이 하나 생기는데, (2)의 $|D - A| = |D - C|$가 그것입니다.

(4)의 삼각형은 정오각형 안에 있습니다. 정오각형의 한 변과 맞은편 꼭짓점을 이으면 꼭지각이 $36$도, 두 밑각이 $72$도인 홀쭉한 이등변삼각형이 나옵니다. 밑각 하나를 반으로 나누면 $36$도, $72$도, $72$도인 삼각형이 다시 나타납니다. 큰 삼각형 안에 모양이 똑같은 작은 삼각형이 들어 있는 셈이고, 그래서 변의 비 $x$가 $x = 1 + \frac{1}{x}$라는 식을 만족합니다. 이 수가 황금비입니다.

## 증명

:::idea
(1)–(3)은 앞 정리의 식에 수를 넣는 것이다. (4)는 $A$에서의 이등분선을 그으면 이등변삼각형 둘이 생긴다는 것에서 변의 비의 이차방정식을 얻는다.
:::

:::hint[(2)]
$\cos(2\alpha) = 2(\cos\alpha)^2 - 1$을 셈하고 $\cos\gamma$와 견주어라. $2\alpha$가 $\pi$보다 작은지도 확인하라.
:::

:::hint[(4)]
$A$에서의 이등분선이 변 $BC$와 만나는 점을 $D$라 하고 삼각형 $ABD$와 $ADC$의 각을 모두 구하라.
:::

:::proof
아래에서 "코사인 법칙"은 [[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (1), "사인 (1)" 등은 [[law-of-sines|사인 법칙]], "이등분선 (2)" 등은 [[angle-bisector-theorem|각의 이등분선]]의 번호이다. $0$부터 $\pi$까지의 두 수는 코사인이 같으면 같다([[angle-in-the-plane|평면의 각]]의 (1)).

**1의 증명.** (i) 코사인 법칙에 의해
$$
\begin{aligned}
\cos\alpha &= \frac{169 + 196 - 225}{2 \cdot 13 \cdot 14} \\
&= \frac{140}{364} = \frac{5}{13}
\end{aligned}
$$
이고 $\sin\alpha > 0$이므로 $\sin\alpha = \frac{12}{13}$이다. 사인 (1)에 의해 $|\operatorname{sa}(A, B, C)| = \frac{1}{2} \cdot 13 \cdot 14 \cdot \frac{12}{13} = 84$이다. 꼭짓점과 맞은편 변을 품는 직선의 거리는 $2 \cdot 84$를 그 변의 길이로 나눈 것이므로([[perpendicular-lines-and-feet|수직과 수선의 발]]의 (3)) $\frac{168}{15} = \frac{56}{5}$, $\frac{168}{13}$, $\frac{168}{14} = 12$이다.

(ii) 사인 (2)에 의해 공통값은 $\frac{15 \cdot 13 \cdot 14}{168} = \frac{2730}{168} = \frac{65}{4}$이다.

(iii) 이등분선 (2)에 의해 $|D - B| = \frac{15 \cdot 14}{27} = \frac{70}{9}$이고 $|D - C| = \frac{15 \cdot 13}{27} = \frac{65}{9}$이다. 이등분선 (5)에 의해
$$
\begin{aligned}
|A - D|^2 &= 182 - \frac{70 \cdot 65}{81} \\
&= \frac{10192}{81} = \frac{28^2 \cdot 13}{9^2}
\end{aligned}
$$
이다.

**2의 증명.** 코사인 법칙에 의해
$$
\begin{aligned}
\cos\alpha &= \frac{25 + 36 - 16}{60} = \frac{3}{4}, \\
\cos\beta &= \frac{36 + 16 - 25}{48} = \frac{9}{16}, \\
\cos\gamma &= \frac{16 + 25 - 36}{40} = \frac{1}{8}
\end{aligned}
$$
이다. $\cos\alpha > 0$이므로 $\alpha < \pi/2$이고 $0 < 2\alpha < \pi$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)에 의해 $\cos(2\alpha) = 2 \cdot \frac{9}{16} - 1 = \frac{1}{8}$이므로 $\gamma = 2\alpha$이다. 이등분선 (2)를 $C$에서 쓰면 $|D - A| = \frac{bc}{a + b} = \frac{30}{9} = \frac{10}{3}$이고 $|D - B| = \frac{ac}{a + b} = \frac{8}{3}$이다. 이등분선 (5)를 $C$에서 쓰면 $|C - D|^2 = ab - |D - A|\,|D - B| = 20 - \frac{80}{9} = \frac{100}{9}$이다.

**3의 증명.** $\cos\frac{\pi}{3} = \frac{1}{2}$이고([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)) $\cos\frac{2\pi}{3} = 2 \cdot \frac{1}{4} - 1 = -\frac{1}{2}$이다. 따라서 $\gamma = \pi/3$은 $\cos\gamma = \frac{1}{2}$과, $\gamma = 2\pi/3$은 $\cos\gamma = -\frac{1}{2}$과 같고, 코사인 법칙에 넣으면 두 식이다. $25 - 40 + 64 = 49$이고 $49 + 56 + 64 = 169$이다. $8 < 5 + 7$이고 $13 < 7 + 8$이므로 그런 삼각형이 있다(주어진 변과 각으로 삼각형 정하기의 (1)).

**4의 증명.** 세 각의 합이 $\pi$이므로 그런 삼각형이 있다(주어진 변과 각으로 삼각형 정하기의 (3)). $\alpha = \beta$이므로 $a = b$이다([[isosceles-triangle|이등변삼각형과 정삼각형]]의 (1)). $A$에서의 이등분선이 변 $BC$와 만나는 점을 $D$라 하자. 이등분선 (2)와 (1)의 (ii)에 의해 $D$는 $B$와 $C$ 사이에 있고 $\angle_A(B, D) = \angle_A(D, C) = \pi/5$이다. $D$가 반직선 $CB$ 위에 있으므로 $\angle_C(A, D) = \gamma = \pi/5$이다. 삼각형 $DAC$는 $A$와 $C$에서의 각이 같으므로 $|D - A| = |D - C|$이다. 삼각형 $ABD$는 $A$에서의 각이 $\pi/5$이고 $B$에서의 각이 $\beta = 2\pi/5$이므로, 각의 합에 의해([[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1)) $D$에서의 각도 $2\pi/5$이고 $|A - B| = |A - D|$이다. 따라서 $|D - C| = c$이다.

이등분선 (2)에 의해 $|D - C| = \frac{ab}{b + c} = \frac{a^2}{a + c}$이므로 $a^2 = c(a + c)$이다. $x = \frac{a}{c}$라 하면 $x > 0$이고 $x^2 = x + 1$이다. $\bigl(x - \frac{1}{2}\bigr)^2 = \frac{5}{4}$이고 $\frac{1 - \sqrt{5}}{2} < 0$이므로 $x = \frac{1 + \sqrt{5}}{2}$이다.

코사인 법칙과 $a = b$에 의해
$$
\begin{aligned}
\cos\frac{2\pi}{5} &= \cos\beta = \frac{c^2 + a^2 - b^2}{2ca} \\
&= \frac{1}{2x} = \frac{\sqrt{5} - 1}{4}, \\
\cos\frac{\pi}{5} &= \cos\gamma = \frac{a^2 + b^2 - c^2}{2ab} \\
&= 1 - \frac{1}{2x^2}
\end{aligned}
$$
이다. 여기서 $\frac{1}{x} = x - 1 = \frac{\sqrt{5} - 1}{2}$이고, $\frac{1}{x^2} = (x - 1)^2 = x^2 - 2x + 1 = 2 - x$이므로 마지막 값은 $1 - \frac{2 - x}{2} = \frac{x}{2} = \frac{1 + \sqrt{5}}{4}$이다.
:::

## 예시와 반례

:::example[변이 5, 8, 7인 삼각형을 좌표에 놓기]
$C = 0$, $B = 5$, $A = 4 + 4\sqrt{3}\,i$로 두면 $|A| = \sqrt{16 + 48} = 8$이고 $|A - B| = \sqrt{1 + 48} = 7$입니다. $A = 8\exp\bigl(\frac{i\pi}{3}\bigr)$이므로 $\gamma = \pi/3$입니다. $B$를 $3$으로 바꾸어도 $|A - B| = \sqrt{1 + 48} = 7$입니다. 변이 $3$, $8$, $7$인 삼각형도 같은 각을 갖습니다.
:::

:::example[정오각형의 한 변과 대각선]
반지름이 $1$인 원 위의 다섯 점 $\exp\bigl(\frac{2\pi ik}{5}\bigr)$ ($k = 0, 1, 2, 3, 4$)를 봅시다. 원의 중심에서 본 이웃한 두 점의 각은 $2\pi/5$이므로, 코사인 법칙과 (4)에 의해 이웃한 두 점의 거리의 제곱은
$$
2 - 2\cos\frac{2\pi}{5} = \frac{5 - \sqrt{5}}{2}
$$
입니다. 하나를 건너뛴 두 점에서는 각이 $4\pi/5$이고 $\cos\frac{4\pi}{5} = -\cos\frac{\pi}{5}$이므로 거리의 제곱은 $\frac{5 + \sqrt{5}}{2}$입니다. 두 값의 비는 $\frac{3 + \sqrt{5}}{2} = \bigl(\frac{1 + \sqrt{5}}{2}\bigr)^2$입니다. 정오각형의 대각선과 변의 비가 (4)의 비와 같습니다.
:::

:::counterexample[코사인이 배각의 식을 만족하지만 두 배가 아닌 각]
변의 길이가 $a = 2$, $b = 3$, $c = 4$인 삼각형에서 $\cos\gamma = -\frac{1}{4}$입니다. $\cos(2\gamma) = 2 \cdot \frac{1}{16} - 1 = -\frac{7}{8}$이므로 $0$과 $\pi$ 사이에서 코사인이 $-\frac{7}{8}$인 수는 $2\gamma$가 아니라 $2\pi - 2\gamma$입니다. $2\gamma$가 $\pi$보다 크기 때문입니다. (2)에서 $2\alpha < \pi$를 먼저 확인한 까닭이 이것입니다.
:::

## 확인 질문

:::check[변의 길이가 $2$, $3$, $4$인 삼각형에 다른 각의 두 배인 각이 있는가?]
없습니다. $a = 2$, $b = 3$, $c = 4$라 하면 세 코사인은 $\frac{7}{8}$, $\frac{11}{16}$, $-\frac{1}{4}$입니다. $\alpha$, $\beta$는 예각이고 $\cos(2\alpha) = \frac{17}{32}$, $\cos(2\beta) = -\frac{7}{128}$은 어느 코사인과도 같지 않습니다. $\gamma$는 둔각이라 두 배가 $\pi$보다 큽니다.
:::

:::check[변의 길이가 $1$, $\sqrt{3}$, $\sqrt{7}$인 삼각형의 가장 큰 각은 얼마인가?]
$5\pi/6$입니다. 가장 긴 변의 제곱이 $7$이므로 코사인은 $\frac{1 + 3 - 7}{2\sqrt{3}} = -\frac{\sqrt{3}}{2}$이고, $\cos\frac{5\pi}{6} = -\cos\frac{\pi}{6} = -\frac{\sqrt{3}}{2}$입니다.
:::
