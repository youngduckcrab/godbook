---
written_by: Claude
status: reviewed
sources:
  - ref: sadun-differential-forms
    loc: "2. Stokes’ Theorem, 2절 뒤의 Exercise 8, p.16 (원점을 뺀 ℝ³ 에서 닫혔지만 완전하지 않은 2-형식. 문제 'ℝ⁴ 의 원환면과 두 각 형식의 쐐기곱'은 다른 열린집합에서 같은 일을 묻는다), Exercise 9, p.16 (호모토픽한 두 사상으로 당긴 닫힌 형식의 적분이 같다는 것. 문제 '가까이 붙어 도는 두 닫힌 곡선'의 바탕이 되는 생각)"
added: 2026-12-22
---

:::exercise[휘어진 조각에서 양쪽을 계산하기]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le 1\}$에서
$$
c(t) = (t_1,\ t_1t_2,\ t_2^2)
$$
으로 정한 $\mathbb{R}^3$의 $2$-입방체 $c$와 $1$-형식 $\omega = x_2\,dx_3 + x_1x_3\,dx_2$를 생각하자. $\int_c d\omega$와 $\int_{\partial c} \omega$를 따로 계산하여 같음을 확인하라.
:::

:::solution
*$\int_c d\omega$.* [[exterior-derivative|외미분]]의 정의에 의해
$$
\begin{aligned}
d\omega &= dx_2 \wedge dx_3 + x_3\,dx_1 \wedge dx_2 \\
&\qquad + x_1\,dx_3 \wedge dx_2 \\
&= (1 - x_1)\,dx_2 \wedge dx_3 \\
&\qquad + x_3\,dx_1 \wedge dx_2
\end{aligned}
$$
이다. $\partial_1c(t) = (1, t_2, 0)$, $\partial_2c(t) = (0, t_1, 2t_2)$이므로 $dx_2 \wedge dx_3$에 곱하는 행렬식은 $2t_2^2$, $dx_1 \wedge dx_2$에 곱하는 행렬식은 $t_1$이다. [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (i)에 의해
$$
\begin{aligned}
&\int_c d\omega \\
&\ = \int_T \bigl((1 - t_1) \cdot 2t_2^2 + t_2^2 \cdot t_1\bigr)\,dt \\
&\ = \int_0^1\!\int_0^1 (2t_2^2 - t_1t_2^2)\,dt_1\,dt_2 \\
&\ = \frac{2}{3} - \frac{1}{6} = \frac{1}{2}
\end{aligned}
$$
이다.

*$\int_{\partial c} \omega$.* [[boundary-of-a-cube|입방체의 경계]]의 (5)에 의해 $\partial c = c_1^+ - c_1^- - c_2^+ + c_2^-$이다. 네 변에서 매개변수를 $t \in [0, 1]$로 쓰면 다음과 같다.

| 변 | 값 | $\omega$의 적분 |
|---|---|---|
| $c_1^+$ | $(1, t, t^2)$ | $\int_0^1 (2t^2 + t^2)\,dt = 1$ |
| $c_1^-$ | $(0, 0, t^2)$ | $0$ |
| $c_2^+$ | $(t, t, 1)$ | $\int_0^1 t\,dt = \frac{1}{2}$ |
| $c_2^-$ | $(t, 0, 0)$ | $0$ |

따라서 $\int_{\partial c} \omega = 1 - 0 - \frac{1}{2} + 0 = \frac{1}{2}$이고, [[stokes-theorem|스토크스 정리]]의 (1)과 맞는다.
:::

:::exercise[뚜껑을 떼어 낸 상자]
$T = \{t \in \mathbb{R}^3 : 0 \le t_1, t_2, t_3 \le 1\}$이라 하고, $i_T$의 셋째 끝 면 $(i_T)_3^+$를 $L$로 쓰자. $\partial i_T$에서 항 $L$ 하나를 뺀 $2$-입방체 사슬을 $A$라 하자. $A$는 뚜껑이 없는 상자의 다섯 면이다.

1. $\partial A$와 $-\partial L$의 적분이 같음을 보여라.
2. $h : \mathbb{R}^3 \to \mathbb{R}$가 연속미분가능하고 $\omega = x_1^2x_3\,dx_2 + h\,dx_3$일 때 $\int_A d\omega$를 구하라. 답이 $h$에 따르지 않음을 확인하라.
:::

:::solution
1. $\partial i_T$에서 $L$의 계수는 $(-1)^{3-1} = 1$이다. 그래서 $A + L$과 $\partial i_T$는 항의 차례만 다르고, 모든 $2$-입방체에서 계수의 합이 같다. [[boundary-of-a-cube|입방체의 경계]]의 (4)에 의해 $\partial A + \partial L$과 $\partial(\partial i_T)$도 모든 $1$-입방체에서 계수의 합이 같고, [[boundary-of-a-boundary|경계의 경계]]의 (2)에 의해 그 합은 $0$이다. 따라서 [[chain-of-cubes|입방체 사슬]]의 (4)의 (i)에 의해, 모든 연속인 $1$-형식 $\omega$에서
   $$
   \int_{\partial A} \omega + \int_{\partial L} \omega = 0
   $$
   이다.
2. $L(s) = (s_1, s_2, 1)$이다. [[stokes-theorem|스토크스 정리]]의 (1)과 1번에 의해
   $$
   \int_A d\omega = \int_{\partial A} \omega = -\int_{\partial L} \omega
   $$
   이다. $L$의 네 변에서는 셋째 좌표가 $1$로 일정하므로 $h\,dx_3$의 적분은 $0$이다. $x_1^2x_3\,dx_2$의 적분은 둘째 좌표가 움직이는 두 변에만 있을 수 있다. $L_1^+$에서는 $x_1 = 1$이라 $\int_0^1 1\,dt = 1$이고, $L_1^-$에서는 $x_1 = 0$이라 $0$이다. $L_1^+$의 계수는 $1$이므로 $\int_{\partial L} \omega = 1$이고
   $$
   \int_A d\omega = -1
   $$
   이다. $h$는 어디에도 남지 않았다.

다섯 면에서 따로 적분하는 대신 둘레의 정사각형 하나만 보면 된다.
:::

:::exercise[함수를 곱한 형식의 부분적분]
$k$, $n$은 자연수, $U$는 $\mathbb{R}^n$의 열린집합, $A$는 상이 $U$에 포함되는 두 번 연속미분가능한 $k$-입방체 사슬이다. $f : U \to \mathbb{R}$는 연속미분가능한 함수이고 $\eta$는 $U$ 위의 연속미분가능한 $(k - 1)$-형식이다.

1. 다음을 보여라.
   $$
   \begin{aligned}
   \int_A df \wedge \eta &= \int_{\partial A} f\eta \\
   &\qquad - \int_A f\,d\eta
   \end{aligned}
   $$
2. $f$가 $\partial A$의 상에서 일정한 값 $m$을 가지면
   $$
   \int_A df \wedge \eta = \int_A (m - f)\,d\eta
   $$
   임을 보여라.
3. $T \subseteq \mathbb{R}^2$이 비퇴화 닫힌 상자이고 $f$, $g$가 $T$를 포함하는 열린집합 위의 연속미분가능한 함수이며 $T$의 경계의 모든 점에서 $f = 0$이라 하자. 다음을 보여라.
   $$
   \int_T (\partial_1f)\,g = -\int_T f\,\partial_1g
   $$
:::

:::solution
1. $f\eta$는 연속미분가능한 $(k - 1)$-형식이고 [[rules-for-the-exterior-derivative|외미분의 규칙]]의 (1)에 의해 $d(f\eta) = df \wedge \eta + f\,d\eta$이다. [[stokes-theorem|스토크스 정리]]의 (1)을 $f\eta$에 쓰면
   $$
   \int_A (df \wedge \eta + f\,d\eta) = \int_{\partial A} f\eta
   $$
   이고, 적분의 선형성([[chain-of-cubes|입방체 사슬]]의 (1)의 (ii))으로 항을 옮기면 된다.
2. $\partial A$의 상에서 $f\eta$와 $m\eta$의 값이 같으므로 "입방체 사슬"의 (1)의 (iii)에 의해
   $$
   \begin{aligned}
   \int_{\partial A} f\eta &= m\int_{\partial A} \eta \\
   &= m\int_A d\eta
   \end{aligned}
   $$
   이다. 둘째 등호는 스토크스 정리의 (1)이다. 1번에 넣으면 된다.
3. $k = n = 2$, $A = i_T$, $\eta = g\,dx_2$로 둔다. $\partial i_T$의 상은 $T$의 경계이므로([[boundary-of-a-cube|입방체의 경계]]의 (3)) 2번을 $m = 0$으로 쓸 수 있다.
   $$
   \begin{aligned}
   df \wedge \eta &= (\partial_1f)\,g\,dx_1 \wedge dx_2, \\
   d\eta &= \partial_1g\,dx_1 \wedge dx_2
   \end{aligned}
   $$
   이고, $i_T$ 위의 적분은 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (iii)에 의해 $T$ 위의 적분이다.

$g = 1$이면 3번은 $\int_T \partial_1f = 0$이라는 말이 된다. $f$가 경계에서 $0$이면 오르내린 양이 서로 지워진다.
:::

:::exercise[코사인과 사인의 세제곱으로 그린 곡선 안쪽의 넓이]
$T = \{t \in \mathbb{R}^2 : 0 \le t_1 \le 1,\ 0 \le t_2 \le \pi/2\}$에서
$$
\begin{aligned}
c(t) = \bigl(&t_1(\cos t_2)^3, \\
&t_1(\sin t_2)^3\bigr)
\end{aligned}
$$
이라 하자.

1. $c$가 [[green-theorem-from-stokes|평면에서: 그린 정리와의 관계]]의 (2)의 가정을 $\varepsilon = 1$로 만족함을 보여라.
2. $c(T)$의 넓이를 네 변의 선적분으로 구하라.
3. 같은 식을 $0 \le t_1 \le 1$, $0 \le t_2 \le 2\pi$에서 쓴 입방체 $\tilde{c}$에는 (2)를 그대로 쓸 수 없음을 보이고, $\int_{\tilde{c}} dx_1 \wedge dx_2$를 구하라.
:::

:::solution
1. $c$는 두 번 연속미분가능하고
   $$
   \begin{aligned}
   &\det\,[Dc(t)] \\
   &\ = (\cos t_2)^3 \cdot 3t_1(\sin t_2)^2\cos t_2 \\
   &\quad + 3t_1(\cos t_2)^2\sin t_2 \cdot (\sin t_2)^3 \\
   &\ = 3t_1(\sin t_2)^2(\cos t_2)^2
   \end{aligned}
   $$
   이다. $0 < t_1 < 1$, $0 < t_2 < \pi/2$이면 이 수는 양수이다. $\operatorname{Int} T$의 두 점 $t$, $t'$에서 $c(t) = c(t')$이라 하자. 좌표가 모두 양수이므로 첫째를 둘째로 나누면
   $$
   \Bigl(\frac{\cos t_2}{\sin t_2}\Bigr)^3 = \Bigl(\frac{\cos t_2'}{\sin t_2'}\Bigr)^3
   $$
   이다. $(0, \pi/2)$에서 $\cos$은 순감소하고 $\sin$은 순증가하며 둘 다 양수이므로 $\frac{\cos t_2}{\sin t_2}$는 순감소하고, 따라서 $t_2 = t_2'$이다. 그러면 $t_1 = t_1'$이다. 곧 $c$는 $\operatorname{Int} T$에서 단사이다.
2. $P(x) = -\frac{x_2}{2}$, $Q(x) = \frac{x_1}{2}$로 두면 $\partial_1Q - \partial_2P = 1$이므로 넓이는 $\int_{\Gamma_c} P\,dx + Q\,dy$이다. 변 $\alpha_1(t) = (t, 0)$과 $\alpha_3(t) = (0, t)$에서는 $P\,dx + Q\,dy$의 몫이 $0$이고, $\alpha_4$는 값이 $(0, 0)$인 상수 곡선이라 역시 $0$이다. $\alpha_2(t) = ((\cos t)^3, (\sin t)^3)$에서는 1번의 계산에 $t_1 = 1$을 넣은 것의 절반이 남으므로
   $$
   \begin{aligned}
   &\int_{\Gamma_c} P\,dx + Q\,dy \\
   &\quad = \frac{3}{2}\int_0^{\pi/2} (\sin t)^2(\cos t)^2\,dt \\
   &\quad = \frac{3}{16}\int_0^{\pi/2} (1 - \cos 4t)\,dt \\
   &\quad = \frac{3\pi}{32}
   \end{aligned}
   $$
   이다. $(\sin t)^2(\cos t)^2 = \frac{1}{4}(\sin 2t)^2 = \frac{1}{8}(1 - \cos 4t)$를 썼다.
3. $\tilde{c}$의 정의역의 내부에는 $\bigl(\frac{1}{2}, \frac{\pi}{2}\bigr)$가 들어 있고, 거기서 $\det\,[D\tilde{c}(t)] = 0$이다. (2)는 내부의 모든 점에서 행렬식이 $0$이 아니라고 가정하므로 그대로 쓸 수 없다. 그래도 적분은 [[integral-of-a-form-over-a-cube|입방체 위의 적분]]의 (7)의 (ii)로 계산할 수 있고
   $$
   \begin{aligned}
   &\int_{\tilde{c}} dx_1 \wedge dx_2 \\
   &\ = \int_0^{2\pi}\!\int_0^1 3t_1(\sin t_2)^2 \\
   &\qquad\qquad \cdot (\cos t_2)^2\,dt_1\,dt_2 \\
   &\ = \frac{3}{2} \cdot \frac{2\pi}{8} = \frac{3\pi}{8}
   \end{aligned}
   $$
   이다. 2번의 값의 네 배이다.
:::

:::exercise[가까이 붙어 도는 두 닫힌 곡선]
$J$는 $[a, b]$를 포함하는 열린구간이고, $\gamma_0, \gamma_1 : J \to \mathbb{R}^2$의 성분은 모두 두 번 미분가능하고 이계 도함수가 연속이라 하자. 또 $j = 0, 1$에서 $\gamma_j(a) = \gamma_j(b)$이고, $a \le t \le b$인 모든 $t$에서
$$
\lVert \gamma_1(t) - \gamma_0(t) \rVert < \lVert \gamma_0(t) \rVert
$$
라 하자. $[a, b]$로 제한한 두 곡선을 같은 글자로 쓴다. $\overline{\gamma_j}$는 [[integrals-over-cubes-and-known-integrals|입방체 위의 적분과 이미 아는 적분]]의, $\gamma_j$를 옮긴 $1$-입방체이고, $\vartheta$는 [[angle-form-is-not-exact|각 형식은 완전 형식이 아니다]]의 각 형식이다.

1. $[a, b]$에서 두 곡선이 모두 원점을 지나지 않고, 원점을 뺀 평면 위의 모든 닫힌 $1$-형식 $\omega$에서 $\int_{\overline{\gamma_1}} \omega = \int_{\overline{\gamma_0}} \omega$임을 보여라.
2. $0 \le t \le 2\pi$에서
   $$
   \begin{aligned}
   \gamma(t) = (&3\cos 2t + \cos 5t, \\
   &3\sin 2t - 2\sin t)
   \end{aligned}
   $$
   일 때, 적분 $\int_{\overline{\gamma}} \vartheta$를 구하라.
:::

:::solution
1. $U_0 = \mathbb{R}^2 - \{0\}$이라 하고, $0 \le \tau \le 1$, $a \le t \le b$에서
   $$
   \begin{aligned}
   &H((\tau, t)) \\
   &\ = \gamma_0(t) + \tau(\gamma_1(t) - \gamma_0(t))
   \end{aligned}
   $$
   로 두자. 같은 식이 $t \in J$인 모든 점에서 두 번 연속미분가능하므로 $H$는 두 번 연속미분가능한 $2$-입방체이다.
   $$
   \begin{aligned}
   &\lVert H((\tau, t)) \rVert \\
   &\ \ge \lVert \gamma_0(t) \rVert - \tau\lVert \gamma_1(t) - \gamma_0(t) \rVert \\
   &\ > 0
   \end{aligned}
   $$
   이므로 $H$의 상은 $U_0$에 포함된다. 부등호가 엄격한 것은 $\lVert \gamma_0(t) \rVert > 0$이고 $\tau \le 1$이기 때문이다. $\tau = 0$과 $\tau = 1$이면 두 곡선이 원점을 지나지 않는다는 말이다.

   $H((\tau, a)) = H((\tau, b))$이므로 $H_2^+ = H_2^-$이다. 이 변형의 처음과 끝은 $\overline{\gamma_0}$, $\overline{\gamma_1}$이므로 [[integrals-of-closed-forms-under-homotopy|닫힌 형식의 적분과 변형]]의 (3)의 (ii)에 의해 두 적분이 같다.
2. $\gamma_0(t) = 3(\cos 2t, \sin 2t)$로 두면 $\gamma(t) - \gamma_0(t) = (\cos 5t, -2\sin t)$이고
   $$
   \begin{aligned}
   &\lVert \gamma(t) - \gamma_0(t) \rVert^2 \\
   &\quad = (\cos 5t)^2 + 4(\sin t)^2 \\
   &\quad \le 5 < 9 = \lVert \gamma_0(t) \rVert^2
   \end{aligned}
   $$
   이다. 두 곡선은 닫힌 곡선이고 $\vartheta$는 닫힌 형식이므로("각 형식은 완전 형식이 아니다"의 (1)) 1번에 의해
   $$
   \begin{aligned}
   &\int_{\overline{\gamma}} \vartheta = \int_{\overline{\gamma_0}} \vartheta \\
   &\ = \int_0^{2\pi} \frac{1}{9}\bigl(18(\sin 2t)^2 \\
   &\qquad\qquad + 18(\cos 2t)^2\bigr)\,dt \\
   &\ = 4\pi
   \end{aligned}
   $$
   이다.

$\gamma$의 식을 $\vartheta$에 그대로 넣은 적분은 손으로 다루기 어렵다. 큰 항 $3(\cos 2t, \sin 2t)$만 남기고 작은 항을 버려도 적분값은 바뀌지 않는다.
:::

:::exercise[ℝ⁴ 의 원환면과 두 각 형식의 쐐기곱]
$\mathbb{R}^4$의 열린집합
$$
\begin{aligned}
V = \{x \in \mathbb{R}^4 :\ &x_1^2 + x_2^2 > 0, \\
&x_3^2 + x_4^2 > 0\}
\end{aligned}
$$
위의 두 $1$-형식
$$
\begin{aligned}
\alpha &= \frac{-x_2\,dx_1 + x_1\,dx_2}{x_1^2 + x_2^2}, \\
\beta &= \frac{-x_4\,dx_3 + x_3\,dx_4}{x_3^2 + x_4^2}
\end{aligned}
$$
와, $0 \le t_1, t_2 \le 2\pi$에서
$$
\begin{aligned}
w(t) = (&\cos t_1, \sin t_1, \\
&\cos t_2, \sin t_2)
\end{aligned}
$$
로 정한 $2$-입방체 $w$를 생각하자.

1. $\alpha \wedge \beta$가 $V$ 위의 닫힌 형식임을 보여라.
2. $\int_w \alpha \wedge \beta$를 구하라.
3. $\alpha \wedge \beta$는 $V$ 위의 완전 형식이 아님을 보여라.
4. $w$와 적분이 같은 사슬 $\partial B$를 주는 두 번 연속미분가능한 $3$-입방체 사슬 $B$는, 상이 $V$에 포함되는 것 가운데에는 없고 $\mathbb{R}^4$에는 있음을 보여라.
:::

:::solution
1. $\varphi(x) = (x_1, x_2)$, $\psi(x) = (x_3, x_4)$로 정한 두 사상 $V \to \mathbb{R}^2$는 선형사상의 제한이라 두 번 연속미분가능하고, 상이 원점을 뺀 평면에 포함된다. 각 형식 $\vartheta$로 $\alpha = \varphi^*\vartheta$, $\beta = \psi^*\vartheta$이므로([[pullback-of-a-form|형식의 당김]]의 (2)와 (3)) $\vartheta$가 닫힌 형식이라는 것([[angle-form-is-not-exact|각 형식은 완전 형식이 아니다]]의 (1))과 [[closed-and-exact-forms|닫힌 형식과 완전 형식]]의 (4)의 (i)에 의해 $\alpha$, $\beta$는 닫힌 형식이다. 같은 항목의 (2)의 (ii)에 의해 $\alpha \wedge \beta$도 닫힌 형식이다.
2. $\partial_1w(t) = (-\sin t_1, \cos t_1, 0, 0)$이고 $\partial_2w(t) = (0, 0, -\sin t_2, \cos t_2)$이다. $w(t)$에서 $\alpha$의 값은 두 벡터에서 차례로 $1$, $0$이고 $\beta$의 값은 $0$, $1$이다. [[wedge-product|쐐기곱]]의 (6)의 (i)에 의해 피적분함수는 $1 \cdot 1 - 0 \cdot 0 = 1$이므로 적분은 $(2\pi)^2 = 4\pi^2$이다.
3. $w((0, u)) = w((2\pi, u))$, $w((u, 0)) = w((u, 2\pi))$이므로 $w_1^+ = w_1^-$, $w_2^+ = w_2^-$이고, [[boundary-of-a-cube|입방체의 경계]]의 (6)에 의해 $\partial w$와 빈 사슬의 적분이 같다. $V$ 위의 연속미분가능한 $1$-형식 $\eta$가 있어 $\alpha \wedge \beta = d\eta$라면 [[stokes-theorem|스토크스 정리]]의 (3)의 (ii)에 의해 $\int_w \alpha \wedge \beta = 0$이어야 한다. 2번과 어긋난다.
4. $B$의 상이 $V$에 포함되고 $\partial B$와 $w$의 적분이 같다고 하자. $\alpha \wedge \beta$는 $V$ 위의 닫힌 형식이므로 [[chain-of-cubes|입방체 사슬]]의 (5)와 스토크스 정리의 (3)의 (i)에 의해
   $$
   \int_w \alpha \wedge \beta = \int_{\partial B} \alpha \wedge \beta = 0
   $$
   이고, 2번과 어긋난다.

   $\mathbb{R}^4$에서는 $0 \le t_1 \le 1$, $0 \le t_2, t_3 \le 2\pi$에서
   $$
   \begin{aligned}
   B(t) = (&t_1\cos t_2, t_1\sin t_2, \\
   &\cos t_3, \sin t_3)
   \end{aligned}
   $$
   로 둔다. $B_1^+ = w$이다. $B_1^-(s) = (0, 0, \cos s_2, \sin s_2)$는 $s_1$에 따르지 않으므로 퇴화한 입방체이고, $B_2^+ = B_2^-$, $B_3^+ = B_3^-$이다. "입방체의 경계"의 (6)에 의해 $\partial B$와 $w$의 적분이 같다. 이 $B$의 상에는 $(0, 0, 1, 0)$처럼 $V$에 들지 않는 점이 있다.
:::

:::exercise[경계와 적분에 관한 틀린 주장 셋]
다음 주장은 모두 거짓이다. 각각 반례를 들어라. 사슬은 모두 두 번 연속미분가능하고 형식은 연속미분가능하다.

1. $\mathbb{R}^2$의 어떤 $2$-입방체 $c$에서 $\int_{\partial c} \omega = 0$이면 $c$의 상에서 $d\omega = 0$이다.
2. $\mathbb{R}^3$의 두 $2$-입방체 $a$, $b$에서 $\partial a = \partial b$이면, $\mathbb{R}^3$ 위의 모든 연속미분가능한 $2$-형식 $\eta$에서 $\int_a \eta = \int_b \eta$이다.
3. $\mathbb{R}^2$의 두 $2$-입방체 $c$, $e$의 상이 같으면, $\mathbb{R}^2$ 위의 모든 연속미분가능한 $1$-형식 $\omega$에서 $\int_{\partial e} \omega$는 $\int_{\partial c} \omega$이거나 $-\int_{\partial c} \omega$이다.
:::

:::solution
1. $T = \{t \in \mathbb{R}^2 : -1 \le t_1, t_2 \le 1\}$, $c = i_T$, $\omega = x_1^2\,dx_2$로 둔다. $d\omega = 2x_1\,dx_1 \wedge dx_2$는 $x_1 \ne 0$인 점에서 $0$이 아니다. 그런데 [[stokes-theorem|스토크스 정리]]의 (1)에 의해
   $$
   \int_{\partial c} \omega = \int_{-1}^1\!\int_{-1}^1 2t_1\,dt_1\,dt_2 = 0
   $$
   이다. 왼쪽 절반과 오른쪽 절반의 몫이 지워졌다.
2. $0 \le t_1, t_2 \le 1$에서
   $$
   \begin{aligned}
   a(t) &= (t_1, t_2, 0), \\
   b(t) &= (t_1, t_2, g(t)), \\
   g(t) &= 16t_1(1 - t_1)t_2(1 - t_2)
   \end{aligned}
   $$
   로 둔다. 정의역의 경계에서 $g = 0$이므로 [[boundary-of-a-cube|입방체의 경계]]의 (8)에 의해 $\partial a = \partial b$이다. $\eta = x_3\,dx_1 \wedge dx_2$이면 두 입방체 모두에서 $dx_1 \wedge dx_2$에 곱하는 행렬식이 $1$이므로 $\int_a \eta = 0$이고
   $$
   \int_b \eta = 16 \cdot \frac{1}{6} \cdot \frac{1}{6} = \frac{4}{9}
   $$
   이다. 여기서 $d\eta = dx_3 \wedge dx_1 \wedge dx_2 \ne 0$이다. $\eta$가 닫힌 형식이면 [[integrals-of-closed-forms-under-homotopy|닫힌 형식의 적분과 변형]]의 (5)의 (ii)에 의해 두 적분은 같다.
3. $0 \le t_1, t_2 \le 1$에서 $c(t) = (t_1, t_2)$, $e(t) = ((2t_1 - 1)^2, t_2)$로 둔다. $(2t_1 - 1)^2$은 $[0, 1]$의 모든 값을 가지므로 두 상은 모두 한 변이 $1$인 정사각형이다. $\omega = x_1\,dx_2$이면 $d\omega = dx_1 \wedge dx_2$이므로 $\int_{\partial c} \omega = 1$이고
   $$
   \begin{aligned}
   &\int_{\partial e} \omega \\
   &\ = \int_0^1\!\int_0^1 4(2t_1 - 1)\,dt_1\,dt_2 \\
   &\ = 0
   \end{aligned}
   $$
   이다. $e$는 정사각형을 한 번은 뒤집어서, 한 번은 바로 덮는다.
:::
