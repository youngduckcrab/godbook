---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[한쪽으로 치우쳐 당긴 줄]
길이가 $3$인 줄의 $x = 1$을 높이 $1$까지 당겼다가 놓는다. 곧 $0 \le x \le 1$에서 $f(x) = x$, $1 \le x \le 3$에서 $f(x) = \frac{3 - x}{2}$이고 처음 속도는 $0$, $c = 1$이며 양 끝은 $0$이다. 해는 $f$의 홀인 $6$-주기 연장 $\widetilde{f}$로 만든 연속인 약한 해 $u$로 읽는다.

1. 당긴 자리의 높이 $u(1, t)$를 $0 \le t \le 6$에서 구하라. 이 점은 언제 멈추어 있는가?
2. $u$의 에너지를 구하라.
3. 2의 값을 두 가지로 계산하여 $\displaystyle\sum_{k=1}^{\infty} \frac{1}{k^2}\Bigl(\sin\frac{k\pi}{3}\Bigr)^2$을 구하라.
:::

:::solution
**1.** [[weak-solutions-of-the-wave-equation-on-the-line|연속함수의 약한 해와 평행사변형 등식]]의 (5)에 의해 $u(1, t) = \frac12\bigl(\widetilde{f}(1 + t) + \widetilde{f}(1 - t)\bigr)$이다. $|y| \le 1$이면 $\widetilde{f}(y) = y$이다. $1 \le y \le 3$이면 $\widetilde{f}(y) = \frac{3 - y}{2}$이고, $3 \le y \le 5$에서도 $\widetilde{f}(y) = -f(6 - y) = \frac{3 - y}{2}$로 같은 식이다.

$0 \le t \le 2$이면 $1 + t \in [1, 3]$, $1 - t \in [-1, 1]$이므로
$$
\begin{aligned}
u(1, t) &= \frac12\Bigl(\frac{2 - t}{2} + 1 - t\Bigr) \\
&= 1 - \frac{3t}{4}
\end{aligned}
$$
이다. $2 \le t \le 3$이면 $1 - t \in [-2, -1]$이고 $\widetilde{f}(1 - t) = -f(t - 1) = \frac{t - 4}{2}$이므로
$$
\begin{aligned}
u(1, t) &= \frac12\Bigl(\frac{2 - t}{2} + \frac{t - 4}{2}\Bigr) \\
&= -\frac12
\end{aligned}
$$
이다. $\widetilde{f}$는 홀함수이고 주기가 $6$이므로 $u(1, 6 - t) = u(1, t)$이고, $3 \le t \le 6$의 값은 이것을 뒤집은 것이다. 따라서 $2 \le t \le 4$에서 멈추어 있고, 나머지 시간에는 한결같은 속력 $\frac34$으로 움직인다. 처음 높이의 반까지밖에 내려가지 않는다.

**2.** $f(0) = f(3) = 0$이고 $f$는 유계인 계단 함수를 적분한 것이므로 $J_\Omega f \in \mathbf{H}^1(\Omega)$이다($\Omega = (0, 3)$, [[sobolev-functions-on-an-interval|구간 위의 소볼레프 공간]]의 (3)). [[finite-energy-solutions-of-the-wave-equation|유한 에너지 해]]의 (5)에 의해 $u$는 유한 에너지 해이고, (2)에 의해 에너지는 처음의 것과 같다.
$$
\begin{aligned}
\mathfrak{E} &= \frac12\int_0^3 f'^2 \\
&= \frac12\Bigl(1 + 2 \cdot \frac14\Bigr) = \frac34
\end{aligned}
$$

**3.** $e_k(x) = \sqrt{2/3}\,\sin\frac{k\pi x}{3}$, $\omega_k = \frac{k\pi}{3}$이다. 구간을 $x = 1$에서 나누어 두 번 부분적분하면 기울기가 $1$에서 $-\frac12$로 바뀌는 것만 남아
$$
\int_0^3 f(x)\sin\frac{k\pi x}{3}\,dx = \frac{3}{2\omega_k^2}\sin\frac{k\pi}{3}
$$
이다. 따라서 $a_k^2 = \frac23 \cdot \frac{9}{4\omega_k^4}\bigl(\sin\frac{k\pi}{3}\bigr)^2$이고, (2)의 급수에서
$$
\begin{aligned}
\frac34 &= \frac12\sum_{k=1}^{\infty} \omega_k^2a_k^2 \\
&= \frac34\sum_{k=1}^{\infty} \frac{9}{k^2\pi^2}\Bigl(\sin\frac{k\pi}{3}\Bigr)^2
\end{aligned}
$$
이다. 그러므로 구하는 합은 $\dfrac{\pi^2}{9}$이다.
:::

:::exercise[약한 해의 제곱]
$c = 1$이다.

1. $\max\{x, t\}$와 $|x| + |t|$가 각각 연속인 약한 해인지 판정하라.
2. $u$가 연속인 약한 해라 하자. $u^2$도 연속인 약한 해인 것은 정확히 연속함수 $F : \mathbb{R} \to \mathbb{R}$가 있어 모든 점에서 $u(x, t) = F(x + t)$이거나 모든 점에서 $u(x, t) = F(x - t)$일 때임을 보여라.
:::

:::solution
[[weak-solutions-of-the-wave-equation-on-the-line|연속함수의 약한 해와 평행사변형 등식]]의 (1)과 (2)를 쓴다. $\xi = x + t$, $\eta = x - t$로 쓰면 평행사변형 등식은 $(\xi_1, \eta_1)$과 $(\xi_2, \eta_2)$의 값의 합이 $(\xi_1, \eta_2)$와 $(\xi_2, \eta_1)$의 값의 합과 같다는 것이다.

**1.** $\max\{x, t\} = \frac12(x + t) + \frac12|x - t|$이므로 (2)의 꼴이고 연속인 약한 해이다.

$|x| + |t|$에서는 가운데가 $(0, 2)$인 네 점을 본다. $(1, 2)$, $(-1, 2)$의 $(\xi, \eta)$는 $(3, -1)$, $(1, -3)$이고, $(0, 3)$, $(0, 1)$의 것은 $(3, -3)$, $(1, -1)$이다. 앞의 두 값의 합은 $3 + 3 = 6$인데 뒤의 두 값의 합은 $3 + 1 = 4$이다. 평행사변형 등식이 깨지므로 약한 해가 아니다. 가운데를 원점으로 잡으면 네 점의 값이 모두 같아 깨진 것이 보이지 않는다. 등식은 모든 평행사변형에서 확인해야 한다.

**2.** (2)에 의해 $u = F(\xi) + H(\eta)$이고 $F$, $H$는 연속이다. $F_i = F(\xi_i)$, $H_i = H(\eta_i)$로 쓰면
$$
\begin{aligned}
&(F_1 + H_1)^2 + (F_2 + H_2)^2 \\
&\quad - (F_1 + H_2)^2 - (F_2 + H_1)^2 \\
&= 2(F_1 - F_2)(H_1 - H_2)
\end{aligned}
$$
이다. 제곱한 항은 모두 지워지기 때문이다. $u^2$이 연속인 약한 해인 것은 정확히 이 값이 모든 $\xi_1$, $\xi_2$, $\eta_1$, $\eta_2$에서 $0$일 때이다.

$H$가 상수가 아니면 $H_1 \ne H_2$인 $\eta_1$, $\eta_2$를 잡아 $F$가 상수임을 안다. 그래서 둘 가운데 하나는 상수이고, 그 상수를 다른 쪽에 더하면 $u$는 말한 꼴이다. 거꾸로 $u = F(x + t)$이거나 $u = F(x - t)$이면 $u^2$도 같은 꼴이므로 (2)에 의해 약한 해이다.

한쪽으로만 가는 파동은 어떤 연속함수를 씌워도 여전히 파동이다. 두 방향의 파동이 만나면 제곱 같은 비선형 연산이 곧바로 겹치기를 깨뜨린다.
:::

:::exercise[에너지가 유한하지 않은 처음 모양]
$\Omega = (0, \pi)$, $c = 1$이고 $f(x) = x^{1/3}(\pi - x)$, $g = 0$이다.

1. $f$의 홀인 $2\pi$-주기 연장을 처음 모양으로 하고 $x = 0$과 $x = \pi$에서 $0$인 연속인 약한 해 $u$가 있음을 보이고, $u(x, \pi)$를 구하라.
2. 초깃값이 $(J_\Omega f, 0)$인 유한 에너지 해는 없음을 보여라.
:::

:::solution
**1.** $f$는 $[0, \pi]$에서 연속이고 두 끝에서 $0$이므로 연장 $\widetilde{f}$도 연속이다. [[weak-solutions-of-the-wave-equation-on-the-line|연속함수의 약한 해와 평행사변형 등식]]의 (5)에 의해 $u(x, t) = \frac12\bigl(\widetilde{f}(x + t) + \widetilde{f}(x - t)\bigr)$는 연속인 약한 해이다. $\widetilde{f}$가 홀함수이고 $\widetilde{f}(\pi + y) = -\widetilde{f}(\pi - y)$이므로 두 끝에서 $0$이다. 또 $0 \le x \le \pi$에서
$$
\begin{aligned}
u(x, \pi) &= \widetilde{f}(x + \pi) = -f(\pi - x) \\
&= -(\pi - x)^{1/3}x
\end{aligned}
$$
이다. 왼쪽 끝에 있던 가파른 곳이 오른쪽 끝으로 옮겨 갔다.

**2.** 유한 에너지 해의 처음 모양은 $\mathbf{H}^1_0(\Omega)$의 원소이므로 $J_\Omega f \in \mathbf{H}^1(\Omega)$이어야 한다. 그러면 구간 위의 소볼레프 공간 항목의 (2)에 의해 이 원소를 주는 연속함수는 하나뿐이므로 $f$이고, 어떤 실수 $C$에 대하여 $0 < x \le \pi$에서 $|f(x) - f(0)| \le C\sqrt{x}$이다. 그런데
$$
\frac{f(x)}{\sqrt{x}} = x^{-1/6}(\pi - x)
$$
는 $x \to 0^+$일 때 한없이 커진다. 어긋나므로 그런 해는 없다.

꺾인 것과 가파른 것은 다르다. 앞 문제의 세모꼴처럼 기울기가 유계이면 에너지가 유한하다. 여기서는 끝에서 기울기가 너무 빨리 커져 줄을 이 모양으로 당기는 데 드는 일이 유한하지 않다. 그래도 연속인 약한 해라는 뜻으로는 파동이다.
:::

:::exercise[좌우를 반대로 미는 힘과 공명]
$\Omega = (0, \pi)$, $c = 1$이고 초깃값은 $0$이다. 외력은 $h(t) = \cos(\omega t)\,\varphi$이고 $\varphi$는 $0 < x < \frac{\pi}{2}$에서 $1$, $\frac{\pi}{2} < x < \pi$에서 $-1$인 함수가 주는 원소이다. $\omega > 0$이다.

1. 에너지가 유계가 아닌 $\omega$를 모두 구하라. 고유진동수 $1, 2, 3, \dots$ 가운데 몇 분의 몇이 공명을 일으키는가?
2. $\omega = 1$일 때 모든 시각에서 통하는 에너지의 상한을 하나 구하라.
3. $\omega = 2$일 때 $\displaystyle\lim_{t \to \infty} \frac{\mathfrak{E}(t)}{t^2}$을 구하라.
:::

:::solution
$e_k(x) = \sqrt{2/\pi}\,\sin kx$이고 $\omega_k = k$이다.
$$
\begin{aligned}
&\int_0^{\pi/2} \sin kx\,dx - \int_{\pi/2}^{\pi} \sin kx\,dx \\
&\quad = \frac{1 - 2\cos\frac{k\pi}{2} + \cos k\pi}{k}
\end{aligned}
$$
이다. $k$가 홀수이면 $0$, $k$가 $4$의 배수이면 $0$, $k$를 $4$로 나눈 나머지가 $2$이면 $\frac4k$이다. 따라서 $\varphi_k$는 $k = 2, 6, 10, \dots$일 때만 $0$이 아니고 그때 $\varphi_k = \frac4k\sqrt{2/\pi}$이다.

**1.** [[forced-finite-energy-solutions|외력을 받는 유한 에너지 해와 공명]]의 (4)의 (ii), (iii)에 의해 에너지가 유계가 아닌 것은 정확히 $\omega = k$이고 $\varphi_k \ne 0$일 때, 곧 $\omega = 2, 6, 10, \dots$일 때이다. 고유진동수의 넷 가운데 하나꼴이다.

**2.** $\omega = 1$은 고유진동수이지만 $\varphi_1 = 0$이다. $\varphi_k \ne 0$인 $k$에서 $|k - 1|$의 최솟값은 $\delta = 1$이고 $\lVert \varphi \rVert^2 = \pi$이므로, (4)의 (iii)에 의해 $\mathfrak{E}(t) \le \frac{5\pi}{2}$이다.

**3.** $u = v + w$로 나눈다. $v$는 $\varphi$를 $\varphi_2e_2$로 바꾼 것의 해, $w$는 $\varphi - \varphi_2e_2$로 바꾼 것의 해이다. $w$의 에너지는 (4)의 (iii)에 의해 유계이다. 계수마다 따로 세면 $\mathfrak{E}$는 $v$와 $w$의 에너지의 합이다. $v$의 계수는 $y = \frac{\varphi_2}{4}t\sin 2t$이고
$$
\begin{aligned}
&\tfrac12\bigl(y'^2 + 4y^2\bigr) = \frac{\varphi_2^2}{32}\bigl(4t^2 \\
&\quad + 4t\sin 2t\cos 2t + (\sin 2t)^2\bigr)
\end{aligned}
$$
이다. $t^2$으로 나누어 $t \to \infty$로 보내면 $\frac{\varphi_2^2}{8}$이고 $\varphi_2^2 = 4 \cdot \frac{2}{\pi} = \frac{8}{\pi}$이므로 극한은 $\dfrac{1}{\pi}$이다.

줄 전체를 한 방향으로 밀면 $\omega = 1$에서 공명하고, 반씩 반대로 밀면 $\omega = 1$에서는 공명하지 않고 $2$에서 공명한다. 힘의 모양이 어느 정상파와 닮았는지가 정한다.
:::

:::exercise[어느 쪽으로 출발해도]
$F(s) = s^2$인 방정식 $\partial_t\partial_tu = c^2\,\partial_x\partial_xu + u^2$을 생각한다. $T^*$는 최대 존재 시각이다.

1. $T > 0$이고 초깃값이 상수 $f = \frac{6}{T^2}$, $g = \frac{12}{T^3}$일 때 $T^*$를 구하라.
2. $A > 0$이고 $f = -A$, $g = 0$이면 처음에 해는 음수이다. 이 해도 유한한 시각에 폭발함을 보여라.
3. [[global-solutions-of-a-defocusing-wave-equation|에너지가 막아 주는 경우]]의 정리는 왜 여기에 쓸 수 없는가?
:::

:::solution
초깃값이 상수이면 아무 양수나 주기이므로 [[semilinear-wave-equation-on-the-line|1차원 반선형 파동방정식의 국소 존재]]의 (5)의 (i)에 의해 $u$는 $x$에 따르지 않는다. $u(x, t) = y(t)$이고 $y'' = y^2$이다.

**1.** $y(t) = \frac{6}{(T - t)^2}$은 $y' = \frac{12}{(T - t)^3}$, $y'' = \frac{36}{(T - t)^4} = y^2$을 만족하고 초깃값이 맞는다. $0 < T' < T$이면 $[0, T']$에서 유계이므로 $T^* \ge T$이다. $T^* > T$라면 같은 항목의 (3)의 (i)에 의해 $[0, T]$에서 유계인 해가 있고, (2)의 (ii)에 의해 그것은 $0 \le t < T$에서 $y$와 같다. $y$는 유계가 아니므로 어긋난다. 따라서 $T^* = T$이다.

**2.** $T^* = \infty$라 하자. $y'' = y^2 \ge 0$이므로 $y'$은 줄지 않고, $y''(0) = A^2 > 0$이므로 $b = y'(1) > 0$이다. $t \ge 1$에서 $y(t) \ge y(1) + b(t - 1)$이므로 $y(t_1) > 0$인 $t_1 \ge 1$이 있고, 그 뒤로 $y > 0$, $y' > 0$이다. 한편
$$
\frac{d}{dt}\Bigl(y'^2 - \frac23y^3\Bigr) = 2y'(y'' - y^2) = 0
$$
이고 처음 값이 $\frac23A^3$이므로 늘 $y'^2 = \frac23(y^3 + A^3)$이다. $t \ge t_1$에서 $y' \ge \sqrt{\frac23}\,y^{3/2}$이고
$$
\begin{aligned}
\frac{d}{dt}\,y^{-1/2} &= -\frac12y^{-3/2}y' \\
&\le -\frac{1}{\sqrt{6}}
\end{aligned}
$$
이다. 그러면 $t \ge t_1 + \sqrt{6}\,y(t_1)^{-1/2}$에서 양수인 $y^{-1/2}$이 $0$ 이하가 되어 어긋난다. 따라서 $T^* < \infty$이다.

**3.** $F = -V'$, $V(0) = 0$이면 $V(s) = -\frac13s^3$이고 $s > 0$에서 음수이다. $V \ge 0$이라는 가정이 깨진다. 힘 $s^2$은 $u$의 부호와 상관없이 늘 위로 민다. $s < 0$에서는 $0$ 쪽으로 당기는 힘이어서 막아 줄 것 같지만, $0$을 지나는 순간 밀어 올리는 힘으로 바뀐다. 한쪽에서만 막아 주는 것으로는 모자란다.
:::

:::exercise[방법을 고르라: 언제까지 있는 해인가]
직선에서 $c = 1$인 방정식 $\partial_t\partial_tu = \partial_x\partial_xu + F(u)$ 셋이다. $f$는 두 번, $g$는 한 번 연속미분가능하다. 저마다 해가 모든 시각에 있는지 판정하고, 쓸 방법과 까닭을 적어라. 물음도 답하라.

1. $F(s) = -\sinh s$이고 $f$, $g$는 어떤 닫힌구간 밖에서 $0$이다. $|u|$를 시각과 상관없는 수로 누를 수 있는가?
2. $F(s) = s^2$이고 $f$, $g$는 공통의 주기 $L > 0$을 가지며, 한 주기의 평균이 차례로 $m_0 > 0$과 $m_1$이고 $m_1^2 \ge \frac23m_0^3$, $m_1 > 0$이다. 모양은 모른다. $T^*$의 상한을 $m_0$으로 적어라.
3. $F(s) = \dfrac{s}{1 + s^2}$이고 $f$, $f'$, $g$는 유계이다. 해는 시각과 상관없이 유계인가?
:::

:::solution
**1.** **방법을 정한다.** $F' = -\cosh$가 유계가 아니므로 립시츠 조건을 쓸 수 없다. 힘이 늘 $0$ 쪽을 향하므로 퍼텐셜 에너지를 본다. $V(s) = \cosh s - 1$로 두면 $F = -V'$이고 $V(0) = 0$, $V \ge 0$이다. [[global-solutions-of-a-defocusing-wave-equation|에너지가 막아 주는 반선형 파동방정식의 전체 해]]의 (2)에 의해 $T^* = \infty$이다.

또 $V(s) \ge \frac12s^2$이다. 차 $\cosh s - 1 - \frac12s^2$은 $0$에서 값과 도함수가 $0$이고 이계도함수가 $\cosh s - 1 \ge 0$이기 때문이다. 그래서 같은 항목의 (3)의 (ii)를 $m = 1$로 쓰면 모든 점과 모든 $t \ge 0$에서 $|u| \le \sqrt{E_0}$이다.

**2.** **방법을 정한다.** 퍼텐셜이 $-\frac13s^3$이라 에너지로 막을 수 없고, 힘이 커지므로 폭발을 의심한다. 모양을 모르고 평균만 알므로 평균이 만족하는 부등식을 찾는다.

$0 \le t < T^*$에서 $y(t) = \frac1L\int_0^L u(x, t)\,dx$라 하자. [[semilinear-wave-equation-on-the-line|1차원 반선형 파동방정식의 국소 존재]]의 (5)의 (i)에 의해 $u$도 주기가 $L$이므로 $\partial_x\partial_xu$의 한 주기 적분은 $0$이고, 코시–슈바르츠 부등식에 의해
$$
y'' = \frac1L\int_0^L u(x, t)^2\,dx \ge y^2
$$
이다. $y'' \ge 0$이므로 $y' \ge m_1 > 0$이고 $y \ge m_0 > 0$이다. $y'^2 - \frac23y^3$의 도함수는 $2y'(y'' - y^2) \ge 0$이고 처음 값은 $m_1^2 - \frac23m_0^3 \ge 0$이므로 $y' \ge \sqrt{\frac23}\,y^{3/2}$이다. 따라서 $y^{-1/2}$의 도함수는 $-\frac{1}{\sqrt{6}}$ 이하이고
$$
0 < y(t)^{-1/2} \le m_0^{-1/2} - \frac{t}{\sqrt{6}}
$$
이다. 이것이 모든 $0 \le t < T^*$에서 성립하므로
$$
T^* \le \sqrt{\frac{6}{m_0}}
$$
이다. 앞 문제의 1의 상수 초깃값에서는 $m_0 = \frac{6}{T^2}$, $m_1^2 = \frac{144}{T^6} = \frac23m_0^3$이고 $T^* = T$이므로 이 상한은 더 줄일 수 없다.

**3.** **방법을 정한다.** $F = -V'$인 $V$는 $-\frac12\ln(1 + s^2)$이라 음수이므로 에너지로는 막을 수 없다. 그렇다고 폭발하는 것도 아니다. 힘이 얼마나 빨리 커지는지를 본다.
$$
|F'(s)| = \frac{|1 - s^2|}{(1 + s^2)^2} \le 1
$$
이므로 $F$는 립시츠이고, 같은 항목의 (4)에 의해 $T^* = \infty$이다.

유계인 것은 아니다. $f = 1$, $g = 0$이면 $u = y(t)$이고 $y'' = \frac{y}{1 + y^2}$이다. $y \ge 1$인 동안 $y'' > 0$이므로 $y$는 계속 커지고, $y'(1) > 0$이며 그 뒤로 $y'$은 줄지 않으므로 $y$는 적어도 일차식만큼 커진다. 모든 시각에 있다는 것과 유계라는 것은 다른 말이다.
:::
