---
written_by: Claude
status: reviewed
sources: []
added: 2026-12-29
---

:::exercise[로그의 르장드르 변환]
1. $I = \{p \in \mathbb{R} : p > 0\}$에서 $f(p) = -\ln p$라 하자. $I^*$와 $f^*$를 구하고, 영의 부등식을 써서 $p$, $w > 0$일 때 $\ln(wp) \le wp - 1$임을 보여라. 등호는 언제 성립하는가?
2. $f : I \to \mathbb{R}$가 [[legendre-transform|르장드르 변환]]의 가정을 만족하고 $c > 0$이며 $e$, $k$가 실수라 하자. $g(p) = c f(p) + ep + k$의 르장드르 변환의 정의역은 $\{cz + e : z \in I^*\}$이고
   $$
   g^*(z) = c\,f^*\Bigl(\frac{z - e}{c}\Bigr) - k
   $$
   임을 보여라.
3. $p > 0$에서 $g(p) = p - 1 - \ln p$의 르장드르 변환을 구하라.
:::

:::solution
**1.** $f'(p) = -\frac{1}{p}$이고 $f''(p) = \frac{1}{p^2} > 0$이다. $p$가 양수 전체를 움직이면 $-\frac{1}{p}$은 음수 전체를 움직이므로 $I^* = \{z : z < 0\}$이고 $\theta(z) = -\frac{1}{z}$이다. 따라서
$$
\begin{aligned}
f^*(z) &= z\cdot\Bigl(-\frac{1}{z}\Bigr) + \ln\Bigl(-\frac{1}{z}\Bigr) \\
&= -1 - \ln(-z)
\end{aligned}
$$
이다. $w > 0$이면 $z = -w \in I^*$이고, 르장드르 변환의 (4)에 의해 $-wp \le -\ln p - 1 - \ln w$, 곧 $\ln(wp) \le wp - 1$이다. 등호는 정확히 $-w = f'(p) = -\frac{1}{p}$, 곧 $wp = 1$일 때 성립한다.

**2.** $g'' = cf'' > 0$이므로 $g$도 가정을 만족한다. $g'(p) = cf'(p) + e$이므로 정의역은 $\{cz + e : z \in I^*\}$이다. $z$가 이 집합에 들고 $\zeta = \frac{z - e}{c}$라 하면 $g'(p) = z$인 $p$는 $f'(p) = \zeta$인 $p = \theta(\zeta)$이다. 따라서
$$
\begin{aligned}
g^*(z) &= z\,\theta(\zeta) - cf(\theta(\zeta)) \\
&\quad - e\,\theta(\zeta) - k \\
&= c\bigl(\zeta\,\theta(\zeta) - f(\theta(\zeta))\bigr) - k \\
&= c f^*(\zeta) - k
\end{aligned}
$$
이다.

**3.** 1의 $f$와 $c = 1$, $e = 1$, $k = -1$로 2를 쓴다. 정의역은 $\{z : z < 1\}$이고 $g^*(z) = -1 - \ln(1 - z) + 1 = -\ln(1 - z)$이다.
:::

:::exercise[높이로 나눈 기울기]
$\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$에서 $L = \dfrac{p^2}{2y^2}$이라 하자.

1. $\Omega^*$와 해밀토니안 $H$를 구하고 정준방정식을 적어라.
2. 정준방정식의 해 $(y, z)$를 따라 $yz$가 상수임을 보이고, $[a, b]$ 위의 $L$의 극값곡선을 모두 구하라.
3. $W = \{(x, y) \in \mathbb{R}^2 : y > 0\}$에서 $X = x$, $Y = e^s y$가 $L$의 무한소 대칭임을 보이고, 보존량을 2와 견주어라.
4. $A$, $B > 0$이면 $y(a) = A$, $y(b) = B$인 극값곡선이 정확히 하나이고, 그것은 변분 문제의 엄격한 전역 최소임을 보여라.
:::

:::solution
**1.** $L_{pp} = \frac{1}{y^2} > 0$이고 $y > 0$이면 $\Omega_{x,y} = \mathbb{R}$이므로 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 가정이 성립한다. $z = \frac{p}{y^2}$이므로 $\theta = y^2z$이고, $p$가 실수 전체를 움직이면 $z$도 그러므로 $\Omega^* = \{(x, y, z) : y > 0\}$이다.
$$
H = z\cdot y^2z - \frac{y^4z^2}{2y^2} = \frac{1}{2}y^2z^2
$$
이고 정준방정식은 $y' = y^2z$, $z' = -yz^2$이다.

**2.** $(yz)' = y^2z\cdot z - y\cdot yz^2 = 0$이므로 $yz$는 상수 $c$이다. 그러면 $y' = cy$이고 $(ye^{-cx})' = 0$이므로 $y = Ce^{cx}$이며, $y > 0$이므로 $C > 0$이다.

거꾸로 $C > 0$이고 $c$가 실수일 때 $y = Ce^{cx}$, $z = \frac{c}{C}e^{-cx}$으로 두면 $y^2z = cCe^{cx} = y'$이고 $-yz^2 = -\frac{c^2}{C}e^{-cx} = z'$이다. 해밀토니안과 정준방정식의 (3)에 의해 극값곡선은 정확히 $Ce^{cx}$($C > 0$, $c \in \mathbb{R}$)이다.

**3.** $\xi = 0$, $\phi = y$이고 $\dot{\phi} = p$이다. [[noether-theorem|뇌터 정리]]의 (2)의 왼쪽은
$$
\begin{aligned}
&\phi L_y + \dot{\phi}L_p \\
&\quad = y\cdot\Bigl(-\frac{p^2}{y^3}\Bigr) + p\cdot\frac{p}{y^2} = 0
\end{aligned}
$$
이므로 무한소 대칭이다. 보존량은 $\phi L_p = \frac{y'}{y}$이고, $z = \frac{y'}{y^2}$이므로 이것은 $yz$, 곧 2의 상수 $c$이다.

**4.** $Ce^{ca} = A$, $Ce^{cb} = B$를 나누면 $c = \frac{\ln B - \ln A}{b - a}$이고 $C = Ae^{-ca}$으로 정해진다. 허용함수 $\varphi$는 양수이므로 [[piecewise-c1-function|조각마다 연속미분가능한 함수]]의 (8)의 (iii)에 의해 $v = \ln \circ\,\varphi \in \mathsf{PC}^1[a, b]$이고 $\mathfrak{J}_L(\varphi) = \frac{1}{2}\int_a^b (v')^2$이다. 같은 항목의 (6)과 (11)에 의해
$$
\frac{1}{2}\int_a^b (v')^2 \ge \frac{(\ln B - \ln A)^2}{2(b - a)}
$$
이고, 등호는 정확히 유한 개의 점을 빼고 $v'$이 상수일 때, 곧 $v$가 일차함수이고 $\varphi = Ce^{cx}$일 때 성립한다.
:::

:::exercise[끝점만의 항을 더한 라그랑지언의 해밀토니안]
$L : \Omega \to \mathbb{R}$가 두 번 연속미분가능하고 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 가정 (가), (나)를 만족하며, $H : \Omega^* \to \mathbb{R}$가 그 해밀토니안이라 하자. $g : \mathbb{R}^2 \to \mathbb{R}$가 세 번 연속미분가능하고
$$
\begin{aligned}
&M(x, y, p) \\
&\quad = L(x, y, p) + \partial_1 g(x, y) \\
&\qquad + \partial_2 g(x, y)\,p
\end{aligned}
$$
라 하자.

1. $L$과 $M$의 극값곡선이 같음을 보여라.
2. $M$의 해밀토니안을 $H_M$이라 하면, 그 정의역은 $(x, y, z - \partial_2 g(x, y)) \in \Omega^*$인 $(x, y, z)$ 전체이고
   $$
   \begin{aligned}
   &H_M(x, y, z) \\
   &\quad = H(x, y, z - \partial_2 g(x, y)) \\
   &\qquad - \partial_1 g(x, y)
   \end{aligned}
   $$
   임을 보여라.
3. $\mathbb{R}^3$에서 $M = \frac{1}{2}p^2 + xyp + \frac{1}{2}y^2$의 극값곡선과 해밀토니안을 구하라. 극값곡선 $y = x$를 따라 $H_M$은 상수인가?
:::

:::solution
$g$의 편도함수는 $g_x$, $g_y$, $g_{xy}$, $g_{yy}$처럼 쓴다.

**1.** $y : [a, b] \to \mathbb{R}$가 연속미분가능하고 $\Omega$ 안에 있다고 하자. $y$를 따라 $M_p = L_p + g_y(x, y(x))$이고, 둘째 항의 도함수는 $g_{xy} + g_{yy}\,y'$이다. 또 $M_y = L_y + g_{xy} + g_{yy}\,y'$이다. 따라서 $M_p$가 미분가능하고 그 도함수가 $M_y$인 것은 정확히 $L_p$가 미분가능하고 그 도함수가 $L_y$일 때이다. [[euler-lagrange-equation|오일러–라그랑주 방정식]]의 (5)에 의해 두 극값곡선은 같다.

**2.** $g$가 세 번 연속미분가능하므로 $M$은 두 번 연속미분가능하고, $M_{pp} = L_{pp} > 0$이며 정의역이 같으므로 $M$도 가정을 만족한다. $M_p = z$는 $L_p = z - g_y$와 같으므로, 그런 $p$가 있는 것은 정확히 $(x, y, z - g_y) \in \Omega^*$일 때이고 그 $p$는 $\theta(x, y, z - g_y)$이다. 이것을 $\vartheta$로 쓰면
$$
\begin{aligned}
H_M &= z\vartheta - L(x, y, \vartheta) - g_x - g_y\vartheta \\
&= (z - g_y)\vartheta - L(x, y, \vartheta) - g_x \\
&= H(x, y, z - g_y) - g_x
\end{aligned}
$$
이다.

**3.** $g(x, y) = \frac{1}{2}xy^2$이면 $g_x = \frac{1}{2}y^2$, $g_y = xy$이므로 $L = \frac{1}{2}p^2$에서 얻은 $M$이다. 극값곡선은 $L$의 것과 같은 일차함수 전체이고, $L$의 해밀토니안이 $\frac{1}{2}z^2$이므로
$$
H_M = \frac{1}{2}(z - xy)^2 - \frac{1}{2}y^2
$$
이다. $y = x$를 따라 $z - xy = y' = 1$이므로 $H_M = \frac{1}{2} - \frac{1}{2}x^2$이고 상수가 아니다. $M$에 $x$가 들어 있으므로 이것은 해밀토니안과 정준방정식의 (4)에 어긋나지 않는다. 끝점만의 항을 더하는 일은 극값곡선을 바꾸지 않지만 운동량과 해밀토니안은 바꾼다.
:::

:::exercise[한 변수 자율 방정식에서 초깃값으로 미분하기]
$F : \mathbb{R} \to \mathbb{R}$가 연속미분가능하고, $\varphi(t; \xi)$가 $x' = F(x)$, $x(0) = \xi$의 최대 해라 하자. $t$는 그 최대 구간의 원소이다.

1. $F(\xi) \ne 0$이면
   $$
   \frac{\partial\varphi}{\partial\xi}(t; \xi) = \frac{F(\varphi(t; \xi))}{F(\xi)}
   $$
   이고, $F(\xi) = 0$이면 $\dfrac{\partial\varphi}{\partial\xi}(t; \xi) = e^{F'(\xi)t}$임을 보여라.
2. $F(x) = x(1 - x)$이고 $0 \le \xi \le 1$일 때 $\varphi(t; \xi)$를 구하고 1의 두 식을 확인하라. $t$가 커질 때 $\xi = 0$과 $\xi = 1$에서의 미분계수는 어떻게 다른가?
:::

:::solution
**1.** [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 (3)을 $n = 1$로 쓰면, $w(t) = \frac{\partial\varphi}{\partial\xi}(t; \xi)$는
$$
w' = F'(\varphi(t; \xi))\,w, \quad w(0) = 1
$$
의 하나뿐인 해이다.

$F(\xi) \ne 0$이면 $v(t) = \frac{F(\varphi(t; \xi))}{F(\xi)}$로 둔다. $v(0) = 1$이고 $\varphi' = F(\varphi)$이므로
$$
v' = \frac{F'(\varphi)\,F(\varphi)}{F(\xi)} = F'(\varphi)\,v
$$
이다. 따라서 $v = w$이다.

$F(\xi) = 0$이면 상수함수 $\xi$가 해이므로 $\varphi(t; \xi) = \xi$이고, 방정식은 $w' = F'(\xi)w$이다. $w(0) = 1$인 해는 $e^{F'(\xi)t}$이다.

**2.** $0 \le \xi \le 1$이면 모든 $t$에서 $1 - \xi + \xi e^t > 0$이므로
$$
\varphi(t; \xi) = \frac{\xi e^t}{1 - \xi + \xi e^t}
$$
은 $\mathbb{R}$ 위의 함수이고 $\varphi(0; \xi) = \xi$이다. $q = 1 - \xi + \xi e^t$으로 쓰면
$$
\varphi' = \frac{\xi e^t(q - \xi e^t)}{q^2} = \frac{\xi(1 - \xi)e^t}{q^2}
$$
이고 $\varphi(1 - \varphi) = \frac{\xi e^t}{q}\cdot\frac{1 - \xi}{q}$도 같으므로 해이다. $\xi$로 미분하면
$$
\frac{\partial\varphi}{\partial\xi} = \frac{e^tq - \xi e^t(e^t - 1)}{q^2} = \frac{e^t}{q^2}
$$
이다. $0 < \xi < 1$이면 $\frac{F(\varphi)}{F(\xi)} = \frac{e^t}{q^2}$이므로 첫째 식과 맞는다. $\xi = 0$이면 $q = 1$이라 $e^t$이고, $\xi = 1$이면 $q = e^t$이라 $e^{-t}$이다. $F'(0) = 1$, $F'(1) = -1$이므로 둘째 식과 맞는다.

$t$가 커지면 $0$에서의 미분계수는 끝없이 커지고 $1$에서의 미분계수는 $0$으로 간다. $0$ 가까이에서 출발한 해는 $0$에서 멀어지고, $1$ 가까이에서 출발한 해는 $1$로 모인다.
:::

:::exercise[보존량 둘로 방정식 풀기]
$\kappa > 0$이고 $\Omega = \{(x, y, p) \in \mathbb{R}^3 : y > 0\}$에서 $L = \dfrac{1}{2}p^2 - \dfrac{\kappa}{2y^2}$라 하자.

1. $W = \{(x, y) \in \mathbb{R}^2 : y > 0\}$에서 $X = e^{2s}x$, $Y = e^s y$가 $L$의 무한소 대칭임을 보여라.
2. $y$가 $[a, b]$에서 $L$의 극값곡선이면
   $$
   \begin{gathered}
   E = \tfrac{1}{2}(y')^2 + \frac{\kappa}{2y^2}, \\
   Q = yy' - 2xE
   \end{gathered}
   $$
   가 상수임을 보여라. 이것으로 $y^2 = 2Ex^2 + 2Qx + C$이고 $2EC - Q^2 = \kappa$인 실수 $C$가 있음을 보여라.
3. 거꾸로 $E > 0$이고 $2EC - Q^2 = \kappa$인 실수 $E$, $Q$, $C$에 대하여 $y(x) = \sqrt{2Ex^2 + 2Qx + C}$가 모든 닫힌구간에서 $L$의 극값곡선임을 보여라.
4. $y(0) = 1$, $y'(0) = 0$인 극값곡선을 구하라.
:::

:::solution
$L_p = p$, $L_y = \dfrac{\kappa}{y^3}$, $L_x = 0$이고 오일러–라그랑주 방정식은 $y'' = \dfrac{\kappa}{y^3}$이다.

**1.** $\xi = 2x$, $\phi = y$이고 $\dot{\xi} = 2$, $\dot{\phi} = p$이다. [[noether-theorem|뇌터 정리]]의 (2)의 왼쪽은
$$
\begin{aligned}
&y\cdot\frac{\kappa}{y^3} + (p - 2p)\,p \\
&\quad + 2\Bigl(\frac{1}{2}p^2 - \frac{\kappa}{2y^2}\Bigr) = 0
\end{aligned}
$$
이다.

**2.** $L_{pp} = 1$이고 $L$은 몇 번이든 연속미분가능하므로 [[regularity-of-extremals|극값곡선의 정칙성]]의 (2)에 의해 $y$는 두 번 연속미분가능하고 시험 곡선이다. $L - pL_p = -\frac{1}{2}p^2 - \frac{\kappa}{2y^2}$이므로 뇌터 정리의 (4)의 (i)에 의해 $-E$가 상수이다. (3)에 의해 1의 대칭의 보존량
$$
\begin{aligned}
&\phi L_p + \xi(L - y'L_p) \\
&\quad = yy' - 2xE = Q
\end{aligned}
$$
도 상수이다.

$(y^2)' = 2yy' = 2Q + 4Ex$이므로 $y^2 = 2Ex^2 + 2Qx + C$인 실수 $C$가 있다. $E$의 식에 $2y^2$을 곱하면 $2Ey^2 = (yy')^2 + \kappa$이고, $yy' = Q + 2Ex$를 넣으면
$$
\begin{aligned}
&4E^2x^2 + 4EQx + 2EC \\
&\quad = 4E^2x^2 + 4EQx + Q^2 + \kappa
\end{aligned}
$$
이다. 따라서 $2EC - Q^2 = \kappa$이다. $\kappa > 0$이므로 $E > 0$이다.

**3.** $q(x) = 2Ex^2 + 2Qx + C$라 하자. $2Eq = (2Ex + Q)^2 + 2EC - Q^2 = (2Ex + Q)^2 + \kappa > 0$이고 $E > 0$이므로 모든 $x$에서 $q > 0$이다. $y = \sqrt{q}$는 두 번 연속미분가능하고 $yy' = 2Ex + Q$이다. 한 번 더 미분하면 $(y')^2 + yy'' = 2E$이므로
$$
\begin{aligned}
y^3y'' &= 2Ey^2 - (yy')^2 \\
&= 2Eq - (2Ex + Q)^2 = \kappa
\end{aligned}
$$
이다. 곧 $y'' = \frac{\kappa}{y^3}$이고 $y$는 극값곡선이다.

**4.** $x = 0$에서의 값으로 $E = \frac{\kappa}{2}$, $Q = 0$, $C = 1$이고 $2EC - Q^2 = \kappa$가 맞는다. 따라서 $y(x) = \sqrt{1 + \kappa x^2}$이다. 2에 의해 $0$을 품는 닫힌구간에서 이 조건을 만족하는 극값곡선은 이것뿐이다.
:::

:::exercise[야코비 방정식은 변분방정식이다]
$L : \Omega \to \mathbb{R}$가 두 번 연속미분가능하고 [[hamiltonian-and-canonical-equations|해밀토니안과 정준방정식]]의 가정 (가), (나)를 만족한다고 하자. $y$는 $[a, b]$에서 $L$의 극값곡선이고 $z(x) = L_p(x, y(x), y'(x))$이며, $P$, $R$, $T$는 $y$에서의 둘째 변분의 계수이다.

1. $(x, y(x), z(x))$에서 $H$의 이계 편도함수가 다음과 같음을 보여라. $H_{zz} = \partial_3H_z$, $H_{zy} = \partial_2H_z$, $H_{yy} = \partial_2H_y$이다.
   $$
   \begin{gathered}
   H_{zz} = \frac{1}{P}, \quad H_{zy} = -\frac{R}{P}, \\
   H_{yy} = \frac{R^2}{P} - T
   \end{gathered}
   $$
2. 정준방정식의 해 $(y, z)$를 따른 변분방정식은 [[jacobi-equation|야코비 방정식]]의 (1)의 일차 연립 방정식임을 보여라.
3. $\alpha$가 $0$에 가까운 실수일 때, $x = a$에서의 값이 $(y(a), z(a) + \alpha)$인 정준방정식의 최대 해의 첫 성분을 $Y(x, \alpha)$라 하자. $a$의 켤레점은 정확히 $a < c \le b$이고 $\frac{\partial Y}{\partial\alpha}(c, 0) = 0$인 $c$임을 보여라.
:::

:::solution
**1.** 해밀토니안과 정준방정식의 (2)에 의해 $H_z = \theta$이고 $H_{zz} = \frac{1}{L_{pp}(x, y, \theta)}$이다. 같은 항목의 (3)의 (i)과 $\theta$의 정의에 의해 $(x, y(x), z(x))$에서 $\theta = y'(x)$이므로 $H_{zz} = \frac{1}{P}$이다.

$\theta$는 연속미분가능하고 $\Omega^*$에서 $L_p(x, y, \theta(x, y, z)) = z$이다. $y$로 편미분하면 $L_{py} + L_{pp}\,\partial_2\theta = 0$이고, $L$이 두 번 연속미분가능하므로 $L_{py} = L_{yp}$이다. 따라서 $H_{zy} = \partial_2\theta = -\frac{R}{P}$이다.

$H_y = -L_y(x, y, \theta)$를 $y$로 편미분하면
$$
\begin{aligned}
H_{yy} &= -L_{yy} - L_{yp}\,\partial_2\theta \\
&= -T + \frac{R^2}{P}
\end{aligned}
$$
이다.

**2.** 정준방정식의 오른쪽은 $F(x, (y, z)) = (H_z, -H_y)$이고 $H$가 두 번 연속미분가능하므로 [[differentiable-dependence-on-initial-values|초깃값에 대한 미분가능성]]의 가정이 성립한다. $\partial_3H_y = \partial_2H_z = H_{zy}$이므로 $(y, z)$를 따른 변분방정식은
$$
\begin{aligned}
w_1' &= H_{zy}w_1 + H_{zz}w_2 \\
&= -\frac{R}{P}w_1 + \frac{1}{P}w_2, \\
w_2' &= -H_{yy}w_1 - H_{zy}w_2 \\
&= \Bigl(T - \frac{R^2}{P}\Bigr)w_1 + \frac{R}{P}w_2
\end{aligned}
$$
이다. 이것은 야코비 방정식의 (1)의 연립 방정식에서 $(u, z)$를 $(w_1, w_2)$로 쓴 것이다.

**3.** $(a, y(a), z(a)) \in \Omega^*$이고 $\Omega^*$가 열린집합이므로 $\alpha$가 $0$을 품는 어떤 열린구간에 들면 초깃값 $(y(a), z(a) + \alpha)$를 쓸 수 있다. $\alpha = 0$의 최대 해는 $[a, b]$에서 $(y, z)$이다. 초깃값에 대한 미분가능성의 (6)에 의해, $\alpha = 0$에서 최대 해를 $\alpha$로 미분한 것 $(w_1, w_2)$는 $[a, b]$에서 2의 방정식의 해이고 $a$에서의 값은 $(0, 1)$이다. 2에 의해 $u(x) = \frac{\partial Y}{\partial\alpha}(x, 0) = w_1(x)$는 야코비 방정식의 해이고 $u(a) = 0$이며, 첫째 식에서 $u'(a) = \frac{1}{P(a)} \ne 0$이다. 따라서 $u$는 상수함수 $0$이 아니고, [[conjugate-point|켤레점]]의 (1)에 의해 켤레점은 정확히 $a < c \le b$이고 $u(c) = 0$인 $c$이다.
:::

:::exercise[강한 극소이지만 전역 최소가 아닌 해]
$\Omega = \mathbb{R}^3$, $L = \frac{1}{2}p^2 - \frac{1}{4}y^4$이고 $a < b$라 하자. 뉴턴 방정식은 $y'' = -y^3$이다.

1. $\rho > 0$이고 $\sqrt{3}\,\rho\,(b - a) < \pi$라 하자. $y_0$이 $[a, b]$ 위의 해이고 모든 $x$에서 $|y_0(x)| < \rho$이면, 모든 $x$에서 $|y(x)| < \rho$이고 $y(a) = y_0(a)$, $y(b) = y_0(b)$이며 $y \ne y_0$인 모든 $y \in \mathsf{PC}^1[a, b]$에서 $\mathfrak{J}_L(y_0) < \mathfrak{J}_L(y)$임을 보여라.
2. $b - a$가 얼마이든 상수함수 $0$은 $A = B = 0$의 변분 문제의 엄격한 강한 극소임을 보여라.
3. $A$, $B$가 어떤 실수이든 이 $L$의 변분 문제에는 전역 최소가 없음을 보여라.
:::

:::solution
**1.** $P = \{u \in \mathbb{R} : |u| < \rho\}$는 최댓값도 최솟값도 갖지 않는 구간이고, $P$에서 $W(u) = \frac{1}{4}u^4$의 이계도함수는 $3u^2 \le 3\rho^2$이다. $k = \sqrt{3}\,\rho$로 두면 $b - a < \frac{\pi}{k}$이다. [[least-action-for-newtonian-motion|뉴턴 방정식의 해와 작용의 최소]]의 (2)를 이 $P$와 $W$, $k$에 쓰면, $y_0$은 값이 모두 $P$에 드는 허용함수 가운데 엄격한 전역 최소이다. 이것이 보일 것이다.

**2.** 상수함수 $0$은 해이다. $\sqrt{3}\,\rho\,(b - a) < \pi$인 $\rho > 0$을 고른다. 1에 의해, 모든 $x$에서 $|y(x) - 0| < \rho$이고 $0$이 아닌 모든 허용함수 $y$에서 $\mathfrak{J}_L(0) < \mathfrak{J}_L(y)$이다. 강한 극소의 정의에서 $\delta = \rho$로 둔 것이다.

**3.** 허용함수 $y_1$을 하나 잡고(예컨대 일차함수) $\eta \in \mathsf{PC}^1_0[a, b]$를 상수함수 $0$이 아닌 것으로 잡는다. 실수 $C$의 함수
$$
\begin{aligned}
\mathfrak{J}_L(y_1 + C\eta) &= \frac{1}{2}\int_a^b (y_1' + C\eta')^2 \\
&\quad - \frac{1}{4}\int_a^b (y_1 + C\eta)^4
\end{aligned}
$$
은 $C$의 사차식이고 $C^4$의 계수는 $-\frac{1}{4}\int_a^b \eta^4 < 0$이다. 따라서 $C$를 키우면 끝없이 작아지고, $\mathfrak{J}_L$은 허용함수의 집합에서 아래로 유계가 아니다. 구간이 아무리 짧아도 그렇다. 높이의 범위를 $|y| < \rho$로 묶은 1에서만 해가 가장 작은 값을 준다.
:::
