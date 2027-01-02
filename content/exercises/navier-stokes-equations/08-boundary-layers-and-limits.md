---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[물속에서 끄는 얇은 판]
길이 $L = 0.5\ \mathrm{m}$, 폭 $0.3\ \mathrm{m}$인 얇은 판을 물속에서 판의 면과 나란한 방향으로 속도 $U = 0.2\ \mathrm{m/s}$로 끈다. 물은 $\nu = 10^{-6}\ \mathrm{m^2/s}$, $\rho = 1000\ \mathrm{kg/m^3}$이다. 판과 함께 움직이는 사람이 보면 판은 멈춰 있고 물이 $U$로 흐른다. 흐름이 [[blasius-boundary-layer|블라시우스의 해]]의 (5)의 모양이라고 본다.

1. 두 면이 받는 마찰력의 합을 구하라. $f''(0) \approx 0.332$를 쓴 값과, 그 항목의 (3)의 범위만 쓴 값을 함께 적어라.
2. 판을 끄는 데 드는 일률을 구하라. 앞쪽 몇 분의 몇이 마찰력의 절반을 받는가?
3. 뒤쪽 끝에서 판에서 멀어지는 쪽으로 밀려나는 속도를 구하라. $\beta \approx 1.72$이다. $U$와 견주어라.
:::

:::solution
**1.** $R_L = UL/\nu = 10^5$이다. 폭 $1$마다 한 면의 힘이 $\dfrac{2f''(0)}{\sqrt{R_L}}\rho U^2L$이므로 폭이 $0.3\ \mathrm{m}$인 두 면에서는
$$
\begin{aligned}
&\frac{4f''(0)}{316.2} \cdot 1000 \cdot 0.04 \\
&\quad \cdot 0.5 \cdot 0.3\ \mathrm{N} \\
&= 0.0759\,f''(0)\ \mathrm{N}
\end{aligned}
$$
이다. $f''(0) \approx 0.332$이면 약 $0.025\ \mathrm{N}$이다. 이것은 수치로 계산한 $f''(0)$을 쓴 값이다. 증명된 범위 $0.32 < f''(0) < 0.35$만 쓰면 $0.024\ \mathrm{N}$보다 크고 $0.027\ \mathrm{N}$보다 작다.

**2.** 일률은 힘에 속도를 곱한 $0.025 \cdot 0.2 \approx 5.0 \times 10^{-3}\ \mathrm{W}$이다. 앞쪽 끝에서 $x$까지의 마찰력은 $\int_0^x s^{-1/2}ds = 2\sqrt{x}$에 비례한다. $\sqrt{x} = \frac12\sqrt{L}$이면 $x = L/4$이다. 앞쪽 $4$분의 $1$이 절반을 받는다.

**3.** 그 항목의 (5)에서 멀리서의 $v$는 $\frac\beta2\sqrt{\nu U/L}$이다.
$$
\begin{aligned}
&0.86\sqrt{\frac{10^{-6} \cdot 0.2}{0.5}}\ \mathrm{m/s} \\
&\approx 5.4 \times 10^{-4}\ \mathrm{m/s}
\end{aligned}
$$
이고 $U$의 $0.3\%$쯤이다. 벽에서 느려진 물이 차지한 자리만큼 바깥의 물이 밀려난다. 이 속도가 작다는 것은 바깥 흐름을 일정한 $U$로 둔 것과 어긋나지 않는다.
:::

:::exercise[바깥 속도가 거듭제곱일 때]
$c > 0$, $m \ge 0$이고 바깥 흐름이 $U(x) = cx^m$($x > 0$)이다. 정상인 경계층에서 층 안의 속도가 어디서나 같은 모양이라고 짐작한다. 세 번 연속미분가능한 $f$로
$$
\begin{aligned}
\eta &= y\sqrt{\frac{U}{\nu x}}, \\
\psi &= \sqrt{\nu Ux}\,f(\eta), \\
u &= \partial_y\psi, \quad v = -\partial_x\psi
\end{aligned}
$$
로 둔다.

1. $(u, v)$가 [[prandtl-boundary-layer-equations|프란틀의 경계층 방정식]]을 만족하는 것이
   $$
   \begin{aligned}
   &f''' + \frac{m + 1}{2}ff'' \\
   &\quad + m(1 - f'^2) = 0
   \end{aligned}
   $$
   와 같은 말임을 보여라. 벽과 멀리서의 조건은 무엇인가?
2. 벽에서의 식인 그 항목의 (3)으로 1을 확인하라.
3. $m = 1$이고 $f$가 1의 방정식과 $f(0) = f'(0) = 0$을 만족한다고 하자. 층의 두께가 $x$에 따르지 않고, 알맞은 압력을 잡으면 $(u, v)$가 나비에–스토크스 방정식을 정확히 만족함을 보여라.
:::

:::solution
**1.** $U' = mU/x$이고 $\partial_x\eta = \frac{m - 1}{2x}\eta$, $\partial_x\sqrt{\nu Ux} = \frac{m + 1}{2x}\sqrt{\nu Ux}$이다. 그러므로 $u = Uf'$이고
$$
\begin{aligned}
v &= -\frac12\sqrt{\frac{\nu U}{x}}\,\bigl((m + 1)f \\
&\qquad + (m - 1)\eta f'\bigr)
\end{aligned}
$$
이다. 발산은 $\partial_x\partial_y\psi - \partial_y\partial_x\psi = 0$이다. 계산하면
$$
\begin{aligned}
u\,\partial_xu &= \frac{U^2}{x}\Bigl(mf'^2 \\
&\qquad + \frac{m - 1}{2}\eta f'f''\Bigr), \\
v\,\partial_yu &= -\frac{U^2}{2x}\bigl((m + 1)ff'' \\
&\qquad + (m - 1)\eta f'f''\bigr), \\
\nu\,\partial_y^2u &= \frac{U^2}{x}f'''
\end{aligned}
$$
이고 $-\partial_xP = UU' = mU^2/x$이다. 앞의 두 식을 더하면 $\eta f'f''$의 항이 지워진다. 방정식을 $U^2/x$으로 나누면
$$
mf'^2 - \frac{m + 1}{2}ff'' = m + f'''
$$
이고, 이것이 적힌 식이다. 벽에서 $u = v = 0$인 조건은 $f(0) = f'(0) = 0$이고, 멀리서 $u \to U$인 조건은 $\eta \to \infty$일 때 $f' \to 1$이다. $m = 0$이면 평평한 판의 방정식이다.

**2.** 벽에서 $f = f' = 0$이므로 1의 식은 $f'''(0) = -m$이다. 그러면 $\nu\,\partial_y^2u = -mU^2/x = -UU'$이고, 이것은 (3)의 식이다. $m > 0$이면 바깥 흐름이 빨라지고 압력이 흐름을 밀어 준다. 그래서 $\partial_yu$는 벽에서 멀어지면서 바로 줄어들기 시작한다.

**3.** $m = 1$이면 $\eta = y\sqrt{c/\nu}$이고 $x$가 들어 있지 않다. 두께는 $\sqrt{\nu/c}$쯤으로 일정하다. $u = cxf'(\eta)$이므로 $\partial_x^2u = 0$이고, $v = -\sqrt{\nu c}\,f(\eta)$는 $y$만의 함수이다.

첫째 성분에서 버린 항 $\nu\,\partial_x^2u$가 $0$이므로 첫째 방정식은 정확하다. 둘째 방정식은
$$
v\,v' = -\partial_yp + \nu v''
$$
이다. $P(x) = -\frac12c^2x^2$에 $y$만의 함수를 더한
$$
p = P(x) + \nu v'(y) - \frac12v(y)^2
$$
로 두면 둘째 방정식이 성립하고 $\partial_xp = P'$이므로 첫째 방정식은 그대로이다. 경계층 방정식은 압력이 층을 가로질러 변하지 않는다고 보지만, 정확한 해에서는 $\nu$에 비례하는 만큼 변한다. $v'$과 $v^2$이 각각 $c$와 $\nu c$의 크기이기 때문이다.
:::

:::exercise[좁은 틈에서 나오는 물줄기]
벽이 없고 멀리서 유체가 멈춰 있으면 $U = 0$이고 $P$는 상수이다. 원점의 좁은 틈에서 $x$의 방향으로 나오는 평면의 물줄기를 프란틀의 경계층 방정식으로 본다. $\alpha > 0$이고 $x > 0$, $y \in \mathbb{R}$에서
$$
\begin{aligned}
\xi &= \frac{y}{3\sqrt\nu\,x^{2/3}}, \\
\psi &= 2\alpha\sqrt\nu\,x^{1/3}\tanh(\alpha\xi), \\
u &= \partial_y\psi, \quad v = -\partial_x\psi
\end{aligned}
$$
로 둔다.

1. $u\,\partial_xu + v\,\partial_yu = \nu\,\partial_y^2u$임을 보여라.
2. $J = \int_{-\infty}^{\infty}u^2\,dy$가 $x$에 따르지 않고 $J = \frac{16}{9}\sqrt\nu\,\alpha^3$임을 보여라.
3. 너비가 $1\ \mathrm{mm}$인 틈에서 물($\nu = 10^{-6}\ \mathrm{m^2/s}$)이 $0.2\ \mathrm{m/s}$로 나온다. 곧 $J = 4 \times 10^{-5}\ \mathrm{m^3/s^2}$이다. $x = 10\ \mathrm{cm}$에서 가운데의 속도와, 속도가 그 절반이 되는 $y$를 구하라.
4. 3의 자리를 지나는 유량 $\int u\,dy$를 틈에서 나온 유량과 견주어라. 물이 더 많아진 까닭은 무엇인가?
:::

:::solution
**1.** $F(\xi) = 2\alpha\tanh(\alpha\xi)$로 쓰면 $F' = 2\alpha^2 - \frac12F^2$이므로 $F'' = -FF'$이고 $F''' = -FF'' - F'^2$이다. $\psi = \sqrt\nu\,x^{1/3}F$에서
$$
\begin{aligned}
u &= \frac13x^{-1/3}F', \\
v &= \frac{\sqrt\nu}{3}x^{-2/3}(2\xi F' - F)
\end{aligned}
$$
이다. 왼쪽을 계산하면
$$
\begin{aligned}
u\,\partial_xu &= -\frac{x^{-5/3}}{27}F'(F' + 2\xi F''), \\
v\,\partial_yu &= \frac{x^{-5/3}}{27}(2\xi F' - F)F''
\end{aligned}
$$
이므로 합은 $-\frac{1}{27}x^{-5/3}(F'^2 + FF'')$이다. 오른쪽은 $\nu \cdot \frac13x^{-1/3} \cdot \frac{F'''}{9\nu x^{4/3}} = \frac{1}{27}x^{-5/3}F'''$이고 둘은 같다.

**2.** $\operatorname{sech}s = 1/\cosh s$로 쓰면 $u = \frac{2\alpha^2}{3}x^{-1/3}\operatorname{sech}^2(\alpha\xi)$이고 $dy = \frac{3\sqrt\nu}{\alpha}x^{2/3}d(\alpha\xi)$이다. $\int_{-\infty}^{\infty}\operatorname{sech}^4s\,ds = \bigl[\tanh s - \frac13\tanh^3s\bigr]_{-\infty}^{\infty} = \frac43$이므로
$$
\begin{aligned}
J &= \frac{4\alpha^4}{9}x^{-2/3} \cdot \frac{3\sqrt\nu}{\alpha}x^{2/3} \cdot \frac43 \\
&= \frac{16}{9}\sqrt\nu\,\alpha^3
\end{aligned}
$$
이다. 밀도를 곱한 $\rho J$는 물줄기가 나르는 운동량이다. 벽이 없고 압력이 일정하여 운동량을 바꿀 힘이 없다.

**3.** $\alpha^3 = \frac{9}{16} \cdot \frac{4 \times 10^{-5}}{10^{-3}} = 0.0225$이므로 미터와 초를 쓴 값으로 $\alpha = 0.282$이다. $x = 0.1$에서 가운데의 속도는 $\frac{2\alpha^2}{3}x^{-1/3} = 0.0531 \cdot 2.154 \approx 0.114\ \mathrm{m/s}$이다. $\operatorname{sech}^2s = \frac12$인 $s$는 $\ln(1 + \sqrt2) = 0.881$이므로
$$
\begin{aligned}
y &= \frac{0.881}{\alpha} \cdot 3\sqrt\nu\,x^{2/3} \\
&\approx 2.0\ \mathrm{mm}
\end{aligned}
$$
이다.

**4.** $\int u\,dy = \psi(x, \infty) - \psi(x, -\infty) = 4\alpha\sqrt\nu\,x^{1/3}$이고 $x = 0.1\ \mathrm{m}$에서 $5.2 \times 10^{-4}\ \mathrm{m^2/s}$이다. 틈에서 나온 것은 $2 \times 10^{-4}\ \mathrm{m^2/s}$이므로 $2.6$배이다. $y \to \infty$일 때 $v \to -\frac{2\alpha}{3}\sqrt\nu\,x^{-2/3} < 0$이고 $y \to -\infty$일 때는 부호가 반대이다. 물줄기가 점성으로 둘레의 물을 끌고 가므로 양쪽에서 물이 들어온다. 운동량은 그대로인데 나르는 물이 많아지므로 속도는 느려진다.

이 해에는 틈의 너비가 들어 있지 않고 $x \to 0$에서 가운데의 속도가 끝없이 커진다. 그러므로 틈의 바로 앞에서는 쓸 수 없고, 너비에 견주어 먼 곳에서 쓰는 어림이다.
:::

:::exercise[무엇을 말할 수 있는가]
다음마다 이 단원의 어느 결과를 쓰면 되는지 고르고, 묻는 것에 답하라. 쓸 수 없으면 까닭을 적어라. 3과 4에서 $\Omega$는 평면의 연결이고 경계가 매끄러운 유계 열린집합이다.

1. 주기 상자에서 오일러 방정식의 매끄러운 주기해 $v$를 $[0, T]$까지 안다. 평균은 $0$이다. $u^\nu$가 $v(0)$에서 시작하면 $\nu\int_0^T\lVert \mathsf{D}u^\nu \rVert^2$은 얼마나 빨리 $0$으로 가는가?
2. 1에서 $v$가 $[0, T)$에서만 매끄럽고 $t \to T$일 때 $v$의 기울기가 끝없이 커진다. $[0, T]$에서 같은 결론을 얻는가?
3. $\Omega$에서 벽을 따라 미끄러지는 매끄러운 오일러 흐름 $v$가 있고 $\lVert u_0^\nu - v(0) \rVert \to 0$이다. $u^\nu$는 $v$로 다가가는가?
4. 3에서 시각 $T$의 속도만 재었더니 모든 $h \in H$에서 $\langle u^\nu(T), h \rangle \to \langle v(T), h \rangle$이었다. 도중의 시각에서는 어떤가?
5. 정상 흐름 $U$에서 $\nu < \nu_E(U)$임을 계산하였다. $U$는 작은 흔들림에도 무너지는가?
:::

:::solution
**1.** [[vanishing-viscosity-without-boundary|벽이 없을 때 점성을 0 으로 보내기]]의 (3)을 쓴다. 처음 속도가 $v(0)$과 같으므로 $0 < \nu \le 1$에서 $\nu$의 상수배 이하이다.

**2.** 그 정리를 $[0, T]$에서 쓸 수 없다. 가정이 $[0, T]$ 전체에서 이계 편도함수까지 연속인 $v$를 요구한다. $T' < T$인 $[0, T']$마다는 쓸 수 있지만 상수가 $T'$에 따라 커진다.

**3.** 이 단원의 결과로는 알 수 없다. [[kato-criterion|카토의 판정]]의 (2)는 다가가는 것이 벽 가까이의 띠에서 소산이 사라지는 것과 같은 말이라고 한다. 그 조건이 성립한다고는 하지 않는다.

**4.** 카토의 판정의 (2)에서 (나)이면 (가)이다. 그러므로 $[0, T]$의 모든 시각에서 $H$의 노름으로 고르게 다가간다. 마지막 시각의 약한 정보 하나가 도중의 강한 정보를 준다.

**5.** 그렇게 말할 수 없다. [[energy-stability-of-viscous-flow|에너지로 재는 안정성]]의 (4)는 처음의 짧은 시간에 에너지가 커지는 흔들림이 있다고만 한다. 그 흔들림이 나중에도 커지는지는 말하지 않는다. $\nu > \nu_E(U)$였다면 (3)에서 흔들림이 사라진다고 할 수 있다.
:::

:::exercise[기름이 흐르는 틈]
너비가 $2a$인 틈 $\lvert x_2 \rvert < a$에 드는 평면의 유계 열린집합 $\Omega$에서 바탕 흐름을 $U = \bigl(U_m(1 - x_2^2/a^2), 0\bigr)$으로 둔다. $U_m > 0$은 가운데의 속도이다. 흔들림은 $\Omega$의 경계에서 $0$이다.

1. $\Lambda \le U_m/a$임을 보여라.
2. $\dfrac{U_ma}{\nu} < \dfrac{\pi^2}{4}$이면 모든 흔들림이 지수적으로 사라짐을 보여라.
3. $a = 1\ \mathrm{mm}$이고 기름의 $\nu = 10^{-4}\ \mathrm{m^2/s}$이다. 2가 보장하는 $U_m$의 한계를 구하라. $U_m = 0.1\ \mathrm{m/s}$이면 흔들림의 크기가 $10$분의 $1$이 되는 데 얼마면 충분한가?
4. 1에서 생산의 크기를 잰 방법이 이 흐름에서 손해를 보는 곳은 어디인가?
:::

:::solution
**1.** $\partial_2U_1 = -2U_mx_2/a^2$이고 다른 편도함수는 $0$이다. 그러므로
$$
\begin{aligned}
-\langle e(U)\xi, \xi \rangle &= \frac{2U_mx_2}{a^2}\xi_1\xi_2 \\
&\le \frac{2U_m}{a} \cdot \frac{\lvert\xi\rvert^2}{2} \\
&= \frac{U_m}{a}\lvert\xi\rvert^2
\end{aligned}
$$
이다. $\lvert x_2 \rvert < a$와 $2\lvert\xi_1\xi_2\rvert \le \lvert\xi\rvert^2$을 썼다.

**2.** $\Omega$는 너비가 $2a$인 띠에 들므로 [[energy-stability-of-viscous-flow|에너지로 재는 안정성]]의 (2)의 (i)에서
$$
\begin{aligned}
\nu_E(U) &\le \frac{U_m}{a} \cdot \frac{(2a)^2}{\pi^2} \\
&= \frac{4U_ma}{\pi^2}
\end{aligned}
$$
이다. 조건은 오른쪽이 $\nu$보다 작다는 것이다. 평면이므로 그 항목의 (3)의 (ii)에 의해 모든 흔들림이 $e^{-(\nu - \nu_E(U))\lambda_1t}$의 비율로 사라진다.

**3.** 한계는 $U_m < \frac{\pi^2}{4} \cdot \frac{10^{-4}}{10^{-3}}\ \mathrm{m/s} \approx 0.247\ \mathrm{m/s}$이다. $U_m = 0.1\ \mathrm{m/s}$이면 $U_ma/\nu = 1$이고 $\nu - \nu_E(U) \ge (1 - 4/\pi^2)\nu = 5.95 \times 10^{-5}\ \mathrm{m^2/s}$이다. [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (1)에서 $\lambda_1 \ge \pi^2/(2a)^2 = 2.47 \times 10^6\ \mathrm{m^{-2}}$이므로 감소율은 $147\ \mathrm{s^{-1}}$ 이상이다. $\ln 10/147 \approx 0.016\ \mathrm{s}$이면 충분하다.

**4.** $\lvert\partial_2U_1\rvert$이 가장 큰 곳은 벽이고, 흔들림은 벽에서 $0$이다. 가운데에서는 반대로 $\partial_2U_1 = 0$이다. 1은 가장 큰 층밀림을 어디서나 쓰므로 실제의 생산보다 크게 잡는다. 푸앵카레 부등식의 등호가 나오는 모양도 생산이 가장 큰 모양과 다르고, 발산이 $0$이라는 조건도 쓰지 않았다. 그러므로 $\pi^2/4$은 충분조건일 뿐이고, 이보다 빠르면 불안정하다는 뜻이 아니다.
:::

:::exercise[처음 속도가 약하게만 다가갈 때]
$n = 2$인 주기 상자에서 오일러 방정식의 해 $v = 0$과 견준다. 자연수 $m$마다 처음 속도를 $u_0^{(m)} = J_Q(\sin mx_2, 0)$으로 두고, 점성 $\nu_m > 0$인 해를 $u^{(m)}$이라 하자. $\nu_m \to 0$이다.

1. $u_0^{(m)}$은 $H$에서 $0$으로 약하게 수렴하지만 노름으로는 수렴하지 않음을 보여라. $u^{(m)}$을 구하라.
2. $\nu_m = m^{-2}$일 때 $\nu_m\int_0^T\lVert \mathsf{D}u^{(m)} \rVert^2\,dt$의 극한을 구하라.
3. $\nu_m = m^{-3}$일 때 그 극한을 구하라. 이때 $u^{(m)}$은 $v$로 수렴하는가?
4. [[vanishing-viscosity-without-boundary|벽이 없을 때 점성을 0 으로 보내기]]의 어느 가정이 깨졌는가? 그 항목의 (1)은 여기서도 참인가?
:::

:::solution
**1.** $u_0^{(m)}$은 서로 직교하고 $\lVert u_0^{(m)} \rVert^2 = 4\pi^2 \cdot \frac12 = 2\pi^2$이다. 크기가 일정한 직교인 벡터의 열이므로 $0$으로 약하게 수렴하고([[weak-convergence-in-a-hilbert-space|힐베르트 공간의 약한 수렴]]의 (7)), 노름이 $0$으로 가지 않으므로 노름으로는 수렴하지 않는다. 층밀림 흐름에서는 대류항이 $0$이므로
$$
u^{(m)}(t) = e^{-\nu_mm^2t}u_0^{(m)}
$$
이다. 이것은 매끄러운 주기해가 주고, 평면의 약한 해는 하나뿐이다.

**2.** $\lVert \mathsf{D}u^{(m)}(t) \rVert^2 = 2\pi^2m^2e^{-2\nu_mm^2t}$이므로
$$
\begin{aligned}
&\nu_m\int_0^T\lVert \mathsf{D}u^{(m)} \rVert^2\,dt \\
&= \pi^2(1 - e^{-2\nu_mm^2T})
\end{aligned}
$$
이다. $\nu_mm^2 = 1$이면 $m$에 관계없이 $\pi^2(1 - e^{-2T}) > 0$이다. 점성이 $0$으로 가도 없어지는 에너지는 줄지 않는다.

**3.** $\nu_mm^2 = \frac1m$이므로 2의 식은 $0$으로 간다. 그러나 $\lVert u^{(m)}(t) \rVert = \sqrt2\,\pi e^{-t/m} \to \sqrt2\,\pi$이므로 $u^{(m)}$은 $v = 0$으로 수렴하지 않는다. 소산이 사라진다는 것만으로는 수렴을 얻지 못한다. 처음 속도가 노름으로 다가간다는 가정이 따로 필요하다.

**4.** (3)의 가정 $\lVert u_0^\nu - v(0) \rVert \to 0$이 깨졌다. 약한 수렴으로 바꿀 수 없다는 것을 2와 3이 보인다. (1)은 참이다. $v = 0$이면 $K = L = 0$이고 $a = \sqrt2\,\pi$이므로 (1)은 $\lVert u^{(m)}(t) \rVert \le \sqrt2\,\pi$라는 말이 된다. 참이지만 오른쪽이 $0$으로 가지 않는다.
:::

:::exercise[벽의 기울기가 얼마나 커도 되는가]
$\Omega$는 단위 원판이고, [[kato-criterion|카토의 판정]]의 가정이 성립하며 $\nu \to 0$일 때 $\lVert u_0^\nu - v(0) \rVert \to 0$이라 하자. $u^\nu(t)$가 $0 < t \le T$에서 $\Omega$의 연속미분가능한 벡터장으로 주어지고, 수 $C_0$과 $a \ge 0$이 있어 모든 $\nu \in (0, 1]$, $0 < t \le T$와 $\operatorname{dist}(x, \partial\Omega) < \nu$인 $x$에서 $\lvert\partial_ju_i^\nu(x, t)\rvert \le C_0\nu^{-a}$이라 하자.

1. $a < 1$이면 $\sup_{0 \le t \le T}\lVert u^\nu(t) - v(t) \rVert \to 0$임을 증명하라.
2. $u_0^\nu = v(0)$이고 $a = \frac12$이면 이 차가 $\nu^{1/4}$의 상수배 이하임을 보여라. 충분히 작은 $\nu$에서 말하면 된다.
3. $a = \frac12$은 어떤 층의 모양에 해당하는가? 수렴이 깨지려면 벽 가까이의 기울기가 어떠해야 하는가?
:::

:::solution
**1.** 카토의 판정에서 $c = 1$로 둔다. $0 < \nu \le 1$일 때 띠 $S_\nu = \{1 - \nu < \lvert x \rvert < 1\}$의 넓이는 $\pi(1 - (1 - \nu)^2) \le 2\pi\nu$이다. 편도함수가 네 개이므로
$$
\begin{aligned}
X_\nu &= \nu\int_0^T\lVert \mathsf{D}u^\nu \rVert_{S_\nu}^2\,dt \\
&\le \nu \cdot T \cdot 4C_0^2\nu^{-2a} \cdot 2\pi\nu \\
&= 8\pi C_0^2T\,\nu^{2 - 2a}
\end{aligned}
$$
이다. $a < 1$이면 $\nu \to 0$일 때 $X_\nu \to 0$이다. 이것이 (2)의 (라)이고, (가)와 같은 말이다.

**2.** $\lVert u_0^\nu \rVert = \lVert v(0) \rVert$이므로 (1)의 $R$가 있다. $X_\nu \le C_1\nu$이므로 (1)의 오른쪽은
$$
C(0 + \nu^{1/2} + C_1^{1/2}\nu^{1/2} + C_1\nu)
$$
이하이고, $\nu \le 1$이면 $\nu^{1/2}$의 상수배이다. 제곱근을 취한다.

**3.** 두께가 $\sqrt\nu$인 층에서 속도가 $1$쯤 변하면 기울기가 $\nu^{-1/2}$쯤이다. 프란틀의 경계층의 모양이다. 수렴이 깨진다면 $a < 1$인 어떤 $a$로도 위처럼 누를 수 없어야 한다. 곧 벽에서 $\nu$만큼의 거리 안에서 기울기가 $\nu$의 모든 거듭제곱 $\nu^{-a}$($a < 1$)의 상수배보다 커지는 일이 있어야 한다. 대략 두께가 $\nu$인 더 얇은 층에서 속도가 눈에 띄게 변한다는 뜻이다. 그런 일이 일어나는지는 이 계산이 말해 주지 않는다.
:::
