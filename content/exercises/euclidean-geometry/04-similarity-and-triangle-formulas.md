---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[닮음사상의 식과 고정점]
1. 모든 점 $Z$에서 $f(Z) = (1 + 2i)Z + 4$인 함수 $f$의 닮음비와 고정점을 구하라.
2. $f$가 세 점 $0$, $2$, $2 + i$를 옮긴 점을 구하고, 두 삼각형의 부호 있는 넓이를 견주어라.
3. $1$을 $4 + 3i$로, $3 + i$를 $i$로 옮기는 중심 닮음의 배율과 중심을 구하라.
:::

:::solution
**1.** $|1 + 2i| = \sqrt{5}$이므로 [[similarity-of-the-plane|평면의 닮음사상]]의 (1)에 의해 $f$는 닮음비가 $\sqrt{5}$이고 도는 방향을 지키는 닮음사상이다. 같은 항목의 (6)에 의해 고정점은 정확히 하나이고
$$
\frac{4}{1 - (1 + 2i)} = \frac{4}{-2i} = 2i
$$
이다. 실제로 $(1 + 2i) \cdot 2i + 4 = 2i$이다.

**2.** $f(0) = 4$, $f(2) = 6 + 4i$이고 $(1 + 2i)(2 + i) = 5i$이므로 $f(2 + i) = 4 + 5i$이다. 처음 삼각형에서 $\operatorname{sa}(0, 2, 2 + i) = \tfrac{1}{2}\operatorname{crs}(2, 2 + i) = 1$이고, 옮긴 삼각형에서
$$
\begin{aligned}
&\operatorname{sa}(4,\ 6 + 4i,\ 4 + 5i) \\
&\quad = \tfrac{1}{2}\operatorname{crs}(2 + 4i, 5i) = 5
\end{aligned}
$$
이다. $5 = (\sqrt{5})^2 \cdot 1$이어서 평면의 닮음사상의 (3)의 (iv)와 맞는다.

**3.** 중심 닮음의 배율을 $k$라 하면 $i - (4 + 3i) = k\bigl((3 + i) - 1\bigr)$, 곧 $-4 - 2i = k(2 + i)$이다. 따라서 $k = -2$이다. $k \ne 1$이므로 평면의 닮음사상의 (7)의 (iii)에 의해 그런 중심 닮음은 하나 있다. $f(Z) = -2Z + v$로 두면 $4 + 3i = -2 + v$에서 $v = 6 + 3i$이고, 중심은 $\dfrac{6 + 3i}{1 + 2} = 2 + i$이다. 실제로 $-2(3 + i) + 6 + 3i = i$이다.
:::

:::exercise[두 변과 끼인각에서 나머지 구하기]
삼각형 $ABC$에서 $b = |C - A| = 2$, $c = |A - B| = 1 + \sqrt{3}$이고 $\alpha = \angle_A(B, C) = \dfrac{\pi}{3}$이다.
1. $a = |B - C|$를 구하라.
2. 나머지 두 각 $\beta = \angle_B(C, A)$와 $\gamma = \angle_C(A, B)$를 구하라.
3. $|\operatorname{sa}(A, B, C)|$와, $C$와 직선 $AB$의 거리를 구하라.
:::

:::solution
$\cos\dfrac{\pi}{3} = \dfrac{1}{2}$, $\sin\dfrac{\pi}{3} = \dfrac{\sqrt{3}}{2}$이다([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)).

**1.** [[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (1)에 의해
$$
\begin{aligned}
a^2 &= 4 + (1 + \sqrt{3})^2 - 2(1 + \sqrt{3}) \\
&= 4 + 4 + 2\sqrt{3} - 2 - 2\sqrt{3} = 6
\end{aligned}
$$
이므로 $a = \sqrt{6}$이다.

**2.** 같은 식을 $\beta$에 쓰면
$$
\begin{aligned}
\cos\beta &= \frac{c^2 + a^2 - b^2}{2ca} \\
&= \frac{6 + 2\sqrt{3}}{2\sqrt{6}(1 + \sqrt{3})} \\
&= \frac{2\sqrt{3}(\sqrt{3} + 1)}{2\sqrt{6}(1 + \sqrt{3})} = \frac{\sqrt{2}}{2}
\end{aligned}
$$
이다. 삼각함수의 값과 π 의 어림의 (1)에 의해 이것은 $\cos\dfrac{\pi}{4}$이고, $0$부터 $\pi$까지의 두 수는 코사인이 같으면 같으므로([[angle-in-the-plane|평면의 각]]의 (1)의 (ii)) $\beta = \dfrac{\pi}{4}$이다. [[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (1)에 의해 $\gamma = \pi - \dfrac{\pi}{3} - \dfrac{\pi}{4} = \dfrac{5\pi}{12}$이다.

**3.** [[law-of-sines|사인 법칙]]의 (1)에 의해 $|\operatorname{sa}(A, B, C)| = \tfrac{1}{2}bc\sin\alpha = \dfrac{\sqrt{3}(1 + \sqrt{3})}{2} = \dfrac{3 + \sqrt{3}}{2}$이다. 같은 항목의 (3)에 의해 $C$와 직선 $AB$의 거리는 $b\sin\alpha = \sqrt{3}$이다.
:::

:::exercise[한 변의 길이를 바꾸며 세는 삼각형]
$\cos\alpha = \dfrac{3}{5}$인 각 $\alpha$($0 < \alpha < \pi$)와 $b = 10$을 고정한다. $a$가 다음 값일 때, $|B - C| = a$, $|C - A| = b$이고 $\angle_A(B, C) = \alpha$인 삼각형 $ABC$가 합동을 빼고 몇 개 있는지 말하고, 저마다 $c = |A - B|$를 구하라.
1. $a = 7$
2. $a = 8$
3. $a = \sqrt{73}$. 이때는 $\angle_B(C, A)$가 예각인지 둔각인지도 말하라.
4. $a = 10$
5. $a = 17$
:::

:::solution
[[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (4)에 의해 $c$는 정확히
$$
c^2 - 12c + 100 - a^2 = 0
$$
의 양의 근이고, 양의 근 하나마다 삼각형이 합동을 빼고 하나씩 있다. 왼쪽은 $(c - 6)^2 + 64 - a^2$이므로 이 식은 $(c - 6)^2 = a^2 - 64$와 같다. $\sin\alpha > 0$이므로([[angle-in-the-plane|평면의 각]]의 (1)의 (i)) $\sin\alpha = \tfrac{4}{5}$이고, $64$는 $b\sin\alpha = 8$의 제곱이다.

**1.** $a^2 - 64 = -15 < 0$이므로 근이 없다. 삼각형은 없다.

**2.** $(c - 6)^2 = 0$이므로 $c = 6$이다. 삼각형은 하나이다. $6^2 + 8^2 = 10^2$이므로 $\angle_B(C, A)$는 직각이다.

**3.** $(c - 6)^2 = 9$이므로 $c = 3$이거나 $c = 9$이다. 둘 다 양수이므로 삼각형은 둘이다. [[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (2)를 변 $CA$의 맞은편 각 $\angle_B(C, A)$에 쓰면, $c = 3$일 때 $a^2 + c^2 = 73 + 9 = 82 < 100$이므로 둔각이고, $c = 9$일 때 $a^2 + c^2 = 73 + 81 = 154 > 100$이므로 예각이다.

**4.** $(c - 6)^2 = 36$이므로 $c = 0$이거나 $c = 12$이다. 양의 근은 $12$ 하나이므로 삼각형은 하나이고 $c = 12$이다.

**5.** $(c - 6)^2 = 225$이므로 $c = -9$이거나 $c = 21$이다. 양의 근은 $21$ 하나이므로 삼각형은 하나이고 $c = 21$이다.
:::

:::exercise[직각삼각형의 높이의 역수의 제곱]
삼각형 $ABC$에서 $a = |B - C|$, $b = |C - A|$이고 $h$는 $C$와 직선 $AB$의 거리이다.
1. $\angle_C(A, B)$가 직각이면
   $$
   \frac{1}{h^2} = \frac{1}{a^2} + \frac{1}{b^2}
   $$
   임을 보여라.
2. $C = 0$, $A = 2 + i$, $B = 2 + 4i$일 때 1의 등식이 성립하는지, $\angle_C(A, B)$가 직각인지 확인하라. 1의 역은 성립하는가?
:::

:::solution
**1.** $c = |A - B|$라 하자. [[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (4)에 의해 $h = \dfrac{ab}{c}$이고, 같은 항목의 (2)에 의해 $c^2 = a^2 + b^2$이다. 따라서
$$
\begin{aligned}
\frac{1}{h^2} &= \frac{c^2}{a^2b^2} = \frac{a^2 + b^2}{a^2b^2} \\
&= \frac{1}{b^2} + \frac{1}{a^2}
\end{aligned}
$$
이다.

**2.** $b^2 = |2 + i|^2 = 5$, $a^2 = |2 + 4i|^2 = 20$이다. 직선 $AB$는 실수부가 $2$인 점 전체이므로 [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (3)에 의해 $h = 2$이다. 따라서
$$
\frac{1}{a^2} + \frac{1}{b^2} = \frac{1}{20} + \frac{1}{5} = \frac{1}{4} = \frac{1}{h^2}
$$
이어서 등식이 성립한다. 그러나 $\operatorname{dot}(A, B) = 4 + 4 = 8 > 0$이므로 [[angle-in-the-plane|평면의 각]]의 (5)에 의해 $\angle_C(A, B)$는 예각이고 직각이 아니다. 1의 역은 성립하지 않는다. 이 삼각형에서는 $C$에서 직선 $AB$에 내린 수선의 발 $2$가 변 $AB$에 속하지 않는다.
:::

:::exercise[대각선이 만나는 점을 지나는 평행선]
$ABCD$가 직선 $AB$와 직선 $CD$가 평행한 사다리꼴이고 $X$가 두 대각선이 만나는 점이라 하자. $p = |A - B|$, $q = |C - D|$이고, $\ell$은 $X$를 지나고 직선 $AB$와 평행한 직선이다.
1. $\ell$이 직선 $AD$, $BC$와 저마다 정확히 한 점 $P$, $Q$에서 만나고, $P$는 $A$와 $D$ 사이에, $Q$는 $B$와 $C$ 사이에 있음을 보여라.
2. $X$가 $P$와 $Q$의 중점이고 $|P - Q| = \dfrac{2pq}{p + q}$임을 보여라.
3. $p = 6$, $q = 3$일 때 $|P - Q|$를, $A$와 $D$의 중점과 $B$와 $C$의 중점 사이의 거리와 견주어라.
:::

:::solution
[[parallel-lines-and-ratios|평행선과 선분의 비]]의 (5)에 의해 $C - D = \lambda(B - A)$이고 $\lambda = \dfrac{q}{p} > 0$이며 $X = \dfrac{\lambda A + C}{1 + \lambda}$이다.

**1.** 직선 $AB$와 $AD$는 서로 다르고 $A$에서 만나므로 평행하지 않다. 따라서 $\ell$과 직선 $AD$도 평행하지 않고 정확히 한 점에서 만난다([[parallel-lines-and-transversals|평행선과 엇각]]의 (3)과 (1)). 직선 $BC$에서도 $B$를 써서 같은 말을 할 수 있다.
$$
P = \frac{\lambda A + D}{1 + \lambda}, \qquad Q = \frac{\lambda B + C}{1 + \lambda}
$$
로 두자. $P = A + \dfrac{1}{1 + \lambda}(D - A)$이고 $0 < \dfrac{1}{1 + \lambda} < 1$이므로 $P$는 $A$와 $D$ 사이에 있다. 같은 까닭으로 $Q$는 $B$와 $C$ 사이에 있다. 또
$$
\begin{aligned}
X - P &= \frac{C - D}{1 + \lambda} = \frac{\lambda}{1 + \lambda}(B - A), \\
Q - X &= \frac{\lambda(B - A)}{1 + \lambda}
\end{aligned}
$$
이다. 두 벡터가 $B - A$의 실수배이므로 $P$와 $Q$는 $X$를 지나고 방향이 $B - A$인 직선, 곧 $\ell$ 위에 있다. 따라서 $P$와 $Q$가 $\ell$이 두 직선과 만나는 점이다.

**2.** 1에서 $X - P = Q - X$이므로 $X = \dfrac{P + Q}{2}$이다. 또 $Q - P = \dfrac{2\lambda}{1 + \lambda}(B - A)$이므로
$$
\begin{aligned}
|P - Q| &= \frac{2\lambda p}{1 + \lambda} \\
&= \frac{2q}{1 + q/p} = \frac{2pq}{p + q}
\end{aligned}
$$
이다.

**3.** $|P - Q| = \dfrac{36}{9} = 4$이다. 평행선과 선분의 비의 (5)의 (i)에 의해 두 중점 사이의 거리는 $\dfrac{6 + 3}{2} = \dfrac{9}{2}$이다. 두 선분은 모두 직선 $AB$와 평행하지만 길이가 다르다.
:::

:::exercise[수선의 발, 이등분선의 발, 중점의 차례]
삼각형 $ABC$에서 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$이고 $b < c$라 하자. $F$는 $A$에서 직선 $BC$에 내린 수선의 발, $D$는 $A$에서의 이등분선이 변 $BC$와 만나는 점, $M$은 $B$와 $C$의 중점이다.
1. $F = B + \varphi(C - B)$, $D = B + \delta(C - B)$인 실수 $\varphi$, $\delta$를 $a$, $b$, $c$로 나타내라.
2. $D$가 $F$와 $M$ 사이에 있고 $\dfrac{|F - M|}{|D - M|} = \Bigl(\dfrac{b + c}{a}\Bigr)^2$임을 보여라.
3. $a = 15$, $b = 13$, $c = 14$일 때 $B$에서 $F$, $D$, $M$까지의 거리를 구하라.
:::

:::solution
**1.** [[perpendicular-lines-and-feet|수직과 수선의 발]]의 (2)를 직선 $BC$의 점 $B$와 방향 $C - B$에 쓰면 $\varphi = \dfrac{\operatorname{dot}(C - B, A - B)}{a^2}$이다. [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (6)에 의해 $b^2 = |(A - B) - (C - B)|^2 = c^2 + a^2 - 2\operatorname{dot}(C - B, A - B)$이므로
$$
\varphi = \frac{a^2 + c^2 - b^2}{2a^2}
$$
이다. [[angle-bisector-theorem|각의 이등분선]]의 (2)에 의해 $D = \dfrac{bB + cC}{b + c} = B + \dfrac{c}{b + c}(C - B)$이므로 $\delta = \dfrac{c}{b + c}$이다.

**2.** $M = B + \tfrac{1}{2}(C - B)$이고
$$
\begin{aligned}
\varphi - \frac{1}{2} &= \frac{c^2 - b^2}{2a^2}, \\
\delta - \frac{1}{2} &= \frac{c - b}{2(b + c)}
\end{aligned}
$$
이다. $b < c$이므로 둘 다 양수이고, 앞의 것을 뒤의 것으로 나누면 $\dfrac{(b + c)^2}{a^2}$이다. $ABC$가 삼각형이므로 $a < b + c$이고([[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (1)) 이 비는 $1$보다 크다. 따라서 $\tfrac{1}{2} < \delta < \varphi$이다. $F - M = \bigl(\varphi - \tfrac{1}{2}\bigr)(C - B)$, $D - M = \bigl(\delta - \tfrac{1}{2}\bigr)(C - B)$이므로 $D = M + r(F - M)$이고 $r = \dfrac{a^2}{(b + c)^2}$이다. $0 < r < 1$이므로 $D$는 $F$와 $M$ 사이에 있고, 거리의 비는 $\dfrac{1}{r} = \Bigl(\dfrac{b + c}{a}\Bigr)^2$이다.

**3.** $\varphi a = \dfrac{225 + 196 - 169}{30} = \dfrac{42}{5}$, $\delta a = \dfrac{14 \cdot 15}{27} = \dfrac{70}{9}$, $\dfrac{a}{2} = \dfrac{15}{2}$이다. 모두 양수이므로 이것이 차례로 $B$에서 $F$, $D$, $M$까지의 거리이고, $\dfrac{15}{2} < \dfrac{70}{9} < \dfrac{42}{5}$이다.
:::

:::exercise[한 각이 다른 각의 두 배일 조건]
삼각형 $ABC$의 변의 길이를 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$, 각을 $\alpha = \angle_A(B, C)$, $\beta = \angle_B(C, A)$, $\gamma = \angle_C(A, B)$로 쓴다.
1. 모든 실수 $x$, $y$에서 $(\sin x)^2 - (\sin y)^2 = \sin(x + y)\sin(x - y)$임을 보여라.
2. $\gamma = 2\alpha$인 것은 정확히 $c^2 = a(a + b)$일 때임을 보여라.
3. $a = 9$, $b = 7$, $c = 12$인 삼각형이 있음을 확인하고, $\gamma = 2\alpha$임을 코사인을 셈하여 다시 확인하라.
:::

:::solution
**1.** [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (1), (2)에 의해
$$
\begin{aligned}
&\sin(x + y)\sin(x - y) \\
&\quad = (\sin x)^2(\cos y)^2 \\
&\qquad - (\cos x)^2(\sin y)^2
\end{aligned}
$$
이다. $(\cos y)^2 = 1 - (\sin y)^2$, $(\cos x)^2 = 1 - (\sin x)^2$을 넣으면([[cosine-and-sine|코사인과 사인]]의 (4)) $(\sin x)^2(\sin y)^2$이 지워지고 $(\sin x)^2 - (\sin y)^2$이 남는다.

**2.** [[law-of-sines|사인 법칙]]의 (2)에 의해 $a = k\sin\alpha$, $b = k\sin\beta$, $c = k\sin\gamma$인 양수 $k$가 있다. 따라서 $c^2 = a^2 + ab$인 것은 정확히
$$
(\sin\gamma)^2 - (\sin\alpha)^2 = \sin\alpha\sin\beta
$$
일 때이다. 1에 의해 왼쪽은 $\sin(\gamma + \alpha)\sin(\gamma - \alpha)$이다. 사인 법칙의 (4)에서처럼 $\sin(\gamma + \alpha) = \sin\beta > 0$이므로 이 조건은 $\sin(\gamma - \alpha) = \sin\alpha$와 같다.

$\gamma = 2\alpha$이면 $\gamma - \alpha = \alpha$이므로 조건이 성립한다.

거꾸로 $\sin(\gamma - \alpha) = \sin\alpha$라 하자. 1을 $x = \gamma - \alpha$, $y = \alpha$에 쓰면 $\sin\gamma\sin(\gamma - 2\alpha) = 0$이다. $0 < \gamma < \pi$이므로([[angle-sum-of-a-triangle|삼각형의 각의 합]]의 (5)) $\sin\gamma > 0$이고([[angle-in-the-plane|평면의 각]]의 (1)의 (i)), 따라서 $\sin(\gamma - 2\alpha) = 0$이다. [[periodicity-of-trigonometric-functions|삼각함수의 주기성]]의 (5)에 의해 $\gamma - 2\alpha$는 $\pi$의 정수배이다. $0 < \alpha < \pi$, $0 < \gamma < \pi$에서 $-2\pi < \gamma - 2\alpha < \pi$이므로 $\gamma - 2\alpha$는 $0$이거나 $-\pi$이다. $\gamma - 2\alpha = -\pi$이면 $\gamma - \alpha = \alpha - \pi$이고 $-\pi < \alpha - \pi < 0$이므로 $\sin(\gamma - \alpha) = -\sin(\pi - \alpha) < 0$이다(코사인과 사인의 (3)). 이것은 $\sin(\gamma - \alpha) = \sin\alpha > 0$과 어긋난다. 따라서 $\gamma = 2\alpha$이다.

**3.** 가장 긴 변의 길이 $12$가 $9 + 7 = 16$보다 작으므로 [[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (1)에 의해 그런 삼각형이 있다. $12^2 = 144 = 9 \cdot 16$이므로 2에 의해 $\gamma = 2\alpha$이다. [[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (1)로 셈하면
$$
\begin{aligned}
\cos\alpha &= \frac{49 + 144 - 81}{168} = \frac{2}{3}, \\
\cos\gamma &= \frac{81 + 49 - 144}{126} = -\frac{1}{9}
\end{aligned}
$$
이고, 삼각함수의 덧셈정리의 (3)에 의해 $\cos(2\alpha) = 2 \cdot \dfrac{4}{9} - 1 = -\dfrac{1}{9}$이다. $\cos\alpha > 0$에서 $\alpha$는 예각이고 $0 < 2\alpha < \pi$이므로, 평면의 각의 (1)의 (ii)에 의해 $\gamma = 2\alpha$이다.
:::

:::exercise[세 각과 두 변의 길이가 같은 두 삼각형]
1. 세 변의 길이가 $8$, $12$, $18$인 삼각형과 $12$, $18$, $27$인 삼각형이 있음을 확인하라. 두 삼각형은 닮았고, 두 변의 길이 $12$와 $18$을 함께 갖지만 합동이 아님을 보여라.
2. $k > 1$일 때 세 변의 길이가 $1$, $k$, $k^2$인 삼각형이 있는 것은 정확히 $k < \dfrac{1 + \sqrt{5}}{2}$일 때임을 보여라. 이때 이 삼각형과 닮음비가 $k$인 삼각형을 견주면 무엇을 알 수 있는가?
3. 1의 두 삼각형에 [[triangle-congruence|삼각형의 합동]]의 (3)을 쓸 수 없는 까닭을 말하라.
:::

:::solution
**1.** $18 < 8 + 12$이고 $27 < 12 + 18$이므로 [[triangle-from-given-parts|주어진 변과 각으로 삼각형 정하기]]의 (1)에 의해 두 삼각형이 모두 있다(가장 긴 변이 아닌 변의 부등식은 저절로 성립한다). $\dfrac{12}{8} = \dfrac{18}{12} = \dfrac{27}{18} = \dfrac{3}{2}$이므로 [[similar-triangles|삼각형의 닮음 조건]]의 (2)에 의해 두 삼각형은 닮았고 닮음비는 $\tfrac{3}{2}$이다. 같은 항목의 (1)에 의해 세 각도 같다. 두 변의 길이 $12$와 $18$이 두 삼각형에 모두 있지만, 합동이면 가장 긴 변의 길이가 같아야 하므로([[triangle-congruence|삼각형의 합동]]의 (1)) $18 \ne 27$인 두 삼각형은 꼭짓점을 어떤 차례로 적어도 합동이 아니다.

**2.** $1 < k < k^2$이므로 세 부등식 가운데 저절로 성립하지 않는 것은 $k^2 < 1 + k$뿐이다. 이것은 $\bigl(k - \tfrac{1}{2}\bigr)^2 < \tfrac{5}{4}$와 같고, $k > 1$이므로 $k < \dfrac{1 + \sqrt{5}}{2}$와 같다.

이때 닮음비가 $k$인 삼각형의 변의 길이는 $k$, $k^2$, $k^3$이다. 두 삼각형은 세 각이 같고 두 변의 길이 $k$, $k^2$을 함께 갖지만, 가장 긴 변의 길이가 $k^2$과 $k^3$으로 다르므로 합동이 아니다. 1은 $k = \tfrac{3}{2}$인 경우를 $8$배 한 것이다.

**3.** 길이가 $12$와 $18$인 두 변의 끼인각은, 첫 삼각형에서는 길이가 $8$인 변의 맞은편 각이고 둘째 삼각형에서는 길이가 $27$인 변의 맞은편 각이다. 첫 삼각형에서 그것은 가장 작은 각이고 둘째 삼각형에서는 가장 큰 각이다([[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (6)). 두 삼각형은 닮았으므로 세 각이 같은데, 가장 작은 각과 가장 큰 각은 같지 않다. 곧 끼인각이 같다는 조건이 성립하지 않는다. 합동의 조건에서는 대응하는 자리에 있는 변과 각을 견주어야 한다.
:::
