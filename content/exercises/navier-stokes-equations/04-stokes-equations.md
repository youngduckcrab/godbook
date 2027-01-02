---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[기름방울에 실린 전하]
공기 속에서 반지름을 모르는 작은 기름방울이 일정한 속도 $V = 1.0 \times 10^{-4}\ \mathrm{m/s}$로 가라앉는다. 기름의 밀도는 $900\ \mathrm{kg/m^3}$, 공기의 밀도는 $1.2\ \mathrm{kg/m^3}$, 공기의 점성계수는 $\mu = 1.8 \times 10^{-5}\ \mathrm{Pa\cdot s}$이고 $g = 9.8\ \mathrm{m/s^2}$이다. 위로 미는 전기장 $2.0 \times 10^5\ \mathrm{V/m}$를 걸었더니 방울이 멈췄다.

1. 방울의 반지름과, 가라앉을 때 받던 항력을 구하라.
2. 방울의 전하를 구하라.
3. 스토크스의 항력 법칙을 써도 되는지 레이놀즈 수로 따져라.
:::

:::solution
**1.** [[drag-on-a-sphere|구가 받는 항력]]의 (4)를 $a$에 대해 풀면
$$
\begin{aligned}
a &= \sqrt{\frac{9\mu V}{2(\rho_s - \rho)g}} \\
&= \sqrt{\frac{9 \cdot 1.8 \times 10^{-5} \cdot 10^{-4}}{2 \cdot 898.8 \cdot 9.8}}\ \mathrm{m} \\
&= 9.59 \times 10^{-7}\ \mathrm{m}
\end{aligned}
$$
이다. 약 $1\ \mathrm{\mu m}$이다. 항력은 그 (2)에서
$$
6\pi\mu aV = 3.25 \times 10^{-14}\ \mathrm{N}
$$
이다.

**2.** 가라앉을 때의 항력은 무게에서 부력을 뺀 것과 같다. 방울이 멈추면 항력은 없고 전기의 힘이 그 몫을 맡으므로, 전하의 크기는
$$
\frac{3.25 \times 10^{-14}\ \mathrm{N}}{2.0 \times 10^5\ \mathrm{V/m}} = 1.63 \times 10^{-19}\ \mathrm{C}
$$
이다. 전자 하나의 전하 $1.60 \times 10^{-19}\ \mathrm{C}$에 가깝다. 저울로는 잴 수 없는 힘을 가라앉는 속도로 잰 것이다.

**3.** $R = \rho Va/\mu = 6.4 \times 10^{-6}$으로 아주 작으므로 관성을 뺀 것은 이치에 맞다. 다만 반지름이 공기 분자가 서로 부딪치기까지 가는 거리의 열몇 배밖에 안 되어, 점착 조건이 조금 어긋난다. 정밀한 실험은 이것을 따로 보정한다. 여기서는 하지 않았다.
:::

:::exercise[제자리에서 도는 구]
반지름이 $a$인 구가 끝없이 퍼진 유체 속에서 $e_3$을 축으로 각속도 $\omega_0$으로 돈다. 구의 겉면에서 유체의 속도는 $\omega_0e_3 \times x$이고 먼 곳의 유체는 멈춰 있다. 관성은 무시한다.

1. $u(x) = \dfrac{a^3\omega_0}{r^3}\,e_3 \times x$, $P = 0$이 $r = \lvert x \rvert > a$에서 스토크스 방정식의 해임을 보여라.
2. 같은 경계 조건을 만족하고 $\lvert x \rvert \ge 2a$에서 $\lvert u \rvert \le C/\lvert x \rvert$, $\lvert\partial_ju\rvert \le C/\lvert x \rvert^2$, $\lvert P \rvert \le C/\lvert x \rvert^2$인 해는 이것뿐임을 보여라. 해와 일계 편도함수는 겉면까지 연속으로 늘어난다고 한다.
3. 유체가 구를 늦추는 돌림힘이 $8\pi\mu a^3\omega_0$임을 보여라.
4. 반지름 $1\ \mathrm{\mu m}$, 밀도 $1000\ \mathrm{kg/m^3}$인 알갱이가 물($\mu = 10^{-3}\ \mathrm{Pa\cdot s}$)에서 도는 것을 멈추는 데 걸리는 시간을 어림하라. 순간마다 3의 돌림힘을 받는다고 하자.
:::

:::solution
**1.** $\partial_j(1/r) = -x_j/r^3$이고 $1/r$는 조화함수이므로 $x_j/r^3$은 $x \ne 0$에서 조화함수이다. $u = a^3\omega_0(-x_2, x_1, 0)/r^3$의 성분은 이런 함수의 상수배이므로 $\operatorname{lap} u = 0$이다. 또 $r^{-3}$의 기울기는 $x$의 방향이라 $e_3 \times x$와 수직이고 $\operatorname{div}(e_3 \times x) = 0$이므로 $\operatorname{div} u = 0$이다.

**2.** 그런 해 $(\widehat{u}, \widehat{P})$와의 차이 $(v, Q)$를 보자. 방정식이 선형이므로 차이도 해이고 $\lvert x \rvert = a$에서 $v = 0$이다. 1의 $u$는 $1/r^2$, 그 편도함수는 $1/r^3$의 크기로 줄어드니 차이도 같은 꼴의 조건을 만족한다. [[stokes-flow-past-a-sphere|구를 지나는 느린 흐름]]의 (3)을 $U = 0$으로 쓰면 $v = 0$, $Q = 0$이다.

**3.** $g(r) = a^3\omega_0r^{-3}$으로 쓰고 $Kx = e_3 \times x$라 하자. $K$는 반대칭행렬이다. $Du = gK + \frac{g'}{r}(Kx)x^T$이므로 구의 겉면에서
$$
\begin{aligned}
T\hat{n} &= \mu(Du + (Du)^T)\frac xr \\
&= \mu g'(a)Kx = -\frac{3\mu\omega_0}{a}\,Kx
\end{aligned}
$$
이다. $gK$의 몫은 반대칭이라 없어지고 $\langle Kx, x \rangle = 0$을 썼다. 돌림힘의 $e_3$ 성분은 $\langle x \times Kx, e_3 \rangle = x_1^2 + x_2^2$을 쓰면
$$
\begin{aligned}
&-\frac{3\mu\omega_0}{a}\int_{\partial B(0,a)}(x_1^2 + x_2^2)\,d\sigma \\
&\quad = -\frac{3\mu\omega_0}{a}\cdot\frac23a^2\cdot4\pi a^2 \\
&\quad = -8\pi\mu a^3\omega_0
\end{aligned}
$$
이다. 세 좌표의 제곱의 적분은 대칭에 의해 같으므로 $x_1^2 + x_2^2$의 적분은 $a^2$의 적분의 $\frac23$이다. 나머지 성분은 $x_1x_3$, $x_2x_3$의 적분이라 $0$이고, 힘의 합도 $0$이다. 그래서 속도가 점힘의 $1/r$보다 빨리 $1/r^2$으로 줄어든다.

**4.** 밀도가 $\rho_s$인 구의 관성모멘트는 $\frac{8}{15}\pi\rho_sa^5$이므로 $\frac{8}{15}\pi\rho_sa^5\omega_0' = -8\pi\mu a^3\omega_0$이고, 각속도는 $e^{-t/\tau}$로 줄어든다.
$$
\begin{aligned}
\tau = \frac{\rho_sa^2}{15\mu} &= \frac{10^3 \cdot 10^{-12}}{0.015}\ \mathrm{s} \\
&\approx 6.7 \times 10^{-8}\ \mathrm{s}
\end{aligned}
$$
이다. 물속의 작은 알갱이는 밀던 것이 없어지면 곧바로 멈춘다. 처음 각속도는 상관없다.
:::

:::exercise[나란히 가라앉는 두 알갱이]
같은 구 두 개가 느린 흐름에서 가라앉는다. 반지름은 $a$, 중심 사이의 거리는 $d$이고 $d$는 $a$보다 훨씬 크다. 혼자일 때 가라앉는 속도는 $V$이다. 한 구가 다른 구의 자리에 만드는 속도를, 구가 유체에 주는 힘 $6\pi\mu aV$의 점힘 흐름으로 어림하고, 각 구는 그 속도만큼 더 실려 간다고 하자.

1. 두 구가 옆으로 나란할 때와 위아래로 놓일 때 속도는 각각 $V$의 몇 배인가? $d = 10a$에서 값을 구하라.
2. 두 구를 잇는 선이 연직선과 각 $\phi$를 이루면 두 구는 어느 쪽으로 밀리는가? 옆으로 가는 속도가 가장 큰 각은 얼마인가?
3. 이 어림에서 두 구 사이의 거리와 방향은 시간에 따라 어떻게 되는가?
:::

:::solution
아래로 향하는 단위벡터를 $e$, 한 구에서 다른 구로 가는 단위벡터를 $h$라 하자. [[stokeslet|점힘이 만드는 스토크스 흐름]]의 $E$를 쓰면, 힘 $6\pi\mu aVe$가 $dh$만큼 떨어진 곳에 만드는 속도는
$$
\begin{aligned}
&\frac{6\pi\mu aV}{8\pi\mu d}\bigl(e + \langle e, h \rangle h\bigr) \\
&\quad = \frac{3a}{4d}V\bigl(e + \langle e, h \rangle h\bigr)
\end{aligned}
$$
이다. 힘을 구의 항력과 같게 둔 것은 [[drag-on-a-sphere|구가 받는 항력]]의 (2)이고, 구에서 멀 때 구의 흐름이 점힘 흐름에 가깝다는 것은 [[stokes-flow-past-a-sphere|구를 지나는 느린 흐름]]의 (4)이다.

**1.** 나란하면 $\langle e, h \rangle = 0$이므로 $1 + \frac{3a}{4d}$배, 위아래이면 $h = \pm e$이므로 $1 + \frac{3a}{2d}$배이다. $d = 10a$이면 각각 $1.075$배와 $1.15$배이다. 둘 다 혼자일 때보다 빠르다.

**2.** $\langle e, h \rangle = \cos\phi$가 되게 $h$가 아래쪽을 가리키도록 잡으면, $h$의 옆 성분의 크기가 $\sin\phi$이므로 옆으로 가는 속도는
$$
\frac{3a}{4d}V\sin\phi\cos\phi = \frac{3a}{8d}V\sin2\phi
$$
이고 아래쪽에 있는 구가 치우친 쪽으로 간다. $\phi = 45^\circ$에서 가장 크다. 중력은 곧장 아래로 당기는데도 둘은 비스듬히 미끄러진다.

**3.** 더해진 속도의 식은 $h$를 $-h$로 바꾸어도 같으므로 두 구의 속도가 같다. 따라서 거리와 방향이 그대로이고, 비스듬한 짝은 계속 같은 비스듬한 길을 간다. 가까워져서 $a/d$의 더 높은 차수가 중요해지거나 관성이 무시할 수 없게 되면 이 결론은 이 어림만으로 말할 수 없다.
:::

:::exercise[어느 결과가 답하는가]
다음마다 이 단원의 어느 결과를 쓰면 되는지 고르고, 묻는 것에 답하라. 쓸 수 없으면 까닭을 적어라.

1. 모서리가 많은 다각형 그릇에서 성분이 $\mathbf{L}^2(\Omega)$의 원소인 힘을 줄 때 느린 정상 흐름이 있는지 알기.
2. 1의 힘이 매끄러울 때 벽에서 떨어진 곳의 속도에 이계 편도함수가 있는지 알기.
3. 공간에서 모양이 복잡한 작은 물체가 느린 유체에 주는 힘의 합만 알 때, 멀리 떨어진 곳의 속도를 어림하기.
4. 힘이 없을 때 그릇 속의 느린 흐름이 가장 늦게 줄어드는 비율을 아래에서 누르기.
5. 강을 가로지르는 긴 줄에 닿는 아주 느린 물의 항력을, 줄에 수직인 단면의 평면 문제로 구하기. 줄은 끝없이 넓은 물속에 있다고 한다.
:::

:::solution
**1.** [[weak-solution-of-the-stokes-problem|스토크스 문제의 약한 해]]의 (1)이다. 유계 열린집합이면 되고 벽이 매끄러울 필요가 없다. 해는 정확히 하나이다.

**2.** [[interior-regularity-for-the-stokes-equations|스토크스 방정식의 안쪽 매끄러움]]이다. 안쪽에서는 해가 매끄러운 벡터장으로 주어진다. 모서리까지 매끄럽다는 말은 하지 않는다.

**3.** [[stokeslet|점힘이 만드는 스토크스 흐름]]의 (3)이다. 매끄럽게 흩어진 힘으로 물체를 나타낸다면, 멀리서는 힘의 합 $F$의 점힘 흐름 $\frac1\mu E(x)F$와 $C/\lvert x \rvert^2$ 이하로 다를 뿐이다. 모양은 $C$에만 들어간다.

**4.** [[stokes-eigenfunctions|스토크스 고유함수]]의 (2)와 (4)이다. (4)에서 고유함수의 흐름은 $e^{-\nu\lambda t}$로 줄어들고 가장 작은 $\lambda$는 $\lambda_1(V(\Omega))$이며, (2)의 (i)에서 이 값은 $\lambda_1(\Omega)$ 이상이다. $\Omega$가 상자에 들면 막의 고윳값 $\lambda_1(\Omega)$는 상자의 것으로 아래에서 눌린다.

**5.** 그대로는 구할 수 없다. [[stokes-paradox|스토크스의 역설]]의 (3)에 의해, 줄에서 멈추고 먼 곳에서 $0$이 아닌 일정한 속도로 가는 평면의 스토크스 흐름이 없다. 이것은 줄의 항력이 없다는 뜻이 아니라, 관성을 모두 버린 평면 모형이 먼 곳에서 맞지 않는다는 뜻이다. 반지름 $L$인 바깥 벽이 있다면 (4)의 $4\pi\mu U/\lambda(L)$를 쓸 수 있지만, 값이 $L$에 따라 계속 변하므로 어떤 $L$을 쓸지 따로 정해야 한다.
:::

:::exercise[기울기의 크기가 가장 작은 흐름]
$\Omega$는 유계 열린집합이고 $g \in \mathbf{H}^1(\Omega)^n$, $\operatorname{div} g = 0$이다. $u$는 힘이 $0$이고 경계에서 $g$와 같은 스토크스 문제의 약한 해, 곧 $u - g \in V(\Omega)$이고 모든 $v \in V(\Omega)$에서 $\langle \mathsf{D}u, \mathsf{D}v \rangle = 0$인 원소이다.

1. $w - g \in V(\Omega)$인 모든 $w$에서
   $$
   \begin{aligned}
   \lVert \mathsf{D}w \rVert^2 = {}&\lVert \mathsf{D}u \rVert^2 \\
   &+ \lVert \mathsf{D}(w - u) \rVert^2
   \end{aligned}
   $$
   임을 보이고, $\lVert \mathsf{D}w \rVert$가 가장 작은 $w$는 $u$뿐임을 말하라.
2. 고리 $1 < \lvert x \rvert < 2$에서 안쪽 원은 속도 $e_\theta$로 돌고 바깥 원은 멈춰 있다. $u = \bigl(-\frac r3 + \frac{4}{3r}\bigr)e_\theta$와 $w = (2 - r)e_\theta$에서 $\lVert \mathsf{D}u \rVert^2$과 $\lVert \mathsf{D}w \rVert^2$을 구하여 1을 확인하라.
:::

:::solution
**1.** $w - u = (w - g) - (u - g) \in V(\Omega)$이므로 $\langle \mathsf{D}u, \mathsf{D}(w - u) \rangle = 0$이다. $w = u + (w - u)$의 노름을 펼치면 등식이 나온다. 그러므로 $\lVert \mathsf{D}w \rVert \ge \lVert \mathsf{D}u \rVert$이고, 등호이면 $\mathsf{D}(w - u) = 0$이다. $V(\Omega)$에서 $\lVert \mathsf{D}\cdot \rVert$는 노름이므로([[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 (1)) $w = u$이다. 이런 $u$가 하나 있다는 것은 [[weak-solution-of-the-stokes-problem|스토크스 문제의 약한 해]]의 (4)의 (i)이다.

**2.** 먼저 $u$가 1의 것임을 보자. $\alpha r + \beta/r$의 꼴이므로 고리에서 $\operatorname{lap} u = 0$이고 $\operatorname{div} u = 0$이며, $r = 1$에서 $1$, $r = 2$에서 $0$이다. 고리의 시험장 $\varphi \in \mathcal{V}(\Omega)$와 부분적분하면 $\langle \mathsf{D}u, \mathsf{D}J_\Omega\varphi \rangle = -\int\langle \operatorname{lap} u, \varphi \rangle = 0$이고, $\mathcal{V}(\Omega)$가 주는 원소는 $V(\Omega)$에서 조밀하다. 또 $w - u$는 연속이고 두 원에서 $0$이며 일계 편도함수가 유계이므로 [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $\mathbf{H}^1_0(\Omega)^2$의 원소이고, 발산이 $0$이다. 고리는 사슬 영역이므로([[divergence-and-the-inf-sup-condition|발산의 전사성과 하한-상한 조건]]의 (5)) [[characterization-of-solenoidal-spaces|공간 H 와 V 의 특징]]의 (1)에 의해 $w - u \in V(\Omega)$이다. $g = u$로 두면 1의 가정이 맞는다.

$v(r)e_\theta$의 미분의 행렬의 성분의 제곱의 합은 $v'^2 + v^2/r^2$이다. $u$에서는
$$
\begin{aligned}
v'^2 + \frac{v^2}{r^2} &= \Bigl(\frac13 + \frac{4}{3r^2}\Bigr)^2 \\
&\quad + \Bigl(\frac13 - \frac{4}{3r^2}\Bigr)^2 \\
&= \frac29 + \frac{32}{9r^4}
\end{aligned}
$$
이므로
$$
\begin{aligned}
\lVert \mathsf{D}u \rVert^2 &= 2\pi\int_1^2\Bigl(\frac29r + \frac{32}{9r^3}\Bigr)dr \\
&= 2\pi\Bigl(\frac13 + \frac43\Bigr) = \frac{10\pi}{3}
\end{aligned}
$$
이다. $w$에서는 $1 + (2 - r)^2/r^2$이므로
$$
\begin{aligned}
\lVert \mathsf{D}w \rVert^2 &= 2\pi\int_1^2\Bigl(2r - 4 + \frac4r\Bigr)dr \\
&= 2\pi(4\log2 - 1)
\end{aligned}
$$
이다. 수로는 $10.472$와 $11.138$이다. 속도가 반지름에 따라 곧게 줄어드는 흐름이 더 단순해 보이지만 기울기의 크기로는 $6\%$쯤 손해이다.
:::

:::exercise[구에서 멀리 가면 되살아나는 관성]
$(u, P)$는 구를 지나는 느린 흐름이고 $U > 0$, $\nu = \mu/\rho$, $R = aU/\nu$이다. 구의 뒤쪽 축 위의 점 $(0, 0, r)$, $r > a$에서 본다.

1. 이 점에서 버린 항 $(u \cdot \nabla)u$의 크기를 남긴 항 $\nu\operatorname{lap} u$의 크기로 나눈 비가
   $$
   \frac{Ur}{2\nu}\Bigl(1 - \frac{3a}{2r} + \frac{a^3}{2r^3}\Bigr)\Bigl(1 - \frac{a^2}{r^2}\Bigr)
   $$
   임을 보여라.
2. $R$이 아무리 작아도 이 비가 $1$보다 큰 곳이 있음을 보이고, $R$이 작을 때 비가 $1$이 되는 거리를 어림하라. $R = 0.008$일 때는 얼마인가?
3. 그런데도 항력의 식은 왜 쓸모가 있는가? 구 가까이에서 비가 얼마인지로 설명하라.
:::

:::solution
**1.** 축 위에서는 [[stokes-flow-past-a-sphere|구를 지나는 느린 흐름]]의 (2)의 $u_r$을 $\theta = 0$으로 읽어 $u = (0, 0, \upsilon(r))$,
$$
\upsilon(r) = U\Bigl(1 - \frac{3a}{2r} + \frac{a^3}{2r^3}\Bigr)
$$
이다. 이 점에서 $(u \cdot \nabla)u = \upsilon\,\partial_3u$이고, 축 위에서 $u$의 첫째와 둘째 성분이 늘 $0$이므로 $\partial_3u = (0, 0, \upsilon')$이다.
$$
\upsilon' = \frac{3aU}{2r^2}\Bigl(1 - \frac{a^2}{r^2}\Bigr)
$$
이다. 한편 $\mu\operatorname{lap} u = \operatorname{grad} P$이고 축 위에서 $P = -\frac{3\mu aU}{2}x_3^{-2}$이며, 대칭에 의해 기울기는 축의 방향이므로 $\nu\operatorname{lap} u = (0, 0, 3\nu aU/r^3)$이다. 나누면 구하는 식이다.

**2.** 두 괄호는 $r \to \infty$에서 $1$로 가므로 비는 $\frac{Ur}{2\nu}$처럼 한없이 커진다. 비가 $1$인 곳은 $r \approx 2\nu/U = 2a/R$이다. $R = 0.008$이면 $2/R = 250$이고, 식을 그대로 풀면 $r \approx 251.5a$이다. 안개 방울이라면 방울의 지름의 백 배 남짓한 곳이다.

**3.** $a \le r$에서 두 괄호는 $0$과 $1$ 사이이므로 비는 $\frac R2\cdot\frac ra$ 이하이다. $r = 10a$까지도 $5R$ 이하이고, $R = 0.008$이면 $0.04$이다. 힘이 생기는 구의 둘레에서는 버린 항이 정말 작고, 어긋나는 곳에서는 속도가 이미 $U$에 가까워 두 항이 모두 작다. 이것은 식이 쓸모 있는 까닭의 설명이지 오차의 증명은 아니다. 평면의 원기둥에서는 이 어긋남이 먼 곳의 문제로 그치지 않고 해 자체를 없애는데, 그것이 [[stokes-paradox|스토크스의 역설]]이다.
:::

:::exercise[정사각형 수조의 소용돌이가 남는 시간]
$\Omega = (0, 1)^2$이고 $\psi(x) = (\sin\pi x_1\sin\pi x_2)^2$이다.

1. $v = \nabla^\perp\psi$가 주는 원소가 $V(\Omega)$에 들고 $\lVert v \rVert^2 = \frac{3\pi^2}{8}$, $\lVert \mathsf{D}v \rVert^2 = 2\pi^4$임을 보여라.
2. $2\pi^2 < \lambda_1(V(\Omega)) \le \frac{16\pi^2}{3}$임을 보여라.
3. 한 변이 $10\ \mathrm{cm}$인 정사각형 단면의 수조에 물($\nu = 10^{-6}\ \mathrm{m^2/s}$)이 들어 있다. 평면의 느린 흐름으로 볼 때 가장 오래 남는 모양의 속도가 $e^{-1}$배가 되는 시간을 위아래로 눌러라.
:::

:::solution
**1.** $\psi$는 매끄럽고, $\psi = \sin^2\pi x_1\sin^2\pi x_2$의 일계 편도함수는
$$
\begin{aligned}
\partial_1\psi &= \pi\sin2\pi x_1\sin^2\pi x_2, \\
\partial_2\psi &= \pi\sin^2\pi x_1\sin2\pi x_2
\end{aligned}
$$
이다. 네 변에서 모두 $0$이므로 $v$는 벽에서 $0$이다. [[vanishing-boundary-values-criterion|경계에서 0 인 연속함수]]의 (2)의 (i)에 의해 $v$는 $\mathbf{H}^1_0(\Omega)^2$의 원소를 주고 $\operatorname{div} v = 0$이다. 정사각형은 볼록하므로 사슬 영역이고, [[characterization-of-solenoidal-spaces|공간 H 와 V 의 특징]]의 (1)에 의해 $V(\Omega)$에 든다.

$\int_0^1\sin^22\pi s\,ds = \frac12$, $\int_0^1\sin^4\pi s\,ds = \frac38$이므로 $\lVert v \rVert^2 = 2\pi^2\cdot\frac12\cdot\frac38 = \frac{3\pi^2}{8}$이다. 또
$$
\begin{aligned}
\operatorname{lap}\psi = 2\pi^2(&\cos2\pi x_1\sin^2\pi x_2 \\
&+ \sin^2\pi x_1\cos2\pi x_2)
\end{aligned}
$$
이다. $\int_0^1\cos2\pi s\sin^2\pi s\,ds = -\frac14$이므로 제곱의 적분은
$$
4\pi^4\Bigl(\frac12\cdot\frac38 + \frac38\cdot\frac12 + 2\cdot\frac1{16}\Bigr) = 2\pi^4
$$
이다. [[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 (5)에 의해 $\lVert \mathsf{D}v \rVert$는 소용돌이도 $-\operatorname{lap}\psi$의 노름이므로 $\lVert \mathsf{D}v \rVert^2 = 2\pi^4$이다.

**2.** 같은 항목의 (2)의 (ii)에서 $\lambda_1(V(\Omega))\lVert v \rVert^2 \le \lVert \mathsf{D}v \rVert^2$이므로
$$
\lambda_1(V(\Omega)) \le \frac{2\pi^4}{3\pi^2/8} = \frac{16\pi^2}{3}
$$
이다. 아래쪽은 [[stokes-eigenfunctions|스토크스 고유함수]]의 (2)의 (ii)에서 $\lambda_1(V(\Omega)) > \lambda_1(\Omega)$이고, [[poincare-friedrichs-inequality|푸앵카레–프리드릭스 부등식]]의 (2)에서 $\lambda_1(\Omega) \ge 2\pi^2$이다.

**3.** 한 변이 $\ell$이면 길이를 $\ell$로 재어 고윳값이 $\ell^{-2}$배가 되므로, 시간은 $\ell^2/(\nu\lambda)$, $\lambda = \lambda_1(V((0,1)^2))$이다. $\ell^2/\nu = 10^4\ \mathrm{s}$이고 $19.73 < \lambda < 52.64$이므로 시간은
$$
\frac{10^4}{52.64}\ \mathrm{s} \approx 190\ \mathrm{s}
$$
보다 길고
$$
\frac{10^4}{19.73}\ \mathrm{s} \approx 507\ \mathrm{s}
$$
보다 짧다. 다항식의 시험장을 많이 써서 계산하면 $\lambda$는 약 $52.34$이고 시간은 약 $191$초이다. 이 값은 증명한 것이 아니라 계산한 값이다. 시험장 하나로 얻은 위쪽 한계가 실제 값에 아주 가까웠던 셈이다. 실제 수조는 바닥이 있어서 더 빨리 멈춘다.
:::
