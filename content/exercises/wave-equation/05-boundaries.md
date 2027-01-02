---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[메아리로 높이 재기]
$n = 3$이고 바닥 $x_3 = 0$에서 $\partial_3u = 0$이다. 높이 $h > 0$인 점 $a = (0, 0, h)$의 둘레, 곧 $a$까지의 거리가 $\rho$보다 작은 곳에서만 $0$이 아닌 처음 속도로 소리가 났다. $0 < \rho < h$이고 처음 모양은 $0$이며, 처음 속도는 두 번 연속미분가능하다. 듣는 점은 $p = (d, 0, b)$이고 $b > 0$이다.

1. $c = 1$, $h = 1$, $d = 4$, $b = 2$일 때 곧바로 온 소리와 메아리는 각각 어느 시간 동안만 들릴 수 있는가? 두 시간이 겹치지 않는 $\rho$의 범위를 구하라.
2. 두 소리의 시간의 가운데를 $T_1 < T_2$라 하자. $d$를 몰라도 $T_1$, $T_2$, $b$, $c$에서 $h$를 구할 수 있음을 보여라.
3. $h$와 $b$를 고정하고 $d$를 바꿀 때 $c(T_2 - T_1)$이 가장 큰 곳은 어디이고 그 값은 얼마인가?
:::

:::solution
거울점은 $a^* = (0, 0, -h)$이다. [[reflection-method-for-waves|반사와 영상]]의 (2)에 의해 해는 $v(p, t) + v(p^*, t)$이고, 첫 항은 $\bigl|ct - \lVert p - a \rVert\bigr| < \rho$일 때만, 둘째 항은 $\bigl|ct - \lVert p - a^* \rVert\bigr| < \rho$일 때만 $0$이 아닐 수 있다.

**1.** $\lVert p - a \rVert = \sqrt{16 + 1} = \sqrt{17}$이고 $\lVert p - a^* \rVert = \sqrt{16 + 9} = 5$이다. 곧바로 온 소리는 $|t - \sqrt{17}| < \rho$, 메아리는 $|t - 5| < \rho$에서만 들릴 수 있다. 두 시간이 겹치지 않는 것은 정확히 $\sqrt{17} + \rho \le 5 - \rho$, 곧
$$
\rho \le \frac{5 - \sqrt{17}}{2} \approx 0.438
$$
일 때이다.

**2.** $cT_1 = \lVert p - a \rVert$이고 $cT_2 = \lVert p - a^* \rVert$이므로
$$
\begin{aligned}
&c^2(T_2^2 - T_1^2) \\
&\quad = (b + h)^2 - (b - h)^2 \\
&\quad = 4bh
\end{aligned}
$$
이다. $d^2$은 두 거리에 똑같이 들어 있어서 지워진다. 따라서 $h = \dfrac{c^2(T_2^2 - T_1^2)}{4b}$이다. 1의 수를 넣으면 $\frac{25 - 17}{8} = 1$이다.

**3.** 2에 의해
$$
c(T_2 - T_1) = \frac{4bh}{cT_1 + cT_2}
$$
이고 분모는 $|d|$가 커질수록 커진다. 그래서 $d = 0$, 곧 원천과 같은 연직선 위에서 가장 크다. 이때 분모는 $|b - h| + b + h = 2\max\{b, h\}$이므로 값은 $2\min\{b, h\}$이다.

멀리 가면 이 차이가 $0$으로 간다. 넓은 벌판에서 멀리 있는 사람에게는 땅에서 되돌아온 소리가 따로 들리지 않는다.
:::

:::exercise[가로가 세로의 두 배인 북]
$\Omega = (0, 2\ell) \times (0, \ell)$이고 가장자리에서 $u = 0$이다. $S_m$, $\omega_m$은 [[standing-waves-in-a-box|상자의 정상파]]의 것이다.

1. $\omega_m$을 작은 것부터 여섯 개의 $m$까지 늘어놓고, 서로 다른 $m$이 처음으로 같은 진동수를 내는 곳을 찾아라.
2. 그 두 $m$을 $m'$, $m''$이라 하자. 처음 모양이 $S_{(1,1)} + \alpha S_{m'} + \beta S_{m''}$이고 처음 속도가 $0$인 해는 $\alpha$, $\beta$가 무엇이든 시각에 대하여 주기적임을 보이고 주기를 하나 구하라.
3. $S_{(2,2)} + S_{(4,1)}$의 $\Omega$ 안의 마디선을 모두 구하라.
:::

:::solution
**1.** $\mu_m = \pi^2\bigl(\frac{m_1^2}{4\ell^2} + \frac{m_2^2}{\ell^2}\bigr)$이므로
$$
\omega_m = \frac{\pi c}{2\ell}\sqrt{m_1^2 + 4m_2^2}
$$
이다. $m_2 = 1$이면 $m_1^2 + 4m_2^2$은 차례로 $5, 8, 13, 20, 29, \dots$이고, $m_2 = 2$이면 $17, 20, 25, \dots$이며, $m_2 \ge 3$이면 $37$ 이상이다. 따라서 작은 것부터 $(1,1)$, $(2,1)$, $(3,1)$, $(1,2)$이고, 그다음 $(4,1)$과 $(2,2)$가 둘 다 $20$이다. 처음으로 겹치는 진동수는 $\frac{\pi c}{2\ell}\sqrt{20} = \frac{\pi c\sqrt{5}}{\ell}$이다.

**2.** $\sqrt{20} = 2\sqrt{5}$이므로 겹친 진동수는 $\omega_{(1,1)} = \frac{\pi c\sqrt{5}}{2\ell}$의 꼭 두 배이다. 같은 항목의 (1)에 의해 해는
$$
\begin{aligned}
&\cos(\omega_{(1,1)}t)\,S_{(1,1)} \\
&\quad + \cos(2\omega_{(1,1)}t)\,(\alpha S_{m'} + \beta S_{m''})
\end{aligned}
$$
이다. 시각이 $\frac{2\pi}{\omega_{(1,1)}} = \frac{4\ell}{c\sqrt{5}}$만큼 지나면 두 코사인이 모두 제자리로 오므로 이것이 주기이다.

**3.** $A = \frac{\pi x_1}{\ell} \in (0, 2\pi)$, $B = \frac{\pi x_2}{\ell} \in (0, \pi)$로 쓰면 $S_{(2,2)} = \sin A\sin 2B$, $S_{(4,1)} = \sin 2A\sin B$이므로
$$
\begin{aligned}
&S_{(2,2)} + S_{(4,1)} \\
&\quad = 2\sin A\sin B\,(\cos B + \cos A)
\end{aligned}
$$
이다. $\Omega$에서 $\sin B > 0$이고, $\sin A = 0$인 것은 $x_1 = \ell$일 때뿐이다. $\cos B = -\cos A = \cos(A - \pi)$이고 $|A - \pi|$와 $B$가 모두 $[0, \pi]$에 있으므로, 코사인이 거기서 순감소라는 것에서([[inverse-cosine|아크코사인]]의 (1)) $B = |A - \pi|$이다. 곧 마디선은
$$
x_1 = \ell, \qquad x_2 = |x_1 - \ell|
$$
이다. 북이 정사각형 둘로 나뉘고 정사각형마다 대각선이 하나씩 그어진 모양이다. 마디선 $x_1 = \ell$은 두 정사각형 북을 나란히 붙인 것으로 보아도 된다는 뜻이고, 겹친 두 진동은 정사각형 북의 $(1,2)$와 $(2,1)$에서 온 것이다.
:::

:::exercise[정해진 시간 안에 끝을 들어 올리는 데 드는 에너지]
가만히 있던 반직선 $x \ge 0$의 줄의 끝을 시각 $0$부터 $T > 0$까지 손으로 움직여 높이 $A > 0$까지 올린다. 곧 $u(0, t) = p(t)$이고 $p$는 두 번 연속미분가능하며 $p(0) = p'(0) = p''(0) = 0$, $p(T) = A$이다. 해의 시각 $T$의 에너지를 $\mathfrak{E}(T)$라 한다.

1. $\mathfrak{E}(T) > \dfrac{cA^2}{T}$임을 보여라.
2. $\dfrac{cA^2}{T}$보다 큰 수는 아무리 가까워도 $p$를 잘 고르면 $\mathfrak{E}(T)$가 그 수보다 작게 할 수 있음을 보여라. 가장 적게 드는 $p$는 있는가?
:::

:::solution
[[boundary-data-on-a-half-line|반직선의 경계에서 보낸 신호]]의 (1)의 (ii)와 (6)에 의해 해는 $p$로 정해지고 $\mathfrak{E}(T) = c\int_0^T p'(s)^2\,ds$이다.

**1.** $\int_0^T p' = A$이다. $m = \frac{A}{T}$로 두면
$$
\begin{aligned}
0 &\le \int_0^T (p' - m)^2 \\
&= \int_0^T p'^2 - \frac{A^2}{T}
\end{aligned}
$$
이다. $p' - m$은 연속이고 $s = 0$에서 $-m \ne 0$이므로 적분은 양수이다. $c$를 곱하면 된다.

**2.** $0 < \varepsilon < T$라 하고 $\theta(s)$를 $0 \le s \le \varepsilon$에서 $3\bigl(\frac{s}{\varepsilon}\bigr)^2 - 2\bigl(\frac{s}{\varepsilon}\bigr)^3$, $s \ge \varepsilon$에서 $1$이라 하자. $\theta$는 연속미분가능하고 $\theta(0) = \theta'(0) = 0$, $0 \le \theta \le 1$이다. $\int_0^\varepsilon \theta = \varepsilon - \frac{\varepsilon}{2} = \frac{\varepsilon}{2}$이다.
$$
p(t) = \frac{A}{T - \varepsilon/2}\int_0^t \theta
$$
로 두면 $p$는 조건을 모두 만족하고 $p(T) = A$이다. $\theta^2 \le \theta$이므로
$$
\begin{aligned}
\mathfrak{E}(T) &\le \frac{cA^2}{(T - \varepsilon/2)^2}\int_0^T \theta \\
&= \frac{cA^2}{T - \varepsilon/2}
\end{aligned}
$$
이고, $\varepsilon \to 0$이면 오른쪽은 $\frac{cA^2}{T}$로 간다. 1의 부등식에는 등호가 없으므로 가장 적게 드는 $p$는 없다.

한결같은 속도로 올리는 것이 가장 아끼는 길인데, 가만히 있던 줄을 한순간에 그 속도로 만들 수 없어서 닿지 못할 뿐이다. 천천히 올릴수록 적게 들고, $T$가 커지면 얼마든지 적게 들 수 있다.
:::

:::exercise[양 끝을 똑같이 흔들 때의 공명]
$p$, $t_1$, $M$, $N$은 [[boundary-data-at-both-ends|양 끝의 경계 자료]]의 (3)의 것이고 $j$는 자연수이며 $\omega = \frac{\pi cj}{\ell}$이다. 곧 $t \ge t_1$에서 $p(t) = \sin\omega t$이다. 초깃값은 $0$이다.

1. 두 끝을 똑같이 흔들어 $u(0, t) = u(\ell, t) = p(t)$이다. 해가 모든 시각에서 유계인 $j$를 모두 구하라.
2. 두 끝을 반대로 흔들어 $u(0, t) = p(t)$, $u(\ell, t) = -p(t)$이면 어떻게 되는가?
3. 1에서 유계인 것을 대칭만으로 짐작할 수 있는가?
:::

:::solution
같은 항목의 (1)의 해, 곧 왼쪽 끝만 흔든 해를 $v$라 하자. (2)의 (i)에 의해 오른쪽 끝만 흔든 해는 $v(\ell - x, t)$이다. 방정식이 선형이고 (2)의 (ii)에 의해 해가 하나뿐이므로 1의 해는 $v(x, t) + v(\ell - x, t)$, 2의 해는 $v(x, t) - v(\ell - x, t)$이다.

$$
\begin{aligned}
&\sin\frac{\pi j(\ell - x)}{\ell} \\
&\quad = (-1)^{j+1}\sin\frac{\pi jx}{\ell}
\end{aligned}
$$
이므로 (3)의 (ii)를 $x$와 $\ell - x$에 쓰고 더하거나 빼면, 1과 2의 해 $u$에 대하여 차례로 $\epsilon = 1$, $\epsilon = -1$로
$$
\begin{aligned}
&\Bigl|u(x, t) + \bigl(1 + \epsilon(-1)^{j+1}\bigr) \\
&\qquad \cdot \frac{ct}{\ell}\sin\frac{\pi jx}{\ell}\cos\omega t\Bigr| \\
&\quad \le 4(1 + M)N
\end{aligned}
$$
이다.

**1.** $\epsilon = 1$이면 괄호의 값은 $j$가 짝수일 때 $0$, 홀수일 때 $2$이다. $j$가 짝수이면 $|u| \le 4(1 + M)N$으로 유계이다. $j$가 홀수이면 $x = \frac{\ell}{2j}$, $\omega t \in 2\pi\mathbb{Z}$인 점에서 $|u| \ge \frac{2ct}{\ell} - 4(1 + M)N$이므로 유계가 아니고, 한쪽만 흔들 때보다 두 배로 빨리 커진다.

**2.** $\epsilon = -1$이면 거꾸로 $j$가 홀수일 때 유계이고 짝수일 때 두 배로 빨리 커진다.

**3.** 짐작할 수 있다. 두 끝을 똑같이 흔들면 해는 가운데에 대하여 대칭이다. $j$가 짝수이면 정상파 $\sin\frac{\pi jx}{\ell}$는 가운데에 대하여 부호가 바뀌는 모양이므로, 대칭인 해 안에는 이 모양이 들어 있지 않다. 커질 수 있는 모양이 애초에 일어나지 않는다. 고유진동수로 흔든다는 것만으로는 공명이 일어나는지 알 수 없고, 흔드는 방법이 그 정상파와 어울리는지를 보아야 한다.
:::

:::exercise[한 변은 붙잡고 한 변은 놓아둔 쐐기]
$W_\alpha$, $\operatorname{Rf}$, $\operatorname{Rt}$는 [[reflection-method-for-waves|반사와 영상]]의 (3)의 것이다. 극각이 $0$인 변에서는 $u = 0$, 극각이 $\alpha$인 변에서는 변에 수직인 방향의 미분계수가 $0$이라고 하자. $f = 0$이고, $g : \mathbb{R}^2 \to \mathbb{R}$는 두 번 연속미분가능하며 영함수가 아니고 $W_\alpha$에 포함되는 어떤 닫힌 원판 밖에서 $0$이다.

1. $\alpha = \frac{\pi}{4}$일 때, 전체 평면의 처음 속도 $G$를 적어 영상법으로 풀어라.
2. $\alpha = \frac{\pi}{3}$일 때, $W_\alpha$에서 $g$와 같고 모든 $x$에서 $G(\operatorname{Rf}(0)x) = -G(x)$, $G(\operatorname{Rf}(2\alpha)x) = G(x)$인 $G : \mathbb{R}^2 \to \mathbb{R}$는 없음을 보여라.
3. 두 변이 모두 디리클레이면 $\frac{\pi}{3}$에서도 영상법이 된다. 무엇이 다른가?
:::

:::solution
**1.** 놓아둔 변에 대하여 짝으로 펼치면 꼭지각이 $\frac{\pi}{2}$이고 두 변을 모두 붙잡은 쐐기가 된다. 극각이 $\frac{\pi}{4}$인 직선에 대한 반사는 $S(x_1, x_2) = (x_2, x_1)$이다. $g^\sharp = g + g \circ S$로 두고
$$
\begin{aligned}
G(x_1, x_2) &= g^\sharp(x_1, x_2) \\
&\quad - g^\sharp(-x_1, x_2) \\
&\quad + g^\sharp(-x_1, -x_2) \\
&\quad - g^\sharp(x_1, -x_2)
\end{aligned}
$$
로 둔다. $g$와 $g \circ S$는 저마다 $W_{\pi/2}$에 포함되는 닫힌 원판 밖에서 $0$이다. 그래서 꼭지각이 $\frac{\pi}{2}$($m = 2$)인 (3)의 (i)을 $g$와 $g \circ S$에 따로 쓰고 더하면, 처음 모양이 $0$이고 처음 속도가 $G$인 해 $U$는 극각이 $0$인 변에서 $0$이고, $W_{\pi/4}$에서 처음 속도가 $g$이다.

$g^\sharp \circ S = g^\sharp$이므로 $G(x_2, x_1)$을 적어 보면 첫째와 셋째 항은 그대로이고 둘째와 넷째 항은 서로 바뀐다. 따라서 $G \circ S = G$이다. 전체 평면의 해는 초깃값으로 하나로 정해지고([[finite-propagation-speed-of-waves|파동의 유한한 전파 속도와 유일성]]의 (2)) $U(Sx, t)$도 초깃값이 같은 해이므로 $U(Sx, t) = U(x, t)$이다. 극각이 $\frac{\pi}{4}$인 점에서 변에 수직인 방향으로 이 등식을 미분하면 미분계수가 자신의 $-1$배와 같으므로 $0$이다.

**2.** 그런 $G$가 있다고 하자. $R = \operatorname{Rf}(0)\operatorname{Rf}(2\alpha)$는 각 $-2\alpha = -\frac{2\pi}{3}$의 회전이고
$$
\begin{aligned}
G(Rx) &= -G(\operatorname{Rf}(2\alpha)x) \\
&= -G(x)
\end{aligned}
$$
이다. $R$을 세 번 하면 제자리이므로 $G(x) = G(R^3x) = -G(x)$이고 $G = 0$이다. $g$가 영함수가 아니라는 것에 어긋난다.

**3.** 두 변이 모두 디리클레이면 위의 계산이 $G(Rx) = G(x)$가 되어 어긋나지 않는다. 섞인 조건에서는 한 바퀴 도는 동안 붙잡은 변을 몇 번 넘는지가 문제이다. $\alpha = \frac{\pi}{m}$이면 $R$을 $m$번 해서 제자리로 오고 부호는 $(-1)^m$이므로, $m$이 홀수이면 영상이 서로 어긋난다. 복사본이 겹치지 않는다는 것만으로는 모자라고 부호도 맞아야 한다.
:::

:::exercise[방법을 고르라: 용수철과 마찰 장치를 단 끝]
반직선 $x \ge 0$의 줄의 끝에 용수철과 마찰 장치를 달고 힘을 준다. $\beta \ge 0$, $\alpha \ge 0$이고 모든 $t \ge 0$에서
$$
\begin{aligned}
&\partial_xu(0, t) = \beta\,u(0, t) \\
&\quad + \alpha\,\partial_tu(0, t) - q(t)
\end{aligned}
$$
이다. $q$는 연속미분가능하고 $q(0) = q'(0) = 0$이다.

1. 초깃값이 $0$인 반직선의 해를 어떤 방법으로 구할지 까닭과 함께 정하고 구하라.
2. $q \ge 0$이 $0 < t < \varepsilon$에서만 $0$이 아니고 $J = \int_0^\varepsilon q$이다. 오래 지난 뒤 끝의 높이는 $\beta = 0$일 때와 $\beta > 0$일 때 각각 어디로 가는가?
3. $q = 0$, $\beta = 0$이라 하자. 오른쪽에서 온 파동 $F\bigl(t + \frac{x}{c}\bigr)$가 끝에 닿는다($F$는 두 번 연속미분가능하고 어떤 $t_0 > 0$에 대하여 $t \le t_0$에서 $0$이다). 되돌아가는 파동을 구하고, 되돌아가는 파동이 없도록 $\alpha$를 정하라.
:::

:::solution
**방법을 정한다.** 반사와 영상은 쓸 수 없다. 홀로 펼치면 $u = 0$이, 짝으로 펼치면 $\partial_xu = 0$이 나올 뿐이고, $u$와 그 미분계수가 섞인 조건을 주는 부호가 없다. 고유함수 전개는 길이가 유한한 줄의 방법이어서, 끝이 하나뿐인 여기에는 펼칠 정상파의 목록이 없다. 그런데 초깃값이 $0$이면 해는 모두 끝에서 나간 신호 하나이다. 그래서 모르는 것은 한 변수의 함수 $\Psi$뿐이고, 경계조건은 $\Psi$의 상미분방정식이 된다. 라플라스 변환을 해도 같은 식에 이른다.

**1.** [[boundary-data-on-a-half-line|반직선의 경계에서 보낸 신호]]의 (1)의 (i)에 의해 $u = \Psi\bigl(t - \frac{x}{c}\bigr)$이고 $\tau \le 0$에서 $\Psi(\tau) = 0$이다. 경계조건에 넣으면 $-\frac{1}{c}\Psi' = \beta\Psi + \alpha\Psi' - q$, 곧
$$
(1 + \alpha c)\Psi' + \beta c\,\Psi = cq
$$
이다. $\kappa = \frac{\beta c}{1 + \alpha c}$로 두면 $\Psi(0) = 0$인 해는 $\tau \ge 0$에서
$$
\begin{aligned}
&\Psi(\tau) = \frac{c}{1 + \alpha c} \\
&\quad \cdot \int_0^\tau e^{-\kappa(\tau - s)}q(s)\,ds
\end{aligned}
$$
하나뿐이다. $\tau < 0$에서는 $0$으로 둔다. 방정식에서 $\Psi'(0) = 0$이고, 한 번 미분하면 $\Psi''$도 연속이며 $\Psi''(0) = 0$이다. 그래서 $\Psi$는 두 번 연속미분가능하고 $u$는 정말 해이다. $\alpha = 0$이면 같은 항목의 (4)이다.

**2.** $\beta = 0$이면 $\kappa = 0$이고 $t \ge \varepsilon$에서 $u(0, t) = \frac{cJ}{1 + \alpha c}$로 멈춘다. 마찰이 있으면 덜 올라간다. $\beta > 0$이면 $t \ge \varepsilon$에서 $u(0, t)$는 $e^{-\kappa t}$의 상수배이므로 $0$으로 간다. 용수철이 줄을 제자리로 당긴다. 이때 마찰이 클수록 $\kappa$가 작아져 늦게 돌아온다.

**3.** $u = F\bigl(t + \frac{x}{c}\bigr) + H\bigl(t - \frac{x}{c}\bigr)$로 두고 $\tau \le t_0$에서 $H(\tau) = 0$이라 하자. 경계조건은 $\frac{1}{c}(F' - H') = \alpha(F' + H')$이므로 $H' = \frac{1 - \alpha c}{1 + \alpha c}F'$이고, 적분하면
$$
H = \frac{1 - \alpha c}{1 + \alpha c}\,F
$$
이다. 되돌아가는 파동이 없는 것은 정확히 $\alpha = \frac{1}{c}$일 때이다. 이때 경계조건은 $\partial_xu = \frac{1}{c}\partial_tu$이고, 끝이 줄이 계속 이어져 있는 것처럼 움직인다. $\alpha$를 더 키우면 오히려 부호가 바뀐 파동이 되돌아온다. 마찰은 클수록 좋은 것이 아니다.
:::

:::exercise[방법을 고르라: 공 모양의 방에서 울리는 소리]
$\Omega = B(0, R) \subset \mathbb{R}^3$이고 벽에서 $u = 0$이다. 처음 속도는 $0$이고 처음 모양은 $r = \lVert x \rVert > 0$에서
$$
f(x) = \frac{1}{r}\Bigl(\sin\frac{\pi r}{R}\Bigr)^3
$$
이다.

1. 어떤 방법을 쓸지 까닭과 함께 정하고, 중심의 값 $u(0, t)$를 모든 $t \ge 0$에서 구하라.
2. $|u(0, t)|$의 최댓값과 그것이 처음 나오는 시각을 구하라.
3. $t = \frac{R}{c}$일 때의 $u$를 구하라.
4. 같은 물음을 한 변이 $R$인 정육면체 방에 대하여 물었다면 어떤 방법을 쓰겠는가? 2, 3과 같은 꼴의 답을 바랄 수 있는가?
:::

:::solution
**방법을 정한다.** 키르히호프 공식은 벽이 없는 공간의 것이어서 소리가 벽에 닿은 뒤에는 쓸 수 없고, 벽이 굽어 있어 영상점도 놓을 수 없다. 공의 고유함수로 전개하면 되기는 하지만 급수를 다시 더해야 최댓값을 안다. 그런데 처음 모양이 거리에만 따르므로 $ru$가 길이 $R$인 줄의 방정식을 만족하고, 줄에서는 달랑베르 식이 모든 시각의 값을 준다.

$\varphi(r) = \bigl(\sin\frac{\pi r}{R}\bigr)^3$은 세 번 연속미분가능하고, $\sin$의 영점에서 $\varphi$와 $\varphi''$이 $0$이다. 그래서 [[waves-in-a-ball|공 안의 반지름 파동]]의 (1)의 조건이 성립한다($\gamma = 0$).

**1.** $\varphi$를 나타내는 식 자체가 홀함수이고 $2R$을 주기로 가지므로 $\widetilde{\varphi}$도 같은 식이다. 같은 항목의 (4)에 의해 $z = \frac{\pi ct}{R}$로 쓰면
$$
\begin{aligned}
u(0, t) &= \widetilde{\varphi}'(ct) \\
&= \frac{3\pi}{R}(\sin z)^2\cos z
\end{aligned}
$$
이다.

**2.** $s = |\cos z|$로 두면 $|u(0, t)| = \frac{3\pi}{R}(s - s^3)$이고, $0 \le s \le 1$에서 $s - s^3$은 $s = \frac{1}{\sqrt{3}}$에서 최댓값 $\frac{2}{3\sqrt{3}}$을 갖는다. 따라서 최댓값은
$$
\frac{2\pi}{\sqrt{3}\,R} \approx \frac{3.63}{R}
$$
이고, 처음 나오는 시각은 $t = \frac{R}{\pi c}\arccos\frac{1}{\sqrt{3}} \approx 0.304\,\frac{R}{c}$이다. 처음에는 중심의 값이 $0$이고 $f$의 최댓값은 약 $\frac{2.16}{R}$이다. 안쪽으로 모이면서 처음 어디에도 없던 큰 값이 생긴다.

**3.** 같은 항목의 (2)에서 $0 < r < R$일 때 $r\,v\bigl(r, \frac{R}{c}\bigr) = -\varphi(R - r)$이다. $\sin\frac{\pi(R - r)}{R} = \sin\frac{\pi r}{R}$이므로 $\varphi(R - r) = \varphi(r)$이고, $u\bigl(x, \frac{R}{c}\bigr) = -f(x)$이다. 처음 모양이 통째로 뒤집힌다.

**4.** 정육면체의 벽은 평평하지만 거리에만 따르는 줄임은 벽의 조건과 맞지 않는다. [[standing-waves-in-a-box|상자의 정상파]]의 세 겹 사인 급수나 모든 벽에 대한 영상을 써야 한다. 짧은 시간의 값만 바라면 영상이 낫고(소리가 닿은 영상만 더한다), 오래 지난 뒤의 모양은 급수가 낫다. 진동수는 $\sqrt{m_1^2 + m_2^2 + m_3^2}$에 비례하고, 이를테면 $(1,1,1)$과 $(1,1,2)$의 비는 무리수 $\sqrt{2}$이다. 그래서 공에서처럼 모든 처음 모양이 함께 제자리로 오는 시각은 없다. 2의 최댓값도 식 하나로 나오지 않고 급수를 계산해 어림해야 한다.
:::
