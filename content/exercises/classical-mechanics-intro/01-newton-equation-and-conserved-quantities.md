---
written_by: Claude
status: reviewed
sources:
  - ref: krishnaswami-senapati-three-body
    loc: "Section 4 의 라그랑주 해, 식 (12)–(13) (p.6) — 문제 '정삼각형을 이루고 도는 세 질점'의 앞부분과 같은 계산(정삼각형의 꼭짓점에 있는 세 질점이 받는 힘이 질량중심을 향하고 거리에 비례한다)"
  - ref: brauner-analytical-mechanics
    loc: "Problem 2.2 (p.55–56) — 문제 '저항을 받는 두 질점의 상대 운동'과 같은 물음(외부의 힘을 더해도 상대 운동이 질량중심의 운동과 갈라지는가). 더하는 힘이 다르다"
added: 2026-12-30
---

:::exercise[세 질점의 운동량, 각운동량, 운동에너지]
질량이 $m_1 = 1$, $m_2 = 2$, $m_3 = 3$인 세 질점의 자리와 속도가 한 시각에
$$
\begin{aligned}
a_1 &= (6, 0, 0), & b_1 &= (0, 1, 1), \\
a_2 &= (0, 3, 0), & b_2 &= (1, -2, 0), \\
a_3 &= (0, 0, 2), & b_3 &= (0, 1, 1)
\end{aligned}
$$
이다. $a = a_1 \frown a_2 \frown a_3$, $b = b_1 \frown b_2 \frown b_3$이라 하자.

1. 운동량 $\mathbf{P}(b)$, 질량중심 $\mathbf{c}(a)$, 원점에 대한 각운동량 $\mathbf{L}(a, b)$, 질량중심에 대한 각운동량 $\boldsymbol{\Lambda}(a, b)$를 구하라.
2. 운동에너지를 질량중심의 몫과 질량중심에 대한 몫으로 나누어라.
3. 어떤 점 $p \in \mathbb{R}^3$을 기준점으로 잡아도 $p$에 대한 각운동량이 $0$이 되지 않음을 보여라.
:::

:::solution
**1.** 총질량은 $m = 6$이다. [[momentum-and-center-of-mass|운동량과 질량중심]]의 정의에 넣으면
$$
\begin{aligned}
\mathbf{P}(b) &= (0, 1, 1) + (2, -4, 0) \\
&\quad + (0, 3, 3) \\
&= (2, 0, 4), \\
\mathbf{c}(a) &= \tfrac{1}{6}(6, 6, 6) = (1, 1, 1)
\end{aligned}
$$
이다. [[cross-product|외적]]을 하나씩 계산하면
$$
\begin{aligned}
a_1 \times b_1 &= (0, -6, 6), \\
a_2 \times b_2 &= (0, 0, -3), \\
a_3 \times b_3 &= (-2, 0, 0)
\end{aligned}
$$
이므로
$$
\begin{aligned}
\mathbf{L}(a, b) &= (0, -6, 6) + 2(0, 0, -3) \\
&\quad + 3(-2, 0, 0) \\
&= (-6, -6, 0)
\end{aligned}
$$
이다. $\mathbf{v}(b) = \frac{1}{6}\mathbf{P}(b)$이므로 $m\,\mathbf{c}(a) \times \mathbf{v}(b) = \mathbf{c}(a) \times \mathbf{P}(b)$이고, 이것은 $(1, 1, 1) \times (2, 0, 4) = (4, -2, -2)$이다. [[angular-momentum-of-a-system|질점계의 각운동량]]의 (2)에 의해
$$
\begin{aligned}
\boldsymbol{\Lambda}(a, b) &= (-6, -6, 0) \\
&\quad - (4, -2, -2) \\
&= (-10, -4, 2)
\end{aligned}
$$
이다.

**2.** 전체 운동에너지는
$$
\tfrac{1}{2}(1 \cdot 2 + 2 \cdot 5 + 3 \cdot 2) = 9
$$
이다. 질량중심의 몫은
$$
\begin{aligned}
\tfrac{1}{2} \cdot 6\,\lVert \mathbf{v}(b) \rVert^2 &= \tfrac{1}{12}\lVert \mathbf{P}(b) \rVert^2 \\
&= \tfrac{20}{12} = \tfrac{5}{3}
\end{aligned}
$$
이다. 운동량과 질량중심의 (3)의 (ii)를 $u_i = b_i$, $p = 0$에 쓰고 $\frac{1}{2}$을 곱하면 질량중심에 대한 몫은 $9 - \frac{5}{3} = \frac{22}{3}$이다.

직접 확인하면 $b_1 - \mathbf{v}(b) = b_3 - \mathbf{v}(b) = \frac{1}{3}(-1, 3, 1)$이고 $b_2 - \mathbf{v}(b) = \frac{1}{3}(2, -6, -2)$이므로
$$
\begin{aligned}
&\tfrac{1}{2}\bigl(1 \cdot \tfrac{11}{9} + 2 \cdot \tfrac{44}{9} + 3 \cdot \tfrac{11}{9}\bigr) \\
&\quad = \tfrac{1}{2} \cdot \tfrac{132}{9} = \tfrac{22}{3}
\end{aligned}
$$
으로 같다.

**3.** 질점계의 각운동량의 (3)에 의해 $p$에 대한 각운동량은 $\mathbf{L}(a, b) - p \times \mathbf{P}(b)$이다. 외적의 (3)에 의해 $p \times \mathbf{P}(b)$는 $\mathbf{P}(b)$와 직교하므로, 이 각운동량과 $\mathbf{P}(b)$의 내적은 $p$와 관계없이
$$
\begin{aligned}
&\langle \mathbf{L}(a, b), \mathbf{P}(b) \rangle \\
&\quad = -6 \cdot 2 - 6 \cdot 0 + 0 \cdot 4 \\
&\quad = -12
\end{aligned}
$$
이다. $0$과의 내적은 $0$이므로 $p$에 대한 각운동량은 $0$이 아니다.
:::

:::exercise[한 축만 다른 이차 퍼텐셜에서의 각운동량]
질량이 $1$인 질점 하나가 $Q = \mathbb{R}^3$에서 퍼텐셜 에너지
$$
W(a) = \tfrac{1}{2}(a_1^2 + a_2^2 + 4a_3^2)
$$
를 갖는다. 여기서 $a_1$, $a_2$, $a_3$은 $a \in \mathbb{R}^3$의 성분이다. 운동 $y$의 각운동량을 $L = y \times y'$으로 쓴다.

1. $L'$을 $y$의 성분으로 나타내어라.
2. $u \in \mathbb{R}^3$이라 하자. 모든 운동에서 $\langle u, L \rangle$이 상수인 것은 정확히 $u$가 $e_3$의 실수배일 때임을 보여라.
3. $y(t) = (\cos t, 0, \cos(2t))$가 운동임을 보이고, 이 운동에서 $L(0)$과 $L(\pi/2)$를 구하라.
:::

:::solution
**1.** 힘은 $F(a, b) = -\operatorname{grad} W(a) = (-a_1, -a_2, -4a_3)$이다. [[angular-momentum-of-a-system|질점계의 각운동량]]의 (1)을 질점 하나에 쓰면
$$
\begin{aligned}
L' &= y \times (-y_1, -y_2, -4y_3) \\
&= (-4y_2y_3 + y_3y_2, \\
&\qquad -y_3y_1 + 4y_1y_3, \\
&\qquad -y_1y_2 + y_2y_1) \\
&= (-3y_2y_3,\ 3y_1y_3,\ 0)
\end{aligned}
$$
이다.

**2.** $u = \alpha e_3$이면 1에 의해 $\langle u, L \rangle' = \alpha L_3' = 0$이다. 운동은 구간에서 정의되므로 [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $\langle u, L \rangle$은 상수이다.

거꾸로 모든 운동에서 $\langle u, L \rangle$이 상수라 하자. [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 (2)에 의해 $0$에서의 처음 자리가 $(1, 0, 1)$인 운동이 있다. 그 운동에서 $L'(0) = (0, 3, 0)$이므로 $0 = \langle u, L'(0) \rangle = 3u_2$이고 $u_2 = 0$이다. 처음 자리가 $(0, 1, 1)$인 운동에서는 $L'(0) = (-3, 0, 0)$이므로 $u_1 = 0$이다. 따라서 $u = u_3e_3$이다.

**3.** [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)과 [[chain-rule|연쇄 법칙]]의 (2)로 두 번 미분하면
$$
y''(t) = (-\cos t,\ 0,\ -4\cos(2t))
$$
이고, 이것은 $F(y(t), y'(t))$와 같다. 따라서 $y$는 운동이다. $y_2 = 0$이므로 $L$은 $e_2$의 실수배이고
$$
\begin{aligned}
L_2(t) &= y_3(t)y_1'(t) - y_1(t)y_3'(t) \\
&= -\cos(2t)\sin t \\
&\quad + 2\cos t\sin(2t)
\end{aligned}
$$
이다. $L(0) = 0$이고, $\cos(\pi/2) = 0$, $\sin(\pi/2) = 1$, $\cos\pi = -1$을 넣으면 $L_2(\pi/2) = 1$이므로 $L(\pi/2) = e_2$이다.

이 운동은 $e_1$과 $e_3$이 생성하는 평면을 벗어나지 않는다. $L$의 방향이 그 평면에 수직인 직선에 머물러도 크기까지 상수인 것은 아니다. $W$는 $e_3$을 축으로 하는 회전에만 불변이고, 질점계의 각운동량의 (5)의 (i)이 주는 보존량은 $L_3$ 하나이다.
:::

:::exercise[수직인 두 가지 힘을 받고 정지에서 출발한 질점]
질량이 $1$인 질점 하나가 $Q = \mathbb{R}^3$에서 힘 $F(a, b) = e_1 + b \times e_3$을 받는다. $y : J \to \mathbb{R}^3$은 $0$에서의 처음 상태가 $0 \frown 0$인 최대 해이다.

1. $W(a) = -a_1$, $G(a, b) = b \times e_3$으로 두면 [[energy-conservation-in-a-potential|퍼텐셜 에너지와 에너지 보존]]의 조건 (가)가 성립함을 보이고, 모든 $t \in J$에서 $y_1 = \frac{1}{2}\lVert y' \rVert^2$임을 보여라.
2. 해의 식을 구하지 않고, 모든 $t \in J$에서 $0 \le y_1(t) \le 2$임을 보여라.
3. $J = \mathbb{R}$이고 $y(t) = (1 - \cos t,\ \sin t - t,\ 0)$임을 보여라.
4. 같은 항목의 (3)으로 $J = \mathbb{R}$을 얻을 수 있는가?
:::

:::solution
**1.** $\operatorname{grad} W(a) = -e_1$이므로 $F(a, b) = -\operatorname{grad} W(a) + G(a, b)$이다. [[cross-product|외적]]의 (3)에 의해 $\langle b \times e_3, b \rangle = 0$이므로 (가)가 성립한다. 퍼텐셜 에너지와 에너지 보존의 (1)의 (i)에 의해 $\frac{1}{2}\lVert y' \rVert^2 - y_1$은 상수이고, $t = 0$에서의 값이 $0$이다.

**2.** $b \times e_3 = (b_2, -b_1, 0)$이므로 운동방정식의 성분은
$$
\begin{aligned}
y_1'' &= 1 + y_2', \\
y_2'' &= -y_1', \\
y_3'' &= 0
\end{aligned}
$$
이다. 둘째 식에서 $(y_2' + y_1)' = 0$이고 $t = 0$에서의 값이 $0$이므로, [[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)에 의해 $y_2' = -y_1$이다. 1과 함께 쓰면
$$
y_1 = \tfrac{1}{2}\lVert y' \rVert^2 \ge \tfrac{1}{2}(y_2')^2 = \tfrac{1}{2}y_1^2
$$
이다. 곧 $y_1(2 - y_1) \ge 0$이므로 $0 \le y_1 \le 2$이다.

**3.** 적힌 곡선을 $z : \mathbb{R} \to \mathbb{R}^3$이라 하자. [[derivatives-of-cosine-and-sine|코사인과 사인의 도함수]]의 (1)에 의해
$$
\begin{aligned}
z'(t) &= (\sin t,\ \cos t - 1,\ 0), \\
z''(t) &= (\cos t,\ -\sin t,\ 0)
\end{aligned}
$$
이고
$$
\begin{aligned}
&e_1 + z'(t) \times e_3 \\
&\quad = (1 + \cos t - 1,\ -\sin t,\ 0) \\
&\quad = z''(t)
\end{aligned}
$$
이다. $z(0) = z'(0) = 0$이므로 $z$는 처음 상태가 $0 \frown 0$인 $\mathbb{R}$ 위의 해이다. [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 (2)에 의해 $\mathbb{R} \subseteq J$이고 $z = y$이다. 2의 두 한계는 이 식에서 $t = 0$과 $t = \pi$일 때 값으로 나타난다.

**4.** 얻을 수 없다. (3)은 $W$가 아래로 유계라고 가정하는데 $W(a) = -a_1$은 아래로 유계가 아니다.

힘 $e_1$은 $e_1$ 방향으로 밀지만 질점은 그 방향으로 $2$보다 멀리 가지 못하고, $2\pi$마다 $-e_2$ 방향으로 $2\pi$씩 옮겨 간다.
:::

:::exercise[크기와 빠르기를 함께 바꾼 운동]
$\mathsf{M}$, $Q$, $d$, $W$는 [[virial-and-lagrange-jacobi|비리얼 정리와 라그랑주–야코비 항등식]]의 것이다. 곧 $a \in Q$이고 $0 < s$이면 $sa \in Q$이고 $W(sa) = s^dW(a)$이다. $y : I \to \mathbb{R}^N$은 $\mathsf{M}y'' = -\operatorname{grad} W(y)$의 해이고 그 에너지는 $E$이다. $s$가 양수일 때 $\tau = s^{(d - 2)/2}$이라 하고, $\tau t \in I$인 $t$에서 $z(t) = s\,y(\tau t)$로 정한다.

1. $z$가 같은 방정식의 해이고 그 에너지가 $s^dE$임을 보여라.
2. $T$가 양수이고 $I = \mathbb{R}$이며 모든 $t$에서 $y(t + T) = y(t)$라 하자. $z$에서 $T$에 해당하는 수를 구하라. $d = -1$일 때와 $d = 2$일 때는 무엇인가?
3. $N = 3$, $\mathsf{M} = I_3$, $Q = \mathbb{R}^3$, $W(a) = \gamma a_3$($\gamma > 0$)이라 하자. $e_3$ 방향으로 던진 질점이 처음 높이로 돌아오는 데 걸리는 시간이 처음 속력에 비례한다는 것을 1로 설명하라.
:::

:::solution
**1.** $a \in Q$를 고정하고 $W(sa) = s^dW(a)$의 양변을 $a$의 $i$번째 성분으로 편미분하면 $s\,\partial_iW(sa) = s^d\partial_iW(a)$이다. [[real-power|양수의 실수 거듭제곱]]의 (4)로 정리하면
$$
\operatorname{grad} W(sa) = s^{d-1}\operatorname{grad} W(a)
$$
이다. $z$의 값은 $Q$에 있고, [[chain-rule|연쇄 법칙]]을 성분마다 쓰면 $z'(t) = s\tau y'(\tau t)$, $z''(t) = s\tau^2y''(\tau t)$이다. $s\tau^2 = s \cdot s^{d-2} = s^{d-1}$이므로
$$
\begin{aligned}
\mathsf{M}z''(t) &= s^{d-1}\mathsf{M}y''(\tau t) \\
&= -s^{d-1}\operatorname{grad} W(y(\tau t)) \\
&= -\operatorname{grad} W(z(t))
\end{aligned}
$$
이다. 에너지는
$$
\begin{aligned}
&\tfrac{1}{2}s^2\tau^2\langle \mathsf{M}y'(\tau t), y'(\tau t) \rangle \\
&\quad + s^dW(y(\tau t)) = s^dE
\end{aligned}
$$
이다. 여기서 $s^2\tau^2 = s^d$을 썼다.

**2.** $z(t + T/\tau) = s\,y(\tau t + T) = z(t)$이므로 해당하는 수는
$$
\frac{T}{\tau} = s^{(2-d)/2}\,T
$$
이다. $d = -1$이면 $s^{3/2}T$이다. 곧 길이가 $s$배이면 이 수의 제곱은 $s$의 세제곱 배이다. $d = 2$이면 $T$ 그대로이다.

**3.** $W$는 $1$차 동차함수이다. $d = 1$이면 $\tau = s^{-1/2}$이다. $y$가 $0$에서 처음 상태가 $0 \frown e_3$인 해이고 $t_1 > 0$에서 처음으로 $y(t_1) = 0$이 된다고 하자. $z$의 처음 속도는 $s\tau e_3 = s^{1/2}e_3$이고, $z$는 $t_1/\tau = s^{1/2}t_1$에서 처음으로 $0$이 된다. 양수 $v$에 대하여 $s = v^2$으로 잡으면 처음 속력이 $v$일 때 걸리는 시간은 $vt_1$이다. 처음 상태가 $0 \frown ve_3$인 운동은 이 $z$ 하나이므로([[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 (2)) 걸리는 시간은 $v$에 비례한다. 실제로 $y(t) = (t - \frac{1}{2}\gamma t^2)e_3$이므로 $t_1 = 2/\gamma$이다.
:::

:::exercise[도는 좌표계에서 본 원점으로 당기는 힘]
질량이 $1$인 질점이 방정식 $y'' = -y$를 따라 $\mathbb{R}^3$에서 움직인다. $R(t) = \operatorname{Rot}(e_3, t)$이고 $y = RX$라 하자.

1. $X$가 만족하는 방정식을 구하고, $X$의 앞의 두 성분에 대한 방정식에는 자리가 나타나지 않음을 보여라.
2. $Z = (X_1, X_2, 0)$이라 하자. $C \in \mathbb{R}^3$이 있어 $\lVert Z - C \rVert$가 상수임을 보여라.
3. $a$, $b$가 서로 다른 양수이고 $y(t) = (a\cos t,\ b\sin t,\ 0)$일 때 $X$를 구하고, $X$가 그리는 원의 중심과 반지름을 구하라.
:::

:::solution
**1.** $W(a) = \frac{1}{2}\lVert a \rVert^2$이면 $\operatorname{grad} W(a) = a$이고, $W$는 회전 $R(t)$에 불변이다. [[motion-in-a-rotating-frame|회전 좌표계의 운동]]의 (4)의 (iii)을 $m_0 = 1$, $w = e_3$에 쓴다.
$$
\begin{aligned}
&W(a) - \tfrac{1}{2}\lVert e_3 \times a \rVert^2 \\
&\quad = \tfrac{1}{2}\lVert a \rVert^2 - \tfrac{1}{2}(a_1^2 + a_2^2) \\
&\quad = \tfrac{1}{2}a_3^2
\end{aligned}
$$
이므로 $X$의 방정식은
$$
X'' + 2e_3 \times X' = (0, 0, -X_3)
$$
이다. $e_3 \times X' = (-X_2', X_1', 0)$이므로 성분으로 쓰면
$$
\begin{aligned}
X_1'' &= 2X_2', \\
X_2'' &= -2X_1', \\
X_3'' &= -X_3
\end{aligned}
$$
이다. 앞의 두 식에는 $X$의 값이 나타나지 않는다. 원심력이 원점으로 당기는 힘의 수평 성분을 꼭 지운 것이다.

**2.** 1에 의해 $Z'' + 2e_3 \times Z' = 0$이다. [[cross-product|외적]]의 (7)의 (iii)에 의해 $(Z' + 2e_3 \times Z)' = 0$이므로 $Z' + 2e_3 \times Z$는 상수 벡터이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (1)을 성분마다 쓴다). 그 값을 $g$라 하자. $Z$와 $Z'$의 셋째 성분이 $0$이므로 $\langle e_3, g \rangle = 0$이다. $C = -\frac{1}{2}e_3 \times g$로 두면 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (1)의 (iii)에 의해
$$
\begin{aligned}
2e_3 \times C &= -e_3 \times (e_3 \times g) \\
&= -\bigl(\langle e_3, g \rangle e_3 - g\bigr) = g
\end{aligned}
$$
이다. 따라서 $Z' = -2e_3 \times (Z - C)$이고
$$
\begin{aligned}
&\bigl(\lVert Z - C \rVert^2\bigr)' \\
&\quad = 2\langle Z - C, Z' \rangle \\
&\quad = -4\langle Z - C,\ e_3 \times (Z - C) \rangle \\
&\quad = 0
\end{aligned}
$$
이다. 마지막 등호는 외적의 (3)이다. 그러므로 $\lVert Z - C \rVert$는 상수이다. 상수가 $0$이면 $Z$는 움직이지 않는다.

**3.** $X = R^Ty$이고 $R(t)^T = \operatorname{Rot}(e_3, -t)$이므로(축과 각으로 정한 회전의 (5)의 (ii)와 (7))
$$
\begin{aligned}
X_1 &= a(\cos t)^2 + b(\sin t)^2, \\
X_2 &= (b - a)\sin t\cos t
\end{aligned}
$$
이고 $X_3 = 0$이다. [[trigonometric-addition-formulas|삼각함수의 덧셈정리]]의 (3)으로 고치면
$$
\begin{aligned}
X_1 &= \frac{a + b}{2} + \frac{a - b}{2}\cos(2t), \\
X_2 &= -\frac{a - b}{2}\sin(2t)
\end{aligned}
$$
이다. 이것은 중심이 $\bigl(\frac{a+b}{2}, 0, 0\bigr)$이고 반지름이 $\frac{1}{2}\lvert a - b \rvert$인 원이고, 시간이 $\pi$만큼 흐를 때마다 한 바퀴를 돈다. $y$는 $2\pi$ 동안 타원을 한 바퀴 돈다.
:::

:::exercise[정삼각형을 이루고 도는 세 질점]
$\gamma$, $m_1$, $m_2$, $m_3$이 양수이고, 세 질점이 서로 만유인력으로 당긴다고 하자. 곧 $Q$는 $a_1$, $a_2$, $a_3$이 서로 다른 $a_1 \frown a_2 \frown a_3 \in \mathbb{R}^9$ 전체의 집합이고 운동방정식은
$$
m_iy_i'' = \sum_{j \ne i} \gamma m_im_j\frac{y_j - y_i}{\lVert y_j - y_i \rVert^3}
$$
이다. $m = m_1 + m_2 + m_3$이라 하자.

1. $u$가 단위벡터이고 $d$가 양수이며, $a_1$, $a_2$, $a_3$이 $u$와 직교하고 서로의 거리가 모두 $d$이며 $\sum_i m_ia_i = 0$이라 하자. $\omega = \sqrt{\gamma m/d^3}$이면 $y_i(t) = \operatorname{Rot}(u, \omega t)a_i$가 운동임을 보여라. 질량은 서로 달라도 된다.
2. 질량이 모두 $m_0$인 네 질점이 한 변의 길이가 $d$인 정사각형의 꼭짓점에서 같은 식으로 돌 때 $\omega^2$을 구하라. 이것은 $\gamma \cdot 4m_0/d^3$과 같은가?
:::

:::solution
**1.** $\langle u, a_i \rangle = 0$이므로 [[rotation-about-an-axis|축과 각으로 정한 회전]]의 (2)에 의해
$$
y_i(t) = \cos(\omega t)\,a_i + \sin(\omega t)\,u \times a_i
$$
이다. 두 번 미분하면 $y_i'' = -\omega^2y_i$이다.

같은 항목의 (4)에 의해 $\operatorname{Rot}(u, \omega t)$는 직교행렬이므로 거리를 보존하고, 모든 $t$에서 $\lVert y_j - y_i \rVert = d$이다. 선형이므로 $\sum_j m_jy_j = 0$이다. 따라서 $i$번째 질점이 받는 힘은
$$
\begin{aligned}
&\frac{\gamma m_i}{d^3}\sum_{j \ne i} m_j(y_j - y_i) \\
&\quad = \frac{\gamma m_i}{d^3}\Bigl(\sum_{j=1}^{3} m_jy_j - my_i\Bigr) \\
&\quad = -\frac{\gamma m}{d^3}\,m_iy_i \\
&\quad = -m_i\omega^2y_i
\end{aligned}
$$
이다. $j = i$인 항 $m_i(y_i - y_i)$는 $0$이므로 첫 등호에서 더해도 된다. 이것은 $m_iy_i''$과 같다. [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 (5)에 의해 $y_1 \frown y_2 \frown y_3$은 운동이다.

**2.** 정사각형의 중심을 원점으로 잡고 꼭짓점을 차례로 $a_1$, $a_2$, $a_3 = -a_1$, $a_4 = -a_2$라 하자. 꼭짓점에서 중심까지의 거리를 $\rho$라 하면 $d = \sqrt{2}\rho$이고, 마주 보는 꼭짓점 사이의 거리는 $2\rho$이다. 첫째 질점이 받는 힘을 $m_0$으로 나눈 것은 $t = 0$에서
$$
\begin{aligned}
&\gamma m_0\Bigl(\frac{(a_2 - a_1) + (a_4 - a_1)}{d^3} \\
&\qquad\quad + \frac{a_3 - a_1}{8\rho^3}\Bigr) \\
&= -\gamma m_0\Bigl(\frac{2}{d^3} + \frac{2}{8\rho^3}\Bigr)a_1
\end{aligned}
$$
이다. $\rho^3 = d^3/(2\sqrt{2})$이므로 괄호 안은 $\bigl(2 + \frac{\sqrt{2}}{2}\bigr)d^{-3}$이다. 나머지 세 질점도 번호를 돌려 붙이면 같은 계산이 되고, 회전한 뒤의 힘은 처음의 힘을 같은 회전으로 옮긴 것이다. 그러므로 1과 같이
$$
\omega^2 = \Bigl(2 + \frac{\sqrt{2}}{2}\Bigr)\frac{\gamma m_0}{d^3}
$$
일 때 운동이다. $2 + \frac{\sqrt{2}}{2} < 4$이므로 $4\gamma m_0/d^3$과 다르다. 네 꼭짓점의 거리가 모두 같지는 않아서, 1에서처럼 힘의 합을 질량중심 하나로 묶을 수 없다.
:::

:::exercise[저항을 받는 두 질점의 상대 운동]
$D$, $U$, $m_1$, $m_2$, $m$, $\mu$는 [[two-body-reduction|두 질점의 문제를 하나로 줄이기]]의 것이고 $D$는 공집합이 아니라 하자. $k_1$, $k_2$가 $0$ 이상인 실수이고, 두 질점이 서로 주고받는 힘에 더해 속도에 비례하는 저항을 받는다고 하자.
$$
\begin{aligned}
m_1y_1'' &= -\operatorname{grad} U(y_1 - y_2) - k_1y_1', \\
m_2y_2'' &= \operatorname{grad} U(y_1 - y_2) - k_2y_2'
\end{aligned}
$$
$c$는 질량중심이고 $x = y_1 - y_2$이다.

1. $k_1/m_1 = k_2/m_2$이면 $c$와 $x$가 저마다 하나의 방정식을 만족함을 보여라.
2. $k_1/m_1 \ne k_2/m_2$이면, 모든 해에서 $x'' = \Phi(x, x')$이 되는 사상 $\Phi : D \frown \mathbb{R}^3 \to \mathbb{R}^3$이 없음을 보여라.
:::

:::solution
$\kappa_i = k_i/m_i$라 하자. 두 식을 $m_1$, $m_2$로 나누어 빼면 $\frac{1}{m_1} + \frac{1}{m_2} = \frac{1}{\mu}$이므로
$$
\begin{aligned}
x'' &= -\frac{1}{\mu}\operatorname{grad} U(x) \\
&\quad - \kappa_1y_1' + \kappa_2y_2'
\end{aligned}
$$
이다. 두 식을 더하면 $mc'' = -k_1y_1' - k_2y_2'$이다.

**1.** $\kappa_1 = \kappa_2 = \kappa$라 하자. $k_i = \kappa m_i$이므로 $mc'' = -\kappa(m_1y_1' + m_2y_2') = -\kappa mc'$이고
$$
\begin{aligned}
c'' &= -\kappa c', \\
\mu x'' &= -\operatorname{grad} U(x) - \kappa\mu x'
\end{aligned}
$$
이다. 앞의 식에는 $c$만, 뒤의 식에는 $x$만 나타난다. $\kappa = 0$이면 두 질점의 문제를 하나로 줄이기의 (2)의 식이다.

**2.** 같은 항목의 (2)에 의해 $y_1' = c' + \frac{m_2}{m}x'$, $y_2' = c' - \frac{m_1}{m}x'$이다. 위의 식에 넣으면
$$
\begin{aligned}
x'' &= -\frac{1}{\mu}\operatorname{grad} U(x) \\
&\quad - \frac{\kappa_1m_2 + \kappa_2m_1}{m}\,x' \\
&\quad - (\kappa_1 - \kappa_2)c'
\end{aligned}
$$
이다.

$D$의 원소 $x_0$을 고르자. 자리의 집합 $\{a_1 \frown a_2 : a_1 - a_2 \in D\}$는 열린집합이고 힘은 연속미분가능하므로, [[newton-equation-of-motion|뉴턴 방정식과 상태공간]]의 (2)에 의해 처음 자리가 $x_0 \frown 0$이고 처음 속도가 각각 $0 \frown 0$, $e_1 \frown e_1$인 두 해가 있다. 두 해에서 모두 $x(0) = x_0$, $x'(0) = 0$이다. 그런데 $c'(0)$은 앞의 해에서 $0$, 뒤의 해에서 $e_1$이므로 $x''(0)$의 차는 $-(\kappa_1 - \kappa_2)e_1$이고, 이것은 $0$이 아니다. $\Phi$가 있으면 두 해의 $x''(0)$이 모두 $\Phi(x_0, 0)$으로 같아야 하므로 모순이다.

저항도 $1$에서처럼 질량에 비례하면 상대 운동이 갈라진다. 질점마다 가속도에 더해지는 몫이 같은 비율이 되기 때문이다.
:::
