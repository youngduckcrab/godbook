---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-euclidean-plane
    loc: "7 Parallel lines, D Parallelograms, 7.21 Exercise, 7.22 Exercise, p.55 — 문제 '가정을 하나 뺀 사각형의 판정'과 관련된다(이 문제는 두 연습문제의 판정에서 평행사변형이라는 가정을 뺀다)"
added: 2026-12-29
---

:::exercise[각과 방향각 셈하기]
1. $O = 1 + i$, $A = 3 + 2i$, $B = 2 + 4i$일 때 $\angle_O(A, B)$를 구하라.
2. 네 수 $\dfrac{\pi}{4}$, $-\dfrac{\pi}{4}$, $\dfrac{7\pi}{4}$, $\dfrac{9\pi}{4}$ 가운데 1의 $\operatorname{dang}_O(A, B)$에 속하는 것과 $\operatorname{dang}_O(B, A)$에 속하는 것을 저마다 골라라.
3. 꼭짓점이 $0$, $2$, $-1 + \sqrt{3}\,i$인 삼각형의 세 각을 구하라.
:::

:::solution
**1.** $A - O = 2 + i$, $B - O = 1 + 3i$이므로 $\operatorname{dot}(A - O, B - O) = 2 + 3 = 5$이고 $|A - O|\,|B - O| = \sqrt{5}\sqrt{10} = 5\sqrt{2}$이다. [[angle-in-the-plane|평면의 각]]의 (2)에 의해 $\cos\angle_O(A, B) = \dfrac{1}{\sqrt{2}} = \dfrac{\sqrt{2}}{2}$이다. [[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (1)에 의해 이것은 $\cos\dfrac{\pi}{4}$이고, $0$부터 $\pi$까지의 두 수는 코사인이 같으면 같으므로(평면의 각의 (1)의 (ii)) $\angle_O(A, B) = \dfrac{\pi}{4}$이다.

**2.** $\operatorname{crs}(A - O, B - O) = 6 - 1 = 5 > 0$이므로 평면의 각의 (4)의 (i)에 의해 $\dfrac{\pi}{4} \in \operatorname{dang}_O(A, B)$이다. [[directed-angle|방향각]]의 (1)의 (i)에 의해 $\operatorname{dang}_O(A, B) = \dfrac{\pi}{4} + 2\pi\mathbb{Z}$이고, (3)에 의해 $-\dfrac{\pi}{4} \in \operatorname{dang}_O(B, A)$이므로 $\operatorname{dang}_O(B, A) = -\dfrac{\pi}{4} + 2\pi\mathbb{Z}$이다. $\dfrac{9\pi}{4} = \dfrac{\pi}{4} + 2\pi$, $\dfrac{7\pi}{4} = -\dfrac{\pi}{4} + 2\pi$이고 $\dfrac{\pi}{4} - \bigl(-\dfrac{\pi}{4}\bigr) = \dfrac{\pi}{2}$는 $2\pi$의 정수배가 아니다. 따라서 $\operatorname{dang}_O(A, B)$에 속하는 것은 $\dfrac{\pi}{4}$와 $\dfrac{9\pi}{4}$이고, $\operatorname{dang}_O(B, A)$에 속하는 것은 $-\dfrac{\pi}{4}$와 $\dfrac{7\pi}{4}$이다.

**3.** $W = -1 + \sqrt{3}\,i$로 쓰자. $|W| = 2$이다.

꼭짓점 $0$에서 $\operatorname{dot}(2, W) = -2$이므로 각의 코사인은 $\dfrac{-2}{2 \cdot 2} = -\dfrac{1}{2}$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (2)와 [[cosine-and-sine|코사인과 사인]]의 (3), 삼각함수의 값과 π 의 어림의 (2)에 의해
$$
\begin{aligned}
\cos\frac{2\pi}{3} &= \cos\Bigl(-\frac{\pi}{3} + \pi\Bigr) \\
&= -\cos\frac{\pi}{3} = -\frac{1}{2}
\end{aligned}
$$
이다. 따라서 이 각은 $\dfrac{2\pi}{3}$이다.

꼭짓점 $2$에서 두 벡터는 $-2$와 $W - 2 = -3 + \sqrt{3}\,i$이다. 내적 꼴의 값은 $6$이고 $|W - 2| = \sqrt{12} = 2\sqrt{3}$이므로 코사인은 $\dfrac{6}{4\sqrt{3}} = \dfrac{\sqrt{3}}{2}$이다. 이것은 $\cos\dfrac{\pi}{6}$이므로 각은 $\dfrac{\pi}{6}$이다.

[[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1)에 의해 나머지 각은 $\pi - \dfrac{2\pi}{3} - \dfrac{\pi}{6} = \dfrac{\pi}{6}$이다.
:::

:::exercise[수선의 발과 정해진 거리에 있는 점]
$\ell$을 $3x + 4y = 6$인 점 $x + yi$ ($x$, $y$는 실수) 전체인 직선, $P = 5 + 4i$라 하자.
1. $P$에서 $\ell$에 내린 수선의 발과, $P$와 $\ell$의 거리를 구하라.
2. $P$를 지나고 $\ell$과 평행한 직선의 식을 구하고, 두 직선 사이의 거리를 1과 견주어라.
3. $\ell$의 점 가운데 $P$까지의 거리가 $13$인 점을 모두 구하라. 거리가 $4$인 점은 있는가?
:::

:::solution
$n = 3 + 4i$로 두면 $\ell = \{Z : \operatorname{dot}(n, Z) = 6\}$이고 $|n| = 5$이다.

**1.** $\operatorname{dot}(n, P) = 15 + 16 = 31$이다. [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (2)에 의해 수선의 발은
$$
\begin{aligned}
F &= P - \frac{31 - 6}{25}\,n \\
&= (5 + 4i) - (3 + 4i) = 2
\end{aligned}
$$
이다. $3 \cdot 2 = 6$이므로 $F$는 실제로 $\ell$ 위에 있다. 거리는 $|P - F| = |3 + 4i| = 5$이다.

**2.** $\{Z : \operatorname{dot}(n, Z) = 31\}$, 곧 $3x + 4y = 31$은 $P$를 지나고, $\ell$과 같은 방향 $in$을 갖는다([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (3)). [[parallel-lines-and-transversals|평행선과 엇각]]의 (2)에 의해 그런 직선은 이것 하나이다. 같은 항목의 (4)에 의해 두 직선 사이의 거리는 $\dfrac{|31 - 6|}{5} = 5$이고 1의 값과 같다.

**3.** $X$가 $\ell$의 점이면 수직과 수선의 발의 (3)에 의해 $|P - X|^2 = 25 + |X - F|^2$이다. 따라서 $|P - X| = 13$인 것은 정확히 $|X - F|^2 = 144$, 곧 $|X - F| = 12$일 때이다. $\ell$의 방향은 $in = -4 + 3i$이고 그 길이는 $5$이므로 $X = 2 \pm \dfrac{12}{5}(4 - 3i)$이다. 곧
$$
\frac{58 - 36i}{5}, \qquad \frac{-38 + 36i}{5}
$$
두 점이다. $|P - X| \ge 5$이므로 거리가 $4$인 점은 없다.
:::

:::exercise[가장 큰 각으로 가르는 삼각형]
$\alpha$, $\beta$, $\gamma$가 삼각형의 세 각이라 하자.
1. $\alpha$가 직각인 것은 정확히 $\alpha = \beta + \gamma$일 때이고, 둔각인 것은 정확히 $\alpha > \beta + \gamma$일 때임을 보여라.
2. 세 각이 모두 예각인 것은 정확히 세 각이 저마다 나머지 두 각의 합보다 작을 때임을 보여라.
3. 세 각의 비가 $1 : 2 : 3$, $1 : 1 : 3$, $2 : 3 : 4$인 삼각형에 직각이나 둔각이 있는지 저마다 말하라.
:::

:::solution
**1.** [[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1)에 의해 $\beta + \gamma = \pi - \alpha$이다. 따라서 $\alpha = \beta + \gamma$인 것은 정확히 $2\alpha = \pi$, 곧 $\alpha = \dfrac{\pi}{2}$일 때이고, $\alpha > \beta + \gamma$인 것은 정확히 $2\alpha > \pi$, 곧 $\alpha > \dfrac{\pi}{2}$일 때이다.

**2.** 1에 의해 $\alpha$가 예각인 것은 정확히 $\alpha < \beta + \gamma$일 때이다. $\beta$와 $\gamma$에서도 같다. 세 각이 모두 예각이라는 것은 세 부등식이 모두 성립한다는 것과 같다.

**3.** 가장 큰 각만 보면 된다. 가장 큰 각이 예각이면 나머지도 예각이기 때문이다. 합을 비의 합으로 나누면 각의 값도 나온다.

- $1 : 2 : 3$에서는 $3 = 1 + 2$이므로 가장 큰 각이 직각이다. 세 각은 $\dfrac{\pi}{6}$, $\dfrac{\pi}{3}$, $\dfrac{\pi}{2}$이다.
- $1 : 1 : 3$에서는 $3 > 1 + 1$이므로 가장 큰 각이 둔각이다. 세 각은 $\dfrac{\pi}{5}$, $\dfrac{\pi}{5}$, $\dfrac{3\pi}{5}$이다.
- $2 : 3 : 4$에서는 $4 < 2 + 3$이므로 세 각이 모두 예각이다. 세 각은 $\dfrac{2\pi}{9}$, $\dfrac{\pi}{3}$, $\dfrac{4\pi}{9}$이다.
:::

:::exercise[평행사변형의 넷째 꼭짓점]
$A = 1 + i$, $B = 5 + 2i$, $C = 4 + 6i$라 하자.
1. $A$, $B$, $C$, $D$를 알맞은 차례로 적으면 평행사변형이 되는 점 $D$를 모두 구하라.
2. 1에서 찾은 평행사변형 가운데 정사각형이 있는가?
3. $A$, $B$, $C$는 1에서 찾은 세 점을 둘씩 이은 선분의 중점임을 확인하라.
:::

:::solution
**1.** $B - A = 4 + i$, $C - A = 3 + 5i$이고 $\operatorname{crs}(4 + i, 3 + 5i) = 20 - 3 = 17 \ne 0$이므로 세 점은 한 직선 위에 있지 않다. [[convex-quadrilateral|볼록 사각형과 평행사변형]]의 정의에 따라, 네 점을 적은 차례에서 첫째와 셋째의 합이 둘째와 넷째의 합과 같고 앞의 세 점이 한 직선 위에 있지 않으면 평행사변형이다. 평행사변형은 볼록 사각형이어서 어느 세 꼭짓점도 한 직선 위에 있지 않으므로(같은 항목의 (4)의 (i)), 다른 꼭짓점에서부터 적거나 거꾸로 돌며 적어도 평행사변형이다. 그래서 $D$를 넷째에 놓아도 된다. 앞의 세 점은 $A$, $B$, $C$이고, $D$와 마주 보는 점(둘째 점)은 셋 가운데 하나이다.

- $D$가 $B$와 마주 보면 $D = A + C - B = 5i$이고, $ABCD$가 평행사변형이다.
- $D$가 $C$와 마주 보면 $D = A + B - C = 2 - 3i$이고, $ACBD$가 평행사변형이다.
- $D$가 $A$와 마주 보면 $D = B + C - A = 8 + 7i$이고, $BACD$가 평행사변형이다.

**2.** 변이 될 수 있는 세 선분의 길이는 $|A - B| = |4 + i| = \sqrt{17}$, $|B - C| = |-1 + 4i| = \sqrt{17}$, $|A - C| = |3 + 5i| = \sqrt{34}$이다.

$D = 5i$일 때 $ABCD$의 이웃한 두 변 $AB$, $BC$의 길이가 같고, 마주 보는 변의 길이가 같으므로(볼록 사각형과 평행사변형의 (4)의 (i)) 네 변의 길이가 모두 $\sqrt{17}$이다. 곧 마름모이다. 또 $\operatorname{dot}(A - B, C - B) = \operatorname{dot}(-4 - i, -1 + 4i) = 4 - 4 = 0$이므로 [[angle-in-the-plane|평면의 각]]의 (5)에 의해 $B$에서의 각이 직각이고, 볼록 사각형과 평행사변형의 (5)에 의해 직사각형이다. 따라서 정사각형이다.

나머지 둘에서는 $AC$가 변이고 이웃한 변의 길이가 $\sqrt{17}$이므로 네 변의 길이가 같지 않다. 따라서 정사각형은 $D = 5i$일 때 하나이다.

**3.** $\dfrac{5i + (2 - 3i)}{2} = 1 + i = A$, $\dfrac{(2 - 3i) + (8 + 7i)}{2} = 5 + 2i = B$, $\dfrac{5i + (8 + 7i)}{2} = 4 + 6i = C$이다.
:::

:::exercise[네 꼭짓점까지의 거리의 합이 가장 작은 점]
$ABCD$가 볼록 사각형이라 하자.
1. 점 $P$에 대하여 $\sigma(P) = |P - A| + |P - B| + |P - C| + |P - D|$라 하자. $\sigma(P)$가 가장 작은 점 $P$는 정확히 하나이고, 그것은 두 대각선이 만나는 점임을 보여라.
2. $A = -4$, $B = 3 - 4i$, $C = 6$, $D = -6 + 8i$가 볼록 사각형을 이룬다는 것을 확인하고, $\sigma(P)$의 가장 작은 값을 구하라.
:::

:::solution
**1.** [[convex-quadrilateral|볼록 사각형과 평행사변형]]의 (1)에 의해 $A$와 $C$ 사이에 있으면서 $B$와 $D$ 사이에도 있는 점 $X$가 있다. 모든 점 $P$에서 [[complex-triangle-inequality|복소수의 삼각부등식]]의 (5)에 의해
$$
\begin{aligned}
|P - A| + |P - C| &\ge |A - C|, \\
|P - B| + |P - D| &\ge |B - D|
\end{aligned}
$$
이다. 더하면 $\sigma(P) \ge |A - C| + |B - D|$이다. [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (1)에 의해 등호가 성립하는 것은 정확히 $P$가 선분 $AC$에도 선분 $BD$에도 속할 때이다. $X$는 그런 점이다.

그런 점은 $X$뿐이다. $A$는 직선 $BD$ 위에 있지 않으므로(볼록 사각형과 평행사변형의 (1)의 "다른 쪽") 직선 $AC$와 직선 $BD$는 서로 다르고, 서로 다른 두 직선은 많아야 한 점에서 만난다([[equations-of-a-line-in-the-plane|직선의 세 가지 식]]의 (4)). 따라서 $\sigma(P)$가 가장 작은 점은 $X$ 하나이고 그 값은 $|A - C| + |B - D|$이다.

**2.** $0 = A + \tfrac{4}{10}(C - A)$이므로 $0$은 $A$와 $C$ 사이에 있다. $D = -2B$이므로 [[segments-and-rays-in-the-plane|평면의 선분과 반직선]]의 (7)의 (ii)에 의해 $0$은 $B$와 $D$ 사이에도 있다. $B$는 직선 $AC$, 곧 허수부가 $0$인 점 전체에 속하지 않으므로 네 점은 한 직선 위에 있지 않다. 볼록 사각형과 평행사변형의 (1)에 의해 $ABCD$는 볼록 사각형이고 두 대각선은 $0$에서 만난다. 가장 작은 값은
$$
\sigma(0) = 4 + 5 + 6 + 10 = 25
$$
이다.
:::

:::exercise[안쪽의 점에서 두 꼭짓점을 보는 각]
$ABC$가 삼각형이고 $\alpha = \angle_A(B, C)$라 하자.
1. $P$가 안쪽의 점이면 $\angle_P(B, C) = \alpha + \angle_B(A, P) + \angle_C(A, P)$임을 보여라. 따라서 $\angle_P(B, C) > \alpha$이다.
2. $P$가 안쪽의 점이면 $\angle_P(A, B) + \angle_P(B, C) + \angle_P(C, A) = 2\pi$임을 1로 보여라.
3. $P$가 안쪽에 있지 않으면 2의 등식이 성립하지 않을 수 있음을 삼각형 $0$, $1$, $i$와 점 $1 + i$로 확인하라.
:::

:::solution
**1.** [[line-meets-triangle|직선과 삼각형]]의 (2)에 의해 $B$와 $C$ 사이에 점 $A'$이 있고 $P$는 $A$와 $A'$ 사이에 있다. $P$는 직선 $AB$ 위에 있지 않으므로 $ABP$는 삼각형이다. $P$가 $A$와 $A'$ 사이에 있으므로 [[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (2)를 꼭짓점 $P$에서의 외각에 쓰면
$$
\angle_P(B, A') = \angle_A(B, P) + \angle_B(A, P)
$$
이다. 삼각형 $ACP$에서도 같은 식으로 $\angle_P(C, A') = \angle_A(C, P) + \angle_C(A, P)$이다.

$A'$은 선분 $BC$의 점이고, $A$, $B$, $C$와 $P$, $B$, $C$는 저마다 한 직선 위에 있지 않다. [[angle-in-the-plane|평면의 각]]의 (6)에 의해
$$
\begin{aligned}
\angle_A(B, A') + \angle_A(A', C) &= \alpha, \\
\angle_P(B, A') + \angle_P(A', C) &= \angle_P(B, C)
\end{aligned}
$$
이다. $P$는 반직선 $AA'$ 위에 있으므로 평면의 각의 (3)의 (i)에 의해 $\angle_A(B, P) = \angle_A(B, A')$이고 $\angle_A(C, P) = \angle_A(C, A')$이다. 앞의 두 외각의 식을 더하면
$$
\begin{aligned}
\angle_P(B, C) &= \alpha + \angle_B(A, P) \\
&\qquad + \angle_C(A, P)
\end{aligned}
$$
이다. $P$가 직선 $AB$, $AC$ 위에 있지 않으므로 더한 두 각은 양수이고(평면의 각의 (3)의 (ii)), $\angle_P(B, C) > \alpha$이다.

**2.** $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$라 하자. 1의 증명에서 나온 $\angle_A(B, P) + \angle_A(P, C) = \alpha$는 꼭짓점의 이름을 바꾸어도 성립하므로
$$
\begin{aligned}
\angle_B(C, P) + \angle_B(P, A) &= \beta, \\
\angle_C(A, P) + \angle_C(P, B) &= \gamma
\end{aligned}
$$
이다. 1의 등식도 꼭짓점의 이름을 바꾸어 셋을 얻는다. 셋을 더하면 오른쪽에는 $\alpha + \beta + \gamma$와, 꼭짓점마다 두 개씩 모두 여섯 개의 각이 나온다. 그 여섯 각은 위의 세 식의 왼쪽에 나온 것이므로 합이 $\alpha + \beta + \gamma$이다. 삼각형의 각의 합의 (1)에 의해 전체는 $2(\alpha + \beta + \gamma) = 2\pi$이다.

**3.** $P = 1 + i$에서 $0$, $1$, $i$로 가는 벡터는 $-1 - i$, $-i$, $-1$이다. 평면의 각의 (2)에 의해
$$
\begin{aligned}
\cos\angle_P(0, 1) &= \frac{1}{\sqrt{2}}, \\
\cos\angle_P(1, i) &= 0, \\
\cos\angle_P(i, 0) &= \frac{1}{\sqrt{2}}
\end{aligned}
$$
이므로 세 각은 $\dfrac{\pi}{4}$, $\dfrac{\pi}{2}$, $\dfrac{\pi}{4}$이고 합은 $\pi$이다.
:::

:::exercise[가정을 하나 뺀 사각형의 판정]
다음 두 볼록 사각형을 써서 1–3의 문장이 모두 거짓임을 보여라. 두 사각형이 볼록 사각형이라는 것도 확인하라.

- 네 점 $0$, $4$, $3 + i$, $1 + i$를 이 차례로 적은 사각형
- 네 점 $-1$, $-i$, $3$, $i$를 이 차례로 적은 사각형

1. 볼록 사각형 $ABCD$에서 직선 $AB$와 $CD$가 평행하고 $|B - C| = |D - A|$이면 $ABCD$는 평행사변형이다.
2. 볼록 사각형의 두 대각선의 길이가 같으면 그 사각형은 직사각형이다.
3. 볼록 사각형의 두 대각선을 품는 직선이 수직이면 그 사각형은 마름모이다.
:::

:::solution
**볼록 사각형이라는 확인.** 첫째 사각형을 $ABCD$라 하면 $\operatorname{sa}(A, B, C)$, $\operatorname{sa}(B, C, D)$, $\operatorname{sa}(C, D, A)$, $\operatorname{sa}(D, A, B)$는 차례로 $2$, $1$, $1$, $2$이고, 둘째 사각형에서는 차례로 $2$, $3$, $2$, $1$이다. 모두 양수이므로 [[convex-quadrilateral|볼록 사각형과 평행사변형]]의 정의에 의해 둘 다 볼록 사각형이다.

**1.** 첫째 사각형에서 $B - A = 4$, $C - D = 2$이므로 직선 $AB$와 $CD$는 평행하다. 또 $|B - C| = |1 - i| = \sqrt{2}$, $|D - A| = |1 + i| = \sqrt{2}$이다. 그러나 $B - A \ne C - D$이므로 평행사변형이 아니다. 볼록 사각형과 평행사변형의 (4)의 (ii)의 (c)에서 길이가 같다고 한 것은 평행한 두 변이고, 여기서 길이가 같은 것은 나머지 두 변이다.

**2.** 첫째 사각형의 대각선은 $|A - C| = |3 + i| = \sqrt{10}$, $|B - D| = |3 - i| = \sqrt{10}$으로 길이가 같다. 직사각형은 평행사변형이므로(볼록 사각형과 평행사변형의 (5)) 1에 의해 이 사각형은 직사각형이 아니다. 평행사변형이라는 가정이 있어야 (5)의 판정을 쓸 수 있다.

**3.** 둘째 사각형의 두 대각선의 방향은 $3 - (-1) = 4$와 $i - (-i) = 2i$이고 $\operatorname{dot}(4, 2i) = 0$이므로 두 직선은 수직이다. 그러나 이웃한 두 변의 길이가 $|-i - (-1)| = |1 - i| = \sqrt{2}$, $|3 - (-i)| = |3 + i| = \sqrt{10}$으로 다르므로 마름모가 아니다. 여기서도 평행사변형이라는 가정이 빠져 있다.
:::
