---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[미끄러지는 층 위의 염료]
$\gamma > 0$이고 $a \in \mathbb{R}^2$인 이름표의 입자가 시각 $t$에 $X(a, t) = (a_1 + \gamma ta_2,\ a_2)$에 있다.

1. 속도 $u(x, t)$와 $J(a, t)$를 구하고, 이 흐름이 부피를 보존하는지 말하라.
2. $K$는 닫힌 단위원판 $\lvert a \rvert \le 1$이다. $\int_{K_t}\lvert x \rvert^2\,dx$를 수송 정리로 구하라.
3. 시각 $0$에 염료의 농도가 $x_1$이었고 농도는 입자를 따라 변하지 않는다. 시각 $t$의 농도 $c(x, t)$를 구하고, 흐름을 따라가는 미분이 $0$인지 확인하라. $\gamma = 2\ \mathrm{s^{-1}}$이면 $10$초 뒤 농도의 기울기의 크기는 처음의 몇 배인가?
:::

:::solution
**1.** $\partial_tX = (\gamma a_2, 0)$이고 $a_2 = X_2$이므로 $u(x, t) = (\gamma x_2, 0)$이다. $X$의 $a$에 대한 미분의 행렬은 $\begin{pmatrix} 1 & \gamma t \\ 0 & 1 \end{pmatrix}$이므로 $J = 1$이다. $X$는 매끄럽고 시각마다 단사이므로 [[reynolds-transport-theorem|흐름을 따라가는 미분과 레이놀즈 수송 정리]]의 가정이 성립한다. $\operatorname{div} u = 0$이므로 그 (4)에 의해 부피를 보존한다.

**2.** 수송 정리의 (3)을 $f(x, t) = \lvert x \rvert^2$에 쓴다. $\operatorname{div} u = 0$이므로
$$
\begin{aligned}
\frac{d}{dt}\int_{K_t}\lvert x \rvert^2\,dx &= \int_{K_t} u \cdot \nabla\lvert x \rvert^2\,dx \\
&= 2\gamma\int_{K_t} x_1x_2\,dx
\end{aligned}
$$
이다. $J = 1$이므로 $x = X(a, t)$로 바꾸면([[change-of-variables-on-open-sets|열린집합 위의 변수 바꾸기]]의 (2))
$$
\begin{aligned}
&2\gamma\int_K (a_1 + \gamma ta_2)a_2\,da \\
&\quad = 2\gamma^2t\int_K a_2^2\,da = \frac{\pi}{2}\gamma^2t
\end{aligned}
$$
이다. $a_1a_2$의 적분은 대칭에 의해 $0$이고, $\int_K a_2^2 = \frac12\int_K\lvert a \rvert^2 = \frac{\pi}{4}$이다. $t = 0$에서의 값은 $\int_K\lvert a \rvert^2 = \frac{\pi}{2}$이므로
$$
\int_{K_t}\lvert x \rvert^2\,dx = \frac{\pi}{4}(2 + \gamma^2t^2)
$$
이다. 넓이는 그대로인데 원판이 길게 늘어나므로 이 값은 커진다.

**3.** $x = X(a, t)$에 있는 입자의 처음 자리는 $a_1 = x_1 - \gamma tx_2$이므로
$$
c(x, t) = x_1 - \gamma tx_2
$$
이다. $\partial_tc + u \cdot \nabla c = -\gamma x_2 + \gamma x_2 \cdot 1 = 0$이다. 수송 정리의 (1)이 말하는 대로 입자를 따라가면 변하지 않는다. 그러나 $\operatorname{grad} c = (1, -\gamma t)$의 크기는 $\sqrt{1 + \gamma^2t^2}$이다. $\gamma t = 20$이면 $\sqrt{401} = 20.02\ldots$이므로 약 $20$배이다. 염료가 섞이지 않아도 줄무늬는 그만큼 가늘어진다.
:::

:::exercise[바닷속의 물체와 바람굴의 모형]
길이가 $2\ \mathrm{m}$인 물체가 물속에서 $1.5\ \mathrm{m/s}$로 움직일 때 받는 힘을, 길이가 $0.5\ \mathrm{m}$인 닮은 모형을 공기 속에 두고 재려고 한다. 물은 $\rho = 1000\ \mathrm{kg/m^3}$, $\nu = 10^{-6}\ \mathrm{m^2/s}$이고, 공기는 $\rho' = 1.2\ \mathrm{kg/m^3}$, $\nu' = 1.5 \times 10^{-5}\ \mathrm{m^2/s}$이다. 물체의 겉면은 매끄럽고, 속도의 일계 편도함수와 압력은 겉면까지 연속으로 늘어난다고 하자. 중력은 압력에 넣어 힘을 $0$으로 둔다.

1. 두 흐름의 레이놀즈 수가 같으려면 공기의 속도가 얼마여야 하는가?
2. 그때 두 물체가 받는 힘의 비가 $\dfrac{\rho\nu^2}{\rho'\nu'^2}$임을 보여라.
3. 모형이 받는 힘이 $10\ \mathrm{N}$이면 물속의 물체가 받는 힘은 얼마인가?
:::

:::solution
물속의 길이와 속도를 $L$, $U$, 공기 속의 것을 $L'$, $U'$으로 쓴다.

**1.** $U'L'/\nu' = UL/\nu$에서
$$
U' = 1.5 \cdot \frac{2}{0.5} \cdot \frac{1.5 \times 10^{-5}}{10^{-6}} = 90\ \mathrm{m/s}
$$
이다. 두 레이놀즈 수는 $3 \times 10^6$이다.

**2.** [[reynolds-number-and-scaling|레이놀즈 수와 닮은 흐름]]의 (2)에 의해 물속의 흐름 $(u, p)$에서 공기 속의 흐름 $u'(x, t) = \frac{U'}{U}u(y, s)$, $p'(x, t) = \frac{U'^2}{U^2}p(y, s)$를 얻는다. $y = Lx/L'$이고 $s$는 그에 맞는 시각이다. 공기 쪽의 응력텐서 $T'$은 [[newtonian-fluid-model|뉴턴 유체의 모형과 방정식의 유도]]의 식에서
$$
\begin{aligned}
&T'(x, t) = -\rho'\frac{U'^2}{U^2}p(y, s)\,I_3 \\
&\quad + 2\rho'\nu'\frac{U'L}{UL'}\,e(u)(y, s)
\end{aligned}
$$
이다. $U'L'/\nu' = UL/\nu$이므로 $\nu'\frac{U'L}{UL'} = \frac{U'^2}{U^2}\nu$이다. 따라서
$$
T'(x, t) = \frac{\rho'U'^2}{\rho U^2}\,T(y, s)
$$
이다. 겉면의 법벡터는 대응하는 점에서 같고, 겉면 위의 적분은 길이를 $L'/L$배 하면 $(L'/L)^2$배가 된다([[surface-integral-on-a-smooth-boundary|매끄러운 경계 위의 적분]]의 (3)의 (i)). 힘은 $T\hat{n}$을 겉면에서 적분한 것이므로
$$
\begin{aligned}
\frac{\text{물속의 힘}}{\text{공기 속의 힘}} &= \frac{\rho U^2L^2}{\rho'U'^2L'^2} \\
&= \frac{\rho\nu^2}{\rho'\nu'^2}
\end{aligned}
$$
이다. 마지막에서 $UL = \nu R$, $U'L' = \nu'R$을 썼다. $R$은 공통된 레이놀즈 수이다.

**3.** 비는
$$
\frac{1000 \cdot 10^{-12}}{1.2 \cdot 2.25 \times 10^{-10}} = 3.703\ldots
$$
이므로 물속의 힘은 약 $37.0\ \mathrm{N}$이다. 비에는 크기와 속도가 따로 나오지 않는다. 다만 모형을 더 줄이면 필요한 바람이 그만큼 빨라져 음속에 가까워지고, 그때는 공기를 비압축으로 본 모형부터 맞지 않는다.
:::

:::exercise[위치에 비례하는 속도]
$A(t)$는 성분이 매끄러운 함수인 $n \times n$ 행렬이고 $u(x, t) = A(t)x$이다. 힘은 $0$이고 정의역은 $\mathbb{R}^n \times \mathbb{R}$이다.

1. $n = 2$이고 $A$가 상수행렬이며 $\operatorname{tr} A = 0$이면, 어떤 $p$와 함께 정상해가 됨을 보이고 $p$를 구하라. $\det A$의 부호에 따라 원점의 압력은 둘레보다 높은가 낮은가?
2. $n = 3$이고 $A = \begin{pmatrix} 0 & 1 & 0 \\ 0 & 0 & 1 \\ 0 & 0 & 0 \end{pmatrix}$이면 $u$가 해가 되는 $p$가 없음을 보여라.
3. $n = 3$이고 $S$가 대각합이 $0$인 상수 대칭행렬이라 하자. $u(x, t) = Sx + \frac12\omega(t) \times x$가 어떤 $p$와 함께 해가 되는 것은 정확히 $\omega' = S\omega$일 때임을 보여라. $S$가 대각성분이 $-2\alpha, \alpha, \alpha$인 대각행렬($\alpha > 0$)이고 $\omega(0) = (1, 1, 0)$일 때 $\omega(t)$를 구하라.
:::

:::solution
$\operatorname{div} u = \operatorname{tr} A$이고 $\operatorname{lap} u = 0$이다. 또 $(u \cdot \nabla)u = A(Ax) = A^2x$이다.

**1.** $\operatorname{tr} A = 0$인 $2 \times 2$ 행렬을 $\begin{pmatrix} a & b \\ c & -a \end{pmatrix}$로 쓰면 $A^2 = (a^2 + bc)I_2 = -(\det A)I_2$이다. 그러므로 방정식은 $-(\det A)x = -\operatorname{grad} p$이고
$$
p(x) = \frac{\det A}{2}\lvert x \rvert^2
$$
이 그 해이다. $\det A > 0$이면 도는 흐름이고 원점의 압력이 둘레보다 낮다. 바깥쪽의 높은 압력이 유체를 안으로 굽힌다. $\det A < 0$이면 부딪쳐 갈라지는 흐름이고 원점의 압력이 가장 높다. $\det A = 0$이면 압력은 상수이다.

**2.** [[vorticity-equation|소용돌이도 방정식]]의 (1)을 쓴다. $u = (x_2, x_3, 0)$이면 $\omega = \operatorname{curl} u = (-1, 0, -1)$이다. $\omega$는 상수이므로 방정식의 왼쪽과 $\operatorname{lap}\omega$는 $0$인데
$$
(\omega \cdot \nabla)u = A\omega = (0, -1, 0)
$$
은 $0$이 아니다. 해라면 (1)에 어긋난다.

**3.** $\frac12\omega \times x$의 컬은 $\omega$이고 $Sx$의 컬은 $S$가 대칭이므로 $0$이다. 따라서 $u$의 소용돌이도는 $\omega(t)$이고, $\operatorname{div} u = \operatorname{tr} S = 0$이다. $u$는 매끄럽다. $\omega$가 $x$에 따르지 않으므로 소용돌이도 방정식은
$$
\omega' = (\omega \cdot \nabla)u = S\omega + \tfrac12\omega \times \omega = S\omega
$$
가 된다. 해이면 (1)에 의해 이 식이 성립한다. 거꾸로 이 식이 성립하면 $\mathbb{R}^3$은 별 모양이므로 (4)에 의해 $p$가 있다.

주어진 $S$에서는 성분마다 풀어 $\omega(t) = (e^{-2\alpha t}, e^{\alpha t}, 0)$이다. 유체가 눌리는 축의 소용돌이는 사라지고, 늘어나는 축의 소용돌이는 빨라진다. 어느 방향에서 출발하든 $\omega_1$만 있는 경우를 빼면 소용돌이도는 늘어나는 쪽으로 눕는다.
:::

:::exercise[어느 결과를 쓸 것인가]
다음 물음마다 이 단원의 어느 결과가 답을 주는지 고르고 답하라. 쓸 수 없으면 까닭을 적어라.

1. 평면의 주기해에서 힘이 $0$이고 $t = 0$에 $\lvert\omega\rvert \le 3\ \mathrm{s^{-1}}$이었다. 나중에 $\lvert\omega\rvert$가 $4\ \mathrm{s^{-1}}$인 점이 생길 수 있는가?
2. 단위원판 모양의 그릇에서 멈춰 있던 유체가, 벽이 $x$에서 속도 $g(t)(-x_2, x_1)$로 돌기 시작하여 따라 움직인다. $g(0) = 0$이고 $g(1) = 1$이다. 1의 결론이 여기서도 성립하는가?
3. 2의 그릇에서 벽의 속도만 조금 다른 두 흐름의 차이를, 처음 속도의 차이만으로 누르고 싶다. 두 흐름의 차이에 대한 어림을 쓸 수 있는가?
4. 물을 가득 채운 막힌 그릇을 통째로 흔든다. 그릇은 돌지 않고 옮겨지기만 하며 시각 $t$의 자리는 $h(t) \in \mathbb{R}^3$이다. 처음에 물이 그릇에 대해 멈춰 있었다면 그 뒤로 그릇 속의 물은 그릇에 대해 움직이는가?
:::

:::solution
**1.** 생길 수 없다. 소용돌이도가 매끄러움의 가정 (S)를 만족하는 흐름의 것이면 [[vorticity-equation|소용돌이도 방정식]]의 (2)에 의해 나중의 $\omega$는 처음의 최솟값과 최댓값 사이에 있다.

**2.** 성립하지 않는다. 그 (2)는 벽이 없는 주기해에 대한 것이다. 이 흐름이 경계까지 고전적인 해라 하자. 처음의 소용돌이도는 $0$이다. $t = 1$에서 벡터장 $(u_2, -u_1)$의 발산은 $\omega$이고 단위원 위에서 $\hat{n} = x$와의 내적은 $x_1^2 + x_2^2 = 1$이므로, [[divergence-theorem-on-smooth-domains|매끄러운 영역의 발산 정리와 그린 항등식]]의 (1)에 의해
$$
\int_\Omega \omega = \int_{\partial\Omega} 1\,d\sigma = 2\pi
$$
이다. 원판의 넓이가 $\pi$이므로 $\omega \ge 2$인 점이 있다. 벽이 소용돌이도를 만들어 안으로 넣는다.

**3.** 쓸 수 없다. [[classical-uniqueness-for-navier-stokes|나비에–스토크스 방정식의 고전적 해의 유일성]]의 (2)와 (3)은 두 흐름이 벽에서 같다고 가정한다. 가정을 빼면 거짓이다. 2의 흐름과 계속 멈춰 있는 흐름은 처음에 같으므로 어림의 오른쪽이 $0$이지만, $t = 1$에는 벽에서부터 다르다. 벽의 속도의 차이를 재는 항이 더 있어야 한다.

**4.** 움직이지 않는다. 그릇과 함께 움직이는 눈으로 보면 물은 단위 질량마다 힘 $-h''(t)$를 더 받는다. 이 힘은 $x$에 따르지 않으므로 $\Phi = -\langle h''(t), x \rangle$의 기울기이다. 멈춘 흐름 $u = 0$, $p = 0$에 [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 (6)을 쓰면 $u = 0$, $p = \Phi$가 해이고 벽의 조건도 만족한다. 경계가 매끄러운 그릇이면 유일성의 (1)에 의해 처음에 멈춰 있던 고전적 해는 이것뿐이다. 그릇을 돌리거나 물의 겉면이 공기와 닿아 있으면 이렇게 말할 수 없다.
:::

:::exercise[주기해는 언제까지 움직이는가]
$n = 2$이고 $(u, p)$는 $[0, \infty)$에서 힘이 $0$인 주기해이며 소용돌이도 방정식의 가정 (S)를 만족한다. $u(\cdot, 0) \ne 0$이라 하자. $Q = [0, 2\pi]^2$ 위의 적분으로 $X(t) = \int_Q\lvert u \rvert^2$, $Y(t) = \int_Q\omega^2$이라 하고 $\Lambda(0) = Y(0)/X(0)$으로 둔다.

1. $Z = \int_Q\lvert\operatorname{grad}\omega\rvert^2$이라 하면 $Y^2 \le XZ$임을 보여라.
2. $X(t) > 0$인 동안 $Y/X$가 늘어나지 않음을 보이고, 모든 $t \ge 0$에서
   $$
   X(t) \ge e^{-2\nu\Lambda(0)t}X(0)
   $$
   임을 보여라. 따라서 유체는 유한한 시간 안에 멈추지 않는다.
3. 부등식이 모든 $t$에서 등식인 흐름의 예를 들어라.
:::

:::solution
연속미분가능하고 주기적인 함수의 편도함수를 $Q$에서 적분하면 $0$이다. 그 좌표로 먼저 적분하면 두 끝의 값이 같기 때문이다. 아래의 부분적분은 모두 이것이다.

**1.** $\omega = \partial_1u_2 - \partial_2u_1$이므로
$$
\begin{aligned}
Y &= \int_Q\omega(\partial_1u_2 - \partial_2u_1) \\
&= \int_Q(u_1\,\partial_2\omega - u_2\,\partial_1\omega)
\end{aligned}
$$
이다. 점마다 피적분함수의 크기는 $\lvert u \rvert\lvert\operatorname{grad}\omega\rvert$ 이하이다. $Q$ 위의 연속함수에 [[cauchy-schwarz-inequality|코시–슈바르츠 부등식]]의 (1)을 쓰면 $Y^2 \le XZ$이다.

**2.** [[energy-balance-of-viscous-flow|점성 흐름의 에너지 등식]]의 (6)과 [[vorticity-equation|소용돌이도 방정식]]의 (3)에 의해 $X' = -2\nu Y$이고, 소용돌이도 방정식의 (2)에 의해 $Y' = -2\nu Z$이다. $X > 0$인 동안
$$
\begin{aligned}
\Bigl(\frac{Y}{X}\Bigr)' &= \frac{Y'X - YX'}{X^2} \\
&= -2\nu\,\frac{XZ - Y^2}{X^2} \le 0
\end{aligned}
$$
이다. 따라서 $X' = -2\nu\frac{Y}{X}X \ge -2\nu\Lambda(0)X$이고, $e^{2\nu\Lambda(0)t}X(t)$는 단조증가이다([[derivative-and-monotonicity|도함수와 증가·감소]]의 (3)). 이것이 구하는 부등식이다.

$X(t_1) = 0$인 $t_1 > 0$이 있다고 하고 그런 시각 가운데 가장 작은 것을 $t_*$라 하자. $X$가 연속이므로 그것이 있고 $t_* > 0$이다. $0 \le t < t_*$에서는 위의 부등식이 성립하므로, $t \to t_*$로 보내면 $X(t_*) \ge e^{-2\nu\Lambda(0)t_*}X(0) > 0$이 되어 모순이다. 그러므로 모든 $t \ge 0$에서 $X(t) > 0$이고 부등식이 성립한다.

**3.** $u(x, t) = e^{-\nu t}(\sin x_2, 0)$, $p = 0$이다. $(u \cdot \nabla)u = 0$이고 $\partial_tu = \nu\operatorname{lap} u$이므로 주기해이다. $\omega = -e^{-\nu t}\cos x_2$이므로 $Y = X$, $\Lambda(0) = 1$이고 $X(t) = e^{-2\nu t}X(0)$이다. 움직이지 않는 상수의 흐름 $u = (1, 0)$에서도 $\Lambda(0) = 0$으로 등식이 성립한다.
:::

:::exercise[도는 탁자 위의 관찰자]
실수 $\Omega_0$에 대하여 $O(t)$는 $e_1, e_2$의 평면을 각 $\Omega_0t$만큼 돌리는 회전이고 $n = 3$이면 $e_3$은 그대로 둔다. $(u, p)$가 $\mathbb{R}^n \times I$에서 힘이 $0$인 해일 때, 함께 도는 관찰자가 보는 속도는
$$
v(x, t) = O(t)^Tu(O(t)x, t) - \Omega_0Kx
$$
이다. $I$는 열린구간이고 $Kx$는 $n = 2$에서 $(-x_2, x_1)$, $n = 3$에서 $(-x_2, x_1, 0)$이다. $u$는 매끄럽다고 하자.

1. $n = 2$이면 $v$도 어떤 압력과 함께 힘이 $0$인 나비에–스토크스 방정식의 해임을 보여라.
2. $n = 3$이면 그렇지 않은 예를 $u = (x_1, 0, -x_3)$으로 들어라. $\Omega_0 \ne 0$이다.
:::

:::solution
$O^T$와 $K$는 바꾸어 곱할 수 있고 $\frac{d}{dt}O(t)x = \Omega_0O(t)Kx$이다. $v$의 $x$에 대한 미분의 행렬은 $O^TDu(Ox, t)O - \Omega_0K$이므로 대각합을 보면 $\operatorname{div} v = 0$이다.

**1.** $u$와 $v$의 소용돌이도를 $\omega$와 $\zeta$라 하자. $2 \times 2$ 행렬 $M$의 $M_{21} - M_{12}$는 $M$을 $O^TMO$로 바꾸어도 같고, $K$에서는 $2$이므로
$$
\zeta(x, t) = \omega(Ox, t) - 2\Omega_0
$$
이다. $g = (\operatorname{grad}\omega)(Ox, t)$로 쓰면 $\operatorname{grad}\zeta = O^Tg$이고
$$
\begin{aligned}
\partial_t\zeta &= (\partial_t\omega)(Ox, t) \\
&\quad + \Omega_0\langle g, OKx \rangle, \\
v \cdot \nabla\zeta &= \langle O^Tu(Ox, t), O^Tg \rangle \\
&\quad - \Omega_0\langle Kx, O^Tg \rangle \\
&= \langle u(Ox, t), g \rangle \\
&\quad - \Omega_0\langle OKx, g \rangle
\end{aligned}
$$
이다. 더하면 $\Omega_0$의 항이 없어지고, [[vorticity-equation|소용돌이도 방정식]]의 (1)에 의해
$$
\begin{aligned}
\partial_t\zeta + v \cdot \nabla\zeta &= \nu(\operatorname{lap}\omega)(Ox, t) \\
&= \nu\operatorname{lap}\zeta
\end{aligned}
$$
이다. 회전은 라플라시안을 바꾸지 않는다. $\mathbb{R}^2$은 별 모양이므로 그 (4)에 의해 $v$는 어떤 압력과 함께 해이다. 도는 관찰자가 느끼는 원심력과 옆으로 미는 힘은 모두 압력이 떠맡는다.

**2.** $u = Ax$, $A$는 대각성분이 $1, 0, -1$인 대각행렬이다. $A^2$이 대칭이므로 $u$는 $p = -\frac12(x_1^2 + x_3^2)$과 함께 정상해이다. $u$의 소용돌이도는 $0$이고 $O^TAO$는 대칭이므로 $v$의 소용돌이도는 $-\Omega_0Kx$의 컬인 $\zeta = (0, 0, -2\Omega_0)$이다. $\zeta$는 상수이므로 $\partial_t\zeta + (v \cdot \nabla)\zeta - \nu\operatorname{lap}\zeta = 0$이지만
$$
(\zeta \cdot \nabla)v = -2\Omega_0\,\partial_3v = (0, 0, 2\Omega_0)
$$
은 $0$이 아니다. 소용돌이도 방정식의 (1)에 어긋나므로 $v$는 힘이 $0$인 해가 아니다. 공간에서는 도는 관찰자가 느끼는 힘 $-2\Omega_0e_3 \times v$가 기울기가 아닐 수 있고, 방정식에 힘으로 적어 넣어야 한다. [[incompressible-navier-stokes-equations|비압축 나비에–스토크스 방정식]]의 (5)처럼 일정한 속도로 움직이는 관찰자에게는 이런 힘이 없다.
:::

:::exercise[변형률 속도의 거듭제곱 법칙]
밀도가 $1$이고 응력이
$$
T = -p\,I_n + 2\nu\lvert e(u) \rvert^{m-1}e(u)
$$
인 비압축 유체를 생각하자. $\nu > 0$, $0 < m < 2$이고 $\lvert e(u) \rvert$는 성분의 제곱의 합의 제곱근이다. $m = 1$이면 뉴턴 유체이고, $m < 1$이면 케첩처럼 빨리 비빌수록 묽어진다. $(u, p)$는 $\mathbb{R}^n \times \mathbb{R}$에서
$$
\partial_tu + (u \cdot \nabla)u = \operatorname{div} T, \quad \operatorname{div} u = 0
$$
의 매끄러운 해이고 어디에서도 $e(u) \ne 0$이라 하자.

1. $m \ne 1$이면 $\lambda u(\lambda x, \lambda^2t)$로 크기를 바꾸는 방법이 왜 듣지 않는지 설명하라.
2. 모든 $\lambda > 0$에서 $u_\lambda(x, t) = \lambda^au(\lambda x, \lambda^bt)$가 알맞은 압력과 함께 같은 방정식의 해가 되게 하는 $a$, $b$를 $m$으로 적어라.
3. 길이 $L$, 속도 $U$일 때 관성의 항과 점성의 항의 비를 재는, 레이놀즈 수를 대신할 단위 없는 수를 적어라.
4. $n = 3$이고 $\lvert u \rvert^2$이 시각마다 적분된다고 하자. $u_\lambda$의 에너지가 $\lambda$에 따르지 않는 $m$은 얼마인가? 뉴턴 유체에서는 어떻게 되는가?
:::

:::solution
$(u_\lambda, p_\lambda)$에서 $p_\lambda(x, t) = \lambda^{2a}p(\lambda x, \lambda^bt)$로 둔다. 시간의 항에는 $\lambda^{a+b}$, 대류항과 압력의 항에는 $\lambda^{2a+1}$이 나온다. $e(u_\lambda) = \lambda^{a+1}e(u)$이므로 $\lvert e \rvert^{m-1}e$에는 $\lambda^{(a+1)m}$이, 그 발산에는 $\lambda^{(a+1)m+1}$이 나온다.

**1.** $a = 1$, $b = 2$이면 앞의 두 수는 $\lambda^3$이지만 점성의 항에는 $\lambda^{2m+1}$이 나온다. $m \ne 1$이고 $\lambda \ne 1$이면 둘이 다르다. 그래서 $u_\lambda$는 $\nu$를 $\lambda^{2-2m}\nu$로 바꾼 다른 유체의 해가 된다. [[reynolds-number-and-scaling|레이놀즈 수와 닮은 흐름]]의 (3)은 점성의 항이 속도에 대해 일차라는 것을 썼고, 여기서는 그 가정이 깨진다.

**2.** 세 지수가 모두 같으면 된다. $a + b = 2a + 1$에서 $b = a + 1$이고, $2a + 1 = (a + 1)m + 1$에서 $a(2 - m) = m$이다. 따라서
$$
a = \frac{m}{2 - m}, \quad b = \frac{2}{2 - m}
$$
이다. $m = 1$이면 $a = 1$, $b = 2$로 돌아온다. $m$이 $2$에 가까워지면 두 지수가 한없이 커지고, $m = 2$에서는 $2a + 1 = 2a + 3$이 되어 맞는 지수가 없다.

**3.** 관성의 항은 $U^2/L$, 점성의 항은 $\nu(U/L)^m/L$의 크기이므로 비는
$$
\frac{U^{2-m}L^m}{\nu}
$$
이다. $\nu$의 단위는 $\mathrm{m^2\,s^{m-2}}$이므로 이 수에는 단위가 없다. $m = 1$이면 $UL/\nu$이다.

**4.** 변수를 바꾸면 $\int\lvert u_\lambda(x, t) \rvert^2dx = \lambda^{2a-n}\int\lvert u(x, \lambda^bt) \rvert^2dx$이다. $n = 3$에서 $2a = 3$이면 $2m = 3(2 - m)$, 곧 $m = \frac65$이다. 뉴턴 유체에서는 $2a - n = -1$이므로, $\lambda$를 키워 좁은 곳에 모은 흐름일수록 에너지가 작다. 에너지의 상한만으로는 좁은 곳의 빠른 흐름을 막지 못한다는 뜻이고, $m < \frac65$인 유체에서도 그렇다.
:::
