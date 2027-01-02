---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[다섯 상황, 다섯 근거]
상황마다 물음에 답하고, 이 단원의 어느 항목의 어느 진술을 썼는지 밝혀라. 이 단원의 선형화로 정할 수 없으면 다른 방법을 찾아라.

1. $\mathbb{R}^n$에서 반응항이 $u(1 - u)$이다. 처음 값이 $1$에 충분히 가까우면 해는 얼마나 빨리 $1$로 돌아가는가?
2. 구간 $(0, 2)$에서 경계값이 $0$이고 반응항이 $u^3 + 2u$이다. 상수 $0$은 안정한가? $f'(0) = 2 > 0$인데도 그런가?
3. 구간 $(0, \pi)$에서 경계값이 $0$이고 반응항이 $u - u^3$이다. 상수 $0$으로 얼마나 많은 해가 가는가?
4. $\mathbb{R}$에서 반응항이 $-u^5$이다. 상수 $0$은 안정한가? 지수적으로 안정한가?
5. 단열된 상자에서 방정식 하나 $\partial_tu = \operatorname{lap}u + f(u)$를 계산했더니 값이 일정한 주기로 오르내리는 것처럼 보였다. 계산을 믿어도 되는가?
:::

:::solution
**1.** $f'(1) = -1 < 0$이므로 [[linearized-stability-of-steady-states|정상해의 선형화 안정성]]의 (1)을 쓴다. 상수 $1$은 $0 < \eta < 1$인 모든 비율 $\eta$로 지수적으로 안정하다. 곧 처음에 벗어난 크기의 $Ce^{-\eta t}$배 이하로 줄어든다. $\eta = 1$은 이 진술에 들어 있지 않다.

**2.** 안정하다. 유계 영역에서는 $f'(0)$을 $0$이 아니라 첫째 디리클레 고윳값과 견주어야 한다. $(0, 2)$의 $\lambda_1 = \frac{\pi^2}{4} \approx 2.467$이고 $f'(0) = 2 < \lambda_1$이므로, 같은 항목의 (2)의 (i)에 의해 $0$은 $0 < \eta < \lambda_1 - 2 \approx 0.467$인 비율 $\eta$로 지수적으로 안정하다. 작은 처음 값에 대한 말이다. 큰 처음 값에서는 $u^3$ 때문에 사정이 다를 수 있다.

**3.** [[chafee-infante-problem|차피–인판테 문제]]에서 $\lambda = 1$인 경우이다. $f'(0) = 1 = \lambda_1$이므로 선형화 안정성의 (2)는 두 갈래 모두 쓸 수 없다. 그러나 차피–인판테 문제의 (3)의 (i)은 $\lambda \le 1$에서 성립하므로, 유계이고 연속인 모든 처음 값에서 해가 고르게 $0$으로 간다.

**4.** $f'(0) = 0$이므로 선형화는 아무것도 정하지 않는다(선형화 안정성의 (5)가 그런 예를 셋 든다). [[spatially-homogeneous-solutions|자리에 관계없는 해와 그것이 만드는 장벽]]의 (3)의 (i)을 쓴다. $y' = -y^5$, $y(0) = M > 0$의 해는
$$
y_M(t) = (M^{-4} + 4t)^{-1/4}
$$
이고 $y_{-M} = -y_M$이다. $|u_0| \le M$이면 $|u(x, t)| \le y_M(t) \le M$이므로 $0$은 안정하고, $y_M(t) \to 0$이므로 점근 안정하다. 처음 값이 상수 $M$이면 등호가 성립하고, 어떤 $\eta > 0$에서도 $e^{\eta t}y_M(t) \to \infty$이다. 그러므로 지수적으로 안정하지는 않다.

**5.** 믿을 수 없다. [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (3)에 의해 시각에 대하여 주기적인 해는 모두 정상해이다. 오르내림이 정말로 되풀이된다면 그것은 방정식의 해가 아니라 계산 방법이 만든 것이다. 아주 느리게 변하는 해를 잘못 읽었을 수도 있으므로, 에너지를 시각마다 계산해 줄어드는지 먼저 본다.
:::

:::exercise[물결의 수에 따라 뒤집히는 분기의 방향]
구간 $(0, \pi)$에서 양 끝이 노이만 조건인 방정식
$$
\partial_tu = \partial_x\partial_xu + \lambda u + 2u^2 + u^3
$$
을 본다. $\lambda$는 실수인 매개변수이고 $0$은 언제나 정상해이다.

1. $0$이 아닌 정상해가 $0$ 가까이에 얼마든지 있을 수 있는 $\lambda$를 모두 구하라.
2. 자연수 $N$마다 $\lambda_0 = N^2$에서 갈라지는 정상해에 대하여 [[bifurcation-of-steady-states-by-shooting|쏘기로 보는 정상해의 분기]]의 $\lambda_2$를 구하라.
3. $N = 1, 2, 3$에서 갈라진 정상해는 $\lambda$가 $N^2$보다 클 때 있는가, 작을 때 있는가? $\lambda = 1.01$과 $\lambda = 8.99$에서 그 높이를 어림하라.
4. $2u^2$을 $bu^2$($b \ne 0$)으로 바꾸면 방향이 바뀌는 $N$은 어디인가? $b = 0$이면 어떤가?
:::

:::solution
**1.** $B(\lambda) = \lambda$이다. 분기 항목의 (3)에 의해 그런 $\lambda$는 어떤 정수 $j \ge 0$에서 $\lambda = j^2$이어야 한다. $j = N \ge 1$이면 $\lambda_0 - j^2 = 0$인 $j$는 $N$ 하나이고 $B' = 1 \ne 0$이므로 (2)에 의해 실제로 갈라진다. $\lambda = 0$에서는 상수 정상해를 본다. $\lambda + 2u + u^2 = 0$의 근 $u = -1 + \sqrt{1 - \lambda}$는 $\lambda \to 0$일 때 $0$으로 간다. 그러므로 답은 $\lambda = 0, 1, 4, 9, \dots$이다.

**2.** 같은 항목의 (4)의 $m = 1$인 식에서 $Q_1 = 2$, $C_1 = 1$, $q = N$이므로
$$
\lambda_2 = \frac{5 \cdot 4}{6N^2} - \frac34 = \frac{10}{3N^2} - \frac34
$$
이다.

**3.** 차례로
$$
\frac{31}{12}, \quad \frac1{12}, \quad -\frac{41}{108}
$$
이다. (4)에 의해 $(\lambda - N^2)\lambda_2 > 0$인 쪽에 둘이 있다. 따라서 $N = 1, 2$에서는 $\lambda > N^2$일 때, $N = 3$에서는 $\lambda < 9$일 때 있다.

정상해는 $s(\cos Nx + o(1))$이고 $s \approx \pm\sqrt{(\lambda - N^2)/\lambda_2}$이다.
$$
\begin{aligned}
\lambda = 1.01 &: \ \sqrt{0.01 \cdot \tfrac{12}{31}} \approx 0.062, \\
\lambda = 8.99 &: \ \sqrt{0.01 \cdot \tfrac{108}{41}} \approx 0.162
\end{aligned}
$$
경계값 문제를 수치로 풀면 왼쪽 끝의 값 $w(0)$은 $\lambda = 1.01$에서 약 $0.0600$과 $-0.0652$, $\lambda = 8.99$에서 약 $0.1601$과 $-0.1640$이다. 두 값의 크기가 조금 다른 것은 $2u^2$이 만드는 다음 차수의 항 때문이다.

뜻은 이렇다. $\lambda$를 천천히 올리며 물결이 하나인 정상해를 기다리면 문턱 $1$을 지나야 나타난다. 물결이 셋인 정상해는 문턱 $9$에 이르기 전에 이미 있고, $9$에서 높이 $0$으로 사라진다.

**4.** $Q_1 = b$이면 $\lambda_2 = \dfrac{5b^2}{6N^2} - \dfrac34$이고, 양수인 것은 정확히 $N^2 < \dfrac{10b^2}{9}$일 때이다. $b = 2$이면 $N^2 < 4.44$, 곧 $N \le 2$이다. $b = 0$이면 모든 $N$에서 $\lambda_2 = -\frac34 < 0$이므로 언제나 문턱 아래에 있다. $N^2 = \dfrac{10b^2}{9}$이면 $\lambda_2 = 0$이어서 이 방법은 방향을 정하지 못한다. 이차항은 물결이 길 때 분기를 오른쪽으로 민다.
:::

:::exercise[반응항의 모양으로 안정성을 읽기]
$f$는 연속미분가능하고 $L > 0$이다. $U$는 $(0, L)$에서 경계값이 $0$이고 안에서 양수인 정상해이며 $m = \max U$이다. $\mu_1$과 $\varphi_1$은 [[linearized-stability-of-steady-states|정상해의 선형화 안정성]]의 (3) 앞에서 정한 것이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   &\int_0^L \bigl(f(U) - Uf'(U)\bigr)\varphi_1 \\
   &\quad = \mu_1\int_0^L U\varphi_1
   \end{aligned}
   $$
2. $0 < s < m$에서 $sf'(s) > f(s)$이면 $U$는 불안정하고, $0 < s < m$에서 $sf'(s) < f(s)$이면 지수적으로 안정함을 보여라.
3. $\mu > 0$이고 $f(s) = \mu e^s$일 때 $\max U \le 1$이면 $U$는 안정함을 보여라.
4. $f(s) = s(1 - s)(s - 0.2)$일 때 2는 어떤 $m$에서 무엇을 말하고, 어떤 $m$에서 아무 말도 하지 않는가?
:::

:::solution
**1.** $-\varphi_1'' - f'(U)\varphi_1 = \mu_1\varphi_1$에 $U$를 곱해 적분한다. $U$와 $\varphi_1$은 양 끝에서 $0$이므로 부분적분을 두 번 하면
$$
\begin{aligned}
-\int_0^L \varphi_1''U &= -\int_0^L \varphi_1U'' \\
&= \int_0^L f(U)\varphi_1
\end{aligned}
$$
이다. 여기서 $\int f'(U)U\varphi_1$을 빼면 보이려는 식이다.

**2.** $(0, L)$에서 $U, \varphi_1 > 0$이므로 $\int U\varphi_1 > 0$이고, $\mu_1$의 부호는 왼쪽 적분의 부호이다. $(0, L)$에서 $0 < U \le m$이다. $sf' > f$가 $(0, m)$에서 성립하면 연속성에 의해 $s = m$에서 $sf' \ge f$이므로 피적분함수는 $0$ 이하이다. 끝점 가까이에서는 $0 < U < m$이므로 그곳에서 음수이다. 따라서 $\mu_1 < 0$이고 선형화 안정성의 (4)에 의해 불안정하다. 부등호가 반대이면 $\mu_1 > 0$이고 (3)에 의해 지수적으로 안정하다. $f(0) = 0$은 쓰지 않았다.

**3.** $sf'(s) - f(s) = \mu(s - 1)e^s$이고 $0 < s < 1$에서 음수이다. $m \le 1$이면 2를 쓸 수 있다. $m > 1$이면 피적분함수의 부호가 바뀌므로 이 방법은 말이 없다. 불안정하다는 뜻이 아니다.

**4.** $s > 0$에서
$$
\frac{sf'(s) - f(s)}{s^2} = \Bigl(\frac{f(s)}s\Bigr)'
$$
이고 $f(s)/s = -s^2 + 1.2s - 0.2$의 도함수는 $1.2 - 2s$이다. 이것은 $s < 0.6$에서 양수이고 $s > 0.6$에서 음수이다. 그러므로 $m \le 0.6$인 정상해는 불안정하다. $m > 0.6$이면 두 가정이 모두 깨져 아무 결론도 없다. 낮은 언덕은 불안정하다는 것만 알 수 있고, 높은 언덕은 다른 방법으로 보아야 한다.

$m$이 얼마든지 작을 수 있는 것은 아니다. $F(s) = \int_0^sf$라 하자. $U'' + f(U) = 0$에 $U'$을 곱해 적분하면 $\frac12(U')^2 + F(U)$는 상수이다. $U = m$인 점에서 $U' = 0$이므로 그 상수는 $F(m)$이고, $x = 0$에서 $\frac12U'(0)^2 = F(m) \ge 0$이다.
$$
F(m) = -\frac{m^2}{4}(m^2 - 1.6m + 0.4)
$$
이므로 $m \ge 0.8 - \sqrt{0.24} \approx 0.310$이다.
:::

:::exercise[서로 돕는 결합과 쫓고 쫓기는 결합]
$g_1, g_2 : \mathbb{R} \to \mathbb{R}$는 연속미분가능하고 $a$, $b$는 $0$이 아닌 실수이며 $d_1, d_2 > 0$이다. 단열된 상자(모든 면이 노이만 면)에서
$$
\begin{aligned}
\partial_tu_1 &= d_1\operatorname{lap}u_1 + g_1(u_1) + au_2, \\
\partial_tu_2 &= d_2\operatorname{lap}u_2 + g_2(u_2) + bu_1
\end{aligned}
$$
를 본다.

1. $ab > 0$이면 시각에 대하여 주기적인 해는 모두 정상해임을 보여라. $d_1$, $d_2$가 달라도 되는가?
2. $ab < 0$이면 1의 방법이 통하지 않음을 보여라.
3. $(0, \pi)$에서 $d_1 = d_2 = 1$, $g_1(s) = g_2(s) = s$, $a = -1$, $b = 1$이라 하자. $x$에도 $t$에도 따르는 주기적인 해를 하나 찾아라.
:::

:::solution
**1.** [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (6)의 (i)을 쓴다. $G_i(s) = \int_0^s g_i$, $c_1 = |b|$, $c_2 = |a|$라 하고
$$
\begin{aligned}
\Phi(u_1, u_2) &= |b|G_1(u_1) + |a|G_2(u_2) \\
&\quad + |b|a\,u_1u_2
\end{aligned}
$$
로 둔다. $a$와 $b$의 부호가 같으므로 $|b|a = |a|b$이다. 그래서
$$
\begin{aligned}
\partial_1\Phi &= |b|(g_1(u_1) + au_2) = c_1f_1, \\
\partial_2\Phi &= |a|g_2(u_2) + |a|b\,u_1 = c_2f_2
\end{aligned}
$$
이다. (6)의 (i)에 의해 에너지가 있고, 그 항목의 (3)이 그대로 성립하므로 주기적인 해는 모두 정상해이다. $d_1$과 $d_2$에는 조건이 없으므로 달라도 된다.

**2.** $\partial_2f_1 \cdot \partial_1f_2 = ab < 0$이므로 (6)의 (ii)에 의해 그런 $\Phi$, $c_1$, $c_2$는 없다. 이것은 방법이 막힌다는 말이지 주기적인 해가 있다는 말은 아니다. 있는지는 따로 보아야 하고, 3이 한 예이다.

**3.** $\cos x$는 양 끝에서 노이만 조건을 만족하고 $(\cos x)'' = -\cos x$이다. 확산의 $-1$과 반응의 $+1$이 지워지므로
$$
u(x, t) = \cos x\,(\cos t, \sin t)
$$
를 넣어 본다. $\partial_x\partial_xu_1 + u_1 - u_2 = -u_2 = -\cos x\sin t = \partial_tu_1$이고, $\partial_x\partial_xu_2 + u_2 + u_1 = u_1 = \cos x\cos t = \partial_tu_2$이다. 주기가 $2\pi$인 해이고 정상해가 아니다.

둘째 성분은 첫째 성분이 많은 곳에서 늘고, 첫째 성분은 둘째 성분이 많은 곳에서 준다. 서로를 쫓는 이런 결합에서는 늘 내려가기만 하는 높이를 정할 수 없다.
:::

:::exercise[처음 에너지로 끝을 맞히기]
[[chafee-infante-problem|차피–인판테 문제]]를 본다. $\lambda > 1$이고 $E$는 에너지이다.
$$
\begin{aligned}
E(v) &= \int_0^\pi \Bigl(\frac12(v')^2 - \frac\lambda2v^2 \\
&\quad + \frac\lambda4v^4\Bigr)dx
\end{aligned}
$$

1. $j^2 < \lambda$이면 $E(U_j) = -\dfrac\lambda4\displaystyle\int_0^\pi U_j^4$임을 보이고, $E(U_1) < E(U_2) < \cdots < 0$임을 보여라.
2. $E(U_j) \ge -\dfrac{\pi(\lambda - j^2)^2}{4\lambda}$임을 보여라.
3. $\lambda = 5$이고 $u_0(x) = \frac12(\sin x + \sin 2x)$라 하자. $u_0$의 부호가 바뀜을 확인하고, 해가 $U_1$이나 $-U_1$로 감을 보여라.
4. 둘 가운데 어느 쪽인가?
:::

:::solution
**1.** [[energy-functional-for-reaction-diffusion|반응확산 방정식의 에너지]]의 (7)에 $v = w = U_j$를 넣으면 $\int(U_j')^2 = \lambda\int(U_j^2 - U_j^4)$이다. $E$에 넣으면 이차항이 지워지고 $-\frac\lambda4\int U_j^4$이 남는다.

크기를 견주자. $\mu > 1$일 때 $\lambda$의 자리에 $\mu$를 놓은 차피–인판테 문제의 $U_1$을 $V_\mu$라 하자. $V_\mu$는 양의 정상해이다. $x$에서의 값이 $V_{\lambda/j^2}(jx)$인 함수는 $[0, \pi/j]$에서 양 끝이 $0$인 $U'' + \lambda(U - U^3) = 0$의 양의 해이다. 이것을 마디마다 홀함수로 이으면 $(0, \pi)$의 정상해이고 영점이 $j - 1$개이며 $0$에서의 기울기가 양수이므로, 차피–인판테 문제의 (1)에 의해 $U_j$이다. $|U_j|$는 마디 $j$개에서 같은 모양이므로
$$
\int_0^\pi U_j^4 = \int_0^\pi V_{\lambda/j^2}^4
$$
이다. $\mu < \mu'$이면 $(0, 1)$에서 $\mu(s - s^3) < \mu'(s - s^3)$이므로 [[diffusive-logistic-equation|확산이 있는 로지스틱 방정식]]의 (3)의 (ii)에 의해 $V_\mu < V_{\mu'}$이다. $j$가 커지면 $\lambda/j^2$이 작아지므로 $\int U_j^4$은 순감소한다. $E(U_j) < 0$인 것은 식에서 바로 보인다.

**2.** 마디 하나는 길이가 $\pi/j$이고 그 양 끝에서 $U_j = 0$이다. [[sturm-liouville-eigenfunction-expansion|스투름–리우빌 문제의 고유함수 전개]]의 (6)과 (7)을 퍼텐셜이 $0$인 경우에 쓰면 마디마다 $\int(U_j')^2 \ge j^2\int U_j^2$이다. 모두 더하면
$$
\begin{aligned}
E(U_j) &\ge \int_0^\pi \Bigl(-\frac{\lambda - j^2}2U_j^2 \\
&\quad + \frac\lambda4U_j^4\Bigr)dx
\end{aligned}
$$
이다. $z = U_j^2$의 이차식 $\frac\lambda4z^2 - \frac{\lambda - j^2}2z$의 최솟값은 $-\frac{(\lambda - j^2)^2}{4\lambda}$이므로 길이 $\pi$를 곱하면 된다.

**3.** $u_0(x) = \frac12\sin x(1 + 2\cos x)$이므로 $x < \frac{2\pi}3$에서 양수, $x > \frac{2\pi}3$에서 음수이다. 그래서 차피–인판테 문제의 (5)는 쓸 수 없다.

에너지를 계산한다. $\int(u_0')^2 = \frac14 \cdot \frac\pi2(1 + 4) = \frac{5\pi}8$이고 $\int u_0^2 = \frac\pi4$이다. $\sin^3x\sin2x$와 $\sin x\sin^32x$는 $x$를 $\pi - x$로 바꾸면 부호가 바뀌므로 적분이 $0$이고
$$
\begin{aligned}
&\int_0^\pi(\sin x + \sin 2x)^4dx \\
&\quad = \frac{3\pi}8 + 6 \cdot \frac\pi4 + \frac{3\pi}8 = \frac{9\pi}4
\end{aligned}
$$
이다. 따라서
$$
\begin{aligned}
E(u_0) &= \frac{5\pi}{16} - \frac{5\pi}8 + \frac54 \cdot \frac1{16} \cdot \frac{9\pi}4 \\
&= -\frac{35\pi}{256} \approx -0.430
\end{aligned}
$$
이다. 2에서 $E(U_2) \ge -\frac\pi{20} \approx -0.157$이다.

$u_0$은 $C^1$이고 양 끝에서 $0$이므로 에너지 항목의 (2)의 (ii)에 의해 모든 $t$에서 $E(u(t)) \le E(u_0)$이다. 차피–인판테 문제의 (4)에 의해 해는 정상해 $W$로 가고, [[convergence-to-steady-states|유계인 해는 정상해로 다가간다]]의 (3)에 의해 $E(W) = \lim E(u(t)) \le E(u_0) < E(U_2) < 0$이다. $\lambda = 5$의 정상해는 $0$, $\pm U_1$, $\pm U_2$이고 $E(-U_j) = E(U_j)$이므로 $W = \pm U_1$이다.

**4.** $U_1$이다. $v(x, t) = -u(\pi - x, t)$라 하자. 반응항이 홀함수이므로 $v$도 이 문제의 해이고, 처음 값은
$$
\begin{aligned}
v(x, 0) &= -\tfrac12(\sin x - \sin 2x) \\
&= u_0(x) - \sin x \le u_0(x)
\end{aligned}
$$
이다. [[reaction-diffusion-on-bounded-domains|반응확산 방정식의 디리클레 문제]]의 (4)에 의해 모든 시각에 $v \le u$이다. $U_1(\pi - x)$도 양의 정상해이므로 $U_1$과 같고, 따라서 $W(\pi - x) = W(x)$이다. $t \to \infty$로 보내면 $-W \le W$이므로 $W \ge 0$이고 $W = U_1$이다.

수치로 풀면 $u(\frac\pi2, 20) \approx 0.9717$로 $U_1$의 높이와 맞는다. 계산한 값은 $E(U_2) \approx -0.105$, $E(U_1) \approx -1.82$이다. 처음 값의 에너지가 이미 $U_2$의 에너지보다 낮으므로 해는 $U_2$가 있는 높이로 다시 올라갈 수 없다.
:::

:::exercise[한쪽 끝만 단열하면]
[[instability-of-nonconstant-neumann-steady-states|상수가 아닌 노이만 정상해의 불안정성]]의 (3)은 양 끝이 모두 단열된 구간에서 안정한 정상해가 상수뿐이라고 말한다. 한쪽 끝만 단열된 문제
$$
\begin{aligned}
&\partial_tu = \partial_x\partial_xu + \lambda(u - u^3) \\
&(0 < x < \tfrac\pi2), \\
&\partial_xu(0, t) = 0, \quad u(\tfrac\pi2, t) = 0
\end{aligned}
$$
을 본다. $\lambda > 1$이고, 처음 값은 $[0, \frac\pi2]$에서 연속이며 $\frac\pi2$에서 $0$인 것만 생각한다. 안정하다는 말은 이런 처음 값에 대하여 같은 뜻으로 쓴다.

1. 이 문제의 해를 짝함수로 늘인 것은 길이 $\pi$인 구간의 디리클레 문제의 해임을 보여라.
2. 상수가 아니고 안정한 정상해가 있음을 보여라.
3. 양 끝을 모두 단열하면 같은 구간, 같은 반응항에서 안정한 정상해는 무엇인가?
4. $0 < \lambda \le 1$이면 2의 정상해는 어떻게 되는가?
:::

:::solution
**1.** 처음 값 $u_0$을 짝함수로 $[-\frac\pi2, \frac\pi2]$에 늘인 것을 $\tilde u_0$이라 하고, 이 구간의 디리클레 문제의 해를 $\tilde u$라 하자. 반응항이 [[global-existence-for-reaction-diffusion-systems|모든 시간의 존재를 얻는 네 가지 방법]]의 (3)의 가정을 $K = 1$로 만족하므로 해는 모든 시각에 있다. $\tilde u(-x, t)$도 처음 값이 $\tilde u_0$인 해이므로 유일성에 의해 $\tilde u$는 $x$에 대하여 짝함수이다. 그래서 $t > 0$에서 $\partial_x\tilde u(0, t) = 0$이고, $[0, \frac\pi2]$로 제한한 것은 섞인 조건의 문제의 해이다. [[reflection-method-for-reaction-diffusion|반사법]]의 (6)에 의해 그런 해는 하나뿐이므로 $u$는 $\tilde u$의 제한이다.

**2.** 구간을 $\frac\pi2$만큼 옮기면 $\tilde u$의 문제는 차피–인판테 문제이다. $\lambda > 1$이므로 [[chafee-infante-problem|차피–인판테 문제]]의 (1)의 $U_1$이 있다. $U_1(\pi - x)$도 영점이 없는 양의 정상해이므로 $U_1$과 같고, 옮긴 것은 짝함수이다. 그 오른쪽 반 $U(x) = U_1(x + \frac\pi2)$는 $U'(0) = 0$, $U(\frac\pi2) = 0$인 정상해이고, $U(0) > 0 = U(\frac\pi2)$이므로 상수가 아니다.

안정성을 보자. 짝함수로 늘이는 일은 $\lVert\cdot\rVert_\infty$를 바꾸지 않는다. 차피–인판테 문제의 (3)의 (ii)에 의해 $U_1$은 지수적으로 안정하므로, $\lVert u_0 - U\rVert_\infty$가 작으면 $\lVert\tilde u(t) - U_1(\cdot + \frac\pi2)\rVert_\infty$가 지수적으로 작아지고, 제한한 $u(t) - U$도 그렇다.

**3.** 정리의 (3)에 의해 안정한 정상해는 $f(p) = 0$, $f'(p) \le 0$인 상수 $p$이다. $f'(0) = \lambda > 0$, $f'(\pm1) = -2\lambda < 0$이므로 $0$은 빠지고, [[linearized-stability-of-steady-states|정상해의 선형화 안정성]]의 (1)에 의해 $\pm1$은 실제로 안정하다.

두 결과는 어긋나지 않는다. 정리의 가정은 양 끝의 노이만 조건이다. 오른쪽 벽이 값을 $0$에 붙들어 놓으면 $1$에 머물고 싶은 안쪽과 벽 사이에 비탈이 있을 수밖에 없고, 그 비탈은 옮겨 갈 곳이 없다.

**4.** 1은 그대로 성립하고, 차피–인판테 문제의 (3)의 (i)에 의해 늘인 해가 모두 $0$으로 간다. 그러므로 정상해는 $0$뿐이다. 벽이 안쪽을 이기는 경우이다.
:::
