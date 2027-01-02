---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[다섯 차원의 네제곱]
$n = 5$이고 $f = 0$, $g(x) = \lVert x \rVert^4$이다.

1. [[wave-equation-in-odd-dimensions|홀수 차원의 파동방정식]]의 (3)으로 해를 구하라.
2. 구한 식이 방정식과 초깃값을 만족하는지 확인하라. $\varphi(x) = \lVert x \rVert^2$과 $\lVert x \rVert^4$의 라플라시안만 있으면 된다.
:::

:::solution
**1.** $r = ct$로 쓰면
$$
\begin{aligned}
&\lVert x + r\omega \rVert^4 \\
&\ = \bigl(\lVert x \rVert^2 + r^2 + 2r\langle x, \omega \rangle\bigr)^2
\end{aligned}
$$
이다. 펼쳐서 평균하면 $\langle x, \omega \rangle$의 일차항은 없어지고, [[spherical-mean-in-rn|ℝⁿ 의 구면 위의 평균]]의 (3)에 의해 $\mathsf{m}(\langle x, \omega \rangle^2) = \frac15\lVert x \rVert^2$이므로
$$
\begin{aligned}
&M_g = \lVert x \rVert^4 + 2r^2\lVert x \rVert^2 + r^4 \\
&\qquad + \tfrac45r^2\lVert x \rVert^2 \\
&\ = \lVert x \rVert^4 + \tfrac{14}{5}c^2t^2\lVert x \rVert^2 + c^4t^4
\end{aligned}
$$
이다. $u = tM_g + \frac{t^2}{3}\,\partial_tM_g$에서 $t^k$의 항은 $1 + \frac{k}{3}$배가 되고 $t$가 하나 더 붙으므로
$$
\begin{aligned}
u(x, t) &= t\lVert x \rVert^4 + \tfrac{14}{3}c^2t^3\lVert x \rVert^2 \\
&\quad + \tfrac73c^4t^5
\end{aligned}
$$
이다.

**2.** $n = 5$에서 $\operatorname{lap}\lVert x \rVert^2 = 10$이고 $\operatorname{lap}\lVert x \rVert^4 = 4(4 + 3)\lVert x \rVert^2 = 28\lVert x \rVert^2$이다. 따라서
$$
\begin{aligned}
c^2\operatorname{lap} u &= 28c^2t\lVert x \rVert^2 + \tfrac{140}{3}c^4t^3, \\
\partial_t\partial_tu &= 28c^2t\lVert x \rVert^2 + \tfrac{140}{3}c^4t^3
\end{aligned}
$$
이고 둘이 같다. $t = 0$에서 값은 $0$, 속도는 $\lVert x \rVert^4$이다.
:::

:::exercise[잦아드는 힘이 남기는 진동]
$n$은 자연수이고, $\mathbb{R}^n \times [0, \infty)$에서 초깃값이 $0$, $0$이고 외력이 $h(x, t) = e^{-t}\sin x_1$인 해를 $w$라 하자.

1. [[duhamel-principle-for-the-wave-equation|뒤아멜 원리]]로 $w$를 구하라.
2. 힘은 $0$으로 가는데 $w$는 그렇지 않다. $x$를 고정하고 오래 기다리면 $w(x, t)$는 어떤 진동에 가까워지는가? 그 진폭을 구하라.
:::

:::solution
**1.** 처음 모양이 $0$, 처음 속도가 $e^{-s}\sin x_1$인 해는 $P(x, \tau, s) = \frac{e^{-s}}{c}\sin(c\tau)\sin x_1$이다. 방정식과 초깃값을 만족하는 것은 바로 확인된다. 따라서
$$
\begin{aligned}
&w(x, t) \\
&\ = \frac{\sin x_1}{c}\int_0^t e^{-s}\sin\bigl(c(t - s)\bigr)\,ds
\end{aligned}
$$
이다. 적분을 구하면
$$
\begin{aligned}
&w(x, t) = \frac{\sin x_1}{1 + c^2} \\
&\ \cdot \Bigl(e^{-t} - \cos ct + \frac{\sin ct}{c}\Bigr)
\end{aligned}
$$
이다. 괄호를 $y(t)$라 하면 $y'' + c^2y = (1 + c^2)e^{-t}$이고 $y(0) = 0$, $y'(0) = -1 + 1 = 0$이므로 맞다.

**2.** $e^{-t}$의 항만 없어지므로 $w(x, t)$와
$$
\frac{\sin x_1}{1 + c^2}\Bigl(\frac{\sin ct}{c} - \cos ct\Bigr)
$$
의 차는 $0$으로 간다. 이것은 $\cos ct$와 $\sin ct$의 일차결합이므로 진폭은 계수의 제곱의 합의 제곱근이다.
$$
\begin{aligned}
&\frac{|\sin x_1|}{1 + c^2}\sqrt{1 + \frac{1}{c^2}} \\
&\quad = \frac{|\sin x_1|}{c\sqrt{1 + c^2}}
\end{aligned}
$$
힘이 그쳐도 그동안 넣은 것은 파동으로 남는다. 마찰이 없기 때문이다.
:::

:::exercise[위로만 미는데 내려가는 곳]
$h : \mathbb{R}^n \times [0, \infty) \to \mathbb{R}$는 뒤아멜 원리의 가정을 만족하고 $h \ge 0$이다. $w$는 초깃값이 $0$, $0$이고 외력이 $h$인 해이다.

1. $n$이 $1$, $2$, $3$ 가운데 하나이면 $w \ge 0$임을 보여라.
2. $n = 4$, $c = 1$이고
   $$
   \begin{aligned}
   h(x, t) &= \bigl(\tfrac12 - t\bigr)_+ \\
   &\quad \cdot (1 - \lVert x \rVert^2)_+^4
   \end{aligned}
   $$
   이면 $w(0, 2) < 0$임을 보여라($s_+ = \max(s, 0)$이다).
:::

:::solution
[[duhamel-principle-for-the-wave-equation|뒤아멜 원리]]의 (1)에 의해 $w(x, t) = \int_0^t P(x, t - s, s)\,ds$이고, $P(\cdot, \cdot, s)$는 처음 모양이 $0$, 처음 속도가 $h(\cdot, s) \ge 0$인 해이다.

**1.** $n \le 3$이면 [[wave-equation-in-the-plane|평면의 파동방정식의 푸아송 공식]]의 (4)에 의해 $\tau \ge 0$에서 $P(x, \tau, s) \ge 0$이다. $0 \le s \le t$이면 $t - s \ge 0$이므로 적분은 $0$ 이상이다.

**2.** $n = 4$이면 뒤아멜 원리의 $m$은 $3$이고, $h$는 연속이며 $x$에 대한 삼계 이하의 편도함수가 연속이므로 가정을 만족한다. $g(x) = (1 - \lVert x \rVert^2)_+^4$의 해를 $v$라 하면 $P(0, \tau, s) = (\frac12 - s)_+v(0, \tau)$이다. [[wave-equation-in-even-dimensions|짝수 차원의 파동방정식]]의 (4)의 (i)을 $k = 2$, $R = 1$로 쓰면 $\tau > 1$일 때
$$
\begin{aligned}
&v(0, \tau) \\
&\ = -A_4\int_{B(0,1)} \tfrac{g(y)\,dy}{(\tau^2 - \lVert y \rVert^2)^{3/2}} < 0
\end{aligned}
$$
이다. $(\frac12 - s)_+$가 $0$이 아닌 것은 $s < \frac12$일 때뿐이고, 그때 $\tau = 2 - s > \frac32$이다. 따라서
$$
\begin{aligned}
&w(0, 2) \\
&\ = \int_0^{1/2} \bigl(\tfrac12 - s\bigr)v(0, 2 - s)\,ds < 0
\end{aligned}
$$
이다(약 $-0.0002$이다). 네 차원에서는 위로 민 힘의 늦은 꼬리가 아래를 향한다.
:::

:::exercise[세 차원에서는 제곱의 적분이 커지지 않는다]
$u$는 $\mathbb{R}^3 \times [0, \infty)$에서 파동방정식의 해이고, 초깃값 $f$, $g$는 매끄러우며 $C(0, R)$ 밖에서 $0$이다($R > 0$).

1. $|f| \le K$, $\lVert \operatorname{grad} f \rVert \le L$, $|g| \le N$이면 $ct \ge R$인 모든 $t$에서 다음을 보여라.
   $$
   \begin{aligned}
   &\int_{\mathbb{R}^3} u(x, t)^2\,dx \\
   &\ \le \frac{8\pi R^5}{3c^2}\Bigl(\frac{cK}{R} + cL + N\Bigr)^2
   \end{aligned}
   $$
2. 직선에서는 같은 말이 거짓이다. $n = 1$이고 $\int g \ne 0$이면 $\int_{\mathbb{R}} u(x, t)^2\,dx$가 $t$와 함께 한없이 커짐을 보여라. 1의 증명에서 어느 단계가 달라지는가?
:::

:::solution
**1.** 크기와 부피를 따로 센다. [[decay-of-waves|파동의 줄어듦]]의 (1)의 (ii)에서 $\frac1t \le \frac cR$이므로
$$
\begin{aligned}
&|u(x, t)| \\
&\ \le \frac{R^2}{2c^2t}\Bigl(\frac Kt + cL + N\Bigr) \\
&\ \le \frac{R^2}{2c^2t}\Bigl(\frac{cK}{R} + cL + N\Bigr)
\end{aligned}
$$
이다. [[huygens-principle|하위헌스 원리]]의 (1)의 (i)에 의해 $u(\cdot, t)$는 $ct - R < \lVert x \rVert < ct + R$인 껍질 밖에서 $0$이고, $ct \ge R$이므로 그 부피는
$$
\begin{aligned}
&\frac{4\pi}{3}\bigl((ct + R)^3 - (ct - R)^3\bigr) \\
&\ = \frac{8\pi R}{3}\bigl(3c^2t^2 + R^2\bigr) \\
&\ \le \frac{32\pi R}{3}\,c^2t^2
\end{aligned}
$$
이다. $|u|$의 어림을 제곱해 부피를 곱하면 $t$가 지워지고
$$
\frac{R^4}{4c^4t^2} \cdot \frac{32\pi R}{3}c^2t^2 = \frac{8\pi R^5}{3c^2}
$$
이므로 주장이다.

**2.** [[decay-of-waves|파동의 줄어듦]]의 (3)에 의해 $|x| \le ct - R$이면 $u(x, t) = \frac{1}{2c}\int g$이므로
$$
\begin{aligned}
&\int_{\mathbb{R}} u(x, t)^2\,dx \\
&\ \ge \frac{2(ct - R)}{4c^2}\Bigl(\int g\Bigr)^2
\end{aligned}
$$
이고 오른쪽은 한없이 커진다. 달라지는 단계는 둘이다. 직선에서는 값이 작아지지 않고, 파동이 지나간 속도 비지 않는다. 세 차원에서는 값의 제곱이 $t^{-2}$으로 줄고 껍질의 부피가 $t^2$으로 늘어 꼭 비긴다.
:::

:::exercise[처음 속도도 모인다]
공간이 세 차원이다. $\eta : \mathbb{R} \to \mathbb{R}$는 매끄럽고 $0 \le \eta \le 1$이며 $|s| \ge 1$에서 $0$이고 영함수가 아니다. $0 < \varepsilon \le \frac12$에 대하여
$$
g_\varepsilon(x) = \eta\Bigl(\frac{\lVert x \rVert - 1}{\varepsilon}\Bigr)
$$
라 하고, 초깃값이 $0$, $g_\varepsilon$인 해를 $u_\varepsilon$이라 하자.

1. 모든 $\varepsilon$과 $(x, t)$에서 $|u_\varepsilon(x, t)| \le |t|$임을 보여라.
2. $\Lambda$가 $\eta'$의 최댓값이면 $|ct - 1| < \varepsilon$인 어떤 $t$에서 $\partial_tu_\varepsilon(0, t) \ge \frac{(1 - \varepsilon)\Lambda}{\varepsilon}$임을 보여라.
3. $u$를 소리의 속도 퍼텐셜로 보면 1과 2는 압력에 대하여 무엇을 말하는가?
:::

:::solution
**1.** $|g_\varepsilon| \le 1$이고 처음 모양은 $0$이므로 [[kirchhoff-formula-for-the-wave-equation|키르히호프 공식]]의 (3)에서 바로 나온다.

**2.** $\hat{g}(s) = \eta(\frac{|s| - 1}{\varepsilon})$은 $s = 0$ 가까이에서 $0$이므로 매끄러운 짝함수이다. [[radial-waves|3차원의 구면파]]의 (2)에 의해 $u_\varepsilon(0, t) = t\,\hat{g}(ct)$이고
$$
\begin{aligned}
&\partial_tu_\varepsilon(0, t) \\
&\quad = \hat{g}(ct) + ct\,\hat{g}'(ct)
\end{aligned}
$$
이다. $\eta$는 영함수가 아니고 $\pm1$에서 $0$이므로 평균값 정리에 의해 $\Lambda > 0$이고, $\eta'(s_0) = \Lambda$인 $s_0$은 $(-1, 1)$에 있다. $ct = 1 + \varepsilon s_0$이면 $ct > 1 - \varepsilon > 0$이므로
$$
\begin{aligned}
&\partial_tu_\varepsilon(0, t) \\
&\quad = \eta(s_0) + \frac{1 + \varepsilon s_0}{\varepsilon}\,\Lambda \\
&\quad \ge \frac{(1 - \varepsilon)\Lambda}{\varepsilon}
\end{aligned}
$$
이다.

**3.** [[models-of-the-wave-equation|막과 소리와 전자기장의 모형]]의 (2)에서 압력은 $p = -\rho_0\,\partial_tu$이다. 처음의 압력은 크기가 $\rho_0$ 이하이고 공기는 정지해 있었는데($u = 0$이므로 $\operatorname{grad} u = 0$), 얇은 껍질이 원점으로 모이는 순간의 압력은 처음 압력의 몇 배든 될 수 있다. 퍼텐셜은 유계로 남아도 그 시각 미분은 그렇지 않다.
:::

:::exercise[방법을 고르라: 외력이 있는 네 물음]
네 물음에 저마다 어떤 방법을 쓸지 까닭과 함께 정하고 답하라. 해의 식을 끝까지 구해야 하는 것은 많지 않다. 초깃값을 말하지 않은 것은 $0$, $0$이다.

1. 세 차원에서 $\lVert y \rVert \le 1$이면 $\psi(y) = (1 - \lVert y \rVert^2)^3$, 그 밖에서 $\psi = 0$이다. 외력이 $h(x, t) = \psi(x)$일 때, $\lVert x \rVert = 4$인 점에서 $ct \ge 5$인 시각의 값은 얼마인가?
2. 평면에서 외력이 $h(x, t) = \sin(x_1x_2 + t)$이다. 모든 $x$에서 $|w(x, 2)| \le 2$인가?
3. 직선에서 $h$는 두 번 연속미분가능하고 $x \ge 0$이면 모든 $t$에서 $h(x, t) = 0$이다. $x = 5$인 점은 적어도 언제까지 정지해 있는가?
4. 세 차원에서 $c = 1$, 외력은 없고 초깃값은 $f = 0$과 $C(0, 1)$ 밖에서 $0$인 두 번 연속미분가능한 $g$이며 $|g| \le 1$이다. 공간의 **모든** 점에서 $|u(x, t)| \le \frac{1}{100}$이 되는 것은 언제부터라고 말할 수 있는가? 원점에서만 물으면 어떠한가?
:::

:::solution
**1. 정지한 원천의 공식을 쓴다.** 외력이 시각에 따르지 않고, 신호가 모두 도착한 뒤($ct \ge \lVert x \rVert + 1$)를 묻는다. 시각에 대한 적분을 할 것 없이 [[retarded-potential|지연 퍼텐셜]]의 (4)에 의해 값은 $\frac{1}{4\pi c^2}\int \frac{\psi(y)}{\lVert x - y \rVert}\,dy$이다.

$\lVert x - y \rVert^{-1}$은 $y$의 함수로서 $B(0, 4)$에서 조화이므로([[fundamental-solution-of-the-laplacian|라플라시안의 기본해]]의 (1)의 (i)), 반지름이 $r \le 1$인 구면 위의 평균은 중심의 값 $\frac14$이다. $\psi$는 거리만의 함수이므로 극좌표로
$$
\begin{aligned}
&\int \frac{\psi(y)}{\lVert x - y \rVert}\,dy \\
&\ = \frac14 \cdot 4\pi\int_0^1 r^2(1 - r^2)^3\,dr \\
&\ = \frac{16\pi}{315}
\end{aligned}
$$
이다. 답은 $\frac{4}{315c^2}$이다.

**2. 크기만 어림한다.** 묻는 것은 값이 아니라 크기의 한계이고 $|h| \le 1$이다. 원판 위의 적분을 계산할 까닭이 없다. 지연 퍼텐셜의 (3)에 의해 $|w(x, 2)| \le \frac{2^2}{2} \cdot 1 = 2$이다. 그렇다.

**3. 영향이 미치는 곳만 본다.** $h$의 식을 모르므로 계산할 수 없다. [[duhamel-principle-for-the-wave-equation|뒤아멜 원리]]의 (4)의 (ii)에 의해, $0 \le s \le t$이고 $|y - 5| \le c(t - s)$인 모든 $(y, s)$에서 $h = 0$이면 $w(5, t) = 0$이다. $ct \le 5$이면 그런 $y$는 $0$ 이상이므로 조건이 성립한다. 적어도 시각 $\frac5c$까지 정지해 있다.

**4. 모든 점이면 줄어듦의 어림, 한 점이면 하위헌스 원리이다.** 외력이 없으므로 뒤아멜 원리는 쓸 데가 없고, $g$를 모르므로 키르히호프 공식을 계산할 수도 없다. 모든 점에서의 크기는 [[decay-of-waves|파동의 줄어듦]]의 (1)의 (ii)가 준다. $R = N = 1$, $K = L = 0$이므로 $t \ge 1$에서 $|u(x, t)| \le \frac{1}{2t}$이고, $t \ge 50$이면 충분하다.

원점에서는 [[huygens-principle|하위헌스 원리]]의 (1)의 (i)에 의해 $t \ge 1$이면 벌써 $u(0, t) = 0$이다. 먼저의 물음에서 오래 기다려야 하는 까닭은 파동이 있는 껍질이 계속 옮겨 가며 그 위의 값은 천천히만 줄기 때문이다.
:::
