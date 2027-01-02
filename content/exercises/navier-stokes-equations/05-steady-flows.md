---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[평균을 정하지 않은 주기 흐름]
$n = 2$, $\nu, F > 0$이고 힘은 $f = (F\sin x_2, 0)$이다. 평균을 미리 정하지 않은 주기적인 정상해를 생각한다.

1. 실수 $c_1$, $c_2$마다
   $$
   \begin{aligned}
   u_1 &= c_1 + A\sin x_2 + B\cos x_2, \\
   u_2 &= c_2
   \end{aligned}
   $$
   이고 압력이 상수인 정상해가 되는 $A$, $B$를 구하라.
2. 힘이 아무리 작아도 주기적인 정상해는 여럿이다. 작은 자료의 유일성 정리와 어긋나지 않는 까닭을 말하라.
3. $c_2$가 커지면 힘이 만드는 층밀림의 크기 $\sqrt{A^2 + B^2}$은 어떻게 되는가? 왜 그런지 설명하라.
:::

:::solution
**1.** $\operatorname{div} u = 0$이고 $(u \cdot \nabla)u = (c_2\partial_2u_1, 0)$이다. 첫 성분의 방정식은
$$
\begin{aligned}
&c_2(A\cos x_2 - B\sin x_2) \\
&\quad = -\nu(A\sin x_2 + B\cos x_2) \\
&\qquad + F\sin x_2
\end{aligned}
$$
이다. 계수를 견주면 $\nu A - c_2B = F$, $c_2A + \nu B = 0$이므로
$$
A = \frac{\nu F}{\nu^2 + c_2^2}, \quad B = -\frac{c_2F}{\nu^2 + c_2^2}
$$
이다.

**2.** 평균이 $(c_1, c_2)$인 해가 저마다 있으므로 무한히 많다. [[uniqueness-for-small-steady-flows|작은 자료의 정상해는 하나뿐이다]]의 해는 $V_{\mathrm{per}}$의 원소이고, $V_{\mathrm{per}}$는 평균이 $0$인 벡터장만 담는다([[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 (4)의 (iii)). 위의 해 가운데 $V_{\mathrm{per}}$에 드는 것은 $c_1 = c_2 = 0$인 것 하나이고, 그것은 $u = (\frac F\nu\sin x_2, 0)$이다. 벽이 없고 힘의 평균이 $0$이면 전체를 밀거나 붙드는 것이 없어서 평균 속도가 정해지지 않는다. 벽이 있는 (D)에서는 점착 조건이 이것을 막는다.

**3.** $\sqrt{A^2 + B^2} = \dfrac{F}{\sqrt{\nu^2 + c_2^2}}$이므로 $c_2$가 커지면 $F/\lvert c_2 \rvert$처럼 줄어든다. 유체가 $x_2$의 방향으로 빨리 지나가면 한 입자가 오른쪽으로 미는 힘과 왼쪽으로 미는 힘을 번갈아 받아, 속도가 붙기 전에 힘의 방향이 바뀐다.
:::

:::exercise[원판을 젓는 힘의 유일성 한계]
반지름이 $a$인 원판 $\Omega$에 힘 $f = \dfrac gare_\theta$를 준다. $g > 0$은 테두리에서의 힘의 크기(단위 질량마다, $\mathrm{m/s^2}$)이고 $r = \lvert x \rvert$, $re_\theta = (-x_2, x_1)$이다.

1. $u = \dfrac{g}{8\nu a}(a^2 - r^2)\,re_\theta$가 정상 나비에–스토크스 방정식의 해이고 벽에서 멈춤을 보여라.
2. $\ell(v) = \langle f, v \rangle$의 크기가 $\lvert\ell\rvert_* = g a^2\sqrt{\pi/48}$임을 보여라.
3. $\dfrac{ga^3}{\nu^2} < 13.2$이면 정상 약한 해가 1의 것 하나뿐임을 보여라.
4. $a = 1\ \mathrm{cm}$인 그릇에서 기름($\nu = 10^{-4}\ \mathrm{m^2/s}$)과 물($\nu = 10^{-6}\ \mathrm{m^2/s}$)의 경우 3의 $g$의 한계를 구하라. 이보다 큰 힘에서는 무엇을 말할 수 있는가?
:::

:::solution
**1.** $v(r) = \frac{g}{8\nu a}(a^2r - r^3)$으로 쓰면 $u = v(r)e_\theta$이다. $r$의 몫은 $v'' + \frac1rv' - \frac{v}{r^2} = 0$이고 $r^3$에서는 $6r + 3r - r = 8r$이므로 $-\nu\operatorname{lap} u = \frac gare_\theta = f$이다. 대류항은 $-\frac{v^2}{r}\cdot\frac xr$이고 $\frac{v^2}{r}$은 $r$의 다항식이므로 $p = \int_0^r\frac{v(s)^2}{s}ds$의 기울기가 이것과 비긴다. $\operatorname{div} u = 0$이고 $v(a) = 0$이다.

**2.** 1의 계산에서 $-\nu\operatorname{lap} u = f$이므로, 압력을 $0$으로 하면 $u$는 대류항이 없는 스토크스 문제의 해이기도 하다. 원판은 사슬 영역이므로 [[weak-solution-of-the-stokes-problem|스토크스 문제의 약한 해]]의 (5)에 의해 약한 해이다. 모든 $w \in V(\Omega)$에서 $\nu\langle \mathsf{D}u, \mathsf{D}w \rangle = \ell(w)$이므로 $\lvert\ell\rvert_* = \nu\lVert \mathsf{D}u \rVert$이고
$$
\begin{aligned}
\nu^2\lVert \mathsf{D}u \rVert^2 &= \nu\ell(u) \\
&= \frac{\pi g^2}{4a^2}\int_0^a(a^2r^3 - r^5)\,dr \\
&= \frac{\pi g^2}{4a^2}\Bigl(\frac{a^6}{4} - \frac{a^6}{6}\Bigr) = \frac{\pi g^2a^4}{48}
\end{aligned}
$$
이다.

**3.** [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (1)에서 $n = 2$이면 $\kappa = 2^{-1/2}\lambda_1^{-1/2}$이다. [[stokes-eigenfunctions|스토크스 고유함수]]의 (3)에서 단위원판의 $\lambda_1$은 $5.76$보다 크고, 길이를 $a$배 하면 $a^{-2}$배가 되므로 $\kappa < \dfrac{a}{\sqrt{2 \cdot 5.76}} < 0.2947a$이다. 따라서
$$
\begin{aligned}
\frac{\kappa\lvert\ell\rvert_*}{\nu^2} &< 0.2947 \cdot 0.2559\,\frac{ga^3}{\nu^2} \\
&< 0.0755\,\frac{ga^3}{\nu^2}
\end{aligned}
$$
이다. $\frac{ga^3}{\nu^2} < 13.2$이면 오른쪽이 $0.997$보다 작으므로 [[uniqueness-for-small-steady-flows|작은 자료의 정상해는 하나뿐이다]]의 (2)에 의해 정상 약한 해는 하나이다. 1의 $u$는 벽에서 $0$이고 매끄러우므로 약한 해이고, 그 하나는 $u$이다.

**4.** 한계는 $g = 13.2\,\nu^2/a^3$이다. 기름에서는 $0.132\ \mathrm{m/s^2}$, 물에서는 $1.32 \times 10^{-5}\ \mathrm{m/s^2}$이다. 기름은 중력의 $1\%$쯤까지이지만 물은 백만분의 일쯤이다. 점성이 제곱으로 들어가기 때문이다. 이보다 큰 힘에서도 1의 $u$는 여전히 해이다. 이 정리로는 다른 해가 있는지 없는지를 말할 수 없고, 1의 해가 실제로 나타나는지도 말할 수 없다.
:::

:::exercise[두 정상해의 가운데와 차이]
힘이 같은 $\ell$인 정상 약한 해 $u \ne v$가 있다고 하자. 틀은 (D)나 (P)이고 $\kappa$는 삼중선형 형식의 상수, $m = \frac12(u + v)$, $w = u - v$이다.

1. $\lVert \mathsf{D}m \rVert \ge \dfrac\nu\kappa$임을 보여라.
2. $\lVert \mathsf{D}w \rVert^2 \le 4\Bigl(\dfrac{\lvert\ell\rvert_*^2}{\nu^2} - \dfrac{\nu^2}{\kappa^2}\Bigr)$임을 보여라.
3. 힘의 크기가 $\kappa\lvert\ell\rvert_* = 1.1\nu^2$이다. 두 해가 있다면 차이는 $\lVert \mathsf{D}u \rVert$의 상한 $\lvert\ell\rvert_*/\nu$의 몇 배를 넘지 못하는가?
:::

:::solution
**1.** 두 해의 등식에 $w$를 넣어 빼면 $\nu\lVert \mathsf{D}w \rVert^2 + b(u, u, w) - b(v, v, w) = 0$이다. [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (4)에 의해 이 차이는 $b(w, u, w)$이기도 하고 $b(w, v, w)$이기도 하므로, 둘의 평균인 $b(w, m, w)$이다. 그 (1)에 의해
$$
\begin{aligned}
\nu\lVert \mathsf{D}w \rVert^2 &= -b(w, m, w) \\
&\le \kappa\lVert \mathsf{D}m \rVert\lVert \mathsf{D}w \rVert^2
\end{aligned}
$$
이다. $w \ne 0$이므로 $\lVert \mathsf{D}w \rVert^2 > 0$으로 나눈다.

**2.** 내적공간의 등식 $\lVert \mathsf{D}w \rVert^2 + 4\lVert \mathsf{D}m \rVert^2 = 2\lVert \mathsf{D}u \rVert^2 + 2\lVert \mathsf{D}v \rVert^2$과 [[existence-of-steady-navier-stokes-solutions|정상해의 존재]]의 (1)의 $\lVert \mathsf{D}u \rVert, \lVert \mathsf{D}v \rVert \le \lvert\ell\rvert_*/\nu$를 쓰면 $\lVert \mathsf{D}w \rVert^2 \le 4\lvert\ell\rvert_*^2/\nu^2 - 4\lVert \mathsf{D}m \rVert^2$이다. 1을 넣는다.

**3.** 2의 오른쪽을 $\lvert\ell\rvert_*^2/\nu^2$으로 나누면 $4(1 - 1.1^{-2}) = 0.694\ldots$이므로 $0.834$배를 넘지 못한다. $\kappa\lvert\ell\rvert_*$가 $\nu^2$에 가까워지면 이 한계는 $0$으로 간다. 유일성이 깨진다면 문턱 가까이에서는 서로 가까운 두 해로 깨진다. 오른쪽이 음수이면 두 해가 있을 수 없으므로, 작은 힘의 유일성이 다시 나온다.
:::

:::exercise[정상 흐름의 정리 고르기]
다음마다 이 단원의 어느 결과를 쓰면 되는지 고르고, 묻는 것에 답하라. 쓸 수 없으면 까닭을 적어라.

1. 유계 그릇에서 아주 큰 힘을 줄 때 정상 약한 해가 있는가?
2. 계산으로 정상 약한 해 $u$를 하나 얻었고 $\kappa\lVert \mathsf{D}u \rVert = 0.8\nu$, $\kappa\lvert\ell\rvert_* = 1.2\nu^2$이다. 다른 정상 약한 해가 있는가?
3. 위쪽 뚜껑이 미끄러지는 그릇에서 힘이 $0$이므로 작은 힘의 정리에 의해 $u = 0$뿐이라고 말해도 되는가?
4. $\kappa\lvert\ell\rvert_* = 0.9\nu^2$이다. 힘을 $1\%$ 틀리게, 곧 $\lvert\ell - \ell'\rvert_* = 0.01\lvert\ell\rvert_*$인 $\ell'$으로 재었다면 정상해의 오차는 얼마까지 커질 수 있는가?
5. 경계 속도와 힘이 같은 두 정상 흐름이 실제로 있다는 것을 어디에서 보는가?
:::

:::solution
**1.** 있다. [[existence-of-steady-navier-stokes-solutions|정상해의 존재]]의 (1)에는 힘의 크기에 대한 가정이 없다. 하나뿐인지는 말해 주지 않는다.

**2.** 없다. [[uniqueness-for-small-steady-flows|작은 자료의 정상해는 하나뿐이다]]의 (1)은 얻은 해의 크기만 본다. 힘으로 보는 (2)는 $1.2 > 1$이라 쓸 수 없지만, 해를 하나 알고 그것이 작으면 된다. 두 수는 서로 어긋나지 않는다. 해의 등식에서 $\lvert\ell\rvert_* \le \nu\lVert \mathsf{D}u \rVert + \kappa\lVert \mathsf{D}u \rVert^2$이므로 $\kappa\lvert\ell\rvert_*$는 $(0.8 + 0.64)\nu^2$까지 될 수 있다. 계산한 것이 근삿값일 뿐이라면 이 정리를 바로 쓸 수는 없다.

**3.** 안 된다. 그 정리의 해는 $V$의 원소, 곧 모든 벽에서 $0$인 흐름이다. 뚜껑이 움직이면 경계값이 $0$이 아니고, $0$은 경계 조건을 만족하지도 않는다.

**4.** 같은 항목의 (3)이다. $\ell'$의 정상 약한 해 $u'$은 존재 정리에 의해 있고
$$
\begin{aligned}
\lVert \mathsf{D}(u - u') \rVert &\le \frac{0.01\lvert\ell\rvert_*}{\nu(1 - 0.9)} \\
&= 0.1\,\frac{\lvert\ell\rvert_*}{\nu}
\end{aligned}
$$
이다. 이것은 속도의 기울기의 상한 $\lvert\ell\rvert_*/\nu$의 $10\%$이다. 정리가 허락하는 오차는 힘의 오차의 열 배이고, 문턱에 가까울수록 그 배수가 커진다. $\ell'$의 크기는 문턱을 넘어도 된다.

**5.** [[nonunique-steady-flows|유일하지 않은 정상해]]의 (2)이다. 두 원기둥 사이에서 도는 흐름 $U_\lambda$의 둘레에 짝을 이룬다. 거기서도 힘은 그 짝에 맞추어 만든 것이다.
:::

:::exercise[가장 긴 물결로 미는 힘]
$n = 2$이고 $f = (F\sin x_2, 0)$, $F > 0$이다. $(u, p)$가 매끄러운 주기적인 정상해이고 $u$의 평균이 $0$이라 하자. $F$의 크기에 대한 가정은 없다.

1. $\nu\lVert Du \rVert^2 = \int_Q\langle f, u \rangle$이고 $\nu\lVert \operatorname{lap} u \rVert^2 = \int_Q\langle f, u \rangle$임을 보여라. 여기서 $\lVert \cdot \rVert$는 $Q = [0, 2\pi]^2$ 위의 크기이다.
2. $-\operatorname{lap} u = u$임을 보여라.
3. $u = (\frac F\nu\sin x_2, 0)$임을 보여라.
4. 작은 힘의 유일성 정리로는 $F$가 얼마일 때까지 말할 수 있는지 그 정리의 상수 $\kappa$로 적어 견주어라.
:::

:::solution
주기적인 함수의 편도함수를 $Q$에서 적분하면 $0$임을 거듭 쓴다.

**1.** $u$는 시간에 따르지 않는 주기해이므로 [[energy-balance-of-viscous-flow|점성 흐름의 에너지 등식]]의 (6)에서 첫 등식이 나온다. 소용돌이도는 $\omega = \partial_1u_2 - \partial_2u_1$이고 $\operatorname{curl} f = -F\cos x_2$이다. [[vorticity-equation|소용돌이도 방정식]]의 (1)에 $\omega$를 곱해 적분하면 $\omega\,u \cdot \nabla\omega = \operatorname{div}(\frac12\omega^2u)$의 적분이 $0$이므로
$$
\nu\int_Q\lvert\operatorname{grad}\omega\rvert^2 = \int_Q\omega\operatorname{curl} f
$$
이다. $\operatorname{div} u = 0$에서 $\operatorname{lap} u = (-\partial_2\omega, \partial_1\omega)$이므로 왼쪽은 $\nu\lVert \operatorname{lap} u \rVert^2$이다. 오른쪽은
$$
\begin{aligned}
&-\int_QF\cos x_2\,(\partial_1u_2 - \partial_2u_1) \\
&\quad = \int_QF\cos x_2\,\partial_2u_1 \\
&\quad = \int_QF\sin x_2\,u_1 = \int_Q\langle f, u \rangle
\end{aligned}
$$
이다.

**2.** 평균이 $0$이고 발산이 $0$인 매끄러운 주기 벡터장이 주는 원소는, 부분적분으로 모든 주기 다항식 $q$에서, 따라서 모든 $q \in \mathbf{H}^1_{\mathrm{per}}(Q)$에서 $\langle \cdot, \mathsf{D}q \rangle = 0$이므로 $H_{\mathrm{per}}$에 든다([[solenoidal-spaces|발산이 없는 벡터장의 공간 H 와 V]]의 (4)의 (ii)). $u$와 $-\operatorname{lap} u$가 그렇다. 그 (4)의 (i)의 정규직교 기저 $(e_k)$는 $-\operatorname{lap} e_k = \lambda_ke_k$인 사인과 코사인이고 $\lambda_k \ge 1$이다. $c_k = \langle u, e_k \rangle$이면 두 번 부분적분하여 $\langle -\operatorname{lap} u, e_k \rangle = \lambda_kc_k$이다. 따라서
$$
\begin{aligned}
\lVert Du \rVert^2 &= \langle -\operatorname{lap} u, u \rangle = \sum_k\lambda_kc_k^2, \\
\lVert \operatorname{lap} u \rVert^2 &= \sum_k\lambda_k^2c_k^2
\end{aligned}
$$
이다. 1에서 두 값이 같으므로 $\sum_k\lambda_k(\lambda_k - 1)c_k^2 = 0$이고, $\lambda_k \ne 1$인 모든 $k$에서 $c_k = 0$이다. 곧 $-\operatorname{lap} u = u$이다.

**3.** $u = -\operatorname{lap} u = (\partial_2\omega, -\partial_1\omega)$이므로 $u \cdot \nabla\omega = \partial_2\omega\,\partial_1\omega - \partial_1\omega\,\partial_2\omega = 0$이다. 또 $u$의 성분이 $-\operatorname{lap} u = u$를 만족하므로 $-\operatorname{lap}\omega = \omega$이다. 소용돌이도 방정식은 $0 = -\nu\omega + \operatorname{curl} f$가 되어 $\omega = -\frac F\nu\cos x_2$이고, $u = (\partial_2\omega, -\partial_1\omega) = (\frac F\nu\sin x_2, 0)$이다.

**4.** [[uniqueness-for-small-steady-flows|작은 자료의 정상해는 하나뿐이다]]의 (2)를 보자. $\langle f, v \rangle = \langle \mathsf{D}f, \mathsf{D}v \rangle$이므로 $\lvert\ell\rvert_* = \lVert \mathsf{D}f \rVert = F\sqrt{2\pi^2}$이다. 조건 $\kappa\lvert\ell\rvert_* < \nu^2$은 $F < \dfrac{\nu^2}{\sqrt2\,\pi\kappa}$이고, $\kappa$는 주기 상자에서 정해진 수이므로 점성의 제곱의 상수배까지이다. 이 문제의 결론은 모든 $F$에서 성립한다. 일반 정리는 대류항의 크기만 누르는데, 여기서는 평면에서 대류항이 에너지와 소용돌이도의 제곱의 적분 둘 다를 만들지 않는다는 것과 힘이 가장 긴 물결이라는 것을 썼다. 해가 하나뿐이어도 그것이 안정한지는 다른 물음이다.
:::

:::exercise[세 물결로 줄인 흐름의 갈라짐]
$n = 2$인 주기 상자에서 흐름 함수를 세 물결만으로
$$
\begin{aligned}
\psi = {}&\alpha\cos x_1 + \beta\cos(x_1 + x_2) \\
&+ \gamma\cos(2x_1 + x_2)
\end{aligned}
$$
라 두고, $\operatorname{curl} f = g\cos(x_1 + x_2)$, $g > 0$인 힘을 준다. $u = \nabla^\perp\psi$가 정상해이면
$$
\begin{aligned}
&\nu\operatorname{lap}\operatorname{lap}\psi = \operatorname{curl} f \\
&\quad + \partial_2\psi\,\partial_1\operatorname{lap}\psi - \partial_1\psi\,\partial_2\operatorname{lap}\psi
\end{aligned}
$$
이다. 이 식의 양쪽에서 위의 세 코사인의 계수만 견준 방정식을 생각한다.

1. 그 방정식이 다음과 같음을 확인하라.
   $$
   \begin{aligned}
   \nu\alpha &= -\tfrac32\beta\gamma, \\
   4\nu\beta &= g + 2\alpha\gamma, \\
   25\nu\gamma &= -\tfrac12\alpha\beta
   \end{aligned}
   $$
2. $g \le \frac{40}{\sqrt3}\nu^2$이면 해가 하나이고 $g > \frac{40}{\sqrt3}\nu^2$이면 셋임을 보여라.
3. $g = 40\nu^2$에서 세 해를 구하라.
4. 이것으로 나비에–스토크스 방정식의 정상해가 셋이라고 말할 수 있는가?
:::

:::solution
**1.** $C_1 = \cos x_1$, $C_2 = \cos(x_1 + x_2)$, $C_3 = \cos(2x_1 + x_2)$의 라플라시안은 $-1$배, $-2$배, $-5$배이므로 왼쪽의 계수는 $\nu\alpha$, $4\nu\beta$, $25\nu\gamma$이다. $\{h, k\} = \partial_2h\,\partial_1k - \partial_1h\,\partial_2k$라 쓰면 이것은 반대칭이고, $h = \cos\langle k_1, x \rangle$, $k = \cos\langle k_2, x \rangle$이면
$$
\begin{aligned}
&\{h, k\} = d\sin\langle k_1, x \rangle\sin\langle k_2, x \rangle \\
&\ = \tfrac d2\cos\langle k_1 - k_2, x \rangle \\
&\qquad - \tfrac d2\cos\langle k_1 + k_2, x \rangle
\end{aligned}
$$
이다. $d$는 $k_1$의 둘째 성분과 $k_2$의 첫째 성분의 곱에서 $k_1$의 첫째 성분과 $k_2$의 둘째 성분의 곱을 뺀 것이다. $\{\psi, \operatorname{lap}\psi\}$에서 짝 $(C_i, C_j)$의 계수는 두 라플라시안의 값의 차이를 곱한 것이다.
$$
\begin{aligned}
(C_1, C_2):\ & \alpha\beta(-2 + 1)\{C_1, C_2\}, \\
(C_1, C_3):\ & \alpha\gamma(-5 + 1)\{C_1, C_3\}, \\
(C_2, C_3):\ & \beta\gamma(-5 + 2)\{C_2, C_3\}
\end{aligned}
$$
이다. $d$는 차례로 $-1$, $-1$, $1$이다. 그래서 $C_3$의 계수는 $-\alpha\beta\cdot\frac12$, $C_2$의 계수는 $-4\alpha\gamma\cdot(-\frac12) = 2\alpha\gamma$, $C_1$의 계수는 $-3\beta\gamma\cdot\frac12 = -\frac32\beta\gamma$이다. 세 계수에 $\alpha, \beta, \gamma$를 곱해 더하면 $-\frac32 + 2 - \frac12 = 0$이므로 대류항은 이 줄인 모형에서도 에너지를 만들지 않는다.

**2.** 셋째 식에서 $\gamma = -\frac{\alpha\beta}{50\nu}$이고, 첫째 식에 넣으면 $\nu\alpha = \frac{3}{100\nu}\alpha\beta^2$이다. $\alpha = 0$이면 $\gamma = 0$, $\beta = \frac{g}{4\nu}$인 해 하나이다. $\alpha \ne 0$이면 $\beta^2 = \frac{100}{3}\nu^2$이고, 둘째 식은
$$
\alpha^2 = 25\nu\Bigl(\frac g\beta - 4\nu\Bigr)
$$
가 된다. $\beta < 0$이면 오른쪽이 음수라서 없다. $\beta = \frac{10}{\sqrt3}\nu$이면 오른쪽이 양수인 것은 정확히 $g > 4\nu\beta = \frac{40}{\sqrt3}\nu^2$일 때이고, 그때 $\alpha$의 부호에 따라 두 해가 더 있다. $g$가 그 값과 같으면 $\alpha = 0$이 되어 $\alpha \ne 0$인 해는 없다.

**3.** $\frac{40}{\sqrt3} = 23.09\ldots$보다 크다. $\alpha = 0$인 해는 $(0, 10\nu, 0)$이다. 다른 둘은 $\beta = 5.774\nu$, $\alpha^2 = 25\nu^2(4\sqrt3 - 4) = 73.2\ldots\nu^2$에서
$$
\begin{aligned}
\alpha &= \pm8.556\nu, \quad \beta = 5.774\nu, \\
\gamma &= \mp0.988\nu
\end{aligned}
$$
이다. 힘을 키워도 밀리는 물결 $\beta$는 더 커지지 않고, 더해진 힘은 다른 두 물결을 키우는 데 쓰인다.

**4.** 없다. $\alpha \ne 0$인 해에서 대류항에는 $\cos x_2$, $\cos(3x_1 + x_2)$, $\cos(3x_1 + 2x_2)$처럼 버린 물결도 나온다. 그러므로 이 $\psi$는 원래 방정식을 만족하지 않는다. $\alpha = \gamma = 0$인 해는 물결이 하나라서 원래 방정식의 해이기도 하다. 세 물결의 계산은 갈라짐이 일어나는 방식을 보여 주는 모형이고, 원래 방정식에서 여럿이 있다는 증명은 [[nonunique-steady-flows|유일하지 않은 정상해]]처럼 따로 해야 한다.
:::

:::exercise[대류항을 통째로 늦추는 반복]
$\theta = \kappa\lvert\ell\rvert_*/\nu^2 < 1$이고 $u$는 힘이 $\ell$인 정상 약한 해이다. 대류항을 모두 앞 단계의 속도로 계산하는 반복
$$
\nu\langle \mathsf{D}u_{m+1}, \mathsf{D}v \rangle = \ell(v) - b(u_m, u_m, v)
$$
를 $u_0 = 0$에서 시작한다. 단계마다 스토크스 문제 하나만 풀면 된다.

1. $\theta < \frac14$이면 모든 $m$에서
   $$
   \begin{aligned}
   &\lVert \mathsf{D}(u_{m+1} - u) \rVert \\
   &\quad \le (1 - \sqrt{1 - 4\theta}) \\
   &\qquad \cdot \lVert \mathsf{D}(u_m - u) \rVert
   \end{aligned}
   $$
   임을 보여라.
2. $\theta = 0.2$일 때 이 비율을 [[uniqueness-for-small-steady-flows|작은 자료의 정상해는 하나뿐이다]]의 (4)의 비율과 견주어라.
3. $y, z \in \mathbb{R}^2$에 대하여 $T(y, z) = y_1(-z_2, z_1)$이라 하자. 장난감 방정식 $u + T(u, u) = f$, $f = (\frac34, \frac{9}{16})$의 해 하나는 $u = (\frac34, 0)$이다. $u^{(0)} = (\frac12, 0)$에서 출발하여 두 방식, 곧
   $$
   \begin{aligned}
   u^{(m+1)} &= f - T(u^{(m)}, u^{(m)}), \\
   u^{(m+1)} &= f - T(u^{(m)}, u^{(m+1)})
   \end{aligned}
   $$
   로 계산하라. 첫째 방식이 $u$로 수렴하지 않는 까닭을 밝혀라.
:::

:::solution
**1.** $x_m = \frac\kappa\nu\lVert \mathsf{D}u_m \rVert$으로 쓰자. 오른쪽은 $V$의 유계인 선형함수이므로 $u_{m+1}$은 정해지고, $v = u_{m+1}$을 넣으면 [[trilinear-form-of-navier-stokes|나비에–스토크스의 삼중선형 형식]]의 (1)에서 $x_{m+1} \le \theta + x_m^2$이다. $s = \frac12(1 - \sqrt{1 - 4\theta})$는 $s = \theta + s^2$의 작은 근이다. $x_0 = 0 \le s$이고 $x_m \le s$이면 $x_{m+1} \le \theta + s^2 = s$이므로 모든 $m$에서 $x_m \le s$이다. 또 [[existence-of-steady-navier-stokes-solutions|정상해의 존재]]의 (1)에서 $\frac\kappa\nu\lVert \mathsf{D}u \rVert \le \theta \le s$이다.

$z = u_m - u$라 하면 두 등식의 차이는
$$
\begin{aligned}
&\nu\langle \mathsf{D}(u_{m+1} - u), \mathsf{D}v \rangle \\
&\quad = -b(u_m, u_m, v) + b(u, u, v) \\
&\quad = -b(z, u_m, v) - b(u, z, v)
\end{aligned}
$$
이다. $v = u_{m+1} - u$를 넣고 $\nu\lVert \mathsf{D}v \rVert$로 나누면
$$
\begin{aligned}
&\lVert \mathsf{D}(u_{m+1} - u) \rVert \\
&\ \le \frac\kappa\nu\bigl(\lVert \mathsf{D}u_m \rVert + \lVert \mathsf{D}u \rVert\bigr)\lVert \mathsf{D}z \rVert \\
&\ \le 2s\,\lVert \mathsf{D}z \rVert
\end{aligned}
$$
이고 $2s = 1 - \sqrt{1 - 4\theta} < 1$이다. ($v = 0$이면 부등식은 저절로 성립한다.)

**2.** $1 - \sqrt{0.2} = 0.5527\ldots$이고 (4)의 비율은 $\theta = 0.2$이다. 더구나 (4)는 $\theta < 1$이면 언제나 수렴한다. 나르는 속도만 늦추면 $b(u_m, u_{m+1}, u_{m+1}) = 0$이라 새 속도의 크기가 힘만으로 눌리는데, 통째로 늦추면 이 성질을 잃는다. 대신 단계마다 푸는 문제의 왼쪽은 늘 같다.

**3.** 오차의 크기는 다음과 같다(프로그램으로 계산했다).

| $m$ | 통째로 늦춤 | 나르는 속도만 늦춤 |
|---|---|---|
| $0$ | $0.250$ | $0.250$ |
| $2$ | $0.234$ | $0.0434$ |
| $5$ | $0.364$ | $0.00213$ |
| $10$ | $0.310$ | $0.0000129$ |

첫째 방식의 오차를 $(x, y) = u^{(m)} - u$라 하면 다음 오차는
$$
\begin{aligned}
x' &= \bigl(\tfrac34 + x\bigr)y, \\
y' &= -\tfrac32x - x^2
\end{aligned}
$$
이다. $M = 2x^2 + y^2$으로 재자. $\lvert x \rvert \le 0.02$이면
$$
\begin{aligned}
2x'^2 + y'^2 &= 2\bigl(\tfrac34 + x\bigr)^2y^2 \\
&\quad + \bigl(\tfrac32 + x\bigr)^2x^2 \\
&\ge 1.06\,y^2 + 2.19\,x^2 \\
&\ge 1.06\,M
\end{aligned}
$$
이므로, 해 가까이에 들어온 오차는 $0$이 아닌 한 단계마다 커진다. 그래서 어느 단계에서 정확히 $u$에 닿는 경우를 빼면 $u$로 수렴할 수 없다. 둘째 방식은 단계마다 미지수가 둘인 연립일차방정식을 푼다. 여기서는 $\lvert f \rvert = \frac{15}{16} < 1$이 (4)의 가정에 해당한다. 이 방정식에서 $\nu = \kappa = 1$이고 이차항이 새 속도와 직교하기 때문이다. 첫째 방식은 $\theta = \frac{15}{16}$이 $\frac14$보다 커서 1의 보장 밖에 있다.
:::
