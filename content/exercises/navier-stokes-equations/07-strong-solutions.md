---
written_by: Claude
status: reviewed
sources: []
added: 2027-01-02
---

:::exercise[두 물결이 만드는 셋째 물결]
$n = 2$이고 $u_0$가 $\widetilde{u}_0 = (\sin x_2, \sin 2x_1)$이 주는 원소라 하자. $u$는 처음 속도가 $u_0$인 강한 해이다.

1. $\lvert u_0 \rvert_0^2$, $\lvert u_0 \rvert_1^2$, $\lvert u_0 \rvert_2^2$과 $\mathsf{A}(u_0)$을 구하라.
2. $\mathsf{B}(u_0, u_0)$을 구하라. 어떤 진동수가 새로 나타나는가?
3. $\langle \mathsf{B}(u_0, u_0), u_0 \rangle_1 = 0$을 2에서 바로 확인하고, $t = 0$에서 $\lvert u \rvert_1^2$의 상대 변화율을 구하라. 이것을 [[global-regularity-in-the-plane|평면에서는 언제까지나 매끄럽다]]의 (1)이 보장하는 감소율과 견주어라.
:::

:::solution
**1.** 진동수는 $\pm(0, 1)$과 $\pm(2, 0)$이고 네 계수의 크기는 모두 $\frac12$이다. 그러므로 $\mathsf{A}(u_0) = 2$이고
$$
\begin{aligned}
\lvert u_0 \rvert_s^2 &= (2\pi)^2\Bigl(2 \cdot \frac14 + 2 \cdot \frac{4^s}{4}\Bigr) \\
&= 2\pi^2(1 + 4^s)
\end{aligned}
$$
이다. 차례로 $4\pi^2$, $10\pi^2$, $34\pi^2$이다.

**2.** 대류항은
$$
\begin{aligned}
&(\widetilde{u}_0 \cdot \nabla)\widetilde{u}_0 \\
&= (\sin 2x_1\cos x_2,\ 2\cos 2x_1\sin x_2)
\end{aligned}
$$
이다. $q = -\frac45\cos 2x_1\cos x_2$로 두면
$$
\begin{aligned}
\operatorname{grad} q &= \Bigl(\frac85\sin 2x_1\cos x_2, \\
&\qquad \frac45\cos 2x_1\sin x_2\Bigr)
\end{aligned}
$$
이고, 대류항에서 이것을 뺀
$$
\begin{aligned}
&\Bigl(-\frac35\sin 2x_1\cos x_2, \\
&\qquad \frac65\cos 2x_1\sin x_2\Bigr)
\end{aligned}
$$
은 발산이 $-\frac65\cos 2x_1\cos x_2 + \frac65\cos 2x_1\cos x_2 = 0$이고 평균이 $0$이다. $\mathsf{B}(u_0, u_0)$은 대류항의 르레 사영이므로([[periodic-flows-by-fourier-series|주기 흐름의 푸리에 계수]]의 (4)의 (i)) 이 벡터장이 주는 원소이다. 기울기인 $\operatorname{grad} q$는 $H_{\mathrm{per}}$와 직교하기 때문이다. 진동수는 $(2, 1)$, $(2, -1)$과 그 부호를 바꾼 것이다. 처음 두 진동수의 합과 차이고, 처음에는 없던 것이다.

**3.** 2의 진동수는 $u_0$의 진동수와 하나도 겹치지 않으므로 $\langle \cdot, \cdot \rangle_1$의 합의 모든 항이 $0$이다. $u_0$의 모든 $\lvert \cdot \rvert_s$가 유한하므로 [[smoothness-of-strong-solutions|강한 해는 매끄럽다]]의 (3)에 의해 (1)의 등식을 $t = 0$까지 쓸 수 있고
$$
\begin{aligned}
\frac{d}{dt}\lvert u \rvert_1^2 &= -2\nu\lvert u_0 \rvert_2^2 \\
&= -68\pi^2\nu
\end{aligned}
$$
이다. 상대 변화율은 $-68\nu/10 = -6.8\nu$이다. 정리가 보장하는 것은 $\lvert \mathsf{D}u \rvert^2$의 비율로 $-2\nu$이다. 처음에는 잔 물결 $\sin 2x_1$이 빨리 사라지므로 더 빨리 줄고, 굵은 물결만 남으면 $-2\nu$에 가까워질 수 있다.
:::

:::exercise[해를 얼마나 늘일 수 있는가]
다음마다 이 단원의 어느 결과를 쓰면 되는지 고르고, 강한 해가 어디까지 이어지는지 말하라. 쓸 수 없으면 까닭을 적어라. 힘은 $0$이고 $\nu = 1$, $u_0 \in V_{\mathrm{per}}$이다.

1. $n = 2$이고 $\lVert \mathsf{D}u_0 \rVert = 10^6$이다.
2. $n = 3$이고 $\lVert u_0 \rVert = 0.1$, $\lVert \mathsf{D}u_0 \rVert = 5$이다.
3. $n = 3$이고 $\lVert u_0 \rVert = 1$, $\lVert \mathsf{D}u_0 \rVert = 3$이다. 시각 $0.25$까지 강한 해가 있다는 것을 다른 방법으로 확인하였다.
4. $n = 3$이고 $[0, 1)$ 위의 강한 해에서 $\int_0^1\lVert \mathsf{D}u \rVert^2\,dt \le 7$임을 안다.
5. $n = 3$이고 $[0, 1)$ 위의 강한 해에서 $\frac12 \le t < 1$이면 속도의 크기가 어디서나 $100$ 이하임을 안다.
:::

:::solution
**1.** [[global-regularity-in-the-plane|평면에서는 언제까지나 매끄럽다]]의 (1)에 의해 $T_* = \infty$이다. 평면에서는 처음 기울기의 크기를 묻지 않는다.

**2.** $\lVert u_0 \rVert\lVert \mathsf{D}u_0 \rVert = 0.5$이므로 [[global-solutions-for-small-data|작은 자료의 매끄러운 해는 끝나지 않는다]]의 (1)에서 $\delta = \sqrt{0.5} < 1$이고 $T_* = \infty$이다. $\lVert \mathsf{D}u_0 \rVert < \nu$라는 더 센 조건은 성립하지 않지만 필요하지 않다.

**3.** 곱이 $3$이므로 2의 정리는 쓸 수 없다. [[continuation-criterion-for-navier-stokes|해가 끝나는 조건]]의 (4)를 쓴다. $\xi = \frac{27}{32} \le 1$이므로 $\Theta_1(1) = \frac{27}{128} < 0.211$이다. $T_* \ge 0.25 > \Theta_1(1)$이므로 $T_* = \infty$이다.

**4.** 이것으로는 말할 수 없다. 해가 끝나는 조건의 (2)의 (마)에는 $\lVert \mathsf{D}u \rVert^4$의 적분이 필요하다. 제곱의 적분이 $\frac12\lVert u_0 \rVert^2$ 이하라는 것은 [[smoothness-of-strong-solutions|강한 해는 매끄럽다]]의 (4)의 에너지 등식에서 늘 나오므로, 적어 놓은 정보는 해가 이어지는지를 가려내지 못한다.

**5.** 해가 끝나는 조건의 (2)의 (사)를 쓴다. $\int_{1/2}^1\mathsf{m}^2\,dt \le \frac12 \cdot 10^4$이므로 적분이 수렴하고 $T_* > 1$이다. 해는 $1$을 지나 이어지지만 어디까지인지는 이것으로 알 수 없다.
:::

:::exercise[무늬의 크기로 재는 레이놀즈 수]
$n = 3$이고 한 변이 $\ell$인 주기 상자의 흐름을 생각한다. $k = 2\pi/\ell$로 두면 $u(x, t) = k\,v(kx, k^2t)$가 동점성계수가 같은 흐름 $v$를 한 변이 $2\pi$인 상자의 것으로 바꾼다. 처음 속도와 처음 기울기의 제곱평균제곱근을 $U$, $G$라 하자. 곧 한 변이 $\ell$인 상자에서 $\int\lvert u_0 \rvert^2 = U^2\ell^3$, $\int\lvert Du_0 \rvert^2 = G^2\ell^3$이다.

1. 작은 자료의 정리의 조건이 $UG\ell^3 < \nu^2$임을 보여라.
2. $u_0$가 모든 좌표에 대하여 주기 $d = \ell/m$을 가지면($m$은 자연수) $UGd^3 < \nu^2$으로 충분함을 보여라.
3. 2에서 $u_0$가 파장이 $d$인 물결만으로 되어 $G = 2\pi U/d$이면 조건이 $\dfrac{Ud}{\nu} < 0.398$이면 성립함을 보여라. $d = 1\ \mathrm{mm}$일 때 물($\nu = 10^{-6}\ \mathrm{m^2/s}$)과 글리세린($\nu = 10^{-3}\ \mathrm{m^2/s}$)에서 허락되는 $U$를 구하라.
4. 조건보다 빠른 흐름에서는 무엇이 일어난다고 말할 수 있는가?
:::

:::solution
**1.** $v_0(y) = k^{-1}u_0(y/k)$이다. 변수를 바꾸면
$$
\begin{aligned}
\lVert v_0 \rVert^2 &= k^{-2}k^3\,U^2\ell^3 \\
&= kU^2\ell^3, \\
\lVert \mathsf{D}v_0 \rVert^2 &= k^{-4}k^3\,G^2\ell^3 \\
&= k^{-1}G^2\ell^3
\end{aligned}
$$
이다. 곱에서 $k$가 지워져 $\lVert v_0 \rVert\lVert \mathsf{D}v_0 \rVert = UG\ell^3$이다. [[global-solutions-for-small-data|작은 자료의 매끄러운 해는 끝나지 않는다]]의 (1)의 조건 $\delta < 1$은 이 곱이 $\nu^2$보다 작다는 것이다.

**2.** $u_0$를 한 변이 $d$인 상자의 흐름으로 본다. $u_0$가 $d$-주기이므로 작은 상자에서 잰 제곱평균제곱근도 $U$와 $G$이다. $UGd^3 < \nu^2$이면 1에 의해 이 상자에서 처음 속도가 $u_0$인 강한 해가 언제까지나 있다. 그 해는 $t > 0$에서 $d$-주기인 매끄러운 해이고, $d$-주기인 함수는 $\ell$-주기이기도 하다.

이것이 큰 상자에서도 강한 해임을 계수로 확인하자. 두 상자를 저마다 한 변이 $2\pi$인 상자로 바꾸어, 작은 상자의 해를 $v$, 큰 상자의 해를 $V$라 하면
$$
\begin{aligned}
&V(t)^{\wedge}(mk) = m\,v(m^2t)^{\wedge}(k), \\
&\lvert V(t) \rvert_s = m^{1+s}\lvert v(m^2t) \rvert_s
\end{aligned}
$$
이고 나머지 계수는 $0$이다([[scaling-and-critical-norms|크기 바꾸기와 임계 노름]]의 (2)). 연속과 적분의 조건은 그대로 옮겨진다. $V'$, $\operatorname{lap} V$와 $\mathsf{B}(V, V)$의 $mk$째 계수는 모두 $v$의 것의 $m^3$배이므로 방정식도 옮겨진다. 대류항에서는 계수 두 개에서 $m^2$, 진동수에서 $m$이 나온다. 강한 해는 처음 속도로 정해지므로([[local-strong-solutions-for-navier-stokes|강한 해의 국소 존재]]의 (4)) 큰 상자의 강한 해도 언제까지나 있다.

**3.** 2의 조건은 $2\pi U^2d^2 < \nu^2$, 곧 $Ud/\nu < (2\pi)^{-1/2} = 0.3989\ldots$이다. $d = 10^{-3}\ \mathrm{m}$이면 물에서 $U < 4.0 \times 10^{-4}\ \mathrm{m/s}$, 곧 $0.4\ \mathrm{mm/s}$쯤이고, 글리세린에서 $0.4\ \mathrm{m/s}$쯤이다. 상자가 얼마나 큰지는 들어가지 않는다. 조건에 나타나는 것은 무늬의 크기로 잰 레이놀즈 수이다.

**4.** 이 정리는 아무 말도 하지 않는다. 조건은 충분조건이므로, 깨졌다고 해서 해가 끝난다고 할 수 없다.
:::

:::exercise[한 방향으로 늘어선 3차원 흐름]
$n = 3$이고 $u_0 \in V_{\mathrm{per}}$의 푸리에 계수가 $k_3 \ne 0$이면 모두 $0$이라 하자. 속도는 세 성분을 모두 가질 수 있지만 $x_3$에 따르지 않는다. 크기는 묻지 않는다. $u : [0, T_*) \to V_{\mathrm{per}}$는 처음 속도가 $u_0$인 강한 해이고 $T_*$는 최대 존재 시각이다.

1. 모든 $t$에서 $u(t)$도 $x_3$에 따르지 않음을 보여라.
2. $T_* = \infty$임을 증명하라.
3. $u_0$가 $a(\cos x_2, 0, \cos x_1 + \sin(x_1 + x_2))$가 주는 원소이고 $a > 12\nu$이면 $\lVert \mathsf{D}u \rVert$가 처음에 커짐을 보여라. 2와 어긋나지 않는 까닭은 무엇인가?
:::

:::solution
**1.** $S : H_{\mathrm{per}} \to H_{\mathrm{per}}$를 계수 $\widehat{u}(k)$에 $e^{ik_3}$을 곱하는 사상이라 하자. $x_3$의 방향으로 $1$만큼 옮기는 사상이다. $S$는 모든 $\lvert \cdot \rvert_s$를 보존하고 $\operatorname{lap}$과 바뀌며, $l + m = k$이면 $e^{il_3}e^{im_3} = e^{ik_3}$이므로 $\mathsf{B}(Su, Su) = S\mathsf{B}(u, u)$이다. 따라서 $Su(t)$도 강한 해이고 처음 속도는 $Su_0 = u_0$이다. [[local-strong-solutions-for-navier-stokes|강한 해의 국소 존재]]의 (4)에 의해 $Su = u$이고, $(e^{ik_3} - 1)\widehat{u}(k, t) = 0$이다. $0$이 아닌 정수 $k_3$에서 $e^{ik_3} \ne 1$이므로 $\widehat{u}(k, t) = 0$이다.

**2.** $T_* < \infty$라 하자. $0 < t < T_*$에서 $u$는 매끄러운 주기해 $(\widetilde{u}, p)$가 준다([[smoothness-of-strong-solutions|강한 해는 매끄럽다]]의 (2)). 그 항목의 $\widehat{p}$의 식에서 $p$도 $x_3$에 따르지 않는다. $\widetilde{u} = (v_1, v_2, w)$, $v = (v_1, v_2)$로 쓰면 평면의 식
$$
\begin{aligned}
&\partial_tv + (v \cdot \nabla)v = -\operatorname{grad} p \\
&\qquad + \nu\operatorname{lap} v, \quad \operatorname{div} v = 0, \\
&\partial_tw + v \cdot \nabla w = \nu\operatorname{lap} w
\end{aligned}
$$
을 얻는다.

먼저 $v$를 누른다. $0 < a_0 < a < T_*$를 고정한다. $v$는 평균이 $0$인 평면의 주기해이므로 강한 해는 매끄럽다의 (5)에 의해 시각 $a_0$에서 시작한 평면의 강한 해이다. [[global-regularity-in-the-plane|평면에서는 언제까지나 매끄럽다]]의 (1)에 의해 이 해는 $T_*$를 지나서도 있고, $t > a_0$에서 매끄럽다. 그러므로 $a \le t < T_*$에서 $\lvert v \rvert \le M$인 수 $M$이 있다. $\lVert \mathsf{D}v \rVert$도 유계이다.

다음에 $w$를 누른다. 평면의 상자에서 $g(t) = \int\lvert\nabla w\rvert^2$으로 두고 둘째 식에 $-2\operatorname{lap} w$를 곱해 적분하면
$$
\begin{aligned}
g' &= 2\int(v \cdot \nabla w)\operatorname{lap} w \\
&\quad - 2\nu\int(\operatorname{lap} w)^2 \\
&\le \frac{M^2}{2\nu}\,g
\end{aligned}
$$
이다. $2MXY \le 2\nu Y^2 + \frac{M^2}{2\nu}X^2$을 썼다. 그러므로 $[a, T_*)$에서 $g(t) \le g(a)e^{M^2(T_* - a)/(2\nu)}$이다.

3차원 상자에서 $\lVert \mathsf{D}u \rVert^2 = 2\pi\bigl(\int\lvert Dv \rvert^2 + g\bigr)$이므로 $\lVert \mathsf{D}u \rVert$가 $[a, T_*)$에서 유계이다. [[continuation-criterion-for-navier-stokes|해가 끝나는 조건]]의 (2)의 (나)와 (가)에서 $T_* < T_*$가 되어 모순이다.

**3.** [[smoothness-of-strong-solutions|강한 해는 매끄럽다]]의 (1)의 등식은 $u_0$가 매끄러우므로 그 (3)에 의해 $t = 0$까지 쓸 수 있다.
$$
\begin{aligned}
&\tfrac12\frac{d}{dt}\lvert u \rvert_1^2 \\
&= -\nu\lvert u_0 \rvert_2^2 - \langle \mathsf{B}(u_0, u_0), u_0 \rangle_1
\end{aligned}
$$
이다. $-\operatorname{lap}\widetilde{u}_0$의 성분은 $a\cos x_2$, $0$, $a(\cos x_1 + 2\sin(x_1 + x_2))$이므로 $\lvert u_0 \rvert_2^2 = 8\pi^3 \cdot \frac{a^2}{2}(1 + 1 + 4) = 24\pi^3a^2$이다. 대류항은 셋째 성분만 있고
$$
a^2\cos x_2\,(-\sin x_1 + \cos(x_1 + x_2))
$$
이다. $-\operatorname{lap}\widetilde{u}_0$이 발산이 없으므로 $\langle \mathsf{B}(u_0, u_0), u_0 \rangle_1$은 이 둘의 곱의 적분이다. 두 곱
$$
\begin{aligned}
&-2\sin x_1\cos x_2\sin(x_1 + x_2), \\
&\cos x_1\cos x_2\cos(x_1 + x_2)
\end{aligned}
$$
의 평균은 차례로 $-\frac12$, $\frac14$이고, 다른 두 곱의 평균은 $0$이다. 그러므로 적분은 $8\pi^3a^3 \cdot (-\frac14) = -2\pi^3a^3$이고
$$
\begin{aligned}
&\tfrac12\frac{d}{dt}\lvert u \rvert_1^2 \\
&= 2\pi^3a^2(a - 12\nu)
\end{aligned}
$$
이다. $a > 12\nu$이면 양수이다.

평면의 흐름 $v$가 셋째 성분 $w$의 무늬를 잡아 늘여 가늘게 만들기 때문에 기울기가 커진다. 평면 흐름에서 쓰는 단조감소는 여기서 깨진다. 그래도 $w$는 $v$에 되먹임을 주지 않고 $v$는 스스로 눌리므로, 2처럼 유한한 시간마다 $\lVert \mathsf{D}u \rVert$가 유계이다. 커진다는 것과 끝난다는 것은 다르다.
:::

:::exercise[지난 흐름을 되살릴 수 있는가]
$n = 2$이고 $u_0$가
$$
\Bigl(\sum_{j=1}^{\infty}2^{-3j/2}\sin(2^jx_2),\ 0\Bigr)
$$
이 주는 원소라 하자.

1. $u_0 \in V_{\mathrm{per}}$이지만 $\lvert u_0 \rvert_2 = \infty$임을 보여라.
2. $a > 0$이면, 시각 $a$의 값이 $u_0$인 $[0, a]$ 위의 강한 해는 없음을 보여라. 앞으로 가는 해는 있는가?
3. 매끄러운 자료라면 되살릴 수 있는가? 물($\nu = 10^{-6}\ \mathrm{m^2/s}$)의 층밀림 흐름을 재었는데 파장이 $1\ \mathrm{mm}$인 물결에 아주 작은 오차가 섞였다. $1$초 전의 흐름을 계산하면 이 오차는 몇 배가 되는가?
:::

:::solution
**1.** 진동수 $\pm(0, 2^j)$의 계수의 크기가 $\frac12 2^{-3j/2}$이므로
$$
\begin{aligned}
\lvert u_0 \rvert_s^2 &= 2\pi^2\sum_{j=1}^{\infty}4^{js}2^{-3j} \\
&= 2\pi^2\sum_{j=1}^{\infty}2^{(2s - 3)j}
\end{aligned}
$$
이다. $s = 1$이면 $2\pi^2$으로 유한하고 $s = 2$이면 발산한다. 속도는 $x_2$만의 함수인 첫 성분뿐이므로 계수마다 $k \cdot \widehat{u_0}(k) = 0$이고 평균도 $0$이다.

**2.** 그런 강한 해 $u$가 있으면 강한 해의 정의에서 $a > 0$의 값 $u(a) = u_0$은 $\lvert u(a) \rvert_2 < \infty$를 만족해야 한다. 이것은 1에 어긋난다. 앞으로는 해가 있다. [[global-regularity-in-the-plane|평면에서는 언제까지나 매끄럽다]]의 (1)에 의해 $u_0$에서 시작한 강한 해가 $[0, \infty)$에 있다. 시각의 방향을 뒤집으면 존재 정리의 가정이 맞지 않는다. 점성은 잔 물결을 지우는 쪽으로만 일한다.

**3.** 층밀림 흐름에서는 대류항이 $0$이고 파수가 $\kappa$인 물결은 $e^{-\nu\kappa^2t}$으로 줄어든다. 그러므로 $1$초 전의 값을 구하려면 $e^{\nu\kappa^2 \cdot 1\,\mathrm{s}}$을 곱해야 한다. $\kappa = 2\pi/10^{-3} = 6283\ \mathrm{m^{-1}}$이므로 $\nu\kappa^2 = 39.5\ \mathrm{s^{-1}}$이고 오차는 $e^{39.5}$배, 약 $1.4 \times 10^{17}$배가 된다. 매끄러운 자료에서 지난 흐름이 식으로는 있더라도, 잰 값에서 그것을 계산하는 것은 쓸모가 없다.
:::

:::exercise[얇은 물층이 잔잔해지는 시간]
$n = 2$이고 $u$는 처음 속도가 $u_0 \in H_{\mathrm{per}}$인 [[global-regularity-in-the-plane|평면에서는 언제까지나 매끄럽다]]의 (2)의 해이다. $E = \lVert u_0 \rVert$로 쓴다.

1. 그 항목의 (1)과 (3)을 이어 써서
   $$
   \begin{aligned}
   &\lVert \mathsf{D}u(t) \rVert^2 \\
   &\le \begin{cases} \dfrac{E^2}{2\nu t} & (0 < t \le \frac{1}{2\nu}) \\[2ex] E^2e^{1 - 2\nu t} & (t \ge \frac{1}{2\nu}) \end{cases}
   \end{aligned}
   $$
   임을 보여라.
2. $u_0$가 크기가 $E$이고 진동수가 $(0, m)$인 층밀림 물결이면 왼쪽이 $E^2m^2e^{-2\nu m^2t}$임을 보이고, 1의 오른쪽을 $\frac1e$보다 작은 수를 곱해 줄일 수 없음을 보여라.
3. 한 변이 $20\ \mathrm{cm}$인 주기 상자로 본 얇은 물층($\nu = 10^{-6}\ \mathrm{m^2/s}$)이 제곱평균제곱근 속도 $1\ \mathrm{cm/s}$로 어지럽게 움직이기 시작한다. $1$시간 뒤 기울기의 제곱평균제곱근은 얼마 이하인가? 바닥의 마찰은 무시한다.
:::

:::solution
**1.** $0 < s \le t$이면 (3)에서 $\lVert \mathsf{D}u(s) \rVert^2 \le \frac{E^2}{2\nu s}$이고, 시각 $s$부터의 해는 강한 해이므로 (1)에서
$$
\lVert \mathsf{D}u(t) \rVert^2 \le e^{-2\nu(t - s)}\frac{E^2}{2\nu s}
$$
이다. $e^{2\nu s}/(2\nu s)$는 $2\nu s = 1$에서 가장 작고 그 앞에서는 줄어든다. $t \ge \frac{1}{2\nu}$이면 $s = \frac{1}{2\nu}$을, 그보다 이르면 $s = t$를 쓴다.

**2.** 대류항이 $0$이므로 $u(t) = e^{-\nu m^2t}u_0$이고 $\lVert \mathsf{D}u_0 \rVert^2 = m^2E^2$이다. $t = \frac{1}{2\nu m^2}$으로 두면 $t \le \frac{1}{2\nu}$이고
$$
\begin{aligned}
\lVert \mathsf{D}u(t) \rVert^2 &= m^2E^2e^{-1} \\
&= \frac1e \cdot \frac{E^2}{2\nu t}
\end{aligned}
$$
이다. $m = 1$이면 모든 $t \ge \frac{1}{2\nu}$에서 왼쪽은 $E^2e^{-2\nu t}$이고, 이것은 1의 둘째 줄의 정확히 $\frac1e$배이다. 그러므로 두 줄 모두 $\frac1e$보다 작은 수를 곱하면 거짓이 된다.

**3.** 한 변이 $\ell$인 상자를 $k = 2\pi/\ell$로 한 변이 $2\pi$인 상자로 바꾼다. $u(x, t) = k\,v(kx, k^2t)$로 쓰면 시간은 $k^2$배, 기울기는 $k^2$배, 속도는 $k$배로 옮겨진다. 제곱평균제곱근 속도를 $U$, 시각 $t$의 기울기의 제곱평균제곱근을 $G(t)$라 하면 1의 둘째 줄은
$$
G(t) \le kU\,e^{1/2 - \nu k^2t}
$$
이 된다. $k = 31.4\ \mathrm{m^{-1}}$이므로 $\nu k^2 = 9.87 \times 10^{-4}\ \mathrm{s^{-1}}$이고, 이 식은 $t \ge \frac{1}{2\nu k^2} = 507\ \mathrm{s}$에서 쓸 수 있다. $t = 3600\ \mathrm{s}$에서
$$
\begin{aligned}
G &\le 0.314 \cdot e^{0.5 - 3.553}\ \mathrm{s^{-1}} \\
&\approx 0.015\ \mathrm{s^{-1}}
\end{aligned}
$$
이다. 처음 기울기가 아무리 컸어도, 무한하였어도 그렇다. 처음 에너지와 상자의 크기만으로 정해지는 한계이다.
:::
