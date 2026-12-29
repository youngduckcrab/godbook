---
written_by: Claude
status: reviewed
sources:
  - ref: petrunin-euclidean-plane
    loc: "8 Triangle geometry, B Altitudes and orthocenter, 8.4 Exercise, p.59 — 문제 '수심과 두 꼭짓점이 이루는 세 삼각형의 외심'의 배경이 되는 관계(수심과 두 꼭짓점이 이루는 삼각형의 수심이 나머지 꼭짓점이다)가 이 연습문제이다"
added: 2026-12-29
---

:::exercise[세 변이 10, 17, 21 인 삼각형의 중심들]
$A = 6 + 8i$, $B = 0$, $C = 21$이라 하자.
1. 세 변의 길이와 넓이 $S$, 외심 $O$와 외접원의 반지름 $R$을 구하라.
2. 수심 $H$를 구하라. $H$는 삼각형의 안쪽에 있는가?
3. 내심 $I$와 내접원의 반지름 $r$을 구하고, $|O - I|^2 = R^2 - 2Rr$을 직접 확인하라.
4. 구점원의 중심 $N$을 구하고, $|N - I| = \frac{R}{2} - r$을 직접 확인하라.
:::

:::solution
**1.** $a = |B - C| = 21$, $b = |15 - 8i| = 17$, $c = |6 + 8i| = 10$이고, $S = \frac{1}{2} \cdot 21 \cdot 8 = 84$이다. [[circumcircle-of-a-triangle|삼각형의 외접원]]의 (2)에 의해
$$
R = \frac{21 \cdot 17 \cdot 10}{4 \cdot 84} = \frac{85}{8}
$$
이다. $O$는 $B$와 $C$의 수직이등분선 위에 있으므로 $O = \frac{21}{2} + yi$ ($y$는 실수)이고, $|O - B| = |O - A|$에서
$$
\begin{aligned}
\tfrac{441}{4} + y^2 &= \tfrac{81}{4} + (8 - y)^2, \\
16y &= -26
\end{aligned}
$$
이다. 따라서 $O = \frac{21}{2} - \frac{13}{8}i$이다. 실제로 $\frac{441}{4} + \frac{169}{64} = \frac{7225}{64} = R^2$이다.

**2.** [[euler-line|무게중심과 수심, 오일러 직선]]의 $H = A + B + C - 2O$에서
$$
\begin{aligned}
H &= 27 + 8i - 21 + \tfrac{13}{4}i \\
&= 6 + \tfrac{45}{4}i
\end{aligned}
$$
이다. $17^2 + 10^2 = 389 < 441 = 21^2$이므로 $A$에서의 각은 둔각이고([[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (2)), 무게중심과 수심, 오일러 직선의 (4)의 (i)에 의해 $H$는 안쪽에 있지 않다. $H$는 $A$의 바로 위에 있다.

**3.** [[incircle-and-excircles|내접원과 방접원]]의 (1)과 (3)에 의해
$$
\begin{aligned}
I &= \frac{21(6 + 8i) + 17 \cdot 0 + 10 \cdot 21}{48} \\
&= 7 + \tfrac{7}{2}i, \\
r &= \frac{84}{24} = \frac{7}{2}
\end{aligned}
$$
이다. $O - I = \frac{7}{2} - \frac{41}{8}i$이므로 $|O - I|^2 = \frac{784 + 1681}{64} = \frac{2465}{64}$이고, $R^2 - 2Rr = \frac{7225}{64} - \frac{4760}{64} = \frac{2465}{64}$이다.

**4.** [[nine-point-circle|구점원]]의 (1)에 의해
$$
N = \frac{O + H}{2} = \frac{33}{4} + \frac{77}{16}i
$$
이다. $N - I = \frac{5}{4} + \frac{21}{16}i = \frac{20 + 21i}{16}$이고 $20^2 + 21^2 = 29^2$이므로 $|N - I| = \frac{29}{16}$이다. 한편 $\frac{R}{2} - r = \frac{85}{16} - \frac{56}{16} = \frac{29}{16}$이다.
:::

:::exercise[네 원의 반지름으로 직각 알아보기]
삼각형 $ABC$의 내접원과 $A$, $B$, $C$의 맞은편 방접원의 반지름을 $r$, $r_A$, $r_B$, $r_C$라 하자.
1. $s(s - a) - (s - b)(s - c) = \frac{1}{2}(b^2 + c^2 - a^2)$임을 보여라. $s$는 반둘레이다.
2. $A$에서의 각이 직각인 것은 정확히 $r_A = r + r_B + r_C$일 때임을 보여라.
3. 세 변이 $a = 13$, $b = 5$, $c = 12$인 삼각형에서 네 반지름을 구하고 2의 식을 확인하라.
:::

:::solution
**1.** $s(s - a) = \frac{1}{4}(b + c + a)(b + c - a) = \frac{1}{4}\bigl((b + c)^2 - a^2\bigr)$이고
$$
\begin{aligned}
&(s - b)(s - c) \\
&\quad = \tfrac{1}{4}(a + c - b)(a + b - c) \\
&\quad = \tfrac{1}{4}\bigl(a^2 - (b - c)^2\bigr)
\end{aligned}
$$
이다. $(b + c)^2 + (b - c)^2 = 2b^2 + 2c^2$이므로 둘의 차는 $\frac{1}{4}(2b^2 + 2c^2 - 2a^2)$이다.

**2.** $S$를 넓이라 하면 [[incircle-and-excircles|내접원과 방접원]]의 (3)에 의해
$$
\begin{aligned}
r_A - r &= \frac{S}{s - a} - \frac{S}{s} \\
&= \frac{aS}{s(s - a)}, \\
r_B + r_C &= \frac{S}{s - b} + \frac{S}{s - c} \\
&= \frac{aS}{(s - b)(s - c)}
\end{aligned}
$$
이다. 둘째 줄에서 $(s - b) + (s - c) = a$를 썼다. $aS > 0$이고 두 분모는 양수이므로, 두 값이 같은 것은 정확히 $s(s - a) = (s - b)(s - c)$일 때이다. 1에 의해 이것은 $b^2 + c^2 = a^2$과 같고, [[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (2)에 의해 $A$에서의 각이 직각이라는 것과 같다.

**3.** $5^2 + 12^2 = 13^2$이므로 $A$에서의 각이 직각이고 $S = 30$, $s = 15$이다. 네 반지름은
$$
\begin{gathered}
r = \tfrac{30}{15} = 2, \quad r_A = \tfrac{30}{2} = 15, \\
r_B = \tfrac{30}{10} = 3, \quad r_C = \tfrac{30}{3} = 10
\end{gathered}
$$
이고 $2 + 3 + 10 = 15$이다.
:::

:::exercise[한 각이 120°인 삼각형의 나폴레옹 정삼각형]
삼각형 $ABC$에서 $A$에서의 각이 $\frac{2\pi}{3}$이고 $b = |C - A|$, $c = |A - B|$라 하자.
1. [[napoleon-theorem|나폴레옹 정리]]의 (1)의 정삼각형의 한 변의 길이가 $\dfrac{b + c}{\sqrt{3}}$임을 보여라.
2. 나폴레옹 정리의 (2)의 세 점 사이의 거리의 제곱을 $b$, $c$로 나타내라.
3. $b = 3$, $c = 5$일 때 두 정삼각형의 한 변의 길이를 구하고, 넓이의 차가 삼각형 $ABC$의 넓이와 같은지 확인하라.
:::

:::solution
$x = \frac{\pi}{3}$이면 $\cos x = \frac{1}{2}$, $\sin x = \frac{\sqrt{3}}{2}$이므로([[trigonometric-values-and-pi-estimates|삼각함수의 값과 π 의 어림]]의 (2)), 배각 공식([[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3))에 의해 $\cos\frac{2\pi}{3} = -\frac{1}{2}$이고 $\sin\frac{2\pi}{3} = \frac{\sqrt{3}}{2}$이다. 따라서 [[law-of-cosines|피타고라스 정리와 코사인 법칙]]의 (1)과 [[law-of-sines|사인 법칙]]의 (1)에 의해
$$
\begin{gathered}
a^2 = b^2 + c^2 + bc, \\
S = \frac{\sqrt{3}}{4}bc
\end{gathered}
$$
이다. $a = |B - C|$이고 $S$는 넓이이다. 그러면
$$
\begin{gathered}
\frac{a^2 + b^2 + c^2}{6} = \frac{2b^2 + 2c^2 + bc}{6}, \\
\frac{2S}{\sqrt{3}} = \frac{bc}{2}
\end{gathered}
$$
이다.

**1.** 나폴레옹 정리의 (1)에 의해 한 변의 제곱은 두 값의 합
$$
\frac{2b^2 + 2c^2 + 4bc}{6} = \frac{(b + c)^2}{3}
$$
이므로 한 변은 $\dfrac{b + c}{\sqrt{3}}$이다.

**2.** 나폴레옹 정리의 (2)에 의해 두 값의 차
$$
\frac{2b^2 + 2c^2 - 2bc}{6} = \frac{b^2 - bc + c^2}{3}
$$
이다.

**3.** 바깥쪽은 $\frac{8}{\sqrt{3}}$, 안쪽은 $\sqrt{\frac{9 - 15 + 25}{3}} = \sqrt{\frac{19}{3}}$이다. 정삼각형의 넓이는 한 변의 제곱에 $\frac{\sqrt{3}}{4}$을 곱한 것이므로([[herons-formula|헤론의 공식]]의 (3)) 넓이의 차는
$$
\frac{\sqrt{3}}{4}\Bigl(\frac{64}{3} - \frac{19}{3}\Bigr) = \frac{15\sqrt{3}}{4}
$$
이다. 이것은 $S = \frac{\sqrt{3}}{4} \cdot 15$와 같고, 나폴레옹 정리의 (4)와 맞는다.
:::

:::exercise[수심과 두 꼭짓점이 이루는 세 삼각형의 외심]
$ABC$가 직각이 없는 삼각형이고 $O$가 외심, $H$가 수심, $N$이 구점원의 중심이라 하자. 삼각형 $HBC$, $HCA$, $HAB$의 외심을 차례로 $O_A$, $O_B$, $O_C$라 하자.
1. $O_A = 2N - A$이고 $O_B = 2N - B$, $O_C = 2N - C$임을 보여라.
2. $O_AO_BO_C$가 $ABC$와 합동인 삼각형임을 보이고, 그 외심과 수심을 구하라.
3. $ABC$와 $O_AO_BO_C$의 구점원이 같음을 보여라.
:::

:::solution
**1.** [[euler-line|무게중심과 수심, 오일러 직선]]의 (6)에 의해 $HBC$는 삼각형이고 $O_A = B + C - O$이다. [[nine-point-circle|구점원]]의 (1)에 의해 $2N = A + B + C - O$이므로 $O_A = 2N - A$이다. 나머지 둘은 글자를 바꾸면 된다.

**2.** $f(Z) = 2N - Z$는 $N$을 중심으로 하고 배율이 $-1$인 중심 닮음이다. [[similarity-of-the-plane|평면의 닮음사상]]의 (7)의 (i)에 의해 $f$는 닮음비가 $1$인 닮음사상, 곧 등거리사상이다. 1에 의해 $f$는 $A$, $B$, $C$를 $O_A$, $O_B$, $O_C$로 옮기므로 $O_AO_BO_C$는 $ABC$와 합동인 삼각형이다([[triangle-congruence|삼각형의 합동]]의 (1)).

무게중심과 수심, 오일러 직선의 (8)에 의해 $O_AO_BO_C$의 외심은 $f(O)$, 수심은 $f(H)$이다. $N = \frac{O + H}{2}$이므로 $f(O) = H$이고 $f(H) = O$이다. 곧 외심은 $H$이고 수심은 $O$이다.

**3.** 구점원의 (1)에 의해 $O_AO_BO_C$의 구점원의 중심은 외심과 수심의 중점 $\frac{H + O}{2} = N$이다. 두 삼각형이 합동이므로 외접원의 반지름이 같고, 구점원의 반지름은 그 절반이므로 역시 같다. 중심과 반지름이 같으므로 두 구점원은 같다.
:::

:::exercise[수심에서 꼭짓점과 수선의 발까지]
$ABC$가 삼각형이고 $a = |B - C|$, $b = |C - A|$, $c = |A - B|$라 하자. $O$는 외심, $R$은 외접원의 반지름, $H$는 수심이고, $F_A$, $F_B$, $F_C$는 $A$, $B$, $C$에서 맞은편 변을 품는 직선에 내린 수선의 발이다.
1. 다음을 보여라.
   $$
   \begin{aligned}
   &\operatorname{dot}(A - H, F_A - H) \\
   &\quad = \tfrac{1}{2}\bigl(|O - H|^2 - R^2\bigr)
   \end{aligned}
   $$
2. 다음을 보여라.
   $$
   \begin{aligned}
   &|A - H|\,|F_A - H| \\
   &\ = |B - H|\,|F_B - H| \\
   &\ = |C - H|\,|F_C - H| \\
   &\ = \Bigl|4R^2 - \frac{a^2 + b^2 + c^2}{2}\Bigr|
   \end{aligned}
   $$
3. $A = 6 + 8i$, $B = 0$, $C = 21$에서 2의 값을 두 가지 방법으로 구하라.
:::

:::solution
**1.** $M$을 $B$와 $C$의 중점이라 하고 $v = M - O$로 두자. $O$는 $B$와 $C$의 수직이등분선 위에 있으므로 $\operatorname{dot}(v, C - B) = 0$이다. $F_A$와 $M$은 모두 직선 $BC$ 위에 있으므로 $F_A - M$은 $C - B$의 실수배이고 $\operatorname{dot}(v, F_A - M) = 0$이다.

[[euler-line|무게중심과 수심, 오일러 직선]]의 (2)에 의해 $H - A = 2v$이다. $w = A - O$로 두면 $H - O = w + 2v$이고 $M - H = v - (w + 2v) = -w - v$이다. 따라서
$$
\begin{aligned}
&\operatorname{dot}(A - H, F_A - H) \\
&\quad = -2\operatorname{dot}(v, M - H) \\
&\quad = 2\operatorname{dot}(v, w) + 2|v|^2
\end{aligned}
$$
이다. 한편 $|w| = R$이므로 [[plane-dot-and-cross|내적 꼴과 행렬식 꼴]]의 (6)에 의해
$$
\begin{aligned}
&|O - H|^2 - R^2 = |w + 2v|^2 - R^2 \\
&\quad = 4\operatorname{dot}(v, w) + 4|v|^2
\end{aligned}
$$
이고, 이것은 앞의 값의 두 배이다.

**2.** $A$, $H$, $F_A$는 모두 $A$에서의 높이선 위에 있으므로 $A - H$와 $F_A - H$는 한 직선의 방향의 실수배이다. 따라서 $\operatorname{crs}(A - H, F_A - H) = 0$이고, 내적 꼴과 행렬식 꼴의 (3)에 의해 $|A - H|\,|F_A - H|$는 1의 값의 절댓값이다. 1의 오른쪽은 꼭짓점의 이름을 바꾸어도 같으므로 $B$와 $C$에서도 같은 값을 얻는다. 무게중심과 수심, 오일러 직선의 (7)에 의해 $|O - H|^2 = 9R^2 - (a^2 + b^2 + c^2)$이므로 1의 오른쪽은
$$
4R^2 - \frac{a^2 + b^2 + c^2}{2}
$$
이다.

**3.** 문제 '세 변이 10, 17, 21 인 삼각형의 중심들'에서 $R = \frac{85}{8}$, $H = 6 + \frac{45}{4}i$이다. $F_A = 6$이므로 거리로 셈하면 $|A - H| = \frac{13}{4}$, $|F_A - H| = \frac{45}{4}$이고 곱은 $\frac{585}{16}$이다. 식으로 셈하면 $4R^2 = \frac{7225}{16}$이고 $\frac{1}{2}(441 + 289 + 100) = 415 = \frac{6640}{16}$이므로 차는 $\frac{585}{16}$이다.
:::

:::exercise[외접원과 내접원의 반지름이 같은 두 삼각형]
삼각형 $T_1$의 세 변의 길이를 $8\sqrt{2}$, $12\sqrt{2}$, $12\sqrt{2}$, 삼각형 $T_2$의 세 변의 길이를 $8\sqrt{5}$, $6\sqrt{5}$, $6\sqrt{5}$라 하자.
1. 두 삼각형의 외접원의 반지름과 내접원의 반지름이 저마다 같음을 보여라. 두 삼각형은 합동인가?
2. 두 삼각형에서 외심과 내심의 거리, 구점원의 중심과 내심의 거리를 구하라.
3. 외접원의 반지름이 $R$, 내접원의 반지름이 $r$이고 $R = 2r$이면, 이 두 수가 삼각형을 합동을 빼고 하나로 정하는가?
:::

:::solution
**1.** 밑변이 $a$이고 다른 두 변이 $b$인 이등변삼각형의 넓이는 $\frac{a}{4}\sqrt{4b^2 - a^2}$이다([[herons-formula|헤론의 공식]]의 (3)).

- $T_1$: 넓이는 $2\sqrt{2} \cdot \sqrt{1152 - 128} = 64\sqrt{2}$이고 반둘레는 $16\sqrt{2}$이다. 세 변의 곱은 $8 \cdot 12 \cdot 12 \cdot 2\sqrt{2} = 2304\sqrt{2}$이다.
- $T_2$: 넓이는 $2\sqrt{5} \cdot \sqrt{720 - 320} = 40\sqrt{5}$이고 반둘레는 $10\sqrt{5}$이다. 세 변의 곱은 $8 \cdot 6 \cdot 6 \cdot 5\sqrt{5} = 1440\sqrt{5}$이다.

[[circumcircle-of-a-triangle|삼각형의 외접원]]의 (2)와 [[incircle-and-excircles|내접원과 방접원]]의 (3)에 의해
$$
\begin{gathered}
\frac{2304\sqrt{2}}{4 \cdot 64\sqrt{2}} = 9 = \frac{1440\sqrt{5}}{4 \cdot 40\sqrt{5}}, \\
\frac{64\sqrt{2}}{16\sqrt{2}} = 4 = \frac{40\sqrt{5}}{10\sqrt{5}}
\end{gathered}
$$
이므로 두 삼각형 모두 $R = 9$, $r = 4$이다. 변의 길이의 제곱은 $T_1$에서 $128$, $288$, $288$이고 $T_2$에서 $320$, $180$, $180$이므로, 꼭짓점을 어떤 차례로 적어도 두 삼각형은 합동이 아니다.

**2.** [[feuerbach-theorem|포이어바흐 정리]]의 (2)에 의해 외심과 내심의 거리의 제곱은 $81 - 72 = 9$이므로 거리는 $3$이다. 같은 항목의 (3)에 의해 구점원의 중심과 내심의 거리는 $\frac{9}{2} - 4 = \frac{1}{2}$이다. 두 거리는 $R$과 $r$만으로 정해지므로 두 삼각형에서 같다.

**3.** 그렇다. 포이어바흐 정리의 (2)에 의해 $R = 2r$인 삼각형은 정삼각형이다. 한 변을 $a$라 하면 넓이는 $\frac{\sqrt{3}}{4}a^2$이고
$$
R = \frac{a^3}{\sqrt{3}\,a^2} = \frac{a}{\sqrt{3}}
$$
이므로 $a = \sqrt{3}R$이다. 세 변의 길이가 $R$로 정해지므로 그런 삼각형은 모두 합동이다([[triangle-congruence|삼각형의 합동]]의 (2)).
:::

:::exercise[심슨 직선과 평행한 현]
$A$, $B$, $C$가 $\mathbb{T}$의 서로 다른 세 점이고 $\operatorname{sa}(A, B, C) > 0$이라 하자. $P$는 $A$, $B$, $C$와 다른 $\mathbb{T}$의 점이고 $U = -\dfrac{BC}{P}$이며, $U \ne P$이고 $U \ne A$라 하자. $BC$는 두 복소수의 곱이다.
1. 직선 $PU$가 직선 $BC$에 수직임을 보여라.
2. $P$에서 직선 $BC$, $CA$에 내린 수선의 발을 $X_A$, $X_B$라 할 때 다음을 보여라.
   $$
   X_A - X_B = \frac{(B - A)(P - C)}{2P}
   $$
3. $P$의 심슨 직선이 직선 $AU$와 평행함을 보여라.
4. $A = 1$, $B = i$, $C = -1$, $P = -i$일 때 $U$와 심슨 직선을 구하라.
:::

:::solution
$z$, $w$가 $\mathbb{T}$의 서로 다른 점이면 직선 $zw$의 방향수는 $-zw$이다([[circumcircle-of-a-triangle|삼각형의 외접원]]의 (6)). $|U| = 1$이므로 $U$도 $\mathbb{T}$의 점이다.

**1.** 직선 $PU$의 방향수는 $-PU = BC$이고 직선 $BC$의 방향수는 $-BC$이다. 한 수가 다른 수의 $-1$배이므로 두 직선은 수직이다([[perpendicular-lines-and-feet|수직과 수선의 발]]의 (1)의 (i)).

**2.** $\overline{P} = \frac{1}{P}$이므로 삼각형의 외접원의 (6)에 의해
$$
\begin{aligned}
X_A &= \tfrac{1}{2}\Bigl(B + C + P - \frac{BC}{P}\Bigr), \\
X_B &= \tfrac{1}{2}\Bigl(C + A + P - \frac{CA}{P}\Bigr)
\end{aligned}
$$
이다. 빼면
$$
\begin{aligned}
X_A - X_B &= \tfrac{1}{2}(B - A)\Bigl(1 - \frac{C}{P}\Bigr) \\
&= \frac{(B - A)(P - C)}{2P}
\end{aligned}
$$
이다.

**3.** $B \ne A$이고 $P \ne C$이므로 $X_A \ne X_B$이고, $P$의 심슨 직선은 직선 $X_AX_B$이다([[simson-line|심슨 직선]]의 (2)). $d = \dfrac{(B - A)(P - C)}{P}$는 그 방향이다. 직선 $AB$와 $PC$의 방향수가 $-AB$와 $-PC$이므로 $\overline{B - A} = -\dfrac{B - A}{AB}$, $\overline{P - C} = -\dfrac{P - C}{PC}$이고, $\overline{\bigl(\frac{1}{P}\bigr)} = P$이다. 따라서
$$
\begin{aligned}
\overline{d} &= \frac{(B - A)(P - C)}{AB \cdot PC} \cdot P \\
&= \frac{(B - A)(P - C)}{ABC}
\end{aligned}
$$
이고 심슨 직선의 방향수는 $\dfrac{d}{\overline{d}} = \dfrac{ABC}{P}$이다. 여기서 $ABC$는 세 수의 곱이다. 직선 $AU$의 방향수도 $-AU = \dfrac{ABC}{P}$이다. 방향수가 같으므로 두 직선은 평행하다([[parallel-lines-and-transversals|평행선과 엇각]]).

**4.** $\operatorname{sa}(1, i, -1) = 1 > 0$이다. $BC = -i$이므로 $U = -\dfrac{-i}{-i} = -1 = C$이다. 직선 $AU$는 실수축이고, 3에 의해 심슨 직선은 실수축과 평행하다. $P = -i$에서 직선 $CA$, 곧 실수축에 내린 수선의 발은 $0$이고 심슨 직선은 이 점을 지나므로, 심슨 직선은 실수축이다. 외심은 $0$이어서 $P = 2 \cdot 0 - B$이고, 이 결과는 심슨 직선의 (4)와 맞는다.
:::
