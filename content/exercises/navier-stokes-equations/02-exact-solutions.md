---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[물로 감싼 기름]
반지름이 $a$인 곧은 원관에서 가운데 $r < b$에는 점성계수가 $\mu_1$인 기름이, 벽 쪽 $b < r < a$에는 점성계수가 $\mu_2$인 물이 축의 방향으로 나란히 흐른다. 두 유체의 밀도는 같다고 하고 중력은 생각하지 않는다. 흐름은 정상이고, 길이 $1$마다 압력이 $G > 0$만큼 떨어지며, 경계 $r = b$에서는 속도와 응력이 이어진다.

1. 속도 $w(r)$를 구하고 전체 유량이
   $$
   \Phi = \frac{\pi G}{8}\Bigl(\frac{a^4 - b^4}{\mu_2} + \frac{b^4}{\mu_1}\Bigr)
   $$
   임을 보여라.
2. $a = 0.1\ \mathrm{m}$, $b = 0.095\ \mathrm{m}$, $\mu_1 = 10\ \mathrm{Pa\cdot s}$, $\mu_2 = 10^{-3}\ \mathrm{Pa\cdot s}$이다. 길이가 $1\ \mathrm{km}$인 관으로 전체 유량 $0.01\ \mathrm{m^3/s}$를 보내는 데 필요한 압력 차이를, 기름만 채운 경우와 견주어라.
3. 2의 계산에서 마지막으로 의심해 볼 것은 무엇인가?
:::

:::solution
**1.** 유체마다 [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (1)을 쓴다. 밀도를 곱해 적으면 $\mu_i\operatorname{lap} w = -G$이고, 경계에서 법선 방향의 응력이 이어지므로 압력, 따라서 $G$는 두 유체에서 같다. 축에 대칭이고 축에서 유계인 해와 벽에서 $0$인 해를 찾으면
물에서
$$
w = \frac{G}{4\mu_2}(a^2 - r^2), \quad b \le r \le a
$$
이고, 기름에서
$$
\begin{aligned}
w = {}&\frac{G}{4\mu_2}(a^2 - b^2) \\
&+ \frac{G}{4\mu_1}(b^2 - r^2), \quad r \le b
\end{aligned}
$$
이다. $r = b$에서 값이 같고, 마찰의 응력 $\mu_iw'$은 양쪽에서 $-\frac{Gb}{2}$로 같다. 물 쪽에 $c\log r$를 더하면 응력이 $r = b$에서 이어지지 않으므로 $c = 0$이다. 유량은
$$
\begin{aligned}
&\int_b^aw\,2\pi r\,dr = \frac{\pi G}{8\mu_2}(a^2 - b^2)^2, \\
&\int_0^b w\,2\pi r\,dr \\
&\quad = \frac{\pi G}{4\mu_2}b^2(a^2 - b^2) \\
&\qquad + \frac{\pi Gb^4}{8\mu_1}
\end{aligned}
$$
의 합이다. $(a^2 - b^2)^2 + 2b^2(a^2 - b^2) = a^4 - b^4$이므로 구하는 식이 된다. $b = a$와 $b = 0$을 넣으면 [[pipe-flow-and-flow-rate|관을 지나는 흐름과 유량]]의 (2)이다.

**2.** 기름만 있으면 $G = \dfrac{8\mu_1\Phi}{\pi a^4} = 2546.5\ \mathrm{Pa/m}$이고 $1\ \mathrm{km}$에서 약 $2.55 \times 10^6\ \mathrm{Pa}$이다. 물로 감싸면
$$
\begin{aligned}
\frac{a^4 - b^4}{\mu_2} &= 1.855 \times 10^{-2}, \\
\frac{b^4}{\mu_1} &= 8.15 \times 10^{-6}
\end{aligned}
$$
(단위는 $\mathrm{m^4/(Pa\cdot s)}$)이므로 $G = 1.372\ \mathrm{Pa/m}$, 압력 차이는 약 $1.37 \times 10^3\ \mathrm{Pa}$이다. 약 $1856$분의 $1$이다. 기름은 거의 고체 막대처럼 통째로 미끄러지고, 밀리는 일은 얇은 물의 층이 다 한다.

**3.** 이 흐름이 실제로 나타나는지이다. 평균 속도는 $\Phi/(\pi a^2) = 0.32\ \mathrm{m/s}$이고, 물의 $\nu = 10^{-6}\ \mathrm{m^2/s}$와 반지름으로 정한 레이놀즈 수는 약 $3.2 \times 10^4$이다. 식은 방정식을 정확히 만족하지만, 작은 흔들림이 자라 경계면이 물결치거나 물의 층이 흐트러지는지는 이 계산이 알려 주지 않는다. 비선형항이 사라지는 흐름 찾기의 '안 되는 때'에 적힌 대로이다.
:::

:::exercise[칸막이를 넣은 관]
$D$, $D_1$, $D_2$는 관을 지나는 흐름과 유량의 가정을 만족하는 평면의 집합이고, $D_1$과 $D_2$는 서로소이며 $D$에 포함된다. 압력 기울기 $G > 0$과 $\nu$는 모두 같다.

1. $\Phi(D) \ge \Phi(D_1) + \Phi(D_2)$임을 보여라.
2. 한 변이 $\ell$인 정사각형 관을 두께가 없는 벽으로 $k^2$개의 같은 정사각형 관으로 나누면, 유량의 합은 처음의 몇 배인가? 같은 유량을 보내려면 압력 기울기를 몇 배로 해야 하는가?
:::

:::solution
**1.** $w_1$, $w_2$를 [[pipe-flow-and-flow-rate|관을 지나는 흐름과 유량]]의 (1)이 $D_1$, $D_2$에서 주는 속도라 하자. [[torsion-of-a-square-bar|정사각형 막대의 비틀림]]의 비틀림 함수 $q_i \in \mathbf{H}^1_0(D_i)$는 모든 $\eta \in \mathbf{H}^1_0(D_i)$에서 $\langle \mathsf{D}q_i, \mathsf{D}\eta \rangle = 2\langle J1, \eta \rangle$인 원소이다. $\eta = q_i$로 두면
$$
\lVert \mathsf{D}q_i \rVert^2 = 2\langle J1, q_i \rangle = \mathsf{T}(D_i)
$$
이다. $q_i$를 밖에서 $0$으로 늘인 것을 $\widetilde{q}_i$라 하면 $\widetilde{q}_i \in \mathbf{H}^1_0(D)$이다. 시험함수를 $0$으로 늘이면 다시 시험함수이고 노름이 그대로이기 때문이다. $D_1$과 $D_2$가 서로소이므로 $\mathsf{D}\widetilde{q}_1$과 $\mathsf{D}\widetilde{q}_2$는 직교한다. $v = \widetilde{q}_1 + \widetilde{q}_2$를 그 항목의 (3)에 넣으면 $2\langle J_D1, v \rangle = \lVert \mathsf{D}v \rVert^2 = \mathsf{T}(D_1) + \mathsf{T}(D_2)$이므로
$$
\begin{aligned}
\mathsf{T}(D) &\ge \frac{4\langle J_D1, v \rangle^2}{\lVert \mathsf{D}v \rVert^2} \\
&= \mathsf{T}(D_1) + \mathsf{T}(D_2)
\end{aligned}
$$
이다. 관의 (1)에서 $\Phi = \frac{G}{4\nu}\mathsf{T}$이므로 $G/(4\nu)$를 곱하면 된다.

**2.** 작은 관의 단면은 처음 것을 $1/k$배 한 것이므로 관의 (6)에 의해 유량이 저마다 $k^{-4}$배이고, $k^2$개의 합은 $k^{-2}$배이다. 유량은 $G$에 비례하므로 압력 기울기를 $k^2$배로 해야 한다. 한 변이 $10\ \mathrm{cm}$인 관을 $1\ \mathrm{cm}$의 관 $100$개로 나누면 $100$배이다. $k = 1$이면 물론 그대로이다. 열을 잘 주고받으려고 관을 잘게 나눈 장치가 치르는 값이다.
:::

:::exercise[어느 방법이 통하는가]
다음 흐름마다 이 단원의 어느 결과를 쓰면 되는지 고르고, 묻는 것에 답하라. 쓸 수 없으면 까닭을 적어라. 힘은 모두 $0$이다.

1. 변의 길이가 $3, 4, 5$인 직각삼각형을 단면으로 하는 관의 유량을, 방정식을 풀지 않고 위아래로 누르기.
2. 멈춘 유체 아래의 판이 시각 $0$에 갑자기 속도 $U$로 움직이다가 시각 $t_0 > 0$에 갑자기 멈출 때, $t > t_0$에서 높이 $y$의 속도.
3. 평면의 흐름 함수가 $\psi = \sin 3x_1\sin 4x_2$인 주기적인 흐름이 시간에 따라 변하는 모습.
4. 단면이 흐르는 방향으로 점점 좁아지는 관의 흐름.
5. 반지름이 $a$인 원판에서 통째로 돌던 유체가 벽이 갑자기 멈춘 뒤에 늦어지는 모습.
:::

:::solution
**1.** [[pipe-flow-and-flow-rate|관을 지나는 흐름과 유량]]의 (2)와 (6)이다. 이 삼각형의 내접원의 반지름은 $\frac{3 + 4 - 5}{2} = 1$이고, 빗변을 지름으로 하는 반지름 $\frac52$의 원이 삼각형을 품는다. 열린 삼각형은 볼록하므로 바깥 공 조건을 만족한다. 따라서
$$
\frac{\pi G}{8\nu} \le \Phi \le \frac{\pi G}{8\nu}\Bigl(\frac52\Bigr)^4
$$
이다. 수로는 $0.39\,G/\nu$와 $15.4\,G/\nu$ 사이이다. 거친 어림이지만 크기는 알 수 있다.

**2.** [[stokes-first-and-second-problems|갑자기 움직이는 판과 흔들리는 판]]의 (2)를 두 번 쓴다. 판의 속도가 연속이 아니므로 (1)에 그대로 넣을 수는 없지만, 평행류의 방정식이 선형이므로 시각 $0$에 $U$로 움직이기 시작한 흐름과 시각 $t_0$에 $-U$로 움직이기 시작한 흐름을 더할 수 있다. $t > t_0$에서
$$
\begin{aligned}
w(y, t) = {}&U\operatorname{erfc}\Bigl(\frac{y}{2\sqrt{\nu t}}\Bigr) \\
&- U\operatorname{erfc}\Bigl(\frac{y}{2\sqrt{\nu(t - t_0)}}\Bigr)
\end{aligned}
$$
이다. $y = 0$에서 $U - U = 0$이고, $y > 0$이면 $t \to t_0$일 때 둘째 항이 $0$으로 가서 앞의 흐름과 이어진다. 판이 멈춘 뒤에도 유체는 한동안 같은 쪽으로 흐른다.

**3.** [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (3)의 (ii)이다. $\operatorname{lap}\psi = -25\psi$이므로 모양은 그대로이고 속도에 $e^{-25\nu t}$가 곱해진다.

**4.** 이 단원의 방법으로는 풀 수 없다. 속도가 축의 방향뿐이면 $\operatorname{div} u = 0$에서 속도 $w$가 축을 따라 변하지 않고, 압력 기울기 $G$도 관 전체에서 하나이다. 가장 좁은 곳의 벽에서 $w = 0$이므로 그보다 바깥에 있는 유체는 관의 넓은 곳에서도 멈춰 있어야 한다. 멈춘 유체에서는 $G = 0$이고, 그러면 좁은 곳의 안쪽에서도 $w = 0$이다. 그러므로 실제로 흐르는 정상 흐름에는 가로 방향의 속도가 있고 대류항도 남는다.

**5.** 비선형항이 사라지는 흐름 찾기의 (2)이다. $u = v(r, t)(-x_2, x_1)/r$이라 두면 $r > 0$에서 $v$에 대한 선형 방정식
$$
\partial_tv = \nu\Bigl(\partial_r\partial_rv + \frac1r\partial_rv - \frac{v}{r^2}\Bigr)
$$
이 남고, 원심력은 압력이 맡는다. 원점에서 $v = 0$, 벽에서 $v(a, t) = 0$을 준다. [[taylor-couette-flow|도는 두 원기둥 사이의 흐름]]은 정상 흐름만 다루므로 여기에는 쓸 수 없다.
:::

:::exercise[굽은 통로]
$0 < a < b$이고 $K > 0$이다. 부채꼴 모양의 통로 $a < r < b$, $0 < \theta < \frac{\pi}{2}$에서 $r$와 $\theta$는 극좌표이고, $e_\theta = (-x_2, x_1)/r$이다. 벽 $r = a$와 $r = b$에서 멈추는 정상 흐름 $u = v(r)e_\theta$를, 압력이 $p = -K\theta + h(r)$인 꼴로 찾는다.

1. $v$의 방정식을 적고 풀어라.
2. $a = 1$, $b = 2$인 단위에서 유량 $\int_1^2v\,dr$를 구하라. 폭이 같고 가운데의 압력 기울기가 같은 곧은 통로의 유량과 견주어라.
3. 고리 전체 $a < \lvert x \rvert < b$에서는 벽이 모두 멈춰 있을 때 이런 흐름이 $0$밖에 없다. 위의 풀이의 어느 단계가 고리에서 무너지는가?
:::

:::solution
**1.** 대류항은 [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (2)에 적힌 대로 $-\frac{v^2}{r}\cdot\frac xr$이고, $\operatorname{lap}(ve_\theta) = (v'' + \frac1rv' - \frac{v}{r^2})e_\theta$, $\operatorname{grad}\theta = \frac1re_\theta$이다. 지름 방향은 $h' = v^2/r$로 맞추고, 도는 방향에서
$$
v'' + \frac1rv' - \frac{v}{r^2} = -\frac{K}{\nu r}
$$
이 남는다. $r\log r$를 왼쪽에 넣으면 $\frac2r$이므로 $-\frac{K}{2\nu}r\log r$가 해 하나이고, 일반해는 $\alpha r + \beta/r$를 더한 것이다. 벽에서
$$
\begin{aligned}
\alpha a + \frac{\beta}{a} &= \frac{K}{2\nu}a\log a, \\
\alpha b + \frac{\beta}{b} &= \frac{K}{2\nu}b\log b
\end{aligned}
$$
이므로
$$
\begin{aligned}
\alpha &= \frac{K}{2\nu}\cdot\frac{b^2\log b - a^2\log a}{b^2 - a^2}, \\
\beta &= -\frac{K}{2\nu}\cdot\frac{a^2b^2\log(b/a)}{b^2 - a^2}
\end{aligned}
$$
이다.

**2.** $\alpha = \frac{2\log2}{3}\cdot\frac K\nu$, $\beta = -\alpha$이므로
$$
v = \frac K\nu\Bigl(\frac{2\log2}{3}\bigl(r - \tfrac1r\bigr) - \tfrac12r\log r\Bigr)
$$
이다. $\int_1^2(r - \frac1r)dr = \frac32 - \log2$, $\int_1^2r\log r\,dr = 2\log2 - \frac34$이므로 유량은
$$
\frac K\nu\Bigl(\frac38 - \frac23(\log2)^2\Bigr) = 0.05469\ldots\frac K\nu
$$
이다. 가운데 $r = \frac32$의 압력 기울기는 $G = K/r = \frac23K$이고, [[couette-and-poiseuille-flow|쿠에트 흐름과 푸아죄유 흐름]]의 (2)에서 폭이 $1$인(반폭 $\frac12$) 곧은 통로의 유량은 $\frac{G}{12\nu} = 0.05555\ldots\frac K\nu$이다. 차이는 $2\%$가 안 된다. 다만 가장 빠른 곳은 가운데가 아니라 안쪽으로 치우친 $r \approx 1.444$이다. 안쪽의 길이 짧아 압력 기울기 $K/r$가 더 크기 때문이다.

**3.** 단계 4, 곧 압력이 영역 전체에서 한 값을 갖는지 보는 단계이다. 고리를 한 바퀴 돌면 $\theta$가 $2\pi$만큼 늘어 $-K\theta$가 제자리로 돌아오지 않는다. 그러므로 $K = 0$이어야 하고, 그러면 $v = \alpha r + \beta/r$이 두 벽에서 $0$이어서 $v = 0$이다. 압력만으로는 유체를 고리를 따라 계속 돌릴 수 없다. 통로에서는 양 끝의 압력을 바깥에서 대 준다.
:::

:::exercise[심장처럼 뛰는 압력]
두 벽 $x_2 = \pm a$ 사이에서 벽은 멈춰 있고 압력 기울기가 $G(t) = P\cos\sigma t$로 흔들린다. $P, \sigma > 0$이고 $\delta = \sqrt{2\nu/\sigma}$, $k = (1 + i)/\delta$로 둔다. 밀도는 $1$이다.

1. $w(y, t)$가 실수부
   $$
   \operatorname{Re}\Bigl\{\frac{P}{i\sigma}\Bigl(1 - \frac{\cosh ky}{\cosh ka}\Bigr)e^{i\sigma t}\Bigr\}
   $$
   이면 벽에서 멈추는 평행류임을 보여라.
2. 주기가 $2\pi/\sigma$인 평행류는, $[-a, a] \times \mathbb{R}$에서 연속이고 벽에서 멈추는 것 가운데 이것 하나임을 보여라.
3. 주기가 $1\ \mathrm{s}$이고 피와 비슷하게 $\nu = 4 \times 10^{-6}\ \mathrm{m^2/s}$이다. $a = 12\ \mathrm{mm}$인 넓은 통로와 $a = 0.1\ \mathrm{mm}$인 좁은 통로에서 가운데의 속도가 압력보다 얼마나 늦게 따라오는지, 그 크기가 정상 흐름의 식 $\frac{Pa^2}{2\nu}$의 몇 배인지 구하라.
:::

:::solution
**1.** $k^2 = 2i/\delta^2 = i\sigma/\nu$이다. 괄호 안을 $g(y)$라 하면 $\nu g'' = -\nu k^2\frac{\cosh ky}{\cosh ka} = i\sigma(g - 1)$이므로 $W = \frac{P}{i\sigma}g\,e^{i\sigma t}$는
$$
\begin{aligned}
\partial_tW - \nu\partial_y\partial_yW &= Pe^{i\sigma t}(g - g + 1) \\
&= Pe^{i\sigma t}
\end{aligned}
$$
를 만족한다. 실수부를 취하면 [[parallel-flow-method|비선형항이 사라지는 흐름 찾기]]의 (1)의 방정식이다. $g(\pm a) = 0$이다. $\cosh ka = 0$이려면 $ka$가 순허수여야 하므로 분모는 $0$이 아니다.

**2.** 두 평행류의 차이 $z$는 압력 기울기가 $0$이고 벽에서 $0$인 평행류이다. 시각 $0$에서 출발한 흐름으로 보고 [[couette-and-poiseuille-flow|쿠에트 흐름과 푸아죄유 흐름]]의 (5)를 $G = U = 0$으로 쓰면 $w_s = 0$이고
$$
\lvert z(y, t) \rvert \le C_ae^{-\nu\pi^2t/(4a^2)}\max\lvert z(\cdot, 0) \rvert
$$
이다. $z$는 주기적이므로 $z(y, t) = z(y, t + 2\pi m/\sigma)$이고, $m \to \infty$로 보내면 $0$이다.

**3.** $\sigma = 2\pi\ \mathrm{s^{-1}}$이므로 $\delta = 1.128\ \mathrm{mm}$이다. 가운데의 속도는 $\frac P\sigma\cdot\frac1i(1 - \frac{1}{\cosh ka})$의 크기와 각으로 정해지고, 정상 흐름의 식은 $\frac{Pa^2}{2\nu} = \frac P\sigma\cdot\frac{a^2}{\delta^2}$이다.

| | $a = 12\ \mathrm{mm}$ | $a = 0.1\ \mathrm{mm}$ |
|---|---|---|
| $a/\delta$ | $10.63$ | $0.0886$ |
| $a^2/\delta^2$ | $113.1$ | $0.00785$ |
| 가운데의 늦음 | $90.0^\circ$ | $0.37^\circ$ |
| 정상 흐름의 식에 대한 비 | $1/113$ | $1.000$ |

값은 프로그램으로 계산했다. 좁은 통로에서는 점성이 한 주기 안에 벽의 소식을 가운데까지 전하므로 순간마다 정상 흐름과 같다. 넓은 통로의 가운데는 벽을 모른 채 $\partial_tw = P\cos\sigma t$를 따라 $w \approx \frac P\sigma\sin\sigma t$로 움직이고, 압력보다 주기의 $\frac14$만큼 늦다. 정상 흐름의 식을 쓰면 백 배 넘게 틀린다.
:::

:::exercise[도는 그릇의 바닥에 생기는 층]
축 $e_3$의 둘레를 각속도 $\Omega_0 > 0$으로 도는 관찰자에게 유체는 힘 $f = -2\Omega_0e_3 \times u$를 받는 것으로 보인다. 원심력은 압력에 넣었다. 반공간 $x_3 > 0$에서 바닥 $x_3 = 0$에서 멈추고 $x_3 \to \infty$에서 $(U, 0, 0)$으로 가는 정상 흐름을 $u = (w_1(x_3), w_2(x_3), 0)$의 꼴로 찾는다.

1. 압력이 $p = -2\Omega_0Ux_2$이면 $W = w_1 + iw_2$가 $\nu W'' = 2i\Omega_0(W - U)$를 만족해야 함을 보이고, 조건에 맞는 $W$를 구하라.
2. 바닥 가까이의 속도는 먼 곳의 흐름과 어떤 각을 이루는가? 옆으로 옮겨지는 유량 $\int_0^\infty w_2\,dx_3$을 구하라.
3. 물($\nu = 10^{-6}\ \mathrm{m^2/s}$)이 담긴 그릇이 $\Omega_0 = 1\ \mathrm{s^{-1}}$로 돌 때 이 층의 두께를 어림하라.
:::

:::solution
**1.** $(u \cdot \nabla)u = 0$이고 $\operatorname{div} u = 0$이다. $-2\Omega_0e_3 \times u = 2\Omega_0(w_2, -w_1, 0)$이므로 방정식은
$$
\begin{aligned}
\nu w_1'' + 2\Omega_0w_2 &= 0, \\
\nu w_2'' - 2\Omega_0w_1 + 2\Omega_0U &= 0
\end{aligned}
$$
이다. 둘째 식에 $i$를 곱해 더하면 $\nu W'' = -2\Omega_0w_2 + 2i\Omega_0(w_1 - U) = 2i\Omega_0(W - U)$이다. $(1 + i)^2 = 2i$이므로 $\delta = \sqrt{\nu/\Omega_0}$로 두면 일반해는
$$
W = U + Ae^{-(1+i)x_3/\delta} + Be^{(1+i)x_3/\delta}
$$
이다. 먼 곳의 조건에서 $B = 0$, 바닥의 조건에서 $A = -U$이다. 곧
$$
\begin{aligned}
w_1 &= U\bigl(1 - e^{-x_3/\delta}\cos(x_3/\delta)\bigr), \\
w_2 &= Ue^{-x_3/\delta}\sin(x_3/\delta)
\end{aligned}
$$
이다.

**2.** $x_3 \to 0$에서 $W \approx U(1 + i)x_3/\delta$이므로 먼 곳의 흐름에서 왼쪽으로 $45^\circ$ 돌아간 방향이다. 또
$$
\begin{aligned}
\int_0^\infty w_2\,dx_3 &= U\delta\int_0^\infty e^{-s}\sin s\,ds \\
&= \frac{U\delta}{2}
\end{aligned}
$$
이다. 먼 곳에서는 옆으로 미는 힘과 압력 기울기가 비기는데, 바닥 가까이에서는 유체가 느려 옆으로 미는 힘이 약하다. 그래서 압력이 낮은 쪽으로 유체가 밀린다.

**3.** $\delta = \sqrt{10^{-6}/1}\ \mathrm{m} = 1\ \mathrm{mm}$이다. 그릇의 깊이나 먼 곳의 속도 $U$와 관계없다. 찻잔의 바닥에서 찻잎이 가운데로 모이는 것도 이런 얇은 층에서 압력이 낮은 쪽으로 가는 흐름 때문이다.
:::

:::exercise[늘이기를 멈춘 소용돌이]
$\alpha \ge 0$이고 $S(x) = (-\frac\alpha2x_1, -\frac\alpha2x_2, \alpha x_3)$, $\Gamma \ne 0$이며 $L : [0, \infty) \to (0, \infty)$는 매끄럽다. $r = \sqrt{x_1^2 + x_2^2}$으로 쓰고
$$
\begin{aligned}
u = S + {}&\frac{\Gamma}{2\pi r^2}(1 - e^{-r^2/L(t)}) \\
&\cdot (-x_2, x_1, 0)
\end{aligned}
$$
으로 둔다. $r = 0$에서는 $u = S$이다.

1. $u$가 어떤 압력과 함께 $\mathbb{R}^3 \times (0, \infty)$에서 힘이 $0$인 해인 것은 정확히 $L' = 4\nu - \alpha L$일 때임을 보여라.
2. $\alpha > 0$이면 $L(0)$이 무엇이든 오래 지난 뒤의 모양은 무엇인가?
3. 늘어나는 소용돌이가 정상 상태에 있다가 시각 $0$에 늘이기가 갑자기 멈추면($\alpha$가 $0$이 되면) 그 뒤는 램–오센 소용돌이의 시각을 얼마만큼 옮긴 것인가? $\nu = 10^{-6}\ \mathrm{m^2/s}$, $\alpha = 0.01\ \mathrm{s^{-1}}$일 때 가장 빠른 곳의 반지름을 멈추는 순간과 $300$초 뒤에 구하라.
:::

:::solution
**1.** $\frac{1}{r^2}(1 - e^{-r^2/L})$은 $r^2$의 수렴하는 거듭제곱급수이므로 $u$는 매끄럽다. $\operatorname{div} u = \operatorname{div} S = 0$이고 소용돌이도는 $(0, 0, \zeta)$,
$$
\zeta(r, t) = \frac{\Gamma}{\pi L}e^{-r^2/L}
$$
이다. $\zeta$는 $x_3$에 따르지 않는다. 도는 부분은 $\operatorname{grad}\zeta$와 수직이므로 $u \cdot \nabla\zeta = -\frac{\alpha r}{2}\partial_r\zeta = \frac{\alpha r^2}{L}\zeta$이고, 늘이는 항은 $\alpha\zeta$, $\operatorname{lap}\zeta = \bigl(\frac{4r^2}{L^2} - \frac4L\bigr)\zeta$이며 $\partial_t\zeta = L'\bigl(\frac{r^2}{L^2} - \frac1L\bigr)\zeta$이다. 따라서
$$
\begin{aligned}
&\partial_t\zeta + u \cdot \nabla\zeta - \alpha\zeta - \nu\operatorname{lap}\zeta \\
&\quad = (L' + \alpha L - 4\nu)\Bigl(\frac{r^2}{L^2} - \frac1L\Bigr)\zeta
\end{aligned}
$$
이다. 이것이 모든 곳에서 $0$인 것은 정확히 $L' = 4\nu - \alpha L$일 때이다. $\mathbb{R}^3$은 별 모양이므로 [[vorticity-equation|소용돌이도 방정식]]의 (1)과 (4)에 의해 이것이 해일 조건이다.

**2.** $L(t) = \frac{4\nu}{\alpha} + \bigl(L(0) - \frac{4\nu}{\alpha}\bigr)e^{-\alpha t}$이므로 $L \to 4\nu/\alpha$이고, $u$는 [[burgers-vortex|늘어나는 소용돌이]]의 (2)의 흐름으로 다가간다. 처음에 굵든 가늘든 $1/\alpha$쯤의 시간이 지나면 같은 굵기가 된다.

**3.** $\alpha = 0$이면 $L' = 4\nu$이고 $L(0) = 4\nu/\alpha$이므로 ($\alpha$는 멈추기 전의 값)
$$
L(t) = 4\nu\Bigl(t + \frac1\alpha\Bigr)
$$
이다. 곧 [[lamb-oseen-vortex|램–오센 소용돌이]]의 시각 $t + \frac1\alpha$의 모양이다. 그 (3)에 의해 가장 빠른 곳은 $r = 2s_0\sqrt{\nu(t + 1/\alpha)}$이고 $s_0 \approx 1.1209$이다. $1/\alpha = 100\ \mathrm{s}$이므로 멈추는 순간에는 $2.24\ \mathrm{cm}$, $300$초 뒤에는 시각이 $400\ \mathrm{s}$인 것과 같아 두 배인 $4.48\ \mathrm{cm}$이다. 늘이기가 굵기를 붙들고 있었고, 멈추면 점성이 퍼뜨리는 일만 남는다.
:::
